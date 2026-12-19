// h11289 «لا تفعلوا، إذا صلى أحدكم في رحله ثم أدرك الإمام ولم يصل، فليصل معه فإنها له نافلة» : STORY EPISODE (a narrated event).
// The hadith (Yazid ibn al-Aswad, through his son Jabir): «أنه صلى مع رسول الله ﷺ وهو غلام شاب، فلما صلى إذا رجلان لم يصليا في ناحية
// المسجد، فدعا بهما فجيء بهما ترعد فرائصهما، فقال: «ما منعكما أن تصليا معنا؟» قالا: قد صلينا في رحالنا، فقال: «لا تفعلوا، إذا صلى أحدكم
// في رحله ثم أدرك الإمام ولم يصل، فليصل معه فإنها له نافلة»». HadeethEnc: «صلى مع رسول الله ﷺ وهو شاب»; «وجد رجلين لم يصليا في جانب من
// جوانب المسجد»; «فأمر النبي ﷺ أصحابه أن يحضروهما، فجاؤوا بهما وهما يرتعدان ويضطربان من الخوف»; «قد صلينا في منازلنا»; «إذا صلى أحدكم في
// منزله، ثم أدرك الإمام وهو يصلي، فليصل معه».
// The film, in the hadith's order (only the hadith's events; the rest is neutral staging: the place, the light, walking):
//   0 cover   the early mosque (palm-frond roof on palm trunks, a sandy court): the rows stand in prayer in the shade (their
//             front beyond the right edge); apart, at the side of the court, two men sit on the sand
//   1 hook    the mosque in the morning: the last men walk to the rows; the two men sit at the side
//   2 «عن جابر بن يزيد بن الأسود، عن أبيه،» the narrator, a young man (teal robe, white cap, short black beard: an adult),
//             walks in across the court and takes his place in the last row
//   3 «أنه صلى مع رسول الله ﷺ وهو غلام شاب،» the prayer on the last rows: takbir, standing, (dissolve) bowing, (dissolve)
//             prostration and sitting. The camera stays on the back rows: the front and the one who leads are never seen
//   4 «فلما صلى إذا رجلان لم يصليا في ناحية المسجد،» the prayer is over; the camera travels left to the two men sitting apart
//   5 «فدعا بهما» two men of the rows (the companions: «فأمر أصحابه أن يحضروهما») walk over to them and call them
//   6 «فجيء بهما ترعد فرائصهما، فقال:» they are led forward; close: their shoulders and hands tremble
//   7 «ما منعكما أن تصليا معنا؟» tight two-shot: they stand facing right, heads lowered, trembling; the frame ends right in front
//             of them (nobody and nothing is shown where they look)
//   8 «قالا: قد صلينا في رحالنا، فقال:» one of them answers (an open hand); (dissolve) their lodging (رحالنا): a goat-hair tent,
//             a camel saddle (رحل) and bags: the two had prayed there, side by side, earlier in the morning
//   9 «لا تفعلوا،» close: they lift their heads a little; the trembling eases
//  10 «إذا صلى أحدكم في رحله ثم أدرك الإمام ولم يصل،» the ruling shown as its own situation (another day, golden light; "one of
//             you" = a man in a madder-red robe, not one of the two): he has prayed at his tent; he walks into the mosque while the
//             rows stand in prayer
//  11 «فليصل معه فإنها له نافلة» he joins the end of the last row, raises his hands and prays with them (bowing with the rows)
//  12 the camera pulls back over the mosque in the late light; doves fly; the hadith pages, the source, the brand.
// The Prophet ﷺ is NEVER shown in any form: no figure, hand, shadow, seat or place of his; his words are captions at the top;
// the rows are always cropped before their front. Faceless adult men only; no women, no children. Nothing for Allah.
// No text here: every string comes from render_data.
const MH = 360, GY = 300, FB = 170, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX, LO, LOX;
const ANCH = {}, A = {};

