import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { ArrowUpRight, Info, Search, UserRound, X } from 'lucide-react'
import { MEMBER_CATEGORIES, hasVerifiedMembers, visibleMembers, type Member, type MemberCategory } from '../../data/members'
import { DISCORD_URL } from '../../data/site'
import { useLenis } from '../../hooks/useLenis'
import { initials, cn } from '../../lib/utils'
import PageHero from '../../components/ui/PageHero'
import MemberCard from '../../components/cards/MemberCard'
import Reveal from '../../components/animations/Reveal'
import FinalCTA from '../../components/sections/FinalCTA'

const ease = [0.16, 1, 0.3, 1] as const

function ProfileModal({ member, onClose }: { member: Member; onClose: () => void }) {
  const lenis = useLenis()
  const closeRef = useRef<HTMLButtonElement>(null)
  const pending = !!member.placeholder
  const closeFn = useRef(onClose)
  closeFn.current = onClose

  useEffect(() => {
    lenis?.stop()
    document.body.style.overflow = 'hidden'
    const prev = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeFn.current()
    window.addEventListener('keydown', onKey)
    return () => {
      lenis?.start()
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      prev?.focus?.()
    }
  }, [lenis])

  return createPortal(
    <div className="fixed inset-0 z-[160] flex items-end justify-center p-0 md:items-center md:p-8" role="dialog" aria-modal="true" aria-labelledby="profile-name">
      <motion.div className="absolute inset-0 bg-ink/80 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.div
        layoutId={`member-${member.id}`}
        transition={{ duration: 0.7, ease }}
        className="relative grid max-h-[92svh] w-full max-w-5xl overflow-hidden rounded-t-[26px] border border-line bg-graphite md:grid-cols-[0.9fr_1.1fr] md:rounded-[26px]"
        data-lenis-prevent
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-charcoal md:aspect-auto md:min-h-[560px]">
          {member.photo && !pending ? (
            <img src={member.photo} alt={member.name} className="absolute inset-0 h-full w-full object-cover" />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="dot-bg absolute inset-0" />
              <div className="absolute h-2/3 w-2/3 rounded-full bg-accent/15 blur-3xl" />
              {pending ? <UserRound className="relative h-24 w-24 text-dim" strokeWidth={1} /> : <span className="relative font-display text-[9rem] font-semibold tracking-[-0.06em]">{initials(member.name)}</span>}
            </div>
          )}
        </div>
        <motion.div
          className="overflow-y-auto p-7 md:p-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 0.25, duration: 0.6, ease } }}
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="t-label text-accent">{member.role}</div>
            <button ref={closeRef} onClick={onClose} aria-label="Close profile" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line-strong text-bone transition-all hover:rotate-90 hover:border-accent hover:bg-accent hover:text-ink">
              <X className="h-4 w-4" />
            </button>
          </div>
          <h2 id="profile-name" className="t-h1 mt-4">{member.name}</h2>
          {member.handle && <div className="t-mono mt-2 text-mute">@{member.handle}</div>}
          {pending && (
            <div className="mt-6 flex gap-3 rounded-xl border border-dashed border-line-strong p-4">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <p className="t-body !text-[0.9rem]">Development placeholder. This slot will show a verified Sch1z0 member once the team publishes their details.</p>
            </div>
          )}
          <p className="t-lead mt-6">{member.bio}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {member.categories.map((c) => (
              <span key={c} className="t-label rounded-full bg-bone/[0.06] px-3 py-1.5 !text-[0.6rem] text-mist">
                {MEMBER_CATEGORIES.find((x) => x.id === c)?.label}
              </span>
            ))}
          </div>
          {member.expertise.length > 0 && (
            <>
              <div className="t-label mt-10 text-dim">Expertise</div>
              <ul className="mt-3 flex flex-wrap gap-2">
                {member.expertise.map((e) => (
                  <li key={e} className="rounded-full border border-line-strong px-4 py-2 text-[0.92rem] text-bone">{e}</li>
                ))}
              </ul>
            </>
          )}
          {!!member.achievements?.length && (
            <>
              <div className="t-label mt-10 text-dim">Achievements</div>
              <ul className="mt-3 space-y-2">
                {member.achievements.map((a) => (
                  <li key={a} className="flex gap-3 text-mist"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{a}</li>
                ))}
              </ul>
            </>
          )}
          {!!member.socials?.length && (
            <div className="mt-10 flex flex-wrap gap-2 border-t border-line pt-6">
              {member.socials.map((s) => (
                <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-mist transition-colors hover:border-accent hover:text-bone">
                  {s.label} <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:rotate-45" />
                </a>
              ))}
            </div>
          )}
        </motion.div>
      </motion.div>
    </div>,
    document.body,
  )
}

