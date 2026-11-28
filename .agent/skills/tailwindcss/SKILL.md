---
name: tailwindcss
description: Use whenever building or changing UI in the Zone Tourism app. Tailwind-first styling with brand tokens, no extra dependencies. Covers tokens, components, responsive, animation, and ready brand patterns.
---

# Tailwind CSS Skill — Zone Tourism

Pehle `../../rules/dependencies.md`, `../../rules/tailwind.md` aur `../../brand/BRAND.md` parho. Ye skill batati hai **kaise** banana hai.

## 1. Workflow
1. `package.json` mein Tailwind version check karo (v4 expected) aur `src/app/globals.css` ka `@theme` dekho.
2. Existing component / `src/components/ui/` pehle dekho — reuse ya extend karo.
3. Mobile layout pehle likho, phir `sm:`/`md:`/`lg:`.
4. Brand token use karo; token nahi hai to pehle `@theme` mein add karo (naam BRAND.md ke mutabiq).
5. Naya package nahi. Zaroorat lage to user se poochho.
6. Finish se pehle: 375px, 768px, 1280px par check; text contrast; hover/focus states.

## 2. Tokens (`globals.css`, Tailwind v4)
Recommended `@theme` additions (value `../../brand/tokens.css` se):

```css
@theme {
  --color-primary: #01ACED;
  --color-primary-hover: #0092C9;
  --color-navy: #0F354A;
  --color-ink: #111827;
  --color-obsidian: #050505;
  --color-ice: #F1F7FD;
  --color-sky-canvas: #5EB0D8;
  --color-whatsapp: #25D366;
  --color-whatsapp-hover: #20BA59;
  --font-sans: var(--font-instrument-sans), "Instrument Sans", system-ui, sans-serif;
}
```
Isse `bg-primary`, `text-navy`, `bg-ice`, `bg-obsidian`, `bg-whatsapp` classes ban jati hain.

## 3. Layout recipes
```html
<!-- Section wrapper -->
<section class="bg-white py-16 sm:py-20 lg:py-24">
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">…</div>
</section>

<!-- Two-tone heading (brand pattern) -->
<h2 class="text-3xl sm:text-[42px] lg:text-5xl font-semibold tracking-tight leading-[1.14] text-ink">
  Your <span class="text-primary">Gateway to Authentic</span> Global Adventures
</h2>

<!-- Eyebrow pill -->
<span class="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-primary">…</span>
```

## 4. Component recipes (no extra libs)
```tsx
// src/components/ui/button.tsx — variants as plain object
const variants = {
  primary: "bg-black text-white hover:bg-primary",
  brand: "bg-primary text-white hover:bg-primary-hover shadow-lg shadow-primary/25",
  whatsapp: "bg-whatsapp text-white hover:bg-whatsapp-hover",
  outline: "bg-white border border-slate-200 text-slate-800 hover:bg-slate-50",
  secondary: "bg-slate-100 text-slate-900 hover:bg-slate-200",
  ghost: "bg-transparent text-slate-700 hover:bg-slate-100",
} as const;

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium " +
  "transition duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 " +
  "focus-visible:outline-primary disabled:opacity-50 disabled:pointer-events-none";
```

