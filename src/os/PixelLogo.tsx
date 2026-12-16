import { useRef } from 'react'
import { find } from './eggs'

/** The sch1z0 wordmark set in a chunky pixel face. The 1 and the 0 are red, as in the logo. */
const GLYPHS: Record<string, string[]> = {
  s: ['.....', '.....', '.####', '#....', '.###.', '....#', '####.'],
  c: ['.....', '.....', '.####', '#....', '#....', '#....', '.####'],
  h: ['#....', '#....', '####.', '#...#', '#...#', '#...#', '#...#'],
  '1': ['..#..', '.##..', '..#..', '..#..', '..#..', '..#..', '.###.'],
  z: ['.....', '.....', '#####', '...#.', '..#..', '.#...', '#####'],
  '0': ['.###.', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
}

export default function PixelLogo({ className }: { className?: string }) {
  const clicks = useRef(0)
  const word = 'sch1z0'
  const cells: React.ReactNode[] = []
  word.split('').forEach((ch, i) => {
    const red = ch === '1' || ch === '0'
    GLYPHS[ch].forEach((row, y) =>
      row.split('').forEach((p, x) => {
        if (p === '#') cells.push(<rect key={`${i}-${x}-${y}`} x={i * 6 + x} y={y} width={1} height={1} fill={red ? '#c8150c' : '#000'} />)
      }),
    )
  })
  return (
    <svg viewBox="0 -0.5 35 8" className={className} shapeRendering="crispEdges" role="img" aria-label="sch1z0">
      {cells}
      {/* the null in the middle of the 0 */}
      <rect
        x={32}
        y={3}
        width={1}
        height={1}
        fill="#000"
        className="cursor-pointer"
        onClick={() => {
          clicks.current++
          if (clicks.current >= 3) find('null')
        }}
      />
    </svg>
  )
}
