/**
 * SCH1Z0 — CHALLENGE ECOSYSTEM CONFIG
 * This describes the two daily challenge systems. It is NOT a live challenge database:
 * actual levels are released on Discord. No titles, counts, or solve stats are
 * stored here on purpose. Add a real integration later via `ChallengeSource`.
 */
import { DISCORD_URL } from './site'

export type TrackId = 'ctf' | 'cryptic'

export type ChallengeTrack = {
  id: TrackId
  code: string
  name: string
  headline: string
  route: string
  cta: { label: string; href: string }
  summary: string
  pillars: { title: string; body: string }[]
}

export const TRACKS: Record<TrackId, ChallengeTrack> = {
  ctf: {
    id: 'ctf',
    code: 'TRACK/A',
    name: 'Daily CTF Levels',
    headline: 'Think. Exploit. Discover.',
    route: '/challenges/ctf',
    cta: { label: 'Access CTF levels', href: DISCORD_URL },
    summary:
      'Hands-on cybersecurity challenges released daily. Find the vulnerability, reason through the system, capture the flag.',
    pillars: [
      { title: 'Daily cybersecurity challenges', body: 'A fresh level lands in the Discord every day. Show up, dig in, keep the streak.' },
      { title: 'Technical problem-solving', body: 'Read the system, form a hypothesis, test it. Every level rewards method over luck.' },
      { title: 'Progressive difficulty', body: 'Levels scale up over time so the challenge grows with you.' },
      { title: 'Learning through experimentation', body: 'Break things in a safe, legal, purpose-built environment. That is how the intuition forms.' },
      { title: 'Community participation', body: 'Discuss approaches, share writeups after the fact, and learn from how others think.' },
    ],
  },
  cryptic: {
    id: 'cryptic',
    code: 'TRACK/B',
    name: 'Daily Cryptic Hunts',
    headline: 'Every clue has a story.',
    route: '/challenges/cryptic',
    cta: { label: 'Enter the cryptic hunt', href: DISCORD_URL },
    summary:
      'Layered puzzles where the answer hides in plain sight. Decode, interpret, and follow the thread to the end.',
    pillars: [
      { title: 'Daily cryptic puzzles', body: 'A new level every day. Each one is a small story waiting to be decoded.' },
      { title: 'Multi-layered clues', body: 'Images, text, metadata, ciphers. The surface is rarely the answer.' },
      { title: 'Logical reasoning', body: 'Lateral thinking backed by rigour. Every leap should be justifiable.' },
      { title: 'Decoding & interpretation', body: 'Spot the encoding, choose the tool, read between the lines.' },
      { title: 'Progressive difficulty', body: 'Gentle entry points, then deeper rabbit holes.' },
      { title: 'Collaborative solving', body: 'Hints, discussion and shared “aha” moments with the community.' },
    ],
  },
}

/**
 * CTF categories. These are CONFIGURABLE labels describing the kinds of problems a
 * CTF can include; they are not a claim that every category is currently offered.
 * Set `active: true` for categories Sch1z0 currently runs levels in.
 */
export type CtfCategory = {
  id: string
  code: string
  label: string
  blurb: string
  skills: string[]
  active: boolean
}

export const CTF_CATEGORIES: CtfCategory[] = [
  { id: 'web', code: 'WEB', label: 'Web', blurb: 'Applications, requests and the assumptions developers make about them.', skills: ['HTTP & cookies', 'Injection classes', 'Auth & session logic', 'Client-side trust'], active: true },
  { id: 'crypto', code: 'CRY', label: 'Cryptography', blurb: 'Ciphers, encodings and the maths that holds secrets together, or doesn’t.', skills: ['Classical ciphers', 'Encodings', 'Modular arithmetic', 'Misused primitives'], active: true },
  { id: 'forensics', code: 'FOR', label: 'Forensics', blurb: 'Recover the story from files, images, packets and memory.', skills: ['File formats', 'Steganography', 'Packet captures', 'Metadata'], active: true },
  { id: 'rev', code: 'REV', label: 'Reverse Engineering', blurb: 'Take compiled programs apart to understand what they really do.', skills: ['Disassembly', 'Control flow', 'Patching', 'Debuggers'], active: true },
  { id: 'misc', code: 'MSC', label: 'Miscellaneous', blurb: 'Everything that refuses to fit a box: OSINT, logic, scripting and the strange.', skills: ['OSINT', 'Scripting', 'Esoteric formats', 'Lateral thinking'], active: true },
]

/** Difficulty tiers used by UI indicators. Descriptive only, not tied to any counts. */
export const DIFFICULTY_TIERS = [
  { id: 1, label: 'Warm-up', body: 'Spot the idea. One step, one insight.' },
  { id: 2, label: 'Easy', body: 'A couple of moving parts and a standard tool or two.' },
  { id: 3, label: 'Medium', body: 'Chain techniques. Read docs. Write a small script.' },
  { id: 4, label: 'Hard', body: 'Non-obvious paths, deeper internals, patience.' },
  { id: 5, label: 'Insane', body: 'Novel thinking required. Bring friends.' },
] as const

/** Future integration point: implement this to stream real levels from an API or bot. */
export interface ChallengeSource {
  listToday(track: TrackId): Promise<{ id: string; title: string; category?: string; difficulty?: number; url: string }[]>
}
