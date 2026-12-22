// «خيال الظل» (shadow play) cine style: shared math, seeded noise, easing, keyframe tracks and cut-paper path helpers.
// Everything here is a pure function: no Date, no Math.random, no state between frames.
export const TAU = Math.PI * 2;
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, u) => a + (b - a) * u;
export const inv = (a, b, x) => clamp((x - a) / (b - a));
export const mix2 = (p, q, u) => [lerp(p[0], q[0], u), lerp(p[1], q[1], u)];

export const E = {
  lin: (u) => u,
  in2: (u) => u * u,
  out2: (u) => 1 - (1 - u) * (1 - u),
  io2: (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2),
  in3: (u) => u * u * u,
  out3: (u) => 1 - Math.pow(1 - u, 3),
  io3: (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2),
  out4: (u) => 1 - Math.pow(1 - u, 4),
  in4: (u) => u * u * u * u,
  outExpo: (u) => (u >= 1 ? 1 : 1 - Math.pow(2, -10 * u)),
  io1: (u) => 0.5 - 0.5 * Math.cos(Math.PI * u),
  outBack: (u) => { const s = 1.5; return 1 + (s + 1) * Math.pow(u - 1, 3) + s * Math.pow(u - 1, 2); },
  outBackSoft: (u) => { const s = 0.9; return 1 + (s + 1) * Math.pow(u - 1, 3) + s * Math.pow(u - 1, 2); },
};

// closed-form damped spring from 0 to 1 (zeta = damping ratio, w = natural frequency in rad/s)
export function spring(t, zeta = 0.75, w = 14) {
  if (t <= 0) return 0;
  if (zeta >= 1) return 1 - (1 + w * t) * Math.exp(-w * t);
  const wd = w * Math.sqrt(1 - zeta * zeta);
  return 1 - Math.exp(-zeta * w * t) * (Math.cos(wd * t) + ((zeta * w) / wd) * Math.sin(wd * t));
}

// integer hash -> [0, 1)
export function hash(a, b = 0) {
  let h = (Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
// smooth value noise in [-1, 1]
export function noise1(x, seed = 0) {
  const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f);
  return lerp(hash(i, seed), hash(i + 1, seed), u) * 2 - 1;
}
// seeded generator for build-time randomness only (assets built once at init)
export function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
}

// keyframe track: [[t, v], [t, v, ease], ...]; v is a number or an array of numbers; ease belongs to the arriving key
export function track(keys) {
  return (t) => {
    if (t <= keys[0][0]) return keys[0][1];
    for (let i = 1; i < keys.length; i++) {
      if (t < keys[i][0]) {
        const [t0, v0] = keys[i - 1], [t1, v1, e = E.io2] = keys[i];
        const u = e((t - t0) / (t1 - t0));
        return Array.isArray(v0) ? v0.map((a, k) => lerp(a, v1[k], u)) : lerp(v0, v1, u);
      }
    }
    return keys[keys.length - 1][1];
  };
}

