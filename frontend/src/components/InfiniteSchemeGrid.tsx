"use client";

import { useEffect, useRef, useState } from "react";

import SchemeCardLink, { type SchemeCardItem } from "@/components/SchemeCardLink";

const PAGE = 12;

export default function InfiniteSchemeGrid({
  items,
  initial = PAGE,
  className = "yb-grid",
}: {
  items: SchemeCardItem[];
  initial?: number;
  className?: string;
}) {
  const [count, setCount] = useState(() => Math.min(initial, items.length));
  const sentinelRef = useRef<HTMLDivElement>(null);
  const busyRef = useRef(false);

  useEffect(() => {
    setCount(Math.min(initial, items.length));
  }, [items, initial]);

  useEffect(() => {
    busyRef.current = false;
  }, [count]);

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node || count >= items.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || busyRef.current) return;
        if (count >= items.length) return;
        busyRef.current = true;
        setCount((current) => Math.min(current + PAGE, items.length));
      },
      { rootMargin: "600px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [count, items.length]);

  if (items.length === 0) return null;

  return (
    <>
      <div className={className}>
        {items.slice(0, count).map((item) => (
          <SchemeCardLink key={item.slug} item={item} />
        ))}
      </div>
      {count < items.length ? (
        <div ref={sentinelRef} className="yb-infinite-sentinel" aria-hidden="true" />
      ) : null}
    </>
  );
}
