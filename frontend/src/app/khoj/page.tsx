import type { Metadata } from "next";

import InfiniteSchemeGrid from "@/components/InfiniteSchemeGrid";
import SearchForm from "@/components/SearchForm";
import { loadCatalog, searchCatalog } from "@/lib/catalog";
import { clipSearchQuery } from "@/lib/search-query";
import { localizePath } from "@/lib/locale";
import { getLocale } from "@/lib/locale-server";
import { messages } from "@/lib/messages";
import { toExamCardItems, toSchemeCardItems } from "@/lib/scheme-cards";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = messages(locale);
  return pageMetadata({
    locale,
    path: "/khoj/",
    title: t.searchTitle,
    description: t.searchDescription,
    ogLocale: t.ogLocale,
    index: false,
  });
}

type Props = { searchParams: Promise<{ q?: string }> };

export default async function SearchPage({ searchParams }: Props) {
  const { q = "" } = await searchParams;
  const locale = await getLocale();
  const t = messages(locale);
  const catalog = await loadCatalog();
  const query = clipSearchQuery(q);
  const result = searchCatalog(catalog, query);
  const schemes = query ? result.schemes : [];
  const exams = query ? result.exams : [];
  const total = schemes.length + exams.length;

  return (
    <div className="yb-shell yb-band">
      <h1 className="yb-page-title">{t.searchTitle}</h1>
      <SearchForm
        className="yb-search my-3"
        action={localizePath(locale, "/khoj/")}
        id="q-page"
        label={t.searchWord}
        placeholder={t.searchPlaceholderPage}
        defaultValue={query}
        buttonLabel={t.search}
      />
      {query ? (
        <p className="yb-meta">{t.searchCount(query, total)}</p>
      ) : (
        <p className="yb-lead">{t.searchPrompt}</p>
      )}
      {exams.length > 0 ? (
        <InfiniteSchemeGrid className="yb-grid mt-4" items={toExamCardItems(exams, locale, t.examCardPlace)} />
      ) : null}
      {schemes.length > 0 ? (
        <InfiniteSchemeGrid className="yb-grid mt-4" items={toSchemeCardItems(schemes, locale, t.center)} />
      ) : null}
      {query && total === 0 && <p className="yb-note">{t.searchEmpty}</p>}
    </div>
  );
}
