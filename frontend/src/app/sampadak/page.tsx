import type { Metadata } from "next";

import BackButton from "@/components/BackButton";
import { localizePath } from "@/lib/locale";
import { getLocale } from "@/lib/locale-server";
import { messages } from "@/lib/messages";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = messages(locale);
  return {
    ...pageMetadata({
      locale,
      path: "/sampadak/",
      title: t.teamSeoTitle,
      description: t.teamDescription,
      ogTitle: t.teamSeoTitle,
      ogLocale: t.ogLocale,
    }),
    title: { absolute: t.teamSeoTitle },
  };
}

export default async function EditorialTeamPage() {
  const locale = await getLocale();
  const t = messages(locale);

  return (
    <div className="yb-shell yb-band">
      <article className="yb-detail">
        <BackButton fallback={localizePath(locale, "/")} label={t.back} />
        <h1>{t.teamTitle}</h1>
        {t.teamLead.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <h2>{t.teamHeading}</h2>
        <ul>
          {t.teamMembers.map((member) => (
            <li key={member}>{member}</li>
          ))}
        </ul>
        {t.teamClosing.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </article>
    </div>
  );
}
