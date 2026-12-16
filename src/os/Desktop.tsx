import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { APPS, ROUTES, TITLES, alert, launch, pathFor, type AppId } from './apps'
import Window from './Window'
import Icon, { type IconName } from './icons'
import { close, toggle, wm, zoom } from './wm'
import { EGGS, eggs, find } from './eggs'
import { settings } from './settings'
import { isSmooth, wallpaperUrl } from './wallpaper'
import { DISCORD_URL } from '../data/site'
import './os.css'

const DESKTOP: { app: AppId; label?: string; icon?: IconName }[] = [
  { app: 'welcome' },
  { app: 'challenges' },
  { app: 'club' },
  { app: 'browser' },
  { app: 'terminal' },
  { app: 'join' },
  { app: 'recycle' },
]

const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']

function DesktopIcon({ app, label, icon, selected, onSelect }: { app: AppId; label?: string; icon?: IconName; selected: boolean; onSelect: () => void }) {
  const a = APPS[app]
  return (
    <button
      className={`os-icon ${selected ? 'selected' : ''}`}
      onClick={(e) => {
        onSelect()
        // phones and touch screens open on one tap
        if ((e.nativeEvent as PointerEvent).pointerType === 'touch' || window.innerWidth < 760) launch(app)
      }}
      onDoubleClick={() => launch(app)}
      onKeyDown={(e) => e.key === 'Enter' && launch(app)}
    >
      <Icon name={icon ?? a.icon} size={32} />
      <span>{label ?? a.label}</span>
    </button>
  )
}

function Clock() {
  const [now, setNow] = useState(() => new Date())
  const [tip, setTip] = useState(false)
  const pokes = useRef<number[]>([])
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 10_000)
    return () => clearInterval(t)
  }, [])
  const ist = new Date(now.getTime() + (now.getTimezoneOffset() + 330) * 60_000)
  const drop = new Date(ist)
  drop.setHours(21, 0, 0, 0)
  if (drop <= ist) drop.setDate(drop.getDate() + 1)
  const mins = Math.round((drop.getTime() - ist.getTime()) / 60_000)
  return (
    <button
      className="os-clock"
      title={`Next levels in ${Math.floor(mins / 60)}h ${mins % 60}m (21:00 IST)`}
      onClick={() => {
        const t = Date.now()
        pokes.current = [...pokes.current.filter((x) => t - x < 2500), t]
        setTip(true)
        setTimeout(() => setTip(false), 2500)
        if (pokes.current.length >= 5) {
          find('clock')
          pokes.current = []
        }
      }}
    >
      {now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
      {tip && (
        <span className="os-balloon right-0">
          Next levels in {Math.floor(mins / 60)}h {mins % 60}m
          <br />
          <small>21:00 IST, every night</small>
        </span>
      )}
    </button>
  )
}

function Balloon() {
  const id = eggs.use((s) => s.toast)
  const count = eggs.use((s) => Object.keys(s.found).length)
  if (!id) return null
  const egg = EGGS.find((e) => e.id === id)!
  return (
    <div className="os-balloon os-balloon-egg" role="status" onClick={() => launch('secrets')}>
      <b className="flex items-center gap-1.5">
        <Icon name="lock" size={16} /> Secret found: {egg.name}
      </b>
      <span>
        {count} of {EGGS.length}. Click to open Secrets.exe
      </span>
    </div>
  )
}

