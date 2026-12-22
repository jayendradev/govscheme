import Link from "next/link";

import BackButton from "@/components/BackButton";
import ExamMonthCalendar from "@/components/ExamMonthCalendar";
import SchemeVideos from "@/components/SchemeVideos";
import TopicArt, { webpPath } from "@/components/TopicArt";
import type { Exam } from "@/lib/catalog";
import { examListPath } from "@/lib/exam-path";
import { formatReviewed, isStaleReview } from "@/lib/format";
import type { Fact, GuideSection } from "@/lib/i18n-pack";
import { htmlLang, localizePath, type Locale } from "@/lib/locale";
import type { Copy } from "@/lib/messages";
import { articleMeta } from "@/lib/seo";
import { SITE_URL, siteName } from "@/lib/site";
import { videoJsonLd } from "@/lib/video-seo";

function factHref(value: string): string | null {
  const href = value.trim();
  return /^https?:\/\//i.test(href) ? href : null;
}

function FactList({ rows }: { rows: Fact[] }) {
  return (
    <dl className="yb-facts">
      {rows.map((row) => {
        const href = factHref(row.value);
        return (
          <div key={row.label}>
            <dt>{row.label}</dt>
            <dd>
              {href ? (
                <a href={href} rel="noopener noreferrer">
                  {href.replace(/^https?:\/\//i, "")}
                </a>
              ) : (
                row.value
              )}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

function ArticleFigure({ src, alt }: { src: string; alt: string }) {
  const webp = webpPath(src);
  return (
    <figure className="yb-article-figure">
      <picture>
        {webp !== src ? <source srcSet={webp} type="image/webp" /> : null}
        <img src={src} alt={alt} loading="lazy" decoding="async" />
      </picture>
      {alt ? <figcaption>{alt}</figcaption> : null}
    </figure>
  );
}

function SectionMedia({ section }: { section: GuideSection }) {
  const gallery = section.images?.filter((item) => item.src) ?? [];
  return (
    <>
      {section.image ? <ArticleFigure src={section.image} alt={section.imageAlt || ""} /> : null}
      {gallery.length > 0 ? (
        <div className={gallery.length > 1 ? "yb-article-gallery" : undefined}>
          {gallery.map((item) => (
            <ArticleFigure key={item.src} src={item.src} alt={item.alt} />
          ))}
        </div>
      ) : null}
    </>
  );
}

export default function ExamArticle({
  exam,
  locale,
  t,
}: {
  exam: Exam;
  locale: Locale;
  t: Copy;
}) {
  const listPath = examListPath(exam.category);
  const listTitle = exam.category === "naukri" ? t.jobsTitle : t.examsTitle;
  const pageUrl = `${SITE_URL}${localizePath(locale, `${listPath}${exam.slug}/`)}`;
  const seo = articleMeta(exam, locale);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: seo.title,
    url: pageUrl,
    description: seo.description,
    inLanguage: htmlLang(locale),
    isPartOf: { "@type": "WebSite", name: siteName(locale), url: SITE_URL },
    author: {
      "@type": "Organization",
      name: t.bylineTeam,
      url: `${SITE_URL}${localizePath(locale, "/sampadak/")}`,
    },
  };
  const faqLd = exam.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: exam.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      }
    : null;
  const videoLd = videoJsonLd({
    videos: exam.videos,
    pageUrl,
    description: seo.description,
    reviewed: exam.reviewed,
    inLanguage: htmlLang(locale),
  });
  const deep = Boolean(exam.sections?.length);

  return (
    <div className="yb-shell yb-band">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {faqLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />}
      {videoLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoLd) }} />}
      <article className="yb-detail">
        <BackButton fallback={localizePath(locale, listPath)} label={t.back} />
        <TopicArt topic={exam.category} scheme={exam.slug} image={exam.image} wide />
        <p className="yb-crumb">
          <Link href={localizePath(locale, listPath)}>{listTitle}</Link>
        </p>
        <span className="yb-pill">{exam.categoryLabel}</span>
        <h1>{exam.title}</h1>
        <p className="yb-meta">
          {exam.officialName}
          {!isStaleReview(exam.reviewed) && (
            <>
              {" · "}
              {t.reviewed} {formatReviewed(exam.reviewed, locale)}
            </>
          )}
        </p>
        <p className="yb-byline">
          {t.bylineBefore}
          <Link href={localizePath(locale, "/sampadak/")}>{t.bylineTeam}</Link>
        </p>
        <p className="lead">{exam.summary}</p>
        {exam.overview && exam.overview.length > 0 && (
          <>
            <h2>{t.overview}</h2>
            <FactList rows={exam.overview} />
          </>
        )}
        {exam.videos && exam.videos.length > 0 && <SchemeVideos videos={exam.videos} heading={t.videos} />}
        {exam.calendarEvents && exam.calendarEvents.length > 0 && (
          <ExamMonthCalendar
            events={exam.calendarEvents}
            locale={locale}
            labels={{
              heading: t.examMonthCalendar,
              pending: t.examMonthPending,
              exam: t.examKindExam,
              result: t.examKindResult,
              deadline: t.examKindDeadline,
              tentative: t.examKindTentative,
            }}
          />
        )}
        {exam.sections?.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            <SectionMedia section={section} />
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.table && section.table.length > 0 && <FactList rows={section.table} />}
            {section.items && section.items.length > 0 && (
              <ul>
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
        {!deep && (
          <>
            {exam.education && (
              <>
                <h2>{t.overview}</h2>
                <p>{exam.education}</p>
              </>
            )}
            {exam.eligibility.length > 0 && (
              <>
                <h2>{t.eligibility}</h2>
                <ul>
                  {exam.eligibility.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </>
            )}
            {exam.pattern.length > 0 && (
              <>
                <h2>{t.benefits}</h2>
                <ul>
                  {exam.pattern.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </>
            )}
          </>
        )}
        {exam.cautions && exam.cautions.length > 0 && (
          <>
            <h2>{t.examNote}</h2>
            <ul>
              {exam.cautions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </>
        )}
        {exam.faqs && exam.faqs.length > 0 && (
          <section className="yb-faq">
            <h2>{t.faq}</h2>
            {exam.faqs.map((item) => (
              <div key={item.q}>
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </div>
            ))}
          </section>
        )}
        <div className="yb-actions">
          {exam.calendarUrl && (
            <a className="yb-btn" href={exam.calendarUrl} rel="noopener noreferrer">
              {t.examCalendar}
            </a>
          )}
          <a className="yb-btn" href={exam.officialUrl} rel="noopener noreferrer">
            {t.officialPortal(exam.officialName)}
          </a>
        </div>
        <p className="yb-byline yb-byline-end">
          {t.compiledBefore}
          <Link href={localizePath(locale, "/sampadak/")}>{t.bylineTeam}</Link>
          {t.compiledAfter}
        </p>
      </article>
    </div>
  );
}
