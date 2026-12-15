/**
 * Per-route compositions for the persistent Sch1z0 cipher: three nested square frames
 * around a red core, the logo's dotted 0 in 3D. The scene eases between these targets on navigation.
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
  /** 1 = frames locked together (the logo, seen head-on), 0 = frames tumbling apart */
  order: number
  /** how fast unlocked frames tumble */
  chaos: number
  /** non-uniform stretch of the structure */
  stretch: [number, number, number]
  /** global visibility */
  opacity: number
  /** idle rotation speed (rad/s) */
  spin: number
  /** speed of the red pulses travelling along the frame edges */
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
  home: { ...base, y: 0.05, scale: 0.98, order: 1, tilt: 0, opacity: 0.68 },
  about: { ...base, x: 2.6, y: -0.1, scale: 0.86, order: 0.2, chaos: 0.9, spin: 0.08, opacity: 0.9 },
  challenges: { ...base, scale: 0.95, order: 0.55, chaos: 0.8, stretch: [1.25, 0.9, 1.1], opacity: 0.8, spin: 0.14 },
  ctf: { ...base, x: 2.7, scale: 0.92, order: 1, chaos: 0.4, spin: 0.18, flow: 1.8, tilt: 0.35, opacity: 0.95 },
  cryptic: { ...base, x: 2.7, scale: 0.9, order: 0, chaos: 1.5, stretch: [0.9, 1.15, 0.9], spin: 0.06, flow: 0.55, opacity: 0.95 },
  members: { ...base, x: 3.1, y: 0.1, scale: 0.7, order: 0.4, chaos: 0.9, opacity: 0.5, spin: 0.1 },
  community: { ...base, y: -0.1, scale: 1.12, order: 0.1, chaos: 1.1, stretch: [1.15, 1, 1.15], spin: 0.09, opacity: 0.7 },
  hq: { ...base, x: 4.4, y: -1.6, scale: 0.6, order: 0.8, chaos: 0.6, opacity: 0.35, spin: 0.16, flow: 1.4 },
  faq: { ...base, x: 3, y: 0.3, scale: 0.66, order: 0.3, chaos: 1, opacity: 0.55 },
  minimal: { ...base, scale: 0.8, order: 0, chaos: 1.4, opacity: 0.6 },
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
