import type { PoleContent, Severity } from "@/content/pole";

export type { Severity };

export const conseilHero = {
  crumb: [
    { href: "/#accueil", label: "Accueil" },
    { href: "/#services", label: "Services" },
  ],
  current: "Conseil et expertise",
  kicker: "Conseil et expertise",
  index: "01  /  Pôle 01 sur 03",
  title: "Maîtrisez votre déploiement.",
  accent: "Du concept à la réalisation.",
  intro:
    "Du choix des architectures aux tests de recette. Étude ou installation, une prise en charge complète depuis Dakar, avec un suivi adapté à vos exigences.",
  cta: "Demander un conseil",
  call: "Joindre le bureau",
  facts: [
    { label: "Lieu", value: "Zone B" },
    { label: "Horaires", value: "8 h – 18 h" },
    { label: "Base", value: "Dakar" },
    { label: "Périmètre", value: "Suivi" },
  ],
} as const;

export const engagements = [
  {
    title: "Solutions adaptées",
    text: "Une réponse pour chaque besoin de déploiement, pas un schéma unique.",
  },
  {
    title: "Connexion optimale",
    text: "Des infrastructures pensées pour tenir la performance du lien.",
  },
  {
    title: "Support réactif",
    text: "Une équipe disponible pour faire aboutir le projet.",
  },
] as const;

export const surveyCopy = {
  live: "Étude en cours",
  done: "Étude posée",
  meta: "Architectures · Recette · Zone B",
  address: "Zone B lot 127, en face de l’ENA · Dakar",
  report: "Points de l’étude",
  empty: "Les points s’affichent au fil du relevé.",
  cost: "Étape",
  replay: "Relancer",
  note: "Le relevé déroule l’accompagnement. Touchez un numéro pour lire le détail.",
  foot: [
    { label: "Lieu", value: "Zone B" },
    { label: "Horaires", value: "8 h – 18 h" },
  ],
} as const;

export const findings = [
  {
    id: 1,
    title: "Choix d’architecture",
    where: "Dès l’étude",
    fix: "On compare les options de lien et on retient l’architecture qui tient vos contraintes.",
    phase: "Étude",
    sev: "urgent" as Severity,
    label: "Étude",
    x: "74%",
    y: "22%",
    at: 0.2,
  },
  {
    id: 2,
    title: "Trajet du lien",
    where: "Zone B · Dakar",
    fix: "Le passage sur site fixe le trajet, les réserves et les points de coupure.",
    phase: "Étude",
    sev: "urgent" as Severity,
    label: "Étude",
    x: "36%",
    y: "34%",
    at: 0.36,
  },
  {
    id: 3,
    title: "Installation suivie",
    where: "Sur le chantier",
    fix: "L’accompagnement continue pendant la pose, avec les pratiques qui protègent la fibre.",
    phase: "Pose",
    sev: "soon" as Severity,
    label: "Pose",
    x: "22%",
    y: "62%",
    at: 0.52,
  },
  {
    id: 4,
    title: "Tests de recette",
    where: "À la mise en service",
    fix: "La recette vérifie la performance et la qualité du lien avant de le remettre.",
    phase: "Recette",
    sev: "soon" as Severity,
    label: "Recette",
    x: "58%",
    y: "68%",
    at: 0.68,
  },
  {
    id: 5,
    title: "Maintenance continue",
    where: "Infrastructures en service",
    fix: "Le suivi reste en place pour limiter la dégradation du signal et les interventions.",
    phase: "Suivi",
    sev: "watch" as Severity,
    label: "Suivi",
    x: "82%",
    y: "78%",
    at: 0.84,
  },
] as const;

export const jobsIntro = {
  index: "02  /  Accompagnement",
  title: "Cinq temps.",
  accent: "Un même fil.",
  intro:
    "ALM Telecoms conseille sur toutes les étapes du déploiement : études, choix des architectures, installation, tests de recette et maintenance continue. Le détail se précise avec vous, sur devis.",
} as const;

export const jobs = [
  {
    code: "01",
    name: "Études",
    time: "Concept",
    quote: "Sur devis",
    text: "On part de votre projet, de vos contraintes et de ce qui est déjà en service. L’étude précède le choix d’architecture.",
    chips: ["Besoin", "Contraintes", "Faisabilité"],
  },
  {
    code: "02",
    name: "Choix des architectures",
    time: "Schéma",
    quote: "Sur devis",
    text: "Le schéma du lien, les réserves et les points de coupure. Nos ingénieurs indiquent les pratiques qui tiennent la qualité du déploiement.",
    chips: ["Schéma du lien", "Réserves", "Bonnes pratiques"],
  },
  {
    code: "03",
    name: "Installation",
    time: "Terrain",
    quote: "Sur devis",
    text: "Un accompagnement pendant la pose, pour que le chantier suive l’architecture retenue.",
    chips: ["Pose", "Terrain", "Accompagnement"],
  },
  {
    code: "04",
    name: "Tests de recette",
    time: "Mesure",
    quote: "Sur devis",
    text: "Les tests confirment la performance et la qualité du lien avant la remise. On ne clôt pas un déploiement qui n’a pas été mesuré.",
    chips: ["Performance", "Qualité", "Recette"],
  },
  {
    code: "05",
    name: "Maintenance continue",
    time: "Suivi",
    quote: "Sur devis",
    text: "Le suivi des infrastructures prolonge la vie du réseau et limite les interventions dues aux incidents.",
    chips: ["Infrastructures", "Suivi", "Support"],
  },
] as const;

