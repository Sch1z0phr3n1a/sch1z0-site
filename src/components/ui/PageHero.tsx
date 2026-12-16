import type { ReactNode } from 'react'
import SplitText from '../animations/SplitText'
import Reveal from '../animations/Reveal'
import Marker from './Marker'
import { cn } from '../../lib/utils'

type Props = {
  /** page name, shown in the marker above the headline */
  label?: string
  index?: string
  title: string[]
  accentLine?: number
  lead?: ReactNode
  children?: ReactNode
  className?: string
  aside?: ReactNode
}

/** Shared hero for inner pages: a marker, a wide headline and the lead, over the orbit scene. */
export default function PageHero({ label, index, title, accentLine, lead, children, className, aside }: Props) {
  return (
    <section className={cn('relative flex min-h-[72svh] flex-col justify-end pb-14 pt-[calc(var(--nav-h)+3rem)] md:pb-20', className)}>
      {label && (
        <div className="container-x mb-auto pb-16">
          <Marker n={index ?? '—'} note="sch1z0">{label}</Marker>
        </div>
      )}
      <div className="container-x grid w-full grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-12">
        <div className="lg:col-span-9">
          <SplitText
            as="h1"
            trigger="mount"
            delay={0.15}
            lines={title}
            className="t-display max-w-[16ch]"
            lineClassName={(i) => (i === accentLine ? 'text-accent-soft' : undefined)}
          />
          {lead && (
            <Reveal delay={0.5} y={24} className="mt-8 max-w-2xl">
              <div className="t-lead">{lead}</div>
            </Reveal>
          )}
          {children && (
            <Reveal delay={0.65} y={24} className="mt-10 flex flex-wrap items-center gap-4">
              {children}
            </Reveal>
          )}
        </div>
        {aside && <div className="lg:col-span-3 lg:self-end">{aside}</div>}
      </div>
    </section>
  )
}
