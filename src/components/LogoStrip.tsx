import type { ReactNode } from "react";
import { brandLogos } from "@/lib/logos";

/** Pictogramme d'une marque Simple Icons (24x24). */
export function BrandIcon({ name, className = "h-[22px] w-[22px]" }: { name: string; className?: string }) {
  const logo = brandLogos[name];
  if (!logo) return null;
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden focusable="false" fill="currentColor">
      <path d={logo.path} />
    </svg>
  );
}

export const MsSquares = (
  <svg viewBox="0 0 24 24" className="h-[20px] w-[20px]" aria-hidden fill="currentColor">
    <rect x="1" y="1" width="10.5" height="10.5" />
    <rect x="12.5" y="1" width="10.5" height="10.5" />
    <rect x="1" y="12.5" width="10.5" height="10.5" />
    <rect x="12.5" y="12.5" width="10.5" height="10.5" />
  </svg>
);

export const AwsMark = (
  <svg viewBox="0 0 40 24" className="h-[22px] w-[36px]" aria-hidden fill="none" stroke="currentColor">
    <text x="1" y="13" fill="currentColor" stroke="none" fontSize="14" fontWeight="700" fontFamily="Arial, sans-serif">aws</text>
    <path d="M4 17.5 C14 22.5 26 22.5 34 17.5" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M30.5 16 L34.5 17.2 L33 21" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Pastille texte pour les outils sans logo libre (Zabbix…). */
const Badge = (label: string) => (
  <span className="flex h-[22px] items-center rounded-[3px] border border-current px-1.5 text-[11px] font-semibold tracking-[0.08em]">{label}</span>
);

type Item = { name: string; icon: ReactNode };

const brand = (name: string): Item => ({ name, icon: <BrandIcon name={name} /> });

// Ordre mêlé pour que chaque domaine soit visible à l'écran.
const top: Item[] = [
  brand("Cisco"),
  brand("Proxmox"),
  brand("Kali Linux"),
  brand("Ansible"),
  { name: "Microsoft Azure", icon: MsSquares },
  brand("Grafana"),
  brand("OPNsense"),
  brand("Docker"),
  brand("Metasploit"),
  { name: "AWS", icon: AwsMark },
  brand("Prometheus"),
  brand("Linux"),
];
const bottom: Item[] = [
  { name: "Windows Server", icon: MsSquares },
  brand("Wireshark"),
  brand("VMware"),
  brand("Burp Suite"),
  brand("Python"),
  { name: "Zabbix", icon: Badge("Z") },
  brand("HAProxy"),
  brand("Debian"),
  brand("TryHackMe"),
  brand("Traefik"),
  brand("Bash"),
  brand("GitHub"),
];

function Row({ items, reverse }: { items: Item[]; reverse?: boolean }) {
  const list = (hidden?: boolean) => (
    <ul aria-hidden={hidden} className="flex shrink-0 items-center">
      {items.map((it) => (
        <li key={it.name} className="flex items-center gap-3 px-9 text-white/55 transition-colors duration-300 hover:text-white">
          {it.icon}
          <span className="whitespace-nowrap text-[17px] font-medium tracking-[-0.01em]">{it.name}</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`${reverse ? "animate-marquee-rev" : "animate-marquee"} flex w-max group-hover:[animation-play-state:paused]`}>
      {list()}
      {list(true)}
    </div>
  );
}

/** Bandeau des technologies sur deux lignes qui défilent en sens opposés. */
export function LogoStrip() {
  return (
    <div className="group relative flex flex-col gap-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
      <Row items={top} />
      <Row items={bottom} reverse />
    </div>
  );
}
