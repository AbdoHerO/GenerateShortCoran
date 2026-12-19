// h4252 (which charity earns the greatest reward?) : STORY EPISODE, a narrated question and its answer.
// The hadith (Abu Hurayrah): a man came to the Prophet ﷺ and asked which charity earns the greatest reward; the answer:
// to give while healthy and miserly, fearing poverty and hoping to become rich, and not to delay until the soul reaches the
// throat and then say "this is for so-and-so and this is for so-and-so", when it already belongs to so-and-so.
// HadeethEnc explanation (the only source of the pictures of the answer): healthy in body, tight-fisted in the self
// («صحيح البدن شحيح النفس»), afraid of poverty if life is long, hoping for riches; not delaying the charity until death
// comes and you know you are leaving this world, then saying "for so-and-so this much, as charity or a bequest", while the
// money already belongs to the heir («وقد كان المال لغيرك الذي يرثك»).
// The film (only the hadith's events + neutral staging: places, light, time passing; the answer is pictured by the
// explanation's own images, as everyday life, with no claim of any further event about the man who asked):
//   0 cover   the lane at the man's door, warm light: he pours dinars from his pouch into the cupped hands of a poor man
//   1 narrator line: morning over the early Madinah (mud-brick houses, palms; no domes or minarets)
//   2 «a man came to the Prophet ﷺ»: the man steps out of his door and walks along the lane (tracking); then he comes
//     across the mosque court into the shade of the palm-frond roof and stops
//   3 his question (caption above him): medium shot, his open palm raised
//   4 «he said:» close on him listening, a hand on his chest. The Prophet ﷺ is NEVER shown in any form: his words are the
//     captions (top centre) while the camera stays on the man; nobody else is in those shots
//   5 healthy: in his palm grove he lifts a full basket of dates onto his head and strides off
//   6 tight-fisted, fearing poverty: in his room he opens his chest, pours a few dinars from the pouch into his palm,
//     closes his fist on them and holds them to his chest, looks at them again; hoping for riches: he looks up at the
//     window, where the palms hang heavy with dates
//   7 «do not delay until the soul reaches the throat»: night in another house (another man, old, propped on cushions,
//     a blanket over his legs; an oil lamp; a closed chest; two men sit before him; a younger man by the chest)
//   8 «then you say: for so-and-so this…»: his weak hand points to one man, then to the other
//   9 «and it already belongs to so-and-so»: close on the chest: the younger man's hand rests on its lid
//  10 day again: the man of the grove steps out of his door with his pouch and pours the dinars into the poor man's hands
//     (giving now, while healthy); the poor man draws them to his chest; he goes his way, doves fly; the pages, the brand.
// Faceless adult men only: the man = blue robe, cream cloak, white turban, black beard; the poor man = patched grey-brown
// robe, cap; the old man = off-white robe and cap, white beard; the two men and the heir = dark robes. No women, no
// children, nothing for Allah, nothing of the unseen (no soul, no light from the sky). No text here: every string comes
// from render_data.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX, LO, LOX;
const ANCH = {}, A = {};

const LK = {
  A: { skin: '#b98a66', beard: '#241a12', robe: '#3f5f8e', robe2: '#e9dfc8', cloak: true, wrap: '#f6f1e6', wrapStyle: 'turban', trousers: '#4a4e5c' },
  B: { skin: '#a87a58', beard: '#6a5c50', robe: '#8c7c66', wrap: '#cbbd9f', wrapStyle: 'cap', trousers: '#5a4c3c' },
  C: { skin: '#c6a486', beard: '#f4f1ea', robe: '#ddd6c8', wrap: '#f7f4ec', wrapStyle: 'cap', trousers: '#8a8478' },
  D1: { skin: '#b08462', beard: '#3a2a20', robe: '#6a4f3a', wrap: '#d8ccb4', wrapStyle: 'ghutra', trousers: '#4a3a2c' },
  D2: { skin: '#a67c5c', beard: '#2a2018', robe: '#4f5a46', wrap: '#e2d8c2', wrapStyle: 'turban', trousers: '#3e4436' },
  E: { skin: '#b4886a', beard: '#2a1e16', robe: '#7a3e34', wrap: '#e4dac6', wrapStyle: 'turban', trousers: '#4a2a24' },
};
const GOLD = '#f0bf4a', GOLDL = '#fff0b0', GOLDD = '#a87a22';

// ------------------------------------------------------------------ time of day
const BASEP = { top: '#4b7cba', mid: '#8db2d6', low: '#e7d8bf', hor: '#f7d9aa', sunA: 1, sunX: 0.5, sunH: 300, cw: 0.2, cloudA: 0.7,
  grade: '#ffe9cc', gradeA: 0.12, rim: '#ffd9a2', rimA: 0.6, key: '#fff0d2', keyA: 0.18, dir: -1, hazeC: '#f3dcb8', hazeA: 0.3,
  dust: 0.2, shadowA: 0.42, glowC: '#ffe0a8', glowA: 0.1, shadowL: 1 };
