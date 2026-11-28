# CAW Icons

An open developer icon library built with **Next.js**, **TypeScript**, and **Tailwind CSS** — inspired by **Bootstrap Icons** and **Font Awesome**. Browse, search, customize, and integrate hand-crafted SVG icons via **CDN stylesheet**, **HTML/FA classes**, **inline SVG**, **React/JSX components**, or **direct SVG API URLs**.

---

## Highlights

- **Global Currencies Pack (39+ icons)** — Features the **official 2025 Saudi Riyal symbol (`⃁` / `U+20C1`)** in 4 variants (`saudi-riyal`, `saudi-riyal-bold`, `saudi-riyal-circle`, `saudi-riyal-square`), official UAE Dirham (`AED`), GCC currencies (`QAR`, `KWD`, `BHD`, `OMR`, `EGP`), South & Southeast Asian currencies (`PKR`, `INR`, `BDT`, `THB`, `PHP`, `VND`, `MYR`, `IDR`), major global currencies (`USD`, `EUR`, `GBP`, `JPY`, `CNY`, `CHF`, `CAD`, `AUD`, `TRY`, `KRW`, `RUB`, `BRL`, etc.), and Crypto (`BTC`, `ETH`).
- **BW Brands Section** — Dedicated brand pack featuring the official BizWave (`BW`) monogram (color, mono & badge), Empire Emblem, Empire Developments, GH Monogram, Hotwheels Car Rental, Zone Tourism, and BW product icons.
- **Everyday Developer & UI Icons** — Finance, Commerce, UI Controls, Arrows, and Developer tools.
- **Bootstrap Icons & Font Awesome Class Syntax** — Drop in a single CSS CDN link and use `<i class="caw caw-...">` or `<i class="fa-caw fa-...">`.
- **Interactive Inspector Modal** — Live preview on Light/Dark/Checkerboard backgrounds, size & stroke sliders, color picker, 6 copyable code tabs, plus `.svg` and `512px .png` downloads.
- **Instant Search & Filtering** — Press `/` to focus search by icon name, slug, ISO currency code (`SAR`, `PKR`, `AED`, `USD`), country, or brand.

---

## Quick Start (Local Development)

### Prerequisites
- Node.js 20+
- npm

### Install & Run
```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build
```bash
npm run build
npm run start
```

---

## Developer Integration (CDN & API)

### 1. Include via CDN Stylesheet
Add the stylesheet served by your deployed instance to your HTML `<head>`:

```html
<link rel="stylesheet" href="https://your-domain.com/cdn/caw-icons.css" />
```

Use icons anywhere with **Bootstrap Icons** or **Font Awesome** class conventions (monochrome icons inherit `currentColor` and `font-size`):

```html
<!-- Bootstrap Icons-style syntax -->
<i class="caw caw-saudi-riyal"></i> 1,250.00
<i class="caw caw-bw-logo-color caw-2x"></i>

<!-- Font Awesome-compatible syntax -->
<i class="fa-caw fa-saudi-riyal fa-lg"></i>
<i class="fa-caw fa-uae-dirham"></i>
<i class="fa-caw fa-pakistani-rupee"></i>
```

**Built-in size & utility classes:** `.caw-xs`, `.caw-sm`, `.caw-lg`, `.caw-xl`, `.caw-2x`, `.caw-3x`, `.caw-fw`, `.caw-spin` (also available as `.fa-xs`, `.fa-sm`, `.fa-lg`, `.fa-xl`, `.fa-2x`, `.fa-3x`, `.fa-fw`, `.fa-spin`).

### 2. Direct SVG Image Endpoint
Serve any icon directly as `image/svg+xml` with optional `size`, `color`, and `strokeWidth` query parameters:

```html
<img src="https://your-domain.com/api/icons/saudi-riyal?size=32&color=%230284c7" alt="Saudi Riyal" />
<img src="https://your-domain.com/api/icons/gh-logo?size=48" alt="GH" />
```

### 3. JSON Catalog API
Query all icons programmatically (CORS enabled):

```
GET /api/icons
GET /api/icons?category=currencies
GET /api/icons?category=bw-brands
GET /api/icons?q=riyal
```

---

## Adding New Icons

All icons live in modular TypeScript files under `src/data/icons/`:

- `src/data/icons/currencies.ts` — Currency symbols
- `src/data/icons/bw-brands.ts` — BW & partner brand logos
- `src/data/icons/general.ts` — Finance, Commerce, UI, Arrows & Dev icons
- `src/data/icons/index.ts` — Combined registry & categories

To add a new icon, append an `IconItem` entry to the appropriate file:

```ts
{
  slug: "my-custom-icon",
  name: "My Custom Icon",
  category: "bw-brands",
  tags: ["custom", "brand"],
  viewBox: "0 0 24 24", // optional, defaults to "0 0 24 24"
  fillMode: "stroke",   // "stroke" | "fill" | "brand"
  svgContent: `<path d="..." />`,
}
```

Every added icon automatically becomes available in the **UI explorer**, **search**, **`/cdn/caw-icons.css`**, **`/api/icons/[slug]`**, and **`/api/icons`**.

---

## Project Structure

```text
src/
├── app/
│   ├── api/icons/
│   │   ├── route.ts              # JSON icon catalog API
│   │   └── [slug]/route.ts       # Dynamic SVG image API
│   ├── cdn/caw-icons.css/
│   │   └── route.ts              # Generated CDN CSS stylesheet
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── CdnDocsSection.tsx        # Developer CDN & API documentation
│   ├── IconInspectorModal.tsx    # Interactive preview, code tabs & SVG/PNG export
│   ├── IconsExplorer.tsx         # Main search, filters & icon grid
│   └── IconSvg.tsx               # Aspect-preserving SVG renderer
├── data/icons/                   # Icon definitions (currencies, bw-brands, general)
├── lib/icon-utils.ts             # SVG, HTML, FA, React & CDN CSS generators
└── types/icon.ts                 # TypeScript interfaces
```

---

## Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)

## License

MIT — Built by **CAW**.
