import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

/** Quiet editorial page ending: points to the next part of the site instead of repeating a CTA. */
export default function NextPage({ to, label, index }: { to: string; label: string; index?: string }) {
  return (
    <section className="relative border-t border-line">
      <Link to={to} className="group container-x flex items-end justify-between gap-6 py-20 md:py-28" data-cursor="Next">
        <div>
          <div className="t-label flex items-center gap-3 text-dim">
            {index && <span className="text-accent">{index}</span>}
            <span className="h-px w-8 bg-line-strong" />
            Next
          </div>
          <div className="t-display mt-6 uppercase text-bone/80 transition-colors duration-500 group-hover:text-bone">
            {label}
            <span className="text-accent">.</span>
          </div>
        </div>
        <ArrowRight className="mb-3 h-10 w-10 shrink-0 text-mute transition-all duration-700 ease-[var(--ease-expo)] group-hover:translate-x-3 group-hover:text-accent md:h-16 md:w-16" strokeWidth={1.25} />
      </Link>
    </section>
  )
}
