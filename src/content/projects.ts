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

export const projectKinds = [
  { id: "all", label: "Tous" },
  { id: "fibre", label: "Fibre" },
  { id: "fttx", label: "FTTx" },
  { id: "maintenance", label: "Maintenance" },
] as const;

export const projectPhases = ["Étude", "Architecture", "Pose", "Recette"] as const;

export const projectsIntro = {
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

export const projects: readonly Project[] = [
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
