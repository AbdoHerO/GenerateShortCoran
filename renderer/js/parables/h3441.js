// h3441 «صلاة الجماعة أفضل من صلاة الفذ بسبع وعشرين درجة» (Ibn ‘Umar; al-Bukhari & Muslim) : STORY EPISODE for a SAYING
// (an everyday situation, no named people, no claimed historical event). Built only from the hadith and its HadeethEnc
// explanation: «فضل صلاة الجماعة على صلاة المنفرد … ولاشك أنَّ من ضيَّع هذا الربح الكبير محروم» (+ benefit: «صحة صلاة المنفرد
// وإجزاؤها عنه؛ لأن لفظ "أفضل" … يدل على أن كلا الصلاتين فيها فضل»). One afternoon in a hillside village of potters:
//   0  cover: inside the village mosque, the rows standing shoulder to shoulder; the potter in the near row (the title);
//   1  the hillside village in the afternoon: from the mosque at the top down the climbing lane to the potter's shop;
//   2  inside: the potter at his wheel, a pot rising between his wet hands, pots drying on the shelves;
//   3  through the door, men walk up the lane towards the mosque; his hands stop, he looks out    «صلاة الجماعة»
//   4  the corner of the shop: his folded prayer mat and his ewer; he comes, looks at it, turns to the door
//                                                                                              «أفضل من صلاة الفذ»
//   5  he washes the clay from his hands at the water jar, hangs up his apron and goes out;
//   6  up the lane: a neighbour (a weaver) comes out of his door and walks with him; at the top, the mosque gate;
//   7  inside the mosque: the two of them step into the last row, shoulder to shoulder;
//   8  the prayer together: the opening takbir, standing, bowing as one                      «بسبع وعشرين درجة»
//   9  prostrating as one, sitting; the camera draws back (the hadith page, the source, the brand).
// Nothing is counted or drawn for the number: no 27 of anything, no steps, stairs or levels; the reward is never pictured.
// The front of the rows and whoever leads the prayer are NEVER in the picture (the rows face the right edge and every
// mosque shot stops inside the rows ahead). Never the Prophet ﷺ in any form; nothing for Allah; faceless adult men
// only. The potter = clay-orange robe, cream cap, dark brown beard (rolled sleeves and a grey apron in the shop); the
// weaver = cream robe with a brown cloak, white turban, grey beard. No text here: every string comes from render_data.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX, LO, LOX;
const ANCH = {}, A = {};

const LK = {
  P: { skin: '#c49a78', beard: '#3a2a1e', robe: '#b5703c', wrap: '#efe6d4', wrapStyle: 'cap', trousers: '#5a3c26', apron: '#a89a80', rolled: true },
  P2: { skin: '#c49a78', beard: '#3a2a1e', robe: '#b5703c', wrap: '#efe6d4', wrapStyle: 'cap', trousers: '#5a3c26' },
  P3: { skin: '#c49a78', beard: '#3a2a1e', robe: '#b5703c', wrap: '#efe6d4', wrapStyle: 'cap', trousers: '#5a3c26', rolled: true },
  V: { skin: '#bd9070', beard: '#9a9288', robe: '#e6dcc6', robe2: '#7a5a3e', cloak: true, wrap: '#fbf8f0', wrapStyle: 'turban', trousers: '#6a5a48' },
};
const LX = [
  { skin: '#c09272', beard: '#5a4a3a', robe: '#c8bca4', robe2: '#7a6a4a', cloak: true, wrap: '#f2ece0', wrapStyle: 'ghutra', trousers: '#5a4a3c' },
  { skin: '#bd9070', beard: '#8a8378', robe: '#9aa486', wrap: '#ffffff', wrapStyle: 'turban', trousers: '#6b5a48' },
  { skin: '#b88a66', beard: '#1e1612', robe: '#d6c49a', wrap: '#e4dccb', wrapStyle: 'cap', trousers: '#4a4a40' },
  { skin: '#c49a78', beard: '#4a3a2e', robe: '#5a7a8c', wrap: '#efe8da', wrapStyle: 'turban', trousers: '#3a4a5a' },
  { skin: '#b0805a', beard: '#2c241e', robe: '#e8dcc4', robe2: '#5a6a4a', cloak: true, wrap: '#ddd6c6', wrapStyle: 'ghutra', trousers: '#54463a' },
  { skin: '#c09272', beard: '#6e6258', robe: '#7a5a6a', wrap: '#f3ecde', wrapStyle: 'turban', trousers: '#4a3a44' },
  { skin: '#b98d68', beard: '#241a12', robe: '#8e7052', wrap: '#ece2cc', wrapStyle: 'turban', trousers: '#4e4032' },
  { skin: '#c49a78', beard: '#3a2a1e', robe: '#e0d6c0', wrap: '#f6f0e2', wrapStyle: 'cap', trousers: '#6a5a48' },
  { skin: '#b4865f', beard: '#4a3426', robe: '#6a8a5a', wrap: '#fbf8f0', wrapStyle: 'cap', trousers: '#4a5030' },
];

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const REST = [[-0.02, -0.5], [0.02, -0.49]];
const breathe = (t, ph = 0) => 0.006 * Math.sin(t * 1.9 + ph);
function turn(t, a, from, to, d = 0.35) {
  if (t <= a) return from; if (t >= a + d) return to;
  const u = (t - a) / d, f = K.lerp(from, to, (1 - Math.cos(Math.PI * u)) / 2);
  return Math.sign(f || to) * Math.max(0.14, Math.abs(f));
}
const cm = (X, z, hy) => ({ x: X, y: 0, z, hy, cx: W / 2 });
function camA(ctx, X, z, sy, Y = GY) { const c = cm(X, z, sy - Y * z); c.ctx = ctx; return c; }
const LIN = { dir: -1, rim: '#ffe2b0', rimA: 0.55, key: '#fff0d8', keyA: 0.14, amb: '#3a2616', ambA: 0.08, shadow: '#24182a', tex: 0.12 };
const LOUT = { dir: -1, rim: '#ffd29a', rimA: 0.75, key: '#fff0d2', keyA: 0.2, amb: '#ffe8c4', ambA: 0.04, shadow: '#24182a', tex: 0.12 };
function toLocal(a, X, Y) { const s = MH * (a.sc || 1), f = Math.sign(a.facing) || 1; return [((X - a.X) / s) * f, (Y - a.Y) / s]; }
function man(ctx, cam, a, L, sh = 0.18) {
  const [x, y, z] = K.proj(cam, a.X, a.Y, 1), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  a.sx = x; a.sy = y; a.s = s;
  if (x < -s || x > W + s || al <= 0.01) return a;
  if (sh > 0) { ctx.save(); ctx.globalAlpha = sh * al; ctx.translate(x, y); ctx.transform(1, 0, -L.dir * 1.1, 0.12, 0, 0); ctx.drawImage(K.glowSprite('#1a0e06'), -s * 0.16, -s, s * 0.32, s); ctx.restore(); }
  K.figure(ctx, x, y, s, a.facing, a.pose, a.look, L, { shadowA: 0.36 * al, alpha: al });
  return a;
}
const walk = (a, dist, lean = 0.05) => { a.pose = K.walkPose(dist / MH, { lean }); return a; };
function grade(ctx, col, a) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function spriteAt(ctx, cam, S) { const [sx, sy, z] = K.proj(cam, S.X0, S.Y0, 1); if (sx < W && sx + S.w * z > 0) ctx.drawImage(S.c, sx, sy, S.w * z, S.h * z); }
function sprite(X0, X1, Hmax, fn, pad = 30, base = FB, ps = PS) {
  const w = X1 - X0, [c, x] = K.mk((w + 2 * pad) * ps, (Hmax + 6) * ps);
  x.setTransform(ps, 0, 0, ps, pad * ps, Hmax * ps);
  fn(x, w);
  return { c, X0: X0 - pad, Y0: base - Hmax, w: w + 2 * pad, h: Hmax + 6 };
}
function soft(dst, q, fn) {
  LOX.setTransform(1, 0, 0, 1, 0, 0); LOX.globalAlpha = 1; LOX.globalCompositeOperation = 'source-over'; LOX.clearRect(0, 0, LO.width, LO.height);
  LOX.setTransform(q, 0, 0, q, 0, 0); fn(LOX); LOX.setTransform(1, 0, 0, 1, 0, 0);
  dst.save(); dst.imageSmoothingEnabled = true; dst.imageSmoothingQuality = 'high';
  dst.drawImage(LO, 0, 0, W * q, H * q, 0, 0, W, H); dst.restore();
}
function wallTex(x, w, h, col, seed, dens = 240, x0 = 0, y0 = 0) {
  for (let i = 0; i < (w * h) / dens; i++) {
    const cx = x0 + K.rnd(i, seed) * w, cy = y0 - K.rnd(i, seed + 1) * h;
    K.dab(x, cx, cy, 18 + K.rnd(i, seed + 2) * 60, 3 + K.rnd(i, seed + 3) * 7, (K.rnd(i, seed + 4) - 0.5) * 0.25, K.shade(col, (K.rnd(i, seed + 5) - 0.5) * 0.14), 0.3, i + seed * 1000, 3);
  }
}
function woodRect(x, x0, y0, w, h, col, seed, vert = false) {
  x.fillStyle = col; x.fillRect(x0, y0, w, h);
  x.strokeStyle = K.rgba('#2a1608', 0.22); x.lineWidth = 1.2;
  const n = Math.max(2, Math.floor((vert ? w : h) / 7));
  for (let k = 1; k < n; k++) {
    x.beginPath();
    if (vert) { const u = x0 + (k / n) * w + (K.rnd(k, seed) - 0.5) * 2; x.moveTo(u, y0); x.bezierCurveTo(u + 2, y0 + h * 0.3, u - 2, y0 + h * 0.7, u + 1, y0 + h); }
    else { const v = y0 + (k / n) * h + (K.rnd(k, seed) - 0.5) * 2; x.moveTo(x0, v); x.bezierCurveTo(x0 + w * 0.3, v + 2, x0 + w * 0.7, v - 2, x0 + w, v + 1); }
    x.stroke();
  }
  x.fillStyle = K.rgba('#fff2dc', 0.18); if (vert) x.fillRect(x0, y0, 3, h); else x.fillRect(x0, y0, w, 3);
}
function pointedArch(x, a, b, spring, top) {
  x.moveTo(a, spring); x.quadraticCurveTo(a + (b - a) * 0.04, top + (spring - top) * 0.25, (a + b) / 2, top);
  x.quadraticCurveTo(b - (b - a) * 0.04, top + (spring - top) * 0.25, b, spring);
}
// a pot in profile: base at (cx, by), height h, belly width w; kinds: jar, bowl, jug, vase
function pot(x, cx, by, h, w, col, kind = 0, lit = 0.18) {
  const nw = w * (kind === 1 ? 0.9 : kind === 2 ? 0.34 : 0.42), bw = w * (kind === 1 ? 0.45 : 0.5);
  x.fillStyle = col; x.beginPath(); x.moveTo(cx - bw / 2, by);
  if (kind === 1) { x.bezierCurveTo(cx - w / 2, by - h * 0.2, cx - w / 2, by - h * 0.9, cx - nw / 2, by - h); x.lineTo(cx + nw / 2, by - h); x.bezierCurveTo(cx + w / 2, by - h * 0.9, cx + w / 2, by - h * 0.2, cx + bw / 2, by); }
  else { x.bezierCurveTo(cx - w * 0.62, by - h * 0.2, cx - w * 0.6, by - h * 0.72, cx - nw / 2, by - h * 0.86); x.lineTo(cx - nw / 2 - 3, by - h); x.lineTo(cx + nw / 2 + 3, by - h); x.lineTo(cx + nw / 2, by - h * 0.86); x.bezierCurveTo(cx + w * 0.6, by - h * 0.72, cx + w * 0.62, by - h * 0.2, cx + bw / 2, by); }
  x.closePath(); x.fill();
  if (kind === 2) { x.strokeStyle = col; x.lineWidth = Math.max(2, w * 0.07); x.beginPath(); x.moveTo(cx + nw / 2, by - h * 0.86); x.quadraticCurveTo(cx + w * 0.62, by - h * 0.86, cx + w * 0.44, by - h * 0.5); x.stroke(); }
  x.fillStyle = K.rgba('#fff4e0', lit); x.beginPath(); x.ellipse(cx - w * 0.2, by - h * 0.5, w * 0.08, h * 0.28, 0, 0, K.TAU); x.fill();
  x.fillStyle = K.rgba('#1a0e06', 0.18); x.beginPath(); x.ellipse(cx + w * 0.24, by - h * 0.45, w * 0.1, h * 0.3, 0, 0, K.TAU); x.fill();
  x.strokeStyle = K.rgba('#3a2010', 0.22); x.lineWidth = 1.5; x.beginPath(); x.moveTo(cx - w * 0.45, by - h * 0.55); x.quadraticCurveTo(cx, by - h * 0.5, cx + w * 0.45, by - h * 0.55); x.stroke();
}
const CLAY = ['#c9b496', '#b5653a', '#d0bc9c', '#a85a34', '#c4a684', '#9a4e2e'];

