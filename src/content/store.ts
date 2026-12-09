export type StoreItem = {
  code: string;
  title: string;
  text: string;
  image: string;
  alt: string;
};

export const storeIntro = {
  index: "04",
  label: "Fiber Store",
  title: ["Le ", "matériel", " de votre réseau."],
  text: "Une partie du matériel distribué par ALM Telecoms : câbles, coffrets, baies, boîtiers, mesure et soudure. Plus de 1 000 références en stock, en France et au Sénégal. Le détail se précise avec le devis.",
} as const;

export const storeFacts = [
  { value: "1 000+", label: "Références en stock" },
  { value: "2", label: "Bases, France et Sénégal" },
  { value: "8", label: "Partenaires officiels" },
] as const;

export const storePartners = [
  "Sumitomo Electric",
  "VIAVI",
  "PLP",
  "Hengtong",
  "Corning",
  "Raisecom",
  "PacketLight",
  "NTest",
] as const;

export const storeItems: readonly StoreItem[] = [
  {
    code: "01",
    title: "Coffret de distribution",
    text: "Répartiteur fibre pour organiser et raccorder les liens.",
    image: "/produits/cat/coffret.jpg",
    alt: "Coffret de distribution fibre ouvert, avec une rangée de connecteurs bleus",
  },
  {
    code: "02",
    title: "Câble à fibres optiques",
    text: "Câble multifibre pour les liaisons du réseau.",
    image: "/produits/cable.jpg",
    alt: "Câble noir ouvert laissant voir des fibres optiques colorées",
  },
  {
    code: "03",
    title: "Jarretière optique",
    text: "Cordons de brassage pour relier les équipements.",
    image: "/produits/jarretiere.jpg",
    alt: "Jarretière optique jaune avec connecteurs bleus",
  },
  {
    code: "04",
    title: "Baie de brassage",
    text: "Tiroirs et jarretières pour le brassage en baie.",
    image: "/produits/baie.jpg",
    alt: "Baie de brassage fibre ouverte, avec des jarretières jaunes",
  },
  {
    code: "05",
    title: "Boîtier de raccordement",
    text: "Boîtier pour le raccordement et la protection des fibres.",
    image: "/produits/terminal.jpg",
    alt: "Boîtier noir de raccordement fibre, ports ouverts",
  },
  {
    code: "06",
    title: "Armoires",
    text: "Armoires pour abriter le matériel, en plusieurs formats.",
    image: "/produits/armoires.jpg",
    alt: "Trois armoires métalliques grises de hauteurs différentes",
  },
  {
    code: "07",
    title: "Réflectomètre VIAVI",
    text: "Mesure des liens fibre, pour le contrôle et le diagnostic.",
    image: "/produits/viavi-otdr.jpg",
    alt: "Réflectomètre optique VIAVI avec une courbe de mesure à l’écran",
  },
  {
    code: "08",
    title: "Soudeuse fibre",
    text: "Soudure des fibres pour les raccordements terrain.",
    image: "/produits/soudeuse.jpg",
    alt: "Soudeuse de fibre optique noire et orange, écran allumé",
  },
];
