import Link from "next/link";

import ExamCard from "@/components/ExamCard";
import SchemeCard from "@/components/SchemeCard";
import TopicArt, { coverPath } from "@/components/TopicArt";
import {
  centralSchemes,
  featuredScheme,
  findScheme,
  loadCatalog,
  stateSchemes,
} from "@/lib/catalog";
import { formatReviewed } from "@/lib/format";
import { localizePath } from "@/lib/locale";
import { getLocale } from "@/lib/locale-server";
import { messages } from "@/lib/messages";
import { SITE_NAME } from "@/lib/site";

export default async function HomePage() {
  const locale = await getLocale();
  const t = messages(locale);
  const href = (path: string) => localizePath(locale, path);
  const sideBody = (item: { title: string; note: string; href: string }) => (
    <>
      <span className="yb-side-thumb">
        <img src={sideImage(item.href)} alt="" />
      </span>
      <span className="yb-side-copy">
        <strong>{item.title}</strong>
        <span className="yb-meta">{item.note}</span>
      </span>
    </>
  );
  const sideLink = (item: { title: string; note: string; href: string }) =>
    item.href.startsWith("http") ? (
      <a
        key={item.href}
        className="yb-exam-link"
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {sideBody(item)}
      </a>
    ) : (
      <Link key={item.href} className="yb-exam-link" href={href(item.href)}>
        {sideBody(item)}
      </Link>
    );
  const catalog = await loadCatalog();
  const lead = featuredScheme(catalog);
  const follow = findScheme(catalog, "ayushman-bharat");
  const statesWithSchemes = new Set(stateSchemes(catalog).map((item) => item.stateSlug));

  return (
    <div className="yb-shell">
      <header className="yb-band">
        <p className="yb-kicker">{SITE_NAME}</p>
        <h1>{t.homeTitle}</h1>
        <p className="yb-lead">{t.homeLead(formatReviewed(catalog.reviewed, locale))}</p>
      </header>

      <section className="yb-hero" aria-label={t.selectedLabel}>
        <div className="yb-hero-main">
          <Link className="yb-hero-card" href={href(`/yojana/${lead.slug}/`)}>
            <TopicArt topic={lead.category} scheme={lead.slug} image={lead.image} wide />
            <span className="yb-card-body">
              <span className="yb-pill">{t.centralPill(lead.categoryLabel)}</span>
              <h2>{lead.title}</h2>
              <p>{lead.summary}</p>
              <p className="yb-meta mt-auto mb-0">{lead.ministry}</p>
            </span>
          </Link>
          {follow && follow.slug !== lead.slug && (
            <article className="yb-panel yb-follow-card">
              <TopicArt topic={follow.category} scheme={follow.slug} image={follow.image} wide />
              <div className="yb-follow-body">
              <p className="yb-crumb">
                <Link href={href("/kendriya/")}>{t.centralGov}</Link>
                {" / "}
                <Link href={href(`/vishay/${follow.category}/`)}>{follow.categoryLabel}</Link>
              </p>
              <span className="yb-pill">{t.centralScheme}</span>
              <h2>
                <Link href={href(`/yojana/${follow.slug}/`)}>{follow.title}</Link>
              </h2>
              <p className="yb-meta">
                {t.reviewed} {formatReviewed(follow.reviewed, locale)}
              </p>
              <p>{follow.summary}</p>
              <p className="yb-meta yb-follow-ministry mb-0">{follow.ministry}</p>
              </div>
            </article>
          )}
        </div>
        <div className="yb-side">
          <article className="yb-panel">
            <h2>{t.currentEvents.heading}</h2>
            {t.currentEvents.items.map(sideLink)}
          </article>
          <article className="yb-panel">
            <h2>{t.majorSchemes.heading}</h2>
            {t.majorSchemes.items.map(sideLink)}
          </article>
        </div>
      </section>

      {catalog.schemes.some((item) => item.sections?.length) && (
        <section className="yb-section" aria-labelledby="guide-heading">
          <div className="yb-section-head">
            <h2 id="guide-heading">{t.guideKicker}</h2>
          </div>
          <div className="yb-guide">
            {catalog.schemes
              .filter((item) => item.sections?.length)
              .slice(0, 2)
              .map((scheme) => (
                <article key={scheme.slug} className="yb-panel yb-guide-card">
                  <TopicArt topic={scheme.category} scheme={scheme.slug} image={scheme.image} wide />
                  <div className="yb-guide-body">
                  <p className="yb-kicker">
                    {scheme.stateName || t.centralGov} · {scheme.categoryLabel}
                  </p>
                  <h3>
                    <Link href={href(`/yojana/${scheme.slug}/`)}>{scheme.title}</Link>
                  </h3>
                  <p>{scheme.summary}</p>
                  {scheme.overview && <FactRows rows={scheme.overview.slice(0, 4)} />}
                  <Link href={href(`/yojana/${scheme.slug}/`)}>{t.readGuide}</Link>
                  </div>
                </article>
              ))}
          </div>
        </section>
      )}

      <section className="yb-section" aria-labelledby="central-heading">
        <div className="yb-section-head">
          <h2 id="central-heading">{t.centralSchemes}</h2>
          <Link href={href("/kendriya/")}>{t.seeAll}</Link>
        </div>
        <div className="yb-grid">
          {centralSchemes(catalog)
            .filter((scheme) => scheme.slug !== lead.slug && scheme.slug !== follow?.slug)
            .slice(0, 6)
            .map((scheme) => (
              <SchemeCard key={scheme.slug} scheme={scheme} />
            ))}
        </div>
      </section>

      <section className="yb-section" aria-labelledby="state-heading">
        <div className="yb-section-head">
          <h2 id="state-heading">{t.stateSchemes}</h2>
          <Link href={href("/rajya/")}>{t.chooseState}</Link>
        </div>
        <div className="yb-grid">
          {stateSchemes(catalog)
            .slice(0, 6)
            .map((scheme) => (
              <SchemeCard key={scheme.slug} scheme={scheme} />
            ))}
        </div>
      </section>

      <section className="yb-section" aria-labelledby="exam-heading">
        <div className="yb-section-head">
          <h2 id="exam-heading">{t.examSection}</h2>
          <Link href={href("/pariksha/")}>{t.allExams}</Link>
        </div>
        <div className="yb-grid">
          {catalog.exams.slice(0, 6).map((item) => (
            <ExamCard key={item.slug} exam={item} />
          ))}
        </div>
      </section>

      <section className="yb-section" aria-labelledby="chip-heading">
        <div className="yb-section-head">
          <h2 id="chip-heading">{t.topicsAndStates}</h2>
        </div>
        <div className="yb-chips mb-3">
          {catalog.categories.map((category) => (
            <Link key={category.slug} className="yb-cat-chip" href={href(`/vishay/${category.slug}/`)}>
              {category.label}
            </Link>
          ))}
        </div>
        <div className="yb-chips">
          {catalog.states
            .filter((state) => statesWithSchemes.has(state.slug))
            .map((state) => (
              <Link key={state.slug} className="yb-state-chip" href={href(`/rajya/${state.slug}/`)} data-hot="true">
                {state.label}
              </Link>
            ))}
        </div>
      </section>

      <section className="yb-section" aria-labelledby="about-heading">
        <div className="yb-section-head">
          <h2 id="about-heading">{t.homeAboutTitle}</h2>
          <Link href={href("/about/")}>{t.about}</Link>
        </div>
        <p className="yb-lead">{t.homeAbout}</p>
        <div className="yb-home-faq">
          {t.homeFaq.map((item) => (
            <article key={item.q}>
              <h3>{item.q}</h3>
              <p className="mb-0">{item.a}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

const sideCovers: Record<string, string> = {
  "https://voters.eci.gov.in/": "/covers/cover-suraksha.jpg",
  "https://censusindia.gov.in/": "/covers/cover-rajya.jpg",
  "https://pmvbry.labour.gov.in/": "/covers/cover-rozgar.jpg",
  "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2286584": "/covers/cover-shiksha.jpg",
  "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2254633": "/covers/cover-vitt.jpg",
  "https://www.meity.gov.in/": "/covers/cover-urja.jpg",
};

function sideImage(path: string) {
  if (sideCovers[path]) return sideCovers[path];
  const slug = path.match(/^\/yojana\/([^/]+)\/$/)?.[1];
  return slug ? coverPath("rajya", slug) : "/covers/cover-rajya.jpg";
}

function FactRows({ rows }: { rows: { label: string; value: string }[] }) {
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
