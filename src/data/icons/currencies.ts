import { IconItem } from "@/types/icon";

/**
 * Global Currencies Icon Pack
 * Highlights the official 2025 Saudi Riyal symbol (U+20C1 / SAMA),
 * new UAE Dirham symbol, GCC, South Asian, Major Global & Crypto currencies.
 */
export const CURRENCY_ICONS: IconItem[] = [
  // === SAUDI RIYAL (FEATURED) ===
  {
    slug: "saudi-riyal",
    name: "Saudi Riyal (Official)",
    category: "currencies",
    tags: ["sar", "saudi", "riyal", "ksa", "sama", "official", "2025", "currency", "money", "arabia"],
    fillMode: "stroke",
    meta: {
      iso: "SAR",
      symbol: "⃁",
      country: "Saudi Arabia",
      unicode: "U+20C1",
      featured: true,
    },
    svgContent: `
      <path d="M4.2 18.7L9.35 17.55C10.05 17.4 10.55 16.8 10.55 16.1V3.8" />
      <path d="M14.35 4.75V16.05L20.05 14.85" />
      <path d="M5.1 14.05L20.05 10.95" />
      <path d="M13.7 20.05L20.05 18.75" />
    `,
  },
  {
    slug: "saudi-riyal-bold",
    name: "Saudi Riyal (Bold)",
    category: "currencies",
    tags: ["sar", "saudi", "riyal", "ksa", "sama", "bold", "heavy", "currency"],
    fillMode: "stroke",
    meta: {
      iso: "SAR",
      symbol: "⃁",
      country: "Saudi Arabia",
      unicode: "U+20C1",
      featured: true,
    },
    svgContent: `
      <path d="M4.2 18.7L9.35 17.55C10.05 17.4 10.55 16.8 10.55 16.1V3.8" stroke-width="2.4" />
      <path d="M14.35 4.75V16.05L20.05 14.85" stroke-width="2.4" />
      <path d="M5.1 14.05L20.05 10.95" stroke-width="2.4" />
      <path d="M13.7 20.05L20.05 18.75" stroke-width="2.4" />
    `,
  },
  {
    slug: "saudi-riyal-circle",
    name: "Saudi Riyal Circle",
    category: "currencies",
    tags: ["sar", "saudi", "riyal", "coin", "circle", "badge", "ksa", "currency"],
    fillMode: "stroke",
    meta: {
      iso: "SAR",
      symbol: "⃁",
      country: "Saudi Arabia",
      unicode: "U+20C1",
      featured: true,
    },
    svgContent: `
      <circle cx="12" cy="12" r="9.75" />
      <g transform="translate(3.4, 3.4) scale(0.71)">
        <path d="M4.2 18.7L9.35 17.55C10.05 17.4 10.55 16.8 10.55 16.1V3.8" stroke-width="2.2" />
        <path d="M14.35 4.75V16.05L20.05 14.85" stroke-width="2.2" />
        <path d="M5.1 14.05L20.05 10.95" stroke-width="2.2" />
        <path d="M13.7 20.05L20.05 18.75" stroke-width="2.2" />
      </g>
    `,
  },
  {
    slug: "saudi-riyal-square",
    name: "Saudi Riyal Badge",
    category: "currencies",
    tags: ["sar", "saudi", "riyal", "square", "badge", "ksa", "currency"],
    fillMode: "stroke",
    meta: {
      iso: "SAR",
      symbol: "⃁",
      country: "Saudi Arabia",
      unicode: "U+20C1",
    },
    svgContent: `
      <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" />
      <g transform="translate(3.7, 3.7) scale(0.69)">
        <path d="M4.2 18.7L9.35 17.55C10.05 17.4 10.55 16.8 10.55 16.1V3.8" stroke-width="2.2" />
        <path d="M14.35 4.75V16.05L20.05 14.85" stroke-width="2.2" />
        <path d="M5.1 14.05L20.05 10.95" stroke-width="2.2" />
        <path d="M13.7 20.05L20.05 18.75" stroke-width="2.2" />
      </g>
    `,
  },

  // === GCC & MIDDLE EAST ===
  {
    slug: "uae-dirham",
    name: "UAE Dirham (Official)",
    category: "currencies",
    tags: ["aed", "uae", "dirham", "dubai", "emirates", "gcc", "currency"],
    fillMode: "stroke",
    meta: { iso: "AED", symbol: "D=", country: "United Arab Emirates", featured: true },
    svgContent: `
      <path d="M7.5 4.5V19.5H12.2C16.2 19.5 19 16.5 19 12C19 7.5 16.2 4.5 12.2 4.5H7.5Z" />
      <path d="M4.5 10.2H18.5" />
      <path d="M4.5 13.8H18.5" />
    `,
  },
  {
    slug: "uae-dirham-circle",
    name: "UAE Dirham Circle",
    category: "currencies",
    tags: ["aed", "uae", "dirham", "coin", "circle", "gcc", "currency"],
    fillMode: "stroke",
    meta: { iso: "AED", symbol: "D=", country: "United Arab Emirates" },
    svgContent: `
      <circle cx="12" cy="12" r="9.75" />
      <path d="M9.2 7.5V16.5H12.2C14.7 16.5 16.4 14.6 16.4 12C16.4 9.4 14.7 7.5 12.2 7.5H9.2Z" />
      <path d="M7 10.8H16" />
      <path d="M7 13.2H16" />
    `,
  },
  {
    slug: "qatari-riyal",
    name: "Qatari Riyal",
    category: "currencies",
    tags: ["qar", "qatar", "riyal", "gcc", "doha", "currency"],
    fillMode: "stroke",
    meta: { iso: "QAR", symbol: "QR", country: "Qatar" },
    svgContent: `
      <circle cx="7.5" cy="11.5" r="4.5" />
      <path d="M9.5 14L12 17" />
      <path d="M14.5 16.5V7H18C19.65 7 20.8 8.05 20.8 9.6C20.8 11.15 19.65 12.2 18 12.2H14.5" />
      <path d="M17.8 12.2L20.8 16.5" />
    `,
  },
  {
    slug: "kuwaiti-dinar",
    name: "Kuwaiti Dinar",
    category: "currencies",
    tags: ["kwd", "kuwait", "dinar", "gcc", "currency"],
    fillMode: "stroke",
    meta: { iso: "KWD", symbol: "KD", country: "Kuwait" },
    svgContent: `
      <path d="M4.5 6.5V17.5" />
      <path d="M10.2 6.5L4.8 12L10.5 17.5" />
      <path d="M13.5 6.5V17.5H16.5C19.2 17.5 21 15.3 21 12C21 8.7 19.2 6.5 16.5 6.5H13.5Z" />
    `,
  },
  {
    slug: "bahraini-dinar",
    name: "Bahraini Dinar",
    category: "currencies",
    tags: ["bhd", "bahrain", "dinar", "gcc", "currency"],
    fillMode: "stroke",
    meta: { iso: "BHD", symbol: "BD", country: "Bahrain" },
    svgContent: `
      <path d="M4 6.5V17.5H8C9.6 17.5 10.7 16.4 10.7 14.8C10.7 13.3 9.7 12.2 8.2 12H4" />
      <path d="M4 6.5H7.6C9.1 6.5 10.1 7.5 10.1 9C10.1 10.5 9.1 11.8 7.6 12" />
      <path d="M13.8 6.5V17.5H16.6C19.2 17.5 20.8 15.3 20.8 12C20.8 8.7 19.2 6.5 16.6 6.5H13.8Z" />
    `,
  },
  {
    slug: "omani-rial",
    name: "Omani Rial",
    category: "currencies",
    tags: ["omr", "oman", "rial", "gcc", "muscat", "currency"],
    fillMode: "stroke",
    meta: { iso: "OMR", symbol: "RO", country: "Oman" },
    svgContent: `
      <path d="M4 17V7H7.8C9.5 7 10.6 8.1 10.6 9.7C10.6 11.3 9.5 12.3 7.8 12.3H4" />
      <path d="M7.6 12.3L10.6 17" />
      <ellipse cx="16.8" cy="12" rx="3.8" ry="5" />
    `,
  },
  {
    slug: "egyptian-pound",
    name: "Egyptian Pound",
    category: "currencies",
    tags: ["egp", "egypt", "pound", "cairo", "currency"],
    fillMode: "stroke",
    meta: { iso: "EGP", symbol: "E£", country: "Egypt" },
    svgContent: `
      <path d="M9.5 7H4.5V17H9.5" />
      <path d="M4.5 12H8.8" />
      <path d="M19.5 8.5C19.5 6.8 18.2 5.8 16.7 5.8C15 5.8 13.8 7 13.8 8.8V14.2C13.8 15.8 13.1 17 12 17.5H20" />
      <path d="M12.2 12.2H17.8" />
    `,
  },

  // === MAJOR GLOBAL CURRENCIES ===
  {
    slug: "us-dollar",
    name: "US Dollar",
    category: "currencies",
    tags: ["usd", "dollar", "usa", "america", "money", "cash", "currency"],
    fillMode: "stroke",
    meta: { iso: "USD", symbol: "$", country: "United States", unicode: "U+0024", featured: true },
    svgContent: `
      <path d="M12 2.5V21.5" />
      <path d="M16.8 7.2C16.8 5.2 14.8 4 12 4C9.2 4 7.2 5.4 7.2 7.5C7.2 9.6 8.9 10.8 12 11.6C15.1 12.4 17 13.6 17 16C17 18.3 14.8 19.8 12 19.8C9 19.8 7 18.4 7 16.2" />
    `,
  },
  {
    slug: "us-dollar-circle",
    name: "US Dollar Coin",
    category: "currencies",
    tags: ["usd", "dollar", "coin", "circle", "money", "currency"],
    fillMode: "stroke",
    meta: { iso: "USD", symbol: "$", country: "United States" },
    svgContent: `
      <circle cx="12" cy="12" r="9.75" />
      <path d="M12 6.5V17.5" />
      <path d="M15 9.2C15 7.9 13.7 7.2 12 7.2C10.3 7.2 9 8.1 9 9.5C9 10.9 10.2 11.5 12 12C13.8 12.5 15 13.2 15 14.7C15 16.1 13.7 16.9 12 16.9C10.2 16.9 9 16 9 14.8" />
    `,
  },
  {
    slug: "euro",
    name: "Euro",
    category: "currencies",
    tags: ["eur", "euro", "europe", "eu", "currency"],
    fillMode: "stroke",
    meta: { iso: "EUR", symbol: "€", country: "European Union", unicode: "U+20AC", featured: true },
    svgContent: `
      <path d="M17.8 6.8C16.4 5.1 14.4 4.2 12.2 4.2C8.1 4.2 5.2 7.5 5.2 12C5.2 16.5 8.1 19.8 12.2 19.8C14.4 19.8 16.4 18.9 17.8 17.2" />
      <path d="M3.5 10H14.5" />
      <path d="M3.5 14H14.5" />
    `,
  },
  {
    slug: "british-pound",
    name: "British Pound",
    category: "currencies",
    tags: ["gbp", "pound", "sterling", "uk", "britain", "currency"],
    fillMode: "stroke",
    meta: { iso: "GBP", symbol: "£", country: "United Kingdom", unicode: "U+00A3", featured: true },
    svgContent: `
      <path d="M17.2 7.8C17.2 5.5 15.4 4 13 4C10.4 4 8.8 5.7 8.8 8.3V15.5C8.8 17.4 7.8 18.8 6.2 19.5H18" />
      <path d="M6.2 12.2H14.8" />
    `,
  },
  {
    slug: "japanese-yen",
    name: "Japanese Yen",
    category: "currencies",
    tags: ["jpy", "yen", "japan", "currency"],
    fillMode: "stroke",
    meta: { iso: "JPY", symbol: "¥", country: "Japan", unicode: "U+00A5", featured: true },
    svgContent: `
      <path d="M6.2 4.5L12 12.2L17.8 4.5" />
      <path d="M12 12.2V19.8" />
      <path d="M7.2 13.2H16.8" />
      <path d="M7.2 16.5H16.8" />
    `,
  },
  {
    slug: "chinese-yuan",
    name: "Chinese Yuan (CNY)",
    category: "currencies",
    tags: ["cny", "rmb", "yuan", "renminbi", "china", "currency"],
    fillMode: "stroke",
    meta: { iso: "CNY", symbol: "¥", country: "China", unicode: "U+00A5" },
    svgContent: `
      <path d="M6.5 4.5L12 11.8L17.5 4.5" />
      <path d="M12 11.8V19.8" />
      <path d="M7 14H17" />
    `,
  },
  {
    slug: "swiss-franc",
    name: "Swiss Franc",
    category: "currencies",
    tags: ["chf", "franc", "switzerland", "swiss", "currency"],
    fillMode: "stroke",
    meta: { iso: "CHF", symbol: "₣", country: "Switzerland", unicode: "U+20A3" },
    svgContent: `
      <path d="M16.8 4.5H8.5V19.5" />
      <path d="M8.5 11.2H15.5" />
      <path d="M6.2 15.8H13.5" />
    `,
  },
  {
    slug: "canadian-dollar",
    name: "Canadian Dollar",
    category: "currencies",
    tags: ["cad", "canada", "dollar", "currency"],
    fillMode: "stroke",
    meta: { iso: "CAD", symbol: "C$", country: "Canada" },
    svgContent: `
      <path d="M9.8 8.2C9.1 7.3 8.1 6.8 7 6.8C4.8 6.8 3.5 8.8 3.5 12C3.5 15.2 4.8 17.2 7 17.2C8.1 17.2 9.1 16.7 9.8 15.8" />
      <path d="M16.8 5.2V18.8" />
      <path d="M19.8 8.8C19.8 7.5 18.5 6.8 16.8 6.8C15 6.8 13.8 7.7 13.8 9.1C13.8 10.6 15 11.3 16.8 11.9C18.6 12.5 20 13.2 20 14.9C20 16.4 18.6 17.3 16.8 17.3C14.9 17.3 13.6 16.4 13.6 15" />
    `,
  },
  {
    slug: "australian-dollar",
    name: "Australian Dollar",
    category: "currencies",
    tags: ["aud", "australia", "dollar", "currency"],
    fillMode: "stroke",
    meta: { iso: "AUD", symbol: "A$", country: "Australia" },
    svgContent: `
      <path d="M3.5 17.2L6.8 6.8L10.1 17.2" />
      <path d="M4.6 14H9" />
      <path d="M16.8 5.2V18.8" />
      <path d="M19.8 8.8C19.8 7.5 18.5 6.8 16.8 6.8C15 6.8 13.8 7.7 13.8 9.1C13.8 10.6 15 11.3 16.8 11.9C18.6 12.5 20 13.2 20 14.9C20 16.4 18.6 17.3 16.8 17.3C14.9 17.3 13.6 16.4 13.6 15" />
    `,
  },

  // === SOUTH & SOUTHEAST ASIA ===
  {
    slug: "pakistani-rupee",
    name: "Pakistani Rupee",
    category: "currencies",
    tags: ["pkr", "pakistan", "rupee", "rs", "currency"],
    fillMode: "stroke",
    meta: { iso: "PKR", symbol: "₨", country: "Pakistan", unicode: "U+20A8", featured: true },
    svgContent: `
      <path d="M4.2 17.5V6.2H8.4C10.3 6.2 11.6 7.4 11.6 9.2C11.6 11 10.3 12.2 8.4 12.2H4.2" />
      <path d="M8.2 12.2L11.8 17.5" />
      <path d="M19.5 11.4C19.5 10.4 18.5 9.8 17.1 9.8C15.6 9.8 14.6 10.5 14.6 11.6C14.6 12.7 15.6 13.2 17.1 13.7C18.6 14.2 19.7 14.8 19.7 16C19.7 17.2 18.5 17.9 17 17.9C15.4 17.9 14.4 17.2 14.4 16.1" />
    `,
  },
  {
    slug: "indian-rupee",
    name: "Indian Rupee",
    category: "currencies",
    tags: ["inr", "india", "rupee", "currency"],
    fillMode: "stroke",
    meta: { iso: "INR", symbol: "₹", country: "India", unicode: "U+20B9", featured: true },
    svgContent: `
      <path d="M6.5 4.8H17.5" />
      <path d="M6.5 9.2H17.5" />
      <path d="M9.5 4.8C12.8 4.8 14.5 6.6 14.5 9.2C14.5 11.8 12.5 13.5 9.2 13.5H7L15 19.5" />
    `,
  },
  {
    slug: "bangladeshi-taka",
    name: "Bangladeshi Taka",
    category: "currencies",
    tags: ["bdt", "bangladesh", "taka", "currency"],
    fillMode: "stroke",
    meta: { iso: "BDT", symbol: "৳", country: "Bangladesh", unicode: "U+09F3" },
    svgContent: `
      <path d="M6.5 6.8C6.5 5.4 7.6 4.5 9 4.5C10.5 4.5 11.5 5.6 11.5 7.2V15.5C11.5 18 13.2 19.5 15.5 19.5C17.8 19.5 19.2 17.9 19.2 15.8C19.2 13.8 17.9 12.5 16.2 12.5C14.8 12.5 13.8 13.4 13.8 14.6" />
      <path d="M7.5 10.5H15.8" />
    `,
  },
  {
    slug: "thai-baht",
    name: "Thai Baht",
    category: "currencies",
    tags: ["thb", "thailand", "baht", "currency"],
    fillMode: "stroke",
    meta: { iso: "THB", symbol: "฿", country: "Thailand", unicode: "U+0E3F" },
    svgContent: `
      <path d="M11.5 2.8V21.2" />
      <path d="M7.2 5.2H13.5C15.7 5.2 17.2 6.6 17.2 8.5C17.2 10.3 15.8 11.6 13.8 11.8H7.2V5.2Z" />
      <path d="M7.2 11.8H14.4C16.6 11.8 18.2 13.3 18.2 15.3C18.2 17.3 16.6 18.8 14.4 18.8H7.2V11.8Z" />
    `,
  },
  {
    slug: "philippine-peso",
    name: "Philippine Peso",
    category: "currencies",
    tags: ["php", "philippines", "peso", "currency"],
    fillMode: "stroke",
    meta: { iso: "PHP", symbol: "₱", country: "Philippines", unicode: "U+20B1" },
    svgContent: `
      <path d="M7.8 19.5V4.8H13.4C16.1 4.8 17.8 6.5 17.8 9C17.8 11.5 16.1 13.2 13.4 13.2H7.8" />
      <path d="M5.2 7.8H19" />
      <path d="M5.2 10.5H19" />
    `,
  },
  {
    slug: "vietnamese-dong",
    name: "Vietnamese Dong",
    category: "currencies",
    tags: ["vnd", "vietnam", "dong", "currency"],
    fillMode: "stroke",
    meta: { iso: "VND", symbol: "₫", country: "Vietnam", unicode: "U+20AB" },
    svgContent: `
      <circle cx="11" cy="13.5" r="4" />
      <path d="M15 4V17.5" />
      <path d="M11.8 6.5H18" />
      <path d="M6.5 20.2H17.5" />
    `,
  },
  {
    slug: "malaysian-ringgit",
    name: "Malaysian Ringgit",
    category: "currencies",
    tags: ["myr", "malaysia", "ringgit", "rm", "currency"],
    fillMode: "stroke",
    meta: { iso: "MYR", symbol: "RM", country: "Malaysia" },
    svgContent: `
      <path d="M3.5 17.2V6.8H7.2C8.8 6.8 9.8 7.8 9.8 9.4C9.8 11 8.8 12 7.2 12H3.5" />
      <path d="M7.1 12L9.8 17.2" />
      <path d="M12.5 17.2V6.8L16.5 13.5L20.5 6.8V17.2" />
    `,
  },
  {
    slug: "indonesian-rupiah",
    name: "Indonesian Rupiah",
    category: "currencies",
    tags: ["idr", "indonesia", "rupiah", "rp", "currency"],
    fillMode: "stroke",
    meta: { iso: "IDR", symbol: "Rp", country: "Indonesia" },
    svgContent: `
      <path d="M4 17V6.5H8C9.8 6.5 11 7.7 11 9.5C11 11.3 9.8 12.4 8 12.4H4" />
      <path d="M7.8 12.4L11 17" />
      <path d="M14 19.5V10.5H17.4C19.2 10.5 20.4 11.7 20.4 13.4C20.4 15.1 19.2 16.3 17.4 16.3H14" />
    `,
  },

  // === EUROPE, ASIA, AMERICAS & AFRICA ===
  {
    slug: "turkish-lira",
    name: "Turkish Lira",
    category: "currencies",
    tags: ["try", "turkey", "turkiye", "lira", "currency"],
    fillMode: "stroke",
    meta: { iso: "TRY", symbol: "₺", country: "Turkey", unicode: "U+20BA", featured: true },
    svgContent: `
      <path d="M9.5 4V19.5C14.2 19.5 17.5 16.6 17.5 12" />
      <path d="M6.2 9.5L15.2 6.8" />
      <path d="M6.2 13.2L15.2 10.5" />
    `,
  },
  {
    slug: "south-korean-won",
    name: "South Korean Won",
    category: "currencies",
    tags: ["krw", "korea", "won", "currency"],
    fillMode: "stroke",
    meta: { iso: "KRW", symbol: "₩", country: "South Korea", unicode: "U+20A9" },
    svgContent: `
      <path d="M4.2 5.2L7.8 18.8L12 7.5L16.2 18.8L19.8 5.2" />
      <path d="M3.2 10.8H20.8" />
      <path d="M3.2 14.2H20.8" />
    `,
  },
  {
    slug: "russian-ruble",
    name: "Russian Ruble",
    category: "currencies",
    tags: ["rub", "russia", "ruble", "currency"],
    fillMode: "stroke",
    meta: { iso: "RUB", symbol: "₽", country: "Russia", unicode: "U+20BD" },
    svgContent: `
      <path d="M8.5 19.5V4.5H14C16.6 4.5 18.2 6.2 18.2 8.7C18.2 11.2 16.6 12.8 14 12.8H6" />
      <path d="M6 16H14.5" />
    `,
  },
  {
    slug: "brazilian-real",
    name: "Brazilian Real",
    category: "currencies",
    tags: ["brl", "brazil", "real", "currency"],
    fillMode: "stroke",
    meta: { iso: "BRL", symbol: "R$", country: "Brazil" },
    svgContent: `
      <path d="M3.5 17.2V6.8H7.2C8.8 6.8 9.8 7.8 9.8 9.4C9.8 11 8.8 12 7.2 12H3.5" />
      <path d="M7.1 12L9.8 17.2" />
      <path d="M16.8 5.2V18.8" />
      <path d="M19.8 8.8C19.8 7.5 18.5 6.8 16.8 6.8C15 6.8 13.8 7.7 13.8 9.1C13.8 10.6 15 11.3 16.8 11.9C18.6 12.5 20 13.2 20 14.9C20 16.4 18.6 17.3 16.8 17.3C14.9 17.3 13.6 16.4 13.6 15" />
    `,
  },
  {
    slug: "nigerian-naira",
    name: "Nigerian Naira",
    category: "currencies",
    tags: ["ngn", "nigeria", "naira", "africa", "currency"],
    fillMode: "stroke",
    meta: { iso: "NGN", symbol: "₦", country: "Nigeria", unicode: "U+20A6" },
    svgContent: `
      <path d="M6.8 19.2V4.8L17.2 19.2V4.8" />
      <path d="M4 10.2H20" />
      <path d="M4 13.8H20" />
    `,
  },
  {
    slug: "south-african-rand",
    name: "South African Rand",
    category: "currencies",
    tags: ["zar", "south africa", "rand", "africa", "currency"],
    fillMode: "stroke",
    meta: { iso: "ZAR", symbol: "R", country: "South Africa" },
    svgContent: `
      <path d="M7 19.5V4.5H13.2C16 4.5 17.8 6.2 17.8 8.8C17.8 11.4 16 13.1 13.2 13.1H7" />
      <path d="M12.8 13.1L18 19.5" />
    `,
  },
  {
    slug: "ukrainian-hryvnia",
    name: "Ukrainian Hryvnia",
    category: "currencies",
    tags: ["uah", "ukraine", "hryvnia", "currency"],
    fillMode: "stroke",
    meta: { iso: "UAH", symbol: "₴", country: "Ukraine", unicode: "U+20B4" },
    svgContent: `
      <path d="M7.5 7.2C7.5 5.2 9.4 4.2 12 4.2C14.6 4.2 16.5 5.4 16.5 7.4C16.5 9.8 13.8 10.8 11.8 12C9.8 13.2 7.5 14.3 7.5 16.6C7.5 18.6 9.5 19.8 12.2 19.8C14.8 19.8 16.5 18.6 16.5 16.8" />
      <path d="M5.5 10.4H18.5" />
      <path d="M5.5 13.6H18.5" />
    `,
  },
  {
    slug: "kazakhstani-tenge",
    name: "Kazakhstani Tenge",
    category: "currencies",
    tags: ["kzt", "kazakhstan", "tenge", "currency"],
    fillMode: "stroke",
    meta: { iso: "KZT", symbol: "₸", country: "Kazakhstan", unicode: "U+20B8" },
    svgContent: `
      <path d="M5.5 5H18.5" />
      <path d="M5.5 8.8H18.5" />
      <path d="M12 8.8V19.5" />
    `,
  },
  {
    slug: "georgian-lari",
    name: "Georgian Lari",
    category: "currencies",
    tags: ["gel", "georgia", "lari", "currency"],
    fillMode: "stroke",
    meta: { iso: "GEL", symbol: "₾", country: "Georgia", unicode: "U+20BE" },
    svgContent: `
      <path d="M17.5 11.5C17.5 8.2 15 5.8 12 5.8C8.8 5.8 6.5 8.3 6.5 11.8C6.5 15.2 8.8 17.8 12.2 17.8H18" />
      <path d="M10.2 3.8V11.2" />
      <path d="M13.8 3.8V11.2" />
      <path d="M5.5 17.8H18.5" />
    `,
  },
  {
    slug: "polish-zloty",
    name: "Polish Zloty",
    category: "currencies",
    tags: ["pln", "poland", "zloty", "currency"],
    fillMode: "stroke",
    meta: { iso: "PLN", symbol: "zł", country: "Poland" },
    svgContent: `
      <path d="M4.5 9.5H11.5L4.5 17.5H11.5" />
      <path d="M16.5 5.5V17.5" />
      <path d="M14 12.5L19.2 9.5" />
    `,
  },
  {
    slug: "swedish-krona",
    name: "Swedish Krona",
    category: "currencies",
    tags: ["sek", "sweden", "krona", "kr", "currency"],
    fillMode: "stroke",
    meta: { iso: "SEK", symbol: "kr", country: "Sweden" },
    svgContent: `
      <path d="M5.5 5.5V18.5" />
      <path d="M11.5 10L5.8 14L12 18.5" />
      <path d="M15.2 18.5V10.5" />
      <path d="M15.2 13C15.8 11.2 17.2 10.4 19 10.4" />
    `,
  },

  // === CRYPTO & EXCHANGE ===
  {
    slug: "bitcoin",
    name: "Bitcoin",
    category: "currencies",
    tags: ["btc", "bitcoin", "crypto", "blockchain", "currency"],
    fillMode: "stroke",
    meta: { iso: "BTC", symbol: "₿", country: "Decentralized", unicode: "U+20BF", featured: true },
    svgContent: `
      <path d="M9.5 3V5.5M13.5 3V5.5M9.5 18.5V21M13.5 18.5V21" />
      <path d="M7.2 5.5H14.2C16.2 5.5 17.5 6.8 17.5 8.6C17.5 10.4 16.2 11.7 14.2 11.7H7.2V5.5Z" />
      <path d="M7.2 11.7H15C17.1 11.7 18.5 13.1 18.5 15.1C18.5 17.1 17.1 18.5 15 18.5H7.2V11.7Z" />
    `,
  },
  {
    slug: "ethereum",
    name: "Ethereum",
    category: "currencies",
    tags: ["eth", "ethereum", "crypto", "web3", "currency"],
    fillMode: "stroke",
    meta: { iso: "ETH", symbol: "Ξ", country: "Decentralized" },
    svgContent: `
      <path d="M12 2.5L5.8 12.2L12 15.8L18.2 12.2L12 2.5Z" />
      <path d="M5.8 14.8L12 21.5L18.2 14.8L12 18.2L5.8 14.8Z" />
    `,
  },
  {
    slug: "currency-exchange",
    name: "Currency Exchange",
    category: "currencies",
    tags: ["exchange", "forex", "fx", "convert", "swap", "currency"],
    fillMode: "stroke",
    meta: { symbol: "⇄", featured: true },
    svgContent: `
      <path d="M4.5 9.5C5.6 6.2 8.6 4 12.2 4C15.8 4 18.8 6.4 19.7 9.8" />
      <path d="M17.2 8.2L19.8 10L21 7" />
      <path d="M19.5 14.5C18.4 17.8 15.4 20 11.8 20C8.2 20 5.2 17.6 4.3 14.2" />
      <path d="M6.8 15.8L4.2 14L3 17" />
      <circle cx="12" cy="12" r="2.6" />
    `,
  },
];