export default function Members() {
  const [params, setParams] = useSearchParams()
  const [filter, setFilter] = useState<'all' | MemberCategory>('all')
  const [query, setQuery] = useState('')
  const all = useMemo(() => visibleMembers(), [])
  const verified = hasVerifiedMembers()

  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    return all.filter((m) => {
      if (filter !== 'all' && !m.categories.includes(filter)) return false
      if (!q) return true
      return [m.name, m.handle, m.role, ...m.expertise].filter(Boolean).some((s) => s!.toLowerCase().includes(q))
    })
  }, [all, filter, query])

  const openId = params.get('member')
  const open = all.find((m) => m.id === openId) ?? null
  const setOpen = (m: Member | null) => {
    const next = new URLSearchParams(params)
    if (m) next.set('member', m.id)
    else next.delete('member')
    setParams(next, { replace: !m, preventScrollReset: true })
  }

  return (
    <>
      <title>Members — Sch1z0</title>
      <meta name="description" content="The members directory of Sch1z0: leadership, core team, CTF specialists and cryptic hunt specialists." />
      <PageHero
        index="03"
        label="Members directory"
        title={['The minds', 'behind Sch1z0.']}
        accentLine={1}
        lead="A collective of unconventional thinkers, curious minds, and dedicated problem-solvers."
        className="!min-h-[72svh]"
      />
      <div className="relative bg-gradient-to-b from-transparent via-ink/85 to-ink">
        <section className="container-x pb-24">
          {!verified && (
            <Reveal className="mb-10">
              <div className="flex flex-col gap-3 rounded-2xl border border-dashed border-line-strong bg-ink/60 p-5 backdrop-blur-sm sm:flex-row sm:items-center md:p-6">
                <Info className="h-5 w-5 shrink-0 text-accent" />
                <p className="t-body !text-[0.95rem]">
                  <span className="text-bone">Directory in progress.</span> Verified member profiles haven’t been published yet. Cards marked <em>placeholder</em> are empty slots, not real people.
                </p>
              </div>
            </Reveal>
          )}

          {/* controls */}
          <div className="sticky top-[calc(var(--nav-h)+0.5rem)] z-20 -mx-2 mb-10 rounded-[22px] px-2 py-2">
            <div className="glass flex flex-col gap-3 rounded-[20px] p-2 lg:flex-row lg:items-center lg:justify-between">
              <LayoutGroup id="member-filters">
                <div role="tablist" aria-label="Filter members by category" className="flex min-w-0 gap-1 overflow-x-auto">
                  {MEMBER_CATEGORIES.map((c) => (
                    <button
                      key={c.id}
                      role="tab"
                      aria-selected={filter === c.id}
                      onClick={() => setFilter(c.id)}
                      className={cn('relative shrink-0 rounded-full px-4 py-2.5 font-display text-[0.9rem] transition-colors', filter === c.id ? 'text-ink' : 'text-mute hover:text-bone')}
                    >
                      {filter === c.id && <motion.span layoutId="member-filter" className="absolute inset-0 rounded-full bg-accent" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                      <span className="relative">
                        <span className="hidden md:inline">{c.label}</span>
                        <span className="md:hidden">{c.short}</span>
                      </span>
                    </button>
                  ))}
                </div>
              </LayoutGroup>
              <label className="flex h-11 items-center gap-2 rounded-full border border-line px-4 lg:w-64">
                <Search className="h-4 w-4 text-dim" />
                <span className="sr-only">Search members</span>
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search name, role, skill" className="w-full bg-transparent text-[0.92rem] text-bone placeholder:text-dim focus:outline-none" />
              </label>
            </div>
          </div>

          <motion.ul layout className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {list.map((m, i) => (
                <motion.li
                  key={m.id}
                  layout
                  initial={{ opacity: 0, scale: 0.92, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0, transition: { duration: 0.6, ease, delay: i * 0.03 } }}
                  exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.25 } }}
                >
                  <MemberCard member={m} index={i} onOpen={setOpen} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
          {list.length === 0 && (
            <div className="rounded-2xl border border-line p-12 text-center">
              <p className="t-lead">No members match that filter yet.</p>
            </div>
          )}

          <Reveal className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-line pt-10 md:flex-row md:items-center">
            <p className="t-body max-w-xl">Part of Sch1z0 and want your profile here? Reach out to the team on Discord.</p>
            <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="t-label flex items-center gap-2 text-accent hover:text-bone">
              Contact the team <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </Reveal>
        </section>
        <FinalCTA title={['Your name', 'could be', 'next.']} />
      </div>
      <AnimatePresence>{open && <ProfileModal key={open.id} member={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </>
  )
}
