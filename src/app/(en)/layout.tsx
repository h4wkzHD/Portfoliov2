import type { ReactNode } from "react";
import { Shell, metadataFor } from "../shell";

export { viewport } from "../shell";
export const metadata = metadataFor("en");

// Mise en page racine de la version anglaise (à la racine du site).
export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <Shell lang="en">{children}</Shell>;
}
