import { useCallback, useEffect, useState } from 'react'

const read = () => document.documentElement.dataset.theme || 'dark'

/** Current theme ('dark' | 'light') and a toggle. Stays in sync across every component that uses it. */
export default function useTheme() {
  const [theme, setTheme] = useState(read)
  useEffect(() => {
    const mo = new MutationObserver(() => setTheme(read()))
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => mo.disconnect()
  }, [])
  const toggle = useCallback(() => {
    const next = read() === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#0b0a08' : '#faf7f1')
    try { localStorage.setItem('theme', next) } catch { /* private mode: theme just won't persist */ }
  }, [])
  return [theme, toggle]
}
