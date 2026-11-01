"use client";

import Link from "next/link";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { useLang } from "@/lib/i18n";
import { hasWhatsApp, whatsappHref } from "@/lib/site";

const icons = [
  <svg key={0} width="20" height="20" viewBox="0 0 20 20" fill="none">
    <rect x="2" y="13" width="4" height="5" rx="1" stroke="#1AA05A" strokeWidth="1.5" />
    <rect x="8" y="9" width="4" height="9" rx="1" stroke="#1AA05A" strokeWidth="1.5" />
    <rect x="14" y="5" width="4" height="13" rx="1" stroke="#1AA05A" strokeWidth="1.5" />
  </svg>,
  <svg key={1} width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M3 10h14M10 3v14" stroke="#1AA05A" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="10" cy="10" r="7" stroke="#1AA05A" strokeWidth="1.5" />
  </svg>,
  <svg key={2} width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M4 10c0-3.314 2.686-6 6-6s6 2.686 6 6" stroke="#1AA05A" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M7 10c0-1.657 1.343-3 3-3s3 1.343 3 3" stroke="#1AA05A" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="10" cy="10" r="1.5" fill="#1AA05A" />
  </svg>,
  <svg key={3} width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M3 10h3l2-6 3 12 2-6h4" stroke="#1AA05A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
  <svg key={4} width="20" height="20" viewBox="0 0 20 20" fill="none">
    <rect x="3" y="6" width="14" height="9" rx="1.5" stroke="#1AA05A" strokeWidth="1.5" />
    <path d="M7 6V5a3 3 0 016 0v1" stroke="#1AA05A" strokeWidth="1.5" />
  </svg>,
  <svg key={5} width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M10 3v4M10 13v4M3 10h4M13 10h4" stroke="#1AA05A" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="10" cy="10" r="3" stroke="#1AA05A" strokeWidth="1.5" />
  </svg>,
];

export default function Infraestrutura() {
  const { t } = useLang();
  const p = t.infra;
  const wa = whatsappHref(p.whatsappMessage);

  return (
    <div>
      <section className="page-hero px-6 py-24">
        <div className="network-grid absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-6xl">
          <div className="mb-6 h-1 w-10 rounded-full bg-[var(--velkon-green)]" />
          <p className="font-display text-sm font-semibold uppercase tracking-[0.28em] text-white/50">Velkon</p>
          <h1 className="mt-3 max-w-3xl font-display text-5xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
            {p.hero}
          </h1>
          <p className="mt-4 max-w-xl text-lg text-gray-400">{p.sub}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="mb-10 font-display text-2xl font-bold tracking-tight text-gray-900">{p.services}</h2>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {p.serviceList.map((s, i) => (
            <div
              key={s.title}
              className="rounded-2xl border border-gray-200 bg-white p-6 transition-colors hover:border-gray-300"
            >
              <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--velkon-green)]/10">
                {icons[i]}
              </div>
              <h3 className="mb-2 text-base font-bold text-gray-900">{s.title}</h3>
              <p className="text-sm leading-relaxed text-gray-500">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gray-950 text-white">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="mb-8 font-display text-2xl font-bold tracking-tight">{p.clients}</h2>
          <div className="flex flex-wrap gap-3">
            {p.clientList.map((c) => (
              <span key={c} className="rounded-full border border-gray-700 px-4 py-2 text-sm text-gray-300">
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24 text-center">
        <h2 className="mb-4 font-display text-3xl font-extrabold tracking-tight text-gray-900">{p.ctaTitle}</h2>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {wa && hasWhatsApp() ? (
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#1ebe57]"
            >
              <WhatsAppIcon />
              {p.ctaWhatsapp}
            </a>
          ) : null}
          <Link
            href="/contato?tipo=infra"
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--velkon-green)] px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-[var(--velkon-green-dark)]"
          >
            {p.ctaBtn}
          </Link>
        </div>
      </section>
    </div>
  );
}
