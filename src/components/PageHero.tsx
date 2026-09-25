import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Eyebrow } from './ui'
import type { ReactNode } from 'react'

export function PageHero({
  eyebrow,
  title,
  desc,
  crumb,
  parent,
}: {
  eyebrow: string
  title: ReactNode
  desc?: string
  crumb: string
  parent?: { label: string; to: string }
}) {
  return (
    <section className="relative overflow-hidden mesh-brand pt-32 pb-20 sm:pt-40 sm:pb-24">
      <div className="pointer-events-none absolute inset-0 grid-fade opacity-20" />
      <motion.div
        className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-brand-400/20 blur-3xl"
        animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="relative max-w-shell container-px">
        <motion.nav
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 flex flex-wrap items-center gap-2 text-sm text-brand-200/80"
        >
          <Link to="/" className="transition-colors hover:text-white">Anasayfa</Link>
          <span className="text-brand-300/50">/</span>
          {parent && (
            <>
              <Link to={parent.to} className="transition-colors hover:text-white">{parent.label}</Link>
              <span className="text-brand-300/50">/</span>
            </>
          )}
          <span className="text-white">{crumb}</span>
        </motion.nav>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <Eyebrow light>{eyebrow}</Eyebrow>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-[1.05] text-white sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {desc && (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-brand-100/80">{desc}</p>
          )}
        </motion.div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-sand-50 to-transparent" />
    </section>
  )
}
