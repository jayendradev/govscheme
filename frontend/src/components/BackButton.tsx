"use client";

import { useRouter } from "next/navigation";

type Props = { fallback: string; label: string };

export default function BackButton({ fallback, label }: Props) {
  const router = useRouter();

  return (
    <div className="yb-back-slot">
      <a
        className="yb-back"
        href={fallback}
        aria-label={label}
        onClick={(event) => {
          const ref = document.referrer;
          if (!ref) return;
          try {
            if (new URL(ref).origin === window.location.origin) {
              event.preventDefault();
              router.back();
            }
          } catch {
            /* Follow the link. */
          }
        }}
      >
        ×
      </a>
    </div>
  );
}
