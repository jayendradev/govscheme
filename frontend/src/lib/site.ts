export const SITE_NAME = "Govt. Schemes / सरकारी योजनाएँ";
export const SITE_NAME_EN = "Govt. Schemes";
export const SITE_TAGLINE =
  "केंद्र और राज्य की सरकारी योजनाएँ, पात्रता और उनका लाभ कैसे लें";
export const SITE_DESCRIPTION =
  "केंद्र और राज्य की सरकारी योजनाएँ, पात्रता और उनका लाभ कैसे लें। हर पृष्ठ आधिकारिक पोर्टल से जुड़ा है। राशि और शर्त वहीं जाँचें।";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://alertbrief.in";
export const CONTACT_EMAIL = "contact@yojanabrief.in";

export const NAV = [
  { href: "/", label: "होम" },
  { href: "/kendriya/", label: "केंद्रीय योजनाएँ" },
  { href: "/rajya/", label: "राज्य योजनाएँ" },
  { href: "/pariksha/", label: "परीक्षा" },
] as const;
