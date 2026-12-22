// mk_p2 «شرط الصبر» (قصص الأنبياء · موسى والخضر · الجزء ٢): Al-Kahf 18:65-70 as a short cartoon FILM (style "story", full
// screen), the same film as mk_p1 (the same sea, rock, sand, light figures, sizes; the painting helpers are mk_p1's). Only the
// picture is drawn here: the core draws the cover title, the narrator's subtitles (Al-Muyassar slices), the recited verses
// (ad-Dussary, API word text and times), the brand and the end card. Every time below comes from render_data (story.timeline,
// narration, quran word times, cards); the narrator's clauses are placed by fractions of each piece's length, measured on the
// voice (pauses + speech-recognition word times).
//
// SHOTS (built in shots(); t = render_data times of this cut)
//   cover   0-3.7    the junction in the warm light of the day: al-Khidr's green light waits by the rock; Musa and Yusha' come
//                    up the sand spit towards it; the sea path of Part 1 faint in the water; calm sky under the title
//   18:65 (narrated) «فوجدا هناك عبدا صالحا من عبادنا هو الخضر»
//   walk    3.7-     side view (the rock set): tracking shot as the two walk along the beach towards the rock; footprints
//   find    «هو الخضر» whip pan right: al-Khidr by the rock; push in; the two come into frame and stop; pull back to all three
//   18:66 (narrated) «فسلم عليه موسى، وقال له: أتأذن لي أن أتبعك؛ لتعلمني ...»
//   greet   «فسلم عليه موسى»  Musa comes forward slowly, a small bow (dip); al-Khidr turns to him; Yusha' waits a little apart
//   ask     «أتأذن لي أن أتبعك»  cut closer (low two-shot, the rock behind al-Khidr), slow push; Musa leans towards him
//   crane   «لتعلمني من العلم ...»  the junction: crane up and back from the three at the rock to the two seas and their seam
//   18:67-69 (recited)
//   otsK    18:67 «قال إنك لن تستطيع معي صبرا»  over Musa's shoulder (his light soft in the foreground): al-Khidr, the rock
//                    behind; al-Khidr's own light swells softly on each recited word of his reply
//   two     18:68 «وكيف تصبر على ما لم تحط به خبرا»  low two-shot at the rock of the junction, lateral dolly; Yusha' apart
//   otsM    18:69 «قال ستجدني إن شاء الله صابرا»  reverse angle over al-Khidr's shoulder: Musa, the dunes behind (inland),
//                    sand blowing off the crests; Musa's light swells on his words
//   prom    «ولا أعصي لك أمرا»  wide two-shot at the rock, late afternoon light, the camera pulls back
//   18:70 (narrated)
//   nod     «فوافق الخضر»  over Musa's shoulder again: al-Khidr gives a small nod (dip)
//   setoff  «فإن صاحبتني فلا تسألني ...»  they set off together, Musa coming alongside al-Khidr, past the rock; tracking
//   coast   «حتى أبين لك ...»  whip pan: tracking along the coast at sunset, the two side by side, footprints
//   away    outro   the beach along its length: the two walk away towards the horizon, their prints from the lens; crane up
//
// PICTURE RULES: Musa (peace be upon him) is never a human figure: only the blue labelled light figure (K.lightFigure
// 'prophet'); al-Khidr only the green light figure labelled with his name ('honored'); Yusha' bin Nun only the green labelled
// light figure ('honored'); no limbs, faces or bodies, no other person. A speaker is shown only by a soft swell of his own
// light while he speaks (nothing from the sky). Nothing for Allah: no light, rays or sign from the sky; no sun disk is drawn
// (the sky is the plain light of the time of day). Nothing of the unseen. No violence. Nothing is added about Yusha': he
// stays where he stood; the setting-off shots frame only Musa and al-Khidr. No text here except the name labels given to
// K.lightFigure. Every frame is a pure function of t (K.rnd noise only).
const W = 1080, H = 1920, TAU = Math.PI * 2;
let K, D, BUF1, BX1, BUF2, BX2, SH = [];
const A = {}, T = {};

// ------------------------------------------------------------------ small maths
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, u) => a + (b - a) * u;
const pr = (t, a, b) => (b <= a ? (t >= a ? 1 : 0) : cl((t - a) / (b - a)));
const io = (x) => -(Math.cos(Math.PI * cl(x)) - 1) / 2;
const ss = (t, a, b) => io(pr(t, a, b));
const oc = (x) => 1 - Math.pow(1 - cl(x), 3);
const hump = (t, a, b, c, d) => ss(t, a, b) * (1 - ss(t, c, d));
function kf(t, fr) {
  if (t <= fr[0][0]) return fr[0][1];
  for (let i = 0; i < fr.length - 1; i++) {
    if (t <= fr[i + 1][0]) {
      const u = io(pr(t, fr[i][0], fr[i + 1][0])), a = fr[i][1], b = fr[i + 1][1];
      return Array.isArray(a) ? a.map((v, j) => lerp(v, b[j], u)) : lerp(a, b, u);
    }
  }
  return fr[fr.length - 1][1];
}
const rgba = (h, a) => K.rgba(h, a);
// distance walked (in seconds at full speed) on a trapezoid speed profile t0..t1 with ramps r; .f = current speed (0..1)
function ramp(t, t0, t1, r = 0.3) {
  if (t <= t0) return { d: 0, f: 0 };
  const TT = t1 - t0, rr = Math.min(r, TT / 2), x = Math.min(t, t1) - t0;
  if (x < rr) return { d: (x * x) / (2 * rr), f: t < t1 ? x / rr : 0 };
  if (x < TT - rr) return { d: rr / 2 + (x - rr), f: 1 };
  const y = TT - x;
  return { d: TT - rr - (y * y) / (2 * rr), f: t < t1 ? y / rr : 0 };
}
// a walker: from x0 at t0, speed v (signed px/s), step length `step`; returns x, walk phase (steps), hop strength
const arriveX0 = (x1, v, t0, t1, r = 0.3) => x1 - v * (t1 - t0 - Math.min(r, (t1 - t0) / 2));
function walker(t, { t0, t1 = 1e9, x0, v, step, r = 0.3 }) {
  const R = ramp(t, t0, t1, r), d = v * R.d;
  return { x: x0 + d, ph: Math.abs(d) / step, hop: R.f, d, dir: Math.sign(v) || 1, x0, step };
}

// ------------------------------------------------------------------ 2D camera (stage px -> screen px) + parallax
const C = (fx, fy, z, sx = 540, sy = 960) => ({ fx, fy, z, sx, sy });
const ID = C(540, 960, 1);
const cmix = (a, b, u) => C(lerp(a.fx, b.fx, u), lerp(a.fy, b.fy, u), lerp(a.z, b.z, u), lerp(a.sx, b.sx, u), lerp(a.sy, b.sy, u));
const par = (c, p) => cmix(ID, c, p);
function camK(t, fr) {
  if (t <= fr[0][0]) return fr[0][1];
  for (let i = 0; i < fr.length - 1; i++) if (t <= fr[i + 1][0]) return cmix(fr[i][1], fr[i + 1][1], io(pr(t, fr[i][0], fr[i + 1][0])));
  return fr[fr.length - 1][1];
}
const setCam = (ctx, c) => ctx.setTransform(c.z, 0, 0, c.z, c.sx - c.fx * c.z, c.sy - c.fy * c.z);
const pt = (c, x, y) => [c.sx + (x - c.fx) * c.z, c.sy + (y - c.fy) * c.z];
const inv = (c, X, Y) => [c.fx + (X - c.sx) / c.z, c.fy + (Y - c.sy) / c.z];
const reset = (ctx) => { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.filter = 'none'; };
const shake = (c, t, a) => (a > 0 ? C(c.fx + Math.sin(t * 61) * a, c.fy + Math.cos(t * 53) * a, c.z, c.sx, c.sy) : c);

// ------------------------------------------------------------------ times of day
const SKYP = {
  dawn: { stops: [[0, '#16204e'], [0.34, '#2f4482'], [0.6, '#7a6aa0'], [0.78, '#e89a80'], [0.9, '#ffbd84'], [1, '#ffe0a0']], cl: { y0: 0.7, y1: 0.95, col: '#5e5488', lit: '#ffbe8a', litBottom: 0.95, cover: 0.4 } },
  morning: { stops: [[0, '#5a92c8'], [0.48, '#90badd'], [0.8, '#dce6e2'], [1, '#f6e4c4']], cl: { y0: 0.28, y1: 0.86, col: '#b6cae2', lit: '#fff8ea', litBottom: 0.7, cover: 0.42 } },
  day: { stops: [[0, '#3c7ec6'], [0.5, '#72aadc'], [0.85, '#c2ddef'], [1, '#e8f2f0']], cl: { y0: 0.22, y1: 0.82, col: '#cddff0', lit: '#ffffff', litBottom: 0.6, cover: 0.46 } },
  gold: { stops: [[0, '#4e72a6'], [0.42, '#9aaec6'], [0.74, '#e9c898'], [1, '#f9d49c']], cl: { y0: 0.25, y1: 0.86, col: '#a9a3b9', lit: '#ffe2b0', litBottom: 0.85, cover: 0.45 } },
  sunset: { stops: [[0, '#2b376b'], [0.34, '#6b598a'], [0.62, '#d9846a'], [0.86, '#f5ad68'], [1, '#ffd08a']], cl: { y0: 0.28, y1: 0.86, col: '#5d4a72', lit: '#ffb07a', litBottom: 0.95, cover: 0.5 } },
  night: { stops: [[0, '#060b20'], [0.5, '#0f1c44'], [0.85, '#1d305f'], [1, '#2a3d70']], cl: { y0: 0.3, y1: 0.8, col: '#18234c', lit: '#3d4a78', litBottom: 0.5, cover: 0.3 } },
};
// the two seas: A deep blue, B green (their meeting line is the seam)
const SEA_A = {
  dawn: { far: '#f6c08c', near: '#173a88', crest: '#ffe2c4', glint: '#fff4dc', haze: '#ffc896' },
  morning: { far: '#8cb2cc', near: '#28648f', crest: '#eef6fa', glint: '#fff6e0', haze: '#f2e6d0' },
  day: { far: '#78acd4', near: '#1b5a8d', crest: '#f4f9fc', glint: '#ffffff', haze: '#e4eef0' },
  gold: { far: '#ccbb9e', near: '#28587c', crest: '#fbe9cc', glint: '#fff0c8', haze: '#f5d8a8' },
  sunset: { far: '#e2a07c', near: '#323864', crest: '#ffd4a2', glint: '#ffe2aa', haze: '#f2ac7c' },
  night: { far: '#2a3a6a', near: '#08112c', crest: '#6d83bc', glint: '#dfe6ff', haze: '#33457a' },
};
const SEA_B = {
  dawn: { far: '#eed29a', near: '#056e6a', crest: '#f2f6dc', glint: '#fff4dc', haze: '#fcca96' },
  morning: { far: '#9ccdc0', near: '#1f8274', crest: '#effaf2', glint: '#fff6e0', haze: '#eef0dc' },
  day: { far: '#92d4c4', near: '#178a7a', crest: '#f2fbf6', glint: '#ffffff', haze: '#e4f2ec' },
  gold: { far: '#c8c69e', near: '#24786a', crest: '#f8f0cc', glint: '#fff0c8', haze: '#f2dcaa' },
  sunset: { far: '#d8aa84', near: '#2c4a5c', crest: '#ffdcb0', glint: '#ffe2aa', haze: '#f0b080' },
  night: { far: '#2a4466', near: '#081a26', crest: '#6d9cbc', glint: '#dfe6ff', haze: '#33507a' },
};
const FX = {
  dawn: { foam: '#fff0e6', print: '#6a4a52', lip: '#f6d2bc', shadow: '#2a1e34', dust: '#ffd8c0' },
  morning: { foam: '#fffaf0', print: '#7a5a3c', lip: '#fff0d8', shadow: '#2a2418', dust: '#fff0d0' },
  day: { foam: '#ffffff', print: '#7a5a38', lip: '#fff4e0', shadow: '#2a2418', dust: '#fff6e0' },
  gold: { foam: '#fff2d8', print: '#6a4628', lip: '#ffe2b0', shadow: '#2a1a10', dust: '#ffe0a0' },
  sunset: { foam: '#ffdcc0', print: '#4a2a30', lip: '#ffc8a0', shadow: '#1a0c1c', dust: '#ffc8a0' },
  night: { foam: '#a8b8e8', print: '#0c1028', lip: '#4a5a90', shadow: '#03050f', dust: '#a0b0e0' },
};
// pre-painted canvases get a tinted variant per time of day (made on first use): [multiply colour, a, lift colour, lift a]
const TINT = { dawn: ['#e8a88e', 0.3, '#ffc48a', 0.1], morning: ['#f4e4ce', 0.14, '#fff4e0', 0.03], day: null,
  gold: ['#eaa46c', 0.42, '#ffb868', 0.07], sunset: ['#b46a80', 0.6, '#ff9a58', 0.05], night: ['#1e2756', 0.84, '#40508e', 0.03] };
