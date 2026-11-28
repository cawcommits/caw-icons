/**
 * Shared helpers for CAW Icons tooling scripts (audit, optimize, review).
 * - Loads icon data straight from src/data/icons/*.ts (via the TypeScript compiler, no build step)
 * - Minimal SVG tokenizer + geometry (bbox) engine
 * - Standalone SVG builder that mirrors src/lib/icon-utils.ts#buildSvgString
 */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..", "..");
const DATA_DIR = path.join(ROOT, "src", "data", "icons");
const DATA_FILES = [
  { file: "currencies.ts", exportName: "CURRENCY_ICONS" },
  { file: "bw-brands.ts", exportName: "BW_BRAND_ICONS" },
  { file: "general.ts", exportName: "GENERAL_ICONS" },
];
const DEFAULT_STROKE = 1.8;

/* ------------------------------------------------------------------ */
/* Loading                                                             */
/* ------------------------------------------------------------------ */

function loadTsModule(absFile) {
  const ts = require("typescript");
  const src = fs.readFileSync(absFile, "utf8");
  const out = ts.transpileModule(src, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
    },
  }).outputText;
  const mod = { exports: {} };
  vm.runInNewContext(out, { module: mod, exports: mod.exports, require: () => ({}) });
  return mod.exports;
}

function loadIcons() {
  const icons = [];
  for (const { file, exportName } of DATA_FILES) {
    const abs = path.join(DATA_DIR, file);
    const list = loadTsModule(abs)[exportName];
    if (!Array.isArray(list)) throw new Error(`${file} does not export ${exportName}`);
    for (const icon of list) icons.push({ ...icon, __file: `src/data/icons/${file}` });
  }
  return icons;
}

/* ------------------------------------------------------------------ */
/* SVG building (mirrors buildSvgString)                               */
/* ------------------------------------------------------------------ */

function viewBoxOf(icon) {
  const vb = (icon.viewBox || "0 0 24 24").trim().split(/[\s,]+/).map(Number);
  return { x: vb[0], y: vb[1], w: vb[2], h: vb[3], raw: icon.viewBox || "0 0 24 24" };
}

function rootAttrs(icon, opts = {}) {
  const color = opts.color || "currentColor";
  const sw = opts.strokeWidth ?? icon.strokeWidth ?? DEFAULT_STROKE;
  if (icon.fillMode === "stroke")
    return `fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"`;
  if (icon.fillMode === "fill") return `fill="${color}"`;
  return `fill="none"`;
}

