import type { Locale } from "./i18n";

/** SEO i oglasi: isti paketi i cijene kao u Pulsu (app/Support/Seo/Ponuda.php). */
export type SeoPaket = {
  kod: string;
  naziv: string;
  cijena: string;
  /** cijena bez "od" i "€", za cjenik usluga */
  iznos: string;
  jedinica: string;
  boja: string;
  stavke: string[];
  napomena?: string;
};

const ZELENA = "#5f9430";
const PLAVA = "#2f6fd6";
const NARANCASTA = "#c2570c";

export const seoPaketi: Record<Locale, SeoPaket[]> = {
  hr: [
    { kod: "popravak", naziv: "Popravak grešaka", cijena: "150 €", iznos: "150,00", jedinica: "jednokratno", boja: ZELENA, stavke: ["SEO pregled i popis grešaka", "Popravljamo greške i upozorenja", "Ocjena weba prije i poslije"], napomena: "Do 100 stranica. Za veće webove radimo ponudu." },
    { kod: "pracenje", naziv: "Puls SEO: praćenje", cijena: "19 €", iznos: "19,00", jedinica: "mjesečno", boja: PLAVA, stavke: ["Vidite po čemu vas ljudi nalaze na Googleu", "Jednom mjesečno provjerimo web", "Izvještaj na e-mail"], napomena: "Samo praćenje, popravci nisu uključeni." },
    { kod: "odrzavanje", naziv: "SEO održavanje", cijena: "od 150 €", iznos: "150,00", jedinica: "mjesečno", boja: PLAVA, stavke: ["Sve iz praćenja", "Popravci svaki mjesec", "Rad na tekstovima i pojmovima"] },
    { kod: "oglasi", naziv: "Vođenje Google oglasa", cijena: "100 €", iznos: "100,00", jedinica: "mjesečno", boja: NARANCASTA, stavke: ["Organizacija i postavljanje kampanje", "Ključne riječi i tekstovi oglasa", "Praćenje i podešavanje"], napomena: "Uz postavljanje 150 € jednokratno. Klikove plaćate izravno Googleu, koliko sami odredite." },
  ],
  en: [
    { kod: "popravak", naziv: "Error fixing", cijena: "€150", iznos: "150,00", jedinica: "one-time", boja: ZELENA, stavke: ["SEO audit and list of issues", "We fix the errors and warnings", "Website score before and after"], napomena: "Up to 100 pages. Larger websites get a custom quote." },
    { kod: "pracenje", naziv: "Puls SEO: tracking", cijena: "€19", iznos: "19,00", jedinica: "per month", boja: PLAVA, stavke: ["See what people find you for on Google", "We check your website once a month", "Report by e-mail"], napomena: "Tracking only, fixes are not included." },
    { kod: "odrzavanje", naziv: "SEO maintenance", cijena: "from €150", iznos: "150,00", jedinica: "per month", boja: PLAVA, stavke: ["Everything in tracking", "Fixes every month", "Work on content and keywords"] },
    { kod: "oglasi", naziv: "Google Ads management", cijena: "€100", iznos: "100,00", jedinica: "per month", boja: NARANCASTA, stavke: ["Campaign planning and setup", "Keywords and ad copy", "Monitoring and adjustments"], napomena: "Plus a one-time €150 setup. You pay for clicks directly to Google, as much as you decide." },
  ],
};

/** Stavke za cjenik usluga (CSV). */
export const seoCjenik: [string, string][] = [
  ["SEO popravak grešaka (do 100 stranica)", "150,00"],
  ["Puls SEO: praćenje (mjesečno)", "19,00"],
  ["SEO održavanje (mjesečno, od)", "150,00"],
  ["Vođenje Google oglasa (mjesečno)", "100,00"],
  ["Postavljanje Google oglasa (jednokratno)", "150,00"],
];
