// Hindi/English paste in ?q= grows fast under percent-encoding and can trigger nginx 414.
// Keep the live search URL short; matching still uses this clipped text.
export const SEARCH_QUERY_MAX = 80;

export function clipSearchQuery(query: string): string {
  const cleaned = query.normalize("NFC").replace(/\s+/g, " ").trim();
  if (cleaned.length <= SEARCH_QUERY_MAX) return cleaned;
  const head = cleaned.slice(0, SEARCH_QUERY_MAX);
  const mark = Math.max(head.lastIndexOf("?"), head.lastIndexOf("।"), head.lastIndexOf("."));
  if (mark >= 16) return cleaned.slice(0, mark + 1).trim();
  const space = head.lastIndexOf(" ");
  return (space >= 16 ? cleaned.slice(0, space) : head).trim();
}
