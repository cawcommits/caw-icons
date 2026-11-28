# Zone Tourism — Brand Identity & Design System (`BRAND.md`)

> Comprehensive brand identity guide, visual language, typography, color system, UI specifications, motion guidelines, and official brand channels derived directly from the **Zone Tourism** web application.

---

## 1. Brand Overview & Positioning

| Attribute | Details |
| :--- | :--- |
| **Brand Name** | **Zone Tourism** |
| **Legal Entity** | **Zone Tourism LLC** |
| **Official Descriptor / Tagline** | *Tours & Travels Agency* |
| **Accreditation** | **IATA Accredited Agency** (co-branded with the official IATA emblem) |
| **Primary Domain** | `https://zonetourism.ae` |
| **Headquarters** | 8th Street – 2 Al Rigga Rd, Near Union Metro Station Exit, Deira, Dubai, United Arab Emirates |
| **Sister / Partner Brand** | **Hotwheels Car Rental** (`https://hotwheelscarrentals.com`) — co-located at Dubai HQ |
| **Primary Niche** | Worldwide Consular Visa Consultancy, UAE Express e-Visas & 10-Year Golden Visas, Embassy-Compliant Flight & Hotel Vouchers, Curated GCC/Global Travel & Car Rentals |
| **Default Base Currency** | **AED** (UAE Dirham, rendered with the official custom Dirham SVG symbol) |
| **Supported Currencies** | `AED`, `USD`, `PKR`, `EUR`, `GBP`, `INR`, `TRY`, `SAR` (with automatic geo/browser detection) |

### Core Brand Mission
To make international travel and consular visa processing **authentic, seamless, transparent, and stress-free** — uniting aviation-grade precision with warm UAE hospitality for both leisure travelers and corporate clients.

### Key Service Pillars
1. **Global Visit & Tourist Visas** — Schengen, UK, USA, Canada, and 120+ international destinations with pre-submission file audits.
2. **Dubai & UAE Express e-Visa / 10-Year Golden Visa** — 30-day & 60-day tourist visas (24–48h express turnaround), in-country status changes, and Golden Visa dossiers.
3. **Priority Embassy Appointments** — Early scheduling across VFS Global, TLScontact, BLS International, and US Consulates.
4. **Embassy-Compliant Hotel Vouchers & Flight Itineraries** — Live verifiable PNR reservations aligned with visa filing timelines.
5. **Document Audit & Prior Refusal Handling** — Financial file review, custom SOPs/cover letters, and legal appeal dossiers.
6. **Car Rentals & Airport Transfers** — Global self-drive & chauffeur transfers, plus direct Dubai fleet access via **Hotwheels Car Rental**.
7. **Spiritual & Regional Signature Destinations** — Curated experiences for **Mecca**, **Medina**, **Dubai**, **Abu Dhabi**, and **Riyadh**.

### Primary Travel Corridors
`United Kingdom ➔ UAE` · `India ➔ UAE` · `Pakistan ➔ UAE` · `Saudi Arabia ➔ UAE` · `GCC Countries ➔ UAE` · `Worldwide Inbound ➔ UAE`

---

## 2. Brand Personality, Voice & Messaging

### Brand Archetype & Character
Zone Tourism blends **Quiet Luxury Concierge** with **Consular Precision**:
- **Calm & Reassuring**: Travel and visas can be stressful; the brand communicates clarity, control, and zero guesswork.
- **Authoritative & Trustworthy**: Grounded in IATA accreditation, Dubai physical headquarters, verifiable booking codes, and transparent pricing.
- **Modern & Aviation-Inspired**: Visual metaphors evoke open skies, boarding passes, flight corridors, and frictionless movement across borders.
- **Approachable & Always-On**: 24/7 WhatsApp-first human support balances high-end editorial polish with instant accessibility.

### Signature Brand Lines (In-App Copy)
- **Primary Hero Statement**: *"Every journey, arranged with quiet precision."*
- **Hero Subhead**: *"Visas, flights, handpicked stays, and private cars organized in one calm place with transparent pricing."*
- **Footer Brand Promise**: *"Travel with Confidence. Leave the Rest to Us."*
- **Footer Exploration Callout**: *"Let the Journey Begin — Explore UAE"*
- **About Headline**: *"Your Gateway to Authentic Global Adventures"*
- **FAQ Headline**: *"Before you book, get the details right."*
- **Support Reassurance**: *"Plans change. Questions come up. We're here to help."*

