// h3051 «عليك بالصعيد، فإنه يكفيك» (‘Imran ibn Husayn, al-Bukhari & Muslim) : STORY EPISODE (a narrated event, a short film).
// The hadith: the Messenger of Allah ﷺ «رأى رجلًا مُعتزلًا، لم يُصَلِّ في القوم، فقال: (يا فلان، ما منعك أن تصلي في القوم؟) فقال: يا رسول
// الله أصابتني جنابةٌ، ولا مَاءَ، فقال: (عليك بالصَّعِيدِ، فإنه يَكْفِيَكَ)». HadeethEnc: «صلى النبي ﷺ بالصحابة صلاة الصبح، فلما فرغ من
// صلاته رأى رجلا لم يصل معهم … لم يعنفه … ولا ماء عنده»; «معتزلًا: منفردا عن القوم، متنحيا عنهم»; «الصعيد: وجه الأرض».
// The film, in the hadith's order (neutral staging only: the place, the light, time passing):
//   0 cover  dawn over an open sandy plain: in front, apart by a rock, one man sits alone (indigo cloak, head-cloth), his head
//            lowered; further off on the right the rows bow in the prayer (their front beyond the frame)
//   1 hook   before dawn, stars: the camp at rest; the last men walk to the rows; the takbir
//   2 «عن عمران بن حصين …» the dawn prayer (صلاة الصبح): standing, bowing, (dissolve) prostration, (dissolve) sitting. The camera
//            stays on the back rows; the rows go on beyond the right edge of the frame: the front and the one who leads are
//            never in the picture
//   3 «أن رسول الله ﷺ رأى رجلًا مُعتزلًا،» the prayer is over; the camera travels left across the empty sand to the man alone
//   4 «لم يُصَلِّ في القوم، فقال:» two-shot: the man in focus on the left, the rows soft at the right edge
//   5 «يا فلان، ما منعك أن تصلي في القوم؟» close: he raises his head
//   6 «فقال: يا رسول الله أصابتني جنابةٌ،» medium: a hand on his chest, his eyes lowered (nothing of the reason is shown)
//   7 «ولا مَاءَ،» close: his water skin, flat and dry; he lifts it a little, it hangs empty, he lays it down
//   8 «عليك بالصَّعِيدِ،» low over the ground: the clean sand (الصعيد: the face of the earth), ripples, grains in the first light
//   9 «فإنه يَكْفِيَكَ» the sun rises over the hills; the light runs over the sand and reaches him; he lifts his head
//  10 morning: the plain in gold, birds; the hadith pages, the source, the brand.
// The Prophet ﷺ is NEVER shown in any form: no figure, hand, shadow, seat or place of his; his words are captions at the top
// while the camera stays on the man and the place. No tayammum is staged (the hadith ends with the words). Faceless adult men
// only; no women, no children. Nothing for Allah. No text here: every string comes from render_data.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920;
let K, D, BUF, BUFX, LO, LOX;
const ANCH = {}, A = {};

// ------------------------------------------------------------------ characters
const LK = {
  // the man alone: earth-brown robe, indigo cloak, cream head-cloth, dark beard
  L: { skin: '#b98d68', beard: '#241a12', robe: '#8e7052', robe2: '#2f3b5e', cloak: true, wrap: '#ece2cc', wrapStyle: 'ghutra', trousers: '#4e4032' },
};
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
// the rows (saff) face right (the qibla); a row runs into the depth. Row 0 is the last row. Six rows: the frame never
// reaches the front ones (no shot shows world X > ~600), so the one who leads the prayer is never in the picture.
const ROW = { X0: 0, DX: 172, n: 6, m: 4 };
const rowPos = (r, j) => ({ X: ROW.X0 + ROW.DX * r + 24 * j, Y: GY + 20 - 42 * j, sc: 1 - 0.045 * j });
const LONE = { X: -430, Y: GY + 6 };                   // the man alone, apart, by the rock
const SKIN = { lx: 0.36 };                             // his water skin on the sand in front of him (local x)

// ------------------------------------------------------------------ time of day (a dawn that grows into the morning)
const BASEP = { top: '#0f1838', mid: '#26335f', low: '#6b5f86', hor: '#d98f6a', stars: 1, sunA: 0, sunX: 0.17, sunH: -90,
  glowC: '#ff9a6a', glowA: 0.16, cw: 0, cloudA: 0.6, farV: 0, gtint: '#4a5a98', gtintA: 0.42, grade: '#8a96d0', gradeA: 0.26,
  rim: '#ffb48a', rimA: 0.32, key: '#c8d0ff', keyA: 0.06, amb: '#1e2850', ambA: 0.22, dir: -1, hazeC: '#7a6e9a', hazeA: 0.3,
  dust: 0.04, shadowL: 0, shadowA: 0.3 };
