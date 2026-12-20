// h3569 «سئل رسول الله صلى الله عليه وسلم: أي الصلاة أفضل؟ قال: طول القنوت» (Jabir; Muslim 756) : STORY EPISODE, a
// narrated question and its answer, then the teaching lived (everyday, no named people, no claim of a further event).
// The hadith: «سُئِل رسول الله ﷺ أي الصلاة أفضل؟ قال: «طُول القُنُوتِ»». HadeethEnc: the Companions asked «من حرصهم على
// إصابة أكثر قدر من الحسنات … أي أعمال الصلاة أفضل؟ القيام أم الركوع أم السجود؟ فأخبر ﷺ أنه طول القيام فيها»;
// words: «القنوت: القيام».
//   0 cover  night, a village mosque courtyard: a row of men standing long in prayer under the lanterns and the stars
//   1 «وعن جابر رضي الله عنه قال:» day: palms and the mud walls of a court with a palm-frond shade
//   2 «سئل رسول الله ﷺ أي الصلاة أفضل؟» men sitting in the shade; one leans forward, his open hand raised, asking towards
//     the right (the one asked is never shown in any form: the frame stops before him, the men only look that way)
//   3 «قال: «طول القنوت».» close on the man who asked, listening, his hand on his chest; his neighbour; the answer is the
//     caption only (top), the camera stays on them
//   4 night in another, later village (stone houses on a hillside): men walk with a lantern to the lit mosque gate
//   5 inside the courtyard: the row stands, hands folded on the chest, long and calm (the lanterns, the stars)
//   6 close: the feet steady on the rug; the camera tilts up to the folded hands
//   7 wide: the sky turns slowly over the courtyard; still they stand; a latecomer joins the end of the row
//   8 after the long standing they bow together, and prostrate
//   9 they stand again for the next rak'ah; the camera rises over the courtyard wall to the stars (the hadith page, the
//     source, the brand).
// Whoever leads the prayer is NEVER in the picture: the rows face the right edge and every shot stops before the front.
// Never the Prophet ﷺ in any form. Faceless adult men only; no women, no children. Nothing for Allah; no light comes from
// the sky (the stars and the lanterns only). No text here: every string comes from render_data.
const MH = 360, GY = 300, FB = 236, HZ = 120, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX, LO, LOX, SC, SCX, TMP, TMPX;
const ANCH = {}, A = {};
const TOPC = [540, 700];

// ------------------------------------------------------------------ the men
const LQ = { skin: '#b4865f', beard: '#1e1612', robe: '#2f6e6a', wrap: '#fbf8f0', wrapStyle: 'turban', trousers: '#2c4442' };   // the man who asks
const LD = [
  { skin: '#c49a78', beard: '#3a2a1e', robe: '#e6dcc6', robe2: '#7a5a3e', cloak: true, wrap: '#f6f0e2', wrapStyle: 'ghutra', trousers: '#6a5a48' },
  { skin: '#c09272', beard: '#5a4a3a', robe: '#9aa6b4', wrap: '#efe8da', wrapStyle: 'cap', trousers: '#4a5260' },
  { skin: '#bd9070', beard: '#9a9288', robe: '#b0803e', wrap: '#f3ecde', wrapStyle: 'turban', trousers: '#5a4630' },
  { skin: '#b88a66', beard: '#2c241e', robe: '#ece4d2', robe2: '#5e6a7a', cloak: true, wrap: '#ffffff', wrapStyle: 'turban', trousers: '#4a4a40' },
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
const lookOf = (r, i) => LX[(i * 3 + (r + 3) * 5) % LX.length];

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k) => K.keys(t, k, K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const breathe = (t, ph = 0) => 0.005 * Math.sin(t * 1.7 + ph);
const REST = [[-0.02, -0.5], [0.02, -0.49]];
const cl = (X, z, sy, Y = GY) => ({ x: X, y: 0, z, hy: sy - Y * z, cx: W / 2 });
const hzOf = (cam) => cam.hy + HZ * cam.z;
function projF(cam, X, Yr, p) { const zp = 1 + (cam.z - 1) * p; return [cam.cx + (X - cam.x * p) * zp, hzOf(cam) + Yr * zp, zp]; }
function man(ctx, cam, a, L) {
  const [x, y, z] = K.proj(cam, a.X, a.Y, 1), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  a.sx = x; a.sy = y; a.s = s;
  if (x < -s || x > W + s || al <= 0.01) return a;
  K.figure(ctx, x, y, s, a.facing, a.pose, a.look, L, { shadowA: 0.36 * al, alpha: al });
  return a;
}
const above = (a, k = 0.06) => [a.sx + a.facing * 0.02 * a.s, a.sy - a.s * (a.pose.mode === 'stand' ? 1.0 : a.pose.mode === 'sit' ? 0.78 : 0.82) - k * a.s - 24];
function soft(dst, q, fn) {
  LOX.setTransform(1, 0, 0, 1, 0, 0); LOX.globalAlpha = 1; LOX.globalCompositeOperation = 'source-over'; LOX.clearRect(0, 0, LO.width, LO.height);
  LOX.setTransform(q, 0, 0, q, 0, 0); fn(LOX); LOX.setTransform(1, 0, 0, 1, 0, 0);
  dst.save(); dst.imageSmoothingEnabled = true; dst.imageSmoothingQuality = 'high';
  dst.drawImage(LO, 0, 0, W * q, H * q, 0, 0, W, H); dst.restore();
}
// draw fn into a scene layer, multiply it by col where it has content, and lay it over ctx (the sky stays as it is)
function graded(ctx, col, fn) {
  SCX.setTransform(1, 0, 0, 1, 0, 0); SCX.globalAlpha = 1; SCX.globalCompositeOperation = 'source-over'; SCX.clearRect(0, 0, W, H);
  fn(SCX);
  TMPX.setTransform(1, 0, 0, 1, 0, 0); TMPX.globalAlpha = 1; TMPX.globalCompositeOperation = 'source-over'; TMPX.clearRect(0, 0, W, H);
  TMPX.drawImage(SC, 0, 0); TMPX.globalCompositeOperation = 'source-in'; TMPX.fillStyle = col; TMPX.fillRect(0, 0, W, H);
  SCX.save(); SCX.globalCompositeOperation = 'multiply'; SCX.drawImage(TMP, 0, 0); SCX.restore();
  ctx.drawImage(SC, 0, 0);
}
function grade(ctx, col, a, mode = 'multiply') { ctx.save(); ctx.globalCompositeOperation = mode; ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); ctx.restore(); }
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
function palmShape(ctx, px, py, hh, z, t, ph, lean, leaf, leafD, trunk, o = {}) {
  const sway = Math.sin(t * 0.8 + ph) * 0.5 + Math.sin(t * 1.9 + ph) * 0.2;
  const tx = px + lean * hh + sway * 5 * z, ty = py - hh;
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = trunk; ctx.lineWidth = Math.max(2, 26 * z);
  ctx.beginPath(); ctx.moveTo(px, py); ctx.quadraticCurveTo(px + lean * hh * 0.2 + 26 * z, py - hh * 0.5, tx, ty); ctx.stroke();
  if (!o.flat) { ctx.strokeStyle = K.rgba('#000000', 0.22); ctx.lineWidth = Math.max(1, 3 * z); for (let k = 1; k < 16; k++) { const u = k / 16, cx = K.lerp(px, tx, u) + Math.sin(u * Math.PI) * 12 * z, cy = K.lerp(py, ty, u); ctx.beginPath(); ctx.moveTo(cx - 12 * z, cy); ctx.lineTo(cx + 12 * z, cy - 5 * z); ctx.stroke(); } }
  for (let k = 0; k < 13; k++) {
    const a = -Math.PI / 2 + (k / 12 - 0.5) * 3.9 + sway * 0.05 * (k % 2 ? 1 : -1), L = (170 + 46 * ((k * 7) % 3)) * z;
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.55 + L * 0.36;
    ctx.fillStyle = k % 2 ? leaf : leafD;
    ctx.beginPath(); ctx.moveTo(tx, ty);
    ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.6, ty + Math.sin(a) * L * 0.6 - L * 0.18, ex, ey);
    ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.5, ty + Math.sin(a) * L * 0.5 + L * 0.04, tx, ty + 5 * z); ctx.fill();
    if (!o.flat) { ctx.strokeStyle = k % 2 ? leafD : leaf; ctx.lineWidth = Math.max(1, 2.4 * z); ctx.beginPath(); for (let q = 2; q < 9; q++) { const u = q / 9, bx = tx + Math.cos(a) * L * u, by = ty + Math.sin(a) * L * u * 0.62 + L * 0.3 * u * u - L * 0.12 * Math.sin(u * Math.PI); ctx.moveTo(bx, by); ctx.lineTo(bx + Math.cos(a + 0.9) * 22 * z, by + Math.sin(a + 0.9) * 22 * z + 8 * z); } ctx.stroke(); }
  }
  ctx.restore();
}

