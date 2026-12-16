import { useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Lightbulb, Lock, RotateCcw, Unlock } from 'lucide-react'
import { TRACKS } from '../../data/challenges'
import { PUZZLE, normaliseAnswer } from '../../data/puzzle'
import { sha256 } from '../../lib/hash'
import { cn } from '../../lib/utils'
import PageHero from '../../components/ui/PageHero'
import Button from '../../components/ui/Button'
import SplitText from '../../components/animations/SplitText'
import Reveal from '../../components/animations/Reveal'
import DecryptedText from '../../components/animations/DecryptedText'
import NextPage from '../../components/sections/NextPage'
import { Query } from '@lucasmarkes/hairline/react'
import { DiscordIcon } from '../../components/ui/Icons'

const track = TRACKS.cryptic
const ease = [0.16, 1, 0.3, 1] as const

const shiftText = (s: string, k: number) =>
  s.replace(/[A-Z]/gi, (c) => {
    const base = c <= 'Z' ? 65 : 97
    return String.fromCharCode(((c.charCodeAt(0) - base + k + 26) % 26) + base)
  })

function ShiftDecoder({ text }: { text: string }) {
  const [k, setK] = useState(0)
  return (
    <div className="mt-6 rounded-[16px] border border-line bg-ink p-5">
      <div className="flex items-center justify-between">
        <label htmlFor="shift" className="t-label text-mute">Decoder shift</label>
        <span className="t-label tabular-nums text-accent-soft">+{k}</span>
      </div>
      <input
        id="shift"
        type="range"
        min={0}
        max={25}
        value={k}
        onChange={(e) => setK(Number(e.target.value))}
        className="mt-4 w-full accent-accent"
        aria-valuetext={`Shift ${k}`}
      />
      <div className="mt-4 overflow-x-auto font-mono text-lg tracking-[0.25em] text-bone" aria-live="polite">{shiftText(text, k)}</div>
      <div className="mt-4 grid grid-cols-[repeat(13,minmax(0,1fr))] gap-1 font-mono text-[0.65rem] text-mute md:grid-cols-[repeat(26,minmax(0,1fr))]" aria-hidden>
        {Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ').map((c, i) => (
          <span key={c} className="flex flex-col items-center rounded bg-bone/[0.03] py-1">
            <span>{c}</span>
            <span className="text-accent-soft">{String.fromCharCode(((i + k) % 26) + 65)}</span>
          </span>
        ))}
      </div>
    </div>
  )
}