const T = (o) => ({ ...BASEP, ...o });
const TOD = {
  night: T({}),
  first: T({ top: '#172350', mid: '#3a4878', low: '#9a7a96', hor: '#eea47a', stars: 0.6, glowA: 0.22, farV: 0.25, gtintA: 0.4,
    gradeA: 0.26, rimA: 0.42, keyA: 0.08, ambA: 0.18, hazeC: '#9a809e' }),
  dawn: T({ top: '#284072', mid: '#5e72a0', low: '#cf9e9a', hor: '#f7bc88', stars: 0.15, glowA: 0.28, cw: 0.15, farV: 0.5, gtint: '#8a86b8',
    gtintA: 0.26, grade: '#b0a8d8', gradeA: 0.16, rim: '#ffc08a', rimA: 0.55, key: '#ffe0c0', keyA: 0.1, amb: '#3a3460', ambA: 0.1,
    hazeC: '#d0a8a4', dust: 0.12, shadowL: 0.15 }),
  rise: T({ top: '#3a5a92', mid: '#86a0c4', low: '#f0b890', hor: '#ffd08a', stars: 0, sunA: 1, sunH: 30, glowC: '#ffb060', glowA: 0.34,
    cw: 0.4, farV: 0.85, gtint: '#ffb080', gtintA: 0.1, grade: '#ffc890', gradeA: 0.18, rim: '#ffc27a', rimA: 0.9, key: '#ffd8a8', keyA: 0.24,
    amb: '#ffe0b0', ambA: 0.04, hazeC: '#f0b890', hazeA: 0.32, dust: 0.36, shadowL: 1.6 }),
  morning: T({ top: '#4a76b0', mid: '#93b4d2', low: '#efd8b4', hor: '#f6d6a4', stars: 0, sunA: 1, sunH: 240, glowC: '#ffd890', glowA: 0.14,
    cw: 0.25, farV: 1, gtint: '#ffe8c8', gtintA: 0.0, grade: '#ffe9cc', gradeA: 0.12, rim: '#ffdcae', rimA: 0.62, key: '#fff0d2', keyA: 0.2,
    amb: '#ffe8c4', ambA: 0.04, hazeC: '#f3dcb8', hazeA: 0.3, dust: 0.22, shadowL: 1.0 }),
};
function todAt(t) {
  return K.palAt(t, [[0, TOD.night], [6, TOD.night], [12, TOD.first], [20, TOD.dawn], [36, TOD.dawn], [39.4, T({ ...TOD.dawn, sunA: 1, sunH: -10, glowA: 0.36, farV: 0.6 })],
    [42.5, TOD.rise], [50, T({ ...TOD.rise, sunH: 150, glowA: 0.24, shadowL: 1.3 })], [64.5, TOD.morning]]);
}

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const REST = [[-0.02, -0.5], [0.02, -0.49]];
const breathe = (t, ph = 0) => 0.006 * Math.sin(t * 1.9 + ph);
const cm = (X, z, hy) => ({ x: X, y: 0, z, hy, cx: W / 2 });
const cl = (X, z, sy, Y = GY) => cm(X, z, sy - Y * z);
function light(P, o = {}) {
  const k = o.keyK ?? 1;
  return { dir: o.dir ?? P.dir, rim: P.rim, rimA: P.rimA * (o.rimK ?? 1), key: P.key, keyA: P.keyA * k, amb: P.amb, ambA: P.ambA,
    shadow: '#181430', tex: 0.12 };
}
function handScr(a, i) { const h = a.pose._hands?.[i] || a.pose.hands[i]; return [a.sx + a.facing * h[0] * a.s, a.sy + h[1] * a.s]; }
function castShadow(ctx, sx, sy, s, P, al = 1) {
  const L = P.shadowL;
  if (L <= 0.05) return;
  // the low sun on the left throws long shadows to the right
  ctx.save(); ctx.globalAlpha = 0.22 * Math.min(1, L) * al;
  ctx.translate(sx, sy); ctx.transform(1, 0, -P.dir * L * 1.1, 0.12, 0, 0);
  ctx.drawImage(K.glowSprite('#1a0e06'), -s * 0.16, -s * 1.0, s * 0.32, s * 1.0);
  ctx.restore();
}
function man(ctx, cam, a, P, o = {}) {
  const [x, y, z] = K.proj(cam, a.X, a.Y, 1), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  a.sx = x; a.sy = y; a.s = s;
  if (x < -s || x > W + s || al <= 0.01) return a;
  if (!o.noShadow) castShadow(ctx, x, y, s * (a.pose.mode === 'stand' ? 1 : 0.6), P, al);
  K.figure(ctx, x, y, s, a.facing, a.pose, a.look, light(P, { keyK: a.keyK ?? 1, rimK: a.rimK ?? 1 }), { shadowA: P.shadowA * al, alpha: al });
  return a;
}
function soft(dst, q, fn) {
  LOX.setTransform(1, 0, 0, 1, 0, 0); LOX.globalAlpha = 1; LOX.globalCompositeOperation = 'source-over'; LOX.clearRect(0, 0, LO.width, LO.height);
  LOX.setTransform(q, 0, 0, q, 0, 0); fn(LOX); LOX.setTransform(1, 0, 0, 1, 0, 0);
  dst.save(); dst.imageSmoothingEnabled = true; dst.imageSmoothingQuality = 'high';
  dst.drawImage(LO, 0, 0, W * q, H * q, 0, 0, W, H); dst.restore();
}

