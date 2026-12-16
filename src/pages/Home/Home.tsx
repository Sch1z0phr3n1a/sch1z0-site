import { useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { gsap, useGSAP } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import { SITE } from '../../data/site'
import { TRACKS } from '../../data/challenges'
import { hasVerifiedMembers, visibleMembers } from '../../data/members'
import SplitText from '../../components/animations/SplitText'
import Reveal from '../../components/animations/Reveal'
import Button from '../../components/ui/Button'
import Marker from '../../components/ui/Marker'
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
      gsap.from('.hero-meta', { opacity: 0, duration: 0.8, delay: 0.5, ease: 'power2.out' })
    },
    { scope: ref, dependencies: [reduced] },
  )
  const spec = [
    { k: 'Members', v: SITE.memberCount },
    { k: 'CTF level', v: '1 / day' },
    { k: 'Cryptic level', v: '1 / day' },
    { k: 'Run by', v: 'Students' },
    { k: 'Lives on', v: 'Discord' },
  ]

  return (
    <section ref={ref} className="relative flex min-h-[100svh] flex-col pb-10 pt-[calc(var(--nav-h)+1.5rem)]">
      <div className="container-x hero-meta">
        <Marker n="00" note="student-led cybersecurity">Sch1z0</Marker>
      </div>

      <div className="container-x mt-auto pt-24">
        <SplitText as="h1" trigger="mount" delay={0.15} lines={['Capture flags.', 'Crack hunts.', 'Every day.']} className="t-mega max-w-[14ch]" lineClassName={(i) => (i === 2 ? 'text-accent-soft' : undefined)} />
      </div>

      <div className="container-x hero-meta mt-12 grid items-end gap-10 md:mt-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="t-lead max-w-md">A student-led cybersecurity club. One new CTF level and one new cryptic hunt level, posted every day.</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href="/challenges" size="lg">See the challenges</Button>
            <Button href="/about" size="lg" variant="ghost">About</Button>
          </div>
        </div>
        <dl className="grid grid-cols-2 border-t border-line-strong sm:grid-cols-5 lg:col-span-7">
          {spec.map((s) => (
            <div key={s.k} className="border-b border-line py-4 pr-4 sm:border-b-0 sm:border-r sm:pl-4 sm:first:pl-0 sm:last:border-r-0">
              <dt className="t-label text-mute">{s.k}</dt>
              <dd className="t-mono mt-2 !text-[0.95rem] text-bone">{s.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function Intro() {
  return (
    <section className="section-y relative">
      <div className="container-x">
        <Marker n="01" note="who we are">About</Marker>
        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          <h2 className="t-h1 lg:col-span-6">A club for people who like hard problems.</h2>
          <div className="space-y-6 lg:col-span-5 lg:col-start-8">
            <p className="t-lead text-bone">
              Sch1z0 is run by students and led by experienced CTF and cryptic hunt players. Every day there is a new CTF level and a new cryptic level waiting on the server.
            </p>
            <p className="t-body">
              Nobody needs a background to start. Pick up a level, get stuck, ask in the channel, and work it out with the people around you. The next day, there is another one.
            </p>
            <Button href="/community" variant="text">How to join</Button>
          </div>
        </div>
      </div>
    </section>
  )
}

/** The three disciplines as a ruled index: number, name, what it involves, where to go. */
function WhatWeDo() {
  const items = [
    { n: '01', title: 'Capture the Flag', body: 'Exploit deliberately vulnerable systems, break weak crypto, dissect binaries and files. Real security skills, practised legally.', tags: ['Web', 'Crypto', 'Forensics', 'Rev', 'Misc'], to: '/challenges/ctf' },
    { n: '02', title: 'Cryptic Hunts', body: 'Multi-layered puzzle trails where every clue hides a story. Decode, interpret, research, and leap only when the logic holds.', tags: ['Ciphers', 'OSINT', 'Wordplay', 'Lateral'], to: '/challenges/cryptic' },
    { n: '03', title: 'Daily Levels', body: 'A new CTF level and a new cryptic level every day. Show up, solve, discuss, repeat.', tags: ['Daily CTF', 'Daily cryptic'], to: '/challenges' },
  ]
  return (
    <section className="section-y relative">
      <div className="container-x">
        <Marker n="02" note="three tracks">What we do</Marker>
        <Reveal as="ol" selector="li" className="mt-14 grid border-l border-t border-line md:grid-cols-3">
          {items.map((it) => (
            <li key={it.n} className="border-b border-r border-line">
              <Link to={it.to} className="group flex h-full min-h-[22rem] flex-col p-6 transition-colors duration-200 hover:bg-bone/[0.03] md:p-8">
                <div className="flex items-center justify-between">
                  <span className="t-mono text-mute group-hover:text-accent-soft">{it.n}</span>
                  <ArrowUpRight className="h-5 w-5 text-mute transition-colors group-hover:text-accent-soft" strokeWidth={1.5} aria-hidden />
                </div>
                <h3 className="t-h2 mt-auto pt-16">{it.title}</h3>
                <p className="t-body mt-4">{it.body}</p>
                <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-1">
                  {it.tags.map((tag) => (
                    <li key={tag} className="t-mono text-mute">{tag}</li>
                  ))}
                </ul>
              </Link>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

/** The two daily tracks as a split editorial spread: no cards, equal weight. */
function DailyPreview() {
  return (
    <section className="section-y relative">
      <div className="container-x">
        <Marker n="03" note="posted daily">Daily</Marker>
        <div className="mb-14 mt-14 grid gap-8 lg:grid-cols-12">
          <h2 className="t-h1 lg:col-span-7">Two tracks, one level each, every day.</h2>
          <p className="t-body self-end lg:col-span-4 lg:col-start-9">CTF and cryptic hunts carry equal weight. Do one, or both.</p>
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
                <span className="t-label mt-10 inline-flex items-center gap-3 text-bone">
                  <span className="underline decoration-accent decoration-2 underline-offset-[6px]">Open the {t.name} track</span>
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
        <Marker n="04" note="core team">Members</Marker>
        <div className="mb-14 mt-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <h2 className="t-h1">The people running it.</h2>
          <Button href="/members" variant="ghost">Full directory</Button>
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
      <title>Sch1z0: capture flags, crack hunts, every day</title>
      <meta name="description" content={SITE.description} />
      <Hero />
      <div className="relative bg-ink/80">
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
