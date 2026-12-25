// Cinematic backend «shadow_play»: jointed cut-leather puppets and cut-paper places on a lamp-lit cloth
// (contract: docs/podcast_reels/CINEMATIC_ENGINE.md). Everything is painted as pale or dyed hide (what the panel lets
// through) and multiplied by one light, the lamp behind the cloth; so every place works in every mood by changing the lamp.
// Order of a frame: lamp -> places (far to near) x lamp -> windows and lamps lit -> rods, puppets, props x lamp ->
// one blurred silhouette very near -> the weave of the cloth -> the carved stage front.
// draw() is a pure function of v: offscreen canvases are scratch or finished textures only.
import { TAU, clamp, lerp, hash, noise1, rng, rgb, mix, P, cr, rr, dot, row, star, diamond, almond, arch, poly, cv, Pen, LN, QN, hide } from './style_shadow_lib.js';
import { drawPerson, rodPoints } from './style_shadow_people.js';
import { TRAIN, heap, drape } from './style_shadow_cloak.js';
import { drawProp, drawRope, EMIT } from './style_shadow_props.js';
import { OBJECT_BOX } from '../podcast_world.js';
import { SETS } from './style_shadow_sets.js';
import { dress } from './style_shadow_wide.js';
import { PLACES } from './style_shadow_places.js';
import { PIT } from './style_shadow_pit.js';
import { idlePose, walkPose, hands, keyed } from '../puppet.js';
import { VIEW } from './core.js';
if (VIEW.wide) dress(SETS);
Object.assign(SETS, PLACES, PIT);

// The cloth, in stage coordinates: x X..X1, y Y..YB. Portrait: 1080 x 1500, the carved front is below it. Wide (a desktop film):
// it fills the window, and a slim carved frame stands before its four edges.
const WD = VIEW.wide, X = VIEW.x0, Y = VIEW.y0, W = VIEW.w, SH = WD ? VIEW.h : 1500, X1 = X + W, YB = Y + SH, VCY = 760, PITCH = 12, ZMIN = 0.72;
let K, SCN = [], OPEN = false, LC, LG, LA, AG, LAY, YG, LIT, IG, SM, SG, EM, EG, BL, BG, CLOTH, BAND, VAL, POST, SKY;
const ctxOf = (c) => c.getContext('2d');

// ---------------------------------------------------------------- the lamp, by mood: five tones from the heart of the light to its edge
const MOOD = {
  day: { s: ['#FFF6DC', '#FFDFA6', '#F2BB72', '#BC7A40', '#643619'], c: [600, 540], r: 1400, f: 0.03, sun: [800, 330, 74, '#FFFAE2', 0.97] },
  warm: { s: ['#FFDDA0', '#F9B25A', '#CC7630', '#6E3012', '#321307'], c: [540, 640], r: 1180, f: 0.06, sun: [780, 640, 84, '#FFF0C8', 0.8] },
  dusk: { s: ['#FFD3A0', '#F59D6E', '#BE5F58', '#5E2C4C', '#271126'], c: [330, 760], r: 1240, f: 0.045, sun: [280, 720, 96, '#FFE3B4', 0.9] },
  dawn: { s: ['#FFF1CE', '#FFCF9C', '#EE9C86', '#985872', '#3E2546'], c: [760, 780], r: 1330, f: 0.025, sun: [770, 740, 90, '#FFF6DC', 0.95] },
  night: { s: ['#D6E6FA', '#8FB0DE', '#4668AC', '#1C2E64', '#0A122C'], c: [700, 430], r: 1240, f: 0.018, sun: [770, 300, 62, '#F6FAFF', 0.95] },
  dim: { s: ['#EDB06C', '#B06E34', '#653516', '#2E150A', '#120804'], c: [540, 720], r: 980, f: 0.08, sun: [540, 700, 60, '#FFD9A0', 0.25] },
  cold: { s: ['#F6FAFC', '#C9DAE6', '#83A0B8', '#3A5168', '#17212E'], c: [520, 560], r: 1250, f: 0.012, sun: [700, 360, 58, '#FFFFFF', 0.45] },
  gray: { s: ['#EEEBE5', '#C6C2BB', '#8B8782', '#45423F', '#1C1A19'], c: [540, 580], r: 1220, f: 0.015, sun: [640, 400, 60, '#FFFFFF', 0.12] },
};
// in a wide window the light is an ellipse (sx, sy stretch it) and the sun or the moon stands where the wide sky is open
if (WD) for (const [k, c, sun, r] of [['day', [560, 640], [1130, 455, 74, '#FFDF98']], ['warm', [540, 740], [1060, 700], 1240], ['dusk', [250, 800], [130, 760]], ['dawn', [860, 820], [980, 790]], ['night', [740, 570], [1120, 470], 1420], ['dim', [540, 780], [540, 760], 1180], ['cold', [530, 660], [1080, 480], 1360], ['gray', [540, 680], [1080, 520]]]) { const M = MOOD[k]; M.c = c; M.sun = [...sun, ...M.sun.slice(sun.length)]; if (r) M.r = r; }
const LSX = WD ? 1.5 : 1, LSY = WD ? 0.95 : 1.1;
const MK = Object.keys(MOOD), HIGH = { day: 1, night: 1, cold: 1, gray: 1 };      // (set.sun = [where it stands high, where it stands low])
function lamp(v) {
  const set = SETS[v.set] || {}, m = v.mood; let sum = 0; for (const k of MK) sum += m[k] || 0;
  const w = MK.map((k) => (sum > 0 ? (m[k] || 0) / sum : k === 'warm' ? 1 : 0)), mixN = (f) => MK.reduce((a, k, i) => a + w[i] * f(MOOD[k]), 0);
  const s = [0, 1, 2, 3, 4].map((i) => [0, 1, 2].map((c) => mixN((M) => rgb(M.s[i])[c]))), fl = mixN((M) => M.f), sun = [0, 1, 2, 4].map((i) => mixN((M) => M.sun[i])), sc = [0, 1, 2].map((c) => mixN((M) => rgb(M.sun[3])[c]));
  if ((WD || set.own) && set.sun) for (const i of [0, 1]) sun[i] = MK.reduce((a, k, j) => a + w[j] * set.sun[HIGH[k] ? 0 : 1][i], 0);
  let cx = mixN((M) => M.c[0]), cy = mixN((M) => M.c[1]), r = mixN((M) => M.r), lev = v.light;
  if (!set.sky) { cx = lerp(cx, 540, 0.65); cy = lerp(cy, WD ? 720 : 620, 0.65); } if (set.pool) { cx = 540; cy = WD ? 780 : 700; r *= 0.8; }
  // the lamp breathes (an oil lamp more than the moon), and at a `light` transition it gutters out and another one is lit
  lev *= 1 + fl * (0.7 * noise1(v.tau * 5.1, 11) + 0.4 * noise1(v.tau * 12.7, 12)); cx += fl * 130 * noise1(v.tau * 3.1, 14); cy += fl * 90 * noise1(v.tau * 3.7, 15);
  let spark = 0; const S = v.S, next = SCN[S.i + 1];
  if (next && next.transition === 'light' && v.t > S.t1) { const u = clamp((v.t - S.t1) / 0.5); r *= lerp(1, 0.16, u ** 0.8); lev *= 1 - 0.3 * u * Math.max(0, Math.sin(u * 31)); spark = 0.5 * u; }
  if (S.transition === 'light' && S.i > 0 && v.t < S.t0 + 1.5) { const u = clamp((v.t - S.t0 - 0.5) / 0.95), e = 1 - (1 - u) ** 3; r *= lerp(0.14, 1, e) * (1 + 0.05 * Math.sin(u * 26) * (1 - u)); lev *= 1 - 0.34 * (1 - u) * Math.max(0, Math.sin(u * 40)); spark = 1 - u; }
  const dark = clamp((m.night || 0) + 0.95 * (m.dim || 0) + 0.8 * (m.dusk || 0) + 0.45 * (m.dawn || 0) + 0.6 * (m.warm || 0) + 0.5 * (m.cold || 0) + 0.42 * (m.gray || 0) + 0.2 * (m.day || 0) + 0.4 * clamp(1 - v.light));
  return { s, cx, cy, r: r * (0.62 + 0.38 * Math.min(1, lev)), lev, sun, sc, spark, dark, own: WD || !!set.own, burn: clamp((v.light - 0.25) / 0.35), sky: !!set.sky, stars: set.sky ? clamp((m.night || 0) + 0.35 * (m.dim || 0)) : 0, out: clamp(1.15 - v.light), spill: s[1].map(Math.round).join(',') };
}
const css = (c, k = 1) => `rgb(${c.map((x) => Math.round(clamp(x * Math.min(1, k) + Math.max(0, k - 1) * 90, 0, 255))).join(',')})`;
function paintLamp(v, L) {
  const g = LG, k = 0.5, px = (540 - v.cam.x) * v.cam.z * 0.24 + v.cam.side * 60, py = (v.cam.y - 330) * v.cam.z * 0.24, zz = v.cam.z ** 0.4;
  g.setTransform(k, 0, 0, k, -X * k, -Y * k); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; const lv = Math.max(0, L.lev) ** (L.lev < 1 ? 0.7 : 0.9);
  g.save(); g.translate(L.cx + px * 0.6, L.cy + py * 0.6); g.scale(LSX, LSY); const q = g.createRadialGradient(0, 0, 0, 0, 0, L.r); L.s.forEach((c, i) => q.addColorStop([0, 0.27, 0.58, 0.86, 1][i], css(c, lv))); g.fillStyle = q; g.fillRect(-2600, -2600, 5200, 5200); g.restore();
  if (L.sky) {
    const [sx, sy, sr, sa] = L.sun, x = sx + px, y = sy + py, r = sr * zz, col = L.sc.map(Math.round).join(',');
    if (L.own) { K.glow(g, x, y, r * 4.6, mixRGB(L.sc), 0.5 * sa * lv); L.body = { x, y, r, a: sa * clamp(lv), col, px, py, lv }; }
    else {
    for (let i = 0; i < 70 && L.stars > 0.02; i++) { const a = L.stars * lv * (0.35 + 0.65 * (0.5 + 0.5 * noise1(v.tau * 1.3 + i * 7, 3))), ax = hash(i, 1) * 1200 - 60 + px * 0.8, ay = hash(i, 2) * (i % 5 ? 760 : 700) + py * 0.8; g.fillStyle = `rgba(240,247,255,${a})`; g.beginPath(); if (i % 5) g.arc(ax, ay, 1.6 + 2 * hash(i, 3), 0, TAU); else star(g, ax, ay, 9, 3, 8, 0); g.fill(); }
    g.globalCompositeOperation = 'screen'; K.glow(g, x, y, r * 4.6, mixRGB(L.sc), 0.5 * sa * lv); g.globalCompositeOperation = 'source-over'; g.fillStyle = `rgba(${col},${sa * clamp(lv)})`; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
    g.strokeStyle = `rgba(${L.s[2].map(Math.round).join(',')},${0.5 * sa * clamp(lv)})`; g.lineWidth = 3; for (const q of [r + 1, r + 13]) { g.beginPath(); g.arc(x, y, q, 0, TAU); g.stroke(); }
    }
  }
  if (L.spark > 0.01) K.glow(g, L.cx + px * 0.6, L.cy + py * 0.6, 130, '#ffd48a', 0.9 * L.spark);
  // the puppets touch the cloth: a little more light comes through them than through the places behind
  AG.setTransform(1, 0, 0, 1, 0, 0); AG.globalCompositeOperation = 'source-over'; AG.globalAlpha = 1; AG.drawImage(LC, 0, 0); AG.globalCompositeOperation = 'screen'; const lift = L.s[1].map((c) => Math.round((c * 0.5 + 118) * 0.24 * clamp(lv + 0.12))); AG.fillStyle = `rgb(${lift.join(',')})`; AG.fillRect(0, 0, W / 2, SH / 2); AG.globalCompositeOperation = 'source-over';
}
const mixRGB = (c) => '#' + c.map((x) => Math.round(clamp(x, 0, 255)).toString(16).padStart(2, '0')).join('');

