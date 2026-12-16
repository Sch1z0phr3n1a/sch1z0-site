import { useRef, type PointerEvent as RPE, type ReactNode } from 'react'
import { close, focus, minimize, patch, viewport, wm, zoom, type Win } from './wm'
import Icon, { type IconName } from './icons'

/** A draggable, resizable window with the classic title bar. Maximised on phones. */
export default function Window({ win, icon, children, resizable = true }: { win: Win; icon: IconName; children: ReactNode; resizable?: boolean }) {
  const active = wm.use((s) => s.focus === win.id)
  const drag = useRef<{ dx: number; dy: number; mode: 'move' | 'size'; w: number; h: number; sx: number; sy: number } | null>(null)

  const start = (mode: 'move' | 'size') => (e: RPE) => {
    if (win.max || (e.target as HTMLElement).closest('button')) return
    const z = zoom()
    drag.current = { mode, dx: e.clientX / z - win.x, dy: e.clientY / z - win.y, w: win.w, h: win.h, sx: e.clientX / z, sy: e.clientY / z }
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    focus(win.id)
  }
  const move = (e: RPE) => {
    const d = drag.current
    if (!d) return
    const z = zoom()
    const vp = viewport()
    if (d.mode === 'move') {
      patch(win.id, { x: Math.min(Math.max(e.clientX / z - d.dx, -win.w + 80), vp.w - 60), y: Math.min(Math.max(e.clientY / z - d.dy, 0), vp.h - 24) })
    } else {
      patch(win.id, { w: Math.max(260, d.w + e.clientX / z - d.sx), h: Math.max(160, d.h + e.clientY / z - d.sy) })
    }
  }
  const end = () => (drag.current = null)

  const style = win.max ? { left: 0, top: 0, width: '100%', height: '100%', zIndex: win.z } : { left: win.x, top: win.y, width: win.w, height: win.h, zIndex: win.z }

  return (
    <section
      className="window os-window"
      style={{ ...style, display: win.min ? 'none' : undefined }}
      onPointerDown={() => focus(win.id)}
      aria-label={win.title}
      role="dialog"
    >
      <div className={`title-bar ${active ? '' : 'inactive'}`} onPointerDown={start('move')} onPointerMove={move} onPointerUp={end} onDoubleClick={() => resizable && patch(win.id, { max: !win.max })}>
        <div className="title-bar-text flex items-center gap-1.5">
          <Icon name={icon} size={14} />
          {win.title}
        </div>
        <div className="title-bar-controls">
          <button aria-label="Minimize" onClick={() => minimize(win.id)} />
          {resizable && <button aria-label={win.max ? 'Restore' : 'Maximize'} onClick={() => patch(win.id, { max: !win.max })} />}
          <button aria-label="Close" onClick={() => close(win.id)} />
        </div>
      </div>
      <div className="os-body">{children}</div>
      {resizable && !win.max && <div className="os-grip" onPointerDown={start('size')} onPointerMove={move} onPointerUp={end} aria-hidden />}
    </section>
  )
}