// ------------------------------------------------------------------ painting (setup)
// the workshop: shelves of pots, the door to the lane, the corner with the prayer mat and the ewer, the water jar
const WK = { X0: -1250, X1: 1250, h: 1250 }, DOORW = { a: -720, b: -500, h: 500 }, JAR = -330, PEG = -440;
function paintWorkshop() {
  return sprite(WK.X0, WK.X1, WK.h, (x, w) => {
    const X = (v) => v - WK.X0, col = '#d2bc98';
    x.fillStyle = col; x.fillRect(0, -WK.h, w, WK.h + 6); wallTex(x, w, 1080, col, 801, 230);
    x.fillStyle = '#a88e6c'; x.fillRect(0, -70, w, 76); wallTex(x, w, 70, '#a88e6c', 807, 150);
    // ceiling: palm logs and reeds
    x.fillStyle = '#4a3020'; x.fillRect(0, -WK.h, w, WK.h - 1040);
    for (let u = 0; u < w; u += 9) { x.fillStyle = K.shade('#8a6a44', (K.rnd(u, 3) - 0.5) * 0.3); x.fillRect(u, -1090, 7, 50); }
    for (let u = 40; u < w; u += 230) { x.fillStyle = '#5a3a22'; x.beginPath(); x.ellipse(u, -1066, 36, 30, 0, 0, K.TAU); x.fill(); x.fillStyle = '#8a6a44'; x.beginPath(); x.ellipse(u, -1066, 26, 21, 0, 0, K.TAU); x.fill(); }
    // the door (bright lane outside is drawn per frame through it)
    const da = X(DOORW.a), db = X(DOORW.b);
    x.clearRect(da, -DOORW.h, db - da, DOORW.h + 6);
    woodRect(x, da - 30, -DOORW.h - 34, db - da + 60, 34, '#5e3c22', 11);
    woodRect(x, da - 24, -DOORW.h, 24, DOORW.h, '#6a4428', 12, true); woodRect(x, db, -DOORW.h, 22, DOORW.h, '#6a4428', 13, true);
    // shelves of pots (unfired pale clay and fired red)
    for (const [sy, s0, s1, seed] of [[-430, -560, 420, 1], [-640, -560, 420, 2], [-850, -300, 420, 3]]) {
      woodRect(x, X(s0), sy, s1 - s0, 18, '#7a5232', 30 + seed);
      x.fillStyle = K.rgba('#1a0e06', 0.2); x.fillRect(X(s0), sy + 18, s1 - s0, 8);
      for (const bx of [X(s0) + 14, X(s1) - 24]) { x.fillStyle = '#5a3a22'; x.beginPath(); x.moveTo(bx, sy + 18); x.lineTo(bx + 10, sy + 18); x.lineTo(bx + 4, sy + 60); x.closePath(); x.fill(); }
      let u = X(s0) + 30;
      for (let k = 0; u < X(s1) - 40; k++) {
        const kind = Math.floor(K.rnd(k, seed * 7) * 3), h = 60 + K.rnd(k, seed * 7 + 1) * 70, wd = kind === 1 ? 80 + K.rnd(k, seed) * 30 : 46 + K.rnd(k, seed * 7 + 2) * 30;
        pot(x, u + wd / 2, sy, kind === 1 ? h * 0.55 : h, wd, CLAY[(k + seed * 2) % CLAY.length], kind);
        u += wd + 14 + K.rnd(k, seed * 7 + 3) * 16;
      }
    }
    // big jars on the floor by the wall
    for (const [cx, h, wd, c] of [[330, 170, 120, CLAY[1]], [470, 140, 104, CLAY[0]]]) pot(x, X(cx), -6, h, wd, c, 0);
    // the peg for the apron
    x.fillStyle = '#4a2e1a'; x.fillRect(X(PEG) - 5, -300, 10, 26); x.beginPath(); x.arc(X(PEG), -300, 9, 0, K.TAU); x.fill();
    // a small high window
    x.fillStyle = '#4a2e1a'; x.fillRect(X(-200) - 60, -1010, 120, 110);
    x.fillStyle = '#fff0c8'; x.fillRect(X(-200) - 50, -1000, 100, 90);
    x.strokeStyle = '#6a4a30'; x.lineWidth = 5; for (let k = 1; k < 4; k++) { x.beginPath(); x.moveTo(X(-200) - 50 + k * 25, -1000); x.lineTo(X(-200) - 50 + k * 25, -910); x.stroke(); }
    // the corner: a low platform (dakka), the folded prayer mat, the ewer; a niche above it
    const c0 = X(600), c1 = X(900);
    x.fillStyle = '#c2a67e'; x.fillRect(c0, -100, c1 - c0, 100); wallTex(x, c1 - c0, 100, '#c2a67e', 821, 120, c0, 0);
    x.fillStyle = K.shade('#c2a67e', 0.12); x.fillRect(c0 - 6, -108, c1 - c0 + 12, 12);
    x.fillStyle = '#2f5a4a'; x.beginPath(); x.roundRect(c0 + 40, -146, 150, 40, 6); x.fill();
    x.fillStyle = '#8a3a2a'; x.fillRect(c0 + 44, -138, 142, 7); x.fillRect(c0 + 44, -122, 142, 5);
    x.fillStyle = '#e8d6a8'; for (let k = 0; k < 9; k++) x.fillRect(c0 + 32, -144 + k * 4.4, 9, 2.4);
    x.fillStyle = K.rgba('#ffffff', 0.15); x.fillRect(c0 + 40, -146, 150, 5);
    pot(x, c0 + 240, -108, 74, 44, '#8a6a4a', 2, 0.25);
    x.fillStyle = '#7a5a3a'; x.beginPath(); x.moveTo(c0 + 258, -160); x.quadraticCurveTo(c0 + 290, -170, c0 + 296, -190); x.lineTo(c0 + 290, -192); x.quadraticCurveTo(c0 + 282, -172, c0 + 256, -168); x.fill();
    x.fillStyle = '#b89c76'; x.beginPath(); x.moveTo(c0 + 110, -330); x.lineTo(c0 + 110, -430); x.arc(c0 + 150, -430, 40, Math.PI, 0); x.lineTo(c0 + 190, -330); x.closePath(); x.fill();
    x.fillStyle = K.rgba('#3a2414', 0.35); x.fill();
    pot(x, c0 + 150, -334, 34, 30, '#a8785a', 1);
  });
}
function paintFloor(base = '#a88a66') {
  const Wc = 2400, Hc = 900, [c, x] = K.mk(Wc, Hc);
  const g = x.createLinearGradient(0, 0, 0, Hc); g.addColorStop(0, K.shade(base, -0.06)); g.addColorStop(0.35, base); g.addColorStop(1, K.shade(base, -0.1));
  x.fillStyle = g; x.fillRect(0, 0, Wc, Hc);
  for (let i = 0; i < 1100; i++) {
    const cx = K.rnd(i, 601) * Wc, cy = Math.pow(K.rnd(i, 602), 0.9) * Hc, L = (20 + K.rnd(i, 603) * 70) * (0.6 + cy / 600);
    for (const ox of [-Wc, 0, Wc]) K.dab(x, cx + ox, cy, L, 3 + cy / 250, 0, K.shade(base, (K.rnd(i, 604) - 0.5) * 0.2), 0.25, i + 6000, 3);
  }
  const sh = x.createLinearGradient(0, 0, 0, 60); sh.addColorStop(0, K.rgba('#2a1608', 0.4)); sh.addColorStop(1, K.rgba('#2a1608', 0));
  x.fillStyle = sh; x.fillRect(0, 0, Wc, 60);
  return c;
}
// the village mosque's prayer hall (side wall): whitewash, a green dado, timber posts, palm-log ceiling, small windows
const HALL = { X0: -1500, X1: 2300, h: 1500 };
function paintHall() {
  return sprite(HALL.X0, HALL.X1, HALL.h, (x, w) => {
    const col = '#ede6d8';
    x.fillStyle = col; x.fillRect(0, -HALL.h, w, HALL.h + 6); wallTex(x, w, 1150, col, 901, 260);
    x.fillStyle = '#5f8a72'; x.fillRect(0, -190, w, 196); wallTex(x, w, 190, '#5f8a72', 905, 160);
    x.fillStyle = '#c9a457'; x.fillRect(0, -196, w, 6); x.fillStyle = K.rgba('#2a3a2e', 0.3); x.fillRect(0, -190, w, 4);
    // niches between the posts, small windows high up, timber posts with corbels
    for (let k = 0; k < 13; k++) {
      const X = k * 300 + 150;
      x.fillStyle = '#d8ceb8'; x.beginPath(); x.moveTo(X - 52, -260); x.lineTo(X - 52, -470); pointedArch(x, X - 52, X + 52, -470, -560); x.lineTo(X + 52, -260); x.closePath(); x.fill();
      x.fillStyle = K.rgba('#5a4a30', 0.18); x.fill();
      x.fillStyle = '#4a3020'; x.beginPath(); x.roundRect(X - 44, -900, 88, 120, [44, 44, 3, 3]); x.fill();
      x.save(); x.beginPath(); x.roundRect(X - 36, -892, 72, 106, [36, 36, 2, 2]); x.clip();
      x.fillStyle = '#fff0c4'; x.fillRect(X - 40, -900, 80, 120);
      x.strokeStyle = '#6a4a30'; x.lineWidth = 4; for (let u = -60; u < 60; u += 16) { x.beginPath(); x.moveTo(X + u, -900); x.lineTo(X + u + 60, -780); x.stroke(); x.beginPath(); x.moveTo(X + u + 60, -900); x.lineTo(X + u, -780); x.stroke(); }
      x.restore();
      const P = X + 150;
      woodRect(x, P - 22, -1040, 44, 1040, '#6a4428', 40 + k, true);
      x.fillStyle = K.rgba('#1a0e06', 0.18); x.fillRect(P + 22, -1040, 8, 1040);
      woodRect(x, P - 70, -1060, 140, 26, '#5a3a22', 60 + k);
    }
    x.fillStyle = '#3a2616'; x.fillRect(0, -HALL.h, w, HALL.h - 1060);
    for (let u = 0; u < w; u += 8) { x.fillStyle = K.shade('#7a5a3a', (K.rnd(u, 5) - 0.5) * 0.3); x.fillRect(u, -1120, 6, 60); }
    for (let u = 60; u < w; u += 200) { x.fillStyle = '#4a2e1a'; x.beginPath(); x.ellipse(u, -1100, 34, 28, 0, 0, K.TAU); x.fill(); x.fillStyle = '#8a6a44'; x.beginPath(); x.ellipse(u, -1100, 24, 19, 0, 0, K.TAU); x.fill(); x.strokeStyle = K.rgba('#5a3a22', 0.6); x.lineWidth = 2; x.beginPath(); x.arc(u, -1100, 12, 0, K.TAU); x.stroke(); }
  });
}
// the green carpet (tileable); the row lines are drawn per frame
function paintCarpet() {
  const [c, x] = K.mk(2400, 1500), base = '#3e6e52';
  x.fillStyle = base; x.fillRect(0, 0, 2400, 1500);
  for (let i = 0; i < 1800; i++) {
    const cx = K.rnd(i, 811) * 2400, cy = K.rnd(i, 812) * 1500;
    for (const ox of [-2400, 0, 2400]) K.dab(x, cx + ox, cy, 30 + K.rnd(i, 813) * 60, 2 + K.rnd(i, 814) * 4, 0, K.shade(base, (K.rnd(i, 815) - 0.5) * 0.16), 0.3, i + 15000, 3);
  }
  const sh = x.createLinearGradient(0, 0, 0, 60); sh.addColorStop(0, K.rgba('#0a1a10', 0.5)); sh.addColorStop(1, K.rgba('#0a1a10', 0));
  x.fillStyle = sh; x.fillRect(0, 0, 2400, 60);
  return c;
}
// the hillside lane: it climbs to the right; the houses step up with it; the mosque at the top
const SLOPE = 0.13, laneY = (X) => GY - SLOPE * X, fbAt = (X) => laneY(X) - 64;
const ST = { X0: -1700, X1: 2500 }, ST_TOP = fbAt(2500) - 980, ST_BOT = fbAt(-1700) + 12;
const SHOP_DOOR = -900, WEAVER_DOOR = -470, GATE = 1900;
function paintStreet() {
  const w = ST.X1 - ST.X0, h = ST_BOT - ST_TOP, [c, x] = K.mk(w, h);
  const X = (v) => v - ST.X0, Y = (v) => v - ST_TOP;
  const house = (a, b, hh, col, seed, deco) => {
    const base = fbAt(b), lo = fbAt(a);
    x.fillStyle = col; x.fillRect(X(a), Y(base - hh), b - a, hh + 2);
    wallTex(x, b - a, hh, col, seed, 220, X(a), Y(base));
    x.fillStyle = K.shade(col, -0.12); x.beginPath(); x.moveTo(X(a), Y(base)); x.lineTo(X(b), Y(base)); x.lineTo(X(b), Y(fbAt(b)) + 2); x.lineTo(X(a), Y(lo) + 2); x.closePath(); x.fill();
    x.fillStyle = K.shade(col, 0.08); x.fillRect(X(a) - 6, Y(base - hh) - 14, b - a + 12, 16);
    for (let u = X(a) + 16; u < X(b) - 20; u += 90) { x.fillStyle = '#5a3a22'; x.fillRect(u, Y(base - hh) + 8, 22, 18); }
    deco && deco(base);
  };
  const door = (cx, base, dw, dh, col) => { x.fillStyle = K.shade(col, -0.35); x.fillRect(X(cx) - dw / 2 - 8, Y(base) - dh - 8, dw + 16, dh + 8); x.fillStyle = col; x.fillRect(X(cx) - dw / 2, Y(base) - dh, dw, dh); x.strokeStyle = K.rgba('#1a0e06', 0.3); x.lineWidth = 3; for (let k = 1; k < 4; k++) { x.beginPath(); x.moveTo(X(cx) - dw / 2 + k * dw / 4, Y(base) - dh); x.lineTo(X(cx) - dw / 2 + k * dw / 4, Y(base)); x.stroke(); } };
  const win = (cx, cy, ww, hh) => { x.fillStyle = '#3a2416'; x.beginPath(); x.roundRect(X(cx) - ww / 2, Y(cy) - hh / 2, ww, hh, [ww / 2, ww / 2, 2, 2]); x.fill(); x.strokeStyle = '#8a6a40'; x.lineWidth = 3; for (let k = -1; k <= 1; k++) { x.beginPath(); x.moveTo(X(cx) + k * ww / 4, Y(cy) - hh / 2 + 8); x.lineTo(X(cx) + k * ww / 4, Y(cy) + hh / 2); x.stroke(); } };
  house(-1700, -1180, 470, '#ece4d4', 11, (b) => { door(-1450, b, 120, 250, '#3f6e8a'); win(-1300, b - 340, 60, 90); });
  // the potter's shop: a door, boards on trestles with pots drying in the sun
  house(-1180, -620, 520, '#e2d2b4', 21, (b) => {
    door(SHOP_DOOR, b, 150, 290, '#6a4428'); win(-720, b - 360, 70, 100);
    for (const [s0, s1, sy] of [[-1150, -980, 120], [-830, -650, 120]]) {
      woodRect(x, X(s0), Y(b - sy), s1 - s0, 12, '#7a5232', s0);
      for (const lx of [s0 + 12, s1 - 22]) { x.fillStyle = '#5a3a22'; x.fillRect(X(lx), Y(b - sy) + 12, 10, sy - 12); }
      for (let k = 0; k < 4; k++) pot(x, X(s0) + 24 + k * ((s1 - s0 - 40) / 3.4), Y(b - sy), 44 + (k % 2) * 16, 34 + (k % 3) * 6, CLAY[k % 4], k % 3);
    }
  });
  house(-620, -100, 450, '#dcc49c', 31, (b) => {
    door(WEAVER_DOOR, b, 130, 270, '#4f7a5a'); win(-230, b - 320, 60, 90);
    // a woven cloth hanging on a line by his door
    x.strokeStyle = '#5a3a22'; x.lineWidth = 3; x.beginPath(); x.moveTo(X(-400), Y(b - 330)); x.lineTo(X(-150), Y(b - 330)); x.stroke();
    for (let k = 0; k < 6; k++) { x.fillStyle = ['#a8423a', '#e8d6a8', '#2f5a6a', '#c9a457', '#a8423a', '#e8d6a8'][k]; x.fillRect(X(-380) + k * 34, Y(b - 326), 34, 150); }
  });
  house(-100, 420, 500, '#efe8da', 41, (b) => { door(260, b, 120, 250, '#3f6e8a'); win(40, b - 330, 70, 100);
    x.fillStyle = '#7a5232'; x.fillRect(X(-30), Y(b - 300), 160, 70); x.strokeStyle = '#4a2e1a'; x.lineWidth = 3; for (let k = 1; k < 8; k++) { x.beginPath(); x.moveTo(X(-30) + k * 20, Y(b - 300)); x.lineTo(X(-30) + k * 20, Y(b - 230)); x.stroke(); } });
  house(420, 980, 420, '#e0cca8', 51, (b) => { door(820, b, 120, 240, '#6a4428'); win(560, b - 300, 60, 90); });
  house(980, 1500, 480, '#ece4d4', 61, (b) => { door(1120, b, 120, 250, '#4f7a5a'); win(1340, b - 340, 60, 90); });
  // the mosque at the top: a whitewashed courtyard wall, the arched gate, a small dome, the square minaret
  const mb = fbAt(2500);
  x.fillStyle = '#f4efe4'; x.beginPath(); x.ellipse(X(2080), Y(mb - 440), 150, 150, 0, Math.PI, 0); x.fill();
  x.fillStyle = '#c9a457'; x.fillRect(X(2080) - 3, Y(mb - 640), 6, 50);
  const mx = X(2330);
  x.fillStyle = '#f4efe4'; x.fillRect(mx - 55, Y(mb - 960), 110, 960);
  x.fillStyle = K.rgba('#8a7a5a', 0.18); x.fillRect(mx + 20, Y(mb - 960), 35, 960);
  x.fillStyle = '#e4dccb'; x.fillRect(mx - 72, Y(mb - 760), 144, 18); x.fillRect(mx - 72, Y(mb - 980), 144, 22);
  for (const yy of [mb - 560, mb - 860]) { x.fillStyle = '#3a2a1c'; x.beginPath(); x.roundRect(mx - 14, Y(yy), 28, 60, [14, 14, 2, 2]); x.fill(); }
  house(1500, 2500, 400, '#f2ede2', 71, (b) => {
    x.fillStyle = '#d8ceb8'; x.beginPath(); x.moveTo(X(GATE) - 130, Y(b)); x.lineTo(X(GATE) - 130, Y(b - 250)); pointedArch(x, X(GATE) - 130, X(GATE) + 130, Y(b - 250), Y(b - 380)); x.lineTo(X(GATE) + 130, Y(b)); x.closePath(); x.fill();
    const g = x.createLinearGradient(0, Y(b - 340), 0, Y(b)); g.addColorStop(0, '#4a3a2a'); g.addColorStop(1, '#8a6a44');
    x.fillStyle = g; x.beginPath(); x.moveTo(X(GATE) - 100, Y(b)); x.lineTo(X(GATE) - 100, Y(b - 230)); pointedArch(x, X(GATE) - 100, X(GATE) + 100, Y(b - 230), Y(b - 340)); x.lineTo(X(GATE) + 100, Y(b)); x.closePath(); x.fill();
    x.fillStyle = '#5f8a72'; x.fillRect(X(1500), Y(b - 400) + 30, 1000, 10);
    win(1650, b - 230, 60, 100); win(2200, b - 230, 60, 100);
  });
  return { c, X0: ST.X0, Y0: ST_TOP, w, h };
}
// the village higher up the hill behind (one painted canvas, parallax)
function paintBackHill() {
  const w = 5200, h = 1300, [c, x] = K.mk(w, h);
  const ridge = K.paintRidge({ w, h: 700, seed: 17, top: 260, amp: 120, cells: 5, oct: 3, stops: [[0, '#b8a888'], [1, '#a89474']], paint: 0.4, rim: { col: '#fff0d8', a: 0.3, w: 2 } });
  x.drawImage(ridge.c, 0, 0);
  // the hillside rising to the right with houses stepping up
  x.fillStyle = '#c8b08a'; x.beginPath(); x.moveTo(0, h); for (let u = 0; u <= w; u += 40) x.lineTo(u, 600 - u * 0.12 + 30 * Math.sin(u / 300)); x.lineTo(w, h); x.closePath(); x.fill();
  for (let i = 0; i < 150; i++) {
    const u = K.rnd(i, 21) * w, gy = 600 - u * 0.12 + 30 * Math.sin(u / 300) + 40 + K.rnd(i, 22) * 300, ww = 70 + K.rnd(i, 23) * 90, hh = 50 + K.rnd(i, 24) * 70;
    const col = ['#efe8da', '#e4d4b4', '#dcc49c', '#f2ede2'][i % 4];
    x.fillStyle = K.shade(col, -0.18); x.fillRect(u + ww, gy - hh, ww * 0.2, hh);
    x.fillStyle = col; x.fillRect(u, gy - hh, ww, hh);
    x.fillStyle = '#4a3a2c'; x.fillRect(u + ww * 0.3, gy - hh * 0.55, 8, 14);
    if (K.rnd(i, 25) < 0.2) { x.fillStyle = '#5a6e40'; x.beginPath(); x.ellipse(u - 20, gy - hh * 0.8, 40, 34, 0, 0, K.TAU); x.fill(); }
  }
  return c;
}
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H); [LO, LOX] = K.mk(W / 2, H / 2);
  A.wk = paintWorkshop(); A.wkFloor = paintFloor('#a88a66');
  A.hall = paintHall(); A.carpet = paintCarpet();
  A.street = paintStreet(); A.back = paintBackHill(); A.lane = paintFloor('#cdb48c');
  A.clouds = K.paintSky({ w: 2160, h: 900, seed: 71, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.2, y1: 0.8, cover: 0.3, col: '#d8c8c0', lit: '#fff4e4', litBottom: 0.75, sx: 700, sy: 70, flat: false } });
}

