// h11295 «أيها الناس، إنكم منفرون، فمن صلى بالناس فليخفف، فإن فيهم المريض، والضعيف، وذا الحاجة» : STORY EPISODE (narrated).
// The hadith (Abu Mas'ud al-Ansari, al-Bukhari): «قال رجل يا رسول الله، لا أكاد أدرك الصلاة مما يطول بنا فلان، فما رأيت النبي ﷺ في
// موعظة أشد غضبا من يومئذ، فقال: أيها الناس، إنكم منفرون، فمن صلى بالناس فليخفف، فإن فيهم المريض، والضعيف، وذا الحاجة».
// HadeethEnc: «اشتكى رجل للنبي ﷺ أنه يتأخر عن صلاة الجماعة أحيانا بسبب تطويل الإمام ... ثم وعظ الناس ... ولأن في المأمومين من لا
// يطيق التطويل، إما لعجزه، أو مرضه أو حاجته»; «الضعيف: ضعيف الخلقة؛ من مرض، أو كبر، أو نحافة»; «وذا الحاجة: ... والغالب أنها أمور
// الدنيا، كما في قصة الرجل» (so the man who complains is a working man: a cloth bundle of his work on his back).
// The film, in the hadith's order (neutral staging only: the place, the light, time passing):
//   0 cover   dawn: the early mosque (palm-frond roof on palm trunks): the back rows standing in prayer, seen from behind and
//             the side; in the nearest places a working man (rust robe, cap, his bundle on the mat), a sick man wrapped in a
//             dark wool cloak, an old man (white beard, white turban, his staff on the mat). The rows run on beyond the right
//             edge: the front and the one who leads are never in the picture
//   1 «عن أبي مسعود …» wide, dawn: the mosque from the court, stars fading over the town and the palms; the rows bow
//   2 «قال رجل يا رسول الله،» morning, the court: the working man comes in and stops, his open hand raised (towards the
//     right, out of the frame: the one he speaks to is never shown)
//   3 «لا أكاد أدرك الصلاة مما يطول بنا فلان،» close on him (palm, a shake of the head, a hand to his chest); then a time-lapse
//     of the dawn prayer: the back rows stand while the sky above the roof turns from night to first light (it is long)
//   4 «فما رأيت النبي ﷺ في موعظة أشد غضبا من يومئذ،» the gathering sits under the roof (all face right); the man sits down
//     in his place; the heads lower (nothing of the anger is pictured: the words are the caption)
//   5 «أيها الناس، إنكم منفرون،» wide: the whole gathering listening
//   6 «فمن صلى بالناس فليخفف،» a slow travelling shot along the seated men
//   7 «فإن فيهم المريض،» close: the sick man, a hand on his chest, a heavy breath, a small cough
//   8 «والضعيف،» close: the old man shifts his weight onto his staff
//   9 «وذا الحاجة» close: the working man lays his hand on his bundle and glances to the bright court
//  10 golden morning: the three walk out across the court (the old man with his staff); doves; pages, source, brand.
// The Prophet ﷺ is NEVER shown in any form: no figure, hand, shadow, seat, minbar or empty place stands for him; everyone
// faces right, towards the edge of the frame, and the rows / the gathering always run on past that edge. The one who led the
// prayer is never shown. Faceless adult men only. Nothing for Allah. No text here: every string comes from render_data.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX, LO, LOX;
const ANCH = {}, A = {};

// ------------------------------------------------------------------ characters
const LK = {
  // the working man (ذا الحاجة; the man who complains): rust robe, cream cap, black beard; his cloth bundle
  N: { skin: '#b07e58', beard: '#22180f', robe: '#9a5630', wrap: '#e4d8be', wrapStyle: 'cap', trousers: '#5a4030' },
  // the sick man (المريض): pale grey robe under a heavy dark wool cloak, head-cloth, greying beard, paler skin
  S: { skin: '#c8ab94', beard: '#5a5048', robe: '#aeb4b8', robe2: '#3e3832', cloak: true, wrap: '#ece6da', wrapStyle: 'ghutra', trousers: '#5a5450' },
  // the old man (الضعيف): white beard, white turban, cream robe, olive cloak; his staff
  O: { skin: '#c29a7a', beard: '#f4f1ea', robe: '#ece3d0', robe2: '#6e6a4a', cloak: true, wrap: '#ffffff', wrapStyle: 'turban', trousers: '#6b5e4e' },
};
const BUNDLE = '#7a6846', STAFF = '#6a4a2e';
const ROWLOOKS = [
  { skin: '#c49a78', beard: '#3a2a1e', robe: '#e6dcc6', wrap: '#f6f0e2', wrapStyle: 'turban', trousers: '#6a5a48' },
  { skin: '#b4865f', beard: '#2a2018', robe: '#b98c62', wrap: '#efe8da', wrapStyle: 'cap', trousers: '#5a4a3a' },
  { skin: '#c09272', beard: '#5a4a3a', robe: '#c8bca4', robe2: '#7a6a4a', cloak: true, wrap: '#f2ece0', wrapStyle: 'ghutra', trousers: '#5a4a3c' },
  { skin: '#bd9070', beard: '#8a8378', robe: '#9aa486', wrap: '#ffffff', wrapStyle: 'turban', trousers: '#6b5a48' },
  { skin: '#b88a66', beard: '#1e1612', robe: '#d6c49a', wrap: '#e4dccb', wrapStyle: 'cap', trousers: '#4a4a40' },
  { skin: '#c49a78', beard: '#4a3a2e', robe: '#a9b2bc', wrap: '#efe8da', wrapStyle: 'turban', trousers: '#5a4a3c' },
  { skin: '#b0805a', beard: '#2c241e', robe: '#e8dcc4', robe2: '#a06a4a', cloak: true, wrap: '#ddd6c6', wrapStyle: 'ghutra', trousers: '#54463a' },
  { skin: '#c09272', beard: '#6e6258', robe: '#c2a07a', wrap: '#f3ecde', wrapStyle: 'turban', trousers: '#5a4a3c' },
];
// the rows face right (the qibla); a row runs into the depth (j); r = 0 is the last row. Seven rows: the frame never
// reaches the front ones (no shot shows world X > ~900), so the one who leads is never in the picture.
const ROW = { X0: 250, DX: 178, n: 10, m: 4 };
const rowPos = (r, j) => ({ X: ROW.X0 + ROW.DX * r + 30 * j, Y: GY + 118 - 42 * j, sc: 1 - 0.04 * j });
const WHO = { '0_0': 'N', '1_0': 'S', '2_0': 'O' };      // the three men in the nearest places of the last three rows
const PN = rowPos(0, 0), PS_ = rowPos(1, 0), PO = rowPos(2, 0);

// ------------------------------------------------------------------ time of day
const BASEP = { top: '#4b7cba', mid: '#8db2d6', low: '#e7d8bf', hor: '#f7d9aa', sunA: 1, sunX: 0.12, sunH: 300, cw: 0.2, cloudA: 0.7,
  grade: '#ffe9cc', gradeA: 0.12, rim: '#ffd9a2', rimA: 0.6, key: '#fff0d2', keyA: 0.18, dir: -1, hazeC: '#f3dcb8', hazeA: 0.3,
  dust: 0.2, shadowA: 0.42, glowC: '#ffe0a8', glowA: 0.1, shadowL: 1, stars: 0 };