// ---------------------------------------------------------------- cut-paper paths
// Catmull-Rom curve through points (closed by default); a point [x, y, 1] is a sharp corner
export function crPath(p, pts, closed = true, k = 1 / 6) {
  const n = pts.length;
  const P = (i) => (closed ? pts[((i % n) + n) % n] : pts[clamp(i, 0, n - 1)]);
  p.moveTo(pts[0][0], pts[0][1]);
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    const c1 = p1[2] ? [p1[0], p1[1]] : [p1[0] + (p2[0] - p0[0]) * k, p1[1] + (p2[1] - p0[1]) * k];
    const c2 = p2[2] ? [p2[0], p2[1]] : [p2[0] - (p3[0] - p1[0]) * k, p2[1] - (p3[1] - p1[1]) * k];
    p.bezierCurveTo(c1[0], c1[1], c2[0], c2[1], p2[0], p2[1]);
  }
  if (closed) p.closePath();
  return p;
}
export function poly(p, pts) { pts.forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y))); p.closePath(); return p; }
// tapered limb along +y from (0,0) to (0,L), round ends
export function limb(p, L, w0, w1) {
  p.moveTo(w0 / 2, 0); p.lineTo(w1 / 2, L); p.arc(0, L, w1 / 2, 0, Math.PI); p.lineTo(-w0 / 2, 0); p.arc(0, 0, w0 / 2, Math.PI, TAU);
  p.closePath();
  return p;
}
// holes (sub-paths filled with 'evenodd' so they stay open and let the lamp through)
export function dot(p, x, y, r) { p.moveTo(x + r, y); p.arc(x, y, r, 0, TAU); p.closePath(); }
export function almond(p, x, y, len, wid, ang) {
  const c = Math.cos(ang), s = Math.sin(ang);
  const ax = x + (c * len) / 2, ay = y + (s * len) / 2, bx = x - (c * len) / 2, by = y - (s * len) / 2;
  const nx = -s * wid, ny = c * wid;
  p.moveTo(ax, ay); p.quadraticCurveTo(x + nx, y + ny, bx, by); p.quadraticCurveTo(x - nx, y - ny, ax, ay); p.closePath();
}
export function star(p, x, y, R, r, n = 8, rot = 0) {
  for (let i = 0; i < n * 2; i++) {
    const a = rot + (i * Math.PI) / n, rr = i % 2 ? r : R;
    const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr;
    i ? p.lineTo(px, py) : p.moveTo(px, py);
  }
  p.closePath();
}
export function rosette(p, x, y, R, n = 8) {
  dot(p, x, y, R * 0.2);
  for (let i = 0; i < n; i++) { const a = (i * TAU) / n; almond(p, x + Math.cos(a) * R * 0.64, y + Math.sin(a) * R * 0.64, R * 0.62, R * 0.16, a); }
}
export function diamond(p, x, y, rx, ry) { poly(p, [[x, y - ry], [x + rx, y], [x, y + ry], [x - rx, y]]); }
// pointed arch opening (spring line ys, apex ya, base yb)
export function arch(p, x0, x1, yb, ys, ya) {
  const cx = (x0 + x1) / 2, w = x1 - x0, h = ys - ya;
  p.moveTo(x0, yb); p.lineTo(x0, ys);
  p.bezierCurveTo(x0, ys - h * 0.58, cx - w * 0.1, ya + h * 0.16, cx, ya);
  p.bezierCurveTo(cx + w * 0.1, ya + h * 0.16, x1, ys - h * 0.58, x1, ys);
  p.lineTo(x1, yb); p.closePath();
  return p;
}
export function rrect(p, x, y, w, h, r) {
  p.moveTo(x + r, y); p.arcTo(x + w, y, x + w, y + h, r); p.arcTo(x + w, y + h, x, y + h, r); p.arcTo(x, y + h, x, y, r); p.arcTo(x, y, x + w, y, r); p.closePath();
  return p;
}

// ---------------------------------------------------------------- light
export function glow(ctx, x, y, r, rgb, a) {
  if (a <= 0.002 || r <= 0) return;
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(0.45, `rgba(${rgb},${a * 0.42})`); g.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
}
export function ring(ctx, x, y, r, w, rgb, a) {
  if (a <= 0.002 || r + w <= 0) return;
  const r0 = Math.max(0, r - w), r1 = r + w;
  const g = ctx.createRadialGradient(x, y, r0, x, y, r1);
  g.addColorStop(0, `rgba(${rgb},0)`); g.addColorStop(0.5, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = g; ctx.fillRect(x - r1, y - r1, r1 * 2, r1 * 2);
}
export const hex2rgb = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
export const rgbStr = (h) => hex2rgb(h).join(',');
export function mixHex(a, b, u) {
  const p = hex2rgb(a), q = hex2rgb(b);
  return '#' + p.map((v, i) => Math.round(lerp(v, q[i], clamp(u))).toString(16).padStart(2, '0')).join('');
}