// ------------------------------------------------------------------ painting (setup)
function paintClouds() {
  const base = K.paintSky({ w: 2160, h: 900, seed: 53, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.3, y1: 0.85, cover: 0.3, col: '#8a8aa8', lit: '#ffb898', litBottom: 0.9, sx: 760, sy: 46, flat: true } });
  return [base, K.tint(base, '#fff4e8', 0.55)];
}
// far mesas (flat-topped hills) and nearer low dunes; a night-blue variant and a day variant of each
function paintFar() {
  const mesaY = (x) => { const n = K.fbm1((x / 2600) * 4, 43, 3, 4), p = K.sstep(0.47, 0.6, n); return 300 - 170 * p - 26 * K.fbm1((x / 2600) * 22, 48, 2, 22); };
  const mesa = K.paintRidge({ w: 2600, h: 480, seed: 41, ridge: mesaY, stops: [[0, '#a48c94'], [0.5, '#8e7a86'], [1, '#7a6a78']], paint: 0.6, rim: { col: '#ffd8c0', a: 0.35, w: 2 } });
  A.mesa = { variants: [K.tint(mesa.c, '#28306a', 0.62), mesa.c], p: 0.06, x0: -1300, y0: -470, tile: true };
  const dune = K.paintRidge({ w: 2600, h: 420, seed: 27, top: 250, amp: 70, cells: 3, oct: 3, stops: [[0, '#d8b48a'], [0.5, '#c8a07a'], [1, '#b08a64']], paint: 0.7, rim: { col: '#ffe8cc', a: 0.4, w: 2 } });
  A.dune = { variants: [K.tint(dune.c, '#2a3270', 0.6), dune.c], p: 0.25, x0: -1300, y0: -330, tile: true };
}
// the sand (tileable): ripple marks, pebbles, small dry tufts
function paintSand(seed) {
  const [c, x] = K.mk(2400, 1500);
  const g = x.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, '#dcbd90'); g.addColorStop(0.35, '#d2b084'); g.addColorStop(1, '#ad8a60');
  x.fillStyle = g; x.fillRect(0, 0, 2400, 1500);
  for (let i = 0; i < 900; i++) {
    const cx = K.rnd(i, seed) * 2400, cy = Math.pow(K.rnd(i, seed + 1), 0.9) * 1500, L = (20 + K.rnd(i, seed + 2) * 80) * (0.6 + cy / 900);
    const col = K.shade('#cfae82', (K.rnd(i, seed + 3) - 0.5) * 0.18);
    for (const ox of [-2400, 0, 2400]) K.dab(x, cx + ox, cy, L, 3 + cy / 300, 0, col, 0.25, i + seed * 99, 3);
  }
  // wind ripples: long wavy lines, a lit edge and a shaded edge
  for (let r = 0; r < 70; r++) {
    const y0 = 30 + r * 21 + K.rnd(r, seed + 4) * 8, amp = 3 + y0 / 160, f = 0.012 - y0 / 300000;
    for (const [dy, col, a] of [[0, '#fff0d0', 0.22], [3 + y0 / 400, '#7a5a3a', 0.16]]) {
      x.strokeStyle = K.rgba(col, a); x.lineWidth = 1.2 + y0 / 700; x.beginPath();
      for (let u = 0; u <= 2400; u += 12) { const yy = y0 + dy + Math.sin(u * f * 2 * Math.PI / 2400 * 60 + r) * amp + Math.sin(u * 0.004 + r * 2) * amp * 1.4; u ? x.lineTo(u, yy) : x.moveTo(u, yy); }
      x.stroke();
    }
  }
  for (let i = 0; i < 420; i++) {
    const cx = K.rnd(i, seed + 5) * 2400, cy = 10 + Math.pow(K.rnd(i, seed + 6), 0.8) * 1480, r = (1.2 + K.rnd(i, seed + 7) * 2.6) * (0.6 + cy / 900);
    x.fillStyle = K.rgba('#5a4026', 0.22); x.beginPath(); x.ellipse(cx + r * 0.6, cy + r * 0.3, r * 1.4, r * 0.6, 0, 0, K.TAU); x.fill();
    x.fillStyle = K.shade('#a88a66', (K.rnd(i, seed + 8) - 0.5) * 0.4); x.beginPath(); x.ellipse(cx, cy, r * 1.2, r * 0.7, 0, 0, K.TAU); x.fill();
    x.fillStyle = K.rgba('#fff4dc', 0.3); x.beginPath(); x.ellipse(cx - r * 0.3, cy - r * 0.25, r * 0.5, r * 0.22, 0, 0, K.TAU); x.fill();
  }
  // dry tufts
  for (let i = 0; i < 46; i++) {
    const cx = K.rnd(i, seed + 9) * 2400, cy = 40 + K.rnd(i, seed + 10) * 1440, sz = (8 + K.rnd(i, seed + 11) * 14) * (0.6 + cy / 700);
    x.strokeStyle = K.shade('#8a7a4a', (K.rnd(i, seed + 12) - 0.5) * 0.3); x.lineWidth = 1.4 + cy / 900; x.lineCap = 'round';
    for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + (k / 8 - 0.5) * 2.2; x.beginPath(); x.moveTo(cx, cy); x.quadraticCurveTo(cx + Math.cos(a) * sz * 0.5, cy + Math.sin(a) * sz * 0.7, cx + Math.cos(a) * sz, cy + Math.sin(a) * sz * 0.9); x.stroke(); }
  }
  // the far edge fades out so the plain melts into the dunes beyond
  x.globalCompositeOperation = 'destination-out';
  const fo = x.createLinearGradient(0, 0, 0, 90); fo.addColorStop(0, 'rgba(0,0,0,1)'); fo.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = fo; x.fillRect(0, 0, 2400, 90); x.globalCompositeOperation = 'source-over';
  return c;
}
// a boulder (painted once), light from the left
function paintRock(seed, w, h) {
  const [c, x] = K.mk(w + 40, h + 30);
  x.translate(20, h + 10);
  const pts = [];
  for (let k = 0; k <= 16; k++) { const u = k / 16, a = Math.PI + u * Math.PI, rr = 0.8 + 0.25 * K.rnd(k, seed); pts.push([w / 2 + Math.cos(a) * w / 2 * rr, Math.sin(a) * h * rr * (0.85 + 0.15 * Math.sin(u * 7))]); }
  x.beginPath(); x.moveTo(0, 0); for (const p of pts) x.lineTo(p[0], Math.min(0, p[1])); x.lineTo(w, 0); x.closePath();
  const g = x.createLinearGradient(0, -h, w, 0); g.addColorStop(0, '#b89a7c'); g.addColorStop(0.5, '#8a7058'); g.addColorStop(1, '#5a4636');
  x.fillStyle = g; x.fill();
  x.save(); x.clip();
  for (let i = 0; i < 60; i++) K.dab(x, K.rnd(i, seed + 1) * w, -K.rnd(i, seed + 2) * h, 14 + K.rnd(i, seed + 3) * 40, 3 + K.rnd(i, seed + 4) * 6, (K.rnd(i, seed + 5) - 0.5) * 0.8, K.shade('#8a7058', (K.rnd(i, seed + 6) - 0.5) * 0.4), 0.35, i + seed, 3);
  x.strokeStyle = K.rgba('#3a2a1c', 0.18); x.lineWidth = 2;
  for (let k = 0; k < 3; k++) { x.beginPath(); const sx = w * (0.3 + 0.2 * k); x.moveTo(sx, -h * (0.7 - 0.1 * k)); x.quadraticCurveTo(sx + 10, -h * 0.45, sx + 4, -h * 0.2); x.stroke(); }
  const lit = x.createLinearGradient(0, -h, w * 0.6, -h * 0.3); lit.addColorStop(0, 'rgba(255,232,200,0.28)'); lit.addColorStop(1, 'rgba(255,232,200,0)');
  x.fillStyle = lit; x.fillRect(0, -h * 1.2, w, h * 1.2);
  const ao = x.createLinearGradient(0, -24, 0, 0); ao.addColorStop(0, 'rgba(30,20,12,0)'); ao.addColorStop(1, 'rgba(30,20,12,0.45)'); x.fillStyle = ao; x.fillRect(0, -24, w, 24);
  x.restore();
  return { c, night: K.tint(c, '#28306a', 0.55), w: w + 40, h: h + 30, ox: 20, oy: h + 10 };
}
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H); [LO, LOX] = K.mk(W / 2, H / 2);
  A.clouds = paintClouds();
  paintFar();
  A.sand = paintSand(211);
  A.rock = paintRock(7, 300, 190);
  A.rock2 = paintRock(19, 170, 90);
}

