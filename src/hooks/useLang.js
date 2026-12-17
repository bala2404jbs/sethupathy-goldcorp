import { useCallback, useEffect, useState } from 'react'
import { flushSync } from 'react-dom'

const read = () => (document.documentElement.dataset.lang === 'ta' ? 'ta' : 'en')
const listeners = new Set()

function applyLang(val) {
  document.documentElement.dataset.lang = val
  document.documentElement.lang = val
  try { localStorage.setItem('lang', val) } catch { /* private mode */ }
  listeners.forEach((fn) => fn(val))
}

/** Current UI language ('en' | 'ta') and toggle, synchronized across all components with smooth cross-fade. */
export default function useLang() {
  const [lang, setLangState] = useState(read)

  useEffect(() => {
    listeners.add(setLangState)
    const mo = new MutationObserver(() => setLangState(read()))
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-lang'] })
    return () => {
      listeners.delete(setLangState)
      mo.disconnect()
    }
  }, [])

  const setLang = useCallback((next) => {
    const val = next === 'ta' ? 'ta' : 'en'
    if (read() === val) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (typeof document.startViewTransition === 'function' && !reduced) {
      const vt = document.startViewTransition(() => {
        try { flushSync(() => applyLang(val)) } catch { applyLang(val) }
      })
      vt.finished.catch(() => {})
      return
    }

    if (!reduced) {
      document.documentElement.dataset.langFade = '1'
      setTimeout(() => {
        applyLang(val)
        requestAnimationFrame(() => { delete document.documentElement.dataset.langFade })
      }, 140)
      return
    }

    applyLang(val)
  }, [])

  const toggle = useCallback(() => {
    setLang(read() === 'en' ? 'ta' : 'en')
  }, [setLang])

  const t = useCallback((en, ta) => (lang === 'ta' && ta ? ta : en), [lang])

  return { lang, setLang, toggle, t, isTa: lang === 'ta' }
}
