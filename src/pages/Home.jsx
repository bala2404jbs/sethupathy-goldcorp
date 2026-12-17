import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight, MapPin, ShieldCheck, Timer } from 'lucide-react'
import { gold, home, why, faq } from '../data/content'
import { ta } from '../data/ta'
import useLang from '../hooks/useLang'
import Icon from '../components/Icon'
import { Magnetic, Reveal, SplitHeading, Stagger, Tilt, ease, item } from '../components/motion'
import { ContactStrip, DivisionCards, FaqList, Marquee, StatsStrip, Steps, XrfCompare } from '../components/Sections'
import { BookVisitButton, StoreStatusPill } from '../components/BookingModal'
import { RateBar, TrustBand } from '../components/TrustFeatures'
import GoldShader from '../components/GoldShader'
import GoldDust from '../components/GoldDust'
import MacroImage from '../components/MacroImage'
import Sparkles from '../components/Sparkles'
import './home.css'

const PurityChart = lazy(() => import('../components/Tools').then((m) => ({ default: m.PurityChart })))
const ValueCalculator = lazy(() => import('../components/Tools').then((m) => ({ default: m.ValueCalculator })))
const XrfScanner = lazy(() => import('../components/XrfScanner'))
const Hold = ({ h }) => <div style={{ minHeight: h }} />

function useLayer(sx, sy, d) {
  return { x: useTransform(sx, (v) => v * d), y: useTransform(sy, (v) => v * d) }
}

function Hero() {
  const { isTa, t } = useLang()
  const ht = ta.home
  const ref = useRef(null)
  const [front, setFront] = useState('b')
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 20 })
  const sy = useSpring(my, { stiffness: 60, damping: 20 })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const yText = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const rot = useTransform(scrollYProgress, [0, 1], [0, 90])

  useEffect(() => {
    const move = (e) => {
      mx.set(e.clientX / window.innerWidth - 0.5)
      my.set(e.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [mx, my])

  const l1 = useLayer(sx, sy, -40)
  const l2 = useLayer(sx, sy, 30)
  const l3 = useLayer(sx, sy, -20)
  const l4 = useLayer(sx, sy, 55)

  return (
    <section ref={ref} className="hero">
      <GoldShader />
      <GoldDust />
      <div className="hero__glow" />
      <motion.div className="hero__ring" style={{ rotate: rot }} aria-hidden="true">
        <svg viewBox="0 0 400 400">
          <defs><path id="circ" d="M200,200 m-170,0 a170,170 0 1,1 340,0 a170,170 0 1,1 -340,0" /></defs>
          <text><textPath href="#circ">BEST GOLD BUYER · SETHUPATHY GOLDCORP · COIMBATORE · XRF TESTED · INSTANT CASH ·</textPath></text>
        </svg>
      </motion.div>

      <div className="container hero__grid">
        <motion.div className="hero__copy" style={{ y: yText, opacity: fade }}>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8, ease }}>
            <StoreStatusPill className="hero__pill" />
          </motion.div>
          <SplitHeading as="h1" className="h1 hero__title" text={t('Everything gold, *under one roof.*', ht.heroTitle)} immediate delay={0.3} />
          <motion.p className="lead" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 1, ease }}>
            {t('Buy and sell gold, take a gold loan, or shop hallmarked jewellery. Three Sethupathy divisions in Gandhipuram, Coimbatore, all built on transparent, XRF-tested valuation.', ht.heroLead)}
          </motion.p>
          <motion.div className="hero__ctas" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05, duration: 1, ease }}>
            <Magnetic><a href="#divisions" className="btn btn-gold">{t('Explore our divisions', ht.exploreDivs)} <ArrowUpRight /></a></Magnetic>
            <Magnetic><BookVisitButton className="btn btn-ghost" /></Magnetic>
          </motion.div>
          <motion.ul className="hero__facts" initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 1.2 } } }}>
            {[
              [Timer, isTa ? ht.facts[0] : '1 min XRF test per article'],
              [ShieldCheck, isTa ? ht.facts[1] : 'Complete privacy'],
              [MapPin, isTa ? ht.facts[2] : 'Gandhipuram, Coimbatore'],
            ].map(([I, txt]) => (
              <motion.li key={txt} variants={item}><I size={16} /> {txt}</motion.li>
            ))}
          </motion.ul>
        </motion.div>

        <div className="hero__art">
          <motion.div className="hero__orb" aria-hidden="true" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.6, ease, delay: 0.2 }} />
          <Sparkles />
          {[
            { id: 'a', cls: 'hero__card--a', style: l1, img: '/img/hero-necklace.webp', alt: '22K 916 gold necklace', rot: -6, initRot: -12, delay: 0.5, floatDur: 5.8, tag: '22K · 916' },
            { id: 'b', cls: 'hero__card--b', style: l2, img: '/img/hero-bangles.webp', alt: 'Gold bangles tested by XRF', rot: 5, initRot: 14, delay: 0.65, floatDur: 6.4, tag: 'XRF · 60s' },
            { id: 'c', cls: 'hero__card--c', style: l3, img: '/img/hero-jhumka.webp', alt: 'Traditional gold jhumkas', rot: -2, initRot: 0, delay: 0.8, floatDur: 5.2, tag: '22K · Jhumka' },
          ].map((c) => {
            const isFront = front === c.id
            return (
              <motion.button
                key={c.id}
                type="button"
                className={`hero__card ${c.cls} ${isFront ? 'is-front' : ''}`}
                style={{ ...c.style, zIndex: isFront ? 4 : c.id === 'b' ? 2 : 1 }}
                aria-label={c.alt}
                onClick={() => setFront(c.id)}
                initial={{ opacity: 0, y: 80, rotate: c.initRot }}
                animate={{
                  opacity: 1,
                  y: isFront ? -6 : 0,
                  rotate: isFront ? 0 : c.rot,
                  scale: isFront ? 1.04 : 0.98,
                }}
                whileHover={{ scale: isFront ? 1.05 : 1.02 }}
                transition={{ duration: 0.9, ease, opacity: { duration: 1.3, delay: c.delay } }}
              >
                <motion.div
                  className="hero__float"
                  animate={{ y: [-5, 5, -5] }}
                  transition={{ duration: c.floatDur, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <img src={c.img} alt={c.alt} />
                </motion.div>
                <span className="hero__tag mono">{c.tag}</span>
              </motion.button>
            )
          })}
          <motion.div className="hero__chip sheen sheen--auto" style={l4} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, ease, delay: 1.3 }}>
            <span>{t('Up to', ht.chipTop)}</span>
            <strong>3%</strong>
            <span>{t('under world market', ht.chipBot)}</span>
          </motion.div>
        </div>
      </div>

      <motion.a href="#intro" className="hero__scroll" style={{ opacity: fade }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}>
        <ArrowDown size={16} /> {t('Scroll', ht.scroll)}
      </motion.a>
    </section>
  )
}

