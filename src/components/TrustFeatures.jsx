import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, BadgeCheck, Check, FileCheck2, MapPin, ShieldCheck } from 'lucide-react'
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

const DOC_SCENARIOS = [
  {
    id: 'walkin',
    label: 'Walk-in Sale',
    taLabel: 'நேரடி விற்பனை',
    badge: 'Bills not mandatory',
    taBadge: 'அசல் ரசீது கட்டாயம் இல்லை',
    items: [
      { en: 'Gold jewellery, coins, or bars for non-destructive XRF check', ta: 'XRF தூய்மை சோதனைக்கான தங்க நகைகள், நாணயங்கள் அல்லது கட்டிகள்' },
      { en: '1 Govt Photo ID (Aadhaar, PAN, Passport, or Driving Licence)', ta: '1 அரசு புகைப்பட அடையாள அட்டை (ஆதார், PAN, பாஸ்போர்ட் அல்லது ஓட்டுநர் உரிமம்)' },
      { en: '1 Address Proof matching your ID', ta: 'உங்கள் அடையாள அட்டையுடன் பொருந்தும் 1 முகவரிச் சான்று' },
    ],
  },
  {
    id: 'release',
    label: 'Pledge Release (30g+)',
    taLabel: 'அடகு மீட்பு (30g+)',
    badge: 'Same-day bank settlement',
    taBadge: 'ஒரே நாளில் வங்கி அடகு மீட்பு',
    items: [
      { en: 'Original bank / NBFC / pawnbroker pledge receipt', ta: 'அசல் வங்கி / நிதி நிறுவன / அடகு ரசீது' },
      { en: 'Photo ID, Address Proof & cheque book (for balance payout)', ta: 'புகைப்பட அடையாள அட்டை, முகவரிச் சான்று & காசோலைப் புத்தகம் (மீதித் தொகைக்கு)' },
      { en: 'Confirmed loan release figure (principal + interest) from lender', ta: 'வங்கியிலிருந்து உறுதிப்படுத்தப்பட்ட மீட்புத் தொகை (அசல் + வட்டி)' },
    ],
  },
  {
    id: 'outstation',
    label: 'Outstation Visitor',
    taLabel: 'வெளியூர் வாடிக்கையாளர்',
    badge: 'Tirupur · Pollachi · Erode',
    taBadge: 'திருப்பூர் · பொள்ளாச்சி · ஈரோடு',
    items: [
      { en: 'Gold items ready for XRF scan & Mettler Toledo 0.01 g weighing', ta: 'XRF சோதனை மற்றும் எடைக்கான தங்க நகைகள்' },
      { en: '1 Govt Photo ID + 1 local Address Proof', ta: '1 அரசு புகைப்பட அடையாள அட்டை + 1 உள்ளூர் முகவரிச் சான்று' },
      { en: '1 native Address Proof (required for non-local residents)', ta: '1 சொந்த ஊர் முகவரிச் சான்று (வெளியூர் வாடிக்கையாளர்களுக்கு)' },
    ],
  },
  {
    id: 'age18',
    label: 'Age 18–21 Seller',
    taLabel: '18–21 வயது விற்பனையாளர்',
    badge: 'Written parent consent required',
    taBadge: 'பெற்றோர் எழுத்துப்பூர்வ சம்மதம்',
    items: [
      { en: 'Your valid Govt Photo ID & Address Proof (18+ only; strictly no minors)', ta: 'உங்கள் அரசு புகைப்பட அடையாள அட்டை & முகவரிச் சான்று (18+ மட்டுமே)' },
      { en: 'Written consent letter from parents or legal guardian', ta: 'பெற்றோர் அல்லது சட்டப்பூர்வ பாதுகாவலரின் எழுத்துப்பூர்வ சம்மதக் கடிதம்' },
      { en: 'Parents’ / guardian’s Photo ID & Address Proof copy', ta: 'பெற்றோர் / பாதுகாவலரின் புகைப்பட அடையாள அட்டை & முகவரிச் சான்று' },
    ],
  },
  {
    id: 'rtgs',
    label: 'Payout ₹2L+ (NEFT/RTGS)',
    taLabel: '₹2 லட்சம்+ (NEFT / RTGS)',
    badge: 'Below ₹2L NEFT · ₹2L+ RTGS',
    taBadge: '₹2L கீழ் NEFT · ₹2L+ RTGS',
    items: [
      { en: 'Cheque leaf or passbook showing account holder name, A/c No. & type', ta: 'கணக்குதாரர் பெயர், கணக்கு எண் & வகை கொண்ட காசோலை அல்லது பாஸ்புக்' },
      { en: 'Bank name, branch & IFSC code for NEFT / RTGS credit', ta: 'வங்கி பெயர், கிளை மற்றும் IFSC குறியீடு (NEFT / RTGS பரிமாற்றத்திற்கு)' },
      { en: 'Valid Photo ID & Address Proof matching bank records', ta: 'வங்கிப் பதிவுகளுடன் பொருந்தும் புகைப்பட அடையாள அட்டை & முகவரிச் சான்று' },
    ],
  },
]