const tod = (name) => ({ a: name, b: name, u: 0 });
function todAt(t, fr) {
  if (t <= fr[0][0]) return tod(fr[0][1]);
  for (let i = 0; i < fr.length - 1; i++) if (t <= fr[i + 1][0]) return { a: fr[i][1], b: fr[i + 1][1], u: io(pr(t, fr[i][0], fr[i + 1][0])) };
  return tod(fr[fr.length - 1][1]);
}
const wOf = (v, n) => (v.a === n ? 1 - v.u : 0) + (v.b === n ? v.u : 0);
function mixO(a, b, u) { if (u <= 0.001 || a === b) return a; const o = {}; for (const k in a) o[k] = K.mix(a[k], b[k], u); return o; }
const pal = (v) => ({ A: mixO(SEA_A[v.a], SEA_A[v.b], v.u), B: mixO(SEA_B[v.a], SEA_B[v.b], v.u), fx: mixO(FX[v.a], FX[v.b], v.u), v });
const TV = new Map();
function tv(img, name) {
  const tn = TINT[name];
  if (!tn) return img;
  let m = TV.get(img);
  if (!m) TV.set(img, (m = {}));
  return m[name] || (m[name] = K.tint(img, tn[0], tn[1], { lift: tn[2], liftA: tn[3] }));
}
function dv(ctx, img, v, x, y, w = img.width, h = img.height) {
  ctx.drawImage(tv(img, v.a), x, y, w, h);
  if (v.u > 0.003 && v.b !== v.a) { const ga = ctx.globalAlpha; ctx.globalAlpha = ga * v.u; ctx.drawImage(tv(img, v.b), x, y, w, h); ctx.globalAlpha = ga; }
}
// a horizontally tiled pre-painted layer under the camera c (ctx already under setCam(c))
function tile(ctx, img, v, x0, y, c, w = img.width, h = img.height) {
  const a = inv(c, 0, 0)[0], b = inv(c, W, 0)[0];
  for (let k = Math.floor((a - x0) / w); k <= Math.floor((b - x0) / w); k++) dv(ctx, img, v, x0 + k * w, y, w + 1, h);
}
function skyV(ctx, v, { y = -400, h = 1400, drift = 0 } = {}) {
  K.drawSky(ctx, [A.sky[v.a]], 0, { drift, y, h });
  if (v.u > 0.003 && v.b !== v.a) { ctx.save(); ctx.globalAlpha = v.u; K.drawSky(ctx, [A.sky[v.b]], 0, { drift, y, h }); ctx.restore(); }
}
function nightSky(ctx, t, v, hy, { moonX = 250, moonY = 330 } = {}) {
  const n = wOf(v, 'night');
  if (n <= 0.02) return;
  K.stars(ctx, t, { n: 170, y0: 20, y1: hy - 40, a: n, seed: 7 });
  K.moon(ctx, moonX, moonY, 34, n, { phase: 0.3, side: 1 });
}
function hazeBand(ctx, y, h, col, a) {
  if (a <= 0.003) return;
  const g = ctx.createLinearGradient(0, y - h, 0, y + h);
  g.addColorStop(0, rgba(col, 0)); g.addColorStop(0.5, rgba(col, a)); g.addColorStop(1, rgba(col, 0));
  ctx.fillStyle = g; ctx.fillRect(-60, y - h, W + 120, 2 * h);
}
// an ordinary sun (time-lapse only): a small disk with a modest halo, no rays
function sunDisk(ctx, x, y, r, a) {
  if (a <= 0.01) return;
  K.glow(ctx, x, y, r * 6, '#ffe6b8', 0.3 * a);
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#fff6dc'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore();
}

// ------------------------------------------------------------------ the sea, the wash, birds, grass (per frame)
// sea rows between screen rows hy and y1 (perspective); ox = camera pan in screen px (crests slide by parallax); zs = zoom
function sea(ctx, t, P, { hy, y1, gy1 = y1, drift = 18, ox = 0, rows = 22, seed = 3, x0 = -40, x1 = W + 40, zs = 1, crestA = 1 } = {}) {
  if (y1 <= hy) return;
  const g = ctx.createLinearGradient(0, hy, 0, Math.max(hy + 10, gy1));
  g.addColorStop(0, P.far); g.addColorStop(0.3, K.mix(P.far, P.near, 0.55)); g.addColorStop(1, P.near);
  ctx.fillStyle = g; ctx.fillRect(x0, hy, x1 - x0, y1 - hy);
  // broad swells rolling in
  for (let k = 0; k < 5; k++) {
    const u = (t * 0.045 + k / 5) % 1, y = hy + (y1 - hy) * Math.pow(u, 1.6), hh = (6 + 46 * u) * zs;
    ctx.fillStyle = rgba(P.crest, 0.035 + 0.05 * u); ctx.fillRect(x0, y - hh / 2, x1 - x0, hh);
  }
  // wind patches drifting over the water
  for (let k = 0; k < 6; k++) {
    const u = 0.12 + 0.85 * K.rnd(k, seed + 40), y = hy + (y1 - hy) * Math.pow(u, 1.5), wd = (180 + 320 * K.rnd(k, seed + 41)) * (0.3 + u) * zs, span = W + 900;
    const x = ((K.rnd(k, seed + 42) * span + t * 10 * zs - ox * (0.1 + 0.8 * u)) % span + span) % span - 450;
    ctx.fillStyle = rgba(k % 2 ? P.near : P.crest, k % 2 ? 0.12 : 0.08); ctx.beginPath(); ctx.ellipse(x, y, wd, Math.max(2, wd * 0.05 * (0.4 + u)), 0, 0, TAU); ctx.fill();
  }
  // glints twinkling on the swell
  ctx.save(); ctx.strokeStyle = P.glint; ctx.lineCap = 'round';
  for (let j = 0; j < 70; j++) {
    const tw = Math.sin(t * (2.5 + 4 * K.rnd(j, seed + 51)) + j * 2.1);
    if (tw < 0.55) continue;
    const u = K.rnd(j, seed + 50), y = hy + (y1 - hy) * Math.pow(u, 1.3), span = W + 200;
    const x = ((K.rnd(j, seed + 52) * span - ox * (0.1 + 0.9 * u)) % span + span) % span - 100, l = (3 + 16 * u) * zs;
    ctx.globalAlpha = (tw - 0.55) * 1.8 * crestA; ctx.lineWidth = (0.8 + 2 * u) * zs;
    ctx.beginPath(); ctx.moveTo(x - l / 2, y); ctx.lineTo(x + l / 2, y); ctx.stroke();
  }
  ctx.restore();
  ctx.save(); ctx.lineCap = 'round';
  for (let r = 0; r < rows; r++) {
    const u = (r + 0.5) / rows, y = hy + (y1 - hy) * Math.pow(u, 1.7), sc = (0.12 + 1.45 * u) * zs;
    const sp = 70 * sc + 18, len = 34 * sc + 6, pp = 0.08 + 0.92 * Math.pow(u, 1.4);
    const shift = t * drift * (0.25 + 0.75 * u) * zs - ox * pp + K.rnd(r, seed) * sp;
    const j0 = Math.floor((x0 - shift) / sp) - 1, j1 = Math.ceil((x1 - shift) / sp) + 1;
    ctx.strokeStyle = rgba(P.crest, (0.14 + 0.36 * u) * crestA); ctx.lineWidth = 1 + 2.3 * sc;
    ctx.beginPath();
    for (let j = j0; j <= j1; j++) {
      const id = j * 131 + r * 7919, x = j * sp + shift + (K.rnd(id, seed + 1) - 0.5) * sp * 0.6, bob = Math.sin(t * 1.6 + id * 1.3) * 2.5 * sc;
      const ll = len * (0.5 + 0.7 * K.rnd(id, seed + 2)) * (0.7 + 0.3 * Math.sin(t * 0.9 + id)), yy = y + bob + (K.rnd(id, seed + 3) - 0.5) * 10 * sc;
      ctx.moveTo(x - ll / 2, yy); ctx.quadraticCurveTo(x, yy + 3 * sc + 1, x + ll / 2, yy);
    }
    ctx.stroke();
  }
  ctx.restore();
}
// the wash of the sea on the sand (side view): waterline y0 (screen), the thin sheet runs up and back
function wash(ctx, t, { y0, P, foam, amp = 22, per = 4.4, ph = 0, ox = 0, z = 1 }) {
  const w = 0.5 + 0.5 * Math.sin((TAU * t) / per + ph), wy = y0 + 6 * z + amp * w;
  const yAt = (x) => wy + 5 * z * Math.sin((x + ox) / (70 * z) + t * 1.3) + 3 * z * Math.sin((x + ox) / (23 * z) - t * 2);
  // the sand darkened by the last wave
  ctx.fillStyle = rgba('#5a4430', 0.14); ctx.fillRect(-20, y0, W + 40, amp + 30 * z);
  ctx.fillStyle = rgba(P.near, 0.42);
  ctx.beginPath(); ctx.moveTo(-20, y0 - 4);
  for (let x = -20; x <= W + 20; x += 16) ctx.lineTo(x, yAt(x));
  ctx.lineTo(W + 20, y0 - 4); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.strokeStyle = rgba(foam, 0.88); ctx.lineWidth = 3.5 * z; ctx.lineCap = 'round';
  ctx.beginPath(); for (let x = -20; x <= W + 20; x += 16) (x === -20 ? ctx.moveTo(x, yAt(x)) : ctx.lineTo(x, yAt(x))); ctx.stroke();
  ctx.fillStyle = rgba(foam, 0.5);
  for (let i = 0; i < 46; i++) {
    const x = ((K.rnd(i, 71) * (W + 200) - ox * 1) % (W + 200) + W + 200) % (W + 200) - 100;
    ctx.beginPath(); ctx.ellipse(x, yAt(x) - (3 + K.rnd(i, 72) * 14) * z, (5 + K.rnd(i, 73) * 11) * z, 2 * z, 0, 0, TAU); ctx.fill();
  }
  // the second, fainter line of the next wave coming in
  const w2 = 0.5 + 0.5 * Math.sin((TAU * t) / per + ph + 2.2), wy2 = y0 - 10 * z + amp * 0.5 * w2;
  ctx.strokeStyle = rgba(foam, 0.35); ctx.lineWidth = 2 * z;
  ctx.beginPath(); for (let x = -20; x <= W + 20; x += 20) { const yy = wy2 + 4 * z * Math.sin((x + ox) / (90 * z) - t * 1.1); x === -20 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke();
  ctx.restore();
  return wy;
}
function gulls(ctx, t, { n = 3, y = 420, seed = 5, a = 0.6, col = '#3a3a48', sc = 1, ox = 0, sp0 = 40 } = {}) {
  if (a <= 0.01) return;
  ctx.save(); ctx.strokeStyle = rgba(col, a); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let i = 0; i < n; i++) {
    const sp = sp0 + K.rnd(i, seed) * 40, x = ((K.rnd(i, seed + 1) * (W + 300) + t * sp - ox) % (W + 300) + W + 300) % (W + 300) - 150;
    const yy = y + K.rnd(i, seed + 2) * 220 + Math.sin(t * 0.8 + i) * 12, s = (10 + K.rnd(i, seed + 3) * 8) * sc, fl = Math.sin(t * 7 + i * 2) * 0.6;
    ctx.lineWidth = 2.2 * sc;
    ctx.beginPath(); ctx.moveTo(x - s, yy - s * 0.3 * fl - 2); ctx.quadraticCurveTo(x - s * 0.4, yy - s * 0.5 - s * 0.3 * fl, x, yy);
    ctx.quadraticCurveTo(x + s * 0.4, yy - s * 0.5 - s * 0.3 * fl, x + s, yy - s * 0.3 * fl - 2); ctx.stroke();
  }
  ctx.restore();
}
// dune grass clumps along stage line y (under camera c), swaying in the wind
function tufts(ctx, t, c, v, { y = 1300, seed = 41, gap = 240, sc = 1, dark = 0 } = {}) {
  const nW = wOf(v, 'night'), col = K.mix(K.mix('#7a8a4a', '#4a5a34', dark), '#141c2a', nW * 0.85), col2 = K.mix(K.mix('#b0a860', '#6a6a40', dark), '#1c2436', nW * 0.85);
  ctx.save(); setCam(ctx, c); ctx.lineCap = 'round';
  const a = inv(c, -150, 0)[0], b = inv(c, W + 150, 0)[0];
  for (let j = Math.floor(a / gap); j <= Math.ceil(b / gap); j++) {
    if (K.rnd(j, seed) < 0.3) continue;
    const bx = j * gap + K.rnd(j, seed + 1) * gap * 0.6, hh = (50 + K.rnd(j, seed + 2) * 110) * sc, by = y + K.rnd(j, seed + 3) * 140;
    for (let k = 0; k < 11; k++) {
      const dx = (k - 5) * 5 * sc, lean = (k - 5) * 0.09 + 0.15 * Math.sin(t * 1.3 + j + k * 0.4), l = hh * (0.55 + 0.45 * K.rnd(j * 11 + k, seed + 4));
      ctx.strokeStyle = k % 3 ? col : col2; ctx.lineWidth = (2.6 + K.rnd(k, seed) * 2) * sc;
      ctx.beginPath(); ctx.moveTo(bx + dx, by); ctx.quadraticCurveTo(bx + dx + lean * l * 0.3, by - l * 0.6, bx + dx + lean * l, by - l); ctx.stroke();
    }
  }
  ctx.restore();
}

