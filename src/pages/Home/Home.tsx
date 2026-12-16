import { useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { gsap, useGSAP } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import { SITE } from '../../data/site'
import { DAY, OVERHEARD } from '../../data/lively'
import { hasVerifiedMembers, visibleMembers } from '../../data/members'
import SplitText from '../../components/animations/SplitText'
import Reveal from '../../components/animations/Reveal'
import Button from '../../components/ui/Button'
import Marker from '../../components/ui/Marker'
import FinalCTA from '../../components/sections/FinalCTA'
import ContactLine from '../../components/sections/ContactLine'
import MemberCard from '../../components/cards/MemberCard'
import Terminal from '../../components/home/Terminal'
import ClueCard from '../../components/home/ClueCard'
import Countdown from '../../components/home/Countdown'
import LevelArchive from '../../components/home/LevelArchive'

function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  useGSAP(
    () => {
      if (reduced) return
      gsap.from('.hero-meta', { opacity: 0, y: 8, duration: 0.7, delay: 0.45, ease: 'power2.out' })
    },
    { scope: ref, dependencies: [reduced] },
  )
  const facts = [
    { k: 'Members', v: SITE.memberCount },
    { k: 'Tracks', v: 'CTF + cryptic' },
    { k: 'Lives on', v: 'Discord' },
  ]

  return (
    <section ref={ref} className="relative flex min-h-[100svh] flex-col pb-10 pt-[calc(var(--nav-h)+1.5rem)]">
      <div className="container-x hero-meta">
        <Marker n="00" note="est. by students, run at night">Sch1z0</Marker>
      </div>

      <div className="container-x mt-auto pt-20">
        <SplitText
          as="h1"
          trigger="mount"
          delay={0.1}
          lines={['Puzzles for', 'people who read', 'the source']}
          className="t-mega max-w-[13ch]"
          lineClassName={(i) => (i === 2 ? 'text-accent-soft' : undefined)}
        />
      </div>

      <div className="container-x hero-meta mt-12 grid items-end gap-10 md:mt-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="t-lead max-w-lg">
            Sch1z0 is a student-run club for CTF players and cryptic hunters. Two new levels go up on the server every night, and the warm-up below works right here in your browser.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href="#warmup" size="lg">Try the warm-up</Button>
            <Button href="/challenges" size="lg" variant="ghost">How levels work</Button>
          </div>
        </div>
        <div className="grid gap-8 border-t border-line-strong pt-6 sm:grid-cols-[auto_1fr] sm:gap-12 lg:col-span-6">
          <Countdown />
          <dl className="grid grid-cols-3 gap-4 self-end">
            {facts.map((f) => (
              <div key={f.k}>
                <dt className="t-label text-mute">{f.k}</dt>
                <dd className="mt-2 font-mono text-[0.92rem] text-bone">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

function Warmup() {
  return (
    <section id="warmup" className="section-y relative scroll-mt-[var(--nav-h)]">
      <div className="container-x">
        <Marker n="01" note="no account needed">Warm-up</Marker>
        <div className="mb-12 mt-12 grid gap-6 lg:grid-cols-12">
          <h2 className="t-h1 lg:col-span-7">Solve one before you join</h2>
          <p className="t-body self-end lg:col-span-4 lg:col-start-9">
            Two tiny levels, one of each kind. The terminal hides a flag in a picture of a cat. The clue next to it is one thirteen-step shuffle away from its answer.
          </p>
        </div>
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Terminal />
          </div>
          <div className="lg:col-span-4">
            <ClueCard />
          </div>
        </div>
      </div>
    </section>
  )
}

function Archive() {
  return (
    <section className="section-y relative">
      <div className="container-x">
        <Marker n="02" note="sample levels">Archive</Marker>
        <h2 className="t-h1 mb-12 mt-12 max-w-[18ch]">What a week of levels looks like</h2>
        <LevelArchive />
      </div>
    </section>
  )
}

function Night() {
  return (
    <section className="section-y relative">
      <div className="container-x">
        <Marker n="03" note="times in IST">A night on the server</Marker>
        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <h2 className="t-h1 lg:col-span-4">From drop to writeup</h2>
          <Reveal as="ol" selector="li" className="lg:col-span-8">
            {DAY.map((d) => (
              <li key={d.t} className="grid grid-cols-[4.5rem_1fr] gap-6 border-t border-line py-6 last:border-b md:grid-cols-[6rem_12rem_1fr]">
                <span className="font-mono text-[0.95rem] text-accent-soft">{d.t}</span>
                <span className="font-display text-[1.15rem] font-medium text-bone [font-stretch:110%]">{d.title}</span>
                <span className="t-body col-start-2 md:col-start-auto">{d.body}</span>
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/** The two tracks, described by what actually turns up in them. */
function Tracks() {
  const tracks = [
    { n: 'A', title: 'Capture the flag', to: '/challenges/ctf', body: 'Break something that was built to be broken, then prove it with a flag.', shows: ['A web app with one bad assumption', 'A binary that lies about what it does', 'Crypto that someone rolled themselves', 'A disk image with a deleted folder'] },
    { n: 'B', title: 'Cryptic hunts', to: '/challenges/cryptic', body: 'Follow a trail of clues where the answer is a word, a place or a name.', shows: ['A photo with the answer in the background', 'A poem that is also a cipher', 'A website with a page nobody links to', 'A song title, a date and a postcode'] },
  ]
  return (
    <section className="section-y relative">
      <div className="container-x">
        <Marker n="04" note="two tracks">What turns up</Marker>
        <Reveal as="ol" selector="li" className="mt-12 grid border-l border-t border-line md:grid-cols-2">
          {tracks.map((t) => (
            <li key={t.n} className="border-b border-r border-line">
              <Link to={t.to} className="group flex h-full flex-col p-6 transition-colors duration-200 hover:bg-bone/[0.03] md:p-10">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[0.8rem] text-mute">track {t.n}</span>
                  <ArrowUpRight className="h-5 w-5 text-mute transition-colors group-hover:text-accent-soft" strokeWidth={1.5} aria-hidden />
                </div>
                <h3 className="t-display mt-12 !text-[clamp(2rem,4vw,3.6rem)]">{t.title}</h3>
                <p className="t-body mt-4 max-w-md">{t.body}</p>
                <ul className="mt-8 border-t border-line">
                  {t.shows.map((s) => (
                    <li key={s} className="flex gap-4 border-b border-line py-3 text-[0.95rem] text-mist">
                      <span className="font-mono text-accent-soft">→</span>
                      {s}
                    </li>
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

function Overheard() {
  return (
    <section className="section-y relative">
      <div className="container-x">
        <Marker n="06" note="paraphrased, lovingly">Overheard in #general</Marker>
        <Reveal as="ul" selector="li" className="mt-12 grid gap-x-12 md:grid-cols-2">
          {OVERHEARD.map((q) => (
            <li key={q} className="border-t border-line py-6 font-display text-[clamp(1.25rem,2vw,1.8rem)] font-medium leading-snug text-bone [font-stretch:108%]">
              <span className="mr-3 font-mono text-[0.9rem] text-mute">&gt;</span>
              {q}
            </li>
          ))}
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
        <Marker n="05" note="core team">Members</Marker>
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
      <title>Sch1z0: puzzles for people who read the source</title>
      <meta name="description" content={SITE.description} />
      <Hero />
      <div className="relative bg-ink/80">
        <Warmup />
        <Archive />
        <Night />
        <Tracks />
        <MembersPreview />
        <Overheard />
        <FinalCTA />
        <div className="container-x pb-24">
          <ContactLine />
        </div>
      </div>
    </>
  )
}
