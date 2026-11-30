export const LOCALES = [
  { id: "hi", short: "हिं", label: "हिन्दी" },
  { id: "en", short: "EN", label: "English" },
  { id: "mr", short: "मरा", label: "मराठी" },
] as const;

export type Locale = (typeof LOCALES)[number]["id"];

export const LOCALE_COOKIE = "yb-lang";

export function isLocale(value: string | undefined | null): value is Locale {
  return value === "hi" || value === "en" || value === "mr";
}

export function htmlLang(locale: Locale): string {
  if (locale === "en") return "en";
  if (locale === "mr") return "mr";
  return "hi";
}

export function hreflang(locale: Locale): string {
  if (locale === "en") return "en-IN";
  if (locale === "mr") return "mr-IN";
  return "hi-IN";
}

export function stripLocale(path: string): string {
  const clean = path.split("?")[0]?.split("#")[0] || "/";
  const match = clean.match(/^\/(en|mr)(?=\/|$)/);
  const bare = match ? clean.slice(match[0].length) || "/" : clean;
  const withSlash = bare.startsWith("/") ? bare : `/${bare}`;
  if (withSlash !== "/" && !withSlash.endsWith("/")) return `${withSlash}/`;
  return withSlash || "/";
}

export function localizePath(locale: Locale, path: string): string {
  const hashAt = path.indexOf("#");
  const hash = hashAt >= 0 ? path.slice(hashAt) : "";
  const beforeHash = hashAt >= 0 ? path.slice(0, hashAt) : path;
  const queryAt = beforeHash.indexOf("?");
  const query = queryAt >= 0 ? beforeHash.slice(queryAt) : "";
  const bare = stripLocale(queryAt >= 0 ? beforeHash.slice(0, queryAt) : beforeHash);
  if (bare === "/") return locale === "hi" ? `/${query}${hash}` : `/${locale}/${query}${hash}`;
  return `${locale === "hi" ? "" : `/${locale}`}${bare}${query}${hash}`;
}

export function languageAlternates(locale: Locale, path: string) {
  const bare = stripLocale(path);
  return {
    canonical: localizePath(locale, bare),
    languages: {
      "hi-IN": localizePath("hi", bare),
      "en-IN": localizePath("en", bare),
      "mr-IN": localizePath("mr", bare),
      "x-default": localizePath("hi", bare),
    },
  };
}
