import { useEffect, useRef, useState } from 'react'
import { gsap } from '../../lib/gsap'
import { useFinePointer, useReducedMotion } from '../../hooks/useMediaQuery'

/** Desktop-only cursor: precise dot + lagging ring that grows and labels interactive targets. */
export default function CustomCursor() {
  const fine = useFinePointer()
  const reduced = useReducedMotion()
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState('')
  const [state, setState] = useState<'idle' | 'hover' | 'text' | 'hidden'>('hidden')

  useEffect(() => {
    if (!fine || reduced) return
    document.documentElement.classList.add('has-custom-cursor')
    const dx = gsap.quickTo(dot.current, 'x', { duration: 0.12, ease: 'power3.out' })
    const dy = gsap.quickTo(dot.current, 'y', { duration: 0.12, ease: 'power3.out' })
    const rx = gsap.quickTo(ring.current, 'x', { duration: 0.55, ease: 'power3.out' })
    const ry = gsap.quickTo(ring.current, 'y', { duration: 0.55, ease: 'power3.out' })
    const move = (e: PointerEvent) => {
      dx(e.clientX)
      dy(e.clientY)
      rx(e.clientX)
      ry(e.clientY)
      setState((s) => (s === 'hidden' ? 'idle' : s))
    }
    const over = (e: PointerEvent) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>('a, button, [data-cursor], input, textarea, [role="button"], summary')
      if (!t) {
        setState('idle')
        setLabel('')
        return
      }
      if (t.matches('input, textarea')) {
        setState('text')
        setLabel('')
        return
      }
      setState('hover')
      setLabel(t.dataset.cursor ?? '')
    }
    const leave = () => setState('hidden')
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerover', over)
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerover', over)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [fine, reduced])

  if (!fine || reduced) return null
  const hover = state === 'hover'
  return (
    <div className="pointer-events-none fixed inset-0 z-[200]" aria-hidden>
      <div ref={ring} className="absolute left-0 top-0">
        <div
          className={`-translate-x-1/2 -translate-y-1/2 rounded-full border transition-[width,height,background-color,border-color,opacity] duration-500 ease-[var(--ease-expo)] flex items-center justify-center ${
            state === 'hidden' ? 'opacity-0' : 'opacity-100'
          } ${
            hover
              ? label
                ? 'h-[84px] w-[84px] border-accent bg-accent'
                : 'h-14 w-14 border-accent/80 bg-accent/10'
              : state === 'text'
                ? 'h-8 w-[3px] rounded-sm border-transparent bg-accent'
                : 'h-9 w-9 border-bone/30'
          }`}
        >
          {hover && label && <span className="t-label !text-[0.62rem] text-ink">{label}</span>}
        </div>
      </div>
      <div ref={dot} className="absolute left-0 top-0">
        <div className={`h-[6px] w-[6px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent transition-opacity duration-300 ${state === 'hidden' || (hover && label) || state === 'text' ? 'opacity-0' : 'opacity-100'}`} />
      </div>
    </div>
  )
}
