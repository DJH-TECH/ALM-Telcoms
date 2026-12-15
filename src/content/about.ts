import type { Locale } from "@/lib/locale-types";

const aboutTabsFr = [
  {
    id: "mission",
    label: "Notre mission",
    text: "Fournir des solutions télécoms de qualité, adaptées aux besoins de nos clients et aux défis de la connectivité de demain.",
    points: [
      "Solutions fiables, innovantes et performantes",
      "Accompagnement technique de proximité",
    ],
  },
  {
    id: "vision",
    label: "Notre vision",
    text: "Être le partenaire privilégié des infrastructures télécoms en Afrique de l’Ouest.",
    points: [
      "Sénégal, Gambie, Mali, Guinée, Burkina Faso et Côte d’Ivoire",
      "Basée à Dakar",
    ],
  },
  {
    id: "valeurs",
    label: "Nos valeurs",
    text: "Notre engagement est de fournir des solutions fiables, innovantes et performantes, associées à un accompagnement technique de proximité.",
    points: ["Fiabilité", "Innovation", "Engagement", "Proximité"],
  },
] as const;

const aboutTabsEn = [
  {
    id: "mission",
    label: "Our mission",
    text: "Deliver quality telecom solutions tailored to our clients’ needs and to the connectivity challenges ahead.",
    points: [
      "Reliable, innovative and high-performing solutions",
      "Hands-on technical support nearby",
    ],
  },
  {
    id: "vision",
    label: "Our vision",
    text: "To be the preferred partner for telecom infrastructure in West Africa.",
    points: [
      "Senegal, Gambia, Mali, Guinea, Burkina Faso and Côte d’Ivoire",
      "Based in Dakar",
    ],
  },
  {
    id: "valeurs",
    label: "Our values",
    text: "We commit to reliable, innovative and high-performing solutions, paired with nearby technical support.",
    points: ["Reliability", "Innovation", "Commitment", "Proximity"],
  },
] as const;

export const aboutTabsByLocale = {
  fr: aboutTabsFr,
  en: aboutTabsEn,
} as const;

export const aboutTabs = aboutTabsByLocale.fr;
