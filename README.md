# ABD Eğitim Kurumları — Kurumsal Web Sitesi

Modern, kurumsal ve animasyonlu tek sayfa uygulaması (SPA). Premium tasarım, tam mobil uyum ve hızlı yükleme için optimize edilmiştir.

## Teknolojiler
- **React 18 + TypeScript**
- **Vite 5** (hızlı build & kod bölme)
- **Tailwind CSS v4** (kurumsal renk paleti logodan türetildi: `#206060` / `#28A090`)
- **Framer Motion** (yumuşak giriş & scroll animasyonları)
- **React Router** (sayfalar `lazy` ile bölünmüştür)

## Sayfalar
- Anasayfa · Kurumsal · Hakkımızda · Eğitim Felsefemiz · Bölgelerimiz · Kurumlarımız · İletişim · 404

## Komutlar
```bash
npm install      # bağımlılıkları kur
npm run dev      # geliştirme sunucusu (http://localhost:5173)
npm run build    # production derlemesi (dist/)
npm run preview  # derlemeyi önizle
```

## İçerik & Görseller
- Kurumsal metinler `src/data/site.ts` içindedir; kolayca güncellenebilir.
- Stock görseller `src/data/images.ts` (Unsplash, optimize parametrelerle) üzerinden yönetilir.
- Site logosu: `public/abd-logo.png`.

## Optimizasyon Notları
- Rota bazlı kod bölme (her sayfa ayrı chunk).
- `framer-motion` ve `react-router` ayrı vendor chunk'larında.
- Görsellerde `loading="lazy"`, hero'da `fetchPriority="high"`.
- Görsel kutularında marka renginde placeholder (zarif yükleme).
- `prefers-reduced-motion` desteği (erişilebilirlik).
