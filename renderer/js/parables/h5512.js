// h5512 «ما نقصت صدقة من مال، وما زاد الله عبدا بعفو إلا عزا، وما تواضع أحد لله إلا رفعه الله» (Muslim 2588) : STORY
// EPISODE for a SAYING. The film shows three everyday situations in a market town in which men act on the teaching, built
// only from the hadith's words and its HadeethEnc explanation (no named people, no claim of a historical event):
//   «الصدقة لا تُنقِص المال، بل تدفع عنه الآفات، ويعوض الله صاحبها الخير العظيم، فتكون زيادة لا نقصًا»
//   «وما زاد العفو مع القدرة على الانتقام أو المؤاخذة صاحبه إلا قوة وعزة»
//   «وما تواضع وتذلل أحد لوجه الله، لا خوفًا من أحد، ولا مداراة له، ولا طلبًا لمنفعة منه، إلا كان جزاؤه العلو والشرف»
//   0   cover: a merchant (cream robe, green cloak) bends and puts coins into the bowl of a poor man seated by the wall;
//   1   morning: the market opens; the merchant sets out his baskets; an old poor man comes and sits by the wall (the
//       narrator line);
//   2   the merchant sees him, takes coins from his box, goes to him and puts them in his bowl (close: the coins fall);
//   3   the day goes on: customers come one after another and buy; his baskets are filled again from the sacks; his trade
//       goes on as before — nothing magical, only the day of a merchant          «ما نقصت صدقة من مال»
//   4   noon, a potter's mat of jars: a hurried porter with a heavy load stumbles into them; two jars fall, one breaks;
//       the potter (blue robe) stands, points at the shards; the porter, on his knee, raises his open hands: sorry
//       (no blow, no threat: he could ask for the price, he does not)
//   5   the potter lowers his hand, steps to him, lays his hand on his shoulder and helps him lift his load
//                                                                               «وما زاد الله عبدا بعفو»
//       the people who saw it come to him, hand on the chest, and greet him with respect      «إلا عزا»
//   6   afternoon: a respected man (white robe, dark cloak) carries his own sack through the market; he sets it down and
//       sits on the ground with two poor men who share their bread with him        «وما تواضع أحد لله»
//   7   he rises, lifts his sack onto his shoulder and walks on; the men he passes stand and greet him; the camera rises
//                                                                               «إلا رفعه الله»
//   8   the market in the golden light: the hadith page, the source, the brand.
// Faceless adult men only; no women, no children. Nothing for Allah (His name is only in the verbatim captions), never the
// Prophet ﷺ. No text here: every string (captions, page, source) comes from render_data. Gestures are anchored on the
// caption times and the walks come from the steps events (D.sfx).
const MH = 360, GY = 300, BASE = 236, PS = 2;
const BACK = { Y: BASE + 14, sc: 0.74 };
const STEP = 0.31;
let K, D, TL, TLX, MSK, MSKX, FZ, FZX, LO, LOX, FZ_KEY = -1;
const WALKS = {}, SPR = [], WINS = [];
let MID = [], FARP = [], CLOUD = [];
const T = {}, E = {};
let SHOTS = [];

// ------------------------------------------------------------------ characters (distinct, consistent looks)
const LOOK = {
  M: { skin: '#c49a74', beard: '#2a1e16', robe: '#efe6d2', robe2: '#4f7a4a', cloak: true, wrap: '#f6f1e4', wrapStyle: 'turban', trousers: '#5a4a3c' },
  P: { skin: '#b48a66', beard: '#a39d92', robe: '#857a68', wrap: '#cfc6b2', wrapStyle: 'cap', trousers: '#4a443c' },
  F: { skin: '#b98760', beard: '#6a4630', robe: '#34588e', wrap: '#ece2c8', wrapStyle: 'ghutra', trousers: '#3a3a48' },
  W: { skin: '#a87850', beard: '#2a2018', robe: '#8a6a4a', wrap: '#ddd2bc', wrapStyle: 'cap', trousers: '#4a3a2c', rolled: true, bundle: '#7a6040' },
  R: { skin: '#c8a07c', beard: '#1e1814', robe: '#f3eee2', robe2: '#3a302a', cloak: true, wrap: '#ffffff', wrapStyle: 'turban', trousers: '#5a4a3c' },
  PA: { skin: '#b07e58', beard: '#5a4a3c', robe: '#7a7264', wrap: '#c9bfa8', wrapStyle: 'cap', trousers: '#4a443c' },
  PB: { skin: '#a8784e', beard: '#8a8378', robe: '#8e7a5e', wrap: '#d2c8b2', wrapStyle: 'turban', trousers: '#4a443c' },
};
const LOOK_W_FREE = { ...LOOK.W, bundle: null };
const PASS_LOOKS = [
  { skin: '#c09272', beard: '#3a2c22', robe: '#a8937a', wrap: '#e8e0d0', wrapStyle: 'turban', trousers: '#5a4a3c' },
  { skin: '#b88a66', beard: '#2c241e', robe: '#7f8b78', wrap: '#ddd6c6', wrapStyle: 'cap', trousers: '#4a4a40' },
  { skin: '#c49a78', beard: '#4a3a2e', robe: '#b6a184', robe2: '#6d5a48', cloak: true, wrap: '#efe8da', wrapStyle: 'turban', trousers: '#5a4a3c' },
  { skin: '#b4865f', beard: '#2a2018', robe: '#9a6a5a', wrap: '#e4dccb', wrapStyle: 'cap', trousers: '#4c4450' },
  { skin: '#bf9070', beard: '#3c3026', robe: '#9c8062', wrap: '#e9e2d2', wrapStyle: 'turban', trousers: '#54463a', bundle: '#6e5a44' },
  { skin: '#c8a07c', beard: '#6a5a4a', robe: '#c9b896', wrap: '#f0eadc', wrapStyle: 'ghutra', trousers: '#5a4a3c' },
  { skin: '#b07e58', beard: '#2a2018', robe: '#6e7a8a', robe2: '#a89070', cloak: true, wrap: '#e6dfcf', wrapStyle: 'turban', trousers: '#3c3c44' },
];
const PASSERS = [
  { x0: -2200, t0: 0, v: 86, dir: 1, look: 0 }, { x0: -600, t0: 0, v: 80, dir: 1, look: 1 }, { x0: 400, t0: 0, v: 76, dir: -1, look: 2 },
  { x0: 1200, t0: 0, v: 90, dir: -1, look: 3 }, { x0: 2200, t0: 0, v: 84, dir: -1, look: 4 }, { x0: -1500, t0: 0, v: 72, dir: 1, look: 5 },
  { x0: 3400, t0: 0, v: 86, dir: -1, look: 6 }, { x0: 600, t0: 0, v: 82, dir: 1, look: 0 }, { x0: 1800, t0: 0, v: 74, dir: 1, look: 3 },
  { x0: 4200, t0: 0, v: 88, dir: -1, look: 1 }, { x0: 3000, t0: 0, v: 78, dir: 1, look: 5 },
];

// ------------------------------------------------------------------ the market town (world X; facades stand on BASE)
const FACS = [
  { x0: -1820, w: 420, h: 500, col: '#d2b18a', par: 'flat', seed: 30, wins: [[110, -360, 'arch'], [310, -360, 'arch']], door: { x: 160, w: 96, h: 180, k: 'wood', col: '#7a5236' } },
  // the merchant's shop
  { x0: -1300, w: 640, h: 540, col: '#d4b088', par: 'crenel', seed: 31, kind: 'shop', open: [40, 600], openH: 290, awn: ['#3d7a4a', '#efe4cc'], wins: [[160, -450, 'arch'], [480, -450, 'arch']] },
  { x0: -660, w: 500, h: 236, col: '#cba882', par: 'round', seed: 32, kind: 'wall' },
  { x0: -160, w: 440, h: 500, col: '#d6b590', par: 'crenel', seed: 33, wins: [[220, -400, 'lattice', 150, 110], [80, -200, 'slit']], door: { x: 300, w: 96, h: 176, k: 'wood', col: '#6d4a30' } },
  { x0: 280, w: 560, h: 520, col: '#dcc09a', par: 'round', seed: 34, kind: 'shop', open: [40, 520], openH: 280, awn: ['#a8382e', '#efe4cc'], wins: [[280, -440, 'lattice', 170, 120]] },
  { x0: 840, w: 420, h: 470, col: '#caa47e', par: 'flat', seed: 35, wins: [[110, -340, 'arch'], [300, -340, 'arch']], door: { x: 160, w: 92, h: 180, k: 'wood', col: '#5e6a4a' } },
  // the potter's wall (his mat of jars in front)
  { x0: 1260, w: 760, h: 300, col: '#cfa985', par: 'round', seed: 36, kind: 'wall', wins: [[200, -200, 'slit'], [560, -200, 'slit']] },
  { x0: 2020, w: 480, h: 540, col: '#d6b48e', par: 'crenel', seed: 37, wins: [[130, -400, 'arch'], [350, -400, 'arch'], [240, -250, 'square']], door: { x: 190, w: 100, h: 196, k: 'wood', col: '#6d4a30' } },
  // the corner where the two poor men sit and share their bread
  { x0: 2500, w: 640, h: 260, col: '#cba882', par: 'round', seed: 38, kind: 'wall' },
  { x0: 3140, w: 600, h: 520, col: '#cfae86', par: 'crenel', seed: 39, kind: 'shop', open: [40, 560], openH: 290, awn: ['#c48a2e', '#f2e8d0'], wins: [[300, -460, 'lattice', 170, 120]] },
  { x0: 3740, w: 440, h: 480, col: '#d2b08a', par: 'round', seed: 40, wins: [[110, -380, 'square'], [320, -380, 'square']], door: { x: 170, w: 100, h: 190, k: 'wood', col: '#7a5236' } },
  { x0: 4180, w: 460, h: 520, col: '#d8b88e', par: 'crenel', seed: 41, wins: [[230, -400, 'lattice', 150, 110]], door: { x: 60, w: 96, h: 180, k: 'wood', col: '#6d4a30' } },
];
const SHOPS = FACS.filter((f) => f.kind === 'shop');
const MX = -760, PX = -318, BOWL = { X: -392, Y: GY + 8 };
const CASH = { X: -890, Y: BASE + 26 };
const JARS = [{ X: 1580, h: 74, w: 52, col: '#b86a3e' }, { X: 1624, h: 88, w: 58, col: '#a55a34', fall: 1 }, { X: 1676, h: 70, w: 50, col: '#c98a52', fall: 2, broken: true },
  { X: 1722, h: 92, w: 60, col: '#8e5636' }, { X: 1772, h: 66, w: 46, col: '#d0a066' }, { X: 1812, h: 80, w: 54, col: '#b06a40' }];
