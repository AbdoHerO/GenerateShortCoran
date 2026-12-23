// shadow_play backend: cut-paper paths, leather textures and the pen that cuts, punches and lights a panel.
// Pure helpers: seeded noise only, no clock, no state between frames (caches hold finished textures).
export const TAU = Math.PI * 2;
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, u) => a + (b - a) * u;
export function hash(a, b = 0) {
  let h = (Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
export function noise1(x, seed = 0) { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(hash(i, seed), hash(i + 1, seed), u) * 2 - 1; }
export function rng(seed) { let s = seed >>> 0; return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; }
export const rgb = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
export const mix = (a, b, u) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(lerp(v, q[i], clamp(u))).toString(16).padStart(2, '0')).join(''); };
export const cv = (w, h) => new OffscreenCanvas(Math.max(1, Math.ceil(w)), Math.max(1, Math.ceil(h)));

// ---------------------------------------------------------------- paths (up is -y everywhere)
export const P = (fn) => { const p = new Path2D(); fn(p); return p; };
export function crPath(p, pts, closed = true, k = 1 / 6) {
  const n = pts.length, Q = (i) => (closed ? pts[((i % n) + n) % n] : pts[clamp(i, 0, n - 1)]);
  p.moveTo(pts[0][0], pts[0][1]);
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const a = Q(i - 1), b = Q(i), c = Q(i + 1), d = Q(i + 2);
    const c1 = b[2] ? b : [b[0] + (c[0] - a[0]) * k, b[1] + (c[1] - a[1]) * k], c2 = c[2] ? c : [c[0] - (d[0] - b[0]) * k, c[1] - (d[1] - b[1]) * k];
    p.bezierCurveTo(c1[0], c1[1], c2[0], c2[1], c[0], c[1]);
  }
  if (closed) p.closePath(); return p;
}
export const cr = (...pts) => P((p) => crPath(p, pts));
export function poly(p, pts) { pts.forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y))); p.closePath(); return p; }
export const pg = (...pts) => P((p) => poly(p, pts));
export function limb(p, L, w0, w1) { p.moveTo(w0 / 2, 0); p.lineTo(w1 / 2, L); p.arc(0, L, w1 / 2, 0, Math.PI); p.lineTo(-w0 / 2, 0); p.arc(0, 0, w0 / 2, Math.PI, TAU); p.closePath(); return p; }
export function dot(p, x, y, r) { p.moveTo(x + r, y); p.arc(x, y, r, 0, TAU); p.closePath(); return p; }
export function ell(p, x, y, rx, ry, a = 0) { p.moveTo(x + Math.cos(a) * rx, y + Math.sin(a) * rx); p.ellipse(x, y, rx, ry, a, 0, TAU); p.closePath(); return p; }
export function almond(p, x, y, len, wid, ang) {
  const c = Math.cos(ang), s = Math.sin(ang), ax = x + (c * len) / 2, ay = y + (s * len) / 2, bx = x - (c * len) / 2, by = y - (s * len) / 2;
  p.moveTo(ax, ay); p.quadraticCurveTo(x - s * wid, y + c * wid, bx, by); p.quadraticCurveTo(x + s * wid, y - c * wid, ax, ay); p.closePath(); return p;
}
export function star(p, x, y, R, r, n = 8, rot = Math.PI / 8) { for (let i = 0; i < n * 2; i++) { const a = rot + (i * Math.PI) / n, q = i % 2 ? r : R; i ? p.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q) : p.moveTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } p.closePath(); return p; }
export function rosette(p, x, y, R, n = 8) { dot(p, x, y, R * 0.2); for (let i = 0; i < n; i++) { const a = (i * TAU) / n; almond(p, x + Math.cos(a) * R * 0.64, y + Math.sin(a) * R * 0.64, R * 0.62, R * 0.16, a); } return p; }
export const diamond = (p, x, y, rx, ry) => poly(p, [[x, y - ry], [x + rx, y], [x, y + ry], [x - rx, y]]);
export function arch(p, x0, x1, yb, ys, ya) {
  const cx = (x0 + x1) / 2, w = x1 - x0, h = ys - ya;
  p.moveTo(x0, yb); p.lineTo(x0, ys); p.bezierCurveTo(x0, ys - h * 0.58, cx - w * 0.1, ya + h * 0.16, cx, ya); p.bezierCurveTo(cx + w * 0.1, ya + h * 0.16, x1, ys - h * 0.58, x1, ys); p.lineTo(x1, yb); p.closePath(); return p;
}
export const rr = (x, y, w, h, r = 0) => P((p) => (r ? p.roundRect(x, y, w, h, r) : p.rect(x, y, w, h)));
export const dots = (list, r = 3) => P((p) => list.forEach((q) => dot(p, q[0], q[1], q[2] || r)));
export const row = (x0, x1, y, step, r) => { const o = []; for (let x = x0; x <= x1 + 0.01; x += step) o.push([x, y, r]); return o; };
// convex outline around circles [x, y, r]: cloth stretched over the joints
export function hull(cs) {
  const pts = []; for (const [x, y, r] of cs) for (let i = 0; i < 18; i++) { const a = (i / 18) * TAU; pts.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); }
  pts.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), half = (list) => { const h = []; for (const q of list) { while (h.length >= 2 && cross(h[h.length - 2], h[h.length - 1], q) <= 0) h.pop(); h.push(q); } h.pop(); return h; };
  return P((p) => poly(p, [...half(pts), ...half(pts.slice().reverse())]));
}

