import type { Metadata } from "next";
import "./globals.css";
import { LangProvider } from "@/lib/i18n";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Velkon — Infraestrutura · Conectividade",
  description: "Velkon projeta, implanta e opera redes FTTH de alto desempenho. Internet residencial e empresarial e subcontratação de infraestrutura de telecomunicações.",
  keywords: ["fibra óptica", "FTTH", "internet", "infraestrutura", "subcontratação", "telecom", "Brasil"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body suppressHydrationWarning className="bg-white text-gray-900 min-h-screen flex flex-col" style={{ fontFamily: "'Inter', sans-serif" }}>
        <LangProvider>
          <Navbar />
          <main className="flex-1 pt-16">{children}</main>
          <Footer />
        </LangProvider>
      </body>
    </html>
  );
}
