import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { SectionTab } from '../data/institutionSections'

export function SectionTabs({ title, tabs }: { title: string; tabs: SectionTab[] }) {
  const [active, setActive] = useState(0)
  const current = tabs[active] ?? tabs[0]

  // Ardışık 'li' bloklarını tek bir listede grupla
  const grouped: Array<{ type: 'h' | 'p'; text: string } | { type: 'ul'; items: string[] }> = []
  for (const b of current.content) {
    if (b.type === 'li') {
      const last = grouped[grouped.length - 1]
      if (last && last.type === 'ul') last.items.push(b.text)
      else grouped.push({ type: 'ul', items: [b.text] })
    } else {
      grouped.push({ type: b.type, text: b.text })
    }
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-ink sm:text-3xl">{title}</h2>

      <div className="mt-6 -mx-1 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex w-max gap-2 px-1">
          {tabs.map((t, i) => (
            <button
              key={t.label + i}
              onClick={() => setActive(i)}
              className={`relative shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                active === i ? 'text-white' : 'bg-white text-ink-soft ring-1 ring-brand-100 hover:text-brand-600'
              }`}
            >
              {active === i && (
                <motion.span
                  layoutId={`tab-${title}`}
                  className="absolute inset-0 -z-10 rounded-full bg-brand-600"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              {t.label || `Bölüm ${i + 1}`}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 rounded-3xl border border-brand-100 bg-white p-6 shadow-card sm:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4"
          >
            {current.label && (
              <div className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-600">
                {current.label}
              </div>
            )}
            {grouped.map((g, i) =>
              g.type === 'ul' ? (
                <ul key={i} className="space-y-2">
                  {g.items.map((it, j) => (
                    <li key={j} className="flex gap-3 text-ink-soft">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
                      <span className="leading-relaxed">{it}</span>
                    </li>
                  ))}
                </ul>
              ) : g.type === 'h' ? (
                <h3 key={i} className="pt-2 text-lg font-bold text-ink">{g.text}</h3>
              ) : (
                <p key={i} className="leading-relaxed text-ink-soft">{g.text}</p>
              ),
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
