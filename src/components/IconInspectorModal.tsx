"use client";

import React, { useEffect, useState } from "react";
import { IconItem } from "@/types/icon";
import {
  buildCawClassSnippet,
  buildCdnSnippet,
  buildFaClassSnippet,
  buildImgSnippet,
  buildReactSnippet,
  buildSvgString,
} from "@/lib/icon-utils";
import { IconSvg } from "./IconSvg";

interface IconInspectorModalProps {
  icon: IconItem | null;
  origin: string;
  onClose: () => void;
  onNotify: (message: string) => void;
}

type CodeTab = "caw" | "fa" | "cdn" | "svg" | "react" | "img";
type StageBg = "light" | "dark" | "checker";

const PRESET_COLORS = [
  { label: "Default", value: "" },
  { label: "Sky Blue", value: "#0284c7" },
  { label: "Deep Navy", value: "#004c7a" },
  { label: "Emerald", value: "#059669" },
  { label: "Amber", value: "#d97706" },
  { label: "Rose", value: "#e11d48" },
  { label: "Slate", value: "#0f172a" },
  { label: "White", value: "#ffffff" },
];

export function IconInspectorModal({
  icon,
  origin,
  onClose,
  onNotify,
}: IconInspectorModalProps) {
  const [tab, setTab] = useState<CodeTab>("caw");
  const [size, setSize] = useState(56);
  const [strokeWidth, setStrokeWidth] = useState(1.8);
  const [color, setColor] = useState("");
  const [stageBg, setStageBg] = useState<StageBg>("checker");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (!icon) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [icon, onClose]);

  if (!icon) return null;

  const activeColor = color || undefined;
  const svgString = buildSvgString(icon, {
    size: 24,
    color: activeColor,
    strokeWidth: icon.fillMode === "stroke" ? strokeWidth : undefined,
  });

  const codeSnippets: Record<CodeTab, { label: string; code: string }> = {
    caw: {
      label: "HTML (caw)",
      code: buildCawClassSnippet(icon),
    },
    fa: {
      label: "FA Style",
      code: buildFaClassSnippet(icon),
    },
    cdn: {
      label: "CDN",
      code: buildCdnSnippet(origin, icon),
    },
    svg: {
      label: "SVG",
      code: svgString,
    },
    react: {
      label: "React / JSX",
      code: buildReactSnippet(icon),
    },
    img: {
      label: "Image URL",
      code: buildImgSnippet(origin, icon),
    },
  };

  async function copyText(text: string, key: string, label: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      onNotify(`Copied ${label} to clipboard`);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      onNotify("Copy failed — please select and copy manually.");
    }
  }

  function downloadSvg() {
    if (!icon) return;
    const fullSvg = buildSvgString(icon, {
      size: 64,
      color: activeColor ?? (icon.fillMode === "brand" ? undefined : "#0f172a"),
      strokeWidth: icon.fillMode === "stroke" ? strokeWidth : undefined,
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
    const exportWidth = ratio > 1.2 ? Math.round(exportHeight * ratio) : exportHeight;

    const fullSvg = buildSvgString(icon, {
      size: exportHeight,
      color: activeColor ?? (icon.fillMode === "brand" ? undefined : "#0f172a"),
      strokeWidth: icon.fillMode === "stroke" ? strokeWidth : undefined,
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
    img.src = url;
  }

  const stageClass =
    stageBg === "dark"
      ? "bg-slate-950 text-white"
      : stageBg === "light"
        ? "bg-white text-slate-900"
        : "checkerboard bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${icon.name} inspector`}
    >
      <div
        className="w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 px-6 py-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                {icon.name}
              </h2>
              {icon.meta?.iso && (
                <span className="rounded-md bg-sky-100 dark:bg-sky-500/20 px-2 py-0.5 text-xs font-semibold text-sky-700 dark:text-sky-300">
                  {icon.meta.iso}
                </span>
              )}
              {icon.meta?.unicode && (
                <span className="rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 font-mono text-xs text-slate-600 dark:text-slate-300">
                  {icon.meta.unicode}
                </span>
              )}
              {icon.meta?.brandProduct && (
                <span className="rounded-md bg-cyan-100 dark:bg-cyan-500/20 px-2 py-0.5 text-xs font-medium text-cyan-800 dark:text-cyan-300">
                  {icon.meta.brandProduct}
                </span>
              )}
            </div>
            <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
              .caw-{icon.slug} &nbsp;·&nbsp; .fa-{icon.slug}
              {icon.meta?.country ? ` · ${icon.meta.country}` : ""}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white transition"
            aria-label="Close inspector"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="grid gap-6 p-6 md:grid-cols-[240px_1fr]">
          {/* Preview Stage & Controls */}
          <div className="flex flex-col gap-4">
            <div
              className={`relative flex h-48 items-center justify-center overflow-hidden p-4 rounded-xl border border-slate-200 dark:border-slate-800 transition ${stageClass}`}
            >
              <IconSvg
                icon={icon}
                size={size}
                color={activeColor}
                strokeWidth={strokeWidth}
                className="max-w-full max-h-full"
              />
              <div className="absolute right-2 top-2 flex gap-1 rounded-lg bg-white/85 dark:bg-slate-900/85 p-1 shadow-sm border border-slate-200/70 dark:border-slate-700/70">
                {(["checker", "light", "dark"] as StageBg[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setStageBg(mode)}
                    className={`rounded px-1.5 py-0.5 text-[10px] font-medium capitalize transition ${
                      stageBg === mode
                        ? "bg-sky-600 text-white"
                        : "text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800"
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            {/* Size slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400">
                <span>Preview Size</span>
                <span className="font-mono font-medium">{size}px</span>
              </div>
              <input
                type="range"
                min={20}
                max={96}
                value={size}
                onChange={(e) => setSize(Number(e.target.value))}
                className="w-full accent-sky-600"
              />
            </div>

            {/* Stroke slider for stroke icons */}
            {icon.fillMode === "stroke" && (
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400">
                  <span>Stroke Weight</span>
                  <span className="font-mono font-medium">{strokeWidth}px</span>
                </div>
                <input
                  type="range"
                  min={1.2}
                  max={2.8}
                  step={0.1}
                  value={strokeWidth}
                  onChange={(e) => setStrokeWidth(Number(e.target.value))}
                  className="w-full accent-sky-600"
                />
              </div>
            )}

            {/* Color picker for monochrome icons */}
            {icon.fillMode !== "brand" && (
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400">
                  <span>Color</span>
                  <span className="font-mono">{color || "currentColor"}</span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {PRESET_COLORS.map((c) => (
                    <button
                      key={c.label}
                      type="button"
                      title={c.label}
                      onClick={() => setColor(c.value)}
                      className={`h-6 w-6 rounded-full border transition ${
                        color === c.value
                          ? "ring-2 ring-sky-500 ring-offset-2 dark:ring-offset-slate-900"
                          : "border-slate-300 dark:border-slate-700"
                      }`}
                      style={{
                        background:
                          c.value ||
                          "linear-gradient(135deg, #0f172a 50%, #e2e8f0 50%)",
                      }}
                    />
                  ))}
                  <input
                    type="color"
                    value={color || "#0284c7"}
                    onChange={(e) => setColor(e.target.value)}
                    title="Custom color"
                    className="h-6 w-6 cursor-pointer rounded border-0 bg-transparent p-0"
                  />
                </div>
              </div>
            )}

            {/* Download buttons */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={downloadSvg}
                className="flex items-center justify-center gap-1.5 rounded-lg bg-sky-600 px-3 py-2 text-xs font-semibold text-white hover:bg-sky-700 transition cursor-pointer"
              >
                Download SVG
              </button>
              <button
                type="button"
                onClick={downloadPng}
                className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition cursor-pointer"
              >
                PNG (512px)
              </button>
            </div>
          </div>

          {/* Code Tabs & Snippets */}
          <div className="flex flex-col gap-4 min-w-0">
            <div className="flex flex-wrap gap-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 p-1">
              {(Object.keys(codeSnippets) as CodeTab[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setTab(key)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                    tab === key
                      ? "bg-white dark:bg-slate-900 text-sky-700 dark:text-sky-300 shadow-sm"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  {codeSnippets[key].label}
                </button>
              ))}
            </div>

            <div className="relative rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 text-slate-100">
              <div className="flex items-center justify-between border-b border-slate-800 px-3.5 py-2">
                <span className="text-[11px] font-medium text-slate-400">
                  {codeSnippets[tab].label} Snippet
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
                  className="rounded-md bg-sky-600/90 px-2.5 py-1 text-xs font-medium text-white hover:bg-sky-500 transition cursor-pointer"
                >
                  {copiedKey === tab ? "Copied!" : "Copy Code"}
                </button>
              </div>
              <pre className="max-h-56 overflow-x-auto overflow-y-auto p-4 font-mono text-xs leading-relaxed text-sky-100">
                <code>{codeSnippets[tab].code}</code>
              </pre>
            </div>

            {/* Quick action row */}
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              <button
                type="button"
                onClick={() =>
                  copyText(
                    buildSvgString(icon, {
                      size: 24,
                      color: activeColor,
                      strokeWidth,
                    }),
                    "q-svg",
                    "SVG"
                  )
                }
                className="rounded-lg border border-slate-200 dark:border-slate-800 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-sky-400 hover:text-sky-600 dark:hover:text-sky-400 transition cursor-pointer"
              >
                {copiedKey === "q-svg" ? "Copied SVG!" : "Copy Raw SVG"}
              </button>
              <button
                type="button"
                onClick={() =>
                  copyText(buildCawClassSnippet(icon), "q-caw", "HTML <i>")
                }
                className="rounded-lg border border-slate-200 dark:border-slate-800 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-sky-400 hover:text-sky-600 dark:hover:text-sky-400 transition cursor-pointer"
              >
                {copiedKey === "q-caw" ? "Copied <i>!" : "Copy <i class='caw'>"}
              </button>
              <button
                type="button"
                onClick={() =>
                  copyText(buildFaClassSnippet(icon), "q-fa", "FA Class")
                }
                className="col-span-2 sm:col-span-1 rounded-lg border border-slate-200 dark:border-slate-800 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-sky-400 hover:text-sky-600 dark:hover:text-sky-400 transition cursor-pointer"
              >
                {copiedKey === "q-fa" ? "Copied FA!" : "Copy FA Class"}
              </button>
            </div>

            {/* Tags */}
            <div className="pt-1">
              <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Tags &amp; Keywords
              </p>
              <div className="flex flex-wrap gap-1.5">
                {icon.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[11px] text-slate-600 dark:text-slate-300"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
