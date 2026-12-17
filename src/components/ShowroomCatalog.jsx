import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, CalendarClock, ChevronLeft, ChevronRight, Expand, ShieldCheck, X } from 'lucide-react'
import { WhatsAppIcon } from './Icon'
import { company, showroomItems } from '../data/content'
import { ta } from '../data/ta'
import useLang from '../hooks/useLang'
import { openBooking } from './BookingModal'
import MacroImage from './MacroImage'
import { Reveal, SplitHeading, ease } from './motion'
import './catalog.css'

const CATS = [
  { id: 'all', label: 'All' },
  { id: 'bridal', label: 'Temple & Bridal' },
  { id: 'bangles', label: 'Bangles & Jhumkas' },
  { id: 'diamonds', label: 'Diamonds' },
  { id: 'coins', label: '24K Coins' },
]

/** Filterable Gandhipuram showroom collection showcase with 2.4x macro inspection & WhatsApp enquiry. */
export default function ShowroomCatalog() {
  const { isTa, t } = useLang()
  const ct = ta.catalog
  const [cat, setCat] = useState('all')
  const [selectedId, setSelectedId] = useState(null)

  const list = useMemo(
    () => (cat === 'all' ? showroomItems : showroomItems.filter((item) => item.cat === cat)),
    [cat],
  )
  const selectedIdx = list.findIndex((x) => x.id === selectedId)
  const selected = selectedIdx >= 0 ? list[selectedIdx] : showroomItems.find((x) => x.id === selectedId) || null

  useEffect(() => {
    if (!selectedId) {
      window.__lenis?.start()
      return undefined
    }
    window.__lenis?.stop()
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedId(null)
      if (e.key === 'ArrowRight' && list.length > 1) {
        const idx = list.findIndex((x) => x.id === selectedId)
        setSelectedId(list[(idx + 1 + list.length) % list.length].id)
      }
      if (e.key === 'ArrowLeft' && list.length > 1) {
        const idx = list.findIndex((x) => x.id === selectedId)
        setSelectedId(list[(idx - 1 + list.length) % list.length].id)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.__lenis?.start()
    }
  }, [selectedId, list])

  const waHref = (item) =>
    `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(`Hi Sethupathy Jewellers, I'd like to enquire about ${item.title} (${item.purity}) at your Gandhipuram showroom.`)}`

  return (
    <section className="section" id="showroom-collection">
      <div className="container catalog">
        <div className="catalog__head">
          <div className="sec-head" style={{ marginBottom: 0 }}>
            <Reveal><span className="eyebrow">{t('Gandhipuram showroom showcase', ct.eyebrow)}</span></Reveal>
            <SplitHeading className="h2" text={t('Hallmarked pieces, *up close*.', ct.title)} />
            <Reveal delay={0.1}>
              <p className="lead">{t('Hover over any piece to inspect the craftsmanship at 2.4× zoom, or enquire on WhatsApp.', ct.lead)}</p>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <button type="button" className="btn btn-ghost" onClick={() => openBooking('Jewellery Showroom / Chits / Digi Gold')}>
              <CalendarClock size={16} /> {t('Book showroom visit', ct.visit)}
            </button>
          </Reveal>
        </div>

        <div className="tabs catalog__tabs" role="tablist" aria-label="Showroom collection categories">
          {CATS.map((c) => {
            const active = cat === c.id
            const count = c.id === 'all' ? showroomItems.length : showroomItems.filter((x) => x.cat === c.id).length
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={active ? 'on' : ''}
                onClick={() => setCat(c.id)}
              >
                {active && <motion.span layoutId="cat-pill" className="tabs__bg" transition={{ duration: 0.4, ease }} />}
                <span>{isTa ? ct.cats[c.id] : c.label}</span>
                <small>{count}</small>
              </button>
            )
          })}
        </div>

        <motion.div layout className="catalog__grid">
          <AnimatePresence mode="popLayout">
            {list.map((item) => {
              const title = isTa ? ct.items[item.id].title : item.title
              const desc = isTa ? ct.items[item.id].desc : item.desc
              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease }}
                  className="card catcard"
                >
                  <motion.div
                    layoutId={`cat-media-${item.id}`}
                    className="catcard__media"
                    onClick={() => setSelectedId(item.id)}
                  >
                    <MacroImage src={item.image} alt={title} />
                    <span className="catcard__purity mono">{item.purity}</span>
                    <button
                      type="button"
                      className="catcard__inspect mono"
                      onClick={(e) => { e.stopPropagation(); setSelectedId(item.id) }}
                      aria-label={isTa ? `${title} பெரிதாக்கி பார்க்க` : `Inspect ${title}`}
                    >
                      <Expand size={12} /> {isTa ? 'பார்க்க' : 'Inspect'}
                    </button>
                  </motion.div>
                  <div className="catcard__body">
                    <span className="eyebrow">{isTa ? ct.cats[item.cat] : CATS.find((c) => c.id === item.cat)?.label}</span>
                    <h3 className="display h3">{title}</h3>
                    <p className="muted">{desc}</p>
                    <div className="catcard__links">
                      <a
                        className="catcard__wa"
                        href={waHref(item)}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <WhatsAppIcon size={15} /> {t('Enquire on WhatsApp', ct.enquire)} <ArrowUpRight size={14} />
                      </a>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="catmodal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.26 }}
            onClick={() => setSelectedId(null)}
          >
            <motion.div
              className="catmodal card"
              role="dialog"
              aria-modal="true"
              aria-label={isTa ? ct.items[selected.id].title : selected.title}
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.36, ease }}
              onClick={(e) => e.stopPropagation()}
            >
              <button type="button" className="catmodal__close" onClick={() => setSelectedId(null)} aria-label="Close spotlight">
                <X size={18} />
              </button>

              <motion.div layoutId={`cat-media-${selected.id}`} className="catmodal__media" transition={{ duration: 0.45, ease }}>
                <img src={selected.image} alt={isTa ? ct.items[selected.id].title : selected.title} />
                <span className="catcard__purity mono">{selected.purity}</span>
                {list.length > 1 && (
                  <div className="catmodal__nav">
                    <button
                      type="button"
                      onClick={() => setSelectedId(list[(selectedIdx - 1 + list.length) % list.length].id)}
                      aria-label="Previous piece"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedId(list[(selectedIdx + 1 + list.length) % list.length].id)}
                      aria-label="Next piece"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                )}
              </motion.div>

              <div className="catmodal__info">
                <span className="eyebrow">
                  {isTa ? ct.cats[selected.cat] : CATS.find((c) => c.id === selected.cat)?.label}
                </span>
                <h3 className="display h2">{isTa ? ct.items[selected.id].title : selected.title}</h3>
                <p className="lead">{isTa ? ct.items[selected.id].desc : selected.desc}</p>
                <div className="catmodal__specs">
                  <span className="pill mono"><ShieldCheck size={14} style={{ color: 'var(--ok)' }} /> {selected.purity}</span>
                  <span className="pill mono">{isTa ? 'BIS HUID சான்றளிக்கப்பட்டது' : 'BIS HUID Certified'}</span>
                </div>
                <div className="catmodal__actions">
                  <a className="btn btn-gold" href={waHref(selected)} target="_blank" rel="noreferrer">
                    <WhatsAppIcon size={16} /> {t('Enquire on WhatsApp', ct.enquire)} <ArrowUpRight size={15} />
                  </a>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => {
                      setSelectedId(null)
                      openBooking('Jewellery Showroom / Chits / Digi Gold')
                    }}
                  >
                    <CalendarClock size={16} /> {t('Book showroom visit', ct.visit)}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
