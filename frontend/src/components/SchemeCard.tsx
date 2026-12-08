import SchemeCardLink from "@/components/SchemeCardLink";
import type { Scheme } from "@/lib/catalog";
import { getLocale } from "@/lib/locale-server";
import { messages } from "@/lib/messages";
import { toSchemeCardItem } from "@/lib/scheme-cards";

export default async function SchemeCard({ scheme }: { scheme: Scheme }) {
  const locale = await getLocale();
  const t = messages(locale);
  return <SchemeCardLink item={toSchemeCardItem(scheme, locale, t.center)} />;
}
