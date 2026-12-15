import { useEffect, useState, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, BookOpen, Flag, LayoutGrid, Megaphone, Puzzle, Radio, Users, Inbox, Clock3, ArrowRight } from 'lucide-react'
import { CONTACT, MAILTO, SITE, SOCIALS } from '../../data/site'
import { CTF_CATEGORIES, TRACKS } from '../../data/challenges'
import { ANNOUNCEMENTS } from '../../data/announcements'
import { RESOURCES, HQ_ROADMAP } from '../../data/resources'
import { MEMBER_CATEGORIES, hasVerifiedMembers, visibleMembers } from '../../data/members'
import { CipherVisual, NetworkVisual } from '../../components/cards/Visuals'
import { DiscordIcon, InstagramIcon } from '../../components/ui/Icons'
import Logo from '../../components/ui/Logo'
import { cn } from '../../lib/utils'
import SpotlightCard from '../../components/reactbits/SpotlightCard'

const SECTIONS = [
  { id: 'overview', label: 'Overview', icon: LayoutGrid },
  { id: 'ctf', label: 'CTF Challenges', icon: Flag },
  { id: 'cryptic', label: 'Cryptic Hunts', icon: Puzzle },
  { id: 'members', label: 'Members', icon: Users },
  { id: 'community', label: 'Community', icon: Radio },
  { id: 'resources', label: 'Resources', icon: BookOpen },
  { id: 'announcements', label: 'Announcements', icon: Megaphone },
] as const
type SectionId = (typeof SECTIONS)[number]['id']

const ease = [0.16, 1, 0.3, 1] as const

function Panel({ title, meta, children, className }: { title?: string; meta?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <SpotlightCard
      theme="dark"
      spotlightColor="rgba(255, 67, 40, 0.16)"
      className={cn('!rounded-[18px] !p-0 border border-line backdrop-blur-md', className)}
      style={{ ['--spotlight-card-surface' as string]: 'rgba(15,15,16,0.85)' }}
    >
      {title && (
        <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
          <span className="t-label text-mute">{title}</span>
          {meta && <span className="t-label text-dim">{meta}</span>}
        </div>
      )}
      <div className="p-5">{children}</div>
    </SpotlightCard>
  )
}

function Clock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])
  const utc = now.toISOString().slice(11, 19)
  return (
    <div className="grid grid-cols-2 gap-4">
      <div>
        <div className="t-label !text-[0.6rem] text-dim">Local</div>
        <div className="mt-1 font-display text-3xl tabular-nums tracking-[-0.03em]">{now.toLocaleTimeString(undefined, { hour12: false })}</div>
      </div>
      <div>
        <div className="t-label !text-[0.6rem] text-dim">UTC</div>
        <div className="mt-1 font-display text-3xl tabular-nums tracking-[-0.03em] text-mute">{utc}</div>
      </div>
    </div>
  )
}

function EmptyAnnouncements() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-10 text-center">
      <Inbox className="h-8 w-8 text-dim" strokeWidth={1.3} />
      <p className="t-body !text-[0.92rem]">No announcements published yet.</p>
    </div>
  )
}

function Announcements({ limit }: { limit?: number }) {
  if (!ANNOUNCEMENTS.length) return <EmptyAnnouncements />
  return (
    <ul className="divide-y divide-line">
      {ANNOUNCEMENTS.slice(0, limit).map((a) => (
        <li key={a.id} className="py-4 first:pt-0 last:pb-0">
          <div className="flex items-center gap-3">
            <span className="t-label !text-[0.6rem] text-dim">{a.date}</span>
            {a.tag && <span className="t-label rounded-full bg-accent/10 px-2 py-0.5 !text-[0.55rem] text-accent">{a.tag}</span>}
          </div>
          <div className="mt-2 font-display text-lg">{a.title}</div>
          <p className="t-body !text-[0.9rem]">{a.body}</p>
          {a.href && <a href={a.href} target="_blank" rel="noopener noreferrer" className="t-label mt-2 inline-block text-accent">Read more →</a>}
        </li>
      ))}
    </ul>
  )
}

