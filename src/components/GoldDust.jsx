import { useEffect, useRef } from 'react'

const DARK_COLORS = ['rgba(246, 220, 155,', 'rgba(217, 178, 95,', 'rgba(255, 244, 214,']
const LIGHT_COLORS = ['rgba(182, 132, 34,', 'rgba(154, 114, 48,', 'rgba(208, 162, 68,']

/** Ambient rising 24K gold dust particles for the Hero backdrop. */
export default function GoldDust({ count = 44 }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let w = 0
    let h = 0
    let dpr = 1
    let visible = true
    let raf = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      w = rect.width || 600
      h = rect.height || 500
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
      },
      { threshold: 0.01 },
    )
    io.observe(canvas)

    const motes = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.9 + Math.random() * 1.9,
      vy: 0.22 + Math.random() * 0.48,
      amp: 6 + Math.random() * 14,
      freq: 0.008 + Math.random() * 0.014,
      phase: Math.random() * Math.PI * 2,
      baseAlpha: 0.22 + Math.random() * 0.55,
      colorIdx: idx % 3,
      glint: idx % 5 === 0,
    }))

    let tickNum = 0
    const draw = () => {
      raf = requestAnimationFrame(draw)
      if (!visible || document.hidden) return
      tickNum += 1

      const isLight = document.documentElement.dataset.theme === 'light'
      const palette = isLight ? LIGHT_COLORS : DARK_COLORS

      ctx.clearRect(0, 0, w, h)

      for (let i = 0; i < motes.length; i++) {
        const m = motes[i]
        m.y -= m.vy
        if (m.y < -12) {
          m.y = h + 12
          m.x = Math.random() * w
        }
        const x = m.x + Math.sin(tickNum * m.freq + m.phase) * m.amp
        const twinkle = 0.55 + 0.45 * Math.sin(tickNum * 0.035 + m.phase)
        const alpha = m.baseAlpha * twinkle
        const col = palette[m.colorIdx]

        if (m.glint) {
          const glow = ctx.createRadialGradient(x, m.y, 0, x, m.y, m.r * 4.2)
          glow.addColorStop(0, `${col} ${alpha.toFixed(2)})`)
          glow.addColorStop(1, `${col} 0)`)
          ctx.fillStyle = glow
          ctx.beginPath()
          ctx.arc(x, m.y, m.r * 4.2, 0, Math.PI * 2)
          ctx.fill()
        }

        ctx.fillStyle = `${col} ${Math.min(1, alpha + 0.15).toFixed(2)})`
        ctx.beginPath()
        ctx.arc(x, m.y, m.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    draw()

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
    }
  }, [count])

  return <canvas ref={ref} className="hero__dust" aria-hidden="true" />
}
