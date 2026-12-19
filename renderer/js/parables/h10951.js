// h10951 «صل قائما، فإن لم تستطع فقاعدا، فإن لم تستطع فعلى جنب» : STORY EPISODE (a SAYING: an everyday situation, no named
// person, no claimed historical event). Built only from the hadith's words and its HadeethEnc explanation and benefits:
// the rule in prayer is standing, unless he cannot, then sitting, and if he cannot sit, on his side («الأصل في الصلاة
// القيام، إلا في حال عدم الاستطاعة فيصلي جالسا، وإن لم يستطع … فله أن يصلي على جنبه»); the prayer stays due while the mind
// is sound, moving from one state to the next as he is able («فيكون الانتقال من حال إلى حال حسب الاستطاعة»); the ease of
// Islam («سماحة ويسر الإسلام»).
// The film, in order (one man, blue robe, white turban, greying beard, in his one-room house; days pass):
//   A  cover: dawn, he stands in prayer on his rug, hands folded;
//   B  outside, before dawn: the sleeping village, one lit window; the camera moves in;
//   C  inside: he carries in his rolled prayer rug, kneels, unrolls it towards the qibla, rises and steps onto it;
//   D  he prays standing: the opening takbir, hands folded, the bow (caption: pray standing);
//   E  time-lapse: days and nights cross the window; a walking stick now leans by the rug;
//   F  afternoon: he comes slowly with the stick, sets it against the wall, stands on the rug, his hand goes to his
//      knee: he cannot stand; he lowers himself and prays sitting, folding his hands and bowing from his seat (caption:
//      if you cannot, then sitting);
//   G  a rainy night: the empty rug and the stick; the lamp; he lies in his bed;
//   H  he tries to sit up, cannot, lies back (caption: if you cannot, then on your side); cut: he lies on his right side,
//      facing the qibla, his back to us, and prays with small nods of the head;
//   I  dawn light reaches him, calm;
//   J  the village at sunrise (the hadith page and the source come over this shot).
// Calm and dignified: no pain is shown, only slower movement, a stick, a blanket. One adult man, faceless (in H he is seen
// from behind); no women, no children; never the Prophet ﷺ in any form (the captions are a narration at the top, never
// anyone's speech); nothing for Allah; nothing of the unseen; nothing hangs in front of the man where he prays (the window
// and the lamp are behind him). No text here: every string comes from render_data.
const MH = 380, STEP = 0.31, PS = 1.5;
let K, D, FZ, FZX, LO, LOX, FZ_KEY = -1, ROOM = null, SIDEBG = null;
const WALKS = {};

const LOOK = { skin: '#c49872', beard: '#8a8078', robe: '#41658c', wrap: '#f3ecdc', wrapStyle: 'turban', trousers: '#2e3440' };
const LOOK_CANE = { ...LOOK, staff: '#6a4a2c' };

// ------------------------------------------------------------------ the room (world X; feet on Y = 0; Y down)
const RM = { x0: -760, y0: -1500, w: 1520, h: 2020, wallBase: -40 };
const WIN = { X: -470, top: -720, sill: -440, w: 180 };
const NICHE = { X: -130, Y: -470 };
const BED = { x0: -700, x1: -300, top: -82 };
const RUG = { x0: 40, len: 400 };
const PRAY_X = 120, CANE_AT = { X: -14 };
const JAR = { X: 620 };

// ------------------------------------------------------------------ light: inside (by time) and outside
const RT = {
  predawn: { top: '#0e1638', low: '#3a3e78', hill: '#1c2048', amb: '#4a4e86', ambA: 0.56, lamp: 1, beam: 0, beamCol: '#ffd9a0', star: 1, moon: 1, sun: 0 },
  fajr: { top: '#1c2a60', low: '#c48a88', hill: '#3a3460', amb: '#6e6494', ambA: 0.46, lamp: 1, beam: 0.08, beamCol: '#f4b8a0', star: 0.35, moon: 0.5, sun: 0 },
  day: { top: '#4f86c4', low: '#d6e4ea', hill: '#8a96a8', amb: '#fff4e4', ambA: 0.1, lamp: 0, beam: 0.75, beamCol: '#fff1d0', star: 0, moon: 0, sun: 1 },
  after: { top: '#5a7fb0', low: '#f2c890', hill: '#9a8c90', amb: '#ffe4c4', ambA: 0.22, lamp: 0, beam: 0.85, beamCol: '#ffd49a', star: 0, moon: 0, sun: 1 },
  night: { top: '#060a22', low: '#1c2450', hill: '#10142e', amb: '#353b74', ambA: 0.62, lamp: 1, beam: 0, beamCol: '#ffd9a0', star: 0.6, moon: 0, sun: 0 },
  dawn: { top: '#2c3a72', low: '#f0b28a', hill: '#4a4466', amb: '#c4a2a2', ambA: 0.34, lamp: 0.55, beam: 0.6, beamCol: '#ffc890', star: 0.15, moon: 0, sun: 0 },
};
const RSEG = [
  [0, 5.6, [[0, RT.fajr], [5.6, RT.fajr]]],
  [5.6, 25.6, [[5.6, RT.predawn], [12.0, RT.predawn], [17.4, RT.fajr], [25.6, RT.fajr]]],
  [25.6, 30.0, [[25.6, RT.fajr], [26.2, RT.day], [26.8, RT.after], [27.3, RT.night], [27.9, RT.night], [28.5, RT.day], [29.3, RT.after], [30.0, RT.after]]],
  [30.0, 39.4, [[30.0, RT.after], [39.4, RT.after]]],
  [39.4, 53.4, [[39.4, RT.night], [53.4, RT.night]]],
  [53.4, 1e9, [[53.4, RT.night], [57.0, RT.dawn], [60, RT.dawn]]],
];
function rtod(t) { for (const [, b, kf] of RSEG) if (t < b) return K.palAt(t, kf); return RT.dawn; }
const XT = {
  predawn: { top: '#0b1236', mid: '#243068', low: '#5a4c7e', hor: '#9a6a7a', far: '#2a2c55', house: '#4e4462', houseD: '#2c2840', ground: '#2e2840', win: 1, star: 1, moon: 1, sun: 0, gold: 0, palm: '#1c1c34' },
  sunrise: { top: '#4f7fbf', mid: '#a9bfd8', low: '#f4d2a6', hor: '#ffc488', far: '#a49cb0', house: '#dcb690', houseD: '#a8805e', ground: '#c8a47c', win: 0.1, star: 0, moon: 0, sun: 1, gold: 0.8, palm: '#4e5a34' },
};
function xtod(t) { return t < 30 ? K.palAt(t, [[5.6, XT.predawn], [10.4, K.palAt(0.15, [[0, XT.predawn], [1, XT.sunrise]])]]) : K.palAt(t, [[58.6, XT.sunrise], [68, XT.sunrise]]); }

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const breathe = (t, ph = 0) => 0.004 * Math.sin(t * 1.7 + ph);
function kp(t, kf) {
  if (t <= kf[0][0]) return kf[0][1];
  for (let i = 0; i < kf.length - 1; i++) if (t <= kf[i + 1][0]) return mixP(kf[i][1], kf[i + 1][1], io(t, kf[i][0], kf[i + 1][0]));
  return kf[kf.length - 1][1];
}
const kn = (t, kf) => K.keys(t, kf, K.ease.inOutSine);
function S(cam, X, Y, p = 1) { return K.proj(cam, X, Y, p); }
function walkState(who, t, from = -1e9, to = 1e9) {
  const ws = (WALKS[who] || []).filter((w) => w.a >= from && w.a < to);
  if (!ws.length) return null;
  let cur = null;
  for (const w of ws) if (t >= w.a) cur = w;
  if (!cur) return { X: ws[0].x0, walking: null, dir: ws[0].dir, before: true };
  const tt = K.clamp(t, cur.a, cur.b), X = cur.x0 + cur.dir * cur.V * (tt - cur.a);
  return { X, walking: t > cur.a && t < cur.b ? { dist: (cur.V * (t - cur.a)) / MH } : null, dir: cur.dir };
}

