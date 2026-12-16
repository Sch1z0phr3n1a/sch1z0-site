import { useState } from 'react'
import { settings, type Settings } from '../settings'
import { WALLPAPERS, wallpaperUrl } from '../wallpaper'
import { Tabs } from '../ui'
import { close, type Win } from '../wm'

export default function Display({ win }: { win: Win }) {
  const [tab, setTab] = useState<'bg' | 'fx'>('bg')
  const [draft, setDraft] = useState<Settings>(settings.get())
  const apply = () => settings.set((s) => ({ ...s, wallpaper: draft.wallpaper, crt: draft.crt, glitch: draft.glitch }))
  return (
    <div className="os-pad flex flex-1 flex-col">
      <Tabs tabs={[{ id: 'bg', label: 'Background' }, { id: 'fx', label: 'Effects' }]} value={tab} onChange={setTab}>
        {tab === 'bg' ? (
          <>
            <div className="os-monitor">
              <div style={{ backgroundImage: `url(${wallpaperUrl(draft.wallpaper)})` }} />
            </div>
            <p className="mt-3">Wallpaper</p>
            <ul className="tree-view os-pick !m-0 mt-1" role="listbox" aria-label="Wallpaper">
              {WALLPAPERS.map((w) => (
                <li key={w.id} role="option" aria-selected={draft.wallpaper === w.id}>
                  <button className={draft.wallpaper === w.id ? 'sel' : ''} onClick={() => setDraft({ ...draft, wallpaper: w.id })}>
                    {w.name}
                  </button>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <>
            <fieldset>
              <legend>Visual effects</legend>
              <div className="field-row">
                <input id="fx-crt" type="checkbox" checked={draft.crt} onChange={(e) => setDraft({ ...draft, crt: e.target.checked })} />
                <label htmlFor="fx-crt">CRT scanlines</label>
              </div>
              <div className="field-row">
                <input id="fx-glitch" type="checkbox" checked={draft.glitch} onChange={(e) => setDraft({ ...draft, glitch: e.target.checked })} />
                <label htmlFor="fx-glitch">Schizo mode</label>
              </div>
            </fieldset>
            <p className="mt-3">Schizo mode has a keyboard shortcut. It is older than most of the club.</p>
          </>
        )}
      </Tabs>
      <div className="os-btnrow right mt-3">
        <button className="default" onClick={() => (apply(), close(win.id))}>OK</button>
        <button onClick={() => close(win.id)}>Cancel</button>
        <button onClick={apply}>Apply</button>
      </div>
    </div>
  )
}
