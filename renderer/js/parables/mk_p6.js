// mk_p6 «حكمة الأفعال الثلاثة» (قصص الأنبياء · موسى والخضر · الجزء ٦ من ٦): Al-Kahf 18:79-82 as the last part of the cartoon
// FILM (style "story", full screen). Only the picture is drawn here: the core draws the cover title, the narrator's subtitles
// (Al-Muyassar slices), the recited verses (ad-Dussary, API word text and times), the brand and the end card. Every time below
// comes from render_data (story.timeline, narration, quran word times, cards); the narrator's clauses are placed by fractions
// of each narration's length (pauses measured on the voice).
//
// SHOTS (built in shots(); t = render_data times of this cut)
//   cover   0-   the village lane at night (Part 5): Part 5's wall, upright, warm windows, the moon; the two lights stand in
//                the lane; al-Khidr turns to Musa as the explanation begins
//   18:79 (recited) «أما السفينة فكانت لمساكين يعملون في البحر فأردت أن أعيبها وكان وراءهم ملك يأخذ كل سفينة غصبا»
//   harbour w«السفينة»  crane down from the dawn sky to a small harbour: the ship of Part 3 (same ship, its square sail furled) moored at a wooden pier, nets
//                       on poles, oars, rope, gulls (the things of poor men who work at sea; no person drawn)
//   hull    w«فأردت»    close on the hull: the gap of the plank taken out in Part 3, just above the waterline
//   horizon w«وراءهم»   pan out to the horizon: a line of sound ships under full sail goes towards a far fortress on a
//                       headland and disappears behind it; the patched ship stays at the pier, safe (ships only, no people)
//   18:80 (narrated, no person drawn: no boy, no parents)
//   house   the quiet house at the blue hour: a lamp in the window, a small fenced garden with a young bare tree
//   window  «فخشينا ...»   the lamp in the window; a cold wind, clouds over the moon, leaves blown past, the flame trembles
//   door    «لأجل محبتهما ...» tracking past the bare tree shivering in the wind to the closed door
//   18:81 (narrated) time passing: dawn comes, the tree buds, blossoms and leafs, flowers open, birds come, the oven smokes:
//           the house warmer and brighter (no light from the sky, no sun shown; the change starts after the Name is said)
//   18:82 (recited) «وأما الجدار ...»
//   wall    the straightened wall in the city at morning (crane down over the roofs and palms, pan along it)
//   under   w«وكان تحته»  the camera goes down through the ground (cutaway): a small chest buried under the wall, gold glints;
//           then rises (no push-in at the Name) and holds: the wall stands through days and nights (time-lapse: sun and
//           moon arcs, shadows sweep, a vine grows, windows light up at night) with the chest safe beneath; morning: birds
//           settle on the wall
//   parting w«وما فعلته» the two lights by the rock of the junction at sunset (Part 1); al-Khidr lowers his light a little
//           at «عن أمري»; at «ذلك تأويل» he turns and glides away along the beach
//   farewell w«تسطع»  the bay at sunset: al-Khidr's light goes away along the water's edge, smaller and smaller, and fades
//           into the distance; his prints wash away; Musa's light stays by the rock facing the sea; then the camera rises
//           to the sunset sky as the sun goes down (Musa's light below, by the rock); the end card comes over it
//
// PICTURE RULES: Musa (peace be upon him) is never a human figure: only the blue labelled light figure (K.lightFigure
// 'prophet'); al-Khidr only the green light figure labelled with his name ('honored'); no limbs, faces or bodies. No other
// person at all in this part: no king, soldiers, sailors, parents, boy or orphans (places and objects only). Nothing for
// Allah: no light or rays from the sky, no sun-burst; at the Name the camera never pushes in; no glow added on al-Khidr.
// Nothing of the unseen; no violence (the boy is not shown in any way). The treasure is a closed chest with glints. No text
// here except the name labels given to K.lightFigure. Every frame is a pure function of t (K.rnd noise only).
const W = 1080, H = 1920, TAU = Math.PI * 2;
let K, D, BUF1, BX1, BUF2, BX2, SH = [];
const A = {}, T = {};
const MUSA = ['موسى', 'عليه السلام'], KHIDR = ['الخضر'];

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

// ------------------------------------------------------------------ colours under the time of day (per-frame drawings)
const hex2 = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const toHex = (r, g, b) => '#' + [r, g, b].map((q) => Math.max(0, Math.min(255, Math.round(q))).toString(16).padStart(2, '0')).join('');
const TCC = new Map();
function tintCol(col, name) {
  const tn = TINT[name];
  if (!tn) return col;
  const key = col + name;
  let o = TCC.get(key);
  if (o) return o;
  const [r, g, b] = hex2(col), [mr, mg, mb] = hex2(tn[0]);
  o = K.mix(col, toHex((r * mr) / 255, (g * mg) / 255, (b * mb) / 255), tn[1]);
  if (tn[2]) { const [r2, g2, b2] = hex2(o), [lr, lg, lb] = hex2(tn[2]); o = K.mix(o, toHex(255 - ((255 - r2) * (255 - lr)) / 255, 255 - ((255 - g2) * (255 - lg)) / 255, 255 - ((255 - b2) * (255 - lb)) / 255), tn[3]); }
  TCC.set(key, o);
  return o;
}
const tc = (col, v) => (v.u > 0.003 && v.a !== v.b ? K.mix(tintCol(col, v.a), tintCol(col, v.b), v.u) : tintCol(col, v.a));
const vmix = (a, b, u) => ({ a, b, u: cl(u) });

// ------------------------------------------------------------------ the light figures (never a human figure)
const KIND = { M: ['prophet', 1, '#8fd0f5', MUSA], K: ['honored', 3, '#9ae6aa', KHIDR] };
// a light figure on the ground at screen (x, gy), scale s. o: {ph (walk phase), hop, dir, lean, sx (turning squash), alpha,
// lift, bow (0..1: a small lowering), pool (light on the ground)}
function drop(ctx, who, x, gy, s, t, o = {}) {
  const [kind, seed, col, label] = KIND[who];
  const al = o.alpha ?? 1, bow = o.bow || 0;
  if (al <= 0.01) return;
  const hop = o.ph != null ? Math.abs(Math.sin(Math.PI * o.ph)) * 12 * s * (o.hop ?? 1) : 0;
  const cy = gy - 86 * s + 12 * s * bow;
  ctx.save(); ctx.globalAlpha = al;
  ctx.fillStyle = 'rgba(20,16,30,0.26)'; ctx.beginPath(); ctx.ellipse(x, gy + 2 * s, 50 * s * (1 - hop / (70 * s)), 9 * s, 0, 0, TAU); ctx.fill();
  ctx.restore();
  if (o.pool !== false) K.glow(ctx, x, gy, 130 * s, col, 0.3 * al, 'lighter', 0.2);
  const lean = (o.lean || 0) + (o.ph != null ? (o.dir || 1) * 0.045 * (o.hop ?? 1) : 0);
  ctx.save();
  ctx.translate(x, gy); ctx.rotate(lean); ctx.scale((1 + 0.05 * bow) * (o.sx ?? 1), 1 - 0.08 * bow); ctx.translate(-x, -gy);
  K.lightFigure(ctx, x, cy, s, kind, label, t, { seed, alpha: al, lift: hop + (o.lift || 0) });
  ctx.restore();
}

