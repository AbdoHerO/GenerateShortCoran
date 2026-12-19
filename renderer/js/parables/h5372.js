// h5372 «من أحب أن يبسط له في رزقه، وينسأ له في أثره، فليصل رحمه» : STORY EPISODE (a SAYING shown in an everyday morning).
// The hadith is a saying, not a narrated event: the film shows an ordinary man acting on it, built only from its words and
// the HadeethEnc explanation: «يحث النبي ﷺ على صلة الأقارب بالزيارة والإكرام البدني والمالي وغير ذلك» (keeping ties with
// relatives by visiting them, honouring them with one's body and one's wealth); benefits: the relatives are those of the
// father's and the mother's side. No named person, no claimed historical event, no reward drawn (nothing shows his
// provision growing or his life lengthening: those words stay in the captions).
// The look differs from the kinship episode h3863 (a town by day): a palm oasis of fields and water channels, from dawn
// mist to the golden early morning.
//   0 cover   the elder kinsman's door in the golden morning: the man holds out his covered basket of dates, the old man
//             opens his arms (the title over it)
//   1 (the narrator line) dawn over the oasis: mist between the palms, a water channel, birds; the camera cranes down
//   2 «من أحب أن يبسط له في رزقه» his palm grove at sunrise: he picks dates from a low cluster into a basket (his provision)
//   3 close: he fills a small basket with the best dates and covers it with a white cloth (a gift: «الإكرام المالي»)
//   4 «وينسأ له في أثره» he walks the path along the channel between the fields, the basket on his shoulder; his footprints
//     stay behind him on the path (the camera travels with him)
//   5 the old man's house: he knocks; the door opens; the old man steps out with his cane
//   6 «فليصل رحمه» they embrace (the visit: «الزيارة»)
//   7 he gives the basket; the old man lifts the cloth, a hand on his chest
//   8 he draws water from the old man's well and fills his jar (help with his own hands: «الإكرام البدني»)
//   9 they sit together on a mat in the palm's shade; the old man offers him dates
//  10 farewell: he walks home along the channel, turns and raises his hand; the old man raises his at his door; the oasis
//     from above; the hadith page, the source, the brand.
// Faceless adult men only: the man = indigo robe, sand head-cloth, black beard, sleeves rolled (a farmer); the old kinsman
// = grey-brown robe, cream cloak, white turban, white beard, a cane. Nothing for Allah, never the Prophet ﷺ, nothing of
// the unseen. No text here: every string comes from render_data.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX, LO, LOX;
const ANCH = {}, A = {};

const LK = {
  M: { skin: '#b98a62', beard: '#241a12', robe: '#3e5f8e', wrap: '#e8dcc0', wrapStyle: 'ghutra', trousers: '#33364a', rolled: true },
  O: { skin: '#c9a07e', beard: '#f2efe8', robe: '#857560', robe2: '#e3d6bc', cloak: true, wrap: '#fbf8f0', wrapStyle: 'turban', trousers: '#4a4038', staff: '#6a4a2c' },
};
const DATE = '#9a3a1c', DATEL = '#c8622a', DATED = '#5e2210';

// ------------------------------------------------------------------ time of day (dawn mist -> sunrise -> golden morning)
const BASEP = { top: '#4b7cba', mid: '#8db2d6', low: '#e7d8bf', hor: '#f7d9aa', sunA: 1, sunX: 0.8, sunH: 300, cw: 0.2, cloudA: 0.7,
  grade: '#ffe9cc', gradeA: 0.12, rim: '#ffd9a2', rimA: 0.6, key: '#fff0d2', keyA: 0.18, dir: 1, hazeC: '#f3dcb8', hazeA: 0.3,
  dust: 0.2, shadowA: 0.42, glowC: '#ffe0a8', glowA: 0.1, shadowL: 1, mist: 0 };
const T = (o) => ({ ...BASEP, ...o });
const TOD = {
  dawn: T({ top: '#373d6c', mid: '#86709a', low: '#e6a48e', hor: '#ffcf9e', sunA: 0.75, sunX: 0.8, sunH: 30, cw: 1, cloudA: 0.55, grade: '#e8b0a4', gradeA: 0.24,
    rim: '#ffb894', rimA: 0.7, key: '#ffd2b4', keyA: 0.1, hazeC: '#dcaeb6', hazeA: 0.5, dust: 0.12, shadowA: 0.28, glowC: '#ffae80', glowA: 0.18, shadowL: 1.9, mist: 1 }),
  sunrise: T({ top: '#475a92', mid: '#c49ea6', low: '#ffc690', hor: '#ffe0aa', sunA: 1, sunX: 0.8, sunH: 150, cw: 0.85, cloudA: 0.6, grade: '#ffcfa0', gradeA: 0.2,
    rim: '#ffbe80', rimA: 0.88, key: '#ffe0b8', keyA: 0.16, hazeC: '#f0c6aa', hazeA: 0.42, dust: 0.3, shadowA: 0.36, glowC: '#ffbe70', glowA: 0.2, shadowL: 1.7, mist: 0.65 }),
  golden: T({ top: '#4676b8', mid: '#98b8d8', low: '#f2d8b0', hor: '#ffe2b4', sunA: 1, sunX: 0.82, sunH: 380, cw: 0.4, cloudA: 0.65, grade: '#ffe2bc', gradeA: 0.15,
    rim: '#ffd6a0', rimA: 0.72, key: '#fff0d0', keyA: 0.2, hazeC: '#f0dcc2', hazeA: 0.3, dust: 0.26, shadowA: 0.4, glowC: '#ffd49a', glowA: 0.11, shadowL: 1.35, mist: 0.2 }),
};
function todAt(t) {
  return K.palAt(t, [[4.5, TOD.dawn], [8.5, TOD.dawn], [15, TOD.sunrise], [25, TOD.golden], [62, TOD.golden]]);
}

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const REST = [[-0.02, -0.5], [0.02, -0.49]];
const breathe = (t, ph = 0) => 0.006 * Math.sin(t * 1.9 + ph);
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
function bodyPt(a, p) {
  const P = a.pose, hip = P.hip, lean = P.lean || 0, f = a.facing, s = MH * (a.sc || 1);
  const q = [p[0] + hip[0], p[1] + hip[1] + 0.5], dx = q[0] - hip[0], dy = q[1] - hip[1], c = Math.cos(lean), sn = Math.sin(lean);
  const r = [hip[0] + dx * c - dy * sn, hip[1] + dx * sn + dy * c];
  return [a.X + f * r[0] * s, a.Y + r[1] * s];
}
function toLocal(a, X, Y) { const s = MH * (a.sc || 1), f = Math.sign(a.facing) || 1; return [((X - a.X) / s) * f, (Y - a.Y) / s]; }
function handScr(a, i) { const h = a.pose._hands?.[i] || a.pose.hands[i]; return [a.sx + a.facing * h[0] * a.s, a.sy + h[1] * a.s]; }
const scrOf = (cam, p) => K.proj(cam, p[0], p[1], 1);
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
  if (!o.noShadow) castShadow(ctx, x, y, s, P, al * (1 - 0.8 * (o.shade ?? 0)));
  K.figure(ctx, x, y, s, a.facing, a.pose, a.look, light(P, o), { shadowA: P.shadowA * al, alpha: al });
  return a;
}
function lerpPose(p, q, u) {
  if (u <= 0) return p; if (u >= 1) return q;
  const L = (a, b) => a.map((v, i) => K.lerp(v, b[i], u));
  return { ...q, hip: L(p.hip, q.hip), lean: K.lerp(p.lean || 0, q.lean || 0, u), feet: p.feet.map((f, i) => L(f, q.feet[i])),
    hands: p.hands.map((h, i) => L(h, q.hands[i])), headTilt: K.lerp(p.headTilt || 0, q.headTilt || 0, u), sway: K.lerp(p.sway || 0, q.sway || 0, u) };
}