export const waitIntro = {
  index: "03  /  Sans cadrage",
  title: "Un lien posé trop tôt.",
  accent: "Le signal s’use.",
  intro:
    "Glissez. Sans étude ni recette, la dégradation du signal et les interventions s’installent. Cadrer le déploiement au départ reste le chemin le plus simple.",
  label: "Déploiement laissé sans cadrage",
  note: "Architectures choisies, recette, puis maintenance continue.",
  total: "État du lien",
  calm: "Cadré",
  risk: "Exposé",
  start: "Cadrer maintenant. C’est le moment le plus simple.",
} as const;

export const waitMarks = ["Au départ", "Architecture", "Pose", "Exploitation", "Dans la durée"] as const;

export const waitLines = [
  { from: 0, label: "Architecture non choisie", note: "Ouvert" },
  { from: 1, label: "Installation sans recette", note: "Non mesuré" },
  { from: 2, label: "Dégradation du signal", note: "Perte" },
  { from: 3, label: "Interventions répétées", note: "Arrêts" },
  { from: 4, label: "Durée de vie raccourcie", note: "Réseau" },
] as const;

export const stepsIntro = {
  index: "04  /  Le déroulé",
  title: "Du concept",
  accent: "à la réalisation.",
  intro:
    "Six temps, les mêmes que sur le terrain : études, architectures, installation, tests de recette, puis la maintenance des infrastructures.",
} as const;

export const steps = [
  { time: "01", title: "Le concept", text: "On part de votre projet et des exigences du déploiement." },
  { time: "02", title: "Les études", text: "Besoin, contraintes et faisabilité, avant de figer une architecture." },
  { time: "03", title: "L’architecture", text: "Le choix du schéma, des réserves et des points de coupure." },
  { time: "04", title: "L’installation", text: "Un accompagnement sur le terrain, pendant la pose." },
  { time: "05", title: "La recette", text: "Les tests qui confirment la performance et la qualité du lien." },
  { time: "06", title: "La maintenance", text: "Le suivi des infrastructures, avec un support technique réactif." },
] as const;

export const proof = {
  image: "/conseil-alm.jpg",
  alt: "Ingénieurs ALM Telecoms en conseil devant le réseau",
  tag: "Zone B · Dakar",
  title: "L’expertise au cœur du déploiement.",
  text: "Chez ALM Telecoms, l’expertise et la satisfaction client passent avant le catalogue. Chaque déploiement reçoit une solution adaptée, une connexion tenue, et un support qui répond.",
  stats: [
    { label: "Solutions", value: "Adaptées" },
    { label: "Lien", value: "Tenu" },
    { label: "Support", value: "Réactif" },
  ],
  quote: "Proposer des solutions adaptées à chaque besoin spécifique.",
  by: "Engagements · ALM Telecoms, Zone B, Dakar",
} as const;

export const faqs = [
  {
    q: "Quels sont les services proposés par ALM Telecom ?",
    a: "Conseil et expertise : l’accompagnement sur toutes les phases du déploiement fibre, des études à la maintenance. Formation et audit : des programmes et un support technique pour les équipes. SAV et maintenance : l’entretien des équipements de test et de mesure, au laboratoire de Dakar.",
  },
  {
    q: "Quel accompagnement proposez-vous pour le déploiement de la fibre ?",
    a: "Les études et le choix des architectures, l’installation et les tests de recette, puis la maintenance continue des infrastructures.",
  },
  {
    q: "Pourquoi choisir ALM Telecom pour un projet fibre ?",
    a: "Une équipe d’experts, une expérience de terrain et un engagement sur la qualité du service. Les solutions sont complètes et adaptées au déploiement, pas reprises d’un modèle générique.",
  },
  {
    q: "Que changent les composants sur la durée du réseau ?",
    a: "Ils visent une transmission fluide et fiable, une dégradation du signal limitée, et une durée de vie plus longue, donc moins d’interventions liées aux incidents.",
  },
  {
    q: "Proposez-vous des formations pour les équipes techniques ?",
    a: "Oui. Des programmes de formation et un support technique pour que vos équipes puissent mener les déploiements. Le détail est sur le pôle Formation et audit.",
  },
] as const;

export const moreLinks = [
  { code: "02", title: "Formation et audit", note: "Équipes terrain", href: "/formation-audit" },
  { code: "03", title: "SAV et maintenance", note: "Laboratoire Dakar", href: "/sav-maintenance" },
  { code: "04", title: "Fiber Store", note: "Équipements fibre", href: "/#fiber-store" },
  { code: "05", title: "Projets", note: "Réalisations", href: "/#projets" },
] as const;

export const conseilPage = {
  id: "conseil",
  mailSubject: "Demande d’étude — Conseil et expertise",
  planLabel: "Plan du lien fibre, immeuble Point E",
  fibreLabel: "Lien fibre entre deux sites, qui se dégrade",
  hero: conseilHero,
  survey: surveyCopy,
  findings,
  jobsIntro,
  jobs,
  wait: waitIntro,
  waitMarks,
  waitLines,
  stepsIntro,
  steps,
  proof,
  faqs,
  moreLinks,
} satisfies PoleContent;
