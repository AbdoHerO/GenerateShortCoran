// h3596 «اللهم إني أسألك الهدى والتقى، والعفاف والغنى» (‘Abdullah ibn Mas‘ud; Muslim 2721) : STORY EPISODE for a
// SUPPLICATION (a saying: everyday situations, no named people, no claimed historical event). One day of a plain date
// farmer of a palm-grove village who lives the four words, built only from the hadith and its HadeethEnc explanation:
//   «الهدى: الطريق المستقيم من معرفة الحق والعمل به» · «التقى: امتثال الأوامر واجتناب النواهي»
//   · «العفاف: الكفّ عمّا لا يحل ولا يجمل من قول أو فعل» · «الغنى عن الخلق، بحيث لا يفتقر إلى أحد سوى ربِّه»
//   (+ the lesson: «شرف هذه الخصال … والحث على التخلق بها»).
//   0   cover: night at his mud house in the grove: he kneels on his mat by the lantern, hands raised (his supplication)
//   1   before dawn: wide over the palm-grove village; the mosque lamp is lit (the narrator line)
//   2   dawn: he steps out of his door, shuts it and walks to the mosque
//   3   morning in the arcade of the mosque: he sits at a book stand and reads   «اللهم إني أسألك الهدى» (knowing the truth)
//   4   he walks out along the path to his grove (acting on it: his day)
//   5   his palm: he hoes the earth around it; noon: he stops, leans the hoe on the palm (the mosque between the palms);
//       close on his hands in the water channel (ablution)   «والتقى» (the command: the prayer at its time); he goes
//   6   afternoon on the path: a passer-by's purse slips from his belt unnoticed; close: his feet stop, his hand picks it
//       up   «والعفاف» (keeping from what is not his); he hurries after the man and gives it back; the man, hand on chest
//   7   late afternoon: he carries home the dates of his own palm; sunset at his door: a few dates and water from his jug,
//       content   «والغنى» (needing no one)
//   8   night: on his mat by the lantern he raises his hands (his supplication); the camera rises over the dark palms
//       (the hadith page and the source come over it).
// Faceless adult men only (no women, no children). Nothing for Allah: His name exists only in the verbatim captions; no
// light, ray or sign comes from the sky (night shots have stars only, no moon; the sun never stands over the raised
// hands). Never the Prophet ﷺ. No text here: every string comes from render_data.
const MH = 360, GY = 300, FB = 236, HZ = 120, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX, LO, LOX, SC, SCX, TMP, TMPX;
const ANCH = {}, A = {};

// ------------------------------------------------------------------ the men
const LK = {
  A: { skin: '#bb8b66', beard: '#1e150e', robe: '#7d8a56', wrap: '#f5f0e4', wrapStyle: 'turban', trousers: '#4a4232', rolled: true },
  P: { skin: '#b28460', beard: '#6a5444', robe: '#8e4e3c', wrap: '#e6dcc6', wrapStyle: 'ghutra', trousers: '#4a3a30', bundle: '#7a6448' },
  M1: { skin: '#c09272', beard: '#3a2c22', robe: '#e6dcc8', robe2: '#6a5a44', cloak: true, wrap: '#f4efe4', wrapStyle: 'cap', trousers: '#5a4a3c' },
  M2: { skin: '#b88a66', beard: '#8a8278', robe: '#6f7f96', wrap: '#ece4d2', wrapStyle: 'turban', trousers: '#4a4a52' },
  M3: { skin: '#c49a78', beard: '#2a2018', robe: '#a8937a', wrap: '#e8e0d0', wrapStyle: 'turban', trousers: '#5a4a3c' },
  M4: { skin: '#b4865f', beard: '#2c241e', robe: '#d8cbb0', wrap: '#ddd6c6', wrapStyle: 'cap', trousers: '#4a4a40' },
};
LK.Ap = { ...LK.A, rolled: false };   // sleeves down (prayer, evening)

// ------------------------------------------------------------------ the village (world X; the men face +X = right)
const HOUSE = { x0: -1900, w: 520, h: 330, dx: 150, dw: 112, dh: 214 };
const DOOR_X = HOUSE.x0 + HOUSE.dx + HOUSE.dw / 2;                 // -1694
const LANT = { X: HOUSE.x0 + 300, Y: FB - 214 };                   // the peg of his lantern
const MAT = { x0: -1790, x1: -1520, Y: GY - 16 };
const SEAT_X = -1690;                                                // where he sits / kneels on the mat
const MOSQ = { x0: 1500, w: 720, h: 300, door: 250, minX: 600 };
const PALM_A = { X: 820, Y: FB + 44 };                              // his palm
const HOE_X = 560;
const PURSE_AT = { t: 36.0, X: 1488, land: 36.35 };
let BACKP = [], GROVEP = [], FGP = [], FARP = [], MIDP = [];

// ------------------------------------------------------------------ time of day (sky, far layers, grade of the near scene, light on the men)
const TOD = {
  night: { s0: '#040918', s1: '#0b1538', s2: '#17234f', s3: '#233064', far: '#121a3c', mid: '#18204a', field: '#1a2248', grade: '#46508c', star: 1, sunA: 0, sunX: 0.5, sunY: 500,
    haze: '#24305e', hazeA: 0.25, dir: 1, rim: '#ffc27a', rimA: 0.7, key: '#ffd8a0', keyA: 0.16, amb: '#141c44', ambA: 0.42, lamp: 1, win: 1, cloud: 0 },
  predawn: { s0: '#0f1638', s1: '#262e66', s2: '#5e5486', s3: '#a8828e', far: '#2e2e56', mid: '#3a3860', field: '#403c62', grade: '#7c7cae', star: 0.55, sunA: 0, sunX: 0.1, sunY: 30,
    haze: '#7a6488', hazeA: 0.35, dir: -1, rim: '#b8b8ff', rimA: 0.3, key: '#d8d8ff', keyA: 0.06, amb: '#2a2a58', ambA: 0.3, lamp: 0.8, win: 0.7, cloud: 0.2 },
  dawn: { s0: '#34447c', s1: '#7472a2', s2: '#de9e8a', s3: '#f7c690', far: '#6e6890', mid: '#80708a', field: '#8c7884', grade: '#ecc8c0', star: 0.08, sunA: 0.85, sunX: 0.1, sunY: 26,
    haze: '#eeb49a', hazeA: 0.42, dir: -1, rim: '#ffc8a0', rimA: 0.6, key: '#ffe0c0', keyA: 0.18, amb: '#4a3a5a', ambA: 0.1, lamp: 0.25, win: 0.2, cloud: 0.5 },
  morning: { s0: '#4a78b4', s1: '#8db2d6', s2: '#e2dcc6', s3: '#f2d6a8', far: '#98a2b6', mid: '#a8988a', field: '#c4ad8c', grade: '#fff3e4', star: 0, sunA: 1, sunX: 0.06, sunY: 430,
    haze: '#f0dcc0', hazeA: 0.3, dir: -1, rim: '#ffe0b0', rimA: 0.55, key: '#fff0d6', keyA: 0.2, amb: '#ffe8c4', ambA: 0.04, lamp: 0, win: 0, cloud: 0.6 },
  noon: { s0: '#3c6cac', s1: '#7ea8d2', s2: '#cde0ea', s3: '#eae6d6', far: '#a2aec0', mid: '#b4a490', field: '#d2bc96', grade: '#ffffff', star: 0, sunA: 0, sunX: 0.5, sunY: 900,
    haze: '#e8e6dc', hazeA: 0.28, dir: -1, rim: '#fff2d6', rimA: 0.35, key: '#fff6e6', keyA: 0.22, amb: '#fff0dc', ambA: 0.03, lamp: 0, win: 0, cloud: 0.5 },
  after: { s0: '#5078ae', s1: '#a0b8cc', s2: '#eed2a4', s3: '#f2c286', far: '#a49aa6', mid: '#b09478', field: '#cfac80', grade: '#ffe6c4', star: 0, sunA: 1, sunX: 0.92, sunY: 430,
    haze: '#f0c890', hazeA: 0.42, dir: 1, rim: '#ffcb8c', rimA: 0.65, key: '#fff0d2', keyA: 0.2, amb: '#ffe0b8', ambA: 0.05, lamp: 0, win: 0, cloud: 0.5 },
  gold: { s0: '#5674a8', s1: '#a8b0c0', s2: '#f2c690', s3: '#f6b06e', far: '#a08c96', mid: '#a8866c', field: '#c89c70', grade: '#ffd6a6', star: 0, sunA: 1, sunX: 0.9, sunY: 250,
    haze: '#f4b878', hazeA: 0.5, dir: 1, rim: '#ffb870', rimA: 0.78, key: '#ffe6c0', keyA: 0.22, amb: '#ffd0a0', ambA: 0.06, lamp: 0, win: 0, cloud: 0.4 },
  sunset: { s0: '#2e4076', s1: '#7e6498', s2: '#ea9874', s3: '#ffc282', far: '#76628a', mid: '#88686c', field: '#a07a6c', grade: '#f0b48e', star: 0.05, sunA: 1, sunX: 0.9, sunY: 90,
    haze: '#f6aa7a', hazeA: 0.5, dir: 1, rim: '#ffac68', rimA: 0.82, key: '#ffd8b0', keyA: 0.2, amb: '#6a4a5a', ambA: 0.1, lamp: 0.35, win: 0.3, cloud: 0.35 },
};
const lightOf = (P) => ({ dir: P.dir, rim: P.rim, rimA: P.rimA, key: P.key, keyA: P.keyA, amb: P.amb, ambA: P.ambA, shadow: '#1c1428', tex: 0.12 });

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k) => K.keys(t, k, K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const breathe = (t, ph = 0) => 0.005 * Math.sin(t * 1.9 + ph);
const REST = [[-0.02, -0.5], [0.02, -0.49]];
const cl = (X, z, sy, Y = GY) => ({ x: X, y: 0, z, hy: sy - Y * z, cx: W / 2 });
const hzOf = (cam) => cam.hy + HZ * cam.z;
function projF(cam, X, Yr, p) { const zp = 1 + (cam.z - 1) * p; return [cam.cx + (X - cam.x * p) * zp, hzOf(cam) + Yr * zp, zp]; }
function gmul(hex, g) { const a = K.rgba(hex, 1).match(/\d+/g).map(Number), b = K.rgba(g, 1).match(/\d+/g).map(Number); return '#' + a.slice(0, 3).map((v, i) => Math.round((v * b[i]) / 255).toString(16).padStart(2, '0')).join(''); }
function turn(t, a, from, to, d = 0.3) {
  if (t <= a) return from; if (t >= a + d) return to;
  const f = K.lerp(from, to, (1 - Math.cos(Math.PI * (t - a) / d)) / 2);
  return Math.sign(f || to) * Math.max(0.14, Math.abs(f));
}
function man(ctx, cam, a, L) {
  const [x, y, z] = K.proj(cam, a.X, a.Y, 1), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  a.sx = x; a.sy = y; a.s = s;
  if (x < -s || x > W + s || al <= 0.01) return a;
  K.figure(ctx, x, y, s, a.facing, a.pose, a.look, L, { shadowA: 0.36 * al, alpha: al });
  return a;
}
function handPt(a, i) { const h = a.pose._hands[i]; return [a.sx + a.facing * h[0] * a.s, a.sy + h[1] * a.s]; }
const above = (a, k = 0.06) => [a.sx + a.facing * 0.02 * a.s, a.sy - a.s * (a.pose.mode === 'stand' ? 1.0 : a.pose.mode === 'sit' ? 0.78 : 0.82) - k * a.s - 24];
function soft(dst, q, fn) {
  LOX.setTransform(1, 0, 0, 1, 0, 0); LOX.globalAlpha = 1; LOX.globalCompositeOperation = 'source-over'; LOX.clearRect(0, 0, LO.width, LO.height);
  LOX.setTransform(q, 0, 0, q, 0, 0); fn(LOX); LOX.setTransform(1, 0, 0, 1, 0, 0);
  dst.save(); dst.imageSmoothingEnabled = true; dst.imageSmoothingQuality = 'high';
  dst.drawImage(LO, 0, 0, W * q, H * q, 0, 0, W, H); dst.restore();
}
function grade(ctx, col, a, mode = 'multiply') { ctx.save(); ctx.globalCompositeOperation = mode; ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); ctx.restore(); }

