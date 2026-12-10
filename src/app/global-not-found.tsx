import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "./shell";

export const metadata: Metadata = {
  title: "404 | Dylan Hacquard",
  description: "Cette page n'existe pas.",
};

export default function GlobalNotFound() {
  return (
    <Shell lang="fr">
      <main className="flex min-h-dvh flex-col items-center justify-center bg-[radial-gradient(ellipse_at_50%_80%,rgba(88,166,255,0.25),transparent_60%)] px-5 text-center">
        <p className="eyebrow text-accent-soft">Erreur 404</p>
        <h1 className="display mt-6 text-[clamp(2.5rem,6vw,5rem)]">Cette page n&apos;existe pas.</h1>
        <p className="mt-4 font-mono text-moss">$ cd ~ <span className="text-white/40"># This page does not exist.</span></p>
        <div className="mt-10 flex gap-4">
          <Link href="/" className="btn-grad h-12 px-5">Accueil</Link>
          <Link href="/en" className="btn-line h-12 px-5">Home</Link>
        </div>
      </main>
    </Shell>
  );
}
