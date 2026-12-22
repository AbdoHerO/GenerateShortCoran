// «حبر وألوان مائية»: the ink-and-watercolour toolkit (deterministic: everything is a function of t and a seed).
// Brush-pen strokes that draw themselves and boil 12x a second, watercolour washes that bloom from a point with
// a darker wet front and dry with pigment rims and granulation, handmade paper with deckled edges, page turns.
export const W = 1080, H = 1920;
export const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const lerp = (a, b, u) => a + (b - a) * u;
export const inv = (a, b, x) => clamp((x - a) / (b - a));
export const ss = (a, b, x) => { const u = inv(a, b, x); return u * u * (3 - 2 * u); };
export const E = {
  lin: (u) => u,
  in2: (u) => u * u,
  in3: (u) => u * u * u,
  out2: (u) => 1 - (1 - u) * (1 - u),
  out3: (u) => 1 - Math.pow(1 - u, 3),
  out4: (u) => 1 - Math.pow(1 - u, 4),
  outExpo: (u) => (u >= 1 ? 1 : 1 - Math.pow(2, -10 * u)),
  inOut2: (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2),
  inOut3: (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2),
  outBack: (u) => { const s = 1.5; return 1 + (s + 1) * Math.pow(u - 1, 3) + s * Math.pow(u - 1, 2); },
};
// a damped spring from 0 to 1 (zeta = damping ratio), closed form of t
export function spring(u, zeta = 0.55, w = 14) {
  if (u <= 0) return 0;
  const wd = w * Math.sqrt(1 - zeta * zeta);
  return 1 - Math.exp(-zeta * w * u) * (Math.cos(wd * u) + (zeta * w / wd) * Math.sin(wd * u));
}
// keyframes: ks = [[t, value, ease?], ...]; value: number or array; ease applies to the segment ending at that key
export function key(t, ks) {
  if (t <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) {
    if (t <= ks[i][0]) {
      const [t0, v0] = ks[i - 1], [t1, v1, e] = ks[i];
      const u = (e || E.inOut2)((t - t0) / (t1 - t0 || 1));
      if (Array.isArray(v0)) return v0.map((a, j) => a + (v1[j] - a) * u);
      return v0 + (v1 - v0) * u;
    }
  }
  return ks[ks.length - 1][1];
}

// ---------- seeded hash and noise ----------
export function hash2(x, y, s = 0) {
  let h = (Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(s | 0, 1442695041)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
export const hash1 = (n, s = 0) => hash2(n | 0, 977, s);
export function vnoise(x, y, s = 0) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi, s), b = hash2(xi + 1, yi, s), c = hash2(xi, yi + 1, s), d = hash2(xi + 1, yi + 1, s);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
export function fbm(x, y, s = 0, oct = 4) {
  let a = 0, amp = 0.5, f = 1, n = 0;
  for (let i = 0; i < oct; i++) { a += amp * vnoise(x * f, y * f, s + i * 17); n += amp; amp *= 0.5; f *= 2.03; }
  return a / n;
}
export const n1 = (x, s = 0) => vnoise(x, 0.37, s);
export function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// ---------- colour ----------
const HEX = {};
export function rgb(c) {
  if (HEX[c]) return HEX[c];
  const n = parseInt(c.slice(1), 16);
  return (HEX[c] = [(n >> 16) & 255, (n >> 8) & 255, n & 255]);
}
export function rgba(c, a) { const [r, g, b] = rgb(c); return `rgba(${r},${g},${b},${clamp(a)})`; }
export function mixc(c1, c2, u) {
  const a = rgb(c1), b = rgb(c2);
  const h = (v) => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0');
  return '#' + h(lerp(a[0], b[0], u)) + h(lerp(a[1], b[1], u)) + h(lerp(a[2], b[2], u));
}
export function mkCanvas(w, h) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; }

