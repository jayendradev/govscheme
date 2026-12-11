import Link from "next/link";

import InfiniteSchemeGrid from "@/components/InfiniteSchemeGrid";
import SchemeCard from "@/components/SchemeCard";
import TopicArt, { coverPath, webpPath } from "@/components/TopicArt";
import {
  type Scheme,
  centralSchemes,
  findScheme,
  homeHeroScheme,
  loadCatalog,
  schemeFromYojanaHref,
  orderedStates,
  stateSchemes,
} from "@/lib/catalog";
import { formatReviewed, isStaleReview } from "@/lib/format";
import { loadHeadlines } from "@/lib/headlines";
import { localizePath } from "@/lib/locale";
import { getLocale } from "@/lib/locale-server";
import { messages } from "@/lib/messages";
import { toSchemeCardItems } from "@/lib/scheme-cards";
import { siteName } from "@/lib/site";

// Short TTL so admin Hero / सुर्खी changes show without waiting on a long disk cache.
export const revalidate = 60;

export default async function HomePage() {
  const locale = await getLocale();
  const t = messages(locale);
  const href = (path: string) => localizePath(locale, path);
  const sideBody = (item: { title: string; note: string; href: string }) => (
    <>
      <span className="yb-side-thumb">
        <picture>
          <source srcSet={webpPath(sideImage(item.href))} type="image/webp" />
          <img src={sideImage(item.href)} alt="" loading="lazy" decoding="async" width={72} height={72} />
        </picture>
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
  const headlines = await loadHeadlines(locale);
  const hero1Href = headlines?.find((item) => item.slot === "hero1")?.href || "";
  const hero2Href = headlines?.find((item) => item.slot === "hero2")?.href || "";
  const heroHrefs = new Set(
    [hero1Href, hero2Href].map((href) => href.replace(/\/$/, "")).filter(Boolean),
  );
  const uniqueByHref = <T extends { href: string }>(rows: T[]) => {
    const seen = new Set<string>();
    return rows.filter((item) => {
      const key = item.href.replace(/\/$/, "");
      if (!key || seen.has(key) || heroHrefs.has(key)) return false;
      seen.add(key);
      return true;
    });
  };
  const events = uniqueByHref(
    (headlines ?? t.currentEvents.items.map((item) => ({ ...item, slot: "side" as const }))).filter(
      (item) => item.slot === "side",
    ),
  );
  const majorRows = uniqueByHref(headlines?.filter((item) => item.slot === "major") ?? []);
  const majorItems = majorRows.length > 0 ? majorRows : uniqueByHref(t.majorSchemes.items);
  const gridSchemes = (slot: "central" | "state", fallback: Scheme[]) => {
    const picked = uniqueByHref((headlines ?? []).filter((item) => item.slot === slot))
      .map((item) => schemeFromYojanaHref(catalog, item.href))
      .filter((item): item is Scheme => Boolean(item));
    return picked.length > 0 ? picked : fallback.slice(0, 6);
  };
  const centralCards = gridSchemes("central", centralSchemes(catalog));
  const stateCards = gridSchemes("state", stateSchemes(catalog));
  const lead = homeHeroScheme(catalog, hero1Href);
  const follow =
    schemeFromYojanaHref(catalog, hero2Href) || findScheme(catalog, "ayushman-bharat");
  const statesWithSchemes = new Set(stateSchemes(catalog).map((item) => item.stateSlug));
  const shown = new Set(
    [lead.slug, follow?.slug, ...centralCards.map((item) => item.slug), ...stateCards.map((item) => item.slug)].filter(
      Boolean,
    ) as string[],
  );
  const browseFeed = toSchemeCardItems(
    [...centralSchemes(catalog), ...stateSchemes(catalog)].filter((item) => !shown.has(item.slug)),
    locale,
    t.center,
  );

  return (
    <div className="yb-shell">
      <header className="yb-band">
        <p className="yb-kicker">{siteName(locale)}</p>
        <h1>{t.homeTitle}</h1>
        <p className="yb-lead">{t.homeLead}</p>
      </header>

      <section className="yb-hero" aria-label={t.selectedLabel}>
        <div className="yb-hero-main">
          <Link id="hero-1" className="yb-hero-card" href={href(`/yojana/${lead.slug}/`)}>
            <TopicArt topic={lead.category} scheme={lead.slug} image={lead.image} wide />
            <span className="yb-card-body">
              <span className="yb-pill">{t.centralPill(lead.categoryLabel)}</span>
              <h2>{lead.title}</h2>
              <p>{lead.summary}</p>
              <p className="yb-meta mt-auto mb-0">{lead.ministry}</p>
            </span>
          </Link>
          {follow && follow.slug !== lead.slug && (
            <Link className="yb-panel yb-follow-card" href={href(`/yojana/${follow.slug}/`)}>
              <TopicArt topic={follow.category} scheme={follow.slug} image={follow.image} wide />
              <div className="yb-follow-body">
              <p className="yb-crumb">
                {t.centralGov}
                {" / "}
                {follow.categoryLabel}
              </p>
              <span className="yb-pill">{t.centralScheme}</span>
              <h2>{follow.title}</h2>
              {!isStaleReview(follow.reviewed) && (
                <p className="yb-meta">
                  {t.reviewed} {formatReviewed(follow.reviewed, locale)}
                </p>
              )}
              <p>{follow.summary}</p>
              <p className="yb-meta yb-follow-ministry mb-0">{follow.ministry}</p>
              </div>
            </Link>
          )}
        </div>
        <div className="yb-side">
          <article className="yb-panel">
            <h2>{t.currentEvents.heading}</h2>
            {events.map(sideLink)}
          </article>
          <article className="yb-panel">
            <h2>{t.majorSchemes.heading}</h2>
            {majorItems.map(sideLink)}
          </article>
        </div>
      </section>

      <section className="yb-section" aria-labelledby="central-heading">
        <div className="yb-section-head">
          <h2 id="central-heading">
            <Link href={href("/kendriya/")}>{t.centralSchemes}</Link>
          </h2>
          <Link href={href("/kendriya/")}>{t.seeAll}</Link>
        </div>
        <div className="yb-grid">
          {centralCards.map((scheme) => (
            <SchemeCard key={scheme.slug} scheme={scheme} />
          ))}
        </div>
      </section>

      <section className="yb-section" aria-labelledby="state-heading">
        <div className="yb-section-head">
          <h2 id="state-heading">
            <Link href={href("/rajya/")}>{t.stateSchemes}</Link>
          </h2>
          <Link href={href("/rajya/")}>{t.chooseState}</Link>
        </div>
        <div className="yb-grid">
          {stateCards.map((scheme) => (
            <SchemeCard key={scheme.slug} scheme={scheme} />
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
          {orderedStates(catalog)
            .filter((state) => statesWithSchemes.has(state.slug))
            .map((state) => (
              <Link key={state.slug} className="yb-state-chip" href={href(`/rajya/${state.slug}/`)} data-hot="true">
                {state.label}
              </Link>
            ))}
        </div>
      </section>

      {browseFeed.length > 0 ? (
        <section className="yb-section" aria-labelledby="more-schemes-heading">
          <div className="yb-section-head">
            <h2 id="more-schemes-heading">{t.moreSchemes}</h2>
          </div>
          <InfiniteSchemeGrid items={browseFeed} initial={6} />
        </section>
      ) : null}

      {t.homeFaq.length > 0 ? (
        <section className="yb-section yb-home-faq">
          {t.homeFaq.map((item) => (
            <article key={item.q}>
              <h2>{item.q}</h2>
              <p className="mb-0">{item.a}</p>
            </article>
          ))}
        </section>
      ) : null}
    </div>
  );
}

const sideCovers: Record<string, string> = {
  "https://voters.eci.gov.in/": "/covers/cover-suraksha.jpg",
  "https://censusindia.gov.in/": "/covers/cover-rajya.jpg",
  "https://pmvbry.labour.gov.in/": "/covers/scheme-pm-viksit-bharat-rozgar.jpg",
  "https://pm-setu.skillindiadigital.gov.in/": "/covers/scheme-pm-setu.jpg",
  "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2254633": "/covers/scheme-tdip.jpg",
  "https://www.dot.gov.in/offerings/schemes-and-services/details/technology-development-investment-promotion-tdip-scheme-EDOwITNtQWa": "/covers/scheme-tdip.jpg",
  "https://www.meity.gov.in/": "/covers/scheme-it-hardware-pli.jpg",
  "https://ecms.meity.gov.in/": "/covers/scheme-it-hardware-pli.jpg",
  "https://nrega.nic.in/": "/covers/scheme-mgnrega.jpg",
  "https://scholarships.gov.in/": "/covers/scheme-national-scholarship.jpg",
  "https://pmmsy.dof.gov.in/": "/covers/scheme-pm-matsya.jpg",
  "https://dof.gov.in/": "/covers/scheme-pm-matsya.jpg",
  "https://rashtriyapashubima.dahd.gov.in/": "/covers/scheme-pashu-bima.jpg",
  "https://dmi.gov.in/": "/covers/scheme-gramin-bhandaran.jpg",
  "https://agriinfra.dac.gov.in/": "/covers/scheme-gramin-bhandaran.jpg",
  "https://nfdp.dof.gov.in/": "/covers/scheme-matsyapalak-kalyan.jpg",
  "https://pmgsy.nic.in/": "/covers/scheme-pmgsy.jpg",
  "https://pmgsy.dord.gov.in/": "/covers/scheme-pmgsy.jpg",
  "https://uprrda.org/": "/covers/scheme-pmgsy.jpg",
  "https://svamitva.nic.in/": "/covers/scheme-svamitva.jpg",
  "https://svamitva.up.gov.in/": "/covers/scheme-svamitva.jpg",
  "https://rgsa.nic.in/": "/covers/scheme-rashtriya-gram-swaraj.jpg",
  "https://egramswaraj.gov.in/": "/covers/scheme-rashtriya-gram-swaraj.jpg",
  "https://auditonline.gov.in/": "/covers/scheme-rashtriya-gram-swaraj.jpg",
  "https://saanjhi.gov.in/": "/covers/scheme-sansad-adarsh-gram.jpg",
  "https://aajeevika.gov.in/": "/covers/scheme-deendayal-antyodaya.jpg",
  "https://upsrlm.org/": "/covers/scheme-deendayal-antyodaya.jpg",
  "https://kaushal.rural.gov.in/": "/covers/scheme-ddu-gky.jpg",
  "https://ddugky.gov.in/": "/covers/scheme-ddu-gky.jpg",
  "https://pmagy.gov.in/": "/covers/scheme-pm-adarsh-gram.jpg",
  "https://www.pmagy.gov.in/": "/covers/scheme-pm-adarsh-gram.jpg",
  "https://pmajay.dosje.gov.in/": "/covers/scheme-pm-adarsh-gram.jpg",
  "https://www.nafed-india.com/": "/covers/scheme-pm-aasha.jpg",
  "https://www.nccf-india.com/": "/covers/scheme-pm-aasha.jpg",
  "https://www.rkvy.nic.in/": "/covers/scheme-rkvy.jpg",
  "https://rkvy.nic.in/": "/covers/scheme-rkvy.jpg",
  "https://pmkusum.mnre.gov.in/": "/covers/scheme-pm-kusum.jpg",
  "https://pmksy.gov.in/": "/covers/scheme-pmksy.jpg",
  "https://pmksy.mowr.gov.in/": "/covers/scheme-pmksy.jpg",
  "https://wdcpmksy.dolr.gov.in/": "/covers/scheme-pmksy.jpg",
  "https://mplads.gov.in/": "/covers/scheme-mplads.jpg",
  "https://mplads.mospi.gov.in/": "/covers/scheme-mplads.jpg",
};

function sideImage(path: string) {
  if (sideCovers[path]) return sideCovers[path];
  const slug = path.match(/^\/yojana\/([^/]+)\/$/)?.[1];
  return slug ? coverPath("rajya", slug) : "/covers/cover-rajya.jpg";
}