```html
<!-- Frosted glass pill (header capsule) -->
<div class="flex h-11 items-center rounded-full border border-white/60 bg-white/85 px-3 shadow-xs backdrop-blur-md">…</div>

<!-- Feature card / Soft card -->
<div class="rounded-3xl border border-slate-200/70 bg-white p-6 sm:p-8 shadow-none transition duration-300 hover:-translate-y-0.5 hover:shadow-lg">…</div>

<!-- Stat card -->
<div class="rounded-3xl border border-slate-200/70 bg-white p-6 sm:p-8">
  <span class="text-xs font-medium tracking-wide text-slate-500">Metric label</span>
  <p class="mt-2 text-3xl sm:text-4xl font-medium tracking-tight text-[#0F354A]">Value</p>
</div>

<!-- Section header (muted eyebrow + large left-aligned heading with brand accent) -->
<div class="max-w-2xl">
  <span class="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-slate-500">Eyebrow</span>
  <h2 class="mt-3 text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight leading-[1.1] text-[#111827]">
    Main heading <span class="text-[#01ACED]">key phrase</span>
  </h2>
</div>

<!-- Primary black pill CTA with arrow circle — use on card CTAs & editorial links -->
<a class="group inline-flex items-center gap-3 rounded-full bg-black py-2 pl-5 pr-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#01ACED]">
  <span>Action label</span>
  <span class="grid size-8 place-items-center rounded-full bg-white text-black">
    <ArrowUpRight class="size-4 transition-transform duration-200 group-hover:rotate-12" />
  </span>
</a>

<!-- Compact form submit / utility pill (NO arrow circle — Search, Subscribe, Track status, Send) -->
<button type="submit" class="inline-flex items-center justify-center gap-2 rounded-full bg-black px-5 py-2.5 text-xs sm:text-sm font-medium text-white transition-colors duration-200 hover:bg-[#01ACED]">
  <span>Submit</span>
</button>

<!-- Secondary white pill CTA with dark arrow circle -->
<a class="group inline-flex items-center gap-3 rounded-full border border-slate-200/80 bg-white py-2 pl-5 pr-2 text-sm font-medium text-slate-900 transition-colors duration-200 hover:bg-slate-50">
  <span>Secondary label</span>
  <span class="grid size-8 place-items-center rounded-full bg-black text-white transition-colors duration-200 group-hover:bg-[#01ACED]">
    <ArrowUpRight class="size-4 transition-transform duration-200 group-hover:rotate-12" />
  </span>
</a>

<!-- Hero search bar -->
<div class="mx-auto w-full max-w-[820px] rounded-2xl bg-white p-2 shadow-[0_16px_45px_rgba(0,0,0,0.22)]">…</div>

<!-- Hero photo frame + scrim -->
<div class="relative overflow-hidden rounded-2xl sm:rounded-[20px]">
  <img class="absolute inset-0 size-full object-cover" alt="" />
  <div class="absolute inset-0 bg-black/10 bg-linear-to-b from-black/30 via-transparent to-black/40"></div>
  <div class="relative z-10 …">…</div>
</div>

<!-- Pure-CSS carousel (no library) -->
<div class="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none]">
  <article class="w-[85%] shrink-0 snap-start sm:w-[45%] lg:w-[32%]">…</article>
</div>

<!-- Accordion height without JS measuring -->
<div class="grid transition-[grid-template-rows] duration-300 {open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}">
  <div class="overflow-hidden">content</div>
</div>
```
Note: v4 mein gradient utility `bg-linear-to-b` hai (v3 mein `bg-gradient-to-b`). Version ke hisaab se likho.

## 5. Dynamic classes
```tsx
const status = {
  APPROVED: "bg-emerald-50 text-emerald-700 border-emerald-200/60",
  SUBMITTED: "bg-amber-50 text-amber-700 border-amber-200/60",
  REJECTED: "bg-rose-50 text-rose-700 border-rose-200/60",
  UNDER_EMBASSY_REVIEW: "bg-purple-50 text-purple-700 border-purple-200/60",
} as const;
// className={`rounded-full border px-2.5 py-0.5 text-xs ${status[s]}`}
```
Template string se class naam kabhi mat banao.

## 6. Animation
- Choreographed / scroll: **GSAP** (existing). Micro-interactions: Tailwind `transition`, `duration-200/300`, `ease-out`, `hover:`, `group-hover:`.
- Section headings par halka parallax (GSAP ScrollTrigger scrub, ±32/24/14px, reduced-motion par off), Reveal wrapper se alag inner element par (`ParallaxHeading`).
- Custom keyframes `@theme` mein: `--animate-pulse-glow: pulse-glow 2.2s infinite;` + `@keyframes`.
- Hamesha `motion-reduce:transition-none motion-reduce:animate-none` consider karo.
- Smooth, calm feel — bouncy/flashy nahi.

## 7. Responsive checklist
- Containers `max-w-7xl` + `px-4 sm:px-6 lg:px-8`.
- Hero H1: `text-[34px] sm:text-[48px] md:text-[52px] lg:text-[56px]` (spec 34→48→52→56).
- Images: `object-cover`, fixed aspect (`aspect-video`, `aspect-[4/5]`), logo `h-8 w-auto object-contain`.
- Wide tables/diagrams: `overflow-x-auto`. Page par horizontal scroll nahi.
- Touch targets ≥ 40px; inputs 16px on mobile (global guard hai).

## 8. Anti-patterns
Inline hex everywhere • `@apply` chains • random spacing (`mt-[13px]`) • naya plugin/package • string-built class names • brand ke bahar ke colors • text over photo bina scrim • heavy shadows/blur har jagah (performance).
