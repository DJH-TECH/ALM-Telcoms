export type StoreCategory =
  | "Soudure & Mesure"
  | "Câbles & Connectique"
  | "Distribution & Baies"
  | "Actifs & Réseau";

export type StockStatus = "stock-dakar" | "commande-72h";

export interface CatalogProduct {
  id: string;
  ref: string;
  name: string;
  brand: string;
  category: StoreCategory;
  description: string;
  image: string;
  alt: string;
  specs: readonly string[];
  stock: StockStatus;
  featured?: boolean;
}

export const storeCategories: readonly StoreCategory[] = [
  "Soudure & Mesure",
  "Câbles & Connectique",
  "Distribution & Baies",
  "Actifs & Réseau",
];

export const storeCategoryColor: Record<StoreCategory, string> = {
  "Soudure & Mesure": "#bf471b",
  "Câbles & Connectique": "#16a34a",
  "Distribution & Baies": "#2563eb",
  "Actifs & Réseau": "#d97706",
};

export const fiberStoreHeader = {
  kicker: "Fiber Store · Dakar & France",
  index: "04 / CATALOGUE B2B",
  titleStart: "Le matériel",
  titleAccentTop: "de votre",
  titleAccentBottom: "réseau.",
  intro:
    "Plus de 1 000 références fibre optique, mesure, soudure et distribution disponibles en stock à Dakar ou en import express depuis la France. Composez votre sélection pour un devis chiffré sous 24 h.",
} as const;

export const fiberStoreAssurances = [
  {
    code: "01",
    title: "Stock Dakar & import 72 h",
    text: "Disponibilité immédiate sur nos références courantes en Zone B et approvisionnement rapide depuis notre base en France.",
  },
  {
    code: "02",
    title: "Matériel certifié & calibré",
    text: "Distributeur officiel Sumitomo, VIAVI, Corning, PLP et Raisecom. Chaque appareil de mesure est contrôlé avant livraison.",
  },
  {
    code: "03",
    title: "SAV laboratoire & formation",
    text: "Entretien, calibration annuelle, pièces détachées et prise en main de vos équipes assurés directement par nos ingénieurs.",
  },
] as const;

