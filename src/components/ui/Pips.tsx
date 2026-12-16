import { cn } from '../../lib/utils'

/** Difficulty, as five short bars. */
export default function Pips({ n, className }: { n: number; className?: string }) {
  return (
    <span className={cn('flex gap-1', className)} aria-label={`Difficulty ${n} of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={cn('h-1.5 w-3', i < n ? 'bg-accent' : 'bg-bone/15')} />
      ))}
    </span>
  )
}
