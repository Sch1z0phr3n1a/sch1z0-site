import { useRef, type ElementType, type ReactNode } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useMediaQuery'

type Props = {
  children: ReactNode
  as?: ElementType
  className?: string
  /** Animate these descendants (default: direct children). */
  selector?: string
  y?: number
  stagger?: number
  delay?: number
  start?: string
  id?: string
}

/** Scroll-triggered staggered reveal for any group of elements. */
export default function Reveal({ children, as: Tag = 'div', className, selector, y = 42, stagger = 0.08, delay = 0, start = 'top 85%', id }: Props) {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  useGSAP(
    () => {
      if (reduced || !ref.current) return
      const targets = selector ? ref.current.querySelectorAll(selector) : ref.current.children
      if (!targets.length) return
      gsap.from(targets, {
        y,
        opacity: 0,
        duration: 1.2,
        ease: 'expo.out',
        stagger,
        delay,
        scrollTrigger: { trigger: ref.current, start, once: true },
      })
    },
    { scope: ref, dependencies: [reduced] },
  )
  return (
    <Tag ref={ref} className={className} id={id}>
      {children}
    </Tag>
  )
}