// ------------------------------------------------------------------ painting (setup)
function wallTex(x, w, h, col, seed, dens = 240) {
  for (let i = 0; i < (w * h) / dens; i++) {
    const cx = K.rnd(i, seed) * w, cy = -K.rnd(i, seed + 1) * h;
    K.dab(x, cx, cy, 18 + K.rnd(i, seed + 2) * 60, 3 + K.rnd(i, seed + 3) * 7, (K.rnd(i, seed + 4) - 0.5) * 0.25, K.shade(col, (K.rnd(i, seed + 5) - 0.5) * 0.16), 0.3, i + seed * 1000, 3);
  }
}
function pointedArch(x, a, b, spring, top) {
  x.moveTo(a, spring); x.quadraticCurveTo(a + (b - a) * 0.04, top + (spring - top) * 0.25, (a + b) / 2, top);
  x.quadraticCurveTo(b - (b - a) * 0.04, top + (spring - top) * 0.25, b, spring);
}
// his mud house: plastered mud brick, palm-trunk beam ends under the parapet, a plank door, a small shuttered window
function paintHouse() {
  const { w, h, dx, dw, dh } = HOUSE, pad = 20;
  const [c, x] = K.mk((w + 2 * pad) * PS, (h + 46) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, (h + 40) * PS);
  const col = '#cfa57a';
  x.fillStyle = col; x.beginPath(); x.moveTo(-4, 6); x.lineTo(-2, -h + 26);
  for (let u = 0; u <= w; u += 10) x.lineTo(u, -h + 4 * Math.sin(u / 41) + 5 * (K.rnd(u, 61) - 0.5));
  x.lineTo(w + 3, -h + 30); x.lineTo(w + 4, 6); x.closePath(); x.fill();
  x.save(); x.clip(); wallTex(x, w, h, col, 611, 200);
  // the plaster fallen off in patches (bricks)
  for (const [px, py, pw, ph] of [[60, -90, 90, 50], [420, -270, 80, 46], [330, -60, 70, 40]]) {
    x.save(); x.beginPath(); x.ellipse(px, py, pw / 2, ph / 2, 0, 0, K.TAU); x.clip();
    x.fillStyle = '#a67e58'; x.fillRect(px - pw, py - ph, pw * 2, ph * 2);
    x.strokeStyle = K.rgba('#5a3a22', 0.5); x.lineWidth = 1.6;
    for (let r = -3; r <= 3; r++) { const yy = py + r * 12; x.beginPath(); x.moveTo(px - pw, yy); x.lineTo(px + pw, yy); x.stroke(); for (let b = -3; b <= 3; b++) { const xx = px + (b + (r % 2) * 0.5) * 26; x.beginPath(); x.moveTo(xx, yy); x.lineTo(xx, yy + 12); x.stroke(); } }
    x.restore();
  }
  // weathering: darker at the foot, rain streaks under the parapet
  const fg = x.createLinearGradient(0, -60, 0, 0); fg.addColorStop(0, K.rgba('#5a3a22', 0)); fg.addColorStop(1, K.rgba('#5a3a22', 0.3));
  x.fillStyle = fg; x.fillRect(-4, -60, w + 8, 66);
  for (let k = 0; k < 14; k++) { const u = 20 + K.rnd(k, 62) * (w - 40); x.fillStyle = K.rgba('#6a4a30', 0.12); x.fillRect(u, -h + 30, 3 + K.rnd(k, 63) * 4, 40 + K.rnd(k, 64) * 70); }
  x.restore();
  // beam ends (palm trunks) under the parapet
  for (let u = 30; u < w - 10; u += 58) { x.fillStyle = '#6a4a30'; x.beginPath(); x.ellipse(u, -h + 44, 11, 9, 0, 0, K.TAU); x.fill(); x.fillStyle = '#8a6646'; x.beginPath(); x.ellipse(u - 2, -h + 43, 6, 5, 0, 0, K.TAU); x.fill(); }
  // the door frame (a lintel of palm wood); the dark doorway (the leaf is drawn per frame)
  x.fillStyle = '#7a5838'; x.fillRect(dx - 16, -dh - 22, dw + 32, 18);
  x.fillStyle = '#3a2416'; x.fillRect(dx - 6, -dh - 4, dw + 12, dh + 6);
  x.fillStyle = '#1e120a'; x.fillRect(dx, -dh, dw, dh + 2);
  x.fillStyle = '#9a7a56'; x.fillRect(dx - 12, -4, dw + 24, 8);
  // the window (wooden frame, a dark opening; lit per frame at night)
  x.fillStyle = '#6a4a30'; x.fillRect(388, -262, 86, 82);
  x.fillStyle = '#20140c'; x.fillRect(398, -252, 66, 62);
  x.strokeStyle = '#6a4a30'; x.lineWidth = 5; x.beginPath(); x.moveTo(431, -252); x.lineTo(431, -190); x.stroke();
  // the peg for his lantern and the water jar by the door
  x.fillStyle = '#5a3a22'; x.fillRect(296, -218, 8, 14);
  x.fillStyle = '#9a5a36'; x.beginPath(); x.ellipse(306, -40, 30, 40, 0, 0, K.TAU); x.fill(); x.fillRect(292, -96, 28, 22);
  x.fillStyle = K.rgba('#ffffff', 0.12); x.beginPath(); x.ellipse(296, -50, 7, 18, 0, 0, K.TAU); x.fill();
  return { c, X0: HOUSE.x0 - pad, Y0: FB - h - 40, w: w + 2 * pad, h: h + 46 };
}
// the village mosque: whitewashed mud, crenellations, an arched door, a square minaret with a small lamp window
function paintMosque() {
  const { w, h, door, minX } = MOSQ, pad = 20, top = 620;
  const [c, x] = K.mk((w + 2 * pad) * PS, (top + 40) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, top * PS);
  const col = '#e8dcc4';
  x.fillStyle = col; x.fillRect(0, -h, w, h + 6);
  x.save(); x.beginPath(); x.rect(0, -h, w, h + 6); x.clip(); wallTex(x, w, h, col, 721, 220);
  const fg = x.createLinearGradient(0, -50, 0, 0); fg.addColorStop(0, K.rgba('#8a6a46', 0)); fg.addColorStop(1, K.rgba('#8a6a46', 0.3)); x.fillStyle = fg; x.fillRect(0, -50, w, 56);
  x.restore();
  for (let u = 0; u < w; u += 40) { x.fillStyle = K.shade(col, 0.05); x.beginPath(); x.moveTo(u + 6, -h); x.lineTo(u + 6, -h - 18); x.lineTo(u + 20, -h - 32); x.lineTo(u + 34, -h - 18); x.lineTo(u + 34, -h); x.closePath(); x.fill(); }
  x.fillStyle = '#b8794a'; x.fillRect(0, -h + 30, w, 8);
  // the arched door
  const dw = 130, dh = 230;
  x.fillStyle = '#c9b48e'; x.beginPath(); x.moveTo(door - dw / 2 - 18, 0); x.lineTo(door - dw / 2 - 18, -dh * 0.66); pointedArch(x, door - dw / 2 - 18, door + dw / 2 + 18, -dh * 0.66, -dh - 30); x.lineTo(door + dw / 2 + 18, 0); x.closePath(); x.fill();
  x.fillStyle = '#4a3020'; x.beginPath(); x.moveTo(door - dw / 2, 0); x.lineTo(door - dw / 2, -dh * 0.66); pointedArch(x, door - dw / 2, door + dw / 2, -dh * 0.66, -dh); x.lineTo(door + dw / 2, 0); x.closePath(); x.fill();
  // two small arched windows
  for (const wx of [90, 420]) { x.fillStyle = '#3a2a1c'; x.beginPath(); x.roundRect(wx - 22, -200, 44, 80, [22, 22, 2, 2]); x.fill(); }
  // the minaret: square, a lamp window, a small balcony, a squat top
  const mw = 110, mt = -580;
  const mg = x.createLinearGradient(minX - mw / 2, 0, minX + mw / 2, 0); mg.addColorStop(0, K.shade(col, 0.06)); mg.addColorStop(0.6, col); mg.addColorStop(1, K.shade(col, -0.14));
  x.fillStyle = mg; x.fillRect(minX - mw / 2, mt, mw, -mt + 4);
  x.save(); x.beginPath(); x.rect(minX - mw / 2, mt, mw, -mt); x.clip(); wallTex(x, mw + 200, -mt, col, 731, 260); x.restore();
  x.fillStyle = '#b8794a'; x.fillRect(minX - mw / 2, -400, mw, 7);
  x.fillStyle = K.shade(col, 0.08); x.fillRect(minX - mw / 2 - 16, mt + 30, mw + 32, 14);
  for (let u = minX - mw / 2 - 12; u < minX + mw / 2 + 12; u += 14) { x.fillStyle = K.shade(col, -0.06); x.fillRect(u, mt - 4, 7, 34); }
  x.fillStyle = K.shade(col, 0.08); x.fillRect(minX - mw / 2 - 16, mt - 10, mw + 32, 8);
  x.fillStyle = col; x.fillRect(minX - mw / 2 + 14, mt - 70, mw - 28, 62);
  x.fillStyle = '#d6c4a0'; x.beginPath(); x.moveTo(minX - mw / 2 + 8, mt - 70); x.lineTo(minX, mt - 118); x.lineTo(minX + mw / 2 - 8, mt - 70); x.closePath(); x.fill();
  x.fillStyle = '#3a2a1c'; x.beginPath(); x.roundRect(minX - 13, -300, 26, 52, [13, 13, 2, 2]); x.fill();
  x.beginPath(); x.roundRect(minX - 12, mt - 60, 24, 42, [12, 12, 2, 2]); x.fill();
  return { c, X0: MOSQ.x0 - pad, Y0: FB - top, w: w + 2 * pad, h: top + 40 };
}
function paintLane() {
  const [c, x] = K.mk(2400, 1500);
  const g = x.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, '#d2b690'); g.addColorStop(0.3, '#c9ad84'); g.addColorStop(1, '#a4875f');
  x.fillStyle = g; x.fillRect(0, 0, 2400, 1500);
  for (let i = 0; i < 900; i++) {
    const cx = K.rnd(i, 301) * 2400, cy = Math.pow(K.rnd(i, 302), 0.9) * 1500, L = (20 + K.rnd(i, 303) * 70) * (0.6 + cy / 900);
    for (const ox of [-2400, 0, 2400]) K.dab(x, cx + ox, cy, L, 3 + cy / 300, 0, K.shade('#c2a67c', (K.rnd(i, 304) - 0.5) * 0.22), 0.25, i + 3000, 3);
  }
  for (let i = 0; i < 260; i++) {
    const cx = K.rnd(i, 305) * 2400, cy = 10 + Math.pow(K.rnd(i, 306), 0.8) * 1480, r = (1.2 + K.rnd(i, 307) * 2.4) * (0.6 + cy / 900);
    x.fillStyle = K.rgba('#5a4026', 0.22); x.beginPath(); x.ellipse(cx + r * 0.3, cy + r * 0.3, r * 1.3, r * 0.6, 0, 0, K.TAU); x.fill();
    x.fillStyle = K.shade('#a88a66', (K.rnd(i, 308) - 0.5) * 0.4); x.beginPath(); x.ellipse(cx, cy, r * 1.2, r * 0.7, 0, 0, K.TAU); x.fill();
  }
  // the beaten track of the path (lighter, worn by feet) between y 40 and 150
  const tg = x.createLinearGradient(0, 20, 0, 170); tg.addColorStop(0, K.rgba('#e8d2aa', 0)); tg.addColorStop(0.5, K.rgba('#e8d2aa', 0.35)); tg.addColorStop(1, K.rgba('#e8d2aa', 0));
  x.fillStyle = tg; x.fillRect(0, 20, 2400, 150);
  const sh = x.createLinearGradient(0, 0, 0, 40); sh.addColorStop(0, K.rgba('#2a1608', 0.3)); sh.addColorStop(1, K.rgba('#2a1608', 0));
  x.fillStyle = sh; x.fillRect(0, 0, 2400, 40);
  return c;
}
// the arcade of the mosque (inside, morning): open pointed arches onto the bright court, columns, a palm-beam ceiling
const ARC = { x0: -1500, w: 3000, h: 1200 };
function paintArcade() {
  const { w, h } = ARC, pad = 10;
  const [c, x] = K.mk((w + 2 * pad) * PS, (h + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, h * PS);
  const wall = '#dcbf94';
  x.fillStyle = wall; x.fillRect(0, -h, w, h + 6);
  wallTex(x, w, h, wall, 841, 260);
  // the ceiling: palm trunks across, fronds between (dark)
  x.fillStyle = '#3e2a1a'; x.fillRect(0, -h, w, 330);
  for (let u = 0; u < w; u += 70) { x.fillStyle = '#5e4028'; x.fillRect(u + 6, -h, 40, 330); x.fillStyle = K.rgba('#000000', 0.25); x.fillRect(u + 34, -h, 10, 330); }
  x.fillStyle = '#7a5a3a'; x.fillRect(0, -h + 320, w, 26);
  // the arches open onto the court (cut out: the court is painted behind per frame)
  for (let k = 0; k < 11; k++) {
    const X = k * 290 + 60, a = X - 110, b = X + 110, top = -620, spring = -440;
    x.save(); x.globalCompositeOperation = 'destination-out';
    x.beginPath(); x.moveTo(a, 2); x.lineTo(a, spring); pointedArch(x, a, b, spring, top); x.lineTo(b, 2); x.closePath(); x.fill(); x.restore();
    x.strokeStyle = '#b89464'; x.lineWidth = 10; x.beginPath(); x.moveTo(a - 4, 0); x.lineTo(a - 4, spring); pointedArch(x, a - 4, b + 4, spring, top - 6); x.lineTo(b + 4, 0); x.stroke();
    x.strokeStyle = K.rgba('#7a5a36', 0.5); x.lineWidth = 3; x.beginPath(); x.moveTo(a - 10, 0); x.lineTo(a - 10, spring); pointedArch(x, a - 10, b + 10, spring, top - 14); x.lineTo(b + 10, 0); x.stroke();
  }
  x.fillStyle = '#b8794a'; x.fillRect(0, -700, w, 10);
  x.fillStyle = '#a88a62'; x.fillRect(0, -26, w, 28);
  return { c, X0: ARC.x0 - pad, Y0: FB - h, w: w + 2 * pad, h: h + 6 };
}
function paintMats() {
  const [c, x] = K.mk(2400, 1500);
  x.fillStyle = '#b89660'; x.fillRect(0, 0, 2400, 1500);
  for (let r = 0; r < 1500; r += 300) {
    for (let i = 0; i < 300; i++) K.dab(x, K.rnd(i + r, 851) * 2400, r + K.rnd(i + r, 852) * 300, 40 + K.rnd(i, 853) * 80, 2 + K.rnd(i, 854) * 3, 0, K.shade('#b89660', (K.rnd(i + r, 855) - 0.5) * 0.18), 0.3, i + r * 7 + 17000, 3);
    x.strokeStyle = K.rgba('#7a5a30', 0.35); x.lineWidth = 2;
    for (let u = 0; u < 2400; u += 12) { x.beginPath(); x.moveTo(u, r); x.lineTo(u, r + 290); x.stroke(); }
    x.fillStyle = '#7a4a2a'; x.fillRect(0, r + 290, 2400, 10);
  }
  return c;
}

function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H); [LO, LOX] = K.mk(W / 2, H / 2); [SC, SCX] = K.mk(W, H); [TMP, TMPX] = K.mk(W, H);
  A.house = paintHouse(); A.mosque = paintMosque(); A.lane = paintLane(); A.arcade = paintArcade(); A.mats = paintMats();
  A.clouds = K.paintSky({ w: 2160, h: 900, seed: 77, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.25, y1: 0.85, cover: 0.28, col: '#d6c8d0', lit: '#fff6ea', litBottom: 0.7, sx: 760, sy: 60, flat: false } });
  // palms: behind the path (back), in the grove by the path (with dates), and a few close to the lens
  for (let i = 0, X = -2700; X < 3100; i++) {
    X += K.rr(i, 11, 150, 240);
    if (X > HOUSE.x0 - 40 && X < HOUSE.x0 + HOUSE.w + 30) continue;
    if (X > MOSQ.x0 - 40 && X < MOSQ.x0 + MOSQ.w + 40) continue;
    BACKP.push({ X, Y: FB - K.rr(i, 12, 4, 30), h: K.rr(i, 13, 560, 720), ph: K.rr(i, 14, 0, 6), lean: K.rr(i, 15, -0.08, 0.08), dates: K.rnd(i, 16) < 0.5 && X > -1300 && X < 1450 });
  }
  BACKP.push({ X: HOUSE.x0 + 70, Y: FB - 40, h: 760, ph: 2.2, lean: -0.05, dates: false });
  for (const [X, h, ph, lean] of [[-1180, 640, 0.4, 0.05], [-760, 690, 1.7, -0.04], [-360, 620, 2.9, 0.06], [80, 700, 3.6, -0.05], [450, 650, 4.4, 0.04], [PALM_A.X, 720, 5.1, -0.03], [1180, 660, 0.9, 0.05]])
    GROVEP.push({ X, Y: FB + 40 + (X === PALM_A.X ? 4 : K.rnd(X | 0, 17) * 10), h, ph, lean, dates: true });
  FGP = [{ X: -2400, Y: GY + 190, h: 1100, ph: 0.6, lean: 0.06 }, { X: -1150, Y: GY + 210, h: 1150, ph: 2.1, lean: -0.05 }, { X: 300, Y: GY + 200, h: 1120, ph: 3.3, lean: 0.04 }, { X: 2500, Y: GY + 200, h: 1100, ph: 1.4, lean: -0.04 }];
  for (let j = 0; j < 110; j++) FARP.push({ X: -6000 + j * 110 + K.rr(j, 21, -40, 40), h: K.rr(j, 22, 90, 170), ph: K.rr(j, 23, 0, 6), gap: K.rnd(j, 24) < 0.12 });
  for (let j = 0, X = -4500; X < 4500; j++) {
    const r = K.rnd(j, 31), type = r < 0.62 ? 'palm' : 'house';
    MIDP.push({ X, type, h: type === 'palm' ? K.rr(j, 32, 200, 300) : K.rr(j, 33, 70, 150), w: K.rr(j, 34, 110, 230), ph: K.rr(j, 35, 0, 6) });
    X += type === 'palm' ? K.rr(j, 36, 60, 150) : K.rr(j, 37, 140, 260);
  }
}

