import Link from "next/link";
import { Check } from "lucide-react";
import { seoPaketi } from "@/lib/seo-paketi";
import { i18n, type Locale } from "@/lib/i18n";

/** Četiri paketa u bojama: zeleno popravak, plavo praćenje i održavanje (vezani), narančasto oglasi. */
export function SeoPaketi({ locale = "hr" }: { locale?: Locale }) {
  const en = locale === "en";
  const kontakt = en ? "/en/kontakt" : "/kontakt";

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {seoPaketi[locale].map((p) => (
        <div
          key={p.kod}
          className="flex flex-col border border-t-4 p-6"
          style={{ borderColor: `${p.boja}66`, borderTopColor: p.boja, background: `${p.boja}0f` }}
        >
          <h3 className="text-base font-semibold" style={{ color: p.boja }}>{p.naziv}</h3>
          <p className="mt-2 flex flex-wrap items-baseline gap-x-1.5">
            <span className="text-3xl font-semibold tracking-tight text-ink">{p.cijena}</span>
            <span className="text-sm text-ink-light/70">{p.jedinica}</span>
          </p>
          <p className="mt-1 text-xs text-ink-light/70">{i18n[locale].basePrice}: {p.cijena}</p>
          <ul className="mt-5 space-y-2">
            {p.stavke.map((s) => (
              <li key={s} className="flex items-start gap-2 text-sm text-ink-light">
                <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: p.boja }} />
                {s}
              </li>
            ))}
          </ul>
          {p.napomena && <p className="mt-4 text-xs leading-relaxed text-ink-light/70">{p.napomena}</p>}
          <div className="mt-auto pt-6">
            <Link
              href={`${kontakt}?tema=${encodeURIComponent(p.naziv)}`}
              className="inline-flex w-full items-center justify-center px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-85"
              style={{ background: p.boja }}
            >
              {en ? "Request" : "Zatraži"}
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
