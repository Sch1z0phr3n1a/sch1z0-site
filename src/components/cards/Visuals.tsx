import { useEffect, useMemo, useState } from 'react'
import { mulberry32 } from '../three/filamentGeometry'
import { cn } from '../../lib/utils'

/** CTF: a network of nodes; a highlighted attack path traces toward the flag node. */
export function NetworkVisual({ className }: { className?: string }) {
  const { nodes, edges, path } = useMemo(() => {
    const rnd = mulberry32(42)
    const cols = 7
    const rows = 5
    const nodes = Array.from({ length: cols * rows }, (_, i) => ({
      x: 40 + (i % cols) * 70 + (rnd() - 0.5) * 26,
      y: 40 + Math.floor(i / cols) * 62 + (rnd() - 0.5) * 22,
    }))
    const edges: [number, number][] = []
    nodes.forEach((_, i) => {
      if (i % cols < cols - 1 && rnd() > 0.25) edges.push([i, i + 1])
      if (i + cols < nodes.length && rnd() > 0.4) edges.push([i, i + cols])
      if (i % cols < cols - 1 && i + cols + 1 < nodes.length && rnd() > 0.8) edges.push([i, i + cols + 1])
    })
    const path = [14, 15, 8, 9, 16, 17, 10, 11, 18, 19, 20]
    return { nodes, edges, path }
  }, [])
  const d = path.map((n, i) => `${i ? 'L' : 'M'}${nodes[n]!.x},${nodes[n]!.y}`).join(' ')
  const flag = nodes[path[path.length - 1]!]!
  return (
    <svg viewBox="0 0 500 320" className={cn('h-full w-full', className)} aria-hidden>
      {edges.map(([a, b], i) => (
        <line key={i} x1={nodes[a]!.x} y1={nodes[a]!.y} x2={nodes[b]!.x} y2={nodes[b]!.y} stroke="rgba(242,240,234,0.1)" strokeWidth="1" />
      ))}
      <path d={d} fill="none" stroke="#ff4328" strokeWidth="1.6" strokeDasharray="6 6" className="[animation:dash_2.4s_linear_infinite]" />
      {nodes.map((n, i) => (
        <circle key={i} cx={n.x} cy={n.y} r={path.includes(i) ? 3.4 : 2.2} fill={path.includes(i) ? '#ff4328' : 'rgba(242,240,234,0.35)'} />
      ))}
      <circle cx={flag.x} cy={flag.y} r="12" fill="none" stroke="#ff4328" strokeWidth="1" className="origin-center animate-pulse-dot" style={{ transformBox: 'fill-box' }} />
      <g transform={`translate(${flag.x + 8} ${flag.y - 30})`}>
        <line x1="0" y1="0" x2="0" y2="26" stroke="#f2f0ea" strokeWidth="1.4" />
        <path d="M0 0 L18 5 L0 11 Z" fill="#ff4328" />
      </g>
      <style>{'@keyframes dash{to{stroke-dashoffset:-24}}'}</style>
    </svg>
  )
}

/** Cryptic: concentric cipher wheels rotating at different speeds. */
export function CipherVisual({ className, shift = 13 }: { className?: string; shift?: number }) {
  const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  return (
    <svg viewBox="0 0 320 320" className={cn('h-full w-full', className)} aria-hidden>
      <g transform="translate(160 160)">
        <circle r="148" fill="none" stroke="rgba(242,240,234,0.08)" />
        <circle r="112" fill="none" stroke="rgba(242,240,234,0.08)" />
        <circle r="76" fill="none" stroke="rgba(255,67,40,0.35)" strokeDasharray="2 6" />
        <g className="animate-slow-spin" style={{ animationDuration: '90s' }}>
          {Array.from(A).map((ch, i) => (
            <text key={i} transform={`rotate(${(i / 26) * 360}) translate(0 -128)`} textAnchor="middle" dominantBaseline="middle" className="fill-bone/70 font-mono text-[12px]">{ch}</text>
          ))}
        </g>
        <g className="animate-slow-spin" style={{ animationDuration: '90s', animationDirection: 'reverse' }}>
          {Array.from(A).map((_, i) => (
            <text key={i} transform={`rotate(${(i / 26) * 360}) translate(0 -94)`} textAnchor="middle" dominantBaseline="middle" className="fill-accent font-mono text-[11px]">{A[(i + shift) % 26]}</text>
          ))}
        </g>
        <text textAnchor="middle" dominantBaseline="middle" className="fill-bone font-display text-[28px] font-semibold">+{shift}</text>
      </g>
    </svg>
  )
}

/** Daily: a 24-segment ring that highlights the visitor's current local hour (real clock, no fake data). */
export function DailyVisual({ className }: { className?: string }) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30_000)
    return () => clearInterval(t)
  }, [])
  const h = now.getHours()
  return (
    <svg viewBox="0 0 320 320" className={cn('h-full w-full', className)} aria-hidden>
      <g transform="translate(160 160)">
        {Array.from({ length: 24 }, (_, i) => {
          const a = (i / 24) * Math.PI * 2 - Math.PI / 2
          const r1 = 96
          const r2 = i === h ? 146 : i % 6 === 0 ? 128 : 116
          return (
            <line key={i} x1={Math.cos(a) * r1} y1={Math.sin(a) * r1} x2={Math.cos(a) * r2} y2={Math.sin(a) * r2}
              stroke={i === h ? '#ff4328' : i < h ? 'rgba(242,240,234,0.45)' : 'rgba(242,240,234,0.12)'} strokeWidth={i === h ? 3 : 2} strokeLinecap="round" />
          )
        })}
        <text y="-8" textAnchor="middle" className="fill-bone font-display text-[40px] font-semibold tabular-nums">
          {String(h).padStart(2, '0')}:{String(now.getMinutes()).padStart(2, '0')}
        </text>
        <text y="22" textAnchor="middle" className="fill-mute font-mono text-[10px] tracking-[0.2em]">YOUR LOCAL TIME</text>
      </g>
    </svg>
  )
}
