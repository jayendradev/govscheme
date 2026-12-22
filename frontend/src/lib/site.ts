import type { Locale } from "@/lib/locale";

// One AlertBrief site, three language identities. Hindi stays the default surface.
export const SITE_NAME = "Govt. Schemes / सरकारी योजनाएँ";
export const SITE_NAME_EN = "Government Schemes & India Development";
export const SITE_NAME_MR = "सरकारी योजना आणि भारताचा विकास";

export function siteName(locale: Locale): string {
  if (locale === "en") return SITE_NAME_EN;
  if (locale === "mr") return SITE_NAME_MR;
  return SITE_NAME;
}

export const SITE_TAGLINE =
  "केंद्र और राज्य की सरकारी योजनाएँ, पात्रता और उनका लाभ कैसे लें";
export const SITE_DESCRIPTION =
  "केंद्र और राज्य सरकार की योजनाओं, नई घोषणाओं, सरकारी आदेशों और महत्वपूर्ण समाचारों की जानकारी आसान भाषा में प्राप्त करें। जानें पात्रता, लाभ, जरूरी दस्तावेज और आवेदन प्रक्रिया।";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://alertbrief.in";
export const CONTACT_EMAIL = "contact@alertbrief.in";
export const LEGAL_BUSINESS_NAME = "Jayendra.online Digital Solutions";

export const NAV = [
  { href: "/", label: "होम" },
  { href: "/kendriya/", label: "केंद्रीय योजनाएँ" },
  { href: "/rajya/", label: "राज्य योजनाएँ" },
  { href: "/pariksha/", label: "प्रवेश परीक्षाएँ" },
  { href: "/naukri/", label: "सरकारी नौकरी" },
] as const;
