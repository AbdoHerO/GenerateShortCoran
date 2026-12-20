// h5036 «لك بها يوم القيامة سبعمائة ناقة كلها مخطومة» : STORY EPISODE (a narrated event, a short film).
// The hadith (Abu Mas'ud, Muslim): «جاء رجل إلى النبي ﷺ بناقة مَخْطُومَةٍ، فقال: هذه في سبيل الله، فقال رسول الله ﷺ: لك بها يوم
// القيامة سبعمائة ناقة كلها مخطومة». HadeethEnc: «مخطومة، أي مشدودة بحبل، وهو قريب من الزمام التي تشد به الناقة»; «بناقة مخطومة:
// مجعولة في رأسها الخطام»; «هذه في سبيل الله: أي مجعولة فيه»; «الخطام له قيمة وجمال وزيادة في الناقة».
// The film, in the hadith's order (neutral staging only: the road, the town, the light, walking, waiting):
//   0 cover   morning on the road to the town: the man walks ahead, leading his she-camel by its nose-rein (the khitam);
//             the palms and the low houses of the town on the horizon
//   1 «عن أبي مسعود …» wide: the valley at sunrise, the tiny man and his camel on the road
//   2 «جاء رجل إلى النبي ﷺ بناقة مخطومة،» tracking beside them; then close on the camel's head: the braided rein
//             (the khitam) round her muzzle, taut to his hand; then the town lane: they come between the houses and stop
//   3 «فقال: هذه في سبيل الله،» two-shot: his far hand on her cheek («this one»), his near palm opened forward (to the
//             right, out of the frame: the one he speaks to is never shown)
//   4 «فقال رسول الله ﷺ :» close: he lifts his head and listens; the camel chews beside his shoulder
//   5 «لك بها يوم القيامة سبعمائة ناقة كلها مخطومة» close on his hand and her bridled head; the camera draws back: the man
//             and his ONE camel in the lane, in the warm light (the reward is of the unseen: it stays words in the caption;
//             no other camel, no count, nothing of the Hereafter is drawn)
//   6 he lowers his head, a hand on his chest; she lowers her head to him
//   7 golden light over the lane: the man and his camel; doves; the hadith pages, the source, the brand.
// The Prophet ﷺ is NEVER shown in any form: no figure, hand, shadow, seat or empty place stands for him; nobody else is in
// the film; the man faces the right edge of the frame and the camera never looks there. One faceless adult man (teal robe,
// brown cloak, white head-cloth, black beard); the she-camel is pale sand with a braided rust-red rein. Nothing for Allah.
// No text here: every string comes from render_data.
const MH = 360, GY = 300, CH = 400, FB = 236, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX, LO, LOX;
const ANCH = {}, A = {}, F = {};
const LOOK = { skin: '#b4835c', beard: '#1c140e', robe: '#2f5e66', robe2: '#8a5a34', cloak: true, wrap: '#f6f1e6', wrapStyle: 'ghutra', trousers: '#4a4234' };
const CAMEL_COL = '#c2905f', KHITAM = '#a33a22', KHITAML = '#e0a070';

// ------------------------------------------------------------------ time of day
const BASEP = { top: '#4b7cba', mid: '#8db2d6', low: '#e7d8bf', hor: '#f7d9aa', sunA: 1, sunX: 0.5, sunH: 300, cw: 0.2, cloudA: 0.6,
  grade: '#ffe9cc', gradeA: 0.12, rim: '#ffd9a2', rimA: 0.6, key: '#fff0d2', keyA: 0.18, dir: -1, hazeC: '#f3dcb8', hazeA: 0.3,
  dust: 0.2, shadowA: 0.42, glowC: '#ffe0a8', glowA: 0.1, shadowL: 1 };
const T = (o) => ({ ...BASEP, ...o });
const TOD = {
  sunrise: T({ top: '#3a5a96', mid: '#8a98bc', low: '#f0b88e', hor: '#ffcf8e', sunX: 0.12, sunH: 120, cw: 0.7, grade: '#ffd8b0', gradeA: 0.2,
    rim: '#ffc888', rimA: 0.85, key: '#ffdcb0', keyA: 0.16, dir: -1, hazeC: '#f0c09a', hazeA: 0.38, dust: 0.3, glowC: '#ffb870', glowA: 0.18, shadowL: 1.8 }),
  morning: T({ top: '#3f6eae', mid: '#8aaed2', low: '#efd4ae', hor: '#ffd9a2', sunX: 0.14, sunH: 360, cw: 0.4, grade: '#ffe2c0', gradeA: 0.16,
    rim: '#ffd8a4', rimA: 0.8, key: '#ffe6c6', keyA: 0.18, dir: -1, hazeC: '#f2cfa6', hazeA: 0.36, dust: 0.28, glowC: '#ffd09a', glowA: 0.12, shadowL: 1.5 }),
  after: T({ top: '#4470b0', mid: '#93b4d2', low: '#efd6b0', hor: '#f6d4a0', sunX: 0.84, sunH: 600, cw: 0.35, grade: '#ffe6c8', gradeA: 0.15,
    rim: '#ffdcae', rimA: 0.65, key: '#fff0d2', keyA: 0.2, dir: 1, dust: 0.28, glowA: 0.08, shadowL: 1.0 }),
  golden: T({ top: '#3f5a96', mid: '#a88a98', low: '#f2b07a', hor: '#ffd08a', sunX: 0.84, sunH: 260, cw: 0.9, grade: '#ffc890', gradeA: 0.26,
    rim: '#ffc27a', rimA: 0.9, key: '#ffd8a8', keyA: 0.2, dir: 1, hazeC: '#f0b080', hazeA: 0.34, dust: 0.42, glowC: '#ffb868', glowA: 0.18, shadowL: 1.7 }),
};
function todAt(t) {
  return K.palAt(t, [[0, TOD.morning], [16.5, TOD.morning], [22, TOD.after], [30, TOD.after], [38, TOD.golden], [59, TOD.golden]]);
}


// ------------------------------------------------------------------ helpers (from h3152)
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
const light = (P, o = {}) => ({ dir: o.dir ?? P.dir, rim: P.rim, rimA: (o.rimA ?? P.rimA), key: P.key, keyA: P.keyA, amb: '#ffe8c4', ambA: 0.04, shadow: '#24182a', tex: 0.12 });
function handScr(a, i) { const h = a.pose._hands?.[i] || a.pose.hands[i]; return [a.sx + a.facing * h[0] * a.s, a.sy + h[1] * a.s]; }
function castShadow(ctx, sx, sy, s, P, al = 1, w = 0.16) {
  const L = P.shadowL;
  if (L <= 0.05) return;
  ctx.save(); ctx.globalAlpha = 0.2 * Math.min(1, L) * al;
  ctx.translate(sx, sy); ctx.transform(1, 0, -P.dir * L * 0.9, 0.12, 0, 0);
  ctx.drawImage(K.glowSprite('#1a0e06'), -s * w, -s * 1.0, s * w * 2, s * 1.0);
  ctx.restore();
}
function soft(dst, q, fn) {
  LOX.setTransform(1, 0, 0, 1, 0, 0); LOX.globalAlpha = 1; LOX.globalCompositeOperation = 'source-over'; LOX.clearRect(0, 0, LO.width, LO.height);
  LOX.setTransform(q, 0, 0, q, 0, 0); fn(LOX); LOX.setTransform(1, 0, 0, 1, 0, 0);
  dst.save(); dst.imageSmoothingEnabled = true; dst.imageSmoothingQuality = 'high';
  dst.drawImage(LO, 0, 0, W * q, H * q, 0, 0, W, H); dst.restore();
}

