"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Mail, Phone, MapPin, Send, Check, AlertCircle, LifeBuoy, ArrowRight } from "lucide-react";
import { Container } from "./Container";
import { RotatingMesh } from "./RotatingMesh";
import { meshPoints, meshEdges, cubePoints, cubeEdges } from "@/lib/shapes3d";
import { site as siteHr, hostingPlans as hostingHr } from "@/lib/data";
import { site as siteEn, hostingPlans as hostingEn } from "@/lib/data.en";
import { i18n, type Locale } from "@/lib/i18n";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mzdnorvb";

type Vrsta = "odrzavanje" | "hosting" | "ponuda" | "opce";

// Vrsta upita (?vrsta=odrzavanje|hosting|ponuda|opce, za hosting i ?paket=hosting-pro)
const VRSTE: Record<Locale, { kljuc: Vrsta; naziv: string; opis: string }[]> = {
  hr: [
    { kljuc: "odrzavanje", naziv: "Održavanje", opis: "Jednokratno ili godišnje" },
    { kljuc: "hosting", naziv: "Hosting", opis: "Paketi hostinga i maila" },
    { kljuc: "ponuda", naziv: "Upit za ponudu", opis: "Web, webshop, aplikacija, SEO" },
    { kljuc: "opce", naziv: "Opća pitanja", opis: "Sve ostalo" },
  ],
  en: [
    { kljuc: "odrzavanje", naziv: "Maintenance", opis: "One-off or yearly" },
    { kljuc: "hosting", naziv: "Hosting", opis: "Hosting and mail plans" },
    { kljuc: "ponuda", naziv: "Request a quote", opis: "Website, webshop, app, SEO" },
    { kljuc: "opce", naziv: "General question", opis: "Anything else" },
  ],
};
const TEKST = {
  hr: { podrskaNaslov: "Već ste naš klijent?", podrskaTekst: "Ne radi web, mail ili server? Prijavite problem kroz Podršku – dobivate broj upita i pratite rješavanje.", podrskaGumb: "Prijavi problem – Podrška", vrsta: "Vrsta upita", detalj: "Odaberite", jednokratno: "Jednokratno (plaća se utrošeno vrijeme)", godisnje: "Godišnje održavanje (ugovor 12 mj.)", paket: "Paket hostinga", domena: "Domena (ako je imate)", domenaPrimjer: "npr. mojafirma.hr – prazno ako je još nemate", domenaJos: "npr. drugafirma.hr", dodajDomenu: "+ Dodaj još jednu domenu", ukloni: "Ukloni", domene: "Domene", nisamSiguran: "Nisam siguran – trebam savjet" },
  en: { podrskaNaslov: "Already our client?", podrskaTekst: "Website, mail or server not working? Report it through Support – you get a ticket number and can follow the fix.", podrskaGumb: "Report an issue – Support", vrsta: "Type of enquiry", detalj: "Choose", jednokratno: "One-off (pay for time spent)", godisnje: "Yearly maintenance (12-month contract)", paket: "Hosting plan", domena: "Domain (if you have one)", domenaPrimjer: "e.g. mycompany.com – leave empty if you have none yet", domenaJos: "e.g. othercompany.com", dodajDomenu: "+ Add another domain", ukloni: "Remove", domene: "Domains", nisamSiguran: "Not sure – I need advice" },
};

