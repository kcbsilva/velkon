"use client";

import { FormEvent, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { useLang } from "@/lib/i18n";
import { hasPhone, hasWhatsApp, phoneHref, site, whatsappHref } from "@/lib/site";

const fieldClass =
  "border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--velkon-green)]/40 focus:border-[var(--velkon-green)] transition-colors";

type Status = "idle" | "ok" | "error" | "activate";

export default function ContatoClient() {
  const { lang, t } = useLang();
  const p = t.contact;
  const f = p.form;
  const params = useSearchParams();
  const [status, setStatus] = useState<Status>("idle");
  const [pending, setPending] = useState(false);

  const defaults = useMemo(() => {
    const plano = params.get("plano");
    const publico = params.get("publico");
    const bairro = params.get("bairro");
    const rua = params.get("rua");
    const tipo = params.get("tipo");

    const typeBySlug = {
      cobertura: "Consulta de cobertura",
      infra: "Infraestrutura / subcontratação",
      empresa: "Internet empresarial",
      casa: "Internet residencial",
      coverage: "Coverage check",
      infrastructure: "Infrastructure / subcontracting",
      business: "Business internet",
      home: "Residential internet",
    } as const;

    let type = "";
    if (tipo === "cobertura") type = lang === "pt" ? typeBySlug.cobertura : typeBySlug.coverage;
    else if (tipo === "infra") type = lang === "pt" ? typeBySlug.infra : typeBySlug.infrastructure;
    else if (publico === "empresa") type = lang === "pt" ? typeBySlug.empresa : typeBySlug.business;
    else if (publico === "casa" || plano) type = lang === "pt" ? typeBySlug.casa : typeBySlug.home;

    // Keep selected value inside the localized option list when available.
    if (type && !f.typeOpts.includes(type)) {
      type = f.typeOpts.find((opt) => opt.toLowerCase().includes(tipo || publico || "")) ?? type;
    }

    const parts: string[] = [];
    if (plano) {
      parts.push(
        lang === "pt"
          ? `Interesse no plano ${plano}${publico === "empresa" ? " (empresa)" : " (casa)"}.`
          : `Interested in the ${plano} plan (${publico === "empresa" ? "business" : "home"}).`,
      );
    }
    if (bairro || rua) {
      parts.push(
        lang === "pt"
          ? `Cobertura: bairro ${bairro || "—"}${rua ? `, rua ${rua}` : ""}.`
          : `Coverage: neighborhood ${bairro || "—"}${rua ? `, street ${rua}` : ""}.`,
      );
    }

    return {
      type,
      message: parts.join(" "),
      formKey: `${lang}|${plano}|${publico}|${bairro}|${rua}|${tipo}`,
    };
  }, [f.typeOpts, lang, params]);

  const wa = whatsappHref(
    defaults.message ? `${t.contact.whatsappDefault} ${defaults.message}` : t.contact.whatsappDefault,
  );
  const phone = phoneHref();

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);

    setPending(true);
    setStatus("idle");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: String(fd.get("name") || ""),
          email: String(fd.get("email") || ""),
          phone: String(fd.get("phone") || ""),
          type: String(fd.get("type") || ""),
          message: String(fd.get("message") || ""),
          company: String(fd.get("company") || ""),
        }),
      });
      const data = (await res.json().catch(() => null)) as
        | { success?: boolean; message?: string }
        | null;
      if (data?.success) setStatus("ok");
      else if (data?.message === "activate" || res.status === 503) setStatus("activate");
      else setStatus("error");
    } catch {
      setStatus("error");
    } finally {
      setPending(false);
    }
  }

  return (
    <div>
      <section className="page-hero px-6 py-24">
        <div className="network-grid absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-6xl">
          <div className="mb-6 h-1 w-10 rounded-full bg-[var(--velkon-green)]" />
          <p className="font-display text-sm font-semibold uppercase tracking-[0.28em] text-white/50">Velkon</p>
          <h1 className="mt-3 font-display text-5xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
            {p.hero}
          </h1>
          <p className="mt-4 max-w-xl text-lg text-gray-400">{p.sub}</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-24 lg:grid-cols-[0.9fr_1.1fr]">
        <aside className="rounded-3xl border border-gray-200 bg-gray-50 p-7 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--velkon-green)]">
            {p.channelsTitle}
          </p>
          <div className="mt-6 flex flex-col gap-4">
            <a
              href={`mailto:${site.email}`}
              className="text-sm font-semibold text-gray-900 hover:text-[var(--velkon-green)]"
            >
              {site.email}
            </a>
            {hasPhone() && phone ? (
              <a href={phone} className="text-sm font-semibold text-gray-900 hover:text-[var(--velkon-green)]">
                {site.phoneDisplay}
              </a>
            ) : null}
            {wa && hasWhatsApp() ? (
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 text-sm font-semibold text-white hover:bg-[#1ebe57]"
              >
                <WhatsAppIcon />
                {p.whatsappCta}
              </a>
            ) : null}
            <p className="text-sm text-gray-500">
              {p.hoursLabel}: {lang === "pt" ? site.hoursPt : site.hoursEn}
            </p>
            <p className="text-xs leading-relaxed text-gray-500">{t.footer.support}</p>
          </div>
        </aside>

        <div>
          {status === "ok" ? (
            <div className="rounded-2xl border border-[var(--velkon-green)]/30 bg-[var(--velkon-green)]/10 p-10 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--velkon-green)]">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                  <path
                    d="M4 11l5 5 9-9"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <p className="text-lg font-semibold text-gray-900">{f.sent}</p>
            </div>
          ) : (
            <form
              key={defaults.formKey}
              onSubmit={onSubmit}
              className="relative flex flex-col gap-5"
            >
              <div className="absolute -left-[9999px] h-0 overflow-hidden" aria-hidden="true">
                <label htmlFor="company">Company</label>
                <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="text-sm font-medium text-gray-700">
                  {f.name}
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  maxLength={120}
                  className={fieldClass}
                  placeholder={lang === "pt" ? "Maria Oliveira" : "Jane Doe"}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-sm font-medium text-gray-700">
                    {f.email}
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    maxLength={200}
                    className={fieldClass}
                    placeholder={lang === "pt" ? "contato@empresa.com" : "hello@company.com"}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="phone" className="text-sm font-medium text-gray-700">
                    {f.phone}
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    maxLength={40}
                    className={fieldClass}
                    placeholder={f.phonePh}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="type" className="text-sm font-medium text-gray-700">
                  {f.type}
                </label>
                <select
                  id="type"
                  name="type"
                  required
                  defaultValue={defaults.type}
                  className={`${fieldClass} bg-white`}
                >
                  <option value="">—</option>
                  {f.typeOpts.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-sm font-medium text-gray-700">
                  {f.message}
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  maxLength={4000}
                  defaultValue={defaults.message}
                  className={`${fieldClass} resize-none`}
                  placeholder={f.messagePh}
                />
              </div>

              {status === "error" ? (
                <p className="text-sm text-red-600" role="alert">
                  {f.error}
                </p>
              ) : null}
              {status === "activate" ? (
                <p
                  className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800"
                  role="status"
                >
                  {f.activate}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={pending}
                className="mt-2 min-h-11 rounded-xl bg-[var(--velkon-green)] py-4 text-sm font-semibold text-white transition-colors hover:bg-[var(--velkon-green-dark)] disabled:opacity-60"
              >
                {pending ? f.sending : f.btn}
              </button>
              <p className="text-xs leading-relaxed text-gray-500">{f.privacy}</p>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
