/**
 * SCH1Z0 — MEMBERS DIRECTORY DATA
 * ─────────────────────────────────────────────────────────────────────────────
 * ⚠️  CONTENT REQUIRED FROM THE SCH1Z0 TEAM
 * No verified member information has been supplied yet, so every entry below is
 * a clearly-labelled PLACEHOLDER SLOT (placeholder: true). Placeholder slots are
 * rendered as "Profile pending" and never show a fictional name, photo or bio.
 *
 * To add a real member:
 *   1. Copy the TEMPLATE at the bottom of this file into MEMBERS.
 *   2. Fill in verified details only. Put photos in /public/members/<id>.jpg.
 *   3. Delete the placeholder slot it replaces.
 * To hide all placeholder slots once real data is in, set SHOW_PLACEHOLDERS = false.
 */

export type MemberCategory = 'leadership' | 'core' | 'ctf' | 'cryptic' | 'member'

export const MEMBER_CATEGORIES: { id: 'all' | MemberCategory; label: string; short: string }[] = [
  { id: 'all', label: 'All Members', short: 'All' },
  { id: 'leadership', label: 'Founders / Leadership', short: 'Leadership' },
  { id: 'core', label: 'Core Team', short: 'Core' },
  { id: 'ctf', label: 'CTF Specialists', short: 'CTF' },
  { id: 'cryptic', label: 'Cryptic Hunt Specialists', short: 'Cryptic' },
  { id: 'member', label: 'Members', short: 'Members' },
]

export type MemberSocial = { label: 'GitHub' | 'Instagram' | 'Discord' | 'LinkedIn' | 'X' | 'Website' | 'CTFtime'; href: string }

export type Member = {
  /** URL-safe unique id, used for ?member=<id> deep links. */
  id: string
  name: string
  /** Optional handle / alias, e.g. "n0va". */
  handle?: string
  role: string
  categories: MemberCategory[]
  /** Path under /public, e.g. "/members/n0va.jpg". Initials are shown when absent. */
  photo?: string
  bio: string
  expertise: string[]
  socials?: MemberSocial[]
  /** Only verified achievements. Leave empty if none supplied. */
  achievements?: string[]
  /** true = development placeholder. Never set on a real person. */
  placeholder?: boolean
}

export const SHOW_PLACEHOLDERS = true

const slot = (id: string, role: string, categories: MemberCategory[]): Member => ({
  id,
  name: 'Profile pending',
  role,
  categories,
  bio: 'This profile slot is waiting for verified information from the Sch1z0 team. Details will appear here once confirmed.',
  expertise: [],
  placeholder: true,
})

export const MEMBERS: Member[] = [
  slot('slot-leadership-1', 'Founder / Leadership', ['leadership', 'core']),
  slot('slot-leadership-2', 'Founder / Leadership', ['leadership', 'core']),
  slot('slot-core-1', 'Core Team', ['core']),
  slot('slot-core-2', 'Core Team', ['core']),
  slot('slot-ctf-1', 'CTF Specialist', ['ctf']),
  slot('slot-ctf-2', 'CTF Specialist', ['ctf']),
  slot('slot-cryptic-1', 'Cryptic Hunt Specialist', ['cryptic']),
  slot('slot-cryptic-2', 'Cryptic Hunt Specialist', ['cryptic']),
  slot('slot-member-1', 'Member', ['member']),
]

/*
TEMPLATE — copy into MEMBERS above:
{
  id: 'alias',
  name: 'Full Name',
  handle: 'alias',
  role: 'Co-founder · CTF Lead',
  categories: ['leadership', 'ctf'],
  photo: '/members/alias.jpg',
  bio: 'One or two sentences, supplied by the member.',
  expertise: ['Web', 'Cryptography'],
  socials: [{ label: 'GitHub', href: 'https://github.com/alias' }],
  achievements: ['Only verified results'],
},
*/

export const visibleMembers = () => MEMBERS.filter((m) => SHOW_PLACEHOLDERS || !m.placeholder)
export const hasVerifiedMembers = () => MEMBERS.some((m) => !m.placeholder)
