import type { ReactNode } from 'react'

/** Classic tab strip. The panel underneath scrolls on its own. */
export function Tabs<T extends string>({ tabs, value, onChange, children }: { tabs: { id: T; label: string }[]; value: T; onChange: (t: T) => void; children: ReactNode }) {
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <menu role="tablist" className="os-tabs">
        {tabs.map((t) => (
          <li key={t.id} role="tab" aria-selected={t.id === value}>
            <a
              href={`#${t.id}`}
              onClick={(e) => {
                e.preventDefault()
                onChange(t.id)
              }}
            >
              {t.label}
            </a>
          </li>
        ))}
      </menu>
      <div className="window os-tabpanel" role="tabpanel">
        <div className="window-body os-scroll">{children}</div>
      </div>
    </div>
  )
}

export function StatusBar({ cells }: { cells: ReactNode[] }) {
  return (
    <div className="status-bar">
      {cells.map((c, i) => (
        <p key={i} className="status-bar-field">
          {c}
        </p>
      ))}
    </div>
  )
}

/** Difficulty as five little LEDs. */
export function Pips({ n }: { n: number }) {
  return (
    <span className="inline-flex gap-[2px] align-middle" aria-label={`Difficulty ${n} of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={`os-pip ${i < n ? 'on' : ''}`} />
      ))}
    </span>
  )
}

export const Path = ({ children, right }: { children: ReactNode; right?: ReactNode }) => (
  <div className="os-path">
    <span>{children}</span>
    {right && <span>{right}</span>}
  </div>
)

/** A segmented progress bar, filled block by block. */
export function Meter({ value, max, blocks = 20 }: { value: number; max: number; blocks?: number }) {
  const on = Math.round((value / Math.max(max, 1)) * blocks)
  return (
    <div className="os-meter" role="progressbar" aria-valuenow={value} aria-valuemax={max}>
      {Array.from({ length: blocks }, (_, i) => (
        <span key={i} className={i < on ? 'on' : ''} />
      ))}
    </div>
  )
}
