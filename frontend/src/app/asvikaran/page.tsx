import type { Metadata } from "next";

import BackButton from "@/components/BackButton";
import { localizePath } from "@/lib/locale";
import { getLocale } from "@/lib/locale-server";
import { messages } from "@/lib/messages";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = messages(locale);
  return {
    ...pageMetadata({
      locale,
      path: "/asvikaran/",
      title: t.disclaimerSeoTitle,
      description: t.disclaimerDescription,
      ogTitle: t.disclaimerSeoTitle,
      ogLocale: t.ogLocale,
    }),
    title: { absolute: t.disclaimerSeoTitle },
  };
}

export default async function DisclaimerPage() {
  const locale = await getLocale();
  const t = messages(locale);

  return (
    <div className="yb-shell yb-band">
      <article className="yb-detail">
        <BackButton fallback={localizePath(locale, "/")} label={t.back} />
        <h1>{t.disclaimerTitle}</h1>
        <p className="yb-meta">
          {t.disclaimerSite} <a href={SITE_URL}>AlertBrief.in</a>
        </p>
        <p className="yb-meta">{t.disclaimerDate}</p>
        {t.disclaimerParagraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </article>
    </div>
  );
}
