import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import { NAV_ITEMS } from '../../data/navigation'
import Logo from '../ui/Logo'
import MobileMenu from './MobileMenu'
import { Keycap, openPalette } from './CommandPalette'
import { cn } from '../../lib/utils'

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
      <a href="#main" className="sr-only z-[400] rounded-none bg-accent px-4 py-2 text-accent-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-[100] transition-transform duration-700 ease-[var(--ease-expo)]',
          hidden && !menuOpen ? '-translate-y-[120%]' : 'translate-y-0',
        )}
      >
        <div className={cn('border-b transition-[background-color,border-color] duration-300', scrolled || menuOpen ? 'border-line bg-ink/92 backdrop-blur-md' : 'border-transparent bg-transparent')}>
          <nav aria-label="Primary" className="container-x flex h-[var(--nav-h)] items-center justify-between gap-6">
            <Link to="/" className="relative z-10 flex items-center" aria-label="Sch1z0 home">
              <Logo className="h-8 w-auto md:h-9" priority />
            </Link>

            <ul className="hidden items-center lg:flex">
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
                        't-label group relative flex h-[var(--nav-h)] items-center gap-1 px-4 !text-[0.82rem] transition-colors duration-200',
                        active ? 'text-bone shadow-[inset_0_-2px_0_var(--color-accent)]' : 'text-mute hover:text-bone',
                      )}
                      onFocus={() => hasChildren && setDropdown(item.to)}
                    >
                      <span className="relative">{item.label}</span>
                      {hasChildren && <ChevronDown className={cn('relative h-3.5 w-3.5 transition-transform duration-300', dropdown === item.to && 'rotate-180')} />}
                    </NavLink>
                    <AnimatePresence>
                      {hasChildren && dropdown === item.to && (
                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute left-0 top-full w-72"
                        >
                          <ul className="border border-line bg-ink">
                            {item.children!.map((c) => (
                              <li key={c.to}>
                                <NavLink
                                  to={c.to}
                                  onBlur={(e) => {
                                    if (!e.currentTarget.closest('li')?.parentElement?.contains(e.relatedTarget as Node)) setDropdown(null)
                                  }}
                                  className={({ isActive: a }) =>
                                    cn('flex items-center justify-between border-b border-line px-4 py-3.5 transition-colors last:border-b-0', a ? 'bg-bone/[0.06] text-bone' : 'text-mist hover:bg-bone/[0.04] hover:text-bone')
                                  }
                                >
                                  <span className="font-display">{c.label}</span>
                                  <span className="t-mono text-mute">{c.index}</span>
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
              <button
                type="button"
                onClick={openPalette}
                aria-label="Open the command palette"
                className="hidden h-10 items-center gap-2 border border-line px-3 text-[0.86rem] text-mute transition-colors hover:border-line-strong hover:text-bone md:flex"
              >
                Jump to <Keycap>{/mac|iphone|ipad/i.test(navigator.userAgent) ? '⌘' : 'Ctrl'}</Keycap><Keycap>K</Keycap>
              </button>
              <Link
                to="/community"
                className="t-label hidden h-10 items-center bg-accent px-5 !text-[0.82rem] !text-accent-ink transition-colors duration-150 hover:bg-accent-soft sm:inline-flex"
              >
                Join
              </Link>
              <button
                className="relative flex h-10 w-10 items-center justify-center border border-line-strong transition-colors hover:border-bone lg:hidden"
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