const T = (o) => ({ ...BASEP, ...o });
const TOD = {
  morning: T({ top: '#4676b6', mid: '#8bb0d4', low: '#ecd6b6', hor: '#f8d8a6', sunX: 0.2, sunH: 520, cw: 0.25, grade: '#ffeed8', gradeA: 0.12,
    rim: '#ffe2b8', rimA: 0.6, key: '#fff0d2', keyA: 0.2, dir: -1, dust: 0.22, glowA: 0.07, shadowL: 1.0 }),
  after: T({ top: '#4a74b0', mid: '#93b4d2', low: '#efd8b4', hor: '#f6d6a4', sunX: 0.84, sunH: 620, cw: 0.35, grade: '#ffe8cc', gradeA: 0.14,
    rim: '#ffdcae', rimA: 0.62, key: '#fff0d2', keyA: 0.2, dir: 1, dust: 0.28, glowA: 0.07, shadowL: 0.95 }),
  golden: T({ top: '#3f5a96', mid: '#a88a98', low: '#f2b07a', hor: '#ffd08a', sunX: 0.86, sunH: 280, cw: 0.9, grade: '#ffc890', gradeA: 0.26,
    rim: '#ffc27a', rimA: 0.9, key: '#ffd8a8', keyA: 0.2, dir: 1, hazeC: '#f0b080', hazeA: 0.32, dust: 0.42, glowC: '#ffb868', glowA: 0.17, shadowL: 1.6 }),
};
function todAt(t) {
  return K.palAt(t, [[6, TOD.morning], [37, TOD.morning], [50.2, TOD.after], [56, TOD.after], [68, TOD.golden]]);
}

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const REST = [[-0.02, -0.5], [0.02, -0.49]];
const HOLD = [0.12, -0.6];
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
  return { dir: o.dir ?? P.dir, rim: P.rim, rimA: (o.rimA ?? P.rimA) * (1 - 0.55 * sh), key: P.key, keyA: P.keyA * (1 - 0.6 * sh),
    amb: sh > 0 ? '#3a2616' : '#ffe8c4', ambA: sh > 0 ? 0.16 * sh : 0.04, shadow: '#24182a', tex: 0.12 };
}
// lamp light (night room): warm key and rim towards the lamp, cool ambient
const lightN = (dir) => ({ dir, rim: '#ffb466', rimA: 0.85, key: '#ffcf8a', keyA: 0.3, amb: '#1c2244', ambA: 0.22, shadow: '#0c0a18', tex: 0.12 });
function bodyPt(a, p) {
  const P = a.pose, hip = P.hip, lean = P.lean || 0, f = a.facing, s = MH * (a.sc || 1);
  const q = [p[0] + hip[0], p[1] + hip[1] + 0.5], dx = q[0] - hip[0], dy = q[1] - hip[1], c = Math.cos(lean), sn = Math.sin(lean);
  const r = [hip[0] + dx * c - dy * sn, hip[1] + dx * sn + dy * c];
  return [a.X + f * r[0] * s, a.Y + r[1] * s];
}
function handScr(a, i) { const h = a.pose._hands?.[i] || a.pose.hands[i]; return [a.sx + a.facing * h[0] * a.s, a.sy + h[1] * a.s]; }
const locScr = (a, p) => [a.sx + a.facing * p[0] * a.s, a.sy + p[1] * a.s];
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
  const L = o.L || light(P, o);
  if (!o.noShadow && P) castShadow(ctx, x, y, s, P, al * (1 - 0.8 * (o.shade ?? 0)));
  K.figure(ctx, x, y, s, a.facing, a.pose, a.look, L, { shadowA: (P ? P.shadowA : 0.4) * al, alpha: al });
  if (a.patch) patches(ctx, cam, a);
  return a;
}
// the poor man's robe: sewn patches placed on the body so they follow the pose
function patches(ctx, cam, a) {
  if (a.pose.mode !== 'stand' || (a.alpha ?? 1) < 0.5) return;
  for (const [px, py, w, h, c] of [[0.03, -0.32, 0.07, 0.06, '#6e5e4a'], [-0.045, -0.66, 0.05, 0.055, '#a8987c'], [0.01, -0.13, 0.06, 0.05, '#a8987c']]) {
    const p = scrOf(cam, bodyPt(a, [px, py])), s = a.s;
    ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate((a.pose.lean || 0) * a.facing);
    ctx.fillStyle = c; ctx.beginPath(); ctx.roundRect(-w * s / 2, -h * s / 2, w * s, h * s, s * 0.006); ctx.fill();
    ctx.strokeStyle = K.rgba('#2e2418', 0.55); ctx.lineWidth = Math.max(1, s * 0.0032); ctx.setLineDash([s * 0.008, s * 0.006]);
    ctx.strokeRect(-w * s / 2 + s * 0.004, -h * s / 2 + s * 0.004, w * s - s * 0.008, h * s - s * 0.008);
    ctx.restore();
  }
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
  const base = K.paintSky({ w: 2160, h: 900, seed: 73, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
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
// far: the hills beyond the town and the low town roofs with palm crowns, in haze
function paintFar() {
  const ridge = K.paintRidge({ w: 2600, h: 520, seed: 29, top: 250, amp: 120, cells: 3, oct: 3, stops: [[0, '#9a8a8e'], [0.6, '#8a7c80'], [1, '#7a6e72']], paint: 0.6, rim: { col: '#ffe8cc', a: 0.3, w: 2 } });
  A.ridge = { variants: [ridge.c], p: 0.08, x0: -1300, y0: -420, tile: true };
  const [c, x] = K.mk(2600, 360);
  for (let i = 0; i < 46; i++) {
    const bx = K.rnd(i, 37) * 2600, bw = 70 + K.rnd(i, 38) * 120, bh = 40 + K.rnd(i, 39) * 70, base = 330 - K.rnd(i, 40) * 30;
    x.fillStyle = K.shade('#c9a884', (K.rnd(i, 35) - 0.5) * 0.12); x.fillRect(bx, base - bh, bw, bh + 40);
    x.fillStyle = K.rgba('#6a4a30', 0.35); x.fillRect(bx + bw * 0.3, base - bh * 0.6, 7, 10);
    x.fillStyle = K.rgba('#ffffff', 0.12); x.fillRect(bx, base - bh, bw, 4);
  }
  for (let i = 0; i < 26; i++) { const px = K.rnd(i, 47) * 2600, py = 250 - K.rnd(i, 48) * 80; x.strokeStyle = '#7a6a50'; x.lineWidth = 5; x.beginPath(); x.moveTo(px, 360); x.quadraticCurveTo(px + 8, (py + 360) / 2, px + 4, py); x.stroke(); palmCrown(x, px + 4, py, 46 + K.rnd(i, 49) * 20, 0, '#7f8a5a'); }
  A.town = { variants: [c], p: 0.3, x0: -1300, y0: -300, tile: true };
  // palm crowns over a far grove (for the palm-grove shots)
  const [g, gx] = K.mk(2600, 420);
  for (let i = 0; i < 60; i++) { const px = K.rnd(i, 57) * 2600, py = 260 - K.rnd(i, 58) * 150; gx.strokeStyle = '#7a6c56'; gx.lineWidth = 6; gx.beginPath(); gx.moveTo(px, 420); gx.quadraticCurveTo(px + 10, (py + 420) / 2, px + 5, py); gx.stroke(); palmCrown(gx, px + 5, py, 56 + K.rnd(i, 59) * 26, 0, K.mix('#6f7f4e', '#a8a88a', K.rnd(i, 60) * 0.4)); }
  A.fargrove = { variants: [g], p: 0.3, x0: -1300, y0: -360, tile: true };
}
// the lane: a row of mud-brick houses; the man's door (open, dark inside) at world X = 0, a mud bench beside it
const LANE = { x0: -1900, w: 3800 };
const DOOR = { X: 0, w: 132, h: 250 };
function paintHouses() {
  const { w } = LANE, pad = 20, top = 90, Hmax = 470;
  const [c, x] = K.mk((w + 2 * pad) * PS, (Hmax + top + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, (Hmax + top) * PS);
  const houses = [[0, 540, 430, '#d0b28c'], [540, 520, 450, '#c8aa84'], [1060, 580, 410, '#d8bc96'], [1640, 600, 445, '#cfb08a'],
    [2240, 500, 420, '#d4b690'], [2740, 560, 450, '#c8a880'], [3300, 500, 415, '#d6b994']];
  for (const [hx, hw, hh, col] of houses) {
    x.save(); x.translate(hx, 0);
    const g = x.createLinearGradient(0, -hh, 0, 0); g.addColorStop(0, K.shade(col, 0.07)); g.addColorStop(1, K.shade(col, -0.1));
    x.fillStyle = g; x.fillRect(0, -hh, hw, hh + 4);
    x.save(); x.beginPath(); x.rect(0, -hh, hw, hh + 4); x.clip(); wallTex(x, hw, hh, col, 80 + hx % 97); bricks(x, hw, hh, col, hx); x.restore();
    x.fillStyle = K.shade(col, 0.08); x.fillRect(-4, -hh - 16, hw + 8, 18);
    x.fillStyle = K.rgba('#2a1a10', 0.22); x.fillRect(-4, -hh + 2, hw + 8, 5);
    for (let u = 26; u < hw - 20; u += 58) { x.fillStyle = '#6a4a30'; x.beginPath(); x.arc(u, -hh + 26, 7, 0, K.TAU); x.fill(); x.fillStyle = K.rgba('#2a1a10', 0.35); x.beginPath(); x.arc(u + 1.5, -hh + 27.5, 4, 0, K.TAU); x.fill(); }
    x.fillStyle = '#5e4028'; x.fillRect(hw * 0.78, -hh + 14, 46, 9);
    x.strokeStyle = K.rgba('#6a4a30', 0.18); x.lineWidth = 6; x.beginPath(); x.moveTo(hw * 0.78 + 46, -hh + 24); x.lineTo(hw * 0.78 + 52, -hh + 120); x.stroke();
    const wx = hw * 0.3, wy = -hh * 0.7;
    x.fillStyle = '#3a2618'; x.fillRect(wx, wy, 44, 52); x.fillStyle = '#7a5434'; x.fillRect(wx - 26, wy, 24, 52);
    x.strokeStyle = K.rgba('#2a1a10', 0.5); x.lineWidth = 2; x.strokeRect(wx - 26, wy, 24, 52);
    x.restore();
    x.fillStyle = K.rgba('#2a1a10', 0.12); x.fillRect(hx + hw - 10, -hh, 10, hh);
  }
  const door = (cx, open, col) => {
    const dw = DOOR.w, dh = DOOR.h;
    x.fillStyle = K.shade('#d8bc96', 0.1); x.fillRect(cx - dw / 2 - 14, -dh - 18, dw + 28, dh + 18);
    x.fillStyle = '#5a3a22'; x.fillRect(cx - dw / 2 - 18, -dh - 26, dw + 36, 14);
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
  door(-LANE.x0 - 1150, false, '#7a5634'); door(-LANE.x0 + 1280, false, '#6a4a30'); door(-LANE.x0 + 640, false, '#7e5a36');
  const bx = -LANE.x0 + 140;
  x.fillStyle = '#c4a47e'; x.fillRect(bx, -58, 260, 58);
  x.fillStyle = K.shade('#c4a47e', 0.14); x.fillRect(bx - 4, -64, 268, 10);
  x.fillStyle = K.rgba('#2a1a10', 0.2); x.fillRect(bx, -6, 260, 6);
  return { c, X0: LANE.x0 - pad, Y0: FB - Hmax - top, w: w + 2 * pad, h: Hmax + top + 6 };
}
// the palm grove's low garden wall (mud), long, with a gap
function paintGardenWall() {
  const w = 4400, h = 170, pad = 20, top = 30, col = '#c7a983';
  const [c, x] = K.mk((w + 2 * pad) * PS, (h + top + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, (h + top) * PS);
  const g = x.createLinearGradient(0, -h, 0, 0); g.addColorStop(0, K.shade(col, 0.06)); g.addColorStop(1, K.shade(col, -0.12));
  x.save(); x.beginPath(); x.rect(0, -h, w, h + 4); x.clip(); x.fillStyle = g; x.fillRect(0, -h, w, h + 4); wallTex(x, w, h, col, 171); bricks(x, w, h, col, 13); x.restore();
  x.fillStyle = K.shade(col, 0.12); x.beginPath(); x.roundRect(-4, -h - 12, w + 8, 18, 9); x.fill();
  x.fillStyle = K.rgba('#2a1a10', 0.18); x.fillRect(-4, -h + 5, w + 8, 5);
  x.save(); x.globalCompositeOperation = 'destination-out'; x.fillRect(2900, -h - 20, 220, h + 30); x.restore();
  return { c, X0: -2200 - pad, Y0: FB - h - top, w: w + 2 * pad, h: h + top + 6 };
}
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
    x.fillStyle = 'rgba(110,76,44,0.08)'; x.fillRect(0, 40, 2400, 260);
    for (let i = 0; i < 140; i++) { const cx = K.rnd(i, seed + 9) * 2400, cy = 60 + K.rnd(i, seed + 10) * 220; x.fillStyle = 'rgba(96,62,36,0.16)'; x.beginPath(); x.ellipse(cx, cy, 8, 3, 0, 0, K.TAU); x.fill(); }
  }
  return c;
}
const MW = { x0: -2200, w: 4800, h: 520, cy: 300 };
const ROOF = { X0: -60, H: 430, T: 120 };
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
  const gx = -MW.x0 - 1500;
  x.save(); x.globalCompositeOperation = 'destination-out'; x.fillRect(gx - 120, -MW.cy - 20, 240, MW.cy + 30); x.restore();
  x.fillStyle = K.shade(col, -0.2); x.fillRect(gx - 128, -MW.cy - 12, 10, MW.cy + 12); x.fillRect(gx + 118, -MW.cy - 12, 10, MW.cy + 12);
  return { c, X0: MW.x0 - pad, Y0: FB - h - top, w: w + 2 * pad, h: h + top + 6 };
}
// a room: plastered back wall, palm-trunk beams, a window (o.win, canvas coords), shelves with jars, a niche, a water skin
function paintRoom(o) {
  const w = 1900, h = 1300, col = o.col;
  const [c, x] = K.mk(w, h);
  x.setTransform(1, 0, 0, 1, 0, h);
  const g = x.createLinearGradient(0, -h, 0, 0); g.addColorStop(0, K.shade(col, -0.25)); g.addColorStop(0.6, K.shade(col, -0.05)); g.addColorStop(1, K.shade(col, -0.18));
  x.fillStyle = g; x.fillRect(0, -h, w, h);
  wallTex(x, w, h, col, o.seed, 200);
  x.fillStyle = '#4a3220'; x.fillRect(0, -h, w, 60);
  for (let u = 30; u < w; u += 110) { x.fillStyle = '#6a4a30'; x.beginPath(); x.ellipse(u, -h + 60, 26, 14, 0, 0, Math.PI); x.fill(); }
  const { wx, wy, ww, wh } = o.win;
  x.fillStyle = '#2a1c12'; x.fillRect(wx - 8, wy - 8, ww + 16, wh + 16);
  const sg = x.createLinearGradient(0, wy, 0, wy + wh); sg.addColorStop(0, o.night ? '#0e1430' : '#bfe0f6'); sg.addColorStop(1, o.night ? '#24305a' : '#fff1d0');
  x.fillStyle = sg; x.fillRect(wx, wy, ww, wh);
  x.fillStyle = '#5a3e26'; x.fillRect(wx - 14, wy + wh + 6, ww + 28, 10);
  for (const [sx0, sy0, n] of o.shelves || []) {
    x.fillStyle = '#5e4028'; x.fillRect(sx0, sy0, 300, 14); x.fillStyle = K.rgba('#2a1a10', 0.25); x.fillRect(sx0, sy0 + 14, 300, 8);
    for (let k = 0; k < n; k++) {
      const jx = sx0 + 40 + k * 72, r = 20 + 8 * K.rnd(k, sx0);
      x.fillStyle = ['#9a6a44', '#b07a50', '#8a5a3a', '#c08a5a'][k % 4]; x.beginPath(); x.ellipse(jx, sy0 - r, r * 0.9, r, 0, 0, K.TAU); x.fill();
      x.fillRect(jx - r * 0.35, sy0 - r * 2.1, r * 0.7, r * 0.4);
      x.fillStyle = K.rgba('#ffffff', 0.1); x.beginPath(); x.ellipse(jx - r * 0.35, sy0 - r * 1.2, r * 0.2, r * 0.4, 0, 0, K.TAU); x.fill();
    }
  }
  if (o.skin) {
    const [px, py] = o.skin;
    x.fillStyle = '#3a2818'; x.beginPath(); x.arc(px, py, 7, 0, K.TAU); x.fill();
    x.fillStyle = '#6a4428'; x.beginPath(); x.moveTo(px - 8, py + 4); x.quadraticCurveTo(px - 50, py + 60, px - 40, py + 120); x.quadraticCurveTo(px, py + 150, px + 40, py + 120); x.quadraticCurveTo(px + 50, py + 60, px + 8, py + 4); x.closePath(); x.fill();
  }
  if (o.niche) {
    const [nx, ny] = o.niche;
    x.fillStyle = K.shade(col, -0.35); x.beginPath(); x.moveTo(nx - 40, ny); x.lineTo(nx - 40, ny - 90); x.arc(nx, ny - 90, 40, Math.PI, 0); x.lineTo(nx + 40, ny); x.closePath(); x.fill();
  }
  const fg = x.createLinearGradient(0, -90, 0, 0); fg.addColorStop(0, K.rgba('#2a1a10', 0)); fg.addColorStop(1, K.rgba('#2a1a10', 0.35));
  x.fillStyle = fg; x.fillRect(0, -90, w, 90);
  return c;
}
// world rectangle of a room window (the room canvas is drawn at world X -950, top FB - 1296)
const winWorld = (o) => ({ X0: -950 + o.wx, X1: -950 + o.wx + o.ww, Y0: FB - 1296 + 1300 + o.wy, Y1: FB - 1296 + 1300 + o.wy + o.wh });
const WIN_A = { wx: 1060, wy: -800, ww: 150, wh: 150 };
const WIN_N = { wx: 700, wy: -700, ww: 110, wh: 120 };
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H); [LO, LOX] = K.mk(W / 2, H / 2);
  A.clouds = paintClouds();
  paintFar();
  A.houses = paintHouses();
  A.gwall = paintGardenWall();
  A.lane = paintGround(311, false);
  A.court = paintGround(337, true);
  A.mwall = paintMosqueWall();
  A.room = paintRoom({ col: '#c9a87e', seed: 157, win: WIN_A, shelves: [[560, -560, 3], [300, -380, 2]], skin: [1600, -560], niche: [1760, -380] });
  A.roomN = paintRoom({ col: '#b09474', seed: 191, win: WIN_N, night: true, shelves: [[1180, -640, 4]], skin: [420, -560], niche: [1000, -440] });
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
function far(ctx, cam, P, grove = false) {
  K.drawLayer(ctx, cam, A.ridge, 0);
  K.haze(ctx, cam.hy - 60 * cam.z, 110, P.hazeC, P.hazeA);
  K.drawLayer(ctx, cam, grove ? A.fargrove : A.town, 0);
  K.haze(ctx, cam.hy - 10 * cam.z, 70, P.hazeC, P.hazeA * 0.7);
}
function grade(ctx, P) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.gradeA; ctx.fillStyle = P.grade; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function finish(ctx, cam, t, P, o = {}) {
  grade(ctx, P);
  if (P.glowA > 0 && !o.indoor) K.glow(ctx, P.sunX * W, cam.hy - 40 * cam.z - P.sunH * 0.6, 1300, P.glowC, P.glowA, 'lighter', 0.55);
  if (P.dust > 0.02) K.motes(ctx, t, { n: 26, y0: 500, y1: 1700, col: '#ffe8bf', a: P.dust * (o.indoor ? 1.4 : 1), r: [1.2, 3], rise: 8, seed: 97 });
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
// a date palm (world X, ground Y): trunk + swaying crown; o.dates = heavy bunches of ripe dates under the crown
function palm(ctx, cam, t, X, Y, h, P, ph = 0, o = {}) {
  const [px, py, z] = K.proj(cam, X, Y, 1), hh = h * z;
  if (px < -420 * z || px > W + 420 * z) return;
  const sway = Math.sin(t * 0.8 + ph) * 0.5 + Math.sin(t * 1.9 + ph) * 0.2;
  const leaf = K.mix('#4f6a3a', P.hazeC, o.haze ?? 0.08), leafD = K.shade(leaf, -0.25);
  const tx = px + 18 * z + sway * 6 * z, ty = py - hh;
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = K.mix('#7a5a3c', P.hazeC, o.haze ?? 0); ctx.lineWidth = 24 * z;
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
  const n = o.dates || 0;
  if (n) {
    for (let k = 0; k < n; k++) {
      const ang = (n > 1 ? k / (n - 1) - 0.5 : 0) * 1.7, sx = tx + Math.sin(ang) * 26 * z, sy0 = ty + 14 * z;
      const ex = sx + Math.sin(ang) * 34 * z + sway * 3 * z, ey = sy0 + (62 + 12 * (k % 2)) * z;
      ctx.strokeStyle = '#d8a040'; ctx.lineWidth = 4 * z; ctx.beginPath(); ctx.moveTo(sx, sy0); ctx.quadraticCurveTo(sx + Math.sin(ang) * 34 * z, sy0 + 6 * z, ex, ey - 26 * z); ctx.stroke();
      for (let i = 0; i < 20; i++) {
        const u = i / 20, rx = ex + (K.rnd(i, k * 7 + 3) - 0.5) * 40 * z * (1 - u * 0.55), ry = ey - 30 * z + u * 56 * z;
        ctx.fillStyle = K.mix(['#8a2e16', '#a8441c', '#c2602a', '#d4842e'][i % 4], P.hazeC, o.haze ?? 0);
        ctx.beginPath(); ctx.ellipse(rx, ry, 5.5 * z, 8 * z, 0, 0, K.TAU); ctx.fill();
        if (i % 3 === 0) { ctx.fillStyle = K.rgba('#ffe0b0', 0.35); ctx.beginPath(); ctx.ellipse(rx - 1.8 * z, ry - 2.5 * z, 1.6 * z, 2.6 * z, 0, 0, K.TAU); ctx.fill(); }
      }
    }
  } else {
    ctx.fillStyle = '#a0582a';
    for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.arc(tx + (k - 2) * 9 * z, ty + 22 * z + (k % 2) * 8 * z, 7 * z, 0, K.TAU); ctx.fill(); }
  }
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

// ------------------------------------------------------------------ props
// the leather pouch (centre x, y; s = body height px): open 0..1 shows the gold inside; full < 1: a nearly empty, flat pouch
function pouch(ctx, x, y, s, { open = 0, rot = 0, tilt = 0, glint = 0, t = 0, full = 1 } = {}) {
  const w = 0.075 * s, h = 0.085 * s * (0.55 + 0.45 * full);
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot + tilt);
  ctx.fillStyle = K.rgba('#000000', 0.16); ctx.beginPath(); ctx.ellipse(w * 0.1, h * 0.12, w * 0.62, h * 0.55, 0, 0, K.TAU); ctx.fill();
  const g = ctx.createLinearGradient(-w, -h, w, h); g.addColorStop(0, '#a5764a'); g.addColorStop(0.55, '#7e5432'); g.addColorStop(1, '#55371f');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(-w * 0.22 - open * w * 0.2, -h * 0.42);
  ctx.quadraticCurveTo(-w * 0.75, -h * 0.1, -w * 0.58, h * 0.32); ctx.quadraticCurveTo(0, h * 0.72, w * 0.58, h * 0.32);
  ctx.quadraticCurveTo(w * 0.75, -h * 0.1, w * 0.22 + open * w * 0.2, -h * 0.42); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.rgba('#ffe6c0', 0.2); ctx.beginPath(); ctx.ellipse(-w * 0.25, h * 0.05, w * 0.14, h * 0.22, 0.3, 0, K.TAU); ctx.fill();
  if (open > 0.05) {
    ctx.fillStyle = '#3a2414'; ctx.beginPath(); ctx.ellipse(0, -h * 0.42, (w * 0.22 + open * w * 0.2), h * 0.1 * open + 1, 0, 0, K.TAU); ctx.fill();
    const nc = Math.round(5 * full);
    for (let k = 0; k < nc; k++) { ctx.fillStyle = k % 2 ? GOLD : K.shade(GOLD, 0.15); ctx.beginPath(); ctx.ellipse((k - (nc - 1) / 2) * w * 0.09 * open, -h * 0.43 - (k % 2) * h * 0.03, w * 0.08, w * 0.04, 0, 0, K.TAU); ctx.fill(); }
    if (glint > 0) sparkle(ctx, w * 0.05, -h * 0.47, w * 0.6, glint * (0.6 + 0.4 * Math.sin(t * 9)));
  } else {
    ctx.strokeStyle = '#3e2614'; ctx.lineWidth = Math.max(1, s * 0.006);
    ctx.beginPath(); ctx.moveTo(-w * 0.24, -h * 0.3); ctx.quadraticCurveTo(0, -h * 0.22, w * 0.24, -h * 0.3); ctx.stroke();
    ctx.fillStyle = '#6e4a2c'; ctx.beginPath(); ctx.ellipse(0, -h * 0.47, w * 0.2, h * 0.08, 0, 0, K.TAU); ctx.fill();
  }
  ctx.restore();
}
// the mouth of the pouch drawn by pouch(x, y, …) (where the coins come out)
function pouchMouth(x, y, s, rot, full = 1) {
  const h = 0.085 * s * (0.55 + 0.45 * full), c = Math.cos(rot), sn = Math.sin(rot);
  return [x + h * 0.45 * sn, y - h * 0.45 * c];
}
function sparkle(ctx, x, y, r, a) {
  if (a <= 0.01) return;
  K.glow(ctx, x, y, r * 1.4, GOLDL, a * 0.6);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = Math.min(1, a); ctx.fillStyle = '#fff6d8';
  ctx.beginPath(); ctx.moveTo(x, y - r); ctx.lineTo(x + r * 0.12, y); ctx.lineTo(x, y + r); ctx.lineTo(x - r * 0.12, y); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - r * 0.7, y); ctx.lineTo(x, y + r * 0.1); ctx.lineTo(x + r * 0.7, y); ctx.lineTo(x, y - r * 0.1); ctx.closePath(); ctx.fill();
  ctx.restore();
}
function coin(ctx, x, y, r, tilt = 0.55, sh = 0) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = GOLDD; ctx.beginPath(); ctx.ellipse(0, r * 0.12, r, r * tilt, 0, 0, K.TAU); ctx.fill();
  const g = ctx.createLinearGradient(-r, -r, r, r); g.addColorStop(0, GOLDL); g.addColorStop(0.45, GOLD); g.addColorStop(1, K.shade(GOLD, -0.2));
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, r, r * tilt, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.rgba(GOLDD, 0.7); ctx.lineWidth = Math.max(0.8, r * 0.1); ctx.beginPath(); ctx.ellipse(0, 0, r * 0.72, r * 0.72 * tilt, 0, 0, K.TAU); ctx.stroke();
  if (sh > 0) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = sh; ctx.fillStyle = '#fff2c0'; ctx.beginPath(); ctx.ellipse(-r * 0.3, -r * 0.18 * tilt, r * 0.35, r * 0.12, -0.3, 0, K.TAU); ctx.fill(); }
  ctx.restore();
}
// a woven palm-leaf basket heaped with ripe dates (x, y = bottom centre; r = half width)
function dateBasket(ctx, x, y, r, tilt = 0, heap = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt);
  const hgt = r * 1.15;
  ctx.fillStyle = K.rgba('#000000', 0.2); ctx.beginPath(); ctx.ellipse(0, 0, r * 1.05, r * 0.16, 0, 0, K.TAU); ctx.fill();
  if (heap > 0.05) {
    for (let i = 0; i < 26; i++) {
      const u = K.rnd(i, 3), v = K.rnd(i, 4), rx = (u - 0.5) * r * 1.7 * (1 - v * 0.45), ry = -hgt - v * r * 0.5 * heap;
      ctx.fillStyle = ['#8a2e16', '#a8441c', '#7a2812', '#b85a24'][i % 4];
      ctx.beginPath(); ctx.ellipse(rx, ry, r * 0.13, r * 0.18, (u - 0.5) * 1.2, 0, K.TAU); ctx.fill();
      if (i % 4 === 0) { ctx.fillStyle = K.rgba('#ffe0b0', 0.35); ctx.beginPath(); ctx.ellipse(rx - r * 0.04, ry - r * 0.06, r * 0.035, r * 0.06, 0, 0, K.TAU); ctx.fill(); }
    }
  }
  const g = ctx.createLinearGradient(-r, 0, r, 0); g.addColorStop(0, '#9a7444'); g.addColorStop(0.45, '#c49a5e'); g.addColorStop(1, '#7e5a32');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-r, -hgt); ctx.lineTo(r, -hgt); ctx.quadraticCurveTo(r * 0.96, -hgt * 0.3, r * 0.78, 0); ctx.lineTo(-r * 0.78, 0); ctx.quadraticCurveTo(-r * 0.96, -hgt * 0.3, -r, -hgt); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#5a3e1e', 0.45); ctx.lineWidth = Math.max(1, r * 0.05);
  for (let k = 1; k < 5; k++) { const yy = -hgt * k / 5, xx = K.lerp(r * 0.78, r * 0.98, k / 5); ctx.beginPath(); ctx.moveTo(-xx, yy); ctx.lineTo(xx, yy); ctx.stroke(); }
  for (let k = -3; k <= 3; k++) { ctx.beginPath(); ctx.moveTo(k * r * 0.26, -hgt); ctx.lineTo(k * r * 0.21, 0); ctx.stroke(); }
  ctx.fillStyle = '#6e4e2a'; ctx.beginPath(); ctx.roundRect(-r * 1.03, -hgt - r * 0.07, r * 2.06, r * 0.14, r * 0.07); ctx.fill();
  ctx.restore();
}

