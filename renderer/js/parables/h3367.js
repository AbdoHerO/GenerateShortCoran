// h3367 «هل تنصرون وترزقون إلا بضعفائكم» (al-Bukhari 2896) : STORY EPISODE for a SAYING.
// The film shows one harvest day in an oasis village in which men act on the teaching, built only from the hadith's words
// and its HadeethEnc explanation and lessons (no named people, no claim of a historical event; the narrator line that names
// its narrator plays over the landscape only, and no figure stands for anyone it names):
//   «هل تنصرون وترزقون إلا بضعفائكم بدعواتهم وصلاتهم وإخلاصهم؛ فهم غالبًا أشد إخلاصًا في الدعاء، وأكثر خشوعًا في العبادة»;
//   lessons: «الحض على التواضع ومنع الترفُّع على الآخرين»، «إن كان القوي يترجح بفضل شجاعته، فإن الضعيف يترجح بفضل دعائه
//   وإخلاصه»، «الحث على الإحسان إلى الفقراء وإعطائهم حقوقهم».
// Shots:
//   0  cover: under a palm at the edge of the golden field, the strong farmer sits beside the weak old man and hands him
//      half of his bread, a sack of wheat between them;
//   1  dawn over the wheat field and the village (the narrator line); morning: the farmer and two workers come to the field;
//   2  «هل تنصرون»: the farmer, strong, swings a heavy sack onto his shoulder and carries it to the threshing floor;
//   3  «وترزقون»: grain pours from a basket into a sack; the golden heap and the row of full sacks (the provision);
//   4  «إلا بضعفائكم»: the weak old man, alone on his mat under the palm at the field's edge, raises his hands in
//      supplication; close, then the pull-back shows the harvest beyond him;
//   5  the farmer sees him, takes a full sack and a loaf, walks over, greets him, lays the sack before him and sits down
//      beside him on the ground (humility; giving the poor their right); the old man raises his hands for him;
//   6  golden hour: they share the bread; the camera rises over the field (the hadith pages and the source over this shot).
// Adult men only, faceless, distinct looks: A farmer = broad, teal robe, sleeves rolled, white turban, black beard;
// W old man = thin, faded patched robe, cap, white beard, his staff beside him; two workers in tan and sage. Nothing for
// Allah (no light or sign from the sky: the hadith's words are verbatim captions only), never the Prophet ﷺ, no battle.
const MH = 360, GY = 300, BASE = 236, PS = 2;
const STEP = 0.31;
// time map: the dawn landscape (old time 5.0-9.8) is held for DT more seconds so that the whole narrator line plays over
// the landscape only (no figure on screen while it names its narrator); every story time after it moves by DT. The scene
// json is written on the real time line; the shots, the actors and the walks read old times through tw().
const DT = 6.3, DAWN = [5.0, 9.8];
function tw(t) { return t < DAWN[0] ? t : t < DAWN[1] + DT ? DAWN[0] + (t - DAWN[0]) * (DAWN[1] - DAWN[0]) / (DAWN[1] - DAWN[0] + DT) : t - DT; }
let AMB = 0;                                           // real - old: wind, birds, clouds and palms move in real time
const SC = { A: 1.08, W: 0.88, L1: 1.0, L2: 0.98 };
let K, D, TL, TLX, MSK, MSKX, FZ, FZX, LO, LOX, FZ_KEY = -1, CUR_T = 0;
const WALKS = {}, SPR = [], WINS = [];
let MID = [], FARP = [], CLOUD = [], WHEAT = [];

const LOOK = {
  A: { skin: '#c39270', beard: '#221812', robe: '#2f5d6e', wrap: '#f8f3e8', wrapStyle: 'turban', trousers: '#3a3a48', rolled: true },
  W: { skin: '#c4a07e', beard: '#efebe2', robe: '#a08e72', wrap: '#e8e0cc', wrapStyle: 'cap', trousers: '#5a5246' },
  L1: { skin: '#b88a66', beard: '#2c241e', robe: '#a8835a', wrap: '#e8e0d0', wrapStyle: 'cap', trousers: '#4a4a40', rolled: true },
  L2: { skin: '#bf9070', beard: '#4a3a2e', robe: '#7f8b78', wrap: '#ece6d6', wrapStyle: 'turban', trousers: '#54463a', rolled: true },
};

// ------------------------------------------------------------------ the place (world X): the wheat field on the left, the
// harvested ground with the threshing floor, the palm at the field's edge with the old man's mat, his reed hut
const FIELD_X1 = 320;                                  // the standing wheat ends here (harvested beyond)
const HEAP = { X: 690, Y: BASE + 26, w: 300, h: 128 };
const SACKS = [880, 925, 970, 1015];                   // full sacks in a row behind the threshing floor
const SACK_ROW_Y = BASE + 20;
const OPEN_SACK = { X: 892, Y: GY - 10 };              // the sack being filled
const ASACK = { X: 1112, Y: GY - 22 };                 // the farmer's sack, set down after he carried it
const GIFT = { X: 1402, Y: GY - 12 };                  // the sack he lays before the old man
const WX = 1560, AX_SIT = 1330, MAT = { x0: 1250, x1: 1660 };
const PALM_X = 1650;
const FACS = [
  { x0: 1850, w: 300, h: 230, col: '#b89a74', par: 'hut', seed: 50, kind: 'hut', wins: [[236, -150, 'slit']], door: { x: 100, w: 84, h: 160, k: 'wood', col: '#6a5034' } },
  { x0: 2200, w: 380, h: 330, col: '#c8a880', par: 'round', seed: 51, wins: [[90, -240, 'square'], [290, -240, 'square']], door: { x: 160, w: 90, h: 180, k: 'wood', col: '#7a5236' } },
  { x0: 2580, w: 420, h: 400, col: '#d2b08a', par: 'crenel', seed: 52, wins: [[110, -300, 'arch'], [310, -300, 'arch']], door: { x: 170, w: 96, h: 184, k: 'wood', col: '#6d4a30' } },
];
// stooks (standing sheaves) on the harvested ground: [X, Y, scale, p]
const STOOKS = [[390, 196, 0.62, 0.9], [470, 212, 0.7, 0.93], [560, 190, 0.6, 0.9], [1180, 200, 0.62, 0.9], [1270, 214, 0.68, 0.93], [1350, 192, 0.58, 0.9]];
// the rows of standing wheat, far to near: world Y of their foot, parallax depth p, scale
const ROWS = [{ Y: 20, p: 0.6, sc: 0.34, all: 1, tile: 0 }, { Y: 62, p: 0.66, sc: 0.4, all: 1, tile: 2 }, { Y: 104, p: 0.73, sc: 0.48, all: 1, tile: 1 }, { Y: 150, p: 0.8, sc: 0.6 }, { Y: 182, p: 0.86, sc: 0.7 }, { Y: 212, p: 0.92, sc: 0.8 }, { Y: 242, p: 0.97, sc: 0.9 }, { Y: 268, p: 1, sc: 1 }];

// ------------------------------------------------------------------ time of day
const TOD = {
  noon: { top: '#4674b2', mid: '#86afd6', low: '#d3e4ec', hor: '#ece6d6', far: '#a4b0c4', mid1: '#bba48c', hazeC: '#e8e6dc', hazeA: 0.3, ground: '#d6b688', groundD: '#a08058',
    grade: '#ffffff', sunX: 0.3, sunY: 1200, sunA: 0, star: 0, moon: 0, win: 0, dir: -1, rim: '#fff0d0', rimA: 0.4, gold: 0, night: 0, shadowL: 0.35, dust: 0.15 },
  morning2: { top: '#5a83b8', mid: '#9dbcd4', low: '#e9dcc0', hor: '#f3d0a0', far: '#9ea7ba', mid1: '#b59d86', hazeC: '#f0d6b4', hazeA: 0.34, ground: '#d4b286', groundD: '#9c7a56',
    grade: '#fff2e0', sunX: 0.12, sunY: 420, sunA: 1, star: 0, moon: 0, win: 0, dir: -1, rim: '#ffdcaa', rimA: 0.55, gold: 0.2, night: 0, shadowL: 0.9, dust: 0.25 },
  dawn: { top: '#2c3a72', mid: '#6a6c9e', low: '#d89a8e', hor: '#f6c092', far: '#6e6c90', mid1: '#7c6c7c', hazeC: '#e0a890', hazeA: 0.45, ground: '#c8a27e', groundD: '#866650',
    grade: '#e0c0b4', sunX: 0.12, sunY: -30, sunA: 1, star: 0.25, moon: 0, win: 0.3, dir: -1, rim: '#ffc090', rimA: 0.5, gold: 0.7, night: 0.25, shadowL: 1.4, dust: 0 },
  after: { top: '#5980b2', mid: '#a3bacb', low: '#eed4a6', hor: '#f2c084', far: '#a39aa8', mid1: '#b0947a', hazeC: '#f0c890', hazeA: 0.5, ground: '#d2aa7c', groundD: '#987250',
    grade: '#ffe0b8', sunX: 0.88, sunY: 430, sunA: 1, star: 0, moon: 0, win: 0, dir: 1, rim: '#ffc98a', rimA: 0.65, gold: 0.5, night: 0, shadowL: 1.0, dust: 0.6 },
  after2: { top: '#5a7bac', mid: '#a7b4c2', low: '#f0cc98', hor: '#f4b978', far: '#a3949e', mid1: '#ad8f75', hazeC: '#f2c288', hazeA: 0.55, ground: '#d0a678', groundD: '#956f4e',
    grade: '#ffd9ac', sunX: 0.86, sunY: 330, sunA: 1, star: 0, moon: 0, win: 0, dir: 1, rim: '#ffc080', rimA: 0.7, gold: 0.65, night: 0, shadowL: 1.3, dust: 0.6 },
  sunset: { top: '#33457c', mid: '#86699a', low: '#ee9c78', hor: '#ffc583', far: '#7a6688', mid1: '#8c6a6e', hazeC: '#f6ad7c', hazeA: 0.5, ground: '#cea078', groundD: '#8c644c',
    grade: '#f0b088', sunX: 0.84, sunY: 120, sunA: 1, star: 0, moon: 0, win: 0.2, dir: 1, rim: '#ffae6a', rimA: 0.8, gold: 1, night: 0, shadowL: 1.8, dust: 0.35 },
};
const SEG = [
  [0, 5.0, [[0, TOD.after2], [5, TOD.after2]]],
  [5.0, 9.8, [[5.0, TOD.dawn], [9.8, { ...TOD.morning2, sunY: 240 }]]],
  [9.8, 28.4, [[9.8, { ...TOD.morning2, sunY: 240 }], [28.4, TOD.noon]]],
  [28.4, 45.0, [[28.4, TOD.noon], [45.0, TOD.after]]],
  [45.0, 1e9, [[45.0, TOD.after2], [53, TOD.sunset], [70, TOD.sunset]]],
];
function tod(t) { for (const [, b, kf] of SEG) if (t < b) return K.palAt(t, kf); return TOD.sunset; }

