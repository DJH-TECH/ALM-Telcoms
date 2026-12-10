import { PolePage } from "@/components/conseil-page";
import { formationPage } from "@/content/formation";
import type { Metadata } from "next";
import "../conseil-expertise/conseil.css";

export const metadata: Metadata = {
  title: "Formation et audit – ALM Telecoms",
  description:
    "Programmes de formation et d’audit fibre optique à Dakar : installation, tests, maintenance et support technique pour les équipes terrain.",
};

export default function Page() {
  return <PolePage content={formationPage} />;
}
