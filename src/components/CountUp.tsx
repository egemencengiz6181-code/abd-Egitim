import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

/**
 * "15+", "25.000+", "%94" gibi değerleri görünüme girince 0'dan hedefe sayar.
 * Sayısal olmayan ön/son ekleri (%, +) korur, binlik ayracı tr-TR'ye göre biçimlendirir.
 */
export function CountUp({ value, duration = 1500 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  const m = value.match(/^(\D*)([\d.]+)(\D*)$/)
  const prefix = m?.[1] ?? ''
  const suffix = m?.[3] ?? ''
  const target = m ? parseInt(m[2].replace(/\./g, ''), 10) : 0

  const [display, setDisplay] = useState(prefix + '0' + suffix)

  useEffect(() => {
    if (!inView || !m) {
      if (!m) setDisplay(value)
      return
    }
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      const cur = Math.round(target * eased)
      setDisplay(prefix + cur.toLocaleString('tr-TR') + suffix)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView])

  return <span ref={ref}>{display}</span>
}
