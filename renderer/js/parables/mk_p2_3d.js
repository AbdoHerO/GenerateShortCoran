// Musa and al-Khidr, Part 2 «شرط الصبر» (18:65-67) on a 3D set: the owner's test of the mixed style (2026-12-22).
// Places: rendered in Blender (pipeline/plates3d/coast.py, CC0 models), played by set3d.js with a travelling camera.
// PICTURE RULES as in mk_p2.js: Musa is only the blue labelled light, al-Khidr and Yusha' the green ones; nobody else;
// nothing for Allah; the rock and the two seas are the place of the story (18:61-64), nothing else is added.
// Every time comes from render_data (narration, recited words, cards). The test covers the part up to the end of 18:67.
import { loadSet3d } from '../set3d.js';

const W = 1080, H = 1920, AR = '"Scheherazade New"', BASE = '../data/plates3d';
const NAMES = { musa: ['موسى', 'عليه السلام'], khidr: ['الخضر'], yusha: ['يوشع', 'بن نون'] };
const KIND = { musa: 'prophet', khidr: 'honored', yusha: 'honored' };
const GLOW = { prophet: ['#6fc0ff', '#0d3f86'], honored: ['#7df0a0', '#0c4a26'] };
let K, D, SET, SPR = {}, T = {}, SHOTS = [], BUF, BX;

const load = async (url) => { const r = await fetch(url); if (!r.ok) throw new Error('missing ' + url); return createImageBitmap(await r.blob()); };

async function setup(k, d) {
  K = k; D = d;
  const [n1, n2] = D.narration, q = D.quran.filter((x) => x.verse === '18:67');
  T = { hook: K.card('hook').end, n1, n2, q: q[0], end: q[0].end + 1.0 };
  SET = await loadSet3d(`${BASE}/${d.set3d || "coast"}`, ['s1', 's2', 's3', 's4'], W, H);
  for (const kind of ['prophet', 'honored']) SPR[kind] = await load(`${BASE}/drop_${kind}.png`);
  [BUF, BX] = K.mk(W, H);
  const cutA = T.hook + 0.15, cutB = n1.end + 0.35, cutC = K.lerp(n2.start, n2.end, 0.52), cutD = T.q.start - 0.25;
  SHOTS = [
    { a: 0, b: cutA, id: 's1', x: 0.7, cam: (u) => ({ x: K.lerp(0, 0.8, u), z: K.lerp(0, 3.4, u), y: K.lerp(0, -0.5, u), pitch: -0.4 * u }), cast: (t, u) => [
      fig('musa', [K.lerp(24.5, 28, u), K.lerp(-0.2, 0.7, u)], { h: 2.5, walk: 1 }), fig('yusha', [K.lerp(22.6, 26.2, u), K.lerp(-2.0, -1.1, u)], { h: 2.5, walk: 1 }), fig('khidr', [37, 3.0], { h: 2.5 })] },
    { a: cutA, b: cutB, id: 's2', x: 0.45, cam: (u) => { const e = K.ease.inOutCubic(K.clamp(u * 1.12)); return { yaw: K.lerp(-9, 1.4, e), x: K.lerp(-0.1, 0.35, e), z: K.lerp(0, 0.5, u), pitch: -2.0, zoom: 1.03 }; }, cast: (t, u) => {
      const e = K.ease.outCubic(K.clamp(u / 0.8)), w = 1 - K.sstep(0.55, 0.8, u);
      return [fig('musa', [K.lerp(7.2, 8.4, e), K.lerp(-2.5, -0.35, e)], { walk: w }), fig('yusha', [K.lerp(7.4, 8.3, e), K.lerp(-3.8, -1.55, e)], { walk: w, seed: 4 }), fig('khidr', [15.0, 1.7], { seed: 7, h: 1.9 })]; } },
    { a: cutB, b: cutC, id: 's3', x: 0.4, cam: (u) => ({ x: K.lerp(-0.16, 0.20, u), z: K.lerp(0.1, 0.85, K.ease.inOutSine(u)), y: K.lerp(0.04, -0.12, u), zoom: 1.04 }), cast: (t) => {
      const sp = talk(t, n2.start + 0.2, cutC + 9), bow = Math.sin(Math.PI * K.prog(t, n2.start, n2.start + 1.3));   // «فسلّم عليه موسى»
      return [fig('musa', [6.4, -0.76 + 0.10 * K.sstep(cutB, cutB + 1.2, t)], { say: sp, tilt: 0.05 + 0.13 * bow, dip: 14 * bow }), fig('khidr', [6.5, 0.92], { seed: 7, tilt: -0.02 }), fig('yusha', [11.2, -2.5], { seed: 4 })]; } },
    { a: cutC, b: cutD, id: 's4', x: 0.4, cam: (u) => ({ x: K.lerp(0.14, -0.14, u), z: K.lerp(0.12, 0.6, u), zoom: 1.04 }), cast: (t) => [
      fig('khidr', [6.8, 0.86], { seed: 7, say: 0.12 }), fig('musa', [4.7, -0.74], { say: talk(t, cutC, n2.end), blur: 4 })] },
    { a: cutD, b: 1e9, id: 's3', x: 0, cam: (u, t) => { const e = K.ease.inOutSine(K.prog(t, cutD, T.end + 1)); return { x: K.lerp(0.20, 0.10, e), z: K.lerp(1.30, 0.75, e), y: K.lerp(-0.22, -0.08, e), pitch: -0.4 }; }, cast: (t) => [
      fig('musa', [6.4, -0.66], { tilt: 0.03 }), fig('khidr', [6.5, 0.92], { seed: 7, say: word(t), tilt: -0.05 }), fig('yusha', [11.2, -2.5], { seed: 4 })] },
  ];
}
const fig = (who, spot, o = {}) => ({ who, spot, h: 1.75, seed: 0, say: 0, walk: 0, tilt: 0, dip: 0, blur: 0, ...o });
const talk = (t, a, b) => K.env(t, a, b, 0.4, 0.5) * (0.45 + 0.55 * K.vn1(t * 3.1, 3));          // the speaker's light breathes with the voice
const word = (t) => { let v = 0; for (const w of T.q.words) if (t >= w.s - 0.05) v = Math.max(v, Math.exp(-(t - w.s) * 2.6) * (t < T.q.end + 0.4 ? 1 : 0)); return v; };

