import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Command } from 'cmdk'
import { toast } from 'sonner'
import { ArrowRight, AtSign, Copy, Terminal } from 'lucide-react'
import { DiscordIcon, InstagramIcon } from '../ui/Icons'
import { NAV_ITEMS } from '../../data/navigation'
import { CONTACT, DISCORD_URL, INSTAGRAM_URL } from '../../data/site'

/** Opens the palette from anywhere: dispatch `window.dispatchEvent(new Event('sch1z0:palette'))`. */
export const openPalette = () => window.dispatchEvent(new Event('sch1z0:palette'))

export function Keycap({ children }: { children: string }) {
  return <kbd className="inline-flex h-5 min-w-5 items-center justify-center border border-line-strong bg-charcoal px-1 font-mono text-[0.7rem] text-mist">{children}</kbd>
}

/** Ctrl/Cmd+K jumps anywhere on the site, plus a few shortcuts. */
export default function CommandPalette() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    const onOpen = () => setOpen(true)
    window.addEventListener('keydown', onKey)
    window.addEventListener('sch1z0:palette', onOpen)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('sch1z0:palette', onOpen)
    }
  }, [])

  const run = (fn: () => void) => {
    setOpen(false)
    fn()
  }
  const pages = NAV_ITEMS.flatMap((i) => [i, ...(i.children ?? [])]).concat([{ label: 'FAQ', to: '/faq', index: '06' }])
  const item = 'flex h-10 cursor-pointer items-center gap-3 px-3 text-[0.92rem] text-mist data-[selected=true]:bg-slate data-[selected=true]:text-bone'

  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      label="Jump to"
      overlayClassName="fixed inset-0 z-[300] bg-ink/70"
      contentClassName="fixed left-1/2 top-[18vh] z-[301] w-[min(560px,calc(100vw-2rem))] -translate-x-1/2 border border-line-strong bg-graphite"
    >
      <div className="flex items-center gap-3 border-b border-line px-4">
        <span className="font-mono text-accent-soft">&gt;</span>
        <Command.Input placeholder="Jump to a page or run a command" className="h-12 w-full bg-transparent text-bone outline-none placeholder:text-mute" />
        <Keycap>esc</Keycap>
      </div>
      <Command.List className="max-h-[50vh] overflow-y-auto p-2">
        <Command.Empty className="px-3 py-6 text-mute">Nothing here. Try “ctf” or “discord”</Command.Empty>
        <Command.Group heading="Pages" className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:pt-2 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[0.72rem] [&_[cmdk-group-heading]]:text-mute">
          {pages.map((p) => (
            <Command.Item key={p.to} value={`${p.label} ${p.to}`} onSelect={() => run(() => navigate(p.to))} className={item}>
              <ArrowRight className="h-4 w-4 text-mute" strokeWidth={1.5} />
              <span className="flex-1">{p.label}</span>
              <span className="font-mono text-[0.72rem] text-mute">{p.to}</span>
            </Command.Item>
          ))}
        </Command.Group>
        <Command.Group heading="Do something" className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[0.72rem] [&_[cmdk-group-heading]]:text-mute">
          <Command.Item value="try the warm-up terminal" onSelect={() => run(() => navigate('/#warmup'))} className={item}>
            <Terminal className="h-4 w-4 text-mute" strokeWidth={1.5} /> Try the warm-up level
          </Command.Item>
          <Command.Item value="join discord server" onSelect={() => run(() => window.open(DISCORD_URL, '_blank', 'noopener'))} className={item}>
            <DiscordIcon size={16} className="text-mute" /> Join the Discord
          </Command.Item>
          <Command.Item value="instagram follow" onSelect={() => run(() => window.open(INSTAGRAM_URL, '_blank', 'noopener'))} className={item}>
            <InstagramIcon size={16} className="text-mute" /> Open Instagram
          </Command.Item>
          <Command.Item
            value="copy business email contact"
            onSelect={() =>
              run(() => {
                navigator.clipboard?.writeText(CONTACT.email).then(
                  () => toast('Email copied', { description: CONTACT.email }),
                  () => toast(CONTACT.email),
                )
              })
            }
            className={item}
          >
            <Copy className="h-4 w-4 text-mute" strokeWidth={1.5} /> Copy business email
          </Command.Item>
          <Command.Item value="whoami" onSelect={() => run(() => toast('whoami', { description: 'a curious person, apparently', icon: <AtSign className="h-4 w-4" strokeWidth={1.5} /> }))} className={item}>
            <AtSign className="h-4 w-4 text-mute" strokeWidth={1.5} /> whoami
          </Command.Item>
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  )
}
