import { Link } from 'react-router-dom'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/ui'
import { features, pillars, site } from '../data/site'
import { IMG } from '../data/images'

const cards = [
  { to: '/hakkimizda', title: 'Hakkımızda', desc: '2009’dan bu yana eğitime yön veren köklü hikâyemiz ve kurumsal kimliğimiz.', img: IMG.graduation },
  { to: '/egitim-felsefemiz', title: 'Eğitim Felsefemiz', desc: 'Ayrıcalık, Bilgi ve Değer ekseninde şekillenen çağdaş eğitim anlayışımız.', img: IMG.reading },
  { to: '/bolgelerimiz', title: 'Bölgelerimiz', desc: 'İstanbul genelinde hizmet verdiğimiz bölgeler ve yaygın şube ağımız.', img: IMG.campus },
  { to: '/kurumlarimiz', title: 'Kurumlarımız', desc: 'Özel okullarımız, premium ve butik kurslarımızla marka ailemiz.', img: IMG.library },
]

export default function Kurumsal() {
  return (
    <>
      <PageHero
        crumb="Kurumsal"
        eyebrow="Kurumsal"
        title={<>Güçlü bir çatı, <span className="text-brand-300">tek bir vizyon</span></>}
        desc="Final, Nazmi Arıkan Fen Bilimleri ve Sevinç markalarını; özel okullarımızla birlikte tek bir kalite standardında buluşturuyoruz."
      />

      <section className="py-20 sm:py-24">
        <div className="max-w-shell container-px">
          <Reveal>
            <SectionHeading
              center
              eyebrow="Keşfedin"
              title={<>Kurumsal <span className="text-gradient">dünyamız</span></>}
              desc="Kurumumuzu daha yakından tanımak için ilgili bölümlere göz atın."
            />
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {cards.map((c, i) => (
              <Reveal key={c.to} delay={i * 0.1}>
                <Link
                  to={c.to}
                  className="group relative block overflow-hidden rounded-3xl bg-gradient-to-br from-brand-500 to-brand-800 shadow-card"
                >
                  <img src={c.img} alt={c.title} width={620} height={360} loading="lazy" className="h-72 w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-950/85 via-brand-950/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-7">
                    <h3 className="flex items-center gap-2 text-2xl font-bold text-white">
                      {c.title}
                      <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </h3>
                    <p className="mt-2 max-w-md text-sm text-brand-100/80">{c.desc}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="max-w-shell container-px">
          <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-center">
            <Reveal>
              <SectionHeading
                eyebrow="Neden ABD?"
                title={<>Bir eğitim değil, bir <span className="text-gradient">gelecek yatırımı</span></>}
                desc={`${site.name} olarak öğrenciyi merkeze alan, veliyle şeffaf iletişim kuran ve teknolojiyi eğitime entegre eden bir yaklaşım benimsiyoruz.`}
              />
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-2">
              {features.map((f, i) => (
                <Reveal key={f.title} delay={i * 0.08}>
                  <div className="h-full rounded-2xl border border-brand-100 bg-sand-50 p-6">
                    <div className="mb-3 h-1 w-10 rounded-full bg-brand-400" />
                    <h4 className="font-bold text-ink">{f.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{f.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal key={p.key} delay={i * 0.1}>
                <div className="rounded-3xl bg-brand-600 p-8 text-white">
                  <span className="text-sm font-bold uppercase tracking-widest text-brand-300">0{i + 1}</span>
                  <h3 className="mt-2 text-2xl font-bold">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-brand-100/80">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
