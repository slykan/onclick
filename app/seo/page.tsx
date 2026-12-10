import type { Metadata } from "next";
import { SeoStranica } from "@/components/SeoStranica";

export const metadata: Metadata = {
  title: "SEO i Google oglasi: paketi i cijene",
  description: "SEO optimizacija i vođenje Google oglasa: popravak grešaka 150 €, praćenje 19 € mjesečno, održavanje od 150 €, oglasi 100 € mjesečno.",
  alternates: {
    canonical: "https://www.on-click.hr/seo",
    languages: {
      hr: "https://www.on-click.hr/seo",
      en: "https://www.on-click.hr/en/seo",
    },
  },
};

export default function SeoPage() {
  return <SeoStranica locale="hr" />;
}
