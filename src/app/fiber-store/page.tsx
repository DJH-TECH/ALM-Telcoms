import "./fiber-store.css";
import { FiberStorePage } from "@/components/fiber-store-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fiber Store — Matériel fibre optique & mesure | ALM Télécoms",
  description:
    "Catalogue B2B ALM Télécoms : soudeuses Sumitomo, réflectomètres VIAVI, câbles OS2, coffrets, baies et équipements actifs en stock à Dakar et en France.",
};

export default function Page() {
  return <FiberStorePage />;
}
