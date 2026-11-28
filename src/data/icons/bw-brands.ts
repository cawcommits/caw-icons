import { IconItem } from "@/types/icon";

/**
 * BW Brands & Partner Ecosystem Icons
 * Includes the pixel-accurate BizWave (BW) monogram + Empire, GH, Hotwheels Car Rental, Zone Tourism & BW product suite.
 */

// Exact pixel-accurate BizWave (BW) vector trace from the official 718x350 asset (viewBox="0 0 100 48.5")
const BW_EXACT_PATH = `
  <path fill-rule="evenodd" clip-rule="evenodd" d="M 0.48 0.76 Q 0.95 0.11 9.95 0.06 Q 18.94 0.01 21.54 0.34 Q 24.13 0.67 25.95 1.35 Q 27.76 2.04 29.09 2.95 Q 30.42 3.85 31.31 4.91 Q 32.2 5.96 32.76 7.21 Q 33.32 8.47 33.51 9.8 Q 33.7 11.14 33.47 12.44 Q 33.24 13.74 32.39 15.25 Q 31.53 16.77 30.34 17.8 Q 29.14 18.83 24.57 20.95 Q 20 23.07 14.5 23.27 Q 8.99 23.48 8.82 28.86 Q 8.66 34.24 9.36 34.8 Q 10.05 35.36 15.32 35.36 Q 20.59 35.36 21.94 35.03 Q 23.29 34.71 24.42 34.03 Q 25.55 33.35 26.23 32.08 Q 26.91 30.81 26.94 29.22 Q 26.96 27.63 26.46 26.6 Q 25.96 25.57 24.66 24.4 Q 23.35 23.23 26.88 21.66 Q 30.4 20.09 33.64 14.41 Q 36.88 8.74 38.17 7.81 Q 39.47 6.88 40.63 6.52 Q 41.8 6.15 43.46 6.14 Q 45.12 6.13 46.46 6.6 Q 47.8 7.07 49.33 8.46 Q 50.87 9.86 52.61 13.21 Q 54.34 16.57 57.15 12.78 Q 59.96 8.99 61.55 7.79 Q 63.14 6.6 64.3 6.38 Q 65.46 6.17 72.22 6.21 Q 78.99 6.24 79.28 6.49 Q 79.57 6.74 79.44 7.1 Q 79.31 7.45 76.5 9.79 Q 73.69 12.13 70.7 12.21 Q 67.71 12.28 67.11 12.52 Q 66.52 12.76 62.28 18.27 Q 58.05 23.79 58.33 25.35 Q 58.6 26.91 60.75 31.73 Q 62.9 36.54 64.23 37.44 Q 65.57 38.33 67.27 38.33 Q 68.97 38.33 69.82 37.79 Q 70.67 37.25 71.36 36.26 Q 72.04 35.27 79.65 22.83 Q 87.26 10.38 88.62 9.23 Q 89.98 8.08 91.53 7.55 Q 93.09 7.02 94.43 7.02 Q 95.77 7.02 96.42 7.2 Q 97.08 7.38 97.25 7.71 Q 97.42 8.04 87.66 24.16 Q 77.89 40.28 76.85 41.34 Q 75.82 42.39 74.1 43.33 Q 72.39 44.26 69.61 44.82 Q 66.83 45.38 64.92 45.23 Q 63.01 45.07 61.22 44.5 Q 59.42 43.92 57.78 42.78 Q 56.13 41.64 55.01 40.12 Q 53.88 38.6 50.25 29.7 Q 46.61 20.8 45 17.6 Q 43.38 14.4 42.36 15.75 Q 41.33 17.1 38.72 21.88 Q 36.12 26.65 35.41 30.39 Q 34.7 34.14 33.75 35.55 Q 32.79 36.97 31.8 37.79 Q 30.81 38.61 29.45 39.34 Q 28.1 40.08 25.32 40.78 Q 22.54 41.48 12.12 41.62 Q 1.69 41.76 1.06 41.55 Q 0.44 41.34 0.23 40.73 Q 0.01 40.11 0.01 20.75 Q 0.01 1.4 0.48 0.76 Z M 14.36 6.45 Q 9.53 6.47 9.09 7.13 Q 8.64 7.8 8.65 11.69 Q 8.66 15.58 8.99 16.08 Q 9.32 16.58 14.38 16.62 Q 19.44 16.66 21 16.27 Q 22.56 15.88 23.54 15.04 Q 24.51 14.2 24.77 12.42 Q 25.02 10.64 24.57 9.55 Q 24.13 8.47 23.53 7.95 Q 22.93 7.43 21.06 6.93 Q 19.2 6.43 14.36 6.45 Z" />
`;

