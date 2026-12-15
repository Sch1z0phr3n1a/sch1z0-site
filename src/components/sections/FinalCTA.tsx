import { DISCORD_URL } from '../../data/site'
import SplitText from '../animations/SplitText'
import Reveal from '../animations/Reveal'
import Button from '../ui/Button'
import { DiscordIcon } from '../ui/Icons'

type Props = { title?: string[]; lead?: string; cta?: string }

export default function FinalCTA({ title = ['The next', 'challenge', 'is yours.'], lead = 'Think you’ve got what it takes?', cta = 'Join Sch1z0' }: Props) {
  return (
    <section className="relative overflow-hidden section-y">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,rgba(255,67,40,0.16),transparent_60%)]" aria-hidden />
      <div className="container-x relative text-center">
        <SplitText lines={title} className="t-mega mx-auto uppercase" lineClassName={(i) => (i === title.length - 1 ? 'text-accent' : undefined)} />
        <Reveal className="mt-10 flex flex-col items-center gap-8">
          <p className="t-lead">{lead}</p>
          <Button href={DISCORD_URL} size="lg" icon={<DiscordIcon size={18} />} cursor="Join">
            {cta}
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
