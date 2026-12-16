/**
 * Flavour content for the home page: sample levels, the shape of a day, lines from the server.
 * This is illustrative writing, not a live feed. Swap in real levels whenever you like.
 */

/** Hour (IST, 24h) when the daily levels go up. Used by the countdown on the home page. */
export const DROP_HOUR_IST = 21

export type SampleLevel = {
  n: string
  track: 'CTF' | 'Cryptic'
  title: string
  tags: string[]
  /** 1 to 5 */
  difficulty: number
  blurb: string
}

export const SAMPLE_LEVELS: SampleLevel[] = [
  { n: '0x2A', track: 'CTF', title: 'Off by one', tags: ['web', 'logic'], difficulty: 2, blurb: 'A login form that checks every character of your password except the one that matters.' },
  { n: 'C-117', track: 'Cryptic', title: 'Platform 9', tags: ['geo', 'wordplay'], difficulty: 3, blurb: 'A photo of a railway clock, stopped at a time that is also a postcode.' },
  { n: '0x2B', track: 'CTF', title: 'Sticky notes', tags: ['forensics'], difficulty: 1, blurb: 'Somebody screenshotted their desktop. The wallpaper is not the interesting part.' },
  { n: 'C-118', track: 'Cryptic', title: 'Liner notes', tags: ['music', 'acrostic'], difficulty: 4, blurb: 'Track list of an album that does not exist. Read it the way the artist intended.' },
  { n: '0x2C', track: 'CTF', title: 'Pickled', tags: ['python', 'rev'], difficulty: 4, blurb: 'A save file for a tiny game. Load it and you win. Load it wrong and it loads you.' },
  { n: 'C-119', track: 'Cryptic', title: 'Dead letters', tags: ['cipher', 'history'], difficulty: 3, blurb: 'Five postcards, one sender, and a stamp collection that spells something.' },
  { n: '0x2D', track: 'CTF', title: 'XOR the cat', tags: ['crypto'], difficulty: 2, blurb: 'One key byte, one image, and a header everybody knows by heart.' },
  { n: 'C-120', track: 'Cryptic', title: 'Room 404', tags: ['osint', 'web'], difficulty: 5, blurb: 'A hotel website with a room that is never available. Book it anyway.' },
]

/** The vulnerable check from "Off by one", shown highlighted on the home page. */
export const FEATURED_SNIPPET = `function check(input, secret) {
  // compare one character at a time
  for (let i = 1; i < secret.length; i++) {
    if (input[i] !== secret[i]) return false
  }
  return input.length === secret.length
}`

export const DAY = [
  { t: '21:00', title: 'Drop', body: 'Two levels go up together: one CTF, one cryptic. The channel goes quiet for about four minutes.' },
  { t: '21:07', title: 'First blood', body: 'Someone solves the warm-up suspiciously fast and is asked, politely, to explain.' },
  { t: '23:30', title: 'Rabbit holes', body: 'Half the server is convinced the answer is in the EXIF data. It is not in the EXIF data.' },
  { t: '02:00', title: 'Nudge', body: 'An admin posts a hint that is technically a hint. People complain. People solve.' },
  { t: '18:00', title: 'Writeups', body: 'Solvers explain their route. The cleanest one gets pinned, the funniest one gets pinned too.' },
]

export const OVERHEARD = [
  'it was base64 again. it is always base64',
  'i spent two hours on the image and the answer was the filename',
  'is "rel" a hint or are you just saying words',
  'ok who reversed the binary by hand',
  'the flag format is literally on the page',
  'i think the clock is upside down. i think i am upside down',
]

/** The toy level in the home page terminal. */
export const TERMINAL = {
  files: {
    'note.txt': 'reminder: moved the backup key somewhere nobody looks.\nit is in the picture of the cat. obviously.\n  - intern',
    'cat.jpg': 'ÿØÿà..JFIF..¥²Ã..(binary data, try strings)',
  } as Record<string, string>,
  strings: ['JFIF', 'Exif', 'Canon EOS 200D', 'comment: c2NoMXowe2NhdHNfa2VlcF9zZWNyZXRzfQ==', 'IEND'],
  flag: 'sch1z0{cats_keep_secrets}',
}

/** The toy cryptic clue beside the terminal. */
export const CLUE = {
  text: 'BEOVG',
  prompt: 'Thirteen steps back, and it is what our logo does all day',
  answer: 'orbit',
  hint: 'Twenty-six letters in the alphabet. Thirteen is exactly half',
}