// ------------------------------------------------------------------ painting (setup)
// far: low hills, then a dense palm grove in the haze (the oasis), then fields with scattered palms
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
// mud-brick courses (the early buildings were of «لبن»): faint staggered joints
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
// far: the hills beyond the town (a long dark ridge) and the low town roofs with palm crowns, in haze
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
  const ridge = K.paintRidge({ w: 2600, h: 520, seed: 37, top: 290, amp: 60, cells: 3, oct: 3, stops: [[0, '#a28a92'], [0.6, '#927e8a'], [1, '#82707e']], paint: 0.5, rim: { col: '#ffe2cc', a: 0.28, w: 2 } });
  A.ridge = { variants: [ridge.c], p: 0.06, x0: -1300, y0: -430, tile: true };
  const [c, x] = K.mk(2600, 560);
  x.fillStyle = '#7d8468'; x.fillRect(0, 300, 2600, 260);
  for (let i = 0; i < 120; i++) {
    const px = K.rnd(i, 51) * 2600, top = 150 + K.rnd(i, 52) * 120, col = K.shade('#6e7a58', (K.rnd(i, 53) - 0.5) * 0.18);
    x.strokeStyle = K.shade('#7a6a54', (K.rnd(i, 54) - 0.5) * 0.2); x.lineWidth = 4 + K.rnd(i, 55) * 3;
    x.beginPath(); x.moveTo(px, 340); x.quadraticCurveTo(px + 6, (top + 340) / 2, px + 3, top); x.stroke();
    for (const ox of [0, 2600, -2600]) palmCrown(x, px + 3 + ox, top, 40 + K.rnd(i, 56) * 26, 0, col);
  }
  for (let i = 0; i < 60; i++) { const bx = K.rnd(i, 57) * 2600; x.fillStyle = K.shade('#6a7454', (K.rnd(i, 58) - 0.5) * 0.2); x.beginPath(); x.ellipse(bx, 320, 40 + K.rnd(i, 59) * 50, 24, 0, 0, K.TAU); x.fill(); }
  A.town = { variants: [c], p: 0.22, x0: -1300, y0: -330, tile: true };
  // the fields: bands of young crops in rows, a few palms and two far mud houses
  const [m, y] = K.mk(3000, 1000);
  const bands = [[250, 300, '#8ea05a'], [300, 350, '#a6b062'], [350, 395, '#7f9452'], [395, 470, '#98a85e'], [470, 1000, '#8a9a56']];
  for (const [y0, y1, col] of bands) {
    y.fillStyle = col; y.fillRect(0, y0, 3000, y1 - y0);
    y.strokeStyle = K.rgba(K.shade(col, -0.3), 0.35); y.lineWidth = 2;
    for (let r = y0 + 6; r < y1; r += 7) { y.beginPath(); y.moveTo(0, r); y.lineTo(3000, r + 2); y.stroke(); }
    for (let i = 0; i < 260; i++) K.dab(y, K.rnd(i, y0) * 3000, y0 + K.rnd(i, y0 + 1) * (y1 - y0), 30 + K.rnd(i, y0 + 2) * 50, 3, 0, K.shade(col, (K.rnd(i, y0 + 3) - 0.4) * 0.25), 0.3, i + y0, 3);
  }
  y.fillStyle = K.rgba('#5a4a30', 0.35); for (const yy of [300, 350, 395]) y.fillRect(0, yy - 2, 3000, 4);
  for (const [hx, hw, hh] of [[620, 150, 90], [2140, 190, 105]]) {
    y.fillStyle = '#c8a682'; y.fillRect(hx, 252 - hh, hw, hh); y.fillStyle = K.rgba('#ffffff', 0.15); y.fillRect(hx, 252 - hh, hw, 6);
    y.fillStyle = '#4a3220'; y.fillRect(hx + hw * 0.4, 252 - hh * 0.55, 22, hh * 0.55);
  }
  for (let i = 0; i < 16; i++) {
    const px = K.rnd(i, 61) * 3000, top = 40 + K.rnd(i, 62) * 90;
    y.strokeStyle = '#6e5a42'; y.lineWidth = 9; y.beginPath(); y.moveTo(px, 262); y.quadraticCurveTo(px + 10, (top + 262) / 2, px + 5, top); y.stroke();
    for (const ox of [0, 3000, -3000]) palmCrown(y, px + 5 + ox, top, 70 + K.rnd(i, 63) * 30, 0, K.shade('#566a40', (K.rnd(i, 64) - 0.5) * 0.15));
  }
  A.mid = { variants: [m], p: 0.5, x0: -1500, y0: -200, tile: true };
}
// near ground (tileable): packed earth and sand, grass tufts, the trodden path
function paintGroundO() {
  const [c, x] = K.mk(2400, 1500);
  const g = x.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, '#cdb48a'); g.addColorStop(0.3, '#c2a87e'); g.addColorStop(1, '#9e8460');
  x.fillStyle = g; x.fillRect(0, 0, 2400, 1500);
  for (let i = 0; i < 900; i++) {
    const cx = K.rnd(i, 71) * 2400, cy = Math.pow(K.rnd(i, 72), 0.9) * 1500, L = (20 + K.rnd(i, 73) * 70) * (0.6 + cy / 900);
    const col = K.shade('#bfa47a', (K.rnd(i, 74) - 0.5) * 0.22);
    for (const ox of [-2400, 0, 2400]) K.dab(x, cx + ox, cy, L, 3 + cy / 300, 0, col, 0.25, i + 7100, 3);
  }
  x.fillStyle = 'rgba(110,76,44,0.08)'; x.fillRect(0, 30, 2400, 110);
  for (let i = 0; i < 260; i++) {
    const cx = K.rnd(i, 75) * 2400, cy = 4 + Math.pow(K.rnd(i, 76), 1.4) * 60, n = 4 + Math.floor(K.rnd(i, 77) * 5), hgt = 10 + K.rnd(i, 78) * 18;
    x.strokeStyle = K.shade('#7a8a48', (K.rnd(i, 79) - 0.5) * 0.3); x.lineWidth = 2;
    for (let k = 0; k < n; k++) { const a = (k / (n - 1) - 0.5) * 1.1; for (const ox of [-2400, 0, 2400]) { x.beginPath(); x.moveTo(cx + ox, cy); x.quadraticCurveTo(cx + ox + Math.sin(a) * hgt * 0.4, cy - hgt * 0.6, cx + ox + Math.sin(a) * hgt, cy - hgt * Math.cos(a)); x.stroke(); } }
  }
  for (let i = 0; i < 300; i++) {
    const cx = K.rnd(i, 81) * 2400, cy = 10 + K.rnd(i, 82) * 1480, r = (1.2 + K.rnd(i, 83) * 2.4) * (0.6 + cy / 900);
    x.fillStyle = K.rgba('#5a4026', 0.2); x.beginPath(); x.ellipse(cx + r * 0.3, cy + r * 0.3, r * 1.3, r * 0.6, 0, 0, K.TAU); x.fill();
    x.fillStyle = K.shade('#a88a66', (K.rnd(i, 84) - 0.5) * 0.4); x.beginPath(); x.ellipse(cx, cy, r * 1.2, r * 0.7, 0, 0, K.TAU); x.fill();
  }
  return c;
}
// the old man's house: low mud walls, a palm-wood door frame (the leaf is drawn per frame), a window, a frond fence
const HOUSE = { X0: 2700, X1: 3640, DOOR: 3400, DW: 120, DH: 236 };
function paintHouseO() {
  const pad = 20, top = 60, Hmax = 400, w = HOUSE.X1 - HOUSE.X0;
  const [c, x] = K.mk((w + 2 * pad) * PS, (Hmax + top + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, (Hmax + top) * PS);
  // the palm-frond fence (arish) on the left, up to the house
  const fx1 = 3180 - HOUSE.X0;
  for (let u = 0; u < fx1; u += 7) {
    const hgt = 210 + 14 * Math.sin(u * 0.05) + 10 * K.rnd(u, 3);
    x.strokeStyle = K.shade('#9a8050', (K.rnd(u, 4) - 0.5) * 0.3); x.lineWidth = 6;
    x.beginPath(); x.moveTo(u, 0); x.quadraticCurveTo(u + 3, -hgt * 0.5, u + 5 + 4 * K.rnd(u, 5), -hgt); x.stroke();
  }
  for (const yy of [-60, -150]) { x.fillStyle = '#6a5034'; x.fillRect(0, yy, fx1, 7); }
  for (let u = 20; u < fx1; u += 150) { x.fillStyle = '#5e4630'; x.fillRect(u, -232, 12, 232); }
  // the house
  const hx = fx1, hw = w - fx1, hh = 360, col = '#d0b088';
  const g = x.createLinearGradient(0, -hh, 0, 0); g.addColorStop(0, K.shade(col, 0.06)); g.addColorStop(1, K.shade(col, -0.12));
  x.fillStyle = g; x.fillRect(hx, -hh, hw, hh + 4);
  x.save(); x.beginPath(); x.rect(hx, -hh, hw, hh + 4); x.clip(); x.translate(hx, 0); wallTex(x, hw, hh, col, 141); bricks(x, hw, hh, col, 31); x.restore();
  x.fillStyle = K.shade(col, 0.08); x.fillRect(hx - 4, -hh - 14, hw + 8, 16);
  for (let u = hx + 24; u < hx + hw - 20; u += 56) { x.fillStyle = '#6a4a30'; x.beginPath(); x.arc(u, -hh + 24, 7, 0, K.TAU); x.fill(); }
  x.fillStyle = K.rgba('#2a1a10', 0.22); x.fillRect(hx - 4, -hh + 2, hw + 8, 5);
  // the doorway (dark inside; the wooden leaf is drawn per frame) and its palm-wood lintel
  const dx = HOUSE.DOOR - HOUSE.X0, dw = HOUSE.DW, dh = HOUSE.DH;
  x.fillStyle = K.shade(col, 0.12); x.fillRect(dx - dw / 2 - 14, -dh - 16, dw + 28, dh + 16);
  const dg = x.createLinearGradient(0, -dh, 0, 0); dg.addColorStop(0, '#1c120c'); dg.addColorStop(1, '#3a2818');
  x.fillStyle = dg; x.fillRect(dx - dw / 2, -dh, dw, dh);
  x.fillStyle = '#5a3a22'; x.fillRect(dx - dw / 2 - 18, -dh - 24, dw + 36, 13);
  // a small window with a shutter, a peg with a water skin, a niche with a lamp
  x.fillStyle = '#3a2618'; x.fillRect(hx + hw - 120, -hh * 0.66, 42, 48); x.fillStyle = '#6a7a5a'; x.fillRect(hx + hw - 144, -hh * 0.66, 22, 48);
  x.fillStyle = '#3a2818'; x.beginPath(); x.arc(dx + 120, -170, 5, 0, K.TAU); x.fill();
  x.fillStyle = '#7a5030'; x.beginPath(); x.moveTo(dx + 114, -166); x.quadraticCurveTo(dx + 90, -120, dx + 98, -86); x.quadraticCurveTo(dx + 122, -70, dx + 144, -88); x.quadraticCurveTo(dx + 150, -126, dx + 126, -166); x.closePath(); x.fill();
  x.fillStyle = K.rgba('#2a1a10', 0.12); x.fillRect(hx, -hh, 10, hh);
  // a mud step at the door
  x.fillStyle = K.shade(col, -0.08); x.fillRect(dx - dw / 2 - 20, -10, dw + 40, 12);
  return { c, X0: HOUSE.X0 - pad, Y0: FB - Hmax - top, w: w + 2 * pad, h: Hmax + top + 6 };
}
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H); [LO, LOX] = K.mk(W / 2, H / 2);
  A.clouds = paintClouds();
  paintFar();
  A.ground = paintGroundO();
  A.house = paintHouseO();
}

