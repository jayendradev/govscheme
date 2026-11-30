import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import BackButton from "@/components/BackButton";
import Disclaimer from "@/components/Disclaimer";
import ExamCard from "@/components/ExamCard";
import TopicArt, { coverPath } from "@/components/TopicArt";
import { examsInCategory, findExam, loadBaseCatalog, loadCatalog } from "@/lib/catalog";
import { formatReviewed } from "@/lib/format";
import { htmlLang, localizePath } from "@/lib/locale";
import { getLocale } from "@/lib/locale-server";
import { messages } from "@/lib/messages";
import { articleMeta, pageMetadata } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const catalog = await loadBaseCatalog();
  return catalog.exams.map((exam) => ({ slug: exam.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const t = messages(locale);
  const catalog = await loadCatalog();
  const exam = findExam(catalog, slug);
  if (!exam) return { title: t.examFallback };
  const seo = articleMeta(exam, locale);
  return pageMetadata({
    locale,
    path: `/pariksha/${exam.slug}/`,
    title: seo.title,
    description: seo.description,
    ogTitle: seo.ogTitle,
    ogDescription: seo.ogDescription,
    keywords: seo.keywords,
    index: seo.index,
    image: exam.image || coverPath(exam.category, exam.slug),
    ogLocale: t.ogLocale,
  });
}

export default async function ExamPage({ params }: Props) {
  const { slug } = await params;
  const locale = await getLocale();
  const t = messages(locale);
  const catalog = await loadCatalog();
  const exam = findExam(catalog, slug);
  if (!exam) notFound();
  const related = examsInCategory(catalog, exam.category)
    .filter((item) => item.slug !== exam.slug)
    .slice(0, 3);
  const seo = articleMeta(exam, locale);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: seo.title,
    url: `${SITE_URL}${localizePath(locale, `/pariksha/${exam.slug}/`)}`,
    description: seo.description,
    inLanguage: htmlLang(locale),
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
  };

  return (
    <div className="yb-shell yb-band">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="yb-detail">
        <BackButton fallback={localizePath(locale, "/pariksha/")} label={t.back} />
        <TopicArt topic={exam.category} scheme={exam.slug} image={exam.image} wide />
        <p className="yb-crumb">
          <Link href={localizePath(locale, "/pariksha/")}>{t.exams}</Link> / {exam.categoryLabel}
        </p>
        <span className="yb-pill">{exam.categoryLabel}</span>
        <h1>{exam.title}</h1>
        <p className="yb-meta">
          {exam.body} · {t.reviewed} {formatReviewed(exam.reviewed, locale)}
        </p>
        <p className="lead">{exam.summary}</p>
        <Disclaimer />
        <h2>{t.education}</h2>
        <p>{exam.education}</p>
        <h2>{t.ageRules}</h2>
        <ul>
          {exam.eligibility.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <h2>{t.pattern}</h2>
        <ul>
          {exam.pattern.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="yb-actions">
          <a className="yb-btn" href={exam.officialUrl} rel="noopener noreferrer">
            {t.officialSite(exam.officialName)}
          </a>
        </div>
      </article>
      {related.length > 0 && (
        <section className="yb-section">
          <div className="yb-section-head">
            <h2>{t.relatedExams}</h2>
          </div>
          <div className="yb-grid">
            {related.map((item) => (
              <ExamCard key={item.slug} exam={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
