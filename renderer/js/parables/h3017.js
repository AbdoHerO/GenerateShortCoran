// h3017 «إذا أحب الرجل أخاه فليخبره أنه يحبه» (al-Miqdam ibn Ma'di Karib; Abu Dawud, at-Tirmidhi) : STORY EPISODE for a
// SAYING (everyday situations, no named people, no claimed historical event). Built only from the hadith and its
// HadeethEnc explanation: «أحد الأسباب التي تُقوِّي العلاقة بين المؤمنين وتنشر المحبة بينهم، وهو أنه إذا أحبَّ أحدٌ أخاه
// فليخبره بأنه يحبه» (+ benefits: «المحبة الخالصة لله تعالى، لا لمصلحة دنيوية»، «استحباب إخبار المحبوب في الله بحبِّه، لتزداد
// المحبة والألفة»).
// The film, in order (a small fishing harbour, from the last stars to the morning):
//   0   cover: on the quay at sunrise, A's hand on B's shoulder, B's hand on his chest; their boat behind them;
//   1   before dawn: the harbour, the moored boats, the little mosque on the quay with its lamp (the narrator line);
//   2   A and B come out of the mosque door together and walk along the quay to their boat;
//   3   they haul their net out of the boat, hand over hand, onto the quay; then they sit and work: A sorts the fish
//       into a basket, B mends the net;
//   4   the sun comes up: A stops and looks at his brother                       «إذا أحب الرجل أخاه»
//   5   he gets up, goes to him; his hand on his chest, then on B's shoulder: he tells him  «فليخبره أنه يحبه»
//   6   B's hand on his chest; he takes A's hand in both of his; his hand on A's shoulder (the love grows);
//   7   morning: the two of them row out together into the bright bay (the whole saying);
//   8   pull back over the harbour (the hadith page and the source come over this shot).
// Adult men only, faceless. A = indigo robe, white turban, black beard; B = rust robe, rolled sleeves, cap, brown beard.
// Nothing for Allah, never the Prophet ﷺ, nothing of the unseen. No text in this file: every string comes from render_data.
const MH = 360, GY = 300, QE = 236, BASE = 236, WL = 170, HZY = -420, PS = 2, STEP = 0.31;
const BACK = { Y: QE + 16, sc: 0.74 };
const KERB0 = -480;                 // the quay edge (water behind it) starts here; the town front is on its left
let K, D, TL, TLX, MSK, MSKX, FZ, FZX, LO, LOX, FZ_KEY = -1;
const WALKS = {}, SPR = [], WINS = [];
let MID = [], CLOUD = [];

// ------------------------------------------------------------------ characters
const LOOK = {
  A: { skin: '#c4946e', beard: '#1c1510', robe: '#3d5680', wrap: '#f4efe4', wrapStyle: 'turban', trousers: '#2e3446' },
  B: { skin: '#b5835e', beard: '#6a4630', robe: '#b8643a', wrap: '#e6dcc6', wrapStyle: 'cap', trousers: '#4a3a30', rolled: true },
};
const PASS_LOOKS = [
  { skin: '#c09272', beard: '#3a2c22', robe: '#8a8a7a', wrap: '#e8e0d0', wrapStyle: 'turban', trousers: '#5a4a3c' },
  { skin: '#b88a66', beard: '#2c241e', robe: '#5f7a78', wrap: '#ddd6c6', wrapStyle: 'cap', trousers: '#4a4a40', rolled: true },
  { skin: '#c49a78', beard: '#d8d0c4', robe: '#c8b89a', wrap: '#f2ede2', wrapStyle: 'turban', trousers: '#5a4a3c' },
  { skin: '#b4865f', beard: '#2a2018', robe: '#7a5a4a', wrap: '#e4dccb', wrapStyle: 'ghutra', trousers: '#4c4450', bundle: '#8a7450' },
];
// passers on the back of the quay: t0 = when they appear (two men leave the mosque after the prayer, going the other way)
const PASSERS = [
  { x0: -748, v: 66, dir: -1, look: 2, t0: 11.3, y0: BASE + 4 }, { x0: -752, v: 72, dir: -1, look: 0, t0: 12.2, y0: BASE + 4 },
  { x0: 2300, v: 74, dir: -1, look: 1, t0: 5.0 }, { x0: -600, v: 70, dir: 1, look: 3, t0: 14.0 },
  { x0: 1900, v: 78, dir: -1, look: 3, t0: 15.0 }, { x0: -900, v: 76, dir: 1, look: 1, t0: 20.0 },
];

// ------------------------------------------------------------------ the harbour (world X)
const FACS = [
  { x0: -2560, w: 480, h: 520, col: '#d6b892', par: 'crenel', seed: 51, wins: [[110, -380, 'arch'], [360, -380, 'arch']], door: { x: 190, w: 100, h: 190, k: 'wood', col: '#3f5e7a' } },
  { x0: -2080, w: 560, h: 480, col: '#d2ae86', par: 'flat', seed: 52, kind: 'shop', open: [40, 520], openH: 270, awn: ['#2f5d8a', '#efe4cc'], wins: [[280, -410, 'lattice', 160, 110]] },
  { x0: -1520, w: 480, h: 560, col: '#cfa77c', par: 'round', seed: 53, wins: [[240, -440, 'lattice', 170, 130], [90, -200, 'slit'], [390, -200, 'slit']], door: { x: 190, w: 100, h: 190, k: 'wood', col: '#6d4a30' } },
  { x0: -1040, w: 560, h: 400, col: '#ebe0cb', par: 'flat', seed: 54, kind: 'mosque', top: 470, wins: [[90, -250, 'arch'], [470, -250, 'arch']], door: { x: 230, w: 120, h: 236, k: 'open' } },
];
const DOOR_X = -750;
// boats: moored along the quay (d = 0) and out in the bay (d > 0: further away)
const BOATS = [
  { X: 330, L: 900, H: 150, hull: '#2f6f86', stripe: '#e8d9b0', trim: '#7a3a2a', sail: '#efe2c4', seed: 1, mine: true },
  { X: 1430, L: 820, H: 140, hull: '#a8483a', stripe: '#efe4cc', trim: '#2f4a6a', sail: '#e6d6b4', seed: 2, crew: 0 },
  { X: 2420, L: 960, H: 156, hull: '#d0a860', stripe: '#3a5a7a', trim: '#6a3a24', sail: '#efe2c4', seed: 3 },
  { X: 3360, L: 800, H: 140, hull: '#3d7a5c', stripe: '#efe4cc', trim: '#7a3a2a', sail: '#e6d6b4', seed: 4 },
];
const BAY = [
  { X: 1250, d: 0.62, hull: '#7a4a3a', sail: '#f2e6cc', seed: 5, v: 9 }, { X: 2350, d: 0.45, hull: '#2f5a70', sail: '#efe2c4', seed: 6, v: -7 },
  { X: 3200, d: 0.74, hull: '#5a4a3a', sail: '#f0e2c8', seed: 7, v: 6 },
];
const BOLLARDS = [-380, 760, 1240, 1980, 2700, 3500];
const PROPS = [
  { X: -220, Y: QE + 22, k: 'netpole' }, { X: 980, Y: QE + 22, k: 'netpole' }, { X: 720, Y: GY + 150, k: 'trap' },
  { X: 20, Y: GY + 110, k: 'coil' }, { X: 1120, Y: GY + 80, k: 'crates' }, { X: -600, Y: GY + 30, k: 'jar' }, { X: 1560, Y: GY + 140, k: 'basketE' },
  { X: -1300, Y: GY + 20, k: 'crates' },
];

// ------------------------------------------------------------------ time of day
const TOD = {
  predawn: { top: '#0b1236', mid: '#1f2a62', low: '#5a4a80', hor: '#c07a7c', seaFar: '#7a5c7e', seaNear: '#18264a', seaLit: '#d89a9a', hill: '#2a2a50', hazeC: '#8a6a8a', hazeA: 0.3,
    ground: '#b4a088', groundD: '#7a6a5a', grade: '#7c84b8', sunX: 0.72, sunY: -80, sunA: 0, star: 0.7, win: 1, dir: -1, rim: '#a8b4ff', rimA: 0.3, gold: 0, night: 0.85, shadowL: 0, dust: 0 },
  dawn: { top: '#1c2c66', mid: '#4a5896', low: '#c4849a', hor: '#f2a88a', seaFar: '#d09090', seaNear: '#253a68', seaLit: '#ffc8a8', hill: '#4a4470', hazeC: '#d898a0', hazeA: 0.35,
    ground: '#c2ac90', groundD: '#7e6c5a', grade: '#b4aed0', sunX: 0.72, sunY: -30, sunA: 0, star: 0.15, win: 0.6, dir: 1, rim: '#ffb4a0', rimA: 0.35, gold: 0.4, night: 0.4, shadowL: 0.2, dust: 0 },
  rise: { top: '#2e4c8c', mid: '#7a8cc0', low: '#f0a888', hor: '#ffcf90', seaFar: '#f6bc84', seaNear: '#33507e', seaLit: '#ffe2a8', hill: '#6a5a78', hazeC: '#f8c090', hazeA: 0.45,
    ground: '#d0b48e', groundD: '#86705a', grade: '#ffd8b8', sunX: 0.72, sunY: 8, sunA: 1, star: 0, win: 0.2, dir: 1, rim: '#ffb870', rimA: 0.8, gold: 1, night: 0, shadowL: 1.8, dust: 0.5 },
  rise2: { top: '#3a62a2', mid: '#8eaad2', low: '#f4c49a', hor: '#ffdca8', seaFar: '#f2cc98', seaNear: '#3a6088', seaLit: '#fff0c0', hill: '#7c7088', hazeC: '#f6d0a0', hazeA: 0.4,
    ground: '#d6ba92', groundD: '#8a745c', grade: '#ffe6cc', sunX: 0.72, sunY: 70, sunA: 1, star: 0, win: 0, dir: 1, rim: '#ffc888', rimA: 0.75, gold: 0.75, night: 0, shadowL: 1.4, dust: 0.5 },
  morning: { top: '#3a70b4', mid: '#84b0da', low: '#cfe2ec', hor: '#f0e6cc', seaFar: '#b4d0dc', seaNear: '#2a6a8e', seaLit: '#ffffff', hill: '#8a96aa', hazeC: '#e6eaea', hazeA: 0.3,
    ground: '#dcc39c', groundD: '#94805f', grade: '#fff6ea', sunX: 0.72, sunY: 300, sunA: 1, star: 0, win: 0, dir: 1, rim: '#fff0d0', rimA: 0.5, gold: 0.25, night: 0, shadowL: 0.9, dust: 0.25 },
};
const DAYKF = [[0, TOD.rise2], [5.59, TOD.rise2], [5.6, TOD.predawn], [10.4, TOD.predawn], [15.6, TOD.dawn], [24.6, TOD.dawn], [25.0, TOD.rise], [29.6, TOD.rise], [33, TOD.rise2],
  [41.0, TOD.rise2], [41.01, TOD.morning], [70, TOD.morning]];
function tod(t) { return K.palAt(t, DAYKF); }

