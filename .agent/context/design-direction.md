# Design Direction — Modern Minimal (Public Website Standard)

Ye visual style direction ab **poori public website (`src/app/(user)/**`)** par apply hai (Admin `/admin` alag high-density system par hai aur untouched rehta hai). Shared public primitives: `Reveal`, `ParallaxHeading`, `TrackVisaPanel`, `VisaWeOffersSection`, aur Tailwind pill CTA / soft card recipes (`skills/tailwindcss/SKILL.md`).

> **Priority order**: 1) `rules/git-workflow.md`  2) Brand identity (`brand/BRAND.md`)  3) Ye file.
> Agar is file ki koi baat brand identity se takraye, **brand identity jeetti hai**.

## Inspiration se KYA lena hai
- Clean, airy brand canvas: zyada tar sections `#F1F7FD` (brand ice sky) ya white. Heavy gradients aur colorful backgrounds nahi.
- Bade rounded cards, generous padding, halka border, bohat halka shadow.
- Black pill buttons jiske right par chhota white circle aur uske andar arrow (`ArrowUpRight`).
- Chhota muted eyebrow label + bada left-aligned heading.
- Zyada white space: sections ke beech khula spacing.
- Calm, smooth scroll reveals. Bounce ya flashy motion nahi.
- Bade, rounded, edge-to-edge photography.

## Inspiration se KYA nahi lena
- Velora ka koi text, heading, copy, image, logo ya wordmark.
- Naye elements jo content badlein: search bar ke naye tabs, naye stats, naye buttons, decorative text.
- Left-aligned full-width top navbar. Hamara navbar floating slim pills hi rahega.
- Koi naya font. Instrument Sans hi rahega (existing app font).
- Koi naya color. Palette sirf brand ki.

## Jo faisle pehle ho chuke hain (change nahi)
- Navbar: 3 floating slim frosted pills (`h-11`, `top-4 sm:top-5`), scroll par pop-up / pop-down hide/show.
- Hero: centered layout, kam height wala rounded card (`h-[calc(100svh-6.5rem)] sm:h-[calc(100svh-8.5rem)]`), kam side padding (`px-1.5 sm:px-2`), balanced H1 (`34 → 48 → 52 → 56px`, weight 500).
- Hero search bar aur uske dropdowns bina scroll ke poore visible rahein.

## Style tokens (Tailwind)
| Cheez | Style |
| :--- | :--- |
| Section canvas | `bg-[#F1F7FD]` ya `bg-white` (token ho to `bg-ice`) |
| Section spacing | `py-16 sm:py-24` |
| Container | `mx-auto max-w-7xl px-4 sm:px-6 lg:px-8` |
| Eyebrow | `text-xs font-medium tracking-wide text-slate-500` |
| Section heading | `text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight leading-[1.1] text-ink` (+ ek key phrase `text-primary`) |
| Body | `text-sm sm:text-base text-slate-500` (`leading-relaxed`) |
| Card | `rounded-3xl border border-slate-200/70 bg-white p-6 sm:p-8` |
| Card hover | `transition hover:-translate-y-0.5 hover:shadow-lg` |
| Image | `rounded-3xl object-cover` |
| Reveal | opacity + `translate-y-4` → rest, 500–700ms ease-out, `motion-reduce` par off |
| Heading parallax | Section headings par halka parallax (GSAP ScrollTrigger scrub, ±32/24/14px, reduced-motion par off), Reveal wrapper se alag inner element par (`ParallaxHeading`) |

## Primary CTA (black pill + arrow circle)
```tsx
<a className="group inline-flex items-center gap-3 rounded-full bg-black py-2 pl-5 pr-2 text-sm font-medium text-white transition hover:bg-primary">
  {label}
  <span className="grid size-8 place-items-center rounded-full bg-white text-black">
    <ArrowUpRight className="size-4 transition group-hover:rotate-12" />
  </span>
</a>
```
Secondary: `bg-white border border-slate-200 text-slate-900` + wahi arrow circle (`bg-black text-white`), hover `bg-slate-50`.
Sirf style badlo. Button ka text, link aur handler same rahe.

## Content ko disturb nahi karna (STRICT)
- Koi text, heading, tagline, price, link, label, alt text, SEO/metadata change nahi.
- Koi section hatao ya naya add nahi. Sections ka order same.
- Data fetching, props, state, handlers, routing, forms, dropdown/date picker ki logic touch nahi. Sirf `className` aur zaroorat par layout wrappers.
- Images/videos ki files wahi rahein.
- Agar kisi restyle ke liye content ya logic badalna pade, **ruk kar user se poochho**.

## Section checklist (order)

### Home (`/`)
1. Hero (Admin-driven background slideshow + thin progress bars + responsive search bar → `/services`)
2. Popular destinations accordion (`#FFFFFF`)
3. About ("Your Gateway to Authentic Global Adventures", `#F1F7FD`)
4. FAQ (`#FFFFFF`)
5. Testimonials marquee + review locations strip (`#F1F7FD`)
6. Framed compact Footer + UAE CTA banner (`#FFFFFF` frame / `#0B2035` card)

### Visa Page (`/services`)
1. Compact mode toggle pill (`Explore visa services` | `Track your visa status`, `h-9 sm:h-8`, `text-xs font-medium`, `grid grid-cols-2 w-fit`, sliding black pill thumb `translate-x` 300ms, URL `?view=track`)
2. Pure `translateX` left/right panel slide transition (400ms `cubic-bezier(0.22,1,0.36,1)`, no fade, `overflow-x-clip` only during slide, instant on initial load & reduced motion)
3. Explore mode: Visa hero + search/filters + category chips + visa cards + consular advice card + UAE inbound visa (`VisaWeOffersSection`)
4. Track mode (`?view=track`): Shared `TrackVisaPanel` (identical to `/track`)
5. Footer (`/track` standalone page remains unchanged using shared `TrackVisaPanel`)

## Optional (sirf user ke kehne par)
- Footer mein bada halka "Zone Tourism" wordmark (Velora jaisa).
- Hero ko left-aligned karna.