// ------------------------------------------------------------------ characters
const LK = {
  // the narrator, a young man: teal robe, white cap, short black beard
  Y: { skin: '#c9a07c', beard: '#1e1612', robe: '#2f6f6a', wrap: '#f4efe2', wrapStyle: 'cap', trousers: '#3e4a46' },
  // the two men: indigo robe + brown cloak + cream head-cloth / olive-brown robe + grey turban
  A: { skin: '#b98d68', beard: '#2a2018', robe: '#3c4a78', robe2: '#8a6a48', cloak: true, wrap: '#ece2cc', wrapStyle: 'ghutra', trousers: '#4a4032' },
  B: { skin: '#b4865f', beard: '#5a4a3a', robe: '#7a6236', wrap: '#d8d2c4', wrapStyle: 'turban', trousers: '#4e4030' },
  // "one of you" in the ruling: madder-red robe, cream cloak, white turban, grey beard
  G: { skin: '#c09272', beard: '#8a8378', robe: '#9a4a3a', robe2: '#e6d9bc', cloak: true, wrap: '#fbf8f0', wrapStyle: 'turban', trousers: '#5a4232' },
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

// ------------------------------------------------------------------ time of day
const BASEP = { top: '#4b7cba', mid: '#8db2d6', low: '#e7d8bf', hor: '#f7d9aa', sunA: 1, sunX: 0.5, sunH: 300, cw: 0.2, cloudA: 0.7,
  grade: '#ffe9cc', gradeA: 0.12, rim: '#ffd9a2', rimA: 0.6, key: '#fff0d2', keyA: 0.18, dir: -1, hazeC: '#f3dcb8', hazeA: 0.3,
  dust: 0.2, shadowA: 0.42, glowC: '#ffe0a8', glowA: 0.1, shadowL: 1 };
const T = (o) => ({ ...BASEP, ...o });
const TOD = {
  morning: T({ top: '#4676b6', mid: '#8bb0d4', low: '#ecd6b6', hor: '#f8d8a6', sunX: 0.14, sunH: 420, cw: 0.25, grade: '#ffeed8', gradeA: 0.12,
    rim: '#ffe2b8', rimA: 0.62, key: '#fff0d2', keyA: 0.2, dir: -1, dust: 0.24, glowA: 0.06, shadowL: 1.1 }),
  early: T({ top: '#2e4a80', mid: '#7088b4', low: '#e0aa98', hor: '#ffc890', sunX: 0.12, sunH: 70, cw: 0.55, cloudA: 0.7, grade: '#c8b4d8', gradeA: 0.2,
    rim: '#ffc07a', rimA: 0.85, key: '#ffd4a8', keyA: 0.18, dir: -1, hazeC: '#dcae9e', hazeA: 0.34, dust: 0.3, glowC: '#ffa860', glowA: 0.2, shadowL: 1.7 }),
  golden: T({ top: '#3f5a96', mid: '#a88a98', low: '#f2b07a', hor: '#ffd08a', sunX: 0.14, sunH: 300, cw: 0.9, grade: '#ffc890', gradeA: 0.24,
    rim: '#ffc27a', rimA: 0.9, key: '#ffd8a8', keyA: 0.2, dir: -1, hazeC: '#f0b080', hazeA: 0.32, dust: 0.42, glowC: '#ffb868', glowA: 0.16, shadowL: 1.6 }),
  late: T({ top: '#34477e', mid: '#9a7a8e', low: '#ee9c6e', hor: '#ffc07a', sunX: 0.13, sunH: 170, cw: 1, cloudA: 0.75, grade: '#f8b080', gradeA: 0.28,
    rim: '#ffb870', rimA: 0.95, key: '#ffcf9a', keyA: 0.18, dir: -1, hazeC: '#e8a080', hazeA: 0.34, dust: 0.36, glowC: '#ffa860', glowA: 0.2, shadowL: 1.9 }),
};
const todMain = (t) => K.palAt(t, [[0, T({ ...TOD.morning, sunH: 380 })], [45, T({ ...TOD.morning, sunH: 470 })]]);
const todGold = (t) => K.palAt(t, [[45, TOD.golden], [58, TOD.golden], [74.6, TOD.late]]);

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const REST = [[-0.02, -0.5], [0.02, -0.49]];
const CLASP = [[0.07, -0.5], [0.09, -0.51]];
const breathe = (t, ph = 0) => 0.006 * Math.sin(t * 1.9 + ph);
// trembling («ترعد فرائصهما»): a fast irregular shiver
const trem = (t, k, ph = 0) => k * (0.6 * Math.sin(t * 41 + ph) + 0.4 * Math.sin(t * 63 + 1.3 + ph * 1.7));
function turn(t, a, from, to, d = 0.3) {
  if (t <= a) return from; if (t >= a + d) return to;
  const u = (t - a) / d, f = K.lerp(from, to, (1 - Math.cos(Math.PI * u)) / 2);
  return Math.sign(f || to) * Math.max(0.14, Math.abs(f));
}
const cm = (X, z, hy) => ({ x: X, y: 0, z, hy, cx: W / 2 });
const cl = (X, z, sy, Y = GY) => cm(X, z, sy - Y * z);
// shade 0..1: under the palm-frond roof (soft key, warm bounce from the sunny court)
function light(P, o = {}) {
  const sh = o.shade ?? 0;
  return { dir: o.dir ?? P.dir, rim: P.rim, rimA: (o.rimA ?? P.rimA) * (1 - 0.55 * sh), key: P.key, keyA: P.keyA * (1 - 0.6 * sh),
    amb: sh > 0 ? '#3a2616' : '#ffe8c4', ambA: sh > 0 ? 0.16 * sh : 0.04, shadow: '#24182a', tex: 0.12 };
}
function castShadow(ctx, sx, sy, s, P, al = 1) {
  const L = P.shadowL;
  if (L <= 0.05) return;
  ctx.save(); ctx.globalAlpha = 0.2 * Math.min(1, L) * al;
  ctx.translate(sx, sy); ctx.transform(1, 0, -P.dir * L * 0.9, 0.12, 0, 0);
  ctx.drawImage(K.glowSprite('#1a0e06'), -s * 0.16, -s * 1.0, s * 0.32, s * 1.0);
  ctx.restore();
}
function man(ctx, cam, a, P, o = {}) {
  const [x0, y, z] = K.proj(cam, a.X, a.Y, 1), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  const x = x0 + (a.jx || 0) * s;
  a.sx = x; a.sy = y; a.s = s;
  if (x < -s || x > W + s || al <= 0.01) return a;
  if (!o.noShadow) castShadow(ctx, x, y, s * (a.pose.mode === 'stand' ? 1 : 0.6), P, al * (1 - 0.8 * (o.shade ?? 0)));
  K.figure(ctx, x, y, s, a.facing, a.pose, a.look, light(P, o), { shadowA: P.shadowA * al, alpha: al });
  return a;
}
function soft(dst, q, fn) {
  LOX.setTransform(1, 0, 0, 1, 0, 0); LOX.globalAlpha = 1; LOX.globalCompositeOperation = 'source-over'; LOX.clearRect(0, 0, LO.width, LO.height);
  LOX.setTransform(q, 0, 0, q, 0, 0); fn(LOX); LOX.setTransform(1, 0, 0, 1, 0, 0);
  dst.save(); dst.imageSmoothingEnabled = true; dst.imageSmoothingQuality = 'high';
  dst.drawImage(LO, 0, 0, W * q, H * q, 0, 0, W, H); dst.restore();
}

// ------------------------------------------------------------------ painting (setup)
function wallTex(x, w, h, col, seed, dens = 240) {
  for (let i = 0; i < (w * h) / dens; i++) {
    const cx = K.rnd(i, seed) * w, cy = -K.rnd(i, seed + 1) * h;
    K.dab(x, cx, cy, 18 + K.rnd(i, seed + 2) * 60, 3 + K.rnd(i, seed + 3) * 7, (K.rnd(i, seed + 4) - 0.5) * 0.25, K.shade(col, (K.rnd(i, seed + 5) - 0.5) * 0.16), 0.3, i + seed * 1000, 3);
  }
  const gg = x.createLinearGradient(0, -70, 0, 0); gg.addColorStop(0, K.rgba('#3a2414', 0)); gg.addColorStop(1, K.rgba('#3a2414', 0.3));
  x.fillStyle = gg; x.fillRect(-4, -70, w + 8, 74);
  for (let s = 0; s < w / 34; s++) {
    const sx = K.rr(s, seed + 10, 6, w - 6), L = K.rr(s, seed + 11, 30, 120);
    const sg = x.createLinearGradient(0, -h + 20, 0, -h + 20 + L); sg.addColorStop(0, K.rgba('#5a3e28', 0.14)); sg.addColorStop(1, K.rgba('#5a3e28', 0));
    x.fillStyle = sg; x.fillRect(sx, -h + 20, K.rr(s, seed + 12, 3, 8), L);
  }
}
function bricks(x, w, h, col, seed) {
  x.strokeStyle = K.rgba(K.shade(col, -0.35), 0.16); x.lineWidth = 1.6;
  for (let r = 0, y = -12; y > -h + 8; r++, y -= 26) {
    x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke();
    for (let u = (r % 2) * 30 + K.rnd(r, seed) * 20; u < w; u += 60 + K.rnd(r * 7 + u, seed) * 10) { x.beginPath(); x.moveTo(u, y); x.lineTo(u, y - 26); x.stroke(); }
  }
}
function paintClouds() {
  const base = K.paintSky({ w: 2160, h: 900, seed: 71, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.2, y1: 0.8, cover: 0.32, col: '#c9cfdc', lit: '#ffffff', litBottom: 0.75, sx: 700, sy: 70, flat: false } });
  return [base, K.tint(base, '#ff9c70', 0.6, { lift: '#ff8a70', liftA: 0.14 })];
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
// far: hills (a long ridge), the low town roofs with palm crowns (behind the mosque), open dunes (behind the lodgings)
function paintFar() {
  const ridge = K.paintRidge({ w: 2600, h: 520, seed: 23, top: 250, amp: 120, cells: 3, oct: 3, stops: [[0, '#9a8a8e'], [0.6, '#8a7c80'], [1, '#7a6e72']], paint: 0.6, rim: { col: '#ffe8cc', a: 0.3, w: 2 } });
  A.ridge = { variants: [ridge.c], p: 0.08, x0: -1300, y0: -420, tile: true };
  const [c, x] = K.mk(2600, 360);
  for (let i = 0; i < 46; i++) {
    const bx = K.rnd(i, 31) * 2600, bw = 70 + K.rnd(i, 32) * 120, bh = 40 + K.rnd(i, 33) * 70, base = 330 - K.rnd(i, 34) * 30;
    x.fillStyle = K.shade('#c9a884', (K.rnd(i, 35) - 0.5) * 0.12); x.fillRect(bx, base - bh, bw, bh + 40);
    x.fillStyle = K.rgba('#6a4a30', 0.35); x.fillRect(bx + bw * 0.3, base - bh * 0.6, 7, 10);
    x.fillStyle = K.rgba('#ffffff', 0.12); x.fillRect(bx, base - bh, bw, 4);
  }
  for (let i = 0; i < 26; i++) { const px = K.rnd(i, 41) * 2600, py = 250 - K.rnd(i, 42) * 80; x.strokeStyle = '#7a6a50'; x.lineWidth = 5; x.beginPath(); x.moveTo(px, 360); x.quadraticCurveTo(px + 8, (py + 360) / 2, px + 4, py); x.stroke(); palmCrown(x, px + 4, py, 46 + K.rnd(i, 43) * 20, 0, '#7f8a5a'); }
  A.town = { variants: [c], p: 0.3, x0: -1300, y0: -300 - (236 - FB), tile: true };
  const dune = K.paintRidge({ w: 2600, h: 420, seed: 27, top: 250, amp: 70, cells: 3, oct: 3, stops: [[0, '#d8b48a'], [0.5, '#c8a07a'], [1, '#b08a64']], paint: 0.7, rim: { col: '#ffe8cc', a: 0.4, w: 2 } });
  A.dune = { variants: [dune.c], p: 0.25, x0: -1300, y0: -330 - (236 - FB), tile: true };
}
// sandy ground (tileable): the mosque court (pebbles strewn) or the open ground at the lodgings (trodden, footprints)
function paintGround(seed, pebbles) {
  const [c, x] = K.mk(2400, 1500);
  const g = x.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, '#d8bf98'); g.addColorStop(0.3, '#cfb58c'); g.addColorStop(1, '#a88c66');
  x.fillStyle = g; x.fillRect(0, 0, 2400, 1500);
  for (let i = 0; i < 900; i++) {
    const cx = K.rnd(i, seed) * 2400, cy = Math.pow(K.rnd(i, seed + 1), 0.9) * 1500, L = (20 + K.rnd(i, seed + 2) * 70) * (0.6 + cy / 900);
    const col = K.shade('#c8ad84', (K.rnd(i, seed + 3) - 0.5) * 0.2);
    for (const ox of [-2400, 0, 2400]) K.dab(x, cx + ox, cy, L, 3 + cy / 300, 0, col, 0.25, i + seed * 99, 3);
  }
  const n = pebbles ? 1400 : 300;
  for (let i = 0; i < n; i++) {
    const cx = K.rnd(i, seed + 5) * 2400, cy = 10 + Math.pow(K.rnd(i, seed + 6), 0.8) * 1480, r = (1.2 + K.rnd(i, seed + 7) * (pebbles ? 3.2 : 2.4)) * (0.6 + cy / 900);
    x.fillStyle = K.rgba('#5a4026', 0.22); x.beginPath(); x.ellipse(cx + r * 0.3, cy + r * 0.3, r * 1.3, r * 0.6, 0, 0, K.TAU); x.fill();
    x.fillStyle = K.shade(pebbles ? '#b49a7a' : '#a88a66', (K.rnd(i, seed + 8) - 0.5) * 0.4); x.beginPath(); x.ellipse(cx, cy, r * 1.2, r * 0.7, 0, 0, K.TAU); x.fill();
    x.fillStyle = K.rgba('#fff4dc', 0.3); x.beginPath(); x.ellipse(cx - r * 0.3, cy - r * 0.25, r * 0.5, r * 0.22, 0, 0, K.TAU); x.fill();
  }
  if (!pebbles) {
    for (let i = 0; i < 60; i++) {
      const cx = K.rnd(i, seed + 9) * 2400, cy = 40 + K.rnd(i, seed + 10) * 1440, sz = (8 + K.rnd(i, seed + 11) * 14) * (0.6 + cy / 700);
      x.strokeStyle = K.shade('#8a7a4a', (K.rnd(i, seed + 12) - 0.5) * 0.3); x.lineWidth = 1.4 + cy / 900; x.lineCap = 'round';
      for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + (k / 8 - 0.5) * 2.2; x.beginPath(); x.moveTo(cx, cy); x.quadraticCurveTo(cx + Math.cos(a) * sz * 0.5, cy + Math.sin(a) * sz * 0.7, cx + Math.cos(a) * sz, cy + Math.sin(a) * sz * 0.9); x.stroke(); }
    }
    for (let i = 0; i < 140; i++) { const cx = K.rnd(i, seed + 13) * 2400, cy = 60 + K.rnd(i, seed + 14) * 300; x.fillStyle = 'rgba(96,62,36,0.14)'; x.beginPath(); x.ellipse(cx, cy, 8, 3, 0, 0, K.TAU); x.fill(); }
    x.globalCompositeOperation = 'destination-out';
    const fo = x.createLinearGradient(0, 0, 0, 70); fo.addColorStop(0, 'rgba(0,0,0,1)'); fo.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = fo; x.fillRect(0, 0, 2400, 70); x.globalCompositeOperation = 'source-over';
  }
  return c;
}
// the mosque's back wall (mud brick): a low court wall on the left (with the way in), the tall wall under the roof
const MW = { x0: -2400, w: 5000, h: 520, cy: 300 };
const ROOF = { X0: -60, H: 440, T: 120 };
const GATE = -1500;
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
  const gx = -MW.x0 + GATE;
  x.save(); x.globalCompositeOperation = 'destination-out'; x.fillRect(gx - 120, -MW.cy - 20, 240, MW.cy + 30); x.restore();
  x.fillStyle = K.shade(col, -0.2); x.fillRect(gx - 128, -MW.cy - 12, 10, MW.cy + 12); x.fillRect(gx + 118, -MW.cy - 12, 10, MW.cy + 12);
  // two small high openings in the tall wall (light and air)
  for (const wx of [-MW.x0 + 900, -MW.x0 + 2200, -MW.x0 + 3500]) {
    x.fillStyle = '#3a2618'; x.fillRect(wx, -h + 90, 46, 34);
    x.fillStyle = K.rgba('#ffe8c0', 0.25); x.fillRect(wx + 4, -h + 94, 38, 10);
  }
  return { c, X0: MW.x0 - pad, Y0: FB - h - top, w: w + 2 * pad, h: h + top + 6 };
}
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H); [LO, LOX] = K.mk(W / 2, H / 2);
  A.clouds = paintClouds();
  paintFar();
  A.court = paintGround(337, true);
  A.sand = paintGround(301, false);
  A.mwall = paintMosqueWall();
}

