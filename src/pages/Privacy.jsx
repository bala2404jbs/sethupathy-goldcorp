import { Check } from 'lucide-react'
import { company, privacy } from '../data/content'
import { Reveal } from '../components/motion'
import { PageHero } from '../components/Sections'
import './pages.css'

export default function Privacy() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy *policy*." lead="How Sethupathy Goldcorp collects, uses and protects your personal information." crumbs={['Privacy policy']} />
      <section className="section-tight">
        <div className="container legal">
          <nav className="legal__toc" aria-label="Contents">
            {privacy.map((s, i) => <a key={s.h} href={`#p${i}`}>{String(i + 1).padStart(2, '0')} · {s.h}</a>)}
          </nav>
          <div className="legal__body">
            {privacy.map((s, i) => (
              <Reveal key={s.h} as="section" id={`p${i}`} y={24}>
                <h2 className="display h3">{s.h}</h2>
                {s.p?.map((p, j) => <p key={j} className="muted">{p}</p>)}
                {s.list && <ul>{s.list.map((l) => <li key={l}><Check size={16} /> {l}</li>)}</ul>}
              </Reveal>
            ))}
            <Reveal as="section" y={24}>
              <h2 className="display h3">Contacting us</h2>
              <p className="muted">If you have any questions about this privacy policy, contact us at:</p>
              <p>Sethupathy Goldcorp, www.sethupathy.com<br />{company.addressLines.join(', ')}<br /><a className="gold-link" href={`mailto:${company.email}`}>{company.email}</a></p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
