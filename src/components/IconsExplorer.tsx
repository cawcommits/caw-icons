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
  const [previewColor, setPreviewColor] = useState<string>("");
  const [selectedIcon, setSelectedIcon] = useState<IconItem | null>(null);
  const [isDark, setIsDark] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [origin, setOrigin] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setOrigin(window.location.origin);

    const saved = window.localStorage.getItem("caw-icons-theme");
    const prefersDark =
      saved === "dark" ||
      (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches);
    setIsDark(prefersDark);
    document.documentElement.classList.toggle("dark", prefersDark);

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

  function toggleTheme() {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    window.localStorage.setItem("caw-icons-theme", next ? "dark" : "light");
  }

  function notify(message: string) {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2200);
  }

  async function quickCopySvg(e: React.MouseEvent, icon: IconItem) {
    e.stopPropagation();
    const svg = buildSvgString(icon, {
      size: 24,
      color: previewColor || undefined,
    });
    await navigator.clipboard.writeText(svg);
    notify(`Copied ${icon.name} SVG`);
  }

  async function quickCopyClass(e: React.MouseEvent, icon: IconItem) {
    e.stopPropagation();
    await navigator.clipboard.writeText(buildCawClassSnippet(icon));
    notify(`Copied <i class="caw caw-${icon.slug}">`);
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

  const bwLogoIcon = ICON_MAP["bw-logo-color"];
  const sarIcon = ICON_MAP["saudi-riyal"];
  const cdnTag = `<link rel="stylesheet" href="${origin || "https://icons.caw.dev"}/cdn/caw-icons.css" />`;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/85 dark:bg-[#090d16]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActiveCategory("all");
                setQuery("");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="flex items-center gap-2.5 group"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 dark:bg-sky-500 text-white dark:text-slate-950 font-mono text-xs font-black tracking-tight shadow-sm">
                &lt;/&gt;
              </div>
              <div className="flex flex-col">
                <span className="text-base font-bold tracking-tight text-slate-900 dark:text-white leading-none">
                  CAW Icons
                </span>
                <span className="text-[10px] font-mono font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                  caw · dev icon kit
                </span>
              </div>
            </a>

            <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("all");
                  document.getElementById("icon-grid")?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`rounded-lg px-3 py-1.5 transition cursor-pointer ${
                  activeCategory === "all"
                    ? "bg-sky-50 dark:bg-sky-500/15 text-sky-700 dark:text-sky-300"
                    : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                All Icons
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("currencies");
                  document.getElementById("icon-grid")?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`rounded-lg px-3 py-1.5 transition cursor-pointer flex items-center gap-1.5 ${
                  activeCategory === "currencies"
                    ? "bg-sky-50 dark:bg-sky-500/15 text-sky-700 dark:text-sky-300"
                    : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                Currencies
                <span className="rounded bg-emerald-100 dark:bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                  SAR ⃁
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("bw-brands");
                  document.getElementById("icon-grid")?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`rounded-lg px-3 py-1.5 transition cursor-pointer ${
                  activeCategory === "bw-brands"
                    ? "bg-sky-50 dark:bg-sky-500/15 text-sky-700 dark:text-sky-300"
                    : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                BW Brands
              </button>
              <a
                href="#cdn-docs"
                className="rounded-lg px-3 py-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              >
                CDN &amp; Docs
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href="/api/icons"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:border-sky-400 hover:text-sky-600 dark:hover:text-sky-400 transition"
            >
              API JSON
              <span className="rounded bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 font-mono text-[10px]">
                {ALL_ICONS.length}
              </span>
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-sky-400 hover:text-sky-600 transition cursor-pointer"
            >
              {isDark ? (
                <IconSvg icon={ICON_MAP["sun"]} size={18} />
              ) : (
                <IconSvg icon={ICON_MAP["moon"]} size={18} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 dark:border-slate-800 bg-gradient-to-b from-slate-100/80 via-white to-slate-50 dark:from-slate-900/60 dark:via-[#0b1120] dark:to-[#090d16]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 px-3 py-1 text-xs font-medium text-slate-700 dark:text-slate-300 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                CAW Open Icon Library · {ALL_ICONS.length} Custom SVG Icons
              </div>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
                Crisp SVG, CDN &amp; Font Icons for{" "}
                <span className="bg-gradient-to-r from-sky-600 via-blue-500 to-cyan-400 bg-clip-text text-transparent">
                  Every Developer
                </span>
              </h1>

              <p className="mt-4 max-w-2xl text-base text-slate-600 dark:text-slate-300">
                Built like Bootstrap Icons &amp; Font Awesome. Copy inline SVG,
                React components, or drop in our one-line CDN to use{" "}
                <code className="rounded bg-slate-200/70 dark:bg-slate-800 px-1.5 py-0.5 font-mono text-xs text-sky-700 dark:text-sky-300">
                  &lt;i class=&quot;caw caw-saudi-riyal&quot;&gt;&lt;/i&gt;
                </code>{" "}
                anywhere. Includes global currencies, official Saudi Riyal, and brand packs.
              </p>

              {/* Hero One-Click CDN Bar */}
              <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center">
                <div className="flex flex-1 items-center justify-between gap-2 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-950 px-3.5 py-2.5 shadow-sm">
                  <code className="truncate font-mono text-xs text-sky-200">
                    {cdnTag}
                  </code>
                  <button
                    type="button"
                    onClick={async () => {
                      await navigator.clipboard.writeText(cdnTag);
                      notify("Copied CDN stylesheet tag!");
                    }}
                    className="shrink-0 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-500 transition cursor-pointer"
                  >
                    Copy CDN
                  </button>
                </div>
                <a
                  href="#cdn-docs"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-sky-400 hover:text-sky-600 transition"
                >
                  Read Docs
                </a>
              </div>
            </div>

            {/* Hero Featured Spotlight Card */}
            <div className="grid grid-cols-2 gap-3">
              {/* Saudi Riyal Featured Card */}
              <button
                type="button"
                onClick={() => sarIcon && setSelectedIcon(sarIcon)}
                className="group col-span-2 flex items-center justify-between rounded-2xl border border-emerald-200/80 dark:border-emerald-800/60 bg-white dark:bg-slate-900/90 p-5 text-left shadow-sm hover:border-emerald-400 hover:shadow-md transition cursor-pointer"
              >
                <div>
                  <span className="inline-flex items-center rounded-md bg-emerald-100 dark:bg-emerald-500/20 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                    NEW · Official SAMA 2025
                  </span>
                  <h2 className="mt-2 text-base font-bold text-slate-900 dark:text-white">
                    Saudi Riyal Symbol (U+20C1)
                  </h2>
                  <p className="mt-0.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                    caw-saudi-riyal · 4 variants included
                  </p>
                </div>
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 group-hover:scale-105 transition">
                  {sarIcon && <IconSvg icon={sarIcon} size={38} strokeWidth={2} />}
                </div>
              </button>

              {/* Currencies Quick Card */}
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("currencies");
                  document.getElementById("icon-grid")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 text-left shadow-sm hover:border-sky-400 transition cursor-pointer"
              >
                <div className="flex items-center gap-2 text-sky-600 dark:text-sky-400">
                  <IconSvg icon={ICON_MAP["uae-dirham"]} size={22} />
                  <IconSvg icon={ICON_MAP["pakistani-rupee"]} size={22} />
                  <IconSvg icon={ICON_MAP["us-dollar"]} size={22} />
                  <IconSvg icon={ICON_MAP["euro"]} size={22} />
                </div>
                <p className="mt-3 text-sm font-bold text-slate-900 dark:text-white">
                  {categoryCounts["currencies"]} Global Currencies
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  GCC, Asia, Europe &amp; Crypto
                </p>
              </button>

              {/* BW Brands Quick Card */}
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("bw-brands");
                  document.getElementById("icon-grid")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 text-left shadow-sm hover:border-sky-400 transition cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  {bwLogoIcon && <IconSvg icon={bwLogoIcon} size={20} />}
                  <IconSvg icon={ICON_MAP["gh-logo"]} size={22} />
                  <IconSvg icon={ICON_MAP["empire-emblem"]} size={22} />
                </div>
                <p className="mt-3 text-sm font-bold text-slate-900 dark:text-white">
                  {categoryCounts["bw-brands"]} BW Brand Icons
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  BW, Empire, GH, Hotwheels &amp; Zone
                </p>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Explorer */}
      <main
        id="icon-grid"
        className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8"
      >
        {/* Sticky Search & Filter Controls */}
        <div className="sticky top-16 z-30 -mx-4 px-4 py-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 bg-slate-50/90 dark:bg-[#090d16]/90 backdrop-blur-md border-b border-slate-200/70 dark:border-slate-800/70">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            {/* Search input */}
            <div className="relative flex-1 max-w-xl">
              <div className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-slate-400">
                <IconSvg icon={ICON_MAP["search"]} size={18} />
              </div>
              <input
                ref={searchRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search icons by name, currency ISO (SAR, PKR, AED, USD), or brand..."
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 py-2.5 pl-10 pr-12 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
              />
              <kbd className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 hidden sm:inline-block rounded border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-slate-500">
                /
              </kbd>
            </div>

            {/* Preview Size & Color Controls */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-1">
                {[24, 32, 44].map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setPreviewSize(sz)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                      previewSize === sz
                        ? "bg-sky-600 text-white"
                        : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                  >
                    {sz}px
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-2.5 py-1.5">
                {[
                  { label: "Auto", val: "" },
                  { label: "Sky", val: "#0284c7" },
                  { label: "Emerald", val: "#059669" },
                  { label: "Amber", val: "#d97706" },
                  { label: "Rose", val: "#e11d48" },
                ].map((c) => (
                  <button
                    key={c.label}
                    type="button"
                    title={`Preview color: ${c.label}`}
                    onClick={() => setPreviewColor(c.val)}
                    className={`h-5 w-5 rounded-full border transition cursor-pointer ${
                      previewColor === c.val
                        ? "ring-2 ring-sky-500 ring-offset-1 dark:ring-offset-slate-900"
                        : "border-slate-300 dark:border-slate-700"
                    }`}
                    style={{
                      background:
                        c.val ||
                        "linear-gradient(135deg, #0f172a 50%, #cbd5e1 50%)",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                activeCategory === "all"
                  ? "bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950"
                  : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-sky-400"
              }`}
            >
              All Icons ({categoryCounts.all})
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`shrink-0 flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  activeCategory === cat.id
                    ? "bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950"
                    : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-sky-400"
                }`}
              >
                {cat.label}
                <span className="opacity-70">({categoryCounts[cat.id]})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Dedicated Section Banner when viewing Currencies or BW Brands */}
        {activeCategory === "bw-brands" && (
          <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-sky-200 dark:border-sky-900/70 bg-gradient-to-r from-[#004c7a] to-sky-600 p-6 text-white sm:flex-row sm:items-center sm:justify-between shadow-sm">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-16 shrink-0 items-center justify-center rounded-2xl bg-white p-2 shadow-md">
                {bwLogoIcon && <IconSvg icon={bwLogoIcon} size={26} />}
              </div>
              <div>
                <h2 className="text-lg font-bold">BW Brands Section</h2>
                <p className="text-xs text-sky-100 sm:text-sm">
                  BizWave monogram, Empire Developments, Empire Emblem, GH, Hotwheels Car Rental, Zone Tourism &amp; BW suite icons.
                </p>
              </div>
            </div>
            <span className="inline-flex w-fit items-center rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
              {categoryCounts["bw-brands"]} Brand Assets
            </span>
          </div>
        )}

        {activeCategory === "currencies" && (
          <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-emerald-200 dark:border-emerald-900/70 bg-gradient-to-r from-emerald-700 to-teal-600 p-6 text-white sm:flex-row sm:items-center sm:justify-between shadow-sm">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
                {sarIcon && <IconSvg icon={sarIcon} size={34} color="#ffffff" strokeWidth={2.1} />}
              </div>
              <div>
                <h2 className="text-lg font-bold">Global Currencies &amp; Official Saudi Riyal (⃁)</h2>
                <p className="text-xs text-emerald-100 sm:text-sm">
                  Includes the 2025 SAMA Saudi Riyal (U+20C1), UAE Dirham, GCC, South Asian, European, Americas &amp; Crypto symbols.
                </p>
              </div>
            </div>
            <span className="inline-flex w-fit items-center rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
              {categoryCounts["currencies"]} Currency Icons
            </span>
          </div>
        )}

        {/* Result summary */}
        <div className="mt-6 mb-4 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>
            Showing <strong className="text-slate-900 dark:text-white">{filteredIcons.length}</strong>{" "}
            {filteredIcons.length === 1 ? "icon" : "icons"}
            {query ? ` matching "${query}"` : ""}
          </span>
          <span>Click any icon for SVG, CDN, FA &amp; React code</span>
        </div>

        {/* Icons Grid */}
        {filteredIcons.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 py-16 text-center">
            <p className="text-base font-semibold text-slate-700 dark:text-slate-200">
              No icons found for &ldquo;{query}&rdquo;
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Try searching &ldquo;SAR&rdquo;, &ldquo;riyal&rdquo;, &ldquo;empire&rdquo;, &ldquo;hotwheels&rdquo;, or clear filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveCategory("all");
              }}
              className="mt-4 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 transition cursor-pointer"
            >
              Reset Filters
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
                className="group relative flex flex-col items-center justify-between rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-4 text-center transition hover:-translate-y-0.5 hover:border-sky-400 dark:hover:border-sky-500/70 hover:shadow-md cursor-pointer focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                {/* Micro badge */}
                {(icon.meta?.iso || icon.category === "bw-brands") && (
                  <span
                    className={`absolute left-2.5 top-2.5 rounded px-1.5 py-0.5 text-[10px] font-bold tracking-wide ${
                      icon.category === "bw-brands"
                        ? "bg-sky-100 dark:bg-sky-500/20 text-sky-700 dark:text-sky-300"
                        : icon.meta?.iso === "SAR"
                          ? "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300"
                          : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                    }`}
                  >
                    {icon.meta?.iso ?? "BW"}
                  </span>
                )}

                {/* Quick hover copy actions */}
                <div className="absolute right-2 top-2 flex gap-1 opacity-0 group-hover:opacity-100 transition">
                  <button
                    type="button"
                    title="Copy SVG"
                    onClick={(e) => quickCopySvg(e, icon)}
                    className="rounded-md bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 dark:text-slate-300 hover:bg-sky-600 hover:text-white transition cursor-pointer"
                  >
                    SVG
                  </button>
                  <button
                    type="button"
                    title="Copy <i> class"
                    onClick={(e) => quickCopyClass(e, icon)}
                    className="rounded-md bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-600 dark:text-slate-300 hover:bg-sky-600 hover:text-white transition cursor-pointer"
                  >
                    &lt;i&gt;
                  </button>
                </div>

                {/* Icon visual */}
                <div className="flex h-20 w-full items-center justify-center overflow-hidden px-1 text-slate-800 dark:text-slate-100 group-hover:scale-105 transition-transform duration-150">
                  <IconSvg
                    icon={icon}
                    size={previewSize}
                    color={previewColor || undefined}
                    className="max-w-full max-h-full"
                  />
                </div>

                {/* Name & slug */}
                <div className="w-full pt-1">
                  <p className="truncate text-xs font-semibold text-slate-800 dark:text-slate-100">
                    {icon.name}
                  </p>
                  <p className="truncate font-mono text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">
                    {icon.slug}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* CDN & Usage Documentation */}
      <CdnDocsSection origin={origin} onNotify={notify} />

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-xs text-slate-500 dark:text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-slate-900 dark:bg-sky-500 font-mono text-[10px] font-black text-white dark:text-slate-950">
              &lt;/&gt;
            </span>
            <span>
              <strong className="text-slate-800 dark:text-slate-200">CAW Icons</strong> — Open Developer Icon Library by CAW
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a href="/cdn/caw-icons.css" target="_blank" rel="noreferrer" className="hover:text-sky-600 transition">
              CDN CSS
            </a>
            <a href="/api/icons" target="_blank" rel="noreferrer" className="hover:text-sky-600 transition">
              JSON API
            </a>
            <a href="#cdn-docs" className="hover:text-sky-600 transition">
              Documentation
            </a>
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

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl bg-slate-900 dark:bg-sky-600 px-4 py-2.5 text-xs font-semibold text-white shadow-lg">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          {toast}
        </div>
      )}
    </div>
  );
}
