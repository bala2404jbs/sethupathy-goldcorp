import { motion } from 'framer-motion'
import { Info } from 'lucide-react'
import { emi } from '../data/content'
import { ta } from '../data/ta'
import useLang from '../hooks/useLang'
import Icon from '../components/Icon'
import { Reveal, SplitHeading, Stagger, item } from '../components/motion'
import { DocLinks, EmiVsLoanCompare, PageHero, Steps } from '../components/Sections'
import { EmiPlanner } from '../components/Tools'
import './pages.css'

export default function Emi() {
  const { t } = useLang()
  return (
    <>
      <PageHero eyebrow={t('Sethupathy Gold · Gold Buy Back', `${ta.divisions.gold.name} · ${ta.services.emi.nav}`)} title={t('Sell today. *Buy it back*, month by month.', ta.pages.emiHeroTitle)} lead={emi.intro} image="/img/emi-bangles.webp" crumbs={[t('Sethupathy Gold', ta.divisions.gold.name), t('Gold Buy Back', ta.services.emi.nav)]} />
      <section className="section-tight">
        <div className="container"><Reveal><p className="notice"><Info size={18} /> {emi.note}</p></Reveal></div>
      </section>
      <section className="section">
        <div className="container">
          <div className="sec-head">
            <Reveal><span className="eyebrow">Buyback planner</span></Reveal>
            <SplitHeading className="h2" text="Bring your *heirlooms* home." />
          </div>
          <Reveal><EmiPlanner /></Reveal>
        </div>
      </section>
      <Steps steps={emi.steps} title="Procedure to opt for *EMI* buyback." eyebrow="Three simple steps" />
      <section className="section">
        <div className="container">
          <div className="sec-head">
            <Reveal><span className="eyebrow">Eligibility, terms and conditions</span></Reveal>
            <SplitHeading className="h2" text="The *fine* print, made plain." />
          </div>
          <Stagger className="grid grid-3">
            {emi.terms.map((t, i) => (
              <motion.div key={t.text} variants={item} className="card term">
                <span className="term__n">0{i + 1}</span>
                <span className="icon-badge"><Icon name={t.icon} /></span>
                <p>{t.text}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>
      <section className="section-tight">
        <div className="container">
          <Reveal><EmiVsLoanCompare /></Reveal>
        </div>
      </section>
      <DocLinks />
    </>
  )
}
