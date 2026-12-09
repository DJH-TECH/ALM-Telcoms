export type NavChild = {
  href: string;
  label: string;
};

export type NavItem = {
  href: string;
  label: string;
  children?: NavChild[];
};

export const navLinks: NavItem[] = [
  { href: "/#accueil", label: "Accueil" },
  {
    href: "/#services",
    label: "Services",
    children: [
      { href: "/conseil-expertise", label: "Conseil et Expertise" },
      { href: "/#formation-audit", label: "Formation et Audit" },
      { href: "/#sav-maintenance", label: "SAV et Maintenance" },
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
  hours: "08:00 – 18:00",
};