// ------------------------------------------------------------------ small living things
// a small bird (side view) at (x, y) (feet), size s, facing dir; fly: wings beating (phase ph); peck 0..1 (head down)
function bird(ctx, x, y, s, dir, { fly = 0, ph = 0, peck = 0, col = '#3c3232', belly = '#8a7462' } = {}) {
  ctx.save(); ctx.translate(x, y - 7 * s); ctx.scale(dir * s, s);
  if (!fly) { ctx.strokeStyle = col; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-1, 4); ctx.lineTo(-2, 8); ctx.moveTo(2, 4); ctx.lineTo(2, 8); ctx.stroke(); }
  ctx.fillStyle = col;
  ctx.beginPath(); ctx.moveTo(-6, -1); ctx.lineTo(-15, -5 + (fly ? 2 : 0)); ctx.lineTo(-14, 0); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, 0, 8.5, 5.2, -0.12, 0, TAU); ctx.fill();
  ctx.fillStyle = belly; ctx.beginPath(); ctx.ellipse(1.5, 2, 5.5, 2.6, -0.1, 0, TAU); ctx.fill();
  const hx = 7 + peck * 3, hy = -4.5 + peck * 7;
  ctx.fillStyle = col; ctx.beginPath(); ctx.arc(hx, hy, 3.5, 0, TAU); ctx.fill();
  ctx.fillStyle = '#c89a4a'; ctx.beginPath(); ctx.moveTo(hx + 2.8, hy - 0.8); ctx.lineTo(hx + 6.5, hy + 0.4 + peck * 1.5); ctx.lineTo(hx + 2.8, hy + 1.4); ctx.closePath(); ctx.fill();
  if (fly) {
    const a = Math.sin(ph * TAU);
    ctx.fillStyle = K.shade(col, 0.12);
    ctx.beginPath(); ctx.moveTo(-3, -2); ctx.quadraticCurveTo(-6, -8 - 10 * a, -1, -14 * a - 3); ctx.quadraticCurveTo(3, -6 - 6 * a, 4, -2); ctx.closePath(); ctx.fill();
  } else {
    ctx.fillStyle = K.shade(col, 0.15); ctx.beginPath(); ctx.ellipse(-2, -1, 6, 3, -0.2, 0, TAU); ctx.fill();
  }
  ctx.restore();
}
// a bird flying in on a curve from `from` to the perch `to` between ta and tb, then perched (hops and pecks)
function birdTo(ctx, t, from, to, ta, tb, s, col, seed) {
  if (t < ta) return;
  const u = pr(t, ta, tb);
  if (u < 1) {
    const e = 1 - Math.pow(1 - u, 2), mx = lerp(from[0], to[0], 0.5), my = Math.min(from[1], to[1]) - 120;
    const x = (1 - e) * (1 - e) * from[0] + 2 * e * (1 - e) * mx + e * e * to[0], y = (1 - e) * (1 - e) * from[1] + 2 * e * (1 - e) * my + e * e * to[1];
    bird(ctx, x, y, s, Math.sign(to[0] - from[0]) || 1, { fly: 1, ph: t * (u > 0.85 ? 4 : 7) + seed, col });
  } else {
    const a = t - tb, hopp = Math.max(0, Math.sin(a * 2.1 + seed)) > 0.96 ? 3 * s : 0, pk = Math.max(0, Math.sin(a * 1.7 + seed * 2)) > 0.8 ? 1 : 0;
    bird(ctx, to[0], to[1] - hopp, s, (Math.sin(a * 0.6 + seed) > 0 ? 1 : -1) * (Math.sign(to[0] - from[0]) || 1), { peck: pk, col });
  }
}
// a date palm: base (x, by), height h; sways
function palm(ctx, t, x, by, h, v, { lean = 0.06, seed = 1, wind = 1 } = {}) {
  const trunk = tc('#7a5c40', v), ring = tc('#4a3624', v), fr = tc('#3e5a2a', v), fr2 = tc('#62803a', v);
  const sw = Math.sin(t * 0.8 + seed) * 0.025 * wind;
  const tx = x + Math.sin(lean + sw) * h, ty = by - Math.cos(lean + sw) * h, cxp = x + Math.sin(lean * 0.4) * h * 0.5, cyp = by - h * 0.5;
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = trunk; ctx.lineWidth = h * 0.06; ctx.beginPath(); ctx.moveTo(x, by); ctx.quadraticCurveTo(cxp, cyp, tx, ty); ctx.stroke();
  ctx.strokeStyle = ring; ctx.lineWidth = 1.6;
  for (let k = 1; k < 16; k++) {
    const u = k / 16, px = (1 - u) * (1 - u) * x + 2 * u * (1 - u) * cxp + u * u * tx, py = (1 - u) * (1 - u) * by + 2 * u * (1 - u) * cyp + u * u * ty, wd = h * 0.03 * (1.1 - 0.4 * u);
    ctx.beginPath(); ctx.moveTo(px - wd, py); ctx.quadraticCurveTo(px, py + 3, px + wd, py); ctx.stroke();
  }
  for (let k = 0; k < 11; k++) {
    const a0 = -Math.PI / 2 + (k - 5) * 0.36 + sw * 4 + Math.sin(t * (1.1 + 0.3 * K.rnd(k, seed)) + k * 1.3) * 0.05 * wind;
    const Lf = h * (0.36 + 0.14 * K.rnd(k, seed + 1)), droop = 0.55 + 0.4 * Math.abs(k - 5) / 5;
    const pts = [];
    for (let i = 0; i <= 10; i++) { const u = i / 10; pts.push([tx + Math.cos(a0) * Lf * u, ty + Math.sin(a0) * Lf * u + droop * u * u * Lf * 0.8]); }
    ctx.strokeStyle = k % 2 ? fr : fr2; ctx.lineWidth = 2.2;
    ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke();
    ctx.lineWidth = 1.8;
    for (let i = 1; i < 10; i++) {
      const [px, py] = pts[i], [qx, qy] = pts[i + 1], dx = qx - px, dy = qy - py, l = Math.hypot(dx, dy) || 1, ll = Lf * 0.16 * Math.sin(Math.PI * (i / 10)) + 4;
      for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + (-dy / l) * ll * sd + (dx / l) * ll * 0.6, py + (dx / l) * ll * sd + (dy / l) * ll * 0.6 + ll * 0.35); ctx.stroke(); }
    }
  }
  ctx.fillStyle = tc('#6a4a2a', v);
  for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.arc(tx + (k - 2) * 5, ty + 8 + (k % 2) * 4, 4, 0, TAU); ctx.fill(); }
  ctx.restore();
}
// leaves blown across the frame by the wind (screen space)
function blownLeaves(ctx, t, t0, t1, { rate = 2.4, col = '#8a6a3a', y0 = 640, y1 = 1150, seed = 61 } = {}) {
  K.emit(t, { rate, life: 3.2, t0, t1, seed }, (k, age, u, r) => {
    const x = W + 60 - age * (380 + 260 * r(0)), y = y0 + r(1) * (y1 - y0) + Math.sin(age * 3 + k) * 46 + age * 30;
    ctx.save(); ctx.translate(x, y); ctx.rotate(age * (4 + 4 * r(2)) + k); ctx.scale(1, 0.35 + 0.65 * Math.abs(Math.sin(age * 5 + k)));
    ctx.globalAlpha = Math.min(1, u * 6, (1 - u) * 4) * 0.9; ctx.fillStyle = K.mix(col, '#c89a5a', r(3));
    ctx.beginPath(); ctx.ellipse(0, 0, 9 + 5 * r(4), 4.5, 0, 0, TAU); ctx.fill(); ctx.restore();
  });
}
// a soft twinkle (gold glints): a four-point star
function twinkle(ctx, x, y, r, a, col = '#fff2c0') {
  if (a <= 0.01) return;
  K.glow(ctx, x, y, r * 3.2, '#ffd27a', 0.5 * a);
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.beginPath(); ctx.moveTo(x, y - r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.quadraticCurveTo(x, y, x, y + r); ctx.quadraticCurveTo(x, y, x - r, y); ctx.quadraticCurveTo(x, y, x, y - r); ctx.fill();
  ctx.restore();
}

// ================================================================== the ship of Part 3 (copied from mk_p3.js: the same ship)
// brown hull with the teal band, the square sail (furled here, at the pier), mast and rigging; the plank taken out in Part 3
// leaves its gap (HOLE) in strake 1, just above the waterline.
// ------------------------------------------------------------------ the ship (one ship for the whole part; bow to the right)
// local units: waterline y = 0 (up negative), x -500 (stern) .. +500 (bow); a man is ~140 units tall
const SHP = { OX: 640, OY: 330, CW: 1300, CH: 420, MX: 30, MT: -990 };
const sheerY = (x) => -118 - 62 * Math.pow(cl(x / 500, -1, 1), 2);
const deckY = (x) => sheerY(x) + 40;
const strakeY = (x, k) => lerp(6, sheerY(x) + 28, k / 6);
const HOLE = [106, 194];   // the plank taken out: strake 1, just above the waterline
function hullPath(x) {
  x.beginPath(); x.moveTo(-500, sheerY(-500));
  for (let xx = -490; xx <= 500; xx += 10) x.lineTo(xx, sheerY(xx));
  x.lineTo(538, -196); x.lineTo(554, -254); x.lineTo(570, -251);
  x.quadraticCurveTo(552, -128, 470, 0); x.quadraticCurveTo(452, 28, 420, 36);
  x.quadraticCurveTo(0, 64, -400, 36); x.quadraticCurveTo(-440, 26, -458, 0);
  x.quadraticCurveTo(-530, -120, -550, -242); x.lineTo(-566, -240); x.lineTo(-540, -196); x.closePath();
}
function lineF(x, f, col, w, a0 = -590, a1 = 590) {
  x.strokeStyle = col; x.lineWidth = w; x.beginPath();
  for (let xx = a0; xx <= a1; xx += 10) (xx === a0 ? x.moveTo(xx, f(xx)) : x.lineTo(xx, f(xx)));
  x.stroke();
}
function paintHull() {
  const R = 2, [c, x] = K.mk(SHP.CW * R, SHP.CH * R); x.scale(R, R); x.translate(SHP.OX, SHP.OY);   // (Part 6: painted at 2x for the close-up)
  const g = x.createLinearGradient(0, -230, 0, 40);
  g.addColorStop(0, '#a8764a'); g.addColorStop(0.4, '#8c5c36'); g.addColorStop(0.8, '#603c22'); g.addColorStop(1, '#3a2414');
  hullPath(x); x.fillStyle = g; x.fill();
  x.save(); hullPath(x); x.clip();
  for (let i = 0; i < 1200; i++) {
    const px = -600 + K.rnd(i, 301) * 1200, py = -270 + K.rnd(i, 302) * 320;
    K.dab(x, px, py, 40 + K.rnd(i, 303) * 150, 2 + K.rnd(i, 304) * 5, (K.rnd(i, 305) - 0.5) * 0.04, K.shade(K.mix('#9a6a40', '#4a2e18', cl((py + 200) / 240)), (K.rnd(i, 306) - 0.5) * 0.3), 0.25, i, 3);
  }
  x.lineCap = 'round';
  for (let k = 1; k <= 5; k++) { lineF(x, (xx) => strakeY(xx, k), 'rgba(34,18,8,0.62)', 2.6); lineF(x, (xx) => strakeY(xx, k) + 3, 'rgba(255,214,160,0.16)', 1.6); }
  // plank ends (staggered), the taken plank's ends at HOLE
  for (let k = 0; k < 6; k++) {
    const ends = k === 1 ? [HOLE[0], HOLE[1], -260, 420] : [0, 1, 2, 3].map((j) => -440 + ((j * 247 + k * 131) % 900));
    for (const bx of ends) { x.strokeStyle = 'rgba(34,18,8,0.55)'; x.lineWidth = 2; x.beginPath(); x.moveTo(bx, strakeY(bx, k) - 1); x.lineTo(bx, strakeY(bx, k + 1) + 1); x.stroke(); }
  }
  // treenails
  for (let xx = -470; xx <= 470; xx += 62) for (let k = 0; k < 6; k++) {
    const y = (strakeY(xx, k) + strakeY(xx, k + 1)) / 2;
    x.fillStyle = 'rgba(40,22,10,0.55)'; x.beginPath(); x.arc(xx, y, 2.4, 0, TAU); x.fill();
    x.fillStyle = 'rgba(255,220,170,0.25)'; x.beginPath(); x.arc(xx - 0.8, y - 0.8, 1, 0, TAU); x.fill();
  }
  // the wale and a painted band under it
  x.fillStyle = '#4e321c'; x.beginPath(); for (let xx = -600; xx <= 600; xx += 10) x.lineTo(xx, sheerY(xx) - 20); for (let xx = 600; xx >= -600; xx -= 10) x.lineTo(xx, sheerY(xx) + 14); x.closePath(); x.fill();
  x.fillStyle = '#3c6a70'; x.beginPath(); for (let xx = -600; xx <= 600; xx += 10) x.lineTo(xx, sheerY(xx) + 14); for (let xx = 600; xx >= -600; xx -= 10) x.lineTo(xx, sheerY(xx) + 28); x.closePath(); x.fill();
  for (let i = 0; i < 160; i++) K.dab(x, -560 + K.rnd(i, 311) * 1120, 0, 30 + K.rnd(i, 312) * 60, 3, 0, '#5e8e90', 0.2, i, 2);
  lineF(x, (xx) => sheerY(xx) + 21 + 0 * xx, 'rgba(230,214,170,0.35)', 2);
  lineF(x, (xx) => sheerY(xx) + 1.5, 'rgba(255,226,180,0.5)', 2.5);
  lineF(x, (xx) => sheerY(xx) + 28, 'rgba(30,16,8,0.5)', 2);
  // the wet foot: darker, weed
  const gw = x.createLinearGradient(0, -24, 0, 8); gw.addColorStop(0, 'rgba(30,26,18,0)'); gw.addColorStop(1, 'rgba(24,26,16,0.7)');
  x.fillStyle = gw; x.fillRect(-600, -24, 1200, 40);
  for (let i = 0; i < 90; i++) { x.fillStyle = K.mix('#2e3a24', '#4a5430', K.rnd(i, 321)); x.globalAlpha = 0.6; x.beginPath(); x.ellipse(-460 + K.rnd(i, 322) * 920, 2 - Math.pow(K.rnd(i, 323), 2) * 16, 5 + K.rnd(i, 324) * 9, 2 + K.rnd(i, 325) * 2, 0, 0, TAU); x.fill(); }
  x.globalAlpha = 1;
  // the stem and the sternpost: dark timber edges
  x.strokeStyle = '#3a2414'; x.lineWidth = 9;
  x.beginPath(); x.moveTo(563, -251); x.quadraticCurveTo(548, -128, 468, 2); x.stroke();
  x.beginPath(); x.moveTo(-558, -240); x.quadraticCurveTo(-528, -120, -456, 2); x.stroke();
  x.restore();
  x.strokeStyle = 'rgba(40,22,10,0.55)'; x.lineWidth = 2; hullPath(x); x.stroke();
  return c;
}
function paintSailTex() {
  const [c, x] = K.mk(512, 512);
  x.fillStyle = '#f3e8cf'; x.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 520; i++) K.dab(x, K.rnd(i, 401) * 512, K.rnd(i, 402) * 512, 30 + K.rnd(i, 403) * 90, 3 + K.rnd(i, 404) * 8, Math.PI / 2 + (K.rnd(i, 405) - 0.5) * 0.1, K.rnd(i, 406) < 0.5 ? '#fffaf0' : '#c4aa82', 0.2, i, 3);
  for (let i = 0; i < 16; i++) { x.fillStyle = 'rgba(150,120,80,0.07)'; x.beginPath(); x.ellipse(K.rnd(i, 407) * 512, K.rnd(i, 408) * 512, 30 + K.rnd(i, 409) * 60, 20 + K.rnd(i, 410) * 40, 0, 0, TAU); x.fill(); }
  return c;
}
function sailShape(ctx, t, L, R, top, bot, full) {
  const b = (bot - top) * 0.07 * (0.3 + full), sb = (R - L) * 0.025 * full, fl = (1 - full) * (R - L) * 0.014 * Math.sin(t * 6.5);
  ctx.beginPath(); ctx.moveTo(L, top);
  ctx.quadraticCurveTo((L + R) / 2, top - 6, R, top);
  ctx.quadraticCurveTo(R + sb + fl, (top + bot) / 2, R - (R - L) * 0.02, bot);
  ctx.quadraticCurveTo((L + R) / 2 + fl, bot + b, L + (R - L) * 0.02, bot);
  ctx.quadraticCurveTo(L - sb - fl * 0.6, (top + bot) / 2, L, top); ctx.closePath();
  return b;
}
function drawSail(ctx, t, v, L, R, top, bot, full, lw = 3) {
  const base = tc('#ece0c2', v), dark = tc('#bfa882', v), lit = tc('#fff7e6', v);
  ctx.save();
  const b = sailShape(ctx, t, L, R, top, bot, full);
  const g = ctx.createLinearGradient(L, 0, R, 0); g.addColorStop(0, dark); g.addColorStop(0.55 + 0.05 * Math.sin(t * 1.3), lit); g.addColorStop(1, base);
  ctx.fillStyle = g; ctx.fill();
  ctx.clip();
  ctx.globalAlpha = 0.4; ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(A.sailTex, L, top, R - L, bot - top + b); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
  ctx.strokeStyle = rgba('#7a603c', 0.22); ctx.lineWidth = lw * 0.6;
  for (let i = 1; i < 9; i++) { const xx = lerp(L, R, i / 9), bw = b * 0.8 * Math.sin((Math.PI * i) / 9); ctx.beginPath(); ctx.moveTo(xx, top); ctx.quadraticCurveTo(xx + bw * 0.2, (top + bot) / 2, xx, bot + bw); ctx.stroke(); }
  ctx.strokeStyle = rgba('#7a603c', 0.28); ctx.lineWidth = lw * 1.4;
  for (const f of [0.34, 0.67]) { const yy = lerp(top, bot, f); ctx.beginPath(); ctx.moveTo(L - 20, yy); ctx.quadraticCurveTo((L + R) / 2, yy + b * f, R + 20, yy); ctx.stroke(); }
  // a breath of wind across the belly (a moving soft light)
  const wx = lerp(L, R, ((t * 0.23) % 1.4) - 0.2);
  const gw = ctx.createLinearGradient(wx - (R - L) * 0.2, 0, wx + (R - L) * 0.2, 0); gw.addColorStop(0, 'rgba(255,250,235,0)'); gw.addColorStop(0.5, 'rgba(255,250,235,0.16)'); gw.addColorStop(1, 'rgba(255,250,235,0)');
  ctx.fillStyle = gw; ctx.fillRect(L - 40, top - 10, R - L + 80, bot - top + b + 20);
  const gy = ctx.createLinearGradient(0, top, 0, top + (bot - top) * 0.25); gy.addColorStop(0, 'rgba(60,40,20,0.35)'); gy.addColorStop(1, 'rgba(60,40,20,0)');
  ctx.fillStyle = gy; ctx.fillRect(L - 40, top - 10, R - L + 80, (bot - top) * 0.3);
  ctx.restore();
  ctx.save(); ctx.strokeStyle = rgba('#5a4428', 0.55); ctx.lineWidth = lw; sailShape(ctx, t, L, R, top, bot, full); ctx.stroke(); ctx.restore();
}
function rope(ctx, a, b, w, col, al = 0.85, sag = 0) {
  ctx.strokeStyle = rgba(col, al); ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a[0], a[1]);
  ctx.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + sag, b[0], b[1]); ctx.stroke();
}
// the ship at (X, Y) = middle of the waterline, scale s. o: {v, sail (fullness 0..1), furled (the sail furled on the yard),
// speed (0..1), rock, hole (0..1)}. Part 6: no one on board, no light in the hole.
function ship(ctx, t, X, Y, s, o = {}) {
  const v = o.v || tod('day'), full = o.sail ?? 1, sp = o.speed ?? 1, rk = o.rock ?? 1;
  const roll = rk * 0.013 * Math.sin(t * 0.83 + 1.3), hv = rk * 5 * s * Math.sin(t * 1.12);
  const cr = Math.cos(roll), sr = Math.sin(roll), Y0 = Y + hv;
  const at = (lx, ly) => [X + (lx * cr - ly * sr) * s, Y0 + (lx * sr + ly * cr) * s];
  const loc = () => { ctx.translate(X, Y0); ctx.rotate(roll); ctx.scale(s, s); };
  const rc = tc('#3a2a1c', v), mast = tc('#7a5232', v), mastD = tc('#4e321c', v), lw = Math.max(0.7 / s, 2.2);
  ctx.save(); loc();
  // the hull's dark reflection on the water
  for (let k = 0; k < 7; k++) {
    const y = 6 + k * 9, wob = Math.sin(t * 2.2 + k * 1.7) * 10;
    ctx.fillStyle = rgba('#141010', 0.2 * (1 - k / 7)); ctx.fillRect(-450 + wob + k * 8, y, 900 - k * 30, 5);
  }
  // stays (in the middle plane, behind the sail)
  rope(ctx, [SHP.MX, SHP.MT + 6], [560, -250], lw, rc, 0.7);
  rope(ctx, [SHP.MX, SHP.MT + 6], [-556, -238], lw, rc, 0.7);
  // the mast and the yard
  ctx.fillStyle = mast; ctx.beginPath(); ctx.moveTo(SHP.MX - 10, deckY(SHP.MX)); ctx.lineTo(SHP.MX - 6, SHP.MT); ctx.lineTo(SHP.MX + 6, SHP.MT); ctx.lineTo(SHP.MX + 10, deckY(SHP.MX)); ctx.fill();
  ctx.fillStyle = mastD; ctx.fillRect(SHP.MX + 2, SHP.MT, 6, deckY(SHP.MX) - SHP.MT);
  ctx.fillStyle = mastD; ctx.fillRect(SHP.MX - 11, SHP.MT - 14, 22, 18);
  const L = -322, R = 392, top = -900, bot = lerp(-560, -352, full);
  if (o.furled) furledSail(ctx, t, v, L, R, top); else drawSail(ctx, t, v, L, R, top, bot, full, 3);
  ctx.strokeStyle = mastD; ctx.lineWidth = 11; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-345, -902); ctx.quadraticCurveTo(30, -918, 410, -905); ctx.stroke();
  rope(ctx, [SHP.MX, SHP.MT], [-330, -902], lw * 0.8, rc, 0.6); rope(ctx, [SHP.MX, SHP.MT], [398, -905], lw * 0.8, rc, 0.6);
  // the sheets from the foot of the sail
  if (!o.furled) { rope(ctx, [L + 14, bot], [-430, sheerY(-430)], lw, rc, 0.75, 10); rope(ctx, [R - 14, bot], [470, sheerY(470)], lw, rc, 0.75, 10); }
  ctx.restore();
  ctx.save(); loc();
  ctx.save(); ctx.beginPath(); ctx.rect(-700, -420, 1400, 423); ctx.clip(); dv(ctx, A.hull, v, -SHP.OX, -SHP.OY, SHP.CW, SHP.CH); ctx.restore();
  // shrouds to the near rail (in front of the deck)
  rope(ctx, [SHP.MX, SHP.MT + 40], [-70, sheerY(-70) + 4], lw, rc, 0.8); rope(ctx, [SHP.MX, SHP.MT + 40], [140, sheerY(140) + 4], lw, rc, 0.8);
  // the hole (after the plank is out)
  if ((o.hole || 0) > 0.01) {
    ctx.save(); ctx.globalAlpha = o.hole;
    ctx.beginPath(); for (let xx = HOLE[0]; xx <= HOLE[1]; xx += 8) ctx.lineTo(xx, strakeY(xx, 2) + 1); for (let xx = HOLE[1]; xx >= HOLE[0]; xx -= 8) ctx.lineTo(xx, strakeY(xx, 1) - 1); ctx.closePath();
    ctx.fillStyle = '#120a05'; ctx.fill();
    ctx.strokeStyle = 'rgba(210,170,120,0.55)'; ctx.lineWidth = 2; ctx.beginPath(); for (let xx = HOLE[0]; xx <= HOLE[1]; xx += 8) ctx.lineTo(xx, strakeY(xx, 2) + 2); ctx.stroke();
    ctx.restore();
  }
  // the steering oar on the stern quarter
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = mastD; ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(-446, sheerY(-446) - 28); ctx.lineTo(-596, 20); ctx.stroke();
  ctx.strokeStyle = mastD; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-446, sheerY(-446) - 26); ctx.lineTo(-398, sheerY(-398) - 34); ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.rect(-800, -10, 400, 120); ctx.clip(); ctx.globalAlpha = 0.45;
  ctx.fillStyle = mastD; ctx.translate(-604, 34); ctx.rotate(-0.83); ctx.beginPath(); ctx.ellipse(0, 0, 54, 15, 0, 0, TAU); ctx.fill(); ctx.restore();
  ctx.restore();
  // foam: along the waterline, the bow wave, streaks running aft
  const P = pal(v);
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = rgba(P.fx.foam, 0.75); ctx.lineWidth = 4;
  ctx.beginPath(); for (let xx = -456; xx <= 468; xx += 12) { const y = 3 + 2.5 * Math.sin(xx / 37 + t * 3.2); xx === -456 ? ctx.moveTo(xx, y) : ctx.lineTo(xx, y); } ctx.stroke();
  ctx.fillStyle = rgba(P.fx.foam, 0.7);
  for (let k = 0; k < 9; k++) {
    const a = k / 9, r = (4 + 8 * a) * (0.5 + sp), xx = 462 + a * 26 * sp - k * 9, yy = -2 - (1 - a) * 8 * sp + 2 * Math.sin(t * 5 + k);
    ctx.beginPath(); ctx.ellipse(xx, yy + 4, r * 1.6, r * 0.32, -0.15, 0, TAU); ctx.fill();
  }
  if (sp > 0.05) for (let j = 0; j < 16; j++) {
    const xx = 470 - ((t * 260 * sp + j * 61) % 940);
    ctx.fillStyle = rgba(P.fx.foam, 0.5 * sp * (0.5 + 0.5 * K.rnd(j, 341))); ctx.beginPath(); ctx.ellipse(xx, 6 + K.rnd(j, 342) * 10, 16 + 10 * K.rnd(j, 343), 2.6, 0, 0, TAU); ctx.fill();
  }
  ctx.restore();
  ctx.restore();
  return at;
}

