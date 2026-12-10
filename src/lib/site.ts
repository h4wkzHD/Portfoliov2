// Données du site indépendantes de la langue. Les textes (FR / EN) sont dans content.ts.
export const site = {
  name: "Dylan Hacquard",
  url: "https://hawkzhd.ovh",
  email: "dylanhacquard@gmail.com",
  photo: "/images/dylan.jpg",
  /**
   * CV téléchargeable : déposer le PDF dans public/cv/dylan-hacquard-cv.pdf puis remplacer null
   * par "/cv/dylan-hacquard-cv.pdf". Tant que la valeur est null, les boutons CV sont masqués.
   */
  cv: null as string | null,
  links: {
    linkedin: "https://www.linkedin.com/in/dylan-hacquard/",
    github: "https://github.com/h4wkzHD",
    tryhackme: "https://tryhackme.com/p/hawkzhd",
  },
};

/** Liens internes dans la bonne langue : l'anglais est à la racine, le français sous /fr. */
export function href(lang: "fr" | "en", path: string) {
  if (lang === "en") return path;
  return path === "/" ? "/fr" : `/fr${path}`;
}

/**
 * Projets : données communes aux deux langues. Les titres et descriptions sont dans content.ts,
 * sous la même clé `id`.
 */
export const projects = [
  { id: "pentest", tags: ["Kali Linux", "Metasploit", "Exegol", "TryHackMe"], image: "/images/project1.jpg", demo: "https://tryhackme.com/p/hawkzhd" },
  { id: "vulnscan", tags: ["Python", "Nmap", "CVE", "Pentest"], image: "/images/project2.png", code: "https://github.com/h4wkzHD/vulnscan-pro" },
  { id: "ansible", tags: ["AWS", "Ansible", "Cron", "Restic"], image: "/images/project6.png", code: "https://github.com/h4wkzHD/ansible-homelab" },
  { id: "hackathon", tags: ["OPNsense", "HAProxy", "Suricata", "Team"], image: "/images/project3.jpg", demo: "https://wiki.hawkzhd.ovh" },
  { id: "ad", tags: ["Active Directory", "Windows Server", "GPO", "PowerShell"], image: "/images/project4.png" },
  { id: "monitoring", tags: ["Grafana", "Zabbix", "Alertmanager", "Prometheus"], image: "/images/project5.png", demo: "https://wiki.hawkzhd.ovh" },
] as const satisfies readonly { id: string; tags: readonly string[]; image: string; code?: string; demo?: string }[];

export type ProjectId = (typeof projects)[number]["id"];

/** Compétences par domaine : outils affichés dans le terminal de la section Compétences. */
export const domains = [
  { id: "network", tools: ["Cisco", "OPNsense", "HAProxy", "Suricata", "AdGuard", "Unbound", "Wireshark", "PuTTY", "WinSCP"] },
  { id: "systems", tools: ["Windows Server", "Active Directory", "Linux", "Debian", "Ubuntu", "VMware", "Proxmox", "Docker"] },
  { id: "offensive", tools: ["Kali Linux", "Metasploit", "Burp Suite", "Nmap", "Exegol", "TryHackMe"] },
  { id: "monitoring", tools: ["Grafana", "Prometheus", "Zabbix", "Alertmanager", "InfluxDB"] },
  { id: "automation", tools: ["Ansible", "Bash", "Python", "Cron", "Restic", "Traefik", "SSH", "Git", "GitHub", "VS Code"] },
  { id: "cloud", tools: ["Microsoft Azure", "AWS", "Microsoft 365"] },
] as const;

export type DomainId = (typeof domains)[number]["id"];

/** Nombre total d'outils distincts, affiché dans les chiffres clés. */
export const toolCount = new Set(domains.flatMap((d) => d.tools as readonly string[])).size;