// ------------------------------------------------------------------ shots and cameras
const look = (X, Y, z, sy, sx = 540, extra = {}) => ({ x: X, y: Y, z, hy: sy, cx: sx, ...extra });
const kk = (t, kf) => K.keys(t, kf, K.ease.inOutSine);
const SHOTS = [
  // 0 cover: the farmer and the old man under the palm, the bread between them (a slowed moment of shot 6)
  { a: 0, b: 5.0, cam: (t) => look(K.lerp(1450, 1458, t / 5), GY - 0.36 * MH, K.lerp(1.84, 1.94, io(t, 0, 5)), 1410) },
  // 1a dawn over the field and the village
  { a: 5.0, b: 9.8, fade: 0.8, cam: (t) => {
    // landscape only while the narrator line plays (real time): the sunrise over the field, then ears of wheat in the light
    const tr = t + AMB, L = DAWN[1] - DAWN[0] + DT, m = DAWN[0] + (DT > 2 ? L * 0.52 : L);
    if (tr < m) return look(kk(tr, [[5, -1000], [m, -880]]), GY, kk(tr, [[5, 0.86], [m, 0.94]]), kk(tr, [[5, 1520], [m, 1480]]), 540, { dawnfg: 1 });
    return look(kk(tr, [[m, -700], [DAWN[0] + L, -560]]), -140, kk(tr, [[m, 2.5], [DAWN[0] + L, 2.3]]), kk(tr, [[m, 960], [DAWN[0] + L, 990]]));
  } },
  // 1b morning: travelling with the farmer and the workers through the wheat
  { a: 9.8, b: 14.6, fade: 0.6, cam: (t) => look(wX('A', t) + 150, GY, 1.0, 1640, 540, { fg: 1 }) },
  // 2a medium: he swings the heavy sack onto his shoulder
  { a: 14.6, b: 17.8, cam: (t) => look(K.lerp(596, 606, K.prog(t, 14.6, 17.8)), GY - 0.5 * MH, K.lerp(1.66, 1.78, io(t, 14.6, 17.8)), 1220) },
  // 2b wide: he carries it to the threshing floor; a worker brings sheaves
  { a: 17.8, b: 21.6, cam: (t) => look(kk(t, [[17.8, 700], [21.6, 930]]), GY, kk(t, [[17.8, 0.94], [21.6, 1.0]]), 1660) },
  // 3a close: grain pours into a sack
  { a: 21.6, b: 24.6, cam: (t) => look(K.lerp(818, 824, K.prog(t, 21.6, 24.6)), GY - 0.42 * MH, K.lerp(2.3, 2.46, io(t, 21.6, 24.6)), 1160) },
  // 3b crane: the heap and the row of full sacks
  { a: 24.6, b: 28.4, cam: (t) => look(kk(t, [[24.6, 860], [28.4, 900]]), GY, kk(t, [[24.6, 0.92], [28.4, 0.8]]), kk(t, [[24.6, 1560], [28.4, 1720]])) },
  // 4a the old man under the palm, raising his hands
  { a: 28.4, b: 31.8, fade: 0.6, cam: (t) => look(K.lerp(1540, 1548, K.prog(t, 28.4, 31.8)), GY - 0.3 * MH, K.lerp(1.86, 1.98, io(t, 28.4, 31.8)), 1300) },
  // 4b close on him, then the pull-back over the harvest beyond
  { a: 31.8, b: 35.8, cam: (t) => look(kk(t, [[31.8, 1520], [33.2, 1520], [35.8, 1260]]), kk(t, [[31.8, GY - 0.6 * MH], [33.2, GY - 0.6 * MH], [35.8, GY]]), kk(t, [[31.8, 2.6], [33.2, 2.75], [35.8, 0.8]]), kk(t, [[31.8, 1080], [33.2, 1070], [35.8, 1700]])) },
  // 5a medium: the farmer sees him; he takes up a sack
  { a: 35.8, b: 37.6, cam: (t) => look(K.lerp(1090, 1100, K.prog(t, 35.8, 37.6)), GY - 0.5 * MH, K.lerp(1.56, 1.64, io(t, 35.8, 37.6)), 1220) },
  // 5b travelling: he walks over to the old man
  { a: 37.6, b: 40.0, cam: (t) => look(K.lerp(wX('A', t) + 160, 1460, io(t, 38.6, 40)), GY, K.lerp(1.04, 1.2, io(t, 37.6, 40)), K.lerp(1660, 1560, io(t, 38.6, 40))) },
  // 5c two-shot: the greeting, the sack laid before him, he sits down beside him; the old man raises his hands for him
  { a: 40.0, b: 45.0, cam: (t) => look(K.lerp(1452, 1458, K.prog(t, 40, 45)), GY - 0.4 * MH, K.lerp(1.5, 1.64, io(t, 40, 45)), 1300) },
  // 6 golden hour: they share the bread; the camera rises over the field (the pages come over this shot)
  { a: 45.0, b: 1e9, fade: 0.8, cam: (t) => look(kk(t, [[45, 1456], [49, 1440], [56, 1260], [61, 1240]]), kk(t, [[45, GY - 0.38 * MH], [49, GY - 0.36 * MH], [54, GY]]), kk(t, [[45, 1.66], [49, 1.5], [55, 0.8], [61, 0.76]]), kk(t, [[45, 1310], [49, 1360], [55, 1710], [61, 1730]])) },
];
function shotAt(t) { for (let i = SHOTS.length - 1; i >= 0; i--) if (t >= SHOTS[i].a) return i; return 0; }
function camAt(t) { const c = SHOTS[shotAt(t)].cam(t); c.hz = c.hy + (-40 - c.y) * c.z; return c; }

// ------------------------------------------------------------------ setup
function paintWheat(seed, colA, colB) {
  const w = 900, h = 190, [c, x] = K.mk(w * PS, (h + 30) * PS);
  x.setTransform(PS, 0, 0, PS, 0, (h + 24) * PS);
  const g = x.createLinearGradient(0, -h * 0.8, 0, 0);
  g.addColorStop(0, K.rgba(K.shade(colA, -0.2), 0)); g.addColorStop(0.45, K.rgba(K.shade(colA, -0.28), 0)); g.addColorStop(0.75, K.rgba(K.shade(colA, -0.32), 0.75)); g.addColorStop(1, K.shade(colA, -0.45));
  x.fillStyle = g; x.fillRect(0, -h * 0.8, w, h * 0.8 + 6);
  for (let i = 0; i < 1500; i++) {
    const sx = K.rnd(i, seed) * w, hh = h * (0.55 + 0.45 * Math.pow(K.rnd(i, seed + 1), 0.6)), lean = (K.rnd(i, seed + 2) - 0.5) * 16;
    const col = K.mix(colA, colB, K.rnd(i, seed + 3)), dk = K.shade(col, -0.18 - 0.2 * K.rnd(i, seed + 4));
    for (const ox of [0, -w, w]) {
      const X = sx + ox; if (X < -30 || X > w + 30) continue;
      x.strokeStyle = dk; x.lineWidth = 1.5;
      x.beginPath(); x.moveTo(X, 0); x.quadraticCurveTo(X + lean * 0.25, -hh * 0.5, X + lean, -hh); x.stroke();
      x.save(); x.translate(X + lean, -hh); x.rotate(lean * 0.025);
      x.fillStyle = col; x.beginPath(); x.ellipse(0, -9, 3.1, 10.5, 0, 0, K.TAU); x.fill();
      x.fillStyle = K.shade(col, 0.18); x.beginPath(); x.ellipse(-0.9, -11, 1.2, 6, 0, 0, K.TAU); x.fill();
      x.strokeStyle = K.rgba(K.shade(colB, 0.2), 0.55); x.lineWidth = 0.7;
      for (let a = -2; a <= 2; a++) { x.beginPath(); x.moveTo(a * 0.9, -16); x.lineTo(a * 3.2, -30 - Math.abs(a) * 2); x.stroke(); }
      x.restore();
    }
  }
  return { c, w, h, top: h + 24 };
}
function setup(k, d) {
  K = k; D = d;
  for (const e of D.sfx || []) {
    if (e.type !== 'steps' || !e.who) continue;
    const sc = SC[e.who] || 1;
    (WALKS[e.who] = WALKS[e.who] || []).push({ a: tw(e.start), b: tw(e.end), x0: e.x0, dir: e.dir, sc, V: (STEP * MH * sc) / e.period, at: tw(e.at ?? e.start) });
  }
  for (const w of Object.values(WALKS)) w.sort((p, q) => p.at - q.at);
  [TL, TLX] = K.mk(K.W, K.H); [MSK, MSKX] = K.mk(K.W, K.H); [FZ, FZX] = K.mk(K.W, K.H); [LO, LOX] = K.mk(K.W / 2, K.H / 2);
  for (const f of FACS) SPR.push(paintFacade(f));
  WHEAT.push(paintWheat(61, '#d9ad52', '#f2d58a'), paintWheat(62, '#cfa24a', '#ecc978'), paintWheat(63, '#9aa452', '#c9cc7a'));
  let X = -3600, i = 0;
  while (X < 4200) {
    const r = K.rnd(i, 3);
    let type = r < 0.45 ? 'house' : r < 0.85 ? 'palm' : 'house2';
    if (i === 14) type = 'minaret';
    if (i === 9 || i === 24) type = 'dome';
    const w = type === 'palm' ? 60 : type === 'minaret' ? 230 : K.rr(i, 4, 120, 220);
    MID.push({ X, w, h: type === 'palm' ? K.rr(i, 5, 260, 380) : type === 'minaret' ? 150 : K.rr(i, 5, 90, 220), type, k: K.rr(i, 6, -0.07, 0.07), i });
    X += (type === 'palm' ? K.rr(i, 7, 50, 140) : w * K.rr(i, 8, 0.8, 1.2));
    i++;
  }
  for (const [lit, sh] of [['#fffaf2', '#c3cddd'], ['#ffdcb0', '#c08a96'], ['#334070', '#151c3c']]) {
    const [c, x] = K.mk(2400, 820);
    for (let i = 0; i < 15; i++) {
      const cx = K.rnd(i, 411) * 2400, cy = 140 + Math.pow(K.rnd(i, 412), 0.8) * 600, L = 260 + K.rnd(i, 413) * 520, T = 26 + K.rnd(i, 414) * 40 * (cy / 820 + 0.4);
      for (let k = 0; k < 60; k++) {
        const u = K.rnd(i * 97 + k, 405) - 0.5, v = K.rnd(i * 97 + k, 406), dx = u * L, bump = Math.cos(u * Math.PI) * T;
        const yy = cy - v * bump, col = K.mix(sh, lit, Math.pow(v, 0.7));
        for (const ox of [0, 2400, -2400]) K.dab(x, cx + dx + ox, yy, 50 + K.rnd(i * 97 + k, 407) * 140 * Math.cos(u * 2.6), 6 + 14 * K.rnd(i * 97 + k, 408), (K.rnd(i * 97 + k, 409) - 0.5) * 0.06, col, 0.35, i * 1000 + k, 4);
      }
    }
    CLOUD.push(c);
  }
  for (let j = 0; j < 60; j++) FARP.push({ X: -3600 + j * 150 + K.rr(j, 9, -40, 40), h: K.rr(j, 10, 70, 140), i: j });
}

