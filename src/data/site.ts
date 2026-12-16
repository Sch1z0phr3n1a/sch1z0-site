/**
 * SCH1Z0 — GLOBAL SITE CONFIG
 * Official links and organisation copy live here. Edit once, updates everywhere.
 */
export const SITE = {
  name: 'Sch1z0',
  tagline: 'Think different. Break patterns.',
  description:
    'An independent, student-led cybersecurity collective exploring the world of CTFs, cryptic hunts, and unconventional problem-solving.',
  /** Set this to the production domain once it is final (used for canonical/OG URLs). */
  url: '',
  /** Community size. Update as the club grows. */
  memberCount: '70+',
  logo: {
    /** Horizontal lockup: the S-in-Ø monogram beside the SCH1ZØ wordmark. Bone on ink. */
    dark: '/brand/sch1z0-lockup-light.svg',
    /** Ink version for light backgrounds. */
    light: '/brand/sch1z0-lockup-dark.svg',
    width: 638,
    height: 200,
  },
  /** The ornamental emblem: king, arcs, wordmark and the "Cryptic × CTF Club" line. */
  emblem: { dark: '/brand/sch1z0-emblem-light.svg', width: 1337, height: 766 },
} as const

export type SocialKey = 'discord' | 'instagram'

export const SOCIALS: Record<SocialKey, { label: string; handle: string; href: string; cta: string }> = {
  discord: {
    label: 'Discord',
    handle: 'discord.gg/aBY83Peeds',
    href: 'https://discord.gg/aBY83Peeds',
    cta: 'Join Sch1z0 on Discord',
  },
  instagram: {
    label: 'Instagram',
    handle: '@sch1.z0',
    href: 'https://www.instagram.com/sch1.z0/',
    cta: 'Follow @sch1.z0',
  },
}

/** Business / partnership enquiries. */
export const CONTACT = {
  email: 'sch1z0phr3n1aclub@gmail.com',
  label: 'Business enquiries',
} as const
export const MAILTO = `mailto:${CONTACT.email}`

export const DISCORD_URL = SOCIALS.discord.href
export const INSTAGRAM_URL = SOCIALS.instagram.href

/** The four core principles shown on /about. */
export const PRINCIPLES = [
  { id: '01', title: 'Curiosity', over: 'convention', body: 'We chase the question behind the question. The interesting problems sit just outside the usual path.' },
  { id: '02', title: 'Logic', over: 'guesswork', body: 'Every step is reasoned, tested and explained. A lucky answer teaches less than a deliberate one.' },
  { id: '03', title: 'Collaboration', over: 'competition', body: 'We compete hard, but we learn together. Writeups, hints and discussion make everyone sharper.' },
  { id: '04', title: 'Experimentation', over: 'assumption', body: 'Try it. Break it. Try again. Assumptions are just hypotheses waiting to be tested.' },
] as const
