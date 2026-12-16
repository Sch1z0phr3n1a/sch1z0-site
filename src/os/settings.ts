import { createStore, load, save } from './store'

export type Wallpaper = 'aero' | 'night' | 'day' | 'teal' | 'static' | 'redline'
export type Settings = { wallpaper: Wallpaper; crt: boolean; glitch: boolean; classified: boolean }

const KEY = 'sch1z0os:settings:v2'
export const settings = createStore<Settings>(load(KEY, { wallpaper: 'aero', crt: false, glitch: false, classified: false }))
settings.subscribe(() => {
  const { glitch: _glitch, ...rest } = settings.get()
  save(KEY, rest)
})
