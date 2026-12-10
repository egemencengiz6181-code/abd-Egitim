import { Link } from 'react-router-dom'
import { nav, site } from '../data/site'

const footerPrograms = [
  { label: 'YKS Hazırlık', to: '/iletisim?program=YKS Hazırlık' },
  { label: 'LGS Hazırlık', to: '/iletisim?program=LGS Hazırlık' },
  { label: 'Özel Okul (K12)', to: '/kurumlarimiz/tarabya-yildiz-schools' },
  { label: 'Yapay Zeka Destekli Sistem', to: '/egitim-felsefemiz' },
]

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden mesh-brand text-brand-100">
      <div className="pointer-events-none absolute inset-0 grid-fade opacity-[0.15]" />
      <div className="relative max-w-shell container-px py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <div className="mb-5 inline-flex rounded-xl bg-white px-3 py-2">
              <img src="/abd-logo.png" alt={site.name} width={140} height={40} className="h-9 w-auto" loading="lazy" />
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-brand-100/75">
              {site.founded}’dan bu yana İstanbul genelinde özel okul ve kurslarımızla
              öğrencilerimizi geleceğe hazırlıyoruz. Ayrıcalık, Bilgi ve Değer.
            </p>
            <p className="mt-6 text-lg font-semibold text-white">“{site.slogan}”</p>
          </div>

          <div>
            <h4 className="mb-5 text-sm font-bold uppercase tracking-widest text-brand-300">Kurumsal</h4>
            <ul className="space-y-3 text-sm">
              {nav.slice(1).map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="text-brand-100/75 transition-colors hover:text-white">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-sm font-bold uppercase tracking-widest text-brand-300">Programlar</h4>
            <ul className="space-y-3 text-sm">
              {footerPrograms.map((p) => (
                <li key={p.label}>
                  <Link to={p.to} className="text-brand-100/75 transition-colors hover:text-white">
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-sm font-bold uppercase tracking-widest text-brand-300">İletişim</h4>
            <ul className="space-y-4 text-sm">
              <li>
                <a href={site.phoneHref} className="block font-semibold text-white transition-colors hover:text-brand-300">
                  {site.phone}
                </a>
                <span className="text-brand-100/60">Telefon & WhatsApp</span>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="text-brand-100/75 transition-colors hover:text-white">
                  {site.email}
                </a>
              </li>
              <li className="text-brand-100/75">{site.address}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-brand-100/60 sm:flex-row">
          <p suppressHydrationWarning>© {new Date().getFullYear()} {site.name}. Tüm hakları saklıdır.</p>
          <p>Ayrıcalık · Bilgi · Değer</p>
        </div>
      </div>
    </footer>
  )
}
