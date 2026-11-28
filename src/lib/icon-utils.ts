import { IconCategory, IconFillMode, IconItem } from "@/types/icon";

export interface SvgBuildOptions {
  size?: number;
  color?: string;
  className?: string;
  strokeWidth?: number;
}

/**
 * Builds a complete, standalone SVG string for an icon.
 */
export function buildSvgString(
  icon: IconItem,
  options: SvgBuildOptions = {}
): string {
  const { size = 24, color, className, strokeWidth } = options;
  const viewBox = icon.viewBox ?? "0 0 24 24";

  const parts = viewBox.split(/\s+/).map(Number);
  const vbW = parts[2] || 24;
  const vbH = parts[3] || 24;
  const ratio = vbW / vbH;
  const height = size;
  const width = ratio > 1.2 ? Math.round(size * ratio) : size;

  let inner = icon.svgContent.trim();
  if (color && icon.fillMode !== "brand") {
    inner = inner.replaceAll("currentColor", color);
  }
  if (strokeWidth !== undefined && icon.fillMode === "stroke") {
    inner = inner.replace(
      /stroke-width="[\d.]+"/g,
      `stroke-width="${strokeWidth}"`
    );
  }

  const classAttr = className ? ` class="${className}"` : "";
  const baseAttrs =
    icon.fillMode === "stroke"
      ? `fill="none" stroke="${color ?? "currentColor"}" stroke-width="${strokeWidth ?? 1.8}" stroke-linecap="round" stroke-linejoin="round"`
      : icon.fillMode === "fill"
        ? `fill="${color ?? "currentColor"}"`
        : `fill="none"`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="${viewBox}" ${baseAttrs}${classAttr}>${inner}</svg>`;
}

/**
 * Bootstrap Icons-style HTML snippet: <i class="caw caw-saudi-riyal"></i>
 */
export function buildCawClassSnippet(icon: IconItem): string {
  return `<i class="caw caw-${icon.slug}" aria-hidden="true"></i>`;
}

/**
 * Font Awesome-style HTML snippet: <i class="fa-caw fa-saudi-riyal"></i>
 */
export function buildFaClassSnippet(icon: IconItem): string {
  return `<i class="fa-caw fa-${icon.slug}" aria-hidden="true"></i>`;
}

/**
 * CDN stylesheet + HTML usage snippet
 */
export function buildCdnSnippet(origin: string, icon: IconItem): string {
  const base = origin || "https://icons.caw.dev";
  return `<!-- 1. Add CAW Icons CDN to your <head> -->
<link rel="stylesheet" href="${base}/cdn/caw-icons.css" />

<!-- 2. Use anywhere with Bootstrap Icons or Font Awesome syntax -->
<i class="caw caw-${icon.slug}" aria-hidden="true"></i>
<!-- or Font Awesome syntax -->
<i class="fa-caw fa-${icon.slug}" aria-hidden="true"></i>`;
}

/**
 * Direct SVG <img> source snippet via API endpoint
 */
export function buildImgSnippet(origin: string, icon: IconItem): string {
  const base = origin || "https://icons.caw.dev";
  return `<img src="${base}/api/icons/${icon.slug}" alt="${icon.name}" height="24" />`;
}

/**
 * Clean React / Next.js JSX component snippet
 */
export function buildReactSnippet(
  icon: IconItem,
  options: Pick<SvgBuildOptions, "color" | "strokeWidth"> = {}
): string {
  const { color, strokeWidth = 1.8 } = options;
  const componentName =
    icon.slug
      .split("-")
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join("") + "Icon";

  const viewBox = icon.viewBox ?? "0 0 24 24";
  let jsxInner = icon.svgContent
    .trim()
    .replaceAll("stroke-width=", "strokeWidth=")
    .replaceAll("stroke-linecap=", "strokeLinecap=")
    .replaceAll("stroke-linejoin=", "strokeLinejoin=")
    .replaceAll("stroke-miterlimit=", "strokeMiterlimit=")
    .replaceAll("stroke-opacity=", "strokeOpacity=")
    .replaceAll("fill-rule=", "fillRule=")
    .replaceAll("clip-rule=", "clipRule=")
    .replaceAll("fill-opacity=", "fillOpacity=")
    .replaceAll("stop-color=", "stopColor=")
    .replaceAll("stop-opacity=", "stopOpacity=")
    .replaceAll("text-anchor=", "textAnchor=")
    .replaceAll("font-family=", "fontFamily=")
    .replaceAll("font-size=", "fontSize=")
    .replaceAll("font-weight=", "fontWeight=")
    .replaceAll("font-style=", "fontStyle=")
    .replaceAll("letter-spacing=", "letterSpacing=");

  if (color && icon.fillMode !== "brand") {
    jsxInner = jsxInner.replaceAll("currentColor", color);
  }

  const strokeColor = color ?? "currentColor";
  const baseProps =
    icon.fillMode === "stroke"
      ? `fill="none"\n      stroke="${strokeColor}"\n      strokeWidth={${strokeWidth}}\n      strokeLinecap="round"\n      strokeLinejoin="round"`
      : icon.fillMode === "fill"
        ? `fill="${strokeColor}"`
        : `fill="none"`;

  return `import type { SVGProps } from "react";

export function ${componentName}(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      height="1em"
      viewBox="${viewBox}"
      ${baseProps}
      aria-hidden="true"
      {...props}
    >
      ${jsxInner}
    </svg>
  );
}`;
}

/**
 * Clean Vue 3 Single-File Component snippet
 */
export function buildVueSnippet(
  icon: IconItem,
  options: Pick<SvgBuildOptions, "color" | "strokeWidth"> = {}
): string {
  const { color, strokeWidth = 1.8 } = options;
  const viewBox = icon.viewBox ?? "0 0 24 24";
  let inner = icon.svgContent.trim();
  if (color && icon.fillMode !== "brand") {
    inner = inner.replaceAll("currentColor", color);
  }

  const strokeColor = color ?? "currentColor";
  const baseAttrs =
    icon.fillMode === "stroke"
      ? `fill="none"\n    stroke="${strokeColor}"\n    stroke-width="${strokeWidth}"\n    stroke-linecap="round"\n    stroke-linejoin="round"`
      : icon.fillMode === "fill"
        ? `fill="${strokeColor}"`
        : `fill="none"`;

  return `<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    height="1em"
    viewBox="${viewBox}"
    ${baseAttrs}
    aria-hidden="true"
  >
    ${inner}
  </svg>
