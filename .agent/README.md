# `.agent` — CAW Icons Engineering & Icon Design System

This directory makes any AI agent or engineer an expert in:
1. **Building and maintaining the CAW Icons web platform** (Next.js 16 App Router, React 19, Tailwind CSS v4, CDN CSS & SVG API).
2. **Designing, auditing, and optimizing production-grade SVG icons** (24×24 geometric grid, optical balance, clean SVG output).

## Mandatory Reading Order

Before editing code or icons, read the relevant files in this order:

1. [`AUDIT.md`](./AUDIT.md) — Current codebase, UI, and icon audit findings.
2. **Rules (Non-Negotiable Standards)**
   - [`rules/icon-style-guide.md`](./rules/icon-style-guide.md) — **Single source of truth** for icon grid, stroke, radii, variants, and optical rules.
   - [`rules/naming-conventions.md`](./rules/naming-conventions.md) — Slugs, display names, categories, tags, and aliases.
   - [`rules/code-standards.md`](./rules/code-standards.md) — Next.js 16, React 19, TypeScript, and Tailwind v4 conventions.
3. **Skills (Deep Domain References)**
   - [`skills/svg-icon-design.md`](./skills/svg-icon-design.md) — How to draw icons with concrete coordinates and Do/Don't SVG snippets.
   - [`skills/icon-consistency.md`](./skills/icon-consistency.md) — Keylines, stroke hierarchy, corner geometry, and optical alignment.
   - [`skills/svg-optimization.md`](./skills/svg-optimization.md) — Required attributes, `currentColor`, SVGO config, and SVG a11y.
   - [`skills/icon-website-ui.md`](./skills/icon-website-ui.md) — Layout, grid, tokens, dark/light mode, and interaction states.
   - [`skills/icon-website-features.md`](./skills/icon-website-features.md) — Fuzzy search, filters, inspector, copy/download formats.
   - [`skills/accessibility.md`](./skills/accessibility.md) — WCAG 2.1 AA rules for icon libraries and SVG semantics.
   - [`skills/performance.md`](./skills/performance.md) — Virtualization for 1,000+ icons, SVG delivery, and caching.
4. **Workflows (Step-by-Step Procedures)**
   - [`workflows/add-new-icon.md`](./workflows/add-new-icon.md)
   - [`workflows/fix-existing-icon.md`](./workflows/fix-existing-icon.md)
   - [`workflows/review-icon-set.md`](./workflows/review-icon-set.md)
   - [`workflows/build-and-release.md`](./workflows/build-and-release.md)
5. **Templates & Checklists**
   - [`templates/icon-template.svg`](./templates/icon-template.svg) — Blank 24×24 template with safe-area & keyline guides.
   - [`templates/icon-metadata.json`](./templates/icon-metadata.json) — JSON Schema for icon metadata.
   - [`checklists/icon-qa-checklist.md`](./checklists/icon-qa-checklist.md) — Pass/fail gate before accepting any icon.
   - [`checklists/ui-qa-checklist.md`](./checklists/ui-qa-checklist.md) — Pass/fail gate before shipping any UI change.

## Quick Decision Priority

1. **`rules/icon-style-guide.md`** wins on all SVG geometry, stroke, and variant decisions.
2. **`rules/code-standards.md`** wins on TypeScript, React, Next.js, and Tailwind patterns.
3. **Public API stability**: Never rename existing icon slugs, `/api/icons/[slug]`, or `.caw-*` / `.fa-*` CSS class names without explicit user approval.

> Note: Legacy `brand/`, `context/`, and `rules/brand-guardrails.md` files originated from the sister Zone Tourism project and serve only as historical visual palette inspiration (`#01ACED`, `#0F354A`, `#F1F7FD`, `#050505`). For CAW Icons, the files listed above are authoritative.