// ------------------------------------------------------------------ sky, far land, ground, finish
function sky(ctx, cam, t, P) {
  const hz = cam.hy - 40 * cam.z, g = ctx.createLinearGradient(0, hz - 1500, 0, hz + 30);
  g.addColorStop(0, P.top); g.addColorStop(0.45, P.mid); g.addColorStop(0.82, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, Math.max(0, Math.min(H, hz + 260)));
  K.stars(ctx, t, { n: 160, y0: 0, y1: Math.max(200, hz - 300), a: P.stars, seed: 7, ox: -cam.x * 0.02 });
  const sx = P.sunX * W - cam.x * 0.02;
  K.glow(ctx, sx, hz - 30, 820, P.glowC, P.glowA, 'lighter', 0.42);
  if (P.sunA > 0.01) { const sy = hz - 70 - P.sunH; K.glow(ctx, sx, sy, 420, P.glowC, 0.3 * P.sunA); K.sun(ctx, sx, sy, 34, P.sunA, { col: '#fff3d6', halo: P.glowC }); }
  const y = hz - 1380, drift = -(t * 6 + cam.x * 0.03);
  for (const [i, a] of [[0, 1 - P.cw], [1, P.cw]]) {
    if (a * P.cloudA < 0.01) continue;
    ctx.save(); ctx.globalAlpha = a * P.cloudA;
    const c = A.clouds[i], cw = c.width;
    for (let x = ((drift % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(c, x, y, cw, c.height);
    ctx.restore();
  }
}
function far(ctx, cam, P) {
  K.drawLayer(ctx, cam, A.mesa, { a: 0, b: 1, u: P.farV });
  K.haze(ctx, cam.hy - 70 * cam.z, 110, P.hazeC, P.hazeA);
  K.drawLayer(ctx, cam, A.dune, { a: 0, b: 1, u: P.farV });
  K.haze(ctx, cam.hy - 14 * cam.z, 70, P.hazeC, P.hazeA * 0.7);
}
function ground(ctx, cam, P) {
  K.drawLayer(ctx, cam, { variants: [A.sand], p: 1, x0: -1200, y0: -24, tile: true }, 0);
  const yb = K.proj(cam, 0, -24, 1)[1];
  if (P.gtintA > 0.005) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.gtintA; ctx.fillStyle = P.gtint; ctx.fillRect(0, yb, W, H - yb); ctx.restore(); }
  K.haze(ctx, yb + 6, 34 * cam.z, P.hazeC, P.hazeA * 1.1);
}
function grade(ctx, P) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.gradeA; ctx.fillStyle = P.grade; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function finish(ctx, cam, t, P) {
  grade(ctx, P);
  K.glow(ctx, P.sunX * W - cam.x * 0.02, cam.hy - 60 * cam.z - Math.max(0, P.sunH) * 0.5, 1300, P.glowC, P.glowA * 0.45, 'lighter', 0.5);
  if (P.dust > 0.02) K.motes(ctx, t, { n: 26, y0: 600, y1: 1750, col: '#ffe8bf', a: P.dust, r: [1.2, 3], rise: 6, seed: 93 });
}
// the morning light running over the plain from the left (u 0..1): a warm wash behind a soft front, fading in at the top
let SWC = null, SWX = null;
function sweep(ctx, cam, u, P) {
  if (u <= 0) return;
  if (!SWC) [SWC, SWX] = K.mk(W / 4, H / 4);
  const yt = Math.max(0, cam.hy - 150 * cam.z), ex = K.lerp(-500, W + 500, u) / 4;
  SWX.globalCompositeOperation = 'source-over'; SWX.clearRect(0, 0, W / 4, H / 4);
  const g = SWX.createLinearGradient(ex - 160, 0, ex + 70, 0);
  g.addColorStop(0, 'rgba(255,206,140,0.2)'); g.addColorStop(0.7, 'rgba(255,214,150,0.12)'); g.addColorStop(1, 'rgba(255,214,150,0)');
  SWX.fillStyle = g; SWX.fillRect(0, yt / 4, W / 4, H / 4 - yt / 4);
  SWX.globalCompositeOperation = 'destination-in';
  const v = SWX.createLinearGradient(0, yt / 4, 0, yt / 4 + 60); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,1)');
  SWX.fillStyle = v; SWX.fillRect(0, 0, W / 4, H / 4);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.imageSmoothingEnabled = true; ctx.drawImage(SWC, 0, 0, W, H); ctx.restore();
}
const sweepU = (t) => K.prog(t, 39.9, 42.6);
const litAt = (t, cam, X) => { const ex = K.lerp(-500, W + 500, sweepU(t)), x = K.proj(cam, X, 0, 1)[0]; return K.clamp((ex - x) / 500); };

// ------------------------------------------------------------------ props
function acacia(ctx, cam, t, X, Y, h, P, ph = 0) {
  const [px, py, z] = K.proj(cam, X, Y, 1), hh = h * z;
  if (px < -500 * z || px > W + 500 * z) return;
  const sway = Math.sin(t * 0.6 + ph) * 3 * z;
  const bark = K.mix('#4a3626', P.hazeC, 0.1), leaf = K.mix('#5d6a3a', P.gtint, P.gtintA * 0.8), leafD = K.shade(leaf, -0.28), leafL = K.shade(leaf, 0.18);
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = bark;
  ctx.lineWidth = 16 * z; ctx.beginPath(); ctx.moveTo(px, py); ctx.quadraticCurveTo(px - 8 * z, py - hh * 0.35, px + 6 * z, py - hh * 0.55); ctx.stroke();
  ctx.lineWidth = 9 * z;
  for (const [dx, dy] of [[-120, -0.86], [110, -0.9], [-40, -0.95], [60, -0.82]]) { ctx.beginPath(); ctx.moveTo(px + 6 * z, py - hh * 0.55); ctx.quadraticCurveTo(px + dx * 0.4 * z, py - hh * 0.72, px + dx * z + sway, py + hh * dy); ctx.stroke(); }
  // the flat crown: layered flattened clumps
  for (let k = 0; k < 14; k++) {
    const u = k / 13, cx = px + (u - 0.5) * 330 * z + sway * (0.6 + u * 0.4), cy = py - hh * (0.9 + 0.06 * Math.sin(u * 9 + ph)), rx = (60 + 40 * K.rnd(k, 3)) * z, ry = (18 + 10 * K.rnd(k, 4)) * z;
    ctx.fillStyle = leafD; ctx.beginPath(); ctx.ellipse(cx, cy + 6 * z, rx, ry, 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = k % 3 ? leaf : leafL; ctx.beginPath(); ctx.ellipse(cx - 4 * z, cy, rx * 0.86, ry * 0.8, 0, 0, K.TAU); ctx.fill();
  }
  ctx.restore();
}
function rock(ctx, cam, R, X, Y, k, P) {
  const [x, y, z] = K.proj(cam, X, Y, 1), s = k * z;
  if (x + R.w * s < 0 || x > W) return;
  ctx.save(); ctx.globalAlpha = 0.45; ctx.drawImage(K.glowSprite('#000000'), x - 10 * s, y - 16 * s, R.w * s + 40 * s, 32 * s); ctx.restore();
  ctx.drawImage(R.c, x - R.ox * s, y - R.oy * s, R.w * s, R.h * s);
  if (P.gtintA > 0.01) { ctx.save(); ctx.globalAlpha = Math.min(1, P.gtintA * 1.6); ctx.drawImage(R.night, x - R.ox * s, y - R.oy * s, R.w * s, R.h * s); ctx.restore(); }
}
// saddle bags and a rolled blanket by the acacia (the camp)
function bags(ctx, cam, X, Y, P) {
  const [x, y, z] = K.proj(cam, X, Y, 1), s = 100 * z;
  if (x < -3 * s || x > W + 3 * s) return;
  const c1 = K.mix('#7a5236', P.gtint, P.gtintA * 0.7), c2 = K.mix('#9a8462', P.gtint, P.gtintA * 0.7);
  ctx.save(); ctx.globalAlpha = 0.4; ctx.drawImage(K.glowSprite('#000000'), x - 1.4 * s, y - 0.15 * s, 2.8 * s, 0.3 * s); ctx.restore();
  ctx.fillStyle = c1; ctx.beginPath(); ctx.roundRect(x - 1.2 * s, y - 0.62 * s, 0.9 * s, 0.62 * s, 0.18 * s); ctx.fill();
  ctx.fillStyle = K.shade(c1, -0.25); ctx.fillRect(x - 1.2 * s, y - 0.4 * s, 0.9 * s, 0.06 * s);
  ctx.fillStyle = c2; ctx.beginPath(); ctx.ellipse(x + 0.4 * s, y - 0.22 * s, 0.6 * s, 0.22 * s, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.shade(c2, -0.3); ctx.lineWidth = 0.05 * s;
  for (const u of [-0.25, 0.25]) { ctx.beginPath(); ctx.moveTo(x + (0.4 + u) * s, y - 0.44 * s); ctx.lineTo(x + (0.4 + u) * s, y); ctx.stroke(); }
}
// the water skin: lying flat and dry on the sand, or hanging empty from his hand (lift 0..1)
function waterSkin(ctx, x, y, s, { lift = 0, hx = 0, hy = 0, t = 0, f = 1 } = {}) {
  const col = '#6e4a2e', colD = '#4a301c', colL = '#94704c';
  ctx.save();
  if (lift < 0.02) {
    // flat on the ground: a deflated, creased leather bag, its neck tied with a cord
    const L = 0.3 * s, T = 0.05 * s;
    ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), x - L * 0.6, y - T * 0.4, L * 1.2, T * 1.0); ctx.globalAlpha = 1;
    ctx.translate(x, y); ctx.scale(f, 1);
    ctx.fillStyle = col; ctx.beginPath();
    ctx.moveTo(-L * 0.5, -T * 0.2); ctx.quadraticCurveTo(-L * 0.45, -T * 1.0, -L * 0.1, -T * 0.9); ctx.quadraticCurveTo(L * 0.25, -T * 1.1, L * 0.36, -T * 0.6);
    ctx.lineTo(L * 0.5, -T * 0.55); ctx.lineTo(L * 0.52, -T * 0.1); ctx.lineTo(L * 0.36, -T * 0.05); ctx.quadraticCurveTo(0, T * 0.15, -L * 0.5, -T * 0.2); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = K.rgba(colD, 0.7); ctx.lineWidth = Math.max(1, s * 0.003);
    for (const u of [-0.32, -0.12, 0.08, 0.24]) { ctx.beginPath(); ctx.moveTo(L * u, -T * 0.85); ctx.quadraticCurveTo(L * (u + 0.04), -T * 0.45, L * (u - 0.02), -T * 0.08); ctx.stroke(); }
    ctx.fillStyle = K.rgba(colL, 0.5); ctx.beginPath(); ctx.ellipse(-L * 0.18, -T * 0.7, L * 0.14, T * 0.16, -0.05, 0, K.TAU); ctx.fill();
    ctx.strokeStyle = '#c8b088'; ctx.lineWidth = Math.max(1, s * 0.005); ctx.beginPath(); ctx.moveTo(L * 0.4, -T * 0.6); ctx.lineTo(L * 0.42, -T * 0.05); ctx.stroke();
  } else {
    // hanging from the hand by its tied neck: an empty skin is a thin, creased, flat sheet of leather (no bulge)
    const L = 0.25 * s, sw = 0.1 * Math.sin(t * 3.2) * lift, wob = (u, k) => 0.006 * s * Math.sin(u * 13 + k);
    ctx.translate(hx, hy); ctx.rotate(sw);
    ctx.fillStyle = colD; ctx.beginPath(); ctx.roundRect(-0.011 * s, -0.012 * s, 0.022 * s, 0.034 * s, 0.006 * s); ctx.fill();
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-0.013 * s, 0.02 * s);
    const R = [[0.016, 0.12], [0.026, 0.3], [0.022, 0.5], [0.03, 0.72], [0.042, 0.93], [0.012, 0.9], [0.004, 1.0]];
    const Lf = [[-0.03, 0.92], [-0.024, 0.74], [-0.03, 0.52], [-0.021, 0.3], [-0.017, 0.12]];
    for (const [px, py] of R) ctx.lineTo(px * s + wob(py, 1), py * L);
    for (const [px, py] of Lf) ctx.lineTo(px * s + wob(py, 2), py * L);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = K.rgba(colD, 0.8); ctx.lineWidth = Math.max(1, s * 0.0025);
    for (const [u, v] of [[0.18, 0.3], [0.38, 0.52], [0.58, 0.66], [0.78, 0.9]]) { ctx.beginPath(); ctx.moveTo(-0.022 * s, L * u); ctx.lineTo(0.024 * s, L * v); ctx.stroke(); }
    ctx.fillStyle = K.rgba('#2a1a0e', 0.35); ctx.beginPath(); ctx.moveTo(0.004 * s, L * 0.1); ctx.lineTo(0.012 * s, L * 0.95); ctx.lineTo(0.0, L * 0.95); ctx.lineTo(-0.004 * s, L * 0.12); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#c8b088'; ctx.lineWidth = Math.max(1, s * 0.004); ctx.beginPath(); ctx.moveTo(-0.013 * s, 0.006 * s); ctx.lineTo(0.013 * s, 0.01 * s); ctx.stroke();
  }
  ctx.restore();
}
function birds(ctx, cam, t, t0, n = 7, y0 = 620) {
  if (t < t0 || t > t0 + 10) return;
  for (let i = 0; i < n; i++) {
    const u = (t - t0 - i * 0.14) / 10; if (u < 0) continue;
    const x = K.lerp(-160, W + 160, u) + i * 30, y = cam.hy - y0 * cam.z - 180 * u - 40 * Math.sin(u * 5 + i) + (i % 3) * 30;
    const fl = Math.sin(t * 10 + i * 1.7), w = 12 + (i % 2) * 4;
    ctx.save(); ctx.strokeStyle = 'rgba(60,52,60,0.7)'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - w, y - fl * 7); ctx.quadraticCurveTo(x - w * 0.4, y - 4 - fl * 3, x, y); ctx.quadraticCurveTo(x + w * 0.4, y - 4 - fl * 3, x + w, y - fl * 7); ctx.stroke(); ctx.restore();
  }
}

