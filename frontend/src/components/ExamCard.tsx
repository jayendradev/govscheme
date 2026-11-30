import Link from "next/link";

import TopicArt from "@/components/TopicArt";
import type { Exam } from "@/lib/catalog";
import { localizePath } from "@/lib/locale";
import { getLocale } from "@/lib/locale-server";

export default async function ExamCard({ exam }: { exam: Exam }) {
  const locale = await getLocale();
  return (
    <Link className="yb-card yb-exam-card" href={localizePath(locale, `/pariksha/${exam.slug}/`)}>
      <TopicArt topic={exam.category} scheme={exam.slug} image={exam.image} />
      <span className="yb-card-body">
        <span className="yb-pill">{exam.categoryLabel}</span>
        <h3>{exam.title}</h3>
        <p>{exam.body}</p>
      </span>
    </Link>
  );
}
