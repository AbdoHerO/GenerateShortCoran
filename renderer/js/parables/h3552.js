// h3552 «إذا لقي أحدكم أخاه فليسلم عليه، فإن حالت بينهما شجرة أو جدار أو حجر ثم لقيه فليسلم عليه أيضا» (Abu Hurayrah; Abu
// Dawud) : STORY EPISODE for a SAYING (an everyday situation, no named people, no claimed historical event). Built only
// from the hadith and its HadeethEnc explanation: «يَحُثُّ … المُسلمَ بالسلام على أخيه المسلمِ كلّما لَقِيَه، حتى وإنْ كانا
// يَسيران معًا وفَصَلَ بينهما فاصلٌ كشجرة أو جِدار أو حَجَر كبير، ثم لقيه بعدُ فلْيسلِّم عليه مرة أخرى» (+ benefits: «أنْ يُكَرَّر
// عند كل تَغَيُّر حال»، «غير المصافحة التي تَحدُث عند التلاقي أول مرة»). One morning on a valley path between a village and
// its orchards:
//   0  cover: past the big rock, the two men face each other, their hands raised in greeting (the title over it);
//   1  the valley at morning: the village, the path through the orchards, a big tree, a garden wall, a great rock;
//   2  at the edge of the village A comes out of his gate onto the path;
//   3  B comes along the path; they meet: the greeting (raised hands), the handshake  «إذا لقي أحدكم أخاه» «فليسلم عليه،»
//   4  they walk on together, side by side;
//   5  from above: a big tree stands in the middle of the path: they go round it, one each side; past it they come
//      together, turn to each other, raise their hands                                «فإن حالت بينهما شجرة»
//   6  a garden wall divides the path: A walks on the near side, B behind the wall; at its end they meet, raise their
//      hands                                                                            «أو جدار»
//   7  a great rock: A passes in front of it, B behind it                              «أو حجر»
//   8  past the rock they face each other: the greeting again (raised hands, then each hand on the chest; the
//      handshake belongs to the first meeting only, as the explanation's benefits say)   «ثم لقيه فليسلم عليه أيضا»
//   9  they walk on together towards the morning sun; the camera draws back over the valley (the hadith page, the
//      source, the brand).
// The greeting is shown by gestures only (no words are written for it). Adult men only, faceless. A = green robe, white
// turban, black beard; B = plum robe, cream head-cloth, brown beard. Nothing for Allah, never the Prophet ﷺ, nothing of
// the unseen. No text here: every string comes from render_data.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX;
const ANCH = {}, A = {};

