import type { Metadata } from "next";

import BackButton from "@/components/BackButton";
import { localizePath } from "@/lib/locale";
import { getLocale } from "@/lib/locale-server";
import { messages } from "@/lib/messages";
import { pageMetadata } from "@/lib/seo";
import { CONTACT_EMAIL, SITE_URL } from "@/lib/site";

function withEmail(text: string) {
  const index = text.indexOf(CONTACT_EMAIL);
  if (index === -1) return text;
  return (
    <>
      {text.slice(0, index)}
      <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      {text.slice(index + CONTACT_EMAIL.length)}
    </>
  );
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = messages(locale);
  return {
    ...pageMetadata({
      locale,
      path: "/niti/",
      title: t.policySeoTitle,
      description: t.policyDescription,
      ogTitle: t.policySeoTitle,
      ogLocale: t.ogLocale,
    }),
    title: { absolute: t.policySeoTitle },
  };
}

export default async function PolicyPage() {
  const locale = await getLocale();
  const t = messages(locale);

  return (
    <div className="yb-shell yb-band">
      <article className="yb-detail">
        <BackButton fallback={localizePath(locale, "/")} label={t.back} />
        <h1>{t.policyTitle}</h1>
        <p className="yb-meta">
          {t.policySite}{" "}
          <a href={SITE_URL}>AlertBrief.in</a>
        </p>
        <p className="yb-meta">{t.policyDate}</p>
        <p>{t.policyLead}</p>
        {t.policySections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{withEmail(paragraph)}</p>
            ))}
          </section>
        ))}
      </article>
    </div>
  );
}
