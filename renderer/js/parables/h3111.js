// h3111 «اعتدلوا في السجود، ولا يبسط أحدكم ذراعيه انبساط الكلب» (Anas ibn Malik, al-Bukhari & Muslim) : STORY EPISODE
// for a SAYING. The film shows an ordinary sunset prayer in a small town mosque, built only from the hadith and its
// HadeethEnc explanation (no named people, no claim of a historical event): «بأن يكون المصلي على هيئة حسنة في السجود، حيث
// يجعل كفيه على الأرض، ويرفع ذراعيه ويبعدهما عن جنبيه ... ولأن هذه الهيئة الحسنة تمكن أعضاء السجود كلها من الأخذ بحظها من
// العبادة» and the word meanings «السجود: الهوي إلى الأرض واضعا عليها الجبهة والأنف والكفين والركبتين وأطراف القدمين».
//   0 cover   inside: the last row in sujud, palms on the carpet, forearms raised, in the shafts of the setting sun
//   1 outside: the mosque on its lane at sunset; three men walk in through the arched door
//   2 inside (the narrator line): the three come in; A completes the last row, the two others start the row behind;
//     the opening takbir together, standing, bowing as one, rising
//   3 «اعتدلوا في السجود،» low along the row: they go down into sujud; from above: the rows in sujud, every man's
//     palms flat beside his head and his elbows held away from his sides
//   4 they sit between the two prostrations, then go down again
//   5 «ولا يبسط أحدكم ذراعيه» close on A's hand: it comes down flat on the carpet, fingers together; the forearm stays
//     raised, light passes under it
//   6 a slow travelling shot along A in sujud: forehead and hands, knees, toes on the carpet
//   7 «انبساط الكلب» the wide hall: every row in sujud, forearms raised (the comparison stays words: no animal is drawn)
//   8 they sit; the camera draws back; the hadith page, the source, the brand.
// The front of the rows and whoever leads the prayer are NEVER in the picture: the rows face the right edge and every shot
// stops before the rows ahead (from above: the rows ahead run off the top of the frame). Never the Prophet ﷺ in any form:
// his words are captions only, nobody stands for him. Faceless adult men only; no women, no children. Nothing for Allah.
// No text here: every string comes from render_data.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX, LO, LOX;
const A = {};

// ------------------------------------------------------------------ the men
// A (the man we follow): indigo robe, white turban, short black beard
const LA = { skin: '#c49670', beard: '#1e1611', robe: '#34507e', wrap: '#f8f4ea', wrapStyle: 'turban', trousers: '#26324a' };
const L0 = [
  LA,
  { skin: '#b4865f', beard: '#1e1612', robe: '#2f6e6a', wrap: '#fbf8f0', wrapStyle: 'turban', trousers: '#2c4442' },
  { skin: '#c09272', beard: '#5a4a3a', robe: '#e6dcc6', robe2: '#7a5a3e', cloak: true, wrap: '#efe8da', wrapStyle: 'ghutra', trousers: '#4a5260' },
  { skin: '#bd9070', beard: '#9a9288', robe: '#b0803e', wrap: '#f3ecde', wrapStyle: 'turban', trousers: '#5a4630' },
  { skin: '#b88a66', beard: '#2c241e', robe: '#9aa6b4', wrap: '#ffffff', wrapStyle: 'cap', trousers: '#4a4a40' },
  { skin: '#c49a78', beard: '#4a3a2e', robe: '#7d8a5a', wrap: '#e8dcc4', wrapStyle: 'ghutra', trousers: '#4e5236' },
];
const LX = [
  { skin: '#c09272', beard: '#5a4a3a', robe: '#c8bca4', robe2: '#7a6a4a', cloak: true, wrap: '#f2ece0', wrapStyle: 'ghutra', trousers: '#5a4a3c' },
  { skin: '#bd9070', beard: '#8a8378', robe: '#9aa486', wrap: '#ffffff', wrapStyle: 'turban', trousers: '#6b5a48' },
  { skin: '#b88a66', beard: '#1e1612', robe: '#d6c49a', wrap: '#e4dccb', wrapStyle: 'cap', trousers: '#4a4a40' },
  { skin: '#c49a78', beard: '#4a3a2e', robe: '#a9b2bc', wrap: '#efe8da', wrapStyle: 'turban', trousers: '#5a4a3c' },
  { skin: '#b0805a', beard: '#2c241e', robe: '#e8dcc4', robe2: '#a06a4a', cloak: true, wrap: '#ddd6c6', wrapStyle: 'ghutra', trousers: '#54463a' },
  { skin: '#c09272', beard: '#6e6258', robe: '#c2a07a', wrap: '#f3ecde', wrapStyle: 'turban', trousers: '#5a4a3c' },
  { skin: '#b98d68', beard: '#241a12', robe: '#8e7052', wrap: '#ece2cc', wrapStyle: 'turban', trousers: '#4e4032' },
  { skin: '#c49a78', beard: '#3a2a1e', robe: '#e0d6c0', wrap: '#f6f0e2', wrapStyle: 'cap', trousers: '#6a5a48' },
];
// the two who walk in with A and start the row behind
const LB = [LX[4], LX[1]];
const lookOf = (r, i) => (r === 0 ? L0[i] : r === -1 ? LB[i] : LX[(i * 3 + (r + 3) * 5) % LX.length]);
// rows face right (+X); a row runs into the depth: man i of a row stands DI deeper and DXI further right than man i-1.
const RDX = 250, DI = 46, DXI = 26, NR = { '-1': 2, 0: 6, 1: 6, 2: 6, 3: 6 };
const sideX = (r, l) => r * RDX + DXI * l;
const sideY = (l) => GY + 20 - DI * l;
const sideSc = (l) => 1 - 0.042 * l;
// A and the two of the row behind walk in from the left (arrival time at their places)
const ARRIVE = { R0_0: 8.1, 'R-1_0': 8.5, 'R-1_1': 8.9 };

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const REST = [[-0.02, -0.5], [0.02, -0.49]];
const breathe = (t, ph = 0) => 0.006 * Math.sin(t * 1.9 + ph);
const cm = (X, z, hy) => ({ x: X, y: 0, z, hy, cx: W / 2 });
const cl = (X, z, sy, Y = GY) => cm(X, z, sy - Y * z);
const LIGHT_IN = { dir: -1, rim: '#ffcf9a', rimA: 0.55, key: '#ffe6c8', keyA: 0.14, amb: '#3a2016', ambA: 0.08, shadow: '#24142a', tex: 0.12 };
const LIGHT_OUT = { dir: -1, rim: '#ffb27a', rimA: 0.7, key: '#ffd8b4', keyA: 0.2, amb: '#ff9a6e', ambA: 0.06, shadow: '#2a1630', tex: 0.12 };
function man(ctx, cam, a, L) {
  const [x, y, z] = K.proj(cam, a.X, a.Y, 1), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  a.sx = x; a.sy = y; a.s = s;
  if (x < -s || x > W + s || al <= 0.01) return a;
  K.figure(ctx, x, y, s, a.facing, a.pose, a.look, L, { shadowA: 0.36 * al, alpha: al });
  return a;
}
function soft(dst, q, fn, blur = 0) {
  LOX.setTransform(1, 0, 0, 1, 0, 0); LOX.globalAlpha = 1; LOX.globalCompositeOperation = 'source-over'; LOX.clearRect(0, 0, LO.width, LO.height);
  LOX.setTransform(q, 0, 0, q, 0, 0); fn(LOX); LOX.setTransform(1, 0, 0, 1, 0, 0);
  dst.save(); dst.imageSmoothingEnabled = true; dst.imageSmoothingQuality = 'high';
  // a low quality (strong defocus) gets a real blur, so the enlarged picture never shows its pixels
  const bl = blur || (q < 0.3 ? Math.round(1.6 / q) : 0);
  if (bl) dst.filter = `blur(${bl}px)`;
  dst.drawImage(LO, 0, 0, W * q, H * q, 0, 0, W, H); dst.restore();
}
function grade(ctx, col, a) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); ctx.restore(); }

