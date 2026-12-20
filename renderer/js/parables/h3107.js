// h3107 «إذا قلت لصاحبك: أنصت، يوم الجمعة، والإمام يخطب، فقد لغوت» (Abu Hurayrah, al-Bukhari & Muslim) : STORY EPISODE
// for a SAYING. The film shows an ordinary Friday in a small town mosque, built only from the hadith and its HadeethEnc
// explanation (no named people, no claim of a historical event): «من الآداب الواجبة لمن حضر خطبة الجمعة: الإنصات للخطيب؛
// ليتدبر المواعظ، وأن من تكلم -ولو بأقل شيء- والإمام يخطب، فقال لغيره: "اسكت" و"استمع"، فقد فاته فضل صلاة الجمعة».
//   0 cover   inside: the men sit in rows listening, all turned to the front; in front, A (white robe, teal cloak) and,
//             one row ahead of him, B (ochre robe, red head-cloth)
//   1 hook    outside, Friday noon: the mosque on its lane; men walk in through the arched door (A and B among them)
//   2 (the narrator line) inside: the rows already seated; B comes and sits in his row, A sits behind him at the end of
//             the last row
//   3 «إذا قلت لصاحبك:» two-shot: B is restless (fixes his head-cloth, leans back, looks about); A sees it
//   4 «أنصت،» close: A leans forward and his hand goes out towards B's shoulder... and stops in the air
//   5 «يوم الجمعة،» the camera draws back and up: the whole hall full of seated rows, every head turned to the front
//   6 «والإمام يخطب،» low along the rows: the heads in one line, listening (nothing of the sermon is seen or heard)
//   7 «فقد لغوت» A draws his hand back without a word, sits straight and listens; B, on his own, settles and listens
//   8 the hall listening; (cut) the rows stand for the prayer; the takbir together; the prayer goes on under the hadith
//     page, the source and the brand.
// The front of the hall, the minbar and whoever gives the sermon or leads the prayer are NEVER in the picture: the rows
// face the right edge and every shot stops before the front (the rows ahead run on beyond the right edge).
// Never the Prophet ﷺ in any form: his words are captions only. Faceless adult men only; no women, no children. Nothing
// for Allah. No text here: every string comes from render_data.
const MH = 360, GY = 300, FB = 0, FBO = 236, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX, LO, LOX, FZ, FZX;
const ANCH = {}, A = {};

