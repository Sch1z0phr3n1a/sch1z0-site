import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Terminal, Vault } from '@lucasmarkes/hairline/react'
import { TRACKS } from '../../data/challenges'
import Reveal from '../animations/Reveal'

/** The two daily ecosystems as one split spread, with exactly equal weight. */
export default function ChallengeTracks({ headingLevel = 'h3' }: { headingLevel?: 'h2' | 'h3' }) {
  const H = headingLevel
  return (
    <Reveal className="grid border-y border-line md:grid-cols-2">
      {(['ctf', 'cryptic'] as const).map((id, i) => {
        const t = TRACKS[id]
        const Figure = id === 'ctf' ? Terminal : Vault
        return (
          <div key={id} className={i === 0 ? 'py-10 md:pr-10 lg:pr-14' : 'border-t border-line py-10 md:border-l md:border-t-0 md:pl-10 lg:pl-14'}>
            <div className="flex items-baseline justify-between">
              <span className="t-mono text-accent-soft">{t.code}</span>
              <span className="t-label text-mute">Daily on Discord</span>
            </div>
            <Figure
              className="mx-auto my-8 w-full max-w-md"
              label={id === 'ctf' ? 'A terminal window; move the pointer to scroll back through its history' : 'A vault door; the pointer turns the dial until the bolts draw back'}
            />
            <H className="t-h1">{t.name}</H>
            <p className="t-body mt-4 max-w-md">{t.summary}</p>
            <Link to={t.route} className="group mt-8 flex items-center justify-between gap-6 border-t border-line pt-6">
              <span className="font-display text-bone underline decoration-line-strong underline-offset-[6px] transition-colors duration-300 group-hover:decoration-accent">{t.headline}</span>
              <ArrowRight className="h-5 w-5 shrink-0 text-mute transition-colors duration-300 group-hover:text-accent-soft" strokeWidth={1.75} aria-hidden />
            </Link>
          </div>
        )
      })}
    </Reveal>
  )
}
