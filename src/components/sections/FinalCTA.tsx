import { DISCORD_URL } from '../../data/site'
import SplitText from '../animations/SplitText'
import Reveal from '../animations/Reveal'
import Button from '../ui/Button'
import { DiscordIcon } from '../ui/Icons'

type Props = { title?: string[]; lead?: string; cta?: string }

/** Closing block: a red rule, the headline left, the action right. */
export default function FinalCTA({ title = ['Today’s level', 'is already up.'], lead = 'Join the server and start with today’s CTF or cryptic level.', cta = 'Join Sch1z0' }: Props) {
  return (
    <section className="relative section-y">
      <div className="container-x">
        <div className="grid gap-10 border-t-2 border-accent pt-10 lg:grid-cols-12 lg:items-end">
          <SplitText lines={title} className="t-display lg:col-span-8" lineClassName={(i) => (i === title.length - 1 ? 'text-accent-soft' : undefined)} />
          <Reveal className="flex flex-col items-start gap-6 lg:col-span-4">
            <p className="t-body max-w-sm">{lead}</p>
            <Button href={DISCORD_URL} size="lg" icon={<DiscordIcon size={18} />}>
              {cta}
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
