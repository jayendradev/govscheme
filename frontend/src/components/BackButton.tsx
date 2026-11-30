"use client";

import { useRouter } from "next/navigation";

type Props = { fallback: string; label: string };

export default function BackButton({ fallback, label }: Props) {
  const router = useRouter();

  return (
    <a
      className="yb-back"
      href={fallback}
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
      {label}
    </a>
  );
}