// ------------------------------------------------------------------ drawing the village
function palmShape(ctx, px, py, hh, z, t, ph, lean, leaf, leafD, trunk, o = {}) {
  const sway = Math.sin(t * 0.8 + ph) * 0.5 + Math.sin(t * 1.9 + ph) * 0.2;
  const tx = px + lean * hh + sway * 5 * z, ty = py - hh;
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = trunk; ctx.lineWidth = Math.max(2, 26 * z * (o.thick || 1));
  ctx.beginPath(); ctx.moveTo(px, py); ctx.quadraticCurveTo(px + lean * hh * 0.2 + 26 * z, py - hh * 0.5, tx, ty); ctx.stroke();
  if (!o.flat) {
    ctx.strokeStyle = K.rgba('#000000', 0.22); ctx.lineWidth = Math.max(1, 3 * z);
    for (let k = 1; k < 16; k++) { const u = k / 16, cx = K.lerp(px, tx, u) + Math.sin(u * Math.PI) * 12 * z, cy = K.lerp(py, ty, u), w = 12 * z * (o.thick || 1); ctx.beginPath(); ctx.moveTo(cx - w, cy); ctx.lineTo(cx + w, cy - 5 * z); ctx.stroke(); }
  }
  // the date clusters hanging under the crown
  if (o.dates) for (let k = 0; k < 4; k++) {
    const a = (k / 3 - 0.5) * 2.0, cx = tx + Math.sin(a) * 46 * z, cy = ty + 40 * z + Math.abs(Math.cos(a)) * 18 * z;
    ctx.strokeStyle = o.dateS; ctx.lineWidth = Math.max(1, 4 * z); ctx.beginPath(); ctx.moveTo(tx + Math.sin(a) * 14 * z, ty + 10 * z); ctx.quadraticCurveTo(cx, cy - 26 * z, cx, cy); ctx.stroke();
    ctx.fillStyle = o.date; ctx.beginPath(); ctx.ellipse(cx, cy + 16 * z, 22 * z, 30 * z, a * 0.2, 0, K.TAU); ctx.fill();
    ctx.fillStyle = o.dateL; for (let q = 0; q < 6; q++) { ctx.beginPath(); ctx.arc(cx + (K.rnd(q, k + 41) - 0.5) * 26 * z, cy + 6 * z + K.rnd(q, k + 42) * 26 * z, 4.5 * z, 0, K.TAU); ctx.fill(); }
  }
  for (let k = 0; k < 13; k++) {
    const a = -Math.PI / 2 + (k / 12 - 0.5) * 3.9 + sway * 0.05 * (k % 2 ? 1 : -1), L = (170 + 46 * ((k * 7) % 3)) * z * (o.scale || 1);
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.55 + L * 0.36;
    ctx.fillStyle = k % 2 ? leaf : leafD;
    ctx.beginPath(); ctx.moveTo(tx, ty);
    ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.6, ty + Math.sin(a) * L * 0.6 - L * 0.18, ex, ey);
    ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.5, ty + Math.sin(a) * L * 0.5 + L * 0.04, tx, ty + 5 * z); ctx.fill();
    if (!o.flat) {
      // leaflets: a saw edge along the frond
      ctx.strokeStyle = k % 2 ? leafD : leaf; ctx.lineWidth = Math.max(1, 2.4 * z);
      ctx.beginPath(); for (let q = 2; q < 9; q++) { const u = q / 9, bx = tx + Math.cos(a) * L * u, by = ty + Math.sin(a) * L * u * 0.62 + L * 0.3 * u * u - L * 0.12 * Math.sin(u * Math.PI); ctx.moveTo(bx, by); ctx.lineTo(bx + Math.cos(a + 0.9) * 22 * z, by + Math.sin(a + 0.9) * 22 * z + 8 * z); } ctx.stroke();
    }
  }
  ctx.restore();
  return [tx, ty];
}
function palm(ctx, cam, t, p, P, o = {}) {
  const [px, py, z] = K.proj(cam, p.X, p.Y, 1), hh = p.h * z;
  if (px < -420 * z || px > W + 420 * z) return null;
  if (P.sunA > 0.4 && !o.noShadow) { ctx.save(); ctx.globalAlpha = 0.18; ctx.translate(px, py); ctx.transform(1, 0, (P.sunX - 0.5) * -2.4, 0.1, 0, 0); ctx.drawImage(K.glowSprite('#1a0e06'), -60 * z, -hh, 120 * z, hh); ctx.restore(); }
  ctx.fillStyle = K.rgba('#5a4026', 0.35); ctx.beginPath(); ctx.ellipse(px + 6 * z, py, 46 * z, 9 * z, 0, 0, K.TAU); ctx.fill();
  const g = o.g || ((c) => c);
  return palmShape(ctx, px, py, hh, z, t, p.ph, p.lean, g('#5a7a3e'), g('#3e5a2a'), g('#7a5a3c'), { dates: p.dates, date: g('#c0602a'), dateL: g('#e08a3a'), dateS: g('#9a6a30'), thick: o.thick });
}
function farLayers(ctx, cam, t, P) {
  const hz = hzOf(cam);
  // fields between the horizon and the village
  const fg = ctx.createLinearGradient(0, hz, 0, hz + 260 * cam.z); fg.addColorStop(0, K.mix(P.s3, P.field, 0.5)); fg.addColorStop(1, P.field);
  ctx.fillStyle = fg; ctx.fillRect(0, hz, W, H - hz);
  // far palm canopy line (p .3)
  ctx.save(); ctx.fillStyle = P.far; ctx.strokeStyle = P.far;
  for (const f of FARP) {
    if (f.gap) continue;
    const [x, y, zp] = projF(cam, f.X, 30, 0.3), h = f.h * zp * 0.55;
    if (x < -120 || x > W + 120) continue;
    ctx.lineWidth = Math.max(1.5, 6 * zp); ctx.beginPath(); ctx.moveTo(x, y + 2); ctx.lineTo(x + 3 * zp, y - h); ctx.stroke();
    for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k / 6 - 0.5) * 3.4, L = 46 * zp; ctx.beginPath(); ctx.moveTo(x + 3 * zp, y - h); ctx.quadraticCurveTo(x + Math.cos(a) * L * 0.6, y - h + Math.sin(a) * L * 0.6 - 8 * zp, x + Math.cos(a) * L, y - h + Math.sin(a) * L * 0.5 + L * 0.3); ctx.lineTo(x + 3 * zp, y - h + 4 * zp); ctx.fill(); }
  }
  ctx.fillRect(0, projF(cam, 0, 30, 0.3)[1], W, 6);
  ctx.restore();
  K.haze(ctx, projF(cam, 0, 26, 0.3)[1], 70 * cam.z + 30, P.haze, P.hazeA);
  // the middle distance (p .6): palms and low mud houses
  ctx.save();
  for (const m of MIDP) {
    const [x, y, zp] = projF(cam, m.X, 58, 0.6);
    if (x < -260 || x > W + 260) continue;
    if (m.type === 'house') {
      const w = m.w * zp * 0.7, h = m.h * zp * 0.7;
      ctx.fillStyle = P.mid; ctx.fillRect(x, y - h, w, h + 3);
      ctx.fillStyle = K.shade(P.mid, P.dir > 0 ? -0.08 : 0.08); ctx.fillRect(x + w * 0.62, y - h, w * 0.38, h + 3);
      if (P.win > 0.05 && K.rnd(m.X | 0, 38) < 0.3) { ctx.fillStyle = K.rgba('#ffcf80', 0.8 * P.win); ctx.fillRect(x + w * 0.3, y - h * 0.62, 5 * zp, 6 * zp); }
    } else {
      ctx.strokeStyle = P.mid; ctx.fillStyle = P.mid;
      const h = m.h * zp * 0.6, sw = Math.sin(t * 0.7 + m.ph) * 2 * zp;
      ctx.lineWidth = Math.max(1.5, 8 * zp); ctx.beginPath(); ctx.moveTo(x, y + 2); ctx.lineTo(x + 4 * zp + sw, y - h); ctx.stroke();
      for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + (k / 8 - 0.5) * 3.6, L = 66 * zp, hx = x + 4 * zp + sw, hy = y - h; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.quadraticCurveTo(hx + Math.cos(a) * L * 0.6, hy + Math.sin(a) * L * 0.6 - 10 * zp, hx + Math.cos(a) * L, hy + Math.sin(a) * L * 0.5 + L * 0.3); ctx.lineTo(hx, hy + 5 * zp); ctx.fill(); }
    }
  }
  ctx.restore();
  K.haze(ctx, projF(cam, 0, 52, 0.6)[1], 60 * cam.z + 20, P.haze, P.hazeA * 0.7);
}
function sky(ctx, cam, t, P) {
  const hz = hzOf(cam), g = ctx.createLinearGradient(0, hz - 1600, 0, hz + 10);
  g.addColorStop(0, P.s0); g.addColorStop(0.45, P.s1); g.addColorStop(0.82, P.s2); g.addColorStop(1, P.s3);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, Math.max(0, hz + 12));
  if (P.star > 0.01) K.stars(ctx, t, { n: 170, y0: 0, y1: Math.max(200, hz - 120), a: P.star, seed: 7, ox: -cam.x * 0.02 });
  if (P.sunA > 0.01 && P.sunY < 800) {
    const sx = P.sunX * W - cam.x * 0.015, sy = hz - P.sunY;
    K.glow(ctx, sx, sy, 620, P.s3, 0.4 * P.sunA); K.sun(ctx, sx, sy, 32, P.sunA, { col: '#fff3d6', halo: P.s3 });
  }
  if (P.cloud > 0.01) { const c = A.clouds, cw = c.width, drift = -(t * 9 + cam.x * 0.03); ctx.save(); ctx.globalAlpha = 0.55 * P.cloud; for (let x = ((drift % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(c, x, hz - 1350, cw, c.height); ctx.restore(); }
}
function doorLeaf(ctx, cam, open) {
  // the plank leaf hinged on the doorway's left side, swinging inwards (open 0..1)
  const x0 = HOUSE.x0 + HOUSE.dx, [lx, ty, z] = K.proj(cam, x0, FB - HOUSE.dh, 1), [, by] = K.proj(cam, x0, FB, 1);
  const w = HOUSE.dw * z * Math.max(0.12, Math.cos(open * 1.35));
  ctx.fillStyle = K.mix('#7a5236', '#4a3020', open); ctx.fillRect(lx, ty, w, by - ty);
  ctx.strokeStyle = K.rgba('#2a1a0e', 0.6); ctx.lineWidth = Math.max(1, 3 * z);
  for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(lx + (w * k) / 4, ty); ctx.lineTo(lx + (w * k) / 4, by); ctx.stroke(); }
  ctx.fillStyle = '#3a2416'; ctx.fillRect(lx, ty + (by - ty) * 0.22, w, 6 * z); ctx.fillRect(lx, ty + (by - ty) * 0.72, w, 6 * z);
}
function lantern(ctx, cam, t, P, onA) {
  const [x, y, z] = K.proj(cam, LANT.X + 4, LANT.Y + 8, 1), fl = 0.85 + 0.1 * Math.sin(t * 11.3) + 0.05 * Math.sin(t * 23.7);
  const g = (c) => gmul(c, P.grade);
  ctx.save();
  ctx.strokeStyle = g('#3a2a1a'); ctx.lineWidth = Math.max(1, 2.5 * z); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 26 * z); ctx.stroke();
  ctx.fillStyle = g('#4a3626'); ctx.beginPath(); ctx.moveTo(x - 16 * z, y + 30 * z); ctx.lineTo(x + 16 * z, y + 30 * z); ctx.lineTo(x + 9 * z, y + 22 * z); ctx.lineTo(x - 9 * z, y + 22 * z); ctx.closePath(); ctx.fill();
  ctx.fillStyle = onA > 0.05 ? K.mix(g('#6a5030'), '#ffd890', onA * 0.85) : g('#6a5a46');
  ctx.fillRect(x - 13 * z, y + 30 * z, 26 * z, 38 * z);
  ctx.strokeStyle = g('#3a2a1a'); ctx.lineWidth = Math.max(1, 2 * z); ctx.strokeRect(x - 13 * z, y + 30 * z, 26 * z, 38 * z);
  ctx.beginPath(); ctx.moveTo(x, y + 30 * z); ctx.lineTo(x, y + 68 * z); ctx.stroke();
  ctx.fillStyle = g('#4a3626'); ctx.fillRect(x - 16 * z, y + 66 * z, 32 * z, 6 * z);
  if (onA > 0.02) {
    ctx.fillStyle = K.rgba('#fff4d0', onA); ctx.beginPath(); ctx.ellipse(x, y + 52 * z, 3.6 * z * fl, 8 * z * fl, 0, 0, K.TAU); ctx.fill();
    K.glow(ctx, x, y + 50 * z, 300 * z, '#ffb860', 0.42 * onA * fl);
    K.glow(ctx, x, y + 50 * z, 80 * z, '#fff0c0', 0.5 * onA * fl);
  }
  ctx.restore();
}
// the near scene: ground, channel, back + grove palms, the house, the mosque, props (graded by the time of day)
function nearScene(x, cam, t, P, o) {
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, W, H);
  K.drawLayer(x, cam, { variants: [A.lane], p: 1, x0: -1200, y0: FB - 4, tile: true }, 0);
  // grass and scrub along the foot of the palms (the grove)
  for (let i = 0; i < 70; i++) {
    const X = -1300 + i * 40 + K.rr(i, 51, -14, 14), Y = FB + 2 + K.rnd(i, 52) * 46, [sx, sy, z] = K.proj(cam, X, Y, 1);
    if (sx < -40 || sx > W + 40) continue;
    x.strokeStyle = K.shade('#7a8a44', (K.rnd(i, 53) - 0.5) * 0.3); x.lineWidth = Math.max(1, 3 * z);
    for (let q = 0; q < 5; q++) { x.beginPath(); x.moveTo(sx + (q - 2) * 5 * z, sy); x.quadraticCurveTo(sx + (q - 2) * 9 * z, sy - 14 * z, sx + (q - 2) * 13 * z + Math.sin(t * 1.3 + i) * 2 * z, sy - (20 + 10 * K.rnd(i, q + 54)) * z); x.stroke(); }
  }
  // the water channel along the near edge of the grove
  {
    const [ax, ay, z] = K.proj(cam, -1300, GY + 66, 1), [bx] = K.proj(cam, 1320, GY + 66, 1), [, by2] = K.proj(cam, 0, GY + 86, 1);
    if (bx > 0 && ax < W) {
      x.fillStyle = '#8a6a48'; x.fillRect(ax, ay - 4 * z, bx - ax, by2 - ay + 9 * z);
      const wg = x.createLinearGradient(0, ay, 0, by2); wg.addColorStop(0, K.mix(P.s2, '#5a7a8a', 0.5)); wg.addColorStop(1, K.mix(P.s1, '#3a5a6a', 0.5));
      x.fillStyle = wg; x.fillRect(ax, ay, bx - ax, by2 - ay);
      x.strokeStyle = K.rgba('#ffffff', 0.35); x.lineWidth = Math.max(1, 2 * z);
      for (let k = 0; k < 40; k++) { const u = ((k * 0.137 + t * 0.05) % 1), X = -1300 + u * 2620, [sx] = K.proj(cam, X, 0, 1), yy = K.lerp(ay, by2, K.rnd(k, 57)); x.beginPath(); x.moveTo(sx, yy); x.lineTo(sx + 22 * z, yy); x.stroke(); }
    }
  }
  const list = [];
  list.push({ Y: FB - 1, f: () => { const S = A.house, [sx, sy, z] = K.proj(cam, S.X0, S.Y0, 1); x.drawImage(S.c, sx, sy, S.w * z, S.h * z); doorLeaf(x, cam, o.door || 0); } });
  list.push({ Y: FB - 2, f: () => { const S = A.mosque, [sx, sy, z] = K.proj(cam, S.X0, S.Y0, 1); x.drawImage(S.c, sx, sy, S.w * z, S.h * z); } });
  for (const p of BACKP) list.push({ Y: p.Y, f: () => palm(x, cam, t, p, P) });
  for (const p of GROVEP) list.push({ Y: p.Y, f: () => palm(x, cam, t, p, P) });
  // the mat at his door (and what lies on it)
  list.push({ Y: MAT.Y - 1, f: () => {
    const [ax, ay, z] = K.proj(cam, MAT.x0, MAT.Y - 14, 1), [bx, by] = K.proj(cam, MAT.x1, MAT.Y + 16, 1);
    if (bx < 0 || ax > W) return;
    x.fillStyle = '#a8864e'; x.beginPath(); x.moveTo(ax + 10 * z, ay); x.lineTo(bx + 10 * z, ay); x.lineTo(bx, by); x.lineTo(ax, by); x.closePath(); x.fill();
    x.strokeStyle = K.rgba('#6a5030', 0.55); x.lineWidth = Math.max(1, 2 * z); for (let u = ax + 8 * z; u < bx; u += 10 * z) { x.beginPath(); x.moveTo(u + 10 * z, ay); x.lineTo(u, by); x.stroke(); }
    x.fillStyle = '#7a4a2a'; x.fillRect(ax + 2 * z, by - 6 * z, bx - ax, 4 * z);
  } });
  for (const it of o.ground || []) list.push({ Y: it.Y, f: () => it.f(x) });
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  // grade by the time of day
  if (P.grade.toLowerCase() !== '#ffffff') {
    TMPX.setTransform(1, 0, 0, 1, 0, 0); TMPX.globalAlpha = 1; TMPX.globalCompositeOperation = 'source-over'; TMPX.clearRect(0, 0, W, H);
    TMPX.drawImage(SC, 0, 0); TMPX.globalCompositeOperation = 'source-in'; TMPX.fillStyle = P.grade; TMPX.fillRect(0, 0, W, H);
    x.save(); x.globalCompositeOperation = 'multiply'; x.drawImage(TMP, 0, 0); x.restore();
  }
}
function world(ctx, cam, t, P, o = {}) {
  sky(ctx, cam, t, P);
  farLayers(ctx, cam, t, P);
  nearScene(SCX, cam, t, P, o);
  // multiply-graded scene keeps its own alpha: draw it over the sky
  ctx.drawImage(SC, 0, 0);
  // lights in the village (lamps of the mosque, his window at night)
  if (P.win > 0.02) {
    const fl = 0.9 + 0.1 * Math.sin(t * 7.1);
    for (const [X, Y, r] of [[MOSQ.x0 + MOSQ.minX, FB - 276, 60], [MOSQ.x0 + MOSQ.minX, FB - 620 + 80, 50], [MOSQ.x0 + MOSQ.door, FB - 90, 120], [MOSQ.x0 + 90, FB - 160, 50], [MOSQ.x0 + 420, FB - 160, 50]]) {
      const [sx, sy, z] = K.proj(cam, X, Y, 1); if (sx < -200 || sx > W + 200) continue;
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; K.glow(ctx, sx, sy, r * z * 1.6, '#ffc070', 0.5 * P.win * fl); ctx.restore();
    }
    if (o.homeWin) { const [sx, sy, z] = K.proj(cam, HOUSE.x0 + 431, FB - 221, 1); ctx.save(); ctx.globalCompositeOperation = 'lighter'; K.glow(ctx, sx, sy, 70 * z, '#ffb860', 0.4 * P.win * fl); ctx.restore(); }
  }
  // the men
  const L = o.light || lightOf(P);
  const men = (o.men || []).slice().sort((p, q) => p.Y - q.Y);
  for (const a of men) { man(ctx, cam, a, a.light || L); if (a.after) a.after(ctx, a); }
  if (o.lantern != null) lantern(ctx, cam, t, P, o.lantern);
  // palms close to the lens (out of focus)
  if (!o.noFg) {
    const g = (c) => gmul(c, P.grade);
    soft(ctx, 0.35, (c) => { for (const p of FGP) palm(c, cam, t, p, P, { g, noShadow: true, thick: 1.4 }); });
  }
  if (o.dust !== false && P.sunA > 0.3) K.motes(ctx, t, { n: 26, y0: 500, y1: 1750, col: '#ffe8bf', a: 0.22, r: [1.2, 3], rise: 8, seed: 93 });
}

