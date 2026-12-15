import { useRef } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import { DISCORD_URL, PRINCIPLES } from '../../data/site'
import PageHero from '../../components/ui/PageHero'
import SectionLabel from '../../components/ui/SectionLabel'
import Button from '../../components/ui/Button'
import SplitText from '../../components/animations/SplitText'
import Reveal from '../../components/animations/Reveal'
import DecryptedText from '../../components/animations/DecryptedText'
import ScrubText from '../../components/sections/ScrubText'
import FinalCTA from '../../components/sections/FinalCTA'
import { DiscordIcon } from '../../components/ui/Icons'

const SPECIALISMS = ['Capture The Flag', 'Daily CTF levels', 'Daily cryptic hunts', 'Cybersecurity challenges', 'Cryptography & puzzles', 'Logical reasoning', 'Unconventional problem-solving', 'Collaborative learning']

function Identity() {
  return (
    <section className="section-y relative">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Reveal>
            <SectionLabel index="01">Our identity</SectionLabel>
          </Reveal>
        </div>
        <div className="lg:col-span-8">
          <SplitText lines={['A student-led', 'cybersecurity', 'organisation.']} className="t-h1 uppercase" />
          <Reveal className="mt-10 grid gap-8 md:grid-cols-2">
            <p className="t-lead">
              Sch1z0 specialises in Capture The Flag competitions, cryptic hunts and the kind of unconventional problem-solving that sits between them.
            </p>
            <p className="t-body">
              We’re headed by some of the best CTF and cryptic hunt players in the country, and we exist to bring together curious, capable people who enjoy solving difficult problems, exploring cybersecurity and continuously developing their skills.
            </p>
          </Reveal>
          <Reveal className="mt-14 flex flex-wrap gap-2" selector="li">
            <ul className="contents">
              {SPECIALISMS.map((s) => (
                <li key={s} className="rounded-full border border-line-strong px-4 py-2 font-display text-[0.95rem] text-mist transition-colors duration-300 hover:border-accent hover:text-bone">
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Mission() {
  return (
    <section className="section-y relative border-y border-line bg-graphite/70 backdrop-blur-sm">
      <div className="container-x">
        <Reveal>
          <SectionLabel index="02">Our mission</SectionLabel>
        </Reveal>
        <ScrubText
          className="mt-12 max-w-[22ch] font-display text-[clamp(2rem,5vw,4.6rem)] font-medium leading-[1.02] tracking-[-0.035em]"
          highlight={['curiosity', 'technical', 'thinking', 'together']}
          text="Encourage curiosity. Develop technical thinking. Bring together everyone drawn to cybersecurity, CTFs and cryptic problem-solving."
        />
      </div>
    </section>
  )
}

function Philosophy() {
  const ref = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      if (reduced) return
      const mm = gsap.matchMedia()
      mm.add('(min-width: 1024px)', () => {
        const el = track.current!
        const distance = () => el.scrollWidth - window.innerWidth
        gsap.to(el, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top top', end: () => '+=' + distance(), scrub: 0.8, pin: true, invalidateOnRefresh: true },
        })
        gsap.fromTo('.ph-progress', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: () => '+=' + distance(), scrub: true } })
      })
      return () => mm.revert()
    },
    { scope: ref, dependencies: [reduced] },
  )

  return (
    <section ref={ref} className="relative overflow-hidden py-24 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:py-0">
      <div className="container-x mb-12 flex items-end justify-between gap-6 lg:mb-14">
        <div>
          <Reveal>
            <SectionLabel index="03">Our philosophy</SectionLabel>
          </Reveal>
          <SplitText lines={['Four principles.']} className="t-h1 mt-6 uppercase" />
        </div>
        <div className="hidden w-60 lg:block">
          <div className="t-label mb-3 text-dim">Scroll to traverse</div>
          <div className="h-px bg-line">
            <div className="ph-progress h-px origin-left bg-accent" />
          </div>
        </div>
      </div>
      <div ref={track} className="flex flex-col gap-5 px-[var(--gutter)] lg:w-max lg:flex-row lg:gap-6">
        {PRINCIPLES.map((p) => (
          <article key={p.id} className="group relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-[26px] border border-line bg-charcoal/90 p-8 backdrop-blur-sm transition-colors duration-500 hover:border-accent/50 md:p-10 lg:h-[60vh] lg:w-[min(560px,40vw)]">
            <div className="flex items-start justify-between">
              <span className="font-display text-[5.5rem] font-semibold leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_rgba(255,67,40,0.7)] transition-colors duration-500 group-hover:text-accent">
                {p.id}
              </span>
              <span className="t-label mt-3 text-dim">Principle</span>
            </div>
            <div>
              <h3 className="font-display text-[clamp(2.2rem,4vw,3.6rem)] font-semibold uppercase leading-[0.92] tracking-[-0.045em]">{p.title}</h3>
              <div className="mt-2 font-display text-[clamp(1.3rem,2vw,1.8rem)] tracking-[-0.03em] text-mute">
                over <DecryptedText text={p.over} className="text-mist line-through decoration-accent decoration-2" />
              </div>
              <p className="t-body mt-6 max-w-md">{p.body}</p>
            </div>
          </article>
        ))}
        <div className="hidden w-[10vw] shrink-0 lg:block" aria-hidden />
      </div>
    </section>
  )
}

