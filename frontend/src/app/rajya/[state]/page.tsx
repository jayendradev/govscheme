import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import InfiniteSchemeGrid from "@/components/InfiniteSchemeGrid";
import { findState, loadBaseCatalog, loadCatalog, schemesForState } from "@/lib/catalog";
import { localizePath } from "@/lib/locale";
import { getLocale } from "@/lib/locale-server";
import { messages } from "@/lib/messages";
import { toSchemeCardItems } from "@/lib/scheme-cards";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ state: string }> };

export async function generateStaticParams() {
  const catalog = await loadBaseCatalog();
  return catalog.states.map((state) => ({ state: state.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state: slug } = await params;
  const locale = await getLocale();
  const t = messages(locale);
  const catalog = await loadCatalog();
  const state = findState(catalog, slug);
  if (!state) return { title: t.stateFallbackTitle };
  return pageMetadata({
    locale,
    path: `/rajya/${state.slug}/`,
    title: t.stateTitle(state.label),
    description: t.stateDescription(state.label),
    image: "/covers/cover-rajya.jpg",
    ogLocale: t.ogLocale,
  });
}

export default async function StatePage({ params }: Props) {
  const { state: slug } = await params;
  const locale = await getLocale();
  const t = messages(locale);
  const catalog = await loadCatalog();
  const state = findState(catalog, slug);
  if (!state) notFound();
  const schemes = schemesForState(catalog, state.slug);

  return (
    <div className="yb-shell yb-band">
      <p className="yb-crumb">
        <Link href={localizePath(locale, "/rajya/")}>{t.stateSchemes}</Link> / {state.label}
      </p>
      <h1 className="yb-page-title">{t.stateTitle(state.label)}</h1>
      {schemes.length === 0 ? (
        <div className="yb-empty yb-note">
          <p>{t.stateMissing(state.label)}</p>
          <Link href={localizePath(locale, "/kendriya/")}>{t.seeCentral}</Link>
        </div>
      ) : (
        <InfiniteSchemeGrid className="yb-grid mt-4" items={toSchemeCardItems(schemes, locale, t.center)} />
      )}
    </div>
  );
}
