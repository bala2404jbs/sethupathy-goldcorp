const OZ_TO_G = 31.1035

async function fetchFromGoldApiIo(key) {
  const headers = { 'x-access-token': key }
  const [goldRes, silverRes] = await Promise.all([
    fetch('https://www.goldapi.io/api/XAU/INR', { headers }),
    fetch('https://www.goldapi.io/api/XAG/INR', { headers }),
  ])
  if (!goldRes.ok || !silverRes.ok) throw new Error('goldapi.io failed')
  const [g, s] = await Promise.all([goldRes.json(), silverRes.json()])
  const gold24k = Math.round(g.price_gram_24k || g.price / OZ_TO_G)
  const gold22k = Math.round(g.price_gram_22k || gold24k * 0.916)
  const silver = Math.round(s.price_gram_24k || s.price / OZ_TO_G)
  return { gold24k, gold22k, silver, source: 'goldapi.io' }
}

async function fetchFromKeylessSpot() {
  const [xauRes, xagRes, fxRes] = await Promise.all([
    fetch('https://api.gold-api.com/price/XAU'),
    fetch('https://api.gold-api.com/price/XAG'),
    fetch('https://open.er-api.com/v6/latest/USD'),
  ])
  if (!xauRes.ok || !xagRes.ok || !fxRes.ok) throw new Error('spot feed failed')
  const [xau, xag, fx] = await Promise.all([xauRes.json(), xagRes.json(), fxRes.json()])
  const inr = fx?.rates?.INR
  if (!inr || !xau?.price || !xag?.price) throw new Error('invalid spot payload')
  const spread = Number(process.env.LOCAL_RATE_FACTOR || '1')
  const gold24k = Math.round((xau.price * inr * spread) / OZ_TO_G)
  const gold22k = Math.round(gold24k * 0.916)
  const silver = Math.round((xag.price * inr * spread) / OZ_TO_G)
  return { gold24k, gold22k, silver, source: 'world-spot' }
}

export default async function handler(_req, res) {
  try {
    const key = process.env.GOLDAPI_KEY
    const data = key ? await fetchFromGoldApiIo(key) : await fetchFromKeylessSpot()
    res.setHeader('Cache-Control', 'public, s-maxage=43200, stale-while-revalidate=86400')
    return res.status(200).json({ ...data, updatedAt: new Date().toISOString() })
  } catch {
    res.setHeader('Cache-Control', 'public, s-maxage=1800')
    return res.status(503).json({ error: 'Rate feed unavailable' })
  }
}
