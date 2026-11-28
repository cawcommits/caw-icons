"use client";

import React, {
  useCallback,
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { ALL_ICONS, CATEGORIES, ICON_MAP } from "@/data/icons";
import { IconCategory, IconFillMode, IconItem } from "@/types/icon";
import {
  buildCawClassSnippet,
  buildSvgString,
  searchIcons,
} from "@/lib/icon-utils";
import { IconSvg } from "./IconSvg";
import { IconInspectorModal } from "./IconInspectorModal";
import { CdnDocsSection } from "./CdnDocsSection";

type FilterCategory = "all" | IconCategory;
type FilterStyle = "all" | IconFillMode;

const STYLE_FILTERS: Array<{ id: FilterStyle; label: string }> = [
  { id: "all", label: "All styles" },
  { id: "stroke", label: "Stroke" },
  { id: "fill", label: "Fill" },
  { id: "brand", label: "Brand" },
];

const emptySubscribe = () => () => {};

function useClientOrigin(): string {
  return useSyncExternalStore(
    emptySubscribe,
    () => window.location.origin,
    () => ""
  );
}

interface IconCardProps {
  icon: IconItem;
  previewSize: number;
  strokeWidth: number;
  onSelect: (icon: IconItem) => void;
  onCopySvg: (icon: IconItem) => void;
  onCopyClass: (icon: IconItem) => void;
}

const IconCard = React.memo(function IconCard({
  icon,
  previewSize,
  strokeWidth,
  onSelect,
  onCopySvg,
  onCopyClass,
}: IconCardProps) {
  return (
    <article className="icon-card group relative flex flex-col rounded-2xl border border-line bg-surface transition duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      {/* Subtle top-left micro label */}
      {(icon.meta?.iso || icon.category === "bw-brands") && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-2.5 z-10 font-mono text-xs font-medium text-muted"
        >
          {icon.meta?.iso ?? "BW"}
        </span>
      )}

      {/* Primary card button (no nested interactive elements) */}
      <button
        type="button"
        onClick={() => onSelect(icon)}
        aria-label={`Inspect ${icon.name}`}
        className="flex w-full flex-1 flex-col items-center justify-between rounded-2xl p-4 text-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <div className="flex h-20 w-full items-center justify-center overflow-hidden px-1 text-ink transition-transform duration-200 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100">
          <IconSvg
            icon={icon}
            size={previewSize}
            strokeWidth={strokeWidth}
            className="max-h-full max-w-full"
          />
        </div>

        <div className="w-full pt-1">
          <p className="truncate text-xs font-medium text-ink">{icon.name}</p>
          <p className="mt-0.5 truncate font-mono text-xs text-muted">
            {icon.slug}
          </p>
        </div>
      </button>

      {/* Sibling quick-copy actions (visible on hover AND keyboard focus-within) */}
      <div className="absolute right-2 top-2 z-10 flex gap-1 opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100">
        <button
          type="button"
          title="Copy SVG"
          aria-label={`Copy ${icon.name} SVG`}
          onClick={() => onCopySvg(icon)}
          className="rounded-full bg-subtle px-2 py-0.5 text-xs font-medium text-navy transition hover:bg-ink hover:text-canvas cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary"
        >
          SVG
        </button>
        <button
          type="button"
          title="Copy HTML class"
          aria-label={`Copy ${icon.name} HTML class`}
          onClick={() => onCopyClass(icon)}
          className="rounded-full bg-subtle px-2 py-0.5 font-mono text-xs font-medium text-navy transition hover:bg-ink hover:text-canvas cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary"
        >
          &lt;i&gt;
        </button>
      </div>
    </article>
  );
});

