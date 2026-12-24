// « بدون رياء » PARABLE reels: shared toolkit + runtime for renderer/parable.html (render_data kind "parable").
// A parable reel tells a hadith with an animated scene: faceless characters, painted or flat-vector light, a slow
// camera, almost no text. Three looks share this core (STYLE.landscape r09, STYLE.night_house r06, STYLE.journey r05);
// one scene script per hadith lives in renderer/js/parables/<scene>.js and only draws the picture.
//
// HOW TO WRITE A NEW PARABLE (see parables/h3127.js = landscape, h4704.js = journey, h5516.js = night_house):
//  1. pipeline/parable_prepare.py: add a SCENES entry (style, duration, hook/label/page times, label SEARCH KEYS that
//     are cut from the hadith, page split keys, sfx events) and run it -> data/h_<id>_P/render_data.json; then
//     pipeline/sfx.py on that file. Never type religious text in a scene file: the core draws every string.
//  2. renderer/js/parables/<scene>.js exports default {
//       setup(K, D)          paint offscreen canvases once (K = this toolkit, D = render_data)
//       draw(ctx, t, K)      draw the picture for time t (pure function of t)
//       labelAt(key, t)      -> [x, y] screen point under which the label of D.labels[key] sits (or null)
//       labelStyle 'plain' | 'chip', labelHalo, hookRegion {top,bottom}, hookBias, endRegion {top,bottom}, endBias,
//       scrim (0..1 dark band behind texts), scrimCol 'r,g,b', vignette, grain, coverBrand (false hides it),
//       hookScrim, hookScrimCol (the band behind the cover's title alone), hookScrimUp (it starts at the very top: a bright sky shows no edge), hookLabel (colour of the series line: a bright sky),
//       hookShimmer: 0 (no gleam over the cover title: in a dark sky it reads as a moon) }
//     The core then draws, over the picture: the cover/hook (title ar+en, «حديث صحيح», brand) from t = 0 to the hook
//     card's end, the labels in their time windows, the hadith pages (+ source block on the last page), the brand.
//  3. node renderer/render.mjs sheet|video --page parable.html --data data/h_<id>_P/render_data.json ...
// Page contract (same as reminder.html): window.R = { ready, fontsOk, warnings, init(data), renderAt(t) }.
// Every frame is a pure function of t: no Math.random, no clock. All randomness = rnd(i, k) (hash).
// Text rule: every string drawn comes from render_data (written by pipeline/parable_prepare.py, which slices it from
// HadeethEnc source.json). This file contains no Arabic or English sentence. Generated text: Arabic-Indic digits of
// the counter and the separators " · " / ": " that join approved strings on the source line.
// Picture rules: faceless adult men only (no eyes, nose or mouth), nothing for Allah, never the Prophet (peace be
// upon him) in any form, nothing literal of the unseen, no violence or injury.
import { TAU, clamp, lerp, prog, ease, hash, hex2rgb, mixHex, keys, env } from './util.js';

export { TAU, clamp, lerp, prog, ease, hash, hex2rgb, mixHex, keys, env };
export const W = 1080, H = 1920;
export const FONTS = { AR: '"Scheherazade New"', RUQ: '"Aref Ruqaa"', EN: '"Montserrat", "Scheherazade New"' };
const { AR, RUQ, EN } = FONTS;
export const SAFE = { x0: 70, x1: 1010, y0: 220, y1: 1700 };

// ================================================================ deterministic noise
export const rnd = (i, k = 0) => hash(Math.imul(i | 0, 0x27d4eb2d) ^ Math.imul((k | 0) + 0x165667b1, 0x9e3779b1));
export const rr = (i, k, a, b) => a + (b - a) * rnd(i, k);
export const smooth = (x) => x * x * (3 - 2 * x);
export const sstep = (a, b, x) => smooth(clamp((x - a) / (b - a)));
const wrapI = (i, p) => (p ? ((i % p) + p) % p : i);
// 1D value noise; `period` (lattice cells) makes it tile
export function vn1(x, seed = 0, period = 0) {
  const i = Math.floor(x), f = x - i;
  return lerp(rnd(wrapI(i, period), seed), rnd(wrapI(i + 1, period), seed), smooth(f));
}
export function fbm1(x, seed = 0, oct = 4, period = 0) {
  let s = 0, a = 0.5, f = 1, n = 0;
  for (let o = 0; o < oct; o++) { s += a * vn1(x * f, seed + o * 31, period * f); n += a; a *= 0.5; f *= 2; }
  return s / n;
}
export function vn2(x, y, seed = 0, px = 0) {
  const i = Math.floor(x), j = Math.floor(y), fx = smooth(x - i), fy = smooth(y - j);
  const h = (a, b) => rnd(wrapI(a, px) * 7919 + b * 104729, seed);
  return lerp(lerp(h(i, j), h(i + 1, j), fx), lerp(h(i, j + 1), h(i + 1, j + 1), fx), fy);
}
export function fbm2(x, y, seed = 0, oct = 4, px = 0) {
  let s = 0, a = 0.5, f = 1, n = 0;
  for (let o = 0; o < oct; o++) { s += a * vn2(x * f, y * f, seed + o * 31, px * f); n += a; a *= 0.5; f *= 2; }
  return s / n;
}

// ================================================================ colour
export const rgba = (hex, a = 1) => { const [r, g, b] = hex2rgb(hex); return `rgba(${r},${g},${b},${a})`; };
export const mix = (a, b, t) => mixHex(a, b, clamp(t));
export function shade(hex, k) { return k >= 0 ? mixHex(hex, '#ffffff', k) : mixHex(hex, '#000000', -k); }
// colour stops [[0,'#..'],[0.6,'#..'],[1,'#..']] sampled at u
export function stopsAt(stops, u) {
  u = clamp(u);
  for (let i = 0; i < stops.length - 1; i++) {
    if (u <= stops[i + 1][0]) return mixHex(stops[i][1], stops[i + 1][1], (u - stops[i][0]) / Math.max(1e-6, stops[i + 1][0] - stops[i][0]));
  }
  return stops[stops.length - 1][1];
}
// keyframed palettes: kf = [[t, {name: '#hex' | number, ...}], ...] -> mixed object at t (smooth between keys)
export function palAt(t, kf) {
  if (t <= kf[0][0]) return kf[0][1];
  for (let i = 0; i < kf.length - 1; i++) {
    const [ta, A] = kf[i], [tb, B] = kf[i + 1];
    if (t <= tb) {
      const u = ease.inOutSine(prog(t, ta, tb)), o = {};
      for (const k in A) o[k] = typeof A[k] === 'number' ? lerp(A[k], B[k] ?? A[k], u) : Array.isArray(A[k]) ? A[k].map((s, j) => [s[0], mixHex(s[1], B[k][j][1], u)]) : mixHex(A[k], B[k] ?? A[k], u);
      return o;
    }
  }
  return kf[kf.length - 1][1];
}
// variant weights for pre-painted canvases: kf = [[t, variantIndex], ...] -> {a, b, u} (draw a, then b at alpha u)
export function variantAt(t, kf) {
  if (t <= kf[0][0]) return { a: kf[0][1], b: kf[0][1], u: 0 };
  for (let i = 0; i < kf.length - 1; i++) {
    if (t <= kf[i + 1][0]) return { a: kf[i][1], b: kf[i + 1][1], u: ease.inOutSine(prog(t, kf[i][0], kf[i + 1][0])) };
  }
  const v = kf[kf.length - 1][1];
  return { a: v, b: v, u: 0 };
}

// ================================================================ canvases & textures
export function mk(w, h) { const c = new OffscreenCanvas(Math.max(1, Math.ceil(w)), Math.max(1, Math.ceil(h))); return [c, c.getContext('2d')]; }
export const TEX = {};
function buildTextures() {
  // brush streaks (tileable 512): light and dark dabs on transparent, for painterly overlays on shapes
  {
    const [c, x] = mk(512, 512);
    for (let i = 0; i < 900; i++) {
      const cx = rnd(i, 1) * 512, cy = rnd(i, 2) * 512, len = 30 + rnd(i, 3) * 120, th = 2 + rnd(i, 4) * 7;
      x.fillStyle = rnd(i, 5) > 0.5 ? '#ffffff' : '#000000'; x.globalAlpha = 0.08 + rnd(i, 6) * 0.22;
      for (const ox of [-512, 0, 512]) for (const oy of [-512, 0, 512]) {
        x.beginPath(); x.ellipse(cx + ox, cy + oy, len / 2, th / 2, (rnd(i, 7) - 0.5) * 0.5, 0, TAU); x.fill();
      }
    }
    TEX.brush = c;
  }
  // film grain: 4 frames of signed noise (grey around mid), drawn with 'overlay'
  TEX.grain = [];
  for (let f = 0; f < 4; f++) {
    const [c, x] = mk(360, 640), img = x.createImageData(360, 640);
    for (let i = 0; i < 360 * 640; i++) { const v = 128 + (rnd(i, 50 + f) - 0.5) * 255; img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v; img.data[i * 4 + 3] = 255; }
    x.putImageData(img, 0, 0);
    TEX.grain.push(c);
  }
  // vignette
  {
    const [c, x] = mk(W, H), g = x.createRadialGradient(W / 2, H * 0.48, H * 0.28, W / 2, H * 0.48, H * 0.8);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.7, 'rgba(0,0,0,0.25)'); g.addColorStop(1, 'rgba(0,0,0,0.75)');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    TEX.vignette = c;
  }
}
// a tileable pattern-free texture overlay on a region already drawn (clip it yourself): painterly strokes
export function brushOver(x, w, h, a = 0.25, scale = 1, ox = 0) {
  x.save(); x.globalAlpha = a; x.globalCompositeOperation = 'source-atop';
  const s = 512 * scale;
  for (let yy = 0; yy < h; yy += s) for (let xx = -((ox % s) + s) % s; xx < w; xx += s) x.drawImage(TEX.brush, xx, yy, s, s);
  x.restore();
}

// ================================================================ painting (init time: offscreen canvases)
// one brush dab = a few thin parallel bristle ellipses (dry-brush look)
export function dab(x, cx, cy, len, th, rot, col, a, i, br = 4) {
  x.save(); x.translate(cx, cy); x.rotate(rot); x.fillStyle = col;
  for (let k = 0; k < br; k++) {
    const oy = (k - (br - 1) / 2) * (th / br) * 1.05, l = len * (0.62 + 0.38 * rnd(i, 90 + k)), ox = (rnd(i, 70 + k) - 0.5) * len * 0.25;
    x.globalAlpha = a * (0.45 + 0.55 * rnd(i, 80 + k));
    x.beginPath(); x.ellipse(ox, oy, l / 2, Math.max(0.6, (th / br) * 0.75), 0, 0, TAU); x.fill();
  }
  x.restore();
}
// painted sky: vertical gradient + horizontal brush dabs + streaky clouds; tiles horizontally (period = w)
// o: {w, h, stops, seed, paint (0 flat .. 1 painterly), dabs (density), jitter, vary,
//     clouds: {y0, y1 (0..1), cover (0..1), col, lit, litBottom (0..1), sx, sy, flat}}
export function paintSky(o) {
  const { w, h, stops, seed = 1, paint = 1 } = o;
  const [c, x] = mk(w, h);
  const g = x.createLinearGradient(0, 0, 0, h);
  for (const [u, col] of stops) g.addColorStop(u, col);
  x.fillStyle = g; x.fillRect(0, 0, w, h);
  const wrapDraw = (cx, len, f) => { f(cx); if (cx - len < 0) f(cx + w); if (cx + len > w) f(cx - w); };
  if (paint > 0) {
    const n = Math.round(((w * h) / 1500) * (o.dabs ?? 1));
    for (let i = 0; i < n; i++) {
      const cy = rnd(i, seed + 1) * h, cx = rnd(i, seed + 2) * w, len = 70 + Math.pow(rnd(i, seed + 3), 1.6) * 300, th = 8 + rnd(i, seed + 4) * 26;
      let col = stopsAt(stops, cy / h + (rnd(i, seed + 5) - 0.5) * (o.jitter ?? 0.07));
      col = shade(col, (rnd(i, seed + 6) - 0.5) * (o.vary ?? 0.1));
      wrapDraw(cx, len, (xx) => dab(x, xx, cy, len, th, (rnd(i, seed + 7) - 0.5) * 0.05, col, (0.22 + rnd(i, seed + 8) * 0.35) * paint, i + seed * 1000));
    }
  }
  const C = o.clouds;
  if (C) {
    const n = Math.round(((w * h * (C.y1 - C.y0)) / 260) * (C.dens ?? 1));
    const cellsX = Math.max(2, Math.round(w / (C.sx ?? 520)));
    for (let i = 0; i < n; i++) {
      const u = rnd(i, seed + 11), cx = rnd(i, seed + 12) * w, cy = (C.y0 + (C.y1 - C.y0) * u) * h;
      const d = fbm2((cx / w) * cellsX, cy / (C.sy ?? 110), seed + 13, 4, cellsX) - (1 - (C.cover ?? 0.5)) * 0.62 - 0.19;
      if (d <= 0) continue;
      const k = clamp(d * 4.5);
      // lit underside: lower part of each cloud band (and lower clouds) catch the light
      const lb = clamp((C.litBottom ?? 0.5) * (0.4 + u) + (rnd(i, seed + 14) - 0.5) * 0.3);
      const col = shade(mix(C.col, C.lit, lb), (rnd(i, seed + 15) - 0.5) * 0.08);
      const len = (C.flat ? 120 : 60) + rnd(i, seed + 16) * 260 * (0.5 + k), th = 5 + rnd(i, seed + 17) * 16 * (0.5 + k);
      if (C.flat) {
        x.globalAlpha = 0.5 * k; x.fillStyle = col;
        wrapDraw(cx, len, (xx) => { x.beginPath(); x.roundRect(xx - len / 2, cy - th, len, th * 2, th); x.fill(); });
      } else {
        wrapDraw(cx, len, (xx) => dab(x, xx, cy, len, th, (rnd(i, seed + 18) - 0.5) * 0.04, col, (0.25 + 0.5 * k) * (C.alpha ?? 1), i + seed * 3000, 5));
      }
    }
    x.globalAlpha = 1;
  }
  return c;
}
// painted ridge (hills, dunes, ground): silhouette from tileable fbm + vertical gradient + dabs + rim light.
// o: {w, h, seed, top, amp, cells, oct, ridge(x)->y (optional custom), stops (vertical, 0 = canvas top), paint,
//     rim: {col, a, w}, deco(x, ctx, ridgeY)}
// returns {c, ridgeY(x)}
export function paintRidge(o) {
  const { w, h, seed = 3, paint = 1 } = o;
  const cells = o.cells ?? 6;
  const ridgeY = o.ridge || ((xx) => o.top + o.amp * (fbm1((xx / w) * cells, seed, o.oct ?? 4, cells) - 0.5) * 2);
  const [c, x] = mk(w, h);
  const path = () => {
    x.beginPath(); x.moveTo(0, h);
    for (let xx = 0; xx <= w; xx += 4) x.lineTo(xx, ridgeY(xx));
    x.lineTo(w, h); x.closePath();
  };
  const g = x.createLinearGradient(0, 0, 0, h);
  for (const [u, col] of o.stops) g.addColorStop(u, col);
  path(); x.fillStyle = g; x.fill();
  x.save(); path(); x.clip();
  if (paint > 0) {
    const n = Math.round(((w * h) / 900) * (o.dabs ?? 1));
    for (let i = 0; i < n; i++) {
      const cx = rnd(i, seed + 21) * w, cy = rnd(i, seed + 22) * h, len = 30 + rnd(i, seed + 23) * 170, th = 4 + rnd(i, seed + 24) * 14;
      let col = stopsAt(o.stops, cy / h + (rnd(i, seed + 25) - 0.5) * 0.12);
      col = shade(col, (rnd(i, seed + 26) - 0.5) * (o.vary ?? 0.16));
      for (const ox of [0, w, -w]) dab(x, cx + ox, cy, len, th, (rnd(i, seed + 27) - 0.5) * 0.12, col, (0.25 + rnd(i, seed + 28) * 0.4) * paint, i + seed * 7000, 3);
    }
  }
  if (o.deco) o.deco(x, ridgeY);
  x.restore();
  if (o.rim) {
    x.save(); x.lineJoin = 'round';
    for (const [lw, a] of [[o.rim.w * 3, o.rim.a * 0.25], [o.rim.w, o.rim.a]]) {
      x.strokeStyle = rgba(o.rim.col, a); x.lineWidth = lw;
      x.beginPath();
      for (let xx = 0; xx <= w; xx += 4) x.lineTo(xx, ridgeY(xx) + lw * 0.4);
      x.stroke();
    }
    x.restore();
  }
  if (o.decoTop) o.decoTop(x, ridgeY);
  return { c, ridgeY };
}