// ------------------------------------------------------------------ SET 1: the lane (the man's door at X 0)
function laneSet(ctx, cam, t, P, actors, o = {}) {
  sky(ctx, cam, t, P);
  far(ctx, cam, P);
  const list = [];
  list.push({ Y: FB - 2, f: () => facadeSprite(ctx, cam, A.houses) });
  for (const [X, h, ph] of [[-760, 640, 0], [560, 600, 1.3], [1500, 660, 2.1], [-1500, 620, 3]]) list.push({ Y: FB - 3, f: () => palm(ctx, cam, t, X, FB - 30, h, P, ph) });
  ground(ctx, cam, A.lane, FB - 4, P.grade, 0);
  for (const a of actors) list.push({ Y: a.Y, f: () => { man(ctx, cam, a, P); if (a.draw) a.draw(ctx, cam, a); } });
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  finish(ctx, cam, t, P);
  for (const f of o.flyAt || []) flyingDoves(ctx, cam, t, f, 6, o.flyY || 620);
}

// ------------------------------------------------------------------ SET 2: the mosque (palm-frond roof on palm trunks)
const COLS = { back: [-20, 260, 1000, 1280, 1560], front: [80, 1080, 1620], YB: FB + 26, YF: GY + 190 };
function mosqueSet(ctx, cam, t, P, actors, o = {}) {
  sky(ctx, cam, t, P);
  far(ctx, cam, P);
  const list = [];
  list.push({ Y: FB - 2, f: () => facadeSprite(ctx, cam, A.mwall) });
  for (const [X, h, ph] of [[-1150, 620, 0], [-1900, 680, 1.1], [-700, 560, 2.4]]) list.push({ Y: FB - 30, f: () => palm(ctx, cam, t, X, FB - 40, h, P, ph) });
  ground(ctx, cam, A.court, FB - 4, P.grade, 0);
  const roofEdge = K.proj(cam, ROOF.X0, 0, 1)[0];
  list.push({ Y: FB - 1.5, f: () => shadeBox(ctx, cam, roofEdge, 0.42) });
  list.push({ Y: FB - 1.2, f: () => { mat(ctx, cam, FB + 60, FB + 128); mat(ctx, cam, GY - 30, GY + 60); } });
  list.push({ Y: FB + 50, f: () => jar(ctx, cam, 1290, FB + 50) });
  for (const X of COLS.back) list.push({ Y: COLS.YB, f: () => trunk(ctx, cam, X, COLS.YB, P, 0.75, o.lift || 0) });
  doves(ctx, cam, t, list, -1350, 5, GY + 60);
  for (const a of actors) {
    const sh = K.clamp((a.X - ROOF.X0 + 60) / 160);
    list.push({ Y: a.Y, f: () => { man(ctx, cam, a, P, { shade: sh }); if (a.draw) a.draw(ctx, cam, a); } });
  }
  for (const X of COLS.front) list.push({ Y: COLS.YF, f: () => trunk(ctx, cam, X, COLS.YF, P, 1, o.lift || 0) });
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  dapples(ctx, cam, t, P, roofEdge);
  roof(ctx, cam, t, P, !!o.inside, o.lift || 0);
  finish(ctx, cam, t, P);
}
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
  const yTop = K.proj(cam, 0, FB, 1)[1] - (ROOF.H + 30) * cam.z;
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
  g.addColorStop(0, K.shade('#6a4a30', -0.25)); g.addColorStop(0.35 + 0.3 * (P.dir > 0 ? 1 : 0), K.shade('#8a6442', 0.06 * lit)); g.addColorStop(1, K.shade('#5a3e28', -0.2));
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
  ctx.fillStyle = K.rgba('#ffe4b0', 0.16); ctx.fillRect(x0, yt, W - x0 + 10, 4 * z);
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 40; i++) {
    const X = ROOF.X0 + 40 + K.rnd(i, 61) * 1700, x = K.proj(cam, X, 0, 1)[0]; if (x < x0 || x > W) continue;
    const y = inside ? K.lerp(Math.max(-10, yt - 900 * z), yt, K.rnd(i, 62)) : K.lerp(yt - 18 * z, yb - 8 * z, K.rnd(i, 62)), r = (2 + 4 * K.rnd(i, 63)) * z;
    ctx.fillStyle = K.rgba('#fff0c8', 0.25 + 0.2 * Math.sin(t * 0.7 + i)); ctx.beginPath(); ctx.ellipse(x, y, r * 1.8, r, 0, 0, K.TAU); ctx.fill();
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

// ------------------------------------------------------------------ SET 3: the palm grove (morning)
const LEDGE = { X: 128, Y: GY + 22, w: 190, h: 132 };   // a low mud ledge by the palm with the full baskets on it
function groveSet(ctx, cam, t, P, actors) {
  sky(ctx, cam, t, P);
  far(ctx, cam, P, true);
  const list = [];
  for (let i = 0; i < 12; i++) { const X = -1800 + i * 330 + 80 * K.rnd(i, 81), h = 520 + 140 * K.rnd(i, 82); list.push({ Y: FB - 60, f: () => palm(ctx, cam, t, X, FB - 70, h, P, i * 0.9, { dates: 2, haze: 0.35 }) }); }
  list.push({ Y: FB - 2, f: () => facadeSprite(ctx, cam, A.gwall) });
  ground(ctx, cam, A.lane, FB - 4, '#a8b070', 0.22);
  for (const [X, Y, h, ph, n] of [[-420, GY - 50, 700, 0.4, 3], [470, GY - 40, 660, 1.7, 3], [1100, GY - 60, 720, 2.6, 3], [-980, GY - 30, 690, 3.3, 3]]) list.push({ Y, f: () => palm(ctx, cam, t, X, Y, h, P, ph, { dates: n }) });
  for (const [X, Y, r] of [[-250, GY + 40, 40], [-190, GY + 60, 36], [-300, GY + 70, 38]]) list.push({ Y, f: () => { const [x, y, z] = K.proj(cam, X, Y, 1); dateBasket(ctx, x, y, r * z); } });
  list.push({ Y: LEDGE.Y, f: () => ledge(ctx, cam, t) });
  for (const a of actors) list.push({ Y: a.Y, f: () => { man(ctx, cam, a, P); if (a.draw) a.draw(ctx, cam, a); } });
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  finish(ctx, cam, t, P);
}

function ledge(ctx, cam, t) {
  const [x0, y0, z] = K.proj(cam, LEDGE.X - LEDGE.w / 2, LEDGE.Y, 1), w = LEDGE.w * z, h = LEDGE.h * z;
  ctx.save(); ctx.globalAlpha = 0.4; ctx.drawImage(K.glowSprite('#000000'), x0 - 20 * z, y0 - 12 * z, w + 40 * z, 24 * z); ctx.restore();
  const g = ctx.createLinearGradient(x0, 0, x0 + w, 0); g.addColorStop(0, '#c8a880'); g.addColorStop(1, '#a88860');
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(x0, y0 - h, w, h, 8 * z); ctx.fill();
  ctx.fillStyle = '#d8bc96'; ctx.beginPath(); ctx.roundRect(x0 - 4 * z, y0 - h - 6 * z, w + 8 * z, 16 * z, 8 * z); ctx.fill();
  ctx.strokeStyle = K.rgba('#6a4a30', 0.25); ctx.lineWidth = Math.max(1, 1.6 * z);
  for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(x0 + 4 * z, y0 - (h * k) / 4); ctx.lineTo(x0 + w - 4 * z, y0 - (h * k) / 4); ctx.stroke(); }
  dateBasket(ctx, x0 + w * 0.8, y0 - h - 4 * z, 34 * z, 0, 1);
}

