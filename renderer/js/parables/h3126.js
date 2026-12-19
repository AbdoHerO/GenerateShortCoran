// h3126 «لعلك ترزق به» (Anas ibn Malik, at-Tirmidhi) : STORY EPISODE (a narrated event, a short film).
// The hadith: «كان أخوانِ على عهد النبي ﷺ وكان أحدُهما يأتي النبي ﷺ والآخر يَحتَرِف، فَشَكَا المحتَرِف أَخَاه للنبي ﷺ فقال:
// «لعَلَّك تُرزَقُ بِهِ»». HadeethEnc: one brother «يأتي مجلس النبي ﷺ ويلازمه ليتلقى من معارفه»; the other «فيحترف الصناعة
// ويسعى في الكسب»; «فشكا المحترف أخاه في ترك الاحتراف»; the answer: «لعل قيامك بأمره سبب لتيسير رزقك» (en: "his financial
// support of his brother"). The film, in the hadith's order (the rest is neutral staging: places, light, walking, time):
//   0 cover   the lane, morning: the worker saws a beam at his bench; behind him his brother walks on towards the mosque
//   1 «عن أنس …»        dawn over the town; the camera comes down to the brothers' door
//   2 «كان أخوان …»     the two step out of their door; the worker gives his brother a cloth bundle of bread (the explanation:
//                       «قيامك بأمره», his support of his brother); they set off together along the lane
//   3 «وكان أحدهما يأتي النبي ﷺ» at the workshop the worker stops and drops his tool bag; his brother walks on
//   4                   the mosque (palm-frond roof on palm trunks): he comes in and sits at the back of the gathering
//   5 «والآخر يحترف»    the workshop: he saws the beam (close on the saw, the sawdust; the off-cut falls)
//   6                   time-lapse: the sun moves, the stack of cut pieces grows; he wipes his brow
//   7                   he lays the saw down, looks towards the mosque and walks there
//   8 «فشكا المحترف أخاه للنبي ﷺ» at the edge of the gathering he stands and complains: his open hand towards his brother,
//                       then to his own chest and back towards the lane (his work)
//   9 «فقال: «لعلك ترزق به»» close on the worker: the hand comes down; a hand on his chest; he turns to look at his brother,
//                       who turns his head to him
//  10 golden light: he walks out across the court; doves; the hadith page, the source, the brand.
// The Prophet ﷺ is never shown in any form (no figure, hand, shadow, seat or empty place of his): the gathering sits facing
// right and goes on beyond the right edge of every mosque frame; his words are captions at the top while the camera stays
// on the two brothers. Faceless adult men only (no women, no children). Nothing for Allah. No text here: every string
// comes from render_data.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX, LO, LOX;
const ANCH = {}, A = {};

// ------------------------------------------------------------------ characters (distinct, consistent looks)
// A: the brother who goes to the gathering (indigo robe, white turban); B: the worker (terracotta robe, leather apron,
// sleeves rolled, a cap). Brothers: the same skin and black beard.
const LK = {
  A: { skin: '#c29672', beard: '#211812', robe: '#45628c', wrap: '#f8f4ea', wrapStyle: 'turban', trousers: '#3a4252' },
  B: { skin: '#c29672', beard: '#211812', robe: '#b3683a', wrap: '#e4d6ba', wrapStyle: 'cap', trousers: '#5a4232', apron: '#6a4630', rolled: true },
};
const LKB_BAG = { ...LK.B, bundle: '#7a5c3c' };
// the men of the gathering (muted, varied)
const GLOOKS = [
  { skin: '#c49a78', beard: '#5a4a3c', robe: '#e6dcc8', wrap: '#f4eee2', wrapStyle: 'turban', trousers: '#6a5a48' },
  { skin: '#b88a66', beard: '#2c241e', robe: '#8a8f74', wrap: '#ece6d6', wrapStyle: 'ghutra', trousers: '#4a4a40' },
  { skin: '#bf9070', beard: '#8a8378', robe: '#a88a68', robe2: '#5e4a36', cloak: true, wrap: '#efe8da', wrapStyle: 'turban', trousers: '#54463a' },
  { skin: '#b4865f', beard: '#2a2018', robe: '#7d8a9a', wrap: '#e4dccb', wrapStyle: 'cap', trousers: '#4c4450' },
  { skin: '#c09272', beard: '#3a2c22', robe: '#d2c2a4', wrap: '#f2ece0', wrapStyle: 'ghutra', trousers: '#5a4a3c' },
  { skin: '#b0805a', beard: '#4a3a2e', robe: '#9a7a5e', wrap: '#e9e2d2', wrapStyle: 'turban', trousers: '#5a4a3a' },
  { skin: '#c49a78', beard: '#d8d2c6', robe: '#c8b89a', robe2: '#7a6048', cloak: true, wrap: '#f6f0e4', wrapStyle: 'turban', trousers: '#6a5a48' },
  { skin: '#b88a66', beard: '#3a2c22', robe: '#6e7a62', wrap: '#ddd6c6', wrapStyle: 'turban', trousers: '#4a4a40' },
];
const BREAD = '#efe3c6', BREADD = '#b9a47c', WOOD = '#c89a62', WOODD = '#8a6238', STEEL = '#c9ccd2';

// ------------------------------------------------------------------ time of day
const BASEP = { top: '#4b7cba', mid: '#8db2d6', low: '#e7d8bf', hor: '#f7d9aa', sunA: 1, sunX: 0.5, sunH: 300, cw: 0.2, cloudA: 0.7,
  grade: '#ffe9cc', gradeA: 0.12, rim: '#ffd9a2', rimA: 0.6, key: '#fff0d2', keyA: 0.18, dir: -1, hazeC: '#f3dcb8', hazeA: 0.3,
  dust: 0.2, shadowA: 0.42, glowC: '#ffe0a8', glowA: 0.1, shadowL: 1 };
