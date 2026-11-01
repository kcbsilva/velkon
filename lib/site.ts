/** Public contact channels. Set WhatsApp/phone in `.env.local` before launch. */
export const site = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "info@velkon.net",
  phoneDisplay: process.env.NEXT_PUBLIC_PHONE_DISPLAY?.trim() || "",
  /** Digits only with country code, e.g. 5596987654321 */
  whatsappE164: (process.env.NEXT_PUBLIC_WHATSAPP_E164 || "").replace(/\D/g, ""),
  hoursPt: "Seg–Sáb · 8h–18h",
  hoursEn: "Mon–Sat · 8am–6pm",
  city: "Oiapoque, Amapá",
} as const;

export function hasWhatsApp(): boolean {
  return site.whatsappE164.length >= 12;
}

export function hasPhone(): boolean {
  return site.phoneDisplay.length > 0;
}

export function phoneHref(): string | null {
  if (!hasPhone()) return null;
  const digits = site.phoneDisplay.replace(/\D/g, "");
  if (!digits) return null;
  return `tel:+${digits.startsWith("55") ? digits : `55${digits}`}`;
}

export function whatsappHref(message: string): string | null {
  if (!hasWhatsApp()) return null;
  return `https://wa.me/${site.whatsappE164}?text=${encodeURIComponent(message)}`;
}

export function contactPlanHref(planName: string, audience: "home" | "business"): string {
  const params = new URLSearchParams({
    plano: planName,
    publico: audience === "home" ? "casa" : "empresa",
  });
  return `/contato?${params.toString()}`;
}
