import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";

import BackButton from "@/components/BackButton";
import BusinessInfo from "@/components/BusinessInfo";
import { localizePath } from "@/lib/locale";
import { getLocale } from "@/lib/locale-server";
import { messages } from "@/lib/messages";
import { pageMetadata } from "@/lib/seo";
import { CONTACT_EMAIL, SITE_URL } from "@/lib/site";

function RichText({
  text,
  policyHref,
  policyLabel,
}: {
  text: string;
  policyHref: string;
  policyLabel: string;
}) {
  const tokens = ["https://alertbrief.in/", "https://alertbrief.in", "AlertBrief.in", CONTACT_EMAIL, policyLabel];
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
        if (part === policyLabel) {
          return (
            <Link key={index} href={policyHref}>
              {part}
            </Link>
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
      path: "/about/",
      title: t.aboutSeoTitle,
      description: t.aboutDescription,
      ogTitle: t.aboutSeoTitle,
      ogLocale: t.ogLocale,
    }),
    title: { absolute: t.aboutSeoTitle },
  };
}

export default async function AboutPage() {
  const locale = await getLocale();
  const t = messages(locale);

  return (
    <div className="yb-shell yb-band">
      <article className="yb-detail">
        <BackButton fallback={localizePath(locale, "/")} label={t.back} />
        <h1>{t.aboutTitle}</h1>
        <BusinessInfo locale={locale} />
        {t.aboutLead.map((paragraph) => (
          <p key={paragraph}>
            <RichText text={paragraph} policyHref={localizePath(locale, "/niti/")} policyLabel={t.policy} />
          </p>
        ))}
        {t.aboutSections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>
                <RichText text={paragraph} policyHref={localizePath(locale, "/niti/")} policyLabel={t.policy} />
              </p>
            ))}
            {section.items && (
              <ul>
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </article>
    </div>
  );
}
