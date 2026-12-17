import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const META = {
  '/': {
    title: 'Sethupathy Goldcorp · Best Gold Buyer in Coimbatore',
    desc: 'Sethupathy Goldcorp buys gold, silver and diamonds in Coimbatore at transparent, XRF-tested prices with instant payment. Gold release, loan takeover and EMI buyback.',
  },
  '/about': {
    title: 'About Us · Sethupathy Goldcorp Coimbatore',
    desc: 'Learn about Sethupathy Goldcorp in Gandhipuram, Coimbatore: Sethupathy Gold, Sethupathy Finance, and Sethupathy Jewellers.',
  },
  '/gold': {
    title: 'Sell Gold in Coimbatore · Sethupathy Gold',
    desc: 'Instant cash for gold jewellery, coins, and bullion in Coimbatore. Tested by XRF spectrometer and weighed on Mettler Toledo scales.',
  },
  '/silver': {
    title: 'Sell Silver in Coimbatore · Sethupathy Gold',
    desc: 'Sell silver articles, bars and coins at transparent market prices with instant payout in Gandhipuram, Coimbatore.',
  },
  '/diamond': {
    title: 'Diamond Buyer in Coimbatore · Sethupathy Gold',
    desc: 'Sell diamond jewellery, loose stones and solitaires in Coimbatore with transparent 4C evaluation.',
  },
  '/emi-buyback': {
    title: 'Gold Buy Back (EMI) · Sethupathy Gold',
    desc: 'Sell your gold today and buy your jewellery back in 3 or 6 monthly instalments with Sethupathy Goldcorp.',
  },
  '/sethupathy-gold': {
    title: 'Sethupathy Gold · Gold, Silver & Diamond Buying',
    desc: 'Buying and selling second-hand gold, EMI buyback, silver buying and diamond buying in Coimbatore.',
  },
  '/sethupathy-finance': {
    title: 'Sethupathy Finance · Gold Loans & Loan Takeovers',
    desc: 'Transparent gold loans and pledged gold release across Coimbatore, Tirupur, Pollachi and Mettupalayam.',
  },
  '/sethupathy-jewellers': {
    title: 'Sethupathy Jewellers · Hallmarked Gold Showroom',
    desc: 'Hallmarked gold jewellery showroom, monthly jewellery chits and Digi Gold 24K 999 accumulation in Coimbatore.',
  },
  '/gold-loan': {
    title: 'Gold Loan in Coimbatore · Sethupathy Finance',
    desc: 'Gold loans against jewellery with transparent XRF-tested valuation and quick IMPS, NEFT, or RTGS disbursal.',
  },
  '/gold-loan-takeover': {
    title: 'Gold Loan Takeover & Release · Sethupathy Finance',
    desc: 'Release pledged gold from banks, NBFCs and pawn brokers across Coimbatore, Tirupur, Pollachi and Mettupalayam.',
  },
  '/jewellery': {
    title: 'Gold Jewellery Showroom · Sethupathy Jewellers',
    desc: 'Shop hallmarked gold jewellery and 24K 999 gold coins at Sethupathy Jewellers, Gandhipuram, Coimbatore.',
  },
  '/jewellery-chits': {
    title: 'Monthly Jewellery Chits · Sethupathy Jewellers',
    desc: 'Save a fixed amount every month towards hallmarked gold jewellery at Sethupathy Jewellers, Coimbatore.',
  },
  '/digi-gold': {
    title: 'Digi Gold 24K 999 Scheme · Sethupathy Jewellers',
    desc: 'Accumulate physical 24K 999 gold from 1 gram with zero wastage or making charges at Sethupathy Jewellers.',
  },
  '/faq': {
    title: 'Frequently Asked Questions · Sethupathy Goldcorp',
    desc: 'Answers on selling gold, XRF purity testing, KYC documents, gold loan release, EMI buyback and Digi Gold.',
  },
  '/contact': {
    title: 'Contact Us · Sethupathy Goldcorp Gandhipuram, Coimbatore',
    desc: 'Visit No. 242 Sowma Complex, Cross Cut Road, Gandhipuram, Coimbatore 641012, call +91 96005 29999 or message on WhatsApp.',
  },
  '/privacy': {
    title: 'Privacy Policy · Sethupathy Goldcorp',
    desc: 'Privacy policy and data protection practices for Sethupathy Goldcorp.',
  },
}

function setMeta(selector, attr, val) {
  const el = document.querySelector(selector)
  if (el) el.setAttribute(attr, val)
}

/** Keeps document title, description, OG tags and canonical URL synchronized with the active route. */
export default function RouteMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    const entry = META[pathname] || {
      title: 'Sethupathy Goldcorp · Gold, Finance & Jewellers',
      desc: META['/'].desc,
    }
    document.title = entry.title
    setMeta('meta[name="description"]', 'content', entry.desc)
    setMeta('meta[property="og:title"]', 'content', entry.title)
    setMeta('meta[property="og:description"]', 'content', entry.desc)
    setMeta('link[rel="canonical"]', 'href', window.location.origin + pathname)
  }, [pathname])

  return null
}