// ------------------------------------------------------------------ painting (from h3152: the Hijaz hills, the plain and the road)
function paintClouds() {
  const base = K.paintSky({ w: 2160, h: 900, seed: 83, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.2, y1: 0.78, cover: 0.3, col: '#c9cfdc', lit: '#ffffff', litBottom: 0.75, sx: 760, sy: 64, flat: false } });
  return [base, K.tint(base, '#ff9c70', 0.6, { lift: '#ff8a70', liftA: 0.14 })];
}
// the hills of the Hijaz: a far hazy range, a dark rocky ridge (lava hills), a reddish nearer ridge; the plain and the road
function paintLand() {
  const far = K.paintRidge({ w: 2600, h: 760, seed: 11, top: 300, amp: 230, cells: 5, oct: 4, stops: [[0, '#9a8698'], [0.5, '#8a7888'], [1, '#7a6a7a']], paint: 0.6, rim: { col: '#ffe0c0', a: 0.35, w: 2 } });
  A.far = { variants: [far.c], p: 0.06, x0: -1300, y0: -640, tile: true };
  const mid = K.paintRidge({ w: 2600, h: 700, seed: 29, top: 260, amp: 190, cells: 7, oct: 5, stops: [[0, '#5e4a48'], [0.4, '#4e3e3e'], [1, '#463838']], paint: 0.85, rim: { col: '#ffd4a8', a: 0.5, w: 2.5 },
    deco: (x, ry) => { for (let i = 0; i < 260; i++) { const cx = K.rnd(i, 30) * 2600, cy = ry(cx) + 20 + K.rnd(i, 31) * 380; x.fillStyle = K.rgba(K.rnd(i, 32) > 0.5 ? '#2e2424' : '#7a6058', 0.35); x.beginPath(); x.ellipse(cx, cy, 6 + 16 * K.rnd(i, 33), 3 + 6 * K.rnd(i, 34), 0, 0, K.TAU); x.fill(); } } });
  A.mid = { variants: [mid.c], p: 0.18, x0: -1300, y0: -520, tile: true };
  const near = K.paintRidge({ w: 2600, h: 600, seed: 47, top: 300, amp: 90, cells: 4, oct: 3, stops: [[0, '#b27e56'], [0.4, '#a2704c'], [1, '#946446']], paint: 0.9, rim: { col: '#ffe4c0', a: 0.55, w: 2.5 },
    deco: (x, ry) => { x.strokeStyle = 'rgba(80,50,30,0.25)'; x.lineWidth = 2; for (let i = 0; i < 80; i++) { const cx = K.rnd(i, 50) * 2600, cy = ry(cx) + 10 + K.rnd(i, 51) * 200; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + 20 + 30 * K.rnd(i, 52), cy + 40 + 60 * K.rnd(i, 53)); x.stroke(); } } });
  A.near = { variants: [near.c], p: 0.4, x0: -1300, y0: -360, tile: true };
  // the plain: sand and gravel, the beaten track along the lane (world Y GY-60 .. GY+90)
  const [c, x] = K.mk(2400, 1500);
  const g = x.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, '#d9b98c'); g.addColorStop(0.25, '#cfae80'); g.addColorStop(1, '#a8845c');
  x.fillStyle = g; x.fillRect(0, 0, 2400, 1500);
  for (let i = 0; i < 1000; i++) {
    const cx = K.rnd(i, 61) * 2400, cy = Math.pow(K.rnd(i, 62), 0.9) * 1500, L = (20 + K.rnd(i, 63) * 80) * (0.6 + cy / 900);
    const col = K.shade('#c8a478', (K.rnd(i, 64) - 0.5) * 0.22);
    for (const ox of [-2400, 0, 2400]) K.dab(x, cx + ox, cy, L, 3 + cy / 300, 0, col, 0.25, i + 7000, 3);
  }
  const TY = 60 + (GY - 60) - 36;   // canvas y of the lane (the canvas top is at world Y 60)
  x.fillStyle = 'rgba(120,80,46,0.13)'; x.fillRect(0, TY - 20, 2400, 170);
  x.fillStyle = 'rgba(255,236,200,0.10)'; x.fillRect(0, TY + 60, 2400, 18);
  for (let i = 0; i < 220; i++) { const cx = K.rnd(i, 66) * 2400, cy = TY + K.rnd(i, 67) * 150; x.fillStyle = 'rgba(96,62,36,0.18)'; x.beginPath(); x.ellipse(cx, cy, 10, 3.4, 0, 0, K.TAU); x.fill(); }
  for (let i = 0; i < 700; i++) {
    const cx = K.rnd(i, 70) * 2400, cy = 8 + Math.pow(K.rnd(i, 71), 0.8) * 1490, r = (1.2 + K.rnd(i, 72) * 3) * (0.6 + cy / 900);
    x.fillStyle = K.rgba('#4a3020', 0.22); x.beginPath(); x.ellipse(cx + r * 0.3, cy + r * 0.3, r * 1.3, r * 0.6, 0, 0, K.TAU); x.fill();
    x.fillStyle = K.shade(K.rnd(i, 73) > 0.7 ? '#5a4a48' : '#a8865e', (K.rnd(i, 74) - 0.5) * 0.3); x.beginPath(); x.ellipse(cx, cy, r * 1.2, r * 0.7, 0, 0, K.TAU); x.fill();
  }
  A.ground = { variants: [c], p: 1, x0: -1200, y0: 60, tile: true };
}

// ------------------------------------------------------------------ the town lane (from h4719: mud-brick houses, palms)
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
    x.fillStyle = '#3a2618'; x.fillRect(wx, wy, 44, 52); x.fillStyle = '#7a5434'; x.fillRect(wx - 26, wy, 24, 52);
    x.strokeStyle = K.rgba('#2a1a10', 0.5); x.lineWidth = 2; x.strokeRect(wx - 26, wy, 24, 52);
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
  door(-LANE.x0 + DOOR.X, false, '#6e4a2c');
  door(-LANE.x0 - 1150, false, '#7a5634'); door(-LANE.x0 + 1260, false, '#6a4a30'); door(-LANE.x0 + 2420 - 1900, false, '#7e5a36');
  // the mud bench (mastaba) beside the door
  const bx = -LANE.x0 + 140;
  x.fillStyle = '#c4a47e'; x.fillRect(bx, -58, 260, 58);
  x.fillStyle = K.shade('#c4a47e', 0.14); x.fillRect(bx - 4, -64, 268, 10);
  x.fillStyle = K.rgba('#2a1a10', 0.2); x.fillRect(bx, -6, 260, 6);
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

