import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { TRACKS } from '../../data/challenges'
import Reveal from '../animations/Reveal'
import TiltCard from '../ui/TiltCard'
import ShinyText from '../reactbits/ShinyText'
import { CipherVisual, NetworkVisual } from '../cards/Visuals'

/** The two daily ecosystems, presented with exactly equal weight. */
export default function ChallengeTracks({ headingLevel = 'h3' }: { headingLevel?: 'h2' | 'h3' }) {
  const H = headingLevel
  return (
    <Reveal className="grid gap-5 md:grid-cols-2 md:gap-6">
      {(['ctf', 'cryptic'] as const).map((id) => {
        const t = TRACKS[id]
        return (
          <TiltCard key={id} max={5} className="h-full rounded-[22px]">
            <Link
              to={t.route}
              data-cursor="Enter"
              className="group relative flex h-full min-h-[560px] flex-col overflow-hidden rounded-[22px] border border-line bg-graphite/80 p-7 backdrop-blur-sm transition-colors duration-500 hover:border-accent/50 md:p-10"
            >
              <div className={`pointer-events-none absolute inset-0 ${id === 'ctf' ? 'grid-bg' : 'dot-bg'} opacity-60`} aria-hidden />
              <div className="relative flex items-center justify-between">
                <span className="t-label text-accent">{t.code}</span>
                <span className="t-label flex items-center gap-2 text-mute">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-dot" /> <ShinyText text="Daily on Discord" color="#7d7c78" shineColor="#f2f0ea" speed={3} />
                </span>
              </div>
              <div className="relative mx-auto my-6 h-56 w-full max-w-sm transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-[1.04] md:h-64" aria-hidden>
                {id === 'ctf' ? <NetworkVisual /> : <CipherVisual />}
              </div>
              <div className="relative mt-auto">
                <H className="t-h1 uppercase">{t.name}</H>
                <p className="t-body mt-4 max-w-md">{t.summary}</p>
                <div className="mt-8 flex items-center justify-between border-t border-line pt-6">
                  <span className="font-display text-bone">{t.headline}</span>
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-line-strong transition-all duration-500 ease-[var(--ease-expo)] group-hover:border-accent group-hover:bg-accent group-hover:text-ink">
                    <ArrowRight className="h-5 w-5 transition-transform duration-500 group-hover:-rotate-45" />
                  </span>
                </div>
              </div>
            </Link>
          </TiltCard>
        )
      })}
    </Reveal>
  )
}
