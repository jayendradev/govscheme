import Link from "next/link";

import { localizePath, type Locale } from "@/lib/locale";
import { messages } from "@/lib/messages";
import { LEGAL_BUSINESS_NAME, SITE_URL } from "@/lib/site";

export default function BusinessInfo({
  locale,
  compact = false,
}: {
  locale: Locale;
  compact?: boolean;
}) {
  const t = messages(locale);
  const Heading = compact ? "p" : "h2";
  const headingId = compact ? "footer-business-info-heading" : "business-info-heading";

  return (
    <section className={compact ? "yb-footer-note" : "yb-business"} aria-labelledby={headingId}>
      <Heading id={headingId} className={compact ? "yb-footer-note-title" : undefined}>
        {t.businessInfoHeading}
      </Heading>
      <p>{`AlertBrief is operated by ${LEGAL_BUSINESS_NAME}, a Sole Proprietorship business.`}</p>
      {t.businessInfoLocal ? <p>{t.businessInfoLocal}</p> : null}
      <p>
        {t.businessInfoWebsite} <a href={`${SITE_URL}/`}>{SITE_URL}</a>
      </p>
      <p>
        {t.businessInfoContactBefore} <Link href={localizePath(locale, "/sampark/")}>{t.contact}</Link>
        {t.businessInfoContactAfter ? ` ${t.businessInfoContactAfter}` : null}
      </p>
    </section>
  );
}
