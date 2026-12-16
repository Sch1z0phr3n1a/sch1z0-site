import type { SceneVariant } from './sceneConfig'

const POS: Partial<Record<SceneVariant, string>> = {
  about: 'md:translate-x-[22vw]',
  ctf: 'md:translate-x-[22vw]',
  cryptic: 'md:translate-x-[22vw]',
  members: 'md:translate-x-[24vw] opacity-50',
  hq: 'md:translate-x-[30vw] md:-translate-y-[12vh] opacity-30',
  faq: 'md:translate-x-[25vw] opacity-50',
}

/** The logo's three orbits, drawn flat, for devices without WebGL or with reduced motion. */
export default function SceneFallback({ variant }: { variant: SceneVariant }) {
  return (
    <div className={`pointer-events-none fixed inset-0 flex items-center justify-center opacity-70 transition-transform duration-1000 ${POS[variant] ?? ''}`} aria-hidden>
      <img src="/brand/sch1z0-mark.svg" alt="" width={512} height={512} className="h-[62vmin] w-[62vmin]" />
    </div>
  )
}
