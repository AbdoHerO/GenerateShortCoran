// h3653 «فإن مالَه ما قدَّم ومال وارثِه ما أخَّر» (Ibn Mas'ud, al-Bukhari): STORY EPISODE, a narrated question and its answer.
// The hadith: the Prophet ﷺ asked his companions which of them loved his heir's wealth more than his own; they said that
// each of them loved his own wealth more; he said: his wealth is what he sends forward, his heir's wealth is what he holds
// back. HadeethEnc explanation (the only source of the pictures of the answer): his real wealth is what he spends in his
// life on himself, his family and good works («أو ينفقه على نفسه وعياله»; charity: «أو تصدقت فأمضيت»); what he stores and
// holds back belongs to his heir («فهو مال وارثه، ليس له فيه شيء»); it does not mean giving away everything: he provides for
// his family and sends forward what is left over.
// The film (only the hadith's events + neutral staging: the place, the light, time passing; the answer is pictured by the
// explanation's own images, as everyday life, with no claim of any further event):
//   0 cover   a man kneels at his open chest and lifts out a pouch of dinars (warm window light)
//   1 hook + narrator line: afternoon over the early mosque (court, palms, doves, men passing); men sit in a circle in the
//     shade of the palm-frond roof
//   2 «قال رسول الله ﷺ :» the men settle and listen; the camera glides along the circle
//   3 the question (caption at the top): the man in teal puts a hand to his beard and thinks; his neighbour leans in
//   4 «قالوا: يا رسول الله،» two of them answer with open hands (the caption above the speaker)
//   5 «ما منا أحد إلا ماله أحب إليه.» close: a hand on his chest, he nods; the others nod
//   6 «قال: «فإن ماله ما قدم،» (the explanation's images) a man opens his chest, takes out a pouch, shuts the chest; in the
//     lane he pours dinars into the cupped hands of a poor man; he carries a basket of dates home through his own door
//     (spending on his household: nobody inside is shown)
//   7 «ومال وارثه ما أخر».» his room without him: the closed chest stays where it is; the window light crosses the floor,
//     night falls, the day comes back (time-lapse); dust settles on the lid
//   8 golden light over the circle in the shade; the camera draws back; doves fly; the hadith pages, the source, the brand.
// The Prophet ﷺ is NEVER shown in any form: no figure, hand, shadow, seat or place of his. The men sit in a closed circle
// (two facing arcs, no gap); nobody turns to an empty place; his words are captions at the top while the camera stays on the
// men or on the explanation's images. Faceless adult men only; no women, no children (the household stays behind the door).
// Nothing for Allah; nothing of the unseen (no death scene, nothing of the Hereafter). No text here: every string comes
// from render_data.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX, LO, LOX;
const ANCH = {}, A = {};

