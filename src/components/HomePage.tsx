import Image from "next/image";
import { SiteChrome } from "@/components/SiteChrome";
import { ParticleRing } from "@/components/ParticleRing";
import { Reveal } from "@/components/Reveal";
import { LogoStrip, BrandIcon } from "@/components/LogoStrip";
import { SlidingHeadline } from "@/components/SlidingHeadline";
import { SkillsPanel } from "@/components/SkillsPanel";
import { Portrait } from "@/components/Portrait";
import { dictionaries, type Dict, type Lang } from "@/lib/content";
import { projects, site, toolCount } from "@/lib/site";
import { Arrow } from "./Arrow";
import { DownloadIcon, LinkedInIcon, MailIcon } from "./Icons";

const wrap = "mx-auto max-w-[1360px] px-5 md:px-10";

export function HomePage({ lang }: { lang: Lang }) {
  const t = dictionaries[lang];
  return (
    <SiteChrome lang={lang} path="/">
      <Hero t={t.hero} />
      <section aria-label={t.tech} className="relative py-16 md:py-20">
        <p className="eyebrow mb-10 px-5 text-center text-pearl">{t.tech}</p>
        <LogoStrip />
      </section>
      <Approach t={t.approach} />
      <About t={t.about} />
      <section id="competences" className="py-24 md:py-32">
        <div className={wrap}>
          <Reveal className="glass dot-grid relative overflow-hidden rounded-[28px] p-5 sm:p-8 lg:p-12">
            <SkillsPanel t={t.skills} />
          </Reveal>
        </div>
      </section>
      <Stats t={t.stats} />
      <Projects t={t.projects} />
      <Journey t={t.path} />
      <Contact t={t.contact} />
    </SiteChrome>
  );
}

