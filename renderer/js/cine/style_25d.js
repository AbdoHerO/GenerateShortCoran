// cinematic_25d: painted multiplane sets, one painted person, light that belongs to the place.
// Files: style_25d_paint.js (brushes, motifs), _sets.js (the planes of the first 17 sets), _wide.js (their sides in a 16:9
// film), _places.js and _old.js (the 12 places of the true stories, both formats), _people.js, _props.js; this file has the moods, the camera, the light bake, focus, shadows and the frame. Contract: docs/podcast_reels/CINEMATIC_ENGINE.md.
//   camera : a real one. depth d is a distance (6.25 units from lens to actors in a wide shot); a zoom is part lens, part
//            dolly, `side` moves the camera sideways, `pitch` lowers or raises the eye. X/Y/k(d) place everything.
//   planes : painted once as albedo, then BAKED per mood: light map (ambient + the set's lights), air, sun edges, blur levels.
//   ground : one painted floor drawn in strips, each strip with its own parallax and focus.
import { TAU, clamp, lerp, WIDE, FLOOR_B, D0, HOR, EYE, X0, X1, k0, base, at, rng, cv, rgba, mixc, L3, addL, css, blob, bush, grainOver, shadow } from './style_25d_paint.js';
import { SETS, G1 } from './style_25d_sets.js';
import { DRESS } from './style_25d_wide.js';
import { PLACES, CAB } from './style_25d_places.js';
import { OLD_PLACES } from './style_25d_old.js';
import { DARK_PLACES } from './style_25d_dark.js';
import { lying, person } from './style_25d_people.js';
import { AGE, sprite, held, lampOf, rim } from './style_25d_props.js';
import { idlePose, walkPose } from '../puppet.js';

let K, tidy = false, OPEN = false; const ALL = { ...SETS, ...PLACES, ...OLD_PLACES, ...DARK_PLACES };
// ---------------------------------------------------------------- the hour: sky, sun, ambient (outdoors, indoors), key, window light, lamps, air
const MOOD = {
  day: { top: '#3f84ba', mid: '#8dbedb', hor: '#f3e9d2', sun: [850, 130], sunC: '#fff7e0', sunA: 0.7, disc: 0, stars: 0, ambO: [0.6, 0.65, 0.74], ambI: [0.5, 0.51, 0.55], key: '#ffeccb', keyA: 0.56, win: '#fff0d2', winA: 0.86, lamp: 0, air: '#d5e3e8', hz: 0.62, edge: '#fff4dc', edgeA: 0.6, sh: 0.4 },
  warm: { top: '#6b8ea3', mid: '#e0bd8e', hor: '#ffe0a4', sun: [250, 400], sunC: '#ffe9b4', sunA: 1, disc: 44, stars: 0, ambO: [0.56, 0.47, 0.42], ambI: [0.42, 0.34, 0.29], key: '#ffc878', keyA: 0.74, win: '#ffc97e', winA: 0.82, lamp: 0.55, air: '#f0cf9c', hz: 0.62, edge: '#ffe2a2', edgeA: 0.95, sh: 0.46 },
  cold: { top: '#4b687f', mid: '#8ea9ba', hor: '#cfdee4', sun: [240, 240], sunC: '#e9f3f8', sunA: 0.35, disc: 0, stars: 0, ambO: [0.4, 0.5, 0.61], ambI: [0.28, 0.36, 0.46], key: '#cfe4f4', keyA: 0.34, win: '#b9d8ee', winA: 0.56, lamp: 0, air: '#b9cdd9', hz: 0.8, edge: '#e3f1fa', edgeA: 0.45, sh: 0.3, sat: 0.45 },
  night: { top: '#0a1230', mid: '#182a55', hor: '#3a5080', sun: [300, 250], sunC: '#e8eeff', sunA: 0.42, disc: 40, moon: 1, stars: 1, ambO: [0.2, 0.25, 0.42], ambI: [0.16, 0.18, 0.31], key: '#8fb2f2', keyA: 0.36, win: '#86a9ea', winA: 0.38, lamp: 1, air: '#2b3e6b', hz: 0.72, edge: '#a9c4ff', edgeA: 0.6, sh: 0.42 },
  dim: { top: '#15131f', mid: '#2f2a38', hor: '#5a4646', sun: [820, 520], sunC: '#d99a6a', sunA: 0.3, disc: 0, stars: 0.35, ambO: [0.24, 0.21, 0.26], ambI: [0.23, 0.2, 0.25], key: '#c9936a', keyA: 0.28, win: '#6a7796', winA: 0.2, lamp: 0.72, air: '#3a3340', hz: 0.72, edge: '#e0a878', edgeA: 0.5, sh: 0.4 },
  dusk: { top: '#1a2c44', mid: '#6a5f7e', hor: '#ffb56e', sun: [830, 520], sunC: '#ffd79a', sunA: 1, disc: 46, stars: 0.25, ambO: [0.36, 0.32, 0.45], ambI: [0.27, 0.23, 0.31], key: '#ff9a52', keyA: 0.72, win: '#ff9c58', winA: 0.74, lamp: 0.75, air: '#c98f80', hz: 0.64, edge: '#ffbf7a', edgeA: 1, sh: 0.5 },
  dawn: { top: '#3c5a86', mid: '#c19bb0', hor: '#ffd9ae', sun: [260, 510], sunC: '#ffeccb', sunA: 1, disc: 42, stars: 0.06, ambO: [0.47, 0.45, 0.57], ambI: [0.36, 0.34, 0.42], key: '#ffc096', keyA: 0.68, win: '#ffc7a2', winA: 0.78, lamp: 0.2, air: '#eac3b4', hz: 0.72, edge: '#ffdcb4', edgeA: 0.95, sh: 0.44 },
  gray: { top: '#717a81', mid: '#9ba3a7', hor: '#c6c9c7', sun: [540, 160], sunC: '#dfe2e2', sunA: 0.25, disc: 0, stars: 0, ambO: [0.52, 0.54, 0.56], ambI: [0.4, 0.415, 0.43], key: '#d9dcdc', keyA: 0.2, win: '#cdd4d8', winA: 0.42, lamp: 0, air: '#bcc3c6', hz: 0.95, edge: '#e6e9ea', edgeA: 0.25, sh: 0.26, sat: 0.7 } };
MOOD.blackout = { ...MOOD.night, lamp: 0.06 };               // the same night when the electricity is gone: no window, no lamp post is lit
for (const [n, m] of Object.entries(MOOD)) m.name = n;
const weights = (mood) => { const l = Object.entries(mood).filter((e) => e[1] > 0.012 && MOOD[e[0]]).sort((a, b) => b[1] - a[1]).slice(0, 3); if (!l.length) return [['day', 1]]; const s = l.reduce((a, e) => a + e[1], 0); return l.map((e) => [e[0], e[1] / s]); };