function TrackTile({ id }: { id: 'ctf' | 'cryptic' }) {
  const t = TRACKS[id]
  return (
    <Link to={t.route} data-cursor="Open" className="group relative flex h-full min-h-[280px] flex-col justify-between overflow-hidden rounded-[18px] border border-line bg-graphite/85 p-6 backdrop-blur-md transition-colors duration-500 hover:border-accent/50">
      <div className={cn('pointer-events-none absolute inset-0 opacity-50', id === 'ctf' ? 'grid-bg' : 'dot-bg')} />
      <div className="pointer-events-none absolute -right-8 -top-8 h-48 w-48 opacity-40 transition-all duration-700 group-hover:scale-110 group-hover:opacity-80" aria-hidden>
        {id === 'ctf' ? <NetworkVisual /> : <CipherVisual />}
      </div>
      <div className="relative flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-dot" />
        <span className="t-label text-mute">{t.code} · Daily</span>
      </div>
      <div className="relative">
        <div className="t-h2 uppercase">{t.name}</div>
        <p className="t-body mt-2 !text-[0.92rem]">{t.headline}</p>
        <span className="t-label mt-5 inline-flex items-center gap-2 text-accent">Open track <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" /></span>
      </div>
    </Link>
  )
}

function SocialTile({ kind }: { kind: 'discord' | 'instagram' }) {
  const s = SOCIALS[kind]
  const Icon = kind === 'discord' ? DiscordIcon : InstagramIcon
  return (
    <a href={s.href} target="_blank" rel="noopener noreferrer" data-cursor={kind === 'discord' ? 'Join' : 'Follow'} className={cn('group flex items-center justify-between gap-4 rounded-[18px] border p-5 transition-all duration-500', 'border-line bg-graphite/85 backdrop-blur-md hover:border-accent/50')}>
      <div className="flex items-center gap-4">
        <Icon size={26} />
        <div>
          <div className="font-display text-lg leading-tight">{s.label}</div>
          <div className="t-mono text-mute">{s.handle}</div>
        </div>
      </div>
      <ArrowUpRight className="h-5 w-5 transition-transform duration-500 group-hover:rotate-45" />
    </a>
  )
}

function EmailTile() {
  return (
    <a href={MAILTO} className="group flex items-center justify-between gap-4 rounded-[18px] border border-line bg-graphite/85 p-5 backdrop-blur-md transition-all duration-500 hover:border-accent/50">
      <div className="min-w-0">
        <div className="font-display text-lg leading-tight">{CONTACT.label}</div>
        <div className="t-mono truncate text-mute">{CONTACT.email}</div>
      </div>
      <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform duration-500 group-hover:rotate-45" />
    </a>
  )
}

