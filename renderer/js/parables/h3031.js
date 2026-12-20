// h3031 «سووا صفوفكم، فإن تسوية الصف من تمام الصلاة» (Anas ibn Malik, al-Bukhari & Muslim) : STORY EPISODE for a SAYING.
// The film shows an ordinary afternoon prayer in a small town mosque, built only from the hadith and its HadeethEnc
// explanation (no named people, no claim of a historical event): «يأمر النبي ﷺ المصلين إلى أن يسووا صفوفهم، وأن لا يتقدم
// بعضهم على بعض ولا يتأخر، وأن تسويتها من تمام الصلاة وكمالها، وأن اعوجاج الصف خلل ونقص فيها».
//   0 cover   inside the mosque: the last row standing straight, shoulder to shoulder, the afternoon light falling in shafts
//   1 (the narrator line) outside: the mosque on its lane in the afternoon; men walk in through the arched door
//   2 inside: the last row is uneven: one man stands ahead, one behind, a gap; a latecomer comes and stands at its end
//   3 «سووا صفوفكم،» from above: the man ahead steps back, the man behind steps up, the gap closes: one straight line
//     along the carpet's row line; the camera comes down onto the feet on the line
//   4 «فإن تسوية الصف» low along the row: the toes on the gold line, one after another; the heads in one line
//   5 two more men come and stand behind: the next row, straightened on its own line
//   6 «من تمام الصلاة» the prayer in straight rows: the opening takbir together, standing, bowing as one, prostrating as
//     one, sitting; the hadith page, the source, the brand.
// The front of the rows and whoever leads the prayer are NEVER in the picture: the rows face the right edge and every shot
// stops before the rows ahead (from above: the rows ahead run off the top of the frame). Never the Prophet ﷺ in any form:
// his words are captions only, nobody stands for him. Faceless adult men only; no women, no children. Nothing for Allah.
// No text here: every string comes from render_data.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX, LO, LOX;
const ANCH = {}, A = {};

