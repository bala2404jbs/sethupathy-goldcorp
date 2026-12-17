import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Check, Copy, FileText, Printer, X } from 'lucide-react'
import { company } from '../data/content'
import useLang from '../hooks/useLang'

/**
 * Reusable Copy + Print Pre-Visit Estimate Slip helper for financial calculators.
 * Uses a portal into document.body so print CSS outputs a clean single-page PDF.
 */
export default function EstimateActions({ title, lines = [], kyc = [] }) {
  const { t } = useLang()
  const [copied, setCopied] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    window.__lenis?.stop()
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.__lenis?.start()
    }
  }, [open])

  const defaultKyc = kyc.length
    ? kyc
    : [
        t('One Photo ID (Aadhaar, PAN, Passport, or Driving Licence)', 'ஒரு புகைப்பட அடையாள அட்டை (ஆதார், பான், பாஸ்போர்ட்)'),
        t('One Address Proof', 'ஒரு முகவரிச் சான்று'),
        t('Cancelled cheque (for IMPS / NEFT / RTGS)', 'வங்கிப் பரிமாற்றத்திற்கான காசோலை (Cancelled Cheque)'),
      ]

  const slipText = [
    `SETHUPATHY GOLDCORP · ${title.toUpperCase()}`,
    `----------------------------------------`,
    ...lines.map(([k, v]) => `${k}: ${v}`),
    ``,
    `Bring along:`,
    ...defaultKyc.map((item) => `• ${item}`),
    ``,
    `Address: ${company.address}`,
    `Phone: ${company.phone} | ${company.email}`,
    `Note: Indicative estimate only. Final figure confirmed after in-store XRF check.`,
  ].join('\n')

  const copySlip = () => {
    navigator.clipboard?.writeText(slipText).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    }).catch(() => {})
  }

  const handlePrint = () => {
    window.focus()
    window.print()
  }

  const modal = open
    ? createPortal(
        <div className="slip-backdrop" onClick={() => setOpen(false)}>
          <div className="slip-sheet card" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
            <div className="slip-sheet__head">
              <div>
                <span className="eyebrow">{t('Pre-visit estimate slip', 'வருகைக்கு முந்தைய மதிப்பீட்டுச் சீட்டு')}</span>
                <h3 className="display h3" style={{ marginTop: 6 }}>{title}</h3>
              </div>
              <button type="button" className="bmodal__close no-print" onClick={() => setOpen(false)} aria-label="Close slip">
                <X size={17} />
              </button>
            </div>

            <dl className="slip-sheet__rows">
              {lines.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd className="tnum">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="slip-sheet__kyc">
              <strong className="mono">{t('Documents to bring', 'கொண்டு வர வேண்டிய ஆவணங்கள்')}</strong>
              <ul>
                {defaultKyc.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>

            <div className="slip-sheet__addr">
              <strong>{company.name}</strong>
              <span>{company.address}</span>
              <span>{company.phone} · {company.email}</span>
              <span className="slip-sheet__disc">
                {t('Indicative estimate only. Final valuation confirmed after in-store XRF check.', 'இது தோராய மதிப்பீடு மட்டுமே. இறுதி மதிப்பு கடையின் XRF சோதனைக்குப் பின் உறுதி செய்யப்படும்.')}
              </span>
            </div>

            <div className="slip-sheet__actions no-print">
              <button type="button" className="btn btn-ghost" onClick={copySlip}>
                {copied ? <><Check size={15} /> {t('Copied', 'நகலெடுக்கப்பட்டது')}</> : <><Copy size={15} /> {t('Copy text', 'நகலெடு')}</>}
              </button>
              <button type="button" className="btn btn-gold" onClick={handlePrint}>
                <Printer size={15} /> {t('Print / Save PDF', 'அச்சிடு / PDF')}
              </button>
            </div>
          </div>
        </div>,
        document.body,
      )
    : null

  return (
    <>
      <div className="slip-btns">
        <button type="button" className="preset-chip slip-btn" onClick={copySlip}>
          {copied ? <><Check size={13} /> {t('Copied slip', 'நகலெடுக்கப்பட்டது')}</> : <><Copy size={13} /> {t('Copy slip', 'நகலெடு')}</>}
        </button>
        <button type="button" className="preset-chip slip-btn" onClick={() => setOpen(true)}>
          <FileText size={13} /> {t('Pre-visit slip', 'வருகைச் சீட்டு')}
        </button>
      </div>
      {modal}
    </>
  )
}
