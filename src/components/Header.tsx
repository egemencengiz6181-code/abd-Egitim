import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { nav, site } from '../data/site'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  // Koyu (mesh) hero'ya sahip iç sayfalar — üstteyken menü açık renkte olmalı
  const darkHeroPrefixes = ['/kurumsal', '/hakkimizda', '/egitim-felsefemiz', '/bolgelerimiz', '/kurumlarimiz', '/iletisim']
  const darkHero = darkHeroPrefixes.some((p) => pathname === p || pathname.startsWith(p + '/'))
  const overDark = darkHero && !scrolled && !open
  // Logo & mobil buton: koyu hero'da veya menü açıkken (koyu overlay) açık renk
  const lightUI = overDark || (open && !scrolled)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-2' : 'py-4'
      }`}
    >
      <div className="max-w-shell container-px">
        <div
          className={`flex items-center justify-between rounded-2xl px-4 transition-all duration-500 ${
            scrolled
              ? 'glass border border-white/60 py-2.5 shadow-[0_10px_40px_-20px_rgba(16,32,31,0.5)]'
              : overDark
                ? 'border border-white/15 bg-white/5 py-2 backdrop-blur-sm'
                : 'border border-transparent py-2'
          }`}
        >
          <Link to="/" className="flex items-center gap-2 shrink-0" aria-label={site.name}>
            <img
              src="/abd-logo.png"
              alt={site.name}
              width={132}
              height={38}
              className={`h-9 w-auto transition-[filter] duration-500 ${lightUI ? '[filter:brightness(0)_invert(1)]' : ''}`}
              {...{ fetchpriority: "high" }}
            />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                    overDark
                      ? isActive
                        ? 'text-white'
                        : 'text-white/75 hover:text-white'
                      : isActive
                        ? 'text-brand-600'
                        : 'text-ink-soft hover:text-brand-600'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className={`absolute inset-0 -z-10 rounded-full ${overDark ? 'bg-white/15' : 'bg-brand-50'}`}
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.phoneHref}
              className={`hidden rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 md:inline-flex ${
                overDark
                  ? 'bg-white text-brand-700 hover:bg-white/90'
                  : 'bg-brand-600 text-white hover:bg-brand-500'
              }`}
            >
              Hemen Kayıt
            </a>
            <button
              className={`grid h-11 w-11 place-items-center rounded-xl border transition-colors lg:hidden ${
                lightUI ? 'border-white/30 text-white' : 'border-brand-100 text-brand-700'
              }`}
              onClick={() => setOpen((v) => !v)}
              aria-label="Menü"
              aria-expanded={open}
            >
              <div className="relative h-4 w-5">
                <span className={`absolute left-0 top-0 h-0.5 w-5 bg-current transition-all duration-300 ${open ? 'translate-y-[7px] rotate-45' : ''}`} />
                <span className={`absolute left-0 top-[7px] h-0.5 w-5 bg-current transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
                <span className={`absolute left-0 bottom-0 h-0.5 w-5 bg-current transition-all duration-300 ${open ? '-translate-y-[7px] -rotate-45' : ''}`} />
              </div>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 top-0 z-40 lg:hidden"
          >
            <div className="absolute inset-0 bg-brand-950/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 32 }}
              className="absolute right-0 top-0 flex h-full w-[82%] max-w-sm flex-col gap-1 bg-sand-50 p-6 pt-24 shadow-2xl"
            >
              {nav.map((item, i) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.05 }}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `block rounded-xl px-4 py-3.5 text-lg font-medium ${
                        isActive ? 'bg-brand-50 text-brand-600' : 'text-ink'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </motion.div>
              ))}
              <a href={site.phoneHref} className="mt-4 rounded-full bg-brand-600 px-6 py-3.5 text-center text-base font-semibold text-white">
                Hemen Kayıt Ol
              </a>
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="rounded-full border border-brand-200 px-6 py-3.5 text-center text-base font-semibold text-brand-700">
                WhatsApp
              </a>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
