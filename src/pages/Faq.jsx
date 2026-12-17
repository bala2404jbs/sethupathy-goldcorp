import { useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, X } from 'lucide-react'
import { faq } from '../data/content'
import { ta } from '../data/ta'
import useLang from '../hooks/useLang'
import { ease } from '../components/motion'
import { FaqList, PageHero } from '../components/Sections'
import './pages.css'

export default function Faq() {
  const { isTa, t } = useLang()
  const { hash } = useLocation()
  const faqData = isTa ? ta.faq : faq
  const [tab, setTab] = useState(() => faq.find((f) => '#' + f.id === hash)?.id || faq[0].id)
  const [q, setQ] = useState('')
  useEffect(() => {
    const f = faq.find((x) => '#' + x.id === hash)
    if (f) setTab(f.id)
  }, [hash])

  const results = useMemo(() => {
    const term = q.trim().toLowerCase()
    if (!term) return null
    return faqData.flatMap((g) => g.items.filter(([a, b]) => (a + ' ' + b).toLowerCase().includes(term)))
  }, [q, faqData])
  const current = faqData.find((f) => f.id === tab) || faqData[0]

  return (
    <>
      <PageHero eyebrow={t('Frequently asked questions', ta.nav.faq)} title={t('Questions, *answered*.', ta.pages.faqHeroTitle)} lead={t('Everything about selling, buying, gold release, buyback and investing with Sethupathy Goldcorp.', ta.faqPage.lead)} image="/img/faq-jhumkas.webp" crumbs={[t('FAQ', ta.nav.faq)]} />
      <section className="section-tight">
        <div className="container faqpage">
          <div className="faqpage__bar">
            <div className="faqsearch">
              <Search size={18} />
              <input className="input" placeholder={t('Search questions…', ta.pages.faqSearch)} value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search FAQs" />
              {q && <button onClick={() => setQ('')} aria-label={t('Clear search', ta.faqPage.clear)}><X size={16} /></button>}
            </div>
            {!results && (
              <div className="tabs" role="tablist">
                {faqData.map((f) => (
                  <button key={f.id} role="tab" aria-selected={tab === f.id} className={tab === f.id ? 'on' : ''} onClick={() => setTab(f.id)}>
                    {tab === f.id && <motion.span layoutId="faq-tab" className="tabs__bg" transition={{ duration: 0.5, ease }} />}
                    <span>{f.label}</span>
                    <small>{f.items.length}</small>
                  </button>
                ))}
              </div>
            )}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={`${isTa ? 'ta' : 'en'}-${results ? 'r' + q : tab}`} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.45, ease }}>
              {results ? (
                results.length ? <FaqList items={results} /> : <p className="muted empty">{isTa ? ta.faqPage.noResults : `No questions match “${q}”. Try another word, or call us.`}</p>
              ) : (
                <FaqList items={current.items} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </>
  )
}