// ---------------------------------------------------------------- camera
const DOL = 0.4, SIDE = 260;
function camera(v) {
  const c = v.cam, z = c.z, D = D0 * z ** -DOL, f = z ** (1 - DOL) * D0, half = K.V.w / 2 / z, cx = half * 2 > X1 - X0 ? 540 : clamp(c.x, X0 + half, X1 - half), eye = EYE + (c.pitch < 0 ? c.pitch * 150 : c.pitch * 230), yh = K.VIEW_CY - (eye - c.y) * z;
  const k = (d) => f / Math.max(0.75, D + d);
  return { z, D, f, eye, yh, cx, k, X: (x, d) => 540 + (x - cx) * k(d) + c.side * SIDE * (z - k(d)), Y: (y, d) => yh + (eye - y) * k(d),
    tf(d) { const kk = k(d), r = kk / k0(d); return [r, 540 - 540 * r - (cx - 540) * kk + c.side * SIDE * (z - kk), yh + eye * kk - base(d) * r]; } };
}
// blur in screen px of something at depth d
const focusFn = (v, C) => { const kf = C.k(v.focus.depth), a = 2.6 + 40 * v.focus.k; return (d) => { const c = Math.abs(C.k(d) / kf - 1); return Math.min(30, a * c); }; };

// ---------------------------------------------------------------- baking the planes
const CACHE = new Map();
function getSet(key) {                                                      // key = the name of the place, with ~ for its plain variant
  let s = CACHE.get(key); if (s) { CACHE.delete(key); CACHE.set(key, s); return s; }
  const name = key.replace('~', ''), def = (ALL[name] || SETS.void)(key !== name); s = { name, def, L: {}, long: WIDE || !SETS[name] }; // long: the hem of a seated woman reaches her shoes (portrait films in the first 17 sets keep their frames)
  if (WIDE) DRESS[name]?.(def, key !== name); else if (tidy && name === 'street') def.planes.find((p) => p.fg).paint = (x, R) => bush(x, R, -120, 1470, 480, 240, G1);     // the near post came in as a dark band when the camera went far right
  if (WIDE) for (const p of def.planes) if (!p.sky) p.b = [Math.max(p.b[0], X0), Math.max(p.b[1], -240), Math.min(p.b[2], X1), p.b[3]];     // what no camera of a wide film sees is not painted
  def.floorPl = { ...def.floor, d: 0, b: [X0, Math.floor(base(def.floor.far)) - 2, X1, FLOOR_B], isFloor: 1, seed: 77 };
  def.planes.forEach((p, i) => (p.seed ??= 101 + i * 37)); CACHE.set(key, s); while (CACHE.size > 4) CACHE.delete(CACHE.keys().next().value); return s;
}
const lights = (S, m) => (S.L[m] ??= S.def.lights(MOOD[m]));
function bake(S, pl, mn) {
  const M = MOOD[mn], [ax, ay, bx, by] = pl.b, w = bx - ax, h = by - ay, res = pl.res ?? 1, mk = () => { const c = cv(w * res, h * res), x = c.getContext('2d'); x.setTransform(res, 0, 0, res, -ax * res, -ay * res); return [c, x]; }, [c, x] = mk(), full = () => x.setTransform(res, 0, 0, res, -ax * res, -ay * res), out = !S.def.indoor;
  if (pl.sky) { pl.mood(x, rng(pl.seed), M); const n = cv(c.width / 3, c.height / 3), z = n.getContext('2d'); z.filter = `blur(${(4 * res).toFixed(1)}px)`; z.drawImage(c, 0, 0, n.width, n.height); return [c, n]; }
  if (!pl.alb) { const [a, y] = mk(); pl.em = []; pl.paint(y, rng(pl.seed), pl.em); grainOver(y, [ax, ay, w, h], pl.fg ? 0.6 : 0.85); if (pl.fg) { y.globalCompositeOperation = 'destination-out'; const f = y.createLinearGradient(0, 1330, 0, by - 20); f.addColorStop(0, 'rgba(0,0,0,0)'); f.addColorStop(1, 'rgba(0,0,0,1)'); y.fillStyle = f; y.fillRect(ax, 1330, w, by - 1330); } pl.alb = a; }
  x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(pl.alb, 0, 0); if (WIDE) for (let i = 0; i < 5; i++) x.drawImage(c, 0, 0);     // half-clear paint (soft shadows, melted feet) is lit as if solid; its alpha comes back at the end
  // the light map: ambient, then every light of the set, multiplied over the paint
  const q = 0.1, lm = cv(w * q, h * q), y = lm.getContext('2d'), dim = pl.fg ? 0.42 : 1, isView = pl.d > 10 && S.def.indoor && !pl.inner, amb = isView ? M.ambO.map((v) => v * 1.25) : out ? M.ambO : M.ambI; y.fillStyle = css(amb.map((u) => u / 2), 1); y.fillRect(0, 0, lm.width, lm.height); y.setTransform(q, 0, 0, q, -ax * q, -ay * q); y.globalCompositeOperation = 'lighter';
  for (const [lx, ly, r, col, a] of isView ? [[M.sun[0], M.sun[1], 1600, M.key, M.keyA]] : lights(S, mn)) { if (a < 0.02) continue; const g = y.createRadialGradient(lx, ly, 0, lx, ly, r), v = L3(col, a / 2); g.addColorStop(0, css(v)); g.addColorStop(0.18, css(v.map((u) => u * 0.8))); g.addColorStop(0.45, css(v.map((u) => u * 0.42))); g.addColorStop(0.75, css(v.map((u) => u * 0.12))); g.addColorStop(1, css([0, 0, 0])); y.fillStyle = g; y.fillRect(ax, ay, w, h); }
  y.setTransform(1, 0, 0, 1, 0, 0); const im = y.getImageData(0, 0, lm.width, lm.height), D = im.data; for (let i = 0; i < D.length; i += 4) { const r = D[i] / 127.5, G = D[i + 1] / 127.5, B = D[i + 2] / 127.5, m = Math.max(r, G, B), s = (m > 0.8 ? (0.8 + 0.2 * (1 - Math.exp(-(m - 0.8) / 0.2))) / m : 1) * 255 * dim; D[i] = r * s; D[i + 1] = G * s; D[i + 2] = B * s; } y.putImageData(im, 0, 0);
  x.globalCompositeOperation = 'multiply'; x.imageSmoothingQuality = 'high'; x.drawImage(lm, 0, 0, c.width, c.height);
  if (M.sat) { x.globalCompositeOperation = 'saturation'; x.globalAlpha = M.sat; x.fillStyle = '#808080'; x.fillRect(0, 0, c.width, c.height); x.globalAlpha = 1; }
  x.globalCompositeOperation = 'source-over'; full();
  const air = (d) => (out || isView ? M.hz * (1 - Math.exp(-d / 13)) * (pl.hz ?? 1) : 0.03 * d * M.hz);
  if (pl.isFloor) { const F = S.def.floor.far, g = x.createLinearGradient(0, ay, 0, 1090); for (let i = 0; i <= 8; i++) { const Y = lerp(ay, 1090, i / 8), d = Math.max(0, D0 * (EYE / (Y - HOR) - 1)); g.addColorStop(i / 8, rgba(M.air, Math.min(0.9, air(Math.min(d, F))))); } x.fillStyle = g; x.fillRect(ax, ay, w, 1090 - ay); } else if (!pl.fg) { x.fillStyle = rgba(M.air, Math.min(0.88, air(pl.d))); x.fillRect(ax, ay, w, h); }
  if (pl.em?.length && M.lamp > 0.05) for (const [X, Y, ww, hh, s, own] of pl.em) { if (s > M.lamp * 0.62) continue; if (own) { own(x, X, Y, ww, hh, M.lamp); continue; } if (WIDE && ww * hh > 12000) { const l = x.createLinearGradient(0, Y, 0, Y + hh); l.addColorStop(0, rgba('#ffd894', 0.8 * M.lamp)); l.addColorStop(0.45, rgba('#ffc476', 0.5 * M.lamp)); l.addColorStop(1, rgba('#ff9f52', 0.3 * M.lamp)); x.globalCompositeOperation = 'screen'; x.fillStyle = l; x.fillRect(X, Y, ww, hh); x.globalCompositeOperation = 'source-over'; continue; }     // a shop window shows its goods
      x.fillStyle = rgba(s * 97 % 1 < 0.3 ? '#ffe2ae' : '#ffc476', 0.55 + 0.4 * M.lamp); x.fillRect(X, Y, ww, hh); blob(x, X + ww / 2, Y + hh / 2, ww * 1.8 + 8, hh * 1.4 + 8, '#ffb35c', 0.3 * M.lamp); }
  pl.emit?.(x, M, pl.em); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'destination-in'; x.drawImage(pl.alb, 0, 0); x.globalCompositeOperation = 'source-over';
  if (pl.edge && M.edgeA > 0.1) { const s = M.sun[0] > 560 ? 1 : M.sun[0] < 520 ? -1 : 0, e = 3.2 * res; rim(c, x, [[-s * e, e, M.edge, M.edgeA * 0.62, 0.9]]); }
  const soft = (b, r) => { const n = cv(c.width * r, c.height * r), z = n.getContext('2d'); z.filter = `blur(${(b * res * r).toFixed(2)}px)`; z.drawImage(c, 0, 0, n.width, n.height); return n; }; if (pl.fg) return [soft(11, 0.5)];
  const lv = [c]; [[4, 0.5], [11, 0.32]].forEach(([b, r], i) => Object.defineProperty(lv, i + 1, { configurable: true, get() { const value = soft(b, r); Object.defineProperty(lv, i + 1, { value }); return value; } })); return lv;     // a blur level is made the first time a shot needs it
}
function image(S, pl, m) { pl.im ??= new Map(); let i = pl.im.get(m); if (!i) { i = bake(S, pl, m); pl.im.set(m, i); while (pl.im.size > 3) pl.im.delete(pl.im.keys().next().value); } return i; }
// every mood that weighs something, cross-faded; every blur level between two baked ones, cross-faded
function levels(S, pl, W, blurPx, fn) {
  let cum = 0; for (const [m, w] of W) { cum += w; const lv = image(S, pl, m), a = w / cum, f = lv.length < 2 ? 0 : clamp(blurPx < 4 ? blurPx / 4 : 1 + (blurPx - 4) / 7, 0, lv.length - 1), i = Math.floor(f), r = f - i; if (r > 0.88 && lv[i + 1]) fn(lv[i + 1], a); else { fn(lv[i], a); if (r > 0.12 && lv[i + 1]) fn(lv[i + 1], a * r); } }
}
function drawPlane(g, S, pl, C, W, foc, v) {
  const tau = pl.run && v.variant?.still ? 0 : v.tau;                       // run: the landscape outside a moving car, with the jolts of the road
  const V = K.V, al = pl.fg ? clamp(WIDE ? (1.5 - C.z) / 0.25 : (2.15 - C.z) / 0.5) : 1; if (al <= 0.01) return; let [r, tx, ty] = C.tf(pl.d), [ax, ay, bx, by] = pl.b, w = bx - ax, h = by - ay;
  if (pl.run && tau) ty += 1.1 * Math.sin(tau * 11) + 0.7 * Math.sin(tau * 17.3); if (WIDE && pl.fg) { const c = 540 * (1 - r), o = tx - c; tx = c + 170 * Math.tanh(o / 170); if (ax <= X0) tx = Math.min(tx, V.x0 - ax * r); if (bx >= X1 - 1) tx = Math.max(tx, V.x1 - bx * r); if (by >= 1300) ty = Math.max(ty, V.y1 - by * r); }                      // near pieces belong to the edges of a wide frame: they lean in, they never cross it
  if (tx + bx * r < V.x0 || tx + ax * r > V.x1 || ty + ay * r > V.y1 || ty + by * r < V.y0) return;
  const sw = (pl.sway || 0) * (Math.sin(tau * 0.9 + pl.d * 3) + 0.4 * Math.sin(tau * 1.9 + pl.d)), foot = pl.sway < 0 ? ay : by; g.save(); if (WIDE && pl.sky && S.def.floor.far >= 13) { g.beginPath(); g.rect(V.x0, V.y0, V.w, C.Y(0, S.def.floor.far) + 130 - V.y0); g.clip(); }      // the sky ends where the ground begins
  if (pl.win) { const [q, a, c] = C.tf(pl.wd ?? 3), [X, Y, w2, h2] = pl.win; g.beginPath(); g.rect((X - 30) * q + a, (Y - 30) * q + c, (w2 + 60) * q, (h2 + 60) * q); g.clip(); }
  g.setTransform(r, 0, -sw * r, r, tx + sw * foot * r, ty);
  levels(S, pl, W, pl.fg ? 0 : foc(pl.d) / r / (pl.sky ? 2 : 1), (im, a) => { g.globalAlpha = a * al; if (pl.drift) { const q = pl.per ?? w; let o = (tau * pl.drift) % q; if (o < 0) o += q; g.drawImage(im, ax + o, ay, w, h); g.drawImage(im, ax + o - q, ay, w, h); } else g.drawImage(im, ax, ay, w, h); }); g.restore();
}
function drawFloor(g, S, C, W, foc) {
  const V = K.V, pl = S.def.floorPl, F = S.def.floor.far, [ax, ay, bx] = pl.b, w = bx - ax, y0 = C.yh + C.eye * C.k(F), dAt = (y) => (C.f * C.eye) / Math.max(1, y - C.yh) - C.D, sy = (d) => Math.min(FLOOR_B - 2, HOR + EYE * k0(Math.max(-4.5, d)));
  let y = y0; g.save(); if (y0 < V.y0 - (WIDE ? 40 : 400)) y = V.y0 - 40;
  while (y < V.y1) {
    const h = clamp((y - C.yh) * 0.02, 4, y > 1400 ? 24 : 11), y2 = Math.min(V.y1 + 1, y + h), da = Math.min(F, dAt(y)), db = dAt(y2), sa = sy(da), sb = sy(db); if (sb - sa < 0.4) { if (sa < FLOOR_B - 6) { y = y2; continue; } let [r, tx] = C.tf(WIDE ? -2.3 : -4.4); const q = image(S, pl, W[0][0])[0]; if (WIDE) { const L = Math.min(tx + ax * r, V.x0), Q = Math.max(tx + bx * r, V.x1); r = (Q - L) / w; tx = L - ax * r; } g.globalAlpha = 1; g.setTransform(r, 0, 0, 1, tx, y); g.drawImage(q, 0, q.height - 130, q.width, 128, ax, -1, w, V.y1 + 2 - y); break; }
    if (y2 > V.y0 - 2) { const [ra, ta] = C.tf(da), [rb, tb] = C.tf(db), xm = clamp((540 - ta) / ra, ax, bx), rm = (ra + rb) / 2, xa = ra * xm + ta, xb = rb * xm + tb, dd = (y2 - y) / (sb - sa), c = (xb - xa) / (sb - sa), e = xa - rm * xm - c * sa, f = y - dd * sa, over = 1.6 / dd, sh = Math.min(FLOOR_B - sa, sb - sa + over);
      g.setTransform(rm, 0, c, dd, e, f); levels(S, pl, W, foc((da + db) / 2) / rm, (im, a) => { const q = im.width / w, put = () => g.drawImage(im, 0, (sa - ay) * q, im.width, Math.max(0.5, sh * q), ax, sa, w, sh); g.globalAlpha = a; put();
        for (const E of [ax, bx]) { const s = rm * E + c * sa + e, s2 = rm * E + c * sb + e; if (E === ax ? Math.max(s, s2) > V.x0 : Math.min(s, s2) < V.x1) { g.save(); g.transform(-1, 0, 0, 1, 2 * E + (E === ax ? 32 : -32), 0); put(); g.restore(); } } }); }  // past the painted edge the floor is mirrored
    y = y2;
  }
  g.restore();
}

