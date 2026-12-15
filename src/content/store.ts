import type { Locale } from "@/lib/locale-types";

export type StoreItem = {
  code: string;
  title: string;
  text: string;
  image: string;
  alt: string;
};

const storeIntroFr = {
  index: "04",
  label: "Fiber Store",
  title: ["Le ", "matériel", " de votre réseau."],
  text: "Une partie du matériel distribué par ALM Telecoms : câbles, coffrets, baies, boîtiers, mesure et soudure. Plus de 1 000 références en stock, en France et au Sénégal. Le détail se précise avec le devis.",
} as const;

const storeIntroEn = {
  index: "04",
  label: "Fiber Store",
  title: ["The ", "gear", " for your network."],
  text: "Part of the equipment distributed by ALM Telecoms: cables, cabinets, racks, enclosures, test and splicing. Over 1,000 references in stock in France and Senegal. Details are confirmed with the quote.",
} as const;

const storeFactsFr = [
  { value: "1 000+", label: "Références en stock" },
  { value: "2", label: "Bases, France et Sénégal" },
  { value: "8", label: "Partenaires officiels" },
] as const;

const storeFactsEn = [
  { value: "1,000+", label: "References in stock" },
  { value: "2", label: "Bases, France and Senegal" },
  { value: "8", label: "Official partners" },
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

const storeItemsFr: readonly StoreItem[] = [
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

const storeItemsEn: readonly StoreItem[] = [
  {
    code: "01",
    title: "Distribution cabinet",
    text: "Fibre distribution frame to organise and terminate links.",
    image: "/produits/cat/coffret.jpg",
    alt: "Open fibre distribution cabinet with a row of blue connectors",
  },
  {
    code: "02",
    title: "Optical fibre cable",
    text: "Multi-fibre cable for network spans.",
    image: "/produits/cable.jpg",
    alt: "Open black cable showing coloured optical fibres",
  },
  {
    code: "03",
    title: "Optical patch cord",
    text: "Patch cords to interconnect equipment.",
    image: "/produits/jarretiere.jpg",
    alt: "Yellow optical patch cord with blue connectors",
  },
  {
    code: "04",
    title: "Patch panel rack",
    text: "Drawers and cords for rack-mounted patching.",
    image: "/produits/baie.jpg",
    alt: "Open fibre patch rack with yellow patch cords",
  },
  {
    code: "05",
    title: "Termination enclosure",
    text: "Enclosure for fibre termination and protection.",
    image: "/produits/terminal.jpg",
    alt: "Black fibre termination enclosure with open ports",
  },
  {
    code: "06",
    title: "Cabinets",
    text: "Cabinets to house equipment, in several sizes.",
    image: "/produits/armoires.jpg",
    alt: "Three grey metal cabinets of different heights",
  },
  {
    code: "07",
    title: "VIAVI OTDR",
    text: "Fibre link testing for checks and diagnostics.",
    image: "/produits/viavi-otdr.jpg",
    alt: "VIAVI optical OTDR with a measurement curve on screen",
  },
  {
    code: "08",
    title: "Fibre splicer",
    text: "Fibre splicing for field terminations.",
    image: "/produits/soudeuse.jpg",
    alt: "Black and orange fibre splicer with the screen on",
  },
];

export const storeIntroByLocale = {
  fr: storeIntroFr,
  en: storeIntroEn,
} as const;

export const storeFactsByLocale = {
  fr: storeFactsFr,
  en: storeFactsEn,
} as const;

export const storeItemsByLocale = {
  fr: storeItemsFr,
  en: storeItemsEn,
} as const;

export const storeIntro = storeIntroByLocale.fr;
export const storeFacts = storeFactsByLocale.fr;
export const storeItems = storeItemsByLocale.fr;
