import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { SectionHeading, Button } from '../components/ui'
import { CountUp } from '../components/CountUp'
import { pillars, site, stats, timeline } from '../data/site'
import { IMG } from '../data/images'

export default function Hakkimizda() {
  return (
    <>
      <PageHero
        crumb="Hakkımızda"
        eyebrow="Hakkımızda"
        title={<>Eğitim, hayatımızı dönüştüren <span className="text-brand-300">en güçlü kuvvettir</span></>}
        desc="Ayrıcalık, Bilgi ve Değer ilkeleriyle her öğrencinin biricik potansiyelini keşfediyor ve geliştiriyoruz."
      />

      <section className="py-20 sm:py-24">
        <div className="max-w-shell container-px grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-400 to-brand-700 shadow-card">
              <img src={IMG.graduation} alt="Mezuniyet" width={640} height={520} loading="lazy" className="h-[460px] w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-950/40 to-transparent" />
            </div>
          </Reveal>
          <div>
            <Reveal>
              <SectionHeading
                eyebrow={`${site.founded}’dan bu yana`}
                title={<>Köklü deneyim, <span className="text-gradient">çağdaş anlayış</span></>}
              />
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-6 space-y-4 text-ink-soft leading-relaxed">
                <p>
                  {site.name}, {site.founded} yılından bu yana İstanbul genelinde doğrudan işlettiği ve
                  markalaştırdığı okul ve kurslarıyla eğitime yön veriyor. Amacımız; öğrencilerin
                  akademik başarısını artırmak, kişisel gelişimlerine katkı sağlamak ve güçlü bir
                  rehberlik desteği sunmaktır.
                </p>
                <p>
                  Eğitimin, bireyleri ve toplumları dönüştüren en güçlü kuvvet olduğuna inanıyoruz.
                  Bu inançla, her öğrenciyi kendine özgü yetenekleriyle görüyor; onları başarılı,
                  merhametli ve teknolojiyle donanmış bireyler olarak geleceğe hazırlıyoruz.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-8">
                <Button to="/egitim-felsefemiz" variant="ghost">Eğitim Felsefemiz</Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="max-w-shell container-px">
          <div className="grid gap-8 md:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal key={p.key} delay={i * 0.1}>
                <div className="h-full rounded-3xl border border-brand-100 bg-sand-50 p-8">
                  <span className="text-sm font-bold uppercase tracking-widest text-brand-400">0{i + 1}</span>
                  <h3 className="mt-3 text-2xl font-bold text-ink">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-ink-soft">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Zaman çizelgesi */}
      <section className="py-20 sm:py-24">
        <div className="max-w-shell container-px">
          <Reveal>
            <SectionHeading center eyebrow="Yolculuğumuz" title={<>Dünden bugüne <span className="text-gradient">ABD</span></>} />
          </Reveal>
          <div className="relative mx-auto mt-16 max-w-3xl">
            <div className="absolute left-4 top-0 h-full w-px bg-brand-100 sm:left-1/2" />
            <div className="space-y-10">
              {timeline.map((t, i) => (
                <Reveal key={t.year} delay={i * 0.08}>
                  <div className={`relative flex items-center gap-6 sm:gap-10 ${i % 2 ? 'sm:flex-row-reverse' : ''}`}>
                    <div className="flex-1 pl-12 sm:pl-0">
                      <div className={`rounded-2xl border border-brand-100 bg-white p-6 shadow-sm ${i % 2 ? 'sm:text-left' : 'sm:text-right'}`}>
                        <span className="text-2xl font-bold text-gradient">{t.year}</span>
                        <h4 className="mt-1 text-lg font-bold text-ink">{t.title}</h4>
                        <p className="mt-2 text-sm text-ink-soft">{t.desc}</p>
                      </div>
                    </div>
                    <span className="absolute left-4 h-4 w-4 -translate-x-1/2 rounded-full border-4 border-sand-50 bg-brand-500 sm:left-1/2" />
                    <div className="hidden flex-1 sm:block" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-shell container-px grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="text-center">
                <p className="text-4xl font-bold text-gradient lg:text-5xl">
                  <CountUp value={s.value} />
                </p>
                <p className="mt-1 text-sm text-ink-soft">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