const LK = {
  A: { skin: '#c49a78', beard: '#1e1612', robe: '#3e6a4e', wrap: '#fbf8f0', wrapStyle: 'turban', trousers: '#2e3e34' },
  B: { skin: '#b4865f', beard: '#5a4232', robe: '#7a4a62', wrap: '#ece2cc', wrapStyle: 'ghutra', trousers: '#4a3040' },
};

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
const lin = (t, k) => K.keys(t, k, (u) => u);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const REST = [[-0.02, -0.5], [0.02, -0.49]], RAISE = [0.2, -1.04];
const breathe = (t, ph = 0) => 0.006 * Math.sin(t * 1.9 + ph);
function turn(t, a, from, to, d = 0.35) {
  if (t <= a) return from; if (t >= a + d) return to;
  const u = (t - a) / d, f = K.lerp(from, to, (1 - Math.cos(Math.PI * u)) / 2);
  return Math.sign(f || to) * Math.max(0.14, Math.abs(f));
}
const cm = (X, z, hy) => ({ x: X, y: 0, z, hy, cx: W / 2 });
function camA(ctx, X, z, sy, Y = GY) { const c = cm(X, z, sy - Y * z); c.ctx = ctx; return c; }
const LT = { dir: 1, rim: '#ffe2b0', rimA: 0.7, key: '#fff2d8', keyA: 0.2, amb: '#ffe8c4', ambA: 0.04, shadow: '#24182a', tex: 0.12 };
function toLocal(a, X, Y) { const s = MH * (a.sc || 1), f = Math.sign(a.facing) || 1; return [((X - a.X) / s) * f, (Y - a.Y) / s]; }
function man(ctx, cam, a) {
  const [x, y, z] = K.proj(cam, a.X, a.Y, 1), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  a.sx = x; a.sy = y; a.s = s;
  if (x < -s || x > W + s || al <= 0.01) return a;
  ctx.save(); ctx.globalAlpha = 0.2 * al; ctx.translate(x, y); ctx.transform(1, 0, -1.0, 0.12, 0, 0); ctx.drawImage(K.glowSprite('#1a0e06'), -s * 0.16, -s, s * 0.32, s); ctx.restore();
  K.figure(ctx, x, y, s, a.facing, a.pose, a.look, LT, { shadowA: 0.36 * al, alpha: al });
  return a;
}
const walkP = (dist, lean = 0.05) => K.walkPose(dist / MH, { lean });
function grade(ctx, col, a) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function spriteAt(ctx, cam, S) { const [sx, sy, z] = K.proj(cam, S.X0, S.Y0, 1); if (sx < W && sx + S.w * z > 0) ctx.drawImage(S.c, sx, sy, S.w * z, S.h * z); }
function sprite(X0, X1, Hmax, base, fn, pad = 30) {
  const w = X1 - X0, [c, x] = K.mk((w + 2 * pad) * PS, (Hmax + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, Hmax * PS);
  fn(x, w);
  return { c, X0: X0 - pad, Y0: base - Hmax, w: w + 2 * pad, h: Hmax + 6 };
}
function stones(x, x0, y0, w, h, seed, col) {
  for (let y = 0, r = 0; y < h; r++) {
    const hh = 26 + K.rnd(r, seed) * 18;
    for (let u = -K.rnd(r, seed + 1) * 60; u < w; ) {
      const ww = 44 + K.rnd(r * 31 + Math.floor(u), seed + 2) * 60;
      x.fillStyle = K.shade(col, (K.rnd(r * 17 + Math.floor(u), seed + 3) - 0.5) * 0.2);
      x.beginPath(); x.roundRect(x0 + u + 2, y0 + y + 2, ww - 4, hh - 4, 8); x.fill();
      x.fillStyle = K.rgba('#fff6e6', 0.14); x.fillRect(x0 + u + 6, y0 + y + 4, ww - 12, 3);
      u += ww;
    }
    y += hh;
  }
}

// ------------------------------------------------------------------ painting (setup)
function paintFar() {
  const w = 4400, h = 900, [c, x] = K.mk(w, h);
  const m1 = K.paintRidge({ w, h: 700, seed: 41, top: 200, amp: 150, cells: 6, oct: 4, stops: [[0, '#9aa6bc'], [1, '#8a96aa']], paint: 0.4, rim: { col: '#fff4e4', a: 0.35, w: 2 } });
  x.drawImage(m1.c, 0, 0);
  const m2 = K.paintRidge({ w, h: 620, seed: 43, top: 330, amp: 110, cells: 5, oct: 3, stops: [[0, '#8e9e7a'], [1, '#7a8a62']], paint: 0.45, rim: { col: '#fff0d0', a: 0.3, w: 2 } });
  x.drawImage(m2.c, 0, 220);
  // orchards and terraced fields on the hills (dots and strips)
  for (let i = 0; i < 260; i++) {
    const u = K.rnd(i, 51) * w, v = 620 + K.rnd(i, 52) * 260;
    x.fillStyle = K.shade('#5e7444', (K.rnd(i, 53) - 0.5) * 0.3); x.beginPath(); x.ellipse(u, v, 10 + K.rnd(i, 54) * 12, 7 + K.rnd(i, 55) * 6, 0, 0, K.TAU); x.fill();
  }
  for (let i = 0; i < 30; i++) { const u = K.rnd(i, 61) * w, v = 660 + K.rnd(i, 62) * 200; x.fillStyle = K.rgba(i % 2 ? '#c8b878' : '#a8b070', 0.5); x.fillRect(u, v, 160 + K.rnd(i, 63) * 200, 6); }
  return c;
}
function paintMeadow() {
  const Wc = 2400, Hc = 1000, [c, x] = K.mk(Wc, Hc);
  const g = x.createLinearGradient(0, 0, 0, Hc); g.addColorStop(0, '#9aa86a'); g.addColorStop(0.4, '#8a9a5a'); g.addColorStop(1, '#6e7e46');
  x.fillStyle = g; x.fillRect(0, 0, Wc, Hc);
  for (let i = 0; i < 1600; i++) {
    const cx = K.rnd(i, 701) * Wc, cy = Math.pow(K.rnd(i, 702), 0.9) * Hc, L = (16 + K.rnd(i, 703) * 50) * (0.6 + cy / 500);
    for (const ox of [-Wc, 0, Wc]) K.dab(x, cx + ox, cy, L, 3 + cy / 220, 0, K.shade('#8a9a5a', (K.rnd(i, 704) - 0.5) * 0.3), 0.3, i + 7000, 3);
  }
  for (let i = 0; i < 260; i++) {
    const cx = K.rnd(i, 711) * Wc, cy = 20 + Math.pow(K.rnd(i, 712), 0.8) * (Hc - 30), r = (1.5 + K.rnd(i, 713) * 2.5) * (0.6 + cy / 600);
    x.fillStyle = K.rgba(['#f4ecd0', '#e8c860', '#d88a6a'][i % 3], 0.8);
    for (const ox of [-Wc, 0, Wc]) { x.beginPath(); x.arc(cx + ox, cy, r, 0, K.TAU); x.fill(); }
  }
  return c;
}
// the village at the left: houses of stone and plaster; A's house with its wooden gate
const GATE = -560;
function paintVillage() {
  return sprite(-1800, -300, 700, FB, (x) => {
    const X = (v) => v + 1800;
    const house = (a, b, hh, col, seed) => { x.fillStyle = col; x.fillRect(X(a), -hh, b - a, hh + 6); x.save(); x.beginPath(); x.rect(X(a), -hh, b - a, hh + 6); x.clip(); stones(x, X(a), -hh, b - a, hh + 6, seed, col); x.restore(); x.fillStyle = K.shade(col, 0.1); x.fillRect(X(a) - 8, -hh - 16, b - a + 16, 18); };
    house(-1800, -1320, 520, '#cbb89a', 11);
    house(-1320, -1000, 420, '#d8c8a8', 21);
    x.fillStyle = '#4a3a2c'; x.fillRect(X(-1200), -330, 60, 90); x.fillRect(X(-1640), -380, 60, 90);
    // A's house: a courtyard wall with a wooden gate, the house behind it, a vine over the wall
    house(-1000, -330, 360, '#d2be9c', 31);
    x.fillStyle = '#e4d6b8'; x.fillRect(X(-900), -600, 460, 250); x.save(); x.beginPath(); x.rect(X(-900), -600, 460, 250); x.clip(); stones(x, X(-900), -600, 460, 250, 35, '#e4d6b8'); x.restore(); x.fillStyle = K.shade('#e4d6b8', 0.1); x.fillRect(X(-900) - 8, -616, 476, 18);
    x.fillStyle = '#3a2a1c'; x.fillRect(X(-800), -540, 60, 80); x.fillRect(X(-560), -540, 60, 80);
    x.fillStyle = '#6a4428'; x.beginPath(); x.moveTo(X(GATE) - 80, 0); x.lineTo(X(GATE) - 80, -230); x.arc(X(GATE), -230, 80, Math.PI, 0); x.lineTo(X(GATE) + 80, 0); x.closePath(); x.fill();
    x.strokeStyle = K.rgba('#2a1608', 0.4); x.lineWidth = 3; for (let k = -3; k <= 3; k++) { x.beginPath(); x.moveTo(X(GATE) + k * 22, -2); x.lineTo(X(GATE) + k * 22, -300 + Math.abs(k) * 12); x.stroke(); }
    x.fillStyle = '#c9a457'; x.beginPath(); x.arc(X(GATE) + 50, -130, 6, 0, K.TAU); x.fill();
    for (let i = 0; i < 70; i++) { const u = X(-980) + K.rnd(i, 81) * 300, v = -360 + K.rnd(i, 82) * 120; x.fillStyle = K.shade('#5e7a44', (K.rnd(i, 83) - 0.5) * 0.3); x.beginPath(); x.ellipse(u, v, 18, 13, K.rnd(i, 84), 0, K.TAU); x.fill(); }
  });
}
// the garden wall dividing the path (long face), a fig tree behind it
const WALLX = [700, 1100], WALL_Y = GY - 14, WALL_H = 400;
function paintWall() {
  return sprite(WALLX[0], WALLX[1], WALL_H + 260, WALL_Y, (x, w) => {
    for (const [cx, r, sd] of [[90, 120, 1], [250, 150, 2], [370, 110, 3]]) for (let k = 0; k < 16; k++) { const an = K.rnd(k, 91 + sd) * K.TAU, rr = Math.sqrt(K.rnd(k, 92 + sd)) * r * 0.8, sz = r * (0.35 + 0.2 * K.rnd(k, 93 + sd)); x.fillStyle = K.shade('#4e6a3a', (K.rnd(k, 94 + sd) - 0.4) * 0.35 - (Math.sin(an) > 0 ? 0.08 : -0.05)); x.beginPath(); x.ellipse(cx + Math.cos(an) * rr, -WALL_H - r * 0.55 + Math.sin(an) * rr * 0.6, sz, sz * 0.82, 0, 0, K.TAU); x.fill(); }
    x.fillStyle = '#c4ae8a'; x.fillRect(0, -WALL_H, w, WALL_H + 6); x.save(); x.beginPath(); x.rect(0, -WALL_H, w, WALL_H + 6); x.clip(); stones(x, 0, -WALL_H, w, WALL_H + 6, 97, '#c4ae8a'); x.restore();
    x.fillStyle = '#d8c4a0'; x.fillRect(-10, -WALL_H - 22, w + 20, 26); x.fillStyle = K.rgba('#3a2a1a', 0.25); x.fillRect(-10, -WALL_H + 4, w + 20, 6);
    const g = x.createLinearGradient(0, -100, 0, 0); g.addColorStop(0, 'rgba(40,30,20,0)'); g.addColorStop(1, 'rgba(40,30,20,0.3)'); x.fillStyle = g; x.fillRect(0, -100, w, 104);
    x.fillStyle = K.rgba('#3a2a1a', 0.2); x.fillRect(w - 26, -WALL_H, 26, WALL_H);
  });
}
// the great rock on the path
const ROCKX = [1400, 1820], ROCK_Y = GY - 12, ROCK_H = 410;
function paintRock() {
  return sprite(ROCKX[0], ROCKX[1], ROCK_H + 20, ROCK_Y, (x, w) => {
    const path = () => { x.beginPath(); x.moveTo(-20, 4); x.bezierCurveTo(-40, -160, 10, -ROCK_H + 30, 140, -ROCK_H + 4); x.bezierCurveTo(230, -ROCK_H - 14, 330, -ROCK_H + 10, 380, -ROCK_H * 0.72); x.bezierCurveTo(440, -ROCK_H * 0.5, w + 30, -140, w + 24, 4); x.closePath(); };
    path(); const g = x.createLinearGradient(0, -ROCK_H, w, 0); g.addColorStop(0, '#c8bca8'); g.addColorStop(0.5, '#a89c88'); g.addColorStop(1, '#7e7464'); x.fillStyle = g; x.fill();
    x.save(); path(); x.clip();
    for (let i = 0; i < 260; i++) K.dab(x, K.rnd(i, 101) * w, -K.rnd(i, 102) * ROCK_H, 30 + K.rnd(i, 103) * 70, 6 + K.rnd(i, 104) * 10, (K.rnd(i, 105) - 0.5) * 0.8, K.shade('#a89c88', (K.rnd(i, 106) - 0.5) * 0.3), 0.35, i + 9000, 3);
    x.strokeStyle = K.rgba('#3a3228', 0.45); x.lineWidth = 3;
    x.beginPath(); x.moveTo(150, -ROCK_H + 14); x.lineTo(176, -280); x.lineTo(156, -170); x.lineTo(196, -40); x.stroke();
    x.beginPath(); x.moveTo(320, -330); x.lineTo(300, -230); x.lineTo(336, -110); x.stroke();
    for (let i = 0; i < 40; i++) { x.fillStyle = K.rgba(i % 2 ? '#8a9a5a' : '#c8b878', 0.55); x.beginPath(); x.ellipse(K.rnd(i, 107) * w, -20 - K.rnd(i, 108) * 140, 12, 7, 0, 0, K.TAU); x.fill(); }
    const sh = x.createLinearGradient(0, -80, 0, 0); sh.addColorStop(0, 'rgba(30,24,18,0)'); sh.addColorStop(1, 'rgba(30,24,18,0.35)'); x.fillStyle = sh; x.fillRect(-40, -80, w + 80, 90);
    x.restore();
    x.fillStyle = K.rgba('#fff6e0', 0.25); x.beginPath(); x.ellipse(110, -ROCK_H + 40, 70, 16, -0.2, 0, K.TAU); x.fill();
  });
}
// from above: the meadow, the path forking round the big tree
function paintTop() {
  const w = 2000, h = 3400, [c, x] = K.mk(w, h), cx = w / 2, cy = h / 2;
  x.fillStyle = '#8a9a5a'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 4400; i++) K.dab(x, K.rnd(i, 121) * w, K.rnd(i, 122) * h, 20 + K.rnd(i, 123) * 50, 3 + K.rnd(i, 124) * 6, K.rnd(i, 125) * 3, K.shade('#8a9a5a', (K.rnd(i, 126) - 0.5) * 0.32), 0.3, i + 11000, 3);
  // the path: straight, then forking round the tree (half-width 110)
  const lane = (sgn) => { x.beginPath(); for (let y = 0; y <= h; y += 20) { const off = sgn * splitX(y - cy); x.lineTo(cx + off - 100, y); } for (let y = h; y >= 0; y -= 20) { const off = sgn * splitX(y - cy); x.lineTo(cx + off + 100, y); } x.closePath(); x.fill(); };
  x.fillStyle = '#cdb68e'; lane(-1); lane(1);
  for (let i = 0; i < 900; i++) { const y = K.rnd(i, 131) * h, sgn = i % 2 ? 1 : -1, u = cx + sgn * splitX(y - cy) + (K.rnd(i, 132) - 0.5) * 190; x.fillStyle = K.rgba(K.rnd(i, 133) < 0.5 ? '#e2cfa8' : '#a8926c', 0.5); x.beginPath(); x.ellipse(u, y, 3 + K.rnd(i, 134) * 6, 2 + K.rnd(i, 135) * 4, 0, 0, K.TAU); x.fill(); }
  for (let i = 0; i < 300; i++) { x.fillStyle = K.rgba(['#f4ecd0', '#e8c860', '#d88a6a'][i % 3], 0.85); x.beginPath(); x.arc(K.rnd(i, 141) * w, K.rnd(i, 142) * h, 2 + K.rnd(i, 143) * 3, 0, K.TAU); x.fill(); }
  return { c, ox: cx, oy: cy };
}
// lateral offset of each walker from the path's middle at height y (top view): 60 on the straight, 300 round the tree
const splitX = (y) => 60 + 240 * (1 - K.sstep(150, 330, Math.abs(y)));
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H);
  A.far = paintFar(); A.meadow = paintMeadow(); A.village = paintVillage(); A.wall = paintWall(); A.rock = paintRock(); A.top = paintTop();
  A.clouds = K.paintSky({ w: 2160, h: 900, seed: 83, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.2, y1: 0.8, cover: 0.32, col: '#ccd4e0', lit: '#ffffff', litBottom: 0.75, sx: 700, sy: 70, flat: false } });
}

