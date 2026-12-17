import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts'
import { Calculator, Info } from 'lucide-react'
import { WhatsAppIcon } from './Icon'
import { company, purities } from '../data/content'
import { ta } from '../data/ta'
import useTheme from '../hooks/useTheme'
import useLang from '../hooks/useLang'
import useRates from '../hooks/useRates'
import EstimateActions from './EstimateActions'
import { Counter, RollingNumber, ease } from './motion'
import './tools.css'

const Vault3D = lazy(() => import('./Vault3D'))

const inr = (n) => '₹' + Math.max(0, Math.round(n)).toLocaleString('en-IN')
const GOLDS = ['#f6dc9b', '#d9b25f', '#b8893a', '#8a6326']

function ChartTip({ active, payload, label, fmt = inr }) {
  if (!active || !payload?.length) return null
  return (
    <div className="tip">
      {label != null && <div className="tip__l">{label}</div>}
      {payload.map((p) => (
        <div key={p.dataKey ?? p.name} className="tip__r">
          <i style={{ background: p.color || p.payload?.fill }} />
          {p.name}: <strong>{fmt(p.value)}</strong>
        </div>
      ))}
    </div>
  )
}

function Num({ label, labelAction, value, onChange, suffix, step = 1, min = 0, hint }) {
  return (
    <div className="field">
      <div className="field__head">
        <label>{label}</label>
        {labelAction}
      </div>
      <div className="numwrap">
        <input className="input" type="number" inputMode="decimal" min={min} step={step} value={value} onChange={(e) => onChange(e.target.value)} />
        {suffix && <span>{suffix}</span>}
      </div>
      {hint && <small className="hint">{hint}</small>}
    </div>
  )
}

const palette = {
  dark: { axis: 'rgba(232,200,130,0.4)', grid: 'rgba(232,200,130,0.08)', track: 'rgba(232,200,130,0.06)', split: ['#e8c67a', '#7a5a22', '#3b3226'], loan: '#5a4520', muted: 'rgba(217,178,95,0.22)', hover: 'rgba(217,178,95,0.06)' },
  light: { axis: 'rgba(110,78,22,0.6)', grid: 'rgba(110,78,22,0.12)', track: 'rgba(110,78,22,0.08)', split: ['#c9963a', '#7a5414', '#d9cbb0'], loan: '#a8936b', muted: 'rgba(154,109,31,0.22)', hover: 'rgba(154,109,31,0.07)' },
}
function useChart() {
  const [theme] = useTheme()
  const c = palette[theme] || palette.dark
  return { c, axis: { stroke: c.axis, fontSize: 11, tickLine: false, axisLine: false } }
}

const PRESETS = [
  { label: '1 Pavun (8g)', taLabel: '1 பவுன் (8g)', weight: 8, stones: 0, karat: '22K' },
  { label: '3 Pavun (24g)', taLabel: '3 பவுன் (24g)', weight: 24, stones: 1.5, karat: '22K' },
  { label: '50g Bridal', taLabel: '50g திருமண நகை', weight: 50, stones: 3, karat: '22K' },
  { label: '10g 24K Coin', taLabel: '10g 24K நாணயம்', weight: 10, stones: 0, karat: '24K' },
]