// ------------------------------------------------------------------ painting: the day court (palm-frond shade, mud walls)
function paintCourtWall() {
  const w = 3600, h = 270, pad = 10, [c, x] = K.mk((w + 2 * pad) * PS, (h + 10) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, h * PS);
  const col = '#c9a174';
  x.fillStyle = col; x.beginPath(); x.moveTo(0, 6); x.lineTo(0, -h + 10);
  for (let u = 0; u <= w; u += 12) x.lineTo(u, -h + 6 * Math.sin(u / 53) + 5 * K.rnd(u, 91));
  x.lineTo(w, 6); x.closePath(); x.fill();
  x.save(); x.clip(); wallTex(x, w, h, col, 911, 200);
  const fg = x.createLinearGradient(0, -50, 0, 0); fg.addColorStop(0, K.rgba('#5a3a22', 0)); fg.addColorStop(1, K.rgba('#5a3a22', 0.3)); x.fillStyle = fg; x.fillRect(0, -50, w, 56);
  x.restore();
  return { c, X0: -1800 - pad, Y0: FB - 40 - h, w: w + 2 * pad, h: h + 10 };
}
function paintSand() {
  const [c, x] = K.mk(2400, 1500);
  const g = x.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, '#dcc49c'); g.addColorStop(0.3, '#d2b88e'); g.addColorStop(1, '#b49870');
  x.fillStyle = g; x.fillRect(0, 0, 2400, 1500);
  for (let i = 0; i < 900; i++) {
    const cx = K.rnd(i, 301) * 2400, cy = Math.pow(K.rnd(i, 302), 0.9) * 1500, L = (20 + K.rnd(i, 303) * 70) * (0.6 + cy / 900);
    for (const ox of [-2400, 0, 2400]) K.dab(x, cx + ox, cy, L, 3 + cy / 300, 0, K.shade('#ccb088', (K.rnd(i, 304) - 0.5) * 0.2), 0.25, i + 3000, 3);
  }
  return c;
}
// ------------------------------------------------------------------ painting: the night courtyard (stone arcade, lanterns)
const ARC = { x0: -1700, w: 3600, h: 720, Y: 120 };      // the arcade's base lies deep behind the rows
function paintArcade() {
  const { w, h } = ARC, pad = 10, [c, x] = K.mk((w + 2 * pad) * PS, (h + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, h * PS);
  const wall = '#d9cbb0', deep = '#9a8668';
  x.fillStyle = wall; x.fillRect(0, -h, w, h + 6);
  wallTex(x, w, h, wall, 801, 260);
  for (let k = 0; k < 12; k++) {
    const X = k * 300 + 150, a = X - 112, b = X + 112, top = -520, spring = -350;
    x.fillStyle = deep; x.beginPath(); x.moveTo(a, 0); x.lineTo(a, spring); pointedArch(x, a, b, spring, top); x.lineTo(b, 0); x.closePath(); x.fill();
    const g = x.createLinearGradient(0, top, 0, 0); g.addColorStop(0, K.rgba('#2a1a0e', 0.5)); g.addColorStop(1, K.rgba('#2a1a0e', 0.12)); x.fillStyle = g; x.fill();
    // the back wall of the arcade: a closed door or a niche, a mat rolled
    x.fillStyle = '#5a4630'; x.beginPath(); x.roundRect(X - 30, -170, 60, 170, [30, 30, 0, 0]); x.fill();
    for (let s = 0; s < 13; s++) { const u = s / 12, px = K.lerp(a - 6, b + 6, u), py = spring - Math.sin(Math.PI * u) * (spring - top) * (0.92 + 0.08 * Math.sin(Math.PI * u)) - 8; x.fillStyle = s % 2 ? '#8a6a4a' : '#e8dcc4'; x.beginPath(); x.arc(px, py, 9, 0, K.TAU); x.fill(); }
    const cx = X + 150;
    x.fillStyle = '#cbbb9c'; x.fillRect(cx - 19, spring, 38, -spring);
    x.fillStyle = K.rgba('#4a3a26', 0.25); x.fillRect(cx + 5, spring, 14, -spring);
    x.fillStyle = '#bfae8e'; x.fillRect(cx - 29, spring - 16, 58, 18); x.fillRect(cx - 27, -22, 54, 22);
    // the lantern chain in each arch (the lantern itself is drawn per frame)
    x.strokeStyle = '#3a2a1a'; x.lineWidth = 2; x.beginPath(); x.moveTo(X, top + 10); x.lineTo(X, top + 120); x.stroke();
  }
  x.fillStyle = '#2f5a6a'; x.fillRect(0, -590, w, 14);
  x.fillStyle = '#c9a457'; for (let u = 10; u < w; u += 28) { x.beginPath(); x.moveTo(u, -588); x.lineTo(u + 5, -583); x.lineTo(u, -578); x.lineTo(u - 5, -583); x.closePath(); x.fill(); }
  // the parapet over the arcade (crenellations against the sky)
  for (let u = 0; u < w; u += 44) { x.fillStyle = K.shade(wall, 0.04); x.beginPath(); x.moveTo(u + 4, -h); x.lineTo(u + 4, -h - 22); x.quadraticCurveTo(u + 22, -h - 40, u + 40, -h - 22); x.lineTo(u + 40, -h); x.closePath(); x.fill(); }
  x.fillStyle = '#a89878'; x.fillRect(0, -30, w, 30);
  return { c, X0: ARC.x0 - pad, Y0: ARC.Y - h - 40, w: w + 2 * pad, h: h + 46, yOff: 40 };
}
function paintStone() {
  const [c, x] = K.mk(2400, 1500);
  x.fillStyle = '#b8a688'; x.fillRect(0, 0, 2400, 1500);
  for (let r = 0, y = 0; y < 1500; r++) {
    const hgt = 40 + r * 5; let xx = -K.rnd(r, 401) * 120;
    while (xx < 2400) { const w = 110 + K.rnd(r * 31 + xx, 402) * 90; x.fillStyle = K.shade('#b8a688', (K.rnd(r * 17 + xx | 0, 403) - 0.5) * 0.16); x.fillRect(xx + 2, y + 2, w - 4, hgt - 4); xx += w; }
    y += hgt;
  }
  return c;
}
// the gate of the mosque from the lane (night exterior): a stone wall, an arched gate, a minaret
function paintGate() {
  const w = 2000, h = 620, pad = 20, [c, x] = K.mk((w + 2 * pad) * PS, (h + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, h * PS);
  const col = '#d6c6a6', wh = 330;
  x.fillStyle = col; x.fillRect(0, -wh, w, wh + 6);
  x.save(); x.beginPath(); x.rect(0, -wh, w, wh + 6); x.clip(); wallTex(x, w, wh, col, 331, 220);
  x.strokeStyle = K.rgba('#6a5040', 0.14); x.lineWidth = 1.6; for (let y = -30; y > -wh; y -= 34) { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); }
  x.restore();
  for (let u = 0; u < w; u += 44) { x.fillStyle = K.shade(col, 0.05); x.beginPath(); x.moveTo(u + 4, -wh); x.lineTo(u + 4, -wh - 22); x.quadraticCurveTo(u + 22, -wh - 40, u + 40, -wh - 22); x.lineTo(u + 40, -wh); x.closePath(); x.fill(); }
  const dx = 1000, dw = 170, dh = 260;
  x.fillStyle = '#bba888'; x.beginPath(); x.moveTo(dx - dw / 2 - 24, 0); x.lineTo(dx - dw / 2 - 24, -dh * 0.68); pointedArch(x, dx - dw / 2 - 24, dx + dw / 2 + 24, -dh * 0.68, -dh - 36); x.lineTo(dx + dw / 2 + 24, 0); x.closePath(); x.fill();
  const dg = x.createLinearGradient(0, -dh, 0, 0); dg.addColorStop(0, '#ffcf88'); dg.addColorStop(1, '#ffe2b0');
  x.fillStyle = dg; x.beginPath(); x.moveTo(dx - dw / 2, 0); x.lineTo(dx - dw / 2, -dh * 0.68); pointedArch(x, dx - dw / 2, dx + dw / 2, -dh * 0.68, -dh); x.lineTo(dx + dw / 2, 0); x.closePath(); x.fill();
  // inside the gate: the arcade far away (warm), a hanging lantern
  x.fillStyle = K.rgba('#c08a48', 0.55); for (let k = 0; k < 3; k++) { const ax = dx - 60 + k * 60; x.beginPath(); x.moveTo(ax - 20, -40); x.lineTo(ax - 20, -110); x.quadraticCurveTo(ax, -140, ax + 20, -110); x.lineTo(ax + 20, -40); x.closePath(); x.fill(); }
  // the minaret
  const mx = 1500, mw = 100, mt = -600;
  x.fillStyle = col; x.fillRect(mx - mw / 2, mt, mw, -mt - wh + 4);
  x.fillStyle = K.shade(col, -0.12); x.fillRect(mx + mw / 2 - 26, mt, 26, -mt - wh + 4);
  x.fillStyle = K.shade(col, 0.08); x.fillRect(mx - mw / 2 - 18, mt + 40, mw + 36, 16);
  x.fillStyle = col; x.fillRect(mx - mw / 2 + 10, mt - 60, mw - 20, 60);
  x.fillStyle = '#c8b690'; x.beginPath(); x.moveTo(mx - mw / 2 + 4, mt - 60); x.quadraticCurveTo(mx, mt - 150, mx + mw / 2 - 4, mt - 60); x.closePath(); x.fill();
  for (const yy of [-460, mt - 46]) { x.fillStyle = '#ffcf88'; x.beginPath(); x.roundRect(mx - 12, yy, 24, 40, [12, 12, 2, 2]); x.fill(); }
  return { c, X0: -1000 - pad, Y0: FB - h, w: w + 2 * pad, h: h + 6, gateX: 0 };
}

function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H); [LO, LOX] = K.mk(W / 2, H / 2); [SC, SCX] = K.mk(W, H); [TMP, TMPX] = K.mk(W, H);
  A.wall = paintCourtWall(); A.sand = paintSand(); A.arcade = paintArcade(); A.stone = paintStone(); A.gate = paintGate();
  A.clouds = K.paintSky({ w: 2160, h: 900, seed: 71, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.2, y1: 0.8, cover: 0.3, col: '#c9cfdc', lit: '#ffffff', litBottom: 0.75, sx: 700, sy: 70, flat: false } });
  // stars of the courtyard sky (rotating slowly about a far pole)
  A.stars = [];
  for (let i = 0; i < 260; i++) A.stars.push({ r: 300 + Math.pow(K.rnd(i, 501), 0.7) * 2600, a: K.rnd(i, 502) * K.TAU, s: 0.8 + Math.pow(K.rnd(i, 503), 3) * 2.6, tw: 0.8 + K.rnd(i, 504) * 2.2, b: 0.35 + 0.65 * K.rnd(i, 505) });
}

