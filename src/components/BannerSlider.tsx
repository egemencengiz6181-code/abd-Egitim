import { useCallback, useEffect, useRef, useState } from 'react'
import { animate, motion, useMotionValue, useReducedMotion } from 'framer-motion'
import type { PanInfo } from 'framer-motion'

type Slide = {
  id: string
  src: string
  srcSm: string
  alt: string
}

/** Banner görselleri /public/banner içinde; oranları eşitlenmiş WebP olarak servis edilir. */
const SLIDES: Slide[] = [
  {
    id: 'final',
    src: '/banner/final.webp',
    srcSm: '/banner/final-sm.webp',
    alt: 'Final’de başarı geleneği devam ediyor — YKS 2026 ilk 100’de 44 derece, LGS 2026’da 26 Türkiye birinciliği',
  },
  {
    id: 'fen-bilimleri',
    src: '/banner/fen-bilimleri.webp',
    srcSm: '/banner/fen-bilimleri-sm.webp',
    alt: 'Nazmi Arıkan Fen Bilimleri — 2026 sınav sonuçlarında LGS’de 6 Türkiye 1.si, YKS’de 4 ilk 100 derecesi ve 16 Türkiye derecesi',
  },
  {
    id: 'sevinc',
    src: '/banner/sevinc.webp',
    srcSm: '/banner/sevinc-sm.webp',
    alt: '2026 LGS’de Sevinç’le kazandılar — %1’lik dilimde 62, %2’lik dilimde 96, %3’lük dilimde 127 öğrenci',
  },
]

const SPRING = { type: 'spring', stiffness: 300, damping: 38, mass: 0.9 } as const

export function BannerSlider() {
  const count = SLIDES.length
  const [index, setIndex] = useState(0)
  const [width, setWidth] = useState(0)
  const [dragging, setDragging] = useState(false)
  const viewportRef = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const reduce = useReducedMotion()

  // Slayt konumu piksel bazlı hesaplanır; sürükleme sınırları için genişlik gerekli
  useEffect(() => {
    const el = viewportRef.current
    if (!el) return
    setWidth(el.clientWidth)
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Aktif slayta yumuşak geçiş (ok / nokta / otomatik geçiş)
  useEffect(() => {
    const controls = animate(x, -index * width, reduce ? { duration: 0 } : SPRING)
    return () => controls.stop()
  }, [index, width, reduce, x])

  const go = useCallback((next: number) => setIndex(((next % count) + count) % count), [count])

  const onDragEnd = (_: unknown, info: PanInfo) => {
    setDragging(false)
    const threshold = Math.min(110, width * 0.18)
    const { offset, velocity } = info
    let next = index
    if (offset.x < -threshold || velocity.x < -450) next = index + 1
    else if (offset.x > threshold || velocity.x > 450) next = index - 1
    next = Math.min(Math.max(next, 0), count - 1)
    // index değişmese de (yarım sürükleyip bırakma) yerine oturt
    animate(x, -next * width, SPRING)
    setIndex(next)
  }

  return (
    <div
      className="banner-slider group relative"
      role="region"
      aria-roledescription="carousel"
      aria-label="Öne çıkan sınav başarılarımız"
    >
      <div
        ref={viewportRef}
        className="overflow-hidden rounded-2xl border border-brand-100/70 bg-white shadow-card sm:rounded-3xl"
      >
        <motion.div
          className="flex cursor-grab active:cursor-grabbing"
          style={{ x }}
          drag="x"
          dragConstraints={{ left: -(count - 1) * width, right: 0 }}
          dragElastic={0.12}
          dragMomentum={false}
          onDragStart={() => setDragging(true)}
          onDragEnd={onDragEnd}
        >
          {SLIDES.map((s, i) => (
            <div
              key={s.id}
              className="w-full shrink-0"
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} / ${count}`}
              aria-hidden={i !== index}
            >
              <img
                src={s.src}
                srcSet={`${s.srcSm} 960w, ${s.src} 1920w`}
                sizes="(max-width: 1279px) 100vw, 1150px"
                alt={s.alt}
                width={1920}
                height={828}
                draggable={false}
                loading={i === 0 ? 'eager' : 'lazy'}
                {...{ fetchpriority: i === 0 ? 'high' : 'low' }}
                className="pointer-events-none block aspect-[1920/828] w-full select-none object-cover"
              />
            </div>
          ))}
        </motion.div>
      </div>

      <SliderArrow side="left" onClick={() => go(index - 1)} />
      <SliderArrow side="right" onClick={() => go(index + 1)} />

      <div className="mt-4 flex items-center justify-center gap-2.5">
        {SLIDES.map((s, i) => {
          const active = i === index
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => go(i)}
              aria-label={`${i + 1}. banner`}
              aria-current={active}
              className={`h-2 overflow-hidden rounded-full transition-all duration-500 ${
                active ? 'w-10 bg-brand-100' : 'w-2 bg-brand-200 hover:bg-brand-300'
              }`}
            >
              {active &&
                (reduce ? (
                  <span className="block h-full w-full rounded-full bg-brand-600" />
                ) : (
                  <span
                    key={index}
                    data-paused={dragging || undefined}
                    onAnimationEnd={() => go(index + 1)}
                    className="banner-progress block h-full w-full rounded-full bg-brand-600"
                  />
                ))}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function SliderArrow({ side, onClick }: { side: 'left' | 'right'; onClick: () => void }) {
  const left = side === 'left'
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={left ? 'Önceki banner' : 'Sonraki banner'}
      className={`absolute top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/70 bg-white/85 text-brand-700 shadow-card backdrop-blur transition-all duration-300 hover:bg-white hover:text-brand-600 sm:grid ${
        left ? 'left-3 lg:-left-5' : 'right-3 lg:-right-5'
      }`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-[2.4]" aria-hidden>
        <path d={left ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  )
}
