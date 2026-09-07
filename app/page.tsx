"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";

function ArrowIcon() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path
        d="M3 8h9M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none">
      <circle cx="9" cy="9" r="8" fill="currentColor" fillOpacity="0.12" />
      <path
        d="m5.5 9 2.25 2.25 4.75-4.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function NetworkVisual({
  kicker,
  status,
  caption,
  items,
}: {
  kicker: string;
  status: string;
  caption: string;
  items: string[];
}) {
  return (
    <div className="relative mx-auto w-full max-w-[500px] lg:ml-auto">
      <div className="absolute -inset-5 rounded-[2rem] bg-[#1AA05A]/10 blur-2xl" />
      <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.055] shadow-2xl shadow-black/30 backdrop-blur-sm">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6">
          <div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-gray-500">
              {kicker}
            </p>
            <p className="mt-1 text-sm font-semibold text-white">Oiapoque · Amapá</p>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-[#1AA05A]/20 bg-[#1AA05A]/10 px-3 py-1.5 text-xs font-semibold text-[#59d691]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#59d691] opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#59d691]" />
            </span>
            {status}
          </div>
        </div>

        <div className="network-panel relative min-h-64 overflow-hidden sm:min-h-72">
          <svg
            aria-hidden="true"
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 460 280"
            fill="none"
            preserveAspectRatio="xMidYMid meet"
          >
            <path d="M230 140 78 76M230 140l151-68M230 140 88 233M230 140l-146 91" stroke="white" strokeOpacity="0.13" />
            <path d="M230 140 78 76" stroke="#1AA05A" strokeOpacity="0.6" strokeDasharray="5 8" />
            <path d="M230 140l151-68" stroke="#1AA05A" strokeOpacity="0.45" strokeDasharray="5 8" />
            <path d="M230 140 88 233" stroke="#1AA05A" strokeOpacity="0.35" strokeDasharray="5 8" />
            <circle cx="78" cy="76" r="6" fill="#1AA05A" />
            <circle cx="381" cy="72" r="6" fill="#1AA05A" />
            <circle cx="88" cy="233" r="6" fill="#1AA05A" />
            <circle cx="318" cy="233" r="6" fill="#1AA05A" />
            <circle cx="78" cy="76" r="13" stroke="#1AA05A" strokeOpacity="0.25" />
            <circle cx="381" cy="72" r="13" stroke="#1AA05A" strokeOpacity="0.25" />
            <circle cx="88" cy="233" r="13" stroke="#1AA05A" strokeOpacity="0.25" />
            <circle cx="318" cy="233" r="13" stroke="#1AA05A" strokeOpacity="0.25" />
          </svg>

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="signal-pulse absolute h-32 w-32 rounded-full border border-[#1AA05A]/30" />
            <div className="absolute h-24 w-24 rounded-full border border-[#1AA05A]/20 bg-[#1AA05A]/5" />
            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-[#1AA05A] text-white shadow-xl shadow-[#1AA05A]/25">
              <svg aria-hidden="true" width="30" height="30" viewBox="0 0 30 30" fill="none">
                <path d="M5 14.5 15 6l10 8.5V25H5V14.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                <path d="M11 25v-7h8v7M10 12.5c2.8-2.3 7.2-2.3 10 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                <path d="M13 15c1.1-.9 2.9-.9 4 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          <p className="absolute bottom-5 left-1/2 w-full -translate-x-1/2 px-8 text-center text-xs leading-relaxed text-gray-400 sm:text-sm">
            {caption}
          </p>
        </div>

        <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10">
          {items.map((item) => (
            <div key={item} className="px-2 py-4 text-center text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-gray-400 sm:px-3 sm:text-xs">
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const { t } = useLang();

  return (
    <div className="overflow-hidden">
      <section className="relative isolate bg-gray-950 text-white">
        <div className="absolute inset-x-0 top-0 h-0.5 bg-[#1AA05A]" />
        <div className="network-grid absolute inset-0 opacity-70" />
        <div className="absolute -left-40 top-24 h-80 w-80 rounded-full bg-[#1AA05A]/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 pb-24 pt-20 sm:pb-28 sm:pt-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#1AA05A]/30 bg-[#1AA05A]/5 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#59d691]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#59d691]" />
              {t.hero.badge}
            </span>
            <h1 className="mt-7 max-w-3xl text-5xl font-extrabold leading-[0.98] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
              {t.hero.title}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-gray-400 sm:text-lg">
              {t.hero.sub}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="#planos"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#1AA05A] px-6 text-sm font-semibold text-white shadow-lg shadow-[#1AA05A]/15 transition-colors hover:bg-[#158a4d]"
              >
                {t.hero.ctaInternet}
                <ArrowIcon />
              </Link>
              <Link
                href="/infraestrutura"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/15 px-6 text-sm font-semibold text-gray-300 transition-colors hover:border-white/30 hover:bg-white/5 hover:text-white"
              >
                {t.hero.ctaInfra}
                <ArrowIcon />
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-gray-400">
              {t.home.proofs.map((proof) => (
                <span key={proof} className="inline-flex items-center gap-2 text-xs font-medium sm:text-sm">
                  <span className="text-[#59d691]">
                    <CheckIcon />
                  </span>
                  {proof}
                </span>
              ))}
            </div>
          </div>

          <NetworkVisual
            kicker={t.home.networkKicker}
            status={t.home.networkStatus}
            caption={t.home.networkCaption}
            items={t.home.networkItems}
          />
        </div>
      </section>

      <section aria-label={t.home.statsLabel} className="relative z-10 -mt-8 px-6">
        <div className="mx-auto grid max-w-6xl grid-cols-2 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl shadow-gray-950/5 lg:grid-cols-4">
          {t.home.stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`px-5 py-5 sm:px-7 sm:py-6 ${index % 2 === 0 ? "border-r border-gray-100" : ""} ${index < 2 ? "border-b border-gray-100 lg:border-b-0" : ""} ${index === 1 ? "lg:border-r" : ""}`}
            >
              <p className="text-xl font-extrabold tracking-tight text-gray-950 sm:text-2xl">{stat.value}</p>
              <p className="mt-1 text-xs leading-snug text-gray-500 sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="planos" className="scroll-mt-24 bg-white px-6 py-24 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1AA05A]">{t.home.plansEyebrow}</p>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-[-0.03em] text-gray-950 sm:text-4xl">
              {t.home.plansTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-gray-500 sm:text-lg">{t.home.plansSub}</p>
          </div>

          <div className="mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
            {t.internet.planList.map((plan) => (
              <article
                key={plan.name}
                className={`relative flex min-h-full flex-col overflow-hidden rounded-3xl border p-7 sm:p-8 ${
                  plan.featured
                    ? "border-gray-950 bg-gray-950 text-white shadow-2xl shadow-gray-950/15"
                    : "border-gray-200 bg-white text-gray-950 shadow-lg shadow-gray-950/[0.04]"
                }`}
              >
                {plan.featured ? <div className="absolute inset-x-0 top-0 h-1 bg-[#1AA05A]" /> : null}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className={`text-xs font-bold uppercase tracking-[0.18em] ${plan.featured ? "text-[#59d691]" : "text-[#1AA05A]"}`}>
                      {plan.tag}
                    </p>
                    <h3 className="mt-3 text-lg font-bold">{plan.name}</h3>
                  </div>
                  <div className={`rounded-full px-3 py-1 text-xs font-semibold ${plan.featured ? "bg-white/10 text-gray-300" : "bg-gray-100 text-gray-500"}`}>
                    FTTH
                  </div>
                </div>

                <div className="mt-8 border-b border-current/10 pb-7">
                  <p className="text-4xl font-extrabold tracking-[-0.04em] sm:text-5xl">{plan.speed}</p>
                  <p className={`mt-2 text-lg font-bold ${plan.featured ? "text-[#59d691]" : "text-[#1AA05A]"}`}>
                    {plan.price}
                  </p>
                </div>

                <ul className="my-7 flex flex-1 flex-col gap-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className={`flex items-center gap-3 text-sm ${plan.featured ? "text-gray-300" : "text-gray-600"}`}>
                      <span className={plan.featured ? "text-[#59d691]" : "text-[#1AA05A]"}>
                        <CheckIcon />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contato"
                  className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition-colors ${
                    plan.featured
                      ? "bg-[#1AA05A] text-white hover:bg-[#158a4d]"
                      : "border border-gray-200 bg-gray-50 text-gray-900 hover:border-gray-300 hover:bg-gray-100"
                  }`}
                >
                  {t.home.planCta}
                  <ArrowIcon />
                </Link>
              </article>
            ))}
          </div>
          <p className="mt-5 max-w-3xl text-xs leading-relaxed text-gray-500">{t.home.planNote}</p>
        </div>
      </section>

      <section className="bg-gray-50 px-6 py-24 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-2">
          <article className="relative min-h-[390px] overflow-hidden rounded-3xl border border-[#1AA05A]/15 bg-[#edf9f2] p-8 sm:p-10">
            <div className="network-grid-light absolute inset-0 opacity-70" />
            <div className="absolute -bottom-20 -right-12 h-64 w-64 rounded-full border border-[#1AA05A]/15" />
            <div className="absolute -bottom-10 right-2 h-44 w-44 rounded-full border border-[#1AA05A]/20" />
            <div className="relative flex h-full flex-col items-start">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1AA05A]">{t.home.coverageEyebrow}</p>
              <h2 className="mt-5 max-w-sm text-3xl font-extrabold tracking-[-0.035em] text-gray-950 sm:text-4xl">
                {t.home.coverageTitle}
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-gray-600 sm:text-base">{t.home.coverageSub}</p>
              <Link
                href="/contato"
                className="mt-auto inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#1AA05A] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#158a4d]"
              >
                {t.home.coverageCta}
                <ArrowIcon />
              </Link>
            </div>
          </article>

          <article className="relative min-h-[390px] overflow-hidden rounded-3xl bg-gray-950 p-8 text-white sm:p-10">
            <div className="network-grid absolute inset-0 opacity-40" />
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#1AA05A]/10 blur-3xl" />
            <div className="relative flex h-full flex-col items-start">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#59d691]">{t.home.infraEyebrow}</p>
              <h2 className="mt-5 max-w-md text-3xl font-extrabold tracking-[-0.035em] sm:text-4xl">{t.home.infraTitle}</h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-gray-400 sm:text-base">{t.home.infraSub}</p>
              <div className="mt-7 flex flex-wrap gap-2">
                {t.infra.serviceList.slice(0, 4).map((service) => (
                  <span key={service.title} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-gray-300">
                    {service.title}
                  </span>
                ))}
              </div>
              <Link
                href="/infraestrutura"
                className="mt-auto inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/15 px-5 text-sm font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/5"
              >
                {t.home.infraCta}
                <ArrowIcon />
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section className="bg-white px-6 py-24 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1AA05A]">{t.home.trustEyebrow}</p>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-[-0.035em] text-gray-950 sm:text-4xl">
                {t.home.trustTitle}
              </h2>
            </div>
            <div className="grid gap-x-8 sm:grid-cols-2">
              {t.why.items.map((item, index) => (
                <article key={item.title} className="border-t border-gray-200 py-6">
                  <div className="flex items-start gap-4">
                    <span className="text-xs font-bold text-[#1AA05A]">{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="font-bold text-gray-950">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-gray-500">{item.desc}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-gray-950 px-6 py-20 text-white sm:py-24">
        <div className="network-grid absolute inset-0 opacity-35" />
        <div className="absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-[#1AA05A]/10 blur-3xl" />
        <div className="relative mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#59d691]">{t.home.finalEyebrow}</p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.035em] sm:text-5xl">{t.cta.title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-gray-400 sm:text-base">{t.cta.sub}</p>
          <Link
            href="/contato"
            className="mt-9 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#1AA05A] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#158a4d]"
          >
            {t.cta.btn}
            <ArrowIcon />
          </Link>
        </div>
      </section>
    </div>
  );
}
