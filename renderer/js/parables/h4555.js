// h4555 «إن الله لا ينظر إلى صوركم وأموالكم، ولكن ينظر إلى قلوبكم وأعمالكم» (Muslim 2564) : STORY EPISODE for a SAYING.
// The film shows everyday situations in a market town in which men act on the teaching, built only from the hadith's words
// and its HadeethEnc explanation (no named people, no claim of a historical event):
//   «لا يَنظُرُ إلى صور العبادِ وأجسامِهم، هل هي جميلةٌ أو ذَميمةٌ؟ هلْ هي كَبيرةٌ أو صَغيرةٌ؟ أو صَحيحةٌ أو سَقيمةٌ؟ ولا يَنظُرُ إلى
//    أموالهم، هل هي كثيرة أو قليلة؟ … ولكنْ يَنظُرُ إلى قُلوبِهم وما فيها من التَّقْوى واليقينِ، والصدقِ والإخلاصِ، أو قصدِ الرياءِ
//    والسُّمعةِ، وينظُرُ إلى أعمالِهم من حيثُ صلاحُها وفسادُها»; lessons: «لا يغتر الإنسان بماله ولا بجماله ولا ببدنه».
// Shots, in the hadith's order:
//   0  cover: the rich merchant carries the old man's water jar on his shoulder, the poor porter holds the old man's arm;
//   1  morning: the camera comes down from the sky over the market; the merchant at his stall of fine cloth;
//   2  «إن الله لا ينظر إلى صوركم»: a travelling shot along men of every form passing in the street: tall and short, broad
//      and slight, the porter bent under his load, the old man on his staff (big or small, sound or sick);
//   3  «وأموالكم»: the merchant weighs his heavy purse and ties it at his belt; the porter, sitting at a corner, opens his
//      hand on three dates (much or little);
//   4  «ولكن ينظر إلى قلوبكم»: night; the merchant brings a sack of flour to the old man's door, looks round so that no one
//      sees, sets it down and goes; then the porter comes from the other side, lays his little bundle of dates by the
//      door and goes (giving in secret: sincerity, without showing off); close shot on the big sack and the small bundle;
//   5  dawn: the old man opens his door, finds both, looks round (no one), raises his hands;
//   6  «وأعمالكم»: morning; the old man carries a heavy jar and stops, out of breath; the merchant lifts it onto his own
//      shoulder, the porter takes the old man's arm; the three walk on together;
//   7  sunset: the three sit together on the bench by the old man's door (the hadith pages and the source over this shot).
// Three adult men, faceless, distinct looks: A merchant = tall, burgundy robe, gold cloak, white turban, black beard, a
// purse at his belt; B porter = short, faded brown patched robe, cap, greying beard, a load on his back; C old man =
// grey-green robe, white beard, staff, stooped. Passers-by are market silhouettes only. Nothing for Allah (His looking is
// never pictured: no eye, no light from the sky; the hadith's words are shown only as verbatim captions), never the
// Prophet ﷺ. No text here: every string comes from render_data.
const MH = 360, GY = 300, BASE = 236, PS = 2;
const BACK = { Y: BASE + 14, sc: 0.74 }, INSIDE = { Y: BASE - 8, sc: 0.9 }, DOORLANE = { Y: BASE + 12, sc: 0.93 };
const STEP = 0.31;                                   // one footfall every 0.31 body heights (walkPose stride 0.62)
const SC = { A: 1.06, B: 0.9, C: 0.92 };             // the merchant is tall, the porter short, the old man stooped
let K, D, TL, TLX, MSK, MSKX, FZ, FZX, LO, LOX, FZ_KEY = -1, CUR_T = 0;
const WALKS = {}, SPR = [], WINS = [];
let MID = [], FARP = [], CLOUD = [];

// ------------------------------------------------------------------ characters (distinct, consistent looks)
const LOOK = {
  A: { skin: '#c99a74', beard: '#1e1612', robe: '#7c2c3c', robe2: '#d9aa48', cloak: true, wrap: '#fbf6ea', wrapStyle: 'turban', trousers: '#4a3a30' },
  B: { skin: '#b0805a', beard: '#8a8274', robe: '#8e7a60', wrap: '#d6cab0', wrapStyle: 'cap', trousers: '#5a4a3a', bundle: '#6e5e48', rolled: true },
  C: { skin: '#c4a07e', beard: '#efebe2', robe: '#8d9486', wrap: '#ebe5d6', wrapStyle: 'turban', trousers: '#5a5a50' },
  K1: { skin: '#c09272', beard: '#3a2c22', robe: '#a8835a', wrap: '#e8e0d0', wrapStyle: 'cap', trousers: '#5a4a3c', rolled: true },
  K2: { skin: '#b4865f', beard: '#8a8378', robe: '#8a6f8a', wrap: '#e4dccb', wrapStyle: 'turban', trousers: '#4c4450' },
};
LOOK.Cs = { ...LOOK.C, staff: '#6a4a2e' };            // the old man outdoors, on his staff
LOOK.Bn = { ...LOOK.B, bundle: null };               // the porter without his load (at night, at sunset)
const PASS_LOOKS = [
  { skin: '#c09272', beard: '#3a2c22', robe: '#a8937a', wrap: '#e8e0d0', wrapStyle: 'turban', trousers: '#5a4a3c' },
  { skin: '#b88a66', beard: '#2c241e', robe: '#7f8b78', wrap: '#ddd6c6', wrapStyle: 'cap', trousers: '#4a4a40' },
  { skin: '#c49a78', beard: '#4a3a2e', robe: '#b6a184', robe2: '#6d5a48', cloak: true, wrap: '#efe8da', wrapStyle: 'turban', trousers: '#5a4a3c' },
  { skin: '#b4865f', beard: '#2a2018', robe: '#9a6a5a', wrap: '#e4dccb', wrapStyle: 'cap', trousers: '#4c4450' },
  { skin: '#bf9070', beard: '#3c3026', robe: '#9c8062', wrap: '#e9e2d2', wrapStyle: 'turban', trousers: '#54463a', bundle: '#6e5a44' },
];
const PASSERS = [
  { x0: -1900, t0: 0, v: 88, dir: 1, look: 0 }, { x0: -200, t0: 0, v: 80, dir: 1, look: 1 }, { x0: 300, t0: 0, v: 76, dir: -1, look: 2 },
  { x0: -1100, t0: 0, v: 92, dir: -1, look: 3 }, { x0: 900, t0: 0, v: 84, dir: -1, look: 4 }, { x0: -700, t0: 0, v: 70, dir: -1, look: 0 },
  { x0: -800, t0: 39.6, v: 90, dir: 1, look: 0 }, { x0: 200, t0: 39.6, v: 82, dir: 1, look: 2 }, { x0: 1300, t0: 39.6, v: 78, dir: -1, look: 3 },
  { x0: 1900, t0: 39.6, v: 94, dir: -1, look: 4 }, { x0: 600, t0: 39.6, v: 70, dir: -1, look: 1 },
  { x0: 1500, t0: 48.6, v: 40, dir: 1, look: 1 }, { x0: 2500, t0: 48.6, v: 36, dir: -1, look: 3 },
];
const MARKET_ON = (t) => t < 22.6 || t >= 39.6;
// the procession of shot 2: men of every form walking along the street (rel = place in the frame at 12.4 s)
const PROC = [
  { rel: -400, sc: 0.98, per: 0.6, Y: GY + 6, look: { skin: '#bf9070', beard: '#3c3026', robe: '#e2d8c4', wrap: '#f2ece0', wrapStyle: 'turban', trousers: '#54463a' } },
  { rel: -282, sc: 1.16, per: 0.68, Y: GY - 6, look: { skin: '#c09272', beard: '#3a2c22', robe: '#56688c', wrap: '#ece6d6', wrapStyle: 'ghutra', trousers: '#3a3a48' } },
  { rel: -150, sc: 0.8, per: 0.48, Y: GY + 14, look: { skin: '#b88a66', beard: '#2c241e', robe: '#a8835a', wrap: '#e8e0d0', wrapStyle: 'cap', trousers: '#4a4a40' } },
  { rel: 145, sc: 1.04, per: 0.7, Y: GY - 2, look: { skin: '#c49a78', beard: '#4a3a2e', robe: '#b6a184', robe2: '#6d5a48', cloak: true, wrap: '#efe8da', wrapStyle: 'turban', trousers: '#5a4a3c' } },
];
const PROC_A = 12.4, PROC_B = 18.0, PROC_X0 = -1500, PROC_V = 170;