const JARY = GY - 22;
const FX0 = 1840, CLOTH = { X: 2945, Y: GY - 10 }, SACK0 = { X: 2790, Y: GY + 4 };
// people who greet the potter, and the men along the street who rise for the respected man
const GREETERS = [{ X: 3290, Y: GY - 30, sc: 0.94, f: -1, look: 3, sit: true, at: 52.0 }, { X: 3470, Y: GY - 24, sc: 0.95, f: -1, look: 6, at: 52.7 },
  { X: 3660, Y: GY - 20, sc: 0.95, f: -1, look: 0, at: 53.5 }, { X: 3880, Y: GY - 28, sc: 0.93, f: -1, look: 2, sit: true, at: 54.3 }];

// ------------------------------------------------------------------ time of day
const TOD = {
  noon: { top: '#4674b2', mid: '#86afd6', low: '#d3e4ec', hor: '#ece6d6', far: '#a4b0c4', mid1: '#bba48c', hazeC: '#e8e6dc', hazeA: 0.3, ground: '#dcbf98', groundD: '#a48463',
    grade: '#ffffff', sunX: 0.3, sunY: 1200, sunA: 0, star: 0, moon: 0, win: 0, dir: -1, rim: '#fff0d0', rimA: 0.4, gold: 0, night: 0, shadowL: 0.35, dust: 0.1 },
  morning: { top: '#4f7db8', mid: '#94b8d6', low: '#e6dcc4', hor: '#f1d4a8', far: '#9ea7ba', mid1: '#b59d86', hazeC: '#f0d6b4', hazeA: 0.32, ground: '#dabb92', groundD: '#a07e5c',
    grade: '#fff6ea', sunX: 0.12, sunY: 560, sunA: 1, star: 0, moon: 0, win: 0, dir: -1, rim: '#ffe2b4', rimA: 0.5, gold: 0.15, night: 0, shadowL: 0.8, dust: 0.25 },
  after: { top: '#5980b2', mid: '#a3bacb', low: '#eed4a6', hor: '#f2c084', far: '#a39aa8', mid1: '#b0947a', hazeC: '#f0c890', hazeA: 0.5, ground: '#d4ad80', groundD: '#9a7553',
    grade: '#ffe0b8', sunX: 0.88, sunY: 430, sunA: 1, star: 0, moon: 0, win: 0, dir: 1, rim: '#ffc98a', rimA: 0.65, gold: 0.5, night: 0, shadowL: 1.0, dust: 0.6 },
  after2: { top: '#5a7bac', mid: '#a7b4c2', low: '#f0cc98', hor: '#f4b978', far: '#a3949e', mid1: '#ad8f75', hazeC: '#f2c288', hazeA: 0.55, ground: '#d2a97c', groundD: '#977150',
    grade: '#ffd9ac', sunX: 0.86, sunY: 330, sunA: 1, star: 0, moon: 0, win: 0, dir: 1, rim: '#ffc080', rimA: 0.7, gold: 0.65, night: 0, shadowL: 1.3, dust: 0.6 },
  golden: { top: '#4a5f96', mid: '#9a8eae', low: '#f2b888', hor: '#ffc887', far: '#8e7a90', mid1: '#9e7e72', hazeC: '#f6b884', hazeA: 0.5, ground: '#d6a678', groundD: '#906a4c',
    grade: '#f8c89a', sunX: 0.85, sunY: 200, sunA: 1, star: 0, moon: 0, win: 0.1, dir: 1, rim: '#ffb878', rimA: 0.8, gold: 0.9, night: 0, shadowL: 1.6, dust: 0.5 },
};
const NOONISH = { ...TOD.noon, sunA: 1, sunX: 0.5, sunY: 900, dust: 0.2, shadowL: 0.5, dir: -1 };
function tod(t) {
  return K.palAt(t, [[0, TOD.morning], [17.2, TOD.morning], [27.0, NOONISH], [41.0, TOD.after], [56.0, TOD.after2], [D.duration, TOD.golden]]);
}

// ------------------------------------------------------------------ shots (cuts and dissolves) and their cameras
const look = (X, Y, z, sy, sx = 540, extra = {}) => ({ x: X, y: Y, z, hy: sy, cx: sx, ...extra });
const kk = (t, kf) => K.keys(t, kf, K.ease.inOutSine);
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
function buildShots() {
  SHOTS = [
    // 0 cover: the merchant puts coins into the poor man's bowl (a slowed moment of shot 2)
    { a: 0, b: 4.6, story: (t) => 15.6 + 0.04 * t, cam: (t) => look(K.lerp(-420, -414, t / 4.6), GY - 0.4 * MH, K.lerp(2.05, 2.15, K.ease.inOutSine(t / 4.6)), 1470) },
    // 1a morning: the market opens; the poor man comes along and sits by the wall
    { a: 4.6, b: 9.3, fade: 0.9, cam: (t) => look(kk(t, [[4.6, -900], [9.3, -600]]), GY - 0.15 * MH, kk(t, [[4.6, 1.0], [9.3, 1.08]]), 1580) },
    // 1b the merchant sets out his baskets; he sees the poor man
    { a: 9.3, b: 11.8, cam: (t) => look(K.lerp(-600, -580, K.prog(t, 9.3, 11.8)), GY - 0.4 * MH, K.lerp(1.3, 1.38, K.prog(t, 9.3, 11.8)), 1380) },
    // 2a he takes coins from his box and goes to him
    { a: 11.8, b: 15.3, cam: (t) => look(kk(t, [[11.8, -640], [15.3, -430]]), GY - 0.45 * MH, kk(t, [[11.8, 1.4], [15.3, 1.75]]), 1360) },
    // 2b close: the coins fall into the bowl; the poor man raises his hands
    { a: 15.3, b: 17.2, cam: (t) => look(K.lerp(-372, -366, K.prog(t, 15.3, 17.2)), GY - 0.2 * MH, K.lerp(3.1, 3.3, K.prog(t, 15.3, 17.2)), 1180, 540, { dof: 1 }) },
    // 3a the day goes on: customers come and buy
    { a: 17.2, b: 20.6, fade: 0.4, cam: (t) => look(K.lerp(-860, -830, K.prog(t, 17.2, 20.6)), GY - 0.3 * MH, 1.2, 1500, 540) },
    // 3b closer on the merchant serving
    { a: 20.6, b: 23.6, cam: (t) => look(K.lerp(-850, -830, K.prog(t, 20.6, 23.6)), GY - 0.55 * MH, 1.75, 1250, 540) },
    // 3c wide: noon; his baskets filled again; the poor man content by the wall
    { a: 23.6, b: 27.0, cam: (t) => look(K.lerp(-760, -660, K.prog(t, 23.6, 27.0)), GY - 0.1 * MH, K.lerp(1.0, 0.92, K.prog(t, 23.6, 27.0)), 1560) },
    // 4a noon, the potter's mat; the hurried porter
    { a: 27.0, b: 29.2, fade: 0.5, cam: (t) => look(K.lerp(1500, 1560, K.prog(t, 27.0, 29.2)), GY - 0.2 * MH, 1.05, 1540) },
    // 4b the stumble, the jars fall
    { a: 29.2, b: 30.7, cam: (t) => look(1640, GY - 0.35 * MH, K.lerp(1.6, 1.72, K.prog(t, 29.2, 30.7)), 1420) },
    // 4c the potter points at the shards; the porter on his knee, his hands open
    { a: 30.7, b: 33.8, cam: (t) => look(K.lerp(1640, 1650, K.prog(t, 30.7, 33.8)), GY - 0.5 * MH, K.lerp(1.85, 2.0, K.prog(t, 30.7, 33.8)), 1290) },
    // 5a the pardon: his hand on the porter's shoulder
    { a: 33.8, b: 36.8, cam: (t) => look(K.lerp(1610, 1620, K.prog(t, 33.8, 36.8)), GY - 0.55 * MH, K.lerp(2.0, 2.15, K.prog(t, 33.8, 36.8)), 1250) },
    // 5b he helps him with his load; the people greet the potter
    { a: 36.8, b: 41.0, cam: (t) => look(kk(t, [[36.8, 1600], [39.2, 1700], [41.0, 1712]]), GY - 0.45 * MH, kk(t, [[36.8, 1.4], [39.2, 1.5], [41.0, 1.9]]), 1330) },
    // 6a afternoon: the respected man carrying his own sack
    { a: 41.0, b: 45.0, fade: 0.6, cam: (t) => { const X = walkState('R', t).X; return look(Math.min(X + 120, 2930), GY - 0.3 * MH, 1.25, 1480, 540, { fg: 1 }); } },
    // 6b he sits on the ground with the two poor men and shares their bread
    { a: 45.0, b: 49.0, cam: (t) => look(K.lerp(2930, 2940, K.prog(t, 45, 49)), GY - 0.25 * MH, K.lerp(2.0, 2.2, K.prog(t, 45, 49)), 1370) },
    // 7a he rises and lifts his sack onto his shoulder
    { a: 49.0, b: 51.2, cam: (t) => look(K.lerp(2880, 2900, K.prog(t, 49, 51.2)), GY - 0.5 * MH, 1.7, 1300) },
    // 7b he walks on; the men he passes rise and greet him; the camera rises
    { a: 51.2, b: 56.0, cam: (t) => { const X = walkState('R', t).X, u = io(t, 51.2, 56.0); return look(X + K.lerp(140, 260, u), K.lerp(GY - 0.45 * MH, GY - 1.2 * MH, u), K.lerp(1.45, 1.0, u), K.lerp(1330, 1500, u)); } },
    // 8 the market in the golden light (the hadith page comes over it)
    { a: 56.0, b: 1e9, fade: 0.9, cam: (t) => look(K.lerp(3500, 3640, K.prog(t, 56, D.duration)), GY - 0.15 * MH, K.lerp(0.82, 0.74, K.prog(t, 56, D.duration)), 1620) },
  ];
}
function shotAt(t) { for (let i = SHOTS.length - 1; i >= 0; i--) if (t >= SHOTS[i].a) return i; return 0; }
function camAt(t) { const c = SHOTS[shotAt(t)].cam(t); c.hz = c.hy + (-40 - c.y) * c.z; return c; }
function storyAt(t) { const s = SHOTS[shotAt(t)]; return s.story ? s.story(t) : t; }

