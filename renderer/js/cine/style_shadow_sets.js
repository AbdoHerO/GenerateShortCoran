// shadow_play backend: the 17 places as layered cut paper and hide. Each set = layers (farthest first: depth d, paleness u,
// paint(pen)), an optional floor(h) and live(h) drawn every frame, light halos, and one very near blurred silhouette.
// Coordinates: world px, x 0..1080 is the stage, y is negative upwards from the floor of that depth.
// No writing anywhere; crescents only on mosques; nobody prays; people come only from the storyboard.
import { TAU, lerp, hash, rng, P, cr, pg, rr, dot, dots, row, almond, star, rosette, diamond, ell, arch, poly, mix, LN, QN } from './style_shadow_lib.js';
import { crown, palmTop, lanternBody } from './style_shadow_props.js';
import { VIEW } from './core.js';

const MAD = '#B8301C', TEA = '#17807A', SAF = '#E0982A', IND = '#36489A', CREAM = '#F1DFB6', WOOD = '#8A4E26', DARK = '#4A2412', BRASS = '#D89A34', IRON = '#4B3A34', MUD = '#A8683A', CLAY = '#7A4424', LEAF = '#4E7A34';
const WD = VIEW.wide, X0 = WD ? -3300 : -1900, XW = WD ? 7400 : 5000, WARM = '#ffb65c';      // (a wide film sees much more paper: style_shadow_wide.js dresses it)
const more = (xs, step) => (WD ? [xs[0] - 2 * step, xs[0] - step, ...xs, xs[xs.length - 1] + step, xs[xs.length - 1] + 2 * step] : xs);
const circ = (x, y, r) => P((p) => dot(p, x, y, r));
const band = (p, y, h, c, holes) => p.cut(rr(X0, y, XW, h), c, { flat: 1, holes });
const starRow = (x0, x1, y, step, R) => P((q) => { for (let x = x0; x < x1; x += step) { star(q, x, y, R, R * 0.45); dot(q, x + step / 2, y, R * 0.28); } });

