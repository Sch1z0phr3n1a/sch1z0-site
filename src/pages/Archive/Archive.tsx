import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Plus, Search, X } from 'lucide-react'
import PageHero from '../../components/ui/PageHero'
import Marker from '../../components/ui/Marker'
import Pips from '../../components/ui/Pips'
import { LEVELS, levelsByDate, type Level, type Track } from '../../data/archive'
import { cn } from '../../lib/utils'

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const iso = (y: number, m: number, d: number) => `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
const pretty = (date: string) => {
  const [y, m, d] = date.split('-').map(Number)
  return `${d} ${MONTHS[m - 1].slice(0, 3)} ${y}`
}

/** A month of drops. Each day shows the levels that went up that night; click one to filter the list. */
function DropCalendar({ selected, onSelect }: { selected: string | null; onSelect: (d: string | null) => void }) {
  const byDate = useMemo(levelsByDate, [])
  const months = useMemo(() => [...new Set(LEVELS.map((l) => l.date.slice(0, 7)))].sort(), [])
  const [mi, setMi] = useState(months.length - 1)
  const [y, m] = months[mi].split('-').map(Number)
  const first = new Date(y, m - 1, 1)
  const lead = (first.getDay() + 6) % 7 // weeks start on Monday
  const days = new Date(y, m, 0).getDate()
  const cells = [...Array(lead).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)]
  const count = LEVELS.filter((l) => l.date.startsWith(months[mi])).length

  return (
    <div className="border border-line-strong">
      <div className="flex items-center justify-between border-b border-line px-5 py-4">
        <p className="t-h3">
          {MONTHS[m - 1]} <span className="text-mute">{y}</span>
        </p>
        <div className="flex items-center gap-4">
          <span className="hidden font-mono text-[0.75rem] text-mute sm:inline">{count} levels</span>
          <div className="flex">
            <button aria-label="Previous month" disabled={mi === 0} onClick={() => setMi(mi - 1)} className="flex h-9 w-9 items-center justify-center border border-line-strong hover:bg-slate disabled:opacity-30">
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <button aria-label="Next month" disabled={mi === months.length - 1} onClick={() => setMi(mi + 1)} className="flex h-9 w-9 items-center justify-center border border-l-0 border-line-strong hover:bg-slate disabled:opacity-30">
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-7 font-mono text-[0.7rem] text-mute">
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
          <span key={d} className="border-b border-line px-2 py-2 sm:px-3">
            <span className="sm:hidden">{d[0]}</span>
            <span className="hidden sm:inline">{d}</span>
          </span>
        ))}
        {cells.map((d, i) => {
          if (d === null) return <span key={`e${i}`} className="min-h-14 border-b border-r border-line/60 sm:min-h-24" />
          const date = iso(y, m - 1, d)
          const ls = byDate.get(date) ?? []
          const on = selected === date
          return (
            <button
              key={date}
              disabled={!ls.length}
              onClick={() => onSelect(on ? null : date)}
              aria-pressed={on}
              aria-label={ls.length ? `${pretty(date)}: ${ls.map((l) => l.id).join(', ')}` : pretty(date)}
              className={cn(
                'group flex min-h-14 flex-col items-start gap-1 border-b border-r border-line/60 p-1.5 text-left transition-colors sm:min-h-24 sm:p-2.5',
                (i + 1) % 7 === 0 && 'border-r-0',
                ls.length ? 'hover:bg-slate' : 'cursor-default',
                on && 'bg-accent/15 outline outline-1 -outline-offset-1 outline-accent',
              )}
            >
              <span className={ls.length ? 'text-bone' : 'text-mute/50'}>{d}</span>
              <span className="mt-auto flex flex-col gap-1 sm:w-full">
                {ls.map((l) => (
                  <span key={l.id} className="flex items-center gap-1.5">
                    <span className={cn('h-1.5 w-1.5 shrink-0', l.track === 'CTF' ? 'bg-accent' : 'bg-bone')} />
                    <span className="hidden truncate text-[0.68rem] text-mist md:inline">{l.id}</span>
                  </span>
                ))}
              </span>
            </button>
          )
        })}
      </div>
      <div className="flex flex-wrap gap-5 px-5 py-3 font-mono text-[0.72rem] text-mute">
        <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 bg-accent" />CTF</span>
        <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 bg-bone" />Cryptic</span>
        <span className="ml-auto">Pick a night to see what dropped</span>
      </div>
    </div>
  )
}

function Hint({ text, n }: { text: string; n: number }) {
  const [shown, setShown] = useState(false)
  return (
    <li>
      <button onClick={() => setShown(true)} className="flex w-full items-baseline gap-4 border-t border-line py-3 text-left" aria-label={shown ? `Hint ${n}` : `Reveal hint ${n}`}>
        <span className="shrink-0 whitespace-nowrap font-mono text-[0.75rem] text-mute">hint {n}</span>
        <span className={cn('t-body transition-[filter] duration-300', !shown && 'select-none blur-[6px] hover:blur-[4px]')}>{text}</span>
        {!shown && <span className="ml-auto shrink-0 font-mono text-[0.72rem] text-accent-soft">reveal</span>}
      </button>
    </li>
  )
}

function Row({ l, open, onToggle }: { l: Level; open: boolean; onToggle: () => void }) {
  return (
    <li className="border-b border-line">
      <button onClick={onToggle} aria-expanded={open} className="grid w-full grid-cols-[4.5rem_1fr_auto] items-center gap-x-4 gap-y-1 py-5 text-left transition-colors hover:bg-slate/50 md:grid-cols-[5.5rem_1fr_7rem_6rem_5rem_2rem] md:px-3">
        <span className={cn('font-mono text-[0.82rem]', l.track === 'CTF' ? 'text-accent-soft' : 'text-bone')}>{l.id}</span>
        <span className="t-h3 min-w-0 truncate">{l.title}</span>
        <span className="hidden font-mono text-[0.75rem] text-mute md:block">{pretty(l.date)}</span>
        <Pips n={l.difficulty} className="hidden md:flex" />
        <span className="hidden text-right font-mono text-[0.75rem] text-mute md:block">{l.solves} solves</span>
        <Plus className={cn('h-4 w-4 justify-self-end text-mute transition-transform', open && 'rotate-45 text-bone')} strokeWidth={1.5} />
        <span className="col-span-2 col-start-2 flex items-center gap-3 font-mono text-[0.72rem] text-mute md:hidden">
          {pretty(l.date)} <Pips n={l.difficulty} /> {l.solves} solves
        </span>
      </button>
      {open && (
        <div className="grid gap-8 pb-8 md:grid-cols-12 md:px-3">
          <div className="md:col-span-5 md:col-start-2">
            <p className="t-lead">{l.blurb}</p>
            <p className="mt-5 font-mono text-[0.75rem] text-mute">
              {l.track} · {l.tags.join(' / ')}
              {l.firstBlood && (
                <>
                  {' · first blood '}
                  <Link to={`/hall-of-fame#${l.firstBlood}`} className="text-bone underline decoration-accent underline-offset-4 hover:text-accent-soft">
                    @{l.firstBlood}
                  </Link>
                </>
              )}
            </p>
          </div>
          <ul className="md:col-span-6">
            {l.hints.map((h, i) => (
              <Hint key={h} text={h} n={i + 1} />
            ))}
            <li className="border-t border-line pt-3 font-mono text-[0.72rem] text-mute">Solved it? Post your route in #writeups on the server.</li>
          </ul>
        </div>
      )}
    </li>
  )
}

