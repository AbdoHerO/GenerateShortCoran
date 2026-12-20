// h5866 «يَسِّرُوا وَلَا تُعَسِّرُوا، وَبَشِّرُوا وَلَا تُنَفِّرُوا» : STORY EPISODE (a SAYING, not a narrated event).
// HadeethEnc explanation: «يأمر النبي ﷺ بالتخفيف والتيسير على الناس وعدم التعسير عليهم في جميع أمور الدين والدنيا …
// ويحث على تبشيرهم بالخير، وعدم تنفيرهم منه»; its lessons: «التبشير يولد السرور والإقبال والاطمئنان … التعسير يولد النفور
// والإدبار». The film shows two everyday situations in which men act on the teaching (no named people, no historical claim):
//   ROAD (worldly matter): a caravan crosses the dunes at sunrise; the last traveller, bent under a heavy bundle, falls behind
//     and stops, worn out. The man who walks with the caravan looks back, signals the camels to stop, goes back to him, lifts
//     the bundle off his back onto his own and gives him water                                      -> «يَسِّرُوا»
//     the caravan goes on at a slower pace, the two walking side by side                             -> «وَلَا تُعَسِّرُوا»
//   COURTYARD (matter of religion): the traveller reaches a town and its mosque courtyard where a teacher sits with a circle
//     of men. A stern man at the edge of the circle wags a finger at him, folds his arms and waves him off: he lowers his head
//     and walks away (التعسير يولد النفور والإدبار). The teacher sees it, rises, hurries after him, puts a hand on his
//     shoulder and opens his palms in welcome                                                         -> «وَبَشِّرُوا»
//     he brings him back; a man of the circle hands him a tablet; two more men come and sit (السرور والإقبال)
//                                                                                                    -> «وَلَا تُنَفِّرُوا»
//     wide shot of the circle in the golden light (doves fly over): the hadith page, the source and the brand.
// Faceless adult men only, distinct looks: traveller = terracotta robe, brown cloak, cream head-cloth; the caravan man =
// indigo robe, white turban, grey beard; the teacher = white robe, green cloak, white beard; the stern man = slate robe.
// Nothing for Allah, never the Prophet ﷺ. No text here: every string comes from render_data.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920;
let K, D, BUF, BUFX, CAMC, CAMX, LO, LOX;
const ANCH = {}, A = {};

const LK = {
  T: { skin: '#b88660', beard: '#2a1e16', robe: '#b8723e', robe2: '#5a3e2a', cloak: true, wrap: '#ece0c4', wrapStyle: 'ghutra', trousers: '#5a4636' },
  L: { skin: '#c08f6a', beard: '#9a948c', robe: '#2f4f86', wrap: '#f6f1e4', wrapStyle: 'turban', trousers: '#2c3448' },
  Dr: { skin: '#a87a56', beard: '#3a2c22', robe: '#a08c6a', wrap: '#ddd2b8', wrapStyle: 'cap', trousers: '#5a4a3c', rolled: true },
  Tc: { skin: '#c49a78', beard: '#ece8e0', robe: '#f1ebde', robe2: '#3f6e4e', cloak: true, wrap: '#ffffff', wrapStyle: 'turban', trousers: '#6b5a48' },
  S: { skin: '#b08060', beard: '#1c1612', robe: '#5c5866', wrap: '#d6cebd', wrapStyle: 'ghutra', trousers: '#3a3640' },
  St1: { skin: '#c09272', beard: '#3a2c22', robe: '#8a6f8a', wrap: '#e8e0d0', wrapStyle: 'turban', trousers: '#4c4450' },
  St2: { skin: '#b4865f', beard: '#5a4636', robe: '#7f8b78', wrap: '#e4dccb', wrapStyle: 'cap', trousers: '#4a4a40' },
  St3: { skin: '#bf9070', beard: '#2c241e', robe: '#a8937a', wrap: '#efe8da', wrapStyle: 'turban', trousers: '#5a4a3c' },
  Lt1: { skin: '#b88a66', beard: '#2a2018', robe: '#9a6a5a', wrap: '#e9e2d2', wrapStyle: 'ghutra', trousers: '#54463a' },
  Lt2: { skin: '#c49a78', beard: '#6a5a4a', robe: '#5f7896', wrap: '#f2ece0', wrapStyle: 'turban', trousers: '#3a4250' },
};
const CAMCOL = ['#c99d66', '#b48a5a', '#d2a974'];

// ------------------------------------------------------------------ time of day
const BASEP = { top: '#4b7cba', mid: '#8db2d6', low: '#e7d8bf', hor: '#f7d9aa', sunA: 1, sunX: 0.5, sunH: 300, cw: 0.2, cn: 0, cloudA: 0.7,
  grade: '#ffe9cc', gradeA: 0.12, rim: '#ffd9a2', rimA: 0.6, key: '#fff0d2', keyA: 0.18, dir: -1, hazeC: '#f3dcb8', hazeA: 0.3,
  dust: 0.2, shadowA: 0.42, glowC: '#ffe0a8', glowA: 0.1, shadowL: 1 };
const T = (o) => ({ ...BASEP, ...o });
const TOD = {
  dawn: T({ top: '#283a72', mid: '#8a7aa4', low: '#f0a682', hor: '#ffd29c', sunA: 1, sunX: 0.16, sunH: 70, cw: 1, cloudA: 0.8, grade: '#ffc8a0', gradeA: 0.26,
    rim: '#ffc890', rimA: 0.9, key: '#ffdcb8', keyA: 0.14, dir: -1, hazeC: '#f2b494', hazeA: 0.42, dust: 0.32, shadowA: 0.34, glowC: '#ffbe88', glowA: 0.2, shadowL: 1.7 }),
  sunrise: T({ top: '#365896', mid: '#9a9cc0', low: '#f2c09a', hor: '#ffdcaa', sunA: 1, sunX: 0.17, sunH: 230, cw: 0.75, grade: '#ffdcb8', gradeA: 0.2,
    rim: '#ffd4a0', rimA: 0.8, key: '#ffe6c8', keyA: 0.16, dir: -1, hazeC: '#f4cca8', hazeA: 0.36, dust: 0.3, glowC: '#ffd0a0', glowA: 0.15, shadowL: 1.3 }),
  morning: T({ top: '#4676b6', mid: '#8bb0d4', low: '#ecd6b6', hor: '#f8d8a6', sunA: 1, sunX: 0.22, sunH: 560, cw: 0.25, grade: '#ffeed8', gradeA: 0.12,
    rim: '#ffe2b8', rimA: 0.55, key: '#fff0d2', keyA: 0.2, dir: -1, dust: 0.25, glowA: 0.06, shadowL: 0.8 }),
  after: T({ top: '#4a74b0', mid: '#93b4d2', low: '#efd8b4', hor: '#f6d6a4', sunA: 1, sunX: 0.86, sunH: 640, cw: 0.35, grade: '#ffe8cc', gradeA: 0.14,
    rim: '#ffdcae', rimA: 0.6, key: '#fff0d2', keyA: 0.2, dir: 1, dust: 0.3, glowA: 0.06, shadowL: 0.9 }),
  golden: T({ top: '#3f5a96', mid: '#a88a98', low: '#f2b07a', hor: '#ffd08a', sunA: 1, sunX: 0.86, sunH: 300, cw: 0.9, grade: '#ffc890', gradeA: 0.26,
    rim: '#ffc27a', rimA: 0.88, key: '#ffd8a8', keyA: 0.2, dir: 1, hazeC: '#f0b080', hazeA: 0.32, dust: 0.42, glowC: '#ffb868', glowA: 0.17, shadowL: 1.6 }),
};
const COURT_T = 31.6;
function todAt(t) {
  if (t < COURT_T) return K.palAt(t, [[5.0, TOD.dawn], [13.0, TOD.dawn], [24.0, TOD.sunrise], [31.6, TOD.morning]]);
  return K.palAt(t, [[COURT_T, TOD.after], [49.0, TOD.after], [60.0, TOD.golden], [72, TOD.golden]]);
}

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const REST = [[-0.02, -0.5], [0.02, -0.49]];
const FOLD = [[0.07, -0.6], [0.1, -0.62]];
const breathe = (t, ph = 0) => 0.006 * Math.sin(t * 1.9 + ph);
// fractional facing through a turn (the figure squashes through its side view)
function turn(t, a, from, to, d = 0.3) {
  if (t <= a) return from; if (t >= a + d) return to;
  const u = (t - a) / d, f = K.lerp(from, to, (1 - Math.cos(Math.PI * u)) / 2);
  return Math.sign(f || to) * Math.max(0.14, Math.abs(f));
}
const cm = (X, z, hy) => ({ x: X, y: 0, z, hy, cx: W / 2 });
// a camera from the screen height of a lane: world Y `Y` is drawn at screen y `sy`
const cl = (X, z, sy, Y = GY + 24) => cm(X, z, sy - Y * z);
const light = (P, o = {}) => ({ dir: o.dir ?? P.dir, rim: P.rim, rimA: (o.rimA ?? P.rimA), key: P.key, keyA: P.keyA, amb: o.amb ?? '#ffe8c4', ambA: o.ambA ?? 0.04, shadow: '#24182a', tex: 0.12 });
// a body point of an actor in WORLD coordinates (local units of the figure, +x = facing, the torso leaning about the hip)
function bodyPt(a, p) {
  const P = a.pose, hip = P.hip, lean = P.lean || 0, f = a.facing, s = MH * (a.sc || 1);
  const q = [p[0] + hip[0], p[1] + hip[1] + 0.5], dx = q[0] - hip[0], dy = q[1] - hip[1], c = Math.cos(lean), sn = Math.sin(lean);
  const r = [hip[0] + dx * c - dy * sn, hip[1] + dx * sn + dy * c];
  return [a.X + f * r[0] * s, a.Y + r[1] * s];
}
// a world point -> local hand target of actor a
function toLocal(a, X, Y) { const s = MH * (a.sc || 1), f = Math.sign(a.facing) || 1; return [((X - a.X) / s) * f, (Y - a.Y) / s]; }
// screen point of a hand after the figure was drawn (pose._hands is set by the toolkit)
function handScr(a, i) { const h = a.pose._hands?.[i] || a.pose.hands[i]; return [a.sx + a.facing * h[0] * a.s, a.sy + h[1] * a.s]; }

