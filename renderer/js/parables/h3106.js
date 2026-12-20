// h3106 «إذا اشتد الحر فأبردوا بالصلاة، فإن شدة الحر من فيح جهنم» (Ibn ‘Umar, Abu Hurayrah, Abu Dharr; al-Bukhari & Muslim):
// STORY EPISODE for a SAYING. The film shows an ordinary summer noon at a small town mosque, built only from the hadith and
// its HadeethEnc explanation (no named people, no claim of a historical event): «أمر النبي ﷺ أن تؤخر صلاة الظهر عند اشتداد
// الحر … إلى وقت البرد لئلا يشغله الحر والغم عن الخشوع»; benefits: «وقدر الإبراد ظهور الظل للجدران»، «طلب راحة المصلي، ليكون
// أحضر لقلبه». The REASON in the hadith (the heat is from the breath of Hell) is of the unseen: it stays words in the caption;
// nothing of fire or Hell is ever drawn — only this world: the blazing noon, the men waiting in the shade, the prayer later.
//   0 cover   blazing noon: the men wait in the shade of the palm-frond awning by the mosque; the white sun high above
//   1 (hook)  from the white sky and the sun the camera cranes down to the mosque on its lane; heat shimmers on the ground
//   2 «عن عبد الله بن عمر …» a man walks along the bright lane; his shadow is a small pool under his feet; he stops, shades
//     his eyes with his hand and looks up at the sun; he walks on
//   3 «عن النبي ﷺ أنه قال:» he comes into the shade of the awning; a man sitting there shows him a place; he sits down
//   4 «إذا اشتد الحر» the sun close: its glare and rays through the palm fronds; the camera tilts down to the empty lane in the
//     heat haze
//   5 «فأبردوا بالصلاة.» in the shade: the old man pours water from his jug into a cup and gives it to him; they wait
//   6 «فإن شدة الحر من فيح جهنم» wide: the men sit quietly in the strip of shade; the lane beyond blazes and shimmers
//   7 time-lapse: the sun goes down behind the mosque; the shadow of the wall and the minaret stretches across the lane (the
//     sign of «الإبراد»: the shade of the walls); the light turns gold, a breeze moves the palms, birds fly
//   8 the cooler hour: the men rise and walk in through the door one after another
//   9 the prayer inside in calm light: the opening takbir together, bowing, prostrating, sitting; the hadith page, the
//     source, the brand.
// The front of the rows and whoever leads the prayer are NEVER in the picture (the rows face the right edge and every shot
// stops before the rows ahead). Never the Prophet ﷺ in any form: his words are captions only. Faceless adult men only; no
// women, no children. Nothing for Allah. No text here: every string comes from render_data.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX, LO, LOX, HZ, HZX;
const A = {}, TOPC = [W / 2, 400];