function Approach() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  useGSAP(
    () => {
      if (reduced) return
      gsap.fromTo('.ap-line', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 70%', end: 'bottom 60%', scrub: true } })
    },
    { scope: ref, dependencies: [reduced] },
  )
  const steps = [
    { k: 'Daily challenges', b: 'A new CTF level and a new cryptic hunt level every day. Small, consistent reps build real intuition, and progressive difficulty keeps raising the ceiling.' },
    { k: 'Collaborative learning', b: 'Solving is better together. We discuss approaches, trade hints responsibly and break down solutions so the whole community levels up.' },
    { k: 'Community-driven', b: 'Sch1z0 is shaped by the people in it: their questions, their ideas, their weird and wonderful ways of seeing a problem.' },
  ]
  return (
    <section className="section-y relative">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--nav-h)+3rem)]">
            <Reveal>
              <SectionLabel index="04">Our approach</SectionLabel>
            </Reveal>
            <SplitText lines={['How we', 'actually work.']} className="t-h1 mt-6 uppercase" />
            <Reveal className="mt-10">
              <Button href={DISCORD_URL} icon={<DiscordIcon size={16} />}>
                See it in action
              </Button>
            </Reveal>
          </div>
        </div>
        <div ref={ref} className="relative lg:col-span-7">
          <div className="absolute bottom-0 left-[11px] top-0 w-px bg-line" aria-hidden>
            <div className="ap-line h-full w-px origin-top bg-accent" />
          </div>
          <ol className="space-y-20">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.k} className="relative pl-14">
                <span className="absolute left-0 top-1 flex h-6 w-6 items-center justify-center rounded-full border border-accent bg-ink" aria-hidden>
                  <span className="h-2 w-2 rounded-full bg-accent" />
                </span>
                <div className="t-label text-dim">Step {String(i + 1).padStart(2, '0')}</div>
                <h3 className="t-h2 mt-3 uppercase">{s.k}</h3>
                <p className="t-lead mt-4">{s.b}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export default function About() {
  return (
    <>
      <title>About — Sch1z0</title>
      <meta name="description" content="Sch1z0 is a student-led cybersecurity organisation specialising in CTFs, cryptic hunts and unconventional problem-solving. Our identity, mission, philosophy and approach." />
      <PageHero
        index="01"
        label="About Sch1z0"
        title={['Built on curiosity.', 'Driven by discovery.']}
        accentLine={1}
        lead="An independent, student-led cybersecurity collective. We exist for people who see a locked door and immediately start thinking about the hinges."
      />
      <div className="relative bg-gradient-to-b from-transparent via-ink/80 to-ink">
        <Identity />
        <Mission />
        <Philosophy />
        <Approach />
        <FinalCTA title={['Curious?', 'Good.', 'Come solve.']} />
      </div>
    </>
  )
}
