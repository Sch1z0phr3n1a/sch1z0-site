import { useCallback, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../../hooks/useMediaQuery'

const GLYPHS = '01アイウエオカキクケコ#$%&*+<>/\\=ΣΔΨΩ§¥¤◊'

type Props = {
  text: string
  className?: string
  /** play when scrolled into view */
  onView?: boolean
  /** replay on hover */
  onHover?: boolean
  speed?: number
}

/** Cipher-style scramble that resolves left-to-right into the real text. */
export default function DecryptedText({ text, className, onView = true, onHover = true, speed = 28 }: Props) {
  const reduced = useReducedMotion()
  const [out, setOut] = useState(text)
  const ref = useRef<HTMLSpanElement>(null)
  const timer = useRef<number>(0)

  const run = useCallback(() => {
    if (reduced) return
    window.clearInterval(timer.current)
    let frame = 0
    const total = text.length
    timer.current = window.setInterval(() => {
      frame++
      const resolved = Math.floor(frame / 2)
      setOut(
        Array.from(text)
          .map((ch, i) => (ch === ' ' ? ' ' : i < resolved ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join(''),
      )
      if (resolved >= total) {
        window.clearInterval(timer.current)
        setOut(text)
      }
    }, speed)
  }, [text, speed, reduced])

  useEffect(() => {
    if (!onView || !ref.current) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          run()
          io.disconnect()
        }
      },
      { threshold: 0.6 },
    )
    io.observe(ref.current)
    return () => io.disconnect()
  }, [onView, run])

  useEffect(() => () => window.clearInterval(timer.current), [])

  return (
    <span ref={ref} className={className} aria-label={text} onMouseEnter={onHover ? run : undefined}>
      <span aria-hidden>{out}</span>
    </span>
  )
}
