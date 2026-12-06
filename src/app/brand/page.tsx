import type { Metadata } from "next";
import { BrandClient } from "@/components/BrandClient";

export const metadata: Metadata = {
  title: "Brand Kit & Identity",
  description:
    "Huurbaken brand identity system: PNG logo and favicon downloads, institutional color codes, and Google Fonts typography.",
};

export default function BrandPage() {
  return <BrandClient />;
}