/** Implements the FAQ formula: weight × purity × buying rate = value; value − charges = net value, with Grams/Pavun toggle. */
export function ValueCalculator() {
  const { isTa, t } = useLang()
  const vt = ta.tools.val
  const liveRates = useRates()
  const rateDirty = useRef(false)
  const { c, axis } = useChart()
  const [unit, setUnit] = useState('g')
  const [weight, setWeight] = useState('20')
  const [stones, setStones] = useState('1.5')
  const [karat, setKarat] = useState('22K')
  const [rate, setRate] = useState(String(liveRates.gold24k))
  const [charges, setCharges] = useState('500')
  const [pulse, setPulse] = useState(0)

  useEffect(() => {
    if (!rateDirty.current) setRate(String(liveRates.gold24k))
  }, [liveRates.gold24k])

  const grossG = Math.max(0, (+weight || 0) * (unit === 'pav' ? 8 : 1))

  const switchUnit = (next) => {
    if (next === unit) return
    const converted = next === 'pav' ? grossG / 8 : grossG
    setWeight(converted ? String(Number(converted.toFixed(3))) : '')
    setUnit(next)
  }

  const r = useMemo(() => {
    const s = Math.min(grossG, Math.max(0, +stones || 0))
    const net = grossG - s
    const p = purities.find((x) => x.karat === karat).purity / 100
    const rt = Math.max(0, +rate || 0)
    const value = net * p * rt
    const ch = Math.max(0, +charges || 0)
    return {
      net, p, value, ch,
      payout: Math.max(0, value - ch),
      byKarat: purities.map((x) => ({ name: x.karat, value: Math.round(net * (x.purity / 100) * rt) })),
      split: [
        { name: t('Your payout', vt.payout), value: Math.max(0, value - ch) },
        { name: t('Service charges', vt.charges), value: Math.min(ch, value) },
        { name: t('Non-gold weight', vt.stones), value: s * p * rt },
      ],
    }
  }, [grossG, stones, karat, rate, charges, t, vt])

  const pavEq = (grossG / 8).toFixed(2)
  const waEstimate = `Hi Sethupathy Goldcorp, I estimated ${r.net.toFixed(1)}g (${(r.net / 8).toFixed(2)} pavun, ${karat}) gold on your website (~${inr(r.payout)}). Could you share today's live buying rate?`

  return (
    <div className="tool">
      <div className="tool__form">
        <div className="tool__head">
          <span className="icon-badge"><Calculator /></span>
          <div>
            <h3 className="display tool__title">{t('Estimate your gold’s value', vt.title)}</h3>
            <p className="muted">{t('Weight × purity × buying rate, less charges.', vt.sub)}</p>
          </div>
        </div>
        <div className="presets" aria-label="Quick weight presets">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              className={`preset-chip ${Math.abs(grossG - p.weight) < 0.05 && karat === p.karat ? 'on' : ''}`}
              onClick={() => {
                setWeight(unit === 'pav' ? String(Number((p.weight / 8).toFixed(3))) : String(p.weight))
                setStones(String(p.stones))
                setKarat(p.karat)
                setPulse((n) => n + 1)
              }}
            >
              {isTa ? p.taLabel : p.label}
            </button>
          ))}
        </div>
        <div className="tool__fields">
          <Num
            label={unit === 'pav' ? t('Gross weight (Pavun)', 'மொத்த எடை (பவுன்)') : t('Gross weight', vt.gross)}
            labelAction={(
              <div className="unit-switch" role="group" aria-label={t('Weight unit', 'எடை அலகு')}>
                <button type="button" className={unit === 'g' ? 'on' : ''} onClick={() => switchUnit('g')}>
                  {isTa ? 'கிராம் (g)' : 'Grams'}
                </button>
                <button type="button" className={unit === 'pav' ? 'on' : ''} onClick={() => switchUnit('pav')}>
                  {isTa ? 'பவுன் (8g)' : 'Pavun (8g)'}
                </button>
              </div>
            )}
            value={weight}
            onChange={setWeight}
            suffix={unit === 'pav' ? 'pav' : 'g'}
            step={unit === 'pav' ? 0.25 : 0.1}
            hint={unit === 'pav'
              ? `= ${grossG.toFixed(2)} g (${isTa ? '1 பவுன் = 8 கிராம்' : '1 pavun = 8 g'})`
              : `= ${pavEq} ${isTa ? 'பவுன் (8g)' : 'pavun (8 g)'}`}
          />
          <Num label={t('Stones, beads, wax', vt.stones)} value={stones} onChange={setStones} suffix="g" step={0.1} />
          <div className="field">
            <label>{t('Purity', vt.purity)}</label>
            <div className="seg">
              {purities.map((p) => (
                <button key={p.karat} className={karat === p.karat ? 'on' : ''} onClick={() => setKarat(p.karat)}>
                  {karat === p.karat && <motion.span layoutId="seg-k" className="seg__bg" transition={{ duration: 0.4, ease }} />}
                  <span>{p.karat}</span>
                </button>
              ))}
            </div>
          </div>
          <Num label={t('24K rate per gram', vt.rate24)} value={rate} onChange={(v) => { rateDirty.current = true; setRate(v) }} suffix="₹" step={10} hint={t('Example rate. Replace it with today’s buying rate.', vt.rateHint)} />
          <Num label={t('Service charges', vt.charges)} value={charges} onChange={setCharges} suffix="₹" step={50} />
        </div>
        <div className="tool__actions">
          <a className="btn btn-gold tool__wa" href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(waEstimate)}`} target="_blank" rel="noreferrer">
            <WhatsAppIcon /> {t('Send estimate on WhatsApp', vt.waBtn)}
          </a>
          <EstimateActions
            title={t('Gold Value Estimate', vt.title)}
            lines={[
              [t('Net gold weight', vt.netWeight), `${r.net.toFixed(2)} g`],
              [t('Purity', vt.purity), karat],
              [t('24K rate per gram', vt.rate24), inr(+rate || 0)],
              [t('Estimated payout', vt.payout), inr(r.payout)],
            ]}
          />
        </div>
      </div>

      <div className="tool__out">
        <div className="tool__kpis">
          <div key={pulse} className={`kpi kpi--big${pulse > 0 ? ' kpi--pulse' : ''}`}>
            <span>{t('Estimated payout', vt.payout)}</span>
            <strong><RollingNumber value={r.payout} /></strong>
          </div>
          <div className="kpi"><span>{t('Net gold weight', vt.netWeight)}</span><strong className="tnum">{r.net.toFixed(2)} g</strong></div>
          <div className="kpi"><span>{t('Fine gold content', vt.fineGold)}</span><strong className="tnum">{(r.net * r.p).toFixed(2)} g</strong></div>
        </div>
        <div className="tool__charts">
          <div className="chartbox">
            <h4>{t('Where the value goes', vt.whereTitle)}</h4>
            <div style={{ height: 220 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={r.split} dataKey="value" nameKey="name" innerRadius="62%" outerRadius="92%" paddingAngle={2} stroke="none" animationDuration={900}>
                    {r.split.map((_, i) => <Cell key={i} fill={c.split[i]} />)}
                  </Pie>
                  <Tooltip content={<ChartTip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <ul className="legend">
              {r.split.map((s, i) => (
                <li key={s.name}><i style={{ background: c.split[i] }} />{s.name}<b>{inr(s.value)}</b></li>
              ))}
            </ul>
          </div>
          <div className="chartbox">
            <h4>{t('Same weight, different purity', vt.karatTitle)}</h4>
            <div style={{ height: 260 }}>
              <ResponsiveContainer>
                <BarChart data={r.byKarat} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="gbar" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f6dc9b" />
                      <stop offset="100%" stopColor="#9a7230" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} stroke={c.grid} />
                  <XAxis dataKey="name" {...axis} />
                  <YAxis {...axis} width={56} tickFormatter={(v) => (v >= 100000 ? `${(v / 100000).toFixed(1)}L` : `${Math.round(v / 1000)}k`)} />
                  <Tooltip content={<ChartTip />} cursor={{ fill: c.hover }} />
                  <Bar dataKey="value" name="Value" radius={[10, 10, 2, 2]} animationDuration={900}>
                    {r.byKarat.map((d) => <Cell key={d.name} fill={d.name === karat ? 'url(#gbar)' : c.muted} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
        <p className="tool__note"><Info size={14} /> {t('An indicative estimate only. Your final value comes from the in-store XRF test and the day’s rate.', vt.note)}</p>
      </div>
    </div>
  )
}

export function PurityChart({ initialSpecimen = 'bar' }) {
  return (
    <div className="purity">
      <Suspense fallback={<div className="purity__photo" />}>
        <Vault3D initial={initialSpecimen} />
      </Suspense>
      <ul className="purity__list">
        {purities.map((p, i) => (
          <motion.li key={p.karat} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.8, ease }}>
            <i style={{ background: GOLDS[i] }} />
            <span className="purity__k">{p.karat}</span>
            <span className="purity__l">{p.label}</span>
            <strong><Counter to={p.purity} suffix="%" display={p.purity % 1 ? `${p.purity}%` : undefined} /></strong>
            <span className="purity__track" aria-hidden="true">
              <motion.span
                className="purity__fill"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: p.purity / 100 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.12, duration: 1.2, ease }}
              />
            </span>
          </motion.li>
        ))}
      </ul>
    </div>
  )
}

export function EmiPlanner() {
  const { t } = useLang()
  const et = ta.tools.emi
  const { c, axis } = useChart()
  const [amount, setAmount] = useState('250000')
  const [tenure, setTenure] = useState(6)
  const amt = Math.max(0, +amount || 0)
  const eligible = amt > 100000
  const per = amt / tenure
  const data = Array.from({ length: tenure + 1 }, (_, m) => ({
    name: m === 0 ? 'Sale' : `M${m}`,
    remaining: Math.round(amt - per * m),
    paid: Math.round(per * m),
  }))
  return (
    <div className="tool tool--emi">
      <div className="tool__form">
        <div className="tool__head">
          <span className="icon-badge"><Calculator /></span>
          <div>
            <h3 className="display tool__title">{t('Plan your buyback', et.title)}</h3>
            <p className="muted">{t('See how monthly instalments bring your jewellery home.', et.sub)}</p>
          </div>
        </div>
        <div className="tool__fields">
          <Num label={t('Valuation amount', et.amount)} value={amount} onChange={setAmount} suffix="₹" step={5000} hint={eligible ? 'Eligible: above ₹1 lakh.' : 'Buyback applies to valuations above ₹1 lakh.'} />
          <div className="field">
            <label>{t('Tenure', et.tenure)}</label>
            <div className="seg">
              {[3, 6].map((tn) => (
                <button key={tn} className={tenure === tn ? 'on' : ''} onClick={() => setTenure(tn)}>
                  {tenure === tn && <motion.span layoutId="seg-t" className="seg__bg" transition={{ duration: 0.4, ease }} />}
                  <span>{tn} {t('months', et.months)}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="tool__out">
        <div className="tool__kpis">
          <div className="kpi kpi--big"><span>{t('Monthly principal', et.monthly)}</span><strong><RollingNumber value={per} /></strong></div>
          <div className="kpi"><span>{t('Instalments', et.inst)}</span><strong className="tnum">{tenure}</strong></div>
          <div className="kpi"><span>{t('Status', et.status)}</span><strong className={eligible ? 'ok' : 'warn'}>{eligible ? t('Eligible', et.eligible) : t('Below ₹1L', et.below)}</strong></div>
        </div>
        <div className="chartbox">
          <h4>{t('Balance to repay, month by month', et.chartTitle)}</h4>
          <div style={{ height: 260 }}>
            <ResponsiveContainer>
              <AreaChart data={data} margin={{ top: 10, right: 8, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="garea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#d9b25f" stopOpacity={0.55} />
                    <stop offset="100%" stopColor="#d9b25f" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke={c.grid} />
                <XAxis dataKey="name" {...axis} />
                <YAxis {...axis} width={56} tickFormatter={(v) => (v >= 100000 ? `${(v / 100000).toFixed(1)}L` : `${Math.round(v / 1000)}k`)} />
                <Tooltip content={<ChartTip />} />
                <Area type="monotone" dataKey="remaining" name="Balance" stroke="#f6dc9b" strokeWidth={2} fill="url(#garea)" animationDuration={1000} />
                <Area type="monotone" dataKey="paid" name="Repaid" stroke="#7a5a22" strokeWidth={1.5} strokeDasharray="4 4" fill="none" animationDuration={1000} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="tool__actions">
          <a
            className="btn btn-ghost tool__wa"
            href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(`Hi Sethupathy Goldcorp, I'm interested in EMI buyback for ${inr(amt)} over ${tenure} months (~${inr(per)}/mo).`)}`}
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppIcon /> {t('Enquire about this EMI plan', et.waBtn)}
          </a>
          <EstimateActions
            title={t('EMI Buyback Plan', et.title)}
            lines={[
              [t('Valuation amount', et.amount), inr(amt)],
              [t('Tenure', et.tenure), `${tenure} ${t('months', et.months)}`],
              [t('Monthly principal', et.monthly), inr(per)],
            ]}
          />
        </div>
        <p className="tool__note"><Info size={14} /> {t('Principal only. Service charges and GST apply on top and are confirmed at the counter.', et.note)}</p>
      </div>
    </div>
  )
}

