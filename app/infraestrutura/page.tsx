"use client";
import Link from "next/link";
import { useLang } from "@/lib/i18n";

const icons = [
  <svg key={0} width="20" height="20" viewBox="0 0 20 20" fill="none"><rect x="2" y="13" width="4" height="5" rx="1" stroke="#1AA05A" strokeWidth="1.5"/><rect x="8" y="9" width="4" height="9" rx="1" stroke="#1AA05A" strokeWidth="1.5"/><rect x="14" y="5" width="4" height="13" rx="1" stroke="#1AA05A" strokeWidth="1.5"/></svg>,
  <svg key={1} width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M3 10h14M10 3v14" stroke="#1AA05A" strokeWidth="1.5" strokeLinecap="round"/><circle cx="10" cy="10" r="7" stroke="#1AA05A" strokeWidth="1.5"/></svg>,
  <svg key={2} width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M4 10c0-3.314 2.686-6 6-6s6 2.686 6 6" stroke="#1AA05A" strokeWidth="1.5" strokeLinecap="round"/><path d="M7 10c0-1.657 1.343-3 3-3s3 1.343 3 3" stroke="#1AA05A" strokeWidth="1.5" strokeLinecap="round"/><circle cx="10" cy="10" r="1.5" fill="#1AA05A"/></svg>,
  <svg key={3} width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M3 10h3l2-6 3 12 2-6h4" stroke="#1AA05A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  <svg key={4} width="20" height="20" viewBox="0 0 20 20" fill="none"><rect x="3" y="6" width="14" height="9" rx="1.5" stroke="#1AA05A" strokeWidth="1.5"/><path d="M7 6V5a3 3 0 016 0v1" stroke="#1AA05A" strokeWidth="1.5"/></svg>,
  <svg key={5} width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 3v4M10 13v4M3 10h4M13 10h4" stroke="#1AA05A" strokeWidth="1.5" strokeLinecap="round"/><circle cx="10" cy="10" r="3" stroke="#1AA05A" strokeWidth="1.5"/></svg>,
];

export default function Infraestrutura() {
  const { t } = useLang();
  const p = t.infra;

  return (
    <div>
      {/* Hero */}
      <section className="bg-gray-950 text-white py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="w-10 h-1 rounded-full bg-[#1AA05A] mb-6" />
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.05] mb-4">{p.hero}</h1>
          <p className="text-gray-400 text-lg max-w-xl">{p.sub}</p>
        </div>
      </section>

      {/* Services grid */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <h2 className="text-2xl font-bold text-gray-900 mb-10 tracking-tight">{p.services}</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {p.serviceList.map((s, i) => (
            <div key={i} className="bg-white border border-gray-200 hover:border-gray-300 rounded-xl p-6 transition-colors">
              <div className="w-9 h-9 bg-[#1AA05A]/10 rounded-lg flex items-center justify-center mb-4">
                {icons[i]}
              </div>
              <h3 className="font-bold text-gray-900 mb-2 text-base">{s.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Who we work with */}
      <section className="bg-gray-950 text-white">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <h2 className="text-2xl font-bold mb-8 tracking-tight">{p.clients}</h2>
          <div className="flex flex-wrap gap-3">
            {p.clientList.map((c, i) => (
              <span key={i} className="border border-gray-700 text-gray-300 rounded-full px-4 py-2 text-sm">
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 py-24 text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-4 tracking-tight">{p.ctaTitle}</h2>
        <Link
          href="/contato"
          className="inline-flex items-center gap-2 bg-[#1AA05A] hover:bg-[#158a4d] text-white font-semibold px-8 py-4 rounded-xl transition-colors"
        >
          {p.ctaBtn}
        </Link>
      </section>
    </div>
  );
}