const LK = {
  // the circle in the mosque
  P: { skin: '#c49a78', beard: '#1e1612', robe: '#2f6470', robe2: '#e3d4b0', cloak: true, wrap: '#fbf6ea', wrapStyle: 'turban', trousers: '#3e4a50' },
  A1: { skin: '#b4865f', beard: '#6e6860', robe: '#8c6c4c', wrap: '#e4dccb', wrapStyle: 'cap', trousers: '#5a4a3a' },
  B1: { skin: '#c09272', beard: '#3a2a1e', robe: '#7a3a30', wrap: '#efe8da', wrapStyle: 'ghutra', trousers: '#4a3430' },
  B2: { skin: '#bd9070', beard: '#5a4a3a', robe: '#5e6e4e', wrap: '#f2ece0', wrapStyle: 'turban', trousers: '#44483a' },
  B3: { skin: '#b88a66', beard: '#2c241e', robe: '#cfc2a4', robe2: '#8a6a4a', cloak: true, wrap: '#e9e2d2', wrapStyle: 'cap', trousers: '#5a4a3c' },
  Q1: { skin: '#c09272', beard: '#3a2c22', robe: '#a8937a', wrap: '#e8e0d0', wrapStyle: 'turban', trousers: '#5a4a3c' },
  Q2: { skin: '#b88a66', beard: '#2c241e', robe: '#8a7a5a', wrap: '#ddd6c6', wrapStyle: 'cap', trousers: '#4a4a40', bundle: '#6e5a44' },
  // the man of the explanation's images: plum robe, sand cloak, white turban, black beard; the poor man: patched grey-brown
  M: { skin: '#b98a66', beard: '#241a12', robe: '#6a3e5c', robe2: '#e6dcc4', cloak: true, wrap: '#f6f1e6', wrapStyle: 'turban', trousers: '#4a3a46' },
  B: { skin: '#a87a58', beard: '#6a5c50', robe: '#8c7c66', wrap: '#cbbd9f', wrapStyle: 'cap', trousers: '#5a4c3c' },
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
  return K.palAt(t, [[0, TOD.after], [27.4, TOD.after], [28.2, TOD.morning], [37.6, TOD.morning], [46.0, TOD.golden]]);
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
  A.lane = paintGround(311, false);
  A.court = paintGround(337, true);
  A.mwall = paintMosqueWall();
  A.room = paintRoom({ col: '#c9a87e', seed: 157, win: WIN_A, shelves: [[560, -560, 3], [300, -380, 2]], skin: [1600, -560], niche: [1760, -380] });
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


// ------------------------------------------------------------------ the chest and the window of his room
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
  return { top: yL, x0, x1: x0 + W2, yB, yF };
}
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