// ---------------------------------------------------------------- camera
// a wide frame that must hold two people very far apart would show the ends of the paper: the camera stops at ZMIN
const near = (v) => (WD && v.cam.z < ZMIN ? { ...v, cam: { ...v.cam, z: ZMIN } } : v);
function project(v0, x, y, depth = 0) { const v = near(v0), k = v.cam.z / (1 + depth * 0.16); return { x: 540 + (x - v.cam.x) * k + v.cam.side * depth * 40, y: VCY + (v.cam.y - y) * k - (depth > 0 ? depth * (26 + PITCH * (v.cam.pitch || 0)) * v.cam.z : 0), k }; }
const at = (g, v, d) => { const o = project(v, 0, 0, d); g.setTransform(o.k, 0, 0, o.k, o.x, o.y); return o; };
// (OPEN, scene variant {"open": true} anywhere in a film: what stands very near stays at the edges of the frame, wherever the camera goes)
const nearK = (v) => { const z = v.cam.z ** 1.35, k = OPEN ? Math.max(1, z) : z, x = 540 - (540 + (v.cam.x - 540) * 1.25) * k - v.cam.side * 90, c = 540 - 540 * k, r = 520 * (k - 1) + 20; return [k, 0, 0, k, OPEN ? clamp(x, c - r, c + r) : x, VCY + v.cam.y * k * 1.02]; };

// ---------------------------------------------------------------- places: finished textures, built the first time a set is seen
const CACHE = new Map();
// what a layer of depth d must cover, [left, width, height above its floor], for every camera
function reach(d) { const f = 1 + 0.16 * d; if (!WD) { const half = (610 + 40 * d) * f + 360; return [540 - half, 2 * half, 1240 + 150 * d]; } const x0 = 300 - (960 / ZMIN) * f - 48 * d * f; return [x0, 1200 + 960 * f + 68 * d * f - x0, 1200 + 70 * d]; }
// where a texture (q px per world px, its corner at x0, y0) has something on it: one world box [x0, y0, x1, y1] per group of
// columns, so that empty cloth is never painted. holes: the openings of a solid wall instead.
function spans(c, q, x0, y0, holes = false, rows = !WD) {
  const { width: w, height: h } = c, a = ctxOf(c).getImageData(0, 0, w, h).data, out = [], gap = holes ? 12 : 24, m = holes ? 18 : 4; let r = null;
  for (let x = 0; x < w; x++) {
    let lo = -1, hi = -1; for (let y = 0, i = x * 4 + 3; y < h; y++, i += w * 4) if (holes ? a[i] < 60 : a[i]) { if (lo < 0) lo = y; hi = y; } if (lo < 0) continue;
    if (r && x - r[2] <= gap) { r[1] = Math.min(r[1], lo); r[2] = x; r[3] = Math.max(r[3], hi); } else out.push(r = [x, lo, x, hi]);
  }
  if (rows && out.length) return [[-1e5, y0 + (Math.min(...out.map((b) => b[1])) - m) / q, 1e5, y0 + (Math.max(...out.map((b) => b[3])) + 1 + m) / q]];      // (portrait: whole rows, so that the rounding of the pixels never moves)
  return out.map((b) => [x0 + (b[0] - m) / q, y0 + (b[1] - m) / q, x0 + (b[2] + 1 + m) / q, y0 + (b[3] + 1 + m) / q]);
}
// a small map of what covers the sky
function maskOf(c, q, x, y) { const s = 0.5, w = Math.ceil(c.width * s), h = Math.ceil(c.height * s), d = cv(w, h), g = ctxOf(d); g.drawImage(c, 0, 0, w, h); const p = g.getImageData(0, 0, w, h).data, a = new Uint8Array(w * h); for (let i = 0; i < a.length; i++) a[i] = p[i * 4 + 3]; return { a, w, h, x, y, q: q * s }; }
const hullOf = (list) => list.reduce((a, b) => [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])]);
// a finished texture: {c, x, y, w, h}. In a wide film only the painted part is kept (the paper is much longer there).
function plate(c, q, x0, top, w, h, on, whole = !WD) {
  if (whole || !on.length) return { c, x: x0, y: -top, w, h }; const b = hullOf(on), px = Math.max(0, Math.floor((b[0] - x0) * q)), py = Math.max(0, Math.floor((b[1] + top) * q)), W2 = Math.min(c.width, Math.ceil((b[2] - x0) * q)) - px, H2 = Math.min(c.height, Math.ceil((b[3] + top) * q)) - py;
  const d = cv(W2, H2); ctxOf(d).drawImage(c, -px, -py); return { c: d, x: x0 + px / q, y: py / q - top, w: W2 / q, h: H2 / q };
}
const put = (g, T) => g.drawImage(T.c, T.x, T.y, T.w, T.h);
function built(name) {
  if (CACHE.has(name)) { const b = CACHE.get(name); CACHE.delete(name); CACHE.set(name, b); return b; }
  const set = SETS[name], out = { layers: [], fore: null }, old = !WD && !set.own;      // (old: the first 17 places in the portrait, whose pixels never move)
  for (const l of set.layers) {
    // (wide: the places behind go on down to where the ground begins)
    const [x0, w, top] = reach(l.d), h = top + 30 + (!old ? 115 * Math.max(0, l.d - (set.ground.da ?? 2.2)) : 0), q = l.q || (l.d < 1.3 ? 1.2 : l.d < 3.2 ? 0.95 : 0.7);
    const c = cv(w * q, h * q), g = ctxOf(c), e = cv(w * 0.4, h * 0.4), eg = ctxOf(e); for (const [a, s] of [[g, q], [eg, 0.4]]) a.setTransform(s, 0, 0, s, -x0 * s, top * s);
    const pen = new Pen(g, l.u, 'set', eg); let used = false; const lit = pen.lit.bind(pen); pen.lit = (...a) => { used = true; return lit(...a); }; l.paint(pen);
    const soft = (src, s, px) => { const d = cv(w * s, h * s), x = ctxOf(d); x.filter = `blur(${px * s}px)`; x.drawImage(src, 0, 0, w * s, h * s); return d; };
    let em = null; if (used) { em = cv(w * 0.4, h * 0.4); const x = ctxOf(em); x.filter = 'blur(9px)'; x.globalAlpha = 0.9; x.drawImage(e, 0, 0); x.filter = 'blur(1px)'; x.globalAlpha = 1; x.drawImage(e, 0, 0); }
    const b = soft(c, 0.4, 9 + l.d), on = spans(b, 0.4, x0, -top, false, old), P2 = (t, s) => plate(t, s, x0, top, w, h, on, old), glow = em && spans(em, 0.4, x0, -top, false, old);
    const mask = !old && set.sky ? maskOf(b, 0.4, x0, -top) : null;
    out.layers.push({ d: l.d, on, mask, c: P2(l.d >= 2.6 ? soft(c, q, 0.5 + l.d * 0.32) : c, q), b: P2(b, 0.4), em: em && plate(em, 0.4, x0, top, w, h, glow, old), glow, holes: !old && l.solid ? spans(b, 0.4, x0, -top, true) : null });
  }
  if (set.fore) {
    const s = 0.42, [x0, y0, w, h] = WD ? [-1300, -1300, 3700, 1750] : [-410, -1350, 1900, 2100], a = cv(w * s, h * s), g = ctxOf(a); g.setTransform(s, 0, 0, s, -x0 * s, -y0 * s); set.fore(new Pen(g, 0, 'live')); const b = cv(w * s, h * s), x = ctxOf(b); x.filter = `blur(${15 * s}px)`; x.drawImage(a, 0, 0);
    const on = spans(b, s, x0, y0); out.fore = { ...plate(b, s, x0, -y0, w, h, on), on };
  }
  CACHE.set(name, out); while (CACHE.size > 4) CACHE.delete(CACHE.keys().next().value); return out;
}
// world boxes -> whole px on the cloth ([k, ox, oy] = scale and origin); fn draws inside one such box
const boxes = (k, ox, oy, list, m = 0) => { const out = []; for (const b of list) { const r = [Math.max(X, Math.floor(ox + b[0] * k) - m), Math.max(Y, Math.floor(oy + b[1] * k) - m), Math.min(X1, Math.ceil(ox + b[2] * k) + m), Math.min(YB, Math.ceil(oy + b[3] * k) + m)]; if (r[2] > r[0] && r[3] > r[1]) out.push(r); } return out; };
const within = (R, Q) => { const out = []; for (const a of R) for (const b of Q) { const r = [Math.max(a[0], b[0]), Math.max(a[1], b[1]), Math.min(a[2], b[2]), Math.min(a[3], b[3])]; if (r[2] > r[0] && r[3] > r[1]) out.push(r); } return out; };
function inBox(g, r, fn) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); if (r[0] > X || r[1] > Y || r[2] < X1 || r[3] < YB) { g.beginPath(); g.rect(r[0], r[1], r[2] - r[0], r[3] - r[1]); g.clip(); } fn(); g.restore(); }

