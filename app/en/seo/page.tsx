import type { Metadata } from "next";
import { SeoStranica } from "@/components/SeoStranica";

export const metadata: Metadata = {
  title: "SEO and Google Ads: packages and prices",
  description: "SEO and Google Ads management: error fixing €150, tracking €19 per month, maintenance from €150, ads €100 per month.",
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