// ------------------------------------------------------------------ painting (setup)
function wallTex(x, w, h, col, seed, dens = 240) {
  for (let i = 0; i < (w * h) / dens; i++) {
    const cx = K.rnd(i, seed) * w, cy = -K.rnd(i, seed + 1) * h;
    K.dab(x, cx, cy, 18 + K.rnd(i, seed + 2) * 60, 3 + K.rnd(i, seed + 3) * 7, (K.rnd(i, seed + 4) - 0.5) * 0.25, K.shade(col, (K.rnd(i, seed + 5) - 0.5) * 0.14), 0.3, i + seed * 1000, 3);
  }
}
function pointedArch(x, a, b, spring, top) {
  x.moveTo(a, spring); x.quadraticCurveTo(a + (b - a) * 0.04, top + (spring - top) * 0.25, (a + b) / 2, top);
  x.quadraticCurveTo(b - (b - a) * 0.04, top + (spring - top) * 0.25, b, spring);
}
// the prayer hall's back wall: an arcade, windows glowing with the setting sun, hanging lamps
const HALL = { x0: -1500, w: 3000, h: 1700 };
function paintHall() {
  const { w, h } = HALL, pad = 10;
  const [c, x] = K.mk((w + 2 * pad) * PS, (h + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, h * PS);
  const wall = '#eadcc4', deep = '#c8ae88';
  x.fillStyle = wall; x.fillRect(0, -h, w, h + 6);
  wallTex(x, w, h, wall, 811, 260);
  for (let k = 0; k < 10; k++) {
    const X = k * 300 + 150, a = X - 120, b = X + 120, top = -520, spring = -350;
    x.fillStyle = deep; x.beginPath(); x.moveTo(a, 0); x.lineTo(a, spring); pointedArch(x, a, b, spring, top); x.lineTo(b, 0); x.closePath(); x.fill();
    const g = x.createLinearGradient(0, top, 0, 0); g.addColorStop(0, K.rgba('#3a2014', 0.34)); g.addColorStop(1, K.rgba('#3a2014', 0.08));
    x.fillStyle = g; x.fill();
    x.fillStyle = '#3a2418'; x.beginPath(); x.roundRect(X - 22, top + 62, 44, 92, [22, 22, 2, 2]); x.fill();
    const wg = x.createLinearGradient(0, top + 66, 0, top + 150); wg.addColorStop(0, '#ffe0b0'); wg.addColorStop(1, '#ff9e62');
    x.fillStyle = wg; x.beginPath(); x.roundRect(X - 17, top + 67, 34, 84, [17, 17, 2, 2]); x.fill();
    for (let s = 0; s < 13; s++) {
      const u = s / 12, px = K.lerp(a - 6, b + 6, u), py = spring - Math.sin(Math.PI * u) * (spring - top) * (0.92 + 0.08 * Math.sin(Math.PI * u)) - 8;
      x.fillStyle = s % 2 ? '#b8744a' : '#f2e6d0'; x.beginPath(); x.arc(px, py, 9, 0, K.TAU); x.fill();
    }
    const cx = X + 150;
    x.fillStyle = '#d6c4a2'; x.fillRect(cx - 19, spring, 38, -spring);
    x.fillStyle = K.rgba('#6a4c34', 0.2); x.fillRect(cx + 5, spring, 14, -spring);
    x.fillStyle = '#c8b08a'; x.fillRect(cx - 29, spring - 16, 58, 18); x.fillRect(cx - 27, -22, 54, 22);
    if (k % 2 === 0) {
      x.strokeStyle = '#4a3a28'; x.lineWidth = 2; x.beginPath(); x.moveTo(X, -h); x.lineTo(X, top - 140); x.stroke();
      x.fillStyle = '#7a5a30'; x.beginPath(); x.moveTo(X - 22, top - 140); x.lineTo(X + 22, top - 140); x.lineTo(X + 12, top - 100); x.lineTo(X - 12, top - 100); x.closePath(); x.fill();
      x.fillStyle = K.rgba('#ffe2a0', 0.9); x.beginPath(); x.ellipse(X, top - 118, 9, 13, 0, 0, K.TAU); x.fill();
    }
  }
  x.fillStyle = '#2f6a7a'; x.fillRect(0, -590, w, 18);
  x.fillStyle = '#c9a457'; for (let u = 10; u < w; u += 28) { x.beginPath(); x.moveTo(u, -587); x.lineTo(u + 6, -581); x.lineTo(u, -575); x.lineTo(u - 6, -581); x.closePath(); x.fill(); }
  for (let k = 0; k < 10; k++) {
    const cx = k * 300 + 150, y0 = -840;
    x.fillStyle = '#3a2418'; x.beginPath(); x.roundRect(cx - 36, y0, 72, 150, [36, 36, 2, 2]); x.fill();
    const lg = x.createLinearGradient(0, y0, 0, y0 + 150); lg.addColorStop(0, '#ffd6a0'); lg.addColorStop(1, '#ff9a5c');
    x.fillStyle = lg; x.save(); x.beginPath(); x.roundRect(cx - 30, y0 + 6, 60, 138, [30, 30, 2, 2]); x.clip(); x.fillRect(cx - 32, y0, 64, 150);
    x.strokeStyle = '#5e3a26'; x.lineWidth = 3; for (let u = -90; u < 90; u += 13) { x.beginPath(); x.moveTo(cx + u, y0); x.lineTo(cx + u + 70, y0 + 150); x.stroke(); x.beginPath(); x.moveTo(cx + u + 70, y0); x.lineTo(cx + u, y0 + 150); x.stroke(); }
    x.restore();
  }
  const cg = x.createLinearGradient(0, -h, 0, -1000); cg.addColorStop(0, '#36200f'); cg.addColorStop(1, '#583a22');
  x.fillStyle = cg; x.fillRect(0, -h, w, h - 1000);
  for (let u = 0; u < w; u += 150) {
    x.fillStyle = '#6c4a2c'; x.fillRect(u + 8, -h, 134, h - 1060);
    x.strokeStyle = K.rgba('#c9a457', 0.5); x.lineWidth = 3; x.strokeRect(u + 22, -h + 30, 106, h - 1120);
    x.fillStyle = K.rgba('#2f6a7a', 0.55); x.beginPath(); x.moveTo(u + 75, -h + 120); x.lineTo(u + 105, -h + 300); x.lineTo(u + 75, -h + 480); x.lineTo(u + 45, -h + 300); x.closePath(); x.fill();
  }
  x.fillStyle = '#8a6a44'; x.fillRect(0, -1010, w, 34); x.fillStyle = '#c9a457'; x.fillRect(0, -982, w, 6);
  for (let u = 20; u < w; u += 60) { x.fillStyle = '#6a4a2c'; x.fillRect(u, -976, 26, 22); }
  x.fillStyle = '#b89a72'; x.fillRect(0, -34, w, 34);
  return { c, X0: HALL.x0 - pad, Y0: FB - h, w: w + 2 * pad, h: h + 6 };
}
function paintCarpet() {
  const [c, x] = K.mk(2400, 1500);
  x.fillStyle = '#7e2a30'; x.fillRect(0, 0, 2400, 1500);
  for (let i = 0; i < 1800; i++) {
    const cx = K.rnd(i, 831) * 2400, cy = K.rnd(i, 832) * 1500;
    for (const ox of [-2400, 0, 2400]) K.dab(x, cx + ox, cy, 30 + K.rnd(i, 833) * 60, 2 + K.rnd(i, 834) * 4, 0, K.shade('#7e2a30', (K.rnd(i, 835) - 0.5) * 0.16), 0.3, i + 15000, 3);
  }
  const sh = x.createLinearGradient(0, 0, 0, 60); sh.addColorStop(0, K.rgba('#1a0a06', 0.5)); sh.addColorStop(1, K.rgba('#1a0a06', 0));
  x.fillStyle = sh; x.fillRect(0, 0, 2400, 60);
  return c;
}
// outside: the mosque's front on its lane
const FAC = { x0: -1100, w: 2200, h: 1330 };
function paintFacade() {
  const { w, h } = FAC, pad = 20;
  const [c, x] = K.mk((w + 2 * pad) * PS, (h + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, h * PS);
  const col = '#e6cfae', wh = 470;
  x.fillStyle = col; x.fillRect(0, -wh, w, wh + 6);
  x.save(); x.beginPath(); x.rect(0, -wh, w, wh + 6); x.clip(); wallTex(x, w, wh, col, 341, 220);
  x.strokeStyle = K.rgba('#7a5a40', 0.12); x.lineWidth = 1.6;
  for (let y = -30; y > -wh; y -= 34) { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); }
  x.restore();
  for (let u = 0; u < w; u += 44) { x.fillStyle = K.shade(col, 0.06); x.beginPath(); x.moveTo(u + 4, -wh); x.lineTo(u + 4, -wh - 22); x.quadraticCurveTo(u + 22, -wh - 40, u + 40, -wh - 22); x.lineTo(u + 40, -wh); x.closePath(); x.fill(); }
  x.fillStyle = '#2f6a7a'; x.fillRect(0, -wh + 40, w, 12);
  const dx = -FAC.x0, dw = 190, dh = 330;
  x.fillStyle = '#c9b08a'; x.beginPath(); x.moveTo(dx - dw / 2 - 26, 0); x.lineTo(dx - dw / 2 - 26, -dh * 0.7); pointedArch(x, dx - dw / 2 - 26, dx + dw / 2 + 26, -dh * 0.7, -dh - 40); x.lineTo(dx + dw / 2 + 26, 0); x.closePath(); x.fill();
  const dg = x.createLinearGradient(0, -dh, 0, 0); dg.addColorStop(0, '#5a3420'); dg.addColorStop(1, '#b0744a');
  x.fillStyle = dg; x.beginPath(); x.moveTo(dx - dw / 2, 0); x.lineTo(dx - dw / 2, -dh * 0.7); pointedArch(x, dx - dw / 2, dx + dw / 2, -dh * 0.7, -dh); x.lineTo(dx + dw / 2, 0); x.closePath(); x.fill();
  x.fillStyle = K.rgba('#ffc880', 0.3); x.fillRect(dx - dw / 2 + 20, -dh * 0.55, dw - 40, dh * 0.55);
  x.fillStyle = '#7e2a30'; x.fillRect(dx - dw / 2 + 10, -14, dw - 20, 14);
  for (const wx of [dx - 430, dx + 700]) {
    x.fillStyle = '#3a2418'; x.beginPath(); x.roundRect(wx - 40, -330, 80, 150, [40, 40, 2, 2]); x.fill();
    x.fillStyle = '#e8a870'; x.save(); x.beginPath(); x.roundRect(wx - 33, -323, 66, 136, [33, 33, 2, 2]); x.clip(); x.fillRect(wx - 40, -330, 80, 150);
    x.strokeStyle = '#5e3a26'; x.lineWidth = 3; for (let u = -90; u < 90; u += 13) { x.beginPath(); x.moveTo(wx + u, -330); x.lineTo(wx + u + 70, -180); x.stroke(); x.beginPath(); x.moveTo(wx + u + 70, -330); x.lineTo(wx + u, -180); x.stroke(); }
    x.restore();
  }
  const mx = -FAC.x0 + 400, mw = 120, mt = -1180;
  const mg = x.createLinearGradient(mx - mw / 2, 0, mx + mw / 2, 0); mg.addColorStop(0, K.shade(col, 0.1)); mg.addColorStop(0.6, col); mg.addColorStop(1, K.shade(col, -0.2));
  x.fillStyle = mg; x.fillRect(mx - mw / 2, mt, mw, -mt - wh + 4);
  x.fillStyle = '#2f6a7a'; x.fillRect(mx - mw / 2, -760, mw, 10);
  x.fillStyle = K.shade(col, 0.1); x.fillRect(mx - mw / 2 - 22, -930, mw + 44, 22);
  for (let u = mx - mw / 2 - 18; u < mx + mw / 2 + 18; u += 16) { x.fillStyle = K.shade(col, -0.05); x.fillRect(u, -980, 8, 50); }
  x.fillStyle = K.shade(col, 0.1); x.fillRect(mx - mw / 2 - 22, -986, mw + 44, 10);
  for (const yy of [-640, -840]) { x.fillStyle = '#3a2418'; x.beginPath(); x.roundRect(mx - 14, yy, 28, 60, [14, 14, 2, 2]); x.fill(); }
  x.fillStyle = col; x.fillRect(mx - mw / 2 + 10, mt - 90, mw - 20, 90);
  x.fillStyle = '#dcc09a'; x.beginPath(); x.moveTo(mx - mw / 2 + 4, mt - 90); x.quadraticCurveTo(mx - mw / 2 + 8, mt - 160, mx, mt - 175); x.quadraticCurveTo(mx + mw / 2 - 8, mt - 160, mx + mw / 2 - 4, mt - 90); x.closePath(); x.fill();
  x.strokeStyle = '#a08040'; x.lineWidth = 4; x.beginPath(); x.moveTo(mx, mt - 175); x.lineTo(mx, mt - 215); x.stroke();
  x.fillStyle = '#a08040'; x.beginPath(); x.arc(mx, mt - 200, 7, 0, K.TAU); x.fill();
  return { c, X0: FAC.x0 - pad, Y0: FB - h, w: w + 2 * pad, h: h + 6 };
}
function paintLane() {
  const [c, x] = K.mk(2400, 1500);
  const g = x.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, '#d8b490'); g.addColorStop(0.3, '#cca882'); g.addColorStop(1, '#a08060');
  x.fillStyle = g; x.fillRect(0, 0, 2400, 1500);
  for (let i = 0; i < 900; i++) {
    const cx = K.rnd(i, 311) * 2400, cy = Math.pow(K.rnd(i, 312), 0.9) * 1500, L = (20 + K.rnd(i, 313) * 70) * (0.6 + cy / 900);
    for (const ox of [-2400, 0, 2400]) K.dab(x, cx + ox, cy, L, 3 + cy / 300, 0, K.shade('#c8a47e', (K.rnd(i, 314) - 0.5) * 0.2), 0.25, i + 3000, 3);
  }
  for (let i = 0; i < 260; i++) {
    const cx = K.rnd(i, 315) * 2400, cy = 10 + Math.pow(K.rnd(i, 316), 0.8) * 1480, r = (1.2 + K.rnd(i, 317) * 2.4) * (0.6 + cy / 900);
    x.fillStyle = K.rgba('#5a3a26', 0.22); x.beginPath(); x.ellipse(cx + r * 0.3, cy + r * 0.3, r * 1.3, r * 0.6, 0, 0, K.TAU); x.fill();
    x.fillStyle = K.shade('#a88262', (K.rnd(i, 318) - 0.5) * 0.4); x.beginPath(); x.ellipse(cx, cy, r * 1.2, r * 0.7, 0, 0, K.TAU); x.fill();
  }
  const sh = x.createLinearGradient(0, 0, 0, 50); sh.addColorStop(0, K.rgba('#2a1608', 0.35)); sh.addColorStop(1, K.rgba('#2a1608', 0));
  x.fillStyle = sh; x.fillRect(0, 0, 2400, 50);
  return c;
}
// from above: the carpet with its rows of prayer places (arches pointing to the front, i.e. up), the row lines
const TOP = { X0: 165, SW: 150, Y0: 1250, RS: 430, S: 560 };
const toesY = (r) => TOP.Y0 - r * TOP.RS - 0.165 * TOP.S;
const BK = { F: 1100, Hc: 700, off: 1900 };
const backY = (r) => toesY(r) + BK.off;
function paintCarpetBack() {
  const w = 1800, h = 4600, [c, x] = K.mk(w, h);
  x.fillStyle = '#7e2a30'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 4200; i++) {
    const cx = K.rnd(i, 841) * w, cy = K.rnd(i, 842) * h;
    for (const ox of [-w, 0, w]) K.dab(x, cx + ox, cy, 30 + K.rnd(i, 843) * 60, 2 + K.rnd(i, 844) * 4, 0, K.shade('#7e2a30', (K.rnd(i, 845) - 0.5) * 0.16), 0.3, i + 16000, 3);
  }
  for (let r = -2; r <= 8; r++) {
    const ly = backY(r);
    for (let k = -1; k < 13; k++) {
      const cx = 25 + k * TOP.SW, a = cx - TOP.SW / 2 + 8, b = cx + TOP.SW / 2 - 8, spring = ly - 150, top = ly - 330;
      x.fillStyle = K.rgba('#9c3c3a', 0.55); x.beginPath(); x.moveTo(a, ly - 8); x.lineTo(a, spring); pointedArch(x, a, b, spring, top); x.lineTo(b, ly - 8); x.closePath(); x.fill();
      x.strokeStyle = K.rgba('#e2b866', 0.55); x.lineWidth = 4; x.stroke();
      x.fillStyle = K.rgba('#e2b866', 0.4); x.beginPath(); x.moveTo(cx, top + 40); x.lineTo(cx + 12, top + 58); x.lineTo(cx, top + 76); x.lineTo(cx - 12, top + 58); x.closePath(); x.fill();
    }
    x.fillStyle = K.rgba('#f0cc78', 0.85); x.fillRect(0, ly - 4, w, 8);
    x.fillStyle = K.rgba('#3a120e', 0.4); x.fillRect(0, ly + 4, w, 4);
  }
  return c;
}
// a close carpet for the macro shot (tileable horizontally): the pile, a woven border band and the gold row line
function paintCarpetMacro() {
  const w = 2400, h = 1200, [c, x] = K.mk(w, h);
  x.fillStyle = '#7a2830'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 5200; i++) {
    const cx = K.rnd(i, 851) * w, cy = K.rnd(i, 852) * h;
    for (const ox of [-w, 0, w]) K.dab(x, cx + ox, cy, 14 + K.rnd(i, 853) * 34, 2 + K.rnd(i, 854) * 3, (K.rnd(i, 855) - 0.5) * 0.3, K.shade('#7a2830', (K.rnd(i, 856) - 0.5) * 0.22), 0.35, i + 17000, 3);
  }
  // a woven band of small lozenges (the edge of the prayer place) and the gold row line
  for (let u = 0; u < w; u += 60) {
    x.fillStyle = K.rgba('#d8a85a', 0.55); x.beginPath(); x.moveTo(u + 30, 520); x.lineTo(u + 48, 545); x.lineTo(u + 30, 570); x.lineTo(u + 12, 545); x.closePath(); x.fill();
    x.fillStyle = K.rgba('#2f5a6a', 0.6); x.beginPath(); x.moveTo(u + 30, 532); x.lineTo(u + 40, 545); x.lineTo(u + 30, 558); x.lineTo(u + 20, 545); x.closePath(); x.fill();
  }
  x.fillStyle = K.rgba('#3a1010', 0.35); x.fillRect(0, 500, w, 4); x.fillRect(0, 588, w, 4);
  x.fillStyle = K.rgba('#f0cc78', 0.85); x.fillRect(0, 820, w, 12);
  x.fillStyle = K.rgba('#3a120e', 0.4); x.fillRect(0, 832, w, 6);
  return c;
}
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H); [LO, LOX] = K.mk(W / 2, H / 2);
  A.hall = paintHall();
  A.carpet = paintCarpet();
  A.facade = paintFacade();
  A.lane = paintLane();
  A.carpetBack = paintCarpetBack();
  A.macro = paintCarpetMacro();
  A.clouds = K.paintSky({ w: 2160, h: 900, seed: 77, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.2, y1: 0.8, cover: 0.34, col: '#b87e92', lit: '#ffc89a', litBottom: 0.75, sx: 700, sy: 60, flat: false } });
}

