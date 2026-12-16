"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, CircleUserRound, Menu, X } from "lucide-react";
import { Container } from "./Container";
import { navItems as navItemsHr, site, type NavItem } from "@/lib/data";
import { navItems as navItemsEn } from "@/lib/data.en";
import { i18n, type Locale } from "@/lib/i18n";

type NavChild = NonNullable<NavItem["children"]>[number];

/** Stavka padajućeg izbornika: naziv, opis i cijena (Puls), istaknuti CTA ili vanjski link. */
function DropdownLink({ child }: { child: NavChild }) {
  const cls = child.highlight
    ? "mt-1 flex items-center justify-between bg-brand-green px-3 py-2.5 text-sm font-semibold text-ink hover:bg-brand-green-dark hover:text-white"
    : "flex items-start justify-between gap-3 px-3 py-2.5 text-sm text-ink-light hover:bg-muted hover:text-ink";
  const body = (
    <>
      <span>
        <span className={child.price ? "block font-semibold text-ink" : ""}>{child.label}</span>
        {child.desc && <span className="mt-0.5 block text-xs text-ink-light/60">{child.desc}</span>}
      </span>
      {child.price && <span className="shrink-0 font-mono text-xs font-semibold text-brand-green-dark">{child.price}</span>}
      {(child.highlight || child.external) && <span aria-hidden="true">{child.external ? "↗" : "→"}</span>}
    </>
  );
  return child.external ? (
    <a href={child.href} target="_blank" rel="noopener" className={cls}>{body}</a>
  ) : (
    <Link href={child.href} className={cls}>{body}</Link>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const pathname = usePathname();

  const locale: Locale = pathname.startsWith("/en") ? "en" : "hr";
  const navItems = locale === "en" ? navItemsEn : navItemsHr;
  const t = i18n[locale];
  const homeHref = locale === "en" ? "/en" : "/";
  const contactHref = locale === "en" ? "/en/kontakt" : "/kontakt";
  const otherLocaleHref =
    locale === "en"
      ? pathname.replace(/^\/en/, "") || "/"
      : `/en${pathname === "/" ? "" : pathname}`;

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const desktopNavItems = navItems.filter((item) => item.href !== homeHref);
  const panelHref = "/podrska";
  const panelLabel = locale === "en" ? "Support" : "Podrška";
  const hestiaHref = "https://vps.on-click.hr:8083/";

  return (
    <>
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur">
      <Container className="flex h-20 items-center justify-between">
        <Link href={homeHref} className="flex items-center gap-2" onClick={() => setMobileOpen(false)}>
          <Image
            src="/images/logo.png"
            alt={site.fullName}
            width={160}
            height={40}
            priority
            className="h-9 w-auto"
          />
        </Link>

        <nav className="hidden items-center gap-4 lg:flex xl:gap-6">
          {desktopNavItems.map((item) =>
            item.children ? (
              <div key={item.href} className="group relative">
                <Link
                  href={item.href}
                  className="flex items-center gap-1 text-sm font-medium text-ink-light transition-colors hover:text-ink"
                >
                  {item.badge && <span className="relative mr-0.5 flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-green opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-brand-green" /></span>}
                  {item.label}
                  <ChevronDown className="h-3.5 w-3.5" strokeWidth={2} />
                </Link>
                <div className="invisible absolute left-1/2 top-full z-10 w-80 -translate-x-1/2 pt-3 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
                  <div className="border border-line bg-paper p-2 shadow-xl shadow-black/10">
                    {item.badge && (
                      <p className="px-3 pb-1 pt-2 font-mono text-[11px] uppercase tracking-widest text-brand-green-dark">
                        {item.badge} · {locale === "en" ? "per website" : "po web stranici"}
                      </p>
                    )}
                    {item.children.map((child) => <DropdownLink key={child.label} child={child} />)}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-ink-light transition-colors hover:text-ink"
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href={otherLocaleHref}
            className="hidden items-center gap-1 text-sm font-medium text-ink-light sm:flex"
          >
            <span className={locale === "hr" ? "text-ink" : "hover:text-ink"}>HR</span>
            <span className="text-line">|</span>
            <span className={locale === "en" ? "text-ink" : "hover:text-ink"}>EN</span>
          </Link>

          <div className="group relative hidden sm:block">
            <a
              href={panelHref}
              aria-label={panelLabel}
              title={panelLabel}
              className="inline-flex h-10 w-10 items-center justify-center text-ink-light transition-colors hover:text-ink"
            >
              <CircleUserRound className="h-6 w-6" strokeWidth={1.75} />
            </a>
            <div className="invisible absolute right-0 top-full z-10 w-56 pt-3 opacity-0 transition-all group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <div className="border border-line bg-paper p-2 shadow-xl shadow-black/10">
                {/* obični <a>: /podrska je Laravel, ne Next stranica */}
                <a href={panelHref} className="flex items-start justify-between gap-3 px-3 py-2.5 text-sm text-ink-light hover:bg-muted hover:text-ink">
                  {panelLabel}
                </a>
                <DropdownLink child={{ label: "OnClick Panel", href: hestiaHref, external: true }} />
              </div>
            </div>
          </div>

          <Link
            href={contactHref}
            className="hidden items-center rounded-none bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ink-light sm:inline-flex"
          >
            {t.requestQuote}
          </Link>
          <button
            type="button"
            aria-label={locale === "en" ? "Open menu" : "Otvori izbornik"}
            onClick={() => setMobileOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-none border border-line lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </Container>
    </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-ink/50"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute right-0 top-0 flex h-full w-full max-w-sm flex-col overflow-y-auto bg-paper p-6">
            <div className="flex items-center justify-between">
              <Image
                src="/images/logo.png"
                alt={site.fullName}
                width={140}
                height={35}
                className="h-8 w-auto"
              />
              <button
                type="button"
                aria-label={locale === "en" ? "Close menu" : "Zatvori izbornik"}
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-none border border-line"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-8 flex flex-col gap-1">
              {navItems.map((item) =>
                item.children ? (
                  <div key={item.href}>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-left text-base font-medium text-ink"
                      onClick={() => setMobileServicesOpen((v) => !v)}
                    >
                      <span className="flex items-center gap-2">
                        {item.label}
                        {item.badge && <span className="bg-brand-green px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-ink">{item.badge}</span>}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          mobileServicesOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {mobileServicesOpen && (
                      <div className="ml-3 flex flex-col gap-1 border-l border-line pl-1" onClick={() => setMobileOpen(false)}>
                        {item.children.map((child) => <DropdownLink key={child.label} child={child} />)}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-3 py-3 text-base font-medium text-ink hover:bg-muted"
                  >
                    {item.label}
                  </Link>
                )
              )}
            </nav>

            <Link
              href={otherLocaleHref}
              onClick={() => setMobileOpen(false)}
              className="mt-4 inline-flex items-center gap-1 px-3 text-sm font-medium text-ink-light"
            >
              <span className={locale === "hr" ? "text-ink" : ""}>HR</span>
              <span className="text-line">|</span>
              <span className={locale === "en" ? "text-ink" : ""}>EN</span>
            </Link>

            <a
              href={panelHref}
              onClick={() => setMobileOpen(false)}
              className="mt-4 inline-flex items-center gap-2 px-3 text-sm font-medium text-ink-light hover:text-ink"
            >
              <CircleUserRound className="h-5 w-5" strokeWidth={1.75} />
              {panelLabel}
            </a>
            <a
              href={hestiaHref}
              target="_blank"
              rel="noopener"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex items-center gap-2 px-3 text-sm font-medium text-ink-light hover:text-ink"
            >
              <span className="inline-block w-5" aria-hidden="true" />
              OnClick Panel ↗
            </a>

            <Link
              href={contactHref}
              onClick={() => setMobileOpen(false)}
              className="mt-4 inline-flex items-center justify-center rounded-none bg-ink px-5 py-3 text-sm font-semibold text-white"
            >
              {t.requestQuote}
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
