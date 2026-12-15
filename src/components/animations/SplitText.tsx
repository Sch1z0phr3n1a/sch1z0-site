import { useRef, type ElementType } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import { cn } from '../../lib/utils'

type Props = {
  /** Each entry renders as its own masked line. */
  lines: string[]
  as?: ElementType
  className?: string
  lineClassName?: (i: number) => string | undefined
  /** 'mount' plays immediately (heroes), 'scroll' plays when it enters the viewport. */
  trigger?: 'mount' | 'scroll'
  delay?: number
  stagger?: number
}

/** Character-by-character masked reveal. Screen readers get the plain sentence. */
export default function SplitText({ lines, as: Tag = 'h2', className, lineClassName, trigger = 'scroll', delay = 0, stagger = 0.022 }: Props) {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      if (reduced || !ref.current) return
      const chars = ref.current.querySelectorAll('.split-char')
      gsap.set(chars, { yPercent: 115, rotate: 6, opacity: 0 })
      gsap.to(chars, {
        yPercent: 0,
        rotate: 0,
        opacity: 1,
        duration: 1.15,
        ease: 'expo.out',
        stagger,
        delay,
        scrollTrigger: trigger === 'scroll' ? { trigger: ref.current, start: 'top 88%', once: true } : undefined,
      })
    },
    { scope: ref, dependencies: [reduced, lines.join('|')] },
  )

  return (
    <Tag ref={ref} className={className} aria-label={lines.join(' ')}>
      {lines.map((line, li) => (
        <span key={li} className={cn('split-line', lineClassName?.(li))} aria-hidden>
          {line.split(' ').map((word, wi, arr) => (
            <span key={wi} className="split-word">
              {Array.from(word).map((ch, ci) => (
                <span key={ci} className="split-char">{ch}</span>
              ))}
              {wi < arr.length - 1 && <span className="split-char">&nbsp;</span>}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  )
}