// ------------------------------------------------------------------ shots
const look = (X, Y, z, sy, extra = {}) => ({ x: X, y: Y, z, hy: sy, cx: 540, ...extra });
const SHOTS = [
  // A cover: dawn, standing in prayer
  { a: 0, b: 5.6, kind: 'room', cam: (t) => look(kn(t, [[0, 60], [5.6, 72]]), -190, kn(t, [[0, 1.95], [5.6, 2.04]]), 1260) },
  // B outside, before dawn: the village, one lit window; moving in
  { a: 5.6, b: 10.4, fade: 0.8, kind: 'ext', cam: (t) => look(kn(t, [[5.6, -20], [10.4, 50]]), kn(t, [[5.6, -260], [10.4, -250]]), Math.exp(kn(t, [[5.6, Math.log(0.72)], [10.4, Math.log(1.7)]])), 1180) },
  // C inside: the rug carried in and unrolled
  { a: 10.4, b: 17.4, fade: 0.6, kind: 'room', cam: (t) => look(kn(t, [[10.4, -150], [12.6, 60], [14.4, 130], [17.4, 150]]), -230, kn(t, [[10.4, 1.4], [12.6, 1.55], [17.4, 1.75]]), 1290) },
  // D1 standing prayer, medium
  { a: 17.4, b: 21.4, kind: 'room', cam: (t) => look(kn(t, [[17.4, 172], [21.4, 166]]), -200, kn(t, [[17.4, 2.1], [21.4, 2.22]]), 1240) },
  // D2 the bow, a wider side view with the lamp behind
  { a: 21.4, b: 25.6, kind: 'room', cam: (t) => look(kn(t, [[21.4, 120], [25.6, 136]]), -170, kn(t, [[21.4, 1.72], [25.6, 1.8]]), 1300) },
  // E time-lapse: days and nights cross the window
  { a: 25.6, b: 30.0, fade: 0.5, kind: 'room', cam: (t) => look(kn(t, [[25.6, -130], [30.0, -110]]), -300, kn(t, [[25.6, 1.08], [30.0, 1.14]]), 1270) },
  // F1 afternoon: the walk with the stick, the stick against the wall, the hand on the knee
  { a: 30.0, b: 33.4, fade: 0.5, kind: 'room', cam: (t) => look(kn(t, [[30.0, -110], [33.4, 110]]), -220, kn(t, [[30.0, 1.5], [33.4, 1.7]]), 1290) },
  // F2 he sits and prays sitting, closer
  { a: 33.4, b: 39.4, kind: 'room', cam: (t) => look(kn(t, [[33.4, 170], [34.9, 190], [39.4, 196]]), kn(t, [[33.4, -190], [34.9, -130], [39.4, -126]]), kn(t, [[33.4, 2.1], [34.9, 2.5], [39.4, 2.66]]), 1300) },
  // G rainy night: the empty rug and the stick, then the bed
  { a: 39.4, b: 43.0, fade: 0.7, kind: 'room', cam: (t) => look(kn(t, [[39.4, 110], [43.0, -420]]), -240, kn(t, [[39.4, 1.4], [43.0, 1.55]]), 1280) },
  // H1 the bed, closer: he tries to sit up and lies back
  { a: 43.0, b: 46.4, kind: 'room', cam: (t) => look(kn(t, [[43.0, -450], [46.4, -458]]), -150, kn(t, [[43.0, 2.2], [46.4, 2.36]]), 1290) },
  // H2 on his right side, his back to us, facing the qibla: the prayer with nods of the head
  { a: 46.4, b: 53.2, kind: 'side', cam: (t) => ({ z: kn(t, [[46.4, 1.2], [53.2, 1.3]]), x: kn(t, [[46.4, -20], [53.2, -40]]), dy: -40 }) },
  // I dawn reaches him (the camera draws back)
  { a: 53.2, b: 58.6, kind: 'side', cam: (t) => ({ z: kn(t, [[53.2, 1.26], [58.6, 1.02]]), x: kn(t, [[53.2, -30], [58.6, 0]]), dy: -40 }) },
  // J the village at sunrise (the hadith page)
  { a: 58.6, b: 1e9, fade: 1.0, kind: 'ext', cam: (t) => look(kn(t, [[58.6, 40], [68, 0]]), -250, kn(t, [[58.6, 1.0], [68, 0.82]]), 1500) },
];
function shotAt(t) { for (let i = SHOTS.length - 1; i >= 0; i--) if (t >= SHOTS[i].a) return i; return 0; }