// ---------- geometry ----------
export function spline(ctrl, step = 5) {
  if (ctrl.length < 2) return ctrl.map((p) => [p[0], p[1]]);
  const out = [];
  for (let i = 0; i < ctrl.length - 1; i++) {
    const p0 = ctrl[i - 1] || ctrl[i], p1 = ctrl[i], p2 = ctrl[i + 1], p3 = ctrl[i + 2] || ctrl[i + 1];
    const n = Math.max(2, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / step));
    for (let k = 0; k < n; k++) {
      const u = k / n, u2 = u * u, u3 = u2 * u;
      out.push([0, 1].map((j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * u + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * u2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * u3)));
    }
  }
  const l = ctrl[ctrl.length - 1];
  out.push([l[0], l[1]]);
  return out;
}
export function lineDense(pts, step = 5) {
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step));
    for (let k = 0; k < n; k++) out.push([lerp(a[0], b[0], k / n), lerp(a[1], b[1], k / n)]);
  }
  out.push([pts[pts.length - 1][0], pts[pts.length - 1][1]]);
  return out;
}
export function densify(poly, step = 10) {
  const out = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step));
    for (let k = 0; k < n; k++) out.push([lerp(a[0], b[0], k / n), lerp(a[1], b[1], k / n)]);
  }
  return out;
}
export const rot = (x, y, a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
export function ellipsePts(cx, cy, rx, ry, n = 48, a0 = 0, a1 = Math.PI * 2, tilt = 0) {
  const out = [];
  for (let i = 0; i <= n; i++) {
    const a = a0 + ((a1 - a0) * i) / n;
    const [x, y] = rot(Math.cos(a) * rx, Math.sin(a) * ry, tilt);
    out.push([cx + x, cy + y]);
  }
  return out;
}
export function ik2(sx, sy, tx, ty, l1, l2, bend = 1) {
  let dx = tx - sx, dy = ty - sy, d = Math.hypot(dx, dy) || 1e-3;
  const maxd = l1 + l2 - 0.5;
  if (d > maxd) { dx *= maxd / d; dy *= maxd / d; d = maxd; }
  const a = Math.atan2(dy, dx);
  const A = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1));
  const ea = a + bend * A;
  return { ex: sx + l1 * Math.cos(ea), ey: sy + l1 * Math.sin(ea), wx: sx + dx, wy: sy + dy };
}

