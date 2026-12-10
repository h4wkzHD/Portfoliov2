"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Logo } from "./Logo";
import { site } from "@/lib/site";
import type { Dict, Lang } from "@/lib/content";
import { Arrow } from "./Arrow";

/** Sélecteur de langue discret : deux mots, la langue active en blanc, l'autre en retrait. */
export function LangSwitch({ lang, alt, label }: { lang: Lang; alt: string; label: string }) {
  const other: Lang = lang === "fr" ? "en" : "fr";
  return (
    <span className="flex items-center gap-2 text-[12px] font-medium tracking-[0.18em]">
      <span aria-current="true" className="text-white">{lang.toUpperCase()}</span>
      <span aria-hidden className="text-white/25">/</span>
      <a href={alt} hrefLang={other} lang={other} aria-label={label} className="-mx-2 px-2 py-3 text-white/45 transition-colors hover:text-white">
        {other.toUpperCase()}
      </a>
    </span>
  );
}

type Props = {
  t: Dict["nav"];
  lang: Lang;
  /** Lien vers la même page dans l'autre langue */
  alt: string;
  /** Lien vers l'accueil de la langue courante */
  home: string;
};

export function Nav({ t, lang, alt, home }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled && !open ? "bg-void/55 backdrop-blur-xl" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1360px] items-center px-5 md:px-10">
          <Link href={home} aria-label={t.top} onClick={() => setOpen(false)}>
            <Logo />
          </Link>
          <div className="ml-auto flex items-center gap-5 sm:gap-6">
            <span className="block">
              <LangSwitch lang={lang} alt={alt} label={t.switchLabel} />
            </span>
            <a href="#contact" className="btn-grad hidden h-10 px-5 sm:inline-flex">
              {t.cta} <Arrow />
            </a>
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-[4px] bg-white/[0.07] transition-colors hover:bg-white/[0.14]"
              aria-label={open ? t.close : t.open}
              aria-expanded={open}
              aria-controls="menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-3 w-[18px]">
                <span className={`absolute left-0 top-0 h-px w-full bg-white transition-transform duration-300 ${open ? "translate-y-[5.5px] rotate-45" : ""}`} />
                <span className={`absolute left-0 top-[5.5px] h-px w-full bg-white transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
                <span className={`absolute bottom-0 left-0 h-px w-full bg-white transition-transform duration-300 ${open ? "-translate-y-[5.5px] -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="menu"
        className={`fixed inset-0 z-40 overflow-y-auto bg-void/92 backdrop-blur-2xl transition-opacity duration-500 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
      >
        <div className="mx-auto flex min-h-full max-w-[1360px] flex-col justify-between gap-12 px-5 pb-10 pt-28 md:px-10">
          <nav aria-label="Menu" className="flex flex-col gap-2 md:gap-3">
            {t.links.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                style={{ transitionDelay: open ? `${80 + i * 50}ms` : "0ms" }}
                className={`group flex flex-col gap-1 py-2 transition-all duration-700 md:flex-row md:items-baseline md:gap-8 ${
                  open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                }`}
              >
                <span className="flex items-baseline gap-5">
                  <span className="eyebrow text-pearl">0{i + 1}</span>
                  <span className="display text-[clamp(2.25rem,6vw,4.5rem)] transition-colors group-hover:text-accent-soft">{item.label}</span>
                </span>
                <span className="pl-9 text-[15px] text-pearl transition-colors group-hover:text-white md:pl-0">{item.hint}</span>
              </Link>
            ))}
            <a
              href="#contact"
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${80 + t.links.length * 50}ms` : "0ms" }}
              className={`group flex items-baseline gap-5 py-2 transition-all duration-700 ${open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
            >
              <span className="eyebrow text-pearl">0{t.links.length + 1}</span>
              <span className="display text-[clamp(2.25rem,6vw,4.5rem)] text-aurora">Contact</span>
              <Arrow className="self-center text-[clamp(1.75rem,4.5vw,3.25rem)] text-accent-soft" />
            </a>
          </nav>
          <div className="flex flex-col justify-between gap-6 text-[13px] uppercase tracking-[0.16em] text-pearl sm:flex-row sm:items-center">
            <LangSwitch lang={lang} alt={alt} label={t.switchLabel} />
            <a href={`mailto:${site.email}`} tabIndex={open ? 0 : -1} className="hover:text-white">{site.email}</a>
            <div className="flex gap-6">
              <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1} className="hover:text-white">LinkedIn</a>
              <a href={site.links.github} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1} className="hover:text-white">GitHub</a>
              <a href={site.links.tryhackme} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1} className="hover:text-white">TryHackMe</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