// ------------------------------------------------------------------ the town (world X; facades stand on BASE)
// the market (three shops with awnings) on the left; the merchant's stall before the gold-awning shop; the old man's
// small, poor house with its blue door and a stone bench on the right
const FACS = [
  { x0: -2420, w: 420, h: 500, col: '#d2b18a', par: 'flat', seed: 30, wins: [[100, -380, 'arch'], [320, -380, 'arch']], door: { x: 160, w: 96, h: 180, k: 'wood', col: '#7a5236' } },
  { x0: -2000, w: 400, h: 540, col: '#d6b590', par: 'crenel', seed: 31, wins: [[80, -400, 'tri'], [300, -400, 'tri'], [200, -260, 'arch']], door: { x: 70, w: 96, h: 176, k: 'wood', col: '#7a5236' } },
  { x0: -1600, w: 620, h: 540, col: '#d4b088', par: 'crenel', seed: 32, kind: 'shop', open: [40, 580], openH: 290, awn: ['#a8382e', '#efe4cc'], wins: [[130, -450, 'arch'], [310, -455, 'lattice', 150, 110], [490, -450, 'arch']] },
  { x0: -980, w: 380, h: 600, col: '#cfa77c', par: 'flat', seed: 33, wins: [[190, -440, 'lattice', 160, 130], [80, -200, 'slit'], [300, -200, 'slit']], door: { x: 140, w: 100, h: 190, k: 'wood', col: '#6d4a30' } },
  { x0: -600, w: 600, h: 500, col: '#dcc09a', par: 'round', seed: 34, kind: 'shop', open: [40, 560], openH: 280, awn: ['#2f6a5a', '#efe4cc'], wins: [[150, -420, 'arch'], [450, -420, 'arch']] },
  { x0: 0, w: 560, h: 560, col: '#cfae86', par: 'crenel', seed: 35, kind: 'shop', open: [40, 520], openH: 290, awn: ['#c48a2e', '#f2e8d0'], wins: [[280, -460, 'lattice', 170, 120]] },
  { x0: 560, w: 400, h: 470, col: '#caa47e', par: 'flat', seed: 36, wins: [[100, -340, 'arch'], [280, -340, 'arch']], door: { x: 150, w: 92, h: 180, k: 'wood', col: '#5e6a4a' } },
  { x0: 960, w: 440, h: 430, col: '#d9bc98', par: 'round', seed: 37, wins: [[110, -300, 'square'], [330, -300, 'square']], door: { x: 175, w: 100, h: 190, k: 'wood', col: '#865c3a' } },
  { x0: 1400, w: 700, h: 400, col: '#cbab86', par: 'round', seed: 38, kind: 'homeC', poor: true, wins: [[60, -290, 'square'], [400, -300, 'arch', 0, 0, '#2f6194'], [600, -300, 'arch', 0, 0, '#2f6194']], door: { x: 130, w: 104, h: 206, k: 'anim', col: '#2f6194' } },
  { x0: 2100, w: 440, h: 540, col: '#dcc4a0', par: 'flat', seed: 40, plant: true, wins: [[92, -400, 'arch'], [368, -400, 'arch'], [230, -250, 'square']], door: { x: 175, w: 100, h: 200, k: 'wood', col: '#6d4a30' } },
  { x0: 2540, w: 420, h: 480, col: '#cfa985', par: 'crenel', seed: 41, wins: [[220, -380, 'lattice', 170, 140], [90, -200, 'slit']], door: { x: 300, w: 96, h: 184, k: 'wood', col: '#6d4a30' } },
  { x0: 2960, w: 400, h: 520, col: '#d2b08a', par: 'round', seed: 42, wins: [[110, -380, 'square'], [290, -380, 'square']], door: { x: 150, w: 100, h: 190, k: 'wood', col: '#7a5236' } },
];
const HOME_C = FACS[8];
const CDOOR = { x: HOME_C.x0 + HOME_C.door.x, w: HOME_C.door.w, h: HOME_C.door.h, col: HOME_C.door.col };
const DOORX = CDOOR.x + CDOOR.w / 2;                 // 1582
const SHOPS = FACS.filter((f) => f.kind === 'shop');
const BENCH = { x0: 1722, x1: 2060, h: 0.13 * MH };
const SACK_X = 1474, DATES_X = 1672, GIFT_Y = BASE + 34;   // where the two gifts are laid at the door
const JAR_X = 132;                                         // where the old man sets his jar down

// ------------------------------------------------------------------ time of day (keyed on t; the shots jump in time)
const TOD = {
  noon: { top: '#4674b2', mid: '#86afd6', low: '#d3e4ec', hor: '#ece6d6', far: '#a4b0c4', mid1: '#bba48c', hazeC: '#e8e6dc', hazeA: 0.3, ground: '#dcbf98', groundD: '#a48463',
    grade: '#ffffff', sunX: 0.3, sunY: 1200, sunA: 0, star: 0, moon: 0, win: 0, dir: -1, rim: '#fff0d0', rimA: 0.4, gold: 0, night: 0, shadowL: 0.35, dust: 0.1 },
  morning2: { top: '#5a83b8', mid: '#9dbcd4', low: '#e9dcc0', hor: '#f3d0a0', far: '#9ea7ba', mid1: '#b59d86', hazeC: '#f0d6b4', hazeA: 0.34, ground: '#d8b88f', groundD: '#9e7d5c',
    grade: '#fff2e0', sunX: 0.1, sunY: 420, sunA: 1, star: 0, moon: 0, win: 0, dir: -1, rim: '#ffdcaa', rimA: 0.55, gold: 0.2, night: 0, shadowL: 0.9, dust: 0.2 },
  after2: { top: '#5a7bac', mid: '#a7b4c2', low: '#f0cc98', hor: '#f4b978', far: '#a3949e', mid1: '#ad8f75', hazeC: '#f2c288', hazeA: 0.55, ground: '#d2a97c', groundD: '#977150',
    grade: '#ffd9ac', sunX: 0.86, sunY: 330, sunA: 1, star: 0, moon: 0, win: 0, dir: 1, rim: '#ffc080', rimA: 0.7, gold: 0.65, night: 0, shadowL: 1.3, dust: 0.6 },
  sunset: { top: '#33457c', mid: '#86699a', low: '#ee9c78', hor: '#ffc583', far: '#7a6688', mid1: '#8c6a6e', hazeC: '#f6ad7c', hazeA: 0.5, ground: '#d2a47c', groundD: '#8e6650',
    grade: '#f0b088', sunX: 0.84, sunY: 120, sunA: 1, star: 0, moon: 0, win: 0.2, dir: 1, rim: '#ffae6a', rimA: 0.8, gold: 1, night: 0, shadowL: 1.8, dust: 0.3 },
  night: { top: '#050a20', mid: '#0d1740', low: '#1b285c', hor: '#2c3a72', far: '#1a2250', mid1: '#151c40', hazeC: '#26346a', hazeA: 0.35, ground: '#c49c80', groundD: '#7a5a4c',
    grade: '#6a7ab4', sunX: 0.5, sunY: -200, sunA: 0, star: 1, moon: 1, win: 0.85, dir: -1, rim: '#a8b8ff', rimA: 0.6, gold: 0, night: 1, shadowL: 0, dust: 0 },
  dawn: { top: '#2c3a72', mid: '#6a6c9e', low: '#d89a8e', hor: '#f6c092', far: '#6e6c90', mid1: '#7c6c7c', hazeC: '#e0a890', hazeA: 0.4, ground: '#d0aa86', groundD: '#8c6a54',
    grade: '#d8b8b0', sunX: 0.1, sunY: 30, sunA: 0.8, star: 0.2, moon: 0, win: 0.3, dir: -1, rim: '#ffc090', rimA: 0.5, gold: 0.6, night: 0.3, shadowL: 1.4, dust: 0 },
};
const SEG = [   // [from, to, keyframes]: inside a segment the light changes smoothly; between segments it jumps (a cut)
  [0, 5.0, [[0, TOD.morning2], [5, TOD.morning2]]],
  [5.0, 22.6, [[5.0, TOD.morning2], [22.6, TOD.noon]]],
  [22.6, 35.4, [[22.6, TOD.night], [35.4, TOD.night]]],
  [35.4, 39.6, [[35.4, TOD.dawn], [39.6, TOD.morning2]]],
  [39.6, 48.6, [[39.6, TOD.morning2], [48.6, TOD.noon]]],
  [48.6, 1e9, [[48.6, TOD.after2], [55, TOD.sunset], [70, TOD.sunset]]],
];
function tod(t) { for (const [, b, kf] of SEG) if (t < b) return K.palAt(t, kf); return TOD.sunset; }

