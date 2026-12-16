import { useEffect, useRef, useState, type FormEvent } from 'react'
import { TERMINAL } from '../../data/lively'
import { find, EGGS, eggs } from '../eggs'
import { launch, type AppId } from '../apps'
import { close, type Win } from '../wm'
import { settings } from '../settings'

const HELP = `Commands:
  dir, ls            list files
  type, cat <file>   print a file
  strings <file>     printable text inside a file
  base64 -d <text>   decode base64
  submit <flag>      check a flag
  open <app>         challenges, club, browser, join, secrets
  whoami, date, ver  the usual
  cls, clear         clear the screen
  exit               close this window

The warm-up: there is a flag somewhere in these files.`

const decode = (s: string) => {
  try {
    return atob(s.trim())
  } catch {
    return null
  }
}

const OPENABLE: Record<string, AppId> = { challenges: 'challenges', club: 'club', browser: 'browser', join: 'join', secrets: 'secrets', notepad: 'notepad', display: 'display', welcome: 'welcome' }

export default function Terminal({ win }: { win: Win }) {
  const [lines, setLines] = useState<string[]>(['sch1z0 OS [Version 0.0.21]', '(c) the people who read the source. Type help.', ''])
  const [value, setValue] = useState('')
  const [hist, setHist] = useState<string[]>([])
  const [cur, setCur] = useState(-1)
  const body = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  useEffect(() => {
    body.current?.scrollTo({ top: body.current.scrollHeight })
  }, [lines])

  const exec = (raw: string): string[] | 'clear' => {
    const [c = '', ...rest] = raw.trim().split(/\s+/)
    const cmd = c.toLowerCase()
    const arg = rest.join(' ')
    switch (cmd) {
      case '':
        return []
      case 'help':
      case '?':
        return [HELP]
      case 'dir':
      case 'ls':
        return [' Directory of C:\\SCH1Z0\\WARMUP', '', ...Object.keys(TERMINAL.files).map((f) => `  ${f}`), `         ${Object.keys(TERMINAL.files).length} file(s)`]
      case 'type':
      case 'cat':
        return TERMINAL.files[arg] ? [TERMINAL.files[arg]!] : [`File not found - ${arg || '?'}`]
      case 'strings':
        if (arg === 'cat.jpg') return [TERMINAL.strings.join('\n')]
        if (arg === 'note.txt') return [TERMINAL.files['note.txt']!]
        return [`strings: ${arg || '?'}: no such file`]
      case 'base64': {
        if (!arg.startsWith('-d')) return ['usage: base64 -d <text>']
        const out = decode(arg.replace(/^-d\s*/, '').replace(/^comment:\s*/, ''))
        return [out ?? 'base64: invalid input']
      }
      case 'submit':
        if (arg === TERMINAL.flag) {
          find('flag')
          return [`Correct. ${TERMINAL.flag}`, 'That is roughly how a level feels. The real ones fight back harder.']
        }
        return ['Not the flag. The format is sch1z0{...}']
      case 'sudo':
      case 'su':
      case 'runas':
        find('sudo')
        return ['guest is not in the sudoers file. This incident will be reported to keys_.']
      case 'rm':
      case 'del':
      case 'format':
        return ['Access is denied. Also, rude.']
      case 'whoami':
        return ['sch1z0\\guest']
      case 'date':
      case 'time':
        return [new Date().toString()]
      case 'ver':
        return ['sch1z0 OS [Version 0.0.21]']
      case 'ping':
        return [`Reply from sch1z0: bytes=32 time=${Math.floor(Math.random() * 40) + 4}ms TTL=64`]
      case 'eggs':
      case 'secrets':
        return [`${Object.keys(eggs.get().found).length} of ${EGGS.length} secrets found.`]
      case 'hack':
        settings.set((s) => ({ ...s, glitch: !s.glitch }))
        return ['ok, you are in. (you are not in.)']
      case 'open':
      case 'start': {
        const app = OPENABLE[arg.toLowerCase()]
        if (!app) return [`Cannot open '${arg}'. Try: ${Object.keys(OPENABLE).join(', ')}`]
        launch(app)
        return []
      }
      case 'exit':
        close(win.id)
        return []
      case 'cls':
      case 'clear':
        return 'clear'
      default:
        return [`'${c}' is not recognized as a command. Type help.`]
    }
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const out = exec(value)
    if (out === 'clear') setLines([])
    else setLines((l) => [...l, `C:\\SCH1Z0\\WARMUP>${value}`, ...out, ...(out.length ? [''] : [])])
    if (value.trim()) setHist((h) => [value, ...h])
    setCur(-1)
    setValue('')
  }

  return (
    <div className="os-term" ref={body} onClick={() => input.current?.focus()}>
      {lines.map((l, i) => (
        <pre key={i}>{l}</pre>
      ))}
      <form onSubmit={onSubmit} className="flex">
        <span>C:\SCH1Z0\WARMUP&gt;</span>
        <input type="text"
          ref={input}
          autoFocus
          value={value}
          aria-label="Command"
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowUp' && hist.length) {
              e.preventDefault()
              const c = Math.min(cur + 1, hist.length - 1)
              setCur(c)
              setValue(hist[c]!)
            } else if (e.key === 'ArrowDown') {
              e.preventDefault()
              const c = Math.max(cur - 1, -1)
              setCur(c)
              setValue(c === -1 ? '' : hist[c]!)
            }
          }}
        />
      </form>
    </div>
  )
}
