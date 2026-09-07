import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LangProvider } from "@/lib/i18n";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const title = "Velkon - Network Solutions";
const description =
  "Internet fibra em Oiapoque, Amapá. 50 Mbps por R$ 150/mês e 100 Mbps por R$ 200/mês, sem franquia. Implantação e manutenção de redes FTTH.";

export const metadata: Metadata = {
  metadataBase: new URL("https://velkon.net"),
  title: {
    default: title,
    template: "%s - Velkon",
  },
  description,
  keywords: [
    "internet fibra Oiapoque",
    "FTTH Amapá",
    "provedor Oiapoque",
    "fibra óptica",
    "Velkon",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Velkon",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt" className={inter.className}>
      <body suppressHydrationWarning className="bg-white text-gray-900 min-h-screen flex flex-col">
        <LangProvider>
          <Navbar />
          <main className="flex-1 pt-16">{children}</main>
          <Footer />
        </LangProvider>
      </body>
    </html>
  );
}