function buildSvg(icon, opts = {}) {
  const size = opts.size || 24;
  const vb = viewBoxOf(icon);
  const ratio = vb.w / vb.h;
  const width = ratio > 1.2 ? Math.round(size * ratio) : size;
  let inner = String(icon.svgContent).trim();
  if (opts.color && icon.fillMode !== "brand") inner = inner.split("currentColor").join(opts.color);
  if (opts.idSuffix) {
    inner = inner
      .replace(/id="([^"]+)"/g, `id="$1-${opts.idSuffix}"`)
      .replace(/url\(#([^)]+)\)/g, `url(#$1-${opts.idSuffix})`);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${size}" viewBox="${vb.raw}" ${rootAttrs(icon, opts)}>${inner}</svg>`;
}

/* ------------------------------------------------------------------ */
/* Tokenizer                                                           */
/* ------------------------------------------------------------------ */

const TOKEN_RE = /<!--[\s\S]*?-->|<\?[\s\S]*?\?>|<!DOCTYPE[^>]*>|<(\/?)([A-Za-z][\w:.-]*)((?:\s+[\w:.-]+\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*(\/?)>|<[^>]*>/g;
const ATTR_RE = /([\w:.-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;

function parseAttrs(str) {
  const attrs = {};
  let m;
  ATTR_RE.lastIndex = 0;
  while ((m = ATTR_RE.exec(str || ""))) attrs[m[1]] = m[2] !== undefined ? m[2] : m[3];
  return attrs;
}

/** Returns { tokens, comments, errors } where tokens = [{type:'open'|'close'|'self', name, attrs, raw}] */
function tokenize(svgContent) {
  const tokens = [];
  const comments = [];
  const errors = [];
  let m;
  TOKEN_RE.lastIndex = 0;
  while ((m = TOKEN_RE.exec(svgContent))) {
    const raw = m[0];
    if (raw.startsWith("<!--")) { comments.push(raw); continue; }
    if (raw.startsWith("<?") || raw.startsWith("<!")) { errors.push(`Prolog/doctype found: ${raw.slice(0, 40)}`); continue; }
    if (!m[2]) { errors.push(`Unparseable tag: ${raw.slice(0, 60)}`); continue; }
    const type = m[1] ? "close" : m[4] ? "self" : "open";
    tokens.push({ type, name: m[2], attrs: parseAttrs(m[3]), raw });
  }
  // balance check
  const stack = [];
  for (const t of tokens) {
    if (t.type === "open") stack.push(t.name);
    else if (t.type === "close") {
      const top = stack.pop();
      if (top !== t.name) errors.push(`Mismatched </${t.name}> (expected </${top}>)`);
    }
  }
  if (stack.length) errors.push(`Unclosed tags: ${stack.join(", ")}`);
  return { tokens, comments, errors };
}

/* ------------------------------------------------------------------ */
/* Matrices                                                            */
/* ------------------------------------------------------------------ */

const I = [1, 0, 0, 1, 0, 0];
function mul(m, n) {
  return [
    m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1],
    m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3],
    m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5],
  ];
}
function parseTransform(str) {
  let mat = I;
  const re = /(matrix|translate|scale|rotate|skewX|skewY)\s*\(([^)]*)\)/g;
  let m;
  while ((m = re.exec(str || ""))) {
    const a = m[2].trim().split(/[\s,]+/).map(Number);
    let t = I;
    switch (m[1]) {
      case "matrix": t = a; break;
      case "translate": t = [1, 0, 0, 1, a[0], a[1] || 0]; break;
      case "scale": t = [a[0], 0, 0, a[1] ?? a[0], 0, 0]; break;
      case "rotate": {
        const r = (a[0] * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r);
        t = [c, s, -s, c, 0, 0];
        if (a.length === 3) t = mul(mul([1, 0, 0, 1, a[1], a[2]], t), [1, 0, 0, 1, -a[1], -a[2]]);
        break;
      }
      case "skewX": t = [1, 0, Math.tan((a[0] * Math.PI) / 180), 1, 0, 0]; break;
      case "skewY": t = [1, Math.tan((a[0] * Math.PI) / 180), 0, 1, 0, 0]; break;
    }
    mat = mul(mat, t);
  }
  return mat;
}
const apply = (m, [x, y]) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
const matScale = (m) => Math.sqrt(Math.abs(m[0] * m[3] - m[1] * m[2]));

/* ------------------------------------------------------------------ */
/* Path parsing & sampling                                             */
/* ------------------------------------------------------------------ */

const ARG_COUNT = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 };

function parsePath(d) {
  const segs = [];
  let i = 0;
  const n = d.length;
  const skip = () => { while (i < n && /[\s,]/.test(d[i])) i++; };
  const num = () => {
    skip();
    const m = /^[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/.exec(d.slice(i));
    if (!m) throw new Error(`Bad number in path at index ${i}: "${d.slice(i, i + 12)}"`);
    i += m[0].length;
    return parseFloat(m[0]);
  };
  const flag = () => {
    skip();
    const c = d[i];
    if (c !== "0" && c !== "1") throw new Error(`Bad arc flag at index ${i}`);
    i++;
    return c === "1" ? 1 : 0;
  };
  let cmd = null;
  for (;;) {
    skip();
    if (i >= n) break;
    const c = d[i];
    if (/[A-Za-z]/.test(c)) {
      if (!(c.toUpperCase() in ARG_COUNT)) throw new Error(`Unknown path command "${c}"`);
      cmd = c;
      i++;
      if (cmd === "Z" || cmd === "z") { segs.push({ cmd, args: [] }); continue; }
    } else if (!cmd || cmd === "Z" || cmd === "z") {
      throw new Error(`Path data without command at index ${i}`);
    }
    const U = cmd.toUpperCase();
    const args = U === "A"
      ? [num(), num(), num(), flag(), flag(), num(), num()]
      : Array.from({ length: ARG_COUNT[U] }, () => num());
    segs.push({ cmd, args });
    if (cmd === "M") cmd = "L";
    else if (cmd === "m") cmd = "l";
  }
  return segs;
}

function sampleCubic(p0, p1, p2, p3, steps = 20) {
  const out = [];
  for (let k = 1; k <= steps; k++) {
    const t = k / steps, u = 1 - t;
    out.push([
      u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
      u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
    ]);
  }
  return out;
}
function sampleQuad(p0, p1, p2, steps = 16) {
  const out = [];
  for (let k = 1; k <= steps; k++) {
    const t = k / steps, u = 1 - t;
    out.push([u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]]);
  }
  return out;
}
function sampleArc(x1, y1, rx, ry, phiDeg, fa, fs, x2, y2, steps = 32) {
  if (rx === 0 || ry === 0) return [[x2, y2]];
  rx = Math.abs(rx); ry = Math.abs(ry);
  const phi = (phiDeg * Math.PI) / 180, cs = Math.cos(phi), sn = Math.sin(phi);
  const dx = (x1 - x2) / 2, dy = (y1 - y2) / 2;
  const x1p = cs * dx + sn * dy, y1p = -sn * dx + cs * dy;
  const lam = (x1p * x1p) / (rx * rx) + (y1p * y1p) / (ry * ry);
  if (lam > 1) { const s = Math.sqrt(lam); rx *= s; ry *= s; }
  const num = rx * rx * ry * ry - rx * rx * y1p * y1p - ry * ry * x1p * x1p;
  const den = rx * rx * y1p * y1p + ry * ry * x1p * x1p;
  let co = den === 0 ? 0 : Math.sqrt(Math.max(0, num / den));
  if (fa === fs) co = -co;
  const cxp = (co * rx * y1p) / ry, cyp = (-co * ry * x1p) / rx;
  const cx = cs * cxp - sn * cyp + (x1 + x2) / 2, cy = sn * cxp + cs * cyp + (y1 + y2) / 2;
  const ang = (ux, uy, vx, vy) => Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy);
  const t1 = ang(1, 0, (x1p - cxp) / rx, (y1p - cyp) / ry);
  let dt = ang((x1p - cxp) / rx, (y1p - cyp) / ry, (-x1p - cxp) / rx, (-y1p - cyp) / ry);
  if (!fs && dt > 0) dt -= 2 * Math.PI;
  else if (fs && dt < 0) dt += 2 * Math.PI;
  const out = [];
  for (let k = 1; k <= steps; k++) {
    const t = t1 + (dt * k) / steps;
    out.push([cs * rx * Math.cos(t) - sn * ry * Math.sin(t) + cx, sn * rx * Math.cos(t) + cs * ry * Math.sin(t) + cy]);
  }
  return out;
}

