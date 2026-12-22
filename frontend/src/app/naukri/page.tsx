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
    path: "/naukri/",
    title: t.jobsTitle,
    description: t.jobsDescription,
    image: "/covers/cover-upsc.jpg",
    ogLocale: t.ogLocale,
  });
}

export default async function JobsPage() {
  const locale = await getLocale();
  const t = messages(locale);
  const catalog = await loadCatalog();
  const jobs = catalog.exams.filter((exam) => isJobExam(exam.category));

  return (
    <div className="yb-shell yb-band">
      <p className="yb-kicker">{t.jobsKicker}</p>
      <h1 className="yb-page-title">{t.jobsTitle}</h1>
      {jobs.length > 0 ? (
        <InfiniteSchemeGrid className="yb-grid mt-4" items={toExamCardItems(jobs, locale, t.jobsCardPlace)} />
      ) : (
        <p className="yb-lead">{t.jobsEmpty}</p>
      )}
    </div>
  );
}
