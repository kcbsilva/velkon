"use client";
import Link from "next/link";
import { useLang } from "@/lib/i18n";

export default function Internet() {
  const { t } = useLang();
  const p = t.internet;

  return (
    <div>
      <section className="bg-gray-950 text-white py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="w-10 h-1 rounded-full bg-[#1AA05A] mb-6" />
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.05] mb-4">{p.hero}</h1>
          <p className="text-gray-400 text-lg max-w-xl">{p.sub}</p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-24">
        <h2 className="text-2xl font-bold text-gray-900 tracking-tight mb-10">{p.plans}</h2>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl">
          {p.planList.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl border p-8 flex flex-col ${
                plan.featured
                  ? "bg-gray-950 border-[#1AA05A]/40 text-white"
                  : "bg-white border-gray-200 text-gray-900"
              }`}
            >
              {plan.featured ? (
                <span className="inline-block text-xs font-semibold tracking-widest text-[#1AA05A] uppercase border border-[#1AA05A]/30 rounded-full px-3 py-1 mb-4 self-start">
                  ★ {plan.tag}
                </span>
              ) : (
                <span className="inline-block text-xs font-semibold tracking-widest uppercase rounded-full px-3 py-1 mb-4 self-start bg-gray-100 text-gray-500">
                  {plan.tag}
                </span>
              )}
              <div className="text-4xl font-extrabold mb-1 tracking-tight">{plan.speed}</div>
              <div className={`text-2xl font-bold mb-1 ${plan.featured ? "text-[#1AA05A]" : "text-gray-900"}`}>
                {plan.price}
              </div>
              <div className="text-sm mb-6 text-gray-400">{plan.name}</div>
              <ul className="flex flex-col gap-2.5 mb-8 flex-1">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-2.5 text-sm">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
                      <circle cx="8" cy="8" r="7" fill={plan.featured ? "#1AA05A22" : "#1AA05A11"} />
                      <path d="M5 8l2 2 4-4" stroke="#1AA05A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className={plan.featured ? "text-gray-300" : "text-gray-600"}>{feat}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/contato"
                className={`text-center py-3 rounded-xl font-semibold text-sm transition-colors ${
                  plan.featured
                    ? "bg-[#1AA05A] hover:bg-[#158a4d] text-white"
                    : "border border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-900"
                }`}
              >
                {t.cta.btn}
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gray-50 border-y border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-20 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">{p.coverage}</h2>
          <p className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-4">
            {p.coverageCity}
          </p>
          <p className="text-gray-500 max-w-lg mx-auto mb-8">{p.coverageSub}</p>
          <Link
            href="/contato"
            className="inline-flex items-center gap-2 bg-[#1AA05A] hover:bg-[#158a4d] text-white font-semibold px-6 py-3.5 rounded-xl transition-colors text-sm"
          >
            {p.ctaBtn}
          </Link>
        </div>
      </section>
    </div>
  );
}