// Part 6: the square sail furled on its yard (moored at the pier): a rolled bundle of the same cloth, tied with gaskets
function furledSail(ctx, t, v, L, R, top) {
  const base = tc('#ece0c2', v), dark = tc('#a8916c', v), lit = tc('#fff7e6', v), y0 = top + 2, hh = 46, sag = 10;
  const yAt = (x, f) => y0 + f * hh + sag * Math.sin(Math.PI * (x - L) / (R - L)) * (0.5 + f);
  ctx.save();
  ctx.beginPath(); for (let xx = L; xx <= R; xx += 12) ctx.lineTo(xx, yAt(xx, 0)); for (let xx = R; xx >= L; xx -= 12) ctx.lineTo(xx, yAt(xx, 1) + 4 * Math.sin(xx / 37 + t * 0.9)); ctx.closePath();
  const g = ctx.createLinearGradient(0, y0, 0, y0 + hh + sag); g.addColorStop(0, lit); g.addColorStop(0.45, base); g.addColorStop(1, dark);
  ctx.fillStyle = g; ctx.fill(); ctx.clip();
  ctx.globalAlpha = 0.35; ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(A.sailTex, L, y0 - 10, R - L, hh + sag * 2 + 20); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
  ctx.strokeStyle = rgba('#7a603c', 0.35); ctx.lineWidth = 3;
  for (let i = 0; i < 14; i++) { const xx = lerp(L + 20, R - 20, i / 13); ctx.beginPath(); ctx.moveTo(xx - 8, yAt(xx, 0.1)); ctx.quadraticCurveTo(xx + 10, yAt(xx, 0.5), xx - 4, yAt(xx, 0.95)); ctx.stroke(); }
  ctx.restore();
  ctx.strokeStyle = tc('#5a4428', v); ctx.lineWidth = 6;
  for (let i = 0; i < 6; i++) { const xx = lerp(L + 40, R - 40, i / 5); ctx.beginPath(); ctx.moveTo(xx - 3, yAt(xx, 0) - 6); ctx.lineTo(xx + 3, yAt(xx, 1) + 4); ctx.stroke(); }
}
// the gap of the missing plank, in stage coords, for the ship at (X, Y, s) at rest
const gapAt = (X, Y, s) => [X + ((HOLE[0] + HOLE[1]) / 2) * s, Y - 19 * s];
// a sound ship far out at sea, the same kind as the ship of Part 3 (brown hull, teal band, square sail on its yard), small:
// centre (x, y = waterline), scale s
function farShip(ctx, t, x, y, s, v, seed) {
  const bob = Math.sin(t * 1.4 + seed) * 1.2 * s, hull = tc('#7a4e2e', v), band = tc('#3c6a70', v), post = tc('#3a2414', v), sail = tc('#f2e4ca', v), sailD = tc('#c4ae8c', v);
  ctx.save(); ctx.translate(x, y + bob);
  ctx.fillStyle = hull;
  ctx.beginPath(); ctx.moveTo(-56 * s, -13 * s); ctx.quadraticCurveTo(-48 * s, 3 * s, -14 * s, 5 * s); ctx.lineTo(30 * s, 5 * s); ctx.quadraticCurveTo(50 * s, 2 * s, 58 * s, -14 * s); ctx.lineTo(56 * s, -11 * s); ctx.lineTo(-54 * s, -10 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = band; ctx.fillRect(-50 * s, -9 * s, 100 * s, 3 * s);
  ctx.strokeStyle = post; ctx.lineWidth = 2.4 * s; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(56 * s, -12 * s); ctx.lineTo(60 * s, -22 * s); ctx.moveTo(-54 * s, -11 * s); ctx.lineTo(-58 * s, -21 * s); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(2 * s, -10 * s); ctx.lineTo(2 * s, -96 * s); ctx.stroke();
  ctx.lineWidth = 1.1 * s; ctx.beginPath(); ctx.moveTo(2 * s, -94 * s); ctx.lineTo(60 * s, -22 * s); ctx.moveTo(2 * s, -94 * s); ctx.lineTo(-58 * s, -21 * s); ctx.stroke();
  const bl = (3 + Math.sin(t * 2 + seed)) * s;
  ctx.fillStyle = sail; ctx.beginPath(); ctx.moveTo(-30 * s, -86 * s); ctx.lineTo(34 * s, -86 * s); ctx.quadraticCurveTo(38 * s + bl * 2, -58 * s, 34 * s, -32 * s); ctx.lineTo(-30 * s, -32 * s); ctx.quadraticCurveTo(-26 * s + bl * 2, -58 * s, -30 * s, -86 * s); ctx.fill();
  ctx.fillStyle = sailD; ctx.beginPath(); ctx.moveTo(-30 * s, -86 * s); ctx.lineTo(-16 * s, -86 * s); ctx.quadraticCurveTo(-12 * s + bl * 2, -58 * s, -16 * s, -32 * s); ctx.lineTo(-30 * s, -32 * s); ctx.quadraticCurveTo(-26 * s + bl * 2, -58 * s, -30 * s, -86 * s); ctx.fill();
  ctx.strokeStyle = post; ctx.lineWidth = 2.2 * s; ctx.beginPath(); ctx.moveTo(-34 * s, -87 * s); ctx.quadraticCurveTo(2 * s, -89 * s, 38 * s, -87 * s); ctx.stroke();
  ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.22; ctx.fillStyle = sail; ctx.fillRect(x - 24 * s, y + 8 * s, 52 * s, 4 * s + Math.sin(t * 2 + seed)); ctx.restore();
}
// the far headland with a fortress on it (stage coords under a far camera)
function fortress(ctx, t, v, hy) {
  const land = tc('#6c6a86', v), fort = tc('#585674', v), lit = tc('#8a86a2', v);
  ctx.fillStyle = land;
  ctx.beginPath(); ctx.moveTo(860, hy + 2); ctx.quadraticCurveTo(930, hy - 34, 1010, hy - 46); ctx.lineTo(1250, hy - 54); ctx.quadraticCurveTo(1450, hy - 40, 1700, hy - 26); ctx.lineTo(1700, hy + 2); ctx.closePath(); ctx.fill();
  ctx.fillStyle = fort;
  ctx.fillRect(1000, hy - 86, 230, 40);
  for (const [tx, tw, th] of [[992, 30, 74], [1092, 34, 96], [1206, 32, 80]]) {
    ctx.fillRect(tx, hy - 46 - th, tw, th);
    for (let j = 0; j < 3; j++) ctx.fillRect(tx - 3 + j * (tw / 2.2), hy - 46 - th - 8, tw / 5, 9);
  }
  for (let j = 0; j < 12; j++) ctx.fillRect(1004 + j * 19, hy - 94, 9, 9);
  ctx.fillStyle = lit; ctx.fillRect(1000, hy - 86, 230, 3);
  ctx.fillStyle = tc('#2a2838', v);
  ctx.beginPath(); ctx.roundRect(1100, hy - 66, 18, 20, [9, 9, 0, 0]); ctx.fill();
  for (const [wx, wy] of [[1003, hy - 100], [1105, hy - 120], [1215, hy - 104]]) ctx.fillRect(wx, wy, 6, 10);
}

// ================================================================== the city lane with the straightened wall (Part 5)
const LN = { WT: 390, WB: 1010, X0: 365, X1: 755, GY: 1100, CH: [560, 1290] };   // the wall of Part 5: x0..x1, top, foot
// the row of houses behind the wall (stage x -620..1700, y 380..1012); returns their window rects for the night lights
function paintTown() {
  const X0 = -620, Y0 = 380, w = 2320, h = 1120, gy = 632, [c, x] = K.mk(w, h), wins = [];
  let hx = 0;
  for (let i = 0; hx < w; i++) {
    const hw = 150 + K.rnd(i, 621) * 180, top = 70 + K.rnd(i, 622) * 160, sw = 16 + K.rnd(i, 623) * 18;
    const base = K.mix('#c9a47e', '#ae8a66', K.rnd(i, 624)), side = K.shade(base, -0.24);
    x.fillStyle = base; x.fillRect(hx, top, hw - sw, h - top);
    x.fillStyle = side; x.beginPath(); x.moveTo(hx + hw - sw, top); x.lineTo(hx + hw, top + 12); x.lineTo(hx + hw, h); x.lineTo(hx + hw - sw, h); x.closePath(); x.fill();
    x.fillStyle = K.shade(base, 0.1); x.fillRect(hx - 4, top - 14, hw - sw + 8, 16);
    if (K.rnd(i, 625) < 0.6) for (let j = 0; j < Math.floor((hw - sw) / 26); j++) if (j % 2 === 0) { x.fillStyle = K.shade(base, 0.06); x.fillRect(hx + j * 26, top - 26, 14, 13); }
    // roof poles sticking out under the parapet
    x.fillStyle = '#5a3e28';
    for (let j = 0; j < Math.floor((hw - sw) / 46); j++) { x.beginPath(); x.ellipse(hx + 22 + j * 46, top + 10, 5, 4, 0, 0, TAU); x.fill(); }
    for (let j = 0; j < 160; j++) K.dab(x, hx + K.rnd(i * 200 + j, 626) * hw, top + K.rnd(i * 200 + j, 627) * (gy - top), 20 + K.rnd(i * 200 + j, 628) * 60, 3 + K.rnd(i * 200 + j, 629) * 6, (K.rnd(i * 200 + j, 630) - 0.5) * 0.3, K.shade(base, (K.rnd(i * 200 + j, 631) - 0.5) * 0.18), 0.3, i * 200 + j, 3);
    // windows (small, arched) on two floors
    for (let fl = 0; fl < 2; fl++) {
      const wy = top + 46 + fl * 120;
      if (wy > gy - 120) continue;
      for (let j = 0; j < Math.floor((hw - sw - 30) / 62); j++) {
        const id = i * 40 + fl * 10 + j;
        if (K.rnd(id, 632) < 0.35) continue;
        const wx = hx + 30 + j * 62 + K.rnd(id, 633) * 10, ww = 18 + K.rnd(id, 634) * 6, wh = 28;
        x.fillStyle = '#3a2a20'; x.beginPath(); x.roundRect(wx, wy, ww, wh, [ww / 2, ww / 2, 1, 1]); x.fill();
        x.fillStyle = 'rgba(255,236,200,0.25)'; x.fillRect(wx - 2, wy + wh, ww + 4, 3);
        wins.push([X0 + wx + ww / 2, Y0 + wy + wh / 2, ww, wh, K.rnd(id, 635)]);
      }
    }
    // a door at the foot (only seen beyond the wall's ends)
    const dw = 40 + K.rnd(i, 636) * 14, dx = hx + (hw - sw) * (0.3 + 0.4 * K.rnd(i, 637));
    x.fillStyle = '#4a3020'; x.beginPath(); x.roundRect(dx, gy - 92, dw, 92, [dw / 2, dw / 2, 0, 0]); x.fill();
    x.strokeStyle = 'rgba(255,220,170,0.25)'; x.lineWidth = 2; x.stroke();
    hx += hw - 8 + K.rnd(i, 638) * 26;
  }
  return { c, x0: X0, y0: Y0, wins };
}
// far roofs in the haze (stage x -900..2100, y 520..900)
function paintSkyline() {
  const X0 = -900, Y0 = 520, w = 3000, h = 800, [c, x] = K.mk(w, h);
  let hx = 0;
  x.fillStyle = '#a49090';
  for (let i = 0; hx < w; i++) {
    const hw = 90 + K.rnd(i, 641) * 150, top = 40 + K.rnd(i, 642) * 110;
    x.fillRect(hx, top, hw, h - top);
    if (K.rnd(i, 643) < 0.3) { x.beginPath(); x.ellipse(hx + hw / 2, top, hw * 0.28, 26, 0, Math.PI, TAU); x.fill(); }
    hx += hw + K.rnd(i, 644) * 10;
  }
  x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(255,240,230,0.18)'; x.fillRect(0, 0, w, 120); x.globalCompositeOperation = 'source-over';
  return { c, x0: X0, y0: Y0 };
}
// the packed earth of the lane (stage x -700..1800, y 1004..1720)
function paintLane() {
  const X0 = -700, Y0 = 1004, w = 2500, h = 1060, [c, x] = K.mk(w, h);
  const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#a88a68'); g.addColorStop(0.08, '#c4a47c'); g.addColorStop(0.5, '#b89670'); g.addColorStop(1, '#9c7c58');
  x.fillStyle = g; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 1800; i++) {
    const v = Math.pow(K.rnd(i, 651), 1.2), py = v * h, s = 0.3 + v * 1.2;
    K.dab(x, K.rnd(i, 652) * w, py, (30 + K.rnd(i, 653) * 110) * s, (3 + K.rnd(i, 654) * 7) * s, (K.rnd(i, 655) - 0.5) * 0.06, K.shade('#b8966e', (K.rnd(i, 656) - 0.5) * 0.2), 0.25, i, 3);
  }
  x.lineCap = 'round';
  for (let k = 0; k < 4; k++) { const py = 120 + k * 120 + K.rnd(k, 657) * 40; x.strokeStyle = 'rgba(90,66,44,0.18)'; x.lineWidth = 6 + k * 3; x.beginPath(); x.moveTo(0, py); for (let xx = 0; xx <= w; xx += 40) x.lineTo(xx, py + 6 * Math.sin(xx / 260 + k)); x.stroke(); }
  for (let i = 0; i < 140; i++) {
    const v = K.rnd(i, 658), py = 10 + v * (h - 20), px = K.rnd(i, 659) * w, r = (2 + K.rnd(i, 660) * 5) * (0.5 + v);
    x.fillStyle = K.mix('#8a7a68', '#d4c8b4', K.rnd(i, 661)); x.beginPath(); x.ellipse(px, py, r * 1.4, r, 0, 0, TAU); x.fill();
    x.fillStyle = 'rgba(255,255,255,0.28)'; x.beginPath(); x.ellipse(px - r * 0.4, py - r * 0.4, r * 0.5, r * 0.3, 0, 0, TAU); x.fill();
  }
  for (let i = 0; i < 90; i++) { const px = K.rnd(i, 662) * w, py = 20 + K.rnd(i, 663) * (h - 30); x.strokeStyle = 'rgba(220,190,120,0.5)'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(px, py); x.lineTo(px + 14 + K.rnd(i, 664) * 10, py + (K.rnd(i, 665) - 0.5) * 6); x.stroke(); }
  const gs = x.createLinearGradient(0, 0, 0, 40); gs.addColorStop(0, 'rgba(50,34,20,0.4)'); gs.addColorStop(1, 'rgba(50,34,20,0)');
  x.fillStyle = gs; x.fillRect(0, 0, w, 40);
  return { c, x0: X0, y0: Y0 };
}
// the ground cut open under the wall (stage x -260..1320, y 1006..1920): strata, stones, roots, the foundation, the hollow
function paintEarth() {
  const X0 = -260, Y0 = 1006, w = 1580, h = 1300, [c, x] = K.mk(w, h);
  const st = [[0, '#8e6c4a'], [0.12, '#7c5c3e'], [0.3, '#6c4e36'], [0.55, '#5c412e'], [1, '#3e2c20']];
  const g = x.createLinearGradient(0, 0, 0, h); for (const [u, col] of st) g.addColorStop(u, col);
  x.fillStyle = g; x.fillRect(0, 0, w, h);
  for (let k = 0; k < 7; k++) {
    const py = 60 + k * 120 + K.rnd(k, 671) * 40;
    x.fillStyle = rgba(k % 2 ? '#4a3424' : '#9a7a58', 0.18); x.beginPath(); x.moveTo(0, py);
    for (let xx = 0; xx <= w; xx += 30) x.lineTo(xx, py + 14 * Math.sin(xx / 210 + k * 1.7) + 8 * Math.sin(xx / 67 + k));
    for (let xx = w; xx >= 0; xx -= 30) x.lineTo(xx, py + 26 + 14 * Math.sin(xx / 190 + k * 1.3) + 8 * Math.sin(xx / 53 + k));
    x.closePath(); x.fill();
  }
  for (let i = 0; i < 1500; i++) {
    const px = K.rnd(i, 672) * w, py = K.rnd(i, 673) * h;
    K.dab(x, px, py, 20 + K.rnd(i, 674) * 60, 3 + K.rnd(i, 675) * 5, (K.rnd(i, 676) - 0.5) * 0.3, K.shade(K.stopsAt(st, py / h), (K.rnd(i, 677) - 0.5) * 0.25), 0.3, i, 3);
  }
  for (let i = 0; i < 80; i++) {
    const px = K.rnd(i, 678) * w, py = 40 + K.rnd(i, 679) * (h - 40), r = 4 + Math.pow(K.rnd(i, 680), 2) * 22, rot = K.rnd(i, 682) * 3;
    const col = K.mix('#5a5046', '#857a6a', K.rnd(i, 681)) ;
    x.fillStyle = col; x.beginPath();
    for (let k = 0; k < 7; k++) { const a = rot + (k / 7) * TAU, rr2 = r * (0.75 + 0.35 * K.rnd(i * 7 + k, 690)); x.lineTo(px + Math.cos(a) * rr2 * 1.3, py + Math.sin(a) * rr2); }
    x.closePath(); x.fill();
    x.fillStyle = 'rgba(255,245,225,0.12)'; x.beginPath(); x.ellipse(px - r * 0.3, py - r * 0.4, r * 0.5, r * 0.22, 0, 0, TAU); x.fill();
    x.fillStyle = 'rgba(20,12,6,0.25)'; x.beginPath(); x.ellipse(px + r * 0.2, py + r * 0.55, r * 0.9, r * 0.25, 0, 0, TAU); x.fill();
  }
  // roots from the grass at the surface
  x.lineCap = 'round';
  for (let i = 0; i < 26; i++) {
    let px = K.rnd(i, 683) * w, py = 4, a = Math.PI / 2 + (K.rnd(i, 684) - 0.5) * 0.6, wd = 3 + K.rnd(i, 685) * 2;
    if (px > LN.X0 - X0 - 20 && px < LN.X1 - X0 + 20) continue;
    x.strokeStyle = 'rgba(70,46,26,0.7)';
    for (let j = 0; j < 12; j++) { const nx = px + Math.cos(a) * 14, ny = py + Math.sin(a) * 14; x.lineWidth = wd * (1 - j / 13); x.beginPath(); x.moveTo(px, py); x.lineTo(nx, ny); x.stroke(); px = nx; py = ny; a += (K.rnd(i * 20 + j, 686) - 0.5) * 0.7; }
  }
  // the foundation of the wall going down into the ground
  for (let row = 0; row < 4; row++) for (let bx = LN.X0 - X0 - 20 + (row % 2) * 50; bx < LN.X1 - X0 + 10; bx += 104) {
    const id = row * 50 + Math.round(bx);
    x.fillStyle = K.mix('#7a7266', '#9a8e7c', K.rnd(id, 687)); x.beginPath(); x.roundRect(bx, 6 + row * 30, 98, 27, 8); x.fill();
    x.fillStyle = 'rgba(255,248,230,0.16)'; x.fillRect(bx + 3, 6 + row * 30, 92, 4);
  }
  // the hollow where the chest lies (under the repaired part of the wall)
  const [cx, cy] = [LN.CH[0] - X0, LN.CH[1] - Y0];
  const gh = x.createRadialGradient(cx, cy - 30, 10, cx, cy - 30, 130); gh.addColorStop(0, 'rgba(24,14,8,0.85)'); gh.addColorStop(0.6, 'rgba(30,18,10,0.6)'); gh.addColorStop(1, 'rgba(30,18,10,0)');
  x.fillStyle = gh; x.beginPath(); x.ellipse(cx, cy - 30, 140, 90, 0, 0, TAU); x.fill();
  // the cut edge at the surface: grass, a light line
  x.fillStyle = '#b89670'; x.fillRect(0, 0, w, 6);
  for (let i = 0; i < 70; i++) {
    const px = K.rnd(i, 688) * w; if (px > LN.X0 - X0 && px < LN.X1 - X0) continue;
    for (let k = 0; k < 5; k++) { x.strokeStyle = k % 2 ? '#6a7a3c' : '#8a9248'; x.lineWidth = 2; x.beginPath(); x.moveTo(px + k * 3, 4); x.lineTo(px + k * 3 + (k - 2) * 3, -10 - K.rnd(i * 5 + k, 689) * 12); x.stroke(); }
  }
  return { c, x0: X0, y0: Y0 };
}
// the chest under the wall: bottom centre (x, y), width w; gl = gold glints (0..1)
function chest(ctx, t, x, y, w, gl, v) {
  const hgt = w * 0.5, lid = w * 0.2, wood = tc('#6a4426', v), wood2 = tc('#563620', v), band = tc('#b0883c', v), band2 = tc('#7a5c26', v);
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = 'rgba(10,6,2,0.45)'; ctx.beginPath(); ctx.ellipse(0, 2, w * 0.62, w * 0.07, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = wood; ctx.fillRect(-w / 2, -hgt, w, hgt);
  ctx.strokeStyle = wood2; ctx.lineWidth = 2;
  for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(-w / 2, -hgt * k / 4); ctx.lineTo(w / 2, -hgt * k / 4); ctx.stroke(); }
  ctx.fillStyle = wood; ctx.beginPath(); ctx.moveTo(-w / 2, -hgt); ctx.lineTo(-w / 2, -hgt - lid * 0.5); ctx.quadraticCurveTo(0, -hgt - lid * 1.6, w / 2, -hgt - lid * 0.5); ctx.lineTo(w / 2, -hgt); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,230,190,0.15)'; ctx.beginPath(); ctx.moveTo(-w / 2, -hgt - lid * 0.5); ctx.quadraticCurveTo(0, -hgt - lid * 1.6, w / 2, -hgt - lid * 0.5); ctx.quadraticCurveTo(0, -hgt - lid * 1.3, -w / 2, -hgt - lid * 0.5); ctx.fill();
  for (const bx of [-0.36, 0.36]) { ctx.fillStyle = band; ctx.fillRect(bx * w - w * 0.045, -hgt - lid * (1.05 - Math.abs(bx) * 1.2), w * 0.09, hgt + lid * (1.05 - Math.abs(bx) * 1.2)); ctx.fillStyle = band2; ctx.fillRect(bx * w + w * 0.025, -hgt - lid * 0.6, w * 0.02, hgt + lid * 0.6); }
  ctx.fillStyle = band; ctx.fillRect(-w / 2, -6, w, 6); ctx.fillRect(-w / 2, -hgt - 3, w, 6);
  ctx.fillStyle = band; ctx.beginPath(); ctx.roundRect(-w * 0.06, -hgt - 4, w * 0.12, w * 0.14, 3); ctx.fill();
  ctx.fillStyle = band2; ctx.beginPath(); ctx.arc(0, -hgt + w * 0.05, w * 0.018, 0, TAU); ctx.fill();
  ctx.restore();
  if (gl > 0.01) {
    // the seam under the lid shines a little; glints twinkle along it
    const sy = y - hgt;
    K.glow(ctx, x, sy, w * 0.8, '#ffcf6a', 0.35 * gl, 'lighter', 0.35);
    ctx.save(); ctx.globalAlpha = gl * (0.7 + 0.3 * Math.sin(t * 3)); ctx.strokeStyle = '#ffe08a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x - w * 0.46, sy + 1); ctx.lineTo(x + w * 0.46, sy + 1); ctx.stroke(); ctx.restore();
    for (let j = 0; j < 6; j++) {
      const a = Math.max(0, Math.sin(t * (1.6 + 0.5 * K.rnd(j, 691)) + j * 2.1));
      twinkle(ctx, x + (K.rnd(j, 692) - 0.5) * w * 0.9, sy + (K.rnd(j, 693) - 0.6) * w * 0.12, (5 + 6 * K.rnd(j, 694)) * (w / 120), gl * a * a);
    }
  }
}
// a vine climbing the wall: g = growth 0..1 (stage coords)
function vine(ctx, t, g, v) {
  if (g <= 0.01) return;
  const stem = tc('#4e5a2c', v), leaf = tc('#5e8a36', v), leaf2 = tc('#86a84a', v);
  const N = 60, n = Math.floor(N * g), pts = [];
  for (let i = 0; i <= N; i++) { const u = i / N; pts.push([712 - 250 * u + 22 * Math.sin(u * 9), 1000 - 440 * Math.pow(u, 0.8) + 12 * Math.sin(u * 13)]); }
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = stem; ctx.lineWidth = 4;
  ctx.beginPath(); for (let i = 0; i <= n; i++) (i ? ctx.lineTo(pts[i][0], pts[i][1]) : ctx.moveTo(pts[i][0], pts[i][1])); ctx.stroke();
  for (let i = 2; i <= n; i += 2) {
    const age = cl((n - i) / 8), [px, py] = pts[i], sd = i % 4 ? 1 : -1, r = 9 * age + 2, sw = Math.sin(t * 1.4 + i) * 0.15;
    ctx.fillStyle = i % 3 ? leaf : leaf2; ctx.save(); ctx.translate(px + sd * 8, py); ctx.rotate(sd * 0.7 + sw); ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.6, 0, 0, TAU); ctx.fill(); ctx.restore();
  }
  ctx.restore();
}
// grass along the foot of the wall: g = growth 0..1 (stage coords)
function footGrass(ctx, t, g, v) {
  const c1 = tc('#6a7a3a', v), c2 = tc('#94a04c', v);
  ctx.save(); ctx.lineCap = 'round';
  for (let j = 0; j < 22; j++) {
    const bx = LN.X0 + 10 + K.rnd(j, 791) * (LN.X1 - LN.X0 - 20), hh = (10 + 22 * K.rnd(j, 792)) * cl(g * 1.3 - K.rnd(j, 793) * 0.3);
    if (hh < 2) continue;
    for (let k = 0; k < 6; k++) { const lean = (k - 2.5) * 0.14 + 0.08 * Math.sin(t * 1.5 + j + k); ctx.strokeStyle = k % 2 ? c1 : c2; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(bx + k * 3, LN.WB + 2); ctx.quadraticCurveTo(bx + k * 3 + lean * hh * 0.3, LN.WB - hh * 0.6, bx + k * 3 + lean * hh, LN.WB - hh); ctx.stroke(); }
  }
  ctx.restore();
}
// the lane: the far roofs and palms, the house fronts and the upright wall of Part 5, the lane (or the ground cut open).
// o: {moon, sun(ctx, hy), figs, prints, cut 0..1, chest 0..1 (glints), vine 0..1, shade
// (shadow edge on the wall, stage x), lit (window lights), birds(ctx), skyDrift}
function laneSet(ctx, t, c, v, o = {}) {
  const P = pal(v), nW = wOf(v, 'night'), hy = pt(par(c, 0.15), 0, 900)[1];
  reset(ctx);
  skyV(ctx, v, { y: hy + 120 - 1400, drift: o.skyDrift ?? t * 4 });
  if (nW > 0.02) { K.stars(ctx, t, { n: 160, y0: 20, y1: hy - 120, a: nW, seed: 17 }); if (o.moon) K.moon(ctx, o.moon.x, o.moon.y, 34, nW * (o.moon.a ?? 1), { phase: 0.85, side: -1 }); }
  if (o.sun) o.sun(ctx, hy);
  { const cp = par(c, 0.35); ctx.save(); setCam(ctx, cp); dv(ctx, A.skyline.c, v, A.skyline.x0, A.skyline.y0); ctx.restore(); }
  hazeBand(ctx, pt(par(c, 0.35), 0, 860)[1], 60, P.A.haze, 0.35 * (1 - nW * 0.6));
  { const cp = par(c, 0.6); ctx.save(); setCam(ctx, cp);
    for (const [px, ph, sd] of [[-120, 330, 3], [330, 380, 5], [880, 350, 7], [1240, 300, 9]]) palm(ctx, t, px, 980, ph, v, { seed: sd, lean: sd % 2 ? 0.07 : -0.05 });
    dv(ctx, A.town.c, v, A.town.x0, A.town.y0);
    const lit = o.lit ?? nW;
    if (lit > 0.02) for (const [wx, wy, ww, wh, r] of A.town.wins) {
      if (r > 0.55) continue;
      const f = 0.85 + 0.15 * Math.sin(t * (2 + r * 5) + r * 40);
      ctx.fillStyle = rgba('#ffc878', 0.85 * lit * f); ctx.beginPath(); ctx.roundRect(wx - ww / 2, wy - wh / 2, ww, wh, [ww / 2, ww / 2, 1, 1]); ctx.fill();
      K.glow(ctx, wx, wy, 46, '#ffb050', 0.4 * lit * f);
    }
    ctx.restore(); }
  // the lane, the house fronts of Part 5 beside the wall (lamps at night), the wall upright
  const cut = o.cut || 0, lamp = o.lit ?? nW, wt = GB - WALL.h + 46;
  ctx.save(); setCam(ctx, c);
  if (cut < 0.999) dv(ctx, A.lane.c, v, A.lane.x0, A.lane.y0);
  dv(ctx, A.row, v, RX0, GB - RB);
  windows(ctx, t, v, lamp);
  for (const hs of HOUSES) leak(ctx, hs.door, lamp * (0.85 + 0.15 * Math.sin(t * 2.7 + hs.door)));
  ctx.restore();
  wallDraw(ctx, c, t, { v }, 0);
  ctx.save(); setCam(ctx, c);
  if (o.shade != null && nW < 0.98) {
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = rgba('#5a4a6a', 0.45 * (1 - nW));
    ctx.beginPath(); ctx.moveTo(WALL.x0, wt); ctx.lineTo(o.shade, wt); ctx.lineTo(o.shade + 70, GB + 4); ctx.lineTo(WALL.x0, GB + 4); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  vine(ctx, t, o.vine ?? 0, v);
  if (nW > 0.02) {
    // moonlight on the face of the wall
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    const gm = ctx.createLinearGradient(0, wt, 0, GB); gm.addColorStop(0, rgba('#6a80c8', 0.3 * nW)); gm.addColorStop(1, rgba('#2a3466', 0.1 * nW));
    ctx.fillStyle = gm; ctx.fillRect(WALL.x0, wt, WALL.x1 - WALL.x0, GB - wt);
    ctx.restore();
  }
  if (cut > 0.001) {
    ctx.globalAlpha = cut; dv(ctx, A.earth.c, v, A.earth.x0, A.earth.y0); ctx.globalAlpha = 1;
    ctx.strokeStyle = rgba('#fff0d0', 0.5 * cut); ctx.lineWidth = 3 / c.z; ctx.beginPath(); ctx.moveTo(-400, LN.WB); ctx.lineTo(1500, LN.WB); ctx.stroke();
    ctx.globalAlpha = cut; chest(ctx, t, LN.CH[0], LN.CH[1], 120, o.chest || 0, v); ctx.globalAlpha = 1;
    if ((o.chest || 0) > 0.05) K.motes(ctx, t, { n: 16, x0: LN.CH[0] - 120, x1: LN.CH[0] + 120, y0: LN.CH[1] - 140, y1: LN.CH[1] + 10, col: '#ffe0a0', a: 0.5 * o.chest * cut, r: [1, 2.4], rise: 6, seed: 29 });
  }
  if (cut < 0.5) rubble(ctx, { v });
  if (o.grass) footGrass(ctx, t, o.grass, v);
  if (o.prints && cut < 0.5) o.prints(ctx, P);
  if (o.birds) o.birds(ctx);
  ctx.restore();
  if (o.figs) o.figs(ctx, P);
  reset(ctx);
}

// ================================================================== the wall of Part 5 (copied from mk_p5.js: the same wall)
// the tall old mud-brick wall on its stone footing (patchy plaster, stepped cracks, broken top with grass), free-standing
// between an alley and an empty lot, here UPRIGHT as al-Khidr left it at the end of Part 5; the house fronts on either
// side are Part 5's neighbours of the wall. Part 5's stage x 2470 is x 365 here; the foot GB is the lane line LN.WB.
const GB = 1010, RX0 = -400, RW = 1900, RH = 820, RB = 800, DW = 122, DHt = 252;
const WALL = { x0: 365, x1: 755, h: 620, lean: 0 };
const WC = { w: 440, h: 720, x0: 25, base: 700 };
const HOUSES = [
  { x0: -115, x1: 255, h: 420, col: '#d2a878', door: 70, wins: [[185, 292]], par: 'step', shut: true },
  { x0: 925, x1: 1395, h: 430, col: '#c99a6a', door: 1155, wins: [[1005, 292], [1315, 300]], par: 'solid', shut: true },
];
function brickPatch(x, cx, cy, w, h, col, seed) {
  x.save();
  x.beginPath();
  for (let i = 0; i <= 26; i++) {
    const a = (i / 26) * TAU, r = 1 + 0.32 * (K.rnd(i, seed) - 0.5) * 2;
    const px = cx + ((Math.cos(a) * w) / 2) * r, py = cy + ((Math.sin(a) * h) / 2) * r;
    i ? x.lineTo(px, py) : x.moveTo(px, py);
  }
  x.closePath(); x.clip();
  x.fillStyle = K.shade(col, -0.34); x.fillRect(cx - w, cy - h, 2 * w, 2 * h);
  const bw = 44, bh = 16;
  for (let r = 0; r * bh < h * 1.6; r++) for (let k = -1; k * bw < w * 1.6; k++) {
    const bx = cx - w * 0.8 + k * bw + (r % 2) * (bw / 2), by = cy - h * 0.8 + r * bh;
    x.fillStyle = K.shade(col, -0.1 + (K.rnd(r * 31 + k, seed + 1) - 0.5) * 0.16); x.fillRect(bx + 1.5, by + 1.5, bw - 3, bh - 3);
  }
  x.restore();
}
function leafP(x, x0, y0, w, h, dark = 0) {
  if (w < 1) return;
  x.fillStyle = K.shade('#6e4428', -dark); x.fillRect(x0, y0, w, h);
  const n = Math.max(1, Math.round(w / 22));
  x.strokeStyle = rgba('#2a1608', 0.55); x.lineWidth = 2;
  for (let i = 1; i < n; i++) { x.beginPath(); x.moveTo(x0 + (w * i) / n, y0 + 2); x.lineTo(x0 + (w * i) / n, y0 + h - 2); x.stroke(); }
  x.fillStyle = K.shade('#5a361e', -dark); x.fillRect(x0, y0 + h * 0.18, w, 12); x.fillRect(x0, y0 + h * 0.72, w, 12);
  x.fillStyle = rgba('#d8b070', 0.7 * (1 - dark));
  for (const yy of [y0 + h * 0.18 + 6, y0 + h * 0.72 + 6]) for (let i = 0; i < n; i++) { x.beginPath(); x.arc(x0 + (w * (i + 0.5)) / n, yy, 2.2, 0, TAU); x.fill(); }
  x.fillStyle = rgba('#ffe0b0', 0.12 * (1 - dark)); x.fillRect(x0, y0, 3, h);
}
function paintHouseBlock(x, hs, i) {
  const X0 = hs.x0 - RX0, X1 = hs.x1 - RX0, w = X1 - X0, top = RB - hs.h, sd = 300 + i * 17;
  const topY = (xx) => top + 5 * (K.fbm1(xx / 80, sd, 3) - 0.5) * 2;
  const col = hs.col;
  // the parapet over the roof
  x.fillStyle = K.shade(col, -0.04);
  if (hs.par === 'step') {
    for (let px = X0 + 8; px + 30 <= X1 - 4; px += 46) {
      x.beginPath(); x.moveTo(px, top + 4); x.lineTo(px, top - 12); x.lineTo(px + 6, top - 12); x.lineTo(px + 6, top - 24); x.lineTo(px + 24, top - 24);
      x.lineTo(px + 24, top - 12); x.lineTo(px + 30, top - 12); x.lineTo(px + 30, top + 4); x.closePath(); x.fill();
    }
  } else {
    x.fillRect(X0, top - 20, w, 24);
    x.fillStyle = K.shade(col, -0.45);
    for (let px = X0 + 26; px < X1 - 20; px += 58) { x.beginPath(); x.moveTo(px - 7, top - 2); x.lineTo(px, top - 14); x.lineTo(px + 7, top - 2); x.closePath(); x.fill(); }
  }
  // the body
  x.save();
  x.beginPath(); x.moveTo(X0, RB + 4); for (let xx = X0; xx <= X1; xx += 6) x.lineTo(xx, topY(xx)); x.lineTo(X1, topY(X1)); x.lineTo(X1, RB + 4); x.closePath();
  const g = x.createLinearGradient(0, top, 0, RB); g.addColorStop(0, K.shade(col, 0.06)); g.addColorStop(0.72, col); g.addColorStop(1, K.shade(col, -0.2));
  x.fillStyle = g; x.fill(); x.clip();
  for (let k = 0; k < (w * hs.h) / 230; k++) {
    K.dab(x, X0 + K.rnd(k, sd) * w, top + K.rnd(k, sd + 1) * hs.h, 16 + K.rnd(k, sd + 2) * 60, 3 + K.rnd(k, sd + 3) * 7, (K.rnd(k, sd + 4) - 0.5) * 0.25,
      K.shade(col, (K.rnd(k, sd + 5) - 0.5) * 0.18), 0.28, k + sd * 1000, 3);
  }
  for (let p = 0; p < 3; p++) brickPatch(x, X0 + 50 + K.rnd(p, sd + 6) * (w - 130), top + 80 + K.rnd(p, sd + 7) * (hs.h - 200), 60 + K.rnd(p, sd + 8) * 70, 36 + K.rnd(p, sd + 9) * 40, col, sd + p * 5);
  // the shade under the parapet, the damp at the foot, rain streaks under the spout
  const gt = x.createLinearGradient(0, top, 0, top + 40); gt.addColorStop(0, 'rgba(40,24,14,0.3)'); gt.addColorStop(1, 'rgba(40,24,14,0)'); x.fillStyle = gt; x.fillRect(X0, top - 4, w, 44);
  const gd = x.createLinearGradient(0, RB - 60, 0, RB); gd.addColorStop(0, 'rgba(60,40,26,0)'); gd.addColorStop(1, 'rgba(60,40,26,0.32)'); x.fillStyle = gd; x.fillRect(X0, RB - 60, w, 64);
  const spx = X0 + w * (0.3 + 0.4 * K.rnd(i, sd + 11));
  const gs = x.createLinearGradient(0, top + 20, 0, RB); gs.addColorStop(0, 'rgba(70,46,30,0.3)'); gs.addColorStop(1, 'rgba(70,46,30,0)');
  x.fillStyle = gs; x.fillRect(spx - 10, top + 20, 20, hs.h - 40);
  // light from the left: the left edge lit, the right edge in shade
  const gl = x.createLinearGradient(X0, 0, X1, 0); gl.addColorStop(0, 'rgba(255,240,210,0.14)'); gl.addColorStop(0.18, 'rgba(255,240,210,0)'); gl.addColorStop(0.82, 'rgba(40,24,14,0)'); gl.addColorStop(1, 'rgba(40,24,14,0.24)');
  x.fillStyle = gl; x.fillRect(X0, top - 30, w, hs.h + 40);
  x.restore();
  // the ends of the palm-trunk rafters, the spout
  for (let px = X0 + 24; px < X1 - 14; px += 50) {
    x.fillStyle = '#5a3c26'; x.beginPath(); x.ellipse(px, top + 30, 8, 7, 0, 0, TAU); x.fill();
    x.fillStyle = 'rgba(255,220,170,0.25)'; x.beginPath(); x.ellipse(px - 2, top + 28, 3.5, 3, 0, 0, TAU); x.fill();
  }
  x.fillStyle = '#5e4028'; x.fillRect(spx - 6, top + 8, 12, 9); x.fillRect(spx - 4, top + 8, 8, 30);
  // windows (recess, lintel, sill; the grille and the lamp are drawn per frame)
  for (const [wx, hh] of hs.wins) {
    const cx = wx - RX0, cy = RB - hh;
    x.fillStyle = '#24160e'; x.fillRect(cx - 25, cy - 31, 50, 62);
    x.fillStyle = 'rgba(0,0,0,0.3)'; x.fillRect(cx - 25, cy - 31, 50, 8);
    x.fillStyle = '#5a3c26'; x.fillRect(cx - 38, cy - 44, 76, 12);
    x.fillStyle = K.shade(col, 0.12); x.fillRect(cx - 31, cy + 31, 62, 6);
  }
  // the door: lintel beam, jambs, threshold; the opening (the room is drawn per frame), or a shut leaf
  const dx = hs.door - RX0;
  x.fillStyle = '#1a100a'; x.fillRect(dx - DW / 2, RB - DHt, DW, DHt);
  if (hs.shut) leafP(x, dx - DW / 2, RB - DHt, DW, DHt, 0);
  x.fillStyle = K.shade(col, 0.1); x.fillRect(dx - DW / 2 - 10, RB - DHt, 10, DHt); x.fillRect(dx + DW / 2, RB - DHt, 10, DHt);
  x.fillStyle = '#4e3220'; x.fillRect(dx - DW / 2 - 24, RB - DHt - 18, DW + 48, 18);
  x.fillStyle = 'rgba(255,220,170,0.18)'; x.fillRect(dx - DW / 2 - 24, RB - DHt - 18, DW + 48, 4);
  x.fillStyle = '#a89a88'; x.fillRect(dx - DW / 2 - 8, RB - 6, DW + 16, 8);
}
function paintWall() {
  const ww = WALL.x1 - WALL.x0, [c, x] = K.mk(WC.w, WC.h), X0 = WC.x0, X1 = WC.x0 + ww, B = WC.base, TOP = B - WALL.h;
  const colW = 44, n = Math.ceil(ww / colW);
  const colTop = (k) => { const r = K.rnd(k, 501); return TOP + (r < 0.22 ? 34 : r < 0.42 ? 17 : 0) + (k >= n - 2 ? 12 : 0); };
  const path = () => {
    x.beginPath(); x.moveTo(X0, B + 4);
    for (let k = 0; k < n; k++) { const a = X0 + k * colW, b = Math.min(X1, a + colW), y = colTop(k); x.lineTo(a, y); x.lineTo(b, y); }
    x.lineTo(X1, B + 4); x.closePath();
  };
  const g = x.createLinearGradient(0, TOP, 0, B); g.addColorStop(0, '#b48a62'); g.addColorStop(1, '#9a7452');
  path(); x.fillStyle = g; x.fill();
  x.save(); path(); x.clip();
  // mortar (the base colour) and the courses of mud bricks
  x.fillStyle = '#7a5a40'; x.fillRect(X0, TOP - 40, ww, WALL.h + 50);
  const bw = 44, bh = 17;
  for (let r = 0; TOP - 10 + r * bh < B; r++) for (let k = -1; k * bw < ww + bw; k++) {
    const bx = X0 + k * bw + (r % 2) * (bw / 2), by = TOP - 10 + r * bh;
    x.fillStyle = K.shade('#b88c62', -0.06 + (K.rnd(r * 37 + k, 511) - 0.5) * 0.2); x.fillRect(bx + 1.6, by + 1.6, bw - 3.2, bh - 3.2);
  }
  // patches of old plaster (more of it low down), with crumbling edges
  for (let p = 0; p < 9; p++) {
    const cx = X0 + K.rnd(p, 521) * ww, cy = TOP + 120 + Math.pow(K.rnd(p, 522), 0.7) * (WALL.h - 180), rw = 70 + K.rnd(p, 523) * 110, rh = 50 + K.rnd(p, 524) * 90;
    x.fillStyle = K.shade('#d2aa7a', (K.rnd(p, 525) - 0.5) * 0.1);
    x.beginPath();
    for (let i = 0; i <= 30; i++) { const a = (i / 30) * TAU, rr = 1 + 0.3 * (K.fbm1(i * 0.7, 526 + p, 2) - 0.5) * 2; const px = cx + Math.cos(a) * rw * rr, py = cy + Math.sin(a) * rh * rr; i ? x.lineTo(px, py) : x.moveTo(px, py); }
    x.closePath(); x.fill();
    for (let k = 0; k < 40; k++) K.dab(x, cx + (K.rnd(k, 527 + p) - 0.5) * rw * 1.8, cy + (K.rnd(k, 528 + p) - 0.5) * rh * 1.8, 10 + K.rnd(k, 529) * 30, 3 + K.rnd(k, 530) * 4, 0, K.shade('#cfa676', (K.rnd(k, 531) - 0.5) * 0.2), 0.35, k + p * 100, 3);
  }
  // the stone footing
  for (let r = 0; r < 4; r++) for (let k = 0; k < 12; k++) {
    const sx = X0 - 10 + k * 38 + (r % 2) * 18 + (K.rnd(r * 13 + k, 541) - 0.5) * 8, sy = B - 10 - r * 19, sw = 30 + K.rnd(r * 13 + k, 542) * 12, sh = 16 + K.rnd(r * 13 + k, 543) * 5;
    x.fillStyle = K.mix('#7a6e62', '#b0a290', K.rnd(r * 13 + k, 544)); x.beginPath(); x.ellipse(sx, sy, sw / 2, sh / 2, 0, 0, TAU); x.fill();
    x.fillStyle = 'rgba(255,255,255,0.18)'; x.beginPath(); x.ellipse(sx - sw * 0.12, sy - sh * 0.18, sw * 0.25, sh * 0.16, 0, 0, TAU); x.fill();
  }
  // rain streaks from the top, the damp at the foot
  for (let k = 0; k < 7; k++) {
    const sx = X0 + 20 + K.rnd(k, 551) * (ww - 40), len = 120 + K.rnd(k, 552) * 260;
    const gs = x.createLinearGradient(0, TOP, 0, TOP + len); gs.addColorStop(0, 'rgba(60,40,28,0.32)'); gs.addColorStop(1, 'rgba(60,40,28,0)');
    x.fillStyle = gs; x.fillRect(sx - 6 - K.rnd(k, 553) * 6, TOP, 12 + K.rnd(k, 554) * 10, len);
  }
  const gd = x.createLinearGradient(0, B - 110, 0, B); gd.addColorStop(0, 'rgba(50,34,24,0)'); gd.addColorStop(1, 'rgba(50,34,24,0.4)'); x.fillStyle = gd; x.fillRect(X0, B - 110, ww, 114);
  // cracks (stepped along the joints): from the broken top on the right down through the wall, and two smaller ones
  const crack = (pts, wdt) => {
    x.lineJoin = 'round'; x.lineCap = 'round';
    x.strokeStyle = 'rgba(30,18,10,0.85)'; x.lineWidth = wdt; x.beginPath(); pts.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); x.stroke();
    x.strokeStyle = 'rgba(255,230,190,0.3)'; x.lineWidth = wdt * 0.4; x.beginPath(); pts.forEach((p, i) => (i ? x.lineTo(p[0] + wdt * 0.6, p[1] + 1) : x.moveTo(p[0] + wdt * 0.6, p[1] + 1))); x.stroke();
  };
  const stepped = (sx, sy, n2, dir, seed) => { const pts = [[sx, sy]]; let px = sx, py = sy; for (let i = 0; i < n2; i++) { py += bh; px += dir * (bw / 2) * (K.rnd(i, seed) < 0.75 ? 1 : 0) + (K.rnd(i, seed + 1) - 0.5) * 6; pts.push([px, py]); } return pts; };
  crack(stepped(X1 - 60, TOP + 14, 17, -1, 561), 5);
  crack(stepped(X1 - 150, TOP + 160, 8, -1, 563), 3.5);
  crack(stepped(X0 + 90, TOP + 60, 9, 1, 565), 3);
  crack(stepped(X0 + 240, TOP + 390, 6, -1, 567), 2.5);
  // light from the left, shade on the right
  const gl = x.createLinearGradient(X0, 0, X1, 0); gl.addColorStop(0, 'rgba(255,236,206,0.16)'); gl.addColorStop(0.25, 'rgba(255,236,206,0)'); gl.addColorStop(0.8, 'rgba(30,18,10,0)'); gl.addColorStop(1, 'rgba(30,18,10,0.3)');
  x.fillStyle = gl; x.fillRect(X0, TOP - 40, ww, WALL.h + 50);
  x.restore();
  // the broken top catches the light
  x.strokeStyle = 'rgba(255,236,200,0.45)'; x.lineWidth = 2.5;
  x.beginPath(); for (let k = 0; k < n; k++) { const a = X0 + k * colW, b = Math.min(X1, a + colW), y = colTop(k) + 1.5; k ? x.lineTo(a, y) : x.moveTo(a, y); x.lineTo(b, y); } x.stroke();
  // where the dust trickles from (canvas coords): the top on the right, and the cracks
  const src = [[X1 - 30, colTop(n - 1) + 6], [X1 - 80, colTop(n - 2) + 6], [X1 - 130, colTop(n - 3) + 4], [X1 - 60, TOP + 120], [X1 - 105, TOP + 210], [X0 + 110, TOP + 120], [X1 - 150, TOP + 260]];
  const grass = [[X0 + 70, colTop(1)], [X0 + 200, colTop(4)], [X1 - 110, colTop(n - 3)]];
  return { c, src, grass, topRight: [X1 - 26, colTop(n - 1) + 14], tops: [...Array(n).keys()].map(colTop) };
}
// stage point of a wall canvas point, the wall leaning `lean`
function wallPt(cx, cy, lean) { const sx = WALL.x0 - WC.x0 + cx, sy = GB - WC.base + cy; return [sx + Math.tan(lean) * (GB - sy), sy]; }
function wallDraw(ctx, c, t, P, lean) {
  const v = P.v, k = -Math.tan(lean);
  ctx.save(); setCam(ctx, c);
  ctx.fillStyle = 'rgba(30,20,24,0.28)'; ctx.beginPath(); ctx.ellipse((WALL.x0 + WALL.x1) / 2 + 20, GB + 8, (WALL.x1 - WALL.x0) * 0.64, 20, 0, 0, TAU); ctx.fill();
  ctx.transform(1, 0, k, 1, -k * GB, 0);
  // the end of the wall (its thickness) on the side the camera sees
  const fr = cl((c.fx - WALL.x1) * 0.03, 0, 22), fl = cl((WALL.x0 - c.fx) * 0.03, 0, 22), face = tc('#8a6444', v);
  if (fr > 0.5) { ctx.fillStyle = face; ctx.fillRect(WALL.x1 - 2, GB - WALL.h + 40, fr + 2, WALL.h - 40); }
  if (fl > 0.5) { ctx.fillStyle = face; ctx.fillRect(WALL.x0 - fl, GB - WALL.h + 20, fl + 2, WALL.h - 20); }
  dv(ctx, A.wall.c, v, WALL.x0 - WC.x0, GB - WC.base);
  // dry grass on the top, in the wind
  const ox = WALL.x0 - WC.x0, oy = GB - WC.base, g1 = tc('#8a8448', v), g2 = tc('#b8aa66', v);
  for (const [i, [gx, gy]] of A.wall.grass.entries()) {
    for (let j = 0; j < 9; j++) {
      const l = 26 + K.rnd(j, 571 + i) * 30, lean2 = (j - 4) * 0.12 + 0.22 * Math.sin(t * 1.6 + i + j * 0.3) + 0.12;
      blade(ctx, ox + gx + (j - 4) * 4, oy + gy + 2, ox + gx + (j - 4) * 4 + lean2 * l * 0.3, oy + gy - l * 0.6, ox + gx + (j - 4) * 4 + lean2 * l, oy + gy - l, 4, j % 3 ? g1 : g2);
    }
  }
  ctx.restore();
}
// rubble at the foot of the wall (fallen bits of mud brick)
function rubble(ctx, P) {
  for (let i = 0; i < 26; i++) {
    const x = WALL.x0 + 10 + K.rnd(i, 581) * 520, y = GB + 4 + K.rnd(i, 582) * 30, r = 4 + K.rnd(i, 583) * 9;
    ctx.fillStyle = tc(K.mix('#8a6a4c', '#b89068', K.rnd(i, 584)), P.v); ctx.beginPath(); ctx.ellipse(x, y, r * 1.3, r * 0.8, K.rnd(i, 585), 0, TAU); ctx.fill();
  }
}
function leak(ctx, X, a) {
  if (a <= 0.02) return;
  const x0 = X - DW / 2;
  ctx.save(); ctx.strokeStyle = rgba('#ffc070', 0.85 * a); ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x0 + 3, GB - 2); ctx.lineTo(x0 + DW - 3, GB - 2); ctx.moveTo(x0 + DW - 1.5, GB - DHt + 5); ctx.lineTo(x0 + DW - 1.5, GB - 4); ctx.stroke(); ctx.restore();
  K.glow(ctx, X, GB + 6, 90, '#ffb050', 0.3 * a, 'lighter', 0.3);
}
function paintRow() {
  const [c, x] = K.mk(RW, RH);
  HOUSES.forEach((hs, i) => paintHouseBlock(x, hs, i + 4));
  return c;
}
// the house windows: the lamps behind the grilles at night (as in Part 5)
function windows(ctx, t, v, lamp) {
  const bar = tc('#6a4a2e', v), dark = tc('#24160e', v);
  HOUSES.forEach((hs, i) => hs.wins.forEach(([wx, hh], j) => {
    const x0 = wx - 25, y0 = GB - hh - 31, id = i * 7 + j, la = K.rnd(id, 601) > 0.15 ? lamp * (0.88 + 0.12 * Math.sin(t * (5 + 3 * K.rnd(id, 602)) + id) * Math.sin(t * 2.3 + j)) : 0;
    if (la > 0.02) { ctx.fillStyle = K.mix(dark, '#ffb860', la * 0.85); ctx.fillRect(x0, y0, 50, 62); K.glow(ctx, wx, y0 + 31, 80, '#ffb050', 0.32 * la, 'lighter'); }
    ctx.fillStyle = bar; for (const k of [-1, 0, 1]) ctx.fillRect(wx + k * 13 - 2, y0, 4, 62); ctx.fillRect(x0, y0 + 27, 50, 4);
  }));
}
// the stage y of the wall's broken top at stage x
const wallTopAt = (x) => { const k = cl(Math.floor((x - WALL.x0) / 44), 0, A.wall.tops.length - 1); return GB - WC.base + A.wall.tops[k]; };

