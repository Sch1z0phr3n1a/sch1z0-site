import { useRef, useState } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { SITE } from '../../data/site'

/** Cinematic intro. Plays once per browser session; skipped with reduced motion. */
export default function Loader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const [count, setCount] = useState(0)

  useGSAP(
    () => {
      const counter = { v: 0 }
      const fontsReady = document.fonts?.ready ?? Promise.resolve()
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.from('.ld-logo', { clipPath: 'inset(0 100% 0 0)', duration: 1.4, ease: 'expo.inOut' })
        .from('.ld-meta', { y: 14, opacity: 0, stagger: 0.08, duration: 0.8 }, '-=0.9')
        .to(counter, { v: 72, duration: 1.1, ease: 'power2.inOut', onUpdate: () => setCount(Math.round(counter.v)) }, 0.2)

      let finished = false
      const finish = () => {
        if (finished) return
        finished = true
        gsap
          .timeline({ onComplete: onDone })
          .to(counter, { v: 100, duration: 0.5, ease: 'power2.out', onUpdate: () => setCount(Math.round(counter.v)) })
          .to('.ld-inner', { y: -30, opacity: 0, duration: 0.6, ease: 'power3.in' }, '+=0.15')
          .to(root.current, { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.inOut' }, '-=0.2')
      }
      Promise.all([fontsReady, new Promise((r) => setTimeout(r, 1500))]).then(finish)
      const safety = setTimeout(finish, 4000)
      return () => clearTimeout(safety)
    },
    { scope: root },
  )

  return (
    <div ref={root} className="fixed inset-0 z-[300] flex items-center justify-center bg-ink" style={{ clipPath: 'inset(0 0 0% 0)' }} role="status" aria-label="Loading Sch1z0">
      <div className="ld-inner flex w-[min(78vw,520px)] flex-col items-center gap-8">
        <img src={SITE.logo.dark} width={SITE.logo.width} height={SITE.logo.height} alt="" className="ld-logo w-[min(64vw,340px)]" />
        <div className="w-full">
          <div className="flex items-baseline justify-between font-mono text-[0.7rem] tracking-[0.18em] text-mute uppercase">
            <span className="ld-meta">Initialising HQ</span>
            <span className="ld-meta tabular-nums text-bone">{String(count).padStart(3, '0')}</span>
          </div>
          <div className="mt-3 h-px w-full bg-line">
            <div className="ld-bar h-px origin-left bg-accent" style={{ transform: `scaleX(${count / 100})` }} />
          </div>
          <div className="ld-meta mt-3 font-mono text-[0.65rem] tracking-[0.18em] text-dim uppercase">Think different // break patterns</div>
        </div>
      </div>
    </div>
  )
}