// ------------------------------------------------------------------ painting a facade (once, at PS x resolution)
function wallPath(x, f, wob) {
  const w = f.w, h = f.h;
  x.beginPath(); x.moveTo(-2, 4);
  x.lineTo(-1, -h * 0.5);
  if (f.par === 'hut') {
    for (let u = 0; u <= w; u += 8) x.lineTo(u, -h + 6 * Math.sin(u / 37 + f.seed) + 4 * (K.rnd(u, f.seed) - 0.5));
  } else if (f.par === 'ruin') {
    for (let u = 0; u <= w; u += 10) x.lineTo(u, -h + (u > w * 0.55 ? 40 + 30 * K.rnd(u, f.seed) : 4 * K.rnd(u, f.seed)) + (u > w * 0.8 ? 30 : 0));
  } else {
    x.lineTo(2, -h + 2);
    for (let u = 2; u <= w - 2; u += 12) x.lineTo(u, -h + wob * (K.rnd(u, f.seed) - 0.5));
    x.lineTo(w - 2, -h + 2);
  }
  x.lineTo(w + 1, -h * 0.5); x.lineTo(w + 2, 4); x.closePath();
}
function paintFacade(f) {
  const pad = 40, top = 90, w = f.w, h = f.h;
  const [c, x] = K.mk((w + 2 * pad) * PS, (h + top + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, (h + top) * PS);   // origin: bottom-left of the wall (on BASE), y up negative
  const col = f.col, S = f.seed;
  // wall
  const g = x.createLinearGradient(0, -h, 0, 0);
  g.addColorStop(0, K.shade(col, 0.08)); g.addColorStop(0.7, col); g.addColorStop(1, K.shade(col, -0.16));
  wallPath(x, f, 3); x.fillStyle = g; x.fill();
  x.save(); wallPath(x, f, 3); x.clip();
  for (let i = 0; i < (w * h) / 260; i++) {
    const cx = K.rnd(i, S) * w, cy = -K.rnd(i, S + 1) * h;
    K.dab(x, cx, cy, 18 + K.rnd(i, S + 2) * 60, 3 + K.rnd(i, S + 3) * 7, (K.rnd(i, S + 4) - 0.5) * 0.25, K.shade(col, (K.rnd(i, S + 5) - 0.5) * 0.18), 0.32, i + S * 1000, 3);
  }
  // plaster fallen off: patches of mud bricks (more on poor walls)
  const nPatch = f.kind === 'hut' ? 7 : f.kind === 'wall' ? 3 : 2;
  for (let p = 0; p < nPatch; p++) {
    const px = K.rr(p, S + 6, 20, w - 80), py = -K.rr(p, S + 7, 30, h - 60), pw = K.rr(p, S + 8, 40, 90), ph = K.rr(p, S + 9, 24, 50);
    x.save(); x.beginPath(); x.ellipse(px + pw / 2, py, pw / 2, ph / 2, 0, 0, K.TAU); x.clip();
    x.fillStyle = K.shade(col, -0.12); x.fillRect(px, py - ph, pw, ph * 2);
    x.strokeStyle = K.rgba(K.shade(col, -0.4), 0.55); x.lineWidth = 1.4;
    for (let r = 0; r < 5; r++) {
      const yy = py - ph / 2 + r * 11; x.beginPath(); x.moveTo(px, yy); x.lineTo(px + pw, yy); x.stroke();
      for (let b = 0; b < 5; b++) { const xx = px + ((b + (r % 2) * 0.5) * pw) / 4; x.beginPath(); x.moveTo(xx, yy); x.lineTo(xx, yy + 11); x.stroke(); }
    }
    x.restore();
  }
  // grime at the foot of the wall, rain streaks under the roof
  const gg = x.createLinearGradient(0, -60, 0, 0); gg.addColorStop(0, K.rgba('#3a2414', 0)); gg.addColorStop(1, K.rgba('#3a2414', 0.32));
  x.fillStyle = gg; x.fillRect(-4, -60, w + 8, 64);
  for (let s = 0; s < w / 30; s++) {
    const sx = K.rr(s, S + 10, 6, w - 6), L = K.rr(s, S + 11, 30, 120);
    const sg = x.createLinearGradient(0, -h + 20, 0, -h + 20 + L); sg.addColorStop(0, K.rgba('#5a3e28', 0.16)); sg.addColorStop(1, K.rgba('#5a3e28', 0));
    x.fillStyle = sg; x.fillRect(sx, -h + 20, K.rr(s, S + 12, 3, 9), L);
  }
  // cracks (poor walls)
  if (f.kind === 'hut' || f.kind === 'wall' || f.poor) {
    x.strokeStyle = K.rgba('#3a2414', 0.55); x.lineWidth = 1.6;
    for (let q = 0; q < 6; q++) {
      let cx = K.rr(q, S + 13, 10, w - 10), cy = -K.rr(q, S + 14, 20, h - 30);
      x.beginPath(); x.moveTo(cx, cy);
      for (let st = 0; st < 6; st++) { cx += K.rr(q * 7 + st, S + 15, -10, 10); cy += K.rr(q * 7 + st, S + 16, 8, 18); x.lineTo(cx, cy); }
      x.stroke();
    }
  }
  // the edges: lit left, shaded right; a soft shadow under the parapet
  const eg = x.createLinearGradient(0, 0, w, 0);
  eg.addColorStop(0, K.rgba('#fff4dc', 0.16)); eg.addColorStop(0.08, K.rgba('#fff4dc', 0)); eg.addColorStop(0.9, K.rgba('#2a1a10', 0)); eg.addColorStop(1, K.rgba('#2a1a10', 0.22));
  x.fillStyle = eg; x.fillRect(-4, -h - 10, w + 8, h + 14);
  x.restore();
  // roof edge: crenellations, a flat coping, a rounded mud parapet or palm fronds (hut)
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
  } else if (f.par === 'hut') {
    // a roof of palm fronds and poles: a dark fringe hanging over the wall
    for (let u = -10; u < w + 12; u += 5) {
      const L = 16 + 14 * K.rnd(u, S + 20), yb = -h + 4 * Math.sin(u / 37 + S);
      x.strokeStyle = K.shade('#8a6a42', (K.rnd(u, S + 21) - 0.5) * 0.3); x.lineWidth = 3;
      x.beginPath(); x.moveTo(u, yb - 16); x.quadraticCurveTo(u + 3, yb - 4, u + (K.rnd(u, S + 22) - 0.5) * 6, yb + L - 10); x.stroke();
    }
    x.fillStyle = '#6a5034';
    for (let u = 20; u < w; u += 52) { x.beginPath(); x.roundRect(u, -h - 10, 9, 13, 3); x.fill(); }
  }
  // wooden beam ends (vigas) under the roof line
  if (f.par !== 'hut' && f.par !== 'ruin' && f.kind !== 'wall') {
    for (let u = 22; u < w - 16; u += 40) {
      x.fillStyle = K.rgba('#2a1a10', 0.25); x.fillRect(u + 2, -h + 30, 11, 10);
      x.fillStyle = '#6e4c30'; x.beginPath(); x.roundRect(u, -h + 26, 11, 9, 3); x.fill();
    }
  }
  // windows
  for (const wd of f.wins || []) paintWindow(x, f, wd);
  if (f.niche) { // a small lamp niche
    const [nx, ny] = f.niche;
    x.fillStyle = K.shade(col, -0.35); x.beginPath(); x.moveTo(nx - 14, ny); x.lineTo(nx - 14, ny - 26); x.arc(nx, ny - 26, 14, Math.PI, 0); x.lineTo(nx + 14, ny); x.closePath(); x.fill();
    x.fillStyle = '#8a5a34'; x.beginPath(); x.ellipse(nx, ny - 5, 9, 4, 0, 0, K.TAU); x.fill();
  }
  // doors
  const dr = f.door;
  if (dr) {
    const { x: dx, w: dw, h: dh } = dr, r = dw / 2;
    const arch = () => { x.beginPath(); x.moveTo(dx, 0); x.lineTo(dx, -dh + r); x.arc(dx + r, -dh + r, r, Math.PI, 0); x.lineTo(dx + dw, 0); x.closePath(); };
    // frame (lighter plaster band) and the dark recess
    x.save(); x.translate(dx + r, -dh / 2); x.scale(1.14, 1.06); x.translate(-(dx + r), dh / 2);
    arch(); x.fillStyle = K.shade(col, 0.12); x.fill(); x.restore();
    arch(); x.fillStyle = '#24170f'; x.fill();
    if (dr.k === 'wood') {
      x.save(); arch(); x.clip();
      x.fillStyle = dr.col; x.fillRect(dx, -dh - 4, dw, dh + 4);
      x.strokeStyle = K.rgba('#000000', 0.25); x.lineWidth = 1.6;
      for (let u = dx + dw / 5; u < dx + dw; u += dw / 5) { x.beginPath(); x.moveTo(u, -dh); x.lineTo(u, 0); x.stroke(); }
      x.fillStyle = K.rgba('#1a120c', 0.6);
      for (const yy of [-dh * 0.7, -dh * 0.4, -dh * 0.12]) for (let u = dx + 10; u < dx + dw - 6; u += 14) { x.beginPath(); x.arc(u, yy, 1.8, 0, K.TAU); x.fill(); }
      const sh = x.createLinearGradient(dx, 0, dx + dw, 0); sh.addColorStop(0, K.rgba('#000000', 0.28)); sh.addColorStop(0.3, K.rgba('#000000', 0)); sh.addColorStop(1, K.rgba('#000000', 0.12));
      x.fillStyle = sh; x.fillRect(dx, -dh, dw, dh);
      x.restore();
      x.fillStyle = '#3a2a1c'; x.beginPath(); x.arc(dx + dw * 0.78, -dh * 0.45, 3.2, 0, K.TAU); x.fill();
    } else {
      // the recess of an opening door: a little warm light inside
      const ig = x.createLinearGradient(0, -dh, 0, 0); ig.addColorStop(0, '#1c120c'); ig.addColorStop(1, '#3a2618');
      x.save(); arch(); x.clip(); x.fillStyle = ig; x.fillRect(dx, -dh, dw, dh); x.restore();
    }
    // threshold stone
    x.fillStyle = K.shade(col, -0.22); x.beginPath(); x.roundRect(dx - 8, -6, dw + 16, 8, 3); x.fill();
  }
  if (f.kind === 'shop') paintShopFront(x, f);
  if (f.plant) {     // a potted plant by the blue door
    const px = f.door.x + f.door.w + 34;
    x.fillStyle = '#a65a36'; x.beginPath(); x.moveTo(px - 16, -34); x.lineTo(px + 16, -34); x.lineTo(px + 11, 0); x.lineTo(px - 11, 0); x.closePath(); x.fill();
    for (let l = 0; l < 9; l++) { const a = -Math.PI / 2 + (l / 8 - 0.5) * 2.2; x.strokeStyle = l % 2 ? '#4f7a3c' : '#3d6a30'; x.lineWidth = 5; x.lineCap = 'round'; x.beginPath(); x.moveTo(px, -36); x.quadraticCurveTo(px + Math.cos(a) * 20, -36 + Math.sin(a) * 34, px + Math.cos(a) * 34, -36 + Math.sin(a) * 40); x.stroke(); }
  }
  return { c, f, pad, top, X0: f.x0 - pad, Y0: BASE - h - top, w: w + 2 * pad, h: h + top + 6 };
}
function paintWindow(x, f, wd) {
  const [cx, cy, kind, ww = 0, wh = 0, shutter = '#6e4a2c'] = wd, S = f.seed;
  const dark = '#22160e';
  let rect;
  if (kind === 'tri') {
    x.fillStyle = dark;
    for (let k = -1; k <= 1; k++) { x.beginPath(); x.moveTo(cx + k * 22 - 7, cy + 8); x.lineTo(cx + k * 22, cy - 8); x.lineTo(cx + k * 22 + 7, cy + 8); x.closePath(); x.fill(); }
    rect = [cx - 30, cy - 10, 60, 20];
  } else if (kind === 'slit') {
    x.fillStyle = dark; x.beginPath(); x.roundRect(cx - 6, cy - 22, 12, 44, [6, 6, 1, 1]); x.fill();
    rect = [cx - 6, cy - 22, 12, 44];
  } else if (kind === 'square') {
    x.fillStyle = K.shade(f.col, 0.1); x.fillRect(cx - 30, cy - 30, 60, 60);
    x.fillStyle = dark; x.fillRect(cx - 24, cy - 24, 48, 48);
    x.strokeStyle = '#5a3c24'; x.lineWidth = 3; for (let k = -1; k <= 1; k++) { x.beginPath(); x.moveTo(cx + k * 12, cy - 24); x.lineTo(cx + k * 12, cy + 24); x.stroke(); }
    x.fillStyle = '#6a4a30'; x.fillRect(cx - 30, cy + 24, 60, 6);
    rect = [cx - 24, cy - 24, 48, 48];
  } else if (kind === 'arch') {
    const w2 = 26, h2 = 62;
    x.fillStyle = K.shade(f.col, 0.1); x.beginPath(); x.roundRect(cx - w2 - 6, cy - h2 / 2 - 6, 2 * w2 + 12, h2 + 12, [w2 + 6, w2 + 6, 2, 2]); x.fill();
    x.fillStyle = dark; x.beginPath(); x.roundRect(cx - w2, cy - h2 / 2, 2 * w2, h2, [w2, w2, 1, 1]); x.fill();
    // shutters, half open
    x.fillStyle = shutter;
    x.beginPath(); x.roundRect(cx - w2 - 16, cy - h2 / 2 + 10, 14, h2 - 10, 2); x.fill();
    x.beginPath(); x.roundRect(cx + w2 + 2, cy - h2 / 2 + 10, 14, h2 - 10, 2); x.fill();
    x.strokeStyle = K.rgba('#000000', 0.25); x.lineWidth = 1.2;
    for (const sx of [cx - w2 - 9, cx + w2 + 9]) for (let k = 0; k < 6; k++) { x.beginPath(); x.moveTo(sx - 5, cy - h2 / 2 + 16 + k * 8); x.lineTo(sx + 5, cy - h2 / 2 + 16 + k * 8); x.stroke(); }
    rect = [cx - w2, cy - h2 / 2, 2 * w2, h2];
  } else if (kind === 'lattice') {
    // a mashrabiya: a wooden box on brackets with a fine lattice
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
    for (const bx of [x0 + 10, x0 + bw - 22]) { x.beginPath(); x.moveTo(bx, y0 + bh); x.lineTo(bx + 12, y0 + bh); x.lineTo(bx + 6, y0 + bh + 22); x.closePath(); x.fill(); }
    rect = [x0 + 8, y0 + 8, bw - 16, bh - 22];
  }
  if (rect) WINS.push({ X: f.x0 + rect[0] + rect[2] / 2, Y: BASE + rect[1] + rect[3] / 2, w: rect[2], h: rect[3], lit: K.rnd(WINS.length, 77) < 0.6, k: K.rnd(WINS.length, 78), kind, house: f.kind });
}
function paintShopFront(x, f) {
  const [o0, o1] = f.open, oh = f.openH;
  // the open front: a deep, warm interior (back wall, two shelves of jars and folded cloth, sacks on the floor)
  x.fillStyle = K.shade(f.col, -0.3); x.fillRect(o0 - 14, -oh - 16, o1 - o0 + 28, oh + 16);
  const ig = x.createLinearGradient(0, -oh, 0, 0); ig.addColorStop(0, '#5a3a24'); ig.addColorStop(1, '#7a5034');
  x.fillStyle = ig; x.fillRect(o0, -oh, o1 - o0, oh);
  x.save(); x.beginPath(); x.rect(o0, -oh, o1 - o0, oh); x.clip();
  for (let i = 0; i < 260; i++) K.dab(x, o0 + K.rnd(i, 31) * (o1 - o0), -K.rnd(i, 32) * oh, 20 + K.rnd(i, 33) * 50, 4 + K.rnd(i, 34) * 6, 0, K.shade('#6a4630', (K.rnd(i, 35) - 0.5) * 0.25), 0.3, i, 3);
  const jarCols = ['#b86a3e', '#a55a34', '#c98a52', '#8e5636', '#d0a066'], clothCols = ['#a8382e', '#2f5d8a', '#d9b45a', '#3d7a5a', '#e9dfc8', '#7a3a6a'];
  for (const [sy, kind] of [[-oh + 92, 'jars'], [-oh + 182, 'cloth']]) {
    x.fillStyle = '#4a2e1c'; x.fillRect(o0 + 6, sy, o1 - o0 - 12, 10);
    x.fillStyle = K.rgba('#000000', 0.25); x.fillRect(o0 + 6, sy + 10, o1 - o0 - 12, 8);
    let u = o0 + 24, n = 0;
    while (u < o1 - 40) {
      if (kind === 'jars') {
        const jw = 26 + 14 * K.rnd(n, 36), jh = 40 + 26 * K.rnd(n, 37), c = jarCols[n % jarCols.length];
        x.fillStyle = c; x.beginPath(); x.ellipse(u + jw / 2, sy - jh * 0.42, jw / 2, jh * 0.42, 0, 0, K.TAU); x.fill();
        x.fillRect(u + jw * 0.32, sy - jh, jw * 0.36, jh * 0.3);
        x.fillStyle = K.shade(c, 0.25); x.beginPath(); x.ellipse(u + jw * 0.35, sy - jh * 0.5, jw * 0.1, jh * 0.18, 0, 0, K.TAU); x.fill();
        u += jw + 12 + 10 * K.rnd(n, 38);
      } else {
        const cw2 = 44 + 10 * K.rnd(n, 39), stack = 2 + Math.floor(3 * K.rnd(n, 40));
        for (let s = 0; s < stack; s++) { x.fillStyle = clothCols[(n + s * 2) % clothCols.length]; x.beginPath(); x.roundRect(u, sy - 15 * (s + 1), cw2, 14, 4); x.fill(); x.fillStyle = K.rgba('#000000', 0.18); x.fillRect(u, sy - 15 * (s + 1) + 10, cw2, 4); }
        u += cw2 + 10;
      }
      n++;
    }
  }
  // sacks and a basket on the floor inside
  for (let s = 0; s < 4; s++) {
    const sx = o1 - 70 - s * 52, sh = 50 + 12 * K.rnd(s, 41);
    x.fillStyle = K.shade('#c2a274', (K.rnd(s, 42) - 0.5) * 0.15);
    x.beginPath(); x.moveTo(sx - 24, 0); x.quadraticCurveTo(sx - 30, -sh * 0.7, sx - 10, -sh); x.lineTo(sx + 10, -sh); x.quadraticCurveTo(sx + 30, -sh * 0.7, sx + 24, 0); x.closePath(); x.fill();
  }
  x.fillStyle = '#9a7040'; x.beginPath(); x.ellipse(o0 + 70, -20, 40, 22, 0, 0, Math.PI, true); x.fill();
  const shg = x.createLinearGradient(0, -oh, 0, -oh + 80); shg.addColorStop(0, K.rgba('#000000', 0.45)); shg.addColorStop(1, K.rgba('#000000', 0));
  x.fillStyle = shg; x.fillRect(o0, -oh, o1 - o0, 80);
  x.restore();
  // the wooden lintel and the posts
  x.fillStyle = '#6e4a2e'; x.fillRect(o0 - 16, -oh - 18, o1 - o0 + 32, 20);
  x.fillRect(o0 - 14, -oh, 14, oh); x.fillRect(o1, -oh, 14, oh);
  x.fillStyle = K.rgba('#000000', 0.2); for (let u = o0 - 10; u < o1 + 10; u += 30) x.fillRect(u, -oh - 16, 2, 16);
}
function sky(ctx, t, P, cam) {
  const hz = cam.hz;
  const g = ctx.createLinearGradient(0, Math.min(0, hz - 1500), 0, hz);
  g.addColorStop(0, P.top); g.addColorStop(0.5, P.mid); g.addColorStop(0.86, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, K.W, Math.max(0, hz + 2));
  ctx.fillStyle = P.hor; ctx.fillRect(0, hz, K.W, K.H - hz);
  // stars and the moon at night
  if (P.star > 0.01) K.stars(ctx, t, { n: 200, y0: 0, y1: hz - 60, a: P.star, seed: 37, ox: -cam.x * 0.02 });
  if (P.moon > 0.01) K.moon(ctx, 880 - cam.x * 0.02, 172, 30, P.moon, { phase: 0.28, side: -1, darkCol: K.mix(P.top, P.mid, 0.4) });
  // the sun
  if (P.sunA > 0.01) {
    const sx = P.sunX * K.W - cam.x * 0.02, sy = hz - P.sunY;
    K.sun(ctx, sx, sy, 34, P.sunA * K.clamp((hz + 30 - sy) / 120), { col: '#fff4d8', halo: K.mix('#ffd9a0', '#ff9a5a', P.gold) });
  }
  // painted clouds: soft horizontal streaks, lit from the sun side
  clouds(ctx, t, P, cam);
}
function clouds(ctx, t, P, cam) {
  const hz = cam.hz, w = 2400, h = 820, sc = 1 + (cam.z - 1) * 0.04, y = hz - 230 - h * sc, off = -(((t * 9 + cam.x * 0.04) % w) + w) % w;
  const wn = P.night, wg = P.gold * (1 - wn);
  ctx.save();
  for (const [c, a] of [[CLOUD[0], 0.85 * (1 - wn)], [CLOUD[1], 0.85 * wg], [CLOUD[2], 0.7 * wn]]) {
    if (a <= 0.01) continue;
    ctx.globalAlpha = a;
    for (let x = off; x < K.W; x += w * sc) ctx.drawImage(c, x, y, w * sc + 1, h * sc);
  }
  ctx.restore();
}
function far(ctx, cam, P) {
  const hz = cam.hz, zp = 1 + (cam.z - 1) * 0.08;
  // distant hills
  ctx.fillStyle = P.far; ctx.beginPath(); ctx.moveTo(0, hz + 4);
  for (let sx = 0; sx <= K.W + 10; sx += 10) { const X = (sx - cam.cx) / zp + cam.x * 0.08; ctx.lineTo(sx, hz - (40 + 90 * K.fbm1(X / 700, 5, 3) + 40 * K.fbm1(X / 210, 6, 2)) * zp); }
  ctx.lineTo(K.W, hz + 4); ctx.closePath(); ctx.fill();
  K.haze(ctx, hz - 10, 70, P.hazeC, P.hazeA);
  // a far palm grove line
  const zp2 = 1 + (cam.z - 1) * 0.22;
  ctx.fillStyle = K.mix(P.far, P.mid1, 0.5);
  for (const p of FARP) {
    const sx = cam.cx + (p.X - cam.x * 0.22) * zp2; if (sx < -60 || sx > K.W + 60) continue;
    palm(ctx, sx, hz + 6, p.h * zp2, 0.6 * Math.sin(p.i), ctx.fillStyle);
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
function midTown(ctx, cam, t, P) {
  const p = 0.5, zp = 1 + (cam.z - 1) * p, base = cam.hz + 30 * zp;
  for (const m of MID) {
    const sx = cam.cx + (m.X - cam.x * p) * zp, w = m.w * zp;
    if (sx + w < -80 || sx > K.W + 80) continue;
    const col = K.shade(P.mid1, m.k), h = m.h * zp;
    ctx.fillStyle = col;
    if (m.type === 'palm') { palm(ctx, sx, base, h, 0.5 * Math.sin(t * 0.7 + m.i), K.shade(K.mix(P.mid1, '#4a5a3a', 0.25 * (1 - P.night)), m.k), col); continue; }
    ctx.fillRect(sx, base - h, w, h + 4);
    if (m.type === 'minaret') {
      // a slim tapering minaret: shaft, a balcony on brackets, a lantern storey and a small cap
      const cxm = sx + w / 2, b0 = base - h, mh = 300 * zp, w0 = 40 * zp, w1 = 30 * zp, lc = K.shade(col, 0.07);
      ctx.fillStyle = lc; ctx.beginPath(); ctx.moveTo(cxm - w0 / 2, b0); ctx.lineTo(cxm - w1 / 2, b0 - mh); ctx.lineTo(cxm + w1 / 2, b0 - mh); ctx.lineTo(cxm + w0 / 2, b0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = K.shade(col, -0.12); ctx.fillRect(cxm + w0 * 0.12, b0 - mh, w0 * 0.38, mh);
      ctx.fillStyle = lc; ctx.fillRect(cxm - w1 / 2 - 12 * zp, b0 - mh - 8 * zp, w1 + 24 * zp, 9 * zp);
      for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(cxm + k * 9 * zp - 3 * zp, b0 - mh + 1); ctx.lineTo(cxm + k * 9 * zp + 3 * zp, b0 - mh + 1); ctx.lineTo(cxm + k * 9 * zp, b0 - mh + 12 * zp); ctx.fill(); }
      ctx.fillRect(cxm - w1 / 2 - 10 * zp, b0 - mh - 22 * zp, 3 * zp, 14 * zp); ctx.fillRect(cxm + w1 / 2 + 7 * zp, b0 - mh - 22 * zp, 3 * zp, 14 * zp);
      ctx.fillRect(cxm - w1 / 2 - 12 * zp, b0 - mh - 24 * zp, w1 + 24 * zp, 3 * zp);
      ctx.fillRect(cxm - w1 * 0.38, b0 - mh - 70 * zp, w1 * 0.76, 62 * zp);
      ctx.beginPath(); ctx.moveTo(cxm - w1 * 0.45, b0 - mh - 70 * zp); ctx.quadraticCurveTo(cxm - w1 * 0.4, b0 - mh - 100 * zp, cxm, b0 - mh - 112 * zp); ctx.quadraticCurveTo(cxm + w1 * 0.4, b0 - mh - 100 * zp, cxm + w1 * 0.45, b0 - mh - 70 * zp); ctx.closePath(); ctx.fill();
      ctx.fillStyle = K.mix(K.shade(col, -0.35), '#ffc070', P.win);
      for (const v of [0.25, 0.55]) { ctx.beginPath(); ctx.roundRect(cxm - 3 * zp, b0 - mh * v - 10 * zp, 6 * zp, 18 * zp, [3 * zp, 3 * zp, 0, 0]); ctx.fill(); }
      ctx.beginPath(); ctx.roundRect(cxm - 4 * zp, b0 - mh - 58 * zp, 8 * zp, 22 * zp, [4 * zp, 4 * zp, 0, 0]); ctx.fill();
      ctx.fillStyle = col;
    }
    if (m.type === 'dome') { ctx.beginPath(); ctx.ellipse(sx + w / 2, base - h, w * 0.32, w * 0.3, 0, Math.PI, 0); ctx.fill(); }
    // crenellations and tiny windows (lit at night)
    for (let u = 4 * zp; u < w - 8 * zp; u += 18 * zp) { ctx.beginPath(); ctx.moveTo(sx + u, base - h); ctx.lineTo(sx + u + 6 * zp, base - h - 12 * zp); ctx.lineTo(sx + u + 12 * zp, base - h); ctx.fill(); }
    const nw = Math.max(1, Math.floor(w / (60 * zp)));
    for (let k = 0; k < nw; k++) {
      const wx = sx + (k + 0.5) * (w / nw), wy = base - h * 0.62, lit = K.rnd(m.i * 7 + k, 91) < 0.5;
      ctx.fillStyle = K.mix(K.shade(col, -0.25), '#ffc070', lit ? P.win : 0); ctx.fillRect(wx - 4 * zp, wy - 8 * zp, 8 * zp, 14 * zp);
      if (lit && P.win > 0.05) K.glow(ctx, wx, wy, 22 * zp, '#ffb860', 0.35 * P.win);
    }
  }
  K.haze(ctx, base - 30 * zp, 90 * zp, P.hazeC, P.hazeA * 0.8);
}

function facades(x, cam) {
  x.imageSmoothingQuality = 'high';
  for (const s of SPR) {
    const [sx, sy, z] = S(cam, s.X0, s.Y0);
    const w = s.w * z, h = s.h * z;
    if (sx > K.W || sx + w < 0) continue;
    x.drawImage(s.c, sx, sy, w, h);
  }
}
// ------------------------------------------------------------------ rendering one shot (camera) at time t
function gradeLayer(col) {
  if (col === '#ffffff') return;
  MSKX.globalCompositeOperation = 'copy'; MSKX.drawImage(TL, 0, 0);
  TLX.globalCompositeOperation = 'multiply'; TLX.fillStyle = col; TLX.fillRect(0, 0, K.W, K.H);
  TLX.globalCompositeOperation = 'destination-in'; TLX.drawImage(MSK, 0, 0);
  TLX.globalCompositeOperation = 'source-over';
}
// depth of field in the close shots: what is out of focus is drawn at a quarter of the resolution, then scaled up
// smoothly (a soft blur at a fraction of the cost of a canvas blur filter)
function soft(dst, q, fn) {
  LOX.setTransform(1, 0, 0, 1, 0, 0); LOX.globalAlpha = 1; LOX.globalCompositeOperation = 'source-over'; LOX.clearRect(0, 0, LO.width, LO.height);
  LOX.setTransform(q, 0, 0, q, 0, 0); fn(LOX); LOX.setTransform(1, 0, 0, 1, 0, 0);
  dst.save(); dst.imageSmoothingEnabled = true; dst.imageSmoothingQuality = 'high';
  dst.drawImage(LO, 0, 0, K.W * q, K.H * q, 0, 0, K.W, K.H); dst.restore();
}
function dust(x, cam, t, P) {
  if (P.dust <= 0.02) return;
  K.motes(x, t, { n: 46, y0: 300, y1: 1800, col: '#fff0d0', a: 0.35 * P.dust, r: [1.2, 3.2], rise: 6, seed: 23, sway: 60 });
}

// ------------------------------------------------------------------ actors
function walkState(who, t) {
  const ws = WALKS[who];
  if (!ws) return { X: 0, walking: null, dir: 1 };
  let cur = null;
  for (const w of ws) if (t >= w.at) cur = w;
  if (!cur) return { X: ws[0].x0, walking: null, dir: ws[0].dir, before: true };
  const tt = K.clamp(t, cur.a, cur.b), X = cur.x0 + cur.dir * cur.V * (tt - cur.a);
  return { X, walking: t > cur.a && t < cur.b ? { dist: (cur.V * (t - cur.a)) / (MH * cur.sc) } : null, dir: cur.dir, w: cur };
}
function wX(who, t) { return walkState(who, t).X; }
const REST = [[-0.02, -0.5], [0.02, -0.49]];
const ARMS = [[0.13, -0.6], [0.16, -0.62]];
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
function turn(t, a, from, to, d = 0.3) {
  if (t <= a) return from; if (t >= a + d) return to;
  const u = (t - a) / d, f = K.lerp(from, to, (1 - Math.cos(Math.PI * u)) / 2);
  return Math.sign(f || to) * Math.max(0.14, Math.abs(f));
}
function toLocal(a, X, Y) { const s = MH * (a.sc || 1), f = Math.sign(a.facing) || 1; return [((X - a.X) / s) * f, (Y - a.Y) / s]; }
const breathe = (t, ph = 0) => 0.004 * Math.sin(t * 1.9 + ph);
// story time of the actors: the cover (t < 5) shows a slowed moment of shot 6 (the bread handed over)
const storyT = (t) => (t < 5.0 ? 46.5 + 0.2 * t : t);
function stand(a, lean, hands, head) { a.pose = K.standPose({ lean, hands, headTilt: head }); return a; }
// bend then kneel, the far hand going to a point (local units), e.g. to take hold of a sack
function kneelAt(k, target, from = REST, head = 0.2) {
  if (k > 0.5) { const p = K.kneelPose({ lean: 0.26, headTilt: head }); p.hands = [target, [target[0] + 0.03, target[1] + 0.03]]; return p; }
  const u = k * 2;
  return K.standPose({ lean: 0.34 * u, headTilt: head * u, hands: [mixP(from[0], [0.2, -0.4], u), mixP(from[1], [0.22, -0.39], u)] });
}
const SACK_H = 100;                                       // world height of a full sack
const LAPA = [[0.16, -0.17], [0.18, -0.16]];
const SHOULDER_HANDS = [[-0.02, -0.8], [0.05, -0.88]];

// A: the farmer (broad; teal robe, sleeves rolled, white turban, black beard)
function stateA(t0) {
  const t = storyT(t0);
  const a = { who: 'A', X: 560, Y: GY, sc: SC.A, facing: 1, look: LOOK.A, on: true };
  let head = breathe(t0), hands = [REST[0], REST[1].slice()];
  if (t < 9.8) { a.on = false; return stand(a, 0, hands, head); }
  if (t < 14.6) {
    // morning: he walks into the field with the workers
    const ws = walkState('A', t); a.X = ws.X;
    if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.05 }) };
    return stand(a, 0.02, hands, head - 0.03);
  }
  if (t < 17.9) {
    // he kneels by the heavy sack, takes hold of it, rises, swings it onto his shoulder
    a.X = 560;
    const top = toLocal(a, 640, GY - 8 - SACK_H + 6);
    const k = io(t, 14.75, 15.05) * (1 - io(t, 15.45, 15.85)), sw = io(t, 15.9, 16.4);
    if (t >= 15.3) { a.sack = 'carry'; a.sackGround = 1 - io(t, 15.45, 15.85); a.sackSh = sw; a.sackFrom = [640, GY - 8]; }
    if (k > 0.004) { a.pose = kneelAt(k, top, REST, 0.22); return a; }
    const strong = 0.03 * Math.sin((t - 16.4) * 4) * io(t, 16.4, 16.6) * (1 - io(t, 17.0, 17.4));
    return stand(a, 0.03 + strong, [mixP([0.2, -0.42], SHOULDER_HANDS[0], sw), mixP([0.22, -0.41], SHOULDER_HANDS[1], sw)], head + 0.06 * (1 - sw) - 0.04 * sw);
  }
  if (t < 24.6) {
    const ws = walkState('A', t); a.X = ws.X;
    if (ws.walking) { const p = K.walkPose(ws.walking.dist, { lean: 0.1 }); p.hands[1] = SHOULDER_HANDS[1]; a.sack = 'carry'; a.sackSh = 1; return { ...a, pose: p }; }
    // he sets it down at the end of the row
    const fromSh = io(t, 20.5, 20.75), k = io(t, 20.62, 20.95) * (1 - io(t, 21.15, 21.5)), set = io(t, 20.85, 21.1);
    if (t < 21.1) { a.sack = 'carry'; a.sackSh = 1 - fromSh; a.sackGround = set; a.sackTo = [ASACK.X, ASACK.Y]; }
    const top = toLocal(a, ASACK.X, ASACK.Y - SACK_H + 6);
    if (k > 0.004) { a.pose = kneelAt(k, top, [mixP(SHOULDER_HANDS[0], [0.2, -0.42], fromSh), mixP(SHOULDER_HANDS[1], [0.22, -0.41], fromSh)], 0.2); return a; }
    if (t < 20.62) return stand(a, 0.05, [mixP(SHOULDER_HANDS[0], [0.2, -0.42], fromSh), mixP(SHOULDER_HANDS[1], [0.22, -0.41], fromSh)], head);
    return stand(a, 0.03, hands, head);
  }
  if (t < 37.6) {
    a.X = 1062;
    if (t < 35.8) {
      // he wipes his brow, looks over the harvest, talks with the worker at the heap
      const wipe = pulse(t, 25.0, 25.35, 25.7, 26.0), talk = pulse(t, 29.0, 29.3, 30.6, 30.9), beat = Math.sin((t - 29) * 2 * Math.PI * 0.8) * 0.03;
      a.facing = t < 26.2 ? 1 : turn(t, 26.2, 1, -1, 0.35);
      return stand(a, 0.02 - 0.03 * wipe, [REST[0], mixP(mixP(REST[1], [0.09, -0.93], wipe), [0.24, -0.6 + beat], talk)], head - 0.1 * wipe - 0.04 * io(t, 26.6, 27.2));
    }
    // he turns and sees the old man under the palm; he takes up the sack (and a loaf on it)
    a.facing = turn(t, 35.9, -1, 1, 0.35);
    const top = toLocal(a, ASACK.X, ASACK.Y - SACK_H + 6);
    const k = io(t, 36.45, 36.75) * (1 - io(t, 37.0, 37.35));
    if (t >= 36.75) { a.sack = 'carry'; a.sackSh = 0; a.sackGround = 1 - io(t, 37.0, 37.35); a.sackFrom = [ASACK.X, ASACK.Y]; a.loaf = true; }
    if (k > 0.004) { a.pose = kneelAt(k, top, REST, 0.18); return a; }
    return stand(a, 0.02, t >= 37 ? [[0.2, -0.42], [0.22, -0.41]] : hands, head - 0.06 * pulse(t, 36.0, 36.2, 36.3, 36.45));
  }
  if (t < 45.0) {
    const ws = walkState('A', t); a.X = ws.X; a.facing = 1;
    if (ws.walking) { const p = K.walkPose(ws.walking.dist, { lean: 0.07, swing: 0.1 }); p.hands = [[0.2, -0.42], [0.22, -0.41]]; a.sack = 'carry'; a.sackSh = 0; a.sackGround = 0; a.loaf = true; return { ...a, pose: p }; }
    // he kneels and lays the sack before the old man, rises, greets him, then sits down on the mat beside him
    a.X = AX_SIT;
    const top = toLocal(a, GIFT.X, GIFT.Y - SACK_H + 6);
    const k = io(t, 39.05, 39.35) * (1 - io(t, 39.75, 40.1)), set = io(t, 39.3, 39.6);
    if (t < 39.6) { a.sack = 'carry'; a.sackSh = 0; a.sackGround = set; a.sackTo = [GIFT.X, GIFT.Y]; a.loaf = true; }
    if (k > 0.004 && t < 40.2) { a.pose = kneelAt(k, top, [[0.2, -0.42], [0.22, -0.41]], 0.2); return a; }
    if (t < 41.0) {
      const greet = pulse(t, 40.25, 40.5, 40.8, 40.98);
      if (t < 39.6) return stand(a, 0.04, [[0.2, -0.42], [0.22, -0.41]], head);
      return stand(a, 0.03, [REST[0], mixP(REST[1], [0.14, -0.98], greet)], head);
    }
    if (t < 41.5) { const k2 = io(t, 41.0, 41.4); a.pose = kneelAt(Math.min(0.49, k2), [0.2, -0.4], REST, 0.1); return a; }
    // sitting: his head bowed and his hand on his chest while the old man raises his hands for him
    a.Y = GY - 4;
    const bow = io(t, 42.2, 42.6) * (1 - io(t, 44.3, 44.8));
    a.pose = K.sitPose({ seat: 0, lean: 0.05 + 0.05 * bow, hands: [LAPA[0], mixP(LAPA[1], [0.07, -0.47], bow)], headTilt: head + 0.16 * bow });
    return a;
  }
  // golden hour: he takes the loaf, breaks it, hands half to the old man; they eat and talk
  a.X = AX_SIT; a.Y = GY - 4;
  const take = io(t, 45.3, 45.7), brk = pulse(t, 45.8, 46.0, 46.15, 46.3), give = io(t, 46.35, 46.9) * (1 - io(t, 47.15, 47.6));
  const eat = pulse(t, 48.2, 48.5, 48.7, 49.0) + pulse(t, 52.6, 52.9, 53.1, 53.4), talk = pulse(t, 49.6, 49.9, 51.0, 51.3), beat = Math.sin((t - 49.6) * 2 * Math.PI * 0.8) * 0.03;
  const loafAt = toLocal(a, GIFT.X, GIFT.Y - SACK_H - 4), meet = toLocal(a, (AX_SIT + WX) / 2 + 22, GY - 0.42 * MH);
  let hn = mixP(LAPA[1], [loafAt[0], loafAt[1]], take * (1 - io(t, 45.7, 45.95)));
  hn = mixP(hn, [0.14, -0.34], io(t, 45.7, 45.95) * (1 - give));
  hn = mixP(hn, meet, give); hn = mixP(hn, [0.07, -0.72], eat); hn = mixP(hn, [0.24, -0.4 + beat], talk);
  const hf = mixP(LAPA[0], [0.12, -0.33 + 0.02 * brk], io(t, 45.7, 45.95) * (1 - io(t, 47.6, 48.0)));
  a.bread = t >= 45.55 ? (t < 46.15 ? 'whole' : 'half') : null; a.breadFar = t >= 46.15 && t < 48.0;
  a.pose = K.sitPose({ seat: 0, lean: 0.06 + 0.05 * give, hands: [hf, hn], headTilt: head + 0.04 * pulse(t, 51.5, 51.7, 51.9, 52.1) });
  return a;
}

