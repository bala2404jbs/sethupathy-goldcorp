import { Suspense, lazy } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { divisions, faq } from '../data/content'
import { ta } from '../data/ta'
import useLang from '../hooks/useLang'
import { ParallaxImage, Reveal, SplitHeading } from '../components/motion'
import { ContactStrip, FaqList, Marquee, PageHero, ServiceGrid } from '../components/Sections'
import ShowroomCatalog from '../components/ShowroomCatalog'
import './pages.css'

const ValueCalculator = lazy(() => import('../components/Tools').then((m) => ({ default: m.ValueCalculator })))
const ReleaseEstimator = lazy(() => import('../components/Tools').then((m) => ({ default: m.ReleaseEstimator })))
const PurityChart = lazy(() => import('../components/Tools').then((m) => ({ default: m.PurityChart })))

const extras = {
  gold: { title: 'See the maths *before* you visit.', eyebrow: 'Gold value calculator', Tool: ValueCalculator, faq: 'selling', marquee: ['Gold jewellery', 'Coins', 'Bullion', 'Silver', 'Diamonds', 'Gold buyback'] },
  finance: { title: 'Is your gold worth *more* than your loan?', eyebrow: 'Loan takeover estimator', Tool: ReleaseEstimator, faq: 'release', marquee: ['Gold loan', 'Loan takeover', 'Banks', 'NBFCs', 'Pawn brokers', 'Coimbatore', 'Tirupur', 'Pollachi', 'Mettupalayam'] },
  jewellers: { title: 'Know your *purity*.', eyebrow: 'Hallmarked gold', Tool: PurityChart, props: { initialSpecimen: 'ring' }, faq: 'investing', marquee: ['Necklaces', 'Bangles', 'Jhumkas', 'Chains', 'Gold coins', 'Monthly chits', 'Digi Gold'] },
}

export default function Division({ id }) {
  const { isTa, t } = useLang()
  const d = divisions.find((x) => x.id === id)
  const td = ta.divisions[id]
  const x = extras[id]
  const faqItems = faq.find((f) => f.id === x.faq).items.slice(0, 6)
  const [first, ...rest] = d.name.split(' ')
  return (
    <>
      <PageHero eyebrow={isTa ? td.tagline : d.tagline} title={isTa ? `*${td.name}*` : `${first} *${rest.join(' ')}*`} lead={isTa ? td.short : d.short} image={d.image} crumbs={[isTa ? td.name : d.name]} />
      <Marquee items={x.marquee} speed={40} />

      <section className="section">
        <div className="container split">
          <div className="prose">
            {(isTa ? td.intro : d.intro).map((p, i) => <Reveal key={i} delay={i * 0.08}><p className={i === 0 ? 'lead lead--xl' : 'muted'}>{p}</p></Reveal>)}
          </div>
          <ParallaxImage src={d.image} alt="" ratio="4 / 3" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="sec-head">
            <Reveal><span className="eyebrow">{t(`${d.name} services`, `${td.name} சேவைகள்`)}</span></Reveal>
            <SplitHeading className="h2" text={t('What we *offer*.', 'எங்கள் *சேவைகள்*.')} />
          </div>
          <ServiceGrid division={id} />
        </div>
      </section>

      {id === 'jewellers' && <ShowroomCatalog />}

      <section className="section">
        <div className="container">
          <div className="sec-head">
            <Reveal><span className="eyebrow">{x.eyebrow}</span></Reveal>
            <SplitHeading className="h2" text={x.title} />
          </div>
          <Reveal><Suspense fallback={<div style={{ minHeight: 480 }} />}><x.Tool {...x.props} /></Suspense></Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="steps__sticky">
            <Reveal><span className="eyebrow">Questions, answered</span></Reveal>
            <SplitHeading className="h2" text="Good to *know*." />
            <Reveal delay={0.2}><Link to={`/faq#${x.faq}`} className="btn btn-ghost">All FAQs <ArrowUpRight /></Link></Reveal>
          </div>
          <FaqList items={faqItems} />
        </div>
      </section>

      <ContactStrip title={`Talk to *${d.name}*.`} />
    </>
  )
}
