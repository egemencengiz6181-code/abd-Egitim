import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Button, Eyebrow, SectionHeading } from '../components/ui'
import { Reveal, stagger, staggerItem } from '../components/Reveal'
import { Countdown } from '../components/Countdown'
import { CountUp } from '../components/CountUp'
import { BrandMarquee } from '../components/BrandMarquee'
import { BannerSlider } from '../components/BannerSlider'
import { features, institutions, pillars, programs, site, stats, testimonials } from '../data/site'
import { IMG } from '../data/images'

export default function Home() {
  return (
    <>
      <BannerStrip />
      <Hero />
      <TrustBar />
      <Pillars />
      <Programs />
      <FromPastToToday />
      <CountdownSection />
      <InstitutionsPreview />
      <Testimonials />
      <CTA />
    </>
  )
}

function BannerStrip() {
  return (
    <section className="relative bg-sand-50 pt-24 sm:pt-28" aria-label="Duyuru bannerları">
      <div className="max-w-shell container-px">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <BannerSlider />
        </motion.div>
      </div>
    </section>
  )
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-sand-50 pt-14 pb-16 sm:pt-20 sm:pb-24">
      <div className="pointer-events-none absolute inset-0 grid-fade" />
      <motion.div
        className="pointer-events-none absolute -left-32 top-24 h-96 w-96 rounded-full bg-brand-200/40 blur-[110px]"
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="pointer-events-none absolute -right-24 top-40 h-80 w-80 rounded-full bg-brand-400/25 blur-[110px]"
        animate={{ y: [0, -26, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="relative max-w-shell container-px">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <Eyebrow>{site.motto}</Eyebrow>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 text-4xl font-bold leading-[1.04] text-ink sm:text-5xl lg:text-[3.7rem]"
            >
              Kendine Güven,{' '}
              <span className="relative whitespace-nowrap">
                <span className="text-gradient-anim">Yapabileceğine</span>
              </span>{' '}
              İnan
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft"
            >
              {site.founded}’dan bu yana İstanbul genelinde özel okullarımız ve kurslarımızla
              her öğrencinin potansiyelini keşfediyor; onları akademik başarıya, güçlü değerlere
              ve geleceğin teknolojilerine hazırlıyoruz.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Button to="/kurumlarimiz">Kurumlarımızı Keşfedin</Button>
              <Button to="/iletisim" variant="ghost">Ücretsiz Görüşme</Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-50 text-brand-600">
                  <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current stroke-2">
                    <path d="M22 10L12 4 2 10l10 6 10-6z" strokeLinejoin="round" />
                    <path d="M6 12v5c0 1 2.7 3 6 3s6-2 6-3v-5" strokeLinejoin="round" />
                  </svg>
                </span>
                <div>
                  <p className="font-bold text-ink">25.000+ mezun</p>
                  <p className="text-sm text-ink-soft">Bize güvenen aileler</p>
                </div>
              </div>
              <div className="h-10 w-px bg-brand-100" />
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-50 text-brand-600">
                  <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current">
                    <path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.8 5.9 20.4l1.4-6.8L2.2 9l6.9-.8z" />
                  </svg>
                </span>
                <div>
                  <p className="font-bold text-ink">%94 memnuniyet</p>
                  <p className="text-sm text-ink-soft">Veli değerlendirmesi</p>
                </div>
              </div>
            </motion.div>
          </div>

          <HeroVisual />
        </div>
      </div>
    </section>
  )
}

function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.96, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="relative"
    >
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-500 to-brand-700 shadow-[0_40px_80px_-30px_rgba(16,32,31,0.5)]">
        <motion.img
          style={{ y: imgY }}
          src={IMG.hero}
          alt="ABD Eğitim Kurumları öğrencileri"
          width={720}
          height={840}
          className="h-[440px] w-full scale-110 object-cover sm:h-[520px]"
          {...{ fetchpriority: "high" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-950/70 via-transparent to-transparent" />
      </div>

      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6 }}
        className="absolute -left-4 bottom-10 w-52 rounded-2xl bg-white/90 p-4 shadow-card backdrop-blur sm:-left-8"
      >
        <p className="text-3xl font-bold text-brand-600">%94</p>
        <p className="text-sm text-ink-soft">Veli memnuniyet oranı</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.75 }}
        className="absolute -right-3 top-8 rounded-2xl bg-brand-600 p-4 text-white shadow-glow sm:-right-6"
      >
        <p className="text-3xl font-bold">{institutions.length}</p>
        <p className="text-sm text-brand-100/80">Kurum & Şube</p>
      </motion.div>
    </motion.div>
  )
}

