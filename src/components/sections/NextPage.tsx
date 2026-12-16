import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

/** Quiet editorial page ending: points to the next part of the site instead of repeating a CTA. */
export default function NextPage({ to, label }: { to: string; label: string; index?: string }) {
  return (
    <section className="relative border-t border-line">
      <Link to={to} className="group container-x flex items-end justify-between gap-6 py-20 md:py-28">
        <span className="t-display text-bone/80 transition-colors duration-300 group-hover:text-bone">
          <span className="sr-only">Next page: </span>
          {label}
        </span>
        <ArrowRight className="mb-3 h-10 w-10 shrink-0 text-mute transition-colors duration-300 group-hover:text-accent-soft md:h-16 md:w-16" strokeWidth={1.25} aria-hidden />
      </Link>
    </section>
  )
}