export function ReleaseEstimator() {
  const { t } = useLang()
  const rt = ta.tools.rel
  const liveRates = useRates()
  const rateDirty = useRef(false)
  const { c, axis } = useChart()
  const [grams, setGrams] = useState('50')
  const [rate, setRate] = useState(String(liveRates.gold22k))
  const [loan, setLoan] = useState('300000')

  useEffect(() => {
    if (!rateDirty.current) setRate(String(liveRates.gold22k))
  }, [liveRates.gold22k])
  const g = Math.max(0, +grams || 0)
  const value = g * Math.max(0, +rate || 0)
  const owed = Math.max(0, +loan || 0)
  const surplus = value - owed
  const eligible = g >= 30
  const data = [
    { name: 'Gold value', value },
    { name: 'Loan to release', value: owed },
    { name: surplus >= 0 ? 'Paid to you' : 'Shortfall', value: Math.abs(surplus) },
  ]
  return (
    <div className="tool">
      <div className="tool__form">
        <div className="tool__head">
          <span className="icon-badge"><Calculator /></span>
          <div>
            <h3 className="display tool__title">{t('Is releasing worth it?', rt.title)}</h3>
            <p className="muted">{t('Compare your pledged gold’s value with what you owe.', rt.sub)}</p>
          </div>
        </div>
        <div className="tool__fields">
          <Num label={t('Pledged gold weight', rt.weight)} value={grams} onChange={setGrams} suffix="g" hint={eligible ? 'Meets the 30 g minimum.' : 'Minimum quantity for release is 30 g.'} />
          <Num label={t('Buying rate per gram (your purity)', rt.rate)} value={rate} onChange={(v) => { rateDirty.current = true; setRate(v) }} suffix="₹" step={10} hint="Example rate. Ask us for today’s rate." />
          <Num label={t('Release amount (principal + interest)', rt.loan)} value={loan} onChange={setLoan} suffix="₹" step={5000} />
        </div>
      </div>
      <div className="tool__out">
        <div className="tool__kpis">
          <div className="kpi kpi--big">
            <span>{surplus >= 0 ? t('Estimated amount to you', rt.surplus) : t('Estimated shortfall', rt.shortfall)}</span>
            <strong className={surplus >= 0 ? '' : 'warn'}><RollingNumber value={Math.abs(surplus)} /></strong>
          </div>
          <div className="kpi"><span>{t('Minimum 30 g', rt.min30)}</span><strong className={eligible ? 'ok' : 'warn'}>{eligible ? t('Met', rt.met) : t('Not met', rt.notMet)}</strong></div>
          <div className="kpi"><span>{t('Service charge', rt.fee)}</span><strong>{t('Free*', rt.free)}</strong></div>
        </div>
        <div className="chartbox">
          <h4>{t('Value vs. loan', rt.chartTitle)}</h4>
          <div style={{ height: 240 }}>
            <ResponsiveContainer>
              <BarChart data={data} layout="vertical" margin={{ top: 0, right: 16, left: 0, bottom: 0 }}>
                <CartesianGrid horizontal={false} stroke={c.grid} />
                <XAxis type="number" {...axis} tickFormatter={(v) => (v >= 100000 ? `${(v / 100000).toFixed(1)}L` : `${Math.round(v / 1000)}k`)} />
                <YAxis type="category" dataKey="name" {...axis} width={110} />
                <Tooltip content={<ChartTip />} cursor={{ fill: c.hover }} />
                <Bar dataKey="value" name="Amount" radius={[2, 10, 10, 2]} animationDuration={900}>
                  {data.map((d, i) => <Cell key={d.name} fill={i === 0 ? '#e8c67a' : i === 1 ? c.loan : surplus >= 0 ? '#f6dc9b' : '#c0573f'} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="tool__actions">
          <a
            className="btn btn-gold tool__wa"
            href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(`Hi Sethupathy Finance, I want to check a gold release for ${g}g pledged against a ${inr(owed)} loan.`)}`}
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppIcon /> {t('Send release details on WhatsApp', rt.waBtn)}
          </a>
          <EstimateActions
            title={t('Gold Loan Release Estimate', rt.title)}
            lines={[
              [t('Pledged gold weight', rt.weight), `${g} g`],
              [t('Release amount (principal + interest)', rt.loan), inr(owed)],
              [surplus >= 0 ? t('Estimated amount to you', rt.surplus) : t('Estimated shortfall', rt.shortfall), inr(Math.abs(surplus))],
            ]}
            kyc={[
              t('Bank / NBFC pledge receipts', 'வங்கி / நிதி நிறுவன அடகு ரசீதுகள்'),
              t('One Photo ID & one Address Proof', 'ஒரு புகைப்பட அடையாள அட்டை & முகவரிச் சான்று'),
              t('Bank cheque book (for surplus transfer)', 'வங்கி காசோலைப் புத்தகம்'),
            ]}
          />
        </div>
        <p className="tool__note"><Info size={14} /> {t('*Free if you sell after release. If you choose not to sell, 5% of the release amount is charged.', rt.note)}</p>
      </div>
    </div>
  )
}

/** Interactive month slider comparing keeping a pledged loan vs releasing & settling today. */
export function ReleaseCompare() {
  const [months, setMonths] = useState(12)
  const principal = 300000
  const goldValue = 450000
  const monthlyRate = 0.015 // 18% p.a. indicative lender interest
  const futureDebt = Math.round(principal * Math.pow(1 + monthlyRate, months))
  const interestCost = futureDebt - principal
  const keepNet = Math.max(0, goldValue - futureDebt)
  const releaseToday = goldValue - principal

  return (
    <div className="rcomp">
      <div className="rcomp__head">
        <div>
          <span className="eyebrow">Interactive comparison</span>
          <h3 className="display h3" style={{ marginTop: 8 }}>See what waiting <em>{months} months</em> costs on a ₹3L pledge.</h3>
        </div>
        <span className="pill mono">{months} months · 18% p.a. indicative</span>
      </div>

      <input
        type="range"
        min={1}
        max={24}
        value={months}
        onChange={(e) => setMonths(Number(e.target.value))}
        className="rcomp__slider"
        aria-label="Months holding pledged gold loan"
      />

      <div className="rcomp__grid">
        <div className="rcomp__box">
          <small>Keep loan for {months} months</small>
          <strong className="tnum">{inr(keepNet)}</strong>
          <span className="muted" style={{ fontSize: 13 }}>
            Estimated equity left after <b style={{ color: 'var(--danger)' }}>{inr(interestCost)}</b> in accumulated interest.
          </span>
          <div className="rcomp__bar"><span style={{ width: `${Math.min(100, (keepNet / goldValue) * 100)}%`, background: 'var(--danger)' }} /></div>
        </div>

        <div className="rcomp__box rcomp__box--gold">
          <small>Release & settle today</small>
          <strong><RollingNumber value={releaseToday} /></strong>
          <span className="muted" style={{ fontSize: 13 }}>
            Instant cash surplus paid today — saving <b style={{ color: 'var(--ok)' }}>{inr(interestCost)}</b> in interest.
          </span>
          <div className="rcomp__bar"><span style={{ width: `${Math.min(100, (releaseToday / goldValue) * 100)}%`, background: 'var(--gold-grad)' }} /></div>
        </div>
      </div>
    </div>
  )
}