// ------------------------------------------------------------------ setup
function setup(k, d) {
  K = k; D = d;
  for (const e of D.sfx || []) {
    if (e.type !== 'steps' || !e.who) continue;
    (WALKS[e.who] = WALKS[e.who] || []).push({ a: e.start, b: e.end, x0: e.x0, dir: e.dir, V: (STEP * MH) / e.period });
  }
  for (const w of Object.values(WALKS)) w.sort((p, q) => p.a - q.a);
  [FZ, FZX] = K.mk(K.W, K.H); [LO, LOX] = K.mk(K.W / 2, K.H / 2);
  ROOM = paintRoom();
  SIDEBG = paintSide();
}
function paintRoom() {
  const [c, x] = K.mk(RM.w * PS, RM.h * PS);
  x.setTransform(PS, 0, 0, PS, -RM.x0 * PS, -RM.y0 * PS);        // world coordinates
  const X0 = RM.x0, X1 = RM.x0 + RM.w, Y0 = RM.y0, WB = RM.wallBase;
  // the back wall: warm mud plaster
  const g = x.createLinearGradient(0, Y0, 0, WB); g.addColorStop(0, '#9a7254'); g.addColorStop(0.5, '#c29a72'); g.addColorStop(1, '#b48c66');
  x.fillStyle = g; x.fillRect(X0, Y0, RM.w, WB - Y0);
  for (let i = 0; i < 1400; i++) K.dab(x, X0 + K.rnd(i, 11) * RM.w, Y0 + K.rnd(i, 12) * (WB - Y0), 30 + K.rnd(i, 13) * 100, 4 + K.rnd(i, 14) * 9, (K.rnd(i, 15) - 0.5) * 0.3, K.shade('#bc946c', (K.rnd(i, 16) - 0.5) * 0.22), 0.28, i, 3);
  // the lower band of the wall
  x.fillStyle = K.rgba('#7a5238', 0.55); x.fillRect(X0, -210, RM.w, WB + 210); x.fillStyle = K.rgba('#5a3a24', 0.5); x.fillRect(X0, -214, RM.w, 6);
  // the ceiling (dark palm-trunk beams and planks) above the beam line at Y = -900
  const cg0 = x.createLinearGradient(0, Y0, 0, -900); cg0.addColorStop(0, '#1e140e'); cg0.addColorStop(1, '#3a2618');
  x.fillStyle = cg0; x.fillRect(X0, Y0, RM.w, -900 - Y0);
  for (let v = -1480; v < -910; v += 46) { x.fillStyle = K.rgba('#000000', 0.25); x.fillRect(X0, v, RM.w, 4); }
  x.fillStyle = '#3e2a1c'; x.fillRect(X0, -960, RM.w, 60);
  for (let u = X0 + 30; u < X1; u += 130) { x.fillStyle = '#5a3c26'; x.beginPath(); x.roundRect(u, -908, 46, 30, 6); x.fill(); x.fillStyle = K.rgba('#000000', 0.2); x.fillRect(u + 4, -878, 40, 10); }
  // the window (arched), its frame, open shutters; the opening is cut out (the outside is drawn behind)
  const { X: wx, top: wt, sill: ws, w: ww } = WIN, r = ww / 2;
  const arch = (pad) => { x.beginPath(); x.moveTo(wx - r - pad, ws + pad); x.lineTo(wx - r - pad, wt + r); x.arc(wx, wt + r, r + pad, Math.PI, 0); x.lineTo(wx + r + pad, ws + pad); x.closePath(); };
  arch(20); x.fillStyle = '#d2ae86'; x.fill();
  arch(9); x.fillStyle = '#5a3a24'; x.fill();
  x.globalCompositeOperation = 'destination-out'; arch(0); x.fill(); x.globalCompositeOperation = 'source-over';
  x.strokeStyle = '#5a3a24'; x.lineWidth = 6; x.beginPath(); x.moveTo(wx, wt + 6); x.lineTo(wx, ws); x.moveTo(wx - r, ws - 120); x.lineTo(wx + r, ws - 120); x.stroke();
  for (const s of [-1, 1]) {
    x.fillStyle = '#6e4a2e'; x.beginPath(); x.roundRect(wx + s * (r + 24) - (s < 0 ? 56 : 0), wt + 60, 56, ws - wt - 60, 4); x.fill();
    x.strokeStyle = K.rgba('#000000', 0.25); x.lineWidth = 2; for (let k = 0; k < 10; k++) { const yy = wt + 76 + k * 24; x.beginPath(); x.moveTo(wx + s * (r + 24) - (s < 0 ? 50 : -6), yy); x.lineTo(wx + s * (r + 24) + (s < 0 ? -6 : 50), yy); x.stroke(); }
  }
  x.fillStyle = '#7a5236'; x.fillRect(wx - r - 34, ws + 8, ww + 68, 16);
  // the lamp niche (behind the place of prayer)
  const { X: nx, Y: ny } = NICHE;
  x.fillStyle = '#d2ae86'; x.beginPath(); x.roundRect(nx - 70, ny - 110, 140, 190, [70, 70, 6, 6]); x.fill();
  x.fillStyle = '#2a1a10'; x.beginPath(); x.roundRect(nx - 56, ny - 96, 112, 170, [56, 56, 2, 2]); x.fill();
  x.fillStyle = '#5a3a24'; x.fillRect(nx - 74, ny + 74, 148, 12);
  // a wall peg with a folded cloth, behind (left of) the niche
  x.fillStyle = '#5a3a24'; x.fillRect(-300, -640, 16, 10);
  x.fillStyle = '#8a3a30'; x.beginPath(); x.moveTo(-318, -632); x.lineTo(-266, -632); x.lineTo(-272, -520); x.lineTo(-312, -520); x.closePath(); x.fill();
  x.fillStyle = '#c8a050'; x.fillRect(-318, -560, 46, 6);
  // the right corner of the room (side wall in shadow)
  const cg = x.createLinearGradient(640, 0, X1, 0); cg.addColorStop(0, K.rgba('#2a1a10', 0)); cg.addColorStop(1, K.rgba('#2a1a10', 0.45));
  x.fillStyle = cg; x.fillRect(640, Y0, X1 - 640, WB - Y0);
  // the floor (beaten earth) in front of the wall
  const fg = x.createLinearGradient(0, WB, 0, RM.y0 + RM.h); fg.addColorStop(0, '#6a4a32'); fg.addColorStop(0.2, '#7e5a3e'); fg.addColorStop(1, '#5a3e2a');
  x.fillStyle = fg; x.fillRect(X0, WB, RM.w, RM.y0 + RM.h - WB);
  for (let i = 0; i < 500; i++) K.dab(x, X0 + K.rnd(i, 21) * RM.w, WB + 10 + K.rnd(i, 22) * (RM.y0 + RM.h - WB), 30 + K.rnd(i, 23) * 80, 3 + K.rnd(i, 24) * 5, 0, K.shade('#74543a', (K.rnd(i, 25) - 0.5) * 0.25), 0.35, i, 3);
  x.fillStyle = K.rgba('#2a1608', 0.35); x.fillRect(X0, WB, RM.w, 12);
  // the bed: a low wooden frame, the mattress, the pillow at the left end
  const { x0: b0, x1: b1, top: bt } = BED;
  x.fillStyle = '#5a3620'; for (const lx of [b0 + 10, b1 - 24]) x.fillRect(lx, bt + 30, 14, -bt - 30 + 6);
  x.fillStyle = '#7a4a2a'; x.fillRect(b0, bt + 26, b1 - b0, 16); x.fillStyle = '#5a3420'; x.fillRect(b0, bt + 42, b1 - b0, 5);
  x.fillStyle = '#7a4a2a'; x.fillRect(b0 - 6, bt - 70, 14, 116);
  x.fillStyle = '#e4d8c0'; x.beginPath(); x.roundRect(b0 + 4, bt, b1 - b0 - 8, 28, 9); x.fill();
  x.strokeStyle = K.rgba('#9a8a70', 0.5); x.lineWidth = 2; for (let k = 1; k < 4; k++) { x.beginPath(); x.moveTo(b0 + 6, bt + k * 7); x.lineTo(b1 - 6, bt + k * 7); x.stroke(); }
  x.fillStyle = '#f2ead8'; x.beginPath(); x.ellipse(b0 + 56, bt - 8, 48, 16, 0.05, 0, K.TAU); x.fill();
  // a clay water jar on the floor at the right
  x.fillStyle = '#9a5634'; x.beginPath(); x.ellipse(JAR.X, -44, 40, 48, 0, 0, K.TAU); x.fill(); x.fillRect(JAR.X - 16, -112, 32, 26);
  x.fillStyle = K.rgba('#ffffff', 0.12); x.beginPath(); x.ellipse(JAR.X - 14, -52, 10, 26, 0, 0, K.TAU); x.fill();
  x.fillStyle = K.rgba('#000000', 0.3); x.beginPath(); x.ellipse(JAR.X, 2, 44, 8, 0, 0, K.TAU); x.fill();
  return c;
}
// the bed seen from behind the man (H2 / I): the wall, the lamp niche, the long mattress, painted once (screen space)
function paintSide() {
  const [c, x] = K.mk(K.W + 400, K.H);
  x.translate(200, 0);
  const g = x.createLinearGradient(0, 0, 0, 1300); g.addColorStop(0, '#6e4a34'); g.addColorStop(1, '#a87e58');
  x.fillStyle = g; x.fillRect(-200, 0, K.W + 400, 1320);
  for (let i = 0; i < 1100; i++) K.dab(x, -200 + K.rnd(i, 31) * (K.W + 400), K.rnd(i, 32) * 1300, 40 + K.rnd(i, 33) * 120, 5 + K.rnd(i, 34) * 10, (K.rnd(i, 35) - 0.5) * 0.3, K.shade('#9a7050', (K.rnd(i, 36) - 0.5) * 0.25), 0.28, i, 3);
  x.fillStyle = K.rgba('#5a3a24', 0.45); x.fillRect(-200, 1040, K.W + 400, 280);
  // the lamp niche, upper left
  x.fillStyle = '#c8a27a'; x.beginPath(); x.roundRect(110, 560, 190, 260, [95, 95, 8, 8]); x.fill();
  x.fillStyle = '#2a1a10'; x.beginPath(); x.roundRect(130, 580, 150, 230, [75, 75, 3, 3]); x.fill();
  x.fillStyle = '#5a3a24'; x.fillRect(104, 818, 202, 16);
  // the mattress (front face), the wooden frame, the floor
  x.fillStyle = '#e2d6be'; x.fillRect(-200, 1300, K.W + 400, 92);
  x.strokeStyle = K.rgba('#9a8a70', 0.45); x.lineWidth = 3; for (let k = 1; k < 5; k++) { x.beginPath(); x.moveTo(-200, 1300 + k * 18); x.lineTo(K.W + 200, 1300 + k * 18); x.stroke(); }
  x.fillStyle = '#efe6d2'; x.fillRect(-200, 1296, K.W + 400, 10);
  x.fillStyle = '#6a4024'; x.fillRect(-200, 1392, K.W + 400, 60); x.fillStyle = '#4a2c18'; x.fillRect(-200, 1448, K.W + 400, 8);
  x.fillStyle = '#3a2618'; x.fillRect(-200, 1456, K.W + 400, K.H - 1456);
  for (let i = 0; i < 160; i++) K.dab(x, -200 + K.rnd(i, 41) * (K.W + 400), 1470 + K.rnd(i, 42) * 440, 40 + K.rnd(i, 43) * 90, 4 + K.rnd(i, 44) * 6, 0, K.shade('#3a2618', (K.rnd(i, 45) - 0.5) * 0.4), 0.4, i, 3);
  // his walking stick, leaning on the wall at the foot of the bed
  x.strokeStyle = '#6a4a2c'; x.lineWidth = 7; x.lineCap = 'round'; x.beginPath(); x.moveTo(40, 1298); x.lineTo(96, 880); x.stroke();
  x.beginPath(); x.arc(110, 880, 14, Math.PI, Math.PI * 1.9); x.stroke();
  // the pillow at the right (his head end)
  x.fillStyle = '#efe6d2'; x.beginPath(); x.ellipse(880, 1262, 118, 42, -0.02, 0, K.TAU); x.fill();
  x.strokeStyle = K.rgba('#000000', 0.1); x.lineWidth = 3; x.beginPath(); x.ellipse(880, 1266, 108, 34, 0, 0.2, 2.9); x.stroke();
  return c;
}

