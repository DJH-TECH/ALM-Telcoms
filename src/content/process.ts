import type { Locale } from "@/lib/locale-types";

const processIntroFr = {
  kicker: "Comment nous travaillons",
  index: "06  /  Processus",
  title: "Votre lien, posé",
  accent: "étape par étape.",
  note: "Cinq temps clairs, depuis Dakar, entre la visite sur site et le dossier remis.",
} as const;

const processIntroEn = {
  kicker: "How we work",
  index: "06  /  Process",
  title: "Your link, delivered",
  accent: "step by step.",
  note: "Five clear stages from Dakar, from the site visit to the handover file.",
} as const;

const processStepsFr = [
  {
    id: "cadrage",
    code: "01",
    short: "Cadrage",
    badge: "Jour 1",
    percent: 19,
    title: "On part de votre site.",
    text: "Besoin, contraintes et liens déjà en service. La visite se fait sur place, à Dakar, avant d’écrire le moindre plan.",
    points: ["Visite sur site", "Relevé du lien"],
  },
  {
    id: "architecture",
    code: "02",
    short: "Tracé",
    badge: "Avant la pose",
    percent: 36,
    title: "Le chemin est choisi.",
    text: "Tracé du câble, équipements et plan de raccordement. Le matériel est arrêté avant la première pose.",
    points: ["Plan de lien", "Matériel retenu"],
  },
  {
    id: "pose",
    code: "03",
    short: "Pose",
    badge: "Sur le site",
    percent: 53,
    title: "On raccorde sans couper.",
    text: "Tirage, soudures et brassage pendant que les liens utiles restent en service. Le chantier se fait de jour.",
    points: ["Pose de jour", "Service maintenu"],
  },
  {
    id: "recette",
    code: "04",
    short: "Mesure",
    badge: "Avant d’ouvrir",
    percent: 74,
    title: "On mesure avant d’ouvrir.",
    text: "Réflectométrie et puissance, puis le dossier de recette. La mise en service attend ces mesures.",
    points: ["Mesure OTDR", "Dossier de recette"],
  },
  {
    id: "suivi",
    code: "05",
    short: "Suivi",
    badge: "Après ouverture",
    percent: 95,
    title: "Le lien reste suivi.",
    text: "Le laboratoire de Dakar et les équipes terrain restent joignables après l’ouverture, pour l’entretien et le contrôle.",
    points: ["SAV à Dakar", "Contrôle dans la durée"],
  },
] as const;

const processStepsEn = [
  {
    id: "cadrage",
    code: "01",
    short: "Scoping",
    badge: "Day 1",
    percent: 19,
    title: "We start on your site.",
    text: "Needs, constraints and live links. The visit happens on site in Dakar before any plan is written.",
    points: ["Site visit", "Link survey"],
  },
  {
    id: "architecture",
    code: "02",
    short: "Route",
    badge: "Before install",
    percent: 36,
    title: "The path is chosen.",
    text: "Cable route, equipment and handover plan. Materials are locked in before the first pull.",
    points: ["Link plan", "Selected gear"],
  },
  {
    id: "pose",
    code: "03",
    short: "Install",
    badge: "On site",
    percent: 53,
    title: "We connect without cutting service.",
    text: "Pulling, splicing and patching while live links stay up. Work happens in daytime.",
    points: ["Daytime install", "Service kept live"],
  },
  {
    id: "recette",
    code: "04",
    short: "Testing",
    badge: "Before go-live",
    percent: 74,
    title: "We measure before go-live.",
    text: "OTDR and power readings, then the acceptance file. Service wait for those results.",
    points: ["OTDR test", "Acceptance file"],
  },
  {
    id: "suivi",
    code: "05",
    short: "Follow-up",
    badge: "After go-live",
    percent: 95,
    title: "The link stays monitored.",
    text: "The Dakar lab and field teams stay reachable after go-live for upkeep and checks.",
    points: ["After-sales in Dakar", "Ongoing control"],
  },
] as const;

export const processIntroByLocale = {
  fr: processIntroFr,
  en: processIntroEn,
} as const;

export const processStepsByLocale = {
  fr: processStepsFr,
  en: processStepsEn,
} as const;

export const processIntro = processIntroByLocale.fr;
export const processSteps = processStepsByLocale.fr;
