import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "./Container";
import { SeoPaketi } from "./SeoPaketi";
import type { Locale } from "@/lib/i18n";

/** SEO i Google oglasi na naslovnoj (HR i EN). */
export function SeoHighlight({ locale = "hr" }: { locale?: Locale }) {
  const en = locale === "en";

  return (
    <section id="seo" className="scroll-mt-20 border-b border-line bg-muted py-20 sm:py-24">
      <Container>
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center border border-line bg-paper px-3 py-1 font-mono text-xs uppercase tracking-widest text-ink-light">
              {"// "}{en ? "SEO & Google Ads" : "SEO i Google oglasi"}
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {en ? "Be found on " : "Neka vas kupci nađu "}
              <span className="text-brand-green-dark">{en ? "Google." : "na Googleu."}</span>
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-light/70">
              {en
                ? "We check your website, fix what holds it back and run your ads. You follow the results in Puls."
                : "Pregledamo vaš web, popravimo što ga koči i vodimo oglase. Rezultate pratite u Pulsu."}
            </p>
          </div>
          <Link href={en ? "/en/seo" : "/seo"} className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-ink hover:text-brand-green-dark">
            {en ? "How it works" : "Kako to radi"}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="bg-paper"><SeoPaketi locale={locale} /></div>
      </Container>
    </section>
  );
}
