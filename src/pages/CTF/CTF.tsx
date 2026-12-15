import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Check, Minus } from 'lucide-react'
import { CTF_CATEGORIES, DIFFICULTY_TIERS, TRACKS } from '../../data/challenges'
import PageHero from '../../components/ui/PageHero'
import SectionLabel from '../../components/ui/SectionLabel'
import Button from '../../components/ui/Button'
import SplitText from '../../components/animations/SplitText'
import Reveal from '../../components/animations/Reveal'
import DecryptedText from '../../components/animations/DecryptedText'
import NextPage from '../../components/sections/NextPage'
import { NetworkVisual } from '../../components/cards/Visuals'
import { DiscordIcon } from '../../components/ui/Icons'
import { cn } from '../../lib/utils'
import ShinyText from '../../components/reactbits/ShinyText'
import DotGrid from '../../components/reactbits/DotGrid'

const track = TRACKS.ctf

function useClock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])
  return now
}

/** Dashboard-style explorer of the (configurable) CTF categories. No fabricated stats. */
function Console() {
  const [active, setActive] = useState(CTF_CATEGORIES[0]!.id)
  const [tier, setTier] = useState(1)
  const cat = CTF_CATEGORIES.find((c) => c.id === active)!
  const now = useClock()
  return (
    <section className="section-y relative">
      <div className="container-x">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal>
              <SectionLabel index="01">CTF console</SectionLabel>
            </Reveal>
            <SplitText lines={['Inside a', 'daily level.']} className="t-h1 mt-6 uppercase" />
          </div>
          <Reveal className="max-w-sm">
            <p className="t-body">Explore the kinds of problems a CTF throws at you. Levels themselves are released on Discord.</p>
          </Reveal>
        </div>

        <Reveal y={60}>
          <div className="overflow-hidden rounded-[24px] border border-line bg-graphite/90 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] backdrop-blur-md">
            {/* console header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4 md:px-7">
              <div className="flex items-center gap-3">
                <span className="flex gap-1.5" aria-hidden>
                  <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                  <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
                  <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
                </span>
                <span className="t-label text-mist">sch1z0 // ctf console</span>
              </div>
              <div className="t-label flex items-center gap-5 text-dim">
                <span className="hidden sm:inline">{now.toLocaleDateString(undefined, { weekday: 'short', day: '2-digit', month: 'short' })}</span>
                <span className="tabular-nums text-mist">{now.toLocaleTimeString(undefined, { hour12: false })}</span>
                <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-dot" /><ShinyText text="Live on Discord" color="#ff4328" shineColor="#ffd9c9" speed={2.5} /></span>
              </div>
            </div>

            <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-12">
              {/* categories */}
              <div className="min-w-0 border-b border-line p-3 lg:col-span-3 lg:border-b-0 lg:border-r">
                <div className="t-label px-3 pb-3 pt-2 text-dim">Categories</div>
                <ul role="tablist" aria-label="CTF categories" className="flex gap-1 overflow-x-auto lg:flex-col">
                  {CTF_CATEGORIES.map((c) => (
                    <li key={c.id} className="shrink-0">
                      <button
                        role="tab"
                        aria-selected={active === c.id}
                        aria-controls="ctf-cat-panel"
                        onClick={() => setActive(c.id)}
                        className={cn(
                          'relative flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-colors',
                          active === c.id ? 'text-bone' : 'text-mute hover:bg-bone/[0.03] hover:text-bone',
                        )}
                      >
                        {active === c.id && <motion.span layoutId="ctf-cat" className="absolute inset-0 rounded-xl border border-accent/40 bg-accent/[0.07]" transition={{ type: 'spring', stiffness: 400, damping: 36 }} />}
                        <span className="t-label relative w-9 text-accent">{c.code}</span>
                        <span className="relative font-display">{c.label}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* detail */}
              <div id="ctf-cat-panel" role="tabpanel" className="relative min-h-[420px] border-b border-line p-6 md:p-9 lg:col-span-6 lg:border-b-0 lg:border-r">
                <div className="grid-bg pointer-events-none absolute inset-0 opacity-40 lg:hidden" aria-hidden />
                <div className="absolute inset-0 hidden opacity-60 lg:block" aria-hidden>
                  <DotGrid dotSize={3} gap={22} baseColor="#2a2928" activeColor="#ff4328" proximity={110} shockRadius={200} shockStrength={4} />
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={cat.id}
                    initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -10, filter: 'blur(6px)' }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="relative"
                  >
                    <div className="t-label text-accent">/{cat.code.toLowerCase()}</div>
                    <h3 className="t-h1 mt-4 uppercase">
                      <DecryptedText text={cat.label} onView={false} key={cat.id} />
                    </h3>
                    <p className="t-lead mt-5 max-w-lg">{cat.blurb}</p>
                    <div className="t-label mt-10 text-dim">What you’ll practise</div>
                    <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                      {cat.skills.map((s) => (
                        <li key={s} className="flex items-center gap-3 rounded-xl border border-line bg-ink/60 px-4 py-3 text-[0.95rem] text-mist">
                          <span className="h-1.5 w-1.5 rounded-full bg-accent" /> {s}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* progression */}
              <div className="p-6 md:p-7 lg:col-span-3">
                <div className="t-label text-dim">Level progression</div>
                <div className="mt-5 space-y-1.5" role="radiogroup" aria-label="Difficulty tier">
                  {DIFFICULTY_TIERS.map((t) => (
                    <button
                      key={t.id}
                      role="radio"
                      aria-checked={tier === t.id}
                      onClick={() => setTier(t.id)}
                      className={cn('flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors', tier === t.id ? 'bg-bone/[0.06] text-bone' : 'text-mute hover:text-bone')}
                    >
                      <span className="flex gap-0.5" aria-hidden>
                        {Array.from({ length: 5 }, (_, i) => (
                          <span key={i} className={cn('h-3.5 w-1 rounded-full transition-colors', i < t.id ? (tier >= t.id ? 'bg-accent' : 'bg-mute') : 'bg-line-strong')} />
                        ))}
                      </span>
                      <span className="font-display text-[0.95rem]">{t.label}</span>
                    </button>
                  ))}
                </div>
                <AnimatePresence mode="wait">
                  <motion.p key={tier} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="t-body mt-5 !text-[0.9rem]">
                    {DIFFICULTY_TIERS[tier - 1]!.body}
                  </motion.p>
                </AnimatePresence>
                <div className="mt-6 h-40 rounded-xl border border-line bg-ink/60 p-2" aria-hidden>
                  <NetworkVisual />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
        <p className="t-mono mt-4 text-dim">
          Categories are illustrative and configurable. Current levels and their categories are announced on Discord.
        </p>
      </div>
    </section>
  )
}

function Pillars() {
  return (
    <section className="section-y relative">
      <div className="container-x">
        <Reveal>
          <SectionLabel index="02">Why play</SectionLabel>
        </Reveal>
        <SplitText lines={['Method over', 'luck. Every day.']} className="t-h1 mt-6 uppercase" lineClassName={(i) => (i === 1 ? 'text-accent' : undefined)} />
        <Reveal className="mt-14 grid gap-px overflow-hidden rounded-[22px] border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {track.pillars.map((p, i) => (
            <div key={p.title} className="group relative bg-ink/90 p-8 transition-colors duration-500 hover:bg-graphite md:p-10">
              <span className="t-label text-dim transition-colors group-hover:text-accent">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="t-h3 mt-8">{p.title}</h3>
              <p className="t-body mt-3">{p.body}</p>
            </div>
          ))}
          <div className="flex flex-col justify-between gap-8 bg-ink/90 p-8 md:p-10">
            <span className="t-label text-dim">Prefer puzzles?</span>
            <Link to="/challenges/cryptic" className="group font-display text-3xl font-semibold uppercase leading-none tracking-[-0.04em] text-bone transition-colors hover:text-accent">
              Cryptic track <span className="inline-block transition-transform duration-500 group-hover:translate-x-2">→</span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Flow() {
  const steps = [
    { k: 'Receive', b: 'The day’s level is released on the Sch1z0 Discord.' },
    { k: 'Recon', b: 'Read carefully. Enumerate. Understand the system before touching it.' },
    { k: 'Exploit', b: 'Form a hypothesis, test it, iterate. Tools help; thinking wins.' },
    { k: 'Capture', b: 'Find the flag and submit it as the level instructs.' },
    { k: 'Discuss', b: 'Compare approaches with the community once it’s fair to do so.' },
  ]
  return (
    <section className="section-y relative">
      <div className="container-x">
        <Reveal>
          <SectionLabel index="03">The loop</SectionLabel>
        </Reveal>
        <Reveal className="mt-12 grid gap-4 md:grid-cols-5" selector="[data-step]">
          {steps.map((s, i) => (
            <div key={s.k} data-step className="relative rounded-2xl border border-line bg-ink/70 p-6 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <span className="t-label text-accent">{String(i + 1).padStart(2, '0')}</span>
                {i < steps.length - 1 ? <Minus className="h-4 w-4 text-dim" /> : <Check className="h-4 w-4 text-accent" />}
              </div>
              <h3 className="t-h2 mt-10 uppercase">{s.k}</h3>
              <p className="t-body mt-3 !text-[0.92rem]">{s.b}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

export default function CTF() {
  return (
    <>
      <title>CTF Levels — Sch1z0</title>
      <meta name="description" content="Daily Capture The Flag levels from Sch1z0: technical problem-solving, progressive difficulty and learning through experimentation. Play on Discord." />
      <PageHero
        index="02.1"
        label={`${track.code} — Daily CTF levels`}
        title={['Think.', 'Exploit.', 'Discover.']}
        accentLine={1}
        lead={track.summary}
      >
        <Button href={track.cta.href} size="lg" icon={<DiscordIcon size={18} />} cursor="Play">
          {track.cta.label}
        </Button>
        <Button href="/challenges/cryptic" size="lg" variant="ghost">
          Cryptic track
        </Button>
      </PageHero>
      <div className="relative bg-gradient-to-b from-transparent via-ink/80 to-ink">
        <Console />
        <Pillars />
        <Flow />
        <NextPage to="/challenges/cryptic" label="Cryptic hunt" index="02.2" />
      </div>
    </>
  )
}