// ------------------------------------------------------------------ the lane: he gives the dinars to the poor man
const walk = (a, dist, lean = 0.05) => { a.pose = K.walkPose(dist / MH, { lean, stride: 0.5 }); return a; };
// the end: he steps out of his door with the pouch, goes to the poor man by the bench and pours the dinars into his hands
const AX = 130, BX = 360;
const TG = [53.6, 53.85, 54.1, 54.35, 54.6];        // the five dinars land in the poor man's hands
function bothFinal(t) {
  const a = { who: 'A', X: AX, Y: GY + 6, facing: 1, look: LK.M, sc: 1 };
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

// ------------------------------------------------------------------ SET 4: the man's room (his chest under the window)
// o: {lid (chest lid angle), night 0..1, warm 0..1 (sunset light), sweep (world X where the window light lands), dust 0..1}
function roomSet(ctx, cam, t, P, a, o = {}) {
  const [wx, wy, z] = K.proj(cam, -950, FB - 1296, 1);
  ctx.drawImage(A.room, wx, wy, 1900 * z, 1300 * z);
  roomWindow(ctx, cam, t, P);
  const N = o.night || 0, warm = o.warm || 0;
  const R = winWorld(WIN_A), [xa, ya] = K.proj(cam, R.X0, R.Y0, 1), [xb, yb2] = K.proj(cam, R.X1, R.Y1, 1);
  if (warm > 0.01 || N > 0.01) {
    // the window at sunset / at night
    ctx.save(); ctx.beginPath(); ctx.rect(xa, ya, xb - xa, yb2 - ya); ctx.clip();
    if (warm > 0.01) { ctx.globalAlpha = 0.55 * warm; const g = ctx.createLinearGradient(0, ya, 0, yb2); g.addColorStop(0, '#d8845e'); g.addColorStop(1, '#ffc27a'); ctx.fillStyle = g; ctx.fillRect(xa, ya, xb - xa, yb2 - ya); }
    if (N > 0.01) {
      ctx.globalAlpha = N; const g = ctx.createLinearGradient(0, ya, 0, yb2); g.addColorStop(0, '#0c1230'); g.addColorStop(1, '#283462'); ctx.fillStyle = g; ctx.fillRect(xa, ya, xb - xa, yb2 - ya);
      ctx.globalAlpha = 1;
      for (let i = 0; i < 10; i++) { ctx.fillStyle = K.rgba('#fff6e2', N * (0.45 + 0.4 * Math.sin(t * 2.3 + i))); ctx.fillRect(xa + K.rnd(i, 5) * (xb - xa), ya + K.rnd(i, 6) * (yb2 - ya) * 0.75, 2.2 * z, 2.2 * z); }
      K.moon(ctx, xa + (xb - xa) * 0.68, ya + (yb2 - ya) * 0.28, 10 * z, N, { phase: 0.72 });
    }
    ctx.restore();
    ctx.strokeStyle = '#3a2818'; ctx.lineWidth = 6 * z; ctx.beginPath(); ctx.moveTo((xa + xb) / 2, ya); ctx.lineTo((xa + xb) / 2, yb2); ctx.moveTo(xa, (ya + yb2) / 2); ctx.lineTo(xb, (ya + yb2) / 2); ctx.stroke();
  }
  const yb = K.proj(cam, 0, FB, 1)[1];
  const fg = ctx.createLinearGradient(0, yb, 0, H); fg.addColorStop(0, '#9a7a56'); fg.addColorStop(1, '#6a5038');
  ctx.fillStyle = fg; ctx.fillRect(0, yb, W, H - yb);
  {
    const [m0x, m0y] = K.proj(cam, -560, GY - 40, 1), [m1x, m1y] = K.proj(cam, 560, GY + 120, 1);
    ctx.fillStyle = '#b8955e'; ctx.beginPath(); ctx.moveTo(m0x + 30 * z, m0y); ctx.lineTo(m1x + 30 * z, m0y); ctx.lineTo(m1x, m1y); ctx.lineTo(m0x, m1y); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = K.rgba('#7a5a34', 0.5); ctx.lineWidth = Math.max(1, 2 * z);
    for (let k = 1; k < 9; k++) { const yy = K.lerp(m0y, m1y, k / 9); ctx.beginPath(); ctx.moveTo(m0x + 30 * z * (1 - k / 9), yy); ctx.lineTo(m1x + 30 * z * (1 - k / 9), yy); ctx.stroke(); }
    ctx.strokeStyle = '#6a3e5c'; ctx.lineWidth = Math.max(1, 5 * z); ctx.strokeRect(m0x + 10 * z, m0y + 8 * z, m1x - m0x, m1y - m0y - 16 * z);
  }
  const ao = ctx.createLinearGradient(0, yb - 4, 0, yb + 40 * z); ao.addColorStop(0, K.rgba('#1a0e06', 0.5)); ao.addColorStop(1, K.rgba('#1a0e06', 0));
  ctx.fillStyle = ao; ctx.fillRect(0, yb - 4, W, 44 * z + 4);
  // the shaft of window light (it travels across the floor in the time-lapse)
  const sa = (1 - N) * (o.shaftA ?? 1), col = K.mix('#ffecbe', '#ffa868', warm);
  const [bx, by] = K.proj(cam, (R.X0 + R.X1) / 2, (R.Y0 + R.Y1) / 2, 1), [fx, fy] = K.proj(cam, o.sweep ?? -120, GY + 60, 1);
  if (sa > 0.01) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const bg = ctx.createLinearGradient(bx, by, fx, fy); bg.addColorStop(0, K.rgba(col, 0.22 * sa)); bg.addColorStop(1, K.rgba(col, 0.05 * sa));
    ctx.fillStyle = bg; ctx.beginPath(); ctx.moveTo(bx - 60 * z, by); ctx.lineTo(bx + 60 * z, by); ctx.lineTo(fx + 130 * z, fy); ctx.lineTo(fx - 120 * z, fy); ctx.closePath(); ctx.fill();
    ctx.restore();
    K.glow(ctx, fx, fy - 10 * z, 170 * z, col, 0.22 * sa, 'lighter', 0.35);
  }
  const list = [{ Y: CHEST.Y, f: () => {
    const lid = o.lid || 0, ch = chestDraw(ctx, cam, CHEST, lid);
    if ((o.dust || 0) > 0.01 && lid < 0.05) {
      // dust settling on the shut lid (time passing)
      ctx.fillStyle = K.rgba('#d6cbb6', 0.5 * o.dust); ctx.fillRect(ch.x0 - 2 * z, ch.yB, ch.x1 - ch.x0 + 4 * z, ch.yF - ch.yB);
      for (let i = 0; i < 40; i++) { ctx.fillStyle = K.rgba('#efe6d2', 0.5 * o.dust * K.rnd(i, 9)); ctx.fillRect(K.lerp(ch.x0, ch.x1, K.rnd(i, 7)), K.lerp(ch.yB, ch.yF, K.rnd(i, 8)), 2.4 * z, 1.6 * z); }
    }
  } }];
  if (a) list.push({ Y: a.Y, f: () => { man(ctx, cam, a, P, { dir: 1, rimA: 0.75, noShadow: true }); if (a.draw) a.draw(ctx, cam, a); } });
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  if (sa > 0.01) K.motes(ctx, t, { n: 30, x0: Math.min(bx, fx) - 80 * z, x1: Math.max(bx, fx) + 120 * z, y0: by, y1: fy, col: '#fff0c8', a: 0.5 * sa, r: [1, 2.6], rise: 6, seed: 43 });
  if (N > 0.01) {
    // night: the room sinks into blue darkness (the window keeps its sky); a faint cool moonlight on the floor
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.rect(xa, ya, xb - xa, yb2 - ya); ctx.clip('evenodd');
    ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = 0.82 * N; ctx.fillStyle = '#25305c'; ctx.fillRect(0, 0, W, H);
    ctx.restore();
    const [mx, my] = K.proj(cam, 260, GY + 40, 1);
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const mg = ctx.createLinearGradient(bx, by, mx, my); mg.addColorStop(0, K.rgba('#9fb4ff', 0.12 * N)); mg.addColorStop(1, K.rgba('#9fb4ff', 0.02 * N));
    ctx.fillStyle = mg; ctx.beginPath(); ctx.moveTo(bx - 50 * z, by); ctx.lineTo(bx + 50 * z, by); ctx.lineTo(mx + 110 * z, my); ctx.lineTo(mx - 100 * z, my); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  grade(ctx, P);
}
// he kneels at his chest: lifts the lid, takes out the pouch (it opens a little: the gold), shuts the lid, holds the pouch
function lidM(t) { return 1.75 * io(t, 28.5, 28.9) * (1 - io(t, 30.22, 30.5)); }
function aRoomM(t) {
  const a = { who: 'M', X: -30, Y: GY + 6, facing: 1, look: LK.M, sc: 1 };
  const lid = pulse(t, 28.3, 28.6, 28.75, 29.0);
  const reach = pulse(t, 28.9, 29.1, 29.15, 29.35);
  const lift = io(t, 29.3, 29.75);
  const close = pulse(t, 30.0, 30.2, 30.35, 30.6);
  const hold = io(t, 30.55, 30.95);
  let hn = [0.13, -0.24], hf = [0.1, -0.22];
  hn = mixP(hn, [0.34, -0.44], lid);
  hn = mixP(hn, [0.36, -0.37], reach);
  if (t > 29.3) hn = mixP(hn, [0.25, -0.57], lift);
  hn = mixP(hn, [0.1, -0.45], hold);
  hf = mixP(hf, [0.34, -0.44], close);
  const lean = 0.06 + 0.16 * Math.max(lid, reach, close) + 0.04 * lift * (1 - hold);
  const head = 0.1 + 0.08 * reach + 0.05 * lift * (1 - hold) + 0.08 * close - 0.04 * hold + breathe(t);
  a.pose = K.kneelPose({ lean, hands: [hf, hn], headTilt: head });
  a.draw = (ctx, cam, m) => {
    if (t < 29.3) return;
    const s = m.s, h = handScr(m, 1), open = pulse(t, 29.45, 29.75, 30.25, 30.5) * 0.75;
    pouch(ctx, h[0] + s * 0.015, h[1] + s * 0.03, s, { open, glint: open, t, full: 1 });
  };
  return a;
}

// ------------------------------------------------------------------ the circle in the shade of the mosque roof
// two facing arcs on the mat (A1 and P face right; B1, B2, B3 face left), knees almost touching: no gap in the circle
const SEAT = {
  A1: { X: 400, Y: GY - 26, f: 1, sc: 0.97 },
  P: { X: 545, Y: GY + 18, f: 1, sc: 1 },
  B1: { X: 770, Y: GY - 30, f: -1, sc: 0.97 },
  B2: { X: 850, Y: GY + 22, f: -1, sc: 1 },
  B3: { X: 1090, Y: GY - 70, f: -1, sc: 0.93 },
};
const ORD = { A1: 0, P: 1, B1: 2, B2: 3, B3: 4 };
const LAP = [[0.17, -0.17], [0.19, -0.16]];
function sitter(who, t) {
  const s = SEAT[who], i = ORD[who];
  const a = { who, X: s.X, Y: s.Y, facing: s.f, look: LK[who], sc: s.sc };
  let hn = LAP[1], hf = LAP[0], lean = 0.03;
  let head = 0.06 + 0.02 * Math.sin(t * 0.45 + i * 2) + breathe(t, i);
  // at «قال رسول الله ﷺ» everyone settles and listens (still, eyes a little lowered); a calm end in the golden light
  head += 0.09 * io(t, 10.0 + i * 0.12, 11.0 + i * 0.12) * (1 - io(t, 19.4, 20.2)) + 0.07 * io(t, 46.5 + i * 0.2, 48.0 + i * 0.2);
  if (who === 'P') {
    const think = pulse(t, 15.5, 16.2, 18.9, 19.7);              // a hand to his beard: he thinks over the question
    hn = mixP(hn, [0.1, -0.46], think); head += 0.07 * think; lean += 0.03 * think;
    const talk = pulse(t, 19.85, 20.35, 22.7, 23.3), g = Math.sin((t - 19.85) * 4.4);   // he answers: an open hand
    hn = mixP(hn, [0.27 + 0.03 * g, -0.31 + 0.025 * Math.cos((t - 19.85) * 4.4)], talk); head -= 0.07 * talk; lean += 0.05 * talk;
    const nod = pulse(t, 24.5, 24.7, 25.7, 26.0); head += 0.07 * Math.sin((t - 24.5) * 7) * nod;
  }
  if (who === 'B1') {
    const lean2 = pulse(t, 16.4, 17.0, 18.3, 18.9);              // he leans to his neighbour
    lean += 0.07 * lean2; head -= 0.05 * lean2;
    const nod = pulse(t, 20.8, 21.0, 21.9, 22.2); head += 0.06 * Math.sin((t - 20.8) * 7) * nod;
    const nod2 = pulse(t, 25.0, 25.2, 26.0, 26.3); head += 0.06 * Math.sin((t - 25.0) * 7) * nod2;
  }
  if (who === 'B2') {
    const chest = pulse(t, 23.6, 24.2, 27.3, 28.0);              // a hand on his chest: his own wealth
    hn = mixP(hn, [0.05, -0.36], chest); lean += 0.02 * chest;
    const nod = pulse(t, 24.6, 24.8, 25.8, 26.1); head += 0.07 * Math.sin((t - 24.6) * 7) * nod;
  }
  if (who === 'A1') {
    const talk = pulse(t, 20.2, 20.7, 22.4, 22.9), g = Math.sin((t - 20.2) * 4.0 + 1);
    hn = mixP(hn, [0.25 + 0.025 * g, -0.29], talk); head -= 0.05 * talk; lean += 0.04 * talk;
    const chest = pulse(t, 24.3, 24.9, 27.2, 27.9); hn = mixP(hn, [0.05, -0.36], chest);
  }
  if (who === 'B3') {
    const chest = pulse(t, 24.8, 25.4, 27.2, 27.9); hn = mixP(hn, [0.05, -0.36], chest);
  }
  a.pose = K.sitPose({ lean, hands: [hf, hn], headTilt: head });
  return a;
}
const circle = (t) => ['A1', 'P', 'B1', 'B2', 'B3'].map((w) => sitter(w, t));
// men passing at the back of the court (the life of the place, first shot only)
function passers(t) {
  const out = [];
  for (const [X0, v, look, Y] of [[200, -95, LK.Q1, FB + 44], [520, -88, LK.Q2, FB + 58]]) {
    const a = { who: 'Q', X: X0 + v * (t - 1.0), Y, facing: -1, look, sc: 0.9 };
    a.pose = K.walkPose(Math.abs(v * (t - 1.0)) / MH, { lean: 0.04 });
    out.push(a);
  }
  return out;
}
// the lane: he carries a basket of dates on his head to his own door and goes in (spending on his household)
function aCarry(t) {
  const a = { who: 'M', X: -380 + (t - 34.4) * 125, Y: GY + 8, facing: 1, look: LK.M, sc: 1 };
  if (a.X < -40) walk(a, a.X + 380, 0.04);
  else {
    const u = io(t, 37.12, 37.95);
    a.X = K.lerp(-40, DOOR.X, u); a.Y = K.lerp(GY + 8, FB + 4, u); a.sc = K.lerp(1, 0.9, u); a.alpha = 1 - K.clamp((u - 0.55) / 0.45);
    walk(a, 340 + u * 90, 0.04);
  }
  a.pose.hands[1] = [0.07 + 0.005 * Math.sin(t * 7), -1.06];
  a.draw = (ctx, cam, m) => {
    const h = handScr(m, 1), r = 0.1 * m.s;
    ctx.save(); ctx.globalAlpha = m.alpha ?? 1;
    dateBasket(ctx, h[0] - m.facing * 0.05 * m.s, h[1] + 0.5 * r * 1.15, r, 0, 1);
    ctx.restore();
  };
  return a;
}

// ------------------------------------------------------------------ the shots
const anchorSeat = (a, dy = 26) => (a && a.s ? [a.sx + a.facing * a.s * 0.08, Math.max(340, a.sy - a.s * 0.72 - dy)] : null);
const TOPC = [W / 2, 410];
const GIVE = 21.6;                                   // the giving in the lane replays bothFinal() shifted by this
// cover: he lifts the pouch out of his open chest (the gold glints), warm window light
function S0(ctx, t) {
  const ts = 29.62 + 0.18 * t;
  const cam = cl(34 + 4 * t, 2.42 + 0.015 * t, 1900);
  roomSet(ctx, cam, ts, todAt(ts), aRoomM(ts), { lid: lidM(ts) });
}
// afternoon over the mosque: the court, doves, men passing; the camera glides to the circle in the shade
function S1(ctx, t) {
  const cam = cl(kf(t, [[1.0, -640], [9.6, 330]]), kf(t, [[1.0, 0.76], [9.6, 1.02]]), kf(t, [[1.0, 1720], [9.6, 1730]]));
  mosqueSet(ctx, cam, t, todAt(t), [...circle(t), ...passers(t)]);
  ANCH.nar = TOPC;
}
// «قال رسول الله ﷺ»: the men settle and listen; the camera glides along the circle
function S2(ctx, t) {
  const cam = cl(kf(t, [[9.3, 560], [14.9, 720]]), kf(t, [[9.3, 1.48], [14.9, 1.6]]), kf(t, [[9.3, 1740], [14.9, 1760]]));
  mosqueSet(ctx, cam, t, todAt(t), circle(t), { lift: 20 });
  ANCH.said = TOPC;
}
// the question: the man in teal thinks, a hand to his beard; his neighbour leans in
function S3(ctx, t) {
  const cam = cl(kf(t, [[14.4, 610], [19.8, 650]]), kf(t, [[14.4, 2.0], [19.8, 2.2]]), kf(t, [[14.4, 1810], [19.8, 1840]]));
  mosqueSet(ctx, cam, t, todAt(t), circle(t), { inside: true, lift: 40 });
  ANCH.q = TOPC;
}
// «قالوا: يا رسول الله،» the man in teal and his neighbour answer with open hands (the caption above the speaker)
function S4(ctx, t) {
  const cam = cl(486 + 8 * (t - 19.6), 2.35 + 0.03 * (t - 19.6), 1790);
  const out = mosqueSet(ctx, cam, t, todAt(t), circle(t), { inside: true, lift: 50, dof: true, sharp: ['A1', 'P'] });
  ANCH.ans1 = anchorSeat(out.P, 40);
}
// «ما منا أحد إلا ماله أحب إليه.» across the circle, close: the man in green puts a hand on his chest and nods
function S5(ctx, t) {
  const cam = cl(kf(t, [[23.2, 846], [27.8, 852]]), kf(t, [[23.2, 2.8], [27.8, 3.05]]), kf(t, [[23.2, 1830], [27.8, 1850]]));
  const out = mosqueSet(ctx, cam, t, todAt(t), circle(t), { inside: true, lift: 60, dof: true, sharp: ['B2'] });
  ANCH.ans2 = anchorSeat(out.B2, 50);
}
// «فإن ماله ما قدم»: his room: he takes the pouch out of his chest and shuts it
function S6a(ctx, t) {
  const cam = cl(kf(t, [[27.6, 56], [31.2, 80]]), kf(t, [[27.6, 1.66], [31.2, 1.84]]), kf(t, [[27.6, 1760], [31.2, 1775]]));
  roomSet(ctx, cam, t, todAt(t), aRoomM(t), { lid: lidM(t) });
  ANCH.a1 = TOPC;
}
// the lane by his door: he pours the dinars into the cupped hands of the poor man
function S6b(ctx, t) {
  const cam = cl(kf(t, [[31.2, 238], [34.4, 250]]), kf(t, [[31.2, 1.95], [34.4, 2.1]]), kf(t, [[31.2, 1900], [34.4, 1920]]));
  laneSet(ctx, cam, t, todAt(t), bothFinal(t + GIVE));
  ANCH.a1 = TOPC;
}
// he carries a basket of dates home and goes in through his door (tracking)
function S6c(ctx, t) {
  const cam = cl(kf(t, [[34.0, -330], [37.4, -60], [38.0, -40]]), kf(t, [[34.0, 1.3], [38.0, 1.36]]), 1760);
  laneSet(ctx, cam, t, todAt(t), [aCarry(t)]);
  ANCH.a1 = TOPC;
}
// «ومال وارثه ما أخر»: his room without him; the chest stays; the light crosses the floor, night, morning again
function S7(ctx, t) {
  const ph = K.prog(t, 37.9, 45.8);
  const N = K.sstep(0.28, 0.42, ph) * (1 - K.sstep(0.62, 0.76, ph));
  const warm = K.sstep(0.12, 0.3, ph) * (1 - K.sstep(0.36, 0.44, ph));
  const sweep = ph < 0.5 ? K.lerp(-460, 520, K.prog(ph, 0, 0.4)) : K.lerp(-520, -140, K.prog(ph, 0.66, 1));
  const cam = cl(kf(t, [[37.2, 130], [46.2, 140]]), kf(t, [[37.2, 1.55], [46.2, 2.7]]), kf(t, [[37.2, 1690], [46.2, 1840]]));
  roomSet(ctx, cam, t, todAt(t), null, { lid: 0, night: N, warm, sweep, dust: K.sstep(0.15, 1, ph) });
  ANCH.a2 = TOPC;
}
// golden light: the camera draws back across the court; doves fly; the hadith pages come over it
function S8(ctx, t) {
  const u = io(t, 45.6, 66);
  const cam = cl(K.lerp(210, -60, u), K.lerp(0.9, 0.74, u), K.lerp(1730, 1760, u));
  mosqueSet(ctx, cam, t, todAt(t), circle(t), { flyAt: [47.6, 56.0] });
}
// [start, shot, transition length, kind] kind 'dip' = through darkness (another place and time)
const SHOTS = [[0, S0, 0], [1.0, S1, 0.9], [9.6, S2, 0.6], [14.6, S3, 0.4], [19.6, S4, 0], [23.2, S5, 0], [27.8, S6a, 1.0, 'dip'],
  [31.2, S6b, 0.5], [34.4, S6c, 0], [37.6, S7, 0.8], [46.0, S8, 1.2, 'dip']];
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
  style: 'story_wealth', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 210, bottom: 1010 }, hookBias: 0.05,
  endRegion: { top: 220, bottom: 1130 }, endBias: 0.2,
  scrim: 0.4, vignette: 0.45, grain: 0.045,
};
