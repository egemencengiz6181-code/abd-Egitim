import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { SectionHeading, Button } from '../components/ui'
import { philosophy } from '../data/site'
import { IMG } from '../data/images'

export default function EgitimFelsefemiz() {
  return (
    <>
      <PageHero
        crumb="Eğitim Felsefemiz"
        eyebrow="Eğitim Felsefemiz"
        title={<>Türkiye’nin geleceğine <span className="text-brand-300">yön veren nesiller</span></>}
        desc="Atatürk’ün aydınlanmacı felsefesinden ilham alarak başarılı, merhametli ve teknolojiyle donanmış bireyler yetiştiriyoruz."
      />

      <section className="py-20 sm:py-24">
        <div className="max-w-shell container-px">
          <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal>
              <div className="relative">
                <div className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-400 to-brand-700 shadow-card">
                  <img src={IMG.reading} alt="Öğrenme" width={560} height={620} loading="lazy" className="h-[520px] w-full object-cover" />
                </div>
                <div className="absolute -bottom-6 left-6 right-6 rounded-2xl bg-white/90 p-6 shadow-card backdrop-blur">
                  <p className="text-lg font-semibold text-ink">“Ayrıcalık, Bilgi ve Değer”</p>
                  <p className="mt-1 text-sm text-ink-soft">Eğitim anlayışımızın özü</p>
                </div>
              </div>
            </Reveal>
            <div>
              <Reveal>
                <SectionHeading
                  eyebrow="Misyonumuz"
                  title={<>Akademik başarı ile <span className="text-gradient">değerleri</span> buluşturuyoruz</>}
                  desc="Öğrencilerimizin yalnızca sınavlara değil, hayata da hazır olmalarını sağlıyoruz. Bilgiyi, karakter ve empati ile birleştiriyoruz."
                />
              </Reveal>
              <div className="mt-8 space-y-4">
                {philosophy.map((p, i) => (
                  <Reveal key={p.title} delay={i * 0.08}>
                    <details className="group rounded-2xl border border-brand-100 bg-white p-5 open:shadow-card" open={i === 0}>
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                        <span className="text-lg font-semibold text-ink">{p.title}</span>
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600 transition-transform duration-300 group-open:rotate-45">
                          +
                        </span>
                      </summary>
                      <p className="mt-3 leading-relaxed text-ink-soft">{p.desc}</p>
                    </details>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <div className="mesh-brand">
          <div className="pointer-events-none absolute inset-0 grid-fade opacity-20" />
          <div className="relative max-w-shell container-px py-20 text-center">
            <Reveal>
              <div className="mx-auto max-w-3xl">
                <p className="font-display text-2xl font-medium leading-relaxed text-white sm:text-3xl">
                  “Eğitimdir ki bir milleti ya hür, bağımsız, şanlı, yüksek bir topluluk halinde
                  yaşatır; ya da bir milleti esarete ve sefalete terk eder.”
                </p>
                <p className="mt-6 text-brand-300">— Mustafa Kemal Atatürk</p>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-10 flex justify-center">
                <Button to="/iletisim" variant="light">Bize Ulaşın</Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
