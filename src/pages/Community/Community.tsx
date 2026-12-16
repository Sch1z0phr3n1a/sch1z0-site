import { useState } from 'react'
import { Check, Copy, MessagesSquare, Puzzle, Flag, Users, Compass, GraduationCap, Repeat } from 'lucide-react'
import { CONTACT, MAILTO, SITE, SOCIALS } from '../../data/site'
import PageHero from '../../components/ui/PageHero'
import SplitText from '../../components/animations/SplitText'
import Reveal from '../../components/animations/Reveal'
import Button from '../../components/ui/Button'
import { Hub } from '@lucasmarkes/hairline/react'
import ContactLine from '../../components/sections/ContactLine'
import { DiscordIcon } from '../../components/ui/Icons'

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
    <button onClick={copy} className="inline-flex h-[52px] items-center gap-3 rounded-[10px] border border-line-strong px-5 font-mono text-[0.85rem] text-mist transition-colors duration-200 hover:border-mist hover:text-bone active:translate-y-px" aria-label="Copy Discord invite link">
      {copied ? <Check className="h-4 w-4 text-accent-soft" strokeWidth={1.75} /> : <Copy className="h-4 w-4" strokeWidth={1.75} />}
      {copied ? 'Copied' : SOCIALS.discord.handle}
      <span className="sr-only" aria-live="polite">{copied ? 'Copied' : ''}</span>
    </button>
  )
}

function DiscordFeature() {
  return (
    <section className="section-y relative">
      <div className="container-x grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SplitText lines={['Join Sch1z0', 'on Discord.']} className="t-display" lineClassName={(i) => (i === 1 ? 'text-accent-soft' : undefined)} />
          <Reveal className="mt-8">
            <p className="t-lead max-w-xl">Every daily level, every discussion, every “wait, what if…” moment happens here. Bring your curiosity; the community brings the rest.</p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Button href={SOCIALS.discord.href} size="lg" icon={<DiscordIcon size={18} />}>
                Join Sch1z0 on Discord
              </Button>
              <CopyInvite />
            </div>
          </Reveal>
        </div>
        <Hub className="w-full lg:col-span-5" label="A hub with eight tiles on dashed links; the tile under the pointer rises and its link turns solid" />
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
            <SplitText lines={['What you’ll', 'find inside.']} className="t-h1" />
            <Reveal className="mt-8">
              <p className="t-body max-w-md">Two daily challenge ecosystems, surrounded by people who love the same weird, wonderful problems you do.</p>
            </Reveal>
          </div>
        </div>
        <Reveal as="dl" className="border-b border-line lg:col-span-7" selector="[data-hl]">
          {HIGHLIGHTS.map(({ icon: Icon, k, v }) => (
            <div key={k} data-hl className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-x-5 border-t border-line py-6 md:grid-cols-[1.5rem_16rem_minmax(0,1fr)]">
              <Icon className="mt-1 h-[18px] w-[18px] text-mute" strokeWidth={1.5} aria-hidden />
              <dt className="font-display text-lg text-bone">{k}</dt>
              <dd className="t-body col-start-2 md:col-start-3">{v}</dd>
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
        <Reveal className="grid items-end gap-8 border-y border-line py-12 md:grid-cols-12">
          <div className="md:col-span-8">
            <h2 className="t-label text-mute">Instagram</h2>
            <a
              href={SOCIALS.instagram.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block font-display text-[clamp(2.6rem,7vw,6.5rem)] font-semibold leading-[0.9] tracking-[-0.05em] text-bone underline decoration-line-strong decoration-2 underline-offset-[12px] transition-colors duration-300 hover:decoration-accent"
            >
              {SOCIALS.instagram.handle}
              <span className="sr-only"> on Instagram (opens in a new tab)</span>
            </a>
          </div>
          <p className="t-body md:col-span-4">Updates, announcements and a window into the collective.</p>
        </Reveal>
      </div>
    </section>
  )
}

export default function Community() {
  return (
    <>
      <title>Community | Sch1z0</title>
      <meta name="description" content="The Sch1z0 community: daily CTF and cryptic hunt levels, discussions and collaborative problem-solving on Discord. Follow @sch1.z0 on Instagram." />
      <PageHero
        index="04"
        label="Community hub"
        title={['More than a server.', 'A community of', 'problem-solvers.']}
        accentLine={2}
        lead={`Discord is home base for ${SITE.memberCount} members. It’s where the daily levels live and where the community solves, argues, explains and celebrates together.`}
      />
      <div className="relative bg-gradient-to-b from-transparent via-ink/80 to-ink">
        <DiscordFeature />
        <Inside />
        <InstagramFeature />
        <section className="section-y relative">
          <div className="container-x grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SplitText lines={['Business &', 'partnerships.']} className="t-h1" />
            </div>
            <Reveal className="flex flex-col justify-end gap-6 lg:col-span-7">
              <p className="t-lead">Sponsorships, collaborations, events or anything else: write to the team directly.</p>
              <a href={MAILTO} className="self-start break-all font-display text-[clamp(1.4rem,3.4vw,3rem)] tracking-[-0.03em] text-bone underline decoration-line-strong decoration-1 underline-offset-[10px] transition-colors duration-300 hover:decoration-accent">
                {CONTACT.email}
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
