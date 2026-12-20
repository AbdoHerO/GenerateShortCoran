// h8318 «أنه ذكر رجلا من بني إسرائيل، سأل بعض بني إسرائيل أن يسلفه ألف دينار» : STYLE "story" (a short cartoon FILM).
// The hadith IS the story; every shot stages its events in their order (al-Bukhari, HadeethEnc explanation):
//   1. town     a coastal town of Bani Isra'il; the borrower (blue robe, white turban, black beard, satchel) walks to
//               the lender's door (maroon robe, cream cloak, cream head cloth, grey beard).
//   2. request  the courtyard: «أن يسلفه ألف دينار» - «ائتني بالشهداء» - «كفى بالله شهيدا» - «فأتني بالكفيل» -
//               «كفى بالله كفيلا» - «صدقت» (two-shot, over-the-shoulder shots).
//   3. give     close shot: the purse passes from the lender's hand to the borrower's hands «إلى أجل مسمى».
//   4. sail     «فخرج في البحر»: his ship crosses the sea to a far coast.
//   5. market   «فقضى حاجته»: time-lapse at his stall in the far port (the explanation: «يتجر فيه»); his goods sell.
//   6. pier     the due date: he searches the empty harbour «فلم يجد مركبا».
//   7. wood     close shots: «فأخذ خشبة فنقرها» (chisel), «فأدخل فيها ألف دينار وصحيفة», «ثم زجج موضعها» (plug, smoothed).
//   8. sea      sunset at the water's edge: his du'a (only the verbatim label «وإني أستودعكها»), he throws the wood
//               «فرمى بها في البحر» and it goes out until the sea takes it «حتى ولجت فيه»; he turns away «ثم انصرف».
//   9. drift    the wood on the night sea, then dawn (time passing; no light, no sign: only the sea).
//  10. shore    the lender comes out at dawn «ينظر لعل مركبا قد جاء بماله»; the sea is empty; the wood washes in at
//               his feet «فإذا بالخشبة»; he takes it home as firewood.
//  11. saw      «فلما نشرها وجد المال والصحيفة»: he saws it; the coins and the letter fall out; he reads the letter.
//  12. return   the borrower lands with another thousand: «ما زلت جاهدا في طلب مركب» - «هل كنت بعثت إلي بشيء؟» -
//               «فإن الله قد أدى عنك الذي بعثت في الخشبة» - «فانصرف بالألف الدينار راشدا» (the purse is pushed back).
//  13. end      sunset: the borrower walks away with his thousand; the lender at his door; the hadith pages.
// Nothing for Allah (His witness, guarantee and delivery are shown ONLY by the verbatim labels: no light, hand or sign
// from the sky; the sun is an ordinary sun, never beaming on anyone), never the Prophet ﷺ, no angels, no women, no
// children (the lender's family «لأهله» is not shown), faceless adult men only. Neutral staging only: places, weather,
// time of day, travel, waiting; passers-by in the market are anonymous silhouettes; one silhouette sailor steers.
// Text: none here. The core draws the title, the verbatim dialogue labels (chips above the speaker; this file draws
// the small pointer under a spoken line), the hadith pages, the source and the brand.
const W = 1080, H = 1920, TAU = Math.PI * 2;
let K, D;
const A = {};                 // painted assets (setup)
let BUF1, BX1, BUF2, BX2;     // transition buffers
const ANC = {};               // label anchors of the frame being drawn: {b, l, pouch, log, hole, ...} -> [x, y]

// ------------------------------------------------------------------ cast (consistent looks across all shots)
const BOR = { skin: '#c99a74', beard: '#211712', robe: '#3b5d90', wrap: '#f3eee2', wrapStyle: 'turban', bundle: '#8a6240', trousers: '#2a3450' };
const LEN = { skin: '#b98b66', beard: '#aaa398', robe: '#8e3a33', robe2: '#e4d4b2', cloak: true, wrap: '#efe8d8', wrapStyle: 'ghutra', trousers: '#4a2c26' };
const SAILOR = { skin: '#7a5a48', beard: '#2a1d17', robe: '#4a4038', wrap: '#6a5a48', wrapStyle: 'cap', trousers: '#2a241e' };

// ------------------------------------------------------------------ time line: shots and transitions
const SHOTS = [
  ['town', 0, 4.8], ['request', 4.8, 14.55], ['give', 14.55, 16.5], ['sail', 16.5, 19.4], ['market', 19.4, 21.6],
  ['pier', 21.6, 25.4], ['carve', 25.4, 27.3], ['fill', 27.3, 29.1], ['seal', 29.1, 31.0], ['dua', 31.0, 34.0],
  ['throw', 34.0, 37.0], ['drift', 37.0, 39.0], ['find', 39.0, 43.4], ['saw', 43.4, 47.4], ['arrive', 47.4, 48.7],
  ['meet', 48.7, 56.4], ['end', 56.4, 75.0],
];
// designed transitions at shot boundaries (others are hard cuts): dissolve | whip (fast pan) | dip (through black)
const TRANS = { 16.5: ['whip', 0.36], 19.4: ['dissolve', 0.5], 25.4: ['dissolve', 0.5], 31.0: ['dissolve', 0.6], 37.0: ['dissolve', 0.7],
  39.0: ['dissolve', 0.7], 47.4: ['whip', 0.36], 56.4: ['dissolve', 0.8], 4.8: ['dip', 0.3] };
const SPEAKER = { req: 'b', wit: 'l', shd: 'b', kaf: 'l', kfl: 'b', sdq: 'l', ajl: 'pouch', none: 'b', naqr: 'b', fill: 'hole', seal: 'hole',
  wada: 'b', throw: 'b', look: 'l', wood: 'l', found: 'l', jahid: 'b', hal: 'l', adda: 'l', insarif: 'l' };
const SPOKEN = new Set(['wit', 'shd', 'kaf', 'kfl', 'sdq', 'wada', 'jahid', 'hal', 'adda', 'insarif']);

// ------------------------------------------------------------------ small maths
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, u) => a + (b - a) * u;
const pr = (t, a, b) => (b <= a ? (t >= a ? 1 : 0) : cl((t - a) / (b - a)));
const sm = (x) => x * x * (3 - 2 * x);
const ss = (t, a, b) => sm(pr(t, a, b));
const io = (x) => -(Math.cos(Math.PI * x) - 1) / 2;
const oc = (x) => 1 - Math.pow(1 - x, 3);
const kf = (t, k) => K.keys(t, k, K.ease.inOutSine);
const L2 = (p, q, u) => [lerp(p[0], q[0], u), lerp(p[1], q[1], u)];
// hand keyframes: frames [[t, [[x,y] far, [x,y] near]], ...]
function hk(t, frames) {
  if (t <= frames[0][0]) return frames[0][1];
  for (let i = 0; i < frames.length - 1; i++) {
    const [ta, a] = frames[i], [tb, b] = frames[i + 1];
    if (t <= tb) { const u = io(pr(t, ta, tb)); return a.map((p, j) => L2(p, b[j], u)); }
  }
  return frames[frames.length - 1][1];
}
// facing with paper-cut turns: frames [[t, ±1], ...]; each turn takes 0.26 s (the figure narrows, then flips)
function face(t, frames) {
  let f = frames[0][1];
  for (let i = 1; i < frames.length; i++) {
    const [ti, fi] = frames[i];
    if (t >= ti) f = lerp(frames[i - 1][1], fi, io(pr(t, ti, ti + 0.26)));
  }
  return Math.abs(f) < 0.14 ? (f < 0 ? -0.14 : 0.14) : f;
}

// ------------------------------------------------------------------ 2D camera (stage px -> screen px) + parallax
const C = (fx, fy, z, sx = 540, sy = 960) => ({ fx, fy, z, sx, sy });
const ID = C(540, 960, 1);
const cmix = (a, b, u) => C(lerp(a.fx, b.fx, u), lerp(a.fy, b.fy, u), lerp(a.z, b.z, u), lerp(a.sx, b.sx, u), lerp(a.sy, b.sy, u));
const par = (c, p) => cmix(ID, c, p);
function camK(t, frames) {
  if (t <= frames[0][0]) return frames[0][1];
  for (let i = 0; i < frames.length - 1; i++) {
    if (t <= frames[i + 1][0]) return cmix(frames[i][1], frames[i + 1][1], io(pr(t, frames[i][0], frames[i + 1][0])));
  }
  return frames[frames.length - 1][1];
}
const setCam = (ctx, c) => ctx.setTransform(c.z, 0, 0, c.z, c.sx - c.fx * c.z, c.sy - c.fy * c.z);
const pt = (c, x, y) => [c.sx + (x - c.fx) * c.z, c.sy + (y - c.fy) * c.z];
const reset = (ctx) => { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.filter = 'none'; };

// ------------------------------------------------------------------ lights for the figures
const LIT = {
  morning: { dir: 0.7, rim: '#fff0cf', rimA: 0.55, key: '#fff4dc', keyA: 0.18, amb: '#2d3d6a', ambA: 0.05, shadow: '#1d1830' },
  court: { dir: -0.7, rim: '#ffe6b8', rimA: 0.5, key: '#fff0d4', keyA: 0.2, amb: '#5a3a30', ambA: 0.04, shadow: '#2a1c22' },
  day: { dir: 0.6, rim: '#ffffff', rimA: 0.45, key: '#ffffff', keyA: 0.16, amb: '#2a4a7a', ambA: 0.05, shadow: '#1a2030' },
  gold: { dir: 0.8, rim: '#ffd08a', rimA: 0.85, key: '#ffe2b0', keyA: 0.2, amb: '#4a3050', ambA: 0.1, shadow: '#24142a' },
  sunset: { dir: 1, rim: '#ffa860', rimA: 1, key: '#ffcf9a', keyA: 0.1, amb: '#3a2040', ambA: 0.3, shadow: '#1a0c1c' },
  dusk: { dir: 1, rim: '#ff9a70', rimA: 0.8, key: '#ffb890', keyA: 0.06, amb: '#26183a', ambA: 0.42, shadow: '#120a18' },
  dawn: { dir: 0.8, rim: '#ffc8a8', rimA: 0.75, key: '#ffe0cc', keyA: 0.14, amb: '#3a3060', ambA: 0.16, shadow: '#1c1430' },
  fg: { dir: -0.6, rim: '#ffe6b8', rimA: 0.4, key: '#fff0d4', keyA: 0.04, amb: '#140e18', ambA: 0.5, shadow: '#0c0810' },
  fgd: { dir: -0.6, rim: '#ffe6b8', rimA: 0.3, key: '#fff0d4', keyA: 0, amb: '#140c10', ambA: 0.62, shadow: '#0c0810' },
  sil: { dir: 0.6, rim: '#ffe0b0', rimA: 0.25, key: '#ffffff', keyA: 0, amb: '#2a2018', ambA: 0.75, shadow: '#120c08', flat: true },
};
// a figure under a camera: drawn at screen resolution; returns screen anchors (head, top, hands)
function man(ctx, c, x, y, s, facing, pose, look, light, opts) {
  const [X, Y] = pt(c, x, y), S = s * c.z;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (opts && opts.blur) ctx.filter = `blur(${opts.blur}px)`;
  K.figure(ctx, X, Y, S, facing, pose, look, light, opts || {});
  ctx.restore();
  const hc = pose._hc || [0.016, -0.912], hs = pose._hands || [[0, -0.5], [0, -0.5]];
  return { X, Y, S, f: facing, head: [X + facing * hc[0] * S, Y + hc[1] * S], top: [X + facing * hc[0] * S, Y + (hc[1] - 0.085) * S],
    hands: hs.map((h) => [X + facing * h[0] * S, Y + h[1] * S]) };
}
const stand = (hands, o = {}) => K.standPose({ hands, ...o });
const REST = [[-0.02, -0.5], [0.02, -0.49]];
const walkMan = (dist, o = {}) => K.walkPose(dist, { stride: 0.62, lean: 0.05, ...o });

// ------------------------------------------------------------------ palettes
const SKYP = {
  morning: { stops: [[0, '#5e94c9'], [0.45, '#8fb8dc'], [0.78, '#dfe2dc'], [1, '#f7dcb4']], cl: { col: '#b4c8e2', lit: '#fff4e2', litBottom: 0.7, cover: 0.42 } },
  day: { stops: [[0, '#3f7fc4'], [0.5, '#78abdb'], [0.85, '#c6ddeb'], [1, '#e8f0ee']], cl: { col: '#c9dbee', lit: '#ffffff', litBottom: 0.6, cover: 0.48 } },
  gold: { stops: [[0, '#4d74a8'], [0.42, '#9aaec4'], [0.74, '#e8c898'], [1, '#f8d49c']], cl: { col: '#a8a2b6', lit: '#ffe2b0', litBottom: 0.85, cover: 0.45 } },
  sunset: { stops: [[0, '#2b376a'], [0.33, '#6a5888'], [0.6, '#d8826a'], [0.84, '#f5ad68'], [1, '#ffd08a']], cl: { col: '#5c4870', lit: '#ffb07a', litBottom: 0.95, cover: 0.5 } },
  night: { stops: [[0, '#060b20'], [0.5, '#0f1c44'], [0.85, '#1d305f'], [1, '#2a3d70']], cl: { col: '#18234c', lit: '#3d4a78', litBottom: 0.5, cover: 0.3 } },
  dawn: { stops: [[0, '#3b4b84'], [0.4, '#8784b2'], [0.72, '#e6a8a0'], [1, '#fbd3aa']], cl: { col: '#8a7ea6', lit: '#ffd2b2', litBottom: 0.9, cover: 0.42 } },
};
const SEA = {
  morning: { far: '#8db2cc', near: '#2c6891', crest: '#eef6fa', glint: '#fff6e0', haze: '#f4e6cf' },
  day: { far: '#76aad2', near: '#1d5d8e', crest: '#f4f9fc', glint: '#ffffff', haze: '#e6eff0' },
  gold: { far: '#cdbb9e', near: '#2b5c7e', crest: '#fbe9cc', glint: '#fff0c8', haze: '#f6d9a8' },
  sunset: { far: '#e6a27a', near: '#363b66', crest: '#ffd4a2', glint: '#ffe2aa', haze: '#f7b07a' },
  dusk: { far: '#a87a8a', near: '#1f2448', crest: '#e8b0a0', glint: '#ffd0a0', haze: '#c0808a' },
  night: { far: '#2a3a6a', near: '#08112c', crest: '#7d93cc', glint: '#dfe6ff', haze: '#33457a' },
  dawn: { far: '#d6a8aa', near: '#384a78', crest: '#ffe2d2', glint: '#fff0e0', haze: '#f6c8b0' },
};
const mixPal = (a, b, u) => { const o = {}; for (const k in a) o[k] = K.mix(a[k], b[k], u); return o; };

// ================================================================== setup: paint the sets once
function setup(k, d) {
  K = k; D = d;
  [BUF1, BX1] = K.mk(W, H); [BUF2, BX2] = K.mk(W, H);
  A.sky = {};
  let seed = 3;
  for (const name in SKYP) {
    const P = SKYP[name];
    A.sky[name] = K.paintSky({ w: 1620, h: 1400, stops: P.stops, seed: (seed += 7), paint: 1, dabs: 1.0, jitter: 0.06, vary: 0.08,
      clouds: { y0: 0.12, y1: 0.72, cover: P.cl.cover, col: P.cl.col, lit: P.cl.lit, litBottom: P.cl.litBottom, sx: 520, sy: 90, alpha: 0.9 } });
  }
  A.townBack = paintTownBack('#efe3cd', '#c9b393', '#d9c29a');
  A.house = paintHouse();
  A.townBackSun = K.tint(A.townBack, '#e08a66', 0.55, { lift: '#ff9a60', liftA: 0.08 });
  A.houseSun = K.tint(A.house, '#d07a5a', 0.6, { lift: '#ff9a60', liftA: 0.06 });
  A.townBackDawn = K.tint(A.townBack, '#9a86b4', 0.45, { lift: '#ffc0a0', liftA: 0.05 });
  A.court = paintCourt();
  {
    const [c0, x0] = K.mk(W, H);
    K.drawSky(x0, [A.sky.morning], 0, { y: -500, h: 1400 });
    x0.drawImage(A.court, -140 + 1.3 * CX0, -260, CW * 1.3, CH * 1.3);
    const [c, x] = K.mk(W, H);
    x.filter = 'blur(16px)'; x.drawImage(c0, 0, 0); x.filter = 'none';
    A.courtBlur = c;
  }
  A.market = paintMarket();
  A.farPort = paintFarPort();
}

