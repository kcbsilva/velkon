import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Infraestrutura FTTH",
  description:
    "Subcontratação Velkon em redes FTTH: projeto, implantação, fusão, OTDR e manutenção para provedores e municípios.",
};

export default function InfraLayout({ children }: { children: React.ReactNode }) {
  return children;
}
