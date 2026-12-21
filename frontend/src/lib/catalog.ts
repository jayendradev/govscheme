import localCatalog from "@/data/catalog.json";
import enPack from "@/data/i18n-en";
import mrPack from "@/data/i18n-mr";
import type { ArticleText, CalendarEvent, Faq, Fact, GuideSection, LocalePack, SchemeVideoText, SubsidyBand } from "@/lib/i18n-pack";
import type { Locale } from "@/lib/locale";
import { getLocale } from "@/lib/locale-server";
import type { SeoBundle } from "@/lib/seo";
import { SEARCH_QUERY_MAX, clipSearchQuery } from "@/lib/search-query";

export { SEARCH_QUERY_MAX, clipSearchQuery } from "@/lib/search-query";
export type SchemeVideo = SchemeVideoText;

export type Level = "central" | "state";

export type Scheme = {
  slug: string;
  title: string;
  level: Level;
  stateSlug: string;
  stateName: string;
  ministry: string;
  category: string;
  categoryLabel: string;
  pill?: string;
  summary: string;
  benefits: string[];
  eligibility: string[];
  documents: string[];
  steps: string[];
  officialName: string;
  officialUrl: string;
  image?: string;
  reviewed: string;
  featured: boolean;
  seo?: SeoBundle;
  keywords?: string;
  overview?: Fact[];
  sections?: GuideSection[];
  faqs?: Faq[];
  cautions?: string[];
  estimate?: SubsidyBand[];
  videos?: SchemeVideoText[];
};

export type Exam = {
  slug: string;
  title: string;
  body: string;
  category: string;
  categoryLabel: string;
  summary: string;
  education: string;
  eligibility: string[];
  pattern: string[];
  officialName: string;
  officialUrl: string;
  calendarUrl?: string;
  image?: string;
  reviewed: string;
  featured: boolean;
  seo?: SeoBundle;
  keywords?: string;
  overview?: Fact[];
  sections?: GuideSection[];
  faqs?: Faq[];
  cautions?: string[];
  videos?: SchemeVideoText[];
  calendarEvents?: CalendarEvent[];
};

export type NamedSlug = { slug: string; label: string };

export type Catalog = {
  reviewed: string;
  categories: NamedSlug[];
  examCategories: NamedSlug[];
  states: NamedSlug[];
  schemes: Scheme[];
  exams: Exam[];
};

const local = localCatalog as Catalog;
const packs: Record<Exclude<Locale, "hi">, LocalePack> = { en: enPack, mr: mrPack };

function withText<T extends { title: string; summary: string }>(item: T, text: ArticleText | undefined, extra: Partial<T>, keywords: string): T {
  if (!text) return { ...item, ...extra, keywords };
  return {
    ...item,
    ...extra,
    title: text.title || item.title,
    summary: text.summary || item.summary,
    keywords,
  };
}