// ------------------------------------------------------------------ painting helpers
function plaster(x, X, Y, w, h, col, n, seed, a = 0.3) {
  x.save(); x.beginPath(); x.rect(X, Y, w, h); x.clip();
  for (let i = 0; i < n; i++) {
    K.dab(x, X + K.rnd(i, seed) * w, Y + K.rnd(i, seed + 1) * h, 20 + K.rnd(i, seed + 2) * 70, 3 + K.rnd(i, seed + 3) * 7,
      (K.rnd(i, seed + 4) - 0.5) * 0.25, K.shade(col, (K.rnd(i, seed + 5) - 0.5) * 0.12), a, i + seed);
  }
  x.restore();
}
function archPath(x, X0, X1, top, spring, bottom, pointed = false) {
  const cx = (X0 + X1) / 2, r = (X1 - X0) / 2;
  x.beginPath(); x.moveTo(X0, bottom); x.lineTo(X0, spring);
  if (pointed) { x.quadraticCurveTo(X0, top + (spring - top) * 0.2, cx, top); x.quadraticCurveTo(X1, top + (spring - top) * 0.2, X1, spring); }
  else x.ellipse(cx, spring, r, spring - top, 0, Math.PI, TAU);
  x.lineTo(X1, bottom); x.closePath();
}
// a whitewashed block house (front + side face to the left: the light comes from the right)
function block(x, X, Y, w, h, o) {
  const sd = o.sd ?? 26, wall = o.wall, side = o.side;
  x.fillStyle = side; x.beginPath(); x.moveTo(X, Y - h); x.lineTo(X - sd, Y - h - sd * 0.45); x.lineTo(X - sd, Y - sd * 0.45); x.lineTo(X, Y); x.closePath(); x.fill();
  x.fillStyle = wall; x.fillRect(X, Y - h, w, h);
  plaster(x, X, Y - h, w, h, wall, Math.round(w * h / 900), o.seed || 5, 0.25);
  // parapet + roof edge shadow
  x.fillStyle = K.shade(wall, -0.06); x.fillRect(X - 3, Y - h - 9, w + 6, 10);
  x.fillStyle = K.shade(side, -0.1); x.beginPath(); x.moveTo(X - 3, Y - h - 9); x.lineTo(X - sd - 3, Y - h - 9 - sd * 0.45); x.lineTo(X - sd - 3, Y - h - sd * 0.45 + 1); x.lineTo(X - 3, Y - h + 1); x.closePath(); x.fill();
  if (o.dome) {
    const cx = X + w / 2, r = Math.min(w * 0.36, 60);
    const g = x.createLinearGradient(cx - r, 0, cx + r, 0); g.addColorStop(0, K.shade(wall, -0.18)); g.addColorStop(0.7, wall); g.addColorStop(1, K.shade(wall, 0.08));
    x.fillStyle = g; x.beginPath(); x.ellipse(cx, Y - h - 6, r, r * 0.9, 0, Math.PI, TAU); x.fill();
  }
  // windows (arched, dark) and a door
  const nw = o.win ?? 2;
  for (let i = 0; i < nw; i++) {
    const wx = X + w * ((i + 0.5) / nw) - 10, wy = Y - h + h * 0.22;
    x.fillStyle = o.winCol || '#4a3a34'; x.beginPath(); x.roundRect(wx, wy, 20, 30, [10, 10, 1, 1]); x.fill();
  }
  if (o.door) { x.fillStyle = o.door; x.beginPath(); x.roundRect(X + w * 0.6, Y - 62, 30, 62, [15, 15, 0, 0]); x.fill(); }
}
function palmTree(x, bx, by, h, lean, col, frond) {
  const tx = bx + lean * h, ty = by - h;
  x.strokeStyle = col; x.lineCap = 'round'; x.lineWidth = Math.max(4, h * 0.035);
  x.beginPath(); x.moveTo(bx, by); x.quadraticCurveTo(bx + lean * h * 0.15, by - h * 0.6, tx, ty); x.stroke();
  x.fillStyle = frond;
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI / 2 + (i / 8 - 0.5) * 3.5, Lf = h * (0.36 + (i % 3) * 0.06);
    const ex = tx + Math.cos(a) * Lf, ey = ty + Math.sin(a) * Lf * 0.5 + Lf * 0.36;
    x.beginPath(); x.moveTo(tx, ty); x.quadraticCurveTo(tx + Math.cos(a) * Lf * 0.6, ty + Math.sin(a) * Lf * 0.6 - h * 0.05, ex, ey);
    x.quadraticCurveTo(tx + Math.cos(a) * Lf * 0.55, ty + Math.sin(a) * Lf * 0.5 + h * 0.02, tx, ty); x.fill();
  }
}
// the lender's town (behind the house): a hill of whitewashed houses coming down to the shore. Canvas covers stage
// x -300..1500, y 560..1660 (x0 = -300, y0 = 560).
function paintTownBack(wall, side, hill) {
  const [c, x] = K.mk(1800, 1100), X0 = -300, Y0 = 560;
  const sx = (X) => X - X0, sy = (Y) => Y - Y0;
  // the hill
  const hillY = (X) => 1600 - 860 * K.smooth(cl((780 - X) / 1080)) + 16 * Math.sin(X / 90);
  x.fillStyle = hill; x.beginPath(); x.moveTo(0, 1100);
  for (let X = X0; X <= 900; X += 10) x.lineTo(sx(X), sy(hillY(X)));
  x.lineTo(sx(900), 1100); x.closePath(); x.fill();
  x.save(); x.clip(); for (let i = 0; i < 400; i++) K.dab(x, K.rnd(i, 3) * 1200, 300 + K.rnd(i, 4) * 800, 30 + K.rnd(i, 5) * 80, 4 + K.rnd(i, 6) * 8, 0, K.shade(hill, (K.rnd(i, 7) - 0.5) * 0.18), 0.3, i); x.restore();
  // houses stacked up the hill (back rows first)
  const rows = [];
  for (let i = 0; i < 64; i++) {
    const X = X0 + 20 + K.rnd(i, 11) * 980, base = hillY(X + 40) + 30 + K.rnd(i, 12) * 40;
    if (X > 700) continue;
    rows.push({ X, base, w: 70 + K.rnd(i, 13) * 80, h: 60 + K.rnd(i, 14) * 90, dome: K.rnd(i, 15) < 0.22, win: 1 + Math.floor(K.rnd(i, 16) * 2), i });
  }
  rows.sort((a, b) => a.base - b.base);
  for (const r of rows) {
    const lightK = 0.9 + 0.1 * K.rnd(r.i, 17);
    block(x, sx(r.X), sy(r.base), r.w, r.h, { wall: K.shade(wall, (lightK - 1) * 2), side, sd: 18, dome: r.dome, win: r.win, seed: 20 + r.i,
      door: K.rnd(r.i, 18) < 0.4 ? (K.rnd(r.i, 19) < 0.5 ? '#3d7b80' : '#6a4a36') : null });
    if (K.rnd(r.i, 20) < 0.25) palmTree(x, sx(r.X + r.w + 10), sy(r.base), 120 + K.rnd(r.i, 21) * 60, -0.1 + K.rnd(r.i, 22) * 0.2, '#6a5a44', '#4f7a4a');
  }
  // a sea wall at the foot of the town (where the quay starts)
  x.fillStyle = K.shade(hill, -0.12); x.fillRect(sx(560), sy(1588), 1000, 14);
  return c;
}
// the lender's house: the big front at the left of the street (stage x -260..420, y 1000..1660)
function paintHouse() {
  const [c, x] = K.mk(700, 680), X0 = -270, Y0 = 990;
  const sx = (X) => X - X0, sy = (Y) => Y - Y0;
  const wall = '#ead6b2', side = '#c4a882';
  // main block
  x.fillStyle = wall; x.fillRect(sx(-260), sy(1040), 680, 560);
  plaster(x, sx(-260), sy(1040), 680, 560, wall, 420, 71, 0.28);
  x.fillStyle = side; x.fillRect(sx(400), sy(1040), 22, 560);
  x.fillStyle = K.shade(wall, -0.08); x.fillRect(sx(-266), sy(1028), 692, 16);
  // upper window with a wooden lattice
  x.fillStyle = '#6a4630'; x.beginPath(); x.roundRect(sx(-80), sy(1120), 150, 170, 10); x.fill();
  x.fillStyle = '#3a2618';
  for (let i = 0; i < 6; i++) for (let j = 0; j < 7; j++) if ((i + j) % 2 === 0) x.fillRect(sx(-70) + i * 22, sy(1130) + j * 22, 12, 12);
  // the arched door (teal wood, studs) with a stone frame
  x.fillStyle = '#d2bc94'; archPath(x, sx(150), sx(330), sy(1300), sy(1380), sy(1600)); x.fill();
  x.fillStyle = '#2f6f78'; archPath(x, sx(166), sx(314), sy(1318), sy(1390), sy(1600)); x.fill();
  x.strokeStyle = '#1f4f56'; x.lineWidth = 4; x.beginPath(); x.moveTo(sx(240), sy(1320)); x.lineTo(sx(240), sy(1600)); x.stroke();
  x.fillStyle = '#e2c37a';
  for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) { x.beginPath(); x.arc(sx(188 + i * 36 - (i > 1 ? -4 : 0)), sy(1410 + j * 38), 3.2, 0, TAU); x.fill(); }
  // a lamp bracket by the door
  x.fillStyle = '#4a3020'; x.fillRect(sx(350), sy(1330), 26, 6); x.fillStyle = '#b07a3a'; x.beginPath(); x.roundRect(sx(358), sy(1336), 16, 26, 4); x.fill();
  // step + base
  x.fillStyle = K.shade(wall, -0.2); x.fillRect(sx(-260), sy(1590), 680, 12);
  x.fillStyle = '#bda27c'; x.fillRect(sx(140), sy(1596), 200, 10);
  // potted plant by the wall
  x.fillStyle = '#a85a3a'; x.beginPath(); x.moveTo(sx(30), sy(1600)); x.lineTo(sx(20), sy(1540)); x.lineTo(sx(90), sy(1540)); x.lineTo(sx(80), sy(1600)); x.closePath(); x.fill();
  for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i / 8 - 0.5) * 2.4; x.strokeStyle = '#4f7a46'; x.lineWidth = 7; x.lineCap = 'round'; x.beginPath(); x.moveTo(sx(55), sy(1540)); x.quadraticCurveTo(sx(55 + Math.cos(a) * 40), sy(1540 + Math.sin(a) * 50), sx(55 + Math.cos(a) * 70), sy(1540 + Math.sin(a) * 70 + 20)); x.stroke(); }
  return c;
}
// the courtyard of the lender's house (screen = stage at zoom 1): transparent above the wall
const CX0 = -200, CW = 1480, CH = 2300;
function paintCourt() {
  const [c, x] = K.mk(CW, CH);
  x.translate(-CX0, 0);
  const wall = '#eadfca';
  // back wall
  const g = x.createLinearGradient(0, 470, 0, 1500); g.addColorStop(0, '#d9c8ad'); g.addColorStop(1, wall);
  x.fillStyle = g; x.fillRect(CX0, 470, CW, 1040);
  plaster(x, CX0, 470, CW, 1040, wall, 1200, 31, 0.3);
  x.fillStyle = '#c9b391'; x.fillRect(CX0, 1440, CW, 64);
  // a second lattice window at the far left
  x.fillStyle = '#5c3c26'; x.beginPath(); x.roundRect(-150, 820, 110, 200, [55, 55, 6, 6]); x.fill();
  // the arched street door (left): the bright street and the sea seen through it, the door leaves open
  const X0 = 96, X1 = 386;
  x.fillStyle = '#c9b18a'; archPath(x, X0 - 26, X1 + 26, 720, 880, 1500); x.fill();
  x.save(); archPath(x, X0, X1, 748, 900, 1500); x.clip();
  const og = x.createLinearGradient(0, 748, 0, 1500);
  og.addColorStop(0, '#bcd8ee'); og.addColorStop(0.5, '#e6eef0'); og.addColorStop(0.62, '#6aa0c4'); og.addColorStop(0.72, '#4a86b0'); og.addColorStop(0.73, '#e8d6b2'); og.addColorStop(1, '#d8c29c');
  x.fillStyle = og; x.fillRect(X0, 748, X1 - X0, 760);
  x.fillStyle = '#efe3cd'; x.fillRect(X0 + 150, 1080, 110, 90); x.fillRect(X0 + 20, 1110, 70, 60); x.fillStyle = '#c9b393'; x.fillRect(X0 + 140, 1080, 10, 90);
  x.restore();
  for (const [a, b, dir] of [[X0, X0 + 40, -1], [X1 - 40, X1, 1]]) {
    x.fillStyle = '#5a3a26'; x.beginPath(); x.moveTo(a, 900); x.lineTo(b, 905); x.lineTo(b, 1500); x.lineTo(a, 1500); x.closePath(); x.fill();
    x.fillStyle = '#d6b46e'; for (let j = 0; j < 8; j++) { x.beginPath(); x.arc((a + b) / 2, 940 + j * 72, 3, 0, TAU); x.fill(); }
  }
  x.strokeStyle = '#a88d68'; x.lineWidth = 3;
  for (let i = 0; i < 9; i++) { const a = Math.PI + (i / 8) * Math.PI; x.beginPath(); x.moveTo(241 + Math.cos(a) * 145, 900 + Math.sin(a) * 152); x.lineTo(241 + Math.cos(a) * 171, 900 + Math.sin(a) * 180); x.stroke(); }
  // the lattice window and the lamp niche (right)
  x.fillStyle = '#5c3c26'; x.beginPath(); x.roundRect(590, 800, 160, 250, [80, 80, 6, 6]); x.fill();
  x.fillStyle = '#f2e2c0';
  for (let i = 0; i < 6; i++) for (let j = 0; j < 9; j++) if ((i + j) % 2 === 0) { x.globalAlpha = 0.85; x.fillRect(604 + i * 23, 860 + j * 20, 11, 9); }
  x.globalAlpha = 1;
  x.fillStyle = '#b89c78'; x.beginPath(); x.roundRect(880, 860, 120, 190, [60, 60, 4, 4]); x.fill();
  x.fillStyle = '#9a7c58'; x.fillRect(880, 1040, 120, 10);
  x.fillStyle = '#a5653a'; x.beginPath(); x.ellipse(940, 1028, 30, 12, 0, 0, TAU); x.fill(); x.beginPath(); x.moveTo(965, 1024); x.lineTo(992, 1014); x.lineTo(968, 1032); x.closePath(); x.fill();
  // jars by the door
  for (const [jx, jh, col] of [[430, 120, '#b06a40'], [482, 86, '#9a5a3a']]) {
    x.fillStyle = col; x.beginPath(); x.ellipse(jx, 1500 - jh * 0.45, jh * 0.32, jh * 0.45, 0, 0, TAU); x.fill();
    x.fillStyle = K.shade(col, -0.2); x.fillRect(jx - jh * 0.12, 1500 - jh * 0.98, jh * 0.24, jh * 0.12);
    x.fillStyle = K.rgba('#ffffff', 0.18); x.beginPath(); x.ellipse(jx + jh * 0.12, 1500 - jh * 0.55, jh * 0.06, jh * 0.2, 0, 0, TAU); x.fill();
  }
  // the stone bench (mastaba) with a rug and cushions (right)
  x.fillStyle = '#c9b089'; x.fillRect(600, 1360, 680, 145);
  x.fillStyle = '#dcc7a2'; x.fillRect(592, 1348, 688, 16);
  x.fillStyle = '#9a3a32'; x.fillRect(640, 1336, 640, 18);
  x.fillStyle = '#9a3a32'; x.fillRect(660, 1354, 380, 46);
  x.fillStyle = '#e0b85e'; for (let i = 0; i < 12; i++) x.fillRect(676 + i * 30, 1366, 12, 6);
  x.fillStyle = '#5e2622'; for (let i = 0; i < 38; i++) x.fillRect(662 + i * 10, 1398, 3, 12);
  for (const [cx, col] of [[730, '#7a2e2a'], [960, '#3e6a6a']]) {
    x.fillStyle = col; x.beginPath(); x.roundRect(cx - 70, 1232, 140, 112, 34); x.fill();
    x.fillStyle = K.shade(col, 0.18); x.beginPath(); x.roundRect(cx - 54, 1250, 108, 20, 10); x.fill();
  }
  // the floor: stone flags in perspective
  const fg = x.createLinearGradient(0, 1500, 0, CH); fg.addColorStop(0, '#d8c4a0'); fg.addColorStop(1, '#a88c64');
  x.fillStyle = fg; x.fillRect(CX0, 1500, CW, CH - 1500);
  plaster(x, CX0, 1500, CW, CH - 1500, '#cdb790', 800, 61, 0.25);
  x.strokeStyle = K.rgba('#7a6448', 0.35); x.lineWidth = 2;
  let yy = 1500, dy = 26;
  while (yy < CH) { yy += dy; dy *= 1.32; x.beginPath(); x.moveTo(CX0, yy); x.lineTo(CX0 + CW, yy); x.stroke(); }
  for (let i = -14; i <= 14; i++) { x.beginPath(); x.moveTo(540 + i * 70, 1500); x.lineTo(540 + i * 380, CH); x.stroke(); }
  // the pergola over the wall top: beams + vine
  x.fillStyle = '#6a4630'; x.fillRect(CX0, 440, CW, 34);
  for (let i = -1; i < 9; i++) { x.fillStyle = '#5a3a26'; x.fillRect(i * 170 + 30, 400, 26, 80); }
  for (let i = 0; i < 220; i++) {
    const vx = CX0 + K.rnd(i, 81) * CW, vy = 430 + Math.pow(K.rnd(i, 82), 2) * 150 * (0.5 + 0.5 * Math.sin(vx / 120));
    x.fillStyle = K.mix('#3f6a3a', '#7aa05a', K.rnd(i, 83)); x.beginPath(); x.ellipse(vx, vy, 16 + K.rnd(i, 84) * 14, 10 + K.rnd(i, 85) * 8, K.rnd(i, 86) * 3, 0, TAU); x.fill();
  }
  return c;
}
// the far port market (screen space): an ochre arcade, striped awnings, a paved street; transparent above 600
function paintMarket() {
  const [c, x] = K.mk(W, H);
  const wall = '#d9a866';
  x.fillStyle = wall; x.fillRect(0, 600, W, 960);
  plaster(x, 0, 600, W, 960, wall, 700, 91, 0.3);
  x.fillStyle = K.shade(wall, -0.12); x.fillRect(0, 590, W, 24);
  for (let i = 0; i < 3; i++) {
    const X0 = 40 + i * 350, X1 = X0 + 300;
    x.fillStyle = '#6e4428'; archPath(x, X0, X1, 760, 900, 1560, true); x.fill();
    x.fillStyle = K.rgba('#2a160c', 0.5); archPath(x, X0 + 30, X1 - 30, 820, 940, 1560, true); x.fill();
    x.strokeStyle = '#efd2a0'; x.lineWidth = 6; archPath(x, X0, X1, 760, 900, 1560, true); x.stroke();
  }
  // awnings (striped) over the stalls
  for (let i = 0; i < 3; i++) {
    const X0 = 20 + i * 350, w = 340;
    for (let s = 0; s < 8; s++) {
      x.fillStyle = s % 2 ? '#f1e2c4' : (i === 1 ? '#3f6f8a' : '#b8483a');
      x.beginPath(); x.moveTo(X0 + s * w / 8, 1150); x.lineTo(X0 + (s + 1) * w / 8, 1150); x.lineTo(X0 + (s + 1) * w / 8 + 6, 1250); x.lineTo(X0 + s * w / 8 + 6, 1250); x.closePath(); x.fill();
    }
    x.fillStyle = K.rgba('#000000', 0.18); x.fillRect(X0 + 6, 1250, w, 14);
    for (let s = 0; s < 8; s++) { x.fillStyle = s % 2 ? '#f1e2c4' : (i === 1 ? '#3f6f8a' : '#b8483a'); x.beginPath(); x.arc(X0 + 6 + (s + 0.5) * w / 8, 1250, w / 16, 0, Math.PI); x.fill(); }
  }
  // the street
  const g = x.createLinearGradient(0, 1560, 0, H); g.addColorStop(0, '#c8a070'); g.addColorStop(1, '#8a6440');
  x.fillStyle = g; x.fillRect(0, 1560, W, H - 1560);
  x.strokeStyle = K.rgba('#5a3e24', 0.35); x.lineWidth = 2;
  let yy = 1560, dy = 24; while (yy < H) { yy += dy; dy *= 1.35; x.beginPath(); x.moveTo(0, yy); x.lineTo(W, yy); x.stroke(); }
  // sacks and jars along the wall
  for (let i = 0; i < 6; i++) {
    const sx0 = 60 + i * 190 + K.rnd(i, 3) * 40;
    if (sx0 > 380 && sx0 < 760) continue;
    x.fillStyle = K.mix('#a88a5c', '#c8a878', K.rnd(i, 4)); x.beginPath(); x.ellipse(sx0, 1525, 46, 42, 0, 0, TAU); x.fill();
    x.fillStyle = '#8a6a40'; x.fillRect(sx0 - 20, 1478, 40, 10);
  }
  return c;
}
// the far coast seen from the sea: ochre domes and towers on a low shore (transparent canvas 1200 x 260)
function paintFarPort() {
  const [c, x] = K.mk(1200, 280);
  x.fillStyle = '#c9a77a'; x.beginPath(); x.moveTo(0, 280); x.lineTo(0, 220); x.quadraticCurveTo(300, 190, 600, 205); x.quadraticCurveTo(900, 215, 1200, 200); x.lineTo(1200, 280); x.closePath(); x.fill();
  for (let i = 0; i < 26; i++) {
    const X = 40 + i * 44 + K.rnd(i, 2) * 20, w = 34 + K.rnd(i, 3) * 40, h = 40 + K.rnd(i, 4) * 70, base = 212 + K.rnd(i, 5) * 8;
    x.fillStyle = K.mix('#d6a868', '#e8c48a', K.rnd(i, 6)); x.fillRect(X, base - h, w, h);
    x.fillStyle = K.shade('#d6a868', -0.2); x.fillRect(X - 6, base - h + 3, 6, h - 3);
    if (K.rnd(i, 7) < 0.3) { x.fillStyle = '#e8c890'; x.beginPath(); x.ellipse(X + w / 2, base - h, w * 0.4, w * 0.38, 0, Math.PI, TAU); x.fill(); }
    x.fillStyle = '#7a5434'; x.fillRect(X + w * 0.4, base - h * 0.6, 6, 9);
  }
  return c;
}

