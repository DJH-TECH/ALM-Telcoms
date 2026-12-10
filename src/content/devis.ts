export const devisOffice = {
  kicker: "Bureau",
  index: "01  /  Contact",
  title: "Parlez à ceux qui",
  accent: "déploient le lien.",
  intro:
    "Pas de standard, pas de chatbot. Chaque canal joint le bureau de Zone B. Choisissez une ligne, ou ouvrez une demande : on vous rappelle.",
  cta: "Ouvrir une demande",
  or: "ou écrivez à",
  facts: [
    { label: "Bureau", value: "8 h – 17 h 30" },
    { label: "Moyenne de la première réponse", value: "38 min" },
    { label: "Ingénieurs de garde", value: "14" },
  ],
} as const;

export const devisChannels = [
  {
    id: "new",
    code: "CH1",
    screen: "01",
    label: "Nouveau projet",
    who: "Ibrahima Ndiaye",
    role: "Directeur technique",
    initials: "IN",
    reply: "Dans la journée",
    phone: 0,
  },
  {
    id: "study",
    code: "CH2",
    screen: "02",
    label: "Étude en cours",
    who: "Awa Sarr",
    role: "Cheffe de projet terrain",
    initials: "AS",
    reply: "Sur le dossier",
    phone: 0,
  },
  {
    id: "sav",
    code: "CH3",
    screen: "03",
    label: "SAV",
    who: "Ousmane Ba",
    role: "Responsable SAV",
    initials: "OB",
    reply: "Laboratoire",
    phone: 1,
  },
  {
    id: "store",
    code: "CH4",
    screen: "04",
    label: "Fiber Store",
    who: "Moussa Diallo",
    role: "Responsable mesure",
    initials: "MD",
    reply: "Stock",
    phone: 0,
  },
] as const;

export const devisPlaces = [
  {
    id: "dakar",
    mark: "DK",
    title: "Bureau Zone B",
    line: "Lot 127, en face de l’ENA · Dakar",
    hours: "Ouvert · 8 h – 17 h 30",
  },
  {
    id: "france",
    mark: "FR",
    title: "Stock France",
    line: "Équipements fibre · le détail se confirme au devis",
    hours: "Sur demande",
  },
] as const;

export const devisCover = {
  kicker: "Présence",
  index: "03  /  Où nous sommes",
  title: "Une base à Dakar.",
  accent: "Le stock aussi en France.",
  intro:
    "Les équipes partent de Zone B. Le matériel est tenu en France et au Sénégal. Indiquez la ville : on vous dit d’où part l’étude.",
  placeholder: "Votre ville, par ex. Dakar",
  button: "Voir",
} as const;

export const devisSos = {
  kicker: "Urgence",
  index: "04  /  Heures du bureau",
  title: "Un lien coupé ?",
  accent: "Le bureau décroche.",
  chips: ["Coupure de lien", "Signal dégradé", "Mesure en panne", "Équipement à contrôler", "Intervention sur site"],
  tape: "Ligne bureau · 8 h – 17 h 30 · Dakar · ",
  tapeFoot: "Mesurer · Localiser · Réparer · Raccorder · ",
  facts: [
    { label: "Première réponse", value: "38 min" },
    { label: "Lignes au bureau", value: "2" },
  ],
} as const;

export const devisHero = {
  kicker: "Demande de devis",
  index: "02  /  Bureau de Zone B",
  title: "Quatre questions.",
  accent: "Un devis.",
  rest: "Sans détour.",
  intro:
    "Répondez à ce que vous savez. La demande s’écrit au fur et à mesure. Un ingénieur la lit au bureau de Zone B et vous rappelle, en général dans la journée.",
  seconds: "Environ 90 secondes",
  urgent: "Un lien coupé ? N’attendez pas le rappel. Le bureau décroche.",
} as const;

export const devisSteps = [
  { code: "01", label: "Besoin" },
  { code: "02", label: "Site" },
  { code: "03", label: "Délai" },
  { code: "04", label: "Vous" },
] as const;