// W: the weak old man (thin, faded patched robe, cap, white beard)
function stateW(t0) {
  const t = storyT(t0);
  const a = { who: 'W', X: WX, Y: GY - 6, sc: SC.W, facing: -1, look: LOOK.W, on: true };
  let head = breathe(t0, 1.1) + 0.08, lean = 0.1 + 0.015 * Math.sin(t0 * 0.9);
  const DUA = [[0.15, -0.56], [0.19, -0.58]];
  let hands = [LAPA[0], LAPA[1]];
  if (t < 45.0) {
    const dua1 = io(t, 29.0, 29.6) * (1 - io(t, 35.3, 35.9)), dua2 = io(t, 42.0, 42.5) * (1 - io(t, 44.3, 44.9));
    const rep = pulse(t, 40.5, 40.7, 40.85, 41.05), chest = pulse(t, 41.3, 41.6, 41.8, 42.05), see = io(t, 39.0, 39.5);
    const d = Math.max(dua1, dua2);
    hands = [mixP(LAPA[0], DUA[0], d), mixP(mixP(mixP(LAPA[1], DUA[1], d), [0.12, -0.84], rep), [0.06, -0.47], chest)];
    head += 0.12 * d - 0.1 * see * (1 - d) + 0.06 * chest;
    lean += 0.04 * d;
  } else {
    // he takes the half loaf, eats, laughs with him
    const take = io(t, 46.6, 46.95), meet = toLocal(a, (AX_SIT + WX) / 2 + 22, GY - 0.42 * MH);
    const eat = pulse(t, 47.6, 47.9, 48.1, 48.4) + pulse(t, 50.4, 50.7, 50.9, 51.2), laugh = pulse(t, 51.2, 51.4, 52.0, 52.3) * Math.abs(Math.sin((t - 51.2) * 9)) * 0.035;
    let hn = mixP(LAPA[1], meet, take * (1 - io(t, 47.1, 47.5)));
    hn = mixP(hn, [0.15, -0.3], io(t, 47.1, 47.5)); hn = mixP(hn, [0.07, -0.72], eat);
    hands = [LAPA[0], hn]; lean += -laugh; head += 0.06 * pulse(t, 53.6, 53.8, 54.0, 54.2);
    a.bread = t >= 46.9 ? 'half' : null;
  }
  a.pose = K.sitPose({ seat: 0, lean, hands, headTilt: head });
  return a;
}