// ---------------------------------------------------------------- one light figure standing in the 3D place
function drawFig(c, cam, f, id, t) {
  const kind = KIND[f.who], [glow, ink] = GLOW[kind], base = SET.spot(id, ...f.spot), p = SET.project(cam, base);
  if (p.z < 0.6) return;
  const step = f.walk * Math.abs(Math.sin(t * 5.2 + f.seed)), bob = (0.035 + 0.02 * Math.sin(t * 1.7 + f.seed)) * (1 - f.walk) + 0.10 * step;
  const hp = f.h * p.k, y0 = p.y - bob * p.k, sq = 1 + 0.018 * Math.sin(t * 1.7 + f.seed) - 0.035 * f.walk * (1 - step), say = f.say;
  const fwd = SET.project(cam, [base[0] + cam.f[0] * 0.8, base[1] + cam.f[1] * 0.8, base[2]]), fl = Math.max(0.10, Math.abs(p.y - fwd.y) / (0.8 * p.k));
  c.save(); if (f.blur) c.filter = `blur(${f.blur}px)`;
  // its light on the sand, then the soft contact shadow
  c.save(); c.translate(p.x, p.y); c.scale(1, fl);
  let r = p.k * (1.15 + 0.35 * say), g = c.createRadialGradient(0, 0, 0, 0, 0, r);
  g.addColorStop(0, K.rgba(glow, 0.62 + 0.25 * say)); g.addColorStop(0.45, K.rgba(glow, 0.22 + 0.12 * say)); g.addColorStop(1, K.rgba(glow, 0));
  c.globalCompositeOperation = 'soft-light'; c.fillStyle = g; c.fillRect(-r, -r, 2 * r, 2 * r); c.globalAlpha = 0.34; c.globalCompositeOperation = 'source-over'; c.fillRect(-r, -r, 2 * r, 2 * r); c.globalAlpha = 1;
  r = p.k * 0.46 * (1 - bob * 1.4); g = c.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, 'rgba(38,22,8,0.62)'); g.addColorStop(0.6, 'rgba(38,22,8,0.26)'); g.addColorStop(1, 'rgba(38,22,8,0)');
  c.fillStyle = g; c.fillRect(-r, -r, 2 * r, 2 * r); c.restore();
  // halo, body, name
  c.save(); c.translate(p.x, y0); c.rotate(f.tilt + 0.04 * f.walk * Math.sin(t * 5.2 + f.seed)); c.translate(0, f.dip * p.k / 290); c.scale(1 / Math.sqrt(sq), sq);
  const cy = -hp * 0.42; r = hp * (0.74 + 0.22 * say); g = c.createRadialGradient(0, cy, hp * 0.18, 0, cy, r);
  g.addColorStop(0, K.rgba(glow, 0.34 + 0.36 * say)); g.addColorStop(0.5, K.rgba(glow, 0.08 + 0.13 * say)); g.addColorStop(1, K.rgba(glow, 0)); c.fillStyle = g; c.fillRect(-r, cy - r, 2 * r, 2 * r);
  const ih = hp * 2.4 / 2.2, iw = ih * 0.7; c.drawImage(SPR[kind], -iw / 2, -hp / 2 - ih / 2, iw, ih);
  if (say > 0.02) { c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.30 * say; c.drawImage(SPR[kind], -iw / 2, -hp / 2 - ih / 2, iw, ih); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; }
  const ln = NAMES[f.who], s = hp / 178; c.textAlign = 'center'; c.textBaseline = 'middle'; c.direction = 'rtl'; c.fillStyle = ink;
  ln.forEach((x, i) => { c.font = `700 ${(i ? 18 : 33) * s}px ${AR}`; c.fillText(x, 0, -hp * 0.36 + (i - (ln.length - 1) / 2) * 29 * s); });
  c.restore(); c.restore();
}

