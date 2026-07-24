import { useCountdown } from '../hooks/useCountdown'

function Cell({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="grid min-w-[3.6rem] place-items-center rounded-xl bg-white/10 px-3 py-2.5 text-2xl font-bold tabular-nums text-white ring-1 ring-white/15 sm:min-w-[4.2rem] sm:text-3xl">
        {String(value).padStart(2, '0')}
      </div>
      <span className="mt-2 text-[0.68rem] font-semibold uppercase tracking-widest text-brand-200/80">{label}</span>
    </div>
  )
}

export function Countdown({ label, date }: { label: string; date: string }) {
  const t = useCountdown(date)
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
      <div className="mb-4 flex items-center gap-2">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-400/20 text-sm font-bold text-brand-300">◷</span>
        <p className="text-sm font-semibold uppercase tracking-widest text-white">{label}</p>
      </div>
      <div className="flex items-start gap-2.5 sm:gap-3">
        <Cell value={t.days} label="Gün" />
        <span className="pt-2 text-2xl font-bold text-brand-400">:</span>
        <Cell value={t.hours} label="Saat" />
        <span className="pt-2 text-2xl font-bold text-brand-400">:</span>
        <Cell value={t.minutes} label="Dakika" />
        <span className="pt-2 text-2xl font-bold text-brand-400">:</span>
        <Cell value={t.seconds} label="Saniye" />
      </div>
    </div>
  )
}
