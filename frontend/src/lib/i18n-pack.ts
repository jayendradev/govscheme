export type Fact = { label: string; value: string };

export type CalendarEventKind = "exam" | "result" | "deadline" | "tentative";

export type CalendarEvent = {
  date: string;
  title: string;
  kind: CalendarEventKind;
};

export type GuideImage = { src: string; alt: string };

export type GuideSection = {
  heading: string;
  paragraphs?: string[];
  items?: string[];
  table?: Fact[];
  image?: string;
  imageAlt?: string;
  images?: GuideImage[];
};

export type Faq = { q: string; a: string };

export type SubsidyBand = { id: string; label: string; rate: number; cap: number };

export type SchemeVideoText = { title: string; url: string; kind?: "video" | "short" };

export type ArticleText = {
  title: string;
  summary: string;
  ministry?: string;
  body?: string;
  education?: string;
  benefits?: string[];
  eligibility?: string[];
  documents?: string[];
  steps?: string[];
  pattern?: string[];
  officialName?: string;
  categoryLabel?: string;
  pill?: string;
  overview?: Fact[];
  sections?: GuideSection[];
  faqs?: Faq[];
  cautions?: string[];
  estimate?: SubsidyBand[];
  videos?: SchemeVideoText[];
  calendarEvents?: CalendarEvent[];
};

export type LocalePack = {
  categories: Record<string, string>;
  examCategories: Record<string, string>;
  states: Record<string, string>;
  schemes: Record<string, ArticleText>;
  exams: Record<string, ArticleText>;
};