// ---------- brush-pen ink strokes ----------
export const INK = '#3a2314';
// ctrl: control points; o: { w, col, a, t0, dur, ta, tb, minw, press, boil, step, seed }
export function stroke(ctrl, o = {}) {
  const pts = o.raw ? ctrl : o.sharp ? lineDense(ctrl, o.step || 5) : spline(ctrl, o.step || 5);
  const n = pts.length, L = new Float32Array(n), nx = new Float32Array(n), ny = new Float32Array(n), wp = new Float32Array(n);
  for (let i = 1; i < n; i++) L[i] = L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const len = L[n - 1] || 1;
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
    const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1;
    nx[i] = -dy / d; ny[i] = dx / d;
  }
  const seed = o.seed ?? Math.floor(hash2(Math.round(ctrl[0][0] * 3), Math.round(ctrl[0][1] * 7), n) * 1e6);
  const ta = o.ta ?? 0.16, tb = o.tb ?? 0.32, minw = o.minw ?? 0.22, press = o.press ?? 0.45, w = o.w ?? 5;
  for (let i = 0; i < n; i++) {
    const u = L[i] / len;
    const tap = (minw + (1 - minw) * ss(0, ta, u)) * (minw + (1 - minw) * (1 - ss(1 - tb, 1, u)));
    const pr = 1 - press / 2 + press * vnoise(L[i] / 80, 3.3, seed);
    wp[i] = w * tap * pr;
  }
  return { pts, L, len, nx, ny, wp, seed, col: o.col || INK, a: o.a ?? 0.9, t0: o.t0 || 0, dur: o.dur ?? 0.1 + len / 1500, boil: o.boil ?? 1.15, ease: o.ease || E.inOut2 };
}
// adds the stroke's outline (revealed up to r) to the current path; bf = boil frame (floor(t*12))
export function pathStroke(ctx, s, r, bf) {
  if (r <= 0) return;
  const endL = s.len * Math.min(1, r), n = s.pts.length;
  const lx = [], ly = [], rx = [], ry = [];
  const sd = (s.seed + bf * 7919) | 0, amp = s.boil;
  const jx = amp ? (hash1(bf, s.seed) - 0.5) * amp : 0, jy = amp ? (hash1(bf, s.seed + 1) - 0.5) * amp : 0;
  let tipx = 0, tipy = 0, tipw = 0;
  for (let i = 0; i < n; i++) {
    let x = s.pts[i][0], y = s.pts[i][1], w = s.wp[i], li = s.L[i], last = false;
    if (li >= endL && i > 0) {
      const f = (endL - s.L[i - 1]) / (li - s.L[i - 1] || 1);
      x = lerp(s.pts[i - 1][0], x, f); y = lerp(s.pts[i - 1][1], y, f); w = lerp(s.wp[i - 1], w, f); li = endL; last = true;
    }
    const off = amp ? (vnoise(li / 48, 1.7, sd) - 0.5) * 2 * amp : 0;
    x += s.nx[i] * off + jx; y += s.ny[i] * off + jy;
    const hw = Math.max(0.35, w / 2);
    lx.push(x + s.nx[i] * hw); ly.push(y + s.ny[i] * hw); rx.push(x - s.nx[i] * hw); ry.push(y - s.ny[i] * hw);
    tipx = x; tipy = y; tipw = hw;
    if (last) break;
  }
  if (lx.length < 2) return;
  ctx.moveTo(lx[0], ly[0]);
  for (let k = 1; k < lx.length; k++) ctx.lineTo(lx[k], ly[k]);
  for (let k = rx.length - 1; k >= 0; k--) ctx.lineTo(rx[k], ry[k]);
  ctx.closePath();
  if (r < 1 && tipw > 1.2) { ctx.moveTo(tipx + tipw, tipy); ctx.arc(tipx, tipy, tipw, 0, Math.PI * 2); }
}
// draws a list of strokes; clock = seconds since the drawing started (Infinity: all drawn)
export function drawStrokes(ctx, list, clock, bf, alphaMul = 1) {
  const groups = new Map();
  for (const s of list) {
    const r = s.ease(clamp((clock - s.t0) / s.dur));
    if (r <= 0) continue;
    const k = s.col + '|' + s.a;
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push([s, r]);
  }
  for (const [k, arr] of groups) {
    const [col, a] = k.split('|');
    ctx.fillStyle = rgba(col, Number(a) * alphaMul);
    ctx.beginPath();
    for (const [s, r] of arr) pathStroke(ctx, s, r, bf);
    ctx.fill('nonzero');
  }
}
// immediate stroke from control points (for rigs drawn every frame)
export function ink(ctx, ctrl, o, r = 1, bf = 0) {
  const s = stroke(ctrl, o);
  ctx.fillStyle = rgba(s.col, s.a);
  ctx.beginPath(); pathStroke(ctx, s, r, bf); ctx.fill();
}

