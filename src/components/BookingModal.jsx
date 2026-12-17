import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CalendarClock, Clock, MapPin, PhoneCall, ShieldCheck, X } from 'lucide-react'
import { WhatsAppIcon } from './Icon'
import { company } from '../data/content'
import { ta } from '../data/ta'
import useLang from '../hooks/useLang'
import { ease } from './motion'
import './booking.css'

const BOOKING_EVENT = 'sg:open-booking'

export function openBooking(service = 'Sell Gold / Silver / Diamond') {
  window.dispatchEvent(new CustomEvent(BOOKING_EVENT, { detail: { service } }))
}

function getIstStatus() {
  const now = new Date()
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).formatToParts(now)
  const get = (t) => parts.find((p) => p.type === t)?.value || ''
  const hour24 = Number(
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', hour12: false }).format(now),
  )
  const min = Number(get('minute'))
  const day = get('weekday')
  const mins = hour24 * 60 + min
  const isOpen = day !== 'Sun' && mins >= 600 && mins < 1170 // Mon-Sat 10:00 AM - 7:30 PM IST
  const timeStr = `${get('hour')}:${get('minute')} ${get('dayPeriod')} IST`
  return { isOpen, timeStr, day }
}

/** Live Gandhipuram IST showroom status pill. */
export function StoreStatusPill({ className = '' }) {
  const { t } = useLang()
  const [status, setStatus] = useState(getIstStatus)
  useEffect(() => {
    const id = setInterval(() => setStatus(getIstStatus()), 60000)
    return () => clearInterval(id)
  }, [])

  return (
    <span className={`pill ist-pill ${className}`}>
      <span className={`live ${status.isOpen ? 'live--ok' : ''}`} />
      <span>{status.isOpen ? t('Showroom open now', ta.chrome.openNow) : t('Book next slot', ta.chrome.bookNext)} · {status.timeStr}</span>
    </span>
  )
}

const SERVICES = [
  'Sell Gold / Silver / Diamond',
  'Gold Loan Release / Takeover',
  'Gold Loan',
  'Jewellery Showroom / Chits / Digi Gold',
]
const DAYS = ['Today', 'Tomorrow', 'This Week']
const SLOTS = ['10:30 AM – 1:00 PM', '2:00 PM – 5:00 PM', '5:00 PM – 7:30 PM']