// the two workers: L1 fills the sacks from the heap; L2 carries sheaves from the field to the heap
function stateL1(t) {
  const a = { who: 'L1', X: 831, Y: GY - 8, sc: SC.L1, facing: 1, look: LOOK.L1, on: t >= 9.8 };
  if (t < 13.6) {
    const ws = walkState('L1', t); a.X = ws.X;
    const p = K.walkPose(ws.walking ? ws.walking.dist : 0, { lean: 0.05 }); p.hands[1] = [0.1, -0.5]; a.basket = 0;
    return { ...a, Y: GY - 8, pose: p };
  }
  const P = 4.4, c = ((((t - 16.0) % P) + P) % P);
  // 0-.4 turn to the heap | .4-1 bend, scoop | 1-1.3 rise | 1.3-1.6 turn to the sack | 1.6-3.9 pour | 3.9-4.4 lower
  a.facing = c < 0.4 ? turn(c, 0, 1, -1, 0.35) : c < 1.3 ? -1 : c < 1.6 ? turn(c, 1.3, -1, 1, 0.3) : 1;
  const bend = pulse(c, 0.4, 0.65, 0.85, 1.25), tilt = pulse(c, 1.6, 1.95, 3.6, 3.95);
  a.basket = c > 0.8 && c < 3.8 ? 1 - io(c, 1.9, 3.6) : 0; a.tilt = tilt; a.pour = tilt > 0.6 && c > 1.95 && c < 3.7;
  const hold = [0.17, -0.5], pourH = [0.25, -0.62];
  return stand(a, 0.03 + 0.36 * bend, [mixP(mixP([0.13, -0.5], [0.24, -0.3], bend), [0.2, -0.6], tilt), mixP(mixP(hold, [0.26, -0.28], bend), pourH, tilt)], breathe(t, 2) + 0.12 * bend + 0.08 * tilt);
}
function stateL2(t) {
  const a = { who: 'L2', X: 136, Y: GY - 16, sc: SC.L2, facing: 1, look: LOOK.L2, on: t >= 9.8 };
  if (t < 13.4) {
    const ws = walkState('L2', t); a.X = ws.X;
    return { ...a, pose: K.walkPose(ws.walking ? ws.walking.dist : 0, { lean: 0.05 }) };
  }
  const P = 6.4, c = ((((t - 13.4) % P) + P) % P), V = 300 / 2.4;
  // 0-.6 bend at the field's edge, take a sheaf | .6-3 carry it to the heap | 3-3.6 throw it on | 3.6-6 walk back | 6-6.4 turn
  if (c < 0.6) { a.X = 130; a.facing = c < 0.2 ? turn(c, 0, -1, 1, 0.2) : 1; const b = pulse(c, 0, 0.2, 0.4, 0.6); a.sheaf = c > 0.35 ? 'shoulder' : null; return stand(a, 0.3 * b, [[0.2, -0.36 * (1 - b) - 0.3 * b], [0.22, -0.4]], 0.1 * b); }
  if (c < 3.0) { a.X = 130 + V * (c - 0.6); a.facing = 1; a.sheaf = 'shoulder'; const p = K.walkPose((V * (c - 0.6)) / (MH * a.sc), { lean: 0.08 }); p.hands[1] = [0.06, -0.86]; return { ...a, pose: p }; }
  if (c < 3.6) { a.X = 430; a.facing = 1; const b = pulse(c, 3.0, 3.25, 3.4, 3.6); a.sheaf = c < 3.3 ? 'shoulder' : null; return stand(a, 0.2 * b, [[0.2, -0.6 - 0.2 * b], [0.24, -0.7 - 0.15 * b]], 0.05); }
  if (c < 6.0) { a.X = 430 - V * (c - 3.6); a.facing = -1; return { ...a, pose: K.walkPose((V * (c - 3.6)) / (MH * a.sc), { lean: 0.05 }) }; }
  a.X = 130; a.facing = turn(c, 6.0, -1, 1, 0.3); return stand(a, 0.02, REST, 0);
}

