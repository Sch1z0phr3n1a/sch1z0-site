import { useMemo } from 'react'
import { useReducedMotion } from './useMediaQuery'

export type GraphicsTier = 'none' | 'low' | 'high'

let cachedWebGL: boolean | null = null
function hasWebGL() {
  if (cachedWebGL !== null) return cachedWebGL
  try {
    const c = document.createElement('canvas')
    cachedWebGL = !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    cachedWebGL = false
  }
  return cachedWebGL
}

/**
 * Decides how much 3D the device gets.
 *  none → static SVG fallback (no WebGL, or reduced motion requested)
 *  low  → lighter scene (mobile, few cores, save-data)
 *  high → full scene
 */
export function useGraphicsTier(): GraphicsTier {
  const reduced = useReducedMotion()
  return useMemo(() => {
    if (typeof window === 'undefined' || reduced || !hasWebGL()) return 'none'
    const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
    const small = window.matchMedia('(max-width: 767px)').matches
    const weak = (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4 || nav.connection?.saveData
    return small || weak ? 'low' : 'high'
  }, [reduced])
}
