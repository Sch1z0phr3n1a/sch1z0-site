import type { ElementType } from 'react'
import RBSplitText from '../reactbits/SplitText'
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
  /** seconds between characters */
  stagger?: number
}

/**
 * Masked character reveal powered by React Bits <SplitText> (GSAP SplitText under the hood).
 * Keeps the site's multi-line API: each line gets its own colour/alignment and a cascading start.
 */
export default function SplitText({ lines, as: Tag = 'h2', className, lineClassName, trigger = 'scroll', delay = 0, stagger = 0.022 }: Props) {
  return (
    <Tag className={className} aria-label={lines.join(' ')}>
      {lines.map((line, i) => (
        <span key={i} className={cn('block', lineClassName?.(i))} aria-hidden>
          <RBSplitText
            text={line}
            tag="span"
            textAlign="inherit"
            className="!block"
            splitType="chars"
            mask
            delay={stagger * 1000}
            duration={1.15}
            ease="expo.out"
            from={{ yPercent: 115, rotate: 6, opacity: 0 }}
            to={{ yPercent: 0, rotate: 0, opacity: 1, delay: delay + i * 0.12 }}
            trigger={trigger === 'mount' ? 'load' : 'view'}
            threshold={0.12}
            rootMargin="0px"
          />
        </span>
      ))}
    </Tag>
  )
}
