import type { ReactNode } from "react";
import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { ScrollBackdrop } from "./ScrollBackdrop";
import { ScrollToTop } from "./ScrollToTop";
import { dictionaries, type Lang } from "@/lib/content";
import { href } from "@/lib/site";

/** Habillage commun : fond continu, menu, pied de page. */
export function SiteChrome({ lang, path, children }: { lang: Lang; path: string; children: ReactNode }) {
  const t = dictionaries[lang];
  const alt = href(lang === "fr" ? "en" : "fr", path);
  return (
    <>
      <a href="#top" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-[4px] focus:bg-white focus:px-4 focus:py-2 focus:text-void">
        {t.skip}
      </a>
      <ScrollToTop />
      <ScrollBackdrop />
      <Nav t={t.nav} lang={lang} alt={alt} home={t.home} />
      <main id="top">{children}</main>
      <Footer t={t.footer} nav={t.nav} />
    </>
  );
}