### Tone of Voice Guidelines
- **Do** use clean **sentence case** for UI labels, subheadings, and editorial titles to maintain a calm, modern feel.
- **Do** highlight concrete reassurances (*"Transparent pricing"*, *"Zero-error verified"*, *"Live verifiable PNR"*, *"24/7 consular support"*).
- **Do** remain accurate and compliant about immigration authority (clarifying that final visa grants rest with embassies/immigration authorities while guaranteeing thorough document preparation).
- **Don't** overuse aggressive all-caps shouting in body copy or standard UI chrome (reserve uppercase strictly for small category micro-labels, boarding-pass telemetry, or monumental display headlines).
- **Don't** use vague hype or hidden-fee language.

---

## 3. Logo System & Co-Branding

### Logo Anatomy
The primary **Zone Tourism** logo (`public/zone-logo.webp` / `.png`) consists of these integrated elements:
1. **"ZONE" Wordmark**: Bold, dynamically slanted display lettering filled in vivid sky cyan (`#26A8E0` / `#01ACED` family) with a crisp charcoal-black outline (`#151717` / `#231F20`).
2. **"Tourism" Wordmark**: Slanted rounded script-display lettering in crisp white with a sky-blue stroke outline (`#26A8E0`).
3. **Globe & Orbital Swoosh Emblem**: A 3D-shaded ocean-cobalt-to-ice-cyan Earth globe (`#1962A0` → `#76C0E1`) with silver-white continents, encircled by three sweeping aerodynamic orbital arcs (two cyan-blue ribbons + one metallic cool silver `#A5A5AA` ribbon).
4. **Descriptor Tagline**: Italicized bold sans-serif *"Tours & Travels Agency"* beneath the wordmark — rendered in charcoal (`#231F20`) for light backgrounds and pure white (`#FFFFFF`) for dark backgrounds.

### Logo & Icon Asset Inventory

| Asset | File Path | Usage |
| :--- | :--- | :--- |
| **Primary Logo (Light BG)** | `public/zone-logo.webp` / `public/zone-logo.png` | Light surfaces, glass header pill (`bg-white/85`), mobile drawer, admin sidebar |
| **Dark Mode Logo (Dark BG)** | `public/zone-logo-dark.webp` / `public/zone-logo-dark.png` | Pitch-black footer (`#050505`) and dark promotional banners (white tagline text) |
| **Transparent PNG Master** | `public/zone-logo-transparent.png` | Print, overlays, and third-party placements |
| **IATA Co-Brand (Color)** | `public/iata-logo.svg` | Paired beside Zone Tourism logo in Header and Footer |
| **IATA Co-Brand (White)** | `public/iata-logo-white.svg` | Monochrome dark-surface placements |
| **App Icon / Favicon SVG** | `src/app/icon.svg`, `public/favicon.svg`, `public/zone tourism logo Fav Icon.svg` | Browser tabs, bookmarks, compact square icon mark |
| **Raster Favicons & PWA** | `public/favicon.ico`, `public/favicon-96x96.png`, `public/apple-touch-icon.png` | Legacy browsers, iOS home screen (`180×180`), PWA manifest (`192×192`, `512×512`) |

### IATA Co-Branding Lockup Rules
In primary brand placements (Header & Footer), Zone Tourism is paired horizontally with the official **IATA Accredited Agency** mark:
- **Separator**: A `1px` vertical hairline divider (`bg-slate-300/80` on light backgrounds; `bg-white/25` on dark backgrounds).
- **Header Scale**: Zone logo `h-7` (`28px`) · Divider `h-4` (`16px`) · IATA logo `h-5` (`20px`) · Gap `gap-2` (`8px`).
- **Footer Scale**: Zone logo `h-12` to `h-16` (`48–64px`) · Divider `h-8` to `h-9` (`32–36px`) · IATA logo `h-8` to `h-10` (`32–40px`) · Gap `gap-3.5` to `gap-4.5`.

### Logo Usage Don'ts
- Never place `zone-logo.webp` (dark tagline) on `#050505` dark surfaces — always switch to `zone-logo-dark.webp`.
- Never stretch, compress, or distort the logo aspect ratio (`object-contain` + `w-auto` always).
- Never crop the outer orbital swoosh arcs or place the logo directly over busy photography without a frosted glass pill (`bg-white/85 backdrop-blur-md`) or dark vignette.

---

## 4. Color System

