"use client";

import { useState } from "react";
import type { Dict } from "@/lib/content";
import { domains } from "@/lib/site";
import { BrandIcon } from "./LogoStrip";
import { brandLogos } from "@/lib/logos";

/**
 * « Compétences » : la liste des domaines à gauche ; à droite, un terminal affiche
 * les outils du domaine survolé (ou sélectionné au clavier / au toucher).
 */
export function SkillsPanel({ t }: { t: Dict["skills"] }) {
  const [active, setActive] = useState(0);
  const d = domains[active];
  const item = t.items[d.id];

  return (
    <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
      <div>
        <p className="eyebrow text-accent-soft">{t.eyebrow}</p>
        <h2 className="display mt-6 text-[clamp(2.25rem,4vw,3.5rem)]">{t.title}</h2>
        <ul className="mt-10 grid gap-3">
          {domains.map((dom, i) => {
            const it = t.items[dom.id];
            const on = active === i;
            return (
              <li key={dom.id}>
                <button
                  type="button"
                  aria-pressed={on}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className={`group flex w-full items-start gap-5 rounded-[16px] p-5 text-left backdrop-blur-xl transition-colors duration-500 sm:p-6 ${
                    on ? "bg-white/[0.08]" : "bg-void/45 hover:bg-white/[0.05]"
                  }`}
                >
                  <span className={`eyebrow mt-[5px] transition-colors ${on ? "text-accent" : "text-moss"}`}>0{i + 1}</span>
                  <span>
                    <span className="block text-[20px] font-medium leading-[1.2] tracking-[-0.015em]">{it.title}</span>
                    <span
                      className={`grid transition-[grid-template-rows,opacity] duration-500 ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                    >
                      <span className="overflow-hidden">
                        <span className="block pt-3 text-[15px] leading-[1.6] text-pearl">{it.text}</span>
                      </span>
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Terminal */}
      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="overflow-hidden rounded-[16px] border border-line bg-black/70 font-mono backdrop-blur-xl">
          <div className="flex items-center gap-2 border-b border-line px-5 py-3.5">
            <span className="h-3 w-3 rounded-full bg-danger/80" />
            <span className="h-3 w-3 rounded-full bg-[#d29922]/80" />
            <span className="h-3 w-3 rounded-full bg-success/80" />
            <span className="ml-3 text-[12px] text-moss">dylan@homelab: ~/skills</span>
          </div>
          <div className="min-h-[420px] p-6 text-[14px] leading-[1.9] sm:p-7" aria-live="polite">
            <p>
              <span className="text-success">dylan@homelab</span>
              <span className="text-moss">:</span>
              <span className="text-accent">~/skills</span>
              <span className="text-moss">$ </span>
              <span className="text-white">ls {d.id}/</span>
            </p>
            <p className="text-moss"># {item.title}</p>
            <ul key={d.id} className="mt-3 grid grid-cols-1 gap-x-6 sm:grid-cols-2">
              {d.tools.map((tool, i) => (
                <li
                  key={tool}
                  className="flex items-center gap-3 text-pearl opacity-0 [animation:term-in_400ms_ease-out_forwards]"
                  style={{ animationDelay: `${i * 55}ms` }}
                >
                  <span className="flex h-[18px] w-[18px] items-center justify-center text-accent">
                    <BrandIcon name={tool} className="h-[16px] w-[16px]" />
                    {!hasIcon(tool) && <span aria-hidden>›</span>}
                  </span>
                  {tool}
                </li>
              ))}
            </ul>
            <p className="mt-4">
              <span className="text-success">dylan@homelab</span>
              <span className="text-moss">:</span>
              <span className="text-accent">~/skills</span>
              <span className="text-moss">$ </span>
              <span className="caret inline-block h-[1.1em] w-[0.6em] translate-y-[3px] bg-accent-soft" />
            </p>
          </div>
        </div>
        <p className="mt-4 text-center text-[13px] text-moss lg:text-left">{t.hint}</p>
      </div>
    </div>
  );
}

function hasIcon(name: string) {
  return name in brandLogos;
}