// ------------------------------------------------------------------ sky, grade, finish
function sky(ctx, cam, t, P) {
  const hz = cam.hy - 40 * cam.z, g = ctx.createLinearGradient(0, hz - 1500, 0, hz + 30);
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
function far(ctx, cam, P) {
  K.drawLayer(ctx, cam, A.ridge, 0);
  K.haze(ctx, cam.hy - 60 * cam.z, 110, P.hazeC, P.hazeA);
  K.drawLayer(ctx, cam, A.town, 0);
  K.haze(ctx, cam.hy - 10 * cam.z, 70, P.hazeC, P.hazeA * 0.7);
}
function grade(ctx, P) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.gradeA; ctx.fillStyle = P.grade; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function finish(ctx, cam, t, P, o = {}) {
  grade(ctx, P);
  if (P.glowA > 0 && !o.indoor) K.glow(ctx, P.sunX * W, cam.hy - 40 * cam.z - P.sunH * 0.6, 1300, P.glowC, P.glowA, 'lighter', 0.55);
  if (P.dust > 0.02) K.motes(ctx, t, { n: 26, y0: 500, y1: 1700, col: '#ffe8bf', a: P.dust * (o.indoor ? 1.4 : 1), r: [1.2, 3], rise: 8, seed: 93 });
}
function soft(dst, q, fn) {
  LOX.setTransform(1, 0, 0, 1, 0, 0); LOX.globalAlpha = 1; LOX.globalCompositeOperation = 'source-over'; LOX.clearRect(0, 0, LO.width, LO.height);
  LOX.setTransform(q, 0, 0, q, 0, 0); fn(LOX); LOX.setTransform(1, 0, 0, 1, 0, 0);
  dst.save(); dst.imageSmoothingEnabled = true; dst.imageSmoothingQuality = 'high';
  dst.drawImage(LO, 0, 0, W * q, H * q, 0, 0, W, H); dst.restore();
}
function facadeSprite(ctx, cam, S) {
  const [sx, sy, z] = K.proj(cam, S.X0, S.Y0, 1), w = S.w * z, h = S.h * z;
  if (sx > W || sx + w < 0) return;
  ctx.drawImage(S.c, sx, sy, w, h);
}
function ground(ctx, cam, C, Y0, tintC, tintA) {
  K.drawLayer(ctx, cam, { variants: [C], p: 1, x0: -1200, y0: Y0, tile: true }, 0);
  const yb = K.proj(cam, 0, Y0, 1)[1];
  if (tintA > 0) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = tintA; ctx.fillStyle = tintC; ctx.fillRect(0, yb, W, H - yb); ctx.restore(); }
  const ao = ctx.createLinearGradient(0, yb - 4, 0, yb + 44 * cam.z); ao.addColorStop(0, K.rgba('#2a1608', 0.4)); ao.addColorStop(1, K.rgba('#2a1608', 0));
  ctx.fillStyle = ao; ctx.fillRect(0, yb - 4, W, 48 * cam.z + 4);
}
// a date palm (world X, ground Y): trunk + swaying crown; h = height in world units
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

