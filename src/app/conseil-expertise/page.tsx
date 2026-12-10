import { ConseilPage } from "@/components/conseil-page";
import type { Metadata } from "next";
import "./conseil.css";

export const metadata: Metadata = {
  title: "Conseil et expertise – ALM Telecoms",
  description:
    "Accompagnement fibre optique à Dakar, du concept à la réalisation : études, architectures, installation, tests de recette et maintenance.",
};

export default function Page() {
  return <ConseilPage />;
}
