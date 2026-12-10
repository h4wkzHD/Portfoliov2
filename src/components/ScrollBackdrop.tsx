"use client";

import { useEffect, useRef } from "react";

// Positions (en % de la fenêtre) et intensités des halos selon l'avancement du défilement (0 → 1).
type Key = { p: number; x: number; y: number; s: number; o: number };
const BLOBS: { color: string; keys: Key[] }[] = [
  {
    color: "88,166,255", // bleu accent
    keys: [
      { p: 0, x: 72, y: 8, s: 1.1, o: 0.55 },
      { p: 0.3, x: 18, y: 40, s: 1.2, o: 0.45 },
      { p: 0.6, x: 78, y: 55, s: 1, o: 0.5 },
      { p: 1, x: 70, y: 85, s: 1.25, o: 0.6 },
    ],
  },
  {
    color: "63,185,80", // vert (succès)
    keys: [
      { p: 0, x: 12, y: 85, s: 0.8, o: 0.25 },
      { p: 0.35, x: 82, y: 70, s: 1, o: 0.3 },
      { p: 0.7, x: 20, y: 30, s: 0.9, o: 0.25 },
      { p: 1, x: 30, y: 95, s: 1, o: 0.3 },
    ],
  },
  {
    color: "31,111,235", // bleu profond
    keys: [
      { p: 0, x: 40, y: 100, s: 1, o: 0.3 },
      { p: 0.5, x: 50, y: 10, s: 1.1, o: 0.25 },
      { p: 1, x: 90, y: 40, s: 1, o: 0.3 },
    ],
  },
];

function sample(keys: Key[], p: number): Key {
  let i = 0;
  while (i < keys.length - 2 && p > keys[i + 1].p) i++;
  const a = keys[i];
  const b = keys[i + 1];
  const t = Math.min(1, Math.max(0, (p - a.p) / (b.p - a.p)));
  const e = t * t * (3 - 2 * t);
  return {
    p,
    x: a.x + (b.x - a.x) * e,
    y: a.y + (b.y - a.y) * e,
    s: a.s + (b.s - a.s) * e,
    o: a.o + (b.o - a.o) * e,
  };
}

/**
 * Fond unique et continu de la page : des halos lumineux qui glissent et changent d'intensité
 * pendant le défilement, pour qu'aucune section ne semble "découpée".
 */
export function ScrollBackdrop() {
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    let raf = 0;
    let current = 0;
    let target = 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const apply = (p: number) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      BLOBS.forEach((b, i) => {
        const el = refs.current[i];
        if (!el) return;
        const k = sample(b.keys, p);
        el.style.transform = `translate3d(${(k.x / 100) * vw}px, ${(k.y / 100) * vh}px, 0) translate(-50%, -50%) scale(${k.s})`;
        el.style.opacity = String(k.o);
      });
    };

    const measure = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      target = max > 0 ? window.scrollY / max : 0;
    };

    const tick = () => {
      current += (target - current) * 0.08;
      apply(current);
      raf = Math.abs(target - current) > 0.0005 ? requestAnimationFrame(tick) : 0;
    };

    const onScroll = () => {
      measure();
      if (reduce) return apply(target);
      if (!raf) raf = requestAnimationFrame(tick);
    };

    measure();
    current = target;
    apply(current);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-void">
      {BLOBS.map((b, i) => (
        <div
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          className="absolute left-0 top-0 h-[110vmax] w-[110vmax] rounded-full will-change-transform"
          style={{ background: `radial-gradient(closest-side, rgba(${b.color},0.55), rgba(${b.color},0.12) 55%, transparent)` }}
        />
      ))}
      {/* Voile sombre pour garder le contraste du texte */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(13,17,23,0.6)_80%)]" />
    </div>
  );
}
