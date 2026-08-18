"use client";
import { useActionState } from "react";
import { sendContact, type ContactState } from "@/app/actions/contact";
import { useLang } from "@/lib/i18n";

const initial: ContactState = { status: "idle" };

export default function Contato() {
  const { t } = useLang();
  const p = t.contact;
  const f = p.form;
  const [state, action, pending] = useActionState(sendContact, initial);

  return (
    <div>
      <section className="bg-gray-950 text-white py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="w-10 h-1 rounded-full bg-[#1AA05A] mb-6" />
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-4">{p.hero}</h1>
          <p className="text-gray-400 text-lg max-w-xl">{p.sub}</p>
        </div>
      </section>

      <section className="max-w-2xl mx-auto px-6 py-24">
        {state.status === "ok" ? (
          <div className="bg-[#1AA05A]/10 border border-[#1AA05A]/30 rounded-2xl p-10 text-center">
            <div className="w-12 h-12 bg-[#1AA05A] rounded-full flex items-center justify-center mx-auto mb-4">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <path d="M4 11l5 5 9-9" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <p className="text-gray-900 font-semibold text-lg">{f.sent}</p>
          </div>
        ) : (
          <form action={action} className="relative flex flex-col gap-5">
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
                className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1AA05A] transition-colors"
                placeholder="Kevin Silva"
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
                  className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1AA05A] transition-colors"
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
                  className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1AA05A] transition-colors"
                  placeholder="+55 96 99999-9999"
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
                className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1AA05A] transition-colors bg-white"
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
                className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#1AA05A] transition-colors resize-none"
                placeholder={f.messagePh}
              />
            </div>

            {state.status === "error" && (
              <p className="text-sm text-red-600" role="alert">
                {f.error}
              </p>
            )}

            <button
              type="submit"
              disabled={pending}
              className="bg-[#1AA05A] hover:bg-[#158a4d] disabled:opacity-60 text-white font-semibold py-4 rounded-xl transition-colors text-sm mt-2"
            >
              {pending ? f.sending : f.btn}
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
