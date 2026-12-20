// h5735 «ويحك! قطعت عنق صاحبك» (Abu Bakrah, al-Bukhari & Muslim) : STORY EPISODE (a narrated event, a short film).
// The hadith: «أن رجلًا ذكر عند النبي ﷺ فأثنى عليه رجلٌ خيرًا، فقال النبي ﷺ: «ويحك! قطعت عنق صاحبك» يقوله مرارًا: «إن كان أحدكم مادحا لا
// محالة فليقل: أحسب كذا وكذا إن كان يرى أنه كذلك وحسيبه الله، ولا يُزكَّى على الله أحد»». HadeethEnc: the Muslim keeps away from «المبالغة
// في الثناء»; «ويحك: كلمة تقال للترحم»; «قطعت عنق صاحبك: أهلكتموه، وهو استعارة» (a figure of speech: NOTHING of it is pictured, no
// violence); «يقوله مرارًا: والتكرير للمبالغة في الزجر».
// The film, in the hadith's order (only the hadith's events; the rest is neutral staging: the place, the light, time passing):
//   0 cover  in the shade of the early mosque, a man (deep-blue robe, cream cloak, white turban) praises with both hands raised
//   1 hook + «عن أبي بكرة …» afternoon over the mosque: the court, the palms, pigeons; men sit together in the shade on a mat
//   2 «أن رجلًا ذكر عند النبي ﷺ» the men talk (a man is mentioned); the camera glides along the circle
//   3 «فأثنى عليه رجلٌ خيرًا،» the man in blue praises: he leans in, his hands rise and open, higher and higher (المبالغة)
//   4 «فقال النبي ﷺ :» he stops; his hands sink to his knees; the others lower their eyes
//   5 «ويحك! قطعت عنق صاحبك» close: he bows his head (the words are the caption only)
//   6 «يقوله مرارًا:» three cuts, closer each time (the words said again and again): him, the listeners, him again
//   7 «إن كان أحدكم مادحا لا محالة فليقل:» wide under the roof: everyone listens; light shafts through the fronds
//   8 «أحسب كذا وكذا إن كان يرى أنه كذلك» he raises his head and listens, a hand on his chest
//   9 «وحسيبه الله،» a calm two-shot under the roof (no sky in the frame at the words that name Allah)
//  10 «ولا يُزكَّى على الله أحد» wide under the roof: the whole circle in the shade
//  11 golden light; the camera draws back; doves fly; the hadith pages, the source, the brand.
// The Prophet ﷺ is NEVER shown in any form: no figure, hand, shadow, seat or place of his. The men sit in a closed circle (two
// facing arcs, no gap); nobody turns to an empty place; his words are captions at the top while the camera stays on the men.
// Faceless adult men only; no women, no children. Nothing for Allah (no light or sky shot at His name). No text here: every
// string comes from render_data.

const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX, LO, LOX;
const ANCH = {}, A = {};

const LK = {
  // the man who praises: deep-blue robe, cream cloak, white turban, black beard
  P: { skin: '#c49a78', beard: '#1e1612', robe: '#2e4a78', robe2: '#e3d4b0', cloak: true, wrap: '#fbf6ea', wrapStyle: 'turban', trousers: '#3e4450' },
  A1: { skin: '#b4865f', beard: '#6e6860', robe: '#8c6c4c', wrap: '#e4dccb', wrapStyle: 'cap', trousers: '#5a4a3a' },
  B1: { skin: '#c09272', beard: '#3a2a1e', robe: '#7a3a30', wrap: '#efe8da', wrapStyle: 'ghutra', trousers: '#4a3430' },
  B2: { skin: '#bd9070', beard: '#5a4a3a', robe: '#5e6e4e', wrap: '#f2ece0', wrapStyle: 'turban', trousers: '#44483a' },
  B3: { skin: '#b88a66', beard: '#2c241e', robe: '#cfc2a4', robe2: '#8a6a4a', cloak: true, wrap: '#e9e2d2', wrapStyle: 'cap', trousers: '#5a4a3c' },
  Q1: { skin: '#c09272', beard: '#3a2c22', robe: '#a8937a', wrap: '#e8e0d0', wrapStyle: 'turban', trousers: '#5a4a3c' },
  Q2: { skin: '#b88a66', beard: '#2c241e', robe: '#8a7a5a', wrap: '#ddd6c6', wrapStyle: 'cap', trousers: '#4a4a40', bundle: '#6e5a44' },
};

