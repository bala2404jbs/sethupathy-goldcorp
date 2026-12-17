import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion'
import { ArrowUpRight, Check, ChevronRight, FileCheck2, HelpCircle, Mail, MapPin, MoveHorizontal, Phone, Plus, ShieldCheck, Wallet, X } from 'lucide-react'
import { company, divisions, gold, services, servicesOf, stats } from '../data/content'
import { ta } from '../data/ta'
import useLang from '../hooks/useLang'
import Icon, { WhatsAppIcon } from './Icon'
import { Counter, Magnetic, Reveal, SplitHeading, Stagger, Tilt, ease, item } from './motion'
import { BookVisitButton } from './BookingModal'
import './sections.css'

export function PageHero({ eyebrow, title, lead, image, crumbs = [], children }) {
  const { t } = useLang()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const fade = useTransform(scrollYProgress, [0, 0.9], [1, 0])
  return (
    <section ref={ref} className={`phero ${image ? 'phero--img' : ''}`}>
      <div className="phero__glow" />
      <motion.div className="container phero__inner" style={{ opacity: fade }}>
        <div className="phero__copy">
          <motion.nav className="crumbs" aria-label="Breadcrumb" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8, ease }}>
            <Link to="/">{t('Home', ta.nav.home)}</Link>
            {crumbs.map((c) => (
              <span key={c}><ChevronRight size={14} /> {c}</span>
            ))}
          </motion.nav>
          <motion.span className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35, duration: 0.8 }}>{eyebrow}</motion.span>
          <SplitHeading as="h1" className="h1 phero__title" text={title} immediate delay={0.4} />
          {lead && (
            <motion.p className="lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 1, ease }}>{lead}</motion.p>
          )}
          {children}
        </div>
        {image && (
          <motion.div
            className="phero__media"
            initial={{ opacity: 0, clipPath: 'inset(12% 12% 12% 12% round 24px)', scale: 0.96 }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 24px)', scale: 1 }}
            transition={{ delay: 0.45, duration: 1.3, ease }}
          >
            <motion.img src={image} alt={title.replace(/\*/g, '')} style={{ y }} />
            <span className="phero__ring" aria-hidden="true" />
          </motion.div>
        )}
      </motion.div>
    </section>
  )
}

export function Marquee({ items, speed = 40, reverse = false }) {
  const row = [...items, ...items]
  const { scrollY } = useScroll()
  const vel = useVelocity(scrollY)
  const rawSkew = useTransform(vel, [-1800, 0, 1800], [-6, 0, 6])
  const skewX = useSpring(rawSkew, { stiffness: 180, damping: 24 })
  return (
    <div className="marquee" aria-hidden="true">
      <motion.div className="marquee__track" style={{ animationDuration: `${speed}s`, animationDirection: reverse ? 'reverse' : 'normal', skewX }}>
        {row.map((t, i) => (
          <span key={i} className="marquee__item">
            {t}
            <svg viewBox="0 0 24 24" width="14" height="14"><path d="M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z" fill="currentColor" /></svg>
          </span>
        ))}
      </motion.div>
    </div>
  )
}

/** Process steps. The left column sticks while each step lights up as it scrolls through the viewport. */
export function Steps({ title = 'How it *works*', eyebrow = 'The procedure', steps, aside }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const h = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  const [litIdx, setLitIdx] = useState(-1)

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (!steps?.length) return
    const next = v <= 0.02 ? -1 : Math.min(steps.length - 1, Math.floor(v * steps.length))
    if (next !== litIdx) setLitIdx(next)
  })

  return (
    <section className="section">
      <div className="container split">
        <div className="steps__sticky">
          <Reveal><span className="eyebrow">{eyebrow}</span></Reveal>
          <SplitHeading className="h2" text={title} />
          {aside && <Reveal delay={0.2}><div className="steps__aside">{aside}</div></Reveal>}
        </div>
        <div ref={ref} className="steps">
          <div className="steps__rail"><motion.span style={{ height: h }} /></div>
          {steps.map((s, i) => (
            <motion.article
              key={s.title}
              className={`step${i <= litIdx ? ' is-lit' : ''}`}
              initial={{ opacity: 0.25, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ margin: '-35% 0px -35% 0px' }}
              transition={{ duration: 0.8, ease }}
            >
              <span className="step__num">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="display h3">{s.title}</h3>
                <p className="muted">{s.body}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function FaqList({ items, defaultOpen = 0 }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="faq">
      {items.map(([q, a], i) => {
        const isOpen = open === i
        return (
          <motion.div key={q} className={`faq__item ${isOpen ? 'is-open' : ''}`} layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease, delay: Math.min(i, 8) * 0.03 }}>
            <button className="faq__q" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen}>
              <span className="faq__n">{String(i + 1).padStart(2, '0')}</span>
              <span className="faq__text">{q}</span>
              <motion.span className="faq__icon" animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.4, ease }}><Plus size={18} /></motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div className="faq__a" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease }}>
                  <p>{a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )
      })}
    </div>
  )
}