// ------------------------------------------------------------------ shots
const look = (X, Y, z, sy, sx = 540, extra = {}) => ({ x: X, y: Y, z, hy: sy, cx: sx, ...extra });
const kk = (t, kf) => K.keys(t, kf, K.ease.inOutSine);
const SHOTS = [
  // 0 cover: the telling (a slowed moment of shot 5)
  { a: 0, b: 5.6, cam: (t) => look(K.lerp(372, 366, t / 5.6), GY - 0.62 * MH, K.lerp(2.02, 2.1, K.ease.inOutSine(t / 5.6)), 1275) },
  // 1 before dawn: the harbour, panning from the boats to the mosque on the quay
  { a: 5.6, b: 10.4, fade: 0.9, cam: (t) => look(kk(t, [[5.6, 1000], [10.4, -330]]), GY, kk(t, [[5.6, 0.82], [10.4, 0.86]]), 1640) },
  // 2 they come out of the mosque and walk to their boat (travelling)
  { a: 10.4, b: 15.6, cam: (t) => look((wX('A', t) + wX('B', t)) / 2 + 110, GY - 0.25 * MH, 1.22, 1500) },
  // 3a the haul: hand over hand, the net comes out of the boat
  { a: 15.6, b: 19.6, cam: (t) => look(kk(t, [[15.6, 400], [19.6, 430]]), GY - 0.35 * MH, kk(t, [[15.6, 1.3], [19.6, 1.42]]), 1420) },
  // 3b close: the wet net slides over the edge onto the quay
  { a: 19.6, b: 21.6, cam: (t) => look(K.lerp(462, 470, K.prog(t, 19.6, 21.6)), GY - 0.2 * MH, K.lerp(2.35, 2.5, K.ease.inOutSine(K.prog(t, 19.6, 21.6))), 1300, 540, { dof: 1 }) },
  // 3c later: they sit and work (A sorts the fish, B mends the net)
  { a: 21.6, b: 25.0, fade: 0.6, cam: (t) => look(kk(t, [[21.6, 345], [25, 352]]), GY - 0.3 * MH, kk(t, [[21.6, 1.42], [25, 1.52]]), 1430) },
  // 4a the sun comes up; A stops and looks at his brother
  { a: 25.0, b: 29.6, cam: (t) => look(kk(t, [[25, 352], [29.6, 334]]), GY - 0.36 * MH, kk(t, [[25, 2.0], [29.6, 2.25]]), 1270) },
  // 4b he gets up and goes to him
  { a: 29.6, b: 31.4, cam: (t) => look(kk(t, [[29.6, 352], [31.4, 372]]), GY - 0.4 * MH, 1.55, 1420) },
  // 5a the telling: two-shot
  { a: 31.4, b: 34.4, cam: (t) => look(kk(t, [[31.4, 374], [34.4, 368]]), GY - 0.55 * MH, kk(t, [[31.4, 1.75], [34.4, 1.9]]), 1330) },
  // 5b close: A's hand on his brother's shoulder
  { a: 34.4, b: 36.4, cam: (t) => look(K.lerp(352, 357, K.prog(t, 34.4, 36.4)), GY - 0.78 * MH, K.lerp(2.7, 2.85, K.ease.inOutSine(K.prog(t, 34.4, 36.4))), 1090, 540, { dof: 1 }) },
  // 6 B answers: close on him, widening to the two-handed handshake
  { a: 36.4, b: 41.0, cam: (t) => look(kk(t, [[36.4, 418], [38.2, 382], [41, 378]]), kk(t, [[36.4, GY - 0.74 * MH], [38.2, GY - 0.55 * MH]]), kk(t, [[36.4, 2.65], [38.2, 1.95], [41, 1.85]]), kk(t, [[36.4, 1110], [38.2, 1330]])) },
  // 7 morning: they row out together
  { a: 41.0, b: 49.6, fade: 0.8, cam: (t) => look(kk(t, [[41, 470], [49.6, 950]]), GY - 0.18 * MH, kk(t, [[41, 1.12], [49.6, 0.9]]), 1480) },
  // 8 pull back over the harbour (the hadith page and the source come over this shot)
  { a: 49.6, b: 1e9, fade: 0.9, cam: (t) => look(kk(t, [[49.6, 1250], [60.5, 1700]]), GY, kk(t, [[49.6, 0.8], [60.5, 0.66]]), kk(t, [[49.6, 1700], [60.5, 1780]])) },
];
function shotAt(t) { for (let i = SHOTS.length - 1; i >= 0; i--) if (t >= SHOTS[i].a) return i; return 0; }
function camOf(i, t) { const c = SHOTS[i].cam(t); c.hz = c.hy + (HZY - c.y) * (1 + (c.z - 1) * 0.3); return c; }
function camAt(t) { return camOf(shotAt(t), t); }

// ------------------------------------------------------------------ setup
function setup(k, d) {
  K = k; D = d;
  for (const e of D.sfx || []) {
    if (e.type !== 'steps' || !e.who) continue;
    (WALKS[e.who] = WALKS[e.who] || []).push({ a: e.start, b: e.end, x0: e.x0, dir: e.dir, V: ((e.step ?? STEP) * MH * (e.sc || 1)) / e.period, at: e.at ?? e.start, sc: e.sc || 1 });
  }
  for (const w of Object.values(WALKS)) w.sort((p, q) => p.at - q.at);
  [TL, TLX] = K.mk(K.W, K.H); [MSK, MSKX] = K.mk(K.W, K.H); [FZ, FZX] = K.mk(K.W, K.H); [LO, LOX] = K.mk(K.W / 2, K.H / 2);
  for (const f of FACS) SPR.push(paintFacade(f));
  // the town behind the front houses (left of the quay edge)
  let X = -4200, i = 0;
  while (X < KERB0 - 120) {
    const r = K.rnd(i, 3);
    let type = r < 0.55 ? 'house' : r < 0.8 ? 'palm' : 'house2';
    if (i === 9) type = 'dome';
    const w = type === 'palm' ? 60 : K.rr(i, 4, 140, 260);
    MID.push({ X, w, h: type === 'palm' ? K.rr(i, 5, 260, 380) : K.rr(i, 5, 160, 340), type, k: K.rr(i, 6, -0.07, 0.07), i });
    X += type === 'palm' ? K.rr(i, 7, 50, 140) : w * K.rr(i, 8, 0.75, 1.05);
    i++;
  }
  for (const [lit, sh] of [['#fffaf2', '#c3cddd'], ['#ffd2a8', '#c0809a'], ['#3a4478', '#1a2046']]) {
    const [c, x] = K.mk(2400, 820);
    for (let i = 0; i < 14; i++) {
      const cx = K.rnd(i, 711) * 2400, cy = 140 + Math.pow(K.rnd(i, 712), 0.8) * 600, L = 260 + K.rnd(i, 713) * 520, T = 24 + K.rnd(i, 714) * 36 * (cy / 820 + 0.4);
      for (let k = 0; k < 60; k++) {
        const u = K.rnd(i * 97 + k, 705) - 0.5, v = K.rnd(i * 97 + k, 706), dx = u * L, bump = Math.cos(u * Math.PI) * T;
        const yy = cy - v * bump, col = K.mix(sh, lit, Math.pow(v, 0.7));
        for (const ox of [0, 2400, -2400]) K.dab(x, cx + dx + ox, yy, 50 + K.rnd(i * 97 + k, 707) * 140 * Math.cos(u * 2.6), 6 + 14 * K.rnd(i * 97 + k, 708), (K.rnd(i * 97 + k, 709) - 0.5) * 0.06, col, 0.35, i * 1000 + k, 4);
      }
    }
    CLOUD.push(c);
  }
}