// ------------------------------------------------------------------ sky, far, ground, finish
function sky(ctx, cam, t, P) {
  const hz = cam.hy + (FB - 236) * cam.z - 40 * cam.z, g = ctx.createLinearGradient(0, hz - 1500, 0, hz + 30);
  g.addColorStop(0, P.top); g.addColorStop(0.45, P.mid); g.addColorStop(0.82, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, Math.max(0, Math.min(H, hz + 260)));
  if (P.sunA > 0.01) { const sx = P.sunX * W - cam.x * 0.02, sy = hz - P.sunH; K.glow(ctx, sx, sy, 520, P.glowC, 0.3 * P.sunA); K.sun(ctx, sx, sy, 30, P.sunA, { col: '#fff3d6', halo: P.glowC }); }
  const y = hz - 1450, drift = -(t * 8 + cam.x * 0.03);
  for (const [i, a] of [[0, 1 - P.cw], [1, P.cw]]) {
    if (a * P.cloudA < 0.01) continue;
    ctx.save(); ctx.globalAlpha = a * P.cloudA;
    const c = A.clouds[i], cw = c.width;
    for (let x = ((drift % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(c, x, y, cw, c.height);
    ctx.restore();
  }
}
function far(ctx, cam, P, open = false) {
  const hz = cam.hy + (FB - 236) * cam.z;
  K.drawLayer(ctx, cam, { ...A.ridge, y0: A.ridge.y0 + (FB - 236) }, 0);
  K.haze(ctx, hz - 60 * cam.z, 110, P.hazeC, P.hazeA);
  K.drawLayer(ctx, cam, open ? A.dune : A.town, 0);
  K.haze(ctx, hz - 10 * cam.z, 70, P.hazeC, P.hazeA * 0.7);
}
function grade(ctx, P) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.gradeA; ctx.fillStyle = P.grade; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function finish(ctx, cam, t, P, o = {}) {
  grade(ctx, P);
  if (P.glowA > 0 && !o.indoor) K.glow(ctx, P.sunX * W, cam.hy - 40 * cam.z - P.sunH * 0.6, 1300, P.glowC, P.glowA, 'lighter', 0.55);
  if (P.dust > 0.02) K.motes(ctx, t, { n: 26, y0: 500, y1: 1700, col: '#ffe8bf', a: P.dust * (o.indoor ? 1.4 : 1), r: [1.2, 3], rise: 8, seed: 93 });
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
// doves pecking on the court (world X range)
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

// ------------------------------------------------------------------ the mosque: roof, trunks, mats, shade, dapples
const COLS = { back: [-20, 600, 1220, 1760, 2300], front: [-20], YB: FB + 26, YF: GY + 210 };
function mat(ctx, cam, Y0, Y1) {
  const z = cam.z, [xa, ya] = K.proj(cam, ROOF.X0 + 90, Y0, 1), [xb, yb] = K.proj(cam, 2500, Y1, 1);
  if (xa > W) return;
  ctx.save(); ctx.globalAlpha = 0.85;
  ctx.fillStyle = '#9a7a46'; ctx.fillRect(xa, ya, xb - xa, yb - ya);
  ctx.strokeStyle = K.rgba('#6a4e2a', 0.45); ctx.lineWidth = Math.max(1, 1.4 * z);
  for (let k = 1; k < 7; k++) { const yy = K.lerp(ya, yb, k / 7); ctx.beginPath(); ctx.moveTo(xa, yy); ctx.lineTo(xb, yy); ctx.stroke(); }
  ctx.strokeStyle = K.rgba('#5a3a20', 0.6); ctx.lineWidth = Math.max(1, 3 * z); ctx.strokeRect(xa + 3 * z, ya + 2 * z, xb - xa - 6 * z, yb - ya - 4 * z);
  ctx.restore();
}
function jar(ctx, cam, X, Y) {
  const [x, y, z] = K.proj(cam, X, Y, 1), r = 46 * z;
  if (x < -100 || x > W + 100) return;
  ctx.save(); ctx.globalAlpha = 0.4; ctx.drawImage(K.glowSprite('#000000'), x - r * 1.4, y - r * 0.2, r * 2.8, r * 0.4); ctx.restore();
  ctx.strokeStyle = '#4a3220'; ctx.lineWidth = 6 * z; ctx.beginPath(); ctx.moveTo(x - r * 0.8, y); ctx.lineTo(x - r * 0.5, y - r * 1.1); ctx.moveTo(x + r * 0.8, y); ctx.lineTo(x + r * 0.5, y - r * 1.1); ctx.stroke();
  const g = ctx.createLinearGradient(x - r, 0, x + r, 0); g.addColorStop(0, '#8a5a38'); g.addColorStop(0.4, '#b27a4e'); g.addColorStop(1, '#6a4028');
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y - r * 1.7, r, r * 1.05, 0, 0, K.TAU); ctx.fill();
  ctx.fillRect(x - r * 0.36, y - r * 2.95, r * 0.72, r * 0.4);
  ctx.fillStyle = '#5a3a24'; ctx.beginPath(); ctx.ellipse(x, y - r * 2.95, r * 0.42, r * 0.1, 0, 0, K.TAU); ctx.fill();
}
function shadeBox(ctx, cam, x0, a) {
  const yTop = K.proj(cam, 0, GY, 1)[1] - (ROOF.H + 160) * cam.z;
  const g = ctx.createLinearGradient(x0 - 50 * cam.z, 0, x0 + 90 * cam.z, 0);
  g.addColorStop(0, 'rgba(40,24,12,0)'); g.addColorStop(1, `rgba(40,24,12,${a})`);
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
    if (x < -40) continue;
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
  ctx.fillStyle = K.rgba('#ffe4b0', 0.16); ctx.fillRect(x0, yt, W - x0 + 10, 4 * z);
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 60; i++) {
    const X = ROOF.X0 + 40 + K.rnd(i, 61) * 2600, x = K.proj(cam, X, 0, 1)[0]; if (x < x0 || x > W) continue;
    const y = inside ? K.lerp(Math.max(-10, yt - 900 * z), yt, K.rnd(i, 62)) : K.lerp(yt - 18 * z, yb - 8 * z, K.rnd(i, 62)), r = (2 + 4 * K.rnd(i, 63)) * z;
    ctx.fillStyle = K.rgba('#fff0c8', 0.25 + 0.2 * Math.sin(t * 0.7 + i)); ctx.beginPath(); ctx.ellipse(x, y, r * 1.8, r, 0, 0, K.TAU); ctx.fill();
  }
  ctx.restore();
}
function dapples(ctx, cam, t, P, roofEdge) {
  const z = cam.z, slope = P.dir > 0 ? -0.35 : 0.35;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 22; i++) {
    const X = ROOF.X0 + 120 + K.rnd(i, 71) * 2500 + 20 * Math.sin(t * 0.2 + i), Y = FB + 40 + K.rnd(i, 72) * 420;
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
// o: {rows: [actors], dofRows, dof, sharp: [who], inside, lift, front, flyAt: [t], doves}
function mosqueSet(ctx, cam, t, P, actors, o = {}) {
  sky(ctx, cam, t, P);
  far(ctx, cam, P);
  const list = [];
  list.push({ Y: FB - 2, f: () => facadeSprite(ctx, cam, A.mwall) });
  for (const [X, h, ph] of [[-1150, 620, 0], [-1900, 680, 1.1], [-700, 560, 2.4], [-2500, 640, 0.6]]) list.push({ Y: FB - 30, f: () => palm(ctx, cam, t, X, FB - 40, h, P, ph) });
  ground(ctx, cam, A.court, FB - 4);
  const roofEdge = K.proj(cam, ROOF.X0, 0, 1)[0];
  list.push({ Y: FB - 1.5, f: () => shadeBox(ctx, cam, roofEdge, 0.42) });
  list.push({ Y: FB - 1.2, f: () => { mat(ctx, cam, FB + 46, GY - 14); mat(ctx, cam, GY + 4, GY + 70); } });
  list.push({ Y: FB + 40, f: () => jar(ctx, cam, -520, FB + 40) });
  for (const X of COLS.back) list.push({ Y: COLS.YB, f: () => trunk(ctx, cam, X, COLS.YB, P, 0.75, o.lift || 0) });
  if (o.doves !== false) doves(ctx, cam, t, list, -1350, 5, GY + 60);
  const out = {};
  const shOf = (a) => K.clamp((a.X - ROOF.X0 + 60) / 160);
  const R = (o.rows || []).filter((a) => { const [x, , z] = K.proj(cam, a.X, a.Y, 1), s = MH * z * (a.sc || 1); return x > -s && x < W + s; });
  if (o.dofRows) {
    R.sort((p, q) => p.Y - q.Y);
    if (R.length) list.push({ Y: GY + 51, f: () => soft(ctx, 0.42, (c) => { for (const a of R) man(c, cam, a, P, { shade: shOf(a) }); }) });
  } else for (const a of R) list.push({ Y: a.Y, f: () => { man(ctx, cam, a, P, { shade: shOf(a) }); out[a.who] = a; } });
  for (const a of actors) {
    list.push({ Y: a.Y, f: () => {
      const blur = o.dof && !(o.sharp || []).includes(a.who);
      if (blur) soft(ctx, 0.4, (c) => man(c, cam, a, P, { shade: shOf(a) })); else man(ctx, cam, a, P, { shade: shOf(a) });
      out[a.who] = a;
    } });
  }
  if (o.front) for (const X of COLS.front) list.push({ Y: COLS.YF, f: () => trunk(ctx, cam, X, COLS.YF, P, 1, o.lift || 0) });
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  dapples(ctx, cam, t, P, roofEdge);
  roof(ctx, cam, t, P, !!o.inside, o.lift || 0);
  finish(ctx, cam, t, P);
  for (const f of o.flyAt || []) flyingDoves(ctx, cam, t, f, 7, 640);
  return out;
}

// ------------------------------------------------------------------ the lodgings (رحالنا): tents, a camel saddle, bags
// a goat-hair tent (dark woven cloth, three poles, an open front) at world X (centre), depth Y; L = half width
function tentHair(ctx, cam, X, Y, P, L = 300, hgt = 230) {
  const [x, y, z] = K.proj(cam, X, Y, 1), l = L * z, h = hgt * z;
  if (x + l < -40 || x - l > W + 40) return;
  ctx.save();
  ctx.globalAlpha = 0.4; ctx.drawImage(K.glowSprite('#000000'), x - l * 1.15, y - 18 * z, l * 2.3, 36 * z); ctx.globalAlpha = 1;
  // guy ropes to pegs
  ctx.strokeStyle = K.rgba('#3a2a1c', 0.7); ctx.lineWidth = Math.max(1, 2 * z);
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x + s * l, y - h * 0.6); ctx.lineTo(x + s * (l + 120 * z), y + 6 * z); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x + s * l * 0.5, y - h * 0.98); ctx.lineTo(x + s * (l + 60 * z), y + 10 * z); ctx.stroke(); }
  // back cloth and the dark inside
  const col = K.mix('#3e2c20', P.hazeC, 0.06);
  ctx.fillStyle = K.shade(col, -0.25);
  ctx.beginPath(); ctx.moveTo(x - l * 0.92, y); ctx.lineTo(x - l * 0.92, y - h * 0.56); ctx.lineTo(x + l * 0.92, y - h * 0.56); ctx.lineTo(x + l * 0.92, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#160e08'; ctx.fillRect(x - l * 0.7, y - h * 0.52, l * 1.4, h * 0.52);
  // a rug and a bag inside, barely seen
  ctx.fillStyle = K.rgba('#8a3a2a', 0.55); ctx.fillRect(x - l * 0.6, y - h * 0.08, l * 0.9, h * 0.08);
  ctx.fillStyle = K.rgba('#6a5034', 0.6); ctx.beginPath(); ctx.ellipse(x + l * 0.36, y - h * 0.12, l * 0.14, h * 0.1, 0, 0, K.TAU); ctx.fill();
  // the roof cloth: sagging between three poles, woven bands
  const pk = [[-l, -h * 0.6], [-l * 0.5, -h * 0.96], [0, -h * 0.82], [l * 0.5, -h * 0.98], [l, -h * 0.6]];
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x + pk[0][0], y + pk[0][1]);
  for (let i = 1; i < pk.length; i++) { const p0 = pk[i - 1], p1 = pk[i]; ctx.quadraticCurveTo(x + (p0[0] + p1[0]) / 2, y + Math.max(p0[1], p1[1]) + h * 0.04, x + p1[0], y + p1[1]); }
  ctx.lineTo(x + l * 1.02, y - h * 0.46); ctx.lineTo(x - l * 1.02, y - h * 0.46); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#6e5844', 0.6); ctx.lineWidth = Math.max(1, 3 * z);
  for (const v of [0.53, 0.62, 0.72]) { ctx.beginPath(); ctx.moveTo(x - l * 1.0, y - h * v); ctx.lineTo(x + l * 1.0, y - h * v); ctx.stroke(); }
  ctx.fillStyle = K.rgba('#ffe0b8', 0.14 * (P.rimA ?? 0.6)); ctx.fillRect(x - l, y - h * 0.98, l * 0.9, h * 0.06);
  // poles at the open front
  ctx.strokeStyle = '#5a3e26'; ctx.lineWidth = Math.max(1.5, 6 * z);
  for (const u of [-0.7, 0, 0.7]) { ctx.beginPath(); ctx.moveTo(x + u * l, y); ctx.lineTo(x + u * l, y - h * (u ? 0.5 : 0.8)); ctx.stroke(); }
  ctx.restore();
}
// a light canvas tent (an A-frame of pale cloth) for the lodging in the ruling
function tentCloth(ctx, cam, X, Y, P, L = 170, hgt = 250) {
  const [x, y, z] = K.proj(cam, X, Y, 1), l = L * z, h = hgt * z;
  if (x + l < -40 || x - l > W + 40) return;
  ctx.save();
  ctx.globalAlpha = 0.4; ctx.drawImage(K.glowSprite('#000000'), x - l * 1.3, y - 16 * z, l * 2.6, 32 * z); ctx.globalAlpha = 1;
  ctx.strokeStyle = K.rgba('#3a2a1c', 0.6); ctx.lineWidth = Math.max(1, 2 * z);
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x, y - h); ctx.lineTo(x + s * (l + 100 * z), y + 8 * z); ctx.stroke(); }
  const g = ctx.createLinearGradient(x - l, 0, x + l, 0); g.addColorStop(0, '#e6d6b4'); g.addColorStop(0.5, '#d2bf98'); g.addColorStop(1, '#a8946e');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - l, y); ctx.lineTo(x, y - h); ctx.lineTo(x + l, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#20160e'; ctx.beginPath(); ctx.moveTo(x - l * 0.34, y); ctx.lineTo(x, y - h * 0.66); ctx.lineTo(x + l * 0.34, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#c8b48c'; ctx.beginPath(); ctx.moveTo(x - l * 0.34, y); ctx.lineTo(x, y - h * 0.66); ctx.lineTo(x - l * 0.12, y); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#7a6646', 0.5); ctx.lineWidth = Math.max(1, 2 * z);
  for (const v of [0.3, 0.6]) { ctx.beginPath(); ctx.moveTo(x - l * (1 - v), y - h * v); ctx.lineTo(x + l * (1 - v), y - h * v); ctx.stroke(); }
  ctx.strokeStyle = '#5a3e26'; ctx.lineWidth = Math.max(1.5, 5 * z); ctx.beginPath(); ctx.moveTo(x, y - h - 14 * z); ctx.lineTo(x, y - h * 0.66); ctx.stroke();
  ctx.restore();
}
// the camel saddle (رحل): a padded base with a wooden arch at the front and at the back, a cloth thrown over it
function saddle(ctx, cam, X, Y, P, k = 1) {
  const [x, y, z] = K.proj(cam, X, Y, 1), s = 120 * z * k;
  if (x < -2 * s || x > W + 2 * s) return;
  ctx.save();
  ctx.globalAlpha = 0.4; ctx.drawImage(K.glowSprite('#000000'), x - s * 1.2, y - s * 0.12, s * 2.4, s * 0.26); ctx.globalAlpha = 1;
  ctx.fillStyle = '#7a5236'; ctx.beginPath(); ctx.ellipse(x - s * 0.45, y - s * 0.18, s * 0.5, s * 0.2, 0, 0, K.TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x + s * 0.45, y - s * 0.18, s * 0.5, s * 0.2, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#9a3a2a'; ctx.beginPath(); ctx.moveTo(x - s * 0.9, y - s * 0.3); ctx.quadraticCurveTo(x, y - s * 0.52, x + s * 0.9, y - s * 0.3);
  ctx.lineTo(x + s * 0.8, y - s * 0.04); ctx.lineTo(x - s * 0.8, y - s * 0.04); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#e0b860'; ctx.lineWidth = Math.max(1, s * 0.03); ctx.beginPath(); ctx.moveTo(x - s * 0.8, y - s * 0.08); ctx.lineTo(x + s * 0.8, y - s * 0.08); ctx.stroke();
  ctx.strokeStyle = '#4e3320'; ctx.lineWidth = Math.max(2, s * 0.09); ctx.lineCap = 'round';
  for (const ax of [-0.55, 0.55]) { ctx.beginPath(); ctx.moveTo(x + (ax - 0.22) * s, y - s * 0.34); ctx.quadraticCurveTo(x + ax * s, y - s * 1.0, x + (ax + 0.22) * s, y - s * 0.34); ctx.stroke(); }
  ctx.lineWidth = Math.max(1.5, s * 0.05); ctx.beginPath(); ctx.moveTo(x - s * 0.55, y - s * 0.74); ctx.lineTo(x + s * 0.55, y - s * 0.74); ctx.stroke();
  ctx.restore();
}
function bags(ctx, cam, X, Y, P) {
  const [x, y, z] = K.proj(cam, X, Y, 1), s = 100 * z;
  if (x < -3 * s || x > W + 3 * s) return;
  const c1 = '#7a5236', c2 = '#9a8462';
  ctx.save(); ctx.globalAlpha = 0.4; ctx.drawImage(K.glowSprite('#000000'), x - 1.4 * s, y - 0.15 * s, 2.8 * s, 0.3 * s); ctx.restore();
  ctx.fillStyle = c1; ctx.beginPath(); ctx.roundRect(x - 1.2 * s, y - 0.62 * s, 0.9 * s, 0.62 * s, 0.18 * s); ctx.fill();
  ctx.fillStyle = K.shade(c1, -0.25); ctx.fillRect(x - 1.2 * s, y - 0.4 * s, 0.9 * s, 0.06 * s);
  ctx.fillStyle = c2; ctx.beginPath(); ctx.ellipse(x + 0.4 * s, y - 0.22 * s, 0.6 * s, 0.22 * s, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.shade(c2, -0.3); ctx.lineWidth = 0.05 * s;
  for (const u of [-0.25, 0.25]) { ctx.beginPath(); ctx.moveTo(x + (0.4 + u) * s, y - 0.44 * s); ctx.lineTo(x + (0.4 + u) * s, y); ctx.stroke(); }
}
// o: {memory: 0..1 (a soft warm grade and a vignette for the remembered morning)}
function campSet(ctx, cam, t, P, actors, o = {}) {
  sky(ctx, cam, t, P);
  far(ctx, cam, P, true);
  const list = [];
  for (const [X, h, ph] of [[-900, 560, 0.3], [-620, 620, 1.4], [1500, 600, 2.2], [1820, 540, 0.9]]) list.push({ Y: FB - 20, f: () => palm(ctx, cam, t, X, FB - 30, h, P, ph) });
  { const yb = K.proj(cam, 0, -40, 1)[1]; ctx.fillStyle = K.mix('#cdb48a', P.hazeC, 0.35); ctx.fillRect(0, yb, W, H - yb); }
  ground(ctx, cam, A.sand, -10);
  list.push({ Y: FB + 40, f: () => tentHair(ctx, cam, -260, FB + 40, P) });
  list.push({ Y: FB + 60, f: () => saddle(ctx, cam, -560, FB + 60, P, 1.05) });
  list.push({ Y: FB + 70, f: () => bags(ctx, cam, -720, FB + 70, P) });
  list.push({ Y: FB + 50, f: () => tentCloth(ctx, cam, 720, FB + 50, P) });
  list.push({ Y: FB + 66, f: () => saddle(ctx, cam, 500, FB + 66, P, 0.95) });
  list.push({ Y: FB + 80, f: () => bags(ctx, cam, 1080, FB + 80, P) });
  const out = {};
  for (const a of actors) list.push({ Y: a.Y, f: () => { man(ctx, cam, a, P); out[a.who] = a; } });
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  finish(ctx, cam, t, P);
  const m = o.memory || 0;
  if (m > 0.01) {
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = 0.22 * m; ctx.fillStyle = '#e8c89a'; ctx.fillRect(0, 0, W, H); ctx.restore();
    const g = ctx.createRadialGradient(W / 2, H * 0.62, H * 0.28, W / 2, H * 0.62, H * 0.78);
    g.addColorStop(0, 'rgba(30,18,10,0)'); g.addColorStop(1, `rgba(30,18,10,${0.5 * m})`);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  }
  return out;
}

// ------------------------------------------------------------------ the prayer (rows facing right; their front is never in frame)
const EARS = [[0.05, -0.9], [0.08, -0.9]], CHEST = [[0.08, -0.62], [0.1, -0.63]], KNEES = [[0.1, -0.3], [0.12, -0.31]];
function prayPose(tk, fold, ruku, tb) {
  let hf = mixP(REST[0], EARS[0], tk), hn = mixP(REST[1], EARS[1], tk);
  hf = mixP(hf, CHEST[0], fold * (1 - tk)); hn = mixP(hn, CHEST[1], fold * (1 - tk));
  hf = mixP(hf, KNEES[0], ruku); hn = mixP(hn, KNEES[1], ruku);
  return K.standPose({ lean: 1.2 * ruku, hands: [hf, hn], headTilt: -0.05 * tk + 0.12 * ruku + 0.05 * fold * (1 - ruku) + breathe(tb) });
}
// the pose at prayer time pt (0 = takbir): standing, bowing (3.0–4.6), prostration (5.0), sitting, prostration (7.3), sitting
function prayAt(pt, tb, ph = 0) {
  if (pt < 0) return K.standPose({ hands: REST, headTilt: 0.04 + breathe(tb, ph) });
  if (pt < 5.0) {
    const tk = pulse(pt, 0, 0.3, 0.5, 0.8), fold = io(pt, 0.5, 0.8) * (1 - io(pt, 4.25, 4.6));
    const ruku = io(pt, 3.0, 3.4) * (1 - io(pt, 4.2, 4.6));
    return prayPose(tk, fold, ruku, tb + ph);
  }
  if (pt < 6.3) return K.prostratePose(K.lerp(0.45, 1, io(pt, 5.0, 5.45)));
  if (pt < 7.3) return K.prostratePose(1 - io(pt, 6.3, 6.75));
  if (pt < 8.3) return K.prostratePose(io(pt, 7.3, 7.75));
  if (pt < 8.75) return K.prostratePose(1 - io(pt, 8.3, 8.75));
  const rest = io(pt, 9.6, 10.2);
  return K.kneelPose({ lean: 0.04 - 0.03 * rest, hands: [mixP([0.11, -0.2], [0.14, -0.17], rest), mixP([0.13, -0.19], [0.16, -0.16], rest)], headTilt: 0.12 - 0.06 * rest + breathe(tb, ph) + 0.02 * Math.sin(tb * 0.5 + ph) * rest });
}
const ROW = { X0: 150, DX: 165, n: 8, m: 4 };
const rowPos = (r, j) => ({ X: ROW.X0 + ROW.DX * r + 22 * j, Y: GY + 50 - 40 * j, sc: 1 - 0.035 * j });
// o: {skip(r, j), seq2 (the ruling: the narrator is not in these rows)}
function rowMen(pt, tb, o = {}) {
  const out = [];
  for (let r = 0; r < ROW.n; r++) for (let j = 0; j < ROW.m; j++) {
    if (o.skip && o.skip(r, j)) continue;
    const p = rowPos(r, j), i = r * ROW.m + j, d = 0.03 * ((i * 7) % 5);
    const yaz = r === 0 && j === 0 && !o.seq2;
    const a = { who: yaz ? 'Y' : `R${r}${j}`, X: p.X, Y: p.Y, sc: p.sc, facing: 1, look: yaz ? LK.Y : ROWLOOKS[(i * 3 + r) % ROWLOOKS.length] };
    a.pose = prayAt(pt - d, tb, i);
    out.push(a);
  }
  return out;
}
const LOOK_C1 = ROWLOOKS[(2 * 3) % 8], LOOK_C2 = ROWLOOKS[(3 * 3) % 8];

// ------------------------------------------------------------------ the actors
const walk = (a, dist, lean = 0.05) => { a.pose = K.walkPose(dist / MH, { lean }); return a; };
// the last two men walk in from the court and take their places in the last row (hook)
function joiners(t) {
  return [2, 3].map((j) => {
    const p = rowPos(0, j), X0 = j === 2 ? -760 : -840, t0 = j === 2 ? 1.0 : 1.2, t1 = 6.1;
    const a = { who: `J${j}`, X: p.X, Y: p.Y, sc: p.sc, facing: 1, look: j === 2 ? LOOK_C1 : LOOK_C2 };
    if (t >= t1) { a.pose = K.standPose({ hands: REST, headTilt: 0.04 + breathe(t, j) }); return a; }
    const u = K.prog(t, t0, t1);
    a.X = K.lerp(X0, p.X, u * 0.9 + 0.1 * io(t, t0, t1));
    return walk(a, a.X - X0);
  });
}
// the narrator walks in across the court to his place in the last row (r0 j0)
const YW = { X0: -650, t0: 7.6, t1: 12.3 };
function yazidWalk(t) {
  const p = rowPos(0, 0), a = { who: 'Y', X: p.X, Y: p.Y, sc: p.sc, facing: 1, look: LK.Y };
  if (t >= YW.t1) { a.pose = K.standPose({ hands: REST, headTilt: 0.04 + breathe(t) }); return a; }
  const u = K.prog(t, YW.t0, YW.t1);
  a.X = K.lerp(YW.X0, p.X, 0.86 * u + 0.14 * io(t, YW.t0, YW.t1));
  return walk(a, a.X - YW.X0, 0.04);
}
// the two men sitting apart at the side of the court
const AP = { X: -330, Y: GY - 4 }, BP = { X: -235, Y: GY + 34 };
function twoSit(t) {
  const look = io(t, 27.4, 27.9), tk = io(t, 27.9, 28.6);
  const mk = (who, P, ph) => {
    const a = { who, X: P.X, Y: P.Y, facing: 1, look: LK[who], sc: 1 };
    const hd = K.lerp(0.24, 0.06, look) + breathe(t, ph) + 0.012 * Math.sin(t * 0.4 + ph) + trem(t, 0.008 * tk, ph);
    a.pose = K.sitPose({ lean: 0.08 - 0.05 * look, hands: [[0.17, -0.17], [0.19 + trem(t, 0.004 * tk, ph), -0.16]], headTilt: hd });
    a.jx = trem(t, 0.0015 * tk, ph);
    return a;
  };
  return [mk('A', AP, 0), mk('B', BP, 1.7)];
}
// the two companions: rise from the last row, walk over, call them (one beckons, then turns and leads)
const C1P = { X: -110, Y: GY + 20 }, C2P = { X: -50, Y: GY - 24 };
function companionsCall(t) {
  const mk = (who, look, from, to, t0, t1) => {
    const a = { who, X: to.X, Y: to.Y, facing: -1, look, sc: 1 };
    if (t < t1) { const u = K.prog(t, t0, t1); a.X = K.lerp(from.X, to.X, u); a.Y = K.lerp(from.Y, to.Y, u); return walk(a, from.X - a.X); }
    return a;
  };
  const p2 = rowPos(0, 2), p3 = rowPos(0, 3);
  const C1 = mk('C1', LOOK_C1, p2, C1P, 25.3, 27.4), C2 = mk('C2', LOOK_C2, p3, C2P, 25.5, 27.5);
  if (t >= 27.4) {
    const call = pulse(t, 27.55, 27.85, 28.05, 28.3), lead = io(t, 28.55, 28.85);
    C1.facing = turn(t, 28.25, -1, 1, 0.3);
    const hn = mixP(mixP(REST[1], [0.36, -0.62], call), [0.4, -0.72], lead);
    C1.pose = K.standPose({ lean: 0.03 + 0.05 * call, hands: [REST[0], hn], headTilt: 0.05 + breathe(t) });
  }
  if (t >= 27.5) { C2.facing = turn(t, 28.4, -1, 1, 0.3); C2.pose = K.standPose({ hands: REST, headTilt: 0.06 + breathe(t, 2) }); }
  return [C1, C2];
}
// they are led forward: the companions walk ahead, the two follow, trembling
const V5 = 135, T5 = 29.3;
function ledForward(t) {
  const d = Math.max(0, t - T5) * V5, u = io(t, T5, T5 + 1.4);
  const mk = (who, look, P, Y1, dl, lean, ph) => {
    const a = { who, X: P.X + d, Y: K.lerp(P.Y, Y1, u), facing: 1, look, sc: 1 };
    if (t < T5) a.pose = K.standPose({ hands: REST, headTilt: 0.06 });
    else walk(a, d + dl * MH, lean);
    return a;
  };
  const C1 = mk('C1', LOOK_C1, C1P, GY + 60, 0.1, 0.04, 0), C2 = mk('C2', LOOK_C2, C2P, GY + 6, 0.4, 0.04, 1);
  const A_ = mk('A', LK.A, AP, GY + 84, 0.25, 0.08, 2), B_ = mk('B', LK.B, BP, GY + 116, 0.55, 0.08, 3);
  for (const [a, ph] of [[A_, 0], [B_, 1.7]]) {
    a.pose.headTilt = (a.pose.headTilt || 0) + 0.14 + trem(t, 0.014, ph);
    a.pose.lean += trem(t + 0.3, 0.008, ph);
    a.pose.hands = [mixP(a.pose.hands[0], CLASP[0], 0.55), mixP(a.pose.hands[1], CLASP[1], 0.55)].map((h, i) => [h[0] + trem(t, 0.006, ph + i), h[1] + trem(t + 0.1, 0.006, ph + i)]);
    a.jx = trem(t, 0.0022, ph);
  }
  return [C1, C2, A_, B_];
}
// the two standing (where they were brought); the frame ends right in front of them
const FAP = { X: 1880, Y: GY + 40 }, FBP = { X: 1975, Y: GY + 78 };
function twoFront(t) {
  const calm = io(t, 42.9, 44.6), k = 1 - 0.85 * calm, up = io(t, 43.0, 43.8);
  const speak = io(t, 38.2, 38.6) * (1 - io(t, 39.4, 39.8)), nod = pulse(t, 38.9, 39.1, 39.3, 39.5);
  const mk = (who, P, ph) => {
    const a = { who, X: P.X, Y: P.Y, facing: 1, look: LK[who], sc: 1 };
    let hf = CLASP[0], hn = CLASP[1];
    let head = 0.17 - 0.09 * up;
    if (who === 'B') { hn = mixP(hn, [0.19, -0.64], speak); head -= 0.07 * speak; } else head += 0.06 * nod;
    a.pose = K.standPose({ lean: 0.04 - 0.02 * up + trem(t + 0.3, 0.008 * k, ph),
      hands: [[hf[0] + trem(t, 0.006 * k, ph), hf[1] + trem(t + 0.1, 0.006 * k, ph)], [hn[0] + trem(t, 0.006 * k, ph + 1), hn[1] + trem(t + 0.1, 0.006 * k, ph + 1)]],
      headTilt: head + breathe(t, ph) + trem(t, 0.014 * k, ph) });
    a.jx = trem(t, 0.0022 * k, ph);
    return a;
  };
  return [mk('A', FAP, 0), mk('B', FBP, 1.7)];
}
// earlier that morning, at their lodging: the two pray side by side in front of their tent
function twoAtCamp(t) {
  const pt = 1.6 + (t - 39.6);
  return [{ who: 'A', X: -60, Y: GY + 24, look: LK.A }, { who: 'B', X: 40, Y: GY + 58, look: LK.B }].map((a, i) => {
    a.facing = 1; a.sc = 1; a.pose = prayAt(Math.min(pt - 0.05 * i, 4.95), t, i * 2); return a;
  });
}
// "one of you": at his tent after his prayer (sitting), then he rises and goes; in the mosque he joins the last row
const GP = { X: 860, Y: GY + 30 };
function gAtTent(t) {
  const a = { who: 'G', X: GP.X, Y: GP.Y, facing: 1, look: LK.G, sc: 1 };
  if (t < 46.6) {
    const rest = io(t, 45.0, 45.6), up = io(t, 45.9, 46.4);
    a.pose = K.kneelPose({ lean: 0.04, hands: [mixP([0.11, -0.2], [0.14, -0.17], rest), mixP([0.13, -0.19], [0.16, -0.16], rest)], headTilt: 0.12 - 0.08 * up + breathe(t) });
    return a;
  }
  if (t < 47.0) { a.pose = K.standPose({ hands: REST, headTilt: 0.03 + breathe(t) }); return a; }
  a.X = GP.X + (t - 47.0) * 150; return walk(a, (t - 47.0) * 150, 0.04);
}
const GJ = { X: 128, Y: GY + 92 }, GW = { X0: -470, t0: 48.0, t1: 52.0 };
function gMosque(t, pt2) {
  const a = { who: 'G', X: GJ.X, Y: GJ.Y, facing: 1, look: LK.G, sc: 1 };
  if (t < GW.t1) {
    const u = K.prog(t, GW.t0, GW.t1);
    a.X = K.lerp(GW.X0, GJ.X, 0.88 * u + 0.12 * io(t, GW.t0, GW.t1)); a.Y = K.lerp(GY + 70, GJ.Y, u);
    return walk(a, a.X - GW.X0, 0.04);
  }
  const tk = pulse(t, 52.4, 52.7, 52.9, 53.2), fold = io(t, 52.9, 53.2) * (1 - io(t, 55.5, 55.9));
  const ruku = io(t, 54.15, 54.55) * (1 - io(t, 55.35, 55.75));
  a.pose = prayPose(tk, fold, ruku, t + 3);
  return a;
}
// the rows' prayer time in the ruling: standing in prayer; they bow at 54.0 (pt 3.0) and rise; then they stand (no further step)
const pt2At = (t) => Math.min(4.95, 1.5 + Math.max(0, t - 52.5));

// ------------------------------------------------------------------ the shots
const TOPC = [W / 2, 400];
const anchorAbove = (list, dy = 30) => {
  const v = list.filter((a) => a && a.s); if (!v.length) return null;
  const x = v.reduce((s, a) => s + a.sx, 0) / v.length, top = Math.min(...v.map((a) => a.sy - a.s * 1.02));
  return [x, Math.max(330, top - dy)];
};
const skipJ = (r, j) => r === 0 && j >= 2;
// cover: the rows stand in prayer in the shade; at the side of the court the two men sit apart
function S0(ctx, t) {
  const cam = cl(-40 + 4 * t, 1.32 + 0.01 * t, 1760);
  mosqueSet(ctx, cam, t, { ...todMain(14), sunX: -0.12 }, twoSit(1), { rows: rowMen(3.6 + 0.1 * t, t) });
}
// hook: the mosque in the morning; the last men walk to the rows; the two men sit at the side
function S1(ctx, t) {
  const cam = cl(kf(t, [[1.0, -300], [7.6, -185]]), kf(t, [[1.0, 0.8], [7.6, 0.92]]), kf(t, [[1.0, 1660], [7.6, 1690]]));
  mosqueSet(ctx, cam, t, todMain(t), [...twoSit(t), ...joiners(t)], { rows: rowMen(-1, t, { skip: (r, j) => skipJ(r, j) || (r === 0 && j === 0) }) });
}
// the narrator walks in across the court and takes his place in the last row (a palm trunk passes in the foreground)
function S2(ctx, t) {
  const Y = yazidWalk(t);
  const cam = cl(Y.X + kf(t, [[7.6, 300], [12.3, 150], [12.8, 140]]), kf(t, [[7.6, 1.12], [12.8, 1.24]]), kf(t, [[7.6, 1700], [12.8, 1680]]));
  mosqueSet(ctx, cam, t, todMain(t), [...twoSit(t), Y, ...joiners(t)], { rows: rowMen(-1, t, { skip: (r, j) => skipJ(r, j) || (r === 0 && j === 0) }), front: true });
  ANCH.nar = TOPC;
}
// the prayer on the last rows: takbir and standing; (dissolve) bowing; (dissolve) prostration and sitting
function S3a(ctx, t) {
  const cam = cl(kf(t, [[12.8, 250], [15.6, 280]]), kf(t, [[12.8, 1.45], [15.6, 1.55]]), 1640);
  mosqueSet(ctx, cam, t, todMain(t), [], { rows: rowMen(t - 13.3, t) });
}
function S3b(ctx, t) {
  const cam = cl(kf(t, [[15.6, 205], [17.2, 230]]), kf(t, [[15.6, 2.0], [17.2, 2.1]]), 1560);
  mosqueSet(ctx, cam, t, todMain(t), [], { rows: rowMen(3.0 + (t - 15.6), t), inside: true });
}
function S3c(ctx, t) {
  const cam = cl(kf(t, [[17.2, 300], [20.2, 270]]), kf(t, [[17.2, 1.6], [20.2, 1.66]]), 1640);
  mosqueSet(ctx, cam, t, todMain(t), [], { rows: rowMen(5.0 + (t - 17.2) * 1.5, t) });
}
// the prayer is over; the camera travels left to the two men sitting apart at the side of the court
const ptAfter = (t) => 10.5 + (t - 20.2) * 0.3;
function S4(ctx, t) {
  const cam = cl(kf(t, [[20.2, 270], [21.4, 250], [24.4, -262], [26.4, -284]]), kf(t, [[20.2, 1.6], [21.4, 1.55], [24.4, 1.62], [26.4, 1.92]]), kf(t, [[20.2, 1640], [24.4, 1660], [26.4, 1620]]));
  const C = t >= 25.3 ? companionsCall(t) : [];
  mosqueSet(ctx, cam, t, todMain(t), [...twoSit(t), ...C], { rows: rowMen(ptAfter(t), t, { skip: t >= 25.3 ? skipJ : null }) });
}
// two men of the rows walk over and call them
function S5(ctx, t) {
  const cam = cl(kf(t, [[26.4, -185], [29.0, -205]]), kf(t, [[26.4, 1.25], [29.0, 1.3]]), 1700);
  mosqueSet(ctx, cam, t, todMain(t), [...twoSit(t), ...companionsCall(t)], { rows: rowMen(ptAfter(t), t, { skip: skipJ }) });
}
// they are led forward, the companions ahead (tracking)
function S6a(ctx, t) {
  const L = ledForward(t), Ax = L[2].X;
  const cam = cl(Ax + 170, kf(t, [[29.0, 1.3], [31.6, 1.38]]), 1720);
  mosqueSet(ctx, cam, t, todMain(t), L, { rows: rowMen(ptAfter(t), t, { skip: skipJ }) });
}
// close: their shoulders and hands tremble as they walk
function S6b(ctx, t) {
  const L = ledForward(t), Bx = L[3].X;
  const cam = cl(Bx + 30, kf(t, [[31.6, 2.3], [33.6, 2.4]]), 1660);
  mosqueSet(ctx, cam, t, todMain(t), L.slice(2), { rows: rowMen(ptAfter(t), t, { skip: skipJ }), dofRows: true, inside: true, lift: 40 });
}
// tight two-shot where they were brought: heads lowered, trembling; the frame ends right in front of them
function S7(ctx, t) {
  const cam = cl(kf(t, [[33.6, 1832], [39.6, 1842]]), kf(t, [[33.6, 2.26], [39.6, 2.36]]), 1680);
  const out = mosqueSet(ctx, cam, t, todMain(t), twoFront(t), { inside: true, lift: 50, doves: false });
  ANCH.ans = anchorAbove([out.A, out.B], 36);
}
// their lodging, earlier in the morning: they pray side by side in front of their tent
function S8(ctx, t) {
  const cam = cl(kf(t, [[39.2, -70], [42.8, -30]]), kf(t, [[39.2, 1.58], [42.8, 1.68]]), 1700);
  const out = campSet(ctx, cam, t, TOD.early, twoAtCamp(t), { memory: 1 });
  ANCH.ans = anchorAbove([out.A, out.B], 36);
}
// close: «لا تفعلوا» : they lift their heads a little; the trembling eases
function S9(ctx, t) {
  const cam = cl(kf(t, [[42.4, 1852], [45.0, 1858]]), kf(t, [[42.4, 2.6], [45.0, 2.72]]), 1800);
  mosqueSet(ctx, cam, t, todMain(t), twoFront(t), { inside: true, lift: 90, doves: false });
}
// the ruling as its own situation (another day): at his tent after his prayer; he rises and goes
function S10a(ctx, t) {
  const cam = cl(kf(t, [[44.6, 830], [46.9, 860]]), kf(t, [[44.6, 1.55], [46.9, 1.68]]), 1700);
  campSet(ctx, cam, t, todGold(t), [gAtTent(Math.min(t, 46.55))]);
}
function S10b(ctx, t) {
  const cam = cl(kf(t, [[46.4, 940], [48.3, 1010]]), kf(t, [[46.4, 1.42], [48.3, 1.4]]), 1720);
  campSet(ctx, cam, t, todGold(t), [gAtTent(Math.max(t, 46.6))]);
}
// he walks into the mosque: the rows are standing in prayer
function S11(ctx, t) {
  const G = gMosque(t, pt2At(t));
  const cam = cl(G.X + kf(t, [[47.7, 140], [51.9, 110]]), kf(t, [[47.7, 1.02], [51.9, 1.22]]), kf(t, [[47.7, 1690], [51.9, 1660]]));
  mosqueSet(ctx, cam, t, todGold(t), [G], { rows: rowMen(pt2At(t), t, { seq2: true }), front: true });
}
// he joins the end of the last row: raises his hands, prays with them; they bow together
function S12(ctx, t) {
  const cam = cl(kf(t, [[51.6, 255], [56.0, 285]]), kf(t, [[51.6, 1.5], [56.0, 1.62]]), 1640);
  mosqueSet(ctx, cam, t, todGold(t), [gMosque(t, pt2At(t))], { rows: rowMen(pt2At(t), t, { seq2: true }) });
}
// the camera pulls back over the mosque in the late light; doves fly; the hadith pages come over it
function S13(ctx, t) {
  const u = io(t, 56.0, 74.6);
  const cam = cl(K.lerp(285, -120, u), K.lerp(1.62, 0.8, u), K.lerp(1640, 1760, u));
  mosqueSet(ctx, cam, t, todGold(t), [gMosque(t, pt2At(t))], { rows: rowMen(pt2At(t), t, { seq2: true }), flyAt: [57.4, 65.6] });
}
const SHOTS = [[0, S0, 0], [1.0, S1, 0.9], [7.6, S2, 0.6], [12.8, S3a, 0.5], [15.6, S3b, 0.4], [17.2, S3c, 0.4], [20.2, S4, 0.5],
  [26.4, S5, 0], [29.0, S6a, 0], [31.6, S6b, 0], [33.6, S7, 0.5], [39.6, S8, 0.8], [42.4, S9, 0.8], [45.0, S10a, 0.8], [46.6, S10b, 0.5],
  [48.0, S11, 0.6], [51.6, S12, 0.5], [56.0, S13, 0.8]];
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
// narration and the Prophet's ﷺ words: top centre; the two men's answer: above them
function labelAt(key) { return ANCH[key] || TOPC; }

export default {
  style: 'story_mosque', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 225, bottom: 1110 }, hookBias: 0.0,
  endRegion: { top: 220, bottom: 1180 }, endBias: 0.15,
  scrim: 0.42, vignette: 0.45, grain: 0.045,
};
