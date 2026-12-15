import { useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { gsap, useGSAP } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import { DISCORD_URL, SITE, SOCIALS } from '../../data/site'
import { hasVerifiedMembers, visibleMembers } from '../../data/members'
import SplitText from '../../components/animations/SplitText'
import Reveal from '../../components/animations/Reveal'
import ScrollVelocity from '../../components/reactbits/ScrollVelocity'
import RotatingText from '../../components/reactbits/RotatingText'
import DecryptedText from '../../components/animations/DecryptedText'
import Parallax from '../../components/animations/Parallax'
import Button from '../../components/ui/Button'
import SectionLabel from '../../components/ui/SectionLabel'
import { DiscordIcon, InstagramIcon } from '../../components/ui/Icons'
import ScrubText from '../../components/sections/ScrubText'
import StackedCards from '../../components/sections/StackedCards'
import ChallengeTracks from '../../components/sections/ChallengeTracks'
import FinalCTA from '../../components/sections/FinalCTA'
import MemberCard from '../../components/cards/MemberCard'
import { CipherVisual, DailyVisual, NetworkVisual } from '../../components/cards/Visuals'

function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  useGSAP(
    () => {
      if (reduced) return
      gsap.from('.hero-meta', { y: 20, opacity: 0, stagger: 0.08, duration: 1.2, delay: 0.9 })
      // the headline drifts apart as you scroll away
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
            <RotatingText
              texts={['CTF levels', 'Cryptic hunts', 'Cryptography', 'Forensics', 'Logic']}
              rotationInterval={2400}
              staggerDuration={0.02}
              mainClassName="text-accent"
            />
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
          <Button href={DISCORD_URL} size="lg" icon={<DiscordIcon size={18} />} cursor="Join">
            Enter the community
          </Button>
          <Button href="/about" size="lg" variant="ghost">
            Explore Sch1z0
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
            highlight={['student-led', 'unconventional', 'together']}
            text="Sch1z0 is a student-led collective headed by some of the best CTF and cryptic hunt players in the country. We gather curious, capable people who enjoy hard problems, and we approach cybersecurity the unconventional way: question everything, reason carefully, and solve together."
          />
          <Reveal className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
            {[
              { k: 'Student-led', v: 'Built and run by students, for anyone curious enough to dig in.' },
              { k: 'Expert-headed', v: 'Led by top CTF and cryptic hunt players who set the bar for every level.' },
              { k: 'Unconventional', v: 'Lateral thinking is a skill. We train it every single day.' },
            ].map((x) => (
              <div key={x.k} className="bg-ink/90 p-7">
                <div className="t-label text-accent">{x.k}</div>
                <p className="t-body mt-3">{x.v}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function WhatWeDo() {
  const items = [
    { n: '01', title: 'Capture the Flag', body: 'Exploit deliberately vulnerable systems, break weak crypto, dissect binaries and files. Real security skills, practised legally and relentlessly.', tags: ['Web', 'Crypto', 'Forensics', 'Rev', 'Misc'], visual: <NetworkVisual />, to: '/challenges/ctf' },
    { n: '02', title: 'Cryptic Hunts', body: 'Multi-layered puzzle trails where every clue hides a story. Decode, interpret, research, and leap, but only when the logic holds.', tags: ['Ciphers', 'OSINT', 'Wordplay', 'Lateral thinking'], visual: <CipherVisual />, to: '/challenges/cryptic' },
    { n: '03', title: 'Daily Challenges', body: 'A new CTF level and a new cryptic hunt level, every day, on our Discord. Consistency compounds: show up, solve, discuss, repeat.', tags: ['Daily CTF', 'Daily cryptic', 'Community'], visual: <DailyVisual />, to: '/challenges' },
  ]
  return (
    <section className="section-y relative">
      <div className="container-x">
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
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
        <StackedCards
          cards={items.map((it) => (
            <Link
              to={it.to}
              data-cursor="Explore"
              className="group grid min-h-[70svh] overflow-hidden rounded-[26px] border border-line bg-charcoal md:min-h-[540px] md:grid-cols-2"
            >
              <div className="flex flex-col justify-between p-8 md:p-12">
                <div className="flex items-center justify-between">
                  <span className="font-display text-6xl font-semibold tracking-[-0.06em] text-accent md:text-8xl">{it.n}</span>
                  <ArrowUpRight className="h-8 w-8 text-mute transition-all duration-500 group-hover:rotate-45 group-hover:text-accent" />
                </div>
                <div>
                  <h3 className="t-h1 uppercase">{it.title}</h3>
                  <p className="t-body mt-5 max-w-md">{it.body}</p>
                  <ul className="mt-7 flex flex-wrap gap-2">
                    {it.tags.map((t) => (
                      <li key={t} className="t-label rounded-full border border-line-strong px-3 py-1.5 !text-[0.62rem] text-mist">{t}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="relative hidden items-center justify-center border-l border-line bg-graphite p-10 md:flex">
                <div className="grid-bg absolute inset-0 opacity-50" />
                <div className="relative h-full max-h-[380px] w-full transition-transform duration-1000 ease-[var(--ease-expo)] group-hover:scale-105">{it.visual}</div>
              </div>
            </Link>
          ))}
        />
      </div>
    </section>
  )
}

function DailyPreview() {
  return (
    <section className="section-y relative">
      <div className="container-x">
        <div className="mb-14 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel index="03">Daily challenges</SectionLabel>
            </Reveal>
            <SplitText lines={['Two ecosystems.', 'Every single day.']} className="t-h1 mt-6 uppercase" lineClassName={(i) => (i === 1 ? 'text-accent' : undefined)} />
          </div>
          <Reveal className="flex flex-col justify-end gap-6 lg:col-span-5">
            <p className="t-lead">
              Daily CTF levels and daily cryptic hunt levels are the twin engines of Sch1z0. Both drop on our Discord. Both carry equal weight.
            </p>
          </Reveal>
        </div>
        <ChallengeTracks />
        <Reveal className="mt-10 flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-line px-6 py-5 md:px-8">
          <p className="t-mono text-mist">
            <DecryptedText text="Levels are released and played on Discord." />
          </p>
          <Button href={DISCORD_URL} variant="text" icon={<DiscordIcon size={16} />}>
            Play today’s levels
          </Button>
        </Reveal>
      </div>
    </section>
  )
}

function MembersPreview() {
  const navigate = useNavigate()
  const verified = hasVerifiedMembers()
  const featured = visibleMembers()
    .filter((m) => m.categories.includes('leadership') || m.categories.includes('core'))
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
          <Reveal className="flex max-w-sm flex-col items-start gap-6">
            <p className="t-body">
              {verified
                ? 'A collective of unconventional thinkers, curious minds and dedicated problem-solvers.'
                : 'Verified member profiles are being prepared. Slots below are placeholders until the team publishes them.'}
            </p>
            <Button href="/members" variant="ghost">
              Full directory
            </Button>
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

function CommunityPreview() {
  return (
    <section className="section-y relative">
      <div className="container-x">
        <Reveal>
          <SectionLabel index="05">Community</SectionLabel>
        </Reveal>
        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <a
              href={SOCIALS.discord.href}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Join"
              className="group noise relative flex min-h-[460px] flex-col justify-between overflow-hidden rounded-[26px] bg-accent p-8 text-ink md:p-12"
            >
              <Parallax speed={0.3} className="pointer-events-none absolute -right-16 -top-10 opacity-[0.13]">
                <DiscordIcon size={460} />
              </Parallax>
              <div className="relative flex items-center justify-between">
                <span className="t-label">Primary community platform</span>
                <ArrowUpRight className="h-9 w-9 transition-transform duration-700 ease-[var(--ease-expo)] group-hover:rotate-45" />
              </div>
              <div className="relative">
                <h2 className="t-display uppercase">
                  Enter the
                  <br />
                  server.
                </h2>
                <p className="mt-5 max-w-md text-[1.05rem] leading-relaxed text-ink/75">
                  Daily CTF levels, daily cryptic hunts, discussions and collaborative solving. It all happens on Discord.
                </p>
                <span className="mt-8 inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 font-display text-bone transition-colors group-hover:bg-graphite">
                  <DiscordIcon size={18} /> Join Sch1z0 on Discord <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </a>
          </Reveal>
          <Reveal className="lg:col-span-4">
            <a
              href={SOCIALS.instagram.href}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Follow"
              className="group relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-[26px] border border-line bg-charcoal p-8 transition-colors duration-500 hover:border-accent/50 md:p-10"
            >
              <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl transition-all duration-700 group-hover:bg-accent/25" />
              <div className="relative flex items-center justify-between">
                <InstagramIcon size={34} className="text-bone transition-colors group-hover:text-accent" />
                <ArrowUpRight className="h-7 w-7 text-mute transition-all duration-500 group-hover:rotate-45 group-hover:text-accent" />
              </div>
              <div className="relative">
                <div className="t-label text-mute">Instagram</div>
                <div className="t-h2 mt-3">{SOCIALS.instagram.handle}</div>
                <p className="t-body mt-3">Updates, announcements and glimpses of what we’re solving.</p>
                <span className="t-label mt-6 inline-block text-accent">Follow →</span>
              </div>
            </a>
          </Reveal>
        </div>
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
        <CommunityPreview />
        <FinalCTA />
      </div>
    </>
  )
}
