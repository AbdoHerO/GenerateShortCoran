// cinematic_25d backend: colour maths, painting helpers, painted motifs (houses, trees, dunes, furniture parts) and the
// floor in perspective. Everything here paints ALBEDO once on an offscreen canvas; light is added later by the bake in
// style_25d.js. Seeded random only.
// Canonical view: planes are painted as the wide shot sees them (1080x1920). A thing standing at depth d has its foot
// at Y = base(d) and the scale k0(d); the vanishing point is (540, HOR). Planes run from X0 to X1. A wide film sees
// X -420..1500 from the middle and up to 390 px more on each side when the camera moves, but the floor only down to 1400.
import { TAU, clamp, lerp } from '../util.js';
import { VIEW } from './core.js';
export { TAU, clamp, lerp };
export const WIDE = VIEW.wide, FLOOR_B = WIDE ? 1400 : 2320, D0 = 6.25, HOR = 570, EYE = 520, X0 = WIDE ? -900 : -320, X1 = WIDE ? 2100 : 1400;
export const DW = (X1 - X0) / 1720;                       // how much more paint a full-width plane needs (portrait: 1)
export const k0 = (d) => 1 / (1 + d / D0), base = (d) => HOR + EYE * k0(d);
export const at = (xw, yw, d) => [540 + (xw - 540) * k0(d), HOR + (EYE - yw) * k0(d)];      // world -> canonical

