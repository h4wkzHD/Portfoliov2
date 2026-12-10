/**
 * Flèche en SVG (trait fin, couleur du texte). Remplace les caractères ↗ / ←,
 * qu'iOS affiche en emoji Apple.
 */
export function Arrow({ dir = "up-right", className = "" }: { dir?: "up-right" | "left"; className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable="false"
      className={`inline-block h-[0.85em] w-[0.85em] shrink-0 align-[-0.05em] ${className}`}
    >
      {dir === "left" ? <path d="M13 8H3M7.5 3.5 3 8l4.5 4.5" /> : <path d="M4.5 11.5l7-7M5.5 4.5h6v6" />}
    </svg>
  );
}
