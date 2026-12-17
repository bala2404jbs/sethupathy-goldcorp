import { useCallback, useEffect, useState } from 'react'

const read = () => (document.documentElement.dataset.lang === 'ta' ? 'ta' : 'en')

/** Current UI language ('en' | 'ta') and toggle, synchronized across all components. */
export default function useLang() {
  const [lang, setLangState] = useState(read)

  useEffect(() => {
    const mo = new MutationObserver(() => setLangState(read()))
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-lang'] })
    return () => mo.disconnect()
  }, [])

  const setLang = useCallback((next) => {
    const val = next === 'ta' ? 'ta' : 'en'
    document.documentElement.dataset.lang = val
    document.documentElement.lang = val
    try { localStorage.setItem('lang', val) } catch { /* private mode */ }
  }, [])

  const toggle = useCallback(() => {
    setLang(read() === 'en' ? 'ta' : 'en')
  }, [setLang])

  const t = useCallback((en, ta) => (lang === 'ta' && ta ? ta : en), [lang])

  return { lang, setLang, toggle, t, isTa: lang === 'ta' }
}
