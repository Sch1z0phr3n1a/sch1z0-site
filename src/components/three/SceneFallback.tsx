import { useMemo } from 'react'
import { mulberry32 } from './filamentGeometry'
import type { SceneVariant } from './sceneConfig'

const POS: Partial<Record<SceneVariant, string>> = {
  about: 'md:translate-x-[22vw]',
  ctf: 'md:translate-x-[22vw]',
  cryptic: 'md:translate-x-[22vw]',
  members: 'md:translate-x-[24vw] opacity-50',
  hq: 'md:translate-x-[30vw] md:-translate-y-[12vh] opacity-30',
  faq: 'md:translate-x-[25vw] opacity-50',
}

/** Static, lightweight scribble for devices without WebGL or with reduced motion. */
export default function SceneFallback({ variant }: { variant: SceneVariant }) {
  const paths = useMemo(() => {
    const rnd = mulberry32(1337)
    return Array.from({ length: 11 }, (_, i) => {
      const rx = 60 + rnd() * 60
      const ry = 150 + rnd() * 80
      const rot = (i / 11) * 180 + (rnd() - 0.5) * 30
      const cx = 300 + (rnd() - 0.5) * 40
      const cy = 300 + (rnd() - 0.5) * 40
      return { rx, ry, rot, cx, cy, w: 1.2 + rnd() * 1.6, o: 0.45 + rnd() * 0.5 }
    })
  }, [])
  return (
    <div className={`pointer-events-none fixed inset-0 flex items-center justify-center transition-transform duration-1000 ${POS[variant] ?? ''}`} aria-hidden>
      <div className="absolute h-[60vmin] w-[60vmin] rounded-full bg-accent/10 blur-[120px]" />
      <svg viewBox="0 0 600 600" className="relative h-[78vmin] w-[78vmin]">
        {paths.map((p, i) => (
          <ellipse key={i} cx={p.cx} cy={p.cy} rx={p.rx} ry={p.ry} transform={`rotate(${p.rot} ${p.cx} ${p.cy})`}
            fill="none" stroke="#ff4328" strokeWidth={p.w} strokeOpacity={p.o} />
        ))}
      </svg>
    </div>
  )
}
