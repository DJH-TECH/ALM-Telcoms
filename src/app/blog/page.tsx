import "./blog.css";
import { BlogPage } from "@/components/blog-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog & Notes techniques — ALM Télécoms",
  description:
    "Retours de chantier, mesures OTDR, déploiements FTTH, maintenance laboratoire et conseils d’ingénierie par les équipes ALM Télécoms à Dakar.",
};

export default function Page() {
  return <BlogPage />;
}
