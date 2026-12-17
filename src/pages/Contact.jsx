import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Check, Clock, Copy, Mail, MapPin, Phone, Send, ShieldCheck } from 'lucide-react'
import { WhatsAppIcon } from '../components/Icon'
import { BookVisitButton, StoreStatusPill } from '../components/BookingModal'
import { company } from '../data/content'
import { ta } from '../data/ta'
import useLang from '../hooks/useLang'
import { Reveal, SplitHeading, Stagger, ease, item } from '../components/motion'
import { PageHero } from '../components/Sections'
import './pages.css'

const TOPICS = [
  { id: 'sell', en: 'Sell Gold / Silver', ta: 'தங்கம் / வெள்ளி விற்க' },
  { id: 'loan', en: 'Gold Loan', ta: 'தங்கக் கடன்' },
  { id: 'release', en: 'Loan Release', ta: 'அடகு மீட்பு' },
  { id: 'showroom', en: 'Jewellery / Chits', ta: 'நகை / சீட்டு' },
  { id: 'general', en: 'General', ta: 'பொதுவானது' },
]

export default function Contact() {
  const { isTa, t } = useLang()
  const pt = ta.pages
  const [topic, setTopic] = useState('sell')
  const [f, setF] = useState({ name: '', email: '', phone: '', message: '' })
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState('')
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const activeTopic = TOPICS.find((tp) => tp.id === topic)?.en || 'General'
  const body = `Topic: ${activeTopic}\nName: ${f.name}\nEmail: ${f.email}\nPhone: ${f.phone}\n\n${f.message}`

  const copyText = (val, key) => {
    navigator.clipboard?.writeText(val).then(() => {
      setCopied(key)
      setTimeout(() => setCopied(''), 1800)
    }).catch(() => {})
  }

  const submit = (e) => {
    e.preventDefault()
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(`[${activeTopic}] Enquiry from ${f.name}`)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <>
      <PageHero eyebrow={t('Contact us', ta.nav.contact)} title={t('Drop us a *line*.', pt.contactHeroTitle)} lead="Visit us at Sowma Complex, Gandhipuram, call any of our numbers, or send a message. We’ll get back to you quickly." image="/img/contact-choker.webp" crumbs={[t('Contact us', ta.nav.contact)]} />
      <section className="section-tight">
        <div className="container contact">
          <div className="contact__side">
            <Stagger className="contact__cards">
              <motion.a variants={item} href={company.mapLink} target="_blank" rel="noreferrer" className="card ccard">
                <span className="icon-badge"><MapPin /></span>
                <span className="eyebrow">{t('Address', ta.chrome.addressTitle)}</span>
                <p>{company.addressLines.map((l, i) => <span key={l}>{i > 0 && <br />}{l}</span>)}</p>
                <span className="ccard__tag mono">{isTa ? 'வரைபடத்தில் திறக்க' : 'Open in Google Maps'}</span>
                <ArrowUpRight className="ccard__arrow" />
              </motion.a>
              <motion.div variants={item} className="card ccard">
                <span className="icon-badge"><Phone /></span>
                <span className="eyebrow">{t('Phone', ta.chrome.phoneTitle)}</span>
                <p className="ccard__phones">{company.phones.map((p) => <a key={p.raw} href={`tel:${p.raw}`}>{p.display} <small>{p.label}</small></a>)}</p>
                <button type="button" className="ccard__copy mono" onClick={() => copyText(company.phone, 'phone')}>
                  {copied === 'phone' ? <><Check size={12} /> {t('Copied', pt.copied)}</> : <><Copy size={12} /> {t('Copy mobile', pt.copyPhone)}</>}
                </button>
              </motion.div>
              <motion.div variants={item} className="card ccard">
                <span className="icon-badge"><Mail /></span>
                <span className="eyebrow">{t('Email', ta.chrome.emailTitle)}</span>
                <p><a href={`mailto:${company.email}`}>{company.email}</a></p>
                <button type="button" className="ccard__copy mono" onClick={() => copyText(company.email, 'email')}>
                  {copied === 'email' ? <><Check size={12} /> {t('Copied', pt.copied)}</> : <><Copy size={12} /> {t('Copy email', pt.copyEmail)}</>}
                </button>
              </motion.div>
              <motion.a variants={item} href={`https://wa.me/${company.whatsapp}?text=GOLD`} target="_blank" rel="noreferrer" className="card ccard ccard--gold sheen">
                <span className="icon-badge"><WhatsAppIcon /></span>
                <span className="eyebrow">WhatsApp</span>
                <p>{isTa ? 'இன்றைய விலைக்கு “GOLD” அல்லது “SILV” என அனுப்பவும்.' : 'Send “GOLD” or “SILV” for today’s buying price.'}</p>
                <span className="ccard__tag ccard__tag--gold mono">{isTa ? 'இப்போது உரையாடவும்' : 'Chat on WhatsApp'}</span>
                <ArrowUpRight className="ccard__arrow" />
              </motion.a>
            </Stagger>

            <Reveal className="card contact__hours">
              <div className="contact__hours-top">
                <StoreStatusPill />
                <span className="contact__hours-time mono">
                  <Clock size={13} /> {isTa ? 'திங்கள்–சனி · 10:00 AM – 7:30 PM' : 'Mon – Sat · 10:00 AM – 7:30 PM IST'}
                </span>
              </div>
              <p className="muted">
                {isTa
                  ? 'காந்திபுரம் கிளையில் நெரிசலற்ற தனி XRF மதிப்பீட்டு நேரத்தை முன்பதிவு செய்யுங்கள்.'
                  : 'Reserve a quiet, private XRF valuation counter or request a 5-minute phone callback.'}
              </p>
              <div className="contact__hours-act">
                <BookVisitButton className="btn btn-gold" />
              </div>
            </Reveal>
          </div>

          <Reveal className="contact__form card">
            <div className="contact__form-head">
              <div>
                <span className="eyebrow">{isTa ? 'நேரடி உதவி' : 'Direct desk · Replies within 15 min'}</span>
                <SplitHeading as="h2" className="h3" text={t('Send us a *message*', pt.contactFormTitle)} />
              </div>
              <span className="pill mono"><ShieldCheck size={14} style={{ color: 'var(--ok)' }} /> {isTa ? '100% தனிப்பட்ட தகவல்' : 'Private & Confidential'}</span>
            </div>

            <div className="contact__topics" role="group" aria-label={isTa ? 'விசாரணை தலைப்பு' : 'Enquiry topic'}>
              {TOPICS.map((tp) => (
                <button
                  key={tp.id}
                  type="button"
                  className={`preset-chip ${topic === tp.id ? 'on' : ''}`}
                  onClick={() => setTopic(tp.id)}
                >
                  {isTa ? tp.ta : tp.en}
                </button>
              ))}
            </div>

            <form onSubmit={submit} className="form">
              <div className="grid grid-2">
                <div className="field">
                  <label htmlFor="n">{t('Your name *', pt.contactName)}</label>
                  <input id="n" className="input" required placeholder={isTa ? 'எ.கா. கார்த்திக்' : 'e.g. Karthik Subramanian'} value={f.name} onChange={set('name')} autoComplete="name" />
                </div>
                <div className="field">
                  <label htmlFor="e">{t('Your email *', pt.contactEmail)}</label>
                  <input id="e" type="email" className="input" required placeholder="karthik@example.com" value={f.email} onChange={set('email')} autoComplete="email" />
                </div>
              </div>
              <div className="field">
                <label htmlFor="p">{t('Contact number *', pt.contactPhone)}</label>
                <input id="p" type="tel" className="input" required placeholder="+91 98xxx xxxxx" value={f.phone} onChange={set('phone')} autoComplete="tel" />
              </div>
              <div className="field">
                <label htmlFor="m">{t('Message', pt.contactMsg)}</label>
                <textarea id="m" rows={4} className="input" placeholder={isTa ? 'உத்தேச எடை, காரட் அல்லது கேள்வியை எழுதுங்கள்…' : 'Share approx. gold weight, purity, or your question…'} value={f.message} onChange={set('message')} />
              </div>
              <div className="form__actions">
                <button type="submit" className="btn btn-gold">
                  {sent ? <><Check /> {t('Opening your email app', pt.contactOpening)}</> : <>{t('Send message', pt.contactSend)} <Send /></>}
                </button>
                <a className="btn btn-ghost" href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(body)}`} target="_blank" rel="noreferrer">
                  <WhatsAppIcon /> {t('Send on WhatsApp', pt.contactWa)}
                </a>
              </div>
            </form>
          </Reveal>
        </div>
      </section>
      <section className="section-tight">
        <div className="container">
          <div className="sec-head sec-head--row" style={{ marginBottom: 22 }}>
            <div>
              <Reveal><span className="eyebrow">{isTa ? 'சௌமா காம்ப்ளக்ஸ், காந்திபுரம்' : 'Inside our Gandhipuram branch'}</span></Reveal>
              <SplitHeading as="h2" className="h2" text={isTa ? 'தனிப்பட்ட *மதிப்பீட்டு* அறைகள்.' : 'Calm, private *valuation* counters.'} />
            </div>
          </div>
          <Stagger className="grid grid-3 contact-gallery">
            {[
              { img: '/img/showroom-lounge.webp', tag: '01 · Lounge', title: isTa ? 'தனி வாடிக்கையாளர் அறை' : 'Private Consultation Lounge', sub: isTa ? 'நெரிசலற்ற அமைதியான சேவை' : 'Quiet ground-floor counter for confidential visits' },
              { img: '/img/xrf-weighing.webp', tag: '02 · Precision Lab', title: isTa ? 'துல்லிய எடை & MXGT PXI XRF' : 'Mettler Toledo & MXGT PXI XRF', sub: isTa ? 'உங்கள் கண்முன்னே 60 வினாடி சோதனை' : 'Calibrated 0.01 g scale & non-destructive XRF scan' },
              { img: '/img/about-bust.webp', tag: '03 · Showroom', title: isTa ? '916 ஹால்மார்க் நகைகள்' : 'Hallmarked Bridal & Chits', sub: isTa ? '22K 916 நகைகள் & டிஜி கோல்ட்' : 'Zero hidden deductions across all 3 divisions' },
            ].map((g) => (
              <motion.figure key={g.img} variants={item} className="card cphoto">
                <div className="cphoto__img">
                  <img src={g.img} alt={g.title} loading="lazy" />
                  <span className="cphoto__tag mono">{g.tag}</span>
                </div>
                <figcaption>
                  <strong className="display">{g.title}</strong>
                  <span className="muted">{g.sub}</span>
                </figcaption>
              </motion.figure>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section-tight">
        <div className="container visit-grid">
          <Reveal className="card visit-card">
            <span className="eyebrow">{isTa ? 'வருகை வழிகாட்டி' : 'Arrival & ID Checklist'}</span>
            <h3 className="display h3">{isTa ? 'காந்திபுரம் கிளைக்கு வர' : 'Visiting Sowma Complex'}</h3>
            <ul className="visit-list">
              <li><MapPin size={16} /> <span>{isTa ? 'கிராஸ் கட் சாலை, 2-வது தெரு — தரைத்தளம் (படிகள் ஏறத் தேவையில்லை)' : 'Ground Floor access · Off Cross Cut Road, 2nd Street'}</span></li>
              <li><ShieldCheck size={16} /> <span>{isTa ? 'தங்கம் விற்க / மீட்க: 1 புகைப்பட அடையாள அட்டை + 1 முகவரிச் சான்று' : 'Carry 1 Photo ID + 1 Address Proof for selling or loan release'}</span></li>
              <li><ShieldCheck size={16} /> <span>{isTa ? `அரசு பதிவு நிறுவனம் · GSTIN ${company.gstin}` : `Govt Registered Company · GSTIN ${company.gstin}`}</span></li>
              <li><Clock size={16} /> <span>{isTa ? 'திங்கள் – சனி · காலை 10:00 – இரவு 7:30' : 'Mon – Sat · 10:00 AM – 7:30 PM IST (Sun closed)'}</span></li>
            </ul>
            <a className="btn btn-gold" href={company.mapLink} target="_blank" rel="noreferrer">
              {isTa ? 'Google Maps-ல் வழிகாட்டுதல்' : 'Get Google Maps Directions'} <ArrowUpRight size={15} />
            </a>
          </Reveal>
          <motion.div className="map" initial={{ clipPath: 'inset(10% 10% 10% 10% round 28px)', opacity: 0 }} whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 28px)', opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.3, ease }}>
            <iframe title="Sethupathy on Google Maps" src={company.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          </motion.div>
        </div>
      </section>
    </>
  )
}
