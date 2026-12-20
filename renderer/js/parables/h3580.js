// h3580 «لا تُلْحِفُوا في المسأَلة…» (Mu'awiyah, Muslim): STORY EPISODE for a SAYING (an everyday situation, no event claimed).
// The hadith: «لا تلحفوا في المسألة، فوالله لا يسألني أحد منكم شيئًا، فتخرج له مسألته مني شيئًا وأنا له كاره، فيبارك له فيما
// أعطيته». HadeethEnc explanation and lessons (the only sources of the staging): do not insist and press when you ask
// («لا تبالغوا وتلحوا»), pressing takes the blessing out of what is given; do not embarrass people into giving by insisting
// («النهي عن إحراج الآخرين بكثرة الإلحاح»); what is given unwillingly, out of embarrassment, is not good; asking without need is
// forbidden. The film: a man in need asks once in the market, the seller hesitates, the man does NOT press: he lowers his hand,
// puts it on his chest and goes his way; the seller then follows him and gives him dates of his own free will.
//   0 cover   the market: the man in his patched robe asks with an open hand before the date stall
//   1 hook + narrator line: a morning market lane (striped awnings, stalls of cloth, pots, grain and dates, men passing,
//     doves); the man walks in, a small empty bag at his waist
//   2 «قال رسول الله ﷺ :» at the date stall: he greets (a hand on his chest) and asks once, an open hand; the seller stops
//     arranging his dates, then hesitates (a hand to his beard, eyes down)
//   3 «لا تلحفوا في المسألة،» close on the man: his hand starts to rise again, stops, comes down to his chest; he bows his head
//   4 «فوالله لا يسألني أحد منكم شيئًا، فتخرج له مسألته مني شيئًا وأنا له كاره، فيبارك له فيما أعطيته».» (the three captions build
//     up one under the other, so the negation stays on screen) he turns away and walks on through the market, calm; a wide
//     shot of the lane, doves rise. The seller is NOT in these shots: nobody stands in the place of «مني» / «أعطيته»
//   5 no caption: at the stall the seller lifts a basket of dates and comes out after him; further down the lane he reaches
//     him and gives it with both hands; the man takes it to his chest and bows his head; they part
//   6 wide, the camera rises over the market; doves; the hadith pages, the source, the brand.
// Faceless adult men only (every passer-by too); no women, no children. Nothing for Allah (no light or sky shot at the oath);
// the Prophet ﷺ is never shown and no figure stands for him. No text here: every string comes from render_data.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX, LO, LOX;
const ANCH = {}, A = {};

const LK = {
  // the man who asks: patched grey-brown robe, cap, dark beard; the date seller: deep green robe, cream cloak, white turban, grey beard
  S: { skin: '#a87a58', beard: '#3a2c20', robe: '#8a765a', wrap: '#d2c4a6', wrapStyle: 'cap', trousers: '#5a4c3c' },
  T: { skin: '#c49a78', beard: '#a39c92', robe: '#2f5a4a', robe2: '#e9dcc0', cloak: true, wrap: '#fbf6ea', wrapStyle: 'turban', trousers: '#3a4a40' },
  V1: { skin: '#b4865f', beard: '#2a1e16', robe: '#6a4f3a', wrap: '#e2d8c2', wrapStyle: 'ghutra', trousers: '#4a3a2c' },
  V2: { skin: '#c09272', beard: '#6e6860', robe: '#7a3a30', wrap: '#efe8da', wrapStyle: 'turban', trousers: '#4a3430' },
  Q1: { skin: '#c09272', beard: '#3a2c22', robe: '#9a4a3a', wrap: '#e8e0d0', wrapStyle: 'turban', trousers: '#5a4a3c' },
  Q2: { skin: '#b88a66', beard: '#2c241e', robe: '#6a5a7e', wrap: '#ddd6c6', wrapStyle: 'cap', trousers: '#4a4a40', bundle: '#6e5a44' },
  Q3: { skin: '#bd9070', beard: '#5a4a3a', robe: '#3f5f8e', wrap: '#f2ece0', wrapStyle: 'ghutra', trousers: '#44483a' },
  Q4: { skin: '#b4865f', beard: '#1e1612', robe: '#cfc2a4', robe2: '#8a6a4a', cloak: true, wrap: '#e9e2d2', wrapStyle: 'turban', trousers: '#5a4a3c', bundle: '#8a6a44' },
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
  noon: T({ top: '#3f72b8', mid: '#86b0d8', low: '#e9dcc4', hor: '#f4e0b8', sunX: 0.6, sunH: 760, sunA: 0.85, cw: 0.15, grade: '#fff2e0', gradeA: 0.08,
    rim: '#fff0d0', rimA: 0.5, key: '#fff6e0', keyA: 0.22, dir: -0.4, dust: 0.2, glowA: 0.05, shadowL: 0.6 }),
  after: T({ top: '#4a74b0', mid: '#93b4d2', low: '#efd8b4', hor: '#f6d6a4', sunX: 0.84, sunH: 620, cw: 0.35, grade: '#ffe8cc', gradeA: 0.16,
    rim: '#ffdcae', rimA: 0.66, key: '#fff0d2', keyA: 0.2, dir: 1, dust: 0.3, glowA: 0.09, shadowL: 0.95 }),
};
function todAt(t) {
  return K.palAt(t, [[0, TOD.morning], [30, TOD.morning], [44, TOD.noon], [64, TOD.after]]);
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

function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H); [LO, LOX] = K.mk(W / 2, H / 2);
  A.clouds = paintClouds();
  paintFar();
  A.houses = paintHouses();
  A.lane = paintGround(311, false);
}