// ------------------------------------------------------------------ time of day
const BASEP = { top: '#4b7cba', mid: '#8db2d6', low: '#e7d8bf', hor: '#f7d9aa', sunA: 1, sunX: 0.5, sunH: 300, cw: 0.2, cloudA: 0.7,
  grade: '#ffe9cc', gradeA: 0.12, rim: '#ffd9a2', rimA: 0.6, key: '#fff0d2', keyA: 0.18, dir: -1, hazeC: '#f3dcb8', hazeA: 0.3,
  dust: 0.2, shadowA: 0.42, glowC: '#ffe0a8', glowA: 0.1, shadowL: 1 };
const T = (o) => ({ ...BASEP, ...o });
const TOD = {
  morning: T({ top: '#4676b6', mid: '#8bb0d4', low: '#ecd6b6', hor: '#f8d8a6', sunX: 0.2, sunH: 520, cw: 0.25, grade: '#ffeed8', gradeA: 0.12,
    rim: '#ffe2b8', rimA: 0.6, key: '#fff0d2', keyA: 0.2, dir: -1, dust: 0.22, glowA: 0.07, shadowL: 1.0 }),
  noon: T({ top: '#3f72b8', mid: '#86b0d8', low: '#e9dcc4', hor: '#f4e0b8', sunX: 0.8, sunH: 760, sunA: 0.85, cw: 0.15, grade: '#fff2e0', gradeA: 0.08,
    rim: '#fff0d0', rimA: 0.45, key: '#fff6e0', keyA: 0.22, dir: -0.3, dust: 0.18, glowA: 0.05, shadowL: 0.55 }),
  after: T({ top: '#4a74b0', mid: '#93b4d2', low: '#efd8b4', hor: '#f6d6a4', sunX: 0.84, sunH: 620, cw: 0.35, grade: '#ffe8cc', gradeA: 0.14,
    rim: '#ffdcae', rimA: 0.62, key: '#fff0d2', keyA: 0.2, dir: 1, dust: 0.28, glowA: 0.07, shadowL: 0.95 }),
  golden: T({ top: '#3f5a96', mid: '#a88a98', low: '#f2b07a', hor: '#ffd08a', sunX: 0.86, sunH: 280, cw: 0.9, grade: '#ffc890', gradeA: 0.26,
    rim: '#ffc27a', rimA: 0.9, key: '#ffd8a8', keyA: 0.2, dir: 1, hazeC: '#f0b080', hazeA: 0.32, dust: 0.42, glowC: '#ffb868', glowA: 0.17, shadowL: 1.6 }),
  dusk: T({ top: '#2c3a6e', mid: '#7a6a8e', low: '#e09a78', hor: '#f6b884', sunX: 0.9, sunH: 60, cw: 1, cloudA: 0.75, grade: '#e8a888', gradeA: 0.3,
    rim: '#ffb070', rimA: 0.8, key: '#ffc89a', keyA: 0.14, dir: 1, hazeC: '#d89880', hazeA: 0.36, dust: 0.3, glowC: '#ff9c60', glowA: 0.18, shadowL: 1.9 }),
};
function todAt(t) {
  return K.palAt(t, [[0, TOD.after], [30, TOD.after], [46, TOD.golden], [60, TOD.golden], [68, TOD.dusk]]);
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
  A.town = { variants: [c], p: 0.3, x0: -1300, y0: -300, tile: true };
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
// the lane: a row of mud-brick houses; Yazid's door (open, dark inside) at world X = 0, a mud bench beside it
function paintGround(seed, pebbles) {
  const [c, x] = K.mk(2400, 1500);
  const g = x.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, '#d8bf98'); g.addColorStop(0.3, '#cfb58c'); g.addColorStop(1, '#a88c66');
  x.fillStyle = g; x.fillRect(0, 0, 2400, 1500);
  for (let i = 0; i < 900; i++) {
    const cx = K.rnd(i, seed) * 2400, cy = Math.pow(K.rnd(i, seed + 1), 0.9) * 1500, L = (20 + K.rnd(i, seed + 2) * 70) * (0.6 + cy / 900);
    const col = K.shade('#c8ad84', (K.rnd(i, seed + 3) - 0.5) * 0.2);
    for (const ox of [-2400, 0, 2400]) K.dab(x, cx + ox, cy, L, 3 + cy / 300, 0, col, 0.25, i + seed * 99, 3);
  }
  const n = pebbles ? 1400 : 240;
  for (let i = 0; i < n; i++) {
    const cx = K.rnd(i, seed + 5) * 2400, cy = 10 + Math.pow(K.rnd(i, seed + 6), 0.8) * 1480, r = (1.2 + K.rnd(i, seed + 7) * (pebbles ? 3.2 : 2.4)) * (0.6 + cy / 900);
    x.fillStyle = K.rgba('#5a4026', 0.22); x.beginPath(); x.ellipse(cx + r * 0.3, cy + r * 0.3, r * 1.3, r * 0.6, 0, 0, K.TAU); x.fill();
    x.fillStyle = K.shade(pebbles ? '#b49a7a' : '#a88a66', (K.rnd(i, seed + 8) - 0.5) * 0.4); x.beginPath(); x.ellipse(cx, cy, r * 1.2, r * 0.7, 0, 0, K.TAU); x.fill();
    x.fillStyle = K.rgba('#fff4dc', 0.3); x.beginPath(); x.ellipse(cx - r * 0.3, cy - r * 0.25, r * 0.5, r * 0.22, 0, 0, K.TAU); x.fill();
  }
  if (!pebbles) {
    // trodden lane and footprints
    x.fillStyle = 'rgba(110,76,44,0.08)'; x.fillRect(0, 40, 2400, 260);
    for (let i = 0; i < 140; i++) { const cx = K.rnd(i, seed + 9) * 2400, cy = 60 + K.rnd(i, seed + 10) * 220; x.fillStyle = 'rgba(96,62,36,0.16)'; x.beginPath(); x.ellipse(cx, cy, 8, 3, 0, 0, K.TAU); x.fill(); }
  }
  return c;
}
// the mosque's back wall (mud brick), long; the frond roof and the palm-trunk columns are drawn per frame
const MW = { x0: -2200, w: 4800, h: 520, cy: 300 };     // h under the roof, cy: the lower court wall
const ROOF = { X0: -60, H: 430, T: 120 };               // the roof covers X > X0; H: height of its lower edge; T: thickness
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
  // the court wall's top (rounded mud cap)
  x.fillStyle = K.shade(col, 0.1); x.beginPath(); x.roundRect(-4, -MW.cy - 12, cut + 8, 16, 8); x.fill();
  x.fillStyle = K.rgba('#2a1a10', 0.18); x.fillRect(-4, -MW.cy + 4, cut + 8, 5);
  // a wide gap in the court wall (the way in) at world X -1500
  const gx = -MW.x0 - 1500;
  x.save(); x.globalCompositeOperation = 'destination-out'; x.fillRect(gx - 120, -MW.cy - 20, 240, MW.cy + 30); x.restore();
  x.fillStyle = K.shade(col, -0.2); x.fillRect(gx - 128, -MW.cy - 12, 10, MW.cy + 12); x.fillRect(gx + 118, -MW.cy - 12, 10, MW.cy + 12);
  return { c, X0: MW.x0 - pad, Y0: FB - h - top, w: w + 2 * pad, h: h + top + 6 };
}
// the room: a plastered back wall with a high window and a shelf, a palm-fibre mat on the floor
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H); [LO, LOX] = K.mk(W / 2, H / 2);
  A.clouds = paintClouds();
  paintFar();
  A.court = paintGround(337, true);
  A.mwall = paintMosqueWall();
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


