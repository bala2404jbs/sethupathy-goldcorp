import { Suspense, lazy } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, Info } from 'lucide-react'
import { divisions, faq, servicePages, services } from '../data/content'
import { ta } from '../data/ta'
import useLang from '../hooks/useLang'
import Icon from '../components/Icon'
import { ParallaxImage, Reveal, SplitHeading, Stagger, item } from '../components/motion'
import { FaqList, PageHero, ServiceGrid, Steps } from '../components/Sections'
import { HuidDecoder } from '../components/TrustFeatures'
import ShowroomCatalog from '../components/ShowroomCatalog'
import './pages.css'

const PurityChart = lazy(() => import('../components/Tools').then((m) => ({ default: m.PurityChart })))
const DigiGoldPlanner = lazy(() => import('../components/ServiceTools').then((m) => ({ default: m.DigiGoldPlanner })))
const ChitPlanner = lazy(() => import('../components/ServiceTools').then((m) => ({ default: m.ChitPlanner })))
const LoanEstimator = lazy(() => import('../components/ServiceTools').then((m) => ({ default: m.LoanEstimator })))

const toolBySlug = {
  digigold: { eyebrow: 'Digi Gold planner', title: 'See your *24K* stack grow.', Component: DigiGoldPlanner },
  chits: { eyebrow: 'Monthly chit planner', title: 'Plan your *showroom* saving.', Component: ChitPlanner },
  loan: { eyebrow: 'Gold loan estimator', title: 'Check your *loan* range.', Component: LoanEstimator },
}

/** Shared layout for Gold Loan, Jewellery Showroom, Monthly Chits and Digi Gold. */
const introAltImg = {
  loan: '/img/xrf-weighing.webp',
  jewellery: '/img/showroom-lounge.webp',
  chits: '/img/kasu-mala.webp',
  digigold: '/img/lakshmi-coins.webp',
}

export default function ServicePage({ slug }) {
  const { isTa, t } = useLang()
  const c = servicePages[slug]
  const tc = ta.servicePages[slug]
  const svc = services.find((s) => s.slug === slug)
  const div = divisions.find((d) => d.id === svc.division)
  const faqData = isTa ? ta.faq : faq
  const faqItems = c.faqGroup ? faqData.find((f) => f.id === c.faqGroup).items : slug === 'jewellery' ? faqData.find((f) => f.id === 'buying').items : null

  return (
    <>
      <PageHero
        eyebrow={isTa && tc ? tc.eyebrow : c.eyebrow}
        title={isTa && tc ? tc.title : c.title}
        lead={isTa && tc ? tc.lead : c.lead}
        image={c.image}
        crumbs={[isTa ? ta.divisions[div.id].name : div.name, isTa ? ta.services[svc.slug].nav : svc.nav]}
      />

      <section className="section">
        <div className="container split">
          <div className="prose">
            {c.intro.map((p, i) => <Reveal key={i} delay={i * 0.08}><p className={i === 0 ? 'lead lead--xl' : 'muted'}>{p}</p></Reveal>)}
            {slug === 'loan' && (
              <Reveal delay={0.2}><p className="notice"><Info size={18} /> Have a gold loan elsewhere? <Link className="gold-link" to="/gold-loan-takeover">See Gold Loan Takeover</Link>.</p></Reveal>
            )}
          </div>
          <ParallaxImage src={introAltImg[slug] || c.image} alt={svc.title} ratio="4 / 3" />
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <Stagger className="grid grid-4">
            {c.highlights.map((h) => (
              <motion.div key={h.title} variants={item} className="card why">
                <span className="icon-badge"><Icon name={h.icon} /></span>
                <h3 className="display">{h.title}</h3>
                <p className="muted" style={{ margin: 0 }}>{h.text}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      {c.steps && <Steps steps={c.steps} title="How it *works*." eyebrow="The procedure" />}

      {slug === 'jewellery' && (
        <>
          <ShowroomCatalog />
          <section className="section">
            <div className="container">
              <div className="sec-head">
                <Reveal><span className="eyebrow">{t('Purity of gold', tc?.purityEyebrow)}</span></Reveal>
                <SplitHeading className="h2" text={t('Know what you *wear*.', tc?.purityTitle)} />
              </div>
              <Suspense fallback={<div style={{ minHeight: 420 }} />}><PurityChart initialSpecimen="ring" /></Suspense>
            </div>
          </section>
          <section className="section-tight">
            <div className="container">
              <Reveal><HuidDecoder /></Reveal>
            </div>
          </section>
        </>
      )}

      {toolBySlug[slug] && (() => {
        const { eyebrow, title, Component } = toolBySlug[slug]
        return (
          <section className="section" id="planner">
            <div className="container">
              <div className="sec-head">
                <Reveal><span className="eyebrow">{t(eyebrow, tc?.plannerEyebrow)}</span></Reveal>
                <SplitHeading className="h2" text={t(title, tc?.plannerTitle)} />
              </div>
              <Reveal><Suspense fallback={<div style={{ minHeight: 520 }} />}><Component /></Suspense></Reveal>
            </div>
          </section>
        )
      })()}

      {faqItems && (
        <section className="section">
          <div className="container split">
            <div className="steps__sticky">
              <Reveal><span className="eyebrow">{t('Questions, answered', ta.home.faqEyebrow)}</span></Reveal>
              <SplitHeading className="h2" text={t('Good to *know*.', 'தெரிந்து *கொள்ள வேண்டியவை*.')} />
              <Reveal delay={0.2}><Link to="/faq" className="btn btn-ghost">{t('All FAQs', ta.home.allFaqs)} <ArrowUpRight /></Link></Reveal>
            </div>
            <FaqList items={faqItems} />
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <div className="sec-head">
            <Reveal><span className="eyebrow">More from {div.name}</span></Reveal>
          </div>
          <ServiceGrid division={div.id} exclude={slug} />
        </div>
      </section>
    </>
  )
}
