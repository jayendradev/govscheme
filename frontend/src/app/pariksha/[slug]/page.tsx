import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import ExamArticle from "@/components/ExamArticle";
import { coverPath } from "@/components/TopicArt";
import { findExam, loadBaseCatalog, loadCatalog } from "@/lib/catalog";
import { examArticlePath, isJobExam } from "@/lib/exam-path";
import { localizePath } from "@/lib/locale";
import { getLocale } from "@/lib/locale-server";
import { messages } from "@/lib/messages";
import { articleMeta, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const catalog = await loadBaseCatalog();
  return catalog.exams.filter((exam) => !isJobExam(exam.category)).map((exam) => ({ slug: exam.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const t = messages(locale);
  const catalog = await loadCatalog();
  const exam = findExam(catalog, slug);
  if (exam && isJobExam(exam.category)) redirect(localizePath(locale, examArticlePath(exam)));
  if (!exam) return { title: t.examFallback };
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

export default async function ExamPage({ params }: Props) {
  const { slug } = await params;
  const locale = await getLocale();
  const t = messages(locale);
  const catalog = await loadCatalog();
  const exam = findExam(catalog, slug);
  if (!exam) notFound();
  if (isJobExam(exam.category)) redirect(localizePath(locale, examArticlePath(exam)));
  return <ExamArticle exam={exam} locale={locale} t={t} />;
}