// ================================================================== the harbour at dawn
const HB = { HY: 760, SHIP: [700, 1032, 0.62] };   // the ship of Part 3 at scale 0.62
function pier(ctx, t, v, P, ropeTo) {
  const wood = tc('#5e4430', v), wood2 = tc('#7a5a3e', v), dark = tc('#3a2a1e', v);
  // posts into the water (with reflections)
  for (let px = -380; px <= 300; px += 85) {
    ctx.fillStyle = dark; ctx.fillRect(px - 9, 1000, 18, 120);
    ctx.save(); ctx.globalAlpha = 0.25; for (let j = 0; j < 6; j++) ctx.fillRect(px - 9 + Math.sin(t * 1.7 + j + px) * 3, 1120 + j * 12, 18, 10); ctx.restore();
  }
  ctx.fillStyle = wood; ctx.fillRect(-420, 980, 740, 28);
  ctx.fillStyle = wood2; ctx.fillRect(-420, 980, 740, 6);
  ctx.strokeStyle = 'rgba(30,20,12,0.5)'; ctx.lineWidth = 2; for (let px = -400; px < 320; px += 46) { ctx.beginPath(); ctx.moveTo(px, 984); ctx.lineTo(px, 1008); ctx.stroke(); }
  // mooring post at the end, the rope to the ship
  ctx.fillStyle = dark; ctx.fillRect(282, 930, 22, 60);
  ctx.fillStyle = wood2; ctx.fillRect(278, 926, 30, 8);
  if (ropeTo) {
    const [rx, ry] = ropeTo, sag = 26 + 10 * Math.sin(t * 1.05 + 1);
    ctx.strokeStyle = tc('#8a7454', v); ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(293, 944); ctx.quadraticCurveTo((293 + rx) / 2, Math.max(944, ry) + sag, rx, ry); ctx.stroke();
  }
  // net drying on two poles, swaying in the breeze
  ctx.strokeStyle = dark; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-250, 982); ctx.lineTo(-250, 720); ctx.moveTo(30, 982); ctx.lineTo(30, 720); ctx.stroke();
  ctx.strokeStyle = tc('#4a3a2a', v); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-250, 726); ctx.lineTo(30, 726); ctx.stroke();
  const netCol = tc('#3c4a44', v), sw = Math.sin(t * 1.2) * 10;
  ctx.strokeStyle = rgba(netCol, 0.75); ctx.lineWidth = 1.6;
  const NX = 14, NY = 10, np = (i, j) => { const u = i / NX, vv = j / NY; return [-246 + u * 272 + sw * vv * Math.sin(u * Math.PI), 730 + vv * (150 + 40 * Math.sin(Math.PI * u)) + 4 * Math.sin(t * 1.6 + i * 0.7) * vv]; };
  for (let i = 0; i <= NX; i++) { ctx.beginPath(); for (let j = 0; j <= NY; j++) { const [px, py] = np(i, j); j ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); }
  for (let j = 0; j <= NY; j++) { ctx.beginPath(); for (let i = 0; i <= NX; i++) { const [px, py] = np(i, j); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); }
  ctx.fillStyle = tc('#c8b088', v); for (let i = 0; i <= NX; i += 3) { const [px, py] = np(i, NY); ctx.beginPath(); ctx.arc(px, py + 3, 5, 0, TAU); ctx.fill(); }
  // on the deck: a coil of rope, a crate, two oars leaning, a clay jar, a fish trap
  ctx.strokeStyle = tc('#9a8458', v); ctx.lineWidth = 4;
  for (let r = 0; r < 4; r++) { ctx.beginPath(); ctx.ellipse(170, 972 - r * 5, 34 - r * 3, 9, 0, 0, TAU); ctx.stroke(); }
  ctx.fillStyle = wood2; ctx.fillRect(-120, 920, 76, 60); ctx.strokeStyle = dark; ctx.lineWidth = 3; ctx.strokeRect(-120, 920, 76, 60); ctx.beginPath(); ctx.moveTo(-120, 950); ctx.lineTo(-44, 950); ctx.stroke();
  ctx.strokeStyle = wood2; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-330, 980); ctx.lineTo(-290, 760); ctx.moveTo(-310, 980); ctx.lineTo(-262, 770); ctx.stroke();
  ctx.fillStyle = wood2; ctx.beginPath(); ctx.ellipse(-286, 770, 10, 34, 0.18, 0, TAU); ctx.ellipse(-258, 780, 10, 34, 0.22, 0, TAU); ctx.fill();
  ctx.fillStyle = tc('#a8643a', v); ctx.beginPath(); ctx.ellipse(-10, 950, 26, 32, 0, 0, TAU); ctx.fill(); ctx.fillRect(-10 - 10, 912, 20, 10);
  ctx.strokeStyle = tc('#8a7048', v); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(90, 950, 40, 28, 0, 0, TAU); ctx.stroke();
  for (let k = -3; k <= 3; k++) { ctx.beginPath(); ctx.moveTo(90 + k * 11, 924); ctx.lineTo(90 + k * 11, 976); ctx.stroke(); }
}
// o: {ships(ctx, cf, hy, P) far ships (stage under the far camera), shipWind, fg}
function harbourSet(ctx, t, c, v, o = {}) {
  const P = pal(v), cS = par(c, 0.12), hy = pt(cS, 0, HB.HY)[1], ox = (c.fx - 540) * c.z, dW = wOf(v, 'dawn');
  reset(ctx);
  skyV(ctx, v, { y: hy + 110 - 1400, drift: ox * 0.03 + t * 4 });
  nightSky(ctx, t, v, hy);
  if (dW > 0.02) { K.glow(ctx, 300 - ox * 0.08, hy + 4, 460, '#ffcf98', 0.3 * dW, 'lighter', 0.3); K.glow(ctx, 300 - ox * 0.08, hy + 2, 170, '#fff0d0', 0.22 * dW, 'lighter', 0.25); }
  { const ch = par(c, 0.05); ctx.save(); setCam(ctx, ch); tile(ctx, A.hills, v, -1400, HB.HY - A.hills.height + 6, ch); ctx.restore(); }
  // the far plane: its horizon line is put exactly on the sea's horizon
  const cf0 = par(c, 0.3), cf = C(cf0.fx, cf0.fy, cf0.z, cf0.sx, hy - (HB.HY - cf0.fy) * cf0.z);
  ctx.save(); setCam(ctx, cf); fortress(ctx, t, v, HB.HY); ctx.restore();
  gulls(ctx, t, { n: 5, y: hy - 430, seed: 9, ox: ox * 0.25, a: 0.55, col: '#3e4258' });
  sea(ctx, t, P.A, { hy, y1: H + 40, ox, zs: c.z, seed: 5, rows: 26, drift: 9 });
  if (o.ships) { ctx.save(); setCam(ctx, cf); o.ships(ctx, cf, P); ctx.restore(); }
  hazeBand(ctx, hy, 22, P.A.haze, 0.35);
  ctx.save(); setCam(ctx, c);
  // the ship first (the pier is in front of its stern), then the pier and its rope
  const [sx, sy0, sz] = HB.SHIP;
  const at = ship(ctx, t, sx, sy0, sz, { v, furled: true, speed: 0, rock: 1 + 0.4 * (o.shipWind || 0), hole: 1 });
  pier(ctx, t, v, P, at(-500, sheerY(-500) + 14));
  ctx.restore();
  gulls(ctx, t, { n: 2, y: hy - 200, seed: 21, sc: 1.4 * c.z, ox: ox * 0.6, a: 0.7, col: '#34384a', sp0: 30 });
  if (o.fg) o.fg(ctx, P);
  reset(ctx);
}

