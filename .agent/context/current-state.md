# Current State — Homepage (localhost:3000 screenshot, 24 Nov 2026)

Ye notes screenshot se observe kiye gaye hain. User chahta hai hero aur baaki sections improve hon, **lekin brand identity (../brand/BRAND.md) ke andar**.

## Home Sections (top → bottom)
*(Landing page headings use `ParallaxHeading` — GSAP ScrollTrigger `scrub: 0.6`, ±32/24/14px, reduced-motion off, nested cleanly inside `<Reveal>`. Strict `#F1F7FD` / `#FFFFFF` canvas alternation.)*
1. **Hero** (`#F1F7FD` outer frame) — Admin-driven slideshow with ultra-thin bottom-center progress bars (`h-[2px]`), slim frosted pill header (`h-11`, `top-4 sm:top-5`, smooth top-to-bottom mobile drawer), balanced H1 (`34→48→52→56px`, `fromZero` parallax wrapper), responsive search bar (2-row on mobile/small tablet, 12-col horizontal on desktop) sending filters directly to `/services` via query params.
2. **Destinations accordion** (`#FFFFFF` canvas) — left-aligned header, 5 interactive video/photo cards (Mecca, Medina, Dubai, Abu Dhabi, Riyadh) with pill CTA + arrow circle.
3. **About** (`#F1F7FD` canvas) — subtle landmark sketches, refined medium-weight headline, black pill CTA with `ArrowUpRight` circle.
4. **FAQ** (`#FFFFFF` canvas) — left-aligned header, fixed-height right column so hover-to-reveal accordion cards never shift page height, subtle scroll parallax.
5. **Testimonials** (`#F1F7FD` canvas) — left-aligned Google Reviews header, continuous GSAP marquee of white `rounded-3xl` review cards pausing smoothly on hover with `#F1F7FD` left/right fades + compact verified review-locations pill strip.
6. **Footer** (`#FFFFFF` outer frame around `#0B2035` rounded card) — compact UAE skyline CTA banner with white pill newsletter input + 4-column structured links/support desk + centered copyright bar + floating WhatsApp FAB.

## Visa Page (`/services`) & Track Page (`/track`)
- **Navbar (`Header.tsx`)**: "Visa" is now a plain direct link to `/services` (no chevron, no dropdown panel in desktop or mobile drawer; highlighted on both `/services` and `/track`). Footer's `"Track Visa Status"` points to `/services?view=track`.
- **`/services` (Visa page)**:
  - Top compact accessible pill segmented toggle (`role="tablist"`, `h-9 sm:h-8`, `text-xs font-medium`, `px-3 sm:px-3.5`, `grid grid-cols-2 w-fit`) with a black sliding pill thumb (`translate-x`, `duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]`): **"Explore visa services"** (default, `/services`) and **"Track your visa status"** (`/services?view=track`), preserving all active filter query params via `router.replace(..., { scroll: false })`.
  - **Pure `translateX` directional slide swap** (400ms, `cubic-bezier(0.22,1,0.36,1)`, no opacity fade, instant on initial load & `prefers-reduced-motion`, handles browser Back/Forward, `overflow-x-clip` only while sliding, calls `ScrollTrigger.refresh()` on settle).
  - **Explore mode**: Hero header, Nationality/Destination/Date search & category chips, visa services grid (`#visa-services-listing`), `"Need customized consular advice?"` banner, and the shifted **`VisaWeOffersSection`** (UAE inbound visa globe + 4 cards + overview panel, whose CTAs scroll to listing or switch to Track mode).
  - **Track mode (`?view=track`)**: Swaps content to shared `TrackVisaPanel` and hides Explore listing/consular/UAE sections while keeping `Footer`.
- **`/track` (Standalone Track page)**: Unchanged route, metadata, and visual layout (for direct links/bookmarks); renders the shared `TrackVisaPanel` component (single source of truth).

## Public Website Theme Consistency
- **Restyled to Home Design Language**:
  - `/services` (Explore hero, search/filters card, black/white category chips, visa cards with black pill + `ArrowUpRight` circle CTAs, consular banner, and ultra-smooth pre-mounted 450ms iOS-eased `translate3d` toggle with paused WebGL globe when inactive)
  - `/track` & shared `TrackVisaPanel` (matched Visa hero language, black pill `"Track status"` submit, `rounded-3xl` feature cards, `#25D366` WhatsApp pill)
  - `/blog` & `/blog/[slug]` (`#F1F7FD` canvas, pill search bar, minimal black/white category chips & sort pills, black pill + `ArrowUpRight` circle CTAs)
  - `/contact` & `/contact-us` (black pill `"Send Message"`, `#F1F7FD` HQ section with `Reveal` + `ParallaxHeading`)
  - `/about` & `/about-us` (`ConsularWorkflow` section header updated with `Reveal` + `ParallaxHeading` + home typography)
  - `/newsletter/confirmed` & `/newsletter/unsubscribed` (home pill CTAs)
- **Skipped intentionally (no logic/checkout risk)**: `/apply`, `/apply/confirmation`, `/services/[slug]` (complex multi-step checkout/pricing/print ticket flows), `/login` (re-exports `/admin/login`), and all `/admin/**` pages (100% untouched).
- **Mobile overflow fixes (320–430px)**: `/services` slide grid fixed with `grid-cols-[minmax(0,1fr)]` + `min-w-0` on both panels, UAE globe bounded to `w-[min(420px,96vw)]` on phones, toggle sized `text-[11px] px-2.5 h-10` on mobile (`sm:h-8 sm:text-xs sm:px-3.5`), search dropdowns & `DatePicker` set to full-width mobile (`inset-x-0 w-full` / `fullWidthMobile`), and 320px input/button wrapping fixed in `TrackVisaPanel`, `Footer`, `Header`, and `blog/page.tsx`.
- **Hero**: abhi sirf flat dark gradient dikh raha hai. Brand ke mutabiq full-bleed travel photography, scrims, airplane + clouds motif, Ken Burns, aur `#F1F7FD` 10px outer frame use karo. Headline/search bar ka size thoda barha sakte ho (H1 34→48→50px spec).
- **Visa section**: empty state ("No visa services found") production mein nazar nahi aani chahiye — default category mein data/skeleton (`.skeleton-shimmer`) ya sahi fallback dikhao.
- **Destinations accordion**: collapsed panels grey/blank hain; BRAND.md ke hisaab se destination photography + vertical uppercase label (`tracking-[0.32em]`) hona chahiye.
- **Consistency**: heading two-tone pattern (`#01ACED` phrase) har section mein follow karo; section spacing aur density check karo.
- **BRAND.md section 11** ke audit fixes (domain `.ae`, PWA `theme_color`, LinkedIn link, README title) bhi pending hain.

## Constraints jo improvements mein badalne nahi
Logo, IATA lockup, tagline, color palette, Instrument Sans, frosted pill header, AED + DirhamIcon, WhatsApp FAB.