export const catalogProducts: readonly CatalogProduct[] = [
  {
    id: "soudeuse-sumitomo",
    ref: "ALM-SM-001",
    name: "Soudeuse fibre optique cœur à cœur",
    brand: "Sumitomo Electric",
    category: "Soudure & Mesure",
    description:
      "Alignement actif 3 axes haute précision pour réseaux FTTH et boucles métropolitaines. Livrée en mallette terrain avec cliveuse.",
    image: "/produits/soudeuse.jpg",
    alt: "Soudeuse fibre optique Sumitomo terrain",
    specs: ["Perte moy. 0,02 dB", "Soudure 6 s", "IP52 terrain"],
    stock: "stock-dakar",
    featured: true,
  },
  {
    id: "reflectometre-viavi",
    ref: "ALM-SM-002",
    name: "Réflectomètre OTDR VIAVI SmartOTDR",
    brand: "VIAVI",
    category: "Soudure & Mesure",
    description:
      "Réflectomètre optique compact pour la qualification, la recette et le dépannage de liaisons monomodes et PON.",
    image: "/produits/viavi-otdr.jpg",
    alt: "Réflectomètre optique VIAVI SmartOTDR",
    specs: ["1310 / 1550 nm", "Dynamique 40 dB", "Export .sor / PDF"],
    stock: "stock-dakar",
    featured: true,
  },
  {
    id: "puissance-viavi",
    ref: "ALM-SM-003",
    name: "Photomètre & source optique VIAVI",
    brand: "VIAVI",
    category: "Soudure & Mesure",
    description:
      "Mesure de puissance optique et test de continuité rapide pour recettes FTTH, data centers et liaisons d’entreprise.",
    image: "/produits/viavi-olp35.jpg",
    alt: "Photomètre optique VIAVI SmartPocket OLP-35V2",
    specs: ["-50 à +26 dBm", "6 longueurs d’onde", "Autonomie 40 h"],
    stock: "stock-dakar",
  },
  {
    id: "testeur-tablette",
    ref: "ALM-SM-004",
    name: "Analyseur réseau fibre & Ethernet tablette",
    brand: "VIAVI",
    category: "Soudure & Mesure",
    description:
      "Plateforme multi-services 1G/10G pour tests RFC 2544, Y.1564 et qualification complète des liens opérateurs.",
    image: "/produits/viavi-mts5800.jpg",
    alt: "Analyseur réseau fibre et Ethernet VIAVI T-BERD/MTS-5800",
    specs: ["1G / 10G SFP+", "RFC 2544 / Y.1564", "Écran tactile 8\""],
    stock: "commande-72h",
  },
  {
    id: "cable-optique-os2",
    ref: "ALM-CC-005",
    name: "Câble fibre optique monomode OS2",
    brand: "Corning / Hengtong",
    category: "Câbles & Connectique",
    description:
      "Câble multifibre G.652D / G.657A1 pour tirage en conduite, aérien ou intérieur/extérieur LSZH. Tourets 2 km et coupes sur mesure.",
    image: "/produits/cable.jpg",
    alt: "Câble multifibre optique gainé noir",
    specs: ["6 à 144 FO", "OS2 G.652D", "Gaine HDPE / LSZH"],
    stock: "stock-dakar",
  },
  {
    id: "jarretiere-optique",
    ref: "ALM-CC-006",
    name: "Jarretières & pigtails optiques SC/LC",
    brand: "Corning",
    category: "Câbles & Connectique",
    description:
      "Cordons de brassage simplex et duplex testés unitairement en perte d’insertion et réflectance. Disponibles en UPC et APC.",
    image: "/produits/jarretiere.jpg",
    alt: "Jarretière optique jaune monomode",
    specs: ["SC/APC · LC/UPC", "IL ≤ 0,20 dB", "1 m à 30 m"],
    stock: "stock-dakar",
  },
  {
    id: "coffret-distribution",
    ref: "ALM-DB-007",
    name: "Coffret de distribution optique (PBO / PMI)",
    brand: "PLP",
    category: "Distribution & Baies",
    description:
      "Coffret mural ou poteau étanche pour l’épissurage et la distribution d’abonnés FTTH avec cassettes intégrées.",
    image: "/produits/cat/coffret.jpg",
    alt: "Coffret de distribution fibre optique équipé",
    specs: ["12 à 48 ports", "IP65 extérieur", "Cassettes incluses"],
    stock: "stock-dakar",
  },
  {
    id: "baie-brassage",
    ref: "ALM-DB-008",
    name: "Baie de brassage télécom 42U équipée",
    brand: "ALM Distribution",
    category: "Distribution & Baies",
    description:
      "Baie 19 pouces haute densité avec gestion verticale des jarretières, tiroirs optiques coulissants et ventilation.",
    image: "/produits/baie.jpg",
    alt: "Baie de brassage fibre optique 42U",
    specs: ["24U / 42U · 800×800", "Tiroirs 24/48 FO", "Porte perforée"],
    stock: "stock-dakar",
  },
  {
    id: "boitier-raccordement",
    ref: "ALM-DB-009",
    name: "Boîte de protection d’épissures (BPEO)",
    brand: "PLP",
    category: "Distribution & Baies",
    description:
      "Boîtier d’épissurage étanche IP68 pour chambres télécom et réseaux enterrés, fermeture mécanique sans outil.",
    image: "/produits/fermetures.jpg",
    alt: "Boîte de protection d’épissures fibre optique IP68",
    specs: ["Jusqu’à 288 FO", "Étanchéité IP68", "Fermeture mécanique"],
    stock: "stock-dakar",
  },
  {
    id: "armoires-rue",
    ref: "ALM-DB-010",
    name: "Armoires de rue & SRO extérieurs",
    brand: "PLP",
    category: "Distribution & Baies",
    description:
      "Armoires métalliques renforcées anti-corrosion pour sous-répartiteurs optiques et équipements actifs en environnement tropical.",
    image: "/produits/armoires.jpg",
    alt: "Armoires télécom métalliques extérieures",
    specs: ["Acier galvanisé", "IP55 / IK10", "Socle béton prêt"],
    stock: "commande-72h",
  },
  {
    id: "switch-optique",
    ref: "ALM-AR-011",
    name: "Switch d’agrégation L2/L3 fibre SFP+",
    brand: "Raisecom",
    category: "Actifs & Réseau",
    description:
      "Commutateur opérateur et entreprise avec ports optiques SFP/SFP+, double alimentation redondante et administration SNMP.",
    image: "/produits/switch.jpg",
    alt: "Switch réseau fibre optique administrable",
    specs: ["24× SFP + 4× 10G", "L2 / L3 complet", "Alim. redondée"],
    stock: "stock-dakar",
  },
  {
    id: "convertisseur-media",
    ref: "ALM-AR-012",
    name: "Convertisseur média & transceivers SFP",
    brand: "Raisecom / PacketLight",
    category: "Actifs & Réseau",
    description:
      "Conversion cuivre vers fibre Gigabit/10G et modules optiques SFP/SFP+ compatibles tous constructeurs, portée jusqu’à 80 km.",
    image: "/produits/convertisseur.jpg",
    alt: "Convertisseur média fibre optique industriel",
    specs: ["1G / 10G BiDi", "10 à 80 km", "Plage -20/+70 °C"],
    stock: "stock-dakar",
  },
];
