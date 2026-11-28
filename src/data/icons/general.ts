import { IconItem } from "@/types/icon";

/**
 * Essential Everyday Developer & UI Icons
 * Finance, Commerce, UI Controls, Arrows & Developer Tools
 */
export const GENERAL_ICONS: IconItem[] = [
  // === FINANCE & PAYMENTS ===
  {
    slug: "wallet",
    name: "Wallet",
    category: "finance",
    tags: ["wallet", "money", "finance", "pay", "balance"],
    fillMode: "stroke",
    svgContent: `
      <path d="M19 7V5.5C19 4.4 18.1 3.5 17 3.5H5.5C4.1 3.5 3 4.6 3 6V18C3 19.4 4.1 20.5 5.5 20.5H19C20.1 20.5 21 19.6 21 18.5V9C21 7.9 20.1 7 19 7H5.5C4.1 7 3 6.3 3 5.5" />
      <circle cx="16.8" cy="13.8" r="1.2" fill="currentColor" stroke="none" />
    `,
  },
  {
    slug: "credit-card",
    name: "Credit Card",
    category: "finance",
    tags: ["card", "credit", "debit", "payment", "stripe", "checkout"],
    fillMode: "stroke",
    svgContent: `
      <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
      <path d="M2.5 9.8H21.5" />
      <path d="M6.5 14.8H10.5" />
    `,
  },
  {
    slug: "bank",
    name: "Bank Building",
    category: "finance",
    tags: ["bank", "finance", "institution", "vault", "wire"],
    fillMode: "stroke",
    svgContent: `
      <path d="M3 9.5L12 4L21 9.5H3Z" />
      <path d="M5.5 9.5V17.5M9.8 9.5V17.5M14.2 9.5V17.5M18.5 9.5V17.5" />
      <path d="M3 20H21" />
    `,
  },
  {
    slug: "receipt",
    name: "Receipt / Invoice",
    category: "finance",
    tags: ["receipt", "invoice", "bill", "tax", "pos"],
    fillMode: "stroke",
    svgContent: `
      <path d="M5 3.5H19V20.5L16.5 18.8L14.2 20.5L12 18.8L9.8 20.5L7.5 18.8L5 20.5V3.5Z" />
      <path d="M8.5 8.5H15.5M8.5 12H15.5M8.5 15.5H12.5" />
    `,
  },
  {
    slug: "coins",
    name: "Coins Stack",
    category: "finance",
    tags: ["coins", "cash", "money", "savings", "treasury"],
    fillMode: "stroke",
    svgContent: `
      <ellipse cx="9.5" cy="7.5" rx="6" ry="2.8" />
      <path d="M3.5 7.5V12.5C3.5 14 6.2 15.3 9.5 15.3C12.8 15.3 15.5 14 15.5 12.5V7.5" />
      <path d="M3.5 12.5V16.8C3.5 18.3 6.2 19.5 9.5 19.5C12.8 19.5 15.5 18.3 15.5 16.8V12.5" />
      <path d="M15.5 10.5C18.2 10.8 20.5 11.8 20.5 13.2V17.2C20.5 18.5 18.3 19.5 15.5 19.7" />
    `,
  },
  {
    slug: "chart-trending",
    name: "Trending Chart",
    category: "finance",
    tags: ["chart", "trend", "growth", "stocks", "profit", "analytics"],
    fillMode: "stroke",
    svgContent: `
      <path d="M3.5 17.5L9.5 11.5L13.5 15.2L20.5 7.5" />
      <path d="M15.5 7.5H20.5V12.5" />
    `,
  },

  // === COMMERCE ===
  {
    slug: "shopping-bag",
    name: "Shopping Bag",
    category: "commerce",
    tags: ["bag", "shop", "store", "cart", "ecommerce"],
    fillMode: "stroke",
    svgContent: `
      <path d="M5.5 8H18.5L19.6 19.5C19.7 20.3 19 21 18.2 21H5.8C5 21 4.3 20.3 4.4 19.5L5.5 8Z" />
      <path d="M8.5 8V6.5C8.5 4.6 10.1 3 12 3C13.9 3 15.5 4.6 15.5 6.5V8" />
    `,
  },
  {
    slug: "shopping-cart",
    name: "Shopping Cart",
    category: "commerce",
    tags: ["cart", "checkout", "buy", "store", "ecommerce"],
    fillMode: "stroke",
    svgContent: `
      <path d="M3 4.5H5.5L7.6 15.2H18.2L20.5 7.5H6.3" />
      <circle cx="9.2" cy="19.2" r="1.5" />
      <circle cx="16.8" cy="19.2" r="1.5" />
    `,
  },
  {
    slug: "tag",
    name: "Price Tag",
    category: "commerce",
    tags: ["tag", "price", "discount", "label", "sale"],
    fillMode: "stroke",
    svgContent: `
      <path d="M12.6 3.5H5.5C4.4 3.5 3.5 4.4 3.5 5.5V12.6L11.8 20.9C12.6 21.7 13.8 21.7 14.6 20.9L20.9 14.6C21.7 13.8 21.7 12.6 20.9 11.8L12.6 3.5Z" />
      <circle cx="8.2" cy="8.2" r="1.3" fill="currentColor" stroke="none" />
    `,
  },
  {
    slug: "package",
    name: "Package Box",
    category: "commerce",
    tags: ["package", "box", "shipping", "delivery", "order"],
    fillMode: "stroke",
    svgContent: `
      <path d="M12 2.8L20 7.2V16.8L12 21.2L4 16.8V7.2L12 2.8Z" />
      <path d="M4 7.2L12 11.8L20 7.2" />
      <path d="M12 11.8V21.2" />
    `,
  },
  {
    slug: "qr-code",
    name: "QR Code",
    category: "commerce",
    tags: ["qr", "scan", "barcode", "pay", "zatca", "invoice"],
    fillMode: "stroke",
    svgContent: `
      <rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1" />
      <rect x="14" y="3.5" width="6.5" height="6.5" rx="1" />
      <rect x="3.5" y="14" width="6.5" height="6.5" rx="1" />
      <path d="M14 14H16.5V16.5H14V14ZM18 18H20.5V20.5H18V18ZM14 19.5H16M19.5 14V16" />
    `,
  },
  {
    slug: "storefront",
    name: "Storefront",
    category: "commerce",
    tags: ["store", "shop", "market", "merchant", "branch"],
    fillMode: "stroke",
    svgContent: `
      <path d="M3.5 9.5L5 4.5H19L20.5 9.5" />
      <path d="M3.5 9.5C3.5 11 4.7 12 6.2 12C7.7 12 8.8 11 9.2 9.5C9.6 11 10.7 12 12 12C13.3 12 14.4 11 14.8 9.5C15.2 11 16.3 12 17.8 12C19.3 12 20.5 11 20.5 9.5" />
      <path d="M5 12V19.5H19V12" />
      <path d="M10 19.5V15H14V19.5" />
    `,
  },

  // === UI CONTROLS ===
  {
    slug: "search",
    name: "Search",
    category: "ui",
    tags: ["search", "find", "magnifier", "lookup", "query"],
    fillMode: "stroke",
    svgContent: `
      <circle cx="10.8" cy="10.8" r="6.8" />
      <path d="M16 16L20.5 20.5" />
    `,
  },
  {
    slug: "copy",
    name: "Copy",
    category: "ui",
    tags: ["copy", "clipboard", "duplicate", "clone"],
    fillMode: "stroke",
    svgContent: `
      <rect x="9" y="9" width="11.5" height="11.5" rx="2.2" />
      <path d="M5.5 15H4.8C3.8 15 3 14.2 3 13.2V4.8C3 3.8 3.8 3 4.8 3H13.2C14.2 3 15 3.8 15 4.8V5.5" />
    `,
  },
  {
    slug: "check-circle",
    name: "Check Circle",
    category: "ui",
    tags: ["check", "done", "success", "verified", "ok"],
    fillMode: "stroke",
    svgContent: `
      <circle cx="12" cy="12" r="9.5" />
      <path d="M8.2 12.2L10.8 14.8L16 9.5" />
    `,
  },
  {
    slug: "download",
    name: "Download",
    category: "ui",
    tags: ["download", "save", "export", "file"],
    fillMode: "stroke",
    svgContent: `
      <path d="M12 3.5V15" />
      <path d="M7.5 11L12 15.5L16.5 11" />
      <path d="M4 17.5V18.8C4 19.7 4.8 20.5 5.8 20.5H18.2C19.2 20.5 20 19.7 20 18.8V17.5" />
    `,
  },
  {
    slug: "sparkles",
    name: "Sparkles",
    category: "ui",
    tags: ["sparkles", "ai", "magic", "new", "featured"],
    fillMode: "stroke",
    svgContent: `
      <path d="M12 3L13.9 8.8L19.8 10.7L13.9 12.6L12 18.5L10.1 12.6L4.2 10.7L10.1 8.8L12 3Z" />
      <path d="M18.5 15.5L19.3 17.7L21.5 18.5L19.3 19.3L18.5 21.5L17.7 19.3L15.5 18.5L17.7 17.7L18.5 15.5Z" />
    `,
  },
  {
    slug: "sun",
    name: "Sun (Light Mode)",
    category: "ui",
    tags: ["sun", "light", "theme", "day", "bright"],
    fillMode: "stroke",
    svgContent: `
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.8V5M12 19V21.2M4.8 4.8L6.4 6.4M17.6 17.6L19.2 19.2M2.8 12H5M19 12H21.2M4.8 19.2L6.4 17.6M17.6 6.4L19.2 4.8" />
    `,
  },
  {
    slug: "moon",
    name: "Moon (Dark Mode)",
    category: "ui",
    tags: ["moon", "dark", "theme", "night"],
    fillMode: "stroke",
    svgContent: `
      <path d="M20.2 14.8C19.1 15.3 17.9 15.5 16.6 15.5C12.1 15.5 8.5 11.9 8.5 7.4C8.5 6.1 8.8 4.9 9.3 3.8C5.9 4.9 3.5 8.1 3.5 11.9C3.5 16.6 7.3 20.5 12.1 20.5C15.9 20.5 19.1 18.1 20.2 14.8Z" />
    `,
  },
  {
    slug: "settings",
    name: "Settings",
    category: "ui",
    tags: ["settings", "gear", "cog", "config", "preferences"],
    fillMode: "stroke",
    svgContent: `
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 2.8V5.2M12 18.8V21.2M4.8 4.8L6.6 6.6M17.4 17.4L19.2 19.2M2.8 12H5.2M18.8 12H21.2M4.8 19.2L6.6 17.4M17.4 6.6L19.2 4.8" />
      <circle cx="12" cy="12" r="7" stroke-dasharray="2.5 2.5" />
    `,
  },
  {
    slug: "bell",
    name: "Notification Bell",
    category: "ui",
    tags: ["bell", "alert", "notification", "alarm"],
    fillMode: "stroke",
    svgContent: `
      <path d="M6.2 10.2C6.2 7 8.8 4.4 12 4.4C15.2 4.4 17.8 7 17.8 10.2V14.5L19.6 17H4.4L6.2 14.5V10.2Z" />
      <path d="M9.8 17.5C10.2 18.8 11 19.6 12 19.6C13 19.6 13.8 18.8 14.2 17.5" />
    `,
  },
  {
    slug: "globe",
    name: "Globe",
    category: "ui",
    tags: ["globe", "world", "internet", "web", "cdn", "i18n"],
    fillMode: "stroke",
    svgContent: `
      <circle cx="12" cy="12" r="9.2" />
      <ellipse cx="12" cy="12" rx="4.2" ry="9.2" />
      <path d="M3.2 9.2H20.8M3.2 14.8H20.8" />
    `,
  },
  {
    slug: "lock",
    name: "Lock",
    category: "ui",
    tags: ["lock", "security", "private", "password", "auth"],
    fillMode: "stroke",
    svgContent: `
      <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
      <path d="M8 10.5V7.5C8 5.3 9.8 3.5 12 3.5C14.2 3.5 16 5.3 16 7.5V10.5" />
      <circle cx="12" cy="15.5" r="1.2" fill="currentColor" stroke="none" />
    `,
  },
  {
    slug: "user",
    name: "User Profile",
    category: "ui",
    tags: ["user", "profile", "account", "person", "avatar"],
    fillMode: "stroke",
    svgContent: `
      <circle cx="12" cy="8" r="3.8" />
      <path d="M4.8 20C5.4 16.4 8.3 14.2 12 14.2C15.7 14.2 18.6 16.4 19.2 20" />
    `,
  },

  // === ARROWS ===
  {
    slug: "arrow-right",
    name: "Arrow Right",
    category: "arrows",
    tags: ["arrow", "right", "next", "forward", "direction"],
    fillMode: "stroke",
    svgContent: `
      <path d="M4.5 12H19.5" />
      <path d="M13.5 6L19.5 12L13.5 18" />
    `,
  },
  {
    slug: "arrow-left",
    name: "Arrow Left",
    category: "arrows",
    tags: ["arrow", "left", "back", "previous", "direction"],
    fillMode: "stroke",
    svgContent: `
      <path d="M19.5 12H4.5" />
      <path d="M10.5 6L4.5 12L10.5 18" />
    `,
  },
  {
    slug: "arrow-up-right",
    name: "Arrow Up Right",
    category: "arrows",
    tags: ["arrow", "external", "link", "open", "outbound"],
    fillMode: "stroke",
    svgContent: `
      <path d="M6.5 17.5L17.5 6.5" />
      <path d="M9 6.5H17.5V15" />
    `,
  },
  {
    slug: "chevron-down",
    name: "Chevron Down",
    category: "arrows",
    tags: ["chevron", "down", "dropdown", "expand", "menu"],
    fillMode: "stroke",
    svgContent: `
      <path d="M6 9L12 15L18 9" />
    `,
  },
  {
    slug: "refresh",
    name: "Refresh / Sync",
    category: "arrows",
    tags: ["refresh", "reload", "sync", "repeat", "update"],
    fillMode: "stroke",
    svgContent: `
      <path d="M19.5 12C19.5 16.1 16.1 19.5 12 19.5C8.5 19.5 5.6 17.1 4.8 13.8" />
      <path d="M4.5 12C4.5 7.9 7.9 4.5 12 4.5C15.5 4.5 18.4 6.9 19.2 10.2" />
      <path d="M16.5 9.8L19.5 10.5L20.5 7.5" />
      <path d="M7.5 14.2L4.5 13.5L3.5 16.5" />
    `,
  },

  // === DEVELOPER & CODE ===
  {
    slug: "code",
    name: "Code Brackets",
    category: "dev",
    tags: ["code", "html", "dev", "brackets", "source", "svg"],
    fillMode: "stroke",
    svgContent: `
      <path d="M8.5 7L3.5 12L8.5 17" />
      <path d="M15.5 7L20.5 12L15.5 17" />
      <path d="M13.5 5L10.5 19" />
    `,
  },
  {
    slug: "terminal",
    name: "Terminal",
    category: "dev",
    tags: ["terminal", "cli", "console", "npm", "shell"],
    fillMode: "stroke",
    svgContent: `
      <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
      <path d="M7.5 9.5L10.5 12L7.5 14.5" />
      <path d="M12.5 14.5H16.5" />
    `,
  },
  {
    slug: "cloud-cdn",
    name: "CDN Network",
    category: "dev",
    tags: ["cdn", "cloud", "edge", "fast", "delivery", "link"],
    fillMode: "stroke",
    svgContent: `
      <path d="M6.8 18H17.5C19.7 18 21.5 16.3 21.5 14.1C21.5 12.1 20 10.5 18.1 10.2C17.5 7.4 15 5.3 12 5.3C8.9 5.3 6.4 7.6 6 10.6C4.2 11.1 2.8 12.6 2.8 14.5C2.8 16.4 4.6 18 6.8 18Z" />
      <path d="M12 10.5V15.5M9.8 13.2L12 15.5L14.2 13.2" />
    `,
  },
  {
    slug: "layers",
    name: "Layers / Vector",
    category: "dev",
    tags: ["layers", "vector", "svg", "design", "stack"],
    fillMode: "stroke",
    svgContent: `
      <path d="M12 3.5L3.5 8L12 12.5L20.5 8L12 3.5Z" />
      <path d="M3.5 12L12 16.5L20.5 12" />
      <path d="M3.5 16L12 20.5L20.5 16" />
    `,
  },
  {
    slug: "database",
    name: "Database",
    category: "dev",
    tags: ["database", "sql", "storage", "api", "backend"],
    fillMode: "stroke",
    svgContent: `
      <ellipse cx="12" cy="6.2" rx="7.5" ry="2.8" />
      <path d="M4.5 6.2V12C4.5 13.6 7.9 14.8 12 14.8C16.1 14.8 19.5 13.6 19.5 12V6.2" />
      <path d="M4.5 12V17.8C4.5 19.4 7.9 20.6 12 20.6C16.1 20.6 19.5 19.4 19.5 17.8V12" />
    `,
  },
  {
    slug: "cpu",
    name: "API / Processor",
    category: "dev",
    tags: ["cpu", "chip", "api", "sdk", "hardware"],
    fillMode: "stroke",
    svgContent: `
      <rect x="6.5" y="6.5" width="11" height="11" rx="2" />
      <rect x="9.8" y="9.8" width="4.4" height="4.4" rx="0.8" />
      <path d="M9.5 3.5V6.5M14.5 3.5V6.5M9.5 17.5V20.5M14.5 17.5V20.5M3.5 9.5H6.5M3.5 14.5H6.5M17.5 9.5H20.5M17.5 14.5H20.5" />
    `,
  },
];
