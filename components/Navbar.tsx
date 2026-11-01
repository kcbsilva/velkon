"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { useLang } from "@/lib/i18n";
import { hasWhatsApp, whatsappHref } from "@/lib/site";

export default function Navbar() {
  const { lang, t, setLang } = useLang();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const wa = whatsappHref(t.contact.whatsappDefault);

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/internet", label: t.nav.internet },
    { href: "/infraestrutura", label: t.nav.infra },
  ];

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-gray-200/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex min-h-11 flex-col justify-center leading-none" aria-label="Velkon">
          <span className="mb-1.5 block h-1 w-9 rounded-full bg-[var(--velkon-green)]" />
          <span className="font-display text-xl font-extrabold tracking-tight text-gray-900">Velkon</span>
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`inline-flex min-h-11 items-center px-3 text-sm font-medium transition-colors ${
                pathname === l.href ? "text-[var(--velkon-green)]" : "text-gray-500 hover:text-gray-900"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setLang(lang === "pt" ? "en" : "pt")}
            aria-label={lang === "pt" ? t.nav.switchEnglish : t.nav.switchPortuguese}
            className="min-h-11 min-w-11 rounded border border-gray-200 px-2 text-xs font-semibold tracking-widest text-gray-400 transition-colors hover:text-gray-700"
          >
            {lang === "pt" ? "EN" : "PT"}
          </button>

          {wa && hasWhatsApp() ? (
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-11 items-center gap-2 rounded-lg bg-[#25D366] px-3 text-sm font-semibold text-white transition-colors hover:bg-[#1ebe57] md:inline-flex"
            >
              <WhatsAppIcon size={16} />
              WhatsApp
            </a>
          ) : null}

          <Link
            href="/contato"
            className="hidden min-h-11 items-center rounded-lg bg-[var(--velkon-green)] px-4 text-sm font-semibold text-white transition-colors hover:bg-[var(--velkon-green-dark)] md:inline-flex"
          >
            {t.nav.cta}
          </Link>

          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center text-gray-500 md:hidden"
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

      {open ? (
        <div
          id="mobile-navigation"
          className="flex flex-col gap-1 border-t border-gray-100 bg-white px-6 py-4 shadow-lg shadow-gray-950/5 md:hidden"
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`inline-flex min-h-11 items-center text-sm font-medium ${
                pathname === l.href ? "text-[var(--velkon-green)]" : "text-gray-600"
              }`}
            >
              {l.label}
            </Link>
          ))}
          {wa && hasWhatsApp() ? (
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#25D366] text-sm font-semibold text-white"
            >
              <WhatsAppIcon size={16} />
              WhatsApp
            </a>
          ) : null}
          <Link
            href="/contato"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex min-h-11 items-center justify-center rounded-lg bg-[var(--velkon-green)] text-sm font-semibold text-white"
          >
            {t.nav.cta}
          </Link>
        </div>
      ) : null}
    </nav>
  );
}