// ------------------------------------------------------------------ props
function S(cam, X, Y, p = 1) { return K.proj(cam, X, Y, p); }
function bodyScr(a, p) {
  const P = a.pose, hip = P.hip, lean = P.lean || 0, { sx, sy, s } = a.screen;
  const q = [p[0] + hip[0], p[1] + hip[1] + 0.5], dx = q[0] - hip[0], dy = q[1] - hip[1], c = Math.cos(lean), sn = Math.sin(lean);
  const r = [hip[0] + dx * c - dy * sn, hip[1] + dx * sn + dy * c];
  return [sx + a.facing * r[0] * s, sy + r[1] * s];
}
function handPt(a, i) { const s = a.screen.s, h = a.pose._hands ? a.pose._hands[i] : a.pose.hands[i]; return [a.screen.sx + a.facing * h[0] * s, a.screen.sy + h[1] * s]; }
// an upright sack of wheat (bottom centre at x, y; height h px); open = mouth untied, the grain showing
function sackUp(ctx, x, y, h, open = 0) {
  const w = h * 0.38, col = '#c9a970';
  const g = ctx.createLinearGradient(x - w, 0, x + w, 0); g.addColorStop(0, K.shade(col, -0.22)); g.addColorStop(0.45, K.shade(col, 0.08)); g.addColorStop(1, K.shade(col, -0.3));
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - w, y);
  ctx.quadraticCurveTo(x - w * 1.22, y - h * 0.55, x - w * 0.5, y - h * 0.86); ctx.lineTo(x - w * 0.3, y - h * 0.98); ctx.lineTo(x + w * 0.3, y - h * 0.98); ctx.lineTo(x + w * 0.5, y - h * 0.86);
  ctx.quadraticCurveTo(x + w * 1.22, y - h * 0.55, x + w, y); ctx.closePath(); ctx.fill();
  if (open) {
    ctx.fillStyle = K.shade(col, -0.1); ctx.beginPath(); ctx.ellipse(x, y - h * 0.97, w * 0.62, h * 0.06, 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = '#d8aa4c'; ctx.beginPath(); ctx.ellipse(x, y - h * 0.97, w * 0.5, h * 0.042, 0, 0, K.TAU); ctx.fill();
  } else {
    ctx.fillStyle = K.shade(col, -0.06); ctx.beginPath(); ctx.moveTo(x - w * 0.3, y - h * 0.9); ctx.quadraticCurveTo(x - w * 0.62, y - h * 1.12, x - w * 0.2, y - h * 1.1);
    ctx.quadraticCurveTo(x, y - h * 1.2, x + w * 0.22, y - h * 1.1); ctx.quadraticCurveTo(x + w * 0.62, y - h * 1.12, x + w * 0.3, y - h * 0.9); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = K.rgba('#5a4020', 0.75); ctx.lineWidth = Math.max(1.5, h * 0.035); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - w * 0.52, y - h * 0.84); ctx.lineTo(x + w * 0.52, y - h * 0.84); ctx.stroke();
  }
  ctx.strokeStyle = K.rgba('#5a4020', 0.18); ctx.lineWidth = Math.max(1, h * 0.008);
  for (let k = 1; k < 7; k++) { ctx.beginPath(); ctx.moveTo(x - w * 1.05, y - h * k * 0.12); ctx.lineTo(x + w * 1.05, y - h * k * 0.12); ctx.stroke(); }
  ctx.strokeStyle = K.rgba('#6a5030', 0.3); ctx.lineWidth = Math.max(1, h * 0.015);
  for (const f of [-0.4, 0.1, 0.5]) { ctx.beginPath(); ctx.moveTo(x + f * w, y - h * 0.8); ctx.quadraticCurveTo(x + f * w * 1.4, y - h * 0.4, x + f * w * 1.1, y - h * 0.05); ctx.stroke(); }
  ctx.fillStyle = K.rgba('#ffffff', 0.12); ctx.beginPath(); ctx.ellipse(x - w * 0.35, y - h * 0.45, w * 0.18, h * 0.25, 0, 0, K.TAU); ctx.fill();
}
// a sack lying across a shoulder
function sackShoulder(ctx, x, y, s, f) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(f * 0.28);
  const g = ctx.createLinearGradient(0, -0.07 * s, 0, 0.07 * s); g.addColorStop(0, '#dcc08a'); g.addColorStop(1, '#9a7c50');
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, 0.16 * s, 0.075 * s, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = '#6a5030'; ctx.lineWidth = Math.max(1.5, 0.008 * s); ctx.beginPath(); ctx.moveTo(-f * 0.13 * s, -0.055 * s); ctx.lineTo(-f * 0.13 * s, 0.055 * s); ctx.stroke();
  ctx.fillStyle = '#d9c49a'; ctx.beginPath(); ctx.ellipse(-f * 0.17 * s, 0, 0.025 * s, 0.04 * s, 0, 0, K.TAU); ctx.fill();
  ctx.restore();
}
function loaf(ctx, x, y, r, half = false) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = '#b97e44'; ctx.beginPath();
  if (half) { ctx.ellipse(0, 0, r, r * 0.42, 0, Math.PI * 0.5, Math.PI * 1.5); ctx.closePath(); } else ctx.ellipse(0, 0, r, r * 0.42, 0, 0, K.TAU);
  ctx.fill();
  ctx.fillStyle = '#d9a866'; ctx.beginPath(); ctx.ellipse(-r * 0.15, -r * 0.08, r * 0.6, r * 0.2, 0, 0, K.TAU); ctx.fill();
  if (half) { ctx.fillStyle = '#f0dcb0'; ctx.fillRect(-r * 0.06, -r * 0.4, r * 0.1, r * 0.8); }
  ctx.restore();
}
function basket(ctx, x, y, r, tilt, full) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt);
  if (full > 0.05) { ctx.fillStyle = '#dcae52'; ctx.beginPath(); ctx.ellipse(0, -r * 0.05, r * 0.92, r * 0.42 * full + r * 0.05, 0, Math.PI, 0); ctx.fill(); }
  ctx.fillStyle = '#8a6438'; ctx.beginPath(); ctx.moveTo(-r, 0); ctx.quadraticCurveTo(-r * 0.9, r * 0.75, 0, r * 0.78); ctx.quadraticCurveTo(r * 0.9, r * 0.75, r, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#4a3018', 0.5); ctx.lineWidth = Math.max(1, r * 0.06);
  for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(-r * (1 - k * 0.08), k * r * 0.18); ctx.lineTo(r * (1 - k * 0.08), k * r * 0.18); ctx.stroke(); }
  ctx.strokeStyle = '#6e4c2a'; ctx.lineWidth = Math.max(1.5, r * 0.1); ctx.beginPath(); ctx.moveTo(-r, 0); ctx.lineTo(r, 0); ctx.stroke();
  ctx.restore();
}
// a sheaf of wheat: stalks bound in the middle, ears at one end (centre x, y; length L; angle rot)
function sheaf(ctx, x, y, L, rot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = '#c99a48'; ctx.beginPath(); ctx.moveTo(-L * 0.5, -L * 0.06); ctx.lineTo(L * 0.18, -L * 0.1); ctx.lineTo(L * 0.5, -L * 0.2); ctx.lineTo(L * 0.5, L * 0.2); ctx.lineTo(L * 0.18, L * 0.1); ctx.lineTo(-L * 0.5, L * 0.06); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e8c26a';
  for (let k = 0; k < 9; k++) { ctx.beginPath(); ctx.ellipse(L * 0.46 + (k % 3) * L * 0.03, (k - 4) * L * 0.045, L * 0.07, L * 0.022, 0.1 * (k - 4), 0, K.TAU); ctx.fill(); }
  ctx.strokeStyle = K.rgba('#7a5a2a', 0.5); ctx.lineWidth = Math.max(1, L * 0.01);
  for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(-L * 0.5, k * L * 0.022); ctx.lineTo(L * 0.4, k * L * 0.06); ctx.stroke(); }
  ctx.fillStyle = '#7a5a2a'; ctx.fillRect(-L * 0.05, -L * 0.09, L * 0.06, L * 0.18);
  ctx.restore();
}
function patches(ctx, a) {
  const s = a.screen.s, list = a.pose.mode === 'stand' ? [[0.035, -0.38, 0.05, '#c2ae88'], [-0.035, -0.64, 0.042, '#7a6a50']] : [[-0.03, -0.62, 0.044, '#7a6a50'], [0.05, -0.46, 0.04, '#c2ae88']];
  for (const [u, v, r, col] of list) {
    const [x, y] = bodyScr(a, [u, v]);
    ctx.save(); ctx.translate(x, y); ctx.rotate((a.pose.lean || 0) * a.facing + 0.1);
    ctx.fillStyle = col; ctx.fillRect(-r * s / 2, -r * s / 2, r * s, r * s * 0.9);
    ctx.strokeStyle = K.rgba('#2a1e14', 0.5); ctx.lineWidth = Math.max(1, s * 0.003); ctx.setLineDash([s * 0.006, s * 0.005]);
    ctx.strokeRect(-r * s / 2 + s * 0.003, -r * s / 2 + s * 0.003, r * s - s * 0.006, r * s * 0.9 - s * 0.006); ctx.setLineDash([]);
    ctx.restore();
  }
}
const mj = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
function drawActor(ctx, cam, a, P) {
  const [sx, sy, z] = S(cam, a.X, a.Y), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  if (sx < -s || sx > K.W + s || sy - s > K.H + 60 || sy < -60 || al <= 0.01) return;
  a.screen = { sx, sy, s, z };
  const light = { dir: P.dir, rim: P.rim, rimA: P.rimA, key: '#fff1da', keyA: 0.14, amb: '#2a1c14', ambA: a.shade ? 0.12 : 0, tex: 0.12 };
  castShadow(ctx, sx, sy, s, P, a);
  K.figure(ctx, sx, sy, s, a.facing, a.pose, a.look, light, { shadowA: 0.42 * al, alpha: al });
  if (a.who === 'W') patches(ctx, a);
  if (a.sack === 'carry') {
    // the sack: lifted from / laid on the ground, held against the chest (its top at the hands), or on the shoulder
    const h = SACK_H * z, [hx, hy] = handPt(a, 0), held = [hx + a.facing * s * 0.02, hy + h * 0.92];
    let p = held;
    if (a.sackFrom && (a.sackGround ?? 0) > 0) { const g = S(cam, a.sackFrom[0], a.sackFrom[1]); p = mj(held, g, a.sackGround); }
    if (a.sackTo && (a.sackGround ?? 0) > 0) { const g = S(cam, a.sackTo[0], a.sackTo[1]); p = mj(held, g, a.sackGround); }
    const sh = a.sackSh || 0;
    const [bx, by] = bodyScr(a, [-0.07, -0.86]);
    if (sh >= 0.5) sackShoulder(ctx, K.lerp(p[0], bx, sh), K.lerp(p[1] - h * 0.5, by, sh), s, a.facing);
    else sackUp(ctx, K.lerp(p[0], bx, sh), K.lerp(p[1], by + h * 0.5, sh), h);
    if (a.loaf && sh < 0.5) loaf(ctx, p[0], p[1] - h * 1.08, 0.05 * MH * z);
  }
  if (a.bread) {
    const [hx, hy] = handPt(a, 1); loaf(ctx, hx, hy - s * 0.01, 0.045 * MH * z, a.bread === 'half');
    if (a.breadFar) { const [fx, fy] = handPt(a, 0); loaf(ctx, fx, fy - s * 0.01, 0.045 * MH * z, true); }
  }
  if (a.basket !== undefined) {
    const [hx, hy] = handPt(a, 1), r = 0.075 * MH * z, tl = (a.tilt || 0) * 0.9;
    basket(ctx, hx + a.facing * r * 0.2, hy + r * 0.1, r, a.facing * tl, a.basket);
    if (a.pour) {
      // the grain runs from the basket's lip into the open sack
      const lip = [hx + a.facing * r * 1.05, hy + r * 0.25], [mx, my] = S(cam, OPEN_SACK.X, OPEN_SACK.Y - SACK_H + 2);
      ctx.save(); ctx.fillStyle = '#e2b45a';
      for (let k = 0; k < 46; k++) {
        const u = ((CUR_T * 2.6 + k / 46) % 1), px = K.lerp(lip[0], mx, u * u * 0.6 + u * 0.4) + (K.rnd(k, 71) - 0.5) * 6 * z, py = K.lerp(lip[1], my, u * u);
        ctx.globalAlpha = 0.85; ctx.beginPath(); ctx.ellipse(px, py, 2.4 * z, 3.4 * z, 0, 0, K.TAU); ctx.fill();
      }
      ctx.restore();
      K.glow(ctx, (lip[0] + mx) / 2, (lip[1] + my) / 2, 60 * z, '#ffd890', 0.18);
    }
  }
  if (a.sheaf === 'shoulder') { const [bx, by] = bodyScr(a, [-0.05, -0.86]); sheaf(ctx, bx, by, 0.5 * s, a.facing * -0.12); }
}
function castShadow(ctx, sx, sy, s, P, a) {
  const L = P.shadowL;
  if (L <= 0.05 || a.shade) return;
  ctx.save(); ctx.globalAlpha = 0.2 * Math.min(1, L);
  ctx.translate(sx, sy); ctx.transform(1, 0, P.dir * L * 0.9, 0.12, 0, 0);
  ctx.drawImage(K.glowSprite('#1a0e06'), -s * 0.16, -s * 1.0, s * 0.32, s * 1.0);
  ctx.restore();
}

