"use client";

import { useState } from "react";
import CoverageChecker from "@/components/CoverageChecker";
import PlanAudienceToggle, { type PlanAudience } from "@/components/PlanAudienceToggle";
import PlanCard from "@/components/PlanCard";
import { planWhatsappMessage, useLang } from "@/lib/i18n";

export default function Internet() {
  const { lang, t } = useLang();
  const p = t.internet;
  const [audience, setAudience] = useState<PlanAudience>("home");
  const plans = p.plansByAudience[audience];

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
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-display text-2xl font-bold tracking-tight text-gray-900">{p.plans}</h2>
          <PlanAudienceToggle
            value={audience}
            onChange={setAudience}
            homeLabel={p.planAudienceHome}
            businessLabel={p.planAudienceBusiness}
          />
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <PlanCard
              key={`${audience}-${plan.name}`}
              plan={plan}
              audience={audience}
              downloadLabel={t.home.planDownload}
              uploadLabel={t.home.planUpload}
              primaryLabel={t.home.planCta}
              whatsappLabel={t.home.planWhatsapp}
              whatsappMessage={planWhatsappMessage(lang, plan.name, audience)}
            />
          ))}
        </div>
        <p className="mt-5 max-w-3xl text-xs leading-relaxed text-gray-500">{t.home.planNote}</p>
      </section>

      <section className="border-y border-gray-100 bg-gray-50 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <h2 className="font-display text-2xl font-bold text-gray-900">{p.coverage}</h2>
            <p className="mt-3 font-display text-4xl font-extrabold tracking-tight text-gray-900 md:text-5xl">
              {p.coverageCity}
            </p>
            <p className="mx-auto mt-4 max-w-lg text-gray-500">{p.coverageSub}</p>
          </div>
          <CoverageChecker compact />
        </div>
      </section>
    </div>
  );
}
