import { useRef, type ReactNode } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useFinePointer, useReducedMotion } from '../../hooks/useMediaQuery'
import { cn } from '../../lib/utils'

/** 3D perspective card with a cursor-tracked specular sheen. */
export default function TiltCard({ children, className, max = 10, glare = true }: { children: ReactNode; className?: string; max?: number; glare?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const fine = useFinePointer()
  const reduced = useReducedMotion()
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const sx = useSpring(px, { stiffness: 180, damping: 18 })
  const sy = useSpring(py, { stiffness: 180, damping: 18 })
  const rotateY = useTransform(sx, [0, 1], [-max, max])
  const rotateX = useTransform(sy, [0, 1], [max, -max])
  const glareBg = useTransform([sx, sy] as never, ([x, y]: number[]) => `radial-gradient(circle at ${x! * 100}% ${y! * 100}%, rgba(255,255,255,0.12), transparent 55%)`)
  const active = fine && !reduced

  return (
    <div className="[perspective:1200px]">
      <motion.div
        ref={ref}
        className={cn('relative [transform-style:preserve-3d]', className)}
        style={active ? { rotateX, rotateY } : undefined}
        onPointerMove={(e) => {
          if (!active || !ref.current) return
          const r = ref.current.getBoundingClientRect()
          px.set((e.clientX - r.left) / r.width)
          py.set((e.clientY - r.top) / r.height)
        }}
        onPointerLeave={() => {
          px.set(0.5)
          py.set(0.5)
        }}
      >
        {children}
        {glare && active && <motion.div aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit]" style={{ background: glareBg }} />}
      </motion.div>
    </div>
  )
}