// ------------------------------------------------------------------ setup
function setup(k, d) {
  K = k; D = d;
  for (const l of D.labels) { T[l.key] = l.start; E[l.key] = l.end; }
  for (const e of D.sfx || []) {
    if (e.type !== 'steps' || !e.who) continue;
    (WALKS[e.who] = WALKS[e.who] || []).push({ a: e.start, b: e.end, x0: e.x0, dir: e.dir, V: (STEP * MH) / e.period, at: e.at ?? e.start });
  }
  for (const w of Object.values(WALKS)) w.sort((p, q) => p.at - q.at);
  buildShots();
  [TL, TLX] = K.mk(K.W, K.H); [MSK, MSKX] = K.mk(K.W, K.H); [FZ, FZX] = K.mk(K.W, K.H); [LO, LOX] = K.mk(K.W / 2, K.H / 2);
  for (const f of FACS) SPR.push(paintFacade(f));
  let X = -3600, i = 0;
  while (X < 6400) {
    const r = K.rnd(i, 3), type = r < 0.55 ? 'house' : r < 0.85 ? 'palm' : 'house2';
    const w = type === 'palm' ? 60 : K.rr(i, 4, 140, 260);
    MID.push({ X, w, h: type === 'palm' ? K.rr(i, 5, 260, 380) : K.rr(i, 5, 110, 260), type, k: K.rr(i, 6, -0.07, 0.07), i });
    X += type === 'palm' ? K.rr(i, 7, 50, 140) : w * K.rr(i, 8, 0.75, 1.05);
    i++;
  }
  for (const [lit, sh] of [['#fffaf2', '#c3cddd'], ['#ffdcb0', '#c08a96'], ['#334070', '#151c3c']]) {
    const [c, x] = K.mk(2400, 820);
    for (let i = 0; i < 15; i++) {
      const cx = K.rnd(i, 411) * 2400, cy = 140 + Math.pow(K.rnd(i, 412), 0.8) * 600, L = 260 + K.rnd(i, 413) * 520, Tt = 26 + K.rnd(i, 414) * 40 * (cy / 820 + 0.4);
      for (let k = 0; k < 60; k++) {
        const u = K.rnd(i * 97 + k, 405) - 0.5, v = K.rnd(i * 97 + k, 406), dx = u * L, bump = Math.cos(u * Math.PI) * Tt;
        const yy = cy - v * bump, col = K.mix(sh, lit, Math.pow(v, 0.7));
        for (const ox of [0, 2400, -2400]) K.dab(x, cx + dx + ox, yy, 50 + K.rnd(i * 97 + k, 407) * 140 * Math.cos(u * 2.6), 6 + 14 * K.rnd(i * 97 + k, 408), (K.rnd(i * 97 + k, 409) - 0.5) * 0.06, col, 0.35, i * 1000 + k, 4);
      }
    }
    CLOUD.push(c);
  }
  for (let j = 0; j < 90; j++) FARP.push({ X: -3600 + j * 130 + K.rr(j, 9, -40, 40), h: K.rr(j, 10, 70, 140), i: j });
}

// ------------------------------------------------------------------ the street engine (painted facades, sky, ground, layers)
function wallPath(x, f, wob) {
  const w = f.w, h = f.h;
  x.beginPath(); x.moveTo(-2, 4); x.lineTo(-1, -h * 0.5); x.lineTo(2, -h + 2);
  for (let u = 2; u <= w - 2; u += 12) x.lineTo(u, -h + wob * (K.rnd(u, f.seed) - 0.5));
  x.lineTo(w - 2, -h + 2); x.lineTo(w + 1, -h * 0.5); x.lineTo(w + 2, 4); x.closePath();
}

function paintFacade(f) {
  const pad = 40, top = 90, w = f.w, h = f.h, low = f.kind === 'wall' || f.kind === 'cwall';
  const [c, x] = K.mk((w + 2 * pad) * PS, (h + top + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, (h + top) * PS);
  const col = f.col, S = f.seed;
  const g = x.createLinearGradient(0, -h, 0, 0);
  g.addColorStop(0, K.shade(col, 0.08)); g.addColorStop(0.7, col); g.addColorStop(1, K.shade(col, -0.16));
  wallPath(x, f, 3); x.fillStyle = g; x.fill();
  x.save(); wallPath(x, f, 3); x.clip();
  for (let i = 0; i < (w * h) / 260; i++) {
    const cx = K.rnd(i, S) * w, cy = -K.rnd(i, S + 1) * h;
    K.dab(x, cx, cy, 18 + K.rnd(i, S + 2) * 60, 3 + K.rnd(i, S + 3) * 7, (K.rnd(i, S + 4) - 0.5) * 0.25, K.shade(col, (K.rnd(i, S + 5) - 0.5) * 0.18), 0.32, i + S * 1000, 3);
  }
  const nPatch = low ? Math.round(w / 260) + 2 : 2;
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
  const gg = x.createLinearGradient(0, -60, 0, 0); gg.addColorStop(0, K.rgba('#3a2414', 0)); gg.addColorStop(1, K.rgba('#3a2414', 0.32));
  x.fillStyle = gg; x.fillRect(-4, -60, w + 8, 64);
  for (let s = 0; s < w / 30; s++) {
    const sx = K.rr(s, S + 10, 6, w - 6), L = K.rr(s, S + 11, 30, 120);
    const sg = x.createLinearGradient(0, -h + 20, 0, -h + 20 + L); sg.addColorStop(0, K.rgba('#5a3e28', 0.16)); sg.addColorStop(1, K.rgba('#5a3e28', 0));
    x.fillStyle = sg; x.fillRect(sx, -h + 20, K.rr(s, S + 12, 3, 9), L);
  }
  if (low) {
    x.strokeStyle = K.rgba('#3a2414', 0.45); x.lineWidth = 1.5;
    for (let q = 0; q < Math.round(w / 140); q++) {
      let cx = K.rr(q, S + 13, 10, w - 10), cy = -K.rr(q, S + 14, 20, h - 30);
      x.beginPath(); x.moveTo(cx, cy);
      for (let st = 0; st < 5; st++) { cx += K.rr(q * 7 + st, S + 15, -10, 10); cy += K.rr(q * 7 + st, S + 16, 8, 18); x.lineTo(cx, cy); }
      x.stroke();
    }
  }
  const eg = x.createLinearGradient(0, 0, w, 0);
  eg.addColorStop(0, K.rgba('#fff4dc', 0.16)); eg.addColorStop(Math.min(0.08, 60 / w), K.rgba('#fff4dc', 0)); eg.addColorStop(Math.max(0.9, 1 - 50 / w), K.rgba('#2a1a10', 0)); eg.addColorStop(1, K.rgba('#2a1a10', 0.22));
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
  if (!low) {
    for (let u = 22; u < w - 16; u += 40) {
      x.fillStyle = K.rgba('#2a1a10', 0.25); x.fillRect(u + 2, -h + 30, 11, 10);
      x.fillStyle = '#6e4c30'; x.beginPath(); x.roundRect(u, -h + 26, 11, 9, 3); x.fill();
    }
  }
  for (const wd of f.wins || []) paintWindow(x, f, wd);
  const dr = f.door;
  if (dr) {
    const { x: dx, w: dw, h: dh } = dr, r = dw / 2;
    const arch = () => { x.beginPath(); x.moveTo(dx, 0); x.lineTo(dx, -dh + r); x.arc(dx + r, -dh + r, r, Math.PI, 0); x.lineTo(dx + dw, 0); x.closePath(); };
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
      x.fillStyle = '#c9a868'; x.beginPath(); x.arc(dx + dw * 0.78, -dh * 0.45, 3.6, 0, K.TAU); x.fill();
    } else {
      // an open gateway: the bright courtyard beyond (sand and a palm trunk)
      const ig = x.createLinearGradient(0, -dh, 0, 0); ig.addColorStop(0, '#e9d2a8'); ig.addColorStop(0.6, '#d8b88a'); ig.addColorStop(1, '#b89466');
      x.save(); arch(); x.clip(); x.fillStyle = ig; x.fillRect(dx, -dh, dw, dh);
      x.fillStyle = '#8a6a48'; x.fillRect(dx + dw * 0.62, -dh, 12, dh);
      x.fillStyle = K.rgba('#2a1a10', 0.35); x.fillRect(dx, -dh, 10, dh);
      x.restore();
    }
    x.fillStyle = K.shade(col, -0.22); x.beginPath(); x.roundRect(dx - 8, -6, dw + 16, 8, 3); x.fill();
  }
  if (f.kind === 'shop') paintShopFront(x, f);
  return { c, f, pad, top, X0: f.x0 - pad, Y0: BASE - h - top, w: w + 2 * pad, h: h + top + 6 };
}

function paintWindow(x, f, wd) {
  const [cx, cy, kind, ww = 0, wh = 0, shutter = '#6e4a2c'] = wd;
  const dark = '#22160e';
  let rect;
  if (kind === 'slit') {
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
    x.fillStyle = shutter;
    x.beginPath(); x.roundRect(cx - w2 - 16, cy - h2 / 2 + 10, 14, h2 - 10, 2); x.fill();
    x.beginPath(); x.roundRect(cx + w2 + 2, cy - h2 / 2 + 10, 14, h2 - 10, 2); x.fill();
    x.strokeStyle = K.rgba('#000000', 0.25); x.lineWidth = 1.2;
    for (const sx of [cx - w2 - 9, cx + w2 + 9]) for (let k = 0; k < 6; k++) { x.beginPath(); x.moveTo(sx - 5, cy - h2 / 2 + 16 + k * 8); x.lineTo(sx + 5, cy - h2 / 2 + 16 + k * 8); x.stroke(); }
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
    for (const bx of [x0 + 10, x0 + bw - 22]) { x.beginPath(); x.moveTo(bx, y0 + bh); x.lineTo(bx + 12, y0 + bh); x.lineTo(bx + 6, y0 + bh + 22); x.closePath(); x.fill(); }
    rect = [x0 + 8, y0 + 8, bw - 16, bh - 22];
  }
  if (rect) WINS.push({ X: f.x0 + rect[0] + rect[2] / 2, Y: BASE + rect[1] + rect[3] / 2, w: rect[2], h: rect[3], lit: K.rnd(WINS.length, 77) < 0.6, k: K.rnd(WINS.length, 78), kind, house: f.kind });
}

