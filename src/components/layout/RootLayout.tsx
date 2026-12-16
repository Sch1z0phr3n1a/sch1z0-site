import { Suspense, useEffect, useRef, useState } from 'react'
import { useLocation, useOutlet } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { LenisProvider, useLenis } from '../../hooks/useLenis'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import { ScrollTrigger } from '../../lib/gsap'
import Navbar from '../navigation/Navbar'
import Footer from './Footer'
import SceneLayer from '../three/SceneLayer'
import { Toaster } from 'sonner'
import CommandPalette from '../navigation/CommandPalette'

const ease = [0.76, 0, 0.24, 1] as const

/** Freezes the outlet so the exiting page keeps rendering its own content during the transition. */
function FrozenOutlet() {
  const outlet = useOutlet()
  const [frozen] = useState(outlet)
  return frozen
}

/** The 12-column grid the layout sits on, drawn as faint rules behind the content. */
function GridLines() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[1]">
      <div className="container-x grid h-full grid-cols-4 md:grid-cols-12">
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} className={`border-l border-bone/[0.045] ${i >= 4 ? 'hidden md:block' : ''} ${i === 3 ? 'border-r md:border-r-0' : ''} ${i === 11 ? 'md:border-r' : ''}`} />
        ))}
      </div>
    </div>
  )
}

function PageFallback() {
  return <div className="min-h-dvh" />
}

function Shell() {
  const location = useLocation()
  const lenis = useLenis()
  const reduced = useReducedMotion()
  const mainRef = useRef<HTMLElement>(null)
  const firstRender = useRef(true)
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
      <GridLines />
      <Navbar />
      <CommandPalette />
      <Toaster
        position="bottom-left"
        theme="dark"
        toastOptions={{
          unstyled: true,
          classNames: {
            toast: 'flex w-[340px] items-start gap-3 border border-line-strong bg-graphite p-4 text-bone font-sans',
            title: 'text-[0.95rem] font-medium',
            description: 'mt-1 text-[0.86rem] text-mist',
            icon: 'mt-0.5 text-accent-soft',
          },
        }}
      />
      <AnimatePresence mode="wait" onExitComplete={onExitComplete}>
        <motion.div
          key={location.pathname}
          className="relative z-10"
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0, transitionEnd: { transform: 'none' }, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }}
          exit={{ opacity: 0, transition: { duration: 0.3, ease } }}
        >
          <main id="main" ref={mainRef} tabIndex={-1} className="outline-none">
            <Suspense fallback={<PageFallback />}>
              <FrozenOutlet />
            </Suspense>
          </main>
          <Footer />
        </motion.div>
      </AnimatePresence>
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