export function ServiceGrid({ exclude, division }) {
  const list = (division ? servicesOf(division) : services).filter((s) => s.slug !== exclude)
  return (
    <Stagger className={`svc-grid svc-grid--${list.length}`}>
      {list.map((s) => (
        <motion.div key={s.slug} variants={item} className="svc-cell">
          <Tilt className="svc" max={5}>
            <Link to={s.path} className="svc__link">
              <div className="svc__img"><img src={s.image} alt={s.title} loading="lazy" /></div>
              <div className="svc__body">
                <span className="icon-badge"><Icon name={s.icon} /></span>
                <h3 className="display svc__title">{s.title}</h3>
                <p className="muted">{s.short}</p>
                <span className="svc__more">Explore <ArrowUpRight size={16} /></span>
              </div>
            </Link>
          </Tilt>
        </motion.div>
      ))}
    </Stagger>
  )
}

/** The three Sethupathy divisions, each with its own services listed. */
export function DivisionCards() {
  const { isTa, t } = useLang()
  return (
    <Stagger className="divs">
      {divisions.map((d, i) => (
        <motion.article key={d.id} variants={item} className={`div-card div-card--${d.id}`}>
          <Link to={d.path} className="div-card__img">
            <img src={d.image} alt={d.name} loading="lazy" />
            <span className="div-card__num">0{i + 1}</span>
          </Link>
          <div className="div-card__body">
            <span className="icon-badge"><Icon name={d.icon} /></span>
            <span className="eyebrow">{isTa ? ta.divisions[d.id].tagline : d.tagline}</span>
            <h3 className="display div-card__title"><Link to={d.path}>{isTa ? ta.divisions[d.id].name : d.name}</Link></h3>
            <p className="muted">{isTa ? ta.divisions[d.id].short : d.short}</p>
            <ul className="div-card__list">
              {servicesOf(d.id).map((s) => (
                <li key={s.slug}><Link to={s.path}><Icon name={s.icon} size={16} /> {isTa ? ta.services[s.slug].nav : s.nav} <ArrowUpRight size={14} className="div-card__arrow" /></Link></li>
              ))}
            </ul>
            <Link to={d.path} className="btn btn-ghost div-card__cta">{t(`Visit ${d.name}`, `${ta.divisions[d.id].name} பார்க்க`)} <ArrowUpRight /></Link>
          </div>
        </motion.article>
      ))}
    </Stagger>
  )
}

/** Closing call-to-action strip with address and all phone numbers. */
export function ContactStrip({ title = 'Visit us in *Gandhipuram*.' }) {
  const { t } = useLang()
  return (
    <section className="section-tight">
      <div className="container">
        <div className="cstrip">
          <div className="cstrip__head">
            <Reveal><span className="eyebrow">{t('Get in touch', ta.nav.getInTouch)}</span></Reveal>
            <SplitHeading className="h2" text={title} />
            <Reveal delay={0.1} className="cstrip__ctas">
              <Magnetic><a className="btn btn-gold" href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noreferrer"><WhatsAppIcon /> {t('WhatsApp us', 'WhatsApp செய்க')}</a></Magnetic>
              <Magnetic><BookVisitButton className="btn btn-ghost" /></Magnetic>
              <Magnetic><Link className="btn btn-ghost" to="/contact">{t('Contact page', ta.nav.contact)} <ArrowUpRight /></Link></Magnetic>
            </Reveal>
          </div>
          <Stagger className="cstrip__list">
            <motion.a variants={item} href={company.mapLink} target="_blank" rel="noreferrer"><MapPin /><span>{company.addressLines[0]}<small>{company.addressLines.slice(1).join(', ')}</small></span></motion.a>
            {company.phones.map((p) => (
              <motion.a key={p.raw} variants={item} href={`tel:${p.raw}`}><Phone /><span>{p.display}<small>{p.label}</small></span></motion.a>
            ))}
            <motion.a variants={item} href={`mailto:${company.email}`}><Mail /><span>{company.email}<small>Email</small></span></motion.a>
          </Stagger>
        </div>
      </div>
    </section>
  )
}