// ------------------------------------------------------------------ the men
// A: the one who keeps quiet (white robe, teal cloak, white turban); B: his companion one row ahead (ochre robe, red
// head-cloth). Everyone else in plain whites, creams, greys.
const LA = { skin: '#c49a78', beard: '#2c2018', robe: '#f2ede2', robe2: '#2f6e6a', cloak: true, wrap: '#ffffff', wrapStyle: 'turban', trousers: '#5a6460' };
const LB = { skin: '#b4865f', beard: '#5a3e2a', robe: '#b98a44', wrap: '#c8463c', wrapStyle: 'ghutra', trousers: '#5a4630' };
const LX = [
  { skin: '#c09272', beard: '#5a4a3a', robe: '#c8bca4', robe2: '#7a6a4a', cloak: true, wrap: '#f2ece0', wrapStyle: 'ghutra', trousers: '#5a4a3c' },
  { skin: '#bd9070', beard: '#8a8378', robe: '#e6dcc6', wrap: '#ffffff', wrapStyle: 'turban', trousers: '#6b5a48' },
  { skin: '#b88a66', beard: '#1e1612', robe: '#d6c49a', wrap: '#e4dccb', wrapStyle: 'cap', trousers: '#4a4a40' },
  { skin: '#c49a78', beard: '#4a3a2e', robe: '#a9b2bc', wrap: '#efe8da', wrapStyle: 'turban', trousers: '#5a4a3c' },
  { skin: '#b0805a', beard: '#2c241e', robe: '#ece4d2', robe2: '#8a6a52', cloak: true, wrap: '#ddd6c6', wrapStyle: 'ghutra', trousers: '#54463a' },
  { skin: '#c09272', beard: '#6e6258', robe: '#efe9dc', wrap: '#f3ecde', wrapStyle: 'turban', trousers: '#5a4a3c' },
  { skin: '#b98d68', beard: '#241a12', robe: '#9a9486', wrap: '#ece2cc', wrapStyle: 'cap', trousers: '#4e4032' },
  { skin: '#c49a78', beard: '#3a2a1e', robe: '#e0d6c0', wrap: '#f6f0e2', wrapStyle: 'ghutra', trousers: '#6a5a48' },
];
const lookOf = (r, l) => (r === 0 && l === 0 ? LA : r === 1 && l === 0 ? LB : LX[(((l * 3 + (r + 3) * 5) % LX.length) + LX.length) % LX.length]);
// side view: rows face right (+X); row r sits RDX further right; place l of a row is DI deeper and DXI further right.
// A sits at row 0 place 0 (nearest the lens), B at row 1 place 0 (just ahead of him).
const RDX = 195, DI = 60, DXI = 34, NR = 6, NROWS = 8;
const sideX = (r, l) => r * RDX + DXI * l;
const sideY = (l) => GY + 20 - DI * l;
const sideSc = (l) => 1 - 0.035 * l;
// the clock of the story
const T = { bIn: 10.6, aIn: 11.5, RISE: 36.4, TK: 37.0, RK: 40.8, RU: 42.9, SJ: 43.9, SU: 46.3 };
const V = 185;   // walking speed (px/s)

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const REST = [[-0.02, -0.5], [0.02, -0.49]];
const KNEE = [[0.17, -0.17], [0.19, -0.16]];
const breathe = (t, ph = 0) => 0.006 * Math.sin(t * 1.9 + ph);
const cm = (X, z, hy) => ({ x: X, y: 0, z, hy, cx: W / 2 });
const cl = (X, z, sy, Y = GY) => cm(X, z, sy - Y * z);
const LIGHT_IN = { dir: -1, rim: '#ffe2b0', rimA: 0.5, key: '#fff0d8', keyA: 0.12, amb: '#3a2616', ambA: 0.08, shadow: '#24182a', tex: 0.12 };
const LIGHT_OUT = { dir: -1, rim: '#fff0d0', rimA: 0.5, key: '#fff6e2', keyA: 0.22, amb: '#fff0dc', ambA: 0.04, shadow: '#24182a', tex: 0.12 };
function man(ctx, cam, a, L) {
  const [x, y, z] = K.proj(cam, a.X, a.Y, 1), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  a.sx = x; a.sy = y; a.s = s;
  if (x < -s || x > W + s || al <= 0.01) return a;
  if (a.pose2 && a.mix > 0) {
    if (a.mix < 1) K.figure(ctx, x, y, s, a.facing, a.pose, a.look, L, { shadowA: 0.36 * al * (1 - a.mix), alpha: al * (1 - a.mix) });
    K.figure(ctx, x, y, s, a.facing, a.pose2, a.look, L, { shadowA: 0.36 * al * a.mix, alpha: al * a.mix });
  } else K.figure(ctx, x, y, s, a.facing, a.pose, a.look, L, { shadowA: 0.36 * al, alpha: al });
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
  return { c, X0: FAC.x0 - pad, Y0: FBO - h, w: w + 2 * pad, h: h + 6 };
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

function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H); [LO, LOX] = K.mk(W / 2, H / 2); [FZ, FZX] = K.mk(W, H);
  A.hall = paintHall();
  A.carpet = paintCarpet();
  A.facade = paintFacade();
  A.lane = paintLane();
  A.clouds = K.paintSky({ w: 2160, h: 900, seed: 77, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.25, y1: 0.75, cover: 0.24, col: '#d4dcea', lit: '#ffffff', litBottom: 0.75, sx: 700, sy: 70, flat: false } });
}

