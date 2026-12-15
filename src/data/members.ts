/**
 * SCH1Z0 MEMBERS DIRECTORY DATA
 * Bios and expertise are drafts written for the site; ask each member to confirm or edit theirs.
 * To add a member, copy the TEMPLATE at the bottom into MEMBERS. Photos go in /public/members/<id>.jpg,
 * or set discordId to use their Discord avatar (needs DISCORD_BOT_TOKEN on Vercel).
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
  /** Discord user ID. Their current Discord avatar is used when no photo is set. */
  discordId?: string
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
    discordId: '1078538806921285662',
    name: 'Atharv Goyal',
    handle: 'keys_',
    role: 'President and founder',
    categories: ['leadership', 'core', 'ctf', 'cryptic'],
    bio: 'Started Sch1z0 to give students a place to break things properly. Works across every field, sets the direction and keeps the whole thing running.',
    expertise: ['Web exploitation', 'Cryptography', 'Forensics', 'Reverse engineering', 'OSINT', 'Steganography', 'Puzzle design', 'Leadership'],
    socials: [
      { label: 'GitHub', href: 'https://github.com/cryptickeys-hellfire' },
      { label: 'Instagram', href: 'https://www.instagram.com/atharvbeats/' },
    ],
  },
  {
    id: 'firefeet',
    discordId: '772375924926578708',
    name: 'Siddhartha Agrawal',
    handle: 'firefeet',
    role: 'Admin team',
    categories: ['core', 'cryptic'],
    bio: 'Lives in the cryptic hunt track, building layered clues that reward lateral thinking. Happiest when a hint looks harmless and isn\'t.',
    expertise: ['Cryptic hunts', 'OSINT', 'Wordplay', 'Lateral thinking', 'Steganography', 'Puzzle design'],
    socials: [{ label: 'Instagram', href: 'https://www.instagram.com/s1d.w/' }],
  },
  {
    id: 'itznub',
    discordId: '952838363587706880',
    name: 'Atharv Singh Negi',
    handle: 'itznub',
    role: 'Admin team',
    categories: ['core', 'ctf', 'cryptic'],
    bio: 'Believes every puzzle can be cracked with enough patience. Builds and tests levels across every field on both tracks.',
    expertise: ['Web exploitation', 'Cryptography', 'Forensics', 'Reverse engineering', 'OSINT', 'Steganography', 'Puzzle design'],
    socials: [{ label: 'Instagram', href: 'https://www.instagram.com/nubshalldecipherit/' }],
  },
  {
    id: 'match',
    discordId: '900207027127730248',
    name: 'Nilay Mishra',
    handle: 'match',
    role: 'Admin team',
    categories: ['core', 'ctf', 'cryptic'],
    bio: 'Spends most of the time in the cryptic hunt track, chasing the detail everyone else missed. Writes hunt clues that hide in plain sight.',
    expertise: ['Cryptic hunts', 'OSINT', 'Wordplay', 'Cryptography', 'Puzzle design'],
    socials: [{ label: 'Instagram', href: 'https://www.instagram.com/geela_paani_/' }],
  },
  {
    id: 'mr-pixel',
    discordId: '875365673449189438',
    name: 'Mr. Pixel',
    role: 'Admin team',
    categories: ['core', 'ctf', 'cryptic'],
    bio: 'Mostly in the CTF track, building levels that hide things in files, binaries and images. Behind many of the forensics and stego challenges.',
    expertise: ['Web exploitation', 'Forensics', 'Reverse engineering', 'Binary exploitation', 'Steganography'],
  },
  {
    id: 'anshu',
    discordId: '1020610771765436436',
    name: 'Anshuman Sharma',
    handle: 'anshu',
    role: 'Admin team',
    categories: ['core', 'ctf', 'cryptic'],
    bio: 'Leans towards the cryptic hunt track, writing clues that need research and a little patience. Also keeps the levels fair and running.',
    expertise: ['Cryptic hunts', 'OSINT', 'Research', 'Lateral thinking', 'Classical ciphers'],
  },
  {
    id: 'zeus',
    discordId: '844557128139014205',
    name: 'Agastya',
    handle: 'Zeus',
    role: 'Teacher',
    categories: ['ctf', 'cryptic'],
    bio: 'Teaches and mentors Sch1z0 players across every field, turning stuck moments into lessons. Guides newcomers through their first CTF levels and hunts.',
    expertise: ['Web exploitation', 'Cryptography', 'Forensics', 'Reverse engineering', 'OSINT', 'Steganography', 'Puzzle design', 'Mentoring'],
    socials: [
      { label: 'GitHub', href: 'https://github.com/zeusssz' },
      { label: 'Instagram', href: 'https://www.instagram.com/solocompuuter/' },
    ],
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
  discordId: '123456789012345678',
  bio: 'One or two sentences, supplied by the member.',
  expertise: ['Web', 'Cryptography'],
  socials: [{ label: 'GitHub', href: 'https://github.com/alias' }],
  achievements: ['Only verified results'],
},
*/

export const visibleMembers = () => MEMBERS.filter((m) => SHOW_PLACEHOLDERS || !m.placeholder)
export const hasVerifiedMembers = () => MEMBERS.some((m) => !m.placeholder)
