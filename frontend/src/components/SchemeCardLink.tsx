import Link from "next/link";

import TopicArt from "@/components/TopicArt";

export type SchemeCardItem = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  categoryLabel: string;
  level: "central" | "state" | string;
  image?: string;
  href: string;
  place: string;
};

export default function SchemeCardLink({ item }: { item: SchemeCardItem }) {
  return (
    <Link className="yb-card" href={item.href}>
      <TopicArt topic={item.category} scheme={item.slug} image={item.image} />
      <span className="yb-card-body">
        <span className={`yb-pill${item.level === "state" ? " yb-pill-green" : ""}`}>
          {item.place} · {item.categoryLabel}
        </span>
        <h3>{item.title}</h3>
        <p>{item.summary}</p>
      </span>
    </Link>
  );
}