</template>`;
}

/**
 * Checks whether `needle` is an ordered subsequence of `haystack` (lightweight fuzzy match).
 */
function isSubsequence(needle: string, haystack: string): boolean {
  if (needle.length < 3) return false;
  let i = 0;
  for (let j = 0; j < haystack.length && i < needle.length; j++) {
    if (haystack[j] === needle[i]) i++;
  }
  return i === needle.length;
}

/**
 * Weighted fuzzy & multi-token icon search.
 */
export function searchIcons(
  icons: IconItem[],
  query: string,
  category: "all" | IconCategory = "all",
  fillMode: "all" | IconFillMode = "all"
): IconItem[] {
  const filteredByFacets = icons.filter((icon) => {
    if (category !== "all" && icon.category !== category) return false;
    if (fillMode !== "all" && icon.fillMode !== fillMode) return false;
    return true;
  });

  const q = query.trim().toLowerCase();
  if (!q) return filteredByFacets;

  const tokens = q.split(/\s+/).filter(Boolean);
  const scored: Array<{ icon: IconItem; score: number }> = [];

  for (const icon of filteredByFacets) {
    const slug = icon.slug.toLowerCase();
    const name = icon.name.toLowerCase();
    const iso = icon.meta?.iso?.toLowerCase() ?? "";
    const country = icon.meta?.country?.toLowerCase() ?? "";
    const brandProduct = icon.meta?.brandProduct?.toLowerCase() ?? "";
    const tags = icon.tags.map((t) => t.toLowerCase());
    const combined = `${slug} ${name} ${iso} ${country} ${brandProduct} ${tags.join(" ")}`;

    let score = 0;

    if (slug === q || iso === q) {
      score = 100;
    } else if (slug.startsWith(q) || name.startsWith(q) || iso.startsWith(q)) {
      score = 80;
    } else if (
      name.includes(q) ||
      slug.includes(q) ||
      iso.includes(q) ||
      country.includes(q) ||
      brandProduct.includes(q) ||
      tags.some((t) => t.includes(q))
    ) {
      score = 60;
    } else if (
      tokens.length > 1 &&
      tokens.every((tok) => combined.includes(tok))
    ) {
      score = 50;
    } else if (
      isSubsequence(q, slug.replace(/-/g, "")) ||
      isSubsequence(q, name.replace(/\s+/g, "")) ||
      tags.some((t) => isSubsequence(q, t))
    ) {
      score = 25;
    }

    if (score > 0) {
      scored.push({ icon, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.map((entry) => entry.icon);
}

/**
 * Encodes an SVG string into a compact CSS data URI.
 */
function svgToDataUri(svg: string): string {
  const compact = svg.replace(/\s+/g, " ").replace(/>\s+</g, "><").trim();
  const encoded = encodeURIComponent(compact)
    .replace(/%20/g, " ")
    .replace(/%3D/g, "=")
    .replace(/%3A/g, ":")
    .replace(/%2F/g, "/");
  return `url("data:image/svg+xml,${encoded}")`;
}

/**
 * Generates the complete CDN CSS stylesheet supporting both
 * Bootstrap Icons (.caw.caw-*) and Font Awesome (.fa-caw.fa-*) syntax.
 */
export function generateCdnCss(icons: IconItem[]): string {
  const header = `/*!
 * CAW Icons v1.0.0
 * Open Developer Icon Library — Currencies, Brands & UI
 * Supports both Bootstrap Icons (.caw.caw-*) and Font Awesome (.fa-caw.fa-*) syntax
 * MIT License
 */