Zone Tourism's palette is anchored by **electric aviation sky blue (`#01ACED`)**, grounded by **deep consular navy (`#0F354A`)**, softened with **airy ice-sky and warm-sand canvases**, and contrasted by **obsidian black (`#050505`)** for luxury impact.

### 4.1 Core Brand Palette

| Token / Name | HEX | RGB | CSS / Theme Variable | Primary Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Zone Sky Blue** *(Primary)* | `#01ACED` | `1, 172, 237` | `--color-primary` / `--primary` | Primary CTAs, highlighted headline phrases, active filter chips, icons, focus rings, boarding-pass stub, 3D globe arcs (`[0.004, 0.675, 0.929]`), admin active states |
| **Zone Sky Hover** | `#0092C9` | `0, 146, 201` | `--color-primary-hover` | Primary CTA hover & pressed states (also `#0096D1` in search/apply CTAs) |
| **Deep Consular Navy** *(Secondary)* | `#0F354A` | `15, 53, 74` | — | Authority section headings, visa ticket passenger/route values, admin header titles, card titles |
| **Atmospheric Sky** *(Canvas)* | `#5EB0D8` | `94, 176, 216` | `--background` | Global `<body>` backdrop and cloud-parting airplane preloader sky |
| **Marquee Cyan** | `#25A7DF` | `37, 167, 223` | — | Oversized kinetic horizontal brand marquee (`ServicesExpandSection`) |
| **Hero Deep Horizon** | `#1B3B5F` → `#244E7E` → `#183454` | — | — | Fallback sky-ocean gradient behind hero photography |

### 4.2 Logo Vector Palette (from `icon.svg`)

| Role | HEX Range | Usage |
| :--- | :--- | :--- |
| **Logo Cyan Fill / Swoosh** | `#26A8E0`, `#0E8DC2`, `#0D8FC4` | "ZONE" wordmark fill, "Tourism" stroke, primary swoosh arcs |
| **Globe Deep Cobalt** | `#1962A0` – `#2065A2` – `#3E75B2` | 3D Earth globe ocean shadow depth |
| **Globe Highlight Cyan** | `#76C0E1` – `#8ACFE9` | 3D Earth globe upper-light gradient |
| **Metallic Swoosh Silver** | `#A5A5AA` | Middle orbital ribbon arc |
| **Wordmark Outline / Tagline** | `#231F20`, `#151717` | "ZONE" stroke and light-mode tagline |

### 4.3 Surface & Neutral Palette

| Surface / Role | HEX | Tailwind Equivalent | Usage |
| :--- | :--- | :--- | :--- |
| **Pure White** | `#FFFFFF` | `bg-white` | Primary cards, forms, modals, FAQ, Testimonials, About Us, Contact hero |
| **Ice Sky Canvas** | `#F1F7FD` | — | Homepage root canvas, hero outer frame (`px-1.5 sm:px-2 py-[10px]`), and alternating editorial sections |
| **Soft Sky Gradient** | `#F1F7FD` → `#E9F3FA` → `#F5FAFD` | — | Visa Categories section atmospheric background |
| **Cloud Tint** | `#FAFCFF` / `#FCFDFE` | — | Blog listing page & UAE Inbound Visa Globe section |
| **Sky Tint Highlight** | `#EBF7FD` / `#F0F9FF` | `bg-sky-50` | Active dropdown items, step connector arrows, badge fills |
| **Slate Panel Light** | `#F8FAFC` / `#F8F9FA` | `bg-slate-50` | Admin sidebar/header, workflow cards, form inputs |
| **Ticket Paper Neutral** | `#F3F4F6` / `#E5E7EB` | `bg-gray-100` / `200` | Boarding-pass (`VisaTicket`) paper body & perforated punch-hole notches |
| **Subtle Border Gray** | `#E2E8F0` | `border-slate-200` | Standard card, input, and divider hairlines |
| **Muted Gray** | `#94A3B8` / `#8E939E` | `text-slate-400` | Captions, footer secondary text, placeholder text, inactive service rows (`#B2BAC6`) |
| **Body Slate** | `#64748B` / `#475569` | `text-slate-500/600` | Paragraph body copy & supporting descriptions |
| **Charcoal Ink** | `#111827` | `--foreground` | High-contrast headings & primary dark text |
| **Midnight Passport** | `#0F172A` | `bg-slate-900` | Passport illustration motif & print body text |
| **Obsidian Pitch Black** | `#050505` / `#000000` | `bg-black` | Footer canvas, primary signature buttons (black → `#01ACED` on hover) |
| **Dark Input Surface** | `#18191E` | — | Footer newsletter pill input surface (`border-white/10`) |