// ------------------------------------------------------------------ the prayer (side view, the men face right)
const EARS = [[0.05, -0.9], [0.08, -0.9]], CHEST = [[0.08, -0.62], [0.1, -0.63]], KNEES = [[0.1, -0.3], [0.12, -0.31]];
function prayPose(tk, fold, ruku, tb, down = 0) {
  let hf = mixP(REST[0], EARS[0], tk), hn = mixP(REST[1], EARS[1], tk);
  hf = mixP(hf, CHEST[0], fold * (1 - tk)); hn = mixP(hn, CHEST[1], fold * (1 - tk));
  hf = mixP(hf, KNEES[0], ruku); hn = mixP(hn, KNEES[1], ruku);
  const p = K.standPose({ lean: 1.2 * ruku + 0.45 * down, hands: [hf, hn], headTilt: -0.05 * tk + 0.12 * ruku + 0.05 * fold * (1 - ruku) + breathe(tb) });
  if (down > 0) { p.hip = [0.02 * down, -0.5 + 0.1 * down]; p.feet = [[-0.035, 0, 0], [0.045, 0, 0]]; }
  return p;
}
// sujud: the palms flat on the ground beside the head, the forearms raised off the ground (the elbows lifted, held out:
// the upper arm is foreshortened because it points out to the side), the forehead on the ground. u: 0 kneeling .. 1 down
const SJK = [
  { u: 0, hx: -0.07, hy: -0.25, lean: 0, neck: 0, tilt: 0.1, h: [[0.11, -0.2], [0.13, -0.19]], k: [1, 1] },
  { u: 0.45, hx: -0.01, hy: -0.29, lean: 1.05, neck: 0.25, tilt: 0.45, h: [[0.3, -0.07], [0.33, -0.07]], k: [0.86, 0.92] },
  { u: 0.75, hx: 0.05, hy: -0.275, lean: 1.65, neck: 0.6, tilt: 0.9, h: [[0.39, -0.02], [0.41, -0.02]], k: [0.6, 0.8] },
  { u: 1, hx: 0.08, hy: -0.25, lean: 1.95, neck: 0.85, tilt: 1.2, h: [[0.41, -0.012], [0.43, -0.012]], k: [0.45, 0.77] },
];
function sujud(u, breath = 0) {
  u = K.clamp(u);
  let i = 0; while (i < SJK.length - 2 && u > SJK[i + 1].u) i++;
  const P = SJK[i], Q = SJK[i + 1], w = K.ease.inOutSine(K.clamp((u - P.u) / (Q.u - P.u))), l = (a, b) => K.lerp(a, b, w);
  return { mode: 'prostrate', u: K.ease.inOutSine(u), hip: [l(P.hx, Q.hx), l(P.hy, Q.hy) + breath], lean: l(P.lean, Q.lean) - breath * 0.6, neck: l(P.neck, Q.neck),
    headTilt: l(P.tilt, Q.tilt), hands: [[l(P.h[0][0], Q.h[0][0]), l(P.h[0][1], Q.h[0][1])], [l(P.h[1][0], Q.h[1][0]), l(P.h[1][1], Q.h[1][1])]],
    armK: [l(P.k[0], Q.k[0]), l(P.k[1], Q.k[1])], feet: [], sway: 0, bend: [1, 1] };
}
const TK = 9.0, RK = 11.6, RU = 13.0, SJ1 = 14.55, SU1 = 20.4, SJ2 = 22.6, SU2 = 36.3;
function sitting(t, i) { return K.kneelPose({ lean: 0.04, hands: [[0.11, -0.2], [0.13, -0.19]], headTilt: 0.1 + breathe(t, i) }); }
// pose of a man at time t (i: a small personal delay, so the row moves together but not like a machine)
function prayAt(t, i) {
  const d = 0.03 * ((((i * 7) % 5) + 5) % 5);
  const br = (t0) => -0.004 * Math.sin((t - t0) * 1.25 + i) * K.sstep(t0, t0 + 1, t);
  if (t < TK) return K.standPose({ hands: REST, headTilt: 0.04 + breathe(t, i) });
  if (t < SJ1 + 0.2) {
    const tk = pulse(t, TK + d, TK + 0.3 + d, TK + 0.5 + d, TK + 0.8 + d), fold = io(t, TK + 0.5 + d, TK + 0.8 + d) * (1 - io(t, RK + d, RK + 0.3 + d));
    const ruku = io(t, RK + d, RK + 0.45 + d) * (1 - io(t, RU + d, RU + 0.45 + d));
    return prayPose(tk, fold, ruku, t + i, io(t, SJ1, SJ1 + 0.2));
  }
  if (t < SU1) return sujud(0.3 + 0.7 * K.prog(t, SJ1 + 0.2 + d, SJ1 + 1.0 + d), br(SJ1 + 1.0));
  if (t < SJ2) { const up = io(t, SU1 + d, SU1 + 0.6 + d); return up < 0.999 ? sujud(1 - up) : sitting(t, i); }
  if (t < SU2) return sujud(K.prog(t, SJ2 + d, SJ2 + 0.9 + d), br(SJ2 + 0.9));
  const up = io(t, SU2 + d, SU2 + 0.6 + d);
  return up < 0.999 ? sujud(1 - up) : sitting(t, i);
}
// the men of the hall at time t (side view)
function hallMen(t, rows = [3, 2, 1, 0, -1]) {
  const out = [];
  for (const r of rows) {
    for (let i = 0; i < NR[r]; i++) {
      const a = { who: `R${r}_${i}`, X: sideX(r, i), Y: sideY(i), sc: sideSc(i), facing: 1, look: lookOf(r, i), r, i };
      a.pose = prayAt(t, i + 3 * r);
      const arr = ARRIVE[a.who];
      if (arr && t < arr) { const dd = (arr - t) * 170; a.X -= dd; a.pose = K.walkPose(-dd / MH, { lean: 0.05 }); }
      out.push(a);
    }
  }
  return out;
}