// ------------------------------------------------------------------ painting (facades: shared town painter + the mosque)
function wallPath(x, f, wob) {
  const w = f.w, h = f.h;
  x.beginPath(); x.moveTo(-2, 4); x.lineTo(-1, -h * 0.5); x.lineTo(2, -h + 2);
  for (let u = 2; u <= w - 2; u += 12) x.lineTo(u, -h + wob * (K.rnd(u, f.seed) - 0.5));
  x.lineTo(w - 2, -h + 2); x.lineTo(w + 1, -h * 0.5); x.lineTo(w + 2, 4); x.closePath();
}
function paintFacade(f) {
  const pad = 40, top = f.top || 90, w = f.w, h = f.h;
  const [c, x] = K.mk((w + 2 * pad) * PS, (h + top + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, (h + top) * PS);
  const col = f.col, S = f.seed;
  if (f.kind === 'mosque') paintMosqueTop(x, f);
  const g = x.createLinearGradient(0, -h, 0, 0);
  g.addColorStop(0, K.shade(col, 0.08)); g.addColorStop(0.7, col); g.addColorStop(1, K.shade(col, -0.16));
  wallPath(x, f, 3); x.fillStyle = g; x.fill();
  x.save(); wallPath(x, f, 3); x.clip();
  for (let i = 0; i < (w * h) / 260; i++) {
    const cx = K.rnd(i, S) * w, cy = -K.rnd(i, S + 1) * h;
    K.dab(x, cx, cy, 18 + K.rnd(i, S + 2) * 60, 3 + K.rnd(i, S + 3) * 7, (K.rnd(i, S + 4) - 0.5) * 0.25, K.shade(col, (K.rnd(i, S + 5) - 0.5) * 0.16), 0.3, i + S * 1000, 3);
  }
  // salt stains at the foot of the wall (by the sea), streaks under the roof
  const gg = x.createLinearGradient(0, -70, 0, 0); gg.addColorStop(0, K.rgba('#3a2a1c', 0)); gg.addColorStop(1, K.rgba('#3a2a1c', 0.3));
  x.fillStyle = gg; x.fillRect(-4, -70, w + 8, 74);
  for (let s = 0; s < w / 30; s++) {
    const sx = K.rr(s, S + 10, 6, w - 6), L = K.rr(s, S + 11, 30, 120);
    const sg = x.createLinearGradient(0, -h + 20, 0, -h + 20 + L); sg.addColorStop(0, K.rgba('#5a3e28', 0.14)); sg.addColorStop(1, K.rgba('#5a3e28', 0));
    x.fillStyle = sg; x.fillRect(sx, -h + 20, K.rr(s, S + 12, 3, 9), L);
  }
  const eg = x.createLinearGradient(0, 0, w, 0);
  eg.addColorStop(0, K.rgba('#fff4dc', 0.16)); eg.addColorStop(0.08, K.rgba('#fff4dc', 0)); eg.addColorStop(0.9, K.rgba('#2a1a10', 0)); eg.addColorStop(1, K.rgba('#2a1a10', 0.24));
  x.fillStyle = eg; x.fillRect(-4, -h - 10, w + 8, h + 14);
  x.restore();
  x.fillStyle = K.shade(col, 0.05);
  if (f.par === 'crenel') {
    x.fillRect(-4, -h - 8, w + 8, 12);
    for (let u = 6; u < w - 10; u += 26) { x.beginPath(); x.moveTo(u, -h - 7); x.lineTo(u + 9, -h - 26); x.lineTo(u + 18, -h - 7); x.closePath(); x.fill(); }
    x.fillStyle = K.rgba('#2a1a10', 0.2); x.fillRect(-4, -h + 4, w + 8, 5);
  } else if (f.par === 'flat') {
    x.fillRect(-6, -h - 10, w + 12, 14); x.fillStyle = K.rgba('#2a1a10', 0.22); x.fillRect(-6, -h + 4, w + 12, 5);
  } else if (f.par === 'round') {
    x.beginPath(); x.moveTo(-3, -h + 4);
    for (let u = 0; u <= w; u += 4) x.lineTo(u, -h - 6 - 5 * Math.abs(Math.sin((u / w) * Math.PI * Math.round(w / 70))));
    x.lineTo(w + 3, -h + 4); x.closePath(); x.fill();
  }
  if (f.kind !== 'mosque') for (let u = 22; u < w - 16; u += 40) {
    x.fillStyle = K.rgba('#2a1a10', 0.25); x.fillRect(u + 2, -h + 30, 11, 10);
    x.fillStyle = '#6e4c30'; x.beginPath(); x.roundRect(u, -h + 26, 11, 9, 3); x.fill();
  }
  for (const wd of f.wins || []) paintWindow(x, f, wd);
  const dr = f.door;
  if (dr) {
    const { x: dx, w: dw, h: dh } = dr, r = dw / 2;
    const arch = () => { x.beginPath(); x.moveTo(dx, 0); x.lineTo(dx, -dh + r); x.arc(dx + r, -dh + r, r, Math.PI, 0); x.lineTo(dx + dw, 0); x.closePath(); };
    x.save(); x.translate(dx + r, -dh / 2); x.scale(1.14, 1.06); x.translate(-(dx + r), dh / 2);
    arch(); x.fillStyle = f.kind === 'mosque' ? '#d8c6a4' : K.shade(col, 0.12); x.fill(); x.restore();
    arch(); x.fillStyle = '#24170f'; x.fill();
    if (dr.k === 'wood') {
      x.save(); arch(); x.clip();
      x.fillStyle = dr.col; x.fillRect(dx, -dh - 4, dw, dh + 4);
      x.strokeStyle = K.rgba('#000000', 0.25); x.lineWidth = 1.6;
      for (let u = dx + dw / 5; u < dx + dw; u += dw / 5) { x.beginPath(); x.moveTo(u, -dh); x.lineTo(u, 0); x.stroke(); }
      const sh = x.createLinearGradient(dx, 0, dx + dw, 0); sh.addColorStop(0, K.rgba('#000000', 0.28)); sh.addColorStop(0.3, K.rgba('#000000', 0)); sh.addColorStop(1, K.rgba('#000000', 0.12));
      x.fillStyle = sh; x.fillRect(dx, -dh, dw, dh);
      x.restore();
      x.fillStyle = '#3a2a1c'; x.beginPath(); x.arc(dx + dw * 0.78, -dh * 0.45, 3.2, 0, K.TAU); x.fill();
    } else {
      // the open door of the mosque: a warm lamp-lit interior, a mat, a column
      const ig = x.createLinearGradient(0, -dh, 0, 0); ig.addColorStop(0, '#6a4224'); ig.addColorStop(0.6, '#a8703c'); ig.addColorStop(1, '#c08848');
      x.save(); arch(); x.clip(); x.fillStyle = ig; x.fillRect(dx, -dh, dw, dh);
      x.fillStyle = '#8a3a2a'; x.fillRect(dx, -22, dw, 22); x.fillStyle = K.rgba('#f0d8a0', 0.5); for (let u = dx + 6; u < dx + dw; u += 14) x.fillRect(u, -18, 4, 14);
      x.fillStyle = K.rgba('#5a3820', 0.7); x.fillRect(dx + dw * 0.62, -dh, 16, dh - 22);
      x.restore();
    }
    x.fillStyle = K.shade(col, -0.22); x.beginPath(); x.roundRect(dx - 8, -6, dw + 16, 8, 3); x.fill();
  }
  if (f.kind === 'shop') paintShopFront(x, f);
  return { c, f, pad, top, X0: f.x0 - pad, Y0: BASE - h - top, w: w + 2 * pad, h: h + top + 6 };
}
// the little harbour mosque: a dome on the roof and a short minaret at the sea-side corner (drawn behind the wall top)
function paintMosqueTop(x, f) {
  const w = f.w, h = f.h, col = '#efe6d2', dk = '#cfc2a8';
  // dome on a drum
  const cx = w * 0.42, by = -h - 8;
  x.fillStyle = dk; x.fillRect(cx - 110, by - 40, 220, 44);
  const g = x.createLinearGradient(cx - 120, 0, cx + 120, 0); g.addColorStop(0, '#fbf6ea'); g.addColorStop(0.6, col); g.addColorStop(1, '#c8b896');
  x.fillStyle = g; x.beginPath(); x.moveTo(cx - 118, by - 38); x.bezierCurveTo(cx - 118, by - 190, cx - 20, by - 210, cx, by - 236); x.bezierCurveTo(cx + 20, by - 210, cx + 118, by - 190, cx + 118, by - 38); x.closePath(); x.fill();
  x.fillStyle = '#b89a5a'; x.fillRect(cx - 3, by - 270, 6, 36); x.beginPath(); x.arc(cx, by - 274, 7, 0, K.TAU); x.fill();
  for (let k = -3; k <= 3; k++) { x.fillStyle = '#3a2a1c'; x.beginPath(); x.roundRect(cx + k * 28 - 6, by - 32, 12, 22, [6, 6, 0, 0]); x.fill(); }
  // the minaret
  const mx = w - 58, mb = -h - 6, mh = 330;
  x.fillStyle = col; x.beginPath(); x.moveTo(mx - 34, mb); x.lineTo(mx - 28, mb - mh); x.lineTo(mx + 28, mb - mh); x.lineTo(mx + 34, mb); x.closePath(); x.fill();
  x.fillStyle = K.rgba('#8a7a60', 0.35); x.fillRect(mx + 8, mb - mh, 22, mh);
  x.fillStyle = dk; x.fillRect(mx - 46, mb - mh - 12, 92, 14);
  for (let k = -3; k <= 3; k++) { x.beginPath(); x.moveTo(mx + k * 12 - 4, mb - mh + 2); x.lineTo(mx + k * 12 + 4, mb - mh + 2); x.lineTo(mx + k * 12, mb - mh + 16); x.fill(); }
  x.fillStyle = col; x.fillRect(mx - 22, mb - mh - 80, 44, 70);
  x.fillStyle = '#3a2a1c'; x.beginPath(); x.roundRect(mx - 7, mb - mh - 66, 14, 34, [7, 7, 0, 0]); x.fill();
  x.fillStyle = col; x.beginPath(); x.moveTo(mx - 28, mb - mh - 80); x.quadraticCurveTo(mx - 22, mb - mh - 118, mx, mb - mh - 132); x.quadraticCurveTo(mx + 22, mb - mh - 118, mx + 28, mb - mh - 80); x.closePath(); x.fill();
  x.fillStyle = '#b89a5a'; x.fillRect(mx - 2, mb - mh - 156, 4, 26);
  for (const v of [0.3, 0.65]) { x.fillStyle = '#3a2a1c'; x.beginPath(); x.roundRect(mx - 6, mb - mh * v - 14, 12, 26, [6, 6, 0, 0]); x.fill(); WINS.push({ X: f.x0 + mx, Y: BASE + mb - mh * v - 1, w: 12, h: 26, lit: true, k: v, kind: 'slit', house: 'mosque' }); }
  WINS.push({ X: f.x0 + mx, Y: BASE + mb - mh - 49, w: 14, h: 34, lit: true, k: 0.9, kind: 'slit', house: 'mosque' });
}
function paintWindow(x, f, wd) {
  const [cx, cy, kind, ww = 0, wh = 0, shutter = '#6e4a2c'] = wd;
  const dark = '#22160e';
  let rect;
  if (kind === 'slit') {
    x.fillStyle = dark; x.beginPath(); x.roundRect(cx - 6, cy - 22, 12, 44, [6, 6, 1, 1]); x.fill();
    rect = [cx - 6, cy - 22, 12, 44];
  } else if (kind === 'arch') {
    const w2 = 26, h2 = 62;
    x.fillStyle = K.shade(f.col, 0.1); x.beginPath(); x.roundRect(cx - w2 - 6, cy - h2 / 2 - 6, 2 * w2 + 12, h2 + 12, [w2 + 6, w2 + 6, 2, 2]); x.fill();
    x.fillStyle = dark; x.beginPath(); x.roundRect(cx - w2, cy - h2 / 2, 2 * w2, h2, [w2, w2, 1, 1]); x.fill();
    if (f.kind !== 'mosque') {
      x.fillStyle = shutter;
      x.beginPath(); x.roundRect(cx - w2 - 16, cy - h2 / 2 + 10, 14, h2 - 10, 2); x.fill();
      x.beginPath(); x.roundRect(cx + w2 + 2, cy - h2 / 2 + 10, 14, h2 - 10, 2); x.fill();
    } else {
      x.strokeStyle = '#8a6a40'; x.lineWidth = 2;
      for (let k = -1; k <= 1; k++) { x.beginPath(); x.moveTo(cx + k * 12, cy - h2 / 2 + 8); x.lineTo(cx + k * 12, cy + h2 / 2); x.stroke(); }
    }
    rect = [cx - w2, cy - h2 / 2, 2 * w2, h2];
  } else if (kind === 'lattice') {
    const bw = ww, bh = wh, x0 = cx - bw / 2, y0 = cy - bh / 2;
    x.fillStyle = K.rgba('#2a1a10', 0.25); x.fillRect(x0 + 6, y0 + 8, bw, bh + 6);
    x.fillStyle = '#6a4428'; x.fillRect(x0 - 6, y0 - 12, bw + 12, 12);
    x.fillStyle = '#7a5232'; x.fillRect(x0, y0, bw, bh);
    x.fillStyle = '#3a2416'; x.fillRect(x0 + 8, y0 + 8, bw - 16, bh - 22);
    x.save(); x.beginPath(); x.rect(x0 + 8, y0 + 8, bw - 16, bh - 22); x.clip();
    x.strokeStyle = '#8a6040'; x.lineWidth = 2.2;
    for (let u = -bh; u < bw + bh; u += 11) { x.beginPath(); x.moveTo(x0 + u, y0); x.lineTo(x0 + u + bh, y0 + bh); x.stroke(); x.beginPath(); x.moveTo(x0 + u + bh, y0); x.lineTo(x0 + u, y0 + bh); x.stroke(); }
    x.restore();
    x.fillStyle = '#6a4428'; x.fillRect(x0 - 4, y0 + bh - 14, bw + 8, 14);
    rect = [x0 + 8, y0 + 8, bw - 16, bh - 22];
  }
  if (rect) WINS.push({ X: f.x0 + rect[0] + rect[2] / 2, Y: BASE + rect[1] + rect[3] / 2, w: rect[2], h: rect[3], lit: f.kind === 'mosque' || K.rnd(WINS.length, 77) < 0.5, k: K.rnd(WINS.length, 78), kind, house: f.kind });
}
function paintShopFront(x, f) {
  const [o0, o1] = f.open, oh = f.openH;
  x.fillStyle = K.shade(f.col, -0.3); x.fillRect(o0 - 14, -oh - 16, o1 - o0 + 28, oh + 16);
  const ig = x.createLinearGradient(0, -oh, 0, 0); ig.addColorStop(0, '#4a3424'); ig.addColorStop(1, '#6a4a34');
  x.fillStyle = ig; x.fillRect(o0, -oh, o1 - o0, oh);
  x.save(); x.beginPath(); x.rect(o0, -oh, o1 - o0, oh); x.clip();
  // a rope and net store: coils of rope on pegs, folded nets, floats, oars leaning on the back wall
  for (let k = 0; k < 5; k++) {
    const cx = o0 + 60 + k * 90, cy = -oh + 80;
    x.strokeStyle = ['#c8a870', '#b89460', '#d0b480'][k % 3]; x.lineWidth = 7;
    for (let r = 0; r < 4; r++) { x.beginPath(); x.ellipse(cx, cy + r * 6, 30 - r * 2, 34, 0, 0, K.TAU); x.stroke(); }
    x.fillStyle = '#4a2e1c'; x.fillRect(cx - 4, cy - 42, 8, 10);
  }
  for (let k = 0; k < 3; k++) { x.strokeStyle = '#8a6a44'; x.lineWidth = 9; x.beginPath(); x.moveTo(o0 + 40 + k * 26, -6); x.lineTo(o0 + 70 + k * 26, -oh + 30); x.stroke(); }
  for (let s = 0; s < 4; s++) {
    const sx = o1 - 70 - s * 70, sh = 50 + 12 * K.rnd(s, 41);
    x.fillStyle = K.shade('#8a7a5a', (K.rnd(s, 42) - 0.5) * 0.2);
    x.beginPath(); x.ellipse(sx, -sh * 0.4, 34, sh * 0.42, 0, 0, K.TAU); x.fill();
    x.strokeStyle = K.rgba('#3a2a1a', 0.5); x.lineWidth = 1.2;
    for (let q = -3; q <= 3; q++) { x.beginPath(); x.moveTo(sx + q * 9, -sh * 0.8); x.lineTo(sx + q * 9 + 6, 0); x.stroke(); }
    x.fillStyle = '#d8a040'; for (let q = 0; q < 3; q++) { x.beginPath(); x.ellipse(sx - 20 + q * 20, -sh * 0.8, 6, 4, 0, 0, K.TAU); x.fill(); }
  }
  const shg = x.createLinearGradient(0, -oh, 0, -oh + 80); shg.addColorStop(0, K.rgba('#000000', 0.45)); shg.addColorStop(1, K.rgba('#000000', 0));
  x.fillStyle = shg; x.fillRect(o0, -oh, o1 - o0, 80);
  x.restore();
  x.fillStyle = '#5e4a36'; x.fillRect(o0 - 16, -oh - 18, o1 - o0 + 32, 20);
  x.fillRect(o0 - 14, -oh, 14, oh); x.fillRect(o1, -oh, 14, oh);
}

// ------------------------------------------------------------------ actors
function walkState(who, t) {
  const ws = WALKS[who];
  if (!ws) return null;
  let cur = null;
  for (const w of ws) if (t >= w.at) cur = w;
  if (!cur) return { X: ws[0].x0, walking: null, dir: ws[0].dir, before: true };
  const tt = K.clamp(t, cur.a, cur.b), X = cur.x0 + cur.dir * cur.V * (tt - cur.a);
  return { X, walking: t > cur.a && t < cur.b ? { dist: (cur.V * (t - cur.a)) / (MH * (cur.sc || 1)) } : null, dir: cur.dir, w: cur };
}
function wX(who, t) { return walkState(who, t).X; }
const REST = [[-0.02, -0.5], [0.02, -0.49]];
const CHEST = [0.06, -0.66];
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
function toLocal(a, X, Y) { const s = MH * (a.sc || 1), f = Math.sign(a.facing) || 1; return [((X - a.X) / s) * f, (Y - a.Y) / s]; }
const breathe = (t, ph = 0) => 0.004 * Math.sin(t * 1.9 + ph);
const storyT = (t) => (t < 5.6 ? 34.15 + 0.1 * t : t);
// the haul: the net comes over the gunwale, crosses the gap and lands on the quay
const NET0 = [600, WL - 150], NET1 = [548, QE - 40], NET2 = [500, GY + 26];
function netPos(t) {
  const u = io(t, 16.2, 19.75);
  const a = mixP(NET0, NET1, Math.min(1, u * 1.6)), b = mixP(NET1, NET2, K.clamp((u - 0.62) / 0.38));
  const p = u < 0.62 ? a : b;
  return { X: p[0], Y: p[1] - Math.sin(Math.PI * K.clamp((u - 0.55) / 0.45)) * 22, u };
}
const HEAP = { X: 352, Y: GY + 40 }, FBASKET = { X: 300, Y: GY + 70 };
// hand over hand on the rope: phase offset per hand
function haulHand(t, ph, near, far) {
  const c = (((t - 16.0) / 0.9 + ph) % 1 + 1) % 1, reach = c < 0.45 ? io(c, 0, 0.45) : 1 - io(c, 0.45, 1);
  return mixP(near, far, reach);
}
const CLASP = [373, GY - 0.5 * MH];
function stateA(t0) {
  const t = storyT(t0);
  const a = { who: 'A', X: 318, Y: GY + 2, sc: 1, facing: 1, look: LOOK.A, on: true };
  let lean = 0.02, head = breathe(t0), hands = [REST[0], REST[1].slice()];
  if (t < 10.4) { a.on = false; a.pose = K.standPose({}); return a; }
  if (t < 15.6) {
    const ws = walkState('A', t); a.X = ws.X;
    const out = io(t, 10.45, 11.5); a.Y = K.lerp(BASE + 2, GY, out); a.sc = K.lerp(0.9, 1, out); a.alpha = K.clamp((t - 10.42) / 0.4);
    if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.05 }) };
    a.pose = K.standPose({ hands, headTilt: head - 0.04 * io(t, 15.25, 15.55) }); return a;
  }
  if (t < 21.6) {
    // the haul: standing behind B, pulling the rope hand over hand, leaning back
    a.X = 300; a.facing = 1;
    const on = io(t, 15.65, 16.0) * (1 - io(t, 19.8, 20.3));
    const hn = haulHand(t, 0, [0.12, -0.5], [0.3, -0.6]), hf = haulHand(t, 0.5, [0.1, -0.52], [0.28, -0.62]);
    hands = [mixP(REST[0], hf, on), mixP(REST[1], hn, on)];
    lean = -0.06 * on + 0.03; head += -0.06 * on;
    if (t > 20.3) { hands[1] = mixP(REST[1], [0.05, -0.62], pulse(t, 20.4, 20.7, 21.0, 21.4)); head += 0.12 * io(t, 20.3, 20.8); }
    a.pose = K.standPose({ lean, hands, headTilt: head, feet: [[-0.06, 0, 0], [0.07, 0, 0]] });
    return { ...a, rope: on > 0.05 };
  }
  if (t < 29.6) {
    // sitting by the net: he takes the fish out and puts them in the basket; then he stops and looks at his brother
    a.X = 230; a.Y = GY + 4; a.facing = 1;
    const cyc = ((t - 21.6) % 1.4) / 1.4, work = 1 - io(t, 25.9, 26.3);
    const heap = toLocal(a, HEAP.X - 30, HEAP.Y - 26), bask = toLocal(a, FBASKET.X, FBASKET.Y - 56);
    let hn = cyc < 0.35 ? mixP([0.2, -0.2], heap, io(cyc, 0, 0.35)) : cyc < 0.7 ? mixP(heap, bask, io(cyc, 0.35, 0.7)) : mixP(bask, [0.2, -0.2], io(cyc, 0.7, 1));
    hn = mixP([0.2, -0.17], hn, work);
    const look = io(t, 26.2, 26.9);
    head = 0.2 * (1 - look) - 0.05 * look + breathe(t0);
    lean = 0.12 * (1 - look) + 0.02;
    a.pose = K.sitPose({ lean, hands: [[0.17, -0.17], hn], headTilt: head });
    return { ...a, fish: work > 0.5 && cyc > 0.3 && cyc < 0.72 };
  }
  if (t < 31.4) {
    // he gets up and goes to him
    a.facing = 1; a.Y = GY + 2;
    const u = io(t, 29.85, 30.95); a.X = K.lerp(232, 318, u);
    if (t > 29.85 && t < 30.95) return { ...a, pose: K.walkPose(0.3 + (t - 29.85) * 0.75, { lean: 0.05 }) };
    a.pose = K.standPose({ hands, headTilt: head + 0.04 }); return a;
  }
  if (t < 36.4) {
    // the telling: his hand on his chest, then on his brother's shoulder; he speaks (small nods)
    a.X = 318; a.facing = 1;
    const chest = io(t, 31.6, 32.05) * (1 - io(t, 32.85, 33.3)), sh = io(t, 32.9, 33.4);
    const shoulder = toLocal(a, 419, GY - 0.79 * MH);
    hands[1] = mixP(mixP(REST[1], CHEST, chest), shoulder, sh);
    const talk = io(t, 33.4, 33.7) * (1 - io(t, 35.7, 36.1));
    head += 0.05 * chest + 0.045 * talk * Math.sin((t - 33.4) * 6.5) + 0.03 * talk;
    lean = 0.03 + 0.03 * sh;
    a.pose = K.standPose({ lean, hands, headTilt: head });
    return a;
  }
  if (t < 41.0) {
    // B takes his hand in both of his; then A's hand on his chest, a nod
    a.X = 318; a.facing = 1;
    const shoulder = toLocal(a, 419, GY - 0.79 * MH), clasp = toLocal(a, CLASP[0], CLASP[1]);
    const shake = 0.012 * Math.sin((t - 37.2) * 10) * pulse(t, 37.1, 37.3, 38.3, 38.6);
    let hn = mixP(shoulder, [clasp[0], clasp[1] + shake], io(t, 36.45, 36.95));
    hn = mixP(hn, REST[1], io(t, 39.1, 39.5)); hn = mixP(hn, CHEST, io(t, 39.55, 39.95));
    hands[1] = hn;
    const nod = pulse(t, 40.0, 40.2, 40.35, 40.6);
    head += 0.06 + 0.1 * nod; lean = 0.04 + 0.04 * nod;
    a.pose = K.standPose({ lean, hands, headTilt: head });
    return a;
  }
  // in the boat: he rows (facing the stern)
  a.inBoat = true; a.facing = -1; a.bx = -170; a.seat = 0;
  const c = (((t - 42.2) / 1.7) % 1 + 1) % 1, row = io(t, 42.0, 42.6);
  const pull = c < 0.55 ? io(c, 0, 0.55) : 1 - io(c, 0.55, 1);
  const hnd = mixP([0.32, -0.36], [0.12, -0.4], pull * row);
  a.row = { c, pull, on: row };
  a.pose = K.sitPose({ lean: K.lerp(0.18, -0.08, pull * row), hands: [[hnd[0] - 0.02, hnd[1] + 0.01], hnd], headTilt: 0.02 + breathe(t0) });
  return a;
}
function stateB(t0) {
  const t = storyT(t0);
  const a = { who: 'B', X: 428, Y: GY, sc: 1, facing: -1, look: LOOK.B, on: true };
  let lean = 0.02, head = breathe(t0, 1.3), hands = [REST[0], REST[1].slice()];
  if (t < 10.4) { a.on = false; a.pose = K.standPose({}); return a; }
  if (t < 15.6) {
    const ws = walkState('B', t); a.X = ws.X; a.facing = 1;
    const out = io(t, 10.5, 11.6); a.Y = K.lerp(BASE + 2, GY - 22, out); a.sc = K.lerp(0.88, 0.97, out); a.alpha = K.clamp((t - 10.48) / 0.4);
    if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.05 }) };
    a.pose = K.standPose({ hands, headTilt: head }); return a;
  }
  if (t < 21.6) {
    // kneeling at the edge, first on the rope, hand over hand
    a.X = 446; a.Y = GY - 6; a.facing = 1;
    const on = io(t, 15.6, 15.9) * (1 - io(t, 19.7, 20.1));
    const hn = haulHand(t, 0.25, [0.12, -0.34], [0.3, -0.46]), hf = haulHand(t, 0.75, [0.1, -0.36], [0.28, -0.48]);
    hands = [mixP([0.11, -0.2], hf, on), mixP([0.13, -0.19], hn, on)];
    if (t > 19.9) {
      // the net is in: he spreads it out with both hands
      const sp = pulse(t, 20.1, 20.5, 21.0, 21.5);
      hands = [mixP(hands[0], [0.22, -0.12], sp), mixP(hands[1], [0.3, -0.1], sp)];
    }
    a.pose = K.kneelPose({ lean: 0.16 + 0.1 * (1 - on), hands, headTilt: 0.12 + 0.1 * (1 - on) + breathe(t0, 1) });
    return { ...a, rope: on > 0.05 };
  }
  if (t < 31.4) {
    // sitting across the net: he mends it (the needle goes in and out); he looks up when A comes
    a.X = 480; a.Y = GY + 4; a.facing = -1;
    const c = ((t - 21.6) % 0.9) / 0.9, up = io(t, 30.3, 30.8);
    const needle = [0.21 + 0.04 * Math.sin(c * K.TAU), -0.24 + 0.05 * Math.cos(c * K.TAU)];
    const hn = mixP(needle, [0.19, -0.18], up), hf = mixP([0.25, -0.2], [0.17, -0.17], up);
    a.pose = K.sitPose({ lean: 0.12 * (1 - up) + 0.02, hands: [hf, hn], headTilt: 0.2 * (1 - up) - 0.12 * up + breathe(t0, 1) });
    return { ...a, needle: up < 0.5 };
  }
  if (t < 36.4) {
    // he stands before A, listens; his head lowers a little; his hand goes to his chest
    a.X = 428; a.facing = -1;
    const chest = io(t, 33.8, 34.25);
    hands[1] = mixP(REST[1], CHEST, chest);
    head += -0.06 + 0.1 * io(t, 33.5, 34.0) + 0.04 * chest;
    a.pose = K.standPose({ lean: 0.02 + 0.03 * chest, hands, headTilt: head });
    return a;
  }
  if (t < 41.0) {
    // he takes A's hand in both of his, shakes it; then his hand on A's shoulder
    a.X = 428; a.facing = -1;
    const clasp = toLocal(a, CLASP[0], CLASP[1]), sh = toLocal(a, 318 + 0.04 * MH, GY - 0.79 * MH);
    const shake = 0.012 * Math.sin((t - 37.2) * 10) * pulse(t, 37.1, 37.3, 38.3, 38.6);
    const cl = [clasp[0] + 0.01, clasp[1] + shake];
    let hn = mixP(CHEST, cl, io(t, 36.55, 37.0)), hf = mixP(REST[0], [cl[0] - 0.02, cl[1] + 0.03], io(t, 36.75, 37.2));
    hn = mixP(hn, sh, io(t, 39.2, 39.75)); hf = mixP(hf, REST[0], io(t, 39.1, 39.5));
    const nod = pulse(t, 39.9, 40.1, 40.25, 40.5);
    a.pose = K.standPose({ lean: 0.05 + 0.05 * io(t, 36.6, 37.0) * (1 - io(t, 39.1, 39.6)), hands: [hf, hn], headTilt: head + 0.08 + 0.1 * nod });
    return a;
  }
  // in the boat: first he pushes off from the quay with a pole, then sits at the bow looking ahead
  a.inBoat = true; a.facing = 1; a.bx = 240; a.seat = 0;
  const push = pulse(t, 41.2, 41.6, 42.4, 42.9);
  a.pole = push;
  a.pose = K.sitPose({ lean: 0.06 + 0.14 * push, hands: [mixP([0.17, -0.17], [-0.05, -0.36], push), mixP([0.19, -0.16], [0.02, -0.46], push)], headTilt: -0.04 + breathe(t0, 1) });
  return a;
}
function passerState(p, t) {
  if (t < p.t0) return null;
  const sc = BACK.sc, tt = t - p.t0, X = p.x0 + p.dir * p.v * tt;
  const Y = p.y0 != null ? K.lerp(p.y0, BACK.Y, io(tt, 0, 0.9)) : BACK.Y;
  return { X, Y, sc: p.y0 != null ? K.lerp(0.68, sc, io(tt, 0, 0.9)) : sc, facing: p.dir, look: PASS_LOOKS[p.look], pose: K.walkPose((p.v * tt) / (MH * sc), { lean: 0.04 }), passer: true, alpha: p.y0 != null ? K.clamp(tt / 0.35) : 1 };
}
// the boat of A and B: moored (d = 0) until 42 s, then out into the bay
function myBoat(t) {
  if (t < 5.6) return { X: 820, d: 0 };            // the cover: the boat further along, so its mast stays clear of the title
  if (t < 42.0) return { X: 330, d: 0 };
  if (t < 49.6) { const u = K.prog(t, 42.0, 49.6); return { X: 330 + 430 * K.ease.inOutSine(u), d: 0.45 * Math.pow(K.smooth(u), 1.2) }; }
  const u = K.prog(t, 49.6, 60.5);
  return { X: 760 + 40 * u, d: 0.45 + 0.37 * u };
}

