import { useRef, type ReactNode } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useMediaQuery'

/** Scrubbed vertical parallax. speed > 0 moves slower than scroll, < 0 faster. */
export default function Parallax({ children, speed = 0.2, className }: { children: ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  useGSAP(
    () => {
      if (reduced || !ref.current) return
      gsap.fromTo(
        ref.current,
        { yPercent: -speed * 50 },
        { yPercent: speed * 50, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true } },
      )
    },
    { scope: ref, dependencies: [reduced, speed] },
  )
  return <div ref={ref} className={className}>{children}</div>
}
