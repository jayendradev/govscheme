import Link from "next/link";

import TopicArt from "@/components/TopicArt";
import type { Scheme } from "@/lib/catalog";
import { localizePath } from "@/lib/locale";
import { getLocale } from "@/lib/locale-server";
import { messages } from "@/lib/messages";

export default async function SchemeCard({ scheme }: { scheme: Scheme }) {
  const locale = await getLocale();
  const t = messages(locale);
  const place = scheme.level === "state" ? scheme.stateName : t.center;

  return (
    <Link className="yb-card" href={localizePath(locale, `/yojana/${scheme.slug}/`)}>
      <TopicArt topic={scheme.category} scheme={scheme.slug} image={scheme.image} />
      <span className="yb-card-body">
        <span className={`yb-pill${scheme.level === "state" ? " yb-pill-green" : ""}`}>
          {place} · {scheme.categoryLabel}
        </span>
        <h3>{scheme.title}</h3>
        <p>{scheme.summary}</p>
      </span>
    </Link>
  );
}