// ================================================================== drawing blocks (per frame)
function sky(ctx, name, { y = 0, h = 1400, drift = 0, a = 1 } = {}) {
  ctx.save(); ctx.globalAlpha = a; K.drawSky(ctx, [A.sky[name]], 0, { drift, y, h }); ctx.restore();
}
// the sea between screen rows hy (horizon) and y1; crests drift by `drift` px/s at the front
function sea(ctx, t, P, { hy, y1 = H, drift = 30, sunX = null, glintA = 0.5, rows = 24, swell = 1, seed = 3, x0 = -20, x1 = W + 20, crestA = 1 } = {}) {
  const g = ctx.createLinearGradient(0, hy, 0, y1);
  g.addColorStop(0, P.far); g.addColorStop(0.35, K.mix(P.far, P.near, 0.55)); g.addColorStop(1, P.near);
  ctx.fillStyle = g; ctx.fillRect(x0, hy, x1 - x0, y1 - hy);
  K.haze(ctx, hy + 4, 26, P.haze, 0.5);
  ctx.save(); ctx.lineCap = 'round';
  for (let r = 0; r < rows; r++) {
    const u = (r + 0.5) / rows, y = hy + (y1 - hy) * Math.pow(u, 1.8), sc = 0.12 + 1.5 * u;
    const sp = 70 * sc + 20, len = 34 * sc + 6, off = ((t * drift * (0.25 + 0.75 * u) + K.rnd(r, seed) * sp) % sp + sp) % sp;
    ctx.strokeStyle = K.rgba(P.crest, (0.16 + 0.34 * u) * crestA); ctx.lineWidth = 1 + 2.4 * sc;
    ctx.beginPath();
    for (let x = x0 - sp + off, i = 0; x < x1 + sp; x += sp, i++) {
      const j = Math.round((x - off) / sp) + r * 131, jx = (K.rnd(j, seed + 1) - 0.5) * sp * 0.6, bob = Math.sin(t * 1.6 + j * 1.3) * 2.5 * sc * swell;
      const ll = len * (0.6 + 0.6 * K.rnd(j, seed + 2)), yy = y + bob + (K.rnd(j, seed + 3) - 0.5) * 10 * sc;
      ctx.moveTo(x + jx - ll / 2, yy); ctx.quadraticCurveTo(x + jx, yy + 3 * sc + 1, x + jx + ll / 2, yy);
    }
    ctx.stroke();
    if (sunX != null && glintA > 0) {
      const half = 30 + 260 * u;
      ctx.strokeStyle = K.rgba(P.glint, glintA * (0.35 + 0.5 * u)); ctx.lineWidth = 1.5 + 2.5 * sc;
      ctx.beginPath();
      for (let k = 0; k < 6; k++) {
        const j = r * 17 + k, gx = sunX + (K.rnd(j, seed + 7) - 0.5) * 2 * half * (0.6 + 0.4 * Math.sin(t * 0.7 + j)), tw = Math.sin(t * (2 + K.rnd(j, seed + 8) * 3) + j);
        if (tw < 0.1) continue;
        const ll = (10 + 30 * sc) * tw;
        ctx.moveTo(gx - ll / 2, y); ctx.lineTo(gx + ll / 2, y);
      }
      ctx.stroke();
    }
  }
  ctx.restore();
}
// a dhow (lateen-rigged ship) at waterline centre (x, y), hull length s px, bow towards dir (+1 right)
function dhow(ctx, x, y, s, rot, dir, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(dir * s, s);
  const hull = o.hull || '#5b3a24', strake = o.strake || '#9a6a3e', sailC = o.sailCol || '#f0e4c8', sh = o.shadow || '#3a2416';
  const sail = o.sail ?? 1;
  // mast + yard + sail (behind the hull top)
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#4a3020'; ctx.lineWidth = 0.018;
  ctx.beginPath(); ctx.moveTo(0.06, -0.12); ctx.lineTo(0.02, -1.0); ctx.stroke();
  if (sail > 0.02) {
    const T = [0.46, -0.28], Pk = [-0.42, lerp(-0.34, -1.12, sail)], Cl = [-0.32, -0.3];
    ctx.strokeStyle = '#5a3a24'; ctx.lineWidth = 0.014; ctx.beginPath(); ctx.moveTo(T[0] + 0.04, T[1] + 0.02); ctx.lineTo(Pk[0] - 0.04, Pk[1] - 0.04 * sail); ctx.stroke();
    const belly = (o.belly ?? 0.12) * sail;
    const g = ctx.createLinearGradient(-0.4, 0, 0.45, 0);
    g.addColorStop(0, K.shade(sailC, -0.22)); g.addColorStop(0.6, sailC); g.addColorStop(1, K.shade(sailC, 0.06));
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(T[0], T[1]); ctx.lineTo(Pk[0], Pk[1]);
    ctx.quadraticCurveTo(-0.42 - belly, lerp(Pk[1], Cl[1], 0.5), Cl[0], Cl[1]);
    ctx.quadraticCurveTo(0.05, -0.24 + belly * 0.3, T[0], T[1]); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = K.rgba('#8a7454', 0.35); ctx.lineWidth = 0.006;
    for (let i = 1; i < 5; i++) { const u = i / 5; ctx.beginPath(); ctx.moveTo(lerp(T[0], Pk[0], u), lerp(T[1], Pk[1], u)); ctx.lineTo(lerp(T[0], Cl[0], u) - belly * 0.4 * Math.sin(u * Math.PI), lerp(T[1], Cl[1], u)); ctx.stroke(); }
  } else {
    // furled sail along the lowered yard
    ctx.strokeStyle = '#4a3020'; ctx.lineWidth = 0.014; ctx.beginPath(); ctx.moveTo(0.5, -0.31); ctx.lineTo(-0.46, -0.47); ctx.stroke();
    ctx.strokeStyle = K.shade(sailC, -0.18); ctx.lineWidth = 0.05; ctx.beginPath(); ctx.moveTo(0.36, -0.315); ctx.quadraticCurveTo(0, -0.36, -0.34, -0.43); ctx.stroke();
    ctx.strokeStyle = sailC; ctx.lineWidth = 0.034; ctx.beginPath(); ctx.moveTo(0.36, -0.325); ctx.quadraticCurveTo(0, -0.37, -0.34, -0.44); ctx.stroke();
    ctx.strokeStyle = '#7a5a3a'; ctx.lineWidth = 0.008;
    for (let i = 0; i < 5; i++) { const u = (i + 0.5) / 5, xx = lerp(0.34, -0.32, u), yy = lerp(-0.32, -0.435, u) - 0.02 * Math.sin(Math.PI * u); ctx.beginPath(); ctx.moveTo(xx, yy - 0.03); ctx.lineTo(xx + 0.005, yy + 0.03); ctx.stroke(); }
  }
  // rigging
  ctx.strokeStyle = K.rgba('#3a2818', 0.7); ctx.lineWidth = 0.005;
  ctx.beginPath(); ctx.moveTo(0.02, -1.0); ctx.lineTo(0.56, -0.22); ctx.moveTo(0.02, -1.0); ctx.lineTo(-0.5, -0.2); ctx.stroke();
  // pennant
  const fl = Math.sin((o.t || 0) * 6) * 0.02;
  ctx.fillStyle = '#b8483a'; ctx.beginPath(); ctx.moveTo(0.02, -1.0); ctx.lineTo(-0.12, -0.99 + fl); ctx.lineTo(0.02, -0.96); ctx.closePath(); ctx.fill();
  // hull
  ctx.fillStyle = hull; ctx.beginPath();
  ctx.moveTo(-0.5, -0.17); ctx.lineTo(0.58, -0.23); ctx.quadraticCurveTo(0.44, -0.06, 0.32, 0.03); ctx.lineTo(-0.36, 0.03); ctx.quadraticCurveTo(-0.46, -0.04, -0.5, -0.17); ctx.closePath(); ctx.fill();
  ctx.fillStyle = strake; ctx.beginPath(); ctx.moveTo(-0.5, -0.17); ctx.lineTo(0.58, -0.23); ctx.lineTo(0.55, -0.19); ctx.lineTo(-0.49, -0.135); ctx.closePath(); ctx.fill();
  ctx.fillStyle = sh; ctx.beginPath(); ctx.moveTo(-0.36, 0.03); ctx.lineTo(0.32, 0.03); ctx.lineTo(0.38, -0.02); ctx.lineTo(-0.42, -0.01); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#d8b878'; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(-0.3 + i * 0.16, -0.155 - i * 0.008, 0.009, 0, TAU); ctx.fill(); }
  ctx.restore();
}
// deck point (local u along the hull: -0.5 stern .. 0.58 bow) -> screen
function deckAt(x, y, s, rot, dir, u) {
  const lx = u * s * dir, ly = lerp(-0.17, -0.23, (u + 0.5) / 1.08) * s;
  return [x + lx * Math.cos(rot) - ly * Math.sin(rot), y + lx * Math.sin(rot) + ly * Math.cos(rot)];
}
// a log lying on its side, centre (x, y), along angle `ang`; o: {hole (0..1 dark cavity), plug, bark}
function logSide(ctx, x, y, len, r, ang, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  const bark = o.bark || '#73502f';
  const g = ctx.createLinearGradient(0, -r, 0, r);
  g.addColorStop(0, K.shade(bark, 0.28)); g.addColorStop(0.4, bark); g.addColorStop(1, K.shade(bark, -0.5));
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(-len / 2, -r, len, 2 * r, r * 0.4); ctx.fill();
  ctx.strokeStyle = K.rgba('#2a1a10', 0.32); ctx.lineWidth = Math.max(1, r * 0.07); ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const yy = -r * 0.8 + (i / 5) * r * 1.6, a0 = -len / 2 + r * 0.5 + K.rnd(i, 1) * len * 0.25, a1 = len / 2 - r * 0.6 - K.rnd(i, 2) * len * 0.25;
    ctx.beginPath(); ctx.moveTo(a0, yy); ctx.lineTo(a1, yy + (K.rnd(i, 3) - 0.5) * r * 0.2); ctx.stroke();
  }
  // a knot
  ctx.fillStyle = K.shade(bark, -0.35); ctx.beginPath(); ctx.ellipse(-len * 0.22, -r * 0.2, r * 0.18, r * 0.12, 0, 0, TAU); ctx.fill();
  // the cut face at the right end (end grain + rings)
  ctx.fillStyle = '#c9a06c'; ctx.beginPath(); ctx.ellipse(len / 2 - r * 0.2, 0, r * 0.36, r * 0.96, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = K.rgba('#8a5e34', 0.55); ctx.lineWidth = Math.max(1, r * 0.05);
  for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.ellipse(len / 2 - r * 0.2, 0, r * 0.36 * k / 4, r * 0.96 * k / 4, 0, 0, TAU); ctx.stroke(); }
  if (o.hole > 0) {
    ctx.fillStyle = K.rgba('#24140a', o.hole); ctx.beginPath(); ctx.ellipse(-len * 0.05, -r * 0.82, r * 0.5, r * 0.16, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = K.rgba('#d9b07a', o.hole); ctx.beginPath(); ctx.ellipse(-len * 0.05, -r * 0.74, r * 0.5, r * 0.09, 0, 0, Math.PI); ctx.fill();
  }
  ctx.restore();
}
function coin(ctx, x, y, r, phase, a = 1) {
  const sy = Math.max(0.18, Math.abs(Math.cos(phase)));
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#a8761c'; ctx.beginPath(); ctx.ellipse(x, y + r * 0.12, r, r * sy, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#f2c95a'; ctx.beginPath(); ctx.ellipse(x, y, r, r * sy, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#c8962e'; ctx.lineWidth = Math.max(1, r * 0.14); ctx.beginPath(); ctx.ellipse(x, y, r * 0.7, r * 0.7 * sy, 0, 0, TAU); ctx.stroke();
  ctx.fillStyle = '#fff2c0'; ctx.beginPath(); ctx.ellipse(x - r * 0.3, y - r * 0.3 * sy, r * 0.22, r * 0.12 * sy, -0.5, 0, TAU); ctx.fill();
  ctx.restore();
}
function sparkle(ctx, x, y, r, a) {
  if (a <= 0.02) return;
  K.glow(ctx, x, y, r * 2.4, '#ffe6a0', a * 0.6);
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#fffbe8';
  ctx.beginPath(); ctx.moveTo(x, y - r); ctx.lineTo(x + r * 0.14, y); ctx.lineTo(x, y + r); ctx.lineTo(x - r * 0.14, y); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - r, y); ctx.lineTo(x, y + r * 0.14); ctx.lineTo(x + r, y); ctx.lineTo(x, y - r * 0.14); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// a leather purse hanging from its neck point (x, y), size s (height), swing angle ang
