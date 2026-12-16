import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import PageHero from '../../components/ui/PageHero'
import Marker from '../../components/ui/Marker'
import { CRITERIA, ENTRIES, LEGENDS, type Feat } from '../../data/hallOfFame'
import { LEVELS } from '../../data/archive'
import { cn } from '../../lib/utils'

/** A stable short hash, so every log line gets its own commit-style id. */
const hash = (s: string) => {
  let h = 0x811c9dc5
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 0x01000193)
  return (h >>> 0).toString(16).padStart(8, '0').slice(0, 7)
}
const NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI']
const FEATS: (Feat | 'All')[] = ['All', 'First blood', 'Streak', 'Writeup', 'Lore', 'Legend']

function Plaque({ l, i }: { l: (typeof LEGENDS)[number]; i: number }) {
  return (
    <article id={l.handle} className="relative flex scroll-mt-[calc(var(--nav-h)+2rem)] flex-col border border-line-strong bg-graphite/70 p-6 md:p-8">
      <span aria-hidden className="pointer-events-none absolute inset-2 border border-line" />
      <div className="relative flex items-start justify-between">
        <span className="font-mono text-[0.75rem] text-mute">Inducted · No. {NUMERALS[i]}</span>
        <img src="/brand/sch1z0-mark.svg" alt="" className="h-9 w-9 opacity-90" />
      </div>
      <h3 className="relative mt-14 break-all font-display text-[clamp(2rem,4vw,3rem)] font-[540] leading-none [font-stretch:125%]">@{l.handle}</h3>
      <p className="relative mt-3 text-accent-soft">{l.title}</p>
      <p className="t-body relative mt-6">{l.citation}</p>
      <dl className="relative mt-auto grid grid-cols-3 gap-4 border-t border-line pt-5 font-mono text-[0.72rem]">
        {l.stats.map((s) => (
          <div key={s.k}>
            <dt className="text-mute">{s.k}</dt>
            <dd className="mt-1 text-lg text-bone">{s.v}</dd>
          </div>
        ))}
      </dl>
    </article>
  )
}

/** First bloods per handle, counted straight from the level archive. */
function FirstBloods() {
  const rows = useMemo(() => {
    const m = new Map<string, string[]>()
    for (const l of LEVELS) if (l.firstBlood) m.set(l.firstBlood, [...(m.get(l.firstBlood) ?? []), l.id])
    return [...m].sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]))
  }, [])
  const max = rows[0]?.[1].length ?? 1
  return (
    <ol className="border-t border-line-strong">
      {rows.map(([handle, ids], i) => (
        <li key={handle} className="grid grid-cols-[2rem_1fr_auto] items-center gap-4 border-b border-line py-4 md:grid-cols-[3rem_12rem_1fr_auto]">
          <span className="font-mono text-[0.78rem] text-mute">{String(i + 1).padStart(2, '0')}</span>
          <span className="truncate text-bone">@{handle}</span>
          <span className="col-span-3 col-start-1 row-start-2 flex h-2 items-center md:col-span-1 md:col-start-3 md:row-start-1">
            <span className={cn('h-full', i === 0 ? 'bg-accent' : 'bg-bone/30')} style={{ width: `${(ids.length / max) * 100}%` }} />
          </span>
          <span className="font-mono text-[0.78rem] text-mist" title={ids.join(', ')}>{ids.length}</span>
        </li>
      ))}
    </ol>
  )
}

export default function HallOfFame() {
  const [feat, setFeat] = useState<Feat | 'All'>('All')
  const { hash: anchor } = useLocation()
  const shown = ENTRIES.filter((e) => feat === 'All' || e.feat === feat)
  const titles = useMemo(() => new Map(LEVELS.map((l) => [l.id, l.title])), [])

  useEffect(() => {
    if (!anchor) return
    const t = setTimeout(() => document.getElementById(decodeURIComponent(anchor.slice(1)))?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 300)
    return () => clearTimeout(t)
  }, [anchor])

  return (
    <>
      <title>Hall of fame | Sch1z0</title>
      <meta name="description" content="The Sch1z0 hall of fame: legends, first bloods, streaks and pinned writeups from the server." />
      <PageHero
        index="02.4"
        label="Hall of fame"
        title={['Names the server', 'remembers']}
        accentLine={1}
        lead="Mirrored from #hall-of-fame on the Discord. First bloods, long streaks, writeups worth pinning, and the few people who have been inducted for good."
      />
      <div className="relative bg-gradient-to-b from-transparent via-ink/85 to-ink">
        <section className="section-y container-x pt-0">
          <Marker n="01" note="sample entries">Legends</Marker>
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {LEGENDS.map((l, i) => (
              <Plaque key={l.handle} l={l} i={i} />
            ))}
          </div>
        </section>

        <section className="section-y container-x pt-0">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Marker n="02" note="from the archive">First bloods</Marker>
              <p className="t-body mt-6 max-w-sm">
                Who solved it first, counted across every level in the <Link to="/archive" className="text-bone underline decoration-accent underline-offset-4 hover:text-accent-soft">archive</Link>.
              </p>
            </div>
            <div className="lg:col-span-8">
              <FirstBloods />
            </div>
          </div>
        </section>

        <section className="section-y container-x pt-0">
          <Marker n="03" note="newest first">The log</Marker>
          <div className="mt-8 flex flex-wrap" role="group" aria-label="Filter by feat">
            {FEATS.map((f) => (
              <button key={f} onClick={() => setFeat(f)} aria-pressed={feat === f} className={cn('-ml-px -mt-px h-10 border border-line-strong px-4 text-[0.88rem] transition-colors first:ml-0', feat === f ? 'relative z-10 bg-bone text-ink' : 'text-mist hover:bg-slate')}>
                {f}
              </button>
            ))}
          </div>
          <ol className="mt-6 border border-line-strong bg-[#0b0b0b] font-mono text-[0.8rem]">
            {shown.map((e) => (
              <li key={e.date + e.handle + e.text} className="flex flex-wrap gap-x-4 gap-y-1 border-b border-line px-5 py-4 last:border-b-0 md:grid md:grid-cols-[5.5rem_6rem_7rem_9rem_1fr]">
                <span className="text-accent-soft">{hash(e.date + e.handle + e.text)}</span>
                <span className="text-mute">{e.date.slice(5).replace('-', '.')}</span>
                <span className={e.feat === 'Legend' ? 'text-accent-soft' : 'text-mist'}>{e.feat.toLowerCase()}</span>
                <span className="text-bone">@{e.handle}</span>
                <span className="basis-full font-sans text-[0.94rem] text-mist md:basis-auto">
                  {e.text}
                  {e.level && (
                    <Link to="/archive" className="ml-2 font-mono text-[0.75rem] text-mute underline decoration-line-strong underline-offset-4 hover:text-bone" title={titles.get(e.level)}>
                      {e.level}
                    </Link>
                  )}
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section className="section-y container-x pb-32 pt-0">
          <Marker n="04" note="decided by the admins">Getting on the wall</Marker>
          <dl className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
            {CRITERIA.map((c) => (
              <div key={c.feat} className="bg-ink p-6">
                <dt className="t-h3">{c.feat}</dt>
                <dd className="t-body mt-3 text-[0.94rem]">{c.body}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </>
  )
}
