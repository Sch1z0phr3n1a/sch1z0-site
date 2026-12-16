export type NavItem = { label: string; to: string; index: string; children?: NavItem[] }

/** Primary navigation. Order here = order in the nav bar and mobile menu. */
export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/', index: '00' },
  { label: 'About', to: '/about', index: '01' },
  {
    label: 'Challenges',
    to: '/challenges',
    index: '02',
    children: [
      { label: 'CTF Levels', to: '/challenges/ctf', index: '02.1' },
      { label: 'Cryptic Hunt', to: '/challenges/cryptic', index: '02.2' },
      { label: 'Level archive', to: '/archive', index: '02.3' },
      { label: 'Hall of fame', to: '/hall-of-fame', index: '02.4' },
    ],
  },
  { label: 'Members', to: '/members', index: '03' },
  { label: 'Community', to: '/community', index: '04' },
  { label: 'HQ', to: '/hq', index: '05' },
]

export const FOOTER_LINKS: { title: string; links: { label: string; to: string }[] }[] = [
  {
    title: 'Explore',
    links: [
      { label: 'About', to: '/about' },
      { label: 'Members', to: '/members' },
      { label: 'Community', to: '/community' },
      { label: 'HQ', to: '/hq' },
    ],
  },
  {
    title: 'Challenges',
    links: [
      { label: 'Challenge HQ', to: '/challenges' },
      { label: 'CTF Levels', to: '/challenges/ctf' },
      { label: 'Cryptic Hunt', to: '/challenges/cryptic' },
      { label: 'Level archive', to: '/archive' },
      { label: 'Hall of fame', to: '/hall-of-fame' },
      { label: 'FAQ', to: '/faq' },
    ],
  },
]