// ------------------------------------------------------------------ SET 3: the mosque (palm-frond roof on palm trunks)
const COLS = { back: [-20, 260, 1000, 1280, 1560], front: [80, 1400, 1900], YB: FB + 26, YF: GY + 190 };
function mosqueSet(ctx, cam, t, P, actors, o = {}) {
  sky(ctx, cam, t, P);
  far(ctx, cam, P);
  const list = [];
  list.push({ Y: FB - 2, f: () => facadeSprite(ctx, cam, A.mwall) });
  for (const [X, h, ph] of [[-1150, 620, 0], [-1900, 680, 1.1], [-700, 560, 2.4]]) list.push({ Y: FB - 30, f: () => palm(ctx, cam, t, X, FB - 40, h, P, ph) });
  ground(ctx, cam, A.court, FB - 4, P.grade, 0);
  // shade under the roof: on the floor and the back wall (soft edge on the court side)
  const roofEdge = K.proj(cam, ROOF.X0, 0, 1)[0];
  const shadeA = 0.42;
  list.push({ Y: FB - 1.5, f: () => shadeBox(ctx, cam, roofEdge, shadeA, P) });
  list.push({ Y: FB - 1.2, f: () => mat(ctx, cam, GY - 92, GY + 56) });
  list.push({ Y: FB + 50, f: () => jar(ctx, cam, 1290, FB + 50, P) });
  for (const X of COLS.back) list.push({ Y: COLS.YB, f: () => trunk(ctx, cam, X, COLS.YB, P, 0.75, o.lift || 0) });
  const out = {};
  doves(ctx, cam, t, list, -840, 6, GY + 40);
  for (const a of actors) {
    const sh = K.clamp((a.X - ROOF.X0 + 60) / 160);
    list.push({ Y: a.Y, f: () => {
      const blur = o.dof && !(o.sharp || []).includes(a.who);
      if (blur) soft(ctx, 0.4, (c) => man(c, cam, a, P, { shade: sh })); else man(ctx, cam, a, P, { shade: sh });
      out[a.who] = a; if (a.draw) a.draw(ctx, cam, a);
    } });
  }
  for (const X of COLS.front) list.push({ Y: COLS.YF, f: () => trunk(ctx, cam, X, COLS.YF, P, 1, o.lift || 0) });
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  dapples(ctx, cam, t, P, roofEdge);
  roof(ctx, cam, t, P, !!o.inside, o.lift || 0);
  finish(ctx, cam, t, P);
  for (const f of o.flyAt || []) flyingDoves(ctx, cam, t, f, 7, 640);
  return out;
}
// a long reed mat (hasir) on the floor under the roof, between depths Y0..Y1
function mat(ctx, cam, Y0, Y1) {
  const z = cam.z, [xa, ya] = K.proj(cam, ROOF.X0 + 90, Y0, 1), [xb, yb] = K.proj(cam, 1800, Y1, 1);
  if (xa > W) return;
  ctx.save(); ctx.globalAlpha = 0.85;
  ctx.fillStyle = '#9a7a46'; ctx.fillRect(xa, ya, xb - xa, yb - ya);
  ctx.strokeStyle = K.rgba('#6a4e2a', 0.45); ctx.lineWidth = Math.max(1, 1.4 * z);
  for (let k = 1; k < 7; k++) { const yy = K.lerp(ya, yb, k / 7); ctx.beginPath(); ctx.moveTo(xa, yy); ctx.lineTo(xb, yy); ctx.stroke(); }
  ctx.strokeStyle = K.rgba('#5a3a20', 0.6); ctx.lineWidth = Math.max(1, 3 * z); ctx.strokeRect(xa + 3 * z, ya + 2 * z, xb - xa - 6 * z, yb - ya - 4 * z);
  ctx.restore();
}
// a big clay water jar on a wooden stand, by the back wall
function jar(ctx, cam, X, Y, P) {
  const [x, y, z] = K.proj(cam, X, Y, 1), r = 46 * z;
  if (x < -100 || x > W + 100) return;
  ctx.save(); ctx.globalAlpha = 0.4; ctx.drawImage(K.glowSprite('#000000'), x - r * 1.4, y - r * 0.2, r * 2.8, r * 0.4); ctx.restore();
  ctx.strokeStyle = '#4a3220'; ctx.lineWidth = 6 * z; ctx.beginPath(); ctx.moveTo(x - r * 0.8, y); ctx.lineTo(x - r * 0.5, y - r * 1.1); ctx.moveTo(x + r * 0.8, y); ctx.lineTo(x + r * 0.5, y - r * 1.1); ctx.stroke();
  const g = ctx.createLinearGradient(x - r, 0, x + r, 0); g.addColorStop(0, '#8a5a38'); g.addColorStop(0.4, '#b27a4e'); g.addColorStop(1, '#6a4028');
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y - r * 1.7, r, r * 1.05, 0, 0, K.TAU); ctx.fill();
  ctx.fillRect(x - r * 0.36, y - r * 2.95, r * 0.72, r * 0.4);
  ctx.fillStyle = '#5a3a24'; ctx.beginPath(); ctx.ellipse(x, y - r * 2.95, r * 0.42, r * 0.1, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.rgba('#3a2010', 0.5); ctx.beginPath(); ctx.ellipse(x - r * 0.2, y - r * 0.9, r * 0.5, r * 0.12, 0, 0, K.TAU); ctx.fill();
}
function shadeBox(ctx, cam, x0, a, P) {
  const yTop = K.proj(cam, 0, FB, 1)[1] - (ROOF.H + 30) * cam.z;
  const g = ctx.createLinearGradient(x0 - 50 * cam.z, 0, x0 + 90 * cam.z, 0);
  g.addColorStop(0, 'rgba(40,24,12,0)'); g.addColorStop(1, `rgba(40,24,12,${a})`);
  ctx.save(); ctx.fillStyle = g; ctx.fillRect(x0 - 50 * cam.z, yTop, W - x0 + 60 * cam.z + 4000, H - yTop); ctx.restore();
}
// a palm-trunk column from the ground (depth Y) up into the roof
function trunk(ctx, cam, X, Y, P, k = 1, lift = 0) {
  const [x, y, z] = K.proj(cam, X, Y, 1), top = K.proj(cam, 0, GY, 1)[1] - (ROOF.H + 60 + lift) * cam.z;
  const w = 30 * z * (0.8 + 0.2 * k);
  if (x < -w * 2 || x > W + w * 2) return;
  const g = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0);
  const lit = X < ROOF.X0 + 40 ? 1 : 0.4;
  g.addColorStop(0, K.shade('#6a4a30', -0.25)); g.addColorStop(0.35 + 0.3 * (P.dir > 0 ? 1 : 0), K.shade('#8a6442', 0.06 * lit)); g.addColorStop(1, K.shade('#5a3e28', -0.2));
  ctx.fillStyle = g; ctx.fillRect(x - w / 2, top, w, y - top);
  ctx.strokeStyle = K.rgba('#2a1a10', 0.35); ctx.lineWidth = Math.max(1, 2.2 * z);
  for (let yy = y - 14 * z; yy > top; yy -= 22 * z) { ctx.beginPath(); ctx.moveTo(x - w / 2, yy); ctx.lineTo(x + w / 2, yy - 6 * z); ctx.stroke(); }
  ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), x - w * 1.4, y - 8 * z, w * 2.8, 16 * z); ctx.restore();
}
// the roof of palm fronds over beams: a dark band with a hanging fringe; light shows through its gaps
function roof(ctx, cam, t, P, inside = false, lift = 0) {
  const z = cam.z, x0 = K.proj(cam, ROOF.X0, 0, 1)[0] - 30 * z, yb = K.proj(cam, 0, GY, 1)[1] - (ROOF.H + lift) * z, yt = yb - ROOF.T * z;
  if (x0 > W) return;
  ctx.save();
  if (inside) {
    // seen from under it: the underside fills the top of the frame (beams across, fronds, specks of sky)
    const ug = ctx.createLinearGradient(0, 0, 0, yt); ug.addColorStop(0, '#24170e'); ug.addColorStop(1, '#3a2716');
    ctx.fillStyle = ug; ctx.fillRect(x0, -10, W - x0 + 10, yt + 12);
    for (let k = 0; k < 5; k++) { const y = yt - (k + 0.6) * 90 * z * (1 + k * 0.25); if (y < -40) break; ctx.fillStyle = K.rgba('#5e4228', 0.35); ctx.fillRect(x0, y - 7 * z, W - x0 + 10, 14 * z); ctx.fillStyle = K.rgba('#000000', 0.18); ctx.fillRect(x0, y + 6 * z, W - x0 + 10, 3 * z); }
  } else {
    ctx.fillStyle = '#8a7048'; ctx.fillRect(x0, yt - 22 * z, W - x0 + 10, 24 * z);
  }
  // beams (palm trunks laid across), seen end-on as a row of round ends along the front
  const bg = ctx.createLinearGradient(0, yt, 0, yb); bg.addColorStop(0, '#5a3e26'); bg.addColorStop(1, '#2e1e12');
  ctx.fillStyle = bg; ctx.fillRect(x0, yt, W - x0 + 10, yb - yt);
  for (let X = ROOF.X0; ; X += 70) {
    const x = K.proj(cam, X, 0, 1)[0]; if (x > W + 40) break;
    ctx.fillStyle = '#7a5434'; ctx.beginPath(); ctx.ellipse(x, yt + 30 * z, 15 * z, 15 * z, 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = K.rgba('#2a1a10', 0.45); ctx.beginPath(); ctx.ellipse(x + 3 * z, yt + 33 * z, 8 * z, 8 * z, 0, 0, K.TAU); ctx.fill();
  }
  // fronds hanging from the edge (a jagged fringe that stirs a little)
  ctx.fillStyle = '#5a4a2a';
  ctx.beginPath(); ctx.moveTo(x0, yb - 30 * z);
  for (let X = ROOF.X0 - 40, i = 0; ; X += 14, i++) {
    const x = K.proj(cam, X, 0, 1)[0]; if (x > W + 30) { ctx.lineTo(x, yb - 30 * z); break; }
    const L = (18 + 26 * K.rnd(i, 5)) * z, sw = Math.sin(t * 1.3 + i * 0.7) * 3 * z;
    ctx.lineTo(x + sw, yb + L); ctx.lineTo(x + 7 * z, yb - 4 * z);
  }
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.rgba('#ffe4b0', 0.16); ctx.fillRect(x0, yt, W - x0 + 10, 4 * z);
  // tiny gaps of sky light in the fronds
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 40; i++) {
    const X = ROOF.X0 + 40 + K.rnd(i, 61) * 1700, x = K.proj(cam, X, 0, 1)[0]; if (x < x0 || x > W) continue;
    const y = inside ? K.lerp(Math.max(-10, yt - 900 * z), yt, K.rnd(i, 62)) : K.lerp(yt - 18 * z, yb - 8 * z, K.rnd(i, 62)), r = (2 + 4 * K.rnd(i, 63)) * z;
    ctx.fillStyle = K.rgba('#fff0c8', 0.25 + 0.2 * Math.sin(t * 0.7 + i)); ctx.beginPath(); ctx.ellipse(x, y, r * 1.8, r, 0, 0, K.TAU); ctx.fill();
  }
  ctx.restore();
}
// sun dapples on the floor in the shade and soft shafts through the dusty air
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