// ------------------------------------------------------------------ the two men (side view)
const V = 120;
const xA = (t) => lin(t, [[17.2, -560], [32.45, 1270], [33.4, 1270], [40.0, 2032], [43.8, 2032], [62.4, 4264]]);
const yA = (t) => lin(t, [[6.6, FB + 8], [7.4, GY + 14], [17.2, GY + 14], [18.0, GY + 22], [39.6, GY + 26], [40.2, GY + 10], [43.8, GY + 10], [44.6, GY + 20]]);
const xB = (t) => lin(t, [[1.0, -2242], [13.6, -730], [14.9, -730], [15.15, -700], [17.2, -700], [21.4, xA(21.4) - 70], [31.2, xA(31.2) - 70], [32.4, 1125], [33.4, 1125], [34.6, xA(34.6) - 70],
  [38.0, xA(38.0) - 70], [39.4, 1862], [43.8, 1862], [45.6, xA(45.6) - 70], [62.4, xA(62.4) - 70]]);
const yB = (t) => lin(t, [[13.6, GY - 10], [17.2, GY - 10], [18.2, GY - 34], [27.6, GY - 34], [28.4, GY - 74], [31.8, GY - 74], [32.4, GY - 30], [34.6, GY - 34],
  [35.3, GY - 78], [39.3, GY - 78], [40.0, GY - 8], [43.8, GY - 8], [44.6, GY - 30]]);
