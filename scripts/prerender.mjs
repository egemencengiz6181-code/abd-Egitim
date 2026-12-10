/**
 * Build sonrası prerender: her rotayı sunucuda render edip gerçek içerik + sayfaya özel SEO etiketleriyle
 * dist/ altına statik HTML olarak yazar; sitemap.xml ve robots.txt üretir.
 *
 * Çıktı düzeni (vercel.json → cleanUrls):
 *   /                         → dist/index.html
 *   /kurumlarimiz             → dist/kurumlarimiz.html
 *   /kurumlarimiz/<slug>      → dist/kurumlarimiz/<slug>.html
 *   bilinmeyen yollar         → dist/404.html (Vercel gerçek 404 durum koduyla sunar)
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const serverEntry = path.join(root, 'dist-server', 'entry-server.js')

const ssr = await import(pathToFileURL(serverEntry).href)
const { getSeo, renderHead, ROUTES, SITE_URL, NOT_FOUND_SEO } = ssr

const render = ssr.render

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const manifest = JSON.parse(fs.readFileSync(path.join(dist, '.vite', 'manifest.json'), 'utf8'))

// Rota → sayfa modülü (modulepreload için)
function pageModule(route) {
  if (route === '/') return 'src/pages/Home.tsx'
  if (route.startsWith('/kurumlarimiz/')) return 'src/pages/KurumDetay.tsx'
  const map = {
    '/kurumsal': 'Kurumsal',
    '/hakkimizda': 'Hakkimizda',
    '/egitim-felsefemiz': 'EgitimFelsefemiz',
    '/bolgelerimiz': 'Bolgelerimiz',
    '/kurumlarimiz': 'Kurumlarimiz',
    '/iletisim': 'Iletisim',
  }
  return map[route] ? `src/pages/${map[route]}.tsx` : 'src/pages/NotFound.tsx'
}

const entryKey = Object.keys(manifest).find((k) => manifest[k].isEntry)
const entryFiles = new Set()
;(function walk(key) {
  const c = manifest[key]
  if (!c || entryFiles.has(c.file)) return
  entryFiles.add(c.file)
  ;(c.imports ?? []).forEach(walk)
})(entryKey)

function preloadLinks(route) {
  const files = new Set()
  ;(function walk(key) {
    const c = manifest[key]
    if (!c || files.has(c.file) || entryFiles.has(c.file)) return
    files.add(c.file)
    ;(c.imports ?? []).forEach(walk)
  })(pageModule(route))
  return [...files].map((f) => `<link rel="modulepreload" crossorigin href="/${f}" />`).join('\n    ')
}

function build(appHtml, seo, route, url) {
  const head = [renderHead(seo, url), preloadLinks(route)].filter(Boolean).join('\n    ')
  const out = template
    .replace(/<!--seo-start-->[\s\S]*?<!--seo-end-->/, head)
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
  if (out === template) throw new Error('Şablon işaretleri bulunamadı (index.html)')
  return out
}

function write(file, html) {
  const target = path.join(dist, file)
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(target, html)
}

for (const { path: route } of ROUTES) {
  const seo = getSeo(route)
  if (!seo.canonical) throw new Error(`Rota için SEO verisi yok: ${route}`)
  const appHtml = await render(route)
  if (!appHtml.includes('<h1')) throw new Error(`Rota <h1> içermiyor: ${route}`)
  if (/[\x00�]/.test(appHtml)) throw new Error(`Bozuk karakter içeriyor: ${route}`)
  const file = route === '/' ? 'index.html' : `${route.slice(1)}.html`
  write(file, build(appHtml, seo, route, seo.canonical))
  console.log(`  ✓ ${route}`)
}

// 404 sayfası
write('404.html', build(await render('/__404__'), NOT_FOUND_SEO, '/__404__', null))
console.log('  ✓ 404.html')

// sitemap.xml
const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map(
  ({ path: p, priority }) => `  <url>
    <loc>${p === '/' ? `${SITE_URL}/` : SITE_URL + p}</loc>
    <lastmod>${today}</lastmod>
    <priority>${priority.toFixed(1)}</priority>
  </url>`,
).join('\n')}
</urlset>
`
write('sitemap.xml', sitemap)

write(
  'robots.txt',
  `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`,
)
console.log(`  ✓ sitemap.xml (${ROUTES.length} URL), robots.txt`)

// Manifest yalnızca build içindir; yayına çıkmasın
fs.rmSync(path.join(dist, '.vite'), { recursive: true, force: true })