function paintShopFront(x, f) {
  const [o0, o1] = f.open, oh = f.openH;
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
        const jw = 26 + 14 * K.rnd(n + f.seed, 36), jh = 40 + 26 * K.rnd(n + f.seed, 37), c = jarCols[(n + f.seed) % jarCols.length];
        x.fillStyle = c; x.beginPath(); x.ellipse(u + jw / 2, sy - jh * 0.42, jw / 2, jh * 0.42, 0, 0, K.TAU); x.fill();
        x.fillRect(u + jw * 0.32, sy - jh, jw * 0.36, jh * 0.3);
        x.fillStyle = K.shade(c, 0.25); x.beginPath(); x.ellipse(u + jw * 0.35, sy - jh * 0.5, jw * 0.1, jh * 0.18, 0, 0, K.TAU); x.fill();
        u += jw + 12 + 10 * K.rnd(n, 38);
      } else {
        const cw2 = 44 + 10 * K.rnd(n, 39), stack = 2 + Math.floor(3 * K.rnd(n + f.seed, 40));
        for (let s = 0; s < stack; s++) { x.fillStyle = clothCols[(n + s * 2 + f.seed) % clothCols.length]; x.beginPath(); x.roundRect(u, sy - 15 * (s + 1), cw2, 14, 4); x.fill(); x.fillStyle = K.rgba('#000000', 0.18); x.fillRect(u, sy - 15 * (s + 1) + 10, cw2, 4); }
        u += cw2 + 10;
      }
      n++;
    }
  }
  for (let s = 0; s < 4; s++) {
    const sx = o1 - 70 - s * 52, sh = 50 + 12 * K.rnd(s, 41);
    x.fillStyle = K.shade('#c2a274', (K.rnd(s, 42) - 0.5) * 0.15);
    x.beginPath(); x.moveTo(sx - 24, 0); x.quadraticCurveTo(sx - 30, -sh * 0.7, sx - 10, -sh); x.lineTo(sx + 10, -sh); x.quadraticCurveTo(sx + 30, -sh * 0.7, sx + 24, 0); x.closePath(); x.fill();
  }
  const shg = x.createLinearGradient(0, -oh, 0, -oh + 80); shg.addColorStop(0, K.rgba('#000000', 0.45)); shg.addColorStop(1, K.rgba('#000000', 0));
  x.fillStyle = shg; x.fillRect(o0, -oh, o1 - o0, 80);
  x.restore();
  x.fillStyle = '#6e4a2e'; x.fillRect(o0 - 16, -oh - 18, o1 - o0 + 32, 20);
  x.fillRect(o0 - 14, -oh, 14, oh); x.fillRect(o1, -oh, 14, oh);
}

function walkState(who, t) {
  const ws = WALKS[who];
  if (!ws) return null;
  let cur = null;
  for (const w of ws) if (t >= w.at) cur = w;
  if (!cur) return { X: ws[0].x0, walking: null, dir: ws[0].dir, before: true };
  const tt = K.clamp(t, cur.a, cur.b), X = cur.x0 + cur.dir * cur.V * (tt - cur.a);
  return { X, walking: t > cur.a && t < cur.b ? { dist: (cur.V * (t - cur.a)) / MH } : null, dir: cur.dir, w: cur };
}

function S(cam, X, Y, p = 1) { return K.proj(cam, X, Y, p); }
function bag(ctx, x, y, s, col, k = 1, sw = 0) {
  // a cloth money bag hanging from the hand at (x, y): a gathered frill above a red cord, a round soft pouch below
  const w = 0.1 * s * k, h = 0.1 * s * k;
  ctx.save(); ctx.translate(x, y); ctx.rotate(sw);
  ctx.fillStyle = K.shade(col, -0.08);
  ctx.beginPath(); ctx.moveTo(-w * 0.12, h * 0.12); ctx.lineTo(-w * 0.24, -h * 0.08); ctx.lineTo(-w * 0.08, -h * 0.02); ctx.lineTo(0, -h * 0.12); ctx.lineTo(w * 0.08, -h * 0.02); ctx.lineTo(w * 0.24, -h * 0.08); ctx.lineTo(w * 0.12, h * 0.12); ctx.closePath(); ctx.fill();
  const g = ctx.createRadialGradient(-w * 0.18, h * 0.42, w * 0.04, 0, h * 0.55, w * 0.7);
  g.addColorStop(0, K.shade(col, 0.28)); g.addColorStop(0.55, col); g.addColorStop(1, K.shade(col, -0.32));
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-w * 0.13, h * 0.12);
  ctx.bezierCurveTo(-w * 0.62, h * 0.3, -w * 0.62, h * 0.98, 0, h * 0.98); ctx.bezierCurveTo(w * 0.62, h * 0.98, w * 0.62, h * 0.3, w * 0.13, h * 0.12); ctx.closePath(); ctx.fill();
  // folds of the cloth and the weight of the coins at the bottom
  ctx.strokeStyle = K.rgba(K.shade(col, -0.45), 0.6); ctx.lineWidth = Math.max(1, s * 0.004);
  for (const fx of [-0.16, 0.05, 0.2]) { ctx.beginPath(); ctx.moveTo(fx * w * 0.6, h * 0.17); ctx.quadraticCurveTo(fx * w * 1.6, h * 0.5, fx * w * 1.2, h * 0.78); ctx.stroke(); }
  ctx.strokeStyle = '#a8382e'; ctx.lineWidth = Math.max(1.5, s * 0.009); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-w * 0.16, h * 0.12); ctx.lineTo(w * 0.16, h * 0.12); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(w * 0.12, h * 0.13); ctx.quadraticCurveTo(w * 0.28, h * 0.3, w * 0.2, h * 0.46); ctx.stroke();
  ctx.restore();
}

function handPt(a, i, useDrawn) {
  const s = a.screen.s, h = useDrawn && a.pose._hands ? a.pose._hands[i] : a.pose.hands[i];
  return [a.screen.sx + a.facing * h[0] * s, a.screen.sy + h[1] * s];
}

function castShadow(ctx, sx, sy, s, P, a) {
  const L = P.shadowL;
  if (L <= 0.05 || a.shade) return;
  ctx.save(); ctx.globalAlpha = 0.2 * Math.min(1, L) * (a.alpha ?? 1);
  ctx.translate(sx, sy); ctx.transform(1, 0, P.dir * L * 0.9, 0.12, 0, 0);
  ctx.drawImage(K.glowSprite('#1a0e06'), -s * 0.16, -s * 1.0, s * 0.32, s * 1.0);
  ctx.restore();
}

function sky(ctx, t, P, cam) {
  const hz = cam.hz;
  const g = ctx.createLinearGradient(0, Math.min(0, hz - 1500), 0, hz);
  g.addColorStop(0, P.top); g.addColorStop(0.5, P.mid); g.addColorStop(0.86, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, K.W, Math.max(0, hz + 2));
  ctx.fillStyle = P.hor; ctx.fillRect(0, hz, K.W, K.H - hz);
  if (P.star > 0.01) K.stars(ctx, t, { n: 200, y0: 0, y1: hz - 60, a: P.star, seed: 37, ox: -cam.x * 0.02 });
  if (P.moon > 0.01) K.moon(ctx, 300 - cam.x * 0.02 + 2000 * 0.02 * 0, 230, 28, P.moon, { phase: 0.3, side: 1, darkCol: K.mix(P.top, P.mid, 0.4) });
  if (P.sunA > 0.01) {
    const sx = P.sunX * K.W - cam.x * 0.02 + (cam.x > 3000 ? 100 : 0), sy = hz - P.sunY;
    K.sun(ctx, sx, sy, 34, P.sunA * K.clamp((hz + 30 - sy) / 120), { col: '#fff4d8', halo: K.mix('#ffd9a0', '#ff9a5a', P.gold) });
  }
  clouds(ctx, t, P, cam);
}