// ---------------------------------------------------------------- the light on people and props
const lum = (c) => 0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2];
function lightAt(S, W, v, xw, yw, d, self, dir = 1) {
  const [cx, cy] = at(xw, yw, d); let A = [0, 0, 0], l = [0, 0, 0], r = [0, 0, 0], ea = 0, ec = [0, 0, 0], sh = 0, es = 0;
  for (const [m, w] of W) { const M = MOOD[m], out = !S.def.indoor; A = addL(A, out ? M.ambO : M.ambI, w * 1.04); sh += M.sh * w; if (out) { ea += M.edgeA * w; ec = addL(ec, L3(M.edge), w); es += (M.sun[0] > 540 ? 1 : -1) * w; }
    for (const [lx, ly, rr, col, a] of S.now.length ? [...lights(S, m), ...S.now] : lights(S, m)) { const u = Math.hypot(lx - cx, (ly - cy) * 0.6) / rr; if (u >= 1 || a < 0.02) continue; const f = (1 - u) ** 1.3 * a * w, s = clamp(0.5 + (lx - cx) / 520), c = L3(col); r = addL(r, c, f * s); l = addL(l, c, f * (1 - s)); } }
  const dark = clamp(1.25 - lum(A) * 1.35, 0.25, 1);
  for (const p of v.props) { if (p === self) continue; const q = lampOf(p); if (!q || q[3] < 0.02) continue; const h = p.holder ? v.byId[p.holder] : null, px = h ? h.x + h.dir * 56 * h.ks : p.x, py = h ? 320 * h.ks : p.y + q[0], u = Math.hypot(px - xw, (py - yw) * 0.6, (p.depth - d) * 120) / q[1]; if (u >= 1) continue; const f = (1 - u) ** 1.2 * q[3] * dark * 1.1, s = clamp(0.5 + (px - xw) / 160), c = L3(q[2]); r = addL(r, c, f * s); l = addL(l, c, f * (1 - s)); }
  if (S.def.stage) A = A.map((q) => Math.max(q, 0.34)); const sl = lum(l), sr = lum(r), nr = (c, k) => { const m = Math.max(0.001, ...c); return css(c.map((q) => lerp(q / m, 1, 0.25)), k); }, R = {
    l: addL(addL(A, l, 1.12), r, 0.12), r: addL(addL(A, r, 1.12), l, 0.12), m: addL(addL(A, l, 0.52), r, 0.52), s: addL(addL(A.map((q) => q * 0.72), l, 0.22), r, 0.22), rl: [nr(l, 1), clamp(sl * 1.5 + 0.1)], rr: [nr(r, 1), clamp(sr * 1.5 + 0.1)], bal: (sr - sl) / Math.max(0.05, sr + sl), sh, dark };
  if (ea > 0) { const c = css(ec); if (es > 0) R.rr = [c, clamp(ea * 0.95)]; else R.rl = [c, clamp(ea * 0.95)]; } return R;
}
const swap = (L) => ({ ...L, l: L.r, r: L.l, rl: L.rr, rr: L.rl });

