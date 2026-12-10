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

export const servicesIntro = {
  index: "03",
  label: "Nos services",
  hint: "Défiler pour voir chaque service",
  title: ["Une équipe pour ", "chaque", " maillon de votre réseau."],
  text: "Conseil, formation et maintenance, depuis Dakar. Chaque demande suit un fil clair, de l’étude jusqu’au suivi des équipements.",
} as const;

export const services: readonly ServiceItem[] = [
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
    image: "/formation-alm.jpg",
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
    image: "/formation-alm.jpg",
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

export const servicesCta = {
  kicker: "Besoin d’un cadrage ?",
  title: "Demandez un devis — nous précisons l’étude avec vous.",
  button: "Demander un devis",
  href: "/demander-un-devis",
  phoneLabel: "ou appelez",
  phone: "+221 78 843 22 57",
  phoneHref: "tel:+221788432257",
} as const;
