import RBDecryptedText from '../reactbits/DecryptedText'

const GLYPHS = '01アイウエオカキクケコ#$%&*+<>/\\=ΣΔΨΩ§¥¤◊'

type Props = {
  text: string
  className?: string
  /** play when scrolled into view */
  onView?: boolean
  /** replay on hover */
  onHover?: boolean
  /** ms per scramble frame */
  speed?: number
}

/** Cipher scramble that resolves into the real text (React Bits <DecryptedText>). */
export default function DecryptedText({ text, className, onView = true, onHover = true, speed = 32 }: Props) {
  const animateOn = onView && onHover ? 'inViewHover' : onHover ? 'hover' : 'view'
  return (
    <RBDecryptedText
      text={text}
      parentClassName={className}
      animateOn={animateOn}
      sequential
      revealDirection="start"
      speed={speed}
      characters={GLYPHS}
      encryptedClassName="text-accent-soft"
    />
  )
}
