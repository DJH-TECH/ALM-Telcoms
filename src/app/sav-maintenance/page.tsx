import { PolePage } from "@/components/conseil-page";
import { savPage } from "@/content/sav";
import type { Metadata } from "next";
import "../conseil-expertise/conseil.css";

export const metadata: Metadata = {
  title: "SAV et maintenance – ALM Telecoms",
  description:
    "Vérification et entretien des équipements de test et de mesure au laboratoire de Dakar, pour garder les performances et prolonger leur durée de vie.",
};

export default function Page() {
  return <PolePage content={savPage} />;
}
