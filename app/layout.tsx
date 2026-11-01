import type { Metadata } from "next";
import { Ubuntu } from "next/font/google";
import "./globals.css";
import { LangProvider } from "@/lib/i18n";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const ubuntu = Ubuntu({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
  variable: "--font-ubuntu",
});

const title = "Velkon - Network Solutions";
const description =
  "Internet fibra em Oiapoque, Amapá. Planos de 50, 100 e 200 Mbps para casa e empresa, sem franquia. Implantação e manutenção de redes FTTH.";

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
    <html lang="pt" className={ubuntu.variable}>
      <body suppressHydrationWarning className="flex min-h-screen flex-col bg-white font-sans text-gray-900">
        <LangProvider>
          <Navbar />
          <main className="flex-1 pt-16">{children}</main>
          <Footer />
          <WhatsAppFloat />
        </LangProvider>
      </body>
    </html>
  );
}
