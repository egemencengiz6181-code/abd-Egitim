const brands = [
  'Final Dershaneleri',
  'Nazmi Arıkan Fen Bilimleri',
  'Sevinç VİP',
  'Yıldız Schools TED',
  'YKS Hazırlık',
  'LGS Hazırlık',
]

export function BrandMarquee() {
  const row = [...brands, ...brands]
  return (
    <div className="marquee-mask overflow-hidden py-2">
      <div className="marquee-track flex w-max items-center gap-12 pr-12">
        {row.map((b, i) => (
          <div key={i} className="flex shrink-0 items-center gap-12">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600/45">
              {b}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-brand-300/60" />
          </div>
        ))}
      </div>
    </div>
  )
}