// ------------------------------------------------------------------ the people (by time)
// the circle on the mat in the shade: A1 and the praiser P face right; B1, B2, B3 face left; knees almost touching
const SEAT = {
  A1: { X: 400, Y: GY - 26, f: 1, sc: 0.97 },
  P: { X: 545, Y: GY + 18, f: 1, sc: 1 },
  B1: { X: 770, Y: GY - 30, f: -1, sc: 0.97 },
  B2: { X: 850, Y: GY + 22, f: -1, sc: 1 },
  B3: { X: 1090, Y: GY - 70, f: -1, sc: 0.93 },
};
const LAP = [[0.17, -0.17], [0.19, -0.16]], KNEE = [[0.21, -0.19], [0.25, -0.18]];
// everyone lowers his eyes at the Prophet's ﷺ words, then listens
const hush = (t, d = 0) => io(t, 20.5 + d, 21.8 + d) * (1 - io(t, 32.0 + d, 33.4 + d));
function praiser(t) {
  const s = SEAT.P, a = { who: 'P', X: s.X, Y: s.Y, facing: s.f, look: LK.P, sc: s.sc };
  const listen = pulse(t, 10.0, 10.8, 14.6, 15.3);                     // he turns his head to the talk
  const p1 = io(t, 15.55, 16.15), big = io(t, 16.9, 17.6), peak = io(t, 18.1, 18.8);
  const stop = io(t, 20.15, 20.45), drop = io(t, 20.9, 22.6), bow = io(t, 21.6, 23.6), bow2 = io(t, 25.2, 26.6);
  const up = io(t, 37.1, 38.3), chest = io(t, 38.5, 39.2);
  const beatA = p1 * (1 - stop) * (0.5 + 0.5 * big), beat = Math.sin((t - 15.5) * 5.6) * beatA;
  // open hands in front of the chest, palms up, beating with his words; wider and livelier as the praise grows
  // (kept at chest height: hands raised to the face would read as a supplication)
  let hn = mixP(LAP[1], [0.28, -0.32], p1); hn = mixP(hn, [0.31, -0.37], big); hn = mixP(hn, [0.33, -0.4], peak);
  let hf = mixP(LAP[0], [0.2, -0.27], p1); hf = mixP(hf, [0.23, -0.32], big); hf = mixP(hf, [0.22, -0.35], peak);
  const b2 = Math.sin((t - 15.5) * 5.6 + 1.3) * beatA;
  hn = [hn[0] + 0.025 * beat, hn[1] - 0.03 * beat]; hf = [hf[0] + 0.015 * b2, hf[1] - 0.022 * b2];
  hn = mixP(hn, KNEE[1], drop); hf = mixP(hf, KNEE[0], drop);
  hn = mixP(hn, [0.07, -0.29], chest);
  const head = 0.05 - 0.04 * listen - 0.07 * p1 - 0.08 * peak - 0.03 * beat + 0.3 * bow + 0.08 * bow2 - 0.3 * up + breathe(t);
  const lean = 0.03 + 0.1 * p1 + 0.05 * big + 0.04 * peak + 0.02 * beat + 0.06 * bow + 0.04 * bow2 - 0.08 * up;
  a.pose = K.sitPose({ lean, hands: [hf, hn], headTilt: head });
  return a;
}
function listener(who, t) {
  const s = SEAT[who], i = { A1: 0, B1: 1, B2: 2, B3: 3 }[who];
  const a = { who, X: s.X, Y: s.Y, facing: s.f, look: LK[who], sc: s.sc };
  let hn = LAP[1], hf = LAP[0], head = 0.06 + 0.02 * Math.sin(t * 0.45 + i * 2) + breathe(t, i), lean = 0.03;
  if (who === 'B2') {
    // he is talking (the man is mentioned): a small open hand that comes and goes
    const talk = pulse(t, 10.1, 10.6, 13.8, 14.4), g = Math.sin((t - 10) * 4.2);
    hn = mixP(hn, [0.27 + 0.03 * g, -0.31 + 0.025 * Math.cos((t - 10) * 4.2)], talk); head -= 0.05 * talk; lean += 0.05 * talk;
  }
  if (who === 'A1') { const nod = pulse(t, 11.2, 11.6, 12.6, 13.0); head += 0.06 * Math.sin((t - 11.2) * 6) * nod; }
  // while he praises, they listen (heads a little up); at the Prophet's ﷺ words they lower their eyes
  const att = pulse(t, 15.8, 16.6, 19.6, 20.4);
  head += -0.04 * att + 0.16 * hush(t, i * 0.12);
  a.pose = K.sitPose({ lean, hands: [hf, hn], headTilt: head });
  return a;
}
const circle = (t) => [listener('A1', t), praiser(t), listener('B1', t), listener('B2', t), listener('B3', t)];
// men passing at the back of the court (the life of the place, in the first shot only)
function passers(t) {
  const out = [];
  for (const [X0, v, look, Y] of [[200, -95, LK.Q1, FB + 44], [520, -88, LK.Q2, FB + 58]]) {
    const X = X0 + v * (t - 1.0);
    const a = { who: 'Q', X, Y, facing: -1, look, sc: 0.9 };
    a.pose = K.walkPose(Math.abs(v * (t - 1.0)) / MH, { lean: 0.04 });
    out.push(a);
  }
  return out;
}

