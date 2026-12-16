import { Link } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import { FOOTER_LINKS } from '../../data/navigation'
import { CONTACT, MAILTO, SITE, SOCIALS } from '../../data/site'
import { useLenis } from '../../hooks/useLenis'
import { DiscordIcon, InstagramIcon } from '../ui/Icons'
import Logo from '../ui/Logo'

export default function Footer() {
  const lenis = useLenis()
  const toTop = () => (lenis ? lenis.scrollTo(0, { duration: 1.6 }) : window.scrollTo({ top: 0, behavior: 'smooth' }))
  return (
    <footer className="relative z-10 overflow-hidden border-t border-line bg-ink">
      <div className="container-x grid gap-14 pb-10 pt-20 md:grid-cols-12 md:pt-28">
        <div className="md:col-span-5">
          <img src="/brand/sch1z0-mark.svg" alt="" width={120} height={120} className="h-[120px] w-[120px]" loading="lazy" />
          <p className="t-body mt-8 max-w-sm">{SITE.description}</p>
          <div className="mt-8 flex gap-3">
            <a href={SOCIALS.discord.href} target="_blank" rel="noopener noreferrer" aria-label="Sch1z0 on Discord (opens in a new tab)" className="flex h-12 w-12 items-center justify-center rounded-none border border-line-strong text-bone transition-colors duration-200 hover:border-bone">
              <DiscordIcon size={18} />
            </a>
            <a href={SOCIALS.instagram.href} target="_blank" rel="noopener noreferrer" aria-label="Sch1z0 on Instagram (opens in a new tab)" className="flex h-12 w-12 items-center justify-center rounded-none border border-line-strong text-bone transition-colors duration-200 hover:border-bone">
              <InstagramIcon size={18} />
            </a>
          </div>
        </div>
        {FOOTER_LINKS.map((col) => (
          <nav key={col.title} aria-label={col.title} className="md:col-span-2">
            <div className="t-label text-mute">{col.title}</div>
            <ul className="mt-5 space-y-3">
              {col.links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="whitespace-nowrap text-mist transition-colors hover:text-bone">{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div className="md:col-span-3">
          <div className="t-label text-mute">Connect</div>
          <ul className="mt-5 space-y-3">
            <li><a className="text-mist transition-colors hover:text-bone" href={SOCIALS.instagram.href} target="_blank" rel="noopener noreferrer">Instagram {SOCIALS.instagram.handle}<span className="sr-only"> (opens in a new tab)</span></a></li>
          </ul>
          <div className="t-label mt-8 text-mute">{CONTACT.label}</div>
          <a href={MAILTO} className="mt-3 block break-all text-mist transition-colors hover:text-bone">{CONTACT.email}</a>
        </div>
      </div>

      <div className="container-x pb-8">
        <Logo variant="wordmark" className="h-auto w-full" />
      </div>

      <div className="container-x flex flex-col items-start justify-between gap-4 border-t border-line py-6 md:flex-row md:items-center">
        <p className="t-label text-mute">© {new Date().getFullYear()} Sch1z0. A student-led cybersecurity collective.</p>
        <button onClick={toTop} className="t-label flex h-11 items-center gap-2 text-mute transition-colors hover:text-bone">
          Back to top <ArrowUp className="h-4 w-4" strokeWidth={1.75} aria-hidden />
        </button>
      </div>
    </footer>
  )
}
