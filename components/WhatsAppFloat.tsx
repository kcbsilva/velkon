"use client";

import WhatsAppIcon from "@/components/WhatsAppIcon";
import { useLang } from "@/lib/i18n";
import { hasWhatsApp, whatsappHref } from "@/lib/site";

export default function WhatsAppFloat() {
  const { t } = useLang();
  if (!hasWhatsApp()) return null;

  const href = whatsappHref(t.contact.whatsappDefault);
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.contact.whatsappFloat}
      className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#25D366] text-white transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] md:bottom-7 md:right-7"
    >
      <WhatsAppIcon size={28} />
    </a>
  );
}
