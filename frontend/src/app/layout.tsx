import "bootstrap/dist/css/bootstrap.min.css";
import "@fontsource/noto-sans-devanagari/400.css";
import "@fontsource/noto-sans-devanagari/600.css";
import "@fontsource/noto-sans-devanagari/700.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";

import InstallNotice from "@/components/InstallNotice";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { coverPath } from "@/components/TopicArt";
import { homeHeroScheme, loadCatalog } from "@/lib/catalog";
import { loadHeadlines } from "@/lib/headlines";
import { htmlLang, stripLocale } from "@/lib/locale";
import { getLocale, getRequestPath } from "@/lib/locale-server";
import { messages } from "@/lib/messages";
import { pageMetadata } from "@/lib/seo";
import { SITE_URL, siteName } from "@/lib/site";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const path = await getRequestPath();
  const t = messages(locale);
  const home = stripLocale(path) === "/";
  const lead = home
    ? await (async () => {
        const [catalog, headlines] = await Promise.all([loadCatalog(), loadHeadlines(locale)]);
        return homeHeroScheme(catalog, headlines?.find((item) => item.slot === "hero1")?.href || "");
      })()
    : undefined;
  const meta = pageMetadata({
    locale,
    path,
    title: t.metaTitle,
    description: t.metaDescription,
    image: lead ? lead.image || coverPath(lead.category, lead.slug) : undefined,
    ogTitle: lead?.title,
    ogDescription: lead?.summary,
    ogLocale: t.ogLocale,
  });
  return {
    ...meta,
    metadataBase: new URL(SITE_URL),
    title: {
      default: t.metaTitle,
      template: `%s · ${siteName(locale)}`,
    },
    applicationName: siteName(locale),
    openGraph: {
      ...meta.openGraph,
      alternateLocale: (["hi", "en", "mr"] as const)
        .filter((item) => item !== locale)
        .map((item) => (item === "en" ? "en_IN" : item === "mr" ? "mr_IN" : "hi_IN")),
    },
  };
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const locale = await getLocale();
  const t = messages(locale);
  return (
    <html lang={htmlLang(locale)} data-bs-theme="dark" data-scroll-behavior="smooth">
      <head>
        <meta name="facebook-domain-verification" content="x2t93623yqscnkn0iq4hx6wuibfobc" />
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-K9LD6M8Z" />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4114818536347885"
          crossOrigin="anonymous"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.__ybInstallPrompt=null;window.addEventListener("beforeinstallprompt",function(event){event.preventDefault();window.__ybInstallPrompt=event;window.dispatchEvent(new Event("yb-can-install"));});document.addEventListener("pointerdown",function(event){var menu=document.querySelector(".yb-lang");if(!menu||!menu.open)return;var target=event.target;if(target&&target.closest&&target.closest(".yb-lang"))return;menu.open=false;});document.addEventListener("keydown",function(event){if(event.key==="Escape"){var menu=document.querySelector(".yb-lang");if(menu)menu.open=false;return;}if(event.key!=="Home"||event.repeat||event.ctrlKey||event.metaKey||event.altKey)return;var path=location.pathname;if(path!=="/"&&path!=="/en"&&path!=="/en/"&&path!=="/mr"&&path!=="/mr/")return;var field=event.target;if(field&&(field.tagName==="INPUT"||field.tagName==="TEXTAREA"||field.tagName==="SELECT"||field.isContentEditable))return;var hero=document.getElementById("hero-1");if(!hero)return;event.preventDefault();hero.scrollIntoView({behavior:"smooth",block:"start"});});`,
          }}
        />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-K9LD6M8Z"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <SiteHeader locale={locale} />
        <main>{children}</main>
        <InstallNotice offer={t.installOffer} action={t.installAction} later={t.installLater} installed={t.installed} />
        <SiteFooter />
      </body>
    </html>
  );
}