// ================================================================== the house of the believing parents (no one drawn)
const HS = { HY: 836, GY: 1012, WIN: [478, 862, 60, 76], DOOR: [690, 762], TREE: [236, 1044], OVEN: [912, 1016] };
function paintHome() {
  const X0 = 330, Y0 = 640, w = 600, h = 400, [c, x] = K.mk(w, h);
  const L = (sx) => sx - X0, Tp = (sy) => sy - Y0;
  const fx0 = L(380), fx1 = L(800), top = Tp(762), base = Tp(HS.GY) + 2;
  const wallC = '#caa67e';
  // side face (the right side, in shade)
  x.fillStyle = K.shade(wallC, -0.26); x.beginPath(); x.moveTo(fx1, top - 2); x.lineTo(fx1 + 70, top + 14); x.lineTo(fx1 + 70, base - 8); x.lineTo(fx1, base); x.closePath(); x.fill();
  // front face
  x.fillStyle = wallC; x.fillRect(fx0, top, fx1 - fx0, base - top);
  x.save(); x.beginPath(); x.rect(fx0, top - 30, fx1 - fx0 + 72, base - top + 30); x.clip();
  for (let i = 0; i < 700; i++) K.dab(x, fx0 + K.rnd(i, 701) * (fx1 - fx0 + 70), top + K.rnd(i, 702) * (base - top), 20 + K.rnd(i, 703) * 70, 3 + K.rnd(i, 704) * 7, (K.rnd(i, 705) - 0.5) * 0.3, K.shade(wallC, (K.rnd(i, 706) - 0.5) * 0.2), 0.3, i, 3);
  const gb = x.createLinearGradient(0, base - 60, 0, base); gb.addColorStop(0, 'rgba(90,60,36,0)'); gb.addColorStop(1, 'rgba(90,60,36,0.45)'); x.fillStyle = gb; x.fillRect(fx0, base - 60, fx1 - fx0 + 72, 60);
  x.restore();
  // parapet and roof poles
  x.fillStyle = K.shade(wallC, 0.1); x.fillRect(fx0 - 6, top - 22, fx1 - fx0 + 12, 24);
  x.fillStyle = K.shade(wallC, -0.18); x.beginPath(); x.moveTo(fx1 + 6, top - 22); x.lineTo(fx1 + 72, top - 6); x.lineTo(fx1 + 72, top + 14); x.lineTo(fx1 + 6, top + 2); x.closePath(); x.fill();
  x.fillStyle = '#5a3e28'; for (let j = 0; j < 8; j++) { x.beginPath(); x.ellipse(fx0 + 30 + j * 52, top + 12, 6, 5, 0, 0, TAU); x.fill(); }
  // the window (dark inside; the lamp is drawn per frame), its frame and open shutters
  const [wx, wy, ww, wh] = [L(HS.WIN[0]) - HS.WIN[2] / 2, Tp(HS.WIN[1]) - HS.WIN[3] / 2, HS.WIN[2], HS.WIN[3]];
  x.fillStyle = '#5a3e28'; x.beginPath(); x.roundRect(wx - 8, wy - 8, ww + 16, wh + 14, [ww / 2 + 8, ww / 2 + 8, 2, 2]); x.fill();
  x.fillStyle = '#24160e'; x.beginPath(); x.roundRect(wx, wy, ww, wh, [ww / 2, ww / 2, 1, 1]); x.fill();
  x.fillStyle = '#7a5434'; x.fillRect(wx - 40, wy + 6, 30, wh - 4); x.fillRect(wx + ww + 10, wy + 6, 30, wh - 4);
  x.strokeStyle = 'rgba(40,24,12,0.6)'; x.lineWidth = 2; for (const sx of [wx - 40, wx + ww + 10]) for (let k = 1; k < 4; k++) { x.beginPath(); x.moveTo(sx + 2, wy + 6 + k * (wh - 4) / 4); x.lineTo(sx + 28, wy + 6 + k * (wh - 4) / 4); x.stroke(); }
  x.fillStyle = '#8a6a4a'; x.fillRect(wx - 12, wy + wh, ww + 24, 9);
  // the door: planks, studs, an arched top, a step
  const [dx0, dx1] = [L(HS.DOOR[0]), L(HS.DOOR[1])], dt = Tp(884);
  x.fillStyle = '#4e3220'; x.beginPath(); x.roundRect(dx0 - 8, dt - 8, dx1 - dx0 + 16, base - dt + 8, [(dx1 - dx0) / 2 + 8, (dx1 - dx0) / 2 + 8, 0, 0]); x.fill();
  x.fillStyle = '#7a5032'; x.beginPath(); x.roundRect(dx0, dt, dx1 - dx0, base - dt, [(dx1 - dx0) / 2, (dx1 - dx0) / 2, 0, 0]); x.fill();
  x.strokeStyle = 'rgba(40,22,10,0.55)'; x.lineWidth = 2.5; for (let k = 1; k < 4; k++) { const px = dx0 + k * (dx1 - dx0) / 4; x.beginPath(); x.moveTo(px, dt + 6); x.lineTo(px, base); x.stroke(); }
  x.fillStyle = '#2a2018'; for (const yy of [dt + 40, dt + 90]) for (let k = 0; k < 4; k++) { x.beginPath(); x.arc(dx0 + 9 + k * (dx1 - dx0 - 18) / 3, yy, 3, 0, TAU); x.fill(); }
  x.beginPath(); x.arc(dx1 - 12, dt + 68, 4, 0, TAU); x.fill();
  x.fillStyle = '#a49480'; x.fillRect(dx0 - 14, base - 8, dx1 - dx0 + 28, 10);
  // a water jar by the door
  x.fillStyle = '#a0603a'; x.beginPath(); x.ellipse(L(790), base - 30, 20, 28, 0, 0, TAU); x.fill(); x.fillRect(L(790) - 8, base - 66, 16, 12);
  x.fillStyle = 'rgba(255,230,200,0.25)'; x.beginPath(); x.ellipse(L(784), base - 38, 6, 14, 0, 0, TAU); x.fill();
  return { c, x0: X0, y0: Y0 };
}
// the meadow from the hills to the lens (stage x -700..1800, y 830..1920), with the path from the door
function paintField() {
  const X0 = -700, Y0 = 826, w = 2500, h = 1094, [c, x] = K.mk(w, h);
  const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#8e9a62'); g.addColorStop(0.2, '#7e8c52'); g.addColorStop(1, '#5e6a3a');
  x.fillStyle = g; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 2200; i++) {
    const vv = Math.pow(K.rnd(i, 711), 1.3), py = vv * h, s = 0.2 + vv * 1.3;
    K.dab(x, K.rnd(i, 712) * w, py, (30 + K.rnd(i, 713) * 100) * s, (3 + K.rnd(i, 714) * 7) * s, (K.rnd(i, 715) - 0.5) * 0.08, K.shade(K.mix('#8e9a62', '#5e6a3a', vv), (K.rnd(i, 716) - 0.5) * 0.24), 0.3, i, 3);
  }
  // the path from the door, widening towards the lens
  x.fillStyle = 'rgba(190,160,120,0.85)';
  x.beginPath(); x.moveTo(726 - X0 - 30, HS.GY - Y0); x.quadraticCurveTo(760 - X0, 1200 - Y0, 640 - X0, h); x.lineTo(980 - X0, h); x.quadraticCurveTo(820 - X0, 1200 - Y0, 726 - X0 + 30, HS.GY - Y0); x.closePath(); x.fill();
  for (let i = 0; i < 200; i++) { const vv = K.rnd(i, 717), py = HS.GY - Y0 + vv * (h - (HS.GY - Y0)), px = lerp(726, 800, vv) - X0 + (K.rnd(i, 718) - 0.5) * (60 + 260 * vv); K.dab(x, px, py, 20 + 40 * vv, 2 + 4 * vv, 0, K.shade('#bea078', (K.rnd(i, 719) - 0.5) * 0.25), 0.4, i, 3); }
  // garden beds behind the fence (dark soil rows)
  for (let k = 0; k < 3; k++) { x.fillStyle = K.shade('#5a4030', k * 0.05); x.beginPath(); x.ellipse(250 - X0, 1022 + k * 12 - Y0, 130, 7, 0, 0, TAU); x.fill(); }
  return { c, x0: X0, y0: Y0 };
}
// the young tree of the garden: a fixed branching (made once), drawn with sway and its season
function makeTree() {
  const grow = (ang, len, w, d, id) => {
    const n = { ang, len, w, d, id, kids: [] };
    if (d < 5) {
      const m = d === 0 ? 3 : 2 + (K.rnd(id, 721) < 0.35 ? 1 : 0);
      for (let k = 0; k < m; k++) {
        const a = ang + (k - (m - 1) / 2) * (0.48 + 0.18 * K.rnd(id * 7 + k, 722)) + (K.rnd(id * 7 + k, 723) - 0.5) * 0.3;
        n.kids.push(grow(a, len * (0.7 + 0.12 * K.rnd(id * 7 + k, 724)), w * 0.64, d + 1, id * 7 + k + 1));
      }
    }
    return n;
  };
  return grow(-Math.PI / 2, 78, 15, 0, 1);
}
// st: {wind, bud, bloom, leaf}
function drawTree(ctx, t, x, y, s, st, v) {
  const bark = tc('#4e3a2c', v), tips = [];
  const rec = (n, x0, y0) => {
    const sway = (st.wind * (0.03 + 0.05 * Math.sin(t * 2.6 + n.id)) * Math.sin(t * 3.1 + n.id * 0.7) + 0.015 * Math.sin(t * 1.1 + n.d)) * n.d;
    const a = n.ang + sway, x1 = x0 + Math.cos(a) * n.len * s, y1 = y0 + Math.sin(a) * n.len * s;
    ctx.strokeStyle = bark; ctx.lineWidth = Math.max(1, n.w * s); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    if (n.d >= 3) tips.push([x1, y1, n.id]);
    for (const k of n.kids) rec(k, x1, y1);
  };
  ctx.save(); ctx.lineCap = 'round'; rec(A.tree, x, y);
  const leaf = tc('#5e9a3a', v), leaf2 = tc('#8ab84e', v), blos = tc('#fde6ee', v), blos2 = tc('#f4b8cc', v), bud = tc('#9aa84e', v);
  for (const [tx, ty, id] of tips) {
    if (st.leaf > 0.01) for (let j = 0; j < 3; j++) {
      const r = (5 + 3 * K.rnd(id * 3 + j, 725)) * s * st.leaf, a = K.rnd(id * 3 + j, 726) * TAU;
      ctx.fillStyle = j % 2 ? leaf : leaf2; ctx.beginPath(); ctx.ellipse(tx + Math.cos(a) * 6 * s, ty + Math.sin(a) * 6 * s, r, r * 0.55, a, 0, TAU); ctx.fill();
    }
    if (st.bloom > 0.01) {
      const r = 4.2 * s * st.bloom;
      for (let j = 0; j < 2; j++) { ctx.fillStyle = j ? blos2 : blos; ctx.beginPath(); ctx.arc(tx + (K.rnd(id * 2 + j, 727) - 0.5) * 9 * s, ty + (K.rnd(id * 2 + j, 728) - 0.5) * 9 * s, r * (j ? 0.7 : 1), 0, TAU); ctx.fill(); }
    }
    if (st.bud > 0.01 && st.bloom < 0.9) { ctx.fillStyle = bud; ctx.globalAlpha = st.bud * (1 - st.bloom); ctx.beginPath(); ctx.arc(tx, ty, 2.4 * s, 0, TAU); ctx.fill(); ctx.globalAlpha = 1; }
  }
  ctx.restore();
}
// the low fence of sticks around the garden (stage)
function fence(ctx, t, v) {
  const wood = tc('#6a4e34', v), wood2 = tc('#8a6a48', v);
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = wood; ctx.lineWidth = 4;
  for (const yy of [1036, 1052]) { ctx.beginPath(); ctx.moveTo(96, yy); ctx.lineTo(382, yy - 4); ctx.stroke(); }
  for (let k = 0; k <= 14; k++) { const px = 100 + k * 20, top = 1004 + 8 * K.rnd(k, 731); ctx.strokeStyle = k % 2 ? wood : wood2; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(px, 1064); ctx.lineTo(px + (K.rnd(k, 732) - 0.5) * 4, top); ctx.stroke(); }
  ctx.restore();
}
// flowers on the beds: g = growth 0..1
function flowers(ctx, t, g, v) {
  if (g <= 0.01) return;
  const cols = ['#e8584a', '#f4c64a', '#fbf2e4', '#d86aa0'];
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 22; i++) {
    const u = cl((g - K.rnd(i, 741) * 0.55) * 2.4);
    if (u <= 0) continue;
    const px = 128 + K.rnd(i, 742) * 240, py = 1028 + K.rnd(i, 743) * 22, hh = (14 + 14 * K.rnd(i, 744)) * u, sw = Math.sin(t * 1.6 + i) * 2;
    ctx.strokeStyle = tc('#5a8a34', v); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + sw, py - hh); ctx.stroke();
    ctx.fillStyle = tc(cols[i % 4], v); ctx.beginPath(); ctx.arc(px + sw, py - hh, 3.6 * u, 0, TAU); ctx.fill();
  }
  ctx.restore();
}
// the clay oven in the yard (stage), with its smoke (smoke 0..1)
function oven(ctx, t, smoke, v) {
  const [ox, oy] = HS.OVEN;
  ctx.fillStyle = tc('#a87048', v); ctx.beginPath(); ctx.ellipse(ox, oy, 40, 48, 0, Math.PI, TAU); ctx.fill();
  ctx.fillStyle = tc('#7a4c30', v); ctx.beginPath(); ctx.ellipse(ox, oy - 46, 14, 5, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = tc('#3a2416', v); ctx.beginPath(); ctx.roundRect(ox - 12, oy - 22, 24, 22, [12, 12, 0, 0]); ctx.fill();
  if (smoke > 0.01) K.emit(t, { rate: 3, life: 3.4, seed: 51 }, (k, age, u, r) => K.puff(ctx, ox + Math.sin(age * 1.3 + k) * 10 + age * 16, oy - 54 - age * 52, 12 + age * 20, '#e8e2dc', 0.32 * smoke * (1 - u), k, age));
}
// the house set. o: {wind, lamp (0..1 light), flick (0..1), tree {bud, bloom, leaf}, flowers, smoke, birds(ctx),
// cloud (shadow sweep 0..1), leaves [t0, t1], warm (0..1 morning warmth)}
function homeSet(ctx, t, c, v, o = {}) {
  const P = pal(v), cS = par(c, 0.12), hy = pt(cS, 0, HS.HY)[1], nW = wOf(v, 'night');
  reset(ctx);
  skyV(ctx, v, { y: hy + 110 - 1400, drift: t * (o.skyDrift ?? 6) + (c.fx - 540) * 0.04 });
  if (nW > 0.02) { K.stars(ctx, t, { n: 150, y0: 20, y1: hy - 80, a: nW * 0.9, seed: 23 }); K.moon(ctx, 820 - (c.fx - 540) * 0.08, 300, 30, nW * (o.moonA ?? 1), { phase: 0.35, side: 1 }); }
  { const ch = par(c, 0.06); ctx.save(); setCam(ctx, ch); tile(ctx, A.hills, v, -400, HS.HY - A.hills.height + 6, ch); ctx.restore(); }
  { const cm = par(c, 0.3); ctx.save(); setCam(ctx, cm); tile(ctx, A.meadow, v, -400, HS.HY - 40, cm); ctx.restore(); }
  hazeBand(ctx, hy + 10, 30, P.A.haze, 0.3);
  ctx.save(); setCam(ctx, c);
  dv(ctx, A.field.c, v, A.field.x0, A.field.y0);
  // far trees by the hills
  for (let k = 0; k < 6; k++) { const px = -200 + k * 260 + K.rnd(k, 751) * 80; K.puff(ctx, px, HS.HY + 4, 40 + 20 * K.rnd(k, 752), tc('#4a5a34', v), 0.85, k, 0); }
  oven(ctx, t, o.smoke || 0, v);
  dv(ctx, A.home.c, v, A.home.x0, A.home.y0);
  // the lamp in the window
  const [wx, wy] = HS.WIN, lamp = o.lamp ?? 1, fl = 1 - (o.flick || 0) * (0.3 + 0.3 * Math.sin(t * 13.3) * Math.sin(t * 7.1 + 1));
  if (lamp > 0.01) {
    ctx.save(); ctx.fillStyle = rgba('#ffb45a', 0.55 * lamp * fl); ctx.beginPath(); ctx.roundRect(wx - 30, wy - 38, 60, 76, [30, 30, 1, 1]); ctx.fill(); ctx.restore();
    ctx.fillStyle = '#6a3c22'; ctx.beginPath(); ctx.ellipse(wx, wy + 30, 13, 6, 0, 0, TAU); ctx.fill();
    const fh = 13 * (0.85 + 0.25 * fl) + 2 * Math.sin(t * 11), lean = (o.flick || 0) * 3 * Math.sin(t * 6.3);
    ctx.fillStyle = '#ffe9b0'; ctx.beginPath(); ctx.moveTo(wx + 6, wy + 26); ctx.quadraticCurveTo(wx + 9, wy + 18, wx + 6 + lean, wy + 26 - fh); ctx.quadraticCurveTo(wx + 3, wy + 18, wx + 6, wy + 26); ctx.fill();
    K.glow(ctx, wx + 6, wy + 18, 40, '#fff2c8', 0.6 * lamp * fl);
    K.glow(ctx, wx, wy, 190, '#ffb050', 0.42 * lamp * fl * (0.4 + 0.6 * nW + 0.3));
    // the warm light thrown on the ground in front of the window
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba('#ff9a40', 0.12 * lamp * fl * (0.3 + 0.7 * nW));
    ctx.beginPath(); ctx.moveTo(wx - 30, HS.GY + 2); ctx.lineTo(wx + 30, HS.GY + 2); ctx.lineTo(wx + 90, HS.GY + 70); ctx.lineTo(wx - 90, HS.GY + 70); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  drawTree(ctx, t, HS.TREE[0], HS.TREE[1], 1, { wind: o.wind ?? 0.3, bud: 0, bloom: 0, leaf: 0, ...(o.tree || {}) }, v);
  flowers(ctx, t, o.flowers || 0, v);
  fence(ctx, t, v);
  if (o.birds) o.birds(ctx);
  ctx.restore();
  if (o.cloud) {
    const u = o.cloud;
    ctx.save(); ctx.globalCompositeOperation = 'multiply';
    const cx0 = lerp(1900, -800, u), gcs = ctx.createLinearGradient(cx0 - 700, 0, cx0 + 700, 0);
    gcs.addColorStop(0, 'rgba(150,150,180,0)'); gcs.addColorStop(0.35, 'rgba(120,120,160,0.55)'); gcs.addColorStop(0.65, 'rgba(120,120,160,0.55)'); gcs.addColorStop(1, 'rgba(150,150,180,0)');
    ctx.fillStyle = gcs; ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }
  tufts(ctx, t, par(c, 1.4), v, { y: 1340, seed: 59, gap: 200, dark: 0.4 });
  if (o.leaves) blownLeaves(ctx, t, o.leaves[0], o.leaves[1]);
  if (o.warm) { ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.globalAlpha = 0.3 * o.warm; ctx.fillStyle = '#ffc070'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  reset(ctx);
}

// ================================================================== the bay at sunset (the junction, the rock of Part 1)
const BY = { HY: 800, SUN: [690, 760], SEAM: [[812, 1036], [900, 900], [978, 800]] };
BY.wl = (x) => { const u = cl((x + 260) / 1500); return BY.HY + 22 + (1150 - BY.HY - 22) * Math.pow(u, 1.8); };
BY.persp = (y) => Math.max(0.02, (y - BY.HY) / (1095 - BY.HY));
// the path of al-Khidr along the water's edge (u 0 near the rock .. 1 far away)
BY.path = (u) => {
  const pts = [[520, 1090], [462, 968], [400, 922], [330, 896], [266, 878], [212, 866], [176, 858]], n = pts.length - 1, f = cl(u) * n, i = Math.min(n - 1, Math.floor(f)), g = f - i;
  return [lerp(pts[i][0], pts[i + 1][0], g), lerp(pts[i][1], pts[i + 1][1], g)];
};
function paintBeach() {
  const X0 = -700, Y0 = 790, w = 2500, h = 1130, [c, x] = K.mk(w, h);
  const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#d4b890'); g.addColorStop(0.3, '#dcbf94'); g.addColorStop(1, '#c49c6c');
  x.fillStyle = g; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 2200; i++) {
    const vv = Math.pow(K.rnd(i, 761), 1.4), py = vv * h, s = 0.1 + vv * 1.4;
    K.dab(x, K.rnd(i, 762) * w, py, (40 + K.rnd(i, 763) * 110) * s, (3 + K.rnd(i, 764) * 8) * s, (K.rnd(i, 765) - 0.5) * 0.08, K.shade(K.mix('#dcbf94', '#c49c6c', vv), (K.rnd(i, 766) - 0.5) * 0.14), 0.28, i, 3);
  }
  x.lineCap = 'round';
  for (let i = 0; i < 170; i++) {
    const vv = Math.pow(K.rnd(i, 767), 1.5), py = vv * h + 4, s = 0.1 + vv * 1.3, px = K.rnd(i, 768) * w, l = (50 + K.rnd(i, 769) * 110) * s;
    x.strokeStyle = K.rnd(i, 770) < 0.5 ? 'rgba(255,244,222,0.55)' : 'rgba(110,80,52,0.32)'; x.lineWidth = 1.2 + 2.6 * s;
    x.beginPath(); x.moveTo(px - l / 2, py); x.quadraticCurveTo(px, py - 5 * s, px + l / 2, py); x.stroke();
  }
  for (let i = 0; i < 70; i++) {
    const vv = K.rnd(i, 771), py = vv * h, px = K.rnd(i, 772) * w, r = (2 + K.rnd(i, 773) * 4) * (0.2 + vv * 1.3);
    x.fillStyle = K.mix('#8a7a68', '#e8dccb', K.rnd(i, 774)); x.beginPath(); x.ellipse(px, py, r * 1.4, r, 0, 0, TAU); x.fill();
  }
  return { c, x0: X0, y0: Y0 };
}
// o: {figs(ctx, P), prints(ctx, P) (stage), sunY}
function baySet(ctx, t, c, v, o = {}) {
  const P = pal(v), hy = pt(c, 0, BY.HY)[1];
  reset(ctx);
  const sh = 1400 * Math.max(1, c.z);
  skyV(ctx, v, { y: hy + 120 * c.z - sh, h: sh, drift: t * 3 + (c.fx - 540) * 0.05 });
  const [sx, sy] = pt(c, BY.SUN[0], o.sunY ?? BY.SUN[1]);
  K.glow(ctx, sx, hy + 2, 520 * c.z, '#ffb070', 0.3, 'lighter', 0.28);
  sunDisk(ctx, sx, sy, 30 * c.z, 1);
  ctx.save(); setCam(ctx, c);
  // the far land on the left where the beach ends, and a far headland on the right
  ctx.fillStyle = tc('#8a7a8c', v);
  ctx.beginPath(); ctx.moveTo(-700, BY.HY + 24); ctx.lineTo(-700, BY.HY - 30); ctx.quadraticCurveTo(-380, BY.HY - 52, -120, BY.HY - 18); ctx.quadraticCurveTo(40, BY.HY - 2, 160, BY.HY + 2); ctx.lineTo(160, BY.HY + 24); ctx.closePath(); ctx.fill();
  ctx.fillStyle = tc('#7c7090', v);
  ctx.beginPath(); ctx.moveTo(1800, BY.HY + 2); ctx.lineTo(1800, BY.HY - 22); ctx.quadraticCurveTo(1400, BY.HY - 30, 1150, BY.HY - 6); ctx.lineTo(1100, BY.HY + 2); ctx.closePath(); ctx.fill();
  ctx.restore();
  // the two seas: A (blue) left of the seam, B (green) right of it
  const y1 = pt(c, 0, 1300)[1], seamS = BY.SEAM.map((p) => pt(c, p[0], p[1]));
  sea(ctx, t, P.A, { hy, y1, ox: (c.fx - 540) * c.z, zs: c.z, seed: 5, rows: 26, drift: 8 });
  ctx.save(); ctx.beginPath(); ctx.moveTo(seamS[2][0], hy - 2); ctx.quadraticCurveTo(seamS[1][0], seamS[1][1], seamS[0][0], seamS[0][1]); ctx.lineTo(seamS[0][0], y1); ctx.lineTo(W + 80, y1); ctx.lineTo(W + 80, hy - 2); ctx.closePath(); ctx.clip();
  sea(ctx, t, P.B, { hy, y1, ox: (c.fx - 540) * c.z, zs: c.z, seed: 9, rows: 26, drift: 8 });
  ctx.restore();
  hazeBand(ctx, hy, 24, P.A.haze, 0.5);
  // the sun's path on the water
  ctx.save(); ctx.strokeStyle = '#ffe2a8'; ctx.lineCap = 'round';
  for (let j = 0; j < 80; j++) {
    const tw = Math.sin(t * (2 + 3 * K.rnd(j, 781)) + j * 1.7); if (tw < 0.2) continue;
    const u = K.rnd(j, 782), Y = BY.HY + 3 + (BY.wl(BY.SUN[0]) - BY.HY - 6) * Math.pow(u, 1.5), X = BY.SUN[0] + (K.rnd(j, 783) - 0.5) * (10 + 120 * u), [px, py] = pt(c, X, Y), l = (4 + 34 * u) * c.z;
    ctx.globalAlpha = (tw - 0.2) * 0.9; ctx.lineWidth = (1 + 2.4 * u) * c.z; ctx.beginPath(); ctx.moveTo(px - l / 2, py); ctx.lineTo(px + l / 2, py); ctx.stroke();
  }
  ctx.restore();
  // the seam of foam where the two seas meet
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 30; i++) {
    const u0 = i / 30, u1 = (i + 1) / 30, q = (u) => { const a = BY.SEAM[0], b = BY.SEAM[1], e = BY.SEAM[2], w2 = 1 - u; return pt(c, w2 * w2 * a[0] + 2 * w2 * u * b[0] + u * u * e[0], w2 * w2 * a[1] + 2 * w2 * u * b[1] + u * u * e[1]); };
    const [ax, ay] = q(u0), [bx, by] = q(u1), s = (1 - u0) * c.z;
    ctx.strokeStyle = rgba(P.fx.foam, 0.3); ctx.lineWidth = 1 + 7 * s; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
    ctx.strokeStyle = rgba(P.fx.foam, 0.6); ctx.lineWidth = 0.6 + 2.4 * s; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
  }
  ctx.restore();
  // the beach below the waterline curve
  ctx.save(); setCam(ctx, c);
  const wlp = []; for (let X = -900; X <= 1900; X += 20) wlp.push([X, BY.wl(X)]);
  ctx.save(); ctx.beginPath(); wlp.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.lineTo(1900, 2200); ctx.lineTo(-900, 2200); ctx.closePath(); ctx.clip();
  dv(ctx, A.beach.c, v, A.beach.x0, A.beach.y0);
  // wet sand along the water
  ctx.strokeStyle = rgba('#6a5040', 0.3); ctx.lineCap = 'round';
  for (let i = 0; i < wlp.length - 1; i++) { const s = BY.persp(wlp[i][1]); ctx.lineWidth = 50 * s; ctx.beginPath(); ctx.moveTo(wlp[i][0], wlp[i][1] + 22 * s); ctx.lineTo(wlp[i + 1][0], wlp[i + 1][1] + 22 * s); ctx.stroke(); }
  ctx.restore();
  // the wash: a thin sheet running up the sand and back, its foam line, the next wave's line
  ctx.lineCap = 'round';
  const W1 = [], W2 = [];
  wlp.forEach((p, i) => { const s = BY.persp(p[1]), w1 = 0.5 + 0.5 * Math.sin(t * 1.3 - i * 0.05), w2 = 0.5 + 0.5 * Math.sin(t * 1.3 - i * 0.05 + 2.3); W1.push([p[0], p[1] + (4 + 26 * w1) * s, s]); W2.push([p[0], p[1] - 6 * s + 12 * w2 * s, s]); });
  ctx.fillStyle = rgba(P.A.near, 0.35); ctx.beginPath(); wlp.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1] - 2) : ctx.moveTo(p[0], p[1] - 2))); for (let i = W1.length - 1; i >= 0; i--) ctx.lineTo(W1[i][0], W1[i][1]); ctx.closePath(); ctx.fill();
  for (let i = 0; i < W1.length - 1; i++) {
    ctx.strokeStyle = rgba(P.fx.foam, 0.85); ctx.lineWidth = 0.8 + 3.4 * W1[i][2]; ctx.beginPath(); ctx.moveTo(W1[i][0], W1[i][1]); ctx.lineTo(W1[i + 1][0], W1[i + 1][1]); ctx.stroke();
    ctx.strokeStyle = rgba(P.fx.foam, 0.35); ctx.lineWidth = 0.6 + 2 * W2[i][2]; ctx.beginPath(); ctx.moveTo(W2[i][0], W2[i][1]); ctx.lineTo(W2[i + 1][0], W2[i + 1][1]); ctx.stroke();
  }
  if (o.prints) o.prints(ctx, P);
  // the rock of the junction at the water's edge
  { const rw = 400, rh = (A.rock.height * rw) / A.rock.width, rx = 900, ry = 1112;
    ctx.fillStyle = 'rgba(30,20,24,0.3)'; ctx.beginPath(); ctx.ellipse(rx - 60, ry + 4, rw * 0.62, 20, 0, 0, TAU); ctx.fill();
    dv(ctx, A.rock, v, rx - rw / 2, ry - rh, rw, rh);
    const sw = 0.5 + 0.5 * Math.sin(t * 1.3 - 1.2); ctx.strokeStyle = rgba(P.fx.foam, 0.75); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(rx + 30, ry - 4 + 4 * sw, rw * 0.44 + 10 * sw, 9, 0, Math.PI * 0.05, Math.PI * 0.95); ctx.stroke(); }
  ctx.restore();
  gulls(ctx, t, { n: 3, y: hy - 380 * c.z, seed: 13, sc: 0.9 * c.z, a: 0.45, col: '#3e3048' });
  if (o.figs) o.figs(ctx, P);
  // dark grass close to the lens in the corners
  ctx.save();
  for (const [bx, by, sd, dir] of [[-20, 1960, 71, 1], [1100, 1970, 72, -1]]) for (let k = 0; k < 12; k++) {
    const l = 200 + K.rnd(k, sd) * 220, lean = dir * (0.2 + 0.5 * K.rnd(k, sd + 1)) + 0.07 * Math.sin(t * 1.2 + k * 0.7 + sd), dx = (k - 6) * 9;
    blade(ctx, bx + dx, by, bx + dx + lean * l * 0.3, by - l * 0.6, bx + dx + lean * l, by - l, 7 + K.rnd(k, sd + 2) * 7, k % 3 ? '#3a2e2a' : '#5a4434');
  }
  ctx.restore();
  reset(ctx);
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

