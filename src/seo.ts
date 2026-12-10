/**
 * Sayfa bazlı SEO verisi — hem build sırasındaki prerender (scripts/prerender.mjs)
 * hem de tarayıcıdaki rota geçişleri (components/Layout.tsx → Seo) bu dosyayı kullanır.
 */
import { institutions, site } from './data/site'
import { institutionDetails } from './data/institutionDetails'

export const SITE_URL = 'https://www.abdegitimkurumlari.com'
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`
const LOGO = `${SITE_URL}/abd-logo.png`

type JsonLd = Record<string, unknown>

export type Seo = {
  title: string
  description: string
  /** Mutlak canonical URL; 404 için null. */
  canonical: string | null
  robots: string
  ogType: 'website' | 'article'
  image: string
  jsonLd: JsonLd[]
}

type PageDef = {
  path: string
  label: string
  title: string
  description: string
  pageType?: string
  priority: number
}

const PAGES: PageDef[] = [
  {
    path: '/',
    label: 'Anasayfa',
    title: `${site.name} | ${site.slogan}`,
    description:
      "ABD Eğitim Kurumları: 2009'dan bu yana İstanbul'da özel okullar, Final, Nazmi Arıkan Fen Bilimleri ve Sevinç dershaneleriyle YKS ve LGS'de başarı.",
    priority: 1.0,
  },
  {
    path: '/kurumsal',
    label: 'Kurumsal',
    title: `Kurumsal | ${site.name}`,
    description:
      "ABD Eğitim Kurumları kurumsal yapısı, markaları ve İstanbul genelindeki okul ve dershane ağı. Ayrıcalık, Bilgi ve Değer ilkesiyle 2009'dan bu yana.",
    pageType: 'AboutPage',
    priority: 0.8,
  },
  {
    path: '/hakkimizda',
    label: 'Hakkımızda',
    title: `Hakkımızda | ${site.name}`,
    description:
      "2009'da kurulan ABD Eğitim Kurumları'nın hikâyesi, vizyonu ve misyonu. Deneyimli kadro ve yapay zeka destekli sistemle YKS ve LGS hazırlığı.",
    pageType: 'AboutPage',
    priority: 0.8,
  },
  {
    path: '/egitim-felsefemiz',
    label: 'Eğitim Felsefemiz',
    title: `Eğitim Felsefemiz | ${site.name}`,
    description:
      "Atatürk'ün aydınlanmacı düşüncesi, teknoloji, sanat ve sporla gelişim, merhamet ve saygı: ABD Eğitim Kurumları'nın eğitim felsefesi.",
    pageType: 'AboutPage',
    priority: 0.7,
  },
  {
    path: '/bolgelerimiz',
    label: 'Bölgelerimiz',
    title: `Bölgelerimiz | ${site.name}`,
    description:
      'Sarıyer, Bakırköy, Bahçelievler, Küçükçekmece, Büyükçekmece ve Esenler: İstanbul genelindeki ABD Eğitim Kurumları okul ve dershane şubeleri.',
    priority: 0.8,
  },
  {
    path: '/kurumlarimiz',
    label: 'Kurumlarımız',
    title: `Kurumlarımız | ${site.name}`,
    description: `Tarabya Yıldız Schools, Final, Nazmi Arıkan Fen Bilimleri ve Sevinç dershaneleri: ABD Eğitim Kurumları'na bağlı ${institutions.length} okul ve kurs.`,
    pageType: 'CollectionPage',
    priority: 0.9,
  },
  {
    path: '/iletisim',
    label: 'İletişim',
    title: `İletişim | ${site.name}`,
    description: `ABD Eğitim Kurumları ile iletişime geçin: ${site.phone}, WhatsApp ve e-posta. Ücretsiz ön görüşme ve kayıt bilgisi için bize ulaşın.`,
    pageType: 'ContactPage',
    priority: 0.8,
  },
]

const orgId = `${SITE_URL}/#organization`
const websiteId = `${SITE_URL}/#website`

const organization: JsonLd = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  '@id': orgId,
  name: site.name,
  alternateName: 'ABD Eğitim',
  url: `${SITE_URL}/`,
  logo: { '@type': 'ImageObject', url: LOGO },
  image: OG_IMAGE,
  slogan: site.slogan,
  foundingDate: String(site.founded),
  telephone: site.phone,
  email: site.email,
  address: { '@type': 'PostalAddress', addressLocality: 'İstanbul', addressCountry: 'TR' },
  areaServed: { '@type': 'City', name: 'İstanbul' },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: site.phone,
    email: site.email,
    contactType: 'customer service',
    availableLanguage: ['Turkish'],
  },
  subOrganization: institutions.map((i) => ({ '@id': `${SITE_URL}/kurumlarimiz/${i.slug}#org` })),
}

const website: JsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': websiteId,
  url: `${SITE_URL}/`,
  name: site.name,
  inLanguage: 'tr-TR',
  publisher: { '@id': orgId },
}

const abs = (path: string) => (path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`)

function breadcrumb(items: { name: string; path: string }[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: it.name,
      item: abs(it.path),
    })),
  }
}

function webPage(type: string, path: string, title: string, description: string): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${abs(path)}#webpage`,
    url: abs(path),
    name: title,
    description,
    inLanguage: 'tr-TR',
    isPartOf: { '@id': websiteId },
    about: { '@id': orgId },
  }
}

