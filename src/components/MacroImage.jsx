import { useRef, useState } from 'react'

/**
 * In-frame 2.4x optical magnifier for inspecting jewellery craftsmanship on hover.
 * Contained strictly inside the image box (no global cursor follower).
 */
export default function MacroImage({ src, alt = '', className = '', zoom = 2.4, loading = 'lazy' }) {
  const ref = useRef(null)
  const [lens, setLens] = useState({ show: false, x: 50, y: 50 })

  const onMove = (e) => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    const r = ref.current?.getBoundingClientRect()
    if (!r || !r.width || !r.height) return
    const x = Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100))
    const y = Math.max(0, Math.min(100, ((e.clientY - r.top) / r.height) * 100))
    setLens({ show: true, x, y })
  }

  return (
    <div
      ref={ref}
      className={`macro ${className}`}
      onMouseMove={onMove}
      onMouseLeave={() => setLens((s) => ({ ...s, show: false }))}
    >
      <img src={src} alt={alt} loading={loading} />
      {lens.show && (
        <span
          className="macro__lens"
          aria-hidden="true"
          style={{
            left: `${lens.x}%`,
            top: `${lens.y}%`,
            backgroundImage: `url(${src})`,
            backgroundPosition: `${lens.x}% ${lens.y}%`,
            backgroundSize: `${zoom * 100}%`,
          }}
        >
          <span className="macro__tag mono">{zoom}×</span>
        </span>
      )}
    </div>
  )
}
