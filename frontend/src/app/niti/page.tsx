import type { Metadata } from "next";

import BackButton from "@/components/BackButton";
import { localizePath } from "@/lib/locale";
import { getLocale } from "@/lib/locale-server";
import { messages } from "@/lib/messages";
import { pageMetadata } from "@/lib/seo";
import { CONTACT_EMAIL } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = messages(locale);
  return pageMetadata({
    locale,
    path: "/niti/",
    title: t.policyTitle,
    description: t.policyDescription,
    ogLocale: t.ogLocale,
  });
}

export default async function PolicyPage() {
  const locale = await getLocale();
  const t = messages(locale);

  return (
    <div className="yb-shell yb-band">
      <article className="yb-detail">
        <BackButton fallback={localizePath(locale, "/")} label={t.back} />
        <h1>{t.policyTitle}</h1>
        <p className="yb-meta">{t.policyDate}</p>
        <h2>{t.policySections[0].heading}</h2>
        <p>{t.policySections[0].body}</p>
        <h2>{t.policySections[1].heading}</h2>
        <p>{t.policySections[1].body}</p>
        <h2>{t.corrections}</h2>
        <p>
          {t.policyFixBefore} <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          {t.policyFixAfter}
        </p>
        <h2>{t.policySections[2].heading}</h2>
        <p>{t.policySections[2].body}</p>
      </article>
    </div>
  );
}