// ------------------------------------------------------------------ the people (by time)
// prayer poses (facing right)
const EARS = [[0.05, -0.9], [0.08, -0.9]], CHEST = [[0.08, -0.62], [0.1, -0.63]], KNEES = [[0.1, -0.3], [0.12, -0.31]];
function prayPose(tk, fold, ruku, tb) {
  let hf = mixP(REST[0], EARS[0], tk), hn = mixP(REST[1], EARS[1], tk);
  hf = mixP(hf, CHEST[0], fold * (1 - tk)); hn = mixP(hn, CHEST[1], fold * (1 - tk));
  hf = mixP(hf, KNEES[0], ruku); hn = mixP(hn, KNEES[1], ruku);
  return K.standPose({ lean: 1.2 * ruku, hands: [hf, hn], headTilt: -0.05 * tk + 0.12 * ruku + 0.05 * fold * (1 - ruku) + breathe(tb) });
}
function sujud(u) { const p = K.prostratePose(K.lerp(0.45, 1, K.ease.inOutSine(u))); p.neck = 0.25; return p; }
const TAKBIR = 6.55;
// a man of the rows: r = row (0 = the last), j = place in the row (0 = nearest the camera)
function rowMan(t, r, j, posFn = rowPos) {
  const p = posFn(r, j), i = r * ROW.m + j, d = 0.03 * ((i * 7) % 5);   // tiny offsets: men do not move as one machine
  const a = { who: `R${r}${j}`, X: p.X, Y: p.Y, sc: p.sc, facing: 1, look: ROWLOOKS[(i * 3 + r) % ROWLOOKS.length] };
  if (r === 0 && j >= 2 && t < 6.25) return joiner(t, a, j);
  if (t < TAKBIR) { a.pose = K.standPose({ hands: REST, headTilt: 0.04 + breathe(t, i) }); return a; }
  if (t < 10.45) {
    const tk = pulse(t, TAKBIR + d, TAKBIR + 0.3 + d, TAKBIR + 0.5 + d, TAKBIR + 0.8 + d), fold = io(t, TAKBIR + 0.5 + d, TAKBIR + 0.8 + d);
    const ruku = io(t, 9.1 + d, 9.5 + d) * (1 - io(t, 9.95 + d, 10.3 + d));
    a.pose = prayPose(tk, fold * (1 - io(t, 9.95 + d, 10.3 + d)), ruku, t + i); return a;
  }
  if (t < 11.6) { a.pose = sujud(K.prog(t, 10.5 + d, 10.95 + d)); return a; }
  if (t < 16.6) {
    // sitting (tashahhud), then the prayer is over: the hands come to rest in the lap
    const rest = io(t, 13.3 + d * 2, 13.9 + d * 2);
    a.pose = K.kneelPose({ lean: 0.04 - 0.03 * rest, hands: [mixP([0.11, -0.2], [0.14, -0.17], rest), mixP([0.13, -0.19], [0.16, -0.16], rest)], headTilt: 0.12 - 0.06 * rest + breathe(t, i) });
    return a;
  }
  // after the prayer they sit on (cross-legged), still; small idle movement
  a.pose = K.sitPose({ lean: 0.02, hands: [[0.17, -0.17], [0.19, -0.16]], headTilt: 0.06 + 0.03 * Math.sin(t * 0.5 + i) + breathe(t, i) });
  return a;
}
// the last two men walk from the camp (left) to their places in the last row, behind the man who sits apart
function joiner(t, a, j) {
  // they are already walking in from the camp (left) when the shot begins
  const start = j === 2 ? 0.2 : 0.0, X0 = j === 2 ? -1250 : -1340, dist = a.X - X0, v = dist / (6.15 - start);
  if (t >= 6.15) { a.pose = K.standPose({ hands: REST }); return a; }
  a.X = X0 + Math.max(0, t - start) * v;
  a.pose = K.walkPose((a.X - X0) / MH, { lean: 0.05 });
  return a;
}
function rows(t, posFn) { const out = []; for (let r = 0; r < ROW.n; r++) for (let j = 0; j < ROW.m; j++) out.push(rowMan(t, r, j, posFn)); return out; }
// the man alone: sits apart facing the rows (right), his head lowered; raises it when he is called; a hand on his chest as
// he answers; lifts his empty water skin and lays it down; lifts his head to the morning light
function lone(t) {
  const a = { who: 'L', X: LONE.X, Y: LONE.Y, facing: 1, look: LK.L, sc: 1 };
  const up = io(t, 23.6, 24.4), modest = io(t, 28.1, 28.7) * (1 - io(t, 32.6, 33.2)), chest = io(t, 28.2, 28.7) * (1 - io(t, 32.4, 33.0));
  const reach = io(t, 33.3, 33.8) * (1 - io(t, 35.0, 35.5)), lift = io(t, 33.85, 34.25) * (1 - io(t, 34.75, 35.1));
  const light = io(t, 40.4, 41.6);
  const lap = [[0.17, -0.17], [0.19, -0.16]];
  let hn = mixP(lap[1], [0.07, -0.29], chest);
  hn = mixP(hn, [SKIN.lx - 0.03, -0.035], reach); hn = mixP(hn, [SKIN.lx - 0.05, -0.27], lift);
  const hf = mixP(lap[0], [0.14, -0.2], chest * 0.4);
  const head = K.lerp(0.3, 0.02, up) + 0.14 * modest + 0.12 * reach - 0.06 * lift - 0.1 * light + breathe(t);
  const lean = K.lerp(0.1, 0.02, up) + 0.04 * modest + 0.22 * reach - 0.1 * lift;
  a.pose = K.sitPose({ lean, hands: [hf, hn], headTilt: head });
  a.lift = lift;
  return a;
}
function loneProps(ctx, cam, a, t) {
  const p0 = K.proj(cam, a.X + SKIN.lx * MH, a.Y + 4, 1), s = a.s;
  if (a.lift < 0.02) waterSkin(ctx, p0[0], p0[1], s, {});
  else { const h = handScr(a, 1); waterSkin(ctx, 0, 0, s, { lift: a.lift, hx: h[0], hy: h[1] + s * 0.01, t }); }
}