### 4.4 Action & Semantic Status Palette

| Purpose | Primary HEX | Light BG / Border / Text (Tailwind) | Usage |
| :--- | :--- | :--- | :--- |
| **WhatsApp Action** | `#25D366` (hover `#20BA59`) | `bg-emerald-50` / `border-emerald-200` / `text-emerald-800` | Floating WhatsApp button (with `rgba(37,211,102,0.45)` pulse glow) & WhatsApp CTAs |
| **Success / Approved** | `#10B981` / `#059669` | `bg-emerald-50` / `border-emerald-200/60` / `text-emerald-700` | `APPROVED` visa status, verified document checkmarks, form success banners |
| **Warning / Pending** | `#F59E0B` | `bg-amber-50` / `border-amber-200/60` / `text-amber-700` | `SUBMITTED` / Awaiting Verification, "Popular" tag, Sunday emergency hours, 5-star ratings (`amber-400`) |
| **Danger / Rejected** | `#E11D48` | `bg-rose-50` / `border-rose-200/60` / `text-rose-700` | `REJECTED` status, validation errors, destructive/sign-out actions |
| **Info / Verified** | `#01ACED` / `#2563EB` | `bg-blue-50` / `border-blue-200/60` / `text-blue-700` | `DOCUMENTS_VERIFIED`, `EMBASSY_APPOINTMENT_SCHEDULED` |
| **Embassy Review** | `#9333EA` | `bg-purple-50` / `border-purple-200/60` / `text-purple-700` | `UNDER_EMBASSY_REVIEW` active pulse badge |

### 4.5 Reference CSS Tokens (`src/app/globals.css`)

```css
@theme {
  --color-primary: #01ACED;
  --color-primary-hover: #0092c9;
  --font-anton: var(--font-anton), "Anton", Impact, sans-serif;
  --font-bebas: var(--font-bebas), "Bebas Neue", Impact, sans-serif;
}

:root {
  --primary: #01ACED;
  --background: #5EB0D8;
  --foreground: #111827;
}
```

---

## 5. Typography System

All fonts are self-hosted via `next/font/google` with `display: "swap"` in `src/app/layout.tsx`.

### 5.1 Font Families

| Role | Typeface | Weights Loaded | CSS Variable / Utility | Fallback Stack | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary UI & Editorial** | **Instrument Sans** | `400`, `500`, `600`, `700` | `--font-instrument-sans` (default `body` & `--font-sans`) | `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` | All body copy, navigation, headings, cards, forms, boarding passes, and admin dashboard |
| **Monumental Knockout Display** | **Anton** | `400` | `--font-anton` / `.font-anton` | `"Anton", Impact, sans-serif` | Full-width editorial video-masked display headers (e.g., `"ABOUT US"` SVG cutout mask at `340px` viewBox scale, `letter-spacing: -0.02em`) |
| **Condensed Display Accent** | **Bebas Neue** | `400` | `--font-bebas` / `.font-bebas` | `"Bebas Neue", Impact, sans-serif` | Tall condensed promotional/editorial display headers & poster-style accents |

### 5.2 Typographic Hierarchy

| Element | Size (Mobile → Desktop) | Weight | Line Height | Tracking | Color |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero H1** | `34px` → `48px` → `52px` → `56px` | `500` (Medium) | `1.12` | `tracking-tight` | `#FFFFFF` (with drop shadow on photo) |
| **Footer Hero Callout** | `30px` → `48px` → `62px` | `800` (ExtraBold) | `1.12` | `tracking-tight` | `#FFFFFF` |
| **Section H2 (Primary)** | `30px` → `42px` → `48–58px` | `600–700` (SemiBold–Bold) | `1.12–1.16` | `tracking-tight` | `#111827` or `#0F354A` + `#01ACED` accent span |
| **Editorial Metrics (Cloud Stats)** | `60px` → `96px` → `115px` | `700` (Bold) | `1.0` | `tracking-tight` | `#FFFFFF` |
| **Boarding Pass Route Codes** | `24px` → `36px` → `42px` | `900` (Black) | `1.0` | `tracking-tight uppercase` | `#0F354A` |
| **Subsection / Card H3** | `18px` → `24px` | `500–700` | `1.25–1.35` | `tracking-tight` | `#0F354A` / `#111827` |
| **Body Copy** | `14px` → `16px` (`text-sm`–`text-base`) | `400` (Regular) | `1.6–1.75` | Normal | `slate-600` / `slate-500` |
| **Nav & Control Labels** | `13px` (`text-[13px]`) | `500` (Active: `600`) | `1.2` | Normal | `slate-900` (Active: `#000000` or `#01ACED`) |
| **Pill Badges & Eyebrows** | `11px`–`13px` | `500–600` | `1.2` | Normal or `tracking-wider` | `#01ACED` or `slate-700` |
| **Micro-Labels / Metadata** | `10px`–`12px` | `400–600` | `1.2` | Normal / `uppercase` for ISO codes | `slate-400` / `slate-500` |

