/**
 * Per-route compositions for the persistent Sch1z0 filament.
 * The scene smoothly interpolates between these targets whenever the route changes.
 */
export type SceneVariant =
  | 'home'
  | 'about'
  | 'challenges'
  | 'ctf'
  | 'cryptic'
  | 'members'
  | 'community'
  | 'hq'
  | 'faq'
  | 'minimal'

export type SceneConfig = {
  /** world-space offset of the whole structure (desktop). Collapsed to x=0 on narrow screens. */
  x: number
  y: number
  scale: number
  /** 0 = organic hand-drawn scribble (logo), 1 = ordered geometric lattice */
  order: number
  /** organic noise amplitude */
  chaos: number
  /** non-uniform stretch of the structure */
  stretch: [number, number, number]
  /** global visibility */
  opacity: number
  /** idle rotation speed (rad/s) */
  spin: number
  /** speed of the light pulses travelling the filaments */
  flow: number
  /** base tilt */
  tilt: number
}

const base: SceneConfig = {
  x: 0,
  y: 0,
  scale: 1,
  order: 0,
  chaos: 1,
  stretch: [1, 1, 1],
  opacity: 1,
  spin: 0.12,
  flow: 1,
  tilt: 0.12,
}

export const SCENE_CONFIGS: Record<SceneVariant, SceneConfig> = {
  home: { ...base, y: 0.05, scale: 1.05 },
  about: { ...base, x: 2.6, y: -0.1, scale: 0.86, chaos: 1.5, stretch: [1.1, 1, 1.1], spin: 0.08, opacity: 0.9 },
  challenges: { ...base, scale: 0.95, order: 0.5, chaos: 0.9, stretch: [1.45, 0.82, 1.2], opacity: 0.85, spin: 0.14 },
  ctf: { ...base, x: 2.7, scale: 0.92, order: 1, chaos: 0.35, spin: 0.18, flow: 1.8, tilt: 0.35, opacity: 0.95 },
  cryptic: { ...base, x: 2.7, scale: 0.9, order: 0, chaos: 2.1, stretch: [0.8, 1.25, 0.8], spin: 0.06, flow: 0.55, opacity: 0.95 },
  members: { ...base, x: 3.1, y: 0.1, scale: 0.7, chaos: 1.1, opacity: 0.5, spin: 0.1 },
  community: { ...base, y: -0.1, scale: 1.12, chaos: 1.25, stretch: [1.25, 1, 1.25], spin: 0.09, opacity: 0.75 },
  hq: { ...base, x: 4.4, y: -1.6, scale: 0.6, order: 0.75, chaos: 0.6, opacity: 0.35, spin: 0.16, flow: 1.4 },
  faq: { ...base, x: 3, y: 0.3, scale: 0.66, chaos: 1.3, opacity: 0.55 },
  minimal: { ...base, scale: 0.8, chaos: 1.8, opacity: 0.6 },
}

export function variantForPath(pathname: string): SceneVariant {
  if (pathname === '/') return 'home'
  if (pathname.startsWith('/challenges/ctf')) return 'ctf'
  if (pathname.startsWith('/challenges/cryptic')) return 'cryptic'
  if (pathname.startsWith('/challenges')) return 'challenges'
  if (pathname.startsWith('/about')) return 'about'
  if (pathname.startsWith('/members')) return 'members'
  if (pathname.startsWith('/community')) return 'community'
  if (pathname.startsWith('/hq')) return 'hq'
  if (pathname.startsWith('/faq')) return 'faq'
  return 'minimal'
}
