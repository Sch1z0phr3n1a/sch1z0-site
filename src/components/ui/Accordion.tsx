import { useId, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Plus } from 'lucide-react'
import { cn } from '../../lib/utils'

export type AccordionItem = { id: string; title: ReactNode; content: ReactNode; index?: string }

/** Accessible accordion (button + region) with height-animated panels. */
export default function Accordion({ items, defaultOpen }: { items: AccordionItem[]; defaultOpen?: string }) {
  const [open, setOpen] = useState<string | null>(defaultOpen ?? null)
  const base = useId()
  return (
    <div className="border-t border-line">
      {items.map((item) => {
        const isOpen = open === item.id
        const btnId = `${base}-${item.id}-btn`
        const panelId = `${base}-${item.id}-panel`
        return (
          <div key={item.id} className="border-b border-line">
            <h3>
              <button
                id={btnId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : item.id)}
                className="group flex w-full items-center gap-5 py-7 text-left md:gap-8 md:py-9"
              >
                {item.index && <span className={cn('t-label w-10 shrink-0 transition-colors', isOpen ? 'text-accent-soft' : 'text-mute')}>{item.index}</span>}
                <span className={cn('t-h3 flex-1 transition-colors duration-300 md:!text-[1.65rem]', isOpen ? 'text-bone' : 'text-mist group-hover:text-bone')}>{item.title}</span>
                <span className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-[color,background-color,border-color,transform,opacity] duration-500 ease-[var(--ease-expo)]', isOpen ? 'rotate-45 border-accent bg-accent text-accent-ink' : 'border-line-strong text-bone group-hover:border-bone/50')}>
                  <Plus className="h-4 w-4" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pb-9 md:pl-[4.5rem] md:pr-20">{item.content}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
