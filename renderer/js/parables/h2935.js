// h2935 «إذا أكل أحدكم طعاما فلا يمسح يده حتى يلعقها أو يلعقها» (Ibn ‘Abbas, al-Bukhari & Muslim) : STORY EPISODE for a
// SAYING. The film shows one evening meal shared by four men in a plain house, built only from the hadith and its
// HadeethEnc explanation (no named people, no claim of a historical event): «أمر النبي ﷺ من أكل طعاما ألا يمسح يده أو
// يغسلها حتى يلعقها أو يلعقها … لا يدري في أي طعامه البركة … فلعل البركة فيما علق بها من الطعام».
//   0 cover   lamplight: four men around one platter on the floor; in front, A (indigo robe, cream head-cloth) holds up
//             his right hand and looks at his fingers
//   1 hook    dusk: the house on its lane, its door and window lit; two guests (A and B) walk in
//   2 (the narrator line) inside: the guests sit; the host (cream robe, brown cloak, white beard) brings the big platter
//             in from the right, kneels and sets it down on the floor-cloth, sits, and with his open hand invites them
//   3 «إذا أكل أحدكم طعاما» from above: the platter; right hands come in from all four sides and take from the food
//   4 the men eat (side view); the food goes down
//   5 «فلا يمسح يده» close: the folded hand-cloth by the basin; A's hand, food still on his fingers, comes to it ... and
//             stops above it
//   6 «حتى يلعقها،» A raises his hand and cleans his fingers one by one (his hand to his face; nothing is shown close)
//   7 close: his fingers, clean now, in the lamplight
//   8 «أو يلعقها» wide: each man sees to his own fingers
//   9 then A pours water over his hand into the basin (close: the water on his fingers) and dries his hands on the cloth
//  10 from above: the platter, wiped clean, nothing left in it
//  11 the room in the lamplight; the hadith page, the source, the brand.
// Tasteful: no mouth is ever shown (the figures are faceless) and there is no close shot of a face: only hands, fingers and
// the food. «أو يلعقها» (giving the fingers to another to lick) is never staged: it stays a caption. Adult men only, faceless;
// no women, no children; never the Prophet ﷺ; nothing for Allah; the blessing (البركة) is never drawn (no glow, no sign).
// No text here: every string comes from render_data.
const MH = 360, GY = 300, WB = 120, FBO = 236, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX, LO, LOX, FZ, FZX, FOOD;
const ANCH = {}, A = {};

