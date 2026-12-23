// Cinematic backend «shadow_play»: jointed cut-leather puppets and cut-paper places on a lamp-lit cloth
// (contract: docs/podcast_reels/CINEMATIC_ENGINE.md). Everything is painted as pale or dyed hide (what the panel lets
// through) and multiplied by one light, the lamp behind the cloth; so every place works in every mood by changing the lamp.
// Order of a frame: lamp -> places (far to near) x lamp -> windows and lamps lit -> rods, puppets, props x lamp ->
// one blurred silhouette very near -> the weave of the cloth -> the carved stage front.
// draw() is a pure function of v: offscreen canvases are scratch or finished textures only.
import { TAU, clamp, lerp, hash, noise1, rng, rgb, mix, P, cr, rr, dot, dots, row, star, diamond, almond, arch, poly, cv, Pen, LN, QN, hide } from './style_shadow_lib.js';
import { drawPerson, rodPoints } from './style_shadow_people.js';
import { drawProp, drawRope, EMIT } from './style_shadow_props.js';
import { SETS } from './style_shadow_sets.js';
import { idlePose, walkPose } from '../puppet.js';

const W = 1080, SH = 1500, VCY = 760, PITCH = 12;      // the cloth is seen in screen y 0..SH; the carved front is below it
let K, SCN = [], LC, LG, LA, AG, LAY, YG, LIT, IG, SM, SG, EM, EG, BL, BG, CLOTH, BAND, VAL;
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
const MK = Object.keys(MOOD);
function lamp(v) {
  const set = SETS[v.set] || {}, m = v.mood; let sum = 0; for (const k of MK) sum += m[k] || 0;
  const w = MK.map((k) => (sum > 0 ? (m[k] || 0) / sum : k === 'warm' ? 1 : 0)), mixN = (f) => MK.reduce((a, k, i) => a + w[i] * f(MOOD[k]), 0);
  const s = [0, 1, 2, 3, 4].map((i) => [0, 1, 2].map((c) => mixN((M) => rgb(M.s[i])[c]))), fl = mixN((M) => M.f), sun = [0, 1, 2, 4].map((i) => mixN((M) => M.sun[i])), sc = [0, 1, 2].map((c) => mixN((M) => rgb(M.sun[3])[c]));
  let cx = mixN((M) => M.c[0]), cy = mixN((M) => M.c[1]), r = mixN((M) => M.r), lev = v.light;
  if (!set.sky) { cx = lerp(cx, 540, 0.65); cy = lerp(cy, 620, 0.65); } if (set.pool) { cx = 540; cy = 700; r *= 0.8; }
  // the lamp breathes (an oil lamp more than the moon), and at a `light` transition it gutters out and another one is lit
  lev *= 1 + fl * (0.7 * noise1(v.tau * 5.1, 11) + 0.4 * noise1(v.tau * 12.7, 12)); cx += fl * 130 * noise1(v.tau * 3.1, 14); cy += fl * 90 * noise1(v.tau * 3.7, 15);
  let spark = 0; const S = v.S, next = SCN[S.i + 1];
  if (next && next.transition === 'light' && v.t > S.t1) { const u = clamp((v.t - S.t1) / 0.5); r *= lerp(1, 0.16, u ** 0.8); lev *= 1 - 0.3 * u * Math.max(0, Math.sin(u * 31)); spark = 0.5 * u; }
  if (S.transition === 'light' && S.i > 0 && v.t < S.t0 + 1.5) { const u = clamp((v.t - S.t0 - 0.5) / 0.95), e = 1 - (1 - u) ** 3; r *= lerp(0.14, 1, e) * (1 + 0.05 * Math.sin(u * 26) * (1 - u)); lev *= 1 - 0.34 * (1 - u) * Math.max(0, Math.sin(u * 40)); spark = 1 - u; }
  const dark = clamp((m.night || 0) + 0.95 * (m.dim || 0) + 0.8 * (m.dusk || 0) + 0.45 * (m.dawn || 0) + 0.6 * (m.warm || 0) + 0.5 * (m.cold || 0) + 0.42 * (m.gray || 0) + 0.2 * (m.day || 0) + 0.4 * clamp(1 - v.light));
  return { s, cx, cy, r: r * (0.62 + 0.38 * Math.min(1, lev)), lev, sun, sc, spark, dark, sky: !!set.sky, stars: set.sky ? clamp((m.night || 0) + 0.35 * (m.dim || 0)) : 0, out: clamp(1.15 - v.light), spill: s[1].map(Math.round).join(',') };
}
const css = (c, k = 1) => `rgb(${c.map((x) => Math.round(clamp(x * Math.min(1, k) + Math.max(0, k - 1) * 90, 0, 255))).join(',')})`;
function paintLamp(v, L) {
  const g = LG, k = 0.5, px = (540 - v.cam.x) * v.cam.z * 0.24 + v.cam.side * 60, py = (v.cam.y - 330) * v.cam.z * 0.24, zz = v.cam.z ** 0.4;
  g.setTransform(k, 0, 0, k, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; const lv = Math.max(0, L.lev) ** (L.lev < 1 ? 0.7 : 0.9);
  g.save(); g.translate(L.cx + px * 0.6, L.cy + py * 0.6); g.scale(1, 1.1); const q = g.createRadialGradient(0, 0, 0, 0, 0, L.r); L.s.forEach((c, i) => q.addColorStop([0, 0.27, 0.58, 0.86, 1][i], css(c, lv))); g.fillStyle = q; g.fillRect(-2600, -2600, 5200, 5200); g.restore();
  if (L.sky) {
    const [sx, sy, sr, sa] = L.sun, x = sx + px, y = sy + py, r = sr * zz, col = L.sc.map(Math.round).join(',');
    for (let i = 0; i < 70 && L.stars > 0.02; i++) { const a = L.stars * lv * (0.35 + 0.65 * (0.5 + 0.5 * noise1(v.tau * 1.3 + i * 7, 3))); g.fillStyle = `rgba(240,247,255,${a})`; g.beginPath(); if (i % 5) g.arc(hash(i, 1) * 1200 - 60 + px * 0.8, hash(i, 2) * 760 + py * 0.8, 1.6 + 2 * hash(i, 3), 0, TAU); else star(g, hash(i, 1) * 1200 - 60 + px * 0.8, hash(i, 2) * 700 + py * 0.8, 9, 3, 8, 0); g.fill(); }
    g.globalCompositeOperation = 'screen'; K.glow(g, x, y, r * 4.6, mixRGB(L.sc), 0.5 * sa * lv); g.globalCompositeOperation = 'source-over'; g.fillStyle = `rgba(${col},${sa * clamp(lv)})`; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
    g.strokeStyle = `rgba(${L.s[2].map(Math.round).join(',')},${0.5 * sa * clamp(lv)})`; g.lineWidth = 3; for (const q of [r + 1, r + 13]) { g.beginPath(); g.arc(x, y, q, 0, TAU); g.stroke(); }
  }
  if (L.spark > 0.01) K.glow(g, L.cx + px * 0.6, L.cy + py * 0.6, 130, '#ffd48a', 0.9 * L.spark);
  // the puppets touch the cloth: a little more light comes through them than through the places behind
  AG.setTransform(1, 0, 0, 1, 0, 0); AG.globalCompositeOperation = 'source-over'; AG.globalAlpha = 1; AG.drawImage(LC, 0, 0); AG.globalCompositeOperation = 'screen'; const lift = L.s[1].map((c) => Math.round((c * 0.5 + 118) * 0.24 * clamp(lv + 0.12))); AG.fillStyle = `rgb(${lift.join(',')})`; AG.fillRect(0, 0, 540, 750); AG.globalCompositeOperation = 'source-over';
}
const mixRGB = (c) => '#' + c.map((x) => Math.round(clamp(x, 0, 255)).toString(16).padStart(2, '0')).join('');

// ---------------------------------------------------------------- camera
function project(v, x, y, depth = 0) { const k = v.cam.z / (1 + depth * 0.16); return { x: 540 + (x - v.cam.x) * k + v.cam.side * depth * 40, y: VCY + (v.cam.y - y) * k - (depth > 0 ? depth * (26 + PITCH * (v.cam.pitch || 0)) * v.cam.z : 0), k }; }
const at = (g, v, d) => { const o = project(v, 0, 0, d); g.setTransform(o.k, 0, 0, o.k, o.x, o.y); return o; };
const nearK = (v) => { const k = v.cam.z ** 1.35; return [k, 0, 0, k, 540 - (540 + (v.cam.x - 540) * 1.25) * k - v.cam.side * 90, VCY + v.cam.y * k * 1.02]; };

// ---------------------------------------------------------------- places: finished textures, built the first time a set is seen
const CACHE = new Map();
function built(name) {
  if (CACHE.has(name)) { const b = CACHE.get(name); CACHE.delete(name); CACHE.set(name, b); return b; }
  const set = SETS[name], out = { layers: [], fore: null };
  for (const l of set.layers) {
    const f = 1 + 0.16 * l.d, half = (610 + 40 * l.d) * f + 360, x0 = 540 - half, w = 2 * half, top = 1240 + 150 * l.d, h = top + 30, q = l.q || (l.d < 1.3 ? 1.2 : l.d < 3.2 ? 0.95 : 0.7);
    const c = cv(w * q, h * q), g = ctxOf(c), e = cv(w * 0.4, h * 0.4), eg = ctxOf(e); for (const [a, s] of [[g, q], [eg, 0.4]]) a.setTransform(s, 0, 0, s, -x0 * s, top * s);
    const pen = new Pen(g, l.u, 'set', eg); let used = false; const lit = pen.lit.bind(pen); pen.lit = (...a) => { used = true; return lit(...a); }; l.paint(pen);
    const soft = (src, s, px) => { const d = cv(w * s, h * s), x = ctxOf(d); x.filter = `blur(${px * s}px)`; x.drawImage(src, 0, 0, w * s, h * s); return d; };
    let em = null; if (used) { em = cv(w * 0.4, h * 0.4); const x = ctxOf(em); x.filter = 'blur(9px)'; x.globalAlpha = 0.9; x.drawImage(e, 0, 0); x.filter = 'blur(1px)'; x.globalAlpha = 1; x.drawImage(e, 0, 0); }
    out.layers.push({ d: l.d, x0, top, w, h, c: l.d >= 2.6 ? soft(c, q, 0.5 + l.d * 0.32) : c, b: soft(c, 0.4, 9 + l.d), em });
  }
  if (set.fore) { const s = 0.42, a = cv(1900 * s, 2100 * s), g = ctxOf(a); g.setTransform(s, 0, 0, s, 410 * s, 1350 * s); set.fore(new Pen(g, 0, 'live')); const b = cv(1900 * s, 2100 * s), x = ctxOf(b); x.filter = `blur(${15 * s}px)`; x.drawImage(a, 0, 0); out.fore = b; }
  CACHE.set(name, out); while (CACHE.size > 4) CACHE.delete(CACHE.keys().next().value); return out;
}

// the ground: pale where it meets the place behind, darker towards us, with a cut edge
function edgePath(kind, y, s = 1) {
  const p = new Path2D(), a = -2300, b = 3400; p.moveTo(a, 1600); p.lineTo(a, y);
  if (kind === 'scallop' || kind === 'fringe') { const w = 40 * s; for (let x = a; x < b; x += w) kind === 'scallop' ? p.quadraticCurveTo(x + w / 2, y - 15 * s, x + w, y) : (p.lineTo(x + w * 0.2, y - 9 * s), p.lineTo(x + w * 0.5, y), p.lineTo(x + w * 0.8, y - 9 * s), p.lineTo(x + w, y)); }
  else if (kind === 'grass') for (let x = a; x < b; x += 15 * s) { const h = (12 + 22 * hash(Math.round(x), 4)) * s; p.lineTo(x + 5 * s, y - h); p.lineTo(x + 9 * s, y - 2); p.lineTo(x + 13 * s, y - h * 0.6); p.lineTo(x + 15 * s, y); }
  else if (kind === 'dune') for (let x = a; x < b; x += 420) { const h = 10 + 16 * hash(Math.round(x), 5); p.bezierCurveTo(x + 150, y - h, x + 250, y - h, x + 420, y); }
  else if (kind === 'stone') for (let x = a; x < b; x += 46 * s) { const h = (4 + 12 * hash(Math.round(x), 6)) * s; p.lineTo(x + 8 * s, y - h); p.lineTo(x + 34 * s, y - h * 0.8); p.lineTo(x + 46 * s, y); }
  p.lineTo(b, y); p.lineTo(b, 1600); p.closePath(); return p;
}
const ORN = {
  star: (q, y) => { for (let x = -1100; x < 2200; x += 60) { star(q, x, y, 13, 5.8); diamond(q, x + 30, y, 5, 9); } row(-1100, 2200, y - 26, 20).forEach((d) => dot(q, d[0], d[1], 2.6)); row(-1100, 2200, y + 26, 20).forEach((d) => dot(q, d[0], d[1], 2.6)); },
  almond: (q, y) => { for (let x = -1100; x < 2200; x += 46) { almond(q, x, y, 30, 6, 0.6); almond(q, x + 23, y, 30, 6, -0.6); } }, slab: (q, y) => { for (let x = -1100; x < 2200; x += 118) { q.rect(x, y - 24, 104, 3.4); q.rect(x + 52, y + 8, 104, 3.4); } },
  crack: (q, y) => { for (let x = -1100; x < 2200; x += 74) almond(q, x, y + 26 * hash(Math.round(x), 2), 54, 4.5, 0.7 * hash(Math.round(x), 3) - 0.35); }, bloom: (q, y) => { for (let x = -1100; x < 2200; x += 52) { almond(q, x, y, 34, 5.5, 1.2); almond(q, x + 18, y + 4, 30, 5, 1.95); } },
  shell: (q, y) => { for (let x = -1100; x < 2200; x += 88) for (let i = 0; i < 5; i++) { const a = -2.5 + i * 0.48; almond(q, x + Math.cos(a) * 11, y + Math.sin(a) * 11, 17, 3, a); } },
};
const ORNP = {}; let LIP = null;
function ground(g, v, G, tier) {
  if (tier === 'a') { const o = at(g, v, G.da ?? 2.2), e = G.edge === 'grass' ? 'grass' : G.edge === 'dune' ? 'dune' : 'flat', c = mix(G.a, '#fff6e6', 0.3), q = g.createLinearGradient(0, 0, 0, 560 / o.k); q.addColorStop(0, c); q.addColorStop(0.5, mix(G.a, '#2A1208', 0.1)); q.addColorStop(1, mix(G.a, '#2A1208', 0.5)); g.fillStyle = q; const p = ORNP['a' + e] ||= edgePath(e, 0, 0.7); g.fill(p); g.strokeStyle = 'rgba(40,18,8,0.55)'; g.lineWidth = 2.4; g.stroke(p); return; }
  const o = g.getTransform && (at(g, v, tier === 'b' ? 0 : -1.1), g.getTransform()), y = tier === 'b' ? 24 : 118, e = tier === 'b' ? G.edge : 'scallop', key = tier + e, p = ORNP[key] ||= edgePath(e, y), q = g.createLinearGradient(0, y, 0, y + 330); const c = tier === 'b' ? G.b : mix(G.b, '#1A0A04', 0.55); q.addColorStop(0, c); q.addColorStop(1, mix(c, '#150803', 0.7));
  g.fillStyle = q; g.fill(p); g.strokeStyle = 'rgba(24,9,4,0.9)'; g.lineWidth = 3; g.stroke(p); if (tier === 'b') LIP = [p, o]; const w = ORNP[tier + G.orn] ||= P((r) => (tier === 'b' ? ORN[G.orn] || ORN.star : ORN.star)(r, tier === 'b' ? y + 52 : y + 48)); g.save(); g.globalAlpha = tier === 'b' ? 0.5 : 0.3; g.fillStyle = '#F6CE8C'; g.fill(w); g.restore();
}

// things that lie on the floor in perspective, and the moving parts of a place
function helper(g, v, L) {
  const pt = (x, y, d) => { const q = project(v, x, y, d); return [q.x, q.y]; }, scr = () => g.setTransform(1, 0, 0, 1, 0, 0), quad = (x0, x1, d0, d1) => P((p) => poly(p, [pt(x0, 0, d0), pt(x1, 0, d0), pt(x1, 0, d1), pt(x0, 0, d1)]));
  const flatAt = (x, d, sy, fn) => { const q = project(v, x, 0, d); g.setTransform(q.k, 0, 0, q.k * sy, q.x, q.y); fn(); };
  const line = (a, b, w, c, al) => { scr(); g.globalAlpha = al; g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); g.globalAlpha = 1; }, da = (SETS[v.set].ground?.da ?? 2.2);
  const H = {
    tau: v.tau, t: v.t, lamp: L.dark,
    at(d, fn, u = d > 1 ? 0.12 : 0) { g.save(); at(g, v, d); const p = new Pen(g, u, 'live'); fn(p); g.restore(); },
    carpet(x0, x1, d0, d1, A, B, rows = 1) {
      scr(); const pen = new Pen(g, 0.1); pen.lw = 2.6; const D = (u) => lerp(d0, d1, u);
      if (rows > 1) { for (let i = 0; i < rows; i++) { pen.cut(quad(x0, x1, D(i / rows), D((i + 0.86) / rows)), A, { flat: 1 }); pen.cut(quad(x0, x1, D((i + 0.86) / rows), D((i + 1) / rows)), '#E0A850', { flat: 1, lw: 1.6 }); } for (let i = 0; i < rows; i++) for (let x = x0 + 70; x < x1; x += 140) flatAt(x, D((i + 0.43) / rows), 0.3, () => { g.fillStyle = '#F1CF94'; g.globalAlpha = 0.55; g.fill(STAR); g.globalAlpha = 1; }); return; }
      pen.cut(quad(x0, x1, d0, d1), A, { flat: 1 }); pen.cut(quad(x0 + 36, x1 - 36, D(0.1), D(0.9)), '#EDC98C', { flat: 1, lw: 1.8 }); pen.cut(quad(x0 + 52, x1 - 52, D(0.14), D(0.86)), B, { flat: 1, lw: 1.8 }); pen.cut(quad(x0 + 118, x1 - 118, D(0.28), D(0.72)), A, { flat: 1, lw: 1.8 });
      for (let x = x0 + 190; x < x1 - 120; x += 130) flatAt(x, D(0.5), 0.3, () => { g.fillStyle = '#F6D79C'; g.fill(STAR); }); for (let i = 0; i <= 14; i++) for (const s of [0, 1]) { const d = D(i / 14), a = pt(s ? x1 : x0, 0, d), b = pt(s ? x1 + 20 : x0 - 20, 0, d); line(a, b, 2.6, '#F1DFB6', 0.8); }
    },
    tiles(n, al) { const s = 1080 / n; for (let x = -1100; x <= 2300; x += s * 1.35) line(pt(x, 0, da), pt(x, 0, -1.4), 2.2, '#3A1A0A', al); for (const u of [0.82, 0.62, 0.4, 0.17, -0.1, -0.42]) { const y = pt(0, 0, da * u)[1]; line([0, y], [W, y], 2.2, '#3A1A0A', al); } },
    ripples(c) { for (let i = 0; i < 46; i++) { const d = lerp(da, -0.6, (i + 0.5) / 46), x = -900 + hash(i, 8) * 2900, q = pt(x, 0, d), k = v.cam.z / (1 + 0.16 * d), w = (70 + 120 * hash(i, 9)) * k; scr(); g.globalAlpha = 0.34; g.strokeStyle = c; g.lineWidth = 3 * k; g.lineCap = 'round'; g.beginPath(); g.moveTo(q[0] - w, q[1]); g.quadraticCurveTo(q[0], q[1] - 9 * k, q[0] + w, q[1] + 2 * k); g.stroke(); g.globalAlpha = 1; } },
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
const STAR = P((p) => { star(p, 0, 0, 42, 19); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; dot(p, Math.cos(a) * 52, Math.sin(a) * 52, 4); } });

function drawPlace(g, v, L) {
  const set = SETS[v.set] || SETS.void, B = built(SETS[v.set] ? v.set : 'void'), G = set.ground, da = G.da ?? 2.2, h = helper(g, v, L), fk = v.focus.k, glowOn = L.dark > 0.06;
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.fillStyle = '#fff'; g.fillRect(0, 0, W, SH);
  if (glowOn) { EG.setTransform(1, 0, 0, 1, 0, 0); EG.globalCompositeOperation = 'source-over'; EG.globalAlpha = 1; EG.clearRect(0, 0, 360, 500); }
  const layer = (l) => {
    const u = clamp(fk * Math.abs(l.d - v.focus.depth) * 0.62 - 0.08), a = l.d >= 1.5 ? 0.95 : 1; at(g, v, l.d); if (u < 0.96) { g.globalAlpha = a; g.drawImage(l.c, l.x0, -l.top, l.w, l.h); } if (u > 0.03) { g.globalAlpha = a * (u >= 0.96 ? 1 : u); g.drawImage(l.b, l.x0, -l.top, l.w, l.h); } g.globalAlpha = 1;
    if (glowOn) { const o = project(v, 0, 0, l.d); EG.setTransform(o.k / 3, 0, 0, o.k / 3, o.x / 3, o.y / 3); EG.globalCompositeOperation = 'destination-out'; EG.drawImage(l.b, l.x0, -l.top, l.w, l.h); if (l.em) { EG.globalCompositeOperation = 'lighter'; EG.drawImage(l.em, l.x0, -l.top, l.w, l.h); } }
  };
  for (const l of B.layers) if (l.d >= da) layer(l);
  if (set.sea) set.live(h);
  ground(g, v, G, 'a'); g.save(); set.floor?.(h); g.restore(); g.setTransform(1, 0, 0, 1, 0, 0);
  if (glowOn) { const y = project(v, 0, 0, da).y / 3; EG.setTransform(1, 0, 0, 1, 0, 0); EG.globalCompositeOperation = 'destination-out'; EG.fillStyle = '#000'; EG.fillRect(0, y, 360, 500); }
  for (let i = 0; i < (set.pool ? 0 : Math.min(4, v.extras)); i++) { const d = da * 0.94, dir = i % 2 ? -1 : 1, sp = 34 + 10 * i, x = (((hash(i, 40) * 2000 + dir * sp * v.tau) % 2200) + 2200) % 2200 - 560, q = project(v, x, 0, d), k = q.k * (540 / 290) * 0.96; g.setTransform(k * dir, 0, 0, k, q.x, q.y); drawPerson(g, { kind: i === 1 ? 'woman' : 'man', look: i + 1, pose: walkPose(idlePose(v.tau, i), (sp * v.tau) / 34, 1), held: [] }, null, mix('#6A3A20', '#fff6e6', 0.42)); }
  for (const l of B.layers) if (l.d < da) layer(l);
  if (!set.sea && set.live) { g.save(); set.live(h); g.restore(); }
  // the lamp shines through everything painted so far
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'multiply'; g.drawImage(LC, 0, 0, W, SH);
  const on = clamp(L.dark * 1.05); if (glowOn) { g.globalCompositeOperation = 'screen'; g.globalAlpha = on; g.drawImage(EM, 0, 0, W, SH); g.globalAlpha = 1; }
  for (const [x, y, d, r, c, a] of set.halos || []) { const q = project(v, x, -y, d), f = 1 + 0.07 * noise1(v.tau * 6 + x, 21); K.glow(g, q.x, q.y, r * q.k, c, a * on * f); K.glow(g, q.x, q.y, r * q.k * 0.34, '#fff0c4', a * 0.8 * on * f); }
  if (set.beam) { const [x0, x1, y0, d, sl] = set.beam, a = project(v, x0, -y0, d), b = project(v, x1, -y0, d), c = project(v, x1 + sl + 130, 0, 0.2), e = project(v, x0 + sl - 40, 0, 0.2), al = (0.2 * ((v.mood.day || 0) + 0.8 * (v.mood.dawn || 0) + 0.7 * (v.mood.warm || 0) + 0.6 * (v.mood.dusk || 0)) + 0.16 * ((v.mood.night || 0) + (v.mood.cold || 0)) + 0.07 * (v.mood.gray || 0)) * clamp(L.lev);
    if (al > 0.01) { const q = g.createLinearGradient(0, a.y, 0, c.y); q.addColorStop(0, `rgba(${L.s[0].map(Math.round).join(',')},${al})`); q.addColorStop(1, `rgba(${L.s[0].map(Math.round).join(',')},0)`); g.fillStyle = q; g.globalCompositeOperation = 'screen'; for (const s of [0, 26]) { g.beginPath(); g.moveTo(a.x + s, a.y); g.lineTo(b.x - s, b.y); g.lineTo(c.x - s * 2, c.y); g.lineTo(e.x + s * 2, e.y); g.fill(); }
      for (let i = 0; i < 16; i++) { const u = (hash(i, 61) + v.tau * 0.022 * (0.5 + hash(i, 62))) % 1, w = 0.1 + 0.8 * hash(i, 63), x = lerp(lerp(a.x, b.x, w), lerp(e.x, c.x, w), u) + 16 * Math.sin(v.tau * 0.6 + i), y = lerp(a.y, c.y, u); K.glow(g, x, y, 7 + 7 * hash(i, 64), '#fff0cc', 0.75 * al * 3 * Math.sin(u * Math.PI)); } } }
  g.globalCompositeOperation = 'source-over'; return { B, G };
}

// ---------------------------------------------------------------- puppets and props: one sheet of dyed hide per depth, lit by the lamp
function boxOf(v, it) {
  if (it.kind === 'bars' || it.kind === 'rope') return [0, 0, W, SH]; const q = project(v, it.x, it.pose ? 0 : it.y, it.depth), s = it.pose ? it.h * q.k : 560 * it.s * q.k, a = it.pose ? 0.62 : 0.72;
  return [q.x - s * a - 20, q.y - s * (it.pose ? 1.42 : 1.05) - 20, q.x + s * a + 20, q.y + s * 0.12 + 24];
}
function paintItem(g, v, it) {
  if (!it.pose) {
    if (it.kind === 'rope') { g.setTransform(1, 0, 0, 1, 0, 0); const a = project(v, it.x, it.y, it.depth), b = project(v, it.x2 ?? it.x + 200, it.y2 ?? it.y, it.depth); drawRope(g, a, b, a.k * it.s, v.tau); return; }
    const q = project(v, it.x, it.y, it.depth), k = q.k * it.s; g.setTransform(k * (it.dir || 1), 0, 0, k, q.x, q.y); drawProp(K, g, it, v.tau); return;
  }
  const q = project(v, it.x, 0, it.depth), s = (it.h / 290) * q.k, f = Math.abs(it.flip) < 0.08 ? 0.08 * (it.flip < 0 ? -1 : 1) : it.flip; g.setTransform(s * f, 0, 0, s, q.x, q.y);
  drawPerson(g, it, it.held.length ? (c, H) => { for (const p of it.held) { const h = it.two ? { x: (H.near.x + H.far.x) / 2, y: (H.near.y + H.far.y) / 2 } : H.near; c.save(); c.translate(h.x, h.y); c.scale(0.5 * (p.s || 1), 0.5 * (p.s || 1)); drawProp(K, c, p, v.tau, true); c.restore(); } } : null);
}
function sheet(g, v, items, px, alpha) {
  let b = [W, SH, 0, 0]; for (const it of items) { const q = boxOf(v, it); b = [Math.min(b[0], q[0]), Math.min(b[1], q[1]), Math.max(b[2], q[2]), Math.max(b[3], q[3])]; }
  const x = Math.max(0, Math.floor(b[0] / 6) * 6), y = Math.max(0, Math.floor(b[1] / 6) * 6), w = Math.min(W, Math.ceil(b[2] / 6) * 6) - x, h = Math.min(SH, Math.ceil(b[3] / 6) * 6) - y; if (w < 6 || h < 6) return;
  const clip = (c, k = 1) => { c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.filter = 'none'; c.save(); c.beginPath(); c.rect(x * k, y * k, w * k, h * k); c.clip(); c.clearRect(x * k, y * k, w * k, h * k); };
  clip(YG); for (const it of items) { YG.save(); paintItem(YG, v, it); YG.restore(); } YG.restore();
  clip(IG); IG.drawImage(LA, x / 2, y / 2, w / 2, h / 2, x, y, w, h); IG.globalCompositeOperation = 'multiply'; IG.drawImage(LAY, x, y, w, h, x, y, w, h); IG.globalCompositeOperation = 'destination-in'; IG.drawImage(LAY, x, y, w, h, x, y, w, h); IG.restore();
  clip(SG, 1 / 6); SG.drawImage(LAY, x, y, w, h, x / 6, y / 6, w / 6, h / 6); SG.globalCompositeOperation = 'source-in'; SG.fillStyle = '#1C0A04'; SG.fillRect(x / 6, y / 6, w / 6, h / 6); SG.restore();
  g.setTransform(1, 0, 0, 1, 0, 0); const z = v.cam.z; g.globalAlpha = 0.3 * alpha; g.drawImage(SM, x / 6, y / 6, w / 6, h / 6, x + 9 * z, y + 5 * z, w, h); g.globalAlpha = alpha;
  if (px < 0.9) g.drawImage(LIT, x, y, w, h, x, y, w, h);
  else { const k = 1 / 3; clip(BG, k); BG.filter = `blur(${(px * k).toFixed(2)}px)`; BG.drawImage(LIT, x, y, w, h, x * k, y * k, w * k, h * k); BG.restore(); if (px < 4) { g.drawImage(LIT, x, y, w, h, x, y, w, h); g.globalAlpha = alpha * clamp((px - 0.9) / 3.1); } g.drawImage(BL, x * k, y * k, w * k, h * k, x, y, w, h); }
  g.globalAlpha = 1;
}
function drawCast(g, v, L) {
  const items = [...v.props.filter((p) => !p.holder), ...v.actors].sort((a, b) => b.depth - a.depth || (a.pose ? 1 : 0) - (b.pose ? 1 : 0) || 0);
  g.setTransform(1, 0, 0, 1, 0, 0);
  // where they stand: a soft contact shadow and its fall on the paper ground
  for (const it of items) { if (it.kind === 'rope' || it.kind === 'bars' || (!it.pose && it.y > 60)) continue; const q = project(v, it.x, 0, it.depth), r = (it.pose ? 118 * (it.h / 540) + (it.sit || 0) * 60 : 120 * it.s) * q.k; g.save(); g.translate(q.x + (it.sit || 0) * 34 * (it.dir || 1) * q.k, q.y + 5 * q.k); g.scale(1, 0.17); const s = g.createRadialGradient(0, 0, 0, 0, 0, r); s.addColorStop(0, `rgba(24,9,4,${0.62 * it.alpha})`); s.addColorStop(0.55, `rgba(24,9,4,${0.3 * it.alpha})`); s.addColorStop(1, 'rgba(24,9,4,0)'); g.fillStyle = s; g.fillRect(-r, -r, 2 * r, 2 * r); g.restore(); }
  // the puppeteer's rods: behind every figure, so that they can never cross a head
  for (const a of v.actors) { const q = project(v, a.x, 0, a.depth), s = (a.h / 290) * q.k, R = rodPoints(a); for (const [p, tl] of [[R.hand, 0.2], [R.back, -0.09]]) { const x = q.x + p.x * s * a.flip, y = q.y + p.y * s, e = SH - y; if (e <= 0) continue; g.globalAlpha = 0.62 * a.alpha; g.strokeStyle = '#2A1208'; g.lineWidth = 3.4 * Math.min(1.6, q.k); g.beginPath(); g.moveTo(x, y); g.lineTo(x + e * tl * a.flip, SH); g.stroke(); } } g.globalAlpha = 1;
  // people and props of one depth share a sheet; prison bars stay behind the people (nothing crosses a face)
  const bars = items.filter((p) => p.kind === 'bars'), rest = items.filter((p) => p.kind !== 'bars'), groups = []; for (const it of [...bars, ...rest]) { const px = clamp(v.focus.k * Math.abs(it.depth - v.focus.depth) * 7.5 * Math.min(1.5, v.cam.z / 1.6), 0, 20), q = groups[groups.length - 1]; if (q && Math.abs(q.px - px) < 0.01 && q.a === it.alpha) q.items.push(it); else groups.push({ px, a: it.alpha, items: [it] }); }
  for (const q of groups) sheet(g, v, q.items, q.px, q.a);
  // what they hold or carry gives light
  const glow = (kind, st, x, y, s, al) => { for (const [dx, dy, r, c, a] of EMIT[kind]?.(st, v.tau) || []) K.glow(g, x + dx * s, y + dy * s, r * s, c, a * al * lerp(0.45, 1, L.dark)); };
  g.setTransform(1, 0, 0, 1, 0, 0); for (const it of items) if (!it.pose) { const q = project(v, it.x, it.y, it.depth); glow(it.kind, it.state ?? 0, q.x, q.y, q.k * it.s, it.alpha); } else for (const p of it.held) { const q = project(v, it.x, 0, it.depth), s = (it.h / 290) * q.k, H = K.hands(it.pose), h = it.two ? { x: (H.near.x + H.far.x) / 2, y: (H.near.y + H.far.y) / 2 } : H.near; glow(p.kind, p.state ?? 0, q.x + h.x * s * it.flip, q.y + h.y * s + (p.kind === 'lantern' ? 165 * s : 0), s * 0.5, it.alpha); }
}

// ---------------------------------------------------------------- the theatre: the cloth's weave, the fringe and the carved front
function buildTheatre() {
  const R = rng(7); CLOTH = cv(1400, 1700); let g = ctxOf(CLOTH); g.fillStyle = '#fff'; g.fillRect(0, 0, 1400, 1700);
  for (let i = 0; i < 90; i++) { const x = R() * 1400, y = R() * 1700, r = 90 + R() * 260, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(120,86,56,${0.02 + R() * 0.045})`); q.addColorStop(1, 'rgba(120,86,56,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  for (let i = 0; i < 9; i++) { const x = 40 + R() * 1320, w = 60 + R() * 90, al = 0.014 + R() * 0.018, q = g.createLinearGradient(x - w, 0, x + w, 0); for (let k = 0; k <= 8; k++) q.addColorStop(k / 8, `rgba(80,52,34,${al * Math.sin((k / 8) * Math.PI) ** 2})`); g.fillStyle = q; g.fillRect(x - w, 0, 2 * w, 1700); }
  const t = cv(96, 96), h = ctxOf(t); h.fillStyle = '#fff'; h.fillRect(0, 0, 96, 96); for (let i = 0; i < 32; i++) { h.fillStyle = `rgba(80,58,40,${0.045 + R() * 0.014})`; h.fillRect(0, i * 3, 96, 1.4); h.fillStyle = `rgba(80,58,40,${0.04 + R() * 0.014})`; h.fillRect(i * 3, 0, 1.3, 96); } for (let i = 0; i < 7; i++) { h.fillStyle = `rgba(80,58,40,${0.008 + R() * 0.012})`; h.fillRect(0, Math.floor(R() * 32) * 3, 96, 2.2); }
  g.globalCompositeOperation = 'multiply'; g.fillStyle = g.createPattern(t, 'repeat'); g.fillRect(0, 0, 1400, 1700);
  BAND = cv(W, 430); g = ctxOf(BAND); g.fillStyle = '#180C06'; g.fillRect(0, 0, W, 430);
  const relief = (p, w = 3) => { for (const [d, c] of [[-1.5, 'rgba(136,82,42,0.55)'], [1.5, 'rgba(0,0,0,0.65)'], [0, '#3E2212']]) { g.save(); g.translate(d, d); g.strokeStyle = c; g.lineWidth = w; g.stroke(p); g.restore(); } };
  g.fillStyle = '#24120A'; g.fillRect(0, 0, W, 40); relief(rr(-10, 6, W + 20, 28), 3); relief(P((p) => { for (let x = 20; x < W; x += 40) { diamond(p, x, 20, 9, 7); } }), 2.4);
  for (const x0 of [26, 554]) { relief(rr(x0, 66, 500, 380, 10), 4); g.save(); g.beginPath(); g.rect(x0 + 14, 80, 472, 360); g.clip(); relief(P((p) => { for (let y = 120; y < 500; y += 82) for (let x = x0 + 48; x < x0 + 500; x += 82) { star(p, x, y, 30, 17); p.moveTo(x + 30, y); p.lineTo(x + 52, y); p.moveTo(x, y + 30); p.lineTo(x, y + 52); } }), 2.6); g.restore(); }
  VAL = cv(W, 120); g = ctxOf(VAL); const v = P((p) => { p.moveTo(-10, -10); p.lineTo(1090, -10); p.lineTo(1090, 40); for (let x = 1080; x > -10; x -= 54) p.arc(x - 27, 40, 27, 0, Math.PI, false); p.closePath(); for (let x = 27; x < W; x += 54) { dot(p, x, 50, 5); star(p, x, 18, 10, 4.5); } }); g.fillStyle = '#1B0E07'; g.fill(v, 'evenodd'); g.strokeStyle = 'rgba(136,82,42,0.55)'; g.lineWidth = 2; g.stroke(v);
}
function drawTheatre(g, v, L) {
  const z = v.cam.z, ox = Math.round(clamp((540 - v.cam.x) * z * 0.6, -160, 160)) - 160, oy = Math.round(clamp((v.cam.y - 330) * z * 0.4, -100, 100)) - 100;
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'multiply'; g.drawImage(CLOTH, ox, oy); g.globalCompositeOperation = 'source-over';
  const vy = -(z - 1) * 230; if (vy > -90) g.drawImage(VAL, 0, vy);
  const top = SH, lev = clamp(L.lev); g.drawImage(BAND, 0, top); g.globalCompositeOperation = 'multiply'; g.fillStyle = css(L.s[1], 0.35 + 0.65 * lev); g.fillRect(0, top, W, 420); g.globalCompositeOperation = 'source-over';
  const q = g.createLinearGradient(0, top - 60, 0, top + 4); q.addColorStop(0, 'rgba(8,3,1,0)'); q.addColorStop(1, 'rgba(8,3,1,0.78)'); g.fillStyle = q; g.fillRect(0, top - 60, W, 64);
  g.save(); g.globalCompositeOperation = 'screen'; g.translate(540, top + 10); g.scale(1.3, 0.42); const s = g.createRadialGradient(0, 0, 0, 0, 0, 700); s.addColorStop(0, `rgba(${L.spill},${0.34 * lev})`); s.addColorStop(0.5, `rgba(${L.spill},${0.13 * lev})`); s.addColorStop(1, `rgba(${L.spill},0)`); g.fillStyle = s; g.beginPath(); g.rect(-700, -10, 1400, 1100); g.fill(); g.restore();
}

// ---------------------------------------------------------------- particles cut for a bright cloth
const wrap = (x, m) => ((x % m) + m) % m;
const FXS = {
  rain(g, v, e) { g.save(); g.beginPath(); g.rect(0, 0, W, SH); g.clip(); g.lineCap = 'round'; for (let i = 0; i < 120; i++) { const d = i % 7 === 0 ? 1.9 : i % 3 === 0 ? 1 : 0.6, x = wrap(hash(i, 13) * W - v.tau * 130 * d, W + 80) - 40, y = wrap(hash(i, 14) * SH + v.tau * (1250 + 500 * hash(i, 15)) * d, SH + 120) - 60; g.strokeStyle = i % 2 ? `rgba(42,20,12,${0.4 * e * Math.min(1, d)})` : `rgba(240,248,255,${0.4 * e * Math.min(1, d)})`; g.lineWidth = 1.3 + d; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 8 * d, y + 50 * d); g.stroke(); } g.restore(); },
  snow(g, v, e) { g.save(); g.beginPath(); g.rect(0, 0, W, SH); g.clip(); for (let i = 0; i < 80; i++) { const d = i % 7 === 0 ? 2 : i % 3 === 0 ? 1.2 : 0.7, x = wrap(hash(i, 21) * W + Math.sin(v.tau * 0.9 + i) * 26 * d - v.cam.x * 0.1 * d, W + 60) - 30, y = wrap(hash(i, 22) * SH + v.tau * (55 + 80 * hash(i, 23)) * d, SH + 60) - 30, p = P((q) => star(q, 0, 0, 7 * d, 2.6 * d, 6, 0)); g.save(); g.translate(x, y); g.rotate(v.tau * 0.5 + i); g.globalAlpha = 0.9 * e; g.fillStyle = '#fffdf6'; g.strokeStyle = 'rgba(60,34,24,0.5)'; g.lineWidth = 1.2; g.fill(p); g.stroke(p); g.restore(); } g.restore(); },
  dust(g, v, e) { for (let i = 0; i < 60; i++) { const d = i % 7 === 0 ? 2 : i % 3 === 0 ? 1 : 0.55, x = wrap(hash(i, 31) * W + v.tau * (30 + 44 * hash(i, 32)) * d, W + 60) - 30, y = 560 + hash(i, 33) * 620 + Math.sin(v.tau + i) * 16; K.glow(g, x, y, 12 * d, i % 2 ? '#7a4a26' : '#ffe9c0', 0.5 * e, 'source-over'); } },
};

export default {
  sets: Object.keys(SETS),
  LOOK: { accent: '#E8AE50', ink: '#FCEBCB', plate: 'rgba(38,16,8,0.9)', call: '#FFE0A6', mote: '#FFF0C8', bird: '#2A1208', sweep: '#100703', cover: '#180A05', good: '#9ED6A6', bad: '#F4866A' },
  CAP: { ink: '#FCEBCB', key: '#FFC860', dim: 0.42, plate: 'rgba(38,16,8,0.9)', maxW: 820 },
  POST: { grain: 0.05, vignette: 0.34 },
  capPlate(c, cx, cy, w, h, a) {
    const x = w / 2 + 30, y = h / 2 + 3, p = (i) => P((q) => { const X = x - i, Y = y - i, n = 30; q.moveTo(-X + n, -Y); q.lineTo(X - n, -Y); q.quadraticCurveTo(X - n * 0.45, -Y * 0.5, X, 0); q.quadraticCurveTo(X - n * 0.45, Y * 0.5, X - n, Y); q.lineTo(-X + n, Y); q.quadraticCurveTo(-X + n * 0.45, Y * 0.5, -X, 0); q.quadraticCurveTo(-X + n * 0.45, -Y * 0.5, -X + n, -Y); q.closePath(); });
    c.save(); c.translate(cx, cy); c.save(); c.translate(0, 6); c.fillStyle = 'rgba(10,4,2,0.4)'; c.fill(p(-3)); c.restore(); c.fillStyle = '#2A1109'; c.fill(p(0)); c.save(); c.globalAlpha *= 0.5; c.fillStyle = hide('#4A2212'); c.fill(p(0)); c.restore(); c.strokeStyle = '#120603'; c.lineWidth = 3; c.stroke(p(0)); c.strokeStyle = 'rgba(232,174,80,0.8)'; c.lineWidth = 2; c.stroke(p(8));
    c.fillStyle = '#F2C06A'; c.beginPath(); for (const s of [-1, 1]) star(c, s * (x - 25), 0, 8, 3.6); c.fill(); c.restore();
  },
  async init(k, D, scenes) {
    K = k; SCN = scenes; LC = cv(540, 750); LG = ctxOf(LC); LA = cv(540, 750); AG = ctxOf(LA); LAY = cv(W, SH); YG = ctxOf(LAY); LIT = cv(W, SH); IG = ctxOf(LIT); SM = cv(180, 250); SG = ctxOf(SM); EM = cv(360, 500); EG = ctxOf(EM); BL = cv(360, 500); BG = ctxOf(BL); buildTheatre();
  },
  project,
  fx: FXS,
  draw(g, S, v) {
    const L = lamp(v); paintLamp(v, L); g.save(); g.beginPath(); g.rect(0, 0, W, SH + 1); g.clip();
    const { B, G } = drawPlace(g, v, L); g.save(); drawCast(g, v, L); g.restore();
    // the ground this side of the puppets
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; for (const t of ['b', 'c']) { g.save(); ground(g, v, G, t); g.restore(); }
    g.save(); g.setTransform(LIP[1]); g.clip(LIP[0]); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'multiply'; g.globalAlpha = 0.9; g.drawImage(LA, 0, 0, W, SH); g.restore();
    if (B.fore) { g.save(); g.globalCompositeOperation = 'multiply'; g.setTransform(...nearK(v)); g.globalAlpha = 0.93; g.drawImage(B.fore, -410, -1350, 1900, 2100); g.restore(); }
    g.restore(); drawTheatre(g, v, L); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  },
};