// ------------------------------------------------------------------ drawing helpers
function S(cam, X, Y, p = 1) { return K.proj(cam, X, Y, p); }
function lightOf(P, a) {
  return { dir: P.dir, rim: P.rim, rimA: P.rimA, key: '#fff1da', keyA: 0.14, amb: '#1a1830', ambA: 0.18 * P.night + (a.passer ? 0.1 : 0), tex: 0.12 };
}
function drawActor(ctx, cam, a, P, at = null) {
  const [sx, sy, z] = at || S(cam, a.X, a.Y), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  if (sx < -s || sx > K.W + s || sy - s > K.H + 50 || sy < -50 || al <= 0.01) return;
  const f = Math.sign(a.facing) || 1;
  if (!at) castShadow(ctx, sx, sy, s, P, a);
  K.figure(ctx, sx, sy, s, a.facing, a.pose, a.look, lightOf(P, a), { shadowA: at ? 0 : 0.42 * al, alpha: al, shadow: !at });
  a.screen = { sx, sy, s, z };
  const hs = a.pose._hands; if (!hs) return;
  const hp = (h) => [sx + f * h[0] * s, sy + h[1] * s];
  if (a.fish) { const [hx, hy] = hp(hs[1]); fishShape(ctx, hx + f * 0.02 * s, hy - 0.005 * s, 0.05 * s, 0.4 * f); }
  if (a.needle) { const [hx, hy] = hp(hs[1]); ctx.strokeStyle = '#d8c8a0'; ctx.lineWidth = Math.max(1, 0.006 * s); ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx + f * 0.05 * s, hy - 0.03 * s); ctx.stroke(); }
}
function castShadow(ctx, sx, sy, s, P, a) {
  const L = P.shadowL;
  if (L <= 0.05) return;
  ctx.save(); ctx.globalAlpha = 0.2 * Math.min(1, L) * (a.alpha ?? 1);
  ctx.translate(sx, sy); ctx.transform(1, 0, -P.dir * L * 0.9, 0.12, 0, 0);
  ctx.drawImage(K.glowSprite('#1a0e06'), -s * 0.16, -s * 1.0, s * 0.32, s * 1.0);
  ctx.restore();
}
const hx2 = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const toHex = (r, g, b) => '#' + [r, g, b].map((v) => Math.round(K.clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('');
// a colour that, multiplied by the grade, gives the target colour (for water drawn into the graded layer)
function divHex(c, g) { const a = hx2(c), b = hx2(g); return toHex(a[0] * 255 / Math.max(30, b[0]), a[1] * 255 / Math.max(30, b[1]), a[2] * 255 / Math.max(30, b[2])); }
function mulHex(c, g) { const a = hx2(c), b = hx2(g); return toHex(a[0] * b[0] / 255, a[1] * b[1] / 255, a[2] * b[2] / 255); }
function seaAt(P, cam, y) { const yQ = S(cam, 0, QE)[1]; return K.mix(P.seaFar, P.seaNear, Math.pow(K.clamp((y - cam.hz) / Math.max(1, yQ - cam.hz)), 0.7)); }
function fishShape(ctx, x, y, w, rotA) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rotA);
  const g = ctx.createLinearGradient(0, -w * 0.25, 0, w * 0.25); g.addColorStop(0, '#dfe6ea'); g.addColorStop(0.5, '#a8b4bc'); g.addColorStop(1, '#6a7884');
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, w * 0.5, w * 0.17, 0, 0, K.TAU); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-w * 0.45, 0); ctx.lineTo(-w * 0.7, -w * 0.16); ctx.lineTo(-w * 0.66, 0); ctx.lineTo(-w * 0.7, w * 0.16); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.rgba('#ffffff', 0.5); ctx.beginPath(); ctx.ellipse(w * 0.05, -w * 0.06, w * 0.25, w * 0.04, 0, 0, K.TAU); ctx.fill();
  ctx.restore();
}
// a heap of wet net with cork floats and fish caught in it
function netShape(x, sx, sy, w, h, nFish, t, seed = 0) {
  x.save(); x.translate(sx, sy);
  x.beginPath(); x.moveTo(-w / 2, 0);
  for (let k = 0; k <= 10; k++) { const u = k / 10; x.lineTo(-w / 2 + u * w, -h * Math.sin(Math.PI * u) * (0.8 + 0.25 * K.rnd(k, 61 + seed))); }
  x.closePath();
  const g = x.createLinearGradient(0, -h, 0, 0); g.addColorStop(0, '#9a8a62'); g.addColorStop(1, '#5e5238');
  x.fillStyle = g; x.fill();
  x.save(); x.clip();
  x.strokeStyle = K.rgba('#2e2818', 0.55); x.lineWidth = Math.max(1, w * 0.006);
  for (let u = -w; u < w; u += w * 0.05) { x.beginPath(); x.moveTo(u, 0); x.lineTo(u + h, -h); x.stroke(); x.beginPath(); x.moveTo(u + h, 0); x.lineTo(u, -h); x.stroke(); }
  for (let f = 0; f < nFish; f++) fishShape(x, (K.rnd(f, 63 + seed) - 0.5) * w * 0.75, -h * (0.15 + 0.5 * K.rnd(f, 64 + seed)), w * 0.16, (K.rnd(f, 65 + seed) - 0.5) * 1.2);
  x.restore();
  x.fillStyle = '#d8a040';
  for (let k = 1; k < 7; k++) { const u = k / 7; x.beginPath(); x.ellipse(-w / 2 + u * w, -h * Math.sin(Math.PI * u) * 0.85 - 2, w * 0.022, w * 0.014, 0, 0, K.TAU); x.fill(); }
  x.restore();
}
function basketShape(ctx, x, y, w, nFish) {
  ctx.save(); ctx.translate(x, y);
  const h = w * 0.6;
  for (let k = 0; k < nFish; k++) fishShape(ctx, (K.rnd(k, 71) - 0.5) * w * 0.6, -h * 0.5 - w * 0.04 - (k > 5 ? w * 0.05 : 0), w * 0.36, (K.rnd(k, 72) - 0.5) * 0.9);
  ctx.fillStyle = '#9a7040'; ctx.beginPath(); ctx.moveTo(-w / 2, -h * 0.5); ctx.lineTo(w / 2, -h * 0.5); ctx.lineTo(w * 0.38, h * 0.5); ctx.lineTo(-w * 0.38, h * 0.5); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#5a3a1c', 0.55); ctx.lineWidth = Math.max(1, w * 0.02);
  for (let k = 1; k < 5; k++) { const yy = -h * 0.5 + (k * h) / 5, hw = w / 2 - (w * 0.12 * k) / 5; ctx.beginPath(); ctx.moveTo(-hw, yy); ctx.lineTo(hw, yy); ctx.stroke(); }
  for (let k = -3; k <= 3; k++) { ctx.beginPath(); ctx.moveTo(k * w * 0.13, -h * 0.5); ctx.lineTo(k * w * 0.1, h * 0.5); ctx.stroke(); }
  ctx.fillStyle = '#7a5430'; ctx.fillRect(-w / 2 - w * 0.03, -h * 0.5 - w * 0.04, w * 1.06, w * 0.07);
  ctx.restore();
}
// ---- the sky, the far shore and the sea (drawn straight on the frame)
function sky(ctx, t, P, cam) {
  const hz = cam.hz;
  const g = ctx.createLinearGradient(0, Math.min(0, hz - 1500), 0, hz);
  g.addColorStop(0, P.top); g.addColorStop(0.5, P.mid); g.addColorStop(0.86, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, K.W, Math.max(0, hz + 2));
  if (P.star > 0.01) K.stars(ctx, t, { n: 220, y0: 0, y1: hz - 80, a: P.star, seed: 41, ox: 0 });
  if (P.sunA > 0.01 || P.gold > 0.2) {
    const sx = sunX(P, cam), sy = hz - P.sunY;
    K.glow(ctx, sx, hz, 700, K.mix('#ffd9a0', '#ff9a5a', P.gold), 0.28 * Math.max(P.gold, 0.4) * (P.sunA > 0.01 ? 1 : 0.6), 'lighter', 0.55);
    if (P.sunA > 0.01) {
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, K.W, hz); ctx.clip();
      K.sun(ctx, sx, sy, 36, P.sunA, { col: '#fff4d8', halo: K.mix('#ffd9a0', '#ff9a5a', P.gold) });
      ctx.restore();
    }
  }
  clouds(ctx, t, P, cam);
  gulls(ctx, t, P, cam);
}
function sunX(P, cam) { return P.sunX * K.W - cam.x * 0.02 + 120; }
function clouds(ctx, t, P, cam) {
  const hz = cam.hz, w = 2400, h = 820, sc = 1 + (cam.z - 1) * 0.04, y = hz - 200 - h * sc, off = -(((t * 8 + cam.x * 0.04) % w) + w) % w;
  const wn = P.night, wg = P.gold * (1 - wn);
  ctx.save();
  for (const [c, a] of [[CLOUD[0], 0.8 * (1 - wn) * (1 - wg * 0.6)], [CLOUD[1], 0.9 * Math.max(wg, 0.5 * (1 - wn) * (1 - P.sunA))], [CLOUD[2], 0.75 * wn]]) {
    if (a <= 0.01) continue;
    ctx.globalAlpha = a;
    for (let x = off; x < K.W; x += w * sc) ctx.drawImage(c, x, y, w * sc + 1, h * sc);
  }
  ctx.restore();
}
function gulls(ctx, t, P, cam) {
  const a = 1 - P.night;
  if (a <= 0.05) return;
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let i = 0; i < 6; i++) {
    const v = 40 + 30 * K.rnd(i, 81), span = 1800, x = ((K.rnd(i, 82) * span + v * t * (i % 2 ? 1 : -1) - cam.x * 0.25) % span + span) % span - 300;
    const y = cam.hz - 180 - 420 * K.rnd(i, 83) + 30 * Math.sin(t * 0.6 + i), s = (14 + 10 * K.rnd(i, 84)) * (1 + (cam.z - 1) * 0.2), fl = Math.sin(t * (6 + i) + i * 2);
    ctx.strokeStyle = K.rgba(K.mix('#2a2a3a', '#f4f0e8', P.gold > 0.6 ? 0.1 : 0.7), 0.85 * a); ctx.lineWidth = Math.max(1.6, s * 0.16);
    ctx.beginPath(); ctx.moveTo(x - s, y - s * 0.3 * fl); ctx.quadraticCurveTo(x - s * 0.45, y - s * 0.5 - s * 0.2 * fl, x, y); ctx.quadraticCurveTo(x + s * 0.45, y - s * 0.5 - s * 0.2 * fl, x + s, y - s * 0.3 * fl); ctx.stroke();
  }
  ctx.restore();
}
function far(ctx, cam, P, t) {
  const hz = cam.hz;
  for (const [pp, col, amp, seed] of [[0.03, K.mix(P.hill, P.hor, 0.45), 0.7, 11], [0.06, P.hill, 1, 9]]) {
    const zp = 1 + (cam.z - 1) * pp * 0.6;
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, hz + 2);
    for (let sx = 0; sx <= K.W + 10; sx += 8) {
      const X = (sx - cam.cx) / zp + cam.x * pp, left = K.smooth(K.clamp((-120 - X) / 260)), right = K.smooth(K.clamp((X - 260) / 300));
      const hl = 40 + 90 * K.fbm1(X / 300 + seed, seed, 3) + 26 * K.fbm1(X / 90, seed + 1, 2), hr = 10 + 26 * K.fbm1(X / 160, seed + 2, 2);
      ctx.lineTo(sx, hz - (left * hl + right * hr) * amp * zp);
    }
    ctx.lineTo(K.W, hz + 2); ctx.closePath(); ctx.fill();
  }
  K.haze(ctx, hz - 14, 60, P.hazeC, P.hazeA);
}
function sea(ctx, cam, t, P) {
  const hz = cam.hz, yQ = S(cam, 0, QE)[1];
  const g = ctx.createLinearGradient(0, hz, 0, Math.max(hz + 2, yQ));
  g.addColorStop(0, P.seaFar); g.addColorStop(0.35, K.mix(P.seaFar, P.seaNear, 0.45)); g.addColorStop(1, P.seaNear);
  ctx.fillStyle = g; ctx.fillRect(0, hz, K.W, K.H - hz);
  ctx.fillStyle = K.rgba(P.seaLit, 0.55); ctx.fillRect(0, hz, K.W, 2);
  // the sun's glitter path
  const sx = sunX(P, cam), gl = Math.max(P.sunA * (0.4 + 0.6 * P.gold), P.gold * 0.5);
  if (gl > 0.02) {
    for (let i = 0; i < 160; i++) {
      const d = Math.pow(K.rnd(i, 91), 1.4), y = K.lerp(hz + 2, yQ, d), wdt = (10 + 50 * d) * (1 + (cam.z - 1) * 0.3);
      const x = sx + (K.rnd(i, 92) - 0.5) * (40 + 360 * d) * (1 + (cam.z - 1) * 0.2);
      const fl = Math.max(0, Math.sin(t * (2.5 + 4 * K.rnd(i, 93)) + K.rnd(i, 94) * 20));
      ctx.fillStyle = K.rgba('#fff4d8', gl * fl * (0.75 - 0.4 * d)); ctx.fillRect(x - wdt / 2, y, wdt, 1.5 + 3 * d);
    }
  }
  // wave streaks drifting in (parallax with depth)
  for (let r = 0; r < 34; r++) {
    const d = Math.pow(((r + (t * 0.05) % 1) / 34), 1.5), y = K.lerp(hz + 3, yQ, d), p = 0.08 + 0.92 * d, zp = 1 + (cam.z - 1) * p;
    if (y > yQ) continue;
    for (let k = 0; k < 9; k++) {
      const X = K.rnd(r * 13 + k, 95) * 3000 - 1000 + 30 * Math.sin(t * 0.5 + r + k), sxx = ((cam.cx + (X - cam.x * p) * zp) % 1400 + 1400) % 1400 - 160;
      const L = (24 + 70 * K.rnd(r * 13 + k, 96)) * zp * (0.3 + d);
      ctx.fillStyle = K.rgba(k % 3 ? P.seaLit : K.shade(P.seaNear, -0.3), (k % 3 ? 0.18 : 0.22) * (0.3 + 0.7 * d));
      ctx.fillRect(sxx, y, L, Math.max(1, 2.5 * d * zp));
    }
  }
  // reflections of the moored boats and of the lamps
  for (const b of BOATS) {
    if (b.mine && myBoat(t).d > 0.02) continue;
    const [bx, by, z] = S(cam, b.mine ? myBoat(t).X : b.X, WL + bob(b, t).dy);
    if (bx < -700 || bx > K.W + 700) continue;
    ctx.save(); ctx.globalAlpha = 0.3; ctx.translate(bx, by); ctx.scale(z, -0.55 * z);
    hullPath(ctx, b.L, b.H); ctx.fillStyle = mulHex(K.shade(b.hull, -0.2), P.grade); ctx.fill();
    ctx.fillRect(-b.L * 0.05 - 4, b.H * 0.8, 8, 520);
    ctx.restore();
  }
}
// ---- boats
function bob(b, t) { return { dy: 5 * Math.sin(t * 1.2 + b.seed * 2), rot: 0.014 * Math.sin(t * 0.95 + b.seed) }; }
function hullPath(x, L, H) {
  x.beginPath();
  x.moveTo(-L / 2, -H * 0.95);
  x.quadraticCurveTo(0, -H * 0.74, L / 2 + 40, -H * 1.4);
  x.quadraticCurveTo(L / 2 - 6, -H * 0.42, L / 2 - 130, 14);
  x.lineTo(-L / 2 + 70, 14);
  x.quadraticCurveTo(-L / 2 - 14, -H * 0.3, -L / 2, -H * 0.95);
  x.closePath();
}
// draw a boat at screen (sx, sy) = its waterline centre; sc = px per world unit; crew = figures sitting in it
function drawBoat(x, cam, b, sx, sy, sc, rotA, t, P, crew = [], opts = {}) {
  const L = b.L || 860, H = b.H || 146;
  x.save(); x.translate(sx, sy); x.rotate(rotA); x.scale(sc, sc);
  // mast, yard and the furled sail (or a small sail set when sailing in the bay)
  const mx = -L * 0.05, mt = -H * 0.9 - (opts.sailing ? 380 : 540);
  x.strokeStyle = '#5a4030'; x.lineWidth = 12; x.lineCap = 'round';
  x.beginPath(); x.moveTo(mx, -H * 0.8); x.lineTo(mx, mt); x.stroke();
  if (opts.sailing) {
    x.fillStyle = b.sail; x.beginPath(); x.moveTo(mx + 260, mt + 70); x.lineTo(mx - 300, mt - 40); x.lineTo(mx - 40, -H * 1.0); x.closePath(); x.fill();
    x.fillStyle = K.rgba('#000000', 0.12); x.beginPath(); x.moveTo(mx - 40, -H * 1.0); x.lineTo(mx - 300, mt - 40); x.lineTo(mx - 120, -H); x.closePath(); x.fill();
  } else {
    x.lineWidth = 9; x.beginPath(); x.moveTo(mx + 330, mt + 130); x.lineTo(mx - 300, mt - 40); x.stroke();
    x.strokeStyle = b.sail; x.lineWidth = 26; x.beginPath(); x.moveTo(mx + 250, mt + 108); x.lineTo(mx - 220, mt - 18); x.stroke();
    x.strokeStyle = K.rgba('#000000', 0.15); x.lineWidth = 6; for (let k = -4; k <= 4; k++) { const u = (k + 4) / 8; x.beginPath(); x.moveTo(K.lerp(mx + 240, mx - 210, u), K.lerp(mt + 96, mt - 30, u)); x.lineTo(K.lerp(mx + 240, mx - 210, u) - 8, K.lerp(mt + 96, mt - 30, u) + 22); x.stroke(); }
    x.strokeStyle = K.rgba('#3a2a1c', 0.6); x.lineWidth = 2.5;
    x.beginPath(); x.moveTo(mx, mt + 10); x.lineTo(L / 2 + 20, -H * 1.3); x.moveTo(mx, mt + 10); x.lineTo(-L / 2 + 10, -H * 0.95); x.stroke();
  }
  x.restore();
  // the crew sit inside the hull (their lower bodies are hidden by the hull side)
  for (const c of crew) c();
  x.save(); x.translate(sx, sy); x.rotate(rotA); x.scale(sc, sc);
  hullPath(x, L, H);
  const g = x.createLinearGradient(0, -H * 1.3, 0, 14); g.addColorStop(0, K.shade(b.hull, 0.12)); g.addColorStop(0.6, b.hull); g.addColorStop(1, K.shade(b.hull, -0.35));
  x.fillStyle = g; x.fill();
  x.save(); hullPath(x, L, H); x.clip();
  x.strokeStyle = b.stripe; x.lineWidth = 16; x.beginPath(); x.moveTo(-L / 2, -H * 0.82); x.quadraticCurveTo(0, -H * 0.6, L / 2 + 40, -H * 1.26); x.stroke();
  x.strokeStyle = K.rgba('#000000', 0.18); x.lineWidth = 3;
  for (const k of [0.45, 0.25]) { x.beginPath(); x.moveTo(-L / 2, -H * k); x.quadraticCurveTo(0, -H * k * 0.6, L / 2, -H * k * 1.4); x.stroke(); }
  const sh = x.createLinearGradient(-L / 2, 0, L / 2, 0); sh.addColorStop(0, K.rgba('#000000', 0.2)); sh.addColorStop(0.4, K.rgba('#000000', 0)); sh.addColorStop(1, K.rgba('#ffffff', 0.08));
  x.fillStyle = sh; x.fillRect(-L / 2 - 50, -H * 1.5, L + 100, H * 1.7);
  // the water over the bottom of the hull
  const wc = divHex(opts.waterCol || P.seaNear, P.grade);
  const wg = x.createLinearGradient(0, -14, 0, 16); wg.addColorStop(0, K.rgba(wc, 0)); wg.addColorStop(0.45, K.rgba(wc, 0.85)); wg.addColorStop(1, K.rgba(wc, 1));
  x.fillStyle = wg; x.fillRect(-L / 2 - 60, -14, L + 160, 40);
  x.restore();
  x.strokeStyle = b.trim; x.lineWidth = 10; x.beginPath(); x.moveTo(-L / 2, -H * 0.95); x.quadraticCurveTo(0, -H * 0.74, L / 2 + 40, -H * 1.4); x.stroke();
  // the white curl of water at the bow when moving
  if (opts.wake > 0.01) {
    x.fillStyle = K.rgba('#ffffff', 0.55 * opts.wake);
    for (let k = 0; k < 7; k++) { x.beginPath(); x.ellipse(L / 2 - 140 - k * 70, 4 + k, 60 - k * 5, 6, 0, 0, K.TAU); x.fill(); }
  }
  x.restore();
}
function boatRope(x, cam, b0, t) {
  const b = b0.mine ? { ...b0, X: myBoat(t).X } : b0, bb = bob(b, t), [bx, by, z] = S(cam, b.X + b.L / 2 - 40, WL + bb.dy - b.H * 1.25), bol = BOLLARDS.reduce((p, q) => (Math.abs(q - b.X - b.L / 2 + 100) < Math.abs(p - b.X - b.L / 2 + 100) ? q : p));
  const [qx, qy] = S(cam, bol, QE + 2);
  x.strokeStyle = '#a89060'; x.lineWidth = Math.max(1.5, 4 * z);
  x.beginPath(); x.moveTo(bx, by); x.quadraticCurveTo((bx + qx) / 2, Math.max(by, qy) + 30 * z, qx, qy - 26 * z); x.stroke();
}
function boatScr(cam, X, d) {
  const p = K.lerp(1, 0.16, d), zp = 1 + (cam.z - 1) * p;
  const yN = S(cam, X, WL)[1];
  return [cam.cx + (X - cam.x * p) * zp, K.lerp(yN, cam.hz + 3, Math.pow(d, 0.85)), cam.z * K.lerp(1, 0.07, Math.pow(d, 0.7))];
}
function boats(x, cam, t, P, A, B) {
  // boats in the bay (sails set), then my boat when it is out, then the moored boats
  for (const b of BAY) {
    const X = b.X + b.v * t, [sx, sy, sc] = boatScr(cam, X, b.d);
    if (sx < -400 || sx > K.W + 400) continue;
    drawBoat(x, cam, { ...b, L: 760, H: 130, stripe: '#e8dcc0', trim: '#4a3020' }, sx, sy + 3 * Math.sin(t + b.seed) * sc, sc, 0.01 * Math.sin(t * 0.8 + b.seed), t, P, [], { sailing: true, waterCol: seaAt(P, cam, sy) });
  }
  const mb = myBoat(t), mine = BOATS[0];
  const drawMine = () => {
    const bb = bob(mine, t), [sx, sy, sc] = mb.d > 0 ? boatScr(cam, mb.X, mb.d) : S(cam, mb.X, WL);
    if (sx < -700 || sx > K.W + 700) return;
    const crew = [];
    if (A.inBoat) for (const a of [A, B]) crew.push(() => {
      const s0 = sc * MH, fx = sx + a.bx * sc, fy = sy + (bb.dy - 100) * sc;
      drawActor(x, cam, a, P, [fx, fy, sc]);
      if (a.row) oar(x, a, fx, fy, s0, sx, sy, sc, bb.dy);
      if (a.pole > 0.01) pole(x, a, fx, fy, s0);
    });
    const moving = mb.d > 0 ? K.clamp((t - 42.3) / 0.8) : 0;
    drawBoat(x, cam, mine, sx, sy + bb.dy * sc, sc, bb.rot * (1 - 0.5 * moving), t, P, crew, { wake: moving * (1 - mb.d), waterCol: seaAt(P, cam, sy) });
    if (mb.d === 0) boatRope(x, cam, mine, t);
  };
  if (mb.d > 0) drawMine();
  for (const b of BOATS) {
    if (b.mine) { if (mb.d === 0) drawMine(); continue; }
    const bb = bob(b, t), [sx, sy, z] = S(cam, b.X, WL + bb.dy);
    if (sx < -700 || sx > K.W + 700) continue;
    const crew = [];
    if (b.crew === 0 && t > 15.6) crew.push(() => {
      const c = ((t + 0.3) % 1.1) / 1.1, needle = [0.21 + 0.035 * Math.sin(c * K.TAU), -0.24 + 0.04 * Math.cos(c * K.TAU)];
      const a = { X: 0, Y: 0, sc: 0.95, facing: -1, look: PASS_LOOKS[1], passer: true, pose: K.sitPose({ lean: 0.12, hands: [[0.25, -0.2], needle], headTilt: 0.2 }) };
      drawActor(x, cam, a, P, [sx + 160 * z, sy - 100 * z, z * 0.95]);
    });
    drawBoat(x, cam, b, sx, sy, z, bb.rot, t, P, crew, { waterCol: seaAt(P, cam, sy) });
    boatRope(x, cam, b, t);
  }
}
function oar(x, a, fx, fy, s, sx, sy, sc, dy) {
  const f = Math.sign(a.facing) || 1, h = a.pose._hands[1], H = [fx + f * h[0] * s, fy + h[1] * s];
  const lock = [sx + (a.bx + 40) * sc, sy + (dy - 140) * sc];
  const lift = a.row.c > 0.55 ? Math.sin((Math.PI * (a.row.c - 0.55)) / 0.45) * 50 * sc * a.row.on : 0;
  const dx = lock[0] - H[0], dyy = Math.max(10 * sc, lock[1] - H[1]);
  const k = K.clamp((sy + (dy + 8) * sc - lift - lock[1]) / dyy, 0.5, 3);
  const end = [lock[0] + dx * k, lock[1] + dyy * k];
  x.strokeStyle = '#8a6440'; x.lineWidth = Math.max(2, 10 * sc); x.lineCap = 'round';
  x.beginPath(); x.moveTo(H[0], H[1]); x.lineTo(end[0], end[1]); x.stroke();
  x.fillStyle = '#9a7048'; x.beginPath(); x.ellipse(end[0], end[1], 40 * sc, 12 * sc, Math.atan2(end[1] - lock[1], end[0] - lock[0]), 0, K.TAU); x.fill();
  if (a.row.on > 0.5 && a.row.pull > 0.15 && a.row.c < 0.55) { x.fillStyle = K.rgba('#ffffff', 0.5); x.beginPath(); x.ellipse(end[0], end[1] + 6 * sc, 50 * sc, 7 * sc, 0, 0, K.TAU); x.fill(); }
}
function pole(x, a, fx, fy, s) {
  const f = Math.sign(a.facing) || 1, h = a.pose._hands[1], H = [fx + f * h[0] * s, fy + h[1] * s];
  x.strokeStyle = '#8a6440'; x.lineWidth = Math.max(2, 0.022 * s); x.lineCap = 'round';
  x.beginPath(); x.moveTo(H[0] + f * 0.12 * s, H[1] - 0.25 * s); x.lineTo(H[0] - f * 0.5 * s, H[1] + 0.9 * s); x.stroke();
}
// ---- the quay
function ground(x, cam, t, P) {
  const yb = S(cam, 0, QE)[1];
  const g = x.createLinearGradient(0, yb, 0, K.H);
  g.addColorStop(0, K.shade(P.ground, 0.04)); g.addColorStop(0.35, P.ground); g.addColorStop(1, P.groundD);
  x.fillStyle = g; x.fillRect(0, yb - 2, K.W, K.H - yb + 2);
  const z = cam.z, Xa = cam.x - cam.cx / z - 200, Xb = cam.x + (K.W - cam.cx) / z + 200;
  // paving slabs: rows of joints
  let Y = QE + 18, row = 0;
  x.strokeStyle = K.rgba('#5a4a38', 0.28); x.lineWidth = Math.max(1, 2 * z);
  while (Y < QE + 1400) {
    const hgt = 34 + row * 16, [, y0] = S(cam, 0, Y);
    if (y0 > K.H) break;
    x.beginPath(); x.moveTo(0, y0); x.lineTo(K.W, y0); x.stroke();
    const sw = 170 + row * 30, off = (row % 2) * sw * 0.5;
    for (let X = Math.floor((Xa - off) / sw) * sw + off; X < Xb; X += sw) {
      const [sx, ya] = S(cam, X, Y), [, yb2] = S(cam, X, Y + hgt);
      x.beginPath(); x.moveTo(sx, ya); x.lineTo(sx + (X - cam.x) * 0.02 * z, yb2); x.stroke();
    }
    Y += hgt; row++;
  }
  // wet patches and salt
  for (let i = Math.floor(Xa / 120); i < Xb / 120; i++) {
    const X = i * 120 + K.rr(i, 55, 0, 100), Yp = QE + 40 + Math.pow(K.rnd(i, 56), 1.2) * 500, [px, py] = S(cam, X, Yp), r = (14 + 30 * K.rnd(i, 57)) * z;
    x.fillStyle = K.rgba(K.rnd(i, 58) < 0.6 ? '#4a3a2a' : '#f4eadc', 0.1 + 0.08 * K.rnd(i, 59));
    x.beginPath(); x.ellipse(px, py, r * 1.8, r * 0.5, 0, 0, K.TAU); x.fill();
  }
}
function kerb(x, cam) {
  const z = cam.z, [, yT] = S(cam, 0, QE - 8), [, yB] = S(cam, 0, QE + 12);
  const [xs] = S(cam, KERB0, 0);
  if (xs > K.W) return;
  x.fillStyle = '#a8957a'; x.fillRect(Math.max(-10, xs), yT, K.W + 10, yB - yT);
  x.fillStyle = '#cbb898'; x.fillRect(Math.max(-10, xs), yT, K.W + 10, (yB - yT) * 0.35);
  x.strokeStyle = K.rgba('#3a2e22', 0.45); x.lineWidth = Math.max(1, 2 * z);
  const Xa = Math.max(KERB0, cam.x - cam.cx / z - 200), Xb = cam.x + (K.W - cam.cx) / z + 200;
  for (let X = Math.ceil(Xa / 130) * 130; X < Xb; X += 130) { const [sx] = S(cam, X, 0); x.beginPath(); x.moveTo(sx, yT); x.lineTo(sx, yB); x.stroke(); }
  const ao = x.createLinearGradient(0, yB, 0, yB + 24 * z); ao.addColorStop(0, K.rgba('#2a1e14', 0.25)); ao.addColorStop(1, K.rgba('#2a1e14', 0));
  x.fillStyle = ao; x.fillRect(Math.max(-10, xs), yB, K.W + 10, 24 * z);
  // the quay's end by the town: the corner of the last house throws a shadow
  for (const X of BOLLARDS) {
    const [bx, by, zz] = S(cam, X, QE + 4); if (bx < -60 || bx > K.W + 60) continue;
    x.fillStyle = '#5a4a3c'; x.beginPath(); x.roundRect(bx - 14 * zz, by - 40 * zz, 28 * zz, 42 * zz, 6 * zz); x.fill();
    x.fillStyle = '#6e5c4a'; x.beginPath(); x.ellipse(bx, by - 40 * zz, 18 * zz, 7 * zz, 0, 0, K.TAU); x.fill();
  }
}
function midTown(ctx, cam, t, P) {
  const p = 0.5, zp = 1 + (cam.z - 1) * p, base = S(cam, 0, BASE)[1];
  for (const m of MID) {
    const sx = cam.cx + (m.X - cam.x * p) * zp, w = m.w * zp;
    if (sx + w < -80 || sx > K.W + 80) continue;
    const col = K.shade(K.mix(K.mix(P.hill, P.hazeC, 0.35), '#c8a888', 0.45 * (1 - P.night)), m.k), h = m.h * zp * 0.7;
    const top = Math.min(base, cam.hz + 30 * zp) - h;
    ctx.fillStyle = col;
    if (m.type === 'palm') { palm(ctx, sx, top + h, h, 0.5 * Math.sin(t * 0.7 + m.i), K.shade(K.mix(col, '#4a5a3a', 0.25 * (1 - P.night)), 0), col); ctx.fillRect(sx - 30 * zp, top + h, 60 * zp, base - top - h + 4); continue; }
    ctx.fillRect(sx, top, w, base - top + 4);
    if (m.type === 'dome') { ctx.beginPath(); ctx.ellipse(sx + w / 2, top, w * 0.32, w * 0.3, 0, Math.PI, 0); ctx.fill(); }
    for (let u = 4 * zp; u < w - 8 * zp; u += 18 * zp) { ctx.beginPath(); ctx.moveTo(sx + u, top); ctx.lineTo(sx + u + 6 * zp, top - 12 * zp); ctx.lineTo(sx + u + 12 * zp, top); ctx.fill(); }
    const nw = Math.max(1, Math.floor(w / (60 * zp)));
    for (let k = 0; k < nw; k++) {
      const wx = sx + (k + 0.5) * (w / nw), wy = top + h * 0.38, lit = K.rnd(m.i * 7 + k, 91) < 0.45;
      ctx.fillStyle = K.mix(K.shade(col, -0.25), '#ffc070', lit ? P.win : 0); ctx.fillRect(wx - 4 * zp, wy - 8 * zp, 8 * zp, 14 * zp);
      if (lit && P.win > 0.05) K.glow(ctx, wx, wy, 22 * zp, '#ffb860', 0.35 * P.win);
    }
  }
}
function palm(ctx, x, y, h, sway, col, trunkCol) {
  ctx.save(); ctx.strokeStyle = trunkCol || col; ctx.lineCap = 'round';
  ctx.lineWidth = Math.max(1.5, h * 0.045);
  const tx = x + sway * h * 0.12, ty = y - h;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + sway * h * 0.02, y - h * 0.5, tx, ty); ctx.stroke();
  ctx.fillStyle = col;
  for (let k = 0; k < 8; k++) {
    const a = -Math.PI / 2 + (k / 7 - 0.5) * 3.4 + sway * 0.08, L = h * (0.34 + 0.06 * (k % 3));
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.6 + L * 0.25;
    ctx.beginPath(); ctx.moveTo(tx, ty);
    ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.6, ty + Math.sin(a) * L * 0.6 - L * 0.12, ex, ey);
    ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.5, ty + Math.sin(a) * L * 0.5 + L * 0.02, tx, ty + 2); ctx.fill();
  }
  ctx.restore();
}
function facades(x, cam) {
  x.imageSmoothingQuality = 'high';
  for (const s of SPR) {
    const [sx, sy, z] = S(cam, s.X0, s.Y0);
    const w = s.w * z, h = s.h * z;
    if (sx > K.W || sx + w < 0) continue;
    x.drawImage(s.c, sx, sy, w, h);
  }
  // the shaded end wall of the last house (where the quay edge begins)
  const [ex, ey, z] = S(cam, KERB0 - 40, BASE), [, et] = S(cam, 0, BASE - 400);
  if (ex > -80 && ex < K.W + 80) { const g = x.createLinearGradient(ex, 0, ex + 50 * z, 0); g.addColorStop(0, K.rgba('#1a1410', 0.35)); g.addColorStop(1, K.rgba('#1a1410', 0)); x.fillStyle = g; x.fillRect(ex, ey - 6, 50 * z, 30 * z); }
}
// props on the quay (in the depth sort)
function prop(x, cam, p, t) {
  const [sx, sy, z] = S(cam, p.X, p.Y);
  if (sx < -300 || sx > K.W + 300) return;
  if (p.k === 'netpole') {
    // two poles and a net hung to dry between them, moving a little in the breeze
    const h = 300 * z, w = 260 * z, sw = Math.sin(t * 1.1 + p.X) * 6 * z;
    x.strokeStyle = '#6a5038'; x.lineWidth = 8 * z; x.lineCap = 'round';
    x.beginPath(); x.moveTo(sx - w / 2, sy); x.lineTo(sx - w / 2, sy - h); x.moveTo(sx + w / 2, sy); x.lineTo(sx + w / 2, sy - h); x.moveTo(sx - w / 2 - 10 * z, sy - h + 6 * z); x.lineTo(sx + w / 2 + 10 * z, sy - h + 6 * z); x.stroke();
    x.save(); x.beginPath(); x.moveTo(sx - w / 2, sy - h + 8 * z); x.lineTo(sx + w / 2, sy - h + 8 * z);
    x.quadraticCurveTo(sx + w / 2 + sw, sy - h * 0.3, sx + w * 0.4 + sw, sy - h * 0.22); x.quadraticCurveTo(sx + sw, sy - h * 0.1, sx - w * 0.4 + sw, sy - h * 0.24); x.quadraticCurveTo(sx - w / 2 + sw, sy - h * 0.3, sx - w / 2, sy - h + 8 * z); x.closePath();
    x.fillStyle = K.rgba('#7a6a4a', 0.35); x.fill(); x.clip();
    x.strokeStyle = K.rgba('#4a3e28', 0.65); x.lineWidth = 1.4 * z;
    for (let u = -w; u < w * 1.5; u += 12 * z) { x.beginPath(); x.moveTo(sx - w / 2 + u, sy - h); x.lineTo(sx - w / 2 + u - h, sy); x.stroke(); x.beginPath(); x.moveTo(sx - w / 2 + u - h, sy - h); x.lineTo(sx - w / 2 + u, sy); x.stroke(); }
    x.restore();
    x.fillStyle = '#d8a040'; for (let k = 0; k < 6; k++) { x.beginPath(); x.ellipse(sx - w / 2 + (k + 0.5) * w / 6, sy - h + 12 * z, 7 * z, 5 * z, 0, 0, K.TAU); x.fill(); }
  } else if (p.k === 'trap') {
    // a domed wicker fish trap
    const r = 60 * z;
    x.fillStyle = '#a8844e'; x.beginPath(); x.ellipse(sx, sy - r * 0.2, r * 1.2, r, 0, Math.PI, 0); x.lineTo(sx + r * 1.2, sy); x.lineTo(sx - r * 1.2, sy); x.closePath(); x.fill();
    x.strokeStyle = K.rgba('#5a3e1e', 0.6); x.lineWidth = 2 * z;
    for (let k = -4; k <= 4; k++) { x.beginPath(); x.moveTo(sx + k * r * 0.26, sy); x.quadraticCurveTo(sx + k * r * 0.2, sy - r * 1.1, sx, sy - r * 1.18); x.stroke(); }
    for (let k = 1; k < 4; k++) { x.beginPath(); x.ellipse(sx, sy - r * 0.2, r * 1.2 * (1 - k * 0.12), r * (1 - k * 0.22), 0, Math.PI, 0); x.stroke(); }
  } else if (p.k === 'coil') {
    x.strokeStyle = '#b89a66'; x.lineWidth = 9 * z;
    for (let k = 0; k < 4; k++) { x.beginPath(); x.ellipse(sx, sy - 10 * z - k * 7 * z, 70 * z - k * 6 * z, 20 * z, 0, 0, K.TAU); x.stroke(); }
    x.strokeStyle = K.rgba('#5a4020', 0.35); x.lineWidth = 3 * z; x.beginPath(); x.ellipse(sx, sy - 10 * z, 70 * z, 20 * z, 0, 0, Math.PI); x.stroke();
  } else if (p.k === 'crates') {
    for (const [ox, oy, w2] of [[-60, 0, 110], [55, 0, 100], [0, -84, 104]]) {
      const cx = sx + ox * z, cy = sy + oy * z, ww = w2 * z, hh = 84 * z;
      x.fillStyle = '#9a7248'; x.fillRect(cx - ww / 2, cy - hh, ww, hh);
      x.strokeStyle = K.rgba('#3a2614', 0.45); x.lineWidth = 2 * z;
      for (let k = 1; k < 4; k++) { x.beginPath(); x.moveTo(cx - ww / 2, cy - hh + (k * hh) / 4); x.lineTo(cx + ww / 2, cy - hh + (k * hh) / 4); x.stroke(); }
      x.strokeRect(cx - ww / 2, cy - hh, ww, hh);
    }
  } else if (p.k === 'jar') {
    const r = 46 * z;
    x.fillStyle = '#a8603a'; x.beginPath(); x.ellipse(sx, sy - r, r * 0.8, r, 0, 0, K.TAU); x.fill(); x.fillRect(sx - r * 0.3, sy - r * 2.2, r * 0.6, r * 0.5);
    x.fillStyle = K.rgba('#ffffff', 0.13); x.beginPath(); x.ellipse(sx - r * 0.3, sy - r * 1.1, r * 0.2, r * 0.45, 0, 0, K.TAU); x.fill();
  } else if (p.k === 'basketE') basketShape(x, sx, sy - 30 * z, 110 * z, 7);
}
// the net and the rope during the haul; the heap and the fish basket while they work
function haulProps(x, cam, t, A, B) {
  if (t < 15.6 || t >= 31.4) return;
  const z = cam.z;
  if (t < 21.6) {
    const n = netPos(t), [nx, ny] = S(cam, n.X, n.Y), w = K.lerp(150, 210, K.clamp((n.u - 0.6) / 0.4)) * z, h = K.lerp(80, 50, K.clamp((n.u - 0.6) / 0.4)) * z;
    // the rope: from the net to B's hands, to A's hands, then trailing on the quay behind A
    const pts = [[nx - w * 0.1, ny - h * 0.6]];
    for (const a of [B, A]) if (a.rope) {
      const [ax, ay, az] = S(cam, a.X, a.Y), s = MH * az * (a.sc || 1), f = Math.sign(a.facing) || 1, P2 = a.pose;
      const h1 = P2.hands[1], h0 = P2.hands[0];     // the hand targets of the pose (the figure draws its hands there)
      pts.push([ax + f * (h1[0] + 0.02) * s, ay + h1[1] * s]); pts.push([ax + f * (h0[0] + 0.02) * s, ay + h0[1] * s]);
    }
    const [tx, ty] = S(cam, 180 - 120 * io(t, 16.2, 19.8), GY + 30);
    if (pts.length > 1) pts.push([tx, ty]);
    x.strokeStyle = '#b89a66'; x.lineWidth = Math.max(1.5, 5 * z); x.lineCap = 'round'; x.lineJoin = 'round';
    x.beginPath(); pts.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); x.stroke();
    netShape(x, nx, ny, w, h, 6, t);
    // drops falling from the wet net while it crosses the gap
    if (n.u > 0.2 && n.u < 0.9) for (let k = 0; k < 6; k++) { const ph = ((t * 1.7 + k / 6) % 1); x.fillStyle = K.rgba('#d8ecf4', 0.7 * (1 - ph)); x.beginPath(); x.arc(nx + (k - 3) * w * 0.12, ny + ph * 80 * z, 2.5 * z, 0, K.TAU); x.fill(); }
    return;
  }
  const [hx, hy] = S(cam, HEAP.X, HEAP.Y);
  const fishLeft = Math.max(0, 7 - Math.floor((Math.min(t, 26) - 21.6) / 1.4));
  netShape(x, hx, hy, 230 * z, 46 * z, fishLeft, t, 3);
  const [bx, by] = S(cam, FBASKET.X, FBASKET.Y);
  basketShape(x, bx, by - 30 * z, 100 * z, Math.min(8, 1 + Math.floor((Math.min(t, 26) - 21.6) / 1.4)));
}
function foreground(x, cam, t, P) {
  if (!cam.fg) return;
  const p = 1.4, k = cam.z * 1.45, base = K.mix('#4a3c2e', '#14162a', P.night);
  soft(x, 0.33, (x) => {
    for (const X of [-1250, -650, -60, 520]) {
      const sx = cam.cx + (X - cam.x * p) * k, by = K.H + 40;
      if (sx < -300 || sx > K.W + 300) continue;
      // a thick mooring post close to the lens with a rope coiled round it
      x.fillStyle = base; x.beginPath(); x.roundRect(sx - 70, by - 520, 140, 600, 30); x.fill();
      x.fillStyle = K.shade(base, 0.12); x.beginPath(); x.ellipse(sx, by - 520, 70, 22, 0, 0, K.TAU); x.fill();
      x.strokeStyle = K.mix('#8a7450', '#2a2a3a', P.night); x.lineWidth = 16;
      for (let r = 0; r < 4; r++) { x.beginPath(); x.ellipse(sx, by - 300 + r * 22, 78, 18, 0, 0, Math.PI); x.stroke(); }
    }
  });
}