// ------------------------------------------------------------------ the men
const L0 = [
  { skin: '#c49a78', beard: '#3a2a1e', robe: '#e6dcc6', robe2: '#7a5a3e', cloak: true, wrap: '#f6f0e2', wrapStyle: 'ghutra', trousers: '#6a5a48' },
  { skin: '#b4865f', beard: '#1e1612', robe: '#2f6e6a', wrap: '#fbf8f0', wrapStyle: 'turban', trousers: '#2c4442' },     // the one ahead
  { skin: '#c09272', beard: '#5a4a3a', robe: '#9aa6b4', wrap: '#efe8da', wrapStyle: 'cap', trousers: '#4a5260' },
  { skin: '#bd9070', beard: '#9a9288', robe: '#b0803e', wrap: '#f3ecde', wrapStyle: 'turban', trousers: '#5a4630' },     // the one behind
  { skin: '#b88a66', beard: '#2c241e', robe: '#ece4d2', robe2: '#5e6a7a', cloak: true, wrap: '#ffffff', wrapStyle: 'turban', trousers: '#4a4a40' },
  { skin: '#c49a78', beard: '#4a3a2e', robe: '#7d8a5a', wrap: '#e8dcc4', wrapStyle: 'ghutra', trousers: '#4e5236' },     // the latecomer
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
const lookOf = (r, i) => (r === 0 ? L0[i] : LX[(i * 3 + (r + 3) * 5) % LX.length]);
// rows face right (+X); a row runs into the depth: man i of a row stands DI deeper and DXI further right than man i-1.
// Row 0 is the uneven one; row 1 stands ahead of it (its front runs off the right edge); row -1 forms behind it later.
const RDX = 250, DI = 46, DXI = 26, NR = { '-1': 2, 0: 6, 1: 6 };
// the uneven row and how it is straightened: forward offset f (world X) and lateral place l (in places), by time
function offs(t, i) {
  let f = 0, l = i;
  if (i === 1) f = 56 * (1 - io(t, 12.3, 13.0));
  if (i === 3) f = -66 * (1 - io(t, 12.9, 13.65));
  if (i === 4) l = 4.5 - 0.5 * io(t, 13.65, 14.55);
  if (i === 5) l = 5.5 - 0.5 * io(t, 14.05, 15.0);
  return { f, l };
}
const sideX = (r, l, f) => r * RDX + DXI * l + f;
const sideY = (l) => GY + 20 - DI * l;
const sideSc = (l) => 1 - 0.042 * l;

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const REST = [[-0.02, -0.5], [0.02, -0.49]];
const breathe = (t, ph = 0) => 0.006 * Math.sin(t * 1.9 + ph);
const cm = (X, z, hy) => ({ x: X, y: 0, z, hy, cx: W / 2 });
const cl = (X, z, sy, Y = GY) => cm(X, z, sy - Y * z);
const LIGHT_IN = { dir: -1, rim: '#ffe2b0', rimA: 0.5, key: '#fff0d8', keyA: 0.12, amb: '#3a2616', ambA: 0.08, shadow: '#24182a', tex: 0.12 };
const LIGHT_OUT = { dir: -1, rim: '#ffdcae', rimA: 0.62, key: '#fff0d2', keyA: 0.2, amb: '#ffe8c4', ambA: 0.04, shadow: '#24182a', tex: 0.12 };
function man(ctx, cam, a, L) {
  const [x, y, z] = K.proj(cam, a.X, a.Y, 1), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  a.sx = x; a.sy = y; a.s = s;
  if (x < -s || x > W + s || al <= 0.01) return a;
  K.figure(ctx, x, y, s, a.facing, a.pose, a.look, L, { shadowA: 0.36 * al, alpha: al });
  return a;
}
function soft(dst, q, fn) {
  LOX.setTransform(1, 0, 0, 1, 0, 0); LOX.globalAlpha = 1; LOX.globalCompositeOperation = 'source-over'; LOX.clearRect(0, 0, LO.width, LO.height);
  LOX.setTransform(q, 0, 0, q, 0, 0); fn(LOX); LOX.setTransform(1, 0, 0, 1, 0, 0);
  dst.save(); dst.imageSmoothingEnabled = true; dst.imageSmoothingQuality = 'high';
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
// the prayer hall's back wall (the side wall, parallel to the rows' direction): an arcade, lattice windows, hanging lamps
const HALL = { x0: -1500, w: 3000, h: 1700 };
function paintHall() {
  const { w, h } = HALL, pad = 10;
  const [c, x] = K.mk((w + 2 * pad) * PS, (h + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, h * PS);
  const wall = '#ebe0c8', deep = '#c9b38c';
  x.fillStyle = wall; x.fillRect(0, -h, w, h + 6);
  wallTex(x, w, h, wall, 801, 260);
  for (let k = 0; k < 10; k++) {
    const X = k * 300 + 150, a = X - 120, b = X + 120, top = -520, spring = -350;
    x.fillStyle = deep; x.beginPath(); x.moveTo(a, 0); x.lineTo(a, spring); pointedArch(x, a, b, spring, top); x.lineTo(b, 0); x.closePath(); x.fill();
    const g = x.createLinearGradient(0, top, 0, 0); g.addColorStop(0, K.rgba('#3a2414', 0.32)); g.addColorStop(1, K.rgba('#3a2414', 0.08));
    x.fillStyle = g; x.fill();
    // the window in the deep wall behind each arch (afternoon light)
    x.fillStyle = '#3a2a1c'; x.beginPath(); x.roundRect(X - 22, top + 62, 44, 92, [22, 22, 2, 2]); x.fill();
    const wg = x.createLinearGradient(0, top + 66, 0, top + 150); wg.addColorStop(0, '#fff2cc'); wg.addColorStop(1, '#ffd890');
    x.fillStyle = wg; x.beginPath(); x.roundRect(X - 17, top + 67, 34, 84, [17, 17, 2, 2]); x.fill();
    // voussoirs
    for (let s = 0; s < 13; s++) {
      const u = s / 12, px = K.lerp(a - 6, b + 6, u), py = spring - Math.sin(Math.PI * u) * (spring - top) * (0.92 + 0.08 * Math.sin(Math.PI * u)) - 8;
      x.fillStyle = s % 2 ? '#b8784a' : '#f2e8d2'; x.beginPath(); x.arc(px, py, 9, 0, K.TAU); x.fill();
    }
    // column between arches
    const cx = X + 150;
    x.fillStyle = '#d8c8a8'; x.fillRect(cx - 19, spring, 38, -spring);
    x.fillStyle = K.rgba('#6a5034', 0.2); x.fillRect(cx + 5, spring, 14, -spring);
    x.fillStyle = '#c9b48e'; x.fillRect(cx - 29, spring - 16, 58, 18); x.fillRect(cx - 27, -22, 54, 22);
    // a hanging lamp in every other arch
    if (k % 2 === 0) {
      x.strokeStyle = '#4a3a28'; x.lineWidth = 2; x.beginPath(); x.moveTo(X, -h); x.lineTo(X, top - 140); x.stroke();
      x.fillStyle = '#7a5a30'; x.beginPath(); x.moveTo(X - 22, top - 140); x.lineTo(X + 22, top - 140); x.lineTo(X + 12, top - 100); x.lineTo(X - 12, top - 100); x.closePath(); x.fill();
      x.fillStyle = K.rgba('#ffe8b0', 0.7); x.beginPath(); x.ellipse(X, top - 118, 9, 13, 0, 0, K.TAU); x.fill();
    }
  }
  // frieze and the high lattice windows (the light comes in through them)
  x.fillStyle = '#2f6a7a'; x.fillRect(0, -590, w, 18);
  x.fillStyle = '#c9a457'; for (let u = 10; u < w; u += 28) { x.beginPath(); x.moveTo(u, -587); x.lineTo(u + 6, -581); x.lineTo(u, -575); x.lineTo(u - 6, -581); x.closePath(); x.fill(); }
  for (let k = 0; k < 10; k++) {
    const cx = k * 300 + 150, y0 = -840;
    x.fillStyle = '#3a2a1c'; x.beginPath(); x.roundRect(cx - 36, y0, 72, 150, [36, 36, 2, 2]); x.fill();
    x.fillStyle = '#fff0c4'; x.save(); x.beginPath(); x.roundRect(cx - 30, y0 + 6, 60, 138, [30, 30, 2, 2]); x.clip(); x.fillRect(cx - 32, y0, 64, 150);
    x.strokeStyle = '#6a4a30'; x.lineWidth = 3; for (let u = -90; u < 90; u += 13) { x.beginPath(); x.moveTo(cx + u, y0); x.lineTo(cx + u + 70, y0 + 150); x.stroke(); x.beginPath(); x.moveTo(cx + u + 70, y0); x.lineTo(cx + u, y0 + 150); x.stroke(); }
    x.restore();
  }
  // the wooden ceiling: a cornice, beams across, painted panels between them
  const cg = x.createLinearGradient(0, -h, 0, -1000); cg.addColorStop(0, '#3a2616'); cg.addColorStop(1, '#5a3e26');
  x.fillStyle = cg; x.fillRect(0, -h, w, h - 1000);
  for (let u = 0; u < w; u += 150) {
    x.fillStyle = '#6e4c2e'; x.fillRect(u + 8, -h, 134, h - 1060);
    x.strokeStyle = K.rgba('#c9a457', 0.5); x.lineWidth = 3; x.strokeRect(u + 22, -h + 30, 106, h - 1120);
    x.fillStyle = K.rgba('#2f6a7a', 0.55); x.beginPath(); x.moveTo(u + 75, -h + 120); x.lineTo(u + 105, -h + 300); x.lineTo(u + 75, -h + 480); x.lineTo(u + 45, -h + 300); x.closePath(); x.fill();
  }
  x.fillStyle = '#8a6a44'; x.fillRect(0, -1010, w, 34); x.fillStyle = '#c9a457'; x.fillRect(0, -982, w, 6);
  for (let u = 20; u < w; u += 60) { x.fillStyle = '#6a4a2c'; x.fillRect(u, -976, 26, 22); }
  // skirting
  x.fillStyle = '#b89c74'; x.fillRect(0, -34, w, 34);
  return { c, X0: HALL.x0 - pad, Y0: FB - h, w: w + 2 * pad, h: h + 6 };
}
// the carpet (tileable): deep red, its weave; the row lines are drawn per frame
function paintCarpet() {
  const [c, x] = K.mk(2400, 1500);
  x.fillStyle = '#8e2f2a'; x.fillRect(0, 0, 2400, 1500);
  for (let i = 0; i < 1800; i++) {
    const cx = K.rnd(i, 811) * 2400, cy = K.rnd(i, 812) * 1500;
    for (const ox of [-2400, 0, 2400]) K.dab(x, cx + ox, cy, 30 + K.rnd(i, 813) * 60, 2 + K.rnd(i, 814) * 4, 0, K.shade('#8e2f2a', (K.rnd(i, 815) - 0.5) * 0.16), 0.3, i + 15000, 3);
  }
  const sh = x.createLinearGradient(0, 0, 0, 60); sh.addColorStop(0, K.rgba('#1a0a06', 0.5)); sh.addColorStop(1, K.rgba('#1a0a06', 0));
  x.fillStyle = sh; x.fillRect(0, 0, 2400, 60);
  return c;
}
// outside: the mosque's front on its lane: a stone wall, an arched door, two lattice windows, a slender minaret
const FAC = { x0: -1100, w: 2200, h: 1330 };
function paintFacade() {
  const { w, h } = FAC, pad = 20;
  const [c, x] = K.mk((w + 2 * pad) * PS, (h + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, h * PS);
  const col = '#e3d2b0', wh = 470;
  x.fillStyle = col; x.fillRect(0, -wh, w, wh + 6);
  x.save(); x.beginPath(); x.rect(0, -wh, w, wh + 6); x.clip(); wallTex(x, w, wh, col, 331, 220);
  x.strokeStyle = K.rgba('#7a6040', 0.12); x.lineWidth = 1.6;
  for (let y = -30; y > -wh; y -= 34) { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); }
  x.restore();
  // crenellations
  for (let u = 0; u < w; u += 44) { x.fillStyle = K.shade(col, 0.06); x.beginPath(); x.moveTo(u + 4, -wh); x.lineTo(u + 4, -wh - 22); x.quadraticCurveTo(u + 22, -wh - 40, u + 40, -wh - 22); x.lineTo(u + 40, -wh); x.closePath(); x.fill(); }
  x.fillStyle = '#2f6a7a'; x.fillRect(0, -wh + 40, w, 12);
  // the door (world X 0): a pointed arch, its frame, the warm inside
  const dx = -FAC.x0, dw = 190, dh = 330;
  x.fillStyle = '#c9b48e'; x.beginPath(); x.moveTo(dx - dw / 2 - 26, 0); x.lineTo(dx - dw / 2 - 26, -dh * 0.7); pointedArch(x, dx - dw / 2 - 26, dx + dw / 2 + 26, -dh * 0.7, -dh - 40); x.lineTo(dx + dw / 2 + 26, 0); x.closePath(); x.fill();
  const dg = x.createLinearGradient(0, -dh, 0, 0); dg.addColorStop(0, '#5a3a22'); dg.addColorStop(1, '#a8784a');
  x.fillStyle = dg; x.beginPath(); x.moveTo(dx - dw / 2, 0); x.lineTo(dx - dw / 2, -dh * 0.7); pointedArch(x, dx - dw / 2, dx + dw / 2, -dh * 0.7, -dh); x.lineTo(dx + dw / 2, 0); x.closePath(); x.fill();
  x.fillStyle = K.rgba('#ffd890', 0.25); x.fillRect(dx - dw / 2 + 20, -dh * 0.55, dw - 40, dh * 0.55);
  x.fillStyle = '#8e2f2a'; x.fillRect(dx - dw / 2 + 10, -14, dw - 20, 14);
  // the two windows
  for (const wx of [dx - 430, dx + 700]) {
    x.fillStyle = '#3a2a1c'; x.beginPath(); x.roundRect(wx - 40, -330, 80, 150, [40, 40, 2, 2]); x.fill();
    x.fillStyle = '#c8b088'; x.save(); x.beginPath(); x.roundRect(wx - 33, -323, 66, 136, [33, 33, 2, 2]); x.clip(); x.fillRect(wx - 40, -330, 80, 150);
    x.strokeStyle = '#6a4a30'; x.lineWidth = 3; for (let u = -90; u < 90; u += 13) { x.beginPath(); x.moveTo(wx + u, -330); x.lineTo(wx + u + 70, -180); x.stroke(); x.beginPath(); x.moveTo(wx + u + 70, -330); x.lineTo(wx + u, -180); x.stroke(); }
    x.restore();
  }
  // the minaret (world X 640)
  const mx = -FAC.x0 + 400, mw = 120, mt = -1180;
  const mg = x.createLinearGradient(mx - mw / 2, 0, mx + mw / 2, 0); mg.addColorStop(0, K.shade(col, 0.08)); mg.addColorStop(0.6, col); mg.addColorStop(1, K.shade(col, -0.16));
  x.fillStyle = mg; x.fillRect(mx - mw / 2, mt, mw, -mt - wh + 4);
  x.fillStyle = '#2f6a7a'; x.fillRect(mx - mw / 2, -760, mw, 10);
  x.fillStyle = K.shade(col, 0.1); x.fillRect(mx - mw / 2 - 22, -930, mw + 44, 22);
  for (let u = mx - mw / 2 - 18; u < mx + mw / 2 + 18; u += 16) { x.fillStyle = K.shade(col, -0.05); x.fillRect(u, -980, 8, 50); }
  x.fillStyle = K.shade(col, 0.1); x.fillRect(mx - mw / 2 - 22, -986, mw + 44, 10);
  for (const yy of [-640, -840]) { x.fillStyle = '#3a2a1c'; x.beginPath(); x.roundRect(mx - 14, yy, 28, 60, [14, 14, 2, 2]); x.fill(); }
  x.fillStyle = col; x.fillRect(mx - mw / 2 + 10, mt - 90, mw - 20, 90);
  x.fillStyle = '#d8c39a'; x.beginPath(); x.moveTo(mx - mw / 2 + 4, mt - 90); x.quadraticCurveTo(mx - mw / 2 + 8, mt - 160, mx, mt - 175); x.quadraticCurveTo(mx + mw / 2 - 8, mt - 160, mx + mw / 2 - 4, mt - 90); x.closePath(); x.fill();
  x.strokeStyle = '#a08040'; x.lineWidth = 4; x.beginPath(); x.moveTo(mx, mt - 175); x.lineTo(mx, mt - 215); x.stroke();
  x.fillStyle = '#a08040'; x.beginPath(); x.arc(mx, mt - 200, 7, 0, K.TAU); x.fill();
  return { c, X0: FAC.x0 - pad, Y0: FB - h, w: w + 2 * pad, h: h + 6 };
}
function paintLane() {
  const [c, x] = K.mk(2400, 1500);
  const g = x.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, '#d8bf98'); g.addColorStop(0.3, '#cfb58c'); g.addColorStop(1, '#a88c66');
  x.fillStyle = g; x.fillRect(0, 0, 2400, 1500);
  for (let i = 0; i < 900; i++) {
    const cx = K.rnd(i, 301) * 2400, cy = Math.pow(K.rnd(i, 302), 0.9) * 1500, L = (20 + K.rnd(i, 303) * 70) * (0.6 + cy / 900);
    for (const ox of [-2400, 0, 2400]) K.dab(x, cx + ox, cy, L, 3 + cy / 300, 0, K.shade('#c8ad84', (K.rnd(i, 304) - 0.5) * 0.2), 0.25, i + 3000, 3);
  }
  for (let i = 0; i < 260; i++) {
    const cx = K.rnd(i, 305) * 2400, cy = 10 + Math.pow(K.rnd(i, 306), 0.8) * 1480, r = (1.2 + K.rnd(i, 307) * 2.4) * (0.6 + cy / 900);
    x.fillStyle = K.rgba('#5a4026', 0.22); x.beginPath(); x.ellipse(cx + r * 0.3, cy + r * 0.3, r * 1.3, r * 0.6, 0, 0, K.TAU); x.fill();
    x.fillStyle = K.shade('#a88a66', (K.rnd(i, 308) - 0.5) * 0.4); x.beginPath(); x.ellipse(cx, cy, r * 1.2, r * 0.7, 0, 0, K.TAU); x.fill();
  }
  const sh = x.createLinearGradient(0, 0, 0, 50); sh.addColorStop(0, K.rgba('#2a1608', 0.35)); sh.addColorStop(1, K.rgba('#2a1608', 0));
  x.fillStyle = sh; x.fillRect(0, 0, 2400, 50);
  return c;
}
// from above: the carpet with its rows of prayer places (arches pointing to the front, i.e. up), the row lines
const TOP = { X0: 165, SW: 150, Y0: 1250, RS: 430, S: 560 };
const toesY = (r) => TOP.Y0 - r * TOP.RS - 0.165 * TOP.S;
function paintCarpetTop() {
  const w = 1700, h = 2700, [c, x] = K.mk(w, h);
  x.fillStyle = '#8e2f2a'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) K.dab(x, K.rnd(i, 821) * w, K.rnd(i, 822) * h, 30 + K.rnd(i, 823) * 60, 2 + K.rnd(i, 824) * 4, 0, K.shade('#8e2f2a', (K.rnd(i, 825) - 0.5) * 0.16), 0.3, i + 16000, 3);
  for (let r = -2; r <= 4; r++) {
    const ly = toesY(r);
    // the prayer places in front of the line: an arch for each man, pointing to the front
    for (let k = -2; k < 10; k++) {
      const cx = TOP.X0 + k * TOP.SW, a = cx - TOP.SW / 2 + 8, b = cx + TOP.SW / 2 - 8, spring = ly - 150, top = ly - 330;
      x.fillStyle = K.rgba('#a8423a', 0.55); x.beginPath(); x.moveTo(a, ly - 8); x.lineTo(a, spring); pointedArch(x, a, b, spring, top); x.lineTo(b, ly - 8); x.closePath(); x.fill();
      x.strokeStyle = K.rgba('#e2b866', 0.55); x.lineWidth = 3; x.stroke();
      x.fillStyle = K.rgba('#e2b866', 0.4); x.beginPath(); x.moveTo(cx, top + 40); x.lineTo(cx + 12, top + 58); x.lineTo(cx, top + 76); x.lineTo(cx - 12, top + 58); x.closePath(); x.fill();
    }
    // the row line
    x.fillStyle = K.rgba('#f0cc78', 0.85); x.fillRect(0, ly - 3, w, 6);
    x.fillStyle = K.rgba('#3a120e', 0.4); x.fillRect(0, ly + 3, w, 3);
  }
  return c;
}
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H); [LO, LOX] = K.mk(W / 2, H / 2);
  A.hall = paintHall();
  A.carpet = paintCarpet();
  A.facade = paintFacade();
  A.lane = paintLane();
  A.carpetTop = paintCarpetTop();
  const base = K.paintSky({ w: 2160, h: 900, seed: 71, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.2, y1: 0.8, cover: 0.3, col: '#c9cfdc', lit: '#ffffff', litBottom: 0.75, sx: 700, sy: 70, flat: false } });
  A.clouds = base;
}