// the ground: pale where it meets the place behind, darker towards us, with a cut edge
function edgePath(kind, y, s = 1) {
  const p = new Path2D(), a = WD ? -2720 : -2300, b = WD ? 3900 : 3400; p.moveTo(a, 1600); p.lineTo(a, y);
  if (kind === 'scallop' || kind === 'fringe') { const w = 40 * s; for (let x = a; x < b; x += w) kind === 'scallop' ? p.quadraticCurveTo(x + w / 2, y - 15 * s, x + w, y) : (p.lineTo(x + w * 0.2, y - 9 * s), p.lineTo(x + w * 0.5, y), p.lineTo(x + w * 0.8, y - 9 * s), p.lineTo(x + w, y)); }
  else if (kind === 'grass') for (let x = a; x < b; x += 15 * s) { const h = (12 + 22 * hash(Math.round(x), 4)) * s; p.lineTo(x + 5 * s, y - h); p.lineTo(x + 9 * s, y - 2); p.lineTo(x + 13 * s, y - h * 0.6); p.lineTo(x + 15 * s, y); }
  else if (kind === 'dune') for (let x = a; x < b; x += 420) { const h = 10 + 16 * hash(Math.round(x), 5); p.bezierCurveTo(x + 150, y - h, x + 250, y - h, x + 420, y); }
  else if (kind === 'stone') for (let x = a; x < b; x += 46 * s) { const h = (4 + 12 * hash(Math.round(x), 6)) * s; p.lineTo(x + 8 * s, y - h); p.lineTo(x + 34 * s, y - h * 0.8); p.lineTo(x + 46 * s, y); }
  p.lineTo(b, y); p.lineTo(b, 1600); p.closePath(); return p;
}
const OA = WD ? -1500 : -1100, OB = WD ? 2700 : 2200;
const ORN = {
  star: (q, y) => { for (let x = OA; x < OB; x += 60) { star(q, x, y, 13, 5.8); diamond(q, x + 30, y, 5, 9); } row(OA, OB, y - 26, 20).forEach((d) => dot(q, d[0], d[1], 2.6)); row(OA, OB, y + 26, 20).forEach((d) => dot(q, d[0], d[1], 2.6)); },
  almond: (q, y) => { for (let x = OA; x < OB; x += 46) { almond(q, x, y, 30, 6, 0.6); almond(q, x + 23, y, 30, 6, -0.6); } }, slab: (q, y) => { for (let x = OA; x < OB; x += 118) { q.rect(x, y - 24, 104, 3.4); q.rect(x + 52, y + 8, 104, 3.4); } },
  crack: (q, y) => { for (let x = OA; x < OB; x += 74) almond(q, x, y + 26 * hash(Math.round(x), 2), 54, 4.5, 0.7 * hash(Math.round(x), 3) - 0.35); }, bloom: (q, y) => { for (let x = OA; x < OB; x += 52) { almond(q, x, y, 34, 5.5, 1.2); almond(q, x + 18, y + 4, 30, 5, 1.95); } },
  shell: (q, y) => { for (let x = OA; x < OB; x += 88) for (let i = 0; i < 5; i++) { const a = -2.5 + i * 0.48; almond(q, x + Math.cos(a) * 11, y + Math.sin(a) * 11, 17, 3, a); } },
};
const ORNP = {}, FLOOR = rr(-4000, 20, 9000, 2000); let LIP = null;      // (LIP: the part of the ground that is nearer than the puppets)
function ground(g, v, G, tier) {
  if (tier === 'a') { const o = at(g, v, G.da ?? 2.2), e = G.edge === 'grass' ? 'grass' : G.edge === 'dune' ? 'dune' : 'flat', c = mix(G.a, '#fff6e6', 0.3), q = g.createLinearGradient(0, 0, 0, 560 / o.k); q.addColorStop(0, c); q.addColorStop(0.5, mix(G.a, '#2A1208', 0.1)); q.addColorStop(1, mix(G.a, '#2A1208', 0.5)); g.fillStyle = q; const p = ORNP['a' + e] ||= edgePath(e, 0, 0.7); g.fill(p); g.strokeStyle = 'rgba(40,18,8,0.55)'; g.lineWidth = 2.4; g.stroke(p); return; }
  const o = g.getTransform && (at(g, v, tier === 'b' ? 0 : -1.1), g.getTransform()), y = tier === 'b' ? 24 : 118, e = tier === 'b' ? G.edge : 'scallop', key = tier + e, p = ORNP[key] ||= edgePath(e, y), q = g.createLinearGradient(0, y, 0, y + 330); const c = tier === 'b' ? G.b : mix(G.b, '#1A0A04', 0.55); q.addColorStop(0, c); q.addColorStop(1, mix(c, '#150803', 0.7));
  g.fillStyle = q; g.fill(p); g.strokeStyle = 'rgba(24,9,4,0.9)'; g.lineWidth = 3; g.stroke(p); if (tier === 'b') LIP = [p, o]; const w = ORNP[tier + G.orn] ||= P((r) => (tier === 'b' ? ORN[G.orn] || ORN.star : ORN.star)(r, tier === 'b' ? y + 52 : y + 48)); g.save(); g.globalAlpha = tier === 'b' ? 0.5 : 0.3; g.fillStyle = '#F6CE8C'; g.fill(w); g.restore();
}

// things that lie on the floor in perspective, and the moving parts of a place
function helper(g, v, L, B) {
  const pt = (x, y, d) => { const q = project(v, x, y, d); return [q.x, q.y]; }, scr = () => g.setTransform(1, 0, 0, 1, 0, 0), quad = (x0, x1, d0, d1) => P((p) => poly(p, [pt(x0, 0, d0), pt(x1, 0, d0), pt(x1, 0, d1), pt(x0, 0, d1)]));
  const flatAt = (x, d, sy, fn) => { const q = project(v, x, 0, d); g.setTransform(q.k, 0, 0, q.k * sy, q.x, q.y); fn(); };
  const line = (a, b, w, c, al) => { scr(); g.globalAlpha = al; g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); g.globalAlpha = 1; }, da = (SETS[v.set].ground?.da ?? 2.2);
  const H = {
    tau: v.tau, t: v.t, lamp: L.dark, burn: L.burn, still: !!v.S?.still, v, pt, flat: flatAt, draw(fn) { scr(); fn(g); }, glow(x, y, r, c, a, sy = 1) { scr(); K.glow(g, x, y, r, c, a, 'screen', sy); },
    // still water: what stands on its far edge (layer i, foot on the line of depth d) upside down, in strips that waver. light = its lit windows
    mirror(i, d, h, a, light) {
      const l = B?.layers[i], T = l && (light ? l.em : l.b); if (!T) return; const o = project(v, 0, 0, d), k = o.k, f = 0.62, st = 9; scr(); g.globalAlpha = a;
      for (let y = 0; y < h; y += st) { const u = y / h, y0 = -(y + st) / k / f, sy = (y0 - T.y) * (T.c.height / T.h), sh = (st / k / f) * (T.c.height / T.h); if (sy < 0) break; g.globalAlpha = a * (1 - u * 0.75); g.save(); g.translate(0, 2 * (o.y + y) + st); g.scale(1, -1); g.drawImage(T.c, 0, sy, T.c.width, sh, o.x + T.x * k + (1 + 7 * u) * Math.sin(v.tau * 1.7 + y * 0.16), o.y + y, T.w * k, st + 1); g.restore(); } g.globalAlpha = 1;
    },
    at(d, fn, u = d > 1 ? 0.12 : 0) { g.save(); at(g, v, d); const p = new Pen(g, u, 'live'); fn(p); g.restore(); },
    // light in something that moves behind the layers (d = its depth); hide = what of it stands before the lights painted so far
    lights(d, fn, hide) { if (!B || L.dark <= 0.06) return; const o = project(v, 0, 0, d), set = (m, f) => { EG.setTransform(o.k / 3, 0, 0, o.k / 3, (o.x - X) / 3, (o.y - Y) / 3); EG.globalAlpha = 1; EG.globalCompositeOperation = m; f(EG); }; if (hide) set('destination-out', hide); set('lighter', fn); H.lit = 1; },
    // a moving piece that hides the lit windows behind it
    shade(d, path) { if (L.dark <= 0.06) return; const o = project(v, 0, 0, d); EG.setTransform(o.k / 3, 0, 0, o.k / 3, (o.x - X) / 3, (o.y - Y) / 3); EG.globalAlpha = 1; EG.globalCompositeOperation = 'destination-out'; EG.fillStyle = '#000'; EG.fill(path); },
    carpet(x0, x1, d0, d1, A, B, rows = 1) {
      scr(); const pen = new Pen(g, 0.1); pen.lw = 2.6; const D = (u) => lerp(d0, d1, u);
      if (rows > 1) { for (let i = 0; i < rows; i++) { pen.cut(quad(x0, x1, D(i / rows), D((i + 0.86) / rows)), A, { flat: 1 }); pen.cut(quad(x0, x1, D((i + 0.86) / rows), D((i + 1) / rows)), '#E0A850', { flat: 1, lw: 1.6 }); } for (let i = 0; i < rows; i++) for (let x = x0 + 70; x < x1; x += 140) flatAt(x, D((i + 0.43) / rows), 0.3, () => { g.fillStyle = '#F1CF94'; g.globalAlpha = 0.55; g.fill(STAR); g.globalAlpha = 1; }); return; }
      pen.cut(quad(x0, x1, d0, d1), A, { flat: 1 }); pen.cut(quad(x0 + 36, x1 - 36, D(0.1), D(0.9)), '#EDC98C', { flat: 1, lw: 1.8 }); pen.cut(quad(x0 + 52, x1 - 52, D(0.14), D(0.86)), B, { flat: 1, lw: 1.8 }); pen.cut(quad(x0 + 118, x1 - 118, D(0.28), D(0.72)), A, { flat: 1, lw: 1.8 });
      for (let x = x0 + 190; x < x1 - 120; x += 130) flatAt(x, D(0.5), 0.3, () => { g.fillStyle = '#F6D79C'; g.fill(STAR); }); for (let i = 0; i <= 14; i++) for (const s of [0, 1]) { const d = D(i / 14), a = pt(s ? x1 : x0, 0, d), b = pt(s ? x1 + 20 : x0 - 20, 0, d); line(a, b, 2.6, '#F1DFB6', 0.8); }
    },
    tiles(n, al) { const s = 1080 / n; for (let x = WD ? -1100 - s * 13.5 : -1100; x <= (WD ? 3500 : 2300); x += s * 1.35) line(pt(x, 0, da), pt(x, 0, -1.4), 2.2, '#3A1A0A', al); for (const u of [0.82, 0.62, 0.4, 0.17, -0.1, -0.42]) { const y = pt(0, 0, da * u)[1]; line([X, y], [X1, y], 2.2, '#3A1A0A', al); } },
    ripples(c, n = WD ? 74 : 46) { for (let i = 0; i < n; i++) { const d = lerp(da, -0.6, (i + 0.5) / n), x = WD ? -1700 + hash(i, 8) * 4700 : -900 + hash(i, 8) * 2900, q = pt(x, 0, d), k = v.cam.z / (1 + 0.16 * d), w = (70 + 120 * hash(i, 9)) * k; scr(); g.globalAlpha = 0.34; g.strokeStyle = c; g.lineWidth = 3 * k; g.lineCap = 'round'; g.beginPath(); g.moveTo(q[0] - w, q[1]); g.quadraticCurveTo(q[0], q[1] - 9 * k, q[0] + w, q[1] + 2 * k); g.stroke(); g.globalAlpha = 1; } },
    path() { scr(); const L2 = [], R2 = []; for (let i = 0; i <= 12; i++) { const u = i / 12, d = lerp(da, -1.5, u), m = 560 + 90 * Math.sin(u * 3.0), w = lerp(150, 210, u); L2.push(pt(m - w, 0, d)); R2.unshift(pt(m + w, 0, d)); } const pen = new Pen(g, 0); pen.cut(P((p) => poly(p, [...L2, ...R2])), '#E6C48C', { flat: 1 }); for (let i = 0; i < 26; i++) { const u = (i + 0.5) / 26, d = lerp(da, -1.2, u), m = 560 + 90 * Math.sin(u * 3.0) + (hash(i, 5) - 0.5) * 220; flatAt(m, d, 0.3, () => { g.globalAlpha = 0.3; g.fillStyle = '#8A5A30'; g.beginPath(); g.ellipse(0, 0, 32, 22, 0, 0, TAU); g.fill(); g.globalAlpha = 1; }); } },
    road() {
      // one long road to the horizon: its width closes faster than the stage's own perspective, with a slow bend
      scr(); const n = 26, R = (u) => { const d = lerp(da, -1.9, u ** 0.8), w = 10 + 940 * u * u, m = 640 - 130 * u + 46 * Math.sin(u * 5) * (1 - u); return [m, w, d]; }, side = (s) => Array.from({ length: n + 1 }, (_, i) => { const [m, w, d] = R(i / n); return pt(m + s * w, 0, d); }), pen = new Pen(g, 0);
      pen.cut(P((p) => poly(p, [...side(-1), ...side(1).reverse()])), '#9A7050', { flat: 1 }); for (const s of [-0.9, 0.9]) pen.line(LN(...side(s)), '#F6E0AC', 3.2, 0.85);
      for (let i = 0; i < 13; i++) { const a = R(i / 13), b = R((i + 0.52) / 13), f = 0.035; g.fillStyle = '#FBE9BC'; g.fill(P((p) => poly(p, [pt(a[0] - a[1] * f, 0, a[2]), pt(a[0] + a[1] * f, 0, a[2]), pt(b[0] + b[1] * f, 0, b[2]), pt(b[0] - b[1] * f, 0, b[2])]))); }
      let pv = null; for (const d of [4.4, 3.3, 2.3, 1.45, 0.7]) { const T = (y, dx = 0) => pt(130 + dx, y, d), top = [T(618, -62), T(618, 62)]; if (pv) for (let j = 0; j < 2; j++) { const m = [(pv[j][0] + top[j][0]) / 2, (pv[j][1] + top[j][1]) / 2 + 16]; scr(); pen.line(QN(pv[j][0], pv[j][1], m[0], m[1], top[j][0], top[j][1]), '#2A1208', 2.2, 0.75); } pv = top; H.at(d, (p) => { p.cut(rr(123, -660, 14, 662, 3), '#4A2412'); p.cut(rr(62, -626, 136, 12, 3), '#4A2412'); for (const x of [68, 192]) p.cut(P((q) => dot(q, x, -634, 6)), '#D89A34', { lw: 2 }); }, 0.09 * d); scr(); }
      H.at(0.8, (p) => { p.cut(cr([938, 4, 1], [1022, 4, 1], [1020, -96], [1000, -124], [960, -124], [940, -96]), '#C09A6A', { holes: P((q) => star(q, 980, -70, 17, 8)) }); });
    },
    pool() { scr(); const q = project(v, 540, 0, 0.1); g.setTransform(q.k, 0, 0, q.k * 0.2, q.x, q.y); const r = g.createRadialGradient(0, 0, 60, 0, 0, 620); r.addColorStop(0, 'rgba(255,246,222,0.95)'); r.addColorStop(0.7, 'rgba(255,240,205,0.6)'); r.addColorStop(1, 'rgba(255,240,205,0)'); g.fillStyle = r; g.fillRect(-640, -640, 1280, 1280); g.globalAlpha = 0.3; g.strokeStyle = '#5A2A12'; g.lineWidth = 6; for (const R of [430, 480]) g.stroke(P((p) => star(p, 0, 0, R, R * 0.88, 16))); g.globalAlpha = 1; },
  };
  return H;
}
const wrap = (x, m) => ((x % m) + m) % m, LOOP = WD ? 3700 : 2200;
const STAR = P((p) => { star(p, 0, 0, 42, 19); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; dot(p, Math.cos(a) * 52, Math.sin(a) * 52, 4); } });