// ------------------------------------------------------------------ the men (distinct, consistent looks)
const LOOK = {
  A: { skin: '#c49a78', beard: '#2a1e16', robe: '#3a4b7c', wrap: '#f0e8d6', wrapStyle: 'ghutra', trousers: '#2c3450' },
  B: { skin: '#b4865f', beard: '#4a3426', robe: '#7d8a4a', wrap: '#fbf8f0', wrapStyle: 'cap', trousers: '#4a5030' },
  C: { skin: '#c09272', beard: '#8a8278', robe: '#8a3c34', wrap: '#f4efe4', wrapStyle: 'turban', trousers: '#4a2a24' },
  H: { skin: '#b98d68', beard: '#d4ccc0', robe: '#e8dcc4', robe2: '#6a4a30', cloak: true, wrap: '#ffffff', wrapStyle: 'turban', trousers: '#5a4a38' },
};
// seats around the platter (world X, depth Y) and the way each one faces
const SEAT = { A: [-150, GY, 1], C: [-116, GY - 62, 1], B: [150, GY, -1], H: [116, GY - 62, -1] };
const PL = { X: 0, Y: GY - 30, rx: 100 };                 // the platter on the floor-cloth
const CLOTH = { X: -58, Y: GY + 50 }, BASIN = { X: 6, Y: GY + 56 }, JUG = { X: -106, Y: GY + 50 };
const V = 210;                                             // walking speed (px/s)
const SET_DOWN = 11.45;                                    // the platter touches the floor-cloth

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
function kp(t, k) {
  if (t <= k[0][0]) return k[0][1];
  for (let i = 0; i < k.length - 1; i++) if (t <= k[i + 1][0]) return mixP(k[i][1], k[i + 1][1], io(t, k[i][0], k[i + 1][0]));
  return k[k.length - 1][1];
}
const breathe = (t, ph = 0) => 0.005 * Math.sin(t * 1.9 + ph);
const KNEE = [[0.17, -0.17], [0.19, -0.16]];
const MOUTH = [0.09, -0.5];
const cm = (X, z, hy) => ({ x: X, y: 0, z, hy, cx: W / 2 });
const cl = (X, z, sy, Y = GY) => cm(X, z, sy - Y * z);
const LIGHT_LAMP = { dir: -1, rim: '#ffc27a', rimA: 0.55, key: '#ffdcae', keyA: 0.16, amb: '#2a1408', ambA: 0.12, shadow: '#1a0e14', tex: 0.12 };
const LIGHT_DUSK = { dir: 1, rim: '#ffb070', rimA: 0.45, key: '#ffd4a8', keyA: 0.12, amb: '#3a3460', ambA: 0.14, shadow: '#1a1430', tex: 0.12 };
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
// screen point of a local pose point of a drawn man
const scr = (a, p) => [a.sx + a.facing * p[0] * a.s, a.sy + p[1] * a.s];
function grade(ctx, col, a) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function blurred(ctx, px, fn) {
  FZX.setTransform(1, 0, 0, 1, 0, 0); FZX.globalAlpha = 1; FZX.globalCompositeOperation = 'source-over'; FZX.filter = 'none'; FZX.clearRect(0, 0, W, H);
  fn(FZX);
  ctx.save(); ctx.filter = `blur(${px}px)`; ctx.drawImage(FZ, 0, 0); ctx.restore();
}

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
// the room's back wall: warm plaster, a dado, the lamp niche, a small window on the dusk, a shelf, a hanging rug,
// the long floor cushion along the wall, the ceiling beams
const ROOM = { x0: -1300, w: 2600, h: 1400 };
const NICHE = { X: -236, y0: 236, y1: 440 }, WIN = { X: 262, y0: 270, y1: 480 };
function paintRoom() {
  const { w, h } = ROOM;
  const [c, x] = K.mk(w * PS, (h + 6) * PS);
  x.setTransform(PS, 0, 0, PS, 0, h * PS);
  const wall = '#d8b486', X = (wx) => wx - ROOM.x0;
  x.fillStyle = wall; x.fillRect(0, -h, w, h + 6);
  wallTex(x, w, h, wall, 611, 230);
  // dado band and its painted line
  x.fillStyle = '#b48a5a'; x.fillRect(0, -96, w, 96);
  wallTex(x, w, 96, '#b48a5a', 613, 200);
  x.fillStyle = '#7a3a26'; x.fillRect(0, -102, w, 7); x.fillStyle = '#2f5a62'; x.fillRect(0, -111, w, 4);
  // the lamp niche
  { const a = X(NICHE.X) - 82, b = X(NICHE.X) + 82, sp = -NICHE.y1 + 70, top = -NICHE.y1 - 20;
    x.fillStyle = '#c49c6c'; x.beginPath(); x.moveTo(a - 16, -NICHE.y0 + 10); x.lineTo(a - 16, sp); pointedArch(x, a - 16, b + 16, sp, top - 18); x.lineTo(b + 16, -NICHE.y0 + 10); x.closePath(); x.fill();
    const g = x.createLinearGradient(0, top, 0, -NICHE.y0); g.addColorStop(0, '#5a3a22'); g.addColorStop(1, '#8a5e38');
    x.fillStyle = g; x.beginPath(); x.moveTo(a, -NICHE.y0); x.lineTo(a, sp); pointedArch(x, a, b, sp, top); x.lineTo(b, -NICHE.y0); x.closePath(); x.fill();
    x.fillStyle = '#a07448'; x.fillRect(a - 20, -NICHE.y0, b - a + 40, 14);
    // the clay lamp on its sill (the flame is drawn per frame)
    const lx = X(NICHE.X), ly = -NICHE.y0;
    x.fillStyle = '#8a4e2a'; x.beginPath(); x.ellipse(lx, ly - 14, 34, 13, 0, 0, K.TAU); x.fill();
    x.fillStyle = '#a8653a'; x.beginPath(); x.ellipse(lx - 4, ly - 19, 26, 8, 0, 0, K.TAU); x.fill();
    x.fillStyle = '#8a4e2a'; x.beginPath(); x.moveTo(lx + 22, ly - 20); x.quadraticCurveTo(lx + 44, ly - 22, lx + 48, ly - 27); x.lineTo(lx + 44, ly - 16); x.closePath(); x.fill(); }
  // the window (dusk outside), wooden frame and open shutters
  { const cx = X(WIN.X), ww = 150, top = -WIN.y1, bot = -WIN.y0;
    x.fillStyle = '#6a4428'; x.fillRect(cx - ww / 2 - 70, top - 8, 62, bot - top + 16); x.fillRect(cx + ww / 2 + 8, top - 8, 62, bot - top + 16);
    x.strokeStyle = '#4a2e1a'; x.lineWidth = 3; for (const sx of [cx - ww / 2 - 39, cx + ww / 2 + 39]) for (let k = 1; k < 6; k++) { x.beginPath(); x.moveTo(sx - 26, top + k * 38); x.lineTo(sx + 26, top + k * 38); x.stroke(); }
    x.fillStyle = '#5a3a22'; x.fillRect(cx - ww / 2 - 10, top - 10, ww + 20, bot - top + 20);
    const g = x.createLinearGradient(0, top, 0, bot); g.addColorStop(0, '#1c2452'); g.addColorStop(0.65, '#4a4c86'); g.addColorStop(1, '#b07a78');
    x.fillStyle = g; x.fillRect(cx - ww / 2, top, ww, bot - top);
    // a palm top and a far roof line in the window
    x.fillStyle = '#1e1a2e'; x.fillRect(cx - ww / 2, bot - 40, ww, 40); x.fillRect(cx - 20, bot - 62, 50, 24);
    x.strokeStyle = '#1e1a2e'; x.lineWidth = 5; x.beginPath(); x.moveTo(cx + 46, bot - 40); x.quadraticCurveTo(cx + 40, bot - 110, cx + 50, bot - 150); x.stroke();
    for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k / 6 - 0.5) * 3.2; x.beginPath(); x.moveTo(cx + 50, bot - 150); x.quadraticCurveTo(cx + 50 + Math.cos(a) * 30, bot - 150 + Math.sin(a) * 24 - 8, cx + 50 + Math.cos(a) * 58, bot - 150 + Math.sin(a) * 30 + 14); x.stroke(); }
    x.fillStyle = '#fff4d8'; for (const [sx, sy, r] of [[-40, 40, 2.2], [30, 70, 1.6], [-10, 110, 1.4], [52, 28, 1.8]]) { x.beginPath(); x.arc(cx + sx, top + sy, r, 0, K.TAU); x.fill(); }
    x.strokeStyle = '#5a3a22'; x.lineWidth = 8; x.beginPath(); x.moveTo(cx, top); x.lineTo(cx, bot); x.moveTo(cx - ww / 2, top + (bot - top) / 2); x.lineTo(cx + ww / 2, top + (bot - top) / 2); x.stroke(); }
  // the shelf with pots
  { const sx = X(-560), sy = -430;
    x.fillStyle = '#6a4428'; x.fillRect(sx - 150, sy, 300, 14); x.fillStyle = '#4a2e1a'; x.fillRect(sx - 130, sy + 14, 12, 26); x.fillRect(sx + 118, sy + 14, 12, 26);
    for (const [px, pw, ph, col] of [[-100, 54, 70, '#9a5a32'], [-30, 40, 96, '#b07a4a'], [40, 64, 58, '#7a4a2a'], [104, 30, 44, '#c09060']]) {
      x.fillStyle = col; x.beginPath(); x.ellipse(sx + px, sy - ph * 0.45, pw / 2, ph * 0.45, 0, 0, K.TAU); x.fill();
      x.fillRect(sx + px - pw * 0.18, sy - ph - 4, pw * 0.36, ph * 0.3);
      x.fillStyle = K.rgba('#ffe0b0', 0.18); x.beginPath(); x.ellipse(sx + px - pw * 0.18, sy - ph * 0.5, pw * 0.1, ph * 0.25, 0, 0, K.TAU); x.fill();
    } }
  // the hanging rug (geometric weave)
  { const rx = X(600), top = -560, bot = -150, rw = 240;
    x.fillStyle = '#7a2e26'; x.fillRect(rx - rw / 2, top, rw, bot - top);
    x.fillStyle = '#c99a4a'; x.fillRect(rx - rw / 2 + 14, top + 14, rw - 28, 10); x.fillRect(rx - rw / 2 + 14, bot - 24, rw - 28, 10);
    for (let k = 0; k < 4; k++) { const cy = top + 70 + k * 100; x.fillStyle = k % 2 ? '#2f5a62' : '#e8d2a0'; x.beginPath(); x.moveTo(rx, cy - 40); x.lineTo(rx + 70, cy); x.lineTo(rx, cy + 40); x.lineTo(rx - 70, cy); x.closePath(); x.fill();
      x.fillStyle = '#7a2e26'; x.beginPath(); x.moveTo(rx, cy - 18); x.lineTo(rx + 30, cy); x.lineTo(rx, cy + 18); x.lineTo(rx - 30, cy); x.closePath(); x.fill(); }
    x.strokeStyle = '#4a2e1a'; x.lineWidth = 10; x.beginPath(); x.moveTo(rx - rw / 2 - 20, top - 6); x.lineTo(rx + rw / 2 + 20, top - 6); x.stroke();
    x.strokeStyle = '#e8d2a0'; x.lineWidth = 2; for (let u = rx - rw / 2 + 6; u < rx + rw / 2; u += 12) { x.beginPath(); x.moveTo(u, bot); x.lineTo(u + 2, bot + 18); x.stroke(); } }
  // the ceiling: a main beam and the rafters' ends, palm-rib slats between them
  { const cb = -720; x.fillStyle = '#4a3020'; x.fillRect(0, -h, w, h + cb);
    for (let u = 0; u < w; u += 16) { x.fillStyle = K.shade('#8a6a3e', (K.rnd(u, 631) - 0.5) * 0.3); x.fillRect(u, -h, 12, h + cb - 40); }
    for (let u = 60; u < w; u += 260) { x.fillStyle = '#3a2416'; x.fillRect(u, -h, 34, h + cb - 30); }
    x.fillStyle = '#5a3a22'; x.fillRect(0, cb - 46, w, 46); x.fillStyle = '#7a5232'; x.fillRect(0, cb - 46, w, 10);
    for (let u = 40; u < w; u += 140) { x.fillStyle = '#3a2416'; x.beginPath(); x.ellipse(u, cb - 22, 16, 16, 0, 0, K.TAU); x.fill(); x.fillStyle = '#6a4428'; x.beginPath(); x.ellipse(u, cb - 22, 10, 10, 0, 0, K.TAU); x.fill(); } }
  // the long floor cushion along the wall, with pillows leaning on the wall
  { x.fillStyle = '#6a2a22'; x.fillRect(0, -44, w, 44); x.fillStyle = '#8a3a2c'; x.fillRect(0, -44, w, 12);
    for (let u = 20; u < w; u += 30) { x.fillStyle = K.rgba('#e8c27a', 0.5); x.fillRect(u, -26, 14, 4); }
    for (let k = 0, u = 40; u < w - 60; u += 120, k++) {
      const col = ['#2f5a62', '#b8843e', '#7a2e26', '#4a5a3a'][k % 4];
      x.fillStyle = K.shade(col, -0.2); x.beginPath(); x.roundRect(u + 4, -118, 96, 76, 20); x.fill();
      x.fillStyle = col; x.beginPath(); x.roundRect(u, -120, 96, 74, 20); x.fill();
      x.strokeStyle = K.rgba('#f0d6a0', 0.55); x.lineWidth = 2.5; x.beginPath(); x.roundRect(u + 10, -111, 76, 56, 14); x.stroke();
    } }
  return { c, X0: ROOM.x0, Y0: WB - h, w, h: h + 6 };
}
// the floor: a woven reed mat (tile)
function paintMat() {
  const [c, x] = K.mk(1200, 900);
  x.fillStyle = '#c4a068'; x.fillRect(0, 0, 1200, 900);
  for (let y = 0; y < 900; y += 14) { x.fillStyle = K.rgba(y % 28 ? '#a8844e' : '#d8b67c', 0.5); x.fillRect(0, y, 1200, 6); }
  for (let i = 0; i < 700; i++) K.dab(x, K.rnd(i, 641) * 1200, K.rnd(i, 642) * 900, 30 + K.rnd(i, 643) * 50, 2 + K.rnd(i, 644) * 3, 0, K.shade('#c4a068', (K.rnd(i, 645) - 0.5) * 0.2), 0.25, i + 9000, 3);
  const g = x.createLinearGradient(0, 0, 0, 120); g.addColorStop(0, K.rgba('#2a1608', 0.5)); g.addColorStop(1, K.rgba('#2a1608', 0));
  x.fillStyle = g; x.fillRect(0, 0, 1200, 120);
  return c;
}
// outside at dusk: the house front on its lane (mud wall, flat roof with rafter ends, a lit door and window)
const HF = { x0: -1100, w: 2200, h: 1000 };
function paintHouseFront() {
  const { w, h } = HF, X = (wx) => wx - HF.x0;
  const [c, x] = K.mk(w * PS, (h + 6) * PS);
  x.setTransform(PS, 0, 0, PS, 0, h * PS);
  const mud = '#b88c62';
  // the taller block on the right, the main wall
  x.fillStyle = K.shade(mud, -0.06); x.fillRect(X(260), -640, 760, 640);
  x.fillStyle = mud; x.fillRect(X(-900), -470, 1160, 470);
  x.save(); x.beginPath(); x.rect(X(-900), -470, 1160, 476); x.rect(X(260), -640, 760, 646); x.clip(); wallTex(x, w, 640, mud, 651, 200); x.restore();
  for (const [a, b, top] of [[-900, 260, -470], [260, 1020, -640]]) {
    x.fillStyle = K.shade(mud, 0.08); x.fillRect(X(a), top - 26, b - a, 30);
    for (let u = X(a) + 30; u < X(b) - 10; u += 70) { x.fillStyle = '#5a3a22'; x.beginPath(); x.ellipse(u, top + 30, 9, 9, 0, 0, K.TAU); x.fill(); }
  }
  // the door
  const dx = X(0), dw = 150, dh = 270;
  x.fillStyle = '#8a6040'; x.beginPath(); x.moveTo(dx - dw / 2 - 18, 0); x.lineTo(dx - dw / 2 - 18, -dh * 0.75); pointedArch(x, dx - dw / 2 - 18, dx + dw / 2 + 18, -dh * 0.75, -dh - 30); x.lineTo(dx + dw / 2 + 18, 0); x.closePath(); x.fill();
  const dg = x.createLinearGradient(0, -dh, 0, 0); dg.addColorStop(0, '#c8803e'); dg.addColorStop(1, '#ffc878');
  x.fillStyle = dg; x.beginPath(); x.moveTo(dx - dw / 2, 0); x.lineTo(dx - dw / 2, -dh * 0.75); pointedArch(x, dx - dw / 2, dx + dw / 2, -dh * 0.75, -dh); x.lineTo(dx + dw / 2, 0); x.closePath(); x.fill();
  x.fillStyle = '#5a3420'; x.fillRect(dx - dw / 2 - 4, -dh * 0.75, 24, dh * 0.75);   // the open door leaf
  // windows: one lit (right block), one with its shutters closed
  for (const [wx, lit, wy] of [[520, true, -470], [-520, false, -330]]) {
    const cx = X(wx);
    x.fillStyle = '#5a3a22'; x.fillRect(cx - 50, wy, 100, 120);
    if (lit) { const g = x.createLinearGradient(0, wy, 0, wy + 120); g.addColorStop(0, '#ffcf88'); g.addColorStop(1, '#e8903e'); x.fillStyle = g; x.fillRect(cx - 42, wy + 8, 84, 104); x.strokeStyle = '#5a3a22'; x.lineWidth = 4; for (let u = -42; u < 42; u += 14) { x.beginPath(); x.moveTo(cx + u, wy + 8); x.lineTo(cx + u, wy + 112); x.stroke(); } }
    else { x.fillStyle = '#6a4428'; x.fillRect(cx - 42, wy + 8, 84, 104); x.strokeStyle = '#4a2e1a'; x.lineWidth = 3; x.beginPath(); x.moveTo(cx, wy + 8); x.lineTo(cx, wy + 112); x.stroke(); }
  }
  // a water jar by the door, a bench
  x.fillStyle = '#9a5a32'; x.beginPath(); x.ellipse(X(-170), -40, 30, 40, 0, 0, K.TAU); x.fill(); x.fillRect(X(-182), -92, 24, 18);
  x.fillStyle = '#6a4428'; x.fillRect(X(-420), -46, 180, 14); x.fillRect(X(-410), -32, 12, 32); x.fillRect(X(-262), -32, 12, 32);
  return { c, X0: HF.x0, Y0: FBO - h, w, h: h + 6 };
}
function paintLane() {
  const [c, x] = K.mk(2400, 1500);
  const g = x.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, '#a88a6a'); g.addColorStop(0.3, '#9a7c5e'); g.addColorStop(1, '#6e5640');
  x.fillStyle = g; x.fillRect(0, 0, 2400, 1500);
  for (let i = 0; i < 800; i++) {
    const cx = K.rnd(i, 661) * 2400, cy = Math.pow(K.rnd(i, 662), 0.9) * 1500, L = (20 + K.rnd(i, 663) * 70) * (0.6 + cy / 900);
    for (const ox of [-2400, 0, 2400]) K.dab(x, cx + ox, cy, L, 3 + cy / 300, 0, K.shade('#98785a', (K.rnd(i, 664) - 0.5) * 0.2), 0.25, i + 3000, 3);
  }
  const sh = x.createLinearGradient(0, 0, 0, 50); sh.addColorStop(0, K.rgba('#1a0e08', 0.4)); sh.addColorStop(1, K.rgba('#1a0e08', 0));
  x.fillStyle = sh; x.fillRect(0, 0, 2400, 50);
  return c;
}
// the food of the platter seen from above (rice, pieces of meat), painted once: radius 300
function paintFood() {
  const R = 300, [c, x] = K.mk(2 * R, 2 * R);
  const g = x.createRadialGradient(R - 60, R - 70, 20, R, R, R); g.addColorStop(0, '#fff3d4'); g.addColorStop(0.6, '#f0d49a'); g.addColorStop(1, '#c89a58');
  x.fillStyle = g; x.beginPath(); x.arc(R, R, R, 0, K.TAU); x.fill();
  for (let i = 0; i < 2600; i++) {
    const a = K.rnd(i, 671) * K.TAU, r = Math.sqrt(K.rnd(i, 672)) * R * 0.98, px = R + Math.cos(a) * r, py = R + Math.sin(a) * r;
    x.fillStyle = K.rgba(K.rnd(i, 673) < 0.5 ? '#fffaf0' : '#d8b070', 0.7); x.beginPath(); x.ellipse(px, py, 5, 2.2, K.rnd(i, 674) * 3, 0, K.TAU); x.fill();
  }
  for (let i = 0; i < 16; i++) {
    const a = K.rnd(i, 675) * K.TAU, r = Math.sqrt(K.rnd(i, 676)) * R * 0.7, px = R + Math.cos(a) * r, py = R + Math.sin(a) * r, s = 26 + K.rnd(i, 677) * 22;
    x.fillStyle = '#6a3a1e'; x.beginPath(); x.ellipse(px + 3, py + 4, s, s * 0.7, a, 0, K.TAU); x.fill();
    x.fillStyle = '#9a5a2e'; x.beginPath(); x.ellipse(px, py, s, s * 0.7, a, 0, K.TAU); x.fill();
    x.fillStyle = K.rgba('#e8a060', 0.5); x.beginPath(); x.ellipse(px - s * 0.3, py - s * 0.25, s * 0.4, s * 0.2, a, 0, K.TAU); x.fill();
  }
  return c;
}
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H); [LO, LOX] = K.mk(W / 2, H / 2); [FZ, FZX] = K.mk(W, H);
  A.room = paintRoom();
  A.mat = paintMat();
  A.house = paintHouseFront();
  A.lane = paintLane();
  FOOD = paintFood();
}