// one tapered grass blade from (x0, y0) through control (cx, cy) to the tip (x1, y1), base width w
function blade(ctx, x0, y0, cx, cy, x1, y1, w, col) {
  const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
  ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x0 + (nx * w) / 2, y0 + (ny * w) / 2); ctx.quadraticCurveTo(cx + (nx * w) / 4, cy + (ny * w) / 4, x1, y1);
  ctx.quadraticCurveTo(cx - (nx * w) / 4, cy - (ny * w) / 4, x0 - (nx * w) / 2, y0 - (ny * w) / 2); ctx.closePath(); ctx.fill();
}
// ------------------------------------------------------------------ the light figures (never a human figure)
const KIND = { M: ['prophet', 1, '#8fd0f5'], Y: ['honored', 2, '#9ae6aa'], K: ['honored', 3, '#9ae6aa'] };
const LABEL = { M: ['موسى', 'عليه السلام'], Y: ['يوشع', 'بن نون'], K: ['الخضر'] };
// a light figure on the ground at screen (x, gy), scale s. o: {ph (walk phase, steps), hop (0..1), dir, sit (0..1), lean,
// sx (turning squash), alpha, lift, basket {w, side} (Yusha' carries the basket), pool, speak (0..1: his own light swells
// softly while he speaks), blur (px: close to the lens)}
function drop(ctx, who, x, gy, s, t, o = {}) {
  const [kind, seed, col] = KIND[who];
  const sit = o.sit || 0, al = o.alpha ?? 1;
  const hop = o.ph != null ? Math.abs(Math.sin(Math.PI * o.ph)) * 12 * s * (o.hop ?? 1) : 0;
  const bob = Math.sin(t * 1.7 + seed) * 6 * s;
  const cy = gy - 86 * s + 9 * s * sit;
  ctx.save(); ctx.globalAlpha = al;
  ctx.fillStyle = 'rgba(20,16,30,0.26)'; ctx.beginPath(); ctx.ellipse(x, gy + 2 * s, 50 * s * (1 - hop / (70 * s)), 9 * s, 0, 0, TAU); ctx.fill();
  ctx.restore();
  if (o.pool !== false) K.glow(ctx, x, gy, 130 * s, col, 0.3 * al, 'lighter', 0.2);
  if (o.speak > 0.01) K.glow(ctx, x, cy - 14 * s - (o.lift || 0), 175 * s, col, 0.34 * o.speak * al, 'lighter', 1);
  const lean = (o.lean || 0) + (o.ph != null ? (o.dir || 1) * 0.045 * (o.hop ?? 1) : 0);
  ctx.save();
  if (o.blur) ctx.filter = `blur(${o.blur}px)`;
  ctx.translate(x, gy); ctx.rotate(lean); ctx.scale((1 + 0.05 * sit) * (o.sx ?? 1), 1 - 0.08 * sit); ctx.translate(-x, -gy);
  K.lightFigure(ctx, x, cy, s, kind, LABEL[who], t, { seed, alpha: al, lift: hop + bob * 0.65 * sit + (o.lift || 0) });
  ctx.restore();
  if (o.basket) {
    const b = o.basket, side = b.side ?? o.dir ?? 1, sw = o.ph != null ? 0.16 * Math.sin(Math.PI * o.ph * 2) * (o.hop ?? 1) : 0.04 * Math.sin(t * 1.3 + 1);
    const top = cy - hop - bob - (o.lift || 0) + 18 * s, bx = x + side * 62 * s;
    basket(ctx, bx, top + b.w * s * 0.62, b.w * s, { tilt: 0.16, rot: sw, pivot: [bx, top], alpha: al });
  }
}
// footprints: a small soft hollow in the sand (stage coords)
function print(ctx, x, y, s, a, P) {
  if (a <= 0.01) return;
  ctx.fillStyle = rgba(P.fx.print, Math.min(0.75, 0.5 * a)); ctx.beginPath(); ctx.ellipse(x, y, 11 * s, 3.8 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = rgba(P.fx.print, Math.min(0.5, 0.3 * a)); ctx.beginPath(); ctx.ellipse(x - 1.5 * s, y + 0.8 * s, 7 * s, 2.2 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = rgba(P.fx.lip, Math.min(0.8, 0.55 * a)); ctx.beginPath(); ctx.ellipse(x, y - 3 * s, 10 * s, 1.8 * s, 0, Math.PI, TAU); ctx.fill();
}
// the prints of a walker behind it (k >= kFrom; negative k = the prints of the way before the shot)
function printsOf(ctx, wk, y, s, P, { kFrom = -30, a = 1, lat = 4 } = {}) {
  const n = Math.floor(Math.abs(wk.d) / wk.step - 0.5);
  for (let k = kFrom; k <= n; k++) print(ctx, wk.x0 + wk.dir * (k + 0.5) * wk.step, y + (k % 2 ? lat : -lat) * s, s, a, P);
}

// ------------------------------------------------------------------ the basket (مكتل), empty since Part 1
// base centre (x, y), rim width w; o: {tilt 0 (side) .. 1 (from above), inside(ctx, rx, ry, rimY) clipped to the opening,
// rising(ctx, rimY) drawn in the opening behind the front wall, rot + pivot, alpha, tint [col, a], empty (shows the bottom)}
function basket(ctx, x, y, w, o = {}) {
  const e = lerp(0.2, 1.25, o.tilt ?? 0.2), se = Math.sin(e), ce = Math.cos(e);
  const hb = w * 0.62, rx = w / 2, ry = rx * se, bw = rx * 0.8, bry = bw * se, rimY = -hb * ce;
  ctx.save();
  if (o.rot) { const [px, py] = o.pivot || [x, y]; ctx.translate(px, py); ctx.rotate(o.rot); ctx.translate(-px, -py); }
  ctx.translate(x, y); if (o.alpha != null) ctx.globalAlpha *= o.alpha;
  ctx.fillStyle = 'rgba(30,20,10,0.24)'; ctx.beginPath(); ctx.ellipse(w * 0.06, 3, rx * 1.08, Math.max(3, bry * 1.1 + w * 0.03), 0, 0, TAU); ctx.fill();
  // the opening: the inner back wall, then the bottom
  const rim = () => { ctx.beginPath(); ctx.ellipse(0, rimY, rx * 0.95, ry * 0.92, 0, 0, TAU); };
  const gi = ctx.createLinearGradient(0, rimY - ry, 0, rimY + ry);
  gi.addColorStop(0, '#9a7038'); gi.addColorStop(0.55, '#5a3a1c'); gi.addColorStop(1, '#2e1c0c');
  ctx.fillStyle = gi; rim(); ctx.fill();
  ctx.save(); rim(); ctx.clip();
  if (se > 0.35) {
    // inner weave rings on the back wall + the woven bottom (seen from above)
    ctx.strokeStyle = 'rgba(210,160,90,0.28)'; ctx.lineWidth = w * 0.022;
    for (let k = 1; k < 7; k++) { const f = k / 7; ctx.beginPath(); ctx.ellipse(0, lerp(rimY, 0, f), lerp(rx, bw, f) * 0.95, lerp(ry, bry, f) * 0.92, 0, Math.PI, TAU); ctx.stroke(); }
    const gb = ctx.createRadialGradient(0, 0, 0, 0, 0, bw); gb.addColorStop(0, '#8a6236'); gb.addColorStop(1, '#4a2e14');
    ctx.fillStyle = gb; ctx.beginPath(); ctx.ellipse(0, 0, bw * 0.95, bry * 0.95, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(40,24,10,0.45)'; ctx.lineWidth = w * 0.012;
    for (let k = 1; k < 6; k++) { ctx.beginPath(); ctx.ellipse(0, 0, bw * 0.95 * k / 6, bry * 0.95 * k / 6, 0, 0, TAU); ctx.stroke(); }
    for (let k = 0; k < 12; k++) { const a = (k / 12) * TAU; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * bw * 0.95, Math.sin(a) * bry * 0.95); ctx.stroke(); }
  }
  if (o.inside) o.inside(ctx, rx, ry, rimY);
  ctx.restore();
  if (o.rising) o.rising(ctx, rimY, rx, ry);
  // the front wall, woven
  const wall = () => {
    ctx.beginPath(); ctx.moveTo(-rx, rimY);
    ctx.quadraticCurveTo(-rx * 1.03, rimY * 0.45, -bw, 0);
    ctx.ellipse(0, 0, bw, Math.max(0.5, bry), 0, Math.PI, 0, true);
    ctx.quadraticCurveTo(rx * 1.03, rimY * 0.45, rx, rimY);
    ctx.ellipse(0, rimY, rx, Math.max(0.5, ry), 0, 0, Math.PI, false);
    ctx.closePath();
  };
  ctx.fillStyle = '#b8884a'; wall(); ctx.fill();
  ctx.save(); wall(); ctx.clip();
  const rowsN = Math.max(3, Math.round((-rimY + bry) / (w * 0.07)));
  ctx.lineCap = 'butt';
  for (let k = 0; k <= rowsN; k++) {
    const f = k / rowsN, yk = lerp(rimY, 0, f), rk = lerp(rx, bw, f), rr2 = Math.max(0.5, lerp(ry, bry, f));
    ctx.strokeStyle = k % 2 ? '#9a6c36' : '#c89a58'; ctx.lineWidth = (w * 0.07) * 0.95;
    ctx.beginPath(); ctx.ellipse(0, yk, rk, rr2, 0, 0, Math.PI); ctx.stroke();
    ctx.setLineDash([w * 0.045, w * 0.03]); ctx.lineDashOffset = (k % 2) * w * 0.037;
    ctx.strokeStyle = k % 2 ? 'rgba(236,196,128,0.55)' : 'rgba(110,72,34,0.45)'; ctx.lineWidth = w * 0.05;
    ctx.beginPath(); ctx.ellipse(0, yk, rk, rr2, 0, 0, Math.PI); ctx.stroke();
    ctx.setLineDash([]);
  }
  // round shading: darker at the sides, light from the upper left
  const gs = ctx.createLinearGradient(-rx, 0, rx, 0);
  gs.addColorStop(0, 'rgba(40,24,10,0.45)'); gs.addColorStop(0.3, 'rgba(255,236,200,0.12)'); gs.addColorStop(0.62, 'rgba(0,0,0,0)'); gs.addColorStop(1, 'rgba(40,24,10,0.55)');
  ctx.fillStyle = gs; ctx.fillRect(-rx * 1.1, rimY - ry, rx * 2.2, -rimY + ry + bry + 4);
  if (o.tint) { ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = rgba(o.tint[0], o.tint[1]); ctx.fillRect(-rx * 1.1, rimY - ry * 2, rx * 2.2, -rimY + ry * 2 + bry + 6); ctx.globalCompositeOperation = 'source-over'; }
  ctx.restore();
  // the rim: a rope ring, and two side loops
  ctx.strokeStyle = '#7a5428'; ctx.lineWidth = w * 0.06; ctx.beginPath(); ctx.ellipse(0, rimY, rx, Math.max(0.5, ry), 0, 0, TAU); ctx.stroke();
  ctx.strokeStyle = '#dcae68'; ctx.lineWidth = w * 0.03; ctx.beginPath(); ctx.ellipse(0, rimY - w * 0.008, rx, Math.max(0.5, ry), 0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
  ctx.strokeStyle = '#8a6030'; ctx.lineWidth = w * 0.035;
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * rx * 0.86, rimY - w * 0.02, w * 0.1, w * 0.12, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke(); }
  if (o.tint) {
    ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = rgba(o.tint[0], o.tint[1] * 0.8);
    ctx.beginPath(); ctx.ellipse(0, rimY, rx * 1.05, Math.max(1, ry) + w * 0.05, 0, 0, TAU); ctx.fill();
    for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * rx * 0.86, rimY - w * 0.06, w * 0.13, w * 0.1, 0, 0, TAU); ctx.fill(); }
    ctx.globalCompositeOperation = 'source-over';
  }
  ctx.restore();
}
// the fish's way in the sea (Part 1), still there: an open channel along ptf(u) (u 0 = shore .. 1 = far), drawn up to h; widths w0 (shore) .. w1
function channel(ctx, t, ptf, h, w0, w1, P, { foam = '#ffffff', alpha = 1 } = {}) {
  if (h <= 0.003 || alpha <= 0.003) return;
  ctx.save(); ctx.globalAlpha *= alpha;
  const N = 80, L = [], R = [], M = [];
  for (let i = 0; i <= N; i++) {
    const u = (i / N) * h, p = ptf(u), q = ptf(Math.min(1, u + 0.004)), r0 = ptf(Math.max(0, u - 0.004));
    const dx = q[0] - r0[0], dy = q[1] - r0[1], dl = Math.hypot(dx, dy) || 1, nx = -dy / dl, ny = dx / dl;
    const ww = lerp(w0, w1, Math.pow(u, 0.55)) * (i > N - 4 ? lerp(1, 0.35, (i - (N - 4)) / 4) : 1);
    L.push([p[0] + (nx * ww) / 2, p[1] + (ny * ww) / 2]); R.push([p[0] - (nx * ww) / 2, p[1] - (ny * ww) / 2]); M.push([p[0], p[1], ww]);
  }
  const polyF = (a, b, col) => { ctx.fillStyle = col; ctx.beginPath(); a.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); for (let i = b.length - 1; i >= 0; i--) ctx.lineTo(b[i][0], b[i][1]); ctx.closePath(); ctx.fill(); };
  // the two walls of standing water (lit) and the deep middle of the way
  const ML = M.map((p, i) => [lerp(p[0], L[i][0], 0.25), lerp(p[1], L[i][1], 0.25)]), MR = M.map((p, i) => [lerp(p[0], R[i][0], 0.25), lerp(p[1], R[i][1], 0.25)]);
  polyF(L, ML, K.mix(P.near, P.crest, 0.42));
  polyF(MR, R, K.mix(P.near, P.crest, 0.22));
  polyF(ML, MR, K.mix(P.near, '#041420', 0.55));
  // the lips of foam along both sides, with ripples running along them
  ctx.save(); ctx.lineCap = 'round';
  for (const [E, a] of [[L, 0.85], [R, 0.7]]) {
    ctx.strokeStyle = rgba(foam, a);
    for (let i = 0; i < E.length - 1; i++) { ctx.lineWidth = Math.max(0.8, M[i][2] * 0.16); ctx.beginPath(); ctx.moveTo(E[i][0], E[i][1]); ctx.lineTo(E[i + 1][0], E[i + 1][1]); ctx.stroke(); }
    for (let i = 0; i < E.length; i += 3) {
      const k = Math.sin(t * 5 - i * 0.6);
      if (k < 0.3) continue;
      ctx.fillStyle = rgba(foam, 0.6 * k); ctx.beginPath(); ctx.ellipse(E[i][0], E[i][1], M[i][2] * 0.22, M[i][2] * 0.08, 0, 0, TAU); ctx.fill();
    }
  }
  ctx.restore();
  ctx.restore();
}

