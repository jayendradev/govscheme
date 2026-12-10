import type { Locale } from "@/lib/locale";

export type HeadlineSlot = "side" | "hero1" | "hero2" | "major" | "central" | "state";

const SLOTS: HeadlineSlot[] = ["side", "hero1", "hero2", "major", "central", "state"];

export type HeadlineItem = {
  title: string;
  note: string;
  href: string;
  slot: HeadlineSlot;
};

type HeadlineRow = {
  title: string;
  note: string;
  href: string;
  titleEn?: string;
  noteEn?: string;
  titleMr?: string;
  noteMr?: string;
  slot?: HeadlineSlot;
};

export async function loadHeadlines(locale: Locale): Promise<HeadlineItem[] | null> {
  const api = process.env.YOJANA_API_URL?.replace(/\/$/, "");
  if (!api) return null;
  try {
    const response = await fetch(`${api}/api/headlines/`, {
      next: { revalidate: 600 },
      signal: AbortSignal.timeout(800),
    });
    if (!response.ok) return null;
    const rows = (await response.json()) as HeadlineRow[];
    if (!Array.isArray(rows) || rows.length === 0) return null;
    return rows.map((row) => ({
      href: row.href,
      slot: row.slot && SLOTS.includes(row.slot) ? row.slot : "side",
      title: locale === "en" ? row.titleEn || row.title : locale === "mr" ? row.titleMr || row.title : row.title,
      note: locale === "en" ? row.noteEn || row.note : locale === "mr" ? row.noteMr || row.note : row.note,
    }));
  } catch {
    return null;
  }
}
