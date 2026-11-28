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
type StageBg = "ice" | "white" | "dark";

const PRESET_COLORS = [
  { label: "Ink", value: "" },
  { label: "Primary", value: "#01ACED" },
  { label: "Navy", value: "#0F354A" },
  { label: "Slate", value: "#475569" },
  { label: "Obsidian", value: "#050505" },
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
  const [stageBg, setStageBg] = useState<StageBg>("ice");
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
    caw: { label: "HTML", code: buildCawClassSnippet(icon) },
    fa: { label: "FA class", code: buildFaClassSnippet(icon) },
    cdn: { label: "CDN", code: buildCdnSnippet(origin, icon) },
    svg: { label: "SVG", code: svgString },
    react: { label: "React", code: buildReactSnippet(icon) },
    img: { label: "Image URL", code: buildImgSnippet(origin, icon) },
  };

  async function copyText(text: string, key: string, label: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      onNotify(`Copied ${label}`);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      onNotify("Copy failed — select and copy manually.");
    }
  }

  function downloadSvg() {
    if (!icon) return;
    const fullSvg = buildSvgString(icon, {
      size: 64,
      color: activeColor ?? (icon.fillMode === "brand" ? undefined : "#111827"),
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
    const exportWidth =
      ratio > 1.2 ? Math.round(exportHeight * ratio) : exportHeight;

    const fullSvg = buildSvgString(icon, {
      size: exportHeight,
      color: activeColor ?? (icon.fillMode === "brand" ? undefined : "#111827"),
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

  const stageStyles: Record<StageBg, string> = {
    ice: "bg-ice text-ink",
    white: "bg-white text-ink",
    dark: "bg-obsidian text-white",
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/45 backdrop-blur-xs p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${icon.name} inspector`}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border border-slate-200/80 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-6 py-5 sm:px-8">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-medium tracking-tight text-ink">
                {icon.name}
              </h2>
              {icon.meta?.iso && (
                <span className="rounded-full bg-ice px-2.5 py-0.5 text-[11px] font-medium text-navy">
                  {icon.meta.iso}
                </span>
              )}
              {icon.meta?.unicode && (
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] text-slate-500">
                  {icon.meta.unicode}
                </span>
              )}
            </div>
            <p className="mt-1 font-mono text-xs text-slate-400">
              .caw-{icon.slug} · .fa-{icon.slug}
              {icon.meta?.country ? ` · ${icon.meta.country}` : ""}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid size-9 shrink-0 place-items-center rounded-full border border-slate-200/80 text-slate-500 transition hover:bg-slate-50 hover:text-ink cursor-pointer"
            aria-label="Close inspector"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="grid gap-6 p-6 sm:p-8 md:grid-cols-[230px_minmax(0,1fr)]">
          {/* Preview Column */}
          <div className="flex flex-col gap-4">
            <div
              className={`relative flex h-44 items-center justify-center overflow-hidden rounded-2xl border border-slate-200/70 p-4 transition-colors ${stageStyles[stageBg]}`}
            >
              <IconSvg
                icon={icon}
                size={size}
                color={activeColor}
                strokeWidth={strokeWidth}
                className="max-w-full max-h-full"
              />
              <div className="absolute right-2.5 top-2.5 flex gap-1 rounded-full border border-slate-200/70 bg-white/90 p-0.5 backdrop-blur-xs">
                {(["ice", "white", "dark"] as StageBg[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setStageBg(mode)}
                    className={`rounded-full px-2 py-0.5 text-[10px] font-medium capitalize transition cursor-pointer ${
                      stageBg === mode
                        ? "bg-black text-white"
                        : "text-slate-500 hover:text-ink"
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            {/* Sliders */}
            <div className="space-y-3">
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-slate-500">
                  <span>Size</span>
                  <span className="font-mono text-ink">{size}px</span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={96}
                  value={size}
                  onChange={(e) => setSize(Number(e.target.value))}
                  className="w-full accent-primary"
                />
              </div>

              {icon.fillMode === "stroke" && (
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>Stroke</span>
                    <span className="font-mono text-ink">{strokeWidth}</span>
                  </div>
                  <input
                    type="range"
                    min={1.2}
                    max={2.6}
                    step={0.1}
                    value={strokeWidth}
                    onChange={(e) => setStrokeWidth(Number(e.target.value))}
                    className="w-full accent-primary"
                  />
                </div>
              )}

              {icon.fillMode !== "brand" && (
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>Color</span>
                    <span className="font-mono text-[11px] text-slate-400">
                      {color || "currentColor"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {PRESET_COLORS.map((c) => (
                      <button
                        key={c.label}
                        type="button"
                        title={c.label}
                        onClick={() => setColor(c.value)}
                        className={`size-5 rounded-full border transition cursor-pointer ${
                          color === c.value
                            ? "ring-2 ring-primary ring-offset-2"
                            : "border-slate-300"
                        }`}
                        style={{ background: c.value || "#111827" }}
                      />
                    ))}
                    <input
                      type="color"
                      value={color || "#01ACED"}
                      onChange={(e) => setColor(e.target.value)}
                      title="Custom color"
                      className="size-5 cursor-pointer rounded-full border-0 bg-transparent p-0"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Downloads */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={downloadSvg}
                className="inline-flex items-center justify-center rounded-full bg-black px-4 py-2 text-xs font-medium text-white transition-colors duration-200 hover:bg-primary cursor-pointer"
              >
                SVG
              </button>
              <button
                type="button"
                onClick={downloadPng}
                className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-ink transition-colors duration-200 hover:bg-slate-50 cursor-pointer"
              >
                PNG
              </button>
            </div>
          </div>

          {/* Code Column */}
          <div className="flex flex-col gap-4 min-w-0">
            <div className="flex flex-wrap gap-1 rounded-full bg-ice p-1">
              {(Object.keys(codeSnippets) as CodeTab[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setTab(key)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                    tab === key
                      ? "bg-black text-white"
                      : "text-slate-600 hover:text-ink"
                  }`}
                >
                  {codeSnippets[key].label}
                </button>
              ))}
            </div>

            <div className="overflow-hidden rounded-2xl bg-obsidian text-slate-100">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                <span className="text-[11px] font-medium text-slate-400">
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
                  className="rounded-full bg-white px-3 py-1 text-[11px] font-medium text-black transition-colors hover:bg-primary hover:text-white cursor-pointer"
                >
                  {copiedKey === tab ? "Copied" : "Copy"}
                </button>
              </div>
              <pre className="max-h-56 overflow-x-auto overflow-y-auto p-4 font-mono text-xs leading-relaxed text-slate-200">
                <code>{codeSnippets[tab].code}</code>
              </pre>
            </div>

            {/* Quick Copy Row */}
            <div className="flex flex-wrap gap-2">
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
                className="rounded-full border border-slate-200/80 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 cursor-pointer"
              >
                {copiedKey === "q-svg" ? "Copied SVG" : "Copy raw SVG"}
              </button>
              <button
                type="button"
                onClick={() =>
                  copyText(buildCawClassSnippet(icon), "q-caw", "HTML class")
                }
                className="rounded-full border border-slate-200/80 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 cursor-pointer"
              >
                {copiedKey === "q-caw" ? "Copied HTML" : "Copy <i> tag"}
              </button>
              <button
                type="button"
                onClick={() =>
                  copyText(buildFaClassSnippet(icon), "q-fa", "FA class")
                }
                className="rounded-full border border-slate-200/80 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 cursor-pointer"
              >
                {copiedKey === "q-fa" ? "Copied FA" : "Copy FA syntax"}
              </button>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {icon.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] text-slate-500"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
