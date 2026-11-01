"use client";

import Link from "next/link";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { useLang } from "@/lib/i18n";
import { hasPhone, hasWhatsApp, phoneHref, site, whatsappHref } from "@/lib/site";

export default function Footer() {
  const { lang, t } = useLang();
  const year = new Date().getFullYear();
  const wa = whatsappHref(t.contact.whatsappDefault);
  const phone = phoneHref();

  return (
    <footer className="mt-auto bg-gray-950 text-gray-400">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div>
            <div className="mb-3 flex flex-col leading-none">
              <span className="mb-1.5 block h-1 w-9 rounded-full bg-[var(--velkon-green)]" />
              <span className="font-display text-xl font-extrabold tracking-tight text-white">Velkon</span>
            </div>
            <p className="text-xs uppercase tracking-widest text-gray-500">{t.footer.tagline}</p>
            <p className="mt-3 text-sm text-gray-500">{site.city}</p>
          </div>

          <div className="flex flex-wrap gap-12">
            <div className="flex flex-col gap-2">
              <span className="mb-1 text-xs font-semibold uppercase tracking-widest text-gray-500">Links</span>
              <Link href="/" className="inline-flex min-h-11 items-center text-sm transition-colors hover:text-white">
                {t.nav.home}
              </Link>
              <Link
                href="/internet"
                className="inline-flex min-h-11 items-center text-sm transition-colors hover:text-white"
              >
                {t.nav.internet}
              </Link>
              <Link
                href="/infraestrutura"
                className="inline-flex min-h-11 items-center text-sm transition-colors hover:text-white"
              >
                {t.nav.infra}
              </Link>
              <Link
                href="/contato"
                className="inline-flex min-h-11 items-center text-sm transition-colors hover:text-white"
              >
                {t.nav.contact}
              </Link>
            </div>

            <div className="flex flex-col gap-2">
              <span className="mb-1 text-xs font-semibold uppercase tracking-widest text-gray-500">
                {t.footer.contact}
              </span>
              <a href={`mailto:${site.email}`} className="text-sm transition-colors hover:text-white">
                {site.email}
              </a>
              {hasPhone() && phone ? (
                <a href={phone} className="text-sm transition-colors hover:text-white">
                  {site.phoneDisplay}
                </a>
              ) : null}
              {wa && hasWhatsApp() ? (
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 text-sm transition-colors hover:text-white"
                >
                  <WhatsAppIcon size={16} />
                  WhatsApp
                </a>
              ) : null}
              <p className="pt-1 text-xs text-gray-600">
                {t.contact.hoursLabel}: {lang === "pt" ? site.hoursPt : site.hoursEn}
              </p>
            </div>

            <div className="flex max-w-xs flex-col gap-2">
              <span className="mb-1 text-xs font-semibold uppercase tracking-widest text-gray-500">
                {t.footer.legal}
              </span>
              <p className="text-xs leading-relaxed text-gray-600">{t.footer.privacy}</p>
              <p className="text-xs leading-relaxed text-gray-600">{t.footer.support}</p>
            </div>
          </div>
        </div>

        <div suppressHydrationWarning className="mt-10 border-t border-gray-800 pt-6 text-xs text-gray-600">
          Velkon · {site.city} · {year}
        </div>
      </div>
    </footer>
  );
}
