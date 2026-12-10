import type { Metadata } from "next";
import { SeoStranica } from "@/components/SeoStranica";

export const metadata: Metadata = {
  title: "SEO optimization and Google Ads in Croatia: prices",
  description: "SEO optimization and Google Ads for businesses in Osijek and across Croatia. Fixes from €150, tracking €19 per month, ads management €100 per month.",
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://www.on-click.hr/en/seo",
    siteName: "On-Click",
    title: "SEO optimization and Google Ads in Croatia: prices",
    description: "SEO optimization and Google Ads for businesses in Osijek and across Croatia. Fixes from €150, tracking €19 per month, ads management €100 per month.",
    images: ["/images/puls-cover.jpg"],
  },
  alternates: {
    canonical: "https://www.on-click.hr/en/seo",
    languages: {
      hr: "https://www.on-click.hr/seo",
      en: "https://www.on-click.hr/en/seo",
    },
  },
};

export default function SeoPageEn() {
  return <SeoStranica locale="en" />;
}
