"use client";

import ContactActions from "@/components/ContactActions";
import type { PlanAudience } from "@/components/PlanAudienceToggle";

export type PlanData = {
  name: string;
  speed: string;
  upload: string;
  price: string;
  tag: string;
  featured: boolean;
  features: string[];
};

type PlanCardProps = {
  plan: PlanData;
  audience: PlanAudience;
  downloadLabel: string;
  uploadLabel: string;
  primaryLabel: string;
  whatsappLabel: string;
  whatsappMessage: string;
};

function CheckIcon({ featured }: { featured: boolean }) {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" className="shrink-0">
      <circle cx="9" cy="9" r="8" fill="currentColor" fillOpacity={featured ? 0.18 : 0.1} />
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

export default function PlanCard({
  plan,
  audience,
  downloadLabel,
  uploadLabel,
  primaryLabel,
  whatsappLabel,
  whatsappMessage,
}: PlanCardProps) {
  return (
    <article
      className={`relative flex min-h-full flex-col overflow-hidden rounded-3xl border p-7 sm:p-8 ${
        plan.featured
          ? "border-gray-950 bg-gray-950 text-white shadow-2xl shadow-gray-950/15"
          : "border-gray-200 bg-white text-gray-950 shadow-lg shadow-gray-950/[0.04]"
      }`}
    >
      {plan.featured ? <div className="absolute inset-x-0 top-0 h-1 bg-[var(--velkon-green)]" /> : null}

      <div className="flex items-start justify-between gap-4">
        <div>
          <p
            className={`text-xs font-bold uppercase tracking-[0.18em] ${
              plan.featured ? "text-[var(--velkon-green-bright)]" : "text-[var(--velkon-green)]"
            }`}
          >
            {plan.tag}
          </p>
          <h3 className="mt-3 font-display text-lg font-bold tracking-tight">
            {plan.name}
          </h3>
        </div>
        <div
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            plan.featured ? "bg-white/10 text-gray-300" : "bg-gray-100 text-gray-500"
          }`}
        >
          FTTH
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 border-b border-current/10 pb-7">
        <div>
          <p className={`text-[0.65rem] font-semibold uppercase tracking-[0.16em] ${plan.featured ? "text-gray-500" : "text-gray-400"}`}>
            {downloadLabel}
          </p>
          <p className="mt-1 font-display text-3xl font-extrabold tracking-[-0.04em] sm:text-4xl">
            {plan.speed}
          </p>
        </div>
        <div>
          <p className={`text-[0.65rem] font-semibold uppercase tracking-[0.16em] ${plan.featured ? "text-gray-500" : "text-gray-400"}`}>
            {uploadLabel}
          </p>
          <p className="mt-1 font-display text-3xl font-extrabold tracking-[-0.04em] sm:text-4xl">
            {plan.upload}
          </p>
        </div>
        <p
          className={`col-span-2 text-lg font-bold ${
            plan.featured ? "text-[var(--velkon-green-bright)]" : "text-[var(--velkon-green)]"
          }`}
        >
          {plan.price}
        </p>
      </div>

      <ul className="my-7 flex flex-1 flex-col gap-3">
        {plan.features.map((feature, index) => (
          <li
            key={`${plan.name}-${index}-${feature}`}
            className={`flex items-center gap-3 text-sm ${plan.featured ? "text-gray-300" : "text-gray-600"}`}
          >
            <span className={plan.featured ? "text-[var(--velkon-green-bright)]" : "text-[var(--velkon-green)]"}>
              <CheckIcon featured={plan.featured} />
            </span>
            {feature}
          </li>
        ))}
      </ul>

      <ContactActions
        planName={plan.name}
        audience={audience}
        primaryLabel={primaryLabel}
        whatsappLabel={whatsappLabel}
        whatsappMessage={whatsappMessage}
        featured={plan.featured}
      />
    </article>
  );
}
