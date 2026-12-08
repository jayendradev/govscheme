import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import InfiniteSchemeGrid from "@/components/InfiniteSchemeGrid";
import { coverPath } from "@/components/TopicArt";
import { findCategory, loadBaseCatalog, loadCatalog, schemesInCategory } from "@/lib/catalog";
import { localizePath } from "@/lib/locale";
import { getLocale } from "@/lib/locale-server";
import { messages } from "@/lib/messages";
import { toSchemeCardItems } from "@/lib/scheme-cards";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const catalog = await loadBaseCatalog();
  return catalog.categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const t = messages(locale);
  const catalog = await loadCatalog();
  const category = findCategory(catalog, slug);
  if (!category) return { title: t.topicFallback };
  return pageMetadata({
    locale,
    path: `/vishay/${category.slug}/`,
    title: t.categoryTitle(category.label),
    description: t.categoryDescription(category.label),
    image: coverPath(category.slug),
    ogLocale: t.ogLocale,
  });
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const locale = await getLocale();
  const t = messages(locale);
  const catalog = await loadCatalog();
  const category = findCategory(catalog, slug);
  if (!category) notFound();
  const schemes = schemesInCategory(catalog, category.slug);

  return (
    <div className="yb-shell yb-band">
      <p className="yb-crumb">
        <Link href={localizePath(locale, "/")}>{t.homeCrumb}</Link> / {category.label}
      </p>
      <h1 className="yb-page-title">{t.categoryTitle(category.label)}</h1>
      {schemes.length === 0 ? (
        <p className="yb-note">{t.categoryEmpty}</p>
      ) : (
        <InfiniteSchemeGrid className="yb-grid mt-4" items={toSchemeCardItems(schemes, locale, t.center)} />
      )}
    </div>
  );
}