// ------------------------------------------------------------------ the man
const REST = [[-0.02, -0.5], [0.02, -0.49]];
const FOLD = [[0.055, -0.63], [0.075, -0.62]], EARS = [[0.0, -0.885], [0.05, -0.875]], KNEES = [[0.13, -0.43], [0.15, -0.43]];
const SFOLD = [[0.06, -0.3], [0.08, -0.29]], SEARS = [[0.03, -0.52], [0.07, -0.51]], SKNEE = [[0.17, -0.17], [0.19, -0.16]];
// the standing prayer: takbir up (a), held, folded (b); bow (c..d), up (e..f)
function standPrayer(t, a, c) {
  const up = pulse(t, a, a + 0.45, a + 0.9, a + 1.3), fold = io(t, a + 0.9, a + 1.3), bow = c == null ? 0 : pulse(t, c, c + 0.6, c + 1.6, c + 2.2);
  let hf = mixP(mixP(REST[0], EARS[0], up), FOLD[0], fold * (1 - up)), hn = mixP(mixP(REST[1], EARS[1], up), FOLD[1], fold * (1 - up));
  hf = mixP(hf, KNEES[0], bow); hn = mixP(hn, KNEES[1], bow);
  return K.standPose({ lean: 1.36 * bow, hands: [hf, hn], headTilt: 0.1 * (1 - bow) - 0.04 * up + 0.1 * bow + breathe(t), feet: [[-0.04, 0, 0], [0.05, 0, 0]] });
}
function sitPrayer(t, a, c) {
  const up = pulse(t, a, a + 0.4, a + 0.75, a + 1.1), fold = io(t, a + 0.75, a + 1.1), bow = pulse(t, c, c + 0.6, c + 1.2, c + 1.7);
  let hf = mixP(mixP(SKNEE[0], SEARS[0], up), SFOLD[0], fold * (1 - up)), hn = mixP(mixP(SKNEE[1], SEARS[1], up), SFOLD[1], fold * (1 - up));
  hf = mixP(hf, [0.19, -0.15], bow); hn = mixP(hn, [0.21, -0.14], bow);
  return K.sitPose({ lean: 0.04 + 0.5 * bow, hands: [hf, hn], headTilt: 0.1 + 0.1 * bow - 0.04 * up + breathe(t) });
}
// a dissolve between two poses (stand -> kneel -> sit, and back)
function poseMix(p, q, u) { return u <= 0 ? { pose: p } : u >= 1 ? { pose: q } : { pose: p, pose2: q, mix: K.smooth(u) }; }
function stateM(t) {
  const a = { X: PRAY_X, Y: 0, facing: 1, look: LOOK, on: true };
  if (t < 5.6) { a.pose = standPrayer(t, -5, null); return a; }
  if (t < 10.4) { a.on = false; return a; }
  if (t < 17.4) {
    const ws = walkState('M', t, 10, 12);
    if (t < 12.35) { a.X = ws.X; if (ws.walking) { const p = K.walkPose(ws.walking.dist, { lean: 0.04, stride: 0.56 }); p.hands = [p.hands[0], [0.08, -0.6]]; a.pose = p; } else a.pose = K.standPose({ hands: [REST[0], [0.08, -0.6]] }); a.roll = 'arm'; return a; }
    if (t < 14.4) {
      a.X = 30;
      const kneel = K.kneelPose({ lean: 0.3 + 0.2 * pulse(t, 12.8, 13.1, 13.5, 13.8), hands: [kp(t, [[12.6, [0.12, -0.2]], [12.85, [0.3, -0.08]], [13.5, [0.36, -0.07]], [13.85, [0.12, -0.2]]]), kp(t, [[12.6, [0.14, -0.2]], [12.85, [0.32, -0.07]], [13.5, [0.38, -0.06]], [13.85, [0.14, -0.19]]])], headTilt: 0.16 });
      const stand = K.standPose({ lean: 0.08, hands: REST });
      if (t < 12.8) { const m = poseMix(K.standPose({ hands: [REST[0], [0.08, -0.6]] }), kneel, io(t, 12.35, 12.75)); return { ...a, ...m, roll: t < 12.5 ? 'arm' : null }; }
      return { ...a, ...poseMix(kneel, stand, io(t, 13.9, 14.3)) };
    }
    const w2 = walkState('M', t, 14, 15); a.X = w2.X;
    if (w2.walking) { a.pose = K.walkPose(w2.walking.dist, { lean: 0.03, stride: 0.5 }); return a; }
    const brush = pulse(t, 15.4, 15.7, 15.9, 16.2);
    a.pose = K.standPose({ hands: [REST[0], mixP(REST[1], [0.07, -0.56], brush)], headTilt: 0.06 + 0.04 * io(t, 16.3, 16.9) + breathe(t), feet: [[-0.04, 0, 0], [0.05, 0, 0]] });
    return a;
  }
  if (t < 25.6) { a.pose = standPrayer(t, 17.9, 21.7); return a; }
  if (t < 30.0) { a.on = false; return a; }
  if (t < 39.4) {
    if (t < 32.75) {
      const ws = walkState('M', t, 30, 32); a.X = ws.X; a.look = t < 32.6 ? LOOK_CANE : LOOK;
      if (ws.walking) { const p = K.walkPose(ws.walking.dist, { lean: 0.12, stride: 0.42, staff: true }); p.headTilt += 0.05; a.pose = p; return a; }
      const set = io(t, 32.2, 32.55);
      a.pose = K.standPose({ lean: 0.1 - 0.06 * set, hands: [REST[0], mixP([0.15, -0.53], [-0.06, -0.52], set)], headTilt: 0.08 });
      if (t >= 32.2 && t < 32.6) { a.look = LOOK; a.caneHand = set; }
      return a;
    }
    const ws = walkState('M', t, 32.5, 33.5); a.X = ws.X;
    if (ws.walking) { a.pose = K.walkPose(ws.walking.dist, { lean: 0.08, stride: 0.4 }); return a; }
    if (t < 34.0) {
      const knee = io(t, 33.35, 33.75);
      a.pose = K.standPose({ lean: 0.04 + 0.22 * knee, hands: [REST[0], mixP(REST[1], [0.11, -0.32], knee)], headTilt: 0.06 + 0.1 * knee, feet: [[-0.04, 0, 0], [0.05, 0, 0]] });
      return a;
    }
    if (t < 35.0) {
      const u = io(t, 34.0, 34.9), st = K.standPose({ lean: 0.26, hands: [REST[0], [0.11, -0.32]], headTilt: 0.16 }), kn2 = K.kneelPose({ lean: 0.2, hands: [[0.11, -0.2], [0.13, -0.2]], headTilt: 0.14 }), si = K.sitPose({ lean: 0.04, hands: SKNEE, headTilt: 0.1 });
      return { ...a, ...(u < 0.5 ? poseMix(st, kn2, u * 2) : poseMix(kn2, si, u * 2 - 1)) };
    }
    a.pose = sitPrayer(t, 35.1, 37.0); return a;
  }
  if (t < 46.4) { a.inBed = true; return a; }
  a.on = false; return a;
}
// lying on his back in the bed (profile): a standing figure turned on its side; he tries to sit up (H1) and lies back
function bedPose(t) {
  const up = pulse(t, 43.6, 44.3, 44.8, 45.6);
  const p = K.standPose({ hands: [[0.06, -0.63], [0.08, -0.62]], headTilt: K.lerp(0.12, 0.24, up), feet: [[-0.01, 0, 0], [0.03, 0, 0]] });
  p.lean = 0.17 * up + 0.008 * Math.sin(t * 1.2);
  return p;
}

