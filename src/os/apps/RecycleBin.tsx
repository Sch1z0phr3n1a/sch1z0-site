import { useState } from 'react'
import Icon, { type IconName } from '../icons'
import { alert, launch } from '../apps'
import { StatusBar } from '../ui'

const ITEMS: { name: string; icon: IconName; from: string; size: string; open: () => void }[] = [
  { name: 'flag.txt.bak', icon: 'notepad', from: 'C:\\SCH1Z0\\WARMUP', size: '1 KB', open: () => launch('notepad', 'flag.txt.bak') },
  { name: 'level_ideas_DO_NOT_LEAK.txt', icon: 'notepad', from: 'C:\\ADMINS', size: '1 KB', open: () => launch('notepad', 'ideas') },
  { name: 'old_logo_FINAL_final2.png', icon: 'display', from: 'C:\\BRAND', size: '84 KB', open: () => alert('This logo was retired.\nIt had a squiggly line. We do not talk about the squiggly line.', { title: 'old_logo_FINAL_final2.png' }) },
  { name: 'homework.zip', icon: 'folder', from: 'C:\\SCHOOL', size: '0 KB', open: () => alert('The archive is empty.\nThis explains a lot.', { icon: 'warn', title: 'homework.zip' }) },
]

export default function RecycleBin() {
  const [sel, setSel] = useState<string | null>(null)
  return (
    <>
      <div className="os-menubar" role="menubar">
        <span>File</span>
        <span>Edit</span>
        <span>View</span>
        <button className="ml-auto" onClick={() => alert('Some things cannot be deleted.\nThey become levels.', { icon: 'warn', title: 'Empty Recycle Bin' })}>
          Empty Recycle Bin
        </button>
      </div>
      <div className="sunken-panel os-scroll m-1 flex-1 !bg-white">
        <table className="interactive w-full">
          <thead>
            <tr>
              <th>Name</th>
              <th>Original location</th>
              <th>Size</th>
            </tr>
          </thead>
          <tbody>
            {ITEMS.map((it) => (
              <tr key={it.name} className={sel === it.name ? 'highlighted' : ''} onClick={() => setSel(it.name)} onDoubleClick={it.open}>
                <td>
                  <span className="flex items-center gap-1.5">
                    <Icon name={it.icon} size={16} />
                    {it.name}
                  </span>
                </td>
                <td>{it.from}</td>
                <td>{it.size}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <StatusBar cells={[`${ITEMS.length} objects`, sel ? 'double-click to open' : 'select a file']} />
    </>
  )
}
