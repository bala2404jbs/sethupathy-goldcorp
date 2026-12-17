import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Cpu, ShieldCheck, Sparkles } from 'lucide-react'
import { ta } from '../data/ta'
import useLang from '../hooks/useLang'
import { ease, RollingNumber } from './motion'
import './xrf.css'

const SAMPLES = [
  {
    id: '22k',
    label: '22K Temple Necklace',
    karat: '22K · 916',
    purity: 91.6,
    weight: 32.4,
    image: '/img/hero-necklace.webp',
    elements: [
      { sym: 'Au', name: 'Fine Gold', pct: 91.62, hi: true },
      { sym: 'Ag', name: 'Silver', pct: 4.88 },
      { sym: 'Cu', name: 'Copper', pct: 3.5 },
    ],
  },
  {
    id: '24k',
    label: '24K Bullion Bar',
    karat: '24K · 999.9',
    purity: 99.9,
    weight: 50.0,
    image: '/img/gold-bars.webp',
    elements: [
      { sym: 'Au', name: 'Fine Gold', pct: 99.94, hi: true },
      { sym: 'Ag', name: 'Trace Silver', pct: 0.06 },
      { sym: 'Cu', name: 'Copper', pct: 0.0 },
    ],
  },
  {
    id: '18k',
    label: '18K Studded Ring',
    karat: '18K · 750',
    purity: 75.0,
    weight: 8.6,
    image: '/img/gal-ring.webp',
    elements: [
      { sym: 'Au', name: 'Fine Gold', pct: 75.08, hi: true },
      { sym: 'Cu', name: 'Copper', pct: 14.42 },
      { sym: 'Ag', name: 'Silver', pct: 10.5 },
    ],
  },
  {
    id: 'ag',
    label: '925 Sterling Silver',
    karat: '925 · Fine',
    purity: 92.5,
    weight: 45.0,
    image: '/img/silver-bracelet.webp',
    elements: [
      { sym: 'Ag', name: 'Pure Silver', pct: 92.55, hi: true },
      { sym: 'Cu', name: 'Copper', pct: 7.45 },
      { sym: 'Au', name: 'Gold Trace', pct: 0.0 },
    ],
  },
]

/** Interactive XRF Spectrometer simulation showing non-destructive elemental breakdown. */
export default function XrfScanner() {
  const { t } = useLang()
  const xt = ta.tools.xrf
  const [idx, setIdx] = useState(0)
  const [scanning, setScanning] = useState(false)
  const [done, setDone] = useState(true)
  const sample = SAMPLES[idx]

  useEffect(() => {
    if (!scanning) return
    const t = setTimeout(() => {
      setScanning(false)
      setDone(true)
    }, 1100)
    return () => clearTimeout(t)
  }, [scanning])

  const triggerScan = (nextIdx) => {
    setIdx(nextIdx)
    setDone(false)
    setScanning(true)
  }

  return (
    <div className="xrf card">
      <div className="xrf__stage">
        <img src={sample.image} alt={sample.label} />
        <div className="xrf__reticle" aria-hidden="true">
          <span />
          <span />
        </div>
        {scanning && (
          <motion.div
            className="xrf__beam"
            initial={{ top: '6%' }}
            animate={{ top: ['6%', '92%', '6%'] }}
            transition={{ duration: 1.05, ease: 'easeInOut' }}
            aria-hidden="true"
          />
        )}
        <div className="xrf__hud">
          <span className="mono">{scanning ? 'ANALYSING ALLOY…' : 'MXGT PXI · XRF SCAN'}</span>
          <strong>{sample.karat}</strong>
        </div>
      </div>

      <div className="xrf__panel">
        <div className="xrf__top">
          <div className="xrf__title">
            <span className="icon-badge"><Cpu /></span>
            <div>
              <span className="eyebrow">{t('Live XRF simulation', xt.eyebrow)}</span>
              <h3 className="display h3">{t('Zero melting. Zero damage.', xt.title)}</h3>
            </div>
          </div>
          <p className="muted">
            {t('Select an ornament to simulate our 1-minute MXGT PXI X-Ray Fluorescence spectrometer test and Mettler Toledo precision weighing.', xt.lead)}
          </p>
        </div>

        <div className="xrf__samples" role="tablist" aria-label="Sample ornaments">
          {SAMPLES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={i === idx}
              className={`xrf__tab ${i === idx ? 'on' : ''}`}
              onClick={() => triggerScan(i)}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="xrf__readout">
          <div className="xrf__kpis">
            <div className="kpi kpi--big">
              <span>{t('Measured purity', xt.measured)}</span>
              <strong>
                {scanning ? t('Scanning…', xt.scanning) : <RollingNumber value={sample.elements[0].pct * 10} prefix="" suffix="" />}
                {!scanning && <small className="xrf__unit"> / 1000‰</small>}
              </strong>
            </div>
            <div className="kpi">
              <span>{t('Mettler weight', xt.weight)}</span>
              <strong className="tnum">{sample.weight.toFixed(1)} g</strong>
            </div>
            <div className="kpi">
              <span>{t('Test time', xt.time)}</span>
              <strong className="ok">~60 sec</strong>
            </div>
          </div>

          <ul className="xrf__bars" aria-live="polite">
            {sample.elements.map((el, i) => (
              <li key={el.sym}>
                <span className="xrf__sym mono">{el.sym}</span>
                <span className="xrf__el">{el.name}</span>
                <span className="xrf__track" aria-hidden="true">
                  <motion.span
                    className={`xrf__fill ${el.hi ? 'xrf__fill--gold' : ''}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: done ? el.pct / 100 : 0.12 }}
                    transition={{ duration: 0.7, delay: i * 0.08, ease }}
                  />
                </span>
                <strong className="mono">{scanning ? '--.--%' : `${el.pct.toFixed(2)}%`}</strong>
              </li>
            ))}
          </ul>
        </div>

        <div className="xrf__foot">
          <span className="xrf__badge"><ShieldCheck size={15} /> {t('Free purity check when you sell', xt.badge)}</span>
          <button type="button" className="btn btn-gold" onClick={() => triggerScan(idx)} disabled={scanning}>
            <Sparkles size={15} /> {scanning ? t('Scanning piece…', xt.scanning) : t('Re-run XRF scan', xt.btn)}
          </button>
        </div>
      </div>
    </div>
  )
}
