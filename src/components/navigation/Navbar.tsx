import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { NAV_ITEMS } from '../../data/navigation'
import { DISCORD_URL } from '../../data/site'
import Logo from '../ui/Logo'
import Magnetic from '../animations/Magnetic'
import MobileMenu from './MobileMenu'
import { cn } from '../../lib/utils'
import { DiscordIcon } from '../ui/Icons'

const isActive = (pathname: string, to: string) => (to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(to + '/'))

export default function Navbar() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [dropdown, setDropdown] = useState<string | null>(null)

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      setHidden(y > 320 && y > last + 4)
      if (y < last - 4) setHidden(false)
      last = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    setDropdown(null)
    setHidden(false)
  }, [pathname])

  return (
    <>
      <a href="#main" className="sr-only z-[400] rounded bg-accent px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-[100] transition-transform duration-700 ease-[var(--ease-expo)]',
          hidden && !menuOpen ? '-translate-y-[120%]' : 'translate-y-0',
        )}
      >
        <div className="container-x pt-3 md:pt-4">
          <nav
            aria-label="Primary"
            className={cn(
              'flex h-[60px] items-center justify-between rounded-full pl-5 pr-2 transition-all duration-700 ease-[var(--ease-expo)]',
              scrolled || menuOpen ? 'glass shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)]' : 'border border-transparent bg-transparent',
            )}
          >
            <Link to="/" className="relative z-10 flex items-center" aria-label="Sch1z0 home" data-cursor="Home">
              <Logo className="h-8 w-auto md:h-9" priority />
            </Link>

            <ul className="hidden items-center gap-1 lg:flex">
              {NAV_ITEMS.map((item) => {
                const active = isActive(pathname, item.to)
                const hasChildren = !!item.children?.length
                return (
                  <li
                    key={item.to}
                    className="relative"
                    onMouseEnter={() => hasChildren && setDropdown(item.to)}
                    onMouseLeave={() => hasChildren && setDropdown(null)}
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={cn(
                        'group relative flex items-center gap-1 rounded-full px-4 py-2 font-display text-[0.92rem] tracking-[-0.01em] transition-colors duration-300',
                        active ? 'text-bone' : 'text-mute hover:text-bone',
                      )}
                      onFocus={() => hasChildren && setDropdown(item.to)}
                    >
                      {active && (
                        <motion.span layoutId="nav-active" className="absolute inset-0 -z-0 rounded-full bg-bone/[0.07]" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />
                      )}
                      <span className="relative">{item.label}</span>
                      {hasChildren && <ChevronDown className={cn('relative h-3.5 w-3.5 transition-transform duration-300', dropdown === item.to && 'rotate-180')} />}
                      {active && <span className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent" />}
                    </NavLink>
                    <AnimatePresence>
                      {hasChildren && dropdown === item.to && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, filter: 'blur(6px)' }}
                          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                          exit={{ opacity: 0, y: 6, filter: 'blur(6px)' }}
                          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute left-1/2 top-full w-72 -translate-x-1/2 pt-3"
                        >
                          <ul className="glass rounded-2xl p-2">
                            {item.children!.map((c) => (
                              <li key={c.to}>
                                <NavLink
                                  to={c.to}
                                  onBlur={(e) => {
                                    if (!e.currentTarget.closest('li')?.parentElement?.contains(e.relatedTarget as Node)) setDropdown(null)
                                  }}
                                  className={({ isActive: a }) =>
                                    cn('flex items-center justify-between rounded-xl px-4 py-3 transition-colors', a ? 'bg-bone/[0.07] text-bone' : 'text-mist hover:bg-bone/[0.05] hover:text-bone')
                                  }
                                >
                                  <span className="font-display">{c.label}</span>
                                  <span className="t-label !text-[0.62rem] text-dim">{c.index}</span>
                                </NavLink>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                )
              })}
            </ul>

            <div className="flex items-center gap-2">
              <Magnetic strength={0.2} className="hidden sm:inline-block">
                <a
                  href={DISCORD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex h-11 items-center gap-2 overflow-hidden rounded-full bg-accent px-5 font-display text-[0.9rem] font-medium text-ink isolate"
                  data-cursor="Join"
                >
                  <span aria-hidden className="absolute inset-0 -z-10 translate-y-full bg-bone transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-y-0" />
                  <DiscordIcon size={16} />
                  Join Sch1z0
                  <span className="sr-only">(opens Discord in a new tab)</span>
                </a>
              </Magnetic>
              <button
                className="relative flex h-11 w-11 items-center justify-center rounded-full border border-line-strong lg:hidden"
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                onClick={() => setMenuOpen((o) => !o)}
              >
                <span className={cn('absolute h-px w-4 bg-bone transition-transform duration-500 ease-[var(--ease-expo)]', menuOpen ? 'rotate-45' : '-translate-y-[3px]')} />
                <span className={cn('absolute h-px w-4 bg-bone transition-transform duration-500 ease-[var(--ease-expo)]', menuOpen ? '-rotate-45' : 'translate-y-[3px]')} />
              </button>
            </div>
          </nav>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
