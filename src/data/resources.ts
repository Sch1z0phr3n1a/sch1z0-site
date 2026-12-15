/**
 * Public learning resources shown in /hq → Resources. These are well-known, free
 * third-party platforms (not affiliated with Sch1z0). Edit or replace freely.
 */
export type Resource = { name: string; href: string; kind: string; note: string }

export const RESOURCES: Resource[] = [
  { name: 'picoCTF', href: 'https://picoctf.org/', kind: 'Practice', note: 'Beginner-friendly CTF practice from Carnegie Mellon University.' },
  { name: 'OverTheWire', href: 'https://overthewire.org/wargames/', kind: 'Wargames', note: 'Classic wargames. Start with Bandit for Linux fundamentals.' },
  { name: 'CryptoHack', href: 'https://cryptohack.org/', kind: 'Cryptography', note: 'Learn modern cryptography by breaking it.' },
  { name: 'pwn.college', href: 'https://pwn.college/', kind: 'Systems', note: 'Structured modules on binary exploitation and systems security.' },
  { name: 'CyberChef', href: 'https://gchq.github.io/CyberChef/', kind: 'Tool', note: 'The swiss-army knife for encodings, ciphers and data transforms.' },
  { name: 'CTFtime', href: 'https://ctftime.org/', kind: 'Events', note: 'Calendar of public CTF competitions worldwide.' },
]

/** Planned HQ modules. Shown as a roadmap only; none of these are live. */
export const HQ_ROADMAP = [
  { title: 'Member accounts', body: 'Authentication and personal profiles.' },
  { title: 'Challenge progress', body: 'Track solved levels across both tracks.' },
  { title: 'Leaderboards', body: 'Seasonal standings, once real data exists.' },
  { title: 'Submissions', body: 'Submit flags and answers directly on the site.' },
  { title: 'Internal announcements', body: 'Member-only updates and notices.' },
  { title: 'Admin controls', body: 'Tools for the team to publish levels and content.' },
] as const