function clouds(ctx, t, P, cam) {
  const hz = cam.hz, w = 2400, h = 820, sc = 1 + (cam.z - 1) * 0.04, y = hz - 230 - h * sc, speed = cam.lapse ? 160 : 9, off = -(((t * speed + cam.x * 0.04) % w) + w) % w;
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
  ctx.fillStyle = P.far; ctx.beginPath(); ctx.moveTo(0, hz + 4);
  for (let sx = 0; sx <= K.W + 10; sx += 10) { const X = (sx - cam.cx) / zp + cam.x * 0.08; ctx.lineTo(sx, hz - (40 + 90 * K.fbm1(X / 700, 5, 3) + 40 * K.fbm1(X / 210, 6, 2)) * zp); }
  ctx.lineTo(K.W, hz + 4); ctx.closePath(); ctx.fill();
  K.haze(ctx, hz - 10, 70, P.hazeC, P.hazeA);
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

function ground(x, cam, t, P) {
  const yb = S(cam, 0, BASE)[1];
  const g = x.createLinearGradient(0, yb, 0, K.H);
  g.addColorStop(0, K.shade(P.ground, 0.04)); g.addColorStop(0.35, P.ground); g.addColorStop(1, P.groundD);
  x.fillStyle = g; x.fillRect(0, yb - 2, K.W, K.H - yb + 2);
  const z = cam.z, Xa = cam.x - cam.cx / z - 100, Xb = cam.x + (K.W - cam.cx) / z + 100;
  for (let i = Math.floor(Xa / 34); i < Xb / 34; i++) {
    const X = i * 34 + K.rr(i, 55, 0, 30), Y = BASE + 24 + Math.pow(K.rnd(i, 56), 1.3) * 520;
    const [px, py] = S(cam, X, Y), r = (2 + 5 * K.rnd(i, 57)) * z;
    if (py > K.H + 10) continue;
    x.fillStyle = K.rgba(K.rnd(i, 58) < 0.5 ? '#6a4a30' : '#f4e2c4', 0.3 + 0.2 * K.rnd(i, 59));
    x.beginPath(); x.ellipse(px, py, r * 1.6, r * 0.7, 0, 0, K.TAU); x.fill();
  }
  for (const [Y, a] of [[BASE + 110, 0.12], [BASE + 150, 0.08]]) {
    x.strokeStyle = K.rgba('#6a4a30', a); x.lineWidth = 6 * z; x.beginPath();
    for (let sx = -20; sx <= K.W + 20; sx += 20) { const X = (sx - cam.cx) / z + cam.x; const yy = S(cam, X, Y + 6 * Math.sin(X / 300))[1]; sx === -20 ? x.moveTo(sx, yy) : x.lineTo(sx, yy); }
    x.stroke();
  }
  const ao = x.createLinearGradient(0, yb - 4, 0, yb + 34 * z); ao.addColorStop(0, K.rgba('#2a1608', 0.4)); ao.addColorStop(1, K.rgba('#2a1608', 0));
  x.fillStyle = ao; x.fillRect(0, yb - 4, K.W, 38 * z + 4);
}

function bigPalm(x, cam, t, P, X, Yb, H, seed) {
  const [px, py, z] = S(cam, X, Yb), h = H * z;
  if (px < -500 || px > K.W + 500) return;
  const sway = Math.sin(t * 0.8 + seed) * 0.5 + Math.sin(t * 1.9 + seed) * 0.2;
  const trunk = K.mix('#7a5a3c', '#22202e', P.night), leaf = K.mix('#4f6a3a', '#141c26', P.night), leafD = K.shade(leaf, -0.25);
  const tx = px + 18 * z + sway * 6 * z, ty = py - h;
  x.save(); x.lineCap = 'round';
  x.strokeStyle = trunk; x.lineWidth = 26 * z;
  x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo(px + 30 * z, py - h * 0.5, tx, ty); x.stroke();
  x.strokeStyle = K.rgba('#000000', 0.22); x.lineWidth = 3 * z;
  for (let k = 1; k < 14; k++) { const u = k / 14, cx = K.lerp(px, tx, u) + Math.sin(u * Math.PI) * 18 * z, cy = K.lerp(py, ty, u); x.beginPath(); x.moveTo(cx - 12 * z, cy); x.lineTo(cx + 12 * z, cy - 5 * z); x.stroke(); }
  for (let k = 0; k < 11; k++) {
    const a = -Math.PI / 2 + (k / 10 - 0.5) * 3.6 + sway * 0.05 * (k % 2 ? 1 : -1), L = (170 + 40 * (k % 3)) * z;
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.55 + L * 0.32;
    x.fillStyle = k % 2 ? leaf : leafD;
    x.beginPath(); x.moveTo(tx, ty);
    x.quadraticCurveTo(tx + Math.cos(a) * L * 0.6, ty + Math.sin(a) * L * 0.6 - L * 0.16, ex, ey);
    x.quadraticCurveTo(tx + Math.cos(a) * L * 0.5, ty + Math.sin(a) * L * 0.5 + L * 0.03, tx, ty + 4 * z); x.fill();
  }
  const fr = fruitCol(t, P);
  if (fr.n) {
    x.fillStyle = K.mix(fr.col, '#2a1c20', P.night);
    for (let k = 0; k < 7; k++) { x.beginPath(); x.arc(tx + (k - 3) * 8 * z, ty + 22 * z + (k % 2) * 9 * z, 7 * z, 0, K.TAU); x.fill(); }
  }
  x.restore();
}

function shopProps(x, cam, t, P) {
  const z = cam.z;
  for (const f of SHOPS) {
    const o0 = f.x0 + f.open[0] - 22, o1 = f.x0 + f.open[1] + 22, top = BASE - f.openH - 22;
    const [ax0, ay0] = S(cam, o0, top), [ax1] = S(cam, o1, top);
    if (ax1 < -50 || ax0 > K.W + 50) continue;
    const drop = 54 * z, sw = Math.sin(t * 1.4 + f.seed) * 3 * z, stripes = 14, ww = (ax1 - ax0) / stripes;
    for (let k = 0; k < stripes; k++) {
      const xa = ax0 + k * ww, xb = xa + ww;
      x.fillStyle = k % 2 ? f.awn[1] : f.awn[0];
      x.beginPath(); x.moveTo(xa, ay0); x.lineTo(xb, ay0); x.lineTo(xb + sw, ay0 + drop); x.quadraticCurveTo((xa + xb) / 2 + sw, ay0 + drop + 16 * z, xa + sw, ay0 + drop); x.closePath(); x.fill();
    }
    const ag = x.createLinearGradient(0, ay0, 0, ay0 + drop); ag.addColorStop(0, K.rgba('#000000', 0.25)); ag.addColorStop(1, K.rgba('#000000', 0));
    x.fillStyle = ag; x.fillRect(ax0, ay0, ax1 - ax0, drop);
    x.fillStyle = '#5a3a22'; x.fillRect(ax0 - 4 * z, ay0 - 8 * z, ax1 - ax0 + 8 * z, 10 * z);
    for (let j = 0; j < 2; j++) {
      const [jx, jy] = S(cam, f.x0 - 8 + j * 34, BASE + 22 + (j % 2) * 8), r = (20 + 6 * (j % 2)) * z;
      x.fillStyle = ['#b06a40', '#9a5a36'][j]; x.beginPath(); x.ellipse(jx, jy - r, r * 0.8, r, 0, 0, K.TAU); x.fill();
      x.fillRect(jx - r * 0.3, jy - r * 2.2, r * 0.6, r * 0.5);
      x.fillStyle = K.rgba('#ffffff', 0.12); x.beginPath(); x.ellipse(jx - r * 0.3, jy - r * 1.1, r * 0.2, r * 0.45, 0, 0, K.TAU); x.fill();
    }
  }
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

function foreground(x, cam, t, P) {
  if (!cam.fg) return;
  const p = 1.35, k = cam.z * 1.45, base = K.mix('#5a3e26', '#10101c', P.night), dk = K.shade(base, -0.35);
  soft(x, 0.33, (x) => {
    for (const [X, kind] of FG) {
      const sx = cam.cx + (X - cam.x * p) * k, by = K.H + 40;
      if (sx < -300 || sx > K.W + 300) continue;
      if (kind === 'palm') {
        const g = x.createLinearGradient(sx - 70, 0, sx + 70, 0); g.addColorStop(0, dk); g.addColorStop(0.35, base); g.addColorStop(0.7, K.shade(base, 0.18)); g.addColorStop(1, dk);
        x.fillStyle = g; x.beginPath(); x.moveTo(sx - 75, by); x.quadraticCurveTo(sx - 52, by - 1000, sx - 30, -60); x.lineTo(sx + 52, -60); x.quadraticCurveTo(sx + 66, by - 1000, sx + 75, by); x.closePath(); x.fill();
        x.strokeStyle = K.rgba('#000000', 0.3); x.lineWidth = 7;
        for (let yy = by; yy > -60; yy -= 46) { const hw = 75 - (by - yy) * 0.022; x.beginPath(); x.moveTo(sx - hw, yy); x.quadraticCurveTo(sx, yy - 22, sx + hw, yy - 6); x.stroke(); }
      } else {
        const g = x.createRadialGradient(sx - 50, by - 200, 20, sx, by - 130, 200); g.addColorStop(0, K.shade(K.mix('#b06a40', '#1a1a2a', P.night), 0.1)); g.addColorStop(1, K.mix('#5a3020', '#0c0c16', P.night));
        x.fillStyle = g; x.beginPath(); x.ellipse(sx, by - 130, 135, 170, 0, 0, K.TAU); x.fill();
        x.fillRect(sx - 46, by - 330, 92, 60); x.fillStyle = K.shade(K.mix('#b06a40', '#1a1a2a', P.night), -0.1); x.beginPath(); x.ellipse(sx, by - 330, 58, 14, 0, 0, K.TAU); x.fill();
      }
    }
  });
}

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

function dust(x, cam, t, P) {
  if (P.dust <= 0.02) return;
  K.motes(x, t, { n: 46, y0: 300, y1: 1800, col: '#fff0d0', a: 0.35 * P.dust, r: [1.2, 3.2], rise: 6, seed: 23, sway: 60 });
}

function lights(ctx, cam, t, P) {
  if (P.win > 0.02) {
    for (const w of WINS) {
      const home = w.house === 'homeH';
      if (!w.lit && !home) continue;
      const [wx, wy, z] = S(cam, w.X, w.Y); if (wx < -100 || wx > K.W + 100) continue;
      const fl = 0.85 + 0.15 * Math.sin(t * (2 + 3 * w.k) + w.k * 9), on = P.win * (home ? 1 : K.sstep(w.k * 0.6, w.k * 0.6 + 0.3, P.win + 0.25));
      const rw = w.w * z * 0.8, rh = w.h * z * 0.8;
      ctx.save(); ctx.globalAlpha = 0.78 * on * fl; ctx.fillStyle = '#ffc878'; ctx.fillRect(wx - rw / 2, wy - rh / 2, rw, rh); ctx.restore();
      K.glow(ctx, wx, wy, 90 * z, '#ffb25a', 0.42 * on * fl);
    }
  }
  if (P.sunA > 0.05 && P.gold > 0.05) K.glow(ctx, P.sunX * K.W, cam.hz - P.sunY * 0.6, 900, '#ffcf96', 0.16 * P.gold * P.sunA, 'lighter', 0.8);
}

function draw(ctx, t) {
  const i = shotAt(t), sh = SHOTS[i];
  renderShot(ctx, t, camAt(t), sh);
  if (sh.fade && i > 0 && t < sh.a + sh.fade) {
    if (FZ_KEY !== i - 1) {
      const tf = sh.a - 1 / 60, ps = SHOTS[i - 1], c = ps.cam(tf); c.hz = c.hy + (-40 - c.y) * c.z;
      FZX.setTransform(1, 0, 0, 1, 0, 0); FZX.globalAlpha = 1; FZX.globalCompositeOperation = 'source-over'; FZX.filter = 'none';
      FZX.fillStyle = '#000'; FZX.fillRect(0, 0, K.W, K.H);
      renderShot(FZX, tf, c, ps); FZ_KEY = i - 1;
    }
    ctx.save(); ctx.globalAlpha = 1 - K.ease.inOutSine(K.prog(t, sh.a, sh.a + sh.fade)); ctx.drawImage(FZ, 0, 0); ctx.restore();
  }
}

function fruitCol() { return { col: '#a0582a', n: 1 }; }

const FG = [[-1500, 'jar'], [-950, 'palm'], [-380, 'jar'], [2250, 'palm'], [2620, 'jar'], [3050, 'palm']];


// ------------------------------------------------------------------ actors
const REST = [[-0.02, -0.5], [0.02, -0.49]];
const CHESTP = [0.06, -0.66];
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const breathe = (t, ph = 0) => 0.004 * Math.sin(t * 1.9 + ph);
function turn(t, a, from, to, d = 0.3) {
  if (t <= a) return from; if (t >= a + d) return to;
  const u = (t - a) / d, f = K.lerp(from, to, (1 - Math.cos(Math.PI * u)) / 2);
  return Math.sign(f || to) * Math.max(0.14, Math.abs(f));
}
function stand(a, lean, hands, head) { a.pose = K.standPose({ lean, hands, headTilt: head }); return a; }
// the merchant: sets out his baskets, gives, then serves his customers
function stateM(st) {
  const a = { who: 'M', X: MX, Y: GY - 8, sc: 1, facing: -1, look: LOOK.M, on: st < 27.2 };
  if (!a.on) return a;
  const ws = walkState('M', st); a.X = ws.X;
  let lean = 0.02, head = breathe(st), hands = [REST[0], REST[1].slice()];
  if (ws.walking) { a.facing = ws.dir; a.coins = ws.dir > 0; return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.05 }) }; }
  if (st < 11.9) {                                         // setting out the baskets (bending to the front row)
    const cyc = ((st - 4.6) % 2.2) / 2.2, bend = Math.sin(Math.PI * K.clamp(cyc / 0.6));
    hands[1] = mixP([0.12, -0.5], [0.3, -0.26], bend); hands[0] = mixP(REST[0], [0.22, -0.3], bend * 0.8);
    lean += 0.32 * bend; head += 0.2 * bend;
    const see = io(st, 10.6, 11.1); a.facing = -1 + 0 * see; head += -0.05 * see;
    return stand(a, lean, hands, head);
  }
  if (st < 14.0) {                                         // he turns, sees him; to the cash box: a few coins
    a.facing = st < 12.75 ? turn(st, 11.9, -1, 1, 0.3) : st < 13.6 ? turn(st, 12.75, 1, -1, 0.3) : turn(st, 13.6, -1, 1, 0.3);
    const look2 = pulse(st, 12.2, 12.4, 12.55, 12.75), reach = pulse(st, 13.05, 13.25, 13.4, 13.6);
    hands[1] = mixP(REST[1], [0.34, -0.3], reach); lean += 0.25 * reach; head += 0.16 * reach - 0.05 * look2;
    a.coins = st > 13.35;
    if (st >= 13.6) hands[1] = mixP(REST[1], [0.16, -0.56], io(st, 13.6, 13.9));
    return stand(a, lean, hands, head);
  }
  if (st < 16.5) {                                         // at the poor man: he bends and lets the coins go into the bowl
    a.facing = 1;
    const bend = io(st, 15.25, 15.6) * (1 - io(st, 16.1, 16.45));
    const bw = toLocal(a, BOWL.X, BOWL.Y - 0.08 * MH);
    hands[1] = mixP([0.16, -0.56], [bw[0], bw[1]], bend); lean += 0.42 * bend; head += 0.22 * bend;
    a.coins = st < 15.9;
    return stand(a, lean, hands, head);
  }
  // serving the customers: hands a basket of dates, takes the coins; refills from the sacks
  a.facing = -1;
  const sale = (t0) => pulse(st, t0, t0 + 0.4, t0 + 1.0, t0 + 1.4);
  const s1 = sale(18.9) + sale(22.3) + sale(25.5), refill = pulse(st, 24.0, 24.4, 24.9, 25.3);
  hands[1] = mixP(mixP(REST[1], [0.3, -0.56], K.clamp(s1)), [-0.05, -0.3], refill); hands[0] = mixP(REST[0], [0.2, -0.5], K.clamp(s1) * 0.6);
  lean += 0.08 * K.clamp(s1) - 0.12 * refill; head += 0.06 * K.clamp(s1) + 0.1 * refill;
  if (refill > 0.05) a.facing = 1;
  return stand(a, lean, hands, head);
}
function toLocal(a, X, Y) { const s = MH * (a.sc || 1), f = Math.sign(a.facing) || 1; return [((X - a.X) / s) * f, (Y - a.Y) / s]; }
function stateP(st) {
  const a = { who: 'P', X: PX, Y: GY - 2, sc: 0.98, facing: -1, look: LOOK.P, on: st >= 4.0 && st < 27.2 };
  if (!a.on) return a;
  const ws = walkState('P', st); a.X = ws.X;
  if (ws.walking || st < 9.0) { a.facing = 1; return { ...a, pose: K.walkPose(ws.walking ? ws.walking.dist : 0, { lean: 0.09, stride: 0.5 }) }; }
  const up = io(st, 15.5, 16.0) * (1 - io(st, 17.4, 18.0)), thanks = pulse(st, 16.2, 16.5, 17.0, 17.4);
  const hands = [mixP([0.16, -0.17], [0.18, -0.42], up), mixP([0.19, -0.16], [0.21, -0.41], up)];
  a.pose = K.sitPose({ seat: 0, lean: 0.08 + 0.05 * up - 0.08 * thanks, hands, headTilt: 0.06 - 0.05 * up + 0.12 * thanks + breathe(st, 1) });
  return a;
}
function customer(who, look, st, buyAt) {
  const ws = walkState(who, st);
  const a = { who, X: ws ? ws.X : -2000, Y: GY + 6, sc: 1, facing: ws ? ws.dir : 1, look: PASS_LOOKS[look], on: ws && st >= ws.w?.a - 0.01 && st < 27.0 };
  if (!a.on || ws.before) { a.on = false; return a; }
  if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.04 }) };
  if (ws.dir < 0) { a.on = false; return a; }
  const take = pulse(st, buyAt, buyAt + 0.4, buyAt + 1.0, buyAt + 1.4);
  a.basket = st > buyAt + 0.7;
  return stand(a, 0.03 + 0.05 * take, [REST[0], mixP(REST[1], [0.32, -0.56], take)], breathe(st, 2) + 0.05 * take);
}
function stateW(st) {
  const a = { who: 'W', X: 0, Y: GY + 4, sc: 1, facing: 1, look: LOOK.W, on: st >= 27.0 && st < 41.2 };
  if (!a.on) return a;
  const ws = walkState('W', st); a.X = ws.X; a.facing = ws.dir;
  if (st < 29.45) return { ...a, pose: K.walkPose(ws.walking ? ws.walking.dist : 0, { lean: 0.16, stride: 0.66 }) };
  if (st < 37.2) a.look = LOOK_W_FREE;
  if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.06 }) };
  if (st < 30.9) {                                          // he stumbles, his load falls, he goes down on one knee
    const u = io(st, 29.45, 29.9);
    a.facing = 1; a.X += 18 * u;
    if (st < 29.8) return stand(a, 0.16 + 0.16 * u, [[0.2, -0.45], [0.25, -0.42]], 0.1 * u);
    a.pose = K.kneelPose({ lean: 0.12, hands: [[0.18, -0.12], [0.2, -0.1]], headTilt: 0.15 }); return a;
  }
  if (st < 33.9) {                                          // on his knee, his open hands raised: sorry
    a.facing = 1; a.X += 18;
    const open = io(st, 31.0, 31.5), beat = 0.015 * Math.sin((st - 31) * 4) * open;
    a.pose = K.kneelPose({ lean: 0.06 + 0.04 * open, hands: [mixP([0.18, -0.12], [0.26, -0.3 + beat], open), mixP([0.2, -0.1], [0.05, -0.47], open)], headTilt: 0.2 + 0.08 * open }); return a;
  }
  if (st < 36.4) {                                          // the potter's hand on his shoulder: he stands, head bowed
    a.facing = 1; a.X += 18;
    if (st < 35.7) { a.pose = K.kneelPose({ lean: 0.0, hands: [[0.2, -0.5], [0.24, -0.52]], headTilt: 0.24 }); return a; }
    return stand(a, 0.04, [REST[0], CHESTP], 0.16);
  }
  a.facing = 1; a.X += 18;                                  // his load lifted back onto his back; he bows his thanks
  const bow = pulse(st, 37.3, 37.6, 37.8, 38.0);
  return stand(a, 0.05 + 0.15 * bow, [REST[0], mixP(REST[1], CHESTP, io(st, 37.0, 37.3))], 0.05 + 0.15 * bow);
}
function stateF(st) {
  const a = { who: 'F', X: FX0, Y: GY - 10, sc: 1, facing: -1, look: LOOK.F, on: st >= 27.0 && st < 41.2 };
  if (!a.on) return a;
  const ws = walkState('F', st); a.X = ws.X;
  let lean = 0.02, head = breathe(st), hands = [REST[0], REST[1].slice()];
  if (ws.walking) { a.facing = -1; return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.04 }) }; }
  if (st < 29.6) {                                          // arranging his jars
    const cyc = ((st - 27) % 1.8) / 1.8, b = Math.sin(Math.PI * K.clamp(cyc / 0.7));
    hands[1] = mixP([0.14, -0.45], [0.3, -0.32], b); lean += 0.3 + 0.08 * b; head += 0.2;
    return stand(a, lean, hands, head);
  }
  if (st < 33.9) {                                          // he straightens up and points at the shards
    const up = io(st, 29.6, 30.0), point = io(st, 30.7, 31.1) * (1 - io(st, 33.6, 34.1)), shake = 0.03 * Math.sin((st - 31) * 7) * point;
    hands[1] = mixP(REST[1], [0.36, -0.36 + shake], point); hands[0] = mixP(REST[0], [-0.04, -0.52], point * 0.5);
    lean += 0.3 * (1 - up) + 0.08 * point; head += 0.2 * (1 - up) + 0.1 * point + shake * 0.5;
    return stand(a, lean, hands, head);
  }
  if (st < 37.0) {                                          // the pardon: his hand down, a breath, his hand on the porter's shoulder
    const W = stateW(st), sh = [W.X + 0.0 * MH, W.Y - 0.82 * MH], loc = toLocal(a, sh[0], sh[1]);
    const lay = io(st, 35.55, 35.95) * (1 - io(st, 36.5, 36.8));
    hands[1] = mixP(REST[1], loc, lay); lean += 0.06 * lay; head += 0.06 * lay - 0.04 * pulse(st, 34.0, 34.3, 34.6, 34.9);
    return stand(a, lean, hands, head);
  }
  if (st < 38.6) {                                          // he helps lift the load onto the porter's back
    const lift = pulse(st, 36.8, 37.0, 37.2, 37.4);
    hands = [mixP(REST[0], [0.32, -0.3], lift), mixP(REST[1], [0.36, -0.5], lift)]; lean += 0.25 * lift; head += 0.15 * lift;
    return stand(a, lean, hands, head);
  }
  // honoured: he turns to the people who come to greet him; a handshake with the first one
  a.facing = st < 38.6 ? -1 : 1;
  if (st < 38.95) a.facing = -1 + 2 * K.ease.inOutSine(K.prog(st, 38.6, 38.95));
  const shake = io(st, 39.0, 39.3) * (1 - io(st, 40.3, 40.6));
  hands[1] = mixP(REST[1], [0.22, -0.56 + 0.012 * Math.sin(st * 10) * shake], shake);
  return stand(a, lean - 0.01, hands, head - 0.03);
}
function greeter(who, look, st) {
  const ws = walkState(who, st);
  const a = { who, X: ws.X, Y: who === 'O2' ? GY + 34 : GY - 4, sc: who === 'O2' ? 1.04 : 1, facing: ws.dir, look: PASS_LOOKS[look], on: st >= 37.6 && st < 41.2 };
  if (!a.on) return a;
  if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.04 }) };
  const chest = io(st, 39.2, 39.6), hand = who === 'O1' ? io(st, 39.0, 39.3) * (1 - io(st, 40.3, 40.6)) : 0;
  const hands = [REST[0], who === 'O1' ? mixP(mixP(REST[1], [0.22, -0.56], hand), CHESTP, io(st, 40.4, 40.8)) : mixP(REST[1], CHESTP, chest)];
  return stand(a, 0.04 + 0.04 * chest, hands, 0.08 * chest + breathe(st, 3));
}
// the respected man: his own sack on his shoulder; he sits with the poor; he rises and goes on
function stateR(st) {
  const a = { who: 'R', X: 0, Y: GY - 4, sc: 1.02, facing: 1, look: LOOK.R, on: st >= 40.4 };
  if (!a.on) return a;
  const ws = walkState('R', st); a.X = ws.X;
  const hold = [0.0, -0.9];
  if (ws.walking) {
    const p = K.walkPose(ws.walking.dist, { lean: 0.07, stride: 0.6 });
    p.hands[1] = hold.slice(); a.sack = true;
    return { ...a, pose: p };
  }
  if (st < 45.0) {                                          // he stops, looks at the poor men, sets his sack down
    const down = io(st, 44.6, 45.0);
    a.sack = st < 44.85;
    return stand(a, 0.03 + 0.25 * down, [REST[0], mixP(hold, [0.24, -0.2], down)], 0.04 + 0.15 * down);
  }
  if (st < 49.0) {                                          // seated on the ground with them; bread from their hands
    a.X = CLOTH.X - 150; a.Y = GY - 8;
    const take = io(st, 46.3, 46.7), eat = pulse(st, 47.3, 47.6, 47.9, 48.2), talk = 0.02 * Math.sin(st * 2.3);
    const hn = mixP(mixP([0.19, -0.16], [0.3, -0.3], take * (1 - io(st, 46.9, 47.2))), [0.1, -0.74], eat);
    a.bread = st > 46.6;
    a.pose = K.sitPose({ seat: 0, lean: 0.1 + 0.05 * take + talk, hands: [[0.16, -0.17], hn], headTilt: 0.06 + 0.06 * eat + breathe(st) });
    return a;
  }
  if (st < 50.6) {                                          // he rises, lifts his sack onto his shoulder, turns to go
    a.X = CLOTH.X - 150;
    const lift = io(st, 49.4, 50.2);
    a.sack = st > 49.7;
    return stand(a, 0.2 * (1 - lift) + 0.03, [REST[0], mixP([0.24, -0.22], hold, lift)], 0.12 * (1 - lift));
  }
  return stand(a, 0.05, [REST[0], hold], 0.02);
}
function poorMan(who, st) {
  const isA = who === 'PA';
  const a = { who, X: isA ? CLOTH.X + 70 : CLOTH.X + 190, Y: GY - (isA ? 8 : 26), sc: isA ? 1.0 : 0.96, facing: -1, look: LOOK[who], on: st >= 40.4 && st < 56.5 };
  if (!a.on) return a;
  const ph = isA ? 0 : 1.7, chew = pulse(st, 42 + ph, 42.3 + ph, 42.6 + ph, 42.9 + ph) + pulse(st, 48.4 + ph * 0.3, 48.7 + ph * 0.3, 49.0 + ph * 0.3, 49.3 + ph * 0.3);
  let hn = mixP([0.19, -0.16], [0.1, -0.74], chew);
  if (isA) { const give = pulse(st, 45.9, 46.2, 46.6, 46.9); hn = mixP(hn, [0.32, -0.3], give); a.bread = st > 41 && st < 46.7; }
  const welcome = isA ? pulse(st, 44.6, 44.9, 45.6, 45.9) : 0;
  a.pose = K.sitPose({ seat: 0, lean: 0.08 + 0.04 * welcome, hands: [[0.16, -0.17], hn], headTilt: 0.05 + breathe(st, ph) - 0.06 * welcome });
  return a;
}
function greeterR(g, i, st) {
  const a = { who: 'G' + i, X: g.X, Y: g.Y, sc: g.sc, facing: g.f, look: PASS_LOOKS[g.look], on: st >= 50.5 };
  if (!a.on) return a;
  const R = walkState('R', st), near = R.X > g.X - 330;
  const rise = io(st, g.at - 0.1, g.at + 0.35), chest = io(st, g.at + 0.3, g.at + 0.7);
  if (g.sit && rise < 0.5) { a.pose = K.sitPose({ seat: 0.12, lean: 0.06, hands: [[0.16, -0.29], [0.19, -0.28]], headTilt: 0.04 + breathe(st, i) }); a.Y -= 0; return a; }
  return stand(a, 0.03 + 0.06 * chest, [REST[0], mixP(REST[1], CHESTP, chest)], 0.04 + 0.1 * chest * (near ? 1 : 0.6) + breathe(st, i));
}
function passerState(p, t) {
  const sc = BACK.sc, X = p.x0 + p.dir * p.v * (t - p.t0);
  return { X, Y: BACK.Y, sc, facing: p.dir, look: PASS_LOOKS[p.look], pose: K.walkPose((p.v * Math.max(0, t - p.t0)) / (MH * sc), { lean: 0.04 }), passer: true };
}
function keeper(t, X, ph, lookI) {
  const a = { who: 'K', X, Y: BASE - 8, sc: 0.9, facing: 1, look: PASS_LOOKS[lookI], on: true, keeper: true };
  const cyc = ((t + ph) % 3.4) / 3.4, up = Math.sin(Math.PI * K.clamp(cyc / 0.7));
  a.pose = K.standPose({ lean: 0.02, hands: [mixP([0.08, -0.5], [0.18, -0.78], up * 0.6), mixP([0.12, -0.55], [0.26, -0.86], up)], headTilt: -0.1 * up + breathe(t, ph) });
  return a;
}

