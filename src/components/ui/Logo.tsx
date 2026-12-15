import { SITE } from '../../data/site'

/** The SCH1Z0 wordmark: square-stroke letters with the red dot in the 0, in the dark-mode colourway. */
export default function Logo({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <img
      src={SITE.logo.dark}
      width={SITE.logo.width}
      height={SITE.logo.height}
      alt="Sch1z0"
      className={className}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
    />
  )
}
