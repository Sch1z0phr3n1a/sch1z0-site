import { useEffect, useState } from 'react'
import NumberFlow, { NumberFlowGroup } from '@number-flow/react'
import { DROP_HOUR_IST } from '../../data/lively'

/** Seconds until the next daily drop, computed in IST whatever the visitor's time zone. */
function secondsToDrop() {
  const now = Date.now()
  const ist = new Date(now + 5.5 * 3600_000)
  const target = Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate(), DROP_HOUR_IST) - 5.5 * 3600_000
  const next = target > now ? target : target + 86_400_000
  return Math.max(0, Math.floor((next - now) / 1000))
}

export default function Countdown() {
  const [s, setS] = useState(secondsToDrop)
  useEffect(() => {
    const id = setInterval(() => setS(secondsToDrop()), 1000)
    return () => clearInterval(id)
  }, [])
  const fmt = { minimumIntegerDigits: 2 }
  return (
    <div>
      <span className="t-label text-mute">Next levels drop in</span>
      <NumberFlowGroup>
        <div className="mt-2 flex items-baseline font-mono text-[clamp(1.8rem,3vw,2.6rem)] tabular-nums text-bone" role="timer" aria-label={`${Math.floor(s / 3600)} hours ${Math.floor((s % 3600) / 60)} minutes`}>
          <NumberFlow value={Math.floor(s / 3600)} format={fmt} />
          <span className="text-mute">:</span>
          <NumberFlow value={Math.floor((s % 3600) / 60)} format={fmt} digits={{ 1: { max: 5 } }} />
          <span className="text-mute">:</span>
          <NumberFlow value={s % 60} format={fmt} digits={{ 1: { max: 5 } }} />
        </div>
      </NumberFlowGroup>
      <span className="font-mono text-[0.75rem] text-mute">{String(DROP_HOUR_IST).padStart(2, '0')}:00 IST, every night</span>
    </div>
  )
}