// ------------------------------------------------------------------ SET 4: his room (he kneels at his chest)
const CHEST = { X: 140, Y: GY - 6, w: 210, h: 118 };
function chestDraw(ctx, cam, C, ang) {
  const { X, Y, w, h } = C, [x0, y0, z] = K.proj(cam, X - w / 2, Y, 1), W2 = w * z, H2 = h * z;
  ctx.save(); ctx.globalAlpha = 0.45; ctx.drawImage(K.glowSprite('#000000'), x0 - 20 * z, y0 - 14 * z, W2 + 40 * z, 28 * z); ctx.restore();
  const g = ctx.createLinearGradient(x0, 0, x0 + W2, 0); g.addColorStop(0, '#7a5232'); g.addColorStop(1, '#5a3a22');
  ctx.fillStyle = '#3e2818'; ctx.fillRect(x0 + 8 * z, y0 - 12 * z, 22 * z, 12 * z); ctx.fillRect(x0 + W2 - 30 * z, y0 - 12 * z, 22 * z, 12 * z);
  ctx.fillStyle = g; ctx.fillRect(x0, y0 - H2, W2, H2 - 10 * z);
  ctx.strokeStyle = K.rgba('#2a1a10', 0.45); ctx.lineWidth = Math.max(1, 2 * z);
  for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(x0, y0 - H2 + (k * (H2 - 10 * z)) / 4); ctx.lineTo(x0 + W2, y0 - H2 + (k * (H2 - 10 * z)) / 4); ctx.stroke(); }
  ctx.fillStyle = '#4a4440'; for (const u of [0.18, 0.78]) ctx.fillRect(x0 + W2 * u, y0 - H2, 12 * z, H2 - 10 * z);
  ctx.fillStyle = K.rgba('#ffe0b0', 0.12); ctx.fillRect(x0, y0 - H2, W2, 6 * z);
  const c = Math.cos(ang), sn = Math.sin(ang), oy = 36 * z, yF = y0 - H2, yB = yF - oy;
  ctx.fillStyle = '#1e120a'; ctx.fillRect(x0 + 3 * z, yB, W2 - 6 * z, oy);
  ctx.fillStyle = K.rgba('#8a5a3a', 0.6); ctx.fillRect(x0 + 10 * z, yB + oy * 0.55, W2 * 0.5, oy * 0.3);
  const yL = yB + oy * c - 2.5 * oy * sn, open = yL < yB;
  ctx.fillStyle = open ? '#4e321e' : '#8a6038';
  ctx.beginPath(); ctx.moveTo(x0 - 3 * z, yB); ctx.lineTo(x0 + W2 + 3 * z, yB); ctx.lineTo(x0 + W2 + 3 * z, yL); ctx.lineTo(x0 - 3 * z, yL); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#2a1a10', 0.4); ctx.lineWidth = Math.max(1, 1.5 * z);
  for (let k = 1; k < 3; k++) { const yy = K.lerp(yB, yL, k / 3); ctx.beginPath(); ctx.moveTo(x0, yy); ctx.lineTo(x0 + W2, yy); ctx.stroke(); }
  ctx.fillStyle = '#4a4440'; for (const u of [0.18, 0.78]) ctx.fillRect(x0 + W2 * u, Math.min(yB, yL), 12 * z, Math.abs(yL - yB));
  ctx.fillStyle = '#6a4428'; ctx.fillRect(x0 - 3 * z, yL - (open ? 10 * z : 0), W2 + 6 * z, 10 * z);
  ctx.fillStyle = '#c8a050'; ctx.fillRect(x0 + W2 / 2 - 8 * z, open ? yL - 22 * z : yF - 4 * z, 16 * z, 18 * z);
  return { top: yL, x0, x1: x0 + W2 };
}
function lidAng(t) { return 1.75 * io(t, 29.7, 30.15); }
// the window of his room: the sky and the palms of his grove hanging heavy with dates, swaying
function roomWindow(ctx, cam, t, P) {
  const R = winWorld(WIN_A), [xa, ya, z] = K.proj(cam, R.X0, R.Y0, 1), [xb, yb] = K.proj(cam, R.X1, R.Y1, 1);
  if (xb < 0 || xa > W || yb < 0 || ya > H) return;
  ctx.save(); ctx.beginPath(); ctx.rect(xa, ya, xb - xa, yb - ya); ctx.clip();
  const g = ctx.createLinearGradient(0, ya, 0, yb); g.addColorStop(0, '#9fcbec'); g.addColorStop(1, '#fbe6bf'); ctx.fillStyle = g; ctx.fillRect(xa, ya, xb - xa, yb - ya);
  K.glow(ctx, xa + (xb - xa) * 0.2, ya + (yb - ya) * 0.15, 120 * z, '#fff2cc', 0.5);
  const camW = cm(0, z * 0.45, 0);
  const ox = (xa + xb) / 2, oy = yb + 0.45 * (yb - ya);
  ctx.translate(ox - camW.cx, oy);
  for (const [X, h, ph] of [[-90, 330, 0.3], [70, 370, 1.4]]) palm(ctx, camW, t, X, 0, h, P, ph, { dates: 3 });
  ctx.restore();
  ctx.strokeStyle = '#3a2818'; ctx.lineWidth = 6 * z; ctx.beginPath(); ctx.moveTo((xa + xb) / 2, ya); ctx.lineTo((xa + xb) / 2, yb); ctx.moveTo(xa, (ya + yb) / 2); ctx.lineTo(xb, (ya + yb) / 2); ctx.stroke();
}
function roomSet(ctx, cam, t, P) {
  const [wx, wy, z] = K.proj(cam, -950, FB - 1296, 1);
  ctx.drawImage(A.room, wx, wy, 1900 * z, 1300 * z);
  roomWindow(ctx, cam, t, P);
  const yb = K.proj(cam, 0, FB, 1)[1];
  const fg = ctx.createLinearGradient(0, yb, 0, H); fg.addColorStop(0, '#9a7a56'); fg.addColorStop(1, '#6a5038');
  ctx.fillStyle = fg; ctx.fillRect(0, yb, W, H - yb);
  {
    const [m0x, m0y] = K.proj(cam, -560, GY - 40, 1), [m1x, m1y] = K.proj(cam, 560, GY + 120, 1);
    ctx.fillStyle = '#b8955e'; ctx.beginPath(); ctx.moveTo(m0x + 30 * z, m0y); ctx.lineTo(m1x + 30 * z, m0y); ctx.lineTo(m1x, m1y); ctx.lineTo(m0x, m1y); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = K.rgba('#7a5a34', 0.5); ctx.lineWidth = Math.max(1, 2 * z);
    for (let k = 1; k < 9; k++) { const yy = K.lerp(m0y, m1y, k / 9); ctx.beginPath(); ctx.moveTo(m0x + 30 * z * (1 - k / 9), yy); ctx.lineTo(m1x + 30 * z * (1 - k / 9), yy); ctx.stroke(); }
    ctx.strokeStyle = '#2f4a7a'; ctx.lineWidth = Math.max(1, 5 * z); ctx.strokeRect(m0x + 10 * z, m0y + 8 * z, m1x - m0x, m1y - m0y - 16 * z);
  }
  const ao = ctx.createLinearGradient(0, yb - 4, 0, yb + 40 * z); ao.addColorStop(0, K.rgba('#1a0e06', 0.5)); ao.addColorStop(1, K.rgba('#1a0e06', 0));
  ctx.fillStyle = ao; ctx.fillRect(0, yb - 4, W, 44 * z + 4);
  const R = winWorld(WIN_A), [bx, by] = K.proj(cam, (R.X0 + R.X1) / 2, (R.Y0 + R.Y1) / 2, 1), [fx, fy] = K.proj(cam, -120, GY + 60, 1);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const bg = ctx.createLinearGradient(bx, by, fx, fy); bg.addColorStop(0, 'rgba(255,236,190,0.22)'); bg.addColorStop(1, 'rgba(255,220,160,0.05)');
  ctx.fillStyle = bg; ctx.beginPath(); ctx.moveTo(bx - 60 * z, by); ctx.lineTo(bx + 60 * z, by); ctx.lineTo(fx + 130 * z, fy); ctx.lineTo(fx - 120 * z, fy); ctx.closePath(); ctx.fill();
  ctx.restore();
  K.glow(ctx, fx, fy - 10 * z, 170 * z, '#ffdca0', 0.22, 'lighter', 0.35);
  const a = aRoom(t);
  const list = [{ Y: CHEST.Y, f: () => chestDraw(ctx, cam, CHEST, lidAng(t)) }, { Y: a.Y, f: () => { man(ctx, cam, a, P, { dir: 1, rimA: 0.75, noShadow: true }); roomHands(ctx, t, a); } }];
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  K.motes(ctx, t, { n: 30, x0: Math.min(bx, fx) - 80 * z, x1: Math.max(bx, fx) + 120 * z, y0: by, y1: fy, col: '#fff0c8', a: 0.5, r: [1, 2.6], rise: 6, seed: 43 });
  grade(ctx, P);
  return a;
}
// he kneels at the chest: opens it, takes out the pouch, pours a few dinars into his palm, closes his fist on them and
// holds them to his chest; looks at them again (the few coins); then lifts his head to the window
const TC = [31.55, 31.75, 31.95, 32.15];            // the four dinars land in his palm
function aRoom(t) {
  const a = { who: 'A', X: -30, Y: GY + 6, facing: 1, look: LK.A, sc: 1 };
  const lid = pulse(t, 29.45, 29.7, 30.0, 30.2);
  const reach = pulse(t, 30.1, 30.35, 30.45, 30.7);
  const untie = pulse(t, 30.7, 30.9, 31.0, 31.2);
  const pour = io(t, 31.25, 31.45) * (1 - io(t, 32.3, 32.6));
  const hold = io(t, 32.45, 32.85);
  const peek = pulse(t, 33.0, 33.25, 33.55, 33.8);
  const up = io(t, 33.85, 34.6);
  let hn = [0.13, -0.24], hf = [0.1, -0.22];
  hn = mixP(hn, [0.34, -0.44], lid);
  hn = mixP(hn, [0.36, -0.38], reach);
  if (t > 30.5) hn = mixP(hn, [0.22, -0.48], io(t, 30.5, 30.8));
  hf = mixP(hf, [0.24, -0.47], untie);
  hn = mixP(hn, [0.27, -0.52], pour);
  hf = mixP(hf, [0.3, -0.38], pour);
  hn = mixP(hn, [0.08, -0.43], hold); hf = mixP(hf, [0.1, -0.4], hold);
  hf = mixP(hf, [0.2, -0.36], peek);
  const lean = 0.06 + 0.16 * Math.max(lid, reach) + 0.05 * pour + 0.05 * hold * (1 - up) + 0.04 * peek;
  const head = 0.1 + 0.12 * pour + 0.06 * reach + 0.1 * hold * (1 - up) + 0.08 * peek - 0.42 * up + breathe(t);
  a.pose = K.kneelPose({ lean: lean - 0.05 * up, hands: [hf, hn], headTilt: head });
  return a;
}
function roomHands(ctx, t, a) {
  const s = a.s, hn = handScr(a, 1), hf = handScr(a, 0);
  if (t < 30.35) return;
  const pour = io(t, 31.25, 31.45) * (1 - io(t, 32.3, 32.6));
  const open = io(t, 30.95, 31.2) * (1 - io(t, 32.3, 32.5));
  const full = 1 - 0.55 * K.prog(t, 31.4, 32.2);
  const rot = 1.2 * pour;
  pouch(ctx, hn[0] + s * 0.015, hn[1] + s * 0.03, s, { open, tilt: rot, glint: open * 0.6, t, full });
  const mouth = pouchMouth(hn[0] + s * 0.015, hn[1] + s * 0.03, s, rot, full);
  const palmP = [hf[0], hf[1] - s * 0.02];
  const fist = io(t, 32.45, 32.75) * (1 - pulse(t, 33.0, 33.2, 33.6, 33.8));
  for (let k = 0; k < TC.length; k++) {
    const tl = TC[k], t0 = tl - 0.2;
    if (t < t0) continue;
    if (t < tl) { const u = K.prog(t, t0, tl), p = mixP(mouth, palmP, u); coin(ctx, p[0], p[1] - Math.sin(Math.PI * u) * s * 0.02, s * 0.016, 0.6, 0.8); continue; }
    if (fist > 0.9) continue;
    const px = hf[0] + (k % 2 - 0.5) * s * 0.022, py = hf[1] - s * 0.019 - Math.floor(k / 2) * s * 0.012;
    ctx.save(); ctx.globalAlpha = 1 - fist; coin(ctx, px, py, s * 0.019, 0.62, 0.5 + 0.5 * Math.sin(t * 6 + k)); ctx.restore();
  }
  if (t > TC[0] && fist < 0.6) sparkle(ctx, hf[0] + s * 0.01, hf[1] - s * 0.03, s * 0.035, 0.7 * (1 - fist) * (0.5 + 0.5 * Math.sin(t * 7.3)));
}