/** Returns subpaths: [{ points:[[x,y]...], closed:boolean, start:[x,y], end:[x,y] }] */
function pathToSubpaths(d) {
  const segs = parsePath(d);
  const subs = [];
  let cur = null, cx = 0, cy = 0, sx = 0, sy = 0, lastC = null, lastQ = null;
  for (const { cmd, args } of segs) {
    const rel = cmd === cmd.toLowerCase();
    const U = cmd.toUpperCase();
    const ox = rel ? cx : 0, oy = rel ? cy : 0;
    let nextC = null, nextQ = null;
    const add = (pts) => { if (!cur) { cur = { points: [[cx, cy]], closed: false }; subs.push(cur); } cur.points.push(...pts); };
    switch (U) {
      case "M":
        cx = args[0] + ox; cy = args[1] + oy; sx = cx; sy = cy;
        cur = { points: [[cx, cy]], closed: false }; subs.push(cur);
        break;
      case "L": cx = args[0] + ox; cy = args[1] + oy; add([[cx, cy]]); break;
      case "H": cx = args[0] + ox; add([[cx, cy]]); break;
      case "V": cy = args[0] + oy; add([[cx, cy]]); break;
      case "C": {
        const p1 = [args[0] + ox, args[1] + oy], p2 = [args[2] + ox, args[3] + oy], p3 = [args[4] + ox, args[5] + oy];
        add(sampleCubic([cx, cy], p1, p2, p3)); nextC = p2; [cx, cy] = p3; break;
      }
      case "S": {
        const p1 = lastC ? [2 * cx - lastC[0], 2 * cy - lastC[1]] : [cx, cy];
        const p2 = [args[0] + ox, args[1] + oy], p3 = [args[2] + ox, args[3] + oy];
        add(sampleCubic([cx, cy], p1, p2, p3)); nextC = p2; [cx, cy] = p3; break;
      }
      case "Q": {
        const p1 = [args[0] + ox, args[1] + oy], p2 = [args[2] + ox, args[3] + oy];
        add(sampleQuad([cx, cy], p1, p2)); nextQ = p1; [cx, cy] = p2; break;
      }
      case "T": {
        const p1 = lastQ ? [2 * cx - lastQ[0], 2 * cy - lastQ[1]] : [cx, cy];
        const p2 = [args[0] + ox, args[1] + oy];
        add(sampleQuad([cx, cy], p1, p2)); nextQ = p1; [cx, cy] = p2; break;
      }
      case "A": {
        const x2 = args[5] + ox, y2 = args[6] + oy;
        add(sampleArc(cx, cy, args[0], args[1], args[2], args[3], args[4], x2, y2)); cx = x2; cy = y2; break;
      }
      case "Z":
        if (cur) { cur.closed = true; cur.points.push([sx, sy]); }
        cx = sx; cy = sy; cur = null; break;
    }
    lastC = nextC; lastQ = nextQ;
  }
  for (const s of subs) { s.start = s.points[0]; s.end = s.points[s.points.length - 1]; }
  return subs;
}