function gulls(c, t, id, cam) {
  if (id === 's4') return;
  for (let i = 0; i < 5; i++) {
    const w = 0.9 + 0.5 * K.rnd(i, 3), u = (t * 0.016 * w + K.rnd(i, 1)) % 1, x = K.lerp(-120, W + 120, u), y = 150 + 330 * K.rnd(i, 2) + 26 * Math.sin(t * 0.5 + i), s = 9 + 10 * K.rnd(i, 4), fl = Math.sin(t * (5 + i * 0.6) + i) * 0.55;
    c.strokeStyle = 'rgba(245,247,250,0.85)'; c.lineWidth = s * 0.16; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x - s, y - s * fl); c.quadraticCurveTo(x - s * 0.4, y - s * 0.35, x, y); c.quadraticCurveTo(x + s * 0.4, y - s * 0.35, x + s, y - s * fl); c.stroke();
  }
}

function shot(c, S, t) {
  const u = K.clamp((t - S.a) / (Math.min(S.b, T.end + 2) - S.a)), cam = SET.camera(S.id, S.cam(u, t));
  c.globalAlpha = 1; c.clearRect(0, 0, W, H);
  c.drawImage(SET.render(S.id, cam, t, ['sky']), 0, 0); gulls(c, t, S.id, cam);
  c.drawImage(SET.render(S.id, cam, t, ['back', 'rock', 'front']), 0, 0);      // the grass stays behind the lights: a name is never covered
  const cast = S.cast(t, u).sort((a, b) => b.spot[0] - a.spot[0]);
  for (const f of cast) drawFig(c, cam, f, S.id, t);
  K.motes(c, t, { n: 16, y0: 700, y1: 1500, a: 0.35, r: [1.2, 3], col: '#fff0cf', seed: 12 });
}

function draw(ctx, t) {
  const i = Math.max(0, SHOTS.findIndex((s) => t < s.b)), S = SHOTS[i], P = SHOTS[i - 1];
  shot(BX, S, t);
  if (P && P.x > 0 && t < S.a + P.x) {                                  // dissolve from the shot before
    const k = K.ease.inOutSine((t - S.a) / P.x); ctx.drawImage(BUF, 0, 0); ctx.save(); shot(BX, P, t); ctx.globalAlpha = 1 - k; ctx.drawImage(BUF, 0, 0); ctx.restore();
  } else ctx.drawImage(BUF, 0, 0);
}

// for tests: share of the lower 55 % of the frame where the camera sees past the edge of the plate (must be 0)
function empty(t) {
  const i = Math.max(0, SHOTS.findIndex((s) => t < s.b)), S = SHOTS[i], u = K.clamp((t - S.a) / (Math.min(S.b, T.end + 2) - S.a));
  const [c, x] = K.mk(135, 240); x.drawImage(SET.render(S.id, SET.camera(S.id, S.cam(u, t)), t, ['back']), 0, 0, 135, 240);
  const p = x.getImageData(0, 108, 135, 132).data; let n = 0; for (let k = 3; k < p.length; k += 4) if (p[k] < 250) n++; return n / (135 * 132);
}

export default {
  style: 'story', setup, draw, empty,
  hookRegion: { top: 250, bottom: 690 }, hookBias: 0.12,
  endRegion: { top: 220, bottom: 1180 }, endBias: 0.2,
  scrim: 0.27, vignette: 0.30, grain: 0.02,
};
