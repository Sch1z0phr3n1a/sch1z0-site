import { useMemo, useState } from 'react'
import { Meter, Path, Pips, StatusBar, Tabs } from '../ui'
import { patch, type Win } from '../wm'
import { LEVELS, type Level, type Track } from '../../data/archive'
import { CRITERIA, ENTRIES, LEGENDS } from '../../data/hallOfFame'
import { DISCORD_URL } from '../../data/site'

type Tab = 'tonight' | 'ctf' | 'cryptic' | 'archive' | 'hof'
const TABS: { id: Tab; label: string }[] = [
  { id: 'tonight', label: 'Tonight' },
  { id: 'ctf', label: 'CTF' },
  { id: 'cryptic', label: 'Cryptic hunt' },
  { id: 'archive', label: 'Archive' },
  { id: 'hof', label: 'Hall of fame' },
]

const date = (d: string) => new Date(d + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })

function Hints({ l }: { l: Level }) {
  const [shown, setShown] = useState(0)
  return (
    <div className="mt-3">
      {l.hints.slice(0, shown).map((h, i) => (
        <p key={h} className="os-hint">
          <b>Hint {i + 1}.</b> {h}
        </p>
      ))}
      {shown < l.hints.length && (
        <button className="mt-2" onClick={() => setShown(shown + 1)}>
          Reveal hint {shown + 1} of {l.hints.length}
        </button>
      )}
    </div>
  )
}

function LevelCard({ l }: { l: Level }) {
  return (
    <fieldset>
      <legend>
        {l.track} · {l.id}
      </legend>
      <div className="flex items-start justify-between gap-3">
        <h3 className="os-h">{l.title}</h3>
        <Pips n={l.difficulty} />
      </div>
      <p className="mt-2">{l.blurb}</p>
      <p className="os-mono mt-2">
        {l.tags.join(' / ')} · {l.solves} solves{l.firstBlood ? ` · first blood @${l.firstBlood}` : ''}
      </p>
      <Hints l={l} />
    </fieldset>
  )
}

function Tonight() {
  return (
    <>
      <Path right="sample levels">C:\SCH1Z0\LEVELS\TONIGHT</Path>
      <h2 className="os-title">Tonight</h2>
      <p>One CTF level and one cryptic level go up together at 21:00 IST. The real ones are played on the Discord; these are from the archive so you can see the shape of them.</p>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {LEVELS.slice(0, 2).map((l) => (
          <LevelCard key={l.id} l={l} />
        ))}
      </div>
      <div className="os-btnrow mt-4">
        <a className="os-btn" href={DISCORD_URL} target="_blank" rel="noopener noreferrer">
          Play on the Discord
        </a>
      </div>
    </>
  )
}

const TRACKS: Record<Track, { path: string; intro: string; covers: string[]; steps: string[] }> = {
  CTF: {
    path: 'C:\\SCH1Z0\\LEVELS\\CTF',
    intro: 'Capture the flag. Each level hides a string that looks like sch1z0{...} inside something built to be broken: a web page, a binary, a file, a cipher. Find it, submit it, explain how.',
    covers: ['Web exploitation', 'Cryptography', 'Forensics', 'Reverse engineering', 'Binary exploitation', 'OSINT', 'Steganography'],
    steps: ['Read the level and download whatever comes with it.', 'Form a guess about where the flag lives, and test it.', 'Submit the flag in the level channel.', 'Post your route in #writeups the next day.'],
  },
  Cryptic: {
    path: 'C:\\SCH1Z0\\LEVELS\\CRYPTIC',
    intro: 'Cryptic hunts are puzzle trails. A level is an image, a line of text, a link or a cipher, and the answer is usually one word. Lateral thinking gets you started; rigour gets you there.',
    covers: ['Wordplay', 'Ciphers', 'Geography', 'History', 'Music', 'Metadata', 'Web clues'],
    steps: ['Look at everything: the file name, the page title, the source.', 'Ask the admins whether a lead is "rel" or "irrel".', 'Submit one word, lowercase.', 'Gloat quietly.'],
  },
}

