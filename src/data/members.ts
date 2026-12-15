/**
 * SCH1Z0 MEMBERS DIRECTORY DATA
 * Bios and expertise are drafts written for the site; ask each member to confirm or edit theirs.
 * To add a member, copy the TEMPLATE at the bottom into MEMBERS. Photos go in /public/members/<id>.jpg.
 * Only list verified achievements.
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

export const SHOW_PLACEHOLDERS = false


export const MEMBERS: Member[] = [
  {
    id: 'keys',
    name: 'Atharv Goyal',
    handle: 'keys_',
    role: 'President and founder',
    categories: ['leadership', 'core', 'ctf', 'cryptic'],
    bio: 'Started Sch1z0 to give students a place to break things properly. Sets the direction, writes levels for both tracks and keeps the whole thing running.',
    expertise: ['Web exploitation', 'Cryptography', 'Puzzle design', 'Leadership'],
    socials: [{ label: 'Instagram', href: 'https://www.instagram.com/atharvbeats/' }],
  },
  {
    id: 'firefeet',
    name: 'Siddhartha Agrawal',
    handle: 'firefeet',
    role: 'Admin team',
    categories: ['core', 'cryptic'],
    bio: 'Lives in the cryptic hunt track, building layered clues that reward lateral thinking. Happiest when a hint looks harmless and isn\'t.',
    expertise: ['OSINT', 'Wordplay', 'Steganography', 'Puzzle design'],
    socials: [{ label: 'Instagram', href: 'https://www.instagram.com/s1d.w/' }],
  },
  {
    id: 'itznub',
    name: 'Atharva Singh Negi',
    handle: 'itznub',
    role: 'Admin team',
    categories: ['core', 'ctf', 'cryptic'],
    bio: 'Believes every cipher can be cracked with enough patience. Builds and tests levels across both tracks.',
    expertise: ['Cryptography', 'Classical ciphers', 'Reverse engineering', 'OSINT'],
    socials: [{ label: 'Instagram', href: 'https://www.instagram.com/nubshalldecipherit/' }],
  },
  {
    id: 'match',
    name: 'Nilay Mishra',
    handle: 'match',
    role: 'Admin team',
    categories: ['core', 'ctf', 'cryptic'],
    bio: 'Digs through files, packets and metadata for the detail everyone else missed. Writes forensics heavy CTF levels and hunt clues.',
    expertise: ['Forensics', 'Web exploitation', 'OSINT'],
    socials: [{ label: 'Instagram', href: 'https://www.instagram.com/geela_paani_/' }],
  },
  {
    id: 'mr-pixel',
    name: 'Mr. Pixel',
    role: 'Admin team',
    categories: ['core', 'ctf', 'cryptic'],
    bio: 'Hides things in plain sight, usually inside an image. Behind most of the visual and stego puzzles on both tracks.',
    expertise: ['Steganography', 'Image forensics', 'Puzzle design'],
  },
  {
    id: 'anshu',
    name: 'Anshuman',
    handle: 'anshu',
    role: 'Admin team',
    categories: ['core', 'ctf', 'cryptic'],
    bio: 'Keeps the challenge infrastructure up and the levels fair. Comfortable anywhere there\'s a terminal.',
    expertise: ['Linux', 'Networking', 'Web exploitation'],
  },
  {
    id: 'zeus',
    name: 'Agastya',
    handle: 'Zeus',
    role: 'Teacher',
    categories: ['ctf', 'cryptic'],
    bio: 'Teaches and mentors Sch1z0 players, turning stuck moments into lessons. Guides newcomers through their first CTF levels and hunts.',
    expertise: ['Mentoring', 'Cryptography', 'Problem solving'],
  },
]

/*
TEMPLATE — copy into MEMBERS above:
{
  id: 'alias',
  name: 'Full Name',
  handle: 'alias',
  role: 'Co-founder, CTF lead',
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
