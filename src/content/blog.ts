export type BlogCategory =
  | "Fibre & FTTH"
  | "Mesure & OTDR"
  | "Audit & Conseil"
  | "SAV & Labo"
  | "Formation";

export interface BlogArticle {
  slug: string;
  code: string;
  category: BlogCategory;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  author: {
    initials: string;
    name: string;
    role: string;
  };
  date: string;
  publishedAt: string;
  readTime: string;
  readMinutes: number;
  featured?: boolean;
  sections: {
    heading: string;
    body: string[];
  }[];
}

export const blogCategories: readonly BlogCategory[] = [
  "Fibre & FTTH",
  "Mesure & OTDR",
  "Audit & Conseil",
  "SAV & Labo",
  "Formation",
];

// Couleurs issues du logo : orange, ses teintes et les neutres.
export const blogCategoryColor: Record<BlogCategory, string> = {
  "Fibre & FTTH": "#bf471b",
  "Mesure & OTDR": "#141414",
  "Audit & Conseil": "#8d3012",
  "SAV & Labo": "#d9825a",
  Formation: "#525761",
};

export const blogHeader = {
  kicker: "Notes de terrain",
  index: "01 / JOURNAL",
  titleStart: "Notes du",
  titleAccentTop: "bureau",
  titleAccentBottom: "d’études.",
  intro:
    "Des chiffres concrets, des retours de chantier et les méthodes que nous utilisons sur le terrain. Rédigé par les ingénieurs qui ont réalisé les travaux.",
} as const;