/** Paragraph whose words light up one by one as you scroll through it. */
function ScrollText({ text }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className="scrolltext">
      {words.map((w, i) => {
        const start = i / words.length
        return <Word key={i} p={scrollYProgress} range={[start, start + 1 / words.length]}>{w}</Word>
      })}
    </p>
  )
}
function Word({ children, p, range }) {
  const o = useTransform(p, range, [0.14, 1])
  return <motion.span style={{ opacity: o }}>{children} </motion.span>
}

function Gallery() {
  const { isTa, t } = useLang()
  const ht = ta.home
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref })
  const x = useTransform(scrollYProgress, [0.05, 0.95], ['0%', '-62%'])
  const imgs = ['/img/gal-temple.webp', '/img/gal-studs.webp', '/img/gal-halo.webp', '/img/gal-stones.webp', '/img/gal-choker.webp', '/img/gal-ring.webp']
  return (
    <section ref={ref} className="hgal">
      <div className="hgal__sticky">
        <div className="container hgal__head">
          <span className="eyebrow">{t('Why choose Sethupathy Goldcorp', ht.whyEyebrow)}</span>
          <h2 className="display h2">
            {isTa ? <>ஒவ்வொரு வருகையிலும் ஆறு <em>உறுதிமொழிகள்</em>.</> : <>Six promises, <em>every</em> visit.</>}
          </h2>
        </div>
        <motion.div className="hgal__track" style={{ x }}>
          {why.map((w, i) => {
            const label = isTa ? ht.whyItems[i] : w.text
            return (
              <article key={w.text} className="hgal__card">
                <div className="hgal__img"><MacroImage src={imgs[i]} alt={label} /></div>
                <div className="hgal__body">
                  <span className="hgal__n">0{i + 1}</span>
                  <span className="icon-badge"><Icon name={w.icon} /></span>
                  <h3 className="display">{label}</h3>
                </div>
              </article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default function Home() {
  const { isTa, t } = useLang()
  const ht = ta.home
  return (
    <>
      <Hero />
      <Marquee items={isTa ? ht.marquee : ['Gold Buying & Selling', 'Gold Buy Back', 'Silver Buying', 'Diamond Buying', 'Gold Loan', 'Gold Loan Takeover', 'Jewellery Showroom', 'Monthly Chits', 'Digi Gold']} speed={55} />

      <section id="intro" className="section">
        <div className="container">
          <Reveal><span className="eyebrow">{t('Welcome to Sethupathy Goldcorp', ht.welcomeEyebrow)}</span></Reveal>
          <ScrollText text={t(home.welcome.body, ht.welcomeBody)} />
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <Stagger className="bento">
            <motion.div variants={item} className="bento__lead">
              <div className="card bento__hero sheen">
                <div className="bento__content">
                  <div className="bento__meta">
                    <span className="pill mono"><span className="live" /> {t('Live-market benchmark', ht.bentoBadge)}</span>
                    <span className="mono bento__tag">MXGT PXI XRF · METTLER TOLEDO</span>
                  </div>
                  <h3 className="display h2">
                    {isTa ? <>உலக சந்தை துல்லியம், <em>பூஜ்ய</em> யூகம்.</> : <>World-market accuracy, <em>zero</em> guesswork.</>}
                  </h3>
                  <p className="muted">
                    {t('Every article is weighed on calibrated Mettler Toledo balances and tested non-destructively in 60 seconds on our MXGT PXI XRF spectrometer—so you see exact purity before you decide.', ht.bentoBody)}
                  </p>
                  <div className="bento__foot">
                    <Link to="/gold" className="btn btn-gold">{t('See how we value gold', ht.bentoCta)} <ArrowUpRight /></Link>
                  </div>
                </div>
                <div className="bento__visual">
                  <img src="/img/xrf-weighing.webp" alt="22K gold weighed on a calibrated precision balance" loading="lazy" />
                  <span className="mono">0.01 g PRECISION · 60s XRF</span>
                </div>
              </div>
            </motion.div>
            {home.pillars.map((p, i) => (
              <motion.div key={p.title} variants={item} style={{ height: '100%' }}>
                <Tilt className="card pillar">
                  <span className="icon-badge"><Icon name={p.icon} /></span>
                  <h3 className="display h3">{isTa ? ht.pillars[i].title : p.title}</h3>
                  <p className="muted">{isTa ? ht.pillars[i].body : p.body}</p>
                </Tilt>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <StatsStrip />
        </div>
      </section>

      <section className="section" id="divisions">
        <div className="container">
          <div className="sec-head sec-head--row">
            <div style={{ display: 'grid', gap: 20 }}>
              <Reveal><span className="eyebrow">{t('Our divisions', ht.divsEyebrow)}</span></Reveal>
              <SplitHeading className="h2" text={t('Three divisions. *One* trusted name.', ht.divsTitle)} />
            </div>
            <Reveal delay={0.2}><Link to="/contact" className="btn btn-ghost">{t('Visit us', ht.visitUs)} <ArrowUpRight /></Link></Reveal>
          </div>
          <DivisionCards />
        </div>
      </section>

      <Gallery />

      <section className="section">
        <div className="container">
          <div className="sec-head">
            <Reveal><span className="eyebrow">{t('Know your purity', ht.purityEyebrow)}</span></Reveal>
            <SplitHeading className="h2" text={t('Purity decides the *price*.', ht.purityTitle)} />
            <Reveal delay={0.1}><p className="lead">{t('Don’t know your gold’s purity? We measure it with modern spectrometers, free of charge when you sell with us.', ht.purityLead)}</p></Reveal>
          </div>
          <Suspense fallback={<Hold h={460} />}><PurityChart /></Suspense>
        </div>
      </section>

      <section className="section-tight" id="xrf-lab">
        <div className="container">
          <Reveal><Suspense fallback={<Hold h={460} />}><XrfScanner /></Suspense></Reveal>
        </div>
      </section>

      <section className="section" id="calculator">
        <div className="container" style={{ display: 'grid', gap: 22 }}>
          <div className="sec-head" style={{ marginBottom: 0 }}>
            <Reveal><span className="eyebrow">{t('Gold value calculator', ht.calcEyebrow)}</span></Reveal>
            <SplitHeading className="h2" text={t('See the maths *before* you visit.', ht.calcTitle)} />
          </div>
          <Reveal><RateBar /></Reveal>
          <Reveal><Suspense fallback={<Hold h={640} />}><ValueCalculator /></Suspense></Reveal>
        </div>
      </section>

      <Steps steps={gold.steps} title={t('Three steps to *instant* cash.', ht.stepsTitle)} eyebrow={t('Procedure to sell gold', ht.stepsEyebrow)} aside={<p className="lead">{gold.intro[1]}</p>} />

      <section className="section-tight">
        <div className="container">
          <Reveal><XrfCompare /></Reveal>
        </div>
      </section>

      <TrustBand />

      <section className="section beware">
        <div className="container">
          <Reveal className="beware__card">
            <Sparkles spots={[
              { top: '14%', left: '88%', size: 15, delay: 0.2, dur: 3.1 },
              { top: '26%', left: '72%', size: 10, delay: 1.2, dur: 2.8 },
              { top: '76%', left: '84%', size: 12, delay: 0.7, dur: 3.4 },
              { top: '82%', left: '16%', size: 10, delay: 1.6, dur: 3.0 },
            ]} />
            <span className="eyebrow">{gold.beware.title}</span>
            <blockquote className="display beware__q">“{gold.beware.lead}”</blockquote>
            <p className="lead">{gold.beware.body}</p>
            <p className="beware__sig">Only sell to a trusted dealer. Sell to <em className="gold-text">{t('Sethupathy Goldcorp', ta.brand.full)}</em>.</p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="steps__sticky">
            <Reveal><span className="eyebrow">{t('Questions, answered', ht.faqEyebrow)}</span></Reveal>
            <SplitHeading className="h2" text={t('Before you *sell*.', ht.faqTitle)} />
            <Reveal delay={0.2}><Link to="/faq" className="btn btn-ghost">{t('All FAQs', ht.allFaqs)} <ArrowUpRight /></Link></Reveal>
          </div>
          <FaqList items={faq[0].items.slice(0, 6)} />
        </div>
      </section>
      <ContactStrip title={t('Visit us in *Gandhipuram*.', ht.contactTitle)} />
    </>
  )
}
