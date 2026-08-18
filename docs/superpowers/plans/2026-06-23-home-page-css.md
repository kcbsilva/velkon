# Home Page + CSS Fix Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fix Tailwind v4 CSS import so styles render, then replace the coming-soon home page with a full landing page.

**Architecture:** Two independent file changes. globals.css gets a one-line fix. app/page.tsx is fully replaced with a 4-section landing page (Hero → Pillars → Why → CTA) using existing `t.*` translation keys from `useLang()`.

**Tech Stack:** Next.js 16.2.9, React 19, Tailwind CSS v4, TypeScript

## Global Constraints

- No new dependencies
- Only color: `#1AA05A` green + Tailwind gray palette
- All user-facing text via `t.*` from `useLang()` — bilingual by default
- Component must be `"use client"` (uses `useLang()` hook)

---

### Task 1: Fix Tailwind v4 CSS Import

**Files:**
- Modify: `app/globals.css`

**Interfaces:**
- Produces: working Tailwind utility classes across all pages

- [ ] **Step 1: Replace deprecated v3 directives with v4 import**

Replace the top of `app/globals.css`:

```css
@import "tailwindcss";

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  -webkit-font-smoothing: antialiased;
}
```

- [ ] **Step 2: Verify**

Run `npm run dev`, open `http://localhost:3000/internet`. Tailwind utility classes (dark backgrounds, spacing, typography) should now render. Previously unstyled = broken; now styled = fixed.

- [ ] **Step 3: Commit**

```bash
git add app/globals.css
git commit -m "fix: update Tailwind v4 CSS import syntax"
```

---

### Task 2: Replace Home Page with Landing Page

**Files:**
- Modify: `app/page.tsx`

**Interfaces:**
- Consumes: `useLang()` from `@/lib/i18n` — provides `t.hero`, `t.pillars`, `t.why`, `t.cta`
- Consumes: Task 1 (Tailwind must work for this to render correctly)

- [ ] **Step 1: Replace app/page.tsx entirely**

```tsx
"use client";
import Link from "next/link";
import { useLang } from "@/lib/i18n";

export default function Home() {
  const { t } = useLang();

  return (
    <div>
      {/* Hero */}
      <section className="bg-gray-950 text-white py-32 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#1AA05A]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="max-w-6xl mx-auto relative">
          <span className="inline-block text-xs font-semibold tracking-widest text-[#1AA05A] uppercase border border-[#1AA05A]/30 rounded-full px-3 py-1 mb-8">
            {t.hero.badge}
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 max-w-3xl">
            {t.hero.title}
          </h1>
          <p className="text-gray-400 text-lg max-w-xl mb-10 leading-relaxed">
            {t.hero.sub}
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/internet"
              className="bg-[#1AA05A] hover:bg-[#158a4d] text-white font-semibold px-6 py-3.5 rounded-xl transition-colors text-sm"
            >
              {t.hero.ctaInternet}
            </Link>
            <Link
              href="/infraestrutura"
              className="border border-gray-700 hover:border-gray-500 text-gray-300 hover:text-white font-semibold px-6 py-3.5 rounded-xl transition-colors text-sm"
            >
              {t.hero.ctaInfra}
            </Link>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <h2 className="text-2xl font-bold text-gray-900 mb-10 tracking-tight">
          {t.pillars.title}
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="border border-gray-200 rounded-2xl p-8">
            <div className="w-10 h-10 bg-[#1AA05A]/10 rounded-xl flex items-center justify-center mb-5">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M4 10c0-3.314 2.686-6 6-6s6 2.686 6 6" stroke="#1AA05A" strokeWidth="1.5" strokeLinecap="round"/>
                <path d="M7 10c0-1.657 1.343-3 3-3s3 1.343 3 3" stroke="#1AA05A" strokeWidth="1.5" strokeLinecap="round"/>
                <circle cx="10" cy="10" r="1.5" fill="#1AA05A"/>
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">{t.pillars.internet.title}</h3>
            <p className="text-gray-500 leading-relaxed">{t.pillars.internet.desc}</p>
            <Link
              href="/internet"
              className="inline-flex items-center gap-1 text-[#1AA05A] text-sm font-semibold mt-5 hover:gap-2 transition-all"
            >
              {t.hero.ctaInternet} →
            </Link>
          </div>
          <div className="border border-gray-200 rounded-2xl p-8">
            <div className="w-10 h-10 bg-[#1AA05A]/10 rounded-xl flex items-center justify-center mb-5">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <rect x="2" y="13" width="4" height="5" rx="1" stroke="#1AA05A" strokeWidth="1.5"/>
                <rect x="8" y="9" width="4" height="9" rx="1" stroke="#1AA05A" strokeWidth="1.5"/>
                <rect x="14" y="5" width="4" height="13" rx="1" stroke="#1AA05A" strokeWidth="1.5"/>
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">{t.pillars.infra.title}</h3>
            <p className="text-gray-500 leading-relaxed">{t.pillars.infra.desc}</p>
            <Link
              href="/infraestrutura"
              className="inline-flex items-center gap-1 text-[#1AA05A] text-sm font-semibold mt-5 hover:gap-2 transition-all"
            >
              {t.hero.ctaInfra} →
            </Link>
          </div>
        </div>
      </section>

      {/* Why Velkon */}
      <section className="bg-gray-50 border-y border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <h2 className="text-2xl font-bold text-gray-900 mb-10 tracking-tight">
            {t.why.title}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.why.items.map((item, i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-xl p-6">
                <h3 className="font-bold text-gray-900 mb-2 text-sm">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-950 text-white">
        <div className="max-w-6xl mx-auto px-6 py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">
            {t.cta.title}
          </h2>
          <p className="text-gray-400 max-w-lg mx-auto mb-10 leading-relaxed">
            {t.cta.sub}
          </p>
          <Link
            href="/contato"
            className="inline-flex items-center gap-2 bg-[#1AA05A] hover:bg-[#158a4d] text-white font-semibold px-8 py-4 rounded-xl transition-colors"
          >
            {t.cta.btn}
          </Link>
        </div>
      </section>
    </div>
  );
}
```

- [ ] **Step 2: Verify**

Run `npm run dev`, open `http://localhost:3000`. Expect: dark hero with badge + title + two CTAs, white pillars grid, gray Why section with 4 cards, dark CTA at bottom. Toggle language button in navbar should switch all text.

- [ ] **Step 3: Commit**

```bash
git add app/page.tsx
git commit -m "feat: replace coming-soon home with full landing page"
```
