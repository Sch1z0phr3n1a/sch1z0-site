import { useRef, useState, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { gsap, useGSAP } from '../../lib/gsap'
import { useFinePointer, useReducedMotion } from '../../hooks/useMediaQuery'
import { SITE } from '../../data/site'
import { TRACKS } from '../../data/challenges'
import { hasVerifiedMembers, visibleMembers } from '../../data/members'
import SplitText from '../../components/animations/SplitText'
import Reveal from '../../components/animations/Reveal'
import ScrollVelocity from '../../components/reactbits/ScrollVelocity'
import RotatingText from '../../components/reactbits/RotatingText'
import Button from '../../components/ui/Button'
import SectionLabel from '../../components/ui/SectionLabel'
import ScrubText from '../../components/sections/ScrubText'
import FinalCTA from '../../components/sections/FinalCTA'
import ContactLine from '../../components/sections/ContactLine'
import MemberCard from '../../components/cards/MemberCard'
import { CipherVisual, DailyVisual, NetworkVisual } from '../../components/cards/Visuals'
import { cn } from '../../lib/utils'

function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  useGSAP(
    () => {
      if (reduced) return
      gsap.from('.hero-meta', { y: 20, opacity: 0, stagger: 0.08, duration: 1.2, delay: 0.9 })
      gsap.to('.hero-l1', { xPercent: -8, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true } })
      gsap.to('.hero-l2', { xPercent: 8, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true } })
      gsap.to('.hero-fade', { opacity: 0, y: -40, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: '60% top', scrub: true } })
    },
    { scope: ref, dependencies: [reduced] },
  )

  return (
    <section ref={ref} className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pb-8 pt-[calc(var(--nav-h)+2.5rem)]">
      <div className="container-x hero-fade flex items-start justify-between gap-6">
        <div className="hero-meta t-label text-mute">
          <span className="text-accent">●</span> Digital HQ
          <br />
          <span className="text-dim">Student-led cybersecurity collective</span>
        </div>
        <div className="hero-meta t-label hidden text-right text-mute md:block">
          <span className="inline-flex items-center justify-end gap-2">
            Daily
            <RotatingText texts={['CTF levels', 'Cryptic hunts', 'Cryptography', 'Forensics', 'Logic']} rotationInterval={2400} staggerDuration={0.02} mainClassName="text-accent" />
          </span>
          <br />
          <span className="text-dim">Unconventional problem-solving</span>
        </div>
      </div>

      <div className="container-x relative">
        <h1 className="t-mega uppercase" aria-label="Think different. Break patterns.">
          <span className="hero-l1 block">
            <SplitText as="span" trigger="mount" delay={0.35} lines={['Think different.']} className="block" />
          </span>
          <span className="hero-l2 block text-right">
            <SplitText as="span" trigger="mount" delay={0.6} lines={['Break patterns.']} className="block text-accent" />
          </span>
        </h1>
      </div>

      <div className="container-x hero-fade grid items-end gap-8 md:grid-cols-12">
        <p className="hero-meta t-lead md:col-span-5">{SITE.description}</p>
        <div className="hero-meta flex flex-wrap items-center gap-3 md:col-span-7 md:justify-end">
          <Button href="/challenges" size="lg">
            Explore the challenges
          </Button>
          <Button href="/about" size="lg" variant="ghost">
            About Sch1z0
          </Button>
        </div>
      </div>

      <div className="hero-meta pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 lg:flex" aria-hidden>
        <span className="t-label !text-[0.6rem] text-dim">Scroll</span>
        <span className="relative h-12 w-px overflow-hidden bg-line">
          <span className="animate-scroll-cue absolute inset-x-0 top-0 h-1/2 bg-accent" />
        </span>
      </div>
    </section>
  )
}

const MARQUEE = ['Capture the flag', 'Cryptic hunts', 'Daily challenges', 'Cryptography', 'Forensics', 'Reverse engineering', 'Logic', 'Lateral thinking']

