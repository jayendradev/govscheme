import type { Metadata } from "next";
import Link from "next/link";

import InfiniteSchemeGrid from "@/components/InfiniteSchemeGrid";
import { loadCatalog, orderedStates, stateSchemes } from "@/lib/catalog";
import { localizePath } from "@/lib/locale";
import { getLocale } from "@/lib/locale-server";
import { messages } from "@/lib/messages";
import { toSchemeCardItems } from "@/lib/scheme-cards";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = messages(locale);
  return pageMetadata({
    locale,
    path: "/rajya/",
    title: t.stateSchemes,
    description: t.statesDescription,
    image: "/covers/cover-rajya.jpg",
    ogLocale: t.ogLocale,
  });
}

export default async function StatesPage() {
  const locale = await getLocale();
  const t = messages(locale);
  const catalog = await loadCatalog();
  const schemes = stateSchemes(catalog);
  const covered = new Set(schemes.map((item) => item.stateSlug));

  return (
    <div className="yb-shell yb-band">
      <p className="yb-kicker">{t.statesKicker}</p>
      <h1 className="yb-page-title">{t.stateSchemes}</h1>
      <p className="yb-lead">{t.statesLead}</p>
      <div className="yb-chips my-4">
        {orderedStates(catalog).map((state) => (
          <Link
            key={state.slug}
            className="yb-state-chip"
            href={localizePath(locale, `/rajya/${state.slug}/`)}
            data-hot={covered.has(state.slug) ? "true" : "false"}
          >
            {state.label}
          </Link>
        ))}
      </div>
      <InfiniteSchemeGrid items={toSchemeCardItems(schemes, locale, t.center)} />
    </div>
  );
}
