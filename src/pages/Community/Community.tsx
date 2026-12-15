import { useState } from 'react'
import { ArrowUpRight, Check, Copy, MessagesSquare, Puzzle, Flag, Users, Compass, GraduationCap, Repeat } from 'lucide-react'
import { CONTACT, MAILTO, SOCIALS } from '../../data/site'
import PageHero from '../../components/ui/PageHero'
import SectionLabel from '../../components/ui/SectionLabel'
import SplitText from '../../components/animations/SplitText'
import Reveal from '../../components/animations/Reveal'
import Parallax from '../../components/animations/Parallax'
import Marquee from '../../components/animations/Marquee'
import TiltCard from '../../components/ui/TiltCard'
import ContactLine from '../../components/sections/ContactLine'
import { DiscordIcon, InstagramIcon } from '../../components/ui/Icons'

const HIGHLIGHTS = [
  { icon: Flag, k: 'Daily CTF levels', v: 'A fresh technical challenge every day.' },
  { icon: Puzzle, k: 'Daily cryptic hunt levels', v: 'A new layered puzzle every day.' },
  { icon: MessagesSquare, k: 'Community discussions', v: 'Talk shop, share ideas, ask questions.' },
  { icon: Users, k: 'Collaborative problem-solving', v: 'Think out loud with people who get it.' },
  { icon: Compass, k: 'Cybersecurity exploration', v: 'Go down rabbit holes, together.' },
  { icon: GraduationCap, k: 'Learning together', v: 'Writeups, explanations and patient help.' },
  { icon: Repeat, k: 'Regular participation', v: 'Show up daily. Watch yourself improve.' },
]

function CopyInvite() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SOCIALS.discord.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      /* clipboard blocked: the link is still visible to copy manually */
    }
  }
  return (
    <button onClick={copy} className="group flex items-center gap-3 rounded-full border border-ink/20 bg-ink/10 py-2 pl-5 pr-2 font-mono text-[0.85rem] text-ink transition-colors hover:bg-ink/20" aria-label="Copy Discord invite link">
      {SOCIALS.discord.handle}
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-bone">
        {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
      </span>
      <span className="sr-only" aria-live="polite">{copied ? 'Copied' : ''}</span>
    </button>
  )
}

