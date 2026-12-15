import { cn } from '../../lib/utils'

export default function SectionLabel({ index, children, className }: { index?: string; children: string; className?: string }) {
  return (
    <div className={cn('t-label flex items-center gap-3 text-mute', className)}>
      {index && <span className="text-accent">{index}</span>}
      <span className="h-px w-8 bg-line-strong" aria-hidden />
      <span>{children}</span>
    </div>
  )
}