// ------------------------------------------------------------------ the men (distinct, consistent looks)
// A the walker: cream robe, brown cloak, white head-cloth, dark beard. B the old man by the water jar: olive robe, white
// turban, grey beard. C: teal robe, white cap. Dd: sand robe, white turban, black beard.
const LK = {
  A: { skin: '#c49a78', beard: '#3a2a1e', robe: '#e6dcc6', robe2: '#7a5a3e', cloak: true, wrap: '#f6f0e2', wrapStyle: 'ghutra', trousers: '#6a5a48' },
  B: { skin: '#bd9070', beard: '#b8b2a8', robe: '#7d8a5a', wrap: '#fbf8f0', wrapStyle: 'turban', trousers: '#4e5236' },
  C: { skin: '#b4865f', beard: '#1e1612', robe: '#2f6e6a', wrap: '#f3ecde', wrapStyle: 'cap', trousers: '#2c4442' },
  Dd: { skin: '#b88a66', beard: '#2c241e', robe: '#d6c49a', wrap: '#ffffff', wrapStyle: 'turban', trousers: '#4a4a40' },
};
const LX = [
  { skin: '#c09272', beard: '#5a4a3a', robe: '#c8bca4', robe2: '#7a6a4a', cloak: true, wrap: '#f2ece0', wrapStyle: 'ghutra', trousers: '#5a4a3c' },
  { skin: '#bd9070', beard: '#8a8378', robe: '#9aa486', wrap: '#ffffff', wrapStyle: 'turban', trousers: '#6b5a48' },
  { skin: '#c49a78', beard: '#4a3a2e', robe: '#a9b2bc', wrap: '#efe8da', wrapStyle: 'turban', trousers: '#5a4a3c' },
  { skin: '#b0805a', beard: '#2c241e', robe: '#e8dcc4', robe2: '#a06a4a', cloak: true, wrap: '#ddd6c6', wrapStyle: 'ghutra', trousers: '#54463a' },
  { skin: '#c09272', beard: '#6e6258', robe: '#c2a07a', wrap: '#f3ecde', wrapStyle: 'turban', trousers: '#5a4a3c' },
  { skin: '#b98d68', beard: '#241a12', robe: '#8e7052', wrap: '#ece2cc', wrapStyle: 'turban', trousers: '#4e4032' },
];
// rows in the hall face right (+X); man i of a row stands DI deeper and DXI further right than man i-1
const RDX = 250, DI = 46, DXI = 26, NR = { 0: 6, 1: 6 };
const ROW0 = [LK.B, LK.Dd, LK.A, LK.C, LX[0], LX[4]];
const lookOf = (r, i) => (r === 0 ? ROW0[i] : LX[(i * 3 + (r + 3) * 5) % LX.length]);
const sideX = (r, l) => r * RDX + DXI * l;
const sideY = (l) => GY + 20 - DI * l;
const sideSc = (l) => 1 - 0.042 * l;

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const REST = [[-0.02, -0.5], [0.02, -0.49]], KNEE = [[0.17, -0.17], [0.19, -0.16]];
const breathe = (t, ph = 0) => 0.006 * Math.sin(t * 1.9 + ph);
const cm = (X, z, hy) => ({ x: X, y: 0, z, hy, cx: W / 2 });
const cl = (X, z, sy, Y = GY) => cm(X, z, sy - Y * z);
const LIGHT_IN = { dir: -1, rim: '#ffe2b0', rimA: 0.5, key: '#fff0d8', keyA: 0.12, amb: '#3a2616', ambA: 0.08, shadow: '#24182a', tex: 0.12 };
function manL(ctx, cam, a, L) {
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
function handScr(a, i) { const h = a.pose._hands?.[i] || a.pose.hands[i]; return [a.sx + a.facing * h[0] * a.s, a.sy + h[1] * a.s]; }
// stand <-> sit: a soft dissolve stand -> kneel -> sit (u 0..1), as in the other episodes
function sitDown(u, hands = KNEE, lean = 0.05) {
  if (u <= 0) return { pose: K.standPose({ lean }) };
  if (u >= 1) return { pose: K.sitPose({ lean: 0.06, hands }) };
  if (u < 0.5) return { pose: K.standPose({ lean: lean + 0.1 }), pose2: K.kneelPose({ lean: 0.18 }), mix: K.smooth(u * 2) };
  return { pose: K.kneelPose({ lean: 0.18 }), pose2: K.sitPose({ lean: 0.06, hands }), mix: K.smooth(u * 2 - 1) };
}
function lerpPose(p, q, u) {
  if (u <= 0) return p; if (u >= 1) return q;
  const L = (a, b) => a.map((v, i) => K.lerp(v, b[i], u));
  return { ...q, hip: L(p.hip, q.hip), lean: K.lerp(p.lean || 0, q.lean || 0, u), feet: p.feet.map((f, i) => L(f, q.feet[i])),
    hands: p.hands.map((h, i) => L(h, q.hands[i])), headTilt: K.lerp(p.headTilt || 0, q.headTilt || 0, u), sway: K.lerp(p.sway || 0, q.sway || 0, u) };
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
  const mx = -FAC.x0 + 300, mw = 120, mt = -1180;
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
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H); [LO, LOX] = K.mk(W / 2, H / 2); [HZ, HZX] = K.mk(W, 700);
  A.hall = paintHall();
  A.carpet = paintCarpet();
  A.facade = paintFacade();
  A.lane = paintLane();
  A.facadeDark = K.tint(A.facade.c, '#4a3c5a', 0.45);
  A.clouds = K.paintSky({ w: 2160, h: 900, seed: 73, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.25, y1: 0.75, cover: 0.18, col: '#dfe6ee', lit: '#ffffff', litBottom: 0.75, sx: 800, sy: 60, flat: false } });
  A.mat = paintMat();
}
// the reed mat under the awning (woven stripes)
function paintMat() {
  const [c, x] = K.mk(560, 70);
  x.fillStyle = '#c9a86a'; x.fillRect(0, 0, 560, 70);
  for (let u = 0; u < 560; u += 14) { x.fillStyle = (u / 14) % 2 ? '#b8955a' : '#d6b87c'; x.fillRect(u, 0, 7, 70); }
  x.fillStyle = K.rgba('#7a5a30', 0.5); for (const v of [8, 34, 60]) x.fillRect(0, v, 560, 3);
  x.strokeStyle = '#8a6a3a'; x.lineWidth = 3; x.strokeRect(1.5, 1.5, 557, 67);
  return c;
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
// the prayer inside starts at 46.6 s (the hour has cooled)
const TK = 46.6, RK = 50.6, RU = 52.8, SJ = 53.8, SU = 56.3;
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
// the men of the hall at time t (side view): two rows standing straight; the row ahead runs off the right edge
function hallMen(t, o = {}) {
  const out = [];
  for (const r of [1, 0]) for (let i = 0; i < NR[r]; i++) {
    const l = i, a = { who: `R${r}_${i}`, X: sideX(r, l), Y: sideY(l), sc: sideSc(l), facing: 1, look: lookOf(r, i), r, i };
    a.pose = prayAt(t, i + 3 * r, o);
    out.push(a);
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
    soft(ctx, 0.42, (c) => { for (const a of far) manL(c, cam, a, LIGHT_IN); });
    for (const a of near) { manL(ctx, cam, a, LIGHT_IN); out[a.who] = a; }
  } else for (const a of men) { manL(ctx, cam, a, LIGHT_IN); out[a.who] = a; }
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

// ------------------------------------------------------------------ the time of day: blazing noon -> the cooler hour
// lapse 0 (noon) .. 1 (the shade of the walls has come)
const LAPSE = [34.8, 40.8];
const lapseAt = (t) => io(t, LAPSE[0], LAPSE[1]);
function tod(t) {
  const u = lapseAt(t);
  return {
    u, noon: 1 - u,
    sky: [[0, K.mix('#5f95ca', '#3c6aa8', u)], [0.45, K.mix('#c2d9e8', '#87abd0', u)], [0.8, K.mix('#fbf1dc', '#f1d2a2', u)], [1, K.mix('#fff4dc', '#f7c98c', u)]],
    sunX: K.lerp(0.8, 0.2, u), sunH: K.lerp(1320, 600, u), sunR: K.lerp(40, 34, u),
    sunCol: K.mix('#ffffff', '#fff0c8', u), halo: K.mix('#fff6dc', '#ffd28c', u),
    glare: 0.14 * (1 - u), haze: 4.2 * (1 - K.sstep(0.1, 0.6, u)), heat: 1 - K.sstep(0.05, 0.5, u),
    shadowL: K.lerp(6, 330, K.ease.inOutSine(u)),
    gradeC: K.mix('#ffe8c4', '#ffdcb0', u), gradeA: K.lerp(0.14, 0.16, u),
    figL: {
      dir: K.lerp(-0.25, -1, u), rim: K.mix('#fffaf0', '#ffc98a', u), rimA: K.lerp(0.42, 0.72, u), key: K.mix('#ffffff', '#ffe0b4', u),
      keyA: K.lerp(0.3, 0.12, u), amb: K.mix('#fff4dc', '#4a3a50', u), ambA: K.lerp(0.08, 0.1, u), shadow: '#24182a', tex: 0.12,
    },
  };
}
// shade 0..1 (under the awning, or in the wall's shadow later): soft cool light
function shadeL(L, sh) {
  if (sh <= 0.01) return L;
  return { ...L, rimA: L.rimA * (1 - 0.6 * sh), keyA: L.keyA * (1 - 0.7 * sh), amb: '#3a3046', ambA: K.lerp(L.ambA, 0.2, sh), dir: -1 };
}

// ------------------------------------------------------------------ the awning (palm fronds on palm-trunk posts)
const AW = { X0: -680, X1: -100, YP: GY + 34, HP: 450, YB: FB - 455, posts: [-655, -125] };
const awFrontY = () => AW.YP - AW.HP;                     // world y of the roof's front edge
function inShade(X, Y) { return K.clamp((X - AW.X0 + 20) / 60) * K.clamp((AW.X1 + 30 - X) / 60) * (Y < AW.YP + 30 ? 1 : 0); }
// behind the men: the shade on the wall and on the ground, the underside of the roof
function awningBack(ctx, cam, t, P) {
  const p = (X, Y) => K.proj(cam, X, Y, 1);
  const [x0, yb] = p(AW.X0, AW.YB), [x1] = p(AW.X1, AW.YB), [, yf] = p(0, awFrontY()), [, yw] = p(0, FB), [, yg] = p(0, AW.YP + 26), z = cam.z;
  // shade on the wall below the roof and on the ground under it (at noon the sun is above: the shade lies right under)
  ctx.save();
  ctx.fillStyle = K.rgba('#2a2036', 0.34 * P.noon + 0.1); ctx.fillRect(x0, yb, x1 - x0, yw - yb);
  const g = ctx.createLinearGradient(0, yw, 0, yg); g.addColorStop(0, K.rgba('#2a2036', 0.42)); g.addColorStop(0.85, K.rgba('#2a2036', 0.34)); g.addColorStop(1, K.rgba('#2a2036', 0));
  ctx.fillStyle = g; ctx.fillRect(x0 - 14 * z, yw, x1 - x0 + 28 * z, yg - yw);
  // dappled light through the fronds (small bright specks that breathe)
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 26; i++) {
    const X = K.lerp(AW.X0 + 20, AW.X1 - 20, K.rnd(i, 61)), Y = K.lerp(FB + 8, AW.YP + 10, K.rnd(i, 62)), [sx, sy] = p(X, Y);
    const a = (0.06 + 0.05 * Math.sin(t * 1.3 + i * 2.1)) * P.noon;
    ctx.globalAlpha = a; ctx.drawImage(K.glowSprite('#fff2cc'), sx - 22 * z, sy - 6 * z, 44 * z, 12 * z);
  }
  ctx.restore();
  // the underside of the roof: palm ribs across, the frond thatch between
  const ug = ctx.createLinearGradient(0, yb, 0, yf); ug.addColorStop(0, '#4a3420'); ug.addColorStop(1, '#7a5e38');
  ctx.fillStyle = ug; ctx.beginPath(); ctx.moveTo(x0, yb); ctx.lineTo(x1, yb); ctx.lineTo(x1, yf); ctx.lineTo(x0, yf); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.rect(x0, yb, x1 - x0, yf - yb); ctx.clip();
  // the palm ribs laid across (front to back), and the frond thatch on them, with thin slits of sky light
  for (let X = AW.X0 + 18; X < AW.X1; X += 46) { const [sx] = p(X, 0); ctx.fillStyle = '#3a2814'; ctx.fillRect(sx - 4 * z, yb, 8 * z, yf - yb); }
  for (let i = 0; i < 90; i++) {
    const X = K.lerp(AW.X0, AW.X1, K.rnd(i, 71)), u = K.rnd(i, 72), [sx] = p(X, 0), sy = K.lerp(yb, yf, u);
    ctx.strokeStyle = K.rgba(K.shade('#9a8050', (K.rnd(i, 73) - 0.5) * 0.4), 0.8); ctx.lineWidth = 4 * z;
    ctx.beginPath(); ctx.moveTo(sx - 34 * z, sy); ctx.quadraticCurveTo(sx, sy - 6 * z, sx + 34 * z, sy + 5 * z); ctx.stroke();
  }
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 14; i++) { const [sx] = p(K.lerp(AW.X0, AW.X1, K.rnd(i, 75)), 0), sy = K.lerp(yb, yf, K.rnd(i, 76)); ctx.fillStyle = K.rgba('#fff2c8', 0.5 * P.noon + 0.1); ctx.fillRect(sx, sy, 16 * z, 2.5 * z); }
  ctx.restore();
  ctx.fillStyle = '#3e2c1a'; ctx.fillRect(x0, yb - 8 * z, x1 - x0, 12 * z);
}
// in front of the men: the posts and the frond fringe of the roof's front edge
function awningFront(ctx, cam, t) {
  const p = (X, Y) => K.proj(cam, X, Y, 1), z = cam.z, yf = awFrontY();
  for (const X of AW.posts) {
    const [sx, sy] = p(X, AW.YP), [, st] = p(X, yf);
    if (sx < -60 || sx > W + 60) continue;
    ctx.save(); ctx.globalAlpha = 0.3; ctx.drawImage(K.glowSprite('#000000'), sx - 30 * z, sy - 6 * z, 60 * z, 12 * z); ctx.restore();
    const g = ctx.createLinearGradient(sx - 13 * z, 0, sx + 13 * z, 0); g.addColorStop(0, '#9a7448'); g.addColorStop(0.5, '#7a5634'); g.addColorStop(1, '#4e3620');
    ctx.fillStyle = g; ctx.fillRect(sx - 13 * z, st, 26 * z, sy - st);
    ctx.strokeStyle = K.rgba('#2e1e10', 0.45); ctx.lineWidth = 2 * z;
    for (let y = st + 14 * z; y < sy; y += 22 * z) { ctx.beginPath(); ctx.moveTo(sx - 13 * z, y); ctx.lineTo(sx + 13 * z, y + 5 * z); ctx.stroke(); }
  }
  // the front edge: a beam and the hanging frond tips (they stir in the hot air)
  const [x0, y0] = p(AW.X0 - 20, yf), [x1] = p(AW.X1 + 20, yf);
  ctx.fillStyle = '#6a4c2c'; ctx.fillRect(x0, y0 - 16 * z, x1 - x0, 20 * z);
  for (let i = 0; i < 64; i++) {
    const u = (i + 0.5) / 64, X = K.lerp(AW.X0 - 20, AW.X1 + 20, u), [sx] = p(X, yf), L = (46 + 30 * K.rnd(i, 81)) * z;
    const sw = Math.sin(t * 1.6 + i * 0.7) * 3 * z;
    ctx.fillStyle = i % 3 ? '#8f8250' : '#a89a60';
    ctx.beginPath(); ctx.moveTo(sx - 7 * z, y0 - 18 * z); ctx.lineTo(sx + 7 * z, y0 - 18 * z); ctx.lineTo(sx + sw + 1.5 * z, y0 + L); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = K.rgba('#fff4d0', 0.35); ctx.fillRect(x0, y0 - 18 * z, x1 - x0, 3 * z);
}
// the big clay water jar on its stand (porous: a drop falls into the bowl below now and then)
const JAR = { X: -630, Y: GY - 40 };
function waterJar(ctx, cam, t) {
  const [x, y, z] = K.proj(cam, JAR.X, JAR.Y, 1), s = z;
  ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), x - 60 * s, y - 8 * s, 120 * s, 16 * s); ctx.restore();
  ctx.strokeStyle = '#5a3e24'; ctx.lineWidth = 7 * s; ctx.lineCap = 'round';
  for (const d of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x + d * 38 * s, y); ctx.lineTo(x + d * 24 * s, y - 70 * s); ctx.stroke(); }
  ctx.fillStyle = '#6a4a2c'; ctx.fillRect(x - 40 * s, y - 76 * s, 80 * s, 9 * s);
  // the bowl under it
  ctx.fillStyle = '#8a5a36'; ctx.beginPath(); ctx.ellipse(x, y - 6 * s, 22 * s, 8 * s, 0, 0, Math.PI); ctx.fill();
  ctx.fillStyle = '#c9d8dc'; ctx.beginPath(); ctx.ellipse(x, y - 8 * s, 19 * s, 4 * s, 0, 0, K.TAU); ctx.fill();
  // the jar
  const jy = y - 74 * s, g = ctx.createLinearGradient(x - 50 * s, 0, x + 50 * s, 0);
  g.addColorStop(0, '#c48a5a'); g.addColorStop(0.45, '#a8683e'); g.addColorStop(1, '#6a3e22');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - 18 * s, jy - 118 * s);
  ctx.bezierCurveTo(x - 62 * s, jy - 92 * s, x - 56 * s, jy - 10 * s, x - 14 * s, jy + 6 * s); ctx.lineTo(x + 14 * s, jy + 6 * s);
  ctx.bezierCurveTo(x + 56 * s, jy - 10 * s, x + 62 * s, jy - 92 * s, x + 18 * s, jy - 118 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.rgba('#3a2010', 0.35); ctx.beginPath(); ctx.ellipse(x, jy - 22 * s, 40 * s, 22 * s, 0, 0, Math.PI); ctx.fill();   // damp lower half
  ctx.fillStyle = '#8a5434'; ctx.fillRect(x - 20 * s, jy - 130 * s, 40 * s, 14 * s);
  ctx.fillStyle = '#7a5634'; ctx.beginPath(); ctx.ellipse(x, jy - 131 * s, 27 * s, 7 * s, 0, 0, K.TAU); ctx.fill();   // wooden lid
  // the drop
  const ph = ((t - 0.3) % 1.7 + 1.7) % 1.7;
  if (ph < 0.5) { const dy = K.ease.inCubic(ph / 0.5) * 58 * s; ctx.fillStyle = K.rgba('#d8eef4', 0.9); ctx.beginPath(); ctx.ellipse(x + 2 * s, jy + 6 * s + dy, 2.4 * s, 3.4 * s, 0, 0, K.TAU); ctx.fill(); }
}
// small things in hands: the clay jug, the cup, the stream of water
function jug(ctx, x, y, s, tilt) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt);
  const g = ctx.createLinearGradient(-0.04 * s, 0, 0.04 * s, 0); g.addColorStop(0, '#c08a5c'); g.addColorStop(1, '#7a4a2a');
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0.01 * s, 0.04 * s, 0.05 * s, 0, 0, K.TAU); ctx.fill();
  ctx.fillRect(-0.016 * s, -0.06 * s, 0.032 * s, 0.03 * s);
  ctx.beginPath(); ctx.moveTo(0.012 * s, -0.06 * s); ctx.lineTo(0.04 * s, -0.072 * s); ctx.lineTo(0.016 * s, -0.048 * s); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#6a3e22'; ctx.lineWidth = 0.008 * s; ctx.beginPath(); ctx.arc(-0.04 * s, -0.01 * s, 0.022 * s, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke();
  ctx.restore();
  const px = 0.04 * s, py = -0.072 * s, c = Math.cos(tilt), sn = Math.sin(tilt);
  return [x + px * c - py * sn, y + px * sn + py * c];
}
function cup(ctx, x, y, s, full = 0) {
  ctx.fillStyle = '#8a5a36'; ctx.beginPath(); ctx.moveTo(x - 0.026 * s, y - 0.03 * s); ctx.lineTo(x + 0.026 * s, y - 0.03 * s); ctx.lineTo(x + 0.018 * s, y + 0.012 * s); ctx.lineTo(x - 0.018 * s, y + 0.012 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = full > 0.05 ? K.rgba('#cfe4ea', 0.6 + 0.4 * full) : '#4a3020'; ctx.beginPath(); ctx.ellipse(x, y - 0.03 * s, 0.026 * s, 0.007 * s, 0, 0, K.TAU); ctx.fill();
}
function stream(ctx, a, b, s, t) {
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = K.rgba('#e4f2f6', 0.85); ctx.lineWidth = Math.max(1.5, 0.008 * s);
  ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(a[0] + (b[0] - a[0]) * 0.8, a[1], b[0], b[1]); ctx.stroke();
  ctx.globalCompositeOperation = 'lighter';
  for (let k = 0; k < 4; k++) { const u = ((t * 2.2 + k / 4) % 1); const px = K.lerp(a[0], b[0], 1 - (1 - u) * (1 - u)), py = K.lerp(a[1], b[1], u * u); ctx.globalAlpha = 0.5; ctx.drawImage(K.glowSprite('#ffffff'), px - 5, py - 5, 10, 10); }
  ctx.restore();
}

// ------------------------------------------------------------------ the people outside, by time
const WALK_V = 140;
// A: walks in from the right along the lane, stops below the minaret (shades his eyes, looks up at the sun), walks on into
// the shade and sits down; then the water; at the cooler hour he rises and walks in with the others
function stateA(t) {
  const a = { who: 'A', look: LK.A, Y: GY + 14, facing: -1, sc: 1 };
  const X1 = 1200 - WALK_V * (9.8 - 4.0);                      // where he stops (≈ 388)
  if (t < 9.8) { a.X = 1200 - WALK_V * (t - 4.0); a.pose = K.walkPose(WALK_V * (t - 4.0) / MH, { lean: 0.07 }); return a; }
  if (t < 11.4) {
    a.X = X1;
    const w = K.walkPose(WALK_V * (9.8 - 4.0) / MH, { lean: 0.07 });
    const st = K.standPose({ hands: [REST[0], [0.1, -0.95]], headTilt: -0.16 });
    a.pose = lerpPose(lerpPose(w, K.standPose({ headTilt: 0 }), io(t, 9.8, 10.15)), st, pulse(t, 10.0, 10.5, 10.95, 11.35));
    return a;
  }
  const SEATX = -440;
  const tSeat = 11.4 + (X1 - SEATX) / WALK_V;                  // ≈ 17.0
  if (t < tSeat) { a.X = X1 - WALK_V * (t - 11.4); a.pose = K.walkPose((WALK_V * (9.8 - 4.0) + WALK_V * (t - 11.4)) / MH, { lean: 0.06 }); a.Y = K.lerp(GY + 14, GY + 18, io(t, 14.0, 16.0)); return a; }
  a.X = SEATX; a.Y = GY + 18;
  if (t < RISE + 0.6) {
    const s = sitDown(io(t, tSeat, tSeat + 0.8));
    if (t >= tSeat + 0.8) {
      // the cup: he takes it (28.0), holds it at his chest, drinks (29.8-31.0), lowers it on his knee
      let hn = KNEE[1];
      if (t > 27.5 && t < 34.6) {
        hn = t < 28.0 ? mixP(KNEE[1], [0.07, -0.27], io(t, 27.5, 28.0))
          : t < 29.6 ? mixP([0.07, -0.27], [0.11, -0.31], io(t, 28.0, 28.6))
            : mixP(mixP([0.11, -0.31], [0.07, -0.47], io(t, 29.6, 30.2)), [0.2, -0.18], io(t, 31.2, 31.9));
      }
      const tilt = -0.1 * pulse(t, 29.7, 30.2, 31.0, 31.4) + 0.02 * Math.sin(t * 0.7);
      s.pose = K.sitPose({ lean: 0.06, hands: [KNEE[0], hn], headTilt: tilt + breathe(t, 1) });
    }
    a.pose = s.pose; a.pose2 = s.pose2; a.mix = s.mix;
    a.cup = t > 28.0 && t < RISE + 0.6; a.cupFull = t < 30.6 ? 1 : 0;
    a.facing = -1;
    return a;
  }
  return rising(a, t, 2);
}
// the three already waiting in the shade
function stateB(t) {
  const a = { who: 'B', look: LK.B, X: -580, Y: GY - 8, facing: 1, sc: 1 };
  if (t >= RISE + 0.9) return rising(a, t, 3);
  let hf = KNEE[0], hn = KNEE[1], tilt = 0.05 + breathe(t, 2);
  // 24.4 he lifts the jug; 25.4-27.0 he pours into the cup in his far hand; 27.0 the jug down; 27.4 he holds out the cup
  if (t > 24.2 && t < 28.4) {
    hn = t < 27.0 ? mixP([0.22, -0.05], [0.2, -0.33], io(t, 24.4, 25.0)) : mixP([0.2, -0.33], [0.22, -0.05], io(t, 27.0, 27.4));
    hf = t < 27.4 ? mixP(KNEE[0], [0.28, -0.2], io(t, 24.6, 25.2)) : mixP([0.28, -0.2], [0.33, -0.27], io(t, 27.4, 27.9));
    tilt = 0.12;
  }
  if (t >= 28.4 && t < 29.0) hf = mixP([0.33, -0.27], KNEE[0], io(t, 28.4, 29.0));
  a.pose = K.sitPose({ lean: 0.05 + (t > 24.2 && t < 28.4 ? 0.06 : 0), hands: [hf, hn], headTilt: tilt });
  a.jug = true; a.jugUp = t > 24.4 && t < 27.4;
  a.pourU = pulse(t, 25.3, 25.6, 26.8, 27.1);
  a.cup = t > 24.6 && t < 28.0;
  return a;
}
function stateC(t) {
  const a = { who: 'C', look: LK.C, X: -210, Y: GY - 2, facing: -1, sc: 1 };
  if (t >= RISE) return rising(a, t, 0);
  // he shows the newcomer a place beside him (15.8-16.9)
  const show = pulse(t, 15.7, 16.1, 16.7, 17.1);
  a.pose = K.sitPose({ lean: 0.05 + 0.08 * show, hands: [KNEE[0], mixP(KNEE[1], [0.33, -0.2], show)], headTilt: 0.04 + breathe(t, 3) - 0.04 * pulse(t, 13.0, 13.6, 14.4, 15.0) });
  return a;
}
function stateDd(t) {
  const a = { who: 'Dd', look: LK.Dd, X: -330, Y: GY - 22, facing: 1, sc: 0.97 };
  if (t >= RISE + 0.3) return rising(a, t, 1);
  a.pose = K.sitPose({ lean: 0.04, hands: [[0.15, -0.2], [0.18, -0.19]], headTilt: 0.06 + breathe(t, 4) });
  return a;
}
// the cooler hour: each man rises (RISE + 0.3 k: C, Dd, A, B) and walks to the door (world X 0), in through it
const DOORX = 0, RISE = 41.0;
function rising(a, t, k) {
  const t0 = RISE + 0.3 * k, tw = t0 + 0.8;
  const s = sitDown(1 - io(t, t0, tw));
  if (t < tw) { a.pose = s.pose; a.pose2 = s.pose2; a.mix = s.mix; return a; }
  // walk right along the lane to the door
  const tStart = tw + 0.15, v = 170, x0 = a.X, tDoor = tStart + (DOORX - x0) / v;
  a.facing = 1;
  if (t < tStart) { a.pose = K.standPose({}); return a; }
  if (t < tDoor) { a.X = x0 + v * (t - tStart); a.pose = K.walkPose(v * (t - tStart) / MH, { lean: 0.05 }); return a; }
  const u = io(t, tDoor, tDoor + 0.9);
  a.X = K.lerp(DOORX, DOORX + 8, u); a.Y = K.lerp(a.Y, FB + 4, u); a.sc = K.lerp(a.sc || 1, 0.9, u); a.alpha = 1 - K.sstep(0.5, 1, u);
  a.pose = K.walkPose(v * (t - tStart) / MH, { lean: 0.05 });
  if (t > tDoor + 0.9) a.alpha = 0;
  return a;
}
const people = (t) => [stateB(t), stateDd(t), stateC(t), stateA(t)];

// ------------------------------------------------------------------ outside: sky, sun, lane, mosque, awning, people
function sunXY(cam, P) { const hz = cam.hy - 40 * cam.z; return [P.sunX * W - cam.x * 0.03, hz - P.sunH]; }
function outside(ctx, cam, t, o = {}) {
  const P = tod(t), hz = cam.hy - 40 * cam.z;
  const g = ctx.createLinearGradient(0, hz - 1600, 0, hz + 30);
  for (const [u, c] of P.sky) g.addColorStop(u, c);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const [sx, sy] = sunXY(cam, P);
  K.glow(ctx, sx, sy, 1100, P.halo, 0.32 + 0.3 * P.noon); K.glow(ctx, sx, sy, 380, '#ffffff', 0.35 * P.noon);
  K.rays(ctx, sx, sy, 1300, '#fff8e8', 0.2 * (o.rays ?? 0.45) * P.noon, t, { n: 16, spread: 6.28, dir: 0, width: 0.05, seed: 7 });
  K.sun(ctx, sx, sy, P.sunR, 1, { col: P.sunCol, halo: P.halo });
  const c = A.clouds, cw = c.width, drift = -(t * 8 + 90 * (K.clamp(t, LAPSE[0], LAPSE[1]) - LAPSE[0]) + cam.x * 0.03);
  ctx.save(); ctx.globalAlpha = 0.55; for (let x = ((drift % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(c, x, hz - 1500, cw, c.height); ctx.restore();
  // birds after the heat (the cooler hour)
  if (P.u > 0.6) birds(ctx, cam, t);
  K.drawLayer(ctx, cam, { variants: [A.lane], p: 1, x0: -1200, y0: FB - 4, tile: true }, 0);
  // the shadow of the mosque and its minaret on the lane: it grows as the sun goes down behind them
  wallShadow(ctx, cam, P);
  const list = [];
  list.push({ Y: FB - 2, f: () => { const S = A.facade, [x0, y0, z] = K.proj(cam, S.X0, S.Y0, 1); ctx.drawImage(S.c, x0, y0, S.w * z, S.h * z);
    if (P.u > 0.01) { ctx.save(); ctx.globalAlpha = 0.6 * P.u; ctx.drawImage(A.facadeDark, x0, y0, S.w * z, S.h * z); ctx.restore(); } } });
  list.push({ Y: FB - 1, f: () => { const [dx, dy, z] = K.proj(cam, 0, FB - 120, 1); K.glow(ctx, dx, dy, 150 * z, '#ffc878', 0.22, 'lighter', 1.5); } });
  for (const [X, h, ph] of [[-1250, 640, 0], [1180, 660, 2.1], [1480, 600, 1.3]]) list.push({ Y: FB - 3, f: () => palm(ctx, cam, t + 1.5 * Math.max(0, t - LAPSE[0]), X, FB - 30, h, ph) });
  list.push({ Y: FB, f: () => awningBack(ctx, cam, t, P) });
  list.push({ Y: GY - 60, f: () => { const [mx, my, z] = K.proj(cam, AW.X0 + 20, GY - 46, 1); ctx.drawImage(A.mat, mx, my, 520 * z, 70 * z); } });
  list.push({ Y: JAR.Y, f: () => waterJar(ctx, cam, t) });
  const men = o.men || [];
  for (const a of men) list.push({ Y: a.Y, f: () => drawPerson(ctx, cam, t, a, P) });
  list.push({ Y: AW.YP + 1, f: () => awningFront(ctx, cam, t) });
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  if (P.heat > 0.02) heatLines(ctx, cam, t, P.heat * (o.heatK ?? 1));
  // heat shimmer over the hot ground and the base of the walls (noon only)
  if (P.haze > 0.2) {
    const [, yw] = K.proj(cam, 0, FB, 1);
    heatHaze(ctx, Math.max(0, yw - 260 * cam.z), Math.min(H, yw + 90 * cam.z), P.haze * (o.hazeK ?? 1), t);
    if (o.hazeLow) heatHaze(ctx, Math.max(0, H - 420), H, P.haze * 0.8, t + 3);
  }
  // the glare of the noon light
  if (P.glare > 0.005) { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = P.glare; ctx.fillStyle = '#fff6e2'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  grade(ctx, P.gradeC, P.gradeA);
  K.motes(ctx, t, { n: 26, y0: 500, y1: 1750, col: '#fff2d0', a: 0.22, r: [1.2, 3], rise: 6, seed: 93 });
}
function wallShadow(ctx, cam, P) {
  const L = P.shadowL;
  if (L < 1) return;
  const p = (X, Y) => K.proj(cam, X, Y, 1), lean = 0.55;   // the shadows lean right: the sun is low on the left behind the mosque
  ctx.save(); ctx.fillStyle = K.rgba('#30284a', 0.42);
  // the wall
  const a = p(-1100, FB), b = p(1100, FB), c = p(1100 + L * lean, FB + L), d = p(-1100 + L * lean, FB + L);
  ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); ctx.closePath(); ctx.fill();
  // the minaret: a long thin shadow
  const Lm = L * 2.6, m0 = p(250, FB), m1 = p(350, FB), m2 = p(350 + Lm * lean * 1.1, FB + Lm), m3 = p(250 + Lm * lean * 1.1, FB + Lm);
  ctx.globalAlpha = K.clamp(L / 60);
  ctx.beginPath(); ctx.moveTo(m0[0], m0[1]); ctx.lineTo(m1[0], m1[1]); ctx.lineTo(m2[0], m2[1]); ctx.lineTo(m3[0], m3[1]); ctx.closePath(); ctx.fill();
  ctx.restore();
}
function birds(ctx, cam, t) {
  ctx.save(); ctx.strokeStyle = K.rgba('#3a3040', 0.7); ctx.lineCap = 'round';
  for (let k = 0; k < 6; k++) {
    const t0 = 38.0 + k * 0.35, u = (t - t0) / 9;
    if (u < 0 || u > 1) continue;
    const x = K.lerp(-80, W + 80, u) + 60 * Math.sin(k * 2.3), y = 520 - 160 * u + 40 * Math.sin(k * 1.7) + 12 * Math.sin(t * 2 + k), fl = Math.sin(t * 14 + k * 2), w = 12;
    ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(x - w, y - fl * 5); ctx.quadraticCurveTo(x - w * 0.4, y - 4, x, y); ctx.quadraticCurveTo(x + w * 0.4, y - 4, x + w, y - fl * 5); ctx.stroke();
  }
  ctx.restore();
}
// the heat rising from the sunlit ground: soft wavy streaks drifting up and fading (never in the shade of the awning)
function heatLines(ctx, cam, t, a) {
  const [, yw] = K.proj(cam, 0, FB, 1), [ax0] = K.proj(cam, AW.X0 - 30, 0, 1), [ax1] = K.proj(cam, AW.X1 + 30, 0, 1);
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#fffaf0';
  for (let k = 0; k < 26; k++) {
    const life = 2.6 + K.rnd(k, 91), ph = ((t + K.rnd(k, 92) * life) % life) / life, cyc = Math.floor((t + K.rnd(k, 92) * life) / life);
    const x = K.rnd(k * 31 + cyc, 93) * W, y0 = yw + 40 + K.rnd(k * 17 + cyc, 94) * (H - yw), y = y0 - ph * 260 * cam.z, hgt = 70 * cam.z;
    if (x > ax0 && x < ax1 && y > yw - 300 * cam.z) continue;
    const al = a * 0.22 * Math.sin(Math.PI * ph);
    if (al < 0.01) continue;
    ctx.globalAlpha = al; ctx.lineWidth = 3 * cam.z;
    ctx.beginPath();
    for (let j = 0; j <= 12; j++) { const v = j / 12, px = x + Math.sin(v * 6.3 + t * 3 + k) * 6 * cam.z, py = y - v * hgt; j ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    ctx.stroke();
  }
  ctx.restore();
}
function heatHaze(ctx, y0, y1, amp, t) {
  const h = Math.min(700, Math.ceil(y1 - y0));
  if (h < 8 || amp < 0.2) return;
  HZX.setTransform(1, 0, 0, 1, 0, 0); HZX.globalAlpha = 1; HZX.clearRect(0, 0, W, 700);
  HZX.drawImage(ctx.canvas, 0, y0, W, h, 0, 0, W, h);
  for (let y = 0; y < h; y += 4) {
    const u = y / h, a = amp * Math.sin(Math.PI * u);
    const dx = a * Math.sin(y * 0.11 + t * 7.3) + a * 0.45 * Math.sin(y * 0.27 - t * 11.1);
    ctx.drawImage(HZ, 0, y, W, 4, dx, y0 + y, W, 4);
  }
}
function drawPerson(ctx, cam, t, a, P) {
  const [x, y, z] = K.proj(cam, a.X, a.Y, 1), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  a.sx = x; a.sy = y; a.s = s;
  if (x < -s || x > W + s || al <= 0.01) return;
  const sh = Math.max(inShade(a.X, a.Y), K.clamp((P.shadowL - 30) / 120) * (a.Y < FB + P.shadowL ? 1 : 0.6));
  // the cast shadow: a small pool under the feet at noon, a long shadow towards the camera later
  const Ls = K.lerp(0.06, 0.55, P.u);
  if (sh < 0.7) {
    ctx.save(); ctx.globalAlpha = 0.24 * al * (1 - sh); ctx.translate(x, y);
    if (P.u < 0.05) { ctx.drawImage(K.glowSprite('#1a0e06'), -s * 0.16, -s * 0.025, s * 0.32, s * 0.05); }
    else { ctx.transform(1, 0, -0.55 * Ls * 2, -0.18 * Ls * 2, 0, 0); ctx.drawImage(K.glowSprite('#1a0e06'), -s * 0.16, -s, s * 0.32, s); }
    ctx.restore();
  }
  const L = shadeL(P.figL, sh);
  if (a.pose2 && a.mix > 0) {
    K.figure(ctx, x, y, s, a.facing, a.pose, a.look, L, { shadowA: 0.3 * al * (1 - a.mix), alpha: al * (1 - a.mix) });
    K.figure(ctx, x, y, s, a.facing, a.pose2, a.look, L, { shadowA: 0.3 * al * a.mix, alpha: al * a.mix });
    a.pose = a.pose2;
  } else K.figure(ctx, x, y, s, a.facing, a.pose, a.look, L, { shadowA: 0.32 * al, alpha: al });
  // props in hands
  if (a.who === 'B') {
    if (a.jug) {
      if (a.jugUp) {
        const h = handScr(a, 1), sp = jug(ctx, h[0], h[1] - 0.02 * s, s, 0.25 + 1.0 * a.pourU);
        if (a.cup) { const hc = handScr(a, 0); cup(ctx, hc[0], hc[1] - 0.01 * s, s, K.clamp((t - 25.6) / 1.2)); if (a.pourU > 0.6) stream(ctx, sp, [hc[0], hc[1] - 0.04 * s], s, t); }
      } else {
        const [gx, gy] = K.proj(cam, a.X + 0.22 * MH, a.Y - 4, 1); jug(ctx, gx, gy - 0.05 * s, s, 0);
        if (a.cup) { const hc = handScr(a, 0); cup(ctx, hc[0], hc[1] - 0.01 * s, s, 1); }
      }
    }
  }
  if (a.who === 'A' && a.cup) {
    const h = handScr(a, 1); cup(ctx, h[0], h[1] - 0.01 * s, s, a.cupFull);
  }
}

// ------------------------------------------------------------------ the shots
// cover: blazing noon; the men wait in the shade by the mosque; the old man holds out the cup
function S0(ctx, t) {
  const cam = cl(-390 + 6 * t, 1.25 + 0.01 * t, 1810);
  outside(ctx, cam, 27.9, { men: people(27.9) });
}
// from the sun down to the mosque on its lane (hook); the walker appears far on the right
function S1(ctx, t) {
  const u = io(t, 0.8, 6.8);
  const cam = cl(K.lerp(260, 380, u), K.lerp(0.6, 0.74, u), K.lerp(2500, 1820, u));
  outside(ctx, cam, t, { men: [stateA(t), ...people(t).slice(0, 3)], rays: 1 - u * 0.6 });
}
// the walker on the bright lane: he stops, shades his eyes, looks up at the sun, walks on
function S2(ctx, t) {
  const a = stateA(t);
  const cam = cl(kf(t, [[6.6, a.X + 60], [9.8, 470], [11.4, 420], [13.6, 190]]), kf(t, [[6.6, 1.2], [10.0, 1.42], [11.4, 1.42], [13.6, 1.3]]), 1800);
  outside(ctx, cam, t, { men: [a] });
}
// into the shade of the awning: C shows him a place; he sits down
function S3(ctx, t) {
  const cam = cl(kf(t, [[13.0, -150], [17.8, -390], [19.4, -400]]), kf(t, [[13.0, 1.05], [19.4, 1.16]]), 1760);
  outside(ctx, cam, t, { men: people(t) });
}
// the sun close (looking up, rays, the palm fronds), then the camera tilts down to the empty lane in the heat haze
function S4(ctx, t) {
  const u = io(t, 19.4, 23.6);
  const cam = cl(K.lerp(560, 650, u), K.lerp(1.0, 1.15, u), K.lerp(2700, 1700, u));
  outside(ctx, cam, t, { men: [], rays: 1, hazeK: 1.4, hazeLow: true });
  fronds(ctx, t, 1 - u);
}
// palm fronds framing the top corner, out of focus (the sun shot)
function fronds(ctx, t, a) {
  if (a <= 0.02) return;
  soft(ctx, 0.35, (c) => {
    c.save(); c.globalAlpha = a;
    for (let k = 0; k < 9; k++) {
      const ang = 0.15 + k * 0.17 + 0.03 * Math.sin(t * 0.9 + k), L = 900 + 120 * (k % 3), x0 = -60, y0 = -80;
      const ex = x0 + Math.cos(ang) * L, ey = y0 + Math.sin(ang) * L;
      c.fillStyle = k % 2 ? '#2e4a26' : '#3c5a2e';
      c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(x0 + Math.cos(ang - 0.1) * L * 0.6, y0 + Math.sin(ang - 0.1) * L * 0.6, ex, ey);
      c.quadraticCurveTo(x0 + Math.cos(ang + 0.08) * L * 0.5, y0 + Math.sin(ang + 0.08) * L * 0.5, x0, y0 + 30); c.fill();
    }
    c.restore();
  });
}
// in the shade: the water from the jug into the cup, the cup given
function S5(ctx, t) {
  const cam = cl(kf(t, [[23.6, -500], [29.6, -470]]), kf(t, [[23.6, 1.62], [29.6, 1.74]]), 1700);
  outside(ctx, cam, t, { men: people(t), hazeK: 0.6 });
}
// wide: they wait in the strip of shade; the lane beyond blazes
function S6(ctx, t) {
  const cam = cl(kf(t, [[28.8, -150], [35.0, -230]]), kf(t, [[28.8, 0.86], [35.0, 0.96]]), 1640);
  outside(ctx, cam, t, { men: people(t), hazeLow: true });
}
// time-lapse: the sun goes down behind the mosque; the shadow of the walls stretches across the lane
function S7(ctx, t) {
  const cam = cl(kf(t, [[34.2, -60], [41.6, 20]]), kf(t, [[34.2, 0.7], [41.6, 0.74]]), kf(t, [[34.2, 1560], [41.6, 1500]]));
  // the men stay; small shifts of posture in steps (time passing)
  outside(ctx, cam, t, { men: people(Math.min(t, RISE - 0.05)).map((a, k) => (t > LAPSE[0] && t < LAPSE[1] ? { ...a, pose: { ...a.pose, headTilt: (a.pose.headTilt || 0) + 0.06 * Math.sin(Math.floor((t - LAPSE[0]) * 2.5) * 1.7 + k) } } : a)) });
}
// the cooler hour: they rise and walk in through the door
function S8(ctx, t) {
  const cam = cl(kf(t, [[40.6, -330], [43.4, -200], [46.2, -90]]), kf(t, [[40.6, 1.0], [46.2, 1.08]]), 1790);
  outside(ctx, cam, t, { men: people(t) });
}
// the prayer in calm light: the opening takbir together, standing
function S9a(ctx, t) {
  const cam = cl(kf(t, [[45.6, -40], [50.8, -10]]), kf(t, [[45.6, 1.62], [50.8, 1.74]]), 1770);
  hall(ctx, cam, t, { men: hallMen(t) });
}
// bowing as one (wide, the camera draws back)
function S9b(ctx, t) {
  const cam = cl(kf(t, [[50.4, -20], [54.2, -60]]), kf(t, [[50.4, 1.3], [54.2, 1.12]]), 1760);
  hall(ctx, cam, t, { men: hallMen(t, { cap: SJ - 0.02 }) });
}
// prostrating as one; then sitting (the hadith page comes over it)
function S9c(ctx, t) {
  const u = io(t, 53.6, 63.0);
  const cam = cl(K.lerp(-40, 10, u), K.lerp(1.5, 1.08, u), K.lerp(1700, 1760, u));
  hall(ctx, cam, Math.max(t, SJ), { men: hallMen(Math.max(t, SJ)) });
}
const SHOTS = [[0, S0, 0], [1.0, S1, 0.9], [6.6, S2, 0.6], [13.4, S3, 0.6], [19.0, S4, 0.6], [24.0, S5, 0.5], [29.2, S6, 0.5], [34.6, S7, 0.8], [41.2, S8, 0.6], [45.8, S9a, 0.8], [50.4, S9b, 0.5], [54.0, S9c, 0.4]];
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
// every caption sits at the top of the frame, above the action
function labelAt() { return TOPC; }

export default {
  style: 'story_noon', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 860 }, hookBias: 0.06,
  endRegion: { top: 220, bottom: 1130 }, endBias: 0.2,
  scrim: 0.34, vignette: 0.42, grain: 0.045,
};
