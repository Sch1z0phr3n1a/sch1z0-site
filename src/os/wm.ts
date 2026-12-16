import { createStore } from './store'
import type { AppId } from './apps'

export type Win = {
  id: string
  app: AppId
  title: string
  x: number
  y: number
  w: number
  h: number
  z: number
  min: boolean
  max: boolean
  /** app-specific: which tab is open, which file, which url */
  arg?: string
}

type State = { wins: Win[]; focus: string | null; z: number }
export const wm = createStore<State>({ wins: [], focus: null, z: 10 })

export const TASKBAR_H = 32
/** The desktop is drawn bigger on big screens (CSS zoom); every measurement goes through this. */
export const zoom = () => {
  const w = window.innerWidth
  return w >= 1700 ? 1.45 : w >= 1300 ? 1.3 : w >= 1000 ? 1.15 : 1.1
}
export const viewport = () => ({ w: window.innerWidth / zoom(), h: window.innerHeight / zoom() - TASKBAR_H })
export const isSmall = () => window.innerWidth < 760

let seq = 0

/** Open an app, or bring its window forward (with a new arg) if one is already open. */
export function open(app: AppId, opts: { title: string; w: number; h: number; arg?: string; multi?: boolean }) {
  const s = wm.get()
  const existing = !opts.multi && s.wins.find((w) => w.app === app)
  const z = s.z + 1
  if (existing) {
    wm.set({ ...s, z, focus: existing.id, wins: s.wins.map((w) => (w.id === existing.id ? { ...w, z, min: false, arg: opts.arg ?? w.arg } : w)) })
    return existing.id
  }
  const { w: vw, h: vh } = viewport()
  const w = Math.min(opts.w, vw - 16)
  const h = Math.min(opts.h, vh - 16)
  const n = s.wins.length % 6
  const id = `${app}-${++seq}`
  const win: Win = {
    id,
    app,
    title: opts.title,
    w,
    h,
    // keep clear of the desktop icons on the left when there is room
    x: Math.min(Math.max(vw > 900 ? 104 : 8, Math.round((vw - w) / 2) + (n - 2) * 24), Math.max(8, vw - w - 8)),
    y: Math.max(8, Math.round((vh - h) / 2.4) + (n - 2) * 22),
    z,
    min: false,
    max: isSmall(),
    arg: opts.arg,
  }
  wm.set({ wins: [...s.wins, win], focus: id, z })
  return id
}

export const focus = (id: string) =>
  wm.set((s) => {
    if (s.focus === id && s.wins.find((w) => w.id === id)?.z === s.z) return s
    const z = s.z + 1
    return { ...s, z, focus: id, wins: s.wins.map((w) => (w.id === id ? { ...w, z, min: false } : w)) }
  })

export const patch = (id: string, p: Partial<Win>) => wm.set((s) => ({ ...s, wins: s.wins.map((w) => (w.id === id ? { ...w, ...p } : w)) }))

const top = (wins: Win[]) => wins.filter((w) => !w.min).sort((a, b) => b.z - a.z)[0]?.id ?? null

export const close = (id: string) =>
  wm.set((s) => {
    const wins = s.wins.filter((w) => w.id !== id)
    return { ...s, wins, focus: s.focus === id ? top(wins) : s.focus }
  })

export const minimize = (id: string) =>
  wm.set((s) => {
    const wins = s.wins.map((w) => (w.id === id ? { ...w, min: true } : w))
    return { ...s, wins, focus: s.focus === id ? top(wins) : s.focus }
  })

/** Taskbar button: focus it, or minimise it if it is already in front. */
export const toggle = (id: string) => {
  const s = wm.get()
  const w = s.wins.find((x) => x.id === id)
  if (!w) return
  if (s.focus === id && !w.min) minimize(id)
  else focus(id)
}
