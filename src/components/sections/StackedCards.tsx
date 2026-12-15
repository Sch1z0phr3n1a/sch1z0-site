import { useRef, type ReactNode } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useMediaQuery'

/** Sticky cards that stack; each previous card recedes in depth as the next arrives. */
export default function StackedCards({ cards }: { cards: ReactNode[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  useGSAP(
    () => {
      if (reduced || !ref.current) return
      const items = gsap.utils.toArray<HTMLElement>('[data-stack-card]', ref.current)
      items.forEach((card, i) => {
        if (i === items.length - 1) return
        gsap.to(card.firstElementChild, {
          scale: 0.9 + i * 0.02,
          opacity: 0.35,
          filter: 'blur(2px)',
          ease: 'none',
          scrollTrigger: { trigger: items[i + 1], start: 'top bottom', end: 'top 25%', scrub: true },
        })
      })
    },
    { scope: ref, dependencies: [reduced] },
  )
  return (
    <div ref={ref} className="relative">
      {cards.map((c, i) => (
        <div key={i} data-stack-card className="sticky mb-6 md:mb-10" style={{ top: `calc(var(--nav-h) + 1.5rem + ${i * 18}px)` }}>
          <div className="origin-top will-change-transform">{c}</div>
        </div>
      ))}
    </div>
  )
}