// ================================================================== painting (setup)
function paint() {
  A.sky = {};
  let sd = 3;
  for (const n in SKYP) {
    const P = SKYP[n];
    A.sky[n] = K.paintSky({ w: 1620, h: 1400, stops: P.stops, seed: (sd += 7), paint: 1, dabs: 1, jitter: 0.06, vary: 0.08,
      clouds: { y0: P.cl.y0, y1: P.cl.y1, cover: P.cl.cover, col: P.cl.col, lit: P.cl.lit, litBottom: P.cl.litBottom, sx: 520, sy: 90, alpha: 0.9 } });
  }
  A.hills = paintHills(1620, 120, 11, '#9aa2bc', '#b8b6c6', { top: 0.35, amp: 0.5 });
  A.meadow = paintHills(1620, 170, 31, '#8c9c66', '#74844c', { top: 0.3, amp: 0.4 });
  A.sand = paintSand();
  A.rock = paintRock();
  A.hull = paintHull(); A.sailTex = paintSailTex();
  A.wall = paintWall(); A.row = paintRow(); A.town = paintTown(); A.skyline = paintSkyline(); A.lane = paintLane(); A.earth = paintEarth();
  A.home = paintHome(); A.field = paintField(); A.tree = makeTree();
  A.beach = paintBeach();
}

