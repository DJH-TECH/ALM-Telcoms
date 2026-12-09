export type Severity = "urgent" | "soon" | "watch";

export const conseilHero = {
  crumb: [
    { href: "/#accueil", label: "Accueil" },
    { href: "/#services", label: "Services" },
  ],
  current: "Conseil et expertise",
  kicker: "Conseil et expertise",
  index: "01  /  Pôle 01 sur 03",
  title: "Les défauts commencent petit.",
  accent: "On les trouve d’abord.",
  intro:
    "Étude, architecture et relevé sur site, depuis Dakar. On corrige ce qui est urgent à la première visite. Le reste part avec un prix fixé.",
  cta: "Demander une étude",
  call: "Un lien en panne ?",
  facts: [
    { label: "Délai d’étude", value: "72 h" },
    { label: "À partir de", value: "150 000 F" },
    { label: "Suivi", value: "1 an" },
    { label: "Liens étudiés", value: "120+" },
  ],
} as const;

export const surveyCopy = {
  live: "Relevé en direct",
  done: "Relevé terminé",
  meta: "OTDR · 1310 / 1550 · Point E",
  address: "Immeuble Point E · Dakar",
  report: "Rapport de passage",
  empty: "Les constats s’affichent au passage du relevé.",
  cost: "À partir de",
  replay: "Relancer",
  note: "Le passage révèle le plan. Touchez un numéro pour lire la correction.",
  foot: [
    { label: "À corriger", value: "2" },
    { label: "Suivi", value: "1 an" },
  ],
} as const;

export const findings = [
  {
    id: 1,
    title: "Perte au raccord",
    where: "Boîtier B2 · façade nord",
    fix: "Une soudure dépasse le seuil. On la refait et on laisse une réserve propre.",
    amount: 150000,
    sev: "urgent" as Severity,
    label: "Urgent",
    x: "74%",
    y: "22%",
    at: 0.2,
  },
  {
    id: 2,
    title: "Chambre saturée",
    where: "Chambre C12 · Point E",
    fix: "Le fourreau est plein. On dégage le passage avant de tirer le nouveau lien.",
    amount: 180000,
    sev: "urgent" as Severity,
    label: "Urgent",
    x: "36%",
    y: "34%",
    at: 0.36,
  },
  {
    id: 3,
    title: "Rayon de courbure",
    where: "Gaine technique · R+2",
    fix: "Le câble est plié sous le rayon mini. On le reprend avant que la perte ne monte.",
    amount: 95000,
    sev: "soon" as Severity,
    label: "Bientôt",
    x: "22%",
    y: "62%",
    at: 0.52,
  },
  {
    id: 4,
    title: "Lien sans réserve",
    where: "Baie client · local technique",
    fix: "Aucune boucle de lovage. La prochaine intervention coupe le lien.",
    amount: 120000,
    sev: "soon" as Severity,
    label: "Bientôt",
    x: "58%",
    y: "68%",
    at: 0.68,
  },
  {
    id: 5,
    title: "Dossier absent",
    where: "Plan du site",
    fix: "Le synoptique ne correspond plus au terrain. On le redessine à la recette.",
    amount: 80000,
    sev: "watch" as Severity,
    label: "À suivre",
    x: "82%",
    y: "78%",
    at: 0.84,
  },
] as const;

export const jobsIntro = {
  index: "02  /  Missions",
  title: "Cinq missions.",
  accent: "Chaque semaine.",
  intro: "Chaque ligne a une durée et un prix de départ. Le détail s’ouvre sur la mission, pas sur un catalogue.",
} as const;

export const jobs = [
  {
    code: "01",
    name: "Étude de lien",
    time: "5 jours",
    amount: 150000,
    text: "On relève le trajet, les chambres et le budget optique. Vous repartez avec ce qu’il faut corriger, et ce qui peut attendre.",
    chips: ["OTDR", "Budget optique", "Photos"],
  },
  {
    code: "02",
    name: "Architecture",
    time: "10 jours",
    amount: 280000,
    text: "Le schéma du lien, les réserves et les points de coupure. Un dossier que l’installateur peut suivre sans rappeler.",
    chips: ["Synoptique", "Réserves", "Points de coupure"],
  },
  {
    code: "03",
    name: "Relevé OTDR",
    time: "2 jours",
    amount: 95000,
    text: "Mesure 1310 et 1550, dans les deux sens. Chaque événement est nommé, situé, et classé.",
    chips: ["1310 nm", "1550 nm", "Deux sens"],
  },
  {
    code: "04",
    name: "Dossier d’exécution",
    time: "8 jours",
    amount: 180000,
    text: "Plans, quantités et ordre de pose. Le chantier démarre sur un document, pas sur une visite de plus.",
    chips: ["Plans", "Quantités", "Ordre de pose"],
  },
  {
    code: "05",
    name: "Accompagnement chantier",
    time: "15 jours",
    amount: 220000,
    text: "Un ingénieur suit la pose, la recette et les réserves. Le lien est repris si la mesure ne passe pas.",
    chips: ["Pose", "Recette", "Réserves"],
  },
] as const;

