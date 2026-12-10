"use client";

import { useEffect, useRef } from "react";

type Props = { lines: [string, string]; className?: string };

/**
 * Titre géant sur deux lignes qui glissent en sens opposés pendant le défilement.
 * Les lignes arrivent de loin sur les côtés, se posent entières l'une sous l'autre au centre de l'écran
 * (où elles ne font que dériver lentement, pour rester lisibles), puis repartent en sens inverse.
 * La police garde sa grande taille et ne rétrécit que si une ligne ne tient pas dans la largeur.
 */
export function SlidingHeadline({ lines, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const l1 = useRef<HTMLSpanElement>(null);
  const l2 = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const a = l1.current;
    const b = l2.current;
    if (!el || !a || !b) return;

    // Ajuste la taille : grande par défaut (CSS), réduite seulement si une ligne déborde.
    const fit = () => {
      a.style.fontSize = "";
      b.style.fontSize = "";
      const avail = el.clientWidth * 0.94;
      const widest = Math.max(a.scrollWidth, b.scrollWidth);
      if (widest > avail) {
        const size = parseFloat(getComputedStyle(a).fontSize) * (avail / widest);
        a.style.fontSize = b.style.fontSize = `${size}px`;
      }
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const update = () => {
      raf = 0;
      if (reduce) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // -1 : le titre entre par le bas ; 0 : il est centré à l'écran ; +1 : il sort par le haut
      const p = Math.min(1, Math.max(-1, (r.top + r.height / 2 - vh / 2) / -(vh / 2 + r.height / 2)));
      // Dérive lente au centre (jamais figée), puis accélération douce vers les côtés
      const edge = Math.max(0, (Math.abs(p) - 0.28) / 0.72);
      const f = 0.12 * p + 0.88 * Math.sign(p) * edge * edge;
      const travel = window.innerWidth * 0.75;
      a.style.transform = `translate3d(${-f * travel}px,0,0)`;
      b.style.transform = `translate3d(${f * travel}px,0,0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onResize = () => {
      fit();
      onScroll();
    };

    fit();
    update();
    document.fonts?.ready.then(onResize);
    const ro = new ResizeObserver(onResize);
    ro.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const line = "display text-aurora inline-block whitespace-nowrap text-[clamp(4.5rem,15vw,15rem)] will-change-transform";
  return (
    <div ref={ref} aria-label={lines.join(" ")} role="heading" aria-level={2} className={`overflow-hidden text-center ${className}`}>
      <div className="leading-[1]">
        <span ref={l1} aria-hidden className={`${line} leading-[1]`}>
          {lines[0]}
        </span>
      </div>
      <div className="leading-[1.1]">
        <span ref={l2} aria-hidden className={`${line} leading-[1.1]`}>
          {lines[1]}
        </span>
      </div>
    </div>
  );
}