// ------------------------------------------------------------------ the day court: the shade, the men sitting
const POSTS = [-1250, -820, -390, 40, 470, 900, 1330];
function dayCourt(ctx, cam, t, men, o = {}) {
  const hz = hzOf(cam), g = ctx.createLinearGradient(0, hz - 1500, 0, hz + 20);
  g.addColorStop(0, '#3f70b0'); g.addColorStop(0.5, '#8fb4d6'); g.addColorStop(0.88, '#e2e4dc'); g.addColorStop(1, '#efe2c4');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const c = A.clouds, cw = c.width, drift = -(t * 8 + cam.x * 0.03);
  ctx.save(); ctx.globalAlpha = 0.6; for (let x = ((drift % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(c, x, hz - 1400, cw, c.height); ctx.restore();
  // far palms and low houses beyond the wall
  ctx.fillStyle = '#e0cca8'; ctx.fillRect(0, hz, W, H);
  soft(ctx, 0.5, (cc) => {
    for (let j = 0; j < 30; j++) { const X = -2400 + j * 170 + K.rr(j, 61, -40, 40), [px, py, zp] = projF(cam, X, 70, 0.55); if (px < -300 || px > W + 300) continue; palmShape(cc, px, py, K.rr(j, 62, 380, 560) * zp, zp, t, j, K.rr(j, 63, -0.06, 0.06), '#7e9a5c', '#62804a', '#9a7a5a', { flat: true }); }
    for (let j = 0; j < 14; j++) { const X = -2200 + j * 330, [px, py, zp] = projF(cam, X, 70, 0.55); cc.fillStyle = K.shade('#d6bc94', (K.rnd(j, 64) - 0.5) * 0.1); cc.fillRect(px, py - K.rr(j, 65, 90, 170) * zp, K.rr(j, 66, 150, 260) * zp, 200 * zp); }
  });
  // the court wall, the sand
  const S = A.wall, [sx, sy, z] = K.proj(cam, S.X0, S.Y0, 1); ctx.drawImage(S.c, sx, sy, S.w * z, S.h * z);
  K.drawLayer(ctx, cam, { variants: [A.sand], p: 1, x0: -1200, y0: FB - 40, tile: true }, 0);
  // the frond shade: its shadow on the sand (dappled), the back posts
  const [r0x, r0y] = K.proj(cam, -1500, FB - 10, 1), [r1x, r1y] = K.proj(cam, 1700, GY + 140, 1);
  ctx.save(); ctx.globalAlpha = 0.28; ctx.fillStyle = '#5a3a1e'; ctx.fillRect(r0x, r0y, r1x - r0x, r1y - r0y); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 90; i++) { const X = -1500 + K.rnd(i, 71) * 3200, Y = FB + K.rnd(i, 72) * 200, [px, py, pz] = K.proj(cam, X, Y, 1); if (px < -60 || px > W + 60) continue; const a = 0.1 + 0.06 * Math.sin(t * 0.9 + i); ctx.globalAlpha = a; ctx.drawImage(K.glowSprite('#fff0c8'), px - 26 * pz, py - 6 * pz, 52 * pz, 12 * pz); }
  ctx.restore();
  const LDAY = { dir: -1, rim: '#ffe6b8', rimA: 0.35, key: '#fff0d8', keyA: 0.1, amb: '#3a2616', ambA: 0.16, shadow: '#24182a', tex: 0.12 };
  const post = (X, Y, cc) => { const [px, py, pz] = K.proj(cam, X, Y, 1), [, ty] = K.proj(cam, X, FB - 660, 1); cc.fillStyle = '#7a5a3c'; cc.fillRect(px - 15 * pz, ty, 30 * pz, py - ty); cc.fillStyle = K.rgba('#000000', 0.25); cc.fillRect(px + 4 * pz, ty, 11 * pz, py - ty); cc.strokeStyle = K.rgba('#000000', 0.2); cc.lineWidth = Math.max(1, 2 * pz); for (let k = 1; k < 20; k++) { const yy = K.lerp(ty, py, k / 20); cc.beginPath(); cc.moveTo(px - 15 * pz, yy); cc.lineTo(px + 15 * pz, yy - 5 * pz); cc.stroke(); } };
  for (const X of POSTS) post(X, FB + 6, ctx);
  // the men (sorted by depth)
  for (const a of men.slice().sort((p, q) => p.Y - q.Y)) man(ctx, cam, a, LDAY);
  // the roof of fronds (a long band with a ragged fringe, light through it), then the near posts (soft)
  const [ax, ay, az] = K.proj(cam, -1600, FB - 700, 1), [bx] = K.proj(cam, 1800, FB - 700, 1), [, by] = K.proj(cam, 0, FB - 640, 1);
  ctx.fillStyle = '#6a5232'; ctx.fillRect(ax, ay, bx - ax, by - ay);
  ctx.save(); ctx.beginPath(); ctx.rect(ax, ay - 30 * az, bx - ax, by - ay + 70 * az); ctx.clip();
  for (let i = 0; i < 160; i++) { const X = -1600 + K.rnd(i, 81) * 3400, [px] = K.proj(cam, X, 0, 1), yy = K.lerp(ay - 40 * az, by, K.rnd(i, 82)); ctx.strokeStyle = K.shade('#8a7040', (K.rnd(i, 83) - 0.5) * 0.4); ctx.lineWidth = Math.max(1, 5 * az); ctx.beginPath(); ctx.moveTo(px - 40 * az, yy); ctx.quadraticCurveTo(px, yy + 14 * az, px + 50 * az, yy + 26 * az * K.rnd(i, 84)); ctx.stroke(); }
  for (let i = 0; i < 70; i++) { const X = -1600 + K.rnd(i, 85) * 3400, [px] = K.proj(cam, X, 0, 1), L = (20 + K.rnd(i, 86) * 40) * az; ctx.strokeStyle = '#7a6036'; ctx.lineWidth = Math.max(1, 4 * az); ctx.beginPath(); ctx.moveTo(px, by - 4 * az); ctx.lineTo(px + 6 * az, by + L); ctx.stroke(); }
  ctx.restore();
  ctx.fillStyle = '#5a4026'; ctx.fillRect(ax, by - 14 * az, bx - ax, 12 * az);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 40; i++) { const X = -1600 + K.rnd(i, 87) * 3400, [px] = K.proj(cam, X, 0, 1), yy = K.lerp(ay, by - 20 * az, K.rnd(i, 88)); ctx.globalAlpha = 0.25 + 0.15 * Math.sin(t * 1.1 + i); ctx.drawImage(K.glowSprite('#fff4d0'), px - 14 * az, yy - 6 * az, 28 * az, 12 * az); }
  ctx.restore();
  if (!o.noNear) soft(ctx, 0.4, (cc) => { for (const X of [-1035, 255, 1115]) post(X, GY + 150, cc); });
  K.motes(ctx, t, { n: 30, y0: 300, y1: 1700, col: '#fff0c8', a: 0.26, r: [1.1, 2.8], rise: 6, seed: 47 });
  grade(ctx, '#ffe8c8', 0.12);
}
// the men sitting in the shade, facing right (towards the one asked, never shown); Q asks
const SITTERS = [
  { who: 'Q', X: -300, Y: GY, sc: 1, look: LQ },
  { who: 'M2', X: -40, Y: GY + 8, sc: 1, look: LD[1] },
  { who: 'M3', X: -560, Y: GY - 44, sc: 0.95, look: LD[0] },
  { who: 'M4', X: -200, Y: GY - 52, sc: 0.95, look: LD[2] },
  { who: 'M5', X: 110, Y: GY - 46, sc: 0.95, look: LD[3] },
];
function sitters(t) {
  return SITTERS.map((m, i) => {
    const a = { ...m, facing: 1 };
    let hands = [[0.15, -0.17], [0.18, -0.16]], lean = 0.06, head = breathe(t, i) + 0.03 * Math.sin(t * 0.5 + i);
    if (m.who === 'Q') {
      const ask = io(t, 11.4, 12.0) * (1 - io(t, 17.0, 17.6)), chest = io(t, 18.2, 18.7);
      hands[1] = mixP(mixP([0.18, -0.16], [0.3, -0.38], ask), [0.07, -0.3], chest);
      lean = 0.06 + 0.1 * ask; head = -0.04 * ask + breathe(t) + chest * (0.06 + 0.05 * Math.max(0, Math.sin((t - 19.0) * 2.4)) * (t > 19.0 && t < 21.6 ? 1 : 0));
    } else if (t > 18.6) head += 0.05 * pulse(t, 19.0 + i * 0.3, 19.4 + i * 0.3, 20.0 + i * 0.3, 20.5 + i * 0.3);
    a.pose = K.sitPose({ lean, hands, headTilt: head });
    return a;
  });
}
function S1(ctx, t) {
  const cam = cl(kf(t, [[6.0, 340], [11.0, 160]]), kf(t, [[6.0, 0.6], [11.0, 0.72]]), kf(t, [[6.0, 1500], [11.0, 1560]]));
  dayCourt(ctx, cam, t, sitters(t), { noNear: true });
  ANCH.nar = TOPC;
}
function S2(ctx, t) {
  const cam = cl(kf(t, [[11.0, -130], [17.8, -170]]), kf(t, [[11.0, 1.3], [17.8, 1.48]]), 1700);
  const men = sitters(t); dayCourt(ctx, cam, t, men);
  const q = men[0]; ANCH.ask = above(q, 0.1);
}
function S3(ctx, t) {
  const cam = cl(kf(t, [[17.8, -150], [23.0, -170]]), kf(t, [[17.8, 2.2], [23.0, 2.38]]), 1780);
  dayCourt(ctx, cam, t, sitters(t));
  ANCH.ans = TOPC;
}

// ------------------------------------------------------------------ night: the lane and the gate
function nightSky(ctx, cam, t, rot = 0) {
  const hz = hzOf(cam), g = ctx.createLinearGradient(0, hz - 1700, 0, hz + 10);
  g.addColorStop(0, '#040918'); g.addColorStop(0.5, '#0c1640'); g.addColorStop(0.85, '#1a2656'); g.addColorStop(1, '#283668');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // the stars turn slowly about a pole far above the left of the frame
  const pole = [-900 - cam.x * 0.02, -1400], a0 = 0.012 * t + rot;
  ctx.save(); ctx.fillStyle = '#fff6e2';
  for (let i = 0; i < A.stars.length; i++) {
    const st = A.stars[i], a = st.a + a0, x = pole[0] + Math.cos(a) * st.r, y = pole[1] + Math.sin(a) * st.r;
    if (x < -10 || x > W + 10 || y < -10 || y > hz - 60) continue;
    const tw = 0.55 + 0.45 * Math.sin(t * st.tw + i * 2.3), al = st.b * tw * (1 - 0.6 * K.clamp(y / Math.max(1, hz) - 0.4));
    if (st.s > 2.6) K.glow(ctx, x, y, st.s * 5, '#fff6e2', al * 0.5);
    ctx.globalAlpha = al; ctx.beginPath(); ctx.arc(x, y, st.s, 0, K.TAU); ctx.fill();
  }
  ctx.restore();
  return hz;
}
function hillTown(ctx, cam, t) {
  // the dark hillside with the houses of the village stepping up it, a few windows lit
  const prof = (X) => -250 - 150 * Math.max(0, Math.sin((X + 800) / 900)) - 50 * Math.sin(X / 310);
  K.profile(ctx, { ...cam, hy: hzOf(cam) }, 0.45, (X) => prof(X) - 60, '#161e42');
  for (let j = 0; j < 60; j++) {
    const X = -2600 + j * 95 + K.rr(j, 91, -20, 20), [px, py, zp] = projF(cam, X, prof(X) + 10 + K.rr(j, 95, 0, 60), 0.45);
    if (px < -80 || px > W + 80) continue;
    const w = K.rr(j, 92, 50, 110) * zp, h = K.rr(j, 93, 40, 90) * zp;
    ctx.fillStyle = '#26305c'; ctx.fillRect(px, py - h, w, h + 60 * zp); ctx.fillStyle = '#323e70'; ctx.fillRect(px, py - h, w * 0.4, h + 60 * zp);
    if (K.rnd(j, 94) < 0.32) { const fl = 0.85 + 0.15 * Math.sin(t * 3 + j); ctx.fillStyle = K.rgba('#ffc878', 0.85 * fl); ctx.fillRect(px + w * 0.55, py - h * 0.6, 6 * zp, 8 * zp); ctx.save(); ctx.globalCompositeOperation = 'lighter'; K.glow(ctx, px + w * 0.55 + 3 * zp, py - h * 0.6 + 4 * zp, 26 * zp, '#ffb860', 0.3 * fl); ctx.restore(); }
  }
}
function handLantern(ctx, x, y, s, t) {
  const fl = 0.85 + 0.1 * Math.sin(t * 11.3) + 0.05 * Math.sin(t * 23.7);
  ctx.save();
  ctx.strokeStyle = '#2a1e14'; ctx.lineWidth = Math.max(1, s * 0.006); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + s * 0.04); ctx.stroke();
  ctx.fillStyle = '#ffd890'; ctx.fillRect(x - s * 0.025, y + s * 0.04, s * 0.05, s * 0.07);
  ctx.strokeStyle = '#3a2a1a'; ctx.strokeRect(x - s * 0.025, y + s * 0.04, s * 0.05, s * 0.07);
  ctx.fillStyle = '#3a2a1a'; ctx.fillRect(x - s * 0.03, y + s * 0.035, s * 0.06, s * 0.01); ctx.fillRect(x - s * 0.03, y + s * 0.108, s * 0.06, s * 0.01);
  ctx.globalCompositeOperation = 'lighter'; K.glow(ctx, x, y + s * 0.075, s * 0.5, '#ffb860', 0.4 * fl); K.glow(ctx, x, y + s * 0.075, s * 0.12, '#fff0c0', 0.5 * fl);
  ctx.restore();
}
const LNIGHT = { dir: 1, rim: '#ffc27a', rimA: 0.55, key: '#ffd8a0', keyA: 0.12, amb: '#141c44', ambA: 0.45, shadow: '#0c0a1a', tex: 0.12 };
function S4(ctx, t) {
  const cam = cl(kf(t, [[23.0, -330], [28.6, -90]]), kf(t, [[23.0, 1.12], [28.6, 1.24]]), 1700);
  nightSky(ctx, cam, t);
  hillTown(ctx, cam, t);
  // the lane (stone), the gate wall (graded to night), the lit gate
  graded(ctx, '#6a74b0', (x) => {
    K.drawLayer(x, cam, { variants: [A.stone], p: 1, x0: -1200, y0: FB - 2, tile: true }, 0);
    const S = A.gate, [sx, sy, z] = K.proj(cam, S.X0, S.Y0, 1); x.drawImage(S.c, sx, sy, S.w * z, S.h * z);
  });
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const fl = 0.9 + 0.1 * Math.sin(t * 7.1);
  const [gx, gy] = K.proj(cam, 0, FB - 120, 1); K.glow(ctx, gx, gy, 240 * cam.z, '#ffb860', 0.55 * fl, 'lighter', 1.4); K.glow(ctx, gx, gy + 20 * cam.z, 90 * cam.z, '#fff0c0', 0.5 * fl);
  for (const yy of [-460 + 20, -600 - 26]) { const [mx, my] = K.proj(cam, 500, FB + yy, 1); K.glow(ctx, mx, my, 70 * cam.z, '#ffb860', 0.5 * fl); }
  for (const lx of [-170, 170]) { const [px, py] = K.proj(cam, lx, FB - 230, 1); K.glow(ctx, px, py, 120 * cam.z, '#ffb860', 0.45 * fl); K.glow(ctx, px, py, 30 * cam.z, '#fff0c0', 0.7 * fl); }
  ctx.restore();
  // three men walk along the lane and in through the gate; the first carries a lantern
  const men = [[-900, 23.0, 3], [-1080, 23.0, 0], [-1280, 23.0, 5]].map(([X0, t0, li], k) => {
    const v = 180, tDoor = t0 + -X0 / v;
    const a = { who: `W${k}`, X: X0 + (t - t0) * v, Y: GY + 4 - k * 16, facing: 1, look: LX[li], sc: 1 };
    if (t > tDoor) { const u = io(t, tDoor, tDoor + 0.9); a.X = K.lerp(0, 6, u); a.Y = K.lerp(GY + 4 - k * 16, FB + 4, u); a.sc = K.lerp(1, 0.9, u); a.alpha = 1 - K.sstep(0.5, 1, u); }
    a.pose = K.walkPose((t - t0) * v / MH, { lean: 0.05 });
    if (k === 0) a.pose.hands[1] = [0.16, -0.5];
    return a;
  });
  for (const a of men.sort((p, q) => p.Y - q.Y)) { man(ctx, cam, a, LNIGHT); if (a.who === 'W0' && (a.alpha ?? 1) > 0.05) { const h = a.pose._hands[1]; handLantern(ctx, a.sx + a.facing * h[0] * a.s, a.sy + h[1] * a.s, a.s, t); } }
  K.motes(ctx, t, { n: 16, y0: 600, y1: 1700, col: '#ffd8a0', a: 0.18, r: [1, 2.4], rise: 6, seed: 19 });
}

