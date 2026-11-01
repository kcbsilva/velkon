import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Internet fibra em Oiapoque",
  description:
    "Planos Velkon em Oiapoque: 50, 100 e 200 Mbps para casa e empresa. Fibra até o endereço, sem franquia.",
};

export default function InternetLayout({ children }: { children: React.ReactNode }) {
  return children;
}
