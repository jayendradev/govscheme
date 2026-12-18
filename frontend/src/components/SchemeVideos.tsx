import type { SchemeVideoText } from "@/lib/i18n-pack";

export type SchemeVideo = SchemeVideoText;

function youtubeId(url: string): string | null {
  const trimmed = url.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, "");
    if (host === "youtu.be") {
      const id = parsed.pathname.split("/").filter(Boolean)[0];
      return id || null;
    }
    if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
      if (parsed.pathname.startsWith("/shorts/")) {
        return parsed.pathname.split("/")[2] || null;
      }
      if (parsed.pathname.startsWith("/embed/")) {
        return parsed.pathname.split("/")[2] || null;
      }
      return parsed.searchParams.get("v");
    }
  } catch {
    return null;
  }
  return null;
}

function isShort(video: SchemeVideo): boolean {
  if (video.kind === "short") return true;
  if (video.kind === "video") return false;
  return /\/shorts\//i.test(video.url);
}

export default function SchemeVideos({
  videos,
  heading,
}: {
  videos: SchemeVideo[];
  heading: string;
}) {
  const items = videos
    .map((video) => {
      const id = youtubeId(video.url);
      if (!id) return null;
      return { ...video, id, short: isShort(video) };
    })
    .filter(Boolean) as Array<SchemeVideo & { id: string; short: boolean }>;

  if (items.length === 0) return null;

  const longs = items.filter((video) => !video.short);
  const shorts = items.filter((video) => video.short);

  return (
    <section className="yb-videos" aria-labelledby="scheme-videos-heading">
      <h2 id="scheme-videos-heading">{heading}</h2>
      {longs.length > 0 && (
        <div className={longs.length === 1 ? "yb-video-grid yb-video-grid-one" : "yb-video-grid"}>
          {longs.map((video) => (
            <VideoCard key={`${video.id}-${video.title}`} video={video} />
          ))}
        </div>
      )}
      {shorts.length > 0 && (
        <div
          className={
            shorts.length === 1
              ? "yb-video-grid yb-video-grid-shorts yb-video-grid-one"
              : shorts.length === 2
                ? "yb-video-grid yb-video-grid-shorts yb-video-grid-two"
                : "yb-video-grid yb-video-grid-shorts"
          }
        >
          {shorts.map((video) => (
            <VideoCard key={`${video.id}-${video.title}`} video={video} />
          ))}
        </div>
      )}
    </section>
  );
}

function VideoCard({ video }: { video: SchemeVideo & { id: string; short: boolean } }) {
  return (
    <figure className={video.short ? "yb-video yb-video-short" : "yb-video"}>
      <div className="yb-video-frame">
        <iframe
          src={`https://www.youtube.com/embed/${video.id}`}
          title={video.title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
      <figcaption>{video.title}</figcaption>
    </figure>
  );
}