function drawPlace(g, v, L) {
  const set = SETS[v.set] || SETS.void, B = built(SETS[v.set] ? v.set : 'void'), G = set.ground, da = G.da ?? 2.2, h = helper(g, v, L, B), fk = v.focus.k, glowOn = L.dark > 0.06;
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.fillStyle = '#fff'; g.fillRect(X, Y, W, SH);
  if (glowOn) { EG.setTransform(1, 0, 0, 1, 0, 0); EG.globalCompositeOperation = 'source-over'; EG.globalAlpha = 1; EG.clearRect(0, 0, W / 3, SH / 3); }
  let lit = null;                                                      // the part of the cloth that has light plates so far
  const layer = (l, open) => {
    const far = fk * Math.abs(l.d - v.focus.depth) * 0.62, u = clamp(set.own ? (far - 0.34) * 1.4 : far - 0.08), a = l.d >= 1.5 && !l.holes ? 0.95 : 1, o = project(v, 0, 0, l.d), R = boxes(o.k, o.x, o.y, l.on);
    for (const r of open ? within(R, open) : R) inBox(g, r, () => { at(g, v, l.d); if (u < 0.96) { g.globalAlpha = a; put(g, l.c); } if (u > 0.03) { g.globalAlpha = a * (u >= 0.96 ? 1 : u); put(g, l.b); } });
    if (glowOn && (lit || l.em)) { EG.setTransform(o.k / 3, 0, 0, o.k / 3, (o.x - X) / 3, (o.y - Y) / 3); if (lit) { EG.globalCompositeOperation = 'destination-out'; put(EG, WD && l.d < 1.3 ? l.c : l.b); } if (l.em) { EG.globalCompositeOperation = 'lighter'; put(EG, l.em); const q = boxes(o.k, o.x, o.y, l.glow, 9); if (q.length) lit = hullOf(lit ? [lit, ...q] : q); } }
  };
  // behind a solid wall only what its openings show is painted
  const S = B.layers.find((l) => l.holes), so = S && project(v, 0, 0, S.d), open = S && boxes(so.k, so.x, so.y, S.holes);
  for (const l of B.layers) if (l.d >= da) layer(l, S && l.d > S.d ? open : null);
  if (set.sea) { set.live(h); if (h.lit) lit = [X, Y, X1, YB]; }
  ground(g, v, G, 'a'); g.save(); set.floor?.(h); g.restore(); g.setTransform(1, 0, 0, 1, 0, 0);
  if (lit) { const y = (project(v, 0, 0, da).y - Y) / 3; EG.setTransform(1, 0, 0, 1, 0, 0); EG.globalCompositeOperation = 'destination-out'; EG.fillStyle = '#000'; EG.fillRect(0, y, W / 3, 500); }
  const walk = (G.walk ?? da) * 0.94; for (const l of B.layers) if (l.d < da && l.d > walk) layer(l);
  for (let i = 0; i < (set.pool || G.walk === 0 ? 0 : Math.min(4, v.extras)); i++) { const d = walk, far = G.folk || 1, dir = i % 2 ? -1 : 1, sp = (34 + 10 * i) * far, x = wrap(hash(i, 40) * 2000 + (WD ? 900 * i : 0) + dir * sp * v.tau, LOOP) - (WD ? 1300 : 560), q = project(v, x, 0, d), k = q.k * (540 / 290) * 0.96 * far; g.setTransform(k * dir, 0, 0, k, q.x, q.y); const who = { kind: i === 1 ? 'woman' : 'man', look: i + 1, pose: walkPose(idlePose(v.tau, i), (sp * v.tau) / (34 * far), 1), held: [] }; drawPerson(g, who, null, mix('#6A3A20', '#fff6e6', set.own ? 0.16 : 0.42));
    if (set.own && lit) { EG.save(); EG.setTransform((k * dir) / 3, 0, 0, k / 3, (q.x - X) / 3, (q.y - Y) / 3); EG.globalCompositeOperation = 'destination-out'; drawPerson(EG, who, null, '#000000'); EG.restore(); } }      // (nobody is a ghost: the windows behind them are dark)
  for (const l of B.layers) if (l.d < da && l.d <= walk) layer(l);
  if (!set.sea && set.live) { g.save(); set.live(h); g.restore(); }
  // the lamp shines through everything painted so far
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'multiply';
  g.imageSmoothingEnabled = !WD; g.drawImage(LC, X, Y, W, SH); g.imageSmoothingEnabled = true;      // (wide: the light is smooth, so its half-size plate is laid down unfiltered: three times faster)
  if (L.body) drawSky(g, v, L, B, da);
  const on = clamp(L.dark * 1.05); if (lit) inBox(g, lit, () => { g.globalCompositeOperation = 'screen'; g.globalAlpha = on; g.drawImage(EM, X, Y, W, SH); });
  for (const [x, y, d, r, c, a, kind, sy = 1] of set.halos || []) { const q = project(v, x, -y, d), f = (1 + 0.07 * noise1(v.tau * 6 + x, 21)) * (set.own ? L.burn : 1); K.glow(g, q.x, q.y, r * q.k, c, a * on * f, 'screen', sy); if (kind !== 'pool') K.glow(g, q.x, q.y, r * q.k * 0.34, '#fff0c4', a * 0.8 * on * f); }
  if (set.shine) { g.save(); g.globalCompositeOperation = 'screen'; set.shine(h, g, v, L); g.restore(); }
  for (const [x0, x1, y0, d, sl] of set.beams || []) { const a = project(v, x0, -y0, d), b = project(v, x1, -y0, d), c = project(v, x1 + sl + 130, 0, 0.2), e = project(v, x0 + sl - 40, 0, 0.2), al = (0.2 * ((v.mood.day || 0) + 0.8 * (v.mood.dawn || 0) + 0.7 * (v.mood.warm || 0) + 0.6 * (v.mood.dusk || 0)) + 0.16 * ((v.mood.night || 0) + (v.mood.cold || 0)) + 0.07 * (v.mood.gray || 0)) * clamp(L.lev);
    if (al > 0.01) { const q = g.createLinearGradient(0, a.y, 0, c.y); q.addColorStop(WD ? 0.16 : 0, `rgba(${L.s[0].map(Math.round).join(',')},${al})`); if (WD) q.addColorStop(0, `rgba(${L.s[0].map(Math.round).join(',')},0)`); q.addColorStop(1, `rgba(${L.s[0].map(Math.round).join(',')},0)`); g.fillStyle = q; g.globalCompositeOperation = 'screen'; for (const s of [0, 26]) { g.beginPath(); g.moveTo(a.x + s, a.y); g.lineTo(b.x - s, b.y); g.lineTo(c.x - s * 2, c.y); g.lineTo(e.x + s * 2, e.y); g.fill(); }
      for (let i = 0; i < 16; i++) { const u = (hash(i, 61) + v.tau * 0.022 * (0.5 + hash(i, 62))) % 1, w = 0.1 + 0.8 * hash(i, 63), x = lerp(lerp(a.x, b.x, w), lerp(e.x, c.x, w), u) + 16 * Math.sin(v.tau * 0.6 + i), y = lerp(a.y, c.y, u); K.glow(g, x, y, 7 + 7 * hash(i, 64), '#fff0cc', 0.75 * al * 3 * Math.sin(u * Math.PI)); } } }
  g.globalCompositeOperation = 'source-over'; return { B, G };
}

