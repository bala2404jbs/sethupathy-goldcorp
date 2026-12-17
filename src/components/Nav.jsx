import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { ArrowUpRight, CalendarClock, Menu, X } from 'lucide-react'
import { company, divisionOf, divisions, servicesOf } from '../data/content'
import { ta } from '../data/ta'
import useLang from '../hooks/useLang'
import Icon from './Icon'
import { ease } from './motion'
import { LangToggle, ThemeToggle } from './Chrome'
import { openBooking } from './BookingModal'
import './chrome.css'

const pillSpring = { type: 'spring', stiffness: 380, damping: 32 }
const short = { gold: 'Gold', finance: 'Finance', jewellers: 'Jewellers' }

function Pill() {
  return <motion.span layoutId="nav-pill" className="nav__pill" transition={pillSpring} />
}

function PlainLink({ to, label, onEnter }) {
  return (
    <NavLink to={to} end className="nav__link" onMouseEnter={onEnter}>
      {({ isActive }) => (
        <>
          {isActive && <Pill />}
          <span className="nav__label">{label}</span>
        </>
      )}
    </NavLink>
  )
}

export default function Nav() {
  const { isTa, t } = useLang()
  const [hidden, setHidden] = useState(false)
  const [solid, setSolid] = useState(false)
  const [mega, setMega] = useState(null) // id of the division whose menu is open
  const [open, setOpen] = useState(false)
  const { scrollY } = useScroll()
  const loc = useLocation()
  const currentDivision = divisionOf(loc.pathname)?.id

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setSolid(y > 40)
    setHidden(y > 300 && y > prev && !open && !mega)
  })

  useEffect(() => { setOpen(false); setMega(null) }, [loc.pathname, loc.hash])
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    window.__lenis?.[open ? 'stop' : 'start']()
  }, [open])

  let n = 0
  const num = () => String(++n).padStart(2, '0')
  const drawerItem = (to, label, i) => (
    <motion.div key={to} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.12 + i * 0.03, duration: 0.7, ease }}>
      <Link to={to} className={`drawer__link ${loc.pathname === to ? 'is-active' : ''}`}>
        <span className="drawer__num">{num()}</span>
        {label}
      </Link>
    </motion.div>
  )

  return (
    <>
      <motion.header
        className={`nav ${solid ? 'nav--solid' : ''}`}
        animate={{ y: hidden ? '-110%' : '0%' }}
        transition={{ duration: 0.6, ease }}
        onMouseLeave={() => setMega(null)}
      >
        <div className="container nav__row">
          <Link to="/" className="brand" aria-label="Sethupathy home">
            <img src="/img/emblem.png" alt="" width="48" height="48" />
            <span className="brand__text">
              <span className="brand__name">{t('Sethupathy', ta.brand.name)}</span>
              <span className="brand__sub">{t('Gold · Finance · Jewellers', ta.brand.sub)}</span>
            </span>
          </Link>

          <nav className="nav__links" aria-label="Primary">
            <PlainLink to="/" label={t('Home', ta.nav.home)} onEnter={() => setMega(null)} />
            {divisions.map((d) => {
              const active = currentDivision === d.id
              const isOpen = mega === d.id
              return (
                <div
                  key={d.id}
                  className="nav__drop"
                  onMouseEnter={() => setMega(d.id)}
                  onMouseLeave={() => setMega(null)}
                >
                  <button
                    className={`nav__link ${isOpen ? 'is-open' : ''} ${active ? 'active' : ''}`}
                    onClick={() => setMega((m) => (m === d.id ? null : d.id))}
                    aria-expanded={isOpen}
                  >
                    {active && <Pill />}
                    <span className="nav__label">{isTa ? ta.nav[d.id] : short[d.id]}</span>
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        className="vmenu-wrap"
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.22, ease }}
                      >
                        <div className="vmenu">
                          <div className="vmenu__list">
                            {servicesOf(d.id).map((s) => {
                              const current = loc.pathname === s.path
                              return (
                                <Link
                                  key={s.slug}
                                  to={s.path}
                                  className={`vmenu__item ${current ? 'is-active' : ''}`}
                                  onClick={() => setMega(null)}
                                >
                                  <span className="vmenu__icon"><Icon name={s.icon} size={15} /></span>
                                  <span className="vmenu__text">{isTa ? ta.services[s.slug].nav : s.nav}</span>
                                  <ArrowUpRight className="vmenu__arrow" size={14} />
                                </Link>
                              )
                            })}
                          </div>
                          <Link to={d.path} className="vmenu__foot" onClick={() => setMega(null)}>
                            <span className="mono">{isTa ? ta.divisions[d.id].name : d.name}</span>
                            <ArrowUpRight size={14} />
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
            <PlainLink to="/about" label={t('About', ta.nav.about)} onEnter={() => setMega(null)} />
            <PlainLink to="/faq" label={t('FAQ', ta.nav.faq)} onEnter={() => setMega(null)} />
            <PlainLink to="/contact" label={t('Contact', ta.nav.contact)} onEnter={() => setMega(null)} />
          </nav>

          <div className="nav__cta">
            <LangToggle />
            <ThemeToggle />
            <button type="button" className="nav__book" onClick={() => openBooking()}>
              <CalendarClock size={15} /> <span>{t('Book visit', ta.nav.book)}</span>
            </button>
            <button className="nav__burger" onClick={() => setOpen((o) => !o)} aria-label={open ? 'Close menu' : 'Open menu'}>
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="drawer"
            initial={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 40px) 40px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
            transition={{ duration: 0.8, ease }}
          >
            <div className="container drawer__inner">
              <div style={{ marginBottom: 14 }}><LangToggle /></div>
              {drawerItem('/', t('Home', ta.nav.home), 0)}
              {divisions.map((d, di) => (
                <div key={d.id} className="drawer__group">
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 + di * 0.1 }}>
                    <Link to={d.path} className={`drawer__head ${loc.pathname === d.path ? 'is-active' : ''}`}>
                      <Icon name={d.icon} size={16} /> {isTa ? ta.divisions[d.id].name : d.name}
                    </Link>
                  </motion.div>
                  {servicesOf(d.id).map((s, i) => drawerItem(s.path, isTa ? ta.services[s.slug].nav : s.nav, 1 + di * 4 + i))}
                </div>
              ))}
              {drawerItem('/about', t('About', ta.nav.about), 14)}
              {drawerItem('/faq', t('FAQ', ta.nav.faq), 15)}
              {drawerItem('/contact', t('Contact', ta.nav.contact), 16)}
              <motion.div className="drawer__foot" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
                {company.phones.map((p) => <a key={p.raw} href={`tel:${p.raw}`}>{p.display}</a>)}
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
