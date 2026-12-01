import type { Locale } from "@/lib/locale";

export type HeadlineItem = {
  title: string;
  note: string;
  href: string;
};

type HeadlineRow = {
  title: string;
  note: string;
  href: string;
  titleEn?: string;
  noteEn?: string;
  titleMr?: string;
  noteMr?: string;
};

export async function loadHeadlines(locale: Locale): Promise<HeadlineItem[] | null> {
  const api = process.env.YOJANA_API_URL?.replace(/\/$/, "");
  if (!api) return null;
  try {
    const response = await fetch(`${api}/api/headlines/`, { next: { revalidate: 60 } });
    if (!response.ok) return null;
    const rows = (await response.json()) as HeadlineRow[];
    if (!Array.isArray(rows) || rows.length === 0) return null;
    return rows.map((row) => ({
      href: row.href,
      title: locale === "en" ? row.titleEn || row.title : locale === "mr" ? row.titleMr || row.title : row.title,
      note: locale === "en" ? row.noteEn || row.note : locale === "mr" ? row.noteMr || row.note : row.note,
    }));
  } catch {
    return null;
  }
}
