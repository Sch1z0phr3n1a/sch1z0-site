import ScrollReveal from '../reactbits/ScrollReveal'

/** Paragraph whose words resolve as you scroll through it (React Bits <ScrollReveal>). */
export default function ScrubText({ text, className }: { text: string; className?: string; highlight?: string[] }) {
  return (
    <ScrollReveal
      containerClassName={className}
      textClassName="[font:inherit] [letter-spacing:inherit]"
      splitBy="words"
      effect="rise"
      mode="scrub"
      baseOpacity={0.12}
      enableBlur
      blurStrength={4}
      highlightColor="#e5484a"
    >
      {text}
    </ScrollReveal>
  )
}
