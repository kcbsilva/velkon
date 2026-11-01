"use client";

import { FormEvent, useState } from "react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { useLang } from "@/lib/i18n";
import { hasWhatsApp, whatsappHref } from "@/lib/site";

type Result = "covered" | "check" | null;

export default function CoverageChecker({ compact = false }: { compact?: boolean }) {
  const { t } = useLang();
  const c = t.coverage;
  const [bairro, setBairro] = useState("");
  const [street, setStreet] = useState("");
  const [result, setResult] = useState<Result>(null);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!bairro) return;
    const covered = c.servedAreas.includes(bairro);
    setResult(covered ? "covered" : "check");
  }

  const message =
    result === "covered"
      ? c.whatsappCovered.replace("{bairro}", bairro).replace("{street}", street || c.streetFallback)
      : c.whatsappCheck.replace("{bairro}", bairro || c.otherArea).replace("{street}", street || c.streetFallback);

  const wa = whatsappHref(message);

  return (
    <div
      className={
        compact
          ? "rounded-3xl border border-gray-200 bg-white p-6 sm:p-8"
          : "rounded-3xl border border-[var(--velkon-green)]/20 bg-white p-6 shadow-xl shadow-gray-950/5 sm:p-8"
      }
    >
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--velkon-green)]">{c.eyebrow}</p>
      <h3 className="mt-3 font-display text-2xl font-extrabold tracking-[-0.03em] text-gray-950">
        {c.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-gray-500">{c.sub}</p>

      <form onSubmit={onSubmit} className="mt-6 grid gap-3 sm:grid-cols-[1.1fr_1fr_auto]">
        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-400">{c.bairroLabel}</span>
          <select
            required
            value={bairro}
            onChange={(e) => {
              setBairro(e.target.value);
              setResult(null);
            }}
            className="min-h-12 rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-900 focus:border-[var(--velkon-green)] focus:outline-none focus:ring-2 focus:ring-[var(--velkon-green)]/30"
          >
            <option value="">{c.bairroPlaceholder}</option>
            {c.areas.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-gray-400">{c.streetLabel}</span>
          <input
            type="text"
            value={street}
            onChange={(e) => {
              setStreet(e.target.value);
              setResult(null);
            }}
            maxLength={120}
            placeholder={c.streetPlaceholder}
            className="min-h-12 rounded-xl border border-gray-200 px-4 text-sm text-gray-900 focus:border-[var(--velkon-green)] focus:outline-none focus:ring-2 focus:ring-[var(--velkon-green)]/30"
          />
        </label>

        <div className="flex items-end">
          <button
            type="submit"
            className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-gray-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-gray-800 sm:w-auto"
          >
            {c.submit}
          </button>
        </div>
      </form>

      {result ? (
        <div
          className={`mt-5 rounded-2xl border px-4 py-4 ${
            result === "covered"
              ? "border-[var(--velkon-green)]/25 bg-[var(--velkon-green-soft)]"
              : "border-amber-200 bg-amber-50"
          }`}
          role="status"
        >
          <p className={`text-sm font-semibold ${result === "covered" ? "text-gray-950" : "text-amber-950"}`}>
            {result === "covered" ? c.resultCovered : c.resultCheck}
          </p>
          <p className={`mt-1 text-sm ${result === "covered" ? "text-gray-600" : "text-amber-900/80"}`}>
            {result === "covered" ? c.resultCoveredSub : c.resultCheckSub}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {wa && hasWhatsApp() ? (
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 text-sm font-semibold text-white hover:bg-[#1ebe57]"
              >
                <WhatsAppIcon />
                {c.ctaWhatsapp}
              </a>
            ) : null}
            <a
              href={`/contato?tipo=cobertura&bairro=${encodeURIComponent(bairro)}&rua=${encodeURIComponent(street)}`}
              className="inline-flex min-h-11 items-center justify-center rounded-xl border border-gray-200 bg-white px-4 text-sm font-semibold text-gray-900 hover:bg-gray-50"
            >
              {c.ctaForm}
            </a>
          </div>
        </div>
      ) : null}
    </div>
  );
}