// ------------------------------------------------------------------ props
function basketsProp(x, cam, t) {
  // the merchant's baskets of dates, grain, figs and herbs; the front ones are emptied by the sales, then filled again
  const fruit = [['#7a3a22', '#5a2a18'], ['#d9b45a', '#b08a3a'], ['#6e4a7a', '#4e3060'], ['#6e8a3a', '#4e6a2a']];
  const sold = K.clamp((t - 18.9) / 7) * (1 - io(t, 24.4, 25.2)) * (t < 27 ? 1 : 0);
  for (let b = 0; b < 4; b++) {
    const [bx, by, z] = S(cam, -1240 + b * 108, BASE + 30), r = 34 * z;
    if (bx < -80 || bx > K.W + 80) continue;
    x.fillStyle = '#8a6438'; x.beginPath(); x.moveTo(bx - r, by - r * 0.9); x.lineTo(bx + r, by - r * 0.9); x.lineTo(bx + r * 0.78, by); x.lineTo(bx - r * 0.78, by); x.closePath(); x.fill();
    x.strokeStyle = K.rgba('#4a3018', 0.5); x.lineWidth = 1.6 * z; for (let k = 1; k < 4; k++) { x.beginPath(); x.moveTo(bx - r * (1 - 0.06 * k), by - r * 0.9 + k * r * 0.22); x.lineTo(bx + r * (1 - 0.06 * k), by - r * 0.9 + k * r * 0.22); x.stroke(); }
    const [c1, c2] = fruit[b], n = b === 0 ? Math.round(12 - 7 * sold) : 12;
    for (let k = 0; k < n; k++) { x.fillStyle = k % 3 ? c1 : c2; x.beginPath(); x.arc(bx - r * 0.75 + (k % 5) * r * 0.38, by - r * 0.92 - Math.floor(k / 5) * r * 0.2, r * 0.2, 0, K.TAU); x.fill(); }
  }
  // sacks and the small cash box on its stool
  for (let s = 0; s < 2; s++) {
    const [sx, sy, z] = S(cam, -790 + s * 56, BASE + 20), sh = 62 * z, sw = 28 * z;
    x.fillStyle = K.shade('#c8a878', s * 0.06); x.beginPath(); x.moveTo(sx - sw, sy); x.quadraticCurveTo(sx - sw * 1.25, sy - sh * 0.7, sx - sw * 0.4, sy - sh); x.lineTo(sx + sw * 0.4, sy - sh); x.quadraticCurveTo(sx + sw * 1.25, sy - sh * 0.7, sx + sw, sy); x.closePath(); x.fill();
  }
  const [cx, cy, z] = S(cam, CASH.X, CASH.Y);
  x.fillStyle = '#6a4428'; x.fillRect(cx - 26 * z, cy - 40 * z, 52 * z, 40 * z);
  x.fillStyle = '#8a5a34'; x.fillRect(cx - 30 * z, cy - 62 * z, 60 * z, 24 * z);
  x.fillStyle = '#c9a052'; x.fillRect(cx - 4 * z, cy - 56 * z, 8 * z, 10 * z);
}
function bowlProp(x, cam, t) {
  if (t < 9.0 || t > 27.2) return;
  const [bx, by, z] = S(cam, BOWL.X, BOWL.Y), r = 26 * z;
  x.fillStyle = '#6a4428'; x.beginPath(); x.ellipse(bx, by - r * 0.2, r, r * 0.55, 0, 0, Math.PI); x.fill();
  x.fillStyle = '#3a2416'; x.beginPath(); x.ellipse(bx, by - r * 0.2, r, r * 0.22, 0, 0, K.TAU); x.fill();
  const n = t < 15.75 ? 0 : Math.min(5, 1 + Math.floor((t - 15.75) / 0.09));
  for (let k = 0; k < n; k++) { x.fillStyle = k % 2 ? '#e8c45a' : '#d4a83a'; x.beginPath(); x.ellipse(bx - r * 0.4 + k * r * 0.2, by - r * 0.24 - (k % 2) * r * 0.04, r * 0.16, r * 0.07, 0, 0, K.TAU); x.fill(); }
  if (n) K.glow(x, bx, by - r * 0.3, r * 1.4, '#ffe08a', 0.25);
}
function jarsProp(x, cam, t) {
  const [mx0, my, mz] = S(cam, 1550, JARY + 4), [mx1] = S(cam, 1850, JARY + 4);
  if (mx1 < -80 || mx0 > K.W + 80) return;
  x.fillStyle = '#8a5a3a'; x.fillRect(mx0, my - 6 * mz, mx1 - mx0, 12 * mz);
  x.fillStyle = K.rgba('#e8c890', 0.45); for (let k = 0; k < 20; k++) x.fillRect(mx0 + k * (mx1 - mx0) / 20, my - 4 * mz, 3 * mz, 8 * mz);
  for (const j of JARS) {
    const [jx, jy, z] = S(cam, j.X, JARY), h = j.h * z, w = j.w * z;
    const fall = j.fall ? io(t, 29.5 + 0.12 * j.fall, 29.85 + 0.12 * j.fall) : 0;
    if (j.broken && t > 30.05) {                            // the broken jar: shards on the mat
      for (let k = 0; k < 4; k++) {
        const sx = jx + (k - 1.5) * w * 0.45 + (K.rnd(k, 701) - 0.5) * w * 0.2, sy = jy - 4 * z;
        x.save(); x.translate(sx, sy); x.rotate((K.rnd(k, 702) - 0.5) * 1.6);
        x.fillStyle = K.shade(j.col, (K.rnd(k, 703) - 0.5) * 0.2); x.beginPath(); x.moveTo(-w * 0.22, 0); x.quadraticCurveTo(-w * 0.1, -h * 0.28, w * 0.2, -h * 0.18); x.lineTo(w * 0.16, 0); x.closePath(); x.fill();
        x.fillStyle = K.rgba('#3a2010', 0.4); x.fillRect(-w * 0.2, -2 * z, w * 0.36, 3 * z); x.restore();
      }
      continue;
    }
    x.save(); x.translate(jx + w * 0.45 * fall, jy); x.rotate(1.45 * fall);
    const g = x.createRadialGradient(-w * 0.2, -h * 0.55, w * 0.05, 0, -h * 0.45, w * 0.8); g.addColorStop(0, K.shade(j.col, 0.25)); g.addColorStop(1, K.shade(j.col, -0.3));
    x.fillStyle = g; x.beginPath(); x.ellipse(0, -h * 0.42, w * 0.5, h * 0.42, 0, 0, K.TAU); x.fill();
    x.fillRect(-w * 0.2, -h, w * 0.4, h * 0.22);
    x.fillStyle = K.shade(j.col, -0.2); x.beginPath(); x.ellipse(0, -h, w * 0.24, 4 * z, 0, 0, K.TAU); x.fill();
    x.restore();
  }
  // the porter's load on the ground while he is down
  if (t > 29.75 && t < 37.15) {
    const lifted = io(t, 36.8, 37.15), [lx, ly, z] = S(cam, 1500, GY + 10 - 120 * lifted);
    const bc = LOOK.W.bundle, g = x.createRadialGradient(lx - 14 * z, ly - 44 * z, 4 * z, lx, ly - 28 * z, 60 * z); g.addColorStop(0, K.shade(bc, 0.2)); g.addColorStop(1, K.shade(bc, -0.3));
    x.fillStyle = g; x.beginPath(); x.moveTo(lx - 50 * z, ly); x.quadraticCurveTo(lx - 62 * z, ly - 50 * z, lx - 12 * z, ly - 58 * z); x.lineTo(lx + 14 * z, ly - 58 * z); x.quadraticCurveTo(lx + 64 * z, ly - 48 * z, lx + 50 * z, ly); x.closePath(); x.fill();
    x.fillStyle = K.shade(bc, -0.15); x.beginPath(); x.moveTo(lx - 10 * z, ly - 56 * z); x.lineTo(lx - 22 * z, ly - 74 * z); x.lineTo(lx, ly - 64 * z); x.lineTo(lx + 20 * z, ly - 76 * z); x.lineTo(lx + 12 * z, ly - 56 * z); x.closePath(); x.fill();
    x.strokeStyle = K.shade(bc, -0.4); x.lineWidth = 3 * z; x.beginPath(); x.moveTo(lx - 30 * z, ly - 40 * z); x.quadraticCurveTo(lx, ly - 30 * z, lx + 32 * z, ly - 42 * z); x.stroke();
  }
}
function clothProp(x, cam, t) {
  if (t < 40.4 || t > 56.5) return;
  const [cx, cy, z] = S(cam, CLOTH.X, CLOTH.Y);
  x.fillStyle = '#e8dcc0'; x.beginPath(); x.ellipse(cx, cy, 80 * z, 14 * z, 0, 0, K.TAU); x.fill();
  const n = t < 46.6 ? 3 : 2;
  for (let k = 0; k < n; k++) { x.fillStyle = '#c99a5a'; x.beginPath(); x.ellipse(cx - 30 * z + k * 30 * z, cy - 6 * z, 22 * z, 7 * z, 0, 0, K.TAU); x.fill(); x.fillStyle = '#a87a40'; x.beginPath(); x.ellipse(cx - 30 * z + k * 30 * z, cy - 8 * z, 10 * z, 3 * z, 0, 0, K.TAU); x.fill(); }
  if (t > 44.85 && t < 49.75) {                             // the respected man's sack, set down beside him
    const [sx, sy] = S(cam, SACK0.X, SACK0.Y), sh = 70 * z, sw = 32 * z;
    x.fillStyle = '#c8a878'; x.beginPath(); x.moveTo(sx - sw, sy); x.quadraticCurveTo(sx - sw * 1.25, sy - sh * 0.7, sx - sw * 0.4, sy - sh); x.lineTo(sx + sw * 0.4, sy - sh); x.quadraticCurveTo(sx + sw * 1.25, sy - sh * 0.7, sx + sw, sy); x.closePath(); x.fill();
    x.strokeStyle = '#7a5a34'; x.lineWidth = 3 * z; x.beginPath(); x.moveTo(sx - sw * 0.5, sy - sh * 0.86); x.lineTo(sx + sw * 0.5, sy - sh * 0.86); x.stroke();
  }
}
function sackOn(ctx, a) {
  // a grain sack on the shoulder, held by the near hand
  const { sx, sy, s } = a.screen, f = a.facing, cx = sx - f * 0.07 * s, cy = sy - 0.84 * s;
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(f * 0.32);
  ctx.fillStyle = '#c8a878'; ctx.beginPath(); ctx.ellipse(0, 0, 0.15 * s, 0.072 * s, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.rgba('#000000', 0.12); ctx.beginPath(); ctx.ellipse(0, 0.025 * s, 0.15 * s, 0.04 * s, 0, 0, Math.PI); ctx.fill();
  ctx.strokeStyle = '#7a5a34'; ctx.lineWidth = Math.max(1.5, 0.008 * s); ctx.beginPath(); ctx.moveTo(-0.13 * s, -0.05 * s); ctx.lineTo(-0.13 * s, 0.05 * s); ctx.stroke();
  ctx.restore();
}

// ------------------------------------------------------------------ rendering one shot (camera) at time t
function drawActor(ctx, cam, a, P) {
  const [sx, sy, z] = S(cam, a.X, a.Y), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  if (sx < -s || sx > K.W + s || sy - s > K.H + 50 || sy < -50 || al <= 0.01) return;
  a.screen = { sx, sy, s, z };
  const light = { dir: P.dir, rim: P.rim, rimA: P.rimA, key: '#fff1da', keyA: 0.14, amb: '#2a1c14', ambA: (a.passer || a.keeper ? 0.1 : 0) + (a.front ? 0.18 : 0), tex: 0.12 };
  castShadow(ctx, sx, sy, s, P, a);
  K.figure(ctx, sx, sy, s, a.facing, a.pose, a.look, light, { shadowA: 0.42 * al, alpha: al });
  const hp = () => handPt(a, 1, true);
  if (a.sack) sackOn(ctx, a);
  if (a.coins) { const [hx, hy] = hp(); K.glow(ctx, hx, hy, s * 0.05, '#ffe08a', 0.55); ctx.fillStyle = '#e8c45a'; ctx.beginPath(); ctx.ellipse(hx, hy + s * 0.012, s * 0.014, s * 0.007, 0, 0, K.TAU); ctx.fill(); }
  if (a.bread) { const [hx, hy] = hp(); ctx.fillStyle = '#c99a5a'; ctx.beginPath(); ctx.ellipse(hx, hy - s * 0.01, s * 0.045, s * 0.02, a.facing * 0.3, 0, K.TAU); ctx.fill(); }
  if (a.basket) { const [hx, hy] = hp(); ctx.fillStyle = '#8a6438'; ctx.beginPath(); ctx.ellipse(hx, hy + s * 0.04, s * 0.05, s * 0.035, 0, 0, Math.PI); ctx.fill(); ctx.fillStyle = '#7a3a22'; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.arc(hx - s * 0.03 + k * s * 0.02, hy + s * 0.035, s * 0.011, 0, K.TAU); ctx.fill(); } }
}
function renderShot(ctx, t, cam, sh) {
  const st = sh.story ? sh.story(t) : t;
  const P = tod(t);
  sky(ctx, t, P, cam);
  const q = cam.dof ? 0.25 : 0;
  if (q) soft(ctx, q, (c) => { far(c, cam, P); midTown(c, cam, t, P); });
  else { far(ctx, cam, P); midTown(ctx, cam, t, P); }
  const x = TLX;
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, K.W, K.H);
  const street = (c) => {
    ground(c, cam, t, P);
    bigPalm(c, cam, t, P, -1060, BASE - 30, 640, 1); bigPalm(c, cam, t, P, 1420, BASE - 40, 600, 2); bigPalm(c, cam, t, P, 2700, BASE - 30, 660, 3);
    facades(c, cam); shopProps(c, cam, t, P);
  };
  if (q) soft(x, q, street); else street(x);
  const items = [{ prop: basketsProp, Y: BASE + 30 }, { prop: bowlProp, Y: BOWL.Y }, { prop: jarsProp, Y: JARY }, { prop: clothProp, Y: CLOTH.Y }];
  if (!q) for (const p of PASSERS) items.push(passerState(p, t));
  if (!q) items.push(keeper(t, 520, 1.7, 1), keeper(t, 3420, 0.6, 3));
  const actors = [stateM(st), stateP(st), customer('C1', 0, st, 18.9), customer('C2', 5, st, 22.3), customer('C3', 3, st, 25.5), stateW(st), stateF(st),
    greeter('O1', 6, st), greeter('O2', 2, st), stateR(st), poorMan('PA', st), poorMan('PB', st), ...GREETERS.map((g, i) => greeterR(g, i, st))];
  for (const a of actors) if (a.on) items.push(a);
  items.sort((p, q2) => p.Y - q2.Y);
  for (const a of items) {
    if (a.prop) { a.prop(x, cam, st); continue; }
    drawActor(x, cam, a, P);
  }
  dust(x, cam, t, P);
  foreground(x, cam, t, P);
  gradeLayer(P.grade);
  ctx.drawImage(TL, 0, 0);
  lights(ctx, cam, t, P);
}

// ------------------------------------------------------------------ labels: narration captions at the top, or above the deed
function headPoint(a, cam) {
  const [x, y, z] = S(cam, a.X, a.Y), s = MH * z * (a.sc || 1), sit = a.pose && a.pose.mode === 'sit';
  return [x + (Math.sign(a.facing) || 1) * 0.02 * s, y - (sit ? 0.66 : 1.0) * s - 28];
}
function labelAt(key, t) {
  const cam = camAt(t), st = storyAt(t);
  if (key === 'charity') return [540, 400];
  if (key === 'pardon' || key === 'honour') { const p = headPoint(stateF(st), cam); return [K.clamp(p[0], 300, 780), K.clamp(p[1], 360, 1400)]; }
  if (key === 'humble' || key === 'raised') { const p = headPoint(stateR(st), cam); return [K.clamp(p[0], 300, 780), K.clamp(p[1] - 60, 360, 1400)]; }
  return null;
}

export default {
  style: 'story_town', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 240, bottom: 980 }, hookBias: 0.1,
  endRegion: { top: 240, bottom: 1250 }, endBias: 0.25,
  scrim: 0.4, vignette: 0.5, grain: 0.045,
};