function Intro() {
  const facts = [
    { k: 'Student-led', v: 'Built and run by students, for anyone curious enough to dig in.' },
    { k: 'Expert-headed', v: 'Led by top CTF and cryptic hunt players who set the bar for every level.' },
    { k: 'Unconventional', v: 'Lateral thinking is a skill. We train it every single day.' },
  ]
  return (
    <section className="section-y relative">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Reveal>
            <SectionLabel index="01">Introduction</SectionLabel>
          </Reveal>
        </div>
        <div className="lg:col-span-8">
          <SplitText lines={['Not just another', 'cybersecurity', 'community.']} className="t-h1 uppercase" lineClassName={(i) => (i === 2 ? 'text-accent' : undefined)} />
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

/** Editorial index: big typographic rows; the visual follows the cursor on hover (desktop). */
function WhatWeDo() {
  const items: { n: string; title: string; body: string; tags: string[]; visual: ReactNode; to: string }[] = [
    { n: '01', title: 'Capture the Flag', body: 'Exploit deliberately vulnerable systems, break weak crypto, dissect binaries and files. Real security skills, practised legally.', tags: ['Web', 'Crypto', 'Forensics', 'Rev', 'Misc'], visual: <NetworkVisual />, to: '/challenges/ctf' },
    { n: '02', title: 'Cryptic Hunts', body: 'Multi-layered puzzle trails where every clue hides a story. Decode, interpret, research, and leap, but only when the logic holds.', tags: ['Ciphers', 'OSINT', 'Wordplay', 'Lateral thinking'], visual: <CipherVisual />, to: '/challenges/cryptic' },
    { n: '03', title: 'Daily Challenges', body: 'A new CTF level and a new cryptic hunt level, every day. Consistency compounds: show up, solve, discuss, repeat.', tags: ['Daily CTF', 'Daily cryptic', 'Community'], visual: <DailyVisual />, to: '/challenges' },
  ]
  const fine = useFinePointer()
  const reduced = useReducedMotion()
  const [active, setActive] = useState<number | null>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 160, damping: 22 })
  const sy = useSpring(y, { stiffness: 160, damping: 22 })
  const follow = fine && !reduced

  return (
    <section className="section-y relative" onPointerMove={(e) => { x.set(e.clientX); y.set(e.clientY) }}>
      <div className="container-x">
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Reveal>
              <SectionLabel index="02">What we do</SectionLabel>
            </Reveal>
            <SplitText lines={['Three disciplines.', 'One mindset.']} className="t-h1 mt-6 uppercase" />
          </div>
          <Reveal className="max-w-sm">
            <p className="t-body">Every Sch1z0 activity trains the same muscle: seeing the pattern everyone else missed, then proving it.</p>
          </Reveal>
        </div>

        <Reveal as="ol" selector="li" className="border-b border-line">
          {items.map((it, i) => (
            <li key={it.n} className="border-t border-line">
              <Link
                to={it.to}
                onPointerEnter={() => setActive(i)}
                onPointerLeave={() => setActive(null)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                className="group grid items-baseline gap-4 py-10 md:grid-cols-[6rem_1fr_minmax(0,22rem)] md:gap-10 md:py-14"
              >
                <span className={cn('t-label transition-colors duration-500', active === i ? 'text-accent' : 'text-dim')}>{it.n}</span>
                <span className="flex items-baseline gap-4">
                  <span className={cn('font-display text-[clamp(2.4rem,6.5vw,6.2rem)] font-semibold uppercase leading-[0.9] tracking-[-0.05em] transition-all duration-700 ease-[var(--ease-expo)]', active === null ? 'text-bone' : active === i ? 'translate-x-3 text-bone' : 'text-bone/25')}>
                    {it.title}
                  </span>
                  <ArrowUpRight className={cn('hidden h-8 w-8 shrink-0 transition-all duration-500 md:block', active === i ? 'rotate-45 text-accent opacity-100' : 'opacity-0')} />
                </span>
                <span className="block">
                  <span className="t-body block !text-[0.95rem]">{it.body}</span>
                  <span className="t-label mt-4 block !text-[0.62rem] text-dim">{it.tags.join(' / ')}</span>
                </span>
              </Link>
            </li>
          ))}
        </Reveal>
      </div>

      {follow && (
        <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-30 hidden md:block" style={{ x: sx, y: sy }}>
          <AnimatePresence>
            {active !== null && (
              <motion.div
                key={active}
                initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="absolute h-60 w-60 -translate-x-1/2 -translate-y-1/2"
              >
                {items[active]!.visual}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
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
            <Reveal>
              <SectionLabel index="03">Daily challenges</SectionLabel>
            </Reveal>
            <SplitText lines={['Two ecosystems.', 'Every single day.']} className="t-h1 mt-6 uppercase" lineClassName={(i) => (i === 1 ? 'text-accent' : undefined)} />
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
                  <span className="t-label text-accent">{t.code}</span>
                  <span className="t-label text-dim">Daily</span>
                </div>
                <div className="my-10 h-44 w-44 opacity-70 transition-all duration-700 ease-[var(--ease-expo)] group-hover:scale-105 group-hover:opacity-100 md:h-52 md:w-52" aria-hidden>
                  {id === 'ctf' ? <NetworkVisual /> : <CipherVisual />}
                </div>
                <h3 className="t-h1 uppercase">{t.name}</h3>
                <p className="t-body mt-4 max-w-md">{t.summary}</p>
                <span className="t-label mt-10 inline-flex items-center gap-3 text-bone">
                  <span className="relative">
                    Enter track
                    <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100" />
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1.5" />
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
            <Reveal>
              <SectionLabel index="04">Members</SectionLabel>
            </Reveal>
            <SplitText lines={['The minds', 'behind Sch1z0.']} className="t-h1 mt-6 uppercase" />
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
      <title>Sch1z0 — Think Different. Break Patterns.</title>
      <meta name="description" content={SITE.description} />
      <Hero />
      <div className="relative overflow-hidden border-y border-line bg-ink/60 py-6 backdrop-blur-sm" aria-hidden>
        <ScrollVelocity
          texts={[MARQUEE.join('  ✺  ') + '  ✺  ']}
          velocity={40}
          numCopies={4}
          damping={50}
          stiffness={400}
          skewWithVelocity={6}
          fadeEdges
          className="px-4 font-display uppercase tracking-[-0.02em] text-bone/80"
          fontSize="clamp(1.5rem, 3.2vw, 2.6rem)"
          fontWeight={600}
        />
      </div>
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
