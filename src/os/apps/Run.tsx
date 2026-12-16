import { useState } from 'react'
import Icon from '../icons'
import { alert, launch, type AppId } from '../apps'
import { close, type Win } from '../wm'
import { find } from '../eggs'
import { settings } from '../settings'

const COMMANDS: Record<string, () => void> = {
  cmd: () => launch('terminal'),
  command: () => launch('terminal'),
  notepad: () => launch('notepad', 'readme'),
  browser: () => launch('browser'),
  navigator: () => launch('browser'),
  secrets: () => launch('secrets'),
  'secrets.exe': () => launch('secrets'),
  'sch1z0.exe': () => launch('welcome'),
  sch1z0: () => (settings.set((s) => ({ ...s, classified: true })), find('typed'), launch('classified')),
  regedit: () => alert('Nice try. The registry is where we keep the answers.', { icon: 'warn', title: 'Registry' }),
  sudo: () => (find('sudo'), alert('guest is not in the sudoers file.\nThis incident will be reported to keys_.', { icon: 'error' })),
}

export default function Run({ win }: { win: Win }) {
  const [v, setV] = useState('')
  const go = () => {
    const key = v.trim().toLowerCase()
    const target = key.replace(/^(sch1z0|https?):\/\//, '')
    if (COMMANDS[key]) COMMANDS[key]()
    else if (key.startsWith('sch1z0://')) launch('browser', v.trim())
    else if (['challenges', 'club', 'join', 'display', 'recycle'].includes(target)) launch(target as AppId)
    else return alert(`Cannot find '${v}'.\nMake sure you typed the name correctly, then try again.`, { icon: 'error', title: v || 'Run' })
    close(win.id)
  }
  return (
    <form
      className="os-pad flex flex-1 flex-col gap-3"
      onSubmit={(e) => {
        e.preventDefault()
        go()
      }}
    >
      <div className="flex gap-3">
        <Icon name="run" size={32} />
        <p>Type the name of a program, folder or sch1z0:// address, and it will open.</p>
      </div>
      <div className="field-row">
        <label htmlFor="run-in">Open:</label>
        <input type="text" id="run-in" className="flex-1" autoFocus value={v} onChange={(e) => setV(e.target.value)} />
      </div>
      <div className="os-btnrow right">
        <button className="default" type="submit">OK</button>
        <button type="button" onClick={() => close(win.id)}>Cancel</button>
      </div>
    </form>
  )
}