// a time-of-day variant of a painted canvas: multiply by `col` at strength a (alpha kept), optional extra overlay
export function tint(src, col, a = 0.5, { lift = null, liftA = 0 } = {}) {
  const [c, x] = mk(src.width, src.height);
  x.drawImage(src, 0, 0);
  x.globalCompositeOperation = 'multiply'; x.globalAlpha = a; x.fillStyle = col; x.fillRect(0, 0, c.width, c.height);
  if (lift && liftA > 0) { x.globalCompositeOperation = 'screen'; x.globalAlpha = liftA; x.fillStyle = lift; x.fillRect(0, 0, c.width, c.height); }
  x.globalAlpha = 1; x.globalCompositeOperation = 'destination-in'; x.drawImage(src, 0, 0);
  return c;
}

// ================================================================ light
const GLOW = new Map();
export function glowSprite(col) {
  let s = GLOW.get(col);
  if (!s) {
    const [c, x] = mk(256, 256), g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
    for (let k = 0; k <= 12; k++) { const u = k / 12; g.addColorStop(u, rgba(col, Math.exp(-u * u * 5.2) * (1 - u))); }
    x.fillStyle = g; x.fillRect(0, 0, 256, 256);
    GLOW.set(col, (s = c));
  }
  return s;
}
// soft additive light; sy squashes it vertically
export function glow(ctx, x, y, r, col, a = 1, mode = 'lighter', sy = 1) {
  if (a <= 0.003 || r <= 0.5) return;
  ctx.save(); ctx.globalCompositeOperation = mode; ctx.globalAlpha = Math.min(1, a);
  ctx.drawImage(glowSprite(col), x - r, y - r * sy, 2 * r, 2 * r * sy);
  ctx.restore();
}
// god rays fanning from (x, y) towards angle `dir`
export function rays(ctx, x, y, len, col, a, t, { n = 9, spread = 1.1, dir = -Math.PI / 2, width = 0.07, seed = 5 } = {}) {
  if (a <= 0.005) return;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) {
    const ang = dir + (i / (n - 1) - 0.5) * spread + Math.sin(t * 0.15 + i) * 0.02, wd = width * (0.6 + rnd(i, seed) * 0.8);
    const fl = 0.55 + 0.45 * Math.sin(t * (0.3 + rnd(i, seed + 1) * 0.4) + i * 1.7);
    const ex = x + Math.cos(ang) * len, ey = y + Math.sin(ang) * len;
    const g = ctx.createLinearGradient(x, y, ex, ey);
    g.addColorStop(0, rgba(col, a * fl)); g.addColorStop(1, rgba(col, 0));
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(ang - wd) * len, y + Math.sin(ang - wd) * len); ctx.lineTo(x + Math.cos(ang + wd) * len, y + Math.sin(ang + wd) * len);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}
export function vignette(ctx, a = 0.6) { if (a > 0) { ctx.save(); ctx.globalAlpha = a; ctx.drawImage(TEX.vignette, 0, 0); ctx.restore(); } }
export function grain(ctx, t, a = 0.05) {
  if (a <= 0) return;
  ctx.save(); ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = a;
  ctx.drawImage(TEX.grain[Math.floor(t * 30 + 1e-6) % 4], 0, 0, W, H);
  ctx.restore();
}
// a horizontal haze/fog band (soft vertical falloff)
export function haze(ctx, y, h, col, a) {
  if (a <= 0.003) return;
  const g = ctx.createLinearGradient(0, y - h, 0, y + h);
  g.addColorStop(0, rgba(col, 0)); g.addColorStop(0.5, rgba(col, a)); g.addColorStop(1, rgba(col, 0));
  ctx.fillStyle = g; ctx.fillRect(0, y - h, W, 2 * h);
}

// ================================================================ sky objects
export function stars(ctx, t, { n = 170, y0 = 0, y1 = 1100, a = 1, seed = 1, ox = 0, col = '#fff6e2' } = {}) {
  if (a <= 0.01) return;
  ctx.save(); ctx.fillStyle = col;
  for (let i = 0; i < n; i++) {
    const x = ((rnd(i, seed) * (W + 200) + ox) % (W + 200) + W + 200) % (W + 200) - 100, y = y0 + Math.pow(rnd(i, seed + 1), 1.3) * (y1 - y0);
    const tw = 0.55 + 0.45 * Math.sin(t * (0.8 + rnd(i, seed + 2) * 2.2) + i * 2.3), s = 0.8 + Math.pow(rnd(i, seed + 3), 3) * 2.6;
    const al = a * tw * (0.35 + 0.65 * rnd(i, seed + 4)) * (1 - 0.6 * clamp((y - y0) / (y1 - y0) - 0.4));
    if (s > 2.6) glow(ctx, x, y, s * 5, col, al * 0.5);
    ctx.globalAlpha = al; ctx.beginPath(); ctx.arc(x, y, s, 0, TAU); ctx.fill();
  }
  ctx.restore();
}
const MOONS = new Map();
// moon: phase 1 = full, 0.5 = half, ~0.2 = thin crescent (lit side towards `side` = +1 right / -1 left)
export function moon(ctx, x, y, r, a, { phase = 0.5, side = 1, col = '#f6eed6', glowCol = '#b9c6ff', darkCol = '#2a3360' } = {}) {
  if (a <= 0.01) return;
  const key = `${Math.round(r)}|${phase}|${side}|${col}`;
  let s = MOONS.get(key);
  if (!s) {
    const R = Math.round(r), [c, x2] = mk(R * 2 + 4, R * 2 + 4);
    x2.fillStyle = col; x2.beginPath(); x2.arc(R + 2, R + 2, R, 0, TAU); x2.fill();
    // soft maria
    x2.globalCompositeOperation = 'source-atop';
    for (let i = 0; i < 7; i++) { x2.fillStyle = rgba('#b8ad92', 0.18); x2.beginPath(); x2.arc(R + 2 + (rnd(i, 3) - 0.5) * R, R + 2 + (rnd(i, 4) - 0.5) * R, R * (0.12 + rnd(i, 5) * 0.2), 0, TAU); x2.fill(); }
    x2.globalCompositeOperation = 'destination-out';
    if (phase < 0.999) { x2.beginPath(); x2.arc(R + 2 - side * R * 2 * phase, R + 2, R * 1.02, 0, TAU); x2.fill(); }
    MOONS.set(key, (s = c));
  }
  glow(ctx, x, y, r * 5, glowCol, a * 0.22);
  // the unlit part stays faintly visible (earthshine) and hides the glow behind it
  ctx.save(); ctx.globalAlpha = a * 0.92; ctx.fillStyle = darkCol; ctx.beginPath(); ctx.arc(x, y, r * 0.99, 0, TAU); ctx.fill();
  ctx.globalAlpha = a; ctx.drawImage(s, x - s.width / 2, y - s.height / 2); ctx.restore();
}
export function sun(ctx, x, y, r, a, { col = '#fff2cf', halo = '#ffc98a' } = {}) {
  if (a <= 0.01) return;
  glow(ctx, x, y, r * 14, halo, a * 0.55);
  glow(ctx, x, y, r * 4, '#fff0d0', a * 0.7);
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore();
}

// ================================================================ camera & layers
// world: X right, Y down, Y = 0 at the horizon line of the character plane (p = 1). Layers with depth p < 1 move
// less (parallax) and scale less with the zoom. cam = {x, y, z, hy (screen y of the horizon), cx (screen x of cam.x)}
export function makeCam() { return { x: 0, y: 0, z: 1, hy: 1150, cx: W / 2 }; }
export function proj(cam, X, Y, p = 1) {
  const zp = 1 + (cam.z - 1) * p;
  return [cam.cx + (X - cam.x * p) * zp, cam.hy + (Y - cam.y * p) * zp, zp];
}
// a pre-painted layer: L = {variants:[canvas...], p, x0 (world X of canvas left), y0 (world Y of canvas top), tile (bool)}
// v = variantAt(...) result (or a number)
export function drawLayer(ctx, cam, L, v = 0) {
  const vv = typeof v === 'number' ? { a: v, b: v, u: 0 } : v;
  const c0 = L.variants[vv.a], c1 = L.variants[vv.b];
  const [sx, sy, zp] = proj(cam, L.x0 || 0, L.y0 || 0, L.p);
  const w = c0.width * zp, h = c0.height * zp;
  if (sy > H || sy + h < 0) return;
  const draw = (c, a) => {
    if (a <= 0.003) return;
    ctx.globalAlpha = a;
    if (L.tile) {
      let x = sx - Math.ceil((sx + 2) / w) * w;
      for (; x < W; x += w) if (x + w > 0) ctx.drawImage(c, x, sy, w + 1, h);
    } else if (sx < W && sx + w > 0) ctx.drawImage(c, sx, sy, w, h);
  };
  ctx.save();
  draw(c0, 1);
  if (vv.u > 0 && c1 !== c0) draw(c1, vv.u);
  ctx.restore();
}
// a terrain profile drawn per frame (flat-vector look): yOf(X) = world Y of the surface at layer X, filled down to
// the bottom of the screen with `fill` (colour or [[u, colour]...] gradient between the surface top and the screen
// bottom). Returns the screen points of the surface (for rims, glowing lines, placing things).
export function profile(ctx, cam, p, yOf, fill, { step = 8, rim = null, rimW = 2.5, rimA = 0.8, x0 = -20, x1 = W + 20 } = {}) {
  const zp = 1 + (cam.z - 1) * p, pts = [];
  for (let sx = x0; sx <= x1 + step; sx += step) {
    const X = (sx - cam.cx) / zp + cam.x * p;
    pts.push([sx, cam.hy + (yOf(X) - cam.y * p) * zp]);
  }
  let top = H;
  for (const q of pts) top = Math.min(top, q[1]);
  ctx.beginPath(); ctx.moveTo(pts[0][0], H + 5);
  for (const q of pts) ctx.lineTo(q[0], q[1]);
  ctx.lineTo(pts[pts.length - 1][0], H + 5); ctx.closePath();
  if (Array.isArray(fill)) {
    const g = ctx.createLinearGradient(0, top, 0, H);
    for (const [u, c] of fill) g.addColorStop(u, c);
    ctx.fillStyle = g;
  } else ctx.fillStyle = fill;
  ctx.fill();
  if (rim) {
    ctx.save(); ctx.strokeStyle = rim; ctx.globalAlpha = rimA; ctx.lineWidth = rimW; ctx.lineJoin = 'round';
    ctx.beginPath(); pts.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1] + rimW * 0.5) : ctx.moveTo(q[0], q[1] + rimW * 0.5))); ctx.stroke(); ctx.restore();
  }
  return pts;
}
// the painted sky: drawn at screen size, drifting slowly (tiles in x)
export function drawSky(ctx, variants, v, { drift = 0, y = 0, h = H } = {}) {
  const vv = typeof v === 'number' ? { a: v, b: v, u: 0 } : v;
  const c0 = variants[vv.a], sc = h / c0.height, w = c0.width * sc;
  const ox = -(((drift % w) + w) % w);
  ctx.save();
  for (const [c, a] of [[c0, 1], [variants[vv.b], vv.b !== vv.a ? vv.u : 0]]) {
    if (a <= 0.003) continue;
    ctx.globalAlpha = a;
    for (let x = ox; x < W; x += w) ctx.drawImage(c, x, y, w + 1, h);
  }
  ctx.restore();
}