function applyLocale(catalog: Catalog, locale: Exclude<Locale, "hi">): Catalog {
  const pack = packs[locale];
  return {
    ...catalog,
    categories: catalog.categories.map((item) => ({ ...item, label: pack.categories[item.slug] || item.label })),
    examCategories: catalog.examCategories.map((item) => ({
      ...item,
      label: pack.examCategories[item.slug] || item.label,
    })),
    states: catalog.states.map((item) => ({ ...item, label: pack.states[item.slug] || item.label })),
    schemes: catalog.schemes.map((item) => {
      const text = pack.schemes[item.slug];
      const keywords = [
        item.title,
        item.summary,
        item.ministry,
        item.stateName,
        item.categoryLabel,
        item.officialName,
        ...item.benefits,
        ...item.eligibility,
        guideBlob(item),
      ].join(" ");
      const translated = withText(item, text, {
        ministry: text?.ministry || item.ministry,
        benefits: text?.benefits?.length ? text.benefits : item.benefits,
        eligibility: text?.eligibility?.length ? text.eligibility : item.eligibility,
        documents: text?.documents?.length ? text.documents : item.documents,
        steps: text?.steps?.length ? text.steps : item.steps,
        officialName: text?.officialName || item.officialName,
        categoryLabel: text?.categoryLabel || pack.categories[item.category] || item.categoryLabel,
        pill: text?.pill || item.pill,
        stateName: item.stateSlug ? pack.states[item.stateSlug] || item.stateName : item.stateName,
        overview: text?.overview?.length ? text.overview : item.overview,
        sections: text?.sections?.length ? text.sections : item.sections,
        faqs: text?.faqs?.length ? text.faqs : item.faqs,
        cautions: text?.cautions?.length ? text.cautions : item.cautions,
        estimate: text?.estimate?.length ? text.estimate : item.estimate,
        videos: text?.videos?.length ? text.videos : item.videos,
      }, keywords);
      return translated;
    }),
    exams: catalog.exams.map((item) => {
      const text = pack.exams[item.slug];
      const keywords = [
        item.title,
        item.summary,
        item.body,
        item.categoryLabel,
        item.officialName,
        item.education,
        ...item.eligibility,
        ...item.pattern,
        guideBlob(item),
      ].join(" ");
      return withText(item, text, {
        body: text?.body || item.body,
        education: text?.education || item.education,
        eligibility: text?.eligibility?.length ? text.eligibility : item.eligibility,
        pattern: text?.pattern?.length ? text.pattern : item.pattern,
        officialName: text?.officialName || item.officialName,
        categoryLabel: text?.categoryLabel || pack.examCategories[item.category] || item.categoryLabel,
        overview: text?.overview?.length ? text.overview : item.overview,
        sections: text?.sections?.length ? text.sections : item.sections,
        faqs: text?.faqs?.length ? text.faqs : item.faqs,
        cautions: text?.cautions?.length ? text.cautions : item.cautions,
        videos: text?.videos?.length ? text.videos : item.videos,
        calendarEvents: text?.calendarEvents?.length ? text.calendarEvents : item.calendarEvents,
      }, keywords);
    }),
  };
}

function guideBlob(item: {
  overview?: Fact[];
  sections?: GuideSection[];
  faqs?: Faq[];
  cautions?: string[];
}): string {
  return [
    ...(item.overview ?? []).flatMap((row) => [row.label, row.value]),
    ...(item.sections ?? []).flatMap((section) => [
      section.heading,
      ...(section.paragraphs ?? []),
      ...(section.items ?? []),
      ...(section.table ?? []).flatMap((row) => [row.label, row.value]),
    ]),
    ...(item.faqs ?? []).flatMap((faq) => [faq.q, faq.a]),
    ...(item.cautions ?? []),
  ].join(" ");
}

function withLocalGuide(scheme: Scheme): Scheme {
  const extra = local.schemes.find((item) => item.slug === scheme.slug);
  if (!extra) return scheme;
  // catalog.json is the content source of truth after git pull + rebuild.
  // API/DB still supplies listing metadata; local text wins when present.
  return {
    ...scheme,
    title: extra.title || scheme.title,
    summary: extra.summary || scheme.summary,
    ministry: extra.ministry || scheme.ministry,
    benefits: extra.benefits?.length ? extra.benefits : scheme.benefits,
    eligibility: extra.eligibility?.length ? extra.eligibility : scheme.eligibility,
    documents: extra.documents?.length ? extra.documents : scheme.documents,
    steps: extra.steps?.length ? extra.steps : scheme.steps,
    officialName: extra.officialName || scheme.officialName,
    officialUrl: extra.officialUrl || scheme.officialUrl,
    overview: extra.overview?.length ? extra.overview : scheme.overview,
    sections: extra.sections?.length ? extra.sections : scheme.sections,
    faqs: extra.faqs?.length ? extra.faqs : scheme.faqs,
    cautions: extra.cautions?.length ? extra.cautions : scheme.cautions,
    estimate: extra.estimate?.length ? extra.estimate : scheme.estimate,
    seo: extra.seo || scheme.seo,
    pill: extra.pill || scheme.pill,
    reviewed: extra.reviewed || scheme.reviewed,
    image: extra.image || scheme.image,
  };
}

function normalizeScheme(raw: Scheme): Scheme {
  return {
    ...raw,
    level: raw.level === "state" ? "state" : "central",
    stateSlug: raw.stateSlug || "",
    stateName: raw.stateName || "",
    benefits: raw.benefits || [],
    eligibility: raw.eligibility || [],
    documents: raw.documents || [],
    steps: raw.steps || [],
    featured: Boolean(raw.featured),
    image: raw.image || undefined,
  };
}