// ------------------------------------------------------------------ the oasis set
// world X: his palm grove around X 0; the path along the channel X 500..2900; the old man's house X 2700..3640 (door at
// 3400), his yard to the right (the well at X 3830, a tall palm at 3900). The water channel runs in front of everything.
const CH = { Y0: GY + 46, Y1: GY + 88 };
function oasisSet(ctx, cam, t, P, items, o = {}) {
  sky(ctx, cam, t, P);
  far(ctx, cam, P);
  K.drawLayer(ctx, cam, A.mid, 0);
  K.haze(ctx, cam.hy - 0 * cam.z, 90, P.hazeC, P.hazeA * 0.8);
  mist(ctx, cam, t, P);
  ground(ctx, cam, A.ground, FB - 4, P.grade, 0);
  if (o.prints) footprints(ctx, cam, t, P, o.prints);
  const list = [...items];
  list.push({ Y: CH.Y0, f: () => channel(ctx, cam, t, P) });
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  reeds(ctx, cam, t, P);
  finish(ctx, cam, t, P);
  for (const f of o.flyAt || []) flyingDoves(ctx, cam, t, f, 7, o.flyY || 700);
}
// dawn mist: soft bands drifting between the far palms and over the fields
function mist(ctx, cam, t, P) {
  if (P.mist < 0.02) return;
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 6; i++) {
    const y = cam.hy - (240 - i * 42) * cam.z * 0.9, x = ((t * (6 + i * 2) + i * 400 - cam.x * (0.25 + i * 0.05)) % 2400 + 2400) % 2400 - 700;
    ctx.globalAlpha = P.mist * (0.3 - i * 0.03);
    ctx.drawImage(K.glowSprite('#f6e2e4'), x, y - 50, 1800, 110);
    ctx.drawImage(K.glowSprite('#f6e2e4'), x - 2100, y - 40, 1800, 100);
  }
  ctx.restore();
}
// the water channel in front: it mirrors the sky; glints drift with the flow; mud banks with grass
function channel(ctx, cam, t, P) {
  const [, y0] = K.proj(cam, 0, CH.Y0, 1), [, y1] = K.proj(cam, 0, CH.Y1, 1), z = cam.z;
  if (y0 > H) return;
  ctx.fillStyle = '#8a6a48'; ctx.fillRect(0, y0 - 6 * z, W, 8 * z);
  const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.mix(P.hor, '#6a8aa0', 0.35)); g.addColorStop(1, K.mix(P.mid, '#4a6a80', 0.45));
  ctx.fillStyle = g; ctx.fillRect(0, y0, W, y1 - y0);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 70; i++) {
    const X = ((K.rnd(i, 21) * 3000 + t * 38) % 3000) - 1500 + Math.floor(cam.x / 3000) * 3000, yy = K.lerp(y0 + 3 * z, y1 - 3 * z, K.rnd(i, 22));
    for (const off of [0, 3000, -3000]) {
      const x = K.proj(cam, X + off, 0, 1)[0]; if (x < -40 || x > W + 40) continue;
      const w = (10 + 26 * K.rnd(i, 23)) * z, a = 0.22 + 0.18 * Math.sin(t * 2.3 + i * 1.7);
      ctx.fillStyle = K.rgba('#fff4dc', Math.max(0, a)); ctx.fillRect(x, yy, w, Math.max(1, 1.6 * z));
    }
  }
  ctx.restore();
  ctx.fillStyle = '#6a5034'; ctx.fillRect(0, y1, W, 7 * z);
  const bg = ctx.createLinearGradient(0, y1 + 7 * z, 0, H); bg.addColorStop(0, '#9a8058'); bg.addColorStop(1, '#7a6444');
  ctx.fillStyle = bg; ctx.fillRect(0, y1 + 7 * z, W, H - y1);
}
// grass and reeds along the near bank, stirring (soft, in the foreground)
function reeds(ctx, cam, t, P) {
  const [, y1] = K.proj(cam, 0, CH.Y1, 1), z = cam.z;
  if (y1 > H + 40) return;
  ctx.save();
  for (let i = 0; i < 70; i++) {
    const X = K.rnd(i, 31) * 3000 - 1500, base = Math.floor((cam.x - X) / 3000 + 0.5) * 3000 + X, x = K.proj(cam, base, 0, 1)[0];
    if (x < -60 || x > W + 60) continue;
    const hgt = (40 + 70 * K.rnd(i, 32)) * z, sw = Math.sin(t * 1.2 + i) * 6 * z;
    ctx.strokeStyle = K.shade('#6e7e40', (K.rnd(i, 33) - 0.5) * 0.3); ctx.lineWidth = Math.max(1.5, 3 * z); ctx.lineCap = 'round';
    for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(x + k * 5 * z, y1 + 4 * z); ctx.quadraticCurveTo(x + k * 5 * z + sw * 0.4, y1 - hgt * 0.5, x + k * 7 * z + sw, y1 - hgt * (0.7 + 0.15 * k)); ctx.stroke(); }
  }
  ctx.restore();
}
// footprints left on the path: list of {X, Y, at} (they fade a few seconds after)
function footprints(ctx, cam, t, P, prints) {
  for (const p of prints) {
    if (t < p.at) continue;
    const a = 0.5 * (1 - K.prog(t, p.at + 3, p.at + 8));
    if (a <= 0.01) continue;
    const [x, y, z] = K.proj(cam, p.X, p.Y, 1);
    if (x < -30 || x > W + 30) continue;
    const d = p.dir || 1;
    ctx.fillStyle = K.rgba('#4a3018', a); ctx.beginPath(); ctx.ellipse(x, y, 15 * z, 5 * z, 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = K.rgba('#4a3018', a * 0.85); ctx.beginPath(); ctx.ellipse(x + d * 18 * z, y, 7 * z, 4 * z, 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = K.rgba('#f0dcb8', a * 0.5); ctx.fillRect(x - 15 * z, y + 4 * z, 34 * z, 1.5 * z);
  }
}
// footfall positions of a walk (from X0 at time t0, speed v px/s, right or left)
function walkPrints(X0, t0, t1, v, Y, dir = 1) {
  const out = [];
  for (let n = 1; ; n++) { const at = t0 + (n * 111.6) / v; if (at > t1) break; out.push({ X: X0 + dir * n * 111.6 + dir * 8, Y: Y + (n % 2 ? 5 : -3), at, dir }); }
  return out;
}
// a young date palm with low clusters (he can reach them); picked 0..1 thins the near cluster
function youngPalm(ctx, cam, t, X, Y, P, picked = 0) {
  const [px, py, z] = K.proj(cam, X, Y, 1), hh = 250 * z;
  if (px < -500 * z || px > W + 500 * z) return;
  const sway = Math.sin(t * 0.8) * 0.5 + Math.sin(t * 1.7) * 0.2, tx = px + 6 * z, ty = py - hh;
  ctx.save(); ctx.lineCap = 'round';
  // the trunk: overlapping frond bases
  ctx.fillStyle = '#7a5a3c'; ctx.beginPath(); ctx.moveTo(px - 26 * z, py); ctx.lineTo(px + 26 * z, py); ctx.lineTo(tx + 20 * z, ty); ctx.lineTo(tx - 20 * z, ty); ctx.closePath(); ctx.fill();
  for (let k = 0; k < 9; k++) { const u = k / 9, cx = K.lerp(px, tx, u), cy = K.lerp(py, ty, u), w = K.lerp(26, 20, u) * z; ctx.fillStyle = K.rgba('#4a3220', 0.4); ctx.beginPath(); ctx.moveTo(cx - w, cy - 6 * z); ctx.lineTo(cx, cy + 6 * z); ctx.lineTo(cx + w, cy - 6 * z); ctx.lineTo(cx, cy - 2 * z); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = K.rgba(P.rim, 0.3); ctx.fillRect(tx + 12 * z, ty, 6 * z, hh);
  // the clusters: strands hanging from the crown, ripe dates on them
  for (const [dx, n0, ph] of [[46, 1, 0], [-40, 0, 1.4]]) {
    const n = Math.round(26 * (n0 ? 1 - 0.75 * picked : 1)), cx = tx + dx * z + sway * 2 * z, cy = ty + 40 * z;
    ctx.strokeStyle = '#c8a050'; ctx.lineWidth = Math.max(1, 2.2 * z);
    for (let s = 0; s < 6; s++) { ctx.beginPath(); ctx.moveTo(tx, ty + 10 * z); ctx.quadraticCurveTo(cx + (s - 2.5) * 6 * z, cy - 10 * z, cx + (s - 2.5) * 9 * z, cy + 30 * z); ctx.stroke(); }
    for (let i = 0; i < n; i++) {
      const u = K.rnd(i, 41 + ph * 10), x = cx + (K.rnd(i, 42 + ph) - 0.5) * 56 * z, y = cy + (4 + 34 * u) * z;
      ctx.fillStyle = i % 3 ? DATE : DATEL; ctx.beginPath(); ctx.ellipse(x, y, 5.2 * z, 7 * z, 0.2, 0, K.TAU); ctx.fill();
      ctx.fillStyle = K.rgba('#ffe0b0', 0.3); ctx.beginPath(); ctx.ellipse(x - 1.5 * z, y - 2 * z, 1.6 * z, 2.4 * z, 0, 0, K.TAU); ctx.fill();
    }
  }
  // the fronds
  const leaf = K.mix('#557040', P.hazeC, 0.06), leafD = K.shade(leaf, -0.25);
  for (let k = 0; k < 13; k++) {
    const a = -Math.PI / 2 + (k / 12 - 0.5) * 3.9 + sway * 0.05 * (k % 2 ? 1 : -1), L = (190 + 50 * (k % 3)) * z;
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.55 + L * 0.34;
    ctx.fillStyle = k % 2 ? leaf : leafD;
    ctx.beginPath(); ctx.moveTo(tx, ty);
    ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.6, ty + Math.sin(a) * L * 0.6 - L * 0.16, ex, ey);
    ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.5, ty + Math.sin(a) * L * 0.5 + L * 0.03, tx, ty + 4 * z); ctx.fill();
    ctx.strokeStyle = K.rgba('#2e3a20', 0.35); ctx.lineWidth = Math.max(1, 1.5 * z); ctx.beginPath(); ctx.moveTo(tx, ty); ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.55, ty + Math.sin(a) * L * 0.55 - L * 0.06, ex, ey); ctx.stroke();
  }
  ctx.restore();
}
// a basket woven of palm leaves (screen centre-bottom x, y; size r px): fill 0..1 heap of dates; cover 0..1 white cloth
// spread over it; open 0..1 the cloth's corner lifted
function basket(ctx, x, y, r, { fill = 0, cover = 0, open = 0, t = 0 } = {}) {
  ctx.save(); ctx.translate(x, y);
  ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), -r * 1.2, -r * 0.12, r * 2.4, r * 0.26); ctx.globalAlpha = 1;
  const g = ctx.createLinearGradient(-r, 0, r, 0); g.addColorStop(0, '#c9a35e'); g.addColorStop(0.5, '#b08a48'); g.addColorStop(1, '#86662e');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-r, -r * 0.95); ctx.lineTo(r, -r * 0.95); ctx.lineTo(r * 0.72, 0); ctx.lineTo(-r * 0.72, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#6a4e22', 0.6); ctx.lineWidth = Math.max(1, r * 0.04);
  for (let k = 1; k < 5; k++) { const yy = -r * 0.95 * (k / 5); const w = K.lerp(0.72, 1, k / 5) * r; ctx.beginPath(); ctx.moveTo(-w, yy); ctx.lineTo(w, yy); ctx.stroke(); }
  for (let k = -3; k <= 3; k++) { ctx.beginPath(); ctx.moveTo(k * r * 0.24, -r * 0.95); ctx.lineTo(k * r * 0.17, 0); ctx.stroke(); }
  // contents
  if (fill > 0.02 && cover < 0.99) {
    const hgt = r * 0.45 * fill;
    ctx.save(); ctx.beginPath(); ctx.ellipse(0, -r * 0.95, r * 0.98, hgt + r * 0.08, 0, Math.PI, K.TAU); ctx.clip();
    ctx.fillStyle = DATED; ctx.fillRect(-r, -r * 0.95 - hgt - r * 0.1, 2 * r, hgt + r * 0.12);
    for (let i = 0; i < 34 * fill + 4; i++) {
      const u = K.rnd(i, 91), xx = (K.rnd(i, 92) - 0.5) * 1.8 * r, yy = -r * 0.95 - Math.sqrt(Math.max(0, 1 - (xx / r) ** 2)) * hgt * u;
      ctx.fillStyle = i % 3 ? DATE : DATEL; ctx.beginPath(); ctx.ellipse(xx, yy, r * 0.09, r * 0.12, 0.4 * (u - 0.5), 0, K.TAU); ctx.fill();
    }
    ctx.restore();
  }
  ctx.fillStyle = '#9a7838'; ctx.beginPath(); ctx.ellipse(0, -r * 0.95, r, r * 0.09, 0, 0, K.TAU); ctx.fill();
  // handles
  ctx.strokeStyle = '#8a6a30'; ctx.lineWidth = Math.max(1.5, r * 0.07);
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(sd * r * 0.92, -r * 0.8, r * 0.16, -Math.PI / 2 - sd * 1.2, Math.PI / 2 + sd * 0.2); ctx.stroke(); }
  if (cover > 0.01) {
    // the white cloth: unfolds from the left over the top; when lifted, its corner folds back
    const w = 2.1 * r * cover, x0 = -r * 1.05, lift = open;
    ctx.fillStyle = '#f4efe4';
    ctx.beginPath(); ctx.moveTo(x0, -r * 0.88);
    ctx.quadraticCurveTo(x0 + w * 0.5, -r * (1.32 + 0.05 * Math.sin(t * 2)), x0 + w, -r * 0.9);
    ctx.lineTo(x0 + w - r * 0.04, -r * 0.62); ctx.quadraticCurveTo(x0 + w * 0.5, -r * 0.7, x0 + r * 0.04, -r * 0.6); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = K.rgba('#b8ac98', 0.8); ctx.lineWidth = Math.max(1, r * 0.03);
    ctx.beginPath(); ctx.moveTo(x0 + w * 0.3, -r * 1.12); ctx.quadraticCurveTo(x0 + w * 0.35, -r * 0.9, x0 + w * 0.28, -r * 0.66); ctx.stroke();
    if (lift > 0.02) {
      ctx.fillStyle = '#e6dfd0'; ctx.beginPath(); ctx.moveTo(r * 0.2, -r * 1.12); ctx.quadraticCurveTo(r * (0.3 + 0.4 * lift), -r * (1.3 + 0.5 * lift), r * (0.7 + 0.3 * lift), -r * (1.0 + 0.55 * lift)); ctx.lineTo(r * 1.02, -r * 0.9); ctx.closePath(); ctx.fill();
      ctx.save(); ctx.beginPath(); ctx.ellipse(r * 0.6, -r * 0.98, r * 0.36 * lift, r * 0.1, 0, 0, K.TAU); ctx.clip();
      for (let i = 0; i < 10; i++) { ctx.fillStyle = i % 2 ? DATE : DATEL; ctx.beginPath(); ctx.ellipse(r * (0.35 + 0.05 * i), -r * 1.0 + (i % 3) * r * 0.03, r * 0.09, r * 0.11, 0, 0, K.TAU); ctx.fill(); }
      ctx.restore();
    }
  }
  ctx.restore();
}
// the door leaf of the old man's house (open 0..1: swings inwards, narrowing)
function doorLeaf(ctx, cam, open) {
  const [x0, yb, z] = K.proj(cam, HOUSE.DOOR - HOUSE.DW / 2, FB, 1), dw = HOUSE.DW * z, dh = HOUSE.DH * z;
  const w = dw * (1 - 0.82 * open);
  const g = ctx.createLinearGradient(x0, 0, x0 + w, 0); g.addColorStop(0, K.shade('#7a5634', -0.15 * open)); g.addColorStop(1, K.shade('#6a4a2c', -0.3 * open));
  ctx.fillStyle = g; ctx.fillRect(x0 + (dw - w), yb - dh, w, dh);
  ctx.strokeStyle = K.rgba('#2a1a10', 0.45); ctx.lineWidth = Math.max(1, 2 * z);
  for (let k = 1; k < 5; k++) { const xx = x0 + (dw - w) + (w * k) / 5; ctx.beginPath(); ctx.moveTo(xx, yb - dh); ctx.lineTo(xx, yb); ctx.stroke(); }
  for (const yy of [0.25, 0.75]) { ctx.fillStyle = '#3a2a1c'; ctx.fillRect(x0 + (dw - w), yb - dh * yy, w, 5 * z); }
  ctx.fillStyle = '#c8a050'; ctx.beginPath(); ctx.arc(x0 + (dw - w) + w * 0.18, yb - dh * 0.5, 4 * z, 0, K.TAU); ctx.fill();
  if (open > 0.05) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.12 * open; ctx.fillStyle = '#ffcc88'; ctx.fillRect(x0, yb - dh * 0.45, dw - w, dh * 0.45); ctx.restore(); }
}
// the well in the yard: a stone ring, a wooden frame with a pulley; rope; bucket (rise 0..1 from inside to the rim)
const WELL = { X: 3900, Y: GY - 30, R: 92, H: 96, TOP: 470 };
function well(ctx, cam, t, P, { rope = null, rise = 0, inHand = false } = {}) {
  const [x, y, z] = K.proj(cam, WELL.X, WELL.Y, 1), r = WELL.R * z, h = WELL.H * z;
  if (x < -300 || x > W + 300) return;
  ctx.save(); ctx.globalAlpha = 0.4; ctx.drawImage(K.glowSprite('#000000'), x - r * 1.5, y - 12 * z, r * 3, 24 * z); ctx.restore();
  // posts and the crossbar with the pulley wheel
  for (const sd of [-1, 1]) { ctx.fillStyle = sd < 0 ? '#7a5a3a' : '#5a3e26'; ctx.fillRect(x + sd * r * 0.95 - 7 * z, y - WELL.TOP * z, 14 * z, WELL.TOP * z - h * 0.4); }
  ctx.fillStyle = '#6a4a2e'; ctx.fillRect(x - r * 1.1, y - WELL.TOP * z - 8 * z, r * 2.2, 14 * z);
  const wy = y - WELL.TOP * z + 18 * z, spin = (rope?.spin || 0);
  ctx.fillStyle = '#4a3220'; ctx.beginPath(); ctx.arc(x, wy, 18 * z, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = '#8a6a44'; ctx.lineWidth = 3 * z; for (let k = 0; k < 3; k++) { const a = spin + (k * Math.PI) / 3; ctx.beginPath(); ctx.moveTo(x - Math.cos(a) * 15 * z, wy - Math.sin(a) * 15 * z); ctx.lineTo(x + Math.cos(a) * 15 * z, wy + Math.sin(a) * 15 * z); ctx.stroke(); }
  // the stone ring (the far half first, then the near face)
  ctx.fillStyle = '#5a4a3a'; ctx.beginPath(); ctx.ellipse(x, y - h, r, r * 0.26, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#1a120c'; ctx.beginPath(); ctx.ellipse(x, y - h + 2 * z, r * 0.8, r * 0.19, 0, 0, K.TAU); ctx.fill();
  // the rope from the wheel down into the well (and from the wheel to his hands)
  ctx.strokeStyle = '#c8b080'; ctx.lineWidth = Math.max(1.5, 3 * z);
  const by = K.lerp(y - h + 30 * z, y - h - 46 * z, rise);
  if (!inHand) { ctx.beginPath(); ctx.moveTo(x + 14 * z, wy); ctx.lineTo(x + 14 * z, by - 30 * z); ctx.stroke(); }
  if (rope) { ctx.beginPath(); ctx.moveTo(x - 14 * z, wy); ctx.lineTo(rope.x, rope.y); ctx.lineTo(rope.x - 8 * z, rope.y + 60 * z); ctx.stroke(); }
  if (!inHand && rise > 0.05) bucket(ctx, x + 14 * z, by, 30 * z, 0);
  const sg = ctx.createLinearGradient(x - r, 0, x + r, 0); sg.addColorStop(0, '#b8a080'); sg.addColorStop(0.5, '#a08868'); sg.addColorStop(1, '#7a6448');
  ctx.fillStyle = sg; ctx.beginPath(); ctx.moveTo(x - r, y - h); ctx.ellipse(x, y - h, r, r * 0.26, 0, Math.PI, 0, true); ctx.lineTo(x + r, y); ctx.ellipse(x, y, r, r * 0.26, 0, 0, Math.PI); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#4a3828', 0.4); ctx.lineWidth = Math.max(1, 1.6 * z);
  for (let k = 1; k < 3; k++) { ctx.beginPath(); ctx.ellipse(x, y - h + (h * k) / 3, r, r * 0.26, 0, 0, Math.PI); ctx.stroke(); }
  for (let k = 0; k < 7; k++) { const a = (k / 7) * Math.PI + 0.2, xx = x - Math.cos(a) * r; ctx.beginPath(); ctx.moveTo(xx, y - h + Math.sin(a) * r * 0.26 + (k % 2) * h / 3); ctx.lineTo(xx, y - h + Math.sin(a) * r * 0.26 + h / 3 + (k % 2) * h / 3); ctx.stroke(); }
}
// a leather bucket (screen x, top y, size r); tilt radians; water 0..1
function bucket(ctx, x, y, r, tilt = 0, water = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt);
  ctx.strokeStyle = '#3a2818'; ctx.lineWidth = Math.max(1, r * 0.08); ctx.beginPath(); ctx.arc(0, 0, r * 0.7, Math.PI, 0); ctx.stroke();
  const g = ctx.createLinearGradient(-r, 0, r, 0); g.addColorStop(0, '#8a5a36'); g.addColorStop(1, '#5a3a20');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-r * 0.7, 0); ctx.lineTo(r * 0.7, 0); ctx.lineTo(r * 0.55, r * 1.0); ctx.lineTo(-r * 0.55, r * 1.0); ctx.closePath(); ctx.fill();
  if (water > 0.05) { ctx.fillStyle = '#8ab0c8'; ctx.beginPath(); ctx.ellipse(0, r * 0.06, r * 0.66, r * 0.12, 0, 0, K.TAU); ctx.fill(); }
  ctx.fillStyle = '#4a2e18'; ctx.fillRect(-r * 0.72, -r * 0.04, r * 1.44, r * 0.1);
  ctx.restore();
}
// a big clay jar on the ground (fill level shown as a glint at its mouth)
function jar(ctx, cam, X, Y, P, level = 0) {
  const [x, y, z] = K.proj(cam, X, Y, 1), r = 44 * z;
  if (x < -100 || x > W + 100) return;
  ctx.save(); ctx.globalAlpha = 0.4; ctx.drawImage(K.glowSprite('#000000'), x - r * 1.3, y - r * 0.15, r * 2.6, r * 0.3); ctx.restore();
  const g = ctx.createLinearGradient(x - r, 0, x + r, 0); g.addColorStop(0, '#8a5236'); g.addColorStop(0.4, '#b7744a'); g.addColorStop(1, '#6a3c26');
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y - r * 1.05, r, r * 1.05, 0, 0, K.TAU); ctx.fill();
  ctx.fillRect(x - r * 0.42, y - r * 2.3, r * 0.84, r * 0.4);
  ctx.fillStyle = '#4a2a18'; ctx.beginPath(); ctx.ellipse(x, y - r * 2.3, r * 0.46, r * 0.12, 0, 0, K.TAU); ctx.fill();
  if (level > 0.02) { ctx.fillStyle = K.rgba('#a8c8e0', 0.8 * level); ctx.beginPath(); ctx.ellipse(x, y - r * 2.28, r * 0.36, r * 0.08, 0, 0, K.TAU); ctx.fill(); }
  ctx.fillStyle = K.rgba('#ffe0b8', 0.18); ctx.beginPath(); ctx.ellipse(x + r * 0.35, y - r * 1.3, r * 0.2, r * 0.5, 0.2, 0, K.TAU); ctx.fill();
}
// a reed mat on the ground (world X0..X1, depths Y0..Y1)
function matO(ctx, cam, X0, X1, Y0, Y1) {
  const [xa, ya] = K.proj(cam, X0, Y0, 1), [xb, yb] = K.proj(cam, X1, Y1, 1), z = cam.z;
  ctx.fillStyle = '#b09058'; ctx.fillRect(xa, ya, xb - xa, yb - ya);
  ctx.strokeStyle = K.rgba('#6a4e2a', 0.45); ctx.lineWidth = Math.max(1, 1.4 * z);
  for (let k = 1; k < 7; k++) { const yy = K.lerp(ya, yb, k / 7); ctx.beginPath(); ctx.moveTo(xa, yy); ctx.lineTo(xb, yy); ctx.stroke(); }
  ctx.strokeStyle = '#3e5a4a'; ctx.lineWidth = Math.max(1, 4 * z); ctx.strokeRect(xa + 4 * z, ya + 2 * z, xb - xa - 8 * z, yb - ya - 4 * z);
}
// the cane leaning against the door frame (when the old man does not hold it)
function caneLeaning(ctx, cam) {
  const [x, y, z] = K.proj(cam, HOUSE.DOOR + HOUSE.DW / 2 + 22, FB + 2, 1);
  ctx.save(); ctx.strokeStyle = LK.O.staff; ctx.lineWidth = 6 * z; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 26 * z, y - 290 * z); ctx.stroke(); ctx.restore();
}

