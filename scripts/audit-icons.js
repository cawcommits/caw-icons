#!/usr/bin/env node
/**
 * CAW Icons — automated icon QA audit.
 * Validates every icon in src/data/icons/*.ts against .agent/checklists/icon-qa-checklist.md
 * and .agent/rules/icon-style-guide.md.
 *
 * Usage:
 *   node scripts/audit-icons.js            # writes .agent/reports/icon-audit.{json,md}
 *   node scripts/audit-icons.js --strict   # exit 1 when any critical/major failure remains
 *   node scripts/audit-icons.js --snapshot # also store .agent/reports/icons-before.json (once)
 */
"use strict";

const fs = require("fs");
const path = require("path");
const L = require("./lib/icons");

const REPORT_DIR = path.join(L.ROOT, ".agent", "reports");
const args = new Set(process.argv.slice(2));

const SEVERITY_ORDER = { critical: 0, major: 1, minor: 2 };
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const COLOR_ATTRS = ["fill", "stroke", "stop-color", "color", "flood-color", "lighting-color"];
const SAFE_COLOR = /^(none|currentColor|url\(#[^)]+\)|inherit|transparent)$/;
const EDITOR_RE = /(inkscape:|sodipodi:|sketch:|data-name=|xmlns:|<metadata|<title|<desc|\sstyle=|\sclass=|\sid="(?:Layer|layer|Group|path\d))/;
const STROKE_OVERRIDES = ["stroke-width", "stroke-linecap", "stroke-linejoin", "stroke-miterlimit"];

function decimals(numStr) {
  const m = /\.(\d+)/.exec(numStr.replace(/e.*$/i, ""));
  return m ? m[1].length : 0;
}

function geometryNumbers(el) {
  const out = [];
  const a = el.attrs;
  const src = [a.d, a.points, a.cx, a.cy, a.r, a.rx, a.ry, a.x, a.y, a.width, a.height, a.x1, a.y1, a.x2, a.y2]
    .filter((v) => v !== undefined)
    .join(" ");
  const re = /[-+]?(?:\d+\.\d+|\.\d+|\d+)/g;
  let m;
  while ((m = re.exec(src))) out.push(m[0]);
  return out;
}

function auditIcon(icon, ctx) {
  const failures = [];
  const fail = (check, severity, message) => failures.push({ check, severity, message });
  const isBrand = icon.fillMode === "brand";
  const isBrandCategory = icon.category === "bw-brands";
  const content = String(icon.svgContent || "");
  const vb = L.viewBoxOf(icon);

  /* ---- metadata ---- */
  if (!SLUG_RE.test(icon.slug || "")) fail("slug-format", "critical", `Slug "${icon.slug}" is not kebab-case`);
  if (ctx.slugCounts[icon.slug] > 1) fail("slug-duplicate", "critical", `Slug "${icon.slug}" is defined ${ctx.slugCounts[icon.slug]}×`);
  if (!["stroke", "fill", "brand"].includes(icon.fillMode)) fail("fill-mode", "critical", `Unknown fillMode "${icon.fillMode}"`);
  const tags = icon.tags || [];
  if (tags.length < 4) fail("tags-min", "minor", `Only ${tags.length} tags (min 4)`);
  if (new Set(tags).size !== tags.length) fail("tags-duplicate", "minor", "Duplicate tags");
  if (tags.some((t) => t !== t.toLowerCase())) fail("tags-case", "minor", "Tags must be lowercase");

  /* ---- viewBox ---- */
  if (![vb.x, vb.y, vb.w, vb.h].every(Number.isFinite) || vb.w <= 0 || vb.h <= 0) {
    fail("viewbox-invalid", "critical", `Invalid viewBox "${vb.raw}"`);
  } else if (!(vb.x === 0 && vb.y === 0 && vb.w === 24 && vb.h === 24)) {
    if (isBrandCategory) fail("viewbox-nonstandard", "minor", `Non-24 viewBox "${vb.raw}" (allowed brand exemption)`);
    else fail("viewbox-24", "critical", `viewBox must be "0 0 24 24", got "${vb.raw}"`);
  }

  /* ---- markup hygiene ---- */
  if (/<svg[\s>]/i.test(content)) fail("nested-svg", "critical", "svgContent must not contain an outer <svg> element");
  const { comments, errors, elements, tokens } = L.walkIcon(icon);
  for (const e of errors) fail("markup-invalid", "critical", e);
  if (comments.length) fail("xml-comments", "major", `${comments.length} XML comment(s) shipped in svgContent`);
  if (EDITOR_RE.test(content)) fail("editor-metadata", "major", "Editor metadata / inline style / title / desc found");
  if (tokens.some((t) => t.name === "g" && Object.keys(t.attrs).length === 0)) fail("empty-group", "minor", "Attribute-less <g> wrapper");

  /* ---- transforms ---- */
  const transformed = tokens.filter((t) => t.attrs.transform);
  if (transformed.length) {
    const scaled = transformed.some((t) => /scale|matrix|skew/.test(t.attrs.transform));
    const strokedScaled = scaled && elements.some((el) => el.hasTransform && el.stroke !== "none");
    fail(
      "transforms",
      strokedScaled ? "critical" : "major",
      `${transformed.length} unflattened transform(s)${strokedScaled ? " — scaling distorts stroke weight" : ""}`
    );
  }

  /* ---- colors ---- */
  if (!isBrand) {
    const bad = [];
    for (const t of tokens) for (const k of COLOR_ATTRS) {
      const v = t.attrs[k];
      if (v !== undefined && !SAFE_COLOR.test(v.trim())) bad.push(`${k}="${v}"`);
    }
    if (/style="[^"]*(fill|stroke)\s*:\s*#/.test(content)) bad.push("style color");
    if (bad.length) fail("hardcoded-color", "critical", `Hardcoded colors (must use currentColor): ${[...new Set(bad)].join(", ")}`);
  }
  if (!isBrand && !content.includes("currentColor") && icon.fillMode === "fill" && elements.some((e) => e.attrs.fill && e.attrs.fill !== "currentColor" && e.attrs.fill !== "none"))
    fail("current-color", "critical", "Icon does not inherit currentColor");

  /* ---- stroke system (stroke icons) ---- */
  if (icon.fillMode === "stroke") {
    const overrides = new Set();
    let nonRound = false;
    for (const t of tokens) for (const k of STROKE_OVERRIDES) {
      if (t.attrs[k] === undefined) continue;
      overrides.add(k);
      if ((k === "stroke-linecap" || k === "stroke-linejoin") && t.attrs[k] !== "round") nonRound = true;
    }
    if (overrides.has("stroke-width")) fail("child-stroke-width", "major", "Child stroke-width overrides root (breaks stroke-width control)");
    if (nonRound) fail("caps-joins", "major", "stroke-linecap / stroke-linejoin must be round");
    else if (overrides.has("stroke-linecap") || overrides.has("stroke-linejoin")) fail("redundant-stroke-attrs", "minor", "Redundant child linecap/linejoin (inherited from root)");
    const widths = new Set(elements.filter((e) => e.stroke !== "none").map((e) => +(e.strokeWidth * Math.sqrt(Math.abs(e.matrix[0] * e.matrix[3] - e.matrix[1] * e.matrix[2]))).toFixed(2)));
    if (widths.size > 1) fail("stroke-consistency", "major", `Mixed effective stroke widths: ${[...widths].join(", ")}`);
    if (!elements.some((e) => e.stroke !== "none")) fail("stroke-missing", "major", "Stroke icon has no stroked geometry");
  }
  if (!isBrand && /stroke-dasharray/.test(content)) fail("dasharray", "major", "stroke-dasharray used to fake geometry");
  if (isBrand && elements.some((e) => e.stroke !== "none" && e.attrs["stroke-linecap"] === "butt")) {
    /* allowed for brand fidelity */
  }

  /* ---- text ---- */
  const texts = elements.filter((e) => e.isText);
  if (texts.length) fail("live-text", "major", `${texts.length} live <text> element(s) — font-dependent rendering; convert to outlines`);

  /* ---- geometry parse ---- */
  for (const el of elements) if (el.parseError) fail("path-invalid", "critical", el.parseError);

  /* ---- bounds / live area ---- */
  const geomEls = elements.filter((e) => !e.isText);
  if (geomEls.length) {
    const { geo, ink } = L.iconBounds(geomEls);
    const tol = 0.05 * (vb.w / 24);
    if (ink.minX < vb.x - tol || ink.minY < vb.y - tol || ink.maxX > vb.x + vb.w + tol || ink.maxY > vb.y + vb.h + tol)
      fail("clipped", "critical", `Ink exceeds viewBox (x ${ink.minX.toFixed(2)}..${ink.maxX.toFixed(2)}, y ${ink.minY.toFixed(2)}..${ink.maxY.toFixed(2)})`);
    if (!isBrand) {
      const pad = 2 * (vb.w / 24);
      if (geo.minX < vb.x + pad - tol || geo.minY < vb.y + pad - tol || geo.maxX > vb.x + vb.w - pad + tol || geo.maxY > vb.y + vb.h - pad + tol)
        fail("live-area", "major", `Geometry outside ${pad}px padding live area (x ${geo.minX.toFixed(2)}..${geo.maxX.toFixed(2)}, y ${geo.minY.toFixed(2)}..${geo.maxY.toFixed(2)})`);
      const w = geo.maxX - geo.minX, h = geo.maxY - geo.minY;
      if (vb.w === 24 && Math.max(w, h) < 14) fail("undersized", "minor", `Geometry only ${w.toFixed(1)}×${h.toFixed(1)} (expect ≥14 on longest side)`);
    }
    ctx.bounds[icon.slug] = { geo, ink };
  }

  /* ---- open / overlapping paths ---- */
  const seen = new Map();
  for (const el of elements) {
    const key = el.raw.replace(/\s+/g, " ").replace(/\s*\/?>$/, "");
    seen.set(key, (seen.get(key) || 0) + 1);
    for (const s of el.subpaths) {
      if (!s.closed && s.points.length > 2) {
        const [x0, y0] = s.start, [x1, y1] = s.end;
        if (Math.hypot(x1 - x0, y1 - y0) < 0.01) fail("open-path", "minor", `<${el.name}> subpath returns to its start without Z (double-cap seam)`);
      }
    }
  }
  const dupes = [...seen.values()].filter((v) => v > 1).length;
  if (dupes && !transformed.length) fail("overlap-duplicate", "major", `${dupes} duplicated/overlapping element(s)`);

  /* ---- precision / snapping ---- */
  let tooPrecise = 0, hundredths = 0;
  for (const el of elements) for (const n of geometryNumbers(el)) {
    const d = decimals(n);
    if (d > 2) tooPrecise++;
    else if (d === 2) hundredths++;
  }
  if (tooPrecise) fail("precision", "minor", `${tooPrecise} coordinate(s) with > 2 decimals`);
  if (!isBrand && !isBrandCategory && hundredths) fail("off-grid", "minor", `${hundredths} coordinate(s) not snapped to 0.1 (hundredths)`);

  /* ---- detail minimums ---- */
  if (!isBrand) {
    const tiny = elements.filter((e) => e.name === "circle" && e.stroke !== "none" && parseFloat(e.attrs.r) < 1.5);
    if (tiny.length) fail("min-detail", "minor", `${tiny.length} stroked circle(s) with r < 1.5 (use filled dot)`);
    if (elements.length > 8) fail("complexity", "minor", `${elements.length} primitives (max 8 for UI icons)`);
  }

  /* ---- payload ---- */
  const bytes = Buffer.byteLength(content.replace(/\s+/g, " ").trim());
  const budget = isBrand || isBrandCategory ? 2500 : 1200;
  if (bytes > budget) fail("payload", "minor", `${bytes} bytes (budget ${budget})`);

  return { failures, bytes };
}

function main() {
  const icons = L.loadIcons();
  fs.mkdirSync(REPORT_DIR, { recursive: true });

  if (args.has("--snapshot")) {
    const snap = path.join(REPORT_DIR, "icons-before.json");
    if (!fs.existsSync(snap)) {
      fs.writeFileSync(snap, JSON.stringify(icons.map(({ __file, ...i }) => i), null, 2));
      console.log(`Snapshot written: ${path.relative(L.ROOT, snap)}`);
    } else console.log("Snapshot already exists — not overwritten.");
  }

  const ctx = { slugCounts: {}, bounds: {} };
  for (const i of icons) ctx.slugCounts[i.slug] = (ctx.slugCounts[i.slug] || 0) + 1;

  const results = icons.map((icon) => {
    const { failures, bytes } = auditIcon(icon, ctx);
    return { slug: icon.slug, name: icon.name, category: icon.category, fillMode: icon.fillMode, file: icon.__file, bytes, failures };
  });

  /* ---- set-wide visual weight (needs @resvg/resvg-js) ---- */
  let weightNote = "skipped (install @resvg/resvg-js for visual-weight analysis)";
  if (L.hasResvg()) {
    const sample = icons.filter((i) => i.fillMode === "stroke" && !i.viewBox);
    const cov = sample.map((i) => ({ slug: i.slug, c: L.coverage(L.rasterize(i, 48)) }));
    const sorted = cov.map((x) => x.c).sort((a, b) => a - b);
    const median = sorted[Math.floor(sorted.length / 2)];
    for (const { slug, c } of cov) {
      const r = results.find((x) => x.slug === slug);
      r.coverage = +c.toFixed(4);
      if (c > median * 1.6 || c < median * 0.55)
        r.failures.push({ check: "visual-weight", severity: "minor", message: `Ink coverage ${(c * 100).toFixed(1)}% vs set median ${(median * 100).toFixed(1)}%` });
    }
    weightNote = `ink-coverage median ${(median * 100).toFixed(1)}% across ${sample.length} 24px stroke icons (outliers <55% or >160% of median flagged)`;
  }

  for (const r of results) r.failures.sort((a, b) => SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity]);
  const worst = (r) => (r.failures.length ? r.failures[0].severity : "pass");

  const bySeverity = { critical: 0, major: 0, minor: 0 };
  const iconsBySeverity = { critical: 0, major: 0, minor: 0, pass: 0 };
  const checkCounts = {};
  for (const r of results) {
    iconsBySeverity[worst(r)]++;
    for (const f of r.failures) {
      bySeverity[f.severity]++;
      const k = `${f.check} (${f.severity})`;
      checkCounts[k] = (checkCounts[k] || 0) + 1;
    }
  }
  const topProblems = Object.entries(checkCounts).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([check, count]) => ({ check, icons: count }));
  const passing = results.filter((r) => !r.failures.some((f) => f.severity !== "minor")).length;
  const clean = results.filter((r) => r.failures.length === 0).length;
  const summary = {
    total: results.length,
    passing,
    failing: results.length - passing,
    clean,
    iconsByWorstSeverity: iconsBySeverity,
    failuresBySeverity: bySeverity,
    topProblems,
    visualWeight: weightNote,
    totalBytes: results.reduce((s, r) => s + r.bytes, 0),
  };

  const report = { generatedAt: new Date().toISOString(), checklist: ".agent/checklists/icon-qa-checklist.md", summary, icons: results };
  fs.writeFileSync(path.join(REPORT_DIR, "icon-audit.json"), JSON.stringify(report, null, 2));

  const md = [];
  md.push("# Icon Audit Report", "", `Generated: ${report.generatedAt}  `, `Checklist: \`${report.checklist}\``, "");
  md.push("## Summary", "", "| Metric | Value |", "| :--- | ---: |");
  md.push(`| Total icons | ${summary.total} |`, `| Passing (0 critical, 0 major) | ${passing} |`, `| Failing | ${summary.failing} |`, `| Fully clean (0 findings) | ${clean} |`);
  md.push(`| Icons with critical | ${iconsBySeverity.critical} |`, `| Icons with major (worst) | ${iconsBySeverity.major} |`, `| Icons with minor only | ${iconsBySeverity.minor} |`);
  md.push(`| Findings critical / major / minor | ${bySeverity.critical} / ${bySeverity.major} / ${bySeverity.minor} |`, `| Total svgContent bytes | ${summary.totalBytes} |`, "");
  md.push(`Visual weight: ${weightNote}`, "");
  md.push("## Top problems", "", "| # | Check | Icons |", "| ---: | :--- | ---: |");
  topProblems.forEach((p, i) => md.push(`| ${i + 1} | ${p.check} | ${p.icons} |`));
  md.push("", "## Failing icons (critical / major)", "", "| Icon | Category | Severity | Failed checks |", "| :--- | :--- | :--- | :--- |");
  for (const r of results.filter((x) => ["critical", "major"].includes(worst(x))).sort((a, b) => SEVERITY_ORDER[worst(a)] - SEVERITY_ORDER[worst(b)]))
    md.push(`| \`${r.slug}\` | ${r.category} | **${worst(r)}** | ${r.failures.filter((f) => f.severity !== "minor").map((f) => `${f.check}: ${f.message}`).join("<br>")} |`);
  md.push("", "## Minor findings", "", "| Icon | Checks |", "| :--- | :--- |");
  for (const r of results) {
    const minors = r.failures.filter((f) => f.severity === "minor");
    if (minors.length) md.push(`| \`${r.slug}\` | ${minors.map((f) => `${f.check}: ${f.message}`).join("<br>")} |`);
  }
  fs.writeFileSync(path.join(REPORT_DIR, "icon-audit.md"), md.join("\n") + "\n");

  console.log(`\nCAW Icons audit — ${summary.total} icons`);
  console.log(`  passing: ${passing}  failing: ${summary.failing}  clean: ${clean}`);
  console.log(`  findings: ${bySeverity.critical} critical, ${bySeverity.major} major, ${bySeverity.minor} minor`);
  console.log(`  ${weightNote}`);
  console.log("  top problems:");
  topProblems.forEach((p, i) => console.log(`   ${String(i + 1).padStart(2)}. ${p.check.padEnd(36)} ${p.icons}`));
  console.log(`\nReports: .agent/reports/icon-audit.json, .agent/reports/icon-audit.md`);

  if (args.has("--strict") && (bySeverity.critical || bySeverity.major)) process.exit(1);
}

main();
