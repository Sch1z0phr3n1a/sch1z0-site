import { ArrowUpRight } from 'lucide-react'
import { CONTACT, MAILTO, SOCIALS } from '../../data/site'
import { cn } from '../../lib/utils'

/** Plain typographic contact row: Instagram + business email (+ optional Discord). */
export default function ContactLine({ discord = false, className }: { discord?: boolean; className?: string }) {
  const items = [
    ...(discord ? [{ k: 'Community', v: 'Discord', href: SOCIALS.discord.href, ext: true }] : []),
    { k: 'Instagram', v: SOCIALS.instagram.handle, href: SOCIALS.instagram.href, ext: true },
    { k: CONTACT.label, v: CONTACT.email, href: MAILTO, ext: false },
  ]
  return (
    <ul className={cn('grid border-t border-line', items.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2', className)}>
      {items.map((it, i) => (
        <li key={it.k} className={cn('border-b border-line md:border-b-0', i > 0 && 'md:border-l')}>
          <a
            href={it.href}
            {...(it.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="group flex items-end justify-between gap-4 px-0 py-7 md:px-8 md:first:pl-0"
          >
            <span>
              <span className="t-label block text-mute">{it.k}</span>
              <span className="mt-2 block break-all font-display text-[clamp(1.1rem,1.8vw,1.6rem)] tracking-[-0.02em] text-mist transition-colors duration-300 group-hover:text-bone">{it.v}</span>
            </span>
            <ArrowUpRight className="h-5 w-5 shrink-0 text-mute transition-[color,background-color,border-color,transform,opacity] duration-500 group-hover:text-accent-soft" />
          </a>
        </li>
      ))}
    </ul>
  )
}