// ------------------------------------------------------------------ the potter in his shop
const PX = -180, WHEEL = PX + 0.31 * MH, WH_Y = GY - 0.24 * MH;
const potH = (t) => K.lerp(34, 112, io(t, 5.0, 11.4));
function potterShop(t) {
  const a = { X: PX, Y: GY, facing: 1, look: LK.P, sc: 1 };
  if (t < 15.6) {
    // at the wheel: his hands on the rising pot; then they stop, and he turns to look out of the door
    const h = potH(t), top = toLocal(a, WHEEL - 26, WH_Y - h * 0.8), side = toLocal(a, WHEEL + 30, WH_Y - h * 0.45);
    const wob = 0.008 * Math.sin(t * 9), off = io(t, 11.9, 12.6);
    const knees = [[0.17, -0.17], [0.19, -0.16]];
    a.facing = turn(t, 12.6, 1, -1, 0.5);
    a.pose = K.sitPose({ lean: K.lerp(0.22, 0.04, off), hands: [mixP([side[0], side[1] + wob], knees[0], off), mixP([top[0], top[1] - wob], knees[1], off)], headTilt: K.lerp(0.18, -0.04, off) + breathe(t) });
    return a;
  }
  // S4: he comes to the corner, looks at his folded mat, turns to the door
  if (t < 20.0) {
    a.X = Math.min(520, 360 + (t - 16.3) * 145);
    if (t < 17.4) return walk(a, (t - 16.3) * 145, 0.04);
    a.facing = turn(t, 18.8, 1, -1, 0.4);
    const look = pulse(t, 17.6, 18.0, 18.4, 18.8);
    a.pose = K.standPose({ lean: 0.03 + 0.04 * look, headTilt: 0.06 + 0.2 * look + breathe(t), hands: REST });
    if (t > 19.0) { a.X = 520 - (t - 19.0) * 150; return walk(a, (t - 19.0) * 150, 0.04); }
    return a;
  }
  // S5: he pours water over his hands at the jar; the apron to its peg; out through the door
  a.facing = -1; a.look = t < 23.05 ? LK.P : LK.P2;
  const V5 = 200;
  if (t < 21.05) { a.X = K.lerp(-60, JAR + 60, K.prog(t, 20.0, 21.05)); return walk(a, (t - 20.0) * V5, 0.04); }
  if (t < 22.2) {
    a.X = JAR + 60;
    const dip = toLocal(a, JAR + 22, GY - 0.66 * MH), pour = pulse(t, 21.25, 21.45, 21.9, 22.1);
    const hf = mixP(REST[0], [0.2, -0.62 + 0.04 * Math.sin(t * 7)], io(t, 21.1, 21.3) * (1 - io(t, 22.0, 22.2)));
    const hn = mixP(REST[1], mixP(dip, [0.24, -0.72], pour), io(t, 21.05, 21.25) * (1 - io(t, 22.0, 22.2)));
    a.pose = K.standPose({ lean: 0.12, hands: [hf, hn], headTilt: 0.2 + breathe(t) });
    return a;
  }
  if (t < 22.8) { a.X = K.lerp(JAR + 60, PEG + 50, K.prog(t, 22.2, 22.8)); return walk(a, (t - 22.2) * V5, 0.04); }
  if (t < 23.3) {
    a.X = PEG + 50;
    const up = toLocal(a, PEG, FB - 292), r = pulse(t, 22.8, 23.0, 23.1, 23.3);
    a.pose = K.standPose({ lean: 0.02, hands: [REST[0], mixP(REST[1], up, r)], headTilt: -0.06 * r + breathe(t) });
    return a;
  }
  a.X = K.lerp(PEG + 50, (DOORW.a + DOORW.b) / 2, K.prog(t, 23.3, 24.4));
  if (t > 24.1) { a.Y = K.lerp(GY, FB + 8, io(t, 24.1, 24.6)); a.sc = K.lerp(1, 0.9, io(t, 24.1, 24.6)); a.alpha = 1 - io(t, 24.25, 24.65); }
  return walk(a, (t - 23.3) * V5, 0.04);
}
// the wheel, the spinning pot, the pit, the water bowl, the pots drying by the wheel
function wheel(ctx, cam, t) {
  const z = cam.z, P = (X, Y) => K.proj(cam, X, Y, 1), [wx, wy] = P(WHEEL, WH_Y), [, gy] = P(0, GY + 4);
  ctx.fillStyle = '#4a3220'; ctx.beginPath(); ctx.ellipse(wx, gy + 8 * z, 120 * z, 16 * z, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#6a4428'; ctx.fillRect(wx - 7 * z, wy, 14 * z, gy - wy);
  ctx.fillStyle = '#7a5232'; ctx.beginPath(); ctx.ellipse(wx, wy + 6 * z, 64 * z, 10 * z, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#8a6440'; ctx.beginPath(); ctx.ellipse(wx, wy, 64 * z, 10 * z, 0, 0, K.TAU); ctx.fill();
  const spin = t < 12.4 ? t * 7 : 12.4 * 7 + (1 - Math.exp(-(t - 12.4) * 1.4)) * 5;
  for (let k = 0; k < 4; k++) { const an = spin + k * 1.57, c = Math.cos(an); if (Math.sin(an) < 0) continue; ctx.fillStyle = K.rgba('#3a2414', 0.4); ctx.fillRect(wx + c * 58 * z - 2 * z, wy - 4 * z, 4 * z, 8 * z); }
  // the pot on the wheel (wet clay), with its turning streaks
  const h = potH(t), wd = K.lerp(70, 82, K.clamp((t - 5) / 6)), by = wy - 4 * z;
  ctx.save(); ctx.scale(1, 1);
  const pth = new Path2D(), bw = wd * 0.55, nw = K.lerp(wd * 0.8, wd * 0.42, K.clamp((h - 34) / 70));
  pth.moveTo(wx - bw / 2 * z, by); pth.bezierCurveTo(wx - wd * 0.62 * z, by - h * 0.25 * z, wx - wd * 0.58 * z, by - h * 0.7 * z, wx - nw / 2 * z, by - h * z);
  pth.lineTo(wx + nw / 2 * z, by - h * z); pth.bezierCurveTo(wx + wd * 0.58 * z, by - h * 0.7 * z, wx + wd * 0.62 * z, by - h * 0.25 * z, wx + bw / 2 * z, by); pth.closePath();
  ctx.fillStyle = '#9a6a4c'; ctx.fill(pth);
  ctx.save(); ctx.clip(pth);
  for (let k = 0; k < 7; k++) { const u = ((spin * 0.16 + k / 7) % 1), xx = wx + (u - 0.5) * wd * 1.2 * z; ctx.fillStyle = K.rgba('#c89a7a', 0.25 * Math.sin(u * Math.PI)); ctx.fillRect(xx, by - h * z, 3 * z, h * z); }
  for (let k = 1; k < 6; k++) { ctx.strokeStyle = K.rgba('#5a3a28', 0.18); ctx.lineWidth = 1.5 * z; ctx.beginPath(); ctx.moveTo(wx - wd * z, by - h * k / 6 * z); ctx.lineTo(wx + wd * z, by - h * k / 6 * z); ctx.stroke(); }
  ctx.fillStyle = K.rgba('#ffe6c8', 0.22); ctx.fillRect(wx - wd * 0.3 * z, by - h * z, 8 * z, h * z);
  ctx.restore(); ctx.restore();
  ctx.fillStyle = '#5a3a28'; ctx.beginPath(); ctx.ellipse(wx, by - h * z, nw / 2 * z, 4 * z, 0, 0, K.TAU); ctx.fill();
  // the water bowl beside him; three pots drying on a board
  const [bx, byy] = P(PX + 150, GY + 34);
  ctx.fillStyle = '#a8603a'; ctx.beginPath(); ctx.ellipse(bx, byy, 34 * z, 12 * z, 0, 0, Math.PI); ctx.fill(); ctx.fillStyle = '#7aa0b0'; ctx.beginPath(); ctx.ellipse(bx, byy - 2 * z, 30 * z, 6 * z, 0, 0, K.TAU); ctx.fill();
}
function drying(ctx, cam) {
  const z = cam.z, [x0, y0] = K.proj(cam, 260, GY - 40, 1);
  ctx.fillStyle = '#7a5232'; ctx.fillRect(x0, y0, 280 * z, 10 * z);
  ctx.save(); ctx.translate(x0, y0); ctx.scale(z, z);
  for (let k = 0; k < 3; k++) pot(ctx, 50 + k * 90, 0, 90 + (k % 2) * 16, 62, '#9a6a4c', k === 1 ? 2 : 0, 0.2);
  ctx.restore();
}
// the lane seen through the door: sunlit far wall, men walking up towards the mosque
function doorView(ctx, cam, t, men) {
  const [x0, y0, z] = K.proj(cam, DOORW.a, FB - DOORW.h, 1), [x1, y1] = K.proj(cam, DOORW.b, FB, 1);
  if (x1 < 0 || x0 > W) return;
  ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
  const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#f6d9a8'); g.addColorStop(0.4, '#f2e2c4'); g.addColorStop(1, '#e8cc98');
  ctx.fillStyle = g; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  ctx.fillStyle = '#efe2c8'; ctx.beginPath(); ctx.moveTo(x0, y1 - 150 * z); ctx.lineTo(x1, y1 - 190 * z); ctx.lineTo(x1, y0 + 60 * z); ctx.lineTo(x0, y0 + 90 * z); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#d8bc8c'; ctx.beginPath(); ctx.moveTo(x0, y1 - 60 * z); ctx.lineTo(x1, y1 - 85 * z); ctx.lineTo(x1, y1); ctx.lineTo(x0, y1); ctx.closePath(); ctx.fill();
  const c2 = cm(0, z * 0.5, y1 - 66 * z); c2.cx = x0;
  for (const m of men) man(ctx, c2, m, LOUT, 0);
  ctx.restore();
  K.glow(ctx, (x0 + x1) / 2, y1, 260 * z, '#ffe0a8', 0.22, 'lighter', 0.3);
}
function laneMen(t) {
  return [[11.0, 0], [12.1, 3], [13.4, 8], [14.6, 1]].map(([t0, li]) => {
    const X = (t - t0) * 200 - 70, a = { X, Y: -0.11 * X, facing: 1, look: LX[li], sc: 1 };
    return walk(a, (t - t0) * 200, 0.08);
  });
}
function workshop(ctx, cam, t, o = {}) {
  ctx.fillStyle = '#3a2616'; ctx.fillRect(0, 0, W, H);
  doorView(ctx, cam, t, t > 10.6 && t < 16 ? laneMen(t) : []);
  spriteAt(ctx, cam, A.wk);
  const [, fy] = K.proj(cam, 0, FB, 1);
  ctx.fillStyle = '#9e8060'; ctx.fillRect(0, fy, W, H - fy);
  K.drawLayer(ctx, cam, { variants: [A.wkFloor], p: 1, x0: -1200, y0: FB, tile: true }, 0);
  // the apron on its peg once he has hung it up (a clay-stained cloth hanging by its neck strap)
  if (t > 23.05) {
    const [ax, ay] = K.proj(cam, PEG, FB - 300, 1), z = cam.z;
    ctx.strokeStyle = '#6a5e4e'; ctx.lineWidth = 2.5 * z; ctx.beginPath(); ctx.moveTo(ax - 14 * z, ay + 22 * z); ctx.quadraticCurveTo(ax, ay - 6 * z, ax + 14 * z, ay + 22 * z); ctx.stroke();
    ctx.fillStyle = LK.P.apron; ctx.beginPath(); ctx.moveTo(ax - 18 * z, ay + 20 * z); ctx.lineTo(ax + 18 * z, ay + 20 * z); ctx.quadraticCurveTo(ax + 22 * z, ay + 60 * z, ax + 38 * z, ay + 70 * z);
    ctx.lineTo(ax + 36 * z, ay + 196 * z); ctx.quadraticCurveTo(ax, ay + 204 * z, ax - 36 * z, ay + 194 * z); ctx.lineTo(ax - 38 * z, ay + 70 * z); ctx.quadraticCurveTo(ax - 22 * z, ay + 60 * z, ax - 18 * z, ay + 20 * z); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = K.rgba('#3a2a1a', 0.22); ctx.lineWidth = 2 * z;
    for (const dx of [-14, 6, 22]) { ctx.beginPath(); ctx.moveTo(ax + dx * 0.5 * z, ay + 74 * z); ctx.quadraticCurveTo(ax + dx * z, ay + 140 * z, ax + dx * 1.1 * z, ay + 194 * z); ctx.stroke(); }
    ctx.fillStyle = K.rgba('#8a5a3a', 0.35); ctx.beginPath(); ctx.ellipse(ax - 8 * z, ay + 120 * z, 12 * z, 18 * z, 0.3, 0, K.TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(ax + 16 * z, ay + 160 * z, 9 * z, 12 * z, -0.2, 0, K.TAU); ctx.fill();
  }
  // the water jar on its stand, the dipper, the basin
  const [jx, jy, z] = K.proj(cam, JAR, GY - 30, 1);
  ctx.save(); ctx.translate(jx, jy); ctx.scale(z, z);
  ctx.fillStyle = '#5a3a22'; ctx.fillRect(-60, -40, 120, 12); ctx.fillRect(-52, -28, 10, 28); ctx.fillRect(42, -28, 10, 28);
  pot(ctx, 0, -40, 200, 130, '#c4a684', 0, 0.2);
  ctx.fillStyle = '#a8603a'; ctx.beginPath(); ctx.ellipse(10, 70, 60, 16, 0, 0, Math.PI); ctx.fill(); ctx.fillStyle = '#7aa0b0'; ctx.beginPath(); ctx.ellipse(10, 68, 54, 8, 0, 0, K.TAU); ctx.fill();
  ctx.restore();
  const p = potterShop(t);
  const list = [{ Y: GY - 41, f: () => drying(ctx, cam) }, { Y: GY - 1, f: () => wheel(ctx, cam, t) }, { Y: p.Y, f: () => man(ctx, cam, p, LIN) }];
  list.sort((p1, q) => p1.Y - q.Y);
  for (const it of list) it.f();
  // light: the door and the window
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const [wx, wy] = K.proj(cam, -200, FB - 950, 1), [fx, fy2] = K.proj(cam, 380, GY + 60, 1);
  const g = ctx.createLinearGradient(wx, wy, fx, fy2); g.addColorStop(0, 'rgba(255,226,170,0.12)'); g.addColorStop(1, 'rgba(255,214,150,0.035)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(wx - 45 * z, wy); ctx.lineTo(wx + 45 * z, wy); ctx.lineTo(fx + 110 * z, fy2); ctx.lineTo(fx - 90 * z, fy2); ctx.closePath(); ctx.fill();
  ctx.restore();
  const [cx2, cy2] = K.proj(cam, 750, FB - 140, 1);
  K.glow(ctx, cx2, cy2, 220 * z, '#ffd8a0', 0.12 * (o.corner || 0), 'lighter', 0.8);
  K.motes(ctx, t, { n: 40, y0: 300, y1: 1750, col: '#fff0c8', a: 0.3, r: [1.1, 2.6], rise: 4, seed: 37 });
  grade(ctx, '#ffe2c0', 0.14);
  return p;
}

// ------------------------------------------------------------------ the lane (outside)
function sky(ctx, cam, t) {
  const hz = cam.hy + (fbAt(cam.x) - 200) * cam.z, g = ctx.createLinearGradient(0, hz - 1700, 0, hz);
  g.addColorStop(0, '#5a78a8'); g.addColorStop(0.5, '#a8b4c4'); g.addColorStop(0.85, '#f2cf9c'); g.addColorStop(1, '#ffc888');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const sx = 0.16 * W - cam.x * 0.02, sy = hz - 820; K.glow(ctx, sx, sy, 600, '#ffc878', 0.32); K.sun(ctx, sx, sy, 32, 1, { col: '#fff1d0', halo: '#ffc878' });
  const c = A.clouds, cw = c.width, drift = -(t * 8 + cam.x * 0.03);
  ctx.save(); ctx.globalAlpha = 0.65; for (let x = ((drift % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(c, x, hz - 1650, cw, c.height); ctx.restore();
}
function street(ctx, cam, t, men) {
  sky(ctx, cam, t);
  // the hill behind (parallax)
  const p = 0.55, zp = 1 + (cam.z - 1) * p, [bx, by] = [cam.cx + (-2600 - cam.x * p) * zp, cam.hy + (-1031 - cam.y * p) * zp];
  ctx.drawImage(A.back, bx, by, A.back.width * zp, A.back.height * zp);
  K.haze(ctx, by + 420 * zp, 200, '#f2d8b0', 0.3);
  // the lane surface below the house fronts (climbing to the right)
  ctx.save(); ctx.beginPath();
  const pts = []; for (let X = cam.x - 2000 / cam.z; X <= cam.x + 2000 / cam.z; X += 200) pts.push(K.proj(cam, X, fbAt(X) - 2, 1));
  ctx.moveTo(pts[0][0], pts[0][1]); for (const q of pts) ctx.lineTo(q[0], q[1]); ctx.lineTo(W + 10, H + 10); ctx.lineTo(-10, H + 10); ctx.closePath(); ctx.clip();
  ctx.fillStyle = '#c4aa82'; ctx.fillRect(0, 0, W, H);
  K.drawLayer(ctx, cam, { variants: [A.lane], p: 1, x0: -1200, y0: fbAt(cam.x) - 30, tile: true }, 0);
  ctx.restore();
  const list = [{ Y: -9999, f: () => spriteAt(ctx, cam, A.street) }];
  list.push({ Y: -9998, f: () => awnings(ctx, cam, t) });
  for (const a of men) list.push({ Y: a.Y - laneY(a.X), f: () => man(ctx, cam, a, LOUT, 0.2) });
  list.sort((p1, q) => p1.Y - q.Y);
  for (const it of list) it.f();
  grade(ctx, '#ffd8a8', 0.16);
  K.glow(ctx, 0.16 * W, cam.hy + (fbAt(cam.x) - 1020) * cam.z, 1300, '#ffc070', 0.1, 'lighter', 0.55);
  K.motes(ctx, t, { n: 24, y0: 500, y1: 1700, col: '#ffe8bf', a: 0.25, r: [1.2, 3], rise: 8, seed: 93 });
}
function awnings(ctx, cam, t) {
  for (const [a, b, col] of [[-1110, -930, '#8a3a2a'], [-860, -680, '#2f5d6a']]) {
    const base = fbAt(-620), [x0, y0, z] = K.proj(cam, a, base - 250, 1), [x1] = K.proj(cam, b, 0, 1);
    if (x1 < 0 || x0 > W) continue;
    const drop = 60 * z, fl = 5 * z * Math.sin(t * 1.6 + a);
    ctx.beginPath(); ctx.moveTo(x0, y0 - 20 * z); ctx.lineTo(x1, y0 - 20 * z); ctx.lineTo(x1, y0 + drop + fl);
    const n = 6; for (let k = n; k >= 0; k--) { const xx = K.lerp(x0, x1, k / n); ctx.quadraticCurveTo(xx + (x1 - x0) / n / 2, y0 + drop + fl + 12 * z, xx, y0 + drop + fl * (k % 2 ? 0.6 : 1)); }
    ctx.closePath(); ctx.fillStyle = col; ctx.fill();
    ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(240,228,204,0.8)'; for (let k = 0; k < 8; k += 2) ctx.fillRect(K.lerp(x0, x1, k / 8), y0 - 40 * z, (x1 - x0) / 8, drop + 60 * z); ctx.restore();
  }
}
// people in the lane: the potter and the weaver walk up; other men go up to the mosque
function onLane(a, depth) { a.Y = laneY(a.X) + depth; return a; }
function laneWalkers(t) {
  const out = [];
  // the potter: out of his door, pulls it shut, walks up
  if (t < 30.6) {
    const p = { X: SHOP_DOOR, facing: 1, look: LK.P2, sc: 1 };
    if (t < 25.6) { p.X = SHOP_DOOR; onLane(p, -30 + 30 * io(t, 24.9, 25.3)); p.facing = turn(t, 25.2, -1, 1, 0.3); p.alpha = io(t, 24.8, 25.0); p.pose = K.standPose({ hands: [REST[0], mixP(REST[1], [0.24, -0.6], pulse(t, 24.9, 25.1, 25.4, 25.6))], headTilt: breathe(t) }); }
    else { p.X = SHOP_DOOR + (t - 25.6) * 120; onLane(p, 0); walk(p, (t - 25.6) * 120, 0.09); }
    out.push(p);
    // the weaver out of his door, ahead of him
    const v = { X: WEAVER_DOOR, facing: -1, look: LK.V, sc: 1 };
    if (t < 26.0) { onLane(v, -40); v.alpha = 0; v.pose = K.standPose({}); }
    else if (t < 27.1) { onLane(v, -40 + 26 * io(t, 26.0, 26.5)); v.alpha = io(t, 26.0, 26.2); v.facing = turn(t, 26.6, -1, 1, 0.35); const nd = pulse(t, 26.6, 26.8, 26.95, 27.15); v.pose = K.standPose({ hands: REST, headTilt: 0.08 * nd + breathe(t) }); }
    else { v.X = WEAVER_DOOR + (t - 27.1) * 120; onLane(v, -14); walk(v, (t - 27.1) * 120, 0.09); }
    out.push(v);
  }
  return out;
}
function gateWalkers(t) {
  const out = [];
  for (const [x0, t0, look, d] of [[1620, 28.0, LK.V, -14], [1560, 28.0, LK.P2, 0], [1700, 27.6, LX[3], -26], [1300, 28.0, LX[5], 10]]) {
    const a = { X: x0 + (t - t0) * 130, facing: 1, look, sc: 1 };
    onLane(a, d);
    if (a.X > GATE - 40) { const u = K.clamp((a.X - GATE + 40) / 90); a.Y -= 70 * u; a.sc = 1 - 0.1 * u; a.alpha = 1 - K.sstep(0.6, 1, u); }
    out.push(walk(a, (t - t0) * 130 + x0, 0.09));
  }
  return out;
}

// ------------------------------------------------------------------ the mosque: rows (side view, the men face right)
const RDX = 250, DI = 46, DXI = 26, NR = 7;
const sideX = (r, l) => r * RDX + DXI * l, sideY = (l) => GY + 20 - DI * l, sideSc = (l) => 1 - 0.042 * l;
const lookOf = (r, i) => LX[(i * 3 + (r + 3) * 5) % LX.length];
const EARS = [[0.05, -0.9], [0.08, -0.9]], CHEST2 = [[0.08, -0.62], [0.1, -0.63]], KNEES = [[0.1, -0.3], [0.12, -0.31]];
function prayPose(tk, fold, ruku, tb) {
  let hf = mixP(REST[0], EARS[0], tk), hn = mixP(REST[1], EARS[1], tk);
  hf = mixP(hf, CHEST2[0], fold * (1 - tk)); hn = mixP(hn, CHEST2[1], fold * (1 - tk));
  hf = mixP(hf, KNEES[0], ruku); hn = mixP(hn, KNEES[1], ruku);
  return K.standPose({ lean: 1.2 * ruku, hands: [hf, hn], headTilt: -0.05 * tk + 0.12 * ruku + 0.05 * fold * (1 - ruku) + breathe(tb) });
}
const TK = 34.8, RK = 37.2, RU = 38.9, SJ = 39.9, SU = 42.1, SJ2 = 44.2, SU2 = 46.4;
function sujudAt(tp, a, b, d) {
  if (tp < a + 0.6 + d) { const p = K.prostratePose(K.lerp(0.45, 1, K.ease.inOutSine(K.prog(tp, a + d, a + 0.6 + d)))); p.neck = 0.25; return p; }
  if (tp < b + d) { const p = K.prostratePose(1); p.neck = 0.25; return p; }
  const up = io(tp, b + d, b + 0.5 + d); const p = K.prostratePose(1 - up); p.neck = 0.25 * (1 - up); return p;
}
function prayAt(t, i) {
  const d = 0.03 * ((i * 7) % 5);
  if (t < TK) return K.standPose({ hands: REST, headTilt: 0.04 + breathe(t, i) });
  if (t < SJ + d) {
    const tk = pulse(t, TK + d, TK + 0.3 + d, TK + 0.5 + d, TK + 0.8 + d), fold = io(t, TK + 0.5 + d, TK + 0.8 + d) * (1 - io(t, RK + d, RK + 0.3 + d));
    const ruku = io(t, RK + d, RK + 0.45 + d) * (1 - io(t, RU + d, RU + 0.45 + d));
    return prayPose(tk, fold, ruku, t + i);
  }
  const kneel = () => K.kneelPose({ lean: 0.04, hands: [[0.11, -0.2], [0.13, -0.19]], headTilt: 0.1 + breathe(t, i) });
  if (t < SU + 0.5 + d) return sujudAt(t, SJ, SU, d);
  if (t < SJ2 + d) return kneel();
  if (t < SU2 + 0.5 + d) return sujudAt(t, SJ2, SU2, d);
  return kneel();
}
function hallMen(t) {
  const out = [];
  for (let r = 4; r >= 0; r--) for (let i = 0; i < NR; i++) {
    if (r === 0 && i < 2) continue;
    out.push({ X: sideX(r, i), Y: sideY(i), sc: sideSc(i), facing: 1, look: lookOf(r, i), pose: prayAt(t, i + 3 * r), r, i });
  }
  // the weaver and the potter step into the last row (places 1 and 0)
  for (const [i, look, t1] of [[1, LK.V, 31.6], [0, LK.P2, 32.4]]) {
    const X1 = sideX(0, i), a = { X: X1, Y: sideY(i), sc: sideSc(i), facing: 1, look, r: 0, i, main: i === 0 };
    if (t < t1) { const d = (t1 - t) * 150; a.X = X1 - d; a.pose = K.walkPose(-d / MH, { lean: 0.05 }); }
    else a.pose = prayAt(t, i);
    out.push(a);
  }
  return out;
}
const lineX = (r, Y) => r * RDX + 33 + (DXI - 1.5) * (GY + 20 - Y) / DI;
function hall(ctx, cam, t, o = {}) {
  ctx.fillStyle = '#3a2616'; ctx.fillRect(0, 0, W, H);
  spriteAt(ctx, cam, A.hall);
  K.drawLayer(ctx, cam, { variants: [A.carpet], p: 1, x0: -1200, y0: FB, tile: true }, 0);
  for (let r = -3; r <= 6; r++) {
    const pA = K.proj(cam, lineX(r, GY + 260), GY + 260, 1), pB = K.proj(cam, lineX(r, FB + 4), FB + 4, 1);
    const band = K.proj(cam, lineX(r, GY + 260) + RDX * 0.62, GY + 260, 1), bandB = K.proj(cam, lineX(r, FB + 4) + RDX * 0.62, FB + 4, 1);
    ctx.fillStyle = K.rgba('#2e5a42', 0.45); ctx.beginPath(); ctx.moveTo(pA[0], pA[1]); ctx.lineTo(band[0], band[1]); ctx.lineTo(bandB[0], bandB[1]); ctx.lineTo(pB[0], pB[1]); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = K.rgba('#a8423a', 0.85); ctx.lineWidth = Math.max(1.2, 5 * cam.z); ctx.beginPath(); ctx.moveTo(pA[0], pA[1]); ctx.lineTo(pB[0], pB[1]); ctx.stroke();
    ctx.strokeStyle = K.rgba('#efe2c0', 0.7); ctx.lineWidth = Math.max(1, 1.6 * cam.z); ctx.beginPath(); ctx.moveTo(pA[0] + 4 * cam.z, pA[1]); ctx.lineTo(pB[0] + 4 * cam.z, pB[1]); ctx.stroke();
  }
  // the afternoon light falling from the small windows
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let k = 0; k < 13; k++) {
    const Xw = HALL.X0 + k * 300 + 150, [wx, wy] = K.proj(cam, Xw, FB - 840, 1), [fx, fy] = K.proj(cam, Xw + 340, GY + 150, 1);
    if (Math.max(wx, fx) < -200 || Math.min(wx, fx) > W + 200) continue;
    const a = 0.08 + 0.02 * Math.sin(t * 0.5 + k);
    const g = ctx.createLinearGradient(wx, wy, fx, fy); g.addColorStop(0, `rgba(255,226,170,${a})`); g.addColorStop(1, `rgba(255,214,150,${a * 0.4})`);
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(wx - 30 * cam.z, wy); ctx.lineTo(wx + 30 * cam.z, wy); ctx.lineTo(fx + 90 * cam.z, fy); ctx.lineTo(fx - 70 * cam.z, fy); ctx.closePath(); ctx.fill();
    ctx.globalAlpha = 0.8; ctx.drawImage(K.glowSprite('#ffe2a8'), fx - 120 * cam.z, fy - 30 * cam.z, 240 * cam.z, 60 * cam.z); ctx.globalAlpha = 1;
  }
  ctx.restore();
  const men = hallMen(t).filter((a) => { const [x, , zz] = K.proj(cam, a.X, a.Y, 1), s = MH * zz * a.sc; return x > -s && x < W + s; });
  men.sort((p, q) => p.Y - q.Y || p.X - q.X);
  const out = {};
  if (o.dof) {
    const near = men.filter((a) => a.r === 0), far = men.filter((a) => a.r !== 0);
    soft(ctx, 0.45, (c) => { for (const a of far) man(c, cam, a, LIN, 0); });
    for (const a of near) { man(ctx, cam, a, LIN, 0); if (a.main) out.P = a; }
  } else for (const a of men) { man(ctx, cam, a, LIN, 0); if (a.main) out.P = a; }
  K.motes(ctx, t, { n: 40, y0: 300, y1: 1750, col: '#fff0c8', a: 0.32, r: [1.1, 2.8], rise: 5, seed: 41 });
  grade(ctx, '#ffe6c8', 0.12);
  return out;
}

// ------------------------------------------------------------------ the shots
const TOPC = [W / 2, 430];
function S0(ctx, t) {      // cover: the rows standing; the potter in the near row
  const ts = 36.2 + 0.03 * t;
  hall(ctx, camA(ctx, 150 + 4 * t, 1.42 + 0.01 * t, 1790), ts);
}
function S1(ctx, t) {      // the hillside village: from the mosque down the lane to the potter's shop
  const u = io(t, 0.6, 6.3), X = K.lerp(1950, -860, u), z = K.lerp(0.62, 0.95, u);
  street(ctx, camA(ctx, X, z, K.lerp(1500, 1700, u), laneY(X)), t, []);
}
function S2(ctx, t) {      // the potter at his wheel
  workshop(ctx, camA(ctx, kf(t, [[5.6, -150], [11.2, -100]]), kf(t, [[5.6, 1.6], [11.2, 2.0]]), kf(t, [[5.6, 1760], [11.2, 1860]])), t);
}
function S3(ctx, t) {      // men walk up the lane outside; his hands stop; he looks out
  workshop(ctx, camA(ctx, kf(t, [[11.0, -390], [15.6, -410]]), kf(t, [[11.0, 1.58], [15.6, 1.66]]), 1800), t);
  ANCH.c1 = TOPC;
}
function S4(ctx, t) {      // the corner: his folded mat and his ewer
  workshop(ctx, camA(ctx, kf(t, [[15.4, 720], [17.6, 690], [20.0, 600]]), kf(t, [[15.4, 2.3], [17.6, 2.0], [20.0, 1.8]]), kf(t, [[15.4, 1660], [20.0, 1760]])), t, { corner: 1 });
  ANCH.c2 = TOPC;
}
function S5(ctx, t) {      // he washes his hands, hangs his apron, goes out
  workshop(ctx, camA(ctx, kf(t, [[19.8, -240], [22.4, -340], [24.8, -500]]), kf(t, [[19.8, 1.6], [24.8, 1.5]]), 1790), t);
}
function S6a(ctx, t) {     // up the lane; the weaver comes out of his door
  const X = kf(t, [[24.6, -860], [28.2, -560]]);
  street(ctx, camA(ctx, X, kf(t, [[24.6, 1.25], [28.2, 1.15]]), 1800, laneY(X)), t, laneWalkers(t));
}
function S6b(ctx, t) {     // at the top: in through the mosque gate
  const X = kf(t, [[27.8, 1560], [30.6, 1760]]);
  street(ctx, camA(ctx, X, kf(t, [[27.8, 1.0], [30.6, 1.06]]), 1780, laneY(X)), t, gateWalkers(t));
}
function S7(ctx, t) {      // inside: the two step into the last row
  hall(ctx, camA(ctx, kf(t, [[30.4, -120], [34.2, 40]]), kf(t, [[30.4, 1.5], [34.2, 1.62]]), 1800), t);
}
function S8(ctx, t) {      // the prayer together: takbir, standing, bowing as one
  hall(ctx, camA(ctx, kf(t, [[34.0, 160], [40.0, 260]]), kf(t, [[34.0, 1.3], [40.0, 1.12]]), 1770), t, { dof: t < 36.4 });
  ANCH.c3 = TOPC;
}
function S9(ctx, t) {      // prostrating as one, sitting; the camera draws back
  const u = io(t, 39.6, 52.4);
  hall(ctx, camA(ctx, K.lerp(260, 300, u), K.lerp(1.12, 0.84, u), K.lerp(1770, 1700, u)), t);
}
const SHOTS = [[0, S0, 0], [1.0, S1, 0.9], [5.8, S2, 0.8], [11.0, S3, 0.5], [15.6, S4, 0.5], [20.0, S5, 0.5], [24.8, S6a, 0.6], [28.0, S6b, 0.6],
  [30.4, S7, 0.7], [34.2, S8, 0.5], [40.0, S9, 0.6]];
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
  style: 'story_potter', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 860 }, hookBias: 0.06,
  endRegion: { top: 220, bottom: 1130 }, endBias: 0.2,
  scrim: 0.38, vignette: 0.45, grain: 0.045,
};