// ---------------------------------------------------------------- leather: a mottled hide, darker at the pores, thin where light comes through
const TX = new Map(); let PC;
export function hide(hex) {
  let t = TX.get(hex); if (t) return t;
  const c = cv(160, 160), g = c.getContext('2d'), R = rng(rgb(hex)[0] * 7 + rgb(hex)[2] + 3); g.fillStyle = hex; g.fillRect(0, 0, 160, 160);
  const li = mix(hex, '#ffdf9e', 0.42), dk = mix(hex, '#1a0a04', 0.4);
  for (let i = 0; i < 34; i++) { const x = R() * 160, y = R() * 160, r = 12 + R() * 30, up = R() > 0.45, col = rgb(up ? li : dk).join(',');
    for (const ox of [-160, 0, 160]) for (const oy of [-160, 0, 160]) { if (x + ox + r < 0 || x + ox - r > 160 || y + oy + r < 0 || y + oy - r > 160) continue; const q = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r); q.addColorStop(0, `rgba(${col},${up ? 0.34 : 0.2})`); q.addColorStop(1, `rgba(${col},0)`); g.fillStyle = q; g.fillRect(0, 0, 160, 160); } }
  g.fillStyle = `rgba(${rgb(dk).join(',')},0.35)`; for (let i = 0; i < 90; i++) g.fillRect(R() * 160, R() * 160, 1, 1);
  PC ||= cv(4, 4).getContext('2d'); t = PC.createPattern(c, 'repeat'); TX.set(hex, t); return t;
}
export const EDGE = '#1E0C05', HOLE = '#fff1d2';

// the pen. mode 'set': colours are paled by `u` (far from the cloth) and holes are cut right through the panel;
// mode 'live': props, puppets and small moving parts; holes are filled with bare cloth (they shine with the lamp)
export class Pen {
  constructor(g, u = 0, mode = 'live', em = null) { this.g = g; this.u = u; this.mode = mode; this.em = em; this.lw = 3; }
  col(c) { return this.u ? mix(c, '#fff6e6', this.u) : c; }
  cut(path, c, o = {}) {
    const g = this.g, lw = o.lw ?? this.lw; g.fillStyle = o.flat ? this.col(c) : hide(this.col(c)); if (o.a !== undefined) { g.save(); g.globalAlpha *= o.a; }
    g.fill(path, o.rule || 'nonzero'); if (o.a !== undefined) g.restore();
    if (lw > 0) { g.strokeStyle = mix(EDGE, '#fff6e6', this.u * 0.86); g.lineWidth = lw; g.lineJoin = 'round'; g.stroke(path); }
    if (o.holes) this.punch(o.holes); return this;
  }
  // several shapes as one piece: the edge runs only around the outside
  join(paths, c, o = {}) { const g = this.g, lw = o.lw ?? this.lw; g.strokeStyle = mix(EDGE, '#fff6e6', this.u * 0.86); g.lineWidth = lw * 2; g.lineJoin = 'round'; if (lw > 0) for (const p of paths) g.stroke(p); g.fillStyle = hide(this.col(c)); for (const p of paths) g.fill(p); if (o.holes) this.punch(o.holes); return this; }
  punch(path) { const g = this.g; if (this.mode === 'set') { g.save(); g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; g.fill(path); g.restore(); } else { g.fillStyle = HOLE; g.fill(path); } return this; }
  line(path, c, w = 4, a = 1) { const g = this.g; g.save(); g.globalAlpha *= a; g.strokeStyle = this.col(c); g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(path); g.restore(); return this; }
  // light that shines after dark: windows, lamp glass (painted on the layer's own light plate)
  lit(path, c = '#ffb85a', a = 1) { if (this.em) { this.em.fillStyle = c; this.em.globalAlpha = a; this.em.fill(path); this.em.globalAlpha = 1; } return this; }
}
export const LN = (...pts) => P((p) => pts.forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y))));
export const QN = (x0, y0, cx, cy, x1, y1) => P((p) => { p.moveTo(x0, y0); p.quadraticCurveTo(cx, cy, x1, y1); });
