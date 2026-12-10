import type { DomainId, ProjectId } from "./site";

// Textes du site, en français et en anglais. Les données communes (liens, tags, images) sont dans site.ts.
export type Lang = "fr" | "en";

const fr = {
  meta: {
    title: "Dylan Hacquard | Administrateur réseaux & systèmes, cybersécurité",
    description:
      "Portfolio de Dylan Hacquard : administrateur réseaux & systèmes passionné de cybersécurité, en Mastère Cybersécurité & Cloud Computing à l'IPSSI, en alternance au Crédit Agricole Provence Côte d'Azur.",
  },
  home: "/",
  skip: "Aller au contenu",
  nav: {
    cta: "Me contacter",
    open: "Ouvrir le menu",
    close: "Fermer le menu",
    top: "Retour à l'accueil",
    switchLabel: "Read in English",
    links: [
      { href: "#a-propos", label: "À propos", hint: "Qui je suis et ce qui me motive" },
      { href: "#competences", label: "Compétences", hint: "Réseaux, systèmes, sécurité, supervision, automatisation" },
      { href: "#projets", label: "Projets", hint: "Labs, outils et infrastructures que j'ai construits" },
      { href: "#parcours", label: "Parcours", hint: "Formation et alternance" },
    ],
  },
  hero: {
    eyebrow: "Dylan Hacquard",
    title: ["Administrateur réseaux", "& systèmes, cap sur la ", "cybersécurité."],
    text: "Après un Bachelor Cybersécurité & Cloud Computing à l'IPSSI, je poursuis en Mastère dans la même spécialité, en alternance au Crédit Agricole Provence Côte d'Azur.",
    cta: "Me contacter",
    cv: "Télécharger mon CV",
    status: "En alternance au Crédit Agricole Provence Côte d'Azur",
  },
  tech: "Les outils de mon quotidien",
  approach: {
    lines: ["Curieux", "par nature"] as [string, string],
    text: "J'aime explorer de nouveaux outils, comprendre comment les choses fonctionnent et ne jamais rester sur mes acquis.",
    cta: "Mes projets",
  },
  about: {
    eyebrow: "À propos",
    title: "Passionné d'infrastructures, animé par la sécurité.",
    intro:
      "Passionné par les nouvelles technologies depuis de nombreuses années, je suis animé par une réelle volonté de rester à la pointe des innovations informatiques et de contribuer activement à des projets ambitieux et stimulants.",
    paragraphs: [
      "Je suis quelqu'un de curieux avant tout. C'est cette curiosité qui m'a poussé à construire mon homelab, automatiser mes infrastructures avec Ansible, ou encore déployer sur un Raspberry Pi un serveur DNS maison qui filtre pubs et trackers sur l'ensemble des appareils du réseau, sans toucher à chaque machine individuellement.",
      "Mes projets couvrent la sécurité offensive, l'administration système, la supervision et l'automatisation : autant de domaines où j'ai pu me confronter à des problématiques réelles et continuer à progresser.",
    ],
    location: "Provence-Alpes-Côte d'Azur, France",
    portrait: "Portrait de Dylan Hacquard",
  },
  skills: {
    eyebrow: "Compétences",
    title: "Du câble au cloud, en passant par l'attaque.",
    hint: "Choisissez un domaine pour afficher ses outils",
    items: {
      network: { title: "Réseaux & sécurité réseau", text: "Configuration Cisco (routeurs, switches, firewall), OPNsense, HAProxy, Suricata IDS/IPS, VPN et segmentation LAN/WAN/DMZ." },
      systems: { title: "Systèmes & virtualisation", text: "Windows Server et Active Directory (GPO, WDS/MDT), Linux (Debian, Ubuntu, Kali), VMware, Proxmox et Docker." },
      offensive: { title: "Sécurité offensive", text: "Pentest et exploitation de vulnérabilités sur des machines dédiées, avec Kali Linux, Metasploit, Burp Suite, Nmap et Exegol." },
      monitoring: { title: "Supervision & monitoring", text: "Dashboards et alertes automatisées avec Grafana, Prometheus, Zabbix, Alertmanager et InfluxDB." },
      automation: { title: "Automatisation & DevOps", text: "Ansible, scripts Bash et Python, tâches planifiées, sauvegardes Restic et reverse proxy Traefik." },
      cloud: { title: "Cloud & Microsoft 365", text: "Microsoft Azure, AWS et l'administration de Microsoft 365." },
    } satisfies Record<DomainId, { title: string; text: string }>,
  },
  stats: {
    eyebrow: "En chiffres",
    title: "Un terrain de jeu qui grandit.",
    text: "Des labs, un homelab et des projets concrets pour apprendre en pratiquant.",
    items: [
      { v: "tools", l: "outils et technologies utilisés dans mes projets" },
      { v: "6", l: "projets présentés sur ce site" },
      { v: "6", l: "domaines de compétence" },
      { v: "Bac+5", l: "Mastère Cybersécurité & Cloud Computing en cours" },
    ],
  },
  projects: {
    lines: ["Projets", "& labs"] as [string, string],
    eyebrow: "Projet",
    code: "Code",
    demo: "Voir",
    items: {
      pentest: {
        title: "Pentest & hacking éthique",
        text: "Apprentissage et exploitation de failles de sécurité sur des machines virtuelles dédiées (TryHackMe, HackTheBox), avec Metasploit, Burp Suite et Nmap.",
      },
      vulnscan: {
        title: "VulnScan Pro, audit de sécurité automatisé",
        text: "Outil d'audit de sécurité automatisé développé en Python, avec génération de rapports PDF.",
      },
      ansible: {
        title: "Infrastructure automatisée avec backup",
        text: "Automatisation de mon homelab avec Ansible : déploiement automatique de services Docker et système de sauvegarde intelligent.",
      },
      hackathon: {
        title: "Hackathon, infrastructure sécurisée",
        text: "Infrastructure réseau complète en équipe : OPNsense redondant, HAProxy, Suricata IDS/IPS, segmentation LAN/WAN/DMZ.",
      },
      ad: {
        title: "Active Directory & Windows Server",
        text: "Administration de domaines Active Directory, gestion des utilisateurs, GPO, serveurs de fichiers, déploiement automatisé avec WDS/MDT.",
      },
      monitoring: {
        title: "Supervision & monitoring",
        text: "Mise en place de solutions de supervision réseau et système avec Zabbix. Alertes automatisées et dashboards personnalisés.",
      },
    } satisfies Record<ProjectId, { title: string; text: string }>,
  },
  path: {
    eyebrow: "Parcours",
    title: "Formation et alternance.",
    text: "Une base solide en infrastructures, puis une spécialisation en cybersécurité et cloud, entre école et entreprise.",
    items: [
      { status: "En cours", title: "Mastère Cybersécurité & Cloud Computing", text: "IPSSI, en alternance au Crédit Agricole Provence Côte d'Azur.", current: true },
      { status: "Obtenu", title: "Bachelor Cybersécurité & Cloud Computing", text: "IPSSI, en alternance au Crédit Agricole Provence Côte d'Azur." },
      { status: "Obtenu", title: "BTS SIO, option SISR", text: "Solutions d'infrastructure, systèmes et réseaux : administration, sécurité et services." },
      { status: "En continu", title: "Homelab & labs", text: "Proxmox, Docker, Ansible, supervision et machines TryHackMe pour pratiquer chaque semaine." },
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: "Échangeons.",
    text: "Une question, un projet ou une opportunité ? Le plus simple est de m'écrire, je réponds rapidement.",
    rows: { email: "E-mail", linkedin: "LinkedIn", github: "GitHub", tryhackme: "TryHackMe" },
    cv: "Télécharger mon CV",
  },
  footer: {
    slogan: "Curieux, rigoureux, toujours en train d'apprendre.",
    contactTitle: "Une opportunité ?",
    contactCta: "Me contacter",
    linksLabel: "Liens du site",
    rights: "Dylan Hacquard",
  },
};

export type Dict = typeof fr;

const en: Dict = {
  meta: {
    title: "Dylan Hacquard | Network & systems administrator, cybersecurity",
    description:
      "Portfolio of Dylan Hacquard: network & systems administrator with a passion for cybersecurity, studying for a Master's in Cybersecurity & Cloud Computing at IPSSI as a work-study student at Crédit Agricole Provence Côte d'Azur.",
  },
  home: "/en",
  skip: "Skip to content",
  nav: {
    cta: "Contact me",
    open: "Open menu",
    close: "Close menu",
    top: "Back to home",
    switchLabel: "Lire en français",
    links: [
      { href: "#a-propos", label: "About", hint: "Who I am and what drives me" },
      { href: "#competences", label: "Skills", hint: "Networks, systems, security, monitoring, automation" },
      { href: "#projets", label: "Projects", hint: "Labs, tools and infrastructures I have built" },
      { href: "#parcours", label: "Journey", hint: "Education and work-study" },
    ],
  },
  hero: {
    eyebrow: "Dylan Hacquard",
    title: ["Network & systems", "administrator, heading for ", "cybersecurity."],
    text: "After a Bachelor's in Cybersecurity & Cloud Computing at IPSSI, I am now doing a Master's in the same field, as a work-study student at Crédit Agricole Provence Côte d'Azur.",
    cta: "Contact me",
    cv: "Download my resume",
    status: "Work-study at Crédit Agricole Provence Côte d'Azur",
  },
  tech: "The tools I use every day",
  approach: {
    lines: ["Curious", "by nature"],
    text: "I love exploring new tools, understanding how things work and never settling for what I already know.",
    cta: "My projects",
  },
  about: {
    eyebrow: "About",
    title: "Into infrastructure, driven by security.",
    intro:
      "I have been passionate about technology for years, with a real drive to stay on top of IT innovation and to take an active part in ambitious, challenging projects.",
    paragraphs: [
      "Curiosity comes first for me. It is what pushed me to build my homelab, automate my infrastructure with Ansible, and run a home DNS server on a Raspberry Pi that blocks ads and trackers for every device on the network, without touching each machine.",
      "My projects span offensive security, system administration, monitoring and automation: fields where I have tackled real problems and kept improving.",
    ],
    location: "Provence-Alpes-Côte d'Azur, France",
    portrait: "Portrait of Dylan Hacquard",
  },
  skills: {
    eyebrow: "Skills",
    title: "From the cable to the cloud, by way of the attacker.",
    hint: "Pick a domain to list its tools",
    items: {
      network: { title: "Networking & network security", text: "Cisco configuration (routers, switches, firewall), OPNsense, HAProxy, Suricata IDS/IPS, VPN and LAN/WAN/DMZ segmentation." },
      systems: { title: "Systems & virtualisation", text: "Windows Server and Active Directory (GPO, WDS/MDT), Linux (Debian, Ubuntu, Kali), VMware, Proxmox and Docker." },
      offensive: { title: "Offensive security", text: "Pentesting and vulnerability exploitation on dedicated machines, with Kali Linux, Metasploit, Burp Suite, Nmap and Exegol." },
      monitoring: { title: "Monitoring & observability", text: "Dashboards and automated alerting with Grafana, Prometheus, Zabbix, Alertmanager and InfluxDB." },
      automation: { title: "Automation & DevOps", text: "Ansible, Bash and Python scripts, scheduled jobs, Restic backups and a Traefik reverse proxy." },
      cloud: { title: "Cloud & Microsoft 365", text: "Microsoft Azure, AWS and Microsoft 365 administration." },
    },
  },
  stats: {
    eyebrow: "In numbers",
    title: "A playground that keeps growing.",
    text: "Labs, a homelab and real projects to learn by doing.",
    items: [
      { v: "tools", l: "tools and technologies used in my projects" },
      { v: "6", l: "projects featured on this site" },
      { v: "6", l: "areas of expertise" },
      { v: "MSc", l: "Master's in Cybersecurity & Cloud Computing, ongoing" },
    ],
  },
  projects: {
    lines: ["Projects", "& labs"],
    eyebrow: "Project",
    code: "Code",
    demo: "View",
    items: {
      pentest: {
        title: "Pentesting & ethical hacking",
        text: "Learning and exploiting security flaws on dedicated virtual machines (TryHackMe, HackTheBox), with Metasploit, Burp Suite and Nmap.",
      },
      vulnscan: {
        title: "VulnScan Pro, automated security audit",
        text: "Automated security audit tool written in Python, with PDF report generation.",
      },
      ansible: {
        title: "Automated infrastructure with backups",
        text: "Homelab automation with Ansible: automatic deployment of Docker services and a smart backup system.",
      },
      hackathon: {
        title: "Hackathon, secure infrastructure",
        text: "A complete network infrastructure built as a team: redundant OPNsense, HAProxy, Suricata IDS/IPS, LAN/WAN/DMZ segmentation.",
      },
      ad: {
        title: "Active Directory & Windows Server",
        text: "Active Directory domain administration, user management, GPOs, file servers and automated deployment with WDS/MDT.",
      },
      monitoring: {
        title: "Monitoring & observability",
        text: "Network and system monitoring with Zabbix, automated alerts and custom dashboards.",
      },
    },
  },
  path: {
    eyebrow: "Journey",
    title: "Education and work-study.",
    text: "A solid grounding in infrastructure, then a specialisation in cybersecurity and cloud, between school and company.",
    items: [
      { status: "Ongoing", title: "Master's in Cybersecurity & Cloud Computing", text: "IPSSI, work-study at Crédit Agricole Provence Côte d'Azur.", current: true },
      { status: "Graduated", title: "Bachelor's in Cybersecurity & Cloud Computing", text: "IPSSI, work-study at Crédit Agricole Provence Côte d'Azur." },
      { status: "Graduated", title: "BTS SIO, SISR option", text: "Infrastructure, systems and networking: administration, security and services." },
      { status: "Always", title: "Homelab & labs", text: "Proxmox, Docker, Ansible, monitoring and TryHackMe machines to practise every week." },
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's talk.",
    text: "A question, a project or an opportunity? The easiest way is to email me, I reply quickly.",
    rows: { email: "Email", linkedin: "LinkedIn", github: "GitHub", tryhackme: "TryHackMe" },
    cv: "Download my resume",
  },
  footer: {
    slogan: "Curious, rigorous, always learning.",
    contactTitle: "An opportunity?",
    contactCta: "Contact me",
    linksLabel: "Site links",
    rights: "Dylan Hacquard",
  },
};

export const dictionaries: Record<Lang, Dict> = { fr, en };
