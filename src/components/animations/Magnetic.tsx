import type { ReactNode } from 'react'
import Magnet from '../reactbits/Magnet'

/** Pulls its child toward the cursor (React Bits <Magnet>). No-ops on touch and with reduced motion. */
export default function Magnetic({ children, strength = 0.35, className }: { children: ReactNode; strength?: number; className?: string }) {
  return (
    <Magnet
      padding={60}
      magnetStrength={Math.max(1.5, 1 / Math.max(strength, 0.05))}
      maxOffset={18}
      wrapperClassName={`inline-block ${className ?? ''}`}
    >
      {children}
    </Magnet>
  )
}
