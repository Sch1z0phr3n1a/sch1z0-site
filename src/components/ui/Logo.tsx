import { SITE } from '../../data/site'

/**
 * The Sch1z0 identity on dark backgrounds.
 * `lockup` (default): the three-orbit mark beside the wordmark.
 * `emblem`: orbits stacked above the wordmark.
 * `wordmark`: the letters alone.
 */
export default function Logo({ className, priority, variant = 'lockup' }: { className?: string; priority?: boolean; variant?: 'lockup' | 'emblem' | 'wordmark' }) {
  const src = variant === 'emblem' ? SITE.emblem : variant === 'wordmark' ? SITE.wordmark : { dark: SITE.logo.dark, width: SITE.logo.width, height: SITE.logo.height }
  return (
    <img
      src={src.dark}
      width={src.width}
      height={src.height}
      alt="Sch1z0"
      className={className}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
    />
  )
}