export const waitIntro = {
  index: "03  /  Le coût d’attendre",
  title: "Un écart de 0,3 dB.",
  accent: "Voici ce qu’il coûte.",
  intro: "Glissez. Le même raccord, laissé en place, change de facture. Le corriger maintenant reste le prix le plus bas.",
  label: "Laissé sans correction",
  note: "Le corriger maintenant. C’est le moment le moins cher.",
  total: "Total estimé",
  start: "C’est le prix de départ.",
} as const;

export const waitMarks = ["Aujourd’hui", "1 mois", "3 mois", "6 mois", "12 mois"] as const;

export const waitLines = [
  { from: 0, label: "Reprise du raccord", amount: 150000 },
  { from: 1, label: "Reprise des soudures voisines", amount: 230000 },
  { from: 2, label: "Remplacement d’un tronçon", amount: 540000 },
  { from: 3, label: "Coupure et bascule", amount: 860000 },
  { from: 4, label: "Pénalité de service", amount: 420000 },
] as const;

export const stepsIntro = {
  index: "04  /  Le déroulé",
  title: "De l’appel au dossier.",
  accent: "Six étapes, un prix.",
  intro: "Vous savez qui vient, quand le rapport arrive, et à partir de quand le prix ne bouge plus.",
} as const;

export const steps = [
  { time: "T+0", title: "Votre appel", text: "On note le site, le symptôme et ce qui est déjà coupé." },
  { time: "T+24 h", title: "Ingénieur sur site", text: "Le relevé se fait dans les chambres, les gaines et la baie." },
  { time: "T+72 h", title: "Rapport et prix", text: "Les constats, la correction, et un prix qui ne change plus." },
  { time: "Sous 10 j", title: "Dossier remis", text: "Plans, quantités et ordre de pose, prêts pour le chantier." },
  { time: "À la pose", title: "La recette", text: "On mesure le lien posé. S’il ne passe pas, on le reprend." },
  { time: "1 an", title: "Lien suivi", text: "Une visite et les mesures de contrôle, incluses dans l’étude." },
] as const;

export const proof = {
  image: "/conseil-alm.jpg",
  alt: "Ingénieurs ALM Telecoms en conseil devant le réseau",
  tag: "Point E · Dakar",
  title: "Le répartiteur, repris avant la coupure.",
  text: "Une perte au boîtier, une chambre pleine, un plan qui ne collait plus. Le lien est resté en service pendant la correction.",
  stats: [
    { label: "Rapport", value: "72 h" },
    { label: "Suivi", value: "1 an" },
    { label: "Liens", value: "120+" },
  ],
  quote: "On a eu le prix avant les travaux, et le lien n’a pas bougé pendant la reprise.",
  by: "Responsable d’exploitation · immeuble tertiaire, Dakar",
} as const;

export const faqs = [
  {
    q: "Faut-il couper le lien pour l’étude ?",
    a: "Non. Le relevé et la mesure se font sur le lien en service. On ne coupe que si une soudure doit être refaite, et on le dit avant.",
  },
  {
    q: "Vous entrez dans un immeuble occupé ?",
    a: "Oui. On prévient le gestionnaire, on travaille dans les gaines et le local technique, et on remet les trappes en place.",
  },
  {
    q: "Le rapport peut-il être transmis à mon client ?",
    a: "Oui. Il est écrit pour être lu par le client final : constats, photos, prix, et ce qui peut attendre.",
  },
  {
    q: "Le délai de 72 h part de quand ?",
    a: "De la fin du passage sur site. S’il manque un accès, le délai repart une fois la chambre ouverte.",
  },
  {
    q: "Que couvre le suivi d’un an ?",
    a: "Une visite de contrôle, les mesures du lien, et la réponse si une perte remonte. Une nouvelle pose est un autre devis.",
  },
] as const;

export const moreLinks = [
  { code: "02", title: "Formation et audit", note: "Sessions terrain", href: "/#formation-audit" },
  { code: "03", title: "SAV et maintenance", note: "Liens en service", href: "/#sav-maintenance" },
  { code: "04", title: "Fiber Store", note: "Stock Dakar", href: "/#fiber-store" },
  { code: "05", title: "Projets", note: "Réalisations", href: "/#projets" },
] as const;
