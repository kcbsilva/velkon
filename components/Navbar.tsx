"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useLang } from "@/lib/i18n";

export default function Navbar() {
  const { lang, t, setLang } = useLang();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/internet", label: t.nav.internet },
    { href: "/infraestrutura", label: t.nav.infra },
  ];

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-gray-200/80 bg-white/90 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        <Link href="/" className="flex min-h-11 flex-col justify-center leading-none" aria-label="Velkon">
          <span className="mb-1.5 block h-1 w-9 rounded-full bg-[#1AA05A]" />
          <span className="text-xl font-extrabold tracking-tight text-gray-900">Velkon</span>
        </Link>

        <div className="hidden md:flex items-center gap-2">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-sm font-medium min-h-11 px-3 inline-flex items-center transition-colors ${
                pathname === l.href ? "text-[#1AA05A]" : "text-gray-500 hover:text-gray-900"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setLang(lang === "pt" ? "en" : "pt")}
            aria-label={lang === "pt" ? t.nav.switchEnglish : t.nav.switchPortuguese}
            className="text-xs font-semibold tracking-widest text-gray-400 hover:text-gray-700 transition-colors border border-gray-200 rounded px-2 min-h-11 min-w-11"
          >
            {lang === "pt" ? "EN" : "PT"}
          </button>

          <Link
            href="/contato"
            className="hidden md:inline-flex items-center min-h-11 bg-[#1AA05A] hover:bg-[#158a4d] text-white text-sm font-semibold px-4 rounded-lg transition-colors"
          >
            {t.nav.cta}
          </Link>

          <button
            type="button"
            className="md:hidden min-h-11 min-w-11 inline-flex items-center justify-center text-gray-500"
            onClick={() => setOpen((isOpen) => !isOpen)}
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              {open ? (
                <path d="M4 4l14 14M18 4L4 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              ) : (
                <>
                  <path d="M3 6h16M3 11h16M3 16h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-navigation" className="md:hidden border-t border-gray-100 bg-white px-6 py-4 flex flex-col gap-1 shadow-lg shadow-gray-950/5">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`text-sm font-medium min-h-11 inline-flex items-center ${
                pathname === l.href ? "text-[#1AA05A]" : "text-gray-600"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/contato"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex items-center justify-center min-h-11 bg-[#1AA05A] text-white text-sm font-semibold rounded-lg"
          >
            {t.nav.cta}
          </Link>
        </div>
      )}
    </nav>
  );
}
