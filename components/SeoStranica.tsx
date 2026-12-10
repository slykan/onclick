import { Container } from "./Container";
import { CTASection } from "./CTASection";
import { PageHero } from "./PageHero";
import { SeoIzvjestaj } from "./SeoIzvjestaj";
import { SeoPaketi } from "./SeoPaketi";
import type { Locale } from "@/lib/i18n";
import { seoPaketi } from "@/lib/seo-paketi";

const copy = {
  hr: {
    eyebrow: "SEO i Google oglasi",
    title: "SEO optimizacija i Google oglašavanje",
    lead: "Neka vas kupci nađu na Googleu. Pregledamo vaš web, popravimo što ga koči i vodimo Google oglase, za tvrtke i obrte u Osijeku i cijeloj Hrvatskoj.",
    sto: "Što je SEO optimizacija?",
    stoTekst: [
      "SEO optimizacija je dorada web stranice da je Google bolje razumije i prikaže više kad netko traži ono što nudite. U to ulaze brzina, naslovi i opisi, tekstovi, slike i poveznice.",
      "Google oglašavanje je plaćeni put do istog cilja: vaš oglas stoji iznad običnih rezultata, a plaćate samo kad netko klikne.",
    ],
    dobijete: "Što dobijete",
    stavke: [
      ["Ocjena weba od 0 do 100", "Popis grešaka, zašto su važne i što s njima."],
      ["Podaci ravno s Googlea", "Po kojim vas pojmovima ljudi nalaze, na kojem ste mjestu i koliko ih klikne."],
      ["Dnevnik radova", "Vidite što smo i kada napravili."],
      ["Izvještaj svaki mjesec", "Na e-mail, s PDF-om."],
    ],
    paketi: "SEO usluge i cijene",
    paketiLead: "Uzmite samo ono što vam treba. Upit vas ne obvezuje.",
    kako: "Kako ide suradnja",
    koraci: [
      ["Pošaljete upit", "Javite nam adresu weba i što želite postići."],
      ["Pregledamo web", "Dobijete ocjenu, popis grešaka i jasnu cijenu."],
      ["Krećemo s radom", "Od vas trebamo pristup webu i Google Search Consoleu, a s tim vam pomognemo."],
      ["Pratite rezultate", "U Pulsu vidite što se promijenilo."],
    ],
    pitanja: "Česta pitanja",
    faq: [
      ["Koliko košta SEO optimizacija?", "Jednokratni popravak grešaka je 150 € za web do 100 stranica, praćenje je 19 € mjesečno, a održavanje od 150 € mjesečno. Za veće webove radimo ponudu."],
      ["Koliko košta Google oglašavanje?", "Postavljanje kampanje je 150 € jednokratno, a vođenje 100 € mjesečno. Klikove plaćate izravno Googleu i sami odredite koliko mjesečno želite potrošiti."],
      ["Kada se vide rezultati SEO-a?", "Obično nakon nekoliko mjeseci, jer Google treba vremena da ponovno pregleda stranice. Oglasi donose posjete čim kampanja krene."],
      ["Kako dodati tvrtku na Google i Google karte?", "Besplatno, preko Google poslovnog profila: prijavite se na business.google.com, upišete podatke o tvrtki i potvrdite da je vaša. Ako zapne, pomoći ćemo."],
      ["Možete li jamčiti prvo mjesto na Googleu?", "Ne. To ne može nitko, jer o poretku odlučuje Google. Možemo ukloniti greške, poboljšati tekstove i pokazati vam kako se pozicije mijenjaju."],
      ["Koja je razlika između SEO-a i Google oglasa?", "SEO radi polako, ali klikove ne plaćate. Oglasi vas prikažu čim kampanja krene, a svaki klik plaćate Googleu. Najbolje rade zajedno."],
      ["Što je uključeno u 100 € za oglase?", "Naš rad: praćenje i podešavanje kampanje svaki mjesec, od ključnih riječi do tekstova oglasa."],
      ["Moram li imati Puls?", "Za rezultate i izvještaje da. Puls Statistika je besplatna, a postavljamo je mi."],
      ["Web mi niste radili vi. Možete li ipak pomoći?", "Da. Radimo na WordPressu, Joomli, webshopovima i stranicama po mjeri."],
    ],
    ctaT: "Zanima vas kako vaš web stoji?",
    ctaD: "Pošaljite nam adresu i javit ćemo vam što bi se dalo popraviti.",
  },
  en: {
    eyebrow: "SEO & Google Ads",
    title: "SEO optimization and Google Ads",
    lead: "Help customers find you on Google. We check your website, fix what holds it back and run your Google Ads, for businesses in Osijek and across Croatia.",
    sto: "What is SEO optimization?",
    stoTekst: [
      "SEO optimization improves a website so that Google understands it better and shows it higher when someone searches for what you offer. It covers speed, titles and descriptions, content, images and links.",
      "Google Ads is the paid way to the same goal: your ad appears above the regular results and you pay only when someone clicks.",
    ],
    dobijete: "What you get",
    stavke: [
      ["Website score from 0 to 100", "A list of issues, why they matter and what to do."],
      ["Data straight from Google", "Which searches bring people in, where you rank and how many click."],
      ["Work log", "See what we did and when."],
      ["A report every month", "By e-mail, with a PDF."],
    ],
    paketi: "SEO services and prices",
    paketiLead: "Take only what you need. A request is not binding.",
    kako: "How it works",
    koraci: [
      ["Send a request", "Tell us your website address and what you want to achieve."],
      ["We check your website", "You get a score, a list of issues and a clear price."],
      ["We start working", "We need access to your website and Google Search Console, and we help you with that."],
      ["Follow the results", "See what has changed in Puls."],
    ],
    pitanja: "Frequently asked questions",
    faq: [
      ["How much does SEO cost?", "One-time error fixing is €150 for a website of up to 100 pages, tracking is €19 per month and maintenance starts at €150 per month. Larger websites get a custom quote."],
      ["How much does Google advertising cost?", "Campaign setup is a one-time €150 and management is €100 per month. You pay for clicks directly to Google and decide how much to spend each month."],
      ["When will I see SEO results?", "Usually after a few months, because Google needs time to revisit the pages. Ads bring visits as soon as the campaign starts."],
      ["Can you guarantee first place on Google?", "No. Nobody can, because Google decides the order. We can remove errors, improve your content and show you how your rankings change."],
      ["What is the difference between SEO and Google Ads?", "SEO works slowly, but you do not pay for clicks. Ads show you as soon as the campaign starts, and you pay Google for every click. They work best together."],
      ["What does the €100 for ads include?", "Our work: monitoring and adjusting the campaign every month, from keywords to ad copy."],
      ["Do I need Puls?", "For results and reports, yes. Puls Analytics is free and we set it up for you."],
      ["You did not build my website. Can you still help?", "Yes. We work with WordPress, Joomla, webshops and custom websites."],
    ],
    ctaT: "Curious how your website is doing?",
    ctaD: "Send us the address and we will tell you what could be improved.",
  },
};

