"use client";

import { useEffect, useState } from "react";

type InstallPrompt = {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

declare global {
  interface Window {
    __ybInstallPrompt?: InstallPrompt | null;
  }
}

function alreadyInstalled() {
  const nav = navigator as Navigator & { standalone?: boolean };
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    window.matchMedia("(display-mode: fullscreen)").matches ||
    nav.standalone === true
  );
}

export default function InstallNotice({
  offer,
  action,
  later,
  installed,
}: {
  offer: string;
  action: string;
  later: string;
  installed: string;
}) {
  const [offerOpen, setOfferOpen] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    try {
      if ("serviceWorker" in navigator) {
        navigator.serviceWorker.register("/sw.js").catch(() => {});
      }
    } catch {
      // A blocked worker must not stop the install offer.
    }
    if (alreadyInstalled()) return;

    const showOffer = () => {
      if (window.__ybInstallPrompt) setOfferOpen(true);
    };
    const onInstalled = () => {
      window.__ybInstallPrompt = null;
      setOfferOpen(false);
      setDone(true);
    };
    showOffer();
    window.addEventListener("yb-can-install", showOffer);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("yb-can-install", showOffer);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  useEffect(() => {
    if (!done) return;
    const timer = window.setTimeout(() => setDone(false), 7000);
    return () => window.clearTimeout(timer);
  }, [done]);

  async function install() {
    const prompt = window.__ybInstallPrompt;
    if (!prompt) return;
    window.__ybInstallPrompt = null;
    setOfferOpen(false);
    try {
      await prompt.prompt();
      const choice = await prompt.userChoice;
      if (choice.outcome === "accepted") setDone(true);
    } catch {
      // The browser declined to open the dialog. The next visit can ask again.
    }
  }

  if (offerOpen) {
    return (
      <div className="yb-install" role="dialog" aria-label={offer}>
        <img src="/icon-192.png" alt="" width={36} height={36} />
        <p>{offer}</p>
        <button type="button" onClick={install}>
          {action}
        </button>
        <button type="button" className="yb-install-later" onClick={() => setOfferOpen(false)}>
          {later}
        </button>
      </div>
    );
  }

  if (!done) return null;

  return (
    <div className="yb-install" role="status">
      <img src="/icon-192.png" alt="" width={36} height={36} />
      <p>{installed}</p>
    </div>
  );
}
