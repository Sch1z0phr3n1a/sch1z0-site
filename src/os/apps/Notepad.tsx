import { useEffect, useState } from 'react'
import { patch, type Win } from '../wm'
import { find, EGGS } from '../eggs'
import { DISCORD_URL } from '../../data/site'

export const FILES: Record<string, { name: string; text: string }> = {
  readme: {
    name: 'readme.txt',
    text: `welcome to sch1z0 OS.

this is the club's website. it is also a desktop, because a normal website felt too easy to read.

- double-click an icon to open it (one tap on a phone)
- drag windows by the title bar, resize from the corner
- the taskbar keeps track of what is open
- Start has everything else

there are ${EGGS.length} secrets hidden in here. some are in the browser, some are in the command prompt, one is in the bin. Secrets.exe in the tray counts them.

the real levels drop on the Discord at 21:00 IST:
${DISCORD_URL}

- the admins`,
  },
  'flag.txt.bak': {
    name: 'flag.txt.bak',
    text: `TODO: rotate the warm-up flag before launch

current: c2NoMXowe2NhdHNfa2VlcF9zZWNyZXRzfQ==

(it is still valid. please do not tell anyone. - intern)`,
  },
  ideas: {
    name: 'level_ideas_DO_NOT_LEAK.txt',
    text: `level ideas

1. a level hidden inside the club website                 [done]
2. a cipher where the key is the drop time                 [maybe]
3. a hotel that only has room 404                          [done, see the browser]
4. a cryptic level that is just a photo of the admin's cat [vetoed by the cat]
5. make the website a whole operating system               [why did we do this]`,
  },
  classified: {
    name: 'classified.txt',
    text: `CLASSIFIED

if you are reading this you typed the club's name into a website for no reason.

that is the right instinct.

the real puzzles do not live here. they drop every night at 21:00 IST in the server, and they are harder than anything on this desktop.

${DISCORD_URL}`,
  },
}

export default function Notepad({ win }: { win: Win }) {
  const file = FILES[win.arg ?? 'readme'] ?? FILES.readme
  const [text, setText] = useState(file.text)
  useEffect(() => {
    setText(file.text)
    if (!win.title.includes(file.name)) patch(win.id, { title: `${file.name} - Notepad` })
    if (win.arg === 'flag.txt.bak') find('recycle')
  }, [file, win.arg, win.id, win.title])
  return (
    <>
      <div className="os-menubar" role="menubar">
        <span>File</span>
        <span>Edit</span>
        <span>Search</span>
        <span>Help</span>
      </div>
      <textarea className="os-notepad" value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} aria-label={file.name} />
    </>
  )
}