// ================================================================ particles
// deterministic emitter: particle k is born at t0 + (k + jitter)/rate and lives `life` s.
// fn(k, age, u = age/life, r(j) = stable random of this particle)
export function emit(t, { rate, life, t0 = 0, t1 = 1e9, seed = 0 }, fn) {
  if (t < t0) return;
  const kMin = Math.max(0, Math.floor((t - life - t0) * rate) - 1), kMax = Math.floor((Math.min(t, t1) - t0) * rate);
  for (let k = kMin; k <= kMax; k++) {
    const b = t0 + (k + rnd(k, seed) * 0.85) / rate, age = t - b;
    if (age < 0 || age > life || b > t1) continue;
    fn(k, age, age / life, (j) => rnd(k, seed + 1 + j));
  }
}
const PUFFS = [];
function puffSprite(i) {
  if (!PUFFS[i]) {
    const [c, x] = mk(256, 256);
    for (let k = 0; k < 9; k++) {
      const a = rnd(k, 200 + i) * TAU, d = rnd(k, 210 + i) * 52, r = 40 + rnd(k, 220 + i) * 50;
      const cx = 128 + Math.cos(a) * d, cy = 128 + Math.sin(a) * d;
      const g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
      g.addColorStop(0, 'rgba(255,255,255,0.5)'); g.addColorStop(0.6, 'rgba(255,255,255,0.22)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.fillRect(0, 0, 256, 256);
    }
    PUFFS[i] = c;
  }
  return PUFFS[i];
}
const TINTED = new Map();
export function puff(ctx, x, y, r, col, a, i = 0, rot = 0) {
  if (a <= 0.004) return;
  const key = `${i % 3}|${col}`;
  let s = TINTED.get(key);
  if (!s) {
    const [c, xx] = mk(256, 256);
    xx.drawImage(puffSprite(i % 3), 0, 0); xx.globalCompositeOperation = 'source-in'; xx.fillStyle = col; xx.fillRect(0, 0, 256, 256);
    TINTED.set(key, (s = c));
  }
  ctx.save(); ctx.globalAlpha = Math.min(1, a); ctx.translate(x, y); ctx.rotate(rot); ctx.drawImage(s, -r, -r, 2 * r, 2 * r); ctx.restore();
}
// floating motes (dust in light, embers...): region {x0,y0,x1,y1} in screen space
export function motes(ctx, t, { n = 40, x0 = 0, y0 = 0, x1 = W, y1 = H, col = '#ffe7b0', a = 0.6, r = [1.5, 4], rise = 14, seed = 9, sway = 24 } = {}) {
  if (a <= 0.01) return;
  ctx.save(); ctx.fillStyle = col;
  const hh = y1 - y0;
  for (let i = 0; i < n; i++) {
    const sp = rise * (0.5 + rnd(i, seed)), y = y1 - ((rnd(i, seed + 1) * hh + t * sp) % hh);
    const x = x0 + rnd(i, seed + 2) * (x1 - x0) + Math.sin(t * (0.3 + rnd(i, seed + 3) * 0.5) + i) * sway;
    const tw = 0.5 + 0.5 * Math.sin(t * (1 + rnd(i, seed + 4) * 1.7) + i * 1.3), rad = r[0] + rnd(i, seed + 5) * (r[1] - r[0]);
    const edge = Math.min(1, (y - y0) / (hh * 0.15), (y1 - y) / (hh * 0.15));
    const al = a * (0.25 + 0.75 * tw) * clamp(edge);
    if (rad > 2.8) glow(ctx, x, y, rad * 4, col, al * 0.6);
    ctx.globalAlpha = al; ctx.beginPath(); ctx.arc(x, y, rad, 0, TAU); ctx.fill();
  }
  ctx.restore();
}

// ================================================================ faceless figure rig
// Local units: height of a standing man = 1; origin on the ground under the hip; +x = facing; y up is negative.
// A pose is plain data built by walkPose / sitPose / kneelPose / standPose / prostratePose (+ hands by IK targets):
//   {mode, hip:[x,y], lean, feet:[[x,y,ang],[x,y,ang]] (far, near), hands:[[x,y],[x,y]] (far, near), headTilt, sway}
// The look: colours + kit: {skin, beard, robe, robe2 (cloak), wrap (head cloth), wrapStyle:'turban'|'ghutra'|'cap',
//   cloak:bool, apron:'#hex', rolled:bool (forearms bare), bundle:'#hex', staff:'#hex', vial:'#hex' (near hand)}
// Light: {dir (-1 light from screen-left .. +1 right), rim:'#hex', rimA, key:'#hex', keyA, amb:'#hex', ambA, flat:bool}
// Faceless by construction: the head is a skin oval with a head cloth and a beard; nothing else is ever drawn on it.
const SH = [-0.008, -0.8], HIP = [0, -0.5], HEAD = [0.016, -0.912];
const UA = 0.168, FA = 0.155, THIGH = 0.25, SHIN = 0.255;
const rot = (p, o, a) => { const c = Math.cos(a), s = Math.sin(a), dx = p[0] - o[0], dy = p[1] - o[1]; return [o[0] + dx * c - dy * s, o[1] + dx * s + dy * c]; };
// 2-bone IK: joint between a (root) and target b; bend = +1 / -1 side
export function ik(a, b, l1, l2, bend = 1) {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.min(Math.hypot(dx, dy), (l1 + l2) * 0.999), base = Math.atan2(dy, dx);
  const ang = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1));
  const j = [a[0] + Math.cos(base + bend * ang) * l1, a[1] + Math.sin(base + bend * ang) * l1];
  const e = [a[0] + Math.cos(base) * d, a[1] + Math.sin(base) * d];
  return [j, e];
}
// walking: dist = distance walked (local units = body heights); stride = 2 steps
export function walkPose(dist, { stride = 0.62, lift = 0.055, swing = 0.32, lean = 0.05, staff = false } = {}) {
  const ph = (dist / stride) % 1, beta = 0.6;
  const foot = (q) => {
    q = ((q % 1) + 1) % 1;
    if (q < beta) { const u = q / beta; return [lerp(beta * stride * 0.5, -beta * stride * 0.5, u), 0, u > 0.75 ? -(u - 0.75) * 1.2 : 0]; }
    const u = (q - beta) / (1 - beta);
    return [lerp(-beta * stride * 0.5, beta * stride * 0.5, ease.inOutSine(u)), -lift * Math.sin(Math.PI * u), u > 0.7 ? (u - 0.7) * 0.9 : -0.2 * Math.sin(Math.PI * u)];
  };
  const fA = foot(ph), fB = foot(ph + 0.5);
  const bob = 0.012 * Math.cos(ph * TAU * 2);
  const hip = [0.0, -0.5 + 0.006 + bob * 0.5];
  const sw = Math.sin(ph * TAU);
  // arms swing against the legs (near arm with far leg)
  const handAt = (s) => [SH[0] + Math.sin(s * swing) * (UA + FA) * 0.95, SH[1] + Math.cos(s * swing) * (UA + FA) * 0.95];
  const hands = [handAt(sw), staff ? [0.15, -0.53 + 0.015 * Math.sin(ph * TAU)] : handAt(-sw)];
  return { mode: 'stand', hip, lean, feet: [fA, fB], hands, headTilt: 0.02 * Math.sin(ph * TAU * 2), sway: sw, ph, bend: [1, 1] };
}
export function standPose({ lean = 0, hands = null, headTilt = 0, feet = null } = {}) {
  return { mode: 'stand', hip: [0, -0.5], lean, feet: feet || [[-0.035, 0, 0], [0.045, 0, 0]], hands: hands || [[-0.02, -0.5], [0.02, -0.49]], headTilt, sway: 0, bend: [1, 1] };
}
// sitting cross-legged on the ground (or a bench of height `seat`)
export function sitPose({ seat = 0, lean = 0, hands = null, headTilt = 0 } = {}) {
  return { mode: 'sit', seat, hip: [-0.02, -0.12 - seat], lean, feet: [], hands: hands || [[0.17, -0.17 - seat], [0.19, -0.16 - seat]], headTilt, sway: 0, bend: [1, 1] };
}
// kneeling, sitting back on the heels (du'a, tashahhud)
export function kneelPose({ lean = 0, hands = null, headTilt = 0 } = {}) {
  return { mode: 'kneel', hip: [-0.07, -0.25], lean, feet: [], hands: hands || [[0.11, -0.2], [0.13, -0.19]], headTilt, sway: 0, bend: [1, 1] };
}
// sujud: forehead, hands, knees and toes on the ground (u = 0 kneeling upright .. 1 full prostration)
export function prostratePose(u = 1) {
  return { mode: 'prostrate', u: clamp(u), hip: [-0.07, lerp(-0.25, -0.3, u)], lean: lerp(0, 1.35, ease.inOutSine(u)), feet: [], hands: [[lerp(0.11, 0.3, u), lerp(-0.2, -0.012, u)], [lerp(0.13, 0.32, u), lerp(-0.19, -0.012, u)]], headTilt: 0.25 * u, sway: 0, bend: [1, 1] };
}

