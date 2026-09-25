import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { SectionHeading, Button } from '../components/ui'
import { institutions, regions, site, type Institution } from '../data/site'

const filters = ['Tümü', 'Özel Okul', 'Premium', 'Kurs'] as const
type Filter = (typeof filters)[number]

export default function Kurumlarimiz() {
  const [active, setActive] = useState<Filter>('Tümü')
  const [params, setParams] = useSearchParams()

  // Bölgelerimiz sayfasından gelen konum filtresi: ?bolge=<slug> veya ?ilce=<ilçe>
  const region = regions.find((r) => r.slug === params.get('bolge'))
  const district = params.get('ilce')
  const place = region
    ? { label: region.name, districts: region.districts }
    : district && institutions.some((i) => i.district === district)
      ? { label: district, districts: [district] }
      : null

  const list = institutions.filter(
    (i) => (active === 'Tümü' || i.category === active) && (!place || place.districts.includes(i.district)),
  )

  return (
    <>
      <PageHero
        crumb="Kurumlarımız"
        eyebrow="Kurumlarımız"
        title={<>Bir marka ailesi, <span className="text-brand-300">{institutions.length} kurum</span></>}
        desc="Özel okullarımız, premium ve butik kurslarımızla İstanbul genelinde geniş bir eğitim ağı sunuyoruz."
      />

      <section className="py-16 sm:py-20">
        <div className="max-w-shell container-px">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                  active === f ? 'text-white' : 'text-ink-soft hover:text-brand-600'
                }`}
              >
                {active === f && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-brand-600"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {f}
              </button>
            ))}
          </div>

          {place && (
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:justify-start">
              <span className="text-sm text-ink-soft">Konum:</span>
              <button
                onClick={() => setParams({}, { replace: true })}
                className="inline-flex items-center gap-2 rounded-full border border-brand-300 bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700 transition-colors hover:bg-brand-100"
                aria-label={`${place.label} filtresini kaldır`}
              >
                {place.label}
                <span aria-hidden className="text-base leading-none">×</span>
              </button>
              <Link to="/bolgelerimiz" className="text-sm font-medium text-brand-600 hover:underline">
                Başka bölge seç
              </Link>
            </div>
          )}

          {list.length === 0 && (
            <p className="mt-10 rounded-3xl border border-dashed border-brand-200 bg-white p-10 text-center text-ink-soft">
              Bu seçime uygun kurum bulunamadı. Filtreleri değiştirerek tekrar deneyin.
            </p>
          )}

          <motion.div layout className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {list.map((inst) => (
                <InstitutionCard key={inst.slug} inst={inst} />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <section className="pb-24">
        <div className="max-w-shell container-px">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] mesh-brand px-8 py-14 sm:px-14">
              <div className="pointer-events-none absolute inset-0 grid-fade opacity-20" />
              <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
                <SectionHeading
                  light
                  eyebrow="Kayıt & Bilgi"
                  title={<>Size en uygun kurumu <span className="text-brand-300">birlikte belirleyelim</span></>}
                  desc="Öğrencinizin hedeflerine ve konumunuza en uygun kurumumuz için bize ulaşın."
                />
                <div className="flex shrink-0 flex-wrap gap-3">
                  <Button href={site.phoneHref} variant="light">{site.phone}</Button>
                  <Button to="/iletisim" variant="ghost" className="border-white/30 text-white hover:bg-white/10">
                    İletişim
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}

const badgeColor: Record<Institution['category'], string> = {
  'Özel Okul': 'bg-gold-500 text-white',
  Premium: 'bg-brand-600 text-white',
  Kurs: 'bg-brand-50 text-brand-600',
}

function InstitutionCard({ inst }: { inst: Institution }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="group h-full"
    >
      <Link
        to={`/kurumlarimiz/${inst.slug}`}
        className="flex h-full flex-col rounded-3xl border border-brand-100 bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:border-brand-300 hover:shadow-card"
      >
        <div className="flex items-center justify-between">
          <span className={`rounded-full px-3 py-1 text-xs font-bold ${badgeColor[inst.category]}`}>
            {inst.category}
          </span>
          <span className="text-sm font-medium text-ink-soft">{inst.district}</span>
        </div>
        <h3 className="mt-5 flex-1 text-lg font-bold leading-snug text-ink">{inst.name}</h3>
        <p className="mt-3 text-sm text-ink-soft">{inst.focus}</p>
        <div className="mt-5 flex items-center justify-between border-t border-brand-100 pt-4">
          <span className="text-sm font-semibold text-brand-500">{inst.brand}</span>
          <span className="inline-flex items-center gap-1 text-sm font-medium text-brand-500 transition-all duration-300 group-hover:gap-2">
            Detay <span className="transition-transform group-hover:translate-x-0.5">→</span>
          </span>
        </div>
      </Link>
    </motion.div>
  )
}
