export type NavChild = {
  href: string;
  label: string;
};

export type NavItem = {
  href: string;
  label: string;
  children?: NavChild[];
};

export const menuTrades = [
  {
    id: "conseil",
    href: "/conseil-expertise",
    label: "Conseil et expertise",
    text: "De l’étude au choix d’architecture, jusqu’à l’installation des liens fibre.",
    place: "Zone B, Dakar",
  },
  {
    id: "formation",
    href: "/formation-audit",
    label: "Formation et audit",
    text: "Des programmes pour l’installation, les tests et la maintenance, avec un support pour vos équipes.",
    place: "Zone B ou sur site",
  },
  {
    id: "sav",
    href: "/sav-maintenance",
    label: "SAV et maintenance",
    text: "Vérification et entretien des équipements, pour garder les performances.",
    place: "Laboratoire, Dakar",
  },
  {
    id: "store",
    href: "/#fiber-store",
    label: "Fiber Store",
    text: "Câbles, coffrets, baies, mesure et soudure. Plus de 1 000 références en stock.",
    place: "France et Sénégal",
  },
] as const;

export const navLinks: NavItem[] = [
  { href: "/#accueil", label: "Accueil" },
  {
    href: "/#services",
    label: "Services",
    children: [
      { href: "/conseil-expertise", label: "Conseil et Expertise" },
      { href: "/formation-audit", label: "Formation et Audit" },
      { href: "/sav-maintenance", label: "SAV et Maintenance" },
    ],
  },
  { href: "/#fiber-store", label: "Fiber Store" },
  { href: "/#blog", label: "Blog" },
];

export const socials = [
  { id: "facebook", label: "Facebook", href: "" },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/alm-telecoms/" },
  { id: "x", label: "X", href: "" },
  { id: "instagram", label: "Instagram", href: "" },
] as const;

export const contact = {
  address: "Zone B lot 127, en face ENA, Dakar, Sénégal",
  phones: ["+221 78 843 22 57", "+221 78 458 76 26"],
  email: "contact@alm-telecoms.com",
  hours: "08:00 – 17:30",
};