/** Arama sonucunda kesilmemesi için açıklamayı ~158 karakterde, kelime sınırında keser. */
function clamp(text: string, max = 158) {
  const clean = text.replace(/\s+/g, ' ').trim()
  if (clean.length <= max) return clean
  const cut = clean.slice(0, max - 1)
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`
}

function institutionSeo(slug: string): Seo | null {
  const meta = institutions.find((i) => i.slug === slug)
  const detail = institutionDetails[slug]
  if (!meta || !detail) return null

  const path = `/kurumlarimiz/${slug}`
  const title = `${meta.name} | ${site.name}`
  const description = clamp(
    `${detail.name} – ${meta.district}, İstanbul. ${meta.focus.replace(/ · /g, ', ')} eğitimi. Adres: ${detail.address}. Tel: ${detail.phone}. ${site.name} kurumudur.`,
  )

  const org: JsonLd = {
    '@context': 'https://schema.org',
    '@type': meta.category === 'Özel Okul' ? 'School' : 'EducationalOrganization',
    '@id': `${abs(path)}#org`,
    name: detail.name,
    url: abs(path),
    description: clamp(detail.paragraphs[0] ?? description, 300),
    telephone: detail.phone,
    image: OG_IMAGE,
    logo: LOGO,
    address: {
      '@type': 'PostalAddress',
      streetAddress: detail.address,
      addressLocality: meta.district,
      addressRegion: 'İstanbul',
      addressCountry: 'TR',
    },
    ...(detail.maps ? { hasMap: detail.maps } : {}),
    ...(detail.instagram ? { sameAs: [detail.instagram] } : {}),
    parentOrganization: { '@id': orgId },
  }

  return {
    title,
    description,
    canonical: abs(path),
    robots: 'index, follow, max-image-preview:large',
    ogType: 'website',
    image: OG_IMAGE,
    jsonLd: [
      webPage('WebPage', path, title, description),
      org,
      breadcrumb([
        { name: 'Anasayfa', path: '/' },
        { name: 'Kurumlarımız', path: '/kurumlarimiz' },
        { name: meta.name, path },
      ]),
    ],
  }
}

export const NOT_FOUND_SEO: Seo = {
  title: `Sayfa Bulunamadı | ${site.name}`,
  description: 'Aradığınız sayfa taşınmış veya kaldırılmış olabilir.',
  canonical: null,
  robots: 'noindex, follow',
  ogType: 'website',
  image: OG_IMAGE,
  jsonLd: [],
}

export function getSeo(pathname: string): Seo {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname

  const slug = path.match(/^\/kurumlarimiz\/([^/]+)$/)?.[1]
  if (slug) return institutionSeo(slug) ?? NOT_FOUND_SEO

  const page = PAGES.find((p) => p.path === path)
  if (!page) return NOT_FOUND_SEO

  const jsonLd: JsonLd[] =
    path === '/'
      ? [organization, website, webPage('WebPage', '/', page.title, page.description)]
      : [
          webPage(page.pageType ?? 'WebPage', path, page.title, page.description),
          breadcrumb([
            { name: 'Anasayfa', path: '/' },
            { name: page.label, path },
          ]),
        ]

  if (path === '/kurumlarimiz') {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: institutions.map((i, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: i.name,
        url: abs(`/kurumlarimiz/${i.slug}`),
      })),
    })
  }

  return {
    title: page.title,
    description: page.description,
    canonical: abs(path),
    robots: 'index, follow, max-image-preview:large',
    ogType: 'website',
    image: OG_IMAGE,
    jsonLd,
  }
}

/** Prerender ve sitemap için tüm indekslenebilir rotalar. */
export const ROUTES: { path: string; priority: number }[] = [
  ...PAGES.map((p) => ({ path: p.path, priority: p.priority })),
  ...institutions
    .filter((i) => institutionDetails[i.slug])
    .map((i) => ({ path: `/kurumlarimiz/${i.slug}`, priority: 0.7 })),
]

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** <head> içine basılacak etiketler (prerender). Client tarafı aynı alanları Seo bileşeniyle günceller. */
export function renderHead(seo: Seo, url: string | null): string {
  const tags = [
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}" />`,
    `<meta name="robots" content="${seo.robots}" />`,
    seo.canonical ? `<link rel="canonical" href="${seo.canonical}" />` : '',
    `<meta property="og:site_name" content="${esc(site.name)}" />`,
    `<meta property="og:locale" content="tr_TR" />`,
    `<meta property="og:type" content="${seo.ogType}" />`,
    `<meta property="og:title" content="${esc(seo.title)}" />`,
    `<meta property="og:description" content="${esc(seo.description)}" />`,
    url ? `<meta property="og:url" content="${url}" />` : '',
    `<meta property="og:image" content="${seo.image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(site.name)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(seo.title)}" />`,
    `<meta name="twitter:description" content="${esc(seo.description)}" />`,
    `<meta name="twitter:image" content="${seo.image}" />`,
    seo.jsonLd.length
      ? `<script type="application/ld+json" id="ld-json">${JSON.stringify(seo.jsonLd).replace(/</g, '\\u003c')}</script>`
      : '',
  ]
  return tags.filter(Boolean).join('\n    ')
}
