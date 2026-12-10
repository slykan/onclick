import type { Locale } from "@/lib/i18n";

const copy = {
  hr: {
    naslov: "Primjer SEO izvještaja",
    od: "od 100",
    ocjena: "ocjena weba",
    redovi: [["Tehnički temelj", 89], ["Naslovi i opisi", 93], ["Sadržaj", 78], ["Slike", 64], ["Brzina", 100]] as [string, number][],
    graf: "Klikovi s Googlea po tjednu",
  },
  en: {
    naslov: "Sample SEO report",
    od: "out of 100",
    ocjena: "website score",
    redovi: [["Technical base", 89], ["Titles and descriptions", 93], ["Content", 78], ["Images", 64], ["Speed", 100]] as [string, number][],
    graf: "Clicks from Google per week",
  },
};

const TJEDNI = [12, 14, 13, 18, 17, 22, 26, 25, 31, 34];

/** Ilustracija izvještaja iz Pulsa (izmišljeni brojevi, označeno kao primjer). */
export function SeoIzvjestaj({ locale = "hr" }: { locale?: Locale }) {
  const t = copy[locale];
  const opseg = 2 * Math.PI * 42;

  return (
    <div className="border border-white/10 bg-[#0a0f0b] p-6 text-white shadow-2xl shadow-black/20 sm:p-8">
      <p className="font-mono text-xs uppercase tracking-widest text-brand-green">{t.naslov}</p>
      <div className="mt-6 grid grid-cols-1 items-center gap-8 sm:grid-cols-[140px_1fr]">
        <div className="relative mx-auto h-[140px] w-[140px]">
          <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden="true">
            <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="8" />
            <circle cx="50" cy="50" r="42" fill="none" stroke="#7cb63f" strokeWidth="8" strokeLinecap="round" strokeDasharray={`${opseg * 0.86} ${opseg}`} />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-semibold leading-none">86</span>
            <span className="mt-1 text-[11px] text-white/60">{t.od}</span>
          </div>
        </div>
        <ul className="space-y-3">
          {t.redovi.map(([naziv, v]) => (
            <li key={naziv} className="grid grid-cols-[1fr_auto] gap-x-3 text-sm">
              <span className="text-white/75">{naziv}</span>
              <span className="font-semibold">{v}</span>
              <span className="col-span-2 mt-1 h-1.5 bg-white/10">
                <span className="block h-full" style={{ width: `${v}%`, background: v >= 75 ? "#7cb63f" : "#e0a526" }} />
              </span>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-8 text-xs text-white/60">{t.graf}</p>
      <div className="mt-3 flex h-20 items-end gap-1.5" aria-hidden="true">
        {TJEDNI.map((v, i) => (
          <span key={i} className="flex-1 rounded-t bg-[#3b82e6]" style={{ height: `${(v / 34) * 100}%` }} />
        ))}
      </div>
    </div>
  );
}