// ------------------------------------------------------------------ shots (cuts and dissolves) and their cameras
const look = (X, Y, z, sy, sx = 540, extra = {}) => ({ x: X, y: Y, z, hy: sy, cx: sx, ...extra });
const kk = (t, kf) => K.keys(t, kf, K.ease.inOutSine);
const SHOTS = [
  // 0 cover: the three together (a slowed moment of shot 6c), slow push-in
  { a: 0, b: 5.0, cam: (t) => look(wX('C', storyT(t)) + 130, GY - 0.45 * MH, K.lerp(1.42, 1.52, io(t, 0, 5)), 1250) },
  // 1 morning: from the sky down to the market street
  { a: 5.0, b: 12.4, fade: 0.8, cam: (t) => look(kk(t, [[5, 250], [8.6, 250], [12.4, -900]]), GY, kk(t, [[5, 0.8], [8.6, 0.95], [12.4, 1.0]]), kk(t, [[5, 1980], [8.6, 1660], [12.4, 1660]])) },
  // 2 travelling along the people in the street
  { a: PROC_A, b: PROC_B, cam: (t) => look(PROC_X0 + PROC_V * (t - PROC_A), GY, 1.24, 1700) },
  // 3a the merchant and his purse (medium)
  { a: 18.0, b: 20.2, cam: (t) => look(K.lerp(318, 330, K.prog(t, 18, 20.2)), GY - 0.5 * MH, K.lerp(1.74, 1.84, io(t, 18, 20.2)), 1210) },
  // 3b the porter at the corner, three dates in his hand (medium)
  { a: 20.2, b: 22.6, cam: (t) => look(K.lerp(-930, -918, K.prog(t, 20.2, 22.6)), GY - 0.3 * MH, K.lerp(1.84, 1.94, io(t, 20.2, 22.6)), 1330) },
  // 4a night: the lane, the old man's house; the merchant comes with a sack
  { a: 22.6, b: 26.2, fade: 1.0, cam: (t) => look(kk(t, [[22.6, 1660], [26.2, 1560]]), GY, kk(t, [[22.6, 0.76], [26.2, 0.88]]), 1640) },
  // 4b medium: he looks round, kneels, sets the sack down
  { a: 26.2, b: 28.8, cam: (t) => look(K.lerp(1452, 1462, K.prog(t, 26.2, 28.8)), GY - 0.48 * MH, K.lerp(1.66, 1.76, io(t, 26.2, 28.8)), 1230) },
  // 4c wide: he goes; the porter comes from the other side
  { a: 28.8, b: 31.4, cam: (t) => look(kk(t, [[28.8, 1590], [31.4, 1650]]), GY, kk(t, [[28.8, 0.86], [31.4, 0.94]]), 1640) },
  // 4d medium: the porter lays his dates down
  { a: 31.4, b: 33.4, cam: (t) => look(K.lerp(1712, 1702, K.prog(t, 31.4, 33.4)), GY - 0.38 * MH, K.lerp(1.78, 1.88, io(t, 31.4, 33.4)), 1280) },
  // 4e close: the big sack and the small bundle on either side of the door
  { a: 33.4, b: 35.4, cam: (t) => look(K.lerp(1578, 1580, K.prog(t, 33.4, 35.4)), GIFT_Y - 0.2 * MH, K.lerp(2.2, 2.42, io(t, 33.4, 35.4)), 1330) },
  // 5 dawn: the old man opens his door, finds them, raises his hands
  { a: 35.4, b: 39.6, fade: 0.9, cam: (t) => look(K.lerp(1584, 1580, K.prog(t, 35.4, 39.6)), GY - 0.42 * MH, K.lerp(1.24, 1.4, io(t, 35.4, 39.6)), 1250) },
  // 6a the market: the old man and his jar; the merchant at his stall; the porter
  { a: 39.6, b: 43.4, fade: 0.6, cam: (t) => look(kk(t, [[39.6, -150], [43.4, 70]]), GY, kk(t, [[39.6, 0.98], [43.4, 1.08]]), 1660) },
  // 6b medium: the merchant lifts the jar; the porter takes the old man's arm
  { a: 43.4, b: 45.8, cam: (t) => look(K.lerp(120, 140, K.prog(t, 43.4, 45.8)), GY - 0.5 * MH, K.lerp(1.56, 1.68, io(t, 43.4, 45.8)), 1230) },
  // 6c travelling: the three walk together
  { a: 45.8, b: 48.6, cam: (t) => look(wX('C', t) + 120, GY, 1.04, 1660, 540, { fg: 1 }) },
  // 7 sunset: the three sit together by the old man's door; slow pull-back (the pages come over this shot)
  { a: 48.6, b: 1e9, fade: 1.0, cam: (t) => look(kk(t, [[48.6, 1890], [64, 1870]]), kk(t, [[48.6, GY - 0.42 * MH], [56, GY]]), kk(t, [[48.6, 1.5], [55.5, 0.86], [64, 0.8]]), kk(t, [[48.6, 1290], [55.5, 1700], [64, 1720]])) },
];
function shotAt(t) { for (let i = SHOTS.length - 1; i >= 0; i--) if (t >= SHOTS[i].a) return i; return 0; }
function camAt(t) { const c = SHOTS[shotAt(t)].cam(t); c.hz = c.hy + (-40 - c.y) * c.z; return c; }

