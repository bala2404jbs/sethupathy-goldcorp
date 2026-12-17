import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { CalendarRange, Check, Coins, HandCoins, Info, Layers } from 'lucide-react'
import { WhatsAppIcon } from './Icon'
import { company } from '../data/content'
import { ta } from '../data/ta'
import useTheme from '../hooks/useTheme'
import useLang from '../hooks/useLang'
import useRates from '../hooks/useRates'
import EstimateActions from './EstimateActions'
import { RollingNumber, ease } from './motion'
import './tools.css'

const inr = (n) => '₹' + Math.max(0, Math.round(n)).toLocaleString('en-IN')

const PALETTE = {
  dark: { axis: 'rgba(232,200,130,0.4)', grid: 'rgba(232,200,130,0.08)' },
  light: { axis: 'rgba(110,78,22,0.6)', grid: 'rgba(110,78,22,0.12)' },
}

function Tip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="tip">
      {label != null && <div className="tip__l">{label}</div>}
      {payload.map((p) => (
        <div key={p.dataKey ?? p.name} className="tip__r">
          <i style={{ background: p.color }} />
          {p.name}: <strong>{inr(p.value)}</strong>
        </div>
      ))}
    </div>
  )
}

/** /digi-gold: Monthly 24K 999 physical gold accumulator visualiser. */
export function DigiGoldPlanner() {
  const { t } = useLang()
  const dt = ta.tools.digi
  const liveRates = useRates()
  const rateDirty = useRef(false)
  const [monthly, setMonthly] = useState('10000')
  const [months, setMonths] = useState(12)
  const [rate, setRate] = useState(String(liveRates.gold24k))

  useEffect(() => {
    if (!rateDirty.current) setRate(String(liveRates.gold24k))
  }, [liveRates.gold24k])

  const mAmt = Math.max(0, +monthly || 0)
  const rt = Math.max(1000, +rate || 10000)
  const totalSaved = mAmt * months
  const grams = totalSaved / rt
  const meetsMin = grams >= 1
  const coinBlocks = Math.min(24, Math.max(1, Math.round(grams)))
  const waMsg = `Hi Sethupathy Jewellers, I want to start Digi Gold with ${inr(mAmt)}/month for ${months} months (~${grams.toFixed(2)}g of 24K 999 gold).`

  return (
    <div className="tool">
      <div className="tool__form">
        <div className="tool__head">
          <span className="icon-badge"><Layers /></span>
          <div>
            <h3 className="display tool__title">{t('Accumulate 24K 999 gold', dt.title)}</h3>
            <p className="muted">{t('Zero wastage, zero making charges. From 1 gram.', dt.sub)}</p>
          </div>
        </div>
        <div className="presets" aria-label="Monthly Digi Gold presets">
          {[5000, 10000, 20000, 35000].map((v) => (
            <button key={v} type="button" className={`preset-chip ${Number(monthly) === v ? 'on' : ''}`} onClick={() => setMonthly(String(v))}>
              {inr(v)}/mo
            </button>
          ))}
        </div>
        <div className="tool__fields">
          <div className="field">
            <label htmlFor="dg-amt">{t('Monthly transfer', dt.monthly)}</label>
            <div className="numwrap">
              <input id="dg-amt" className="input" type="number" min={1000} step={1000} value={monthly} onChange={(e) => setMonthly(e.target.value)} />
              <span>₹</span>
            </div>
          </div>
          <div className="field">
            <label>{t('Horizon', dt.horizon)}</label>
            <div className="seg">
              {[6, 12, 18, 24].map((tn) => (
                <button key={tn} type="button" className={months === tn ? 'on' : ''} onClick={() => setMonths(tn)}>
                  {months === tn && <motion.span layoutId="seg-dg" className="seg__bg" transition={{ duration: 0.4, ease }} />}
                  <span>{tn} mo</span>
                </button>
              ))}
            </div>
          </div>
          <div className="field">
            <label htmlFor="dg-rate">{t('Indicative 24K 999 rate / g', dt.rate)}</label>
            <div className="numwrap">
              <input id="dg-rate" className="input" type="number" min={1000} step={50} value={rate} onChange={(e) => { rateDirty.current = true; setRate(e.target.value) }} />
              <span>₹</span>
            </div>
          </div>
        </div>
        <div className="tool__actions">
          <a className="btn btn-gold tool__wa" href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(waMsg)}`} target="_blank" rel="noreferrer">
            <WhatsAppIcon /> {t('Register for Digi Gold', dt.waBtn)}
          </a>
          <EstimateActions
            title={t('Digi Gold 24K Plan', dt.title)}
            lines={[
              [t('Monthly transfer', dt.monthly), inr(mAmt)],
              [t('Horizon', dt.horizon), `${months} mo`],
              [t('Accumulated 24K gold', dt.accum), `${grams.toFixed(2)} g`],
            ]}
          />
        </div>
      </div>

      <div className="tool__out">
        <div className="tool__kpis">
          <div className="kpi kpi--big">
            <span>{t('Accumulated 24K gold', dt.accum)}</span>
            <strong className="tnum">{grams.toFixed(2)} g</strong>
          </div>
          <div className="kpi">
            <span>{t('Total invested', dt.invested)}</span>
            <strong><RollingNumber value={totalSaved} /></strong>
          </div>
          <div className="kpi">
            <span>{t('Wastage / making', dt.wastage)}</span>
            <strong className={meetsMin ? 'ok' : 'warn'}>{meetsMin ? '₹0' : 'Min 1 g'}</strong>
          </div>
        </div>

        <div className="chartbox">
          <h4>24K 999 ({grams.toFixed(1)} g · {months} mo)</h4>
          <div key={`${months}-${coinBlocks}`} className="coinstack" aria-hidden="true">
            {Array.from({ length: coinBlocks }, (_, i) => (
              <motion.span
                key={i}
                className="coinstack__bar"
                initial={{ opacity: 0, y: -14, scale: 0.7 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: i * 0.025, type: 'spring', stiffness: 320, damping: 20 }}
                title={`~${((i + 1) * (grams / coinBlocks)).toFixed(1)} g`}
              >
                <Coins size={12} /> 24K
              </motion.span>
            ))}
          </div>
        </div>
        <p className="tool__note"><Info size={14} /> {t('Physical 24K 999 gold is allocated on each bank transfer at the prevailing day’s rate. Collect any time.', dt.note)}</p>
      </div>
    </div>
  )
}

/** /jewellery-chits: Monthly jewellery chit maturity planner. */
export function ChitPlanner() {
  const { t } = useLang()
  const ct = ta.tools.chit
  const liveRates = useRates()
  const rateDirty = useRef(false)
  const [theme] = useTheme()
  const c = PALETTE[theme] || PALETTE.dark
  const [monthly, setMonthly] = useState('5000')
  const [months, setMonths] = useState(11)
  const [rate22, setRate22] = useState(String(liveRates.gold22k))

  useEffect(() => {
    if (!rateDirty.current) setRate22(String(liveRates.gold22k))
  }, [liveRates.gold22k])

  const mAmt = Math.max(0, +monthly || 0)
  const rt = Math.max(1000, +rate22 || 9200)
  const total = mAmt * months
  const estGrams = total / rt

  const data = useMemo(
    () => Array.from({ length: months + 1 }, (_, i) => ({ name: i === 0 ? 'Start' : `M${i}`, saved: mAmt * i })),
    [mAmt, months],
  )

  const waMsg = `Hi Sethupathy Jewellers, I'd like details on a ${inr(mAmt)}/month jewellery chit for ${months} months (~${inr(total)} total).`

  return (
    <div className="tool">
      <div className="tool__form">
        <div className="tool__head">
          <span className="icon-badge"><CalendarRange /></span>
          <div>
            <h3 className="display tool__title">{t('Plan your jewellery chit', ct.title)}</h3>
            <p className="muted">{t('Save monthly and redeem at our Gandhipuram showroom.', ct.sub)}</p>
          </div>
        </div>
        <div className="presets" aria-label="Monthly chit presets">
          {[2000, 5000, 10000, 25000].map((v) => (
            <button key={v} type="button" className={`preset-chip ${Number(monthly) === v ? 'on' : ''}`} onClick={() => setMonthly(String(v))}>
              {inr(v)}
            </button>
          ))}
        </div>
        <div className="tool__fields">
          <div className="field">
            <label htmlFor="chit-amt">{t('Monthly instalment', ct.monthly)}</label>
            <div className="numwrap">
              <input id="chit-amt" className="input" type="number" min={500} step={500} value={monthly} onChange={(e) => setMonthly(e.target.value)} />
              <span>₹</span>
            </div>
          </div>
          <div className="field">
            <label>{t('Plan duration', ct.duration)}</label>
            <div className="seg">
              {[11, 12, 18].map((tn) => (
                <button key={tn} type="button" className={months === tn ? 'on' : ''} onClick={() => setMonths(tn)}>
                  {months === tn && <motion.span layoutId="seg-chit" className="seg__bg" transition={{ duration: 0.4, ease }} />}
                  <span>{tn} mo</span>
                </button>
              ))}
            </div>
          </div>
          <div className="field">
            <label htmlFor="chit-rate">{t('Indicative 22K rate / g', ct.rate)}</label>
            <div className="numwrap">
              <input id="chit-rate" className="input" type="number" min={1000} step={50} value={rate22} onChange={(e) => { rateDirty.current = true; setRate22(e.target.value) }} />
              <span>₹</span>
            </div>
          </div>
        </div>
        <div className="tool__actions">
          <a className="btn btn-gold tool__wa" href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(waMsg)}`} target="_blank" rel="noreferrer">
            <WhatsAppIcon /> {t('Enquire about chit plans', ct.waBtn)}
          </a>
          <EstimateActions
            title={t('Monthly Jewellery Chit', ct.title)}
            lines={[
              [t('Monthly instalment', ct.monthly), inr(mAmt)],
              [t('Plan duration', ct.duration), `${months} mo`],
              [t('Total chit savings', ct.saved), inr(total)],
              [t('Est. 22K gold', ct.estGrams), `${estGrams.toFixed(1)} g`],
            ]}
          />
        </div>
      </div>

      <div className="tool__out">
        <div className="tool__kpis">
          <div className="kpi kpi--big">
            <span>{t('Total chit savings', ct.saved)}</span>
            <strong><RollingNumber value={total} /></strong>
          </div>
          <div className="kpi"><span>{t('Est. 22K gold', ct.estGrams)}</span><strong className="tnum">{estGrams.toFixed(1)} g</strong></div>
          <div className="kpi"><span>{t('Instalments', ct.inst)}</span><strong className="tnum">{months}</strong></div>
        </div>
        <div className="chartbox">
          <h4>{t('Savings buildup towards showroom redemption', ct.chartTitle)}</h4>
          <div style={{ height: 240 }}>
            <ResponsiveContainer>
              <AreaChart data={data} margin={{ top: 10, right: 8, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="gchit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#d9b25f" stopOpacity={0.55} />
                    <stop offset="100%" stopColor="#d9b25f" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke={c.grid} />
                <XAxis dataKey="name" stroke={c.axis} fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke={c.axis} fontSize={11} tickLine={false} axisLine={false} width={56} tickFormatter={(v) => (v >= 100000 ? `${(v / 100000).toFixed(1)}L` : `${Math.round(v / 1000)}k`)} />
                <Tooltip content={<Tip />} />
                <Area type="monotone" dataKey="saved" name="Saved" stroke="#f6dc9b" strokeWidth={2} fill="url(#gchit)" animationDuration={900} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <p className="tool__note"><Info size={14} /> {t('Contact our Gandhipuram showroom for current plan durations, bonus benefits, and redemption terms.', ct.note)}</p>
      </div>
    </div>
  )
}

const LOAN_KARATS = [
  { karat: '22K', mult: 0.916 },
  { karat: '20K', mult: 0.833 },
  { karat: '18K', mult: 0.75 },
]

/** /gold-loan: Gold loan eligibility & KYC readiness estimator. */
export function LoanEstimator() {
  const { isTa, t } = useLang()
  const lt = ta.tools.loan
  const liveRates = useRates()
  const rateDirty = useRef(false)
  const [unit, setUnit] = useState('g')
  const [grams, setGrams] = useState('40')
  const [karat, setKarat] = useState('22K')
  const [rate24, setRate24] = useState(String(liveRates.gold24k))
  const [checks, setChecks] = useState({ gold: true, id: true, addr: false })

  useEffect(() => {
    if (!rateDirty.current) setRate24(String(liveRates.gold24k))
  }, [liveRates.gold24k])

  const g = Math.max(0, (+grams || 0) * (unit === 'pav' ? 8 : 1))
  const switchUnit = (next) => {
    if (next === unit) return
    const converted = next === 'pav' ? g / 8 : g
    setGrams(converted ? String(Number(converted.toFixed(3))) : '')
    setUnit(next)
  }
  const rt = Math.max(0, +rate24 || 0)
  const k = LOAN_KARATS.find((x) => x.karat === karat) || LOAN_KARATS[0]
  const metalVal = g * k.mult * rt
  const indicativeLoan = metalVal * 0.75
  const readyCount = Object.values(checks).filter(Boolean).length

  const toggle = (key) => setChecks((prev) => ({ ...prev, [key]: !prev[key] }))
  const waMsg = `Hi Sethupathy Finance, I'd like to enquire about a gold loan for ~${g.toFixed(1)}g (${(g / 8).toFixed(2)} pavun, ${karat}) gold (estimated ~${inr(indicativeLoan)}).`

  const checklistLabels = isTa
    ? lt.checks
    : [
        'Gold jewellery (for XRF purity check & Mettler weighing)',
        'One valid Photo ID (Aadhaar, PAN, Passport, or Driving Licence)',
        'One Address Proof (for fast IMPS / NEFT / RTGS disbursal)',
      ]

  return (
    <div className="tool">
      <div className="tool__form">
        <div className="tool__head">
          <span className="icon-badge"><HandCoins /></span>
          <div>
            <h3 className="display tool__title">{t('Estimate gold loan eligibility', lt.title)}</h3>
            <p className="muted">{t('Transparent XRF-tested valuation before disbursal.', lt.sub)}</p>
          </div>
        </div>
        <div className="tool__fields">
          <div className="field">
            <div className="field__head">
              <label htmlFor="gl-g">{unit === 'pav' ? t('Gold jewellery weight (Pavun)', 'நகை எடை (பவுன்)') : t('Gold jewellery weight', lt.weight)}</label>
              <div className="unit-switch" role="group" aria-label={t('Weight unit', 'எடை அலகு')}>
                <button type="button" className={unit === 'g' ? 'on' : ''} onClick={() => switchUnit('g')}>
                  {isTa ? 'கிராம் (g)' : 'Grams'}
                </button>
                <button type="button" className={unit === 'pav' ? 'on' : ''} onClick={() => switchUnit('pav')}>
                  {isTa ? 'பவுன் (8g)' : 'Pavun (8g)'}
                </button>
              </div>
            </div>
            <div className="numwrap">
              <input
                id="gl-g"
                className="input"
                type="number"
                min={unit === 'pav' ? 0.125 : 1}
                step={unit === 'pav' ? 0.25 : 0.5}
                value={grams}
                onChange={(e) => setGrams(e.target.value)}
              />
              <span>{unit === 'pav' ? 'pav' : 'g'}</span>
            </div>
            <small className="hint">
              {unit === 'pav'
                ? `= ${g.toFixed(2)} g (${isTa ? '1 பவுன் = 8 கிராம்' : '1 pavun = 8 g'})`
                : `= ${(g / 8).toFixed(2)} ${isTa ? 'பவுன் (8g)' : 'pavun (8 g)'}`}
            </small>
          </div>
          <div className="field">
            <label>{t('Estimated purity', lt.purity)}</label>
            <div className="seg">
              {LOAN_KARATS.map((x) => (
                <button key={x.karat} type="button" className={karat === x.karat ? 'on' : ''} onClick={() => setKarat(x.karat)}>
                  {karat === x.karat && <motion.span layoutId="seg-gl" className="seg__bg" transition={{ duration: 0.4, ease }} />}
                  <span>{x.karat}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="field">
            <label htmlFor="gl-r">{t('24K benchmark rate / g', lt.rate24)}</label>
            <div className="numwrap">
              <input id="gl-r" className="input" type="number" min={1000} step={50} value={rate24} onChange={(e) => { rateDirty.current = true; setRate24(e.target.value) }} />
              <span>₹</span>
            </div>
          </div>
        </div>
        <div className="tool__actions">
          <a className="btn btn-gold tool__wa" href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(waMsg)}`} target="_blank" rel="noreferrer">
            <WhatsAppIcon /> {t('Check loan terms on WhatsApp', lt.waBtn)}
          </a>
          <EstimateActions
            title={t('Gold Loan Eligibility', lt.title)}
            lines={[
              [t('Gold jewellery weight', lt.weight), `${g} g`],
              [t('Estimated purity', lt.purity), karat],
              [t('Indicative loan (~75% LTV)', lt.indicative), inr(indicativeLoan)],
            ]}
          />
        </div>
      </div>

      <div className="tool__out">
        <div className="tool__kpis">
          <div className="kpi kpi--big">
            <span>{t('Indicative loan (~75% LTV)', lt.indicative)}</span>
            <strong><RollingNumber value={indicativeLoan} /></strong>
          </div>
          <div className="kpi"><span>{t('Gold value', lt.goldVal)}</span><strong className="tnum">{inr(metalVal)}</strong></div>
          <div className="kpi"><span>{t('KYC checklist', lt.kyc)}</span><strong className={readyCount === 3 ? 'ok' : ''}>{readyCount}/3 {t('ready', lt.ready)}</strong></div>
        </div>

        <div className="chartbox">
          <h4>{t('Walk-in readiness checklist (tick what you have)', lt.checklistTitle)}</h4>
          <div className="checklist">
            {['gold', 'id', 'addr'].map((key, i) => (
              <button key={key} type="button" className={`checkitem ${checks[key] ? 'on' : ''}`} onClick={() => toggle(key)}>
                <span className="checkitem__box">{checks[key] && <Check size={13} />}</span>
                <span>{checklistLabels[i]}</span>
              </button>
            ))}
          </div>
        </div>
        <p className="tool__note"><Info size={14} /> {t('Indicative 75% loan-to-value estimate. Final eligible amount & interest terms are confirmed at our Gandhipuram counter.', lt.note)}</p>
      </div>
    </div>
  )
}