// ---------- watercolour washes ----------
// o: { poly | blobs:[[cx,cy,rx,ry]], holes:[poly], col, a, S, origin, seed, edge, soft, rim, gran, mott, t0, dur }
export function wash(o) {
  const S = o.S ?? 0.5, seed = o.seed ?? 11, edge = o.edge ?? 16;
  const rings = [];
  if (o.poly) rings.push(densify(o.poly, 9));
  if (o.blobs) for (const b of o.blobs) rings.push(ellipsePts(b[0], b[1], b[2], b[3] ?? b[2], 96).slice(0, -1));
  const holes = (o.holes || []).map((p) => densify(p, 9));
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const r of rings) for (const [x, y] of r) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  const pad = edge * 1.6 + 16, bx = x0 - pad, by = y0 - pad;
  const cw = Math.ceil((x1 - x0 + 2 * pad) * S), ch = Math.ceil((y1 - y0 + 2 * pad) * S);
  const mc = mkCanvas(cw, ch), m = mc.getContext('2d', { willReadFrequently: true });
  m.setTransform(S, 0, 0, S, -bx * S, -by * S);
  m.filter = `blur(${(o.soft ?? 2.2) * S}px)`;
  m.fillStyle = '#fff';
  m.beginPath();
  const noisy = (ring, e) => {
    const n = ring.length;
    for (let i = 0; i < n; i++) {
      const a = ring[(i - 1 + n) % n], b = ring[(i + 1) % n], p = ring[i];
      let dx = b[0] - a[0], dy = b[1] - a[1]; const d = Math.hypot(dx, dy) || 1;
      const off = ((fbm(p[0] / 70, p[1] / 70, seed, 3) - 0.5) * 2.2 + (vnoise(p[0] / 13, p[1] / 13, seed + 3) - 0.5) * 0.6) * e;
      const x = p[0] - (dy / d) * off, y = p[1] + (dx / d) * off;
      i ? m.lineTo(x, y) : m.moveTo(x, y);
    }
    m.closePath();
  };
  for (const r of rings) noisy(r, edge);
  for (const h of holes) noisy(h, edge * 0.5);
  m.fill('evenodd');
  const A = m.getImageData(0, 0, cw, ch).data;
  const bc = mkCanvas(cw, ch), b = bc.getContext('2d', { willReadFrequently: true });
  b.filter = `blur(${Math.max(1.5, (o.rimR ?? 12) * S)}px)`;
  b.drawImage(mc, 0, 0);
  const B = b.getImageData(0, 0, cw, ch).data;
  const img = new ImageData(cw, ch), D = img.data, thr = new Float32Array(cw * ch);
  const [cr, cg, cb] = rgb(o.col);
  const a = o.a ?? 0.4, rimK = o.rim ?? 0.7, gran = o.gran ?? 0.55, mott = o.mott ?? 0.45;
  const ox = o.origin ? o.origin[0] : (x0 + x1) / 2, oy = o.origin ? o.origin[1] : (y0 + y1) / 2;
  const bn = o.bloomNoise ?? clamp(0.28 * Math.max(x1 - x0, y1 - y0), 40, 260);
  const gr = o.grad, gdx = gr ? gr[1][0] - gr[0][0] : 0, gdy = gr ? gr[1][1] - gr[0][1] : 0, gl2 = gdx * gdx + gdy * gdy || 1;
  let tmin = 1e9, tmax = -1e9;
  for (let y = 0; y < ch; y++) {
    for (let x = 0; x < cw; x++) {
      const i = y * cw + x, ma = A[i * 4 + 3] / 255;
      if (ma < 0.01) { thr[i] = -1; continue; }
      const wx = bx + (x + 0.5) / S, wy = by + (y + 0.5) / S;
      const rim = clamp((ma - B[i * 4 + 3] / 255) * 2.6);
      const mo = fbm(wx / 160, wy / 160, seed, 3);
      const g = vnoise(wx / 2.6, wy / 2.6, seed + 9), g2 = vnoise(wx / 9, wy / 9, seed + 13);
      let dens = a * (1 - mott * 0.5 + mott * mo) * (1 - gran * 0.45 + gran * 0.9 * g * g2 * 1.6);
      dens += rimK * rim * a * 0.95;
      if (gr) { const u = clamp(((wx - gr[0][0]) * gdx + (wy - gr[0][1]) * gdy) / gl2); dens *= 1 - u * u * (3 - 2 * u); }
      const al = clamp(ma * dens);
      const dk = 1 - 0.32 * rim * rimK - 0.1 * (g - 0.5) * gran;
      D[i * 4] = cr * dk; D[i * 4 + 1] = cg * dk; D[i * 4 + 2] = cb * dk; D[i * 4 + 3] = al * 255;
      const t = Math.hypot(wx - ox, wy - oy) + (fbm(wx / 120, wy / 120, seed + 21, 3) - 0.5) * bn;
      thr[i] = t; if (t < tmin) tmin = t; if (t > tmax) tmax = t;
    }
  }
  for (let i = 0; i < thr.length; i++) thr[i] = thr[i] < 0 ? 9 : (thr[i] - tmin) / (tmax - tmin || 1);
  const fc = mkCanvas(cw, ch); fc.getContext('2d').putImageData(img, 0, 0);
  return { bx, by, bw: cw / S, bh: ch / S, cw, ch, canvas: fc, base: D, thr, t0: o.t0 || 0, dur: o.dur ?? 1, ease: o.ease || E.out2, tmp: null, alpha: 1 };
}
// draws the wash bloomed to p (0..1): a noisy front from the origin with a darker wet edge; dry when p >= 1
export function drawWash(ctx, w, p, alpha = 1) {
  if (p <= 0 || alpha <= 0) return;
  ctx.globalAlpha = alpha;
  if (p >= 1) { ctx.drawImage(w.canvas, w.bx, w.by, w.bw, w.bh); ctx.globalAlpha = 1; return; }
  if (!w.tmp) { w.tmp = mkCanvas(w.cw, w.ch); w.tctx = w.tmp.getContext('2d'); w.img = new ImageData(w.cw, w.ch); }
  const D = w.img.data, B = w.base, T = w.thr, P = p * 1.12, edge = 0.045, front = 0.075, wet = 1 + 0.3 * (1 - p);
  for (let i = 0, n = T.length; i < n; i++) {
    const j = i * 4, a0 = B[j + 3];
    if (!a0) { D[j + 3] = 0; continue; }
    const d = P - T[i];
    if (d <= 0) { D[j + 3] = 0; continue; }
    const f = d < edge ? d / edge : 1, fr = d < front ? 1 - d / front : 0, k = 1 - 0.3 * fr;
    D[j] = B[j] * k; D[j + 1] = B[j + 1] * k; D[j + 2] = B[j + 2] * k;
    const av = a0 * f * (wet + 1.1 * fr);
    D[j + 3] = av > 255 ? 255 : av;
  }
  w.tctx.putImageData(w.img, 0, 0);
  ctx.drawImage(w.tmp, w.bx, w.by, w.bw, w.bh);
  ctx.globalAlpha = 1;
}
export function drawWashes(ctx, list, clock, alphaFn) {
  for (const w of list) {
    const p = w.ease(clamp((clock - w.t0) / w.dur));
    drawWash(ctx, w, p, alphaFn ? alphaFn(w) : w.alpha);
  }
}
// a loose wet fill for moving shapes: two slightly different noisy passes plus a darker rim
export function wetFill(ctx, pts, col, a, seed = 1, o = {}) {
  if (a <= 0 || pts.length < 3) return;
  const e = o.edge ?? 4;
  for (let pass = 0; pass < 2; pass++) {
    ctx.beginPath();
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      const dx = (vnoise(i * 0.35, pass * 5.1, seed) - 0.5) * 2 * e, dy = (vnoise(i * 0.35, pass * 5.1 + 2.3, seed) - 0.5) * 2 * e;
      i ? ctx.lineTo(p[0] + dx, p[1] + dy) : ctx.moveTo(p[0] + dx, p[1] + dy);
    }
    ctx.closePath();
    ctx.fillStyle = rgba(col, a * 0.58);
    ctx.fill();
    if (pass === 0 && (o.rim ?? 0.5) > 0) {
      ctx.strokeStyle = rgba(mixc(col, '#1a0f08', 0.25), a * (o.rim ?? 0.5));
      ctx.lineWidth = o.rimW ?? 2.5; ctx.lineJoin = 'round';
      ctx.stroke();
    }
  }
}
// soft radial glow (for light): use with 'screen' to lift the paper or 'multiply' to tint
export function glow(ctx, x, y, r, col, a, ry) {
  if (a <= 0 || r <= 0) return;
  ctx.save();
  ctx.translate(x, y); if (ry) ctx.scale(1, ry / r);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
  g.addColorStop(0, rgba(col, a)); g.addColorStop(0.45, rgba(col, a * 0.55)); g.addColorStop(1, rgba(col, 0));
  ctx.fillStyle = g; ctx.fillRect(-r, -r, 2 * r, 2 * r);
  ctx.restore();
}
// noisy closed blob (array of points) for masks and rings
export function blobPts(cx, cy, r, seed, amp = 0.1, n = 160, phase = 0) {
  const out = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const k = 1 + amp * ((fbm(Math.cos(a) * 1.6 + 5, Math.sin(a) * 1.6 + 5 + phase, seed, 3) - 0.5) * 2.4 + (vnoise(i * 0.12, phase * 3, seed + 7) - 0.5) * 0.25);
    out.push([cx + Math.cos(a) * r * k, cy + Math.sin(a) * r * k]);
  }
  return out;
}
export function polyPath(ctx, pts) { ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath(); }