// ------------------------------------------------------------------ the set
// opts: {dofRows: soft rows, sweep: light run (0..1), noLone, flyAt: [t...]}
function desertSet(ctx, cam, t, P, o = {}) {
  sky(ctx, cam, t, P);
  far(ctx, cam, P);
  ground(ctx, cam, P);
  if (o.sweep) sweep(ctx, cam, o.sweep, P);
  const list = [];
  list.push({ Y: FB + 14, f: () => acacia(ctx, cam, t, -1180, FB + 14, 520, P, 0.4) });
  list.push({ Y: FB + 4, f: () => acacia(ctx, cam, t, 1500, FB + 4, 470, P, 1.7) });
  list.push({ Y: FB + 70, f: () => bags(ctx, cam, -1060, FB + 70, P) });
  list.push({ Y: GY - 52, f: () => rock(ctx, cam, A.rock, LONE.X - 250, GY - 52, 1, P) });
  list.push({ Y: GY + 70, f: () => rock(ctx, cam, A.rock2, LONE.X - 330, GY + 70, 0.9, P) });
  const out = {};
  // the rows (culled when off the frame); out of focus: drawn together into one soft layer
  const R = rows(t, o.rowPos).filter((a) => { const [x, , z] = K.proj(cam, a.X, a.Y, 1), s = MH * z * a.sc; return x > -s && x < W + s; });
  if (o.dofRows) {
    R.sort((p, q) => p.Y - q.Y);
    if (R.length) list.push({ Y: GY + 21, f: () => soft(ctx, 0.42, (c) => { for (const a of R) man(c, cam, a, P); }) });
  } else for (const a of R) list.push({ Y: a.Y, f: () => man(ctx, cam, a, P) });
  if (!o.noLone) {
    const L = lone(t);
    const lit = o.sweep ? litAt(t, cam, L.X) : 0;
    L.keyK = 1 + 1.4 * lit; L.rimK = 1 + 0.4 * lit;
    list.push({ Y: L.Y, f: () => { man(ctx, cam, L, P); loneProps(ctx, cam, L, t); out.L = L; } });
  }
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  finish(ctx, cam, t, P);
  for (const f of o.flyAt || []) birds(ctx, cam, t, f, 7, o.flyY || 700);
  return out;
}