// ------------------------------------------------------------------ the actors
const walk = (a, dist, lean = 0.05) => { a.pose = K.walkPose(dist / MH, { lean }); return a; };
const CHEST = [0.07, -0.66], HIP = [0.05, -0.47];
const actorItem = (cam, t, P, a, o = {}) => ({ Y: a.Y, f: () => { man(cam.ctx, cam, a, P, { shade: a.shade || 0 }); if (a.draw) a.draw(cam.ctx, cam, a); } });
// a basket carried at a hand (screen): r = size in px
const carry = (r, opts = {}, off = [0, 0], hand = 1) => (ctx, cam, a) => { const h = handScr(a, hand); basket(ctx, h[0] + a.facing * off[0] * a.s, h[1] + off[1] * a.s + r * 0.98, r, opts); };
// ---- the grove: he comes at dawn with an empty basket, sets it under the young palm, picks dates into it
const GROVE = { PX: 70, PY: GY - 16, MX: -60, BX: 46, BY: GY + 10 };
const PICK = [10.6, 12.0, 13.4];
function bFill(t) { return 0.1 + 0.25 * PICK.filter((c) => t > c + 1.2).length; }
function manGrove(t) {
  const a = { who: 'M', X: GROVE.MX, Y: GY + 4, facing: 1, look: LK.M, sc: 1 };
  if (t < 9.92) {
    a.X = -700 + (t - 5.0) * 130; walk(a, (t - 5.0) * 130, 0.05); a.pose.hands[1] = HIP;
    a.draw = (ctx, cam, m) => carry(0.1 * m.s, {}, [0.01, 0])(ctx, cam, m);
    return a;
  }
  if (t < 10.6) {
    const down = pulse(t, 9.95, 10.25, 10.35, 10.6);
    a.pose = K.standPose({ lean: 0.45 * down, hands: [REST[0], mixP(HIP, [0.3, -0.2], io(t, 9.95, 10.25))], headTilt: 0.15 * down });
    if (t < 10.25) a.draw = (ctx, cam, m) => carry(0.1 * m.s, {}, [0.01, 0])(ctx, cam, m);
    return a;
  }
  // three picks: reach up to the cluster, pluck, down to the basket, let go
  let hn = REST[1], lean = 0, head = 0.0, hf = REST[0];
  for (const c of PICK) {
    const up = pulse(t, c, c + 0.45, c + 0.7, c + 1.15), dn = pulse(t, c + 0.7, c + 1.0, c + 1.2, c + 1.4);
    const shake = 0.012 * Math.sin((t - c) * 40) * pulse(t, c + 0.45, c + 0.5, c + 0.65, c + 0.7);
    hn = mixP(hn, [0.36 + shake, -0.9], up); hn = mixP(hn, [0.28, -0.22], dn);
    hf = mixP(hf, [0.3, -0.84], up * 0.8);
    lean += 0.36 * dn; head += -0.12 * up + 0.12 * dn;
  }
  a.pose = K.standPose({ lean, hands: [hf, hn], headTilt: head + breathe(t) });
  a.draw = (ctx, cam, m) => {
    // the dates in his hand, then falling into the basket
    for (const c of PICK) {
      if (t > c + 0.6 && t < c + 1.25) { const h = handScr(m, 1); for (let k = 0; k < 4; k++) { ctx.fillStyle = k % 2 ? DATE : DATEL; ctx.beginPath(); ctx.ellipse(h[0] + (k - 1.5) * m.s * 0.009, h[1] + (k % 2) * m.s * 0.006, m.s * 0.008, m.s * 0.011, 0, 0, K.TAU); ctx.fill(); } }
      if (t > c + 1.15 && t < c + 1.45) { const u = K.prog(t, c + 1.15, c + 1.45), [bx, by] = K.proj(cam, GROVE.BX, GROVE.BY, 1); for (let k = 0; k < 4; k++) { ctx.fillStyle = k % 2 ? DATE : DATEL; ctx.beginPath(); ctx.ellipse(bx + (k - 1.5) * m.s * 0.012, by - m.s * 0.12 + u * m.s * 0.06, m.s * 0.008, m.s * 0.011, 0, 0, K.TAU); ctx.fill(); } }
    }
  };
  return a;
}
// close: kneeling between the full basket and a small one: two handfuls, then the white cloth over it
const KN = { MX: -34, BX: 44, GX: 118, Y: GY + 8 };
function gFill(t) { return 0.12 + 0.44 * io(t, 15.6, 15.9) + 0.44 * io(t, 16.4, 16.7); }
function manKneel(t) {
  const a = { who: 'M', X: KN.MX, Y: KN.Y - 2, facing: 1, look: LK.M, sc: 1 };
  const th = [[0.11, -0.2], [0.13, -0.19]];
  let hn = th[1], lean = 0.12, head = 0.12;
  for (const c of [15.2, 16.0]) {
    const inB = pulse(t, c, c + 0.25, c + 0.35, c + 0.55), toG = pulse(t, c + 0.35, c + 0.55, c + 0.65, c + 0.8);
    hn = mixP(hn, [0.24, -0.1], inB); hn = mixP(hn, [0.42, -0.1], toG); lean += 0.2 * (inB + toG);
  }
  const cover = io(t, 17.0, 17.8), tuck = pulse(t, 17.9, 18.1, 18.3, 18.5);
  hn = mixP(hn, [0.44, -0.16], pulse(t, 16.9, 17.1, 17.7, 17.95));
  const hf = mixP(th[0], [0.36, -0.14], pulse(t, 16.9, 17.1, 17.7, 17.95) * 0.9 + tuck);
  lean += 0.2 * pulse(t, 16.9, 17.1, 17.7, 17.95) + 0.15 * tuck;
  a.pose = K.kneelPose({ lean, hands: [hf, hn], headTilt: head + 0.06 * cover + breathe(t) });
  a.draw = (ctx, cam, m) => {
    for (const c of [15.2, 16.0]) if (t > c + 0.25 && t < c + 0.7) { const h = handScr(m, 1); for (let k = 0; k < 5; k++) { ctx.fillStyle = k % 2 ? DATE : DATEL; ctx.beginPath(); ctx.ellipse(h[0] + (k - 2) * m.s * 0.008, h[1] - m.s * 0.006 + (k % 2) * m.s * 0.006, m.s * 0.008, m.s * 0.011, 0, 0, K.TAU); ctx.fill(); } }
  };
  return a;
}
// ---- the path: the basket on his shoulder
function manPath(t) {
  const a = { who: 'M', X: 620 + (t - 19.2) * 140, Y: GY + 8, facing: 1, look: LK.M, sc: 1 };
  walk(a, (t - 19.2) * 140, 0.06); a.pose.hands[1] = HIP;
  a.draw = (ctx, cam, m) => carry(0.085 * m.s, { fill: 1, cover: 1, t }, [0.01, 0])(ctx, cam, m);
  return a;
}
// ---- the house: he arrives, knocks; the door opens; the old man comes out
const MD = 3280, OD = 3450;
function manHouse(t) {
  const a = { who: 'M', X: MD, Y: GY + 8, facing: 1, look: LK.M, sc: 1 };
  const gR = (m) => 0.085 * m.s;
  if (t < 27.49) { a.X = 2960 + (t - 25.2) * 140; walk(a, (t - 25.2) * 140, 0.06); a.pose.hands[1] = HIP; a.draw = (ctx, cam, m) => carry(gR(m), { fill: 1, cover: 1, t }, [0.01, 0])(ctx, cam, m); return a; }
  if (t < 29.6) {
    const down = io(t, 27.5, 27.75), knock = io(t, 27.7, 27.8) * (1 - io(t, 28.45, 28.6)), tap = 0.03 * Math.max(0, Math.sin((t - 27.75) * Math.PI / 0.3 * 2)) * knock;
    const hn = mixP(HIP, [0.05, -0.47], down);
    const hf = mixP(REST[0], [0.33 + tap, -0.66], knock);
    a.pose = K.standPose({ lean: 0.02 + 0.03 * knock, hands: [hf, hn], headTilt: 0.03 + breathe(t) - 0.05 * io(t, 28.6, 29.0) });
    a.draw = (ctx, cam, m) => carry(gR(m), { fill: 1, cover: 1, t }, [0.01, 0])(ctx, cam, m);
    return a;
  }
  if (t < 34.0) {
    // the embrace (the basket set down on the step), then he takes it up again
    const step = io(t, 29.7, 30.1), hug = io(t, 30.1, 30.5) * (1 - io(t, 32.3, 32.7)), pat = 0.02 * Math.sin((t - 30.6) * 9) * pulse(t, 30.6, 30.8, 31.6, 31.9);
    const pick = pulse(t, 33.15, 33.5, 33.6, 33.95), hold = io(t, 33.6, 33.95);
    a.X = K.lerp(MD, MD + 36, step) - 24 * io(t, 32.6, 33.1);
    let hn = mixP(REST[1], [0.27, -0.78 + pat], hug), hf = mixP(REST[0], [0.2, -0.62], hug * 0.7);
    hn = mixP(hn, [0.15, -0.1], pick); hf = mixP(hf, [0.12, -0.1], pick);
    hn = mixP(hn, [0.3, -0.55], hold); hf = mixP(hf, [0.26, -0.54], hold);
    a.pose = K.standPose({ lean: 0.04 + 0.04 * hug + 0.5 * pick, hands: [hf, hn], headTilt: 0.04 + 0.12 * hug + 0.15 * pick + breathe(t) });
    a.draw = (ctx, cam, m) => { if (t > 33.55) { const h = handScr(m, 1); basket(ctx, h[0] - m.s * 0.02, h[1] + m.s * 0.07, gR(m), { fill: 1, cover: 1, t }); } };
    return a;
  }
  // the gift: he holds it out; the old man takes it; his hand on his chest
  const give = io(t, 34.5, 35.1), chest = pulse(t, 36.8, 37.2, 37.8, 38.2);
  a.X = MD + 12;
  let hn = mixP([0.27, -0.55], [0.3, -0.54], give), hf = mixP([0.23, -0.54], [0.27, -0.55], give);
  hn = mixP(hn, REST[1], io(t, 35.2, 35.6)); hf = mixP(hf, REST[0], io(t, 35.2, 35.6));
  hn = mixP(hn, CHEST, chest);
  a.pose = K.standPose({ lean: 0.04 + 0.05 * give * (1 - io(t, 35.2, 35.6)), hands: [hf, hn], headTilt: 0.06 + 0.08 * chest + breathe(t) });
  a.draw = (ctx, cam, m) => { if (t < 34.85) { const h = handScr(m, 1); basket(ctx, h[0] - m.s * 0.02, h[1] + m.s * 0.07, gR(m), { fill: 1, cover: 1, t }); } };
  return a;
}
function oldHouse(t) {
  const a = { who: 'O', X: OD, Y: GY + 2, facing: -1, look: LK.O, sc: 1 };
  if (t < 28.9) { a.alpha = 0; a.pose = K.standPose({}); return a; }
  if (t < 29.8) {
    const u = io(t, 28.9, 29.8);
    a.X = K.lerp(HOUSE.DOOR, OD, u); a.Y = K.lerp(FB + 4, GY + 2, u); a.sc = K.lerp(0.9, 1, u); a.alpha = K.clamp(u * 3);
    return walk(a, (t - 28.9) * 110, 0.08);
  }
  const noStaff = { ...LK.O, staff: null };
  if (t < 34.0) {
    const step = io(t, 29.7, 30.1), hug = io(t, 30.1, 30.5) * (1 - io(t, 32.3, 32.7)), pat = 0.02 * Math.sin((t - 30.9) * 8) * pulse(t, 30.9, 31.1, 31.9, 32.2);
    a.X = K.lerp(OD, OD - 46, step) + 48 * io(t, 32.6, 33.1); a.look = noStaff;
    const openA = io(t, 33.3, 33.8);
    let hn = mixP(REST[1], [0.26, -0.76 + pat], hug), hf = mixP(REST[0], [0.2, -0.6], hug * 0.7);
    hn = mixP(hn, [0.25, -0.64], openA); hf = mixP(hf, [0.15, -0.68], openA);
    a.pose = K.standPose({ lean: 0.06 + 0.04 * hug, hands: [hf, hn], headTilt: 0.06 + 0.14 * hug + breathe(t, 1) });
    return a;
  }
  a.X = OD + 2; a.look = noStaff;
  const take = io(t, 34.55, 35.1), lift = pulse(t, 35.6, 36.1, 36.4, 36.7), chest = pulse(t, 36.7, 37.1, 37.9, 38.2), nod = pulse(t, 37.0, 37.2, 37.3, 37.55);
  let hn = mixP([0.25, -0.64], [0.22, -0.55], take), hf = mixP([0.15, -0.68], [0.19, -0.55], take);
  hn = mixP(hn, [0.22, -0.52], io(t, 35.1, 35.5)); hf = mixP(hf, [0.2, -0.5], io(t, 35.1, 35.5));
  hn = mixP(hn, [0.3, -0.62], lift); hn = mixP(hn, CHEST, chest);
  a.pose = K.standPose({ lean: 0.06 + 0.04 * take, hands: [hf, hn], headTilt: 0.08 + 0.1 * nod + 0.06 * lift + breathe(t, 1) });
  a.draw = (ctx, cam, o) => { if (t >= 34.85) { const h = handScr(o, 0); basket(ctx, h[0] + o.facing * o.s * 0.02, h[1] + o.s * 0.07, 0.085 * o.s, { fill: 1, cover: 1, open: io(t, 35.7, 36.2), t }); } };
  return a;
}
// ---- the well: he draws water; the old man watches leaning on his cane
const PULLS = [38.6, 39.5, 40.4];
function wellState(t) {
  const rise = K.clamp(PULLS.reduce((s, c) => s + io(t, c + 0.1, c + 0.8) / 3, 0)), grab = io(t, 41.3, 41.7), pour = io(t, 41.9, 42.3) * (1 - io(t, 43.3, 43.6)), set = io(t, 43.6, 44.1);
  return { rise, grab, pour, set, level: io(t, 42.2, 43.4) };
}
function manWell(t) {
  const a = { who: 'M', X: 3770, Y: GY - 4, facing: 1, look: LK.M, sc: 1 };
  const S = wellState(t);
  let hn = [0.3, -0.92], hf = [0.24, -0.7];
  for (const c of PULLS) {
    const u = K.prog(t, c, c + 0.9), d = Math.sin(Math.PI * u);
    if (t > c && t < c + 0.9) { hn = [0.28, K.lerp(-0.95, -0.55, u)]; hf = [0.24, K.lerp(-0.62, -0.92, u)]; }
  }
  if (t < PULLS[0]) { const r = io(t, 38.2, 38.6); hn = mixP(REST[1], [0.3, -0.95], r); hf = mixP(REST[0], [0.24, -0.62], r); }
  hn = mixP(hn, [0.4, -0.62], S.grab); hf = mixP(hf, [0.36, -0.6], S.grab);
  hn = mixP(hn, [0.36, -0.5], S.pour); hf = mixP(hf, [0.3, -0.62], S.pour);
  hn = mixP(hn, REST[1], S.set); hf = mixP(hf, REST[0], S.set);
  const pullLean = PULLS.reduce((s, c) => s + 0.08 * pulse(t, c, c + 0.45, c + 0.5, c + 0.9), 0);
  a.pose = K.standPose({ lean: 0.03 + pullLean - 0.04 * S.pour + 0.06 * S.grab * (1 - S.set), hands: [hf, hn], headTilt: -0.05 + 0.12 * S.pour + breathe(t) });
  a.wellS = S;
  return a;
}
function oldWell(t) {
  const a = { who: 'O', X: 3610, Y: GY - 10, facing: 1, look: LK.O, sc: 1 };
  const nod = pulse(t, 43.7, 43.9, 44.0, 44.3);
  a.pose = K.standPose({ lean: 0.07, hands: [REST[0], [0.16, -0.48]], headTilt: 0.06 + 0.12 * nod + breathe(t, 1) + 0.04 * Math.sin(t * 0.7) });
  return a;
}
// ---- sitting together on the mat in the shade; he offers him dates
const SIT = { MX: 3536, OX: 3696, Y: FB + 54, GX: 3616 };
function manSit(t) {
  const a = { who: 'M', X: SIT.MX, Y: SIT.Y, facing: 1, look: LK.M, sc: 1, shade: 0.5 };
  const lap = [[0.17, -0.17], [0.19, -0.16]];
  const take = pulse(t, 46.0, 46.4, 46.6, 46.9), eat = pulse(t, 46.9, 47.2, 47.5, 47.8), talk = pulse(t, 48.4, 48.8, 49.8, 50.2);
  let hn = mixP(lap[1], [0.33, -0.42], take); hn = mixP(hn, [0.12, -0.78], eat); hn = mixP(hn, [0.28, -0.4 + 0.03 * Math.sin(t * 3)], talk);
  a.pose = K.sitPose({ lean: 0.05 + 0.06 * take, hands: [lap[0], hn], headTilt: 0.04 + 0.05 * eat + breathe(t) + 0.04 * pulse(t, 49.0, 49.2, 49.3, 49.6) });
  return a;
}
function oldSit(t) {
  const a = { who: 'O', X: SIT.OX, Y: SIT.Y, facing: -1, look: { ...LK.O, staff: null }, sc: 1, shade: 0.5 };
  const lap = [[0.17, -0.17], [0.19, -0.16]];
  const dip = pulse(t, 45.0, 45.4, 45.5, 45.8), offer = io(t, 45.5, 46.0) * (1 - io(t, 46.5, 46.9)), laugh = pulse(t, 48.0, 48.3, 49.4, 49.8);
  let hn = mixP(lap[1], [0.27, -0.12], dip); hn = mixP(hn, [0.34, -0.42], offer); hn = mixP(hn, [0.4, -0.48], laugh);
  a.pose = K.sitPose({ lean: 0.04 + 0.08 * dip + 0.05 * offer + 0.08 * laugh, hands: [lap[0], hn], headTilt: 0.06 + 0.06 * dip + 0.06 * laugh + breathe(t, 1) });
  a.draw = (ctx, cam, o) => { if (t > 45.5 && t < 46.7) { const h = handScr(o, 1); for (let k = 0; k < 3; k++) { ctx.fillStyle = k % 2 ? DATE : DATEL; ctx.beginPath(); ctx.ellipse(h[0] + (k - 1) * o.s * 0.01, h[1] - o.s * 0.008, o.s * 0.009, o.s * 0.012, 0, 0, K.TAU); ctx.fill(); } } };
  return a;
}
// ---- farewell: he walks home along the channel, turns and raises his hand; the old man raises his at the door
function manBye(t) {
  const a = { who: 'M', X: 3300, Y: GY + 8, facing: -1, look: LK.M, sc: 1 };
  if (t < 53.5) { a.X = 3300 - (t - 50.4) * 120; return walk(a, (t - 50.4) * 120, 0.05); }
  a.X = 3300 - 3.1 * 120;
  if (t < 55.6) {
    a.facing = turn(t, 53.5, -1, 1, 0.3) ; if (t > 55.25) a.facing = turn(t, 55.25, 1, -1, 0.3);
    const wave = pulse(t, 53.9, 54.2, 54.9, 55.2), w2 = 0.04 * Math.sin((t - 54.2) * 8) * wave;
    a.pose = K.standPose({ hands: [REST[0], mixP(REST[1], [0.16 + w2, -1.0], wave)], headTilt: 0.02 + breathe(t) });
    return a;
  }
  a.X -= (t - 55.6) * 120; return walk(a, (t - 55.6) * 120 + 400, 0.05);
}
function oldBye(t) {
  const a = { who: 'O', X: HOUSE.DOOR + 40, Y: GY - 4, facing: -1, look: LK.O, sc: 1 };
  const wave = pulse(t, 54.0, 54.3, 55.0, 55.3), w2 = 0.04 * Math.sin((t - 54.3) * 7) * wave;
  a.pose = K.standPose({ lean: 0.06, hands: [mixP(REST[0], [0.08 + w2, -1.0], wave), [0.16, -0.48]], headTilt: 0.05 + breathe(t, 1) });
  return a;
}