// ------------------------------------------------------------------ the field
function ground(x, cam, t, P) {
  const yb = S(cam, 0, 120)[1];
  const g = x.createLinearGradient(0, cam.hz, 0, K.H);
  g.addColorStop(0, K.mix(P.ground, P.hazeC, 0.4)); g.addColorStop(0.25, P.ground); g.addColorStop(1, P.groundD);
  x.fillStyle = g; x.fillRect(0, cam.hz - 2, K.W, K.H - cam.hz + 2);
  const z = cam.z, Xa = cam.x - cam.cx / z - 100, Xb = cam.x + (K.W - cam.cx) / z + 100;
  // stubble on the harvested ground
  x.strokeStyle = K.rgba('#8a6a3a', 0.5); x.lineWidth = Math.max(1, 1.6 * z);
  for (let i = Math.max(Math.floor(Xa / 22), Math.floor(FIELD_X1 / 22)); i < Xb / 22 && i * 22 < 2100; i++) {
    for (let r = 0; r < 6; r++) {
      const X = i * 22 + K.rr(i * 7 + r, 81, 0, 20), Y = 150 + r * 24 + K.rr(i * 7 + r, 82, 0, 18), p = 0.84 + r * 0.03;
      const [px, py, zp] = S(cam, X, Y, p); const hh = (6 + 6 * K.rnd(i * 7 + r, 83)) * zp * (0.6 + r * 0.08);
      x.beginPath(); x.moveTo(px, py); x.lineTo(px + 1.5 * zp, py - hh); x.stroke();
    }
  }
  // the path along the front
  const [, p0] = S(cam, 0, 282), [, p1] = S(cam, 0, 334);
  const pg = x.createLinearGradient(0, p0, 0, p1); pg.addColorStop(0, K.rgba('#f4e2c0', 0)); pg.addColorStop(0.5, K.rgba('#f4e2c0', 0.22)); pg.addColorStop(1, K.rgba('#f4e2c0', 0));
  x.fillStyle = pg; x.fillRect(0, p0, K.W, p1 - p0);
  for (let i = Math.floor(Xa / 34); i < Xb / 34; i++) {
    const X = i * 34 + K.rr(i, 55, 0, 30), Y = 290 + Math.pow(K.rnd(i, 56), 1.3) * 420;
    const [px, py] = S(cam, X, Y), r = (2 + 4 * K.rnd(i, 57)) * z;
    if (py > K.H + 10) continue;
    x.fillStyle = K.rgba(K.rnd(i, 58) < 0.5 ? '#6a4a30' : '#f4e2c4', 0.28); x.beginPath(); x.ellipse(px, py, r * 1.6, r * 0.7, 0, 0, K.TAU); x.fill();
  }
  // the threshing floor: a round of beaten earth, chaff scattered on it
  const [fx, fy, fz] = S(cam, 760, 266);
  x.fillStyle = K.rgba('#f0d8a8', 0.45); x.beginPath(); x.ellipse(fx, fy, 330 * fz, 40 * fz, 0, 0, K.TAU); x.fill();
  x.fillStyle = K.rgba('#e2b45a', 0.5);
  for (let k = 0; k < 70; k++) { const a2 = K.rnd(k, 84) * K.TAU, rr = Math.sqrt(K.rnd(k, 85)); x.fillRect(fx + Math.cos(a2) * rr * 320 * fz, fy + Math.sin(a2) * rr * 36 * fz, 3 * fz, 1.5 * fz); }
  // shade under the palm, where the old man sits on his mat
  const [sx, sy, sz] = S(cam, 1500, 296);
  x.save(); x.globalAlpha = 0.3 * Math.min(1, P.shadowL + 0.3); x.drawImage(K.glowSprite('#2a1a0a'), sx - 330 * sz, sy - 40 * sz, 660 * sz, 80 * sz); x.restore();
  // the mat
  const [m0x, m0y] = S(cam, MAT.x0, GY - 22), [m1x, m1y] = S(cam, MAT.x1, GY + 10);
  x.fillStyle = '#a8864e'; x.beginPath(); x.moveTo(m0x + 24 * z, m0y); x.lineTo(m1x + 24 * z, m0y); x.lineTo(m1x, m1y); x.lineTo(m0x, m1y); x.closePath(); x.fill();
  x.strokeStyle = K.rgba('#6e5030', 0.45); x.lineWidth = Math.max(1, 2 * z);
  for (let k = 1; k < 18; k++) { const u = k / 18, xa = K.lerp(m0x + 24 * z, m1x + 24 * z, u), xb = K.lerp(m0x, m1x, u); x.beginPath(); x.moveTo(xa, m0y); x.lineTo(xb, m1y); x.stroke(); }
  x.fillStyle = '#8e3a2e'; x.fillRect(m0x, m1y - 5 * z, m1x - m0x, 4 * z);
  // the old man's staff lying on the mat behind him
  const [s0x, s0y] = S(cam, 1598, GY - 10), [s1x, s1y] = S(cam, 1700, GY - 18);
  x.strokeStyle = '#6a4a2e'; x.lineWidth = Math.max(2, 6 * z); x.lineCap = 'round'; x.beginPath(); x.moveTo(s0x, s0y); x.lineTo(s1x, s1y); x.stroke();
}
// one row of standing wheat, swaying in the wind (drawn in thin vertical slices, each sheared by the wind there)
function wheatRow(x, cam, t, row, xa, xb, wt, P) {
  const zp = 1 + (cam.z - 1) * row.p, sc = row.sc, sl = 60;
  const Xa = Math.max(xa, cam.x * row.p - cam.cx / zp - 80), Xb = Math.min(xb, cam.x * row.p + (K.W - cam.cx) / zp + 80);
  if (Xb <= Xa) return;
  const H = (wt.h + 30) * zp * sc, top = wt.top * zp * sc;
  for (let X = Math.floor(Xa / sl) * sl; X < Xb; X += sl) {
    const w = Math.min(sl, xb - X); if (w <= 0) continue;
    const [sx, sy] = K.proj(cam, X, row.Y, row.p);
    const sw = Math.sin(t * 1.4 + X * 0.0045 + row.Y * 0.05) * 0.07 + Math.sin(t * 0.55 + X * 0.0012) * 0.05;
    const srcW = w / sc, u0 = ((((X / sc) % wt.w) + wt.w) % wt.w);
    x.save(); x.translate(sx, sy); x.transform(1, 0, -sw, 1, 0, 0);
    const p1 = Math.min(srcW, wt.w - u0), dw = w * zp;
    x.drawImage(wt.c, u0 * PS, 0, p1 * PS, (wt.h + 30) * PS, 0, -top, dw * (p1 / srcW) + 0.6, H);
    if (p1 < srcW) x.drawImage(wt.c, 0, 0, (srcW - p1) * PS, (wt.h + 30) * PS, dw * (p1 / srcW), -top, dw * (1 - p1 / srcW) + 0.6, H);
    x.restore();
  }
}
function field(x, cam, t, P) {
  ROWS.forEach((r, i) => wheatRow(x, cam, t, r, -3200, r.all ? 3400 : FIELD_X1 - (i - 3) * 18, WHEAT[r.tile ?? (i % 2)], P));
  // stooks on the harvested ground
  for (const [X, Y, s, p] of STOOKS) {
    const [px, py, zp] = S(cam, X, Y, p); if (px < -100 || px > K.W + 100) continue;
    const h = 120 * s * zp;
    x.fillStyle = '#c3933f'; x.beginPath(); x.moveTo(px - h * 0.34, py); x.quadraticCurveTo(px - h * 0.2, py - h * 0.6, px - h * 0.06, py - h); x.lineTo(px + h * 0.06, py - h); x.quadraticCurveTo(px + h * 0.2, py - h * 0.6, px + h * 0.34, py); x.closePath(); x.fill();
    x.fillStyle = '#e8c26a'; for (let k = 0; k < 7; k++) { x.beginPath(); x.ellipse(px + (k - 3) * h * 0.05, py - h * (0.98 + 0.04 * (k % 2)), h * 0.035, h * 0.09, (k - 3) * 0.2, 0, K.TAU); x.fill(); }
    x.fillStyle = '#7a5a2a'; x.fillRect(px - h * 0.13, py - h * 0.55, h * 0.26, h * 0.06);
  }
}
function heap(x, cam) {
  const [hx, hy, z] = S(cam, HEAP.X, HEAP.Y), w = HEAP.w * z, h = HEAP.h * z;
  if (hx + w < -50 || hx - w > K.W + 50) return;
  const g = x.createLinearGradient(hx - w / 2, hy - h, hx + w / 2, hy); g.addColorStop(0, '#f0cc78'); g.addColorStop(0.5, '#d9a64a'); g.addColorStop(1, '#a8782e');
  x.fillStyle = g; x.beginPath(); x.moveTo(hx - w / 2, hy); x.quadraticCurveTo(hx - w * 0.24, hy - h * 1.08, hx, hy - h); x.quadraticCurveTo(hx + w * 0.24, hy - h * 1.08, hx + w / 2, hy); x.closePath(); x.fill();
  x.save(); x.clip();
  for (let k = 0; k < 220; k++) { x.fillStyle = K.rnd(k, 91) < 0.5 ? K.rgba('#fff0c0', 0.5) : K.rgba('#8a5e22', 0.4); x.fillRect(hx + (K.rnd(k, 92) - 0.5) * w, hy - K.rnd(k, 93) * h, 2.4 * z, 1.6 * z); }
  x.restore();
  x.fillStyle = K.rgba('#3a2410', 0.25); x.beginPath(); x.ellipse(hx, hy, w * 0.52, 10 * z, 0, 0, K.TAU); x.fill();
}
function sackRow(x, cam, t) {
  for (const X of SACKS) { const [px, py, z] = S(cam, X, SACK_ROW_Y); if (px > -80 && px < K.W + 80) sackUp(x, px, py, SACK_H * z); }
  const [ox, oy, oz] = S(cam, OPEN_SACK.X, OPEN_SACK.Y); sackUp(x, ox, oy, SACK_H * oz, 1);
}
function looseSacks(x, cam, t) {
  if (t >= 5 && t < 15.3) { const [px, py, z] = S(cam, 640, GY - 8); sackUp(x, px, py, SACK_H * z); }
  if (t >= 21.1 && t < 36.75) { const [px, py, z] = S(cam, ASACK.X, ASACK.Y); sackUp(x, px, py, SACK_H * z); }
}
function giftSack(x, cam, t) {
  const st = storyT(t);
  if (st >= 39.6 || t < 5) {
    const [px, py, z] = S(cam, GIFT.X, GIFT.Y); sackUp(x, px, py, SACK_H * z);
    if (st < 45.55) loaf(x, px, py - SACK_H * z * 1.08, 0.05 * MH * z);
  }
}
// the palm at the field's edge, over the old man
function bigPalm(x, cam, t, P) {
  const [px, py, z] = S(cam, PALM_X, BASE - 6), h = 700 * z;
  if (px < -600 || px > K.W + 600) return;
  const sway = Math.sin(t * 0.8) * 0.5 + Math.sin(t * 1.9) * 0.2;
  const trunk = '#7a5a3c', leaf = '#4f6a3a', leafD = K.shade(leaf, -0.25);
  const tx = px - 30 * z + sway * 6 * z, ty = py - h;
  x.save(); x.lineCap = 'round';
  x.strokeStyle = trunk; x.lineWidth = 30 * z;
  x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo(px + 20 * z, py - h * 0.5, tx, ty); x.stroke();
  x.strokeStyle = K.rgba('#000000', 0.22); x.lineWidth = 3 * z;
  for (let k = 1; k < 15; k++) { const u = k / 15, cx = K.lerp(px, tx, u) + Math.sin(u * Math.PI) * 12 * z, cy = K.lerp(py, ty, u); x.beginPath(); x.moveTo(cx - 14 * z, cy); x.lineTo(cx + 14 * z, cy - 5 * z); x.stroke(); }
  for (let k = 0; k < 12; k++) {
    const a = -Math.PI / 2 + (k / 11 - 0.5) * 3.7 + sway * 0.05 * (k % 2 ? 1 : -1), L = (200 + 45 * (k % 3)) * z;
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.55 + L * 0.32;
    x.fillStyle = k % 2 ? leaf : leafD;
    x.beginPath(); x.moveTo(tx, ty);
    x.quadraticCurveTo(tx + Math.cos(a) * L * 0.6, ty + Math.sin(a) * L * 0.6 - L * 0.16, ex, ey);
    x.quadraticCurveTo(tx + Math.cos(a) * L * 0.5, ty + Math.sin(a) * L * 0.5 + L * 0.03, tx, ty + 4 * z); x.fill();
  }
  x.fillStyle = '#a0582a'; for (let k = 0; k < 6; k++) { x.beginPath(); x.arc(tx + (k - 2.5) * 10 * z, ty + 26 * z + (k % 2) * 9 * z, 8 * z, 0, K.TAU); x.fill(); }
  x.restore();
}
// birds crossing the dawn sky
function birds(ctx, t) {
  if (t < 5 || t > 14.6) return;
  for (let i = 0; i < 6; i++) {
    const x = -80 + (t - 5 + i * 0.7) * (70 + 8 * i), y = 520 + i * 34 + 18 * Math.sin(t * 0.8 + i), f = Math.sin(t * 9 + i * 1.7), s = 9 + (i % 3) * 2;
    if (x < -40 || x > K.W + 40) continue;
    ctx.strokeStyle = 'rgba(40,30,50,0.7)'; ctx.lineWidth = 2; ctx.beginPath();
    ctx.moveTo(x - s, y - s * 0.5 * f); ctx.quadraticCurveTo(x - s * 0.4, y - s * 0.2 - s * 0.3 * f, x, y); ctx.quadraticCurveTo(x + s * 0.4, y - s * 0.2 - s * 0.3 * f, x + s, y - s * 0.5 * f); ctx.stroke();
  }
}
// the front row of wheat close to the lens (travelling shot)
function foreground(x, cam, t, P) {
  if (cam.dawnfg) {
    // dawn: ears of wheat close to the lens, out of focus, against the sunrise
    soft(x, 0.25, (c) => { wheatRow(c, cam, t, { Y: 640, p: 1.4, sc: 1.9 }, -3200, 3400, WHEAT[0], P); wheatRow(c, cam, t, { Y: 1000, p: 1.6, sc: 2.7 }, -3200, 3400, WHEAT[1], P); });
    return;
  }
  if (!cam.fg) return;
  soft(x, 0.33, (c) => wheatRow(c, cam, t, { Y: 470, p: 1.2, sc: 1.35 }, -3200, FIELD_X1 + 80, WHEAT[1], P));
}

