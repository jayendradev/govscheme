import type { SchemeVideoText } from "@/lib/i18n-pack";
import { youtubeEmbedUrl, youtubeId, youtubeThumbUrl, youtubeWatchUrl } from "@/lib/youtube";

export type ResolvedVideo = SchemeVideoText & { id: string };

export function resolvedVideos(videos?: SchemeVideoText[]): ResolvedVideo[] {
  return (videos ?? []).flatMap((video) => {
    const id = youtubeId(video.url);
    return id ? [{ ...video, id }] : [];
  });
}

function uploadDate(reviewed: string): string {
  return /^\d{4}-\d{2}-\d{2}$/.test(reviewed) ? `${reviewed}T00:00:00+05:30` : reviewed;
}

export function videoJsonLd({
  videos,
  pageUrl,
  description,
  reviewed,
  inLanguage,
}: {
  videos?: SchemeVideoText[];
  pageUrl: string;
  description: string;
  reviewed: string;
  inLanguage: string;
}) {
  const items = resolvedVideos(videos);
  if (items.length === 0) return null;
  return items.map((video) => ({
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: video.title,
    description: `${video.title}. ${description}`.trim(),
    thumbnailUrl: youtubeThumbUrl(video.id),
    uploadDate: uploadDate(reviewed),
    embedUrl: youtubeEmbedUrl(video.id),
    contentUrl: youtubeWatchUrl(video.id),
    url: pageUrl,
    inLanguage,
    isFamilyFriendly: true,
  }));
}

export function sitemapVideos(videos: SchemeVideoText[] | undefined, description: string, reviewed: string) {
  return resolvedVideos(videos).map((video) => ({
    title: video.title,
    thumbnail_loc: youtubeThumbUrl(video.id),
    description: `${video.title}. ${description}`.trim(),
    player_loc: youtubeEmbedUrl(video.id),
    publication_date: uploadDate(reviewed),
    family_friendly: "yes" as const,
  }));
}
