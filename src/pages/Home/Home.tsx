import { useRef, useState, type ComponentType } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Elevator, Terminal, Vault } from '@lucasmarkes/hairline/react'
import { gsap, useGSAP } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import { SITE } from '../../data/site'
import { TRACKS } from '../../data/challenges'
import { hasVerifiedMembers, visibleMembers } from '../../data/members'
import SplitText from '../../components/animations/SplitText'
import Reveal from '../../components/animations/Reveal'
import Button from '../../components/ui/Button'
import ScrubText from '../../components/sections/ScrubText'
import FinalCTA from '../../components/sections/FinalCTA'
import ContactLine from '../../components/sections/ContactLine'
import MemberCard from '../../components/cards/MemberCard'
import { cn } from '../../lib/utils'

function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  useGSAP(
    () => {
      if (reduced) return
      gsap.from('.hero-meta', { y: 12, opacity: 0, stagger: 0.08, duration: 0.9, delay: 0.8, ease: 'expo.out' })
    },
    { scope: ref, dependencies: [reduced] },
  )

  return (
    <section ref={ref} className="relative flex min-h-[100svh] flex-col justify-end gap-14 pb-12 pt-[calc(var(--nav-h)+2.5rem)] md:gap-20">
      <div className="container-x relative">
        <h1 className="t-mega uppercase" aria-label="Think different. Break patterns.">
          <SplitText as="span" trigger="mount" delay={0.3} lines={['Think different.']} className="block" />
          <SplitText as="span" trigger="mount" delay={0.5} lines={['Break patterns.']} className="block text-right text-accent-soft" />
        </h1>
      </div>

      <div className="container-x grid items-end gap-8 md:grid-cols-12">
        <p className="hero-meta t-lead max-w-md md:col-span-6">A student-led cybersecurity collective running daily CTF levels and cryptic hunts.</p>
        <div className="hero-meta flex flex-wrap items-center gap-3 md:col-span-6 md:justify-end">
          <Button href="/challenges" size="lg">
            Explore the challenges
          </Button>
          <Button href="/about" size="lg" variant="ghost">
            About Sch1z0
          </Button>
        </div>
      </div>
    </section>
  )
}