// ================================================================== the shots
// cover + «أما»: the lane at night; al-Khidr turns to Musa
function sLane(ctx, t) {
  const c = camK(t, [[0, C(560, 972, 1.08, 540, 1000)], [T.harb + 0.6, C(566, 996, 1.2, 540, 1000)]]);
  const t1 = T.q1.words[0].s, turn = pr(t, t1 - 0.3, t1 + 0.5);
  laneSet(ctx, t, c, tod('night'), {
    moon: { x: 880, y: 205 },
    prints: (x, P) => {
      for (const [x1, gy] of [[410, LN.GY], [700, LN.GY + 24]]) for (let k = 0; k < 30; k++) { const px = x1 - 50 - k * 64; print(x, px, gy + (k % 2 ? 4 : -4), 0.95, 0.75, P); }
    },
    figs: (x) => {
      drop(x, 'M', ...pt(c, 410, LN.GY), 0.98 * c.z, t, { lean: 0.03 * turn });
      drop(x, 'K', ...pt(c, 700, LN.GY + 24), 0.98 * c.z, t, { sx: 1 - 0.45 * Math.sin(Math.PI * turn), lift: 8 * Math.sin(Math.PI * turn) });
    },
  });
}
// the line of sound ships going to the fortress (far camera stage coords); the first reaches it at «غصبا»
function farShips(t, v) {
  return (x) => { for (let i = 0; i < 6; i++) { const sx = 1000 + 25 * (t - T.ghasb) - i * 150; const fa = 1 - pr(sx, 870, 950); if (fa > 0.01 && sx > -300) { x.save(); x.globalAlpha = fa; farShip(x, t, sx, HB.HY - 2, 0.5, v, i * 2.3); x.restore(); } } };
}
// 18:79 «السفينة فكانت لمساكين يعملون في البحر»: crane down from the dawn sky to the harbour
function sHarbour(ctx, t) {
  const t0 = T.harb, v = tod('dawn');
  const c = camK(t, [[t0 - 0.6, C(650, 560, 1.05)], [t0 + 2.8, C(630, 880, 1.0)], [T.hull + 0.4, C(610, 900, 1.04)]]);
  harbourSet(ctx, t, c, v, { ships: farShips(t, v) });
}
// «فأردت أن أعيبها»: close on the hull, the gap of the missing plank
function sHull(ctx, t) {
  const [gx, gy] = gapAt(...HB.SHIP), v = tod('dawn');
  const c = camK(t, [[T.hull - 0.4, C(gx + 80, gy - 34, 2.8)], [T.horiz + 0.4, C(gx + 15, gy - 16, 3.4)]]);
  harbourSet(ctx, t, c, v, {});
}
// «وكان وراءهم ملك يأخذ كل سفينة غصبا»: pan to the horizon: the sound ships go to the far fortress; the patched ship stays
function sHorizon(ctx, t) {
  const v = todAt(t, [[T.horiz, 'dawn'], [T.house + 1, 'morning']]);
  const c = camK(t, [[T.horiz - 0.4, C(660, 900, 1.0)], [T.king + 0.9, C(930, 882, 1.02)], [T.house + 0.6, C(985, 872, 1.04)]]);
  harbourSet(ctx, t, c, v, { ships: farShips(t, v), shipWind: hump(t, T.king, T.king + 1, T.ghasb, T.ghasb + 1) });
}
// 18:80 the quiet house at the blue hour, the lamp in the window
const blueHour = (t) => vmix('night', 'dawn', 0.16 + 0.08 * pr(t, T.house, T.seasons));
function sHouse(ctx, t) {
  const c = camK(t, [[T.house - 0.6, C(590, 935, 1.12)], [T.c80[1], C(575, 935, 1.12)], [T.c80[2] + 0.4, C(505, 890, 1.5)]]);
  homeSet(ctx, t, c, blueHour(t), { lamp: 1, flick: 0.12, wind: 0.4 });
}
// «فخشينا لو بقي الغلام حيًا ...»: the window; a cold wind, clouds, leaves blown past, the flame trembles
function sWindow(ctx, t) {
  const a = T.c80[2] - 0.1, b = T.c80[3] - 0.1;
  const c = camK(t, [[a - 0.3, C(488, 872, 2.05)], [b + 0.3, C(480, 874, 2.3)]]);
  homeSet(ctx, t, c, blueHour(t), { lamp: 1, flick: 0.2 + 0.6 * hump(t, a + 0.3, a + 1.2, b - 1.2, b), wind: 1, cloud: pr(t, a - 0.3, b + 0.3), leaves: [a - 1, b], moonA: 1 - 0.7 * hump(t, a + 0.8, a + 1.8, b - 1.5, b - 0.5) });
}
// «لأجل محبتهما إياه أو للحاجة إليه»: past the bare tree shivering in the wind to the closed door
function sDoor(ctx, t) {
  const a = T.c80[3] - 0.1;
  const c = camK(t, [[a - 0.3, C(250, 962, 1.75)], [T.seasons + 0.4, C(612, 944, 1.6)]]);
  homeSet(ctx, t, c, blueHour(t), { lamp: 1, flick: 0.3, wind: 1, leaves: [a - 1, T.seasons + 0.4] });
}
// 18:81 time passing: dawn, the tree buds, blossoms and leafs, flowers, birds, the oven smokes: the house warmer
function sSeasons(ctx, t) {
  const g = T.c81[1], e = T.wall;
  const v = t < g ? vmix('night', 'dawn', 0.24 + 0.06 * pr(t, T.seasons, g)) : t < g + 1.6 ? vmix('night', 'dawn', lerp(0.3, 1, ss(t, g, g + 1.6))) : vmix('dawn', 'morning', ss(t, g + 1.6, e - 0.2));
  const c = camK(t, [[T.seasons - 0.5, C(570, 935, 1.1)], [g, C(562, 934, 1.1)], [e + 0.6, C(565, 925, 1.18)]]);
  homeSet(ctx, t, c, v, {
    lamp: 1 - 0.35 * ss(t, g + 1.5, e), flick: 0.05, wind: 0.25, skyDrift: 6 + 30 * pr(t, g, e),
    tree: { bud: ss(t, g, g + 1), bloom: ss(t, g + 0.6, g + 1.6) * (1 - 0.55 * ss(t, g + 2.6, e)), leaf: ss(t, g + 1.8, e - 0.3) },
    flowers: ss(t, g + 0.3, e - 0.4), smoke: ss(t, g + 1.6, g + 2.6), warm: ss(t, g + 1, e),
    birds: (x) => {
      birdTo(x, t, [-80, 760], [158, 1004], g + 1.3, g + 2.5, 1.1, '#4a3a34', 1);
      birdTo(x, t, [1160, 640], [622, 738], g + 1.8, g + 3.0, 1.1, '#3c3434', 2);
      birdTo(x, t, [-80, 840], [276, 1008], g + 2.2, g + 3.2, 1.05, '#5a4436', 3);
    },
  });
}
// 18:82 the wall in the city at morning; down through the ground to the chest; the wall through days and nights
function wallTod(t) {
  const a = T.lapse0, d = (T.lapse1 - a) / 2, fr = [[a - 0.1, 'morning']];
  for (let k = 0; k < 2; k++) for (const [f, n] of [[0.18, 'day'], [0.4, 'gold'], [0.52, 'sunset'], [0.64, 'night'], [0.84, 'night'], [0.95, 'dawn'], [1, 'morning']]) fr.push([a + (k + f) * d, n]);
  return { v: todAt(t, fr), f: t > a && t < T.lapse1 ? ((t - a) / d) % 1 : -1 };
}
function sWall(ctx, t) {
  const w = T.w, q = T.q2;
  const c = camK(t, [[T.wall - 0.5, C(560, 540, 1.0)], [w(q, 2) + 0.4, C(570, 905, 1.0)], [T.cut, C(690, 905, 1.03)],
    [T.kanz - 0.1, C(592, 1150, 1.1, 540, 880)], [T.salih + 0.5, C(588, 1176, 1.18, 540, 880)], [T.lapse0, C(570, 1060, 0.98, 540, 900)], [T.dur, C(580, 1058, 0.98, 540, 900)]]);
  const { v, f } = wallTod(t);
  laneSet(ctx, t, c, v, {
    skyDrift: t * 4 + 900 * pr(t, T.lapse0, T.lapse1),
    moon: f >= 0 ? { x: lerp(150, 930, cl((f - 0.6) / 0.36)), y: 330 - 130 * Math.sin(Math.PI * cl((f - 0.6) / 0.36)), a: 1 } : null,
    sun: f >= 0 && f < 0.56 ? () => { const u = f / 0.56; sunDisk(ctx, lerp(140, 950, u), 440 - 260 * Math.sin(Math.PI * u), 22, Math.min(1, u * 8, (1 - u) * 8)); } : null,
    shade: f >= 0 ? (f < 0.56 ? lerp(WALL.x1 - 30, WALL.x0, cl(f / 0.42)) : WALL.x0) : WALL.x0 + 40,
    vine: ss(t, T.lapse0, T.lapse1), grass: 0.35 + 0.65 * ss(t, T.lapse0, T.lapse1),
    cut: ss(t, T.cut + 0.4, T.kanz - 0.2), chest: ss(t, T.kanz - 0.1, T.kanz + 0.9),
    birds: (x) => {
      const b = T.lapse1;
      birdTo(x, t, [-80, 300], [430, wallTopAt(430)], b + 0.2, b + 1.4, 1.1, '#3c3434', 4);
      birdTo(x, t, [1180, 260], [540, wallTopAt(540)], b + 0.7, b + 1.9, 1.05, '#4a3a34', 5);
      birdTo(x, t, [1180, 380], [660, wallTopAt(660)], b + 1.2, b + 2.3, 1.1, '#3a3030', 6);
    },
  });
}
// «وما فعلته عن أمري ذلك تأويل»: by the rock of the junction at sunset; al-Khidr lowers his light, turns and goes
function sPart(ctx, t) {
  const c = camK(t, [[T.part - 0.6, C(600, 1012, 1.16)], [T.fare + 0.6, C(560, 1004, 1.08)]]);
  const kx = walker(t, { t0: T.tawil + 1.0, x0: 450, v: -110, step: 66, r: 0.5 });
  const turn = pr(t, T.tawil + 0.3, T.tawil + 0.9), bow = hump(t, T.amri - 0.15, T.amri + 0.35, T.amri + 0.9, T.amri + 1.5);
  rockSet(ctx, t, c, tod('sunset'), {
    prints: (x, P) => printsOf(x, kx, SB.GY, 0.94, P, { kFrom: 0 }),
    figs: (x) => {
      drop(x, 'K', ...pt(c, kx.x, SB.GY), 0.94 * c.z, t, { ph: kx.hop > 0 ? kx.ph : null, hop: kx.hop, dir: -1, bow, sx: 1 - 0.45 * Math.sin(Math.PI * turn) });
      drop(x, 'M', ...pt(c, 660, SB.GY + 6), 0.96 * c.z, t, { lean: -0.04 * ss(t, T.tawil + 1.2, T.tawil + 2.2) });
    },
  });
}
// «ما لم تسطع عليه صبرا» + end: the bay at sunset; al-Khidr's light goes away along the water's edge and fades into the
// distance; Musa's light stays by the rock facing the sea
const khidrU = (t) => 0.08 + 0.84 * (1 - Math.pow(1 - pr(t, T.fare - 1.4, T.out + 2.0), 1.4));
function sFare(ctx, t) {
  const t0 = T.fare;
  // at the end the camera rises to the sky as the sun goes down: Musa's light stays below, under the end card
  const c = camK(t, [[t0 - 0.6, C(560, 1010, 1.22)], [T.r2e - 0.3, C(548, 975, 1.05)], [T.out + 1.4, C(545, 540, 0.95)], [T.dur, C(545, 528, 0.95)]]);
  const u = khidrU(t), [kxs, kys] = BY.path(u), ks = 0.95 * BY.persp(kys);
  const al = (1 - ss(t, T.r2e - 2.6, T.r2e + 0.4)) * (0.55 + 0.45 * cl(BY.persp(kys) * 1.6));
  const turnM = pr(t, t0 + 1.2, t0 + 2.0);
  baySet(ctx, t, c, tod('sunset'), {
    sunY: lerp(756, 838, Math.pow(pr(t, t0, T.dur), 1.3)),
    prints: (x, P) => {
      for (let k = 0; k < 60; k++) {
        const uk = 0.06 + k * 0.016; if (uk > u - 0.012) break;
        const [px, py] = BY.path(uk), s = 0.9 * BY.persp(py), a = 1 - cl((u - uk) / 0.3);
        print(x, px + (k % 2 ? 5 : -5) * s, py, s, a, P);
      }
    },
    figs: (x) => {
      const [kx, ky] = pt(c, kxs, kys);
      drop(x, 'K', kx, ky, ks * c.z, t, { ph: u * 34, hop: 0.7 * (1 - pr(t, T.r2e - 1, T.r2e)), dir: -1, alpha: al });
      drop(x, 'M', ...pt(c, 606, 1096), 0.95 * c.z, t, { sx: 1 - 0.4 * Math.sin(Math.PI * turnM), lean: 0.03 * turnM });
    },
  });
}