function pouch(ctx, x, y, s, ang = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  const col = o.col || '#8a5a32';
  const g = ctx.createRadialGradient(-s * 0.15, s * 0.45, s * 0.05, 0, s * 0.55, s * 0.6);
  g.addColorStop(0, K.shade(col, 0.25)); g.addColorStop(1, K.shade(col, -0.35));
  ctx.fillStyle = g; ctx.beginPath();
  ctx.moveTo(-s * 0.1, 0); ctx.bezierCurveTo(-s * 0.5, s * 0.2, -s * 0.5, s * 0.95, 0, s * 0.95); ctx.bezierCurveTo(s * 0.5, s * 0.95, s * 0.5, s * 0.2, s * 0.1, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#3a2010', 0.5); ctx.lineWidth = s * 0.02;
  ctx.beginPath(); ctx.moveTo(-s * 0.06, s * 0.08); ctx.quadraticCurveTo(-s * 0.2, s * 0.5, -s * 0.12, s * 0.85); ctx.moveTo(s * 0.05, s * 0.08); ctx.quadraticCurveTo(s * 0.22, s * 0.45, s * 0.18, s * 0.82); ctx.stroke();
  // gathered neck + cord
  ctx.fillStyle = K.shade(col, -0.15); ctx.beginPath(); ctx.ellipse(0, s * 0.02, s * 0.16, s * 0.07, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#d8b06a'; ctx.lineWidth = s * 0.035; ctx.beginPath(); ctx.moveTo(-s * 0.14, s * 0.06); ctx.quadraticCurveTo(0, s * 0.11, s * 0.14, s * 0.06); ctx.stroke();
  if (o.open) { for (let i = 0; i < 3; i++) coin(ctx, (i - 1) * s * 0.08, -s * 0.03 - (i % 2) * s * 0.02, s * 0.07, 1.2 + i, 1); }
  ctx.restore();
}
// a rolled letter (scroll) at (x, y), length s, angle ang
function scroll(ctx, x, y, s, ang = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  const g = ctx.createLinearGradient(0, -s * 0.12, 0, s * 0.12); g.addColorStop(0, '#fbf2dc'); g.addColorStop(1, '#cdbb92');
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(-s / 2, -s * 0.11, s, s * 0.22, s * 0.11); ctx.fill();
  ctx.fillStyle = '#e8dcbc'; ctx.beginPath(); ctx.ellipse(s / 2 - s * 0.03, 0, s * 0.05, s * 0.11, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#9a4a32'; ctx.lineWidth = s * 0.035; ctx.beginPath(); ctx.moveTo(-s * 0.06, -s * 0.12); ctx.lineTo(-s * 0.06, s * 0.12); ctx.moveTo(s * 0.02, -s * 0.12); ctx.lineTo(s * 0.02, s * 0.12); ctx.stroke();
  ctx.restore();
}
// an open sheet between two hand points (no writing on it: only faint ruled strokes)
function sheet(ctx, a, b, h, u) {
  const w = Math.hypot(b[0] - a[0], b[1] - a[1]), ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  ctx.save(); ctx.translate(a[0], a[1]); ctx.rotate(ang);
  ctx.fillStyle = '#f6ecd2'; ctx.beginPath(); ctx.moveTo(0, -h * 0.25); ctx.quadraticCurveTo(w / 2, -h * 0.32, w, -h * 0.25); ctx.lineTo(w, h * 0.75 * u); ctx.quadraticCurveTo(w / 2, h * 0.7 * u, 0, h * 0.75 * u); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#8a7a60', 0.35); ctx.lineWidth = Math.max(1, h * 0.025);
  for (let i = 0; i < 5; i++) { const yy = -h * 0.12 + i * h * 0.16 * u; if (yy > h * 0.7 * u - h * 0.08) break; ctx.beginPath(); ctx.moveTo(w * 0.15, yy); ctx.lineTo(w * (0.85 - (i === 4 ? 0.3 : 0)), yy); ctx.stroke(); }
  ctx.fillStyle = '#d9c8a0'; ctx.beginPath(); ctx.ellipse(0, h * 0.25 * u, h * 0.06, h * 0.5 * u + h * 0.05, 0, 0, TAU); ctx.ellipse(w, h * 0.25 * u, h * 0.06, h * 0.5 * u + h * 0.05, 0, 0, TAU); ctx.fill();
  ctx.restore();
}
// sand + the wash of the sea on it (side view): waterline y0, the wash runs up and back
function beach(ctx, t, { y0, sand = ['#e2c99c', '#b8966a'], wet = '#a88a66', foam = '#fff8ea', sea: P, amp = 26, per = 4.2, ph = 0 }) {
  const g = ctx.createLinearGradient(0, y0, 0, H); g.addColorStop(0, sand[0]); g.addColorStop(1, sand[1]);
  ctx.fillStyle = g; ctx.fillRect(0, y0, W, H - y0);
  const w = 0.5 + 0.5 * Math.sin(TAU * t / per + ph), wy = y0 + 6 + amp * w;
  // wet band
  ctx.fillStyle = K.rgba(wet, 0.55); ctx.fillRect(0, y0, W, 6 + amp + 18);
  // the thin water sheet over the sand
  ctx.fillStyle = K.rgba(P.near, 0.5);
  ctx.beginPath(); ctx.moveTo(-10, y0 - 2);
  for (let x = -10; x <= W + 10; x += 20) ctx.lineTo(x, wy + 5 * Math.sin(x / 70 + t * 1.3));
  ctx.lineTo(W + 10, y0 - 2); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba(foam, 0.85); ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath();
  for (let x = -10; x <= W + 10; x += 20) { const yy = wy + 5 * Math.sin(x / 70 + t * 1.3); if (x === -10) ctx.moveTo(x, yy); else ctx.lineTo(x, yy); }
  ctx.stroke();
  ctx.fillStyle = K.rgba(foam, 0.45);
  for (let i = 0; i < 40; i++) { const x = K.rnd(i, 71) * W, yy = wy - 4 - K.rnd(i, 72) * 12 + 5 * Math.sin(x / 70 + t * 1.3); ctx.beginPath(); ctx.ellipse(x, yy, 6 + K.rnd(i, 73) * 10, 2, 0, 0, TAU); ctx.fill(); }
  return wy;
}
function gulls(ctx, t, { n = 3, y = 420, seed = 5, a = 0.8, col = '#3a3a48', dir = 1, sc = 1 } = {}) {
  ctx.save(); ctx.strokeStyle = K.rgba(col, a); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let i = 0; i < n; i++) {
    const sp = 40 + K.rnd(i, seed) * 40, x = ((K.rnd(i, seed + 1) * (W + 300) + dir * t * sp) % (W + 300) + W + 300) % (W + 300) - 150;
    const yy = y + K.rnd(i, seed + 2) * 220 + Math.sin(t * 0.8 + i) * 12, s = (10 + K.rnd(i, seed + 3) * 8) * sc, fl = Math.sin(t * 7 + i * 2) * 0.6;
    ctx.lineWidth = 2.2 * sc;
    ctx.beginPath(); ctx.moveTo(x - s, yy - s * 0.3 * fl - 2); ctx.quadraticCurveTo(x - s * 0.4, yy - s * 0.5 - s * 0.3 * fl, x, yy); ctx.quadraticCurveTo(x + s * 0.4, yy - s * 0.5 - s * 0.3 * fl, x + s, yy - s * 0.3 * fl - 2); ctx.stroke();
  }
  ctx.restore();
}
// a sleeve + mitten hand (close-ups): from shoulder point `a` to wrist `b`, width w, colours; returns the hand centre
function arm(ctx, a, b, w, robe, skin, { cuff = null, hand = 1, palmUp = false } = {}) {
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  ctx.save(); ctx.translate(a[0], a[1]); ctx.rotate(ang);
  const g = ctx.createLinearGradient(0, -w, 0, w); g.addColorStop(0, K.shade(robe, 0.15)); g.addColorStop(0.55, robe); g.addColorStop(1, K.shade(robe, -0.35));
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, -w); ctx.lineTo(len, -w * 0.78); ctx.quadraticCurveTo(len + w * 0.25, 0, len, w * 0.78); ctx.lineTo(0, w); ctx.closePath(); ctx.fill();
  if (cuff) { ctx.fillStyle = cuff; ctx.fillRect(len - w * 0.2, -w * 0.8, w * 0.22, w * 1.6); }
  ctx.strokeStyle = K.rgba('#000000', 0.15); ctx.lineWidth = w * 0.06; ctx.beginPath(); ctx.moveTo(len * 0.3, -w * 0.3); ctx.quadraticCurveTo(len * 0.6, w * 0.1, len * 0.85, -w * 0.1); ctx.stroke();
  // the hand: a soft mitten (palm + thumb), no detail
  if (hand > 0) {
    ctx.fillStyle = skin;
    ctx.beginPath(); ctx.ellipse(len + w * 0.62, palmUp ? w * 0.08 : 0, w * 0.72, w * 0.5, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = K.shade(skin, -0.12);
    ctx.beginPath(); ctx.ellipse(len + w * 0.55, palmUp ? -w * 0.42 : -w * 0.4, w * 0.3, w * 0.18, -0.4, 0, TAU); ctx.fill();
    ctx.fillStyle = K.rgba('#000000', 0.12); ctx.beginPath(); ctx.ellipse(len + w * 0.62, w * 0.3, w * 0.6, w * 0.16, 0, 0, Math.PI); ctx.fill();
  }
  ctx.restore();
  return [a[0] + Math.cos(ang) * (len + w * 0.62), a[1] + Math.sin(ang) * (len + w * 0.62)];
}
// the small pointer under a spoken line (the chip itself is drawn by the core above this point)
function pointer(ctx, t, key, pos) {
  const L = K.label(key); if (!L || !pos) return;
  const a = K.env(t, L.start, L.end, 0.45, 0.45); if (a <= 0.01) return;
  const rise = (1 - K.ease.outCubic(K.prog(t, L.start, L.start + 0.6))) * 16, y = pos[1] + 19 - rise, x = pos[0];
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(14,18,36,0.78)'; ctx.strokeStyle = 'rgba(233,200,134,0.8)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(x - 13, y); ctx.lineTo(x + 13, y); ctx.lineTo(x, y + 17); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
}

// ================================================================== the shots
// each shot draws the full frame in screen space for time t (lt = t - its start) and sets the anchors it owns
const SHOT = {};

// ---------- 1. the town by the sea, morning: the borrower walks to the lender's door
function townSet(ctx, t, c, { pal = 'morning', sunX = 880, sunY = 360, sunA = 0.9, ships = [], back = A.townBack, house = A.house, seaP = null, drift = 14 } = {}) {
  const hy = pt(par(c, 0.55), 0, 1010)[1];
  sky(ctx, pal, { y: hy + 70 - 1400, h: 1400, drift: t * 6 });
  if (pal === 'sunset') K.sun(ctx, pt(par(c, 0.2), sunX, sunY)[0], pt(par(c, 0.2), sunX, sunY)[1], 46, sunA, { col: '#fff0c8', halo: '#ff9a50' });
  else K.sun(ctx, pt(par(c, 0.15), sunX, sunY)[0], pt(par(c, 0.15), sunX, sunY)[1], 34, sunA);
  gulls(ctx, t, { n: 4, y: pt(par(c, 0.4), 0, 620)[1], seed: 9, a: pal === 'sunset' ? 0.6 : 0.5, col: pal === 'sunset' ? '#3a2438' : '#4a5068' });
  // the sea from the horizon (stage 1010) to the quay (1600)
  const qy = pt(c, 0, 1600)[1], P = seaP || SEA[pal];
  sea(ctx, t, P, { hy, y1: qy + 4, drift, sunX: pt(par(c, 0.2), sunX, 0)[0], glintA: pal === 'sunset' ? 0.7 : 0.35, rows: 22, seed: 11 });
  // a far headland
  const ch = par(c, 0.55);
  ctx.save(); setCam(ctx, ch); ctx.fillStyle = K.mix(P.far, '#6a6a88', 0.3);
  ctx.beginPath(); ctx.moveTo(-700, 1012); ctx.quadraticCurveTo(-300, 930, 200, 985); ctx.quadraticCurveTo(300, 1000, 420, 1012); ctx.closePath(); ctx.fill(); ctx.restore();
  // ships in the harbour
  for (const s of ships) dhowStage(ctx, t, c, s);
  // the town on its hill, then the lender's house
  ctx.save(); setCam(ctx, par(c, 0.9)); ctx.drawImage(back, -300, 560); ctx.restore();
  ctx.save(); setCam(ctx, c); ctx.drawImage(house, -270, 990);
  // quay edge + bollards + the street
  const g = ctx.createLinearGradient(0, 1600, 0, 2100); g.addColorStop(0, pal === 'sunset' ? '#b08060' : '#d2b88e'); g.addColorStop(1, pal === 'sunset' ? '#5a3a34' : '#a48860');
  ctx.fillStyle = g; ctx.fillRect(-400, 1600, 2200, 600);
  ctx.fillStyle = pal === 'sunset' ? '#8a6050' : '#bfa47a'; ctx.fillRect(560, 1592, 1300, 16);
  for (const bx of [720, 1180]) { ctx.fillStyle = '#5a4436'; ctx.beginPath(); ctx.roundRect(bx - 12, 1570, 24, 34, 8); ctx.fill(); }
  ctx.strokeStyle = K.rgba('#5a4636', 0.25); ctx.lineWidth = 2;
  for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.moveTo(-300 + i * 160, 1640 + (i % 3) * 30); ctx.lineTo(-240 + i * 160, 1640 + (i % 3) * 30); ctx.stroke(); }
  streetProps(ctx, pal === 'sunset');
  ctx.restore();
}
// crates, jars and a coiled rope along the street and the quay (stage coordinates)
function streetProps(ctx, dusk) {
  const k = dusk ? 0.35 : 0;
  for (const [x, y, w, h] of [[600, 1612, 90, 70], [690, 1612, 76, 56], [636, 1548, 80, 64]]) {
    ctx.fillStyle = K.mix('#a07a4c', '#4a3040', k); ctx.fillRect(x, y - h, w, h);
    ctx.strokeStyle = K.mix('#6a4a2c', '#2a1a24', k); ctx.lineWidth = 4; ctx.strokeRect(x + 2, y - h + 2, w - 4, h - 4);
    ctx.beginPath(); ctx.moveTo(x + 4, y - h + 4); ctx.lineTo(x + w - 4, y - 4); ctx.stroke();
  }
  for (const [x, h] of [[-120, 110], [-60, 84]]) {
    ctx.fillStyle = K.mix('#b06a40', '#5a3038', k); ctx.beginPath(); ctx.ellipse(x, 1606 - h * 0.45, h * 0.32, h * 0.45, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = K.mix('#8a4a2c', '#3a2028', k); ctx.fillRect(x - h * 0.12, 1606 - h * 0.98, h * 0.24, h * 0.12);
  }
  ctx.strokeStyle = K.mix('#c8a870', '#6a4a48', k); ctx.lineWidth = 7;
  for (let r = 0; r < 3; r++) { ctx.beginPath(); ctx.ellipse(820, 1640 - r * 7, 44 - r * 8, 12 - r * 2, 0, 0, TAU); ctx.stroke(); }
}
function dhowStage(ctx, t, c, s) {
  const bob = Math.sin(t * 1.3 + s.x * 0.01) * 4, rot = Math.sin(t * 1.1 + s.x * 0.02) * 0.02;
  const [X, Y] = pt(c, s.x, s.y + bob), S = s.s * c.z;
  dhow(ctx, X, Y, S, rot, s.dir, { sail: s.sail ?? 0, t });
  return { X, Y, S, rot };
}
// the borrower's walk to the door: x(t) and the footstep phase (in step with the "steps" sound: period 0.5 s)
const B1 = { s: 380, y: 1700, x0: 1060, v: (0.31 * 380) / 0.55, stopAt: (1060 - 270) / ((0.31 * 380) / 0.55) };
SHOT.town = (ctx, t, lt) => {
  const c = camK(t, [[0, C(640, 1210, 0.9, 540, 1150)], [4.8, C(470, 1330, 1.12, 540, 1150)]]);
  townSet(ctx, t, c, { ships: [{ x: 980, y: 1586, s: 300, dir: -1, sail: 0 }] });
  const tw = Math.min(t, B1.stopAt), x = B1.x0 - B1.v * tw;
  const pose = t < B1.stopAt ? walkMan((B1.v * tw) / B1.s) : stand(REST);
  const m = man(ctx, c, x, B1.y, B1.s, -1, pose, BOR, LIT.morning, { shadowA: 0.35 });
  ANC.b = m.top;
  // a palm in the foreground (fast parallax) and the dust of the street in the light
  const cf = par(c, 1.35);
  ctx.save(); setCam(ctx, cf); palmTree(ctx, 1260, 2000, 760, -0.12 + 0.01 * Math.sin(t * 0.9), '#4a3a2c', '#3f5f38');
  ctx.filter = 'blur(3px)';
  ctx.fillStyle = '#8a7258'; ctx.beginPath(); ctx.roundRect(-200, 1930, 560, 260, 18); ctx.fill();
  ctx.fillStyle = '#9c8466'; ctx.fillRect(-200, 1930, 560, 26);
  ctx.strokeStyle = K.rgba('#5a4636', 0.5); ctx.lineWidth = 4;
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-200 + i * 150, 1956); ctx.lineTo(-200 + i * 150, 2190); ctx.stroke(); }
  ctx.strokeStyle = K.rgba('#d8c49a', 0.55); ctx.lineWidth = 3;
  for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.moveTo(-60 + i * 30, 1930); ctx.quadraticCurveTo(-40 + i * 30, 2010, -70 + i * 34, 2080); ctx.stroke(); }
  ctx.filter = 'none'; ctx.restore();
  K.motes(ctx, t, { n: 24, y0: 900, y1: 1800, col: '#fff0d0', a: 0.35, r: [1.2, 3], rise: 8, seed: 13 });
};