// ------------------------------------------------------------------ poses
function listen(t, ph, o = {}) { return K.sitPose({ lean: 0.05 + (o.lean || 0), hands: o.hands || KNEE, headTilt: 0.06 + breathe(t, ph) + (o.head || 0) }); }
// stand -> kneel -> sit (u 0..1) and back: a short cross-dissolve between the poses
function sitDown(u, sit) {
  if (u <= 0) return { pose: K.standPose({ lean: 0.04 }) };
  if (u >= 1) return { pose: sit };
  if (u < 0.5) return { pose: K.standPose({ lean: 0.14 }), pose2: K.kneelPose({ lean: 0.18 }), mix: K.smooth(u * 2) };
  return { pose: K.kneelPose({ lean: 0.18 }), pose2: sit, mix: K.smooth(u * 2 - 1) };
}
// the prayer (side view, facing right): takbir, standing, bowing, prostration, sitting
const EARS = [[0.05, -0.9], [0.08, -0.9]], CHEST = [[0.08, -0.62], [0.1, -0.63]], KNEES = [[0.1, -0.3], [0.12, -0.31]];
function prayPose(tk, fold, ruku, tb) {
  let hf = mixP(REST[0], EARS[0], tk), hn = mixP(REST[1], EARS[1], tk);
  hf = mixP(hf, CHEST[0], fold * (1 - tk)); hn = mixP(hn, CHEST[1], fold * (1 - tk));
  hf = mixP(hf, KNEES[0], ruku); hn = mixP(hn, KNEES[1], ruku);
  return K.standPose({ lean: 1.2 * ruku, hands: [hf, hn], headTilt: -0.05 * tk + 0.12 * ruku + 0.05 * fold * (1 - ruku) + breathe(tb) });
}
function sujud(u) { const p = K.prostratePose(K.lerp(0.45, 1, K.ease.inOutSine(K.clamp(u)))); p.neck = 0.25; return p; }
function prayAt(t, i) {
  const d = 0.03 * ((i * 7) % 5), { TK, RK, RU, SJ, SU } = T;
  if (t < TK) return K.standPose({ hands: REST, headTilt: 0.05 + breathe(t, i) });
  if (t < SJ) {
    const tk = pulse(t, TK + d, TK + 0.3 + d, TK + 0.5 + d, TK + 0.8 + d), fold = io(t, TK + 0.5 + d, TK + 0.8 + d) * (1 - io(t, RK + d, RK + 0.3 + d));
    const ruku = io(t, RK + d, RK + 0.45 + d) * (1 - io(t, RU + d, RU + 0.45 + d));
    return prayPose(tk, fold, ruku, t + i);
  }
  if (t < SU) return sujud(K.prog(t, SJ + d, SJ + 0.6 + d));
  const up = io(t, SU + d, SU + 0.5 + d);
  if (up < 0.999) { const p = K.prostratePose(1 - up); p.neck = 0.25 * (1 - up); return p; }
  return K.kneelPose({ lean: 0.04, hands: [[0.11, -0.2], [0.13, -0.19]], headTilt: 0.1 + breathe(t, i) });
}
// A reaches towards B (17.3 - 18.3), holds his hand in the air, draws it back (28.6 - 29.7)
const reachA = (t) => io(t, 17.3, 18.3) * (1 - io(t, 28.6, 29.7));
// B is restless from 13.2 until he settles (29.6 - 30.4)
const restB = (t) => io(t, 13.0, 13.4) * (1 - io(t, 29.6, 30.4));
function stateA(t) {
  const X1 = sideX(0, 0), ph = 0.4, i = 0;
  if (t < T.aIn) { const d = (T.aIn - t) * V; return { X: X1 - d, pose: K.walkPose(-d / MH, { lean: 0.05 }) }; }
  if (t < T.aIn + 0.7) return sitDown(io(t, T.aIn, T.aIn + 0.7), listen(t, ph));
  if (t >= T.RISE) return { pose: prayAt(t, i) };
  const notice = io(t, 14.1, 14.6), reach = reachA(t), calm = io(t, 29.7, 30.6);
  const lean = 0.05 + 0.04 * notice * (1 - calm) + 0.26 * reach - 0.02 * calm;
  const head = -0.05 * notice * (1 - calm) - 0.03 * reach + 0.06 * calm;
  const hold = io(t, 18.0, 18.4) * (1 - io(t, 28.5, 28.8)), tr = [0.004 * Math.sin(t * 7.3) * hold, 0.003 * Math.sin(t * 5.1 + 1) * hold];
  return { pose: listen(t, ph, { lean: lean - 0.05, head, hands: [KNEE[0], mixP(KNEE[1], [0.44 + tr[0], -0.4 + tr[1]], reach)] }) };
}
function stateB(t) {
  const X1 = sideX(1, 0), ph = 2.2, i = 7;
  if (t < T.bIn) { const d = (T.bIn - t) * V; return { X: X1 - d, pose: K.walkPose(-d / MH, { lean: 0.05 }) }; }
  if (t < T.bIn + 0.7) return sitDown(io(t, T.bIn, T.bIn + 0.7), listen(t, ph));
  if (t >= T.RISE) return { pose: prayAt(t, i) };
  const r = restB(t);
  // he fixes his head-cloth; leans back and looks up and about; fiddles with the hem of his robe; looks about again
  const fix = pulse(t, 13.3, 13.75, 14.25, 14.6), back = pulse(t, 14.6, 15.1, 15.7, 16.1), hem = pulse(t, 15.9, 16.2, 17.0, 17.3) + pulse(t, 24.6, 24.9, 26.0, 26.3);
  const about = r * (1 - back) * (0.07 * Math.sin(t * 1.6 + 0.5) + 0.04 * Math.sin(t * 3.1));
  let hn = mixP(KNEE[1], [0.02, -0.585], fix);
  hn = mixP(hn, [0.12 + 0.025 * Math.sin(t * 8), -0.1 + 0.01 * Math.sin(t * 11)], hem);
  return { pose: listen(t, ph, { lean: -0.1 * back + 0.02 * r * Math.sin(t * 0.9), head: -0.15 * back - about - 0.02 * fix, hands: [KNEE[0], hn] }) };
}
// everyone in the hall at time t (side view)
function hallMen(t) {
  const out = [];
  for (let r = NROWS - 1; r >= 0; r--) for (let l = 0; l < NR; l++) {
    const i = r * NR + l, ph = r * 1.7 + l * 0.9;
    const a = { who: `R${r}_${l}`, X: sideX(r, l), Y: sideY(l), sc: sideSc(l), facing: 1, look: lookOf(r, l), r, l };
    if (r === 0 && l === 0) Object.assign(a, stateA(t));
    else if (r === 1 && l === 0) Object.assign(a, stateB(t));
    else {
      a.pose = t < T.RISE ? listen(t, ph, { head: 0.02 * ((i * 5) % 3) }) : prayAt(t, i);
    }
    out.push(a);
  }
  return out;
}

