import { Link } from 'react-router-dom'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/ui'
import { institutions, regions } from '../data/site'

export default function Bolgelerimiz() {
  const districts = Array.from(new Set(institutions.map((i) => i.district)))
  return (
    <>
      <PageHero
        crumb="Bölgelerimiz"
        eyebrow="Bölgelerimiz"
        title={<>İstanbul’un dört bir yanında <span className="text-brand-300">yanınızdayız</span></>}
        desc="Avrupa Yakası’nın önemli merkezlerinde yaygın kurum ağımızla ailenize en yakın kalitede eğitim sunuyoruz."
      />

      <section className="py-20 sm:py-24">
        <div className="max-w-shell container-px">
          <Reveal>
            <SectionHeading
              eyebrow="Bölge Ağımız"
              title={<>Size en yakın <span className="text-gradient">ABD kurumu</span></>}
              desc="Her bölgede, o bölgenin ihtiyaçlarına özel programlar ve deneyimli kadrolarla hizmet veriyoruz."
            />
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {regions.map((r, i) => {
              const list = institutions.filter((inst) => r.districts.includes(inst.district))
              return (
                <Reveal key={r.slug} delay={i * 0.08}>
                  <div className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-brand-100 bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:border-brand-300 hover:shadow-card">
                    <div className="flex items-start justify-between">
                      <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white">
                        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current stroke-2">
                          <path d="M12 21s-7-6.5-7-11a7 7 0 0114 0c0 4.5-7 11-7 11z" strokeLinejoin="round" />
                          <circle cx="12" cy="10" r="2.5" />
                        </svg>
                      </div>
                      <span className="rounded-full bg-brand-600 px-3 py-1 text-xs font-bold text-white">{r.count} Kurum</span>
                    </div>
                    <h3 className="mt-5 text-xl font-bold text-ink">
                      {/* Kartın tamamını kaplayan bağlantı; içteki kurum linkleri z-index ile üstte kalır */}
                      <Link to={`/kurumlarimiz?bolge=${r.slug}`} className="after:absolute after:inset-0 after:content-['']">
                        {r.name}
                      </Link>
                    </h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {r.districts.map((d) => (
                        <span key={d} className="rounded-full bg-sand-100 px-3 py-1 text-xs font-medium text-ink-soft">{d}</span>
                      ))}
                    </div>
                    <ul className="relative z-10 mt-5 flex-1 space-y-1 border-t border-brand-100 pt-4">
                      {list.map((inst) => (
                        <li key={inst.slug}>
                          <Link
                            to={`/kurumlarimiz/${inst.slug}`}
                            className="flex items-center justify-between gap-3 rounded-lg px-2 py-1.5 text-sm text-ink-soft transition-colors hover:bg-brand-50 hover:text-brand-600"
                          >
                            <span>{inst.name}</span>
                            <span aria-hidden className="text-brand-300">→</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 transition-all duration-300 group-hover:gap-2">
                      Bölgedeki kurumları gör <span aria-hidden>→</span>
                    </span>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="max-w-shell container-px">
          <Reveal>
            <div className="rounded-[2rem] border border-brand-100 bg-sand-50 p-8 sm:p-12">
              <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
                <SectionHeading
                  eyebrow="Tüm İlçeler"
                  title={<>Hizmet verdiğimiz <span className="text-gradient">noktalar</span></>}
                />
                <Link to="/kurumlarimiz" className="group inline-flex items-center gap-2 font-semibold text-brand-600">
                  Kurumları Gör <span className="transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                {districts.map((d, i) => (
                  <Reveal key={d} delay={i * 0.03}>
                    <Link
                      to={`/kurumlarimiz?ilce=${encodeURIComponent(d)}`}
                      className="block rounded-xl border border-brand-100 bg-white px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-brand-300 hover:text-brand-600"
                    >
                      {d}
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