// ------------------------------------------------------------------ the shots
const anchorSeat = (a, dy = 26) => (a && a.s ? [a.sx + a.facing * a.s * 0.08, Math.max(340, a.sy - a.s * 0.72 - dy)] : null);
const TOPC = [W / 2, 410];
// cover: the praise at its height (hands raised), in the shade, the others listening
function S0(ctx, t) {
  const ts = 18.7 + 0.08 * t;
  const cam = cl(575 - 4 * t, 2.1 + 0.01 * t, 1900);
  mosqueSet(ctx, cam, ts, todAt(ts), circle(ts), { inside: true, lift: 40 });
}
// afternoon over the mosque: the court, pigeons, men passing; the circle sits in the shade
function S1(ctx, t) {
  const cam = cl(kf(t, [[1.0, -640], [9.6, 330]]), kf(t, [[1.0, 0.76], [9.6, 1.02]]), kf(t, [[1.0, 1720], [9.6, 1730]]));
  mosqueSet(ctx, cam, t, todAt(t), [...circle(t), ...passers(t)]);
  ANCH.nar = TOPC;
}
// the men talk; the camera glides along the circle
function S2(ctx, t) {
  const cam = cl(kf(t, [[9.3, 560], [15.7, 720]]), kf(t, [[9.3, 1.48], [15.7, 1.6]]), kf(t, [[9.3, 1740], [15.7, 1760]]));
  mosqueSet(ctx, cam, t, todAt(t), circle(t), { lift: 20 });
  ANCH.ment = TOPC;
}
// the praise: his hands rise and open, higher and higher (push-in)
function S3(ctx, t) {
  const cam = cl(kf(t, [[15.2, 600], [20.4, 575]]), kf(t, [[15.2, 2.05], [20.4, 2.5]]), kf(t, [[15.2, 1800], [20.4, 1880]]));
  const out = mosqueSet(ctx, cam, t, todAt(t), circle(t), { inside: true, lift: 40 });
  ANCH.praise = anchorSeat(out.P, 60);
}
// «فقال النبي ﷺ»: he stops; his hands sink; the others lower their eyes
function S4(ctx, t) {
  const cam = cl(kf(t, [[20.0, 660], [25.0, 650]]), kf(t, [[20.0, 1.72], [25.0, 1.8]]), kf(t, [[20.0, 1760], [25.0, 1770]]));
  mosqueSet(ctx, cam, t, todAt(t), circle(t), { inside: true, lift: 20 });
  ANCH.said = TOPC;
}
// close: he bows his head (the others soft)
function S5(ctx, t) {
  const cam = cl(kf(t, [[24.6, 560], [28.9, 556]]), kf(t, [[24.6, 3.3], [28.9, 3.5]]), kf(t, [[24.6, 1790], [28.9, 1800]]));
  mosqueSet(ctx, cam, t, todAt(t), circle(t), { inside: true, lift: 60, dof: true, sharp: ['P'] });
  ANCH.woe = TOPC;
}
// «يقوله مرارًا»: three cuts, closer each time
function S6a(ctx, t) {
  const cam = cl(552, 3.05 + 0.04 * (t - 28.8), 1770);
  mosqueSet(ctx, cam, t, todAt(t), circle(t), { inside: true, lift: 60, dof: true, sharp: ['P'] });
  ANCH.rep = TOPC;
}
function S6b(ctx, t) {
  const cam = cl(818, 2.55 + 0.04 * (t - 29.8), 1760);
  mosqueSet(ctx, cam, t, todAt(t), circle(t), { inside: true, lift: 60, dof: true, sharp: ['B1', 'B2'] });
  ANCH.rep = TOPC;
}
function S6c(ctx, t) {
  const cam = cl(556, 4.0 + 0.05 * (t - 30.8), 1940);
  mosqueSet(ctx, cam, t, todAt(t), circle(t), { inside: true, lift: 80, dof: true, sharp: ['P'] });
  ANCH.rep = TOPC;
}
// wide in the shade: everyone listens; light shafts through the fronds
function S7(ctx, t) {
  const cam = cl(kf(t, [[31.5, 720], [37.1, 660]]), kf(t, [[31.5, 1.2], [37.1, 1.08]]), kf(t, [[31.5, 1700], [37.1, 1700]]));
  mosqueSet(ctx, cam, t, todAt(t), circle(t), { inside: true, lift: 0 });
  ANCH.if = TOPC;
}
// he raises his head, listening, a hand on his chest
function S8(ctx, t) {
  const cam = cl(kf(t, [[36.5, 600], [42.0, 590]]), kf(t, [[36.5, 2.25], [42.0, 2.4]]), kf(t, [[36.5, 1830], [42.0, 1850]]));
  mosqueSet(ctx, cam, t, todAt(t), circle(t), { inside: true, lift: 40 });
  ANCH.reckon = TOPC;
}
// a calm two-shot under the roof: the man in blue, his hand on his chest, beside his neighbour (no sky in the frame at
// the words that name Allah: nothing stands for Him)
function S9(ctx, t) {
  const cam = cl(kf(t, [[41.5, 460], [44.7, 478]]), kf(t, [[41.5, 1.98], [44.7, 2.06]]), kf(t, [[41.5, 1800], [44.7, 1810]]));
  mosqueSet(ctx, cam, t, todAt(t), circle(t), { inside: true, lift: 40 });
  ANCH.hasib = TOPC;
}
// wide under the roof: the whole circle in the shade (still no sky in the frame)
function S10(ctx, t) {
  const cam = cl(kf(t, [[44.1, 770], [47.9, 745]]), kf(t, [[44.1, 1.02], [47.9, 0.96]]), kf(t, [[44.1, 1650], [47.9, 1650]]));
  mosqueSet(ctx, cam, t, todAt(t), circle(t), { inside: true, lift: 0 });
  ANCH.noone = TOPC;
}
// golden light: the camera draws back across the court; doves fly; the hadith pages come over it
function S11(ctx, t) {
  const u = io(t, 47.6, 68);
  const cam = cl(K.lerp(210, -60, u), K.lerp(0.9, 0.74, u), K.lerp(1730, 1760, u));
  mosqueSet(ctx, cam, t, todAt(t), circle(t), { flyAt: [49.4, 57.8] });
}
const SHOTS = [[0, S0, 0], [1.0, S1, 0.9], [9.6, S2, 0.6], [15.4, S3, 0.4], [20.2, S4, 0.3], [24.8, S5, 0.4], [28.8, S6a, 0], [29.8, S6b, 0], [30.8, S6c, 0],
  [31.8, S7, 0.6], [36.8, S8, 0.5], [41.8, S9, 0.5], [44.4, S10, 0.6], [47.6, S11, 0.8]];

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
  style: 'story_mosque', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 820 }, hookBias: 0.06,
  endRegion: { top: 220, bottom: 1150 }, endBias: 0.2,
  scrim: 0.38, vignette: 0.45, grain: 0.045,
};
