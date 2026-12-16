import { useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { NAV_ITEMS } from '../../data/navigation'
import { CONTACT, MAILTO, SOCIALS } from '../../data/site'
import { useLenis } from '../../hooks/useLenis'
import { InstagramIcon } from '../ui/Icons'
import { cn } from '../../lib/utils'

const ease = [0.16, 1, 0.3, 1] as const

export default function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const lenis = useLenis()
  useEffect(() => {
    if (open) {
      lenis?.stop()
      document.body.style.overflow = 'hidden'
    } else {
      lenis?.start()
      document.body.style.overflow = ''
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, lenis, onClose])

  const flat = NAV_ITEMS.flatMap((i) => [i, ...(i.children ?? [])]).concat([{ label: 'FAQ', to: '/faq', index: '06' }])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-[90] flex flex-col bg-ink lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease }}
        >
          <nav aria-label="Mobile" className="container-x relative flex flex-1 flex-col justify-center pt-[calc(var(--nav-h)+1.5rem)]">
            <ul className="border-t border-line">
              {flat.map((item) => {
                const child = item.index.includes('.')
                return (
                  <li key={item.to} className="border-b border-line">
                    <NavLink
                      to={item.to}
                      end={item.to === '/' || item.to === '/challenges'}
                      onClick={onClose}
                      className={({ isActive }) =>
                        cn('flex items-baseline gap-4 py-3 font-display font-semibold [font-stretch:115%] tracking-[-0.02em] transition-colors', child ? 'pl-10 text-[1.15rem]' : 'text-[1.7rem] leading-none sm:text-4xl', isActive ? 'text-accent-soft' : 'text-bone')
                      }
                    >
                      <span className="t-mono w-8 shrink-0 text-mute">{item.index}</span>
                      {item.label}
                    </NavLink>
                  </li>
                )
              })}
            </ul>
          </nav>
          <motion.div className="container-x relative flex flex-wrap items-center gap-3 border-t border-line py-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
            <a href={SOCIALS.instagram.href} target="_blank" rel="noopener noreferrer" className="flex h-12 items-center gap-2 rounded-none border border-line-strong px-5 text-mist">
              <InstagramIcon size={16} /> {SOCIALS.instagram.handle}
            </a>
            <a href={MAILTO} className="flex h-12 items-center gap-2 rounded-none border border-line-strong px-5 text-mist" aria-label={`${CONTACT.label}: ${CONTACT.email}`}>
              {CONTACT.email}
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