// ------------------------------------------------------------------ setup: walks, painted facades
function setup(k, d) {
  K = k; D = d;
  for (const e of D.sfx || []) {
    if (e.type !== 'steps' || !e.who) continue;
    const sc = SC[e.who] || 1;
    (WALKS[e.who] = WALKS[e.who] || []).push({ a: e.start, b: e.end, x0: e.x0, dir: e.dir, sc, V: (STEP * MH * sc) / e.period, at: e.at ?? e.start });
  }
  for (const w of Object.values(WALKS)) w.sort((p, q) => p.at - q.at);
  [TL, TLX] = K.mk(K.W, K.H); [MSK, MSKX] = K.mk(K.W, K.H); [FZ, FZX] = K.mk(K.W, K.H); [LO, LOX] = K.mk(K.W / 2, K.H / 2);
  for (const f of FACS) SPR.push(paintFacade(f));
  // the distant town (p = 0.5): roofs, domes, a minaret, palms
  let X = -3600, i = 0;
  while (X < 4200) {
    const r = K.rnd(i, 3);
    let type = r < 0.5 ? 'house' : r < 0.8 ? 'palm' : 'house2';
    if (i === 11 || i === 31) type = 'minaret';
    if (i === 7 || i === 20 || i === 27) type = 'dome';
    const w = type === 'palm' ? 60 : type === 'minaret' ? 230 : K.rr(i, 4, 140, 260);
    MID.push({ X, w, h: type === 'palm' ? K.rr(i, 5, 260, 380) : type === 'minaret' ? 150 : K.rr(i, 5, 120, 300), type, k: K.rr(i, 6, -0.07, 0.07), i });
    X += (type === 'palm' ? K.rr(i, 7, 50, 140) : w * K.rr(i, 8, 0.75, 1.05));
    i++;
  }
  // painted clouds: one band, three colourings (day, golden, night)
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

// ------------------------------------------------------------------ the street (town layer: graded as a whole)

// ------------------------------------------------------------------ the street (town layer: graded as a whole)
function ground(x, cam, t, P) {
  const yb = S(cam, 0, BASE)[1];
  const g = x.createLinearGradient(0, yb, 0, K.H);
  g.addColorStop(0, K.shade(P.ground, 0.04)); g.addColorStop(0.35, P.ground); g.addColorStop(1, P.groundD);
  x.fillStyle = g; x.fillRect(0, yb - 2, K.W, K.H - yb + 2);
  const z = cam.z, Xa = cam.x - cam.cx / z - 100, Xb = cam.x + (K.W - cam.cx) / z + 100;
  // stones and ruts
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
  // contact shadow under the facades
  const ao = x.createLinearGradient(0, yb - 4, 0, yb + 34 * z); ao.addColorStop(0, K.rgba('#2a1608', 0.4)); ao.addColorStop(1, K.rgba('#2a1608', 0));
  x.fillStyle = ao; x.fillRect(0, yb - 4, K.W, 38 * z + 4);
}
// the stone bench (mastaba) along the courtyard wall
function bench(x, cam) {
  const [x0, yTop, z] = S(cam, BENCH.x0, GY - 12 - BENCH.h), [x1, yBot] = S(cam, BENCH.x1, GY - 6);
  if (x1 < -50 || x0 > K.W + 50) return;
  const [, yBack] = S(cam, 0, BASE + 4);
  x.fillStyle = '#b8936a'; x.beginPath(); x.moveTo(x0 + 10 * z, yBack); x.lineTo(x1 - 10 * z, yBack); x.lineTo(x1, yTop); x.lineTo(x0, yTop); x.closePath(); x.fill();
  const g = x.createLinearGradient(0, yTop, 0, yBot); g.addColorStop(0, '#c9a57c'); g.addColorStop(1, '#9c7852');
  x.fillStyle = g; x.beginPath(); x.roundRect(x0, yTop, x1 - x0, yBot - yTop, 4 * z); x.fill();
  x.fillStyle = '#dcbb92'; x.fillRect(x0, yTop - 3 * z, x1 - x0, 6 * z);
  x.strokeStyle = K.rgba('#5a3e26', 0.35); x.lineWidth = 2 * z;
  for (let k = 1; k < 6; k++) { const u = x0 + ((x1 - x0) * k) / 6; x.beginPath(); x.moveTo(u, yTop + 4 * z); x.lineTo(u + 3 * z, yBot); x.stroke(); }
  // a woven mat on the bench and a water jug at its end
  x.fillStyle = '#8e3a2e'; x.fillRect(x0 + 40 * z, yTop - 5 * z, (x1 - x0) - 80 * z, 7 * z);
  x.fillStyle = K.rgba('#f0dcb0', 0.6); for (let k = 0; k < 18; k++) x.fillRect(x0 + 46 * z + k * ((x1 - x0 - 92 * z) / 18), yTop - 4 * z, 3 * z, 5 * z);
  const [jx, jy] = S(cam, BENCH.x1 + 34, GY - 10), r = 22 * z;
  x.fillStyle = '#b06a40'; x.beginPath(); x.ellipse(jx, jy - r, r * 0.8, r, 0, 0, K.TAU); x.fill(); x.fillRect(jx - r * 0.3, jy - r * 2.2, r * 0.6, r * 0.5);
  x.fillStyle = K.rgba('#ffffff', 0.14); x.beginPath(); x.ellipse(jx - r * 0.3, jy - r * 1.1, r * 0.2, r * 0.45, 0, 0, K.TAU); x.fill();
}
// the two house doors (they open inward: the leaf narrows towards its hinge)
function doorLeaf(x, cam, t, Dd, open) {
  const [dx0, dy0, z] = S(cam, Dd.x, BASE - Dd.h), [dx1, dy1] = S(cam, Dd.x + Dd.w, BASE);
  if (dx1 < -50 || dx0 > K.W + 50) return;
  const w = (dx1 - dx0) * (1 - 0.82 * open), r = (dx1 - dx0) / 2;
  x.save(); x.beginPath(); x.moveTo(dx0, dy1); x.lineTo(dx0, dy0 + r); x.arc(dx0 + r, dy0 + r, r, Math.PI, 0); x.lineTo(dx1, dy1); x.closePath(); x.clip();
  if (open > 0.01) { const g = x.createRadialGradient(dx0 + r, dy1 - r, 10, dx0 + r, dy1 - r, r * 3); g.addColorStop(0, '#6a4428'); g.addColorStop(1, '#22150d'); x.fillStyle = g; x.fillRect(dx0, dy0, dx1 - dx0, dy1 - dy0); }
  x.fillStyle = Dd.col; x.fillRect(dx0, dy0, w, dy1 - dy0);
  x.fillStyle = K.rgba('#000000', 0.12 + 0.3 * open); x.fillRect(dx0, dy0, w, dy1 - dy0);
  x.strokeStyle = K.rgba('#10202a', 0.5); x.lineWidth = 2 * z;
  for (let k = 1; k < 4; k++) { const u = dx0 + (w * k) / 4; x.beginPath(); x.moveTo(u, dy0); x.lineTo(u, dy1); x.stroke(); }
  x.fillStyle = '#d8c08a'; for (const yy of [0.3, 0.55, 0.8]) for (let k = 0; k < 4; k++) { x.beginPath(); x.arc(dx0 + w * (0.15 + k * 0.23), dy0 + (dy1 - dy0) * yy, 2.2 * z, 0, K.TAU); x.fill(); }
  x.fillStyle = '#c9a868'; x.beginPath(); x.arc(dx0 + w * 0.82, dy0 + (dy1 - dy0) * 0.52, 5 * z, 0, K.TAU); x.fill();
  x.restore();
}
// the market: awnings (they sway in the breeze), jars by the doors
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
    const [, wy] = S(cam, 0, BASE - f.openH + 40);
    x.fillStyle = K.rgba('#2a1608', 0.14); x.fillRect(ax0, ay0 + drop, ax1 - ax0, Math.max(0, wy - ay0 - drop) * 0.5);
    for (let j = 0; j < 2; j++) {
      const [jx, jy] = S(cam, f.x0 - 8 + j * 34, BASE + 22 + (j % 2) * 8), r = (20 + 6 * (j % 2)) * z;
      x.fillStyle = ['#b06a40', '#9a5a36'][j]; x.beginPath(); x.ellipse(jx, jy - r, r * 0.8, r, 0, 0, K.TAU); x.fill();
      x.fillRect(jx - r * 0.3, jy - r * 2.2, r * 0.6, r * 0.5);
      x.fillStyle = K.rgba('#ffffff', 0.12); x.beginPath(); x.ellipse(jx - r * 0.3, jy - r * 1.1, r * 0.2, r * 0.45, 0, 0, K.TAU); x.fill();
    }
  }
}
// the cloth stall where B stops (a low table with folded cloth), drawn in depth order
const STALL = { x0: 200, x1: 430, Y: GY - 34, h: 0.36 * MH };
function stall(x, cam) {
  const [x0, yT, z] = S(cam, STALL.x0, STALL.Y - STALL.h), [x1, yB] = S(cam, STALL.x1, STALL.Y);
  if (x1 < -50 || x0 > K.W + 50) return;
  x.fillStyle = '#6e4a2e'; x.fillRect(x0 + 8 * z, yT, 10 * z, yB - yT); x.fillRect(x1 - 18 * z, yT, 10 * z, yB - yT);
  x.fillStyle = '#8a5e3a'; x.fillRect(x0, yT - 6 * z, x1 - x0, 14 * z);
  const cols = ['#a8382e', '#2f5d8a', '#d9b45a', '#3d7a5a', '#e9dfc8', '#7a3a6a'];
  let u = x0 + 8 * z, n = 0;
  while (u < x1 - 40 * z) {
    const cw = (40 + 10 * K.rnd(n, 61)) * z, st = 2 + (n % 3);
    for (let s = 0; s < st; s++) { x.fillStyle = cols[(n + s * 2) % cols.length]; x.beginPath(); x.roundRect(u, yT - 6 * z - 13 * z * (s + 1), cw, 12 * z, 4 * z); x.fill(); x.fillStyle = K.rgba('#000000', 0.16); x.fillRect(u, yT - 6 * z - 13 * z * (s + 1) + 8 * z, cw, 4 * z); }
    u += cw + 8 * z; n++;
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
const FG = [[-1700, 'jar'], [-1250, 'palm'], [-820, 'jar'], [-420, 'palm'], [-60, 'jar']];
function foreground(x, cam, t, P) {
  if (!cam.fg) return;
  const p = 1.35, k = cam.z * 1.45, base = K.mix('#5a3e26', '#10101c', P.night), dk = K.shade(base, -0.35);
  soft(x, 0.33, (x) => {
  for (const [X, kind] of FG) {
    const sx = cam.cx + (X - cam.x * p) * k, by = K.H + 40;
    if (sx < -300 || sx > K.W + 300) continue;
    if (kind === 'palm') {
      // a date palm trunk close to the lens: tapering, with its ring scars, lit on one edge
      const g = x.createLinearGradient(sx - 70, 0, sx + 70, 0); g.addColorStop(0, dk); g.addColorStop(0.35, base); g.addColorStop(0.7, K.shade(base, 0.18)); g.addColorStop(1, dk);
      x.fillStyle = g; x.beginPath(); x.moveTo(sx - 75, by); x.quadraticCurveTo(sx - 52, by - 1000, sx - 30, -60); x.lineTo(sx + 52, -60); x.quadraticCurveTo(sx + 66, by - 1000, sx + 75, by); x.closePath(); x.fill();
      x.strokeStyle = K.rgba('#000000', 0.3); x.lineWidth = 7;
      for (let yy = by; yy > -60; yy -= 46) { const hw = 75 - (by - yy) * 0.022; x.beginPath(); x.moveTo(sx - hw, yy); x.quadraticCurveTo(sx, yy - 22, sx + hw, yy - 6); x.stroke(); }
    } else {
      // a big water jar by the wall
      const g = x.createRadialGradient(sx - 50, by - 200, 20, sx, by - 130, 200); g.addColorStop(0, K.shade(K.mix('#b06a40', '#1a1a2a', P.night), 0.1)); g.addColorStop(1, K.mix('#5a3020', '#0c0c16', P.night));
      x.fillStyle = g; x.beginPath(); x.ellipse(sx, by - 130, 135, 170, 0, 0, K.TAU); x.fill();
      x.fillRect(sx - 46, by - 330, 92, 60); x.fillStyle = K.shade(K.mix('#b06a40', '#1a1a2a', P.night), -0.1); x.beginPath(); x.ellipse(sx, by - 330, 58, 14, 0, 0, K.TAU); x.fill();
    }
  }
  });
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
const DUA = [[0.13, -0.7], [0.18, -0.72]];             // both hands raised, palms up (supplication)
const ARMS = [[0.13, -0.6], [0.16, -0.62]];            // carrying something against the chest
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
// story time of the actors: the cover (t < 5) shows a slowed moment of shot 6c (the three walking together)
const storyT = (t) => (t < 5.0 ? 46.0 + 0.25 * t : t);
function stand(a, lean, hands, head) { a.pose = K.standPose({ lean, hands, headTilt: head }); return a; }
// bending, then kneeling to lay something on the ground (k: 0 standing .. 1 kneeling; reach: hands out to the ground)
function kneelTo(k, reach, from = REST, head = 0.2) {
  if (k > 0.5) {
    const p = K.kneelPose({ lean: 0.22 + 0.28 * reach, headTilt: head });
    p.hands = [[K.lerp(0.18, 0.33, reach), K.lerp(-0.3, -0.11, reach)], [K.lerp(0.2, 0.35, reach), K.lerp(-0.29, -0.1, reach)]];
    return p;
  }
  const u = k * 2;
  return K.standPose({ lean: 0.34 * u, headTilt: head * u, hands: [mixP(from[0], [0.2, -0.4], u), mixP(from[1], [0.22, -0.39], u)] });
}
// the same, with the far hand going to a point (local units): taking hold of the jar by its neck
function kneelAt(k, target, from = REST, head = 0.2) {
  if (k > 0.5) { const p = K.kneelPose({ lean: 0.26, headTilt: head }); p.hands = [target, [target[0] + 0.03, target[1] + 0.03]]; return p; }
  const u = k * 2;
  return K.standPose({ lean: 0.34 * u, headTilt: head * u, hands: [mixP(from[0], [0.2, -0.4], u), mixP(from[1], [0.22, -0.39], u)] });
}
const SEATS = { A: (BENCH.h / (MH * SC.A)), B: (BENCH.h / (MH * SC.B)), C: (BENCH.h / (MH * SC.C)) };
function seated(a, who, lean, hands, head) { a.pose = K.sitPose({ seat: SEATS[who], lean, hands, headTilt: head }); return a; }
const LAP = (who) => [[0.16, -0.17 - SEATS[who]], [0.18, -0.16 - SEATS[who]]];

// A: the merchant (tall; burgundy robe, gold cloak, white turban)
function stateA(t0) {
  const t = storyT(t0);
  const a = { who: 'A', X: 330, Y: STALL.Y - 8, sc: SC.A, facing: -1, look: LOOK.A, on: true, purse: 'belt' };
  let head = breathe(t0), hands = [REST[0], REST[1].slice()];
  if (t < 18.0) {
    // at his stall of fine cloth: he lifts a length of cloth, shows it, lays it down again
    a.purse = 'counter';
    const cyc = ((((t - 5) % 4.4) + 4.4) % 4.4) / 4.4, up = Math.sin(Math.PI * K.clamp(cyc / 0.62));
    a.cloth = up;
    return stand(a, 0.02 + 0.02 * up, [mixP([0.16, -0.5], [0.22, -0.74], up), mixP([0.2, -0.51], [0.27, -0.8], up)], head - 0.05 * up);
  }
  if (t < 22.6) {
    // the purse: he lifts it from the counter, weighs it in his hand (heavy), ties it at his belt
    const lift = io(t, 18.25, 18.7), tie = io(t, 19.75, 20.15);
    const bounce = Math.max(0, Math.sin((t - 18.75) * 2 * Math.PI * 1.7)) * pulse(t, 18.7, 18.8, 19.55, 19.75);
    hands[1] = mixP(mixP([0.22, -0.46], [0.25, -0.62 - 0.04 * bounce], lift), [0.07, -0.5], tie);
    hands[0] = mixP([0.14, -0.48], [0.09, -0.52], tie);
    a.purse = t < 18.25 ? 'counter' : tie < 0.97 ? 'hand' : 'belt';
    return stand(a, 0.02 + 0.03 * tie, hands, head + 0.07 * lift * (1 - tie));
  }
  if (t < 35.4) {
    // night: a sack of flour to the old man's door; he looks round, lays it down without a word and goes
    a.Y = GY;
    if (t < 23.6 || t > 31.4) { a.on = false; return stand(a, 0, hands, head); }
    const ws = walkState('A', t); a.X = ws.X; a.facing = ws.dir;
    if (ws.walking) {
      const p = K.walkPose(ws.walking.dist, { lean: 0.07, swing: t < 27 ? 0.1 : 0.32 });
      if (t < 27) { p.hands = [ARMS[0], ARMS[1]]; a.sack = 'arms'; }
      return { ...a, pose: p };
    }
    a.facing = 1;
    const back = pulse(t, 26.5, 26.72, 26.98, 27.2), f = 1 - 2 * back;
    a.facing = Math.sign(f || 1) * Math.max(0.14, Math.abs(f));
    if (t >= 28.45) a.facing = turn(t, 28.45, 1, -1, 0.3);
    const k = io(t, 27.3, 27.65) * (1 - io(t, 28.05, 28.4)), reach = io(t, 27.6, 27.95) * (1 - io(t, 28.0, 28.3));
    if (t < 27.95) { a.sack = 'arms'; a.sackDown = io(t, 27.6, 27.95); }
    if (k > 0.004) { a.pose = kneelTo(k, reach, t < 27.95 ? ARMS : REST); return a; }
    return stand(a, 0.02, t < 27.95 ? [ARMS[0], ARMS[1]] : hands, head - 0.03 + 0.06 * back);
  }
  if (t < 39.6) { a.on = false; return stand(a, 0, hands, head); }
  if (t < 48.6) {
    // morning: at his stall; he sees the old man stop, comes out, kneels, lifts the jar onto his own shoulder
    a.X = 330; a.Y = STALL.Y - 8; a.facing = -1;
    if (t < 42.6) {
      const cyc = ((((t - 39.6) % 3.6) + 3.6) % 3.6) / 3.6, up = Math.sin(Math.PI * K.clamp(cyc / 0.6)) * (1 - io(t, 41.5, 41.9));
      a.cloth = up;
      return stand(a, 0.02, [mixP([0.16, -0.5], [0.22, -0.72], up), mixP([0.2, -0.51], [0.27, -0.78], up)], head - 0.05 * up + 0.05 * io(t, 41.9, 42.3));
    }
    if (t < 43.3) {
      // out from behind his stall to the old man's jar
      const u = io(t, 42.6, 43.3); a.X = K.lerp(330, 200, u); a.Y = K.lerp(STALL.Y - 8, GY, u);
      a.pose = K.walkPose((t - 42.6) * 0.75, { lean: 0.08 }); return a;
    }
    a.X = 200; a.Y = GY;
    if (t < 45.2) {
      const neck = toLocal(a, JAR_X, GY - JAR_H + 6);
      const k = io(t, 43.3, 43.6) * (1 - io(t, 43.95, 44.3)), shoulder = io(t, 44.3, 44.7);
      if (t >= 43.75) { a.jar = 'carry'; a.jarSet = 1 - io(t, 43.95, 44.3); a.jarHeld = 1 - shoulder; }
      if (t >= 44.85) a.facing = turn(t, 44.85, -1, 1, 0.35);
      if (k > 0.004) { a.pose = kneelAt(k, neck, REST, 0.22); return a; }
      return stand(a, 0.03, [mixP([0.18, -0.42], [-0.03, -0.9], shoulder), mixP([0.21, -0.41], [0.05, -0.62], shoulder)], head + 0.1 * (1 - shoulder) * (t > 44 ? 1 : 0));
    }
    const ws = walkState('A', t); a.X = ws.X; a.facing = 1; a.jar = 'carry'; a.jarHeld = 0; a.jarSet = 0;
    const p = ws.walking ? K.walkPose(ws.walking.dist, { lean: 0.06 }) : K.standPose({});
    p.hands[0] = [-0.03, -0.9];
    return { ...a, pose: p };
  }
  // sunset: on the bench by the old man's door, talking with them
  a.X = 1770; a.Y = GY - 12; a.facing = 1;
  const talk = pulse(t, 49.4, 49.7, 50.9, 51.3) + pulse(t, 53.0, 53.3, 54.4, 54.8), beat = Math.sin((t - 49.4) * 2 * Math.PI * 0.8) * 0.03;
  const laugh = pulse(t, 51.4, 51.6, 52.2, 52.5) * Math.abs(Math.sin((t - 51.4) * 9)) * 0.03;
  const L = LAP('A');
  return seated(a, 'A', 0.05 + 0.03 * talk - laugh, [L[0], mixP(L[1], [0.24, -0.46 + beat], K.clamp(talk))], head + 0.04 * pulse(t, 55.5, 55.8, 56.2, 56.5));
}

// B: the porter (short; faded patched robe, cap, greying beard, a load on his back)
function stateB(t0) {
  const t = storyT(t0);
  const a = { who: 'B', X: -960, Y: GY, sc: SC.B, facing: 1, look: LOOK.B, on: true };
  let head = breathe(t0, 1.3), hands = [REST[0], REST[1].slice()];
  if (t < 12.4) { a.on = false; return stand(a, 0, hands, head); }
  if (t < 18.0) {
    // in the street, bent under his load
    const ws = walkState('B', t); a.X = ws.X; a.facing = 1;
    const p = K.walkPose(ws.walking ? ws.walking.dist : 0, { lean: 0.14 });
    p.hands[1] = [0.03, -0.78]; p.hands[0] = [-0.02, -0.8];          // both hands up at the strap of his load
    return { ...a, pose: p };
  }
  if (t < 22.6) {
    // at a corner, sitting against the wall, his load beside him; three dates in his open hand, he eats one
    a.X = -960; a.Y = GY - 4; a.facing = 1; a.look = LOOK.Bn; a.load = true;
    const open = io(t, 20.4, 20.8), eat = pulse(t, 21.3, 21.6, 21.85, 22.1);
    const L = [[0.16, -0.17], [0.19, -0.16]];
    const hn = mixP(mixP(L[1], [0.21, -0.46], open), [0.08, -0.7], eat);
    a.dates = t < 21.6 ? 3 : 2; a.datesHand = open;
    a.pose = K.sitPose({ seat: 0, lean: 0.06 + 0.04 * open, hands: [L[0], hn], headTilt: head + 0.12 * open - 0.08 * eat });
    return a;
  }
  if (t < 35.4) {
    // night: he comes from the other side with a small bundle of dates, lays it by the door, sees the sack, goes
    a.Y = GY; a.look = LOOK.Bn;
    if (t < 29.0 || t > 35.2) { a.on = false; return stand(a, 0, hands, head); }
    const ws = walkState('B', t); a.X = ws.X; a.facing = ws.dir;
    if (ws.walking) {
      const p = K.walkPose(ws.walking.dist, { lean: 0.06 });
      if (t < 32) { p.hands[1] = [0.14, -0.5]; a.bundle = 'hand'; }
      return { ...a, pose: p };
    }
    a.facing = t < 33.15 ? -1 : turn(t, 33.15, -1, 1, 0.3);
    const k = io(t, 31.5, 31.85) * (1 - io(t, 32.75, 33.1)), reach = io(t, 31.8, 32.15) * (1 - io(t, 32.2, 32.5));
    const see = pulse(t, 32.3, 32.5, 32.7, 32.9);
    if (t < 32.15) { a.bundle = 'hand'; a.bundleDown = io(t, 31.8, 32.15); }
    if (k > 0.004) { a.pose = kneelTo(k, reach, t < 32.15 ? [REST[0], [0.14, -0.5]] : REST, 0.2 - 0.3 * see); return a; }
    return stand(a, 0.03, t < 32.15 ? [REST[0], [0.14, -0.5]] : hands, head);
  }
  if (t < 41.4) { a.on = false; return stand(a, 0, hands, head); }
  if (t < 48.6) {
    // morning: he comes along the street behind the old man and stops; his hand on the old man's shoulder; they go
    const ws = walkState('B', t); a.X = ws.X; a.facing = 1; a.Y = K.lerp(GY, GY + 8, io(t, 43.0, 43.6));
    const C = stateC(t0), sh = toLocal(a, C.X - 0.05 * MH * SC.C, C.Y - 0.8 * MH * SC.C);
    const hold = io(t, 43.9, 44.4);
    if (ws.walking) {
      const p = K.walkPose(ws.walking.dist, { lean: t < 45 ? 0.12 : 0.08 });
      p.hands = t < 45 ? [[-0.02, -0.8], [0.03, -0.78]] : [[-0.02, -0.8], sh];
      return { ...a, pose: p };
    }
    return stand(a, 0.08, [[-0.02, -0.8], mixP([0.03, -0.78], sh, hold)], head + 0.06 * io(t, 43.2, 43.6) - 0.04 * hold);
  }
  // sunset on the bench (no load), listening, nodding, his hand moves as he speaks
  a.X = 2030; a.Y = GY - 12; a.facing = -1; a.look = LOOK.Bn; a.load = true;
  const nod = pulse(t, 50.9, 51.1, 51.2, 51.4) + pulse(t, 51.6, 51.8, 51.9, 52.1);
  const talk = pulse(t, 52.4, 52.7, 53.4, 53.7), beat = Math.sin((t - 52.4) * 2 * Math.PI * 0.9) * 0.03;
  const L = LAP('B');
  return seated(a, 'B', 0.06 + 0.03 * talk, [L[0], mixP(L[1], [0.24, -0.46 + beat], talk)], head + 0.1 * nod);
}

// C: the old man (grey-green robe, white beard, staff, stooped)
function stateC(t0) {
  const t = storyT(t0);
  const a = { who: 'C', X: 0, Y: GY, sc: SC.C, facing: 1, look: LOOK.Cs, on: true };
  let head = breathe(t0, 2.1) + 0.04, hands = [REST[0], REST[1].slice()];
  if (t < 12.4 || (t >= 18.0 && t < 35.4)) { a.on = false; return stand(a, 0, hands, head); }
  if (t < 18.0) {
    // in the street, slowly, on his staff
    const ws = walkState('C', t); a.X = ws.X;
    return { ...a, pose: K.walkPose(ws.walking ? ws.walking.dist : 0, { lean: 0.13, stride: 0.5, staff: true }) };
  }
  if (t < 39.6) {
    // dawn: he opens his door and steps out; he finds the sack and the bundle; he looks round; he raises his hands
    a.look = LOOK.C; a.X = DOORX;
    const out = io(t, 36.2, 36.9);
    a.Y = K.lerp(DOORLANE.Y, GY - 8, out); a.sc = SC.C * K.lerp(DOORLANE.sc, 1, out); a.alpha = io(t, 35.95, 36.45); a.dim = 1 - out;
    a.on = t > 35.95;
    if (t < 36.9) { a.facing = 1; return { ...a, pose: K.walkPose((t - 36.0) * 0.5, { lean: 0.1, stride: 0.45 }) }; }
    a.facing = t < 37.0 ? 1 : t < 37.7 ? turn(t, 37.0, 1, -1, 0.3) : turn(t, 37.7, -1, 1, 0.35);
    const low = pulse(t, 37.2, 37.4, 37.55, 37.7) + pulse(t, 38.0, 38.15, 38.3, 38.45), dua = io(t, 38.5, 39.0);
    return stand(a, 0.1 + 0.06 * low, [mixP(REST[0], DUA[0], dua), mixP(REST[1], DUA[1], dua)], head + 0.14 * low - 0.06 * dua);
  }
  if (t < 48.6) {
    // morning: he carries a heavy water jar on his shoulder; he stops, kneels, sets it down, rises slowly, out of breath
    const ws = walkState('C', t); a.X = ws.X; a.facing = 1;
    if (t < 45.8) {
      if (ws.walking) {
        const p = K.walkPose(ws.walking.dist, { lean: 0.16, stride: 0.48, staff: true });
        p.hands[0] = [-0.04, -0.9]; a.jar = 'carry'; a.jarHeld = 0; a.jarSet = 0; return { ...a, pose: p };
      }
      const neck = toLocal(a, JAR_X, GY - JAR_H + 6);
      const held = io(t, 42.3, 42.55), k = io(t, 42.45, 42.8) * (1 - io(t, 43.1, 43.6)), set = io(t, 42.7, 42.95);
      if (t < 42.95) { a.jar = 'carry'; a.jarHeld = held; a.jarSet = set; }
      const breath = 0.025 * Math.sin(t * 5.5) * io(t, 43.4, 43.7);
      if (k > 0.004) { a.pose = kneelAt(k, t < 42.95 ? neck : [0.14, -0.24], [mixP([-0.04, -0.9], [0.16, -0.5], held), [0.15, -0.53]], 0.24); return a; }
      if (t < 42.45) return stand(a, 0.16, [mixP([-0.04, -0.9], [0.16, -0.5], held), [0.15, -0.53]], head);
      return stand(a, 0.2 + breath, [[-0.1, -0.5], [0.15, -0.53]], head + 0.08 + breath);
    }
    const p = ws.walking ? K.walkPose(ws.walking.dist, { lean: 0.12, stride: 0.48, staff: true }) : K.standPose({ lean: 0.12 });
    return { ...a, pose: p };
  }
  // sunset on the bench between them: he turns from one to the other, nods, laughs
  a.X = 1900; a.Y = GY - 12; a.look = LOOK.C;
  a.facing = t < 52.2 ? -1 : t < 54.8 ? turn(t, 52.2, -1, 1, 0.4) : turn(t, 54.8, 1, -1, 0.4);
  const nod = pulse(t, 50.0, 50.2, 50.3, 50.5) + pulse(t, 53.9, 54.1, 54.2, 54.4);
  const laugh = pulse(t, 51.3, 51.5, 52.0, 52.3) * Math.abs(Math.sin((t - 51.3) * 9)) * 0.035;
  const L = LAP('C');
  return seated(a, 'C', 0.08 - laugh, L, head + 0.1 * nod);
}

// the men of every form in shot 2
function procState(m, i, t) {
  const V = (STEP * MH * m.sc) / m.per, dt = t - PROC_A;
  return { who: 'P' + i, X: PROC_X0 + m.rel + V * dt, Y: m.Y, sc: m.sc, facing: 1, look: m.look, on: true, pose: K.walkPose((V * dt) / (MH * m.sc) + i * 0.37, { lean: 0.05 }) };
}
function keeper(t, who, X, ph) {
  const a = { who, X, Y: INSIDE.Y, sc: INSIDE.sc, facing: who === 'K1' ? 1 : -1, look: LOOK[who], on: MARKET_ON(t), keeper: true };
  const cyc = ((t + ph) % 3.4) / 3.4, up = Math.sin(Math.PI * K.clamp(cyc / 0.7));
  a.pose = K.standPose({ lean: 0.02, hands: [mixP([0.08, -0.5], [0.18, -0.78], up * 0.6), mixP([0.12, -0.55], [0.26, -0.86], up)], headTilt: -0.1 * up + breathe(t, ph) });
  return a;
}
function passerState(p, t) {
  const sc = BACK.sc, X = p.x0 + p.dir * p.v * (t - p.t0);
  return { X, Y: BACK.Y, sc, facing: p.dir, look: PASS_LOOKS[p.look], pose: K.walkPose((p.v * Math.max(0, t - p.t0)) / (MH * sc), { lean: 0.04 }), passer: true };
}

// ------------------------------------------------------------------ props
const JAR_H = 132;
function S(cam, X, Y, p = 1) { return K.proj(cam, X, Y, p); }
function bodyScr(a, p) {
  const P = a.pose, hip = P.hip, lean = P.lean || 0, { sx, sy, s } = a.screen;
  const q = [p[0] + hip[0], p[1] + hip[1] + 0.5], dx = q[0] - hip[0], dy = q[1] - hip[1], c = Math.cos(lean), sn = Math.sin(lean);
  const r = [hip[0] + dx * c - dy * sn, hip[1] + dx * sn + dy * c];
  return [sx + a.facing * r[0] * s, sy + r[1] * s];
}
function handPt(a, i) { const s = a.screen.s, h = a.pose._hands ? a.pose._hands[i] : a.pose.hands[i]; return [a.screen.sx + a.facing * h[0] * s, a.screen.sy + h[1] * s]; }
// a cloth money bag (hanging from a point)
function bag(ctx, x, y, s, col, k = 1, sw = 0) {
  const w = 0.1 * s * k, h = 0.1 * s * k;
  ctx.save(); ctx.translate(x, y); ctx.rotate(sw);
  ctx.fillStyle = K.shade(col, -0.08);
  ctx.beginPath(); ctx.moveTo(-w * 0.12, h * 0.12); ctx.lineTo(-w * 0.24, -h * 0.08); ctx.lineTo(-w * 0.08, -h * 0.02); ctx.lineTo(0, -h * 0.12); ctx.lineTo(w * 0.08, -h * 0.02); ctx.lineTo(w * 0.24, -h * 0.08); ctx.lineTo(w * 0.12, h * 0.12); ctx.closePath(); ctx.fill();
  const g = ctx.createRadialGradient(-w * 0.18, h * 0.42, w * 0.04, 0, h * 0.55, w * 0.7);
  g.addColorStop(0, K.shade(col, 0.28)); g.addColorStop(0.55, col); g.addColorStop(1, K.shade(col, -0.32));
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-w * 0.13, h * 0.12);
  ctx.bezierCurveTo(-w * 0.62, h * 0.3, -w * 0.62, h * 0.98, 0, h * 0.98); ctx.bezierCurveTo(w * 0.62, h * 0.98, w * 0.62, h * 0.3, w * 0.13, h * 0.12); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba(K.shade(col, -0.45), 0.6); ctx.lineWidth = Math.max(1, s * 0.004);
  for (const fx of [-0.16, 0.05, 0.2]) { ctx.beginPath(); ctx.moveTo(fx * w * 0.6, h * 0.17); ctx.quadraticCurveTo(fx * w * 1.6, h * 0.5, fx * w * 1.2, h * 0.78); ctx.stroke(); }
  ctx.strokeStyle = '#d9aa48'; ctx.lineWidth = Math.max(1.5, s * 0.009); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-w * 0.16, h * 0.12); ctx.lineTo(w * 0.16, h * 0.12); ctx.stroke();
  ctx.restore();
}
// an upright sack of flour (bottom centre at x, y; height h px)
function sackUp(ctx, x, y, h, P) {
  const w = h * 0.36, col = K.mix('#e0cca2', '#8a8aa0', P.night * 0.25);
  const g = ctx.createLinearGradient(x - w, 0, x + w, 0); g.addColorStop(0, K.shade(col, -0.22)); g.addColorStop(0.45, K.shade(col, 0.08)); g.addColorStop(1, K.shade(col, -0.3));
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - w, y);
  ctx.quadraticCurveTo(x - w * 1.22, y - h * 0.55, x - w * 0.5, y - h * 0.86); ctx.lineTo(x - w * 0.3, y - h * 0.98); ctx.lineTo(x + w * 0.3, y - h * 0.98); ctx.lineTo(x + w * 0.5, y - h * 0.86);
  ctx.quadraticCurveTo(x + w * 1.22, y - h * 0.55, x + w, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.shade(col, -0.06); ctx.beginPath(); ctx.moveTo(x - w * 0.3, y - h * 0.9); ctx.quadraticCurveTo(x - w * 0.62, y - h * 1.12, x - w * 0.2, y - h * 1.1);
  ctx.quadraticCurveTo(x, y - h * 1.2, x + w * 0.22, y - h * 1.1); ctx.quadraticCurveTo(x + w * 0.62, y - h * 1.12, x + w * 0.3, y - h * 0.9); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#5a4020', 0.75); ctx.lineWidth = Math.max(1.5, h * 0.035); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - w * 0.52, y - h * 0.84); ctx.lineTo(x + w * 0.52, y - h * 0.84); ctx.stroke();
  ctx.strokeStyle = K.rgba('#6a5030', 0.25); ctx.lineWidth = Math.max(1, h * 0.015);
  for (const f of [-0.4, 0.1, 0.5]) { ctx.beginPath(); ctx.moveTo(x + f * w, y - h * 0.8); ctx.quadraticCurveTo(x + f * w * 1.4, y - h * 0.4, x + f * w * 1.1, y - h * 0.05); ctx.stroke(); }
  ctx.fillStyle = K.rgba('#ffffff', 0.12); ctx.beginPath(); ctx.ellipse(x - w * 0.35, y - h * 0.45, w * 0.18, h * 0.25, 0, 0, K.TAU); ctx.fill();
}
// a small cloth bundle of dates, knotted on top (bottom centre at x, y; size r px)
function datesBundle(ctx, x, y, r, P, open = 0) {
  const col = K.mix('#c9a46e', '#5a5a78', P.night * 0.55);
  ctx.fillStyle = K.shade(col, -0.1); ctx.beginPath(); ctx.ellipse(x, y - r * 0.55, r, r * 0.6, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x - r * 0.15, y - r * 0.65, r * 0.7, r * 0.45, -0.2, 0, K.TAU); ctx.fill();
  // the knot and its two ears
  ctx.fillStyle = K.shade(col, -0.2);
  ctx.beginPath(); ctx.moveTo(x - r * 0.1, y - r * 1.1); ctx.quadraticCurveTo(x - r * 0.55, y - r * 1.55, x - r * 0.35, y - r * 1.0); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x + r * 0.1, y - r * 1.1); ctx.quadraticCurveTo(x + r * 0.6, y - r * 1.5, x + r * 0.35, y - r * 1.0); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x, y - r * 1.08, r * 0.16, r * 0.12, 0, 0, K.TAU); ctx.fill();
  // dates showing at the opening
  ctx.fillStyle = K.mix('#6a2e16', '#2a1a1e', P.night * 0.5);
  for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.ellipse(x - r * 0.3 + k * r * 0.2, y - r * 0.98 + (k % 2) * r * 0.05, r * 0.11, r * 0.07, 0.4, 0, K.TAU); ctx.fill(); }
}
// a big clay water jar (bottom centre at x, y; height h px; rotation about its centre)
function jar(ctx, x, y, h, rot, P) {
  ctx.save(); ctx.translate(x, y - h / 2); ctx.rotate(rot);
  const w = h * 0.34, col = '#b06a40';
  const g = ctx.createRadialGradient(-w * 0.35, -h * 0.05, w * 0.1, 0, 0, w * 1.4); g.addColorStop(0, K.shade(col, 0.18)); g.addColorStop(1, K.shade(col, -0.35));
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, h * 0.08, w, h * 0.38, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.shade(col, -0.1); ctx.beginPath(); ctx.moveTo(-w * 0.32, -h * 0.25); ctx.lineTo(-w * 0.26, -h * 0.45); ctx.lineTo(w * 0.26, -h * 0.45); ctx.lineTo(w * 0.32, -h * 0.25); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.shade(col, 0.1); ctx.beginPath(); ctx.ellipse(0, -h * 0.46, w * 0.36, h * 0.04, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#3a1e10'; ctx.beginPath(); ctx.ellipse(0, -h * 0.465, w * 0.24, h * 0.022, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.rgba('#6a3418', 0.5); ctx.lineWidth = Math.max(1, h * 0.012);
  for (const v of [-0.05, 0.02]) { ctx.beginPath(); ctx.ellipse(0, h * v, w * 0.92, h * 0.05, 0, 0.15, Math.PI - 0.15); ctx.stroke(); }
  ctx.fillStyle = K.rgba('#ffffff', 0.14); ctx.beginPath(); ctx.ellipse(-w * 0.45, h * 0.02, w * 0.14, h * 0.2, 0, 0, K.TAU); ctx.fill();
  ctx.restore();
}
// patches sewn on the porter's robe
function patches(ctx, a) {
  const s = a.screen.s, list = a.pose.mode === 'stand' ? [[0.035, -0.38, 0.05, '#a8946e'], [-0.035, -0.64, 0.042, '#6e5e46']] : [[-0.03, -0.64, 0.042, '#6e5e46']];
  for (const [u, v, r, col] of list) {
    const [x, y] = bodyScr(a, [u, v]);
    ctx.save(); ctx.translate(x, y); ctx.rotate((a.pose.lean || 0) * a.facing + 0.1);
    ctx.fillStyle = col; ctx.fillRect(-r * s / 2, -r * s / 2, r * s, r * s * 0.9);
    ctx.strokeStyle = K.rgba('#2a1e14', 0.5); ctx.lineWidth = Math.max(1, s * 0.003); ctx.setLineDash([s * 0.006, s * 0.005]);
    ctx.strokeRect(-r * s / 2 + s * 0.003, -r * s / 2 + s * 0.003, r * s - s * 0.006, r * s * 0.9 - s * 0.006); ctx.setLineDash([]);
    ctx.restore();
  }
}
// a length of fine cloth between the merchant's hands
function clothBetween(ctx, a, u) {
  if (u < 0.05) return;
  const [x0, y0] = handPt(a, 0), [x1, y1] = handPt(a, 1), s = a.screen.s, drop = s * 0.22 * u;
  ctx.save(); ctx.globalAlpha = K.clamp(u * 3);
  ctx.fillStyle = '#2f5d8a'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1);
  ctx.quadraticCurveTo(x1 + a.facing * s * 0.02, y1 + drop * 0.6, x1, y1 + drop); ctx.quadraticCurveTo((x0 + x1) / 2, y1 + drop * 1.08, x0, y0 + drop * 0.92); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#d9b45a'; ctx.lineWidth = Math.max(1.5, s * 0.008);
  for (const v of [0.3, 0.7]) { ctx.beginPath(); ctx.moveTo(x0, y0 + drop * 0.92 * v); ctx.lineTo(x1, y1 + drop * v); ctx.stroke(); }
  ctx.restore();
}
function drawActor(ctx, cam, a, P) {
  const [sx, sy, z] = S(cam, a.X, a.Y), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  if (sx < -s || sx > K.W + s || sy - s > K.H + 60 || sy < -60 || al <= 0.01) return;
  a.screen = { sx, sy, s, z };
  const light = { dir: P.dir, rim: P.rim, rimA: P.rimA * (1 - 0.6 * (a.dim || 0)), key: '#fff1da', keyA: 0.14 * (1 - (a.dim || 0)), amb: '#2a1c14', ambA: 0.32 * (a.dim || 0) + (a.passer || a.keeper ? 0.1 : 0), tex: 0.12 };
  castShadow(ctx, sx, sy, s, P, a);
  if (a.load && a.who === 'B') {     // his load set down beside him
    const [lx, ly] = S(cam, a.X - a.facing * 70, a.Y + 2), r = 0.11 * MH * z;
    ctx.fillStyle = K.shade('#6e5e48', -0.05); ctx.beginPath(); ctx.ellipse(lx, ly - r * 0.7, r * 1.05, r * 0.75, 0.1, 0, K.TAU); ctx.fill();
    ctx.strokeStyle = '#4a3a28'; ctx.lineWidth = Math.max(1.5, 3 * z); ctx.beginPath(); ctx.ellipse(lx, ly - r * 0.9, r * 0.75, r * 0.3, 0, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
  }
  K.figure(ctx, sx, sy, s, a.facing, a.pose, a.look, light, { shadowA: 0.42 * al, alpha: al });
  if (a.who === 'B') patches(ctx, a);
  if (a.who === 'A') {
    if (a.purse === 'belt') { const [x, y] = bodyScr(a, [0.06, -0.48]); bag(ctx, x, y, s, '#7a4a2a', 0.75, 0.05 * Math.sin(CUR_T * 3)); }
    if (a.purse === 'hand') { const [x, y] = handPt(a, 1); bag(ctx, x, y - s * 0.012, s, '#7a4a2a', 0.95); }
    if (a.cloth) clothBetween(ctx, a, a.cloth);
  }
  if (a.sack === 'arms') {
    const [hx, hy] = handPt(a, 1), h = 0.27 * MH * z;
    const [gx, gy] = S(cam, SACK_X, GIFT_Y), u = a.sackDown || 0;
    sackUp(ctx, K.lerp(hx + a.facing * s * 0.01, gx, u), K.lerp(hy + h * 0.7, gy, u), h, P);
  }
  if (a.bundle === 'hand') {
    const [hx, hy] = handPt(a, 1), r = 0.068 * MH * z, [gx, gy] = S(cam, DATES_X, GIFT_Y), u = a.bundleDown || 0;
    datesBundle(ctx, K.lerp(hx, gx, u), K.lerp(hy + r * 1.9, gy, u), r, P);
  }
  if (a.dates) {   // dates in the porter's open palm
    const [hx, hy] = handPt(a, 1), r = s * 0.013;
    ctx.save(); ctx.globalAlpha = K.clamp(a.datesHand * 2);
    ctx.fillStyle = '#6a2e16';
    for (let k = 0; k < a.dates; k++) { ctx.beginPath(); ctx.ellipse(hx - r * 1.4 + k * r * 1.5, hy - r * 0.9, r, r * 0.62, 0.5, 0, K.TAU); ctx.fill(); }
    ctx.restore();
  }
  if (a.jar === 'carry') {
    // the jar: on the far shoulder (behind the head), hanging from the far hand by its neck, or on the ground
    const h = JAR_H * z, [bx, by] = bodyScr(a, [-0.09, -0.86]), sh = [bx, by + h * 0.1, -a.facing * 0.55];
    const [hx, hy] = handPt(a, 0), held = [hx, hy + h * 0.93, 0], [gx, gy] = S(cam, JAR_X, GY - 2), grd = [gx, gy, 0];
    const mj = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u), K.lerp(p[2], q[2], u)];
    const p = mj(mj(sh, held, a.jarHeld || 0), grd, a.jarSet || 0);
    jar(ctx, p[0], p[1], h, p[2], P);
  }
}
function castShadow(ctx, sx, sy, s, P, a) {
  const L = P.shadowL;
  if (L <= 0.05) return;
  ctx.save(); ctx.globalAlpha = 0.2 * Math.min(1, L) * (1 - 0.7 * (a.dim || 0)) * (a.alpha ?? 1);
  ctx.translate(sx, sy); ctx.transform(1, 0, P.dir * L * 0.9, 0.12, 0, 0);
  ctx.drawImage(K.glowSprite('#1a0e06'), -s * 0.16, -s * 1.0, s * 0.32, s * 1.0);
  ctx.restore();
}
// things on the ground: the two gifts at the door (night, dawn), the jar (set down; by the door at sunset)
function gifts(x, cam, t, P) {
  const z = cam.z;
  if (t >= 27.95 && t < 39.6) { const [gx, gy] = S(cam, SACK_X, GIFT_Y); sackUp(x, gx, gy, 0.27 * MH * z, P); }
  if (t >= 32.15 && t < 39.6) { const [gx, gy] = S(cam, DATES_X, GIFT_Y); datesBundle(x, gx, gy, 0.068 * MH * z, P); }
}
function jarGround(x, cam, t, P) {
  if (t >= 42.95 && t < 43.75) { const [gx, gy] = S(cam, JAR_X, GY - 2); jar(x, gx, gy, JAR_H * cam.z, 0, P); }
  if (t >= 48.6) { const [gx, gy] = S(cam, 1652, GIFT_Y - 6); jar(x, gx, gy, JAR_H * cam.z * 0.95, 0, P); }
}
// the purse on the counter before he takes it
function counterPurse(x, cam, t) {
  if (storyT(t) >= 18.25 && t >= 5) return;
  if (t < 5) return;
  const [px, py, z] = S(cam, 395, STALL.Y - STALL.h - 6);
  bag(x, px, py - 0.1 * MH * z * 0.9, MH * z, '#7a4a2a', 0.9);
}
// a date palm behind the old man's house
function homePalm(x, cam, t, P) {
  const [px, py, z] = S(cam, 2080, BASE - 30), h = 600 * z;
  if (px < -500 || px > K.W + 500) return;
  const sway = Math.sin(t * 0.8) * 0.5 + Math.sin(t * 1.9) * 0.2;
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
  x.restore();
}
const openC = (t) => (t > 35.4 && t < 39.6 ? io(t, 35.7, 36.25) : 0);

