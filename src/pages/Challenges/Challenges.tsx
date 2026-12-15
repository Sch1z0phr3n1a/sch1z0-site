import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { DISCORD_URL } from '../../data/site'
import { DIFFICULTY_TIERS, TRACKS } from '../../data/challenges'
import PageHero from '../../components/ui/PageHero'
import SectionLabel from '../../components/ui/SectionLabel'
import Button from '../../components/ui/Button'
import SplitText from '../../components/animations/SplitText'
import Reveal from '../../components/animations/Reveal'
import ChallengeTracks from '../../components/sections/ChallengeTracks'
import FinalCTA from '../../components/sections/FinalCTA'
import { DiscordIcon } from '../../components/ui/Icons'

function Compare() {
  const rows = [
    { k: 'Format', ctf: 'Technical security challenges with a hidden flag', cryptic: 'Layered puzzle trails with a hidden answer' },
    { k: 'You’ll use', ctf: 'Tools, scripts, protocols, binaries', cryptic: 'Ciphers, research, wordplay, lateral leaps' },
    { k: 'Core skill', ctf: 'Methodical exploitation', cryptic: 'Interpretation and decoding' },
    { k: 'Cadence', ctf: 'Daily, on Discord', cryptic: 'Daily, on Discord' },
    { k: 'Difficulty', ctf: 'Progressive', cryptic: 'Progressive' },
  ]
  return (
    <section className="section-y relative">
      <div className="container-x">
        <Reveal>
          <SectionLabel index="02">Side by side</SectionLabel>
        </Reveal>
        <SplitText lines={['Different worlds.', 'Same discipline.']} className="t-h1 mt-6 uppercase" lineClassName={(i) => (i === 1 ? 'text-accent' : undefined)} />
        <Reveal className="mt-14 overflow-x-auto rounded-[22px] border border-line" selector="[data-row]">
          <div className="grid min-w-[620px] grid-cols-[1fr_1.4fr_1.4fr] border-b border-line bg-charcoal/90 text-sm" data-row>
            <div className="t-label p-5 text-dim md:p-6">Aspect</div>
            <Link to="/challenges/ctf" className="t-label flex items-center gap-2 border-l border-line p-5 text-accent hover:text-bone md:p-6">CTF <ArrowRight className="h-3 w-3" /></Link>
            <Link to="/challenges/cryptic" className="t-label flex items-center gap-2 border-l border-line p-5 text-accent hover:text-bone md:p-6">Cryptic <ArrowRight className="h-3 w-3" /></Link>
          </div>
          {rows.map((r) => (
            <div key={r.k} data-row className="grid min-w-[620px] grid-cols-[1fr_1.4fr_1.4fr] border-b border-line bg-ink/70 backdrop-blur-sm transition-colors last:border-b-0 hover:bg-graphite">
              <div className="t-label p-5 text-mute md:p-6">{r.k}</div>
              <div className="border-l border-line p-5 text-[0.95rem] text-mist md:p-6">{r.ctf}</div>
              <div className="border-l border-line p-5 text-[0.95rem] text-mist md:p-6">{r.cryptic}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

function Difficulty() {
  return (
    <section className="section-y relative">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <SectionLabel index="03">Progression</SectionLabel>
          </Reveal>
          <SplitText lines={['Difficulty', 'that grows', 'with you.']} className="t-h1 mt-6 uppercase" />
          <Reveal className="mt-8">
            <p className="t-body max-w-md">Both tracks use progressive difficulty. These tiers describe how levels escalate. They’re a guide, not a scoreboard.</p>
          </Reveal>
        </div>
        <Reveal className="space-y-3 lg:col-span-7" selector="[data-tier]">
          {DIFFICULTY_TIERS.map((t) => (
            <div key={t.id} data-tier className="group flex items-center gap-6 rounded-2xl border border-line bg-ink/70 p-5 backdrop-blur-sm transition-all duration-500 hover:border-accent/40 hover:bg-graphite md:p-6">
              <div className="flex gap-1" aria-label={`Difficulty ${t.id} of 5`}>
                {Array.from({ length: 5 }, (_, i) => (
                  <span key={i} className={`h-6 w-1.5 rounded-full transition-colors duration-500 ${i < t.id ? 'bg-accent' : 'bg-line-strong'}`} />
                ))}
              </div>
              <div className="flex-1">
                <div className="font-display text-xl tracking-[-0.02em]">{t.label}</div>
                <div className="t-body !text-[0.92rem]">{t.body}</div>
              </div>
              <span className="t-label hidden text-dim md:block">T{t.id}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

export default function Challenges() {
  return (
    <>
      <title>Challenge HQ — Sch1z0</title>
      <meta name="description" content="Sch1z0 runs two daily challenge systems: daily CTF levels and daily cryptic hunt levels, both played on Discord." />
      <PageHero
        index="02"
        label="Challenge headquarters"
        title={['Your daily dose', 'of the unexpected.']}
        accentLine={1}
        lead={<span className="t-label !text-[0.85rem] !tracking-[0.22em] text-bone">Two worlds. Countless problems. One community.</span>}
      >
        <Button href={DISCORD_URL} size="lg" icon={<DiscordIcon size={18} />}>
          Play on Discord
        </Button>
        <Button href="#tracks" size="lg" variant="ghost">
          Choose your track
        </Button>
      </PageHero>
      <div className="relative bg-gradient-to-b from-transparent via-ink/80 to-ink">
        <section id="tracks" className="section-y relative scroll-mt-24">
          <div className="container-x">
            <Reveal>
              <SectionLabel index="01">The two tracks</SectionLabel>
            </Reveal>
            <div className="mb-14 mt-6 grid gap-6 md:grid-cols-2">
              <SplitText lines={[TRACKS.ctf.code + ' / ' + TRACKS.cryptic.code]} className="t-h2 font-mono uppercase text-mute" />
              <Reveal>
                <p className="t-body">Equal importance, distinct experiences. Pick one, or do both every day like most of us.</p>
              </Reveal>
            </div>
            <ChallengeTracks headingLevel="h2" />
          </div>
        </section>
        <Compare />
        <Difficulty />
        <FinalCTA title={['Pick a track.', 'Start today.']} cta="Get today’s levels" />
      </div>
    </>
  )
}