/** Stranica /seo (HR i EN). */
export function SeoStranica({ locale = "hr" }: { locale?: Locale }) {
  const t = copy[locale];
  const url = `https://www.on-click.hr${locale === "en" ? "/en" : ""}/seo`;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#usluga`,
        name: t.title,
        description: t.lead,
        url,
        serviceType: ["SEO", "Google Ads"],
        areaServed: { "@type": "Country", name: "Hrvatska" },
        provider: {
          "@type": "ProfessionalService",
          name: "On-Click",
          url: "https://www.on-click.hr",
          email: "info@on-click.hr",
          telephone: "+385989876697",
          image: "https://www.on-click.hr/images/logo.png",
          address: { "@type": "PostalAddress", streetAddress: "Ilirska 27", addressLocality: "Osijek", postalCode: "31000", addressCountry: "HR" },
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: t.paketi,
          itemListElement: seoPaketi[locale].map((p) => ({
            "@type": "Offer",
            name: p.naziv,
            description: p.stavke.join(", "),
            price: p.iznos.replace(",", "."),
            priceCurrency: "EUR",
          })),
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: t.faq.map(([pitanje, odgovor]) => ({ "@type": "Question", name: pitanje, acceptedAnswer: { "@type": "Answer", text: odgovor } })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <PageHero eyebrow={t.eyebrow} title={t.title} description={t.lead} />

      <section id="paketi" className="scroll-mt-24 py-16 sm:py-20">
        <Container>
          <h2 className="text-3xl font-semibold tracking-tight text-ink">{t.paketi}</h2>
          <p className="mb-8 mt-3 text-base text-ink-light/70">{t.paketiLead}</p>
          <SeoPaketi locale={locale} />
        </Container>
      </section>

      <section className="border-y border-line bg-muted py-16 sm:py-20">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-ink">{t.dobijete}</h2>
            <ul className="mt-6 space-y-5">
              {t.stavke.map(([naslov, opis]) => (
                <li key={naslov} className="border-l-2 border-brand-green pl-4">
                  <p className="font-semibold text-ink">{naslov}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-light/70">{opis}</p>
                </li>
              ))}
            </ul>
          </div>
          <SeoIzvjestaj locale={locale} />
        </Container>
      </section>

      <section className="pt-16 sm:pt-20">
        <Container>
          <h2 className="text-3xl font-semibold tracking-tight text-ink">{t.sto}</h2>
          {t.stoTekst.map((p) => (
            <p key={p} className="mt-4 max-w-3xl text-base leading-relaxed text-ink-light/70">{p}</p>
          ))}
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <h2 className="text-3xl font-semibold tracking-tight text-ink">{t.kako}</h2>
          <ol className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.koraci.map(([naslov, opis], i) => (
              <li key={naslov} className="border-t-2 border-ink pt-4">
                <span className="font-mono text-sm text-brand-green-dark">{i + 1}.</span>
                <p className="mt-1 font-semibold text-ink">{naslov}</p>
                <p className="mt-1 text-sm leading-relaxed text-ink-light/70">{opis}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-t border-line py-16 sm:py-20">
        <Container>
          <h2 className="text-3xl font-semibold tracking-tight text-ink">{t.pitanja}</h2>
          <div className="mt-6 max-w-3xl">
            {t.faq.map(([pitanje, odgovor]) => (
              <details key={pitanje} className="group border-b border-line py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                  {pitanje}
                  <span aria-hidden="true" className="text-xl text-brand-green-dark transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-ink-light/70">{odgovor}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <CTASection locale={locale} title={t.ctaT} description={t.ctaD} />
    </>
  );
}