// ------------------------------------------------------------------ rendering one shot (camera) at time t
function renderShot(ctx, t, cam) {
  const P = tod(t); CUR_T = t;
  sky(ctx, t, P, cam);
  far(ctx, cam, P); midTown(ctx, cam, t, P);
  const x = TLX;
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, K.W, K.H);
  ground(x, cam, t, P); homePalm(x, cam, t, P); facades(x, cam); doorLeaf(x, cam, t, CDOOR, openC(t)); shopProps(x, cam, t, P); bench(x, cam);
  // people and props, back to front
  const items = [];
  if (MARKET_ON(t)) {
    if (!(t >= 20.2 && t < 22.6)) for (const p of PASSERS) if (t >= p.t0 && (p.t0 > 0 || t < 39.6)) items.push(passerState(p, t));
    items.push(keeper(t, 'K1', -1480, 0.3), keeper(t, 'K2', -300, 1.7));
    items.push({ prop: (c, cm) => { stall(c, cm); counterPurse(c, cm, t); }, Y: STALL.Y });
  }
  if (t >= PROC_A && t < PROC_B) PROC.forEach((m, i) => items.push(procState(m, i, t)));
  items.push({ prop: (c, cm) => gifts(c, cm, t, P), Y: GIFT_Y }, { prop: (c, cm) => jarGround(c, cm, t, P), Y: GY - 2 });
  for (const f of [stateA, stateB, stateC]) { const a = f(t); if (a.on) items.push(a); }
  items.sort((p, q2) => p.Y - q2.Y);
  for (const a of items) {
    if (a.prop) { a.prop(x, cam); continue; }
    drawActor(x, cam, a, P);
  }
  dust(x, cam, t, P);
  foreground(x, cam, t, P);
  gradeLayer(K.mix('#ffffff', P.grade, 1));
  ctx.drawImage(TL, 0, 0);
  lights(ctx, cam, t, P);
}
function lights(ctx, cam, t, P) {
  // lit windows at night; the old man's lamp
  if (P.win > 0.02) {
    for (const w of WINS) {
      const home = w.house === 'homeC';
      if (!w.lit && !home) continue;
      const [wx, wy, z] = S(cam, w.X, w.Y); if (wx < -100 || wx > K.W + 100) continue;
      const fl = 0.85 + 0.15 * Math.sin(t * (2 + 3 * w.k) + w.k * 9), on = P.win * (home ? 1 : K.sstep(w.k * 0.6, w.k * 0.6 + 0.3, P.win + 0.25));
      const rw = w.w * z * 0.8, rh = w.h * z * 0.8;
      ctx.save(); ctx.globalAlpha = 0.78 * on * fl; ctx.fillStyle = '#ffc878'; ctx.fillRect(wx - rw / 2, wy - rh / 2, rw, rh); ctx.restore();
      K.glow(ctx, wx, wy, 90 * z, '#ffb25a', 0.42 * on * fl);
    }
  }
  if (P.night > 0.5 && P.win > 0.3) { const [dx, dy, z] = S(cam, DOORX + 40, GIFT_Y - 30); K.glow(ctx, dx, dy, 340 * z, '#ffb466', 0.2 * P.win, 'lighter', 0.55); }
  // the lamp light spilling from the opening door at dawn
  const op = openC(t);
  if (op > 0.02) { const [dx, dy, z] = S(cam, DOORX, BASE - 80); K.glow(ctx, dx, dy, 160 * z, '#ffb860', 0.35 * op); }
  // moonlight on the two gifts in the close shot
  if (t > 33.4 && t < 35.4) { const [gx, gy, z] = S(cam, (SACK_X + DATES_X) / 2, GIFT_Y - 40); K.glow(ctx, gx, gy, 420 * z, '#9fb4ff', 0.12); }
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

// ------------------------------------------------------------------ labels: captions above the people they speak of
function headPoint(a, cam) {
  const [x, y, z] = S(cam, a.X, a.Y), s = MH * z * (a.sc || 1);
  return [x, y - (a.pose && a.pose.mode === 'sit' ? 0.82 : a.pose && a.pose.mode === 'kneel' ? 0.66 : 1.0) * s - 30];
}
function labelAt(key, t) {
  const cam = camAt(t);
  if (key === 'forms') return [540, 1010];
  if (key === 'wealth') return [540, 690];
  if (key === 'hearts') return [540, 700];
  if (key === 'deeds') { const p = headPoint(stateA(t), cam), q = headPoint(stateC(t), cam); return [(p[0] + q[0]) / 2, K.clamp(Math.min(p[1], q[1]) - 10, 330, 1500)]; }
  return null;
}

export default {
  style: 'story_town', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 250, bottom: 900 }, hookBias: 0.1,
  endRegion: { top: 240, bottom: 1200 }, endBias: 0.25,
  scrim: 0.34, vignette: 0.5, grain: 0.045,
};
