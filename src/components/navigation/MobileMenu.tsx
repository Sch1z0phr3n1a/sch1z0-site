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
          className="fixed inset-0 z-[90] flex flex-col bg-ink/95 backdrop-blur-xl lg:hidden"
          initial={{ clipPath: 'inset(0 0 100% 0)' }}
          animate={{ clipPath: 'inset(0 0 0% 0)' }}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.8, ease }}
        >
          <div className="grid-bg absolute inset-0 opacity-40" aria-hidden />
          <nav aria-label="Mobile" className="container-x relative flex flex-1 flex-col justify-center pt-24">
            <ul className="space-y-1">
              {flat.map((item, i) => {
                const child = item.index.includes('.')
                return (
                  <motion.li key={item.to} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15 + i * 0.045, duration: 0.8, ease }}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/' || item.to === '/challenges'}
                      onClick={onClose}
                      className={({ isActive }) =>
                        cn('flex items-baseline gap-4 py-1.5 font-display tracking-[-0.04em] transition-colors', child ? 'pl-10 text-[1.4rem]' : 'text-[2.4rem] leading-none sm:text-5xl', isActive ? 'text-accent' : 'text-bone')
                      }
                    >
                      <span className="t-label !text-[0.6rem] text-dim">{item.index}</span>
                      {item.label}
                    </NavLink>
                  </motion.li>
                )
              })}
            </ul>
          </nav>
          <motion.div className="container-x relative flex flex-wrap items-center gap-3 border-t border-line py-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
            <a href={SOCIALS.instagram.href} target="_blank" rel="noopener noreferrer" className="flex h-12 items-center gap-2 rounded-full border border-line-strong px-5 text-mist">
              <InstagramIcon size={16} /> {SOCIALS.instagram.handle}
            </a>
            <a href={MAILTO} className="flex h-12 items-center gap-2 rounded-full border border-line-strong px-5 text-mist" aria-label={`${CONTACT.label}: ${CONTACT.email}`}>
              {CONTACT.email}
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
