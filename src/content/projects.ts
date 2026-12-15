import type { Locale } from "@/lib/locale-types";

export type ProjectKind = "fibre" | "fttx" | "maintenance";

export type Project = {
  id: string;
  code: string;
  title: string;
  place: string;
  area: string;
  kind: ProjectKind;
  year: string;
  text: string;
  value: string;
  duration: string;
  scope: string;
  phase: number;
  before: string;
  after: string;
  x: number;
  y: number;
};

const projectKindsFr = [
  { id: "all", label: "Tous" },
  { id: "fibre", label: "Fibre" },
  { id: "fttx", label: "FTTx" },
  { id: "maintenance", label: "Maintenance" },
] as const;

const projectKindsEn = [
  { id: "all", label: "All" },
  { id: "fibre", label: "Fibre" },
  { id: "fttx", label: "FTTx" },
  { id: "maintenance", label: "Maintenance" },
] as const;

const projectPhasesFr = ["Étude", "Architecture", "Pose", "Recette"] as const;
const projectPhasesEn = ["Study", "Architecture", "Install", "Acceptance"] as const;

const projectsIntroFr = {
  kicker: "Projets en vedette",
  index: "05  /  Nos chantiers",
  title: "La preuve du terrain,",
  accent: "ancrée",
  titleEnd: "à Dakar.",
  text: "Choisissez un point pour ouvrir le dossier, puis faites glisser la photo pour comparer le lien avant et après notre intervention.",
  stat: "126",
  statLabel: "Sites actifs\nce trimestre",
  coords: "14,7167° N  ·  17,4677° W",
} as const;

const projectsIntroEn = {
  kicker: "Featured projects",
  index: "05  /  Our sites",
  title: "Proof from the field,",
  accent: "rooted",
  titleEnd: "in Dakar.",
  text: "Pick a point to open the file, then drag the photo to compare the link before and after our work.",
  stat: "126",
  statLabel: "Active sites\nthis quarter",
  coords: "14.7167° N  ·  17.4677° W",
} as const;

export const mapPlaces = [
  { label: "Almadies", x: 10, y: 22 },
  { label: "Ouakam", x: 28, y: 48 },
  { label: "Mermoz", x: 50, y: 20 },
  { label: "Plateau", x: 26, y: 72 },
  { label: "Zone B", x: 50, y: 40 },
  { label: "Pikine", x: 78, y: 42 },
  { label: "Guédiawaye", x: 76, y: 16 },
  { label: "Rufisque", x: 88, y: 72 },
] as const;

const projectsFr: readonly Project[] = [
  {
    id: "zone-b",
    code: "01",
    title: "Répartiteur Zone B",
    place: "Zone B",
    area: "Dakar",
    kind: "fibre",
    year: "2025",
    text: "Étude, pose et brassage d’un répartiteur fibre pour relier plusieurs sites depuis la base de Zone B, sans couper les liens déjà en service.",
    value: "48 km",
    duration: "6 sem.",
    scope: "1 200 prises",
    phase: 3,
    before: "/chantiers/zone-b-avant.jpg",
    after: "/chantiers/zone-b-apres.jpg",
    x: 62,
    y: 52,
  },
  {
    id: "almadies",
    code: "02",
    title: "Nœud des Almadies",
    place: "Almadies",
    area: "Dakar",
    kind: "fttx",
    year: "2025",
    text: "Raccordement FTTx d’un nœud d’accès : tirage, soudures et mesures, avec recette remise au client avant la mise en service.",
    value: "12 km",
    duration: "4 sem.",
    scope: "320 prises",
    phase: 2,
    before: "/chantiers/almadies-avant.jpg",
    after: "/chantiers/almadies-apres.jpg",
    x: 22,
    y: 36,
  },
  {
    id: "ucad",
    code: "03",
    title: "Campus UCAD",
    place: "Fann",
    area: "Dakar",
    kind: "maintenance",
    year: "2024",
    text: "Audit des liens existants, reprise des jarretières et formation des équipes sur site pour le suivi des mesures.",
    value: "86 liens",
    duration: "3 sem.",
    scope: "1 campus",
    phase: 3,
    before: "/chantiers/ucad-avant.jpg",
    after: "/chantiers/ucad-apres.jpg",
    x: 46,
    y: 30,
  },
  {
    id: "rufisque",
    code: "04",
    title: "Dorsale Rufisque",
    place: "Rufisque",
    area: "Dakar",
    kind: "fibre",
    year: "2024",
    text: "Liaison fibre entre Dakar et Rufisque : choix du tracé, pose du câble et contrôle réflectométrique de bout en bout.",
    value: "28 km",
    duration: "8 sem.",
    scope: "1 dorsale",
    phase: 3,
    before: "/chantiers/rufisque-avant.jpg",
    after: "/chantiers/rufisque-apres.jpg",
    x: 82,
    y: 64,
  },
  {
    id: "guediawaye",
    code: "05",
    title: "Pop Guédiawaye",
    place: "Guédiawaye",
    area: "Dakar",
    kind: "fttx",
    year: "2025",
    text: "Point de présence FTTx : baie, tiroirs et jarretières, puis mesures de puissance avant l’ouverture des premières prises.",
    value: "9 km",
    duration: "5 sem.",
    scope: "640 prises",
    phase: 1,
    before: "/chantiers/guediawaye-avant.jpg",
    after: "/chantiers/guediawaye-apres.jpg",
    x: 68,
    y: 26,
  },
  {
    id: "plateau",
    code: "06",
    title: "Baie du Plateau",
    place: "Plateau",
    area: "Dakar",
    kind: "maintenance",
    year: "2025",
    text: "Remise en ordre d’une baie de brassage : repérage, remplacement des jarretières et dossier de recette pour l’exploitation.",
    value: "240 pts",
    duration: "2 sem.",
    scope: "1 baie",
    phase: 2,
    before: "/chantiers/plateau-avant.jpg",
    after: "/chantiers/plateau-apres.jpg",
    x: 38,
    y: 66,
  },
];