const dxdt = (f, t) => (f(t + 0.02) - f(t - 0.02)) / 0.04;
function gaitDist(f, t) { return f(t); }
// greeting gestures: raised hand (a: up, b: down); the handshake at the first meeting only; hands on the chest at the last
const GREET = { A: [[14.0, 15.0], [26.0, 26.9], [32.5, 33.2], [40.45, 41.4]], B: [[14.2, 14.9], [26.1, 27.0], [32.7, 33.3], [40.7, 41.3]] };
function raised(t, who) { let g = 0; for (const [a, b] of GREET[who]) g = Math.max(g, pulse(t, a, a + 0.3, b - 0.3, b)); return g; }
const CLASPS = [[15.1, 16.6, -630]];
const CHEST = [0.07, -0.66], chestAt = (t) => io(t, 41.5, 41.85) * (1 - io(t, 43.0, 43.4));
function stateA(t) {
  const a = { X: xA(t), Y: yA(t), facing: 1, look: LK.A, sc: 1 };
  if (t < 6.6) { a.alpha = 0; a.pose = K.standPose({}); return a; }
  if (t < 7.4) { a.facing = 1; a.sc = K.lerp(0.9, 1, io(t, 6.6, 7.4)); a.alpha = io(t, 6.6, 6.9); a.pose = walkP((t - 6.6) * 100, 0.04); return a; }
  // facing: towards B while they meet, along the path while walking, back towards B at the wall's end and past the rock
  let f = 1;
  f = turn(t, 8.0, 1, -1, 0.45);
  if (t > 16.8) f = turn(t, 16.8, -1, 1, 0.4);
  if (t > 32.45) f = turn(t, 32.45, 1, -1, 0.3);
  if (t > 33.2) f = turn(t, 33.2, -1, 1, 0.35);
  if (t > 40.0) f = turn(t, 40.0, 1, -1, 0.35);
  if (t > 43.5) f = turn(t, 43.5, -1, 1, 0.35);
  a.facing = f;
  const v = dxdt(xA, t);
  if (Math.abs(v) > 5) { a.pose = walkP(xA(t), 0.05); return a; }
  const g = raised(t, 'A');
  let hn = mixP(REST[1], RAISE, g);
  for (const [c0, c1, CX] of CLASPS) {
    const cl = io(t, c0, c0 + 0.3) * (1 - io(t, c1 - 0.3, c1));
    if (cl > 0) { const p = toLocal(a, CX, (a.Y + yB(t)) / 2 - 0.5 * MH), sh = 0.012 * Math.sin((t - c0) * 10) * pulse(t, c0 + 0.2, c0 + 0.4, c0 + 1.2, c0 + 1.5); hn = mixP(hn, [p[0], p[1] + sh], cl); }
  }
  hn = mixP(hn, CHEST, chestAt(t));
  const nod = pulse(t, 15.6, 15.8, 16.0, 16.3) + pulse(t, 42.2, 42.4, 42.6, 42.9);
  a.pose = K.standPose({ lean: 0.03 + 0.04 * nod, hands: [REST[0], hn], headTilt: 0.04 + 0.08 * nod + breathe(t) });
  return a;
}
function stateB(t) {
  const a = { X: xB(t), Y: yB(t), facing: 1, look: LK.B, sc: 1 };
  let f = 1;
  if (t > 39.9 && t < 43.6) f = 1;
  a.facing = f;
  const v = dxdt(xB, t);
  if (Math.abs(v) > 5) { a.pose = walkP(xB(t) + 40, 0.05); if (t > 18.4 && t < 21.4) a.pose.hands[1] = mixP(a.pose.hands[1], [0.2, -0.62 + 0.03 * Math.sin(t * 5)], pulse(t, 18.6, 19.0, 20.6, 21.0)); return a; }
  const g = raised(t, 'B');
  let hn = mixP(REST[1], RAISE, g), hf = REST[0];
  for (const [c0, c1, CX] of CLASPS) {
    const cl = io(t, c0, c0 + 0.3) * (1 - io(t, c1 - 0.3, c1));
    if (cl > 0) { const p = toLocal(a, CX + 4, (a.Y + yA(t)) / 2 - 0.5 * MH + 2), sh = 0.012 * Math.sin((t - c0) * 10) * pulse(t, c0 + 0.2, c0 + 0.4, c0 + 1.2, c0 + 1.5); hn = mixP(hn, [p[0], p[1] + sh], cl); }
  }
  hn = mixP(hn, CHEST, chestAt(t - 0.15));
  const nod = pulse(t, 15.7, 15.9, 16.1, 16.4) + pulse(t, 42.3, 42.5, 42.7, 43.0);
  a.pose = K.standPose({ lean: 0.03 + 0.04 * nod, hands: [hf, hn], headTilt: 0.04 + 0.08 * nod + breathe(t, 1) });
  return a;
}

