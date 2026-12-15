import { lazy, Suspense } from 'react'
import { useLocation } from 'react-router-dom'
import { useGraphicsTier } from '../../hooks/useGraphicsTier'
import { variantForPath } from './sceneConfig'
import SceneFallback from './SceneFallback'

const FilamentScene = lazy(() => import('./FilamentScene'))

/** Persistent background layer. One WebGL context for the whole site; it morphs per route. */
export default function SceneLayer() {
  const { pathname } = useLocation()
  const tier = useGraphicsTier()
  const variant = variantForPath(pathname)
  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden>
      {tier === 'none' ? (
        <SceneFallback variant={variant} />
      ) : (
        <Suspense fallback={null}>
          <FilamentScene variant={variant} tier={tier} />
        </Suspense>
      )}
      {/* vignette keeps typography legible over the structure */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,color-mix(in_srgb,var(--color-ink)_75%,transparent)_100%)]" />
    </div>
  )
}
