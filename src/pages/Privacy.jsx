import { Check } from 'lucide-react'
import { company, privacy } from '../data/content'
import { ta } from '../data/ta'
import useLang from '../hooks/useLang'
import { Reveal } from '../components/motion'
import { PageHero } from '../components/Sections'
import './pages.css'

export default function Privacy() {
  const { isTa, t } = useLang()
  const pp = ta.privacyPage
  const sections = isTa ? pp.sections : privacy
  return (
    <>
      <PageHero
        eyebrow={t('Legal', pp.eyebrow)}
        title={t('Privacy *policy*.', ta.pages.privacyHeroTitle)}
        lead={t('How Sethupathy Goldcorp collects, uses and protects your personal information.', pp.lead)}
        crumbs={[t('Privacy policy', ta.nav.privacy)]}
      />
      <section className="section-tight">
        <div className="container legal">
          <nav className="legal__toc" aria-label={t('Contents', pp.tocLabel)}>
            {sections.map((s, i) => <a key={s.h} href={`#p${i}`}>{String(i + 1).padStart(2, '0')} · {s.h}</a>)}
          </nav>
          <div className="legal__body">
            {sections.map((s, i) => (
              <Reveal key={s.h} as="section" id={`p${i}`} y={24}>
                <h2 className="display h3">{s.h}</h2>
                {s.p?.map((p, j) => <p key={j} className="muted">{p}</p>)}
                {s.list && <ul>{s.list.map((l) => <li key={l}><Check size={16} /> {l}</li>)}</ul>}
              </Reveal>
            ))}
            <Reveal as="section" y={24}>
              <h2 className="display h3">{t('Contacting us', pp.contactTitle)}</h2>
              <p className="muted">{t('If you have any questions about this privacy policy, contact us at:', pp.contactLead)}</p>
              <p>{t('Sethupathy Goldcorp', ta.brand.full)}, www.sethupathy.com<br />{company.addressLines.join(', ')}<br /><a className="gold-link" href={`mailto:${company.email}`}>{company.email}</a></p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
