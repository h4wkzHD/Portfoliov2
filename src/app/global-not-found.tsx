import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "./shell";

export const metadata: Metadata = {
  title: "404 | Dylan Hacquard",
  description: "This page does not exist.",
};

export default function GlobalNotFound() {
  return (
    <Shell lang="en">
      <main className="flex min-h-dvh flex-col items-center justify-center bg-[radial-gradient(ellipse_at_50%_80%,rgba(88,166,255,0.25),transparent_60%)] px-5 text-center">
        <p className="eyebrow text-accent-soft">Error 404</p>
        <h1 className="display mt-6 text-[clamp(2.5rem,6vw,5rem)]">This page does not exist.</h1>
        <p className="mt-4 font-mono text-moss">$ cd ~ <span className="text-white/40"># Cette page n&apos;existe pas.</span></p>
        <div className="mt-10 flex gap-4">
          <Link href="/" className="btn-grad h-12 px-5">Home</Link>
          <Link href="/fr" className="btn-line h-12 px-5">Accueil</Link>
        </div>
      </main>
    </Shell>
  );
}