const FIGC = {};
function figCanvases(wpx, hpx) {
  if (!FIGC.a || FIGC.a.width < wpx || FIGC.a.height < hpx) {
    const w = Math.max(wpx, FIGC.a?.width || 0), h = Math.max(hpx, FIGC.a?.height || 0);
    [FIGC.a, FIGC.ax] = mk(w, h); [FIGC.b, FIGC.bx] = mk(w, h);
  }
  return FIGC;
}
// draw a figure standing at screen (x, y) (ground point), s = height in px, facing = +1 right / -1 left
export function figure(ctx, x, y, s, facing, pose, look, light = {}, opts = {}) {
  const cw = Math.ceil(s * 1.25), ch = Math.ceil(s * 1.3), ox = cw / 2, oy = ch - s * 0.1;
  const F = figCanvases(cw, ch), fx = F.ax;
  fx.setTransform(1, 0, 0, 1, 0, 0); fx.globalCompositeOperation = 'source-over'; fx.globalAlpha = 1;
  fx.clearRect(0, 0, cw + 2, ch + 2);
  fx.setTransform(s, 0, 0, s, ox, oy);
  drawBody(fx, pose, look, light);
  fx.setTransform(1, 0, 0, 1, 0, 0);
  shadeFigure(F, cw, ch, ox, oy, s, facing, light, look);
  // ground contact shadow
  if (opts.shadow !== false) {
    const sw = pose.mode === 'stand' ? 0.2 : pose.mode === 'prostrate' ? 0.34 : 0.3;
    ctx.save(); ctx.globalAlpha = (opts.shadowA ?? 0.45); ctx.globalCompositeOperation = 'source-over';
    ctx.drawImage(glowSprite('#000000'), x - s * sw + facing * s * (pose.mode === 'stand' ? 0 : 0.06), y - s * 0.035, s * sw * 2, s * 0.07);
    ctx.restore();
  }
  ctx.save();
  ctx.globalAlpha = opts.alpha ?? 1;
  ctx.translate(x, y); ctx.scale(facing, 1);
  ctx.drawImage(F.a, 0, 0, cw, ch, -ox, -oy, cw, ch);
  ctx.restore();
}
function shadeFigure(F, cw, ch, ox, oy, s, facing, L, look) {
  const fx = F.ax, lx = (L.dir ?? -0.6) * facing, flat = !!L.flat;
  fx.save();
  fx.globalCompositeOperation = 'source-atop';
  // side light: lit edge towards the light, core shadow away from it
  const g = fx.createLinearGradient(ox - lx * s * 0.16, 0, ox + lx * s * 0.16, 0);
  const sh = L.shadow || '#120c1c', kc = L.key || '#fff1d6';
  if (flat) { g.addColorStop(0, rgba(sh, 0.3)); g.addColorStop(0.49, rgba(sh, 0.3)); g.addColorStop(0.51, rgba(kc, 0)); g.addColorStop(1, rgba(kc, (L.keyA ?? 0.12))); }
  else { g.addColorStop(0, rgba(sh, 0.4)); g.addColorStop(0.45, rgba(sh, 0.06)); g.addColorStop(0.75, rgba(kc, 0)); g.addColorStop(1, rgba(kc, (L.keyA ?? 0.2))); }
  fx.fillStyle = g; fx.fillRect(0, 0, cw, ch);
  // ground occlusion
  const v = fx.createLinearGradient(0, oy - s * 0.4, 0, oy);
  v.addColorStop(0, rgba(sh, 0)); v.addColorStop(1, rgba(sh, flat ? 0.12 : 0.28));
  fx.fillStyle = v; fx.fillRect(0, 0, cw, ch);
  if (!flat) { fx.globalAlpha = L.tex ?? 0.13; fx.drawImage(TEX.brush, 0, 0, 512, 512, 0, 0, s * 1.4, s * 1.4); fx.globalAlpha = 1; }
  if (L.amb && (L.ambA ?? 0) > 0) { fx.globalAlpha = L.ambA; fx.fillStyle = L.amb; fx.fillRect(0, 0, cw, ch); fx.globalAlpha = 1; }
  fx.restore();
  // rim light: silhouette minus itself shifted away from the light
  if (L.rim && (L.rimA ?? 0) > 0.01) {
    const bx = F.bx, rw = Math.max(1.5, s * (L.rimW ?? 0.012));
    bx.setTransform(1, 0, 0, 1, 0, 0); bx.globalAlpha = 1;
    bx.globalCompositeOperation = 'source-over'; bx.clearRect(0, 0, cw + 2, ch + 2);
    bx.drawImage(F.a, 0, 0);
    bx.globalCompositeOperation = 'destination-out';
    bx.drawImage(F.a, -Math.sign(lx || 1) * rw, rw * 0.45);
    bx.globalCompositeOperation = 'source-in'; bx.fillStyle = L.rim; bx.fillRect(0, 0, cw, ch);
    fx.save(); fx.globalCompositeOperation = 'source-atop'; fx.globalAlpha = Math.min(1, L.rimA); fx.drawImage(F.b, 0, 0); fx.restore();
  }
}
function capsule(x, a, b, w, col) {
  x.strokeStyle = col; x.lineWidth = w; x.lineCap = 'round';
  x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke();
}
function limbPath(x, pts, widths) {
  // a tapered limb through pts with half-widths: outline both sides
  const L = [], Rr = [];
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i], q = pts[Math.min(i + 1, pts.length - 1)], o = pts[Math.max(i - 1, 0)];
    const dx = q[0] - o[0], dy = q[1] - o[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d, w = widths[i];
    L.push([p[0] + nx * w, p[1] + ny * w]); Rr.push([p[0] - nx * w, p[1] - ny * w]);
  }
  x.beginPath(); x.moveTo(L[0][0], L[0][1]);
  for (let i = 1; i < L.length; i++) x.lineTo(L[i][0], L[i][1]);
  const e = pts[pts.length - 1], we = widths[widths.length - 1];
  x.arc(e[0], e[1], we, Math.atan2(L[L.length - 1][1] - e[1], L[L.length - 1][0] - e[0]), Math.atan2(Rr[Rr.length - 1][1] - e[1], Rr[Rr.length - 1][0] - e[0]));
  for (let i = Rr.length - 1; i >= 0; i--) x.lineTo(Rr[i][0], Rr[i][1]);
  const b = pts[0], wb = widths[0];
  x.arc(b[0], b[1], wb, Math.atan2(Rr[0][1] - b[1], Rr[0][0] - b[0]), Math.atan2(L[0][1] - b[1], L[0][0] - b[0]));
  x.closePath();
}
// optional k = [upper, fore] arm length factors (P.armK: an arm seen foreshortened, e.g. elbows out in sujud)
function drawArm(x, sh, hand, look, far, bend = 1, k = null) {
  const [el, wr] = ik(sh, hand, k ? UA * k[0] : UA, k ? FA * k[1] : FA, bend);
  const sleeve = far ? shade(look.robeArm || look.robe, -0.2) : (look.robeArm || look.robe);
  if (look.rolled) {
    x.fillStyle = sleeve; limbPath(x, [sh, el], [0.04, 0.034]); x.fill();
    x.fillStyle = far ? shade(look.skin, -0.18) : look.skin; limbPath(x, [el, wr], [0.026, 0.021]); x.fill();
  } else {
    x.fillStyle = sleeve; limbPath(x, [sh, el, wr], [0.042, 0.038, 0.034]); x.fill();
    // cuff shadow
    x.strokeStyle = rgba('#000000', 0.18); x.lineWidth = 0.008;
    const d = Math.hypot(wr[0] - el[0], wr[1] - el[1]) || 1, ux = (wr[0] - el[0]) / d, uy = (wr[1] - el[1]) / d;
    x.beginPath(); x.moveTo(wr[0] - ux * 0.01 - uy * 0.033, wr[1] - uy * 0.01 + ux * 0.033); x.lineTo(wr[0] - ux * 0.01 + uy * 0.033, wr[1] - uy * 0.01 - ux * 0.033); x.stroke();
  }
  const d = Math.hypot(wr[0] - el[0], wr[1] - el[1]) || 1, hx = wr[0] + ((wr[0] - el[0]) / d) * 0.022, hy = wr[1] + ((wr[1] - el[1]) / d) * 0.022;
  x.fillStyle = far ? shade(look.skin, -0.15) : look.skin;
  x.beginPath(); x.ellipse(hx, hy, 0.026, 0.021, Math.atan2(wr[1] - el[1], wr[0] - el[0]), 0, TAU); x.fill();
  return [hx, hy];
}
function drawFoot(x, f, col, sole) {
  x.save(); x.translate(f[0], f[1]); x.rotate(f[2] || 0);
  x.fillStyle = col; x.beginPath(); x.ellipse(0.018, -0.016, 0.045, 0.018, 0, 0, TAU); x.fill();
  x.fillStyle = sole; x.fillRect(-0.03, -0.006, 0.096, 0.008);
  x.restore();
}
function drawHead(x, hc, tilt, look) {
  x.save(); x.translate(hc[0], hc[1]); x.rotate(tilt);
  // neck
  x.fillStyle = shade(look.skin, -0.12); x.fillRect(-0.025, 0.03, 0.045, 0.06);
  // head (faceless skin oval)
  x.fillStyle = look.skin; x.beginPath(); x.ellipse(0, 0, 0.05, 0.064, 0, 0, TAU); x.fill();
  // beard along the jaw (adult man); nothing is ever drawn on the face
  if (look.beard) {
    x.fillStyle = look.beard; x.beginPath();
    x.moveTo(-0.022, 0.006); x.quadraticCurveTo(-0.01, 0.07, 0.03, 0.068); x.quadraticCurveTo(0.055, 0.06, 0.052, 0.028);
    x.quadraticCurveTo(0.045, 0.034, 0.03, 0.03); x.quadraticCurveTo(0.0, 0.03, -0.006, 0.0); x.closePath(); x.fill();
  }
  const wc = look.wrap || '#e9e2d0', ws = look.wrapStyle || 'turban';
  x.fillStyle = wc;
  if (ws === 'cap') {
    x.beginPath(); x.ellipse(-0.004, -0.03, 0.052, 0.04, 0, Math.PI, TAU); x.fill();
  } else {
    // wrap over the crown and the back of the head
    x.beginPath(); x.moveTo(0.054, -0.012);
    x.bezierCurveTo(0.06, -0.075, -0.02, -0.098, -0.052, -0.05);
    x.bezierCurveTo(-0.068, -0.02, -0.062, 0.02, -0.046, 0.035);
    x.lineTo(-0.02, 0.0); x.quadraticCurveTo(0.02, -0.012, 0.054, -0.012); x.closePath(); x.fill();
    if (ws === 'ghutra') {
      // cloth falling behind the neck onto the shoulders
      x.beginPath(); x.moveTo(-0.05, -0.02); x.quadraticCurveTo(-0.085, 0.06, -0.07, 0.14); x.lineTo(-0.02, 0.12); x.quadraticCurveTo(-0.03, 0.06, -0.02, 0.02); x.closePath(); x.fill();
    }
    x.strokeStyle = rgba('#000000', 0.16); x.lineWidth = 0.006;
    x.beginPath(); x.moveTo(0.05, -0.03); x.quadraticCurveTo(0.0, -0.05, -0.05, -0.02); x.stroke();
    x.beginPath(); x.moveTo(0.045, -0.05); x.quadraticCurveTo(0.0, -0.075, -0.045, -0.045); x.stroke();
  }
  x.restore();
}
function drawBody(x, P, look) {
  const lean = P.lean || 0, hip = P.hip, mode = P.mode;
  const R = (p) => rot([p[0] + hip[0] - HIP[0], p[1] + hip[1] - HIP[1]], hip, lean);
  const sh = R(SH), shFar = R([SH[0] - 0.012, SH[1] + 0.006]);
  const robe = look.robe, robeD = shade(robe, -0.22);
  const neckBase = R([0.004, -0.832]);
  // optional P.neck (radians): the head bends further than the torso (sujud: forehead down to the ground)
  const nk = lean + (P.neck || 0);
  const hc = [neckBase[0] + Math.sin(nk) * 0.075 + 0.012, neckBase[1] - Math.cos(nk) * 0.078];
  const hands = P.hands;
  // far arm (behind the body)
  const handFar = drawArm(x, shFar, hands[0], look, true, P.bend?.[0] ?? 1, P.armK);
  // bundle on the back
  if (look.bundle) {
    const b = R([-0.1, -0.64]);
    x.fillStyle = look.bundle; x.beginPath(); x.ellipse(b[0], b[1], 0.058, 0.074, lean + 0.25, 0, TAU); x.fill();
    x.fillStyle = shade(look.bundle, -0.25); x.beginPath(); x.ellipse(b[0] + 0.012, b[1] - 0.07, 0.02, 0.016, 0, 0, TAU); x.fill();
  }
  if (mode === 'stand') {
    const [fA, fB] = P.feet;
    const fFar = fA, fNear = fB;
    const kneeOf = (f) => ik([hip[0], hip[1]], [f[0] - 0.02, f[1] - 0.035], THIGH, SHIN, -1)[0];
    const kFar = kneeOf(fFar), kNear = kneeOf(fNear);
    // far leg + foot
    capsule(x, kFar, [fFar[0] - 0.02, fFar[1] - 0.035], 0.05, shade(look.trousers || robe, -0.3));
    drawFoot(x, fFar, shade(look.skin, -0.2), '#2a1d16');
    // robe: torso + skirt following the legs
    const front = Math.max(fFar[0], fNear[0]), back = Math.min(fFar[0], fNear[0]);
    const kF = fFar[0] > fNear[0] ? kFar : kNear, kB = fFar[0] > fNear[0] ? kNear : kFar;
    const hemY = -0.045, swayB = (P.sway || 0) * 0.012;
    x.fillStyle = robe;
    x.beginPath();
    const n0 = R([0.03, -0.835]), c1 = R([0.078, -0.74]), w1 = R([0.066, -0.56]), b1 = R([-0.07, -0.53]), b2 = R([-0.082, -0.7]), n1 = R([-0.035, -0.835]);
    x.moveTo(n0[0], n0[1]);
    x.quadraticCurveTo(c1[0], c1[1], w1[0], w1[1]);
    x.quadraticCurveTo(kF[0] + 0.055, kF[1], Math.max(front + 0.055, kF[0] + 0.03), hemY);
    x.quadraticCurveTo((front + back) / 2, hemY + 0.018, Math.min(back - 0.045, kB[0] - 0.04) - swayB, hemY - 0.004);
    x.quadraticCurveTo(kB[0] - 0.06, kB[1], b1[0], b1[1]);
    x.quadraticCurveTo(b2[0], b2[1], n1[0], n1[1]);
    x.closePath(); x.fill();
    // fold from hip to the front knee
    x.strokeStyle = rgba(robeD, 0.55); x.lineWidth = 0.007;
    x.beginPath(); x.moveTo(R([0.02, -0.5])[0], R([0.02, -0.5])[1]); x.quadraticCurveTo(kF[0], kF[1] - 0.06, kF[0] + 0.01, hemY - 0.02); x.stroke();
    x.beginPath(); x.moveTo(R([-0.02, -0.48])[0], R([-0.02, -0.48])[1]); x.quadraticCurveTo(kB[0] - 0.01, kB[1] - 0.04, kB[0] - 0.02, hemY - 0.02); x.stroke();
    drawFoot(x, fNear, look.skin, '#2a1d16');
    if (look.apron) {
      x.fillStyle = look.apron; x.beginPath();
      const a0 = R([0.02, -0.74]), a1 = R([0.075, -0.6]), a2 = R([0.07, -0.25]);
      x.moveTo(a0[0], a0[1]); x.quadraticCurveTo(a1[0], a1[1], a1[0] + 0.004, a1[1] + 0.08); x.lineTo(a2[0] + 0.02, a2[1]);
      x.lineTo(R([-0.03, -0.25])[0], R([-0.03, -0.25])[1]); x.lineTo(R([-0.02, -0.72])[0], R([-0.02, -0.72])[1]); x.closePath(); x.fill();
    }
  } else if (mode === 'sit') {
    // cross-legged: thighs forward to the knee, shins crossed under; the robe drapes over them to the ground
    const g0 = -P.seat;
    x.fillStyle = robeD;   // the far knee, a little behind and higher
    x.beginPath(); x.ellipse(0.17, g0 - 0.075, 0.1, 0.045, -0.1, 0, TAU); x.fill();
    x.fillStyle = robe;
    x.beginPath();
    const n0 = R([0.03, -0.835]), c1 = R([0.078, -0.74]), w1 = R([0.064, -0.585]), b1 = R([-0.07, -0.53]), b2 = R([-0.082, -0.7]), n1 = R([-0.035, -0.835]);
    x.moveTo(n0[0], n0[1]); x.quadraticCurveTo(c1[0], c1[1], w1[0], w1[1]);
    x.bezierCurveTo(w1[0] + 0.02, hip[1] + 0.03, 0.12, g0 - 0.11, 0.22, g0 - 0.105);
    x.bezierCurveTo(0.3, g0 - 0.1, 0.31, g0 - 0.01, 0.27, g0);
    x.lineTo(-0.075, g0); x.bezierCurveTo(-0.11, g0 - 0.01, -0.1, hip[1] + 0.02, -0.08, hip[1] - 0.03);
    x.quadraticCurveTo(b1[0] - 0.005, b1[1] + 0.01, b1[0], b1[1]); x.quadraticCurveTo(b2[0], b2[1], n1[0], n1[1]);
    x.closePath(); x.fill();
    // folds over the lap and the crossed shins
    x.strokeStyle = rgba(robeD, 0.55); x.lineWidth = 0.007; x.lineCap = 'round';
    x.beginPath(); x.moveTo(0.02, g0 - 0.085); x.quadraticCurveTo(0.14, g0 - 0.06, 0.25, g0 - 0.035); x.stroke();
    x.beginPath(); x.moveTo(0.06, g0 - 0.02); x.quadraticCurveTo(0.15, g0 - 0.035, 0.24, g0 - 0.012); x.stroke();
    drawFoot(x, [0.21, g0 - 0.004, 0.15], shade(look.skin, -0.05), '#2a1d16');
  } else if (mode === 'kneel' || mode === 'prostrate') {
    const u = mode === 'prostrate' ? P.u : 0;
    // shins on the ground, toes behind
    x.fillStyle = robeD;
    x.beginPath(); x.moveTo(-0.17, 0); x.lineTo(0.2, 0); x.quadraticCurveTo(0.23, -0.05, 0.17, -0.07); x.lineTo(-0.15, -0.06); x.closePath(); x.fill();
    drawFoot(x, [-0.2, -0.004, -1.2], shade(look.skin, -0.15), '#2a1d16');
    x.fillStyle = robe; x.beginPath();
    const n0 = R([0.03, -0.835]), c1 = R([0.078, -0.74]), w1 = R([0.066, -0.6]), b1 = R([-0.072, -0.55]), b2 = R([-0.082, -0.7]), n1 = R([-0.035, -0.835]);
    x.moveTo(n0[0], n0[1]); x.quadraticCurveTo(c1[0], c1[1], w1[0], w1[1]);
    x.quadraticCurveTo(lerp(0.12, 0.2, u), lerp(-0.2, -0.16, u), 0.21, -0.065); x.quadraticCurveTo(0.23, 0, 0.18, 0);
    x.lineTo(-0.12, 0); x.quadraticCurveTo(-0.17, -0.06, -0.15, -0.16 - u * 0.06);
    x.quadraticCurveTo(-0.12, hip[1] - 0.04, b1[0], b1[1]); x.quadraticCurveTo(b2[0], b2[1], n1[0], n1[1]);
    x.closePath(); x.fill();
    x.strokeStyle = rgba(robeD, 0.6); x.lineWidth = 0.007;
    x.beginPath(); x.moveTo(-0.08, -0.2); x.quadraticCurveTo(0.05, -0.12, 0.19, -0.07); x.stroke();
  }
  // cloak over the back (open at the front)
  if (look.cloak && mode === 'stand') {
    const s0 = R([-0.04, -0.828]), s1 = R([-0.095, -0.68]), s2 = R([0.045, -0.79]), s3 = R([0.02, -0.4]);
    const back = Math.min(P.feet[0][0], P.feet[1][0]), sw = (P.sway || 0) * 0.02;
    x.fillStyle = look.robe2;
    x.beginPath(); x.moveTo(s0[0], s0[1]);
    x.quadraticCurveTo(s1[0] - 0.01, s1[1], Math.min(back - 0.07, -0.11) - sw, -0.12);
    x.quadraticCurveTo(-0.02, -0.1, s3[0] + 0.03 * Math.sin(lean), -0.13);
    x.quadraticCurveTo(s3[0] + 0.035, -0.5, s2[0], s2[1]); x.closePath(); x.fill();
    x.strokeStyle = shade(look.robe2, 0.25); x.lineWidth = 0.008;
    x.beginPath(); x.moveTo(s2[0], s2[1]); x.quadraticCurveTo(s3[0] + 0.035, -0.5, s3[0] + 0.03 * Math.sin(lean), -0.13); x.stroke();
  } else if (look.cloak) {
    x.fillStyle = look.robe2;
    const s0 = R([-0.04, -0.828]), s1 = R([-0.1, -0.6]), s2 = R([0.04, -0.79]);
    const g0 = mode === 'sit' ? -P.seat : 0, f1 = R([0.025, -0.6]);
    x.beginPath(); x.moveTo(s0[0], s0[1]); x.quadraticCurveTo(s1[0] - 0.03, s1[1], -0.125, g0 - 0.005);
    x.lineTo(-0.02, g0 - 0.005); x.quadraticCurveTo(f1[0] - 0.02, hip[1] - 0.02, f1[0], f1[1]); x.quadraticCurveTo(R([0.04, -0.7])[0], R([0.04, -0.7])[1], s2[0], s2[1]); x.closePath(); x.fill();
    x.strokeStyle = shade(look.robe2, 0.22); x.lineWidth = 0.008;
    x.beginPath(); x.moveTo(s2[0], s2[1]); x.quadraticCurveTo(R([0.04, -0.7])[0], R([0.04, -0.7])[1], f1[0], f1[1]); x.quadraticCurveTo(f1[0] - 0.02, hip[1] - 0.02, -0.02, g0 - 0.005); x.stroke();
  }
  if (look.bundle) {
    // strap across the chest
    const a = R([-0.03, -0.82]), b = R([0.06, -0.6]);
    x.strokeStyle = shade(look.bundle, -0.35); x.lineWidth = 0.011; x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke();
  }
  drawHead(x, hc, (P.headTilt || 0) + lean * 0.4, look);
  // staff in the near hand (planted on the ground ahead)
  let handNear;
  if (look.staff) {
    const hnd = hands[1];
    const ang = 0.16 + 0.05 * Math.sin((P.ph || 0) * TAU), dx = Math.sin(ang), dy = Math.cos(ang);
    const k = (0 - hnd[1]) / dy, bot = [hnd[0] + dx * k, 0], top = [hnd[0] - dx * 0.22, hnd[1] - dy * 0.22];
    capsule(x, top, bot, 0.016, look.staff);
    handNear = drawArm(x, sh, hnd, look, false, P.bend?.[1] ?? 1, P.armK);
  } else handNear = drawArm(x, sh, hands[1], look, false, P.bend?.[1] ?? 1, P.armK);
  if (look.vial) {
    x.fillStyle = look.vial; x.beginPath(); x.roundRect(handNear[0] - 0.012, handNear[1] - 0.05, 0.024, 0.04, 0.008); x.fill();
    x.fillStyle = '#3b2a1c'; x.fillRect(handNear[0] - 0.006, handNear[1] - 0.062, 0.012, 0.014);
  }
  P._hc = hc; P._hands = [handFar, handNear];
}

