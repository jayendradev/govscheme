import Link from "next/link";

import { localizePath } from "@/lib/locale";
import { getLocale } from "@/lib/locale-server";
import { messages } from "@/lib/messages";
import { SITE_NAME } from "@/lib/site";

export default async function SiteFooter() {
  const locale = await getLocale();
  const t = messages(locale);
  const href = (path: string) => localizePath(locale, path);

  return (
    <footer className="yb-footer">
      <div className="yb-shell">
        <p>
          <strong>{SITE_NAME}</strong> {t.footer}
        </p>
        <p>
          <Link href={href("/about/")}>{t.about}</Link>
          <Link href={href("/niti/")}>{t.policy}</Link>
          <Link href={href("/shartein/")}>{t.terms}</Link>
          <Link href={href("/sampark/")}>{t.contact}</Link>
          <Link href={href("/kendriya/")}>{t.centralSchemes}</Link>
          <Link href={href("/pariksha/")}>{t.exams}</Link>
        </p>
      </div>
    </footer>
  );
}
