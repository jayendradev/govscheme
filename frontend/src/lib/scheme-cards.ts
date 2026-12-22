import type { Exam, Scheme } from "@/lib/catalog";
import { examArticlePath } from "@/lib/exam-path";
import { localizePath, type Locale } from "@/lib/locale";
import type { SchemeCardItem } from "@/components/SchemeCardLink";

export function toSchemeCardItem(scheme: Scheme, locale: Locale, centerLabel: string): SchemeCardItem {
  return {
    slug: scheme.slug,
    title: scheme.title,
    summary: scheme.summary,
    category: scheme.category,
    categoryLabel: scheme.categoryLabel,
    level: scheme.level,
    image: scheme.image,
    href: localizePath(locale, `/yojana/${scheme.slug}/`),
    place: scheme.level === "state" ? scheme.stateName : centerLabel,
  };
}

export function toSchemeCardItems(schemes: Scheme[], locale: Locale, centerLabel: string): SchemeCardItem[] {
  return schemes.map((scheme) => toSchemeCardItem(scheme, locale, centerLabel));
}

export function toExamCardItem(exam: Exam, locale: Locale, examLabel: string): SchemeCardItem {
  return {
    slug: exam.slug,
    title: exam.title,
    summary: exam.summary,
    category: exam.category,
    categoryLabel: exam.categoryLabel,
    level: "central",
    image: exam.image,
    href: localizePath(locale, examArticlePath(exam)),
    place: examLabel,
  };
}

export function toExamCardItems(exams: Exam[], locale: Locale, examLabel: string): SchemeCardItem[] {
  return exams.map((exam) => toExamCardItem(exam, locale, examLabel));
}
