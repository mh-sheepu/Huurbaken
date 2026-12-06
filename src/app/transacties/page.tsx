import type { Metadata } from "next";
import { TransactionsClient } from "@/components/TransactionsClient";

export const metadata: Metadata = {
  title: "Transacties / Recent Acquisitions",
  description:
    "Illustratieve voorbeeldtransacties van verhuurde woningen, meergezinswoningen en portefeuilles direct aangekocht door Huurbaken.",
};

export default function TransactionsPage() {
  return <TransactionsClient />;
}