// ================================================================== painting (setup; mk_p1's, the same film)
function catmull(pts, step = 10) {
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    const n = Math.max(2, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / step));
    for (let k = 0; k < n; k++) {
      const u = k / n, u2 = u * u, u3 = u2 * u;
      out.push([0, 1].map((j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * u + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * u2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * u3)));
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}
function paintHills(w, h, seed, c0, c1, { top = 0.3, amp = 0.55, cells = 5 } = {}) {
  const [c, x] = K.mk(w, h);
  const ry = (xx) => h * (top + amp * (1 - K.fbm1((xx / w) * cells, seed, 4, cells)));
  x.beginPath(); x.moveTo(0, h); for (let xx = 0; xx <= w; xx += 4) x.lineTo(xx, ry(xx)); x.lineTo(w, h); x.closePath();
  const g = x.createLinearGradient(0, h * top, 0, h); g.addColorStop(0, c0); g.addColorStop(1, c1);
  x.fillStyle = g; x.fill();
  x.save(); x.clip();
  for (let i = 0; i < 260; i++) {
    const cx = K.rnd(i, seed + 1) * w, cy = h * top + K.rnd(i, seed + 2) * h * (1 - top);
    for (const ox of [-w, 0, w]) K.dab(x, cx + ox, cy, 40 + K.rnd(i, seed + 3) * 120, 4 + K.rnd(i, seed + 4) * 8, 0, K.shade(K.mix(c0, c1, cy / h), (K.rnd(i, seed + 5) - 0.5) * 0.12), 0.3, i, 3);
  }
  x.restore();
  return c;
}
// the beach seen from the side (top = the tide line): wet band, dry sand, ripples, shells, pebbles, sea wrack
function paintSand() {
  const w = 1620, h = 1400, [c, x] = K.mk(w, h);
  const st = [[0, '#a08260'], [0.035, '#b4946c'], [0.075, '#d0b088'], [0.14, '#e4c89c'], [0.7, '#d6b080'], [1, '#c8a072']];
  const g = x.createLinearGradient(0, 0, 0, h); for (const [u, col] of st) g.addColorStop(u, col);
  x.fillStyle = g; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 1500; i++) {
    const cy = Math.pow(K.rnd(i, 3), 1.2) * h, cx = K.rnd(i, 4) * w, k = 0.4 + cy / h;
    const col = K.shade(K.stopsAt(st, cy / h + (K.rnd(i, 7) - 0.5) * 0.04), (K.rnd(i, 8) - 0.5) * 0.12);
    for (const ox of [-w, 0, w]) K.dab(x, cx + ox, cy, (30 + K.rnd(i, 5) * 140) * k, (3 + K.rnd(i, 6) * 9) * k, (K.rnd(i, 9) - 0.5) * 0.08, col, 0.18 + K.rnd(i, 10) * 0.3, i, 3);
  }
  x.lineCap = 'round';
  for (let i = 0; i < 170; i++) {
    const cy = 150 + K.rnd(i, 21) * (h - 160), cx = K.rnd(i, 22) * w, sc = 0.4 + cy / h, len = (40 + K.rnd(i, 23) * 120) * sc;
    x.strokeStyle = K.rnd(i, 24) < 0.5 ? 'rgba(255,240,215,0.38)' : 'rgba(120,90,60,0.22)'; x.lineWidth = 1.5 * sc + 1;
    for (const ox of [-w, 0, w]) { x.beginPath(); x.moveTo(cx + ox - len / 2, cy); x.quadraticCurveTo(cx + ox, cy - 6 * sc, cx + ox + len / 2, cy + 1); x.stroke(); }
  }
  for (let i = 0; i < 80; i++) {
    const cy = 60 + K.rnd(i, 31) * (h - 70), cx = K.rnd(i, 32) * w, sc = 0.5 + cy / h, r = (2 + K.rnd(i, 33) * 5) * sc;
    for (const ox of [-w, 0, w]) {
      if (K.rnd(i, 34) < 0.75) {
        x.fillStyle = K.mix('#8a7a68', '#d8ccb8', K.rnd(i, 35)); x.beginPath(); x.ellipse(cx + ox, cy, r * 1.4, r, K.rnd(i, 36), 0, TAU); x.fill();
        x.fillStyle = 'rgba(255,255,255,0.35)'; x.beginPath(); x.ellipse(cx + ox - r * 0.4, cy - r * 0.4, r * 0.5, r * 0.3, 0, 0, TAU); x.fill();
      } else {
        // a small shell (fan)
        x.fillStyle = K.mix('#f4e4d0', '#e8c0a8', K.rnd(i, 37));
        x.beginPath(); x.moveTo(cx + ox, cy + r); x.arc(cx + ox, cy + r, r * 2.2, Math.PI * 1.15, Math.PI * 1.85); x.closePath(); x.fill();
        x.strokeStyle = 'rgba(150,110,90,0.5)'; x.lineWidth = 1;
        for (let k = 0; k < 5; k++) { const a = Math.PI * (1.2 + k * 0.15); x.beginPath(); x.moveTo(cx + ox, cy + r); x.lineTo(cx + ox + Math.cos(a) * r * 2.1, cy + r + Math.sin(a) * r * 2.1); x.stroke(); }
      }
    }
  }
  // sea wrack along the tide line
  for (let i = 0; i < 22; i++) {
    const cx = K.rnd(i, 41) * w, cy = 40 + K.rnd(i, 42) * 50;
    x.strokeStyle = K.mix('#3a3a20', '#6a5a2a', K.rnd(i, 43)); x.lineWidth = 3;
    for (const ox of [-w, 0, w]) { x.beginPath(); x.moveTo(cx + ox - 30, cy); for (let k = 1; k <= 6; k++) x.lineTo(cx + ox - 30 + k * 10, cy + Math.sin(k * 1.9 + i) * 4); x.stroke(); }
  }
  return c;
}
// the great rock (base centre at (290, 468) of the canvas)
function paintRock() {
  const w = 580, h = 480, [c, x] = K.mk(w, h), cx = 290, base = 470;
  const P = [];
  for (let i = 0; i <= 90; i++) {
    const u = i / 90, a = Math.PI + u * Math.PI, n = 1 + 0.1 * (K.fbm1(u * 8, 17, 3) - 0.5) * 2;
    const ry = 440 * (1 - 0.28 * u) * Math.pow(Math.sin(Math.PI * Math.min(1, u * 1.08 + 0.02)) * 0.85 + 0.15, 0.3);
    P.push([cx + Math.cos(a) * 270 * n, base + Math.sin(a) * ry * n]);
  }
  const path = () => { x.beginPath(); P.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); x.lineTo(P[P.length - 1][0], base + 8); x.lineTo(P[0][0], base + 8); x.closePath(); };
  const g = x.createLinearGradient(60, 30, 470, 470);
  g.addColorStop(0, '#d2c0a2'); g.addColorStop(0.35, '#a89278'); g.addColorStop(0.7, '#7a6858'); g.addColorStop(1, '#4e4238');
  path(); x.fillStyle = g; x.fill();
  x.save(); path(); x.clip();
  for (let i = 0; i < 900; i++) {
    const px = K.rnd(i, 51) * w, py = K.rnd(i, 52) * h, l = 0.5 + 0.5 * (1 - (px + py) / (w + h));
    K.dab(x, px, py, 20 + K.rnd(i, 53) * 70, 4 + K.rnd(i, 54) * 9, -0.5 + (K.rnd(i, 55) - 0.5) * 0.6, K.mix('#5a4c40', '#e0d0b4', l + (K.rnd(i, 56) - 0.5) * 0.3), 0.25, i, 3);
  }
  // strata (gently tilted bands) and cracks
  x.lineCap = 'round';
  for (let k = 0; k < 9; k++) {
    const y0 = 90 + k * 44 + K.rnd(k, 61) * 16;
    x.strokeStyle = `rgba(60,46,36,${0.18 + K.rnd(k, 62) * 0.15})`; x.lineWidth = 2 + K.rnd(k, 63) * 3;
    x.beginPath(); x.moveTo(0, y0 + 30); for (let xx = 0; xx <= w; xx += 20) x.lineTo(xx, y0 + 30 - xx * 0.06 + 6 * Math.sin(xx / 47 + k)); x.stroke();
    x.strokeStyle = 'rgba(255,240,215,0.16)'; x.lineWidth = 1.5;
    x.beginPath(); x.moveTo(0, y0 + 26); for (let xx = 0; xx <= w; xx += 20) x.lineTo(xx, y0 + 26 - xx * 0.06 + 6 * Math.sin(xx / 47 + k)); x.stroke();
  }
  for (let k = 0; k < 6; k++) {
    let px = 80 + K.rnd(k, 71) * 420, py = 80 + K.rnd(k, 72) * 140;
    x.strokeStyle = 'rgba(40,30,24,0.55)'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(px, py);
    for (let j = 0; j < 7; j++) { px += (K.rnd(k * 9 + j, 73) - 0.5) * 34; py += 18 + K.rnd(k * 9 + j, 74) * 26; x.lineTo(px, py); }
    x.stroke();
  }
  // the wet foot: darker, weed and small shells
  const gw = x.createLinearGradient(0, base - 90, 0, base); gw.addColorStop(0, 'rgba(40,40,30,0)'); gw.addColorStop(0.5, 'rgba(40,44,32,0.5)'); gw.addColorStop(1, 'rgba(30,34,26,0.75)');
  x.fillStyle = gw; x.fillRect(0, base - 90, w, 100);
  for (let i = 0; i < 60; i++) { x.fillStyle = K.mix('#3a4630', '#5a6236', K.rnd(i, 81)); x.globalAlpha = 0.7; x.beginPath(); x.ellipse(K.rnd(i, 82) * w, base - 4 - Math.pow(K.rnd(i, 83), 2) * 30, 5 + K.rnd(i, 84) * 9, 2 + K.rnd(i, 85) * 3, 0, 0, TAU); x.fill(); }
  x.globalAlpha = 1;
  for (let i = 0; i < 40; i++) { x.fillStyle = 'rgba(230,220,200,0.45)'; x.beginPath(); x.arc(K.rnd(i, 86) * w, base - 16 - K.rnd(i, 87) * 60, 1.5 + K.rnd(i, 88) * 2, 0, TAU); x.fill(); }
  x.restore();
  // rim light on the upper left
  x.save(); x.strokeStyle = 'rgba(255,244,222,0.55)'; x.lineWidth = 5; x.lineJoin = 'round';
  x.beginPath(); P.slice(4, 50).forEach((p, i) => (i ? x.lineTo(p[0] + 2, p[1] + 3) : x.moveTo(p[0] + 2, p[1] + 3))); x.stroke(); x.restore();
  return c;
}
// dunes with crests: windward faces and slip faces (lit by the light from `light` = -1 left / +1 right). Returns {c, ridge}
function paintDunes({ w, h, seed, top, amp, n, light, lit, mid, shade, deep, rim = '#fff2d8' }) {
  const B = [];
  for (let i = 0; i < n; i++) B.push({ c: (i + 0.2 + 0.6 * K.rnd(i, seed)) * (w / n), wd: (0.8 + 0.45 * K.rnd(i, seed + 1)) * (w / n), ht: (0.5 + 0.5 * K.rnd(i, seed + 2)) * amp });
  const LEE = 0.34;
  const f = (d) => (d < -1 || d > LEE ? 0 : d < 0 ? Math.pow(1 + d, 1.6) : 1 - Math.pow(d / LEE, 1.15));
  const bump = (b, xx) => { let m = 0; for (const k of [-w, 0, w]) m = Math.max(m, b.ht * f((xx - b.c - k) / b.wd)); return m; };
  const ridge = (xx) => { xx = ((xx % w) + w) % w; let m = 0; for (const b of B) m = Math.max(m, bump(b, xx)); return top + amp - m + 8 * (K.fbm1((xx / w) * 7, seed + 5, 3, 7) - 0.5); };
  const [c, x] = K.mk(w, h);
  const path = () => { x.beginPath(); x.moveTo(0, h); for (let xx = 0; xx <= w; xx += 3) x.lineTo(xx, ridge(xx)); x.lineTo(w, h); x.closePath(); };
  const g = x.createLinearGradient(0, top, 0, h); g.addColorStop(0, light < 0 ? lit : mid); g.addColorStop(0.55, light < 0 ? K.mix(lit, deep, 0.4) : K.mix(mid, deep, 0.4)); g.addColorStop(1, deep);
  path(); x.fillStyle = g; x.fill();
  x.save(); path(); x.clip();
  for (const b of B) for (const k of [-w, 0, w]) {
    const cxp = b.c + k, cy = ridge(cxp), fxp = cxp + LEE * b.wd;
    x.beginPath(); x.moveTo(cxp, cy);
    for (let xx = cxp; xx <= fxp; xx += 3) x.lineTo(xx, ridge(xx));
    x.quadraticCurveTo(cxp + LEE * b.wd * 0.15, cy + b.ht * 1.05, cxp - 3, cy + 3); x.closePath();
    const gg = x.createLinearGradient(cxp, cy, cxp, cy + b.ht * 1.1);
    gg.addColorStop(0, light > 0 ? lit : shade); gg.addColorStop(1, light > 0 ? K.mix(lit, mid, 0.6) : K.mix(shade, deep, 0.5));
    x.fillStyle = gg; x.fill();
  }
  for (let i = 0; i < Math.round((w * h) / 1400); i++) {
    const px = K.rnd(i, seed + 11) * w, py = top + K.rnd(i, seed + 12) * (h - top);
    for (const ox of [-w, 0, w]) K.dab(x, px + ox, py, 30 + K.rnd(i, seed + 13) * 110, 3 + K.rnd(i, seed + 14) * 8, (K.rnd(i, seed + 15) - 0.5) * 0.2, K.rnd(i, seed + 16) < 0.5 ? '#fff4dc' : '#6a4a30', 0.08, i, 3);
  }
  // wind ripples on the faces
  x.lineCap = 'round';
  for (let i = 0; i < Math.round(w / 9); i++) {
    const px = K.rnd(i, seed + 21) * w, py = ridge(px) + 20 + K.rnd(i, seed + 22) * (h - top) * 0.6, l = 30 + K.rnd(i, seed + 23) * 70;
    x.strokeStyle = K.rnd(i, seed + 24) < 0.5 ? 'rgba(255,240,210,0.22)' : 'rgba(90,60,40,0.16)'; x.lineWidth = 2;
    for (const ox of [-w, 0, w]) { x.beginPath(); x.moveTo(px + ox - l / 2, py); x.quadraticCurveTo(px + ox, py - 5, px + ox + l / 2, py + 2); x.stroke(); }
  }
  x.restore();
  // the crest line catches the light
  x.save(); x.strokeStyle = rgba(rim, 0.5); x.lineWidth = 2.5; x.beginPath();
  for (let xx = 0; xx <= w; xx += 3) (xx ? x.lineTo(xx, ridge(xx) + 1.5) : x.moveTo(xx, ridge(xx) + 1.5)); x.stroke(); x.restore();
  return { c, ridge };
}
// the junction seen from above the sand spit (stage coords): the spit with the wet edges, grass, pebbles
const SA = { HY: 742, TIP: [618, 1022], ROCK: [652, 1052, 250] };
SA.LS = [[618, 1022], [566, 1042], [480, 1078], [372, 1128], [236, 1204], [80, 1302], [-100, 1428], [-320, 1600], [-620, 1860]];
SA.RS = [[618, 1022], [676, 1042], [772, 1082], [892, 1138], [1030, 1218], [1186, 1322], [1370, 1460], [1590, 1640], [1860, 1880]];
SA.persp = (y) => Math.max(0.02, (y - SA.HY) / (SA.TIP[1] - SA.HY));
SA.seamX = (y) => { const u = cl((y - SA.HY) / (SA.TIP[1] - SA.HY)); return 548 + (SA.TIP[0] - 548) * Math.pow(u, 1.25) + 5 * Math.sin((y - SA.HY) / 26) * u; };
SA.path = (u) => { const a = [560, 1045], b = [508, 880], e = [418, 749], v = 1 - u; return [v * v * a[0] + 2 * v * u * b[0] + u * u * e[0], v * v * a[1] + 2 * v * u * b[1] + u * u * e[1]]; };
function paintSpit() {
  const X0 = -360, Y0 = 1000, w = 1820, h = 980, [c, x] = K.mk(w, h);
  const L = SA.LSd, R = SA.RSd;
  x.translate(-X0, -Y0);
  const path = () => { x.beginPath(); for (let i = L.length - 1; i >= 0; i--) x.lineTo(L[i][0], L[i][1]); for (let i = 1; i < R.length; i++) x.lineTo(R[i][0], R[i][1]); x.lineTo(R[R.length - 1][0], 2000); x.lineTo(L[L.length - 1][0], 2000); x.closePath(); };
  const g = x.createLinearGradient(0, 1020, 0, 1960); g.addColorStop(0, '#e6cfa6'); g.addColorStop(0.4, '#e0c294'); g.addColorStop(1, '#c9a272');
  path(); x.fillStyle = g; x.fill();
  x.save(); path(); x.clip();
  for (let i = 0; i < 2600; i++) {
    const py = 1020 + Math.pow(K.rnd(i, 91), 1.1) * 960, px = X0 + K.rnd(i, 92) * w, s = SA.persp(py) * 0.4;
    K.dab(x, px, py, (30 + K.rnd(i, 93) * 110) * s, (3 + K.rnd(i, 94) * 9) * s, (K.rnd(i, 95) - 0.5) * 0.1, K.shade(K.mix('#e8d0a6', '#c9a272', (py - 1020) / 960), (K.rnd(i, 96) - 0.5) * 0.14), 0.3, i, 3);
  }
  x.lineCap = 'round';
  for (let i = 0; i < 260; i++) {
    const py = 1030 + Math.pow(K.rnd(i, 101), 1.3) * 930, px = X0 + K.rnd(i, 102) * w, s = SA.persp(py) * 0.4, l = (40 + K.rnd(i, 103) * 120) * s;
    x.strokeStyle = K.rnd(i, 104) < 0.5 ? 'rgba(255,242,218,0.4)' : 'rgba(120,90,60,0.22)'; x.lineWidth = 1 + 2 * s;
    x.beginPath(); x.moveTo(px - l / 2, py); x.quadraticCurveTo(px, py - 6 * s, px + l / 2, py + 1); x.stroke();
  }
  // wet sand along both shores
  for (const E of [L, R]) for (let i = 0; i < E.length - 1; i++) {
    const s = SA.persp(E[i][1]);
    x.strokeStyle = 'rgba(150,118,86,0.55)'; x.lineWidth = 16 * s; x.beginPath(); x.moveTo(E[i][0], E[i][1] + 5 * s); x.lineTo(E[i + 1][0], E[i + 1][1] + 5 * s); x.stroke();
    x.strokeStyle = 'rgba(120,94,70,0.5)'; x.lineWidth = 7 * s; x.beginPath(); x.moveTo(E[i][0], E[i][1] + 2 * s); x.lineTo(E[i + 1][0], E[i + 1][1] + 2 * s); x.stroke();
  }
  // pebbles and grass
  for (let i = 0; i < 120; i++) {
    const py = 1040 + Math.pow(K.rnd(i, 111), 0.8) * 900, px = X0 + K.rnd(i, 112) * w, s = SA.persp(py) * 0.4;
    x.fillStyle = K.mix('#8a7a68', '#d4c8b4', K.rnd(i, 113)); x.beginPath(); x.ellipse(px, py, (3 + K.rnd(i, 114) * 4) * s * 1.5, (2 + K.rnd(i, 115) * 3) * s, 0, 0, TAU); x.fill();
  }
  for (let j = 0; j < 26; j++) {
    const py = 1420 + K.rnd(j, 121) * 520, px = X0 + 100 + K.rnd(j, 122) * (w - 200), s = SA.persp(py) * 0.4, hh = (40 + K.rnd(j, 123) * 60) * s;
    if (Math.abs(px - 560) < 150 && py < 1600) continue;
    for (let k = 0; k < 9; k++) {
      x.strokeStyle = k % 3 ? '#7f8a4c' : '#b0a862'; x.lineWidth = 2.5 * s;
      const lean = (k - 4) * 0.12; x.beginPath(); x.moveTo(px + (k - 4) * 4 * s, py); x.quadraticCurveTo(px + (k - 4) * 4 * s + lean * hh * 0.3, py - hh * 0.6, px + (k - 4) * 4 * s + lean * hh, py - hh); x.stroke();
    }
  }
  x.restore();
  return { c, x0: X0, y0: Y0 };
}
// the beach seen along its length (perspective, for the look back): sand left of the shore line, ripples converging
const SF = { HY: 812, VP: [540, 812] };
SF.shoreX = (y) => SF.VP[0] + 40 + (y - SF.HY) * 1.3;
function paintSandF() {
  const [c, x] = K.mk(W, H - SF.HY);
  const g = x.createLinearGradient(0, 0, 0, H - SF.HY); g.addColorStop(0, '#d8c09a'); g.addColorStop(0.15, '#e2c69c'); g.addColorStop(1, '#cfa676');
  x.fillStyle = g; x.fillRect(0, 0, W, H - SF.HY);
  for (let i = 0; i < 1800; i++) {
    const v = Math.pow(K.rnd(i, 151), 1.4), py = v * (H - SF.HY), s = 0.08 + v * 1.4, px = K.rnd(i, 152) * W;
    K.dab(x, px, py, (40 + K.rnd(i, 153) * 120) * s, (3 + K.rnd(i, 154) * 8) * s, (K.rnd(i, 155) - 0.5) * 0.1, K.shade(K.mix('#e2c69c', '#c9a070', v), (K.rnd(i, 156) - 0.5) * 0.14), 0.28, i, 3);
  }
  x.lineCap = 'round';
  for (let i = 0; i < 160; i++) {
    const v = Math.pow(K.rnd(i, 161), 1.5), py = v * (H - SF.HY) + 4, s = 0.1 + v * 1.3, px = K.rnd(i, 162) * W, l = (50 + K.rnd(i, 163) * 110) * s;
    x.strokeStyle = K.rnd(i, 164) < 0.5 ? 'rgba(255,240,215,0.4)' : 'rgba(120,90,60,0.2)'; x.lineWidth = 1 + 2 * s;
    x.beginPath(); x.moveTo(px - l / 2, py); x.quadraticCurveTo(px, py - 5 * s, px + l / 2, py); x.stroke();
  }
  return c;
}
function paint() {
  // the skies of mk_p1 (same seeds), only the times of day this part uses
  A.sky = {};
  let sd = 3;
  for (const n in SKYP) {
    const P = SKYP[n];
    sd += 7;
    if (!['day', 'gold', 'sunset'].includes(n)) continue;
    A.sky[n] = K.paintSky({ w: 1620, h: 1400, stops: P.stops, seed: sd, paint: 1, dabs: 1, jitter: 0.06, vary: 0.08,
      clouds: { y0: P.cl.y0, y1: P.cl.y1, cover: P.cl.cover, col: P.cl.col, lit: P.cl.lit, litBottom: P.cl.litBottom, sx: 520, sy: 90, alpha: 0.9 } });
  }
  A.hills = paintHills(1620, 120, 11, '#9aa2bc', '#b8b6c6', { top: 0.35, amp: 0.5 });
  A.mtn = paintHills(1620, 330, 23, '#9893b8', '#c4b2b2', { top: 0.2, amp: 0.6, cells: 4 });
  A.sand = paintSand();
  A.rock = paintRock();
  SA.LSd = catmull(SA.LS, 12); SA.RSd = catmull(SA.RS, 12);
  // normals towards the sea (upwards) for the wash along the spit
  for (const E of [SA.LSd, SA.RSd]) E.forEach((p, i) => { const a = E[Math.max(0, i - 1)], b = E[Math.min(E.length - 1, i + 1)]; let nx = -(b[1] - a[1]), ny = b[0] - a[0]; const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l; if (ny > 0) { nx = -nx; ny = -ny; } p[2] = nx; p[3] = ny; });
  A.spit = paintSpit();
  const dun = (o) => ({ L: paintDunes({ ...o, light: -1 }), R: paintDunes({ ...o, light: 1 }) });
  A.dF = dun({ w: 1620, h: 420, seed: 201, top: 70, amp: 70, n: 5, lit: '#f2d4a8', mid: '#d8ae88', shade: '#a88074', deep: '#cba88c' });
  A.dM = dun({ w: 1620, h: 760, seed: 211, top: 100, amp: 110, n: 4, lit: '#fad49a', mid: '#dea26c', shade: '#9a6446', deep: '#b8845c' });
  A.sandF = paintSandF();
}

