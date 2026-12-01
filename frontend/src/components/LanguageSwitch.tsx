"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { hreflang, LOCALES, localizePath, stripLocale, type Locale } from "@/lib/locale";

export default function LanguageSwitch({ locale, label }: { locale: Locale; label: string }) {
  const currentPath = stripLocale(usePathname() || "/");
  const pathname = currentPath === "/pariksha" || currentPath.startsWith("/pariksha/") ? "/" : currentPath;
  const current = LOCALES.find((item) => item.id === locale) ?? LOCALES[0];

  return (
    <details className="yb-lang">
      <summary aria-label={label}>{current.short}</summary>
      <div className="yb-lang-menu">
        {LOCALES.map((item) => (
          <Link
            key={item.id}
            href={localizePath(item.id, pathname)}
            hrefLang={hreflang(item.id)}
            lang={item.id}
            aria-current={item.id === locale ? "true" : undefined}
            onClick={(event) => {
              const parent = event.currentTarget.closest("details");
              if (parent) parent.open = false;
            }}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </details>
  );
}