// ------------------------------------------------------------------ sky, land, grade, scenery (from h3152)
function sky(ctx, cam, t, P) {
  const hz = cam.hy - 40 * cam.z, g = ctx.createLinearGradient(0, hz - 1500, 0, hz + 30);
  g.addColorStop(0, P.top); g.addColorStop(0.45, P.mid); g.addColorStop(0.82, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, Math.max(0, Math.min(H, hz + 260)));
  if (P.sunA > 0.01) { const sx = P.sunX * W - cam.x * 0.01, sy = hz - P.sunH; K.glow(ctx, sx, sy, 480, P.glowC, 0.28 * P.sunA); K.sun(ctx, sx, sy, 28, P.sunA, { col: '#fff3d6', halo: P.glowC }); }
  const y = hz - 1450, drift = -(t * 8 + cam.x * 0.03);
  for (const [i, a] of [[0, 1 - P.cw], [1, P.cw]]) {
    if (a * P.cloudA < 0.01) continue;
    ctx.save(); ctx.globalAlpha = a * P.cloudA;
    const c = A.clouds[i], cw = c.width;
    for (let x = ((drift % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(c, x, y, cw, c.height);
    ctx.restore();
  }
}
function land(ctx, cam, t, P) {
  K.drawLayer(ctx, cam, A.far, 0);
  K.haze(ctx, cam.hy - 120 * cam.z, 140, P.hazeC, P.hazeA);
  K.drawLayer(ctx, cam, A.mid, 0);
  K.haze(ctx, cam.hy - 50 * cam.z, 100, P.hazeC, P.hazeA * 0.8);
  K.drawLayer(ctx, cam, A.near, 0);
  K.drawLayer(ctx, cam, A.townR, 0);
  K.haze(ctx, cam.hy + 20 * cam.z, 70, P.hazeC, P.hazeA * 0.6);
  K.drawLayer(ctx, cam, A.ground, 0);
}
function grade(ctx, P) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.gradeA; ctx.fillStyle = P.grade; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function finish(ctx, cam, t, P) {
  grade(ctx, P);
  if (P.glowA > 0) K.glow(ctx, P.sunX * W, cam.hy - 40 * cam.z - P.sunH * 0.6, 1300, P.glowC, P.glowA, 'lighter', 0.55);
  if (P.dust > 0.02) K.motes(ctx, t, { n: 26, y0: 500, y1: 1700, col: '#ffe8bf', a: P.dust, r: [1.2, 3], rise: 8, seed: 93 });
}
// an acacia (samur): a forked trunk under a flat, wide crown
function acacia(ctx, cam, t, X, Y, h, P, i) {
  const [x, y, z] = K.proj(cam, X, Y, 1), hh = h * z;
  if (x < -300 * z || x > W + 300 * z) return;
  const sw = Math.sin(t * 0.7 + i) * 2 * z;
  ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), x - 140 * z, y - 12 * z, 280 * z, 24 * z); ctx.restore();
  ctx.strokeStyle = '#4e3a2a'; ctx.lineCap = 'round';
  ctx.lineWidth = 12 * z; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x - 6 * z, y - hh * 0.4, x - 40 * z, y - hh * 0.8); ctx.stroke();
  ctx.lineWidth = 8 * z; ctx.beginPath(); ctx.moveTo(x - 4 * z, y - hh * 0.35); ctx.quadraticCurveTo(x + 30 * z, y - hh * 0.6, x + 60 * z, y - hh * 0.82); ctx.stroke();
  ctx.lineWidth = 5 * z; ctx.beginPath(); ctx.moveTo(x - 20 * z, y - hh * 0.62); ctx.lineTo(x - 90 * z, y - hh * 0.86); ctx.stroke();
  const leaf = K.mix('#5e6a3a', P.hazeC, 0.12);
  for (let k = 0; k < 9; k++) {
    const cx = x + (k - 4) * 26 * z + sw, cy = y - hh * 0.88 - Math.sin((k / 8) * Math.PI) * 22 * z;
    ctx.fillStyle = k % 2 ? leaf : K.shade(leaf, -0.18); ctx.beginPath(); ctx.ellipse(cx, cy, 52 * z, 20 * z, 0, 0, K.TAU); ctx.fill();
  }
  ctx.fillStyle = K.rgba('#fff0c0', 0.2); ctx.beginPath(); ctx.ellipse(x + sw - 10 * z, y - hh * 0.95, 110 * z, 10 * z, 0, 0, K.TAU); ctx.fill();
}
function boulder(ctx, cam, X, Y, r, P, i) {
  const [x, y, z] = K.proj(cam, X, Y, 1), R = r * z;
  if (x < -R * 2 || x > W + R * 2) return;
  ctx.save(); ctx.globalAlpha = 0.4; ctx.drawImage(K.glowSprite('#000000'), x - R * 1.6, y - R * 0.25, R * 3.2, R * 0.5); ctx.restore();
  const col = K.shade(K.rnd(i, 5) > 0.5 ? '#6a5048' : '#8a6a54', (K.rnd(i, 6) - 0.5) * 0.2);
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x - R * 1.3, y); ctx.quadraticCurveTo(x - R * 1.2, y - R * 0.9, x - R * 0.2, y - R * (1 + 0.3 * K.rnd(i, 7)));
  ctx.quadraticCurveTo(x + R * 1.1, y - R * 0.8, x + R * 1.25, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.rgba('#ffe8c8', 0.25); ctx.beginPath(); ctx.ellipse(x - R * 0.4 * P.dir, y - R * 0.75, R * 0.5, R * 0.18, -0.2, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.rgba('#1a1010', 0.25); ctx.beginPath(); ctx.ellipse(x + R * 0.5 * P.dir, y - R * 0.3, R * 0.6, R * 0.3, 0, 0, K.TAU); ctx.fill();
}
// scenery along the road: acacias and boulders at fixed world places (behind and in front of the lane)
function scenery(ctx, cam, t, P, list) {
  const z = cam.z, Xa = cam.x - cam.cx / z - 600, Xb = cam.x + (W - cam.cx) / z + 600;
  for (let k = Math.floor(Xa / 700); k <= Math.ceil(Xb / 700); k++) {
    const X = k * 700 + 300 * K.rnd(k, 1);
    if (K.rnd(k, 2) < 0.55) { const Y = GY - 70 - 60 * K.rnd(k, 3); list.push({ Y, f: () => acacia(ctx, cam, t, X, Y, 280 + 120 * K.rnd(k, 4), P, k) }); }
    if (K.rnd(k, 5) < 0.7) { const Y = GY - 40 - 40 * K.rnd(k, 6), X2 = X + 260; list.push({ Y, f: () => boulder(ctx, cam, X2, Y, 22 + 30 * K.rnd(k, 7), P, k) }); }
    if (K.rnd(k, 8) < 0.5) { const Y = GY + 160 + 120 * K.rnd(k, 9), X3 = X + 420; list.push({ Y, f: () => boulder(ctx, cam, X3, Y, 26 + 34 * K.rnd(k, 10), P, k + 50) }); }
  }
  // close shots: pebbles of the track at their world places
  if (z > 1.8) {
    for (let k = Math.floor(Xa / 40); k <= Math.ceil(Xb / 40); k++) {
      for (let j = 0; j < 3; j++) {
        const X = k * 40 + 40 * K.rnd(k, 20 + j), Y = GY - 40 + 260 * K.rnd(k, 30 + j), r = 1.5 + 3.5 * K.rnd(k, 40 + j);
        list.push({ Y: Y - 300, f: () => { const [x, y, zz] = K.proj(cam, X, Y, 1); if (x < -20 || x > W + 20) return; ctx.fillStyle = K.rgba('#3a2618', 0.25); ctx.beginPath(); ctx.ellipse(x + r * zz * 0.3, y + r * zz * 0.25, r * zz * 1.2, r * zz * 0.5, 0, 0, K.TAU); ctx.fill(); ctx.fillStyle = K.shade(K.rnd(k, 50 + j) > 0.6 ? '#6a5650' : '#b08c62', (K.rnd(k, 60 + j) - 0.5) * 0.3); ctx.beginPath(); ctx.ellipse(x, y, r * zz, r * zz * 0.6, 0, 0, K.TAU); ctx.fill(); } });
      }
    }
  }
}

// ------------------------------------------------------------------ town pieces (from h4719)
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


// ------------------------------------------------------------------ the she-camel (rig adapted from h65053: pacing walk, kneel / rise)
const BODY = [[0.3, -0.43], [0.37, -0.54], [0.39, -0.65], [0.32, -0.77], [0.2, -0.86], [0.08, -0.97], [-0.03, -1.02], [-0.15, -0.98], [-0.25, -0.89],
  [-0.35, -0.81], [-0.43, -0.73], [-0.46, -0.62], [-0.43, -0.5], [-0.33, -0.43], [-0.2, -0.39], [-0.04, -0.375], [0.12, -0.385], [0.24, -0.42]];
const ROOT = { fn: [0.24, -0.47], ff: [0.21, -0.47], hn: [-0.29, -0.47], hf: [-0.32, -0.47] };
const LEG = { f: [0.235, 0.235], h: [0.245, 0.24] };
const FOLD = { x: 0.36, y: -0.047 };
const KNEEL_FOOT = { fn: [0.215, -0.015], ff: [0.185, -0.015], hn: [-0.13, -0.015], hf: [-0.16, -0.015] };
const rot = (p, a) => [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)];
function bodyT(P) {
  const SF = [0.24, -0.47 + 0.36 * P.kF + (P.bob || 0)], SR = [-0.3, -0.47 + 0.39 * P.kR + (P.bob || 0)];
  const a = Math.atan2(SF[1] - SR[1], SF[0] - SR[0]), M = [(SF[0] + SR[0]) / 2, (SF[1] + SR[1]) / 2];
  return (p) => { const q = rot([p[0] + 0.03, p[1] + 0.47], a); return [M[0] + q[0], M[1] + q[1]]; };
}
function standFeet() { return { fn: [0.24, 0], ff: [0.21, 0], hn: [-0.29, 0], hf: [-0.32, 0] }; }
const CSTEP = 0.36 / 0.62;           // world distance (camel units) per pacing cycle
function walkFeet(ph) {
  const Ls = 0.36, beta = 0.62, lift = 0.07;
  const foot = (q, nx) => {
    q = ((q % 1) + 1) % 1;
    if (q < beta) return [nx + K.lerp(Ls / 2, -Ls / 2, q / beta), 0];
    const u = (q - beta) / (1 - beta);
    return [nx + K.lerp(-Ls / 2, Ls / 2, K.ease.inOutSine(u)), -lift * Math.sin(Math.PI * u)];
  };
  return { fn: foot(ph, 0.24), hn: foot(ph + 0.03, -0.29), ff: foot(ph + 0.5, 0.21), hf: foot(ph + 0.53, -0.32) };
}
function legPts(Tf, P, key) {
  const front = key[0] === 'f', r = Tf(ROOT[key]), f = P.feet[key];
  const [j] = K.ik(r, [f[0], f[1]], LEG[key[0]][0], LEG[key[0]][1], front ? -1 : 1);
  return [r, j, f];
}
function catmull(pts, closed, n = 6) {
  const out = [], N = pts.length, get = (i) => (closed ? pts[((i % N) + N) % N] : pts[Math.max(0, Math.min(N - 1, i))]);
  const segs = closed ? N : N - 1;
  for (let i = 0; i < segs; i++) {
    const p0 = get(i - 1), p1 = get(i), p2 = get(i + 1), p3 = get(i + 2);
    for (let k = 0; k < n; k++) {
      const u = k / n, u2 = u * u, u3 = u2 * u;
      out.push([0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * u + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * u2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * u3),
        0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * u + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * u2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * u3)]);
    }
  }
  if (!closed) out.push(pts[N - 1]);
  return out;
}
function poly(x, pts) { x.beginPath(); pts.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); x.closePath(); }
function tube(x, pts, ws) {
  const S = catmull(pts, false, 8), L = [], R = [];
  for (let i = 0; i < S.length; i++) {
    const u = (i / (S.length - 1)) * (pts.length - 1), k = Math.min(pts.length - 2, Math.floor(u)), w = K.lerp(ws[k], ws[k + 1], u - k);
    const a = S[Math.max(0, i - 1)], b = S[Math.min(S.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1;
    L.push([S[i][0] - (dy / d) * w, S[i][1] + (dx / d) * w]); R.push([S[i][0] + (dy / d) * w, S[i][1] - (dx / d) * w]);
  }
  poly(x, L.concat(R.reverse())); x.fill();
  for (const [p, w] of [[S[0], ws[0]], [S[S.length - 1], ws[ws.length - 1]]]) { x.beginPath(); x.arc(p[0], p[1], w, 0, K.TAU); x.fill(); }
}
function drawLeg(x, pts, key, col) {
  const front = key[0] === 'f';
  x.fillStyle = col;
  tube(x, pts, front ? [0.062, 0.034, 0.026] : [0.075, 0.036, 0.026]);
  x.beginPath(); x.arc(pts[1][0], pts[1][1], front ? 0.038 : 0.036, 0, K.TAU); x.fill();
  const f = pts[2];
  x.beginPath(); x.ellipse(f[0] + 0.018, f[1] - 0.012, 0.05, 0.02, 0, 0, K.TAU); x.fill();
}
// returns local points: {head (muzzle), neck (rope rest), seat (on the hump), rump}
function camelShape(x, P, col) {
  const Tf = bodyT(P), dark = K.shade(col, -0.3), far = K.shade(col, -0.2);
  const legs = { hf: legPts(Tf, P, 'hf'), ff: legPts(Tf, P, 'ff'), hn: legPts(Tf, P, 'hn'), fn: legPts(Tf, P, 'fn') };
  drawLeg(x, legs.hf, 'hf', dark); drawLeg(x, legs.ff, 'ff', far);
  const tb = Tf([-0.425, -0.7]), sw = P.tail || 0;
  x.strokeStyle = K.shade(col, -0.12); x.lineWidth = 0.022; x.lineCap = 'round';
  x.beginPath(); x.moveTo(tb[0], tb[1]); x.quadraticCurveTo(tb[0] - 0.05, tb[1] + 0.08, tb[0] - 0.03 + sw, tb[1] + 0.21); x.stroke();
  x.fillStyle = K.shade(col, -0.35); x.beginPath(); x.ellipse(tb[0] - 0.03 + sw, tb[1] + 0.22, 0.016, 0.035, 0.1, 0, K.TAU); x.fill();
  x.fillStyle = col; poly(x, catmull(BODY.map(Tf), true, 6)); x.fill();
  // a lighter belly and a soft shading of the hump
  const bg = x.createLinearGradient(0, -1.05, 0, -0.35); bg.addColorStop(0, K.rgba('#fff4dc', 0.14)); bg.addColorStop(0.6, K.rgba('#000000', 0)); bg.addColorStop(1, K.rgba('#3a2010', 0.18));
  x.fillStyle = bg; poly(x, catmull(BODY.map(Tf), true, 6)); x.fill();
  const B0 = Tf([0.37, -0.6]), n = P.neck || [0, 0], kn = P.kF ?? 0;
  const H0 = [B0[0] + 0.31 + n[0], B0[1] - 0.3 - 0.1 * kn + n[1]];
  const C1 = [B0[0] + 0.12 + n[0] * 0.3, B0[1] + 0.035 + n[1] * 0.2], C2 = [B0[0] + 0.25 + n[0] * 0.7, B0[1] - 0.06 + n[1] * 0.6];
  x.fillStyle = col; tube(x, [Tf([0.22, -0.68]), B0, C1, C2, H0], [0.15, 0.115, 0.08, 0.06, 0.05]);
  const ha = P.head || 0.12;
  x.save(); x.translate(H0[0], H0[1]); x.rotate(ha); x.scale(1.32, 1.32);
  x.fillStyle = col;
  poly(x, catmull([[-0.045, -0.02], [0.0, -0.046], [0.07, -0.04], [0.15, -0.022], [0.188, 0.0], [0.19, 0.022], [0.17, 0.038], [0.14, 0.05], [0.09, 0.046], [0.02, 0.05], [-0.04, 0.03]], true, 5)); x.fill();
  x.fillStyle = K.shade(col, -0.18);
  x.beginPath(); x.ellipse(-0.035, -0.036, 0.022, 0.012, -0.5, 0, K.TAU); x.fill();
  x.strokeStyle = K.rgba('#000000', 0.18); x.lineWidth = 0.006;
  x.beginPath(); x.moveTo(0.185, 0.024); x.quadraticCurveTo(0.16, 0.03, 0.13, 0.03); x.stroke();
  // the khitam (HadeethEnc: «مجعولة في رأسها الخطام»): a braided rust-red cord round the muzzle and behind the ears, a
  // small knot and tassel under the jaw where the rein is tied («الخطام له قيمة وجمال وزيادة في الناقة»)
  x.strokeStyle = K.shade(KHITAM, -0.3); x.lineWidth = 0.02;
  x.beginPath(); x.ellipse(0.11, 0.012, 0.013, 0.044, 0.15, 0, K.TAU); x.stroke();
  x.beginPath(); x.moveTo(0.11, -0.03); x.lineTo(-0.01, -0.045); x.stroke();
  x.strokeStyle = KHITAM; x.lineWidth = 0.014;
  x.beginPath(); x.ellipse(0.11, 0.012, 0.013, 0.044, 0.15, 0, K.TAU); x.stroke();
  x.beginPath(); x.moveTo(0.11, -0.03); x.lineTo(-0.01, -0.045); x.stroke();
  x.strokeStyle = K.rgba(KHITAML, 0.85); x.lineWidth = 0.005; x.setLineDash([0.008, 0.01]);
  x.beginPath(); x.moveTo(0.11, -0.03); x.lineTo(-0.01, -0.045); x.stroke(); x.setLineDash([]);
  x.fillStyle = KHITAM; x.beginPath(); x.arc(0.115, 0.055, 0.012, 0, K.TAU); x.fill();
  x.strokeStyle = K.shade(KHITAM, 0.1); x.lineWidth = 0.006;
  for (const dx of [-0.006, 0, 0.006]) { x.beginPath(); x.moveTo(0.115 + dx * 0.5, 0.062); x.lineTo(0.115 + dx, 0.1); x.stroke(); }
  x.restore();
  const muzzle = [H0[0] + Math.cos(ha) * 0.15 - Math.sin(ha) * 0.05, H0[1] + Math.sin(ha) * 0.15 + Math.cos(ha) * 0.05];
  drawLeg(x, legs.hn, 'hn', K.shade(col, -0.04));
  const fold = K.clamp((kn - 0.6) / 0.4);
  if (fold > 0) {
    x.save(); x.globalAlpha = fold; x.fillStyle = K.shade(col, 0.04);
    x.beginPath(); x.roundRect(0.16, FOLD.y - 0.047, 0.32, 0.094, 0.047); x.fill();
    x.fillStyle = K.shade(col, -0.1); x.beginPath(); x.ellipse(0.455, FOLD.y + 0.005, 0.03, 0.036, 0, 0, K.TAU); x.fill();
    x.restore();
    if (fold < 1) { x.save(); x.globalAlpha = 1 - fold; drawLeg(x, legs.fn, 'fn', K.shade(col, 0.02)); x.restore(); }
  } else drawLeg(x, legs.fn, 'fn', K.shade(col, 0.02));
  x.strokeStyle = K.rgba('#000000', 0.12); x.lineWidth = 0.008;
  const h1 = Tf([-0.2, -0.62]), h2 = Tf([-0.26, -0.5]), h3 = Tf([-0.33, -0.56]);
  x.beginPath(); x.moveTo(h1[0], h1[1]); x.quadraticCurveTo(h3[0], h3[1], h2[0], h2[1]); x.stroke();
  return { muzzle, neck: Tf([0.36, -0.7]), seat: Tf([-0.07, -1.0]), rump: Tf([-0.4, -0.72]), shoulder: Tf([0.2, -0.75]), tilt: Math.atan2((-0.47 + 0.36 * P.kF) - (-0.47 + 0.39 * P.kR), 0.54) };
}
function camel(ctx, sx, sy, s, facing, P, Lt, alpha = 1, col = CAMEL_COL) {
  if (s < 2 || alpha <= 0.004) return null;
  const cw = Math.ceil(s * 1.55), ch = Math.ceil(s * 1.25), ox = Math.ceil(s * 0.55), oy = Math.ceil(s * 1.13);
  if (F.a.width < cw + 2 || F.a.height < ch + 2) { [F.a, F.ax] = K.mk(Math.max(cw + 2, F.a.width), Math.max(ch + 2, F.a.height)); [F.b, F.bx] = K.mk(F.a.width, F.a.height); }
  const x = F.ax;
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.clearRect(0, 0, F.a.width, F.a.height);
  x.save(); x.beginPath(); x.rect(0, 0, cw, oy + 0.004 * s); x.clip();
  x.setTransform(s, 0, 0, s, ox, oy);
  const pts = camelShape(x, P, col);
  x.restore();
  x.setTransform(1, 0, 0, 1, 0, 0);
  const lx = (Lt.dir ?? -1) * facing, sg = Math.sign(lx) || 1;
  x.save(); x.globalCompositeOperation = 'source-atop';
  const g = x.createLinearGradient(ox - sg * s * 0.6, 0, ox + sg * s * 0.6, 0);
  g.addColorStop(0, K.rgba('#120c1c', 0.3)); g.addColorStop(0.5, K.rgba('#120c1c', 0.06)); g.addColorStop(1, K.rgba(Lt.key || '#ffd1a0', Lt.keyA ?? 0.14));
  x.fillStyle = g; x.fillRect(0, 0, cw, ch);
  const v = x.createLinearGradient(0, oy - s * 0.5, 0, oy); v.addColorStop(0, K.rgba('#120c1c', 0)); v.addColorStop(1, K.rgba('#120c1c', 0.26));
  x.fillStyle = v; x.fillRect(0, 0, cw, ch);
  x.globalAlpha = 0.12; x.drawImage(K.TEX.brush, 0, 0, 512, 512, 0, 0, s * 1.5, s * 1.5); x.globalAlpha = 1;
  x.restore();
  if (Lt.rimA > 0.01) {
    const b = F.bx, rw = Math.max(1.5, s * 0.011);
    b.setTransform(1, 0, 0, 1, 0, 0); b.globalCompositeOperation = 'source-over'; b.globalAlpha = 1; b.clearRect(0, 0, F.b.width, F.b.height);
    b.drawImage(F.a, 0, 0); b.globalCompositeOperation = 'destination-out'; b.drawImage(F.a, -Math.sign(lx || 1) * rw, rw * 0.5);
    b.globalCompositeOperation = 'source-in'; b.fillStyle = Lt.rim; b.fillRect(0, 0, cw, ch);
    x.save(); x.globalCompositeOperation = 'source-atop'; x.globalAlpha = Math.min(1, Lt.rimA); x.drawImage(F.b, 0, 0); x.restore();
  }
  ctx.save(); ctx.globalAlpha = alpha;
  ctx.drawImage(K.glowSprite('#000000'), sx - s * 0.5, sy - s * 0.03, s * 1.15, s * 0.07);
  ctx.translate(sx, sy); ctx.scale(facing, 1); ctx.drawImage(F.a, 0, 0, cw, ch, -ox, -oy, cw, ch);
  ctx.restore();
  const S = (p) => [sx + facing * p[0] * s, sy + p[1] * s];
  return { muzzle: S(pts.muzzle), neck: S(pts.neck), seat: S(pts.seat), rump: S(pts.rump), shoulder: S(pts.shoulder), tilt: pts.tilt };
}
function rope(ctx, a, b, sag, z, col = '#4a3020') {
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, 2.4 * z); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo((a[0] + b[0]) / 2, Math.max(a[1], b[1]) + sag, b[0], b[1]); ctx.stroke(); ctx.restore();
}

function birds(ctx, cam, t, t0) {
  if (t < t0 || t > t0 + 10) return;
  for (let i = 0; i < 5; i++) {
    const u = (t - t0 - i * 0.2) / 10; if (u < 0) continue;
    const x = K.lerp(-100, W + 120, u) + i * 40, y = 520 + 120 * u - 40 * Math.sin(u * 4 + i) + (i % 2) * 30;
    const f = Math.sin(t * 7 + i * 1.7), w = 13 + (i % 2) * 4;
    ctx.save(); ctx.strokeStyle = 'rgba(60,50,56,0.7)'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - w, y - f * 7); ctx.quadraticCurveTo(x - w * 0.4, y - 4 - f * 4, x, y); ctx.quadraticCurveTo(x + w * 0.4, y - 4 - f * 4, x + w, y - f * 7); ctx.stroke(); ctx.restore();
  }
}