/** En-tête de bloc centré : surtitre, titre, phrase. */
function Heading({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  return (
    <Reveal className="mx-auto max-w-[760px] text-center">
      <p className="eyebrow text-accent-soft">{eyebrow}</p>
      <h2 className="display mt-6 text-[clamp(2.25rem,4.6vw,4rem)]">{title}</h2>
      {children && <p className="mx-auto mt-6 max-w-[620px] text-[18px] leading-[1.6] text-pearl">{children}</p>}
    </Reveal>
  );
}

function Hero({ t }: { t: Dict["hero"] }) {
  return (
    <section className="relative overflow-x-clip">
      <div className={`${wrap} relative z-10 flex flex-col items-center pt-[max(150px,22vh)] text-center`}>
        <p className="inline-flex items-center gap-2.5 rounded-full bg-white/[0.06] px-4 py-2 text-[13px] text-pearl backdrop-blur-xl">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
          </span>
          {t.status}
        </p>
        <p className="eyebrow mt-9 text-[13px] tracking-[0.42em] text-white/90">{t.eyebrow}</p>
        <h1 className="display mt-7 max-w-[1050px] text-[clamp(2.5rem,5.4vw,5.25rem)] leading-[1.04]">
          {t.title[0]}
          <br /> {t.title[1]}
          <span className="text-aurora">{t.title[2]}</span>
        </h1>
        <p className="mt-8 max-w-[600px] text-[18px] leading-[1.6] text-pearl">{t.text}</p>
        <div className="mt-11 flex w-full max-w-[340px] flex-col items-stretch gap-3 sm:w-auto sm:max-w-none sm:flex-row">
          <a href="#contact" className="btn-grad h-[54px] justify-center px-6">
            {t.cta} <Arrow />
          </a>
          {site.cv && (
            <a href={site.cv} download className="btn-line h-[54px] justify-center px-6">
              {t.cv} {DownloadIcon()}
            </a>
          )}
        </div>
      </div>
      {/* Anneau de particules : se rassemble en bouclier, puis se tord et se disperse au défilement */}
      <div className="relative -mt-[10vh] h-[80vh] min-h-[480px] sm:-mt-[18vh] sm:h-[120vh] sm:min-h-[720px] [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_80%,transparent)]">
        <div aria-hidden className="absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(88,166,255,0.24),transparent)]" />
        <ParticleRing className="absolute inset-0 h-full w-full" />
      </div>
    </section>
  );
}

function Approach({ t }: { t: Dict["approach"] }) {
  return (
    <section aria-label={t.lines.join(" ")} className="relative pb-10 pt-24 md:pt-40">
      <SlidingHeadline lines={t.lines} />
      <div className={`${wrap} mt-14 flex justify-end`}>
        <Reveal className="max-w-[420px]">
          <p className="text-[20px] leading-[1.5] text-white/90">{t.text}</p>
          <a href="#projets" className="btn-line mt-8 h-12 px-5">
            {t.cta} <Arrow />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function About({ t }: { t: Dict["about"] }) {
  return (
    <section id="a-propos" className="overflow-x-clip py-24 md:py-32">
      <div className={`${wrap} grid items-center gap-20 md:grid-cols-[0.9fr_1.1fr] md:gap-16 lg:gap-24`}>
        <Reveal className="group">
          <Portrait photo={site.photo} alt={t.portrait} />
          <p className="eyebrow mt-10 text-center text-moss">{t.location}</p>
        </Reveal>
        <Reveal delay={120}>
          <p className="eyebrow text-accent-soft">{t.eyebrow}</p>
          <h2 className="display mt-6 text-[clamp(2.25rem,4.2vw,3.75rem)]">{t.title}</h2>
          <p className="mt-8 text-[20px] leading-[1.55] text-white/90">{t.intro}</p>
          {t.paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className="mt-5 text-[16px] leading-[1.7] text-pearl">{p}</p>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/** Grille « bento » : une grande carte claire, trois cartes sombres. */
function Stats({ t }: { t: Dict["stats"] }) {
  const items = t.items.map((s) => (s.v === "tools" ? { ...s, v: String(toolCount) } : s));
  const [main, wide, a, b] = items;
  const dark = "glass dot-grid relative flex flex-col justify-between overflow-hidden rounded-[20px] p-7 md:p-9";
  const value = "display whitespace-nowrap leading-[0.9]";
  return (
    <section aria-label={t.title} className="py-24 md:py-32">
      <div className={wrap}>
        <Heading eyebrow={t.eyebrow} title={t.title}>{t.text}</Heading>
        <dl className="mt-20 grid gap-4 md:grid-cols-3 md:grid-rows-[minmax(250px,auto)_minmax(250px,auto)] md:gap-5">
          <Reveal className="relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[20px] bg-[linear-gradient(180deg,#cfe5ff_0%,#e6f1ff_45%,#fbfdff_100%)] p-7 text-void md:row-span-2 md:p-9">
            <div aria-hidden className="absolute inset-0 bg-[radial-gradient(rgba(13,17,23,0.08)_1px,transparent_1px)] bg-[size:22px_22px]" />
            <dt className="eyebrow relative max-w-[240px] text-void/80">{main.l}</dt>
            <dd className={`${value} relative text-[clamp(5rem,10vw,9rem)]`}>{main.v}</dd>
          </Reveal>
          {[wide, a, b].map((s, i) => (
            <Reveal key={s.l} delay={80 + i * 80} className={`${dark} min-h-[240px] ${i === 0 ? "md:col-span-2" : ""}`}>
              <dt className="eyebrow max-w-[260px] text-white/85">{s.l}</dt>
              <dd className={`${value} text-aurora mt-10 text-[clamp(4rem,8vw,7.5rem)]`}>{s.v}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Projects({ t }: { t: Dict["projects"] }) {
  return (
    <section id="projets" className="pb-24 pt-12 md:pb-32">
      <SlidingHeadline lines={t.lines} />
      <div className={`${wrap} mt-20`}>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => {
            const it = t.items[p.id];
            const link = "demo" in p ? p.demo : "code" in p ? p.code : undefined;
            return (
              <Reveal key={p.id} as="li" delay={(i % 3) * 110} className="glass group relative flex flex-col overflow-hidden rounded-[20px]">
                <div aria-hidden className="absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-accent-soft/70 to-transparent" />
                <div className="relative aspect-[16/10] overflow-hidden bg-surface">
                  <Image
                    src={p.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 420px, (min-width: 768px) 50vw, 100vw"
                    className="object-cover opacity-80 grayscale-[60%] transition-[transform,filter,opacity] duration-700 group-hover:scale-[1.04] group-hover:opacity-100 group-hover:grayscale-0"
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-void/80 via-void/10 to-accent-deep/10" />
                </div>
                <div className="flex flex-1 flex-col p-7 md:p-8">
                  <p className="eyebrow text-accent-soft">{t.eyebrow} 0{i + 1}</p>
                  <h3 className="mt-5 text-[23px] font-medium leading-[1.2] tracking-[-0.02em]">
                    {link ? (
                      <a href={link} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0 after:z-20">
                        {it.title}
                      </a>
                    ) : (
                      it.title
                    )}
                  </h3>
                  <p className="mt-4 text-[15px] leading-[1.6] text-pearl">{it.text}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {p.tags.map((tag) => (
                      <li key={tag} className="rounded-full border border-line px-3 py-1 font-mono text-[12px] text-moss">
                        {tag}
                      </li>
                    ))}
                  </ul>
                  {("code" in p || "demo" in p) && (
                    <div className="relative z-30 mt-auto flex gap-6 pt-8 text-[13px] font-medium uppercase tracking-[0.16em]">
                      {"code" in p && (
                        <a href={p.code} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-white/85 transition-colors hover:text-accent-soft">
                          <BrandIcon name="GitHub" className="h-[15px] w-[15px]" /> {t.code} <Arrow />
                        </a>
                      )}
                      {"demo" in p && (
                        <a href={p.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-white/85 transition-colors hover:text-accent-soft">
                          {t.demo} <Arrow />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Journey({ t }: { t: Dict["path"] }) {
  return (
    <section id="parcours" className="py-24 md:py-32">
      <div className="mx-auto max-w-[1000px] px-5 md:px-10">
        <Heading eyebrow={t.eyebrow} title={t.title}>{t.text}</Heading>
        <ol className="relative mt-20">
          <div aria-hidden className="absolute bottom-4 left-[11px] top-4 w-px bg-gradient-to-b from-accent via-line to-transparent md:left-1/2" />
          {t.items.map((s, i) => {
            const right = i % 2 === 1;
            return (
              <Reveal
                key={s.title}
                as="li"
                delay={i * 90}
                className={`relative mb-10 pl-12 last:mb-0 md:w-1/2 md:pl-0 ${right ? "md:ml-auto md:pl-14" : "md:pr-14 md:text-right"}`}
              >
                <span
                  aria-hidden
                  className={`absolute left-[5px] top-8 h-[13px] w-[13px] rounded-full border-2 md:top-8 ${right ? "md:-left-[6.5px]" : "md:left-auto md:-right-[6.5px]"} ${
                    "current" in s && s.current ? "border-accent bg-accent" : "border-accent-soft bg-void"
                  }`}
                />
                <div className="glass rounded-[20px] p-7">
                  <p className={`eyebrow ${"current" in s && s.current ? "text-accent" : "text-accent-soft"}`}>{s.status}</p>
                  <h3 className="mt-4 text-[22px] font-medium leading-[1.2] tracking-[-0.02em]">{s.title}</h3>
                  <p className="mt-3 text-[15px] leading-[1.6] text-pearl">{s.text}</p>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function Contact({ t }: { t: Dict["contact"] }) {
  const rows = [
    { label: t.rows.email, value: site.email, href: `mailto:${site.email}`, icon: MailIcon("h-[22px] w-[22px]") },
    { label: t.rows.linkedin, value: "in/dylan-hacquard", href: site.links.linkedin, icon: LinkedInIcon("h-[22px] w-[22px]") },
    { label: t.rows.github, value: "h4wkzHD", href: site.links.github, icon: <BrandIcon name="GitHub" /> },
    { label: t.rows.tryhackme, value: "hawkzhd", href: site.links.tryhackme, icon: <BrandIcon name="TryHackMe" /> },
  ];
  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="mx-auto max-w-[1120px] px-5 md:px-10">
        <Heading eyebrow={t.eyebrow} title={t.title}>{t.text}</Heading>
        <Reveal className="glass dot-grid mt-16 overflow-hidden rounded-[28px] p-3 sm:p-4">
          <ul className="grid gap-2">
            {rows.map((r) => {
              const external = !r.href.startsWith("mailto:");
              return (
                <li key={r.label}>
                  <a
                    href={r.href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-5 rounded-[20px] bg-void/45 px-5 py-6 transition-colors duration-500 hover:bg-white/[0.08] sm:px-8 sm:py-7"
                  >
                    <span className="text-white/70 transition-colors group-hover:text-accent-soft">{r.icon}</span>
                    <span className="eyebrow hidden w-[120px] text-moss sm:block">{r.label}</span>
                    <span className="display min-w-0 flex-1 truncate text-[clamp(1.25rem,3vw,2.25rem)] transition-colors group-hover:text-accent-soft">
                      {r.value}
                    </span>
                    <Arrow className="text-[22px] text-white/60 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                  </a>
                </li>
              );
            })}
          </ul>
        </Reveal>
        {site.cv && (
          <div className="mt-12 flex justify-center">
            <a href={site.cv} download className="btn-grad h-[54px] px-6">
              {t.cv} {DownloadIcon()}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