type Sort = 'newest' | 'hardest' | 'solves'

export default function Archive() {
  const [q, setQ] = useState('')
  const [track, setTrack] = useState<Track | 'All'>('All')
  const [sort, setSort] = useState<Sort>('newest')
  const [date, setDate] = useState<string | null>(null)
  const [open, setOpen] = useState<string | null>(null)
  const input = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (e.key === '/' && !/INPUT|TEXTAREA/.test(t.tagName) && !t.isContentEditable) {
        e.preventDefault()
        input.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const shown = useMemo(() => {
    const s = q.trim().toLowerCase()
    return LEVELS.filter((l) => (track === 'All' || l.track === track) && (!date || l.date === date))
      .filter((l) => !s || [l.id, l.title, l.blurb, ...l.tags].join(' ').toLowerCase().includes(s))
      .sort((a, b) => (sort === 'hardest' ? b.difficulty - a.difficulty : sort === 'solves' ? b.solves - a.solves : 0) || b.date.localeCompare(a.date) || a.track.localeCompare(b.track))
  }, [q, track, sort, date])

  const pickDate = (d: string | null) => {
    setDate(d)
    if (d) list.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <title>Level archive | Sch1z0</title>
      <meta name="description" content="Every Sch1z0 CTF and cryptic hunt level, by the night it dropped, with hints you can reveal one at a time." />
      <PageHero
        index="02.3"
        label="Level archive"
        title={['Every level,', 'kept']}
        accentLine={1}
        lead="Two levels go up every night and none of them disappear. Search them, sort them, try the old ones. The hints are blurred until you ask."
      />
      <div className="relative bg-gradient-to-b from-transparent via-ink/85 to-ink">
        <section className="section-y container-x pt-0">
          <Marker n="01" note="sample levels">Drop calendar</Marker>
          <div className="mt-10">
            <DropCalendar selected={date} onSelect={pickDate} />
          </div>
        </section>

        <section className="container-x pb-32">
          <div ref={list} className="scroll-mt-[calc(var(--nav-h)+1rem)]">
            <Marker n="02" note={`${shown.length} of ${LEVELS.length}`}>Levels</Marker>
          </div>
          <div className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-center">
            <label className="flex flex-1 items-center gap-3 border border-line-strong px-4 focus-within:border-bone">
              <Search className="h-4 w-4 text-mute" strokeWidth={1.5} />
              <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search titles, tags, ids" aria-label="Search levels" className="h-11 flex-1 bg-transparent text-bone outline-none placeholder:text-mute" />
              <kbd className="border border-line-strong px-1.5 font-mono text-[0.7rem] text-mute">/</kbd>
            </label>
            <div className="flex flex-wrap gap-3">
              <div className="flex" role="group" aria-label="Track">
                {(['All', 'CTF', 'Cryptic'] as const).map((t, i) => (
                  <button key={t} onClick={() => setTrack(t)} aria-pressed={track === t} className={cn('h-11 border border-line-strong px-4 text-[0.9rem] transition-colors', i > 0 && 'border-l-0', track === t ? 'bg-bone text-ink' : 'text-mist hover:bg-slate')}>
                    {t}
                  </button>
                ))}
              </div>
              <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label="Sort levels" className="h-11 border border-line-strong bg-ink px-3 text-[0.9rem] text-mist outline-none focus:border-bone">
                <option value="newest">Newest first</option>
                <option value="hardest">Hardest first</option>
                <option value="solves">Most solved</option>
              </select>
            </div>
          </div>
          {date && (
            <button onClick={() => setDate(null)} className="mt-4 inline-flex items-center gap-2 border border-accent px-3 py-1.5 font-mono text-[0.75rem] text-bone hover:bg-accent/15">
              {pretty(date)} <X className="h-3.5 w-3.5" />
            </button>
          )}
          <ul className="mt-6 border-t border-line-strong">
            {shown.map((l) => (
              <Row key={l.id} l={l} open={open === l.id} onToggle={() => setOpen(open === l.id ? null : l.id)} />
            ))}
          </ul>
          {!shown.length && <p className="t-body py-16 text-center">Nothing matches. Try fewer words, or ask in #help.</p>}
        </section>
      </div>
    </>
  )
}