// ------------------------------------------------------------------ the valley (side view)
const TOD = { dawn: { top: '#5a74a8', mid: '#a8b4cc', low: '#f2d6b4', hor: '#ffdcae', sunA: 1, sunH: 520, glow: '#ffd09a', grade: '#ffe6cc', gA: 0.16 },
  day: { top: '#4a7ab8', mid: '#94b8da', low: '#e8e2cc', hor: '#f6e2b8', sunA: 1, sunH: 760, glow: '#ffe2b0', grade: '#fff2e0', gA: 0.1 } };
const todAt = (t) => K.palAt(t, [[0, TOD.dawn], [12, TOD.dawn], [44, TOD.day], [62.4, TOD.day]]);
function tree(ctx, cam, t, X, Y, h, r, ph = 0, big = false) {
  const [px, py, z] = K.proj(cam, X, Y, 1);
  if (px < -r * 2 * z || px > W + r * 2 * z) return;
  const sway = Math.sin(t * 0.9 + ph) * 3 * z;
  ctx.save(); ctx.globalAlpha = 0.22; ctx.drawImage(K.glowSprite('#1a1206'), px - r * 1.1 * z, py - 16 * z, r * 2.2 * z, 34 * z); ctx.restore();
  const tw = (big ? 70 : 22) * z;
  ctx.fillStyle = '#6a5038'; ctx.beginPath(); ctx.moveTo(px - tw / 2, py); ctx.quadraticCurveTo(px - tw * 0.3, py - h * 0.5 * z, px - tw * 0.2 + sway * 0.3, py - h * z); ctx.lineTo(px + tw * 0.2 + sway * 0.3, py - h * z); ctx.quadraticCurveTo(px + tw * 0.3, py - h * 0.5 * z, px + tw / 2, py); ctx.closePath(); ctx.fill();
  if (big) { ctx.strokeStyle = '#6a5038'; ctx.lineWidth = 22 * z; ctx.lineCap = 'round'; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(px, py - h * 0.6 * z); ctx.quadraticCurveTo(px + s * r * 0.3 * z, py - h * 0.8 * z, px + s * r * 0.6 * z + sway, py - h * 1.05 * z); ctx.stroke(); } }
  const cy = py - h * z - r * 0.35 * z;
  const n = big ? 26 : 9;
  for (let k = 0; k < n; k++) {
    const an = K.rnd(k, 151 + X) * K.TAU, rr = Math.sqrt(K.rnd(k, 152 + X)) * r * 0.85, bx = px + Math.cos(an) * rr * z + sway * (0.6 + 0.4 * K.rnd(k, 153)), by = cy + Math.sin(an) * rr * 0.62 * z;
    const sz = (big ? 0.42 : 0.5) * r * z * (0.7 + 0.5 * K.rnd(k, 154));
    ctx.fillStyle = K.shade('#4e6a3a', (K.rnd(k, 155 + X) - 0.4) * 0.35 - (Math.sin(an) > 0 ? 0.08 : -0.06));
    ctx.beginPath(); ctx.ellipse(bx, by, sz, sz * 0.82, 0, 0, K.TAU); ctx.fill();
  }
  ctx.fillStyle = K.rgba('#f8e8b0', 0.16); ctx.beginPath(); ctx.ellipse(px - r * 0.3 * z + sway, cy - r * 0.35 * z, r * 0.45 * z, r * 0.25 * z, -0.3, 0, K.TAU); ctx.fill();
}
const ORCH = [];
for (let k = 0; k < 22; k++) ORCH.push([-300 + k * 250 + ((k * 73) % 90), FB - 26 - (k % 3) * 18, 170 + (k % 4) * 30, 110 + (k % 3) * 24]);
function valley(ctx, cam, t, o = {}) {
  const P = todAt(t), hz = cam.hy + (FB - 380) * cam.z;
  const g = ctx.createLinearGradient(0, hz - 1500, 0, hz + 60);
  g.addColorStop(0, P.top); g.addColorStop(0.45, P.mid); g.addColorStop(0.82, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const sx = 0.8 * W - cam.x * 0.01, sy = hz - P.sunH; K.glow(ctx, sx, sy, 600, P.glow, 0.32); K.sun(ctx, sx, sy, 30, 1, { col: '#fff3d6', halo: P.glow });
  const c = A.clouds, cw = c.width, drift = -(t * 9 + cam.x * 0.03);
  ctx.save(); ctx.globalAlpha = 0.7; for (let x = ((drift % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(c, x, hz - 1450, cw, c.height); ctx.restore();
  // the far hills (parallax)
  const p = 0.25, zp = 1 + (cam.z - 1) * p;
  ctx.drawImage(A.far, cam.cx + (-2200 - cam.x * p) * zp, cam.hy + (FB - 820 - cam.y * p) * zp, A.far.width * zp, A.far.height * zp);
  K.haze(ctx, cam.hy + (FB - 60) * zp, 220, '#f4e2c4', 0.35);
  // the meadow and the path
  const [, my] = K.proj(cam, 0, FB - 30, 1);
  ctx.fillStyle = '#7e8e4e'; ctx.fillRect(0, my, W, H - my);
  K.drawLayer(ctx, cam, { variants: [A.meadow], p: 1, x0: -1200, y0: FB - 30, tile: true }, 0);
  const band = (y0, y1, a = 1, xa = -1e9, xb = 1e9) => {
    const pts0 = [], pts1 = [];
    for (let sx2 = -20; sx2 <= W + 20; sx2 += 30) { const X = cam.x + (sx2 - cam.cx) / cam.z; if (X < xa || X > xb) continue; pts0.push([sx2, K.proj(cam, X, y0 + 4 * Math.sin(X / 90), 1)[1]]); pts1.push([sx2, K.proj(cam, X, y1 + 5 * Math.sin(X / 70 + 1), 1)[1]]); }
    if (pts0.length < 2) return;
    ctx.globalAlpha = a; ctx.fillStyle = '#cdb68e'; ctx.beginPath(); ctx.moveTo(...pts0[0]); for (const q of pts0) ctx.lineTo(...q); for (const q of pts1.reverse()) ctx.lineTo(...q); ctx.closePath(); ctx.fill();
    ctx.globalAlpha = 1;
  };
  band(GY - 56, GY + 56);
  band(GY - 104, GY - 52, 0.9, WALLX[0] - 160, WALLX[1] + 120); band(GY - 104, GY - 52, 0.9, ROCKX[0] - 160, ROCKX[1] + 120);
  const list = [{ Y: FB - 1, f: () => spriteAt(ctx, cam, A.village) }];
  for (const [X, Y, h, r] of ORCH) list.push({ Y, f: () => tree(ctx, cam, t, X, Y, h, r, X * 0.01) });
  list.push({ Y: GY - 12, f: () => tree(ctx, cam, t, 256, GY - 12, 330, 300, 1.3, true) });
  list.push({ Y: WALL_Y, f: () => spriteAt(ctx, cam, A.wall) });
  list.push({ Y: ROCK_Y, f: () => spriteAt(ctx, cam, A.rock) });
  if (!o.noMen) { const a = stateA(t), b = stateB(t); list.push({ Y: a.Y, f: () => man(ctx, cam, a) }, { Y: b.Y, f: () => man(ctx, cam, b) }); }
  list.sort((p1, q) => p1.Y - q.Y);
  for (const it of list) it.f();
  grade(ctx, P.grade, P.gA);
  if (o.rays) K.rays(ctx, sx, sy, 1900, '#ffe2a8', 0.12 * o.rays, t, { n: 9, spread: 0.9, dir: Math.PI * 0.62, width: 0.06, seed: 5 });
  K.motes(ctx, t, { n: 22, y0: 500, y1: 1700, col: '#fff0c8', a: 0.25, r: [1.2, 3], rise: 8, seed: 93 });
}

// ------------------------------------------------------------------ from above: the big tree on the path
function withTop(ctx, c, fn) { ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(c.r || 0); ctx.scale(c.z, c.z); ctx.translate(-c.x, -c.y); fn(ctx); ctx.restore(); }
// a man seen from above, facing up; ph: the walking phase; turn: the head turned (-1..1); wave: the inner hand raised
function manTop(ctx, x, y, S, look, { ph = null, turn: tn = 0, wave = 0, side = 1, rot = 0 } = {}) {
  const sw = 0.27 * S, sd = 0.125 * S, hr = 0.058 * S;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#1a1206'), -sw * 0.72 + S * 0.06, -sd * 1.5 + S * 0.04, sw * 1.55, sd * 3.3); ctx.globalAlpha = 1;
  const st = ph == null ? 0 : Math.sin(ph * K.TAU);
  for (const [fx, k] of [[-0.055, 1], [0.055, -1]]) {
    const fy = -0.03 - k * st * 0.09;
    ctx.fillStyle = K.shade(look.skin, -0.18); ctx.beginPath(); ctx.ellipse(fx * S + 1, fy * S + 2, 0.027 * S, 0.05 * S, 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = look.skin; ctx.beginPath(); ctx.ellipse(fx * S, fy * S, 0.024 * S, 0.047 * S, 0, 0, K.TAU); ctx.fill();
  }
  ctx.fillStyle = K.shade(look.robe, -0.2); ctx.beginPath(); ctx.ellipse(0, 0.0, 0.15 * S, 0.1 * S, 0, 0, K.TAU); ctx.fill();
  // arms: swinging while walking; the inner one raised in greeting
  for (const sx of [-1, 1]) {
    const inner = sx === side, sg = sx * st * 0.05, up = inner ? wave : 0;
    const hx = sx * 0.135 * S, hy = (sg - 0.004 - up * 0.17) * S;
    ctx.fillStyle = K.shade(look.robe, -0.1); ctx.beginPath(); ctx.ellipse(hx, (sg * 0.5 - up * 0.08) * S, 0.034 * S, (0.074 + up * 0.05) * S, sx * 0.08, 0, K.TAU); ctx.fill();
    ctx.fillStyle = K.shade(look.skin, -0.06); ctx.beginPath(); ctx.ellipse(hx - sx * up * 0.02 * S, hy - 0.056 * S, 0.02 * S, 0.026 * S, 0, 0, K.TAU); ctx.fill();
  }
  const g = ctx.createLinearGradient(-sw / 2, 0, sw / 2, 0); g.addColorStop(0, K.shade(look.robe, 0.16)); g.addColorStop(0.5, look.robe); g.addColorStop(1, K.shade(look.robe, -0.18));
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, sw / 2, sd / 2, 0, 0, K.TAU); ctx.fill();
  ctx.save(); ctx.translate(0, -0.012 * S); ctx.rotate(tn * 0.7);
  ctx.fillStyle = K.shade(look.skin, -0.1); ctx.beginPath(); ctx.ellipse(0, -hr * 0.55, hr * 0.62, hr * 0.5, 0, 0, K.TAU); ctx.fill();
  const wc = look.wrap || '#e9e2d0', ws = look.wrapStyle || 'turban';
  if (ws === 'ghutra') {
    ctx.fillStyle = K.shade(wc, -0.06); ctx.beginPath(); ctx.moveTo(-hr * 1.05, -hr * 0.1); ctx.quadraticCurveTo(-hr * 1.2, hr * 1.5, -hr * 0.3, hr * 2.1); ctx.lineTo(hr * 0.3, hr * 2.1); ctx.quadraticCurveTo(hr * 1.2, hr * 1.5, hr * 1.05, -hr * 0.1); ctx.closePath(); ctx.fill();
    ctx.fillStyle = wc; ctx.beginPath(); ctx.ellipse(0, -hr * 0.1, hr * 1.02, hr * 1.0, 0, 0, K.TAU); ctx.fill();
    ctx.strokeStyle = K.rgba('#000000', 0.12); ctx.lineWidth = hr * 0.1; for (const k of [-0.5, 0, 0.5]) { ctx.beginPath(); ctx.moveTo(k * hr, -hr * 0.6); ctx.quadraticCurveTo(k * hr * 1.4, hr * 0.8, k * hr * 0.8, hr * 1.9); ctx.stroke(); }
  } else {
    ctx.fillStyle = wc; ctx.beginPath(); ctx.ellipse(0, -hr * 0.15, hr * 1.06, hr * 1.06, 0, 0, K.TAU); ctx.fill();
    ctx.strokeStyle = K.rgba('#5a4a30', 0.28); ctx.lineWidth = hr * 0.12;
    for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.ellipse(0, -hr * 0.15, hr * (1.0 - 0.2 * k), hr * (0.96 - 0.2 * k), 0.4 * k, -2.6 + k, 0.8 + k); ctx.stroke(); }
  }
  ctx.restore();
  ctx.restore();
}
// top-view walk: y goes up the screen; the walkers go round the tree (one each side) and come together past it
const TS = 300, TV = 200, T5 = 21.4;
const topY = (t) => 700 - TV * Math.max(0, t - T5);
function canopy(ctx, t, below) {
  const R = 270;
  if (below) { ctx.save(); ctx.globalAlpha = 0.32; ctx.drawImage(K.glowSprite('#14200c'), -R * 1.1 + 90, -R * 1.0 + 70, R * 2.3, R * 2.1); ctx.restore(); return; }
  for (let k = 0; k < 60; k++) {
    const an = K.rnd(k, 161) * K.TAU, rr = Math.sqrt(K.rnd(k, 162)) * R * 0.86, sw = Math.sin(t * 1.1 + k) * 3;
    const bx = Math.cos(an) * rr + sw, by = Math.sin(an) * rr, sz = R * (0.22 + 0.14 * K.rnd(k, 163));
    ctx.fillStyle = K.shade('#4a6636', (K.rnd(k, 164) - 0.4) * 0.35 + (by < 0 && bx < 0 ? 0.08 : -0.04));
    ctx.beginPath(); ctx.ellipse(bx, by, sz, sz * 0.9, 0, 0, K.TAU); ctx.fill();
  }
  for (let k = 0; k < 30; k++) { const an = K.rnd(k, 171) * K.TAU, rr = Math.sqrt(K.rnd(k, 172)) * R * 0.7; ctx.fillStyle = K.rgba('#d8e8a0', 0.18); ctx.beginPath(); ctx.ellipse(Math.cos(an) * rr - 30, Math.sin(an) * rr - 30, 26, 20, 0, 0, K.TAU); ctx.fill(); }
}
function topScene(ctx, t, cam) {
  withTop(ctx, cam, (x) => {
    x.drawImage(A.top.c, -A.top.ox, -A.top.oy);
    canopy(x, t, true);
    const y = topY(t), lat = splitX(y), dy = 0.5, lat2 = splitX(y - dy), rot = Math.atan2(lat2 - lat, dy);
    const ph = (Math.max(0, t - T5) * TV) / (0.62 * TS);
    const meet = pulse(t, 25.9, 26.2, 26.9, 27.3);
    const wvA = raised(t, 'A'), wvB = raised(t, 'B');
    manTop(x, -lat, y, TS, LK.A, { ph, turn: 0.9 * meet, wave: wvA, side: 1, rot: -rot });
    manTop(x, lat, y + 18, TS, LK.B, { ph: ph + 0.5, turn: -0.9 * meet, wave: wvB, side: -1, rot });
    canopy(x, t, false);
  });
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, 'rgba(255,232,180,0.14)'); g.addColorStop(1, 'rgba(255,232,180,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.restore();
  grade(ctx, '#ffeed8', 0.12);
  K.motes(ctx, t, { n: 26, y0: 200, y1: 1800, col: '#fff0c8', a: 0.25, r: [1.2, 3], rise: 5, seed: 57 });
}

// ------------------------------------------------------------------ the shots
const TOPC = [W / 2, 430];
function S0(ctx, t) {      // cover: past the rock, the two of them greet each other
  const ts = 40.95 + 0.04 * t;
  valley(ctx, camA(ctx, 1905 + 3 * t, 1.62 + 0.01 * t, 1800), ts, { rays: 0.5 });
}
function S1(ctx, t) {      // the valley at morning
  const u = io(t, 0.6, 6.4);
  valley(ctx, camA(ctx, K.lerp(-500, 300, u), K.lerp(0.4, 0.5, u), K.lerp(1480, 1560, u)), t, { rays: 0.6 });
}
function S2(ctx, t) {      // A comes out of his gate
  valley(ctx, camA(ctx, kf(t, [[5.6, -520], [10.4, -640]]), kf(t, [[5.6, 1.35], [10.4, 1.25]]), 1780), t);
}
function S3(ctx, t) {      // B arrives; the greeting; the handshake
  valley(ctx, camA(ctx, kf(t, [[10.2, -720], [13.6, -650], [17.6, -620]]), kf(t, [[10.2, 1.2], [13.8, 1.7], [17.6, 1.78]]), kf(t, [[10.2, 1780], [13.8, 1840]])), t);
  ANCH.c1 = TOPC; ANCH.c2 = TOPC;
}
function S4(ctx, t) {      // walking on together
  const X = (xA(t) + xB(t)) / 2 + 60;
  valley(ctx, camA(ctx, X, kf(t, [[17.4, 1.3], [21.4, 1.2]]), 1770), t);
}
function S5(ctx, t) {      // from above: round the big tree
  const y = topY(t);
  topScene(ctx, t, { x: 0, y: y - 130 + 60 * io(t, 25.6, 27.6), z: K.lerp(1.3, 1.5, io(t, 21.4, 27.6)), r: 0.04 });
  ANCH.c3 = TOPC;
}
function S6(ctx, t) {      // the garden wall
  const X = kf(t, [[27.4, 640], [31.6, 1080], [34.0, 1260]], (u) => u);
  valley(ctx, camA(ctx, X, kf(t, [[27.4, 1.15], [32.0, 1.25], [34.0, 1.3]]), 1790), t);
  ANCH.c4 = TOPC;
}
function S7(ctx, t) {      // the great rock
  valley(ctx, camA(ctx, kf(t, [[33.8, 1560], [39.6, 1800]]), kf(t, [[33.8, 0.9], [39.6, 1.0]]), 1720), t, { rays: 0.3 });
  ANCH.c5 = TOPC;
}
function S8(ctx, t) {      // past the rock: the greeting again
  valley(ctx, camA(ctx, kf(t, [[39.4, 1880], [45.4, 1940]]), kf(t, [[39.4, 1.5], [42.0, 1.75], [45.4, 1.7]]), 1820), t, { rays: 0.45 });
  ANCH.c6 = TOPC;
}
function S9(ctx, t) {      // on together towards the morning sun
  valley(ctx, camA(ctx, kf(t, [[45.2, 2200], [50.6, 2560]]), kf(t, [[45.2, 1.2], [50.6, 1.0]]), 1760), t, { rays: 0.7 });
}
function S10(ctx, t) {     // the camera draws back over the valley
  const u = io(t, 50.2, 62.4);
  valley(ctx, camA(ctx, K.lerp(2560, 3350, u), K.lerp(1.0, 0.42, u), K.lerp(1760, 1500, u)), t, { rays: 0.7 });
}
const SHOTS = [[0, S0, 0], [1.0, S1, 0.9], [5.8, S2, 0.8], [10.4, S3, 0.6], [17.6, S4, 0.6], [21.4, S5, 0.7], [27.6, S6, 0.7], [34.0, S7, 0.6],
  [39.6, S8, 0.5], [45.4, S9, 0.7], [50.4, S10, 0.8]];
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
  style: 'story_valley', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 240, bottom: 860 }, hookBias: 0.08,
  endRegion: { top: 230, bottom: 1120 }, endBias: 0.2,
  scrim: 0.4, vignette: 0.45, grain: 0.045,
};