// ---------------------------------------------------------------- one person on the floor
// where someone who lies down lies: on a bed or a stretcher near by, on the bed that stands in the set, on the sofa or on the floor. fl = the side the
// figure faces (its head is at -x), so that the head comes on the pillow whatever `dir` says; off = distance of the pillow from the middle
// props that stand behind the people of their lane (so does a load on a shoulder: core.js puts it 0.01 behind the one who carries it)
const BACK = new Set('door frame clock window bed mirror tree lamp chair bench prayer_rug stairs circles sun moon cloud tent palm well bus pickup truck ambulance boat camel donkey cow wheelchair stretcher cradle fire bicycle monitor'.split(' '));
// where wheels and feet touch the ground: [half width of the dark spot, x in the units of the base drawings]
const FEET = { ...(WIDE ? { car: [58, [-141, 144]], truck: [64, [-204, 188]] } : {}), bus: [66, [-196, 192]], pickup: [60, [-142, 146]], ambulance: [64, [-180, 182]], bicycle: [34, [-84, 86]], camel: [42, [-172, -126, 126]], donkey: [20, [-70, 54]], cow: [36, [-122, 84]], sheep: [24, [-30, 34]], stretcher: [26, [-118, 118]] };
const BED = { bedroom: [824, 0.42, '#5f8790'], hospital: [824, 0.42, '#86b3ad'], home: [764, 0.42, '#b5573c', 122, 205] }, MATS = new Set(['home', 'bedroom', 'majlis', 'camp', 'old_room', 'palace', 'rooftop', 'mosque_in', 'void', 'classroom']);
function bedOf(S, v, a) {
  const p = v.props.filter((q) => (q.kind === 'bed' || q.kind === 'stretcher') && !q.holder && Math.abs(q.x - a.x) < 340 * q.s).sort((q, r) => Math.abs(q.x - a.x) - Math.abs(r.x - a.x))[0], b = BED[S.name], bed = p?.kind === 'bed';
  if (p) return { x: p.x, d: p.depth + 0.01, y: p.y + (bed ? 116 : 169) * p.s, off: 215 * p.s, end: (bed ? 282 : 286) * p.s, fl: (bed ? -1 : 1) * (p.dir < 0 ? -1 : 1), soft: 1, col: bed ? '#5f8790' : '#d9dcd2' };
  if (b && Math.abs(a.x - b[0]) < 420) return { x: b[0], d: b[1] - 0.05, y: b[3] ?? 116, off: b[4] ?? 215, end: 282, fl: -1, soft: 1, col: b[2] };
  const hi = a.seatH > 30; return { x: a.x, d: a.depth, y: hi ? (a.seatH + 5) * 1.862 : MATS.has(S.name) ? 27 : 5, off: 0, end: 0, fl: a.dir < 0 ? -1 : 1, soft: hi || MATS.has(S.name), col: '#9a5140' };
}
// two people who hug: how far the partner is and how high the hand lies on the partner's back (units of the figure)
function hugOf(v, a) {
  const i = v.actors.indexOf(a), P = a.gesture === 'hug' && v.actors.filter((b) => b !== a && b.gesture === 'hug' && Math.abs(b.x - a.x) < 320).sort((p, q) => Math.abs(p.x - a.x) - Math.abs(q.x - a.x))[0]; if (!P) return null;
  const u = a.h / 290, front = i > v.actors.indexOf(P); return [Math.abs(P.x - a.x) / u, (-((front ? 172 : 204) - (P.pose.drop || 0)) * P.h) / 290 / u, front];
}
// out of focus in a wide film: the blur runs on a small canvas of its own (a filter on the frame costs a pass over the whole frame each time)
function blurred(g, c, x, y, w, h, px) {
  if (!WIDE || px <= 1.3) return false; const q = px > 3 ? 0.5 : 1, r = Math.ceil(px * 2.6), n = cv((w + 2 * r) * q, (h + 2 * r) * q), z = n.getContext('2d'); if (n.width > 2600 || n.height > 1700) return false; z.filter = `blur(${(px * q).toFixed(2)}px)`; z.drawImage(c, r * q, r * q, w * q, h * q); g.drawImage(n, x - r, y - r, n.width / q, n.height / q); return true;
}
function drawActor(g, S, v, a, C, W, blurPx, tau, extra) {
  const B = a.lie > 0.004 ? bedOf(S, v, a) : null; if (B) a = { ...a, x: lerp(a.x, B.x, a.lie), depth: lerp(a.depth, B.d, a.lie), flip: lerp(a.flip, B.fl, clamp(a.lie * 3)) };
  const V = K.V, k = C.k(a.depth), X = C.X(a.x, a.depth), Y = C.Y(0, a.depth), s = (a.h / 290) * k, fl = Math.abs(a.flip) < 0.16 ? (a.flip < 0 ? -0.16 : 0.16) : a.flip, big = a.held.some((p) => p.kind === 'balloon') ? 720 : a.held.length ? 400 : 350, wd = B ? 260 : a.held.length ? 210 : 150;
  const x0 = Math.max(V.x0 - 70, Math.floor(X - wd * s)), x1 = Math.min(V.x1 + 70, Math.ceil(X + wd * s)), y0 = Math.max(V.y0 - 70, Math.floor(Y - big * s)), y1 = Math.min(V.y1 + 70, Math.ceil(Y + 24 * s)); if (x1 - x0 < 6 || y1 - y0 < 6) return;
  const L = lightAt(S, W, v, a.x, 330 * a.ks * (B ? 1 - 0.5 * a.lie : 1), a.depth), c = cv(x1 - x0, y1 - y0), x = c.getContext('2d'); x.setTransform(s * fl, 0, 0, s, X - x0, Y - y0);
  const hold = a.held.length ? (y, P) => { for (const p of a.held) held(K, y, P, p, v.tau, s * (p.s || 1), fl < 0 ? swap(L) : L); } : null; if (B) lying(x, a, fl < 0 ? swap(L) : L, tau, hold, B); else person(x, S.long ? { ...a, long: 1 } : a, fl < 0 ? swap(L) : L, tau, hold);
  const e = clamp(1.5 * s, 1, 7), top = S.def.indoor ? 0.4 : 0.8; rim(c, x, extra ? [] : [[e, e * top, L.rl[0], L.rl[1] * 0.85, e > 2.4 ? 0.9 : 0], [-e, e * top, L.rr[0], L.rr[1] * 0.85, e > 2.4 ? 0.9 : 0]]);
  // the shadow it throws (its own silhouette laid on the floor) and the contact under the feet
  g.save(); g.globalAlpha = a.alpha; const sit = a.sit || 0, up = B ? 1 - B.y / 130 * a.lie : 1; if (!extra && a.part !== 'arm' && !(a.lie > 0.5) && Y < V.y1 + 40) { const q = 0.2, n = cv(c.width * q, c.height * q), z = n.getContext('2d'); z.filter = 'blur(1.6px)'; z.drawImage(c, 0, 0, n.width, n.height); z.filter = 'none'; z.globalCompositeOperation = 'source-in'; z.fillStyle = '#0b0713'; z.fillRect(0, 0, n.width, n.height); const sx = -L.bal * 0.8, sy = 0.17, h0 = y0 - Y; g.globalAlpha = a.alpha * L.sh * (0.6 + 0.4 * Math.abs(L.bal)) * (B ? 1 - 2 * a.lie : 1); g.setTransform(1 / q, 0, -sx / q, -sy / q, x0 - sx * h0, Y - 3 * s - sy * h0); g.drawImage(n, 0, 0); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = a.alpha; }
  if (a.part !== 'arm') shadow(g, X + sit * 40 * s * Math.sign(fl), Y + 1 * s, (34 + 26 * sit + 12 * a.walking + (B ? 130 * a.lie : 0)) * s, 7.5 * s, (extra ? 0.4 : 0.62) * Math.max(0, up)); if (!blurred(g, c, x0, y0, c.width, c.height, blurPx)) { if (blurPx > 1.3) g.filter = `blur(${blurPx.toFixed(1)}px)`; g.drawImage(c, x0, y0); } g.restore();
}
function drawProp(g, S, v, p, C, W, blurPx) {
  const V = K.V;
  if (p.kind === 'rope') { const a = [C.X(p.x, p.depth), C.Y(p.y, p.depth)], b = [C.X(p.x2 ?? p.x + 200, p.depth), C.Y(p.y2 ?? p.y, p.depth)], k = C.k(p.depth), L = lightAt(S, W, v, p.x, p.y, p.depth), sag = 26 * k * (1 + 0.1 * Math.sin(v.tau * 1.4)); g.save(); g.globalAlpha = p.alpha; g.lineCap = 'round'; for (const [w, col, o] of [[13, '#3a2417', 0], [10, '#a77d4c', 0], [4, '#dcb67e', -2]]) { g.strokeStyle = css(L3(col).map((q, i) => q * L.m[i] * 1.15)); g.lineWidth = w * k; g.beginPath(); g.moveTo(a[0], a[1] + o * k); g.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + sag + o * k, b[0], b[1] + o * k); g.stroke(); } g.setLineDash([3 * k, 9 * k]); g.strokeStyle = 'rgba(50,28,16,0.55)'; g.lineWidth = 9 * k; g.stroke(); g.restore(); return; }
  if (p.kind === 'bars') { const L = lightAt(S, W, v, 540, 400, p.depth), k = C.k(p.depth); g.save(); g.globalAlpha = p.alpha; const col = (h) => css(L3(h).map((q, i) => q * L.m[i] * 1.2)); for (let i = WIDE ? -16 : -9; i <= (WIDE ? 16 : 9); i++) { const X = C.X(540 + i * 124, p.depth), w = 20 * k; if (X < V.x0 - w || X > V.x1 + w) continue; const q = g.createLinearGradient(X - w / 2, 0, X + w / 2, 0); q.addColorStop(0, col('#141219')); q.addColorStop(0.3, col('#8b8792')); q.addColorStop(0.55, col('#4b4853')); q.addColorStop(1, col('#131118')); g.fillStyle = q; g.fillRect(X - w / 2, -10, w, C.Y(0, p.depth) + 10); } for (const y of [60, 760]) { const Y = C.Y(y, p.depth); g.fillStyle = col('#55515c'); g.fillRect(V.x0 - 10, Y, V.w + 20, 26 * k); g.fillStyle = col('#9a95a2'); g.fillRect(V.x0 - 10, Y, V.w + 20, 5 * k); } g.restore(); return; }
  const k = C.k(p.depth) * p.s, X = C.X(p.x, p.depth), Y = C.Y(p.y, p.depth) + (v.actors.some((a) => p.y > 200 && p.depth === a.depth && Math.abs(p.x - a.x) < 40) ? 15 * C.k(p.depth) : 0), L0 = lightAt(S, W, v, p.x, p.y + 120, p.depth, p), L = p.dir < 0 ? swap(L0) : L0, y0 = C.Y(0, p.depth);
  g.save(); g.globalAlpha = p.alpha; const wide = { bed: 300, car: WIDE ? 430 : 330, bull: 260, table: 130, desk: 190, bench: 180, door: 160, stairs: 260, bridge: 380, seesaw: 90, house_front: 400, tree: 90, mirror: 110, plant: 60, chair: 66, lamp: 50, gift: 66, bag: 74, laptop: 100,
    water_jar: 66, boat: 390, bus: 560, pickup: 430, truck: 620, ambulance: 520, plane: 300, bicycle: 250, fire: 170, camel: 330, donkey: 200, sheep: 120, cow: 300, cat: 74, puppies: 130, baby: 110, cradle: 150, wheelchair: 140, medicine: 110, honey: 44, tray: 140, bread: 56, dates: 50, basket: 84, envelope: 90, photo: 86, scroll: 100, flowers: 50, cloak: 116, censer: 44, handbag: 72, ring: 60, purse: 84, oil_lamp: 60, well: 200, tent: 640, palm: 120, shovel: 80, crate: 140, firewood: 150, monitor: 120, stretcher: 280, microphone: 90 }[p.kind] ?? 70;
  const feet = p.y < 40 && !(p.kind === 'camel' && p.state > 0.4) && (p.look === 'form' ? [46, [-113, 113]] : FEET[p.kind]), flat = ['clock', 'frame', 'window', 'lantern', 'cloud', 'sun', 'moon', 'heart', 'circles', 'balloon', 'lightbulb', 'prayer_rug'].includes(p.kind), hgt = clamp(1 - p.y / 500); if (feet) { shadow(g, X, y0, wide * k * 0.92, wide * k * 0.045 + 3, 0.42); for (const f of feet[1]) shadow(g, X + f * 1.862 * k * p.dir, y0 + 1, feet[0] * k, feet[0] * k * 0.2, 0.62); }
  else if (!(p.kind === 'clock' || p.kind === 'frame' || p.kind === 'window')) shadow(g, X - L.bal * p.y * 0.12, p.y > 90 && p.y < 260 && !flat ? Y : y0, wide * k * (flat ? 0.8 : 1), wide * k * 0.13 + 3, (flat ? 0.3 : 0.6) * (p.y > 90 && !flat && !(OPEN && p.y >= 260) ? 0.7 : hgt));
  else { g.globalAlpha = p.alpha * 0.4; shadow(g, X + 10 * k, Y - 58 * k, 82 * k, 84 * k, 0.8); g.globalAlpha = p.alpha; }
  // an open door shows the hour outside; seen from the street or the yard it shows a dim room, lit by a lamp at night
  if (p.kind === 'door' && p.look !== 'old' && p.state > 0.01) { let col = [0, 0, 0], a = 0; for (const [m, w] of W) { col = addL(col, L3(mixc(MOOD[m].hor, MOOD[m].win, 0.5)), w); a += w * (0.45 + MOOD[m].winA * 0.6); } if (!S.def.indoor) { col = L3(mixc('#33241B', '#A9682F', L.dark)); a = 0.12 + 0.5 * L.dark; } a = clamp(a); const o = clamp(p.state * 1.2), q = g.createLinearGradient(0, Y - 610 * k, 0, Y); q.addColorStop(0, css(col.map((c) => c * (0.35 + 0.55 * a)))); q.addColorStop(1, css(col.map((c) => c * (0.5 + 0.5 * a)))); g.fillStyle = q; g.fillRect(X - 125 * k, Y - 612 * k, 250 * k, 612 * k);
    g.globalCompositeOperation = 'screen'; const f = g.createLinearGradient(0, Y, 0, Y + 210 * k); f.addColorStop(0, css(col, 0.55 * o * a)); f.addColorStop(1, css(col, 0)); g.fillStyle = f; g.beginPath(); g.moveTo(X - 124 * k, Y); g.lineTo(X + 124 * k, Y); g.lineTo(X + 270 * k, Y + 210 * k); g.lineTo(X - 200 * k, Y + 210 * k); g.fill(); g.globalCompositeOperation = 'source-over'; K.glow(g, X, Y - 300 * k, 520 * k, css2hex(col), 0.34 * o * a); }
  const sp = sprite(K, p.kind, K.st(p), v.tau, k, L, { y: p.y, look: p.look }); g.translate(X, Y); g.scale(p.dir < 0 ? -1 : 1, 1); if (blurred(g, sp.c, sp.x0 * k, sp.y0 * k, sp.w * k, sp.h * k, blurPx)) g.restore(); else { g.scale(k, k); if (blurPx > 1.3) g.filter = `blur(${blurPx.toFixed(1)}px)`; g.drawImage(sp.c, sp.x0, sp.y0, sp.w, sp.h); g.restore(); }
  if (HEAD[p.kind] && p.state > 0.03) headlights(g, X, Y, k, p, v.tau, L.dark);
  const q = lampOf(p); if (q && q[3] > 0.03) { const fl = 0.93 + 0.07 * K.n1(v.tau * 6, p.id.charCodeAt(0)); K.glow(g, X, C.Y(p.y + q[0], p.depth), q[1] * 0.62 * C.k(p.depth), q[2], q[3] * 0.72 * fl * (0.35 + 0.65 * L.dark) * p.alpha); }
}
// headlights: a cone of light in front of the car, its pool on the road; the ambulance adds its blue lamps, which flash in turn as in the drawing
const HEAD = { car: [228, -84], truck: [290, -110], bus: [301, -102], pickup: [235, -98], ambulance: [273, -106] };
function headlights(g, X, Y, k, p, tau, dark) {
  const f = 1.862 * k, D = p.dir < 0 ? -1 : 1, a = clamp(p.state) * dark * p.alpha * (p.kind === 'ambulance' ? 0.6 : 1), x = X + HEAD[p.kind][0] * f * D, y = Y + HEAD[p.kind][1] * f; g.save(); g.globalCompositeOperation = 'screen'; g.filter = `blur(${(7 * k).toFixed(1)}px)`;
  const q = g.createLinearGradient(x, 0, x + D * 620 * k, 0); q.addColorStop(0, rgba('#ffe9b0', 0.62 * a)); q.addColorStop(0.35, rgba('#ffe0a0', 0.24 * a)); q.addColorStop(1, 'rgba(255,220,150,0)'); g.fillStyle = q; g.beginPath(); g.moveTo(x, y - 14 * k); g.lineTo(x + D * 620 * k, y - 120 * k); g.lineTo(x + D * 620 * k, Y + 60 * k); g.lineTo(x, y + 16 * k); g.fill(); g.restore();
  K.glow(g, x, y, 90 * k, '#fff0c0', 0.9 * a); K.glow(g, x + D * 330 * k, Y + 14 * k, 340 * k, '#ffdf9c', 0.5 * a, 'screen', 0.2);
  if (p.kind === 'ambulance') for (const i of [0, 1]) K.glow(g, X + (20 + 40 * i) * f * D, Y - 286 * f, 380 * k, '#4f9dff', 0.75 * clamp(Math.sin(tau * 10.5 + i * Math.PI) * 2.2) * clamp(p.state) * (0.3 + 0.7 * dark) * p.alpha);
}
const css2hex = (c) => '#' + c.map((q) => clamp(Math.round(q * 255), 0, 255).toString(16).padStart(2, '0')).join('');