function Intro() {
  const facts = [
    { k: `${SITE.memberCount} members`, v: 'Players across CTF and cryptic hunts, and the number keeps growing.' },
    { k: 'Student-led', v: 'Built and run by students, for anyone curious enough to dig in.' },
    { k: 'Expert-headed', v: 'Led by top CTF and cryptic hunt players who set the bar for every level.' },
    { k: 'Unconventional', v: 'Lateral thinking is a skill. We train it every single day.' },
  ]
  return (
    <section className="section-y relative">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-8 lg:col-start-5">
          <SplitText lines={['Not just another', 'cybersecurity', 'community.']} className="t-h1" lineClassName={(i) => (i === 2 ? 'text-accent-soft' : undefined)} />
          <ScrubText
            className="mt-12 font-display text-[clamp(1.35rem,2.4vw,2.2rem)] leading-[1.28] tracking-[-0.02em] text-bone"
            text="Sch1z0 is a student-led collective headed by some of the best CTF and cryptic hunt players in the country. We gather curious, capable people who enjoy hard problems, and we approach cybersecurity the unconventional way: question everything, reason carefully, and solve together."
          />
          <Reveal as="dl" className="mt-16" selector="[data-fact]">
            {facts.map((f) => (
              <div key={f.k} data-fact className="grid gap-2 border-t border-line py-6 last:border-b md:grid-cols-[14rem_1fr] md:gap-8">
                <dt className="font-display text-lg tracking-[-0.01em] text-bone">{f.k}</dt>
                <dd className="t-body">{f.v}</dd>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/** Editorial index: big typographic rows beside one Hairline figure that changes with the row in focus. */
function WhatWeDo() {
  const items: { n: string; title: string; body: string; tags: string[]; Figure: ComponentType<{ className?: string; label?: string }>; figure: string; to: string }[] = [
    { n: '01', title: 'Capture the Flag', body: 'Exploit deliberately vulnerable systems, break weak crypto, dissect binaries and files. Real security skills, practised legally.', tags: ['Web', 'Crypto', 'Forensics', 'Rev', 'Misc'], Figure: Terminal, figure: 'A terminal window; move the pointer to scroll its history', to: '/challenges/ctf' },
    { n: '02', title: 'Cryptic Hunts', body: 'Multi-layered puzzle trails where every clue hides a story. Decode, interpret, research, and leap, but only when the logic holds.', tags: ['Ciphers', 'OSINT', 'Wordplay', 'Lateral thinking'], Figure: Vault, figure: 'A vault door; the pointer turns the dial until the bolts draw back', to: '/challenges/cryptic' },
    { n: '03', title: 'Daily Challenges', body: 'A new CTF level and a new cryptic hunt level, every day. Consistency compounds: show up, solve, discuss, repeat.', tags: ['Daily CTF', 'Daily cryptic', 'Community'], Figure: Elevator, figure: 'Four floors and a lift; the pointer picks the level', to: '/challenges' },
  ]
  const [active, setActive] = useState(0)
  const Current = items[active]!.Figure

  return (
    <section className="section-y relative">
      <div className="container-x">
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SplitText lines={['Three disciplines.', 'One mindset.']} className="t-h1" />
          <Reveal className="max-w-sm">
            <p className="t-body">Every Sch1z0 activity trains the same muscle: seeing the pattern everyone else missed, then proving it.</p>
          </Reveal>
        </div>

        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal as="ol" selector="li" className="border-b border-line lg:col-span-7">
            {items.map((it, i) => (
              <li key={it.n} className="border-t border-line">
                <Link
                  to={it.to}
                  onPointerEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group grid gap-4 py-10 md:grid-cols-[4rem_minmax(0,1fr)] md:gap-8 md:py-12"
                >
                  <span className={cn('t-mono pt-3 transition-colors duration-300', active === i ? 'text-accent-soft' : 'text-mute')}>{it.n}</span>
                  <span className="block min-w-0">
                    <span className={cn('block font-display text-[clamp(2.2rem,5vw,4.6rem)] font-semibold leading-[0.95] tracking-[-0.045em] transition-colors duration-300', active === i ? 'text-bone' : 'text-bone/35 group-hover:text-bone/70')}>
                      {it.title}
                    </span>
                    <span className="t-body mt-5 block max-w-xl">{it.body}</span>
                    <span className="t-label mt-4 block text-mute">{it.tags.join(', ')}</span>
                  </span>
                </Link>
              </li>
            ))}
          </Reveal>
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-[calc(var(--nav-h)+2rem)]">
              <Current key={active} className="w-full" label={items[active]!.figure} />
              <p className="t-label mt-4 text-mute">{items[active]!.figure}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/** The two daily tracks as a split editorial spread: no cards, equal weight. */
function DailyPreview() {
  return (
    <section className="section-y relative">
      <div className="container-x">
        <div className="mb-16 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SplitText lines={['Two ecosystems.', 'Every single day.']} className="t-h1" lineClassName={(i) => (i === 1 ? 'text-accent-soft' : undefined)} />
          </div>
          <Reveal className="flex flex-col justify-end lg:col-span-5">
            <p className="t-lead">Daily CTF levels and daily cryptic hunt levels are the twin engines of Sch1z0. Both carry equal weight.</p>
          </Reveal>
        </div>
        <Reveal className="grid border-y border-line md:grid-cols-2">
          {(['ctf', 'cryptic'] as const).map((id, i) => {
            const t = TRACKS[id]
            return (
              <Link key={id} to={t.route} className={cn('group relative flex flex-col py-12 md:px-12 md:py-16', i === 0 ? 'md:pl-0' : 'border-t border-line md:border-l md:border-t-0 md:pr-0')}>
                <div className="flex items-center justify-between">
                  <span className="t-mono text-accent-soft">{t.code}</span>
                  <span className="t-label text-mute">Daily</span>
                </div>
                <h3 className="t-h1 mt-16 transition-colors duration-300 group-hover:text-accent-soft">{t.name}</h3>
                <p className="t-body mt-4 max-w-md">{t.summary}</p>
                <span className="mt-10 inline-flex items-center gap-3 font-display text-bone">
                  <span className="underline decoration-line-strong underline-offset-[6px] transition-colors duration-300 group-hover:decoration-accent">Enter the {t.name} track</span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-mute" strokeWidth={1.75} aria-hidden />
                </span>
              </Link>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}

/** Only shown once verified member profiles exist. */
function MembersPreview() {
  const navigate = useNavigate()
  if (!hasVerifiedMembers()) return null
  const featured = visibleMembers()
    .filter((m) => !m.placeholder && (m.categories.includes('leadership') || m.categories.includes('core')))
    .slice(0, 4)
  if (!featured.length) return null
  return (
    <section className="section-y relative">
      <div className="container-x">
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <SplitText lines={['The minds', 'behind Sch1z0.']} className="t-h1" />
          </div>
          <Reveal>
            <Button href="/members" variant="ghost">Full directory</Button>
          </Reveal>
        </div>
        <Reveal className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
          {featured.map((m, i) => (
            <MemberCard key={m.id} member={m} index={i} onOpen={() => navigate(`/members?member=${m.id}`)} />
          ))}
        </Reveal>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <title>Sch1z0: think different, break patterns</title>
      <meta name="description" content={SITE.description} />
      <Hero />
      <div className="relative bg-gradient-to-b from-ink/40 via-ink/85 to-ink">
        <Intro />
        <WhatWeDo />
        <DailyPreview />
        <MembersPreview />
        <FinalCTA />
        <div className="container-x pb-24">
          <ContactLine />
        </div>
      </div>
    </>
  )
}
