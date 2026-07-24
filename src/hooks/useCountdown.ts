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
  const [time, setTime] = useState(() => diff(target))

  useEffect(() => {
    const id = setInterval(() => setTime(diff(target)), 1000)
    return () => clearInterval(id)
  }, [target])

  return time
}
