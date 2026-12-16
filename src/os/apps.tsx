import type { ComponentType } from 'react'
import type { IconName } from './icons'
import { open, type Win } from './wm'
import Welcome from './apps/Welcome'
import Challenges from './apps/Challenges'
import Club from './apps/Club'
import Join from './apps/Join'
import Browser from './apps/Browser'
import Terminal from './apps/Terminal'
import Notepad from './apps/Notepad'
import RecycleBin from './apps/RecycleBin'
import Secrets from './apps/Secrets'
import Display from './apps/Display'
import Run from './apps/Run'
import MsgBox from './apps/MsgBox'
import Classified from './apps/Classified'

export type AppId = 'welcome' | 'challenges' | 'club' | 'join' | 'browser' | 'terminal' | 'notepad' | 'recycle' | 'secrets' | 'display' | 'run' | 'msg' | 'classified'

type App = { title: string; label: string; icon: IconName; w: number; h: number; component: ComponentType<{ win: Win }>; multi?: boolean; resizable?: boolean }

export const APPS: Record<AppId, App> = {
  welcome: { title: 'sch1z0', label: 'sch1z0.exe', icon: 'computer', w: 860, h: 560, component: Welcome },
  challenges: { title: 'Challenges', label: 'Challenges', icon: 'flag', w: 940, h: 640, component: Challenges },
  club: { title: 'The club', label: 'The club', icon: 'people', w: 900, h: 620, component: Club },
  join: { title: 'Enter sch1z0', label: 'Enter', icon: 'key', w: 820, h: 620, component: Join },
  browser: { title: 'Orbit Navigator', label: 'Orbit Navigator', icon: 'globe', w: 980, h: 660, component: Browser },
  terminal: { title: 'Command prompt', label: 'Command prompt', icon: 'terminal', w: 680, h: 420, component: Terminal },
  notepad: { title: 'Notepad', label: 'readme.txt', icon: 'notepad', w: 560, h: 420, component: Notepad, multi: true },
  recycle: { title: 'Recycle bin', label: 'Recycle bin', icon: 'binFull', w: 560, h: 360, component: RecycleBin },
  secrets: { title: 'Secrets.exe', label: 'Secrets.exe', icon: 'lock', w: 560, h: 560, component: Secrets },
  display: { title: 'Display properties', label: 'Display', icon: 'display', w: 420, h: 470, component: Display, resizable: false },
  run: { title: 'Run', label: 'Run', icon: 'run', w: 380, h: 170, component: Run, resizable: false },
  msg: { title: 'sch1z0', label: 'Message', icon: 'info', w: 380, h: 170, component: MsgBox, multi: true, resizable: false },
  classified: { title: 'CLASSIFIED', label: 'CLASSIFIED', icon: 'classified', w: 520, h: 340, component: Classified },
}

export function launch(app: AppId, arg?: string, title?: string) {
  const a = APPS[app]
  return open(app, { title: title ?? a.title, w: a.w, h: a.h, arg, multi: a.multi })
}

export type MsgIcon = 'info' | 'warn' | 'error'
/** A message box. Text can hold line breaks. */
export function alert(text: string, opts: { title?: string; icon?: MsgIcon } = {}) {
  return launch('msg', JSON.stringify({ text, icon: opts.icon ?? 'info' }), opts.title ?? 'sch1z0')
}

/** Which window a URL opens, and which URL a window shows. Keeps deep links like /members working. */
export const ROUTES: Record<string, { app: AppId; arg?: string }> = {
  '/': { app: 'welcome' },
  '/challenges': { app: 'challenges', arg: 'tonight' },
  '/challenges/ctf': { app: 'challenges', arg: 'ctf' },
  '/challenges/cryptic': { app: 'challenges', arg: 'cryptic' },
  '/archive': { app: 'challenges', arg: 'archive' },
  '/hall-of-fame': { app: 'challenges', arg: 'hof' },
  '/about': { app: 'club', arg: 'about' },
  '/members': { app: 'club', arg: 'members' },
  '/community': { app: 'club', arg: 'community' },
  '/faq': { app: 'club', arg: 'faq' },
  '/hq': { app: 'challenges', arg: 'tonight' },
  '/join': { app: 'join' },
  '/browser': { app: 'browser' },
}

export function pathFor(w: Win | undefined): string | null {
  if (!w) return null
  for (const [path, r] of Object.entries(ROUTES)) if (r.app === w.app && (r.arg === undefined || r.arg === w.arg) && path !== '/hq') return path
  if (w.app === 'challenges' && !w.arg) return '/challenges'
  if (w.app === 'club' && !w.arg) return '/about'
  return null
}

export const TITLES: Record<string, string> = {
  '/': 'sch1z0 | Puzzles for people who read the source',
  '/challenges': 'Challenges | sch1z0',
  '/challenges/ctf': 'CTF levels | sch1z0',
  '/challenges/cryptic': 'Cryptic hunt | sch1z0',
  '/archive': 'Level archive | sch1z0',
  '/hall-of-fame': 'Hall of fame | sch1z0',
  '/about': 'About | sch1z0',
  '/members': 'Members | sch1z0',
  '/community': 'Community | sch1z0',
  '/faq': 'FAQ | sch1z0',
  '/join': 'Enter | sch1z0',
  '/browser': 'Orbit Navigator | sch1z0',
}