function Overview({ go }: { go: (s: SectionId) => void }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-4 xl:grid-cols-12">
      <Panel className="xl:col-span-8" title="Welcome" meta="Public HQ · v1">
        <div className="flex flex-col gap-6 md:flex-row md:items-center">
          <Logo className="h-20 w-auto shrink-0 self-start md:h-24" />
          <div>
            <h2 className="t-h2">Sch1z0 HQ</h2>
            <p className="t-body mt-2">{SITE.description} This is the public command centre: everything you need to find the daily levels, the people and the community.</p>
          </div>
        </div>
      </Panel>
      <Panel className="xl:col-span-4" title="System clock" meta={<Clock3 className="h-3.5 w-3.5" />}>
        <Clock />
        <p className="t-mono mt-4 text-dim">Daily levels are released on Discord.</p>
      </Panel>
      <div className="xl:col-span-4"><TrackTile id="ctf" /></div>
      <div className="xl:col-span-4"><TrackTile id="cryptic" /></div>
      <div className="flex flex-col gap-4 xl:col-span-4">
        <SocialTile kind="discord" />
        <SocialTile kind="instagram" />
        <EmailTile />
        <button onClick={() => go('resources')} className="group flex flex-1 items-center justify-between rounded-[18px] border border-line bg-graphite/85 p-5 text-left backdrop-blur-md transition-colors hover:border-accent/50">
          <div className="flex items-center gap-4">
            <BookOpen className="h-6 w-6 text-accent" strokeWidth={1.5} />
            <div>
              <div className="font-display text-lg leading-tight">Resources</div>
              <div className="t-mono text-mute">Practice platforms & tools</div>
            </div>
          </div>
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
      <Panel className="xl:col-span-7" title="Announcements" meta={`${ANNOUNCEMENTS.length} published`}>
        <Announcements limit={3} />
      </Panel>
      <Panel className="xl:col-span-5" title="Roadmap" meta="Planned, not live">
        <ul className="space-y-3">
          {HQ_ROADMAP.map((r) => (
            <li key={r.title} className="flex items-start gap-3">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full border border-dashed border-mute" />
              <div>
                <div className="font-display text-[0.98rem] text-mist">{r.title}</div>
                <div className="t-mono text-dim">{r.body}</div>
              </div>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  )
}

function TrackSection({ id }: { id: 'ctf' | 'cryptic' }) {
  const t = TRACKS[id]
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-4 xl:grid-cols-12">
      <Panel className="xl:col-span-8" title={t.code} meta="Daily on Discord">
        <h2 className="t-h1 uppercase">{t.name}</h2>
        <p className="t-lead mt-4 max-w-2xl">{t.summary}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={t.cta.href} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 font-display text-ink transition-colors hover:bg-bone">
            <DiscordIcon size={16} /> {t.cta.label} <ArrowUpRight className="h-4 w-4" />
          </a>
          <Link to={t.route} className="inline-flex h-12 items-center gap-2 rounded-full border border-line-strong px-6 font-display text-bone transition-colors hover:border-bone/60">
            Track page <ArrowRight className="h-4 w-4" />
          </Link>
          {id === 'cryptic' && (
            <Link to="/challenges/cryptic#demo" className="inline-flex h-12 items-center gap-2 rounded-full border border-line-strong px-6 font-display text-bone transition-colors hover:border-bone/60">
              Play the demo hunt
            </Link>
          )}
        </div>
      </Panel>
      <Panel className="xl:col-span-4" title="Visual">
        <div className="mx-auto aspect-square max-w-[280px]">{id === 'ctf' ? <NetworkVisual /> : <CipherVisual />}</div>
      </Panel>
      <Panel className="xl:col-span-12" title={id === 'ctf' ? 'Categories (configurable)' : 'What the hunt trains'}>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {id === 'ctf'
            ? CTF_CATEGORIES.map((c) => (
                <li key={c.id} className="rounded-xl border border-line bg-ink/50 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-display">{c.label}</span>
                    <span className="t-label !text-[0.6rem] text-accent">{c.code}</span>
                  </div>
                  <p className="t-body mt-2 !text-[0.88rem]">{c.blurb}</p>
                </li>
              ))
            : t.pillars.map((p) => (
                <li key={p.title} className="rounded-xl border border-line bg-ink/50 p-4">
                  <span className="font-display">{p.title}</span>
                  <p className="t-body mt-2 !text-[0.88rem]">{p.body}</p>
                </li>
              ))}
        </ul>
      </Panel>
    </div>
  )
}

function MembersSection() {
  const members = visibleMembers()
  const verified = hasVerifiedMembers()
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-4 xl:grid-cols-12">
      <Panel className="xl:col-span-8" title="Directory" meta={verified ? 'Verified profiles' : 'Placeholders only'}>
        <h2 className="t-h2">The minds behind Sch1z0</h2>
        <p className="t-body mt-2 max-w-xl">{verified ? 'Browse the full members directory.' : 'Verified profiles haven’t been published yet. The directory currently shows labelled placeholder slots.'}</p>
        <Link to="/members" className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 font-display text-ink transition-colors hover:bg-bone">
          Open directory <ArrowRight className="h-4 w-4" />
        </Link>
      </Panel>
      <Panel className="xl:col-span-4" title="Structure">
        <ul className="space-y-2">
          {MEMBER_CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
            <li key={c.id} className="flex items-center justify-between rounded-lg px-1 py-1.5">
              <span className="text-mist">{c.label}</span>
              <span className="t-label !text-[0.6rem] text-dim">{members.filter((m) => m.categories.includes(c.id as never) && !m.placeholder).length || '—'}</span>
            </li>
          ))}
        </ul>
        <p className="t-mono mt-3 text-dim">Counts include verified profiles only.</p>
      </Panel>
    </div>
  )
}

function ResourcesSection() {
  return (
    <Panel title="Resources" meta="External · free">
      <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {RESOURCES.map((r) => (
          <li key={r.name}>
            <a href={r.href} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col justify-between gap-6 rounded-xl border border-line bg-ink/50 p-5 transition-colors hover:border-accent/50">
              <div className="flex items-center justify-between">
                <span className="t-label !text-[0.6rem] text-accent">{r.kind}</span>
                <ArrowUpRight className="h-4 w-4 text-mute transition-all group-hover:rotate-45 group-hover:text-accent" />
              </div>
              <div>
                <div className="font-display text-xl">{r.name}</div>
                <p className="t-body mt-1 !text-[0.88rem]">{r.note}</p>
              </div>
            </a>
          </li>
        ))}
      </ul>
      <p className="t-mono mt-4 text-dim">Third-party platforms, not affiliated with Sch1z0.</p>
    </Panel>
  )
}

