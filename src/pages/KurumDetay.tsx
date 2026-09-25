import { Link, Navigate, useParams } from 'react-router-dom'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { Button, Eyebrow } from '../components/ui'
import { institutions, site } from '../data/site'
import { institutionDetails } from '../data/institutionDetails'
import { institutionSections } from '../data/institutionSections'
import { SectionTabs } from '../components/SectionTabs'

export default function KurumDetay() {
  const { slug = '' } = useParams()
  const detail = institutionDetails[slug]
  const meta = institutions.find((i) => i.slug === slug)
  const sections = institutionSections[slug] ?? {}

  if (!detail || !meta) return <Navigate to="/kurumlarimiz" replace />

  const related = institutions.filter((i) => i.brand === meta.brand && i.slug !== slug).slice(0, 3)
  const others = related.length
    ? related
    : institutions.filter((i) => i.slug !== slug).slice(0, 3)

  const directions = detail.maps || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(detail.address)}`
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(detail.address)}&z=15&output=embed`

  return (
    <>
      <PageHero
        crumb={meta.name}
        parent={{ label: 'Kurumlarımız', to: '/kurumlarimiz' }}
        eyebrow={`${meta.category} · ${meta.district}`}
        title={detail.name}
        desc={meta.focus}
      />

      <section className="py-16 sm:py-20">
        <div className="max-w-shell container-px grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,340px)]">
          {/* İçerik */}
          <div className="min-w-0">
            <Reveal>
              <Eyebrow>Kurum Hakkında</Eyebrow>
              <div className="mt-6 space-y-5 text-[1.02rem] leading-relaxed text-ink-soft">
                {detail.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </Reveal>

            {sections['Programlarımız'] && (
              <Reveal delay={0.05}>
                <div className="mt-14">
                  <SectionTabs
                    title="Programlarımız"
                    subtitle="Seviyenize uygun programı seçin, ders düzenini ve içeriğini inceleyin."
                    variant="program"
                    tabs={sections['Programlarımız']}
                  />
                </div>
              </Reveal>
            )}

            {sections['Rehberlik'] && (
              <Reveal delay={0.05}>
                <div className="mt-14">
                  <SectionTabs
                    title="Rehberlik & Destek"
                    subtitle="Öğrenci ve velilerimize sunduğumuz psikolojik danışmanlık ve rehberlik hizmetleri."
                    variant="rehberlik"
                    tabs={sections['Rehberlik']}
                  />
                </div>
              </Reveal>
            )}

            {detail.groups.length > 0 && !sections['Rehberlik'] && (
              <Reveal delay={0.1}>
                <div className="mt-12">
                  <h2 className="text-2xl font-bold text-ink">Gruplarımız & Hizmetlerimiz</h2>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {detail.groups.map((g) => (
                      <div
                        key={g}
                        className="flex items-center gap-3 rounded-2xl border border-brand-100 bg-white p-4 transition-colors hover:border-brand-300"
                      >
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-2">
                            <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                        <span className="text-sm font-medium text-ink">{g}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            )}

            {/* Harita */}
            <Reveal delay={0.1}>
              <div className="mt-12">
                <h2 className="text-2xl font-bold text-ink">Konum</h2>
                <div className="mt-6 overflow-hidden rounded-3xl border border-brand-100 bg-brand-50 shadow-card">
                  <iframe
                    title={`${detail.name} konumu`}
                    src={mapSrc}
                    className="h-[360px] w-full"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </Reveal>
          </div>

          {/* İletişim kenar çubuğu */}
          <div>
            <div className="sticky top-28 space-y-4">
              <Reveal>
                <div className="rounded-3xl border border-brand-100 bg-white p-7 shadow-card">
                  <h3 className="text-lg font-bold text-ink">İletişim Bilgileri</h3>
                  <div className="mt-5 space-y-4 text-sm">
                    <InfoRow icon="pin" label="Adres" value={detail.address} />
                    <a href={`tel:+${detail.phoneDigits}`} className="block">
                      <InfoRow icon="phone" label="Telefon" value={detail.phone} accent />
                    </a>
                  </div>
                  <div className="mt-6 space-y-2.5">
                    <Button href={`tel:+${detail.phoneDigits}`} className="w-full">Hemen Ara</Button>
                    {directions && (
                      <a
                        href={directions}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex w-full items-center justify-center gap-2 rounded-full border border-brand-200 px-6 py-3 text-sm font-semibold text-brand-700 transition-colors hover:border-brand-400 hover:bg-brand-50"
                      >
                        Yol Tarifi Al
                      </a>
                    )}
                    {detail.instagram && (
                      <a
                        href={detail.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex w-full items-center justify-center gap-2 rounded-full border border-brand-200 px-6 py-3 text-sm font-semibold text-brand-700 transition-colors hover:border-brand-400 hover:bg-brand-50"
                      >
                        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current stroke-2">
                          <rect x="3" y="3" width="18" height="18" rx="5" />
                          <circle cx="12" cy="12" r="4" />
                          <circle cx="17.5" cy="6.5" r="1" className="fill-current" />
                        </svg>
                        Instagram
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="rounded-3xl mesh-brand p-7 text-white">
                  <p className="text-sm text-brand-100/80">Genel Merkez</p>
                  <a href={site.phoneHref} className="mt-1 block text-xl font-bold">{site.phone}</a>
                  <a href={`mailto:${site.email}`} className="mt-2 block text-sm text-brand-100/80 hover:text-white">
                    {site.email}
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* İlgili kurumlar */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-shell container-px">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-ink">Diğer Kurumlarımız</h2>
            <Link to="/kurumlarimiz" className="group inline-flex items-center gap-2 font-semibold text-brand-600">
              Tümü <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {others.map((inst, i) => (
              <Reveal key={inst.slug} delay={i * 0.08}>
                <Link
                  to={`/kurumlarimiz/${inst.slug}`}
                  className="group flex h-full flex-col rounded-3xl border border-brand-100 bg-sand-50 p-7 transition-all duration-500 hover:-translate-y-1 hover:bg-white hover:shadow-card"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-600">{inst.category}</span>
                    <span className="text-sm text-ink-soft">{inst.district}</span>
                  </div>
                  <h3 className="mt-5 flex-1 text-lg font-bold leading-snug text-ink">{inst.name}</h3>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-500">
                    Detayları Gör <span className="transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

function InfoRow({ icon, label, value, accent }: { icon: string; label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
        {icon === 'pin' ? (
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-2">
            <path d="M12 21s-7-6.5-7-11a7 7 0 0114 0c0 4.5-7 11-7 11z" strokeLinejoin="round" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-2">
            <path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012 4.2 2 2 0 014 2h3a2 2 0 012 1.7c.1.9.3 1.8.6 2.6a2 2 0 01-.5 2.1L8 9.6a16 16 0 006 6l1.2-1.2a2 2 0 012.1-.4c.8.3 1.7.5 2.6.6a2 2 0 011.7 2z" strokeLinejoin="round" />
          </svg>
        )}
      </span>
      <span>
        <span className="block text-xs font-bold uppercase tracking-widest text-brand-400">{label}</span>
        <span className={`block font-medium ${accent ? 'text-brand-600' : 'text-ink'}`}>{value}</span>
      </span>
    </div>
  )
}
