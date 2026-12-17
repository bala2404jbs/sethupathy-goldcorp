import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { SplitHeading } from '../components/motion'

export default function NotFound() {
  return (
    <section className="section" style={{ minHeight: '80vh', display: 'grid', placeItems: 'center', textAlign: 'center' }}>
      <div className="container" style={{ display: 'grid', gap: 24, justifyItems: 'center' }}>
        <span className="eyebrow">Error 404</span>
        <SplitHeading as="h1" className="h1" text="Not all that *glitters*…" immediate />
        <p className="lead">This page doesn’t exist. Let’s take you somewhere precious.</p>
        <Link to="/" className="btn btn-gold">Back to home <ArrowUpRight /></Link>
      </div>
    </section>
  )
}
