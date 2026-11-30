import type { Metadata } from "next";

import { getLocale } from "@/lib/locale-server";
import { messages } from "@/lib/messages";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = messages(locale);
  return pageMetadata({
    locale,
    path: "/about/",
    title: t.aboutTitle,
    description: t.aboutDescription,
    ogLocale: t.ogLocale,
  });
}

export default async function AboutPage() {
  const t = messages(await getLocale());

  return (
    <div className="yb-shell yb-band">
      <article className="yb-detail">
        <h1>{t.aboutTitle}</h1>
        <p>{t.aboutLead}</p>
        {t.aboutSections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            <p>{section.body}</p>
          </section>
        ))}
      </article>
    </div>
  );
}
