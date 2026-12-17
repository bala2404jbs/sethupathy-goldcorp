import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUp, CalendarClock, Globe, Moon, Phone, Sun } from 'lucide-react'
import { WhatsAppIcon } from './Icon'
import useTheme from '../hooks/useTheme'
import useLang from '../hooks/useLang'
import { company } from '../data/content'
import { ta } from '../data/ta'
import { openBooking } from './BookingModal'
import { ease } from './motion'

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return <motion.div className="progress" style={{ scaleX }} />
}

const intro = [
  'Instant cash for your gold',
  'XRF-tested purity · Transparent payout',
  'Gold release & easy EMI buyback',
]

export function Preloader({ onDone }) {
  const { isTa } = useLang()
  const lines = isTa ? ta.chrome.preloaderLines : intro
  const [i, setI] = useState(0)
  useEffect(() => {
    const step = 480
    const t = setInterval(() => setI((n) => n + 1), step)
    const end = setTimeout(onDone, step * lines.length + 180)
    return () => { clearInterval(t); clearTimeout(end) }
  }, [onDone, lines.length])
  const line = lines[Math.min(i, lines.length - 1)]
  return (
    <motion.div
      className="preloader"
      onClick={onDone}
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.75, ease }}
      role="dialog"
      aria-label="Sethupathy Goldcorp intro"
    >
      <motion.img src="/img/emblem.png" alt="" initial={{ scale: 0.7, opacity: 0, rotateY: 70 }} animate={{ scale: 1, opacity: 1, rotateY: 0 }} transition={{ duration: 0.7, ease }} />
      <motion.div className="preloader__name" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6, ease }}>
        {isTa ? <>{ta.brand.name} <em className="gold-text">கோல்ட்கார்ப்</em></> : <>Sethupathy <em className="gold-text">Goldcorp</em></>}
      </motion.div>
      <div className="preloader__lines" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.p
            key={line}
            className="preloader__line"
            initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
            transition={{ duration: 0.22, ease }}
          >
            {line}
          </motion.p>
        </AnimatePresence>
      </div>
      <button type="button" className="preloader__skip" onClick={onDone}>{isTa ? ta.chrome.skip : 'Click anywhere to enter'}</button>
    </motion.div>
  )
}

/** Gold curtain that sweeps across on route change. */
export function Curtain() {
  return (
    <>
      <motion.div
        className="curtain"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1 }}
        transition={{ duration: 0.6, ease }}
        style={{ originY: 1 }}
      />
      <motion.div
        className="curtain curtain--dark"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 0 }}
        transition={{ duration: 0.8, ease, delay: 0.05 }}
        style={{ originY: 0 }}
      />
    </>
  )
}


export function WhatsAppFab() {
  const { t } = useLang()
  return (
    <motion.a
      className="fab"
      href={`https://wa.me/${company.whatsapp}?text=GOLD`}
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp us for today’s gold rate"
      initial={{ scale: 0, rotate: -90 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ duration: 0.5, ease, delay: 0.35 }}
    >
      <WhatsAppIcon size={24} />
      <span className="fab__label">{t('Today’s rate', ta.chrome.waFab)}</span>
    </motion.a>
  )
}

/** Floating back-to-top button with live gold scroll-progress ring. */
export function ScrollToTop() {
  const { t } = useLang()
  const [show, setShow] = useState(false)
  const { scrollY, scrollYProgress } = useScroll()

  useEffect(() => scrollY.on('change', (v) => setShow(v > 420)), [scrollY])

  const scrollUp = () => {
    const lenis = window.__lenis
    if (lenis) lenis.scrollTo(0, { duration: 1.15 })
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          className="scrolltop"
          onClick={scrollUp}
          aria-label={t('Scroll back to top', 'மேலே செல்லவும்')}
          title={t('Back to top', 'மேலே செல்ல')}
          initial={{ opacity: 0, scale: 0.6, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 18 }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          transition={{ duration: 0.4, ease }}
        >
          <svg viewBox="0 0 48 48" className="scrolltop__ring" aria-hidden="true">
            <circle cx="24" cy="24" r="21" className="scrolltop__track" />
            <motion.circle cx="24" cy="24" r="21" className="scrolltop__fill" style={{ pathLength: scrollYProgress }} />
          </svg>
          <ArrowUp size={18} />
        </motion.button>
      )}
    </AnimatePresence>
  )
}

/** Sticky mobile bottom action bar (Call · Today's Rate · Book / Callback). */
export function MobileBar() {
  const { t } = useLang()
  return (
    <nav className="mobilebar" aria-label="Quick actions">
      <a href={`tel:${company.phoneRaw}`} className="mobilebar__btn">
        <Phone size={16} /> <span>{t('Call', ta.chrome.call)}</span>
      </a>
      <a href={`https://wa.me/${company.whatsapp}?text=GOLD`} target="_blank" rel="noreferrer" className="mobilebar__btn mobilebar__btn--gold">
        <WhatsAppIcon size={16} /> <span>{t('Today’s rate', ta.chrome.todayRate)}</span>
      </a>
      <button type="button" className="mobilebar__btn" onClick={() => openBooking()}>
        <CalendarClock size={16} /> <span>{t('Book / Call', ta.chrome.bookCall)}</span>
      </button>
    </nav>
  )
}

export function LangToggle({ className = '' }) {
  const { lang, setLang } = useLang()
  const isTa = lang === 'ta'
  const next = isTa ? 'en' : 'ta'
  return (
    <button
      type="button"
      className={`lang-toggle ${className}`}
      onClick={() => setLang(next)}
      aria-label={isTa ? 'Switch language to English' : 'மொழியை தமிழுக்கு மாற்றவும்'}
      title={isTa ? 'Switch to English' : 'தமிழில் பார்க்க'}
    >
      <Globe size={15} />
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={lang}
          initial={{ y: 6, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -6, opacity: 0 }}
          transition={{ duration: 0.2, ease }}
        >
          {isTa ? 'EN' : 'தமிழ்'}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}

export function ThemeToggle({ className = '' }) {
  const [theme, toggle] = useTheme()
  const dark = theme === 'dark'
  return (
    <button className={`theme-toggle ${className}`} onClick={toggle} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} title={dark ? 'Light mode' : 'Dark mode'}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={theme} initial={{ rotate: -90, scale: 0.5, opacity: 0 }} animate={{ rotate: 0, scale: 1, opacity: 1 }} exit={{ rotate: 90, scale: 0.5, opacity: 0 }} transition={{ duration: 0.3, ease }}>
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}