// Wide: the sun or the moon and the stars, cut by everything that stands before them (in the portrait they shine through it)
const covered = (v, B, x, y) => B.layers.some((l) => { const o = project(v, 0, 0, l.d), M = l.mask, i = Math.round(((x - o.x) / o.k - M.x) * M.q), j = Math.round(((y - o.y) / o.k - M.y) * M.q); return i >= 0 && j >= 0 && i < M.w && j < M.h && M.a[j * M.w + i] > 20; });
function drawSky(g, v, L, B, da) {
  const set = SETS[v.set] || SETS.void, { x, y, r, a, col, px, py, lv } = L.body, R = Math.ceil(r + 40), n = 2 * R, x0 = Math.round(x) - R, y0 = Math.round(y) - R, far = clamp(v.focus.k * 2.4 - 0.5), H = project(v, 0, set.sea ? 34 : 0, set.sea ? 5 : da).y;
  g.globalCompositeOperation = 'source-over'; for (let i = 0; i < 90 && L.stars > 0.02; i++) { const ax = X + hash(i, 1) * (W + 120) - 60 + px * 0.8, ay = Y + hash(i, 2) * (WD ? 560 : 820) + py * 0.8, b = L.stars * lv * (1 - 0.8 * far) * (0.35 + 0.65 * (0.5 + 0.5 * noise1(v.tau * 1.3 + i * 7, 3))); if (ay > H || Math.hypot(ax - x, ay - y) < r + 24 || covered(v, B, ax, ay)) continue; g.fillStyle = `rgba(240,247,255,${b})`; g.beginPath(); if (i % 5) g.arc(ax, ay, 1.6 + 2 * hash(i, 3), 0, TAU); else star(g, ax, ay, 9, 3, 8, 0); g.fill(); }
  if (y0 > YB || y0 + n < Y || x0 > X1 || x0 + n < X) return; if (!SKY || SKY.c.width < n) { const c = cv(n + 40, n + 40); SKY = { c, g: ctxOf(c) }; roam(SKY.g, SKY); }
  const s = SKY.g, plain = () => s.setTransform(1, 0, 0, 1, 0, 0); SKY.ox = x0; SKY.oy = y0; plain(); s.globalCompositeOperation = 'source-over'; s.globalAlpha = 1; s.clearRect(x0, y0, SKY.c.width, SKY.c.height); s.filter = far > 0.05 ? `blur(${(far * 7).toFixed(2)}px)` : 'none'; s.fillStyle = `rgba(${col},${a})`; s.beginPath(); s.arc(x, y, r, 0, TAU); s.fill(); s.strokeStyle = `rgba(${L.s[2].map(Math.round).join(',')},${0.5 * a * (1 - far)})`; s.lineWidth = 3; for (const q of [r + 1, r + 13]) { s.beginPath(); s.arc(x, y, q, 0, TAU); s.stroke(); }
  s.filter = 'none'; s.globalCompositeOperation = 'destination-out'; for (const l of B.layers) { const o = project(v, 0, 0, l.d); s.setTransform(o.k, 0, 0, o.k, o.x, o.y); put(s, far > 0.5 ? l.b : l.c); }
  if (set.live && (!set.own || set.over)) { s.save(); set.live(helper(s, v, L)); s.restore(); } plain(); s.fillStyle = '#000'; s.fillRect(x0, H, n, 2 * n); g.drawImage(SKY.c, 0, 0, n, n, x0, y0, n, n);
}

