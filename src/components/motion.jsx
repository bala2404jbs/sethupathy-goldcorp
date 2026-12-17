import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useMotionValue, useScroll, useSpring, useTransform, animate } from 'framer-motion'

export const ease = [0.22, 1, 0.36, 1]

export function Reveal({ children, delay = 0, y = 40, className, as = 'div', ...rest }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 1.1, ease, delay }}
      {...rest}
    >
      {children}
    </M>
  )
}

export function Stagger({ children, className, gap = 0.09, as = 'div' }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-8% 0px' }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }}
    >
      {children}
    </M>
  )
}

export const item = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
}

/** Headline that reveals word by word from behind a mask. Wrap words in *stars* to gild them. */
export function SplitHeading({ text, as = 'h2', className = '', delay = 0, immediate = false }) {
  const H = motion[as]
  const words = text.split(' ')
  let gilded = false
  const v = {
    hidden: {},
    show: { transition: { staggerChildren: 0.06, delayChildren: delay } },
  }
  const w = {
    hidden: { y: '110%', rotate: 4 },
    show: { y: '0%', rotate: 0, transition: { duration: 1.1, ease } },
  }
  const props = immediate
    ? { initial: 'hidden', animate: 'show' }
    : { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '-10% 0px' } }
  return (
    <H className={`display ${className}`} variants={v} {...props} aria-label={text.replace(/\*/g, '')}>
      {words.map((raw, i) => {
        const start = raw.startsWith('*')
        const end = raw.endsWith('*')
        if (start) gilded = true
        const isGold = gilded
        if (end) gilded = false
        const word = raw.replace(/\*/g, '')
        return (
          <span key={i} aria-hidden="true" style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', paddingTop: '0.06em', marginTop: '-0.06em', paddingBottom: '0.18em', marginBottom: '-0.18em' }}>
            <motion.span variants={w} style={{ display: 'inline-block', transformOrigin: 'left bottom' }}>
              {isGold ? <em>{word}</em> : word}
              {i < words.length - 1 ? ' ' : ''}
            </motion.span>
          </span>
        )
      })}
    </H>
  )
}

export function Counter({ to, prefix = '', suffix = '', display, duration = 2 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!inView || display) return
    const c = animate(0, to, { duration, ease, onUpdate: (v) => setVal(v) })
    return () => c.stop()
  }, [inView, to, duration, display])
  return (
    <span ref={ref}>
      {display ? display : `${prefix}${Math.round(val)}${suffix}`}
    </span>
  )
}

export function Magnetic({ children, strength = 0.35 }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 15, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 200, damping: 15, mass: 0.4 })
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  const leave = () => { x.set(0); y.set(0) }
  return (
    <motion.span ref={ref} onMouseMove={move} onMouseLeave={leave} style={{ x: sx, y: sy, display: 'inline-block' }}>
      {children}
    </motion.span>
  )
}

/** Image that drifts inside its frame as the page scrolls, and unveils with a clip-path wipe.
 *  The in-view trigger sits on an unclipped wrapper: a fully clipped element can fail to
 *  register as visible, which would leave the image hidden forever. */
export function ParallaxImage({ src, alt, className = '', ratio = '4 / 5', amount = 12, style }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`])
  return (
    <motion.div
      ref={ref}
      className={`img-frame ${className}`}
      style={{ aspectRatio: ratio, background: 'transparent', ...style }}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
    >
      <motion.div
        style={{ position: 'absolute', inset: 0, overflow: 'hidden', borderRadius: 'inherit', background: '#000' }}
        variants={{
          hidden: { clipPath: 'inset(100% 0% 0% 0% round 22px)' },
          show: { clipPath: 'inset(0% 0% 0% 0% round 22px)', transition: { duration: 1.4, ease } },
        }}
      >
        <motion.img src={src} alt={alt} style={{ y, scale: 1 + amount / 50 }} loading="lazy" />
      </motion.div>
    </motion.div>
  )
}

/** Card that tilts toward the pointer in 3D. */
export function Tilt({ children, className = '', max = 8, ...rest }) {
  const ref = useRef(null)
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 150, damping: 18 })
  const sry = useSpring(ry, { stiffness: 150, damping: 18 })
  const gx = useMotionValue(50)
  const gy = useMotionValue(50)
  const glare = useTransform([gx, gy], ([a, b]) => `radial-gradient(500px circle at ${a}% ${b}%, rgba(246,220,155,0.13), transparent 45%)`)
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    ry.set((px - 0.5) * max * 2)
    rx.set(-(py - 0.5) * max * 2)
    gx.set(px * 100); gy.set(py * 100)
  }
  const leave = () => { rx.set(0); ry.set(0) }
  return (
    <motion.div
      ref={ref}
      onMouseMove={move}
      onMouseLeave={leave}
      className={className}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 1000, transformStyle: 'preserve-3d' }}
      {...rest}
    >
      {children}
      <motion.span aria-hidden style={{ position: 'absolute', inset: 0, borderRadius: 'inherit', background: glare, pointerEvents: 'none' }} />
    </motion.div>
  )
}

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']

/** Vertical slot-machine digit roller for live currency/numeric readouts. */
export function RollingNumber({ value, prefix = '₹', suffix = '', className = '' }) {
  const formatted = Math.max(0, Math.round(value)).toLocaleString('en-IN')
  const chars = formatted.split('')
  return (
    <span className={`roll-num tnum ${className}`} aria-label={`${prefix}${formatted}${suffix}`}>
      {prefix && <span aria-hidden="true">{prefix}</span>}
      {chars.map((ch, idx) => {
        const isDigit = ch >= '0' && ch <= '9'
        const posFromRight = chars.length - idx
        if (!isDigit) {
          return <span key={`sep-${posFromRight}`} className="roll-num__sep" aria-hidden="true">{ch}</span>
        }
        const n = Number(ch)
        return (
          <span key={`d-${posFromRight}`} className="roll-num__slot" aria-hidden="true">
            <motion.span
              className="roll-num__col"
              animate={{ y: `-${n * 10}%` }}
              transition={{ type: 'spring', stiffness: 220, damping: 26, mass: 0.6 }}
            >
              {DIGITS.map((d) => <span key={d}>{d}</span>)}
            </motion.span>
          </span>
        )
      })}
      {suffix && <span aria-hidden="true">{suffix}</span>}
    </span>
  )
}