// ------------------------------------------------------------------ the prayer (side view, the men face right)
const EARS = [[0.05, -0.9], [0.08, -0.9]], CHEST = [[0.08, -0.62], [0.1, -0.63]], KNEES = [[0.1, -0.3], [0.12, -0.31]];
function prayPose(tk, fold, ruku, tb) {
  let hf = mixP(REST[0], EARS[0], tk), hn = mixP(REST[1], EARS[1], tk);
  hf = mixP(hf, CHEST[0], fold * (1 - tk)); hn = mixP(hn, CHEST[1], fold * (1 - tk));
  hf = mixP(hf, KNEES[0], ruku); hn = mixP(hn, KNEES[1], ruku);
  return K.standPose({ lean: 1.2 * ruku, hands: [hf, hn], headTilt: -0.05 * tk + 0.12 * ruku + 0.05 * fold * (1 - ruku) + breathe(tb) });
}
function sujud(u) { const p = K.prostratePose(K.lerp(0.45, 1, K.ease.inOutSine(K.clamp(u)))); p.neck = 0.25; return p; }
const TK = 28.8, RK = 32.8, RU = 35.0, SJ = 36.0, SU = 38.5;
// pose of a man at time t (o.cap: the prayer stays standing; o.floor: the prayer goes on from the prostration)
function prayAt(t, i, o = {}) {
  const d = 0.03 * ((i * 7) % 5);
  let tp = t;
  if (o.cap != null) tp = Math.min(tp, o.cap);
  if (tp < TK) return K.standPose({ hands: REST, headTilt: 0.04 + breathe(t, i) });
  if (tp < SJ || o.cap != null) {
    const tk = pulse(tp, TK + d, TK + 0.3 + d, TK + 0.5 + d, TK + 0.8 + d), fold = io(tp, TK + 0.5 + d, TK + 0.8 + d) * (1 - io(tp, RK + d, RK + 0.3 + d));
    const ruku = io(tp, RK + d, RK + 0.45 + d) * (1 - io(tp, RU + d, RU + 0.45 + d));
    return prayPose(tk, fold, ruku, t + i);
  }
  if (tp < SU) return sujud(K.prog(tp, SJ + d, SJ + 0.6 + d));
  const up = io(tp, SU + d, SU + 0.5 + d);
  if (up < 0.999) { const p = K.prostratePose(1 - up); p.neck = 0.25 * (1 - up); return p; }
  return K.kneelPose({ lean: 0.04, hands: [[0.11, -0.2], [0.13, -0.19]], headTilt: 0.1 + breathe(t, i) });
}
// the men of the hall at time t (side view)
function hallMen(t, o = {}) {
  const out = [];
  for (const r of [1, 0, -1]) {
    if (r === -1 && t < 24.0) continue;
    for (let i = 0; i < NR[r]; i++) {
      let f = 0, l = i;
      if (r === 0) ({ f, l } = offs(t, i));
      const a = { who: `R${r}_${i}`, X: sideX(r, l, f), Y: sideY(l), sc: sideSc(l), facing: 1, look: lookOf(r, i), r, i };
      a.pose = prayAt(t, i + 3 * r, o);
      // the latecomer of row 0 walks in from the left (at his depth) and stops at the end of the row
      if (r === 0 && i === 5 && t < 8.6) { const X1 = a.X, d = (8.6 - t) * 150; a.X = X1 - d; if (d > 0.5) a.pose = K.walkPose(-d / MH, { lean: 0.05 }); }
      // the two of the next row walk in behind (from the left), the first one a step ahead, then back on the line
      if (r === -1) {
        const arrive = i === 0 ? 25.6 : 26.2, X1 = a.X;
        if (t < arrive) { const d = (arrive - t) * 160; a.X = X1 - d; a.pose = K.walkPose(-d / MH, { lean: 0.05 }); }
        else if (i === 0) { a.X = X1 + 40 * (1 - io(t, 26.4, 27.1)); }
      }
      out.push(a);
    }
  }
  return out;
}

