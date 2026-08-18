"use client";
import Link from "next/link";
import { useLang } from "@/lib/i18n";

export default function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 text-gray-400 mt-auto">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          {/* Brand */}
          <div>
            <div className="flex flex-col leading-none mb-3">
              <span className="block w-9 h-1 rounded-full bg-[#1AA05A] mb-1.5" />
              <span className="text-xl font-extrabold tracking-tight text-white">Velkon</span>
            </div>
            <p className="text-xs tracking-widest text-gray-500 uppercase">{t.footer.tagline}</p>
          </div>

          {/* Links */}
          <div className="flex gap-12">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1">Links</span>
              <Link href="/" className="text-sm hover:text-white transition-colors">{t.nav.home}</Link>
              <Link href="/internet" className="text-sm hover:text-white transition-colors">{t.nav.internet}</Link>
              <Link href="/infraestrutura" className="text-sm hover:text-white transition-colors">{t.nav.infra}</Link>
              <Link href="/contato" className="text-sm hover:text-white transition-colors">{t.nav.contact}</Link>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1">Contato</span>
              <a href="mailto:info@velkon.net" className="text-sm hover:text-white transition-colors">
                info@velkon.net
              </a>
            </div>
          </div>
        </div>

        <div suppressHydrationWarning className="border-t border-gray-800 mt-10 pt-6 text-xs text-gray-600">
          © {year} Velkon. {t.footer.rights}
        </div>
      </div>
    </footer>
  );
}
