import type { ElementType } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { cn } from '../../lib/utils'

type Props = {
  /** Each entry renders as its own line. */
  lines: string[]
  as?: ElementType
  className?: string
  lineClassName?: (i: number) => string | undefined
  /** 'mount' plays immediately (heroes), 'scroll' plays when it enters the viewport. */
  trigger?: 'mount' | 'scroll'
  delay?: number
  /** kept for call sites */
  stagger?: number
}

/** A multi-line heading. The whole block fades in once; letters do not move on their own. Trailing periods are dropped: headings end bare. */
export default function SplitText({ lines, as: Tag = 'h2', className, lineClassName, trigger = 'scroll', delay = 0 }: Props) {
  const reduced = useReducedMotion()
  const motionProps = reduced
    ? {}
    : trigger === 'mount'
      ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] as const } }
      : { initial: { opacity: 0 }, whileInView: { opacity: 1 }, viewport: { once: true, amount: 0.4 }, transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] as const } }
  return (
    <Tag className={className}>
      <motion.span className="block" {...motionProps}>
        {lines.map((line, i) => (
          <span key={i} className={cn('block', lineClassName?.(i))}>
            {line.replace(/\.$/, '')}
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}
