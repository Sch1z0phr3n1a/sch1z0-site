/**
 * SCH1Z0 — HALL OF FAME
 * SAMPLE DATA: the handles and feats below are illustrative. Replace them with the real hall of fame from the server
 * before this goes live, so nobody is credited with something they did not do.
 */
export type Feat = 'First blood' | 'Streak' | 'Writeup' | 'Legend' | 'Lore'

export type Legend = {
  handle: string
  title: string
  citation: string
  stats: { k: string; v: string }[]
}

export type Entry = {
  date: string
  handle: string
  feat: Feat
  text: string
  /** level id from the archive, if the feat is about one */
  level?: string
}

/** Inducted for good: the top of the wall. */
export const LEGENDS: Legend[] = [
  { handle: 'quietmoth', title: 'The cryptic whisperer', citation: 'Took first blood on every five-pip cryptic level this season, usually before the channel had finished reading the clue.', stats: [{ k: 'levels solved', v: '214' }, { k: 'hints used', v: '0' }, { k: 'longest streak', v: '41' }] },
  { handle: 'r3volver', title: 'Breaks what others patch', citation: 'Solved every pwn and crypto level since the archive started, and wrote up most of them.', stats: [{ k: 'levels solved', v: '187' }, { k: 'writeups pinned', v: '12' }, { k: 'longest streak', v: '28' }] },
  { handle: 'null_byte', title: 'Fastest hands on the server', citation: 'Holds the record for the quickest first blood: the warm-up of 0x25 in under two minutes.', stats: [{ k: 'levels solved', v: '203' }, { k: 'record', v: '1m 48s' }, { k: 'longest streak', v: '19' }] },
]

/** Everything else, newest first. */
export const ENTRIES: Entry[] = [
  { date: '2026-12-15', handle: 'quietmoth', feat: 'First blood', text: 'First and, for six hours, only solve of Room 404', level: 'C-120' },
  { date: '2026-12-15', handle: 'null_byte', feat: 'First blood', text: 'Took XOR the cat four minutes after the drop', level: '0x2D' },
  { date: '2026-12-14', handle: 'r3volver', feat: 'Writeup', text: 'Pinned writeup for Pickled, with a diagram of the exploit chain', level: '0x2C' },
  { date: '2026-12-14', handle: 'inkblot', feat: 'Streak', text: 'Thirty nights in a row on the cryptic track' },
  { date: '2026-12-12', handle: 'lambda_lin', feat: 'First blood', text: 'Spotted the loop starting at 1 in Off by one', level: '0x2A' },
  { date: '2026-12-11', handle: 'paper_tiger', feat: 'Lore', text: 'Answered Half past never with a better riddle. It is now level C-121', level: 'C-116' },
  { date: '2026-12-10', handle: 'quietmoth', feat: 'First blood', text: 'Found the trap street in The cartographer', level: 'C-115' },
  { date: '2026-12-09', handle: 'r3volver', feat: 'First blood', text: 'Leaked the stack in Format string theory on the first try', level: '0x27' },
  { date: '2026-12-08', handle: 'tinfoil', feat: 'Writeup', text: 'Funniest writeup of the month: Cookie monster, told as a heist', level: '0x26' },
  { date: '2026-12-07', handle: 'null_byte', feat: 'Legend', text: 'Fastest first blood on record: Strings attached in 1m 48s', level: '0x25' },
  { date: '2026-12-07', handle: 'quietmoth', feat: 'First blood', text: 'One of three people to solve Tide tables', level: 'C-112' },
  { date: '2026-12-06', handle: 'r3volver', feat: 'First blood', text: 'Padding oracle, kind of, solved before the first hint', level: '0x24' },
]

/** How to get on the wall. */
export const CRITERIA = [
  { feat: 'First blood' as Feat, body: 'First person to solve a level. Recorded the moment the flag is accepted.' },
  { feat: 'Streak' as Feat, body: 'Thirty nights in a row on either track. Missing one resets it; we do not make exceptions for exams, sorry.' },
  { feat: 'Writeup' as Feat, body: 'A writeup the admins pin: clear enough that someone stuck could follow it, or funny enough that it does not matter.' },
  { feat: 'Lore' as Feat, body: 'Anything the server will still be talking about next month. Admins decide, loudly.' },
  { feat: 'Legend' as Feat, body: 'Inducted for good. Reserved for people who keep showing up and keep raising the bar.' },
]
