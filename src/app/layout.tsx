import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { AppProvider } from "@/context/AppContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollToTop } from "@/components/ScrollToTop";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://huurbaken.vercel.app"
  ),
  title: {
    default: "Huurbaken — Directe aankoop van verhuurd woonvastgoed",
    template: "%s | Huurbaken",
  },
  description:
    "Verkoop uw verhuurde woning, appartement of beleggingspand direct aan Huurbaken — zonder makelaarskosten, zonder financieringsvoorbehoud en met 100% huurderscontinuïteit.",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    siteName: "Huurbaken",
    title: "Huurbaken — Direct Acquisition of Rented Residential Real Estate",
    description:
      "German institutional principal acquiring rented apartments, houses, and multi-family buildings directly — 48h non-binding offer, 0% broker fee, 100% tenant continuity.",
    images: [
      {
        url: "/images/hero-dutch-residential.jpg",
        width: 1200,
        height: 675,
        alt: "Huurbaken — Direct acquisition of tenanted residential buildings",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Huurbaken — Direct Acquisition of Rented Residential Real Estate",
    description:
      "Sell your rented property directly — 48h non-binding offer, 0% broker fee, 100% tenant continuity.",
    images: ["/images/hero-dutch-residential.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="nl"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${inter.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="flex min-h-full flex-col overflow-x-clip bg-alabaster text-ink"
      >
        <AppProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <ScrollToTop />
        </AppProvider>
      </body>
    </html>
  );
}
