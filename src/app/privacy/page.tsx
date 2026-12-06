import type { Metadata } from "next";
import { PrivacyClient } from "@/components/PrivacyClient";

export const metadata: Metadata = {
  title: "Privacy & AVG / GDPR",
  description:
    "Privacyverklaring en AVG / GDPR gegevensbescherming van Huurbaken Residential Acquisitions.",
};

export default function PrivacyPage() {
  return <PrivacyClient />;
}