// ---------------------------------------------------------------- shafts of light: one soft sprite, tinted, laid between two points
let BEAM = null; const TINT = new Map();
function beam(g, a, b, w0, w1, col, al, tau) {
  if (al < 0.02) return; if (!BEAM) { const c = cv(128, 256), x = c.getContext('2d'), im = x.createImageData(128, 256); for (let j = 0; j < 256; j++) for (let i = 0; i < 128; i++) { const u = j / 255, hw = lerp(0.17, 0.46, u), e = Math.abs(i / 127 - 0.5) / hw, s = clamp((1 - e) * 1.55), o = (j * 128 + i) * 4; im.data[o] = im.data[o + 1] = im.data[o + 2] = 255; im.data[o + 3] = 255 * s * s * (3 - 2 * s) * Math.min(1, u * 9 + 0.25) * (1 - u) ** 0.85; } x.putImageData(im, 0, 0); BEAM = c; }
  let t = TINT.get(col); if (!t) { t = cv(128, 256); const x = t.getContext('2d'); x.drawImage(BEAM, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, 128, 256); TINT.set(col, t); if (TINT.size > 40) TINT.delete(TINT.keys().next().value); }
  const dx = b[0] - a[0], dy = b[1] - a[1], W2 = w1 / 0.92, n = Math.hypot(dx, dy) || 1; g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = clamp(al * (0.93 + 0.07 * Math.sin(tau * 0.7))); g.setTransform(W2 / 128, 0, dx / 256, dy / 256, a[0] - W2 / 2, a[1]); g.drawImage(t, 0, 0); g.restore();
  g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = col; for (let i = 0; i < 20; i++) { const u = (K.rnd(i, 7) + tau * 0.012 * (0.5 + K.rnd(i, 8))) % 1, s = (K.rnd(i, 9) - 0.5) * lerp(w0, w1, u) * 0.8 + Math.sin(tau * 0.4 + i) * 12; g.globalAlpha = al * 1.3 * Math.sin(u * Math.PI) * (0.35 + 0.65 * K.n1(tau * 0.7 + i, 4)); g.beginPath(); g.arc(a[0] + dx * u + s, a[1] + dy * u, 1.4 + 2.2 * K.rnd(i, 5), 0, TAU); g.fill(); } g.restore();
}

