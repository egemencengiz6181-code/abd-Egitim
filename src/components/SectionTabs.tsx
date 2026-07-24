import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { SectionTab } from '../data/institutionSections'

type Block =
  | { type: 'h' | 'p'; text: string }
  | { type: 'ul'; items: string[] }

function groupContent(content: SectionTab['content']): Block[] {
  const out: Block[] = []
  for (const b of content) {
    if (b.type === 'li') {
      const last = out[out.length - 1]
      if (last && last.type === 'ul') last.items.push(b.text)
      else out.push({ type: 'ul', items: [b.text] })
    } else {
      out.push({ type: b.type, text: b.text })
    }
  }
  return out
}

export function SectionTabs({
  title,
  subtitle,
  variant,
  tabs,
}: {
  title: string
  subtitle?: string
  variant: 'program' | 'rehberlik'
  tabs: SectionTab[]
}) {
  const [active, setActive] = useState(0)
  const current = tabs[active] ?? tabs[0]
  const onlyList = current.content.length > 0 && current.content.every((c) => c.type === 'li')
  const grouped = groupContent(current.content)
  const count = current.content.length

  return (
    <div className="min-w-0">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-ink sm:text-[1.75rem]">{title}</h2>
          {subtitle && <p className="mt-1.5 text-sm text-ink-soft">{subtitle}</p>}
        </div>
        <span className="hidden shrink-0 rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-600 sm:inline-flex">
          {tabs.length} {variant === 'program' ? 'program' : 'hizmet'}
        </span>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-[248px_minmax(0,1fr)]">
        {/* Seçici — mobilde yatay kaydırma, masaüstünde dikey ray */}
        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:mx-0 lg:max-h-[440px] lg:flex-col lg:gap-1.5 lg:overflow-y-auto lg:overflow-x-visible lg:px-0 lg:pb-0 lg:pr-1.5 [scrollbar-width:thin] [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar]:w-1.5">
          {tabs.map((t, i) => {
            const isActive = active === i
            return (
              <button
                key={t.label + i}
                onClick={() => setActive(i)}
                className={`group relative shrink-0 overflow-hidden rounded-2xl px-4 py-3 text-left text-sm font-semibold transition-colors duration-300 lg:w-full ${
                  isActive
                    ? 'text-white'
                    : 'bg-white text-ink-soft ring-1 ring-brand-100 hover:text-brand-600 hover:ring-brand-300'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={`rail-${variant}`}
                    className="absolute inset-0 -z-10 bg-brand-600"
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                  />
                )}
                <span className="flex items-center gap-2.5 whitespace-nowrap lg:whitespace-normal">
                  <span
                    className={`grid h-6 w-6 shrink-0 place-items-center rounded-lg text-[0.7rem] font-bold transition-colors ${
                      isActive ? 'bg-white/20 text-white' : 'bg-brand-50 text-brand-500'
                    }`}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="min-w-0 flex-1 lg:truncate">{t.label || `Bölüm ${i + 1}`}</span>
                  <span
                    className={`hidden transition-all duration-300 lg:inline ${
                      isActive ? 'translate-x-0 opacity-100' : '-translate-x-1 opacity-0'
                    }`}
                  >
                    →
                  </span>
                </span>
              </button>
            )
          })}
        </div>

        {/* İçerik kartı */}
        <div className="relative min-w-0 overflow-hidden rounded-3xl border border-brand-100 bg-white shadow-card">
          <div className="pointer-events-none absolute right-0 top-0 h-40 w-40 rounded-full bg-brand-50/70 blur-2xl" />
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="relative p-6 sm:p-8"
            >
              <div className="mb-6 flex items-center gap-3 border-b border-brand-100 pb-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-600 text-white">
                  {variant === 'program' ? (
                    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-2">
                      <rect x="3" y="4" width="18" height="17" rx="2" />
                      <path d="M8 2v4M16 2v4M3 10h18" strokeLinecap="round" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-2">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M15.5 8.5l-2 5-5 2 2-5z" strokeLinejoin="round" />
                    </svg>
                  )}
                </span>
                <div className="min-w-0">
                  <h3 className="truncate text-lg font-bold text-ink">{current.label || title}</h3>
                  <p className="text-xs font-medium text-brand-500">
                    {count} {onlyList ? 'madde' : 'başlık'}
                  </p>
                </div>
              </div>

              {onlyList ? (
                <ul className="grid grid-cols-1 gap-x-8 gap-y-3.5 sm:grid-cols-2">
                  {current.content.map((c, i) => (
                    <li key={i} className="flex gap-3 text-sm text-ink-soft">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md bg-brand-50 text-brand-600">
                        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-none stroke-current stroke-[2.5]">
                          <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      <span className="leading-snug">{c.text}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="space-y-4">
                  {grouped.map((g, i) =>
                    g.type === 'ul' ? (
                      <ul key={i} className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                        {g.items.map((it, j) => (
                          <li key={j} className="flex gap-3 text-sm text-ink-soft">
                            <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md bg-brand-50 text-brand-600">
                              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-none stroke-current stroke-[2.5]">
                                <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </span>
                            <span className="leading-snug">{it}</span>
                          </li>
                        ))}
                      </ul>
                    ) : g.type === 'h' ? (
                      <h4 key={i} className="pt-1 text-base font-bold text-ink">{g.text}</h4>
                    ) : (
                      <p key={i} className="leading-relaxed text-ink-soft">{g.text}</p>
                    ),
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
