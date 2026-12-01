"use client";

import { useEffect, useState } from "react";

export default function InstallNotice({ message }: { message: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if ("serviceWorker" in navigator) {
        navigator.serviceWorker.register("/sw.js").catch(() => {});
      }
    } catch {
      // A blocked worker must not stop the installed message.
    }
    const onInstalled = () => setOpen(true);
    window.addEventListener("appinstalled", onInstalled);
    return () => window.removeEventListener("appinstalled", onInstalled);
  }, []);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => setOpen(false), 7000);
    return () => window.clearTimeout(timer);
  }, [open]);

  if (!open) return null;

  return (
    <div className="yb-install" role="status">
      <img src="/icon-192.png" alt="" width={36} height={36} />
      <p>{message}</p>
    </div>
  );
}