// ---------------------------------------------------------------- puppets and props: one sheet of dyed hide per depth, lit by the lamp
const OLDEN = new Set(['old_town', 'old_room', 'old_room~', 'palace', 'palace~', 'river', 'camp', 'shop']);                // (their doors are of planks, under a stone arch)
const FOOT_AT = { camel: [-10, 330], palm: [6, 130], fire: [0, 190], plane: [0, 0], boat: [0, 0], baby: [0, 60], tray: [0, 60], stretcher: [0, 330], mail_coat: [0, 165], mudbrick: [0, 200], date: [0, 34], royal_cloak: [0, 165] };   // middle and half width of what touches the floor
const footOf = (it) => { const b = OBJECT_BOX[it.kind]; return FOOT_AT[it.kind] || (b ? [0.93 * (b[0] + b[2]), 0.93 * (b[2] - b[0]) * 1.04] : [0, 120]); };
function boxOf(v, it) {
  if (it.kind === 'bars' || it.kind === 'rope') return [X, Y, X1, YB]; const q = project(v, it.x, it.pose ? 0 : it.y, it.depth), O = !it.pose && OBJECT_BOX[it.kind]; if (O) { const k = 1.862 * it.s * q.k, d = it.dir < 0 ? -1 : 1, a = O[0] * d * k, b = O[2] * d * k; return [q.x + Math.min(a, b) - 20, q.y + O[1] * k - 20, q.x + Math.max(a, b) + 20, q.y + O[3] * k + 24]; }
  const s = it.pose ? it.h * q.k : (it.kind === 'door' && OLDEN.has(v.set) ? 640 : 560) * it.s * q.k, a = it.pose ? (it.lie > 0 ? 0.72 : 0.62) : 0.72;
  const t = trainOf(it) * q.k; return [q.x + Math.min(-s * a, t) - 20, q.y - s * (it.pose ? 1.42 : 1.05) - 20, q.x + Math.max(s * a, t) + 20, q.y + s * 0.12 + 24];
}
// Who lies in the bed of a place or on a bed or stretcher of the storyboard has the head on its pillow, whatever way they face:
// [middle of the bed, side of the pillow, height of the mattress, blanket]
const BEDS = { bedroom: [728, 1, 140, '#36489A'], hospital: [724, 1, 140, '#4E8F88'] };
function lying(v, it) {
  const near = v.props.filter((p) => (p.kind === 'bed' || p.kind === 'stretcher') && !p.holder && Math.abs(p.x - it.x) < 320).sort((a, b) => Math.abs(a.x - it.x) - Math.abs(b.x - it.x))[0], S = Math.abs(it.depth) < 0.6 && BEDS[v.set], B = near ? [near.x, -(near.dir || 1), (near.kind === 'bed' ? 116 : 168) * near.s + near.y, near.kind === 'bed' ? '#B8301C' : '#4E8F88'] : S && Math.abs(S[0] - it.x) < 420 ? S : null, u = it.h / 290; if (!B) return { ...it, bed: [((it.seatH || 60) * K.CHAR_H) / it.h, '#C98A4A'] };
  // (an adult's bed: a child lies in its upper half)
  const turn = clamp(it.lie / 0.3), half = 137 * u, mid = B[0] + B[1] * Math.max(0, 262 - half) * 0.9, k = it.lie * it.lie * (3 - 2 * it.lie); return { ...it, x: lerp(it.x, mid, k), flip: it.flip * -B[1] < 0 ? lerp(it.flip, -B[1], turn) : it.flip, bed: [B[2] / u, B[3]] };
}
// two flat puppets that hug: they stand cheek to cheek, not one on the other, and the hands close behind the back of the other
function hugging(a) { const p = a.pose, w = clamp(p.aNear / 1.42); return { ...a, x: a.x - a.dir * 26 * w, pose: { ...p, lean: lerp(p.lean, 0.03, w), aNear: lerp(p.aNear, 1.24, w), eNear: lerp(p.eNear, -0.1, w), aFar: lerp(p.aFar, 1.5, w), eFar: lerp(p.eFar, -0.25, w) } }; }
// who cradles a child holds it against the chest
function cradling(a) { const p = a.pose, w = clamp(p.aNear / 0.42); return { ...a, pose: { ...p, aNear: lerp(p.aNear, -0.14, w), eNear: lerp(p.eNear, 1.74, w), aFar: lerp(p.aFar, 0.06, w), eFar: lerp(p.eFar, 1.6, w) } }; }
const ACT = { hug: hugging, cradle: cradling };
// The king's long cloak (style_shadow_cloak.js) is worn (held_by + on: "shoulder"), held out in both hands (held_by) or lies on
// the ground. Worn, its train comes a moment after him; with x2 the end of the train cannot pass that spot (a foot is on it).
function dressed(v) {
  const L = v.props.filter((p) => p.kind === 'royal_cloak'); let { props, actors } = v;
  const gone = (p) => p.alpha < 0.02 && (OPEN || p.kind === 'royal_cloak'); if (actors.some((a) => a.held.some(gone))) actors = actors.map((a) => ({ ...a, held: a.held.filter((p) => !gone(p)) }));      // (a hidden thing is not in the hand)
  for (const p of L) {
    const S = v.S.props[p.id], [t0, id] = S.holder.reduce((a, h) => (h[0] <= v.t ? h : a)), a = actors.find((q) => q.id === id); if (!a) continue; const u = a.h / 290, f = Math.abs(a.flip) < 0.08 ? 0.08 * (a.flip < 0 ? -1 : 1) : a.flip; let b;
    if (S.on) {
      const pin = p.x2 ?? null, d = pin === null ? a.dir : Math.sign(a.x - pin) || 1, free = TRAIN * p.s + clamp((d * (a.x - keyed(v.S.actors[id].x, v.t - 0.3))) / u, -24, 34), held = pin !== null && free <= (d * (a.x - pin)) / u, D = held ? (d * (a.x - pin)) / u : free;
      b = { ...a, mantle: { u: clamp(p.state ?? 0), D, taut: held ? clamp((D / p.s - TRAIN - 12) / 24) : 0.25 * clamp((D / p.s - TRAIN) / 30), side: held ? d : a.flip, kx: held ? d / f : 1, ph: (d * a.x) / u, t: v.tau } }; props = props.filter((q) => q !== p);
    } else { const w = clamp((v.t - t0) / 0.3), q = a.pose, k = clamp((v.t - t0) / 0.9), up = t0 > v.S.t0 ? k * k * (3 - 2 * k) : 1; b = { ...a, two: true, pose: { ...q, aNear: lerp(q.aNear, 0.98, w), eNear: lerp(q.eNear, 0.5, w), aFar: lerp(q.aFar, 1.02, w), eFar: lerp(q.eFar, 0.42, w) }, held: a.held.map((h) => (h === p ? { ...p, up, x0: (keyed(S.x, v.t) - a.x) / (u * f) } : h)) }; }
    actors = actors.map((q) => (q === a ? b : q));
  }
  return props === v.props && actors === v.actors ? v : { ...v, props, actors };
}
const trainOf = (it) => (it.mantle ? (-it.mantle.side * (it.mantle.D + 14) * it.h) / 290 : 0);
function paintItem(g, v, it) {
  if (it.kind === 'royal_cloak') { const q = project(v, it.x, 0, it.depth), k = 1.862 * q.k * it.s, y = it.y / (1.862 * it.s), pen = new Pen(g); pen.lw = 1.7; g.setTransform(k * (it.dir || 1), 0, 0, k, q.x, q.y); if (y > 8) drape(pen, 0, -y, 0, clamp(y / 110), v.tau); else heap(pen); return; }
  if (!it.pose) {
    if (it.kind === 'rope') { g.setTransform(1, 0, 0, 1, 0, 0); const a = project(v, it.x, it.y, it.depth), b = project(v, it.x2 ?? it.x + 200, it.y2 ?? it.y, it.depth); drawRope(g, a, b, a.k * it.s, v.tau); return; }
    const q = project(v, it.x, it.y, it.depth), k = q.k * it.s; g.setTransform(k * (it.dir || 1), 0, 0, k, q.x, q.y); drawProp(K, g, it, v.tau, false, OLDEN.has(v.set)); return;
  }
  const q = project(v, it.x, 0, it.depth), s = (it.h / 290) * q.k, f = Math.abs(it.flip) < 0.08 ? 0.08 * (it.flip < 0 ? -1 : 1) : it.flip; g.setTransform(s * f, 0, 0, s, q.x, q.y);
  drawPerson(g, it, it.held.length ? (c, H) => { for (const p of it.held) { const h = it.two ? { x: (H.near.x + H.far.x) / 2, y: (H.near.y + H.far.y) / 2 } : H.near; if (p.kind === 'royal_cloak') { const pen = new Pen(c); pen.lw = 1.7; drape(pen, h.x, h.y, p.x0, p.up, v.tau); continue; } c.save(); if (OPEN) c.globalAlpha *= p.alpha; c.translate(h.x, h.y); c.scale(0.5 * (p.s || 1), 0.5 * (p.s || 1)); drawProp(K, c, p, v.tau, true); c.restore(); } } : null);
}
// what a figure really covers (units of the 290 px figure: head, hands, knees and shoes of its pose, what it holds); m px of margin
function reachOf(v, it, m) {
  const b = boxOf(v, it); if (!it.pose || it.lie > 0) return [b[0] - m, b[1] - m, b[2] + m, b[3] + m];
  const p = it.pose, H = hands(p), q = project(v, it.x, 0, it.depth), s = (it.h / 290) * q.k, held = it.held.reduce((a, h) => Math.max(a, h.s || 1), 0), at = [H.near, H.far], foot = (t, k) => Math.max(Math.abs(Math.sin(t)) * 62 + 32, Math.abs(Math.sin(t) * 62 + Math.sin(t - k) * 60) + 44);
  const half = Math.max(66, Math.abs(Math.sin(p.lean)) * 170 + 52, foot(p.tNear, p.kNear), foot(p.tFar, p.kFar), ...at.map((h) => Math.abs(h.x) + 30 + 165 * held), it.elder || /elder/.test(it.kind) ? Math.abs(H.far.x) + 60 : 0), up = Math.max(325, ...at.map((h) => 40 - h.y + 270 * held));
  const T = trainOf(it) * q.k; return [q.x + Math.min(-half * s, T) - m, q.y - up * s - m, q.x + Math.max(half * s, T) + m, b[3] + m];
}
function sheet(g, v, items, px, alpha) {
  const b = hullOf(items.map((it) => boxOf(v, it))), x = Math.max(0, Math.floor(b[0] / 6) * 6), y = Math.max(0, Math.floor(b[1] / 6) * 6), w = Math.min(W, Math.ceil(b[2] / 6) * 6) - x, h = Math.min(SH, Math.ceil(b[3] / 6) * 6) - y; if (w < 6 || h < 6) return;
  const clip = (c, k = 1) => { c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.filter = 'none'; c.save(); c.beginPath(); c.rect(x * k, y * k, w * k, h * k); c.clip(); c.clearRect(x * k, y * k, w * k, h * k); };
  clip(YG); for (const it of items) { YG.save(); paintItem(YG, v, it); YG.restore(); } YG.restore();
  clip(IG); IG.drawImage(LA, x / 2, y / 2, w / 2, h / 2, x, y, w, h); IG.globalCompositeOperation = 'multiply'; IG.drawImage(LAY, x, y, w, h, x, y, w, h); IG.globalCompositeOperation = 'destination-in'; IG.drawImage(LAY, x, y, w, h, x, y, w, h); IG.restore();
  clip(SG, 1 / 6); SG.drawImage(LAY, x, y, w, h, x / 6, y / 6, w / 6, h / 6); SG.globalCompositeOperation = 'source-in'; SG.fillStyle = '#1C0A04'; SG.fillRect(x / 6, y / 6, w / 6, h / 6); SG.restore();
  g.setTransform(1, 0, 0, 1, 0, 0); const z = v.cam.z; g.globalAlpha = 0.3 * alpha; g.drawImage(SM, x / 6, y / 6, w / 6, h / 6, x + 9 * z, y + 5 * z, w, h); g.globalAlpha = alpha;
  if (px < 0.9) g.drawImage(LIT, x, y, w, h, x, y, w, h);
  else { const k = 1 / 3; clip(BG, k); BG.filter = `blur(${(px * k).toFixed(2)}px)`; BG.drawImage(LIT, x, y, w, h, x * k, y * k, w * k, h * k); BG.restore(); if (px < 4) { g.drawImage(LIT, x, y, w, h, x, y, w, h); g.globalAlpha = alpha * clamp((px - 0.9) / 3.1); } g.drawImage(BL, x * k, y * k, w * k, h * k, x, y, w, h); }
  g.globalAlpha = 1;
}
// a scratch context that keeps the stage's coordinates while its corner stands at (o.ox, o.oy)
function roam(g, o) {
  const set = g.setTransform.bind(g), get = g.getTransform.bind(g); o.ox = o.oy = 0;
  g.setTransform = (a, b, c, d, e, f) => (typeof a === 'object' ? set(a.a, a.b, a.c, a.d, a.e - o.ox, a.f - o.oy) : set(a, b, c, d, e - o.ox, f - o.oy)); g.getTransform = () => { const m = get(); m.e += o.ox; m.f += o.oy; return m; };
}
// Wide: people stand far apart, so every figure (or a few that stand so close that one box is smaller than two) gets the smallest
// bench it fits on: a set of scratch canvases whose origin is moved to it. The empty cloth between them costs nothing.
const BENCH = [[360, 660], [540, 780], [1020, 900], [W, SH]].map(([w, h]) => ({ w, h }));
function bench(w, h) {
  const B = BENCH.find((q) => w <= q.w && h <= q.h); if (B.hide) return B; const two = (d) => { const c = cv(B.w / d, B.h / d); return [c, ctxOf(c)]; };
  [B.hide, B.hg] = two(1); [B.lit, B.lg] = two(1); [B.sm, B.sg] = two(6); [B.bl, B.bg] = two(3); roam(B.hg, B); return B;
}
function sheetWide(g, v, items, px, alpha) {
  const m = 14 + 4 * px, groups = [], z = v.cam.z, area = (b) => (b[2] - b[0]) * (b[3] - b[1]), meet = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3], k = 1 / 3, blank = (c, w, h) => { c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.clearRect(0, 0, w, h); };
  for (const it of items) { const r = reachOf(v, it, m); let i = groups.length - 1; while (i >= 0 && !meet(groups[i][0], r)) i--; const G = groups[i], u = G && hullOf([G[0], r]); if (G && area(u) <= area(G[0]) + area(r)) { G[0] = u; G[1].push(it); } else groups.push([r, [it]]); }
  for (const [b, l] of groups) {
    const x = Math.max(X, Math.floor(b[0])), y = Math.max(Y, Math.floor(b[1])), w = Math.min(W, 6 * Math.ceil((Math.min(X1, b[2]) - x) / 6)), h = Math.min(SH, 6 * Math.ceil((Math.min(YB, b[3]) - y) / 6)); if (w < 6 || h < 6) continue;
    const B = bench(w, h), { hg, lg, sg, bg } = B; B.ox = B.oy = 0; blank(hg, w, h); B.ox = x; B.oy = y; for (const it of l) { hg.save(); paintItem(hg, v, it); hg.restore(); }
    // its fall on the cloth; then the lamp through the hide: the lamp cut to the figures (source-atop) is multiplied into them
    blank(sg, B.w / 6, B.h / 6); sg.drawImage(B.hide, 0, 0, w, h, 0, 0, w / 6, h / 6); sg.globalCompositeOperation = 'source-atop'; sg.fillStyle = '#1C0A04'; sg.fillRect(0, 0, w / 6, h / 6);
    blank(lg, w, h); lg.drawImage(B.hide, 0, 0, w, h, 0, 0, w, h); B.ox = B.oy = 0; hg.setTransform(1, 0, 0, 1, 0, 0); hg.globalCompositeOperation = 'source-atop'; hg.globalAlpha = 1; hg.imageSmoothingEnabled = false; hg.drawImage(LA, (x - X) / 2, (y - Y) / 2, w / 2, h / 2, 0, 0, w, h); hg.imageSmoothingEnabled = true; lg.globalCompositeOperation = 'multiply'; lg.drawImage(B.hide, 0, 0, w, h, 0, 0, w, h);
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 0.3 * alpha; g.drawImage(B.sm, 0, 0, w / 6, h / 6, x + 9 * z, y + 5 * z, w, h); g.globalAlpha = alpha; if (px < 4) g.drawImage(B.lit, 0, 0, w, h, x, y, w, h);
    if (px >= 0.9) { blank(bg, B.w / 3, B.h / 3); bg.filter = `blur(${(px * k).toFixed(2)}px)`; bg.drawImage(B.lit, 0, 0, w, h, 0, 0, w * k, h * k); bg.filter = 'none'; if (px < 4) g.globalAlpha = alpha * clamp((px - 0.9) / 3.1); g.drawImage(B.bl, 0, 0, w * k, h * k, x, y, w, h); }
  }
  g.globalAlpha = 1;
}
function drawCast(g, vc, L) {
  const v0 = dressed(vc), v = v0.actors.some((a) => a.lie > 0 || ACT[a.gesture]) ? { ...v0, actors: v0.actors.map((a) => (a.lie > 0 ? lying(v0, a) : ACT[a.gesture] ? ACT[a.gesture](a) : a)) } : v0;
  const items = [...v.props.filter((p) => !p.holder), ...v.actors].sort((a, b) => b.depth - a.depth || (a.pose ? 1 : 0) - (b.pose ? 1 : 0) || (b.mantle ? 1 : 0) - (a.mantle ? 1 : 0));
  g.setTransform(1, 0, 0, 1, 0, 0);
  // where they stand: a soft contact shadow and its fall on the paper ground
  for (const it of items) { if (it.kind === 'rope' || it.kind === 'bars' || (!it.pose && it.y > 60)) continue; const up = 1 - (it.lie || 0), q = project(v, it.x, 0, it.depth), F = it.pose ? null : footOf(it), r = (it.pose ? 118 * (it.h / 540) + (it.sit || 0) * 60 : F[1] * it.s) * q.k; if (!r) continue; g.save(); g.translate(q.x + ((it.sit || 0) * 34 + (F ? F[0] * it.s : 0)) * (it.dir || 1) * q.k, q.y + 5 * q.k); g.scale(1, OBJECT_BOX[it.kind] && r > 200 * q.k ? (34 * q.k) / r : 0.17); const s = g.createRadialGradient(0, 0, 0, 0, 0, r); s.addColorStop(0, `rgba(24,9,4,${0.62 * it.alpha * up})`); s.addColorStop(0.55, `rgba(24,9,4,${0.3 * it.alpha * up})`); s.addColorStop(1, 'rgba(24,9,4,0)'); g.fillStyle = s; g.fillRect(-r, -r, 2 * r, 2 * r); g.restore(); }
  for (const it of items) if (it.mantle) { const q = project(v, it.x + trainOf(it) / 2, 0, it.depth), r = Math.abs(trainOf(it)) * 0.6 * q.k; g.save(); g.translate(q.x, q.y + 6 * q.k); g.scale(1, 0.09); const s = g.createRadialGradient(0, 0, 0, 0, 0, r); s.addColorStop(0, `rgba(24,9,4,${0.5 * it.alpha})`); s.addColorStop(1, 'rgba(24,9,4,0)'); g.fillStyle = s; g.fillRect(-r, -r, 2 * r, 2 * r); g.restore(); }
  // the puppeteer's rods: behind every figure, so that they can never cross a head
  for (const a of v.actors) { const q = project(v, a.x, 0, a.depth), s = (a.h / 290) * q.k, R = rodPoints(a); for (const [p, tl] of [[R.hand, 0.2], [R.back, -0.09]]) { const x = q.x + p.x * s * a.flip, y = q.y + p.y * s, e = YB - y; if (e <= 0) continue; g.globalAlpha = 0.62 * a.alpha * clamp(1 - 2 * (a.lie || 0)); g.strokeStyle = '#2A1208'; g.lineWidth = 3.4 * Math.min(1.6, q.k); g.beginPath(); g.moveTo(x, y); g.lineTo(x + e * tl * a.flip, YB); g.stroke(); } } g.globalAlpha = 1;
  // people and props of one depth share a sheet; prison bars stay behind the people (nothing crosses a face)
  const bars = items.filter((p) => p.kind === 'bars'), rest = items.filter((p) => p.kind !== 'bars'), groups = []; for (const it of [...bars, ...rest]) { const px = clamp(v.focus.k * Math.abs(it.depth - v.focus.depth) * 7.5 * Math.min(1.5, v.cam.z / 1.6), 0, 20), q = groups[groups.length - 1]; if (q && Math.abs(q.px - px) < 0.01 && q.a === it.alpha) q.items.push(it); else groups.push({ px, a: it.alpha, items: [it] }); }
  for (const q of groups) (WD ? sheetWide : sheet)(g, v, q.items, q.px, q.a);
  // what they hold or carry gives light
  const glow = (kind, st, x, y, s, al, dir = 1) => { for (const [dx, dy, r, c, a] of EMIT[kind]?.(st, v.tau) || []) K.glow(g, x + dx * s * dir, y + dy * s, r * s, c, a * al * lerp(0.45, 1, L.dark)); };
  g.setTransform(1, 0, 0, 1, 0, 0); for (const it of items) if (!it.pose) { const q = project(v, it.x, it.y, it.depth); glow(it.kind === 'door' && OLDEN.has(v.set) ? 'old_door' : it.kind, it.state ?? 0, q.x, q.y, q.k * it.s, it.alpha, OBJECT_BOX[it.kind] ? it.dir || 1 : 1); } else for (const p of it.held) { const q = project(v, it.x, 0, it.depth), s = (it.h / 290) * q.k, H = K.hands(it.pose), h = it.two ? { x: (H.near.x + H.far.x) / 2, y: (H.near.y + H.far.y) / 2 } : H.near; glow(p.kind, p.state ?? 0, q.x + h.x * s * it.flip, q.y + h.y * s + (p.kind === 'lantern' ? 165 * s : 0), s * 0.5, it.alpha); }
}