const hiddenSlugs = new Set([
  "garib-kalyan-rojgar",
  "rsby",
  "janani-suraksha",
  "pmssy",
  "national-health-mission",
]);

function visibleSchemes(schemes: Scheme[]): Scheme[] {
  return schemes.filter((item) => !hiddenSlugs.has(item.slug));
}

function normalizeExam(raw: Exam): Exam {
  return {
    ...raw,
    body: raw.body || "",
    education: raw.education || "",
    eligibility: raw.eligibility || [],
    pattern: raw.pattern || [],
    featured: Boolean(raw.featured),
    image: raw.image || undefined,
  };
}

function catalogFromDisk(): Catalog {
  return {
    ...local,
    schemes: visibleSchemes(local.schemes.map((item) => normalizeScheme(item as Scheme))),
    exams: (local.exams || []).map((item) => normalizeExam(item as Exam)),
  };
}

export async function loadBaseCatalog(): Promise<Catalog> {
  // Pages must not wait on Django /api/schemes/ (often 1–10s, ~500KB).
  // Content + covers come from catalog.json after git deploy. Headlines still use the API.
  return catalogFromDisk();
}

export function catalogForLocale(base: Catalog, locale: Locale): Catalog {
  if (locale === "hi") return base;
  return applyLocale(base, locale);
}

export async function loadCatalog(): Promise<Catalog> {
  const base = await loadBaseCatalog();
  return catalogForLocale(base, await getLocale());
}

const centralLeadSlugs = [
  "pm-kisan",
  "atal-pension",
  "ayushman-bharat",
  "jan-aushadhi",
  "mudra",
  "pmay-gramin",
  "pmay-urban",
  "ujjwala",
  "jan-dhan",
  "pm-surya-ghar",
];

export function centralSchemes(catalog: Catalog): Scheme[] {
  const schemes = catalog.schemes.filter((item) => item.level === "central");
  const rank = new Map(centralLeadSlugs.map((slug, index) => [slug, index]));
  return [...schemes].sort((a, b) => {
    const aRank = rank.get(a.slug);
    const bRank = rank.get(b.slug);
    if (aRank !== undefined && bRank !== undefined) return aRank - bRank;
    if (aRank !== undefined) return -1;
    if (bRank !== undefined) return 1;
    return 0;
  });
}

const priorityStateSlugs = [
  "uttar-pradesh",
  "madhya-pradesh",
  "uttarakhand",
  "haryana",
  "assam",
  "rajasthan",
  "maharashtra",
];

function byPriorityState<T>(items: T[], slugOf: (item: T) => string): T[] {
  const rank = new Map(priorityStateSlugs.map((slug, index) => [slug, index]));
  return items
    .map((item, index) => ({ item, index }))
    .sort((a, b) => {
      const aRank = rank.get(slugOf(a.item));
      const bRank = rank.get(slugOf(b.item));
      const aScore = aRank ?? priorityStateSlugs.length;
      const bScore = bRank ?? priorityStateSlugs.length;
      if (aScore !== bScore) return aScore - bScore;
      return a.index - b.index;
    })
    .map(({ item }) => item);
}

export function orderedStates(catalog: Catalog): NamedSlug[] {
  return byPriorityState(catalog.states, (item) => item.slug);
}

export function stateSchemes(catalog: Catalog): Scheme[] {
  return byPriorityState(
    catalog.schemes.filter((item) => item.level === "state"),
    (item) => item.stateSlug,
  );
}

export function schemesForState(catalog: Catalog, stateSlug: string): Scheme[] {
  return stateSchemes(catalog).filter((item) => item.stateSlug === stateSlug);
}

export function schemesInCategory(catalog: Catalog, category: string): Scheme[] {
  return catalog.schemes.filter((item) => item.category === category);
}

export function findScheme(catalog: Catalog, slug: string): Scheme | undefined {
  return catalog.schemes.find((item) => item.slug === slug);
}

export function findExam(catalog: Catalog, slug: string): Exam | undefined {
  return catalog.exams.find((item) => item.slug === slug);
}