// ------------------------------------------------------------------ the food and the things (side view)
// how much food is left (1 full .. 0 nothing): it goes down as they eat; the platter is clean at the end
const foodLeft = (t) => kf(t, [[14.6, 1], [18.2, 0.72], [21.0, 0.42], [21.6, 0.18], [33.0, 0.12], [40.0, 0.0]]);
function platterSide(ctx, cam, X, Y, lift, t) {
  const [x, y, z] = K.proj(cam, X, Y, 1), rx = PL.rx * z, ry = rx * 0.26, yy = y - lift * z;
  if (lift < 1) { ctx.save(); ctx.globalAlpha = 0.45; ctx.drawImage(K.glowSprite('#000000'), x - rx * 1.2, y - ry * 0.9, rx * 2.4, ry * 2); ctx.restore(); }
  ctx.fillStyle = '#7a4420'; ctx.beginPath(); ctx.ellipse(x, yy + 6 * z, rx * 0.98, ry, 0, 0, K.TAU); ctx.fill();
  const g = ctx.createLinearGradient(x - rx, 0, x + rx, 0); g.addColorStop(0, '#e8a060'); g.addColorStop(0.45, '#c47a3a'); g.addColorStop(1, '#8a4c22');
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, yy, rx, ry, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#9a5a2c'; ctx.beginPath(); ctx.ellipse(x, yy + 1 * z, rx * 0.84, ry * 0.78, 0, 0, K.TAU); ctx.fill();
  const f = foodLeft(t);
  if (f > 0.01) {
    const fw = rx * (0.5 + 0.3 * f), fh = 46 * z * f;
    const fg = ctx.createLinearGradient(0, yy - fh, 0, yy + ry * 0.3); fg.addColorStop(0, '#fff0cc'); fg.addColorStop(1, '#d4a868');
    ctx.fillStyle = fg; ctx.beginPath(); ctx.moveTo(x - fw, yy + ry * 0.2); ctx.quadraticCurveTo(x - fw * 0.7, yy - fh * 1.1, x, yy - fh); ctx.quadraticCurveTo(x + fw * 0.7, yy - fh * 1.1, x + fw, yy + ry * 0.2); ctx.closePath(); ctx.fill();
    for (let i = 0; i < Math.round(6 * f + 1); i++) { const u = (K.rnd(i, 681) - 0.5) * 1.3, px = x + u * fw, py = yy - fh * (1 - u * u) * 0.8 - 2 * z; ctx.fillStyle = '#8a4e28'; ctx.beginPath(); ctx.ellipse(px, py, 11 * z, 7 * z, u, 0, K.TAU); ctx.fill(); }
  }
  // the lamp's highlight on the rim
  ctx.fillStyle = K.rgba('#fff0c8', 0.5); ctx.beginPath(); ctx.ellipse(x - rx * 0.55, yy - ry * 0.35, rx * 0.18, ry * 0.12, -0.2, 0, K.TAU); ctx.fill();
  return [x, yy - 40 * z];
}
function steam(ctx, x, y, z, t, a) {
  if (a <= 0.01) return;
  K.emit(t, { rate: 4, life: 2.2, seed: 691 }, (age, i) => {
    const u = age / 2.2, px = x + (K.rnd(i, 692) - 0.5) * 60 * z + Math.sin(age * 2 + i) * 10 * z, py = y - u * 160 * z;
    K.puff(ctx, px, py, (14 + 30 * u) * z, '#fff6e8', 0.16 * a * Math.sin(Math.PI * u), i);
  });
}
function sufra(ctx, cam) {
  const [x, y, z] = K.proj(cam, PL.X, PL.Y + 4, 1), rx = 200 * z, ry = rx * 0.28;
  ctx.fillStyle = '#5a2a1a'; ctx.beginPath(); ctx.ellipse(x, y + 3 * z, rx, ry, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#8a3e28'; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.rgba('#e8c27a', 0.7); ctx.lineWidth = 3 * z; ctx.beginPath(); ctx.ellipse(x, y, rx * 0.88, ry * 0.86, 0, 0, K.TAU); ctx.stroke();
  // two rounds of bread on the cloth
  for (const [bx, by] of [[-150, 14], [140, -4]]) {
    const [px, py] = K.proj(cam, PL.X + bx, PL.Y + by, 1);
    ctx.fillStyle = '#b07a3e'; ctx.beginPath(); ctx.ellipse(px, py, 46 * z, 12 * z, 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = '#d8a860'; ctx.beginPath(); ctx.ellipse(px, py - 3 * z, 44 * z, 10 * z, 0, 0, K.TAU); ctx.fill();
  }
}
function jugAt(ctx, x, y, s, tilt) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt);
  ctx.fillStyle = '#9a5a32'; ctx.beginPath(); ctx.ellipse(0, -0.05 * s, 0.05 * s, 0.06 * s, 0, 0, K.TAU); ctx.fill();
  ctx.fillRect(-0.022 * s, -0.135 * s, 0.044 * s, 0.05 * s);
  ctx.beginPath(); ctx.moveTo(0.018 * s, -0.13 * s); ctx.lineTo(0.06 * s, -0.15 * s); ctx.lineTo(0.022 * s, -0.11 * s); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#7a4424'; ctx.lineWidth = 0.012 * s; ctx.beginPath(); ctx.arc(-0.05 * s, -0.08 * s, 0.03 * s, 1.2, 4.6); ctx.stroke();
  ctx.fillStyle = K.rgba('#ffe0b0', 0.25); ctx.beginPath(); ctx.ellipse(-0.018 * s, -0.06 * s, 0.012 * s, 0.03 * s, 0, 0, K.TAU); ctx.fill();
  ctx.restore();
}
function basinAt(ctx, x, y, z) {
  ctx.fillStyle = '#6a4a22'; ctx.beginPath(); ctx.ellipse(x, y + 2 * z, 40 * z, 11 * z, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#c8963e'; ctx.beginPath(); ctx.moveTo(x - 40 * z, y - 14 * z); ctx.lineTo(x + 40 * z, y - 14 * z); ctx.quadraticCurveTo(x + 36 * z, y + 6 * z, x, y + 8 * z); ctx.quadraticCurveTo(x - 36 * z, y + 6 * z, x - 40 * z, y - 14 * z); ctx.fill();
  ctx.fillStyle = '#e8b860'; ctx.beginPath(); ctx.ellipse(x, y - 14 * z, 40 * z, 9 * z, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#8a6430'; ctx.beginPath(); ctx.ellipse(x, y - 13 * z, 33 * z, 6.5 * z, 0, 0, K.TAU); ctx.fill();
}
function clothAt(ctx, x, y, z) {
  ctx.fillStyle = K.rgba('#000000', 0.25); ctx.beginPath(); ctx.ellipse(x + 3 * z, y + 2 * z, 40 * z, 8 * z, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#efe6d2'; ctx.beginPath(); ctx.roundRect(x - 38 * z, y - 14 * z, 76 * z, 16 * z, 4 * z); ctx.fill();
  ctx.fillStyle = '#f8f2e4'; ctx.beginPath(); ctx.roundRect(x - 36 * z, y - 20 * z, 70 * z, 9 * z, 4 * z); ctx.fill();
  ctx.fillStyle = '#3a4b7c'; ctx.fillRect(x - 36 * z, y - 9 * z, 74 * z, 2.4 * z); ctx.fillRect(x - 34 * z, y - 18 * z, 66 * z, 2 * z);
}

// ------------------------------------------------------------------ a hand drawn close (for the close shots)
// wrist at (x, y), fingers pointing along ang, L = wrist-to-fingertip length (px). o.curl: fingers bend (a pinch);
// o.trace[i]: food left on finger i (index .. little); o.flip: the thumb on the other side; o.sleeve: cuff colour
function handDetail(ctx, x, y, L, ang, skin, o = {}) {
  const curl = o.curl || 0, tr = o.trace || [0, 0, 0, 0], sp = o.spread ?? 0.07, fl = o.flip ? -1 : 1, dk = K.shade(skin, -0.22);
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(1, fl); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (o.sleeve) { ctx.fillStyle = K.shade(o.sleeve, -0.15); ctx.beginPath(); ctx.roundRect(-0.75 * L, -0.24 * L, 0.78 * L, 0.48 * L, 0.12 * L); ctx.fill(); ctx.fillStyle = o.sleeve; ctx.beginPath(); ctx.roundRect(-0.75 * L, -0.24 * L, 0.7 * L, 0.42 * L, 0.12 * L); ctx.fill(); }
  const F = [[-0.14, 0.52, 0.055], [-0.048, 0.57, 0.057], [0.045, 0.53, 0.055], [0.13, 0.42, 0.049]];
  const tips = [];
  const finger = (i, outline) => {
    const [fy, fl0, fw] = F[i], a0 = (i - 1.5) * sp, bx = 0.5 * L, by = fy * L, l1 = fl0 * L * 0.55, l2 = fl0 * L * 0.48;
    const j = [bx + Math.cos(a0) * l1, by + Math.sin(a0) * l1], a1 = a0 + curl * (1.0 + 0.15 * i), e = [j[0] + Math.cos(a1) * l2, j[1] + Math.sin(a1) * l2];
    ctx.strokeStyle = outline ? dk : (i % 2 ? K.shade(skin, -0.06) : skin); ctx.lineWidth = 2 * fw * L + (outline ? 0.022 * L : 0);
    ctx.beginPath(); ctx.moveTo(bx - 0.06 * L, by); ctx.lineTo(j[0], j[1]); ctx.lineTo(e[0], e[1]); ctx.stroke();
    if (!outline) {
      tips[i] = { e, a1, fw };
      // the nail at the tip, a crease at the middle joint
      ctx.fillStyle = K.mix(skin, '#f4dcc8', 0.55); ctx.beginPath(); ctx.ellipse(e[0] - Math.cos(a1) * 0.03 * L, e[1] - Math.sin(a1) * 0.03 * L, 0.03 * L, fw * L * 0.62, a1, 0, K.TAU); ctx.fill();
      ctx.strokeStyle = K.rgba('#5a3020', 0.28); ctx.lineWidth = 0.006 * L;
      ctx.beginPath(); ctx.moveTo(j[0] - Math.sin(a0) * fw * L * 0.7, j[1] + Math.cos(a0) * fw * L * 0.7); ctx.lineTo(j[0] + Math.sin(a0) * fw * L * 0.7, j[1] - Math.cos(a0) * fw * L * 0.7); ctx.stroke();
    }
  };
  for (let i = 3; i >= 0; i--) finger(i, true);
  // palm
  ctx.fillStyle = dk; ctx.beginPath(); ctx.ellipse(0.28 * L, 0, 0.32 * L, 0.215 * L, 0, 0, K.TAU); ctx.fill();
  const pg = ctx.createLinearGradient(0, -0.2 * L, 0, 0.2 * L); pg.addColorStop(0, K.shade(skin, 0.08)); pg.addColorStop(1, K.shade(skin, -0.1));
  ctx.fillStyle = pg; ctx.beginPath(); ctx.ellipse(0.28 * L, 0, 0.305 * L, 0.2 * L, 0, 0, K.TAU); ctx.fill();
  for (let i = 3; i >= 0; i--) finger(i, false);
  // the thumb along the near side
  ctx.strokeStyle = dk; ctx.lineWidth = 0.15 * L; ctx.beginPath(); ctx.moveTo(0.16 * L, -0.12 * L); ctx.quadraticCurveTo(0.36 * L, -0.27 * L, 0.5 * L + curl * 0.06 * L, -0.24 * L + curl * 0.06 * L); ctx.stroke();
  ctx.strokeStyle = skin; ctx.lineWidth = 0.128 * L; ctx.beginPath(); ctx.moveTo(0.16 * L, -0.12 * L); ctx.quadraticCurveTo(0.36 * L, -0.27 * L, 0.5 * L + curl * 0.06 * L, -0.24 * L + curl * 0.06 * L); ctx.stroke();
  // food on the fingertips (rice grains, a little sauce)
  for (let i = 0; i < 4; i++) {
    const q = tr[i]; if (!tips[i] || q <= 0.01) continue;
    const { e, a1, fw } = tips[i];
    ctx.fillStyle = K.rgba('#b07a3a', 0.45 * q); ctx.beginPath(); ctx.ellipse(e[0] - Math.cos(a1) * 0.03 * L, e[1] - Math.sin(a1) * 0.03 * L, 0.05 * L, fw * L * 0.95, a1, 0, K.TAU); ctx.fill();
    for (let k = 0; k < 3; k++) {
      const off = (0.01 + 0.035 * k) * L, sd = (K.rnd(i * 7 + k, 701) - 0.5) * fw * L * 1.4;
      const gx = e[0] - Math.cos(a1) * off - Math.sin(a1) * sd, gy = e[1] - Math.sin(a1) * off + Math.cos(a1) * sd;
      ctx.fillStyle = K.rgba('#fffaf0', q); ctx.beginPath(); ctx.ellipse(gx, gy, 0.018 * L, 0.009 * L, a1 + K.rnd(k, 702), 0, K.TAU); ctx.fill();
      ctx.strokeStyle = K.rgba('#c8a070', 0.6 * q); ctx.lineWidth = 0.003 * L; ctx.stroke();
    }
  }
  ctx.restore();
}

// ------------------------------------------------------------------ the people (side view)
function sitDown(u, sit) {
  if (u <= 0) return { pose: K.standPose({ lean: 0.04 }) };
  if (u >= 1) return { pose: sit };
  if (u < 0.5) return { pose: K.standPose({ lean: 0.14 }), pose2: K.kneelPose({ lean: 0.18 }), mix: K.smooth(u * 2) };
  return { pose: K.kneelPose({ lean: 0.18 }), pose2: sit, mix: K.smooth(u * 2 - 1) };
}
const sitP = (t, ph, lean = 0.05, hands = KNEE, head = 0) => K.sitPose({ lean, hands, headTilt: 0.05 + breathe(t, ph) + head });
// one bite: reach into the platter (local target P), take, bring it up to the mouth, then the hand rests at the knee
function biteHand(t, t0, P) {
  return kp(t, [[t0, KNEE[1]], [t0 + 0.45, P], [t0 + 0.6, [P[0] - 0.02, P[1] - 0.02]], [t0 + 1.05, MOUTH], [t0 + 1.3, MOUTH], [t0 + 1.65, KNEE[1]]]);
}
const biteLean = (t, t0) => kf(t, [[t0, 0.06], [t0 + 0.45, 0.4], [t0 + 0.6, 0.38], [t0 + 1.05, 0.12], [t0 + 1.3, 0.12], [t0 + 1.65, 0.06]]);
// the bites of each man (start times); they eat from the side of the platter in front of them
const BITES = { A: [14.5, 16.3, 18.3, 19.9], B: [15.2, 17.1, 18.9, 20.5], C: [15.8, 17.7, 19.4], H: [16.6, 18.6, 20.2] };
function eating(t, who, ph, P) {
  for (const t0 of BITES[who]) if (t >= t0 && t < t0 + 1.65) return sitP(t, ph, biteLean(t, t0), [KNEE[0], biteHand(t, t0, P)], 0.04 * pulse(t, t0 + 1.0, t0 + 1.1, t0 + 1.2, t0 + 1.3));
  return null;
}
// cleaning the fingers: the hand to the face for a moment, three small movements (one finger after another)
function lickHand(t, t0) {
  const dip = (k) => pulse(t, t0 + 0.5 + 0.55 * k, t0 + 0.65 + 0.55 * k, t0 + 0.8 + 0.55 * k, t0 + 0.95 + 0.55 * k);
  const up = io(t, t0, t0 + 0.45) * (1 - io(t, t0 + 2.3, t0 + 2.75));
  const h = mixP(KNEE[1], [MOUTH[0] + 0.01, MOUTH[1] + 0.02], up);
  const d = dip(0) + dip(1) + dip(2);
  return { hand: [h[0] - 0.012 * d, h[1] + 0.01 * d], lean: 0.08 * up, head: 0.05 * d - 0.02 * up };
}
function stateA(t, o = {}) {
  const [X, Y, f] = SEAT.A, a = { who: 'A', X, Y, facing: f, look: LOOK.A }, ph = 0.3;
  if (o.cover) { a.pose = sitP(t, ph, 0.1, [KNEE[0], [0.22, -0.36]], 0.16); a.fingers = true; return a; }
  if (t < 7.2) return { ...a, ...sitDown(io(t, 6.4, 7.2), sitP(t, ph)) };
  if (t < 14.5) { a.pose = sitP(t, ph, 0.05 + 0.04 * io(t, 12.8, 13.6), KNEE, -0.03 * pulse(t, 8.6, 9.2, 10.8, 11.4)); return a; }
  if (t < 21.3) { a.pose = eating(t, 'A', ph, [0.3, -0.07]) || sitP(t, ph, 0.07); return a; }
  if (t < 24.8) {             // the hand goes to the cloth ... and stops above it, then rises
    const tr = 0.004 * Math.sin(t * 9) * pulse(t, 22.4, 22.6, 23.5, 23.7);
    const h = kp(t, [[21.3, KNEE[1]], [22.3, [0.27, -0.035]], [22.45, [0.265, -0.05]], [23.6, [0.265, -0.05]], [24.5, [0.17, -0.3]]]);
    a.pose = sitP(t, ph, kf(t, [[21.3, 0.07], [22.3, 0.3], [23.6, 0.3], [24.5, 0.1]]), [KNEE[0], [h[0] + tr, h[1]]], kf(t, [[21.3, 0], [22.3, 0.12], [23.6, 0.12], [24.5, 0.05]]));
    a.handTo = 'cloth'; return a;
  }
  if (t < 27.9) {             // cleaning his fingers
    const L = lickHand(t, 25.0);
    if (t > 27.2) { const u = io(t, 27.2, 27.85); a.pose = sitP(t, ph, 0.1, [KNEE[0], mixP(L.hand, [0.22, -0.36], u)], 0.16 * u); return a; }
    a.pose = sitP(t, ph, 0.06 + L.lean, [KNEE[0], L.hand], L.head); return a;
  }
  if (t < 30.0) { a.pose = sitP(t, ph, 0.1, [KNEE[0], [0.22, -0.36]], 0.16); return a; }
  if (t < 33.4) { a.pose = sitP(t, ph, 0.05, KNEE, 0.02); return a; }
  if (t < 38.4) {             // the jug in his left hand, his right hand over the basin; he pours
    const jug = kp(t, [[33.4, KNEE[0]], [34.1, [0.14, 0.1]], [34.3, [0.14, 0.1]], [35.1, [0.33, -0.2]]]);
    const hn = kp(t, [[33.4, KNEE[1]], [34.6, KNEE[1]], [35.3, [0.42, -0.02]]]);
    const rub = 0.012 * Math.sin(t * 10) * io(t, 35.6, 35.9);
    a.pose = sitP(t, ph, kf(t, [[33.4, 0.05], [34.1, 0.24], [34.3, 0.24], [35.1, 0.34]]), [jug, [hn[0] + rub, hn[1]]], 0.12 * io(t, 33.4, 34.0));
    a.jug = t > 34.2 ? kf(t, [[34.2, 0], [35.1, 0.15], [35.4, 1.05]]) : null;
    return a;
  }
  if (t < 40.0) {             // he dries his hands on the cloth
    const r = Math.sin(t * 8) * 0.012;
    a.pose = sitP(t, ph, 0.14, [[0.21 + r, -0.24], [0.25 - r, -0.25]], 0.12); a.clothInHands = true; return a;
  }
  a.pose = sitP(t, ph, 0.02, KNEE, 0.03); return a;
}
function stateB(t) {
  const [X, Y, f] = SEAT.B, a = { who: 'B', X, Y, facing: f, look: LOOK.B }, ph = 1.7;
  if (t < 7.2) return { ...a, ...sitDown(io(t, 6.2, 7.0), sitP(t, ph)) };
  const e = t > 14 && t < 21.5 ? eating(t, 'B', ph, [0.3, -0.07]) : null; if (e) { a.pose = e; return a; }
  if (t > 30.5 && t < 33.4) { const L = lickHand(t, 30.6); a.pose = sitP(t, ph, 0.06 + L.lean, [KNEE[0], L.hand], L.head); return a; }
  a.pose = sitP(t, ph, 0.05, KNEE, -0.02 * pulse(t, 8.6, 9.2, 10.8, 11.4)); return a;
}
function stateC(t) {
  const [X, Y, f] = SEAT.C, a = { who: 'C', X, Y, facing: f, look: LOOK.C, sc: 0.97 }, ph = 2.9;
  const e = t > 14 && t < 21.5 ? eating(t, 'C', ph, [0.3, -0.05]) : null; if (e) { a.pose = e; return a; }
  if (t > 31.4 && t < 34.2) { const L = lickHand(t, 31.5); a.pose = sitP(t, ph, 0.06 + L.lean, [KNEE[0], L.hand], L.head); return a; }
  a.pose = sitP(t, ph, 0.05, KNEE, -0.03 * pulse(t, 8.4, 9.0, 10.6, 11.2)); return a;
}
// the host: carries the platter in from the right, kneels, sets it down, sits, invites them with his open hand
const CARRY = [[0.26, -0.6], [0.3, -0.6]];
function stateH(t) {
  const [X1, Y, f] = SEAT.H, a = { who: 'H', X: X1, Y, facing: f, look: LOOK.H, sc: 0.97 }, ph = 4.1;
  const tArr = 10.6;
  if (t < tArr) { const d = (tArr - t) * V; a.X = X1 + d; const w = K.walkPose(-d / MH, { lean: 0.03 }); w.hands = CARRY; w.headTilt = 0.06; a.pose = w; a.carry = CARRY; return a; }
  if (t < 11.1) { const u = io(t, tArr, 11.1), hands = [mixP(CARRY[0], [0.3, -0.3], u), mixP(CARRY[1], [0.34, -0.3], u)];
    a.pose = u < 0.5 ? K.standPose({ lean: 0.12, hands }) : K.kneelPose({ lean: 0.2, hands }); a.carry = hands; return a; }
  if (t < 12.2) {
    const dn = io(t, 11.1, SET_DOWN), up = io(t, 11.6, 12.1);
    const hands = [mixP(mixP([0.3, -0.3], [0.33, -0.05], dn), [0.11, -0.2], up), mixP(mixP([0.34, -0.3], [0.37, -0.05], dn), [0.13, -0.19], up)];
    a.pose = K.kneelPose({ lean: K.lerp(0.2, 0.5, dn) * (1 - up) + 0.06 * up, hands, headTilt: 0.15 * (1 - up) });
    if (t < SET_DOWN) a.carry = hands;
    return a;
  }
  if (t < 12.8) return { ...a, pose: K.kneelPose({ lean: 0.06 }), pose2: sitP(t, ph), mix: io(t, 12.2, 12.8) };
  if (t < 14.4) { const inv = pulse(t, 12.9, 13.4, 13.9, 14.3); a.pose = sitP(t, ph, 0.06 + 0.1 * inv, [KNEE[0], mixP(KNEE[1], [0.33, -0.27], inv)], -0.02 * inv); return a; }
  const e = t < 21.5 ? eating(t, 'H', ph, [0.3, -0.05]) : null; if (e) { a.pose = e; return a; }
  if (t > 32.2 && t < 35.0) { const L = lickHand(t, 32.3); a.pose = sitP(t, ph, 0.06 + L.lean, [KNEE[0], L.hand], L.head); return a; }
  a.pose = sitP(t, ph, 0.05, KNEE, 0.02); return a;
}

// ------------------------------------------------------------------ the room (side view)
function lampFlicker(t) { return 0.85 + 0.1 * Math.sin(t * 13.1) + 0.06 * Math.sin(t * 23.7 + 1) + 0.04 * K.vn1(t * 6, 3); }
function room(ctx, cam, t, o = {}) {
  ctx.fillStyle = '#2a1a10'; ctx.fillRect(0, 0, W, H);
  const S = A.room, [sx, sy, z] = K.proj(cam, S.X0, S.Y0, 1);
  ctx.drawImage(S.c, sx, sy, S.w * z, S.h * z);
  K.drawLayer(ctx, cam, { variants: [A.mat], p: 1, x0: -1200, y0: WB, tile: true }, 0);
  // the lamp: its flame and its warm light
  const fl = lampFlicker(t), [lx, ly] = K.proj(cam, NICHE.X + 46, WB - NICHE.y0 - 30, 1);
  K.glow(ctx, lx, ly, 900 * z * fl, '#ffb060', 0.22 * fl);
  K.glow(ctx, lx, ly, 160 * z, '#ffd890', 0.5 * fl);
  ctx.save(); ctx.translate(lx, ly + 4 * z); ctx.scale(z, z);
  ctx.fillStyle = '#ffb040'; ctx.beginPath(); ctx.moveTo(-7, 0); ctx.quadraticCurveTo(-8, -14 * fl, 0, -26 * fl - 2 * Math.sin(t * 17)); ctx.quadraticCurveTo(8, -14 * fl, 7, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#fff4c8'; ctx.beginPath(); ctx.ellipse(0, -7, 3.5, 8 * fl, 0, 0, K.TAU); ctx.fill();
  ctx.restore();
  // things on the floor and the people, back to front
  const list = [];
  list.push({ Y: PL.Y - 1, f: () => sufra(ctx, cam) });
  const H_ = o.men.find((m) => m.who === 'H');
  let plat = null;
  if (t >= SET_DOWN || !H_) list.push({ Y: PL.Y, f: () => { plat = platterSide(ctx, cam, PL.X, PL.Y, 0, t); } });
  list.push({ Y: BASIN.Y, f: () => { const [x, y, zz] = K.proj(cam, BASIN.X, BASIN.Y, 1); basinAt(ctx, x, y, zz); } });
  list.push({ Y: CLOTH.Y, f: () => { if (!(t > 38.4 && t < 40.0)) { const [x, y, zz] = K.proj(cam, CLOTH.X, CLOTH.Y, 1); clothAt(ctx, x, y, zz); } } });
  const A_ = o.men.find((m) => m.who === 'A');
  list.push({ Y: JUG.Y, f: () => { if (!(A_ && A_.jug != null)) { const [x, y, zz] = K.proj(cam, JUG.X, JUG.Y, 1); jugAt(ctx, x, y, MH * zz, 0); } } });
  for (const m of o.men) list.push({ Y: m.Y, f: () => {
    man(ctx, cam, m, LIGHT_LAMP);
    if (m.carry && t < SET_DOWN) {
      // the platter in the host's hands
      const hp = scr(m, mixP(m.carry[0], m.carry[1], 0.5)), Xw = cam.x + (hp[0] - cam.cx) / cam.z, lift = m.Y - ((hp[1] - cam.hy) / cam.z) - 4;
      plat = platterSide(ctx, cam, Xw + m.facing * 0.06 * MH, m.Y, lift, t);
    }
    if (m.jug != null) {
      const hp = scr(m, m.pose.hands[0]);
      jugAt(ctx, hp[0] + 4 * cam.z, hp[1] + 8 * cam.z, m.s, -m.jug * 0.9 * m.facing);
      if (m.jug > 0.9 && t > 35.4 && t < 38.3) {   // the water falls over his hand into the basin
        const hn = scr(m, m.pose.hands[1]), sp = [hp[0] + m.facing * 0.06 * m.s, hp[1] - 0.02 * m.s], [bx, by] = K.proj(cam, BASIN.X, BASIN.Y - 14, 1);
        ctx.strokeStyle = K.rgba('#d8ecf4', 0.75); ctx.lineWidth = 3 * cam.z; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(sp[0], sp[1]); ctx.quadraticCurveTo(sp[0] + 4 * cam.z, (sp[1] + hn[1]) / 2, hn[0], hn[1] - 4 * cam.z); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(hn[0] - 2 * cam.z, hn[1] + 6 * cam.z); ctx.lineTo(bx + 4 * cam.z * Math.sin(t * 20), by); ctx.stroke();
      }
    }
    if (m.clothInHands) { const hp = scr(m, m.pose.hands[1]); ctx.save(); ctx.translate(hp[0], hp[1]); ctx.rotate(0.3 * m.facing + 0.1 * Math.sin(t * 8)); clothAt(ctx, 0, 8 * cam.z, cam.z * 0.9); ctx.restore(); }
  } });
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  if (plat && t < 22) steam(ctx, plat[0], plat[1], cam.z, t, 1 - io(t, 17.0, 21.0));
  K.motes(ctx, t, { n: 24, y0: 300, y1: 1700, col: '#ffe0a8', a: 0.22, r: [1, 2.4], rise: 4, seed: 61 });
  // lamplight falloff: darker away from the lamp
  ctx.save(); ctx.globalCompositeOperation = 'multiply';
  const g = ctx.createRadialGradient(lx, ly, 100 * z, lx, ly, 1500 * z); g.addColorStop(0, 'rgba(255,240,220,1)'); g.addColorStop(1, 'rgba(120,80,70,1)');
  ctx.globalAlpha = 0.5; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
  grade(ctx, '#ffd8a8', 0.16);
}

// ------------------------------------------------------------------ outside at dusk
function palm(ctx, cam, t, X, Y, h, ph = 0) {
  const [px, py, z] = K.proj(cam, X, Y, 1), hh = h * z;
  if (px < -400 * z || px > W + 400 * z) return;
  const sway = Math.sin(t * 0.8 + ph) * 0.5 + Math.sin(t * 1.9 + ph) * 0.2, leaf = '#2e3a2e', leafD = '#1e2820';
  const tx = px + 18 * z + sway * 6 * z, ty = py - hh;
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = '#3a2e2a'; ctx.lineWidth = 24 * z; ctx.beginPath(); ctx.moveTo(px, py); ctx.quadraticCurveTo(px + 30 * z, py - hh * 0.5, tx, ty); ctx.stroke();
  for (let k = 0; k < 11; k++) {
    const a = -Math.PI / 2 + (k / 10 - 0.5) * 3.6 + sway * 0.05 * (k % 2 ? 1 : -1), L = (160 + 40 * (k % 3)) * z;
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.55 + L * 0.32;
    ctx.fillStyle = k % 2 ? leaf : leafD; ctx.beginPath(); ctx.moveTo(tx, ty);
    ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.6, ty + Math.sin(a) * L * 0.6 - L * 0.16, ex, ey);
    ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.5, ty + Math.sin(a) * L * 0.5 + L * 0.03, tx, ty + 4 * z); ctx.fill();
  }
  ctx.restore();
}
function outside(ctx, cam, t, men) {
  const hz = cam.hy - 40 * cam.z, g = ctx.createLinearGradient(0, hz - 1600, 0, hz + 30);
  g.addColorStop(0, '#141a40'); g.addColorStop(0.45, '#3c3f76'); g.addColorStop(0.78, '#a86e78'); g.addColorStop(1, '#eea064');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  K.stars(ctx, t, { n: 90, y0: 0, y1: Math.max(200, hz - 900), a: 0.7, seed: 7 });
  K.drawLayer(ctx, cam, { variants: [A.lane], p: 1, x0: -1200, y0: FBO - 4, tile: true }, 0);
  const list = [];
  list.push({ Y: FBO - 2, f: () => { const S = A.house, [x0, y0, z] = K.proj(cam, S.X0, S.Y0, 1); ctx.drawImage(S.c, x0, y0, S.w * z, S.h * z); } });
  list.push({ Y: FBO - 1, f: () => { const [dx, dy, z] = K.proj(cam, 0, FBO - 110, 1), fl = lampFlicker(t); K.glow(ctx, dx, dy, 260 * z, '#ffb060', 0.35 * fl, 'lighter', 1.4); const [wx, wy] = K.proj(cam, 520, FBO - 410, 1); K.glow(ctx, wx, wy, 160 * z, '#ffb060', 0.3 * fl); } });
  for (const [X, h, ph] of [[-700, 700, 0], [-1060, 620, 1.3], [900, 760, 2.1]]) list.push({ Y: FBO - 3, f: () => palm(ctx, cam, t, X, FBO - 30, h, ph) });
  for (const a of men) list.push({ Y: a.Y, f: () => man(ctx, cam, a, LIGHT_DUSK) });
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  K.motes(ctx, t, { n: 16, y0: 600, y1: 1700, col: '#ffd8a0', a: 0.2, r: [1, 2.4], rise: 6, seed: 33 });
}
function walkers(t) {
  return [[-330, LOOK.B, 64], [-520, LOOK.A, 92]].map(([X0, look, dy], k) => {
    const v = 150, t0 = 1.0, tDoor = t0 + -X0 / v, Y0 = FBO + dy;
    const a = { who: `W${k}`, X: X0 + (t - t0) * v, Y: Y0, facing: 1, look, sc: 1 };
    if (t > tDoor) { const u = io(t, tDoor, tDoor + 0.9); a.X = K.lerp(0, 8, u); a.Y = K.lerp(Y0, FBO + 4, u); a.sc = K.lerp(1, 0.9, u); a.alpha = 1 - K.sstep(0.5, 1, u); }
    a.pose = K.walkPose((t - t0) * v / MH, { lean: 0.05 });
    return a;
  });
}

// ------------------------------------------------------------------ from above: the platter
const TOPP = { x: W / 2, y: 1060, R: 330 };
// where each one sits, seen from above (A near-left, B near-right, C far-left, H far-right)
const DIRS = { A: [-0.72, 0.69], B: [0.72, 0.69], C: [-0.7, -0.71], H: [0.7, -0.71] };
function topPlatter(ctx, t, o = {}) {
  const { x, y, R } = TOPP, s = o.z || 1, rot = o.r || 0, drift = o.dy || 0;
  ctx.fillStyle = '#c4a068'; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(x, y + drift); ctx.rotate(rot); ctx.scale(s, s);
  ctx.drawImage(A.mat, -900, -1300, 1800, 2600);
  // the floor-cloth, the bread
  ctx.fillStyle = '#5a2a1a'; ctx.beginPath(); ctx.arc(6, 8, 560, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#8a3e28'; ctx.beginPath(); ctx.arc(0, 0, 560, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.rgba('#e8c27a', 0.7); ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, 500, 0, K.TAU); ctx.stroke();
  ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, 480, 0, K.TAU); ctx.stroke();
  for (let k = 0; k < 24; k++) { const a = (k / 24) * K.TAU; ctx.fillStyle = K.rgba('#e8c27a', 0.6); ctx.beginPath(); ctx.arc(Math.cos(a) * 528, Math.sin(a) * 528, 7, 0, K.TAU); ctx.fill(); }
  for (const [bx, by] of [[-410, 120], [400, -150]]) { ctx.fillStyle = '#9a6430'; ctx.beginPath(); ctx.arc(bx + 4, by + 5, 92, 0, K.TAU); ctx.fill(); ctx.fillStyle = '#d4a258'; ctx.beginPath(); ctx.arc(bx, by, 90, 0, K.TAU); ctx.fill(); ctx.fillStyle = K.rgba('#8a5428', 0.4); for (let k = 0; k < 9; k++) { ctx.beginPath(); ctx.arc(bx + Math.cos(k * 2.4) * 50, by + Math.sin(k * 2.4) * 50, 6, 0, K.TAU); ctx.fill(); } }
  // the platter: copper rim, the hollow, the food
  ctx.fillStyle = K.rgba('#000000', 0.35); ctx.beginPath(); ctx.arc(14, 18, R + 6, 0, K.TAU); ctx.fill();
  const rg = ctx.createLinearGradient(-R, -R, R, R); rg.addColorStop(0, '#f0b070'); rg.addColorStop(0.5, '#c47a3a'); rg.addColorStop(1, '#7a4420');
  ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(0, 0, R, 0, K.TAU); ctx.fill();
  const ig = ctx.createRadialGradient(-40, -50, 20, 0, 0, R * 0.86); ig.addColorStop(0, '#d08848'); ig.addColorStop(1, '#8a4c22');
  ctx.fillStyle = ig; ctx.beginPath(); ctx.arc(0, 0, R * 0.86, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.rgba('#ffe0b0', 0.35); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, R * 0.8, 0, K.TAU); ctx.stroke();
  for (let k = 0; k < 16; k++) { const a = (k / 16) * K.TAU; ctx.strokeStyle = K.rgba('#5a3018', 0.35); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(Math.cos(a) * R * 0.93, Math.sin(a) * R * 0.93, 9, 0, K.TAU); ctx.stroke(); }
  const f = foodLeft(t), fr = R * 0.78 * Math.sqrt(Math.max(0, f));
  if (fr > 2) {
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, fr, 0, K.TAU); ctx.clip();
    ctx.drawImage(FOOD, -fr * 1.0, -fr * 1.0, fr * 2, fr * 2); ctx.restore();
    ctx.strokeStyle = K.rgba('#a07040', 0.4); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, fr, 0, K.TAU); ctx.stroke();
  }
  // the lamp's reflections moving on the copper
  const gl = 0.5 + 0.2 * Math.sin(t * 1.3);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (const [a0, w0] of [[-2.3, 0.5], [0.9, 0.25]]) { ctx.strokeStyle = K.rgba('#ffe8c0', 0.3 * gl); ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, R * 0.93, a0 + 0.1 * Math.sin(t * 0.7), a0 + w0 + 0.1 * Math.sin(t * 0.7)); ctx.stroke(); }
  if (f < 0.05) for (let k = 0; k < 3; k++) { const a = -2.2 + k * 0.5 + 0.2 * Math.sin(t * 0.8 + k), r = R * (0.3 + 0.18 * k); K.glow(ctx, Math.cos(a) * r, Math.sin(a) * r, 60, '#ffe0b0', 0.18); }
  ctx.restore();
  // the right hands: from each one's side to the edge of the food in front of him, a take, back out
  if (o.hands) for (const who of ['C', 'H', 'A', 'B']) {
    const [dx, dy] = DIRS[who], look = LOOK[who];
    for (const t0 of BITES[who]) {
      const u = K.prog(t, t0 - 0.2, t0 + 1.1);
      if (u <= 0 || u >= 1) continue;
      const inn = io(u, 0, 0.38) * (1 - io(u, 0.62, 1)), take = pulse(u, 0.32, 0.42, 0.55, 0.65);
      const rEnd = Math.max(fr * 0.92, R * 0.35), rOut = 1150, side = who === 'A' || who === 'C' ? 1 : -1;
      const px = -dy * side * 30, py = dx * side * 30;   // a little to his right of the straight line
      const tip = [dx * K.lerp(rOut, rEnd, inn) + px, dy * K.lerp(rOut, rEnd, inn) + py], ang = Math.atan2(-dy, -dx);
      const L = 150, wrist = [tip[0] + dx * L * 0.98, tip[1] + dy * L * 0.98];
      ctx.strokeStyle = K.shade(look.robe, -0.1); ctx.lineCap = 'round'; ctx.lineWidth = 92;
      ctx.beginPath(); ctx.moveTo(wrist[0] + dx * 900, wrist[1] + dy * 900); ctx.lineTo(wrist[0] + dx * 60, wrist[1] + dy * 60); ctx.stroke();
      ctx.save(); ctx.globalAlpha = 0.3; ctx.translate(18, 26); handDetail(ctx, wrist[0], wrist[1], L, ang, '#000000', { curl: 0.25 + 0.6 * take }); ctx.restore();
      handDetail(ctx, wrist[0], wrist[1], L, ang, look.skin, { curl: 0.25 + 0.6 * take, flip: side < 0, trace: [take > 0.5 || u > 0.55 ? 1 : 0, u > 0.55 ? 1 : 0, u > 0.55 ? 0.8 : 0, 0] });
    }
  }
  ctx.restore();
  if (o.steam) steam(ctx, x, y - 40, 2.2, t, o.steam);
  // warm lamplight from the left, darker corners
  ctx.save(); ctx.globalCompositeOperation = 'multiply';
  const g = ctx.createRadialGradient(x - 380, y - 520, 200, x, y, 1500); g.addColorStop(0, 'rgba(255,244,226,1)'); g.addColorStop(1, 'rgba(110,70,60,1)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
  grade(ctx, '#ffd8a8', 0.14);
  K.motes(ctx, t, { n: 20, y0: 200, y1: 1800, col: '#ffe0a8', a: 0.22, r: [1, 2.6], rise: 4, seed: 63 });
}

