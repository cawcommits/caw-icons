import { CategoryInfo, IconCategory, IconItem } from "@/types/icon";
import { CURRENCY_ICONS } from "./currencies";
import { BW_BRAND_ICONS } from "./bw-brands";
import { GENERAL_ICONS } from "./general";

export const ALL_ICONS: IconItem[] = [
  ...CURRENCY_ICONS,
  ...BW_BRAND_ICONS,
  ...GENERAL_ICONS,
];

export const ICON_MAP: Record<string, IconItem> = Object.fromEntries(
  ALL_ICONS.map((icon) => [icon.slug, icon])
);

export const CATEGORIES: CategoryInfo[] = [
  {
    id: "currencies",
    label: "Currencies",
    description:
      "Official 2025 Saudi Riyal (⃁), UAE Dirham, GCC, South Asian, Global & Crypto currency symbols.",
    badge: "Featured",
  },
  {
    id: "bw-brands",
    label: "BW Brands",
    description:
      "Official BizWave ecosystem brand marks, product icons & color emblems.",
    badge: "BizWave",
  },
  {
    id: "finance",
    label: "Finance",
    description: "Wallets, cards, invoices, banking, and analytics.",
  },
  {
    id: "commerce",
    label: "Commerce",
    description: "Storefronts, shopping carts, QR codes, and logistics.",
  },
  {
    id: "ui",
    label: "UI & Controls",
    description: "Core interface actions, themes, search, and navigation.",
  },
  {
    id: "arrows",
    label: "Arrows",
    description: "Directional arrows, chevrons, and sync indicators.",
  },
  {
    id: "dev",
    label: "Developer",
    description: "Code, terminal, CDN, databases, and vector tools.",
  },
];

export function getIconBySlug(slug: string): IconItem | undefined {
  return ICON_MAP[slug];
}

export function getCategoryCount(category: IconCategory): number {
  return ALL_ICONS.filter((i) => i.category === category).length;
}