/** Interactive pre-visit document readiness checker for /gold & /gold-loan-takeover. */
export function DocumentChecklist({ defaultScenario = 'walkin' }) {
  const { isTa, t } = useLang()
  const [scenarioId, setScenarioId] = useState(defaultScenario)
  const [checked, setChecked] = useState({})
  const current = DOC_SCENARIOS.find((s) => s.id === scenarioId) || DOC_SCENARIOS[0]

  const toggle = (idx) => {
    const key = `${current.id}-${idx}`
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const doneCount = current.items.filter((_, idx) => checked[`${current.id}-${idx}`]).length
  const allReady = doneCount === current.items.length
  const waText = `Hi Sethupathy Goldcorp, I'm planning a visit (${current.label}). Could you confirm the required documents?`

  return (
    <div className="doccheck card">
      <div className="doccheck__head">
        <div>
          <span className="eyebrow">
            <FileCheck2 size={13} style={{ verticalAlign: '-2px', marginRight: 6 }} />
            {t('Before you leave home', 'வீட்டை விட்டு புறப்படும் முன்')}
          </span>
          <h3 className="display h3" style={{ marginTop: 8 }}>
            {isTa ? <>உங்கள் வருகைக்கு <em>தேவையான ஆவணங்கள்</em>.</> : <>Pre-visit <em>document checklist</em>.</>}
          </h3>
          <p className="muted" style={{ margin: '6px 0 0', fontSize: 13 }}>
            {t('Pick your situation below and tick what you have ready — one smooth visit, zero surprises.', 'உங்கள் சூழ்நிலையைத் தேர்ந்தெடுத்து தயாராக உள்ள ஆவணங்களைத் டிக் செய்யுங்கள்.')}
          </p>
        </div>
        <span className={`pill mono doccheck__badge ${allReady ? 'is-ready' : ''}`}>
          <ShieldCheck size={14} />
          {isTa ? current.taBadge : current.badge}
        </span>
      </div>

      <div className="doccheck__tabs" role="tablist" aria-label={t('Customer visit scenario', 'வாடிக்கையாளர் நிலை')}>
        {DOC_SCENARIOS.map((s) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={s.id === current.id}
            className={`preset-chip ${s.id === current.id ? 'on' : ''}`}
            onClick={() => setScenarioId(s.id)}
          >
            {isTa ? s.taLabel : s.label}
          </button>
        ))}
      </div>

      <div className="doccheck__grid">
        {current.items.map((item, idx) => {
          const isOn = !!checked[`${current.id}-${idx}`]
          return (
            <button
              key={`${current.id}-${idx}`}
              type="button"
              className={`doccheck__item ${isOn ? 'on' : ''}`}
              onClick={() => toggle(idx)}
            >
              <span className="doccheck__box">{isOn && <Check size={14} />}</span>
              <span>{isTa ? item.ta : item.en}</span>
            </button>
          )
        })}
      </div>

      <div className="doccheck__foot">
        <span className={`mono doccheck__status ${allReady ? 'ok' : ''}`}>
          {allReady
            ? t('All set — ready for counter valuation!', 'அனைத்தும் தயார் — உடனடி மதிப்பீட்டிற்கு வரலாம்!')
            : `${doneCount}/${current.items.length} ${t('checked', 'சரிபார்க்கப்பட்டது')}`}
        </span>
        <a
          className="btn btn-ghost"
          href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(waText)}`}
          target="_blank"
          rel="noreferrer"
        >
          <WhatsAppIcon size={16} /> {t('Confirm docs on WhatsApp', 'WhatsApp-ல் ஆவணங்களை உறுதிப்படுத்த')} <ArrowUpRight size={15} />
        </a>
      </div>
    </div>
  )
}