const T = (o) => ({ ...BASEP, ...o });
const TOD = {
  dawn: T({ top: '#34497e', mid: '#9a8fa6', low: '#f0bf98', hor: '#ffd6a0', sunX: 0.14, sunH: 120, cw: 0.85, cloudA: 0.75, grade: '#ffd4b4', gradeA: 0.22,
    rim: '#ffc890', rimA: 0.7, key: '#ffd8b8', keyA: 0.14, dir: -1, hazeC: '#f0c4a0', hazeA: 0.4, dust: 0.25, glowC: '#ffb478', glowA: 0.16, shadowL: 1.6 }),
  morning: T({ top: '#4676b6', mid: '#8bb0d4', low: '#ecd6b6', hor: '#f8d8a6', sunX: 0.2, sunH: 520, cw: 0.25, grade: '#ffeed8', gradeA: 0.12,
    rim: '#ffe2b8', rimA: 0.6, key: '#fff0d2', keyA: 0.2, dir: -1, dust: 0.22, glowA: 0.07, shadowL: 1.0 }),
  noon: T({ top: '#3f72b8', mid: '#86b0d8', low: '#e9dcc4', hor: '#f4e0b8', sunX: 0.55, sunH: 900, sunA: 0.85, cw: 0.15, grade: '#fff2e0', gradeA: 0.08,
    rim: '#fff0d0', rimA: 0.45, key: '#fff6e0', keyA: 0.22, dir: -0.1, dust: 0.18, glowA: 0.05, shadowL: 0.4 }),
  after: T({ top: '#4a74b0', mid: '#93b4d2', low: '#efd8b4', hor: '#f6d6a4', sunX: 0.84, sunH: 620, cw: 0.35, grade: '#ffe8cc', gradeA: 0.14,
    rim: '#ffdcae', rimA: 0.62, key: '#fff0d2', keyA: 0.2, dir: 1, dust: 0.28, glowA: 0.07, shadowL: 0.95 }),
  golden: T({ top: '#3f5a96', mid: '#a88a98', low: '#f2b07a', hor: '#ffd08a', sunX: 0.86, sunH: 280, cw: 0.9, grade: '#ffc890', gradeA: 0.26,
    rim: '#ffc27a', rimA: 0.9, key: '#ffd8a8', keyA: 0.2, dir: 1, hazeC: '#f0b080', hazeA: 0.32, dust: 0.42, glowC: '#ffb868', glowA: 0.17, shadowL: 1.6 }),
};
function todAt(t) {
  return K.palAt(t, [[0, TOD.morning], [5.0, TOD.dawn], [8.6, TOD.dawn], [12.5, TOD.morning], [31.6, TOD.morning], [33.4, TOD.noon], [35.2, TOD.after],
    [50.0, TOD.after], [54.0, TOD.golden], [66, TOD.golden]]);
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
const LANE = { x0: -1900, w: 3800 };
const DOOR = { X: 0, w: 132, h: 250 };
function paintHouses() {
  const { w } = LANE, pad = 20, top = 90, Hmax = 470;
  const [c, x] = K.mk((w + 2 * pad) * PS, (Hmax + top + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, (Hmax + top) * PS);
  const houses = [[0, 520, 420, '#d2b48e'], [520, 560, 460, '#c9a982'], [1080, 520, 400, '#d8bc96'], [1600, 620, 445, '#cfb08a'],
    [2220, 520, 410, '#d4b690'], [2740, 560, 455, '#c8a880'], [3300, 500, 420, '#d6b994']];
  for (const [hx, hw, hh, col] of houses) {
    x.save(); x.translate(hx, 0);
    const g = x.createLinearGradient(0, -hh, 0, 0); g.addColorStop(0, K.shade(col, 0.07)); g.addColorStop(1, K.shade(col, -0.1));
    x.fillStyle = g; x.fillRect(0, -hh, hw, hh + 4);
    x.save(); x.beginPath(); x.rect(0, -hh, hw, hh + 4); x.clip(); wallTex(x, hw, hh, col, 80 + hx % 97); bricks(x, hw, hh, col, hx); x.restore();
    // flat roof: a parapet with palm-trunk beam ends (the roof of trunks and fronds) and a wooden rain spout
    x.fillStyle = K.shade(col, 0.08); x.fillRect(-4, -hh - 16, hw + 8, 18);
    x.fillStyle = K.rgba('#2a1a10', 0.22); x.fillRect(-4, -hh + 2, hw + 8, 5);
    for (let u = 26; u < hw - 20; u += 58) { x.fillStyle = '#6a4a30'; x.beginPath(); x.arc(u, -hh + 26, 7, 0, K.TAU); x.fill(); x.fillStyle = K.rgba('#2a1a10', 0.35); x.beginPath(); x.arc(u + 1.5, -hh + 27.5, 4, 0, K.TAU); x.fill(); }
    x.fillStyle = '#5e4028'; x.fillRect(hw * 0.78, -hh + 14, 46, 9);
    x.strokeStyle = K.rgba('#6a4a30', 0.18); x.lineWidth = 6; x.beginPath(); x.moveTo(hw * 0.78 + 46, -hh + 24); x.lineTo(hw * 0.78 + 52, -hh + 120); x.stroke();
    // a small high window with a wooden shutter
    const wx = hw * 0.3, wy = -hh * 0.7;
    if (hx !== 520) {   // (the workshop's house has no high window: its open front is below)
      x.fillStyle = '#3a2618'; x.fillRect(wx, wy, 44, 52); x.fillStyle = '#7a5434'; x.fillRect(wx - 26, wy, 24, 52);
      x.strokeStyle = K.rgba('#2a1a10', 0.5); x.lineWidth = 2; x.strokeRect(wx - 26, wy, 24, 52);
    }
    x.restore();
    // the side wall between houses: a thin shadow
    x.fillStyle = K.rgba('#2a1a10', 0.12); x.fillRect(hx + hw - 10, -hh, 10, hh);
  }
  // doors: Yazid's at world X 0 (the open leaf inside the dark doorway), other houses closed
  const door = (cx, open, col) => {
    const dw = DOOR.w, dh = DOOR.h;
    x.fillStyle = K.shade('#d8bc96', 0.1); x.fillRect(cx - dw / 2 - 14, -dh - 18, dw + 28, dh + 18);
    x.fillStyle = '#5a3a22'; x.fillRect(cx - dw / 2 - 18, -dh - 26, dw + 36, 14);   // palm-wood lintel
    if (open) {
      const g = x.createLinearGradient(0, -dh, 0, 0); g.addColorStop(0, '#1e140e'); g.addColorStop(1, '#3a2818');
      x.fillStyle = g; x.fillRect(cx - dw / 2, -dh, dw, dh);
      x.fillStyle = col; x.beginPath(); x.moveTo(cx - dw / 2, 0); x.lineTo(cx - dw / 2, -dh); x.lineTo(cx - dw / 2 + 30, -dh + 10); x.lineTo(cx - dw / 2 + 30, -6); x.closePath(); x.fill();
      x.fillStyle = K.rgba('#ffcc88', 0.08); x.fillRect(cx - dw / 2 + 30, -dh * 0.5, dw - 30, dh * 0.5);
    } else {
      x.fillStyle = col; x.fillRect(cx - dw / 2, -dh, dw, dh);
      x.strokeStyle = K.rgba('#2a1a10', 0.45); x.lineWidth = 2;
      for (let k = 1; k < 5; k++) { x.beginPath(); x.moveTo(cx - dw / 2 + (dw * k) / 5, -dh); x.lineTo(cx - dw / 2 + (dw * k) / 5, 0); x.stroke(); }
      for (const yy of [-dh * 0.25, -dh * 0.75]) { x.fillStyle = '#3a2a1c'; x.fillRect(cx - dw / 2, yy, dw, 6); }
      x.fillStyle = '#2a1c12'; x.beginPath(); x.arc(cx + dw * 0.3, -dh * 0.5, 4, 0, K.TAU); x.fill();
    }
    x.fillStyle = K.rgba('#2a1a10', 0.35); x.fillRect(cx - dw / 2 - 6, -4, dw + 12, 6);
  };
  door(-LANE.x0 + DOOR.X, true, '#6e4a2c');
  door(-LANE.x0 - 1650, false, '#7a5634'); door(-LANE.x0 + 1260, false, '#6a4a30'); door(-LANE.x0 + 2420 - 1900, false, '#7e5a36');
  // the mud bench (mastaba) beside the door
  const bx = -LANE.x0 + 140;
  x.fillStyle = '#c4a47e'; x.fillRect(bx, -58, 260, 58);
  x.fillStyle = K.shade('#c4a47e', 0.14); x.fillRect(bx - 4, -64, 268, 10);
  x.fillStyle = K.rgba('#2a1a10', 0.2); x.fillRect(bx, -6, 260, 6);
  // the worker's workshop (world X -1330..-870): an open front under a palm-wood lintel; tools on a peg rail, boards
  // leaning inside, a finished stool and a small chest; two boards leaning on the wall outside
  {
    const o0 = -LANE.x0 - 1330, o1 = -LANE.x0 - 870, oh = 250;
    x.fillStyle = K.shade('#c9a982', -0.28); x.fillRect(o0 - 12, -oh - 14, o1 - o0 + 24, oh + 14);
    const ig = x.createLinearGradient(0, -oh, 0, 0); ig.addColorStop(0, '#34221a'); ig.addColorStop(1, '#5e4028');
    x.fillStyle = ig; x.fillRect(o0, -oh, o1 - o0, oh);
    x.save(); x.beginPath(); x.rect(o0, -oh, o1 - o0, oh); x.clip();
    for (let i = 0; i < 170; i++) K.dab(x, o0 + K.rnd(i, 501) * (o1 - o0), -K.rnd(i, 502) * oh, 20 + K.rnd(i, 503) * 40, 3 + K.rnd(i, 504) * 5, 0, K.shade('#56392a', (K.rnd(i, 505) - 0.5) * 0.3), 0.3, i, 3);
    // the peg rail and the tools hanging on it: a saw, a mallet, an adze, two chisels, a coil of cord
    x.fillStyle = '#6e4a2e'; x.fillRect(o0 + 16, -oh + 66, o1 - o0 - 32, 9);
    const px = o0 + 60;
    x.save(); x.translate(px, -oh + 80); x.rotate(1.35);
    x.fillStyle = '#b8bcc4'; x.beginPath(); x.moveTo(6, -14); x.lineTo(120, -6); x.lineTo(120, 6); x.lineTo(6, 12); x.closePath(); x.fill();
    x.fillStyle = '#7a5032'; x.beginPath(); x.ellipse(-6, 0, 16, 18, 0, 0, K.TAU); x.fill(); x.fillStyle = '#2a1a10'; x.beginPath(); x.ellipse(-7, 0, 7, 9, 0, 0, K.TAU); x.fill();
    x.restore();
    x.fillStyle = '#7a5032'; x.fillRect(px + 70, -oh + 76, 7, 70); x.fillStyle = '#8a6040'; x.fillRect(px + 56, -oh + 140, 36, 30);
    x.fillStyle = '#7a5032'; x.fillRect(px + 130, -oh + 76, 7, 80); x.fillStyle = '#a8acb4'; x.beginPath(); x.moveTo(px + 126, -oh + 150); x.lineTo(px + 160, -oh + 156); x.lineTo(px + 158, -oh + 166); x.lineTo(px + 126, -oh + 162); x.closePath(); x.fill();
    for (const cx of [px + 190, px + 208]) { x.fillStyle = '#7a5032'; x.fillRect(cx, -oh + 78, 6, 30); x.fillStyle = '#a8acb4'; x.fillRect(cx + 1, -oh + 108, 4, 26); }
    x.strokeStyle = '#a08a62'; x.lineWidth = 4; for (let k = 0; k < 4; k++) { x.beginPath(); x.ellipse(px + 262, -oh + 104, 14 - k * 2, 22 - k * 2, 0, 0, K.TAU); x.stroke(); }
    // boards leaning against the back wall (right), a finished stool and a small chest (left)
    for (let k = 0; k < 6; k++) {
      const bx0 = o1 - 170 + k * 22, top = -205 + (k % 3) * 12;
      x.fillStyle = K.shade('#b88a56', (k % 2 ? -0.1 : 0.04) - 0.12); x.beginPath(); x.moveTo(bx0, 0); x.lineTo(bx0 + 19, 0); x.lineTo(bx0 + 44, top); x.lineTo(bx0 + 25, top); x.closePath(); x.fill();
      x.fillStyle = K.rgba('#000000', 0.18); x.fillRect(bx0 + 17, top + 10, 3, -top - 10);
    }
    x.fillStyle = '#9a6e44'; x.fillRect(o0 + 40, -86, 92, 14); x.fillStyle = '#7a5434';
    for (const lx of [o0 + 46, o0 + 120]) x.fillRect(lx, -74, 8, 74);
    x.fillRect(o0 + 50, -36, 76, 6);
    x.fillStyle = '#8a5e3a'; x.fillRect(o0 + 150, -70, 96, 70); x.fillStyle = '#6a4428'; x.fillRect(o0 + 146, -78, 104, 12);
    x.fillStyle = '#3a2416'; x.fillRect(o0 + 193, -56, 10, 12);
    const sg = x.createLinearGradient(0, -oh, 0, -oh + 100); sg.addColorStop(0, K.rgba('#000000', 0.45)); sg.addColorStop(1, K.rgba('#000000', 0));
    x.fillStyle = sg; x.fillRect(o0, -oh, o1 - o0, 100);
    x.restore();
    // posts and lintel (palm wood), beam ends above
    x.fillStyle = '#5a3a22'; x.fillRect(o0 - 18, -oh - 24, o1 - o0 + 36, 24); x.fillRect(o0 - 14, -oh, 14, oh); x.fillRect(o1, -oh, 14, oh);
    x.fillStyle = K.rgba('#000000', 0.22); for (let u = o0 - 12; u < o1 + 12; u += 30) x.fillRect(u, -oh - 22, 2, 20);
    // two boards outside, leaning on the wall left of the opening
    for (let k = 0; k < 2; k++) { const bx0 = o0 - 90 + k * 26; x.fillStyle = K.shade('#c39462', -0.04 * k); x.beginPath(); x.moveTo(bx0, 0); x.lineTo(bx0 + 22, 0); x.lineTo(bx0 + 52, -236); x.lineTo(bx0 + 30, -236); x.closePath(); x.fill(); x.fillStyle = K.rgba('#2a1a10', 0.22); x.fillRect(bx0 + 22, -4, 26, 4); }
  }
  return { c, X0: LANE.x0 - pad, Y0: FB - Hmax - top, w: w + 2 * pad, h: Hmax + top + 6 };
}
// sandy ground (tileable): the lane and the mosque court; pebbles strewn in the mosque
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
  A.houses = paintHouses();
  A.lane = paintGround(301, false);
  A.court = paintGround(337, true);
  A.mwall = paintMosqueWall();
}

// ------------------------------------------------------------------ sky, grade, finish
function sky(ctx, cam, t, P) {
  const hz = cam.hy - 40 * cam.z, g = ctx.createLinearGradient(0, hz - 1500, 0, hz + 30);
  g.addColorStop(0, P.top); g.addColorStop(0.45, P.mid); g.addColorStop(0.82, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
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

// ------------------------------------------------------------------ props
// the leather pouch (centre x, y; s = body height px): open 0..1 shows the gold inside; tied: the cord wound round its neck

// ------------------------------------------------------------------ the workshop and its props
// B works at the bench in front of his workshop (lane, world X): he stands at X_B facing right; the beam lies on two
// trestles; he saws off its near end. Geometry in B's body units (height 1, y up negative): the beam top at -0.5, the saw
// hand slides along the blade direction D from H0, so the cut stays at the same place (CUTX).
const XB = -1168, YB = GY - 20, BENCH_Y = GY - 30;
const SAWD = [0.77, 0.64], SAWH0 = [0.15, -0.65], SAWLEN = 0.11, BLADE = 0.27, TOPY = -0.5, THICK = 0.07;
const CUTX = SAWH0[0] + ((TOPY - SAWH0[1]) / SAWD[1]) * SAWD[0];          // ≈ 0.33
const BEAM = { a: 0.2, b: 0.98, legs: [0.45, 0.85] };                       // beam ends and trestles (body units from XB)
const BAG = { X: -1250, Y: GY - 34 };
const wB = (u) => XB + u * MH;                                              // body units -> world X (B faces right)
// saw stroke: one push per period, in step with the rasp of the "saw" sound (loudest at mid-period = fastest push)
function stroke(t, per, off) { return 0.5 - 0.5 * Math.sin((2 * Math.PI * (t - off)) / per); }
function sawState(t) {
  // which sawing phase: S5/S6 the first beam (cut 23.6 -> 31.15, the off-cut falls); S7 time-lapse (quick cuts)
  if (t >= 23.6 && t < 31.15) return { on: true, u: stroke(t, 0.6, 23.6), depth: K.clamp((t - 23.9) / 7.1), cut: 0, fall: -1 };
  if (t >= 31.15 && t < 31.6) return { on: false, u: 0.4, depth: 1, cut: 0, fall: t - 31.15 };
  if (t >= 31.6 && t < 35.6) {
    const c = (t - 31.6) / 0.8, k = Math.floor(c), f = c - k;
    return { on: f < 0.82, u: stroke(t, 0.3, 31.6), depth: K.clamp(f / 0.8), cut: k + 1, fall: f >= 0.82 ? ((f - 0.82) / 0.18) * 0.42 : -1 };
  }
  return { on: false, u: 0.4, depth: t >= 35.6 ? 0 : 0, cut: t >= 35.6 ? 6 : 0, fall: -1, rest: true };
}
const stackN = (t) => (t < 31.6 ? 0 : t < 35.6 ? 1 + Math.floor((t - 31.6) / 0.8) : 6);
function sawHand(st) { const d = st.depth * THICK * 0.8; return [SAWH0[0] + SAWD[0] * SAWLEN * st.u, SAWH0[1] + SAWD[1] * SAWLEN * st.u + d]; }

// the hand saw (screen): handle at (x, y), the blade along angle ang, L = blade length (px); f = facing
function drawSaw(ctx, x, y, ang, L) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  const w0 = L * 0.21, w1 = L * 0.1;
  ctx.fillStyle = STEEL;
  ctx.beginPath(); ctx.moveTo(L * 0.04, -w0 * 0.5); ctx.lineTo(L, -w1 * 0.5); ctx.lineTo(L, w1 * 0.5); ctx.lineTo(L * 0.04, w0 * 0.5); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#8d929c';
  const n = 16;
  for (let i = 0; i < n; i++) {
    const u0 = 0.06 + (i / n) * 0.93, u1 = u0 + 0.93 / n, yb = K.lerp(w0, w1, u0) * 0.5;
    ctx.beginPath(); ctx.moveTo(L * u0, yb); ctx.lineTo(L * (u0 + u1) / 2, yb + L * 0.03); ctx.lineTo(L * u1, K.lerp(w0, w1, u1) * 0.5); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.fillRect(L * 0.08, -w0 * 0.42, L * 0.86, Math.max(1, L * 0.015));
  ctx.fillStyle = '#8a5a34'; ctx.beginPath(); ctx.ellipse(-L * 0.04, 0, L * 0.12, L * 0.14, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#3a2416'; ctx.beginPath(); ctx.ellipse(-L * 0.05, 0, L * 0.055, L * 0.075, 0, 0, K.TAU); ctx.fill();
  ctx.restore();
}
// the cloth bundle of bread (the worker's provision for his brother): screen centre, s = body px
function bundle(ctx, x, y, s, rot = 0) {
  const r = s * 0.05;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = K.rgba('#000000', 0.15); ctx.beginPath(); ctx.ellipse(r * 0.15, r * 0.3, r * 1.1, r * 0.8, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = BREAD; ctx.beginPath(); ctx.ellipse(0, r * 0.1, r * 1.05, r * 0.82, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.rgba(BREADD, 0.9); ctx.lineWidth = Math.max(1, s * 0.004);
  ctx.beginPath(); ctx.moveTo(-r * 0.8, -r * 0.1); ctx.quadraticCurveTo(0, r * 0.5, r * 0.8, -r * 0.1); ctx.stroke();
  ctx.fillStyle = BREAD; ctx.beginPath(); ctx.moveTo(-r * 0.3, -r * 0.55); ctx.lineTo(-r * 0.55, -r * 1.05); ctx.lineTo(-r * 0.05, -r * 0.7); ctx.lineTo(r * 0.45, -r * 1.1); ctx.lineTo(r * 0.3, -r * 0.55); ctx.closePath(); ctx.fill();
  ctx.fillStyle = BREADD; ctx.beginPath(); ctx.ellipse(0, -r * 0.6, r * 0.22, r * 0.14, 0, 0, K.TAU); ctx.fill();
  ctx.restore();
}
// the bench: two trestles and the beam with its cut (screen), drawn behind B
function bench(ctx, cam, t, P) {
  const st = sawState(t), z = cam.z, s = MH * z;
  const [gx, gy] = K.proj(cam, XB, YB, 1);
  const X = (u) => gx + u * s, Y = (v) => gy + v * s;
  if (X(BEAM.b) < -50 || X(BEAM.a) > W + 50) return;
  // trestles
  for (const u of BEAM.legs) {
    ctx.fillStyle = WOODD;
    for (const d of [-0.05, 0.05]) { ctx.beginPath(); ctx.moveTo(X(u) - 0.012 * s, Y(TOPY + THICK)); ctx.lineTo(X(u + d) - 0.012 * s, Y(0)); ctx.lineTo(X(u + d) + 0.012 * s, Y(0)); ctx.lineTo(X(u) + 0.012 * s, Y(TOPY + THICK)); ctx.closePath(); ctx.fill(); }
    ctx.fillStyle = K.shade(WOODD, -0.15); ctx.fillRect(X(u - 0.04), Y(-0.22), 0.08 * s, 0.018 * s);
    ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), X(u - 0.08), Y(0) - 0.012 * s, 0.16 * s, 0.024 * s); ctx.restore();
  }
  // the beam (main part); the end piece beyond the cut (still attached / falling / gone)
  const beamPart = (a, b, dx = 0, dy = 0, rot = 0, pivot = null) => {
    ctx.save();
    if (pivot) { ctx.translate(pivot[0], pivot[1]); ctx.rotate(rot); ctx.translate(-pivot[0], -pivot[1]); }
    ctx.translate(dx, dy);
    const g = ctx.createLinearGradient(0, Y(TOPY), 0, Y(TOPY + THICK)); g.addColorStop(0, K.shade(WOOD, 0.18)); g.addColorStop(0.25, WOOD); g.addColorStop(1, K.shade(WOOD, -0.22));
    ctx.fillStyle = g; ctx.fillRect(X(a), Y(TOPY), (b - a) * s, THICK * s);
    ctx.strokeStyle = K.rgba(WOODD, 0.5); ctx.lineWidth = Math.max(1, s * 0.0025);
    for (let k = 0; k < 3; k++) { const yy = Y(TOPY + THICK * (0.28 + 0.24 * k)); ctx.beginPath(); ctx.moveTo(X(a), yy); for (let u = a; u <= b; u += 0.04) ctx.lineTo(X(u), yy + Math.sin(u * 40 + k) * s * 0.002); ctx.stroke(); }
    ctx.fillStyle = K.rgba('#fff4dc', 0.3); ctx.fillRect(X(a), Y(TOPY), (b - a) * s, Math.max(1, s * 0.006));
    ctx.restore();
  };
  beamPart(CUTX + 0.004, BEAM.b);
  if (st.fall < 0) beamPart(BEAM.a, CUTX - 0.004);
  else if (st.fall < 0.5) {
    const u = K.ease.inCubic(K.clamp(st.fall / 0.42)), piv = [X(CUTX), Y(TOPY + THICK)];
    beamPart(BEAM.a, CUTX - 0.004, -0.04 * s * u, (-TOPY - THICK) * s * u, -1.3 * u, piv);
  }
  // the kerf: a dark slit going down from the top as the cut deepens
  if (st.fall < 0 && st.depth > 0) {
    ctx.fillStyle = '#3a2414'; ctx.fillRect(X(CUTX) - 0.004 * s, Y(TOPY), 0.008 * s, THICK * s * st.depth);
  }
  // the saw lying on the beam when it is not in his hand
  if (!sawInHand(t)) drawSaw(ctx, X(0.58), Y(TOPY) - 0.012 * s, -0.05, BLADE * s);
  // sawdust: a small heap under the cut, growing while he saws
  const heap = K.clamp((Math.min(t, 35.6) - 23.6) / 12);
  if (heap > 0) {
    ctx.fillStyle = '#e2c28e'; ctx.beginPath(); ctx.ellipse(X(CUTX + 0.02), Y(0) - 0.004 * s, (0.03 + 0.1 * heap) * s, (0.008 + 0.018 * heap) * s, 0, Math.PI, 0); ctx.fill();
  }
  // off-cuts on the ground (the first one, then the time-lapse ones)
  const nOff = (t >= 31.6 ? 1 : 0);
  for (let i = 0; i < nOff; i++) { ctx.fillStyle = K.shade(WOOD, -0.05); ctx.save(); ctx.translate(X(0.17), Y(0) - 0.02 * s); ctx.rotate(-0.08); ctx.fillRect(-0.06 * s, -0.035 * s, 0.13 * s, 0.07 * s); ctx.restore(); }
}
// sawdust falling from the cut while the saw moves (drawn over the beam)
function sawdust(ctx, cam, t) {
  const st = sawState(t);
  if (!st.on) return;
  const z = cam.z, s = MH * z, [gx, gy] = K.proj(cam, XB, YB, 1);
  const x0 = gx + CUTX * s, y0 = gy + (TOPY + THICK * Math.max(0.15, st.depth)) * s, yG = gy;
  K.emit(t, { rate: 46, life: 0.7, t0: 23.6, seed: 17 }, (k, age, u, r) => {
    if (!sawState(t - age).on) return;
    const x = x0 + (r(0) - 0.3) * 0.05 * s + age * (r(1) - 0.2) * 0.12 * s, y = Math.min(yG, y0 + 0.5 * 2.4 * s * age * age + r(2) * 0.01 * s);
    ctx.fillStyle = K.rgba(r(3) < 0.5 ? '#f2dcae' : '#d8b47c', 0.9 * (1 - u));
    ctx.beginPath(); ctx.arc(x, y, Math.max(0.8, (0.002 + 0.003 * r(4)) * s), 0, K.TAU); ctx.fill();
  });
}
// the stack of cut pieces by the workshop wall (grows in the time-lapse)
function pieceStack(ctx, cam, t) {
  const n = stackN(t); if (n <= 0) return;
  const [x, y, z] = K.proj(cam, -1300, GY - 44, 1), s = MH * z;
  for (let i = 0; i < n; i++) {
    const row = Math.floor(i / 3), col = i % 3, px = x + (col - 1) * 0.15 * s + row * 0.07 * s, py = y - row * 0.07 * s;
    ctx.fillStyle = K.shade(WOOD, -0.08 + 0.05 * (i % 2)); ctx.fillRect(px - 0.065 * s, py - 0.07 * s, 0.13 * s, 0.07 * s);
    ctx.fillStyle = K.shade(WOOD, 0.2); ctx.fillRect(px - 0.065 * s, py - 0.07 * s, 0.13 * s, 0.008 * s);
    ctx.fillStyle = K.rgba(WOODD, 0.6); ctx.beginPath(); ctx.ellipse(px + 0.065 * s, py - 0.035 * s, 0.01 * s, 0.03 * s, 0, 0, K.TAU); ctx.fill();
  }
}
// the tool bag on the ground once he has put it down
function bagProp(ctx, cam) {
  const [x, y, z] = K.proj(cam, BAG.X, BAG.Y, 1), s = MH * z;
  ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), x - 0.1 * s, y - 0.015 * s, 0.2 * s, 0.03 * s); ctx.restore();
  ctx.fillStyle = '#7a5c3c'; ctx.beginPath(); ctx.ellipse(x, y - 0.05 * s, 0.075 * s, 0.055 * s, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.shade('#7a5c3c', -0.25); ctx.beginPath(); ctx.ellipse(x + 0.01 * s, y - 0.1 * s, 0.03 * s, 0.018 * s, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = '#5a3e26'; ctx.lineWidth = Math.max(1, 0.008 * s); ctx.beginPath(); ctx.arc(x, y - 0.1 * s, 0.05 * s, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
}
// passers-by in the back lane (morning life); in the time-lapse they hurry past like ghosts
const PASSERS = [{ x0: -2600, v: 70, dir: 1, l: 0 }, { x0: 900, v: 64, dir: -1, l: 3 }, { x0: -300, v: 76, dir: 1, l: 5 }, { x0: 2400, v: 72, dir: -1, l: 1 }, { x0: -1500, v: 68, dir: -1, l: 7 }];
function passers(t, actors = []) {
  const tl = t < 31.6 ? t : t < 35.6 ? 31.6 + (t - 31.6) * 5 : t + 16;
  const out = [];
  for (const p of PASSERS) {
    let X = p.x0 + p.dir * p.v * tl; X = ((X + 2800) % 5600 + 5600) % 5600 - 2800;
    if (Math.abs(X - XB) < 420 && t > 16 && t < 38.4) continue;      // never through the bench or the brothers
    if (Math.abs(X) < 520 && t > 10 && t < 16.8) continue;
    if (actors.some((m) => Math.abs(m.X - X) < 380)) continue;   // never crossing the brothers
    const a = { who: 'P', X, Y: FB + 22, sc: 0.8, facing: p.dir, look: GLOOKS[p.l], alpha: t >= 31.6 && t < 35.6 ? 0.55 : 1 };
    a.pose = K.walkPose((p.v * tl) / (MH * 0.8), { lean: 0.04 });
    out.push(a);
  }
  return out;
}

// ------------------------------------------------------------------ SET 1: the lane (the brothers' door at X 0, the workshop at X -1330..-870)
function laneSet(ctx, cam, t, P, actors, o = {}) {
  sky(ctx, cam, t, P);
  far(ctx, cam, P);
  const list = [];
  list.push({ Y: FB - 2, f: () => facadeSprite(ctx, cam, A.houses) });
  for (const [X, h, ph] of [[-760, 640, 0], [520, 600, 1.3], [1480, 660, 2.1], [-1560, 620, 3]]) list.push({ Y: FB - 3, f: () => palm(ctx, cam, t, X, FB - 30, h, P, ph) });
  ground(ctx, cam, A.lane, FB - 4, P.grade, 0);
  list.push({ Y: GY - 44, f: () => pieceStack(ctx, cam, t) });
  if (t >= 19.9 && t < 38.0) list.push({ Y: BAG.Y, f: () => bagProp(ctx, cam) });
  list.push({ Y: BENCH_Y, f: () => bench(ctx, cam, t, P) });
  if (!o.noPassers) for (const a of passers(t, actors)) list.push({ Y: a.Y, f: () => man(ctx, cam, a, P) });
  const out = {};
  for (const a of actors) list.push({ Y: a.Y, f: () => { man(ctx, cam, a, P); out[a.who] = a; if (a.draw) a.draw(ctx, cam, a); } });
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  sawdust(ctx, cam, t);
  finish(ctx, cam, t, P);
  for (const f of o.flyAt || []) flyingDoves(ctx, cam, t, f, 6, o.flyY || 620);
  return out;
}

// ------------------------------------------------------------------ SET 2: the mosque (palm-frond roof on palm trunks)
// The gathering sits under the roof facing right and goes on beyond the right edge of every frame (never its front).
const COLS = { back: [-20, 260, 1000, 1280, 1560, 1900, 2300], front: [-30, 900, 1700, 2500], YB: FB + 26, YF: GY + 200 };
const SEAT_A = { X: 300, Y: GY + 110 }, STAND_B = { X: 130, Y: GY + 132 };
const ROWS = [{ Y: GY - 4, sc: 0.84, x0: 430, dx: 172, n: 15, k: 0 }, { Y: GY + 50, sc: 0.92, x0: 370, dx: 182, n: 14, k: 3 }, { Y: GY + 110, sc: 1.0, x0: 515, dx: 192, n: 13, k: 5 }];
const GATH = [];
for (const r of ROWS) for (let i = 0; i < r.n; i++) GATH.push({ X: r.x0 + i * r.dx + 18 * Math.sin(i * 2.3 + r.k), Y: r.Y, sc: r.sc, l: (i * 3 + r.k) % GLOOKS.length, ph: i * 1.7 + r.k });
function gathering(t) {
  return GATH.map((g, i) => {
    const nod = 0.05 * Math.max(0, Math.sin(t * 0.37 + g.ph)) ** 8;
    return { who: 'G' + i, X: g.X, Y: g.Y, sc: g.sc, facing: 1, look: GLOOKS[g.l],
      pose: K.sitPose({ lean: 0.04 + 0.02 * Math.sin(g.ph), hands: [[0.16, -0.17], [0.19, -0.16]], headTilt: 0.04 + 0.03 * Math.sin(g.ph * 1.3) + nod + breathe(t, g.ph) }) };
  });
}
function mosqueSet(ctx, cam, t, P, actors, o = {}) {
  sky(ctx, cam, t, P);
  far(ctx, cam, P);
  const list = [];
  list.push({ Y: FB - 2, f: () => facadeSprite(ctx, cam, A.mwall) });
  for (const [X, h, ph] of [[-1150, 620, 0], [-1900, 680, 1.1], [-700, 560, 2.4]]) list.push({ Y: FB - 30, f: () => palm(ctx, cam, t, X, FB - 40, h, P, ph) });
  ground(ctx, cam, A.court, FB - 4, P.grade, 0);
  const roofEdge = K.proj(cam, ROOF.X0, 0, 1)[0];
  list.push({ Y: FB - 1.5, f: () => shadeBox(ctx, cam, roofEdge, 0.42, P) });
  list.push({ Y: FB - 1.2, f: () => { mat(ctx, cam, FB + 40, GY + 20); mat(ctx, cam, GY + 30, GY + 140); } });
  if (t >= 22.4) list.push({ Y: SEAT_A.Y - 1, f: () => { const [x, y, z] = K.proj(cam, SEAT_A.X - 70, SEAT_A.Y, 1); bundle(ctx, x, y - MH * z * 0.035, MH * z); } });
  for (const X of COLS.back) list.push({ Y: COLS.YB, f: () => trunk(ctx, cam, X, COLS.YB, P, 0.75, o.lift || 0) });
  const out = {};
  doves(ctx, cam, t, list, -1350, 5, GY + 60);
  const all = (o.noGathering ? [] : gathering(t)).concat(actors);
  for (const a of all) {
    const sh = K.clamp((a.X - ROOF.X0 + 60) / 160);
    list.push({ Y: a.Y, f: () => {
      const [x] = K.proj(cam, a.X, a.Y, 1); if (x < -300 || x > W + 300) return;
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
  const z = cam.z, [xa, ya] = K.proj(cam, ROOF.X0 + 90, Y0, 1), [xb, yb] = K.proj(cam, 2900, Y1, 1);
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
    const X = ROOF.X0 + 40 + K.rnd(i, 61) * 2900, x = K.proj(cam, X, 0, 1)[0]; if (x < x0 || x > W) continue;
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
    const X = ROOF.X0 + 120 + K.rnd(i, 71) * 2800 + 20 * Math.sin(t * 0.2 + i), Y = FB + 40 + K.rnd(i, 72) * 360;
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

// ------------------------------------------------------------------ the actors (by set and time)

// ------------------------------------------------------------------ the actors (by shot and time)
const walk = (a, dist, lean = 0.05) => { a.pose = K.walkPose(dist / MH, { lean }); return a; };
const HOLD = [0.12, -0.6], V = (0.31 * MH) / 0.74, VB = (0.31 * MH) / 0.62, VO = (0.31 * MH) / 0.7;
const carryBundle = (ctx, cam, a) => { const h = handScr(a, 1); bundle(ctx, h[0] + a.facing * a.s * 0.012, h[1] + a.s * 0.03, a.s); };
// the saw in B's near hand; while he saws, the part of the blade inside the cut is hidden by the beam
function drawSawB(ctx, cam, b) {
  const h = handScr(b, 1), f = b.facing >= 0 ? 1 : -1, s = b.s;
  const ang = Math.atan2(SAWD[1], f * SAWD[0]);
  ctx.save();
  if (b.sawing) { ctx.beginPath(); ctx.rect(-10, -10, W + 20, H + 20); ctx.rect(b.sx + BEAM.a * s, b.sy + TOPY * s, (BEAM.b - BEAM.a) * s, THICK * s); ctx.clip('evenodd'); }
  drawSaw(ctx, h[0], h[1], ang, BLADE * s);
  ctx.restore();
}
// S2: at the brothers' door: A steps out, then B (tool bag on his back, the bundle in his hand); B gives him the bundle
function aDoor(t) {
  const a = { who: 'A', X: -90, Y: GY + 16, facing: -1, look: LK.A, sc: 1 };
  if (t < 11.2) { a.alpha = 0; a.pose = K.standPose({}); return a; }
  if (t < 12.2) { const u = io(t, 11.2, 12.2); a.X = K.lerp(DOOR.X - 10, -90, u); a.Y = K.lerp(FB + 4, GY + 16, u); a.sc = K.lerp(0.9, 1, u); a.alpha = K.clamp(u * 3); return walk(a, (t - 11.2) * 110, 0.04); }
  if (t < 14.6) {
    a.facing = turn(t, 12.35, -1, 1, 0.35);
    const take = pulse(t, 13.7, 14.0, 14.15, 14.5);
    let hn = mixP(REST[1], [0.36, -0.56], take); hn = mixP(hn, HOLD, io(t, 14.15, 14.5));
    a.pose = K.standPose({ lean: 0.03 + 0.08 * take, hands: [REST[0], hn], headTilt: 0.06 + 0.06 * take + breathe(t) });
    if (t >= 14.1) a.draw = carryBundle;
    return a;
  }
  a.facing = turn(t, 14.6, 1, -1, 0.3); a.draw = carryBundle;
  if (t < 15.0) { a.pose = K.standPose({ hands: [REST[0], HOLD] }); return a; }
  a.X = -90 - V * (t - 15.0); walk(a, V * (t - 15.0), 0.04); a.pose.hands[1] = HOLD; return a;
}
function bDoor(t) {
  const b = { who: 'B', X: 80, Y: GY - 8, facing: 1, look: LKB_BAG, sc: 1 };
  if (t < 12.2) { b.alpha = 0; b.pose = K.standPose({}); return b; }
  const give = (ctx, cam, x) => { if (t < 14.1) { const h = handScr(x, 1); bundle(ctx, h[0] + x.facing * x.s * 0.012, h[1] + x.s * 0.03, x.s); } };
  if (t < 13.1) { const u = io(t, 12.2, 13.1); b.X = K.lerp(DOOR.X + 10, 80, u); b.Y = K.lerp(FB + 4, GY - 8, u); b.sc = K.lerp(0.9, 1, u); b.alpha = K.clamp(u * 3); walk(b, (t - 12.2) * 100, 0.04); b.pose.hands[1] = HOLD; b.draw = give; return b; }
  if (t < 14.6) {
    b.facing = turn(t, 13.1, 1, -1, 0.35);
    const off = pulse(t, 13.45, 13.8, 14.1, 14.4);
    const hn = mixP(mixP(HOLD, [0.36, -0.56], off), REST[1], io(t, 14.1, 14.4));
    b.pose = K.standPose({ lean: 0.03 + 0.06 * off, hands: [REST[0], hn], headTilt: 0.05 + breathe(t, 1) });
    b.draw = give; return b;
  }
  b.facing = -1;
  if (t < 15.0) { b.pose = K.standPose({ hands: REST }); return b; }
  b.X = 80 - V * (t - 15.0); return walk(b, V * (t - 15.0) + 0.15 * MH, 0.05);
}
// S3: at the workshop B stops; his brother walks on with the bundle
function aWork(t) {
  const a = { who: 'A', X: -800 - V * (t - 16.6), Y: GY + 26, facing: -1, look: LK.A, sc: 1 };
  walk(a, V * (t - 16.6) + 0.4 * MH, 0.04); a.pose.hands[1] = HOLD; a.draw = carryBundle; return a;
}
function bArrive(t) {
  const b = { who: 'B', X: XB, Y: YB, facing: -1, look: t < 19.9 ? LKB_BAG : LK.B, sc: 1 };
  if (t < 18.6) { b.X = XB + V * (18.6 - t); return walk(b, V * (t - 16.6) + 0.15 * MH, 0.05); }
  if (t < 19.5) { b.pose = K.standPose({ hands: REST, headTilt: -0.03 + breathe(t) }); return b; }
  b.facing = turn(t, 19.5, -1, 1, 0.35);
  const drop = pulse(t, 19.75, 19.95, 20.0, 20.3), set = io(t, 20.2, 21.0);
  b.pose = K.standPose({ lean: 0.04 + 0.1 * drop + 0.18 * set, hands: [mixP(REST[0], [0.24, -0.52], set), mixP(REST[1], sawHand({ u: 0.3, depth: 0 }), set)], headTilt: 0.04 + 0.12 * drop + 0.18 * set + breathe(t) });
  if (t > 20.6) { b.draw = drawSawB; b.sawing = set > 0.9; }
  return b;
}
// S5-S8: he saws; then he stops, lays the saw on the beam, wipes his brow, looks towards the mosque (left) and goes
function bSaw(t) {
  const b = { who: 'B', X: XB, Y: YB, facing: 1, look: LK.B, sc: 1 };
  if (t < 35.6) {
    const st = sawState(t), hn = sawHand(st);
    b.pose = K.standPose({ lean: 0.22 + 0.015 * st.u, hands: [[0.24, -0.52], hn], headTilt: 0.22 + breathe(t), feet: [[-0.07, 0, 0], [0.09, 0, 0]] });
    b.draw = drawSawB; b.sawing = true; return b;
  }
  const lay = io(t, 35.6, 35.95), wipe = pulse(t, 36.2, 36.55, 36.75, 37.05), up = io(t, 35.7, 36.3);
  let hn = mixP(sawHand({ u: 0.3, depth: 0 }), [0.4, -0.52], lay); hn = mixP(hn, REST[1], io(t, 35.95, 36.2)); hn = mixP(hn, [0.07, -0.9], wipe);
  b.facing = turn(t, 37.15, 1, -1, 0.35);
  b.pose = K.standPose({ lean: K.lerp(0.22, 0.02, up) + 0.04 * wipe, hands: [mixP([0.24, -0.52], REST[0], up), hn],
    headTilt: K.lerp(0.22, -0.02, up) - 0.08 * wipe - 0.06 * pulse(t, 37.4, 37.6, 37.9, 38.1) + breathe(t), feet: [[-0.07, 0, 0], [0.09, 0, 0]] });
  if (t < 35.95) { b.draw = drawSawB; b.sawing = true; }
  if (t > 37.9) { b.X = XB - VB * (t - 37.9); walk(b, VB * (t - 37.9), 0.07); }
  return b;
}
const sawInHand = (t) => t >= 20.6 && t < 35.95;
// S9: he walks along the lane towards the mosque (firm steps, the apron still on)
function bLane(t) { const b = { who: 'B', X: 1080 - VB * (t - 38.2), Y: GY + 20, facing: -1, look: LK.B, sc: 1 }; return walk(b, VB * (t - 38.2), 0.07); }
// S4: A comes in across the court; then he sits at the back of the gathering, listening
function aIn(t) {
  const a = { who: 'A', X: -260 + V * (t - 20.4), Y: SEAT_A.Y, facing: 1, look: LK.A, sc: 1 };
  walk(a, V * (t - 20.4), 0.04); a.pose.hands[1] = HOLD; a.draw = carryBundle; return a;
}
function aSeat(t) {
  const a = { who: 'A', X: SEAT_A.X, Y: SEAT_A.Y, facing: 1, look: LK.A, sc: 1 };
  const nod = 0.06 * Math.max(0, Math.sin(t * 0.8)) ** 6, lift = 0.07 * pulse(t, 50.9, 51.5, 52.8, 53.4);
  a.pose = K.sitPose({ lean: 0.07 + 0.03 * Math.sin(t * 0.5), hands: [[0.16, -0.17], [0.19, -0.16]], headTilt: 0.06 + nod - lift + breathe(t) });
  return a;
}
// S10: B comes in from the court and stands at the edge of the gathering; he complains (his hand towards his brother,
// then to his own chest, then back towards the lane where he works; a small shake of the head)
function bIn(t) {
  const b = { who: 'B', X: STAND_B.X, Y: STAND_B.Y, facing: 1, look: LK.B, sc: 1 };
  if (t < 42.2) { b.X = STAND_B.X - VB * (42.2 - t); return walk(b, VB * (t - 40.2), 0.06); }
  const toA = pulse(t, 42.6, 42.95, 43.45, 43.8), chest = pulse(t, 43.85, 44.15, 44.45, 44.75), back = pulse(t, 44.85, 45.2, 45.7, 46.05);
  const shake = 0.06 * Math.sin((t - 45.0) * 2 * Math.PI * 1.5) * pulse(t, 44.9, 45.1, 45.6, 45.8);
  let hn = mixP(REST[1], [0.3, -0.56], toA); hn = mixP(hn, [0.07, -0.67], chest);
  const hf = mixP(REST[0], [-0.22, -0.6], back);
  b.pose = K.standPose({ lean: 0.03 + 0.05 * toA, hands: [hf, hn], headTilt: 0.08 + 0.06 * toA - 0.03 * back + shake + breathe(t) });
  return b;
}
// S11-S12: the answer: still; a hand on his chest; the head bows; then he looks down at his brother
function bAns(t) {
  const b = { who: 'B', X: STAND_B.X, Y: STAND_B.Y, facing: 1, look: LK.B, sc: 1 };
  const chest = io(t, 47.7, 48.3), bow = io(t, 48.0, 48.9) * (1 - 0.6 * io(t, 50.0, 50.6)), lookA = io(t, 50.0, 50.6);
  b.pose = K.standPose({ lean: 0.02 + 0.04 * bow, hands: [REST[0], mixP(REST[1], [0.07, -0.67], chest)], headTilt: 0.06 + 0.14 * bow + 0.12 * lookA + breathe(t) });
  return b;
}
// S13: he turns and walks out across the court (to the left)
function bOut(t) {
  const b = bAns(Math.min(t, 53.4));
  if (t < 53.6) return b;
  b.facing = turn(t, 53.6, 1, -1, 0.35);
  if (t < 54.2) return b;
  b.X = STAND_B.X - VO * (t - 54.2); b.Y = STAND_B.Y - 20 * io(t, 54.2, 56);
  return walk(b, VO * (t - 54.2), 0.05);
}

// ------------------------------------------------------------------ the shots
const TOPC = [W / 2, 400];                          // narration and the Prophet's ﷺ words: top centre (no speaker drawn)
// cover: the lane at the workshop, morning: B saws at his bench; his brother walks on with the bundle (to the mosque)
function S0(ctx, t) {
  const ts = 25.0 + 0.06 * t;
  const cam = cl(-1290 - 5 * t, 1.76 + 0.012 * t, 1790, YB);
  const a = aWork(20.6 + 0.25 * t);
  laneSet(ctx, cam, ts, todAt(21.0), [a, bSaw(ts)]);
}
// dawn over the town (the narrator line); the camera cranes down to the brothers' door
function S1(ctx, t) {
  const u = io(t, 5.0, 10.8);
  const cam = cl(K.lerp(-380, 20, u), K.lerp(0.68, 0.95, K.prog(t, 5.0, 10.8)), K.lerp(1820, 1660, u));
  const P = todAt(t);
  laneSet(ctx, cam, t, P, [], { flyAt: [5.8], flyY: 760 });
  soft(ctx, 0.3, (c) => palm(c, cam, t, cam.x - 470 / cam.z, GY + 520, 1250, P, 0.7));
}
// the two step out; the bundle; they set off together
function S2(ctx, t) {
  const cam = cl(kf(t, [[10.8, 30], [14.6, -10], [16.6, -150]]), kf(t, [[10.8, 1.32], [14.6, 1.5], [16.6, 1.42]]), kf(t, [[10.8, 1760], [16.6, 1790]]));
  laneSet(ctx, cam, t, todAt(t), [aDoor(t), bDoor(t)]);
}
// the workshop: B stops and drops his bag; A walks on
function S3(ctx, t) {
  const cam = cl(kf(t, [[16.6, -930], [18.6, -1080], [20.4, -1160]]), kf(t, [[16.6, 1.2], [20.4, 1.3]]), 1760);
  laneSet(ctx, cam, t, todAt(t), [aWork(t), bArrive(t)]);
}
// the mosque: A comes in across the court
function S4a(ctx, t) {
  const cam = cl(kf(t, [[20.4, 60], [22.4, 230]]), kf(t, [[20.4, 1.0], [22.4, 1.12]]), kf(t, [[20.4, 1680], [22.4, 1700]]));
  mosqueSet(ctx, cam, t, todAt(t), [aIn(t)]);
}
// A sits at the back of the gathering, listening
function S4b(ctx, t) {
  const cam = cl(kf(t, [[22.4, 370], [24.0, 390]]), kf(t, [[22.4, 2.2], [24.0, 2.32]]), kf(t, [[22.4, 1820], [24.0, 1840]]), SEAT_A.Y);
  mosqueSet(ctx, cam, t, todAt(t), [aSeat(t)], { inside: true, lift: 40 });
}
// the workshop: he saws
function S5(ctx, t) {
  const cam = cl(kf(t, [[23.6, -1050], [29.0, -1020]]), kf(t, [[23.6, 1.55], [29.0, 1.7]]), kf(t, [[23.6, 1800], [29.0, 1820]]), YB);
  laneSet(ctx, cam, t, todAt(t), [bSaw(t)]);
}
// close on the saw: the cut deepens, the sawdust falls; the off-cut drops
function S6(ctx, t) {
  const cx = XB + CUTX * MH;
  const cam = cl(kf(t, [[29.0, cx - 30], [31.2, cx - 16]]), kf(t, [[29.0, 3.2], [31.2, 3.4]]), kf(t, [[29.0, 1640], [31.2, 1660]]), YB);
  laneSet(ctx, cam, t, todAt(t), [bSaw(t)], { noPassers: true });
}
// time-lapse: the sun moves, the stack grows
function S7(ctx, t) {
  const cam = cl(kf(t, [[31.2, -1130], [35.4, -1100]]), kf(t, [[31.2, 1.12], [35.4, 1.22]]), 1770, YB);
  laneSet(ctx, cam, t, todAt(t), [bSaw(t)]);
}
// he stops, wipes his brow, looks towards the mosque
function S8(ctx, t) {
  const cam = cl(kf(t, [[35.4, -1150], [38.2, -1200]]), kf(t, [[35.4, 1.95], [38.2, 2.05]]), kf(t, [[35.4, 1880], [38.2, 1890]]), YB);
  laneSet(ctx, cam, t, todAt(t), [bSaw(t)]);
}
// travelling: he walks to the mosque
function S9(ctx, t) {
  const b = bLane(t);
  const cam = cl(b.X - 90, kf(t, [[38.2, 1.3], [40.2, 1.24]]), 1760, b.Y);
  laneSet(ctx, cam, t, todAt(t), [b]);
}
// the mosque: he comes in and complains, standing at the edge of the gathering
function S10(ctx, t) {
  const cam = cl(kf(t, [[40.2, 40], [42.2, 170], [46.2, 210]]), kf(t, [[40.2, 1.3], [42.2, 1.5], [46.2, 1.6]]), kf(t, [[40.2, 1740], [46.2, 1800]]), STAND_B.Y);
  mosqueSet(ctx, cam, t, todAt(t), [aSeat(t), bIn(t)]);
}
// close on him: the answer
function S11(ctx, t) {
  const cam = cl(kf(t, [[46.2, STAND_B.X + 90], [49.8, STAND_B.X + 100]]), kf(t, [[46.2, 2.5], [49.8, 2.66]]), kf(t, [[46.2, 2060], [49.8, 2090]]), STAND_B.Y);
  mosqueSet(ctx, cam, t, todAt(t), [aSeat(t), bAns(t)], { dof: true, sharp: ['B'], inside: true, lift: 60 });
}
// two-shot: he looks down at his brother
function S12(ctx, t) {
  const cam = cl(kf(t, [[49.8, 230], [53.2, 250]]), kf(t, [[49.8, 2.3], [53.2, 2.45]]), kf(t, [[49.8, 1900], [53.2, 1920]]), STAND_B.Y);
  mosqueSet(ctx, cam, t, todAt(t), [aSeat(t), bAns(t)], { inside: true, lift: 40 });
}
// golden light: he walks out across the court; doves; the hadith page comes over it
function S13(ctx, t) {
  const u = io(t, 53.2, 61.5), v = K.prog(t, 61.5, 65.6);
  const cam = cl(K.lerp(220, -620, u) - 40 * v, K.lerp(1.45, 0.9, u) - 0.03 * v, K.lerp(1760, 1730, u), STAND_B.Y);
  mosqueSet(ctx, cam, t, todAt(t), [aSeat(t), bOut(t)], { flyAt: [54.6, 60.4] });
}
const SHOTS = [[0, S0, 0], [5.0, S1, 0.9], [10.8, S2, 0.6], [16.6, S3, 0], [20.4, S4a, 0.5], [22.4, S4b, 0], [23.6, S5, 0.6], [29.0, S6, 0], [31.2, S7, 0.4],
  [35.4, S8, 0], [38.2, S9, 0], [40.2, S10, 0.5], [46.2, S11, 0], [49.8, S12, 0], [53.2, S13, 0.7]];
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
  BUFX.setTransform(1, 0, 0, 1, 0, 0); BUFX.globalAlpha = 1; BUFX.globalCompositeOperation = 'source-over';
  BUFX.clearRect(0, 0, W, H);
  Bf(BUFX, t);
  ctx.save(); ctx.globalAlpha = K.ease.inOutSine(u); ctx.drawImage(BUF, 0, 0); ctx.restore();
}
function labelAt() { return TOPC; }

export default {
  style: 'story_brothers', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 900 }, hookBias: 0.06,
  endRegion: { top: 220, bottom: 1150 }, endBias: 0.2,
  scrim: 0.38, vignette: 0.45, grain: 0.045,
};