// ---------- 2. the request, in the lender's courtyard
function courtSet(ctx, t, c, { pal = 'morning', beam = 1 } = {}) {
  sky(ctx, pal, { y: pt(par(c, 0.3), 0, -300)[1], h: 1100 * par(c, 0.3).z, drift: t * 4 });
  ctx.save(); setCam(ctx, c); ctx.drawImage(A.court, CX0, 0);
  // the lamp in the niche
  const fl = 0.85 + 0.15 * Math.sin(t * 9) * Math.sin(t * 5.3 + 1);
  ctx.fillStyle = '#ffd27a'; ctx.beginPath(); ctx.ellipse(990, 1004 - 3 * fl, 5, 11 * fl, 0, 0, TAU); ctx.fill();
  ctx.restore();
  const [lx, ly] = pt(c, 990, 1004);
  K.glow(ctx, lx, ly, 120 * c.z, '#ffc870', 0.4 * (0.9 + 0.1 * Math.sin(t * 7)));
  // the morning sunbeam through the pergola (soft light on the wall and the floor)
  if (beam > 0) {
    ctx.save(); setCam(ctx, c); ctx.globalCompositeOperation = 'soft-light'; ctx.globalAlpha = 0.55 * beam;
    const g = ctx.createLinearGradient(200, 480, 900, 1800); g.addColorStop(0, '#fff6d8'); g.addColorStop(1, '#ffe2a8');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(380, 470); ctx.lineTo(1080, 470); ctx.lineTo(1080, 1900); ctx.lineTo(820, 1920); ctx.closePath(); ctx.fill();
    ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = 0.12 * beam; ctx.fillStyle = '#6a4a30';
    for (let i = 0; i < 6; i++) { const x0 = 460 + i * 170; ctx.beginPath(); ctx.moveTo(x0, 470); ctx.lineTo(x0 + 30, 470); ctx.lineTo(x0 + 260, 1920); ctx.lineTo(x0 + 200, 1920); ctx.closePath(); ctx.fill(); }
    ctx.restore();
    const [m0] = pt(c, 600, 0);
    K.motes(ctx, t, { n: 30, x0: m0, x1: W, y0: 500, y1: 1700, col: '#fff2d0', a: 0.4, r: [1.2, 3.2], rise: 7, seed: 21 });
  }
}
const RQ = { bx: 330, by: 1610, bs: 640, lx: 800, ly: 1500, ls: 600, seat: 140 / 600 };
const CAM2 = C(560, 1180, 1.0, 540, 1080), OTS_L = C(800, 1150, 1.42, 650, 1060), OTS_B = C(330, 1240, 1.42, 470, 1060);
function lenderSit(t, gest) {
  const hands = gest ? hk(t, gest) : [[0.16, -0.19 - RQ.seat], [0.19, -0.18 - RQ.seat]];
  return K.sitPose({ seat: RQ.seat, hands, headTilt: 0.03 * Math.sin(t * 1.3) });
}
SHOT.request = (ctx, t, lt) => {
  // cuts: 4.8 two-shot | 6.75 OTS lender | 8.5 OTS borrower | 10.15 OTS lender | 11.75 OTS borrower | 13.3 two-shot (he stands)
  const seg = t < 6.75 ? 0 : t < 8.5 ? 1 : t < 10.15 ? 2 : t < 11.75 ? 3 : t < 13.3 ? 4 : 5;
  const ots = seg === 1 || seg === 3 ? 'l' : seg === 2 || seg === 4 ? 'b' : null;
  let c;
  if (seg === 0) c = camK(t, [[4.8, C(520, 1160, 1.0, 540, 1080)], [6.75, C(540, 1180, 1.06, 540, 1080)]]);
  else if (seg === 5) c = camK(t, [[13.3, C(560, 1200, 1.12, 540, 1080)], [14.55, C(560, 1220, 1.2, 540, 1080)]]);
  else c = ots === 'l' ? cmix(OTS_L, C(800, 1140, 1.5, 650, 1060), pr(t, seg === 1 ? 6.75 : 10.15, seg === 1 ? 8.5 : 11.75))
    : cmix(OTS_B, C(330, 1230, 1.5, 470, 1060), pr(t, seg === 2 ? 8.5 : 11.75, seg === 2 ? 10.15 : 13.3));
  courtSet(ctx, t, c);
  // the borrower: walks in through the door (4.8 -> 5.45), then talks
  const bx = t < 5.45 ? lerp(150, RQ.bx, oc(pr(t, 4.8, 5.45))) : RQ.bx;
  const bPose = t < 5.45 ? walkMan((bx - 150) / RQ.bs) : stand(hk(t, [
    [5.45, REST], [5.75, [[-0.02, -0.5], [0.22, -0.6]]], [6.6, [[-0.02, -0.5], [0.23, -0.62]]], [6.9, REST],
    [8.6, REST], [8.9, [[-0.02, -0.5], [0.07, -0.66]]], [10.0, [[-0.02, -0.5], [0.07, -0.66]]], [10.3, REST],
    [11.85, REST], [12.15, [[0.16, -0.62], [0.2, -0.64]]], [13.1, [[0.16, -0.62], [0.2, -0.64]]], [13.5, REST]]),
    { headTilt: t > 13.4 ? 0.04 : 0 });
  // the lender: seated while they talk; standing in the last two-shot (after the cut at 13.3)
  const lGest = [[4.8, [[0.16, -0.19 - RQ.seat], [0.19, -0.18 - RQ.seat]]], [6.9, [[0.16, -0.19 - RQ.seat], [0.19, -0.18 - RQ.seat]]],
    [7.2, [[0.16, -0.19 - RQ.seat], [0.24, -0.5]]], [8.3, [[0.16, -0.19 - RQ.seat], [0.24, -0.52]]], [8.6, [[0.16, -0.19 - RQ.seat], [0.19, -0.18 - RQ.seat]]],
    [10.3, [[0.16, -0.19 - RQ.seat], [0.19, -0.18 - RQ.seat]]], [10.6, [[0.16, -0.19 - RQ.seat], [0.22, -0.55]]], [11.6, [[0.16, -0.19 - RQ.seat], [0.22, -0.56]]],
    [11.9, [[0.16, -0.19 - RQ.seat], [0.19, -0.18 - RQ.seat]]]];
  const nod = t > 13.4 ? 0.1 * Math.max(0, Math.sin((t - 13.4) * 7)) * (1 - pr(t, 14.0, 14.4)) : 0;
  const drawL = (cc, fg) => {
    if (seg === 5) {
      const lx = lerp(760, 700, io(pr(t, 13.9, 14.5)));
      const pose = t < 13.9 ? stand(REST, { headTilt: nod }) : K.walkPose((760 - lx) / RQ.bs, { stride: 0.5, lean: 0.04 });
      if (t >= 13.9) pose.hands = [[-0.02, -0.5], [0.06, -0.66]];
      return man(ctx, cc, lx, 1600, RQ.bs, -1, pose, LEN, fg ? LIT.fg : LIT.court, { shadowA: 0.35 });
    }
    return man(ctx, cc, RQ.lx, RQ.ly, RQ.ls, -1, lenderSit(t, lGest), LEN, fg ? LIT.fg : LIT.court, { shadowA: 0.3 });
  };
  const drawB = (cc, fg) => man(ctx, cc, bx, RQ.by, RQ.bs, 1, bPose, BOR, fg ? LIT.fg : LIT.court, { shadowA: 0.35 });
  if (ots === 'l') {
    const l = drawL(c, false); ANC.l = l.top;
    // the borrower in the foreground (his back and shoulder, out of focus by darkness)
    const m = man(ctx, ID, 40, 2860, 1700, 1, stand(REST), BOR, LIT.fgd, { shadow: false, blur: 5 }); ANC.b = m.top;
  } else if (ots === 'b') {
    const m = drawB(c, false); ANC.b = m.top;
    const l = man(ctx, ID, 1060, 2860, 1700, -1, stand(REST), LEN, LIT.fgd, { shadow: false, blur: 5 }); ANC.l = l.top;
  } else {
    const l = drawL(c, false), m = drawB(c, false); ANC.l = l.top; ANC.b = m.top;
  }
};

// ---------- 3. close shot: the purse passes from the lender's hand into the borrower's hands
SHOT.give = (ctx, t, lt) => {
  const z = lerp(1, 1.07, io(pr(lt, 0, 1.95)));
  ctx.save(); ctx.translate(540, 1150); ctx.scale(z, z); ctx.translate(-540, -1150);
  ctx.drawImage(A.courtBlur, 0, 0);
  ctx.fillStyle = 'rgba(40,24,18,0.16)'; ctx.fillRect(0, 0, W, H);
  // the two men's chests at the frame edges: the borrower (left, blue robe, satchel strap), the lender (right)
  ctx.fillStyle = '#35588a'; ctx.beginPath(); ctx.moveTo(-60, 560); ctx.quadraticCurveTo(250, 640, 240, 1250); ctx.quadraticCurveTo(220, 1700, 170, 1990); ctx.lineTo(-60, 1990); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#6a4a30'; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(-20, 640); ctx.lineTo(215, 1160); ctx.stroke();
  ctx.fillStyle = K.rgba('#000000', 0.12); ctx.beginPath(); ctx.moveTo(150, 700); ctx.quadraticCurveTo(250, 1000, 230, 1400); ctx.lineTo(180, 1400); ctx.quadraticCurveTo(200, 1000, 120, 720); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#86342e'; ctx.beginPath(); ctx.moveTo(1140, 520); ctx.quadraticCurveTo(880, 600, 880, 1200); ctx.quadraticCurveTo(880, 1700, 920, 1990); ctx.lineTo(1140, 1990); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e4d4b2'; ctx.beginPath(); ctx.moveTo(1140, 520); ctx.quadraticCurveTo(940, 600, 950, 1200); ctx.quadraticCurveTo(955, 1700, 1000, 1990); ctx.lineTo(1080, 1990); ctx.quadraticCurveTo(1030, 1500, 1040, 1100); ctx.quadraticCurveTo(1050, 760, 1140, 660); ctx.closePath(); ctx.fill();
  // the lender's hand brings the purse (0 -> 0.9), lowers it into the cupped hands (0.9 -> 1.15), lets go and withdraws
  const lp = [lerp(lerp(860, 560, io(pr(lt, 0, 0.9))), 960, io(pr(lt, 1.25, 1.95))), lerp(1000, 1080, io(pr(lt, 0.9, 1.15))) - 50 * io(pr(lt, 1.25, 1.95))];
  const cup = [lerp(lerp(340, 540, io(pr(lt, 0.3, 0.95))), 470, io(pr(lt, 1.2, 1.95))), lerp(1440, 1290, io(pr(lt, 0.3, 0.95))) + 22 * Math.sin(Math.PI * pr(lt, 1.0, 1.35)) + 26 * io(pr(lt, 1.2, 1.95))];
  const released = lt > 1.16;
  const swing = released ? 0 : 0.16 * Math.sin(lt * 7) * Math.exp(-lt * 2.2);
  // the borrower's two hands, cupped, palms up
  arm(ctx, [160, 1180], [cup[0] - 120, cup[1] + 20], 72, '#3b5d90', K.shade(BOR.skin, -0.05), { palmUp: true });
  arm(ctx, [200, 1330], [cup[0] - 60, cup[1] + 60], 74, '#35588a', BOR.skin, { palmUp: true });
  // the purse: hanging from the lender's fingers, then resting in the cup
  const neck = released ? [cup[0] + 20, cup[1] - 150] : [lp[0] - 6, lp[1] + 34];
  pouch(ctx, neck[0], neck[1], 210, swing, { open: true });
  // the lender's hand (from the right), over the purse neck
  arm(ctx, [1000, 860 + (lp[1] - 1000) * 0.6], [lp[0] + 80, lp[1] - 6], 66, '#8e3a33', LEN.skin, { cuff: '#e4d4b2' });
  // the glint of the dinars at the purse mouth
  for (let i = 0; i < 3; i++) sparkle(ctx, neck[0] - 22 + i * 22, neck[1] - 6, 18, 0.85 * Math.max(0, Math.sin(lt * 5 + i * 2.1)));
  ctx.restore();
  ANC.pouch = [neck[0], neck[1] - 150];
};

// ---------- 4. the sea crossing (travelling shot)
SHOT.sail = (ctx, t, lt) => {
  sky(ctx, 'day', { y: -60, h: 1400, drift: lt * 30 });
  K.sun(ctx, 900, 330, 36, 0.95);
  const hy = 1120;
  // far islands sliding by, then the far port appearing at the right
  ctx.fillStyle = '#8fa6c0';
  ctx.beginPath(); ctx.moveTo(-200 - lt * 30, hy + 2); ctx.quadraticCurveTo(100 - lt * 30, hy - 60, 380 - lt * 30, hy + 2); ctx.closePath(); ctx.fill();
  const portX = lerp(1200, 560, oc(pr(lt, 1.6, 3.4)));
  ctx.save(); ctx.globalAlpha = 0.85; ctx.drawImage(A.farPort, portX, hy - 250, 1200, 280); ctx.restore();
  sea(ctx, t, SEA.day, { hy, drift: 170, sunX: 900, glintA: 0.35, rows: 26, seed: 21 });
  gulls(ctx, t, { n: 3, y: 520, seed: 31, a: 0.7, col: '#40465a', dir: 1 });
  // the dhow, followed by the camera: bow to the right, rising and pitching on the swell
  const x = 500 + 30 * Math.sin(lt * 0.6), y = 1430 + 10 * Math.sin(lt * 1.7), rot = 0.035 * Math.sin(lt * 1.7 + 0.8), S = 660;
  // wake
  ctx.save(); ctx.strokeStyle = K.rgba('#ffffff', 0.55); ctx.lineCap = 'round';
  for (let k = 0; k < 7; k++) { const d = ((lt * 220 + k * 70) % 490), w = 3 + 3 * (1 - d / 490); ctx.lineWidth = w; ctx.globalAlpha = 1 - d / 490; ctx.beginPath(); ctx.moveTo(x - S * 0.4 - d, y + 6 + k % 3 * 6); ctx.lineTo(x - S * 0.4 - d - 60, y + 10 + k % 3 * 6); ctx.stroke(); }
  ctx.restore();
  dhow(ctx, x, y, S, rot, 1, { sail: 1, belly: 0.16, t });
  // on deck: the borrower at the bow looking ahead; a silhouette sailor at the steering oar
  // (people stay upright on the pitching deck)
  const [dx, dy] = deckAt(x, y, S, rot, 1, 0.22), [sx2, sy2] = deckAt(x, y, S, rot, 1, -0.38);
  const m = man(ctx, ID, dx, dy + 4, 230, 1, stand([[-0.02, -0.5], [0.1, -0.56]], { headTilt: -0.04 }), BOR, LIT.day, { shadow: false });
  man(ctx, ID, sx2, sy2 + 4, 210, 1, stand([[0.12, -0.5], [0.16, -0.52]]), SAILOR, LIT.sil, { shadow: false });
  ANC.b = m.top;
  // spray at the bow
  K.emit(t, { rate: 18, life: 0.7, seed: 41 }, (k, age, u, r) => {
    const bx = x + S * 0.5 + r(1) * 40, by = y - 10 - age * (160 - 220 * age) * (0.6 + r(2) * 0.6);
    ctx.fillStyle = K.rgba('#ffffff', 0.7 * (1 - u)); ctx.beginPath(); ctx.arc(bx + age * 120 * r(3), by, 3 + r(4) * 4, 0, TAU); ctx.fill();
  });
  // foreground swell crests
  ctx.save(); ctx.strokeStyle = K.rgba('#e8f4fa', 0.5); ctx.lineWidth = 7; ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) { const xx = ((i * 260 - lt * 420) % 1560 + 1560) % 1560 - 240, yy = 1780 + (i % 2) * 70; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.quadraticCurveTo(xx + 90, yy + 26, xx + 180, yy); ctx.stroke(); }
  ctx.restore();
};

// ---------- 5. the far port market, time-lapse: his goods sell, days pass
SHOT.market = (ctx, t, lt) => {
  const day = lt / 1.1;  // two days in 2.2 s
  const ph = day % 1, sunA = Math.sin(Math.PI * cl(ph * 1.25));
  sky(ctx, 'day', { y: -420, h: 1200, drift: lt * 900 });
  const tint = ph < 0.8 ? K.mix('#f6a868', '#ffffff', Math.sin(Math.PI * cl(ph / 0.8))) : K.mix('#f6a868', '#2a3468', pr(ph, 0.8, 0.88) - pr(ph, 0.93, 1.0));
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = tint; ctx.fillRect(0, 0, W, 640); ctx.restore();
  const sx = lerp(-60, 1140, cl(ph * 1.25));
  K.sun(ctx, sx, 470 - 300 * Math.sin(Math.PI * cl(ph * 1.25)), 28, sunA * 0.9);
  ctx.drawImage(A.market, 0, 0);
  // the light of the hour on the arcade
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = 0.25 + 0.35 * (1 - sunA); ctx.fillStyle = ph > 0.8 ? '#24305a' : '#e8a060'; ctx.fillRect(0, 600, W, H - 600); ctx.restore();
  // pillar shadows sweeping on the street (the sun crossing)
  ctx.save(); ctx.globalAlpha = 0.22 * sunA; ctx.fillStyle = '#3a2010';
  for (let i = 0; i < 4; i++) { const x0 = 20 + i * 350, sk = lerp(-420, 420, cl(ph * 1.25)); ctx.beginPath(); ctx.moveTo(x0, 1560); ctx.lineTo(x0 + 40, 1560); ctx.lineTo(x0 + 40 + sk, H); ctx.lineTo(x0 + sk, H); ctx.closePath(); ctx.fill(); }
  ctx.restore();
  // his stall: a low table with rolls of cloth and jars that go one by one
  const left = 6 - Math.floor(cl(lt / 2.0) * 5.999);
  ctx.fillStyle = '#7a5434'; ctx.fillRect(560, 1430, 360, 24); ctx.fillRect(575, 1454, 16, 120); ctx.fillRect(890, 1454, 16, 120);
  const rolls = [['#b8483a', 600, 1398], ['#3f6f8a', 680, 1398], ['#d8b45a', 760, 1398], ['#6a8a4a', 840, 1398], ['#b8483a', 640, 1352], ['#3f6f8a', 720, 1352]];
  for (let i = 0; i < left; i++) {
    const [col, rx, ry] = rolls[i];
    ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(rx - 36, ry - 30, 72, 60, 26); ctx.fill();
    ctx.fillStyle = K.shade(col, 0.25); ctx.beginPath(); ctx.ellipse(rx + 34, ry, 9, 28, 0, 0, TAU); ctx.fill();
  }
  // passers-by (anonymous silhouettes, streaking: the time-lapse)
  for (let i = 0; i < 7; i++) {
    const per = 0.55 + K.rnd(i, 3) * 0.4, o = K.rnd(i, 4) * per, u = ((lt + o) % per) / per, dir = K.rnd(i, 5) < 0.5 ? 1 : -1;
    const deep = K.rnd(i, 6), s = lerp(460, 720, deep), y = lerp(1590, 1800, deep), x = dir > 0 ? lerp(-200, 1280, u) : lerp(1280, -200, u);
    const look = { skin: '#5a4034', beard: '#2a1d17', robe: K.mix('#5a4a3c', '#7a6048', K.rnd(i, 7)), wrap: K.mix('#8a7a60', '#c8b898', K.rnd(i, 8)), wrapStyle: K.rnd(i, 9) < 0.5 ? 'turban' : 'ghutra' };
    if (deep < 0.5) man(ctx, ID, x, y, s, dir, walkMan(u * 4), look, LIT.sil, { alpha: 0.42, shadow: false });
  }
  // the borrower at his stall: his pose jumps (time-lapse) between selling, showing, arranging
  const k = Math.floor(lt / 0.36) % 4;
  const poses = [[[0.2, -0.6], [0.24, -0.62]], REST, [[-0.02, -0.5], [0.26, -0.5]], [[0.12, -0.62], [0.08, -0.66]]];
  const m = man(ctx, ID, 440, 1610, 600, 1, stand(poses[k], { headTilt: k === 2 ? 0.12 : 0 }), BOR, LIT.gold, { shadowA: 0.4 });
  ANC.b = m.top;
  for (let i = 0; i < 7; i++) {
    const per = 0.55 + K.rnd(i, 3) * 0.4, o = K.rnd(i, 4) * per, u = ((lt + o) % per) / per, dir = K.rnd(i, 5) < 0.5 ? 1 : -1;
    const deep = K.rnd(i, 6), s = lerp(460, 760, deep), y = lerp(1590, 1820, deep), x = dir > 0 ? lerp(-200, 1280, u) : lerp(1280, -200, u);
    const look = { skin: '#4a3428', beard: '#2a1d17', robe: K.mix('#4a3a2c', '#6a5038', K.rnd(i, 7)), wrap: K.mix('#7a6a50', '#b8a888', K.rnd(i, 8)), wrapStyle: K.rnd(i, 9) < 0.5 ? 'turban' : 'ghutra' };
    if (deep >= 0.5) man(ctx, ID, x, y, s, dir, walkMan(u * 4), look, LIT.sil, { alpha: 0.5, shadow: false });
  }
};

