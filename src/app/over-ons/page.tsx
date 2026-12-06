import type { Metadata } from "next";
import { AboutClient } from "@/components/AboutClient";

export const metadata: Metadata = {
  title: "Over ons / About Us",
  description:
    "Lees meer over Huurbaken's Duitse institutionele kapitaalbasis, onze langetermijn buy-and-hold filosofie en onze acquisitiecriteria.",
};

export default function AboutPage() {
  return <AboutClient />;
}
