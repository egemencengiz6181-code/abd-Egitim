import { useState, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/ui'
import { faqs, institutions, site } from '../data/site'

export default function Iletisim() {
  return (
    <>
      <PageHero
        crumb="İletişim"
        eyebrow="İletişim"
        title={<>Geleceğe ilk adımı <span className="text-brand-300">birlikte atalım</span></>}
        desc="Ücretsiz seviye belirleme ve tanışma görüşmesi için formu doldurun; en kısa sürede size dönelim."
      />

      <section className="py-20 sm:py-24">
        <div className="max-w-shell container-px grid gap-12 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <Reveal>
              <SectionHeading
                eyebrow="Bize Ulaşın"
                title={<>Sorularınız için <span className="text-gradient">buradayız</span></>}
                desc="Telefon, WhatsApp veya e-posta ile bize dilediğiniz zaman ulaşabilirsiniz."
              />
            </Reveal>

            <div className="mt-8 space-y-4">
              {[
                { label: 'Telefon', value: site.phone, href: site.phoneHref, icon: 'phone' },
                { label: 'WhatsApp', value: 'Hızlı mesaj gönderin', href: site.whatsapp, icon: 'chat' },
                { label: 'E-posta', value: site.email, href: `mailto:${site.email}`, icon: 'mail' },
                { label: 'Kurumlarımız', value: `${site.address} · Size en yakın şubeyi bulun`, href: '/bolgelerimiz', icon: 'pin' },
              ].map((c, i) => (
                <Reveal key={c.label} delay={i * 0.08}>
                  <ContactCard href={c.href}>
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                      <ContactIcon name={c.icon} />
                    </span>
                    <span>
                      <span className="block text-xs font-bold uppercase tracking-widest text-brand-400">{c.label}</span>
                      <span className="block font-semibold text-ink">{c.value}</span>
                    </span>
                  </ContactCard>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.15}>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="max-w-shell container-px">
          <Reveal>
            <SectionHeading center eyebrow="S.S.S." title={<>Sıkça sorulan <span className="text-gradient">sorular</span></>} />
          </Reveal>
          <div className="mx-auto mt-12 max-w-3xl space-y-4">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.06}>
                <details className="group rounded-2xl border border-brand-100 bg-sand-50 p-6 open:bg-white open:shadow-card">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                    <span className="text-lg font-semibold text-ink">{f.q}</span>
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-600 text-white transition-transform duration-300 group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-ink-soft">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

const programOptions = ['YKS Hazırlık', 'LGS Hazırlık', 'Özel Okul (K12)', 'Diğer']

function ContactForm() {
  const [sent, setSent] = useState(false)
  const [params] = useSearchParams()
  const initialProgram = programOptions.find((o) => o === params.get('program')) ?? programOptions[0]

  return (
    <div className="rounded-[2rem] border border-brand-100 bg-white p-8 shadow-card sm:p-10">
      {sent ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="grid min-h-[380px] place-items-center text-center"
        >
          <div>
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand-50 text-3xl text-brand-600">✓</div>
            <h3 className="mt-5 text-2xl font-bold text-ink">Talebiniz alındı</h3>
            <p className="mt-2 text-ink-soft">
              WhatsApp penceresinde mesajı göndermeyi unutmayın; en kısa sürede sizinle iletişime geçeceğiz.
            </p>
            <button onClick={() => setSent(false)} className="mt-6 font-semibold text-brand-600">
              Yeni form gönder
            </button>
          </div>
        </motion.div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault()
            // Sunucu tarafı olmadığından talep, doldurulmuş bir WhatsApp mesajı olarak iletilir
            const f = new FormData(e.currentTarget)
            const lines = [
              'Merhaba, ön kayıt / bilgi talebim var.',
              `Ad Soyad: ${f.get('name')}`,
              `Telefon: ${f.get('phone')}`,
              f.get('email') && `E-posta: ${f.get('email')}`,
              `Program: ${f.get('program')}`,
              f.get('institution') && `Kurum: ${f.get('institution')}`,
              f.get('message') && `Mesaj: ${f.get('message')}`,
            ].filter(Boolean)
            window.open(`${site.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener')
            setSent(true)
          }}
          className="space-y-5"
        >
          <h3 className="text-2xl font-bold text-ink">Ön kayıt & bilgi formu</h3>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Ad Soyad" name="name" placeholder="Adınız Soyadınız" required />
            <Field label="Telefon" name="phone" type="tel" placeholder="05xx xxx xx xx" required />
          </div>
          <Field label="E-posta" name="email" type="email" placeholder="ornek@eposta.com" />
          <div>
            <label htmlFor="program" className="mb-2 block text-sm font-semibold text-ink">İlgilendiğiniz Program</label>
            <select
              id="program"
              name="program"
              defaultValue={initialProgram}
              className="w-full rounded-xl border border-brand-100 bg-sand-50 px-4 py-3 text-ink outline-none transition-colors focus:border-brand-400 focus:bg-white"
            >
              {programOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="institution" className="mb-2 block text-sm font-semibold text-ink">Tercih Ettiğiniz Kurum</label>
            <select
              id="institution"
              name="institution"
              defaultValue=""
              className="w-full rounded-xl border border-brand-100 bg-sand-50 px-4 py-3 text-ink outline-none transition-colors focus:border-brand-400 focus:bg-white"
            >
              <option value="">Fark etmez / Önerin</option>
              {institutions.map((i) => (
                <option key={i.slug} value={i.name}>{i.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="message" className="mb-2 block text-sm font-semibold text-ink">Mesajınız</label>
            <textarea
              id="message"
              name="message"
              rows={4}
              placeholder="Bize kısaca ihtiyacınızdan bahsedin..."
              className="w-full resize-none rounded-xl border border-brand-100 bg-sand-50 px-4 py-3 text-ink outline-none transition-colors focus:border-brand-400 focus:bg-white"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-full bg-brand-600 px-6 py-3.5 font-semibold text-white transition-all duration-300 hover:bg-brand-500 hover:-translate-y-0.5"
          >
            WhatsApp ile Gönder
          </button>
          <p className="text-center text-xs text-ink-soft">
            Formu göndererek size ulaşmamız için iletişim bilgilerinizi paylaşmayı kabul edersiniz.
          </p>
        </form>
      )}
    </div>
  )
}

function Field({
  label,
  name,
  type = 'text',
  placeholder,
  required,
}: {
  label: string
  name: string
  type?: string
  placeholder?: string
  required?: boolean
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-semibold text-ink">
        {label} {required && <span className="text-brand-400">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-xl border border-brand-100 bg-sand-50 px-4 py-3 text-ink outline-none transition-colors placeholder:text-ink-soft/50 focus:border-brand-400 focus:bg-white"
      />
    </div>
  )
}

function ContactCard({ href, children }: { href: string; children: ReactNode }) {
  const cls =
    'group flex items-center gap-4 rounded-2xl border border-brand-100 bg-white p-5 transition-all duration-300 hover:border-brand-300 hover:shadow-card'
  if (href.startsWith('/')) return <Link to={href} className={cls}>{children}</Link>
  const external = href.startsWith('http')
  return (
    <a href={href} className={cls} {...(external && { target: '_blank', rel: 'noopener noreferrer' })}>
      {children}
    </a>
  )
}

function ContactIcon({ name }: { name: string }) {
  const p = 'h-5 w-5 fill-none stroke-current stroke-2'
  if (name === 'phone')
    return <svg viewBox="0 0 24 24" className={p}><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012 4.2 2 2 0 014 2h3a2 2 0 012 1.7c.1.9.3 1.8.6 2.6a2 2 0 01-.5 2.1L8 9.6a16 16 0 006 6l1.2-1.2a2 2 0 012.1-.4c.8.3 1.7.5 2.6.6a2 2 0 011.7 2z" strokeLinejoin="round"/></svg>
  if (name === 'chat')
    return <svg viewBox="0 0 24 24" className={p}><path d="M21 11.5a8.4 8.4 0 01-9 8.5 9 9 0 01-4-.9L3 21l1.9-5a8.4 8.4 0 01-.9-4 8.4 8.4 0 018.5-8.5 8.4 8.4 0 018.5 8z" strokeLinejoin="round"/></svg>
  if (name === 'mail')
    return <svg viewBox="0 0 24 24" className={p}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>
  return <svg viewBox="0 0 24 24" className={p}><path d="M12 21s-7-6.5-7-11a7 7 0 0114 0c0 4.5-7 11-7 11z" strokeLinejoin="round"/><circle cx="12" cy="10" r="2.5"/></svg>
}
