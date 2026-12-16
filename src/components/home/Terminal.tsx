import { useEffect, useRef, useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { TERMINAL } from '../../data/lively'

type Line = { kind: 'in' | 'out' | 'ok' | 'err'; text: string }

const HELP = `commands:
  ls                 list files
  cat <file>         print a file
  strings <file>     printable text inside a file
  base64 -d <text>   decode base64
  submit <flag>      check a flag
  clear              clear the screen`

const decode = (s: string) => {
  try {
    return atob(s.trim())
  } catch {
    return null
  }
}

/** A toy level you can solve in the browser: note, image, strings, base64, flag. */
export default function Terminal() {
  const [lines, setLines] = useState<Line[]>([
    { kind: 'out', text: 'sch1z0 warm-up  ·  level 0x00  ·  type help' },
  ])
  const [value, setValue] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [cursor, setCursor] = useState(-1)
  const [solved, setSolved] = useState(false)
  const body = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => {
    body.current?.scrollTo({ top: body.current.scrollHeight })
  }, [lines])

  const exec = (raw: string): Line[] => {
    const [cmd, ...rest] = raw.trim().split(/\s+/)
    const arg = rest.join(' ')
    switch (cmd) {
      case '':
        return []
      case 'help':
        return [{ kind: 'out', text: HELP }]
      case 'ls':
        return [{ kind: 'out', text: Object.keys(TERMINAL.files).join('    ') }]
      case 'cat':
        return TERMINAL.files[arg] ? [{ kind: 'out', text: TERMINAL.files[arg]! }] : [{ kind: 'err', text: `cat: ${arg || '?'}: no such file` }]
      case 'strings':
        if (arg === 'cat.jpg') return [{ kind: 'out', text: TERMINAL.strings.join('\n') }]
        if (arg === 'note.txt') return [{ kind: 'out', text: TERMINAL.files['note.txt']! }]
        return [{ kind: 'err', text: `strings: ${arg || '?'}: no such file` }]
      case 'base64': {
        const text = arg.replace(/^-d\s*/, '').replace(/^comment:\s*/, '')
        if (!arg.startsWith('-d')) return [{ kind: 'err', text: 'usage: base64 -d <text>' }]
        const out = decode(text)
        return out ? [{ kind: 'out', text: out }] : [{ kind: 'err', text: 'base64: invalid input' }]
      }
      case 'submit':
        if (arg === TERMINAL.flag) {
          if (!solved) toast('Flag accepted', { description: 'That is how most levels feel. The real ones fight back harder' })
          setSolved(true)
          return [{ kind: 'ok', text: `correct. ${TERMINAL.flag}` }]
        }
        return [{ kind: 'err', text: 'not the flag. format is sch1z0{...}' }]
      case 'sudo':
        return [{ kind: 'err', text: 'nice try' }]
      case 'whoami':
        return [{ kind: 'out', text: 'guest' }]
      default:
        return [{ kind: 'err', text: `${cmd}: command not found. type help` }]
    }
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (value.trim() === 'clear') {
      setLines([])
    } else {
      setLines((l) => [...l, { kind: 'in', text: value }, ...exec(value)])
    }
    if (value.trim()) setHistory((h) => [value, ...h])
    setCursor(-1)
    setValue('')
  }

  const color = { in: 'text-bone', out: 'text-mist', ok: 'text-[#4cc38a]', err: 'text-accent-soft' }

  return (
    <div className="flex h-full flex-col border border-line-strong bg-[#0b0b0b]" onClick={() => input.current?.focus()}>
      <div className="flex h-10 items-center justify-between border-b border-line px-4">
        <span className="font-mono text-[0.75rem] text-mute">guest@sch1z0:~/warmup</span>
        <span className="font-mono text-[0.75rem] text-mute">{solved ? 'solved' : 'unsolved'}</span>
      </div>
      <div ref={body} className="h-[240px] overflow-y-auto px-4 py-3 font-mono text-[0.82rem] leading-relaxed md:h-[340px]" data-lenis-prevent>
        {lines.map((l, i) => (
          <pre key={i} className={`whitespace-pre-wrap break-words ${color[l.kind]}`}>
            {l.kind === 'in' ? <><span className="text-accent-soft">$ </span>{l.text}</> : l.text}
          </pre>
        ))}
        <form onSubmit={onSubmit} className="flex items-center">
          <span className="font-mono text-accent-soft">$&nbsp;</span>
          <input
            ref={input}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowUp' && history.length) {
                e.preventDefault()
                const c = Math.min(cursor + 1, history.length - 1)
                setCursor(c)
                setValue(history[c]!)
              } else if (e.key === 'ArrowDown') {
                e.preventDefault()
                const c = Math.max(cursor - 1, -1)
                setCursor(c)
                setValue(c === -1 ? '' : history[c]!)
              }
            }}
            aria-label="Terminal input"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            className="w-full bg-transparent font-mono text-[0.82rem] text-bone caret-accent outline-none"
          />
        </form>
      </div>
      <div className="flex flex-wrap gap-2 border-t border-line px-4 py-3">
        {['ls', 'cat note.txt', 'strings cat.jpg'].map((c) => (
          <button
            key={c}
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setLines((l) => [...l, { kind: 'in', text: c }, ...exec(c)])
            }}
            className="h-8 border border-line px-3 font-mono text-[0.75rem] text-mist transition-colors hover:border-line-strong hover:text-bone"
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  )
}