// ------------------------------------------------------------------ painting (setup)
function stone(x, cx, cy, r, i) {
  x.fillStyle = 'rgba(60,40,26,0.25)'; x.beginPath(); x.ellipse(cx + r * 0.3, cy + r * 0.35, r * 1.7, r * 0.55, 0, 0, K.TAU); x.fill();
  x.fillStyle = K.shade('#8f7356', (K.rnd(i, 460) - 0.5) * 0.3); x.beginPath(); x.ellipse(cx, cy, r * 1.5, r * 0.85, 0, Math.PI * 1.02, Math.PI * 1.98 + 0.3); x.lineTo(cx + r * 1.4, cy + r * 0.3); x.quadraticCurveTo(cx, cy + r * 0.55, cx - r * 1.45, cy + r * 0.25); x.closePath(); x.fill();
  x.fillStyle = 'rgba(255,236,200,0.38)'; x.beginPath(); x.ellipse(cx - r * 0.45, cy - r * 0.38, r * 0.75, r * 0.28, -0.1, 0, K.TAU); x.fill();
}
function shrub(x, cx, cy, s, i) {
  x.strokeStyle = K.shade('#7a6a44', (K.rnd(i, 470) - 0.5) * 0.3); x.lineWidth = 2 * s; x.lineCap = 'round';
  for (let b = 0; b < 9; b++) { const a = -Math.PI / 2 + (b / 8 - 0.5) * 1.6, L = (14 + (b % 3) * 9) * s; x.beginPath(); x.moveTo(cx, cy); x.quadraticCurveTo(cx + Math.cos(a) * L * 0.5, cy + Math.sin(a) * L * 0.6, cx + Math.cos(a) * L, cy + Math.sin(a) * L); x.stroke(); }
}
function paintClouds() {
  const base = K.paintSky({ w: 2160, h: 900, seed: 47, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.18, y1: 0.82, cover: 0.34, col: '#c9cfdc', lit: '#ffffff', litBottom: 0.75, sx: 700, sy: 70, flat: false } });
  return [base, K.tint(base, '#ff9c70', 0.6, { lift: '#ff8a70', liftA: 0.14 })];
}
function paintDunes() {
  const far = K.paintRidge({ w: 2400, h: 640, seed: 43, top: 330, amp: 130, cells: 4, oct: 2, stops: [[0, '#d6a070'], [0.5, '#c48e60'], [1, '#b07e56']], paint: 0.7, rim: { col: '#ffe2b8', a: 0.5, w: 2 } });
  A.far = { variants: [far.c], p: 0.12, x0: -1200, y0: -470, tile: true };
  const mid = K.paintRidge({ w: 2400, h: 600, seed: 59, top: 210, amp: 90, cells: 5, oct: 2, stops: [[0, '#e2ae7a'], [0.3, '#d29e6c'], [1, '#bc8a5e']], paint: 0.8, rim: { col: '#fff0cc', a: 0.55, w: 2.5 },
    deco: (x, ry) => { x.strokeStyle = 'rgba(150,100,60,0.18)'; x.lineWidth = 2; for (let i = 0; i < 70; i++) { const cx = K.rnd(i, 70) * 2400, cy = ry(cx) + 30 + K.rnd(i, 71) * 300; x.beginPath(); x.moveTo(cx - 60, cy); x.quadraticCurveTo(cx, cy - 6, cx + 60, cy + 2); x.stroke(); } } });
  A.mid = { variants: [mid.c], p: 0.4, x0: -1200, y0: -230, tile: true };
  const near = K.paintRidge({ w: 2400, h: 1500, seed: 87, top: 40, amp: 5, cells: 6, stops: [[0, '#e0b583'], [0.12, '#d8ab78'], [0.5, '#c4935f'], [1, '#a37a50']], paint: 1, dabs: 0.9,
    rim: { col: '#fff0cc', a: 0.3, w: 2 }, deco: (x) => {
      x.lineCap = 'round';
      for (let i = 0; i < 520; i++) {
        const cx = K.rnd(i, 400) * 2400, cy = 30 + Math.pow(K.rnd(i, 401), 0.85) * 1460, L = (30 + K.rnd(i, 402) * 90) * (0.6 + cy / 900);
        x.strokeStyle = 'rgba(140,92,52,0.16)'; x.lineWidth = 1.4 + cy / 700;
        x.beginPath(); x.moveTo(cx - L, cy); x.quadraticCurveTo(cx, cy - L * 0.06, cx + L, cy + L * 0.02); x.stroke();
        x.strokeStyle = 'rgba(255,236,200,0.18)'; x.beginPath(); x.moveTo(cx - L, cy - 3); x.quadraticCurveTo(cx, cy - 3 - L * 0.06, cx + L, cy - 3 + L * 0.02); x.stroke();
      }
      // the caravan track: a band of trodden sand along the lane
      x.fillStyle = 'rgba(120,80,46,0.10)'; x.fillRect(0, 40 + GY - 120, 2400, 210);
      for (let i = 0; i < 160; i++) { const cx = K.rnd(i, 430) * 2400, cy = 40 + GY - 100 + K.rnd(i, 431) * 180; x.fillStyle = 'rgba(96,62,36,0.22)'; x.beginPath(); x.ellipse(cx, cy, 9, 3.2, 0, 0, K.TAU); x.fill(); }
      for (let i = 0; i < 60; i++) stone(x, K.rnd(i, 440) * 2400, 30 + K.rnd(i, 441) * 1400, 2 + K.rnd(i, 442) * 5, i + 500);
      for (let i = 0; i < 40; i++) shrub(x, K.rnd(i, 450) * 2400, 40 + K.rnd(i, 451) * 1300, 0.7 + K.rnd(i, 452), i);
    } });
  A.ground = { variants: [near.c], p: 1, x0: -1200, y0: -40, tile: true };
  // foreground tufts (out of focus, close to the lens)
  const [c, x] = K.mk(2400, 420);
  x.filter = 'blur(6px)';
  for (let i = 0; i < 22; i++) {
    const cx = K.rnd(i, 500) * 2400, cy = 160 + K.rnd(i, 501) * 220, s = 0.8 + K.rnd(i, 502) * 1.3;
    if (K.rnd(i, 503) < 0.5) { x.fillStyle = K.shade('#8a6040', (K.rnd(i, 504) - 0.5) * 0.3); x.beginPath(); x.ellipse(cx, cy + 50, 90 * s, 36 * s, 0, Math.PI, 0); x.fill(); continue; }
    x.strokeStyle = K.shade('#6a5a34', (K.rnd(i, 505) - 0.5) * 0.3); x.lineWidth = 6 * s; x.lineCap = 'round';
    for (let b = 0; b < 9; b++) { const a = -Math.PI / 2 + (b / 8 - 0.5) * 1.6, L = (50 + (b % 3) * 26) * s; x.beginPath(); x.moveTo(cx, cy + 60); x.quadraticCurveTo(cx + Math.cos(a) * L * 0.4, cy + 60 + Math.sin(a) * L * 0.7, cx + Math.cos(a) * L, cy + 60 + Math.sin(a) * L); x.stroke(); }
  }
  x.filter = 'none';
  A.fg = { variants: [c], p: 1.4, x0: -1200, y0: GY + 440, tile: true };
}

// --- the courtyard: the gate wall (with an open gate) and the arcade (riwaq) along the back, painted once
const PS = 1.5;                       // painting resolution of the walls
const GATE = { x0: -1130, w: 650, h: 480, gx: 330, gw: 214, gh: 350 };   // gate centre at x0 + gx (world X -800)
const ARC = { x0: -480, w: 2240, h: 450, n: 7, sp: 310, first: 170, aw: 214, ah: 312 };
const GATE_X = GATE.x0 + GATE.gx;
function wallTex(x, w, h, col, seed) {
  for (let i = 0; i < (w * h) / 240; i++) {
    const cx = K.rnd(i, seed) * w, cy = -K.rnd(i, seed + 1) * h;
    K.dab(x, cx, cy, 18 + K.rnd(i, seed + 2) * 60, 3 + K.rnd(i, seed + 3) * 7, (K.rnd(i, seed + 4) - 0.5) * 0.25, K.shade(col, (K.rnd(i, seed + 5) - 0.5) * 0.16), 0.3, i + seed * 1000, 3);
  }
  const gg = x.createLinearGradient(0, -70, 0, 0); gg.addColorStop(0, K.rgba('#3a2414', 0)); gg.addColorStop(1, K.rgba('#3a2414', 0.3));
  x.fillStyle = gg; x.fillRect(-4, -70, w + 8, 74);
  for (let s = 0; s < w / 34; s++) {
    const sx = K.rr(s, seed + 10, 6, w - 6), L = K.rr(s, seed + 11, 30, 120);
    const sg = x.createLinearGradient(0, -h + 30, 0, -h + 30 + L); sg.addColorStop(0, K.rgba('#5a3e28', 0.15)); sg.addColorStop(1, K.rgba('#5a3e28', 0));
    x.fillStyle = sg; x.fillRect(sx, -h + 30, K.rr(s, seed + 12, 3, 8), L);
  }
}
function crenels(x, w, h, col) {
  x.fillStyle = K.shade(col, 0.06); x.fillRect(-6, -h - 12, w + 12, 16);
  x.fillStyle = K.rgba('#2a1a10', 0.2); x.fillRect(-6, -h + 4, w + 12, 6);
  x.fillStyle = K.shade(col, 0.06);
  // stepped merlons
  for (let u = 8; u < w - 30; u += 44) {
    x.beginPath(); x.moveTo(u, -h - 10); x.lineTo(u, -h - 30); x.lineTo(u + 8, -h - 30); x.lineTo(u + 8, -h - 44); x.lineTo(u + 22, -h - 44); x.lineTo(u + 22, -h - 30); x.lineTo(u + 30, -h - 30); x.lineTo(u + 30, -h - 10); x.closePath(); x.fill();
  }
}
const pointed = (x, cx, w, h, y0 = 0) => {   // a pointed (two-centred) arch opening from the ground y0 up to y0 - h
  const r = w * 0.62, sh = h - Math.sqrt(r * r - (r - w / 2) * (r - w / 2));
  x.beginPath(); x.moveTo(cx - w / 2, y0); x.lineTo(cx - w / 2, y0 - sh);
  x.arc(cx - w / 2 + r, y0 - sh, r, Math.PI, Math.PI + Math.acos((r - w / 2) / r));
  x.arc(cx + w / 2 - r, y0 - sh, r, -Math.acos((r - w / 2) / r), 0);
  x.lineTo(cx + w / 2, y0); x.closePath();
};
function paintGate() {
  const { w, h, gx, gw, gh } = GATE, pad = 20, top = 70, col = '#d6bb94';
  const [c, x] = K.mk((w + 2 * pad) * PS, (h + top + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, (h + top) * PS);
  const g = x.createLinearGradient(0, -h, 0, 0); g.addColorStop(0, K.shade(col, 0.06)); g.addColorStop(1, K.shade(col, -0.12));
  x.fillStyle = g; x.fillRect(0, -h, w, h + 4);
  x.save(); x.beginPath(); x.rect(0, -h, w, h + 4); x.clip(); wallTex(x, w, h, col, 61); x.restore();
  crenels(x, w, h, col);
  // the gate frame: a lighter stone band and a decorated tympanum
  x.save(); x.translate(gx, 0); x.scale(1.2, 1.09); pointed(x, 0, gw, gh); x.restore();
  x.fillStyle = K.shade(col, 0.14); x.fill();
  x.strokeStyle = K.rgba('#6a4a2e', 0.5); x.lineWidth = 3; x.save(); x.translate(gx, 0); x.scale(1.2, 1.09); pointed(x, 0, gw, gh); x.restore(); x.stroke();
  for (let k = 0; k < 9; k++) { const a = Math.PI + (k / 8) * Math.PI; x.fillStyle = K.rgba('#8a6440', 0.5); x.beginPath(); x.arc(gx + Math.cos(a) * gw * 0.6, -gh * 0.78 + Math.sin(a) * gw * 0.32 - 10, 4, 0, K.TAU); x.fill(); }
  // the two leaves of the wooden door, open against the inside of the passage
  x.fillStyle = '#5e3e24';
  x.beginPath(); x.moveTo(gx - gw / 2, 0); x.lineTo(gx - gw / 2, -gh * 0.7); x.lineTo(gx - gw / 2 + 26, -gh * 0.66); x.lineTo(gx - gw / 2 + 26, -4); x.closePath(); x.fill();
  x.beginPath(); x.moveTo(gx + gw / 2, 0); x.lineTo(gx + gw / 2, -gh * 0.7); x.lineTo(gx + gw / 2 - 26, -gh * 0.66); x.lineTo(gx + gw / 2 - 26, -4); x.closePath(); x.fill();
  // cut the opening (the world outside shows through it)
  x.save(); x.globalCompositeOperation = 'destination-out';
  x.beginPath(); x.rect(gx - gw / 2 + 26, -gh, gw - 52, gh + 10); pointed(x, gx, gw - 52, gh - 6); x.fill();
  x.restore();
  x.fillStyle = K.shade(col, -0.25); x.fillRect(gx - gw / 2 - 10, -4, gw + 20, 8);
  return { c, X0: GATE.x0 - pad, Y0: FB - h - top, w: w + 2 * pad, h: h + top + 6 };
}
function paintArcade() {
  const { w, h, n, sp, first, aw, ah } = ARC, pad = 20, top = 70, col = '#d9c09a';
  const [c, x] = K.mk((w + 2 * pad) * PS, (h + top + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, (h + top) * PS);
  const g = x.createLinearGradient(0, -h, 0, 0); g.addColorStop(0, K.shade(col, 0.07)); g.addColorStop(1, K.shade(col, -0.1));
  x.fillStyle = g; x.fillRect(0, -h, w, h + 4);
  x.save(); x.beginPath(); x.rect(0, -h, w, h + 4); x.clip(); wallTex(x, w, h, col, 71); x.restore();
  crenels(x, w, h, col);
  // a frieze under the parapet: a row of small lozenges
  x.fillStyle = K.shade(col, -0.18); x.fillRect(0, -h + 26, w, 3); x.fillRect(0, -h + 52, w, 3);
  for (let u = 14; u < w; u += 26) { x.beginPath(); x.moveTo(u, -h + 32); x.lineTo(u + 8, -h + 40); x.lineTo(u, -h + 48); x.lineTo(u - 8, -h + 40); x.closePath(); x.fill(); }
  for (let i = 0; i < n; i++) {
    const cx = first + i * sp;
    // the arch frame
    x.save(); x.translate(cx, 0); x.scale(1.14, 1.06); pointed(x, 0, aw, ah); x.restore(); x.fillStyle = K.shade(col, 0.12); x.fill();
    // the shaded depth of the arcade: its back wall, a lamp hanging from the apex, the warm floor
    pointed(x, cx, aw, ah);
    const ig = x.createLinearGradient(0, -ah, 0, 0); ig.addColorStop(0, '#3e2a1a'); ig.addColorStop(0.65, '#5e4230'); ig.addColorStop(1, '#7c5a3e');
    x.fillStyle = ig; x.fill();
    x.save(); pointed(x, cx, aw, ah); x.clip();
    for (let k = 0; k < 30; k++) K.dab(x, cx + (K.rnd(k + i * 40, 81) - 0.5) * aw, -K.rnd(k + i * 40, 82) * ah, 20 + K.rnd(k, 83) * 40, 3 + K.rnd(k, 84) * 6, 0, K.shade('#5a3e2a', (K.rnd(k + i, 85) - 0.5) * 0.3), 0.3, k + i * 99);
    // the inner arch of the back wall
    x.strokeStyle = K.rgba('#2a1a10', 0.35); x.lineWidth = 3; pointed(x, cx, aw * 0.62, ah * 0.7); x.stroke();
    x.strokeStyle = '#3a2a1a'; x.lineWidth = 2; x.beginPath(); x.moveTo(cx, -ah + 10); x.lineTo(cx, -ah + 70); x.stroke();
    x.fillStyle = '#a07838'; x.beginPath(); x.moveTo(cx - 10, -ah + 70); x.lineTo(cx + 10, -ah + 70); x.lineTo(cx + 6, -ah + 92); x.lineTo(cx - 6, -ah + 92); x.closePath(); x.fill();
    const sg = x.createLinearGradient(0, -ah, 0, -ah + 90); sg.addColorStop(0, K.rgba('#000000', 0.45)); sg.addColorStop(1, K.rgba('#000000', 0));
    x.fillStyle = sg; x.fillRect(cx - aw / 2, -ah, aw, 90);
    x.restore();
    // the columns between the arches (a capital and a base)
    if (i < n) {
      const px = cx + sp / 2;
      if (px < w - 20) {
        x.fillStyle = K.shade(col, 0.16); x.fillRect(px - 18, -ah * 0.72, 36, ah * 0.72);
        x.fillStyle = K.shade(col, -0.08); x.fillRect(px + 6, -ah * 0.72, 12, ah * 0.72);
        x.fillStyle = K.shade(col, 0.2); x.fillRect(px - 26, -ah * 0.72 - 14, 52, 14); x.fillRect(px - 24, -14, 48, 14);
      }
    }
    // a small rosette in the spandrel
    x.fillStyle = K.rgba('#8a6440', 0.55); x.beginPath(); x.arc(cx + sp / 2, -ah - 26, 9, 0, K.TAU); x.fill();
    x.fillStyle = K.shade(col, 0.15); x.beginPath(); x.arc(cx + sp / 2, -ah - 26, 4, 0, K.TAU); x.fill();
  }
  return { c, X0: ARC.x0 - pad, Y0: FB - h - top, w: w + 2 * pad, h: h + top + 6 };
}
function paintRug() {
  const w = 760, h = 150;
  const [c, x] = K.mk(w, h);
  x.fillStyle = '#7e2a26'; x.fillRect(0, 0, w, h);
  x.strokeStyle = '#d8b46a'; x.lineWidth = 5; x.strokeRect(10, 8, w - 20, h - 16);
  x.strokeStyle = '#2f4a6a'; x.lineWidth = 8; x.strokeRect(24, 20, w - 48, h - 40);
  for (let u = 40; u < w - 40; u += 34) { x.fillStyle = K.rgba('#e8c880', 0.55); x.beginPath(); x.moveTo(u, h / 2); x.lineTo(u + 10, h / 2 - 14); x.lineTo(u + 20, h / 2); x.lineTo(u + 10, h / 2 + 14); x.closePath(); x.fill(); }
  x.save(); x.globalCompositeOperation = 'source-atop'; x.globalAlpha = 0.18; x.drawImage(K.TEX.brush, 0, 0, w, h); x.restore();
  return c;
}

function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H); [LO, LOX] = K.mk(W / 2, H / 2);
  A.clouds = paintClouds();
  paintDunes();
  A.gate = paintGate(); A.arc = paintArcade(); A.rug = paintRug();
}

