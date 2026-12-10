import { useEffect, useState } from 'react'

function diff(target: number) {
  const total = Math.max(0, target - Date.now())
  return {
    days: Math.floor(total / 86400000),
    hours: Math.floor((total / 3600000) % 24),
    minutes: Math.floor((total / 60000) % 60),
    seconds: Math.floor((total / 1000) % 60),
  }
}

/** Verilen tarihe kalan süreyi canlı olarak sayar. */
export function useCountdown(dateISO: string) {
  const target = new Date(dateISO).getTime()
  // İlk render sabit (0) — prerender edilen HTML ile hydrate sırasındaki değer aynı olsun diye;
  // gerçek süre mount sonrası hemen hesaplanır.
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    setTime(diff(target))
    const id = setInterval(() => setTime(diff(target)), 1000)
    return () => clearInterval(id)
  }, [target])

  return time
}
