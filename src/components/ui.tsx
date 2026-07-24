import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

export function Button({
  children,
  to,
  href,
  variant = 'primary',
  className = '',
}: {
  children: ReactNode
  to?: string
  href?: string
  variant?: 'primary' | 'ghost' | 'light'
  className?: string
}) {
  const base =
    'group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 will-change-transform'
  const styles = {
    primary:
      'bg-brand-600 text-white shadow-[0_14px_30px_-12px_rgba(32,96,96,0.7)] hover:bg-brand-500 hover:-translate-y-0.5',
    ghost:
      'border border-brand-200 text-brand-700 hover:border-brand-400 hover:bg-brand-50',
    light:
      'bg-white/90 text-brand-700 hover:bg-white hover:-translate-y-0.5 shadow-lg',
  }[variant]
  const cls = `${base} ${styles} ${className}`
  const inner = (
    <>
      {children}
      <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
    </>
  )
  if (to) return <Link to={to} className={cls}>{inner}</Link>
  if (href) return <a href={href} className={cls}>{inner}</a>
  return <button className={cls}>{inner}</button>
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] ${
        light ? 'text-brand-200' : 'text-brand-500'
      }`}
    >
      <span className={`h-px w-8 ${light ? 'bg-brand-300' : 'bg-brand-400'}`} />
      {children}
    </span>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  desc,
  center = false,
  light = false,
}: {
  eyebrow?: string
  title: ReactNode
  desc?: ReactNode
  center?: boolean
  light?: boolean
}) {
  return (
    <div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <div className="mb-4"><Eyebrow light={light}>{eyebrow}</Eyebrow></div>}
      <h2
        className={`text-3xl font-bold leading-tight sm:text-4xl lg:text-[2.7rem] ${
          light ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {desc && (
        <p className={`mt-5 text-base leading-relaxed sm:text-lg ${light ? 'text-brand-100/80' : 'text-ink-soft'}`}>
          {desc}
        </p>
      )}
    </div>
  )
}
