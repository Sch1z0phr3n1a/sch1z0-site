import { SITE } from '../../data/site'

/**
 * The Sch1z0 identity on dark backgrounds.
 * `lockup` (default): the S-in-Ø monogram beside the SCH1ZØ wordmark.
 * `emblem`: the full ornamental lockup with the king, arcs and the club line.
 */
export default function Logo({ className, priority, variant = 'lockup' }: { className?: string; priority?: boolean; variant?: 'lockup' | 'emblem' }) {
  const src = variant === 'emblem' ? SITE.emblem : { dark: SITE.logo.dark, width: SITE.logo.width, height: SITE.logo.height }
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
