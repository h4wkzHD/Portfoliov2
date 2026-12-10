import { site } from "@/lib/site";
import type { Dict } from "@/lib/content";
import { Arrow } from "./Arrow";
import { LinkedInIcon, MailIcon } from "./Icons";
import { BrandIcon } from "./LogoStrip";

export function Footer({ t, nav }: { t: Dict["footer"]; nav: Dict["nav"] }) {
  const socials = [
    { label: "LinkedIn", href: site.links.linkedin, icon: LinkedInIcon() },
    { label: "GitHub", href: site.links.github, icon: <BrandIcon name="GitHub" className="h-[18px] w-[18px]" /> },
    { label: "TryHackMe", href: site.links.tryhackme, icon: <BrandIcon name="TryHackMe" className="h-[18px] w-[18px]" /> },
  ];
  return (
    <footer className="relative overflow-hidden">
      {/* Halo lumineux propre au pied de page */}
      <div aria-hidden className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_35%)]">
        <div className="absolute -right-[15%] top-[10%] h-[900px] w-[900px] rounded-full bg-[radial-gradient(closest-side,rgba(88,166,255,0.32),rgba(88,166,255,0.07)_60%,transparent)]" />
        <div className="absolute -top-[40%] left-[20%] h-[700px] w-[700px] rounded-full bg-[radial-gradient(closest-side,rgba(63,185,80,0.1),transparent)]" />
      </div>

      <div className="relative mx-auto max-w-[1360px] px-5 pb-10 pt-28 md:px-10 md:pt-36">
        <div className="flex flex-col justify-between gap-14 md:flex-row">
          <p className="display max-w-[620px] text-[clamp(2.5rem,5vw,4.25rem)] leading-[1]">{t.slogan}</p>
          <div className="flex flex-col items-start gap-7 md:items-end">
            <p className="text-[clamp(1.75rem,2.6vw,2.25rem)] tracking-[-0.02em]">{t.contactTitle}</p>
            <a href="#contact" className="btn-grad h-[54px] px-6">
              {t.contactCta} <Arrow />
            </a>
          </div>
        </div>

        <div className="mt-24 flex flex-col justify-between gap-10 md:mt-32 md:flex-row md:items-end">
          <nav aria-label={t.linksLabel}>
            <ul className="flex flex-wrap items-center gap-y-2 text-[clamp(1rem,1.4vw,1.25rem)] uppercase text-white/75">
              {[...nav.links, { href: "#contact", label: "Contact", hint: "" }].map((l, i) => (
                <li key={l.href} className="flex items-center">
                  {i > 0 && <span aria-hidden className="mx-4 h-5 w-px bg-white/30" />}
                  <a href={l.href} className="transition-colors hover:text-white">{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-wrap items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 items-center gap-2.5 rounded-full border border-white/40 px-4 text-[14px] text-white/85 transition-colors hover:border-white hover:bg-white hover:text-void"
              >
                {s.icon}
                <span>{s.label}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="mt-24 flex flex-col justify-between gap-3 text-[11px] font-medium uppercase tracking-[0.18em] text-white/70 sm:flex-row">
          <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 hover:text-white">
            {MailIcon("h-[14px] w-[14px]")} {site.email}
          </a>
          <span>©2026 {t.rights}</span>
        </div>
      </div>
    </footer>
  );
}