export const blogArticles: readonly BlogArticle[] = [
  {
    slug: "reduire-les-pertes-optiques-sur-les-boucles-metropolitaines",
    code: "ALM-N-010",
    category: "Fibre & FTTH",
    title: "Comment nous avons réduit de 32 % les pertes d’épissure sur une boucle métropolitaine à Dakar",
    excerpt:
      "Sur un anneau de 42 km entre le Plateau et Diamniadio, trois réglages de clivage, un protocole de nettoyage systématique et le contrôle bidirectionnel ont supprimé les reprises coûteuses.",
    image: "/chantiers/plateau-apres.jpg",
    imageAlt: "Déploiement fibre optique sur une boucle métropolitaine à Dakar",
    author: {
      initials: "MD",
      name: "Mamadou Diop",
      role: "Responsable Ingénierie Optique",
    },
    date: "04 Déc 2026",
    publishedAt: "2026-12-04",
    readTime: "7 min",
    readMinutes: 7,
    featured: true,
    sections: [
      {
        heading: "Le constat sur les premiers tronçons",
        body: [
          "Lors de la recette préliminaire d’une boucle métropolitaine reliant plusieurs sites tertiaires entre Dakar-Plateau et Diamniadio, les courbes OTDR affichaient des événements entre 0,18 dB et 0,26 dB sur près d’une boîte sur quatre. Rien de bloquant le premier jour, mais une marge optique déjà entamée avant même la mise en service.",
          "En reprenant les boîtes une par une, le problème ne venait pas de la soudeuse : dans 70 % des cas, la lame de cliveuse dépassait sa rotation optimale ou les embouts étaient nettoyés à sec après ouverture de chambre.",
        ],
      },
      {
        heading: "Trois règles simples appliquées sur chantier",
        body: [
          "Nous avons imposé une rotation de lame documentée toutes les 1 000 coupes, un contrôle systématique au microscope d’inspection avant chaque mesure, et une réflectométrie bidirectionnelle à 1310 nm et 1550 nm dès la fermeture de la cassette.",
          "Résultat sur les 28 km suivants : une atténuation moyenne tombée à 0,04 dB par soudure, zéro reprise après recette et un dossier de conformité livré 48 heures après la fin du tirage.",
        ],
      },
    ],
  },
  {
    slug: "le-vrai-cout-d-un-devis-fibre-trop-bas",
    code: "ALM-N-009",
    category: "Audit & Conseil",
    title: "Le vrai coût d’un devis fibre trop bas : 7 postes qui disparaissent souvent",
    excerpt:
      "Le devis le moins cher est rarement le chantier le moins coûteux. Sept lignes discrètement absentes des appels d’offres, et comment les repérer avant de signer.",
    image: "/conseil-alm.jpg",
    imageAlt: "Étude de dossier et chiffrage d’un projet télécom",
    author: {
      initials: "AS",
      name: "Aminata Sow",
      role: "Consultante Avant-Vente & Audit",
    },
    date: "26 Nov 2026",
    publishedAt: "2026-11-26",
    readTime: "8 min",
    readMinutes: 8,
    sections: [
      {
        heading: "Ce qui manque entre deux propositions",
        body: [
          "Lorsque deux devis pour un même raccordement inter-sites affichent 35 % d’écart, la différence se cache presque toujours dans les postes non visibles sur le plan : mesures OTDR bidirectionnelles, repérage des chambres existantes, étiquetage normé et dossier des ouvrages exécutés (DOE).",
          "Sans ces livrables, la première panne six mois plus tard oblige à tout redécouvrir sur le terrain, souvent en urgence et à un tarif bien supérieur à l’économie initiale.",
        ],
      },
      {
        heading: "La grille de contrôle avant attribution",
        body: [
          "Nous recommandons d’exiger systématiquement la référence exacte des câbles et boîtiers, le seuil d’atténuation contractuel par soudure, le format des traces .sor fournies en fin de travaux et la durée de garantie sur les travaux de génie civil léger.",
        ],
      },
    ],
  },
  {
    slug: "lire-une-courbe-otdr-sans-piege",
    code: "ALM-N-008",
    category: "Mesure & OTDR",
    title: "Lire une courbe OTDR : 5 anomalies que les réglages automatiques masquent",
    excerpt:
      "Zone morte trop large, bobine d’amorce absente ou gain fantôme : pourquoi le mode automatique d’un réflectomètre ne suffit pas en recette.",
    image: "/produits/viavi-otdr.jpg",
    imageAlt: "Réflectomètre optique VIAVI utilisé pour la mesure OTDR",
    author: {
      initials: "IN",
      name: "Ibrahima Ndiaye",
      role: "Ingénieur Mesure & Certification",
    },
    date: "18 Nov 2026",
    publishedAt: "2026-11-18",
    readTime: "6 min",
    readMinutes: 6,
    sections: [
      {
        heading: "Pourquoi la bobine d’amorce n’est pas optionnelle",
        body: [
          "Sans bobine d’amorce en tête et bobine de fin en extrémité, le premier et le dernier connecteur disparaissent dans la zone morte du réflectomètre. Or ce sont précisément les points les plus exposés aux poussières et aux contraintes mécaniques dans les baies.",
        ],
      },
      {
        heading: "Adapter la largeur d’impulsion à la longueur du lien",
        body: [
          "Une impulsion trop longue lisse deux événements proches en un seul pic. Sur des liaisons urbaines courtes, descendre à 10 ns ou 30 ns permet de distinguer un connecteur sale d’une macro-courbure juste derrière le tiroir optique.",
        ],
      },
    ],
  },
  {
    slug: "maintenance-preventive-soudeuse-optique",
    code: "ALM-N-007",
    category: "SAV & Labo",
    title: "Entretien d’une soudeuse optique : ce qu’une révision en 20 minutes ne voit pas",
    excerpt:
      "Un simple soufflage ne protège pas contre la dérive d’arc en saison humide. Voici ce que notre laboratoire vérifie à chaque passage en atelier.",
    image: "/sav-labo.jpg",
    imageAlt: "Banc de calibration et maintenance de soudeuse optique en laboratoire",
    author: {
      initials: "FB",
      name: "Fatou Bâ",
      role: "Responsable Laboratoire SAV",
    },
    date: "09 Nov 2026",
    publishedAt: "2026-11-09",
    readTime: "5 min",
    readMinutes: 5,
    sections: [
      {
        heading: "Poussière fine, humidité et usure des électrodes",
        body: [
          "En environnement côtier et poussiéreux, les miroirs optiques et les rainures en V accumulent des résidus microscopiques qui faussent l’alignement cœur à cœur. Les électrodes s’oxydent également plus vite, provoquant des arcs instables.",
        ],
      },
      {
        heading: "Le protocole complet de notre banc SAV",
        body: [
          "Chaque machine passe par un nettoyage optique sous loupe binoculaire, un contrôle des moteurs d’axes, un remplacement ou recalibrage des électrodes et une série de 20 soudures tests vérifiées par traction et mesure d’atténuation.",
        ],
      },
    ],
  },
  {
    slug: "intervenir-en-site-occupe-sans-coupure",
    code: "ALM-N-006",
    category: "Fibre & FTTH",
    title: "Migrer un cœur de réseau en immeuble occupé : notre méthode de nuit",
    excerpt:
      "Plan de bascule brin par brin, repérage couleur et tests de retour arrière : comment moderniser une baie critique sans interrompre les équipes le matin.",
    image: "/chantiers/zone-b-apres.jpg",
    imageAlt: "Baie télécom réorganisée et brassée proprement",
    author: {
      initials: "MD",
      name: "Mamadou Diop",
      role: "Responsable Ingénierie Optique",
    },
    date: "29 Oct 2026",
    publishedAt: "2026-10-29",
    readTime: "6 min",
    readMinutes: 6,
    sections: [
      {
        heading: "Préparer 90 % du travail avant la fenêtre de coupure",
        body: [
          "Le secret d’une migration propre se joue la veille : pré-brassage des jarretières à la bonne longueur, étiquetage thermorétractable aux deux extrémités et validation de la matrice de brassage avec l’exploitant.",
        ],
      },
      {
        heading: "Un retour arrière testable en moins de 10 minutes",
        body: [
          "Chaque lien critique est basculé dans un ordre prioritaire avec vérification immédiate du niveau optique reçu. À 6 h 30, les services métiers redémarrent sans même percevoir le changement d’architecture.",
        ],
      },
    ],
  },
  {
    slug: "former-une-equipe-ftth-en-cinq-jours",
    code: "ALM-N-005",
    category: "Formation",
    title: "Former des techniciens FTTH opérationnels : 70 % de pratique sur plateau",
    excerpt:
      "La théorie seule ne tient pas devant une boîte de protection d’épissures sous 38 °C. Retour sur le programme de notre centre de formation à Dakar.",
    image: "/reseaux-alm.jpg",
    imageAlt: "Session pratique de formation fibre optique sur plateau technique",
    author: {
      initials: "IN",
      name: "Ibrahima Ndiaye",
      role: "Formateur Principal Fibre & Mesure",
    },
    date: "17 Oct 2026",
    publishedAt: "2026-10-17",
    readTime: "5 min",
    readMinutes: 5,
    sections: [
      {
        heading: "Reproduire les vraies conditions de chantier",
        body: [
          "Sur notre plateau technique, chaque stagiaire manipule des câbles réels, prépare des boîtes d’épissures complètes, réalise ses propres soudures et interprète ses courbes OTDR. Les erreurs se corrigent en atelier avant le premier déploiement client.",
        ],
      },
    ],
  },
  {
    slug: "audit-de-baie-informatique-checklist-express",
    code: "ALM-N-004",
    category: "Audit & Conseil",
    title: "Audit de baie télécom : la vérification en 5 minutes que tout DSI devrait faire",
    excerpt:
      "Rayon de courbure, alimentation redondée, repérage des tiroirs et ventilation : cinq points simples qui évitent 80 % des incidents récurrents.",
    image: "/produits/baie.jpg",
    imageAlt: "Baie de brassage télécom et tiroirs optiques",
    author: {
      initials: "AS",
      name: "Aminata Sow",
      role: "Consultante Avant-Vente & Audit",
    },
    date: "04 Oct 2026",
    publishedAt: "2026-10-04",
    readTime: "4 min",
    readMinutes: 4,
    sections: [
      {
        heading: "Les signaux faibles qui annoncent une panne",
        body: [
          "Des jarretières pincées dans la porte de la baie, des tiroirs non étiquetés ou un onduleur en alarme silencieuse sont les premières causes d’interruption prolongée lors d’une intervention de maintenance.",
        ],
      },
    ],
  },
  {
    slug: "choisir-entre-monomode-et-multimode-en-campus",
    code: "ALM-N-003",
    category: "Fibre & FTTH",
    title: "Monomode OS2 ou multimode OM4 sur un campus d’entreprise : le calcul réel",
    excerpt:
      "Entre le prix des transceivers SFP+ et l’évolutivité vers le 40G/100G, nous avons comparé les deux architectures sur un site de 6 bâtiments.",
    image: "/reseaux-fttx.jpg",
    imageAlt: "Architecture réseau fibre optique inter-bâtiments",
    author: {
      initials: "MD",
      name: "Mamadou Diop",
      role: "Responsable Ingénierie Optique",
    },
    date: "21 Sep 2026",
    publishedAt: "2026-09-21",
    readTime: "7 min",
    readMinutes: 7,
    sections: [
      {
        heading: "Pourquoi l’OS2 l’emporte presque toujours dès 150 mètres",
        body: [
          "La baisse du coût des optiques monomodes 10G-LR a profondément changé l’équation. Poser de la fibre OS2 en rocade inter-bâtiments garantit la pérennité du câblage sur 15 à 20 ans sans contrainte de distance.",
        ],
      },
    ],
  },
  {
    slug: "calibration-annuelle-otdr-pourquoi-c-est-critique",
    code: "ALM-N-002",
    category: "SAV & Labo",
    title: "Calibration annuelle d’un OTDR : pourquoi attendre la panne coûte plus cher",
    excerpt:
      "Un réflectomètre décalibré peut valider un lien hors norme ou rejeter une bonne soudure. Comment planifier l’étalonnage sans bloquer vos chantiers.",
    image: "/sav-maintenance.jpg",
    imageAlt: "Banc de calibration et maintenance d’un réflectomètre OTDR en laboratoire",
    author: {
      initials: "FB",
      name: "Fatou Bâ",
      role: "Responsable Laboratoire SAV",
    },
    date: "08 Sep 2026",
    publishedAt: "2026-09-08",
    readTime: "5 min",
    readMinutes: 5,
    sections: [
      {
        heading: "Garantir la valeur opposable de vos rapports de recette",
        body: [
          "Les opérateurs et maîtres d’ouvrage exigent désormais un certificat d’étalonnage à jour en annexe des rapports de mesure. En anticipant le passage en laboratoire avec un appareil de prêt, vos équipes restent 100 % productives.",
        ],
      },
    ],
  },
  {
    slug: "preparer-un-cahier-des-charges-telecom-clair",
    code: "ALM-N-001",
    category: "Audit & Conseil",
    title: "Rédiger un cahier des charges télécom clair (et recevoir des offres comparables)",
    excerpt:
      "Une page, cinq rubriques et trois questions clés qui évitent que chaque prestataire ne chiffre un périmètre différent.",
    image: "/equipe/equipe-etude.jpg",
    imageAlt: "Ingénieurs ALM Télécoms en réunion d’étude technique",
    author: {
      initials: "AS",
      name: "Aminata Sow",
      role: "Consultante Avant-Vente & Audit",
    },
    date: "24 Aoû 2026",
    publishedAt: "2026-08-24",
    readTime: "6 min",
    readMinutes: 6,
    sections: [
      {
        heading: "Cinq informations indispensables dès le premier échange",
        body: [
          "Nombre de sites, débits cibles, contraintes d’accès, délais souhaités et niveau de SLA attendu : avec ces cinq repères, un bureau d’études peut produire un chiffrage précis et directement comparable dès le premier tour.",
        ],
      },
    ],
  },
];

export function getBlogArticle(slug: string): BlogArticle | undefined {
  return blogArticles.find((article) => article.slug === slug);
}
