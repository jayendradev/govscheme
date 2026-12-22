export function isJobExam(category: string): boolean {
  return category === "naukri";
}

export function examListPath(category: string): string {
  return isJobExam(category) ? "/naukri/" : "/pariksha/";
}

export function examArticlePath(exam: { slug: string; category: string }): string {
  return `${examListPath(exam.category)}${exam.slug}/`;
}