// ------------------------------------------------------------------ the hall (side view)
const lineX = (r, Y) => r * RDX - 70 + (DXI - 1.5) * (GY + 20 - Y) / DI;
function hallBg(ctx, cam, t) {
  ctx.fillStyle = '#36200f'; ctx.fillRect(0, 0, W, H);
  const S = A.hall, [sx, sy, z] = K.proj(cam, S.X0, S.Y0, 1);
  ctx.drawImage(S.c, sx, sy, S.w * z, S.h * z);
  // the lamps are lit at sunset
  for (let k = 0; k < 10; k += 2) {
    const [lx, ly] = K.proj(cam, HALL.x0 + k * 300 + 150, FB - 638, 1);
    if (lx < -300 || lx > W + 300) continue;
    K.glow(ctx, lx, ly, 70 * z, '#ffc878', 0.55 + 0.05 * Math.sin(t * 3 + k), 'lighter');
  }
  K.drawLayer(ctx, cam, { variants: [A.carpet], p: 1, x0: -1200, y0: FB, tile: true }, 0);
  // the row lines (gold) on the carpet, running into the depth, just behind each row's toes
  for (let r = -2; r <= 4; r++) {
    const pA = K.proj(cam, lineX(r, GY + 200), GY + 200, 1), pB = K.proj(cam, lineX(r, FB + 4), FB + 4, 1);
    const band = K.proj(cam, lineX(r, GY + 200) + RDX * 0.62, GY + 200, 1), bandB = K.proj(cam, lineX(r, FB + 4) + RDX * 0.62, FB + 4, 1);
    ctx.fillStyle = K.rgba('#9c3c3a', 0.35); ctx.beginPath(); ctx.moveTo(pA[0], pA[1]); ctx.lineTo(band[0], band[1]); ctx.lineTo(bandB[0], bandB[1]); ctx.lineTo(pB[0], pB[1]); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = K.rgba('#3a120e', 0.45); ctx.lineWidth = Math.max(1, 3 * z); ctx.beginPath(); ctx.moveTo(pA[0] + 3 * z, pA[1]); ctx.lineTo(pB[0] + 3 * z, pB[1]); ctx.stroke();
    ctx.strokeStyle = K.rgba('#f0cc78', 0.9); ctx.lineWidth = Math.max(1.2, 4 * z); ctx.beginPath(); ctx.moveTo(pA[0], pA[1]); ctx.lineTo(pB[0], pB[1]); ctx.stroke();
  }
  // the low sun through the high windows: long warm shafts across the carpet
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let k = 0; k < 10; k++) {
    const Xw = HALL.x0 + k * 300 + 150, [wx, wy] = K.proj(cam, Xw, FB - 770, 1), [fx, fy] = K.proj(cam, Xw + 520, GY + 150, 1);
    if (Math.max(wx, fx) < -260 || Math.min(wx, fx) > W + 260) continue;
    const a = 0.1 + 0.025 * Math.sin(t * 0.5 + k);
    const g = ctx.createLinearGradient(wx, wy, fx, fy); g.addColorStop(0, `rgba(255,196,130,${a})`); g.addColorStop(1, `rgba(255,170,110,${a * 0.45})`);
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(wx - 26 * z, wy); ctx.lineTo(wx + 26 * z, wy); ctx.lineTo(fx + 100 * z, fy); ctx.lineTo(fx - 80 * z, fy); ctx.closePath(); ctx.fill();
    ctx.globalAlpha = 0.85; ctx.drawImage(K.glowSprite('#ffb878'), fx - 130 * z, fy - 30 * z, 260 * z, 60 * z); ctx.globalAlpha = 1;
  }
  ctx.restore();
}
// o.men: the men; o.near(a): men drawn sharp (the others and the hall go soft, out of focus, with quality o.q)
function hall(ctx, cam, t, o = {}) {
  const men = (o.men || []).filter((a) => { const [x, , zz] = K.proj(cam, a.X, a.Y, 1), s = MH * zz * a.sc; return x > -s && x < W + s; });
  men.sort((p, q) => p.Y - q.Y || p.X - q.X);
  if (o.near) {
    const near = men.filter(o.near), far = men.filter((a) => !o.near(a));
    soft(ctx, o.q || 0.42, (c) => { hallBg(c, cam, t); for (const a of far) man(c, cam, a, LIGHT_IN); });
    for (const a of near) man(ctx, cam, a, LIGHT_IN);
  } else { hallBg(ctx, cam, t); for (const a of men) man(ctx, cam, a, LIGHT_IN); }
  K.motes(ctx, t, { n: 40, y0: 300, y1: 1750, col: '#ffe2bc', a: 0.32, r: [1.1, 2.8], rise: 5, seed: 43 });
  if (o.column != null) soft(ctx, 0.4, (c) => column(c, cam, o.column));
  grade(ctx, '#ffdcc0', 0.14);
}
function column(ctx, cam, X) {
  const [x, , z] = K.proj(cam, X, GY + 300, 1), w = 70 * z;
  const g = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0); g.addColorStop(0, '#94785c'); g.addColorStop(0.4, '#d6c2a0'); g.addColorStop(1, '#74583e');
  ctx.fillStyle = g; ctx.fillRect(x - w / 2, -10, w, H + 20);
}

