import { DevisPage } from "@/components/devis-page";
import type { Metadata } from "next";
import { Suspense } from "react";
import "./devis.css";

export const metadata: Metadata = {
  title: "Demander un devis – ALM Telecoms",
  description:
    "Quatre questions pour une demande de devis fibre. Un ingénieur du bureau de Zone B, à Dakar, vous rappelle.",
};

export default function Page() {
  return (
    <Suspense>
      <DevisPage />
    </Suspense>
  );
}