// ------------------------------------------------------------------ SET: the market lane (stalls under striped awnings)
const MAIN = { X: 455, w: 270, Y: GY - 30, Hc: 150 };            // the date seller's counter (front depth, facing the lane)
const MPOS = { X: 478, Y: GY - 62 };                               // the seller stands behind it
const BASKET0 = MAIN.X - 92;                                       // the basket he will give (left end of the counter)
const BY = FB + 8;                                                 // depth of the stalls against the houses
const BACKS = [
  { X: -1500, w: 240, c1: '#a84a3a', c2: '#ecdcc0', goods: 'cloth' },
  { X: -900, w: 230, c1: '#3e6a7c', c2: '#e8dec6', goods: 'pots' },
  { X: -420, w: 220, c1: '#8a6a2e', c2: '#efe4c6', goods: 'grain' },
  { X: 950, w: 240, c1: '#5e7a3a', c2: '#efe4c8', goods: 'cloth' },
  { X: 1500, w: 230, c1: '#7a4a6a', c2: '#ece0c8', goods: 'pots' },
];
// a cloth awning on two poles, seen from the lane: the slanted roof cloth and the striped valance that stirs in the breeze
function awning(ctx, cam, t, X, w, Y, h, c1, c2, seed) {
  const [xl, yg, z] = K.proj(cam, X - w / 2 - 14, Y, 1), xr = xl + (w + 28) * z;
  if (xr < -60 || xl > W + 60) return;
  const yt = yg - h * z, band = 62 * z;
  ctx.fillStyle = '#5a3e26';
  for (const px of [xl + 8 * z, xr - 8 * z]) { ctx.fillRect(px - 4.5 * z, yt, 9 * z, yg - yt); ctx.fillStyle = K.rgba('#000000', 0.2); ctx.fillRect(px + 1.5 * z, yt, 3 * z, yg - yt); ctx.fillStyle = '#5a3e26'; }
  ctx.fillStyle = K.shade(c1, -0.3); ctx.beginPath(); ctx.moveTo(xl - 12 * z, yt); ctx.lineTo(xr + 12 * z, yt); ctx.lineTo(xr - 14 * z, yt - 50 * z); ctx.lineTo(xl + 14 * z, yt - 50 * z); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.rgba('#ffffff', 0.12); ctx.fillRect(xl + 14 * z, yt - 50 * z, xr - xl - 28 * z, 5 * z);
  const n = Math.max(4, Math.round((xr - xl) / (34 * z)));
  for (let k = 0; k < n; k++) {
    const x0 = K.lerp(xl - 12 * z, xr + 12 * z, k / n), x1 = K.lerp(xl - 12 * z, xr + 12 * z, (k + 1) / n);
    const sw = Math.sin(t * 1.7 + k * 0.8 + seed) * 3.2 * z, sw2 = Math.sin(t * 1.7 + (k + 1) * 0.8 + seed) * 3.2 * z;
    ctx.fillStyle = k % 2 ? c2 : c1;
    ctx.beginPath(); ctx.moveTo(x0, yt); ctx.lineTo(x1, yt); ctx.lineTo(x1 + sw2, yt + band); ctx.quadraticCurveTo((x0 + x1) / 2 + (sw + sw2) / 2, yt + band + 15 * z, x0 + sw, yt + band); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = K.rgba('#000000', 0.14); ctx.fillRect(xl - 12 * z, yt, xr - xl + 24 * z, 6 * z);
  ctx.save(); ctx.globalAlpha = 0.2; ctx.drawImage(K.glowSprite('#2a1608'), xl - 30 * z, yg - 20 * z, xr - xl + 60 * z, 40 * z); ctx.restore();
}
// a full sack of grain or dates (bottom centre x, y; r = half width)
function sack(ctx, x, y, r, col, heap) {
  ctx.fillStyle = K.rgba('#000000', 0.2); ctx.beginPath(); ctx.ellipse(x, y, r * 1.1, r * 0.18, 0, 0, K.TAU); ctx.fill();
  const g = ctx.createLinearGradient(x - r, 0, x + r, 0); g.addColorStop(0, K.shade(col, -0.12)); g.addColorStop(0.45, K.shade(col, 0.08)); g.addColorStop(1, K.shade(col, -0.25));
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - r * 0.8, y); ctx.quadraticCurveTo(x - r * 1.15, y - r * 0.9, x - r * 0.85, y - r * 1.6); ctx.lineTo(x + r * 0.85, y - r * 1.6); ctx.quadraticCurveTo(x + r * 1.15, y - r * 0.9, x + r * 0.8, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.shade(col, -0.18); ctx.beginPath(); ctx.ellipse(x, y - r * 1.6, r * 0.9, r * 0.22, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = heap; ctx.beginPath(); ctx.ellipse(x, y - r * 1.66, r * 0.72, r * 0.2, 0, Math.PI, 0); ctx.fill();
  ctx.fillStyle = K.rgba('#ffffff', 0.18); ctx.beginPath(); ctx.ellipse(x - r * 0.3, y - r * 1.68, r * 0.25, r * 0.06, 0, 0, K.TAU); ctx.fill();
}
// the date seller's counter: planks, a top board, three baskets heaped with dates, sacks at its foot
function counter(ctx, cam, t) {
  const { X, w, Y, Hc } = MAIN, [x0, yg, z] = K.proj(cam, X - w / 2, Y, 1), x1 = x0 + w * z, yt = yg - Hc * z;
  if (x1 < -60 || x0 > W + 60) return;
  ctx.save(); ctx.globalAlpha = 0.45; ctx.drawImage(K.glowSprite('#000000'), x0 - 24 * z, yg - 14 * z, x1 - x0 + 48 * z, 28 * z); ctx.restore();
  const g = ctx.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, '#8a6038'); g.addColorStop(1, '#6a4428');
  ctx.fillStyle = g; ctx.fillRect(x0, yt, x1 - x0, yg - yt - 6 * z);
  ctx.strokeStyle = K.rgba('#2a1a10', 0.4); ctx.lineWidth = Math.max(1, 2 * z);
  for (let k = 1; k < 7; k++) { const xx = K.lerp(x0, x1, k / 7); ctx.beginPath(); ctx.moveTo(xx, yt + 8 * z); ctx.lineTo(xx, yg - 6 * z); ctx.stroke(); }
  ctx.fillStyle = '#4a3020'; ctx.fillRect(x0 + 6 * z, yg - 8 * z, 16 * z, 8 * z); ctx.fillRect(x1 - 22 * z, yg - 8 * z, 16 * z, 8 * z);
  ctx.fillStyle = '#a27448'; ctx.fillRect(x0 - 8 * z, yt - 6 * z, x1 - x0 + 16 * z, 12 * z);
  ctx.fillStyle = K.rgba('#fff0d0', 0.2); ctx.fillRect(x0 - 8 * z, yt - 6 * z, x1 - x0 + 16 * z, 3 * z);
  const bk = [[BASKET0, 38], [X + 4, 42], [X + 96, 36]];
  for (let i = 0; i < bk.length; i++) {
    if (i === 0 && t >= 38.8) continue;                            // he has taken it to give it
    const [px] = K.proj(cam, bk[i][0], Y, 1);
    dateBasket(ctx, px, yt - 4 * z, bk[i][1] * z, 0, 1);
  }
  for (const [sx, r, c, hp] of [[X - 160, 30, '#c8b088', '#e8d49a'], [X + 168, 28, '#b89c74', '#8a3a1c']]) { const [px] = K.proj(cam, sx, Y + 26, 1); sack(ctx, px, yg + 26 * z, r * z, c, hp); }
}
// the stalls against the houses: a low table with its goods (bolts of cloth, clay pots, open sacks of grain)
function backTable(ctx, cam, S) {
  const [x0, yg, z] = K.proj(cam, S.X - S.w / 2 + 18, BY, 1), x1 = x0 + (S.w - 36) * z, yt = yg - 92 * z;
  if (x1 < -60 || x0 > W + 60) return;
  ctx.fillStyle = '#7a5434'; ctx.fillRect(x0, yt, x1 - x0, yg - yt);
  ctx.fillStyle = '#9a6e44'; ctx.fillRect(x0 - 6 * z, yt - 5 * z, x1 - x0 + 12 * z, 10 * z);
  ctx.strokeStyle = K.rgba('#2a1a10', 0.35); ctx.lineWidth = Math.max(1, 1.6 * z);
  for (let k = 1; k < 5; k++) { const xx = K.lerp(x0, x1, k / 5); ctx.beginPath(); ctx.moveTo(xx, yt + 6 * z); ctx.lineTo(xx, yg); ctx.stroke(); }
  const n = 4, step = (x1 - x0) / n;
  for (let k = 0; k < n; k++) {
    const cx = x0 + step * (k + 0.5);
    if (S.goods === 'cloth') {
      for (let j = 0; j < 3; j++) { const col = ['#b04a3a', '#3e6a8a', '#d8b860', '#5e7a4a', '#8a4a7a', '#e0d4b8'][(k * 3 + j + (S.X > 0 ? 2 : 0)) % 6]; ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(cx - step * 0.42, yt - (j + 1) * 15 * z, step * 0.84, 14 * z, 7 * z); ctx.fill(); ctx.fillStyle = K.rgba('#000000', 0.18); ctx.beginPath(); ctx.ellipse(cx + step * 0.36, yt - (j + 0.5) * 15 * z, 4 * z, 6 * z, 0, 0, K.TAU); ctx.fill(); }
    } else if (S.goods === 'pots') {
      const r = (16 + 6 * (k % 2)) * z, col = ['#a8643a', '#c08050', '#8a5232'][k % 3];
      ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(cx, yt - r * 1.05, r, r * 1.05, 0, 0, K.TAU); ctx.fill();
      ctx.fillRect(cx - r * 0.38, yt - r * 2.35, r * 0.76, r * 0.45);
      ctx.fillStyle = K.rgba('#ffffff', 0.14); ctx.beginPath(); ctx.ellipse(cx - r * 0.4, yt - r * 1.2, r * 0.2, r * 0.45, 0, 0, K.TAU); ctx.fill();
    } else {
      sack(ctx, cx, yt, step * 0.32, '#c8b088', ['#e8d49a', '#d8c27a', '#efe2b8', '#c89a5a'][k % 4]);
    }
  }
}
// the other sellers behind their tables (idle: breathing, a hand moving over the goods now and then)
function vendors(t) {
  const out = [];
  for (const [X, look, ph] of [[-900, LK.V1, 0.3], [950, LK.V2, 1.7]]) {
    const a = { who: 'V', X, Y: BY - 26, facing: X < 0 ? 1 : -1, look, sc: 0.95 };
    const fix = Math.max(0, Math.sin(t * 0.5 + ph)) ** 6;
    a.pose = K.standPose({ lean: 0.08 * fix, hands: [[0.08, -0.38], mixP([0.06, -0.4], [0.24, -0.3], fix)], headTilt: 0.06 + 0.12 * fix + breathe(t, ph) });
    out.push(a);
  }
  return out;
}
// men passing along the lane (behind the main actors: depth between the stalls and the front); wrapped so they keep coming
function passers(t, list = [[-1700, 72, 'Q1', FB + 40], [700, -80, 'Q2', FB + 52], [-300, 64, 'Q3', FB + 44], [1500, -70, 'Q4', FB + 58]]) {
  const out = [];
  for (const [X0, v, lk, Y] of list) {
    const X = (((X0 + v * t + 2300) % 4600) + 4600) % 4600 - 2300;
    const a = { who: 'Q', X, Y, facing: Math.sign(v), look: LK[lk], sc: 0.94 };
    a.pose = K.walkPose(Math.abs(v * t) / MH, { lean: 0.04, stride: 0.5 });
    out.push(a);
  }
  return out;
}
// passers-by close to the lens (soft): they cross the frame in the travelling shots
function nearPassers(t, list) {
  return list.map(([X0, v, lk, t0]) => {
    const a = { who: 'N', X: X0 + v * (t - t0), Y: GY + 230, facing: Math.sign(v), look: LK[lk], sc: 1.12, soft: true };
    a.pose = K.walkPose(Math.abs(v * (t - t0)) / MH, { lean: 0.04, stride: 0.5 });
    return a;
  });
}
function marketSet(ctx, cam, t, P, actors, o = {}) {
  sky(ctx, cam, t, P);
  far(ctx, cam, P);
  const list = [];
  list.push({ Y: FB - 2, f: () => facadeSprite(ctx, cam, A.houses) });
  for (const [X, h, ph] of [[-1180, 620, 0], [-160, 600, 1.3], [760, 640, 2.1], [1700, 620, 3]]) list.push({ Y: FB - 3, f: () => palm(ctx, cam, t, X, FB - 30, h, P, ph) });
  ground(ctx, cam, A.lane, FB - 4, P.grade, 0);
  for (const S of BACKS) {
    list.push({ Y: BY - 0.6, f: () => awning(ctx, cam, t, S.X, S.w, BY, 400, S.c1, S.c2, S.X * 0.01) });
    list.push({ Y: BY - 0.4, f: () => backTable(ctx, cam, S) });
  }
  for (const v of vendors(t)) list.push({ Y: v.Y, f: () => man(ctx, cam, v, P) });
  list.push({ Y: MAIN.Y - 0.6, f: () => awning(ctx, cam, t, MAIN.X, MAIN.w + 40, MAIN.Y, 440, '#c8902e', '#f2e6c8', 3) });
  list.push({ Y: MAIN.Y - 0.4, f: () => counter(ctx, cam, t) });
  doves(ctx, cam, t, list, o.doveX ?? -700, 5, GY + 40);
  for (const a of [...(o.bg ? passers(t, ...(o.bgList ? [o.bgList] : [])) : []), ...actors]) {
    list.push({ Y: a.Y, f: () => {
      if (a.soft) soft(ctx, 0.35, (c) => man(c, cam, a, P)); else man(ctx, cam, a, P);
      if (a.draw) a.draw(ctx, cam, a);
    } });
  }
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  finish(ctx, cam, t, P);
  for (const f of o.flyAt || []) flyingDoves(ctx, cam, t, f, 7, o.flyY || 640);
}

// ------------------------------------------------------------------ the two men
const XS = 140;                                    // where the man stands before the stall
const VS = 75;                                     // his calm pace when he goes his way
const XMEET = XS - VS * (41.6 - 22.75);            // where he is when the seller reaches him
// a small empty cloth bag tied at his waist (his need), swinging a little with his steps
function waistBag(ctx, cam, a) {
  if ((a.alpha ?? 1) < 0.05) return;
  const p = scrOf(cam, bodyPt(a, [0.05, -0.47])), s = a.s, sw = (a.pose.sway || 0) * 0.12;
  ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(sw * a.facing + 0.05 * a.facing); ctx.scale(a.facing, 1);
  ctx.fillStyle = '#b8a07a'; ctx.beginPath(); ctx.moveTo(-0.02 * s, 0); ctx.quadraticCurveTo(-0.034 * s, 0.06 * s, -0.016 * s, 0.1 * s);
  ctx.quadraticCurveTo(0.004 * s, 0.112 * s, 0.022 * s, 0.096 * s); ctx.quadraticCurveTo(0.03 * s, 0.05 * s, 0.018 * s, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#5a4428', 0.55); ctx.lineWidth = Math.max(1, s * 0.003);
  ctx.beginPath(); ctx.moveTo(-0.012 * s, 0.02 * s); ctx.quadraticCurveTo(-0.004 * s, 0.06 * s, -0.01 * s, 0.09 * s); ctx.moveTo(0.008 * s, 0.025 * s); ctx.quadraticCurveTo(0.014 * s, 0.06 * s, 0.01 * s, 0.085 * s); ctx.stroke();
  ctx.fillStyle = '#6a5034'; ctx.fillRect(-0.024 * s, -0.004 * s, 0.046 * s, 0.01 * s);
  ctx.restore();
}
const BASKET_HELD = (a) => { const p0 = handScr(a, 0), p1 = handScr(a, 1); return [(p0[0] + p1[0]) / 2 + a.facing * a.s * 0.01, (p0[1] + p1[1]) / 2 + a.s * 0.075]; };
function asker(t) {
  const a = { who: 'S', X: XS, Y: GY + 2, facing: 1, look: LK.S, sc: 1, patch: true };
  const CH = [0.065, -0.66];
  if (t < 13.2) {
    a.X = XS - 118 * (13.2 - t);
    walk(a, a.X + 3000, 0.04);
  } else if (t < 22.4) {
    const greet = pulse(t, 13.35, 13.75, 14.0, 14.35);
    const ask = io(t, 14.25, 14.75) * (1 - io(t, 16.5, 17.1));
    const tempt = pulse(t, 17.6, 18.3, 18.75, 19.45);
    const chest = io(t, 19.5, 20.1);
    const bow = pulse(t, 20.25, 20.75, 21.05, 21.6);
    let hn = mixP(REST[1], CH, greet);
    hn = mixP(hn, [0.29, -0.6], ask);
    hn = mixP(hn, [0.25, -0.63], tempt * 0.7);
    hn = mixP(hn, CH, chest);
    a.pose = K.standPose({ lean: 0.02 + 0.03 * ask + 0.05 * tempt + 0.06 * bow, hands: [REST[0], hn], headTilt: -0.04 * ask - 0.05 * tempt + 0.16 * bow + 0.04 * chest + breathe(t) });
  } else if (t < 41.6) {
    a.facing = turn(t, 22.4, 1, -1, 0.35);
    if (t < 22.75) a.pose = K.standPose({ hands: [REST[0], CH], headTilt: 0.06 });
    else {
      a.X = XS - VS * (t - 22.75);
      walk(a, VS * (t - 22.75), 0.03);
      const keep = 1 - io(t, 22.75, 23.6);                       // his hand leaves his chest as he walks
      a.pose.hands[1] = mixP(a.pose.hands[1], CH, keep);
    }
  } else {
    // he hears the steps behind him and turns; takes the basket in both hands, to his chest; bows his head; goes his way
    a.X = XMEET;
    const reach = io(t, 42.6, 43.0), take = io(t, 43.1, 43.6), bow = pulse(t, 43.8, 44.3, 44.6, 45.0);
    if (t < 45.0) {
      a.facing = turn(t, 41.6, -1, 1, 0.35);
      let hn = mixP(REST[1], [0.3, -0.6], reach), hf = mixP(REST[0], [0.27, -0.59], reach);
      hn = mixP(hn, [0.17, -0.62], take); hf = mixP(hf, [0.14, -0.6], take);
      a.pose = K.standPose({ lean: 0.02 + 0.05 * reach * (1 - take) + 0.07 * bow, hands: [hf, hn], headTilt: 0.04 + 0.04 * reach + 0.16 * bow + breathe(t) });
    } else {
      a.facing = turn(t, 45.0, 1, -1, 0.35);
      if (t < 45.35) a.pose = K.standPose({ hands: [[0.14, -0.6], [0.17, -0.62]], headTilt: 0.05 });
      else { a.X = XMEET - 60 * (t - 45.35); walk(a, 60 * (t - 45.35), 0.03); a.pose.hands = [[0.14, -0.6], [0.17, -0.62]]; }
    }
  }
  a.draw = (ctx, cam, m) => {
    waistBag(ctx, cam, m);
    if (t >= 43.0) { const p = BASKET_HELD(m); dateBasket(ctx, p[0], p[1], 0.095 * m.s, 0, 1); }
  };
  return a;
}
function seller(t) {
  const a = { who: 'T', X: MPOS.X, Y: MPOS.Y, facing: -1, look: LK.T, sc: 1 };
  const CARRY = [[0.2, -0.56], [0.24, -0.57]];
  if (t < 39.2) {
    const busy = 1 - io(t, 12.55, 13.1);                          // he arranges his dates, then looks up at the man
    const g = Math.sin(t * 2.6), g2 = Math.cos(t * 2.6);
    let hn = mixP([0.2, -0.35], [0.27 + 0.035 * g, -0.39 + 0.02 * g2], busy), hf = mixP([0.16, -0.34], [0.23 - 0.02 * g, -0.37], busy);
    const hes = io(t, 16.05, 16.65) * (1 - io(t, 21.8, 22.6));     // he hesitates: a hand to his beard, eyes down
    hn = mixP(hn, [0.1, -0.8], hes);
    const look = io(t, 37.9, 38.35);                               // later he looks after the man and takes a basket
    const reach = io(t, 38.4, 38.8), lift = io(t, 38.8, 39.2);
    hn = mixP(hn, [0.3, -0.37], reach); hf = mixP(hf, [0.28, -0.36], reach);
    hn = mixP(hn, CARRY[1], lift); hf = mixP(hf, CARRY[0], lift);
    a.pose = K.standPose({ lean: 0.05 * busy + 0.06 * reach * (1 - lift), hands: [hf, hn], headTilt: 0.16 * busy + 0.13 * hes - 0.05 * look + 0.05 * reach * (1 - lift) + breathe(t, 2) });
  } else if (t < 41.0) {
    // round the end of his counter and out into the lane, the basket held before him
    if (t < 40.2) { a.X = K.lerp(MPOS.X, 300, K.prog(t, 39.2, 40.2)); }
    else { const u = K.prog(t, 40.2, 41.0); a.X = K.lerp(300, 175, u); a.Y = K.lerp(MPOS.Y, GY + 6, u); }
    walk(a, (t - 39.2) * 165, 0.05);
    a.pose.hands = CARRY;
  } else {
    // further down the lane: he reaches the man and gives him the basket; a hand on his chest; he goes back to his stall
    const XM = XMEET + 215;
    a.Y = GY + 6;
    if (t < 42.2) { a.X = XM + 165 * (42.2 - t); walk(a, 165 * (t - 41.0), 0.05); a.pose.hands = CARRY; }
    else if (t < 44.7) {
      a.X = XM;
      const give = io(t, 42.25, 42.8) * (1 - io(t, 43.05, 43.5)), chest = io(t, 43.55, 44.1);
      let hn = mixP(CARRY[1], [0.33, -0.6], give), hf = mixP(CARRY[0], [0.3, -0.59], give);
      if (t > 43.05) { hn = mixP(hn, REST[1], io(t, 43.05, 43.5)); hf = mixP(hf, REST[0], io(t, 43.05, 43.5)); }
      hn = mixP(hn, [0.065, -0.66], chest);
      a.pose = K.standPose({ lean: 0.03 + 0.06 * give + 0.03 * chest, hands: [hf, hn], headTilt: 0.06 + 0.05 * give + 0.08 * chest + breathe(t, 2) });
    } else {
      a.facing = turn(t, 44.7, -1, 1, 0.35);
      if (t < 45.05) a.pose = K.standPose({ hands: [REST[0], [0.065, -0.66]], headTilt: 0.08 });
      else { a.X = XM + 120 * (t - 45.05); walk(a, 120 * (t - 45.05), 0.04); }
    }
  }
  a.draw = (ctx, cam, m) => {
    if (t >= 38.8 && t < 43.0) { const p = BASKET_HELD(m); dateBasket(ctx, p[0], p[1], 0.095 * m.s, 0, 1); }
  };
  return a;
}
const walk = (a, dist, lean = 0.05) => { a.pose = K.walkPose(dist / MH, { lean, stride: 0.5 }); return a; };

// ------------------------------------------------------------------ the shots
const TOPC = [W / 2, 420];
const STACK = { c2a: [W / 2, 462], c2b: [W / 2, 588], c2c: [W / 2, 714] };    // the three captions build up, one under the other
const both = (t) => [asker(t), seller(t)];
// cover: he asks with an open hand before the date stall (the seller is out of the frame)
function S0(ctx, t) {
  const ts = 15.2 + 0.2 * t;
  const cam = cl(168 + 3 * t, 2.3 + 0.01 * t, 2150);
  marketSet(ctx, cam, ts, todAt(ts), both(ts));
}
// a morning market lane; the man walks in (the camera cranes down and follows him)
function S1(ctx, t) {
  const cam = cl(kf(t, [[1.0, -760], [11.8, 60]]), kf(t, [[1.0, 0.78], [11.8, 1.25]]), kf(t, [[1.0, 1680], [11.8, 1760]]));
  marketSet(ctx, cam, t, todAt(t), [...both(t), ...nearPassers(t, [[-1500, 150, 'Q4', 3.0], [600, -160, 'Q2', 7.4]])], { bg: true, flyAt: [1.6], doveX: -900 });
  ANCH.nar = TOPC;
}
// at the stall: he greets and asks once; the seller looks up, then hesitates
function S2(ctx, t) {
  const cam = cl(kf(t, [[11.5, 300], [17.3, 332]]), kf(t, [[11.5, 1.68], [17.3, 1.82]]), kf(t, [[11.5, 1860], [17.3, 1880]]));
  marketSet(ctx, cam, t, todAt(t), both(t), { doveX: -500 });
  ANCH.said = TOPC;
}
// close on him: the hand rises again, stops, comes to his chest; he bows his head
function S3(ctx, t) {
  const cam = cl(kf(t, [[17.0, 150], [21.6, 138]]), kf(t, [[17.0, 2.6], [21.6, 2.76]]), kf(t, [[17.0, 2020], [21.6, 2040]]));
  marketSet(ctx, cam, t, todAt(t), [asker(t)]);
  ANCH.c1 = TOPC;
}
// he turns away and goes his way (the camera pans with him; the stall stays out of the frame)
function S4a(ctx, t) {
  const cam = cl(kf(t, [[21.4, 112], [23.0, 96], [26.9, -150]]), 2.25, 1960);
  marketSet(ctx, cam, t, todAt(t), [asker(t)]);
  Object.assign(ANCH, { c2a: STACK.c2a });
}
// while he goes his way the men in the lane walk the other way (they cross him: nobody walks beside him)
const CROSS = [[-366 - 85 * 29.5, 85, 'Q1', FB + 40], [-704 - 80 * 34.0, 80, 'Q4', FB + 56], [-216 - 70 * 27.5, 70, 'Q2', FB + 48], [-930 - 90 * 36.6, 90, 'Q3', FB + 44]];
// travelling: he walks on through the market, calm; men pass close to the lens
function S4b(ctx, t) {
  const a = asker(t);
  const cam = cl(a.X - 70, 1.45, 1820);
  const ax0 = XS - VS * (26.6 - 22.75);
  marketSet(ctx, cam, t, todAt(t), [a, ...nearPassers(t, [[ax0 - 700, 170, 'Q3', 26.6], [ax0 + 200, -220, 'Q2', 29.4]])], { bg: true, bgList: CROSS, doveX: -900 });
  Object.assign(ANCH, { c2a: STACK.c2a, c2b: STACK.c2b });
}
// wide over the lane: he is one man among the others, walking on; doves rise
function S4c(ctx, t) {
  const cam = cl(kf(t, [[32.1, -640], [38.1, -880]]), kf(t, [[32.1, 0.92], [38.1, 0.88]]), kf(t, [[32.1, 1640], [38.1, 1650]]));
  marketSet(ctx, cam, t, todAt(t), [asker(t)], { bg: true, bgList: CROSS, flyAt: [33.0], doveX: -1000 });
  Object.assign(ANCH, { c2a: STACK.c2a, c2b: STACK.c2b, c2c: STACK.c2c });
}
// back at the stall: the seller looks after him, lifts a basket of dates and comes out from behind his counter
function S5a(ctx, t) {
  const cam = cl(kf(t, [[37.5, 432], [41.2, 296]]), kf(t, [[37.5, 1.72], [41.2, 1.66]]), kf(t, [[37.5, 1870], [41.2, 1860]]));
  marketSet(ctx, cam, t, todAt(t), [seller(t)]);
}
// further down the lane: he reaches the man and gives him the basket with both hands
function S5b(ctx, t) {
  const cam = cl(kf(t, [[40.8, XMEET + 140], [45.8, XMEET + 100]]), kf(t, [[40.8, 1.74], [45.8, 1.9]]), kf(t, [[40.8, 1880], [45.8, 1900]]));
  marketSet(ctx, cam, t, todAt(t), both(t), { doveX: -1500 });
}
// wide, the camera rises over the market; they part; doves; the hadith pages come over it
function S6(ctx, t) {
  const u = K.ease.outCubic(K.prog(t, 45.4, 64));
  const cam = cl(K.lerp(XMEET + 100, -760, u), K.lerp(1.8, 0.78, u), K.lerp(1900, 1690, u));
  marketSet(ctx, cam, t, todAt(t), both(t), { bg: true, flyAt: [47.4, 55.6], doveX: -1400 });
}
const SHOTS = [[0, S0, 0], [1.0, S1, 0.9], [11.8, S2, 0.6], [17.0, S3, 0], [21.6, S4a, 0.4], [26.6, S4b, 0.5], [32.4, S4c, 0.6],
  [37.8, S5a, 0.6], [41.0, S5b, 0.4], [45.6, S6, 0.6]];
function draw(ctx, t) {
  for (const k in ANCH) delete ANCH[k];
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][0]) i--;
  const nb = SHOTS[i + 1], pb = SHOTS[i];
  if (nb && nb[2] > 0 && t > nb[0] - nb[2] / 2) return blend(ctx, t, pb[1], nb[1], K.prog(t, nb[0] - nb[2] / 2, nb[0] + nb[2] / 2));
  if (i > 0 && pb[2] > 0 && t < pb[0] + pb[2] / 2) return blend(ctx, t, SHOTS[i - 1][1], pb[1], K.prog(t, pb[0] - pb[2] / 2, pb[0] + pb[2] / 2));
  pb[1](ctx, t);
}
function blend(ctx, t, Af, Bf, u) {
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
  style: 'story_market', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 200, bottom: 1120 }, hookBias: 0.0,
  endRegion: { top: 220, bottom: 1130 }, endBias: 0.2,
  scrim: 0.42, vignette: 0.45, grain: 0.045,
};
