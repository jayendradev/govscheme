import type { MetadataRoute } from "next";

import { loadBaseCatalog } from "@/lib/catalog";
import { localizePath, type Locale } from "@/lib/locale";
import { SITE_URL } from "@/lib/site";

const LOCALES: Locale[] = ["hi", "en", "mr"];

function absolute(locale: Locale, path: string): string {
  return `${SITE_URL}${localizePath(locale, path)}`;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const catalog = await loadBaseCatalog();
  const paths = [
    "/",
    "/kendriya/",
    "/rajya/",
    "/about/",
    "/sampadak/",
    "/niti/",
    "/asvikaran/",
    "/gopniyata/",
    "/shartein/",
    "/sampark/",
    "/pariksha/",
    ...catalog.schemes.map((scheme) => `/yojana/${scheme.slug}/`),
    ...catalog.exams.map((exam) => `/pariksha/${exam.slug}/`),
    ...catalog.states.map((state) => `/rajya/${state.slug}/`),
    ...catalog.categories.map((category) => `/vishay/${category.slug}/`),
  ];

  return paths.flatMap((path) => {
    const languages = {
      "hi-IN": absolute("hi", path),
      "en-IN": absolute("en", path),
      "mr-IN": absolute("mr", path),
      "x-default": absolute("hi", path),
    };
    return LOCALES.map((locale) => ({
      url: absolute(locale, path),
      changeFrequency: "weekly" as const,
      priority: path === "/" ? 1 : 0.7,
      alternates: { languages },
    }));
  });
}
