"use client";

import Link from "next/link";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { contactPlanHref, hasWhatsApp, whatsappHref } from "@/lib/site";

type ContactActionsProps = {
  planName?: string;
  audience?: "home" | "business";
  primaryLabel: string;
  whatsappLabel: string;
  whatsappMessage: string;
  featured?: boolean;
  className?: string;
};

export default function ContactActions({
  planName,
  audience = "home",
  primaryLabel,
  whatsappLabel,
  whatsappMessage,
  featured = false,
  className = "",
}: ContactActionsProps) {
  const contactHref = planName ? contactPlanHref(planName, audience) : "/contato";
  const wa = whatsappHref(whatsappMessage);

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {wa && hasWhatsApp() ? (
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition-colors ${
            featured
              ? "bg-[#25D366] text-white hover:bg-[#1ebe57]"
              : "bg-[#25D366] text-white hover:bg-[#1ebe57]"
          }`}
        >
          <WhatsAppIcon />
          {whatsappLabel}
        </a>
      ) : null}
      <Link
        href={contactHref}
        className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition-colors ${
          featured
            ? wa
              ? "border border-white/15 bg-white/5 text-white hover:bg-white/10"
              : "bg-[var(--velkon-green)] text-white hover:bg-[var(--velkon-green-dark)]"
            : wa
              ? "border border-gray-200 bg-gray-50 text-gray-900 hover:border-gray-300 hover:bg-gray-100"
              : "bg-[var(--velkon-green)] text-white hover:bg-[var(--velkon-green-dark)]"
        }`}
      >
        {primaryLabel}
      </Link>
    </div>
  );
}