// ------------------------------------------------------------------ the hall (side view)
// the row line of row r on the carpet, just in front of the seated men's knees, running into the depth
const lineX = (r, Y) => r * RDX + 0.36 * MH + DXI * (GY + 20 - Y) / DI;
function hall(ctx, cam, t, o = {}) {
  ctx.fillStyle = '#3a2616'; ctx.fillRect(0, 0, W, H);
  const S = A.hall, [sx, sy, z] = K.proj(cam, S.X0, S.Y0, 1);
  ctx.drawImage(S.c, sx, sy, S.w * z, S.h * z);
  K.drawLayer(ctx, cam, { variants: [A.carpet], p: 1, x0: -1200, y0: FB, tile: true }, 0);
  for (let r = -2; r <= NROWS; r++) {
    const pA = K.proj(cam, lineX(r, GY + 260), GY + 260, 1), pB = K.proj(cam, lineX(r, FB + 4), FB + 4, 1);
    const band = K.proj(cam, lineX(r, GY + 260) + RDX * 0.45, GY + 260, 1), bandB = K.proj(cam, lineX(r, FB + 4) + RDX * 0.45, FB + 4, 1);
    ctx.fillStyle = K.rgba('#a8423a', 0.32); ctx.beginPath(); ctx.moveTo(pA[0], pA[1]); ctx.lineTo(band[0], band[1]); ctx.lineTo(bandB[0], bandB[1]); ctx.lineTo(pB[0], pB[1]); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = K.rgba('#3a120e', 0.45); ctx.lineWidth = Math.max(1, 3 * z); ctx.beginPath(); ctx.moveTo(pA[0] + 3 * z, pA[1]); ctx.lineTo(pB[0] + 3 * z, pB[1]); ctx.stroke();
    ctx.strokeStyle = K.rgba('#f0cc78', 0.85); ctx.lineWidth = Math.max(1.2, 4 * z); ctx.beginPath(); ctx.moveTo(pA[0], pA[1]); ctx.lineTo(pB[0], pB[1]); ctx.stroke();
  }
  // midday light falling from the high windows onto the carpet (it shifts slowly with the hour)
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const drift = 18 * Math.sin(t * 0.12);
  for (let k = 0; k < 10; k++) {
    const Xw = HALL.x0 + k * 300 + 150, [wx, wy] = K.proj(cam, Xw, FB - 770, 1), [fx, fy] = K.proj(cam, Xw + 230 + drift, GY + 150, 1);
    if (Math.max(wx, fx) < -200 || Math.min(wx, fx) > W + 200) continue;
    const a = 0.085 + 0.025 * Math.sin(t * 0.6 + k);
    const g = ctx.createLinearGradient(wx, wy, fx, fy); g.addColorStop(0, `rgba(255,236,190,${a})`); g.addColorStop(1, `rgba(255,224,170,${a * 0.4})`);
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(wx - 26 * z, wy); ctx.lineTo(wx + 26 * z, wy); ctx.lineTo(fx + 90 * z, fy); ctx.lineTo(fx - 70 * z, fy); ctx.closePath(); ctx.fill();
    ctx.globalAlpha = 0.8; ctx.drawImage(K.glowSprite('#ffe2a8'), fx - 120 * z, fy - 30 * z, 240 * z, 60 * z); ctx.globalAlpha = 1;
  }
  ctx.restore();
  const men = (o.men || []).filter((a) => { const [x, , zz] = K.proj(cam, a.X, a.Y, 1), s = MH * zz * a.sc; return x > -s && x < W + s; });
  men.sort((p, q) => p.Y - q.Y || p.X - q.X);
  if (o.sharp) {
    const near = men.filter(o.sharp), far = men.filter((a) => !o.sharp(a));
    FZX.setTransform(1, 0, 0, 1, 0, 0); FZX.globalAlpha = 1; FZX.globalCompositeOperation = 'source-over'; FZX.clearRect(0, 0, W, H);
    for (const a of far) man(FZX, cam, a, LIGHT_IN);
    ctx.save(); ctx.filter = `blur(${(o.blur ?? 5).toFixed(1)}px)`; ctx.drawImage(FZ, 0, 0); ctx.restore();
    for (const a of near) man(ctx, cam, a, LIGHT_IN);
  } else for (const a of men) man(ctx, cam, a, LIGHT_IN);
  K.motes(ctx, t, { n: 40, y0: 300, y1: 1750, col: '#fff0c8', a: 0.32, r: [1.1, 2.8], rise: 5, seed: 41 });
  if (o.column != null) soft(ctx, 0.4, (c) => column(c, cam, o.column));
  grade(ctx, '#ffe6c8', 0.12);
}
function column(ctx, cam, X) {
  const [x, , z] = K.proj(cam, X, GY + 300, 1), w = 70 * z;
  const g = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0); g.addColorStop(0, '#9a8466'); g.addColorStop(0.4, '#d8c8a8'); g.addColorStop(1, '#7a6448');
  ctx.fillStyle = g; ctx.fillRect(x - w / 2, -10, w, H + 20);
}

