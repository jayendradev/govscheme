import type { Metadata } from "next";
import { notFound } from "next/navigation";

import ExamArticle from "@/components/ExamArticle";
import { coverPath } from "@/components/TopicArt";
import { findExam, loadBaseCatalog, loadCatalog } from "@/lib/catalog";
import { examArticlePath, isJobExam } from "@/lib/exam-path";
import { getLocale } from "@/lib/locale-server";
import { messages } from "@/lib/messages";
import { articleMeta, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const catalog = await loadBaseCatalog();
  const params = catalog.exams.filter((exam) => isJobExam(exam.category)).map((exam) => ({ slug: exam.slug }));
  // Production Next.js returns 500 for this route when no job slugs exist yet.
  return params.length > 0 ? params : [{ slug: "__placeholder__" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const t = messages(locale);
  const catalog = await loadCatalog();
  const exam = findExam(catalog, slug);
  if (!exam || !isJobExam(exam.category)) return { title: t.jobsFallback };
  const seo = articleMeta(exam, locale);
  return pageMetadata({
    locale,
    path: examArticlePath(exam),
    title: seo.title,
    description: seo.description,
    ogTitle: seo.ogTitle,
    ogDescription: seo.ogDescription,
    keywords: seo.keywords,
    index: seo.index,
    image: exam.image || coverPath(exam.category, exam.slug),
    ogLocale: t.ogLocale,
    videos: exam.videos,
  });
}

export default async function JobArticlePage({ params }: Props) {
  const { slug } = await params;
  const locale = await getLocale();
  const t = messages(locale);
  const catalog = await loadCatalog();
  const exam = findExam(catalog, slug);
  if (!exam || !isJobExam(exam.category)) notFound();
  return <ExamArticle exam={exam} locale={locale} t={t} />;
}
