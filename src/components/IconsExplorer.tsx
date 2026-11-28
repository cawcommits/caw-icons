"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ALL_ICONS, CATEGORIES, ICON_MAP } from "@/data/icons";
import { IconCategory, IconItem } from "@/types/icon";
import { buildCawClassSnippet, buildSvgString } from "@/lib/icon-utils";
import { IconSvg } from "./IconSvg";
import { IconInspectorModal } from "./IconInspectorModal";
import { CdnDocsSection } from "./CdnDocsSection";

type FilterCategory = "all" | IconCategory;

export function IconsExplorer() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("all");
  const [previewSize, setPreviewSize] = useState<number>(32);
  const [selectedIcon, setSelectedIcon] = useState<IconItem | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [origin, setOrigin] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setOrigin(window.location.origin);

    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function notify(message: string) {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2000);
  }

  async function quickCopySvg(e: React.MouseEvent, icon: IconItem) {
    e.stopPropagation();
    const svg = buildSvgString(icon, { size: 24 });
    await navigator.clipboard.writeText(svg);
    notify(`Copied ${icon.name} SVG`);
  }

  async function quickCopyClass(e: React.MouseEvent, icon: IconItem) {
    e.stopPropagation();
    await navigator.clipboard.writeText(buildCawClassSnippet(icon));
    notify(`Copied .caw-${icon.slug}`);
  }

  const filteredIcons = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_ICONS.filter((icon) => {
      if (activeCategory !== "all" && icon.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      return (
        icon.name.toLowerCase().includes(q) ||
        icon.slug.toLowerCase().includes(q) ||
        icon.tags.some((t) => t.toLowerCase().includes(q)) ||
        icon.meta?.iso?.toLowerCase().includes(q) ||
        icon.meta?.country?.toLowerCase().includes(q) ||
        icon.meta?.brandProduct?.toLowerCase().includes(q)
      );
    });
  }, [query, activeCategory]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: ALL_ICONS.length };
    for (const cat of CATEGORIES) {
      counts[cat.id] = ALL_ICONS.filter((i) => i.category === cat.id).length;
    }
    return counts;
  }, []);

  const activeCategoryMeta = CATEGORIES.find((c) => c.id === activeCategory);
  const sarIcon = ICON_MAP["saudi-riyal"];
  const cdnTag = `<link rel="stylesheet" href="${origin || "https://icons.caw.dev"}/cdn/caw-icons.css" />`;

  return (
    <div className="min-h-screen flex flex-col bg-white text-ink">
      {/* Floating 3-Pill Frosted Navbar (per .agent design system) */}
      <header className="fixed inset-x-0 top-4 sm:top-5 z-40 pointer-events-none">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Left Pill: CAW Brand */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setActiveCategory("all");
              setQuery("");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="pointer-events-auto flex h-11 items-center gap-2.5 rounded-full border border-slate-200/70 bg-white/85 px-4 shadow-xs backdrop-blur-md transition hover:bg-white"
          >
            <span className="font-mono text-xs font-semibold text-primary">
              &lt;/&gt;
            </span>
            <span className="text-[13px] font-semibold tracking-tight text-ink">
              CAW Icons
            </span>
          </a>

          {/* Center Pill: Navigation */}
          <nav className="pointer-events-auto hidden md:flex h-11 items-center gap-1 rounded-full border border-slate-200/70 bg-white/85 px-2 shadow-xs backdrop-blur-md">
            <button
              type="button"
              onClick={() => {
                setActiveCategory("all");
                document.getElementById("icon-grid")?.scrollIntoView({ behavior: "smooth" });
              }}
              className={`rounded-full px-3.5 py-1.5 text-[13px] transition cursor-pointer ${
                activeCategory === "all"
                  ? "font-semibold text-ink bg-ice"
                  : "font-medium text-slate-600 hover:text-ink"
              }`}
            >
              Icons
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("currencies");
                document.getElementById("icon-grid")?.scrollIntoView({ behavior: "smooth" });
              }}
              className={`rounded-full px-3.5 py-1.5 text-[13px] transition cursor-pointer ${
                activeCategory === "currencies"
                  ? "font-semibold text-ink bg-ice"
                  : "font-medium text-slate-600 hover:text-ink"
              }`}
            >
              Currencies
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("bw-brands");
                document.getElementById("icon-grid")?.scrollIntoView({ behavior: "smooth" });
              }}
              className={`rounded-full px-3.5 py-1.5 text-[13px] transition cursor-pointer ${
                activeCategory === "bw-brands"
                  ? "font-semibold text-ink bg-ice"
                  : "font-medium text-slate-600 hover:text-ink"
              }`}
            >
              BW brands
            </button>
            <a
              href="#cdn-docs"
              className="rounded-full px-3.5 py-1.5 text-[13px] font-medium text-slate-600 transition hover:text-ink"
            >
              CDN &amp; docs
            </a>
          </nav>

          {/* Right Pill: API & Count */}
          <div className="pointer-events-auto flex h-11 items-center gap-2 rounded-full border border-slate-200/70 bg-white/85 px-3 shadow-xs backdrop-blur-md">
            <a
              href="/api/icons"
              target="_blank"
              rel="noreferrer"
              className="px-2 text-[13px] font-medium text-slate-700 transition hover:text-primary"
            >
              JSON API
            </a>
            <span className="h-4 w-px bg-slate-200" />
            <span className="pr-1 font-mono text-xs text-slate-500">
              {ALL_ICONS.length}
            </span>
          </div>
        </div>
      </header>

      {/* Airy Minimalist Hero on Ice Sky Canvas */}
      <section className="bg-ice pt-28 pb-16 sm:pt-36 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-medium tracking-wide text-slate-500">
            Open developer icon library · v1.0
          </p>

          <h1 className="mx-auto mt-4 max-w-3xl text-[34px] sm:text-[48px] md:text-[52px] lg:text-[56px] font-medium tracking-tight leading-[1.12] text-ink">
            Minimal SVG &amp; CDN icons,{" "}
            <span className="text-primary">ready for code.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-slate-500">
            Copy clean SVG, HTML classes, or React components. Featuring the
            official 2025 Saudi Riyal symbol, global currencies, and BW brands.
          </p>

          {/* Signature Hero Search Bar */}
          <div className="mx-auto mt-8 w-full max-w-[760px] rounded-2xl border border-slate-200/80 bg-white p-2 shadow-[0_12px_36px_rgba(15,53,74,0.08)]">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <div className="relative flex-1 min-w-0">
                <div className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-slate-400">
                  <IconSvg icon={ICON_MAP["search"]} size={18} />
                </div>
                <input
                  ref={searchRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search icons, ISO codes (SAR, AED, PKR, USD), or brands..."
                  className="w-full rounded-xl bg-transparent py-2.5 pl-10 pr-10 text-sm text-ink placeholder:text-slate-400 focus:outline-hidden"
                />
                <kbd className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 hidden sm:inline-block rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
                  /
                </kbd>
              </div>

              <button
                type="button"
                onClick={async () => {
                  await navigator.clipboard.writeText(cdnTag);
                  notify("Copied CDN stylesheet tag");
                }}
                className="inline-flex shrink-0 items-center justify-center rounded-full bg-black px-5 py-2.5 text-xs sm:text-sm font-medium text-white transition-colors duration-200 hover:bg-primary cursor-pointer"
              >
                Copy CDN link
              </button>
            </div>
          </div>

          {/* Quiet Quick Jumps */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500">
            <button
              type="button"
              onClick={() => sarIcon && setSelectedIcon(sarIcon)}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white px-3.5 py-1.5 font-medium text-ink transition hover:border-primary hover:text-primary cursor-pointer"
            >
              {sarIcon && <IconSvg icon={sarIcon} size={14} />}
              Saudi Riyal (SAR)
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("currencies");
                document.getElementById("icon-grid")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="rounded-full border border-slate-200/80 bg-white px-3.5 py-1.5 font-medium text-slate-600 transition hover:border-slate-300 hover:text-ink cursor-pointer"
            >
              {categoryCounts["currencies"]} currencies
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("bw-brands");
                document.getElementById("icon-grid")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="rounded-full border border-slate-200/80 bg-white px-3.5 py-1.5 font-medium text-slate-600 transition hover:border-slate-300 hover:text-ink cursor-pointer"
            >
              {categoryCounts["bw-brands"]} BW brands
            </button>
          </div>
        </div>
      </section>

      {/* Main Icon Explorer on Pure White Canvas */}
      <main id="icon-grid" className="flex-1 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Header + Controls */}
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <span className="text-xs font-medium tracking-wide text-slate-500">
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
                <p className="mt-1.5 text-sm text-slate-500">
                  {activeCategoryMeta.description}
                </p>
              )}
            </div>

            {/* Compact Size Selector */}
            <div className="flex items-center gap-3 self-start md:self-auto">
              <span className="text-xs text-slate-400">Preview</span>
              <div className="inline-flex rounded-full bg-ice p-1">
                {[24, 32, 40].map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setPreviewSize(sz)}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition cursor-pointer ${
                      previewSize === sz
                        ? "bg-black text-white"
                        : "text-slate-600 hover:text-ink"
                    }`}
                  >
                    {sz}px
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="mt-8 flex items-center gap-2 overflow-x-auto pb-2 [scrollbar-width:none]">
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium transition cursor-pointer ${
                activeCategory === "all"
                  ? "bg-black text-white"
                  : "bg-ice text-slate-600 hover:text-ink"
              }`}
            >
              All ({categoryCounts.all})
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium transition cursor-pointer ${
                  activeCategory === cat.id
                    ? "bg-black text-white"
                    : "bg-ice text-slate-600 hover:text-ink"
                }`}
              >
                {cat.label} ({categoryCounts[cat.id]})
              </button>
            ))}
          </div>

          {/* Result Line */}
          <div className="mt-6 mb-5 flex items-center justify-between text-xs text-slate-400">
            <span>
              {filteredIcons.length} {filteredIcons.length === 1 ? "icon" : "icons"}
              {query ? ` for "${query}"` : ""}
            </span>
            <span>Click any icon to inspect or copy</span>
          </div>

          {/* Minimalist Icon Grid */}
          {filteredIcons.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-slate-200/70 bg-ice/50 py-16 text-center">
              <p className="text-sm font-medium text-ink">
                No icons match &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Try searching SAR, AED, PKR, empire, hotwheels, or wallet.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setActiveCategory("all");
                }}
                className="mt-5 rounded-full bg-black px-5 py-2 text-xs font-medium text-white transition-colors hover:bg-primary cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {filteredIcons.map((icon) => (
                <div
                  key={icon.slug}
                  onClick={() => setSelectedIcon(icon)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedIcon(icon);
                    }
                  }}
                  className="group relative flex flex-col items-center justify-between rounded-2xl border border-slate-200/70 bg-white p-4 text-center transition duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {/* Subtle top-left micro label */}
                  {(icon.meta?.iso || icon.category === "bw-brands") && (
                    <span className="absolute left-3 top-2.5 font-mono text-[10px] font-medium text-slate-400">
                      {icon.meta?.iso ?? "BW"}
                    </span>
                  )}

                  {/* Quiet hover-only copy actions */}
                  <div className="absolute right-2 top-2 flex gap-1 opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                    <button
                      type="button"
                      title="Copy SVG"
                      onClick={(e) => quickCopySvg(e, icon)}
                      className="rounded-full bg-ice px-2 py-0.5 text-[10px] font-medium text-navy transition hover:bg-black hover:text-white cursor-pointer"
                    >
                      SVG
                    </button>
                    <button
                      type="button"
                      title="Copy HTML class"
                      onClick={(e) => quickCopyClass(e, icon)}
                      className="rounded-full bg-ice px-2 py-0.5 font-mono text-[10px] font-medium text-navy transition hover:bg-black hover:text-white cursor-pointer"
                    >
                      &lt;i&gt;
                    </button>
                  </div>

                  {/* Icon Stage */}
                  <div className="flex h-20 w-full items-center justify-center overflow-hidden px-1 text-ink transition-transform duration-200 group-hover:scale-105">
                    <IconSvg
                      icon={icon}
                      size={previewSize}
                      className="max-w-full max-h-full"
                    />
                  </div>

                  {/* Minimal Label */}
                  <div className="w-full pt-1">
                    <p className="truncate text-xs font-medium text-ink">
                      {icon.name}
                    </p>
                    <p className="mt-0.5 truncate font-mono text-[10px] text-slate-400">
                      {icon.slug}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* CDN & Docs Section on Ice Sky Canvas */}
      <CdnDocsSection origin={origin} onNotify={notify} />

      {/* Framed Minimal Obsidian Footer */}
      <footer className="bg-white px-4 pb-6 pt-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-3xl bg-obsidian px-6 py-8 text-white sm:px-10">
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
        onClose={() => setSelectedIcon(null)}
        onNotify={notify}
      />

      {/* Minimal Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-full bg-obsidian px-4 py-2 text-xs font-medium text-white shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