// ------------------------------------------------------------------ setup, the town on the horizon, the lane set
function paintTown() {
  const [c, x] = K.mk(2600, 360);
  for (let i = 0; i < 40; i++) {
    const bx = K.rnd(i, 31) * 2600, bw = 70 + K.rnd(i, 32) * 120, bh = 36 + K.rnd(i, 33) * 60, base = 330 - K.rnd(i, 34) * 30;
    x.fillStyle = K.shade('#c9a884', (K.rnd(i, 35) - 0.5) * 0.12); x.fillRect(bx, base - bh, bw, bh + 40);
    x.fillStyle = K.rgba('#6a4a30', 0.35); x.fillRect(bx + bw * 0.3, base - bh * 0.6, 7, 10);
    x.fillStyle = K.rgba('#ffffff', 0.12); x.fillRect(bx, base - bh, bw, 4);
  }
  for (let i = 0; i < 34; i++) { const px = K.rnd(i, 41) * 2600, py = 240 - K.rnd(i, 42) * 90; x.strokeStyle = '#7a6a50'; x.lineWidth = 5; x.beginPath(); x.moveTo(px, 360); x.quadraticCurveTo(px + 8, (py + 360) / 2, px + 4, py); x.stroke(); palmCrown(x, px + 4, py, 46 + K.rnd(i, 43) * 20, 0, '#6f7d4c'); }
  return c;
}
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H); [LO, LOX] = K.mk(W / 2, H / 2);
  [F.a, F.ax] = K.mk(800, 700); [F.b, F.bx] = K.mk(800, 700);
  A.clouds = paintClouds();
  paintLand();
  const tw = paintTown();
  A.town = { variants: [tw], p: 0.24, x0: -1300, y0: -300, tile: true };
  A.townR = { variants: [tw], p: 0.4, x0: -1300, y0: -296, tile: true };     // the town ahead, on the plain beyond the road
  A.houses = paintHouses();
  A.lane = paintGround(301, false);
}
function laneSet(ctx, cam, t, P, items, o = {}) {
  sky(ctx, cam, t, P);
  K.drawLayer(ctx, cam, A.far, 0);
  K.haze(ctx, cam.hy - 120 * cam.z, 140, P.hazeC, P.hazeA);
  K.drawLayer(ctx, cam, A.town, 0);
  K.haze(ctx, cam.hy - 10 * cam.z, 70, P.hazeC, P.hazeA * 0.7);
  const list = [];
  list.push({ Y: FB - 2, f: () => facadeSprite(ctx, cam, A.houses) });
  for (const [X, h, ph] of [[-760, 640, 0], [520, 600, 1.3], [1480, 660, 2.1], [-1500, 620, 3]]) list.push({ Y: FB - 3, f: () => palm(ctx, cam, t, X, FB - 30, h, P, ph) });
  ground(ctx, cam, A.lane, FB - 4, P.grade, 0);
  if (!o.noDoves) doves(ctx, cam, t, list, X_STOP + 160, 4, GY + 90);
  for (const it of items) list.push(it);
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  finish(ctx, cam, t, P);
  for (const f of o.flyAt || []) flyingDoves(ctx, cam, t, f, 6, 640);
}

