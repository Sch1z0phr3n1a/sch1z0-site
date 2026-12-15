import { SITE } from '../../data/site'

/** The official logo, unmodified in form: dark-mode colourway (text in off-white, scribble in original red-orange). */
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