function TrustBar() {
  return (
    <section className="border-y border-brand-100/60 bg-white">
      <div className="max-w-shell container-px py-10">
        <motion.dl
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-2 gap-8 lg:grid-cols-4"
        >
          {stats.map((s) => (
            <motion.div key={s.label} variants={staggerItem} className="text-center lg:text-left">
              <dd className="text-4xl font-bold text-gradient lg:text-5xl">
                <CountUp value={s.value} />
              </dd>
              <dt className="mt-1 text-sm font-medium text-ink-soft">{s.label}</dt>
            </motion.div>
          ))}
        </motion.dl>
      </div>
      <div className="border-t border-brand-100/60 py-5">
        <div className="max-w-shell container-px">
          <BrandMarquee />
        </div>
      </div>
    </section>
  )
}

function Pillars() {
  return (
    <section className="relative py-24 sm:py-28">
      <div className="max-w-shell container-px">
        <Reveal>
          <SectionHeading
            center
            eyebrow="Değerlerimiz"
            title={<>Üç ilke üzerine kurulu bir <span className="text-gradient">eğitim anlayışı</span></>}
            desc="Her öğrenciyi biricik gören yaklaşımımız; ayrıcalık, bilgi ve değer ekseninde şekillenir."
          />
        </Reveal>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.key} delay={i * 0.12}>
              <div className="group relative h-full overflow-hidden rounded-3xl border border-brand-100 bg-white p-8 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-glow">
                <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-brand-50 transition-transform duration-500 group-hover:scale-150" />
                <div className="relative">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-600 text-2xl font-bold text-white">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-6 text-2xl font-bold text-ink">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-ink-soft">{p.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Programs() {
  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-0 grid-fade opacity-60" />
      <div className="relative max-w-shell container-px">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="Programlarımız"
              title={<>Her hedefe uygun <span className="text-gradient">hazırlık programı</span></>}
            />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-ink-soft">
              Anaokulundan üniversiteye; sınav odaklı, ölçme-değerlendirmeye dayalı ve teknolojiyle
              güçlendirilmiş programlar sunuyoruz.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {programs.map((p, i) => (
            <Reveal key={p.tag} delay={i * 0.08}>
              <div className="group flex h-full flex-col rounded-3xl border border-brand-100 bg-sand-50 p-8 transition-all duration-500 hover:border-brand-300 hover:bg-white hover:shadow-card">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-brand-600 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
                    {p.tag}
                  </span>
                  <span className="text-brand-300 transition-all duration-300 group-hover:translate-x-1 group-hover:text-brand-500">→</span>
                </div>
                <h3 className="mt-5 text-2xl font-bold text-ink">{p.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-ink-soft">{p.desc}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {p.points.map((pt) => (
                    <li key={pt} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-600">
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function FromPastToToday() {
  return (
    <section className="py-24 sm:py-28">
      <div className="max-w-shell container-px">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <div className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-400 to-brand-700 shadow-card">
                <img
                  src={IMG.classroom}
                  alt="Öğrenme ortamı"
                  width={640}
                  height={560}
                  loading="lazy"
                  className="h-[480px] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-4 hidden rounded-2xl bg-brand-600 p-6 text-white shadow-glow sm:block">
                <p className="text-4xl font-bold" suppressHydrationWarning>{new Date().getFullYear() - site.founded}</p>
                <p className="max-w-[7rem] text-sm text-brand-100/80">Yıllık köklü deneyim</p>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <SectionHeading
                eyebrow="Dünden Bugüne"
                title={<>Başarı, birlikte kurulan bir <span className="text-gradient">güven ilişkisi</span></>}
                desc="Mutlu veli, mutlu öğrenci ve deneyimli öğretmenlerden oluşan güçlü bir ekosistem kuruyoruz."
              />
            </Reveal>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {features.map((f, i) => (
                <Reveal key={f.title} delay={i * 0.1}>
                  <div className="h-full rounded-2xl border border-brand-100 bg-white p-6 transition-all duration-300 hover:border-brand-300 hover:shadow-card">
                    <div className="mb-4 h-1 w-10 rounded-full bg-brand-400" />
                    <h4 className="text-lg font-bold text-ink">{f.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{f.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function CountdownSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="mesh-brand">
        <div className="pointer-events-none absolute inset-0 grid-fade opacity-20" />
        <div className="relative max-w-shell container-px py-20 sm:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
            <Reveal>
              <SectionHeading
                light
                eyebrow="Hedefe Geri Sayım"
                title={<>Planladığınız başarıya <span className="text-brand-300">kalan zaman</span></>}
                desc="Sınav gününe kadar her saniye değerli. Doğru planlama ve düzenli takip ile hedefinize birlikte ulaşıyoruz."
              />
              <div className="mt-8">
                <Button to="/iletisim" variant="light">Hazırlığa Başlayın</Button>
              </div>
            </Reveal>
            <div className="grid gap-5">
              <Reveal delay={0.1}>
                <Countdown label="YKS 2027’ye Kalan Süre" date="2027-06-19T10:00:00" />
              </Reveal>
              <Reveal delay={0.2}>
                <Countdown label="LGS 2027’ye Kalan Süre" date="2027-06-13T09:30:00" />
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function InstitutionsPreview() {
  const preview = institutions.slice(0, 6)
  return (
    <section className="py-24 sm:py-28">
      <div className="max-w-shell container-px">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="Kurumlarımız"
              title={<>İstanbul’un dört bir yanında <span className="text-gradient">yanınızdayız</span></>}
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Link to="/kurumlarimiz" className="group inline-flex items-center gap-2 font-semibold text-brand-600">
              Tümünü Gör
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {preview.map((inst, i) => (
            <Reveal key={inst.name} delay={i * 0.07}>
              <Link
                to={`/kurumlarimiz/${inst.slug}`}
                className="group block h-full rounded-3xl border border-brand-100 bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:border-brand-300 hover:shadow-card"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-600">{inst.category}</span>
                  <span className="text-sm font-medium text-ink-soft">{inst.district}</span>
                </div>
                <h3 className="mt-5 text-lg font-bold leading-snug text-ink">{inst.name}</h3>
                <p className="mt-3 text-sm text-ink-soft">{inst.focus}</p>
                <div className="mt-5 h-px w-full bg-brand-100" />
                <div className="mt-4 flex items-center justify-between">
                  <p className="text-sm font-semibold text-brand-500">{inst.brand} markası</p>
                  <span className="text-brand-300 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-brand-600">→</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section className="overflow-hidden bg-white py-24 sm:py-28">
      <div className="max-w-shell container-px">
        <Reveal>
          <SectionHeading
            center
            eyebrow="Referanslar"
            title={<>Velilerimiz ve öğrencilerimiz <span className="text-gradient">ne diyor?</span></>}
          />
        </Reveal>
        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.author} delay={i * 0.12}>
              <figure className="flex h-full flex-col rounded-3xl border border-brand-100 bg-sand-50 p-8">
                <div className="mb-5 text-4xl font-serif leading-none text-brand-300">“</div>
                <blockquote className="flex-1 text-lg leading-relaxed text-ink">{t.quote}</blockquote>
                <figcaption className="mt-6 border-t border-brand-100 pt-5">
                  <p className="font-bold text-ink">{t.author}</p>
                  <p className="text-sm text-brand-500">{t.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function CTA() {
  return (
    <section className="relative py-24 sm:py-28">
      <div className="max-w-shell container-px">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] mesh-brand px-8 py-16 text-center sm:px-16 sm:py-20">
            <div className="pointer-events-none absolute inset-0 grid-fade opacity-25" />
            <motion.div
              className="pointer-events-none absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-brand-400/25 blur-3xl"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 7, repeat: Infinity }}
            />
            <div className="relative mx-auto max-w-2xl">
              <Eyebrow light>Geleceğe İlk Adım</Eyebrow>
              <h2 className="mt-5 text-3xl font-bold text-white sm:text-5xl">
                Çocuğunuzun potansiyelini birlikte keşfedelim
              </h2>
              <p className="mt-5 text-lg text-brand-100/80">
                Ücretsiz seviye belirleme ve tanışma görüşmesi için hemen randevu oluşturun.
                Size en uygun kurumumuzu birlikte belirleyelim.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <Button href={site.phoneHref} variant="light">{site.phone}</Button>
                <Button to="/iletisim" variant="ghost" className="border-white/30 text-white hover:bg-white/10">
                  İletişim Formu
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
