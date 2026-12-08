import type { Scheme } from "@/lib/catalog";
import { localizePath, type Locale } from "@/lib/locale";
import type { SchemeCardItem } from "@/components/SchemeCardLink";

export function toSchemeCardItem(scheme: Scheme, locale: Locale, centerLabel: string): SchemeCardItem {
  return {
    slug: scheme.slug,
    title: scheme.title,
    summary: scheme.summary,
    category: scheme.category,
    categoryLabel: scheme.categoryLabel,
    level: scheme.level,
    image: scheme.image,
    href: localizePath(locale, `/yojana/${scheme.slug}/`),
    place: scheme.level === "state" ? scheme.stateName : centerLabel,
  };
}

export function toSchemeCardItems(schemes: Scheme[], locale: Locale, centerLabel: string): SchemeCardItem[] {
  return schemes.map((scheme) => toSchemeCardItem(scheme, locale, centerLabel));
}
