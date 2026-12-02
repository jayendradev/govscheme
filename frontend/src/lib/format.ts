import type { Locale } from "@/lib/locale";

const MONTHS: Record<Locale, string[]> = {
  hi: ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"],
  mr: ["जानेवारी", "फेब्रुवारी", "मार्च", "एप्रिल", "मे", "जून", "जुलै", "ऑगस्ट", "सप्टेंबर", "ऑक्टोबर", "नोव्हेंबर", "डिसेंबर"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
};

export function isStaleReview(iso: string): boolean {
  return iso === "2026-11-19";
}

export function formatReviewed(iso: string, locale: Locale = "hi"): string {
  const [year, month, day] = iso.split("-").map(Number);
  if (!year || !month || !day) return iso;
  const name = MONTHS[locale][month - 1];
  if (locale === "en") return `${name} ${day}, ${year}`;
  return `${day} ${name} ${year}`;
}
