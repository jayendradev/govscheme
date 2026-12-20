import type { Metadata } from "next";
import { Fragment } from "react";

import BackButton from "@/components/BackButton";
import BusinessInfo from "@/components/BusinessInfo";
import { localizePath } from "@/lib/locale";
import { getLocale } from "@/lib/locale-server";
import { messages } from "@/lib/messages";
import { pageMetadata } from "@/lib/seo";
import { CONTACT_EMAIL, SITE_URL } from "@/lib/site";

function RichText({ text }: { text: string }) {
  const tokens = ["https://alertbrief.in/", "https://alertbrief.in", "AlertBrief.in", CONTACT_EMAIL];
  const pattern = new RegExp(`(${tokens.map((token) => token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`);
  return (
    <>
      {text.split(pattern).map((part, index) => {
        if (part === CONTACT_EMAIL) {
          return (
            <a key={index} href={`mailto:${CONTACT_EMAIL}`}>
              {part}
            </a>
          );
        }
        if (part === "https://alertbrief.in/" || part === "https://alertbrief.in" || part === "AlertBrief.in") {
          return (
            <a key={index} href={SITE_URL}>
              {part}
            </a>
          );
        }
        return <Fragment key={index}>{part}</Fragment>;
      })}
    </>
  );
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = messages(locale);
  return {
    ...pageMetadata({
      locale,
      path: "/sampark/",
      title: t.contactSeoTitle,
      description: t.contactDescription,
      ogTitle: t.contactSeoTitle,
      ogLocale: t.ogLocale,
    }),
    title: { absolute: t.contactSeoTitle },
  };
}

export default async function ContactPage() {
  const locale = await getLocale();
  const t = messages(locale);

  return (
    <div className="yb-shell yb-band">
      <article className="yb-detail">
        <BackButton fallback={localizePath(locale, "/")} label={t.back} />
        <h1>{t.contactTitle}</h1>
        <BusinessInfo locale={locale} />
        {t.contactLead.map((paragraph) => (
          <p key={paragraph}>
            <RichText text={paragraph} />
          </p>
        ))}
        {t.contactSections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>
                <RichText text={paragraph} />
              </p>
            ))}
            {section.items && (
              <ul>
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {section.after?.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}
      </article>
    </div>
  );
}