// ---------------------------------------------------------------- pieces
function wall(p, col, o = {}) {
  p.g.fillStyle = p.col(col); p.g.fillRect(X0, -1900, XW, 1902);
  band(p, -1120, 26, DARK, starRow(X0, X0 + XW, -1107, 54, 8)); if (o.dado !== null) { band(p, -196, 198, o.dado || CLAY); band(p, -214, 26, DARK, starRow(X0, X0 + XW, -201, 46, 8)); p.punch(P((q) => { for (let x = X0; x < X0 + XW; x += 92) { diamond(q, x, -96, 15, 30); for (const s of [-1, 1]) dot(q, x + s * 28, -96, 4); } })); }
}
function win(p, x0, x1, yb, yt, o = {}) {
  const w = x1 - x0, ys = yt + w * 0.42, hole = o.square ? rr(x0, yt, w, yb - yt) : P((q) => arch(q, x0, x1, yb, ys, yt)), m = 17;
  p.cut(o.square ? rr(x0 - m, yt - m, w + 2 * m, yb - yt + 2 * m, 4) : P((q) => arch(q, x0 - m, x1 + m, yb + 6, ys - 4, yt - m * 1.6)), o.frame || WOOD); p.punch(hole);
  const n = o.n ?? 1; for (let i = 1; i <= n; i++) p.cut(rr(x0 + (w * i) / (n + 1) - 5, yt + (o.square ? 0 : w * 0.2), 10, yb - yt - (o.square ? 0 : w * 0.2)), o.frame || WOOD, { lw: 2 }); p.cut(rr(x0, lerp(yt, yb, 0.44), w, 10), o.frame || WOOD, { lw: 2 });
  if (o.glass) for (let i = 0; i <= n; i++) { const c = x0 + (w * (i + 0.5)) / (n + 1); p.cut(P((q) => rosette(q, c, lerp(yt, yb, 0.28), (w / (n + 1)) * 0.33)), [MAD, TEA, SAF][i % 3], { lw: 2 }); }
  p.cut(rr(x0 - 30, yb, w + 60, 18, 5), o.frame || WOOD);
}
function curtain(p, x, w, yt, yb, col, s = 1) {
  const H = yb - yt, ty = yt + H * 0.6; p.cut(cr([x, yt, 1], [x + s * w, yt, 1], [x + s * w * 0.94, yt + H * 0.22], [x + s * w * 0.62, yt + H * 0.44], [x + s * w * 0.22, ty, 1], [x - s * w * 0.12, ty, 1], [x - s * w * 0.06, yt + H * 0.3]), col, { holes: P((q) => { for (let i = 0; i < 6; i++) dot(q, x + s * w * (0.92 - i * 0.135), yt + H * (0.27 + i * 0.058), 3); }) });
  p.cut(cr([x - s * w * 0.12, ty, 1], [x + s * w * 0.22, ty, 1], [x + s * w * 0.4, yt + H * 0.8], [x + s * w * 0.36, yb, 1], [x - s * w * 0.16, yb, 1], [x - s * w * 0.18, yt + H * 0.8]), col, { holes: P((q) => { for (let i = 0; i < 4; i++) dot(q, x + s * w * (-0.08 + i * 0.12), yb - 14, 3); }) });
  for (const u of [0.3, 0.62]) p.line(QN(x + s * w * u, yt, x + s * w * u * 0.8, yt + H * 0.36, x + s * w * u * 0.18, ty - 6), '#3A120A', 3, 0.45); p.line(QN(x + s * w * 0.08, ty, x + s * w * 0.14, yt + H * 0.8, x + s * w * 0.1, yb - 24), '#3A120A', 3, 0.4); p.cut(rr(Math.min(x - s * w * 0.16, x + s * w * 0.26), ty - 7, w * 0.42, 15, 6), SAF, { lw: 2 });
}
const FOOT = WD ? 640 : 0;
function skyline(p, seed, o = {}) {
  if (WD && o.x0 === undefined) skyline(p, seed + 500, { ...o, x0: -3200, x1: -1640 });
  const R = rng(seed), [h0, h1] = o.h || [180, 520], col = o.col || MUD, holes = new Path2D(), lit = new Path2D(), foot = o.foot ?? FOOT;
  for (let x = o.x0 ?? -1500; x < (o.x1 ?? (WD ? 4000 : 2700));) {
    const w = 90 + R() * 130, h = h0 + R() * (h1 - h0), top = [[x, foot]]; if (R() > 0.45) { top.push([x, -h]); for (let q = x; q < x + w - 14; q += 26) top.push([q, -h], [q, -h - 13], [q + 13, -h - 13], [q + 13, -h]); top.push([x + w, -h]); } else top.push([x, -h], [x + w * 0.2, -h], [x + w * 0.2, -h - 30], [x + w * 0.62, -h - 30], [x + w * 0.62, -h], [x + w, -h]); top.push([x + w, foot]);
    p.cut(pg(...top), mix(col, R() > 0.5 ? CLAY : '#C08A50', 0.4 * R())); if (o.dome && R() > 0.72) p.cut(cr([x + w * 0.22, -h, 1], [x + w * 0.2, -h - w * 0.22], [x + w * 0.5, -h - w * 0.52, 1], [x + w * 0.8, -h - w * 0.22], [x + w * 0.78, -h, 1]), col);
    for (let y = -h + 40; y < -60; y += 58) for (let q = x + 18; q < x + w - 24; q += 34) { const r = R(); if (r > 0.4) { const a = P((k) => arch(k, q, q + 14, y + 26, y + 9, y)); holes.addPath(a); if (r > 0.62) lit.addPath(a); } } x += w + (R() > 0.8 ? 30 + R() * 60 : 2);
  }
  p.punch(holes); p.lit(lit);
}
function palm(p, x, h, lean, seed, s = 1, top = true, col = '#4C6B2E') {
  const tx = x + lean * h; p.cut(P((q) => { q.moveTo(x - 13 * s, 3); q.quadraticCurveTo(x + lean * h * 0.25 - 10 * s, -h * 0.5, tx - 7 * s, -h); q.lineTo(tx + 7 * s, -h); q.quadraticCurveTo(x + lean * h * 0.25 + 10 * s, -h * 0.5, x + 14 * s, 3); q.closePath(); }), DARK, { holes: P((q) => { for (let k = 1; k < 10; k++) { const u = k / 10; almond(q, lerp(x, tx, u * u * 0.55 + u * 0.3), -h * u, 11 * s, 2.4 * s, 0.3); } }) }); if (top) palmTop(p, tx, -h, s, col, 0, seed);
}
function dunes(p, y, amp, len, ph, col, holes) { p.cut(P((q) => { q.moveTo(X0, 800); q.lineTo(X0, y); for (let x = X0; x < X0 + XW; x += len) { const a = amp * (0.6 + 0.8 * hash(Math.round(x / len), ph)); q.bezierCurveTo(x + len * 0.34, y - a * 0.2, x + len * 0.5, y - a * 1.15, x + len * 0.62, y - a); q.bezierCurveTo(x + len * 0.72, y - a * 0.72, x + len * 0.86, y - a * 0.1, x + len, y); } q.lineTo(X0 + XW, 800); q.closePath(); }), col, { holes }); }
function peaks(p, seed, h, w, col, snow) { const R = rng(seed), pts = [[X0, 800]], caps = []; for (let x = X0; x < X0 + XW;) { const q = w * (0.7 + 0.6 * R()), t = h * (0.6 + 0.5 * R()); pts.push([x, -t * 0.32], [x + q * 0.22, -t * 0.62], [x + q * 0.3, -t * 0.6], [x + q * 0.47, -t], [x + q * 0.6, -t * 0.74], [x + q * 0.68, -t * 0.76], [x + q * 0.88, -t * 0.4]); caps.push([x + q * 0.47, -t, q]); x += q; } pts.push([X0 + XW, 800]); p.cut(P((q) => poly(q, pts)), col); if (snow) p.punch(P((q) => { for (const [x, y, k] of caps) for (let i = 0; i < 4; i++) almond(q, x + (i - 1.6) * k * 0.028, y + k * (0.085 + 0.055 * i), k * (0.08 + 0.03 * i), k * 0.011, Math.PI / 2 + (i - 1.5) * 0.35); })); }
function lattice(p, x, y, w, h, s, col) { p.cut(rr(x, y, w, h, 5), col, { holes: P((q) => { const nx = Math.floor((w - 12) / s), ny = Math.floor((h - 12) / s), ox = x + (w - nx * s) / 2, oy = y + (h - ny * s) / 2; for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) (i + j) % 2 ? diamond(q, ox + (i + 0.5) * s, oy + (j + 0.5) * s, s * 0.27, s * 0.36) : star(q, ox + (i + 0.5) * s, oy + (j + 0.5) * s, s * 0.4, s * 0.19); }) }); }
function cushion(p, x, y, w, h, col) { p.cut(cr([x + 4, y + 4], [x + w / 2, y - 5], [x + w - 4, y + 4], [x + w + 3, y + h / 2], [x + w - 4, y + h - 3], [x + w / 2, y + h + 4], [x + 4, y + h - 3], [x - 3, y + h / 2]), col, { holes: P((q) => { star(q, x + w / 2, y + h / 2, Math.min(w, h) * 0.2, Math.min(w, h) * 0.09); for (const s of [-1, 1]) dot(q, x + w / 2 + s * w * 0.3, y + h / 2, 3); }) }); }
function awning(p, x0, x1, y, drop, a, b) { const n = Math.max(4, Math.round((x1 - x0) / 46)), w = (x1 - x0) / n; for (let i = 0; i < n; i++) { const x = x0 + i * w, m = (x0 + x1) / 2, sk = (u) => m + (u - m) * 0.86; p.cut(P((q) => { q.moveTo(sk(x), y); q.lineTo(sk(x + w), y); q.lineTo(x + w, y + drop); q.quadraticCurveTo(x + w / 2, y + drop + 30, x, y + drop); q.closePath(); }), i % 2 ? b : a, { holes: circ(x + w / 2, y + drop - 6, 4) }); } p.cut(rr(x0 + (x1 - x0) * 0.06, y - 9, (x1 - x0) * 0.88, 12, 4), DARK); }
function pot(p, x, s, col = MUD) { p.cut(cr([x - 13 * s, 0, 1], [x + 13 * s, 0, 1], [x + 30 * s, -34 * s], [x + 12 * s, -66 * s], [x + 17 * s, -80 * s, 1], [x - 17 * s, -80 * s, 1], [x - 12 * s, -66 * s], [x - 30 * s, -34 * s]), col, { holes: dots(row(x - 18 * s, x + 18 * s, -38 * s, 9 * s), 2.6 * s) }); }
function crate(p, x, y, w, h, fill) { if (fill) for (let i = 0; i < 6; i++) p.cut(circ(x + 14 + (i * (w - 28)) / 5, y - h - 6 - 8 * (i % 2), 17), fill); p.cut(rr(x, y - h, w, h, 3), WOOD); for (let i = 1; i < 3; i++) p.line(LN([x + 3, y - h + (h * i) / 3], [x + w - 3, y - h + (h * i) / 3]), '#2A1208', 3); }
function leafyFore(p, x, y, s, seed, col = '#2E4A24') { for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * 0.33 + 0.2 * (hash(i, seed) - 0.5), L = s * (170 + 120 * hash(i, seed + 1)), cx = x + Math.cos(a) * L * 0.5, cy = y + Math.sin(a) * L * 0.5; p.cut(P((q) => almond(q, cx, cy, L, L * 0.13, a)), col); } }
function lampPost(p, x, h) { p.cut(cr([x - 24, 2, 1], [x + 24, 2, 1], [x + 12, -34], [x + 6, -60], [x + 5, -h, 1], [x - 5, -h, 1], [x - 6, -60], [x - 12, -34]), DARK); p.cut(circ(x, -h * 0.42, 11), DARK); p.cut(pg([x - 20, -h], [x + 20, -h], [x + 30, -h - 74], [x - 30, -h - 74]), mix(SAF, '#FFF0C8', 0.45)); p.lit(pg([x - 20, -h], [x + 20, -h], [x + 30, -h - 74], [x - 30, -h - 74]), '#ffd080'); for (const q of [-9, 9]) p.line(LN([x + q, -h], [x + q * 1.4, -h - 74]), '#2A1208', 3); p.cut(cr([x - 38, -h - 74, 1], [x + 38, -h - 74, 1], [x + 12, -h - 100], [x, -h - 122, 1], [x - 12, -h - 100]), DARK); }
function sofa(p, x0, x1, col, c2) {
  const w = x1 - x0, n = Math.round(w / 230), cw = (w - 90) / n; p.cut(cr([x0 + 14, -30, 1], [x1 - 14, -30, 1], [x1 - 10, -226], [x1 - 60, -262], [(x0 + x1) / 2, -270], [x0 + 60, -262], [x0 + 10, -226]), col, { holes: P((q) => { for (let i = 0; i < n * 3; i++) star(q, x0 + 80 + (i * (w - 160)) / (n * 3 - 1), -226, 8, 3.6); }) });
  for (let i = 0; i < n; i++) p.cut(cr([x0 + 48 + i * cw, -112], [x0 + 52 + i * cw, -202], [x0 + 42 + (i + 0.5) * cw, -210], [x0 + 38 + (i + 1) * cw, -202], [x0 + 42 + (i + 1) * cw, -112]), mix(col, '#F0B070', 0.16), { lw: 2.6 });
  for (let i = 0; i < n; i++) p.cut(rr(x0 + 44 + i * cw, -124, cw - 2, 40, 16), mix(col, '#FFD090', 0.24)); p.cut(rr(x0 + 30, -88, w - 60, 58, 5), col, { holes: P((q) => { for (let x = x0 + 60; x < x1 - 40; x += 34) diamond(q, x, -58, 6, 12); }) });
  for (const x of [x0, x1 - 50]) p.cut(rr(x, -168, 50, 142, 22), col, { holes: P((q) => rosette(q, x + 25, -138, 17)) }); for (const x of [x0 + 12, x1 - 34]) p.cut(rr(x, -28, 20, 28, 3), DARK); cushion(p, x0 + 62, -186, 84, 70, c2); cushion(p, x1 - 150, -186, 84, 70, SAF);
}
function mosque(p, col = CLAY) {
  p.cut(rr(250, -430, 620, 432), col); { const t = [[236, -430]]; for (let x = 236; x < 884; x += 36) t.push([x, -430], [x, -452], [x + 9, -452], [x + 9, -468], [x + 24, -468], [x + 24, -452], [x + 33, -452], [x + 33, -430]); t.push([884, -430], [884, -414], [236, -414]); p.cut(pg(...t), col); }
  p.cut(rr(400, -540, 320, 74, 5), col); p.cut(cr([376, -540, 1], [364, -610], [396, -700], [486, -786], [546, -832], [560, -870, 1], [574, -832], [634, -786], [724, -700], [756, -610], [744, -540, 1]), mix(col, TEA, 0.62), { holes: P((q) => { for (let r = 0; r < 3; r++) for (let i = -4 + r; i <= 4 - r; i++) diamond(q, 560 + i * 42, -590 - r * 62, 6, 13); }) });
  const cres = (x, y, r) => p.cut(P((q) => { q.arc(x, y, r, -0.9, Math.PI + 0.9); q.arc(x, y - r * 0.42, r * 0.74, Math.PI + 0.55, -0.55, true); q.closePath(); }), BRASS); p.cut(rr(556, -902, 8, 36), BRASS); cres(560, -920, 19);
  const holes = P((q) => { for (let x = 420; x < 700; x += 36) arch(q, x, x + 18, -482, -512, -526); for (const x of [292, 366, 698, 772]) arch(q, x, x + 48, -190, -300, -340); for (let x = 268; x < 860; x += 28) star(q, x, -392, 8, 3.6); }); p.punch(holes); p.lit(holes, WARM, 0.95);
  p.cut(P((q) => arch(q, 462, 658, 2, -236, -352)), mix(col, SAF, 0.35), { holes: P((q) => { for (let y = -20; y > -220; y -= 30) { dot(q, 474, y, 4); dot(q, 646, y, 4); } }) }); const dr = P((q) => arch(q, 488, 632, 2, -220, -312)); p.punch(dr); p.lit(dr, '#ffcf86', 0.9);
  p.cut(cr([920, 2, 1], [1010, 2, 1], [1002, -760, 1], [928, -760, 1]), col); p.cut(pg([906, -760], [1024, -760], [1038, -806], [892, -806]), col, { holes: dots(row(910, 1020, -783, 18), 4) }); p.cut(rr(938, -960, 54, 156), col); p.cut(pg([922, -960], [1008, -960], [1018, -990], [912, -990]), col); p.cut(cr([940, -990, 1], [990, -990, 1], [992, -1020], [965, -1078, 1], [938, -1020]), mix(col, TEA, 0.62)); p.cut(rr(961, -1106, 8, 34), BRASS); cres(965, -1122, 15);
  const mh = P((q) => { for (const y of [-140, -300, -460, -620]) arch(q, 954, 976, y, y - 36, y - 52); arch(q, 950, 980, -830, -900, -930); }); p.punch(mh); p.lit(mh, WARM, 0.8);
}
const arcade = (p, xs, w, yb, ys, ya, col, o = {}) => { p.g.fillStyle = p.col(col); const f = P((q) => { q.rect(X0, -1900, XW, 1902); }); p.g.fill(f); const h = P((q) => xs.forEach((x) => arch(q, x, x + w, yb, ys, ya))); for (const x of xs) { const n = 13; for (let i = 0; i < n; i++) { const a = Math.PI + (i / n) * Math.PI, b = Math.PI + ((i + 1) / n) * Math.PI, R = w / 2 + 44, cx = x + w / 2, ry = (ys - ya) * 1.0 + 44; p.cut(pg([cx + Math.cos(a) * w * 0.42, ys + Math.sin(a) * (ys - ya) * 0.8], [cx + Math.cos(a) * R, ys + Math.sin(a) * ry], [cx + Math.cos(b) * R, ys + Math.sin(b) * ry], [cx + Math.cos(b) * w * 0.42, ys + Math.sin(b) * (ys - ya) * 0.8]), i % 2 ? CREAM : o.stripe || MAD, { lw: 1.6 }); } } p.punch(h); p.line(h, '#2A1208', 5); };

