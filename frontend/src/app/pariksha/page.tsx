import type { Metadata } from "next";

import InfiniteSchemeGrid from "@/components/InfiniteSchemeGrid";
import { loadCatalog } from "@/lib/catalog";
import { isJobExam } from "@/lib/exam-path";
import { getLocale } from "@/lib/locale-server";
import { messages } from "@/lib/messages";
import { toExamCardItems } from "@/lib/scheme-cards";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = messages(locale);
  return pageMetadata({
    locale,
    path: "/pariksha/",
    title: t.examsTitle,
    description: t.examsDescription,
    image: "/covers/cover-pravesh.jpg",
    ogLocale: t.ogLocale,
  });
}

export default async function ExamsPage() {
  const locale = await getLocale();
  const t = messages(locale);
  const catalog = await loadCatalog();
  const exams = catalog.exams.filter((exam) => !isJobExam(exam.category));

  return (
    <div className="yb-shell yb-band">
      <p className="yb-kicker">{t.examsKicker}</p>
      <h1 className="yb-page-title">{t.examsTitle}</h1>
      <InfiniteSchemeGrid className="yb-grid mt-4" items={toExamCardItems(exams, locale, t.examCardPlace)} />
    </div>
  );
}