// ------------------------------------------------------------------ the courtyard at night: the rows (side view, facing right)
const RDX = 250, DI = 46, DXI = 26;
const sideX = (r, l) => r * RDX + DXI * l;
const sideY = (l) => GY + 20 - DI * l;
const sideSc = (l) => 1 - 0.042 * l;
const CH = [[0.08, -0.62], [0.1, -0.63]], EARS = [[0.05, -0.9], [0.08, -0.9]], KNEES = [[0.1, -0.3], [0.12, -0.31]];
function prayPose(tk, fold, ruku, tb) {
  let hf = mixP(REST[0], EARS[0], tk), hn = mixP(REST[1], EARS[1], tk);
  hf = mixP(hf, CH[0], fold * (1 - tk)); hn = mixP(hn, CH[1], fold * (1 - tk));
  hf = mixP(hf, KNEES[0], ruku); hn = mixP(hn, KNEES[1], ruku);
  return K.standPose({ lean: 1.2 * ruku, hands: [hf, hn], headTilt: -0.05 * tk + 0.12 * ruku + 0.07 * fold * (1 - ruku) + breathe(tb) });
}
function sujud(u) { const p = K.prostratePose(K.lerp(0.45, 1, K.ease.inOutSine(K.clamp(u)))); p.neck = 0.25; return p; }
const RK = 44.4, RU = 45.8, SJ = 46.6, SU = 47.8, SJ2 = 48.3;
// pose of a man at time t (o.again: the next rak'ah, standing again)
function prayAt(t, i, o = {}) {
  const d = 0.03 * ((i * 7) % 5);
  if (o.again || t < RK + d) return prayPose(0, 1, 0, t + i);
  if (t < SJ + d) { const ruku = io(t, RK + d, RK + 0.5 + d) * (1 - io(t, RU + d, RU + 0.5 + d)); return prayPose(0, 1 - ruku, ruku, t + i); }
  if (t < SU + d) return sujud(K.prog(t, SJ + d, SJ + 0.6 + d));
  if (t < SJ2 + d) { const up = io(t, SU + d, SU + 0.4 + d); if (up < 0.999) { const p = K.prostratePose(1 - up); p.neck = 0.25 * (1 - up); return p; } return K.kneelPose({ lean: 0.04, hands: [[0.11, -0.2], [0.13, -0.19]], headTilt: 0.1 + breathe(t, i) }); }
  return sujud(K.prog(t, SJ2 + d, SJ2 + 0.6 + d));
}
const NR = { 0: 6, 1: 6, 2: 6, 3: 6 };
function rows(t, o = {}) {
  const out = [];
  for (const r of [3, 2, 1, 0]) for (let i = 0; i < NR[r] + (r === 0 ? 1 : 0); i++) {
    const late = r === 0 && i === NR[0];
    if (late && t < 38.4 && !o.again) continue;
    const a = { who: `R${r}_${i}`, X: sideX(r, i), Y: sideY(i), sc: sideSc(i), facing: 1, look: late ? LD[3] : lookOf(r, i), r, i };
    a.pose = prayAt(t, i + 3 * r, o);
    if (late && !o.again) {
      // the latecomer walks in from the left at his depth, stops at the end of the row, says the takbir, folds his hands
      const arrive = 40.6, X1 = a.X;
      if (t < arrive) { const dd = (arrive - t) * 220; a.X = X1 - dd; a.pose = K.walkPose(-dd / MH, { lean: 0.05 }); }
      else if (t < RK) { const tk = pulse(t, 40.9, 41.15, 41.3, 41.55), fold = io(t, 41.3, 41.6); a.pose = prayPose(tk, fold, 0, t + 9); }
    }
    out.push(a);
  }
  return out;
}
const lineX = (r, Y) => r * RDX + 33 + (DXI - 1.5) * (GY + 20 - Y) / DI;
function lanternAt(ctx, x, y, z, t, k) {
  const fl = 0.86 + 0.09 * Math.sin(t * 9.1 + k * 1.7) + 0.05 * Math.sin(t * 21.3 + k);
  ctx.fillStyle = '#3a2a1a'; ctx.beginPath(); ctx.moveTo(x - 20 * z, y); ctx.lineTo(x + 20 * z, y); ctx.lineTo(x + 11 * z, y - 12 * z); ctx.lineTo(x - 11 * z, y - 12 * z); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffd890'; ctx.beginPath(); ctx.moveTo(x - 17 * z, y); ctx.lineTo(x + 17 * z, y); ctx.lineTo(x + 12 * z, y + 46 * z); ctx.lineTo(x - 12 * z, y + 46 * z); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = Math.max(1, 2 * z); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 46 * z); ctx.stroke();
  ctx.fillStyle = '#3a2a1a'; ctx.fillRect(x - 13 * z, y + 46 * z, 26 * z, 6 * z);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; K.glow(ctx, x, y + 24 * z, 260 * z, '#ffb050', 0.45 * fl); K.glow(ctx, x, y + 24 * z, 60 * z, '#fff0c0', 0.6 * fl); ctx.restore();
}
const LROW = { dir: 1, rim: '#ffc27a', rimA: 0.38, key: '#ffd8a0', keyA: 0.16, amb: '#1c2250', ambA: 0.3, shadow: '#0c0a1a', tex: 0.12 };
function courtyard(ctx, cam, t, men, o = {}) {
  nightSky(ctx, cam, t, o.rot || 0);
  // a minaret against the stars beyond the arcade (dark), then the arcade (graded to the night, its lanterns lit)
  const [mx, my, mz] = projF(cam, 1300, -10, 0.7);
  ctx.fillStyle = '#121a3a'; ctx.fillRect(mx - 50 * mz, my - 700 * mz, 100 * mz, 700 * mz); ctx.fillRect(mx - 66 * mz, my - 560 * mz, 132 * mz, 14 * mz);
  ctx.beginPath(); ctx.moveTo(mx - 40 * mz, my - 700 * mz); ctx.quadraticCurveTo(mx, my - 800 * mz, mx + 40 * mz, my - 700 * mz); ctx.fill();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; K.glow(ctx, mx, my - 620 * mz, 40 * mz, '#ffb860', 0.4); ctx.restore();
  const z = cam.z;
  graded(ctx, '#5a6098', (ctx) => {
  const S = A.arcade, [sx, sy] = K.proj(cam, S.X0, S.Y0, 1);
  ctx.drawImage(S.c, sx, sy, S.w * z, S.h * z);
  K.drawLayer(ctx, cam, { variants: [A.stone], p: 1, x0: -1200, y0: ARC.Y, tile: true }, 0);
  // the rugs of the rows (red bands with their gold row lines running into the depth)
  for (let r = -2; r <= 3; r++) {
    const pA = K.proj(cam, lineX(r, GY + 220), GY + 220, 1), pB = K.proj(cam, lineX(r, ARC.Y + 6), ARC.Y + 6, 1);
    const bA = K.proj(cam, lineX(r, GY + 220) + RDX * 0.66, GY + 220, 1), bB = K.proj(cam, lineX(r, ARC.Y + 6) + RDX * 0.66, ARC.Y + 6, 1);
    ctx.fillStyle = r % 2 ? '#7a2a26' : '#8e3a2e'; ctx.beginPath(); ctx.moveTo(pA[0], pA[1]); ctx.lineTo(bA[0], bA[1]); ctx.lineTo(bB[0], bB[1]); ctx.lineTo(pB[0], pB[1]); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = K.rgba('#e2b866', 0.7); ctx.lineWidth = Math.max(1.2, 3 * z); ctx.beginPath(); ctx.moveTo(pA[0], pA[1]); ctx.lineTo(pB[0], pB[1]); ctx.stroke();
    ctx.strokeStyle = K.rgba('#e2b866', 0.35); ctx.beginPath(); ctx.moveTo(bA[0], bA[1]); ctx.lineTo(bB[0], bB[1]); ctx.stroke();
  }
  });
  // the lanterns and their light
  for (let k = 0; k < 12; k++) {
    const X = ARC.x0 + k * 300 + 150, [lx, ly, lz] = K.proj(cam, X, ARC.Y - 520 + 130, 1);
    if (lx < -300 || lx > W + 300) continue;
    lanternAt(ctx, lx, ly, lz, t, k);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; const [fx, fy] = K.proj(cam, X + 80, GY + 40, 1); ctx.globalAlpha = 0.22; ctx.drawImage(K.glowSprite('#ffb860'), fx - 260 * lz, fy - 60 * lz, 520 * lz, 120 * lz); ctx.restore();
  }
  // the men (rows at the right run beyond the frame), back to front
  const list = men.filter((a) => { const [x, , zz] = K.proj(cam, a.X, a.Y, 1), s = MH * zz * a.sc; return x > -s && x < W + s; }).sort((p, q) => p.Y - q.Y || p.X - q.X);
  if (o.dof) { soft(ctx, 0.42, (c) => { for (const a of list.filter((m) => !o.dof(m))) man(c, cam, a, LROW); }); for (const a of list.filter(o.dof)) man(ctx, cam, a, LROW); }
  else for (const a of list) man(ctx, cam, a, LROW);
  K.motes(ctx, t, { n: 22, y0: 300, y1: 1700, col: '#ffd8a0', a: 0.18, r: [1, 2.4], rise: 4, seed: 23 });
}

