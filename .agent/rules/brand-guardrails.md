# Brand Guardrails — Zone Tourism

Har UI/copy/design task se pehle ye checklist follow karo. Detail ke liye `../brand/BRAND.md` dekho.

## Identity (kabhi change nahi)
- Brand name: **Zone Tourism** (legal: Zone Tourism LLC). Descriptor: *Tours & Travels Agency*.
- **IATA Accredited Agency** — Header aur Footer mein Zone logo + IATA logo ka co-brand lockup rehna chahiye.
- Base currency **AED**, prices mein custom `DirhamIcon` use karo (plain "AED" text nahi jahan icon available hai).
- Personality: calm, reassuring, authoritative, aviation-inspired, 24/7 WhatsApp-first support.

## Colors
- Primary: `#01ACED` (hover `#0092C9`). Navy: `#0F354A`. Ink: `#111827`. Obsidian: `#050505`.
- Canvas: `#F1F7FD` (ice sky — alternating editorial surface & hero frame), `#FFFFFF` (white), `#5EB0D8` (body/preloader sky).
- WhatsApp: `#25D366` (hover `#20BA59`). Status colors BRAND.md section 4.4 se lo.
- Naye random colors / gradients (purple, orange etc.) mat add karo.

## Typography
- Sab kuch **Instrument Sans** (400–700). **Anton** sirf monumental video-masked headers (e.g. "ABOUT US"); **Bebas Neue** sirf condensed poster accents.
- Section headings: dark ink + **ek key phrase `#01ACED` mein** (two-tone pattern).
- UI labels sentence case. ALL CAPS sirf micro-labels / boarding-pass telemetry / monumental display.
- Mobile inputs `font-size: 16px` (iOS zoom rokne ke liye) — hatana nahi.

## Logo
- Light surface → `zone-logo.webp`. Dark surface (`#050505`) → `zone-logo-dark.webp`.
- Logo kabhi stretch/crop/distort nahi (`object-contain`, `w-auto`). Busy photo par frosted pill (`bg-white/85 backdrop-blur-md`) ya dark vignette ke saath.

## Shape & components
- Header = 3 floating frosted pill capsules (logo+IATA | plain nav links, "Visa" direct `/services` without dropdown | currency), `h-11` (`44px`), top se `16px` (`top-4`) mobile / `20px` (`sm:top-5`) desktop, scroll-down par transform-only pop-up hide (`200ms ease-in`) aur scroll-up par subtle spring pop-down (`300ms`, no opacity fade).
- Radius: pills `rounded-full`, cards `rounded-[24px]–[32px]`, controls `rounded-2xl`, buttons `rounded-xl`, inputs `rounded-lg`.
- Button `primary` = black → `#01ACED` on hover; `brand` = `#01ACED`; WhatsApp = green. Icons: `lucide-react`.
- Container `max-w-7xl`; hero outer frame `#F1F7FD` (`px-1.5 sm:px-2` sides, `py-[10px]` top/bottom).

## Voice / copy
- Signature lines (change sirf user ke kehne par):
  - "Every journey, arranged with quiet precision."
  - "Visas, flights, handpicked stays, and private cars organized in one calm place with transparent pricing."
  - "Travel with Confidence. Leave the Rest to Us."
- Concrete reassurance likho (Transparent pricing, Live verifiable PNR, 24/7 consular support).
- Visa guarantee ka jhoota claim **kabhi nahi** — final grant embassy/immigration ka hota hai. Hidden-fee ya vague hype language nahi.

## Motion
- GSAP (+ScrollTrigger) storytelling, CSS/Framer micro-interactions. Calm & smooth; flashy/bouncy animations nahi.
- Preloader (cloud-parting airliner), hero entrance choreography, boarding-pass animation, WhatsApp pulse — existing patterns preserve karo.

## Hero improvements karte waqt
- Full-bleed travel photography + `rounded-2xl sm:rounded-[20px]` frame + subtle scrims (white text legible).
- Hero H1: `34 → 48 → 52 → 56px`, weight 500, white. Search bar: white `rounded-2xl`, max `820px`, 12-col.
- Airplane/clouds motif aur Ken Burns (4000ms) hero ki identity ka hissa hain.

## Contact data (sahi values)
- Domain: `zonetourism.ae` (naye references mein `.com` nahi). Primary WhatsApp `+971 52 101 2638`.
- Hours GST: Mon–Fri 9–7, Sat 10–4, Sun emergency desk only.

## Design direction
- Landing page ka modern/minimal visual style direction `../context/design-direction.md` mein hai (brand `#F1F7FD` ice sky / white canvas, `rounded-3xl` soft cards, black/white pill CTA with `ArrowUpRight` circle, `py-16 sm:py-24` breathing space, calm scroll reveals).
- **Brand identity (`../brand/BRAND.md`) hamesha inspiration se upar hai** — agar design direction ka koi point brand identity se takraye to brand identity jeetti hai.

## Ask first
Logo, tagline, primary color, font family, IATA lockup, ya contact numbers badalne hon to pehle user se confirm karo.
