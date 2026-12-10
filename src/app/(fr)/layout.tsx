import type { ReactNode } from "react";
import { Shell, metadataFor } from "../shell";

export { viewport } from "../shell";
export const metadata = metadataFor("fr");

// Mise en page racine de la version française (à la racine du site).
export default function FrenchLayout({ children }: { children: ReactNode }) {
  return <Shell lang="fr">{children}</Shell>;
}
