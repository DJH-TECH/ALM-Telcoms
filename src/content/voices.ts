import type { Locale } from "@/lib/locale-types";

const voicesIntroFr = {
  kicker: "Messagerie vocale du client",
  index: "08  /  Témoignages",
  title: "Ne nous croyez pas sur parole —",
  accent: "écoutez les leurs.",
  score: "4,9",
  scoreLabel: "2 300+ avis vérifiés",
  bars: [
    { label: "5★", width: "92%", value: "92%" },
    { label: "4★", width: "6%", value: "6%" },
    { label: "3★", width: "1%", value: "1%" },
    { label: "2★", width: "1%", value: "1%" },
    { label: "1★", width: "0%", value: "0%" },
  ],
  note: "Transcription d’un message vocal client  ·  partagée avec accord",
  verified: "Client vérifié",
  inbox: "Messagerie",
  more: "Lire les 2 300 avis",
  moreHref: "mailto:contact@alm-telecoms.com",
} as const;

const voicesIntroEn = {
  kicker: "Client voice mail",
  index: "08  /  Testimonials",
  title: "Don’t take our word for it —",
  accent: "hear theirs.",
  score: "4.9",
  scoreLabel: "2,300+ verified reviews",
  bars: [
    { label: "5★", width: "92%", value: "92%" },
    { label: "4★", width: "6%", value: "6%" },
    { label: "3★", width: "1%", value: "1%" },
    { label: "2★", width: "1%", value: "1%" },
    { label: "1★", width: "0%", value: "0%" },
  ],
  note: "Transcript of a client voice message  ·  shared with consent",
  verified: "Verified client",
  inbox: "Inbox",
  more: "Read the 2,300 reviews",
  moreHref: "mailto:contact@alm-telecoms.com",
} as const;

const voiceNotesFr = [
  {
    id: "fall",
    name: "Aminata Fall",
    role: "Directrice infrastructure  ·  Immeuble Point E",
    initials: "AF",
    color: "#bf471b",
    ink: "#ffffff",
    project: "Dorsale fibre Point E",
    date: "Mars 2025",
    rating: 5,
    duration: 42,
    quote:
      "Vingt-deux étages occupés, et pas une seule plainte des locataires. ALM a travaillé de nuit, tout rangé au matin, et livré une semaine plus tôt. Je ne savais pas qu’un chantier fibre pouvait être aussi calme.",
  },
  {
    id: "diallo",
    name: "Ousmane Diallo",
    role: "Proviseur  ·  Lycée de Mermoz",
    initials: "OD",
    color: "#141414",
    ink: "#ffffff",
    project: "Campus Mermoz",
    date: "Septembre 2024",
    rating: 5,
    duration: 38,
    quote:
      "Ils avaient promis les salles prêtes pour la rentrée, et elles l’étaient, avec deux jours d’avance. Les élèves sont entrés dans un réseau neuf sans se douter à quel point le délai était juste.",
  },
  {
    id: "ndiaye",
    name: "Khady Ndiaye",
    role: "Propriétaire  ·  Résidence Almadies",
    initials: "KN",
    color: "#8d3012",
    ink: "#ffffff",
    project: "La Résidence",
    date: "Juillet 2025",
    rating: 5,
    duration: 35,
    quote:
      "La connexion tient, même aux heures de pointe. Ce que je retiens, ce sont les photos du chantier chaque jour : je savais exactement où en était la pose, même quand j’étais en déplacement.",
  },
  {
    id: "ba",
    name: "Cheikh Ba",
    role: "Gestionnaire  ·  SICAP Habitat",
    initials: "CB",
    color: "#f6e2d6",
    ink: "#141414",
    project: "Résidence SICAP",
    date: "Janvier 2026",
    rating: 5,
    duration: 46,
    quote:
      "Tirer la fibre dans un immeuble encore habité stresse tout le monde. Leur chargé de liaison a frappé à chaque porte, chaque semaine. En douze mois, nous n’avons eu aucune plainte formelle.",
  },
  {
    id: "sow",
    name: "Aïssatou Sow",
    role: "Responsable opérations  ·  Plateau Business",
    initials: "AS",
    color: "#ffffff",
    ink: "#141414",
    project: "Raccordement Plateau",
    date: "Mai 2025",
    rating: 4,
    duration: 40,
    quote:
      "Le raccordement est propre et l’équipe a été irréprochable. Une livraison a glissé de quelques jours, mais ils nous l’ont dit avant qu’on s’en aperçoive, et la mise en service est restée à la date promise.",
  },
] as const;

const voiceNotesEn = [
  {
    id: "fall",
    name: "Aminata Fall",
    role: "Infrastructure director  ·  Point E building",
    initials: "AF",
    color: "#bf471b",
    ink: "#ffffff",
    project: "Point E fibre backbone",
    date: "March 2025",
    rating: 5,
    duration: 42,
    quote:
      "Twenty-two floors occupied, and not a single tenant complaint. ALM worked at night, cleaned up by morning, and delivered a week early. I did not know a fibre job could stay that quiet.",
  },
  {
    id: "diallo",
    name: "Ousmane Diallo",
    role: "Headmaster  ·  Lycée de Mermoz",
    initials: "OD",
    color: "#141414",
    ink: "#ffffff",
    project: "Mermoz campus",
    date: "September 2024",
    rating: 5,
    duration: 38,
    quote:
      "They promised the rooms ready for the school year, and they were — two days early. Students walked into a new network without realising how tight the deadline was.",
  },
  {
    id: "ndiaye",
    name: "Khady Ndiaye",
    role: "Owner  ·  Almadies residence",
    initials: "KN",
    color: "#8d3012",
    ink: "#ffffff",
    project: "La Résidence",
    date: "July 2025",
    rating: 5,
    duration: 35,
    quote:
      "The connection holds, even at peak hours. What I remember are the daily site photos: I always knew exactly where the install stood, even when I was away.",
  },
  {
    id: "ba",
    name: "Cheikh Ba",
    role: "Manager  ·  SICAP Habitat",
    initials: "CB",
    color: "#f6e2d6",
    ink: "#141414",
    project: "SICAP residence",
    date: "January 2026",
    rating: 5,
    duration: 46,
    quote:
      "Pulling fibre in a still-occupied building stresses everyone. Their liaison knocked on every door, every week. In twelve months we had no formal complaint.",
  },
  {
    id: "sow",
    name: "Aïssatou Sow",
    role: "Operations lead  ·  Plateau Business",
    initials: "AS",
    color: "#ffffff",
    ink: "#141414",
    project: "Plateau handover",
    date: "May 2025",
    rating: 4,
    duration: 40,
    quote:
      "The handover is clean and the team was faultless. One delivery slipped a few days, but they told us before we noticed, and go-live stayed on the promised date.",
  },
] as const;

export const voicesIntroByLocale = {
  fr: voicesIntroFr,
  en: voicesIntroEn,
} as const;

export const voiceNotesByLocale = {
  fr: voiceNotesFr,
  en: voiceNotesEn,
} as const;

export const voicesIntro = voicesIntroByLocale.fr;
export const voiceNotes = voiceNotesByLocale.fr;