function TrackTab({ track }: { track: Track }) {
  const t = TRACKS[track]
  const ls = LEVELS.filter((l) => l.track === track)
  return (
    <>
      <Path right={`${ls.length} levels`}>{t.path}</Path>
      <h2 className="os-title">{track === 'CTF' ? 'CTF levels' : 'Cryptic hunt'}</h2>
      <p className="max-w-[60ch]">{t.intro}</p>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <fieldset>
          <legend>How a level works</legend>
          <ol className="os-steps">
            {t.steps.map((s, i) => (
              <li key={s}>
                <b>{String(i + 1).padStart(2, '0')}</b> {s}
              </li>
            ))}
          </ol>
        </fieldset>
        <fieldset>
          <legend>What turns up</legend>
          <ul className="tree-view !m-0">
            {t.covers.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </fieldset>
      </div>
      <h3 className="os-h mt-5">Recent {track === 'CTF' ? 'CTF' : 'cryptic'} levels</h3>
      <LevelTable rows={ls} />
    </>
  )
}

type SortKey = 'date' | 'id' | 'title' | 'difficulty' | 'solves'
function LevelTable({ rows, onPick, picked }: { rows: Level[]; onPick?: (l: Level) => void; picked?: string }) {
  const [sort, setSort] = useState<{ k: SortKey; dir: 1 | -1 }>({ k: 'date', dir: -1 })
  const sorted = useMemo(
    () => [...rows].sort((a, b) => {
      const va = a[sort.k]
      const vb = b[sort.k]
      return (typeof va === 'number' ? (va as number) - (vb as number) : String(va).localeCompare(String(vb))) * sort.dir
    }),
    [rows, sort],
  )
  const th = (k: SortKey, label: string) => (
    <th onClick={() => setSort((s) => ({ k, dir: s.k === k ? (-s.dir as 1 | -1) : k === 'title' || k === 'id' ? 1 : -1 }))} className="cursor-pointer select-none">
      {label}
      {sort.k === k ? (sort.dir === 1 ? ' ▲' : ' ▼') : ''}
    </th>
  )
  return (
    <div className="sunken-panel mt-2 max-h-[22rem] w-full">
      <table className="interactive w-full">
        <thead>
          <tr>
            {th('id', 'Id')}
            {th('title', 'Level')}
            {th('date', 'Dropped')}
            {th('difficulty', 'Difficulty')}
            {th('solves', 'Solves')}
          </tr>
        </thead>
        <tbody>
          {sorted.map((l) => (
            <tr key={l.id} className={picked === l.id ? 'highlighted' : ''} onClick={() => onPick?.(l)}>
              <td className="os-mono">{l.id}</td>
              <td>{l.title}</td>
              <td>{date(l.date)}</td>
              <td>
                <Pips n={l.difficulty} />
              </td>
              <td>{l.solves}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Archive() {
  const [q, setQ] = useState('')
  const [track, setTrack] = useState<'all' | Track>('all')
  const [picked, setPicked] = useState<Level | null>(LEVELS[0])
  const rows = LEVELS.filter((l) => (track === 'all' || l.track === track) && (!q || [l.id, l.title, l.blurb, ...l.tags].join(' ').toLowerCase().includes(q.toLowerCase())))
  return (
    <>
      <Path right="sample levels">C:\SCH1Z0\ARCHIVE</Path>
      <h2 className="os-title">Level archive</h2>
      <p>Every level ever dropped. Click a row to read it; the hints stay hidden until you ask.</p>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <div className="field-row">
          <label htmlFor="arch-q">Find:</label>
          <input id="arch-q" type="text" value={q} onChange={(e) => setQ(e.target.value)} placeholder="title, tag or id" />
        </div>
        {(['all', 'CTF', 'Cryptic'] as const).map((t) => (
          <div className="field-row" key={t}>
            <input id={`arch-${t}`} type="radio" name="arch-track" checked={track === t} onChange={() => setTrack(t)} />
            <label htmlFor={`arch-${t}`}>{t === 'all' ? 'Both tracks' : t}</label>
          </div>
        ))}
      </div>
      <LevelTable rows={rows} onPick={setPicked} picked={picked?.id} />
      {!rows.length && <p className="mt-2">Nothing matches. Try fewer words.</p>}
      {picked && rows.includes(picked) && (
        <div className="mt-4">
          <LevelCard key={picked.id} l={picked} />
        </div>
      )}
    </>
  )
}

function HallOfFame() {
  const bloods = useMemo(() => {
    const m = new Map<string, number>()
    for (const l of LEVELS) if (l.firstBlood) m.set(l.firstBlood, (m.get(l.firstBlood) ?? 0) + 1)
    return [...m].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  }, [])
  return (
    <>
      <Path right="sample entries">C:\SCH1Z0\HALL_OF_FAME</Path>
      <h2 className="os-title">Hall of fame</h2>
      <p>Mirrored from #hall-of-fame on the server. First bloods, long streaks, writeups worth pinning, and the few people inducted for good.</p>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {LEGENDS.map((l, i) => (
          <div key={l.handle} className="os-plaque">
            <div className="os-mono flex justify-between">
              <span>Inducted · No. {['I', 'II', 'III', 'IV'][i]}</span>
              <img src="/brand/sch1z0-mark.svg" alt="" width={20} height={20} />
            </div>
            <p className="os-plaque-name">@{l.handle}</p>
            <p className="os-red">{l.title}</p>
            <p className="mt-2">{l.citation}</p>
            <dl className="mt-3 grid grid-cols-3 gap-2 border-t border-[#808080] pt-2">
              {l.stats.map((s) => (
                <div key={s.k}>
                  <dt className="os-mono">{s.k}</dt>
                  <dd className="font-bold">{s.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
      <fieldset className="mt-4">
        <legend>First bloods in the archive</legend>
        <ul className="space-y-1.5">
          {bloods.map(([h, n]) => (
            <li key={h} className="grid grid-cols-[7.5rem_1fr_1.5rem] items-center gap-3">
              <span>@{h}</span>
              <Meter value={n} max={bloods[0][1]} blocks={16} />
              <span className="text-right">{n}</span>
            </li>
          ))}
        </ul>
      </fieldset>
      <h3 className="os-h mt-4">The log</h3>
      <div className="sunken-panel mt-2 max-h-[18rem] w-full">
        <table className="w-full">
          <thead>
            <tr>
              <th>Date</th>
              <th>Feat</th>
              <th>Who</th>
              <th>What</th>
            </tr>
          </thead>
          <tbody>
            {ENTRIES.map((e) => (
              <tr key={e.date + e.handle + e.text}>
                <td className="whitespace-nowrap">{date(e.date)}</td>
                <td className="whitespace-nowrap">{e.feat}</td>
                <td>@{e.handle}</td>
                <td>
                  {e.text}
                  {e.level ? ` (${e.level})` : ''}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <fieldset className="mt-4">
        <legend>Getting on the wall</legend>
        <ul className="os-steps">
          {CRITERIA.map((c) => (
            <li key={c.feat}>
              <b>{c.feat}.</b> {c.body}
            </li>
          ))}
        </ul>
      </fieldset>
    </>
  )
}

export default function Challenges({ win }: { win: Win }) {
  const tab = (win.arg as Tab) || 'tonight'
  return (
    <>
      <div className="os-pad flex min-h-0 flex-1 flex-col pb-0">
        <Tabs tabs={TABS} value={tab} onChange={(t) => patch(win.id, { arg: t })}>
          {tab === 'tonight' && <Tonight />}
          {tab === 'ctf' && <TrackTab track="CTF" />}
          {tab === 'cryptic' && <TrackTab track="Cryptic" />}
          {tab === 'archive' && <Archive />}
          {tab === 'hof' && <HallOfFame />}
        </Tabs>
      </div>
      <StatusBar cells={[`${LEVELS.length} levels in the archive`, 'new levels 21:00 IST', 'sample data']} />
    </>
  )
}
