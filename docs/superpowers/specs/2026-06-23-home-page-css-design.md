# Velkon — Home Page + CSS Fix

## Scope
Two files. Fix Tailwind v4 CSS import. Replace coming-soon home page with full landing page.

## 1. globals.css Fix
Replace deprecated v3 directives with v4 import:
```css
/* before */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* after */
@import "tailwindcss";
```
Keep existing rules (`box-sizing`, `scroll-behavior`, `antialiased`) unchanged.

## 2. Home Page (`app/page.tsx`)
Four sections using existing `t.*` translation keys. Matches visual language of Internet/Infra/Contact pages.

### Section 1 — Hero (dark)
- Background: `gray-950`, green top bar accent
- Badge pill: `t.hero.badge`
- H1: `t.hero.title` — extrabold, large (5xl/6xl)
- Subtitle: `t.hero.sub` — gray-400, max-w-xl
- Two CTAs: `t.hero.ctaInternet` → `/internet`, `t.hero.ctaInfra` → `/infraestrutura`
  - Primary (green filled) + secondary (ghost border)

### Section 2 — Pillars (white)
- `t.pillars.title` as section heading
- Two cards side by side: Internet + Infra
- Each card: icon, title, desc
- Border cards, white bg, matches service cards on Infra page

### Section 3 — Why Velkon (gray-50)
- `t.why.title` as section heading
- 2×2 grid of 4 cards from `t.why.items[]`
- Each: bold title, desc in gray-500

### Section 4 — CTA (dark)
- `t.cta.title`, `t.cta.sub`, single green button → `/contato`
- Mirrors CTA pattern on Infra page

## Constraints
- No new design tokens — only `#1AA05A` green + existing Tailwind gray palette
- No new dependencies
- `"use client"` required (uses `useLang()`)
- All text from `t.*` — bilingual by default