// ---------- 6. the due date: the empty harbour
SHOT.pier = (ctx, t, lt) => {
  const close = lt >= 1.55;
  const P = SEA.gold;
  if (!close) {
    const c = camK(lt, [[0, C(470, 1200, 1.0, 540, 1100)], [1.55, C(560, 1240, 1.08, 540, 1100)]]);
    sky(ctx, 'gold', { y: -80, h: 1400, drift: t * 5 });
    K.sun(ctx, 880, 560, 38, 0.9, { col: '#fff2cc', halo: '#ffc070' });
    const hy = pt(par(c, 0.4), 0, 1060)[1];
    sea(ctx, t, P, { hy, drift: 20, sunX: 880, glintA: 0.55, rows: 24, seed: 41 });
    ctx.save(); setCam(ctx, par(c, 0.5)); ctx.drawImage(A.farPort, -760, 830, 1100, 257); ctx.restore();
    ctx.save(); setCam(ctx, c); pierDeck(ctx, t, -120, 760, 1520); ctx.restore();
    const x = lerp(140, 610, io(pr(lt, 0, 1.45))), walking = lt < 1.45;
    const m = man(ctx, c, x, 1522, 330, 1, walking ? walkMan((x - 140) / 330) : stand(REST), BOR, LIT.gold, { shadowA: 0.4 });
    ANC.b = m.top;
    return;
  }
  // closer: he stands at the end of the pier, searches the horizon both ways, then lowers his head
  const c = camK(lt, [[1.55, C(540, 1250, 1.0, 540, 1080)], [3.8, C(520, 1270, 1.07, 540, 1080)]]);
  sky(ctx, 'gold', { y: -60, h: 1400, drift: t * 5 });
  const sunY = lerp(640, 700, pr(lt, 1.55, 3.8));
  K.sun(ctx, 880, sunY, 40, 0.95, { col: '#fff0c8', halo: '#ffb460' });
  sea(ctx, t, P, { hy: pt(par(c, 0.3), 0, 1000)[1], drift: 16, sunX: 880, glintA: 0.6, rows: 26, seed: 43 });
  ctx.save(); setCam(ctx, c); pierDeck(ctx, t, -200, 700, 1700, 1.8); ctx.restore();
  const f = face(lt, [[0, 1], [2.0, -1], [2.9, 1]]);
  const hands = hk(lt, [[1.55, REST], [2.3, REST], [2.55, [[-0.02, -0.5], [0.085, -0.95]]], [2.85, [[-0.02, -0.5], [0.085, -0.95]]], [3.1, REST]]);
  const head = lt > 3.15 ? 0.26 * io(pr(lt, 3.15, 3.6)) : -0.04;
  const m = man(ctx, c, 430, 1696, 720, f, stand(hands, { headTilt: head, lean: lt > 3.15 ? 0.04 * io(pr(lt, 3.15, 3.6)) : 0 }), BOR, LIT.gold, { shadowA: 0.45 });
  ANC.b = m.top;
};
function pierDeck(ctx, t, x0, x1, y, sc = 1) {
  // posts into the water, the deck planks, two empty bollards with coiled ropes
  for (let x = x0 + 40; x < x1; x += 120 * sc) {
    const g = ctx.createLinearGradient(0, y, 0, y + 240 * sc); g.addColorStop(0, '#4a3222'); g.addColorStop(1, 'rgba(40,40,60,0)');
    ctx.fillStyle = g; ctx.fillRect(x, y, 22 * sc, 240 * sc);
    ctx.strokeStyle = K.rgba('#fff0d0', 0.4); ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(x + 11 * sc, y + 150 * sc + 4 * Math.sin(t * 2 + x), 26 * sc, 5 * sc, 0, 0, TAU); ctx.stroke();
  }
  ctx.fillStyle = '#7a5434'; ctx.fillRect(x0, y - 4, x1 - x0, 26 * sc);
  ctx.fillStyle = '#a07448'; ctx.fillRect(x0, y - 8, x1 - x0, 8);
  ctx.strokeStyle = K.rgba('#3a2414', 0.5); ctx.lineWidth = 2;
  for (let x = x0; x < x1; x += 34 * sc) { ctx.beginPath(); ctx.moveTo(x, y - 8); ctx.lineTo(x, y + 22 * sc - 4); ctx.stroke(); }
  for (const bx of [x0 + (x1 - x0) * 0.35, x1 - 40 * sc]) {
    ctx.fillStyle = '#4a3a30'; ctx.beginPath(); ctx.roundRect(bx - 10 * sc, y - 40 * sc, 20 * sc, 36 * sc, 6 * sc); ctx.fill();
    ctx.strokeStyle = '#b89a6a'; ctx.lineWidth = 4 * sc; ctx.beginPath(); ctx.ellipse(bx + 34 * sc, y - 12 * sc, 20 * sc, 6 * sc, 0, 0, TAU); ctx.ellipse(bx + 34 * sc, y - 18 * sc, 15 * sc, 5 * sc, 0, 0, TAU); ctx.stroke();
  }
}

// ---------- 7a. he hollows a piece of wood (chisel and mallet)
const STRIKE = { per: 0.42, off: 25.62 };
SHOT.carve = (ctx, t, lt) => {
  const c = camK(lt, [[0, C(560, 1360, 1.0, 540, 1120)], [1.9, C(560, 1380, 1.08, 540, 1120)]]);
  sky(ctx, 'gold', { y: -40, h: 1400, drift: t * 5 });
  K.sun(ctx, 900, 820, 40, 0.9, { col: '#fff0c8', halo: '#ffb460' });
  sea(ctx, t, SEA.gold, { hy: pt(par(c, 0.4), 0, 1060)[1], y1: pt(c, 0, 1460)[1], drift: 12, sunX: 900, glintA: 0.5, rows: 18, seed: 51 });
  ctx.save(); setCam(ctx, c);
  const g = ctx.createLinearGradient(0, 1450, 0, 2000); g.addColorStop(0, '#e2c08a'); g.addColorStop(1, '#a8804e');
  ctx.fillStyle = g; ctx.fillRect(-300, 1450, 1700, 700);
  ctx.strokeStyle = K.rgba('#fff4d8', 0.7); ctx.lineWidth = 4; ctx.beginPath();
  for (let x = -300; x < 1400; x += 20) ctx.lineTo(x, 1458 + 4 * Math.sin(x / 60 + t * 1.2)); ctx.stroke();
  palmTree(ctx, -40, 1700, 820, 0.12 + 0.01 * Math.sin(t), '#5a4632', '#4a6a3a');
  ctx.restore();
  // the strike cycle: the mallet rises and falls on the chisel (one knock per period, in step with the sound)
  const ph = ((t - STRIKE.off) % STRIKE.per + STRIKE.per) % STRIKE.per / STRIKE.per;   // 0 = impact
  const up = ph < 0.65 ? io(ph / 0.65) : 1 - Math.pow((ph - 0.65) / 0.35, 2);
  const hands = [[0.19, -0.23], [lerp(0.22, 0.16, up), lerp(-0.3, -0.62, up)]];
  const pose = K.kneelPose({ lean: 0.5, hands, headTilt: 0.25 });
  const [lgx, lgy] = pt(c, 660, 1620);
  logSide(ctx, lgx, lgy, 440 * c.z, 42 * c.z, 0, { hole: cl((lt - 0.4) / 1.2) });
  const m = man(ctx, c, 360, 1660, 720, 1, pose, BOR, LIT.gold, { shadowA: 0.4 });
  ANC.b = m.top;
  // the chisel in the far hand, the mallet in the near hand
  const fh = m.hands[0], nh = m.hands[1];
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = '#8a6a40'; ctx.lineWidth = 10 * c.z; ctx.beginPath(); ctx.moveTo(fh[0], fh[1] - 30 * c.z); ctx.lineTo(fh[0] + 6, fh[1] + 16 * c.z); ctx.stroke();
  ctx.strokeStyle = '#b8bcc4'; ctx.lineWidth = 7 * c.z; ctx.beginPath(); ctx.moveTo(fh[0] + 6, fh[1] + 16 * c.z); ctx.lineTo(fh[0] + 8, fh[1] + 46 * c.z); ctx.stroke();
  ctx.translate(nh[0], nh[1]); ctx.rotate(-0.3 - 0.9 * up);
  ctx.strokeStyle = '#6a4a2c'; ctx.lineWidth = 9 * c.z; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -70 * c.z); ctx.stroke();
  ctx.fillStyle = '#8a6440'; ctx.beginPath(); ctx.roundRect(-30 * c.z, -100 * c.z, 60 * c.z, 36 * c.z, 8 * c.z); ctx.fill();
  ctx.restore();
  // wood chips flying at each knock
  const kN = Math.floor((t - STRIKE.off) / STRIKE.per);
  for (let k = Math.max(0, kN - 2); k <= kN; k++) {
    const age = t - (STRIKE.off + k * STRIKE.per); if (age < 0 || age > 0.7 || t < 25.55) continue;
    for (let j = 0; j < 6; j++) {
      const vx = (K.rnd(k * 7 + j, 3) - 0.3) * 320, vy = -200 - K.rnd(k * 7 + j, 4) * 260;
      const x = fh[0] + 8 + vx * age, y = fh[1] + 46 * c.z + vy * age + 900 * age * age;
      ctx.fillStyle = K.rgba('#e8c890', 1 - age / 0.7); ctx.beginPath(); ctx.ellipse(x, y, 7, 3, k + j, 0, TAU); ctx.fill();
    }
  }
};

// ---------- 7b/7c. close: the dinars and the letter go into the hollow; the opening is closed and smoothed
function logClose(ctx, t, lt, { z = 1, hole = 1, plug = 0, seam = 1 }) {
  ctx.save(); ctx.translate(540, 1200); ctx.scale(z, z); ctx.translate(-540, -1200);
  // sand, out of focus
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#caa476'); g.addColorStop(0.5, '#e0c08e'); g.addColorStop(1, '#b58a58');
  ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400);
  for (let i = 0; i < 26; i++) { ctx.fillStyle = K.rgba('#fff2d8', 0.12); ctx.beginPath(); ctx.ellipse(K.rnd(i, 5) * W, K.rnd(i, 6) * H, 60 + K.rnd(i, 7) * 90, 30 + K.rnd(i, 8) * 30, 0, 0, TAU); ctx.fill(); }
  // the log (seen from a little above): body, bark lines, the top face
  const cy = 1260, r = 250;
  ctx.fillStyle = K.rgba('#3a2412', 0.35); ctx.beginPath(); ctx.ellipse(560, cy + r + 30, 760, 60, 0, 0, TAU); ctx.fill();
  const bg = ctx.createLinearGradient(0, cy - r, 0, cy + r); bg.addColorStop(0, '#a07448'); bg.addColorStop(0.35, '#7a5232'); bg.addColorStop(1, '#3e2614');
  ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(-200, cy - r, 1500, 2 * r, 60); ctx.fill();
  ctx.strokeStyle = K.rgba('#2a180c', 0.35); ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (let i = 0; i < 11; i++) { const yy = cy - r * 0.9 + i * r * 0.18; ctx.beginPath(); ctx.moveTo(-150 + K.rnd(i, 9) * 200, yy); ctx.bezierCurveTo(300, yy + 10, 700, yy - 12, 1250 - K.rnd(i, 10) * 200, yy + 4); ctx.stroke(); }
  ctx.fillStyle = K.rgba('#ffe6b8', 0.18); ctx.beginPath(); ctx.roundRect(-200, cy - r, 1500, r * 0.35, 60); ctx.fill();
  // the hollow on top
  const hx = 560, hy = cy - r * 0.62, rx = 170, ry = 70;
  if (hole > 0) {
    ctx.fillStyle = '#d8ae78'; ctx.beginPath(); ctx.ellipse(hx, hy, rx + 14, ry + 10, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#2a1608'; ctx.beginPath(); ctx.ellipse(hx, hy + 4, rx, ry, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#6a4424'; ctx.beginPath(); ctx.ellipse(hx, hy - ry * 0.25, rx * 0.98, ry * 0.7, 0, Math.PI, TAU); ctx.fill();
  }
  ctx.restore();
  return { hx: lerp(540, hx, z) + (hx - 540) * (z - 1) * 0, hy: 1200 + (hy - 1200) * z, rx: rx * z, ry: ry * z, X: (x) => 540 + (x - 540) * z, Y: (y) => 1200 + (y - 1200) * z, z };
}
SHOT.fill = (ctx, t, lt) => {
  const L = logClose(ctx, t, lt, { z: lerp(1, 1.05, pr(lt, 0, 1.8)) });
  const hx = L.X(560), hy = L.Y(1260 - 250 * 0.62), z = L.z;
  // dinars already in the hollow (a growing heap)
  const nIn = Math.floor(cl((lt - 0.2) / 0.85) * 26);
  ctx.save(); ctx.beginPath(); ctx.ellipse(hx, hy + 4 * z, 170 * z, 70 * z, 0, 0, TAU); ctx.clip();
  for (let i = 0; i < nIn; i++) coin(ctx, hx + (K.rnd(i, 21) - 0.5) * 260 * z, hy + (20 - Math.min(i, 20) * 1.2 + (K.rnd(i, 22) - 0.5) * 40) * z, 26 * z, 1.2 + K.rnd(i, 23), 1);
  ctx.restore();
  // the purse, tipped by his hand above the hollow: the dinars fall in
  const pa = io(pr(lt, 0, 0.25)) * (1 - io(pr(lt, 1.05, 1.3)));
  if (pa > 0.01) {
    const px = lerp(260, hx - 60, io(pr(lt, 0, 0.25))), py = lerp(380, hy - 330 * z, io(pr(lt, 0, 0.25))) - 200 * io(pr(lt, 1.05, 1.3));
    arm(ctx, [-80, py - 160], [px - 90, py - 40], 70, '#3b5d90', BOR.skin);
    pouch(ctx, px, py, 230, 2.3, { open: false });
    for (let i = 0; i < 26; i++) {
      const tb = 0.2 + i * 0.033, age = lt - tb; if (age < 0 || age > 0.32) continue;
      const u = age / 0.32, x = lerp(px + 60, hx + (K.rnd(i, 21) - 0.5) * 200 * z, u), y = lerp(py + 70, hy, u * u);
      coin(ctx, x, y, 26 * z, age * 18 + i, 1); if (i % 4 === 0) sparkle(ctx, x + 10, y - 10, 18, 0.6);
    }
  }
  // the letter (rolled), pushed in by his fingers
  const lu = io(pr(lt, 1.1, 1.6));
  if (lt > 1.05) {
    const sx = lerp(980, hx + 20, lu), sy = lerp(520, hy - 6 * z, lu);
    scroll(ctx, sx, sy, 240 * z, lerp(-0.5, -0.08, lu));
    if (lt < 1.75) arm(ctx, [1180, sy - 220], [sx + 120, sy - 40], 62, '#3b5d90', BOR.skin);
  }
  for (let i = 0; i < 3; i++) sparkle(ctx, hx - 80 + i * 70, hy - 10, 22, 0.7 * Math.max(0, Math.sin(lt * 4 + i * 2)) * cl(nIn / 10));
  ANC.hole = [540, 560];
};
SHOT.seal = (ctx, t, lt) => {
  const L = logClose(ctx, t, lt, { z: lerp(1.08, 1.14, pr(lt, 0, 1.9)) });
  const hx = L.X(560), hy = L.Y(1260 - 250 * 0.62), z = L.z;
  // the plug comes down into the opening (0 -> 0.25), is pressed twice, then the palm smooths the seam
  const down = io(pr(lt, 0, 0.22)), py = lerp(hy - 420 * z, hy, down);
  const seam = 1 - 0.85 * io(pr(lt, 0.7, 1.75));
  ctx.save();
  ctx.fillStyle = '#9a6a40'; ctx.beginPath(); ctx.ellipse(hx, py, 174 * z, 72 * z, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = K.rgba('#6a4424', 0.6); ctx.lineWidth = 4 * z;
  for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(hx - 150 * z, py - 30 * z + i * 15 * z); ctx.quadraticCurveTo(hx, py - 24 * z + i * 15 * z, hx + 150 * z, py - 34 * z + i * 15 * z); ctx.stroke(); }
  if (down >= 1) { ctx.strokeStyle = K.rgba('#2a1608', 0.8 * seam); ctx.lineWidth = 7 * z; ctx.beginPath(); ctx.ellipse(hx, py, 176 * z, 73 * z, 0, 0, TAU); ctx.stroke(); }
  ctx.fillStyle = K.rgba('#ffe8c0', 0.2 * (1 - seam)); ctx.beginPath(); ctx.ellipse(hx - 30 * z, py - 20 * z, 120 * z, 30 * z, 0, 0, TAU); ctx.fill();
  ctx.restore();
  // his hand: holding the plug, pressing (two taps), then rubbing to and fro (in step with the rub sound)
  const tap = Math.max(0, Math.sin(Math.PI * pr(lt, 0.2, 0.35))) + Math.max(0, Math.sin(Math.PI * pr(lt, 0.4, 0.55)));
  const rub = lt > 0.65 ? Math.sin(Math.PI * ((t - 29.75) / 0.36)) : 0;
  const hxp = hx - 40 * z + 120 * z * rub * pr(lt, 0.65, 0.8) * (1 - pr(lt, 1.7, 1.85)), hyp = py - 70 * z - 26 * z * tap;
  const away = io(pr(lt, 1.7, 1.9));
  arm(ctx, [-120, hyp - 380 - 300 * away], [hxp - 90 * z - 300 * away, hyp - 30 * z - 200 * away], 70 * z, '#3b5d90', BOR.skin);
  ANC.hole = [540, 560];
};

