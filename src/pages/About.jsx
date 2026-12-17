import { motion } from 'framer-motion'
import { about, company } from '../data/content'
import { ta } from '../data/ta'
import useLang from '../hooks/useLang'
import Icon from '../components/Icon'
import { ParallaxImage, Reveal, SplitHeading, Stagger, item } from '../components/motion'
import { ContactStrip, DivisionCards, Marquee, PageHero, StatsStrip } from '../components/Sections'
import { PurityChart } from '../components/Tools'
import './pages.css'

export default function About() {
  const { t } = useLang()
  return (
    <>
      <PageHero eyebrow={t('About us', ta.nav.about)} title={t('About *Sethupathy*', ta.pages.aboutHeroTitle)} lead={t(company.about, ta.brand.about)} image="/img/about-bride.webp" crumbs={[t('About us', ta.nav.about)]} />

      <section className="section">
        <div className="container split">
          <div className="steps__sticky">
            <ParallaxImage src="/img/about-bust.webp" alt="Gold necklace on a display bust" ratio="1 / 1" />
          </div>
          <Stagger className="about-list">
            {about.sections.map((s) => (
              <motion.article key={s.title} variants={item} className="about-item">
                <span className="icon-badge"><Icon name={s.icon} /></span>
                <h2 className="display h3">{s.title}</h2>
                <p className="muted">{s.body}</p>
              </motion.article>
            ))}
          </Stagger>
        </div>
      </section>

      <Marquee items={['Fractional gold', 'Gold coins', 'Investment bars', 'Jewellery', 'Scrap gold', 'Bullion']} reverse speed={50} />

      <section className="section-tight">
        <div className="container">
          <StatsStrip />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="sec-head">
            <Reveal><span className="eyebrow">Purity of gold</span></Reveal>
            <SplitHeading className="h2" text="Tested by *spectrometer*, free." />
          </div>
          <PurityChart />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="sec-head">
            <Reveal><span className="eyebrow">Our divisions</span></Reveal>
            <SplitHeading className="h2" text="Three divisions, *one* standard." />
          </div>
          <DivisionCards />
        </div>
      </section>

      <ContactStrip title="We look forward to your *visit*." />
    </>
  )
}