// ------------------------------------------------------------------ the low shot over the ground (الصعيد)
function lowSet(ctx, t, P) {
  const hz = 760, u = K.prog(t, 36.0, 40.0), camZ = 0.9 * u;
  // sky
  const g = ctx.createLinearGradient(0, 0, 0, hz + 10);
  g.addColorStop(0, P.top); g.addColorStop(0.5, P.mid); g.addColorStop(0.85, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, hz + 10);
  const sx = P.sunX * W + 40;
  K.glow(ctx, sx, hz - 10, 900, P.glowC, P.glowA * 1.2, 'lighter', 0.4);
  K.stars(ctx, t, { n: 90, y0: 0, y1: 420, a: P.stars * 0.6, seed: 9 });
  // the far hills: a low band on the horizon
  ctx.fillStyle = K.mix('#5a4a6a', P.hazeC, 0.25);
  ctx.beginPath(); ctx.moveTo(-10, hz + 4);
  for (let x = -10; x <= W + 10; x += 10) { const n = K.fbm1(x / 260 + 3, 61, 3), p = K.sstep(0.45, 0.62, n); ctx.lineTo(x, hz - 6 - 46 * p - 6 * K.fbm1(x / 40, 62, 2)); }
  ctx.lineTo(W + 10, hz + 4); ctx.closePath(); ctx.fill();
  K.haze(ctx, hz - 10, 40, P.hazeC, 0.5);
  // the ground plane: dry sand, warm towards the light, darker near the lens
  const gg = ctx.createLinearGradient(0, hz, 0, H);
  gg.addColorStop(0, K.mix('#e8c090', P.hor, 0.3)); gg.addColorStop(0.14, '#d6a66e'); gg.addColorStop(0.5, '#b4844f'); gg.addColorStop(1, '#6a4a2e');
  ctx.fillStyle = gg; ctx.fillRect(0, hz, W, H - hz);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const lg = ctx.createRadialGradient(sx, hz, 10, sx, hz, 800); lg.addColorStop(0, K.rgba(P.glowC, 0.3)); lg.addColorStop(1, K.rgba(P.glowC, 0));
  ctx.fillStyle = lg; ctx.fillRect(0, hz, W, H - hz); ctx.restore();
  const Hc = 560, depth = (D0) => { const span = 15.6; return 0.4 + ((((D0 - camZ - 0.4) % span) + span) % span); };
  // grain clusters and tiny stones scattered over the plain (fixed on the ground, the camera moves over them)
  for (let i = 0; i < 700; i++) {
    const d = depth(0.4 + K.rnd(i, 101) * 15.6), y = hz + Hc / d; if (y > H + 10) continue;
    const x = K.rnd(i, 102) * W, r = Math.max(0.5, (2.2 + 3 * K.rnd(i, 103)) / d);
    ctx.fillStyle = K.rgba(K.rnd(i, 104) > 0.3 ? '#5a3c22' : '#fff0d0', 0.18 + 0.2 * K.clamp(1 - d / 8));
    ctx.beginPath(); ctx.ellipse(x, y, r * 1.6, r * 0.7, 0, 0, K.TAU); ctx.fill();
  }
  // wind ripples in perspective: sharp crests, the face towards the low sun lit, the lee face in shade; broken in places
  const step = 0.17, base = Math.floor(camZ / step), frac = camZ - base * step;
  for (let k = 88; k >= 0; k--) {
    const d = 0.36 + k * step - frac, id = k + base; if (d < 0.3) continue;
    const y = hz + Hc / d; if (y > H + 40) continue;
    const amp = 30 / d, fr = 0.0055 * d, th = Math.max(0.5, 6 / d), near = K.clamp(1 - d / 13);
    const pts = [];
    for (let x = -20; x <= W + 20; x += 12) pts.push([x, y + Math.sin(x * fr + id * 1.7) * amp * 0.22 + Math.sin(x * fr * 0.41 + id) * amp * 0.5 + (K.vn1(x * fr * 0.8 + id * 3, 77) - 0.5) * amp * 0.5]);
    const segOn = (x) => K.vn1(x * fr * 0.5 + id * 5.3, 79) > 0.28;
    let run = [];
    const flush = () => {
      if (run.length < 3) { run = []; return; }
      ctx.beginPath(); run.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1] + th * 0.4) : ctx.moveTo(q[0], q[1] + th * 0.4)));
      for (let i = run.length - 1; i >= 0; i--) ctx.lineTo(run[i][0], run[i][1] + th * 2.6);
      ctx.closePath(); ctx.fillStyle = K.rgba('#4a2e18', 0.22 * near + 0.05); ctx.fill();
      ctx.beginPath(); run.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])));
      ctx.strokeStyle = K.rgba('#ffe4b8', 0.3 * near + 0.07); ctx.lineWidth = th; ctx.stroke();
      run = [];
    };
    for (const q of pts) { if (segOn(q[0])) run.push(q); else flush(); }
    flush();
  }
  // pebbles near the lens, with long shadows away from the light
  for (let i = 0; i < 9; i++) {
    const d = depth(0.5 + K.rnd(i, 81) * 4.0); if (d > 5) continue;
    const y = hz + Hc / d, x = K.rnd(i, 82) * W, r = (14 + K.rnd(i, 83) * 16) / d * 0.6;
    if (y > H + 40) continue;
    ctx.save(); ctx.globalAlpha = 0.4; ctx.translate(x, y); ctx.transform(1, 0, 1.6, 0.25, 0, 0); ctx.drawImage(K.glowSprite('#1a0e06'), 0, -r * 2.4, r * 2.4, r * 2.4); ctx.restore();
    ctx.fillStyle = K.shade('#9a7a5a', (K.rnd(i, 84) - 0.5) * 0.3); ctx.beginPath(); ctx.ellipse(x, y - r * 0.4, r, r * 0.6, 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = K.rgba('#ffe8c0', 0.45); ctx.beginPath(); ctx.ellipse(x - r * 0.35, y - r * 0.65, r * 0.4, r * 0.18, -0.2, 0, K.TAU); ctx.fill();
  }
  // a few grains catching the light
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 26; i++) {
    const x = K.rnd(i, 91) * W, y = hz + 160 + Math.pow(K.rnd(i, 92), 0.7) * (H - hz - 160), tw = Math.max(0, Math.sin(t * (2 + 3 * K.rnd(i, 93)) + i * 2.1));
    const r = (0.8 + 1.6 * K.rnd(i, 94)) * (0.5 + (y - hz) / 900);
    ctx.globalAlpha = 0.55 * tw * tw * tw; ctx.fillStyle = '#fff4d8'; ctx.beginPath(); ctx.arc(x, y, r, 0, K.TAU); ctx.fill();
  }
  ctx.restore();
  // fine sand blown low across the ground by the wind
  K.emit(t, { rate: 30, life: 1.6, t0: 34, seed: 71 }, (k, age, uu, r) => {
    const y = hz + 120 + r(0) * (H - hz - 120), x = -60 + uu * (W + 160) * (0.8 + 0.4 * r(1)), a = Math.sin(Math.PI * uu) * 0.35;
    ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = '#f4dcb0'; ctx.lineWidth = 1 + (y - hz) / 600; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 26 - (y - hz) / 40, y + 2); ctx.stroke(); ctx.restore();
  });
  // dry desert grass close to the lens at both sides (soft, out of focus)
  soft(ctx, 0.5, (c) => {
    for (const [x0, y0, sz, ph] of [[90, 1830 + 60 * camZ, 210, 0], [1000, 1760 + 70 * camZ, 170, 1.3]]) {
      c.lineCap = 'round';
      for (let k = 0; k < 15; k++) {
        const a = -Math.PI / 2 + (k / 14 - 0.5) * 2.0 + 0.05 * Math.sin(t * 1.6 + ph + k), L = sz * (0.6 + 0.4 * K.rnd(k, 31 + ph * 10));
        c.strokeStyle = K.shade('#7a6a3c', (K.rnd(k, 33) - 0.5) * 0.3); c.lineWidth = 5;
        c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(x0 + Math.cos(a) * L * 0.5, y0 + Math.sin(a) * L * 0.7, x0 + Math.cos(a) * L, y0 + Math.sin(a) * L * 0.95); c.stroke();
      }
    }
  });
  grade(ctx, P);
  K.motes(ctx, t, { n: 30, y0: hz - 200, y1: H, col: '#ffe8bf', a: 0.3, r: [1, 2.6], rise: 4, seed: 43, sway: 60 });
}