const T = (o) => ({ ...BASEP, ...o });
const TOD = {
  dawn: T({ top: '#18224e', mid: '#36447a', low: '#9a82a2', hor: '#eeaa80', sunA: 0, stars: 0.75, cw: 0.15, cloudA: 0.45,
    grade: '#9aa2d8', gradeA: 0.22, rim: '#ffc09a', rimA: 0.42, key: '#d6dcff', keyA: 0.08, hazeC: '#8e7ea4', hazeA: 0.3, dust: 0.05,
    shadowL: 0.1, shadowA: 0.3, glowC: '#ff9e74', glowA: 0.16 }),
  first: T({ top: '#2a3e74', mid: '#5c70a4', low: '#cfa2a0', hor: '#f8be8e', sunA: 0, stars: 0.08, cw: 0.25, cloudA: 0.55,
    grade: '#b4aed8', gradeA: 0.15, rim: '#ffc48e', rimA: 0.55, key: '#ffe2c8', keyA: 0.1, hazeC: '#c8a2a8', hazeA: 0.3, dust: 0.1,
    shadowL: 0.2, glowC: '#ffa874', glowA: 0.22 }),
  morning: T({ top: '#4270ae', mid: '#8cb0d4', low: '#f0d2aa', hor: '#ffd49c', sunA: 1, sunX: 0.1, sunH: 230, cw: 0.3,
    grade: '#ffe4c4', gradeA: 0.15, rim: '#ffd4a0', rimA: 0.75, key: '#ffe8c8', keyA: 0.2, hazeC: '#f2d0a8', hazeA: 0.32, dust: 0.26,
    glowC: '#ffcc8a', glowA: 0.12, shadowL: 1.4 }),
  late: T({ top: '#3f72b8', mid: '#88b2d8', low: '#eedcbe', hor: '#f8dcae', sunA: 1, sunX: 0.12, sunH: 470, cw: 0.25,
    grade: '#ffeed8', gradeA: 0.12, rim: '#ffe0b4', rimA: 0.65, key: '#fff0d2', keyA: 0.22, dust: 0.24, glowA: 0.08, shadowL: 1.0 }),
};
function todAt(t) {
  return K.palAt(t, [[0, TOD.dawn], [8, TOD.dawn], [12.2, TOD.first], [12.4, TOD.morning], [49, TOD.morning], [64, TOD.late]]);
}

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const REST = [[-0.02, -0.5], [0.02, -0.49]];
const LAP = [[0.17, -0.17], [0.19, -0.16]];
const CHEST = [[0.08, -0.62], [0.1, -0.63]];
const breathe = (t, ph = 0) => 0.006 * Math.sin(t * 1.9 + ph);
function turn(t, a, from, to, d = 0.3) {
  if (t <= a) return from; if (t >= a + d) return to;
  const u = (t - a) / d, f = K.lerp(from, to, (1 - Math.cos(Math.PI * u)) / 2);
  return Math.sign(f || to) * Math.max(0.14, Math.abs(f));
}
const cm = (X, z, hy) => ({ x: X, y: 0, z, hy, cx: W / 2 });
const cl = (X, z, sy, Y = GY) => cm(X, z, sy - Y * z);
function light(P, o = {}) {
  const sh = o.shade ?? 0;
  return { dir: o.dir ?? P.dir, rim: P.rim, rimA: (o.rimA ?? P.rimA) * (1 - 0.5 * sh), key: P.key, keyA: P.keyA * (1 - 0.6 * sh),
    amb: sh > 0 ? '#2e2030' : '#ffe8c4', ambA: sh > 0 ? 0.16 * sh : 0.04, shadow: '#24182a', tex: 0.12 };
}
function handScr(a, i) { const h = a.pose._hands?.[i] || a.pose.hands[i]; return [a.sx + a.facing * h[0] * a.s, a.sy + h[1] * a.s]; }
function castShadow(ctx, sx, sy, s, P, al = 1) {
  const L = P.shadowL;
  if (L <= 0.05) return;
  ctx.save(); ctx.globalAlpha = 0.2 * Math.min(1, L) * al;
  ctx.translate(sx, sy); ctx.transform(1, 0, -P.dir * L * 0.9, 0.12, 0, 0);
  ctx.drawImage(K.glowSprite('#1a0e06'), -s * 0.16, -s * 1.0, s * 0.32, s * 1.0);
  ctx.restore();
}
function man(ctx, cam, a, P, o = {}) {
  const [x, y, z] = K.proj(cam, a.X, a.Y, 1), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  a.sx = x; a.sy = y; a.s = s;
  if (x < -s || x > W + s || al <= 0.01) return a;
  if (!o.noShadow) castShadow(ctx, x, y, s * (a.pose.mode === 'stand' ? 1 : 0.6), P, al * (1 - 0.8 * (o.shade ?? 0)));
  K.figure(ctx, x, y, s, a.facing, a.pose, a.look, light(P, o), { shadowA: P.shadowA * al, alpha: al });
  return a;
}
function soft(dst, q, fn, dim = 0) {
  LOX.setTransform(1, 0, 0, 1, 0, 0); LOX.globalAlpha = 1; LOX.globalCompositeOperation = 'source-over'; LOX.clearRect(0, 0, LO.width, LO.height);
  LOX.setTransform(q, 0, 0, q, 0, 0); fn(LOX); LOX.setTransform(1, 0, 0, 1, 0, 0);
  if (dim > 0) { LOX.globalCompositeOperation = 'source-atop'; LOX.fillStyle = `rgba(40,28,26,${dim})`; LOX.fillRect(0, 0, LO.width, LO.height); LOX.globalCompositeOperation = 'source-over'; }
  dst.save(); dst.imageSmoothingEnabled = true; dst.imageSmoothingQuality = 'high';
  dst.drawImage(LO, 0, 0, W * q, H * q, 0, 0, W, H); dst.restore();
}

