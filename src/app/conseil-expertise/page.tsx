import { ConseilPage } from "@/components/conseil-page";
import type { Metadata } from "next";
import "./conseil.css";

export const metadata: Metadata = {
  title: "Conseil et expertise – ALM Telecoms",
  description:
    "Étude, architecture et relevé des liens fibre optique à Dakar. Rapport sous 72 h, prix fixé après le passage sur site.",
};

export default function Page() {
  return <ConseilPage />;
}