// Single stylized golden 'e' petal repeated 6x around center (24,24) for Empire Emblem
const EMPIRE_PETAL = `
  <path d="M 24 3.4 C 28.6 3.4 31.8 6.6 31.8 10.6 C 31.8 14.4 28.6 17.5 24 17.5 C 20.6 17.5 17.8 15.2 17.4 12.1 L 28.9 10.8 C 28.4 7.7 26.4 5.9 23.6 5.9 C 20.6 5.9 18.4 8.0 18.4 10.8 C 18.4 13.7 20.8 15.8 24.2 15.8 C 26.4 15.8 28.2 14.9 29.4 13.5" fill="none" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" />
`;

// GH Monogram paths (viewBox="0 0 48 48")
const GH_MONOGRAM_PATHS = `
  <path d="M 38.8 13.2 A 17.8 17.8 0 1 0 41.8 24 H 21.5" fill="none" stroke-width="4.2" stroke-linecap="butt" />
  <rect x="16.4" y="15.2" width="3.8" height="17.6" rx="0.4" />
  <rect x="27.8" y="15.2" width="3.8" height="17.6" rx="0.4" />
  <rect x="21.5" y="21.9" width="20.3" height="4.2" rx="0.3" />
`;

export const BW_BRAND_ICONS: IconItem[] = [
  // === BIZWAVE (BW) OFFICIAL ===
  {
    slug: "bw-logo-color",
    name: "BizWave Logo (Color)",
    category: "bw-brands",
    tags: ["bw", "bizwave", "brand", "logo", "gradient", "official", "mark"],
    viewBox: "0 0 100 50",
    fillMode: "brand",
    meta: { featured: true, brandProduct: "BizWave" },
    svgContent: `
      <defs>
        <linearGradient id="bw-grad-exact" x1="0" y1="25" x2="100" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#005587" />
          <stop offset="42%" stop-color="#36A9E1" />
          <stop offset="62%" stop-color="#22A4DF" />
          <stop offset="100%" stop-color="#0A93D5" />
        </linearGradient>
      </defs>
      <g fill="url(#bw-grad-exact)">${BW_EXACT_PATH}</g>
    `,
  },
  {
    slug: "bw-logo",
    name: "BizWave Logo (Mono)",
    category: "bw-brands",
    tags: ["bw", "bizwave", "brand", "logo", "monochrome", "official"],
    viewBox: "0 0 100 50",
    fillMode: "fill",
    meta: { featured: true, brandProduct: "BizWave" },
    svgContent: BW_EXACT_PATH,
  },
  {
    slug: "bw-logo-badge",
    name: "BizWave App Badge",
    category: "bw-brands",
    tags: ["bw", "bizwave", "app", "badge", "icon", "square", "brand"],
    viewBox: "0 0 48 48",
    fillMode: "brand",
    meta: { brandProduct: "BizWave" },
    svgContent: `
      <defs>
        <linearGradient id="bw-badge-bg" x1="2" y1="2" x2="46" y2="46" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#00446E" />
          <stop offset="100%" stop-color="#0EA5E9" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="44" height="44" rx="11" fill="url(#bw-badge-bg)" />
      <g transform="translate(6.5, 15.2) scale(0.35)" fill="#FFFFFF">${BW_EXACT_PATH}</g>
    `,
  },

  // === EMPIRE EMBLEM (GOLD ROSETTE) ===
  {
    slug: "empire-emblem",
    name: "Empire Emblem (Gold)",
    category: "bw-brands",
    tags: ["empire", "emblem", "gold", "rosette", "circle", "bw", "brand", "real estate"],
    viewBox: "0 0 48 48",
    fillMode: "brand",
    meta: { featured: true, brandProduct: "Empire Developments" },
    svgContent: `
      <defs>
        <linearGradient id="emp-gold" x1="4" y1="24" x2="44" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#B07A44" />
          <stop offset="55%" stop-color="#D4A366" />
          <stop offset="100%" stop-color="#FCE498" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="21" fill="none" stroke="url(#emp-gold)" stroke-width="1.9" />
      <g stroke="url(#emp-gold)">
        <g transform="rotate(0 24 24)">${EMPIRE_PETAL}</g>
        <g transform="rotate(60 24 24)">${EMPIRE_PETAL}</g>
        <g transform="rotate(120 24 24)">${EMPIRE_PETAL}</g>
        <g transform="rotate(180 24 24)">${EMPIRE_PETAL}</g>
        <g transform="rotate(240 24 24)">${EMPIRE_PETAL}</g>
        <g transform="rotate(300 24 24)">${EMPIRE_PETAL}</g>
      </g>
    `,
  },
  {
    slug: "empire-emblem-mono",
    name: "Empire Emblem (Mono)",
    category: "bw-brands",
    tags: ["empire", "emblem", "mono", "rosette", "circle", "bw", "brand"],
    viewBox: "0 0 48 48",
    fillMode: "stroke",
    meta: { brandProduct: "Empire Developments" },
    svgContent: `
      <circle cx="24" cy="24" r="21" stroke-width="1.9" />
      <g transform="rotate(0 24 24)">${EMPIRE_PETAL}</g>
      <g transform="rotate(60 24 24)">${EMPIRE_PETAL}</g>
      <g transform="rotate(120 24 24)">${EMPIRE_PETAL}</g>
      <g transform="rotate(180 24 24)">${EMPIRE_PETAL}</g>
      <g transform="rotate(240 24 24)">${EMPIRE_PETAL}</g>
      <g transform="rotate(300 24 24)">${EMPIRE_PETAL}</g>
    `,
  },

  // === EMPIRE DEVELOPMENTS WORDMARK ===
  {
    slug: "empire-developments",
    name: "Empire Developments",
    category: "bw-brands",
    tags: ["empire", "developments", "real estate", "wordmark", "bw", "brand", "dubai"],
    viewBox: "0 0 128 52",
    fillMode: "brand",
    meta: { featured: true, brandProduct: "Empire Developments" },
    svgContent: `
      <defs>
        <linearGradient id="emp-line" x1="4" y1="0" x2="124" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FBE094" />
          <stop offset="50%" stop-color="#D4A366" />
          <stop offset="100%" stop-color="#A87442" />
        </linearGradient>
      </defs>
      <text x="64" y="23" text-anchor="middle" fill="#111827" font-family="Georgia, 'Times New Roman', serif" font-size="22" font-weight="500" letter-spacing="2.2">EMPIRE</text>
      <rect x="6" y="29" width="116" height="1.4" fill="url(#emp-line)" />
      <text x="64" y="44" text-anchor="middle" fill="#111827" font-family="Georgia, 'Times New Roman', serif" font-size="11.2" font-weight="400" letter-spacing="2.1">DEVELOPMENTS</text>
    `,
  },

  // === GH MONOGRAM ===
  {
    slug: "gh-logo",
    name: "GH Monogram (Gold)",
    category: "bw-brands",
    tags: ["gh", "monogram", "gold", "circle", "bw", "brand", "luxury"],
    viewBox: "0 0 48 48",
    fillMode: "brand",
    meta: { featured: true, brandProduct: "GH" },
    svgContent: `
      <defs>
        <linearGradient id="gh-gold" x1="6" y1="40" x2="42" y2="8" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#B07A44" />
          <stop offset="50%" stop-color="#D6A569" />
          <stop offset="100%" stop-color="#FCE498" />
        </linearGradient>
      </defs>
      <g fill="url(#gh-gold)" stroke="url(#gh-gold)">${GH_MONOGRAM_PATHS}</g>
    `,
  },
  {
    slug: "gh-logo-mono",
    name: "GH Monogram (Mono)",
    category: "bw-brands",
    tags: ["gh", "monogram", "mono", "circle", "bw", "brand"],
    viewBox: "0 0 48 48",
    fillMode: "fill",
    meta: { brandProduct: "GH" },
    svgContent: `
      <g fill="currentColor" stroke="currentColor">${GH_MONOGRAM_PATHS}</g>
    `,
  },

  // === HOTWHEELS CAR RENTAL ===
  {
    slug: "hotwheels-car-rental",
    name: "Hotwheels Car Rental",
    category: "bw-brands",
    tags: ["hotwheels", "car", "rental", "auto", "automotive", "bw", "brand", "dubai"],
    viewBox: "0 0 160 64",
    fillMode: "brand",
    meta: { featured: true, brandProduct: "Hotwheels Car Rental" },
    svgContent: `
      <defs>
        <linearGradient id="hw-flame" x1="4" y1="16" x2="68" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FACC15" />
          <stop offset="45%" stop-color="#F97316" />
          <stop offset="100%" stop-color="#EF4444" />
        </linearGradient>
      </defs>
      <!-- Sports car roofline silhouette -->
      <path d="M 10 15.8 C 28 10.2 46 4.5 64 4.5 C 82 4.5 95 11.2 108 15.5 C 123 16.8 142 19.5 154 25.5 C 143 21.5 125 19.2 106 18.0 C 92 14.0 80 7.8 63 7.8 C 48 7.8 38 11.4 31 14.0 C 43 16.4 61 17.5 76 17.8 C 54 18.2 28 17.5 10 15.8 Z" fill="#111827" />
      <!-- Orange-yellow speed streak -->
      <path d="M 4 11.2 C 6.5 14.5 10 17.0 20 17.8 C 36 18.8 55 19.2 68 22.2 C 50 21.5 31 22.5 15 21.2 C 8 20.5 4.8 17.8 4 11.2 Z" fill="url(#hw-flame)" />
      <!-- Flame trails behind O wheel -->
      <path d="M 13 28.8 C 18 29.6 22 30.8 25.5 30.0 L 25 34.4 C 21 34.0 16.5 32.5 13 28.8 Z" fill="url(#hw-flame)" />
      <path d="M 17 36.5 C 20.5 36.5 23.2 37.0 25.2 36.3 L 25.6 40.0 C 21.8 39.8 18.8 38.4 17 36.5 Z" fill="url(#hw-flame)" />
      <!-- HOTWHEELS wordmark with alloy wheel as O -->
      <text x="5" y="42.5" fill="#111827" font-family="Arial, Helvetica, sans-serif" font-size="20.5" font-weight="800">H</text>
      <g transform="translate(30.5, 35.2)">
        <circle cx="0" cy="0" r="7.2" fill="#111827" />
        <circle cx="0" cy="0" r="5.4" fill="#E5E7EB" />
        <circle cx="0" cy="0" r="1.6" fill="#111827" />
        <path d="M 0 -5.4 V 5.4 M -5.4 0 H 5.4 M -3.8 -3.8 L 3.8 3.8 M -3.8 3.8 L 3.8 -3.8" stroke="#111827" stroke-width="1" />
      </g>
      <text x="40" y="42.5" fill="#111827" font-family="Arial, Helvetica, sans-serif" font-size="20.5" font-weight="800" letter-spacing="0.4">TWHEELS</text>
      <text x="6" y="57.5" fill="#374151" font-family="Arial, Helvetica, sans-serif" font-size="13.5" font-weight="300" letter-spacing="2.2">CAR RENTAL</text>
    `,
  },

  // === ZONE TOURISM ===
  {
    slug: "zone-tourism",
    name: "Zone Tourism",
    category: "bw-brands",
    tags: ["zone", "tourism", "travel", "tours", "agency", "globe", "bw", "brand"],
    viewBox: "0 0 128 58",
    fillMode: "brand",
    meta: { featured: true, brandProduct: "Zone Tourism" },
    svgContent: `
      <defs>
        <radialGradient id="zt-globe" cx="45%" cy="35%" r="60%">
          <stop offset="0%" stop-color="#38BDF8" />
          <stop offset="55%" stop-color="#0284C7" />
          <stop offset="100%" stop-color="#0C4A6E" />
        </radialGradient>
        <linearGradient id="zt-blue" x1="55" y1="12" x2="122" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#0EA5E9" />
          <stop offset="100%" stop-color="#0284C7" />
        </linearGradient>
      </defs>
      <!-- Globe -->
      <circle cx="82" cy="16.5" r="13.5" fill="url(#zt-globe)" />
      <path d="M 73 10 C 76 8 80 10 81 13 C 82 15 79 18 76 17 C 74 16 71 13 73 10 Z M 85 9 C 89 9 93 12 92 16 C 91 19 88 19 86 16 C 85 14 83 10 85 9 Z M 76 21 C 79 20 83 22 83 26 C 80 28 76 26 76 21 Z" fill="#FFFFFF" fill-opacity="0.88" />
      <!-- Silver inner swoosh -->
      <path d="M 60 15.5 C 94 16.5 117 25 115 39 C 113 48 96 53 74 54 C 95 50 108 44 109 36 C 110 26 91 19 60 15.5 Z" fill="#9CA3AF" />
      <!-- Outer cyan swooshes -->
      <path d="M 55 15 C 94 14.5 123 22 122 36 C 121 46 105 52 84 54 C 103 49 115 43 116 35 C 117 24 92 17 55 15 Z" fill="url(#zt-blue)" />
      <path d="M 52 16.2 C 88 18 110 26 108 38 C 106 47 89 53 64 55 C 86 50 101 44 102 36 C 103 26 84 19.5 52 16.2 Z" fill="#0EA5E9" />
      <!-- ZONE Tourism wordmark -->
      <text x="6" y="38" fill="#0EA5E9" font-family="Arial, Helvetica, sans-serif" font-size="18.5" font-weight="900" font-style="italic" letter-spacing="0.4">ZONE</text>
      <text x="58" y="38" fill="#FFFFFF" stroke="#0284C7" stroke-width="0.9" font-family="Arial, Helvetica, sans-serif" font-size="12.5" font-weight="800" font-style="italic">Tourism</text>
      <text x="24" y="48.5" fill="#111827" font-family="Arial, Helvetica, sans-serif" font-size="6.8" font-weight="700" font-style="italic" letter-spacing="0.3">Tours &amp; Travels Agency</text>
    `,
  },

  // === BW PRODUCT ECOSYSTEM ===
  {
    slug: "bw-pay",
    name: "BizWave Pay",
    category: "bw-brands",
    tags: ["bw", "bizwave", "pay", "payment", "wallet", "card", "fintech"],
    fillMode: "brand",
    meta: { brandProduct: "BizWave Pay" },
    svgContent: `
      <defs>
        <linearGradient id="bw-pay-grad" x1="2" y1="4" x2="22" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#0369A1" />
          <stop offset="100%" stop-color="#06B6D4" />
        </linearGradient>
      </defs>
      <rect x="2" y="4.5" width="20" height="15" rx="3" fill="url(#bw-pay-grad)" />
      <path d="M2 9.2H22" stroke="#FFFFFF" stroke-width="1.6" stroke-opacity="0.35" />
      <path d="M5.5 14.5C7 12.2 8.5 12.2 9.8 14.5C11.1 16.8 12.6 16.8 14.2 14.2C15.1 12.7 16.4 12.5 18.2 13.8" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
    `,
  },
  {
    slug: "bw-commerce",
    name: "BizWave Commerce",
    category: "bw-brands",
    tags: ["bw", "bizwave", "commerce", "store", "shop", "ecommerce", "retail"],
    fillMode: "brand",
    meta: { brandProduct: "BizWave Commerce" },
    svgContent: `
      <defs>
        <linearGradient id="bw-com-grad" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#005288" />
          <stop offset="100%" stop-color="#38BDF8" />
        </linearGradient>
      </defs>
      <path d="M6 8H18L19.2 19.5C19.3 20.3 18.65 21 17.85 21H6.15C5.35 21 4.7 20.3 4.8 19.5L6 8Z" fill="url(#bw-com-grad)" />
      <path d="M8.5 8V6.5C8.5 4.57 10.07 3 12 3C13.93 3 15.5 4.57 15.5 6.5V8" stroke="#005288" stroke-width="1.8" stroke-linecap="round" />
      <path d="M8 14.2C9.2 12.5 10.5 12.5 11.6 14.2C12.7 15.9 14 15.9 16 13.5" stroke="#FFFFFF" stroke-width="1.7" stroke-linecap="round" />
    `,
  },
  {
    slug: "bw-cloud",
    name: "BizWave Cloud",
    category: "bw-brands",
    tags: ["bw", "bizwave", "cloud", "hosting", "server", "saas"],
    fillMode: "brand",
    meta: { brandProduct: "BizWave Cloud" },
    svgContent: `
      <defs>
        <linearGradient id="bw-cloud-grad" x1="2" y1="6" x2="22" y2="19" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#004C7A" />
          <stop offset="100%" stop-color="#0EA5E9" />
        </linearGradient>
      </defs>
      <path d="M6.8 18.5H17.6C19.9 18.5 21.8 16.7 21.8 14.4C21.8 12.3 20.2 10.6 18.2 10.3C17.6 7.3 15 5 11.8 5C8.5 5 5.8 7.5 5.4 10.7C3.6 11.2 2.2 12.8 2.2 14.8C2.2 16.9 4.2 18.5 6.8 18.5Z" fill="url(#bw-cloud-grad)" />
      <path d="M7.5 13.8C8.8 11.9 10.2 11.9 11.4 13.8C12.6 15.7 14 15.7 16.2 13" stroke="#FFFFFF" stroke-width="1.7" stroke-linecap="round" />
    `,
  },
  {
    slug: "bw-erp",
    name: "BizWave ERP",
    category: "bw-brands",
    tags: ["bw", "bizwave", "erp", "enterprise", "modules", "business", "suite"],
    fillMode: "brand",
    meta: { brandProduct: "BizWave ERP" },
    svgContent: `
      <defs>
        <linearGradient id="bw-erp-grad" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#004C7A" />
          <stop offset="100%" stop-color="#0EA5E9" />
        </linearGradient>
      </defs>
      <rect x="3" y="3" width="8" height="8" rx="2" fill="url(#bw-erp-grad)" />
      <rect x="13" y="3" width="8" height="8" rx="2" fill="#38BDF8" />
      <rect x="3" y="13" width="8" height="8" rx="2" fill="#0284C7" />
      <rect x="13" y="13" width="8" height="8" rx="2" fill="url(#bw-erp-grad)" />
      <path d="M6 12H18" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" stroke-opacity="0.5" />
    `,
  },
];
