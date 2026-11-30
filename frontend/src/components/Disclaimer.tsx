import { getLocale } from "@/lib/locale-server";
import { messages } from "@/lib/messages";

export default async function Disclaimer() {
  const t = messages(await getLocale());
  return <aside className="yb-note">{t.disclaimer}</aside>;
}