// ================================================================== timing + transitions
function times() {
  const tl = D.story.timeline, [n1, n2] = D.narration, [q1, q2] = D.quran;
  const nf = (n, f) => n.start + f * (n.end - n.start), w = (q, i) => q.words[Math.min(i, q.words.length - 1)].s;
  Object.assign(T, { tl, n1, n2, q1, q2, w, hook: K.card('hook').end, out: K.card('outro').start, dur: D.duration });
  T.harb = w(q1, 1) - 0.15; T.hull = w(q1, 7) - 0.1; T.horiz = w(q1, 11) - 0.3; T.king = w(q1, 12); T.ghasb = w(q1, 16);
  T.house = tl[1].start; T.c80 = [0, 0.26, 0.431, 0.771, 0.906].map((f) => nf(n1, f));   // pauses measured on the voice
  T.seasons = tl[2].start; T.c81 = [0, 0.424].map((f) => nf(n2, f));                      // the change starts after the Name
  T.wall = tl[3].start; T.cut = w(q2, 7) - 0.3; T.kanz = w(q2, 9); T.salih = w(q2, 13); T.name = w(q2, 15);
  T.lapse0 = w(q2, 17); T.lapse1 = w(q2, 21); T.part = w(q2, 24) - 0.2; T.amri = w(q2, 27); T.tawil = w(q2, 28); T.fare = w(q2, 32) - 0.1;
  T.r2e = tl[3].end;
}
function shots() {
  SH = [
    { t: 0, f: sLane },
    { t: T.harb, f: sHarbour, tr: 'dissolve', d: 1.0 },
    { t: T.hull, f: sHull, tr: 'dissolve', d: 0.5 },
    { t: T.horiz, f: sHorizon, tr: 'whip', d: 0.5, dir: 1 },
    { t: T.house, f: sHouse, tr: 'dissolve', d: 1.2 },
    { t: T.c80[2] - 0.1, f: sWindow, tr: 'dissolve', d: 0.6 },
    { t: T.c80[3] - 0.1, f: sDoor, tr: 'dissolve', d: 0.6 },
    { t: T.seasons, f: sSeasons, tr: 'dissolve', d: 0.8 },
    { t: T.wall, f: sWall, tr: 'dissolve', d: 1.0 },
    { t: T.part, f: sPart, tr: 'dissolve', d: 1.2 },
    { t: T.fare, f: sFare, tr: 'dissolve', d: 1.2 },
  ];
}
function clearBuf(x) { reset(x); x.clearRect(0, 0, W, H); }
function run(ctx, s, t) { reset(ctx); s.f(ctx, t); reset(ctx); }
function trans(ctx, t, a, b, u) {
  if (b.tr === 'dissolve') {
    run(ctx, a, t); clearBuf(BX1); run(BX1, b, t);
    ctx.globalAlpha = io(u); ctx.drawImage(BUF1, 0, 0); ctx.globalAlpha = 1;
  } else if (b.tr === 'whip') {
    clearBuf(BX1); run(BX1, a, t); clearBuf(BX2); run(BX2, b, t);
    const dir = b.dir || 1, e = io(u), off = -dir * e * W;
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
    for (let k = 0; k < 5; k++) {
      const sm = (k - 2) * 30 * Math.sin(Math.PI * u);
      ctx.globalAlpha = k === 2 ? 1 : 0.26;
      ctx.drawImage(BUF1, off + sm, 0); ctx.drawImage(BUF2, off + dir * W + sm, 0);
    }
    ctx.globalAlpha = 1;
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
