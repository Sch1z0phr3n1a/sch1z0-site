import { Link } from 'react-router-dom'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import Magnetic from '../animations/Magnetic'
import { useLenis } from '../../hooks/useLenis'
import { cn, isExternal } from '../../lib/utils'

type Props = {
  href: string
  children: ReactNode
  variant?: 'primary' | 'ghost' | 'text'
  size?: 'md' | 'lg'
  icon?: ReactNode
  className?: string
  magnetic?: boolean
  cursor?: string
  onClick?: () => void
}

/** CTA button. External links open in a new tab; internal links use the router. */
export default function Button({ href, children, variant = 'primary', size = 'md', icon, className, magnetic = true, cursor, onClick }: Props) {
  const lenis = useLenis()
  const external = isExternal(href)
  const anchor = href.startsWith('#')
  const Arrow = external ? ArrowUpRight : ArrowRight
  const cls = cn(
    'group relative inline-flex items-center gap-3 overflow-hidden rounded-full font-display font-medium tracking-[-0.01em] transition-colors duration-500 ease-[var(--ease-expo)] isolate',
    size === 'lg' ? 'h-14 px-7 text-[1.02rem] md:h-16 md:px-9 md:text-[1.08rem]' : 'h-12 px-6 text-[0.95rem]',
    variant === 'primary' && 'bg-accent text-ink hover:text-ink',
    variant === 'ghost' && 'border border-line-strong text-bone hover:border-bone/60',
    variant === 'text' && '!h-auto !px-0 text-bone hover:text-accent rounded-none',
    className,
  )
  const inner = (
    <>
      {variant !== 'text' && (
        <span
          aria-hidden
          className={cn(
            'absolute inset-0 -z-10 translate-y-[101%] rounded-full transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-y-0',
            variant === 'primary' ? 'bg-bone' : 'bg-bone/[0.07]',
          )}
        />
      )}
      {icon}
      <span>{children}</span>
      <span className="relative inline-flex h-4 w-4 overflow-hidden" aria-hidden>
        <Arrow className="absolute h-4 w-4 transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-4 group-hover:-translate-y-4" strokeWidth={2} />
        <Arrow className="absolute h-4 w-4 -translate-x-4 translate-y-4 transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-0 group-hover:translate-y-0" strokeWidth={2} />
      </span>
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </>
  )
  const el = anchor ? (
    <a
      href={href}
      className={cls}
      data-cursor={cursor}
      onClick={(e) => {
        const target = document.querySelector<HTMLElement>(href)
        if (!target) return
        e.preventDefault()
        if (lenis) lenis.scrollTo(target, { offset: -40, duration: 1.4 })
        else target.scrollIntoView({ behavior: 'smooth' })
        onClick?.()
      }}
    >
      {inner}
    </a>
  ) : external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls} data-cursor={cursor} onClick={onClick}>
      {inner}
    </a>
  ) : (
    <Link to={href} className={cls} data-cursor={cursor} onClick={onClick}>
      {inner}
    </Link>
  )
  return magnetic && variant !== 'text' ? <Magnetic strength={0.25}>{el}</Magnetic> : el
}
