import type { Locale } from "@/lib/locale-types";

export type ServiceFact = {
  label: string;
  value: string;
};

export type ServicePin = {
  label: string;
  top: string;
  left: string;
};

export type ServiceItem = {
  id: string;
  code: string;
  kicker: string;
  title: string;
  text: string;
  summary: string;
  tags: readonly string[];
  image: string;
  imageAlt: string;
  imagePosition: string;
  pins: readonly ServicePin[];
  facts: readonly ServiceFact[];
};

const servicesIntroFr = {
  index: "03",
  label: "Nos services",
  hint: "Défiler pour voir chaque service",
  title: ["Une équipe pour ", "chaque", " maillon de votre réseau."],
  text: "Conseil, formation et maintenance, depuis Dakar. Chaque demande suit un fil clair, de l’étude jusqu’au suivi des équipements.",
} as const;

const servicesIntroEn = {
  index: "03",
  label: "Our services",
  hint: "Scroll to see each service",
  title: ["A team for ", "every", " link in your network."],
  text: "Consulting, training and maintenance from Dakar. Every request follows a clear path, from the study through to equipment follow-up.",
} as const;

const servicesFr: readonly ServiceItem[] = [
  {
    id: "conseil-expertise",
    code: "01",
    kicker: "Pôle",
    title: "Conseil et expertise",
    text: "De l’étude au choix d’architecture, jusqu’à l’installation de vos liens fibre optique.",
    summary: "Étude, architecture et installation des liens fibre.",
    tags: ["Étude", "Architecture", "Installation"],
    image: "/conseil-alm.jpg",
    imageAlt: "Ingénieurs ALM Telecoms en conseil devant le réseau",
    imagePosition: "center 40%",
    pins: [
      { label: "Étude de lien", top: "34%", left: "18%" },
      { label: "Architecture", top: "52%", left: "58%" },
      { label: "Installation", top: "68%", left: "30%" },
    ],
    facts: [
      { label: "Lieu", value: "Dakar" },
      { label: "Base", value: "Zone B" },
      { label: "Suivi", value: "Sur site" },
    ],
  },
  {
    id: "formation-audit",
    code: "02",
    kicker: "Pôle",
    title: "Formation et audit",
    text: "Des programmes pour l’installation, les tests et la maintenance, avec un support technique dédié à vos déploiements.",
    summary: "Sessions pour l’installation, les tests et la maintenance.",
    tags: ["Installation", "Tests", "Maintenance"],
    image: "/reseaux-alm.jpg",
    imageAlt: "Ingénieurs ALM Telecoms en formation devant une mesure fibre",
    imagePosition: "center 72%",
    pins: [
      { label: "Mesure fibre", top: "28%", left: "62%" },
      { label: "Session", top: "46%", left: "22%" },
      { label: "Support", top: "62%", left: "48%" },
    ],
    facts: [
      { label: "Lieu", value: "Dakar" },
      { label: "Cadre", value: "Session" },
      { label: "Public", value: "Équipes terrain" },
    ],
  },
  {
    id: "sav-maintenance",
    code: "03",
    kicker: "Pôle",
    title: "SAV et maintenance",
    text: "Vérification et entretien des équipements dans notre laboratoire à Dakar, pour garder les performances.",
    summary: "Contrôle et entretien au laboratoire de Dakar.",
    tags: ["Vérification", "Entretien", "Laboratoire"],
    image: "/sav-labo.jpg",
    imageAlt: "Ingénieurs ALM Telecoms au laboratoire de maintenance à Dakar",
    imagePosition: "center 45%",
    pins: [
      { label: "Contrôle", top: "32%", left: "28%" },
      { label: "Entretien", top: "50%", left: "64%" },
      { label: "Laboratoire", top: "68%", left: "36%" },
    ],
    facts: [
      { label: "Lieu", value: "Dakar" },
      { label: "Cadre", value: "Laboratoire" },
      { label: "Suivi", value: "Équipements" },
    ],
  },
  {
    id: "reseaux-fttx",
    code: "04",
    kicker: "Domaine",
    title: "Réseaux FTTx",
    text: "Réseaux d’accès et FTTx, de l’étude du lien jusqu’au raccordement.",
    summary: "Réseaux d’accès et raccordement FTTx.",
    tags: ["Accès", "FTTx", "Raccordement"],
    image: "/reseaux-alm.jpg",
    imageAlt: "Ingénieurs ALM Telecoms devant un répartiteur fibre FTTx",
    imagePosition: "center 42%",
    pins: [
      { label: "Accès", top: "24%", left: "12%" },
      { label: "FTTx", top: "20%", left: "42%" },
      { label: "Raccordement", top: "46%", left: "16%" },
    ],
    facts: [
      { label: "Lieu", value: "Dakar" },
      { label: "Cadre", value: "Accès" },
      { label: "Réseau", value: "FTTx" },
    ],
  },
  {
    id: "transmission-optique",
    code: "05",
    kicker: "Domaine",
    title: "Transmission optique",
    text: "Transport optique des liens, avec les équipements et les tests associés.",
    summary: "Transport optique et tests des liens.",
    tags: ["Transport", "Optique", "Tests"],
    image: "/reseaux-alm.jpg",
    imageAlt: "Ingénieurs ALM Telecoms en formation devant une mesure fibre",
    imagePosition: "center 62%",
    pins: [
      { label: "Transport", top: "34%", left: "60%" },
      { label: "Optique", top: "52%", left: "26%" },
      { label: "Tests", top: "70%", left: "48%" },
    ],
    facts: [
      { label: "Lieu", value: "Dakar" },
      { label: "Cadre", value: "Optique" },
      { label: "Suivi", value: "Liens" },
    ],
  },
  {
    id: "fourniture-equipements",
    code: "06",
    kicker: "Domaine",
    title: "Fourniture d’équipements",
    text: "Plus de 1 000 références en stock, disponibles en France et au Sénégal.",
    summary: "Équipements fibre, en stock en France et au Sénégal.",
    tags: ["Stock", "France", "Sénégal"],
    image: "/sav-labo.jpg",
    imageAlt: "Ingénieurs ALM Telecoms au laboratoire de maintenance à Dakar",
    imagePosition: "center 72%",
    pins: [
      { label: "Stock", top: "36%", left: "30%" },
      { label: "France", top: "54%", left: "62%" },
      { label: "Sénégal", top: "70%", left: "24%" },
    ],
    facts: [
      { label: "Stock", value: "1 000+" },
      { label: "Lieux", value: "France · Sénégal" },
      { label: "Base", value: "Dakar" },
    ],
  },
];