// ------------------------------------------------------------------ rendering one shot (camera) at time t
function renderShot(ctx, t, cam) {
  const P = tod(t); CUR_T = t;
  const ta = t + AMB;
  sky(ctx, ta, P, cam);
  birds(ctx, ta);
  far(ctx, cam, P); midTown(ctx, cam, ta, P);
  const x = TLX;
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, K.W, K.H);
  ground(x, cam, t, P); field(x, cam, ta, P); facades(x, cam); bigPalm(x, cam, ta, P);
  const items = [{ prop: heap, Y: HEAP.Y }, { prop: (c, cm) => sackRow(c, cm, t), Y: SACK_ROW_Y }, { prop: (c, cm) => looseSacks(c, cm, t), Y: GY - 20 }, { prop: (c, cm) => giftSack(c, cm, t), Y: GIFT.Y }];
  for (const f of [stateA, stateW, stateL1, stateL2]) { const a = f(t); if (a.on) items.push(a); }
  items.sort((p, q2) => p.Y - q2.Y);
  for (const a of items) { if (a.prop) { a.prop(x, cam); continue; } drawActor(x, cam, a, P); }
  dust(x, cam, ta, P);
  foreground(x, cam, ta, P);
  gradeLayer(K.mix('#ffffff', P.grade, 1));
  ctx.drawImage(TL, 0, 0);
  if (P.sunA > 0.05 && P.gold > 0.05) K.glow(ctx, P.sunX * K.W, cam.hz - P.sunY * 0.6, 900, '#ffcf96', 0.16 * P.gold * P.sunA, 'lighter', 0.8);
}
function draw(ctx, t) {
  const i = shotAt(t), sh = SHOTS[i];
  renderShot(ctx, t, camAt(t));
  if (sh.fade && i > 0 && t < sh.a + sh.fade) {
    if (FZ_KEY !== i - 1) {
      const tf = sh.a - 1 / 60, c = SHOTS[i - 1].cam(tf); c.hz = c.hy + (-40 - c.y) * c.z;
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
  return [x, y - (a.pose && a.pose.mode === 'sit' ? 0.84 : 1.0) * s - 34];
}
function drawReal(ctx, t) { const to = tw(t); AMB = t - to; draw(ctx, to); }
function labelAt(key, tr) {
  const t = tw(tr), cam = camAt(t);
  if (key === 'victory') return [540, 700];
  if (key === 'provided') return [540, 610];
  if (key === 'weak') { const p = headPoint(stateW(t), cam); return [p[0], K.clamp(p[1], 330, 1300)]; }
  return null;
}

export default {
  style: 'story_field', setup, draw: drawReal, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 250, bottom: 900 }, hookBias: 0.1,
  endRegion: { top: 240, bottom: 1200 }, endBias: 0.25,
  scrim: 0.34, vignette: 0.5, grain: 0.045,
};
