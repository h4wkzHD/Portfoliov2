import type { Metadata, Viewport } from "next";
import { Suspense, type ReactNode } from "react";
import { Host_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { dictionaries, type Lang } from "@/lib/content";
import { site } from "@/lib/site";
import "./globals.css";

const host = Host_Grotesk({ variable: "--font-host", subsets: ["latin", "latin-ext"], display: "swap" });

export const viewport: Viewport = {
  themeColor: "#0d1117",
};

/** Métadonnées par langue, avec les liens hreflang vers l'autre version. */
export function metadataFor(lang: Lang): Metadata {
  const t = dictionaries[lang].meta;
  return {
    metadataBase: new URL(site.url),
    title: t.title,
    description: t.description,
    authors: [{ name: site.name }],
    creator: site.name,
    alternates: { canonical: lang === "fr" ? "/" : "/en", languages: { fr: "/", en: "/en", "x-default": "/" } },
    openGraph: {
      title: t.title,
      description: t.description,
      url: lang === "fr" ? "/" : "/en",
      siteName: site.name,
      locale: lang === "fr" ? "fr_FR" : "en_GB",
      alternateLocale: lang === "fr" ? "en_GB" : "fr_FR",
      type: "website",
    },
    twitter: { card: "summary_large_image", title: t.title, description: t.description },
  };
}

/** Squelette HTML commun aux deux mises en page racines (français et anglais). */
export function Shell({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang} className={`${host.variable} antialiased`}>
      <body className="min-h-dvh font-sans">
        {children}
        <Suspense fallback={null}>
          <Analytics />
          <SpeedInsights />
        </Suspense>
      </body>
    </html>
  );
}
