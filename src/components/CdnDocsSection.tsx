"use client";

import React, { useState } from "react";

interface CdnDocsSectionProps {
  origin: string;
  onNotify: (msg: string) => void;
}

export function CdnDocsSection({ origin, onNotify }: CdnDocsSectionProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const base = origin || "https://icons.caw.dev";

  const cdnLink = `<link rel="stylesheet" href="${base}/cdn/caw-icons.css" />`;
  const usageHtml = `<!-- Bootstrap Icons-style syntax -->
<i class="caw caw-saudi-riyal"></i> 1,250.00
<i class="caw caw-bw-logo-color caw-2x"></i>

<!-- Font Awesome compatible syntax -->
<i class="fa-caw fa-saudi-riyal fa-lg"></i>
<i class="fa-caw fa-uae-dirham"></i>
<i class="fa-caw fa-pakistani-rupee"></i>`;

  const svgApiCode = `<!-- Direct SVG as image source (supports ?size= and ?color=) -->
<img src="${base}/api/icons/saudi-riyal?size=32&color=%230284c7" alt="Saudi Riyal" />
<img src="${base}/api/icons/gh-logo?size=48" alt="GH" />`;

  async function copy(text: string, id: string, label: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      onNotify(`Copied ${label}`);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      onNotify("Copy failed");
    }
  }

  return (
    <section
      id="cdn-docs"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 border-t border-slate-200 dark:border-slate-800"
    >
      <div className="mb-10 max-w-2xl">
        <span className="inline-flex items-center rounded-full bg-sky-100 dark:bg-sky-500/15 px-3 py-1 text-xs font-semibold text-sky-700 dark:text-sky-300">
          Developer Integration
        </span>
        <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
          Use via CDN, Font Classes, or Direct SVG API
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Drop one stylesheet into any HTML, Next.js, Laravel, WordPress, or
          React project. Supports both Bootstrap Icons (
          <code className="font-mono text-sky-600 dark:text-sky-400">.caw</code>
          ) and Font Awesome (
          <code className="font-mono text-sky-600 dark:text-sky-400">.fa-caw</code>
          ) class conventions with full <code className="font-mono">currentColor</code> inheritance.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Step 1: CDN Link */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">
              1. Include CDN Stylesheet
            </h3>
            <button
              type="button"
              onClick={() => copy(cdnLink, "cdn-link", "CDN link")}
              className="rounded-lg bg-slate-100 dark:bg-slate-800 px-3 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-sky-600 hover:text-white transition cursor-pointer"
            >
              {copiedId === "cdn-link" ? "Copied!" : "Copy"}
            </button>
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Paste inside your HTML <code className="font-mono">&lt;head&gt;</code> tag. Served directly from this app with CORS enabled.
          </p>
          <pre className="mt-4 overflow-x-auto rounded-xl bg-slate-950 p-4 font-mono text-xs text-sky-200">
            <code>{cdnLink}</code>
          </pre>

          {/* Live Demo Strip powered by /cdn/caw-icons.css */}
          <div className="mt-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-3">
              Live Rendered via /cdn/caw-icons.css
            </p>
            <div className="flex flex-wrap items-center gap-5 text-slate-800 dark:text-slate-100">
              <span className="inline-flex items-center gap-1.5 text-lg font-semibold">
                <i className="caw caw-saudi-riyal text-emerald-600 dark:text-emerald-400" />
                2,499.00
              </span>
              <span className="inline-flex items-center gap-1.5 text-lg font-semibold">
                <i className="fa-caw fa-uae-dirham text-sky-600 dark:text-sky-400" />
                950.00
              </span>
              <span className="inline-flex items-center gap-1.5 text-lg font-semibold">
                <i className="caw caw-pakistani-rupee text-indigo-600 dark:text-indigo-400" />
                45,000
              </span>
              <span className="inline-flex items-center gap-2 text-sm font-semibold">
                <i className="caw caw-gh-logo caw-2x" />
              </span>
              <span className="inline-flex items-center gap-2 text-sm font-semibold">
                <i className="caw caw-bw-logo-color caw-lg" />
              </span>
            </div>
          </div>
        </div>

        {/* Step 2: Usage & SVG Source API */}
        <div className="flex flex-col gap-6">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                2. Use HTML / Font Awesome Classes
              </h3>
              <button
                type="button"
                onClick={() => copy(usageHtml, "usage-html", "HTML snippet")}
                className="rounded-lg bg-slate-100 dark:bg-slate-800 px-3 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-sky-600 hover:text-white transition cursor-pointer"
              >
                {copiedId === "usage-html" ? "Copied!" : "Copy"}
              </button>
            </div>
            <pre className="mt-3 overflow-x-auto rounded-xl bg-slate-950 p-4 font-mono text-xs leading-relaxed text-emerald-200">
              <code>{usageHtml}</code>
            </pre>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                3. Direct SVG API &amp; JSON Catalog
              </h3>
              <button
                type="button"
                onClick={() => copy(svgApiCode, "svg-api", "SVG API snippet")}
                className="rounded-lg bg-slate-100 dark:bg-slate-800 px-3 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-sky-600 hover:text-white transition cursor-pointer"
              >
                {copiedId === "svg-api" ? "Copied!" : "Copy"}
              </button>
            </div>
            <pre className="mt-3 overflow-x-auto rounded-xl bg-slate-950 p-4 font-mono text-xs leading-relaxed text-amber-200">
              <code>{svgApiCode}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