// ---------------------------------------------------------------- the theatre: the cloth's weave, the fringe and the carved front
function buildTheatre() {
  const R = rng(7), w = W + 320, h = SH + 200; CLOTH = cv(w, h); let g = ctxOf(CLOTH); g.fillStyle = '#fff'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < (WD ? 112 : 90); i++) { const x = R() * w, y = R() * h, r = 90 + R() * 260, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(120,86,56,${0.02 + R() * 0.045})`); q.addColorStop(1, 'rgba(120,86,56,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  for (let i = 0; i < (WD ? 14 : 9); i++) { const x = 40 + R() * (w - 80), e = 60 + R() * 90, al = 0.014 + R() * 0.018, q = g.createLinearGradient(x - e, 0, x + e, 0); for (let k = 0; k <= 8; k++) q.addColorStop(k / 8, `rgba(80,52,34,${al * Math.sin((k / 8) * Math.PI) ** 2})`); g.fillStyle = q; g.fillRect(x - e, 0, 2 * e, h); }
  const t = cv(96, 96), n = ctxOf(t); n.fillStyle = '#fff'; n.fillRect(0, 0, 96, 96); for (let i = 0; i < 32; i++) { n.fillStyle = `rgba(80,58,40,${0.045 + R() * 0.014})`; n.fillRect(0, i * 3, 96, 1.4); n.fillStyle = `rgba(80,58,40,${0.04 + R() * 0.014})`; n.fillRect(i * 3, 0, 1.3, 96); } for (let i = 0; i < 7; i++) { n.fillStyle = `rgba(80,58,40,${0.008 + R() * 0.012})`; n.fillRect(0, Math.floor(R() * 32) * 3, 96, 2.2); }
  g.globalCompositeOperation = 'multiply'; g.fillStyle = g.createPattern(t, 'repeat'); g.fillRect(0, 0, w, h); if (WD) return buildFrame();
  BAND = cv(W, 430); g = ctxOf(BAND); g.fillStyle = '#180C06'; g.fillRect(0, 0, W, 430);
  const relief = (p, w = 3) => { for (const [d, c] of [[-1.5, 'rgba(136,82,42,0.55)'], [1.5, 'rgba(0,0,0,0.65)'], [0, '#3E2212']]) { g.save(); g.translate(d, d); g.strokeStyle = c; g.lineWidth = w; g.stroke(p); g.restore(); } };
  g.fillStyle = '#24120A'; g.fillRect(0, 0, W, 40); relief(rr(-10, 6, W + 20, 28), 3); relief(P((p) => { for (let x = 20; x < W; x += 40) { diamond(p, x, 20, 9, 7); } }), 2.4);
  for (const x0 of [26, 554]) { relief(rr(x0, 66, 500, 380, 10), 4); g.save(); g.beginPath(); g.rect(x0 + 14, 80, 472, 360); g.clip(); relief(P((p) => { for (let y = 120; y < 500; y += 82) for (let x = x0 + 48; x < x0 + 500; x += 82) { star(p, x, y, 30, 17); p.moveTo(x + 30, y); p.lineTo(x + 52, y); p.moveTo(x, y + 30); p.lineTo(x, y + 52); } }), 2.6); g.restore(); }
  VAL = cv(W, 120); g = ctxOf(VAL); const v = P((p) => { p.moveTo(-10, -10); p.lineTo(1090, -10); p.lineTo(1090, 40); for (let x = 1080; x > -10; x -= 54) p.arc(x - 27, 40, 27, 0, Math.PI, false); p.closePath(); for (let x = 27; x < W; x += 54) { dot(p, x, 50, 5); star(p, x, 18, 10, 4.5); } }); g.fillStyle = '#1B0E07'; g.fill(v, 'evenodd'); g.strokeStyle = 'rgba(136,82,42,0.55)'; g.lineWidth = 2; g.stroke(v);
}
// the frame of a wide stage: a scalloped valance, a carved post with a drawn curtain at each side, a low carved front. Each
// carries the soft shadow it throws on the cloth. They stand nearer than the cloth: when the camera goes in they slide out.
function buildFrame() {
  const rim = 'rgba(150,92,48,0.6)', relief = (g, p, w = 2) => { for (const [d, c] of [[-1.2, rim], [1.2, 'rgba(0,0,0,0.7)'], [0, '#3E2212']]) { g.save(); g.translate(d, d); g.strokeStyle = c; g.lineWidth = w; g.stroke(p); g.restore(); } };
  const shade = (g, x0, y0, x1, y1, a) => { const q = g.createLinearGradient(x0, y0, x1, y1); for (let i = 0; i <= 6; i++) q.addColorStop(i / 6, `rgba(12,5,2,${a * (1 - i / 6) ** 2})`); g.fillStyle = q; g.fillRect(0, 0, g.canvas.width, g.canvas.height); };
  VAL = cv(W, 130); let g = ctxOf(VAL); shade(g, 0, 30, 0, 130, 0.42); const v = P((p) => { p.moveTo(-10, -10); p.lineTo(W + 10, -10); p.lineTo(W + 10, 24); for (let x = W; x > 0; x -= 32) p.arc(x - 16, 24, 16, 0, Math.PI, false); p.lineTo(-10, 24); p.closePath(); for (let x = 16; x < W; x += 32) { dot(p, x, 30.5, 3.2); star(p, x, 11, 6.2, 2.8); } }); g.fillStyle = '#1B0E07'; g.fill(v, 'evenodd'); g.strokeStyle = rim; g.lineWidth = 1.4; g.stroke(v);
  POST = cv(210, SH); g = ctxOf(POST); shade(g, 40, 0, 210, 0, 0.5);
  // the curtain: gathered folds, tied back at two thirds of its height
  const T = SH * 0.6, edge = [[112, -20], [108, 160], [92, 340], [66, T - 70], [46, T]], low = [[46, T + 16], [58, T + 90], [68, SH - 170], [72, SH + 20]], hang = P((p) => { p.moveTo(-10, -20); p.lineTo(...edge[0]); p.bezierCurveTo(112, 220, 84, T - 150, ...edge[4]); p.lineTo(...low[0]); p.bezierCurveTo(60, T + 80, 70, SH - 200, ...low[3]); p.lineTo(-10, SH + 20); p.closePath(); }), q = g.createLinearGradient(20, 0, 112, 0); q.addColorStop(0, '#1A0805'); q.addColorStop(1, '#3A130D'); g.fillStyle = q; g.fill(hang); g.save(); g.clip(hang); g.globalAlpha = 0.35; g.fillStyle = hide('#4A1710'); g.fill(hang); g.globalAlpha = 1;
  for (let i = 0; i < 5; i++) { const u = (i + 0.6) / 5, x0 = 30 + 80 * u, xt = 26 + 19 * u, x1 = 28 + 42 * u, f = P((p) => { p.moveTo(x0, -10); p.bezierCurveTo(x0, 230, xt + 26 * u, T - 150, xt, T); p.bezierCurveTo(xt + 8 * u, T + 90, x1, SH - 200, x1, SH); }); g.strokeStyle = 'rgba(8,2,1,0.55)'; g.lineWidth = 9; g.stroke(f); g.translate(-5, 0); g.strokeStyle = 'rgba(176,84,52,0.2)'; g.lineWidth = 3; g.stroke(f); g.translate(5, 0); }
  g.restore(); g.strokeStyle = rim; g.lineWidth = 1.6; g.stroke(hang); const tie = rr(16, T - 4, 36, 22, 9); g.fillStyle = '#5A3512'; g.fill(tie); relief(g, tie, 1.6); g.fillStyle = '#7A4A1C'; g.fill(P((p) => { for (let i = 0; i < 4; i++) dot(p, 22 + i * 8, T + 7, 2.2); }));
  // the post
  g.fillStyle = '#1B0E07'; g.fillRect(0, 0, 32, SH); relief(g, LN([32, 0], [32, SH]), 2); relief(g, P((p) => { for (let y = 34; y < SH; y += 46) { diamond(p, 16, y, 7, 12); dot(p, 16, y + 23, 2.4); } }), 1.8); for (const x of [5, 27]) relief(g, LN([x, 0], [x, SH]), 1.2);
  BAND = cv(W, 120); g = ctxOf(BAND); { const q = g.createLinearGradient(0, 78, 0, 0); for (let i = 0; i <= 6; i++) q.addColorStop(i / 6, `rgba(12,5,2,${0.5 * (1 - i / 6) ** 2})`); g.fillStyle = q; g.fillRect(0, 0, W, 120); } g.fillStyle = '#1F1009'; g.fillRect(0, 78, W, 42); relief(g, rr(-10, 83, W + 20, 30), 2); relief(g, P((p) => { for (let x = 30; x < W; x += 60) { star(p, x, 98, 9, 4.6); diamond(p, x + 30, 98, 9, 5.5); } }), 1.8);
}
function drawFrame(g, v, L) {
  const s = Math.max(0, v.cam.z - 1), lev = clamp(L.lev), dy = Math.round(s * 230), dx = Math.round(s * 420); if (dy < 130) g.drawImage(VAL, X, Y - dy);
  if (dy < 120) { g.drawImage(BAND, X, YB - 120 + dy); g.save(); g.globalCompositeOperation = 'screen'; g.beginPath(); g.rect(X, YB - 42 + dy, W, 42); g.clip(); g.translate(540, YB - 46 + dy); g.scale(1, 0.05); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1050); q.addColorStop(0, `rgba(${L.spill},${0.3 * lev})`); q.addColorStop(0.5, `rgba(${L.spill},${0.14 * lev})`); q.addColorStop(1, `rgba(${L.spill},0)`); g.fillStyle = q; g.fillRect(-1100, -60, 2200, 1100); g.restore(); }
  if (dx < 210) { g.drawImage(POST, X - dx, Y); g.save(); g.setTransform(-1, 0, 0, 1, X1 + dx, 0); g.drawImage(POST, 0, Y); g.restore(); }
}
function drawTheatre(g, v, L) {
  const z = v.cam.z, ox = Math.round(clamp((540 - v.cam.x) * z * 0.6, -160, 160)) - 160, oy = Math.round(clamp((v.cam.y - 330) * z * 0.4, -100, 100)) - 100;
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'multiply'; g.drawImage(CLOTH, X + ox, Y + oy); g.globalCompositeOperation = 'source-over'; if (WD) return drawFrame(g, v, L);
  const vy = -(z - 1) * 230; if (vy > -90) g.drawImage(VAL, 0, vy);
  const top = SH, lev = clamp(L.lev); g.drawImage(BAND, 0, top); g.globalCompositeOperation = 'multiply'; g.fillStyle = css(L.s[1], 0.35 + 0.65 * lev); g.fillRect(0, top, W, 420); g.globalCompositeOperation = 'source-over';
  const q = g.createLinearGradient(0, top - 60, 0, top + 4); q.addColorStop(0, 'rgba(8,3,1,0)'); q.addColorStop(1, 'rgba(8,3,1,0.78)'); g.fillStyle = q; g.fillRect(0, top - 60, W, 64);
  g.save(); g.globalCompositeOperation = 'screen'; g.translate(540, top + 10); g.scale(1.3, 0.42); const s = g.createRadialGradient(0, 0, 0, 0, 0, 700); s.addColorStop(0, `rgba(${L.spill},${0.34 * lev})`); s.addColorStop(0.5, `rgba(${L.spill},${0.13 * lev})`); s.addColorStop(1, `rgba(${L.spill},0)`); g.fillStyle = s; g.beginPath(); g.rect(-700, -10, 1400, 1100); g.fill(); g.restore();
}

// ---------------------------------------------------------------- particles cut for a bright cloth
const FXS = {
  rain(g, v, e) { g.save(); g.beginPath(); g.rect(X, Y, W, SH); g.clip(); g.lineCap = 'round'; for (let i = 0; i < 120; i++) { const d = i % 7 === 0 ? 1.9 : i % 3 === 0 ? 1 : 0.6, x = X + wrap(hash(i, 13) * W - v.tau * 130 * d, W + 80) - 40, y = Y + wrap(hash(i, 14) * SH + v.tau * (1250 + 500 * hash(i, 15)) * d, SH + 120) - 60; g.strokeStyle = i % 2 ? `rgba(42,20,12,${0.4 * e * Math.min(1, d)})` : `rgba(240,248,255,${0.4 * e * Math.min(1, d)})`; g.lineWidth = 1.3 + d; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 8 * d, y + 50 * d); g.stroke(); } g.restore(); },
  snow(g, v, e) { g.save(); g.beginPath(); g.rect(X, Y, W, SH); g.clip(); for (let i = 0; i < 80; i++) { const d = i % 7 === 0 ? 2 : i % 3 === 0 ? 1.2 : 0.7, x = X + wrap(hash(i, 21) * W + Math.sin(v.tau * 0.9 + i) * 26 * d - v.cam.x * 0.1 * d, W + 60) - 30, y = Y + wrap(hash(i, 22) * SH + v.tau * (55 + 80 * hash(i, 23)) * d, SH + 60) - 30, p = P((q) => star(q, 0, 0, 7 * d, 2.6 * d, 6, 0)); g.save(); g.translate(x, y); g.rotate(v.tau * 0.5 + i); g.globalAlpha = 0.9 * e; g.fillStyle = '#fffdf6'; g.strokeStyle = 'rgba(60,34,24,0.5)'; g.lineWidth = 1.2; g.fill(p); g.stroke(p); g.restore(); } g.restore(); },
  dust(g, v, e) { for (let i = 0; i < 60; i++) { const d = i % 7 === 0 ? 2 : i % 3 === 0 ? 1 : 0.55, x = X + wrap(hash(i, 31) * W + v.tau * (30 + 44 * hash(i, 32)) * d, W + 60) - 30, y = 560 + hash(i, 33) * 620 + Math.sin(v.tau + i) * 16; K.glow(g, x, y, 12 * d, i % 2 ? '#7a4a26' : '#ffe9c0', 0.5 * e, 'source-over'); } },
};

export default {
  sets: Object.keys(SETS).filter((k) => !k.endsWith('~')),
  LOOK: { accent: '#E8AE50', ink: '#FCEBCB', plate: 'rgba(38,16,8,0.9)', call: '#FFE0A6', mote: '#FFF0C8', bird: '#2A1208', sweep: '#100703', cover: '#180A05', good: '#9ED6A6', bad: '#F4866A' },
  CAP: { ink: '#FCEBCB', key: '#FFC860', dim: 0.42, plate: 'rgba(38,16,8,0.9)', maxW: 820 },
  POST: { grain: 0.05, vignette: 0.34 },
  capPlate(c, cx, cy, w, h, a) {
    const x = w / 2 + 30, y = h / 2 + 3, p = (i) => P((q) => { const X = x - i, Y = y - i, n = 30; q.moveTo(-X + n, -Y); q.lineTo(X - n, -Y); q.quadraticCurveTo(X - n * 0.45, -Y * 0.5, X, 0); q.quadraticCurveTo(X - n * 0.45, Y * 0.5, X - n, Y); q.lineTo(-X + n, Y); q.quadraticCurveTo(-X + n * 0.45, Y * 0.5, -X, 0); q.quadraticCurveTo(-X + n * 0.45, -Y * 0.5, -X + n, -Y); q.closePath(); });
    c.save(); c.translate(cx, cy); c.save(); c.translate(0, 6); c.fillStyle = 'rgba(10,4,2,0.4)'; c.fill(p(-3)); c.restore(); c.fillStyle = '#2A1109'; c.fill(p(0)); c.save(); c.globalAlpha *= 0.5; c.fillStyle = hide('#4A2212'); c.fill(p(0)); c.restore(); c.strokeStyle = '#120603'; c.lineWidth = 3; c.stroke(p(0)); c.strokeStyle = 'rgba(232,174,80,0.8)'; c.lineWidth = 2; c.stroke(p(8));
    c.fillStyle = '#F2C06A'; c.beginPath(); for (const s of [-1, 1]) star(c, s * (x - 25), 0, 8, 3.6); c.fill(); c.restore();
  },
  async init(k, D, scenes) {
    scenes.forEach((s, i) => { for (const p of D.scenes[i].props || []) if (p.kind === 'tray' && p.state == null) s.props[p.id].st[0][1] = 1; });   // a tray without a state is full, as always
    K = k; SCN = scenes; OPEN = scenes.some((s) => s.variant?.open); const pad = (d) => { const c = cv(W / d, SH / d); return [c, ctxOf(c)]; }; [LC, LG] = pad(2); [LA, AG] = pad(2); [EM, EG] = pad(3); if (!WD) { [LAY, YG] = pad(1); [LIT, IG] = pad(1); [SM, SG] = pad(6); [BL, BG] = pad(3); } buildTheatre();
  },
  project,
  fx: FXS,
  draw(g, S, v0) {
    const v1 = near(v0), v = v1.set === 'old_room' && v1.variant.plain ? { ...v1, set: 'old_room~' } : v1.set === 'palace' && v1.variant.plain ? { ...v1, set: 'palace~' } : v1.set === 'pit' && v1.variant.outside ? { ...v1, set: 'pit~' } : v1.set === 'shore' && v1.variant.old && SETS['shore~'] ? { ...v1, set: 'shore~' } : v1, L = lamp(v); paintLamp(v, L); g.save(); g.beginPath(); g.rect(X, Y, W, SH + 1); g.clip();
    const { B, G } = drawPlace(g, v, L); g.save(); drawCast(g, v, L); g.restore();
    // the ground this side of the puppets
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; const front = SETS[v.set]?.front; if (front) { g.save(); front(helper(g, v, L, B), g); at(g, v, 0); LIP = [FLOOR, g.getTransform()]; g.restore(); } else for (const t of ['b', 'c']) { g.save(); ground(g, v, G, t); g.restore(); }
    g.save(); g.setTransform(LIP[1]); g.clip(LIP[0]); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'multiply'; g.globalAlpha = 0.9; g.imageSmoothingEnabled = !WD; g.drawImage(LA, X, Y, W, SH); g.restore();
    if (B.fore) { const m = nearK(v); for (const r of boxes(m[0], m[4], m[5], B.fore.on)) inBox(g, r, () => { g.globalCompositeOperation = 'multiply'; g.setTransform(...m); g.globalAlpha = 0.93; put(g, B.fore); }); }
    g.restore(); drawTheatre(g, v, L); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  },
};
