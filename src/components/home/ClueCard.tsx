import { useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { CLUE } from '../../data/lively'

/** A one-line cryptic clue with an answer box. */
export default function ClueCard() {
  const [value, setValue] = useState('')
  const [state, setState] = useState<'idle' | 'wrong' | 'right'>('idle')
  const [hint, setHint] = useState(false)

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const ok = value.toLowerCase().replace(/[^a-z]/g, '') === CLUE.answer
    setState(ok ? 'right' : 'wrong')
    if (ok) toast('Solved', { description: 'ROT13, the oldest trick on the server' })
  }

  return (
    <div className="flex h-full flex-col border border-line-strong bg-graphite p-6">
      <span className="font-mono text-[0.75rem] text-mute">cryptic warm-up</span>
      <p className="mt-10 font-display text-[clamp(2.6rem,5vw,4rem)] font-medium leading-none tracking-[0.12em] text-bone [font-stretch:125%]">{CLUE.text}</p>
      <p className="t-body mt-4">{CLUE.prompt}</p>
      <form onSubmit={onSubmit} className="mt-auto pt-10">
        <label htmlFor="clue" className="t-label text-mute">Your answer</label>
        <div className="mt-2 flex">
          <input
            id="clue"
            value={value}
            onChange={(e) => {
              setValue(e.target.value)
              setState('idle')
            }}
            autoComplete="off"
            className="h-11 min-w-0 flex-1 border border-line-strong bg-ink px-3 font-mono text-bone outline-none focus:border-bone"
          />
          <button className="h-11 border border-l-0 border-line-strong px-4 text-[0.9rem] text-bone transition-colors hover:bg-slate">Check</button>
        </div>
        <p className="mt-3 min-h-[1.5rem] text-[0.88rem]" aria-live="polite">
          {state === 'right' && <span className="text-[#4cc38a]">Yes. Round and round</span>}
          {state === 'wrong' && <span className="text-accent-soft">Not quite</span>}
          {state === 'idle' &&
            (hint ? (
              <span className="text-mute">{CLUE.hint}</span>
            ) : (
              <button type="button" onClick={() => setHint(true)} className="text-mute underline decoration-line-strong underline-offset-4 hover:text-bone">
                Need a nudge
              </button>
            ))}
        </p>
      </form>
    </div>
  )
}
