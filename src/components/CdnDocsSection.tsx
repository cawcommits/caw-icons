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
  const usageHtml = `<!-- Standard class syntax -->
<i class="caw caw-saudi-riyal" aria-hidden="true"></i> 1,250.00
<i class="caw caw-bw-logo-color caw-lg" aria-hidden="true"></i>

<!-- Font Awesome compatible syntax -->
<i class="fa-caw fa-saudi-riyal fa-lg" aria-hidden="true"></i>
<i class="fa-caw fa-uae-dirham" aria-hidden="true"></i>`;

  const svgApiCode = `<!-- Direct SVG endpoint (supports ?size=, ?color=, ?strokeWidth=) -->
<img src="${base}/api/icons/saudi-riyal?size=32&color=%2301ACED" alt="Saudi Riyal" />
<img src="${base}/api/icons/gh-logo?size=48" alt="GH" />`;

  async function copy(text: string, id: string, label: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      onNotify(`Copied ${label}`);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      onNotify("Copy failed");
    }
  }

  return (
    <section id="cdn-docs" className="scroll-mt-24 bg-subtle py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Two-tone left-aligned section header */}
        <div className="max-w-2xl">
          <span className="inline-flex items-center text-xs font-medium tracking-wide text-muted">
            Developer integration
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight leading-tight text-ink">
            Drop in once, use <span className="text-primary">anywhere via CDN</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-muted">
            One stylesheet works across HTML, Next.js, Laravel, WordPress, Vue,
            and React. Monochrome icons inherit{" "}
            <code className="font-mono text-navy">currentColor</code> and font
            size automatically.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Card 1: CDN + Live Demo */}
          <div className="flex flex-col justify-between rounded-3xl border border-line bg-surface p-6 sm:p-8 min-w-0">
            <div>
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-base font-medium text-navy">
                  1. Include stylesheet
                </h3>
                <button
                  type="button"
                  onClick={() => copy(cdnLink, "cdn-link", "CDN link")}
                  className="rounded-full bg-obsidian px-4 py-1.5 text-xs font-medium text-white transition-colors duration-200 hover:bg-primary cursor-pointer dark:bg-primary dark:text-obsidian dark:hover:bg-primary-hover"
                >
                  {copiedId === "cdn-link" ? "Copied" : "Copy"}
                </button>
              </div>
              <p className="mt-1.5 text-xs text-muted">
                Paste inside your HTML <code className="font-mono">&lt;head&gt;</code>. Served with CORS enabled.
              </p>
              <pre className="mt-4 overflow-x-auto rounded-2xl bg-obsidian p-4 font-mono text-xs text-slate-200">
                <code>{cdnLink}</code>
              </pre>
            </div>

            {/* Live Demo Strip */}
            <div className="mt-6 rounded-2xl bg-subtle p-5">
              <p className="text-xs font-medium tracking-wide text-muted mb-3">
                Live preview from /cdn/caw-icons.css
              </p>
              <div className="flex flex-wrap items-center gap-6 text-ink">
                <span className="inline-flex items-center gap-1.5 text-lg font-medium">
                  <i className="caw caw-saudi-riyal text-navy" aria-hidden="true" />
                  2,499.00
                </span>
                <span className="inline-flex items-center gap-1.5 text-lg font-medium">
                  <i className="fa-caw fa-uae-dirham text-primary" aria-hidden="true" />
                  950.00
                </span>
                <span className="inline-flex items-center gap-1.5 text-lg font-medium">
                  <i className="caw caw-pakistani-rupee text-ink" aria-hidden="true" />
                  45,000
                </span>
                <span className="inline-flex items-center">
                  <i className="caw caw-gh-logo caw-2x" aria-hidden="true" />
                </span>
                <span className="inline-flex items-center">
                  <i className="caw caw-bw-logo-color caw-lg" aria-hidden="true" />
                </span>
              </div>
            </div>
          </div>

          {/* Card 2 & 3 */}
          <div className="flex flex-col gap-6 min-w-0">
            <div className="rounded-3xl border border-line bg-surface p-6 sm:p-8 min-w-0">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-base font-medium text-navy">
                  2. HTML &amp; Font Awesome classes
                </h3>
                <button
                  type="button"
                  onClick={() => copy(usageHtml, "usage-html", "HTML snippet")}
                  className="rounded-full bg-obsidian px-4 py-1.5 text-xs font-medium text-white transition-colors duration-200 hover:bg-primary cursor-pointer dark:bg-primary dark:text-obsidian dark:hover:bg-primary-hover"
                >
                  {copiedId === "usage-html" ? "Copied" : "Copy"}
                </button>
              </div>
              <pre className="mt-4 overflow-x-auto rounded-2xl bg-obsidian p-4 font-mono text-xs leading-relaxed text-slate-200">
                <code>{usageHtml}</code>
              </pre>
            </div>

            <div className="rounded-3xl border border-line bg-surface p-6 sm:p-8 min-w-0">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-base font-medium text-navy">
                  3. Direct SVG API
                </h3>
                <button
                  type="button"
                  onClick={() => copy(svgApiCode, "svg-api", "SVG API snippet")}
                  className="rounded-full bg-obsidian px-4 py-1.5 text-xs font-medium text-white transition-colors duration-200 hover:bg-primary cursor-pointer dark:bg-primary dark:text-obsidian dark:hover:bg-primary-hover"
                >
                  {copiedId === "svg-api" ? "Copied" : "Copy"}
                </button>
              </div>
              <pre className="mt-4 overflow-x-auto rounded-2xl bg-obsidian p-4 font-mono text-xs leading-relaxed text-slate-200">
                <code>{svgApiCode}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