// ------------------------------------------------------------------ SET 5: the night room of another house (lamp light)
const CN = { X: -290, Y: GY + 20 };                 // the old man, propped on cushions, facing right
const D1P = { X: 0, Y: GY + 100 }, D2P = { X: 150, Y: GY + 10 };
const LAMP = { X: -130, Y: GY + 140 };
const CHN = { X: 300, Y: FB + 28, w: 220, h: 120 };
const EP = { X: 340, Y: FB + 8 };                   // the heir kneels behind the chest (it hides his knees)
function cOld(t) {
  const a = { who: 'C', X: CN.X, Y: CN.Y, facing: 1, look: LK.C, sc: 1 };
  const p1 = io(t, 42.75, 43.35), p2 = io(t, 44.55, 45.05), down = io(t, 46.4, 47.2);
  const trem = 0.004 * Math.sin(t * 21) + 0.003 * Math.sin(t * 13.7);
  let hn = [0.17, -0.16];
  hn = mixP(hn, [0.3, -0.36], p1); hn = mixP(hn, [0.29, -0.47], p2); hn = mixP(hn, [0.17, -0.16], down);
  hn = [hn[0], hn[1] + trem * Math.max(p1, p2) * (1 - down)];
  a.pose = K.sitPose({ lean: -0.2 + 0.008 * Math.sin(t * 1.5) + 0.04 * Math.max(p1, p2) * (1 - down), hands: [[0.15, -0.15], hn], headTilt: 0.1 - 0.06 * p1 * (1 - down) + 0.01 * Math.sin(t * 1.5) });
  return a;
}
function dMan(t, P0, look, t0) {
  const a = { who: look === LK.D1 ? 'D1' : 'D2', X: P0.X, Y: P0.Y, facing: -1, look, sc: 1 };
  const att = pulse(t, t0, t0 + 0.4, t0 + 0.9, t0 + 1.4), nod = pulse(t, t0 + 0.9, t0 + 1.2, t0 + 1.3, t0 + 1.7);
  a.pose = K.sitPose({ lean: 0.08, hands: [[0.15, -0.16], [0.18, -0.17]], headTilt: 0.16 - 0.14 * att + 0.1 * nod + breathe(t, P0.X) });
  return a;
}
function eHeir(t) {
  const a = { who: 'E', X: EP.X, Y: EP.Y, facing: -1, look: LK.E, sc: 1 };
  const lay = io(t, 47.6, 48.15);
  a.pose = K.kneelPose({ lean: 0.04 + 0.08 * lay, hands: [[0.11, -0.2], mixP([0.13, -0.19], [0.17, -0.35], lay)], headTilt: 0.14 + 0.04 * lay + breathe(t, 2) });
  return a;
}
function cushions(ctx, cam) {
  const [x, y, z] = K.proj(cam, CN.X - 0.13 * MH, CN.Y - 6, 1), s = MH * z;
  ctx.fillStyle = '#6e2a26'; ctx.beginPath(); ctx.roundRect(x - 0.1 * s, y - 0.44 * s, 0.17 * s, 0.44 * s, 0.06 * s); ctx.fill();
  ctx.strokeStyle = K.rgba('#d8a85a', 0.6); ctx.lineWidth = Math.max(1, 0.006 * s); ctx.beginPath(); ctx.roundRect(x - 0.085 * s, y - 0.42 * s, 0.14 * s, 0.4 * s, 0.05 * s); ctx.stroke();
  ctx.fillStyle = '#8a6a34'; ctx.beginPath(); ctx.roundRect(x - 0.02 * s, y - 0.3 * s, 0.13 * s, 0.3 * s, 0.05 * s); ctx.fill();
}
// the old man's blanket over his legs (wool, striped), drawn on top of the sitting figure
function blanket(ctx, a) {
  const P = (lx, ly) => locScr(a, [lx, ly]);
  const pts = [P(-0.07, -0.02), P(-0.05, -0.15), P(0.08, -0.17), P(0.2, -0.15), P(0.3, -0.1), P(0.34, -0.02), P(0.33, 0.004), P(-0.08, 0.004)];
  ctx.fillStyle = '#6a4a32'; ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.clip();
  ctx.strokeStyle = K.rgba('#e8d6b0', 0.7); ctx.lineWidth = Math.max(1, a.s * 0.008);
  for (const u of [0.06, 0.15, 0.24]) { const p = P(u, -0.2), q = P(u + 0.03, 0.01); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
  ctx.restore();
}
function lampAt(ctx, cam, t) {
  const [lx, ly, z] = K.proj(cam, LAMP.X, LAMP.Y, 1), fl = 0.9 + 0.06 * Math.sin(t * 9) + 0.04 * Math.sin(t * 15 + 1);
  ctx.fillStyle = '#8a5030'; ctx.beginPath(); ctx.ellipse(lx, ly - 8 * z, 30 * z, 12 * z, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#a8643a'; ctx.beginPath(); ctx.ellipse(lx, ly - 13 * z, 26 * z, 9 * z, 0, 0, K.TAU); ctx.fill();
  ctx.beginPath(); ctx.moveTo(lx + 18 * z, ly - 16 * z); ctx.lineTo(lx + 40 * z, ly - 22 * z); ctx.lineTo(lx + 24 * z, ly - 8 * z); ctx.fill();
  ctx.fillStyle = '#3a2010'; ctx.beginPath(); ctx.ellipse(lx - 4 * z, ly - 16 * z, 7 * z, 3 * z, 0, 0, K.TAU); ctx.fill();
  const fx = lx + 38 * z, fy = ly - 36 * z + Math.sin(t * 11) * 1.2 * z;
  ctx.save(); ctx.fillStyle = '#fff0b8'; ctx.beginPath(); ctx.ellipse(fx, fy, 5 * z, 14 * z * fl, Math.sin(t * 7) * 0.12, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#ffb040'; ctx.beginPath(); ctx.ellipse(fx, fy + 6 * z, 3 * z, 6 * z, 0, 0, K.TAU); ctx.fill(); ctx.restore();
  return [fx, fy, fl];
}
function nightSet(ctx, cam, t) {
  const z = cam.z;
  const [wx, wy] = K.proj(cam, -950, FB - 1296, 1);
  ctx.drawImage(A.roomN, wx, wy, 1900 * z, 1300 * z);
  const yb = K.proj(cam, 0, FB, 1)[1];
  const fg = ctx.createLinearGradient(0, yb, 0, H); fg.addColorStop(0, '#8a6c4c'); fg.addColorStop(1, '#5a4430');
  ctx.fillStyle = fg; ctx.fillRect(0, yb, W, H - yb);
  {
    const [m0x, m0y] = K.proj(cam, -460, GY - 60, 1), [m1x, m1y] = K.proj(cam, 420, GY + 170, 1);
    ctx.fillStyle = '#7a2e26'; ctx.beginPath(); ctx.moveTo(m0x + 40 * z, m0y); ctx.lineTo(m1x + 40 * z, m0y); ctx.lineTo(m1x, m1y); ctx.lineTo(m0x, m1y); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = K.rgba('#d8a85a', 0.55); ctx.lineWidth = Math.max(1, 5 * z); ctx.strokeRect(m0x + 22 * z, m0y + 10 * z, m1x - m0x - 4 * z, m1y - m0y - 20 * z);
    ctx.strokeStyle = K.rgba('#2a1a40', 0.4); ctx.lineWidth = Math.max(1, 2 * z);
    for (let k = 1; k < 6; k++) { const yy = K.lerp(m0y, m1y, k / 6); ctx.beginPath(); ctx.moveTo(m0x + 40 * z * (1 - k / 6) + 30 * z, yy); ctx.lineTo(m1x + 40 * z * (1 - k / 6) - 30 * z, yy); ctx.stroke(); }
  }
  const ao = ctx.createLinearGradient(0, yb - 4, 0, yb + 40 * z); ao.addColorStop(0, K.rgba('#0a0606', 0.55)); ao.addColorStop(1, K.rgba('#0a0606', 0));
  ctx.fillStyle = ao; ctx.fillRect(0, yb - 4, W, 44 * z + 4);
  const c = cOld(t), d1 = dMan(t, D1P, LK.D1, 43.0), d2 = dMan(t, D2P, LK.D2, 44.8), e = eHeir(t);
  const lampScrX = K.proj(cam, LAMP.X, 0, 1)[0];
  const L = (a) => lightN(Math.sign(lampScrX - K.proj(cam, a.X, 0, 1)[0]) || 1);
  let flame = null;
  const list = [
    { Y: e.Y, f: () => man(ctx, cam, e, null, { L: L(e), noShadow: true }) },
    { Y: CHN.Y, f: () => {
      const ci = chestDraw(ctx, cam, CHN, 0);
      // his hand rests on the lid: the part of him above the chest's front edge is drawn again over it
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, ci.top + 2 * cam.z); ctx.clip(); man(ctx, cam, e, null, { L: L(e), noShadow: true }); ctx.restore();
    } },
    { Y: CN.Y - 8, f: () => cushions(ctx, cam) },
    { Y: c.Y, f: () => { man(ctx, cam, c, null, { L: L(c), noShadow: true }); blanket(ctx, c); } },
    { Y: d1.Y, f: () => man(ctx, cam, d1, null, { L: L(d1), noShadow: true }) },
    { Y: d2.Y, f: () => man(ctx, cam, d2, null, { L: L(d2), noShadow: true }) },
    { Y: LAMP.Y, f: () => { flame = lampAt(ctx, cam, t); } },
  ];
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  // the room is lit by the lamp alone: everything darkens away from its flame
  const [fx, fy, fl] = flame;
  ctx.save(); ctx.globalCompositeOperation = 'multiply';
  const R = 1150 * z * (0.98 + 0.02 * fl);
  const g = ctx.createRadialGradient(fx, fy, 10 * z, fx, fy, R);
  g.addColorStop(0, '#fff6e6'); g.addColorStop(0.2, '#f0cfa0'); g.addColorStop(0.48, '#7a6278'); g.addColorStop(1, '#161830');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
  // the window: night sky, a few stars, a thin crescent; a faint cool beam
  const Wn = winWorld(WIN_N), [xa, ya] = K.proj(cam, Wn.X0, Wn.Y0, 1), [xb, yb2] = K.proj(cam, Wn.X1, Wn.Y1, 1);
  if (xb > 0 && xa < W) {
    ctx.save(); ctx.beginPath(); ctx.rect(xa, ya, xb - xa, yb2 - ya); ctx.clip();
    const sg = ctx.createLinearGradient(0, ya, 0, yb2); sg.addColorStop(0, '#0c1230'); sg.addColorStop(1, '#283866'); ctx.fillStyle = sg; ctx.fillRect(xa, ya, xb - xa, yb2 - ya);
    for (let i = 0; i < 9; i++) { ctx.fillStyle = K.rgba('#fff6e2', 0.5 + 0.4 * Math.sin(t * 2 + i * 1.7)); ctx.beginPath(); ctx.arc(K.lerp(xa, xb, K.rnd(i, 5)), K.lerp(ya, yb2, K.rnd(i, 6) * 0.8), 1.6 * z, 0, K.TAU); ctx.fill(); }
    K.moon(ctx, K.lerp(xa, xb, 0.62), K.lerp(ya, yb2, 0.32), 12 * z, 0.95, { phase: 0.18, side: 1 });
    ctx.restore();
    ctx.strokeStyle = '#1a120c'; ctx.lineWidth = 6 * z; ctx.beginPath(); ctx.moveTo((xa + xb) / 2, ya); ctx.lineTo((xa + xb) / 2, yb2); ctx.stroke();
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const [gx, gy] = K.proj(cam, Wn.X1 + 260, GY - 20, 1);
    const bg = ctx.createLinearGradient(xa, ya, gx, gy); bg.addColorStop(0, 'rgba(140,160,230,0.12)'); bg.addColorStop(1, 'rgba(140,160,230,0)');
    ctx.fillStyle = bg; ctx.beginPath(); ctx.moveTo(xa, yb2); ctx.lineTo(xb, ya); ctx.lineTo(gx + 160 * z, gy); ctx.lineTo(gx - 120 * z, gy); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  K.glow(ctx, fx, fy, 320 * z, '#ffb860', 0.32, 'lighter');
  K.glow(ctx, fx, fy, 70 * z, '#fff0c0', 0.5, 'lighter');
  K.motes(ctx, t, { n: 22, x0: fx - 400 * z, x1: fx + 400 * z, y0: fy - 700 * z, y1: fy + 60 * z, col: '#ffd9a0', a: 0.35, r: [1, 2.4], rise: 5, seed: 51 });
  return { c, d1, d2, e };
}

// ------------------------------------------------------------------ the actors of the day scenes
const walk = (a, dist, lean = 0.05) => { a.pose = K.walkPose(dist / MH, { lean, stride: 0.5 }); return a; };
// he steps out of his door and walks along the lane (to the right)
function aOut(t) {
  const a = { who: 'A', X: 40, Y: GY + 8, facing: 1, look: LK.A, sc: 1 };
  if (t < 13.0) {
    const u = io(t, 12.4, 13.0);
    a.X = K.lerp(DOOR.X, 40, u); a.Y = K.lerp(FB + 4, GY + 8, u); a.sc = K.lerp(0.9, 1, u); a.alpha = K.clamp(u * 3);
    return walk(a, (t - 12.4) * 110, 0.04);
  }
  a.X = 40 + (t - 13.0) * 125;
  return walk(a, 66 + (t - 13.0) * 125, 0.05);
}
// he comes across the mosque court into the shade and stops; his question; he listens, a hand on his chest
const VX = 130;
function aMosque(t) {
  const a = { who: 'A', X: VX, Y: GY + 4, facing: 1, look: LK.A, sc: 1 };
  if (t < 18.4) { a.X = K.lerp(-250, VX, K.prog(t, 15.6, 18.4)); return walk(a, a.X + 250, 0.05); }
  const ask = io(t, 19.3, 19.8) * (1 - io(t, 23.4, 23.9));
  const listen = io(t, 24.35, 24.95);
  let hn = mixP(REST[1], [0.27, -0.69], ask); hn = mixP(hn, [0.065, -0.66], listen);
  const hf = mixP(REST[0], [0.13, -0.57], ask * 0.7);
  a.pose = K.standPose({ lean: 0.02 + 0.03 * ask + 0.05 * listen, hands: [hf, hn], headTilt: -0.05 * ask + 0.14 * listen + breathe(t) });
  return a;
}
// the grove: bent over the stack of baskets, he lifts the top one onto his head and strides off
function aGrove(t) {
  const a = { who: 'A', X: 0, Y: GY + 10, facing: 1, look: LK.A, sc: 1 };
  const lift = io(t, 26.55, 27.25);
  if (t < 27.55) {
    const hn = mixP([0.33, -0.48], [0.07, -1.06], lift), hf = mixP([0.3, -0.47], [0.0, -1.05], lift);
    a.pose = K.standPose({ lean: 0.48 * (1 - lift) + 0.02, hands: [hf, hn], headTilt: 0.16 * (1 - lift) + breathe(t) });
  } else {
    a.X = (t - 27.55) * 135; walk(a, a.X, 0.04);
    a.pose.hands[1] = [0.07 + 0.005 * Math.sin(t * 7), -1.06];
  }
  a.draw = (ctx, cam, m) => {
    // the basket: held by its rim on the ledge, then carried on his head (the near hand steadies it)
    const hn = handScr(m, 1), hf = handScr(m, 0), mid = t < 27.55 ? mixP(hn, hf, 0.5) : [hn[0] - m.facing * 0.05 * m.s, hn[1]];
    const r = 0.1 * m.s, off = K.lerp(1.0, 0.5, lift) * r * 1.15;
    dateBasket(ctx, mid[0] - m.facing * 0.03 * lift * m.s, mid[1] + off, r, 0, 1);
  };
  return a;
}
// the end: he steps out of his door with the pouch, goes to the poor man by the bench and pours the dinars into his hands
const AX = 130, BX = 360;
const TG = [53.6, 53.85, 54.1, 54.35, 54.6];        // the five dinars land in the poor man's hands
function bothFinal(t) {
  const a = { who: 'A', X: AX, Y: GY + 6, facing: 1, look: LK.A, sc: 1 };
  const b = { who: 'B', X: BX, Y: GY + 14, facing: -1, look: LK.B, sc: 1, patch: true };
  // --- the man
  let aState = 'stand';
  if (t < 50.5) { a.alpha = 0; a.pose = K.standPose({}); aState = 'hidden'; }
  else if (t < 51.3) { const u = io(t, 50.5, 51.3); a.X = K.lerp(DOOR.X, 40, u); a.Y = K.lerp(FB + 4, GY + 6, u); a.sc = K.lerp(0.9, 1, u); a.alpha = K.clamp(u * 3); walk(a, (t - 50.5) * 100, 0.04); a.pose.hands[1] = HOLD; aState = 'walk'; }
  else if (t < 52.3) { a.X = K.lerp(40, AX, io(t, 51.3, 52.3) * 0.3 + K.prog(t, 51.3, 52.3) * 0.7); walk(a, 80 + (a.X - 40), 0.04); a.pose.hands[1] = HOLD; aState = 'walk'; }
  else if (t < 63.0) {
    const give = io(t, 53.0, 53.3) * (1 - io(t, 54.85, 55.2));
    const chest = io(t, 55.6, 56.2) * (1 - io(t, 58.4, 59.0));
    const hn = mixP(HOLD, [0.34, -0.6], give);
    const hf = mixP(REST[0], [0.06, -0.62], chest);
    a.pose = K.standPose({ lean: 0.03 + 0.06 * give, hands: [hf, hn], headTilt: 0.08 * give + 0.08 * chest + breathe(t) });
  } else {
    a.facing = turn(t, 63.0, 1, -1, 0.35);
    if (t < 63.35) a.pose = K.standPose({ hands: [REST[0], HOLD] });
    else { const u = io(t, 63.35, 64.8); a.X = K.lerp(AX, DOOR.X, u); a.Y = K.lerp(GY + 6, FB + 4, u); a.sc = K.lerp(1, 0.9, u); a.alpha = 1 - K.clamp((u - 0.6) / 0.4); walk(a, (t - 63.35) * 100, 0.04); a.pose.hands[1] = HOLD; }
  }
  const pourA = io(t, 53.3, 53.45) * (1 - io(t, 54.8, 55.0));
  const openA = io(t, 53.0, 53.3) * (1 - io(t, 54.9, 55.2));
  const fullA = 1 - 0.6 * K.prog(t, 53.5, 54.6);
  a.draw = (ctx, cam, m) => {
    if (aState === 'hidden') return;
    const h = handScr(m, 1);
    ctx.save(); ctx.globalAlpha = m.alpha ?? 1;
    pouch(ctx, h[0] + m.facing * m.s * 0.012, h[1] + m.s * 0.03, m.s, { open: openA, tilt: m.facing * 1.15 * pourA, glint: openA * 0.8, t, full: fullA });
    ctx.restore();
  };
  // --- the poor man (waits by the bench; cups his hands; draws them to his chest, bows his head; goes his way)
  const look = io(t, 50.8, 51.4);
  const cup = io(t, 52.9, 53.35) * (1 - io(t, 55.6, 56.1));
  const chest = io(t, 55.6, 56.1);
  const bow = io(t, 55.8, 56.4) * (1 - io(t, 57.2, 57.8));
  if (t < 58.0) {
    let hn = mixP(REST[1], [0.3, -0.53], cup), hf = mixP(REST[0], [0.27, -0.52], cup);
    hn = mixP(hn, [0.08, -0.62], chest); hf = mixP(hf, [0.06, -0.6], chest);
    b.pose = K.standPose({ lean: 0.03 + 0.08 * cup + 0.07 * bow, hands: [hf, hn], headTilt: 0.12 - 0.06 * look + 0.08 * cup + 0.16 * bow + breathe(t, 1) });
  } else {
    b.facing = turn(t, 58.0, -1, 1, 0.35);
    if (t < 58.4) b.pose = K.standPose({ hands: [[0.06, -0.6], [0.08, -0.62]], headTilt: 0.1 });
    else { b.X = BX + (t - 58.4) * 100; walk(b, (t - 58.4) * 100, 0.05); b.pose.hands = [[0.06, -0.6], [0.08, -0.62]]; }
  }
  b.draw = (ctx, cam, m) => {
    const p0 = handScr(m, 0), p1 = handScr(m, 1), palmP = [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2 - m.s * 0.02];
    // the falling dinars (from the pouch mouth of the man, drawn first: his screen position is known)
    if (a.sx != null && aState !== 'hidden') {
      const h = handScr(a, 1), rot = a.facing * 1.15 * pourA, px = h[0] + a.facing * a.s * 0.012, py = h[1] + a.s * 0.03;
      const mouth = pouchMouth(px, py, a.s, rot, fullA);
      for (let k = 0; k < TG.length; k++) {
        const tl = TG[k], t0 = tl - 0.22;
        if (t < t0) continue;
        if (t < tl) { const u = K.prog(t, t0, tl), p = mixP(mouth, palmP, u); coin(ctx, p[0], p[1] - Math.sin(Math.PI * u) * m.s * 0.02, m.s * 0.016, 0.6, 0.8); continue; }
        if (chest > 0.6) continue;
        const cx = palmP[0] + ((k % 3) - 1) * m.s * 0.02, cy = palmP[1] - Math.floor(k / 3) * m.s * 0.012;
        coin(ctx, cx, cy, m.s * 0.018, 0.62, 0.5 + 0.5 * Math.sin(t * 6 + k));
      }
      if (t > TG[0] && chest < 0.5) sparkle(ctx, palmP[0], palmP[1] - m.s * 0.02, m.s * 0.04, 0.8 * (1 - chest * 2) * (0.5 + 0.5 * Math.sin(t * 7.3)));
    }
  };
  return [a, b];
}

// ------------------------------------------------------------------ the shots
const anchorAbove = (a, dy = 30) => (a && a.s ? [a.sx, Math.max(330, a.sy - a.s * 1.06 - dy)] : null);
const TOPC = [W / 2, 400];
const A2AT = [W / 2, 820];                         // in the room the caption sits under the window
// cover: the lane at his door, warm light: he pours the dinars into the cupped hands of the poor man
function S0(ctx, t) {
  const ts = 53.32 + 0.33 * t;
  const cam = cl(252 + 3 * t, 1.74 + 0.01 * t, 1905);
  laneSet(ctx, cam, ts, todAt(ts), bothFinal(ts));
}
// morning over the town (the narrator's line): the camera cranes down to the lane and his door
function S1(ctx, t) {
  const u = K.prog(t, 6.2, 12.8);
  const cam = cl(K.lerp(-420, 40, io(t, 6.2, 12.8)), K.lerp(0.7, 0.95, u), K.lerp(1800, 1660, io(t, 6.2, 12.8)));
  const P = todAt(t);
  laneSet(ctx, cam, t, P, [], { flyAt: [7.0], flyY: 760 });
  soft(ctx, 0.3, (c) => palm(c, cam, t, cam.x - 470 / cam.z, GY + 520, 1250, P, 0.7));
  ANCH.nar = TOPC;
}
// he steps out of his door and walks along the lane (tracking)
function S2(ctx, t) {
  const a = aOut(t);
  const cam = cl(kf(t, [[12.1, 90], [13.2, 150], [15.9, 470]]), kf(t, [[12.1, 1.18], [15.9, 1.24]]), 1730);
  laneSet(ctx, cam, t, todAt(t), [a]);
  ANCH.came = TOPC;
}
// he comes across the court into the shade of the roof and stops
function S3(ctx, t) {
  const cam = cl(kf(t, [[15.3, -170], [18.6, 150]]), kf(t, [[15.3, 1.08], [19.0, 1.3]]), kf(t, [[15.3, 1690], [19.0, 1740]]));
  mosqueSet(ctx, cam, t, todAt(t), [aMosque(t)]);
  ANCH.came = TOPC;
}
// medium: his question (the caption above him: he is the speaker)
function S4(ctx, t) {
  const cam = cl(kf(t, [[19.0, 168], [24.2, 180]]), kf(t, [[19.0, 2.15], [24.2, 2.3]]), kf(t, [[19.0, 1880], [24.2, 1895]]));
  const a = aMosque(t);
  mosqueSet(ctx, cam, t, todAt(t), [a], { inside: true, lift: 30 });
  ANCH.ask = anchorAbove(a, 40);
}
// close: he listens, a hand on his chest (the answer is the caption at the top; the speaker is never shown)
function S5(ctx, t) {
  const cam = cl(kf(t, [[24.2, VX + 10], [26.2, VX + 16]]), kf(t, [[24.2, 3.15], [26.2, 3.3]]), kf(t, [[24.2, 2010], [26.2, 2025]]));
  mosqueSet(ctx, cam, t, todAt(t), [aMosque(t)], { inside: true, lift: 60 });
  ANCH.a1 = TOPC;
}
// healthy: the palm grove; he lifts a full basket of dates onto his head and strides off
function S6(ctx, t) {
  const cam = cl(kf(t, [[25.7, 20], [27.4, 60], [29.7, 300]]), kf(t, [[25.7, 1.5], [29.7, 1.32]]), kf(t, [[25.7, 1790], [29.7, 1760]]));
  groveSet(ctx, cam, t, todAt(t), [aGrove(t)]);
  ANCH.a1 = TOPC;
}
// his room: he opens the chest and takes out the pouch
function S7a(ctx, t) {
  const cam = cl(kf(t, [[29.1, 66], [31.2, 84]]), kf(t, [[29.1, 1.6], [31.2, 1.76]]), kf(t, [[29.1, 1740], [31.2, 1752]]));
  roomSet(ctx, cam, t, todAt(t));
  ANCH.a2 = A2AT;
}
// close: a few dinars in his palm; his fist closes on them, held to his chest; he looks at them again
function S7b(ctx, t) {
  const cam = cl(kf(t, [[31.2, 50], [34.0, 40]]), kf(t, [[31.2, 3.1], [34.0, 3.3]]), kf(t, [[31.2, 1690], [34.0, 1720]]));
  roomSet(ctx, cam, t, todAt(t));
  ANCH.a2 = A2AT;
}
// he lifts his head to the window: the palms of his grove hanging heavy with dates (the camera tilts up)
function S7c(ctx, t) {
  const cam = cl(kf(t, [[33.75, 75], [37.0, 95]]), kf(t, [[33.75, 1.85], [37.0, 1.95]]), kf(t, [[33.75, 1880], [37.0, 2000]]));
  roomSet(ctx, cam, t, todAt(t));
  ANCH.a2 = A2AT;
}
// night, another house: an old man propped on cushions, the lamp, two men before him, the closed chest
function S8(ctx, t) {
  const cam = cl(kf(t, [[36.2, 40], [42.4, 20]]), kf(t, [[36.2, 1.18], [42.4, 1.3]]), kf(t, [[36.2, 1560], [42.4, 1620]]));
  nightSet(ctx, cam, t);
  ANCH.a3 = TOPC;
}
// medium: his weak hand points to one man, then to the other
function S9(ctx, t) {
  const cam = cl(kf(t, [[42.4, -80], [47.0, -60]]), kf(t, [[42.4, 1.5], [47.0, 1.58]]), kf(t, [[42.4, 1640], [47.0, 1650]]));
  nightSet(ctx, cam, t);
  ANCH.a4 = TOPC;
}
// close: the chest; the younger man's hand rests on its lid
function S10(ctx, t) {
  const cam = cl(kf(t, [[46.8, CHN.X + 40], [50.4, CHN.X + 52]]), kf(t, [[46.8, 2.75], [50.4, 2.95]]), kf(t, [[46.8, 1580], [50.4, 1600]]), CHN.Y);
  nightSet(ctx, cam, t);
  ANCH.a5 = TOPC;
}
// day again: he steps out of his door with the pouch; the poor man waits by the bench
function S11a(ctx, t) {
  const cam = cl(kf(t, [[49.7, 110], [53.0, 236]]), kf(t, [[49.7, 1.22], [53.0, 1.42]]), kf(t, [[49.7, 1760], [53.0, 1800]]));
  laneSet(ctx, cam, t, todAt(t), bothFinal(t));
}
// close: the dinars pour from the pouch into his cupped hands
function S11b(ctx, t) {
  const cam = cl(kf(t, [[53.0, 246], [55.6, 252]]), kf(t, [[53.0, 2.5], [55.6, 2.64]]), kf(t, [[53.0, 1995], [55.6, 2005]]));
  laneSet(ctx, cam, t, todAt(t), bothFinal(t));
}
// medium: he draws them to his chest and bows his head; the man's hand on his own chest
function S11c(ctx, t) {
  const cam = cl(kf(t, [[55.6, 238], [57.8, 232]]), kf(t, [[55.6, 1.9], [57.8, 1.98]]), kf(t, [[55.6, 1900], [57.8, 1905]]));
  laneSet(ctx, cam, t, todAt(t), bothFinal(t));
}
// wide, warm light: the poor man goes his way; the man goes back in; doves; the hadith pages come over it
function S11d(ctx, t) {
  const u = K.ease.outCubic(K.prog(t, 57.5, 75.2));
  const cam = cl(K.lerp(250, 600, u), K.lerp(1.5, 0.9, u), K.lerp(1850, 1770, u));
  laneSet(ctx, cam, t, todAt(t), bothFinal(t), { flyAt: [59.6, 65.4, 69.6], flyY: 700 });
}
// [start, shot, transition length, kind] kind 'dip' = through darkness (another place and time)
const SHOTS = [[0, S0, 0], [6.6, S1, 0.9], [12.4, S2, 0.6], [15.6, S3, 0.5], [19.0, S4, 0], [24.2, S5, 0], [26.0, S6, 0.6],
  [29.4, S7a, 0.6], [31.2, S7b, 0], [34.0, S7c, 0.5], [36.8, S8, 1.2, 'dip'], [42.4, S9, 0], [47.0, S10, 0.4],
  [50.2, S11a, 1.2, 'dip'], [53.0, S11b, 0], [55.6, S11c, 0], [57.8, S11d, 0.6]];
function draw(ctx, t) {
  for (const k in ANCH) delete ANCH[k];
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][0]) i--;
  const nb = SHOTS[i + 1], pb = SHOTS[i];
  if (nb && nb[2] > 0 && t > nb[0] - nb[2] / 2) return blend(ctx, t, pb[1], nb[1], K.prog(t, nb[0] - nb[2] / 2, nb[0] + nb[2] / 2), nb[3]);
  if (i > 0 && pb[2] > 0 && t < pb[0] + pb[2] / 2) return blend(ctx, t, SHOTS[i - 1][1], pb[1], K.prog(t, pb[0] - pb[2] / 2, pb[0] + pb[2] / 2), pb[3]);
  pb[1](ctx, t);
}
function blend(ctx, t, Af, Bf, u, kind) {
  if (kind === 'dip') {
    // through darkness: the first shot fades down, the next fades up from it
    if (u < 0.5) Af(ctx, t); else Bf(ctx, t);
    const d = u < 0.5 ? u * 2 : (1 - u) * 2;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = K.ease.inOutSine(K.clamp(d)) * 0.96; ctx.fillStyle = '#05060e'; ctx.fillRect(0, 0, W, H); ctx.restore();
    return;
  }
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
  style: 'story_charity', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 210, bottom: 1170 }, hookBias: 0.0,
  endRegion: { top: 220, bottom: 1130 }, endBias: 0.2,
  scrim: 0.4, vignette: 0.45, grain: 0.045,
};
