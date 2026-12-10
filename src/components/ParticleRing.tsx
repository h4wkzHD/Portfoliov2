"use client";

import { useEffect, useRef } from "react";

/**
 * Anneau de particules : des milliers de points répartis sur un tore incliné,
 * parcouru de vagues. Au défilement, l'anneau se tord, s'ouvre et se disperse.
 * Canvas 2D, mis en pause hors écran, une seule image fixe si l'utilisateur réduit les mouvements.
 */
export function ParticleRing({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.innerWidth < 768;
    const COUNT = small ? 6000 : 14000;

    // Points de base sur le tore : angle autour de l'anneau (u), autour du tube (v), dispersion aléatoire.
    const U = new Float32Array(COUNT);
    const V = new Float32Array(COUNT);
    const J = new Float32Array(COUNT);
    const S = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i++) {
      U[i] = Math.random() * Math.PI * 2;
      V[i] = Math.random() * Math.PI * 2;
      J[i] = Math.random();
      S[i] = Math.random() < 0.08 ? 2 : 1;
    }

    // Forme bouclier (cybersécurité) : contour dense, surface plus clairsemée, légère épaisseur.
    // Coordonnées x vers la droite, y vers le bas, comme à l'écran.
    const TOP = -0.78;
    const halfW = (y: number) => {
      // Bords droits en haut, puis courbe jusqu'à la pointe basse (y = 0.95)
      if (y < 0.05) return 0.78;
      const k = (y - 0.05) / 0.9;
      return 0.78 * Math.sqrt(Math.max(0, 1 - k * k));
    };
    const shieldEdge = (s: number): [number, number] => {
      // Parcourt le contour : haut, côté droit, pointe, côté gauche (s de 0 à 1)
      const top = 1.56;
      const side = 0.83 + 1.3;
      const per = top + 2 * side;
      let d = s * per;
      if (d < top) return [-0.78 + d, TOP + 0.06 * Math.sin((d / top) * Math.PI)];
      d -= top;
      const right = d < side;
      if (!right) d -= side;
      const f = d / side;
      const y = right ? TOP + f * (0.95 - TOP) : 0.95 - f * (0.95 - TOP);
      const x = halfW(y);
      return [right ? x : -x, y];
    };
    const CX = new Float32Array(COUNT);
    const CY = new Float32Array(COUNT);
    const CZ = new Float32Array(COUNT);
    const CP = new Float32Array(COUNT);
    const D = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i++) {
      let x = 0, y = 0, z = 0;
      const r = Math.random();
      if (r < 0.45) {
        // Contour extérieur
        [x, y] = shieldEdge(Math.random());
        z = (Math.random() - 0.5) * 0.12;
      } else if (r < 0.62) {
        // Contour intérieur, en retrait
        const [ex, ey] = shieldEdge(Math.random());
        x = ex * 0.78;
        y = ey * 0.78 + 0.02;
        z = (Math.random() - 0.5) * 0.08;
      } else if (r < 0.74) {
        // Serrure : un anneau et une fente au centre
        const a = Math.random() * Math.PI * 2;
        if (Math.random() < 0.6) {
          x = Math.cos(a) * 0.14;
          y = -0.08 + Math.sin(a) * 0.14;
        } else {
          x = (Math.random() - 0.5) * 0.08;
          y = 0.04 + Math.random() * 0.26;
        }
        z = (Math.random() - 0.5) * 0.06;
      } else {
        // Remplissage léger
        do {
          x = (Math.random() * 2 - 1) * 0.78;
          y = TOP + Math.random() * (0.95 - TOP);
        } while (Math.abs(x) > halfW(y) * 0.96);
        z = (Math.random() - 0.5) * 0.2;
      }
      CX[i] = x;
      CY[i] = y;
      CZ[i] = z;
      CP[i] = Math.floor(Math.random() * 6);
      D[i] = Math.random();
    }
    const start = performance.now();

    // Couleurs par profondeur (du fond vers l'avant) : bleu profond → bleu accent → blanc.
    const SHADES = ["#0c2d6b", "#1f6feb", "#388bfd", "#58a6ff", "#a5d0ff", "#dbeaff", "#ffffff"];
    const buckets: number[][] = SHADES.map(() => []);
    const px = new Float32Array(COUNT);
    const py = new Float32Array(COUNT);

    let w = 0;
    let h = 0;
    let dpr = 1;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // Avancement du défilement à travers le bloc (0 en haut, 1 quand il sort de l'écran)
    let scroll = 0;
    let scrollTarget = 0;
    const measure = () => {
      const r = canvas.getBoundingClientRect();
      const vh = window.innerHeight;
      scrollTarget = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height) - 0.15) / 0.75);
    };

    // Souris locale uniquement (le nuage ne tourne pas avec la souris) : position dans le canevas et vitesse, pour repousser et entraîner les particules proches
    let mx = -1e5;
    let my = -1e5;
    let mvx = 0;
    let mvy = 0;
    const ox = new Float32Array(COUNT);
    const oy = new Float32Array(COUNT);
    const vx = new Float32Array(COUNT);
    const vy = new Float32Array(COUNT);
    const onPointer = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const nx = e.clientX - r.left;
      const ny = e.clientY - r.top;
      if (mx > -1e4) {
        mvx = nx - mx;
        mvy = ny - my;
      }
      mx = nx;
      my = ny;
    };
    const onLeave = () => {
      mx = my = -1e5;
      mvx = mvy = 0;
    };

    const draw = (t: number) => {
      scroll += (scrollTarget - scroll) * 0.06;
      ctx.clearRect(0, 0, w, h);

      const R = 1;
      const tube = 0.5 + scroll * 0.06;
      const rotY = t * 0.00012 + scroll * 1.6;
      const tilt = 1.18 - scroll * 0.3;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(tilt);
      const sinX = Math.sin(tilt);
      const scale = Math.min(w, h) * 0.3;
      const cx = w / 2;
      const cy = h / 2;
      const time = t * 0.0006;
      const twist = scroll * 1.8;
      const spread = scroll * scroll * 0.35;
      // Condensation en bouclier : l'anneau apparaît, puis se rassemble lentement. Le défilement le défait.
      const since = reduce ? 1e9 : t - start;
      const born = Math.min(1, Math.max(0, (since - 1400) / 4200));
      const condense = born * born * (3 - 2 * born);
      const undo = Math.min(1, Math.max(0, (scroll - 0.3) / 0.45));
      const cloud = condense * (1 - undo * undo * (3 - 2 * undo));
      const rotC = 0.28 * Math.sin(t * 0.00018);
      // Rayon d'influence de la souris et vitesse amortie du curseur
      const RAD = Math.max(90, Math.min(w, h) * 0.16);
      const RAD2 = RAD * RAD;
      mvx *= 0.86;
      mvy *= 0.86;
      const cosC = Math.cos(rotC);
      const sinC = Math.sin(rotC);
      const tiltC = 0.14;
      const CS = small ? 0.8 : 1;
      const cosTC = Math.cos(tiltC);
      const sinTC = Math.sin(tiltC);

      for (const b of buckets) b.length = 0;

      for (let i = 0; i < COUNT; i++) {
        const u = U[i];
        // Torsion de l'anneau au défilement
        const v = V[i] + twist * Math.sin(u * 2 + time);
        // Vagues qui parcourent le tube
        const wave = 0.16 * Math.sin(u * 3 + time * 2.2) * Math.cos(v * 2 - time * 1.4);
        const rr = tube * (1 + wave) * (0.94 + J[i] * 0.06);
        const cu = Math.cos(u);
        const su = Math.sin(u);
        const cv = Math.cos(v);
        const sv = Math.sin(v);
        // Dispersion vers l'extérieur au défilement
        const out = 1 + spread * (0.3 + J[i]);
        let x = (R + rr * cv) * cu * out;
        let y = rr * sv * out + 0.08 * Math.sin(u * 4 + time * 3);
        let z = (R + rr * cv) * su * out;
        // Rotation Y puis inclinaison X
        const x1 = x * cosY - z * sinY;
        const z1 = x * sinY + z * cosY;
        const y1 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;
        x = x1;
        y = y1;
        z = z2;
        // Mélange vers le bouclier, particule par particule pour un effet de rassemblement
        const ci = Math.min(1, Math.max(0, cloud * 1.5 - D[i] * 0.5));
        if (ci > 0) {
          const k = CP[i];
          const breathe = 1 + 0.035 * Math.sin(time * 2.4 + k * 1.7 + U[i] * 2);
          const bx = CX[i] * breathe;
          const by = CY[i] * breathe;
          const bz = CZ[i] * breathe;
          const xc = bx * cosC - bz * sinC;
          const zc0 = bx * sinC + bz * cosC;
          const yc = by * cosTC - zc0 * sinTC;
          const zc = by * sinTC + zc0 * cosTC;
          const e = ci * ci * (3 - 2 * ci);
          x += (xc * CS - x) * e;
          y += (yc * CS - y) * e;
          z += (zc - z) * e;
        }
        const persp = 3.2 / (3.2 + z);
        let sx = cx + x * scale * persp;
        let sy = cy + y * scale * persp;
        // Déformation locale : poussée, tourbillon et entraînement près du curseur, puis retour élastique
        const dx = sx + ox[i] - mx;
        const dy = sy + oy[i] - my;
        const d2 = dx * dx + dy * dy;
        if (d2 < RAD2 && !reduce) {
          const d = Math.sqrt(d2) || 1;
          const f = (1 - d / RAD) ** 2;
          const push = f * 4 * (0.6 + J[i] * 0.8);
          vx[i] += (dx / d) * push - (dy / d) * f * 2.4 + mvx * f * 0.25;
          vy[i] += (dy / d) * push + (dx / d) * f * 2.4 + mvy * f * 0.25;
        }
        if (vx[i] !== 0 || ox[i] !== 0 || vy[i] !== 0 || oy[i] !== 0) {
          vx[i] = (vx[i] - ox[i] * 0.03) * 0.9;
          vy[i] = (vy[i] - oy[i] * 0.03) * 0.9;
          ox[i] += vx[i];
          oy[i] += vy[i];
          if (Math.abs(ox[i]) + Math.abs(oy[i]) + Math.abs(vx[i]) + Math.abs(vy[i]) < 0.02) ox[i] = oy[i] = vx[i] = vy[i] = 0;
          sx += ox[i];
          sy += oy[i];
        }
        px[i] = sx;
        py[i] = sy;
        const depth = Math.min(1, Math.max(0, (1.4 - z) / 2.8));
        buckets[Math.min(SHADES.length - 1, Math.floor(depth * SHADES.length))].push(i);
      }

      ctx.globalCompositeOperation = "lighter";
      for (let k = 0; k < SHADES.length; k++) {
        ctx.fillStyle = SHADES[k];
        ctx.globalAlpha = 0.5 + (k / SHADES.length) * 0.5;
        const list = buckets[k];
        for (let n = 0; n < list.length; n++) {
          const i = list[n];
          const s = S[i] * (1.1 + k * 0.12);
          ctx.fillRect(px[i], py[i], s, s);
        }
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    };

    let raf = 0;
    let visible = true;
    const loop = (t: number) => {
      draw(t);
      raf = visible ? requestAnimationFrame(loop) : 0;
    };

    resize();
    measure();
    scroll = scrollTarget;

    if (reduce) {
      draw(0);
      const onResize = () => {
        resize();
        draw(0);
      };
      window.addEventListener("resize", onResize);
      return () => window.removeEventListener("resize", onResize);
    }

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("scroll", measure);
      window.removeEventListener("pointermove", onPointer);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className={className} />;
}