// ------------------------------------------------------------------ painting (setup)   (the early mosque, after h4719)
function wallTex(x, w, h, col, seed, dens = 240) {
  for (let i = 0; i < (w * h) / dens; i++) {
    const cx = K.rnd(i, seed) * w, cy = -K.rnd(i, seed + 1) * h;
    K.dab(x, cx, cy, 18 + K.rnd(i, seed + 2) * 60, 3 + K.rnd(i, seed + 3) * 7, (K.rnd(i, seed + 4) - 0.5) * 0.25, K.shade(col, (K.rnd(i, seed + 5) - 0.5) * 0.16), 0.3, i + seed * 1000, 3);
  }
  const gg = x.createLinearGradient(0, -70, 0, 0); gg.addColorStop(0, K.rgba('#3a2414', 0)); gg.addColorStop(1, K.rgba('#3a2414', 0.3));
  x.fillStyle = gg; x.fillRect(-4, -70, w + 8, 74);
}
function bricks(x, w, h, col, seed) {
  x.strokeStyle = K.rgba(K.shade(col, -0.35), 0.16); x.lineWidth = 1.6;
  for (let r = 0, y = -12; y > -h + 8; r++, y -= 26) {
    x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke();
    for (let u = (r % 2) * 30 + K.rnd(r, seed) * 20; u < w; u += 60 + K.rnd(r * 7 + u, seed) * 10) { x.beginPath(); x.moveTo(u, y); x.lineTo(u, y - 26); x.stroke(); }
  }
}
function paintClouds() {
  const base = K.paintSky({ w: 2160, h: 900, seed: 77, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.25, y1: 0.85, cover: 0.3, col: '#8a8aa8', lit: '#ffb898', litBottom: 0.9, sx: 760, sy: 50, flat: true } });
  return [base, K.tint(base, '#fff4e8', 0.55)];
}
function palmCrown(ctx, x, y, L, sway, col) {
  ctx.fillStyle = col;
  for (let k = 0; k < 9; k++) {
    const a = -Math.PI / 2 + (k / 8 - 0.5) * 3.6 + sway * 0.05, Lk = L * (0.8 + 0.25 * (k % 3) / 2);
    const ex = x + Math.cos(a) * Lk, ey = y + Math.sin(a) * Lk * 0.55 + Lk * 0.3;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + Math.cos(a) * Lk * 0.6, y + Math.sin(a) * Lk * 0.6 - Lk * 0.15, ex, ey);
    ctx.quadraticCurveTo(x + Math.cos(a) * Lk * 0.5, y + Math.sin(a) * Lk * 0.5 + Lk * 0.03, x, y + 4); ctx.fill();
  }
}
function paintFar() {
  const ridge = K.paintRidge({ w: 2600, h: 520, seed: 23, top: 250, amp: 120, cells: 3, oct: 3, stops: [[0, '#9a8a8e'], [0.6, '#8a7c80'], [1, '#7a6e72']], paint: 0.6, rim: { col: '#ffe8cc', a: 0.3, w: 2 } });
  A.ridge = { variants: [K.tint(ridge.c, '#28306a', 0.55), ridge.c], p: 0.08, x0: -1300, y0: -420, tile: true };
  const [c, x] = K.mk(2600, 360);
  for (let i = 0; i < 46; i++) {
    const bx = K.rnd(i, 31) * 2600, bw = 70 + K.rnd(i, 32) * 120, bh = 40 + K.rnd(i, 33) * 70, base = 330 - K.rnd(i, 34) * 30;
    x.fillStyle = K.shade('#c9a884', (K.rnd(i, 35) - 0.5) * 0.12); x.fillRect(bx, base - bh, bw, bh + 40);
    x.fillStyle = K.rgba('#6a4a30', 0.35); x.fillRect(bx + bw * 0.3, base - bh * 0.6, 7, 10);
    x.fillStyle = K.rgba('#ffffff', 0.12); x.fillRect(bx, base - bh, bw, 4);
  }
  for (let i = 0; i < 26; i++) { const px = K.rnd(i, 41) * 2600, py = 250 - K.rnd(i, 42) * 80; x.strokeStyle = '#7a6a50'; x.lineWidth = 5; x.beginPath(); x.moveTo(px, 360); x.quadraticCurveTo(px + 8, (py + 360) / 2, px + 4, py); x.stroke(); palmCrown(x, px + 4, py, 46 + K.rnd(i, 43) * 20, 0, '#7f8a5a'); }
  A.town = { variants: [K.tint(c, '#2a3270', 0.55), c], p: 0.3, x0: -1300, y0: -300, tile: true };
}
function paintGround(seed) {
  const [c, x] = K.mk(2400, 1500);
  const g = x.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, '#d8bf98'); g.addColorStop(0.3, '#cfb58c'); g.addColorStop(1, '#a88c66');
  x.fillStyle = g; x.fillRect(0, 0, 2400, 1500);
  for (let i = 0; i < 900; i++) {
    const cx = K.rnd(i, seed) * 2400, cy = Math.pow(K.rnd(i, seed + 1), 0.9) * 1500, L = (20 + K.rnd(i, seed + 2) * 70) * (0.6 + cy / 900);
    const col = K.shade('#c8ad84', (K.rnd(i, seed + 3) - 0.5) * 0.2);
    for (const ox of [-2400, 0, 2400]) K.dab(x, cx + ox, cy, L, 3 + cy / 300, 0, col, 0.25, i + seed * 99, 3);
  }
  for (let i = 0; i < 1400; i++) {
    const cx = K.rnd(i, seed + 5) * 2400, cy = 10 + Math.pow(K.rnd(i, seed + 6), 0.8) * 1480, r = (1.2 + K.rnd(i, seed + 7) * 3.2) * (0.6 + cy / 900);
    x.fillStyle = K.rgba('#5a4026', 0.22); x.beginPath(); x.ellipse(cx + r * 0.3, cy + r * 0.3, r * 1.3, r * 0.6, 0, 0, K.TAU); x.fill();
    x.fillStyle = K.shade('#b49a7a', (K.rnd(i, seed + 8) - 0.5) * 0.4); x.beginPath(); x.ellipse(cx, cy, r * 1.2, r * 0.7, 0, 0, K.TAU); x.fill();
    x.fillStyle = K.rgba('#fff4dc', 0.3); x.beginPath(); x.ellipse(cx - r * 0.3, cy - r * 0.25, r * 0.5, r * 0.22, 0, 0, K.TAU); x.fill();
  }
  return c;
}
// the mosque's back wall (mud brick); the frond roof covers X > ROOF.X0; the court (open sky) on the left
const MW = { x0: -2400, w: 5200, h: 520, cy: 300 };
const ROOF = { X0: -60, H: 430, T: 120 };
const COLS = { back: [-20, 300, 1000, 1280, 1560], front: [80, 1180, 1720], YB: FB + 26, YF: GY + 190 };
function paintMosqueWall() {
  const { w, h } = MW, pad = 20, top = 40;
  const [c, x] = K.mk((w + 2 * pad) * PS, (h + top + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, (h + top) * PS);
  const col = '#cdb08a', cut = -MW.x0 + ROOF.X0 - 40;
  x.save(); x.beginPath(); x.rect(0, -MW.cy, cut, MW.cy + 4); x.rect(cut, -h, w - cut, h + 4); x.clip();
  const g = x.createLinearGradient(0, -h, 0, 0); g.addColorStop(0, K.shade(col, 0.05)); g.addColorStop(1, K.shade(col, -0.1));
  x.fillStyle = g; x.fillRect(0, -h, w, h + 4);
  wallTex(x, w, h, col, 131); bricks(x, w, h, col, 7);
  x.restore();
  x.fillStyle = K.shade(col, 0.1); x.beginPath(); x.roundRect(-4, -MW.cy - 12, cut + 8, 16, 8); x.fill();
  x.fillStyle = K.rgba('#2a1a10', 0.18); x.fillRect(-4, -MW.cy + 4, cut + 8, 5);
  // the way in through the court wall at world X -1500
  const gx = -MW.x0 - 1500;
  x.save(); x.globalCompositeOperation = 'destination-out'; x.fillRect(gx - 120, -MW.cy - 20, 240, MW.cy + 30); x.restore();
  x.fillStyle = K.shade(col, -0.2); x.fillRect(gx - 128, -MW.cy - 12, 10, MW.cy + 12); x.fillRect(gx + 118, -MW.cy - 12, 10, MW.cy + 12);
  return { c, X0: MW.x0 - pad, Y0: FB - h - top, w: w + 2 * pad, h: h + top + 6 };
}
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H); [LO, LOX] = K.mk(W / 2, H / 2);
  A.clouds = paintClouds();
  paintFar();
  A.court = paintGround(337);
  A.mwall = paintMosqueWall();
}

