import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contato",
  description: "Fale com a Velkon em Oiapoque para assinar internet ou pedir orçamento de infraestrutura.",
};

export default function ContatoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