const projectsEn: readonly Project[] = [
  {
    id: "zone-b",
    code: "01",
    title: "Zone B distribution frame",
    place: "Zone B",
    area: "Dakar",
    kind: "fibre",
    year: "2025",
    text: "Study, install and patching of a fibre distribution frame to link several sites from the Zone B base, without cutting live links.",
    value: "48 km",
    duration: "6 wks",
    scope: "1,200 ports",
    phase: 3,
    before: "/chantiers/zone-b-avant.jpg",
    after: "/chantiers/zone-b-apres.jpg",
    x: 62,
    y: 52,
  },
  {
    id: "almadies",
    code: "02",
    title: "Almadies node",
    place: "Almadies",
    area: "Dakar",
    kind: "fttx",
    year: "2025",
    text: "FTTx handover of an access node: pull, splicing and tests, with acceptance handed to the client before go-live.",
    value: "12 km",
    duration: "4 wks",
    scope: "320 ports",
    phase: 2,
    before: "/chantiers/almadies-avant.jpg",
    after: "/chantiers/almadies-apres.jpg",
    x: 22,
    y: 36,
  },
  {
    id: "ucad",
    code: "03",
    title: "UCAD campus",
    place: "Fann",
    area: "Dakar",
    kind: "maintenance",
    year: "2024",
    text: "Audit of existing links, patch-cord rework and on-site training so teams can follow the measurements.",
    value: "86 links",
    duration: "3 wks",
    scope: "1 campus",
    phase: 3,
    before: "/chantiers/ucad-avant.jpg",
    after: "/chantiers/ucad-apres.jpg",
    x: 46,
    y: 30,
  },
  {
    id: "rufisque",
    code: "04",
    title: "Rufisque backbone",
    place: "Rufisque",
    area: "Dakar",
    kind: "fibre",
    year: "2024",
    text: "Fibre span between Dakar and Rufisque: route choice, cable install and end-to-end OTDR checks.",
    value: "28 km",
    duration: "8 wks",
    scope: "1 backbone",
    phase: 3,
    before: "/chantiers/rufisque-avant.jpg",
    after: "/chantiers/rufisque-apres.jpg",
    x: 82,
    y: 64,
  },
  {
    id: "guediawaye",
    code: "05",
    title: "Guédiawaye PoP",
    place: "Guédiawaye",
    area: "Dakar",
    kind: "fttx",
    year: "2025",
    text: "FTTx point of presence: rack, drawers and patch cords, then power readings before the first ports open.",
    value: "9 km",
    duration: "5 wks",
    scope: "640 ports",
    phase: 1,
    before: "/chantiers/guediawaye-avant.jpg",
    after: "/chantiers/guediawaye-apres.jpg",
    x: 68,
    y: 26,
  },
  {
    id: "plateau",
    code: "06",
    title: "Plateau rack",
    place: "Plateau",
    area: "Dakar",
    kind: "maintenance",
    year: "2025",
    text: "Rebuild of a patch rack: labelling, cord replacement and an acceptance file for operations.",
    value: "240 pts",
    duration: "2 wks",
    scope: "1 rack",
    phase: 2,
    before: "/chantiers/plateau-avant.jpg",
    after: "/chantiers/plateau-apres.jpg",
    x: 38,
    y: 66,
  },
];

export const projectKindsByLocale = {
  fr: projectKindsFr,
  en: projectKindsEn,
} as const;

export const projectPhasesByLocale = {
  fr: projectPhasesFr,
  en: projectPhasesEn,
} as const;

export const projectsIntroByLocale = {
  fr: projectsIntroFr,
  en: projectsIntroEn,
} as const;

export const projectsByLocale = {
  fr: projectsFr,
  en: projectsEn,
} as const;

export const projectKinds = projectKindsByLocale.fr;
export const projectPhases = projectPhasesByLocale.fr;
export const projectsIntro = projectsIntroByLocale.fr;
export const projects = projectsByLocale.fr;