function shapeToSubpaths(name, a) {
  const f = (k, def = 0) => (a[k] !== undefined ? parseFloat(a[k]) : def);
  const ring = (cx, cy, rx, ry) => {
    const pts = [];
    for (let k = 0; k <= 48; k++) { const t = (k / 48) * 2 * Math.PI; pts.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]); }
    return [{ points: pts, closed: true }];
  };
  switch (name) {
    case "path": return a.d ? pathToSubpaths(a.d) : [];
    case "circle": return ring(f("cx"), f("cy"), f("r"), f("r"));
    case "ellipse": return ring(f("cx"), f("cy"), f("rx"), f("ry"));
    case "rect": {
      const x = f("x"), y = f("y"), w = f("width"), h = f("height");
      return [{ points: [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]], closed: true }];
    }
    case "line": return [{ points: [[f("x1"), f("y1")], [f("x2"), f("y2")]], closed: false }];
    case "polyline":
    case "polygon": {
      const nums = (a.points || "").trim().split(/[\s,]+/).map(Number);
      const pts = [];
      for (let k = 0; k + 1 < nums.length; k += 2) pts.push([nums[k], nums[k + 1]]);
      if (name === "polygon" && pts.length) pts.push(pts[0]);
      return [{ points: pts, closed: name === "polygon" }];
    }
  }
  return [];
}

const SHAPES = new Set(["path", "circle", "ellipse", "rect", "line", "polyline", "polygon"]);
const NON_RENDERED = new Set(["defs", "linearGradient", "radialGradient", "clipPath", "mask", "pattern", "symbol", "title", "desc", "metadata", "style"]);

/**
 * Walks the icon content, resolving inherited presentation attributes and transforms.
 * Returns an array of rendered elements:
 * { name, attrs, raw, matrix, stroke, fill, strokeWidth, subpaths, hasTransform }
 */