// ================================================================ style building blocks
// --- journey (r05): a glowing line along a path (road, rope), with a light pulse running ahead
// pts: screen points; o: {col, core, width, glowA, t, pulse: {speed, len, a}, from (0..1) visible start, to}
export function glowLine(ctx, pts, o = {}) {
  if (pts.length < 2) return;
  const col = o.col || '#ffc65c', w = o.width || 4;
  const path = () => { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); };
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.globalCompositeOperation = 'lighter';
  for (const [lw, a] of [[w * 9, 0.07], [w * 4.5, 0.14], [w * 2, 0.3]]) { ctx.strokeStyle = rgba(col, a * (o.glowA ?? 1)); ctx.lineWidth = lw; path(); ctx.stroke(); }
  ctx.globalCompositeOperation = 'source-over';
  ctx.strokeStyle = o.core || '#fff3cf'; ctx.lineWidth = w; ctx.globalAlpha = o.coreA ?? 1; path(); ctx.stroke();
  ctx.restore();
  // travelling pulses (light running along the line)
  if (o.pulse) {
    const lens = [0]; for (let i = 1; i < pts.length; i++) lens.push(lens[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const total = lens[lens.length - 1], at = (d) => { let i = 1; while (i < lens.length - 1 && lens[i] < d) i++; const u = (d - lens[i - 1]) / Math.max(1e-6, lens[i] - lens[i - 1]); return [lerp(pts[i - 1][0], pts[i][0], u), lerp(pts[i - 1][1], pts[i][1], u)]; };
    const n = o.pulse.n || 3;
    for (let k = 0; k < n; k++) {
      const d = ((o.t * o.pulse.speed + (k / n) * total) % total + total) % total;
      const [px, py] = at(o.pulse.reverse ? total - d : d);
      glow(ctx, px, py, o.pulse.r || 40, col, o.pulse.a ?? 0.6);
    }
  }
}
// a chip label (journey look): dark pill, light Arabic, tiny English (sprites built by the text system)
// --- night_house (r06): a cut-away house at night (walls, roof, window with stars, rug, lamp) painted once
// o: {w, h, wall, wallD, wood, roof, floor, rug, win (night colour), seed}
// returns {c, anchors: {floorY, rug:[x0,x1], lamp:[x,y], win:[x,y,w,h], inner:[x0,y0,x1,y1]}} in canvas px
export function paintHouse(o) {
  const w = o.w || 900, h = o.h || 640, seed = o.seed || 41;
  const [c, x] = mk(w, h);
  const beam = Math.round(w * 0.035), roofH = h * 0.27, floorY = h - beam * 0.6, wallTop = roofH;
  const inner = [beam * 1.6, wallTop + beam * 0.6, w - beam * 1.6, floorY];
  // back wall with warm plaster dabs
  const g = x.createLinearGradient(0, wallTop, 0, floorY);
  g.addColorStop(0, o.wallD || '#3a2533'); g.addColorStop(1, o.wall || '#5b3a3f');
  x.fillStyle = g; x.fillRect(inner[0], inner[1] - 2, inner[2] - inner[0], floorY - inner[1] + 2);
  x.save(); x.beginPath(); x.rect(inner[0], inner[1] - 2, inner[2] - inner[0], floorY - inner[1] + 2); x.clip();
  for (let i = 0; i < 520; i++) {
    const cx = inner[0] + rnd(i, seed) * (inner[2] - inner[0]), cy = inner[1] + rnd(i, seed + 1) * (floorY - inner[1]);
    dab(x, cx, cy, 30 + rnd(i, seed + 2) * 110, 4 + rnd(i, seed + 3) * 10, (rnd(i, seed + 4) - 0.5) * 0.3, shade(o.wall || '#5b3a3f', (rnd(i, seed + 5) - 0.5) * 0.25), 0.3, i);
  }
  x.restore();
  // window (night sky inside, a few stars)
  const ww = w * 0.085, wh = h * 0.2, wx = w * 0.5 - ww / 2, wy = wallTop + (floorY - wallTop) * 0.18;
  x.fillStyle = shade(o.wood || '#9b5a36', -0.35); x.beginPath(); x.roundRect(wx - 7, wy - 7, ww + 14, wh + 14, ww / 2 + 7); x.fill();
  const wg = x.createLinearGradient(0, wy, 0, wy + wh); wg.addColorStop(0, '#0d1236'); wg.addColorStop(1, o.win || '#2a2f6e');
  x.fillStyle = wg; x.beginPath(); x.roundRect(wx, wy, ww, wh, ww / 2); x.fill();
  x.fillStyle = '#fff6dd';
  for (let i = 0; i < 6; i++) { x.globalAlpha = 0.5 + rnd(i, seed + 9) * 0.5; x.beginPath(); x.arc(wx + ww * (0.2 + rnd(i, seed + 7) * 0.6), wy + wh * (0.15 + rnd(i, seed + 8) * 0.6), 1 + rnd(i, seed + 10) * 1.6, 0, TAU); x.fill(); }
  x.globalAlpha = 1;
  // floor + rug
  x.fillStyle = shade(o.wood || '#9b5a36', -0.45); x.fillRect(inner[0], floorY - 4, inner[2] - inner[0], 6);
  const rug = [w * 0.16, w * 0.5];
  x.fillStyle = o.rug || '#7b2f2c'; x.fillRect(rug[0], floorY - 9, rug[1] - rug[0], 9);
  x.fillStyle = shade(o.rug || '#7b2f2c', 0.35); for (let k = 0; k < 9; k++) x.fillRect(rug[0] + 8 + k * ((rug[1] - rug[0] - 16) / 9), floorY - 7, 8, 3);
  // frame: posts, beam, roof (painted wood)
  const wood = o.wood || '#9b5a36';
  const woodFill = (pts) => { x.fillStyle = wood; x.beginPath(); pts.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); x.closePath(); x.fill(); };
  woodFill([[beam * 0.6, wallTop], [beam * 1.6, wallTop], [beam * 1.6, h], [beam * 0.6, h]]);
  woodFill([[w - beam * 1.6, wallTop], [w - beam * 0.6, wallTop], [w - beam * 0.6, h], [w - beam * 1.6, h]]);
  woodFill([[beam * 0.2, wallTop - beam * 0.2], [w - beam * 0.2, wallTop - beam * 0.2], [w - beam * 0.2, wallTop + beam * 0.6], [beam * 0.2, wallTop + beam * 0.6]]);
  // gable roof
  x.fillStyle = o.roof || '#4a2a2a';
  x.beginPath(); x.moveTo(w * 0.04, wallTop); x.lineTo(w / 2, 0 + beam); x.lineTo(w * 0.96, wallTop); x.closePath(); x.fill();
  x.save(); x.clip(); for (let i = 0; i < 160; i++) dab(x, rnd(i, seed + 20) * w, rnd(i, seed + 21) * wallTop, 30 + rnd(i, seed + 22) * 90, 4 + rnd(i, seed + 23) * 8, -0.05, shade(o.roof || '#4a2a2a', (rnd(i, seed + 24) - 0.5) * 0.3), 0.35, i); x.restore();
  x.strokeStyle = wood; x.lineWidth = beam * 0.9; x.lineCap = 'round';
  x.beginPath(); x.moveTo(-beam * 0.2, wallTop + beam * 0.5); x.lineTo(w / 2, beam * 0.5); x.lineTo(w + beam * 0.2, wallTop + beam * 0.5); x.stroke();
  // wood grain on the beams
  x.save(); x.globalCompositeOperation = 'source-atop'; x.globalAlpha = o.tex ?? 0.1; x.drawImage(TEX.brush, 0, 0, w, h); x.restore();
  return { c, anchors: { floorY, rug, win: [wx, wy, ww, wh], inner, lamp: [w * 0.32, wallTop + (floorY - wallTop) * 0.42] } };
}
// --- night_house: the counter «١ … ١٠٠»: rolling Arabic-Indic digits (number only; any label comes from the data)
const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
export const arNum = (n) => String(n).replace(/\d/g, (d) => AR_DIGITS[d]);
export function counter(ctx, cx, cy, value, { size = 84, col = '#f6d48c', a = 1, roll = 0 } = {}) {
  if (a <= 0.01) return;
  const n = Math.floor(value), f = roll ? value - n : 0;
  ctx.save(); ctx.globalAlpha = a; ctx.font = `${size}px ${AR}`; ctx.textAlign = 'center'; ctx.direction = 'rtl'; ctx.textBaseline = 'alphabetic';
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = size * 0.3;
  const k = ease.inOutCubic(clamp((f - 0.6) / 0.4));
  ctx.fillStyle = col;
  if (k > 0) {
    ctx.save(); ctx.globalAlpha = a * (1 - k); ctx.fillText(arNum(n), cx, cy - size * 0.35 * k); ctx.restore();
    ctx.globalAlpha = a * k; ctx.fillText(arNum(n + 1), cx, cy + size * 0.35 * (1 - k));
  } else ctx.fillText(arNum(n), cx, cy);
  ctx.restore();
}