// ------------------------------------------------------------------ the hall (side view)
// the row line for row r on the carpet: through the men's toes, into the depth
const lineX = (r, Y) => r * RDX + 33 + (DXI - 1.5) * (GY + 20 - Y) / DI;
function hall(ctx, cam, t, o = {}) {
  // back wall (and the dark of the ceiling above it)
  ctx.fillStyle = '#3a2616'; ctx.fillRect(0, 0, W, H);
  const S = A.hall, [sx, sy, z] = K.proj(cam, S.X0, S.Y0, 1);
  ctx.drawImage(S.c, sx, sy, S.w * z, S.h * z);
  // carpet + its row lines (gold) running into the depth
  K.drawLayer(ctx, cam, { variants: [A.carpet], p: 1, x0: -1200, y0: FB, tile: true }, 0);
  for (let r = -3; r <= 3; r++) {
    const pA = K.proj(cam, lineX(r, GY + 200), GY + 200, 1), pB = K.proj(cam, lineX(r, FB + 4), FB + 4, 1);
    const band = K.proj(cam, lineX(r, GY + 200) + RDX * 0.62, GY + 200, 1), bandB = K.proj(cam, lineX(r, FB + 4) + RDX * 0.62, FB + 4, 1);
    ctx.fillStyle = K.rgba('#a8423a', 0.35); ctx.beginPath(); ctx.moveTo(pA[0], pA[1]); ctx.lineTo(band[0], band[1]); ctx.lineTo(bandB[0], bandB[1]); ctx.lineTo(pB[0], pB[1]); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = K.rgba('#3a120e', 0.45); ctx.lineWidth = Math.max(1, 3 * z); ctx.beginPath(); ctx.moveTo(pA[0] + 3 * z, pA[1]); ctx.lineTo(pB[0] + 3 * z, pB[1]); ctx.stroke();
    ctx.strokeStyle = K.rgba('#f0cc78', 0.9); ctx.lineWidth = Math.max(1.2, 4 * z); ctx.beginPath(); ctx.moveTo(pA[0], pA[1]); ctx.lineTo(pB[0], pB[1]); ctx.stroke();
  }
  // afternoon light falling from the high windows onto the carpet
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let k = 0; k < 10; k++) {
    const Xw = HALL.x0 + k * 300 + 150, [wx, wy] = K.proj(cam, Xw, FB - 770, 1), [fx, fy] = K.proj(cam, Xw + 300, GY + 150, 1);
    if (Math.max(wx, fx) < -200 || Math.min(wx, fx) > W + 200) continue;
    const a = 0.085 + 0.02 * Math.sin(t * 0.5 + k);
    const g = ctx.createLinearGradient(wx, wy, fx, fy); g.addColorStop(0, `rgba(255,232,180,${a})`); g.addColorStop(1, `rgba(255,220,160,${a * 0.4})`);
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(wx - 26 * z, wy); ctx.lineTo(wx + 26 * z, wy); ctx.lineTo(fx + 90 * z, fy); ctx.lineTo(fx - 70 * z, fy); ctx.closePath(); ctx.fill();
    ctx.globalAlpha = 0.8; ctx.drawImage(K.glowSprite('#ffe2a8'), fx - 120 * z, fy - 30 * z, 240 * z, 60 * z); ctx.globalAlpha = 1;
  }
  ctx.restore();
  // the men (rows at the right run beyond the frame), back to front
  const men = (o.men || []).filter((a) => { const [x, , zz] = K.proj(cam, a.X, a.Y, 1), s = MH * zz * a.sc; return x > -s && x < W + s; });
  men.sort((p, q) => p.Y - q.Y || p.X - q.X);
  const out = {};
  if (o.dofBack) {
    const near = men.filter(o.dofBack), far = men.filter((a) => !o.dofBack(a));
    soft(ctx, 0.42, (c) => { for (const a of far) man(c, cam, a, LIGHT_IN); });
    for (const a of near) { man(ctx, cam, a, LIGHT_IN); out[a.who] = a; }
  } else for (const a of men) { man(ctx, cam, a, LIGHT_IN); out[a.who] = a; }
  K.motes(ctx, t, { n: 40, y0: 300, y1: 1750, col: '#fff0c8', a: 0.32, r: [1.1, 2.8], rise: 5, seed: 41 });
  if (o.column) soft(ctx, 0.4, (c) => column(c, cam, o.column));
  grade(ctx, '#ffe6c8', 0.12);
  return out;
}
// a column close to the lens (out of focus), framing the shot
function column(ctx, cam, X) {
  const [x, , z] = K.proj(cam, X, GY + 300, 1), w = 70 * z;
  const g = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0); g.addColorStop(0, '#9a8466'); g.addColorStop(0.4, '#d8c8a8'); g.addColorStop(1, '#7a6448');
  ctx.fillStyle = g; ctx.fillRect(x - w / 2, -10, w, H + 20);
}

