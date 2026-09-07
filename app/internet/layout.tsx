import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Internet fibra em Oiapoque",
  description:
    "Planos Velkon em Oiapoque: 50 Mbps por R$ 150/mês e 100 Mbps por R$ 200/mês. Fibra até a casa, sem franquia.",
};

export default function InternetLayout({ children }: { children: React.ReactNode }) {
  return children;
}
