"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type MouseEvent } from "react";

import LanguageSwitch from "@/components/LanguageSwitch";
import SearchForm from "@/components/SearchForm";
import { localizePath, stripLocale, type Locale } from "@/lib/locale";
import { messages } from "@/lib/messages";
import { NAV, siteName } from "@/lib/site";

export default function SiteHeader({ locale }: { locale: Locale }) {
  const pathname = stripLocale(usePathname() || "/");
  const [open, setOpen] = useState(false);
  const t = messages(locale);
  const brand = siteName(locale);
  const href = (path: string) => localizePath(locale, path);
  const homeHref = href("/#hero-1");

  function scrollToHero() {
    const hero = document.getElementById("hero-1");
    if (hero) hero.scrollIntoView({ behavior: "smooth", block: "start" });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function onHomeClick(event: MouseEvent) {
    setOpen(false);
    if (pathname !== "/") return;
    event.preventDefault();
    scrollToHero();
  }

  function onNavClick(event: MouseEvent, path: string) {
    setOpen(false);
    if (pathname !== path) return;
    const title = document.querySelector("h1");
    if (!title) return;
    event.preventDefault();
    title.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <header className={`yb-header${open ? " yb-open" : ""}`}>
      <div className="yb-tricolor" aria-hidden>
        <span />
        <span />
        <span />
      </div>
      <div className="yb-shell yb-header-row">
        <div className="yb-brand">
          <Link href={homeHref} className="yb-brand-logo" aria-label={brand} onClick={onHomeClick}>
            <picture>
              <source srcSet="/brand/alertbrief-logo.webp" type="image/webp" />
              <img
                src="/brand/alertbrief-logo.png"
                alt={brand}
                width={234}
                height={112}
                decoding="async"
                fetchPriority="high"
              />
            </picture>
          </Link>
          <div className="yb-brand-copy">
            <div className="yb-name-line">
              <div className="yb-title-block">
                <small className="yb-brand-tagline">{t.tagline}</small>
              </div>
              <nav className="yb-nav" aria-label={t.mainNav}>
                {NAV.map((item, index) => {
                  const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href === "/" ? homeHref : href(item.href)}
                      aria-current={active ? "page" : undefined}
                      onClick={item.href === "/" ? onHomeClick : (event) => onNavClick(event, item.href)}
                    >
                      {t.nav[index]}
                    </Link>
                  );
                })}
              </nav>
            </div>
          </div>
        </div>
        <SearchForm
          action={href("/khoj/")}
          id="q-header"
          label={t.search}
          placeholder={t.searchPlaceholder}
          buttonLabel={t.search}
        />
        <LanguageSwitch locale={locale} label={t.language} />
        <button
          type="button"
          className="yb-btn yb-btn-ghost yb-menu-btn"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {t.menu}
        </button>
      </div>
    </header>
  );
}
