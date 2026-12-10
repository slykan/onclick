import type { Metadata } from "next";
import { SeoStranica } from "@/components/SeoStranica";

export const metadata: Metadata = {
  title: "SEO optimizacija i Google oglašavanje: cijene",
  description: "SEO optimizacija web stranica i Google oglašavanje za tvrtke u Osijeku i cijeloj Hrvatskoj. Popravak od 150 €, praćenje 19 € mjesečno, oglasi 100 € mjesečno.",
  openGraph: {
    type: "website",
    locale: "hr_HR",
    url: "https://www.on-click.hr/seo",
    siteName: "On-Click",
    title: "SEO optimizacija i Google oglašavanje: cijene",
    description: "SEO optimizacija web stranica i Google oglašavanje za tvrtke u Osijeku i cijeloj Hrvatskoj. Popravak od 150 €, praćenje 19 € mjesečno, oglasi 100 € mjesečno.",
    images: ["/images/puls-cover.jpg"],
  },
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