// ------------------------------------------------------------------ outside (the mosque on its lane, sunset)
function palm(ctx, cam, t, X, Y, h, ph = 0) {
  const [px, py, z] = K.proj(cam, X, Y, 1), hh = h * z;
  if (px < -400 * z || px > W + 400 * z) return;
  const sway = Math.sin(t * 0.8 + ph) * 0.5 + Math.sin(t * 1.9 + ph) * 0.2;
  const leaf = '#4e5e3a', leafD = K.shade(leaf, -0.28);
  const tx = px + 18 * z + sway * 6 * z, ty = py - hh;
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = '#6a4a34'; ctx.lineWidth = 24 * z;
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
  ctx.restore();
}
function outside(ctx, cam, t, men) {
  const hz = cam.hy - 40 * cam.z, g = ctx.createLinearGradient(0, hz - 1500, 0, hz + 30);
  g.addColorStop(0, '#2e3a78'); g.addColorStop(0.38, '#6a5a92'); g.addColorStop(0.7, '#e2907a'); g.addColorStop(0.9, '#f8b47a'); g.addColorStop(1, '#ffd29a');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // the sun low over the roofs, at the left
  const sx = 0.16 * W - cam.x * 0.02, sy = hz - 360; K.glow(ctx, sx, sy, 640, '#ffb070', 0.45); K.sun(ctx, sx, sy, 34, 1, { col: '#fff0d0', halo: '#ffa860' });
  K.stars(ctx, t, { n: 40, y0: 0, y1: hz - 1000, a: 0.35, seed: 7 });
  const c = A.clouds, cw = c.width, drift = -(t * 8 + cam.x * 0.03);
  ctx.save(); ctx.globalAlpha = 0.75; for (let x = ((drift % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(c, x, hz - 1450, cw, c.height); ctx.restore();
  K.drawLayer(ctx, cam, { variants: [A.lane], p: 1, x0: -1200, y0: FB - 4, tile: true }, 0);
  const list = [];
  list.push({ Y: FB - 2, f: () => { const S = A.facade, [x0, y0, z] = K.proj(cam, S.X0, S.Y0, 1); ctx.drawImage(S.c, x0, y0, S.w * z, S.h * z); } });
  list.push({ Y: FB - 1, f: () => { const [dx, dy, z] = K.proj(cam, 0, FB - 120, 1); K.glow(ctx, dx, dy, 160 * z, '#ffbe70', 0.4, 'lighter', 1.5); } });
  for (const [X, h, ph] of [[-760, 640, 0], [-1180, 600, 1.3], [1200, 660, 2.1]]) list.push({ Y: FB - 3, f: () => palm(ctx, cam, t, X, FB - 30, h, ph) });
  for (const a of men) list.push({ Y: a.Y, f: () => {
    const [x, y, z] = K.proj(cam, a.X, a.Y, 1), s = MH * z * (a.sc || 1);
    // the long sunset shadow falls to the right
    ctx.save(); ctx.globalAlpha = 0.24 * (a.alpha ?? 1); ctx.translate(x, y); ctx.transform(1, 0, -1.6, 0.14, 0, 0); ctx.drawImage(K.glowSprite('#1a0e10'), -s * 0.16, -s, s * 0.32, s); ctx.restore();
    man(ctx, cam, a, LIGHT_OUT);
  } });
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  grade(ctx, '#ffd4b8', 0.16);
  K.motes(ctx, t, { n: 24, y0: 500, y1: 1700, col: '#ffd8b0', a: 0.25, r: [1.2, 3], rise: 8, seed: 97 });
}
// three men walk along the lane and in through the door: A first
function walkers(t) {
  const out = [];
  [[-470, LA], [-660, LB[0]], [-850, LB[1]]].forEach(([X0, lk], k) => {
    const v = 150, t0 = 1.0, tDoor = t0 + -X0 / v;
    const a = { who: `W${k}`, X: X0 + (t - t0) * v, Y: GY + 8 - k * 14, facing: 1, look: lk, sc: 1 };
    if (t > tDoor) { const u = io(t, tDoor, tDoor + 0.9); a.X = K.lerp(0, 8, u); a.Y = K.lerp(GY + 8 - k * 14, FB + 4, u); a.sc = K.lerp(1, 0.9, u); a.alpha = 1 - K.sstep(0.5, 1, u); }
    a.pose = K.walkPose((t - t0) * v / MH, { lean: 0.05 });
    out.push(a);
  });
  return out;
}

// ------------------------------------------------------------------ from behind (the rows in sujud)
function limb(ctx, pts, w0, w1, col) {
  ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let i = 0; i < pts.length - 1; i++) {
    ctx.lineWidth = K.lerp(w0, w1, i / Math.max(1, pts.length - 2));
    ctx.beginPath(); ctx.moveTo(pts[i][0], pts[i][1]); ctx.lineTo(pts[i + 1][0], pts[i + 1][1]); ctx.stroke();
  }
}
// a man in sujud seen from behind and a little above: the soles of his feet (toes bent on the carpet), the robe over
// the folded legs and the back rising to the hips, the elbows held out on both sides; the head and the hands are down
// on the carpet in front, hidden by the back. (x, y): his toes; s: his standing height in px; b: breathing (-1..1)
function manBack(ctx, x, y, s, look, b = 0) {
  ctx.save(); ctx.translate(x, y);
  const sk = look.skin, rb = 1 + 0.01 * b;
  ctx.globalAlpha = 0.42; ctx.drawImage(K.glowSprite('#1a0606'), -0.25 * s + 0.03 * s, -0.3 * s, 0.52 * s, 0.34 * s); ctx.globalAlpha = 1;
  // the elbows, held away from the sides (they show beyond the back)
  for (const sx of [-1, 1]) {
    ctx.globalAlpha = 0.3; limb(ctx, [[sx * 0.2 * s + 0.02 * s, -0.17 * s], [sx * 0.16 * s + 0.02 * s, -0.27 * s]], 0.05 * s, 0.04 * s, '#1a0606'); ctx.globalAlpha = 1;
    limb(ctx, [[sx * 0.11 * s, -0.29 * s], [sx * 0.212 * s, -0.235 * s], [sx * 0.165 * s, -0.33 * s]], 0.068 * s, 0.052 * s, K.shade(look.robe, sx < 0 ? -0.06 : -0.24));
  }
  // the robe: the legs folded under it, the back rising to the hips (the highest point)
  const g = ctx.createLinearGradient(-0.17 * s, 0, 0.17 * s, 0); g.addColorStop(0, K.shade(look.robe, 0.16)); g.addColorStop(0.45, look.robe); g.addColorStop(1, K.shade(look.robe, -0.24));
  ctx.fillStyle = g; ctx.beginPath();
  ctx.moveTo(-0.12 * s, -0.03 * s);
  ctx.bezierCurveTo(-0.165 * s, -0.06 * s, -0.18 * s * rb, -0.16 * s, -0.17 * s * rb, -0.25 * s);
  ctx.bezierCurveTo(-0.16 * s * rb, -0.34 * s, -0.1 * s, -0.435 * s * rb, 0, -0.44 * s * rb);
  ctx.bezierCurveTo(0.1 * s, -0.435 * s * rb, 0.16 * s * rb, -0.34 * s, 0.17 * s * rb, -0.25 * s);
  ctx.bezierCurveTo(0.18 * s * rb, -0.16 * s, 0.165 * s, -0.06 * s, 0.12 * s, -0.03 * s);
  ctx.quadraticCurveTo(0, -0.005 * s, -0.12 * s, -0.03 * s); ctx.closePath(); ctx.fill();
  if (look.cloak) {
    ctx.fillStyle = look.robe2; ctx.beginPath();
    ctx.moveTo(-0.1 * s, -0.08 * s); ctx.bezierCurveTo(-0.16 * s, -0.16 * s, -0.155 * s, -0.33 * s, 0, -0.425 * s);
    ctx.bezierCurveTo(0.155 * s, -0.33 * s, 0.16 * s, -0.16 * s, 0.1 * s, -0.08 * s); ctx.quadraticCurveTo(0, -0.05 * s, -0.1 * s, -0.08 * s); ctx.fill();
  }
  // the seam down the back, a fold over the hips, the light on the high back and the shade on its far side
  ctx.strokeStyle = K.rgba('#000000', 0.13); ctx.lineWidth = 0.006 * s; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -0.43 * s); ctx.quadraticCurveTo(0.006 * s, -0.25 * s, 0, -0.06 * s); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-0.13 * s, -0.16 * s); ctx.quadraticCurveTo(0, -0.12 * s, 0.13 * s, -0.16 * s); ctx.stroke();
  ctx.globalAlpha = 0.32; ctx.drawImage(K.glowSprite('#fff2dc'), -0.14 * s, -0.44 * s, 0.2 * s, 0.2 * s); ctx.globalAlpha = 1;
  // the soles of the feet, heels up, toes bent on the carpet
  for (const sx of [-1, 1]) {
    ctx.fillStyle = K.shade(look.trousers || look.robe, -0.15); ctx.beginPath(); ctx.ellipse(sx * 0.052 * s, -0.115 * s, 0.034 * s, 0.03 * s, 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = K.shade(sk, -0.08); ctx.beginPath(); ctx.ellipse(sx * 0.052 * s, -0.06 * s, 0.03 * s, 0.058 * s, 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = K.shade(sk, 0.16); ctx.beginPath(); ctx.ellipse(sx * 0.05 * s, -0.07 * s, 0.019 * s, 0.04 * s, 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = K.shade(sk, -0.2);
    for (const k of [-1, 0, 1]) { ctx.beginPath(); ctx.ellipse(sx * 0.052 * s + k * 0.014 * s, -0.006 * s, 0.007 * s, 0.006 * s, 0, 0, K.TAU); ctx.fill(); }
  }
  ctx.restore();
}
// the carpet in perspective (strips of the texture), the far end lost in the warm light
function floorBack(ctx, c) {
  const tex = A.carpetBack, TW = tex.width, TH = tex.height, { F, P, hor, Xc, Yc } = c;
  ctx.fillStyle = '#7a3a34'; ctx.fillRect(0, 0, W, H);
  for (let y = Math.max(0, Math.ceil(hor + 1)); y < H; y += 3) {
    const Z = P / (y - hor), Z2 = P / (y + 3 - hor), w = (W * Z) / F, sy = Yc - Z, sh = Math.max(0.5, Z - Z2);
    if (sy < 0 || sy + sh > TH) continue;
    let src = (((Xc - w / 2) % TW) + TW) % TW, done = 0;
    while (done < w - 0.01) { const take = Math.min(TW - src, w - done); ctx.drawImage(tex, src, sy, take, sh, (done * W) / w, y, (take * W) / w + 0.6, 3); done += take; src = 0; }
  }
}
// the far rows fade into the warm light of the hall (the frame's top stops long before the front)
function hazeTop(ctx, h) {
  const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(226,168,128,0.97)'); g.addColorStop(0.45, 'rgba(226,168,128,0.7)'); g.addColorStop(1, 'rgba(226,168,128,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, h);
}
const ROWLOOK = (r, l) => (r === 0 ? lookOf(0, l) : r === -1 ? lookOf(-1, l) : LX[((((l + 9) * 3 + (r + 3) * 5) % LX.length) + LX.length) % LX.length]);
// c: {Xc, Yc} the camera over the carpet texture; nearSoft: the nearest row is drawn out of focus
function behindSet(ctx, t, c) {
  floorBack(ctx, c);
  const { F, P, hor } = c;
  const place = (r, l) => { const Z = c.Yc - (backY(r) + 0.03 * TOP.S); return { Z, x: W / 2 + ((1225 - l * TOP.SW - c.Xc) * F) / Z, y: hor + P / Z, s: (F * TOP.S) / Z }; };
  for (const r of [6, 5, 4, 3, 2, 1, 0]) {
    const ls = r === 0 ? [0, 1, 2, 3, 4, 5] : [-4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
    for (const l of ls.slice().reverse()) {
      const q = place(r, l);
      if (q.Z < 80 || q.x < -q.s * 0.3 || q.x > W + q.s * 0.3 || q.y - 0.5 * q.s > H) continue;
      manBack(ctx, q.x, q.y, q.s, ROWLOOK(r, l), Math.sin(t * 1.25 + l + 3 * r));
    }
  }
  // the two of the row behind, close to the lens, out of focus
  hazeTop(ctx, c.haze ?? 520);
  if (!c.noBehind) soft(ctx, 0.3, (cc) => { for (const l of [1, 0]) { const q = place(-1, l); if (q.Z > 80) manBack(cc, q.x, q.y, q.s, ROWLOOK(-1, l), Math.sin(t * 1.25 + l - 3)); } });
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (const [x0, w0] of [[-260, 300], [420, 220]]) {
    const g = ctx.createLinearGradient(0, 0, W, 0); g.addColorStop(0, 'rgba(255,190,130,0.15)'); g.addColorStop(1, 'rgba(255,190,130,0.03)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x0, -20); ctx.lineTo(x0 + w0, -20); ctx.lineTo(x0 + w0 + 1000, H + 20); ctx.lineTo(x0 + 1000, H + 20); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  grade(ctx, '#ffdcc0', 0.14);
  K.motes(ctx, t, { n: 36, y0: 200, y1: 1800, col: '#ffe2bc', a: 0.3, r: [1.2, 3], rise: 5, seed: 59 });
}

// ------------------------------------------------------------------ the macro: A's hand on the carpet
// a low camera on the carpet: the floor in perspective (strips), the hall out of focus behind
function floorStrips(ctx, hz, camX, f, hgt, t) {
  const tex = A.macro, TW = tex.width;
  for (let y = Math.ceil(hz); y < H; y += 4) {
    const Z = (hgt * f) / (y - hz + 0.5), w = (W * Z) / f, sz = (((1180 - Z * 0.9) % 1100) + 1100) % 1100;
    const sx = ((camX - w / 2) % TW + TW) % TW, dz = Math.max(1, (hgt * f) / (y - hz + 0.5) - (hgt * f) / (y + 4 - hz + 0.5));
    if (sx + w <= TW) ctx.drawImage(tex, sx, sz, w, dz, 0, y, W, 4);
    else { const w1 = TW - sx; ctx.drawImage(tex, sx, sz, w1, dz, 0, y, (W * w1) / w, 4); ctx.drawImage(tex, 0, sz, w - w1, dz, (W * w1) / w, y, W - (W * w1) / w, 4); }
  }
  // depth haze toward the far floor
  const g = ctx.createLinearGradient(0, hz, 0, hz + 220); g.addColorStop(0, 'rgba(150,84,64,0.9)'); g.addColorStop(1, 'rgba(150,84,64,0)');
  ctx.fillStyle = g; ctx.fillRect(0, hz, W, 220);
}
// the near hand seen from the side, palm down, fingers together pointing to the front (right); (x, y): the heel of
// the palm on the carpet; L: hand length px
function handSide(ctx, x, y, L, look, lift = 0) {
  ctx.save(); ctx.translate(x, y - lift); ctx.scale(1, 1.3);
  const sk = look.skin, dk = K.shade(sk, -0.24);
  ctx.globalAlpha = 0.6 * (1 - Math.min(1, lift / 40)); ctx.drawImage(K.glowSprite('#1a0404'), -0.08 * L, -0.05 * L + lift, 1.18 * L, 0.12 * L); ctx.globalAlpha = 1;
  // palm and fingers (palm down, fingers together pointing to the front), domed over the back of the hand
  const g = ctx.createLinearGradient(0, -0.27 * L, 0, 0); g.addColorStop(0, K.shade(sk, 0.14)); g.addColorStop(0.55, sk); g.addColorStop(1, dk);
  ctx.fillStyle = g; ctx.beginPath();
  ctx.moveTo(-0.03 * L, -0.005 * L);
  ctx.lineTo(0.95 * L, -0.002 * L);
  ctx.quadraticCurveTo(1.01 * L, -0.008 * L, 0.985 * L, -0.032 * L);
  ctx.bezierCurveTo(0.93 * L, -0.05 * L, 0.84 * L, -0.07 * L, 0.74 * L, -0.085 * L);   // fingers
  ctx.quadraticCurveTo(0.69 * L, -0.12 * L, 0.63 * L, -0.118 * L);                    // knuckle
  ctx.quadraticCurveTo(0.6 * L, -0.15 * L, 0.54 * L, -0.15 * L);
  ctx.bezierCurveTo(0.4 * L, -0.19 * L, 0.2 * L, -0.24 * L, 0.03 * L, -0.25 * L);      // back of the hand to the wrist
  ctx.quadraticCurveTo(-0.07 * L, -0.13 * L, -0.03 * L, -0.005 * L);
  ctx.closePath(); ctx.fill();
  // the lines between the fingers and over the knuckles
  ctx.strokeStyle = K.rgba('#5a2c1c', 0.32); ctx.lineWidth = 0.011 * L; ctx.lineCap = 'round';
  for (const k of [0, 1, 2]) { const y0 = -0.068 * L + k * 0.02 * L; ctx.beginPath(); ctx.moveTo((0.66 + k * 0.03) * L, y0 - 0.01 * L); ctx.quadraticCurveTo((0.8 + k * 0.02) * L, y0 + 0.012 * L, (0.95 - k * 0.04) * L, -0.012 * L); ctx.stroke(); }
  ctx.strokeStyle = K.rgba('#5a2c1c', 0.18); ctx.lineWidth = 0.008 * L;
  ctx.beginPath(); ctx.moveTo(0.18 * L, -0.2 * L); ctx.quadraticCurveTo(0.38 * L, -0.16 * L, 0.56 * L, -0.12 * L); ctx.stroke();
  // the thumb on the near side, along the palm, its tip on the carpet
  ctx.fillStyle = K.shade(sk, -0.06); ctx.beginPath();
  ctx.moveTo(0.08 * L, -0.02 * L); ctx.bezierCurveTo(0.2 * L, -0.12 * L, 0.4 * L, -0.1 * L, 0.52 * L, -0.03 * L);
  ctx.quadraticCurveTo(0.55 * L, -0.008 * L, 0.5 * L, -0.004 * L); ctx.lineTo(0.12 * L, -0.004 * L); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#4a2418', 0.3); ctx.lineWidth = 0.009 * L;
  ctx.beginPath(); ctx.moveTo(0.1 * L, -0.03 * L); ctx.bezierCurveTo(0.22 * L, -0.11 * L, 0.4 * L, -0.095 * L, 0.52 * L, -0.03 * L); ctx.stroke();
  // light on the back of the hand
  ctx.fillStyle = K.rgba('#fff0dc', 0.22); ctx.beginPath(); ctx.ellipse(0.3 * L, -0.2 * L, 0.2 * L, 0.025 * L, -0.15, 0, K.TAU); ctx.fill();
  ctx.restore();
}
function sleeve(ctx, p0, p1, w0, w1, col, shadeK = 0.18) {
  const dx = p1[0] - p0[0], dy = p1[1] - p0[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d;
  const g = ctx.createLinearGradient(p0[0] + nx * w0, p0[1] + ny * w0, p0[0] - nx * w0, p0[1] - ny * w0);
  g.addColorStop(0, K.shade(col, -0.32)); g.addColorStop(0.55, col); g.addColorStop(1, K.shade(col, shadeK));
  ctx.fillStyle = g; ctx.beginPath();
  ctx.moveTo(p0[0] + nx * w0, p0[1] + ny * w0); ctx.lineTo(p1[0] + nx * w1, p1[1] + ny * w1);
  ctx.arc(p1[0], p1[1], w1, Math.atan2(ny, nx), Math.atan2(-ny, -nx), dx * ny - dy * nx > 0);
  ctx.lineTo(p0[0] - nx * w0, p0[1] - ny * w0); ctx.closePath(); ctx.fill();
}
function macro(ctx, t) {
  const u = io(t, 23.0, 27.9), hz = 1400 - 20 * u;
  // the hall behind, out of focus: arches, windows, lamps and the rows in sujud
  const camB = cl(K.lerp(150, 185, u), 2.2, 1440 - 20 * u);
  soft(ctx, 0.2, (c) => { hallBg(c, camB, t); for (const a of hallMen(t, [2, 1, 0]).filter((a) => !(a.r === 0 && a.i === 0)).sort((p, q) => p.Y - q.Y)) man(c, camB, a, LIGHT_IN); });
  ctx.save(); ctx.beginPath(); ctx.rect(0, hz, W, H - hz); ctx.clip();
  floorStrips(ctx, hz, 900 + 80 * u, 900, 120, t);
  ctx.restore();
  // the warm shaft of the setting sun across the carpet
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const sa = 0.12 + 0.02 * Math.sin(t * 0.7);
  const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, `rgba(255,190,130,${sa})`); g.addColorStop(1, `rgba(255,170,110,${sa * 0.3})`);
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-200, 0); ctx.lineTo(300, 0); ctx.lineTo(1300, H); ctx.lineTo(640, H); ctx.closePath(); ctx.fill();
  ctx.restore();
  // the hand comes down and lands flat, fingers together; the forearm stays raised, the elbow held out (a slow push-in)
  const sc = 1 + 0.08 * u, land = io(t, 23.35, 24.15), lift = (1 - land) * 460;
  const hx = 560 - 40 * u, hy = 1680, L = 330 * sc;
  const rise = io(t, 24.1, 24.9), br = 5 * Math.sin((t - 24) * 1.25) * K.sstep(24.5, 25.5, t);
  const wr = [hx + 0.03 * L, hy - 0.15 * L - lift];
  const el = [hx - 250 * sc - (1 - land) * 60, hy - (300 + 55 * rise) * sc - lift - br];
  const shp = [el[0] + 240 * sc, el[1] - 430 * sc];
  // the forearm's shadow on the carpet right under it (light from the upper left) and the light passing beneath
  if (land > 0.02) {
    ctx.save(); ctx.globalAlpha = 0.28 * land; ctx.drawImage(K.glowSprite('#ffd09a'), el[0] - 40 * sc, hy - 70 * sc, (hx - el[0]) + 60 * sc, 90 * sc); ctx.restore();
    ctx.save(); ctx.globalAlpha = 0.5 * land; ctx.filter = 'blur(10px)'; ctx.fillStyle = '#1a0404';
    ctx.beginPath(); ctx.moveTo(hx + 30 * sc, hy - 2); ctx.lineTo(el[0] + 70 * sc, hy - 16 * sc); ctx.lineTo(el[0] + 90 * sc, hy + 10 * sc); ctx.lineTo(hx + 60 * sc, hy + 12); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  // the body above (upper arm, the robe over the back), a little out of focus: the focus is on the hand
  soft(ctx, 0.5, (c) => {
    c.save(); c.globalAlpha = 0.95;
    const rg = c.createLinearGradient(0, 0, shp[0], shp[1]); rg.addColorStop(0, K.shade(LA.robe, -0.5)); rg.addColorStop(1, K.shade(LA.robe, -0.18));
    c.fillStyle = rg; c.beginPath();
    // the torso slopes up to the hips (off the top-left); its underside runs from the armpit to the folded knees
    c.moveTo(shp[0] + 70 * sc, shp[1] - 30 * sc);
    c.bezierCurveTo(shp[0] - 60 * sc, shp[1] - 300 * sc, 200, shp[1] - 640 * sc, -60, shp[1] - 760 * sc);
    c.lineTo(-60, shp[1] + 300 * sc);
    c.bezierCurveTo(100, shp[1] + 260 * sc, shp[0] - 220 * sc, shp[1] + 150 * sc, shp[0] - 90 * sc, shp[1] + 110 * sc);
    c.closePath(); c.fill();
    c.strokeStyle = K.rgba('#ffd2a0', 0.4); c.lineWidth = 7; c.beginPath();
    c.moveTo(shp[0] + 70 * sc, shp[1] - 30 * sc); c.bezierCurveTo(shp[0] - 60 * sc, shp[1] - 300 * sc, 200, shp[1] - 640 * sc, -60, shp[1] - 760 * sc); c.stroke();
    c.strokeStyle = K.rgba('#000000', 0.15); c.lineWidth = 5;
    for (const k of [0.3, 0.55]) { c.beginPath(); c.moveTo(K.lerp(shp[0], -60, k), K.lerp(shp[1] - 60 * sc, shp[1] - 700 * sc, k) + 120 * sc); c.quadraticCurveTo(K.lerp(shp[0], -60, k) - 40, K.lerp(shp[1], shp[1] - 600 * sc, k) + 260 * sc, K.lerp(shp[0], -60, k) - 120, K.lerp(shp[1], shp[1] - 500 * sc, k) + 330 * sc); c.stroke(); }
    c.restore();
    sleeve(c, shp, el, 0.25 * L, 0.21 * L, K.shade(LA.robe, -0.1));
  }, 7);
  ctx.fillStyle = K.shade(LA.robe, -0.12); ctx.beginPath(); ctx.arc(el[0], el[1], 0.2 * L, 0, K.TAU); ctx.fill();
  sleeve(ctx, el, wr, 0.2 * L, 0.16 * L, LA.robe);
  // the cuff
  ctx.save(); ctx.strokeStyle = K.rgba('#000000', 0.25); ctx.lineWidth = 7 * sc;
  const dX = wr[0] - el[0], dY = wr[1] - el[1], dd = Math.hypot(dX, dY), ux = dX / dd, uy = dY / dd;
  ctx.beginPath(); ctx.moveTo(wr[0] - ux * 30 * sc - uy * 0.16 * L, wr[1] - uy * 30 * sc + ux * 0.16 * L); ctx.lineTo(wr[0] - ux * 30 * sc + uy * 0.16 * L, wr[1] - uy * 30 * sc - ux * 0.16 * L); ctx.stroke();
  ctx.strokeStyle = K.rgba('#000000', 0.12); ctx.lineWidth = 5 * sc;
  for (const k of [0.35, 0.62]) { const px = el[0] + dX * k, py = el[1] + dY * k; ctx.beginPath(); ctx.moveTo(px - uy * 0.2 * L, py + ux * 0.2 * L); ctx.quadraticCurveTo(px + ux * 18, py + uy * 18, px + uy * 0.12 * L, py - ux * 0.12 * L); ctx.stroke(); }
  ctx.restore();
  handSide(ctx, hx, hy, L, LA, lift);
  K.motes(ctx, t, { n: 34, y0: 300, y1: 1500, col: '#ffe2bc', a: 0.4, r: [1.4, 3.6], rise: 4, seed: 61 });
  grade(ctx, '#ffdcc0', 0.12);
}

// ------------------------------------------------------------------ the shots
// cover: the last row in sujud, palms flat, forearms raised, in the shafts of the setting sun
function S0(ctx, t) {
  const ts = 33.0 + 0.1 * t;
  hall(ctx, cl(95 + 6 * t, 2.45 + 0.01 * t, 1640), ts, { men: hallMen(ts, [2, 1, 0, -1]), near: (a) => a.r === 0 && a.i < 2, q: 0.5 });
}
// outside: the mosque at sunset; three men walk in (the hook)
function S1(ctx, t) {
  const u = io(t, 0.6, 6.4);
  outside(ctx, cl(K.lerp(120, -60, u), K.lerp(0.78, 1.0, u), K.lerp(1860, 1770, u)), t, walkers(t));
}
// inside: A and the two come in; the takbir, standing, bowing, rising (the narrator line)
function S2(ctx, t) {
  const cam = cl(kf(t, [[5.6, -140], [14.75, -100]]), kf(t, [[5.6, 1.0], [14.75, 1.14]]), kf(t, [[5.6, 1780], [14.75, 1800]]));
  hall(ctx, cam, t, { men: hallMen(t, [2, 1, 0, -1]), column: -700 });
}
// low along the row: they go down into sujud
function S3a(ctx, t) {
  const u = io(t, 14.75, 17.6);
  const cam = cl(K.lerp(40, 80, u), K.lerp(2.15, 2.3, u), K.lerp(1520, 1560, u));
  hall(ctx, cam, t, { men: hallMen(t, [2, 1, 0, -1]), near: (a) => a.r === 0 && a.i < 3, q: 0.5 });
}
// from above: the rows in sujud
function S3b(ctx, t) {
  const u = io(t, 17.1, 20.8), Y0 = backY(-1) + 0.03 * TOP.S;
  behindSet(ctx, t, { Xc: K.lerp(1000, 960, u), Yc: Y0 + K.lerp(860, 800, u), hor: -200, P: 1.83e6, F: 1600, haze: 560 });
}
// they sit between the two prostrations, then go down again
function S3c(ctx, t) {
  const u = io(t, 19.9, 23.4);
  const cam = cl(K.lerp(-30, 10, u), K.lerp(1.5, 1.6, u), 1760);
  hall(ctx, cam, t, { men: hallMen(t, [2, 1, 0, -1]), column: -360 });
}
// close on A's hand
function S4(ctx, t) { macro(ctx, t); }
// travelling along A in sujud: forehead and hands, knees, toes
function S5(ctx, t) {
  // from behind, low on A: the soles of his feet, toes bent on the carpet; the camera rises over his back to the rows
  const u = io(t, 27.8, 32.2), Y0 = backY(0) + 0.03 * TOP.S;
  behindSet(ctx, t, { Xc: K.lerp(1180, 1120, u), Yc: Y0 + K.lerp(300, 420, u), hor: K.lerp(640, 120, u), P: K.lerp(3.3e5, 6.6e5, u), F: K.lerp(900, 1000, u), haze: K.lerp(980, 700, u), noBehind: true });
}
// the wide hall: every row in sujud
function S6(ctx, t) {
  const u = io(t, 31.5, 36.4);
  const cam = cl(K.lerp(40, 70, u), K.lerp(1.52, 1.62, u), K.lerp(1740, 1790, u));
  hall(ctx, cam, t, { men: hallMen(t, [2, 1, 0, -1]), column: K.lerp(-170, -150, u) });
}
// they sit; the camera draws back (the hadith page comes over it)
function S7(ctx, t) {
  const u = io(t, 36.0, 52.6);
  const cam = cl(K.lerp(-60, -140, u), K.lerp(1.45, 1.0, u), K.lerp(1760, 1800, u));
  hall(ctx, cam, t, { men: hallMen(t, [2, 1, 0, -1]) });
  const dusk = io(t, 38.0, 43.0);
  if (dusk > 0) {
    grade(ctx, '#5a4a78', 0.42 * dusk);
    for (let k = 0; k < 10; k += 2) { const [lx, ly, z] = K.proj(cam, HALL.x0 + k * 300 + 150, FB - 638, 1); K.glow(ctx, lx, ly, 120 * z, '#ffc070', 0.5 * dusk, 'lighter'); }
  }
}
const SHOTS = [[0, S0, 0], [1.0, S1, 0.9], [6.0, S2, 0.8], [14.75, S3a, 0], [17.4, S3b, 0.6], [20.2, S3c, 0.6], [23.0, S4, 0.5], [28.0, S5, 0.5], [31.8, S6, 0.6], [36.0, S7, 0.5]];
function draw(ctx, t) {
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
// the narrator line high over the hall; the Prophet's ﷺ words (captions) in the upper part of the frame, over the shot
function labelAt(key) { return key === 'nar' ? [540, 600] : [540, 430]; }

export default {
  style: 'story_sujud', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 860 }, hookBias: 0.06,
  endRegion: { top: 220, bottom: 1130 }, endBias: 0.2,
  scrim: 0.42, vignette: 0.45, grain: 0.045,
};