export function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export const cv = (w, h) => new OffscreenCanvas(Math.max(1, Math.ceil(w)), Math.max(1, Math.ceil(h)));
export const rgb = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
export const hex = (c) => '#' + c.map((v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0')).join('');
export const rgba = (h, a = 1) => { const c = rgb(h); return `rgba(${c[0]},${c[1]},${c[2]},${a})`; };
export const mixc = (a, b, t) => { const p = rgb(a), q = rgb(b); return hex(p.map((v, i) => lerp(v, q[i], t))); };
export const lt = (c, k) => mixc(c, '#ffffff', k), dk = (c, k) => mixc(c, '#0c0810', k);
// light arithmetic: L = [r,g,b] in 0..1+ (what falls on the cloth); mul = the colour we see
export const L3 = (h, a = 1) => rgb(h).map((v) => (v / 255) * a);
export const addL = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
export const mulc = (h, L) => { const c = rgb(h); if (WIDE) { const p = c.map((v, i) => v * L[i]), m = Math.max(...p), k = m > 225 ? (225 + 27 * (1 - Math.exp((225 - m) / 27))) / m : 1; return hex(p.map((v) => v * k)); }   // bright cloth keeps its hue
  return hex(c.map((v, i) => v * Math.min(1.25, L[i]))); };
export const css = (L, a = 1) => `rgba(${L.map((v) => clamp(Math.round(v * 255), 0, 255)).join(',')},${a})`;

// ---------------------------------------------------------------- brush
export function blob(x, cx, cy, rx, ry, col, a = 1, rot = 0, hard = 0) {
  x.save(); x.translate(cx, cy); x.rotate(rot); x.scale(1, ry / rx);
  const g = x.createRadialGradient(0, 0, 0, 0, 0, rx);
  g.addColorStop(0, rgba(col, a)); g.addColorStop(clamp(0.2 + hard * 0.6, 0, 0.95), rgba(col, a * (0.62 + hard * 0.3))); g.addColorStop(0.62 + hard * 0.3, rgba(col, a * 0.18)); g.addColorStop(1, rgba(col, 0));
  x.fillStyle = g; x.fillRect(-rx, -rx, 2 * rx, 2 * rx); x.restore();
}
export function dabs(x, R, n, bx, by, bw, bh, cols, smin, smax, o = {}) {
  const ang = o.ang ?? 0, aj = o.angJ ?? 0.5, a0 = o.amin ?? 0.05, a1 = o.amax ?? 0.15, el = o.el ?? 3.5;
  for (let i = 0; i < n; i++) {
    const px = bx + R() * bw, py = by + R() * bh, s = smin + R() * (smax - smin);
    x.globalAlpha = a0 + R() * (a1 - a0); x.fillStyle = cols[Math.floor(R() * cols.length)];
    x.beginPath(); x.ellipse(px, py, s, Math.max(0.6, s / el), ang + (R() - 0.5) * aj, 0, TAU); x.fill();
  }
  x.globalAlpha = 1;
}
export function poly(pts, p = new Path2D()) { pts.forEach((q, i) => (i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1]))); p.closePath(); return p; }
export function smooth(pts, p = new Path2D()) {
  const n = pts.length; p.moveTo((pts[n - 1][0] + pts[0][0]) / 2, (pts[n - 1][1] + pts[0][1]) / 2);
  for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % n]; p.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
  p.closePath(); return p;
}
export const box = (X, Y, w, h, r = 0) => { const p = new Path2D(); if (r) p.roundRect(X, Y, w, h, r); else p.rect(X, Y, w, h); return p; };
export const oval = (cx, cy, rx, ry, rot = 0) => { const p = new Path2D(); p.ellipse(cx, cy, rx, ry, rot, 0, TAU); return p; };
export function line(x, pts, col, w, a = 1) { x.save(); x.globalAlpha *= a; x.strokeStyle = col; x.lineWidth = w; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); pts.forEach((q, i) => (i ? (q.length > 2 ? x.quadraticCurveTo(q[0], q[1], q[2], q[3]) : x.lineTo(q[0], q[1])) : x.moveTo(q[0], q[1]))); x.stroke(); x.restore(); }
// paint a path: flat colour, then soft blobs and brush dabs of neighbouring tones, then a form gradient (o.form: [x0,y0,x1,y1,dark])
export function mat(x, R, path, col, b, o = {}) {
  x.fillStyle = col; x.fill(path); x.save(); x.clip(path);
  const cols = o.cols || [lt(col, 0.14), dk(col, 0.16), mixc(col, '#c08a58', 0.16), mixc(col, '#5a6478', 0.14), col], [bx, by, bw, bh] = b, area = bw * bh, dw = WIDE && bw > 1900 ? DW : 1;
  const nb = (o.blobs ?? Math.min(26, Math.round(area / 22000) + 2)) * dw, br = o.br ?? clamp(Math.sqrt(area) * 0.25, 8, 150);
  for (let i = 0; i < nb; i++) blob(x, bx + R() * bw, by + R() * bh, br * (0.5 + R()), br * (0.4 + R() * 0.8), cols[i % cols.length], o.ba ?? 0.32, R() * 3);
  dabs(x, R, (o.n ?? Math.min(900, Math.round(area / 420))) * dw, bx, by, bw, bh, cols, o.s0 ?? 2.5, o.s1 ?? 11, { el: 3, angJ: 0.6, ...o });
  if (o.form) { const [ax, ay, cx, cy, k] = o.form, g = x.createLinearGradient(ax, ay, cx, cy); g.addColorStop(0, 'rgba(255,240,215,0.16)'); g.addColorStop(0.35, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(14,8,16,${k ?? 0.42})`); x.fillStyle = g; x.fillRect(bx - 4, by - 4, bw + 8, bh + 8); }
  x.restore();
}
// a painted block with a lit top edge and a dark foot
export function block(x, R, X, Y, w, h, col, o = {}) {
  mat(x, R, box(X, Y, w, h, o.r), col, [X, Y, w, h], { form: o.flat ? null : [X, Y, X, Y + h, o.k ?? 0.3], ...o });
  const e = clamp(h * 0.05, 1.5, 6); x.save(); x.clip(box(X, Y, w, h, o.r)); x.fillStyle = 'rgba(255,238,208,0.3)'; x.fillRect(X, Y, w, e); x.fillStyle = 'rgba(16,8,14,0.3)'; x.fillRect(X, Y + h - e, w, e); x.restore();
}
// a round post: dark, light, dark
export function post(x, X, Y, w, h, col, r = 0) {
  const g = x.createLinearGradient(X, 0, X + w, 0); g.addColorStop(0, dk(col, 0.4)); g.addColorStop(0.32, lt(col, 0.2)); g.addColorStop(0.6, col); g.addColorStop(1, dk(col, 0.5)); x.fillStyle = g; x.fill(box(X, Y, w, h, r));
}
export const shadow = (x, cx, cy, rx, ry, a = 0.5) => blob(x, cx, cy, rx, ry, '#0a0610', a, 0, 0.3);
export function fade(x, X, Y, w, h, col, a0, a1, vert = true) { const g = vert ? x.createLinearGradient(0, Y, 0, Y + h) : x.createLinearGradient(X, 0, X + w, 0); g.addColorStop(0, rgba(col, a0)); g.addColorStop(1, rgba(col, a1)); x.fillStyle = g; x.fillRect(X, Y, w, h); }

// ---------------------------------------------------------------- canvas grain
let TEX = null;
function noiseTile(size, cell, seed, col, amp, oct) {
  const c = cv(size, size), x = c.getContext('2d'), im = x.createImageData(size, size), d = im.data, R = rng(seed), grids = [];
  for (let o = 0, cs = cell; o < oct; o++, cs /= 2) { const n = Math.max(1, Math.round(size / cs)), a = new Float32Array(n * n); for (let i = 0; i < n * n; i++) a[i] = R(); grids.push([n, a]); }
  for (let y = 0; y < size; y++) for (let q = 0; q < size; q++) {
    let v = 0, a = 0.5, tot = 0;
    for (const [n, G] of grids) { const gx = q / size * n, gy = y / size * n, ix = gx | 0, iy = gy | 0, fx = gx - ix, fy = gy - iy, ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy), jx = (ix + 1) % n, jy = (iy + 1) % n;
      v += a * ((G[iy * n + ix] * (1 - ux) + G[iy * n + jx] * ux) * (1 - uy) + (G[jy * n + ix] * (1 - ux) + G[jy * n + jx] * ux) * uy); tot += a; a *= 0.5; }
    const k = (y * size + q) * 4; d[k] = col[0]; d[k + 1] = col[1]; d[k + 2] = col[2]; d[k + 3] = Math.round(clamp((v / tot - 0.35) * 2.2) * amp * 255);
  }
  x.putImageData(im, 0, 0); return c;
}
export function grainOver(x, b, k = 1) {
  TEX ??= [[noiseTile(256, 64, 11, [18, 12, 10], 0.42, 4), 0.3, 3], [noiseTile(256, 48, 23, [255, 236, 210], 0.16, 4), 0.55, 2.2], [noiseTile(128, 8, 37, [10, 8, 8], 0.3, 2), 0.34, 1.5]];
  x.save(); x.globalCompositeOperation = 'source-atop';
  for (const [tile, a, sc] of TEX) { const p = x.createPattern(tile, 'repeat'); p.setTransform(new DOMMatrix([sc, 0, 0, sc, 0, 0])); x.globalAlpha = a * k; x.fillStyle = p; x.fillRect(...b); }
  x.restore();
}

// ---------------------------------------------------------------- floors in perspective (canonical rows)
export const fq = (xa, xb, da, db) => poly([at(xa, 0, da), at(xb, 0, da), at(xb, 0, db), at(xa, 0, db)]);
export function ground(x, R, dF, col, o = {}) {
  const Y = base(dF) - 2, h = FLOOR_B - Y; mat(x, R, box(X0, Y, X1 - X0, h), col, [X0, Y, X1 - X0, h], { blobs: 30, br: 150, n: 0, ...o });
  // dabs flatten with distance
  const hu = (FLOOR_B - Y) / (2320 - Y); for (let i = 0; i < (o.dabs ?? 1500) * DW * hu ** 0.625; i++) { const u = R() ** 1.6 * hu, y = Y + u * (2320 - Y), s = (4 + R() * 16) * lerp(0.35, 1.9, u); x.globalAlpha = 0.05 + R() * 0.12; x.fillStyle = [lt(col, 0.18), dk(col, 0.22), mixc(col, '#c98f5a', 0.25), mixc(col, '#51607a', 0.2)][i & 3]; x.beginPath(); x.ellipse(X0 + R() * (X1 - X0), y, s, s * lerp(0.12, 0.3, u), 0, 0, TAU); x.fill(); }
  x.globalAlpha = 1;
}
// tiles or long boards: quads between lines that meet at the vanishing point
export function tiles(x, R, dF, w, dd, col, o = {}) {
  const j = o.j ?? 0.12, off = o.brick ? 0.5 : 0;
  for (let r = 0, d = WIDE ? -2.4 : -4.45; d < dF; r++) {
    const e = Math.min(dF, d + dd * (d > 12 ? 4 : d > 5 ? 2 : 1)), kk = k0(e), n = Math.ceil((WIDE ? 1600 : 900) / kk / w);
    for (let i = -n; i < n; i++) { const a = 540 + (i + (r % 2) * off) * w; const X = at(a, 0, d)[0], X2 = at(a + w, 0, e)[0]; if (Math.max(X, X2, at(a, 0, e)[0]) < X0 || Math.min(X, X2) > X1) continue;
      const p = fq(a, a + w, d, e), t = R(); x.fillStyle = rgba(t < 0.5 ? dk(col, j * (0.5 + R())) : lt(col, j * 0.8 * R()), 0.75); x.fill(p); x.strokeStyle = rgba(dk(col, 0.55), o.line ?? 0.4); x.lineWidth = clamp(4 * k0(d), 0.6, 5); x.stroke(p); }
    d = e;
  }
}
export function rug(x, R, xa, xb, da, db, col, o = {}) {
  const q = (a, b, c, d2, f) => { x.fillStyle = f; x.fill(fq(a, b, c, d2)); }, w = xb - xa, d = db - da, c2 = o.c2 ?? '#e3c08a';
  blob(x, (at(xa, 0, da)[0] + at(xb, 0, da)[0]) / 2, base(da) - 4, w * 0.62, 30, '#0a0610', 0.5);
  q(xa, xb, da, db, col); q(xa + w * 0.03, xb - w * 0.03, da + d * 0.05, db - d * 0.05, c2); q(xa + w * 0.045, xb - w * 0.045, da + d * 0.075, db - d * 0.075, dk(col, 0.25)); q(xa + w * 0.1, xb - w * 0.1, da + d * 0.17, db - d * 0.17, c2); q(xa + w * 0.11, xb - w * 0.11, da + d * 0.185, db - d * 0.185, lt(col, 0.08));
  const n = Math.round(w / 70); for (let i = 0; i < n; i++) for (const s of [0.12, 0.88]) { const a = xa + w * 0.05 + (i + 0.5) * (w * 0.9 / n), m = da + d * s, u = w * 0.3 / n; x.fillStyle = rgba(c2, 0.8); x.fill(poly([at(a - u, 0, m), at(a, 0, m + d * 0.04), at(a + u, 0, m), at(a, 0, m - d * 0.04)])); }
  for (let i = 0; i < 3; i++) { const c = lerp(xa, xb, 0.27 + i * 0.23), m = da + d * 0.5, u = w * 0.09, v = d * 0.24; for (const [k, f] of [[1, c2], [0.78, dk(col, 0.3)], [0.4, lt(c2, 0.2)]]) { x.fillStyle = f; x.fill(poly([at(c - u * k, 0, m), at(c, 0, m + v * k), at(c + u * k, 0, m), at(c, 0, m - v * k)])); } }
  x.save(); x.clip(fq(xa, xb, da, db)); const [px, py] = at(xa, 0, db), [qx, qy] = at(xb, 0, da); dabs(x, R, 420, Math.min(px, at(xa, 0, da)[0]), py, qx - px + 60, qy - py, [lt(col, 0.2), dk(col, 0.3), c2], 3, 12, { el: 5, angJ: 0.15, amin: 0.05, amax: 0.18 }); x.restore();
}

// ---------------------------------------------------------------- architecture
export const archP = (X, Y, w, h, k = 1) => { const p = new Path2D(), r = w / 2, a = r * k; p.moveTo(X, Y + h); p.lineTo(X, Y + a); p.quadraticCurveTo(X + r * 0.04, Y + a * 0.34, X + r, Y); p.quadraticCurveTo(X + w - r * 0.04, Y + a * 0.34, X + w, Y + a); p.lineTo(X + w, Y + h); p.closePath(); return p; };
export function wall(x, R, col, bY, o = {}) {
  const top = o.top ?? -420, h = bY + 50 - top; mat(x, R, box(X0, top, X1 - X0, h), col, [X0, top, X1 - X0, h], { blobs: 34, br: 190, n: 1500, s1: 17, amax: 0.11 });
  if (o.dado) { const y = bY - o.dado; block(x, R, X0, y, X1 - X0, o.dado + 50, o.dcol || dk(col, 0.25), { flat: 1 }); for (let X = X0 + 20; X < X1; X += 118) { x.strokeStyle = 'rgba(20,10,12,0.3)'; x.lineWidth = 3; x.strokeRect(X, y + 16, 98, o.dado - 40); x.strokeStyle = 'rgba(255,236,205,0.14)'; x.strokeRect(X + 3, y + 19, 98, o.dado - 40); } block(x, R, X0, y - 8, X1 - X0, 12, lt(o.dcol || col, 0.1), { flat: 1, n: 60 }); }
  block(x, R, X0, bY - 18, X1 - X0, 66, o.skirt || dk(col, 0.45), { flat: 1, n: 80 });
  if (o.ceil !== undefined) { const y = o.ceil; fade(x, X0, y, X1 - X0, 170, '#160c12', 0.42, 0); block(x, R, X0, y - 16, X1 - X0, 30, lt(col, 0.1), { n: 60 });
    const cc = o.ccol || dk(col, 0.45); mat(x, R, box(X0, top, X1 - X0, y - 16 - top), cc, [X0, top, X1 - X0, y - top], { n: 200 });
    if (o.beams !== false) for (let i = WIDE ? -9 : -5; i <= (WIDE ? 9 : 5); i++) { const a = 540 + i * 190, b = 540 + i * 470; x.fillStyle = rgba(dk(cc, 0.5), 0.75); x.fill(poly([[a - 16, y - 16], [a + 16, y - 16], [b + 46, top], [b - 46, top]])); x.fillStyle = rgba(lt(cc, 0.3), 0.3); x.fill(poly([[a - 16, y - 16], [a - 11, y - 16], [b - 34, top], [b - 46, top]])); }
    fade(x, X0, top, X1 - X0, y - top, '#0a0610', 0.85, 0.2); }
}
// a window: a hole in the wall, a frame, a sill; the outside shows through
export function win(x, R, X, Y, w, h, o = {}) {
  const f = o.f ?? 13, c = o.col ?? '#6b4a34', arch = o.arch, P = (e) => (arch ? archP(X - e, Y - e * 1.15, w + 2 * e, h + e * (arch === 2 ? 2 : 1.6), o.k ?? 1) : box(X - e, Y - e, w + 2 * e, h + 2 * e));
  mat(x, R, P(f + 9), dk(c, 0.45), [X - f - 9, Y - f - 20, w + 2 * f + 18, h + 2 * f + 40], { n: 80 }); mat(x, R, P(f), c, [X - f, Y - f - 10, w + 2 * f, h + 2 * f + 20], { n: 120 });
  x.save(); x.globalCompositeOperation = 'destination-out'; x.fillStyle = '#000'; x.fill(P(0)); x.restore();
  x.save(); x.clip(P(0)); for (let i = 1; i < (o.nx ?? 2); i++) post(x, X + (w * i) / (o.nx ?? 2) - 4, Y - 20, 8, h + 30, c); for (let i = 1; i < (o.ny ?? 3); i++) { x.fillStyle = dk(c, 0.15); x.fillRect(X, Y + (h * i) / (o.ny ?? 3) - 3.5, w, 7); x.fillStyle = 'rgba(255,240,210,0.35)'; x.fillRect(X, Y + (h * i) / (o.ny ?? 3) - 3.5, w, 2); }
  if (o.lattice) { x.strokeStyle = dk(c, 0.2); x.lineWidth = 5; for (let a = -h; a < w + h; a += 34) { x.beginPath(); x.moveTo(X + a, Y - 20); x.lineTo(X + a + h, Y + h); x.moveTo(X + a + h, Y - 20); x.lineTo(X + a, Y + h); x.stroke(); } }
  x.restore(); if (!o.noSill) { block(x, R, X - f - 16, Y + h + f - 6, w + 2 * f + 32, 17, lt(c, 0.12), { n: 30 }); fade(x, X - f - 8, Y + h + f + 11, w + 2 * f + 16, 34, '#0a0610', 0.4, 0); }
}
export function curtain(x, R, X, Y, w, h, col, o = {}) {
  const p = o.tie ? smooth([[X, Y], [X + w, Y], [X + w, Y], [X + w * (o.tie > 0 ? 0.55 : 1), Y + h * 0.6], [X + w * (o.tie > 0 ? 0.75 : 1), Y + h], [X + w * (o.tie > 0 ? 0 : 0.25), Y + h], [X + w * (o.tie > 0 ? 0 : 0.45), Y + h * 0.6], [X, Y]]) : box(X, Y, w, h, 6);
  mat(x, R, p, col, [X, Y, w, h], { n: 200, ang: 1.57, angJ: 0.1, el: 9, s1: 26 }); x.save(); x.clip(p); const n = Math.max(3, Math.round(w / 24));
  for (let i = 0; i < n; i++) { const a = X + ((i + 0.5 + (R() - 0.5) * 0.4) * w) / n, s = w / n; const g = x.createLinearGradient(a - s / 2, 0, a + s / 2, 0); g.addColorStop(0, 'rgba(10,5,14,0.42)'); g.addColorStop(0.45, 'rgba(255,240,215,0.2)'); g.addColorStop(1, 'rgba(10,5,14,0.36)'); x.fillStyle = g; x.fillRect(a - s / 2, Y, s, h); }
  fade(x, X, Y + h * 0.7, w, h * 0.3, '#0a0610', 0, 0.3); x.restore();
}
export function shelf(x, R, X, Y, w, h, rows, col, o = {}) {
  block(x, R, X, Y, w, h, dk(col, 0.4), { flat: 1 }); const rh = h / rows, bc = o.books || ['#8c4a3a', '#c79a52', '#4f7378', '#7a6a8c', '#b9a888', '#5d7650', '#3c4a62'];
  for (let r = 0; r < rows; r++) { const yb = Y + (r + 1) * rh - 7; let X2 = X + 12; while (X2 < X + w - 20) { const t = R(); if (t < 0.14) { X2 += 22 + R() * 26; continue; }
      if (t < 0.24) { const c = bc[Math.floor(R() * bc.length)], q = rh * 0.42; mat(x, R, smooth([[X2 + 4, yb], [X2, yb - q * 0.5], [X2 + 10, yb - q], [X2 + 20, yb - q], [X2 + 30, yb - q * 0.5], [X2 + 26, yb]]), lt(c, 0.15), [X2, yb - q, 30, q], { n: 20 }); X2 += 42; continue; }
      const bw = 7 + R() * 12, bh = rh * (0.5 + R() * 0.3), c = bc[Math.floor(R() * bc.length)]; const g = x.createLinearGradient(X2, 0, X2 + bw, 0); g.addColorStop(0, dk(c, 0.25)); g.addColorStop(0.35, lt(c, 0.12)); g.addColorStop(1, dk(c, 0.35)); x.fillStyle = g; x.fillRect(X2, yb - bh, bw, bh); x.fillStyle = 'rgba(255,235,190,0.35)'; x.fillRect(X2 + 1, yb - bh * 0.85, bw - 2, 2); X2 += bw + 1; }
    fade(x, X, Y + r * rh, w, 24, '#0a0610', 0.55, 0); block(x, R, X, yb, w, 9, col, { n: 20 }); }
  post(x, X - 5, Y, 11, h, col); post(x, X + w - 6, Y, 11, h, col); block(x, R, X - 10, Y - 10, w + 20, 14, lt(col, 0.1), { n: 20 });
}
// a facade; lit windows are recorded in `em` [X,Y,w,h,seed] so that the mood can switch them on
export function house(x, R, em, X, Y, w, h, col, o = {}) {
  mat(x, R, box(X, Y, w, h), col, [X, Y, w, h], { form: [X, Y, X + w * 0.6, Y + h, 0.28], n: Math.min(260, w * h / 260), s1: 8 });
  if (o.para !== 0) { x.fillStyle = lt(col, 0.1); x.fillRect(X - 3, Y - 8, w + 6, 10); if (R() < 0.35) { x.fillStyle = dk(col, 0.25); x.fillRect(X + w * R() * 0.7, Y - 30, 26, 24); } }
  const cw = o.cw ?? 56, ch = o.ch ?? 74, nx = Math.max(1, Math.floor(w / cw)), ny = Math.max(1, Math.floor(h / ch)), ww = o.ww ?? cw * 0.36, wh = o.wh ?? ch * 0.44;
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { if (R() < 0.14) continue; const wx = X + ((i + 0.5) * w) / nx - ww / 2, wy = Y + 18 + j * ch; if (wy + wh > Y + h - 8) continue;
    x.fillStyle = dk(col, 0.62); x.fill(o.arch ? archP(wx, wy - 4, ww, wh + 4) : box(wx, wy, ww, wh)); x.fillStyle = 'rgba(190,215,232,0.16)'; x.fillRect(wx, wy, ww, wh * 0.4); x.fillStyle = rgba(lt(col, 0.3), 0.6); x.fillRect(wx - 3, wy + wh, ww + 6, 3); em?.push([wx, wy, ww, wh, R()]); }
}
export function skyline(x, R, em, d, o) { const yb = base(d); for (let X = X0 - 20; X < X1;) { const w = lerp(o.w[0], o.w[1], R()), gap = o.gap && X < o.gap[1] && X + w > o.gap[0], h = lerp(o.h[0], o.h[1], R() ** 1.4) * (gap ? 0.42 : 1); house(x, R, em, X, yb - h, w + 1, h + 120, o.cols[Math.floor(R() * o.cols.length)], o); if (o.dome && R() < o.dome) { x.fillStyle = o.cols[0]; x.fill(archP(X + w * 0.2, yb - h - w * 0.42, w * 0.6, w * 0.44, 0.8)); } X += w; } }
export function minaret(x, R, xm, yb, s, c) {
  const hg = (a, b) => { const g = x.createLinearGradient(xm + a, 0, xm + b, 0); g.addColorStop(0, dk(c, 0.3)); g.addColorStop(0.35, lt(c, 0.18)); g.addColorStop(0.65, c); g.addColorStop(1, dk(c, 0.4)); return g; }, r = (w, y0, h) => { x.fillStyle = hg(-w / 2 * s, w / 2 * s); x.fillRect(xm - (w / 2) * s, yb - y0 * s, w * s, h * s); };
  r(84, 260, 300); r(58, 620, 370); r(96, 640, 22); x.fillStyle = rgba(dk(c, 0.6), 0.55); for (let i = -4; i <= 4; i++) x.fillRect(xm + i * 11 * s - 1.5 * s, yb - 662 * s, 3 * s, 22 * s); x.fillRect(xm - 48 * s, yb - 664 * s, 96 * s, 4 * s); x.fillRect(xm - 44 * s, yb - 266 * s, 88 * s, 8 * s);
  r(42, 760, 122); r(50, 812, 54); x.fillStyle = dk(c, 0.7); x.fill(archP(xm - 9 * s, yb - 800 * s, 18 * s, 38 * s)); for (const y of [520, 420, 330]) x.fill(archP(xm - 6 * s, yb - y * s, 12 * s, 34 * s));
  x.fillStyle = hg(-31 * s, 31 * s); x.beginPath(); x.moveTo(xm - 31 * s, yb - 812 * s); x.quadraticCurveTo(xm - 18 * s, yb - 850 * s, xm, yb - 900 * s); x.quadraticCurveTo(xm + 18 * s, yb - 850 * s, xm + 31 * s, yb - 812 * s); x.fill(); crescent(x, xm, yb - 900 * s, 9 * s, lt(c, 0.4));
}
export function crescent(x, cx, yb, r, col) { line(x, [[cx, yb], [cx, yb - r * 2.4]], col, r * 0.3); x.fillStyle = col; x.beginPath(); x.arc(cx, yb - r * 3.4, r, 0.35 - Math.PI / 2 + 0.6, TAU - 0.35 - Math.PI / 2 - 0.6 + 0.7); x.arc(cx + r * 0.32, yb - r * 3.75, r * 0.78, TAU - 0.9 - Math.PI / 2, 0.75 - Math.PI / 2, true); x.fill('evenodd'); }
export function dome(x, cx, yb, r, c) {
  const p = new Path2D(); p.moveTo(cx - r, yb); p.bezierCurveTo(cx - r * 1.06, yb - r * 0.95, cx - r * 0.35, yb - r * 1.22, cx, yb - r * 1.4); p.bezierCurveTo(cx + r * 0.35, yb - r * 1.22, cx + r * 1.06, yb - r * 0.95, cx + r, yb); p.closePath();
  const g = x.createRadialGradient(cx - r * 0.35, yb - r * 0.9, r * 0.05, cx, yb - r * 0.4, r * 1.3); g.addColorStop(0, lt(c, 0.4)); g.addColorStop(0.45, c); g.addColorStop(1, dk(c, 0.42)); x.fillStyle = g; x.fill(p); x.save(); x.clip(p); for (let i = -5; i <= 5; i++) line(x, [[cx + i * r * 0.19, yb], [cx + i * r * 0.14, yb - r, cx, yb - r * 1.4]], dk(c, 0.6), r * 0.014, 0.3); x.restore(); crescent(x, cx, yb - r * 1.38, r * 0.085, lt(c, 0.45));
}
export function lampPost(x, X, Y, h, col = '#2c2a31') { post(x, X - h * 0.009, Y - h, h * 0.018, h, col); post(x, X - h * 0.02, Y - h * 0.09, h * 0.04, h * 0.09, col, 4); line(x, [[X, Y - h * 0.93], [X + h * 0.02, Y - h, X + h * 0.1, Y - h * 0.985]], col, h * 0.014); x.fillStyle = dk(col, 0.2); x.fill(poly([[X + h * 0.06, Y - h * 0.985], [X + h * 0.15, Y - h * 0.985], [X + h * 0.165, Y - h * 0.955], [X + h * 0.045, Y - h * 0.955]])); return [X + h * 0.105, Y - h * 0.945]; }

// ---------------------------------------------------------------- nature
export function tree(x, R, X, Y, h, o = {}) {
  const c = o.cols ?? ['#2f4a34', '#4b6b3e', '#7d9450'], t = o.trunk ?? '#4a3527', lean = o.lean ?? 0, w = o.w ?? 0.36, tx = X + lean * h;
  mat(x, R, smooth([[X - h * 0.05, Y + 4], [X - h * 0.05, Y + 4], [X - h * 0.022, Y - h * 0.2], [tx - h * 0.014, Y - h * 0.6], [tx + h * 0.014, Y - h * 0.6], [X + h * 0.026, Y - h * 0.2], [X + h * 0.06, Y + 4], [X + h * 0.06, Y + 4]]), t, [X - h * 0.08, Y - h * 0.6, h * 0.16, h * 0.6], { ang: 1.57, angJ: 0.2, el: 6, n: 60 });
  for (const s of [-1, 1, 0.4]) line(x, [[tx, Y - h * 0.42], [tx + s * h * 0.08, Y - h * 0.55, tx + s * h * 0.2, Y - h * 0.68]], t, h * 0.018);
  const leaf = o.leaf ?? 1, n = Math.round(80 * leaf);
  for (let i = 0; i < n; i++) { const u = i / n, a = R() * TAU, q = Math.sqrt(R()), px = tx + Math.cos(a) * q * h * w, py = Y - h * (0.72 + 0.05 * u) + Math.sin(a) * q * h * 0.26, up = clamp((Y - h * 0.62 - py) / (h * 0.3) + 0.25 + (px < tx ? 0.12 : -0.08)), s = h * (0.05 + R() * 0.055) * (1 - u * 0.35);
    x.fillStyle = up * u < 0.3 ? mixc(c[0], c[1], clamp(up * 1.6)) : mixc(c[1], c[2], clamp(up * u * 1.5)); x.globalAlpha = 0.85; x.beginPath(); for (let k = 0; k < 5; k++) { const b = R() * TAU; x.moveTo(px + Math.cos(b) * s * 0.6 + s * 0.7, py + Math.sin(b) * s * 0.5); x.ellipse(px + Math.cos(b) * s * 0.6, py + Math.sin(b) * s * 0.5, s * 0.7, s * 0.52, b, 0, TAU); } x.fill(); }
  x.globalAlpha = 1; if (leaf) dabs(x, R, Math.round(150 * leaf), tx - h * w * 0.9, Y - h * 0.98, h * w * 1.7, h * 0.4, [c[2], lt(c[2], 0.25)], h * 0.006, h * 0.02, { amin: 0.25, amax: 0.6, el: 2, angJ: 3 });
}
export function palm(x, R, bx, by, h, lean, c = ['#3a3028', '#33482f', '#6f8447']) {
  const top = [bx + lean * h, by - h];
  for (let i = 0; i < 16; i++) { const a = i / 16, b = (i + 1) / 16; line(x, [[bx + lean * h * a * a, by - h * a], [bx + lean * h * b * b, by - h * b]], i % 2 ? c[0] : lt(c[0], 0.14), lerp(h * 0.062, h * 0.036, a)); }
  for (let i = 0; i < 15; i++) { const a = -Math.PI / 2 + (i - 7) * 0.27 + (R() - 0.5) * 0.18, L = h * (0.36 + R() * 0.13), dr = 0.6 + R() * 0.35, pts = []; for (let k = 0; k <= 12; k++) { const s = k / 12, an = a + Math.sign(Math.cos(a)) * dr * s * s * 1.3; pts.push([top[0] + Math.cos(an) * L * s, top[1] + Math.sin(a) * L * s * 0.62 + s * s * L * dr * 0.75]); }
    const col = mixc(c[1], c[2], R() * 0.8); line(x, pts, col, h * 0.012); x.strokeStyle = col; x.lineWidth = h * 0.011; x.lineCap = 'round'; x.beginPath();
    for (let k = 1; k < 12; k++) for (const u of [0, 0.5]) { const p = pts[k], q = pts[k + 1], dx = q[0] - p[0], dy = q[1] - p[1], dl = Math.hypot(dx, dy) || 1, ll = h * 0.085 * (1 - k / 15), mx = p[0] + dx * u, my = p[1] + dy * u; for (const s of [-1, 1]) { x.moveTo(mx, my); x.lineTo(mx - (dy / dl) * ll * s + (dx / dl) * ll * 0.7, my + (dx / dl) * ll * s * 0.8 + ll * 0.35); } } x.stroke(); }
  for (let i = 0; i < 9; i++) { x.fillStyle = mixc('#8a4a22', '#c98a3a', R()); x.beginPath(); x.arc(top[0] + (R() - 0.5) * h * 0.09, top[1] + h * (0.03 + R() * 0.06), h * 0.012, 0, TAU); x.fill(); }
}
export function bush(x, R, X, Y, w, h, c = ['#2c4431', '#4b6b3e', '#7d9450'], fl = null) {
  for (let i = 0; i < 46; i++) { const u = i / 46, a = Math.PI + R() * Math.PI, q = Math.sqrt(R()), px = X + Math.cos(a) * q * w / 2, py = Y + Math.sin(a) * q * h, s = h * (0.13 + R() * 0.12); x.fillStyle = mixc(c[0], c[2], clamp(((Y - py) / h) * 0.9 * (0.4 + u * 0.8))); x.beginPath(); x.ellipse(px, py, s, s * 0.72, R() * 3, 0, TAU); x.fill(); }
  dabs(x, R, 60, X - w * 0.42, Y - h * 0.95, w * 0.84, h * 0.8, [c[2], lt(c[2], 0.3)], 2, 6, { el: 2, angJ: 3, amin: 0.3, amax: 0.7 }); if (fl) for (let i = 0; i < 16; i++) { x.fillStyle = fl[i % fl.length]; x.beginPath(); x.arc(X + (R() - 0.5) * w * 0.8, Y - h * (0.25 + R() * 0.6), 3 + R() * 3, 0, TAU); x.fill(); }
}
export function grass(x, R, X, w, Y, h, n, cols) { for (let i = 0; i < n; i++) { const a = X + R() * w, l = h * (0.45 + R() * 0.7), b = (R() - 0.5) * l * 0.9; x.strokeStyle = cols[i % cols.length]; x.lineWidth = Math.max(1.4, l * 0.045); x.lineCap = 'round'; x.beginPath(); x.moveTo(a, Y + 6); x.quadraticCurveTo(a + b * 0.2, Y - l * 0.6, a + b, Y - l); x.stroke(); } }
// a ridge line from summed sines; returns its height function
export function ridge(R, y0, amp, wl) { const p = [R() * 9, R() * 9, R() * 9, R() * 9]; return (X) => y0 - amp * (0.5 * Math.sin(X / wl + p[0]) + 0.3 * Math.sin(X / wl * 2.3 + p[1]) + 0.14 * Math.sin(X / wl * 5.1 + p[2]) + 0.06 * Math.sin(X / wl * 11 + p[3])); }
export function land(x, R, f, Yb, col, o = {}) { const pts = [[X0, Yb]]; for (let X = X0; X <= X1; X += 10) pts.push([X, f(X)]); pts.push([X1, Yb]); const p = poly(pts), top = Math.min(...pts.map((q) => q[1])); mat(x, R, p, col, [X0, top, X1 - X0, Yb - top], { form: [0, top, 0, Yb, 0.25], ...o }); return p; }
// sharp mountains: each peak has a lit and a dark face
export function peaks(x, R, Yb, list, col, o = {}) {
  for (const [cx, w, h] of list) {
    const L = [], M = [], n = 9; for (let i = 0; i <= n; i++) { const u = i / n; L.push([cx - (w / 2) * u + (R() - 0.5) * w * 0.05 * (i > 0 && i < n), Yb - h * (1 - u) + (R() - 0.5) * h * 0.05 * (i > 0 && i < n)]); M.push([cx + (w / 2) * u + (R() - 0.5) * w * 0.05 * (i > 0 && i < n), Yb - h * (1 - u) + (R() - 0.5) * h * 0.05 * (i > 0 && i < n)]); }
    const mid = []; for (let i = 1; i <= n; i++) mid.push([cx + Math.sin(i * 1.7 + cx) * w * 0.045 + (w * 0.05 * i) / n, Yb - h * (1 - i / n)]);
    const Lp = poly([...L.slice().reverse(), ...mid]), Mp = poly([L[0], ...M.slice(1), ...mid.slice().reverse()]);
    mat(x, R, Mp, dk(col, 0.3), [cx, Yb - h, w / 2, h], { n: 160 }); mat(x, R, Lp, lt(col, 0.1), [cx - w / 2, Yb - h, w * 0.55, h], { n: 160 });
    for (let i = 0; i < 12; i++) { const u = 0.1 + R() * 0.8, s = R() < 0.5 ? -1 : 1, px = cx + s * u * R() * w * 0.42, py = Yb - h * (1 - u); line(x, [[px, py], [px + s * w * 0.03, py + h * 0.05], [px + s * w * 0.02, py + h * 0.12]], dk(col, 0.45), 3, 0.3); }
    if (o.snow) { x.save(); x.clip(poly([...L.slice().reverse(), ...M.slice(1)])); for (let i = 0; i < 16; i++) blob(x, cx + (R() - 0.5) * w * 0.16, Yb - h * (1 - R() * 0.16), w * 0.05, h * 0.045, '#f4f6fa', 0.8, 0.5, 0.8); x.restore(); }
  }
}
export function cloudPuffs(x, R, n, y0, y1, w, cols, wrap) { for (let i = 0; i < n; i++) { const cx = R() * wrap, cy = lerp(y0, y1, R()), L = w * (0.5 + R()), k = 0.12 + R() * 0.1; for (const o of [-wrap, 0, wrap]) { if (cx + o + L < 0 || cx + o - L > wrap) continue; blob(x, cx + o, cy, L, L * k, cols[0], 0.5); blob(x, cx + o - L * 0.25, cy - L * k * 0.35, L * 0.5, L * k * 0.7, cols[1], 0.55); blob(x, cx + o + L * 0.2, cy + L * k * 0.4, L * 0.7, L * k * 0.35, cols[2], 0.4); } } }
export function rock(x, R, X, Y, w, h, col = '#8a7a6c') { const p = [[X - w / 2, Y], [X - w * 0.46, Y - h * 0.5], [X - w * 0.2, Y - h * (0.85 + R() * 0.15)], [X + w * 0.15, Y - h * (0.8 + R() * 0.15)], [X + w * 0.42, Y - h * 0.48], [X + w / 2, Y]]; mat(x, R, poly(p), col, [X - w / 2, Y - h, w, h], { form: [X - w * 0.3, Y - h, X + w * 0.4, Y, 0.6], n: 60 }); x.fillStyle = rgba(lt(col, 0.35), 0.35); x.fill(poly([p[1], p[2], p[3], [X - w * 0.05, Y - h * 0.62]])); }
// broad leaves of a big plant; used blurred in the foreground or sharp in a pot
export function leaves(x, R, X, Y, r, n, cols, a0 = -Math.PI, a1 = 0) { for (let i = 0; i < n; i++) { const a = lerp(a0, a1, (i + 0.5) / n) + (R() - 0.5) * 0.3, l = r * (0.6 + R() * 0.5), ex = X + Math.cos(a) * l, ey = Y + Math.sin(a) * l, w = l * 0.2, nx = -Math.sin(a), ny = Math.cos(a), dr = l * 0.12; const c = cols[i % cols.length], mx = (X + ex) / 2, my = (Y + ey) / 2 - dr; const p = new Path2D(); p.moveTo(X, Y); p.quadraticCurveTo(mx + nx * w, my + ny * w, ex, ey); p.quadraticCurveTo(mx - nx * w, my - ny * w, X, Y); const g = x.createLinearGradient(mx + nx * w, my + ny * w, mx - nx * w, my - ny * w); g.addColorStop(0, dk(c, 0.25)); g.addColorStop(0.5, c); g.addColorStop(1, lt(c, 0.22)); x.fillStyle = g; x.fill(p); line(x, [[X, Y], [mx, my, ex, ey]], lt(c, 0.25), Math.max(1.5, l * 0.012), 0.6); } }
export function pot(x, R, X, Y, w, h, col = '#a8603c') { shadow(x, X, Y, w * 0.8, h * 0.14); mat(x, R, poly([[X - w * 0.36, Y], [X + w * 0.36, Y], [X + w / 2, Y - h * 0.86], [X - w / 2, Y - h * 0.86]]), col, [X - w / 2, Y - h, w, h], { form: [X - w / 2, 0, X + w / 2, 0, 0.5], n: 40 }); block(x, R, X - w * 0.55, Y - h, w * 1.1, h * 0.18, lt(col, 0.08), { r: 4, n: 10 }); }