// ------------------------------------------------------------------ the shots
const TOPC = [W / 2, 420];
const PALMS_B = [[-1000, 700, 0.3], [-520, 760, 1.1], [420, 720, 2.2], [980, 680, 0.8], [1700, 740, 1.7], [2350, 700, 2.9], [2900, 760, 0.4], [4060, 820, 1.4], [4600, 700, 2.4]];
function scenery(cam, t, P, items, o = {}) {
  for (const [X, h, ph] of PALMS_B) items.push({ Y: FB - 30, f: () => {
    const [x, y, z] = K.proj(cam, X, FB - 34, 1);
    if (x > -300 && x < W + 300) { cam.ctx.save(); cam.ctx.globalAlpha = 0.45; cam.ctx.drawImage(K.glowSprite('#2a1a0c'), x - 50 * z, y - 9 * z, 120 * z, 18 * z); cam.ctx.restore(); }
    palm(cam.ctx, cam, t, X, FB - 34, h, P, ph);
  } });
  items.push({ Y: FB - 2, f: () => facadeSprite(cam.ctx, cam, A.house) });
  items.push({ Y: FB - 1, f: () => { doorLeaf(cam.ctx, cam, o.door ?? 0); if (o.cane) caneLeaning(cam.ctx, cam); } });
  items.push({ Y: GROVE.PY, f: () => youngPalm(cam.ctx, cam, t, GROVE.PX, GROVE.PY, P, o.picked ?? 1) });
  if (!o.noWell) items.push({ Y: WELL.Y, f: () => well(cam.ctx, cam, t, P, o.well || {}) });
  items.push({ Y: FB + 4, f: () => matO(cam.ctx, cam, 3470, 3770, FB + 18, GY + 22) });
}
function camA(ctx, X, z, sy, Y = GY) { const c = cl(X, z, sy, Y); c.ctx = ctx; return c; }
// cover: at the old man's door, the golden morning: he holds out the covered basket, the old man opens his arms
function S0(ctx, t) {
  const ts = 34.2 + 0.04 * t, cam = camA(ctx, 3366 + 3 * t, 2.15 + 0.01 * t, 1830), P = todAt(ts);
  const items = []; scenery(cam, ts, P, items, { door: 1, cane: true });
  items.push(actorItem(cam, ts, P, oldHouse(ts)), actorItem(cam, ts, P, manHouse(ts)));
  oasisSet(ctx, cam, ts, P, items);
}
// dawn over the oasis; he comes to his grove with an empty basket on his shoulder (the camera cranes down)
function S1(ctx, t) {
  const u = io(t, 5.0, 10.4), cam = camA(ctx, K.lerp(-520, -80, u), K.lerp(0.78, 1.12, u), K.lerp(1500, 1700, u)), P = todAt(t);
  const items = []; scenery(cam, t, P, items, { picked: 0 });
  const m = manGrove(t); items.push(actorItem(cam, t, P, m));
  items.push({ Y: GROVE.BY, f: () => { if (t >= 10.25) { const [x, y, z] = K.proj(cam, GROVE.BX, GROVE.BY, 1); basket(ctx, x, y, 0.1 * MH * z, { fill: bFill(t) }); } } });
  oasisSet(ctx, cam, t, P, items, { flyAt: [5.4], flyY: 820 });
}
// sunrise in the grove: he picks dates from the low cluster into his basket
function S2(ctx, t) {
  const cam = camA(ctx, kf(t, [[10.0, 20], [15.0, 40]]), kf(t, [[10.0, 1.75], [15.0, 1.9]]), 1720), P = todAt(t);
  const items = []; scenery(cam, t, P, items, { picked: K.clamp((t - 10.6) / 4.2) });
  items.push(actorItem(cam, t, P, manGrove(t)));
  items.push({ Y: GROVE.BY, f: () => { const [x, y, z] = K.proj(cam, GROVE.BX, GROVE.BY, 1); basket(ctx, x, y, 0.1 * MH * z, { fill: bFill(t) }); } });
  oasisSet(ctx, cam, t, P, items);
}
// close: the best dates into a small basket, the white cloth over it
function S3(ctx, t) {
  const cam = camA(ctx, kf(t, [[15.0, 60], [19.2, 66]]), kf(t, [[15.0, 2.7], [19.2, 2.85]]), 1640, KN.Y), P = todAt(t);
  const items = []; scenery(cam, t, P, items, { picked: 1 });
  items.push(actorItem(cam, t, P, manKneel(t)));
  items.push({ Y: KN.Y + 2, f: () => { const [x, y, z] = K.proj(cam, KN.BX, KN.Y + 2, 1); basket(ctx, x, y, 0.1 * MH * z, { fill: 0.85 - 0.2 * io(t, 15.2, 16.8) }); } });
  items.push({ Y: KN.Y + 12, f: () => {
    const [x, y, z] = K.proj(cam, KN.GX, KN.Y + 12, 1); basket(ctx, x, y, 0.075 * MH * z, { fill: gFill(t), cover: io(t, 17.0, 17.8), t });
    if (t < 16.95) { const [cx, cy] = K.proj(cam, KN.GX + 70, KN.Y + 16, 1); ctx.fillStyle = '#f2ede2'; ctx.fillRect(cx - 18 * z, cy - 7 * z, 36 * z, 7 * z); ctx.fillStyle = '#d8d0c0'; ctx.fillRect(cx - 18 * z, cy - 3 * z, 36 * z, 2 * z); }
  } });
  oasisSet(ctx, cam, t, P, items);
}
// the path along the channel; the basket on his shoulder; his footprints stay behind on the path
const PRINTS4 = walkPrints(620, 19.2, 25.4, 140, GY + 8, 1);
function S4(ctx, t) {
  const m = manPath(t), cam = camA(ctx, m.X + 40 + 60 * K.prog(t, 19.2, 25.2), kf(t, [[19.2, 1.5], [25.2, 1.42]]), 1700), P = todAt(t);
  const items = []; scenery(cam, t, P, items, {});
  items.push(actorItem(cam, t, P, m));
  oasisSet(ctx, cam, t, P, items, { prints: PRINTS4, flyAt: [20.0], flyY: 760 });
}
// the old man's house: he knocks; the door opens; the old man comes out
const PRINTS5 = walkPrints(2960, 25.2, 27.5, 140, GY + 8, 1);
function S5(ctx, t) {
  const cam = camA(ctx, kf(t, [[25.2, 3150], [27.6, 3320], [29.6, 3345]]), kf(t, [[25.2, 1.25], [29.6, 1.42]]), 1730), P = todAt(t);
  const items = []; scenery(cam, t, P, items, { door: io(t, 28.6, 29.3) });
  items.push(actorItem(cam, t, P, oldHouse(t)), actorItem(cam, t, P, manHouse(t)));
  oasisSet(ctx, cam, t, P, items, { prints: PRINTS5 });
}
// they embrace (the basket waits on the step)
function S6(ctx, t) {
  const cam = camA(ctx, kf(t, [[29.6, 3352], [34.0, 3358]]), kf(t, [[29.6, 2.2], [34.0, 2.36]]), 1760), P = todAt(t);
  const items = []; scenery(cam, t, P, items, { door: 1, cane: true });
  items.push(actorItem(cam, t, P, oldHouse(t)), actorItem(cam, t, P, manHouse(t)));
  items.push({ Y: GY + 14, f: () => { if (t < 33.55) { const [x, y, z] = K.proj(cam, 3342, GY + 14, 1); basket(ctx, x, y, 0.085 * MH * z, { fill: 1, cover: 1, t }); } } });
  oasisSet(ctx, cam, t, P, items);
}
// the gift: the old man lifts the cloth (the dates), a hand on his chest
function S7(ctx, t) {
  const cam = camA(ctx, kf(t, [[34.0, 3362], [38.2, 3366]]), kf(t, [[34.0, 2.55], [38.2, 2.7]]), 1720), P = todAt(t);
  const items = []; scenery(cam, t, P, items, { door: 1, cane: true });
  items.push(actorItem(cam, t, P, oldHouse(t)), actorItem(cam, t, P, manHouse(t)));
  oasisSet(ctx, cam, t, P, items);
}
// the well: he draws the bucket up and fills the old man's jar
function S8(ctx, t) {
  const cam = camA(ctx, kf(t, [[38.2, 3760], [44.6, 3790]]), kf(t, [[38.2, 1.6], [44.6, 1.72]]), 1730), P = todAt(t);
  const m = manWell(t), S = m.wellS, items = [];
  scenery(cam, t, P, items, { door: 1, cane: false, noWell: true });     // the well is drawn below with the rope state
  items.push({ Y: WELL.Y, f: () => {
    const h = m.s ? handScr(m, 1) : null;
    well(ctx, cam, t, P, { rope: h && S.grab < 0.5 ? { x: h[0], y: h[1], spin: S.rise * 12 } : null, rise: S.rise, inHand: S.grab > 0.5 });
  } });
  items.push({ Y: GY + 12, f: () => jar(ctx, cam, 3842, GY + 12, P, S.level) });
  items.push({ Y: FB + 30, f: () => { const [x, y, z] = K.proj(cam, 3610, FB + 30, 1); basket(ctx, x, y, 0.085 * MH * z, { fill: 1, cover: 1, open: 0.5, t }); } });
  items.push(actorItem(cam, t, P, oldWell(t)));
  items.push({ Y: m.Y, f: () => {
    man(ctx, cam, m, P);
    if (S.grab > 0.5 && S.set < 0.5) {
      const h = handScr(m, 1), tilt = -1.5 * S.pour;
      bucket(ctx, h[0] + 10 * cam.z, h[1] - 8 * cam.z, 30 * cam.z, tilt, 1 - 0.8 * S.level);
      if (S.pour > 0.6) {
        // the water poured into the jar (a stream and a few drops)
        const [jx, jy] = K.proj(cam, 3842, GY + 12, 1), top = jy - 44 * cam.z * 2.3;
        ctx.save(); ctx.strokeStyle = K.rgba('#cfe4f0', 0.85); ctx.lineWidth = 7 * cam.z; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(h[0] + 34 * cam.z, h[1] + 4 * cam.z); ctx.quadraticCurveTo(jx + 8 * cam.z, h[1] + 10 * cam.z, jx, top); ctx.stroke();
        for (let k = 0; k < 6; k++) { const u = ((t * 3 + k / 6) % 1); ctx.fillStyle = K.rgba('#e6f2fa', 0.8 * (1 - u)); ctx.beginPath(); ctx.arc(jx + (k - 2.5) * 7 * cam.z * u, top - 10 * cam.z * Math.sin(Math.PI * u), 3 * cam.z, 0, K.TAU); ctx.fill(); }
        ctx.restore();
      }
    } else if (S.set >= 0.5) { const [x, y] = K.proj(cam, WELL.X - 40, WELL.Y, 1); bucket(ctx, x, y - WELL.H * cam.z - 30 * cam.z, 30 * cam.z, 0, 0.2); }
  } });
  oasisSet(ctx, cam, t, P, items);
}
// together on the mat in the palm's shade; the old man offers him dates
function S9(ctx, t) {
  const cam = camA(ctx, kf(t, [[44.6, 3616], [50.4, 3620]]), kf(t, [[44.6, 2.1], [50.4, 2.25]]), 1660, SIT.Y), P = todAt(t);
  const items = []; scenery(cam, t, P, items, { door: 1, cane: true });
  items.push({ Y: FB + 6, f: () => shadeSpots(ctx, cam, t, P) });
  items.push({ Y: SIT.Y + 8, f: () => { const [x, y, z] = K.proj(cam, SIT.GX, SIT.Y + 8, 1); basket(ctx, x, y, 0.085 * MH * z, { fill: 1, cover: 1, open: 1, t }); } });
  items.push(actorItem(cam, t, P, oldSit(t)), actorItem(cam, t, P, manSit(t)));
  oasisSet(ctx, cam, t, P, items);
}
// the palm's shade and sun specks on the mat
function shadeSpots(ctx, cam, t, P) {
  const [x0, y0, z] = K.proj(cam, 3440, FB + 10, 1), [x1, y1] = K.proj(cam, 3800, GY + 30, 1);
  ctx.save(); ctx.fillStyle = 'rgba(40,26,14,0.26)'; ctx.beginPath(); ctx.ellipse((x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) * 0.6, (y1 - y0) * 0.9, 0, 0, K.TAU); ctx.fill();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 14; i++) { const x = K.lerp(x0, x1, K.rnd(i, 95)) + 6 * z * Math.sin(t * 0.5 + i), y = K.lerp(y0, y1, K.rnd(i, 96)), r = (8 + 10 * K.rnd(i, 97)) * z; ctx.globalAlpha = 0.45 + 0.2 * Math.sin(t * 0.9 + i); ctx.drawImage(K.glowSprite('#ffe0a8'), x - r, y - r * 0.35, 2 * r, 0.7 * r); }
  ctx.restore();
}
// farewell, then the oasis from above
function S10(ctx, t) {
  const u = io(t, 50.4, 58), v = K.prog(t, 58, 62);
  const cam = camA(ctx, K.lerp(3200, 3230, u) - 20 * v, K.lerp(1.3, 0.84, u) - 0.03 * v, K.lerp(1740, 1700, u)), P = todAt(t);
  const items = []; scenery(cam, t, P, items, { door: 1 });
  items.push(actorItem(cam, t, P, oldBye(t)), actorItem(cam, t, P, manBye(t)));
  oasisSet(ctx, cam, t, P, items, { prints: walkPrints(3300, 50.4, 53.5, 120, GY + 8, -1).concat(walkPrints(2928, 55.6, 62, 120, GY + 8, -1)), flyAt: [52.5, 57.0], flyY: 820 });
}
const SHOTS = [[0, S0, 0], [5.0, S1, 0.9], [10.0, S2, 0.6], [15.0, S3, 0.4], [19.2, S4, 0.6], [25.2, S5, 0.6], [29.6, S6, 0], [34.0, S7, 0], [38.2, S8, 0.6], [44.6, S9, 0.6], [50.4, S10, 0.8]];
function draw(ctx, t) {
  for (const k in ANCH) delete ANCH[k];
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][0]) i--;
  const nb = SHOTS[i + 1], pb = SHOTS[i];
  if (nb && nb[2] > 0 && t > nb[0] - nb[2] / 2) dissolve(ctx, t, pb[1], nb[1], K.prog(t, nb[0] - nb[2] / 2, nb[0] + nb[2] / 2));
  else if (i > 0 && pb[2] > 0 && t < pb[0] + pb[2] / 2) dissolve(ctx, t, SHOTS[i - 1][1], pb[1], K.prog(t, pb[0] - pb[2] / 2, pb[0] + pb[2] / 2));
  else pb[1](ctx, t);
  for (const k of ['c1', 'c2', 'c3']) ANCH[k] = TOPC;
}
function dissolve(ctx, t, Af, Bf, u) {
  Af(ctx, t);
  BUFX.setTransform(1, 0, 0, 1, 0, 0); BUFX.globalAlpha = 1; BUFX.globalCompositeOperation = 'source-over';
  BUFX.clearRect(0, 0, W, H);
  Bf(BUFX, t);
  ctx.save(); ctx.globalAlpha = K.ease.inOutSine(u); ctx.drawImage(BUF, 0, 0); ctx.restore();
}
function labelAt(key) { return ANCH[key] || null; }

export default {
  style: 'story_oasis', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 240, bottom: 860 }, hookBias: 0.1,
  endRegion: { top: 230, bottom: 1120 }, endBias: 0.22,
  scrim: 0.42, vignette: 0.45, grain: 0.045,
};
