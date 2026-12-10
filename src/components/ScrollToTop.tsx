"use client";

import { useEffect } from "react";

let fromHistory = false;
if (typeof window !== "undefined") {
  window.addEventListener("popstate", () => {
    fromHistory = true;
  });
}

/**
 * Chaque nouvelle page s'ouvre en haut. Next.js garde la position de défilement quand il croit la page
 * déjà visible, ce qui arrive ici à cause du fond fixe. Le retour arrière garde sa position.
 */
export function ScrollToTop() {
  useEffect(() => {
    if (fromHistory) {
      fromHistory = false;
      return;
    }
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);
  return null;
}
