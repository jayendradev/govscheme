import Link from "next/link";

import BusinessInfo from "@/components/BusinessInfo";
import { localizePath } from "@/lib/locale";
import { getLocale } from "@/lib/locale-server";
import { messages } from "@/lib/messages";

export default async function SiteFooter() {
  const locale = await getLocale();
  const t = messages(locale);
  const href = (path: string) => localizePath(locale, path);

  return (
    <footer className="yb-footer">
      <div className="yb-shell">
        <BusinessInfo locale={locale} compact />
        <p className="yb-footer-links">
          <Link href={href("/about/")}>{t.about}</Link>
          <Link href={href("/sampadak/")}>{t.teamNav}</Link>
          <Link href={href("/niti/")}>{t.policy}</Link>
          <Link href={href("/asvikaran/")}>{t.disclaimerNav}</Link>
          <Link href={href("/gopniyata/")}>{t.privacyNav}</Link>
          <Link href={href("/shartein/")}>{t.terms}</Link>
          <Link href={href("/sampark/")}>{t.contact}</Link>
        </p>
      </div>
    </footer>
  );
}
