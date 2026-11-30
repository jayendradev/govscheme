import type { Metadata } from "next";

import { getLocale } from "@/lib/locale-server";
import { messages } from "@/lib/messages";
import { pageMetadata } from "@/lib/seo";
import { CONTACT_EMAIL } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = messages(locale);
  return pageMetadata({
    locale,
    path: "/sampark/",
    title: t.contactTitle,
    description: t.contactDescription,
    ogLocale: t.ogLocale,
  });
}

export default async function ContactPage() {
  const t = messages(await getLocale());

  return (
    <div className="yb-shell yb-band">
      <article className="yb-detail">
        <h1>{t.contactTitle}</h1>
        <p>{t.contactLead}</p>
        <p>
          {t.emailLabel}: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
        <form className="yb-field" action={`mailto:${CONTACT_EMAIL}`} method="post" encType="text/plain">
          <label className="form-label" htmlFor="name">
            {t.name}
          </label>
          <input id="name" name="name" required />
          <label className="form-label mt-3" htmlFor="message">
            {t.message}
          </label>
          <textarea id="message" name="message" rows={5} required />
          <button className="mt-3" type="submit">
            {t.openEmail}
          </button>
        </form>
      </article>
    </div>
  );
}
