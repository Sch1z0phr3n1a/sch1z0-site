import { useRef } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import { cn } from '../../lib/utils'

/** Paragraph whose words light up as you scroll through it. */
export default function ScrubText({ text, className, highlight = [] }: { text: string; className?: string; highlight?: string[] }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduced = useReducedMotion()
  useGSAP(
    () => {
      if (reduced || !ref.current) return
      gsap.fromTo(
        ref.current.querySelectorAll('[data-w]'),
        { opacity: 0.14 },
        { opacity: 1, stagger: 0.05, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 80%', end: 'bottom 45%', scrub: 0.6 } },
      )
    },
    { scope: ref, dependencies: [reduced] },
  )
  return (
    <p ref={ref} className={className}>
      {text.split(' ').map((w, i) => {
        const clean = w.replace(/[^\w-]/g, '').toLowerCase()
        return (
          <span key={i} data-w className={cn(highlight.includes(clean) && 'text-accent')}>
            {w}{' '}
          </span>
        )
      })}
    </p>
  )
}
