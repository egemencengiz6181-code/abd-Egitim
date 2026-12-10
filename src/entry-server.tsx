/**
 * Build-time prerender girişi. scripts/prerender.mjs her rota için render() çağırır ve
 * çıkan HTML'i dist/ altına statik dosya olarak yazar. Tarayıcıda main.tsx bu HTML'i hydrate eder.
 */
import { StrictMode } from 'react'
import { renderToPipeableStream, renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import App from './App'

export { getSeo, renderHead, ROUTES, SITE_URL, NOT_FOUND_SEO } from './seo'

const tree = (url: string) => (
  <StrictMode>
    <StaticRouter location={url}>
      <App />
    </StaticRouter>
  </StrictMode>
)

/**
 * İki geçiş:
 *  1) renderToPipeableStream yalnızca lazy sayfa chunk'larının yüklenmesini bekler (çıktısı kullanılmaz;
 *     React 18'in Node stream yazıcısı tampon sınırındaki çok baytlı karakterlerin önüne NUL ekleyebiliyor).
 *  2) Lazy modüller artık çözülmüş olduğundan renderToString tam içeriği senkron ve temiz üretir.
 */
export function render(url: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const stream = renderToPipeableStream(tree(url), {
      onAllReady() {
        stream.abort()
        try {
          resolve(renderToString(tree(url)))
        } catch (err) {
          reject(err)
        }
      },
      onShellError: reject,
      onError: reject,
    })
  })
}
