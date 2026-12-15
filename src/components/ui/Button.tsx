import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { useLenis } from '../../hooks/useLenis'
import { cn, isExternal } from '../../lib/utils'

type Props = {
  href: string
  children: ReactNode
  variant?: 'primary' | 'ghost' | 'text'
  size?: 'md' | 'lg'
  icon?: ReactNode
  className?: string
  /** kept for call sites; the button no longer follows the pointer */
  magnetic?: boolean
  cursor?: string
  onClick?: () => void
}

/**
 * CTA button. A hover is a colour step, a press sinks a pixel, focus draws the bone ring.
 * External links open in a new tab and carry the up-right arrow; internal links carry none.
 */
export default function Button({ href, children, variant = 'primary', size = 'md', icon, className, onClick }: Props) {
  const lenis = useLenis()
  const external = isExternal(href)
  const anchor = href.startsWith('#')
  const cls = cn(
    'inline-flex items-center gap-2.5 whitespace-nowrap rounded-[10px] font-display font-medium transition-[color,background-color,border-color,transform] duration-200 ease-[var(--ease-expo)] active:translate-y-px',
    size === 'lg' ? 'h-[52px] px-6 text-[1.02rem]' : 'h-11 px-5 text-[0.95rem]',
    variant === 'primary' && 'bg-bone text-accent-ink hover:bg-mist',
    variant === 'ghost' && 'border border-line-strong text-bone hover:border-mist hover:bg-bone/[0.04]',
    variant === 'text' && '!h-auto !px-0 rounded-none text-bone underline decoration-line-strong underline-offset-[6px] hover:decoration-accent',
    className,
  )
  const inner = (
    <>
      {icon}
      <span>{children}</span>
      {external && (
        <>
          <ArrowUpRight className="h-4 w-4 shrink-0 opacity-60" strokeWidth={1.75} aria-hidden />
          <span className="sr-only">(opens in a new tab)</span>
        </>
      )}
    </>
  )
  if (anchor) {
    return (
      <a
        href={href}
        className={cls}
        onClick={(e) => {
          const target = document.querySelector<HTMLElement>(href)
          if (!target) return
          e.preventDefault()
          if (lenis) lenis.scrollTo(target, { offset: -40, duration: 1.2 })
          else target.scrollIntoView({ behavior: 'smooth' })
          onClick?.()
        }}
      >
        {inner}
      </a>
    )
  }
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} onClick={onClick}>
        {inner}
      </a>
    )
  }
  return (
    <Link to={href} className={cls} onClick={onClick}>
      {inner}
    </Link>
  )
}