export default {
  sets: Object.keys(ALL),
  LOOK: { accent: '#ffb866', ink: '#fff4e2', plate: 'rgba(24,14,22,0.68)', call: '#ffe2ab', mote: '#ffe3b0', bird: '#2a2733', sweep: '#0d0a11', cover: '#0e0a12', good: '#b5dc9c', bad: '#ff8f73' },
  CAP: { ink: '#fff4e2', key: '#ffc470', plate: 'rgba(16,10,17,0.56)', radius: 28 },
  POST: { grain: 0.05, vignette: 0.5 },
  capPlate(x, cx, cy, w, h, a) { x.save(); x.globalAlpha *= a; const g = x.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0); g.addColorStop(0, 'rgba(16,10,17,0.3)'); g.addColorStop(0.16, 'rgba(16,10,17,0.62)'); g.addColorStop(0.84, 'rgba(16,10,17,0.62)'); g.addColorStop(1, 'rgba(16,10,17,0.3)'); x.fillStyle = g; x.beginPath(); x.roundRect(cx - w / 2, cy - h / 2, w, h, 28); x.fill(); x.restore(); },
  // the look of a prop that only its storyboard tells: `look` "iron" of a door, `text` (a number) of a contract; a tray with a `state` shows that much
  // food (without one it is full, as always); in the stories
  // (clips e, m, r, t, s, j + number) a glass that is at state 1 at some moment holds milk; the older films keep their water, and the car of the street its old form
  // tidy: the street of the reels without its near post
  // OPEN (variant {"open": true} on the first scene, for the whole film): the floor shadow of a thing hung high fades with its height
  async init(k, D, SC) { K = k; const story = /^[emrtsj]\d/.test(D.id); tidy = story; OPEN = D.scenes.some((s) => s.variant?.open); if (D.id[0] === 'j' && WIDE) { const all = D.scenes.flatMap((s) => s.props || []); const has = (k, l) => all.some((q) => q.kind === k && (!l || q.look === l)); CAB.wild = has('car', 'taxi') ? 1 : has('truck') ? 2 : 0; CAB.two = CAB.wild === 1 || !CAB.wild && !has('bus'); CAB.sign = CAB.wild === 1; AGE.old = D.scenes.some((s) => s.set === 'castle'); CAB.col = CAB.wild === 2 ? ['#dcd6c8', '#c9c1b2'] : all.some((q) => q.look === 'taxi') ? ['#e2b53e', '#cf9a24'] : all.some((q) => q.kind === 'bus') ? null : ['#d9d6cc', '#b9b4a8']; } SC.forEach((S, i) => { for (const p of D.scenes[i].props || []) { const q = S.props[p.id]; q.look = p.kind === 'door' || p.kind === 'book' ? p.look : p.kind === 'contract' && p.text ? 'sheet:' + p.text : (p.kind === 'car' || p.kind === 'truck') && WIDE ? p.look : p.kind === 'car' && story && S.set !== 'street' ? 'form' : p.kind === 'lantern' && D.id[0] === 'j' && (p.y || 0) < 130 ? 'stand' : p.kind === 'tray' && p.state != null ? 'dish' : p.kind === 'glass' && story && q.st.some(([, s]) => s === 1) ? 'milk' : undefined; } }); },
  project(v, x, y, d) { const C = camera(v); return { x: C.X(x, d), y: C.Y(y, d), k: C.k(d) }; },
  draw(g, SC, v) {
    for (const p of v.props) p.look = v.S.props[p.id].look;
    const V = K.V, S = getSet(v.set === 'old_room' && v.variant.plain || v.set === 'desert' && v.variant.bare ? v.set + '~' : v.set), C = camera(v), W = weights(v.mood), foc = focusFn(v, C), F = S.def.floor.far, M0 = MOOD[W[0][0]], items = []; g.fillStyle = '#0b080d'; g.fillRect(V.x0, V.y0, V.w, V.h);
    const add = (d, f) => items.push([d, items.length, f]);
    for (const p of S.def.planes) if (!p.twin || !v.props.some((q) => q.kind === p.twin && !q.holder)) add(p.d, () => drawPlane(g, S, p, C, W, foc, v)); add(F - 0.001, () => drawFloor(g, S, C, W, foc)); if (S.def.live) add(Math.min(F - 0.002, S.def.live.name === 'sea' ? 3.45 : 2.3), () => S.def.live(g, C, v, M0, K)); for (const [d, f] of S.def.lives || []) add(d, () => f(g, C, v, M0, K)); S.now = S.def.flash?.(v, M0) || [];
    const tf = (X, Y, d) => { const [r, tx, ty] = C.tf(d); return [X * r + tx, Y * r + ty, r]; };
    for (const [m, w] of W) { const M = MOOD[m];
      for (const [x0, y0, x1, y1, w0, w1, d, col, a] of S.def.beams?.(M) || []) add(d, () => { const p = tf(x0, y0, 2.9), q = tf(x1, y1, 0.4); beam(g, p, q, w0 * p[2], w1 * q[2], col, a * w * Math.min(1.1, v.light), v.tau); });
      for (const [X, Y, d, r, col, a, fl] of S.def.glows?.(M) || []) if (a > 0.02) add(d - 0.01, () => { const p = tf(X, Y, d); K.glow(g, p[0], p[1], r * p[2], col, a * w * Math.min(1.15, v.light) * (fl ? 0.92 + 0.08 * K.n1(v.tau * 5, X) : 1)); }); }
    const span = WIDE ? 3900 : 2300, left = WIDE ? 1410 : 610; if (S.def.walk && v.extras) for (let i = 0; i < Math.min(4, v.extras); i++) { const d = lerp(S.def.walk[0], S.def.walk[1], i / 3), dir = i % 2 ? -1 : 1, sp = 52 + 9 * i, x = ((((K.rnd(i, 61) * span + dir * v.tau * sp) % span) + span) % span) - left, ph = (v.tau * sp) / 34, a = { id: 'x' + i, kind: ['man', 'woman', 'man', 'elder'][i], look: 1 + ((i * 2 + 1) % 4), ks: 1, h: 540, seed: i * 2.1, x, depth: d, dir, flip: dir, walking: 1, run: 0, phase: ph, sit: 0, pose: walkPose(idlePose(v.tau, i), ph, 1, 0), alpha: 1, held: [] }; add(d, () => drawActor(g, S, v, a, C, W, foc(d), v.tau, true)); }
    for (const p of v.props) if (!p.holder) add(p.depth + (BACK.has(p.kind) || v.actors.some((a) => p.y > 200 && Math.abs(p.depth - a.depth - 0.01) < 1e-6 && Math.abs(p.x - a.x) < 90) ? 0.06 : -0.02), () => drawProp(g, S, v, p, C, W, foc(p.depth)));
    // pools of lamp light on the floor, under everything that stands there
    for (const p of v.props) { const q = lampOf(p); if (q && q[3] > 0.05 && q[1] > 300) { const h = p.holder && v.byId[p.holder]; add(p.depth + 0.4, () => { const k = C.k(p.depth); K.glow(g, C.X(h ? h.x + h.dir * 50 : p.x, p.depth), C.Y(0, p.depth) + 8, q[1] * 0.9 * k, q[2], 0.42 * q[3] * clamp(1.3 - lum(S.def.indoor ? M0.ambI : M0.ambO) * 1.6, 0.15, 1), 'screen', 0.24); }); } }
    for (const b of v.actors) { const hug = hugOf(v, b), a = hug ? { ...b, hug, still: 1, part: hug[2] ? 0 : 'body' } : b; if (a.part) add(a.depth - 0.01, () => drawActor(g, S, v, { ...a, part: 'arm' }, C, W, foc(a.depth), v.tau)); add(a.lie > 0.004 ? lerp(a.depth, bedOf(S, v, a).d, a.lie) : a.depth, () => drawActor(g, S, v, a, C, W, foc(a.depth), v.tau)); }
    items.sort((a, b) => b[0] - a[0] || a[1] - b[1]); for (const i of items) i[2](); S.def.over?.(g, C, v, M0, K);
    if (v.light < 0.985) { const c = clamp(v.light); g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = css([lerp(0.17, 1, c), lerp(0.17, 1, c), lerp(0.25, 1, c)]); g.fillRect(V.x0, V.y0, V.w, V.h); g.restore(); } else if (v.light > 1.02) K.glow(g, 540, 640, WIDE ? 1500 : 1100, M0.win, (v.light - 1) * 0.6);
    if (WIDE) { const q = g.createLinearGradient(0, 1130, 0, 1380); q.addColorStop(0, 'rgba(10,6,11,0)'); q.addColorStop(1, 'rgba(10,6,11,0.42)'); g.fillStyle = q; g.fillRect(V.x0, 1130, V.w, 250); return; }
    const q = g.createLinearGradient(0, 1230, 0, 1920); q.addColorStop(0, 'rgba(10,6,11,0)'); q.addColorStop(0.35, 'rgba(10,6,11,0.3)'); q.addColorStop(1, 'rgba(10,6,11,0.8)'); g.fillStyle = q; g.fillRect(0, 1230, 1080, 690);
  },
};