// ------------------------------------------------------------------ outside: the sky, the village
function silPalm(ctx, x, y, h, sway, col) {
  ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = Math.max(1.5, h * 0.045);
  const tx = x + sway * h * 0.12, ty = y - h;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + sway * h * 0.02, y - h * 0.5, tx, ty); ctx.stroke();
  for (let k = 0; k < 9; k++) {
    const a = -Math.PI / 2 + (k / 8 - 0.5) * 3.5 + sway * 0.08, L = h * (0.34 + 0.06 * (k % 3));
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.6 + L * 0.28;
    ctx.beginPath(); ctx.moveTo(tx, ty); ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.6, ty + Math.sin(a) * L * 0.6 - L * 0.12, ex, ey);
    ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.5, ty + Math.sin(a) * L * 0.5 + L * 0.02, tx, ty + 2); ctx.fill();
  }
  ctx.restore();
}
function minaret(ctx, x, base, s, col, winCol) {
  ctx.fillStyle = col;
  ctx.beginPath(); ctx.moveTo(x - 16 * s, base); ctx.lineTo(x - 12 * s, base - 260 * s); ctx.lineTo(x + 12 * s, base - 260 * s); ctx.lineTo(x + 16 * s, base); ctx.fill();
  ctx.fillRect(x - 22 * s, base - 268 * s, 44 * s, 9 * s); ctx.fillRect(x - 10 * s, base - 318 * s, 20 * s, 50 * s);
  ctx.beginPath(); ctx.moveTo(x - 12 * s, base - 318 * s); ctx.quadraticCurveTo(x, base - 356 * s, x + 12 * s, base - 318 * s); ctx.fill();
  if (winCol) { ctx.fillStyle = winCol; ctx.fillRect(x - 3 * s, base - 300 * s, 6 * s, 14 * s); }
}
// a mud house (flat roof, parapet), drawn per frame: x0..x0+w on ground y, height h (screen units)
function house(ctx, x0, y, w, h, P, seed, wins, lit) {
  const col = K.shade(P.house, (K.rnd(seed, 1) - 0.5) * 0.12);
  ctx.fillStyle = col; ctx.fillRect(x0, y - h, w, h);
  ctx.fillStyle = K.shade(col, -0.18); ctx.fillRect(x0 + w * 0.82, y - h, w * 0.18, h);
  ctx.fillStyle = K.shade(col, 0.06); ctx.fillRect(x0 - 3, y - h - 8, w + 6, 10);
  for (let u = x0 + 8; u < x0 + w - 12; u += 22) { ctx.beginPath(); ctx.moveTo(u, y - h - 7); ctx.lineTo(u + 7, y - h - 20); ctx.lineTo(u + 14, y - h - 7); ctx.fill(); }
  for (const [fx, fy, k] of wins) {
    const wx = x0 + fx * w, wy = y - fy * h, on = lit && k === 1;
    ctx.fillStyle = on ? K.mix('#3a2418', '#ffc070', P.win) : K.shade(col, -0.45);
    ctx.beginPath(); ctx.roundRect(wx - 9, wy - 14, 18, 26, [9, 9, 1, 1]); ctx.fill();
  }
}
const VROW = [ // world X, width, height, windows [fx, fy, lit]
  [-1500, 300, 220, [[0.3, 0.6, 0], [0.7, 0.6, 1]]], [-1180, 260, 300, [[0.5, 0.7, 0]]], [-900, 340, 240, [[0.25, 0.55, 1], [0.7, 0.55, 0]]],
  [-520, 280, 270, [[0.5, 0.6, 0]]], [-200, 400, 330, [[0.62, 0.62, 1], [0.25, 0.3, 0]]], [240, 300, 250, [[0.4, 0.6, 0]]], [580, 340, 290, [[0.3, 0.62, 0], [0.72, 0.62, 1]]],
  [960, 260, 230, [[0.5, 0.6, 0]]], [1260, 320, 270, [[0.4, 0.6, 1]]], [1620, 300, 240, [[0.5, 0.6, 0]]],
];
const HERO = 4;   // the man's house (its window at fx 0.62 is his)
function exterior(ctx, t, cam) {
  const P = xtod(t), hz = cam.hy + (-60 - cam.y) * cam.z;
  const g = ctx.createLinearGradient(0, Math.min(0, hz - 1500), 0, hz);
  g.addColorStop(0, P.top); g.addColorStop(0.55, P.mid); g.addColorStop(0.88, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, K.W, hz + 2);
  if (P.star > 0.01) K.stars(ctx, t, { n: 180, y0: 0, y1: hz - 80, a: P.star, seed: 19, ox: -cam.x * 0.02 });
  if (P.moon > 0.01) K.moon(ctx, 820 - cam.x * 0.02, Math.max(160, hz - 900), 26, P.moon, { phase: 0.22, side: 1, darkCol: K.mix(P.top, P.mid, 0.4) });
  if (P.sun > 0.01) K.sun(ctx, 240 - cam.x * 0.03, hz - 120 - 60 * K.prog(t, 58.6, 68), 40, P.sun, { col: '#fff2d6', halo: '#ffb070' });
  // far hills, the town beyond with its minaret (p = 0.3)
  const zp = 1 + (cam.z - 1) * 0.15;
  ctx.fillStyle = P.far; ctx.beginPath(); ctx.moveTo(0, hz + 4);
  for (let sx = 0; sx <= K.W + 10; sx += 10) { const X = (sx - cam.cx) / zp + cam.x * 0.15; ctx.lineTo(sx, hz - (30 + 70 * K.fbm1(X / 700, 3, 3)) * zp); }
  ctx.lineTo(K.W, hz + 4); ctx.closePath(); ctx.fill();
  const zf = 1 + (cam.z - 1) * 0.3, fcol = K.mix(P.far, P.houseD, 0.45);
  for (let i = 0; i < 24; i++) {
    const X = -1600 + i * 140 + K.rr(i, 3, -30, 30), sx = cam.cx + (X - cam.x * 0.3) * zf, w = K.rr(i, 4, 70, 130) * zf, h = K.rr(i, 5, 40, 90) * zf, base = hz + 10 * zf;
    if (sx + w < -50 || sx > K.W + 50) continue;
    ctx.fillStyle = fcol; ctx.fillRect(sx, base - h, w, h + 2);
    if (K.rnd(i, 6) < 0.3) silPalm(ctx, sx + w, base, K.rr(i, 7, 90, 140) * zf, 0.3 * Math.sin(t * 0.6 + i), fcol);
    if (P.win > 0.2 && K.rnd(i, 8) < 0.3) { ctx.fillStyle = K.rgba('#ffc070', 0.8 * P.win); ctx.fillRect(sx + w * 0.4, base - h * 0.6, 4 * zf, 6 * zf); }
  }
  minaret(ctx, cam.cx + (520 - cam.x * 0.3) * zf, hz + 10 * zf, zf * 0.8, fcol, P.win > 0.2 ? K.rgba('#ffc070', 0.8 * P.win) : null);
  K.haze(ctx, hz - 10, 70 * zf, P.low, 0.35);
  // the ground of the lane, palms and the row of houses (p = 1)
  const [, gy] = S(cam, 0, 0);
  const gg = ctx.createLinearGradient(0, hz, 0, K.H); gg.addColorStop(0, K.shade(P.ground, 0.06)); gg.addColorStop(1, K.shade(P.ground, -0.3));
  ctx.fillStyle = gg; ctx.fillRect(0, hz, K.W, K.H - hz);
  for (const [X, h] of [[-1340, 520], [-700, 600], [470, 560], [1130, 520], [1500, 600]]) { const [px, py, z] = S(cam, X, -6); silPalm(ctx, px, py, h * z, 0.4 * Math.sin(t * 0.7 + X), P.palm); }
  for (const [i, [X, w, h, wins]] of VROW.entries()) {
    const [x0, y, z] = S(cam, X, 0);
    if (x0 > K.W + 50 || x0 + w * z < -50) continue;
    ctx.save(); ctx.translate(x0, y); ctx.scale(z, z);
    house(ctx, 0, 0, w, h, P, i * 7 + 3, wins, true);
    if (i === HERO) { ctx.fillStyle = '#5a3a24'; ctx.beginPath(); ctx.roundRect(w * 0.18, -150, 70, 150, [35, 35, 0, 0]); ctx.fill(); }
    ctx.restore();
  }
  // window glows (the man's window brightest)
  if (P.win > 0.02) for (const [i, [X, w, h, wins]] of VROW.entries()) for (const [fx, fy, k] of wins) {
    if (!k) continue;
    const [wx, wy, z] = S(cam, X + fx * w, -fy * h), hero = i === HERO, fl = 0.9 + 0.1 * Math.sin(t * 7 + i);
    K.glow(ctx, wx, wy, (hero ? 120 : 70) * z, '#ffb45a', (hero ? 0.75 : 0.4) * P.win * fl);
  }
  const ao = ctx.createLinearGradient(0, gy - 10, 0, gy + 30 * cam.z); ao.addColorStop(0, K.rgba('#1a1020', 0.35)); ao.addColorStop(1, K.rgba('#1a1020', 0));
  ctx.fillStyle = ao; ctx.fillRect(0, gy - 10, K.W, 40 * cam.z);
  // the lane: a worn pale band, pebbles, a water jar by his door
  const z = cam.z, [, ly0] = S(cam, 0, 30), [, ly1] = S(cam, 0, 150);
  ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = K.shade(P.ground, 0.18); ctx.fillRect(0, ly0, K.W, ly1 - ly0); ctx.restore();
  const Xa = cam.x - cam.cx / z - 100, Xb = cam.x + (K.W - cam.cx) / z + 100;
  for (let i = Math.floor(Xa / 40); i < Xb / 40; i++) {
    const [px, py] = S(cam, i * 40 + K.rr(i, 61, 0, 34), 10 + Math.pow(K.rnd(i, 62), 1.2) * 330), r = (3 + 5 * K.rnd(i, 63)) * z;
    ctx.fillStyle = K.rgba(K.rnd(i, 64) < 0.5 ? K.shade(P.ground, -0.35) : K.shade(P.ground, 0.25), 0.5); ctx.beginPath(); ctx.ellipse(px, py, r * 1.6, r * 0.7, 0, 0, K.TAU); ctx.fill();
  }
  { const [jx, jy] = S(cam, VROW[HERO][0] + 0.18 * VROW[HERO][1] + 110, 6); ctx.fillStyle = K.shade(P.houseD, -0.1); ctx.beginPath(); ctx.ellipse(jx, jy - 26 * z, 20 * z, 26 * z, 0, 0, K.TAU); ctx.fill(); ctx.fillRect(jx - 8 * z, jy - 60 * z, 16 * z, 12 * z); }
  // a low mud wall and a palm close to us, at the bottom of the frame
  const [, wy] = S(cam, 0, 300);
  if (wy < K.H + 10) {
    const wcol = K.shade(P.houseD, -0.15);
    for (const [x0, x1] of [[-2400, -260], [260, 2400]]) {
      const [ax] = S(cam, x0, 300), [bx] = S(cam, x1, 300); if (bx < 0 || ax > K.W) continue;
      ctx.fillStyle = wcol; ctx.beginPath(); ctx.moveTo(ax, wy + 400); ctx.lineTo(ax, wy - 70 * z);
      for (let X = x0; X <= x1; X += 40) { const [sx] = S(cam, X, 300); ctx.lineTo(sx, wy - (70 + 6 * Math.sin(X * 0.05) + 4 * K.rnd(X, 65)) * z); }
      ctx.lineTo(bx, wy + 400); ctx.closePath(); ctx.fill();
      ctx.fillStyle = K.rgba('#ffe0b0', 0.12 + 0.2 * P.gold); ctx.fillRect(ax, wy - 74 * z, bx - ax, 5 * z);
    }
    const [px, py] = S(cam, 360, 300); silPalm(ctx, px, py - 40 * z, 820 * z, 0.3 * Math.sin(t * 0.6), K.shade(P.palm, -0.2));
  }
  if (P.gold > 0.01) { K.glow(ctx, 240 - cam.x * 0.03, hz - 140, 900, '#ffcf96', 0.22 * P.gold, 'lighter', 0.7); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = 0.25 * P.gold; ctx.fillStyle = '#ffd8b0'; ctx.fillRect(0, 0, K.W, K.H); ctx.restore(); }
}
// the view through the window: sky by the time of day, rooftops and a minaret beyond, stars or rain
function windowView(ctx, cam, t, P) {
  const r = WIN.w / 2, [ax, ay, z] = S(cam, WIN.X - r, WIN.top), [bx, by] = S(cam, WIN.X + r, WIN.sill);
  if (bx < -20 || ax > K.W + 20) return;
  ctx.save(); ctx.beginPath(); ctx.rect(ax - 2, ay - 2, bx - ax + 4, by - ay + 4); ctx.clip();
  const g = ctx.createLinearGradient(0, ay, 0, by); g.addColorStop(0, P.top); g.addColorStop(1, P.low); ctx.fillStyle = g; ctx.fillRect(ax, ay, bx - ax, by - ay);
  if (P.star > 0.01) { ctx.fillStyle = '#fff6e2'; for (let i = 0; i < 18; i++) { ctx.globalAlpha = P.star * (0.5 + 0.5 * Math.sin(t * 2 + i * 1.7)); ctx.beginPath(); ctx.arc(ax + K.rnd(i, 51) * (bx - ax), ay + K.rnd(i, 52) * (by - ay) * 0.6, 1.6 * z, 0, K.TAU); ctx.fill(); } ctx.globalAlpha = 1; }
  if (P.moon > 0.01) K.moon(ctx, ax + (bx - ax) * 0.68, ay + (by - ay) * 0.28, 12 * z, P.moon, { phase: 0.22, side: 1, darkCol: P.top });
  // the time-lapse: the sun crossing the window by day
  if (P.sun > 0.01 && t >= 25.6 && t < 30) { const u = ((t - 25.6) / 2.3) % 1; K.sun(ctx, K.lerp(ax - 20, bx + 20, u), ay + (by - ay) * (0.5 - 0.35 * Math.sin(Math.PI * u)), 14 * z, P.sun); }
  // rooftops and a minaret beyond (slight parallax)
  const off = -cam.x * 0.08 * z, base = by - 10 * z;
  ctx.fillStyle = K.mix(P.hill, '#000000', 0.15);
  for (let i = 0; i < 6; i++) { const hx = ax + off + (i / 5) * (bx - ax) * 1.2 - 30 * z, hw = (40 + 20 * K.rnd(i, 53)) * z, hh = (30 + 40 * K.rnd(i, 54)) * z; ctx.fillRect(hx, base - hh, hw, hh + 20 * z); }
  minaret(ctx, ax + off + (bx - ax) * 0.3, base, 0.3 * z, K.mix(P.hill, '#000000', 0.15), null);
  // rain on the glass at night
  if (t >= 39.4 && t < 53.4) {
    ctx.strokeStyle = K.rgba('#b8c8ff', 0.45); ctx.lineWidth = 1.5 * z;
    for (let i = 0; i < 40; i++) { const ph = (t * 1.6 + K.rnd(i, 55)) % 1, px = ax + K.rnd(i, 56) * (bx - ax), py = K.lerp(ay - 20, by, ph); ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - 3 * z, py + 22 * z); ctx.stroke(); }
  }
  ctx.restore();
}

