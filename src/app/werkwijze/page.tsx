import type { Metadata } from "next";
import { HowItWorksClient } from "@/components/HowItWorksClient";

export const metadata: Metadata = {
  title: "Werkwijze / How It Works",
  description:
    "Ontdek stap voor stap hoe Huurbaken uw verhuurde woning of beleggingspand binnen 48 uur waardeert en zonder financieringsvoorbehoud bij de notaris overneemt.",
};

export default function HowItWorksPage() {
  return <HowItWorksClient />;
}