export const devisJobs = [
  {
    id: "conseil",
    title: "Conseil et expertise",
    text: "Étude, architecture, installation",
  },
  {
    id: "formation",
    title: "Formation et audit",
    text: "Équipes terrain, tests",
  },
  {
    id: "sav",
    title: "SAV et maintenance",
    text: "Laboratoire, à Dakar",
  },
  {
    id: "store",
    title: "Fiber Store",
    text: "Équipements en stock",
  },
  {
    id: "other",
    title: "Autre chose",
    text: "Dites-le avec vos mots",
  },
] as const;

export const devisSites = [
  { id: "bureau", label: "Bureau" },
  { id: "immeuble", label: "Immeuble" },
  { id: "campus", label: "Campus" },
  { id: "commerce", label: "Commerce" },
  { id: "industriel", label: "Industriel" },
  { id: "reseau", label: "Réseau" },
] as const;

export const devisTimings = [
  { id: "asap", label: "Dès que possible" },
  { id: "month", label: "Ce mois-ci" },
  { id: "quarter", label: "1–3 mois" },
  { id: "planning", label: "En étude" },
] as const;

export const devisScopes = [
  { id: "lien", label: "Un lien" },
  { id: "sites", label: "Quelques sites" },
  { id: "campus", label: "Un campus" },
  { id: "reseau", label: "Un réseau" },
  { id: "deploiement", label: "Déploiement" },
] as const;

export const devisFlags = [
  { id: "occupied", label: "Site occupé" },
  { id: "access", label: "Accès limité" },
  { id: "photos", label: "J’ai des photos" },
  { id: "live", label: "Lien déjà en service" },
] as const;

export const devisVias = [
  { id: "call", label: "Appel" },
  { id: "email", label: "E-mail" },
  { id: "whatsapp", label: "WhatsApp" },
] as const;

export const devisFaq = {
  kicker: "Avant d’appeler",
  index: "05  /  FAQ",
  title: "Des réponses simples,",
  accent: "avant le devis.",
  search: "Chercher : devis, Dakar, matériel…",
  stuckTitle: "Toujours bloqué ?",
  stuckText: "Le bureau répond. Une personne, lun–ven 8 h–17 h 30.",
  stuckLink: "Retour au bureau",
  empty: "Aucune réponse pour cette recherche.",
  filters: [
    { id: "all", label: "Tout" },
    { id: "devis", label: "Devis" },
    { id: "site", label: "Site" },
    { id: "materiel", label: "Matériel" },
  ],
} as const;

export const devisFaqs = [
  {
    tag: "devis",
    q: "Le devis est-il chiffré dès la demande ?",
    a: "Non. La demande ouvre l’échange. Le chiffrage suit l’étude du besoin, du site et du périmètre. Rien n’est ajouté ensuite sans vous le montrer.",
  },
  {
    tag: "devis",
    q: "Faut-il déjà connaître l’architecture ?",
    a: "Non. L’étude sert à ça : contraintes, liens déjà en service, puis le choix d’architecture. Décrivez le site et ce que vous voulez relier.",
  },
  {
    tag: "site",
    q: "Intervenez-vous seulement à Dakar ?",
    a: "Le bureau est à Zone B, Dakar. Les déploiements couvrent aussi la sous-région. Le périmètre se précise avec la demande.",
  },
  {
    tag: "devis",
    q: "Qui lit la demande ?",
    a: "Une personne du bureau, pas un standard. Vous gardez un interlocuteur pour l’étude, le devis et la suite.",
  },
  {
    tag: "materiel",
    q: "Peut-on demander seulement du matériel ?",
    a: "Oui. Le Fiber Store couvre câbles, coffrets, baies, mesure et soudure. Indiquez la référence ou le besoin, le stock se confirme au devis.",
  },
] as const;

export const devisNext = ["Suite : le site", "Suite : le délai", "Suite : vous", "Envoyer la demande"] as const;

export const devisStageTitle = [
  "De quoi avez-vous besoin ?",
  "Parlez-nous du site.",
  "Pour quand, et à quelle échelle ?",
  "Qui doit-on joindre ?",
] as const;
