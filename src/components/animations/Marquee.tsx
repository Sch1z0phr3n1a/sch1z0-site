import type { ReactNode } from 'react'

export default function Marquee({ children, duration = 40, className }: { children: ReactNode; duration?: number; className?: string }) {
  return (
    <div className={`relative flex overflow-hidden ${className ?? ''}`} aria-hidden>
      <div className="animate-marquee flex shrink-0 items-center" style={{ ['--marquee-duration' as string]: `${duration}s` }}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center">{children}</div>
      </div>
    </div>
  )
}