// ================================================================ text (all strings from render_data)
let D, V, cv, ctx, SCENE, K;   // D: the data the scene is drawn from; V: the video's own data (the same unless time-warped)
let LOGO = null;   // the owner's brand badge (render_data brand.logo), drawn on the cover, the corner mark and the end card
const MC = new Map();
const fnt = (size, fam, wt) => `${wt ? wt + ' ' : ''}${+size.toFixed(1)}px ${fam}`;
function measure(font, s, dir = 'rtl', ls = 0) {
  const k = `${font}|${dir}|${ls}|${s}`;
  let v = MC.get(k);
  if (!v) {
    ctx.font = font; ctx.direction = dir; ctx.letterSpacing = `${ls}px`;
    const m = ctx.measureText(s);
    v = { w: m.width, asc: m.actualBoundingBoxAscent, desc: m.actualBoundingBoxDescent };
    ctx.letterSpacing = '0px'; MC.set(k, v);
  }
  return v;
}
const paras = (text) => String(text ?? '').split(/[\r\n]+/).map((p) => p.split(/[ \t\f\v]+/).filter(Boolean)).filter((p) => p.length);
const norm = (s) => String(s ?? '').split(/[ \t\r\n\f\v]+/).filter(Boolean).join(' ');
function greedy(ws, sp, maxW) {
  const out = []; let a = 0, cw = 0;
  for (let i = 0; i < ws.length; i++) { if (i > a && cw + sp + ws[i] > maxW) { out.push([a, i]); a = i; cw = ws[i]; } else cw += (i > a ? sp : 0) + ws[i]; }
  out.push([a, ws.length]); return out;
}
function balanced(ws, sp, maxW, L) {
  const n = ws.length, P = [0]; for (const w of ws) P.push(P[P.length - 1] + w);
  const lw = (a, b) => P[b] - P[a] + sp * (b - a - 1), INF = 1e30;
  const cost = [...Array(L + 1)].map(() => new Float64Array(n + 1).fill(INF)), nxt = [...Array(L + 1)].map(() => new Int32Array(n + 1));
  for (let i = 0; i < n; i++) { const w = lw(i, n); if (w <= maxW) cost[1][i] = (maxW - w) ** 2; }
  for (let l = 2; l <= L; l++) for (let i = 0; i <= n - l; i++) for (let j = i + 1; j <= n - l + 1; j++) {
    const w = lw(i, j); if (w > maxW) break; const c = (maxW - w) ** 2 + cost[l - 1][j]; if (c < cost[l][i]) { cost[l][i] = c; nxt[l][i] = j; }
  }
  if (cost[L][0] >= INF) return null;
  const out = []; let i = 0; for (let l = L; l > 1; l--) { const j = nxt[l][i]; out.push([i, j]); i = j; } out.push([i, n]); return out;
}
function wrap(text, fam, wt, size, dir, maxW, ls = 0) {
  const f = fnt(size, fam, wt), sp = measure(f, ' ', dir, ls).w, lines = []; let ok = true;
  paras(text).forEach((words, pi) => {
    const ws = words.map((w) => measure(f, w, dir, ls).w);
    if (Math.max(...ws) > maxW) ok = false;
    let br = greedy(ws, sp, maxW * 0.985);
    if (br.length > 1) br = balanced(ws, sp, maxW * 0.985, br.length) || br;
    br.forEach(([a, b], li) => { const s = words.slice(a, b).join(' '), m = measure(f, s, dir, ls); if (m.w > maxW) ok = false; lines.push({ s, w: m.w, asc: m.asc, desc: m.desc, para: li === 0 && pi > 0 }); });
  });
  return { lines, ok, font: f };
}
// a text item: {text, fam, wt, size, dir, lh, col, maxW, anim ('wipe'|'rise'|'fade'), shadow, ls}
function textItem(text, o) {
  if (!text || !String(text).trim()) return null;
  const dir = o.dir || 'rtl', ls = o.ls || 0, { lines, ok, font } = wrap(text, o.fam, o.wt, o.size, dir, o.maxW || 900, ls);
  if (lines.map((l) => l.s).join(' ') !== norm(text)) R.warnings.push(`text changed by wrapping: ${String(text).slice(0, 30)}`);
  let y = 0;
  lines.forEach((ln, i) => {
    if (i === 0) y = Math.max(ln.asc, o.size * (dir === 'rtl' ? 0.92 : 0.76));
    else { const p = lines[i - 1]; y += Math.max(o.size * o.lh, p.desc + ln.asc + o.size * 0.12) + (ln.para ? o.size * 0.4 : 0); }
    ln.y = y;
  });
  const last = lines[lines.length - 1];
  return { k: 'text', ...o, dir, ls, font, lines, ok, h: y + Math.max(last.desc, o.size * (dir === 'rtl' ? 0.34 : 0.24)) };
}
const gap = (h) => ({ k: 'gap', h });
const orn = (w = 140, col) => ({ k: 'orn', w, h: 16, col });
function stack(list) {
  const items = []; let y = 0, ok = true;
  for (const it of list) { if (!it) continue; if (it.ok === false) ok = false; if (it.k !== 'gap') items.push({ ...it, y }); y += it.h; }
  for (let i = list.length - 1; i >= 0 && (!list[i] || list[i].k === 'gap'); i--) if (list[i]) y -= list[i].h;
  return { items, h: y, ok };
}
const SCALES = [1, 0.96, 0.92, 0.88, 0.84, 0.8, 0.76, 0.72, 0.68, 0.64, 0.6, 0.56];
function fit(build, maxH, what) {
  for (const s of SCALES) { const st = stack(build(s)); if (st.ok && st.h <= maxH) return { ...st, s }; }
  const st = stack(build(SCALES[SCALES.length - 1]));
  R.warnings.push(`${what} does not fit (${Math.round(st.h)} px > ${Math.round(maxH)} px)`);
  return { ...st, s: SCALES[SCALES.length - 1] };
}
// pre-rendered line sprites (text + soft shadow)
function sprite(it, ln) {
  const pad = Math.ceil(it.size * 0.55 + 12), wpx = Math.ceil(ln.w + pad * 2), hpx = Math.ceil(ln.asc + ln.desc + pad * 2);
  const [c, x] = mk(wpx, hpx);
  x.font = it.font; x.direction = it.dir; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.letterSpacing = `${it.ls}px`;
  const sh = it.shadow ?? 0.6;
  if (sh > 0) { x.shadowColor = `rgba(4,6,14,${sh})`; x.shadowBlur = Math.max(6, it.size * 0.32); x.shadowOffsetY = it.size * 0.04; }
  x.fillStyle = it.col; x.fillText(ln.s, wpx / 2 + it.ls / 2, pad + ln.asc);
  if (sh > 0) { x.shadowColor = 'transparent'; x.fillText(ln.s, wpx / 2 + it.ls / 2, pad + ln.asc); }
  return { c, pad };
}
function prerender(block) { for (const it of block.items) if (it.k === 'text') for (const ln of it.lines) ln.spr = sprite(it, ln); return block; }

let SCR, SCRX;
// draw a laid-out block at top y, centre cx; reveal: function(item, line) -> {p (0..1 progress), a}
function drawBlock(block, cx, top, alpha, reveal) {
  if (alpha <= 0.004) return;
  for (const it of block.items) {
    if (it.k === 'orn') {
      const r = reveal(it, null);
      drawOrn(cx, top + it.y + it.h / 2, it.w, r.p, alpha * r.a, it.col || '#e3c27e');
      continue;
    }
    if (it.k !== 'text') continue;
    for (const ln of it.lines) {
      const r = reveal(it, ln), a = alpha * r.a;
      if (a <= 0.004 || r.p <= 0) continue;
      const by = top + it.y + ln.y, s = ln.spr, x0 = cx - s.c.width / 2, y0 = by - ln.asc - s.pad;
      if (it.anim === 'wipe' && r.p < 1) {
        // right-to-left ink wipe through a soft edge
        SCRX.setTransform(1, 0, 0, 1, 0, 0); SCRX.globalCompositeOperation = 'source-over'; SCRX.globalAlpha = 1;
        SCRX.clearRect(0, 0, s.c.width + 2, s.c.height + 2); SCRX.drawImage(s.c, 0, 0);
        const F = 160, xr = s.c.width, xl = -F, e = lerp(xr, xl, ease.outCubic(r.p));
        const g = SCRX.createLinearGradient(e, 0, e + F, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)');
        SCRX.globalCompositeOperation = 'destination-in'; SCRX.fillStyle = g; SCRX.fillRect(0, 0, s.c.width, s.c.height);
        ctx.globalAlpha = a; ctx.drawImage(SCR, 0, 0, s.c.width, s.c.height, x0, y0, s.c.width, s.c.height);
      } else {
        const dy = it.anim === 'rise' ? (1 - ease.outCubic(r.p)) * 18 : 0;
        ctx.globalAlpha = a * (it.anim === 'wipe' ? 1 : ease.outCubic(r.p)); ctx.drawImage(s.c, x0, y0 + dy);
      }
    }
  }
  ctx.globalAlpha = 1;
}
function diamond(x, y, r, col, a = 1) { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, y - r); ctx.lineTo(x + r, y); ctx.lineTo(x, y + r); ctx.lineTo(x - r, y); ctx.closePath(); ctx.fill(); ctx.restore(); }
function drawOrn(cx, y, w, p, a, col) {
  if (a <= 0.01 || p <= 0.001) return;
  ctx.save(); ctx.globalAlpha = a; const half = (w / 2) * ease.outCubic(p);
  ctx.strokeStyle = rgba(col, 0.85); ctx.lineWidth = 1.8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cx - 16, y); ctx.lineTo(cx - 16 - half, y); ctx.moveTo(cx + 16, y); ctx.lineTo(cx + 16 + half, y); ctx.stroke();
  diamond(cx, y, 7 * ease.outBack(clamp(p)), col);
  ctx.restore();
}

// text layout for the whole reel (from D: cover, cards, labels, pages, source, brand)
const TX = {};
const PAL = { cream: '#fbf3e2', en: '#ece4d2', muted: '#d6cdb9', gold: '#e9c886', goldD: '#d8b46e' };
function layoutText() {
  const hookC = D.cards.find((c) => c.type === 'hook'), outro = D.cards.find((c) => c.type === 'outro');
  const reg = SCENE.hookRegion || { top: 250, bottom: 880 };
  TX.hook = prerender(fit((s) => [
    textItem(D.cover?.label_ar, { fam: AR, size: Math.round(38 * s), lh: 1.3, col: SCENE.hookLabel || PAL.gold, anim: 'fade', shadow: 0.7 }),
    gap(10 * s),
    textItem(hookC.ar, { fam: RUQ, wt: 700, size: Math.round(100 * s), lh: 1.3, col: PAL.cream, anim: 'fade', shadow: 0.75, maxW: 920 }),
    gap(20 * s), orn(150), gap(22 * s),
    textItem(hookC.en, { fam: EN, wt: 500, size: Math.round(31 * s), lh: 1.42, dir: 'ltr', col: PAL.en, anim: 'fade', shadow: 0.75, maxW: 860 }),
  ], reg.bottom - reg.top, 'hook'));
  TX.hookT = hookC; TX.hookTop = reg.top + Math.max(0, (reg.bottom - reg.top - TX.hook.h) * (SCENE.hookBias ?? 0.15));
  // brand (cover mark + outro)
  TX.brandSmall = prerender(stack([
    textItem(D.brand.ar, { fam: RUQ, wt: 700, size: 46, lh: 1.2, col: PAL.gold, anim: 'fade', shadow: 0.7 }),
    gap(2), textItem(D.brand.en, { fam: EN, wt: 600, size: 17, lh: 1.2, dir: 'ltr', ls: 5, col: PAL.goldD, anim: 'fade', shadow: 0.7 }),
  ]));
  TX.brandBig = prerender(stack([
    textItem(D.brand.ar, { fam: RUQ, wt: 700, size: 96, lh: 1.2, col: PAL.gold, anim: 'fade', shadow: 0.7 }),
    gap(18), orn(170), gap(18),
    textItem(D.brand.en, { fam: EN, wt: 600, size: 24, lh: 1.2, dir: 'ltr', ls: 7, col: PAL.goldD, anim: 'fade', shadow: 0.7 }),
  ]));
  TX.outro = outro;
  // brand mark + end card (owner 2026-12-20): logo, the hadith's title, the Instagram account
  const handle = D.brand.handle || '';
  TX.handleSmall = handle ? prerender(stack([textItem(handle, { fam: EN, wt: 600, size: 30, lh: 1.1, dir: 'ltr', col: PAL.cream, anim: 'fade', shadow: 0.85 })])) : null;
  TX.outTitle = prerender(fit((s) => [
    textItem(hookC.ar, { fam: RUQ, wt: 700, size: Math.round(66 * s), lh: 1.3, col: PAL.cream, anim: 'fade', shadow: 0.8, maxW: 900 }),
    gap(18 * s), orn(150),
  ], 420, 'end card title'));
  TX.outHandle = handle ? prerender(stack([
    textItem(handle, { fam: EN, wt: 600, size: 56, lh: 1.15, dir: 'ltr', col: PAL.cream, anim: 'fade', shadow: 0.8 }),
    gap(10),
    textItem(`${D.brand.platform || 'Instagram'}`, { fam: EN, wt: 500, size: 26, lh: 1.2, dir: 'ltr', ls: 6, col: PAL.goldD, anim: 'fade', shadow: 0.8 }),
  ])) : null;
  // hadith pages (+ the source block under the last page)
  const er = SCENE.endRegion || { top: 250, bottom: 1180 };
  const S = D.source || {}, gradeLine = [S.attribution_ar, S.grade_label_ar && S.grade_ar ? `${S.grade_label_ar}: ${S.grade_ar}` : S.grade_ar].filter(Boolean).join('  ·  ');
  const gradeEn = [S.attribution_en, S.grade_label_en && S.grade_en ? `${S.grade_label_en}: ${S.grade_en}` : S.grade_en, S.credit_en].filter(Boolean).join('  ·  ');
  const srcItems = (s) => [
    gap(30 * s), orn(110, PAL.goldD), gap(22 * s),
    { ...textItem(gradeLine, { fam: AR, size: Math.round(38 * s), lh: 1.4, col: PAL.gold, anim: 'rise', shadow: 0.7 }), src: true },
    ...(S.refs_ar || []).map((r) => ({ ...textItem(r, { fam: AR, size: Math.round(32 * s), lh: 1.35, col: PAL.muted, anim: 'rise', shadow: 0.7 }), src: true })),
    { ...textItem(S.credit_ar, { fam: AR, size: Math.round(30 * s), lh: 1.35, col: PAL.muted, anim: 'rise', shadow: 0.7 }), src: true },
    gap(6 * s),
    { ...textItem(gradeEn, { fam: EN, wt: 500, size: Math.round(19 * s), lh: 1.4, dir: 'ltr', col: PAL.muted, anim: 'rise', shadow: 0.7, maxW: 880 }), src: true },
  ];
  TX.pages = D.pages.map((pg, i) => {
    const last = i === D.pages.length - 1;
    const b = prerender(fit((s) => [
      textItem(pg.intro_ar, { fam: AR, size: Math.round(40 * s), lh: 1.45, col: PAL.muted, anim: 'rise', shadow: 0.7 }),
      pg.intro_ar ? gap(10 * s) : null,
      textItem(pg.ar, { fam: AR, size: Math.round(58 * s), lh: 1.66, col: PAL.cream, anim: 'wipe', shadow: 0.75 }),
      gap(24 * s), orn(120), gap(22 * s),
      textItem(pg.en, { fam: EN, wt: 500, size: Math.round(28 * s), lh: 1.45, dir: 'ltr', col: PAL.en, anim: 'rise', shadow: 0.75, maxW: 880 }),
      ...(last ? srcItems(s) : []),
    ], er.bottom - er.top, `hadith page ${i + 1}`));
    b.t0 = pg.start; b.t1 = pg.end; b.last = last;
    b.top = er.top + Math.max(0, (er.bottom - er.top - b.h) * (SCENE.endBias ?? 0.3));
    schedule(b, last ? S.start : null);
    return b;
  });
  // story labels (tiny verbatim words of the hadith)
  TX.labels = (D.labels || []).map((L) => {
    const style = SCENE.labelStyle || 'plain';
    const b = prerender(stack([
      textItem(L.ar, { fam: AR, size: style === 'chip' ? 44 : 50, lh: 1.2, col: style === 'chip' ? PAL.gold : PAL.cream, anim: 'fade', shadow: style === 'chip' ? 0 : 0.85 }),
      gap(2),
      textItem(L.en, { fam: EN, wt: 600, size: 19, lh: 1.2, dir: 'ltr', ls: 1, col: PAL.en, anim: 'fade', shadow: style === 'chip' ? 0 : 0.85 }),
    ]));
    b.L = L; b.style = style;
    b.wMax = Math.max(...b.items.filter((x) => x.k === 'text').flatMap((x) => x.lines.map((l) => l.w)));
    return b;
  });
  for (const b of [TX.hook, ...TX.pages]) for (const it of b.items) for (const ln of it.lines || []) if (ln.w > SAFE.x1 - SAFE.x0) R.warnings.push('a line is wider than the safe area');
}
// reveal times for a page: Arabic lines wipe one after another, then the English rises, then the source block
function schedule(b, srcAt) {
  let cur = b.t0 + 0.25;
  for (const it of b.items) {
    if (it.src) { it.at = srcAt; continue; }
    if (it.k === 'orn') { it.at = cur; cur += 0.15; continue; }
    if (it.k !== 'text') continue;
    if (it.anim === 'wipe') { it.lines.forEach((ln, i) => (ln.at = cur + i * 0.42)); cur += it.lines.length * 0.42 + 0.1; }
    else { it.lines.forEach((ln, i) => (ln.at = cur + i * 0.07)); cur += it.lines.length * 0.07 + 0.2; }
  }
  // source items after an orn that follows the English: show the orn with the source
  const k = b.items.findIndex((x) => x.src);
  if (k > 0 && b.items[k - 1].k === 'orn') b.items[k - 1].at = srcAt;
}