// ------------------------------------------------------------------ the story in world coordinates
// the road: the man walks ahead at V, the camel OFF behind him on the rein; the lane: they come in and stop at X_STOP,
// then the camel steps up close behind his shoulder
const V = 160, OFF = 560, X_STOP = 268;
const ROAD0 = 380, roadManX = (t) => ROAD0 + V * t;
function laneManX(t) {
  if (t < 20.4) return -220 + V * (t - 17.6);
  if (t < 20.9) { const u = t - 20.4; return 228 + V * u - (V * u * u) / (2 * 0.5); }
  return X_STOP;
}
function laneCamelX(t) { return t < 20.9 ? laneManX(t) - OFF : X_STOP - OFF + 120 * io(t, 20.9, 22.5); }
function camelSt(t, X, v, o = {}) {
  const amp = K.clamp(v / V), ph = X / (CSTEP * CH);
  const wf = walkFeet(ph), st = standFeet(), lf = (p, q, w) => [K.lerp(p[0], q[0], w), K.lerp(p[1], q[1], w)];
  const feet = {};
  for (const k of ['fn', 'ff', 'hn', 'hf']) feet[k] = lf(st[k], wf[k], amp);
  const chew = Math.sin(t * 2.3) * 0.008, nod = Math.sin(t * 0.7);
  const bob = amp * 0.012 * Math.sin(ph * K.TAU * 2);
  const P = { kF: 0, kR: 0, feet, tail: 0.02 * Math.sin(t * 1.1) + 0.03 * Math.max(0, Math.sin(t * 0.37)) ** 8, bob,
    neck: [0.012 * nod + 0.02 * amp * Math.sin(ph * K.TAU * 2) + (o.nx || 0), 0.01 * nod + chew * (1 - amp) + (o.ny || 0)], head: 0.1 + 0.05 * nod + (o.head || 0) };
  return { X, Y: GY - 30, P };
}
const vel = (fn, t) => Math.abs(fn(t + 0.05) - fn(t - 0.05)) / 0.1;
// the camel in the lane: she lowers her head to his hand / to him (nuzzle) at the end
function laneCamel(t) {
  const X = laneCamelX(t), v = vel(laneCamelX, t);
  const toHand = io(t, 21.9, 22.4) * (1 - io(t, 23.2, 23.9)) + io(t, 31.2, 32.2) * (1 - io(t, 36.8, 37.6));
  const nuzzle = io(t, 38.4, 39.4) * (1 - io(t, 44.0, 45.0)) + io(t, 46.4, 47.2) * (1 - io(t, 50.0, 51.0));
  const listen = pulse(t, 25.6, 26.2, 29.4, 30.0);
  return camelSt(t, X, v, { nx: 0.03 * toHand + 0.05 * nuzzle, ny: 0.05 * toHand + 0.1 * nuzzle, head: 0.1 * toHand + 0.25 * nuzzle - 0.06 * listen });
}
const ROPE_HAND = (t) => [-0.16, -0.52 + 0.01 * Math.sin(t * 3)];
// the man on the road: walks ahead, the rein in his far hand behind him
function roadMan(t) {
  const a = { who: 'M', X: roadManX(t), Y: GY + 10, facing: 1, look: LOOK };
  a.pose = K.walkPose(a.X / MH, { lean: 0.05 });
  a.pose.hands[0] = ROPE_HAND(t);
  return a;
}
// the man in the lane: walks in, stops; «هذه في سبيل الله»: he turns to her and lays his hand on her neck, turns back and
// opens his palm forward; he listens; he lowers his head, a hand on his chest; then he turns to his camel and stays with her
function laneMan(t) {
  const a = { who: 'M', X: laneManX(t), Y: GY + 10, facing: 1, look: LOOK };
  if (t < 20.9) { a.pose = K.walkPose((a.X + 220) / MH, { lean: 0.05 }); a.pose.hands[0] = ROPE_HAND(t); return a; }
  const stroke = 0.015 * Math.sin(t * 2.6);
  const neck = pulse(t, 21.85, 22.15, 22.45, 22.75);
  const offer = pulse(t, 23.0, 23.45, 24.3, 24.9);
  const listen = pulse(t, 25.6, 26.2, 29.6, 30.2) + 0.6 * pulse(t, 31.0, 31.6, 36.6, 37.4);
  const bow = io(t, 37.8, 38.6) * (1 - io(t, 43.6, 44.6)), chest = io(t, 38.0, 38.6) * (1 - io(t, 43.4, 44.2));
  const face = io(t, 46.4, 47.0) * (1 - io(t, 50.2, 50.8));
  const hold = [-0.07, -0.5 + 0.006 * Math.sin(t * 1.7)];
  let hn = mixP(REST[1], [0.22, -0.74], neck); hn = mixP(hn, [0.3, -0.62], offer); hn = mixP(hn, [0.08, -0.66], chest);
  hn = mixP(hn, [0.24, -0.8 + stroke], face);
  if (t < 22.7) a.facing = turn(t, 21.45, 1, -1, 0.32);
  else if (t < 44.8) a.facing = turn(t, 22.7, -1, 1, 0.32);
  else a.facing = turn(t, 44.8, 1, -1, 0.35);
  a.pose = K.standPose({ lean: 0.02 + 0.05 * neck + 0.03 * offer + 0.04 * bow, hands: [hold, hn], headTilt: -0.07 * listen + 0.16 * bow + 0.05 * neck + 0.06 * face + breathe(t) });
  return a;
}
// draw the man (+ his shadow) and return his screen data
function drawMan(ctx, cam, a, P) {
  const [x, y, z] = K.proj(cam, a.X, a.Y, 1), s = MH * z;
  a.sx = x; a.sy = y; a.s = s;
  castShadow(ctx, x, y, s, P);
  K.figure(ctx, x, y, s, a.facing, a.pose, a.look, light(P), { shadowA: P.shadowA });
}
function drawCamel(ctx, cam, C, P, out) {
  const [x, y, z] = K.proj(cam, C.X, C.Y, 1);
  castShadow(ctx, x, y, CH * z, P, 1, 0.5);
  out.C = camel(ctx, x, y, CH * z, 1, C.P, light(P));
}
// the two, depth-sorted, then the rein from her muzzle to his far hand
function pairItems(ctx, cam, M, C, P, out) {
  return [{ Y: C.Y, f: () => drawCamel(ctx, cam, C, P, out) }, { Y: M.Y, f: () => { drawMan(ctx, cam, M, P); out.M = M; } },
    { Y: M.Y + 1, f: () => { if (out.C && out.M) { const h = handScr(out.M, 0), d = Math.hypot(out.C.muzzle[0] - h[0], out.C.muzzle[1] - h[1]); khitamRope(ctx, out.C.muzzle, h, Math.max(4, 70 * cam.z - d * 0.12), cam.z); } } }];
}
// the rein: a braided rust-red cord (the khitam), thicker than a plain rope, with light twists along it
function khitamRope(ctx, a, b, sag, z) {
  const mx = (a[0] + b[0]) / 2, my = Math.max(a[1], b[1]) + sag;
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = K.shade(KHITAM, -0.35); ctx.lineWidth = Math.max(1.6, 4.4 * z);
  ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(mx, my, b[0], b[1]); ctx.stroke();
  ctx.strokeStyle = KHITAM; ctx.lineWidth = Math.max(1.2, 3.2 * z);
  ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(mx, my, b[0], b[1]); ctx.stroke();
  if (z > 0.8) { ctx.strokeStyle = K.rgba(KHITAML, 0.8); ctx.lineWidth = Math.max(1, 1.2 * z); ctx.setLineDash([3 * z, 5 * z]);
    ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(mx, my, b[0], b[1]); ctx.stroke(); }
  ctx.restore();
}
// dust where the feet come down on the road (his steps, her pads)
function dust(ctx, cam, t, P) {
  const z = cam.z, life = 0.9, stepD = 0.31 * MH;
  const k1 = Math.floor(roadManX(t) / stepD);
  for (let k = k1 - 3; k <= k1; k++) {
    const X = k * stepD, age = t - (X - ROAD0) / V; if (age < 0 || age > life) continue;
    const [x, y] = K.proj(cam, X + 30, GY + 14, 1), u = age / life;
    K.puff(ctx, x - u * 20 * z, y - (8 + 26 * u) * z, (14 + 30 * u) * z, '#e8cfa6', 0.32 * (1 - u), k);
  }
  const cs = CSTEP * CH / 2, cX = roadManX(t) - OFF, c1 = Math.floor(cX / cs);
  for (let k = c1 - 3; k <= c1; k++) {
    const X = k * cs, age = (cX - X) / V; if (age < 0 || age > life) continue;
    const [x, y] = K.proj(cam, X + 60, GY - 30, 1), u = age / life;
    K.puff(ctx, x - u * 30 * z, y - (6 + 20 * u) * z, (16 + 34 * u) * z, '#e8cfa6', 0.28 * (1 - u), k + 9);
  }
}
// the road scene at time t
function roadShot(ctx, t, cam, o = {}) {
  const P = todAt(o.tod ?? t);
  sky(ctx, cam, t, P);
  if (o.dof) soft(ctx, o.dof, (c) => land(c, cam, t, P)); else land(ctx, cam, t, P);
  const list = [];
  scenery(ctx, cam, t, P, list);
  const M = roadMan(t), cX = roadManX(t) - OFF, C = camelSt(t, cX, V), out = {};
  list.push(...pairItems(ctx, cam, M, C, P, out));
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  dust(ctx, cam, t, P);
  finish(ctx, cam, t, P);
  if (o.birds != null) birds(ctx, cam, t, o.birds);
  return out;
}
function laneShot(ctx, t, cam, o = {}) {
  const P = todAt(t), M = laneMan(t), C = laneCamel(t), out = {};
  laneSet(ctx, cam, t, P, pairItems(ctx, cam, M, C, P, out), o);
  return out;
}

