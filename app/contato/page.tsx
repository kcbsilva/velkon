"use client";
import { FormEvent, useState } from "react";
import { useLang } from "@/lib/i18n";

const TO = "info@velkon.net";
const fieldClass =
  "border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1AA05A]/40 focus:border-[#1AA05A] transition-colors";

type Status = "idle" | "ok" | "error" | "activate";

export default function Contato() {
  const { t } = useLang();
  const p = t.contact;
  const f = p.form;
  const [status, setStatus] = useState<Status>("idle");
  const [pending, setPending] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (String(fd.get("company") || "").trim()) {
      setStatus("ok");
      return;
    }

    const name = String(fd.get("name") || "").trim().slice(0, 120);
    const email = String(fd.get("email") || "").trim().slice(0, 200);
    const phone = String(fd.get("phone") || "").trim().slice(0, 40);
    const type = String(fd.get("type") || "").trim().slice(0, 80);
    const message = String(fd.get("message") || "").trim().slice(0, 4000);

    setPending(true);
    setStatus("idle");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${TO}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          type,
          message,
          _subject: `Contato Velkon: ${type} — ${name}`,
          _template: "table",
          _captcha: false,
        }),
      });
      const data = (await res.json().catch(() => null)) as { success?: string | boolean; message?: string } | null;
      const ok = data?.success === true || data?.success === "true";
      const msg = String(data?.message || "");
      if (ok) setStatus("ok");
      else if (/activat/i.test(msg)) setStatus("activate");
      else setStatus("error");
    } catch {
      setStatus("error");
    } finally {
      setPending(false);
    }
  }

  return (
    <div>
      <section className="bg-gray-950 text-white py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="w-10 h-1 rounded-full bg-[#1AA05A] mb-6" />
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.05] mb-4">{p.hero}</h1>
          <p className="text-gray-400 text-lg max-w-xl">{p.sub}</p>
        </div>
      </section>

      <section className="max-w-2xl mx-auto px-6 py-24">
        {status === "ok" ? (
          <div className="bg-[#1AA05A]/10 border border-[#1AA05A]/30 rounded-2xl p-10 text-center">
            <div className="w-12 h-12 bg-[#1AA05A] rounded-full flex items-center justify-center mx-auto mb-4">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <path d="M4 11l5 5 9-9" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <p className="text-gray-900 font-semibold text-lg">{f.sent}</p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="relative flex flex-col gap-5">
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
                placeholder="Maria Oliveira"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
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
                  placeholder="contato@empresa.com"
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
                className={`${fieldClass} resize-none`}
                placeholder={f.messagePh}
              />
            </div>

            {status === "error" && (
              <p className="text-sm text-red-600" role="alert">
                {f.error}
              </p>
            )}
            {status === "activate" && (
              <p className="text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3" role="status">
                {f.activate}
              </p>
            )}

            <button
              type="submit"
              disabled={pending}
              className="bg-[#1AA05A] hover:bg-[#158a4d] disabled:opacity-60 text-white font-semibold py-4 min-h-11 rounded-xl transition-colors text-sm mt-2"
            >
              {pending ? f.sending : f.btn}
            </button>
            <p className="text-xs text-gray-500 leading-relaxed">{f.privacy}</p>
          </form>
        )}
      </section>
    </div>
  );
}