// ------------------------------------------------------------------ inside the room
function rugDraw(ctx, cam, t, u) {
  // the prayer rug on the floor, unrolled towards the qibla (right); its arch points that way
  const L = RUG.len * u, x0 = RUG.x0, [ax, ay, z] = S(cam, x0, -22), [bx, by] = S(cam, x0 + L, 34);
  if (L > 2) {
    ctx.fillStyle = '#7a2a28'; ctx.beginPath(); ctx.moveTo(ax + 6 * z, ay); ctx.lineTo(bx - 6 * z, ay); ctx.lineTo(bx + 4 * z, by); ctx.lineTo(ax - 4 * z, by); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.clip();
    ctx.strokeStyle = '#d8b46a'; ctx.lineWidth = 3 * z; ctx.strokeRect(ax + 6 * z, ay + 6 * z, (bx - ax) - 12 * z, (by - ay) - 12 * z);
    ctx.fillStyle = '#2f4f6a'; ctx.fillRect(ax + 12 * z, ay + 12 * z, Math.max(0, bx - ax - 24 * z), Math.max(0, by - ay - 24 * z));
    const [mx] = S(cam, x0 + RUG.len - 70, 0), my = (ay + by) / 2, mh = (by - ay) * 0.32;
    if (mx < bx) {
      ctx.fillStyle = '#7a2a28'; ctx.beginPath(); ctx.moveTo(mx - 120 * z, my - mh); ctx.lineTo(mx, my - mh); ctx.quadraticCurveTo(mx + 40 * z, my, mx, my + mh); ctx.lineTo(mx - 120 * z, my + mh); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#d8b46a'; ctx.lineWidth = 2 * z; ctx.stroke();
    }
    ctx.fillStyle = '#e6d6b0'; for (let k = 0; k < 8; k++) { const px = K.lerp(ax + 30 * z, bx - 30 * z, k / 7); ctx.beginPath(); ctx.arc(px, my, 2.4 * z, 0, K.TAU); ctx.fill(); }
    ctx.restore();
    ctx.strokeStyle = '#e6d6b0'; ctx.lineWidth = 1.5 * z; for (let k = 0; k < 6; k++) { const yy = K.lerp(ay + 3 * z, by - 3 * z, k / 5); ctx.beginPath(); ctx.moveTo(ax - 2 * z, yy); ctx.lineTo(ax - 10 * z, yy + 1 * z); ctx.stroke(); }
  }
  if (u < 1) {   // the roll still to unroll
    const r = (8 + 14 * (1 - u)) * z, [rx] = S(cam, x0 + L, 0);
    ctx.fillStyle = '#6a2422'; ctx.beginPath(); ctx.roundRect(rx - r, ay - r * 0.6, 2 * r, by - ay + r * 0.9, r); ctx.fill();
    ctx.fillStyle = '#d8b46a'; ctx.beginPath(); ctx.ellipse(rx, ay - r * 0.1, r * 0.8, r * 0.45, 0, 0, K.TAU); ctx.fill();
  }
}
function rugU(t) { if (t < 5.6) return 1; if (t < 12.5) return -1; return io(t, 12.85, 13.75); }
function caneProp(ctx, cam, t) {
  const show = (t >= 28.4 && t < 30.0) || t >= 32.6;
  if (!show || t >= 46.4) return;
  const a = t < 30 ? io(t, 28.4, 28.9) : 1;
  const [bx, by, z] = S(cam, CANE_AT.X, -34), [tx, ty] = S(cam, CANE_AT.X + 30, -420);
  ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = '#6a4a2c'; ctx.lineWidth = 0.016 * MH * z; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(tx, ty); ctx.stroke();
  ctx.beginPath(); ctx.arc(tx + 10 * z, ty, 10 * z, Math.PI, Math.PI * 1.9); ctx.stroke(); ctx.restore();
}
function blanket(ctx, cam, x0, x1, base, hgt, col, stripe) {
  const pts = [];
  for (let i = 0; i <= 26; i++) { const v = i / 26, X = K.lerp(x0, x1, v), edge = K.smooth(K.clamp(v / 0.08)) * K.smooth(K.clamp((1 - v) / 0.05)); pts.push(S(cam, X, base - hgt(v) * edge)); }
  const [bxL, byL] = S(cam, x0 - 4, BED.top + 26), [bxR, byR] = S(cam, x1 + 4, BED.top + 30);
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(bxL, byL); pts.forEach((p) => ctx.lineTo(p[0], p[1])); ctx.lineTo(bxR, byR); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = stripe; ctx.lineWidth = 2.5 * cam.z;
  for (let k = 1; k <= 3; k++) { ctx.beginPath(); pts.forEach((p, i) => { const y = Math.min(p[1] + k * 8 * cam.z, byL); i ? ctx.lineTo(p[0], y) : ctx.moveTo(p[0], y); }); ctx.stroke(); }
}
function bedLife(ctx, cam, t, light) {
  const s = MH * cam.z;
  if (t >= 39.4 && t < 46.4) {
    const hipX = -505, [hx, hy] = S(cam, hipX, BED.top - 0.075 * MH);
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(-Math.PI / 2);
    K.figure(ctx, 0, 0.5 * s, s, 1, bedPose(t), LOOK, light, { shadow: false });
    ctx.restore();
    blanket(ctx, cam, hipX - 0.05 * MH, BED.x1 - 6, BED.top + 4, (v) => MH * (0.07 + 0.02 * Math.sin(Math.PI * v) + 0.02 * Math.exp(-(((v - 0.9) / 0.07) ** 2))), '#2f5d86', '#4f86b0');
  } else blanket(ctx, cam, BED.x1 - 150, BED.x1 - 6, BED.top + 2, (v) => MH * 0.035 * Math.sin(Math.PI * v) ** 0.5, '#2f5d86', '#4f86b0');
}
function lampDraw(ctx, cam, t, P) {
  const [lx, ly, z] = S(cam, NICHE.X, NICHE.Y + 60), fl = 0.9 + 0.06 * Math.sin(t * 9) + 0.04 * Math.sin(t * 15 + 1);
  ctx.fillStyle = '#a8643a'; ctx.beginPath(); ctx.ellipse(lx, ly + 6 * z, 26 * z, 10 * z, 0, 0, K.TAU); ctx.fill();
  ctx.beginPath(); ctx.moveTo(lx + 18 * z, ly + 2 * z); ctx.lineTo(lx + 36 * z, ly - 4 * z); ctx.lineTo(lx + 22 * z, ly + 10 * z); ctx.fill();
  if (P.lamp > 0.02) { ctx.save(); ctx.globalAlpha = P.lamp; ctx.fillStyle = '#fff0b8'; ctx.beginPath(); ctx.ellipse(lx + 34 * z, ly - 16 * z + Math.sin(t * 11) * 1.2 * z, 5 * z, 13 * z * fl, Math.sin(t * 7) * 0.1, 0, K.TAU); ctx.fill(); ctx.restore(); }
  return [lx + 34 * z, ly - 16 * z, fl];
}
function drawMan(ctx, cam, a, light) {
  const [sx, sy, z] = S(cam, a.X, a.Y), s = MH * z;
  if (a.pose2) {
    K.figure(ctx, sx, sy, s, a.facing, a.pose, a.look, light, { shadowA: 0.4 * (1 - a.mix), alpha: 1 - a.mix });
    K.figure(ctx, sx, sy, s, a.facing, a.pose2, a.look, light, { shadowA: 0.4 * a.mix, alpha: a.mix });
    a.pose = a.mix > 0.5 ? a.pose2 : a.pose;
  } else K.figure(ctx, sx, sy, s, a.facing, a.pose, a.look, light, { shadowA: 0.4 });
  const H = a.pose._hands; if (!H) return;
  const hn = [sx + a.facing * H[1][0] * s, sy + H[1][1] * s];
  if (a.roll === 'arm') {   // the rolled rug under his arm
    ctx.save(); ctx.translate(hn[0] - 0.02 * s, hn[1] - 0.04 * s); ctx.rotate(-0.12);
    ctx.fillStyle = '#6a2422'; ctx.beginPath(); ctx.roundRect(-0.24 * s, -0.035 * s, 0.4 * s, 0.07 * s, 0.035 * s); ctx.fill();
    ctx.fillStyle = '#d8b46a'; ctx.beginPath(); ctx.ellipse(0.16 * s, 0, 0.018 * s, 0.035 * s, 0, 0, K.TAU); ctx.fill(); ctx.restore();
  }
  if (a.caneHand != null) {   // the stick moving to the wall
    const [tx, ty] = S(cam, CANE_AT.X + 30, -420), [bx, by] = S(cam, CANE_AT.X, -34);
    ctx.save(); ctx.strokeStyle = '#6a4a2c'; ctx.lineWidth = 0.016 * s; ctx.lineCap = 'round';
    const top = mixP([hn[0], hn[1] - 0.06 * s], [tx, ty], a.caneHand), bot = mixP([hn[0] + 0.08 * s, sy], [bx, by], a.caneHand);
    ctx.beginPath(); ctx.moveTo(bot[0], bot[1]); ctx.lineTo(top[0], top[1]); ctx.stroke(); ctx.restore();
  }
}
function soft(dst, q, fn) {
  LOX.setTransform(1, 0, 0, 1, 0, 0); LOX.globalAlpha = 1; LOX.globalCompositeOperation = 'source-over'; LOX.clearRect(0, 0, LO.width, LO.height);
  LOX.setTransform(q, 0, 0, q, 0, 0); fn(LOX); LOX.setTransform(1, 0, 0, 1, 0, 0);
  dst.save(); dst.imageSmoothingEnabled = true; dst.imageSmoothingQuality = 'high'; dst.drawImage(LO, 0, 0, K.W * q, K.H * q, 0, 0, K.W, K.H); dst.restore();
}
function room(ctx, t, cam) {
  const P = rtod(t);
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, K.W, K.H);
  windowView(ctx, cam, t, P);
  const [rx, ry, z] = S(cam, RM.x0, RM.y0);
  ctx.save(); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(ROOM, rx, ry, RM.w * z, RM.h * z); ctx.restore();
  // the window's light on the floor and the wall (by day: a warm patch that slides with the sun)
  if (P.beam > 0.01) {
    const slide = t >= 25.6 && t < 30 ? (((t - 25.6) / 2.3) % 1) : t < 25.6 ? 0.2 : t >= 53 ? 0.1 : 0.75;
    const [w0x, w0y] = S(cam, WIN.X - WIN.w / 2, WIN.top + 40), [w1x, w1y] = S(cam, WIN.X + WIN.w / 2, WIN.sill);
    const dx = (K.lerp(-260, 520, slide)) * z, drop = (RM.wallBase - WIN.sill + 200) * z;
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.16 * P.beam;
    const g = ctx.createLinearGradient(0, w1y, 0, w1y + drop); g.addColorStop(0, K.rgba(P.beamCol, 0.9)); g.addColorStop(1, K.rgba(P.beamCol, 0.2));
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(w0x, w1y); ctx.lineTo(w1x, w1y); ctx.lineTo(w1x + dx, w1y + drop); ctx.lineTo(w0x + dx, w1y + drop); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  const ru = rugU(t); if (ru >= 0) rugDraw(ctx, cam, t, ru);
  caneProp(ctx, cam, t);
  const [lfx, lfy, fl] = lampDraw(ctx, cam, t, P);
  const light = { dir: -1, rim: K.mix('#9fb0ff', '#ffc070', Math.max(P.lamp * 0.8, P.beam)), rimA: 0.55, rimW: 0.012, key: K.mix('#b8c4ff', '#ffdca0', Math.max(P.lamp, P.beam)), keyA: 0.12 + 0.1 * P.lamp, amb: '#1a1430', ambA: 0.1 };
  bedLife(ctx, cam, t, light);
  const M = stateM(t);
  if (M.on && !M.inBed) drawMan(ctx, cam, M, light);
  // the light of the time of day over the room, then the lamp
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.ambA; ctx.fillStyle = P.amb; ctx.fillRect(0, 0, K.W, K.H); ctx.restore();
  if (P.lamp > 0.02) {
    K.glow(ctx, lfx, lfy, 900 * z, '#ffb460', 0.26 * P.lamp * fl);
    K.glow(ctx, lfx, lfy, 120 * z, '#fff0c0', 0.65 * P.lamp * fl);
  }
  if (P.beam > 0.05) { const [wx, wy] = S(cam, WIN.X, (WIN.top + WIN.sill) / 2); K.glow(ctx, wx, wy, 300 * z, P.beamCol, 0.22 * P.beam); }
  K.motes(ctx, t, { n: 26, y0: 300, y1: 1600, col: '#ffe8c0', a: 0.16 * Math.max(P.beam, P.lamp * 0.5), r: [1, 2.6], rise: 5, seed: 13, sway: 40 });
}

