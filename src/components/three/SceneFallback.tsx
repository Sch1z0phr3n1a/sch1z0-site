import type { SceneVariant } from './sceneConfig'

const POS: Partial<Record<SceneVariant, string>> = {
  about: 'md:translate-x-[22vw]',
  ctf: 'md:translate-x-[22vw]',
  cryptic: 'md:translate-x-[22vw]',
  members: 'md:translate-x-[24vw] opacity-50',
  hq: 'md:translate-x-[30vw] md:-translate-y-[12vh] opacity-30',
  faq: 'md:translate-x-[25vw] opacity-50',
}

/** Three nested square frames around a red core, drawn flat: the logo's dotted 0, for devices without WebGL or with reduced motion. */
const FRAMES = [
  { size: 420, rot: -7, w: 9, o: 0.32 },
  { size: 290, rot: 5, w: 7.5, o: 0.42 },
  { size: 170, rot: -3, w: 6.5, o: 0.55 },
]

export default function SceneFallback({ variant }: { variant: SceneVariant }) {
  return (
    <div className={`pointer-events-none fixed inset-0 flex items-center justify-center transition-transform duration-1000 ${POS[variant] ?? ''}`} aria-hidden>
      <svg viewBox="0 0 600 600" className="relative h-[70vmin] w-[70vmin]">
        {FRAMES.map((f, i) => (
          <rect key={i} x={300 - f.size / 2} y={300 - f.size / 2} width={f.size} height={f.size} transform={`rotate(${f.rot} 300 300)`}
            fill="none" stroke="var(--color-bone)" strokeWidth={f.w} strokeOpacity={f.o} />
        ))}
        <circle cx="300" cy="300" r="22" fill="var(--color-accent)" />
      </svg>
    </div>
  )
}