// ------------------------------------------------------------------ sky, ground, finish
function sky(ctx, cam, t, P, skyT = t) {
  const hz = cam.hy - 40 * cam.z, g = ctx.createLinearGradient(0, hz - 1500, 0, hz + 30);
  g.addColorStop(0, P.top); g.addColorStop(0.45, P.mid); g.addColorStop(0.82, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, Math.max(0, Math.min(H, hz + 260)));
  if (P.stars > 0.01) K.stars(ctx, t, { n: 150, y0: 0, y1: Math.max(10, hz - 260), a: P.stars, seed: 7, ox: -cam.x * 0.01 });
  if (P.glowA > 0.01 && P.sunA < 0.5) K.glow(ctx, P.sunX * W - cam.x * 0.02, hz - 10, 700, P.glowC, P.glowA * 1.6, 'lighter', 0.4);
  if (P.sunA > 0.01) { const sx = P.sunX * W - cam.x * 0.02, sy = hz - P.sunH; K.glow(ctx, sx, sy, 520, P.glowC, 0.3 * P.sunA); K.sun(ctx, sx, sy, 30, P.sunA, { col: '#fff3d6', halo: P.glowC }); }
  const y = hz - 1450, drift = -(skyT * 8 + cam.x * 0.03);
  for (const [i, a] of [[0, 1 - P.cw], [1, P.cw]]) {
    if (a * P.cloudA < 0.01) continue;
    ctx.save(); ctx.globalAlpha = a * P.cloudA;
    const c = A.clouds[i], cw = c.width;
    for (let x = ((drift % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(c, x, y, cw, c.height);
    ctx.restore();
  }
}
function far(ctx, cam, P) {
  const v = { a: 0, b: 1, u: K.clamp(1 - P.stars * 1.25) };
  K.drawLayer(ctx, cam, A.ridge, v);
  K.haze(ctx, cam.hy - 60 * cam.z, 110, P.hazeC, P.hazeA);
  K.drawLayer(ctx, cam, A.town, v);
  K.haze(ctx, cam.hy - 10 * cam.z, 70, P.hazeC, P.hazeA * 0.7);
}
function grade(ctx, P) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.gradeA; ctx.fillStyle = P.grade; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function finish(ctx, cam, t, P) {
  grade(ctx, P);
  if (P.glowA > 0 && P.sunA > 0.3) K.glow(ctx, P.sunX * W, cam.hy - 40 * cam.z - P.sunH * 0.6, 1300, P.glowC, P.glowA, 'lighter', 0.55);
  if (P.dust > 0.02) K.motes(ctx, t, { n: 26, y0: 500, y1: 1700, col: '#ffe8bf', a: P.dust, r: [1.2, 3], rise: 8, seed: 93 });
}
function facadeSprite(ctx, cam, S) {
  const [sx, sy, z] = K.proj(cam, S.X0, S.Y0, 1), w = S.w * z, h = S.h * z;
  if (sx > W || sx + w < 0) return;
  ctx.drawImage(S.c, sx, sy, w, h);
}
function ground(ctx, cam, C, Y0) {
  K.drawLayer(ctx, cam, { variants: [C], p: 1, x0: -1200, y0: Y0, tile: true }, 0);
  const yb = K.proj(cam, 0, Y0, 1)[1];
  const ao = ctx.createLinearGradient(0, yb - 4, 0, yb + 44 * cam.z); ao.addColorStop(0, K.rgba('#2a1608', 0.4)); ao.addColorStop(1, K.rgba('#2a1608', 0));
  ctx.fillStyle = ao; ctx.fillRect(0, yb - 4, W, 48 * cam.z + 4);
}
function palm(ctx, cam, t, X, Y, h, P, ph = 0) {
  const [px, py, z] = K.proj(cam, X, Y, 1), hh = h * z;
  if (px < -400 * z || px > W + 400 * z) return;
  const sway = Math.sin(t * 0.8 + ph) * 0.5 + Math.sin(t * 1.9 + ph) * 0.2;
  const leaf = K.mix('#4f6a3a', P.hazeC, 0.08), leafD = K.shade(leaf, -0.25);
  const tx = px + 18 * z + sway * 6 * z, ty = py - hh;
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = '#7a5a3c'; ctx.lineWidth = 24 * z;
  ctx.beginPath(); ctx.moveTo(px, py); ctx.quadraticCurveTo(px + 30 * z, py - hh * 0.5, tx, ty); ctx.stroke();
  ctx.strokeStyle = K.rgba('#000000', 0.22); ctx.lineWidth = 3 * z;
  for (let k = 1; k < 14; k++) { const u = k / 14, cx = K.lerp(px, tx, u) + Math.sin(u * Math.PI) * 18 * z, cy = K.lerp(py, ty, u); ctx.beginPath(); ctx.moveTo(cx - 11 * z, cy); ctx.lineTo(cx + 11 * z, cy - 5 * z); ctx.stroke(); }
  for (let k = 0; k < 11; k++) {
    const a = -Math.PI / 2 + (k / 10 - 0.5) * 3.6 + sway * 0.05 * (k % 2 ? 1 : -1), L = (160 + 40 * (k % 3)) * z;
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.55 + L * 0.32;
    ctx.fillStyle = k % 2 ? leaf : leafD;
    ctx.beginPath(); ctx.moveTo(tx, ty);
    ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.6, ty + Math.sin(a) * L * 0.6 - L * 0.16, ex, ey);
    ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.5, ty + Math.sin(a) * L * 0.5 + L * 0.03, tx, ty + 4 * z); ctx.fill();
  }
  ctx.fillStyle = '#a0582a';
  for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.arc(tx + (k - 2) * 9 * z, ty + 22 * z + (k % 2) * 8 * z, 7 * z, 0, K.TAU); ctx.fill(); }
  ctx.restore();
}
function flyingDoves(ctx, cam, t, t0, n = 7, y0 = 560) {
  if (t < t0 || t > t0 + 9) return;
  for (let i = 0; i < n; i++) {
    const u = (t - t0 - i * 0.12) / 9; if (u < 0) continue;
    const x = K.lerp(W + 140, -160, u) - i * 36, y = cam.hy - y0 * cam.z - 240 * u - 50 * Math.sin(u * 5 + i) + (i % 3) * 34;
    const f = Math.sin(t * 9 + i * 1.7), w = 15 + (i % 2) * 4;
    ctx.save(); ctx.strokeStyle = 'rgba(70,62,72,0.75)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - w, y - f * 8); ctx.quadraticCurveTo(x - w * 0.4, y - 4 - f * 4, x, y); ctx.quadraticCurveTo(x + w * 0.4, y - 4 - f * 4, x + w, y - f * 8); ctx.stroke(); ctx.restore();
  }
}
function doves(ctx, cam, t, list, X0, n, Yb) {
  for (let i = 0; i < n; i++) {
    const Xi = X0 + i * 95 + 40 * K.rnd(i, 7), Y = Yb + 70 * K.rnd(i, 8);
    list.push({ Y, f: () => {
      const hop = Math.max(0, Math.sin(t * 0.9 + i * 2.1)) ** 16, X = Xi + 30 * Math.sin(t * 0.23 + i);
      const [x, y, z] = K.proj(cam, X, Y, 1), s = 26 * z, f = Math.sin(t * 0.23 + i) > 0 ? 1 : -1;
      if (x < -60 || x > W + 60) return;
      const peck = Math.max(0, Math.sin(t * 3.1 + i * 1.3)) ** 4;
      ctx.save(); ctx.translate(x, y - hop * 10 * z); ctx.scale(f, 1);
      ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), -s * 0.7, hop * 10 * z - s * 0.12, s * 1.4, s * 0.24); ctx.globalAlpha = 1;
      ctx.fillStyle = '#8c8a94'; ctx.beginPath(); ctx.ellipse(0, -s * 0.45, s * 0.55, s * 0.32, -0.15, 0, K.TAU); ctx.fill();
      ctx.fillStyle = '#6a6874'; ctx.beginPath(); ctx.moveTo(-s * 0.45, -s * 0.5); ctx.lineTo(-s * 0.95, -s * 0.42); ctx.lineTo(-s * 0.5, -s * 0.32); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#a4a2ae'; ctx.beginPath(); ctx.ellipse(-s * 0.05, -s * 0.52, s * 0.34, s * 0.16, -0.2, 0, K.TAU); ctx.fill();
      ctx.fillStyle = '#7a7884'; ctx.beginPath(); ctx.arc(s * 0.48, -s * 0.72 + peck * s * 0.42, s * 0.17, 0, K.TAU); ctx.fill();
      ctx.strokeStyle = '#b07050'; ctx.lineWidth = Math.max(1, s * 0.06); ctx.beginPath(); ctx.moveTo(-s * 0.05, -s * 0.18); ctx.lineTo(-s * 0.05, 0); ctx.moveTo(s * 0.12, -s * 0.18); ctx.lineTo(s * 0.14, 0); ctx.stroke();
      ctx.restore();
    } });
  }
}