function drawScrim(top, bottom, a, c = SCENE.scrimCol || '6,8,20', up = false) {
  if (a <= 0.01) return;
  const g = ctx.createLinearGradient(0, top - 160, 0, bottom + 200);
  if (up) { ctx.fillStyle = `rgba(${c},${a})`; ctx.fillRect(0, 0, W, Math.max(0, Math.round(top - 160))); }
  g.addColorStop(0, `rgba(${c},${up ? a : 0})`); g.addColorStop(0.18, `rgba(${c},${a})`); g.addColorStop(0.8, `rgba(${c},${a})`); g.addColorStop(1, `rgba(${c},0)`);
  ctx.fillStyle = g; const y0 = up ? Math.max(0, Math.round(top - 160)) : top - 160; ctx.fillRect(0, y0, W, bottom + 200 - y0);
}
function drawText(t, tv = t) {
  // cover + hook: fully visible from t = 0 (the cover frame), out at the hook's end
  const hk = TX.hookT, outA = 1 - ease.inCubic(prog(t, hk.end - 0.6, hk.end));
  if (outA > 0.004) {
    drawScrim(TX.hookTop, TX.hookTop + TX.hook.h, (SCENE.hookScrim ?? SCENE.scrim ?? 0.3) * outA, SCENE.hookScrimCol || SCENE.scrimCol, SCENE.hookScrimUp);
    const shimmer = prog(t, 1.0, 2.6);
    drawBlock(TX.hook, W / 2, TX.hookTop - (1 - outA) * 30, outA, (it) => ({ p: 1, a: 1 }));
    if (shimmer > 0 && shimmer < 1 && SCENE.hookShimmer !== 0) glow(ctx, lerp(W + 100, -100, ease.inOutSine(shimmer)), TX.hookTop + TX.hook.h * 0.45, 160, '#ffe2a8', 0.25 * Math.sin(Math.PI * shimmer), 'lighter', 0.6);
    if (SCENE.coverBrand !== false) {
      if (LOGO) drawLogo(W / 2, 128, 150, outA, t);
      else drawBlock(TX.brandSmall, W / 2, 118, outA, () => ({ p: 1, a: 1 }));
    }
  }
  // labels
  for (const b of TX.labels) {
    const L = b.L, a = env(t, L.start, L.end, 0.45, 0.45);
    if (a <= 0.004) continue;
    const pos = SCENE.labelAt ? SCENE.labelAt(L.key, t) : null;
    if (!pos) continue;
    const cx = clamp(pos[0], SAFE.x0 + b.wMax / 2 + 30, SAFE.x1 - b.wMax / 2 - 30), top = pos[1] - b.h - (1 - ease.outCubic(prog(t, L.start, L.start + 0.6))) * 16;
    if (b.style === 'plain') {
      // a soft dark halo keeps the tiny words readable on a bright sky (no box)
      ctx.save(); ctx.globalAlpha = a * (SCENE.labelHalo ?? 0.5);
      ctx.drawImage(glowSprite('#0a0c18'), cx - b.wMax * 0.9 - 40, top - 30, b.wMax * 1.8 + 80, b.h + 60);
      ctx.restore();
    }
    if (b.style === 'chip') {
      const pw = b.wMax + 64, ph = b.h + 26;
      ctx.save(); ctx.globalAlpha = a;
      ctx.fillStyle = 'rgba(14,18,36,0.72)'; ctx.beginPath(); ctx.roundRect(cx - pw / 2, top - 13, pw, ph, 16); ctx.fill();
      ctx.strokeStyle = rgba(PAL.gold, 0.75); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.roundRect(cx - pw / 2, top - 13, pw, ph, 16); ctx.stroke();
      ctx.restore();
    }
    drawBlock(b, cx, top, a, () => ({ p: 1, a: 1 }));
  }
  // prophet stories: the narrator's subtitle and the recited verse (never both at once)
  if (V.timewarp) { if (V.narration) drawNarration(tv, V.narration); }      // narration-only version: no verse box
  else {
    if (D.narration) drawNarration(t);
    if (D.quran) drawQuran(t);
  }
  // end: hadith pages, source, brand
  const outro = TX.outro, endA = outro ? 1 - ease.inOutSine(prog(t, outro.start - 0.2, outro.start + 0.5)) : 1;
  for (const b of TX.pages) {
    const pa = Math.min(ease.outCubic(prog(t, b.t0, b.t0 + 0.5)), b.last ? endA : 1 - ease.inCubic(prog(t, b.t1 - 0.45, b.t1)));
    if (pa <= 0.004) continue;
    drawScrim(b.top, b.top + b.h, (SCENE.scrim ?? 0.3) * pa);
    drawBlock(b, W / 2, b.top, pa, (it, ln) => {
      const at = ln ? ln.at ?? it.at : it.at;
      if (at == null) return { p: 0, a: 0 };
      const d = it.anim === 'wipe' ? 0.9 : 0.55;
      return { p: prog(t, at, at + d), a: 1 };
    });
  }
  // the brand mark (logo + account) over the whole story, from the hook's end to the end card
  if (LOGO && TX.handleSmall) {
    const ma = Math.min(ease.outCubic(prog(t, hk.end - 0.2, hk.end + 0.6)), outro ? 1 - ease.inCubic(prog(t, outro.start - 0.4, outro.start + 0.2)) : 1);
    if (ma > 0.004) drawMark(ma, t);
  }
  if (outro && t > outro.start - 0.4) drawEndCard(t, outro);
}

// ---------------------------------------------------------------- prophet stories (owner 2026-12-22)
// The narrator's line is a verbatim slice of a tafsir (render_data narration[].text, cut from the API by
// pipeline/story_movie.py); the recited verse is the API's word text with the recitation's word times. Nothing typed.
const STORY_BOX = { bottom: 1556, x0: 74, x1: 1006 };
const NLAY = new Map();
function storyLines(text, font, maxW) {
  ctx.font = font; ctx.direction = 'rtl';
  const out = [''];
  for (const w of String(text).split(/\s+/).filter(Boolean)) {
    const c = out[out.length - 1] ? out[out.length - 1] + ' ' + w : w;
    if (ctx.measureText(c).width > maxW && out[out.length - 1]) out.push(w); else out[out.length - 1] = c;
  }
  return out;
}
// Pages of up to 3 lines that end at a pause of the sentence: the last ، ؛ . ؟ or : of the page, when that leaves at least two
// lines (never a page that stops at «إلا» and drops the rest of its sentence).
function sensePages(text, font, maxW) {
  let ws = String(text).split(/\s+/).filter(Boolean); const pages = [];
  while (ws.length) {
    const all = storyLines(ws.join(' '), font, maxW);
    if (all.length <= 3) { pages.push(all); break; }
    const fit = all.slice(0, 3).join(' ').split(' ').length; let cut = fit;
    for (let i = fit; i > 0; i--) if (/[،؛.؟:!]$/.test(ws[i - 1])) { if (storyLines(ws.slice(0, i).join(' '), font, maxW).length >= 2) cut = i; break; }
    pages.push(storyLines(ws.slice(0, cut).join(' '), font, maxW)); ws = ws.slice(cut);
  }
  return pages;
}
// How far the voice has come in the text (share of its letters): from the times of the heard words (n.marks), else evenly.
function spoken(n, t) {
  const m = n.marks; if (!m) return clamp((t - n.start) / Math.max(0.1, n.end - n.start), 0, 1);
  if (t <= m[0][1]) return 0; for (let i = 1; i < m.length; i++) if (t < m[i][1]) return m[i - 1][0] + (m[i][0] - m[i - 1][0]) * (t - m[i - 1][1]) / Math.max(0.01, m[i][1] - m[i - 1][1]);
  return 1;
}
function storyBox(top, h, a, gold) {
  ctx.save(); ctx.globalAlpha = a;
  ctx.fillStyle = 'rgba(8,10,22,0.66)'; ctx.beginPath(); ctx.roundRect(STORY_BOX.x0, top, STORY_BOX.x1 - STORY_BOX.x0, h, 28); ctx.fill();
  ctx.strokeStyle = rgba(PAL.gold, gold ? 0.8 : 0.4); ctx.lineWidth = gold ? 2.2 : 1.4;
  ctx.beginPath(); ctx.roundRect(STORY_BOX.x0 + 8, top + 8, STORY_BOX.x1 - STORY_BOX.x0 - 16, h - 16, 22); ctx.stroke();
  ctx.restore();
}
// When a text is on screen: it fades in just before its first word and out after its last one, but the next text never
// waits for it: a verse must be on screen when the reciter begins it, and two boxes never lie on each other.
let TWIN = null;
function textWindow(item) {
  if (!TWIN) {
    TWIN = new Map(); const all = (V.timewarp ? [...(V.narration || [])] : [...(D.narration || []), ...(D.quran || [])]).sort((a, b) => a.start - b.start);
    all.forEach((x, i) => {
      const nx = all[i + 1], pv = i ? TWIN.get(all[i - 1])[1] : -1e9, q = !!x.words;
      TWIN.set(x, [Math.max(x.start - (q ? 0.4 : 0.35), pv), Math.max(x.end, Math.min(x.end + (q ? 0.5 : 0.45), nx ? nx.start - 0.12 : 1e9))]);
    });
  }
  return TWIN.get(item) || [item.start - 0.35, item.end + 0.45];
}
const textAlpha = (t, [a, b], up, down) => { const l = b - a; return env(t, a, b, Math.min(up, l / 3), Math.min(down, l / 3)); };
function drawNarration(t, list = D.narration) {
  const n = list.find((x) => { const w = textWindow(x); return t >= w[0] && t < w[1]; });
  if (!n) return;
  const w = textWindow(n), a = textAlpha(t, w, Math.min(0.35, Math.max(0.08, n.start - w[0])), Math.min(0.4, Math.max(0.08, w[1] - n.end)));
  if (a <= 0.004) return;
  let L = NLAY.get(n);
  if (!L) {
    const fs = 50, font = `${fs}px ${AR}`, pages = [];   // large and paged (3 lines a page), never shrunk
    if (n.marks) pages.push(...sensePages(n.text, font, 860)); else { const l = storyLines(n.text, font, 860); for (let i = 0; i < l.length; i += 3) pages.push(l.slice(i, i + 3)); }
    const lines = pages.flat();
    const tot = lines.reduce((x, l) => x + l.length + 1, 0); let acc = 0;
    const spans = pages.map((pg) => { const s0 = acc / tot; acc += pg.reduce((x, l) => x + l.length + 1, 0); return [s0, acc / tot]; });
    L = { fs, pages, spans }; NLAY.set(n, L);
  }
  const f = spoken(n, t);
  let pi = L.spans.findIndex(([, e]) => f < e); if (pi < 0) pi = L.pages.length - 1;
  const lines = L.pages[pi], [ps, pe] = L.spans[pi], pf = clamp((f - ps) / Math.max(0.01, pe - ps), 0, 1);
  const lh = L.fs * 1.62, h = lines.length * lh + 96, top = STORY_BOX.bottom - h;
  storyBox(top, h, a, false);
  ctx.save(); ctx.globalAlpha = a;
  ctx.direction = 'rtl'; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.font = `${L.fs}px ${AR}`;
  const tot = lines.reduce((x, l) => x + l.length + 1, 0); let acc = 0;
  lines.forEach((ln, k) => {
    const y = top + 34 + (k + 0.78) * lh, lw = ctx.measureText(ln).width, right = W / 2 + lw / 2;
    const lp = clamp((pf * tot - acc) / (ln.length + 1), 0, 1); acc += ln.length + 1;
    ctx.fillStyle = rgba(PAL.cream, 0.5); ctx.fillText(ln, W / 2, y);
    if (lp > 0) { ctx.save(); ctx.beginPath(); ctx.rect(right - lw * lp - 4, y - L.fs * 1.3, lw * lp + 8, L.fs * 2); ctx.clip(); ctx.fillStyle = PAL.cream; ctx.fillText(ln, W / 2, y); ctx.restore(); }
  });
  ctx.font = `600 22px ${EN}`; ctx.direction = 'rtl'; ctx.fillStyle = rgba(PAL.gold, 0.9);
  ctx.font = `28px ${AR}`; ctx.fillText(n.source || '', W / 2, top + h - 22);
  ctx.restore();
}
function drawQuran(t) {
  const q = D.quran.find((x) => { const w = textWindow(x); return t >= w[0] && t < w[1]; });
  if (!q) return;
  const w = textWindow(q), a = textAlpha(t, w, Math.min(0.4, Math.max(0.08, q.start - w[0])), Math.min(0.45, Math.max(0.08, w[1] - q.end)));   // fully there at its first word
  if (a <= 0.004) return;
  // the verse in lines of the API words; the page holding the word being recited is shown, that word lit
  if (!q._lay) {
    const fs = 54, font = `${fs}px ${AR}`, maxW = 860;
    ctx.font = font; ctx.direction = 'rtl';
    const lines = [[]]; let cw = 0; const sp = ctx.measureText(' ').width;
    q.words.forEach((w, i) => {
      const ww = ctx.measureText(w.text).width;
      if (lines[lines.length - 1].length && cw + sp + ww > maxW) { lines.push([]); cw = 0; }
      lines[lines.length - 1].push({ ...w, i, w: ww }); cw += (cw ? sp : 0) + ww;
    });
    const pages = []; for (let i = 0; i < lines.length; i += 2) pages.push(lines.slice(i, i + 2));
    q._lay = { fs, font, sp, pages };
  }
  const { fs, font, sp, pages } = q._lay;
  // a word the reciter repeats keeps one place; its later readings (w.reps) bring the highlight back to it
  const inRep = (w) => (w.reps || []).some(([s, e]) => t >= s && t < e);
  let cur = q.words.findIndex(inRep);
  if (cur < 0) { cur = q.words.findIndex((w) => t < w.e); if (cur < 0) cur = q.words.length - 1; }
  const pi = Math.max(0, pages.findIndex((pg) => pg.some((ln) => ln.some((w) => w.i === cur))));
  const page = pages[pi], lh = fs * 1.75, h = page.length * lh + 120, top = STORY_BOX.bottom - h;
  storyBox(top, h, a, true);
  ctx.save(); ctx.globalAlpha = a;
  ctx.direction = 'rtl'; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.font = `30px ${AR}`; ctx.fillStyle = rgba(PAL.gold, 0.95);
  ctx.fillText(q.ref_ar || '', W / 2, top + 50);
  ctx.font = font;
  page.forEach((ln, k) => {
    const lw = ln.reduce((x, w) => x + w.w, 0) + sp * (ln.length - 1);
    let x = W / 2 + lw / 2;
    const y = top + 74 + (k + 0.78) * lh;
    ctx.textAlign = 'right';
    for (const w of ln) {
      const said = t >= w.s, now = (t >= w.s && t < w.e) || inRep(w);
      if (now) { ctx.save(); ctx.globalAlpha = a * 0.55; ctx.drawImage(glowSprite('#ffd98a'), x - w.w - 18, y - fs * 1.25, w.w + 36, fs * 1.7); ctx.restore(); }
      ctx.fillStyle = now ? PAL.gold : said ? PAL.cream : rgba(PAL.cream, 0.55);
      ctx.fillText(w.text, x, y);
      x -= w.w + sp;
    }
  });
  ctx.restore();
}
// a labelled light figure standing in for a prophet (blue) or an honoured person (green): never a human figure
const LIGHT = { prophet: ['#f0f9ff', '#8fd0f5', '#3a8fd8', '#1d4f86'], honored: ['#f1fff2', '#9ae6aa', '#3fae66', '#1f6b3c'] };
export function lightFigure(c, x, y, s, kind, label, t, o = {}) {
  const [c0, c1, c2, c3] = LIGHT[kind] || LIGHT.prophet, a = o.alpha ?? 1, seed = o.seed ?? 0;
  if (a <= 0.01) return;
  const fy = y + Math.sin(t * 1.7 + seed) * 6 * s - (o.lift ?? 0);
  c.save(); c.globalAlpha = a;
  c.drawImage(glowSprite(c1), x - 150 * s, fy - 170 * s, 300 * s, 300 * s);
  c.translate(x, fy); c.scale(s, s);
  const path = () => { c.beginPath(); c.moveTo(0, -96); c.bezierCurveTo(20, -56, 62, -20, 62, 22); c.bezierCurveTo(62, 60, 34, 82, 0, 82);
    c.bezierCurveTo(-34, 82, -62, 60, -62, 22); c.bezierCurveTo(-62, -20, -20, -56, 0, -96); c.closePath(); };
  const g = c.createRadialGradient(0, 26, 5, 0, 22, 96); g.addColorStop(0, c0); g.addColorStop(0.55, c1); g.addColorStop(1, c2);
  c.fillStyle = g; path(); c.fill();
  c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 3; path(); c.stroke();
  const lines = Array.isArray(label) ? label : [label];
  c.textAlign = 'center'; c.direction = 'rtl'; c.textBaseline = 'middle'; c.fillStyle = c3;
  lines.filter(Boolean).forEach((ln, i, arr) => { c.font = `${i === 0 ? 700 : 400} ${i === 0 ? 30 : 19}px ${AR}`; c.fillText(ln, 0, 26 + (i - (arr.length - 1) / 2) * 30); });
  c.restore();
  for (let i = 0; i < 4; i++) {
    const ph = t * 1.4 + i * 1.7 + seed, sa = Math.max(0, Math.sin(ph)) * a * 0.8;
    if (sa > 0.02) { c.save(); c.globalAlpha = sa; c.drawImage(glowSprite('#ffffff'), x + (Math.sin(seed * 7 + i * 2.3) * 90 - 9) * s, fy + (Math.cos(seed * 5 + i * 1.9) * 90 - 9) * s, 18 * s, 18 * s); c.restore(); }
  }
}

