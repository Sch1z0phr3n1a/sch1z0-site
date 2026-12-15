import { Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { useLocation, useOutlet } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { LenisProvider, useLenis } from '../../hooks/useLenis'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import { ScrollTrigger } from '../../lib/gsap'
import Navbar from '../navigation/Navbar'
import Footer from './Footer'
import SceneLayer from '../three/SceneLayer'
import CustomCursor from '../animations/CustomCursor'
import Loader from '../animations/Loader'
import ClickSpark from '../reactbits/ClickSpark'
import Noise from '../reactbits/Noise'

const ease = [0.76, 0, 0.24, 1] as const

/** Freezes the outlet so the exiting page keeps rendering its own content during the transition. */
function FrozenOutlet() {
  const outlet = useOutlet()
  const [frozen] = useState(outlet)
  return frozen
}

function PageFallback() {
  return <div className="min-h-screen" />
}

function Shell() {
  const location = useLocation()
  const lenis = useLenis()
  const reduced = useReducedMotion()
  const mainRef = useRef<HTMLElement>(null)
  const firstRender = useRef(true)
  const [loading, setLoading] = useState(() => {
    if (typeof window === 'undefined') return false
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    return !sessionStorage.getItem('sch1z0:intro')
  })
  const doneLoading = useCallback(() => {
    sessionStorage.setItem('sch1z0:intro', '1')
    setLoading(false)
  }, [])

  useEffect(() => {
    if (loading) lenis?.stop()
    else lenis?.start()
  }, [loading, lenis])

  const hashRef = useRef(location.hash)
  hashRef.current = location.hash

  const onExitComplete = () => {
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
    else window.scrollTo(0, 0)
    requestAnimationFrame(() => ScrollTrigger.refresh())
    // deep links such as /challenges/cryptic#demo
    const hash = hashRef.current
    if (hash) {
      setTimeout(() => {
        const el = document.querySelector<HTMLElement>(hash)
        if (!el) return
        if (lenis) lenis.scrollTo(el, { offset: -40, duration: 1.4, force: true })
        else el.scrollIntoView({ behavior: 'smooth' })
      }, 600)
    }
  }

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    // move focus to the new page for keyboard & screen-reader users
    const t = setTimeout(() => mainRef.current?.focus({ preventScroll: true }), 700)
    return () => clearTimeout(t)
  }, [location.pathname])

  useEffect(() => {
    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)
    return () => window.removeEventListener('load', onLoad)
  }, [])

  return (
    <>
      <SceneLayer />
      <Noise fixed opacity={0.045} fps={12} zIndex={1} blendMode="overlay" />
      <Navbar />
      <AnimatePresence mode="wait" onExitComplete={onExitComplete}>
        <motion.div
          key={location.pathname}
          className="relative z-10"
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 60, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)', transitionEnd: { filter: 'none', transform: 'none' }, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: reduced ? 0 : 0.05 } }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: -30, filter: 'blur(6px)', transition: { duration: 0.5, ease } }}
        >
          <ClickSpark sparkColor={['#ff4328', '#ff6a52', '#f2f0ea']} sparkCount={9} sparkRadius={22} sparkSize={9} duration={520} className="!h-auto">
            <main id="main" ref={mainRef} tabIndex={-1} className="outline-none">
              <Suspense fallback={<PageFallback />}>
                <FrozenOutlet />
              </Suspense>
            </main>
            <Footer />
          </ClickSpark>
        </motion.div>
      </AnimatePresence>
      {/* transition curtain: a thin accent scan line sweeps the viewport on every route change */}
      {!reduced && (
        <AnimatePresence>
          <motion.div
            key={'curtain-' + location.pathname}
            aria-hidden
            className="pointer-events-none fixed inset-x-0 top-0 z-[150] h-px bg-accent shadow-[0_0_24px_4px_rgba(255,67,40,0.55)]"
            initial={{ y: '0vh', opacity: 1, scaleX: 0.15 }}
            animate={{ y: '102vh', opacity: 0, scaleX: 1 }}
            transition={{ y: { duration: 1.1, ease }, scaleX: { duration: 0.6, ease }, opacity: { duration: 1.1, ease: 'easeIn' } }}
          />
        </AnimatePresence>
      )}
      <CustomCursor />
      {loading && <Loader onDone={doneLoading} />}
    </>
  )
}

export default function RootLayout() {
  return (
    <LenisProvider>
      <Shell />
    </LenisProvider>
  )
}
