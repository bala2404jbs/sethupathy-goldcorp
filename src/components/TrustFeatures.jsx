import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, BadgeCheck, MapPin } from 'lucide-react'
import { company, huidMarks, scenarios, trustAssurances } from '../data/content'
import { ta } from '../data/ta'
import useLang from '../hooks/useLang'
import useRates from '../hooks/useRates'
import Icon, { WhatsAppIcon } from './Icon'
import { Reveal, SplitHeading, Stagger, ease, item } from './motion'
import './trust.css'

const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN')

function fmtDate(iso) {
  if (!iso) return ''
  try {
    return new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', timeZone: 'Asia/Kolkata' }).format(new Date(iso))
  } catch {
    return ''
  }
}

/** Coimbatore daily/indicative rate strip synced with /api/rates and /rates.json. */
export function RateBar() {
  const { isTa, t } = useLang()
  const rates = useRates()
  const stamp = fmtDate(rates.updatedAt)
  return (
    <div className="ratebar card">
      <div className="ratebar__head">
        <span className="pill mono">
          <span className={`live ${rates.live ? 'live--ok' : ''}`} />
          {t(`${rates.city} reference`, ta.trust.rateCity)}
          {stamp ? ` · ${stamp}` : ''}
        </span>
        <span className="ratebar__note">{t(rates.note, ta.trust.rateNote)}</span>
      </div>
      <div className="ratebar__grid">
        <div className="ratebar__item">
          <small className="mono">24K · 999 / g</small>
          <strong className="tnum">{inr(rates.gold24k)}*</strong>
        </div>
        <div className="ratebar__item">
          <small className="mono">22K · 916 / g</small>
          <strong className="tnum">{inr(rates.gold22k)}*</strong>
        </div>
        <div className="ratebar__item">
          <small className="mono">{isTa ? 'வெள்ளி / g' : 'Silver / g'}</small>
          <strong className="tnum">{inr(rates.silver)}*</strong>
        </div>
        <a
          className="btn btn-gold ratebar__cta"
          href={`https://wa.me/${company.whatsapp}?text=GOLD`}
          target="_blank"
          rel="noreferrer"
        >
          <WhatsAppIcon size={16} /> {t('Live rate on WhatsApp', ta.trust.rateBtn)} <ArrowUpRight size={15} />
        </a>
      </div>
    </div>
  )
}

/** Interactive BIS 916 & HUID Hallmark Stamp Decoder. */
export function HuidDecoder() {
  const { isTa, t } = useLang()
  const [idx, setIdx] = useState(0)
  const marks = isTa ? ta.trust.huidMarks : huidMarks
  const current = marks[idx] || marks[0]

  return (
    <div className="huid card">
      <div className="huid__left">
        <span className="eyebrow">{t('BIS & HUID decoder', ta.trust.huidEyebrow)}</span>
        <h3 className="display h3" style={{ marginTop: 8 }}>
          {isTa ? <>உங்கள் நகையில் உள்ள ஒவ்வொரு <em>முத்திரையையும்</em> அறியுங்கள்.</> : <>Know every <em>stamp</em> on your gold.</>}
        </h3>
        <p className="muted" style={{ margin: '10px 0 0', fontSize: 13 }}>
          {t('Select a hallmark stamp to see what it certifies—and how we verify it in-store.', ta.trust.huidLead)}
        </p>
        <div className="huid__stamps" role="tablist" aria-label="Hallmark stamp selector">
          {marks.map((m, i) => (
            <button
              key={m.code}
              type="button"
              role="tab"
              aria-selected={i === idx}
              className={`huid__stamp ${i === idx ? 'on' : ''}`}
              onClick={() => setIdx(i)}
            >
              {i === idx && <motion.span layoutId="huid-bg" className="huid__bg" transition={{ duration: 0.35, ease }} />}
              <span className="mono">{m.code}</span>
            </button>
          ))}
        </div>
      </div>

      <motion.div
        key={current.code + isTa}
        className="huid__detail"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease }}
      >
        <div className="huid__badge mono">
          <BadgeCheck size={15} /> {current.badge}
        </div>
        <h4 className="display h3">{current.title}</h4>
        <p className="muted" style={{ margin: 0 }}>{current.summary}</p>
      </motion.div>
    </div>
  )
}

/** Assurance badges + regional service scenarios across Coimbatore, Tirupur, Pollachi & Mettupalayam. */
export function TrustBand() {
  const { isTa, t } = useLang()
  const list = isTa ? ta.trust.scenarios : scenarios
  return (
    <section className="section">
      <div className="container" style={{ display: 'grid', gap: 28 }}>
        <div className="sec-head" style={{ marginBottom: 0 }}>
          <Reveal><span className="eyebrow">{t('Standards & regional reach', ta.trust.bandEyebrow)}</span></Reveal>
          <SplitHeading className="h2" text={t('Built on *calibrated* proof.', ta.trust.bandTitle)} />
        </div>

        <Stagger className="grid grid-4">
          {trustAssurances.map((a, i) => (
            <motion.div key={a.title} variants={item} className="card trustcard">
              <span className="icon-badge"><Icon name={a.icon} /></span>
              <h3 className="display h3">{isTa ? ta.trust.assurances[i].title : a.title}</h3>
              <p className="muted" style={{ margin: 0, fontSize: 13 }}>{isTa ? ta.trust.assurances[i].body : a.body}</p>
            </motion.div>
          ))}
        </Stagger>

        <div className="scenarios">
          <div className="scenarios__head">
            <span className="eyebrow">{t('Illustrative walk-in scenarios', ta.trust.scenariosEyebrow)}</span>
            <span className="mono scenarios__sub">{t('Coimbatore · Tirupur · Pollachi · Mettupalayam', ta.trust.scenariosSub)}</span>
          </div>
          <Stagger className="grid grid-3">
            {list.map((s) => (
              <motion.article key={s.city} variants={item} className="card scenario">
                <div className="scenario__top">
                  <span className="scenario__loc"><MapPin size={13} /> {s.city}</span>
                  <span className="mono scenario__metric">{s.metric}</span>
                </div>
                <small className="mono scenario__svc">{s.service}</small>
                <h4 className="display h3">{s.title}</h4>
                <p className="muted" style={{ margin: 0, fontSize: 13 }}>{s.quote}</p>
              </motion.article>
            ))}
          </Stagger>
        </div>

        <div className="truststrip card">
          <div className="truststrip__badges">
            <span className="pill mono"><BadgeCheck size={14} style={{ color: 'var(--ok)' }} /> {t(`Govt Registered · GSTIN ${company.gstin}`, `GSTIN ${company.gstin}`)}</span>
            <span className="pill mono"><BadgeCheck size={14} style={{ color: 'var(--gold)' }} /> BIS 916 · HUID</span>
            <span className="pill mono">Mettler Toledo 0.01 g</span>
            <span className="pill mono">MXGT PXI XRF</span>
            <span className="pill mono">20+ yrs Valuator Experience</span>
          </div>
          <a href={company.mapLink} target="_blank" rel="noreferrer" className="btn btn-ghost">
            {t('View Gandhipuram showroom on Google Maps', 'காந்திபுரம் ஷோரூமை Google Maps-ல் பார்க்க')} <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </section>
  )
}