// ------------------------------------------------------------------ sky, land, grade
function sky(ctx, cam, t, P) {
  const hz = cam.hy - 40 * cam.z, g = ctx.createLinearGradient(0, hz - 1500, 0, hz + 30);
  g.addColorStop(0, P.top); g.addColorStop(0.45, P.mid); g.addColorStop(0.82, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, Math.max(0, Math.min(H, hz + 260)));
  if (P.sunA > 0.01) { const sx = P.sunX * W - cam.x * 0.02, sy = hz - P.sunH; K.glow(ctx, sx, sy, 520, P.glowC, 0.3 * P.sunA); K.sun(ctx, sx, sy, 30, P.sunA, { col: '#fff3d6', halo: P.glowC }); }
  const y = hz - 1450, drift = -(t * 8 + cam.x * 0.03);
  for (const [i, a] of [[0, 1 - P.cw], [1, P.cw]]) {
    if (a * P.cloudA < 0.01) continue;
    ctx.save(); ctx.globalAlpha = a * P.cloudA;
    const c = A.clouds[i], cw = c.width;
    for (let x = ((drift % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(c, x, y, cw, c.height);
    ctx.restore();
  }
}
function land(ctx, cam, t, P, ground = true) {
  K.drawLayer(ctx, cam, A.far, 0);
  K.haze(ctx, cam.hy - 50 * cam.z, 100, P.hazeC, P.hazeA);
  K.drawLayer(ctx, cam, A.mid, 0);
  K.haze(ctx, cam.hy + 10, 60, P.hazeC, P.hazeA * 0.6);
  if (ground) K.drawLayer(ctx, cam, A.ground, 0);
}
function grade(ctx, P) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.gradeA; ctx.fillStyle = P.grade; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function finish(ctx, cam, t, P) {
  grade(ctx, P);
  if (P.glowA > 0) K.glow(ctx, P.sunX * W, cam.hy - 40 * cam.z - P.sunH * 0.6, 1300, P.glowC, P.glowA, 'lighter', 0.55);
  if (P.dust > 0.02) K.motes(ctx, t, { n: 26, y0: 500, y1: 1700, col: '#ffe8bf', a: P.dust, r: [1.2, 3], rise: 8, seed: 93 });
}
// depth of field: draw fn at a fraction q of the resolution, then scale up smoothly (a soft blur, cheap)
function soft(dst, q, fn) {
  LOX.setTransform(1, 0, 0, 1, 0, 0); LOX.globalAlpha = 1; LOX.globalCompositeOperation = 'source-over'; LOX.clearRect(0, 0, LO.width, LO.height);
  LOX.setTransform(q, 0, 0, q, 0, 0); fn(LOX); LOX.setTransform(1, 0, 0, 1, 0, 0);
  dst.save(); dst.imageSmoothingEnabled = true; dst.imageSmoothingQuality = 'high';
  dst.drawImage(LO, 0, 0, W * q, H * q, 0, 0, W, H); dst.restore();
}

// ------------------------------------------------------------------ the camel (walks; stands and chews when halted)
function camel(ctx, x, y, s, facing, st, P) {
  const cw = Math.ceil(s * 2.7), ch = Math.ceil(s * 1.9), ox = cw * 0.5, oy = ch - s * 0.08;
  if (!CAMC || CAMC.width < cw || CAMC.height < ch) [CAMC, CAMX] = K.mk(Math.max(cw, CAMC?.width || 0), Math.max(ch, CAMC?.height || 0));
  const c = CAMX;
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.clearRect(0, 0, CAMC.width, CAMC.height);
  c.setTransform(s, 0, 0, s, ox, oy); c.lineCap = 'round'; c.lineJoin = 'round';
  const col = st.col || '#c99d66', dark = K.shade(col, -0.25), ph = st.ph || 0, amp = st.amp ?? 1;
  const leg = (hx, q, far, front) => {
    q = ((q % 1) + 1) % 1;
    const A2 = 0.15 * amp, Hh = 0.09 * amp;
    let fx, fy;
    if (q < 0.55) { fx = K.lerp(A2, -A2, q / 0.55); fy = 0; } else { const u = (q - 0.55) / 0.45; fx = K.lerp(-A2, A2, K.ease.inOutSine(u)); fy = -Hh * Math.sin(Math.PI * u); }
    const hipY = -0.8, foot = [hx + fx, fy];
    const [knee] = K.ik([hx, hipY], [foot[0], foot[1] - 0.05], 0.42, 0.4, front ? -1 : 1);
    const cl = far ? dark : col;
    const thigh = (a, b, w0, w1) => { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d; c.beginPath(); c.moveTo(a[0] + nx * w0, a[1] + ny * w0); c.lineTo(b[0] + nx * w1, b[1] + ny * w1); c.lineTo(b[0] - nx * w1, b[1] - ny * w1); c.lineTo(a[0] - nx * w0, a[1] - ny * w0); c.closePath(); c.fill(); };
    c.fillStyle = cl; thigh([hx, hipY - 0.06], knee, front ? 0.07 : 0.085, 0.03);
    c.strokeStyle = cl; c.lineWidth = 0.042; c.beginPath(); c.moveTo(knee[0], knee[1]); c.lineTo(foot[0], foot[1] - 0.04); c.stroke();
    c.fillStyle = K.shade(cl, -0.1); c.beginPath(); c.ellipse(knee[0], knee[1], 0.036, 0.032, 0, 0, K.TAU); c.fill();
    c.fillStyle = K.shade(cl, -0.25); c.beginPath(); c.ellipse(foot[0] + 0.015, foot[1] - 0.02, 0.06, 0.024, 0, 0, K.TAU); c.fill();
  };
  leg(0.28, ph + 0.5, true, true); leg(-0.32, ph + 0.5, true, false);
  c.save();
  const bob = 0.012 * Math.sin(ph * K.TAU * 2) * amp;
  c.translate(0, bob);
  const tw = (st.tail ?? 0) + 0.12 * Math.sin((st.chew ?? 0) * 1.7);
  c.strokeStyle = dark; c.lineWidth = 0.022; c.beginPath(); c.moveTo(-0.47, -0.95); c.quadraticCurveTo(-0.55, -0.85 + tw * 0.1, -0.53 + tw * 0.15, -0.68); c.stroke();
  c.fillStyle = '#5a4430'; c.beginPath(); c.ellipse(-0.53 + tw * 0.15, -0.66, 0.025, 0.05, 0, 0, K.TAU); c.fill();
  c.fillStyle = col; c.beginPath();
  c.moveTo(-0.47, -0.96); c.quadraticCurveTo(-0.4, -1.08, -0.28, -1.12); c.bezierCurveTo(-0.18, -1.36, 0.08, -1.36, 0.17, -1.1);
  c.quadraticCurveTo(0.27, -1.03, 0.36, -1.0); c.quadraticCurveTo(0.46, -0.94, 0.42, -0.78);
  c.bezierCurveTo(0.3, -0.64, -0.26, -0.64, -0.42, -0.76); c.quadraticCurveTo(-0.53, -0.84, -0.47, -0.96); c.closePath(); c.fill();
  const bg = c.createLinearGradient(0, -1.0, 0, -0.66); bg.addColorStop(0, 'rgba(60,30,10,0)'); bg.addColorStop(1, 'rgba(60,30,10,0.35)'); c.fillStyle = bg; c.fill();
  c.save(); c.beginPath(); c.moveTo(-0.33, -1.1); c.bezierCurveTo(-0.2, -1.38, 0.08, -1.38, 0.18, -1.08); c.lineTo(0.16, -0.86); c.lineTo(-0.31, -0.88); c.closePath(); c.clip();
  const stripes = st.stripes || ['#8a3a30', '#e6d6b0', '#2f3c6a', '#e6d6b0', '#8a3a30', '#c98b3a'];
  for (let k = 0; k < 12; k++) { c.fillStyle = stripes[k % 6]; c.fillRect(-0.36 + k * 0.05, -1.4, 0.05, 0.6); }
  c.fillStyle = 'rgba(0,0,0,0.18)'; c.fillRect(-0.4, -0.95, 0.6, 0.1);
  c.restore();
  const ld = st.load ?? 1;
  if (ld > 0.01) {
    c.save(); c.globalAlpha = ld;
    c.fillStyle = '#6e5236'; c.beginPath(); c.roundRect(-0.22, -1.46, 0.36, 0.12, 0.06); c.fill();
    c.strokeStyle = '#3e2c1c'; c.lineWidth = 0.008; for (const bx2 of [-0.13, 0.05]) { c.beginPath(); c.moveTo(bx2, -1.46); c.lineTo(bx2, -1.34); c.stroke(); }
    c.fillStyle = '#b8975e'; c.beginPath(); c.ellipse(-0.07, -0.86, 0.18, 0.14, 0.05, 0, K.TAU); c.fill();
    c.strokeStyle = 'rgba(70,45,20,0.55)'; c.lineWidth = 0.009;
    c.beginPath(); c.moveTo(-0.21, -0.95); c.quadraticCurveTo(-0.07, -0.9, 0.09, -0.95); c.stroke();
    c.beginPath(); c.moveTo(-0.23, -0.82); c.quadraticCurveTo(-0.07, -0.76, 0.09, -0.82); c.stroke();
    c.strokeStyle = '#5e4128'; c.lineWidth = 0.012; c.beginPath(); c.moveTo(-0.07, -1.33); c.lineTo(-0.07, -0.99); c.stroke();
    if (st.skins) { c.fillStyle = '#7a5434'; c.beginPath(); c.ellipse(0.12, -0.84, 0.05, 0.08, -0.2, 0, K.TAU); c.fill(); c.beginPath(); c.ellipse(-0.27, -0.83, 0.045, 0.075, 0.2, 0, K.TAU); c.fill(); }
    c.restore();
  }
  const nk = st.neck || 0, hd = st.head || 0, base = [0.36, -0.93];
  const R = (p) => { const dx = p[0] - base[0], dy = p[1] - base[1], cs = Math.cos(-nk), sn = Math.sin(-nk); return [base[0] + dx * cs - dy * sn, base[1] + dx * sn + dy * cs]; };
  const p1 = R([0.62, -0.8]), p2 = R([0.7, -1.12]), p3 = R([0.74 - nk * 0.05, -1.26]);
  const N = 12, pts = [], wid = [];
  for (let i = 0; i <= N; i++) { const u = i / N, v = 1 - u; pts.push([v * v * v * base[0] + 3 * v * v * u * p1[0] + 3 * v * u * u * p2[0] + u * u * u * p3[0], v * v * v * base[1] + 3 * v * v * u * p1[1] + 3 * v * u * u * p2[1] + u * u * u * p3[1]]); wid.push(K.lerp(0.1, 0.045, Math.pow(u, 0.7))); }
  const Lf = [], Rt = [];
  for (let i = 0; i <= N; i++) { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(N, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1; Lf.push([pts[i][0] - (dy / d) * wid[i], pts[i][1] + (dx / d) * wid[i]]); Rt.push([pts[i][0] + (dy / d) * wid[i], pts[i][1] - (dx / d) * wid[i]]); }
  c.fillStyle = col; c.beginPath(); Lf.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); for (let i = N; i >= 0; i--) c.lineTo(Rt[i][0], Rt[i][1]); c.closePath(); c.fill();
  const ha = -0.18 + hd - nk * 0.6, e = pts[N], jaw = st.chew != null ? 0.012 * Math.max(0, Math.sin(st.chew * 5.5)) : 0;
  c.save(); c.translate(e[0], e[1]); c.rotate(ha);
  c.fillStyle = col; c.beginPath(); c.ellipse(0.09, 0.0, 0.13, 0.06, 0, 0, K.TAU); c.fill();
  c.beginPath(); c.ellipse(0.19, 0.022 + jaw, 0.05, 0.042, 0.3, 0, K.TAU); c.fill();
  c.fillStyle = dark; c.beginPath(); c.ellipse(-0.01, -0.06, 0.018, 0.03, -0.5, 0, K.TAU); c.fill();
  c.strokeStyle = '#3a2618'; c.lineWidth = 0.012; c.beginPath(); c.ellipse(0.15, 0.01, 0.012, 0.06, 0.2, 0, K.TAU); c.stroke();
  c.beginPath(); c.moveTo(0.02, -0.05); c.lineTo(0.03, 0.05); c.stroke();
  c.restore();
  const ring = [e[0] + Math.cos(ha) * 0.15 - Math.sin(ha) * 0.06, e[1] + Math.sin(ha) * 0.15 + Math.cos(ha) * 0.06];
  const back = [-0.47, -0.92];
  c.restore();
  leg(0.3, ph, false, true); leg(-0.3, ph, false, false);
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.save(); c.globalCompositeOperation = 'source-atop';
  const L = light(P), lx = (L.dir ?? -1) * facing, gx = c.createLinearGradient(ox - lx * s * 0.55, 0, ox + lx * s * 0.55, 0);
  gx.addColorStop(0, 'rgba(30,16,20,0.34)'); gx.addColorStop(0.5, 'rgba(30,16,20,0.05)'); gx.addColorStop(1, K.rgba(L.key || '#fff0d2', 0.16));
  c.fillStyle = gx; c.fillRect(0, 0, cw, ch);
  c.globalAlpha = 0.14; c.drawImage(K.TEX.brush, 0, 0, 512, 512, 0, 0, s * 1.6, s * 1.6);
  c.restore();
  ctx.save(); ctx.globalAlpha = 0.4; ctx.drawImage(K.glowSprite('#000000'), x - s * 0.66, y - s * 0.045, s * 1.32, s * 0.09); ctx.restore();
  ctx.save(); ctx.translate(x, y); ctx.scale(facing, 1); ctx.drawImage(CAMC, 0, 0, cw, ch, -ox, -oy, cw, ch); ctx.restore();
  const toScr = (p) => [x + facing * p[0] * s, y + (p[1] + bob) * s];
  return { ring: toScr(ring), back: toScr(back) };
}
function rope(ctx, a, b, sag, z) {
  ctx.save(); ctx.strokeStyle = '#3a2818'; ctx.lineWidth = Math.max(1, 2.2 * z); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + sag, b[0], b[1]); ctx.stroke(); ctx.restore();
}

// ------------------------------------------------------------------ props
// the traveller's bundle: a big rolled sack tied with rope (centre x, y; s = body height px; rot)
function sack(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  const rx = 0.15 * s, ry = 0.125 * s;
  ctx.fillStyle = K.rgba('#000000', 0.18); ctx.beginPath(); ctx.ellipse(rx * 0.12, ry * 0.15, rx, ry, 0, 0, K.TAU); ctx.fill();
  const g = ctx.createLinearGradient(-rx, -ry, rx, ry); g.addColorStop(0, '#a8865c'); g.addColorStop(0.6, '#8a6a46'); g.addColorStop(1, '#5e4630');
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.rgba('#3a2a1a', 0.25); ctx.beginPath(); ctx.ellipse(-rx * 0.25, ry * 0.1, rx * 0.5, ry * 0.65, 0.3, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = '#4a321e'; ctx.lineWidth = Math.max(1.2, s * 0.012);
  for (const u of [-0.45, 0.45]) { ctx.beginPath(); ctx.ellipse(u * rx, 0, rx * 0.12, ry * 0.98, 0, 0, K.TAU); ctx.stroke(); }
  ctx.fillStyle = '#4a321e'; ctx.beginPath(); ctx.ellipse(0, -ry * 0.95, rx * 0.16, ry * 0.18, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.rgba('#fff0d0', 0.18); ctx.beginPath(); ctx.ellipse(-rx * 0.3, -ry * 0.45, rx * 0.4, ry * 0.18, -0.3, 0, K.TAU); ctx.fill();
  ctx.restore();
}
// a leather water skin hanging from a point (s = body height px; tilt)
function waterskin(ctx, x, y, s, tilt = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt);
  const h = 0.13 * s, w = 0.07 * s;
  ctx.fillStyle = '#6a4428'; ctx.beginPath(); ctx.moveTo(-w * 0.18, 0); ctx.quadraticCurveTo(-w, h * 0.35, -w * 0.8, h * 0.8); ctx.quadraticCurveTo(0, h * 1.1, w * 0.8, h * 0.8); ctx.quadraticCurveTo(w, h * 0.35, w * 0.18, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.rgba('#ffe0b0', 0.22); ctx.beginPath(); ctx.ellipse(-w * 0.35, h * 0.5, w * 0.18, h * 0.25, 0.2, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#3e2816'; ctx.fillRect(-w * 0.2, -h * 0.08, w * 0.4, h * 0.12);
  ctx.restore();
}
// a wooden writing tablet (lawh) held at a hand
function tablet(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  const w = 0.11 * s, h = 0.17 * s;
  ctx.fillStyle = '#9a7246'; ctx.beginPath(); ctx.roundRect(-w / 2, -h * 0.85, w, h, w * 0.18); ctx.fill();
  ctx.fillStyle = '#d8c49a'; ctx.beginPath(); ctx.roundRect(-w * 0.38, -h * 0.72, w * 0.76, h * 0.74, w * 0.1); ctx.fill();
  ctx.strokeStyle = K.rgba('#5a3e26', 0.55); ctx.lineWidth = Math.max(1, s * 0.004);
  for (let k = 0; k < 5; k++) { const yy = -h * 0.64 + k * h * 0.13; ctx.beginPath(); ctx.moveTo(-w * 0.3, yy); ctx.lineTo(w * 0.3 - (k % 2) * w * 0.12, yy); ctx.stroke(); }
  ctx.fillStyle = '#6a4a2c'; ctx.beginPath(); ctx.arc(0, -h * 0.8, w * 0.08, 0, K.TAU); ctx.fill();
  ctx.restore();
}
// the reading stand (rahl) with an open book before the teacher: base point x, y (ground)
function rahl(ctx, x, y, s, open = 1) {
  ctx.save(); ctx.translate(x, y);
  ctx.strokeStyle = '#5e3c22'; ctx.lineWidth = s * 0.02; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-0.08 * s, 0); ctx.lineTo(0.07 * s, -0.2 * s); ctx.moveTo(0.08 * s, 0); ctx.lineTo(-0.07 * s, -0.2 * s); ctx.stroke();
  ctx.fillStyle = '#6e4a2c'; ctx.beginPath(); ctx.moveTo(-0.11 * s, -0.17 * s); ctx.lineTo(0.0, -0.11 * s); ctx.lineTo(0.11 * s, -0.17 * s); ctx.lineTo(0.11 * s, -0.19 * s); ctx.lineTo(0, -0.13 * s); ctx.lineTo(-0.11 * s, -0.19 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#f2e6c8';
  ctx.beginPath(); ctx.moveTo(-0.105 * s, -0.19 * s); ctx.quadraticCurveTo(-0.05 * s, -0.21 * s - 0.03 * s * open, 0, -0.14 * s); ctx.lineTo(0, -0.125 * s); ctx.quadraticCurveTo(-0.05 * s, -0.19 * s, -0.105 * s, -0.175 * s); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(0.105 * s, -0.19 * s); ctx.quadraticCurveTo(0.05 * s, -0.21 * s - 0.03 * s * open, 0, -0.14 * s); ctx.lineTo(0, -0.125 * s); ctx.quadraticCurveTo(0.05 * s, -0.19 * s, 0.105 * s, -0.175 * s); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#6a5034', 0.4); ctx.lineWidth = Math.max(1, s * 0.003);
  for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(-0.09 * s, -0.185 * s + k * 0.012 * s); ctx.lineTo(-0.02 * s, -0.165 * s + k * 0.012 * s); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0.02 * s, -0.165 * s + k * 0.012 * s); ctx.lineTo(0.09 * s, -0.185 * s + k * 0.012 * s); ctx.stroke(); }
  ctx.restore();
}
function castShadow(ctx, sx, sy, s, P, al = 1) {
  const L = P.shadowL;
  if (L <= 0.05) return;
  ctx.save(); ctx.globalAlpha = 0.2 * Math.min(1, L) * al;
  ctx.translate(sx, sy); ctx.transform(1, 0, -P.dir * L * 0.9, 0.12, 0, 0);
  ctx.drawImage(K.glowSprite('#1a0e06'), -s * 0.16, -s * 1.0, s * 0.32, s * 1.0);
  ctx.restore();
}
// draw an actor (a = {X, Y, sc, facing, pose, look, alpha}); stores its screen placement on a
function man(ctx, cam, a, P, o = {}) {
  const [x, y, z] = K.proj(cam, a.X, a.Y, 1), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  a.sx = x; a.sy = y; a.s = s;
  if (x < -s || x > W + s || al <= 0.01) return a;
  castShadow(ctx, x, y, s, P, al);
  K.figure(ctx, x, y, s, a.facing, a.pose, a.look, light(P, o), { shadowA: P.shadowA * al, alpha: al });
  return a;
}
const scrOf = (cam, p) => K.proj(cam, p[0], p[1], 1);
const headTop = (a) => [a.sx, a.sy - a.s * 1.04];

// ------------------------------------------------------------------ ROAD: the caravan
const V0 = 150, V1 = 95, CSP = 560, CSZ = MH * 0.85, CSTRIDE = 0.545 * CSZ;
const YC = GY - 52, YM = GY + 24, YN = GY + 48, YD = GY - 22;
function conv(t) {
  if (t <= 14.4) return V0 * (t - 5);
  if (t <= 15.2) { const u = t - 14.4; return 1410 + V0 * u - (V0 * u * u) / 1.6; }
  if (t <= 25.4) return 1470;
  if (t <= 26.4) { const u = t - 25.4; return 1470 + (V1 * u * u) / 2; }
  return 1517.5 + V1 * (t - 26.4);
}
function convV(t) { return t < 14.4 ? V0 : t < 15.2 ? V0 * (1 - (t - 14.4) / 0.8) : t < 25.4 ? 0 : t < 26.4 ? V1 * (t - 25.4) : V1; }
const TOFF = -1420, LOFF = -1090, T_STOP = 990 + TOFF + 105;      // the traveller stops at X = -325
function tX(t) {
  if (t <= 11.6) return conv(t) + TOFF;
  if (t <= 13.0) { const u = t - 11.6; return conv(11.6) + TOFF + V0 * u - (V0 * u * u) / 2.8; }
  if (t <= 22.5) return T_STOP;
  if (t <= 25.0) return K.lerp(T_STOP, conv(25.0) + TOFF, (t - 22.5) / 2.5);
  return conv(Math.max(t, 25.4)) + TOFF;
}
// the man of the caravan: walks beside the last camel, stops, signals, goes back, walks round behind the traveller
const L_STOP = conv(13.9) + LOFF + 15, L_A = T_STOP + 90, L_B = T_STOP - 150;
function lX(t) {
  if (t <= 13.9) return conv(t) + LOFF;
  if (t <= 14.1) { const u = t - 13.9; return conv(13.9) + LOFF + V0 * u - (V0 * u * u) / 0.4; }
  if (t <= 15.45) return L_STOP;
  if (t <= 17.2) return K.lerp(L_STOP, L_A, (t - 15.45) / 1.75);
  if (t <= 17.7) return L_A;
  if (t <= 18.5) return K.lerp(L_A, L_B, (t - 17.7) / 0.8);
  if (t <= 22.5) return L_B;
  return K.lerp(L_B, tX(t) - 52, io(t, 22.5, 23.4));
}
function lY(t) {
  if (t > 17.7 && t < 18.5) return YM + 40 * Math.sin(Math.PI * (t - 17.7) / 0.8);
  if (t > 22.5) return K.lerp(YM, YN, io(t, 22.5, 23.1));
  return YM;
}
function camelSt(k, t) {
  const X = conv(t) - k * CSP, v = convV(t), amp = K.clamp(v / V0 * 1.15);
  return { X, Y: YC, st: { ph: (conv(t) + k * 61) / CSTRIDE, amp, col: CAMCOL[k], chew: v < 20 ? t + k : null, load: 1, skins: k === 2, neck: 0.06 * (1 - amp), head: 0.05 * Math.sin(t * 0.7 + k) * (1 - amp) } };
}
function driverSt(t) {
  const a = { who: 'Dr', X: conv(t) + 450, Y: YD, facing: 1, look: LK.Dr, sc: 1 };
  const moving = convV(t) > 4;
  a.facing = t < 25.0 ? turn(t, 15.3, 1, -1, 0.35) : turn(t, 25.0, -1, 1, 0.3);
  if (moving) { a.pose = K.walkPose(conv(t) / MH, { lean: 0.05 }); a.pose.hands[1] = a.facing > 0 ? [-0.14, -0.5] : [0.14, -0.5]; return a; }
  a.pose = K.standPose({ hands: [REST[0], a.facing > 0 ? [-0.14, -0.5] : [0.14, -0.52]], headTilt: breathe(t) });
  return a;
}
// the traveller on the road
function travSt(t) {
  const a = { who: 'T', X: tX(t), Y: YM, facing: 1, look: LK.T, sc: 1 };
  const walking = (t < 13.0) || (t > 22.5 && t < 25.0) || t > 25.4;
  if (walking) {
    const burden = t < 19.6 ? 1 : 0;
    a.pose = K.walkPose(a.X / MH, { lean: burden ? K.lerp(0.13, 0.2, io(t, 11.6, 13.0)) : 0.04 });
    a.pose.headTilt += burden ? 0.08 : -0.02;
    if (t > 22.5) a.pose.hands[1] = [0.06, -0.52];                       // he carries the water skin
    return a;
  }
  const bend = io(t, 13.0, 13.6) * (1 - io(t, 17.25, 17.7));
  const pant = 0.025 * Math.sin(t * 2 * Math.PI * 1.1);
  let lean = K.lerp(0.18, 0.5 + pant, bend), head = K.lerp(0.1, 0.18, bend) + breathe(t);
  let hands = [mixP(REST[0], [0.13, -0.47], bend), mixP(REST[1], [0.16, -0.46], bend)];
  if (t > 17.25) {
    lean = K.lerp(lean, 0.22 + 0.5 * pant, io(t, 17.25, 17.7));
    const relief = io(t, 19.3, 19.9);
    lean = K.lerp(lean, 0.02, relief); head = K.lerp(head, -0.06, relief);
    a.facing = t < 22.0 ? turn(t, 20.45, 1, -1, 0.26) : turn(t, 22.2, -1, 1, 0.26);
    const recv = io(t, 20.8, 21.05), drink = pulse(t, 21.25, 21.6, 21.9, 22.2), hold = io(t, 22.05, 22.35);
    let hn = mixP(hands[1], [0.25, -0.56], recv);
    hn = mixP(hn, [0.1, -0.86], drink); hn = mixP(hn, [0.06, -0.52], hold * (1 - drink));
    hands = [mixP(hands[0], [0.1, -0.78], drink * 0.7), hn];
    head += -0.26 * drink;
  }
  a.pose = K.standPose({ lean, hands, headTilt: head });
  return a;
}
function leadSt(t, T) {
  const a = { who: 'L', X: lX(t), Y: lY(t), facing: 1, look: LK.L, sc: 1 };
  if (t <= 14.1) {
    a.facing = 1 - 1.35 * pulse(t, 13.25, 13.45, 13.6, 13.8);
    a.facing = Math.sign(a.facing) * Math.max(0.14, Math.abs(a.facing));
    a.pose = K.walkPose(a.X / MH, { lean: 0.05 });
    return a;
  }
  if ((t > 22.5 && t < 25.0) || t > 25.4) {
    a.pose = K.walkPose(a.X / MH + 0.2, { lean: 0.05 });
    a.pose.hands[0] = [0.05, -0.74];                                   // holding the strap of the bundle on his back
    const point = pulse(t, 29.8, 30.3, 31.2, 31.6);
    a.pose.hands[1] = mixP(a.pose.hands[1], [0.32, -0.8], point);
    return a;
  }
  if (t > 15.45 && t <= 17.2) { a.facing = -1; a.pose = K.walkPose((L_STOP - a.X) / MH, { lean: 0.11 }); return a; }
  if (t > 17.7 && t <= 18.5) { a.facing = -1; a.pose = K.walkPose((L_A - a.X) / MH, { lean: 0.05 }); return a; }
  let lean = 0.02, head = breathe(t, 1), hands = [REST[0], REST[1]];
  if (t <= 15.45) {
    a.facing = turn(t, 15.12, 1, -1, 0.32);
    const raise = io(t, 14.15, 14.45) * (1 - io(t, 14.95, 15.15)), wave = 0.04 * Math.sin((t - 14.4) * 2 * Math.PI * 2.4);
    hands[1] = mixP(REST[1], [0.14 + wave, -1.0], raise); head += -0.06 * raise;
  } else if (t <= 17.7) {
    // face to face: his hand on the traveller's shoulder
    a.facing = -1;
    const sh = io(t, 17.2, 17.4) * (1 - io(t, 17.55, 17.7)), tShoulder = bodyPt(T, [0.0, -0.8]);
    hands[1] = mixP(hands[1], toLocal(a, tShoulder[0] + 6, tShoulder[1] + 6), sh);
    lean += 0.06 * sh;
  } else {
    // behind him: both hands to the bundle, up, and over onto his own back; then the water skin
    a.facing = t < 22.2 ? turn(t, 18.5, -1, 1, 0.26) : 1;
    const grip = io(t, 18.75, 19.2) * (1 - io(t, 20.3, 20.5));
    if (grip > 0) {
      const sp = sackPos(t, T, a), l = toLocal(a, sp[0], sp[1] + 0.09 * MH);
      hands = [mixP(hands[0], [l[0] - 0.05, l[1]], grip), mixP(hands[1], [l[0] + 0.03, l[1] + 0.01], grip)];
      lean += 0.16 * io(t, 18.75, 19.2) * (1 - io(t, 19.25, 19.8)) - 0.05 * pulse(t, 19.6, 19.85, 20.05, 20.3);
      head += 0.1 * grip - 0.16 * pulse(t, 19.5, 19.8, 20.05, 20.3);
    }
    const give = io(t, 20.7, 21.0) * (1 - io(t, 21.05, 21.4));
    hands[1] = mixP(hands[1], [0.3, -0.56], give);
    hands[0] = mixP(hands[0], [0.05, -0.74], io(t, 20.45, 20.65) * (1 - grip));
    const chest = pulse(t, 21.5, 21.8, 22.1, 22.4);
    hands[1] = mixP(hands[1], [0.07, -0.66], chest);
  }
  a.pose = K.standPose({ lean, hands, headTilt: head });
  return a;
}
// where the bundle is (world), for the actors at time t
function sackPos(t, T, L) {
  const tb = bodyPt(T, [-0.15, -0.68]);
  if (t < 19.2) return tb;
  const lb = bodyPt(L.pose ? L : { ...L, pose: K.standPose({}) }, [-0.16, -0.7]);
  const mid = [L.X + 0.24 * MH, YM - 1.02 * MH];
  if (t < 19.8) { const u = io(t, 19.2, 19.8), p = mixP(tb, mid, u); p[1] -= Math.sin(Math.PI * u) * 0.04 * MH; return p; }
  if (t < 20.05) return [mid[0], mid[1] - 0.02 * MH * Math.sin(Math.PI * K.prog(t, 19.8, 20.05))];
  if (t < 20.45) { const u = io(t, 20.05, 20.45), p = mixP(mid, lb, u); p[1] -= Math.sin(Math.PI * u) * 0.16 * MH; return p; }
  return lb;
}
function caravan(ctx, cam, t, P, o = {}) {
  const list = [], out = {};
  const T = travSt(t), L = leadSt(t, T), Dr = driverSt(t);
  for (let k = 0; k < 3; k++) {
    const c = camelSt(k, t);
    list.push({ Y: c.Y, f: () => { const [x, y, z] = K.proj(cam, c.X, c.Y, 1); out['c' + k] = camel(ctx, x, y, CSZ * z, 1, c.st, P); } });
  }
  list.push({ Y: Dr.Y, f: () => { man(ctx, cam, Dr, P); out.Dr = Dr; } });
  const sackOn = t < 19.2 ? 'T' : 'L';
  for (const a of [T, L]) {
    list.push({ Y: a.Y, f: () => {
      // a bundle on the back is drawn behind the body, its strap over the shoulder in front
      const onBack = sackOn === a.who && !(a.who === 'L' && t < 20.45);
      if (onBack) drawSack(ctx, cam, t, T, L, a, 'back');
      man(ctx, cam, a, P);
      if (onBack) strap(ctx, cam, t, T, L, a);
      if (a.who === 'L' && t >= 19.2 && t < 20.45) drawSack(ctx, cam, t, T, L, a, 'hands');
      if (a.who === 'L' && t < 20.7) { const p = scrOf(cam, bodyPt(a, [-0.07, -0.47])); waterskin(ctx, p[0], p[1], a.s, 0.15); }
      if (a.who === 'L' && t >= 20.7 && t < 21.05) { const h = handScr(a, 1); waterskin(ctx, h[0], h[1] - a.s * 0.02, a.s, -0.2); }
      if (a.who === 'T' && t >= 21.05) { const h = handScr(a, 1), tilt = -1.2 * pulse(t, 21.25, 21.6, 21.9, 22.2); waterskin(ctx, h[0], h[1] - a.s * 0.02, a.s, tilt + 0.1 * Math.sin(t * 3)); }
      out[a.who] = a;
    } });
  }
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  // the lead ropes: driver -> first camel -> second -> third
  if (out.c0 && out.Dr?.s) { const h = handScr(out.Dr, 1); rope(ctx, out.c0.ring, h, 18 * cam.z, cam.z); }
  if (out.c0 && out.c1) rope(ctx, out.c1.ring, out.c0.back, 40 * cam.z, cam.z);
  if (out.c1 && out.c2) rope(ctx, out.c2.ring, out.c1.back, 40 * cam.z, cam.z);
  return out;
}
function drawSack(ctx, cam, t, T, L, owner, mode) {
  const p = sackPos(t, T, L), [x, y, z] = scrOf(cam, p), s = MH * z;
  const rot = mode === 'back' ? owner.facing * (0.25 + (owner.pose.lean || 0)) : 0.1 * Math.sin(t * 4);
  sack(ctx, x, y, s, rot);
}
// the strap of the bundle over the near shoulder and across the chest (drawn over the figure)
function strap(ctx, cam, t, T, L, owner) {
  const z = cam.z, s = MH * z, a = scrOf(cam, bodyPt(owner, [-0.03, -0.8])), b = scrOf(cam, bodyPt(owner, [0.06, -0.58]));
  ctx.save(); ctx.strokeStyle = '#4a321e'; ctx.lineWidth = Math.max(1.5, s * 0.016); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo((a[0] + b[0]) / 2 + owner.facing * s * 0.03, (a[1] + b[1]) / 2, b[0], b[1]); ctx.stroke(); ctx.restore();
}
function desertShot(ctx, t, cam, o = {}) {
  const P = todAt(o.tod ?? t);
  sky(ctx, cam, t, P);
  if (o.dof) soft(ctx, o.dof, (c) => land(c, cam, t, P)); else land(ctx, cam, t, P);
  if (o.town) farTown(ctx, cam, P, o.town);
  const out = caravan(ctx, cam, o.story ?? t, P, o);
  if (o.fg) K.drawLayer(ctx, cam, A.fg, 0);
  finish(ctx, cam, t, P);
  return out;
}
// the town appearing on the horizon at the end of the road (walls, a dome and a minaret), at the far right
function farTown(ctx, cam, P, a) {
  const zp = 1 + (cam.z - 1) * 0.1, base = cam.hy - 40 * cam.z + 6;
  const X0 = 100, sx0 = cam.cx + (X0 - cam.x * 0.1) * zp;
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = K.mix(P.hazeC, '#8a7a8a', 0.45);
  for (let k = 0; k < 9; k++) { const w = (60 + 40 * K.rnd(k, 3)) * zp, h = (22 + 26 * K.rnd(k, 4)) * zp, x = sx0 + k * 62 * zp; ctx.fillRect(x, base - h, w, h + 2); }
  ctx.beginPath(); ctx.ellipse(sx0 + 230 * zp, base - 44 * zp, 34 * zp, 30 * zp, 0, Math.PI, 0); ctx.fill();
  ctx.fillRect(sx0 + 380 * zp, base - 120 * zp, 12 * zp, 120 * zp); ctx.fillRect(sx0 + 376 * zp, base - 104 * zp, 20 * zp, 5 * zp);
  ctx.beginPath(); ctx.moveTo(sx0 + 378 * zp, base - 120 * zp); ctx.lineTo(sx0 + 386 * zp, base - 136 * zp); ctx.lineTo(sx0 + 394 * zp, base - 120 * zp); ctx.fill();
  ctx.restore();
}

// ------------------------------------------------------------------ COURTYARD
const CIRCLE = { Tc: [800, GY - 30], St1: [626, GY - 92], St2: [530, GY - 80], St3: [604, GY + 26], T: [448, GY + 34], Lt1: [392, GY - 86], Lt2: [318, GY + 40] };
const S_POS = [70, GY + 8];
function sitAt(who, t, o = {}) {
  const [X, Y] = CIRCLE[who];
  return { who, X, Y, facing: o.facing ?? 1, look: LK[who], sc: 1, pose: K.sitPose({ lean: o.lean ?? 0.04, hands: o.hands, headTilt: o.head ?? breathe(t, X) }) };
}
// the traveller in the courtyard
function cTrav(t) {
  const a = { who: 'T', X: -700, Y: GY, facing: 1, look: LK.T, sc: 1 };
  if (t < 32.7) {
    const u = K.prog(t, 31.6, 32.7);
    a.X = K.lerp(GATE_X, -700, u); a.Y = K.lerp(FB - 40, GY, u); a.sc = K.lerp(0.9, 1, u);
    a.pose = K.walkPose((t - 31.6) * 160 / MH, { lean: 0.05 }); return a;
  }
  if (t < 36.0) { a.X = K.lerp(-700, -130, (t - 32.7) / 3.3); a.pose = K.walkPose((a.X + 700) / MH + 0.7, { lean: 0.05 }); return a; }
  if (t < 39.55) {
    a.X = -130; a.facing = turn(t, 39.25, 1, -1, 0.3);
    const greet = pulse(t, 36.05, 36.35, 36.5, 36.7), point = pulse(t, 36.6, 36.9, 37.2, 37.5), low = io(t, 37.7, 38.2);
    let hn = mixP(REST[1], [0.14, -0.96], greet); hn = mixP(hn, [0.31, -0.72], point);
    a.pose = K.standPose({ lean: 0.02 + 0.06 * low, hands: [mixP(REST[0], [0.06, -0.64], low * 0.6), hn], headTilt: 0.16 * low + breathe(t) });
    return a;
  }
  if (t < 43.4) { a.facing = -1; a.X = -130 - 85 * (t - 39.55); a.pose = K.walkPose((t - 39.55) * 85 / MH, { lean: 0.09 }); a.pose.headTilt += 0.14; return a; }
  const XS = -130 - 85 * (43.4 - 39.55);
  if (t < 46.8) {
    a.X = XS; a.facing = turn(t, 43.7, -1, 1, 0.3);
    const up = io(t, 45.4, 45.9), chest = pulse(t, 45.9, 46.2, 46.5, 46.8);
    a.pose = K.standPose({ lean: K.lerp(0.08, 0.02, up), hands: [REST[0], mixP(REST[1], [0.07, -0.66], chest)], headTilt: K.lerp(0.14, -0.03, up) + breathe(t) });
    return a;
  }
  a.X = XS + 150 * (t - 46.8); a.pose = K.walkPose((t - 46.8) * 150 / MH, { lean: 0.04 }); return a;
}
// the stern man at the edge of the circle
function cStern(t) {
  const a = { who: 'S', X: S_POS[0], Y: S_POS[1], facing: 1, look: LK.S, sc: 1 };
  if (t < 39.15) {
    a.facing = turn(t, 35.0, 1, -1, 0.35);
    const wag = pulse(t, 36.45, 36.7, 37.55, 37.8), fold = io(t, 37.8, 38.2) * (1 - io(t, 38.3, 38.45)), wave = pulse(t, 38.3, 38.5, 38.65, 38.85);
    const osc = 0.035 * Math.sin((t - 36.5) * 2 * Math.PI * 3.2);
    let hn = mixP(REST[1], [0.17 + osc, -0.9], wag); hn = mixP(hn, FOLD[1], fold); hn = mixP(hn, [0.24, -0.58], wave);
    const hf = mixP(REST[0], FOLD[0], io(t, 37.8, 38.2));
    const shake = 0.11 * Math.sin((t - 36.5) * 2 * Math.PI * 1.7) * pulse(t, 36.5, 36.7, 37.5, 37.8);
    if (t > 35.4) a.facing = -1 + shake;
    if (t > 38.85) a.facing = turn(t, 38.85, -1, 1, 0.3);
    a.pose = K.standPose({ lean: -0.02 * wag + 0.03 * fold, hands: [hf, hn], headTilt: -0.07 * wag - 0.05 * fold + breathe(t, 2) });
    return a;
  }
  const u = t - 39.15; a.X = S_POS[0] + 170 * u; a.Y = S_POS[1] + 46 * u; a.pose = K.walkPose(u * 175 / MH, { lean: 0.05 });
  a.pose.hands[0] = FOLD[0];
  return a;
}
// the teacher
function cTeach(t) {
  if (t < 41.8 || t >= 48.6) {
    const reading = t < 40.6 || t > 48.6;
    const beat = 0.03 * Math.sin(t * 2.2);
    let hands = [[0.15, -0.18], [0.3 + beat * 0.3, -0.36 + beat]];
    let head = 0.07 + 0.03 * Math.sin(t * 1.3);
    if (!reading) {
      const up = io(t, 40.6, 40.95), call = io(t, 41.0, 41.35);
      head = K.lerp(head, -0.1, up); hands[1] = mixP(hands[1], [0.22, -0.78], call);
    }
    // the latecomers are welcomed with open palms
    const wel = pulse(t, 52.5, 52.9, 53.6, 54.0);
    hands = [mixP(hands[0], [0.16, -0.5], wel), mixP(hands[1], [0.26, -0.52], wel)];
    head -= 0.05 * wel;
    return sitAt('Tc', t, { facing: -1, lean: 0.06, hands, head });
  }
  const a = { who: 'Tc', X: 40, Y: GY + 30, facing: -1, look: LK.Tc, sc: 1 };
  const XT = -130 - 85 * (43.4 - 39.55);
  if (t < 43.4) { a.X = K.lerp(60, XT + 110, (t - 41.8) / 1.6); a.pose = K.walkPose((60 - a.X) / MH, { lean: 0.1 }); return a; }
  a.X = XT + 110;
  if (t < 46.8) {
    a.facing = turn(t, 45.35, -1, 1, 0.32);
    const sh = io(t, 43.35, 43.6) * (1 - io(t, 43.95, 44.15)), open = pulse(t, 44.05, 44.4, 45.0, 45.3), show = pulse(t, 45.6, 45.9, 46.5, 46.8);
    const T = cTrav(t), tSh = bodyPt(T, [0, -0.8]);
    let hn = mixP(REST[1], toLocal(a, tSh[0] - 4, tSh[1] + 6), sh);
    hn = mixP(hn, [0.3, -0.72], open); hn = mixP(hn, [0.34, -0.74], show);
    const hf = mixP(REST[0], [0.2, -0.7], open);
    a.pose = K.standPose({ lean: 0.03 + 0.08 * open + 0.04 * sh, hands: [hf, hn], headTilt: 0.08 * open + breathe(t, 3) });
    return a;
  }
  a.X = XT + 110 + 150 * (t - 46.8); a.facing = 1; a.pose = K.walkPose((t - 46.8) * 150 / MH + 0.3, { lean: 0.04 });
  return a;
}
function cStudents(t) {
  const out = [];
  const nod = (k) => 0.05 + 0.04 * Math.sin(t * 1.6 + k * 1.7);
  const lap = [[0.15, -0.17], [0.2, -0.2]];
  out.push(sitAt('St1', t, { hands: lap, head: nod(1) }));
  out.push(sitAt('St2', t, { hands: lap, head: nod(2) }));
  // St3 turns to the newcomer and hands him a tablet
  const f3 = t < 50.4 ? turn(t, 49.15, 1, -1, 0.3) : turn(t, 50.55, -1, 1, 0.3);
  const give = pulse(t, 49.5, 49.95, 50.25, 50.55);
  out.push(sitAt('St3', t, { facing: f3, hands: [lap[0], mixP(lap[1], [0.36, -0.36], give)], head: nod(3) + 0.05 * give, lean: 0.04 + 0.1 * give }));
  if (t >= 48.6) {
    const take = io(t, 49.9, 50.25);
    const hn = mixP([0.18, -0.18], [0.3, -0.38], pulse(t, 49.7, 50.05, 50.3, 50.6));
    out.push(sitAt('T', t, { hands: [lap[0], take > 0 ? mixP(hn, [0.22, -0.3], io(t, 50.4, 50.7)) : hn], head: 0.08 + 0.05 * io(t, 50.6, 51.0) + 0.03 * Math.sin(t * 1.4), lean: 0.05 + 0.05 * io(t, 50.6, 51) }));
  }
  // the two latecomers: they come in from the left and sit down
  for (const [who, t0, X0] of [['Lt1', 50.8, 90], ['Lt2', 51.1, 40]]) {
    if (t < t0) continue;
    const [X1, Y1] = CIRCLE[who], dur = 2.0, ta = t0 + dur;
    if (t < ta) {
      const u = K.prog(t, t0, ta), X = K.lerp(X0, X1, K.ease.inOutSine(u));
      out.push({ who, X, Y: Y1, facing: 1, look: LK[who], sc: 1, pose: K.walkPose((X - X0) / MH, { lean: 0.05 }) });
    } else if (t < ta + 0.28) {
      const u = io(t, ta, ta + 0.28);    // he bends, a hand forward, and goes down on his knees
      out.push({ who, X: X1, Y: Y1, facing: 1, look: LK[who], sc: 1, pose: K.standPose({ lean: 0.3 * u, hands: [mixP(REST[0], [0.2, -0.42], u), mixP(REST[1], [0.24, -0.4], u)], headTilt: 0.1 * u }) });
    } else if (t < ta + 0.6) {
      out.push({ who, X: X1, Y: Y1, facing: 1, look: LK[who], sc: 1, pose: K.kneelPose({ lean: K.lerp(0.25, 0.08, io(t, ta + 0.28, ta + 0.6)), hands: [[0.2, -0.2], [0.24, -0.18]] }) });
    } else out.push(sitAt(who, t, { hands: lap, head: nod(who === 'Lt1' ? 5 : 6) }));
  }
  return out;
}
// doves on the courtyard floor (pecking, hopping); they fly up over the courtyard at the end
function doves(ctx, cam, t, list) {
  for (let i = 0; i < 6; i++) {
    const X0 = -360 + i * 85 + 40 * K.rnd(i, 7), Y = GY + 110 + 70 * K.rnd(i, 8);
    list.push({ Y, f: () => {
      const hop = Math.max(0, Math.sin(t * 0.9 + i * 2.1)) ** 16, X = X0 + 30 * Math.sin(t * 0.23 + i);
      const [x, y, z] = K.proj(cam, X, Y, 1), s = 26 * z, f = Math.sin(t * 0.23 + i) > 0 ? 1 : -1;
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
function flyingDoves(ctx, cam, t, t0, a = 1) {
  if (t < t0 || t > t0 + 9) return;
  for (let i = 0; i < 7; i++) {
    const u = (t - t0 - i * 0.12) / 9; if (u < 0) continue;
    const x = K.lerp(-120, W + 160, u) + i * 36, y = cam.hy - 560 * cam.z - 260 * u - 50 * Math.sin(u * 5 + i) + (i % 3) * 34;
    const f = Math.sin(t * 9 + i * 1.7), w = 15 + (i % 2) * 4;
    ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = 'rgba(70,62,72,0.75)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - w, y - f * 8); ctx.quadraticCurveTo(x - w * 0.4, y - 4 - f * 4, x, y); ctx.quadraticCurveTo(x + w * 0.4, y - 4 - f * 4, x + w, y - f * 8); ctx.stroke(); ctx.restore();
  }
}
// the buildings beyond the courtyard wall: a minaret and a dome (they move almost with the walls)
function beyond(ctx, cam, P) {
  const p = 0.9, zp = 1 + (cam.z - 1) * p, col = K.mix('#cdb08c', P.hazeC, 0.35), colD = K.shade(col, -0.12);
  const at = (X, Y) => [cam.cx + (X - cam.x * p) * zp, cam.hy + Y * zp];
  // dome
  const [dx, dy] = at(-80, FB - ARC.h - 20);
  ctx.fillStyle = col; ctx.fillRect(dx - 150 * zp, dy - 80 * zp, 300 * zp, 100 * zp);
  ctx.beginPath(); ctx.ellipse(dx, dy - 80 * zp, 130 * zp, 120 * zp, 0, Math.PI, 0); ctx.fill();
  ctx.fillStyle = colD; ctx.beginPath(); ctx.ellipse(dx + 40 * zp, dy - 80 * zp, 90 * zp, 118 * zp, 0, -Math.PI / 2, 0); ctx.lineTo(dx + 40 * zp, dy - 80 * zp); ctx.fill();
  ctx.fillStyle = col; ctx.fillRect(dx - 3 * zp, dy - 230 * zp, 6 * zp, 34 * zp);
  // minaret
  const [mx, my] = at(560, FB - ARC.h - 10), mh = 640 * zp, w0 = 70 * zp, w1 = 54 * zp;
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(mx - w0 / 2, my); ctx.lineTo(mx - w1 / 2, my - mh); ctx.lineTo(mx + w1 / 2, my - mh); ctx.lineTo(mx + w0 / 2, my); ctx.closePath(); ctx.fill();
  ctx.fillStyle = colD; ctx.fillRect(mx + w1 * 0.1, my - mh, w1 * 0.4, mh);
  ctx.fillStyle = col; ctx.fillRect(mx - w1 / 2 - 18 * zp, my - mh - 12 * zp, w1 + 36 * zp, 14 * zp);
  for (let k = -3; k <= 3; k++) { ctx.beginPath(); ctx.moveTo(mx + k * 11 * zp - 4 * zp, my - mh + 2); ctx.lineTo(mx + k * 11 * zp + 4 * zp, my - mh + 2); ctx.lineTo(mx + k * 11 * zp, my - mh + 16 * zp); ctx.fill(); }
  ctx.fillRect(mx - w1 * 0.38, my - mh - 110 * zp, w1 * 0.76, 100 * zp);
  ctx.beginPath(); ctx.moveTo(mx - w1 * 0.45, my - mh - 110 * zp); ctx.quadraticCurveTo(mx - w1 * 0.4, my - mh - 160 * zp, mx, my - mh - 178 * zp); ctx.quadraticCurveTo(mx + w1 * 0.4, my - mh - 160 * zp, mx + w1 * 0.45, my - mh - 110 * zp); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.shade(col, -0.35);
  for (const v of [0.3, 0.62]) { ctx.beginPath(); ctx.roundRect(mx - 5 * zp, my - mh * v - 16 * zp, 10 * zp, 28 * zp, [5 * zp, 5 * zp, 0, 0]); ctx.fill(); }
  ctx.beginPath(); ctx.roundRect(mx - 6 * zp, my - mh - 92 * zp, 12 * zp, 34 * zp, [6 * zp, 6 * zp, 0, 0]); ctx.fill();
  // palm crowns over the wall
  for (const [X, h] of [[-640, 160], [520, 130], [1480, 150]]) { const [px, py] = at(X, FB - ARC.h + 30); palmCrown(ctx, px, py - h * zp, 120 * zp, 0, K.mix('#5a6a3a', P.hazeC, 0.3)); }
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
// a date palm standing in the courtyard
function courtPalm(ctx, cam, t, P) {
  const [px, py, z] = K.proj(cam, -640, FB + 40, 1), h = 660 * z;
  if (px < -500 || px > W + 500) return;
  const sway = Math.sin(t * 0.8) * 0.5 + Math.sin(t * 1.9) * 0.2;
  const trunk = '#7a5a3c', leaf = '#4f6a3a', leafD = K.shade(leaf, -0.25);
  const tx = px + 18 * z + sway * 6 * z, ty = py - h;
  ctx.save(); ctx.globalAlpha = 0.3; ctx.drawImage(K.glowSprite('#000000'), px - 60 * z, py - 10 * z, 120 * z, 20 * z); ctx.restore();
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = trunk; ctx.lineWidth = 26 * z;
  ctx.beginPath(); ctx.moveTo(px, py); ctx.quadraticCurveTo(px + 30 * z, py - h * 0.5, tx, ty); ctx.stroke();
  ctx.strokeStyle = K.rgba('#000000', 0.22); ctx.lineWidth = 3 * z;
  for (let k = 1; k < 14; k++) { const u = k / 14, cx = K.lerp(px, tx, u) + Math.sin(u * Math.PI) * 18 * z, cy = K.lerp(py, ty, u); ctx.beginPath(); ctx.moveTo(cx - 12 * z, cy); ctx.lineTo(cx + 12 * z, cy - 5 * z); ctx.stroke(); }
  for (let k = 0; k < 11; k++) {
    const a = -Math.PI / 2 + (k / 10 - 0.5) * 3.6 + sway * 0.05 * (k % 2 ? 1 : -1), L = (170 + 40 * (k % 3)) * z;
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
function floor(ctx, cam, P) {
  const yb = K.proj(cam, 0, FB, 1)[1];
  const g = ctx.createLinearGradient(0, yb, 0, H);
  g.addColorStop(0, '#d8c2a0'); g.addColorStop(0.4, '#ccb490'); g.addColorStop(1, '#a88e6c');
  ctx.fillStyle = g; ctx.fillRect(0, yb - 1, W, H - yb + 1);
  ctx.strokeStyle = K.rgba('#6a5038', 0.25); ctx.lineWidth = Math.max(1, 1.6 * cam.z);
  const z = cam.z, Xa = cam.x - cam.cx / z - 200, Xb = cam.x + (W - cam.cx) / z + 200;
  for (let r = 0; r < 16; r++) {
    const Y = FB + 18 + r * (40 + r * 6), y = K.proj(cam, 0, Y, 1)[1]; if (y > H) break;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    const Y2 = FB + 18 + (r + 1) * (40 + (r + 1) * 6), y2 = Math.min(H, K.proj(cam, 0, Y2, 1)[1]), step = 150;
    for (let X = Math.floor(Xa / step) * step + (r % 2) * step / 2; X < Xb; X += step) { const x = K.proj(cam, X, Y, 1)[0]; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y2); ctx.stroke(); }
  }
  const ao = ctx.createLinearGradient(0, yb - 4, 0, yb + 40 * z); ao.addColorStop(0, K.rgba('#2a1608', 0.38)); ao.addColorStop(1, K.rgba('#2a1608', 0));
  ctx.fillStyle = ao; ctx.fillRect(0, yb - 4, W, 44 * z + 4);
  // the long shadow of the arcade on the floor in the late light
  if (P.shadowL > 1.05) { ctx.save(); ctx.globalAlpha = 0.18 * (P.shadowL - 1); ctx.fillStyle = '#2a1608'; ctx.fillRect(0, yb, W, 90 * z); ctx.restore(); }
}
function rugAt(ctx, cam) {
  const c = A.rug, [x0, y0, z] = K.proj(cam, 260, GY - 120, 1), [x1, y1] = K.proj(cam, 900, GY + 70, 1);
  if (x1 < 0 || x0 > W) return;
  ctx.save(); ctx.translate(x0, y0); ctx.transform(1, 0, -0.18, 1, 0, 0); ctx.drawImage(c, 0, 0, (x1 - x0) + 0.18 * (y1 - y0), y1 - y0); ctx.restore();
}
function facadeSprite(ctx, cam, S) {
  const [sx, sy, z] = K.proj(cam, S.X0, S.Y0, 1), w = S.w * z, h = S.h * z;
  if (sx > W || sx + w < 0) return;
  ctx.drawImage(S.c, sx, sy, w, h);
}
function courtShot(ctx, t, cam, o = {}) {
  const P = todAt(t);
  sky(ctx, cam, t, P);
  land(ctx, cam, t, P);                       // the outside world, seen over the walls and through the gate
  beyond(ctx, cam, P);
  const list = [];
  const actors = [cTrav(t), cStern(t), cTeach(t), ...cStudents(t)].filter((a) => !(a.who === 'T' && t >= 48.6 && !a.pose.mode.startsWith('sit')));
  const draws = [];
  // floor, rug, reading stand are under everyone
  list.push({ Y: FB - 0.5, f: () => { facadeSprite(ctx, cam, A.gate); facadeSprite(ctx, cam, A.arc); } });
  doves(ctx, cam, t, list);
  list.push({ Y: FB + 40, f: () => courtPalm(ctx, cam, t, P) });
  list.push({ Y: CIRCLE.Tc[1] + 4, f: () => { const [x, y, z] = K.proj(cam, 735, GY - 26, 1); rahl(ctx, x, y, MH * z); } });
  const out = {};
  for (const a of actors) {
    if (a.who === 'T' && t >= 48.6 && a.pose.mode !== 'sit') continue;
    list.push({ Y: a.Y, f: () => {
      const blur = o.dof && !(o.sharp || []).includes(a.who);
      if (blur) soft(ctx, 0.4, (c) => man(c, cam, a, P)); else man(ctx, cam, a, P);
      if ((a.who === 'St1' || a.who === 'St2' || a.who === 'Lt1' || a.who === 'Lt2') && a.pose.mode === 'sit') { const h = handScr(a, 1); tablet(ctx, h[0], h[1], a.s, 0.5); }
      if (a.who === 'St3') { const h = handScr(a, 1); if (t < 49.5 || t > 50.3) tablet(ctx, h[0], h[1], a.s, 0.5); else tablet(ctx, h[0], h[1], a.s, 0.2); }
      if (a.who === 'T' && a.pose.mode === 'sit' && t > 50.25) { const h = handScr(a, 1); tablet(ctx, h[0], h[1], a.s, 0.35); }
      out[a.who] = a;
    } });
  }
  // the floor first (below everything): drawn now, then the sorted list
  floor(ctx, cam, P);
  rugAt(ctx, cam);
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  finish(ctx, cam, t, P);
  for (const f of o.flyAt || []) flyingDoves(ctx, cam, t, f);
  return out;
}

// ------------------------------------------------------------------ the shots
const anchorAbove = (a, dy = 30) => (a && a.s ? [a.sx, Math.max(330, a.sy - a.s * 1.06 - dy)] : null);
const midAbove = (a, b, dy = 30) => (a?.s && b?.s ? [(a.sx + b.sx) / 2, Math.max(330, Math.min(a.sy - a.s * 1.06, b.sy - b.s * 1.06) - dy)] : null);
// cover: the man lifting the bundle off the tired traveller's back at sunrise, the waiting camels behind
function S0(ctx, t) {
  const ts = 19.86 + 0.035 * t;
  const cam = cl(-360 + 3 * t, 1.72 + 0.014 * t, 1850);
  desertShot(ctx, t, cam, { story: ts, tod: ts });
}
// wide: the caravan crosses the dunes at sunrise (the narrator's line)
function S1(ctx, t) {
  const u = K.prog(t, 5.0, 11.4);
  const cam = cl(K.lerp(-1400, -40, u), K.lerp(0.52, 0.58, u), 1660);
  desertShot(ctx, t, cam);
}
// tracking on the traveller: he slows under his load and stops, worn out
function S2(ctx, t) {
  const cam = cl(tX(Math.min(t, 13.0)) + 70, kf(t, [[11.4, 1.28], [13.8, 1.4]]), kf(t, [[11.4, 1740], [13.8, 1720]]));
  const out = desertShot(ctx, t, cam, { fg: true });
  ANCH.T = out.T;
}
// the man beside the last camel looks back, stops and raises his hand: the caravan halts
function S3(ctx, t) {
  const cam = cl(L_STOP + 40 + kf(t, [[13.8, 120], [15.4, 0]]), kf(t, [[13.8, 1.45], [15.4, 1.58]]), 1760);
  desertShot(ctx, t, cam);
}
// wide: he goes back to the traveller
function S4(ctx, t) {
  const cam = cl(kf(t, [[15.4, 40], [17.6, -240]]), kf(t, [[15.4, 0.86], [17.6, 1.05]]), kf(t, [[15.4, 1660], [17.6, 1700]]));
  desertShot(ctx, t, cam);
}
// two-shot: he lifts the bundle off his back onto his own   «يسروا»
function S5a(ctx, t) {
  const cam = cl(kf(t, [[17.6, -300], [18.6, -370], [20.6, -400]]), kf(t, [[17.6, 1.42], [20.6, 1.62]]), kf(t, [[17.6, 1770], [20.6, 1800]]));
  const out = desertShot(ctx, t, cam);
  ANCH.ease = anchorAbove(out.L, 40);
}
// close: the water skin passes from hand to hand
function S5b(ctx, t) {
  const cam = cm(kf(t, [[20.6, -392], [21.6, -402]]), kf(t, [[20.6, 5.0], [21.6, 5.4]]), kf(t, [[20.6, 330], [21.6, 300]]));
  const out = desertShot(ctx, t, cam, { dof: 0.25 });
  ANCH.ease = [W / 2, 360];
}
// two-shot: he drinks; they set off together towards the waiting camels
function S5c(ctx, t) {
  const cam = cl(kf(t, [[21.6, -400], [22.8, -340]]), kf(t, [[21.6, 1.6], [22.8, 1.45]]), 1790);
  const out = desertShot(ctx, t, cam);
  ANCH.ease = anchorAbove(out.L, 40);
}
function S6(ctx, t) {
  const cam = cl(tX(t) + 300, kf(t, [[22.8, 0.95], [25.4, 0.8]]), kf(t, [[22.8, 1700], [25.4, 1680]]));
  desertShot(ctx, t, cam, { fg: true });
}
// travelling: the caravan goes on at a gentler pace, the two side by side; the town comes into view   «ولا تعسروا»
function S7(ctx, t) {
  const cam = cl(tX(t) + kf(t, [[25.4, 380], [29.6, 470], [31.6, 900]]), kf(t, [[25.4, 0.78], [29.6, 0.7], [31.6, 0.6]]), kf(t, [[25.4, 1690], [31.6, 1660]]));
  const out = desertShot(ctx, t, cam, { town: K.sstep(29.2, 31.0, t) });
  ANCH.hard = midAbove(out.L, out.T, 40);
}
// COURTYARD wide: the traveller comes in through the gate; the circle sits under the arcade
function S8(ctx, t) {
  const cam = cm(kf(t, [[31.6, -260], [35.4, -170]]), kf(t, [[31.6, 0.5], [35.4, 0.57]]), kf(t, [[31.6, 1400], [35.4, 1410]]));
  courtShot(ctx, t, cam);
}
// two-shot: the stern man wags his finger, folds his arms, waves him off; the traveller lowers his head and walks away
function S9(ctx, t) {
  const cam = cm(kf(t, [[35.4, -40], [38.8, -30], [40.4, -150]]), kf(t, [[35.4, 1.32], [38.8, 1.44], [40.4, 1.28]]), kf(t, [[35.4, 1290], [40.4, 1300]]));
  courtShot(ctx, t, cam);
}
// the teacher looks up from the book and raises his hand
function S10(ctx, t) {
  const cam = cm(kf(t, [[40.4, 760], [41.8, 770]]), kf(t, [[40.4, 2.1], [41.8, 2.25]]), kf(t, [[40.4, 1020], [41.8, 980]]));
  courtShot(ctx, t, cam, { dof: true, sharp: ['Tc'] });
}
// he hurries after him, a hand on his shoulder, open palms: welcome   «وبشروا»
function S11(ctx, t) {
  const cam = cm(kf(t, [[41.8, -220], [43.6, -390], [46.8, -420], [48.6, -300]]), kf(t, [[41.8, 1.15], [43.6, 1.42], [46.8, 1.5], [48.6, 1.3]]), kf(t, [[41.8, 1330], [46.8, 1290], [48.6, 1320]]));
  const out = courtShot(ctx, t, cam);
  ANCH.glad = anchorAbove(out.Tc, 40);
}
// the circle: he sits, a man hands him a tablet, two more men come and sit   «ولا تنفروا»
function S12(ctx, t) {
  const cam = cl(kf(t, [[48.6, 600], [51.0, 560], [55.8, 520]]), kf(t, [[48.6, 1.6], [51.0, 1.45], [55.8, 1.16]]), kf(t, [[48.6, 1790], [55.8, 1760]]), GY + 40);
  const out = courtShot(ctx, t, cam);
  ANCH.away = out.T && out.Tc ? [(out.T.sx + out.Tc.sx) / 2, Math.max(330, out.Tc.sy - out.Tc.s * 0.95)] : null;
}
// wide: the circle in the golden light (the hadith page and the source come over it)
function S13(ctx, t) {
  const u = K.ease.inOutSine(K.prog(t, 55.8, 62)), v = K.prog(t, 62, 68.5);
  const z = K.lerp(1.08, 0.84, u) - 0.06 * v;
  const cam = cl(K.lerp(540, 520, u) - 40 * v, z, K.lerp(1740, 1760, u), GY + 40);
  courtShot(ctx, t, cam, { flyAt: [56.4, 62.6] });
}
const SHOTS = [[0, S0, 0], [5.0, S1, 0.9], [11.4, S2, 0], [13.8, S3, 0], [15.4, S4, 0], [17.6, S5a, 0], [20.6, S5b, 0], [21.6, S5c, 0],
  [22.8, S6, 0.6], [25.4, S7, 0], [31.6, S8, 1.0], [35.4, S9, 0], [40.4, S10, 0], [41.8, S11, 0], [48.6, S12, 0.7], [55.8, S13, 0.8]];
function draw(ctx, t) {
  for (const k in ANCH) delete ANCH[k];
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][0]) i--;
  const nb = SHOTS[i + 1], pb = SHOTS[i];
  // dissolves are centred on the cut: SHOTS[i][2] is the length of the dissolve INTO shot i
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
  style: 'story_caravan', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 240, bottom: 900 }, hookBias: 0.08,
  endRegion: { top: 220, bottom: 1130 }, endBias: 0.2,
  scrim: 0.36, vignette: 0.45, grain: 0.045,
};