// ---------- paper ----------
export const PAPER = '#f2e7d2', DESK = '#2a1e16';
export function makePaper(seed = 5) {
  const R = rng(seed);
  // deckle outline, inset from the frame
  const deck = [];
  const per = 2 * (W + H), N = 900;
  for (let i = 0; i < N; i++) {
    const d = (i / N) * per;
    let x, y, nx, ny;
    if (d < W) { x = d; y = 0; nx = 0; ny = 1; }
    else if (d < W + H) { x = W; y = d - W; nx = -1; ny = 0; }
    else if (d < 2 * W + H) { x = W - (d - W - H); y = H; nx = 0; ny = -1; }
    else { x = 0; y = H - (d - 2 * W - H); nx = 1; ny = 0; }
    const ins = 9 + 7 * fbm(d / 40, 1, seed, 3) + 3 * vnoise(d / 6, 2, seed + 1);
    deck.push([x + nx * ins, y + ny * ins]);
  }
  const paper = mkCanvas(W, H), p = paper.getContext('2d', { willReadFrequently: true });
  p.fillStyle = PAPER; p.beginPath(); polyPath(p, deck); p.fill();
  // mottled sizing (low-frequency density of the sheet)
  const lo = mkCanvas(W / 8, H / 8), l = lo.getContext('2d'), li = l.createImageData(lo.width, lo.height);
  for (let y = 0; y < lo.height; y++) for (let x = 0; x < lo.width; x++) {
    const v = fbm(x / 14, y / 14, seed + 3, 4), i = (y * lo.width + x) * 4;
    const k = (v - 0.5) * 2;
    li.data[i] = k > 0 ? 255 : 120; li.data[i + 1] = k > 0 ? 250 : 96; li.data[i + 2] = k > 0 ? 238 : 66; li.data[i + 3] = Math.abs(k) * 34;
  }
  l.putImageData(li, 0, 0);
  p.save(); p.globalCompositeOperation = 'source-atop'; p.imageSmoothingEnabled = true; p.drawImage(lo, 0, 0, W, H); p.restore();
  // fibres
  p.save(); p.globalCompositeOperation = 'source-atop'; p.lineCap = 'round';
  for (let i = 0; i < 3800; i++) {
    const x = R() * W, y = R() * H, len = 6 + R() * 34, a = R() * Math.PI * 2, bend = (R() - 0.5) * 0.8;
    const dark = R() < 0.55;
    p.strokeStyle = dark ? `rgba(150,118,80,${0.05 + R() * 0.09})` : `rgba(255,252,242,${0.18 + R() * 0.3})`;
    p.lineWidth = 0.5 + R() * 1.1;
    p.beginPath(); p.moveTo(x, y);
    p.quadraticCurveTo(x + Math.cos(a + bend) * len * 0.5, y + Math.sin(a + bend) * len * 0.5, x + Math.cos(a) * len, y + Math.sin(a) * len);
    p.stroke();
  }
  for (let i = 0; i < 900; i++) { p.fillStyle = `rgba(120,90,60,${0.05 + R() * 0.12})`; p.beginPath(); p.arc(R() * W, R() * H, 0.4 + R() * 1.1, 0, 7); p.fill(); }
  p.restore();
  // deckled light edge: thinner, lighter, fibrous rim
  p.save(); p.globalCompositeOperation = 'source-atop';
  p.strokeStyle = 'rgba(255,251,240,0.55)'; p.lineWidth = 14; p.filter = 'blur(3px)';
  p.beginPath(); polyPath(p, deck); p.stroke();
  p.filter = 'none'; p.strokeStyle = 'rgba(160,128,90,0.35)'; p.lineWidth = 1.2; p.beginPath(); polyPath(p, deck); p.stroke();
  p.restore();
  // tooth: a fine relief that shows through the paint (multiplied over everything at the end)
  const tooth = mkCanvas(W, H), t = tooth.getContext('2d'), ti = t.createImageData(W, H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const v = vnoise(x / 1.7, y / 1.7, seed + 7) * 0.6 + vnoise(x / 5, y / 5, seed + 8) * 0.4, i = (y * W + x) * 4;
    const g = 255 - Math.max(0, v - 0.45) * 46;
    ti.data[i] = g; ti.data[i + 1] = g - 2; ti.data[i + 2] = g - 6; ti.data[i + 3] = 255;
  }
  t.putImageData(ti, 0, 0);
  // film grain tiles
  const grains = [0, 1, 2].map((k) => {
    const g = mkCanvas(256, 256), gc = g.getContext('2d'), gi = gc.createImageData(256, 256);
    for (let i = 0; i < 256 * 256; i++) { const v = 128 + (hash2(i, k, 99) + hash2(i, k, 98) - 1) * 70; gi.data[i * 4] = gi.data[i * 4 + 1] = gi.data[i * 4 + 2] = v; gi.data[i * 4 + 3] = 255; }
    gc.putImageData(gi, 0, 0); return g;
  });
  const plate = mkCanvas(W, H), pl = plate.getContext('2d');
  pl.drawImage(paper, 0, 0);
  pl.globalCompositeOperation = 'destination-out';
  pl.filter = 'blur(9px)';
  pl.beginPath();
  const PX0 = 30, PX1 = 1050, PY0 = 170, PY1 = 1410, per2 = 2 * (PX1 - PX0 + PY1 - PY0), N2 = 700;
  for (let i = 0; i < N2; i++) {
    const d = (i / N2) * per2, w2 = PX1 - PX0, h2 = PY1 - PY0;
    let x, y, nx, ny;
    if (d < w2) { x = PX0 + d; y = PY0; nx = 0; ny = 1; }
    else if (d < w2 + h2) { x = PX1; y = PY0 + d - w2; nx = -1; ny = 0; }
    else if (d < 2 * w2 + h2) { x = PX1 - (d - w2 - h2); y = PY1; nx = 0; ny = -1; }
    else { x = PX0; y = PY1 - (d - 2 * w2 - h2); nx = 1; ny = 0; }
    const off = (fbm(d / 90, 4, seed + 31, 3) - 0.5) * 34 + (vnoise(d / 14, 5, seed + 32) - 0.5) * 8;
    i ? pl.lineTo(x + nx * off, y + ny * off) : pl.moveTo(x + nx * off, y + ny * off);
  }
  pl.closePath(); pl.fillStyle = '#000'; pl.fill();
  return { paper, tooth, deck, grains, plate };
}