// ------------------------------------------------------------------ outside (Friday noon: the mosque on its lane)
function outside(ctx, cam, t, men) {
  const hz = cam.hy - 40 * cam.z, g = ctx.createLinearGradient(0, hz - 1500, 0, hz + 30);
  g.addColorStop(0, '#3a6cb2'); g.addColorStop(0.5, '#7eaedb'); g.addColorStop(0.85, '#d9e6ee'); g.addColorStop(1, '#efe6d2');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // the sun stands high (above the frame): its glow at the top
  K.glow(ctx, 0.78 * W - cam.x * 0.02, -60, 700, '#fff4d8', 0.35);
  const c = A.clouds, cw = c.width, dr = -(t * 9 + cam.x * 0.03);
  ctx.save(); ctx.globalAlpha = 0.75; for (let x = ((dr % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(c, x, hz - 1480, cw, c.height); ctx.restore();
  K.drawLayer(ctx, cam, { variants: [A.lane], p: 1, x0: -1200, y0: FBO - 4, tile: true }, 0);
  const list = [];
  list.push({ Y: FBO - 2, f: () => { const S = A.facade, [x0, y0, z] = K.proj(cam, S.X0, S.Y0, 1); ctx.drawImage(S.c, x0, y0, S.w * z, S.h * z); } });
  list.push({ Y: FBO - 1, f: () => { const [dx, dy, z] = K.proj(cam, 0, FBO - 120, 1); K.glow(ctx, dx, dy, 150 * z, '#ffc878', 0.25, 'lighter', 1.5); } });
  for (const [X, h, ph] of [[-760, 640, 0], [-1180, 600, 1.3], [1200, 660, 2.1]]) list.push({ Y: FBO - 3, f: () => palm(ctx, cam, t, X, FBO - 30, h, ph) });
  for (const a of men) list.push({ Y: a.Y, f: () => {
    const [x, y, z] = K.proj(cam, a.X, a.Y, 1), s = MH * z * (a.sc || 1);
    // a short midday shadow under the feet
    ctx.save(); ctx.globalAlpha = 0.3 * (a.alpha ?? 1); ctx.drawImage(K.glowSprite('#1a0e06'), x - s * 0.2, y - s * 0.03, s * 0.4, s * 0.07); ctx.restore();
    man(ctx, cam, a, LIGHT_OUT);
  } });
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  grade(ctx, '#fff2e0', 0.08);
  K.motes(ctx, t, { n: 20, y0: 500, y1: 1700, col: '#fff6e0', a: 0.22, r: [1.2, 3], rise: 8, seed: 93 });
}
// five men walk along the lane and in through the door: B (second) goes in first, A (fourth) follows
function walkers(t) {
  return [[-380, LX[1], 70], [-560, LB, 92], [-690, LX[3], 62], [-860, LA, 100], [-1020, LX[5], 76]].map(([X0, look, dy], k) => {
    const v = 150, t0 = 1.0, tDoor = t0 + -X0 / v, Y0 = FBO + dy;
    const a = { who: `W${k}`, X: X0 + (t - t0) * v, Y: Y0, facing: 1, look, sc: 1 };
    if (t > tDoor) { const u = io(t, tDoor, tDoor + 0.9); a.X = K.lerp(0, 8, u); a.Y = K.lerp(Y0, FBO + 4, u); a.sc = K.lerp(1, 0.9, u); a.alpha = 1 - K.sstep(0.5, 1, u); }
    a.pose = K.walkPose((t - t0) * v / MH, { lean: 0.05 });
    return a;
  });
}

// ------------------------------------------------------------------ the shots
const TOPC = [W / 2, 400];
const isAB = (a) => a.r <= 1 && a.l === 0;
// cover: the men sit in rows listening; A in front, B one row ahead of him
function S0(ctx, t) {
  const ts = 33.0 + 0.3 * t;
  hall(ctx, cl(104 + 5 * t, 2.2 + 0.012 * t, 1890), ts, { men: hallMen(ts), sharp: isAB, blur: 4 });
}
// outside, Friday noon: men walk in through the arched door (A and B among them)
function S1(ctx, t) {
  const u = io(t, 0.6, 6.4);
  outside(ctx, cl(K.lerp(120, -40, u), K.lerp(0.78, 0.98, u), K.lerp(1860, 1780, u)), t, walkers(t));
}
// inside: the rows already seated; B sits in his row, A behind him at the end of the last row
function S2(ctx, t) {
  const cam = cl(kf(t, [[6.2, -80], [12.8, 110]]), kf(t, [[6.2, 1.0], [12.8, 1.32]]), kf(t, [[6.2, 1800], [12.8, 1800]]));
  hall(ctx, cam, t, { men: hallMen(t), column: -470 });
}
// «إذا قلت لصاحبك:» two-shot: B restless, A sees it
function S3(ctx, t) {
  const cam = cl(kf(t, [[12.8, 108], [16.8, 122]]), kf(t, [[12.8, 2.2], [16.8, 2.38]]), kf(t, [[12.8, 1860], [16.8, 1850]]));
  hall(ctx, cam, t, { men: hallMen(t), sharp: isAB });
  ANCH.c1 = TOPC;
}
// «أنصت،» close: A leans forward; his hand goes out towards B's shoulder and stops in the air
function S4(ctx, t) {
  const cam = cl(kf(t, [[16.4, 120], [20.4, 112]]), kf(t, [[16.4, 3.0], [20.4, 3.25]]), kf(t, [[16.4, 1640], [20.4, 1660]]));
  hall(ctx, cam, t, { men: hallMen(t), sharp: isAB, blur: 7 });
  ANCH.c2 = TOPC;
}
// «يوم الجمعة،» the camera draws back and up: the whole hall full of seated rows, all turned to the front
function S5(ctx, t) {
  const u = io(t, 20.0, 24.2);
  const cam = cl(K.lerp(130, 560, u), Math.exp(K.lerp(Math.log(2.1), Math.log(0.72), u)), K.lerp(1830, 1700, u));
  hall(ctx, cam, t, { men: hallMen(t), sharp: u < 0.35 ? isAB : null });
  ANCH.c3 = TOPC;
}
// «والإمام يخطب،» low along the rows: the heads in one line, listening
function S6(ctx, t) {
  const cam = cl(kf(t, [[23.8, 330], [28.2, 470]]), kf(t, [[23.8, 2.3], [28.2, 2.15]]), kf(t, [[23.8, 1700], [28.2, 1740]]));
  hall(ctx, cam, t, { men: hallMen(t), sharp: (a) => a.r === 1 });
  ANCH.c4 = TOPC;
}
// «فقد لغوت» A draws his hand back and listens; B settles
function S7(ctx, t) {
  const cam = cl(kf(t, [[27.8, 112], [32.4, 100]]), kf(t, [[27.8, 2.3], [32.4, 2.5]]), kf(t, [[27.8, 1840], [32.4, 1820]]));
  hall(ctx, cam, t, { men: hallMen(t), sharp: isAB });
  ANCH.c5 = TOPC;
}
// the hall listening, still (time passes: the light moves)
function S8(ctx, t) {
  const cam = cl(kf(t, [[31.8, 150], [36.6, 250]]), kf(t, [[31.8, 1.78], [36.6, 1.56]]), 1880);
  hall(ctx, cam, t, { men: hallMen(t), column: -440 });
}
// (cut) the rows stand for the prayer; the takbir; the prayer goes on (the hadith page comes over it)
function S9(ctx, t) {
  const u = io(t, 36.4, 52.0);
  hall(ctx, cl(K.lerp(110, 200, u), K.lerp(1.55, 1.04, u), K.lerp(1760, 1790, u)), t, { men: hallMen(t) });
}
const SHOTS = [[0, S0, 0], [1.0, S1, 0.9], [6.2, S2, 0.8], [12.8, S3, 0.5], [16.6, S4, 0.5], [20.2, S5, 0.4], [24.0, S6, 0.6], [28.0, S7, 0.5], [32.2, S8, 0.8], [36.4, S9, 0]];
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
  style: 'story_friday', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 860 }, hookBias: 0.06,
  endRegion: { top: 220, bottom: 1130 }, endBias: 0.2,
  scrim: 0.46, vignette: 0.45, grain: 0.045,
};