// ------------------------------------------------------------------ H2 / I: on his right side, seen from behind
function sideShot(ctx, t, cam) {
  const P = rtod(t), z = cam.z, piv = [560, 1180];
  ctx.save(); ctx.translate(piv[0] + cam.x, piv[1] + (cam.dy || 0)); ctx.scale(z, z); ctx.translate(-piv[0], -piv[1]);
  ctx.drawImage(SIDEBG, -200, 0);
  const fl = 0.9 + 0.06 * Math.sin(t * 9) + 0.04 * Math.sin(t * 15 + 1);
  // the lamp in its niche
  ctx.fillStyle = '#a8643a'; ctx.beginPath(); ctx.ellipse(205, 796, 30, 12, 0, 0, K.TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(226, 792); ctx.lineTo(248, 784); ctx.lineTo(230, 800); ctx.fill();
  ctx.fillStyle = '#fff0b8'; ctx.globalAlpha = P.lamp; ctx.beginPath(); ctx.ellipse(246, 770 + Math.sin(t * 11) * 1.5, 6, 15 * fl, Math.sin(t * 7) * 0.1, 0, K.TAU); ctx.fill(); ctx.globalAlpha = 1;
  sideMan(ctx, t, P);
  // by the pillow: a low stool with his cup and a jug of water (in front of the bed)
  ctx.fillStyle = '#5a3820'; ctx.fillRect(940, 1372, 150, 18); ctx.fillRect(952, 1390, 14, 80); ctx.fillRect(1064, 1390, 14, 80);
  ctx.fillStyle = '#9a5634'; ctx.beginPath(); ctx.ellipse(1050, 1336, 26, 34, 0, 0, K.TAU); ctx.fill(); ctx.fillRect(1040, 1290, 20, 18);
  ctx.fillStyle = '#d8c8a8'; ctx.beginPath(); ctx.moveTo(974, 1344); ctx.lineTo(1002, 1344); ctx.lineTo(998, 1372); ctx.lineTo(978, 1372); ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.ambA; ctx.fillStyle = P.amb; ctx.fillRect(0, 0, K.W, K.H); ctx.restore();
  const sx = (q) => (q - piv[0]) * z + piv[0] + cam.x, sy = (q) => (q - piv[1]) * z + piv[1] + (cam.dy || 0);
  if (P.lamp > 0.02) { K.glow(ctx, sx(246), sy(770), 1000 * z, '#ffb460', 0.3 * P.lamp * fl); K.glow(ctx, sx(246), sy(770), 110 * z, '#fff0c0', 0.7 * P.lamp * fl); K.glow(ctx, sx(560), sy(1120), 520 * z, '#ffa860', 0.12 * P.lamp * fl, 'lighter', 0.5); }
  // dawn: a warm patch of light comes down the wall and over him (the window is behind us, to the left)
  const dawn = io(t, 53.6, 57.5);
  if (dawn > 0.01) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.32 * dawn;
    const yy = sy(K.lerp(380, 900, dawn)), g = ctx.createLinearGradient(0, yy - 300, 0, yy + 700);
    g.addColorStop(0, 'rgba(255,200,140,0)'); g.addColorStop(0.35, 'rgba(255,196,130,0.9)'); g.addColorStop(1, 'rgba(255,190,120,0.25)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-100, yy - 300); ctx.lineTo(560, yy - 380); ctx.lineTo(1180, yy + 600); ctx.lineTo(80, yy + 760); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  K.motes(ctx, t, { n: 24, y0: 300, y1: 1400, col: '#ffe8c0', a: 0.12 + 0.2 * dawn, r: [1, 2.6], rise: 5, seed: 17, sway: 40 });
}
// lying on his right side, his back to us, his face towards the qibla (the wall): shoulder up, the upper arm along his
// side, the waist, the hip, the legs bent under the blanket; the back of his head on the pillow, covered by the turban
function sideMan(ctx, t, P) {
  const br = Math.sin(t * 1.3) * 3, nod = Math.max(0.45 * pulse(t, 48.4, 48.8, 49.0, 49.4), pulse(t, 50.3, 50.8, 51.0, 51.5));
  const robe = LOOK.robe, robeD = K.shade(robe, -0.32), rim = '#ffcc88', rimA = 0.6 * Math.max(P.lamp, 0.45);
  const top = () => { ctx.moveTo(808, 1206); ctx.bezierCurveTo(790, 1170, 756, 1098 - br, 704, 1086 - br); ctx.bezierCurveTo(646, 1074 - br, 560, 1124 - br * 0.6, 470, 1152 - br * 0.3); ctx.bezierCurveTo(420, 1164, 380, 1100, 330, 1098); };
  const body = () => { ctx.beginPath(); ctx.moveTo(846, 1300); ctx.lineTo(842, 1236); ctx.lineTo(808, 1206); top(); ctx.bezierCurveTo(260, 1098, 200, 1160, 150, 1196); ctx.lineTo(120, 1300); ctx.closePath(); };
  body(); const g = ctx.createLinearGradient(0, 1050, 0, 1300); g.addColorStop(0, K.shade(robe, 0.12)); g.addColorStop(0.55, robe); g.addColorStop(1, robeD); ctx.fillStyle = g; ctx.fill();
  ctx.save(); body(); ctx.clip();
  // the spine's soft shadow and the robe's folds
  ctx.strokeStyle = K.rgba(K.shade(robe, -0.45), 0.35); ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(760, 1150); ctx.bezierCurveTo(660, 1160, 560, 1200, 460, 1210); ctx.stroke();
  ctx.strokeStyle = K.rgba(K.shade(robe, -0.45), 0.45); ctx.lineWidth = 4; for (const [x0, y0] of [[520, 1170], [600, 1150], [420, 1150]]) { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(x0 - 20, y0 + 70, x0 + 4, 1300); ctx.stroke(); }
  ctx.restore();
  // the upper arm lying along his side (the hands are on his chest, in front, out of sight)
  const arm = () => { ctx.beginPath(); ctx.moveTo(738, 1094 - br); ctx.bezierCurveTo(702, 1078 - br, 642, 1108 - br, 602, 1158); ctx.bezierCurveTo(582, 1188, 586, 1218, 614, 1226); ctx.bezierCurveTo(652, 1218, 692, 1176, 738, 1140 - br * 0.5); ctx.bezierCurveTo(758, 1120, 758, 1100 - br, 738, 1094 - br); ctx.closePath(); };
  ctx.save(); ctx.translate(0, 8); arm(); ctx.fillStyle = K.rgba('#0a0c1c', 0.25); ctx.fill(); ctx.restore();
  arm(); const ga = ctx.createLinearGradient(0, 1060, 0, 1222); ga.addColorStop(0, K.shade(robe, 0.16)); ga.addColorStop(1, K.shade(robe, -0.12)); ctx.fillStyle = ga; ctx.fill();
  ctx.strokeStyle = K.rgba(K.shade(robe, -0.4), 0.5); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(700, 1110); ctx.quadraticCurveTo(650, 1150, 630, 1200); ctx.stroke();
  ctx.save(); ctx.strokeStyle = K.rgba(rim, rimA); ctx.lineWidth = 4; ctx.beginPath(); top(); ctx.stroke(); ctx.restore();
  // the blanket over his bent legs
  const bl = () => { ctx.beginPath(); ctx.moveTo(-60, 1392); ctx.lineTo(-60, 1262); ctx.bezierCurveTo(10, 1258, 70, 1226, 130, 1182); ctx.bezierCurveTo(190, 1138, 230, 1104, 300, 1088); ctx.bezierCurveTo(360, 1078, 410, 1100, 432, 1140); ctx.bezierCurveTo(446, 1190, 452, 1270, 470, 1392); ctx.closePath(); };
  bl(); ctx.fillStyle = '#2f5d86'; ctx.fill();
  ctx.save(); bl(); ctx.clip(); ctx.strokeStyle = '#4f86b0'; ctx.lineWidth = 6; for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.moveTo(-60, 1280 + k * 24); ctx.bezierCurveTo(100, 1250 + k * 24, 250, 1130 + k * 30, 470, 1160 + k * 30); ctx.stroke(); }
  ctx.fillStyle = K.rgba('#0a1020', 0.25); ctx.fillRect(-60, 1300, 540, 92); ctx.restore();
  ctx.strokeStyle = K.rgba(rim, rimA * 0.6); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-60, 1262); ctx.bezierCurveTo(10, 1258, 70, 1226, 130, 1182); ctx.bezierCurveTo(190, 1138, 230, 1104, 300, 1088); ctx.bezierCurveTo(360, 1078, 410, 1100, 432, 1140); ctx.stroke();
  // the neck, and the back of the head on the pillow: the turban covers it; only the nape and the edge of the beard show
  const hx = 872 - 9 * nod, hy = 1192 + 7 * nod, rot = -0.1 - 0.18 * nod;
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(rot);
  ctx.fillStyle = K.shade(LOOK.skin, -0.12); ctx.beginPath(); ctx.ellipse(-54, 14, 30, 34, 0.2, 0, K.TAU); ctx.fill();       // the nape
  ctx.fillStyle = LOOK.skin; ctx.beginPath(); ctx.ellipse(0, 0, 70, 58, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.shade(LOOK.beard, -0.05); ctx.beginPath(); ctx.ellipse(-30, 48, 34, 13, 0.3, 0, K.TAU); ctx.fill();         // the edge of the beard
  const gt = ctx.createLinearGradient(0, -64, 0, 60); gt.addColorStop(0, '#fffaf0'); gt.addColorStop(1, K.shade(LOOK.wrap, -0.16));
  ctx.fillStyle = gt; ctx.beginPath(); ctx.moveTo(-40, 52); ctx.bezierCurveTo(-58, 10, -40, -56, 10, -64); ctx.bezierCurveTo(60, -66, 86, -20, 78, 18); ctx.bezierCurveTo(72, 46, 40, 60, 10, 58); ctx.bezierCurveTo(-10, 56, -26, 58, -40, 52); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#5a4a3a', 0.22); ctx.lineWidth = 3.5;
  for (const k of [0, 1, 2, 3]) { ctx.beginPath(); ctx.moveTo(-36 + k * 10, 46 - k * 4); ctx.bezierCurveTo(-30 + k * 12, -10, 20 + k * 6, -50 + k * 8, 66 - k * 4, -30 + k * 10); ctx.stroke(); }
  ctx.strokeStyle = K.rgba(rim, rimA); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-50, 20); ctx.bezierCurveTo(-48, -20, -30, -56, 10, -64); ctx.bezierCurveTo(40, -66, 62, -50, 72, -30); ctx.stroke();
  ctx.restore();
  // the collar of the robe joins the nape; the front lip of the pillow over the bottom of the head
  ctx.fillStyle = '#efe6d2'; ctx.beginPath(); ctx.moveTo(800, 1300); ctx.bezierCurveTo(820, 1262, 900, 1250, 990, 1262); ctx.bezierCurveTo(1004, 1280, 1000, 1298, 990, 1300); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#000000', 0.08); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(812, 1290); ctx.bezierCurveTo(840, 1268, 900, 1262, 980, 1270); ctx.stroke();
}

