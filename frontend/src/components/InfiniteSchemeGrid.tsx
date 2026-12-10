"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import SchemeCardLink, { type SchemeCardItem } from "@/components/SchemeCardLink";

const PAGE = 12;

function slim(item: SchemeCardItem): SchemeCardItem {
  const summary = item.summary.length > 180 ? `${item.summary.slice(0, 177)}…` : item.summary;
  return summary === item.summary ? item : { ...item, summary };
}

export default function InfiniteSchemeGrid({
  items,
  initial = PAGE,
  className = "yb-grid",
}: {
  items: SchemeCardItem[];
  initial?: number;
  className?: string;
}) {
  const feed = useMemo(() => items.map(slim), [items]);
  const [count, setCount] = useState(() => Math.min(initial, feed.length));
  const sentinelRef = useRef<HTMLDivElement>(null);
  const busyRef = useRef(false);

  useEffect(() => {
    setCount(Math.min(initial, feed.length));
  }, [feed, initial]);

  useEffect(() => {
    busyRef.current = false;
  }, [count]);

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node || count >= feed.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || busyRef.current) return;
        if (count >= feed.length) return;
        busyRef.current = true;
        setCount((current) => Math.min(current + PAGE, feed.length));
      },
      { rootMargin: "600px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [count, feed.length]);

  if (feed.length === 0) return null;

  return (
    <>
      <div className={className}>
        {feed.slice(0, count).map((item) => (
          <SchemeCardLink key={item.slug} item={item} />
        ))}
      </div>
      {count < feed.length ? (
        <div ref={sentinelRef} className="yb-infinite-sentinel" aria-hidden="true" />
      ) : null}
    </>
  );
}