// ================================================================== the sets (mk_p1's; each draws the whole frame)
// ---------- the coast from the side: sky, the sea behind, the beach where they walk, grass in front
const SD = { HY: 790, WL: 1018, GM: 1112, GY: 1130 };
function coastSet(ctx, t, c, v, o = {}) {
  const P = pal(v), cS = par(c, 0.12), hy = pt(cS, 0, SD.HY)[1], wl = pt(c, 0, SD.WL)[1], ox = (c.fx - 540) * c.z;
  reset(ctx);
  skyV(ctx, v, { y: hy + 110 - 1400, drift: ox * 0.03 + t * (o.skyDrift ?? 5) });
  nightSky(ctx, t, v, hy, o.moon || {});
  if (o.sky) o.sky(ctx, hy, P);
  { const ch = par(c, 0.05); ctx.save(); setCam(ctx, ch); tile(ctx, A.hills, v, -400, SD.HY - A.hills.height + 6, ch); ctx.restore(); }
  if (o.farRock) o.farRock(ctx, hy, P);
  hazeBand(ctx, hy, 34, P.A.haze, 0.5);
  gulls(ctx, t, { n: 4, y: hy - 420, seed: 9, ox: ox * 0.25, a: 0.5 * (1 - wOf(v, 'night')), col: '#3e4258' });
  sea(ctx, t, P.A, { hy, y1: wl + 40, ox, zs: c.z, seed: 5, rows: 20 });
  if (o.sea) o.sea(ctx, P, hy, wl);
  ctx.save(); setCam(ctx, c); tile(ctx, A.sand, v, 0, SD.WL - 12, c); ctx.restore();
  wash(ctx, t, { y0: wl, P: P.A, foam: P.fx.foam, amp: 20 * c.z, ox, z: c.z, per: o.washPer ?? 4.4 });
  if (o.prints) { ctx.save(); setCam(ctx, c); o.prints(ctx, P); ctx.restore(); }
  if (o.figs) o.figs(ctx, P);
  tufts(ctx, t, par(c, 1.35), v, { y: 1330, seed: 41 });
  if (o.after) o.after(ctx, P);
  reset(ctx);
}
// ---------- the junction from above the spit: the two seas, their seam, the spit, the rock
function junctionSet(ctx, t, c, v, o = {}) {
  const P = pal(v), hy = pt(c, 0, SA.HY)[1], zs = c.z;
  reset(ctx);
  const sh = 1400 * Math.max(1, (1 + c.z) / 2);
  skyV(ctx, v, { y: hy + 90 * zs - sh, h: sh, drift: t * 4 + (c.fx - 540) * 0.05 });
  nightSky(ctx, t, v, hy);
  if (o.sky) o.sky(ctx, hy, P);
  ctx.save(); setCam(ctx, c);
  ctx.fillStyle = K.mix(P.A.haze, '#6c6c90', 0.4);
  ctx.beginPath(); ctx.moveTo(-700, SA.HY + 1); ctx.lineTo(-700, SA.HY - 22); ctx.quadraticCurveTo(-240, SA.HY - 40, 120, SA.HY - 16); ctx.quadraticCurveTo(250, SA.HY - 6, 330, SA.HY + 1); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.mix(P.B.haze, '#6c6c90', 0.35);
  ctx.beginPath(); ctx.moveTo(1800, SA.HY + 1); ctx.lineTo(1800, SA.HY - 28); ctx.quadraticCurveTo(1240, SA.HY - 38, 930, SA.HY - 13); ctx.quadraticCurveTo(840, SA.HY - 5, 770, SA.HY + 1); ctx.closePath(); ctx.fill();
  ctx.restore();
  // the two seas, each clipped to its side of the seam
  const y1 = pt(c, 0, 2000)[1], seamPts = [];
  for (let i = 0; i <= 40; i++) { const y = SA.HY + (SA.TIP[1] - SA.HY) * Math.pow(i / 40, 1.3); seamPts.push([SA.seamX(y), y]); }
  const polyA = [[-1400, SA.HY - 2], [seamPts[0][0], SA.HY - 2], ...seamPts, ...SA.LSd, [-1400, 2100]];
  const polyB = [[seamPts[0][0], SA.HY - 2], [2400, SA.HY - 2], [2400, 2100], ...SA.RSd.slice().reverse(), ...seamPts.slice().reverse()];
  for (const [poly, PP, seed] of [[polyA, P.A, 5], [polyB, P.B, 9]]) {
    ctx.save(); setCam(ctx, c); ctx.beginPath(); poly.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.clip();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    sea(ctx, t, PP, { hy, y1, gy1: pt(c, 0, 1240)[1], drift: 14, ox: (c.fx - 540) * c.z, zs: zs * 0.85, rows: 32, seed, crestA: 1.25 });
    ctx.restore();
  }
  hazeBand(ctx, hy, 30 * zs, P.A.haze, 0.45);
  ctx.save(); setCam(ctx, c);
  seamFoam(ctx, t, seamPts, P);
  if (o.path) channel(ctx, t, SA.path, o.path, 64, 3, P.A, { foam: P.fx.foam, alpha: o.pathA ?? 1 });
  dv(ctx, A.spit.c, v, A.spit.x0, A.spit.y0);
  spitWash(ctx, t, P);
  if (o.before) o.before(ctx, P);
  const [rx, ry, rw] = SA.ROCK;
  dv(ctx, A.rock, v, rx - rw / 2, ry - (A.rock.height * rw) / A.rock.width, rw, (A.rock.height * rw) / A.rock.width);
  ctx.restore();
  if (o.figs) o.figs(ctx, P);
  if (o.fg) o.fg(ctx, P);
  gulls(ctx, t, { n: 4, y: hy - 330 * zs, seed: 13, sc: 0.8 * zs, ox: (c.fx - 540) * 0.3, a: 0.5 * (1 - wOf(v, 'night')), col: '#3e4258' });
  reset(ctx);
}
function seamFoam(ctx, t, pts, P) {
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < pts.length - 1; i++) {
    const s = SA.persp(pts[i][1]);
    ctx.strokeStyle = rgba(P.fx.foam, 0.28); ctx.lineWidth = 1 + 7 * s; ctx.beginPath(); ctx.moveTo(pts[i][0], pts[i][1]); ctx.lineTo(pts[i + 1][0], pts[i + 1][1]); ctx.stroke();
    ctx.strokeStyle = rgba(P.fx.foam, 0.55); ctx.lineWidth = 0.6 + 2.2 * s; ctx.beginPath(); ctx.moveTo(pts[i][0], pts[i][1]); ctx.lineTo(pts[i + 1][0], pts[i + 1][1]); ctx.stroke();
  }
  // foam bits drifting along the seam
  for (let j = 0; j < 70; j++) {
    const u = (K.rnd(j, 171) + t * (0.01 + 0.01 * K.rnd(j, 172))) % 1, y = SA.HY + (SA.TIP[1] - SA.HY) * Math.pow(u, 1.3), s = SA.persp(y);
    const x = SA.seamX(y) + (K.rnd(j, 173) - 0.5) * 16 * s + Math.sin(t * 1.3 + j) * 3 * s, fl = 0.5 + 0.5 * Math.sin(t * 2 + j * 1.7);
    ctx.fillStyle = rgba(P.fx.foam, 0.65 * fl); ctx.beginPath(); ctx.ellipse(x, y, (2 + 4 * K.rnd(j, 174)) * s + 0.6, (0.8 + 1.2 * K.rnd(j, 175)) * s + 0.3, 0, 0, TAU); ctx.fill();
  }
  ctx.restore();
}
function spitWash(ctx, t, P) {
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const [E, ph, PP] of [[SA.LSd, 0, P.A], [SA.RSd, 1.7, P.B]]) {
    const o1 = [], o2 = [];
    E.forEach((p, i) => {
      const s = SA.persp(p[1]), w = 0.5 + 0.5 * Math.sin(t * 1.4 - i * 0.12 + ph), d = (3 + 7 * w) * s;
      o1.push([p[0] - p[2] * d * 0.2, p[1] - p[3] * d * 0.2]); o2.push([p[0] + p[2] * d, p[1] + p[3] * d, s]);
    });
    ctx.fillStyle = rgba(PP.near, 0.35); ctx.beginPath(); o1.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); for (let i = o2.length - 1; i >= 0; i--) ctx.lineTo(o2[i][0], o2[i][1]); ctx.closePath(); ctx.fill();
    for (let i = 0; i < o2.length - 1; i++) { ctx.strokeStyle = rgba(P.fx.foam, 0.8); ctx.lineWidth = 0.8 + 2.4 * o2[i][2]; ctx.beginPath(); ctx.moveTo(o2[i][0], o2[i][1]); ctx.lineTo(o2[i + 1][0], o2[i + 1][1]); ctx.stroke(); }
    E.forEach((p, i) => {
      if (i % 2) return;
      const s = SA.persp(p[1]), w = 0.5 + 0.5 * Math.sin(t * 1.4 - i * 0.12 + ph + 2.4), d = (12 + 12 * w) * s;
      ctx.strokeStyle = rgba(P.fx.foam, 0.3); ctx.lineWidth = 0.6 + 1.6 * s;
      const q = E[Math.min(E.length - 1, i + 2)]; ctx.beginPath(); ctx.moveTo(p[0] + p[2] * d, p[1] + p[3] * d); ctx.lineTo(q[0] + p[2] * d, q[1] + p[3] * d); ctx.stroke();
    });
  }
  ctx.restore();
}
// a light figure on the spit (stage x, y; size from the perspective)
function onSpit(ctx, c, who, x, y, t, o = {}) {
  const [X, Y] = pt(c, x, y);
  drop(ctx, who, X, Y, 0.3 * SA.persp(y) * c.z * (o.k ?? 1), t, o);
}
// ---------- the rock from the side: the two seas behind (seam to the horizon), the beach, the rock on the right
const SB = { HY: 772, WL: 1032, GY: 1138, ROCK: [930, 1100, 540] };
SB.seamX = (y) => 470 + 170 * Math.pow(cl((y - SB.HY) / (SB.WL + 8 - SB.HY)), 1.2);
SB.path = (u) => { const a = [372, 1036], b = [344, 880], e = [300, 775], v = 1 - u; return [v * v * a[0] + 2 * v * u * b[0] + u * u * e[0], v * v * a[1] + 2 * v * u * b[1] + u * u * e[1]]; };
function rockSet(ctx, t, c, v, o = {}) {
  const P = pal(v), cS = par(c, 0.12), hy = pt(cS, 0, SB.HY)[1], wl = pt(c, 0, SB.WL)[1], ox = (c.fx - 540) * c.z;
  reset(ctx);
  skyV(ctx, v, { y: hy + 110 - 1400, drift: ox * 0.03 + t * 5 });
  nightSky(ctx, t, v, hy);
  { const ch = par(c, 0.05); ctx.save(); setCam(ctx, ch); tile(ctx, A.hills, v, -1200, SB.HY - A.hills.height + 6, ch); ctx.restore(); }
  // the two seas (the seam runs from the horizon to the foot of the rock); stage coords for the clip, horizon from cS
  const sy = (Y) => pt(c, 0, Y)[1];
  const seam = []; for (let i = 0; i <= 24; i++) { const Y = SB.HY + (SB.WL + 8 - SB.HY) * (i / 24); seam.push([SB.seamX(Y), Y]); }
  const toS = (p) => [pt(c, p[0], p[1])[0], lerp(hy, sy(p[1]), (p[1] - SB.HY) / (SB.WL + 8 - SB.HY))];
  const seamS = seam.map(toS);
  const yb = wl + 50;
  for (const [poly, PP, seed] of [[[[-60, hy - 2], seamS[0], ...seamS, [seamS[seamS.length - 1][0], yb], [-60, yb]], P.A, 5], [[seamS[0], [W + 60, hy - 2], [W + 60, yb], [seamS[seamS.length - 1][0], yb], ...seamS.slice().reverse()], P.B, 9]]) {
    ctx.save(); ctx.beginPath(); poly.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.clip();
    sea(ctx, t, PP, { hy, y1: yb, ox, zs: c.z, seed, rows: 20 });
    ctx.restore();
  }
  hazeBand(ctx, hy, 30, P.A.haze, 0.5);
  gulls(ctx, t, { n: 3, y: hy - 430, seed: 17, ox: ox * 0.25, a: 0.45 * (1 - wOf(v, 'night')), col: '#3e4258' });
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < seamS.length - 1; i++) {
    const u = i / seamS.length;
    ctx.strokeStyle = rgba(P.fx.foam, 0.3); ctx.lineWidth = (1 + 9 * u) * c.z; ctx.beginPath(); ctx.moveTo(...seamS[i]); ctx.lineTo(...seamS[i + 1]); ctx.stroke();
    ctx.strokeStyle = rgba(P.fx.foam, 0.6); ctx.lineWidth = (0.6 + 3 * u) * c.z; ctx.beginPath(); ctx.moveTo(...seamS[i]); ctx.lineTo(...seamS[i + 1]); ctx.stroke();
  }
  for (let j = 0; j < 40; j++) {
    const u = (K.rnd(j, 181) + t * 0.02 * (1 + K.rnd(j, 182))) % 1, k = Math.floor(u * (seamS.length - 1)), p = seamS[k], s = (0.2 + u) * c.z;
    ctx.fillStyle = rgba(P.fx.foam, 0.6 * (0.5 + 0.5 * Math.sin(t * 2 + j))); ctx.beginPath(); ctx.ellipse(p[0] + (K.rnd(j, 183) - 0.5) * 22 * s + Math.sin(t + j) * 4 * s, p[1], 5 * s + 1, 1.6 * s + 0.4, 0, 0, TAU); ctx.fill();
  }
  ctx.restore();
  if (o.path) {
    ctx.save();
    const pS = (u) => toS(SB.path(u));
    channel(ctx, t, pS, o.path, 70 * c.z, 3, P.A, { foam: P.fx.foam, alpha: o.pathA ?? 1 });
    ctx.restore();
  }
  ctx.save(); setCam(ctx, c); tile(ctx, A.sand, v, 0, SB.WL - 12, c); ctx.restore();
  wash(ctx, t, { y0: wl, P: P.A, foam: P.fx.foam, amp: 18 * c.z, ox, z: c.z, per: 4.6, ph: 1 });
  if (o.prints) { ctx.save(); setCam(ctx, c); o.prints(ctx, P); ctx.restore(); }
  if (o.behind) o.behind(ctx, P);
  { const [rx, ry, rw] = SB.ROCK, rh = (A.rock.height * rw) / A.rock.width; ctx.save(); setCam(ctx, c);
    ctx.fillStyle = 'rgba(30,24,20,0.28)'; ctx.beginPath(); ctx.ellipse(rx - 40, ry + 6, rw * 0.6, 26, 0, 0, TAU); ctx.fill();
    dv(ctx, A.rock, v, rx - rw / 2, ry - rh, rw, rh); ctx.restore(); }
  if (o.figs) o.figs(ctx, P);
  tufts(ctx, t, par(c, 1.35), v, { y: 1330, seed: 47 });
  reset(ctx);
}
// ---------- the dunes (time-lapse and the crest at night)
const SE = { mtn: 600, dF: 780, dM: 850, dN: 930 };
function duneLayer(ctx, L, v, lightU, x0, y, c) {
  tile(ctx, L.L.c, v, x0, y, c);
  if (lightU > 0.003) { ctx.save(); ctx.globalAlpha = lightU; tile(ctx, L.R.c, v, x0, y, c); ctx.restore(); }
}
function duneSet(ctx, t, c, v, o = {}) {
  const P = pal(v), lu = o.light ?? 1;
  reset(ctx);
  const hy = pt(par(c, 0.1), 0, 880)[1];
  skyV(ctx, v, { y: hy + 200 - 1400, drift: o.skyDrift ?? t * 6 });
  nightSky(ctx, t, v, hy, o.moon || {});
  if (o.sky) o.sky(ctx, hy, P);
  const layers = [['mtn', 0.05], ['dF', 0.2], ['dM', 0.45], ['dN', 1]];
  for (const [n, p] of layers) {
    if (o.skip && o.skip.includes(n)) continue;
    const cp = par(c, p); ctx.save(); setCam(ctx, cp);
    if (n === 'mtn') tile(ctx, A.mtn, v, -300, SE.mtn, cp);
    else duneLayer(ctx, A[n], v, lu, -200, SE[n], cp);
    if (n === 'dF') hazeBand(ctx, SE.dF + 90, 60, P.A.haze, 0.25);
    if (o.on && o.on[n]) o.on[n](ctx, cp, P);
    ctx.restore();
  }
  if (o.cloudSh) o.cloudSh(ctx);
  reset(ctx);
}
const ridgeAt = (n, x) => SE[n] + A[n].L.ridge(x + 200);

