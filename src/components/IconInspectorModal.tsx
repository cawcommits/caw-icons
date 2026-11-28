"use client";

import React, { useEffect, useRef, useState } from "react";
import { IconItem } from "@/types/icon";
import {
  buildCawClassSnippet,
  buildCdnSnippet,
  buildFaClassSnippet,
  buildImgSnippet,
  buildReactSnippet,
  buildSvgString,
  buildVueSnippet,
} from "@/lib/icon-utils";
import { IconSvg } from "./IconSvg";

interface IconInspectorModalProps {
  icon: IconItem | null;
  origin: string;
  initialStrokeWidth?: number;
  onClose: () => void;
  onNotify: (message: string) => void;
  onSelectTag?: (tag: string) => void;
}

type CodeTab = "svg" | "react" | "vue" | "caw" | "fa" | "cdn" | "img";
type StageBg = "ice" | "white" | "dark" | "checker";

const PRESET_COLORS = [
  { label: "Current color", value: "" },
  { label: "Primary", value: "#01ACED" },
  { label: "Navy", value: "#0F354A" },
  { label: "Slate", value: "#475569" },
  { label: "Obsidian", value: "#050505" },
];

const OPTICAL_SIZES = [16, 24, 32, 48] as const;

export function IconInspectorModal({
  icon,
  origin,
  initialStrokeWidth = 1.8,
  onClose,
  onNotify,
  onSelectTag,
}: IconInspectorModalProps) {
  const [tab, setTab] = useState<CodeTab>("svg");
  const [size, setSize] = useState(56);
  const [strokeWidth, setStrokeWidth] = useState(initialStrokeWidth);
  const [color, setColor] = useState("");
  const [stageBg, setStageBg] = useState<StageBg>("ice");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  // Sync strokeWidth when opening a new icon
  const iconSlug = icon?.slug ?? null;
  const prevSlugRef = useRef<string | null>(null);
  if (iconSlug !== prevSlugRef.current) {
    prevSlugRef.current = iconSlug;
    if (iconSlug !== null) {
      setStrokeWidth(initialStrokeWidth);
      setCopiedKey(null);
    }
  }

  // Body scroll lock, Escape handling, focus trap & focus restoration
  useEffect(() => {
    if (!icon) return;

    previouslyFocusedRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previouslyFocusedRef.current?.focus();
    };
  }, [icon, onClose]);

  if (!icon) return null;

  const activeColor = color || undefined;
  const activeStroke = icon.fillMode === "stroke" ? strokeWidth : undefined;
  const svgString = buildSvgString(icon, {
    size: 24,
    color: activeColor,
    strokeWidth: activeStroke,
  });

  const codeSnippets: Record<CodeTab, { label: string; code: string }> = {
    svg: { label: "SVG", code: svgString },
    react: {
      label: "React",
      code: buildReactSnippet(icon, {
        color: activeColor,
        strokeWidth: activeStroke,
      }),
    },
    vue: {
      label: "Vue",
      code: buildVueSnippet(icon, {
        color: activeColor,
        strokeWidth: activeStroke,
      }),
    },
    caw: { label: "HTML", code: buildCawClassSnippet(icon) },
    fa: { label: "FA class", code: buildFaClassSnippet(icon) },
    cdn: { label: "CDN", code: buildCdnSnippet(origin, icon) },
    img: { label: "Image URL", code: buildImgSnippet(origin, icon) },
  };

  async function copyText(text: string, key: string, label: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      onNotify(`Copied ${label}`);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      onNotify("Copy failed — select and copy manually.");
    }
  }

  function downloadSvg() {
    if (!icon) return;
    const fullSvg = buildSvgString(icon, {
      size: 64,
      color: activeColor ?? (icon.fillMode === "brand" ? undefined : "#111827"),
      strokeWidth: activeStroke,
    });
    const blob = new Blob([fullSvg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${icon.slug}.svg`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify(`Downloaded ${icon.slug}.svg`);
  }

  function downloadPng() {
    if (!icon) return;
    const exportHeight = 512;
    const parts = (icon.viewBox ?? "0 0 24 24").split(/\s+/).map(Number);
    const ratio = (parts[2] || 24) / (parts[3] || 24);
    const exportWidth =
      ratio > 1.2 ? Math.round(exportHeight * ratio) : exportHeight;

    const fullSvg = buildSvgString(icon, {
      size: exportHeight,
      color: activeColor ?? (icon.fillMode === "brand" ? undefined : "#111827"),
      strokeWidth: activeStroke,
    });
    const img = new Image();
    const svgBlob = new Blob([fullSvg], {
      type: "image/svg+xml;charset=utf-8",
    });
    const url = URL.createObjectURL(svgBlob);
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = exportWidth;
      canvas.height = exportHeight;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(img, 0, 0, exportWidth, exportHeight);
        const pngUrl = canvas.toDataURL("image/png");
        const a = document.createElement("a");
        a.href = pngUrl;
        a.download = `${icon.slug}-512px.png`;
        a.click();
        onNotify(`Downloaded ${icon.slug}-512px.png`);
      }
      URL.revokeObjectURL(url);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      onNotify("PNG export failed — try downloading SVG instead.");
    };
    img.src = url;
  }

  const stageStyles: Record<StageBg, string> = {
    ice: "bg-subtle text-ink",
    white: "bg-white text-slate-900",
    dark: "bg-obsidian text-white",
    checker: "checkerboard text-ink",
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/55 backdrop-blur-xs p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="inspector-modal-title"
    >
      <div
        ref={dialogRef}
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border border-line bg-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5 sm:px-8">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2
                id="inspector-modal-title"
                className="text-lg font-medium tracking-tight text-ink"
              >
                {icon.name}
              </h2>
              <span className="rounded-full bg-subtle px-2.5 py-0.5 text-xs font-medium capitalize text-navy">
                {icon.fillMode}
              </span>
              {icon.meta?.iso && (
                <span className="rounded-full bg-subtle px-2.5 py-0.5 text-xs font-medium text-navy">
                  {icon.meta.iso}
                </span>
              )}
              {icon.meta?.unicode && (
                <span className="rounded-full border border-line bg-canvas px-2.5 py-0.5 font-mono text-xs text-muted">
                  {icon.meta.unicode}
                </span>
              )}
            </div>
            <p className="mt-1 font-mono text-xs text-muted">
              .caw-{icon.slug} · .fa-{icon.slug}
              {icon.meta?.country ? ` · ${icon.meta.country}` : ""}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-muted transition hover:bg-subtle hover:text-ink cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            aria-label="Close inspector"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="grid gap-6 p-6 sm:p-8 md:grid-cols-12">
          {/* Preview Column */}
          <div className="flex flex-col gap-4 md:col-span-5">
            <div
              className={`relative flex h-44 items-center justify-center overflow-hidden rounded-2xl border border-line p-4 transition-colors ${stageStyles[stageBg]}`}
            >
              <IconSvg
                icon={icon}
                size={size}
                color={activeColor}
                strokeWidth={strokeWidth}
                className="max-h-full max-w-full"
              />
              <div
                role="group"
                aria-label="Preview stage background"
                className="absolute right-2.5 top-2.5 flex gap-1 rounded-full border border-line bg-surface/90 p-0.5 backdrop-blur-xs"
              >
                {(["ice", "white", "dark", "checker"] as StageBg[]).map(
                  (mode) => (
                    <button
                      key={mode}
                      type="button"
                      aria-pressed={stageBg === mode}
                      onClick={() => setStageBg(mode)}
                      className={`rounded-full px-2 py-0.5 text-xs font-medium capitalize transition cursor-pointer ${
                        stageBg === mode
                          ? "bg-ink text-canvas"
                          : "text-muted hover:text-ink"
                      }`}
                    >
                      {mode}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Multi-Size Optical Preview Strip */}
            <div className="flex items-end justify-between rounded-2xl border border-line bg-subtle px-4 py-3 text-ink">
              {OPTICAL_SIZES.map((sz) => (
                <div key={sz} className="flex flex-col items-center gap-1.5">
                  <div className="flex h-12 items-center justify-center">
                    <IconSvg
                      icon={icon}
                      size={sz}
                      color={activeColor}
                      strokeWidth={strokeWidth}
                      className="max-h-full max-w-full"
                    />
                  </div>
                  <span className="font-mono text-xs text-muted">{sz}px</span>
                </div>
              ))}
            </div>

            {/* Sliders & Color */}
            <div className="space-y-3">
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-muted">
                  <label htmlFor="inspector-size-slider">Size</label>
                  <span className="font-mono text-ink">{size}px</span>
                </div>
                <input
                  id="inspector-size-slider"
                  type="range"
                  min={16}
                  max={96}
                  value={size}
                  onChange={(e) => setSize(Number(e.target.value))}
                  className="w-full accent-primary cursor-pointer"
                />
              </div>

              {icon.fillMode === "stroke" && (
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-muted">
                    <label htmlFor="inspector-stroke-slider">Stroke</label>
                    <span className="font-mono text-ink">
                      {strokeWidth.toFixed(1)}
                    </span>
                  </div>
                  <input
                    id="inspector-stroke-slider"
                    type="range"
                    min={1.2}
                    max={2.6}
                    step={0.1}
                    value={strokeWidth}
                    onChange={(e) => setStrokeWidth(Number(e.target.value))}
                    className="w-full accent-primary cursor-pointer"
                  />
                </div>
              )}

              {icon.fillMode !== "brand" && (
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs text-muted">
                    <span>Color</span>
                    <span className="font-mono text-xs text-muted">
                      {color || "currentColor"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {PRESET_COLORS.map((c) => (
                      <button
                        key={c.label}
                        type="button"
                        title={c.label}
                        aria-label={c.label}
                        aria-pressed={color === c.value}
                        onClick={() => setColor(c.value)}
                        className={`size-5 rounded-full border transition cursor-pointer ${
                          color === c.value
                            ? "ring-2 ring-primary ring-offset-2 ring-offset-surface"
                            : "border-line"
                        }`}
                        style={{ background: c.value || "#111827" }}
                      />
                    ))}
                    <input
                      type="color"
                      aria-label="Custom icon color"
                      value={color || "#01ACED"}
                      onChange={(e) => setColor(e.target.value)}
                      title="Custom color"
                      className="size-5 cursor-pointer rounded-full border-0 bg-transparent p-0"
                    />
                    {(color || strokeWidth !== 1.8 || size !== 56) && (
                      <button
                        type="button"
                        onClick={() => {
                          setColor("");
                          setStrokeWidth(1.8);
                          setSize(56);
                        }}
                        className="ml-auto text-xs font-medium text-primary hover:underline cursor-pointer"
                      >
                        Reset
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Downloads */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={downloadSvg}
                className="inline-flex items-center justify-center rounded-full bg-obsidian px-4 py-2 text-xs font-medium text-white transition-colors duration-200 hover:bg-primary cursor-pointer dark:bg-primary dark:text-obsidian dark:hover:bg-primary-hover"
              >
                Download SVG
              </button>
              <button
                type="button"
                onClick={downloadPng}
                className="inline-flex items-center justify-center rounded-full border border-line bg-surface px-4 py-2 text-xs font-medium text-ink transition-colors duration-200 hover:bg-subtle cursor-pointer"
              >
                Download PNG
              </button>
            </div>
          </div>

          {/* Code Column */}
          <div className="flex flex-col gap-4 min-w-0 md:col-span-7">
            <div
              role="tablist"
              aria-label="Code export formats"
              className="flex flex-wrap gap-1 rounded-2xl bg-subtle p-1"
            >
              {(Object.keys(codeSnippets) as CodeTab[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={tab === key}
                  onClick={() => setTab(key)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                    tab === key
                      ? "bg-ink text-canvas"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  {codeSnippets[key].label}
                </button>
              ))}
            </div>

            <div
              role="tabpanel"
              className="overflow-hidden rounded-2xl border border-line/20 bg-obsidian text-slate-100"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                <span className="text-xs font-medium text-slate-400">
                  {codeSnippets[tab].label}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    copyText(
                      codeSnippets[tab].code,
                      tab,
                      codeSnippets[tab].label
                    )
                  }
                  className="rounded-full bg-white px-3 py-1 text-xs font-medium text-black transition-colors hover:bg-primary hover:text-white cursor-pointer"
                >
                  {copiedKey === tab ? "Copied" : "Copy"}
                </button>
              </div>
              <pre className="max-h-60 overflow-x-auto overflow-y-auto p-4 font-mono text-xs leading-relaxed text-slate-200">
                <code>{codeSnippets[tab].code}</code>
              </pre>
            </div>

            {/* Quick Copy Row */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => copyText(svgString, "q-svg", "SVG")}
                className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-ink transition hover:border-primary/50 hover:bg-subtle cursor-pointer"
              >
                {copiedKey === "q-svg" ? "Copied SVG" : "Copy raw SVG"}
              </button>
              <button
                type="button"
                onClick={() =>
                  copyText(buildCawClassSnippet(icon), "q-caw", "HTML class")
                }
                className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-ink transition hover:border-primary/50 hover:bg-subtle cursor-pointer"
              >
                {copiedKey === "q-caw" ? "Copied HTML" : "Copy <i> tag"}
              </button>
              <button
                type="button"
                onClick={() =>
                  copyText(buildFaClassSnippet(icon), "q-fa", "FA class")
                }
                className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-ink transition hover:border-primary/50 hover:bg-subtle cursor-pointer"
              >
                {copiedKey === "q-fa" ? "Copied FA" : "Copy FA syntax"}
              </button>
            </div>

            {/* Clickable Tags */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {icon.tags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => onSelectTag?.(tag)}
                  className="rounded-full bg-subtle px-2.5 py-0.5 text-xs text-muted transition hover:text-primary cursor-pointer"
                >
                  #{tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