function DiscordFeature() {
  return (
    <section className="section-y relative">
      <div className="container-x">
        <Reveal>
          <SectionLabel index="01">Discord</SectionLabel>
        </Reveal>
        <Reveal className="mt-10" y={80}>
          <TiltCard max={4} className="rounded-[30px]">
            <div className="noise relative overflow-hidden rounded-[30px] bg-accent p-8 text-ink md:p-14 lg:p-20">
              <Parallax speed={0.4} className="pointer-events-none absolute -bottom-24 -right-24 opacity-[0.14] md:-right-10">
                <DiscordIcon size={620} />
              </Parallax>
              <div className="relative grid gap-12 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <div className="t-label">Primary community platform</div>
                  <h2 className="mt-6 font-display text-[clamp(2.8rem,8vw,8rem)] font-semibold uppercase leading-[0.86] tracking-[-0.055em]">
                    Join Sch1z0
                    <br />
                    on Discord.
                  </h2>
                  <p className="mt-8 max-w-xl text-[1.1rem] leading-relaxed text-ink/75">
                    Every daily level, every discussion, every “wait, what if…” moment happens here. Bring your curiosity; the community brings the rest.
                  </p>
                  <div className="mt-10 flex flex-wrap items-center gap-4">
                    <a
                      href={SOCIALS.discord.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="Join"
                      className="group inline-flex h-16 items-center gap-3 rounded-full bg-ink px-8 font-display text-[1.05rem] text-bone transition-colors hover:bg-graphite"
                    >
                      <DiscordIcon size={20} /> Join Sch1z0 on Discord
                      <ArrowUpRight className="h-5 w-5 transition-transform duration-500 group-hover:rotate-45" />
                    </a>
                    <CopyInvite />
                  </div>
                </div>
              </div>
            </div>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  )
}

function Inside() {
  return (
    <section className="section-y relative">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--nav-h)+3rem)]">
            <Reveal>
              <SectionLabel index="02">Inside the server</SectionLabel>
            </Reveal>
            <SplitText lines={['What you’ll', 'find inside.']} className="t-h1 mt-6 uppercase" />
            <Reveal className="mt-8">
              <p className="t-body max-w-md">Two daily challenge ecosystems, surrounded by people who love the same weird, wonderful problems you do.</p>
            </Reveal>
          </div>
        </div>
        <Reveal className="grid gap-3 sm:grid-cols-2 lg:col-span-7" selector="[data-hl]">
          {HIGHLIGHTS.map(({ icon: Icon, k, v }, i) => (
            <div
              key={k}
              data-hl
              className={`group relative overflow-hidden rounded-2xl border border-line bg-ink/70 p-6 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-accent/40 md:p-7 ${i === 0 ? 'sm:col-span-2' : ''}`}
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent/0 blur-2xl transition-all duration-700 group-hover:bg-accent/20" />
              <Icon className="relative h-6 w-6 text-accent" strokeWidth={1.5} />
              <h3 className="t-h3 relative mt-8">{k}</h3>
              <p className="t-body relative mt-2 !text-[0.95rem]">{v}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

function InstagramFeature() {
  return (
    <section className="section-y relative">
      <div className="container-x">
        <Reveal>
          <SectionLabel index="03">Instagram</SectionLabel>
        </Reveal>
        <Reveal className="mt-10">
          <a
            href={SOCIALS.instagram.href}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="Follow"
            className="group relative flex flex-col justify-between gap-10 overflow-hidden rounded-[30px] border border-line bg-charcoal/90 p-8 backdrop-blur-sm transition-colors duration-700 hover:border-accent/50 md:flex-row md:items-end md:p-14"
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(255,67,40,0.18),transparent_45%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
            <div className="relative">
              <div className="flex h-20 w-20 items-center justify-center rounded-[22px] border border-line-strong transition-all duration-700 ease-[var(--ease-expo)] group-hover:rotate-[-8deg] group-hover:border-accent group-hover:bg-accent group-hover:text-ink">
                <InstagramIcon size={38} />
              </div>
              <div className="mt-10 font-display text-[clamp(2.6rem,7vw,6.5rem)] font-semibold leading-[0.9] tracking-[-0.05em]">
                {SOCIALS.instagram.handle}
              </div>
              <p className="t-lead mt-5 max-w-md">Updates, announcements and a window into the collective. Follow along.</p>
            </div>
            <span className="relative inline-flex h-16 items-center gap-3 self-start rounded-full border border-line-strong px-8 font-display text-bone transition-all duration-500 group-hover:border-bone group-hover:bg-bone group-hover:text-ink md:self-auto">
              {SOCIALS.instagram.cta} <ArrowUpRight className="h-5 w-5 transition-transform duration-500 group-hover:rotate-45" />
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}

export default function Community() {
  return (
    <>
      <title>Community — Sch1z0</title>
      <meta name="description" content="The Sch1z0 community: daily CTF and cryptic hunt levels, discussions and collaborative problem-solving on Discord. Follow @sch1.z0 on Instagram." />
      <PageHero
        index="04"
        label="Community hub"
        title={['More than a server.', 'A community of', 'problem-solvers.']}
        accentLine={2}
        lead="Discord is our home base. It’s where the daily levels live and where the community solves, argues, explains and celebrates together."
      />
      <div className="relative bg-gradient-to-b from-transparent via-ink/80 to-ink">
        <div className="border-y border-line py-5">
          <Marquee duration={50}>
            {HIGHLIGHTS.map((h) => (
              <span key={h.k} className="t-label flex items-center gap-6 px-6 !text-[0.8rem] text-mist">
                {h.k} <span className="text-accent">/</span>
              </span>
            ))}
          </Marquee>
        </div>
        <DiscordFeature />
        <Inside />
        <InstagramFeature />
        <section className="section-y relative">
          <div className="container-x grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <SectionLabel index="04">Contact</SectionLabel>
              </Reveal>
              <SplitText lines={['Business &', 'partnerships.']} className="t-h1 mt-6 uppercase" />
            </div>
            <Reveal className="flex flex-col justify-end gap-6 lg:col-span-7">
              <p className="t-lead">Sponsorships, collaborations, events or anything else: write to the team directly.</p>
              <a href={MAILTO} className="group inline-flex items-center gap-4 self-start font-display text-[clamp(1.4rem,3.4vw,3rem)] tracking-[-0.03em] text-bone">
                <span className="break-all underline decoration-accent decoration-1 underline-offset-[10px] transition-colors group-hover:text-accent">{CONTACT.email}</span>
                <ArrowUpRight className="h-7 w-7 shrink-0 text-mute transition-all duration-500 group-hover:rotate-45 group-hover:text-accent" />
              </a>
            </Reveal>
          </div>
          <div className="container-x mt-20">
            <ContactLine />
          </div>
        </section>
      </div>
    </>
  )
}