export default function HQ() {
  const [params, setParams] = useSearchParams()
  const raw = params.get('section') as SectionId | null
  const section: SectionId = SECTIONS.some((s) => s.id === raw) ? raw! : 'overview'
  const go = (s: SectionId) => setParams(s === 'overview' ? {} : { section: s }, { preventScrollReset: true })
  const current = SECTIONS.find((s) => s.id === section)!

  return (
    <>
      <title>HQ — Sch1z0</title>
      <meta name="description" content="Sch1z0 HQ: the digital headquarters. Quick access to daily CTF levels, cryptic hunts, members, community and resources." />
      <section className="relative min-h-screen pb-24 pt-[calc(var(--nav-h)+2rem)]">
        <div className="container-x">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="t-label flex items-center gap-3 text-mute"><span className="text-accent">05</span><span className="h-px w-8 bg-line-strong" />Digital headquarters</div>
              <h1 className="t-display mt-5 uppercase">Sch1z0 <span className="text-accent">HQ</span></h1>
            </div>
            <div className="t-label flex items-center gap-2 text-dim">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" /> Public access · no login required
            </div>
          </div>

          <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[250px_minmax(0,1fr)]">
            {/* sidebar */}
            <aside className="min-w-0 lg:sticky lg:top-[calc(var(--nav-h)+1.5rem)] lg:self-start">
              <nav aria-label="HQ sections" className="rounded-[18px] border border-line bg-graphite/85 p-2 backdrop-blur-md">
                <ul className="flex gap-1 overflow-x-auto lg:flex-col">
                  {SECTIONS.map(({ id, label, icon: Icon }) => (
                    <li key={id} className="shrink-0">
                      <button
                        onClick={() => go(id)}
                        aria-current={section === id ? 'page' : undefined}
                        className={cn('relative flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-left transition-colors', section === id ? 'text-bone' : 'text-mute hover:text-bone')}
                      >
                        {section === id && <motion.span layoutId="hq-side" className="absolute inset-0 rounded-xl bg-bone/[0.07]" transition={{ type: 'spring', stiffness: 400, damping: 36 }} />}
                        {section === id && <motion.span layoutId="hq-side-bar" className="absolute bottom-2 left-0 top-2 w-0.5 rounded-full bg-accent" />}
                        <Icon className="relative h-4 w-4" strokeWidth={1.6} />
                        <span className="relative font-display text-[0.93rem]">{label}</span>
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="mt-2 hidden border-t border-line p-3 lg:block">
                  <div className="t-label !text-[0.58rem] text-dim">Member accounts, progress and leaderboards are planned for a future phase.</div>
                </div>
              </nav>
            </aside>

            {/* main */}
            <div className="min-w-0">
              <div className="mb-4 flex items-center justify-between rounded-[14px] border border-line bg-graphite/60 px-5 py-3 backdrop-blur-md">
                <span className="t-mono text-mute">hq / <span className="text-bone">{current.id}</span></span>
                <span className="t-label hidden text-dim sm:inline">{current.label}</span>
              </div>
              <AnimatePresence mode="wait">
                <motion.div key={section} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.45, ease }}>
                  {section === 'overview' && <Overview go={go} />}
                  {section === 'ctf' && <TrackSection id="ctf" />}
                  {section === 'cryptic' && <TrackSection id="cryptic" />}
                  {section === 'members' && <MembersSection />}
                  {section === 'community' && (
                    <div className="grid gap-4 md:grid-cols-2">
                      <SocialTile kind="discord" />
                      <SocialTile kind="instagram" />
                      <div className="md:col-span-2"><EmailTile /></div>
                      <Panel className="md:col-span-2" title="Community hub">
                        <p className="t-body">Daily levels, discussions and collaborative solving happen on Discord. Updates are shared on Instagram.</p>
                        <Link to="/community" className="t-label mt-4 inline-block text-accent hover:text-bone">Visit the community page →</Link>
                      </Panel>
                    </div>
                  )}
                  {section === 'resources' && <ResourcesSection />}
                  {section === 'announcements' && (
                    <Panel title="Announcements" meta={`${ANNOUNCEMENTS.length} published`}>
                      <Announcements />
                    </Panel>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