// a palm that breathes in the wind, a lantern that swings (drawn every frame)
const swing = (h, x, y, L, s, d, seed, glass) => h.at(d, (p) => { const a = 0.05 * Math.sin(h.tau * 0.9 + seed * 2) + 0.02 * Math.sin(h.tau * 2.3 + seed); p.g.translate(x, y); p.g.rotate(a); p.line(LN([0, 0], [0, L]), '#2A1208', 3.4); lanternBody(p, 0, L + 86 * s, s, glass, h.lamp); });
const swingHalo = (x, y, L, s, d) => [x, y + L + 80 * s, d, 250 * s, WARM, 0.55, 'lamp'];

// ---------------------------------------------------------------- the sets
export const SETS = {
  home: {
    layers: [
      { d: 5, u: 0.6, paint(p) { skyline(p, 4, { h: [260, 620], dome: 1 }); palm(p, 420, 620, 0.06, 5, 1.3); } },
      { d: 2.2, u: 0.4, paint(p) { wall(p, '#B07644'); win(p, 290, 640, -400, -880, { n: 2, glass: 1 }); curtain(p, 268, 128, -900, -330, MAD); curtain(p, 662, 128, -900, -330, MAD, -1); p.cut(rr(236, -922, 458, 16, 8), DARK); p.cut(rr(780, -820, 190, 230, 6), WOOD, { holes: dots([...row(792, 960, -808, 24), ...row(792, 960, -602, 24)], 3.4) }); p.cut(rr(804, -794, 142, 178, 3), CREAM); p.cut(P((q) => rosette(q, 875, -705, 58)), TEA); p.cut(rr(-190, -640, 330, 18, 4), WOOD); p.g.save(); p.g.translate(0, -640); pot(p, -120, 1.1, TEA); pot(p, -30, 0.8, MAD); pot(p, 60, 1.2, SAF); p.g.restore(); } },
      { d: 0.15, u: 0.04, q: 1.5, paint(p) { sofa(p, 130, 850, TEA, MAD); p.cut(rr(916, -12, 92, 12, 5), DARK); p.cut(rr(957, -470, 10, 460), DARK); p.cut(cr([924, -566, 1], [1000, -566, 1], [1036, -466, 1], [888, -466, 1]), mix(SAF, '#FFF0C8', 0.4), { holes: P((q) => { for (const x of [930, 962, 994]) star(q, x, -508, 9, 4); row(902, 1022, -478, 17).forEach((k) => dot(q, k[0], k[1], 3)); }) }); p.lit(cr([924, -566, 1], [1000, -566, 1], [1036, -466, 1], [888, -466, 1]), '#ffce80', 0.7); } },
    ],
    floor(h) { h.carpet(120, 960, 1.55, -0.75, MAD, TEA); }, ground: { a: '#B98450', b: CLAY, edge: 'flat', orn: 'star' },
    halos: [[962, -505, 0.15, 330, WARM, 0.62, 'lamp']], beams: [[330, 600, -760, 2.2, 150]],
    fore(p) { leafyFore(p, -70, 90, 1.5, 3); lanternBody(p, 1010, -930, 1.7); p.line(LN([1010, -1300], [1010, -1060]), '#2A1208', 5); },
  },
  bedroom: {
    layers: [
      { d: 5, u: 0.6, paint(p) { skyline(p, 12, { h: [220, 560], dome: 1 }); } },
      { d: 2.2, u: 0.36, paint(p) { wall(p, '#8C6A5C', { dado: '#5C3A3A' }); win(p, 130, 400, -430, -860, { n: 1, glass: 1 }); curtain(p, 108, 110, -884, -300, IND); curtain(p, 422, 110, -884, -300, IND, -1); p.cut(rr(84, -902, 362, 14, 7), DARK); p.cut(P((q) => arch(q, 620, 1010, -190, -560, -760)), mix(WOOD, IND, 0.3), { holes: P((q) => { rosette(q, 815, -560, 84); for (let i = -3; i <= 3; i++) star(q, 815 + i * 50, -400, 13, 6); }) }); } },
      { d: 0.15, u: 0.04, q: 1.5, paint(p) { p.cut(cr([1040, 0, 1], [1078, 0, 1], [1078, -330], [1058, -372], [1040, -330]), WOOD); p.cut(rr(392, -262, 24, 262, 8), WOOD); p.cut(rr(404, -76, 650, 44, 4), WOOD, { holes: P((q) => row(440, 1020, -54, 40).forEach((k) => star(q, k[0], k[1], 8, 3.6))) }); p.cut(rr(408, -122, 644, 50, 18), CREAM); p.cut(cr([900, -118], [912, -168], [1010, -176], [1042, -120]), '#FBF1D8', { holes: dots(row(928, 1018, -130, 18), 2.6) }); p.cut(cr([412, -122, 1], [430, -138], [620, -142], [860, -136], [884, -60], [872, -34, 1], [408, -40, 1]), IND, { holes: P((q) => { for (let i = 0; i < 8; i++) star(q, 446 + i * 56, -92, 13, 6); row(430, 860, -56, 20).forEach((k) => dot(q, k[0], k[1], 3)); }) });
        p.cut(rr(196, -150, 132, 150, 5), WOOD, { holes: P((q) => { diamond(q, 262, -98, 8, 14); diamond(q, 262, -40, 8, 14); }) }); p.cut(rr(184, -164, 156, 16, 5), WOOD); p.cut(cr([236, -164, 1], [288, -164, 1], [274, -196], [268, -214], [256, -214], [250, -196]), BRASS); p.cut(cr([238, -286, 1], [286, -286, 1], [312, -210, 1], [212, -210, 1]), mix(SAF, '#FFF0C8', 0.4), { holes: P((q) => star(q, 262, -246, 11, 5)) }); p.lit(cr([238, -286, 1], [286, -286, 1], [312, -210, 1], [212, -210, 1]), '#ffce80', 0.8); } },
    ],
    floor(h) { h.carpet(260, 820, 1.4, -0.6, IND, SAF); }, ground: { a: '#A27A58', b: '#5C3A3A', edge: 'flat', orn: 'almond' },
    halos: [[262, -246, 0.15, 340, WARM, 0.7, 'lamp']], beams: [[150, 380, -780, 2.2, 210]],
    fore(p) { curtain(p, -150, 210, -1300, 260, '#3A2438'); },
  },
  office: {
    cool: 1, layers: [
      { d: 5.4, u: 0.6, paint(p) { const R = rng(77), ho = new Path2D(), li = new Path2D(); for (let x = WD ? -2400 : -1500; x < (WD ? 4000 : 2700);) { const w = 100 + R() * 110, h = 420 + R() * 620; p.cut(R() > 0.5 ? rr(x, -h, w, h + 4) : pg([x, 4], [x, -h], [x + w * 0.5, -h - 70 * R()], [x + w, -h], [x + w, 4]), '#7A5A4A'); for (let y = -h + 30; y < -40; y += 40) for (let q = x + 14; q < x + w - 20; q += 24) { const r = R(); if (r > 0.3) ho.rect(q, y, 12, 20); if (r > 0.6) li.rect(q, y, 12, 20); } x += w + 8 + R() * 30; } p.punch(ho); p.lit(li); } },
      { d: 2.2, u: 0.42, paint(p) { wall(p, '#94765E', { dado: '#5E463A' }); win(p, 90, 720, -360, -930, { n: 3, square: 1, frame: IRON }); for (let i = 0; i < 5; i++) p.cut(rr(86, -938 + i * 22, 638, 14, 3), '#C9A878', { lw: 2 }); for (const y of [-840, -680, -520]) { p.cut(rr(830, y, 330, 16, 3), WOOD); const R = rng(-y); for (let x = 846; x < 1130;) { const w = 20 + R() * 20; p.cut(rr(x, y - 70 - R() * 44, w, 70 + 44, 2), [MAD, TEA, SAF, IND, CREAM][Math.floor(R() * 5)], { lw: 2.2, holes: null }); p.cut(rr(x, y, w, 16), WOOD, { lw: 0 }); x += w + 3 + (R() > 0.75 ? 34 : 0); } p.cut(rr(830, y, 330, 16, 3), WOOD); } } },
      { d: 0.35, u: 0.05, q: 1.5, paint(p) { p.cut(rr(512, -132, 136, 132, 3), WOOD, { holes: P((q) => { for (const y of [-106, -66, -26]) q.roundRect(560, y - 5, 40, 8, 3); }) }); for (const y of [-86, -46]) p.line(LN([516, y], [644, y]), '#2A1208', 2.6); p.cut(rr(1000, -132, 18, 132, 3), DARK); p.cut(rr(494, -156, 540, 25, 6), WOOD); p.cut(rr(800, -186, 22, 32), IRON); p.cut(rr(718, -298, 186, 122, 8), '#2A1A18'); p.cut(rr(730, -286, 162, 98, 3), '#B9D2D6', { lw: 2 }); p.lit(rr(730, -286, 162, 98, 3), '#a8d8ea', 0.75); for (let i = 0; i < 4; i++) p.cut(rr(936 + (i % 2) * 5, -168 - i * 9, 74, 10, 2), CREAM, { lw: 2 }); p.cut(cr([948, -196, 1], [996, -196, 1], [992, -222], [990, -240, 1], [954, -240, 1], [952, -222]), MAD); } },
    ],
    floor(h) { h.tiles(10, 0.2); }, ground: { a: '#A58B70', b: '#5E463A', edge: 'flat', orn: 'slab' }, halos: [[811, -240, 0.35, 230, '#bfe2ee', 0.36, 'lamp']], beams: [[120, 640, -860, 2.2, 260]],
    fore(p) { p.cut(cr([-120, 300, 1], [90, 300, 1], [70, -330], [20, -400], [-120, -400, 1]), '#3A2A24'); leafyFore(p, 1130, 120, 1.7, 9); },
  },
  street: {
    sky: 1, layers: [
      { d: 5.6, u: 0.66, paint(p) { skyline(p, 21, { h: [380, 820], dome: 1 }); } },
      { d: 3, u: 0.4, paint(p) { skyline(p, 33, { h: [420, 760], col: '#9A5C34', dome: 1 }); } },
      { d: 1.6, u: 0.16, paint(p) { const shop = (x, w, h, c, a, b, seed) => { p.cut(rr(x, -h, w, h + 2), c); p.cut(rr(x - 12, -h - 18, w + 24, 24, 4), DARK, { holes: dots(row(x + 6, x + w - 6, -h - 6, 24), 3.6) }); const ho = P((q) => { for (let i = 0; i < 2; i++) { const c0 = x + w * (0.12 + 0.46 * i); arch(q, c0, c0 + w * 0.28, -h + 170, -h + 74, -h + 36); } }); p.punch(ho); p.lit(ho, WARM, 0.9); for (let i = 0; i < 2; i++) { const c0 = x + w * (0.12 + 0.46 * i); p.cut(rr(c0 - 8, -h + 168, w * 0.28 + 16, 12, 3), DARK); for (let k = 1; k < 3; k++) p.cut(rr(c0 + (k * w * 0.28) / 3 - 2.5, -h + 80, 5, 90), DARK, { lw: 0 }); } const fr = rr(x + 22, -186, w * 0.52, 146, 4), dr = P((q) => arch(q, x + w * 0.68, x + w * 0.92, 0, -150, -204)); p.punch(fr); p.lit(fr, '#ffc878', 0.95); p.cut(dr, a); p.punch(P((q) => star(q, x + w * 0.8, -112, 13, 6))); for (let i = 0; i < 4; i++) { p.g.save(); p.g.translate(x + 48 + i * (w * 0.115), -40); pot(p, 0, 0.7 + 0.2 * hash(i, seed), [MAD, TEA, SAF, IND][(i + seed) % 4]); p.g.restore(); } p.line(fr, '#2A1208', 5); awning(p, x + 4, x + w * 0.62, -262, 58, a, b); };
        shop(-640, 330, 640, MUD, IND, CREAM, 1); shop(-300, 380, 560, '#96542C', MAD, CREAM, 0); if (!WD) shop(90, 0.1, 0.1, MUD, MAD, CREAM, 1); shop(700, 400, 610, '#A2683A', TEA, CREAM, 2); shop(1110, 360, 520, '#8E4E2A', SAF, MAD, 3); } },
      { d: 0.8, u: 0.05, paint(p) { lampPost(p, 110, 560); lampPost(p, 1010, 560); lampPost(p, -780, 560); lampPost(p, 1880, 560); } },
    ],
    floor(h) { h.tiles(9, 0.24); }, ground: { a: '#B58A5C', b: '#6A3E24', edge: 'flat', orn: 'slab', da: 1.6 }, halos: [[110, -600, 0.8, 330, WARM, 0.62, 'lamp'], [1010, -600, 0.8, 330, WARM, 0.62, 'lamp']],
    fore(p) { palmTop(p, -20, -1010, 2.0, '#2E4424', 0, 4); },
  },
  market: {
    layers: [
      { d: 4.4, u: 0.56, paint(p) { arcade(p, more([-560, -160, 240, 640, 1040, 1440], 400), 290, 2, -480, -760, '#9A6236'); } },
      { d: 1.7, u: 0.18, paint(p) { const st = (x, w, a, b, seed) => { for (const q of [x + 14, x + w - 26]) p.cut(rr(q, -520, 13, 520, 3), DARK); p.cut(rr(x, -168, w, 168, 4), WOOD, { holes: P((q) => { for (let k = x + 30; k < x + w - 20; k += 44) star(q, k, -70, 13, 6); }) }); p.cut(rr(x - 8, -184, w + 16, 20, 4), DARK); for (let i = 0; i < 5; i++) { p.g.save(); p.g.translate(x + 38 + (i * (w - 76)) / 4, -184); const c = [SAF, MAD, TEA, IND, '#9A5A2C'][(i + seed) % 5]; if ((i + seed) % 3 === 0) pot(p, 0, 1.05, c); else p.cut(cr([-30, 0, 1], [30, 0, 1], [16, -34], [0, -58], [-16, -34]), c, { holes: dots([[0, -20, 3], [-10, -10, 2.4], [10, -10, 2.4]]) }); p.g.restore(); } for (let i = 0; i < 4; i++) { const q = x + 50 + (i * (w - 100)) / 3; p.line(LN([q, -500], [q, -440]), '#2A1208', 3); p.cut(cr([q - 17, -440], [q, -452], [q + 17, -440], [q + 22, -372, 1], [q, -362], [q - 22, -372, 1]), [MAD, IND, SAF, TEA][(i + seed) % 4], { holes: P((k) => { diamond(k, q, -408, 5, 11); }) }); } awning(p, x - 26, x + w + 26, -590, 84, a, b); };
        st(-470, 380, IND, CREAM, 2); st(-40, 390, MAD, CREAM, 0); st(690, 400, TEA, SAF, 1); st(1150, 380, MAD, SAF, 3); } },
      { d: 0.5, u: 0.04, paint(p) { crate(p, -70, 0, 130, 84, SAF); crate(p, -30, -96, 110, 70, MAD); crate(p, 980, 0, 140, 92, '#5E8A3A'); pot(p, 940, 1.2, MUD); crate(p, -420, 0, 150, 90, TEA); crate(p, 1360, 0, 150, 90, SAF); } },
    ],
    live(h) { swing(h, 400, -1000, 190, 1.15, 1.2, 1, [MAD, SAF, TEA]); swing(h, 660, -1000, 120, 0.95, 1.2, 2, [TEA, SAF, IND]); swing(h, 150, -1000, 90, 0.85, 1.2, 3); swing(h, 900, -1000, 110, 0.9, 1.2, 4); }, floor(h) { h.tiles(8, 0.2); }, ground: { a: '#B0804C', b: '#64381E', edge: 'stone', orn: 'slab', da: 1.7 },
    halos: [swingHalo(400, -1000, 190, 1.15, 1.2), swingHalo(660, -1000, 120, 0.95, 1.2), swingHalo(150, -1000, 90, 0.85, 1.2), swingHalo(900, -1000, 110, 0.9, 1.2)],
    fore(p) { for (let i = 0; i < 9; i++) p.cut(cr([-160 + i * 160, -1140, 1], [0 + i * 160, -1140, 1], [-20 + i * 160, -960 - 24 * (i % 2)], [-80 + i * 160, -930 - 30 * (i % 2)], [-140 + i * 160, -960 - 24 * (i % 2)]), i % 2 ? '#4A1A10' : '#3A2412'); },
  },
  road: {
    sky: 1, layers: [
      { d: 6, u: 0.66, paint(p) { peaks(p, 8, 330, 620, '#8A6A50', false); } },
      { d: 4.6, u: 0.5, paint(p) { dunes(p, -30, 120, 640, 3, '#A87440'); } },
      { d: 3, u: 0.34, paint(p) { for (const [x, s] of [[-420, 1], [-250, 0.8], [980, 1.1], [1180, 0.8], [1500, 1]]) palm(p, x, 330 * s, 0.05, Math.round(x), s * 0.9); } },
    ],
    floor(h) { h.road(); }, ground: { a: '#C08A50', b: '#6E4224', edge: 'dune', orn: 'almond', da: 4.6 },
    fore(p) { leafyFore(p, -60, 190, 1.4, 6, '#3A3A1E'); leafyFore(p, 1170, 200, 1.2, 8, '#3A3A1E'); },
  },
  desert: {
    sky: 1, layers: [
      { d: 6, u: 0.66, paint(p) { dunes(p, -60, 260, 980, 2, '#B07A44'); } },
      { d: 4.4, u: 0.5, paint(p) { for (let i = 0; i < 3; i++) { const x = 640 + i * 190, s = 0.95; p.g.save(); p.g.translate(x, -70); p.g.scale(s, s); p.cut(cr([-70, -84], [-46, -112], [-20, -118], [0, -152], [22, -120], [48, -108], [66, -92], [84, -120], [92, -160], [104, -168], [128, -160, 1], [126, -148], [108, -144], [104, -108], [86, -66], [52, -58], [-52, -56], [-72, -62]), CLAY); for (const l of [-56, -40, 42, 56]) p.cut(rr(l, -62, 8, 72, 3), CLAY); p.g.restore(); } dunes(p, -30, 170, 760, 5, '#A66C38'); } },
      { d: 2.8, u: 0.3, paint(p) { palm(p, 900, 380, -0.08, 3, 1); palm(p, 990, 300, 0.1, 8, 0.85); palm(p, 830, 250, -0.14, 12, 0.7); dunes(p, 6, 110, 620, 9, '#96582C'); } },
    ],
    live(h) { h.at(1, (p) => { p.cut(cr([-70, 16, 1], [-10, -12], [70, -26], [150, -14], [240, 16, 1]), '#A8703A'); palm(p, 78, 640, 0.07, 3, 1.05, false); palmTop(p, 78 + 45, -640, 1.15, LEAF, 0.05 * Math.sin(h.tau * 0.8), 3); }); }, floor(h) { h.ripples('#8A5228'); }, ground: { a: '#C68C4C', b: '#7A4824', edge: 'dune', orn: 'almond', da: 2.8 },
    fore(p) { p.cut(P((q) => { q.moveTo(560, 700); q.bezierCurveTo(800, 330, 980, 200, 1500, 150); q.lineTo(1500, 700); q.closePath(); }), '#3E200E'); leafyFore(p, 1120, 190, 1.1, 5, '#3A3A1E'); },
  },
  mountain: {
    sky: 1, layers: [
      { d: 6, u: 0.68, paint(p) { peaks(p, 5, 980, 900, '#8E7060', true); } },
      { d: 4.4, u: 0.5, paint(p) { peaks(p, 14, 720, 760, '#8A5A3C', true); } },
      { d: 2.8, u: 0.3, paint(p) { p.cut(cr([-1500, 60, 1], [-900, -260], [-420, -330], [-120, -560], [60, -540], [250, -760], [420, -690], [560, -420], [820, -300], [1200, -210], [2400, -260], [2400, 60, 1]), CLAY); p.line(P((q) => { q.moveTo(610, 10); q.bezierCurveTo(330, -60, 260, -120, 420, -180); q.bezierCurveTo(600, -240, 520, -300, 330, -330); q.bezierCurveTo(160, -370, 180, -450, 300, -490); q.bezierCurveTo(400, -530, 340, -600, 268, -690); }), '#2A1208', 40, 0.75); p.g.globalCompositeOperation = 'destination-out'; p.line(P((q) => { q.moveTo(610, 10); q.bezierCurveTo(330, -60, 260, -120, 420, -180); q.bezierCurveTo(600, -240, 520, -300, 330, -330); q.bezierCurveTo(160, -370, 180, -450, 300, -490); q.bezierCurveTo(400, -530, 340, -600, 268, -690); }), '#000', 28, 0.94); p.g.globalCompositeOperation = 'source-over'; for (const [x, y, s] of [[640, -330, 1], [720, -300, 0.8], [30, -500, 0.8], [-160, -420, 1], [900, -250, 0.9], [130, -240, 1.1], [60, -210, 0.8]]) for (let k = 0; k < 3; k++) p.cut(pg([x - 40 * s + k * 9 * s, y - k * 34 * s], [x + 40 * s - k * 9 * s, y - k * 34 * s], [x, y - 70 * s - k * 40 * s]), '#4A6234'); } },
      { d: 0.9, u: 0.08, paint(p) { p.cut(cr([890, 6, 1], [930, -130], [915, -260], [965, -420], [955, -560], [1040, -720], [1160, -800], [1500, -900], [1700, 6, 1]), '#5E3218', { holes: P((q) => { for (let i = 0; i < 14; i++) almond(q, 985 + hash(i, 4) * 300, -60 - i * 44, 60 + 40 * hash(i, 5), 5, -1.1 + 0.4 * hash(i, 6)); }) }); p.cut(cr([-600, 6, 1], [-560, -200], [-380, -330], [-160, -250], [-60, -90], [40, -40], [70, 6, 1]), '#643820', { holes: P((q) => { for (let i = 0; i < 9; i++) almond(q, -460 + i * 52, -50 - 90 * hash(i, 9), 54, 5, 0.5 * hash(i, 2) - 0.5); }) }); } },
    ],
    floor(h) { h.ripples('#6A3E22'); }, ground: { a: '#A8744A', b: '#5E3218', edge: 'stone', orn: 'crack', da: 2.8 },
    fore(p) { p.cut(cr([-400, 700, 1], [-300, 120], [-90, -20], [60, 180], [170, 420], [260, 700, 1]), '#2E170B'); },
  },
  garden: {
    sky: 1, layers: [
      { d: 5.2, u: 0.64, paint(p) { skyline(p, 51, { h: [180, 400], dome: 1, col: '#9A7048' }); for (let i = WD ? -12 : -6; i < (WD ? 19 : 14); i++) crown(p, i * 210 + 60 * hash(i + 9, 2), -170 - 60 * hash(i + 9, 3), 130, '#6A8A4A', i + 20); } },
      { d: 3, u: 0.4, paint(p) { for (const [x, h] of [[-700, 420], [-260, 460], [160, 520], [860, 470], [1330, 450], [1800, 500], ...(WD ? [[-1180, 480], [2280, 440], [2760, 470]] : [])]) { p.cut(cr([x - 20, 4, 1], [x + 22, 4, 1], [x + 12, -h * 0.5], [x + 30, -h], [x - 30, -h], [x - 10, -h * 0.5]), DARK); crown(p, x - 74, -h - 20, 110, '#5E8A3E', x + 1); crown(p, x + 78, -h - 40, 118, '#4E7A34', x + 2); crown(p, x, -h - 130, 136, '#6A9A42', x + 3); } for (let x = -1500; x < (WD ? 3200 : 2600); x += 96) { p.cut(cr([x - 40, 4, 1], [x - 44, -420], [x - 20, -500], [x, -540, 1], [x + 20, -500], [x + 44, -420], [x + 40, 4, 1]), '#3E6A3A', { holes: P((q) => { for (let k = 0; k < 7; k++) almond(q, x + (k % 2 ? 12 : -12), -60 - k * 60, 28, 4, Math.PI / 2 + (k % 2 ? 0.4 : -0.4)); }) }); if (x > -60 && x < 1100) x += 480; } } },
      { d: 1.7, u: 0.2, paint(p) { p.join(Array.from({ length: 60 }, (_, i) => circ(-1500 + i * 72, -58 - 16 * hash(i, 6), 52)).concat([rr(X0, -60, XW, 62)]), '#47703A', { holes: P((q) => { for (let i = 0; i < 130; i++) almond(q, -1500 + i * 32, -24 - 62 * hash(i, 8), 18, 3.4, hash(i, 9) * 3); }) }); for (let i = 0; i < 40; i++) { const x = -1480 + i * 104, y = -70 - 24 * hash(i, 3); p.cut(P((q) => rosette(q, x, y, 17, 6)), [MAD, SAF, '#E8C6A0'][i % 3], { lw: 1.8 }); } } },
      { d: 0.7, u: 0.05, paint(p) { lampPost(p, 60, 520); p.g.save(); p.g.translate(800, 0); for (const x of [-140, 126]) { p.cut(rr(x, -112, 14, 112, 3), IRON); p.cut(rr(x, -210, 12, 104, 3), IRON); } for (const y of [-210, -176, -142]) p.cut(rr(-156, y, 312, 20, 5), WOOD); p.cut(rr(-160, -120, 320, 18, 6), WOOD); p.g.restore(); } },
    ],
    floor(h) { h.path(); }, ground: { a: '#8FA05A', b: '#3E5A2C', edge: 'grass', orn: 'bloom', da: 1.7 }, halos: [[60, -560, 0.7, 320, WARM, 0.6, 'lamp']],
    fore(p) { p.g.save(); p.g.translate(-60, -1010); p.g.rotate(2.0); leafyFore(p, 0, 0, 1.9, 12); p.g.restore(); leafyFore(p, 1150, 170, 1.4, 15); },
  },
  shore: {
    sky: 1, sea: 1, layers: [{ d: 6, u: 0.66, paint(p) { p.cut(cr([-1600, 4, 1], [-1300, -120], [-1000, -170], [-640, -90], [-300, 4, 1]), CLAY); p.cut(cr([1500, 4, 1], [1800, -110], [2300, -190], [2900, 4, 1]), CLAY); } }],
    live(h) {
      h.at(5.4, (p) => { const x = 690 + Math.sin(h.tau * 0.1) * 60, y = -8 + Math.sin(h.tau * 1.1) * 4; p.g.translate(x, y); p.g.rotate(Math.sin(h.tau * 0.9) * 0.03); p.cut(cr([-86, -34, 1], [92, -40, 1], [58, 6], [-54, 6]), DARK); p.cut(rr(-4, -250, 7, 220), DARK); p.cut(cr([6, -246, 1], [96, -90], [84, -52, 1], [6, -52, 1]), MAD, { holes: P((q) => star(q, 38, -104, 13, 6)) }); }, 0.42);
      const S0 = WD ? -2500 : X0 / 1.6, S1 = WD ? 3700 : 2500, A = WD ? -1650 : -900, Z = WD ? 2850 : 2100, S = [[5, '#4E8AA0', 0.42], [4, TEA, 0.34], [3.1, IND, 0.3], [2.3, TEA, 0.2], [1.6, '#2A5C9A', 0.2]];
      S.forEach(([d, c, u], i) => h.at(d, (p) => { const w = 150 - i * 14, off = ((h.tau * (12 + i * 7) * (i % 2 ? -1 : 1)) % w + w) % w, y = -6 + Math.sin(h.tau * 0.9 + i * 1.3) * 7; p.cut(P((q) => { q.moveTo(S0, 260); q.lineTo(S0, y); for (let x = WD ? S0 : -1300; x < S1; x += w) { q.bezierCurveTo(x + off + w * 0.3, y - 26, x + off + w * 0.62, y - 40, x + off + w * 0.8, y - 14); q.quadraticCurveTo(x + off + w * 0.86, y - 2, x + off + w, y); } q.lineTo(S1 + 100, 260); q.closePath(); }), c, { lw: 2.6, holes: P((q) => { for (let x = WD ? S0 : -600; x < (WD ? S1 : 1900); x += w) almond(q, x + off + w * 0.4, y + 12, w * 0.4, 4, 0.05); }) }); }, u));
      const wash = 0.5 + 0.5 * Math.sin(h.tau * 0.7); h.at(0.9, (p) => { const y = 6 + 26 * wash; p.cut(P((q) => { q.moveTo(A, -30); q.lineTo(A, y); for (let x = A; x < Z; x += 150) q.quadraticCurveTo(x + 75, y + 26 + 12 * Math.sin(x), x + 150, y); q.lineTo(Z, -30); for (let x = Z; x > A; x -= 150) q.quadraticCurveTo(x - 75, -52 + 8 * Math.sin(h.tau * 0.8 + x), x - 150, -30); q.closePath(); }), '#3F9A94', { lw: 2, flat: 1 }); p.line(P((q) => { q.moveTo(A, y - 9); for (let x = A; x < Z; x += 150) q.quadraticCurveTo(x + 75, y + 17 + 12 * Math.sin(x), x + 150, y - 9); }), '#FFFFFF', 9, 0.8); }, 0.3);
    },
    ground: { a: '#D0A060', b: '#8A5A30', edge: 'dune', orn: 'shell', da: 0.55 },
    fore(p) { palmTop(p, 1140, -960, 2.1, '#2E4424', 0, 9); leafyFore(p, -60, 230, 1.0, 7, '#3A3A1E'); },
  },
  rooftop: {
    sky: 1, layers: [
      { d: 5.6, u: 0.66, paint(p) { skyline(p, 61, { h: [320, 700], dome: 1 }); } },
      { d: 3.6, u: 0.44, paint(p) { skyline(p, 72, { h: [160, 430], dome: 1, col: '#95592F' }); } },
      { d: 1.5, u: 0.16, paint(p) { const t = [[X0, 4], [X0, -150]]; for (let x = X0; x < X0 + XW; x += 92) t.push([x, -150], [x, -186], [x + 16, -186], [x + 16, -206], [x + 46, -206], [x + 46, -186], [x + 62, -186], [x + 62, -150]); t.push([X0 + XW, -150], [X0 + XW, 4]); p.cut(pg(...t), CLAY, { holes: P((q) => { for (let x = X0 + 31; x < X0 + XW; x += 92) { star(q, x, -84, 24, 11); dot(q, x + 46, -84, 6); } }) }); p.cut(rr(X0, -26, XW, 28), DARK); p.cut(cr([820, 4, 1], [1010, 4, 1], [1010, -250, 1], [820, -250, 1]), '#8A5A3A'); p.cut(cr([812, -250, 1], [1018, -250, 1], [980, -300], [850, -300]), DARK); p.line(LN([846, -230], [846, -14]), '#2A1208', 5); } },
      { d: 0.6, u: 0.04, paint(p) { for (const x of [24, 1056]) p.cut(rr(x - 7, -640, 14, 642, 4), DARK); p.g.save(); p.g.translate(130, 0); pot(p, 0, 1.3, MAD); p.g.translate(0, -100); leafyFore(p, 0, 0, 0.62, 21, LEAF); p.g.restore(); } },
    ],
    live(h) { h.at(0.6, (p) => { const y = (u) => -628 + 150 * 4 * u * (1 - u) + Math.sin(h.tau * 0.8 + u * 3) * 5, x = (u) => 24 + 1032 * u; p.line(P((q) => { for (let i = 0; i <= 30; i++) i ? q.lineTo(x(i / 30), y(i / 30)) : q.moveTo(x(0), y(0)); }), '#2A1208', 3.6); for (let i = 1; i < 12; i++) { const u = i / 12; p.cut(rr(x(u) - 5, y(u), 10, 11, 2), DARK, { lw: 0 }); p.cut(cr([x(u) - 6, y(u) + 10], [x(u) + 6, y(u) + 10], [x(u) + 11, y(u) + 24], [x(u), y(u) + 36], [x(u) - 11, y(u) + 24]), mix('#F0D090', '#FFF6D8', h.lamp), { flat: 1, lw: 2 }); } }); },
    halos: Array.from({ length: 11 }, (_, i) => { const u = (i + 1) / 12; return [24 + 1032 * u, -628 + 600 * u * (1 - u) + 22, 0.6, 78, '#ffcf7a', 1, 'lamp']; }), floor(h) { h.tiles(9, 0.22); }, ground: { a: '#B9895A', b: '#6A3E24', edge: 'flat', orn: 'star', da: 1.5 },
    fore(p) { lanternBody(p, -10, -940, 1.8); p.line(LN([-10, -1300], [-10, -1080]), '#2A1208', 5); },
  },
  classroom: {
    layers: [
      { d: 5, u: 0.62, paint(p) { skyline(p, 81, { h: [180, 420], dome: 1 }); for (let i = WD ? -8 : -3; i < (WD ? 12 : 9); i++) crown(p, i * 330, -250, 150, '#6A8A4A', i + 3); } },
      { d: 2.2, u: 0.4, paint(p) { wall(p, '#B4864E', { dado: '#6A5030' }); p.cut(rr(96, -850, 640, 420, 6), WOOD, { holes: P((q) => { for (const [x, y] of [[108, -838], [724, -838], [108, -442], [724, -442]]) dot(q, x, y, 4); }) }); p.cut(rr(120, -826, 592, 372, 3), '#1F5A50'); p.cut(rr(120, -432, 592, 16, 4), WOOD); for (const [x, c] of [[200, CREAM], [236, MAD], [280, CREAM]]) p.cut(rr(x, -442, 24, 9, 3), c, { lw: 1.8 }); win(p, 830, 1070, -400, -850, { n: 1 }); win(p, -380, -90, -400, -850, { n: 1 }); } },
      { d: 1.1, u: 0.12, paint(p) { const desk = (x) => { p.cut(rr(x + 6, -146, 10, 146, 3), IRON); p.cut(rr(x + 150, -146, 10, 146, 3), IRON); p.cut(pg([x - 12, -146], [x + 178, -146], [x + 170, -170], [x - 4, -170]), WOOD, { holes: dots(row(x + 10, x + 160, -158, 22), 3) }); p.cut(rr(x + 6, -146, 154, 26, 2), CLAY); p.cut(rr(x + 34, -188, 74, 18, 3), [MAD, TEA, IND, SAF][Math.abs(Math.round(x / 100)) % 4]); p.cut(rr(x + 186, -96, 72, 12, 4), WOOD); p.cut(rr(x + 248, -206, 10, 206, 3), IRON); p.cut(rr(x + 190, -90, 9, 90, 3), IRON); p.cut(rr(x + 240, -206, 24, 62, 4), WOOD); }; for (const x of more([-560, -230, 90, 420, 750, 1080, 1410], 330)) desk(x); } },
    ],
    floor(h) { h.tiles(9, 0.18); }, ground: { a: '#B98E58', b: '#6A5030', edge: 'flat', orn: 'almond' }, beams: [[850, 1050, -780, 2.2, -240]],
    fore(p) { p.cut(rr(-220, 60, 340, 60, 6), '#3A2412'); p.cut(rr(-200, 0, 260, 62, 6), '#4A1A10'); p.cut(rr(-190, -52, 220, 54, 6), '#1C3A36'); p.cut(cr([1080, 300, 1], [1100, -200], [1250, -240], [1300, 300, 1]), '#3A2412'); },
  },
  majlis: {
    layers: [
      { d: 5, u: 0.62, paint(p) { skyline(p, 91, { h: [180, 420], dome: 1 }); for (const x of [180, 560, 940]) palm(p, x, 560, 0.05, x, 1.1); } },
      { d: 2.2, u: 0.36, paint(p) { arcade(p, more([-560, -190, 180, 550, 920, 1290], 370), 250, -210, -640, -830, '#A86A3A', { stripe: TEA }); for (const x of more([-560, -190, 180, 550, 920, 1290], 370)) lattice(p, x, -400, 250, 190, 38, WOOD); band(p, -212, 214, MAD); band(p, -214, 24, DARK, starRow(X0, X0 + XW, -202, 46, 7)); band(p, -1120, 26, DARK, starRow(X0, X0 + XW, -1107, 54, 8)); } },
      { d: 0.55, u: 0.05, paint(p) { p.cut(rr(-700, -46, 2500, 48, 10), MAD, { holes: P((q) => { for (let x = -670; x < 1780; x += 42) diamond(q, x, -22, 7, 13); }) }); for (let i = -4; i < 11; i++) { const x = -40 + i * 172; cushion(p, x, -176, 150, 128, [TEA, SAF, IND, TEA, MAD][(i + 10) % 5]); } for (const x of [-120, 480, 1090]) { p.cut(rr(x, -112, 92, 68, 14), WOOD, { holes: P((q) => star(q, x + 46, -78, 18, 8)) }); } } },
    ],
    live(h) { swing(h, 540, -1050, 130, 1.6, 1.4, 1); h.at(0.35, (p) => { p.g.translate(560, 0); p.cut(P((q) => ell(q, 0, -20, 128, 17)), BRASS, { holes: P((q) => { for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; ell(q, Math.cos(a) * 108, -20 + Math.sin(a) * 12, 3.4, 2.2); } }) }); for (const x of [-60, 60]) p.cut(rr(x - 5, -8, 10, 16, 2), DARK, { lw: 1.6 }); p.g.save(); p.g.translate(-34, -24); p.g.scale(0.62, 0.62); p.cut(cr([-14, -92], [-44, -108], [-74, -140, 1], [-60, -108], [-28, -70]), BRASS); p.cut(cr([-30, 0, 1], [30, 0, 1], [38, -34], [20, -78], [25, -112, 1], [-21, -112, 1], [-16, -78], [-38, -34]), BRASS, { holes: P((q) => rosette(q, 0, -36, 17)) }); p.cut(cr([-24, -112, 1], [28, -112, 1], [10, -134], [3, -152], [-4, -134]), BRASS); p.g.restore(); for (const x of [22, 58, 90]) p.cut(cr([x - 13, -46, 1], [x + 13, -46, 1], [x + 7, -22, 1], [x - 7, -22, 1]), CREAM, { lw: 2.2 }); }); },
    floor(h) { h.carpet(-80, 1160, 1.7, -1.2, MAD, IND); }, ground: { a: '#A8683A', b: '#5E2214', edge: 'fringe', orn: 'star' }, halos: [swingHalo(540, -1050, 130, 1.6, 1.4)], beams: [[200, 420, -760, 2.2, 160]],
    fore(p) { cushion(p, -250, 40, 300, 210, '#3A1610'); cushion(p, 1040, 60, 300, 210, '#1C3A36'); },
  },
  hospital: {
    cool: 1, layers: [
      { d: 5, u: 0.64, paint(p) { skyline(p, 101, { h: [240, 560], dome: 1, col: '#8A7058' }); for (let i = WD ? -8 : -3; i < (WD ? 12 : 9); i++) crown(p, i * 340, -210, 140, '#6A8A5A', i + 5); } },
      { d: 2.2, u: 0.5, paint(p) { wall(p, '#A89878', { dado: '#6E8A80' }); win(p, 150, 470, -400, -860, { n: 1, square: 1, frame: '#7A6A58' }); p.cut(rr(560, -930, 700, 13, 6), IRON); for (let i = 0; i < 9; i++) p.cut(cr([760 + i * 48, -918, 1], [812 + i * 48, -918, 1], [806 + i * 48, -560], [814 + i * 48, -214, 1], [758 + i * 48, -214, 1], [766 + i * 48, -560]), i % 2 ? '#5E9A90' : '#79ADA2', { holes: dots([[786 + i * 48, -236, 4]]) }); p.cut(rr(560, -700, 120, 90, 6), '#7A6A58'); p.cut(rr(572, -688, 96, 66, 3), CREAM); p.cut(P((q) => rosette(q, 620, -655, 26)), TEA, { lw: 2 }); } },
      { d: 0.15, u: 0.05, q: 1.5, paint(p) { p.cut(rr(1026, -290, 16, 290, 6), IRON); p.cut(rr(1010, -280, 40, 150, 10), '#79ADA2', { holes: P((q) => { for (const y of [-250, -205, -160]) diamond(q, 1030, y, 6, 11); }) }); p.cut(rr(420, -196, 14, 196, 6), IRON); p.cut(rr(406, -190, 36, 84, 10), '#79ADA2'); p.cut(rr(424, -78, 610, 30, 4), IRON, { holes: dots(row(450, 1010, -63, 28), 4) }); for (const x of [470, 980]) { p.cut(rr(x - 5, -50, 10, 32), IRON); p.cut(circ(x, -14, 14), DARK, { holes: circ(x, -14, 5) }); } p.cut(rr(430, -122, 596, 46, 16), CREAM); p.cut(cr([866, -116], [880, -168], [986, -178], [1018, -120]), '#FBF1D8'); p.cut(cr([432, -122, 1], [450, -138], [640, -140], [846, -134], [862, -66, 1], [430, -62, 1]), '#4E8F88', { holes: P((q) => { row(456, 840, -84, 32).forEach((k) => star(q, k[0], k[1], 8, 3.6)); }) }); p.cut(rr(206, -160, 128, 160, 6), '#8A7058', { holes: P((q) => { q.roundRect(250, -124, 40, 8, 3); q.roundRect(250, -66, 40, 8, 3); }) }); p.cut(rr(196, -174, 148, 16, 5), WOOD); p.g.save(); p.g.translate(270, -174); pot(p, 0, 0.8, MAD); p.g.translate(0, -62); leafyFore(p, 0, 0, 0.42, 31, LEAF); p.g.restore(); } },
    ],
    floor(h) { h.tiles(10, 0.16); }, ground: { a: '#B4A486', b: '#5E6E62', edge: 'flat', orn: 'slab' }, beams: [[170, 450, -790, 2.2, 230]], fore(p) { for (let i = 0; i < 3; i++) p.cut(cr([-250 + i * 90, -1300, 1], [-150 + i * 90, -1300, 1], [-170 + i * 86, -500], [-160 + i * 84, 420, 1], [-250 + i * 84, 420, 1], [-236 + i * 86, -500]), '#2E5650'); },
  },
  mosque_out: {
    sky: 1, layers: [
      { d: 5.6, u: 0.68, paint(p) { skyline(p, 111, { h: [180, 480], dome: 1 }); for (const x of [-300, 80, 1360, 1700]) palm(p, x, 620, 0.05, x + 700, 1.2); } },
      { d: 2.7, u: 0.26, paint(p) { mosque(p); } },
      { d: 1.8, u: 0.14, paint(p) { const w = (x0, n) => { p.cut(rr(x0, -330, n * 150 + 26, 332), '#8A4E2A'); p.cut(rr(x0 - 8, -352, n * 150 + 42, 26, 4), DARK, { holes: dots(row(x0 + 6, x0 + n * 150 + 20, -339, 24), 4) }); const h = P((q) => { for (let i = 0; i < n; i++) arch(q, x0 + 26 + i * 150, x0 + 150 + i * 150, 2, -170, -262); }); p.punch(h); p.line(h, '#2A1208', 5); }; w(-760, 5); w(1090, 5); palm(p, 60, 640, 0.05, 3, 1.05); palm(p, 1056, 540, -0.05, 7, 0.95); } },
    ],
    floor(h) { h.tiles(9, 0.26); }, ground: { a: '#BC8C5A', b: '#64381E', edge: 'flat', orn: 'star', da: 1.8 }, halos: [[560, -120, 2.7, 300, WARM, 0.55, 'lamp'], [965, -880, 2.7, 200, WARM, 0.5, 'lamp']],
    fore(p) { palmTop(p, 1130, -1000, 1.9, '#2E4424', 0, 14); },
  },
  mosque_in: {
    layers: [
      { d: 5, u: 0.6, paint(p) { arcade(p, more([-720, -420, -120, 180, 480, 780, 1080, 1380, 1680], 300), 220, 2, -420, -600, '#B07A48', {}); p.punch(P((q) => { for (let x = -700; x < 2000; x += 150) { rosette(q, x + 90, -820, 52, 8); } })); } },
      { d: 2.8, u: 0.28, paint(p) { arcade(p, more([-1010, -590, -170, 250, 670, 1090, 1510], 420), 330, 2, -500, -760, '#9E6236', {}); for (const x of more([-1055, -635, -215, 205, 625, 1045, 1465], 420)) { p.cut(rr(x - 6, -520, 58, 34, 4), BRASS, { holes: dots(row(x + 6, x + 44, -503, 13), 3.4) }); p.cut(rr(x - 8, -36, 62, 38, 4), CLAY); } p.punch(P((q) => { for (let x = -1010; x < 2000; x += 210) star(q, x + (x % 420 ? 0 : 0) - 60, -960, 32, 14); })); } },
      { d: 1.2, u: 0.1, paint(p) { for (const x of [-60, 1010]) { p.cut(rr(x, -1500, 104, 1500), '#7A4424', { holes: P((q) => { for (let y = -90; y > -700; y -= 60) diamond(q, x + 52, y, 9, 20); }) }); p.cut(pg([x - 26, -820], [x + 130, -820], [x + 104, -740], [x, -740]), BRASS, { holes: P((q) => { for (const k of [16, 52, 88]) star(q, x + k, -782, 11, 5); }) }); p.cut(rr(x - 18, -52, 140, 54, 5), DARK); } } },
    ],
    live(h) { swing(h, 300, -1050, 170, 1.15, 1.9, 1, [TEA, SAF, TEA]); swing(h, 780, -1050, 170, 1.15, 1.9, 2, [TEA, SAF, TEA]); swing(h, 540, -1050, 90, 1.5, 1.5, 3, [MAD, SAF, MAD]); }, floor(h) { h.carpet(-500, 1580, 2.6, -1.2, '#9A2A1C', TEA, 5); },
    halos: [swingHalo(300, -1050, 170, 1.15, 1.9), swingHalo(780, -1050, 170, 1.15, 1.9), swingHalo(540, -1050, 90, 1.5, 1.5)], beams: [[420, 700, -640, 2.8, 120]], ground: { a: '#A85A34', b: '#5E2214', edge: 'fringe', orn: 'star', da: 2.8 },
    fore(p) { lanternBody(p, 60, -900, 2.0); p.line(LN([60, -1300], [60, -1060]), '#2A1208', 5); },
  },
  void: {
    pool: 1, layers: [{ d: 3, u: 0.8, paint(p) { const g = p.g; g.translate(540, -470); for (const [R, n] of [[520, 16], [400, 16]]) p.line(P((q) => star(q, 0, 0, R, R * 0.86, n)), '#5A2A12', 5, 0.5); p.cut(P((q) => { rosette(q, 0, 0, 330, 16); }), '#A8683A', { lw: 2 }); p.line(P((q) => star(q, 0, 0, 230, 96, 8)), '#5A2A12', 5, 0.6); for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; p.cut(P((q) => star(q, Math.cos(a) * 452, Math.sin(a) * 452, 24, 11)), '#A8683A', { lw: 2 }); } } }],
    ground: { a: '#A87848', b: '#4A2412', edge: 'flat', orn: 'star', da: 1.4 }, floor(h) { h.pool(); },
    fore(p) { for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const x = 540 + s * (640 - i * 58); p.cut(cr([x - 70, -1300, 1], [x + 70, -1300, 1], [x + 44, -500], [x + 58, 500, 1], [x - 58, 500, 1], [x - 44, -500]), ['#1E0D07', '#2A120A', '#3A180C'][i]); } },
  },
};
// the pieces the wide dressing is cut from
export { win, curtain, palm, lattice, cushion, pot, crate, leafyFore, swing, swingHalo, dunes, skyline, band, starRow, circ, WD, X0, XW, MAD, TEA, SAF, IND, CREAM, WOOD, DARK, BRASS, IRON, MUD, CLAY, LEAF, WARM };