// ------------------------------------------------------------------ rendering one shot
function gradeLayer(col) {
  if (col === '#ffffff') return;
  MSKX.globalCompositeOperation = 'copy'; MSKX.drawImage(TL, 0, 0);
  TLX.globalCompositeOperation = 'multiply'; TLX.fillStyle = col; TLX.fillRect(0, 0, K.W, K.H);
  TLX.globalCompositeOperation = 'destination-in'; TLX.drawImage(MSK, 0, 0);
  TLX.globalCompositeOperation = 'source-over';
}
function soft(dst, q, fn) {
  LOX.setTransform(1, 0, 0, 1, 0, 0); LOX.globalAlpha = 1; LOX.globalCompositeOperation = 'source-over'; LOX.clearRect(0, 0, LO.width, LO.height);
  LOX.setTransform(q, 0, 0, q, 0, 0); fn(LOX); LOX.setTransform(1, 0, 0, 1, 0, 0);
  dst.save(); dst.imageSmoothingEnabled = true; dst.imageSmoothingQuality = 'high';
  dst.drawImage(LO, 0, 0, K.W * q, K.H * q, 0, 0, K.W, K.H); dst.restore();
}
function renderShot(ctx, t, cam) {
  const P = tod(t);
  sky(ctx, t, P, cam);
  const q = cam.dof ? 0.25 : 0;
  const back = (c) => { far(c, cam, P, t); sea(c, cam, t, P); midTown(c, cam, t, P); };
  if (q) soft(ctx, q, back); else back(ctx);
  const x = TLX;
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, K.W, K.H);
  const A = stateA(t), B = stateB(t);
  if (q) soft(x, 0.5, (c) => boats(c, cam, t, P, A, B)); else boats(x, cam, t, P, A, B);
  const quay = (c) => { ground(c, cam, t, P); kerb(c, cam); facades(c, cam); };
  if (q) soft(x, 0.5, quay); else quay(x);
  const items = PROPS.map((p) => ({ prop: (c, cm) => prop(c, cm, p, t), Y: p.Y }));
  items.push({ prop: (c, cm) => haulProps(c, cm, t, A, B), Y: t < 21.6 ? GY + 1 : GY + 60 });
  if (t < 24.6 || t >= 41.0) for (const p of PASSERS) { const s = passerState(p, t); if (s) items.push(s); }
  for (const a of [A, B]) if (a.on && !a.inBoat) items.push(a);
  items.sort((p, q2) => p.Y - q2.Y);
  for (const a of items) { if (a.prop) a.prop(x, cam); else drawActor(x, cam, a, P); }
  foreground(x, cam, t, P);
  K.motes(x, t, { n: 36, y0: 300, y1: 1800, col: '#fff0d0', a: 0.3 * P.dust, r: [1.2, 3.2], rise: 6, seed: 29, sway: 60 });
  gradeLayer(P.grade);
  ctx.drawImage(TL, 0, 0);
  lights(ctx, cam, t, P);
}
function lights(ctx, cam, t, P) {
  if (P.win > 0.02) {
    for (const w of WINS) {
      if (!w.lit) continue;
      const [wx, wy, z] = S(cam, w.X, w.Y); if (wx < -100 || wx > K.W + 100) continue;
      const fl = 0.85 + 0.15 * Math.sin(t * (2 + 3 * w.k) + w.k * 9), on = P.win * (w.house === 'mosque' ? 1 : K.sstep(w.k * 0.6, w.k * 0.6 + 0.3, P.win + 0.25));
      const rw = w.w * z * 0.8, rh = w.h * z * 0.8;
      ctx.save(); ctx.globalAlpha = 0.78 * on * fl; ctx.fillStyle = '#ffc878'; ctx.fillRect(wx - rw / 2, wy - rh / 2, rw, rh); ctx.restore();
      K.glow(ctx, wx, wy, 90 * z, '#ffb25a', 0.42 * on * fl);
    }
    // the open door of the mosque spills its lamp light on the quay
    const [dx, dy, z] = S(cam, DOOR_X, BASE - 90);
    if (dx > -300 && dx < K.W + 300) { K.glow(ctx, dx, dy, 260 * z, '#ffb860', 0.5 * P.win); K.glow(ctx, dx, S(cam, DOOR_X, GY)[1], 300 * z, '#ffa850', 0.25 * P.win, 'lighter', 0.3); }
  }
  if (P.win > 0.05) for (const b of BOATS) {
    if (b.mine) continue;
    const bb = bob(b, t), [lx, ly, z] = S(cam, b.X - b.L * 0.44, WL + bb.dy - b.H * 1.25);
    if (lx < -100 || lx > K.W + 100) continue;
    const fl = 0.9 + 0.1 * Math.sin(t * 9 + b.seed);
    ctx.fillStyle = K.rgba('#3a2a1c', 0.9); ctx.fillRect(lx - 1.5 * z, ly - 34 * z, 3 * z, 30 * z);
    ctx.fillStyle = K.rgba('#ffd890', fl * P.win); ctx.beginPath(); ctx.roundRect(lx - 8 * z, ly - 10 * z, 16 * z, 20 * z, 4 * z); ctx.fill();
    K.glow(ctx, lx, ly, 120 * z, '#ffb860', 0.5 * fl * P.win);
    K.glow(ctx, lx, S(cam, 0, WL + 20)[1], 90 * z, '#ffb860', 0.18 * fl * P.win, 'lighter', 0.25);
  }
  if (P.sunA > 0.05 && P.gold > 0.05) K.glow(ctx, sunX(P, cam), cam.hz - P.sunY * 0.6, 900, '#ffcf96', 0.14 * P.gold * P.sunA, 'lighter', 0.8);
}
function draw(ctx, t) {
  const i = shotAt(t), sh = SHOTS[i];
  renderShot(ctx, t, camOf(i, t));
  if (sh.fade && i > 0 && t < sh.a + sh.fade) {
    if (FZ_KEY !== i - 1) {
      const tf = sh.a - 1 / 60, c = camOf(i - 1, tf);
      FZX.setTransform(1, 0, 0, 1, 0, 0); FZX.globalAlpha = 1; FZX.globalCompositeOperation = 'source-over'; FZX.filter = 'none';
      FZX.fillStyle = '#000'; FZX.fillRect(0, 0, K.W, K.H);
      renderShot(FZX, tf, c); FZ_KEY = i - 1;
    }
    ctx.save(); ctx.globalAlpha = 1 - K.ease.inOutSine(K.prog(t, sh.a, sh.a + sh.fade)); ctx.drawImage(FZ, 0, 0); ctx.restore();
  }
}

// ------------------------------------------------------------------ labels
function headPoint(a, cam) {
  const [x, y, z] = S(cam, a.X, a.Y), s = MH * z * (a.sc || 1);
  const up = a.pose && a.pose.mode === 'sit' ? 0.62 : 1.0;
  return [x + (Math.sign(a.facing) || 1) * 0.02 * s, y - up * s - 26];
}
function labelAt(key, t) {
  const cam = camAt(t);
  if (key === 'love' || key === 'tell') { const A = stateA(t); if (!A.on || A.inBoat) return [540, 700]; const p = headPoint(A, cam); return [p[0], K.clamp(p[1] - 10, 330, 1500)]; }
  if (key === 'full') {
    const mb = myBoat(t), [sx, sy, sc] = mb.d > 0 ? boatScr(cam, mb.X, mb.d) : S(cam, mb.X, WL);
    return [sx, K.clamp(sy - 420 * sc - 40, 330, 1400)];
  }
  return null;
}

export default {
  style: 'story_harbour', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 250, bottom: 880 }, hookBias: 0.1,
  endRegion: { top: 240, bottom: 1180 }, endBias: 0.25,
  scrim: 0.34, vignette: 0.5, grain: 0.045,
};