// ---------- page turn (Arabic book: the left edge lifts and the page folds over to the right) ----------
function clipHalf(poly, M, n, keepPositive) {
  const out = [], side = (p) => ((p[0] - M[0]) * n[0] + (p[1] - M[1]) * n[1]) * (keepPositive ? 1 : -1);
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length], sa = side(a), sb = side(b);
    if (sa >= 0) out.push(a);
    if ((sa >= 0) !== (sb >= 0)) { const f = sa / (sa - sb); out.push([lerp(a[0], b[0], f), lerp(a[1], b[1], f)]); }
  }
  return out;
}
export function pageTurn(ctx, outPage, inPage, u, backCol = '#efe3cc') {
  // corner C0 bottom-left is dragged to P; the fold is the perpendicular bisector of C0-P
  const C0 = [0, H];
  const P = [lerp(0, 2 * W + 420, u), H - 520 * Math.sin(Math.PI * u) - 300 * u];
  const M = [(C0[0] + P[0]) / 2, (C0[1] + P[1]) / 2];
  let n = [P[0] - C0[0], P[1] - C0[1]]; const nl = Math.hypot(n[0], n[1]) || 1; n = [n[0] / nl, n[1] / nl];
  const rect = [[0, 0], [W, 0], [W, H], [0, H]];
  ctx.drawImage(inPage, 0, 0);
  if (u <= 0) { ctx.drawImage(outPage, 0, 0); return; }
  const keep = clipHalf(rect, M, n, true), gone = clipHalf(rect, M, n, false);
  const big = 3000, tdir = [-n[1], n[0]];
  // shadow cast on the new page along the fold
  ctx.save();
  const g = ctx.createLinearGradient(M[0], M[1], M[0] - n[0] * 140, M[1] - n[1] * 140);
  g.addColorStop(0, 'rgba(40,25,12,0.38)'); g.addColorStop(1, 'rgba(40,25,12,0)');
  ctx.fillStyle = g; ctx.beginPath();
  ctx.moveTo(M[0] + tdir[0] * big, M[1] + tdir[1] * big); ctx.lineTo(M[0] - tdir[0] * big, M[1] - tdir[1] * big);
  ctx.lineTo(M[0] - tdir[0] * big - n[0] * 200, M[1] - tdir[1] * big - n[1] * 200); ctx.lineTo(M[0] + tdir[0] * big - n[0] * 200, M[1] + tdir[1] * big - n[1] * 200);
  ctx.fill(); ctx.restore();
  if (keep.length > 2) { ctx.save(); ctx.beginPath(); polyPath(ctx, keep); ctx.clip(); ctx.drawImage(outPage, 0, 0); ctx.restore(); }
  if (gone.length > 2) {
    const d = M[0] * n[0] + M[1] * n[1];
    const refl = (p) => { const s = (p[0] * n[0] + p[1] * n[1] - d) * 2; return [p[0] - s * n[0], p[1] - s * n[1]]; };
    const flap = gone.map(refl);
    ctx.save();
    ctx.shadowColor = 'rgba(30,18,8,0.35)'; ctx.shadowBlur = 36; ctx.shadowOffsetX = 10 * n[0]; ctx.shadowOffsetY = 10 * n[1];
    ctx.fillStyle = backCol; ctx.beginPath(); polyPath(ctx, flap); ctx.fill();
    ctx.restore();
    ctx.save(); ctx.beginPath(); polyPath(ctx, flap); ctx.clip();
    // the drawing shows faintly through the back of the sheet
    const a = 1 - 2 * n[0] * n[0], b = -2 * n[0] * n[1], c = b, dd = 1 - 2 * n[1] * n[1];
    ctx.globalAlpha = 0.1; ctx.setTransform(a, b, c, dd, 2 * d * n[0], 2 * d * n[1]); ctx.drawImage(outPage, 0, 0);
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
    const sh = ctx.createLinearGradient(M[0], M[1], M[0] + n[0] * 420, M[1] + n[1] * 420);
    sh.addColorStop(0, 'rgba(255,250,238,0.55)'); sh.addColorStop(0.18, 'rgba(255,250,238,0.0)'); sh.addColorStop(1, 'rgba(70,45,20,0.22)');
    ctx.fillStyle = sh; ctx.fillRect(-big, -big, 2 * big, 2 * big);
    ctx.restore();
    ctx.strokeStyle = 'rgba(110,80,50,0.45)'; ctx.lineWidth = 1.5; ctx.beginPath(); polyPath(ctx, flap); ctx.stroke();
  }
}
