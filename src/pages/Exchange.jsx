import { motion } from 'framer-motion'
import { AlertTriangle, ArrowUpRight, Info } from 'lucide-react'
import { company, diamond, gold, silver } from '../data/content'
import { ta } from '../data/ta'
import useLang from '../hooks/useLang'
import { Magnetic, ParallaxImage, Reveal, SplitHeading, Stagger, item } from '../components/motion'
import { DocLinks, Marquee, PageHero, PaymentMethods, Prose, Steps, XrfCompare } from '../components/Sections'
import { PurityChart, ValueCalculator } from '../components/Tools'
import { HuidDecoder, RateBar } from '../components/TrustFeatures'
import XrfScanner from '../components/XrfScanner'
import Icon, { WhatsAppIcon } from '../components/Icon'
import { why } from '../data/content'
import './pages.css'

function PriceBand({ metal, paras, code, image }) {
  return (
    <section className="section">
      <div className="container split">
        <ParallaxImage src={image} alt="" ratio="4 / 3" />
        <div className="priceband">
          <Reveal><span className="eyebrow">{metal} price in Coimbatore</span></Reveal>
          <SplitHeading className="h2" text={`Priced on *global* and local markets.`} />
          {paras.map((p, i) => <Reveal key={i} delay={0.1 + i * 0.08}><p className={i ? 'muted' : 'lead'}>{p}</p></Reveal>)}
          <Reveal delay={0.3} className="wa-card">
            <WhatsAppIcon size={24} />
            <div>
              <strong>WhatsApp “{code}” to {company.phone}</strong>
              <span>Get our instant buying price for {metal.toLowerCase()}.</span>
            </div>
            <Magnetic><a className="btn btn-gold" href={`https://wa.me/${company.whatsapp}?text=${code}`} target="_blank" rel="noreferrer">Send <ArrowUpRight /></a></Magnetic>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Intro({ paras, image, note }) {
  return (
    <section className="section">
      <div className="container split">
        <div className="prose">
          {paras.map((p, i) => <Reveal key={i} delay={i * 0.08}><p className={i === 0 ? 'lead lead--xl' : 'muted'}>{p}</p></Reveal>)}
          {note && <Reveal delay={0.2}><p className="notice"><Info size={18} /> {note}</p></Reveal>}
        </div>
        <ParallaxImage src={image} alt="" ratio="4 / 3" />
      </div>
    </section>
  )
}

export function Gold() {
  const { t } = useLang()
  return (
    <>
      <PageHero eyebrow={t('Sethupathy Gold · Second-hand Gold', `${ta.divisions.gold.name} · பழைய தங்கம்`)} title={t('Buy and sell *gold*, fairly.', ta.pages.goldHeroTitle)} lead={gold.headline + '.'} image="/img/gold-pendant.webp" crumbs={[t('Sethupathy Gold', ta.divisions.gold.name), t('Gold Buying & Selling', ta.services.gold.nav)]} />
      <Intro paras={gold.intro} image="/img/gold-bangles.webp" />
      <Steps steps={gold.steps} title="Procedure to *sell* gold." eyebrow="Three simple steps" />
      <section className="section" id="calculator">
        <div className="container" style={{ display: 'grid', gap: 22 }}>
          <div className="sec-head" style={{ marginBottom: 0 }}>
            <Reveal><span className="eyebrow">Value calculator</span></Reveal>
            <SplitHeading className="h2" text="Know your *number*." />
          </div>
          <Reveal><RateBar /></Reveal>
          <Reveal><ValueCalculator /></Reveal>
        </div>
      </section>
      <section className="section-tight">
        <div className="container">
          <Reveal><XrfScanner /></Reveal>
        </div>
      </section>
      <section className="section-tight">
        <div className="container">
          <Reveal><XrfCompare /></Reveal>
        </div>
      </section>
      <section className="section-tight">
        <div className="container">
          <Reveal><HuidDecoder /></Reveal>
        </div>
      </section>
      <PriceBand metal="Gold" paras={gold.priceText} code={gold.whatsappCode} image="/img/gold-bars.webp" />
      <Marquee items={['Yellow gold', 'White gold', 'Rose gold', 'Coins', 'Bullion', 'Broken pieces', 'Scrap gold']} speed={45} />
      <Prose eyebrow="Instant cash for gold" title="Fair, *transparent* and honest." paras={gold.instantCash} />
      <section className="section-tight">
        <div className="container">
          <div className="beware-mini">
            <AlertTriangle />
            <div>
              <Reveal><span className="eyebrow">{gold.beware.title}</span></Reveal>
              <SplitHeading as="h3" className="h3" text={gold.beware.lead} />
              <Reveal delay={0.1}><p className="muted">{gold.beware.body}</p></Reveal>
            </div>
          </div>
        </div>
      </section>
      <Prose eyebrow="Only sell to a trusted dealer" title="Sell to *Sethupathy* Goldcorp." paras={gold.trusted} flip />
      <section className="section-tight">
        <div className="container">
          <div className="sec-head">
            <Reveal><span className="eyebrow">Why choose us</span></Reveal>
          </div>
          <Stagger className="grid grid-3">
            {why.map((w) => (
              <motion.div key={w.text} variants={item} className="card why">
                <span className="icon-badge"><Icon name={w.icon} /></span>
                <h3 className="display">{w.text}</h3>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>
      <PaymentMethods />
      <DocLinks />
    </>
  )
}

export function Silver() {
  const { t } = useLang()
  return (
    <>
      <PageHero eyebrow={t('Sethupathy Gold · Silver Buying', `${ta.divisions.gold.name} · ${ta.services.silver.nav}`)} title={t('Sell your *silver* with confidence.', ta.pages.silverHeroTitle)} lead={silver.headline + '.'} image="/img/silver-bracelet.webp" crumbs={[t('Sethupathy Gold', ta.divisions.gold.name), t('Silver Buying', ta.services.silver.nav)]} />
      <Intro paras={silver.intro} image="/img/silver-chain.webp" note={silver.note} />
      <Steps steps={silver.steps} title="Procedure to *sell* silver." eyebrow="Three simple steps" />
      <PriceBand metal="Silver" paras={silver.priceText} code={silver.whatsappCode} image="/img/silver-ring.webp" />
      <PaymentMethods />
      <DocLinks />
    </>
  )
}

export function Diamond() {
  const { t } = useLang()
  return (
    <>
      <PageHero eyebrow={t('Sethupathy Gold · Diamond Buying', `${ta.divisions.gold.name} · ${ta.services.diamond.nav}`)} title={t('Diamonds, *valued* with care.', ta.pages.diamondHeroTitle)} lead={diamond.headline + '.'} image="/img/diamond-cluster.webp" crumbs={[t('Sethupathy Gold', ta.divisions.gold.name), t('Diamond Buying', ta.services.diamond.nav)]} />
      <section className="section-tight">
        <div className="container">
          <Reveal className="caution">
            <AlertTriangle />
            <div><strong>Please note</strong><p>{diamond.caution}</p></div>
          </Reveal>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="sec-head">
            <Reveal><span className="eyebrow">What we purchase</span></Reveal>
            <SplitHeading className="h2" text="The *4C* threshold." />
          </div>
          <Stagger className="grid grid-3">
            {diamond.criteria.map((c) => (
              <motion.div key={c.label} variants={item} className="card crit">
                <span className="eyebrow">{c.label}</span>
                <div className="crit__chips">
                  {c.values.map((v, i) => (
                    <motion.span key={v} className="crit__chip" initial={{ opacity: 0, scale: 0.6 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.07, type: 'spring', stiffness: 260, damping: 18 }}>{v}</motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>
      <Intro paras={diamond.intro} image="/img/diamond-box.webp" />
      <Steps steps={diamond.steps} title="Sell diamond jewellery and *solitaires*." eyebrow="The procedure" />
      <Prose eyebrow="Diamond prices" title="Measured in *carats*." paras={diamond.prices} />
      <section className="section-tight">
        <div className="container">
          <div className="sec-head">
            <Reveal><span className="eyebrow">The gold in your setting</span></Reveal>
            <SplitHeading className="h2" text="Valued *separately*." />
          </div>
          <PurityChart initialSpecimen="diamond" />
        </div>
      </section>
      <PaymentMethods />
      <DocLinks />
    </>
  )
}