### 5.3 Platform Typography Safeguards
- **iOS Mobile Input Rule**: All non-checkbox/radio `input`, `select`, and `textarea` elements enforce `font-size: 16px !important` below `768px` (`globals.css`) to prevent mobile Safari auto-zoom.
- **Two-Tone Highlight Pattern**: Section headings consistently pair dark ink (`#111827` or `#0F354A`) with a single key phrase highlighted in `#01ACED` (e.g., *"Your **Gateway to Authentic** Global Adventures"*).

---

## 6. Iconography, Currency & Signature Visual Motifs

### 6.1 Iconography
- **Primary Icon Set**: [`lucide-react`](https://lucide.dev) — clean geometric outlines (`strokeWidth` `1.8`–`2.2`; `2.5` for bold checkmarks/arrows). Standard sizes: `w-3.5 h-3.5` (inline/badges), `w-4 h-4` (buttons/sidebar), `w-5 h-5` to `w-6 h-6` (feature headers).
- **Secondary Icons**: `react-icons` (where brand/social sets are needed) + custom inline SVGs for **WhatsApp**, **Google Reviews**, **Social Channels**, and the **Boarding Pass Airliner**.

### 6.2 Custom Brand Symbol: UAE Dirham (`DirhamIcon`)
Zone Tourism uses a dedicated vector component (`src/components/DirhamIcon.tsx`) rendering the official **UAE Dirham currency symbol** (`currentColor`, `inline-block`, scalable via `em` sizing) whenever prices are displayed in `AED`, reinforcing authentic UAE-headquartered identity.

### 6.3 Signature Brand Motifs & Background Textures
1. **Frosted Glass Floating Pill Navigation (`Header.tsx`)**: Three distinct detached white-frosted capsules (`bg-white/85 backdrop-blur-md border border-white/60 rounded-full h-11`) floating `16px` (`top-4`) on mobile and `20px` (`sm:top-5`) on desktop from the top edge — Left (Zone `h-7` + IATA `h-5` logo pill), Center (plain navigation links including direct `"Visa"` → `/services`, no dropdown), Right (Currency switcher) — with transform-only pop-up / pop-down scroll behavior (no opacity fade).
2. **Aviation Boarding Pass Receipt (`VisaTicket.tsx`)**: Dual-panel confirmation receipt (`#F3F4F6` main paper body with dotted world map watermark + `#01ACED` right stub with vertical `ORIGIN ✈ DESTINATION` edge), separated by a physical **perforated circular punch-hole seam** and circular top/bottom cutout notches. Optimized via `@media print` for clean 1-page printing.
3. **Interactive 3D Inbound Globe (`VisaWeOffersSection.tsx`)**: Powered by `cobe`, rendering bright sky-blue (`#01ACED`) flight arcs connecting UK, India, Pakistan, and Saudi Arabia into UAE hubs (`baseColor: [0.82, 0.88, 0.95]`, `glowColor: [0.93, 0.97, 1]`).
4. **Dotted World Map Watermarks**: `/world-map-dots-blue.webp` (16% opacity `mix-blend-multiply` with radial fade mask in Visa Categories) and `/world-map-dots.webp` (10–14% opacity in FAQ & Visa Ticket).
5. **Hand-Drawn Architectural & Travel Sketches**: `/about-2.webp` and `/about3.svg` anchored symmetrically at left/right bottom edges (`15–30%` opacity) in About Us & Contact HQ sections.
6. **Subtle Visa Stamp Pattern**: `/bakcgorundvisa.png` layered at `2%` opacity in Visa Categories for tactile consular depth.
7. **UAE Landmarks Bubble Cluster (`Testimonials.tsx`)**: Staggered circular framed photographs (`border-white`, multi-diameter circles from `w-14` to `w-56`) showcasing Burj Khalifa, Museum of the Future, Dubai Frame, Burj Al Arab, Sheikh Zayed Grand Mosque, Dubai Marina, and Palm Jumeirah.

---

## 7. Photography, Video & Media Direction

- **Hero Photography**: Full-bleed panoramic travel/destination imagery framed inside a `#F1F7FD` ice-sky viewport border (`px-1.5 sm:px-2` horizontal, `py-[10px]` vertical) with `rounded-2xl sm:rounded-[20px]` corners, subtle dark scrims (`bg-black/10` + bottom/top vignette gradients) for crisp white text legibility, and a slow `4000ms` Ken Burns scale transition (`scale-105` → `scale-100`).
- **Interactive Destination Video Accordion (`PopularDestinations.tsx`)**: Five vertical panels (`Mecca`, `Medina`, `Dubai`, `Abu Dhabi`, `Riyadh`). Collapsed panels show destination photography with vertical rotated uppercase typography (`tracking-[0.32em]`); expanding a panel plays an ambient looping HD `.mp4` video with a bottom dark vignette and glassmorphic `"Start Your Journey"` CTA.
- **Editorial Aviation Storytelling (`AboutScrollStory.tsx`, `ServicesExpandSection.tsx`)**: Aviation imagery (sunset airplane wing, jet turbine above clouds, airport terminal silhouettes, luxury hospitality, executive chauffeur vehicles) set against crisp ice sky (`#F1F7FD`) backgrounds.
- **Video-Masked Typography (`AboutHero.tsx`)**: Looping destination video (`/videos/usa.mp4`) clipped strictly inside bold `Anton` `"ABOUT US"` letterforms on a pure white canvas.
- **Footer Atmosphere**: Full-bleed UAE skyline banner (`/footer-uae-banner.webp`) seamlessly fading into pitch black (`#050505`).
- **Optimization Standard**: WebP preferred for photographic assets alongside fallback JPG/PNGs; lazy loading and `decoding="async"` on below-the-fold media; `fetchPriority="high"` on first hero slide.

---

## 8. UI Components, Geometry & Layout System

### 8.1 Layout & Container Grid
- **Primary Content Width**: `max-w-7xl` (`1280px`) with responsive horizontal padding `px-4 sm:px-6 lg:px-8` or `px-5 sm:px-8 lg:px-12` and generous editorial section spacing (`py-16 sm:py-24`) alternating between clean white (`#FFFFFF`) and brand ice sky (`#F1F7FD`) canvases.
- **Wide Editorial Width**: `max-w-[1400px]` (`ConsularWorkflow`, `OurServices`) and `max-w-[1700px]` (`AboutHero`).
- **Hero Search Bar**: Persistent 12-column horizontal bar (`max-w-[820px]`) inside a crisp white `rounded-2xl` floating surface (`shadow-[0_16px_45px_rgba(0,0,0,0.22)]`).
- **Landing Pill CTAs**: Editorial landing CTAs use a full-pill silhouette (`rounded-full bg-black text-white hover:bg-[#01ACED]`, or secondary white bordered pill) paired with a circular `ArrowUpRight` icon badge (`size-8 rounded-full`).

### 8.2 Border Radius System

| Radius | Class | Usage |
| :--- | :--- | :--- |
| **Pill / Full** | `rounded-full` | Header glass capsules, Hero Search CTA, newsletter bars, filter chips, contact form inputs, trust badges, WhatsApp FAB |
| **Hero / Feature Cards** | `rounded-[24px]` – `rounded-[32px]` (`rounded-3xl`) | Contact form card (`32px`), interactive map frame (`28–36px`), boarding-pass ticket (`28px`), destination cards, visa service cards, testimonial cards (`24px`) |
| **Elevated Controls** | `rounded-2xl` | Hero framed card (`20px`), Hero search bar, dropdown popovers, blog search bar, mobile menu items |
| **Standard Interactive** | `rounded-xl` | Primary `Button` primitive, admin sidebar links, card action CTAs (`Apply`), inner stat boxes |
| **Compact / Inputs** | `rounded-lg` | Standard form `Input` primitive, FAQ accordion items (mobile), admin sub-links |
| **Sharp Editorial** | `rounded-none` | Floating cursor-follower editorial photo preview in `OurServices` |

### 8.3 Button Variants (`src/components/ui/button.tsx`)

| Variant | Default State | Hover State | Shape & Interaction |
| :--- | :--- | :--- | :--- |
| `primary` *(Signature)* | `bg-black text-white` | `hover:bg-[#01ACED]` | `rounded-xl`, `active:scale-95`, `duration-200` |
| `brand` | `bg-[#01ACED] text-white` | `hover:bg-[#0092c9]` | Primary visa/contact actions (often paired with `shadow-[#01ACED]/25–30`) |
| `whatsapp` | `bg-[#25D366] text-white` | `hover:bg-[#20ba59]` | Direct WhatsApp inquiry actions |
| `outline` | `bg-white border-slate-200 text-slate-800` | `hover:bg-slate-50` | Secondary actions (e.g., "Track your visa status") |
| `secondary` | `bg-slate-100 text-slate-900` | `hover:bg-slate-200` | Neutral utility controls |
| `ghost` | `bg-transparent text-slate-700` | `hover:bg-slate-100` | Minimal icon/inline actions |

> **Public vs Admin Note**: Public-facing pages (`src/app/(user)/**`) use the full-pill editorial CTA recipe (`rounded-full bg-black text-white hover:bg-[#01ACED]` with a circular `ArrowUpRight` badge on card/link CTAs, and plain black pill without arrow circle on compact form submits; WhatsApp stays `#25D366` pill). Admin pages (`/admin`) keep their own `rounded-xl` utility button system untouched.

### 8.4 Admin Panel Visual System (`/admin`)
The back-office operations portal maintains tight brand continuity with a calmer, high-density light UI:
- **Shell Canvas**: `#F8FAFC` sidebar (`w-56` desktop, `w-64` mobile slide-over drawer) and sticky `h-16` top header.
- **Active State**: Solid `#01ACED` pill (`rounded-xl`, white text/icon, `shadow-xs shadow-[#01ACED]/25`).
- **Inactive Hover**: `text-[#0F354A]` on `bg-[#01ACED]/8` tint with `#01ACED` icon highlight.
- **Hierarchy**: Bold `#0F354A` section title + `/` + `slate-500` subpage breadcrumb, plus `border-l border-slate-200/90` tree guide lines for nested menus.

---

## 9. Motion & Interaction Language

Zone Tourism uses **GSAP (+ ScrollTrigger)** for choreographed storytelling and **CSS/Framer Motion** for responsive micro-interactions.

| Pattern | Implementation | Feel & Timing |
| :--- | :--- | :--- |
| **Cloud-Parting Preloader** | `Preloader.tsx` — 3D airliner sweeps left-to-right parting clouds in a `>` wedge `clip-path` with blurred white mist wake | `1.8s`, `power1.inOut` (3.5s failsafe timeout) |
| **Navbar Scroll Pop-Up / Pop-Down** | `Header.tsx` + `useHideOnScroll.ts` — outer `<header>` uses transform-only slide (no opacity fade; inner `.gsap-header` keeps GSAP entrance separate) | Hide: `200ms ease-in` (`-translate-y-[calc(100%+2rem)]`); Show: `300ms cubic-bezier(0.34,1.56,0.64,1)` subtle spring pop-down (`motion-reduce:transition-none`) |
| **Heading Parallax** | `ParallaxHeading.tsx` — GSAP `ScrollTrigger` (`scrub: 0.6`) on dedicated inner heading wrapper inside `<Reveal>` (so transforms compose without conflict) | Desktop `±32px`, Tablet `±24px`, Mobile `±14px` via `gsap.matchMedia()`; Hero H1 starts at `y: 0 → -offset`; disabled under `prefers-reduced-motion: reduce` |
| **Hero Entrance Choreography** | `HomePage` GSAP timeline: Header slides down → Clouds rise → Plane swoops from blur/scale `0.1` (`expo.out`) → Headline rises → Search Card settles → Infinite gentle airplane hover (`y: -=8`, `3.2s sine.inOut`) | Synchronized at `950ms` with preloader midpoint |
| **Scroll-Pinned Editorial Reveals** | `AboutScrollStory` (retracting turbine image `90% → 28%` revealing typography) & `ServicesExpandSection` (centered pill capsule expanding to `100vw × 100vh` + alternating service cards) | `scrub: 0.6–0.8`, breakpoint-gated via `gsap.matchMedia()` |
| **Cloud Parallax** | `AboutCloudStats` vertical sky parallax (`yPercent: 0 → -20`) with feathered top/bottom white-to-sand borders | Continuous scroll-linked `scrub: true` |
| **Cursor-Follower Preview** | `OurServices` sticky editorial preview following pointer with `gsap.quickTo` + subtle velocity-based rotation tilt (`±6°`) + `#01ACED` row wipe | `0.4s power3.out` |
| **Boarding Pass Entrance** | `.animate-ticket` (`translateY(28px) scale(0.96)` → rest) | `0.65s cubic-bezier(0.16, 1, 0.3, 1)` |
| **WhatsApp Pulse** | `.animate-pulse-glow` emerald ring expansion (`rgba(37, 211, 102, 0.45)`) | `2.2s infinite` |
| **Loading Skeletons** | `.skeleton-shimmer` smooth slate gradient sweep (`#f1f5f9 → #e2e8f0 → #f1f5f9`) | `1.8s ease-in-out infinite` |

---

## 10. Official Contact, Channels & Metadata

### Physical & Direct Contact
- **Company**: Zone Tourism LLC & Hotwheels Car Rental
- **Address**: 8th Street – 2 Al Rigga Rd, Near Union Metro Station Exit, Dubai, United Arab Emirates
- **Google Maps**: `https://maps.app.goo.gl/Gn3UpDgweDPtV7UZ8`
- **Primary Email**: `info@zonetourism.ae`
- **Media Email**: `media@zonetourism.com`
- **Primary WhatsApp Desk (Floating / FAQ)**: `+971 52 101 2638` (`wa.me/971521012638`)
- **Secondary WhatsApp Desk**: `+971 55 146 3555` (`wa.me/971551463555`)
- **Direct Mobile / Contact Page WhatsApp**: `+971 55 558 6359`
- **Office Landline**: `+971 4 222 6182`

### Consular Operating Hours (GST — Gulf Standard Time)
- **Monday – Friday**: `9:00 AM – 7:00 PM`
- **Saturday**: `10:00 AM – 4:00 PM`
- **Sunday**: `Emergency Desk Only` *(Digital WhatsApp & Consular Support active 24/7)*

### Official Social Media Channels
- **Instagram**: `https://www.instagram.com/zonetourismllc`
- **Facebook**: `https://www.facebook.com/share/1EHmLaZ1k4/`
- **YouTube**: `https://www.youtube.com/@ZoneTourismLLC`
- **TikTok**: `https://www.tiktok.com/@zonetourismllc`
- **Partner Car Rentals**: `https://hotwheelscarrentals.com`

### SEO & PWA Metadata Defaults
- **Site Title**: `Zone Tourism - Tours & Travels Agency`
- **PWA Short Name**: `Zone Tourism`
- **Description**: *"Worldwide consular visa applications, travel packages, and embassy services with Zone Tourism."*
- **Canonical Production URL**: `https://zonetourism.ae`

---

## 11. Brand Consistency Notes (Audit Findings)

During codebase analysis, a few minor brand inconsistencies were identified that are worth aligning in future updates:
1. **Domain Consistency**: Canonical SEO uses `zonetourism.ae` and `info@zonetourism.ae`, while a few secondary references still use `.com` (`media@zonetourism.com` in `contact/page.tsx`, tracking fallback `https://zonetourism.com/track` in `src/utils/whatsapp.ts`, and admin fallback `saad@zonetourism.com` in `AdminHeader.tsx`). Standardize to `.ae` if that is the sole official domain.
2. **PWA Theme Color**: `src/app/manifest.ts` currently sets `theme_color: "#18181b"` — updating this to `#01ACED` (or `#0F354A`) will better match the brand identity on mobile browsers.
3. **LinkedIn Link**: The LinkedIn icon in `src/components/Footer.tsx` currently points to generic `https://linkedin.com` rather than Zone Tourism's company profile URL.
4. **Legacy README Title**: `README.md` still references the starter name `"VoyaGlobal - Visa & Travel Platform"` instead of **Zone Tourism**.
5. **WhatsApp Numbers**: Three mobile numbers appear across different surfaces (`+971 52 101 2638` in `whatsapp.ts`, `+971 55 146 3555` secondary in FAQ, and `+971 55 558 6359` on the Contact page). Keep these intentionally documented by desk/department or consolidate if a single primary WhatsApp desk is preferred.
