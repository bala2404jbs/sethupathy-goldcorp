import { motion } from 'framer-motion'
import { ArrowLeftRight, Building, Landmark, MapPin } from 'lucide-react'
import { faq } from '../data/content'
import { ta } from '../data/ta'
import useLang from '../hooks/useLang'
import { Reveal, SplitHeading, Stagger, item } from '../components/motion'
import { DocLinks, FaqList, Marquee, PageHero, Steps } from '../components/Sections'
import { ReleaseCompare, ReleaseEstimator } from '../components/Tools'
import './pages.css'

const steps = [
  { title: 'Get your release amount', body: 'Ask your banker or financier for the release amount: principal plus interest.' },
  { title: 'Visit us with your documents', body: 'Bring your pledge receipts, ID, address proof and cheque book. Our evaluation team verifies the details and advises whether releasing is worthwhile.' },
  { title: 'We release it with you', body: 'Our representative deposits the cash with the financier and collects the gold in your presence, then accompanies you to our office.' },
  { title: 'Final valuation and settlement', body: 'The released gold is evaluated at our office and final settlement is made. Any surplus over the release amount is paid to you.' },
]

const lenders = ['Banks', 'Muthoot', 'Manappuram', 'IIFL', 'Kosamattam Finance', 'Popular Finance', 'Pawn brokers']

export default function Release() {
  const { t } = useLang()
  const items = faq.find((f) => f.id === 'release').items
  return (
    <>
      <PageHero eyebrow={t('Sethupathy Finance · Gold Loan Takeover', `${ta.divisions.finance.name} · ${ta.services.takeover.nav}`)} title={t('Take over your *gold loan*.', ta.pages.releaseHeroTitle)} lead="We release gold pledged with banks and finance companies, so you can move your loan or sell at the best price." image="/img/release-bars.webp" crumbs={[t('Sethupathy Finance', ta.divisions.finance.name), t('Gold Loan Takeover', ta.services.takeover.nav)]} />
      <Marquee items={lenders} speed={38} />
      <section className="section">
        <div className="container">
          <Stagger className="grid grid-3">
            {[
              [Landmark, 'Any lender', 'Banks, NBFCs and pawn brokers.'],
              [MapPin, 'Four cities', 'Coimbatore, Tirupur, Pollachi and Mettupalayam limits.'],
              [Building, '30 g minimum', 'The minimum quantity for a gold release.'],
            ].map(([I, t, d]) => (
              <motion.div key={t} variants={item} className="card why">
                <span className="icon-badge"><I strokeWidth={1.5} /></span>
                <h3 className="display">{t}</h3>
                <p className="muted" style={{ margin: 0 }}>{d}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="sec-head">
            <Reveal><span className="eyebrow">Release estimator</span></Reveal>
            <SplitHeading className="h2" text="Is your gold worth *more* than your loan?" />
          </div>
          <Reveal><ReleaseEstimator /></Reveal>
        </div>
      </section>
      <section className="section-tight">
        <div className="container">
          <Reveal><ReleaseCompare /></Reveal>
        </div>
      </section>
      <Steps steps={steps} title="How a *release* works." eyebrow="The procedure" />
      <section className="section" id="takeover">
        <div className="container">
          <div className="takeover">
            <span className="icon-badge"><ArrowLeftRight /></span>
            <Reveal><span className="eyebrow">Gold Loan Takeover</span></Reveal>
            <SplitHeading className="h2" text="Move your gold loan, *hassle-free*." />
            <Reveal delay={0.1}><p className="lead">Our representative releases your gold from your current bank or finance company on your behalf, in your presence. We can release gold from multiple locations within Coimbatore, Tirupur, Pollachi and Mettupalayam limits. The service is free when you sell after release.</p></Reveal>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container split">
          <div className="steps__sticky">
            <Reveal><span className="eyebrow">Gold release FAQ</span></Reveal>
            <SplitHeading className="h2" text="Good to *know*." />
          </div>
          <FaqList items={items} />
        </div>
      </section>
      <DocLinks />
    </>
  )
}
