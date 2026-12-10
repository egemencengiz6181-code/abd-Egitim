import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { motion, useScroll, useSpring } from 'framer-motion'
import { site } from '../data/site'
import { getSeo } from '../seo'

/** Sayfanın en üstünde ince scroll ilerleme çubuğu. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-brand-600 via-brand-400 to-brand-300"
    />
  )
}

/** Sayfa değişince en üste kaydırır. */
export function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = content
}

/**
 * Rota değişince <head> SEO etiketlerini (title, description, canonical, OG, JSON-LD) günceller.
 * İlk yüklemede değerler zaten prerender edilmiş HTML'de bulunur.
 */
export function Seo() {
  const { pathname } = useLocation()
  useEffect(() => {
    const seo = getSeo(pathname)
    document.title = seo.title
    setMeta('name', 'description', seo.description)
    setMeta('name', 'robots', seo.robots)
    setMeta('property', 'og:title', seo.title)
    setMeta('property', 'og:description', seo.description)
    setMeta('property', 'og:type', seo.ogType)
    setMeta('property', 'og:image', seo.image)
    setMeta('name', 'twitter:title', seo.title)
    setMeta('name', 'twitter:description', seo.description)
    setMeta('name', 'twitter:image', seo.image)

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (seo.canonical) {
      if (!canonical) {
        canonical = document.createElement('link')
        canonical.rel = 'canonical'
        document.head.appendChild(canonical)
      }
      canonical.href = seo.canonical
      setMeta('property', 'og:url', seo.canonical)
    } else {
      canonical?.remove()
    }

    let ld = document.getElementById('ld-json') as HTMLScriptElement | null
    if (seo.jsonLd.length) {
      if (!ld) {
        ld = document.createElement('script')
        ld.type = 'application/ld+json'
        ld.id = 'ld-json'
        document.head.appendChild(ld)
      }
      ld.textContent = JSON.stringify(seo.jsonLd)
    } else {
      ld?.remove()
    }
  }, [pathname])
  return null
}

/** Sabit WhatsApp aksiyon butonu. */
export function FloatingContact() {
  return (
    <a
      href={site.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed bottom-6 right-6 z-40 flex items-center gap-3 rounded-full bg-brand-600 py-3 pl-3 pr-5 text-white shadow-[0_16px_40px_-12px_rgba(32,96,96,0.8)] transition-all duration-300 hover:bg-brand-500 hover:-translate-y-0.5"
      aria-label="WhatsApp ile iletişime geç"
    >
      <span className="relative grid h-9 w-9 place-items-center rounded-full bg-white/15">
        <span className="absolute inset-0 animate-ping rounded-full bg-white/20" />
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
          <path d="M17.5 14.4c-.3-.15-1.7-.85-2-.95-.26-.1-.45-.15-.64.15-.19.28-.74.94-.9 1.13-.17.19-.33.21-.62.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.75-1.64-2.05-.17-.29-.02-.45.13-.6.13-.13.3-.34.44-.51.15-.17.2-.29.3-.48.1-.19.05-.36-.02-.5-.08-.15-.64-1.55-.88-2.12-.23-.55-.47-.48-.64-.49h-.55c-.19 0-.5.07-.76.36-.26.29-1 1-1 2.43 0 1.43 1.03 2.82 1.17 3.01.14.19 2.02 3.08 4.9 4.32.68.29 1.22.47 1.63.6.69.22 1.31.19 1.8.11.55-.08 1.7-.69 1.94-1.36.24-.67.24-1.24.17-1.36-.07-.12-.26-.19-.55-.34zM12 2a10 10 0 00-8.5 15.28L2 22l4.85-1.27A10 10 0 1012 2z" />
        </svg>
      </span>
      <span className="hidden text-sm font-semibold sm:inline">Bize Yazın</span>
    </a>
  )
}