// ------------------------------------------------------------------ outside (the mosque on its lane)
function palm(ctx, cam, t, X, Y, h, ph = 0) {
  const [px, py, z] = K.proj(cam, X, Y, 1), hh = h * z;
  if (px < -400 * z || px > W + 400 * z) return;
  const sway = Math.sin(t * 0.8 + ph) * 0.5 + Math.sin(t * 1.9 + ph) * 0.2;
  const leaf = '#55703e', leafD = K.shade(leaf, -0.25);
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
  ctx.restore();
}
function outside(ctx, cam, t, men) {
  const hz = cam.hy - 40 * cam.z, g = ctx.createLinearGradient(0, hz - 1500, 0, hz + 30);
  g.addColorStop(0, '#4a74b0'); g.addColorStop(0.45, '#93b4d2'); g.addColorStop(0.82, '#efd8b4'); g.addColorStop(1, '#f6d6a4');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const sx = 0.84 * W - cam.x * 0.02, sy = hz - 620; K.glow(ctx, sx, sy, 520, '#ffe0a8', 0.3); K.sun(ctx, sx, sy, 30, 1, { col: '#fff3d6', halo: '#ffe0a8' });
  const c = A.clouds, cw = c.width, drift = -(t * 8 + cam.x * 0.03);
  ctx.save(); ctx.globalAlpha = 0.7; for (let x = ((drift % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(c, x, hz - 1450, cw, c.height); ctx.restore();
  K.drawLayer(ctx, cam, { variants: [A.lane], p: 1, x0: -1200, y0: FB - 4, tile: true }, 0);
  const list = [];
  list.push({ Y: FB - 2, f: () => { const S = A.facade, [x0, y0, z] = K.proj(cam, S.X0, S.Y0, 1); ctx.drawImage(S.c, x0, y0, S.w * z, S.h * z); } });
  list.push({ Y: FB - 1, f: () => { const [dx, dy, z] = K.proj(cam, 0, FB - 120, 1); K.glow(ctx, dx, dy, 150 * z, '#ffc878', 0.3, 'lighter', 1.5); } });
  for (const [X, h, ph] of [[-760, 640, 0], [-1180, 600, 1.3], [1200, 660, 2.1]]) list.push({ Y: FB - 3, f: () => palm(ctx, cam, t, X, FB - 30, h, ph) });
  for (const a of men) list.push({ Y: a.Y, f: () => {
    const [x, y, z] = K.proj(cam, a.X, a.Y, 1), s = MH * z * (a.sc || 1);
    ctx.save(); ctx.globalAlpha = 0.2 * (a.alpha ?? 1); ctx.translate(x, y); ctx.transform(1, 0, 0.9, 0.12, 0, 0); ctx.drawImage(K.glowSprite('#1a0e06'), -s * 0.16, -s, s * 0.32, s); ctx.restore();
    man(ctx, cam, a, LIGHT_OUT);
  } });
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  grade(ctx, '#ffe8cc', 0.14);
  K.motes(ctx, t, { n: 24, y0: 500, y1: 1700, col: '#ffe8bf', a: 0.25, r: [1.2, 3], rise: 8, seed: 93 });
}
// three men walk along the lane and in through the door
function walkers(t) {
  const out = [];
  [[-430, 1.0, 3], [-610, 1.0, 0], [-800, 1.0, 4]].forEach(([X0, t0, li], k) => {
    const v = 150, tDoor = t0 + -X0 / v;
    const a = { who: `W${k}`, X: X0 + (t - t0) * v, Y: GY + 8 - k * 14, facing: 1, look: LX[li], sc: 1 };
    if (t > tDoor) { const u = io(t, tDoor, tDoor + 0.9); a.X = K.lerp(0, 8, u); a.Y = K.lerp(GY + 8 - k * 14, FB + 4, u); a.sc = K.lerp(1, 0.9, u); a.alpha = 1 - K.sstep(0.5, 1, u); }
    a.pose = K.walkPose((t - t0) * v / MH, { lean: 0.05 });
    out.push(a);
  });
  return out;
}

// ------------------------------------------------------------------ from above (the straightening of the row)
function withTop(ctx, c, fn) { ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(c.r || 0); ctx.scale(c.z, c.z); ctx.translate(-c.x, -c.y); fn(ctx); ctx.restore(); }
// a man seen from above, facing up (the front): feet, robe, arms, shoulders, head-cloth (S = body height in px).
// fA/fB: feet (local, in S units); turn: a glance to the side (-1..1)
function manTop(ctx, x, y, S, look, { fA = [-0.055, -0.115], fB = [0.055, -0.115], turn = 0 } = {}) {
  const sw = 0.27 * S, sd = 0.125 * S, hr = 0.058 * S;
  ctx.save(); ctx.translate(x, y);
  ctx.globalAlpha = 0.4; ctx.drawImage(K.glowSprite('#1a0806'), -sw * 0.72 + S * 0.05, -sd * 1.5 + S * 0.03, sw * 1.55, sd * 3.3); ctx.globalAlpha = 1;
  for (const f of [fA, fB]) {
    ctx.fillStyle = K.shade(look.skin, -0.18); ctx.beginPath(); ctx.ellipse(f[0] * S + 1, f[1] * S + 2, 0.027 * S, 0.05 * S, 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = look.skin; ctx.beginPath(); ctx.ellipse(f[0] * S, f[1] * S, 0.024 * S, 0.047 * S, 0, 0, K.TAU); ctx.fill();
  }
  ctx.fillStyle = K.shade(look.robe, -0.2); ctx.beginPath(); ctx.ellipse(0, 0.0, 0.15 * S, 0.1 * S, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.shade(look.robe, -0.1);
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * 0.13 * S, -0.004 * S, 0.034 * S, 0.074 * S, sx * 0.08, 0, K.TAU); ctx.fill(); }
  ctx.fillStyle = K.shade(look.skin, -0.06);
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * 0.136 * S, -0.06 * S, 0.02 * S, 0.026 * S, 0, 0, K.TAU); ctx.fill(); }
  const g = ctx.createLinearGradient(-sw / 2, 0, sw / 2, 0); g.addColorStop(0, K.shade(look.robe, 0.16)); g.addColorStop(0.5, look.robe); g.addColorStop(1, K.shade(look.robe, -0.18));
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, sw / 2, sd / 2, 0, 0, K.TAU); ctx.fill();
  if (look.cloak) { ctx.fillStyle = look.robe2; ctx.beginPath(); ctx.ellipse(0, 0.008 * S, sw / 2 * 1.03, sd / 2 * 1.02, 0, -0.1, Math.PI + 0.1); ctx.fill(); }
  ctx.save(); ctx.translate(0, -0.012 * S); ctx.rotate(turn * 0.55);
  ctx.fillStyle = look.beard; ctx.beginPath(); ctx.ellipse(0, -hr * 0.92, hr * 0.5, hr * 0.38, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = look.skin; ctx.beginPath(); ctx.ellipse(0, -hr * 0.3, hr * 0.9, hr * 0.98, 0, 0, K.TAU); ctx.fill();
  const wc = look.wrap || '#e9e2d0', ws = look.wrapStyle || 'turban';
  if (ws === 'ghutra') {
    ctx.fillStyle = wc; ctx.beginPath(); ctx.moveTo(-hr * 1.0, -hr * 0.4); ctx.quadraticCurveTo(-hr * 1.1, hr * 1.6, -hr * 0.2, hr * 2.0); ctx.lineTo(hr * 0.2, hr * 2.0); ctx.quadraticCurveTo(hr * 1.1, hr * 1.6, hr * 1.0, -hr * 0.4); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.ellipse(0, -hr * 0.2, hr * 1.0, hr * 0.98, 0, 0, K.TAU); ctx.fill();
    ctx.strokeStyle = K.rgba('#000000', 0.12); ctx.lineWidth = hr * 0.08; ctx.beginPath(); ctx.moveTo(-hr * 0.6, hr * 0.6); ctx.quadraticCurveTo(0, hr * 1.2, hr * 0.6, hr * 0.6); ctx.stroke();
  } else if (ws === 'cap') {
    ctx.fillStyle = wc; ctx.beginPath(); ctx.ellipse(0, -hr * 0.18, hr * 0.78, hr * 0.8, 0, 0, K.TAU); ctx.fill();
  } else {
    ctx.fillStyle = wc; ctx.beginPath(); ctx.ellipse(0, -hr * 0.2, hr * 1.04, hr * 1.04, 0, 0, K.TAU); ctx.fill();
    ctx.strokeStyle = K.rgba('#000000', 0.13); ctx.lineWidth = hr * 0.09;
    for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(0, -hr * 0.2, hr * (0.35 + 0.22 * k), -2.4 + k * 0.6, 0.6 + k * 0.6); ctx.stroke(); }
  }
  ctx.restore();
  ctx.restore();
}
// one man from above at time t: his place (row r, place l, forward offset f) and his feet while he steps
function topMan(ctx, t, r, i) {
  const S = TOP.S, look = lookOf(r, i);
  const pos = (tt) => { const o = r === 0 ? offs(tt, i) : { f: 0, l: i }; return [TOP.X0 + o.l * TOP.SW, TOP.Y0 - r * TOP.RS - o.f * (S / MH)]; };
  const p = pos(t), pa = pos(t - 0.16), pb = pos(t + 0.16);
  const fA = [-0.055 + (pa[0] - p[0]) / S, -0.115 + (pa[1] - p[1]) / S], fB = [0.055 + (pb[0] - p[0]) / S, -0.115 + (pb[1] - p[1]) / S];
  const glance = r === 0 ? (i % 2 ? 1 : -1) * pulse(t, 11.3 + 0.1 * i, 11.6 + 0.1 * i, 12.0 + 0.1 * i, 12.35 + 0.1 * i) + 0.6 * (i === 2 ? -1 : 1) * pulse(t, 15.0, 15.3, 15.8, 16.1) : 0;
  manTop(ctx, p[0], p[1], S, look, { fA, fB, turn: glance });
}
function topSet(ctx, t, c) {
  withTop(ctx, c, (x) => {
    x.drawImage(A.carpetTop, -310, -400);
    for (const r of [2, 1, 0]) for (let i = 0; i < 6; i++) topMan(x, t, r, i);
  });
  // the afternoon light from the windows at the left, across the carpet
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (const [x0, w0] of [[-200, 260], [420, 200]]) {
    const g = ctx.createLinearGradient(0, 0, W, 0); g.addColorStop(0, 'rgba(255,226,170,0.16)'); g.addColorStop(1, 'rgba(255,226,170,0.04)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x0, -20); ctx.lineTo(x0 + w0, -20); ctx.lineTo(x0 + w0 + 900, H + 20); ctx.lineTo(x0 + 900, H + 20); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  grade(ctx, '#ffe6c8', 0.12);
  K.motes(ctx, t, { n: 36, y0: 200, y1: 1800, col: '#fff0c8', a: 0.3, r: [1.2, 3], rise: 5, seed: 57 });
}

// ------------------------------------------------------------------ the shots
const TOPC = [W / 2, 400];
// cover: the last row standing straight, shoulder to shoulder, in the shafts of afternoon light
function S0(ctx, t) {
  const ts = 27.4 + 0.02 * t;
  const cam = cl(40 + 4 * t, 1.5 + 0.01 * t, 1790);
  hall(ctx, cam, ts, { men: hallMen(ts).filter((a) => a.r >= 0) });
}
// outside: the mosque; men walk in (the narrator line)
function S1(ctx, t) {
  const u = io(t, 0.6, 6.0);
  const cam = cl(K.lerp(120, -60, u), K.lerp(0.78, 1.0, u), K.lerp(1860, 1770, u));
  outside(ctx, cam, t, walkers(t));
}
// inside: the uneven last row; a latecomer comes to its end
function S2(ctx, t) {
  const cam = cl(kf(t, [[5.2, -40], [11.4, 40]]), kf(t, [[5.2, 1.08], [11.4, 1.24]]), kf(t, [[5.2, 1800], [11.4, 1820]]));
  hall(ctx, cam, t, { men: hallMen(t), column: -430 });
}
// from above: the row straightened; then down onto the feet on the line
function S3(ctx, t) {
  const z = K.lerp(1.0, 1.75, io(t, 15.6, 19.2)), cy = K.lerp(880, toesY(0) + 20, io(t, 15.6, 19.2));
  topSet(ctx, t, { x: K.lerp(540, 560, io(t, 11.0, 19.2)), y: cy, z, r: K.lerp(0.02, -0.03, io(t, 11.0, 19.2)) });
  ANCH.c1 = TOPC;
}
// low along the row: the toes on the gold line, one after another
function S4a(ctx, t) {
  const u = io(t, 18.8, 22.2);
  const cam = cl(K.lerp(-10, 80, u), K.lerp(3.0, 2.7, u), K.lerp(1500, 1700, u), K.lerp(GY + 20, GY - 120, u));
  hall(ctx, cam, t, { men: hallMen(t).filter((a) => a.r >= 0) });
  ANCH.c2 = TOPC;
}
// the heads in one line (the camera rises along the row)
function S4b(ctx, t) {
  const u = io(t, 21.8, 24.4);
  const cam = cl(K.lerp(60, 110, u), K.lerp(1.9, 1.7, u), K.lerp(1500, 1650, u));
  hall(ctx, cam, t, { men: hallMen(t).filter((a) => a.r >= 0), dofBack: (a) => a.r === 0 });
  ANCH.c2 = TOPC;
}
// two more men come and stand behind: the next row, on its own line
function S5(ctx, t) {
  const cam = cl(kf(t, [[23.6, -120], [28.4, -60]]), kf(t, [[23.6, 1.2], [28.4, 1.3]]), 1800);
  hall(ctx, cam, t, { men: hallMen(t), column: -470 });
}
// the prayer: the opening takbir together, standing
function S6a(ctx, t) {
  const cam = cl(kf(t, [[27.8, -40], [33.0, -10]]), kf(t, [[27.8, 1.62], [33.0, 1.74]]), 1770);
  hall(ctx, cam, t, { men: hallMen(t) });
  ANCH.c3 = TOPC;
}
// bowing as one (wide, the camera draws back)
function S6b(ctx, t) {
  const cam = cl(kf(t, [[32.6, -20], [36.4, -60]]), kf(t, [[32.6, 1.3], [36.4, 1.12]]), 1760);
  hall(ctx, cam, t, { men: hallMen(t, { cap: SJ - 0.02 }) });
  ANCH.c3 = TOPC;
}
// prostrating as one; then sitting (the hadith page comes over it)
function S6c(ctx, t) {
  const u = io(t, 35.8, 53.5);
  const cam = cl(K.lerp(-40, 10, u), K.lerp(1.5, 1.08, u), K.lerp(1700, 1760, u));
  hall(ctx, cam, Math.max(t, SJ), { men: hallMen(Math.max(t, SJ)) });
}
const SHOTS = [[0, S0, 0], [1.0, S1, 0.9], [5.6, S2, 0.8], [11.0, S3, 0.5], [19.0, S4a, 0.5], [22.0, S4b, 0.5], [24.0, S5, 0.6], [28.0, S6a, 0.5], [32.6, S6b, 0.5], [36.2, S6c, 0.4]];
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
  hookRegion: { top: 230, bottom: 860 }, hookBias: 0.06,
  endRegion: { top: 220, bottom: 1130 }, endBias: 0.2,
  scrim: 0.38, vignette: 0.45, grain: 0.045,
};
