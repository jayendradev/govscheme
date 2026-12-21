import type { Metadata } from "next";

import type { SchemeVideoText } from "@/lib/i18n-pack";
import { localizePath, type Locale } from "@/lib/locale";
import { SITE_URL, siteName } from "@/lib/site";
import { resolvedVideos } from "@/lib/video-seo";
import { youtubeEmbedUrl } from "@/lib/youtube";

export type SeoCopy = {
  title?: string;
  description?: string;
  primaryKeyword?: string;
  secondaryKeywords?: string;
  ogTitle?: string;
  ogDescription?: string;
};

export type SeoBundle = {
  index?: boolean;
  hi?: SeoCopy;
  en?: SeoCopy;
  mr?: SeoCopy;
};

export function articleMeta(item: { title: string; summary: string; seo?: SeoBundle }, locale: Locale) {
  const copy = item.seo?.[locale];
  const title = copy?.title?.trim() || item.title;
  const description = copy?.description?.trim() || item.summary;
  const keywords = [copy?.primaryKeyword, copy?.secondaryKeywords]
    .map((part) => part?.trim())
    .filter(Boolean)
    .join(", ");
  return {
    title,
    description,
    ogTitle: copy?.ogTitle?.trim() || title,
    ogDescription: copy?.ogDescription?.trim() || description,
    keywords: keywords || undefined,
    index: item.seo?.index !== false,
  };
}

const DEFAULT_IMAGE = "/covers/scheme-pm-kisan.jpg";

export function pageMetadata({
  locale,
  path,
  title,
  description,
  image = DEFAULT_IMAGE,
  ogTitle,
  ogDescription,
  keywords,
  ogLocale,
  index = true,
  videos,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  image?: string;
  ogTitle?: string;
  ogDescription?: string;
  keywords?: string;
  ogLocale?: string;
  index?: boolean;
  videos?: SchemeVideoText[];
}): Metadata {
  const url = `${SITE_URL}${localizePath(locale, path)}`;
  const absolute = (item: Locale) => `${SITE_URL}${localizePath(item, path)}`;
  // Empty string must not wipe the default — every URL needs a share image.
  const resolvedImage = (image || "").trim() || DEFAULT_IMAGE;
  const imageUrl =
    resolvedImage.startsWith("http://") || resolvedImage.startsWith("https://")
      ? resolvedImage
      : `${SITE_URL}${resolvedImage.startsWith("/") ? resolvedImage : `/${resolvedImage}`}`;
  const shareTitle = ogTitle || title;
  const shareDescription = ogDescription || description;
  const ogVideos = resolvedVideos(videos).map((video) => {
    const embed = youtubeEmbedUrl(video.id);
    return {
      url: embed,
      secureUrl: embed,
      type: "text/html",
      width: 1280,
      height: 720,
    };
  });
  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: url,
      languages: {
        "hi-IN": absolute("hi"),
        "en-IN": absolute("en"),
        "mr-IN": absolute("mr"),
        "x-default": absolute("hi"),
      },
    },
    openGraph: {
      title: shareTitle,
      description: shareDescription,
      url,
      siteName: siteName(locale),
      type: "article",
      locale: ogLocale,
      images: [
        {
          url: imageUrl,
          secureUrl: imageUrl,
          width: 1200,
          height: 630,
          alt: shareTitle,
        },
      ],
      ...(ogVideos.length > 0 ? { videos: ogVideos } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description: shareDescription,
      images: [imageUrl],
    },
    robots: {
      index,
      follow: true,
    },
  };
}