// ------------------------------------------------------------------ the shots
const anchorSeat = (a, dy = 26) => (a && a.s ? [a.sx + a.s * 0.04, Math.max(340, a.sy - a.s * 0.66 - dy)] : null);
const TOPC = [W / 2, 410];
// cover: after the prayer, dawn: the rows on the right, the man alone on the left by the rock
function S0(ctx, t) {
  // the strongest picture of the story: the rows bowing in the prayer, further off; the one man apart, sitting, in front
  // (a cover composition in depth: the rows are set back and drawn smaller; their front is beyond the right edge)
  const ts = 9.62 + 0.02 * t;
  const cam = cl(-293 - 5 * t, 1.75 + 0.01 * t, 1880);
  desertSet(ctx, cam, ts, todAt(24), { rowPos: (r, j) => ({ X: -232 + 95 * r + 12 * j, Y: GY - 150 - 22 * j, sc: 0.5 - 0.02 * j }) });
}
// before dawn: the camp; the last two men walk to the rows; the takbir (the title is on the screen)
function S1(ctx, t) {
  const cam = cl(kf(t, [[1.0, -640], [8.0, -440]]), kf(t, [[1.0, 0.8], [8.0, 0.9]]), kf(t, [[1.0, 1790], [8.0, 1760]]));
  desertSet(ctx, cam, t, todAt(t));
}
// the prayer, on the last rows (the front of the rows and the one who leads are beyond the right edge)
function S2a(ctx, t) {
  const cam = cl(kf(t, [[7.6, 120], [10.6, 175]]), kf(t, [[7.6, 1.42], [10.6, 1.5]]), kf(t, [[7.6, 1560], [10.6, 1580]]));
  desertSet(ctx, cam, t, todAt(t));
  ANCH.nar = TOPC;
}
function S2b(ctx, t) {
  const cam = cl(kf(t, [[10.2, 40], [11.8, 70]]), kf(t, [[10.2, 2.05], [11.8, 2.15]]), kf(t, [[10.2, 1460], [11.8, 1470]]));
  desertSet(ctx, cam, t, todAt(t));
  ANCH.nar = TOPC;
}
function S2c(ctx, t) {
  const cam = cl(kf(t, [[11.4, 150], [13.2, 120]]), kf(t, [[11.4, 1.66], [13.2, 1.72]]), kf(t, [[11.4, 1600], [13.2, 1610]]));
  desertSet(ctx, cam, t, todAt(t));
  ANCH.nar = TOPC;
}
// the prayer is over; the camera travels left over the empty sand to the man who sits alone
function S3(ctx, t) {
  const cam = cl(kf(t, [[13.0, 130], [14.4, 110], [17.4, -335], [19.8, -350]]), kf(t, [[13.0, 1.6], [14.4, 1.55], [17.4, 1.36], [19.8, 1.42]]), kf(t, [[13.0, 1610], [17.4, 1660], [19.8, 1665]]));
  desertSet(ctx, cam, t, todAt(t));
  ANCH.saw = TOPC;
}
// two-shot: the man in focus on the left; the rows, soft, at the right edge
function S4(ctx, t) {
  const cam = cl(kf(t, [[19.6, -160], [23.2, -176]]), kf(t, [[19.6, 1.08], [23.2, 1.12]]), kf(t, [[19.6, 1700], [23.2, 1700]]));
  desertSet(ctx, cam, t, todAt(t), { dofRows: true });
  ANCH.notpray = TOPC;
}
// close: he is called; he raises his head
function S5(ctx, t) {
  const cam = cl(kf(t, [[23.2, -372], [28.0, -364]]), kf(t, [[23.2, 2.2], [28.0, 2.36]]), kf(t, [[23.2, 1500], [28.0, 1510]]));
  desertSet(ctx, cam, t, todAt(t), { dofRows: true });
  ANCH.q = TOPC;
}
// medium: his answer (a hand on his chest, his eyes lowered)
function S6(ctx, t) {
  const cam = cl(kf(t, [[28.0, -306], [33.0, -318]]), kf(t, [[28.0, 1.86], [33.0, 1.96]]), kf(t, [[28.0, 1590], [33.0, 1595]]));
  const out = desertSet(ctx, cam, t, todAt(t), { dofRows: true });
  ANCH.ans = anchorSeat(out.L, 34);
}
// close: the water skin, flat and dry; lifted, it hangs empty; laid down
function S7(ctx, t) {
  const cam = cl(kf(t, [[33.0, -322], [36.4, -314]]), kf(t, [[33.0, 3.3], [36.4, 3.5]]), kf(t, [[33.0, 1450], [36.4, 1460]]));
  const out = desertSet(ctx, cam, t, todAt(t), { dofRows: true });
  ANCH.nowater = out.L ? [out.L.sx + out.L.s * 0.3, 560] : TOPC;
}
// low over the ground: the clean sand in the first light
function S8(ctx, t) {
  lowSet(ctx, t, todAt(t));
  ANCH.earth = TOPC;
}
// the sun rises; the light runs over the sand and reaches him; he lifts his head
function S9(ctx, t) {
  const cam = cl(kf(t, [[39.6, -330], [46.0, -200]]), kf(t, [[39.6, 1.5], [43.0, 1.3], [46.0, 1.06]]), kf(t, [[39.6, 1640], [46.0, 1700]]));
  desertSet(ctx, cam, t, todAt(t), { sweep: sweepU(t) });
  ANCH.suff = TOPC;
}
// morning: the plain in gold; birds; the hadith pages come over it
function S10(ctx, t) {
  const u = io(t, 46.0, 64.5);
  const cam = cl(K.lerp(-200, -290, u), K.lerp(1.06, 0.9, u), K.lerp(1700, 1760, u));
  desertSet(ctx, cam, t, todAt(t), { sweep: 1, flyAt: [47.2, 55.5] });
}
const SHOTS = [[0, S0, 0], [1.0, S1, 0.9], [8.0, S2a, 0.8], [10.4, S2b, 0.4], [11.6, S2c, 0.4], [13.0, S3, 0.5], [19.6, S4, 0.5], [23.2, S5, 0.4],
  [28.0, S6, 0.4], [33.0, S7, 0.4], [36.4, S8, 0.6], [39.6, S9, 0.6], [46.0, S10, 0.8]];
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
  style: 'story_desert', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 225, bottom: 1130 }, hookBias: 0.0,
  endRegion: { top: 220, bottom: 1180 }, endBias: 0.15,
  scrim: 0.42, vignette: 0.45, grain: 0.045,
};
