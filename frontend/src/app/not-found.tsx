import type { Metadata } from "next";
import Link from "next/link";

import { localizePath } from "@/lib/locale";
import { getLocale } from "@/lib/locale-server";
import { messages } from "@/lib/messages";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = messages(locale);
  return pageMetadata({
    locale,
    path: "/",
    title: t.notFoundTitle,
    description: t.notFoundBody,
    ogLocale: t.ogLocale,
    index: false,
  });
}

export default async function NotFound() {
  const locale = await getLocale();
  const t = messages(locale);

  return (
    <div className="yb-shell yb-band">
      <article className="yb-detail">
        <h1>{t.notFoundTitle}</h1>
        <p>{t.notFoundBody}</p>
        <div className="yb-actions">
          <Link className="yb-btn" href={localizePath(locale, "/")}>
            {t.homePage}
          </Link>
          <Link className="yb-btn yb-btn-ghost" href={localizePath(locale, "/khoj/")}>
            {t.search}
          </Link>
        </div>
      </article>
    </div>
  );
}