// ---------- the reverse angle: looking inland from the water's edge (far hills, dunes), the dry beach in front
const SL = { GY: 1150, top: 1078 };
function landSet(ctx, t, c, v, o = {}) {
  duneSet(ctx, t, c, v, {
    light: 0.65, skyDrift: t * 6 + (c.fx - 540) * 0.04, skip: ['dN'],
    on: {
      dM: (x, cp) => {
        // sand blown off the crests by the wind
        for (let j = 0; j < 9; j++) {
          const span = 1700, px0 = ((j * 233 + t * 26) % span + span) % span - 260, age = ((t * 0.6 + K.rnd(j, 301)) % 1);
          const py = ridgeAt('dM', px0) + 6;
          K.puff(x, px0 + age * 120, py - 8 - age * 26, 26 + age * 60, '#f6dcb4', 0.3 * Math.sin(Math.PI * age), j, age);
        }
      },
    },
    cloudSh: (x) => {
      const P = pal(v);
      // the dry beach from the foot of the dunes down to the lens
      x.save(); setCam(x, c); x.beginPath(); x.rect(-3000, SL.top, 7000, 2400); x.clip();
      tile(x, A.sand, v, 0, SL.top - 230, c);
      x.restore();
      hazeBand(x, pt(c, 0, SL.top)[1], 16 * c.z, K.mix(P.A.haze, '#e2c69c', 0.5), 0.55);
      tufts(x, t, c, v, { y: SL.top - 6, seed: 61, gap: 260, sc: 0.85, dark: 0.3 });
      gulls(x, t, { n: 3, y: 260, seed: 19, ox: (c.fx - 540) * 0.3, a: 0.42, col: '#4a3e50' });
      if (o.figs) o.figs(x, P);
    },
  });
}
// ---------- the beach along its length, looking where they go (the sea on the left of the shore line)
SF.shoreL = (y) => SF.VP[0] - 40 - (y - SF.HY) * 1.3;
const depth = (Z) => SF.HY + 700 / Z, latX = (lat, Z) => SF.VP[0] + (lat * 640) / Z;

