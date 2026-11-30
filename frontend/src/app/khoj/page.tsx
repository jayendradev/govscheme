import type { Metadata } from "next";

import ExamCard from "@/components/ExamCard";
import SchemeCard from "@/components/SchemeCard";
import { loadCatalog, searchCatalog } from "@/lib/catalog";
import { localizePath } from "@/lib/locale";
import { getLocale } from "@/lib/locale-server";
import { messages } from "@/lib/messages";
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
  const query = q.trim();
  const result = searchCatalog(catalog, query);

  return (
    <div className="yb-shell yb-band">
      <h1 className="yb-page-title">{t.searchTitle}</h1>
      <form className="yb-search my-3" action={localizePath(locale, "/khoj/")} method="get" role="search">
        <label className="visually-hidden" htmlFor="q-page">
          {t.searchWord}
        </label>
        <input id="q-page" name="q" defaultValue={query} placeholder={t.searchPlaceholderPage} />
        <button type="submit">{t.search}</button>
      </form>
      {query ? (
        <p className="yb-meta">{t.searchCount(query, result.schemes.length, result.exams.length)}</p>
      ) : (
        <p className="yb-lead">{t.searchPrompt}</p>
      )}
      <div className="yb-grid mt-4">
        {result.schemes.map((scheme) => (
          <SchemeCard key={scheme.slug} scheme={scheme} />
        ))}
        {result.exams.map((exam) => (
          <ExamCard key={exam.slug} exam={exam} />
        ))}
      </div>
      {query && result.schemes.length === 0 && result.exams.length === 0 && <p className="yb-note">{t.searchEmpty}</p>}
    </div>
  );
}