function walkIcon(icon) {
  const { tokens, comments, errors } = tokenize(String(icon.svgContent));
  const rootStroke = icon.fillMode === "stroke" ? "currentColor" : "none";
  const rootFill = icon.fillMode === "fill" ? "currentColor" : "none";
  const stack = [{ name: "svg", matrix: I, stroke: rootStroke, fill: rootFill, strokeWidth: icon.strokeWidth ?? DEFAULT_STROKE, hidden: false, hasTransform: false }];
  const elements = [];
  for (const t of tokens) {
    if (t.type === "close") { if (stack.length > 1) stack.pop(); continue; }
    const parent = stack[stack.length - 1];
    const a = t.attrs;
    const ctx = {
      name: t.name,
      matrix: a.transform ? mul(parent.matrix, parseTransform(a.transform)) : parent.matrix,
      stroke: a.stroke !== undefined ? a.stroke : parent.stroke,
      fill: a.fill !== undefined ? a.fill : parent.fill,
      strokeWidth: a["stroke-width"] !== undefined ? parseFloat(a["stroke-width"]) : parent.strokeWidth,
      hidden: parent.hidden || NON_RENDERED.has(t.name),
      hasTransform: parent.hasTransform || !!a.transform,
    };
    if (SHAPES.has(t.name) && !ctx.hidden) {
      let subpaths = [];
      let parseError = null;
      try { subpaths = shapeToSubpaths(t.name, a); } catch (e) { parseError = e.message; }
      subpaths = subpaths.map((s) => {
        const points = s.points.map((p) => apply(ctx.matrix, p));
        return { ...s, points, start: points[0], end: points[points.length - 1] };
      });
      elements.push({ ...ctx, attrs: a, raw: t.raw, subpaths, parseError });
    } else if (t.name === "text" && !ctx.hidden) {
      elements.push({ ...ctx, attrs: a, raw: t.raw, subpaths: [], isText: true });
    }
    if (t.type === "open") stack.push(ctx);
  }
  return { tokens, comments, errors, elements };
}

/** Geometry (centerline) bbox and ink bbox (including stroke) */
function iconBounds(elements) {
  const geo = { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity };
  const ink = { ...geo };
  for (const el of elements) {
    const stroked = el.stroke && el.stroke !== "none";
    const half = stroked ? (el.strokeWidth * matScale(el.matrix)) / 2 : 0;
    for (const s of el.subpaths) for (const [x, y] of s.points) {
      geo.minX = Math.min(geo.minX, x); geo.maxX = Math.max(geo.maxX, x);
      geo.minY = Math.min(geo.minY, y); geo.maxY = Math.max(geo.maxY, y);
      ink.minX = Math.min(ink.minX, x - half); ink.maxX = Math.max(ink.maxX, x + half);
      ink.minY = Math.min(ink.minY, y - half); ink.maxY = Math.max(ink.maxY, y + half);
    }
  }
  return { geo, ink };
}

/* ------------------------------------------------------------------ */
/* Rasterization (optional: @resvg/resvg-js)                           */
/* ------------------------------------------------------------------ */

let Resvg = null;
try { ({ Resvg } = require("@resvg/resvg-js")); } catch { Resvg = null; }

/** Returns Uint8Array RGBA pixels or null when resvg is unavailable */
function rasterize(icon, size = 48, opts = {}) {
  if (!Resvg) return null;
  const svg = buildSvg(icon, { ...opts, size, color: opts.color || "#000000" });
  const r = new Resvg(svg, { fitTo: { mode: "height", value: size }, font: { loadSystemFonts: true } });
  const img = r.render();
  return { pixels: img.pixels, width: img.width, height: img.height };
}

/** Mean absolute alpha difference (0..1) and fraction of pixels differing by > 25% */
function diffRasters(a, b) {
  if (!a || !b) return null;
  if (a.width !== b.width || a.height !== b.height) return { mean: 1, changed: 1, sizeMismatch: true };
  let sum = 0, changed = 0;
  const n = a.width * a.height;
  for (let k = 0; k < n; k++) {
    let d = 0;
    for (let ch = 0; ch < 4; ch++) d = Math.max(d, Math.abs(a.pixels[k * 4 + ch] - b.pixels[k * 4 + ch]));
    sum += d / 255;
    if (d > 64) changed++;
  }
  return { mean: sum / n, changed: changed / n };
}

function coverage(raster) {
  if (!raster) return null;
  let s = 0;
  const n = raster.width * raster.height;
  for (let k = 0; k < n; k++) s += raster.pixels[k * 4 + 3];
  return s / (255 * n);
}

module.exports = {
  ROOT, DATA_DIR, DATA_FILES, DEFAULT_STROKE,
  loadIcons, loadTsModule, buildSvg, rootAttrs, viewBoxOf,
  tokenize, parseAttrs, walkIcon, iconBounds, parsePath, pathToSubpaths,
  rasterize, diffRasters, coverage, hasResvg: () => !!Resvg,
};