// dark grass framing the two bottom corners, close to the lens
function cornerGrass(ctx, t, { col = '#4e4a30', col2 = '#7a6e3e', y = 1950, n = 12, h = 220 } = {}) {
  ctx.save(); ctx.lineCap = 'round';
  for (const [bx, by, sd, dir] of [[-10, y, 71, 1], [1090, y + 10, 72, -1]]) {
    for (let k = 0; k < n; k++) {
      const l = h + K.rnd(k, sd) * h, lean = dir * (0.2 + 0.5 * K.rnd(k, sd + 1)) + 0.06 * Math.sin(t * 1.2 + k * 0.7 + sd), dx = (k - 6) * 9;
      blade(ctx, bx + dx, by, bx + dx + lean * l * 0.3, by - l * 0.6, bx + dx + lean * l, by - l, 7 + K.rnd(k, sd + 2) * 7, k % 3 ? col : col2);
    }
  }
  ctx.restore();
}

// ================================================================== Part 2: places, light, speech
// stage x on the rock set (side view): Yusha' waits a little apart, Musa stops, then comes forward; al-Khidr by the rock
const RS = { y: 300, m0: 470, m: 535, k: 690, gy: SB.GY + 4 };
// on the spit of the junction: al-Khidr by the rock, Musa before him, Yusha' a little apart
const JN = { k: [592, 1066], m: [528, 1081], y: [452, 1116] };
// the light of the day: late morning -> late afternoon (during the recitation) -> sunset (the walk along the coast)
function sunV(t) {
  const g = kf(t, [[0, 0.5], [T.tl[2].start, 0.58], [T.tl[2].end, 1], [T.c70[2], 1.05], [T.dur, 1.62]]);
  return g < 1 ? { a: 'day', b: 'gold', u: g } : { a: 'gold', b: 'sunset', u: Math.min(1, g - 1) };
}
// how much a speaker's own light swells now: on each recited word of his verses, or softly through a narrated speech [a, b]
function onWords(t, qs) {
  let e = 0;
  for (const q of qs) {
    if (t < q.start - 0.3 || t > q.end + 0.5) continue;
    for (const w of q.words) e = Math.max(e, hump(t, w.s - 0.06, w.s + 0.12, Math.max(w.s + 0.12, w.e - 0.06), Math.max(w.s + 0.13, w.e) + 0.3));
  }
  return e;
}
const onSpeech = (t, a, b) => hump(t, a - 0.2, a + 0.4, b - 0.4, b + 0.3) * (0.55 + 0.25 * Math.sin(t * 4.1) + 0.2 * Math.sin(t * 7.3 + 1));
const spM = (t) => Math.max(onSpeech(t, T.c66[1], T.n2.end) * 0.75, onWords(t, [T.q3]));
const spK = (t) => Math.max(onWords(t, [T.q1, T.q2]), onSpeech(t, T.c70[1], T.n3.end) * 0.7);
// al-Khidr turns to Musa when he greets him; later a small nod when he agrees
function kOpt(t, s) {
  const tu = pr(t, T.a1 - 0.3, T.a1 + 0.3), nod = hump(t, T.c70[0] + 0.15, T.c70[0] + 0.45, T.c70[0] + 0.55, T.c70[0] + 0.95);
  return { sx: 1 - 0.5 * Math.sin(Math.PI * tu), lift: 14 * s * Math.sin(Math.PI * tu) - 9 * s * nod, lean: -0.035 * tu - 0.11 * nod, speak: spK(t) };
}
// Musa: a small bow when he greets him, then he leans a little towards him as he asks
function mOpt(t, s) {
  const bow = hump(t, T.a1 + 0.05, T.a1 + 0.4, T.a1 + 0.6, T.a1 + 1.05);
  return { lean: 0.17 * bow + 0.05 * ss(t, T.c66[1], T.c66[1] + 0.6), lift: -10 * s * bow, speak: spM(t) };
}
// the arrival at the rock (one walk for the walk / find / greet shots)
function arrival(t) {
  const tm = T.khidr + 1.55, ty = T.khidr + 1.85;
  const mA = walker(t, { t0: 0, t1: tm, x0: arriveX0(RS.m0, 150, 0, tm, 0.5), v: 150, step: 80, r: 0.5 });
  const y = walker(t, { t0: 0.27, t1: ty, x0: arriveX0(RS.y, 150, 0.27, ty, 0.5), v: 150, step: 80, r: 0.5 });
  // then Musa comes forward to al-Khidr, slowly (a respectful approach)
  const ap = walker(t, { t0: T.a0, t1: T.a1, x0: RS.m0, v: (RS.m - RS.m0) / (T.a1 - T.a0 - 0.35), step: 40, r: 0.35 });
  return { mA, ap, m: t < T.a0 ? mA : ap, y, tm, ty };
}
function arrivalPrints(x, P, Ar) {
  printsOf(x, Ar.y, SB.GY, 0.92, P, { kFrom: -60 });
  printsOf(x, Ar.mA, SB.GY + 6, 0.96, P, { kFrom: -60 });
  if (Ar.ap.d > 1) printsOf(x, Ar.ap, SB.GY + 6, 0.96, P, { kFrom: 0 });
}
// the three at the rock in the side view (Musa may be walking in)
function rockFigs(x, c, t, Ar, { k = true, y = true, m = true } = {}) {
  const s = 0.96 * c.z;
  if (k) drop(x, 'K', ...pt(c, RS.k, RS.gy), s, t, kOpt(t, s));
  if (y) drop(x, 'Y', ...pt(c, Ar.y.x, SB.GY), 0.92 * c.z, t, { ph: Ar.y.hop > 0 ? Ar.y.ph : null, hop: Ar.y.hop, dir: 1, basket: { w: 52 } });
  if (m) drop(x, 'M', ...pt(c, Ar.m.x, SB.GY + 6), s, t, { ...mOpt(t, s), ph: Ar.m.hop > 0 ? Ar.m.ph : null, hop: Ar.m.hop * (t < T.a0 ? 1 : 0.5), dir: 1 });
}
const ROCKO = { path: 1, pathA: 0.42 }, ROCKS = { path: 1, pathA: 0.26 };   // the junction view / the side view

