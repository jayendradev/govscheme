import type { MetadataRoute } from "next";

import { catalogForLocale, loadBaseCatalog } from "@/lib/catalog";
import { localizePath, type Locale } from "@/lib/locale";
import { SITE_URL } from "@/lib/site";
import { sitemapVideos } from "@/lib/video-seo";

const LOCALES: Locale[] = ["hi", "en", "mr"];

function absolute(locale: Locale, path: string): string {
  return `${SITE_URL}${localizePath(locale, path)}`;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = await loadBaseCatalog();
  const catalogs = Object.fromEntries(LOCALES.map((locale) => [locale, catalogForLocale(base, locale)])) as Record<
    Locale,
    typeof base
  >;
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
    ...base.schemes.map((scheme) => `/yojana/${scheme.slug}/`),
    ...base.exams.map((exam) => `/pariksha/${exam.slug}/`),
    ...base.states.map((state) => `/rajya/${state.slug}/`),
    ...base.categories.map((category) => `/vishay/${category.slug}/`),
  ];

  return paths.flatMap((path) => {
    const languages = {
      "hi-IN": absolute("hi", path),
      "en-IN": absolute("en", path),
      "mr-IN": absolute("mr", path),
      "x-default": absolute("hi", path),
    };
    return LOCALES.map((locale) => {
      const catalog = catalogs[locale];
      const schemeSlug = path.match(/^\/yojana\/([^/]+)\/$/)?.[1];
      const examSlug = path.match(/^\/pariksha\/([^/]+)\/$/)?.[1];
      const scheme = schemeSlug ? catalog.schemes.find((item) => item.slug === schemeSlug) : undefined;
      const exam = examSlug ? catalog.exams.find((item) => item.slug === examSlug) : undefined;
      const item = scheme || exam;
      const videos = item ? sitemapVideos(item.videos, item.summary, item.reviewed) : [];
      return {
        url: absolute(locale, path),
        changeFrequency: "weekly" as const,
        priority: path === "/" ? 1 : 0.7,
        alternates: { languages },
        ...(videos.length > 0 ? { videos } : {}),
      };
    });
  });
}
