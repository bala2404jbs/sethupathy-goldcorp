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
  const { isTa, t } = useLang()
  const ep = ta.emiPage
  return (
    <>
      <PageHero
        eyebrow={t('Sethupathy Gold · Gold Buy Back', ep.eyebrow)}
        title={t('Sell today. *Buy it back*, month by month.', ta.pages.emiHeroTitle)}
        lead={t(emi.intro, ep.lead)}
        image="/img/emi-bangles.webp"
        crumbs={[t('Sethupathy Gold', ta.divisions.gold.name), t('Gold Buy Back', ta.services.emi.nav)]}
      />
      <section className="section-tight">
        <div className="container"><Reveal><p className="notice"><Info size={18} /> {t(emi.note, ep.notice)}</p></Reveal></div>
      </section>
      <section className="section">
        <div className="container">
          <div className="sec-head">
            <Reveal><span className="eyebrow">{t('Buyback planner', 'பைபேக் திட்டமிடல்')}</span></Reveal>
            <SplitHeading className="h2" text={t('Bring your *heirlooms* home.', 'உங்கள் *பாரம்பரிய நகைகளை* வீட்டுக்கு கொண்டு வாருங்கள்.')} />
          </div>
          <Reveal><EmiPlanner /></Reveal>
        </div>
      </section>
      <Steps steps={isTa ? ep.steps : emi.steps} title={t('Procedure to opt for *EMI* buyback.', ep.stepsTitle)} eyebrow={t('Three simple steps', ep.stepsEyebrow)} />
      <section className="section">
        <div className="container">
          <div className="sec-head">
            <Reveal><span className="eyebrow">{t('Eligibility, terms and conditions', ep.termsEyebrow)}</span></Reveal>
            <SplitHeading className="h2" text={t('The *fine* print, made plain.', ep.termsTitle)} />
          </div>
          <Stagger className="grid grid-3">
            {emi.terms.map((termItem, i) => (
              <motion.div key={termItem.text} variants={item} className="card term">
                <span className="term__n">0{i + 1}</span>
                <span className="icon-badge"><Icon name={termItem.icon} /></span>
                <p>{isTa ? ep.terms[i] : termItem.text}</p>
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
