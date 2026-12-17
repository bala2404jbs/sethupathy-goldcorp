import { useEffect, useRef } from 'react'
import useTheme from '../hooks/useTheme'

const VERT = `
  attribute vec2 a_pos;
  void main() {
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`

const FRAG = `
  precision mediump float;
  uniform vec2 u_res;
  uniform vec2 u_mouse;
  uniform float u_time;
  uniform float u_light;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.05;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_res.xy;
    vec2 aspect = vec2(u_res.x / max(u_res.y, 1.0), 1.0);
    vec2 p = (uv - 0.5) * aspect;
    vec2 m = (u_mouse - 0.5) * aspect;

    float t = u_time * 0.16;
    float dist = length(p - m);
    vec2 warp = p + (p - m) * exp(-dist * 2.4) * 0.16;

    float q = fbm(warp * 2.1 + vec2(t, -t * 0.7));
    float r = fbm(warp * 2.6 + q * 1.4 + vec2(-t * 0.5, t * 0.8));
    float sheen = smoothstep(0.32, 0.88, r);
    float highlight = pow(smoothstep(0.55, 0.95, r), 3.0);

    vec3 darkBase = vec3(0.043, 0.039, 0.031);
    vec3 lightBase = vec3(0.980, 0.969, 0.945);
    vec3 goldDeep = vec3(0.604, 0.447, 0.188);
    vec3 goldMid  = vec3(0.851, 0.698, 0.373);
    vec3 goldHi   = vec3(0.965, 0.863, 0.608);

    vec3 base = mix(darkBase, lightBase, u_light);
    float intensity = mix(0.26, 0.15, u_light);
    float pointerGlow = exp(-dist * 2.8) * mix(0.18, 0.11, u_light);

    vec3 liquid = mix(goldDeep, goldMid, sheen);
    liquid = mix(liquid, goldHi, highlight);

    vec3 col = mix(base, liquid, sheen * intensity + pointerGlow);
    gl_FragColor = vec4(col, 1.0);
  }
`

function compile(gl, type, src) {
  const s = gl.createShader(type)
  gl.shaderSource(s, src)
  gl.compileShader(s)
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s)
    return null
  }
  return s
}

/** Lightweight GLSL liquid-gold shader backdrop reactive to pointer and theme. */
export default function GoldShader({ className = '' }) {
  const ref = useRef(null)
  const [theme] = useTheme()
  const lightRef = useRef(theme === 'light' ? 1 : 0)

  useEffect(() => {
    lightRef.current = theme === 'light' ? 1 : 0
  }, [theme])

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' })
    if (!gl) return

    const vs = compile(gl, gl.VERTEX_SHADER, VERT)
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG)
    if (!vs || !fs) return

    const prog = gl.createProgram()
    gl.attachShader(prog, vs)
    gl.attachShader(prog, fs)
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return

    gl.useProgram(prog)
    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)

    const aPos = gl.getAttribLocation(prog, 'a_pos')
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

    const uRes = gl.getUniformLocation(prog, 'u_res')
    const uMouse = gl.getUniformLocation(prog, 'u_mouse')
    const uTime = gl.getUniformLocation(prog, 'u_time')
    const uLight = gl.getUniformLocation(prog, 'u_light')

    const mouse = { tx: 0.72, ty: 0.48, x: 0.72, y: 0.48 }
    let light = lightRef.current
    let visible = true
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      const w = Math.max(1, Math.floor(canvas.clientWidth * dpr))
      const h = Math.max(1, Math.floor(canvas.clientHeight * dpr))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
      gl.viewport(0, 0, w, h)
      gl.uniform2f(uRes, w, h)
    }

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect()
      if (!r.width || !r.height) return
      mouse.tx = (e.clientX - r.left) / r.width
      mouse.ty = 1 - (e.clientY - r.top) / r.height
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    }, { threshold: 0.01 })
    io.observe(canvas)

    resize()
    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('pointermove', onMove, { passive: true })

    let raf = 0
    const start = performance.now()
    const draw = (now) => {
      if (visible && !document.hidden) {
        mouse.x += (mouse.tx - mouse.x) * 0.06
        mouse.y += (mouse.ty - mouse.y) * 0.06
        light += (lightRef.current - light) * 0.08
        gl.uniform2f(uMouse, mouse.x, mouse.y)
        gl.uniform1f(uTime, reduced ? 2.4 : (now - start) / 1000)
        gl.uniform1f(uLight, light)
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      }
      if (!reduced) raf = requestAnimationFrame(draw)
    }

    raf = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      gl.deleteProgram(prog)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
      gl.deleteBuffer(buf)
    }
  }, [])

  return <canvas ref={ref} className={`gold-shader ${className}`} aria-hidden="true" />
}
