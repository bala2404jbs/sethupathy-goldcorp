import { Suspense, lazy, useCallback, useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Nav from './components/Nav'
import Footer from './components/Footer'
import { Curtain, MobileBar, Preloader, ScrollProgress, ScrollToTop, WhatsAppFab } from './components/Chrome'
import BookingModal from './components/BookingModal'
import RouteMeta from './components/RouteMeta'
import { ease } from './components/motion'
import useLenis from './hooks/useLenis'
import Home from './pages/Home'

const About = lazy(() => import('./pages/About'))
const Gold = lazy(() => import('./pages/Exchange').then((m) => ({ default: m.Gold })))
const Silver = lazy(() => import('./pages/Exchange').then((m) => ({ default: m.Silver })))
const Diamond = lazy(() => import('./pages/Exchange').then((m) => ({ default: m.Diamond })))
const Emi = lazy(() => import('./pages/Emi'))
const Release = lazy(() => import('./pages/Release'))
const Division = lazy(() => import('./pages/Division'))
const ServicePage = lazy(() => import('./pages/ServicePage'))
const Faq = lazy(() => import('./pages/Faq'))
const Contact = lazy(() => import('./pages/Contact'))
const Privacy = lazy(() => import('./pages/Privacy'))
const NotFound = lazy(() => import('./pages/NotFound'))

function Page({ children }) {
  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { duration: 0.5, ease } }} exit={{ opacity: 1 }}>
      <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>{children}</Suspense>
      <Curtain />
    </motion.main>
  )
}

/** Runs after the old page has exited: jump to the top, or to the #hash target. */
function scrollAfterExit() {
  const { hash } = window.location
  const el = hash && document.querySelector(hash)
  const lenis = window.__lenis
  if (el) {
    setTimeout(() => (lenis ? lenis.scrollTo(el, { offset: -100 }) : el.scrollIntoView()), 450)
  }
  if (lenis) lenis.scrollTo(0, { immediate: true })
  else window.scrollTo(0, 0)
}

export default function App() {
  useLenis()
  const location = useLocation()
  const [loading, setLoading] = useState(() => {
    try { return !sessionStorage.getItem('sg_intro_seen') } catch { return true }
  })
  const done = useCallback(() => {
    try { sessionStorage.setItem('sg_intro_seen', '1') } catch { /* ignore */ }
    setLoading(false)
  }, [])

  return (
    <>
      <RouteMeta />
      <AnimatePresence>{loading && <Preloader onDone={done} />}</AnimatePresence>
      <ScrollProgress />
      <Nav />
      <AnimatePresence mode="wait" onExitComplete={scrollAfterExit}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Page><Home /></Page>} />
          <Route path="/about" element={<Page><About /></Page>} />
          <Route path="/gold" element={<Page><Gold /></Page>} />
          <Route path="/silver" element={<Page><Silver /></Page>} />
          <Route path="/diamond" element={<Page><Diamond /></Page>} />
          <Route path="/emi-buyback" element={<Page><Emi /></Page>} />
          <Route path="/sethupathy-gold" element={<Page><Division id="gold" /></Page>} />
          <Route path="/sethupathy-finance" element={<Page><Division id="finance" /></Page>} />
          <Route path="/sethupathy-jewellers" element={<Page><Division id="jewellers" /></Page>} />
          <Route path="/gold-loan" element={<Page><ServicePage slug="loan" /></Page>} />
          <Route path="/gold-loan-takeover" element={<Page><Release /></Page>} />
          <Route path="/gold-release" element={<Navigate to="/gold-loan-takeover" replace />} />
          <Route path="/jewellery" element={<Page><ServicePage slug="jewellery" /></Page>} />
          <Route path="/jewellery-chits" element={<Page><ServicePage slug="chits" /></Page>} />
          <Route path="/digi-gold" element={<Page><ServicePage slug="digigold" /></Page>} />
          <Route path="/faq" element={<Page><Faq /></Page>} />
          <Route path="/contact" element={<Page><Contact /></Page>} />
          <Route path="/privacy" element={<Page><Privacy /></Page>} />
          <Route path="*" element={<Page><NotFound /></Page>} />
        </Routes>
      </AnimatePresence>
      <Footer />
      <ScrollToTop />
      <WhatsAppFab />
      <MobileBar />
      <BookingModal />
    </>
  )
}
