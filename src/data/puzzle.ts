/**
 * The demo cryptic puzzle on /challenges/cryptic.
 * Answers are stored only as SHA-256 hashes of the normalised answer
 * (lowercase, letters & digits only). Normalise: answer.toLowerCase().replace(/[^a-z0-9]/g, '')
 */
export type PuzzleStage = {
  id: string
  title: string
  kind: string
  prompt: string
  clue: string
  hint: string
  answerHash: string
  /** enables the interactive shift-wheel decoder for this stage */
  decoder?: 'shift'
}

export const PUZZLE: PuzzleStage[] = [
  {
    id: 'wheel',
    title: 'The Wheel',
    kind: 'Substitution',
    prompt: 'Our motto, turned halfway around the wheel. Bring it home.',
    clue: 'GUVAX QVSSRERAG',
    hint: 'Twenty-six letters. Half of them is the key. Try the decoder.',
    answerHash: '7dcce26a3eb4dc2c62be8de88c457b0937ceffdf033019e3a80f35165ddefb75',
    decoder: 'shift',
  },
  {
    id: 'sixtyfour',
    title: 'Sixty-Four',
    kind: 'Encoding',
    prompt: 'The second half of the motto, hiding in an alphabet sixty-four characters wide.',
    clue: 'YnJlYWsgcGF0dGVybnM=',
    hint: 'That trailing “=” is padding. Which encoding pads like that?',
    answerHash: '0c0ff11b984bb85eb5231b8e77ddf436c12bf0f55af3a1c1f7217651fe45f727',
  },
  {
    id: 'name',
    title: 'The Name',
    kind: 'Lateral',
    prompt: 'Six characters. A one stands where an eye should be; a zero closes the circle. You’ve been reading me all along.',
    clue: 's c h ? z ?',
    hint: 'Look at the logo. Then look at it the way a hacker spells.',
    answerHash: '0f518d2cfd8123a73795425bbf2a262241b1a30d623a76a75004ed59e331a608',
  },
]

export const normaliseAnswer = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '')