// ---------------------------------------------------------------- brand (owner 2026-12-20)
function drawLogo(cx, cy, d, a, t, ring = false) {
  if (!LOGO || a <= 0.004) return;
  ctx.save();
  ctx.globalAlpha = a;
  ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = d * 0.12; ctx.shadowOffsetY = d * 0.03;
  ctx.drawImage(LOGO, cx - d / 2, cy - d / 2, d, d);
  ctx.shadowColor = 'transparent';
  if (ring) {
    // a slow golden ring around the badge (keeps the end card alive)
    ctx.strokeStyle = rgba(PAL.gold, 0.85); ctx.lineWidth = 3; ctx.setLineDash([d * 0.06, d * 0.045]);
    ctx.lineDashOffset = -t * d * 0.08;
    ctx.beginPath(); ctx.arc(cx, cy, d * 0.56, 0, TAU); ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = rgba(PAL.gold, 0.35); ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(cx, cy, d * 0.6 + 4 * Math.sin(t * 2.2), 0, TAU); ctx.stroke();
  }
  ctx.restore();
}
function drawMark(a, t) {
  // bottom-centre pill: badge + @account, above the area the reel apps cover with their own buttons
  const d = 66, tw = TX.handleSmall.w ?? Math.max(...TX.handleSmall.items.filter((x) => x.k === 'text').flatMap((x) => x.lines.map((l) => l.w)));
  const pw = d + 18 + tw + 46, ph = d + 16, cx = W / 2, cy = H - 300;
  ctx.save(); ctx.globalAlpha = a * 0.92;
  ctx.fillStyle = 'rgba(10,12,24,0.55)'; ctx.beginPath(); ctx.roundRect(cx - pw / 2, cy - ph / 2, pw, ph, ph / 2); ctx.fill();
  ctx.strokeStyle = rgba(PAL.gold, 0.55); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.roundRect(cx - pw / 2, cy - ph / 2, pw, ph, ph / 2); ctx.stroke();
  ctx.restore();
  drawLogo(cx - pw / 2 + 8 + d / 2, cy, d, a * 0.97, t);
  drawBlock(TX.handleSmall, cx - pw / 2 + 8 + d + 18 + tw / 2, cy - TX.handleSmall.h / 2, a, () => ({ p: 1, a: 1 }));
}
function igGlyph(cx, cy, s, a) {
  // the Instagram camera glyph, drawn (rounded square, lens, flash dot) in the app's warm gradient
  ctx.save(); ctx.globalAlpha = a;
  const g = ctx.createLinearGradient(cx - s / 2, cy + s / 2, cx + s / 2, cy - s / 2);
  g.addColorStop(0, '#feda75'); g.addColorStop(0.35, '#fa7e1e'); g.addColorStop(0.6, '#d62976'); g.addColorStop(0.85, '#962fbf'); g.addColorStop(1, '#4f5bd5');
  ctx.strokeStyle = g; ctx.lineWidth = s * 0.09;
  ctx.beginPath(); ctx.roundRect(cx - s / 2, cy - s / 2, s, s, s * 0.28); ctx.stroke();
  ctx.beginPath(); ctx.arc(cx, cy, s * 0.22, 0, TAU); ctx.stroke();
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx + s * 0.27, cy - s * 0.27, s * 0.055, 0, TAU); ctx.fill();
  ctx.restore();
}
function drawEndCard(t, outro) {
  const a = ease.outCubic(prog(t, outro.start - 0.3, outro.start + 0.6));
  if (a <= 0.004) return;
  // darken the picture (it keeps moving underneath)
  ctx.save(); ctx.globalAlpha = 0.78 * a;
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(8,10,20,0.92)'); g.addColorStop(0.5, 'rgba(10,12,24,0.86)'); g.addColorStop(1, 'rgba(8,10,20,0.94)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
  const logoD = 340, gap1 = 70, gap2 = 50, gap3 = 26;
  const hT = TX.outTitle.h, hH = TX.outHandle ? TX.outHandle.h : 0, ig = TX.outHandle ? 86 : 0;
  const total = logoD + gap1 + hT + (TX.outHandle ? gap2 + ig + gap3 + hH : 0);
  let y = Math.max(160, (H - total) / 2 - 40) - (1 - a) * 24;
  const breathe = 1 + 0.015 * Math.sin(t * 1.8);
  glow(ctx, W / 2, y + logoD / 2, 520, '#ffd58a', 0.16 * a);
  drawLogo(W / 2, y + logoD / 2, logoD * breathe, a, t, true);
  y += logoD + gap1;
  drawBlock(TX.outTitle, W / 2, y, a, () => ({ p: prog(t, outro.start + 0.2, outro.start + 1.0), a: 1 }));
  y += hT;
  if (TX.outHandle) {
    y += gap2;
    const ia = ease.outCubic(prog(t, outro.start + 0.6, outro.start + 1.3));
    igGlyph(W / 2, y + ig / 2, ig * (0.85 + 0.15 * ia), a * ia);
    y += ig + gap3;
    drawBlock(TX.outHandle, W / 2, y, a * ia, () => ({ p: prog(t, outro.start + 0.8, outro.start + 1.6), a: 1 }));
  }
}

// ================================================================ runtime
const R = (window.R = { ready: false, fontsOk: {}, warnings: [], init, renderAt, get duration() { return V?.duration; } });
// A time-warped video (prophet stories, narration-only YouTube version): the film of another render_data
// (data.scene_data) is replayed on a piecewise-linear clock (data.timewarp: [[video t, scene t], ...]) so its shots follow
// the new narration; the narrator's subtitles (data.narration) and the sound are the video's own; no verse is shown.
function warp(t) {
  const k = V.timewarp;
  if (t <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++) {
    if (t <= k[i][0]) { const [a0, b0] = k[i - 1], [a1, b1] = k[i]; return b0 + (b1 - b0) * (t - a0) / Math.max(1e-6, a1 - a0); }
  }
  const [a, b] = k[k.length - 1]; return b + (t - a);
}
async function init(data) {
  V = data;
  D = data.timewarp ? data.scene_data : data;
  if (D.kind !== 'parable') throw new Error('parable.html renders render_data of kind "parable" only');
  if (!/^[a-z0-9_]+$/.test(D.scene || '')) throw new Error('render_data.scene must name renderer/js/parables/<scene>.js');
  cv = document.getElementById('c'); ctx = cv.getContext('2d');
  const pa = D.brand?.ar || 'x', pe = D.brand?.en || 'x';
  const specs = [[`64px ${AR}`, pa], [`700 64px ${RUQ}`, pa], [`500 30px ${EN}`, pe], [`600 30px ${EN}`, pe]];
  await Promise.all(specs.map(([f, s]) => document.fonts.load(f, s)));
  for (const [f] of specs) R.fontsOk[f] = document.fonts.check(f);
  if (D.brand?.logo) {
    LOGO = await new Promise((ok) => {
      const im = new Image();
      im.onload = () => ok(im);
      im.onerror = () => { R.warnings.push('brand logo not found: ' + D.brand.logo); ok(null); };
      im.src = D.brand.logo;
    });
  }
  buildTextures();
  [SCR, SCRX] = mk(W, 480);
  SCENE = (await import(`./parables/${D.scene}.js`)).default;
  K = makeK();
  if (SCENE.setup) await SCENE.setup(K, D);
  layoutText();
  R.ready = true;
}
function makeK() {
  const card = (type) => D.cards.find((c) => c.type === type);
  const label = (key) => (D.labels || []).find((l) => l.key === key);
  const sfx = (type) => (D.sfx || []).find((s) => s.type === type);
  return {
    D, W, H, FONTS, SAFE, card, label, sfx,
    warp: V.timewarp || null,                                                    // [[video t, scene t], ...] in the YouTube version of a story: for what must keep the clock on the wall
    told: V.timewarp ? V.narration || [] : null,                                    // the sentences of the YouTube version (video clock, with their marks): for a cut that must fall on one of its words
    // noise / colour / canvas
    rnd, rr, smooth, sstep, vn1, fbm1, vn2, fbm2, rgba, mix, shade, stopsAt, palAt, variantAt, mk, TEX, brushOver, dab, tint,
    clamp, lerp, prog, ease, keys, env, TAU,
    // painting & light
    paintSky, paintRidge, glow, glowSprite, rays, vignette, grain, haze, stars, moon, sun,
    // camera & layers
    makeCam, proj, drawLayer, drawSky, profile,
    // particles
    emit, puff, motes,
    // figures
    figure, walkPose, standPose, sitPose, kneelPose, prostratePose, ik,
    // style blocks
    glowLine, paintHouse, counter, arNum,
    // prophet stories
    lightFigure,
  };
}
function renderAt(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.filter = 'none';
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  const ts = V.timewarp ? warp(t) : t;
  SCENE.draw(ctx, ts, K);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  vignette(ctx, SCENE.vignette ?? 0.55);
  drawText(ts, t);
  grain(ctx, t, SCENE.grain ?? 0.045);
}
