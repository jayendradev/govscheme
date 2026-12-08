import type { Metadata } from "next";

import InfiniteSchemeGrid from "@/components/InfiniteSchemeGrid";
import { centralSchemes, loadCatalog } from "@/lib/catalog";
import { getLocale } from "@/lib/locale-server";
import { messages } from "@/lib/messages";
import { toSchemeCardItems } from "@/lib/scheme-cards";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = messages(locale);
  return pageMetadata({
    locale,
    path: "/kendriya/",
    title: t.centralSchemes,
    description: t.centralDescription,
    image: "/covers/cover-krishi.jpg",
    ogLocale: t.ogLocale,
  });
}

export default async function CentralPage() {
  const locale = await getLocale();
  const t = messages(locale);
  const catalog = await loadCatalog();
  const schemes = centralSchemes(catalog);

  return (
    <div className="yb-shell yb-band">
      <p className="yb-kicker">{t.centralKicker}</p>
      <h1 className="yb-page-title">{t.centralSchemes}</h1>
      <p className="yb-lead">{t.centralLead(schemes.length)}</p>
      <InfiniteSchemeGrid className="yb-grid mt-4" items={toSchemeCardItems(schemes, locale, t.center)} />
    </div>
  );
}
