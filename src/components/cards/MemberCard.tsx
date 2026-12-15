import { motion } from 'framer-motion'
import { UserRound } from 'lucide-react'
import type { Member } from '../../data/members'
import { initials } from '../../lib/utils'
import TiltCard from '../ui/TiltCard'

/** Portrait card. Placeholder slots render as an explicit "profile pending" state. */
export default function MemberCard({ member, onOpen, index }: { member: Member; onOpen: (m: Member) => void; index: number }) {
  const pending = !!member.placeholder
  return (
    <TiltCard max={8} className="rounded-[20px]">
      <motion.button
        layoutId={`member-${member.id}`}
        onClick={() => onOpen(member)}
        data-cursor="View"
        aria-label={pending ? `${member.role}: profile pending` : `Open profile: ${member.name}, ${member.role}`}
        className="group relative block aspect-[3/4] w-full overflow-hidden rounded-[20px] border border-line bg-graphite text-left"
      >
        {member.photo && !pending ? (
          <img src={member.photo} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover grayscale transition-all duration-700 ease-[var(--ease-expo)] group-hover:scale-105 group-hover:grayscale-0" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="dot-bg absolute inset-0 opacity-70" />
            <div className="absolute h-2/3 w-2/3 rounded-full bg-accent/[0.06] blur-3xl transition-all duration-700 group-hover:bg-accent/15" />
            {pending ? (
              <UserRound className="relative h-16 w-16 text-dim transition-colors duration-500 group-hover:text-mute" strokeWidth={1} />
            ) : (
              <span className="relative font-display text-7xl font-semibold tracking-[-0.06em] text-bone/80">{initials(member.name)}</span>
            )}
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/85 to-transparent p-5 pt-16">
          <div className="t-label !text-[0.62rem] text-accent">{member.role}</div>
          <div className={`mt-2 font-display text-xl tracking-[-0.02em] ${pending ? 'text-mute' : 'text-bone'}`}>{member.name}</div>
          {member.handle && <div className="t-mono mt-1 text-mute">@{member.handle}</div>}
        </div>
        <div className="absolute left-5 top-5 flex items-center gap-2">
          <span className="t-label !text-[0.6rem] text-dim">{String(index + 1).padStart(2, '0')}</span>
          {pending && <span className="t-label rounded-full border border-dashed border-line-strong px-2 py-0.5 !text-[0.55rem] text-mute">Placeholder</span>}
        </div>
      </motion.button>
    </TiltCard>
  )
}