.caw,
.fa-caw {
  display: inline-block;
  width: 1em;
  height: 1em;
  vertical-align: -0.125em;
  flex-shrink: 0;
  line-height: 1;
}

.caw:not(.caw-brand),
.fa-caw:not(.caw-brand) {
  background-color: currentColor;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-position: center;
  mask-position: center;
  -webkit-mask-size: contain;
  mask-size: contain;
}

/* Size utilities */
.caw-xs, .fa-caw.fa-xs { font-size: 0.75em; }
.caw-sm, .fa-caw.fa-sm { font-size: 0.875em; }
.caw-lg, .fa-caw.fa-lg { font-size: 1.25em; }
.caw-xl, .fa-caw.fa-xl { font-size: 1.5em; }
.caw-2x, .fa-caw.fa-2x { font-size: 2em; }
.caw-3x, .fa-caw.fa-3x { font-size: 3em; }
.caw-fw, .fa-caw.fa-fw { width: 1.25em; }

@keyframes caw-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
.caw-spin, .fa-caw.fa-spin {
  animation: caw-spin 1.2s linear infinite;
}
`;

  const rules = icons.map((icon) => {
    const svg = buildSvgString(icon, {
      size: 24,
      color: icon.fillMode === "brand" ? undefined : "#000000",
    });
    const uri = svgToDataUri(svg);

    const parts = (icon.viewBox ?? "0 0 24 24").split(/\s+/).map(Number);
    const ratio = (parts[2] || 24) / (parts[3] || 24);
    const widthRule = ratio > 1.3 ? `\n  width: ${ratio.toFixed(2)}em;` : "";

    if (icon.fillMode === "brand") {
      return `.caw-${icon.slug}, .fa-${icon.slug} {${widthRule}
  background-color: transparent !important;
  -webkit-mask-image: none !important;
  mask-image: none !important;
  background-image: ${uri};
  background-repeat: no-repeat;
  background-position: center;
  background-size: contain;
}`;
    }

    return `.caw-${icon.slug}, .fa-${icon.slug} {${widthRule}
  -webkit-mask-image: ${uri};
  mask-image: ${uri};
}`;
  });

  return `${header}\n${rules.join("\n")}\n`;
}
