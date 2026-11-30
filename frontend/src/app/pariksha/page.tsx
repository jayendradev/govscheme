import type { Metadata } from "next";
import Link from "next/link";

import ExamCard from "@/components/ExamCard";
import { loadCatalog } from "@/lib/catalog";
import { localizePath } from "@/lib/locale";
import { getLocale } from "@/lib/locale-server";
import { messages } from "@/lib/messages";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = messages(locale);
  return pageMetadata({
    locale,
    path: "/pariksha/",
    title: t.examTitle,
    description: t.examDescription,
    image: "/covers/cover-upsc.jpg",
    ogLocale: t.ogLocale,
  });
}

export default async function ExamsPage() {
  const locale = await getLocale();
  const t = messages(locale);
  const catalog = await loadCatalog();

  return (
    <div className="yb-shell yb-band">
      <p className="yb-kicker">{t.examKicker}</p>
      <h1 className="yb-page-title">{t.examTitle}</h1>
      <p className="yb-lead">{t.examLead}</p>
      <div className="yb-chips my-4">
        {catalog.examCategories.map((category) => (
          <Link key={category.slug} className="yb-cat-chip" href={localizePath(locale, `/pariksha/#${category.slug}`)}>
            {category.label}
          </Link>
        ))}
      </div>
      {catalog.examCategories.map((category) => {
        const exams = catalog.exams.filter((exam) => exam.category === category.slug);
        if (exams.length === 0) return null;
        return (
          <section key={category.slug} id={category.slug} className="yb-section">
            <div className="yb-section-head">
              <h2>{category.label}</h2>
            </div>
            <div className="yb-grid">
              {exams.map((exam) => (
                <ExamCard key={exam.slug} exam={exam} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
