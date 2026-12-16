/**
 * SCH1Z0 — LEVEL ARCHIVE
 * SAMPLE DATA: these levels are illustrative. Replace them with the real ones from the server.
 * One entry per level; the archive page, the drop calendar and the home page carousel all read from here.
 * Never put answers or flags in this file: it ships to every visitor's browser.
 */
export type Track = 'CTF' | 'Cryptic'

export type Level = {
  id: string
  track: Track
  title: string
  /** YYYY-MM-DD, the night it dropped (IST) */
  date: string
  /** 1 to 5 */
  difficulty: 1 | 2 | 3 | 4 | 5
  tags: string[]
  blurb: string
  /** shown blurred until clicked */
  hints: string[]
  solves: number
  /** handle of the first solver, links to the hall of fame */
  firstBlood?: string
}

export const LEVELS: Level[] = [
  { id: '0x2D', track: 'CTF', title: 'XOR the cat', date: '2026-12-15', difficulty: 2, tags: ['crypto'], blurb: 'One key byte, one image, and a file header everybody knows by heart.', hints: ['What do the first bytes of every JPEG look like?', 'If you know the plaintext, you know the key.'], solves: 31, firstBlood: 'null_byte' },
  { id: 'C-120', track: 'Cryptic', title: 'Room 404', date: '2026-12-15', difficulty: 5, tags: ['osint', 'web'], blurb: 'A hotel website with a room that is never available. Book it anyway.', hints: ['Not every page is linked from the menu.', 'Hotels number rooms by floor.'], solves: 4, firstBlood: 'quietmoth' },
  { id: '0x2C', track: 'CTF', title: 'Pickled', date: '2026-12-14', difficulty: 4, tags: ['python', 'rev'], blurb: 'A save file for a tiny game. Load it and you win. Load it wrong and it loads you.', hints: ['What does pickle do when it meets __reduce__?'], solves: 12, firstBlood: 'r3volver' },
  { id: 'C-119', track: 'Cryptic', title: 'Dead letters', date: '2026-12-14', difficulty: 3, tags: ['cipher', 'history'], blurb: 'Five postcards, one sender, and a stamp collection that spells something.', hints: ['Look at the stamps, not the writing.', 'Each stamp has a country. Each country has a letter.'], solves: 19, firstBlood: 'inkblot' },
  { id: '0x2B', track: 'CTF', title: 'Sticky notes', date: '2026-12-13', difficulty: 1, tags: ['forensics'], blurb: 'Somebody screenshotted their desktop. The wallpaper is not the interesting part.', hints: ['Zoom in on the sticky note app.'], solves: 47, firstBlood: 'null_byte' },
  { id: 'C-118', track: 'Cryptic', title: 'Liner notes', date: '2026-12-13', difficulty: 4, tags: ['music', 'acrostic'], blurb: 'Track list of an album that does not exist. Read it the way the artist intended.', hints: ['Artists choose the order of the tracks for a reason.'], solves: 9, firstBlood: 'quietmoth' },
  { id: '0x2A', track: 'CTF', title: 'Off by one', date: '2026-12-12', difficulty: 2, tags: ['web', 'logic'], blurb: 'A login form that checks every character of your password except the one that matters.', hints: ['Where does the loop start?'], solves: 38, firstBlood: 'lambda_lin' },
  { id: 'C-117', track: 'Cryptic', title: 'Platform 9', date: '2026-12-12', difficulty: 3, tags: ['geo', 'wordplay'], blurb: 'A photo of a railway clock, stopped at a time that is also a postcode.', hints: ['Six digits.', 'Which country writes postcodes as six numbers?'], solves: 22, firstBlood: 'inkblot' },
  { id: '0x29', track: 'CTF', title: 'Robots only', date: '2026-12-11', difficulty: 1, tags: ['web'], blurb: 'The site asks politely that search engines stay out of one folder.', hints: ['Every site has a file just for robots.'], solves: 55, firstBlood: 'tinfoil' },
  { id: 'C-116', track: 'Cryptic', title: 'Half past never', date: '2026-12-11', difficulty: 2, tags: ['wordplay'], blurb: 'A riddle about a clock with one hand missing.', hints: ['Which hand would you lose first?'], solves: 33, firstBlood: 'paper_tiger' },
  { id: '0x28', track: 'CTF', title: 'Base jumping', date: '2026-12-10', difficulty: 1, tags: ['encoding'], blurb: 'Seven layers of encoding, none of them base64. Probably.', hints: ['Count the characters each layer uses.'], solves: 51, firstBlood: 'lambda_lin' },
  { id: 'C-115', track: 'Cryptic', title: 'The cartographer', date: '2026-12-10', difficulty: 4, tags: ['geo', 'osint'], blurb: 'A hand-drawn map with one street that does not exist. Mapmakers do that on purpose.', hints: ['Look up "trap street".'], solves: 11, firstBlood: 'quietmoth' },
  { id: '0x27', track: 'CTF', title: 'Format string theory', date: '2026-12-09', difficulty: 4, tags: ['pwn'], blurb: 'A greeting program that repeats your name back. Maybe a little too faithfully.', hints: ['What happens if your name is %x %x %x?'], solves: 8, firstBlood: 'r3volver' },
  { id: 'C-114', track: 'Cryptic', title: 'Choir practice', date: '2026-12-09', difficulty: 3, tags: ['music', 'cipher'], blurb: 'Sheet music for a hymn nobody sings. The notes are not just notes.', hints: ['A to G are letters too.'], solves: 16, firstBlood: 'inkblot' },
  { id: '0x26', track: 'CTF', title: 'Cookie monster', date: '2026-12-08', difficulty: 2, tags: ['web'], blurb: 'You are logged in as guest. The cookie says so. Cookies can be persuaded.', hints: ['Is the cookie signed?'], solves: 40, firstBlood: 'tinfoil' },
  { id: 'C-113', track: 'Cryptic', title: 'Library card', date: '2026-12-08', difficulty: 2, tags: ['wordplay', 'books'], blurb: 'Six call numbers from a library that only stocks one author.', hints: ['Dewey had a system.'], solves: 29, firstBlood: 'paper_tiger' },
  { id: '0x25', track: 'CTF', title: 'Strings attached', date: '2026-12-07', difficulty: 1, tags: ['rev'], blurb: 'A binary that refuses to tell you the password. It did not hide it very well.', hints: ['There is a command with the same name as this level.'], solves: 58, firstBlood: 'null_byte' },
  { id: 'C-112', track: 'Cryptic', title: 'Tide tables', date: '2026-12-07', difficulty: 5, tags: ['osint', 'science'], blurb: 'A list of times and heights from a harbour that changed its name.', hints: ['High tide twice a day.', 'Old maps remember old names.'], solves: 3, firstBlood: 'quietmoth' },
  { id: '0x24', track: 'CTF', title: 'Padding oracle, kind of', date: '2026-12-06', difficulty: 5, tags: ['crypto'], blurb: 'The server tells you exactly when your ciphertext is wrong. That is the bug.', hints: ['Different errors are information.'], solves: 5, firstBlood: 'r3volver' },
  { id: 'C-111', track: 'Cryptic', title: 'Second breakfast', date: '2026-12-06', difficulty: 1, tags: ['books', 'wordplay'], blurb: 'A menu for a meal most people skip.', hints: ['Count the meals of a famous hobbit.'], solves: 49, firstBlood: 'paper_tiger' },
]

export const levelsByDate = () => {
  const m = new Map<string, Level[]>()
  for (const l of LEVELS) m.set(l.date, [...(m.get(l.date) ?? []), l])
  return m
}