// ------------------------------------------------------------------ the mosque set
// o: {inside, lift, dof (soft people except o.sharp), sharp: [who], flyAt, skyT, noDoves}
function mosqueSet(ctx, cam, t, P, actors, o = {}) {
  sky(ctx, cam, t, P, o.skyT ?? t);
  far(ctx, cam, P);
  const list = [];
  list.push({ Y: FB - 2, f: () => facadeSprite(ctx, cam, A.mwall) });
  for (const [X, h, ph] of [[-1150, 620, 0], [-1900, 680, 1.1], [-700, 560, 2.4]]) list.push({ Y: FB - 30, f: () => palm(ctx, cam, t, X, FB - 40, h, P, ph) });
  ground(ctx, cam, A.court, FB - 4);
  const roofEdge = K.proj(cam, ROOF.X0, 0, 1)[0];
  const shadeA = 0.42 + 0.22 * K.clamp(P.stars * 1.4);
  list.push({ Y: FB - 1.5, f: () => shadeBox(ctx, cam, roofEdge, shadeA, P) });
  list.push({ Y: FB - 1.2, f: () => { mat(ctx, cam, FB + 40, FB + 110); mat(ctx, cam, GY - 20, GY + 60); mat(ctx, cam, GY + 75, GY + 150); } });
  for (const X of COLS.back) list.push({ Y: COLS.YB, f: () => trunk(ctx, cam, X, COLS.YB, P, 0.75, o.lift || 0) });
  const out = {};
  if (!o.noDoves && P.stars < 0.3) doves(ctx, cam, t, list, -1250, 5, GY + 70);
  const softQ = [];
  for (const a of actors) {
    const sh = K.clamp((a.X - ROOF.X0 + 60) / 160);
    const blur = o.dof && !(o.sharp || []).includes(a.who);
    list.push({ Y: a.Y, f: () => {
      if (blur) soft(ctx, o.dofQ || 0.42, (c) => { man(c, cam, a, P, { shade: sh }); if (a.draw) a.draw(c, cam, a, P); }, o.dim || 0);
      else {
        if (o.dof && o.keyOn) { const [x, y, z] = K.proj(cam, a.X, a.Y, 1); K.glow(ctx, x + 40 * z, y - 230 * z, 260 * z, '#ffe2b4', 0.22, 'lighter', 0.9); }
        man(ctx, cam, a, P, { shade: sh * (o.keyOn ? 0.55 : 1) }); if (a.draw) a.draw(ctx, cam, a, P);
      }
      out[a.who] = a;
    } });
  }
  for (const p of o.props || []) list.push(p);
  for (const X of COLS.front) list.push({ Y: COLS.YF, f: () => trunk(ctx, cam, X, COLS.YF, P, 1, o.lift || 0) });
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  if (P.sunA > 0.3) dapples(ctx, cam, t, P, roofEdge);
  roof(ctx, cam, t, P, !!o.inside, o.lift || 0);
  finish(ctx, cam, t, P);
  for (const f of o.flyAt || []) flyingDoves(ctx, cam, t, f, 7, 640);
  return out;
}
function mat(ctx, cam, Y0, Y1) {
  const z = cam.z, [xa, ya] = K.proj(cam, ROOF.X0 + 90, Y0, 1), [xb, yb] = K.proj(cam, 2200, Y1, 1);
  if (xa > W) return;
  ctx.save(); ctx.globalAlpha = 0.85;
  ctx.fillStyle = '#9a7a46'; ctx.fillRect(xa, ya, xb - xa, yb - ya);
  ctx.strokeStyle = K.rgba('#6a4e2a', 0.45); ctx.lineWidth = Math.max(1, 1.4 * z);
  for (let k = 1; k < 7; k++) { const yy = K.lerp(ya, yb, k / 7); ctx.beginPath(); ctx.moveTo(xa, yy); ctx.lineTo(xb, yy); ctx.stroke(); }
  ctx.strokeStyle = K.rgba('#5a3a20', 0.6); ctx.lineWidth = Math.max(1, 3 * z); ctx.strokeRect(xa + 3 * z, ya + 2 * z, xb - xa - 6 * z, yb - ya - 4 * z);
  ctx.restore();
}
function shadeBox(ctx, cam, x0, a) {
  const yTop = K.proj(cam, 0, FB, 1)[1] - (ROOF.H + 30) * cam.z;
  const g = ctx.createLinearGradient(x0 - 50 * cam.z, 0, x0 + 90 * cam.z, 0);
  g.addColorStop(0, 'rgba(34,22,20,0)'); g.addColorStop(1, `rgba(34,22,20,${a})`);
  ctx.save(); ctx.fillStyle = g; ctx.fillRect(x0 - 50 * cam.z, yTop, W - x0 + 60 * cam.z + 4000, H - yTop); ctx.restore();
}
function trunk(ctx, cam, X, Y, P, k = 1, lift = 0) {
  const [x, y, z] = K.proj(cam, X, Y, 1), top = K.proj(cam, 0, GY, 1)[1] - (ROOF.H + 60 + lift) * cam.z;
  const w = 30 * z * (0.8 + 0.2 * k);
  if (x < -w * 2 || x > W + w * 2) return;
  const g = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0);
  const lit = X < ROOF.X0 + 40 ? 1 : 0.4;
  g.addColorStop(0, K.shade('#6a4a30', -0.25)); g.addColorStop(0.35, K.shade('#8a6442', 0.06 * lit)); g.addColorStop(1, K.shade('#5a3e28', -0.2));
  ctx.fillStyle = g; ctx.fillRect(x - w / 2, top, w, y - top);
  ctx.strokeStyle = K.rgba('#2a1a10', 0.35); ctx.lineWidth = Math.max(1, 2.2 * z);
  for (let yy = y - 14 * z; yy > top; yy -= 22 * z) { ctx.beginPath(); ctx.moveTo(x - w / 2, yy); ctx.lineTo(x + w / 2, yy - 6 * z); ctx.stroke(); }
  ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), x - w * 1.4, y - 8 * z, w * 2.8, 16 * z); ctx.restore();
}
function roof(ctx, cam, t, P, inside = false, lift = 0) {
  const z = cam.z, x0 = K.proj(cam, ROOF.X0, 0, 1)[0] - 30 * z, yb = K.proj(cam, 0, GY, 1)[1] - (ROOF.H + lift) * z, yt = yb - ROOF.T * z;
  if (x0 > W) return;
  ctx.save();
  if (inside) {
    const ug = ctx.createLinearGradient(0, 0, 0, yt); ug.addColorStop(0, '#24170e'); ug.addColorStop(1, '#3a2716');
    ctx.fillStyle = ug; ctx.fillRect(x0, -10, W - x0 + 10, yt + 12);
    for (let k = 0; k < 5; k++) { const y = yt - (k + 0.6) * 90 * z * (1 + k * 0.25); if (y < -40) break; ctx.fillStyle = K.rgba('#5e4228', 0.35); ctx.fillRect(x0, y - 7 * z, W - x0 + 10, 14 * z); ctx.fillStyle = K.rgba('#000000', 0.18); ctx.fillRect(x0, y + 6 * z, W - x0 + 10, 3 * z); }
  } else {
    ctx.fillStyle = '#8a7048'; ctx.fillRect(x0, yt - 22 * z, W - x0 + 10, 24 * z);
  }
  const bg = ctx.createLinearGradient(0, yt, 0, yb); bg.addColorStop(0, '#5a3e26'); bg.addColorStop(1, '#2e1e12');
  ctx.fillStyle = bg; ctx.fillRect(x0, yt, W - x0 + 10, yb - yt);
  for (let X = ROOF.X0; ; X += 70) {
    const x = K.proj(cam, X, 0, 1)[0]; if (x > W + 40) break;
    ctx.fillStyle = '#7a5434'; ctx.beginPath(); ctx.ellipse(x, yt + 30 * z, 15 * z, 15 * z, 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = K.rgba('#2a1a10', 0.45); ctx.beginPath(); ctx.ellipse(x + 3 * z, yt + 33 * z, 8 * z, 8 * z, 0, 0, K.TAU); ctx.fill();
  }
  ctx.fillStyle = '#5a4a2a';
  ctx.beginPath(); ctx.moveTo(x0, yb - 30 * z);
  for (let X = ROOF.X0 - 40, i = 0; ; X += 14, i++) {
    const x = K.proj(cam, X, 0, 1)[0]; if (x > W + 30) { ctx.lineTo(x, yb - 30 * z); break; }
    const L = (18 + 26 * K.rnd(i, 5)) * z, sw = Math.sin(t * 1.3 + i * 0.7) * 3 * z;
    ctx.lineTo(x + sw, yb + L); ctx.lineTo(x + 7 * z, yb - 4 * z);
  }
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.rgba('#ffe4b0', 0.16 * (1 - P.stars)); ctx.fillRect(x0, yt, W - x0 + 10, 4 * z);
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 40; i++) {
    const X = ROOF.X0 + 40 + K.rnd(i, 61) * 1700, x = K.proj(cam, X, 0, 1)[0]; if (x < x0 || x > W) continue;
    const y = inside ? K.lerp(Math.max(-10, yt - 900 * z), yt, K.rnd(i, 62)) : K.lerp(yt - 18 * z, yb - 8 * z, K.rnd(i, 62)), r = (2 + 4 * K.rnd(i, 63)) * z;
    ctx.fillStyle = K.rgba(P.stars > 0.3 ? '#b8c4ff' : '#fff0c8', (0.25 + 0.2 * Math.sin(t * 0.7 + i)) * (1 - 0.6 * P.stars)); ctx.beginPath(); ctx.ellipse(x, y, r * 1.8, r, 0, 0, K.TAU); ctx.fill();
  }
  ctx.restore();
}
function dapples(ctx, cam, t, P, roofEdge) {
  const z = cam.z, slope = P.dir > 0 ? -0.35 : 0.35;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 16; i++) {
    const X = ROOF.X0 + 120 + K.rnd(i, 71) * 1600 + 20 * Math.sin(t * 0.2 + i), Y = FB + 40 + K.rnd(i, 72) * 360;
    const [x, y] = K.proj(cam, X, Y, 1); if (x < roofEdge + 30 * z || x > W + 100) continue;
    const r = (16 + 22 * K.rnd(i, 73)) * z, a = 0.16 + 0.08 * Math.sin(t * 0.9 + i * 1.7);
    ctx.globalAlpha = Math.min(1, a * 3); ctx.drawImage(K.glowSprite('#ffe2a8'), x - r * 1.6, y - r * 0.45, r * 3.2, r * 0.9); ctx.globalAlpha = 1;
    if (i % 3 === 0) {
      const yt = K.proj(cam, 0, GY, 1)[1] - ROOF.H * z, sx = x + slope * (y - yt);
      const g = ctx.createLinearGradient(0, yt, 0, y); g.addColorStop(0, `rgba(255,232,180,${0.1 * a / 0.2})`); g.addColorStop(1, 'rgba(255,232,180,0.0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(sx - r * 0.4, yt); ctx.lineTo(sx + r * 0.4, yt); ctx.lineTo(x + r, y); ctx.lineTo(x - r, y); ctx.closePath(); ctx.fill();
    }
  }
  ctx.restore();
}