function StartMenu({ onClose, onShutdown }: { onClose: () => void; onShutdown: () => void }) {
  const go = (app: AppId, arg?: string) => () => {
    launch(app, arg)
    onClose()
  }
  const found = eggs.use((s) => Object.keys(s.found).length)
  const items: { icon: IconName; label: string; onClick: () => void; sep?: boolean }[] = [
    { icon: 'computer', label: 'sch1z0.exe', onClick: go('welcome') },
    { icon: 'flag', label: "Tonight's levels", onClick: go('challenges', 'tonight') },
    { icon: 'folder', label: 'Level archive', onClick: go('challenges', 'archive') },
    { icon: 'people', label: 'Hall of fame', onClick: go('challenges', 'hof') },
    { icon: 'people', label: 'Members', onClick: go('club', 'members') },
    { icon: 'globe', label: 'Orbit Navigator', onClick: go('browser'), sep: true },
    { icon: 'terminal', label: 'Command prompt', onClick: go('terminal') },
    { icon: 'notepad', label: 'readme.txt', onClick: go('notepad', 'readme') },
    ...(found ? [{ icon: 'lock' as IconName, label: `Secrets.exe (${found}/${EGGS.length})`, onClick: go('secrets') }] : []),
    { icon: 'display', label: 'Display properties', onClick: go('display'), sep: true },
    { icon: 'run', label: 'Run...', onClick: go('run') },
    { icon: 'key', label: 'Join on Discord', onClick: () => (window.open(DISCORD_URL, '_blank', 'noopener'), onClose()), sep: true },
    { icon: 'power', label: 'Shut down...', onClick: onShutdown },
  ]
  return (
    <div className="window os-start" role="menu" onPointerDown={(e) => e.stopPropagation()}>
      <div className="os-start-banner">
        <span>
          <b>sch1z0</b> OS
        </span>
      </div>
      <ul>
        {items.map((it) => (
          <li key={it.label} className={it.sep ? 'sep' : ''}>
            <button role="menuitem" onClick={it.onClick}>
              <Icon name={it.icon} size={24} />
              {it.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Shutdown({ onDone }: { onDone: () => void }) {
  const [stage, setStage] = useState(0)
  useEffect(() => {
    const t = [setTimeout(() => setStage(1), 1400), setTimeout(() => setStage(2), 3600)]
    find('shutdown')
    return () => t.forEach(clearTimeout)
  }, [])
  return (
    <div className="os-shutdown" onClick={() => stage === 2 && onDone()}>
      {stage === 0 && <p>sch1z0 is shutting down...</p>}
      {stage === 1 && <p className="os-shutdown-big">It is now safe to keep hunting.</p>}
      {stage === 2 && (
        <div>
          <p className="os-shutdown-big">sch1z0 does not turn off.</p>
          <p>Two new levels at 21:00 IST. Click anywhere to go back.</p>
        </div>
      )}
    </div>
  )
}

/** Keeps the address bar and tab title in step with the window in front, and opens windows from URLs. */
function useRouteSync() {
  const loc = useLocation()
  const nav = useNavigate()
  const focusWin = wm.use((s) => s.wins.find((w) => w.id === s.focus))
  const path = pathFor(focusWin)
  const last = useRef<string | null>(null)

  useEffect(() => {
    if (loc.pathname === last.current) return
    last.current = loc.pathname
    const r = ROUTES[loc.pathname.replace(/\/$/, '') || '/']
    if (r) launch(r.app, r.arg)
    else alert(`Cannot find '${loc.pathname}'.\nMake sure the path is right, or start from sch1z0.exe.`, { title: 'Not found', icon: 'error' })
  }, [loc.pathname])

  useEffect(() => {
    if (path && path !== loc.pathname) {
      last.current = path
      nav(path, { replace: true })
    }
    document.title = TITLES[path ?? loc.pathname] ?? 'sch1z0'
  }, [path, loc.pathname, nav])
}

export default function Desktop() {
  const wins = wm.use((s) => s.wins)
  const focused = wm.use((s) => s.focus)
  const { wallpaper, crt, glitch, classified } = settings.use((s) => s)
  const [start, setStart] = useState(false)
  const [menu, setMenu] = useState<{ x: number; y: number } | null>(null)
  const [sel, setSel] = useState<string | null>(null)
  const [down, setDown] = useState(false)
  const [, setRefresh] = useState(0)
  useRouteSync()

  // first visit: drop a readme on the desktop
  useEffect(() => {
    if (!localStorage.getItem('sch1z0os:seen')) {
      localStorage.setItem('sch1z0os:seen', '1')
      setTimeout(() => launch('notepad', 'readme'), 600)
    }
  }, [])

  // konami code toggles schizo mode, typing the club's name on the desktop opens a folder
  useEffect(() => {
    let k = 0
    let typed = ''
    const onKey = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      k = key === KONAMI[k] ? k + 1 : key === KONAMI[0] ? 1 : 0
      if (k === KONAMI.length) {
        k = 0
        settings.set((s) => ({ ...s, glitch: !s.glitch }))
        find('konami')
      }
      const t = e.target as HTMLElement
      if (/INPUT|TEXTAREA|SELECT/.test(t.tagName)) return
      if (e.key.length === 1) {
        typed = (typed + e.key.toLowerCase()).slice(-6)
        if (typed === 'sch1z0' || typed === 'schizo'.slice(-6)) {
          settings.set((s) => ({ ...s, classified: true }))
          find('typed')
          launch('classified')
        }
      }
      if (e.key === 'Escape') {
        setStart(false)
        setMenu(null)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const icons = [...DESKTOP, ...(classified ? [{ app: 'classified' as AppId }] : [])]

  return (
    <div
      className={`os-root ${glitch ? 'os-glitch' : ''} ${crt ? 'os-crt' : ''}`}
      style={{ zoom: zoom(), backgroundImage: `url(${wallpaperUrl(glitch ? 'static' : wallpaper)})`, imageRendering: !glitch && isSmooth(wallpaper) ? 'auto' : undefined }}
      onPointerDown={() => {
        setStart(false)
        setMenu(null)
      }}
    >
      <main
        className="os-desktop"
        onPointerDown={(e) => e.target === e.currentTarget && setSel(null)}
        onContextMenu={(e) => {
          if (e.target !== e.currentTarget) return
          e.preventDefault()
          const z = zoom()
          setMenu({ x: e.clientX / z, y: e.clientY / z })
        }}
      >
        <h1 className="sr-only">sch1z0: a student-led CTF and cryptic hunt club</h1>
        <nav className="os-icons" aria-label="Desktop">
          {icons.map((i) => (
            <DesktopIcon key={i.app} {...i} selected={sel === i.app} onSelect={() => setSel(i.app)} />
          ))}
        </nav>
        {wins.map((w) => {
          const a = APPS[w.app]
          const C = a.component
          return (
            <Window key={w.id} win={w} icon={a.icon} resizable={a.resizable !== false}>
              <C win={w} />
            </Window>
          )
        })}
        {menu && (
          <div className="window os-menu" style={{ left: menu.x, top: menu.y }} onPointerDown={(e) => e.stopPropagation()}>
            {[
              { label: 'Arrange icons', on: () => setSel(null) },
              { label: 'Refresh', on: () => setRefresh((n) => n + 1) },
              { label: '-' },
              { label: 'New level...', on: () => alert('Levels are made by the admins.\nIf you have an idea, post it in #level-ideas on the server.') },
              { label: 'Do not click', on: () => (find('donotclick'), alert('You clicked it.\nThat is the whole personality of this club.', { icon: 'warn', title: 'Told you' })) },
              { label: '-' },
              { label: 'Properties', on: () => launch('display') },
            ].map((m, i) =>
              m.label === '-' ? (
                <hr key={i} />
              ) : (
                <button
                  key={m.label}
                  onClick={() => {
                    m.on?.()
                    setMenu(null)
                  }}
                >
                  {m.label}
                </button>
              ),
            )}
          </div>
        )}
      </main>

      <footer className="os-taskbar" onPointerDown={(e) => e.stopPropagation()}>
        <button className={`os-startbtn ${start ? 'active' : ''}`} onClick={() => setStart((v) => !v)} aria-expanded={start}>
          <img src="/brand/sch1z0-mark.svg" alt="" width={16} height={16} />
          <b>Start</b>
        </button>
        <div className="os-tasks">
          {wins.map((w) => (
            <button
              key={w.id}
              className={`os-task ${focused === w.id && !w.min ? 'active' : ''}`}
              onClick={() => toggle(w.id)}
              onAuxClick={(e) => e.button === 1 && close(w.id)}
              title={w.title}
            >
              <Icon name={APPS[w.app].icon} size={14} />
              <span>{w.title}</span>
            </button>
          ))}
        </div>
        <div className="os-tray">
          <button className="os-tray-icon" title="Secrets.exe" onClick={() => launch('secrets')}>
            <Icon name="lock" size={14} />
          </button>
          <Clock />
          <Balloon />
        </div>
        {start && (
          <StartMenu
            onClose={() => setStart(false)}
            onShutdown={() => {
              setStart(false)
              setDown(true)
            }}
          />
        )}
      </footer>
      {down && <Shutdown onDone={() => setDown(false)} />}
    </div>
  )
}
