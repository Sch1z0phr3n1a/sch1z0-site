import type { ReactNode } from 'react'
import SplitText from '../animations/SplitText'
import Reveal from '../animations/Reveal'
import SectionLabel from './SectionLabel'
import { cn } from '../../lib/utils'

type Props = {
  label: string
  index?: string
  title: string[]
  accentLine?: number
  lead?: ReactNode
  children?: ReactNode
  className?: string
  aside?: ReactNode
}

/** Shared hero for inner pages: masked headline over the live filament scene. */
export default function PageHero({ label, index, title, accentLine, lead, children, className, aside }: Props) {
  return (
    <section className={cn('relative flex min-h-[88svh] items-end pb-16 pt-[calc(var(--nav-h)+4rem)] md:pb-24', className)}>
      <div className="container-x grid w-full gap-10 lg:grid-cols-12">
        <div className="lg:col-span-9">
          <Reveal y={16}>
            <SectionLabel index={index}>{label}</SectionLabel>
          </Reveal>
          <SplitText
            as="h1"
            trigger="mount"
            delay={0.15}
            lines={title}
            className="t-display mt-8 max-w-[14ch] uppercase"
            lineClassName={(i) => (i === accentLine ? 'text-accent' : undefined)}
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
