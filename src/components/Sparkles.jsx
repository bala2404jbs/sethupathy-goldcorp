import { motion } from 'framer-motion'

const DEFAULT_SPOTS = [
  { top: '12%', left: '14%', size: 14, delay: 0, dur: 3.2 },
  { top: '22%', left: '84%', size: 11, delay: 0.8, dur: 2.8 },
  { top: '52%', left: '6%', size: 10, delay: 1.5, dur: 3.6 },
  { top: '68%', left: '90%', size: 15, delay: 0.4, dur: 3.0 },
  { top: '86%', left: '34%', size: 11, delay: 1.1, dur: 3.4 },
  { top: '34%', left: '54%', size: 9, delay: 1.9, dur: 2.7 },
]

/** Lightweight 4-point star sparkle twinkles for jewellery highlights. */
export default function Sparkles({ spots = DEFAULT_SPOTS, className = '' }) {
  return (
    <div className={`sparkles ${className}`} aria-hidden="true">
      {spots.map((s, i) => (
        <motion.svg
          key={i}
          viewBox="0 0 24 24"
          width={s.size}
          height={s.size}
          style={{ top: s.top, left: s.left }}
          className="sparkles__star"
          initial={{ opacity: 0.15, scale: 0.6, rotate: 0 }}
          animate={{ opacity: [0.15, 0.95, 0.15], scale: [0.6, 1.15, 0.6], rotate: [0, 45, 90] }}
          transition={{ duration: s.dur, delay: s.delay, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M12 1L14.4 9.6L23 12L14.4 14.4L12 23L9.6 14.4L1 12L9.6 9.6Z" fill="currentColor" />
        </motion.svg>
      ))}
    </div>
  )
}
