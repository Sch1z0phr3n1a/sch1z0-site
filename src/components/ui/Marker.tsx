import { cn } from '../../lib/utils'

/** Section marker: an index number and a name over a rule, plus an optional note at the right. */
export default function Marker({ n, children, note, className }: { n: string; children: string; note?: string; className?: string }) {
  return (
    <div className={cn('marker', className)}>
      <span className="t-mono text-accent-soft">{n}</span>
      <span className="t-label text-bone">{children}</span>
      {note && <span className="t-mono ml-auto hidden text-mute sm:inline">{note}</span>}
    </div>
  )
}
