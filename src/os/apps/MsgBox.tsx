import Icon from '../icons'
import { close, type Win } from '../wm'

export default function MsgBox({ win }: { win: Win }) {
  const { text, icon } = JSON.parse(win.arg ?? '{}') as { text: string; icon: 'info' | 'warn' | 'error' }
  return (
    <div className="os-pad flex flex-1 flex-col justify-between gap-3">
      <div className="flex gap-3">
        <Icon name={icon} size={32} className="shrink-0" />
        <p className="whitespace-pre-line">{text}</p>
      </div>
      <div className="os-btnrow justify-center">
        <button className="default" autoFocus onClick={() => close(win.id)}>
          OK
        </button>
      </div>
    </div>
  )
}
