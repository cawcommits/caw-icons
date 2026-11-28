export type IconCategory =
  | "currencies"
  | "bw-brands"
  | "finance"
  | "ui"
  | "arrows"
  | "dev"
  | "commerce";

export type IconFillMode = "stroke" | "fill" | "brand";

export interface IconMeta {
  iso?: string;
  symbol?: string;
  country?: string;
  unicode?: string;
  featured?: boolean;
  brandProduct?: string;
}

export interface IconItem {
  slug: string;
  name: string;
  category: IconCategory;
  tags: string[];
  viewBox?: string;
  fillMode: IconFillMode;
  /** Inner SVG elements (paths, circles, defs, etc.) */
  svgContent: string;
  meta?: IconMeta;
}

export interface CategoryInfo {
  id: IconCategory;
  label: string;
  description: string;
  badge?: string;
}
