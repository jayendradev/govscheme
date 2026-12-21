import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import BackButton from "@/components/BackButton";
import SchemeCard from "@/components/SchemeCard";
import SchemeVideos from "@/components/SchemeVideos";
import SubsidyEstimate from "@/components/SubsidyEstimate";
import TopicArt, { coverPath } from "@/components/TopicArt";
import { findScheme, loadBaseCatalog, loadCatalog, relatedSchemes } from "@/lib/catalog";
import { formatReviewed, isStaleReview } from "@/lib/format";
import type { Fact } from "@/lib/i18n-pack";
import { htmlLang, localizePath } from "@/lib/locale";
import { getLocale } from "@/lib/locale-server";
import { messages } from "@/lib/messages";
import { articleMeta, pageMetadata } from "@/lib/seo";
import { SITE_URL, siteName } from "@/lib/site";
import { videoJsonLd } from "@/lib/video-seo";

function FactList({ rows }: { rows: Fact[] }) {
  return (
    <dl className="yb-facts">
      {rows.map((row) => (
        <div key={row.label}>
          <dt>{row.label}</dt>
          <dd>{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const catalog = await loadBaseCatalog();
  return catalog.schemes.map((scheme) => ({ slug: scheme.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const t = messages(locale);
  const catalog = await loadCatalog();
  const scheme = findScheme(catalog, slug);
  if (!scheme) return { title: t.schemeFallback };
  const seo = articleMeta(scheme, locale);
  return pageMetadata({
    locale,
    path: `/yojana/${scheme.slug}/`,
    title: seo.title,
    description: seo.description,
    ogTitle: seo.ogTitle,
    ogDescription: seo.ogDescription,
    keywords: seo.keywords,
    index: seo.index,
    image: scheme.image || coverPath(scheme.category, scheme.slug),
    ogLocale: t.ogLocale,
    videos: scheme.videos,
  });
}

export default async function SchemePage({ params }: Props) {
  const { slug } = await params;
  const locale = await getLocale();
  const t = messages(locale);
  const catalog = await loadCatalog();
  const scheme = findScheme(catalog, slug);
  if (!scheme) notFound();
  const related = relatedSchemes(catalog, scheme);
  const place = scheme.level === "state" ? scheme.stateName : t.centralGov;
  const pageUrl = `${SITE_URL}${localizePath(locale, `/yojana/${scheme.slug}/`)}`;
  const seo = articleMeta(scheme, locale);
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
    about: {
      "@type": "GovernmentService",
      name: scheme.title,
      serviceOperator: { "@type": "GovernmentOrganization", name: scheme.ministry },
      url: scheme.officialUrl,
      areaServed: place,
    },
  };
  const faqLd = scheme.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: scheme.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      }
    : null;
  const videoLd = videoJsonLd({
    videos: scheme.videos,
    pageUrl,
    description: seo.description,
    reviewed: scheme.reviewed,
    inLanguage: htmlLang(locale),
  });
  const deep = Boolean(scheme.sections?.length);

  return (
    <div className="yb-shell yb-band">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {faqLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />}
      {videoLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoLd) }} />}
      <article className="yb-detail">
        <BackButton
          fallback={localizePath(locale, scheme.level === "state" ? `/rajya/${scheme.stateSlug}/` : "/kendriya/")}
          label={t.back}
        />
        <TopicArt topic={scheme.category} scheme={scheme.slug} image={scheme.image} wide />
        <p className="yb-crumb">
          <Link href={localizePath(locale, scheme.level === "state" ? `/rajya/${scheme.stateSlug}/` : "/kendriya/")}>{place}</Link>
          {" / "}
          <Link href={localizePath(locale, `/vishay/${scheme.category}/`)}>{scheme.categoryLabel}</Link>
        </p>
        <span className={`yb-pill${scheme.level === "state" ? " yb-pill-green" : ""}`}>
          {scheme.level === "state"
            ? `${place} · ${scheme.categoryLabel}`
            : scheme.pill || t.centralScheme}
        </span>
        <h1>{scheme.title}</h1>
        <p className="yb-meta">
          {scheme.ministry}
          {!isStaleReview(scheme.reviewed) && (
            <>
              {" · "}
              {t.reviewed} {formatReviewed(scheme.reviewed, locale)}
            </>
          )}
        </p>
        <p className="yb-byline">
          {t.bylineBefore}
          <Link href={localizePath(locale, "/sampadak/")}>{t.bylineTeam}</Link>
        </p>
        <p className="lead">{scheme.summary}</p>
        {scheme.overview && scheme.overview.length > 0 && (
          <>
            <h2>{t.overview}</h2>
            <FactList rows={scheme.overview} />
          </>
        )}
        {scheme.videos && scheme.videos.length > 0 && (
          <SchemeVideos videos={scheme.videos} heading={t.videos} />
        )}
        {scheme.estimate && scheme.estimate.length > 0 && (
          <SubsidyEstimate
            options={scheme.estimate}
            amountLabel={t.estimateAmount}
            resultLabel={t.estimateResult}
            note={t.estimateNote}
          />
        )}
        {scheme.sections?.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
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
            <h2>{t.benefits}</h2>
            <ul>
              {scheme.benefits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h2>{t.eligibility}</h2>
            <ul>
              {scheme.eligibility.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h2>{t.documents}</h2>
            <ul>
              {scheme.documents.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h2>{t.howToApply}</h2>
            <ul>
              {scheme.steps.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </>
        )}
        {scheme.cautions && scheme.cautions.length > 0 && (
          <>
            <h2>{t.caution}</h2>
            <ul>
              {scheme.cautions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </>
        )}
        {scheme.faqs && scheme.faqs.length > 0 && (
          <section className="yb-faq">
            <h2>{t.faq}</h2>
            {scheme.faqs.map((item) => (
              <div key={item.q}>
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </div>
            ))}
          </section>
        )}
        <div className="yb-actions">
          <a className="yb-btn" href={scheme.officialUrl} rel="noopener noreferrer">
            {t.officialPortal(scheme.officialName)}
          </a>
        </div>
        <p className="yb-byline yb-byline-end">
          {t.compiledBefore}
          <Link href={localizePath(locale, "/sampadak/")}>{t.bylineTeam}</Link>
          {t.compiledAfter}
        </p>
      </article>
      {related.length > 0 && (
        <section className="yb-section">
          <div className="yb-section-head">
            <h2>{t.relatedSchemes}</h2>
          </div>
          <div className="yb-grid">
            {related.map((item) => (
              <SchemeCard key={item.slug} scheme={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
