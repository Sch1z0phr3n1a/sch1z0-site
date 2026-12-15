import { CONTACT, DISCORD_URL, INSTAGRAM_URL, MAILTO } from './site'

/** Edit answers freely. Keep them accurate: do not add requirements Sch1z0 hasn’t set. */
export type Faq = { q: string; a: string; links?: { label: string; href: string }[] }

export const FAQS: Faq[] = [
  {
    q: 'What is Sch1z0?',
    a: 'Sch1z0 is an independent, student-led cybersecurity organisation focused on Capture The Flag (CTF) competitions, cryptic hunts, cryptography, puzzle-solving and unconventional problem-solving. We run daily CTF and cryptic hunt levels for our community on Discord.',
  },
  {
    q: 'What is a CTF?',
    a: 'A Capture The Flag is a cybersecurity challenge where you find a hidden piece of text, the “flag”, by solving a technical problem. That might mean exploiting a deliberately vulnerable web app, breaking a weak cipher, analysing a file, or reverse engineering a program. It’s a legal, purpose-built way to practise real security skills.',
  },
  {
    q: 'What are cryptic hunts?',
    a: 'Cryptic hunts are online puzzle trails. Each level gives you a clue, such as an image, some text, a link or a cipher, and you have to work out the answer through lateral thinking, decoding and research. The answer unlocks the next level.',
  },
  {
    q: 'What are daily levels?',
    a: 'Every day we release new levels on our Discord: one ecosystem for CTF challenges and one for cryptic hunts. They’re a steady way to keep sharpening your skills and to solve alongside the community.',
  },
  {
    q: 'How do I join Sch1z0?',
    a: 'Join our Discord server. That’s where the daily levels, discussions and the community live. You can also follow us on Instagram for updates.',
    links: [
      { label: 'Join the Discord', href: DISCORD_URL },
      { label: 'Instagram @sch1.z0', href: INSTAGRAM_URL },
    ],
  },
  {
    q: 'Do I need prior cybersecurity experience?',
    a: 'Sch1z0 doesn’t publish any experience requirement. The daily levels are built around progressive difficulty and the community is built around collaborative learning, so curiosity is the best place to start.',
  },
  {
    q: 'Where do I participate in challenges?',
    a: 'All daily CTF and cryptic hunt levels are released and played through our Discord server. This website introduces the challenge ecosystem; the actual levels live on Discord.',
    links: [{ label: 'Go to Discord', href: DISCORD_URL }],
  },
  {
    q: 'How do I become a member?',
    a: 'Joining the Discord makes you part of the Sch1z0 community. If you’re interested in a more involved role with the team, reach out to the organisers directly on the server.',
    links: [{ label: 'Join the Discord', href: DISCORD_URL }],
  },
  {
    q: 'How do I contact Sch1z0 for business or partnerships?',
    a: `Email the team at ${CONTACT.email} for sponsorships, collaborations, events or any other business enquiry.`,
    links: [{ label: CONTACT.email, href: MAILTO }],
  },
]