export function ContactSection({ locale = "hr" }: { locale?: Locale }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const site = locale === "en" ? siteEn : siteHr;
  const t = i18n[locale];
  const naslovRef = useRef<HTMLInputElement>(null);
  const vrste = VRSTE[locale];
  const tx = TEKST[locale];
  const paketi = locale === "en" ? hostingEn : hostingHr;
  const [vrsta, setVrsta] = useState<Vrsta | "">("");
  const [detalj, setDetalj] = useState("");
  const [domene, setDomene] = useState<string[]>([""]);
  const imaDomenu = vrsta === "hosting" || vrsta === "odrzavanje";

  // /kontakt?tema=Popravak grešaka → naslov poruke je već upisan; ?vrsta= i ?paket= unaprijed odaberu vrstu upita
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const tema = q.get("tema");
    if (tema && naslovRef.current && !naslovRef.current.value) naslovRef.current.value = tema.slice(0, 100);
    const v = q.get("vrsta") as Vrsta | null;
    if (v && VRSTE.hr.some((x) => x.kljuc === v)) setVrsta(v);
    const p = q.get("paket");
    if (p) {
      const plan = paketi.find((x) => x.slug === p);
      if (plan) { setVrsta("hosting"); setDetalj(`${plan.name} – ${plan.price}`); }
    }
    if (v === "odrzavanje" && q.get("detalj") === "godisnje") setDetalj(TEKST[locale].godisnje);
    if (v === "odrzavanje" && q.get("detalj") === "jednokratno") setDetalj(TEKST[locale].jednokratno);
  }, [paketi, locale]);

  const detalji =
    vrsta === "odrzavanje" ? [tx.jednokratno, tx.godisnje]
    : vrsta === "hosting" ? [...paketi.map((p) => `${p.name} – ${p.price}`), tx.nisamSiguran]
    : [];

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const podaci = new FormData(form);
    // vrsta upita u naslovu maila, npr. "[Hosting – Pro 50 GB – 200 €] Selidba weba"
    const popis = imaDomenu ? domene.map((d) => d.trim()).filter(Boolean) : [];
    podaci.delete("domena");
    if (popis.length) podaci.set(tx.domene, popis.join(", "));
    const domena = popis.length > 1 ? `${popis[0]} +${popis.length - 1}` : (popis[0] ?? "");
    const oznaka = [vrste.find((x) => x.kljuc === vrsta)?.naziv, detalj, domena].filter(Boolean).join(" – ");
    if (oznaka) podaci.set("_subject", `[${oznaka}] ${podaci.get("_subject") ?? ""}`);

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: podaci,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
        setVrsta("");
        setDetalj("");
        setDomene([""]);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="relative overflow-hidden border-t border-line bg-muted py-20 sm:py-24">
      <RotatingMesh
        points={cubePoints}
        edges={cubeEdges}
        size={120}
        speed={0.28}
        className="left-[4%] top-[8%] hidden lg:block"
      />
      <RotatingMesh
        points={meshPoints}
        edges={meshEdges}
        size={150}
        speed={0.2}
        reverse
        className="bottom-[6%] right-[4%] hidden lg:block"
      />

      <Container className="relative grid grid-cols-1 gap-12 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <span className="inline-flex items-center rounded-none border border-line bg-paper px-3 py-1 font-mono text-xs uppercase tracking-widest text-ink-light">
            // {t.contactEyebrow}
          </span>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {t.contactHeading}{" "}
            <span className="text-brand-green-dark">{t.contactHeadingHighlight}</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-light/70">
            {t.contactIntro}
          </p>

          <ul className="mt-8 space-y-5">
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-green-dark" />
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-ink-light/50">
                  {t.labelEmail}
                </p>
                <a
                  href={`mailto:${site.email}`}
                  className="text-ink hover:text-brand-green-dark"
                >
                  {site.email}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-green-dark" />
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-ink-light/50">
                  {t.labelPhone}
                </p>
                <a href={site.phoneHref} className="text-ink hover:text-brand-green-dark">
                  {site.phone}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-green-dark" />
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-ink-light/50">
                  {t.labelOffice}
                </p>
                <p className="text-ink">{site.address}</p>
              </div>
            </li>
          </ul>

          {/* Postojeći klijenti: prijava problema ide u Podršku (ticketi), ne kroz ovaj obrazac */}
          <div className="mt-8 border-l-4 border-brand-green bg-paper p-5">
            <p className="flex items-center gap-2 font-semibold text-ink">
              <LifeBuoy className="h-5 w-5 text-brand-green-dark" />
              {tx.podrskaNaslov}
            </p>
            <p className="mt-1.5 text-sm text-ink-light/70">{tx.podrskaTekst}</p>
            <a
              href="/podrska"
              className="mt-4 inline-flex items-center gap-2 rounded-none bg-brand-green px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-brand-green-dark hover:text-white"
            >
              {tx.podrskaGumb}
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="rounded-none border border-line bg-paper p-6 sm:p-8 lg:col-span-3">
          {status === "sent" ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-green/15 text-brand-green-dark">
                <Check className="h-6 w-6" />
              </div>
              <p className="mt-4 text-lg font-semibold text-ink">{t.formSentTitle}</p>
              <p className="mt-1 text-sm text-ink-light/70">{t.formSentBody}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Honeypot — botovi popune ovo, ljudi ga ne vide */}
              <input
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                style={{ display: "none" }}
              />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="font-mono text-xs uppercase tracking-widest text-ink-light/60"
                  >
                    {t.formName}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    required
                    placeholder={t.formNamePlaceholder}
                    className="mt-1.5 w-full rounded-none border border-line bg-paper px-4 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="font-mono text-xs uppercase tracking-widest text-ink-light/60"
                  >
                    {t.formEmail}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    required
                    placeholder={t.formEmailPlaceholder}
                    className="mt-1.5 w-full rounded-none border border-line bg-paper px-4 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
                  />
                </div>
              </div>

              <fieldset>
                <legend className="font-mono text-xs uppercase tracking-widest text-ink-light/60">
                  {tx.vrsta}
                </legend>
                <div className="mt-1.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {vrste.map((v) => (
                    <label
                      key={v.kljuc}
                      className={`flex cursor-pointer items-start gap-3 border px-4 py-3 text-sm transition-colors ${
                        vrsta === v.kljuc ? "border-ink bg-muted" : "border-line hover:border-ink/40"
                      }`}
                    >
                      <input
                        type="radio"
                        name="vrsta"
                        value={v.naziv}
                        required
                        checked={vrsta === v.kljuc}
                        onChange={() => { setVrsta(v.kljuc); setDetalj(""); }}
                        className="mt-1 accent-[#5f9430]"
                      />
                      <span>
                        <span className="block font-semibold text-ink">{v.naziv}</span>
                        <span className="block text-xs text-ink-light/60">{v.opis}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              {detalji.length > 0 && (
                <div>
                  <label
                    htmlFor="contact-detalj"
                    className="font-mono text-xs uppercase tracking-widest text-ink-light/60"
                  >
                    {vrsta === "hosting" ? tx.paket : tx.vrsta}
                  </label>
                  <select
                    id="contact-detalj"
                    name="detalj"
                    required
                    value={detalj}
                    onChange={(e) => setDetalj(e.target.value)}
                    className="mt-1.5 w-full rounded-none border border-line bg-paper px-4 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
                  >
                    <option value="" disabled>{tx.detalj}…</option>
                    {detalji.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
              )}

              {imaDomenu && (
                <div>
                  <label
                    htmlFor="contact-domena"
                    className="font-mono text-xs uppercase tracking-widest text-ink-light/60"
                  >
                    {tx.domena}
                  </label>
                  {domene.map((d, i) => (
                    <div key={i} className="mt-1.5 flex gap-2">
                      <input
                        id={i === 0 ? "contact-domena" : undefined}
                        name="domena"
                        value={d}
                        onChange={(e) => setDomene(domene.map((x, j) => (j === i ? e.target.value : x)))}
                        maxLength={190}
                        autoComplete={i === 0 ? "url" : "off"}
                        placeholder={i === 0 ? tx.domenaPrimjer : tx.domenaJos}
                        className="w-full rounded-none border border-line bg-paper px-4 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
                      />
                      {i > 0 && (
                        <button
                          type="button"
                          onClick={() => setDomene(domene.filter((_, j) => j !== i))}
                          aria-label={tx.ukloni}
                          title={tx.ukloni}
                          className="shrink-0 border border-line bg-paper px-3 text-ink-light/70 hover:border-ink hover:text-ink"
                        >
                          ×
                        </button>
                      )}
                    </div>
                  ))}
                  {domene.length < 15 && (
                    <button
                      type="button"
                      onClick={() => setDomene([...domene, ""])}
                      className="mt-2 text-sm font-semibold text-[#5f9430] hover:underline"
                    >
                      {tx.dodajDomenu}
                    </button>
                  )}
                </div>
              )}

              <div>
                <label
                  htmlFor="contact-subject"
                  className="font-mono text-xs uppercase tracking-widest text-ink-light/60"
                >
                  {t.formSubject}
                </label>
                <input
                  ref={naslovRef}
                  id="contact-subject"
                  name="_subject"
                  required
                  placeholder={t.formSubjectPlaceholder}
                  className="mt-1.5 w-full rounded-none border border-line bg-paper px-4 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="font-mono text-xs uppercase tracking-widest text-ink-light/60"
                >
                  {t.formMessage}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  placeholder={t.formMessagePlaceholder}
                  className="mt-1.5 w-full resize-none rounded-none border border-line bg-paper px-4 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
                />
              </div>

              {status === "error" && (
                <p className="flex items-center gap-2 text-sm text-red-600">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  {t.formErrorPrefix} {site.email}.
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-none bg-ink px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-ink-light disabled:opacity-60"
              >
                {status === "sending" ? t.formSending : t.formSubmit}
                <Send className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      </Container>
    </section>
  );
}
