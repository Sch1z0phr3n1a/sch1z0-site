import { useState } from 'react'
import type { Member } from '../../data/members'
import { cn, initials } from '../../lib/utils'

/** Photo, else Discord avatar, else initials. Falls back to initials if the image fails. */
export function avatarSrc(m: Member) {
  if (m.photo) return m.photo
  if (m.discordId) return `/api/discord-avatar?id=${m.discordId}`
  return undefined
}

export default function MemberAvatar({ member, imgClassName, initialsClassName, alt = '' }: {
  member: Member
  imgClassName?: string
  initialsClassName?: string
  alt?: string
}) {
  const src = avatarSrc(member)
  const [failed, setFailed] = useState(false)
  if (src && !failed) {
    return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={cn('absolute inset-0 h-full w-full object-cover', imgClassName)} />
  }
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <span className={cn('relative font-display font-semibold tracking-[-0.06em]', initialsClassName)}>{initials(member.name)}</span>
    </div>
  )
}