// ------------------------------------------------------------------ draw
function renderShot(ctx, t, i) {
  const sh = SHOTS[i], cam = sh.cam(t);
  if (sh.kind === 'ext') exterior(ctx, t, cam);
  else if (sh.kind === 'side') sideShot(ctx, t, cam);
  else room(ctx, t, cam);
}
function draw(ctx, t) {
  const i = shotAt(t), sh = SHOTS[i];
  renderShot(ctx, t, i);
  if (sh.fade && i > 0 && t < sh.a + sh.fade) {
    if (FZ_KEY !== i - 1) {
      const tf = sh.a - 1 / 60;
      FZX.setTransform(1, 0, 0, 1, 0, 0); FZX.globalAlpha = 1; FZX.globalCompositeOperation = 'source-over';
      FZX.fillStyle = '#000'; FZX.fillRect(0, 0, K.W, K.H);
      renderShot(FZX, tf, i - 1); FZ_KEY = i - 1;
    }
    ctx.save(); ctx.globalAlpha = 1 - K.ease.inOutSine(K.prog(t, sh.a, sh.a + sh.fade)); ctx.drawImage(FZ, 0, 0); ctx.restore();
  }
}
// captions: the hadith's words, read by the narrator, at a fixed place near the top (never as anyone's speech)
function labelAt(key, t) { return [540, 430]; }

export default {
  style: 'story_room', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 860 }, hookBias: 0.1,
  endRegion: { top: 240, bottom: 1180 }, endBias: 0.25,
  scrim: 0.36, vignette: 0.5, grain: 0.045,
};