/** A real, solvable three-stage mini hunt. Answers are verified against SHA-256 hashes. */
function PuzzleDemo() {
  const [stage, setStage] = useState(0)
  const [input, setInput] = useState('')
  const [status, setStatus] = useState<'idle' | 'checking' | 'wrong' | 'right'>('idle')
  const [hints, setHints] = useState<Record<string, boolean>>({})
  const [attempts, setAttempts] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const done = stage >= PUZZLE.length
  const current = PUZZLE[Math.min(stage, PUZZLE.length - 1)]!

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const n = normaliseAnswer(input)
    if (!n || status === 'checking') return
    setStatus('checking')
    setAttempts((a) => a + 1)
    const h = await sha256(n)
    if (h === current.answerHash) {
      setStatus('right')
      setTimeout(() => {
        setStage((s) => s + 1)
        setInput('')
        setStatus('idle')
        setTimeout(() => inputRef.current?.focus(), 50)
      }, 900)
    } else {
      setStatus('wrong')
      setTimeout(() => setStatus('idle'), 1200)
    }
  }

  const reset = () => {
    setStage(0)
    setInput('')
    setStatus('idle')
    setHints({})
    setAttempts(0)
  }

  return (
    <div className="overflow-hidden rounded-[16px] border border-line bg-graphite">
      {/* progress rail */}
      <div className="flex items-stretch border-b border-line">
        {PUZZLE.map((p, i) => {
          const state = i < stage ? 'solved' : i === stage ? 'active' : 'locked'
          return (
            <div key={p.id} className={cn('relative flex flex-1 items-center gap-3 px-4 py-4 md:px-6', i > 0 && 'border-l border-line')}>
              {state === 'solved' ? <Unlock className="h-4 w-4 text-accent-soft" /> : <Lock className={cn('h-4 w-4', state === 'active' ? 'text-bone' : 'text-mute')} />}
              <div className="min-w-0">
                <div className="t-label text-mute">Stage {i + 1}</div>
                <div className={cn('truncate font-display text-[0.95rem]', state === 'locked' ? 'text-mute' : 'text-bone')}>{state === 'locked' ? '▒▒▒▒▒▒' : p.title}</div>
              </div>
              {state === 'active' && !done && <motion.span layoutId="pz-active" className="absolute inset-x-0 bottom-0 h-0.5 bg-accent" />}
            </div>
          )
        })}
      </div>

      <div className="relative min-h-[480px] p-6 md:p-10">
        <AnimatePresence mode="wait">
          {!done ? (
            <motion.div key={current.id} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.5, ease }}>
              <div className="flex flex-wrap items-center gap-3">
                <span className="t-label text-accent-soft">Level {stage + 1} / {PUZZLE.length}</span>
                <span className="t-label rounded-[10px] border border-line-strong px-2.5 py-1 text-mute">{current.kind}</span>
              </div>
              <p className="t-lead mt-6 max-w-2xl text-bone">{current.prompt}</p>
              <div className="mt-8 rounded-[16px] border border-dashed border-accent/40 bg-accent/[0.04] px-5 py-6 text-center md:py-8">
                <div className="t-label mb-3 text-mute">Clue</div>
                <div className="break-all font-mono text-[clamp(1.2rem,3vw,2rem)] tracking-[0.2em] text-bone">
                  <DecryptedText text={current.clue} key={current.id} />
                </div>
              </div>
              {current.decoder === 'shift' && <ShiftDecoder text={current.clue} />}

              <form onSubmit={submit} className="mt-8 flex flex-col gap-3 sm:flex-row">
                <label htmlFor="pz-answer" className="sr-only">Your answer</label>
                <motion.input
                  ref={inputRef}
                  id="pz-answer"
                  autoComplete="off"
                  spellCheck={false}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your answer"
                  animate={status === 'wrong' ? { x: [0, -10, 10, -6, 6, 0] } : { x: 0 }}
                  transition={{ duration: 0.45 }}
                  className={cn(
                    'h-[52px] flex-1 rounded-[10px] border bg-ink px-5 font-mono text-bone placeholder:text-mute',
                    status === 'wrong' ? 'border-accent' : status === 'right' ? 'border-ok' : 'border-mute focus:border-bone',
                  )}
                  aria-describedby="pz-status"
                />
                <button type="submit" disabled={status === 'checking'} className="h-[52px] rounded-[10px] bg-bone px-6 font-display font-medium text-ink transition-colors hover:bg-mist active:translate-y-px disabled:opacity-60">
                  Submit
                </button>
              </form>
              <div id="pz-status" aria-live="polite" className="t-mono mt-4 min-h-6">
                {status === 'wrong' && <span className="text-accent-soft">Not quite. Look again.</span>}
                {status === 'right' && <span className="text-ok">Correct. Next layer</span>}
                {status === 'checking' && <span className="text-mute">Verifying…</span>}
              </div>
              <div className="mt-2 flex items-center gap-4">
                <button onClick={() => setHints((h) => ({ ...h, [current.id]: !h[current.id] }))} className="t-label flex items-center gap-2 text-mute transition-colors hover:text-bone" aria-expanded={!!hints[current.id]}>
                  <Lightbulb className="h-3.5 w-3.5" /> {hints[current.id] ? 'Hide hint' : 'Need a hint?'}
                </button>
              </div>
              <AnimatePresence>
                {hints[current.id] && (
                  <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="t-body mt-3 overflow-hidden italic">
                    {current.hint}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div key="done" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, ease }} className="flex min-h-[420px] flex-col items-center justify-center text-center">
              <h3 className="t-display">
                <DecryptedText text="Pattern" />
                <br />
                <span className="text-accent-soft"><DecryptedText text="broken." /></span>
              </h3>
              <p className="t-label mt-6 text-mist">All layers decoded in {attempts} attempt{attempts === 1 ? '' : 's'}</p>
              <p className="t-lead mt-6 max-w-lg">
                Think different. Break patterns. Sch1z0. You read the layers others skim past, and that’s exactly what the daily hunt is made of.
              </p>
              <div className="mt-10 flex flex-wrap justify-center gap-3">
                <Button href={track.cta.href} size="lg" icon={<DiscordIcon size={18} />}>
                  {track.cta.label}
                </Button>
                <button onClick={reset} className="flex h-[52px] items-center gap-2 rounded-[10px] border border-line-strong px-5 font-display text-mist transition-colors hover:border-mist hover:text-bone">
                  <RotateCcw className="h-4 w-4" /> Replay
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

function Anatomy() {
  const layers = [
    { k: 'Surface', v: 'What you’re shown: an image, a phrase, a strange string of characters.', ex: 'GUVAX QVSSRERAG' },
    { k: 'Encoding', v: 'How it’s hidden: a cipher, a file format, a reference, a pun.', ex: 'ROT13, shift 13' },
    { k: 'Story', v: 'What it means, and why the setter chose it. That’s the answer.', ex: 'THINK DIFFERENT' },
  ]
  const [active, setActive] = useState(0)
  return (
    <section className="section-y relative">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SplitText lines={['Every layer', 'tells you', 'something.']} className="t-h1" />
          <Query className="mx-auto mt-10 w-full max-w-[380px]" label="A question mark built as a bent bar over a loose ball; the hook turns toward the pointer" />
        </div>
        <Reveal className="space-y-3 lg:col-span-7 lg:pt-24" selector="[data-layer]">
          {layers.map((l, i) => (
            <button
              key={l.k}
              data-layer
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              aria-pressed={active === i}
              className={cn(
                'block w-full rounded-[16px] border p-6 text-left transition-[color,background-color,border-color,transform,opacity] duration-500 md:p-8',
                active === i ? 'border-accent/50 bg-graphite' : 'border-line bg-ink hover:border-line-strong',
              )}
              style={{ transform: `translateX(${i * 1.5}rem)`, maxWidth: `calc(100% - ${i * 1.5}rem)` }}
            >
              <div className="flex items-center justify-between">
                <span className="t-label text-accent-soft">Layer {i + 1}</span>
                <span className={cn('font-mono text-sm transition-colors', active === i ? 'text-bone' : 'text-mute')}>{l.ex}</span>
              </div>
              <div className="t-h2 mt-4">{l.k}</div>
              <p className="t-body mt-2">{l.v}</p>
            </button>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

function Pillars() {
  return (
    <section className="section-y relative">
      <div className="container-x">
        <Reveal>
          <h2 className="t-h2">The hunt</h2>
        </Reveal>
        <Reveal as="ol" className="mt-12 grid border-t border-line sm:grid-cols-2 lg:grid-cols-3">
          {track.pillars.map((p, i) => (
            <li key={p.title} className="border-b border-line py-8 sm:pr-8">
              <span className="t-mono text-mute">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="t-h3 mt-6">{p.title}</h3>
              <p className="t-body mt-3">{p.body}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

export default function Cryptic() {
  return (
    <>
      <title>Cryptic Hunt | Sch1z0</title>
      <meta name="description" content="Daily cryptic hunt levels from Sch1z0: multi-layered clues, decoding and lateral thinking. Try the playable demo hunt, then join on Discord." />
      <PageHero
        index="02.2"
        label="Daily cryptic hunts"
        title={['Every clue', 'has a story.']}
        accentLine={1}
        lead={track.summary}
      >
        <Button href="#demo" size="lg">
          Try the demo hunt
        </Button>
        <Button href="/challenges/ctf" size="lg" variant="ghost">
          CTF track
        </Button>
      </PageHero>
      <div className="relative bg-gradient-to-b from-transparent via-ink/80 to-ink">
        <section id="demo" className="section-y relative scroll-mt-20">
          <div className="container-x grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SplitText lines={['Three layers.', 'One message.']} className="t-h1" lineClassName={(i) => (i === 1 ? 'text-accent-soft' : undefined)} />
              <Reveal className="mt-8 space-y-4">
                <p className="t-body">A small taste of the format. Decode each layer to unlock the next. Answers are case-insensitive; spaces and punctuation are ignored.</p>
                <p className="t-mono text-mute">No peeking: answers are verified by hash, so the source won’t give them away.</p>
              </Reveal>
            </div>
            <Reveal className="lg:col-span-8" y={60}>
              <PuzzleDemo />
            </Reveal>
          </div>
        </section>
        <Anatomy />
        <Pillars />
        <NextPage to="/members" label="Members" index="03" />
      </div>
    </>
  )
}