const servicesEn: readonly ServiceItem[] = [
  {
    id: "conseil-expertise",
    code: "01",
    kicker: "Unit",
    title: "Consulting & expertise",
    text: "From the study and architecture choice through to installing your fibre links.",
    summary: "Study, architecture and fibre link installation.",
    tags: ["Study", "Architecture", "Installation"],
    image: "/conseil-alm.jpg",
    imageAlt: "ALM Telecoms engineers advising in front of the network",
    imagePosition: "center 40%",
    pins: [
      { label: "Link study", top: "34%", left: "18%" },
      { label: "Architecture", top: "52%", left: "58%" },
      { label: "Installation", top: "68%", left: "30%" },
    ],
    facts: [
      { label: "Location", value: "Dakar" },
      { label: "Base", value: "Zone B" },
      { label: "Follow-up", value: "On site" },
    ],
  },
  {
    id: "formation-audit",
    code: "02",
    kicker: "Unit",
    title: "Training & audit",
    text: "Programs for installation, testing and maintenance, with dedicated technical support for your deployments.",
    summary: "Sessions for installation, testing and maintenance.",
    tags: ["Installation", "Testing", "Maintenance"],
    image: "/reseaux-alm.jpg",
    imageAlt: "ALM Telecoms engineers training beside a fibre measurement",
    imagePosition: "center 72%",
    pins: [
      { label: "Fibre test", top: "28%", left: "62%" },
      { label: "Session", top: "46%", left: "22%" },
      { label: "Support", top: "62%", left: "48%" },
    ],
    facts: [
      { label: "Location", value: "Dakar" },
      { label: "Format", value: "Session" },
      { label: "Audience", value: "Field teams" },
    ],
  },
  {
    id: "sav-maintenance",
    code: "03",
    kicker: "Unit",
    title: "After-sales & maintenance",
    text: "Equipment checks and upkeep in our Dakar laboratory, to keep performance on track.",
    summary: "Checks and upkeep at the Dakar laboratory.",
    tags: ["Checks", "Upkeep", "Laboratory"],
    image: "/sav-labo.jpg",
    imageAlt: "ALM Telecoms engineers in the maintenance laboratory in Dakar",
    imagePosition: "center 45%",
    pins: [
      { label: "Check", top: "32%", left: "28%" },
      { label: "Upkeep", top: "50%", left: "64%" },
      { label: "Laboratory", top: "68%", left: "36%" },
    ],
    facts: [
      { label: "Location", value: "Dakar" },
      { label: "Format", value: "Laboratory" },
      { label: "Follow-up", value: "Equipment" },
    ],
  },
  {
    id: "reseaux-fttx",
    code: "04",
    kicker: "Domain",
    title: "FTTx networks",
    text: "Access and FTTx networks, from the link study through to handover.",
    summary: "Access networks and FTTx handover.",
    tags: ["Access", "FTTx", "Handover"],
    image: "/reseaux-alm.jpg",
    imageAlt: "ALM Telecoms engineers in front of an FTTx fibre distribution frame",
    imagePosition: "center 42%",
    pins: [
      { label: "Access", top: "24%", left: "12%" },
      { label: "FTTx", top: "20%", left: "42%" },
      { label: "Handover", top: "46%", left: "16%" },
    ],
    facts: [
      { label: "Location", value: "Dakar" },
      { label: "Format", value: "Access" },
      { label: "Network", value: "FTTx" },
    ],
  },
  {
    id: "transmission-optique",
    code: "05",
    kicker: "Domain",
    title: "Optical transmission",
    text: "Optical transport for your links, with the related equipment and tests.",
    summary: "Optical transport and link testing.",
    tags: ["Transport", "Optical", "Testing"],
    image: "/reseaux-alm.jpg",
    imageAlt: "ALM Telecoms engineers training beside a fibre measurement",
    imagePosition: "center 62%",
    pins: [
      { label: "Transport", top: "34%", left: "60%" },
      { label: "Optical", top: "52%", left: "26%" },
      { label: "Testing", top: "70%", left: "48%" },
    ],
    facts: [
      { label: "Location", value: "Dakar" },
      { label: "Format", value: "Optical" },
      { label: "Follow-up", value: "Links" },
    ],
  },
  {
    id: "fourniture-equipements",
    code: "06",
    kicker: "Domain",
    title: "Equipment supply",
    text: "Over 1,000 references in stock, available in France and Senegal.",
    summary: "Fibre equipment in stock in France and Senegal.",
    tags: ["Stock", "France", "Senegal"],
    image: "/sav-labo.jpg",
    imageAlt: "ALM Telecoms engineers in the maintenance laboratory in Dakar",
    imagePosition: "center 72%",
    pins: [
      { label: "Stock", top: "36%", left: "30%" },
      { label: "France", top: "54%", left: "62%" },
      { label: "Senegal", top: "70%", left: "24%" },
    ],
    facts: [
      { label: "Stock", value: "1,000+" },
      { label: "Sites", value: "France · Senegal" },
      { label: "Base", value: "Dakar" },
    ],
  },
];

const servicesCtaFr = {
  kicker: "Besoin d’un cadrage ?",
  title: "Demandez un devis — nous précisons l’étude avec vous.",
  button: "Demander un devis",
  href: "/demander-un-devis",
  phoneLabel: "ou appelez",
  phone: "+221 78 843 22 57",
  phoneHref: "tel:+221788432257",
} as const;

const servicesCtaEn = {
  kicker: "Need a clear scope?",
  title: "Request a quote — we refine the study with you.",
  button: "Request a quote",
  href: "/demander-un-devis",
  phoneLabel: "or call",
  phone: "+221 78 843 22 57",
  phoneHref: "tel:+221788432257",
} as const;

export const servicesIntroByLocale = {
  fr: servicesIntroFr,
  en: servicesIntroEn,
} as const;

export const servicesByLocale = {
  fr: servicesFr,
  en: servicesEn,
} as const;

export const servicesCtaByLocale = {
  fr: servicesCtaFr,
  en: servicesCtaEn,
} as const;

export const servicesIntro = servicesIntroByLocale.fr;
export const services = servicesByLocale.fr;
export const servicesCta = servicesCtaByLocale.fr;
