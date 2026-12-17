import { useEffect, useState } from 'react'
import { rates as fallbackRates } from '../data/content'

let cached = null
let inflight = null

async function readJson(url) {
  try {
    const res = await fetch(url)
    if (!res.ok) return null
    const ct = res.headers.get('content-type') || ''
    if (!ct.includes('json')) return null
    const data = await res.json()
    if (!data || !Number(data.gold24k)) return null
    return data
  } catch {
    return null
  }
}

async function loadRates() {
  if (cached) return cached
  if (!inflight) {
    inflight = (async () => {
      const api = await readJson('/api/rates')
      if (api) {
        cached = { ...fallbackRates, ...api, live: true }
        return cached
      }
      const stat = await readJson('/rates.json')
      if (stat) {
        cached = { ...fallbackRates, ...stat, live: stat.source !== 'reference' }
        return cached
      }
      cached = { ...fallbackRates, live: false, source: 'reference' }
      return cached
    })()
  }
  return inflight
}

/** Shared hook fetching cached daily gold & silver rates (/api/rates -> /rates.json -> content.js fallback). */
export default function useRates() {
  const [state, setState] = useState(() => cached || { ...fallbackRates, live: false, source: 'reference' })

  useEffect(() => {
    let active = true
    loadRates().then((next) => {
      if (active && next) setState(next)
    })
    return () => { active = false }
  }, [])

  return state
}