/** Global Liquid Glass modal for scheduling a private valuation or 1-field quick callback via WhatsApp. */
export default function BookingModal() {
  const { isTa, t } = useLang()
  const b = ta.booking
  const [open, setOpen] = useState(false)
  const [mode, setMode] = useState('visit') // 'visit' | 'callback'
  const [serviceIdx, setServiceIdx] = useState(0)
  const [dayIdx, setDayIdx] = useState(0)
  const [slot, setSlot] = useState(SLOTS[0])
  const [name, setName] = useState('')
  const [weight, setWeight] = useState('')
  const [phone, setPhone] = useState('')
  const [submitted, setSubmitted] = useState(null)

  const status = useMemo(getIstStatus, [open])

  useEffect(() => {
    const onOpen = (e) => {
      if (e.detail?.service) {
        const idx = SERVICES.indexOf(e.detail.service)
        if (idx >= 0) setServiceIdx(idx)
      }
      setSubmitted(null)
      setOpen(true)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        setSubmitted(null)
      }
    }
    window.addEventListener(BOOKING_EVENT, onOpen)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener(BOOKING_EVENT, onOpen)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  useEffect(() => {
    if (open) window.__lenis?.stop()
    else window.__lenis?.start()
  }, [open])

  const serviceEn = SERVICES[serviceIdx] || SERVICES[0]
  const dayEn = DAYS[dayIdx] || DAYS[0]

  const submit = (e) => {
    e.preventDefault()
    const lines =
      mode === 'callback'
        ? [
            `Hi Sethupathy Goldcorp, please call me back.`,
            `• Phone: ${phone.trim()}`,
            `• Enquiry: ${serviceEn}`,
          ]
        : [
            `Hi Sethupathy Goldcorp, I'd like to book a private visit at Gandhipuram.`,
            `• Service: ${serviceEn}`,
            `• Preferred day: ${dayEn} (${slot})`,
            name.trim() ? `• Name: ${name.trim()}` : null,
            weight.trim() ? `• Approx. weight: ${weight.trim()} g` : null,
          ].filter(Boolean)
    const waUrl = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`
    window.open(waUrl, '_blank', 'noreferrer')
    setSubmitted({
      waUrl,
      service: isTa ? b.services[serviceIdx] : serviceEn,
      detail: mode === 'callback' ? phone.trim() : `${isTa ? b.days[dayIdx] : dayEn} · ${slot}`,
    })
  }

  const closeModal = () => {
    setOpen(false)
    setSubmitted(null)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="bmodal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          onClick={closeModal}
        >
          <motion.div
            className="bmodal card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="bmodal-title"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.38, ease }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bmodal__top">
              <div>
                <span className="eyebrow">
                  {submitted
                    ? (isTa ? 'முத்திரை உறுதிப்படுத்தப்பட்டது' : 'Appointment stamped')
                    : (mode === 'callback' ? t('5-min callback', b.callbackEyebrow) : t('Private valuation', b.visitEyebrow))}
                </span>
                <h2 id="bmodal-title" className="display h3" style={{ marginTop: 6 }}>
                  {submitted
                    ? (isTa ? <>நேரம் <em>தயார்</em>!</> : <>Slot <em>reserved</em>.</>)
                    : mode === 'callback'
                      ? (isTa ? <>விரைவான <em>அழைப்பை</em> பெறுங்கள்.</> : <>Get a quick <em>callback</em>.</>)
                      : (isTa ? <>நெரிசலற்ற <em>தனி</em> நேரத்தை பதிவு செய்யுங்கள்.</> : <>Book a <em>quiet</em> counter slot.</>)}
                </h2>
              </div>
              <button type="button" className="bmodal__close" onClick={closeModal} aria-label="Close booking dialog">
                <X size={18} />
              </button>
            </div>

            {submitted ? (
              <div className="bmodal__confirm">
                <div className="bseal">
                  {Array.from({ length: 10 }, (_, k) => {
                    const ang = (k / 10) * Math.PI * 2
                    return (
                      <motion.span
                        key={k}
                        className="bseal__spark"
                        initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                        animate={{
                          x: Math.cos(ang) * 64,
                          y: Math.sin(ang) * 64,
                          scale: [0, 1.15, 0],
                          opacity: [1, 1, 0],
                        }}
                        transition={{ duration: 0.9, delay: 0.14 + k * 0.015, ease: 'easeOut' }}
                      />
                    )
                  })}
                  <motion.div
                    className="bseal__badge"
                    initial={{ scale: 2.1, rotate: -22, opacity: 0 }}
                    animate={{ scale: 1, rotate: 0, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 18 }}
                  >
                    <svg viewBox="0 0 80 80" width="84" height="84" aria-hidden="true">
                      <defs>
                        <linearGradient id="bseal-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#9a7230" />
                          <stop offset="50%" stopColor="#f6dc9b" />
                          <stop offset="100%" stopColor="#d9b25f" />
                        </linearGradient>
                      </defs>
                      <circle cx="40" cy="40" r="34" fill="url(#bseal-grad)" opacity="0.22" />
                      <circle cx="40" cy="40" r="30" fill="none" stroke="url(#bseal-grad)" strokeWidth="2" strokeDasharray="4 4" />
                      <circle cx="40" cy="40" r="24" fill="url(#bseal-grad)" />
                      <motion.path
                        d="M29 41 L37 49 L52 32"
                        fill="none"
                        stroke="#0b0a08"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.48, delay: 0.22, ease: 'easeOut' }}
                      />
                    </svg>
                  </motion.div>
                </div>
                <p className="muted" style={{ textAlign: 'center', margin: 0 }}>
                  {isTa
                    ? 'உங்கள் விவரங்கள் WhatsApp-ல் திறக்கப்பட்டுள்ளன. சௌமா காம்ப்ளக்ஸ், காந்திபுரத்தில் உங்களை வரவேற்கிறோம்.'
                    : 'Your booking details are ready in WhatsApp. Our private valuation desk at Sowma Complex, Gandhipuram is ready for you.'}
                </p>
                <div className="bmodal__summary mono">
                  <span>{submitted.service}</span>
                  <strong>{submitted.detail}</strong>
                </div>
                <div className="bmodal__confirm-actions">
                  <a className="btn btn-gold" href={submitted.waUrl} target="_blank" rel="noreferrer">
                    <WhatsAppIcon size={16} /> {isTa ? 'WhatsApp திறக்க' : 'Open WhatsApp Chat'}
                  </a>
                  <button type="button" className="btn btn-ghost" onClick={closeModal}>
                    {isTa ? 'முடிந்தது' : 'Done'}
                  </button>
                </div>
              </div>
            ) : (
              <>

            <div className="seg" role="tablist" aria-label="Booking mode">
              <button type="button" role="tab" aria-selected={mode === 'visit'} className={mode === 'visit' ? 'on' : ''} onClick={() => setMode('visit')}>
                {mode === 'visit' && <motion.span layoutId="bm-mode" className="seg__bg" transition={{ duration: 0.35, ease }} />}
                <span>{t('Book counter visit', b.tabVisit)}</span>
              </button>
              <button type="button" role="tab" aria-selected={mode === 'callback'} className={mode === 'callback' ? 'on' : ''} onClick={() => setMode('callback')}>
                {mode === 'callback' && <motion.span layoutId="bm-mode" className="seg__bg" transition={{ duration: 0.35, ease }} />}
                <span>{t('Quick phone callback', b.tabCallback)}</span>
              </button>
            </div>

            <div className="bmodal__meta">
              <span className="bmodal__loc"><MapPin size={14} /> {t('Sowma Complex, Gandhipuram', 'சௌமா காம்ப்ளக்ஸ், காந்திபுரம்')}</span>
              <span className="bmodal__time mono"><Clock size={13} /> {status.timeStr} · {status.isOpen ? t('Open now', b.openLabel) : t('Mon–Sat 10 AM–7:30 PM', b.hoursLabel)}</span>
            </div>

            <form className="bmodal__form" onSubmit={submit}>
              <div className="field">
                <label>{t('How can we help?', b.helpLabel)}</label>
                <div className="bmodal__chips">
                  {SERVICES.map((s, idx) => (
                    <button key={s} type="button" className={`preset-chip ${serviceIdx === idx ? 'on' : ''}`} onClick={() => setServiceIdx(idx)}>
                      {isTa ? b.services[idx] : s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bmodal__fields">
                {mode === 'callback' ? (
                  <>
                    <div className="field">
                      <label htmlFor="bm-phone">{t('Your mobile number *', b.phoneLabel)}</label>
                      <input
                        id="bm-phone"
                        type="tel"
                        className="input"
                        required
                        placeholder="+91 98xxx xxxxx"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>
                    <p className="bmodal__hint muted">
                      <PhoneCall size={14} />{' '}
                      {isTa
                        ? 'அலுவலக நேரத்தில் (திங்கள்–சனி 10 AM–7:30 PM IST) 5 நிமிடங்களில் எங்கள் மதிப்பீட்டாளர் அழைப்பார்.'
                        : 'Our Gandhipuram valuator calls you back within 5 minutes during counter hours (Mon–Sat 10 AM–7:30 PM IST).'}
                    </p>
                  </>
                ) : (
                  <>
                    <div className="bmodal__row">
                      <div className="field">
                        <label>{t('Preferred day', b.dayLabel)}</label>
                        <div className="seg">
                          {DAYS.map((d, idx) => (
                            <button key={d} type="button" className={dayIdx === idx ? 'on' : ''} onClick={() => setDayIdx(idx)}>
                              {dayIdx === idx && <motion.span layoutId="bmodal-day" className="seg__bg" transition={{ duration: 0.35, ease }} />}
                              <span>{isTa ? b.days[idx] : d}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="field">
                        <label htmlFor="bm-slot">{t('Time window (IST)', b.slotLabel)}</label>
                        <select id="bm-slot" className="input" value={slot} onChange={(e) => setSlot(e.target.value)}>
                          {SLOTS.map((sl) => <option key={sl} value={sl}>{sl}</option>)}
                        </select>
                      </div>
                    </div>

                    <div className="bmodal__row">
                      <div className="field">
                        <label htmlFor="bm-name">{t('Your name *', b.nameLabel)}</label>
                        <input id="bm-name" className="input" required placeholder={t('e.g. Karthik', b.namePlaceholder)} value={name} onChange={(e) => setName(e.target.value)} />
                      </div>
                      <div className="field">
                        <label htmlFor="bm-weight">{t('Approx. weight (optional)', b.weightLabel)}</label>
                        <div className="numwrap">
                          <input id="bm-weight" className="input" type="number" min={0} step="0.5" placeholder="25" value={weight} onChange={(e) => setWeight(e.target.value)} />
                          <span>g</span>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>

              <div className="bmodal__foot">
                <span className="bmodal__trust"><ShieldCheck size={15} /> {t('Complete privacy · 1-min XRF check', b.trust)}</span>
                <button type="submit" className="btn btn-gold">
                  {mode === 'callback' ? <PhoneCall size={16} /> : <WhatsAppIcon size={16} />}
                  {mode === 'callback' ? t('Request callback via WhatsApp', b.btnCallback) : t('Confirm on WhatsApp', b.btnVisit)}
                </button>
              </div>
            </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function BookVisitButton({ service, className = 'btn btn-ghost', children }) {
  const { t } = useLang()
  return (
    <button type="button" className={className} onClick={() => openBooking(service)}>
      <CalendarClock size={16} /> {children || t('Book private visit', ta.booking.ctaBtn)}
    </button>
  )
}