// ------------------------------------------------------------------ props
// his cloth bundle (tied, with a knot) on the mat beside him
function bundleProp(ctx, cam, X, Y, P, sc = 1) {
  const [x, y, z] = K.proj(cam, X, Y, 1), r = 30 * z * sc;
  if (x < -100 || x > W + 100) return;
  ctx.save(); ctx.globalAlpha = 0.45; ctx.drawImage(K.glowSprite('#000000'), x - r * 1.5, y - r * 0.25, r * 3, r * 0.5); ctx.restore();
  const g = ctx.createLinearGradient(x - r, y - r * 1.6, x + r, y); g.addColorStop(0, K.shade(BUNDLE, 0.12)); g.addColorStop(1, K.shade(BUNDLE, -0.22));
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y - r * 0.75, r * 1.25, r * 0.8, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.rgba('#3a2a16', 0.45); ctx.lineWidth = Math.max(1, 2 * z);
  ctx.beginPath(); ctx.moveTo(x - r * 0.9, y - r * 0.9); ctx.quadraticCurveTo(x, y - r * 0.5, x + r * 0.9, y - r * 1.0); ctx.stroke();
  ctx.fillStyle = K.shade(BUNDLE, -0.3); ctx.beginPath(); ctx.ellipse(x + r * 0.1, y - r * 1.5, r * 0.35, r * 0.25, 0.3, 0, K.TAU); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x + r * 0.1, y - r * 1.55); ctx.quadraticCurveTo(x + r * 0.6, y - r * 2.0, x + r * 0.7, y - r * 1.6); ctx.quadraticCurveTo(x + r * 0.4, y - r * 1.55, x + r * 0.1, y - r * 1.45); ctx.fill();
}
// his staff lying on the mat (during the prayer)
function staffLying(ctx, cam, X, Y) {
  const [x0, y0, z] = K.proj(cam, X - 120, Y, 1), [x1, y1] = K.proj(cam, X + 110, Y - 6, 1);
  if (x1 < -20 || x0 > W + 20) return;
  ctx.save(); ctx.strokeStyle = K.rgba('#000000', 0.25); ctx.lineWidth = 9 * z; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x0 + 3 * z, y0 + 3 * z); ctx.lineTo(x1 + 3 * z, y1 + 3 * z); ctx.stroke();
  ctx.strokeStyle = STAFF; ctx.lineWidth = 6.5 * z; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
  ctx.strokeStyle = K.shade(STAFF, -0.3); ctx.lineWidth = 8 * z; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(x0 - 12 * z, y0 - 10 * z, x0 - 4 * z, y0 - 20 * z); ctx.stroke();
  ctx.restore();
}
// the old man's staff held upright while he sits (near hand; its foot on the mat in front of him)
function staffHeld(ctx, a, lean = 0) {
  const h = handScr(a, 1), s = a.s, f = Math.sign(a.facing) || 1;
  const bot = [a.sx + f * (0.3 + lean) * s, a.sy - 0.005 * s], dx = bot[0] - h[0], dy = bot[1] - h[1], L = Math.hypot(dx, dy) || 1;
  const top = [h[0] - (dx / L) * 0.34 * s, h[1] - (dy / L) * 0.34 * s];
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = STAFF; ctx.lineWidth = Math.max(2, s * 0.022);
  ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(bot[0], bot[1]); ctx.stroke();
  ctx.strokeStyle = K.rgba('#ffe0b0', 0.25); ctx.lineWidth = Math.max(1, s * 0.006);
  ctx.beginPath(); ctx.moveTo(top[0] - f * s * 0.006, top[1]); ctx.lineTo(bot[0] - f * s * 0.006, bot[1]); ctx.stroke();
  ctx.restore();
}