// ------------------------------------------------------------------ the shots
// cover: the row standing long in the lantern light, the stars above
function S0(ctx, t) {
  const ts = 30 + 0.02 * t;
  courtyard(ctx, cl(100 + 3 * t, 1.5 + 0.01 * t, 1800), ts, rows(ts));
}
// inside: the row stands, hands folded; the camera moves slowly along it
function S5(ctx, t) {
  const cam = cl(kf(t, [[28.6, -10], [34.6, 160]]), kf(t, [[28.6, 1.15], [34.6, 1.28]]), 1790);
  courtyard(ctx, cam, t, rows(t));
}
// close: the feet steady on the rug; the camera tilts up to the folded hands
function S6(ctx, t) {
  const u = io(t, 34.8, 38.4);
  const cam = cl(kf(t, [[34.6, 70], [38.6, 84]]), 4.4, K.lerp(1560, 2560, u), GY - 46);
  courtyard(ctx, cam, t, rows(t), { dof: (a) => a.who === 'R0_1' });
}
// wide: the sky turns slowly over the courtyard; still they stand; a latecomer joins the end of the row
function S7(ctx, t) {
  const cam = cl(kf(t, [[38.6, 250], [43.6, 285]]), kf(t, [[38.6, 0.98], [43.6, 1.02]]), 1720);
  courtyard(ctx, cam, t, rows(t), { rot: 0.05 * (t - 38.6) });
}
// after the long standing: they bow together, and prostrate
function S8(ctx, t) {
  const cam = cl(kf(t, [[43.6, 120], [49.0, 80]]), kf(t, [[43.6, 1.22], [49.0, 1.1]]), 1780);
  courtyard(ctx, cam, t, rows(t), { rot: 0.25 });
}
// they stand again (the next rak'ah); the camera rises over the courtyard to the stars
function S9(ctx, t) {
  const u = io(t, 49.0, 58.0);
  const z = K.lerp(1.1, 0.6, u), cam = cl(Math.min(K.lerp(80, 40, u), 1000 - 540 / z), z, K.lerp(1780, 1880, u));
  courtyard(ctx, cam, t, rows(t, { again: true }), { rot: 0.25 });
}
const SHOTS = [[0, S0, 0], [6.0, S1, 1.0, 'dip'], [11.0, S2, 0.8], [17.8, S3, 0.6], [23.0, S4, 1.2, 'dip'], [28.6, S5, 1.0], [34.6, S6, 0.8], [38.6, S7, 0.8],
  [43.6, S8, 0.6], [49.0, S9, 1.0]];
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
  style: 'story_qiyam', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 860 }, hookBias: 0.05,
  endRegion: { top: 220, bottom: 1130 }, endBias: 0.2,
  scrim: 0.4, vignette: 0.45, grain: 0.045,
};