export function PaymentMethods() {
  return (
    <section className="section">
      <div className="container">
        <div className="sec-head">
          <Reveal><span className="eyebrow">Our payment methods</span></Reveal>
          <SplitHeading className="h2" text="Paid your way, *instantly*." />
          <Reveal delay={0.1}><p className="lead">Your convenience is our utmost priority. Choose any of the following methods to receive your payment.</p></Reveal>
        </div>
        <Stagger className="grid grid-4">
          {gold.payments.map((p, i) => (
            <motion.div key={p.title} variants={item} className="card pay">
              <span className="pay__n">Method {i + 1}</span>
              <span className="icon-badge"><Icon name={p.icon} /></span>
              <h3 className="display pay__t">{p.title}</h3>
              <p className="muted">{p.note}</p>
            </motion.div>
          ))}
        </Stagger>
        <Reveal><p className="pay__note"><Wallet size={16} /> {gold.paymentNote}</p></Reveal>
      </div>
    </section>
  )
}

export function DocLinks() {
  const links = [
    { to: '/faq#selling', icon: FileCheck2, t: 'Eligibility to sell gold', d: 'One photo ID and one address proof is all you need.' },
    { to: '/faq#selling', icon: Wallet, t: 'Payment procedures', d: 'Cash*, IMPS, NEFT or RTGS, paid on the spot.' },
    { to: '/faq', icon: HelpCircle, t: 'Frequently asked questions', d: 'Answers on valuation, charges, release and buyback.' },
  ]
  return (
    <section className="section-tight">
      <div className="container">
        <Reveal><span className="eyebrow">Documentation · Eligibility · Payments</span></Reveal>
        <Stagger className="grid grid-3 doclinks">
          {links.map((l) => (
            <motion.div key={l.t} variants={item}>
              <Link to={l.to} className="doclink">
                <l.icon size={22} strokeWidth={1.5} />
                <span><strong>{l.t}</strong><small>{l.d}</small></span>
                <ArrowUpRight size={18} className="doclink__arrow" />
              </Link>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

export function Prose({ eyebrow, title, paras, image, flip = false }) {
  return (
    <section className="section">
      <div className={`container split ${flip ? 'split--flip' : ''}`}>
        <div>
          {eyebrow && <Reveal><span className="eyebrow">{eyebrow}</span></Reveal>}
          <SplitHeading className="h2" text={title} />
        </div>
        <div className="prose">
          {paras.map((p, i) => <Reveal key={i} delay={i * 0.08}><p className={i === 0 ? 'lead' : 'muted'}>{p}</p></Reveal>)}
          {image && <Reveal delay={0.15}><div className="img-frame prose__img"><img src={image} alt={title.replace(/\*/g, '')} loading="lazy" /></div></Reveal>}
        </div>
      </div>
    </section>
  )
}

const STAT_RINGS = [0.92, 0.85, 0.96, 1]

/** Trust stats strip with scroll-drawn SVG gold progress rings and animated counters. */
export function StatsStrip() {
  const { isTa } = useLang()
  return (
    <div className="stats">
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <defs>
          <linearGradient id="stat-gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9a7230" />
            <stop offset="50%" stopColor="#f6dc9b" />
            <stop offset="100%" stopColor="#d9b25f" />
          </linearGradient>
        </defs>
      </svg>
      {stats.map((s, i) => (
        <Reveal key={s.label} delay={i * 0.08} className="stat">
          <div className="stat__ring" aria-hidden="true">
            <svg viewBox="0 0 48 48">
              <circle className="stat__ring-track" cx="24" cy="24" r="19" />
              <motion.circle
                className="stat__ring-fill"
                cx="24"
                cy="24"
                r="19"
                stroke="url(#stat-gold-grad)"
                initial={{ pathLength: 0, opacity: 0.4 }}
                whileInView={{ pathLength: STAT_RINGS[i] ?? 0.9, opacity: 1 }}
                viewport={{ once: true, amount: 0.45 }}
                transition={{ duration: 1.35, delay: 0.1 + i * 0.1, ease }}
              />
            </svg>
            <span className="mono">{String(i + 1).padStart(2, '0')}</span>
          </div>
          <strong className="display">
            <Counter
              to={s.value}
              prefix={s.prefix}
              suffix={s.suffix}
              display={isTa && ta.home.stats[i].display ? ta.home.stats[i].display : s.display}
            />
          </strong>
          <span>{isTa ? ta.home.stats[i].label : s.label}</span>
          <motion.i
            className="stat__rule"
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 0.9, delay: 0.2 + i * 0.1, ease }}
          />
        </Reveal>
      ))}
    </div>
  )
}

/** Side-by-side comparison of Sethupathy's XRF + Mettler standard vs traditional buyers. */
export function XrfCompare() {
  const { isTa, t } = useLang()
  const stageRef = useRef(null)
  const dragging = useRef(false)
  const [split, setSplit] = useState(56)

  const updateSplit = (clientX) => {
    const el = stageRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    if (!rect.width) return
    const pct = ((clientX - rect.left) / rect.width) * 100
    setSplit(Math.round(Math.max(12, Math.min(88, pct))))
  }

  const rows = isTa
    ? ta.trust.xcompRows
    : [
        ['Purity check', '1-min non-destructive XRF spectrometer', 'Acid scratch or melting before quoting'],
        ['Weight accuracy', 'Calibrated Mettler Toledo 0.01 g balance', 'Unverified or rounded weighing'],
        ['Melting / wastage', 'Zero melting loss — 100% transparent math', 'Hidden wastage or impurity deductions'],
        ['Payout speed', 'Instant cash*, IMPS, NEFT or RTGS on spot', 'Delayed settlement or cheque clearing'],
      ]
  const headers = isTa ? ta.trust.xcompHeaders : ['Step', 'Sethupathy Goldcorp', 'Typical local buyers']
  return (
    <div className="xcomp card">
      <div className="xcomp__head">
        <div>
          <span className="eyebrow">{t('The Sethupathy standard', ta.trust.xcompEyebrow)}</span>
          <h3 className="display h3" style={{ marginTop: 8 }}>
            {isTa ? <>XRF வெளிப்படைத்தன்மை vs <em>சாதாரண</em> வியாபாரிகள்.</> : <>XRF transparency vs. <em>traditional</em> buyers.</>}
          </h3>
        </div>
        <span className="pill mono"><ShieldCheck size={14} style={{ color: 'var(--ok)' }} /> {t('Zero hidden deductions', ta.trust.xcompPill)}</span>
      </div>

      <div
        ref={stageRef}
        className="xcomp__split"
        onPointerDown={(e) => {
          dragging.current = true
          e.currentTarget.setPointerCapture?.(e.pointerId)
          updateSplit(e.clientX)
        }}
        onPointerMove={(e) => {
          if (dragging.current) updateSplit(e.clientX)
        }}
        onPointerUp={() => { dragging.current = false }}
        onPointerCancel={() => { dragging.current = false }}
      >
        <div className="xcomp__pane xcomp__pane--old">
          <img src="/img/hero-necklace.webp" alt="" loading="lazy" />
          <div className="xcomp__scratches" aria-hidden="true" />
          <span className="xcomp__badge xcomp__badge--old mono">
            <X size={12} /> {isTa ? 'சாதாரண உருக்கல் / அமில சோதனை' : 'Acid Scratch & Melt Test'}
          </span>
          <div className="xcomp__stat xcomp__stat--old mono">
            <strong>{isTa ? '0.3–1.5% இழப்பு' : '0.3–1.5% Weight Loss'}</strong>
            <span>{isTa ? 'துல்லியமற்ற மதிப்பீடு' : 'Touchstone & surface etching'}</span>
          </div>
        </div>

        <div className="xcomp__pane xcomp__pane--new" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}>
          <img src="/img/hero-necklace.webp" alt={isTa ? '60 வினாடி XRF சோதனை' : 'Non-destructive 60-second XRF purity test'} loading="lazy" />
          <div className="xcomp__laser" aria-hidden="true" />
          <span className="xcomp__badge xcomp__badge--new mono">
            <Check size={12} /> {isTa ? '60 வினாடி XRF சோதனை' : '60-Sec Non-Destructive XRF'}
          </span>
          <div className="xcomp__stat xcomp__stat--new mono">
            <strong>91.62% Au · 0.00 g {isTa ? 'சேதம்' : 'Loss'}</strong>
            <span>{isTa ? 'சிறிதும் சேதமில்லாத XRF' : '100% intact · Mettler Toledo 0.01 g'}</span>
          </div>
        </div>

        <div
          className="xcomp__divider"
          style={{ left: `${split}%` }}
          role="slider"
          tabIndex={0}
          aria-label={isTa ? 'XRF மற்றும் சாதாரண சோதனை ஒப்பீடு' : 'Drag to compare XRF test vs traditional melt test'}
          aria-valuemin={12}
          aria-valuemax={88}
          aria-valuenow={split}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') setSplit((v) => Math.max(12, v - 5))
            if (e.key === 'ArrowRight') setSplit((v) => Math.min(88, v + 5))
          }}
        >
          <span className="xcomp__knob">
            <MoveHorizontal size={16} />
          </span>
        </div>
        <span className="xcomp__hint mono">{isTa ? 'இழுத்து ஒப்பிடவும்' : 'Drag to compare'}</span>
      </div>

      <div className="xcomp__table" role="table" aria-label="Testing and payout comparison">
        <div className="xcomp__row xcomp__row--hdr" role="row">
          <span role="columnheader">{headers[0]}</span>
          <span role="columnheader">{headers[1]}</span>
          <span role="columnheader">{headers[2]}</span>
        </div>
        {rows.map(([step, ours, theirs]) => (
          <div key={step} className="xcomp__row" role="row">
            <strong role="cell">{step}</strong>
            <span role="cell" className="xcomp__ok"><Check size={15} /> {ours}</span>
            <span role="cell" className="xcomp__no"><X size={15} /> {theirs}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/** Side-by-side comparison helping visitors pick EMI Buyback vs Gold Loan. */
export function EmiVsLoanCompare() {
  const { isTa } = useLang()
  const rows = isTa
    ? [
        ['பொருந்தும் நகை', '₹1 லட்சத்திற்கும் மேற்பட்ட தங்கம் & வைர நகை', 'எந்த மதிப்புள்ள தங்க நகைக்கும்'],
        ['தவணை காலம்', '3 அல்லது 6 மாதத் தவணைகள்', 'நெகிழ்வான கடன் காலம்'],
        ['மதிப்பீடு', 'விற்பனை மதிப்பு வரை முழு தொகை', 'கடன் விதிகளுக்கு ஏற்ப LTV வரம்பு'],
        ['சிறந்த தேர்வு', 'பெரிய தொகை தேவை & மாதத் தவணையில் திருப்ப', 'குறுகிய கால அவசர பணத் தேவைக்கு'],
      ]
    : [
        ['Eligibility', 'Gold & diamond jewellery above ₹1 lakh', 'Any eligible gold jewellery'],
        ['Repayment tenure', 'Fixed 3 or 6 monthly instalments', 'Flexible gold loan repayment'],
        ['Valuation payout', 'Up to full sale valuation at counter', 'Loan-to-value % based on purity'],
        ['Best suited when', 'You need maximum cash & plan to reclaim in 3–6 mo', 'You want a standard short-term pledge loan'],
      ]
  const headers = isTa
    ? ['அம்சம்', 'EMI திரும்பப் பெறுதல் (Sethupathy Gold)', 'தங்கக் கடன் (Sethupathy Finance)']
    : ['Feature', 'EMI Buyback (Sethupathy Gold)', 'Gold Loan (Sethupathy Finance)']

  return (
    <div className="xcomp card">
      <div className="xcomp__head">
        <div>
          <span className="eyebrow">{isTa ? 'சரியான தேர்வை செய்யுங்கள்' : 'Choose what fits'}</span>
          <h3 className="display h3" style={{ marginTop: 8 }}>
            {isTa ? <>EMI திரும்பப் பெறுதல் vs <em>தங்கக் கடன்</em>.</> : <>EMI Buyback vs. <em>Gold Loan</em>.</>}
          </h3>
        </div>
        <Link to="/gold-loan" className="btn btn-ghost">
          {isTa ? 'தங்கக் கடன் பார்க்க' : 'Explore Gold Loan'} <ArrowUpRight size={15} />
        </Link>
      </div>
      <div className="xcomp__table" role="table" aria-label="EMI Buyback vs Gold Loan comparison">
        <div className="xcomp__row xcomp__row--hdr" role="row">
          <span role="columnheader">{headers[0]}</span>
          <span role="columnheader">{headers[1]}</span>
          <span role="columnheader">{headers[2]}</span>
        </div>
        {rows.map(([feat, emiCol, loanCol]) => (
          <div key={feat} className="xcomp__row" role="row">
            <strong role="cell">{feat}</strong>
            <span role="cell" className="xcomp__ok"><Check size={15} /> {emiCol}</span>
            <span role="cell" className="xcomp__ok"><Check size={15} /> {loanCol}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