// ================================================================== the shots
// cover: the junction in the warm light of the day; al-Khidr waits by the rock, the two come up the spit (title over the sky)
const CV = { m: [540, 1238], y: [690, 1276], v: 14, step: 7.7 };
function sCover(ctx, t) {
  const c = camK(t, [[0, C(606, 1078, 1.5, 540, 1160)], [4.6, C(604, 1072, 1.6, 540, 1160)]]);
  junctionSet(ctx, t, c, sunV(t), {
    ...ROCKO,
    sky: (x, hy) => K.glow(x, 300, hy + 6, 380, '#ffe0a8', 0.2, 'lighter', 0.3),
    before: (x, P) => {
      // their footprints up the spit, fixed in the sand, from the bottom of the frame to where they are
      for (const [p0, s0] of [[CV.m, 1], [CV.y, 0.95]]) {
        const yw = p0[1] - CV.v * t;
        for (let k = -80; k < 8; k++) {
          const y = p0[1] - k * CV.step;
          if (y < yw + 5 || y > 1720) continue;
          print(x, p0[0] + (k % 2 ? 6 : -6) * SA.persp(y) * 0.3, y, SA.persp(y) * 0.3 * s0, 1, P);
        }
      }
    },
    figs: (x) => {
      onSpit(x, c, 'K', ...JN.k, t, {});
      onSpit(x, c, 'M', CV.m[0], CV.m[1] - CV.v * t, t, { ph: (t + 3) / 0.55 + 0.5, hop: 0.7 });
      onSpit(x, c, 'Y', CV.y[0], CV.y[1] - CV.v * t, t, { ph: (t + 3) / 0.55, hop: 0.7, basket: { w: 48 } });
    },
    fg: () => cornerGrass(ctx, t),
  });
}
// 18:65 «فوجدا هناك عبدا صالحا من عبادنا»: along the beach towards the rock; the camera tracks with them
function sWalk(ctx, t) {
  const Ar = arrival(t);
  const c = C(Ar.m.x + 70, 1030, 1.12, 540, 960);
  rockSet(ctx, t, c, sunV(t), { ...ROCKS, prints: (x, P) => arrivalPrints(x, P, Ar), figs: (x) => rockFigs(x, c, t, Ar) });
}
// «هو الخضر»: whip pan right: al-Khidr by the rock; the two come into frame and stop; pull back to the three
function sFind(ctx, t) {
  const t0 = T.khidr - 0.15, Ar = arrival(t);
  const c = camK(t, [[t0 - 0.3, C(700, 1046, 1.52, 540, 960)], [Ar.tm - 0.5, C(694, 1050, 1.62, 540, 960)], [Ar.ty + 0.45, C(566, 1052, 1.25, 540, 960)]]);
  rockSet(ctx, t, c, sunV(t), { ...ROCKS, prints: (x, P) => arrivalPrints(x, P, Ar), figs: (x) => rockFigs(x, c, t, Ar) });
}
// 18:66 «فسلم عليه موسى»: Musa comes forward slowly, a small bow; al-Khidr turns to him; Yusha' waits a little apart
function sGreet(ctx, t) {
  const t0 = T.tl[1].start, Ar = arrival(t);
  const c = camK(t, [[t0 - 0.4, C(566, 1052, 1.25, 540, 960)], [T.c66[2], C(600, 1060, 1.4, 540, 960)]]);
  rockSet(ctx, t, c, sunV(t), { ...ROCKS, prints: (x, P) => arrivalPrints(x, P, Ar), figs: (x) => rockFigs(x, c, t, Ar) });
}
// «أتأذن لي أن أتبعك»: closer, low two-shot (the rock behind al-Khidr); Musa leans towards him
function sAsk(ctx, t) {
  const t0 = T.c66[2] - 0.1, Ar = arrival(t);
  const c = camK(t, [[t0, C(612, 1082, 1.72, 540, 1000)], [T.c66[4] + 0.3, C(624, 1086, 1.86, 540, 1000)]]);
  rockSet(ctx, t, c, sunV(t), { ...ROCKS, prints: (x, P) => arrivalPrints(x, P, Ar), figs: (x) => rockFigs(x, c, t, Ar, { y: false }) });
}
// the three at the rock of the junction (spit coords)
function spitFigs(x, c, t) {
  onSpit(x, c, 'K', ...JN.k, t, kOpt(t, 0.3));
  onSpit(x, c, 'M', ...JN.m, t, mOpt(t, 0.3));
  onSpit(x, c, 'Y', ...JN.y, t, { basket: { w: 48 } });
}
// «لتعلمني من العلم الذي علمك الله إياه ...»: crane up and back from the three at the rock to the junction of the two seas
function sCrane(ctx, t) {
  const t0 = T.c66[4] - 0.2, t1 = T.tl[2].start;
  const c = camK(t, [[t0 - 0.3, C(566, 1074, 2.05, 540, 880)], [t1 + 0.4, C(596, 1002, 1.12, 540, 1010)]]);
  junctionSet(ctx, t, c, sunV(t), { ...ROCKO, figs: (x) => spitFigs(x, c, t) });
}
// over Musa's shoulder (his light soft, close to the lens on the left): al-Khidr by the rock; used for 18:67 and the nod
function sOtsK(ctx, t, t0, t1) {
  const c = camK(t, [[t0 - 0.4, C(612, 1066, 1.56, 540, 960)], [t1 + 0.4, C(628, 1070, 1.7, 540, 960)]]);
  rockSet(ctx, t, c, sunV(t), { ...ROCKS, figs: (x) => { const s = 0.96 * c.z; drop(x, 'K', ...pt(c, RS.k, RS.gy), s, t, kOpt(t, s)); } });
  const s = 2.1, o = mOpt(t, s);
  drop(ctx, 'M', 150 - (c.fx - 612) * 1.8, 1262, s, t, { blur: 2.2, lean: 0.03, speak: o.speak * 0.6 });
}
const sOtsK1 = (ctx, t) => sOtsK(ctx, t, T.tl[2].start, T.q2.start);
const sNod = (ctx, t) => sOtsK(ctx, t, T.tl[3].start - 0.15, T.c70[2]);
// 18:68: low two-shot at the rock of the junction, a slow lateral dolly; Yusha' a little apart
function sTwo(ctx, t) {
  const t0 = T.q2.start - 0.1, t1 = T.q3.start;
  const c = camK(t, [[t0 - 0.3, C(540, 1066, 2.4, 540, 1000)], [t1 + 0.3, C(590, 1060, 2.48, 540, 1000)]]);
  junctionSet(ctx, t, c, sunV(t), { ...ROCKO, figs: (x) => spitFigs(x, c, t), fg: () => cornerGrass(ctx, t, { y: 1960, h: 200 }) });
}
// 18:69: the reverse angle over al-Khidr's shoulder (his light soft, close to the lens on the right): Musa, the dunes behind
function sOtsM(ctx, t) {
  const t0 = T.q3.start - 0.12, t1 = T.w(T.q3, 6) - 0.25;
  const c = camK(t, [[t0 - 0.3, C(470, 1080, 1.36, 540, 960)], [t1 + 0.3, C(482, 1086, 1.46, 540, 960)]]);
  landSet(ctx, t, c, sunV(t), {
    figs: (x) => {
      drop(x, 'Y', ...pt(c, 170, SL.GY - 26), 0.88 * c.z, t, { basket: { w: 52, side: 1 } });
      drop(x, 'M', ...pt(c, 430, SL.GY), 0.96 * c.z, t, { lean: 0.04, speak: spM(t) });
    },
  });
  drop(ctx, 'K', 955 - (c.fx - 470) * 1.8, 1268, 2.1, t, { blur: 2.2, lean: -0.03 });
}
// «ولا أعصي لك أمرا»: wide two-shot at the rock in the late afternoon light; the camera pulls back
function sPromise(ctx, t) {
  const t0 = T.w(T.q3, 6) - 0.25, Ar = arrival(t);
  const c = camK(t, [[t0 - 0.3, C(522, 1046, 1.22, 540, 960)], [T.tl[3].start + 0.3, C(560, 1014, 1.02, 540, 960)]]);
  rockSet(ctx, t, c, sunV(t), { ...ROCKS, prints: (x, P) => arrivalPrints(x, P, Ar), figs: (x) => rockFigs(x, c, t, Ar) });
}
// 18:70 «فإن صاحبتني ...»: they set off together; Musa comes alongside al-Khidr (on the far line) as they pass the rock
const mGy = (x) => lerp(SB.GY + 6, SB.GY - 14, ss(x, RS.m + 40, RS.m + 220));
function setOff(t) {
  const tS = T.c70[2];
  const k = walker(t, { t0: tS - 0.15, x0: RS.k, v: 120, step: 64, r: 0.6 });
  const mF = walker(t, { t0: tS + 0.1, x0: RS.m, v: 150, step: 64, r: 0.5 });
  const xm = lerp(mF.x, k.x - 128, ss(t, tS + 0.15, tS + 2.6));
  return { k, xm, mph: (xm - RS.m) / 64, mhop: cl((t - tS - 0.1) / 0.4) };
}
function sSetOff(ctx, t) {
  const S = setOff(t), Ar = arrival(t);
  const c = C((S.xm + S.k.x) / 2 + 260, 1040, lerp(1.16, 1.08, pr(t, T.c70[2], T.c70[4])), 540, 960);
  rockSet(ctx, t, c, sunV(t), {
    ...ROCKS,
    prints: (x, P) => {
      arrivalPrints(x, P, Ar);
      printsOf(x, S.k, RS.gy, 0.96, P, { kFrom: 0 });
      for (let j = 0; RS.m + (j + 0.5) * 64 < S.xm - 20; j++) { const px = RS.m + (j + 0.5) * 64; print(x, px, mGy(px) + (j % 2 ? 4 : -4) * 0.96, 0.96, 1, P); }
    },
    figs: (x) => {
      const s = 0.96 * c.z;
      drop(x, 'M', ...pt(c, S.xm, mGy(S.xm)), s, t, { ph: S.mph, hop: S.mhop, dir: 1 });
      drop(x, 'K', ...pt(c, S.k.x, RS.gy), s, t, { ph: S.k.ph, hop: S.k.hop, dir: 1, speak: spK(t) });
    },
  });
}
// «حتى أبين لك من أمره ...»: tracking along the coast at sunset, the two side by side
function coastWalk(t) {
  const t0 = T.c70[4] - 0.15;
  return { t0, m: walker(t, { t0: t0 - 3, x0: 0, v: 125, step: 64 }), k: walker(t, { t0: t0 - 3.2, x0: 103, v: 125, step: 64 }) };
}
function sCoast(ctx, t) {
  const { t0, m, k } = coastWalk(t), u = pr(t, t0, T.out);
  const c = C(m.x + lerp(210, 120, io(u)), lerp(1036, 1012, u), lerp(1.28, 1.06, io(u)), 540, 960);
  coastSet(ctx, t, c, sunV(t), {
    prints: (x, P) => { printsOf(x, m, SD.GM, 0.95, P); printsOf(x, k, SD.GY, 0.96, P); },
    figs: (x) => {
      drop(x, 'M', ...pt(c, m.x, SD.GM), 0.95 * c.z, t, { ph: m.ph, hop: 1, dir: 1 });
      drop(x, 'K', ...pt(c, k.x, SD.GY), 0.96 * c.z, t, { ph: k.ph, hop: 1, dir: 1, speak: spK(t) });
    },
  });
}
// the end: the beach along its length at sunset; the two walk away towards the horizon, their prints from the lens; crane up
function sAway(ctx, t) {
  const t0 = T.out - 0.5, tw = t0 - 0.6, v = sunV(t), P = pal(v);
  const c = camK(t, [[t0 - 0.5, C(540, SF.HY, 1.04, 540, 1230)], [T.dur, C(540, SF.HY, 0.94, 540, 1340)]]);
  reset(ctx);
  const hy = pt(c, 0, SF.HY)[1];
  skyV(ctx, v, { y: hy + 120 - 1500, h: 1500, drift: t * 5 });
  K.glow(ctx, 300, hy, 420, '#ffc890', 0.22, 'lighter', 0.28);
  // the sea on the left of the shore line
  ctx.save(); setCam(ctx, c);
  ctx.beginPath(); ctx.moveTo(SF.VP[0] + 40, SF.HY - 1); ctx.lineTo(-900, SF.HY - 1); ctx.lineTo(-900, 2000); ctx.lineTo(SF.shoreL(2000), 2000); ctx.lineTo(SF.VP[0] - 40, SF.HY); ctx.closePath(); ctx.clip();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  sea(ctx, t, P.A, { hy, y1: pt(c, 0, 2000)[1], zs: c.z, seed: 15, rows: 26, drift: 14 });
  ctx.restore();
  hazeBand(ctx, hy, 26, P.A.haze, 0.55);
  gulls(ctx, t, { n: 3, y: hy - 380, seed: 23, a: 0.4, col: '#4a3a4e' });
  ctx.save(); setCam(ctx, c);
  // the far coast ahead (a low headland right of the vanishing point)
  ctx.fillStyle = K.mix(P.A.haze, '#8a7272', 0.35);
  ctx.beginPath(); ctx.moveTo(SF.VP[0] - 50, SF.HY + 1); ctx.quadraticCurveTo(SF.VP[0] + 170, SF.HY - 12, SF.VP[0] + 440, SF.HY - 5); ctx.lineTo(SF.VP[0] + 440, SF.HY + 2); ctx.closePath(); ctx.fill();
  // the sand (right of the shore line)
  ctx.save(); ctx.beginPath(); ctx.moveTo(1800, SF.HY); ctx.lineTo(SF.VP[0] - 40, SF.HY); ctx.lineTo(SF.shoreL(2000), 2000); ctx.lineTo(1800, 2000); ctx.closePath(); ctx.clip();
  dv(ctx, A.sandF, v, -260, SF.HY, W + 520, H - SF.HY + 200);
  ctx.restore();
  // the wash along the shore line
  ctx.strokeStyle = rgba(P.fx.foam, 0.85); ctx.lineCap = 'round';
  for (let i = 0; i < 40; i++) {
    const y0 = SF.HY + Math.pow(i / 40, 1.6) * 1200, y1 = SF.HY + Math.pow((i + 1) / 40, 1.6) * 1200, s = (y0 - SF.HY) / 300, wv = 6 * s * Math.sin(t * 1.4 - i * 0.3);
    ctx.lineWidth = 0.6 + 2.4 * s; ctx.beginPath(); ctx.moveTo(SF.shoreL(y0) - wv, y0); ctx.lineTo(SF.shoreL(y1) - wv, y1); ctx.stroke();
  }
  // their prints, fixed in the sand, from the lens to where they are now
  const Z0 = 2.35, vz = 0.84, who = [['M', -0.95, 0.5, 0.95], ['K', -0.35, 0, 0.96]];
  const Zof = () => Z0 + vz * Math.max(0, t - tw);
  for (const [, lat, , s0] of who) {
    const Zn = Zof();
    for (let k = 0; k < 80; k++) {
      const Z = 1.1 + k * 0.42;
      if (Z > Zn - 0.25) break;
      print(ctx, latX(lat + (k % 2 ? 0.04 : -0.04), Z), depth(Z), (3.4 / Z) * s0, 1.5, P);
    }
  }
  ctx.restore();
  for (const [id, lat, ph0, s0] of who) {
    const Z = Zof(), [X, Y] = pt(c, latX(lat, Z), depth(Z));
    drop(ctx, id, X, Y, (2.2 / Z) * c.z * s0, t, { ph: (t - tw) / 0.5 + ph0, hop: 0.8, speak: id === 'K' ? spK(t) : 0 });
  }
  cornerGrass(ctx, t, { col: '#3e3226', col2: '#6a5434' });
  reset(ctx);
}

// ================================================================== timing + transitions
function times() {
  const tl = D.story.timeline, [n1, n2, n3] = D.narration, [q1, q2, q3] = D.quran;
  const nf = (n, f) => n.start + f * (n.end - n.start), w = (q, i) => q.words[Math.min(i, q.words.length - 1)].s;
  Object.assign(T, { tl, n1, n2, n3, q1, q2, q3, w, hook: K.card('hook').end, out: K.card('outro').start, dur: D.duration });
  // the narrator's clauses (pauses and word times measured on the voice, as fractions of each piece's length)
  T.khidr = nf(n1, 0.573);                                                   // «هو الخضر»
  T.c66 = [0, 0.145, 0.275, 0.412, 0.501].map((f) => nf(n2, f));            // فسلم | وقال له | أتأذن | (أتبعك) | لتعلمني
  T.c70 = [0, 0.108, 0.216, 0.339, 0.563].map((f) => nf(n3, f));            // فوافق الخضر | وقال له | فإن صاحبتني | فلا تسألني | حتى أبين
  T.a0 = T.c66[0] - 0.55; T.a1 = T.c66[0] + 0.75;                           // Musa's approach, then his bow
}
function shots() {
  const { tl } = T;
  SH = [
    { t: 0, f: sCover },
    { t: T.hook + 0.15, f: sWalk, tr: 'dissolve', d: 0.8 },
    { t: T.khidr - 0.15, f: sFind, tr: 'whip', d: 0.45 },
    { t: tl[1].start, f: sGreet, tr: 'dissolve', d: 0.6 },
    { t: T.c66[2] - 0.1, f: sAsk, tr: 'cut' },
    { t: T.c66[4] - 0.2, f: sCrane, tr: 'dissolve', d: 0.7 },
    { t: tl[2].start, f: sOtsK1, tr: 'dissolve', d: 0.8 },
    { t: T.q2.start - 0.1, f: sTwo, tr: 'dissolve', d: 0.5 },
    { t: T.q3.start - 0.12, f: sOtsM, tr: 'dissolve', d: 0.45 },
    { t: T.w(T.q3, 6) - 0.25, f: sPromise, tr: 'dissolve', d: 0.6 },
    { t: tl[3].start - 0.15, f: sNod, tr: 'dissolve', d: 0.5 },
    { t: T.c70[2] - 0.1, f: sSetOff, tr: 'dissolve', d: 0.4 },
    { t: T.c70[4] - 0.15, f: sCoast, tr: 'whip', d: 0.45 },
    { t: T.out - 0.5, f: sAway, tr: 'dissolve', d: 0.9 },
  ];
}
function clearBuf(x) { reset(x); x.clearRect(0, 0, W, H); }
function run(ctx, s, t) { reset(ctx); s.f(ctx, t); reset(ctx); }
function trans(ctx, t, a, b, u) {
  const type = b.tr;
  if (type === 'dissolve') {
    run(ctx, a, t); clearBuf(BX1); run(BX1, b, t);
    ctx.globalAlpha = io(u); ctx.drawImage(BUF1, 0, 0); ctx.globalAlpha = 1;
  } else if (type === 'whip') {
    clearBuf(BX1); run(BX1, a, t); clearBuf(BX2); run(BX2, b, t);
    const dir = b.dir || 1, e = io(u), off = -dir * e * W;
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
    for (let k = 0; k < 5; k++) {
      const sm = (k - 2) * 30 * Math.sin(Math.PI * u);
      ctx.globalAlpha = k === 2 ? 1 : 0.26;
      ctx.drawImage(BUF1, off + sm, 0); ctx.drawImage(BUF2, off + dir * W + sm, 0);
    }
    ctx.globalAlpha = 1;
  } else if (type === 'ripple') {
    // a soft rippling dissolve into (or out of) the memory
    clearBuf(BX1); run(BX1, a, t); clearBuf(BX2); run(BX2, b, t);
    const n = 40, sh = H / n, amp = 34 * Math.sin(Math.PI * u), e = io(u);
    for (const [buf, al, ph] of [[BUF1, 1, 0], [BUF2, e, 1.3]]) {
      ctx.globalAlpha = al;
      for (let k = 0; k < n; k++) { const dx = Math.sin(k * 0.55 + t * 7 + ph) * amp; ctx.drawImage(buf, 0, k * sh, W, sh + 1, dx - amp - 2, k * sh, W + 2 * amp + 4, sh + 1); }
    }
    ctx.globalAlpha = 0.35 * Math.sin(Math.PI * u); ctx.fillStyle = '#f6e2bc'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1;
  } else run(ctx, u < 0.5 ? a : b, t);
}
function draw(ctx, t) {
  let i = SH.length - 1;
  while (i > 0 && t < SH[i].t) i--;
  const cur = SH[i], nxt = SH[i + 1];
  if (nxt && nxt.d && t > nxt.t - nxt.d / 2) return trans(ctx, t, cur, nxt, pr(t, nxt.t - nxt.d / 2, nxt.t + nxt.d / 2));
  if (i > 0 && cur.d && t < cur.t + cur.d / 2) return trans(ctx, t, SH[i - 1], cur, pr(t, cur.t - cur.d / 2, cur.t + cur.d / 2));
  run(ctx, cur, t);
}
function setup(k, d) {
  K = k; D = d;
  [BUF1, BX1] = K.mk(W, H); [BUF2, BX2] = K.mk(W, H);
  times(); paint(); shots();
}

export default {
  style: 'story', setup, draw,
  hookRegion: { top: 250, bottom: 700 }, hookBias: 0.15,
  endRegion: { top: 220, bottom: 1180 }, endBias: 0.2,
  scrim: 0.36, vignette: 0.42, grain: 0.04,
};