// ------------------------------------------------------------------ the people (by time)
// in prayer (standing, hands folded on the chest; a bow at 8.6–10.0 in the wide dawn shot)
function prayPose(fold, ruku, tb, extra = {}) {
  let hf = mixP(REST[0], CHEST[0], fold), hn = mixP(REST[1], CHEST[1], fold);
  hf = mixP(hf, [0.1, -0.3], ruku); hn = mixP(hn, [0.12, -0.31], ruku);
  return K.standPose({ lean: 1.2 * ruku + (extra.lean || 0) * (1 - ruku), hands: [hf, hn], headTilt: 0.1 * ruku + 0.06 * fold * (1 - ruku) + (extra.head || 0) + breathe(tb) });
}
function prayMan(t, r, j, o = {}) {
  const p = rowPos(r, j), i = r * ROW.m + j, d = 0.03 * ((i * 7) % 5);
  const who = WHO[`${r}_${j}`] || `R${r}${j}`;
  const a = { who, X: p.X, Y: p.Y, sc: p.sc, facing: 1, look: LK[who] || ROWLOOKS[(i * 3 + r) % ROWLOOKS.length] };
  const ruku = o.noBow ? 0 : io(t, 8.6 + d, 9.0 + d) * (1 - io(t, 9.7 + d, 10.1 + d));
  let extra = {};
  // the old man: bent a little, his weight shifts from foot to foot; the sick man: head low, heavy breath
  if (who === 'O') extra = { lean: 0.08 + 0.025 * Math.sin(t * 0.9), head: 0.04 };
  if (who === 'S') extra = { lean: 0.05 + 0.012 * Math.sin(t * 2.2), head: 0.1 + 0.02 * Math.sin(t * 2.2 + 0.6) };
  a.pose = prayPose(1, ruku, t + i, extra);
  return a;
}
function prayRows(t, o = {}) {
  const out = [];
  for (let r = 0; r < ROW.n; r++) for (let j = 0; j < ROW.m; j++) out.push(o.join && r === 0 && j === 0 && t < 6.0 ? joinerN(t) : prayMan(t, r, j, o));
  return out;
}
// the cover / hook: the working man comes late across the court (HadeethEnc: «يتأخر عن صلاة الجماعة أحيانا»), sets his
// bundle down on the mat, takes his place in the last row: hands to the ears, then folded
const EARS = [[0.05, -0.9], [0.08, -0.9]];
function joinerN(t) {
  const a = { who: 'N', X: PN.X, Y: PN.Y, sc: 1, facing: 1, look: { ...LK.N, bundle: t < BUNDLE_T ? BUNDLE : null } };
  if (t < 3.7) { a.X = K.lerp(-230, PN.X, K.prog(t, 0, 3.7) * 0.8 + io(t, 0, 3.7) * 0.2); a.pose = K.walkPose((a.X + 230) / MH, { lean: 0.08, stride: 0.66 }); return a; }
  const down = pulse(t, 3.8, 4.15, 4.4, 4.75), tk = pulse(t, 4.9, 5.2, 5.4, 5.7), fold = io(t, 5.4, 5.8);
  let hf = mixP(REST[0], EARS[0], tk), hn = mixP(mixP(REST[1], [-0.12, -0.2], down), EARS[1], tk);
  hf = mixP(hf, CHEST[0], fold * (1 - tk)); hn = mixP(hn, CHEST[1], fold * (1 - tk));
  a.pose = K.standPose({ lean: 0.3 * down, hands: [hf, hn], headTilt: 0.1 * down - 0.04 * tk + 0.06 * fold + breathe(t) });
  return a;
}
const BUNDLE_T = 4.3;
// seated gathering (after the prayer); the heads lower during the admonition
function sitMan(t, r, j) {
  const p = rowPos(r, j), i = r * ROW.m + j, d = 0.15 * ((i * 7) % 5);
  const who = WHO[`${r}_${j}`] || `R${r}${j}`;
  const a = { who, X: p.X - 30, Y: p.Y, sc: p.sc, facing: 1, look: LK[who] || ROWLOOKS[(i * 3 + r) % ROWLOOKS.length] };
  const low = io(t, 23.2 + d, 24.6 + d) * (1 - 0.4 * io(t, 34.0, 36.0));
  a.pose = K.sitPose({ lean: 0.03 + 0.04 * low, hands: LAP, headTilt: 0.04 + 0.16 * low + 0.02 * Math.sin(t * 0.5 + i) + breathe(t, i) });
  if (who === 'S') sickSit(t, a, low);
  if (who === 'O') oldSit(t, a, low);
  if (who === 'N') needSit(t, a, low);
  return a;
}
// the sick man: wrapped in his cloak, a hand on his chest; a slow heavy breath; a small cough (40.6)
function sickSit(t, a, low) {
  const br = Math.sin(t * 2.0), cough = pulse(t, 40.5, 40.62, 40.75, 41.1) + 0.6 * pulse(t, 40.85, 40.95, 41.05, 41.4);
  const chest = io(t, 39.9, 40.3);
  const mouth = pulse(t, 40.35, 40.5, 41.2, 41.5);
  const hn = mixP(mixP([0.13, -0.3], [0.07, -0.44], 0.4 + 0.6 * chest), [0.07, -0.56], mouth), hf = [0.14, -0.28];
  a.pose = K.sitPose({ lean: 0.09 + 0.015 * br + 0.12 * cough + 0.03 * low, hands: [hf, hn], headTilt: 0.16 + 0.1 * low + 0.03 * br + 0.12 * cough });
}
// the old man: bent, both hands on his staff; he shifts his weight onto it (43.5–45.0)
function oldSit(t, a, low) {
  const shift = pulse(t, 43.4, 44.0, 44.8, 45.5), tremble = 0.004 * Math.sin(t * 9);
  const hn = mixP([0.24, -0.42], [0.26, -0.5], shift), hf = mixP([0.22, -0.36], [0.25, -0.44], shift);
  a.pose = K.sitPose({ lean: 0.14 + 0.1 * shift + tremble + 0.02 * low, hands: [hf, hn], headTilt: 0.12 + 0.08 * low - 0.06 * shift });
  a.draw = (ctx, cam, m) => staffHeld(ctx, m, 0.02 * shift);
}
// the working man: his bundle beside him; he lays his hand on it (46.6) and glances to the bright court (47.6)
function needSit(t, a, low) {
  const touch = io(t, 46.5, 47.0) * (1 - io(t, 48.6, 49.2)), glance = pulse(t, 47.5, 47.85, 48.4, 48.8);
  const hf = mixP(LAP[0], [-0.16, -0.12], touch);
  a.pose = K.sitPose({ lean: 0.03 + 0.04 * low - 0.06 * touch, hands: [hf, LAP[1]], headTilt: 0.04 + 0.14 * low - 0.2 * glance });
}
function sitRows(t, o = {}) {
  const out = [];
  for (let r = 0; r < ROW.n; r++) for (let j = 0; j < ROW.m; j++) {
    if (r === 0 && j === 0 && o.noN) continue;
    out.push(sitMan(t, r, j));
  }
  return out;
}
// the working man in the court: comes in (12.4–14.7), stops, raises his open hand to speak; speaks on (close, 16.4–19);
// then (22.9–24.6) he walks to his place and sits down (24.6–25.1)
const NSTOP = -330;
function workerCourt(t) {
  const a = { who: 'N', X: NSTOP, Y: GY + 128, facing: 1, look: { ...LK.N, bundle: BUNDLE }, sc: 1 };
  if (t < 14.7) {
    a.X = K.lerp(-1150, NSTOP, K.prog(t, 12.0, 14.7) * 0.85 + io(t, 12.0, 14.7) * 0.15);
    a.pose = K.walkPose((a.X + 1150) / MH, { lean: 0.06 });
    return a;
  }
  if (t < 22.9) {
    const raise = io(t, 14.85, 15.25) * (1 - io(t, 16.2, 16.6));
    const palm = pulse(t, 16.6, 16.95, 17.6, 17.9), shake = 0.1 * Math.sin((t - 17.0) * 2 * Math.PI * 1.6) * pulse(t, 16.95, 17.1, 17.6, 17.8);
    const chest = pulse(t, 17.9, 18.2, 18.7, 19.0), neck = pulse(t, 19.0, 19.3, 21.6, 22.0);
    let hn = mixP(REST[1], [0.26, -0.82], raise);
    hn = mixP(hn, [0.3, -0.62], palm); hn = mixP(hn, [0.08, -0.66], chest);
    const hf = mixP(REST[0], [-0.03, -0.9], neck);
    a.facing = 1 + shake;
    a.pose = K.standPose({ lean: 0.03 + 0.03 * chest, hands: [hf, hn], headTilt: -0.03 * raise + 0.08 * chest + 0.1 * neck + breathe(t) });
    return a;
  }
  const X1 = PN.X - 30;
  if (t < 24.6) { a.X = K.lerp(NSTOP, X1, io(t, 22.9, 24.6)); a.Y = K.lerp(GY + 128, PN.Y, io(t, 22.9, 24.6)); a.pose = K.walkPose((a.X - NSTOP) / MH, { lean: 0.05 }); return a; }
  a.X = X1; a.Y = PN.Y; a.pose = K.standPose({ hands: REST, headTilt: 0.06 });
  a.alpha = 1 - io(t, 24.6, 25.1);
  return a;
}
// the three walk out across the court, to the left (50.0 on); the others sit on
function leaving(t) {
  const d = Math.max(0, t - 50.0);
  const N = { who: 'N', X: PN.X - 30 - 150 * d, Y: PN.Y + 10, facing: -1, look: { ...LK.N, bundle: BUNDLE }, sc: 1 };
  const S = { who: 'S', X: PS_.X - 30 - 112 * Math.max(0, t - 50.6), Y: PS_.Y + 20, facing: -1, look: LK.S, sc: 1 };
  const O = { who: 'O', X: PO.X - 30 - 92 * Math.max(0, t - 50.3), Y: PO.Y + 34, facing: -1, look: { ...LK.O, staff: STAFF }, sc: 1 };
  N.pose = t < 50.0 ? K.standPose({ hands: REST }) : K.walkPose((PN.X - N.X) / MH, { lean: 0.06 });
  S.pose = t < 50.6 ? K.standPose({ hands: [REST[0], [0.08, -0.6]], headTilt: 0.12 }) : K.walkPose((PS_.X - S.X) / MH, { lean: 0.08, stride: 0.5 });
  if (t >= 50.6) { S.pose.hands[1] = [0.08, -0.6]; S.pose.headTilt += 0.1; }
  O.pose = t < 50.3 ? K.standPose({ lean: 0.12, hands: [REST[0], [0.15, -0.53]], headTilt: 0.08 }) : K.walkPose((PO.X - O.X) / MH, { lean: 0.14, stride: 0.46, staff: true });
  if (t >= 50.3) O.pose.headTilt += 0.06;
  return [N, S, O];
}
function sitOthers(t) { return sitRows(t).filter((a) => !['N', 'S', 'O'].includes(a.who)); }
// the props that lie on the mat: the bundle beside the working man, the staff beside the old man (prayer)
function propsPray(ctx, cam, P, t = 99) {
  return [...(t >= BUNDLE_T ? [{ Y: PN.Y + 4, f: () => bundleProp(ctx, cam, PN.X - 95, PN.Y + 4, P) }] : []), { Y: PO.Y + 30, f: () => staffLying(ctx, cam, PO.X - 30, PO.Y + 30) }];
}
function propsSit(ctx, cam, P, withBundle = true) {
  return withBundle ? [{ Y: PN.Y + 4, f: () => bundleProp(ctx, cam, PN.X - 140, PN.Y + 6, P) }] : [];
}