// ---------- 8a. sunset at the water's edge: his du'a
function sunsetBeach(ctx, t, c, { pal = 'sunset', hyS = 1100, sunX = 930, sunY = 1060, waterline = 1580, u = 0 }) {
  const P = u > 0 ? mixPal(SEA.sunset, SEA.dusk, u) : SEA[pal];
  sky(ctx, 'sunset', { y: pt(par(c, 0.3), 0, hyS)[1] + 70 - 1400, h: 1400, drift: t * 4 });
  if (u > 0) { ctx.save(); ctx.globalAlpha = 0.6 * u; ctx.fillStyle = '#1a1838'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  const [sx, sy] = pt(par(c, 0.25), sunX, sunY + 60 * u);
  K.sun(ctx, sx, sy, 50, 0.95 * (1 - 0.5 * u), { col: '#fff0c8', halo: '#ff8a4a' });
  // a long low cloud band across the sun (no rays)
  ctx.save(); ctx.fillStyle = K.rgba('#5a3a5a', 0.55); ctx.beginPath(); ctx.ellipse(sx - 60, sy + 18, 420, 16, 0, 0, TAU); ctx.fill(); ctx.restore();
  const hy = pt(par(c, 0.3), 0, hyS)[1], wl = pt(c, 0, waterline)[1];
  sea(ctx, t, P, { hy, y1: wl + 2, drift: 10, sunX: sx, glintA: 0.8 * (1 - 0.5 * u), rows: 22, seed: 61 });
  const wy = beach(ctx, t, { y0: wl, sand: [K.mix('#c08a64', '#6a4a52', u), K.mix('#6a4038', '#2a1c26', u)], wet: '#5a3a40', foam: '#ffe4c8', sea: P, amp: 30 * c.z, per: 4.4 });
  return { P, sx, sy, hy, wl, wy };
}
SHOT.dua = (ctx, t, lt) => {
  const c = camK(lt, [[0, C(520, 1300, 1.0, 540, 1150)], [3.0, C(510, 1330, 1.1, 540, 1150)]]);
  sunsetBeach(ctx, t, c, {});
  // the wood at his feet, then he raises his hands (a du'a; only the label says what he says)
  const [lx, ly] = pt(c, 720, 1676);
  logSide(ctx, lx, ly, 300 * c.z, 30 * c.z, 0.04, { bark: '#5a3a24' });
  const hands = hk(lt, [[0, REST], [0.35, REST], [0.9, [[0.15, -0.79], [0.19, -0.78]]], [2.8, [[0.15, -0.8], [0.19, -0.79]]], [3.0, [[0.12, -0.7], [0.15, -0.68]]]]);
  const m = man(ctx, c, 470, 1690, 640, 1, stand(hands, { headTilt: 0.1 * io(pr(lt, 0.6, 1.2)) }), BOR, LIT.sunset, { shadowA: 0.45 });
  ANC.b = m.top;
};
// ---------- 8b. he throws the wood into the sea; it goes out until the sea takes it; he turns away
SHOT.throw = (ctx, t, lt) => {
  const c = camK(lt, [[0, C(560, 1320, 1.0, 540, 1150)], [3.0, C(600, 1300, 1.0, 540, 1150)]]);
  const S = sunsetBeach(ctx, t, c, { u: 0.25 + 0.5 * pr(lt, 0, 3) });
  const x0 = 330, y0 = 1720, s = 700;
  // the throw: bend to the wood (0-0.3), lift (0.3-0.55), swing (0.55-0.72), release at 0.7
  const lean = lt < 0.3 ? 0.55 * io(lt / 0.3) : lt < 0.55 ? 0.55 * (1 - io((lt - 0.3) / 0.25)) : lt < 0.72 ? -0.08 * Math.sin(Math.PI * (lt - 0.55) / 0.17) : 0;
  let hands = hk(lt, [[0, REST], [0.3, [[0.36, -0.12], [0.4, -0.1]]], [0.55, [[0.1, -0.7], [0.14, -0.72]]], [0.62, [[0.0, -0.82], [0.04, -0.84]]], [0.72, [[0.3, -0.9], [0.33, -0.92]]], [1.1, [[0.24, -0.72], [0.27, -0.7]]], [1.6, REST]]);
  const f = face(lt, [[0, 1], [2.3, -1]]);
  const walking = lt > 2.55;
  const vW = (0.31 * s) / 0.5, xm = walking ? x0 - (lt - 2.55) * vW : x0;
  const pose = walking ? walkMan(((lt - 2.55) * vW) / s) : stand(hands, { lean });
  // the wood: on the sand, in his hands, in flight, then afloat, drifting out and down into the swell
  const [wx0, wy0] = pt(c, 470, 1712);
  const m = man(ctx, c, xm, y0, s, f, pose, BOR, LIT.dusk, { shadowA: 0.45 });
  ANC.b = m.top;
  const handMid = [(m.hands[0][0] + m.hands[1][0]) / 2, (m.hands[0][1] + m.hands[1][1]) / 2];
  const land = pt(c, 800, 1360);
  if (lt < 0.3) logSide(ctx, wx0, wy0, 260 * c.z, 26 * c.z, 0.03, { bark: '#4a3020' });
  else if (lt < 0.7) logSide(ctx, handMid[0], handMid[1] + 10, 260 * c.z, 26 * c.z, -0.1, { bark: '#4a3020' });
  else if (lt < 0.88) {
    const u = (lt - 0.7) / 0.18, start = [m.X + 0.31 * s * c.z, m.Y - 0.9 * s * c.z];
    const x = lerp(start[0], land[0], u), y = lerp(start[1], land[1], u) - 260 * Math.sin(Math.PI * u), k = lerp(1, 0.55, u);
    logSide(ctx, x, y, 260 * k * c.z, 26 * k * c.z, -0.4 + 1.2 * u, { bark: '#4a3020' });
  } else {
    const u = io(pr(lt, 0.88, 2.7)), k = lerp(0.55, 0.06, u);
    const x = lerp(land[0], 870, u), y = lerp(land[1], S.hy + 8, Math.pow(u, 0.8)) + Math.sin(lt * 3) * 6 * k;
    const a = 1 - pr(lt, 2.35, 2.75);
    if (a > 0.01) {
      ctx.save(); ctx.globalAlpha = a; logSide(ctx, x, y, 260 * k * c.z, 26 * k * c.z, 0.08 * Math.sin(lt * 2.4), { bark: '#3a2618' });
      // the swell closes over it (crests in front)
      ctx.strokeStyle = K.rgba(S.P.crest, 0.6); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 160 * k, y + 14 * k); ctx.quadraticCurveTo(x, y + 4 * k - 10 * Math.sin(lt * 3), x + 160 * k, y + 14 * k); ctx.stroke();
      ctx.restore();
    }
    // the splash and its rings
    const sa = lt - 0.88;
    if (sa < 1.2) {
      for (let j = 0; j < 22; j++) {
        const vx = (K.rnd(j, 31) - 0.5) * 380, vy = -260 - K.rnd(j, 32) * 360, age = sa;
        const px = land[0] + vx * age, py = land[1] + vy * age + 1100 * age * age;
        if (py > land[1] + 10) continue;
        ctx.fillStyle = K.rgba('#fff0e0', 0.8 * (1 - sa / 1.2)); ctx.beginPath(); ctx.arc(px, py, 4 + K.rnd(j, 33) * 6, 0, TAU); ctx.fill();
      }
      for (let r = 0; r < 3; r++) { const ra = sa - r * 0.18; if (ra < 0) continue; ctx.strokeStyle = K.rgba('#ffe8d0', 0.6 * (1 - ra / 1.0)); ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(land[0], land[1] + 6, 40 + ra * 220, 8 + ra * 40, 0, 0, TAU); ctx.stroke(); }
    }
  }
};

// ---------- 9. the wood on the night sea, then dawn
SHOT.drift = (ctx, t, lt) => {
  const dawn = io(pr(lt, 1.0, 2.0));
  sky(ctx, 'night', { y: -100, h: 1500, drift: t * 3 });
  if (dawn > 0) sky(ctx, 'dawn', { y: -100, h: 1500, drift: t * 3, a: dawn });
  K.stars(ctx, t, { n: 160, y0: 30, y1: 960, a: 1 - dawn, seed: 7 });
  K.moon(ctx, 300, 430 + lt * 24, 42, 1 - dawn, { phase: 0.85, side: 1, darkCol: '#16204a' });
  const P = mixPal(SEA.night, SEA.dawn, dawn), hy = 1000;
  sea(ctx, t, P, { hy, drift: -40, sunX: lerp(300, 820, dawn), glintA: 0.7, rows: 20, seed: 71 });
  // big rolling swells (three layers), the wood riding the middle one, travelling left; the camera follows a little
  const pan = lerp(0, 160, io(pr(lt, 0, 2.0)));
  const wave = (x, k, amp, sp) => Math.sin((x - pan) / k - t * sp) * amp + Math.sin((x - pan) / (k * 0.53) + t * sp * 0.7 + 1) * amp * 0.35;
  const layers = [[1250, 150, 0.9], [1470, 200, 1.1], [1730, 260, 1.35]];
  const wx = lerp(800, 380, io(pr(lt, 0, 2.0)));
  for (let li = 0; li < layers.length; li++) {
    const [yb, k, sp] = layers[li], amp = 30 + li * 14;
    const g = ctx.createLinearGradient(0, yb - amp, 0, yb + 260);
    g.addColorStop(0, K.mix(P.far, P.crest, 0.35)); g.addColorStop(0.18, K.mix(P.near, P.far, 0.55 - li * 0.12)); g.addColorStop(1, K.shade(P.near, -0.2));
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-10, H);
    for (let x = -10; x <= W + 10; x += 10) ctx.lineTo(x, yb + wave(x, k, amp, sp));
    ctx.lineTo(W + 10, H); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = K.rgba(P.crest, 0.75); ctx.lineWidth = 4 + li; ctx.lineCap = 'round'; ctx.beginPath();
    for (let x = -10; x <= W + 10; x += 10) { const y = yb + wave(x, k, amp, sp); if (x === -10) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
    ctx.stroke();
    // foam on the crests
    ctx.fillStyle = K.rgba(P.crest, 0.5);
    for (let x = -10; x <= W + 10; x += 26) { const y = yb + wave(x, k, amp, sp), dy = wave(x + 6, k, amp, sp) - wave(x - 6, k, amp, sp); if (y < yb - amp * 0.5) { ctx.beginPath(); ctx.ellipse(x, y + 4, 12 + li * 4, 3 + li, Math.atan(dy / 12), 0, TAU); ctx.fill(); } }
    if (li === 1) {
      const y = yb + wave(wx, k, amp, sp) - 18, sl = (wave(wx + 12, k, amp, sp) - wave(wx - 12, k, amp, sp)) / 24;
      logSide(ctx, wx, y, 400, 38, Math.atan(sl), { bark: '#3e2a1a' });
      ctx.strokeStyle = K.rgba('#ffffff', 0.55); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(wx - 230, y + 34); ctx.quadraticCurveTo(wx, y + 16, wx + 230, y + 34); ctx.stroke();
      ANC.log = [wx, y - 140];
    }
  }
};

// ---------- 10. dawn at the lender's shore: he looks for a ship; the wood washes in at his feet
SHOT.find = (ctx, t, lt) => {
  const c = camK(lt, [[0, C(520, 1300, 1.0, 540, 1150)], [2.2, C(560, 1330, 1.06, 540, 1150)], [4.4, C(520, 1330, 1.06, 540, 1150)]]);
  sky(ctx, 'dawn', { y: pt(par(c, 0.3), 0, 1080)[1] + 70 - 1400, h: 1400, drift: t * 4 });
  K.sun(ctx, pt(par(c, 0.25), 870, 1030)[0], pt(par(c, 0.25), 870, 1030 - 40 * pr(lt, 0, 4.4))[1], 44, 0.9, { col: '#fff4e0', halo: '#ffb08a' });
  const P = SEA.dawn, hy = pt(par(c, 0.3), 0, 1080)[1], wl = pt(c, 0, 1560)[1];
  sea(ctx, t, P, { hy, y1: wl + 2, drift: 12, sunX: pt(par(c, 0.25), 870, 0)[0], glintA: 0.55, rows: 22, seed: 81 });
  // his town behind, at the left
  ctx.save(); setCam(ctx, par(c, 0.6)); ctx.drawImage(A.townBackDawn, -380, 560, 900, 550); ctx.restore();
  const wy = beach(ctx, t, { y0: wl, sand: ['#e2c2a8', '#a0806e'], wet: '#8a7080', foam: '#fff4ec', sea: P, amp: 26 * c.z, per: 4.0, ph: -1.2 });
  gulls(ctx, t, { n: 3, y: 560, seed: 17, a: 0.6, col: '#4a3a50', dir: -1 });
  // the wood: carried by a wave from the water onto the wet sand (1.2 -> 2.0), then lifted to his shoulder
  const lift = io(pr(lt, 3.4, 3.75)), carry = lt > 3.75;
  // the lender: walks in, looks out to sea (hand shading his eyes), looks down, steps to the wood, takes it
  const walkIn = lt < 0.9, step2 = lt >= 2.9 && lt < 3.4, out = lt > 4.0;
  let x = 385, f = face(lt, [[0, 1], [3.85, -1]]);
  if (walkIn) x = lerp(60, 385, lt / 0.9); else if (lt >= 2.9) x = lerp(385, 520, io(pr(lt, 2.9, 3.4)));
  if (out) x = 520 - (lt - 4.0) * 360;
  const hands = hk(lt, [[0.9, REST], [1.1, [[-0.02, -0.5], [0.085, -0.95]]], [2.05, [[-0.02, -0.5], [0.085, -0.95]]], [2.3, REST], [3.4, REST], [3.65, [[0.3, -0.08], [0.33, -0.06]]], [3.75, [[0.3, -0.08], [0.33, -0.06]]], [4.0, [[0.02, -0.86], [0.08, -0.88]]]]);
  const lean = 0.62 * io(pr(lt, 3.4, 3.62)) * (1 - io(pr(lt, 3.75, 4.0)));
  const head = lt < 2.15 ? -0.06 : 0.28 * io(pr(lt, 2.15, 2.4)) * (1 - io(pr(lt, 3.75, 4.0)));
  const pose = walkIn ? walkMan((x - 60) / 640) : step2 ? walkMan((x - 385) / 640) : out ? walkMan((520 - x) / 640) : stand(hands, { lean, headTilt: head });
  if (out || carry) pose.hands = [[0.02, -0.86], [0.08, -0.88]];
  if (!carry) {
    const u = io(pr(lt, 1.2, 2.0)), [lx, ly] = pt(c, lerp(700, 640, u), lerp(1500, 1650, u));
    const bob = (1 - u) * Math.sin(t * 3) * 6;
    logSide(ctx, lx, ly + bob - lift * 160, 300 * c.z, 30 * c.z, 0.05 - 0.05 * u, { bark: '#4a3222' });
    if (u < 1) { ctx.strokeStyle = K.rgba('#ffffff', 0.6 * (1 - u)); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(lx - 190, ly + 22); ctx.quadraticCurveTo(lx, ly + 6, lx + 190, ly + 22); ctx.stroke(); }
    ANC.log = [lx, ly - 80];
  }
  // his footprints on the sand behind him, and a few pebbles and shells
  ctx.save(); setCam(ctx, c);
  for (let k = 0; k < 14; k++) {
    const fx = 70 + k * 38; if (fx > x - 30 && !out) continue;
    ctx.fillStyle = K.rgba('#6a5058', 0.28); ctx.beginPath(); ctx.ellipse(fx, 1660 + (k % 2 ? 10 : -6), 15, 5, 0, 0, TAU); ctx.fill();
  }
  for (let i = 0; i < 18; i++) { ctx.fillStyle = K.mix('#b89a8a', '#f2e2d8', K.rnd(i, 95)); ctx.beginPath(); ctx.ellipse(-100 + K.rnd(i, 96) * 1300, 1700 + K.rnd(i, 97) * 260, 5 + K.rnd(i, 98) * 9, 3 + K.rnd(i, 99) * 4, 0, 0, TAU); ctx.fill(); }
  ctx.restore();
  const m = man(ctx, c, x, 1650, 640, f, pose, LEN, LIT.dawn, { shadowA: 0.4 });
  ANC.l = m.top;
  if (carry) {
    const sh = [m.X + m.f * 0.02 * m.S, m.Y - 0.86 * m.S];
    logSide(ctx, sh[0] - m.f * 40, sh[1] - 18, 300 * c.z, 30 * c.z, -0.12 * Math.sign(m.f), { bark: '#4a3222' });
  }
};