// ------------------------------------------------------------------ the shots
const TOPC = [W / 2, 400];
const anchorAbove = (a, dy = 30) => (a && a.s ? [a.sx, Math.max(330, a.sy - a.s * 1.06 - dy)] : null);
// cover: morning on the road; he leads his she-camel by the rein; the town's palms on the horizon
function S0(ctx, t) {
  const cam = cl(roadManX(t) - 300 + 6 * t, 1.04 + 0.01 * t, 1760);
  roadShot(ctx, t, cam);
}
// wide: the valley at sunrise; the tiny man and camel on the road
function S1(ctx, t) {
  const cam = cl(roadManX(t) - 150 + 40 * (t - 6.4), kf(t, [[6.4, 0.42], [11.6, 0.5]]), kf(t, [[6.4, 1600], [11.6, 1640]]));
  roadShot(ctx, t, cam, { birds: 6.8, tod: 2 });
}
// tracking beside them
function S2(ctx, t) {
  const cam = cl(roadManX(t) + kf(t, [[11.6, -330], [15.0, -250]]), kf(t, [[11.6, 1.18], [15.0, 1.3]]), kf(t, [[11.6, 1780], [15.0, 1800]]));
  roadShot(ctx, t, cam);
  ANCH.came = TOPC;
}
// close: her head, the braided rein round her muzzle, taut to his hand
function S3(ctx, t) {
  const cam = cl(roadManX(t) + kf(t, [[15.0, -150], [17.6, -120]]), kf(t, [[15.0, 2.3], [17.6, 2.45]]), kf(t, [[15.0, 1720], [17.6, 1740]]));
  roadShot(ctx, t, cam, { dof: 0.3 });
  ANCH.came = TOPC;
}
// the town lane: they come between the houses and stop
function S4(ctx, t) {
  const cam = cl(kf(t, [[17.6, -40], [21.0, 120]]), kf(t, [[17.6, 0.9], [21.0, 1.0]]), kf(t, [[17.6, 1700], [21.0, 1720]]));
  laneShot(ctx, t, cam);
  ANCH.came = TOPC;
}
// two-shot: «هذه في سبيل الله»: far hand on her cheek, near palm opened forward
function S5(ctx, t) {
  const cam = cl(kf(t, [[21.0, X_STOP - 170], [25.4, X_STOP - 130]]), kf(t, [[21.0, 1.5], [25.4, 1.62]]), kf(t, [[21.0, 1780], [25.4, 1790]]));
  const out = laneShot(ctx, t, cam, { noDoves: false });
  ANCH.fsb = anchorAbove(out.M, 150);
}
// close: he lifts his head and listens; she chews by his shoulder
function S6(ctx, t) {
  const cam = cl(kf(t, [[25.4, X_STOP - 60], [30.2, X_STOP - 50]]), kf(t, [[25.4, 2.5], [30.2, 2.65]]), kf(t, [[25.4, 1790], [30.2, 1800]]));
  laneShot(ctx, t, cam);
  ANCH.said = TOPC;
}
// close on his hand and her bridled head; the camera draws back to the man and his one camel in the warm light
function S7(ctx, t) {
  const u = io(t, 31.2, 37.6);
  const cam = cl(K.lerp(X_STOP - 70, X_STOP - 240, u), K.lerp(2.9, 1.08, u), K.lerp(1880, 1720, u));
  laneShot(ctx, t, cam);
  ANCH.reward = TOPC;
}
// medium: he lowers his head, a hand on his chest; she lowers her head to him
function S8(ctx, t) {
  const cam = cl(kf(t, [[37.6, X_STOP - 120], [41.6, X_STOP - 100]]), kf(t, [[37.6, 1.75], [41.6, 1.85]]), kf(t, [[37.6, 1800], [41.6, 1810]]));
  laneShot(ctx, t, cam);
}
// golden light over the lane; the man and his camel; doves fly; the pages come over it
function S9(ctx, t) {
  const u = io(t, 41.6, 52), v = K.prog(t, 52, 59);
  const cam = cl(X_STOP - 260 + 40 * (t - 41.6) * 0.3, K.lerp(1.15, 0.8, u) - 0.03 * v, K.lerp(1760, 1800, u));
  laneShot(ctx, t, cam, { flyAt: [43.0, 51.5] });
}
const SHOTS = [[0, S0, 0], [6.4, S1, 0.9], [11.6, S2, 0.8], [15.0, S3, 0], [17.6, S4, 0.8], [21.0, S5, 0.4], [25.4, S6, 0],
  [30.2, S7, 0.5], [37.6, S8, 0.5], [41.6, S9, 0.8]];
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
  style: 'story_road', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 900 }, hookBias: 0.04,
  endRegion: { top: 220, bottom: 1130 }, endBias: 0.2,
  scrim: 0.38, vignette: 0.45, grain: 0.045,
};