export function IconsExplorer() {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("all");
  const [activeStyle, setActiveStyle] = useState<FilterStyle>("all");
  const [previewSize, setPreviewSize] = useState<number>(32);
  const [gridStrokeWidth, setGridStrokeWidth] = useState<number>(1.8);
  const [selectedIcon, setSelectedIcon] = useState<IconItem | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof document === "undefined") return false;
    return document.documentElement.classList.contains("dark");
  });

  const origin = useClientOrigin();
  const searchRef = useRef<HTMLInputElement>(null);
  const toastTimerRef = useRef<number | null>(null);

  const notify = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 2200);
  }, []);

  const toggleTheme = useCallback(() => {
    setDarkMode((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      try {
        localStorage.setItem("caw-theme", next ? "dark" : "light");
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inEditable =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchRef.current?.focus();
        searchRef.current?.select();
        return;
      }

      if (e.key === "/" && !inEditable) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const quickCopySvg = useCallback(
    async (icon: IconItem) => {
      try {
        const svg = buildSvgString(icon, {
          size: 24,
          strokeWidth: icon.fillMode === "stroke" ? gridStrokeWidth : undefined,
        });
        await navigator.clipboard.writeText(svg);
        notify(`Copied ${icon.name} SVG`);
      } catch {
        notify("Copy failed — open inspector to copy manually");
      }
    },
    [gridStrokeWidth, notify]
  );

  const quickCopyClass = useCallback(
    async (icon: IconItem) => {
      try {
        await navigator.clipboard.writeText(buildCawClassSnippet(icon));
        notify(`Copied .caw-${icon.slug}`);
      } catch {
        notify("Copy failed — open inspector to copy manually");
      }
    },
    [notify]
  );

  const filteredIcons = useMemo(
    () => searchIcons(ALL_ICONS, deferredQuery, activeCategory, activeStyle),
    [deferredQuery, activeCategory, activeStyle]
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: ALL_ICONS.length };
    for (const cat of CATEGORIES) {
      counts[cat.id] = ALL_ICONS.filter((i) => i.category === cat.id).length;
    }
    return counts;
  }, []);

  const jumpToCategory = (cat: FilterCategory) => {
    setActiveCategory(cat);
    setMobileMenuOpen(false);
    document.getElementById("icon-grid")?.scrollIntoView({ behavior: "smooth" });
  };

  const activeCategoryMeta = CATEGORIES.find((c) => c.id === activeCategory);
  const sarIcon = ICON_MAP["saudi-riyal"];
  const searchIcon = ICON_MAP["search"];
  const sunIcon = ICON_MAP["sun"];
  const moonIcon = ICON_MAP["moon"];
  const cdnTag = `<link rel="stylesheet" href="${origin || "https://icons.caw.dev"}/cdn/caw-icons.css" />`;

  const hasActiveFilters =
    query.trim().length > 0 ||
    activeCategory !== "all" ||
    activeStyle !== "all";

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      {/* Skip to content link for keyboard users */}
      <a
        href="#icon-grid"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Skip to icons
      </a>

      {/* Floating 3-Pill Frosted Navbar */}
      <header className="fixed inset-x-0 top-4 sm:top-5 z-40 pointer-events-none">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Left Pill: CAW Brand */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setActiveCategory("all");
              setActiveStyle("all");
              setQuery("");
              setMobileMenuOpen(false);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="pointer-events-auto flex h-11 items-center gap-2.5 rounded-full border border-line bg-surface/85 px-4 shadow-xs backdrop-blur-md transition hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span className="font-mono text-xs font-semibold text-primary">
              &lt;/&gt;
            </span>
            <span className="text-sm font-semibold tracking-tight text-ink">
              CAW Icons
            </span>
          </a>

          {/* Center Pill: Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="pointer-events-auto hidden md:flex h-11 items-center gap-1 rounded-full border border-line bg-surface/85 px-2 shadow-xs backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => jumpToCategory("all")}
              aria-pressed={activeCategory === "all"}
              className={`rounded-full px-3.5 py-1.5 text-sm transition cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary ${
                activeCategory === "all"
                  ? "font-semibold text-ink bg-subtle"
                  : "font-medium text-muted hover:text-ink"
              }`}
            >
              Icons
            </button>
            <button
              type="button"
              onClick={() => jumpToCategory("currencies")}
              aria-pressed={activeCategory === "currencies"}
              className={`rounded-full px-3.5 py-1.5 text-sm transition cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary ${
                activeCategory === "currencies"
                  ? "font-semibold text-ink bg-subtle"
                  : "font-medium text-muted hover:text-ink"
              }`}
            >
              Currencies
            </button>
            <button
              type="button"
              onClick={() => jumpToCategory("bw-brands")}
              aria-pressed={activeCategory === "bw-brands"}
              className={`rounded-full px-3.5 py-1.5 text-sm transition cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary ${
                activeCategory === "bw-brands"
                  ? "font-semibold text-ink bg-subtle"
                  : "font-medium text-muted hover:text-ink"
              }`}
            >
              BW brands
            </button>
            <a
              href="#cdn-docs"
              className="rounded-full px-3.5 py-1.5 text-sm font-medium text-muted transition hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary"
            >
              CDN &amp; docs
            </a>
          </nav>

          {/* Right Pill: Theme Toggle, API, Count & Mobile Menu */}
          <div className="pointer-events-auto flex h-11 items-center gap-1.5 rounded-full border border-line bg-surface/85 px-2.5 shadow-xs backdrop-blur-md">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
              title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
              className="grid size-8 place-items-center rounded-full text-muted transition hover:bg-subtle hover:text-ink cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary"
            >
              {darkMode && sunIcon ? (
                <IconSvg icon={sunIcon} size={16} />
              ) : moonIcon ? (
                <IconSvg icon={moonIcon} size={16} />
              ) : (
                <span className="text-xs">{darkMode ? "L" : "D"}</span>
              )}
            </button>
            <span className="h-4 w-px bg-line" aria-hidden="true" />
            <a
              href="/api/icons"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-block px-2 text-xs font-medium text-muted transition hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary"
            >
              JSON API
            </a>
            <span className="pr-1 font-mono text-xs text-muted">
              {ALL_ICONS.length}
            </span>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label="Toggle navigation menu"
              className="grid size-8 place-items-center rounded-full text-muted transition hover:bg-subtle hover:text-ink md:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                {mobileMenuOpen ? (
                  <path d="M6 6L18 18M18 6L6 18" />
                ) : (
                  <path d="M4 7H20M4 12H20M4 17H20" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="pointer-events-auto mx-4 mt-2 rounded-2xl border border-line bg-surface/95 p-2 shadow-lg backdrop-blur-md md:hidden"
          >
            <div className="flex flex-col gap-1">
              <button
                type="button"
                onClick={() => jumpToCategory("all")}
                className="rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-ink transition hover:bg-subtle cursor-pointer"
              >
                All Icons ({categoryCounts.all})
              </button>
              <button
                type="button"
                onClick={() => jumpToCategory("currencies")}
                className="rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-ink transition hover:bg-subtle cursor-pointer"
              >
                Currencies ({categoryCounts.currencies})
              </button>
              <button
                type="button"
                onClick={() => jumpToCategory("bw-brands")}
                className="rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-ink transition hover:bg-subtle cursor-pointer"
              >
                BW Brands ({categoryCounts["bw-brands"]})
              </button>
              <a
                href="#cdn-docs"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-ink transition hover:bg-subtle"
              >
                CDN &amp; Docs
              </a>
              <a
                href="/api/icons"
                target="_blank"
                rel="noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-primary transition hover:bg-subtle"
              >
                JSON API ↗
              </a>
            </div>
          </nav>
        )}
      </header>

      {/* Airy Minimalist Hero */}
      <section className="bg-subtle pt-28 pb-16 sm:pt-36 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-medium tracking-wide text-muted">
            Open developer icon library · v1.0
          </p>

          <h1 className="mx-auto mt-4 max-w-3xl text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight leading-tight text-ink">
            Minimal SVG &amp; CDN icons,{" "}
            <span className="text-primary">ready for code.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-muted">
            Copy clean SVG, HTML classes, React or Vue components. Featuring the
            official 2025 Saudi Riyal symbol, global currencies, and BW brands.
          </p>

          {/* Signature Hero Search Bar */}
          <div className="mx-auto mt-8 w-full max-w-3xl rounded-2xl border border-line bg-surface p-2 shadow-lg">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <div className="relative flex-1 min-w-0">
                <div className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-muted">
                  {searchIcon && <IconSvg icon={searchIcon} size={18} />}
                </div>
                <input
                  ref={searchRef}
                  type="text"
                  role="searchbox"
                  aria-label="Search icons by name, ISO code, tag, or brand"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") {
                      if (query) {
                        setQuery("");
                      } else {
                        searchRef.current?.blur();
                      }
                    }
                  }}
                  placeholder="Search icons, ISO codes (SAR, AED, PKR, USD), or brands..."
                  className="w-full rounded-xl bg-transparent py-2.5 pl-10 pr-16 text-sm text-ink placeholder:text-muted focus:outline-hidden"
                />
                <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                  {query && (
                    <button
                      type="button"
                      onClick={() => {
                        setQuery("");
                        searchRef.current?.focus();
                      }}
                      aria-label="Clear search"
                      className="grid size-6 place-items-center rounded-full bg-subtle text-xs text-muted transition hover:text-ink cursor-pointer"
                    >
                      ×
                    </button>
                  )}
                  <kbd className="pointer-events-none hidden sm:inline-block rounded-md border border-line bg-subtle px-1.5 py-0.5 font-mono text-xs text-muted">
                    /
                  </kbd>
                </div>
              </div>

              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(cdnTag);
                    notify("Copied CDN stylesheet tag");
                  } catch {
                    notify("Copy failed");
                  }
                }}
                className="inline-flex shrink-0 items-center justify-center rounded-full bg-obsidian px-5 py-2.5 text-xs sm:text-sm font-medium text-white transition-colors duration-200 hover:bg-primary cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary dark:bg-primary dark:text-obsidian dark:hover:bg-primary-hover"
              >
                Copy CDN link
              </button>
            </div>
          </div>

          {/* Quiet Quick Jumps */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs text-muted">
            <button
              type="button"
              onClick={() => sarIcon && setSelectedIcon(sarIcon)}
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-1.5 font-medium text-ink transition hover:border-primary hover:text-primary cursor-pointer"
            >
              {sarIcon && <IconSvg icon={sarIcon} size={14} />}
              Saudi Riyal (SAR)
            </button>
            <button
              type="button"
              onClick={() => jumpToCategory("currencies")}
              className="rounded-full border border-line bg-surface px-3.5 py-1.5 font-medium text-muted transition hover:border-primary/50 hover:text-ink cursor-pointer"
            >
              {categoryCounts["currencies"]} currencies
            </button>
            <button
              type="button"
              onClick={() => jumpToCategory("bw-brands")}
              className="rounded-full border border-line bg-surface px-3.5 py-1.5 font-medium text-muted transition hover:border-primary/50 hover:text-ink cursor-pointer"
            >
              {categoryCounts["bw-brands"]} BW brands
            </button>
          </div>
        </div>
      </section>

      {/* Main Icon Explorer */}
      <main id="icon-grid" className="flex-1 scroll-mt-24 bg-canvas py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Header + Controls */}
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <span className="text-xs font-medium tracking-wide text-muted">
                {activeCategory === "all"
                  ? "Complete collection"
                  : activeCategoryMeta?.label}
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-medium tracking-tight text-ink">
                {activeCategory === "all" ? (
                  <>
                    Browse all{" "}
                    <span className="text-primary">{ALL_ICONS.length} icons</span>
                  </>
                ) : (
                  <>
                    {activeCategoryMeta?.label}{" "}
                    <span className="text-primary">
                      ({categoryCounts[activeCategory]})
                    </span>
                  </>
                )}
              </h2>
              {activeCategoryMeta && (
                <p className="mt-1.5 text-sm text-muted">
                  {activeCategoryMeta.description}
                </p>
              )}
            </div>

            {/* Grid Preview Controls: Size & Stroke */}
            <div className="flex flex-wrap items-center gap-4">
              {/* Stroke Slider */}
              <div className="flex items-center gap-2.5">
                <label
                  htmlFor="grid-stroke-slider"
                  className="text-xs text-muted"
                >
                  Stroke
                </label>
                <input
                  id="grid-stroke-slider"
                  type="range"
                  min={1.2}
                  max={2.4}
                  step={0.1}
                  value={gridStrokeWidth}
                  onChange={(e) => setGridStrokeWidth(Number(e.target.value))}
                  className="w-24 accent-primary cursor-pointer"
                />
                <span className="w-7 font-mono text-xs text-ink">
                  {gridStrokeWidth.toFixed(1)}
                </span>
              </div>

              {/* Preview Size Selector */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted">Size</span>
                <div className="inline-flex rounded-full bg-subtle p-1">
                  {[20, 24, 32, 40].map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      aria-pressed={previewSize === sz}
                      onClick={() => setPreviewSize(sz)}
                      className={`rounded-full px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                        previewSize === sz
                          ? "bg-ink text-canvas"
                          : "text-muted hover:text-ink"
                      }`}
                    >
                      {sz}px
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Category + Style Filter Row */}
          <div className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
              <button
                type="button"
                aria-pressed={activeCategory === "all"}
                onClick={() => setActiveCategory("all")}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium transition cursor-pointer ${
                  activeCategory === "all"
                    ? "bg-ink text-canvas"
                    : "bg-subtle text-muted hover:text-ink"
                }`}
              >
                All ({categoryCounts.all})
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={activeCategory === cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium transition cursor-pointer ${
                    activeCategory === cat.id
                      ? "bg-ink text-canvas"
                      : "bg-subtle text-muted hover:text-ink"
                  }`}
                >
                  {cat.label} ({categoryCounts[cat.id]})
                </button>
              ))}
            </div>

            {/* Style / fillMode filter */}
            <div className="inline-flex shrink-0 self-start rounded-full border border-line bg-surface p-1 lg:self-auto">
              {STYLE_FILTERS.map((style) => (
                <button
                  key={style.id}
                  type="button"
                  aria-pressed={activeStyle === style.id}
                  onClick={() => setActiveStyle(style.id)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition cursor-pointer ${
                    activeStyle === style.id
                      ? "bg-primary text-white dark:text-obsidian"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  {style.label}
                </button>
              ))}
            </div>
          </div>

          {/* Result Line */}
          <div className="mt-6 mb-5 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
            <span>
              {filteredIcons.length}{" "}
              {filteredIcons.length === 1 ? "icon" : "icons"}
              {query ? ` for "${query}"` : ""}
              {activeStyle !== "all" ? ` · ${activeStyle}` : ""}
            </span>
            <div className="flex items-center gap-3">
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setActiveCategory("all");
                    setActiveStyle("all");
                  }}
                  className="font-medium text-primary hover:underline cursor-pointer"
                >
                  Reset filters
                </button>
              )}
              <span>Click any icon to inspect or copy</span>
            </div>
          </div>

          {/* Icon Grid */}
          {filteredIcons.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-line bg-subtle py-16 px-4 text-center">
              <p className="text-sm font-medium text-ink">
                No icons match {query ? `"${query}"` : "the selected filters"}
              </p>
              <p className="mt-1 text-xs text-muted">
                Try searching SAR, AED, PKR, empire, hotwheels, gear, or wallet.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setActiveCategory("all");
                  setActiveStyle("all");
                }}
                className="mt-5 rounded-full bg-ink px-5 py-2 text-xs font-medium text-canvas transition-colors hover:bg-primary hover:text-white cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              {filteredIcons.map((icon) => (
                <IconCard
                  key={icon.slug}
                  icon={icon}
                  previewSize={previewSize}
                  strokeWidth={gridStrokeWidth}
                  onSelect={setSelectedIcon}
                  onCopySvg={quickCopySvg}
                  onCopyClass={quickCopyClass}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      {/* CDN & Docs Section */}
      <CdnDocsSection origin={origin} onNotify={notify} />

      {/* Framed Minimal Obsidian Footer */}
      <footer className="bg-canvas px-4 pb-6 pt-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-3xl border border-line/20 bg-obsidian px-6 py-8 text-white sm:px-10">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-semibold text-primary">
                  &lt;/&gt;
                </span>
                <span className="text-sm font-semibold tracking-tight">
                  CAW Icons
                </span>
              </div>
              <p className="mt-1.5 text-xs text-slate-400">
                Open SVG, currency &amp; brand icons for modern developers.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-xs text-slate-400">
              <a
                href="/cdn/caw-icons.css"
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-white"
              >
                CDN CSS
              </a>
              <a
                href="/api/icons"
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-white"
              >
                JSON API
              </a>
              <a href="#cdn-docs" className="transition hover:text-white">
                Docs
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Inspector Modal */}
      <IconInspectorModal
        icon={selectedIcon}
        origin={origin}
        initialStrokeWidth={gridStrokeWidth}
        onClose={() => setSelectedIcon(null)}
        onNotify={notify}
        onSelectTag={(tag) => {
          setQuery(tag);
          setActiveCategory("all");
          setSelectedIcon(null);
          document
            .getElementById("icon-grid")
            ?.scrollIntoView({ behavior: "smooth" });
        }}
      />

      {/* Accessible Live Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 rounded-full bg-obsidian px-4 py-2 text-xs font-medium text-white shadow-lg ring-1 ring-white/10"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
