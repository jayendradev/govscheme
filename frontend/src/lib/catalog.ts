import localCatalog from "@/data/catalog.json";
import enPack from "@/data/i18n-en";
import mrPack from "@/data/i18n-mr";
import type { ArticleText, Faq, Fact, GuideSection, LocalePack, SubsidyBand } from "@/lib/i18n-pack";
import type { Locale } from "@/lib/locale";
import { getLocale } from "@/lib/locale-server";
import type { SeoBundle } from "@/lib/seo";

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
  image?: string;
  reviewed: string;
  featured: boolean;
  seo?: SeoBundle;
  keywords?: string;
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
      }, keywords);
      return translated;
    }),
    exams: [],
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
  return {
    ...scheme,
    overview: scheme.overview?.length ? scheme.overview : extra.overview,
    sections: scheme.sections?.length ? scheme.sections : extra.sections,
    faqs: scheme.faqs?.length ? scheme.faqs : extra.faqs,
    cautions: scheme.cautions?.length ? scheme.cautions : extra.cautions,
    estimate: scheme.estimate?.length ? scheme.estimate : extra.estimate,
    seo: scheme.seo || extra.seo,
    pill: scheme.pill || extra.pill,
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

export async function loadBaseCatalog(): Promise<Catalog> {
  const api = process.env.YOJANA_API_URL?.replace(/\/$/, "");
  if (!api) return { ...local, schemes: visibleSchemes(local.schemes) };

  try {
    const schemesRes = await fetch(`${api}/api/schemes/`, { next: { revalidate: 60 } });
    if (!schemesRes.ok) return { ...local, schemes: visibleSchemes(local.schemes) };
    const schemes = (await schemesRes.json()) as Scheme[];
    if (!Array.isArray(schemes) || schemes.length === 0) {
      return { ...local, schemes: visibleSchemes(local.schemes) };
    }
    const slugs = new Set(schemes.map((item) => item.slug));
    const onlyLocal = local.schemes.filter((item) => !slugs.has(item.slug));
    return {
      ...local,
      schemes: visibleSchemes([
        ...schemes.map((item) => withLocalGuide(normalizeScheme(item))),
        ...onlyLocal,
      ]),
      exams: [],
    };
  } catch {
    return { ...local, schemes: visibleSchemes(local.schemes) };
  }
}

export async function loadCatalog(): Promise<Catalog> {
  const base = await loadBaseCatalog();
  const locale = await getLocale();
  if (locale === "hi") return base;
  return applyLocale(base, locale);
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

// Folds common romanized spellings so "jal jivan" finds "Jal Jeevan" and "Jal Jeevan Mission" finds "JAL JEEVAN MISSION".
// Devanagari text is left as is.
function foldSearch(text: string): string {
  return text
    .normalize("NFC")
    .toLowerCase()
    .replace(/ee/g, "i")
    .replace(/oo/g, "u")
    .replace(/ph/g, "f")
    .replace(/w/g, "v")
    .replace(/\s+/g, " ")
    .trim();
}

function schemeSearchParts(item: Scheme): Array<string | undefined> {
  const seoParts = [item.seo?.hi, item.seo?.en, item.seo?.mr].flatMap((copy) => [
    copy?.primaryKeyword,
    copy?.secondaryKeywords,
  ]);
  return [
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

export function searchCatalog(catalog: Catalog, query: string): { schemes: Scheme[] } {
  const q = foldSearch(query);
  if (!q) return { schemes: catalog.schemes };
  const hit = (parts: Array<string | undefined>) => foldSearch(parts.filter(Boolean).join(" ")).includes(q);
  return {
    schemes: catalog.schemes.filter((item) => hit(schemeSearchParts(item))),
  };
}

export function relatedSchemes(catalog: Catalog, scheme: Scheme, limit = 3): Scheme[] {
  return catalog.schemes
    .filter((item) => item.slug !== scheme.slug && item.category === scheme.category)
    .slice(0, limit);
}
