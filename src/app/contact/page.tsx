import type { Metadata } from "next";
import { ContactClient } from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Neem vertrouwelijk contact op met de acquisitiedesk van Huurbaken in Amsterdam en Frankfurt am Main.",
};

export default function ContactPage() {
  return <ContactClient />;
}