export function findState(catalog: Catalog, slug: string): NamedSlug | undefined {
  return catalog.states.find((item) => item.slug === slug);
}

export function findCategory(catalog: Catalog, slug: string): NamedSlug | undefined {
  return catalog.categories.find((item) => item.slug === slug);
}

export function featuredScheme(catalog: Catalog): Scheme {
  return catalog.schemes.find((item) => item.featured) || catalog.schemes[0];
}

export function schemeFromYojanaHref(catalog: Catalog, href: string): Scheme | undefined {
  const slug = href.match(/^\/yojana\/([^/]+)\/?$/)?.[1];
  return slug ? findScheme(catalog, slug) : undefined;
}

export function homeHeroScheme(catalog: Catalog, href: string): Scheme {
  return schemeFromYojanaHref(catalog, href) || featuredScheme(catalog);
}

// Folds common romanized spellings so "jal jivan" finds "Jal Jeevan" and "pm aasha" finds "PM-AASHA".
// Devanagari text is left as is.
function foldSearch(text: string): string {
  return text
    .normalize("NFC")
    .toLowerCase()
    .replace(/ee/g, "i")
    .replace(/oo/g, "u")
    .replace(/ph/g, "f")
    .replace(/w/g, "v")
    .replace(/[-–—_./]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function searchTokens(text: string): string[] {
  return foldSearch(text).split(" ").filter(Boolean);
}

function compactSearch(text: string): string {
  return foldSearch(text).replace(/ /g, "");
}

function editDistance(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  if (Math.abs(a.length - b.length) > 2) return 99;
  const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 0; i < a.length; i += 1) {
    let diag = prev[0];
    prev[0] = i + 1;
    for (let j = 0; j < b.length; j += 1) {
      const next = a[i] === b[j] ? diag : Math.min(diag, prev[j], prev[j + 1]) + 1;
      diag = prev[j + 1];
      prev[j + 1] = next;
    }
  }
  return prev[b.length];
}

function tokensSimilar(queryToken: string, candidate: string): boolean {
  if (!queryToken || !candidate) return false;
  if (queryToken === candidate) return true;
  // User typed a short form of the scheme token: "aasha" in "aashanidhi", "svani" in "svanidhi".
  if (candidate.startsWith(queryToken) && queryToken.length >= 3) return true;
  if (candidate.includes(queryToken) && queryToken.length >= 4) return true;
  // Query is longer than a candidate only when the candidate covers most of the query
  // (blocks "svanidhi" matching the separate word "nidhi").
  if (
    queryToken.startsWith(candidate) &&
    candidate.length >= 4 &&
    candidate.length * 10 >= queryToken.length * 7
  ) {
    return true;
  }
  if (queryToken.length < 3 || candidate.length < 3) return false;
  const limit = Math.min(queryToken.length, candidate.length) <= 4 ? 1 : 2;
  return editDistance(queryToken, candidate) <= limit;
}

function schemeSearchParts(item: Scheme): Array<string | undefined> {
  const seoParts = [item.seo?.hi, item.seo?.en, item.seo?.mr].flatMap((copy) => [
    copy?.primaryKeyword,
    copy?.secondaryKeywords,
  ]);
  return [
    item.slug,
    item.title,
    item.summary,
    item.ministry,
    item.stateName,
    item.categoryLabel,
    item.officialName,
    item.keywords,
    ...seoParts,
    guideBlob(item),
  ];
}

function schemeKeyFields(item: Scheme): string {
  return foldSearch(
    [
      item.slug,
      item.title,
      item.officialName,
      item.keywords,
      item.seo?.hi?.primaryKeyword,
      item.seo?.en?.primaryKeyword,
      item.seo?.mr?.primaryKeyword,
    ]
      .filter(Boolean)
      .join(" "),
  );
}

function scoreScheme(item: Scheme, q: string, qTokens: string[], qCompact: string, paste: string): number {
  const key = schemeKeyFields(item);
  const keyCompact = compactSearch(key);
  const keyTokens = searchTokens(key);
  const haystack = foldSearch(schemeSearchParts(item).filter(Boolean).join(" "));
  const hayTokens = searchTokens(haystack);
  let score = 0;

  if (key === q || keyTokens[0] === q || keyCompact === qCompact) score = Math.max(score, 1000);
  if (key.startsWith(q) || keyCompact.startsWith(qCompact)) score = Math.max(score, 920);
  if (key.includes(q) || keyCompact.includes(qCompact)) score = Math.max(score, 850);
  if (haystack.includes(q) || compactSearch(haystack).includes(qCompact)) score = Math.max(score, 700);

  const exactKeyHits = qTokens.filter((token) => keyTokens.some((part) => part === token || part.includes(token))).length;
  const fuzzyKeyHits = qTokens.filter((token) => keyTokens.some((part) => tokensSimilar(token, part))).length;
  const exactHayHits = qTokens.filter((token) => hayTokens.some((part) => part === token || part.includes(token))).length;
  const fuzzyHayHits = qTokens.filter((token) => hayTokens.some((part) => tokensSimilar(token, part))).length;

  if (qTokens.length && exactKeyHits === qTokens.length) score = Math.max(score, 800 + exactKeyHits * 10);
  else if (qTokens.length && fuzzyKeyHits === qTokens.length) score = Math.max(score, 620 + fuzzyKeyHits * 8);
  else if (qTokens.length && exactHayHits === qTokens.length) score = Math.max(score, 520 + exactHayHits * 6);
  else if (qTokens.length && fuzzyHayHits === qTokens.length) score = Math.max(score, 420 + fuzzyHayHits * 5);
  else if (qTokens.length && fuzzyKeyHits > 0 && fuzzyKeyHits >= Math.ceil(qTokens.length * 0.6)) {
    score = Math.max(score, 280 + fuzzyKeyHits * 20);
  } else if (qTokens.length && fuzzyHayHits > 0 && fuzzyHayHits >= Math.ceil(qTokens.length * 0.7)) {
    score = Math.max(score, 180 + fuzzyHayHits * 15);
  }

  if (paste.length > SEARCH_QUERY_MAX) {
    const names = [item.title, item.officialName, item.seo?.hi?.primaryKeyword, item.seo?.en?.primaryKeyword]
      .map((part) => foldSearch(part || ""))
      .filter((part) => part.length >= 4);
    if (names.some((name) => paste.includes(name))) score = Math.max(score, 760);
  }

  return score;
}

function examAsScheme(item: Exam): Scheme {
  return {
    slug: item.slug,
    title: item.title,
    level: "central",
    stateSlug: "",
    stateName: "",
    ministry: item.officialName,
    category: item.category,
    categoryLabel: item.categoryLabel,
    summary: item.summary,
    benefits: item.pattern,
    eligibility: item.eligibility,
    documents: [],
    steps: [],
    officialName: item.officialName,
    officialUrl: item.officialUrl,
    image: item.image,
    reviewed: item.reviewed,
    featured: item.featured,
    seo: item.seo,
    keywords: item.keywords,
    overview: item.overview,
    sections: item.sections,
    faqs: item.faqs,
    cautions: item.cautions,
  };
}

export function searchCatalog(catalog: Catalog, query: string): { schemes: Scheme[]; exams: Exam[] } {
  const clipped = clipSearchQuery(query);
  const q = foldSearch(clipped);
  if (!q) return { schemes: catalog.schemes, exams: catalog.exams };

  const qTokens = searchTokens(q);
  const qCompact = compactSearch(q);
  const paste = foldSearch(query.normalize("NFC").replace(/\s+/g, " ").trim().slice(0, 1200));

  return {
    schemes: catalog.schemes
      .map((item) => ({ item, score: scoreScheme(item, q, qTokens, qCompact, paste) }))
      .filter((row) => row.score > 0)
      .sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title, "hi"))
      .map((row) => row.item),
    exams: catalog.exams
      .map((item) => ({ item, score: scoreScheme(examAsScheme(item), q, qTokens, qCompact, paste) }))
      .filter((row) => row.score > 0)
      .sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title, "hi"))
      .map((row) => row.item),
  };
}

export function relatedSchemes(catalog: Catalog, scheme: Scheme, limit = 3): Scheme[] {
  return catalog.schemes
    .filter((item) => item.slug !== scheme.slug && item.category === scheme.category)
    .slice(0, limit);
}
