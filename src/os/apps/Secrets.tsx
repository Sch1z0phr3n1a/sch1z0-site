import { useState } from 'react'
import { EGGS, eggs, resetEggs } from '../eggs'
import { Meter, Path, StatusBar } from '../ui'
import Icon from '../icons'

export default function Secrets() {
  const found = eggs.use((s) => s.found)
  const [hints, setHints] = useState(false)
  const n = Object.keys(found).length
  return (
    <>
      <div className="os-scroll os-pad">
        <Path right={`${n} / ${EGGS.length}`}>C:\SCH1Z0\SECRETS</Path>
        <h2 className="os-title">Secrets</h2>
        <p>There are {EGGS.length} things hidden on this desktop. Finding them is the warm-up.</p>
        <div className="mt-3">
          <Meter value={n} max={EGGS.length} blocks={EGGS.length} />
        </div>
        {n === EGGS.length && (
          <fieldset className="mt-3">
            <legend>All found</legend>
            <p>You read the source. Screenshot this window and post it in #general; the admins keep a list.</p>
          </fieldset>
        )}
        <div className="field-row mt-3">
          <input id="sec-hints" type="checkbox" checked={hints} onChange={(e) => setHints(e.target.checked)} />
          <label htmlFor="sec-hints">Show hints for the ones I have not found</label>
        </div>
        <ul className="os-secrets mt-3">
          {EGGS.map((e) => {
            const at = found[e.id]
            return (
              <li key={e.id} className={at ? 'found' : ''}>
                <Icon name={at ? 'info' : 'lock'} size={16} />
                <div>
                  <b>{at ? e.name : '???'}</b>
                  {at ? <span className="os-mono"> found {new Date(at).toLocaleDateString()}</span> : hints && <p>{e.hint}</p>}
                </div>
              </li>
            )
          })}
        </ul>
        {n > 0 && (
          <div className="os-btnrow mt-4">
            <button onClick={() => confirm('Forget every secret you have found?') && resetEggs()}>Reset progress</button>
          </div>
        )}
      </div>
      <StatusBar cells={[`${n} found`, `${EGGS.length - n} left`]} />
    </>
  )
}