// ------------------------------------------------------------------ props in his hands
function hoe(ctx, a, P, tipL) {
  // the hoe: the iron blade at tipL (local), the handle back through his hands
  const g = (c) => gmul(c, P.grade), loc = (q) => [a.sx + a.facing * q[0] * a.s, a.sy + q[1] * a.s];
  const end = loc(tipL), hs = [handPt(a, 0), handPt(a, 1)], far = Math.hypot(hs[0][0] - end[0], hs[0][1] - end[1]) > Math.hypot(hs[1][0] - end[0], hs[1][1] - end[1]) ? hs[0] : hs[1];
  const dx = end[0] - far[0], dy = end[1] - far[1], d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d;
  const top = [far[0] - ux * 0.07 * a.s, far[1] - uy * 0.07 * a.s];
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = g('#8a6a42'); ctx.lineWidth = Math.max(2, 0.016 * a.s); ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(end[0], end[1]); ctx.stroke();
  const bx = -uy * a.facing, by = ux * a.facing;   // the blade turns back towards him
  ctx.fillStyle = g('#5a5650'); ctx.beginPath();
  ctx.moveTo(end[0] - ux * 0.01 * a.s, end[1] - uy * 0.01 * a.s); ctx.lineTo(end[0] + bx * 0.1 * a.s, end[1] + by * 0.1 * a.s);
  ctx.lineTo(end[0] + bx * 0.1 * a.s + ux * 0.05 * a.s, end[1] + by * 0.1 * a.s + uy * 0.05 * a.s); ctx.lineTo(end[0] + ux * 0.04 * a.s, end[1] + uy * 0.04 * a.s); ctx.closePath(); ctx.fill();
  ctx.restore();
  return end;
}
function purseShape(ctx, x, y, s, P, rot = 0) {
  const g = (c) => gmul(c, P.grade);
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = g('#7a4a26'); ctx.beginPath(); ctx.moveTo(-s * 0.5, -s * 0.2); ctx.quadraticCurveTo(-s * 0.62, s * 0.55, 0, s * 0.6); ctx.quadraticCurveTo(s * 0.62, s * 0.55, s * 0.5, -s * 0.2); ctx.closePath(); ctx.fill();
  ctx.fillStyle = g('#9a6034'); ctx.beginPath(); ctx.ellipse(-s * 0.16, s * 0.18, s * 0.14, s * 0.24, 0.3, 0, K.TAU); ctx.fill();
  ctx.fillStyle = g('#5a3418'); ctx.beginPath(); ctx.moveTo(-s * 0.5, -s * 0.2); ctx.lineTo(-s * 0.3, -s * 0.42); ctx.lineTo(s * 0.3, -s * 0.42); ctx.lineTo(s * 0.5, -s * 0.2); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = g('#d8c090'); ctx.lineWidth = Math.max(1, s * 0.07); ctx.beginPath(); ctx.moveTo(-s * 0.42, -s * 0.2); ctx.quadraticCurveTo(0, -s * 0.06, s * 0.42, -s * 0.2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(s * 0.1, -s * 0.16); ctx.quadraticCurveTo(s * 0.3, s * 0.1, s * 0.2, s * 0.3); ctx.stroke();
  ctx.restore();
}
function basketShape(ctx, x, y, w, h, P, full = true) {
  const g = (c) => gmul(c, P.grade);
  ctx.save();
  if (full) { ctx.fillStyle = g('#b0542a'); ctx.beginPath(); ctx.ellipse(x, y - h, w * 0.46, h * 0.36, 0, Math.PI, K.TAU); ctx.fill();
    ctx.fillStyle = g('#d8823a'); for (let q = 0; q < 9; q++) { ctx.beginPath(); ctx.arc(x + (K.rnd(q, 71) - 0.5) * w * 0.75, y - h - K.rnd(q, 72) * h * 0.28, w * 0.06, 0, K.TAU); ctx.fill(); } }
  ctx.fillStyle = g('#c49a5a'); ctx.beginPath(); ctx.moveTo(x - w / 2, y - h); ctx.lineTo(x + w / 2, y - h); ctx.lineTo(x + w * 0.38, y); ctx.lineTo(x - w * 0.38, y); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = g('#7a5a2a'); ctx.lineWidth = Math.max(1, h * 0.04);
  for (let r = 1; r < 5; r++) { const yy = y - h + (h * r) / 5; ctx.beginPath(); ctx.moveTo(x - w / 2 + (w * 0.12 * r) / 5, yy); ctx.lineTo(x + w / 2 - (w * 0.12 * r) / 5, yy); ctx.stroke(); }
  ctx.fillStyle = g('#9a7040'); ctx.fillRect(x - w / 2 - 2, y - h - h * 0.06, w + 4, h * 0.1);
  ctx.restore();
}
function jugShape(ctx, x, y, s, P, rot = 0) {
  const g = (c) => gmul(c, P.grade);
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = g('#a8603a'); ctx.beginPath(); ctx.ellipse(0, -s * 0.42, s * 0.38, s * 0.42, 0, 0, K.TAU); ctx.fill();
  ctx.fillRect(-s * 0.14, -s * 1.0, s * 0.28, s * 0.3);
  ctx.fillStyle = g('#8a4a2a'); ctx.fillRect(-s * 0.18, -s * 1.04, s * 0.36, s * 0.08);
  ctx.strokeStyle = g('#8a4a2a'); ctx.lineWidth = Math.max(1, s * 0.07); ctx.beginPath(); ctx.arc(s * 0.3, -s * 0.66, s * 0.17, -1.4, 1.4); ctx.stroke();
  ctx.fillStyle = K.rgba('#ffffff', 0.14); ctx.beginPath(); ctx.ellipse(-s * 0.14, -s * 0.5, s * 0.07, s * 0.18, 0, 0, K.TAU); ctx.fill();
  ctx.restore();
}
function plateShape(ctx, x, y, s, P, n) {
  const g = (c) => gmul(c, P.grade);
  ctx.fillStyle = g('#8a6a44'); ctx.beginPath(); ctx.ellipse(x, y, s, s * 0.26, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = g('#a07a50'); ctx.beginPath(); ctx.ellipse(x, y - s * 0.04, s * 0.82, s * 0.18, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = g('#8a3a1e');
  for (let q = 0; q < n; q++) { ctx.beginPath(); ctx.ellipse(x + (q - (n - 1) / 2) * s * 0.3, y - s * 0.12 - (q % 2) * s * 0.06, s * 0.15, s * 0.09, 0.3, 0, K.TAU); ctx.fill(); }
}

// ------------------------------------------------------------------ his states
const CHEST = [[0.08, -0.62], [0.12, -0.6]];
const KNEE = [[0.11, -0.2], [0.13, -0.19]], DUA = [[0.1, -0.5], [0.135, -0.52]];
// night (S8, and the cover): he kneels on his mat by the lantern; his hands rise (supplication)
function nightA(ts) {
  const up = io(ts, 53.9, 54.6);
  const hands = [mixP(KNEE[0], DUA[0], up), mixP(KNEE[1], DUA[1], up)];
  return { who: 'A', X: SEAT_X, Y: MAT.Y + 2, sc: 1, facing: 1, look: LK.Ap, pose: K.kneelPose({ lean: 0.03 + 0.03 * up, hands, headTilt: 0.05 + 0.12 * up + breathe(ts) }) };
}
// S2: out of his door at dawn
function dawnA(t) {
  const a = { who: 'A', X: DOOR_X, Y: FB + 10, sc: 0.93, facing: 1, look: LK.A, alpha: K.prog(t, 11.3, 11.55) };
  let hands = REST.map((p) => p.slice()), lean = 0.02;
  if (t < 12.25) {
    const u = io(t, 11.4, 12.2); a.Y = K.lerp(FB + 10, GY - 6, u); a.sc = K.lerp(0.93, 1, u); a.X = DOOR_X + 26 * u;
    a.pose = K.walkPose((t - 11.4) * 1.0, { lean: 0.05 }); return a;
  }
  a.Y = GY - 6; a.sc = 1; a.X = DOOR_X + 26;
  if (t < 13.05) {
    a.facing = t < 12.3 ? 1 : t < 12.9 ? turn(t, 12.3, 1, -1, 0.25) : turn(t, 12.9, -1, 1, 0.2);
    const pull = pulse(t, 12.45, 12.6, 12.8, 12.95); hands[1] = mixP(REST[1], [0.3, -0.56], pull); lean += 0.08 * pull;
    a.pose = K.standPose({ lean, hands, headTilt: breathe(t) }); return a;
  }
  const v = 180; a.X = DOOR_X + 26 + v * (t - 13.05); a.pose = K.walkPose((v * (t - 13.05)) / MH, { lean: 0.05 }); return a;
}

// ------------------------------------------------------------------ the shots
// cover: the end of the night: on his mat by the lantern, hands raised in supplication
function S0(ctx, t) {
  const ts = 55.0 + 0.04 * t;
  const cam = cl(-1648 - 2 * t, 2.0 + 0.008 * t, 1700);
  world(ctx, cam, ts, TOD.night, { men: [nightA(ts)], lantern: 1, homeWin: 1, door: 0, noFg: true, light: LAMP_L });
}
const LAMP_L = { dir: 1, rim: '#ffbf70', rimA: 0.62, key: '#ffcf90', keyA: 0.26, amb: '#141a40', ambA: 0.4, shadow: '#0c0a1a', tex: 0.12 };
// before dawn: wide over the village; men walk to the lit mosque
function S1(ctx, t) {
  const P = K.palAt(t, [[5.6, TOD.predawn], [10.8, TOD.dawn]]);
  const cam = cl(kf(t, [[5.6, 1240], [10.8, 1330]]), kf(t, [[5.6, 0.56], [10.8, 0.62]]), K.lerp(2350, 1640, K.ease.inOutSine(K.prog(t, 5.2, 10.4))));
  const men = [[420, 0], [140, 2], [900, 3]].map(([X0, li], k) => {
    const v = 120, X = X0 + v * (t - 5.6), lk = [LK.M1, LK.M2, LK.M3, LK.M4][li];
    return { who: `W${k}`, X, Y: GY - 10 - k * 8, sc: 1, facing: 1, look: lk, pose: K.walkPose((v * (t - 5.6)) / MH + k, { lean: 0.05 }) };
  });
  world(ctx, cam, t, P, { men, lantern: 0 });
}
// dawn: he steps out of his door, shuts it and goes
function S2(ctx, t) {
  const P = TOD.dawn, a = dawnA(t);
  const cam = cl(kf(t, [[10.6, -1720], [12.9, -1690], [15.0, -1480]]), kf(t, [[10.6, 1.5], [15.0, 1.42]]), 1660);
  const open = io(t, 11.0, 11.4) * (1 - io(t, 12.5, 12.85));
  world(ctx, cam, t, P, { men: [a], door: open, lantern: 0 });
}
// the arcade of the mosque in the morning: he reads at the book stand (others pray and read behind, out of focus)
const RAHL_X = 112;
function court(ctx, cam, t, o) {
  // the bright court seen through the arches
  const hz = cam.hy + 60 * cam.z, g = ctx.createLinearGradient(0, hz - 1400, 0, hz);
  g.addColorStop(0, '#7aa4cc'); g.addColorStop(0.6, '#c8dbe4'); g.addColorStop(1, '#f4e2bc');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const cg = ctx.createLinearGradient(0, hz, 0, hz + 400 * cam.z); cg.addColorStop(0, '#f2dcb0'); cg.addColorStop(1, '#ead2a2');
  ctx.fillStyle = cg; ctx.fillRect(0, hz, W, H);
  // the far side of the court: its arcade and two palms (soft, bright)
  soft(ctx, 0.4, (c) => {
    const [fx, fy, zp] = projF(cam, -2000, 40, 0.45);
    c.fillStyle = '#ead6b0'; c.fillRect(0, fy - 330 * zp, W, 330 * zp + 4);
    for (let k = 0; k < 30; k++) { const [ax] = projF(cam, -2000 + k * 170, 40, 0.45); c.fillStyle = '#c8ab80'; c.beginPath(); c.moveTo(ax, fy); c.lineTo(ax, fy - 150 * zp); c.quadraticCurveTo(ax + 60 * zp, fy - 240 * zp, ax + 120 * zp, fy - 150 * zp); c.lineTo(ax + 120 * zp, fy); c.closePath(); c.fill(); }
    for (const X of [-500, 700]) { const [px, py, zp2] = projF(cam, X, 60, 0.6); palmShape(c, px, py, 520 * zp2, zp2, t, X, 0.03, '#7a9a5a', '#5a7a44', '#9a7a5a', { flat: true }); }
  });
  // the arcade wall (arches cut out), the mats
  const S = A.arcade, [sx, sy, z] = K.proj(cam, S.X0, S.Y0, 1);
  ctx.drawImage(S.c, sx, sy, S.w * z, S.h * z);
  K.drawLayer(ctx, cam, { variants: [A.mats], p: 1, x0: -1200, y0: FB, tile: true }, 0);
  // morning light through the arches onto the mats
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let k = 0; k < 11; k++) {
    const Xa = ARC.x0 + k * 290 + 60, [ax, ay] = K.proj(cam, Xa - 100, FB, 1), [bx] = K.proj(cam, Xa + 100, FB, 1), [cx2, cy2] = K.proj(cam, Xa + 140, GY + 200, 1), [dx2] = K.proj(cam, Xa + 360, GY + 200, 1);
    if (Math.max(bx, dx2) < -100 || Math.min(ax, cx2) > W + 100) continue;
    const gg = ctx.createLinearGradient(0, ay, 0, cy2); gg.addColorStop(0, 'rgba(255,236,190,0.22)'); gg.addColorStop(1, 'rgba(255,226,170,0.05)');
    ctx.fillStyle = gg; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, ay); ctx.lineTo(dx2, cy2); ctx.lineTo(cx2, cy2); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  // the men behind him (soft), then he and his book stand
  const L = { dir: -1, rim: '#ffe6b8', rimA: 0.6, key: '#fff0d8', keyA: 0.16, amb: '#3a2616', ambA: 0.08, shadow: '#24182a', tex: 0.12 };
  const back = [
    { X: -250, Y: FB + 30, sc: 0.9, facing: 1, look: LK.M1, pose: K.sitPose({ lean: 0.18, hands: [[0.24, -0.3], [0.28, -0.29]], headTilt: 0.3 + breathe(t, 1) }), rahl: 1 },
    { X: 270, Y: FB + 18, sc: 0.9, facing: 1, look: LK.M2, pose: K.standPose({ hands: [[0.08, -0.62], [0.11, -0.6]], headTilt: 0.12 + breathe(t, 2) }) },
  ];
  soft(ctx, 0.45, (c) => { for (const b of back) { man(c, cam, b, L); if (b.rahl) rahl(c, cam, b.X + 100, b.Y, 0.9, 1, t); } });
  const a = o.a; man(ctx, cam, a, L); rahl(ctx, cam, a.X + RAHL_X, a.Y + 4, 1, o.open, t, o.page);
  K.motes(ctx, t, { n: 34, y0: 300, y1: 1750, col: '#fff0c8', a: 0.3, r: [1.1, 2.8], rise: 5, seed: 41 });
  grade(ctx, '#f2d8b4', 0.32);
  const vg = ctx.createLinearGradient(0, 0, 0, 700); vg.addColorStop(0, 'rgba(40,24,12,0.45)'); vg.addColorStop(1, 'rgba(40,24,12,0)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, 700);
  return a;
}
function rahl(ctx, cam, X, Y, sc, open, t, page = 0) {
  // the folding book stand (two crossed boards) with the book open on it; no writing is drawn
  const [x, y, z] = K.proj(cam, X, Y, 1), s = MH * z * sc;
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = '#6a4428'; ctx.beginPath(); ctx.moveTo(-0.07 * s, 0); ctx.lineTo(-0.05 * s, 0); ctx.lineTo(0.07 * s, -0.2 * s); ctx.lineTo(0.05 * s, -0.2 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#7a5232'; ctx.beginPath(); ctx.moveTo(0.07 * s, 0); ctx.lineTo(0.05 * s, 0); ctx.lineTo(-0.07 * s, -0.2 * s); ctx.lineTo(-0.05 * s, -0.2 * s); ctx.closePath(); ctx.fill();
  // the book: two pages in a shallow V facing him (open), or closed flat
  const cx = 0, cy = -0.2 * s, a = 0.55 * open;
  ctx.fillStyle = '#5a2e1e'; ctx.beginPath(); ctx.moveTo(cx - 0.12 * s, cy + 0.01 * s); ctx.lineTo(cx + 0.12 * s, cy + 0.01 * s); ctx.lineTo(cx + 0.11 * s, cy - 0.01 * s); ctx.lineTo(cx - 0.11 * s, cy - 0.01 * s); ctx.closePath(); ctx.fill();
  const pg = (th, col) => { const ex = cx + 0.11 * s * Math.cos(th), ey = cy - 0.11 * s * Math.sin(th); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(ex, ey - 0.012 * s); ctx.lineTo(ex, ey - 0.03 * s); ctx.lineTo(cx, cy - 0.022 * s); ctx.closePath(); ctx.fill(); };
  pg(Math.PI - a, '#efe4ca');
  pg(a + (1 - open) * (Math.PI - 2 * a), '#fbf3e0');
  if (page > 0.001 && page < 0.999) pg(a + page * (Math.PI - 2 * a), '#fff8ea');
  ctx.restore();
}
function readA(t) {
  const a = { who: 'A', X: 0, Y: GY, sc: 1, facing: 1, look: LK.Ap };
  const close = io(t, 19.9, 20.4), look = io(t, 20.4, 21.0);
  const fx = 0.29 + 0.025 * Math.sin((t - 15) * 1.7), fy = -0.33 + 0.012 * Math.sin((t - 15) * 3.1);
  const hn = mixP([fx, fy], [0.26, -0.36], close), hf = [0.24, -0.31];
  a.pose = K.sitPose({ lean: K.lerp(0.2, 0.08, look), hands: [hf, hn], headTilt: K.lerp(0.32, 0.02, look) + breathe(t) });
  return a;
}
function S3(ctx, t) {
  const cam = cl(kf(t, [[15.0, 40], [21.2, 70]]), kf(t, [[15.0, 1.85], [21.2, 2.2]]), kf(t, [[15.0, 1690], [21.2, 1720]]));
  const a = court(ctx, cam, t, { a: readA(t), open: 1 - io(t, 19.9, 20.35), page: io(t, 17.4, 17.9) });
  ANCH.c1 = above(a, 0.1);
}
// morning: out of the mosque, along the path to his grove
function S4(ctx, t) {
  const P = TOD.morning, v = 180, X = 1700 - v * (t - 21.2);
  const a = { who: 'A', X, Y: GY - 4, sc: 1, facing: -1, look: LK.A, pose: K.walkPose((v * (t - 21.2)) / MH, { lean: 0.05 }) };
  const cam = cl(X - 150, kf(t, [[21.2, 1.18], [25.8, 1.26]]), 1660);
  world(ctx, cam, t, P, { men: [a] });
}
// his palm: he hoes the earth around it
function hoeState(t) {
  const a = { who: 'A', X: HOE_X, Y: GY - 6, sc: 1, facing: 1, look: LK.A };
  const ph = (((t - 25.9) / 1.1) % 1 + 1) % 1;
  const down = ph < 0.42 ? K.lerp(0.65, 0, io(ph, 0, 0.42)) : ph < 0.5 ? Math.pow(K.prog(ph, 0.42, 0.5), 2) : 1 - 0.35 * io(ph, 0.62, 1.0);
  const hf = mixP([0.2, -0.86], [0.32, -0.46], down), hn = mixP([0.27, -0.74], [0.4, -0.36], down);
  a.tip = mixP([-0.08, -1.22], [0.66, -0.01], down);
  a.pose = K.standPose({ lean: K.lerp(0.04, 0.42, down), hands: [hf, hn], headTilt: 0.16 * down + breathe(t), feet: [[-0.07, 0, 0], [0.09, 0, 0]] });
  a.down = down; a.ph = ph;
  return a;
}
function S5a(ctx, t) {
  const P = K.palAt(t, [[25.8, TOD.morning], [29.0, TOD.noon]]), a = hoeState(t);
  a.after = (c, m) => { const e = hoe(c, m, P, m.tip); if (m.ph > 0.5 && m.ph < 0.72) { const u = K.prog(m.ph, 0.5, 0.72); for (let k = 0; k < 5; k++) K.puff(c, e[0] + (k - 2) * 14 * u * cam.z, e[1] - 18 * u * cam.z - k * 3, (16 + 30 * u) * cam.z, '#c8aa80', 0.32 * (1 - u), k); } };
  const cam = cl(kf(t, [[25.8, 640], [29.0, 680]]), kf(t, [[25.8, 1.62], [29.0, 1.74]]), 1700);
  world(ctx, cam, t, P, { men: [a], noFg: true });
}
// noon: he stops, leans the hoe on his palm and looks to the mosque between the palms
function S5b(ctx, t) {
  const P = TOD.noon;
  const a = { who: 'A', X: HOE_X, Y: GY - 6, sc: 1, facing: 1, look: LK.A };
  const lean = io(t, 29.2, 29.8), rest = io(t, 29.85, 30.3);
  const hn = mixP(mixP([0.3, -0.55], [0.42, -0.72], lean), REST[1], rest), hf = mixP(mixP([0.22, -0.6], [0.3, -0.7], lean), REST[0], rest);
  a.pose = K.standPose({ lean: 0.06 * lean * (1 - rest), hands: [hf, hn], headTilt: -0.06 * rest + breathe(t) });
  const cam = cl(kf(t, [[29.0, 1330], [30.8, 1360]]), kf(t, [[29.0, 0.5], [30.8, 0.53]]), 1560);
  a.after = (c, m) => {
    // the hoe, leaning on the trunk once let go
    const [px, py, z] = K.proj(cam, PALM_A.X - 30, GY - 6, 1), g = (q) => gmul(q, P.grade);
    if (lean < 0.6) hoe(c, m, P, mixP([0.66, -0.01], [0.7, -0.3], lean)); else { c.strokeStyle = g('#8a6a42'); c.lineWidth = Math.max(2, 6 * z); c.beginPath(); c.moveTo(px - 40 * z, py); c.lineTo(px + 20 * z, py - 210 * z); c.stroke(); c.fillStyle = g('#5a5650'); c.fillRect(px - 52 * z, py - 10 * z, 30 * z, 10 * z); }
  };
  world(ctx, cam, t, P, { men: [a] });
}
// close: his hands in the water of the channel (ablution)
function S5c(ctx, t) {
  const fl = t * 60;
  // the far bank (soil, grass, out-of-focus trunks), the running water, the near stones
  const bg = ctx.createLinearGradient(0, 0, 0, 760); bg.addColorStop(0, '#9aa24e'); bg.addColorStop(1, '#7a6a3a');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, 760);
  soft(ctx, 0.3, (c) => {
    for (const [x0, w0, col] of [[120, 90, '#6a5032'], [700, 110, '#5e4a30'], [980, 80, '#6a5032']]) { c.fillStyle = col; c.fillRect(x0, -20, w0, 700); }
    for (let k = 0; k < 40; k++) { c.fillStyle = K.shade('#7a8a40', (K.rnd(k, 61) - 0.5) * 0.4); c.beginPath(); c.ellipse(K.rnd(k, 62) * W, 560 + K.rnd(k, 63) * 200, 50 + K.rnd(k, 64) * 70, 20 + K.rnd(k, 65) * 20, 0, 0, K.TAU); c.fill(); }
  });
  ctx.fillStyle = '#6a5034'; ctx.fillRect(0, 720, W, 70);
  const wg = ctx.createLinearGradient(0, 760, 0, 1500); wg.addColorStop(0, '#6f97a6'); wg.addColorStop(0.5, '#5a8496'); wg.addColorStop(1, '#3e6476');
  ctx.fillStyle = wg; ctx.fillRect(0, 760, W, 760);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let k = 0; k < 70; k++) {
    const y = 790 + K.rnd(k, 66) * 700, len = 60 + K.rnd(k, 67) * 160, x = ((K.rnd(k, 68) * (W + 400) - fl * (0.6 + y / 1500)) % (W + 400) + W + 400) % (W + 400) - 200;
    ctx.strokeStyle = `rgba(220,240,255,${0.08 + 0.1 * K.rnd(k, 69)})`; ctx.lineWidth = 2 + K.rnd(k, 70) * 3; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x - len / 2, y - 4, x - len, y); ctx.stroke();
  }
  ctx.restore();
  // the near bank: stones
  ctx.fillStyle = '#5a4630'; ctx.fillRect(0, 1500, W, 420);
  for (let k = 0; k < 9; k++) { const x = k * 130 + K.rr(k, 71, -20, 20), w = 140 + K.rr(k, 72, 0, 40); ctx.fillStyle = K.shade('#a08a6a', (K.rnd(k, 73) - 0.5) * 0.3); ctx.beginPath(); ctx.ellipse(x, 1540 + K.rr(k, 74, -10, 10), w / 2, 60, 0, 0, K.TAU); ctx.fill(); ctx.fillStyle = K.rgba('#ffffff', 0.12); ctx.beginPath(); ctx.ellipse(x - 10, 1515, w / 3, 16, 0, 0, K.TAU); ctx.fill(); }
  // his two hands: dip, cup the water, lift it (towards his face, out of the frame); twice
  const cyc = (t0) => ({ dip: io(t, t0, t0 + 0.4), up: io(t, t0 + 0.75, t0 + 1.3), out: io(t, t0 + 1.3, t0 + 1.7) });
  const c1 = cyc(30.95), c2 = cyc(32.65), cc = t < 32.6 ? c1 : c2;
  const yIn = 1090, yUp = 930, yOut = 2500;
  const hy = K.lerp(K.lerp(K.lerp(yOut, yIn, cc.dip), yUp, cc.up), yOut, cc.out), hs = 1 + 0.5 * cc.out + 0.3 * (1 - cc.dip);
  const hx = 560 + 10 * Math.sin(t * 1.3);
  // ripples where the hands go in
  if (cc.dip > 0.6 && cc.up < 0.9) for (let r = 0; r < 3; r++) { const u = ((t * 0.9 + r / 3) % 1); ctx.strokeStyle = `rgba(230,245,255,${0.35 * (1 - u)})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(hx, yIn + 60, 120 + 240 * u, 26 + 50 * u, 0, 0, K.TAU); ctx.stroke(); }
  const sub = K.clamp(1 - Math.abs(hy - yIn) / 90) * (cc.up < 0.5 ? 1 : 0);   // in the water
  bigHands(ctx, hx, hy, hs, sub, cc.up > 0.05 && cc.out < 0.6 ? 1 : 0);
  // drops falling from the lifted hands
  if (cc.up > 0.1 && cc.out < 1) K.emit(t, { rate: 22, life: 0.6, t0: 30.0, seed: 5 }, (k, age, u, r) => {
    const x = hx + (r(1) - 0.5) * 170, y0 = hy - 120, y = y0 - 60 * age + 1100 * age * age;
    if (y > yIn - 20 && hy > yIn - 200) return;
    ctx.fillStyle = 'rgba(220,240,255,0.75)'; ctx.beginPath(); ctx.ellipse(x, y, 4, 7, 0, 0, K.TAU); ctx.fill();
  });
  grade(ctx, '#fff4e0', 0.08);
  K.motes(ctx, t, { n: 18, y0: 200, y1: 900, col: '#fff6d8', a: 0.25, r: [1.2, 3], rise: 6, seed: 33 });
  ANCH.c2 = [540, 640];
}
// two cupped hands seen from above (his forearms come from the near bank, the bottom of the frame), sleeves rolled
function bigHands(ctx, x, y, s, sub, water) {
  const skin = '#bb8b66', palmC = '#d6a888', line = 'rgba(110,70,46,0.55)', sleeve = '#7d8a56';
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const side of [-1, 1]) {
    const wx = x + side * 86 * s, wy = y + 60 * s, ex = x + side * 300 * s, ey = y + 980 * s;
    // forearm (back of the arm, darker on the outside) and the rolled sleeve
    ctx.fillStyle = skin; ctx.beginPath(); ctx.moveTo(wx - 52 * s, wy); ctx.lineTo(ex - 104 * s, ey); ctx.lineTo(ex + 104 * s, ey); ctx.lineTo(wx + 52 * s, wy); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(60,30,14,0.16)'; ctx.beginPath(); ctx.moveTo(wx + side * 22 * s, wy); ctx.lineTo(ex + side * 50 * s, ey); ctx.lineTo(ex + side * 104 * s, ey); ctx.lineTo(wx + side * 52 * s, wy); ctx.closePath(); ctx.fill();
    const sx = K.lerp(wx, ex, 0.62), sy = K.lerp(wy, ey, 0.62);
    ctx.fillStyle = sleeve; ctx.beginPath(); ctx.moveTo(sx - 104 * s, sy); ctx.lineTo(ex - 160 * s, ey + 80 * s); ctx.lineTo(ex + 160 * s, ey + 80 * s); ctx.lineTo(sx + 104 * s, sy); ctx.closePath(); ctx.fill();
    ctx.fillStyle = K.shade(sleeve, 0.14); ctx.beginPath(); ctx.ellipse(sx, sy + 4 * s, 106 * s, 26 * s, 0, 0, K.TAU); ctx.fill();
    // the palm (its inside turned up) and the fingers together, the little fingers touching in the middle
    ctx.fillStyle = palmC; ctx.strokeStyle = line; ctx.lineWidth = 3 * s;
    ctx.beginPath(); ctx.moveTo(x + side * 4 * s, y + 10 * s);
    ctx.quadraticCurveTo(x + side * 4 * s, y - 120 * s, x + side * 30 * s, y - 168 * s);
    ctx.quadraticCurveTo(x + side * 70 * s, y - 196 * s, x + side * 112 * s, y - 160 * s);
    ctx.quadraticCurveTo(x + side * 138 * s, y - 60 * s, x + side * 132 * s, y + 20 * s);
    ctx.quadraticCurveTo(x + side * 120 * s, y + 70 * s, x + side * 70 * s, y + 74 * s);
    ctx.quadraticCurveTo(x + side * 20 * s, y + 70 * s, x + side * 4 * s, y + 10 * s); ctx.closePath(); ctx.fill(); ctx.stroke();
    // finger joints and the hollow of the palm
    for (let f = 0; f < 3; f++) { const fx = x + side * (38 + f * 26) * s; ctx.beginPath(); ctx.moveTo(fx, y - (176 - f * 4) * s); ctx.lineTo(fx - side * 4 * s, y - 96 * s); ctx.stroke(); }
    ctx.fillStyle = 'rgba(150,96,66,0.35)'; ctx.beginPath(); ctx.ellipse(x + side * 64 * s, y - 8 * s, 46 * s, 40 * s, 0, 0, K.TAU); ctx.fill();
    // the thumb along the outer side
    ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(x + side * 140 * s, y - 10 * s, 26 * s, 64 * s, side * -0.35, 0, K.TAU); ctx.fill(); ctx.stroke();
  }
  // the water held in the hands
  if (water) {
    ctx.fillStyle = 'rgba(170,215,235,0.7)'; ctx.beginPath(); ctx.ellipse(x, y - 14 * s, 112 * s, 52 * s, 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.beginPath(); ctx.ellipse(x - 40 * s, y - 34 * s, 36 * s, 9 * s, -0.15, 0, K.TAU); ctx.fill();
  }
  ctx.restore();
  // dipped: the water over the fingers
  if (sub > 0) { ctx.save(); ctx.globalAlpha = 0.65 * sub; const g = ctx.createLinearGradient(0, y - 210 * s, 0, y + 20 * s); g.addColorStop(0, 'rgba(78,122,140,0.95)'); g.addColorStop(0.7, 'rgba(78,122,140,0.8)'); g.addColorStop(1, 'rgba(78,122,140,0)'); ctx.fillStyle = g; ctx.fillRect(0, y - 210 * s, W, 230 * s); ctx.restore(); }
}
// a hand reaching (local +x along the arm towards the fingertips), the sleeve behind it; grip 0..1 closes the fingers
function reachHand(ctx, hx, hy, ang, s, P, grip) {
  const g = (c) => gmul(c, P.grade), skin = g(LK.Ap.skin), dark = g('#8a6248'), sleeve = g(LK.Ap.robe);
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(ang); ctx.lineCap = 'round';
  ctx.fillStyle = sleeve; ctx.beginPath(); ctx.moveTo(-1200 * s, -120 * s); ctx.lineTo(-150 * s, -96 * s); ctx.lineTo(-150 * s, 96 * s); ctx.lineTo(-1200 * s, 130 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.shade(sleeve, -0.15); ctx.beginPath(); ctx.ellipse(-150 * s, 0, 22 * s, 98 * s, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = skin; ctx.beginPath(); ctx.moveTo(-170 * s, -54 * s); ctx.lineTo(-20 * s, -62 * s); ctx.lineTo(-20 * s, 62 * s); ctx.lineTo(-170 * s, 54 * s); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.ellipse(30 * s, 0, 86 * s, 70 * s, 0, 0, K.TAU); ctx.fill();
  // four fingers, curling as he grips
  for (let f = 0; f < 4; f++) {
    const oy = (-45 + f * 30) * s, L = (118 - Math.abs(f - 1.4) * 14) * s, c = grip * 1.1;
    const kx = 100 * s + L * 0.55, ky = oy + 6 * s * f;
    const tx = kx + Math.cos(c) * L * 0.5, ty = ky + Math.sin(c) * L * 0.5;
    ctx.strokeStyle = skin; ctx.lineWidth = 30 * s; ctx.beginPath(); ctx.moveTo(90 * s, oy); ctx.lineTo(kx, ky); ctx.lineTo(tx, ty); ctx.stroke();
    ctx.strokeStyle = dark; ctx.lineWidth = 2.5 * s; ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.moveTo(kx - 6 * s, ky - 13 * s); ctx.lineTo(kx + 4 * s, ky - 13 * s); ctx.stroke(); ctx.globalAlpha = 1;
  }
  // the thumb
  ctx.strokeStyle = skin; ctx.lineWidth = 34 * s; ctx.beginPath(); ctx.moveTo(10 * s, 60 * s); ctx.quadraticCurveTo(70 * s, 100 * s, 120 * s + grip * 30 * s, 84 * s - grip * 20 * s); ctx.stroke();
  ctx.restore();
}
// he goes to the prayer, between the palms
function S5d(ctx, t) {
  const P = TOD.noon, v = 180, X = 640 + v * (t - 33.4);
  const a = { who: 'A', X, Y: GY - 4, sc: 1, facing: 1, look: LK.Ap, pose: K.walkPose((v * (t - 33.4)) / MH, { lean: 0.05 }) };
  const cam = cl(X + 150, kf(t, [[33.4, 1.3], [35.6, 1.22]]), 1660);
  world(ctx, cam, t, P, { men: [a] });
}
// afternoon: the passer-by and his purse
const PV = 100, P0 = 1560;
function passer(t) {
  const X = P0 - PV * (t - 35.4);
  return { who: 'P', X, Y: GY - 10, sc: 1, facing: -1, look: LK.P, pose: K.walkPose((PV * (t - 35.4)) / MH, { lean: 0.05 }) };
}
function purseWorld(t) {
  // falls from his belt at PURSE_AT.t, lies on the path; picked up at 39.4 (not drawn after)
  if (t < PURSE_AT.t || t > 39.5) return null;
  const u = K.prog(t, PURSE_AT.t, PURSE_AT.land), bounce = t > PURSE_AT.land ? 10 * Math.exp(-14 * (t - PURSE_AT.land)) * Math.abs(Math.sin((t - PURSE_AT.land) * 18)) : 0;
  const yTop = GY - 10 - 0.5 * MH, Y = K.lerp(yTop, GY + 6, u * u) - bounce;
  return { X: PURSE_AT.X - 10 * u, Y, rot: 1.2 * u };
}
function S6a(ctx, t) {
  const P = TOD.after, p = passer(t);
  const v = 180, aX = 1820 - v * (t - 36.9);
  const a = { who: 'A', X: Math.max(aX, 1545), Y: GY - 4, sc: 1, facing: -1, look: LK.Ap, alpha: 1, pose: K.walkPose((v * Math.max(0, t - 36.9)) / MH, { lean: 0.05 }) };
  const men = [p]; if (t > 36.8) men.push(a);
  const cam = cl(kf(t, [[35.4, 1440], [38.0, 1500]]), kf(t, [[35.4, 1.02], [38.0, 1.08]]), 1640);
  const pu = purseWorld(t);
  const ground = pu ? [{ Y: GY + 6, f: (c) => { const [x, y, z] = K.proj(cam, pu.X, pu.Y, 1); purseShape(c, x, y, 34 * z, TOD.noon, pu.rot); } }] : [];
  p.after = (c, m) => { if (t < PURSE_AT.t) { const [bx, by] = [m.sx - m.facing * 0.03 * m.s, m.sy - 0.5 * m.s]; purseShape(c, bx, by, 0.07 * m.s, P, 0.2); } };
  world(ctx, cam, t, P, { men, ground });
}
// close: the purse on the path; his feet stop by it; his hand picks it up
function S6b(ctx, t) {
  const P = TOD.after;
  ctx.drawImage(A.lane, 300, 100, 600, 1060, -40, -40, W + 80, H + 80);
  grade(ctx, P.grade, 1);
  // the long shadows of the afternoon (palms behind, out of the frame)
  ctx.save(); ctx.globalAlpha = 0.16; ctx.fillStyle = '#3a2410'; for (const x0 of [-200, 520]) { ctx.beginPath(); ctx.moveTo(x0, 0); ctx.lineTo(x0 + 160, 0); ctx.lineTo(x0 - 240, H); ctx.lineTo(x0 - 420, H); ctx.closePath(); ctx.fill(); } ctx.restore();
  const px = 520, py = 1330, lift = io(t, 39.5, 40.1);
  // his feet walk in from the right and stop beside it (left, then right foot)
  const step = (t0, t1, x0, x1) => K.lerp(x0, x1, io(t, t0, t1));
  const fR = { x: step(38.0, 38.25, 1260, 820), y: 1520 }, fL = { x: step(38.2, 38.55, 1500, 900), y: 1640 };
  const robe = gmul(LK.Ap.robe, P.grade), tr = gmul(LK.Ap.trousers, P.grade), skin = gmul(LK.Ap.skin, P.grade);
  for (const f of [fR, fL]) {
    ctx.fillStyle = K.rgba('#1a0e06', 0.3); ctx.beginPath(); ctx.ellipse(f.x + 30, f.y + 10, 130, 26, 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = tr; ctx.beginPath(); ctx.moveTo(f.x + 40, f.y - 40); ctx.lineTo(f.x + 120, f.y - 40); ctx.lineTo(f.x + 150, f.y - 700); ctx.lineTo(f.x + 30, f.y - 700); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#4a2e1a'; ctx.beginPath(); ctx.ellipse(f.x + 10, f.y + 2, 128, 22, 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(f.x, f.y - 16, 120, 34, -0.04, 0, K.TAU); ctx.fill();
    ctx.fillStyle = K.shade(skin, 0.1); ctx.beginPath(); ctx.ellipse(f.x - 40, f.y - 30, 60, 14, -0.04, 0, K.TAU); ctx.fill();
    ctx.strokeStyle = '#3a2214'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(f.x - 30, f.y - 34); ctx.quadraticCurveTo(f.x + 20, f.y - 56, f.x + 60, f.y - 30); ctx.stroke();
  }
  // the hem of his robe above the feet
  const hx = (fR.x + fL.x) / 2 + 80, sway = Math.sin(t * 2.2) * 10;
  ctx.fillStyle = robe; ctx.beginPath(); ctx.moveTo(hx - 300, -40); ctx.lineTo(hx + 320, -40); ctx.lineTo(hx + 300 + sway, 1180); ctx.quadraticCurveTo(hx, 1210, hx - 280 + sway, 1180); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.rgba('#000000', 0.14); ctx.beginPath(); ctx.moveTo(hx + 60, -40); ctx.lineTo(hx + 320, -40); ctx.lineTo(hx + 300 + sway, 1180); ctx.lineTo(hx + 100 + sway, 1196); ctx.closePath(); ctx.fill();
  // the purse (lifted with the hand)
  const reach = io(t, 38.85, 39.35);
  if (t < 40.2) purseShape(ctx, px, py - lift * 1500, 120, P, 0.5 * (1 - lift));
  if (reach > 0) {
    // his hand reaching down from above (his arm comes from the upper right), closing on the purse, lifting it
    const ang = 2.05, L = 150, hx = px - Math.cos(ang) * L + 10, hy0 = py - 50 - Math.sin(ang) * L;
    const hy = K.lerp(hy0 - 1500, hy0, reach) - lift * 1500;
    reachHand(ctx, hx, hy, ang, 0.95, P, io(t, 39.3, 39.5));
  }
  ANCH.c3 = [540, 760];
}
// he hurries after the man and gives the purse back
function S6c(ctx, t) {
  const P = K.palAt(t, [[40.2, TOD.after], [44.4, TOD.gold]]);
  const pX = P0 - PV * (t - 35.4), stopP = t > 42.3;
  const p = { who: 'P', X: stopP ? P0 - PV * (42.3 - 35.4) : pX, Y: GY - 10, sc: 1, facing: t < 42.35 ? -1 : turn(t, 42.35, -1, 1, 0.3), look: LK.P };
  const take = io(t, 43.0, 43.3), chest = io(t, 43.5, 43.9);
  if (!stopP) p.pose = K.walkPose((PV * (t - 35.4)) / MH, { lean: 0.05 });
  else p.pose = K.standPose({ hands: [mixP(REST[0], [0.06, -0.66], chest), mixP(mixP(REST[1], [0.22, -0.62], take * (1 - chest)), [0.08, -0.64], chest)], headTilt: 0.06 * chest + breathe(t, 1), lean: 0.05 * chest });
  const v = 300, aX0 = 1545, aX = t < 40.5 ? aX0 : Math.max(aX0 - v * (t - 40.5), p.X + 150);
  const walking = t > 40.5 && aX > p.X + 150.5;
  const a = { who: 'A', X: aX, Y: GY - 4, sc: 1, facing: t < 44.0 ? -1 : turn(t, 44.0, -1, 1, 0.3), look: LK.Ap };
  const give = io(t, 42.7, 43.05) * (1 - io(t, 43.35, 43.7));
  if (walking) { a.pose = K.walkPose((v * (t - 40.5)) / MH, { lean: 0.09 }); a.pose.hands[1] = CHEST[1]; }
  else a.pose = K.standPose({ hands: [REST[0], mixP(CHEST[1], [0.22, -0.62], give)], headTilt: (t > 43.5 ? 0.06 : 0) + breathe(t), lean: 0.04 * give });
  const hasA = t < 43.15, hasP = t >= 43.15 && t < 43.95;
  a.after = (c, m) => { if (hasA) { const h = handPt(m, 1); purseShape(c, h[0] - m.facing * 6, h[1] + 4, 0.07 * m.s, P, 0.3); } };
  p.after = (c, m) => { if (hasP) { const h = handPt(m, 1); purseShape(c, h[0], h[1] + 4, 0.07 * m.s, P, -0.3); } };
  const cx = (a.X + p.X) / 2;
  const cam = cl(K.lerp(1380, cx, io(t, 40.2, 41.2)), kf(t, [[40.2, 1.15], [44.4, 1.32]]), 1650);
  world(ctx, cam, t, P, { men: [p, a] });
  ANCH.c3 = above(a, 0.14);
}
// late afternoon: he carries the dates of his palm home
function S7a(ctx, t) {
  const P = TOD.gold, v = 164, X = 1000 - v * (t - 44.4);
  const a = { who: 'A', X, Y: GY - 4, sc: 1, facing: -1, look: LK.Ap, pose: K.walkPose((v * (t - 44.4)) / MH, { lean: 0.07 }) };
  a.pose.hands[1] = [0.1, -1.0];
  a.after = (c, m) => { const hc = m.pose._hc; basketShape(c, m.sx + m.facing * (hc[0] + 0.01) * m.s, m.sy + (hc[1] - 0.06) * m.s, 0.22 * m.s, 0.13 * m.s, P); };
  const cam = cl(X - 140, kf(t, [[44.4, 1.3], [47.2, 1.36]]), 1660);
  world(ctx, cam, t, P, { men: [a] });
}
// sunset at his door: a few dates and water from his jug
function sitA(t) {
  const a = { who: 'A', X: SEAT_X, Y: MAT.Y + 2, sc: 1, facing: 1, look: LK.Ap };
  const toPlate = pulse(t, 48.3, 48.6, 48.75, 49.0), toMouth = pulse(t, 48.8, 49.05, 49.25, 49.6);
  const toJug = io(t, 49.95, 50.25) * (1 - io(t, 51.0, 51.3)), lift = pulse(t, 50.2, 50.55, 50.85, 51.15);
  let hn = [0.17, -0.18];
  hn = mixP(hn, [0.34, -0.07], toPlate); hn = mixP(hn, [0.09, -0.86], toMouth);
  hn = mixP(hn, [0.46, -0.16], toJug * (1 - lift)); hn = mixP(hn, [0.12, -0.82], lift);
  const hf = mixP([0.15, -0.18], [0.14, -0.6], lift);
  a.pose = K.sitPose({ lean: 0.06 + 0.44 * Math.max(toPlate, toJug * (1 - lift)), hands: [hf, hn], headTilt: -0.05 + 0.1 * toPlate - 0.2 * lift + breathe(t) - 0.06 * io(t, 51.4, 52.2) });
  a.jug = toJug > 0.5 || lift > 0; a.lift = lift; a.date = toMouth > 0.05 && toMouth < 0.95 && t < 49.4;
  return a;
}
function S7b(ctx, t) {
  const P = K.palAt(t, [[47.2, TOD.gold], [53.0, TOD.sunset]]), a = sitA(t);
  const cam = cl(kf(t, [[47.2, -1600], [53.0, -1622]]), kf(t, [[47.2, 1.5], [53.0, 1.62]]), 1690);
  const plateX = SEAT_X + 0.34 * MH, jugX = SEAT_X + 0.47 * MH;
  const ground = [
    { Y: MAT.Y, f: (c) => { const [x, y, z] = K.proj(cam, SEAT_X - 120, MAT.Y - 6, 1); basketShape(c, x, y, 70 * z, 52 * z, TOD.noon); } },
    { Y: MAT.Y + 6, f: (c) => { const [x, y, z] = K.proj(cam, plateX, MAT.Y + 6, 1); plateShape(c, x, y, 34 * z, TOD.noon, t < 48.7 ? 5 : 4); } },
    { Y: MAT.Y - 10, f: (c) => { if (a.jug) return; const [x, y, z] = K.proj(cam, jugX, MAT.Y - 10, 1); jugShape(c, x, y, 56 * z, TOD.noon); } },
  ];
  a.after = (c, m) => {
    const h = handPt(m, 1);
    if (a.jug) jugShape(c, h[0] + 6, h[1] + 0.12 * m.s * (1 - a.lift), 0.16 * m.s, P, -1.4 * a.lift);
    if (a.date) { c.fillStyle = gmul('#8a3a1e', P.grade); c.beginPath(); c.ellipse(h[0], h[1] - 4, 0.012 * m.s, 0.008 * m.s, 0.3, 0, K.TAU); c.fill(); }
  };
  world(ctx, cam, t, P, { men: [a], ground, lantern: 0, noFg: true });
  ANCH.c4 = above(a, 0.1);
}
// night: on his mat by the lantern, his hands raised; the camera rises over the dark palms
function S8(ctx, t) {
  const u = io(t, 57.0, 64.4);
  const cam = cl(K.lerp(-1640, -1600, u) + K.lerp(10, 0, io(t, 53.0, 57.0)), K.lerp(K.lerp(1.58, 1.72, io(t, 53.0, 57.0)), 0.98, u), K.lerp(1690, 1820, u));
  world(ctx, cam, t, TOD.night, { men: [nightA(t)], lantern: 1, homeWin: 1, noFg: true, light: LAMP_L });
}
const SHOTS = [[0, S0, 0], [5.6, S1, 0.9], [10.6, S2, 0.8], [15.0, S3, 0.8], [21.2, S4, 0.6], [25.8, S5a, 0.6], [29.0, S5b, 0], [30.8, S5c, 0.4],
  [33.4, S5d, 0.4], [35.4, S6a, 0.8], [38.0, S6b, 0.4], [40.2, S6c, 0.4], [44.4, S7a, 0.8], [47.2, S7b, 0.8], [53.0, S8, 1.2, 'dip']];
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
    ctx.save(); ctx.globalAlpha = K.ease.inOutSine(d); ctx.fillStyle = '#05060e'; ctx.fillRect(0, 0, W, H); ctx.restore();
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
  style: 'story_grove', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 860 }, hookBias: 0.05,
  endRegion: { top: 220, bottom: 1130 }, endBias: 0.2,
  scrim: 0.4, vignette: 0.45, grain: 0.045,
};