// ------------------------------------------------------------------ the shots
const TOPC = [W / 2, 400];
const MEN = (t, o) => [stateC(t), stateH(t), stateA(t, o), stateB(t)];
// cover: four men round one platter in the lamplight; A holds up his right hand and looks at his fingers
function S0(ctx, t) {
  const ts = 19.2 + 0.2 * t;
  const cam = cl(-30 + 6 * t, 2.45 + 0.012 * t, 1600);
  room(ctx, cam, ts, { men: MEN(ts, { cover: true }) });
  // the fingers he looks at, drawn close (food still on them)
  const a = stateA(ts, { cover: true }); man(ctx, cam, a, LIGHT_LAMP);
  const hp = scr(a, a.pose.hands[1]);
  handDetail(ctx, hp[0] - 4, hp[1] + 6, 0.115 * a.s, -1.2, LOOK.A.skin, { curl: 0.15, trace: [1, 1, 0.8, 0.3] });
}
// dusk: the house, its door and window lit; the two guests walk in
function S1(ctx, t) {
  const u = io(t, 0.6, 6.6);
  outside(ctx, cl(K.lerp(-90, 30, u), K.lerp(0.84, 1.0, u), K.lerp(1840, 1790, u)), t, walkers(t));
}
// inside: the guests sit; the host brings the platter, sets it down, sits and invites them
function S2(ctx, t) {
  const cam = cl(kf(t, [[6.2, 70], [11.0, 30], [14.6, 0]]), kf(t, [[6.2, 1.55], [14.6, 1.95]]), kf(t, [[6.2, 1400], [14.6, 1450]]));
  room(ctx, cam, t, { men: MEN(t) });
}
// «إذا أكل أحدكم طعاما» from above: the right hands come in and take from the food
function S3(ctx, t) {
  topPlatter(ctx, t, { hands: true, z: kf(t, [[14.2, 0.98], [18.4, 1.1]]), r: K.lerp(0.04, -0.03, io(t, 14.2, 18.4)), steam: 1 - io(t, 16.5, 18.4) });
  ANCH.c1 = TOPC;
}
// the men eat (side view)
function S4(ctx, t) {
  const cam = cl(kf(t, [[18.0, -40], [21.2, 20]]), kf(t, [[18.0, 2.5], [21.2, 2.65]]), 1520);
  room(ctx, cam, t, { men: MEN(t) });
}
// «فلا يمسح يده» close: the hand-cloth; his hand comes, food still on his fingers, and stops above it
function S5(ctx, t) {
  const cam = cl(kf(t, [[20.8, -84], [25.0, -78]]), kf(t, [[20.8, 3.7], [25.0, 3.95]]), kf(t, [[20.8, 1270], [25.0, 1290]]));
  blurred(ctx, 6, (c) => room(c, cam, t, { men: MEN(t).filter((m) => m.who !== 'A') }));
  const a = stateA(t); man(ctx, cam, a, LIGHT_LAMP);
  const [cx, cy, z] = K.proj(cam, CLOTH.X, CLOTH.Y, 1); clothAt(ctx, cx, cy, z);
  const [bx, by] = K.proj(cam, BASIN.X, BASIN.Y, 1); basinAt(ctx, bx, by, z);
  const hp = scr(a, a.pose.hands[1]), sh = scr(a, [0.07, -0.4]), ang = Math.atan2(hp[1] - sh[1], hp[0] - sh[0]);
  handDetail(ctx, hp[0] - Math.cos(ang) * 0.02 * a.s, hp[1] - Math.sin(ang) * 0.02 * a.s, 0.11 * a.s, ang + 0.25, LOOK.A.skin, { curl: 0.35, trace: [1, 1, 0.9, 0.4] });
  ANCH.c2 = [W / 2, 300];
}
// «حتى يلعقها،» A raises his hand and cleans his fingers (medium)
function S6(ctx, t) {
  const cam = cl(kf(t, [[24.6, -95], [28.1, -105]]), kf(t, [[24.6, 3.0], [28.1, 3.15]]), kf(t, [[24.6, 1640], [28.1, 1650]]));
  blurred(ctx, 4, (c) => room(c, cam, t, { men: MEN(t).filter((m) => m.who !== 'A') }));
  const a = stateA(t); man(ctx, cam, a, LIGHT_LAMP);
  ANCH.c3 = TOPC;
}
// close: his fingers, clean now, in the lamplight
function S7(ctx, t) {
  const cam = cl(-120, 2.4, 1700);
  blurred(ctx, 14, (c) => room(c, cam, t, { men: MEN(t) }));
  ctx.fillStyle = K.rgba('#1a0e08', 0.25); ctx.fillRect(0, 0, W, H);
  const u = io(t, 27.6, 30.2), turn = Math.sin(t * 1.4) * 0.12;
  ctx.save(); ctx.translate(560 + 20 * u, 1290 - 50 * u); ctx.scale(1, 1);
  K.glow(ctx, -180, -380, 520, '#ffc070', 0.25);
  handDetail(ctx, 0, 140, 600, -Math.PI / 2 - 0.18 + turn, LOOK.A.skin, { curl: 0.12 + 0.05 * Math.sin(t * 2), spread: 0.09, sleeve: LOOK.A.robe });
  ctx.restore();
}
// «أو يلعقها» wide: each one sees to his own fingers
function S8(ctx, t) {
  const cam = cl(kf(t, [[29.8, 20], [33.6, 0]]), kf(t, [[29.8, 2.0], [33.6, 1.9]]), 1460);
  room(ctx, cam, t, { men: MEN(t) });
  ANCH.c4 = TOPC;
}
// he takes the jug and pours water over his right hand into the basin
function S9(ctx, t) {
  const cam = cl(kf(t, [[33.2, -76], [36.2, -66]]), kf(t, [[33.2, 2.9], [36.2, 3.05]]), kf(t, [[33.2, 1560], [36.2, 1560]]));
  room(ctx, cam, t, { men: MEN(t) });
}
// close: the water on his fingers, over the basin
function S9b(ctx, t) {
  const cam = cl(-60, 2.4, 1700);
  blurred(ctx, 14, (c) => room(c, cam, t, { men: MEN(t) }));
  ctx.fillStyle = K.rgba('#1a0e08', 0.22); ctx.fillRect(0, 0, W, H);
  // the basin below
  const bx = 560, by = 1560, bz = 6.2;
  basinAt(ctx, bx, by, bz);
  const rp = 0.5 + 0.5 * Math.sin(t * 6);
  for (let k = 0; k < 3; k++) { const q = ((t * 1.4 + k / 3) % 1); ctx.strokeStyle = K.rgba('#ffe8c8', 0.35 * (1 - q)); ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(bx + 20, by - 84, 40 + 150 * q, 8 + 30 * q, 0, 0, K.TAU); ctx.stroke(); }
  // the hand, palm turned a little up, rubbing under the stream
  const rub = Math.sin(t * 9) * 0.06;
  handDetail(ctx, 300, 1180, 430, 0.22 + rub, LOOK.A.skin, { curl: 0.18, spread: 0.08, sleeve: LOOK.A.robe });
  // the jug's spout and the stream
  jugAt(ctx, 900, 820, 2600, -1.0);
  const sx = 640, sy = 760;
  ctx.strokeStyle = K.rgba('#e6f4fa', 0.8); ctx.lineCap = 'round';
  for (let k = 0; k < 3; k++) {
    ctx.lineWidth = 16 - 4 * k; ctx.globalAlpha = 0.5 + 0.2 * k; ctx.beginPath(); ctx.moveTo(sx, sy);
    for (let s = 1; s <= 12; s++) { const v = s / 12; ctx.lineTo(sx - 60 * v + 5 * Math.sin(t * 18 + s + k) , sy + 380 * v); }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  K.emit(t, { rate: 30, life: 0.6, seed: 711 }, (age, i) => {
    const u = age / 0.6, px = 560 + (K.rnd(i, 712) - 0.5) * 220 + (K.rnd(i, 713) - 0.5) * 120 * u, py = 1160 + u * u * 380;
    ctx.fillStyle = K.rgba('#e6f4fa', 0.7 * (1 - u)); ctx.beginPath(); ctx.ellipse(px, py, 5, 8, 0, 0, K.TAU); ctx.fill();
  });
  K.glow(ctx, 560, 1140, 200, '#ffffff', 0.12 * rp);
}
// he dries his hands on the cloth
function S9c(ctx, t) {
  const cam = cl(kf(t, [[38.2, -86], [40.2, -76]]), kf(t, [[38.2, 3.0], [40.2, 2.9]]), 1640);
  room(ctx, cam, t, { men: MEN(t) });
}
// from above: the platter, wiped clean
function S10(ctx, t) {
  topPlatter(ctx, t, { z: kf(t, [[39.8, 1.25], [42.8, 1.12]]), r: K.lerp(-0.05, 0.02, io(t, 39.8, 42.8)) });
}
// the room in the lamplight (the hadith page comes over it)
function S11(ctx, t) {
  const u = io(t, 42.2, 55.0);
  room(ctx, cl(K.lerp(10, 0, u), K.lerp(2.2, 1.6, u), K.lerp(1560, 1500, u)), t, { men: MEN(t) });
}
const SHOTS = [[0, S0, 0], [1.0, S1, 0.9], [6.2, S2, 0.8], [14.4, S3, 0.6], [18.2, S4, 0.5], [21.0, S5, 0.5], [24.8, S6, 0.5], [27.9, S7, 0.5],
  [30.0, S8, 0.5], [33.3, S9, 0.5], [36.0, S9b, 0.4], [38.4, S9c, 0.4], [40.0, S10, 0.7], [42.4, S11, 0.8]];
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
  BUFX.setTransform(1, 0, 0, 1, 0, 0); BUFX.globalAlpha = 1; BUFX.globalCompositeOperation = 'source-over'; BUFX.filter = 'none';
  BUFX.clearRect(0, 0, W, H);
  Bf(BUFX, t);
  ctx.save(); ctx.globalAlpha = K.ease.inOutSine(u); ctx.drawImage(BUF, 0, 0); ctx.restore();
  if (u < 0.5) Object.assign(ANCH, keep);
}
function labelAt(key) { return ANCH[key] || null; }

export default {
  style: 'story_meal', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 860 }, hookBias: 0.06,
  endRegion: { top: 220, bottom: 1130 }, endBias: 0.2,
  scrim: 0.42, vignette: 0.5, grain: 0.045,
};