// ---------- 11. the saw: the wood opens, the dinars and the letter fall out; he reads the letter
const SAW = { per: 0.5, off: 43.4 };
SHOT.saw = (ctx, t, lt) => {
  const closeShot = t >= 45.5;
  const c = closeShot ? camK(t, [[45.5, C(600, 1420, 1.18, 540, 1150)], [47.4, C(600, 1420, 1.24, 540, 1150)]]) : camK(t, [[43.4, C(600, 1250, 1.0, 540, 1080)], [45.5, C(620, 1280, 1.08, 540, 1080)]]);
  courtSet(ctx, t, c);
  const split = pr(t, 45.2, 45.45), sp = io(split);
  // the trestles and the log (or its two halves)
  ctx.save(); setCam(ctx, c);
  ctx.strokeStyle = '#6a4a30'; ctx.lineWidth = 16; ctx.lineCap = 'round';
  for (const tx of [600, 860]) { ctx.beginPath(); ctx.moveTo(tx - 50, 1610); ctx.lineTo(tx + 40, 1440); ctx.moveTo(tx + 50, 1610); ctx.lineTo(tx - 40, 1440); ctx.stroke(); }
  ctx.restore();
  const [cx0, cy0] = pt(c, 730, 1418), R = 44 * c.z, Ln = 560 * c.z;
  const cut = cl((t - 43.6) / 1.6);
  if (split <= 0) {
    logSide(ctx, cx0, cy0, Ln, R, 0, { bark: '#6a4a30' });
    ctx.fillStyle = '#2a1a10'; ctx.fillRect(cx0 - 3 * c.z, cy0 - R, 6 * c.z, 2 * R * cut);
  } else {
    // two halves drop and tilt apart; the hollow shows
    logHalf(ctx, cx0 - Ln / 4 - 20 * sp, cy0 + 26 * sp * c.z, Ln / 2, R, -0.22 * sp, -1, c.z);
    logHalf(ctx, cx0 + Ln / 4 + 20 * sp, cy0 + 26 * sp * c.z, Ln / 2, R, 0.22 * sp, 1, c.z);
  }
  // the dinars burst out and scatter on the floor; the letter drops
  if (t > 45.2) {
    const age = t - 45.2;
    for (let i = 0; i < 34; i++) {
      const vx = (K.rnd(i, 41) - 0.5) * 520, vy = -180 - K.rnd(i, 42) * 260, land = 1620 + K.rnd(i, 43) * 90;
      let x = 730 + vx * Math.min(age, 0.9), y = 1418 + vy * age + 1300 * age * age;
      if (y > land) { y = land - Math.abs(Math.sin((age - 0.4) * 9)) * 18 * Math.exp(-age * 4); x = 730 + vx * 0.9 * (land > 0 ? 1 : 1) * Math.min(1, age / 0.9); }
      const [X, Y] = pt(c, x, y);
      coin(ctx, X, Y, 15 * c.z, age * 14 + i, 1);
    }
    const lu = cl(age / 0.45), [lx, ly] = pt(c, lerp(735, 700, lu), lerp(1420, 1655, lu * lu));
    if (!closeShot || t < 45.9) scroll(ctx, lx, ly, 120 * c.z, lerp(0, 0.9, lu));
    for (let i = 0; i < 5; i++) { const [X, Y] = pt(c, 560 + i * 70, 1650 + (i % 2) * 40); sparkle(ctx, X, Y, 20 * c.z, 0.7 * Math.max(0, Math.sin(t * 4 + i * 1.7))); }
  }
  // the lender: sawing (one stroke per period, in step with the saw sound), then (after the cut) kneeling with the letter
  if (!closeShot) {
    const stroke = -Math.cos(Math.PI * ((t - SAW.off) / SAW.per)), sawing = t < 45.2;
    const nh = sawing ? [0.27 + 0.07 * stroke, -0.42] : [0.3, -0.38];
    const pose = stand([[0.24, -0.5], nh], { lean: 0.14 + (sawing ? 0.02 * stroke : -0.06 * sp), headTilt: 0.2 });
    const m = man(ctx, c, 430, 1610, 640, 1, pose, LEN, LIT.court, { shadowA: 0.35 });
    ANC.l = m.top;
    if (sawing) {
      const h = m.hands[1], tip = [cx0 - 2, cy0 + R * 0.2 * cut];
      ctx.save(); ctx.lineCap = 'round';
      ctx.strokeStyle = '#6a4428'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(h[0] - 14, h[1] - 10); ctx.lineTo(h[0] + 16, h[1] + 12); ctx.stroke();
      const dx = tip[0] - h[0], dy = tip[1] - h[1], d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d;
      ctx.fillStyle = '#c8ccd2'; ctx.beginPath(); ctx.moveTo(h[0] + 10, h[1] + 4); ctx.lineTo(h[0] + ux * (d + 120), h[1] + uy * (d + 120)); ctx.lineTo(h[0] + ux * (d + 120) - uy * 18, h[1] + uy * (d + 120) + ux * 18); ctx.lineTo(h[0] + 10 - uy * 46, h[1] + 4 + ux * 46); ctx.closePath(); ctx.fill();
      ctx.restore();
      K.emit(t, { rate: 30, life: 0.8, seed: 61, t0: 43.6, t1: 45.2 }, (k, age, u, r) => {
        const x = cx0 + (r(1) - 0.5) * 20, y = cy0 + R + age * 260 + 300 * age * age;
        ctx.fillStyle = K.rgba('#f0d6a8', 0.8 * (1 - u)); ctx.beginPath(); ctx.arc(x + (r(2) - 0.5) * 30 * age, y, 2 + r(3) * 2.5, 0, TAU); ctx.fill();
      });
    }
  } else {
    const lt2 = t - 45.5;
    const hands = hk(lt2, [[0, [[0.32, -0.04], [0.35, -0.03]]], [0.4, [[0.32, -0.04], [0.35, -0.03]]], [0.8, [[0.2, -0.42], [0.24, -0.43]]], [1.2, [[0.14, -0.44], [0.3, -0.42]]]]);
    const pose = K.kneelPose({ lean: lerp(0.45, 0.05, io(pr(lt2, 0.3, 0.8))), hands, headTilt: 0.22 });
    const m = man(ctx, c, 420, 1650, 640, 1, pose, LEN, LIT.court, { shadowA: 0.35 });
    ANC.l = m.top;
    if (lt2 < 0.8) scroll(ctx, m.hands[1][0] + 8, m.hands[1][1], 120 * c.z, 0.3 * (1 - pr(lt2, 0.4, 0.8)));
    else sheet(ctx, m.hands[0], m.hands[1], 100 * c.z, io(pr(lt2, 0.8, 1.4)));
  }
};
function logHalf(ctx, x, y, len, r, ang, side, z) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  const g = ctx.createLinearGradient(0, -r, 0, r); g.addColorStop(0, '#946a44'); g.addColorStop(0.4, '#6a4a30'); g.addColorStop(1, '#3a2616');
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(-len / 2, -r, len, 2 * r, r * 0.3); ctx.fill();
  // the fresh cut face with the hollow inside
  const fx = side < 0 ? len / 2 : -len / 2;
  ctx.fillStyle = '#d6ad74'; ctx.beginPath(); ctx.ellipse(fx, 0, r * 0.34, r * 0.98, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#2a1608'; ctx.beginPath(); ctx.ellipse(fx, -r * 0.35, r * 0.2, r * 0.36, 0, 0, TAU); ctx.fill();
  ctx.restore();
}

// ---------- 12a. the borrower lands at the lender's town with another thousand
SHOT.arrive = (ctx, t, lt) => {
  const c = camK(lt, [[0, C(930, 1420, 1.25, 540, 1100)], [1.3, C(880, 1430, 1.25, 540, 1100)]]);
  const sx = lerp(1300, 1040, oc(pr(lt, 0, 0.6)));
  townSet(ctx, t, c, { pal: 'day', sunX: 700, sunY: 300, ships: [] });
  const sh = dhowStage(ctx, t, c, { x: sx, y: 1586, s: 420, dir: -1, sail: lerp(0.6, 0, pr(lt, 0, 0.5)) });
  // he steps from the deck onto the quay and walks towards the town, his purse in hand
  const onDeck = lt < 0.62, hop = io(pr(lt, 0.62, 0.85));
  let x, y;
  if (onDeck) { x = sx - 40; y = 1586 - 0.2 * 420; }
  else { x = lerp(sx - 120, 880, hop) - Math.max(0, lt - 0.85) * 330; y = lerp(1586 - 84, 1690, hop) - 40 * Math.sin(Math.PI * hop); }
  const pose = lt < 0.85 ? stand([[-0.02, -0.5], [0.12, -0.56]]) : walkMan(((lt - 0.85) * 330) / 340);
  pose.hands[1] = [0.12, -0.56];
  const m = man(ctx, c, x, y, 340, -1, pose, BOR, LIT.day, { shadowA: 0.35 });
  ANC.b = m.top;
  pouch(ctx, m.hands[1][0], m.hands[1][1] + 4, 56 * c.z, 0.1 * Math.sin(t * 6));
};

// ---------- 12b. the meeting in the courtyard
SHOT.meet = (ctx, t, lt) => {
  // cuts: 48.7 two-shot | 50.6 OTS lender | 52.2 medium two-shot | 54.3 closer two-shot
  const seg = t < 50.6 ? 0 : t < 52.2 ? 1 : t < 54.3 ? 2 : 3;
  const c = seg === 0 ? camK(t, [[48.7, C(540, 1170, 1.0, 540, 1080)], [50.6, C(540, 1180, 1.05, 540, 1080)]])
    : seg === 1 ? cmix(C(770, 1150, 1.42, 650, 1060), C(770, 1140, 1.5, 650, 1060), pr(t, 50.6, 52.2))
      : seg === 2 ? camK(t, [[52.2, C(660, 1230, 1.08, 540, 1080)], [54.3, C(680, 1240, 1.12, 540, 1080)]])
        : camK(t, [[54.3, C(520, 1220, 1.22, 540, 1080)], [56.4, C(510, 1220, 1.28, 540, 1080)]]);
  courtSet(ctx, t, c);
  // on the bench behind the lender: the opened wood and the dinars on a cloth
  ctx.save(); setCam(ctx, c);
  ctx.fillStyle = '#efe2c2'; ctx.beginPath(); ctx.ellipse(950, 1338, 110, 18, 0, 0, TAU); ctx.fill();
  ctx.restore();
  { const [a, b] = pt(c, 860, 1318), [d, e] = pt(c, 1010, 1316); logHalf(ctx, a, b, 150 * c.z, 26 * c.z, -0.1, -1, c.z); logHalf(ctx, d, e, 150 * c.z, 26 * c.z, 0.1, 1, c.z); }
  for (let i = 0; i < 14; i++) { const [X, Y] = pt(c, 905 + (K.rnd(i, 51) - 0.5) * 110, 1330 - (i % 4) * 6 + (K.rnd(i, 52) - 0.5) * 10); coin(ctx, X, Y, 12 * c.z, 1.3 + K.rnd(i, 53), 1); }
  for (let i = 0; i < 3; i++) { const [X, Y] = pt(c, 880 + i * 40, 1320); sparkle(ctx, X, Y, 16 * c.z, 0.7 * Math.max(0, Math.sin(t * 3.5 + i * 2))); }
  // the borrower: walks in, holds out the purse; it is pushed back and he draws it to his chest
  const bx = t < 49.25 ? lerp(160, 330, oc(pr(t, 48.7, 49.25))) : seg === 3 ? lerp(330, 390, io(pr(t, 54.35, 54.9))) : 330;
  const bh = hk(t, [[49.2, [[0.12, -0.56], [0.14, -0.58]]], [49.6, [[0.26, -0.6], [0.28, -0.59]]], [54.8, [[0.26, -0.6], [0.28, -0.59]]], [55.4, [[0.1, -0.63], [0.13, -0.61]]]]);
  const bPose = t < 49.25 ? walkMan((bx - 160) / 640) : stand(bh, { headTilt: seg === 3 ? 0.08 * io(pr(t, 55.4, 55.9)) : 0 });
  if (t < 49.25) bPose.hands = [[0.12, -0.56], [0.14, -0.58]];
  // the lender: the letter in his hand; asks; shows the opened wood; pushes the purse back; hand on his shoulder
  const lx = seg === 3 ? lerp(770, 600, io(pr(t, 54.35, 54.95))) : 770;
  const lh = hk(t, [[48.7, [[0.1, -0.62], [0.02, -0.5]]], [50.7, [[0.1, -0.62], [0.02, -0.5]]], [51.0, [[0.2, -0.72], [0.02, -0.5]]], [52.0, [[0.2, -0.72], [0.02, -0.5]]],
    [52.4, [[0.1, -0.62], [0.02, -0.5]]], [52.7, [[0.1, -0.62], [-0.22, -0.62]]], [53.9, [[0.1, -0.62], [-0.22, -0.6]]], [54.3, [[0.1, -0.62], [0.02, -0.5]]],
    [54.95, [[0.1, -0.62], [0.24, -0.62]]], [55.4, [[0.1, -0.62], [0.2, -0.64]]], [55.7, [[0.1, -0.62], [0.32, -0.8]]]]);
  const lPose = seg === 3 && t < 54.95 ? K.walkPose((770 - lx) / 640, { stride: 0.5, lean: 0.04 }) : stand(lh, { headTilt: seg === 2 ? -0.04 : 0.03 * Math.sin(t * 1.4) });
  if (seg === 3 && t < 54.95) lPose.hands = [[0.1, -0.62], [0.02, -0.5]];
  const drawLetter = (m) => { const h = m.hands[0]; sheet(ctx, [h[0] - m.f * 30, h[1] - 10], [h[0] + m.f * 34, h[1] - 6], 90 * m.S / 640, 0.9); };
  if (seg === 1) {
    const l = man(ctx, c, lx, 1600, 640, -1, lPose, LEN, LIT.court, { shadowA: 0.35 }); ANC.l = l.top; drawLetter(l);
    const m = man(ctx, ID, 40, 2860, 1700, 1, stand([[0.16, -0.62], [0.2, -0.63]]), BOR, LIT.fgd, { shadow: false, blur: 5 }); ANC.b = m.top;
  } else {
    const m = man(ctx, c, bx, 1610, 640, 1, bPose, BOR, LIT.court, { shadowA: 0.35 }); ANC.b = m.top;
    const l = man(ctx, c, lx, 1600, 640, -1, lPose, LEN, LIT.court, { shadowA: 0.35 }); ANC.l = l.top; drawLetter(l);
    const ph = m.hands[1];
    pouch(ctx, ph[0] + 6, ph[1] - 24 * c.z, 92 * c.z, 0.04 * Math.sin(t * 3));
  }
};

// ---------- 13. sunset: he goes on his way with his thousand; the lender at his door; the hadith pages
SHOT.end = (ctx, t, lt) => {
  const c = camK(t, [[56.4, C(560, 1330, 1.04, 540, 1150)], [60.0, C(600, 1250, 0.96, 540, 1420)], [75, C(660, 1240, 0.94, 540, 1440)]]);
  townSet(ctx, t, c, { pal: 'sunset', sunX: 900, sunY: 1000, sunA: 0.95, back: A.townBackSun, house: A.houseSun, ships: [{ x: 1080, y: 1586, s: 360, dir: 1, sail: 0 }], drift: 10 });
  // the lender at his door: a farewell hand, then his hand on his chest
  const lh = hk(t, [[56.4, [[0.1, -0.62], [0.02, -0.5]]], [56.9, [[0.1, -0.62], [0.14, -0.98]]], [58.4, [[0.1, -0.62], [0.14, -0.98]]], [59.0, [[0.1, -0.62], [0.07, -0.66]]]]);
  const l = man(ctx, c, 250, 1660, 340, 1, stand(lh, { headTilt: 0.03 * Math.sin(t) }), LEN, LIT.sunset, { shadowA: 0.4 });
  ANC.l = l.top;
  // the borrower walks to the harbour (in step with the sound until 61 s), turns once to raise his hand, goes on
  const v = (0.31 * 340) / 0.55, walkT = Math.min(lt, 4.6);
  const x = 380 + v * walkT, f = 1;
  const pose = lt < 4.6 ? walkMan((v * walkT) / 340) : stand(REST);
  pose.hands[1] = [0.12, -0.56];
  const m = man(ctx, c, x, 1700, 340, f, pose, BOR, LIT.sunset, { shadowA: 0.4 });
  pouch(ctx, m.hands[1][0], m.hands[1][1] + 4, 50 * c.z, 0.12 * Math.sin(t * 5));
  ANC.b = m.top;
  K.motes(ctx, t, { n: 30, y0: 700, y1: 1800, col: '#ffd8a0', a: 0.4, r: [1.2, 3.2], rise: 9, seed: 91 });
};

// ================================================================== frame
function shotAt(t) { for (const s of SHOTS) if (t < s[2]) return s; return SHOTS[SHOTS.length - 1]; }
function drawShot(ctx, s, t) { reset(ctx); SHOT[s[0]](ctx, t, t - s[1]); reset(ctx); }
function draw(ctx, t) {
  for (const k in ANC) delete ANC[k];
  // a designed transition around a boundary?
  for (const b in TRANS) {
    const tb = +b, [type, d] = TRANS[b];
    if (t >= tb - d / 2 && t < tb + d / 2) {
      const i = SHOTS.findIndex((s) => s[1] === tb), sA = SHOTS[i - 1], sB = SHOTS[i];
      const u = (t - (tb - d / 2)) / d;
      if (type === 'dissolve') {
        BX1.setTransform(1, 0, 0, 1, 0, 0); BX1.clearRect(0, 0, W, H); drawShot(BX1, sA, t);
        drawShot(ctx, sB, t);
        ctx.globalAlpha = 1 - io(u); ctx.drawImage(BUF1, 0, 0); ctx.globalAlpha = 1;
      } else if (type === 'dip') {
        if (u < 0.5) { drawShot(ctx, sA, t); ctx.fillStyle = `rgba(0,0,0,${io(u * 2)})`; } else { drawShot(ctx, sB, t); ctx.fillStyle = `rgba(0,0,0,${1 - io((u - 0.5) * 2)})`; }
        ctx.fillRect(0, 0, W, H);
      } else {
        // whip: a fast pan with motion streaks
        BX1.setTransform(1, 0, 0, 1, 0, 0); BX1.clearRect(0, 0, W, H); drawShot(BX1, sA, t);
        BX2.setTransform(1, 0, 0, 1, 0, 0); BX2.clearRect(0, 0, W, H); drawShot(BX2, sB, t);
        const e = io(u), off = -e * W;
        ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
        for (let k = 0; k < 5; k++) {
          const sm2 = (k - 2) * 26 * Math.sin(Math.PI * u);
          ctx.globalAlpha = k === 2 ? 1 : 0.28;
          ctx.drawImage(BUF1, off + sm2, 0); ctx.drawImage(BUF2, off + W + sm2, 0);
        }
        ctx.globalAlpha = 1;
      }
      return;
    }
  }
  drawShot(ctx, shotAt(t), t);
  // pointers under the spoken lines (the chips are drawn by the core)
  for (const L of D.labels) if (SPOKEN.has(L.key) && __TN > L.start && __TN < L.end) pointer(ctx, t, L.key, labelAt(L.key, t));
}

function labelAt(key, t) {
  const who = SPEAKER[key] || 'b';
  const p = ANC[who];
  if (!p) return null;
  return [p[0], who === 'b' || who === 'l' ? p[1] - 30 : p[1]];
}

// ------------------------------------------------------------------ time map (pipeline/vo_retime.py)
// The voice-over needs more time on some lines: the shots play slower between those caption starts.
// Pairs [new time, old time]; the shots keep their old times, the captions and sounds (scene json) use the new ones.
const __TW = [[0.000, 0.000], [4.950, 4.950], [7.531, 6.800], [10.298, 8.550], [12.276, 10.200], [14.207, 11.800], [16.463, 13.350], [28.563, 25.450], [30.959, 27.350], [34.516, 29.150], [44.566, 39.200], [47.705, 41.200], [55.305, 48.800], [58.304, 50.650], [60.560, 52.250], [64.627, 54.350], [85.277, 75.000]];
let __TN = 0;
function __tw(t) {
  for (let i = 1; i < __TW.length; i++) if (t <= __TW[i][0]) {
    const [n0, o0] = __TW[i - 1], [n1, o1] = __TW[i];
    return n1 > n0 ? o0 + (t - n0) * (o1 - o0) / (n1 - n0) : o0;
  }
  return t - (__TW[__TW.length - 1][0] - __TW[__TW.length - 1][1]);
}
function __twDraw(ctx, t, K) { __TN = t; return draw(ctx, __tw(t), K); }

export default {
  style: 'story', setup, draw: __twDraw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 250, bottom: 860 }, hookBias: 0.1,
  endRegion: { top: 200, bottom: 1300 }, endBias: 0.2,
  scrim: 0.45, vignette: 0.45, grain: 0.04,
};
