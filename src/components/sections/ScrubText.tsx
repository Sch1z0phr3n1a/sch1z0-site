/** A large paragraph. It used to resolve word by word on scroll; now it simply reads. */
export default function ScrubText({ text, className }: { text: string; className?: string; highlight?: string[] }) {
  return <p className={className}>{text}</p>
}