// ------------------------------------------------------------------ the shots
const anchorAbove = (a, dy = 30) => (a && a.s ? [a.sx, Math.max(330, a.sy - a.s * 1.06 - dy)] : null);
const TOPC = [W / 2, 400];
// cover: dawn; the back rows stand in prayer under the frond roof (the three in the nearest places); stars above
function S0(ctx, t) {
  const cam = cl(kf(t, [[0, 190], [6.4, 330]]), kf(t, [[0, 1.0], [6.4, 1.2]]), kf(t, [[0, 1590], [6.4, 1560]]));
  const P = todAt(t);
  mosqueSet(ctx, cam, t, P, prayRows(t, { noBow: true, join: true }), { props: propsPray(ctx, cam, P, t), noDoves: true });
}
// wide: the mosque from the court at dawn; stars fade over the town; the rows bow; the camera cranes down
function S1(ctx, t) {
  const u = io(t, 6.4, 12.4);
  const cam = cl(K.lerp(260, 380, u), K.lerp(0.6, 0.74, u), K.lerp(1500, 1580, u));
  const P = todAt(t);
  mosqueSet(ctx, cam, t, P, prayRows(t), { props: propsPray(ctx, cam, P), noDoves: true });
  ANCH.nar = TOPC;
}
// morning, the court: the working man comes in and stops; he raises his open hand to speak (to the right, off frame)
function S2(ctx, t) {
  const cam = cl(kf(t, [[12.4, -760], [14.7, -470], [16.4, -440]]), kf(t, [[12.4, 1.2], [16.4, 1.42]]), kf(t, [[12.4, 1640], [16.4, 1660]]));
  const P = todAt(t), wk = workerCourt(t);
  const out = mosqueSet(ctx, cam, t, P, [wk, ...sitRows(t, { noN: true })], { props: propsSit(ctx, cam, P, false), dof: true, sharp: ['N'] });
  ANCH.man = anchorAbove(out.N, 40);
}
// close on him as he speaks (palm, shake of the head, a hand to his chest)
function S3a(ctx, t) {
  const cam = cl(kf(t, [[16.4, NSTOP + 40], [19.0, NSTOP + 52]]), kf(t, [[16.4, 2.7], [19.0, 2.85]]), kf(t, [[16.4, 1960], [19.0, 1980]]), GY + 128);
  const P = todAt(t);
  mosqueSet(ctx, cam, t, P, [workerCourt(t), ...sitRows(t, { noN: true })], { dof: true, sharp: ['N'], inside: false, lift: 80 });
  ANCH.late = TOPC;
}
// time-lapse of the long dawn prayer: the back rows stand while the sky above the roof goes from night to first light
function S3b(ctx, t) {
  const u = K.prog(t, 19.0, 22.6);
  const P = K.palAt(u, [[0, TOD.dawn], [1, TOD.first]]);
  const cam = cl(kf(t, [[19.0, 300], [22.6, 340]]), kf(t, [[19.0, 1.55], [22.6, 1.6]]), 1480);
  const ts = 2 + u * 30;    // the men's tiny movements run fast too (time-lapse)
  mosqueSet(ctx, cam, ts, P, prayRows(ts, { noBow: true }), { props: propsPray(ctx, cam, P), noDoves: true, skyT: u * 260 });
  ANCH.late = TOPC;
}
// the gathering sits under the roof (all face right); the working man walks to his place and sits; heads lower
function S4a(ctx, t) {
  const cam = cl(kf(t, [[22.6, 160], [26.8, 300]]), kf(t, [[22.6, 1.02], [26.8, 1.14]]), kf(t, [[22.6, 1600], [26.8, 1610]]));
  const P = todAt(t), seated = t >= 24.6;
  const acts = [...sitRows(t, { noN: !seated })];
  if (t < 25.1) acts.push(workerCourt(t));
  if (seated && t < 25.1) { const n = acts.find((a) => a.who === 'N'); if (n) n.alpha = io(t, 24.6, 25.1); }
  mosqueSet(ctx, cam, t, P, acts, { props: propsSit(ctx, cam, P, true) });
  ANCH.angry = TOPC;
}
// medium, travelling along the seated men: lowered heads, stillness
function S4b(ctx, t) {
  const cam = cl(kf(t, [[26.8, 600], [31.4, 450]]), kf(t, [[26.8, 1.8], [31.4, 1.9]]), kf(t, [[26.8, 1500], [31.4, 1490]]));
  const P = todAt(t);
  mosqueSet(ctx, cam, t, P, sitRows(t), { props: propsSit(ctx, cam, P, true), lift: 40 });
  ANCH.angry = TOPC;
}
// wide: the whole gathering listening; the camera pushes in from the court
function S5(ctx, t) {
  const cam = cl(kf(t, [[31.4, 220], [35.6, 330]]), kf(t, [[31.4, 0.82], [35.6, 0.98]]), kf(t, [[31.4, 1640], [35.6, 1620]]));
  const P = todAt(t);
  mosqueSet(ctx, cam, t, P, sitRows(t), { props: propsSit(ctx, cam, P, true) });
  ANCH.people = TOPC;
}
// travelling along the near seated men, from the court edge to the sick man
function S6(ctx, t) {
  const cam = cl(kf(t, [[35.6, 60], [39.6, 380]]), kf(t, [[35.6, 1.7], [39.6, 1.85]]), kf(t, [[35.6, 1530], [39.6, 1500]]));
  const P = todAt(t);
  mosqueSet(ctx, cam, t, P, sitRows(t), { props: propsSit(ctx, cam, P, true), lift: 40 });
  ANCH.light = TOPC;
}
// close: the sick man (hand on his chest, heavy breath, a small cough)
function S7(ctx, t) {
  const cam = cl(kf(t, [[39.6, PS_.X - 10], [43.0, PS_.X]]), kf(t, [[39.6, 3.2], [43.0, 3.38]]), kf(t, [[39.6, 1790], [43.0, 1800]]), PS_.Y);
  const P = todAt(t);
  mosqueSet(ctx, cam, t, P, sitRows(t), { props: propsSit(ctx, cam, P, true), dof: true, sharp: ['S'], inside: true, lift: 60, dofQ: 0.2, keyOn: true, dim: 0.32 });
  ANCH.sick = TOPC;
}
// close: the old man shifts his weight onto his staff
function S8(ctx, t) {
  const cam = cl(kf(t, [[43.0, PO.X + 10], [46.0, PO.X + 2]]), kf(t, [[43.0, 3.1], [46.0, 3.28]]), kf(t, [[43.0, 1790], [46.0, 1800]]), PO.Y);
  const P = todAt(t);
  mosqueSet(ctx, cam, t, P, sitRows(t), { props: propsSit(ctx, cam, P, true), dof: true, sharp: ['O'], inside: true, lift: 60, dofQ: 0.2, keyOn: true, dim: 0.32 });
  ANCH.weak = TOPC;
}
// close: the working man lays his hand on his bundle, glances to the bright court
function S9(ctx, t) {
  const cam = cl(kf(t, [[46.0, PN.X - 90], [49.4, PN.X - 80]]), kf(t, [[46.0, 3.0], [49.4, 3.15]]), kf(t, [[46.0, 1800], [49.4, 1810]]), PN.Y);
  const P = todAt(t);
  mosqueSet(ctx, cam, t, P, sitRows(t), { props: propsSit(ctx, cam, P, true), dof: true, sharp: ['N'], inside: true, lift: 60, dofQ: 0.2, keyOn: true, dim: 0.32 });
  ANCH.need = TOPC;
}
// golden morning: the three walk out across the court (the old man with his staff); doves fly; the pages come over it
function S10(ctx, t) {
  const u = io(t, 49.4, 60), v = K.prog(t, 60, 69);
  const cam = cl(K.lerp(260, -260, u) - 30 * v, K.lerp(1.2, 0.84, u) - 0.03 * v, K.lerp(1740, 1800, u));
  const P = todAt(t);
  mosqueSet(ctx, cam, t, P, [...sitOthers(t), ...leaving(t)], { flyAt: [52.5, 61.0] });
}
const SHOTS = [[0, S0, 0], [6.4, S1, 0.9], [12.4, S2, 0.6], [16.4, S3a, 0], [19.0, S3b, 0.5], [22.6, S4a, 0.6], [26.8, S4b, 0],
  [31.4, S5, 0.6], [35.6, S6, 0], [39.6, S7, 0], [43.0, S8, 0], [46.0, S9, 0], [49.4, S10, 0.8]];
function draw(ctx, t) {
  for (const k in ANCH) delete ANCH[k];
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][0]) i--;
  const nb = SHOTS[i + 1], pb = SHOTS[i];
  if (nb && nb[2] > 0 && t > nb[0] - nb[2] / 2) return dissolve(ctx, t, pb[1], nb[1], K.prog(t, nb[0] - nb[2] / 2, nb[0] + nb[2] / 2));
  if (i > 0 && pb[2] > 0 && t < pb[0] + pb[2] / 2) return dissolve(ctx, t, SHOTS[i - 1][1], pb[1], K.prog(t, pb[0] - pb[2] / 2, pb[0] + pb[2] / 2));
  pb[1](ctx, t);
}
function dissolve(ctx, t, Af, Bf, u) {
  Af(ctx, t);
  const keep = { ...ANCH };
  BUFX.setTransform(1, 0, 0, 1, 0, 0); BUFX.globalAlpha = 1; BUFX.globalCompositeOperation = 'source-over';
  BUFX.clearRect(0, 0, W, H);
  Bf(BUFX, t);
  ctx.save(); ctx.globalAlpha = K.ease.inOutSine(u); ctx.drawImage(BUF, 0, 0); ctx.restore();
  if (u < 0.5) Object.assign(ANCH, keep);
}
function labelAt(key) { return ANCH[key] || null; }

export default {
  style: 'story_prayer', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 880 }, hookBias: 0.04,
  endRegion: { top: 220, bottom: 1130 }, endBias: 0.2,
  scrim: 0.38, vignette: 0.45, grain: 0.045,
};
