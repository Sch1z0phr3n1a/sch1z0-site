import { createStore, load, save } from './store'

/** Every secret on the desktop. The hint is what Secrets.exe shows before you find it. */
export const EGGS = [
  { id: 'flag', name: 'First flag', hint: 'The warm-up in the command prompt has a flag. Submit it.' },
  { id: 'konami', name: 'Old habits', hint: 'Up, up, down, down. You know the rest.' },
  { id: 'clock', name: 'Time is a construct', hint: 'Something in the corner does not like being poked.' },
  { id: 'recycle', name: 'Dumpster diving', hint: 'Somebody deleted something they should have shredded.' },
  { id: 'robots', name: 'Polite crawler', hint: 'Every website keeps a note for robots. So does ours.' },
  { id: 'admin', name: 'Front door', hint: 'There is a login page. The password is a word from the home page clue.' },
  { id: 'source', name: 'Read the source', hint: 'Browsers can show you what a page is made of.' },
  { id: 'room404', name: 'Room 404', hint: 'A hotel room that is never available. Book it anyway.' },
  { id: 'devnotes', name: 'Browser history', hint: 'The browser remembers a page that the bookmarks do not.' },
  { id: 'sudo', name: 'Nice try', hint: 'Ask the command prompt for more power than it should give you.' },
  { id: 'null', name: 'The null in sch1z0', hint: 'The 0 in the big logo has something in its middle.' },
  { id: 'typed', name: 'Say my name', hint: 'With nothing open, type the name of the club on the desktop.' },
  { id: 'donotclick', name: 'Do not click', hint: 'Right-click the desktop and read the menu carefully.' },
  { id: 'shutdown', name: 'Never off', hint: 'Try to turn it off.' },
] as const

export type EggId = (typeof EGGS)[number]['id']

const KEY = 'sch1z0os:eggs'
export const eggs = createStore<{ found: Partial<Record<EggId, number>>; toast: EggId | null }>({ ...load(KEY, { found: {} }), toast: null })

let timer: ReturnType<typeof setTimeout> | undefined

/** Mark a secret found and pop the tray balloon. Finding one twice does nothing. */
export function find(id: EggId) {
  // pages call this while rendering, so record it just after
  queueMicrotask(() => record(id))
}

function record(id: EggId) {
  const s = eggs.get()
  if (s.found[id]) return
  const found = { ...s.found, [id]: Date.now() }
  save(KEY, { found })
  eggs.set({ found, toast: id })
  clearTimeout(timer)
  timer = setTimeout(() => eggs.set((x) => ({ ...x, toast: null })), 6000)
}

export const resetEggs = () => {
  save(KEY, { found: {} })
  eggs.set({ found: {}, toast: null })
}
