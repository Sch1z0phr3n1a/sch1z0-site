import { useEffect, useState } from 'react'
import PixelLogo from '../PixelLogo'
import { Path, Pips, StatusBar } from '../ui'
import { launch } from '../apps'
import { LEVELS } from '../../data/archive'
import { SITE } from '../../data/site'
import { EGGS, eggs } from '../eggs'

function useDrop() {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])
  const d = new Date(now)
  const ist = new Date(now + (d.getTimezoneOffset() + 330) * 60_000)
  const drop = new Date(ist)
  drop.setHours(21, 0, 0, 0)
  if (drop <= ist) drop.setDate(drop.getDate() + 1)
  const s = Math.floor((drop.getTime() - ist.getTime()) / 1000)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${pad(Math.floor(s / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`
}

export default function Welcome() {
  const left = useDrop()
  const found = eggs.use((s) => Object.keys(s.found).length)
  const tonight = LEVELS.slice(0, 2)
  return (
    <>
      <div className="os-scroll os-pad">
        <Path right="drag the title bar">C:\SCH1Z0</Path>
        <PixelLogo className="mx-auto mt-6 block h-auto max-h-[150px] w-full" />
        <hr className="os-rule mt-6" />
        <div className="mt-5 grid gap-6 md:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="os-lead">{SITE.tagline}.</p>
            <p className="mt-3">
              A student-run club for CTFs and cryptic hunts. Two levels go up on the Discord every night, one of each. The rest of the night is spent arguing about which one is harder.
            </p>
            <div className="os-btnrow mt-5">
              <button className="default" onClick={() => launch('join')}>
                Enter
              </button>
              <button onClick={() => launch('challenges', 'tonight')}>Tonight's levels</button>
              <button onClick={() => launch('browser')}>Open the browser</button>
            </div>
          </div>
          <fieldset>
            <legend>Next drop</legend>
            <p className="os-count" aria-label={`Next levels in ${left}`}>
              {left}
            </p>
            <p className="os-mono mt-1">21:00 IST · every night</p>
            <ul className="mt-3 space-y-1.5">
              {tonight.map((l) => (
                <li key={l.id} className="flex items-center gap-2">
                  <span className="os-mono w-12">{l.id}</span>
                  <button className="os-link flex-1 text-left" onClick={() => launch('challenges', 'tonight')}>
                    {l.title}
                  </button>
                  <Pips n={l.difficulty} />
                </li>
              ))}
            </ul>
          </fieldset>
        </div>
      </div>
      <StatusBar cells={['ready', `${SITE.memberCount} members`, `${found}/${EGGS.length} secrets`]} />
    </>
  )
}
