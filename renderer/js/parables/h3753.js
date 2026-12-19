// h3753 «كان رجل يداين الناس، فكان يقول لفتاه: إذا أتيت معسرا فتجاوز عنه، لعل الله يتجاوز عنا» : STORY EPISODE (a short film).
// The hadith is a story the Prophet ﷺ told; the film stages its events in their order, as HadeethEnc explains them (a man
// who dealt with people by loans or deferred sale, «كان يتعامل مع الناس بالقرض أو يبيعهم بالآجل»; his servant collected the
// debts, «غلامه الذي يتقاضى الديون»; the insolvent one has nothing to pay with, «لم يكن عنده ما يقضي به»; overlooking him =
// not pressing him / giving him time, «إمهاله وعدم الإلحاح في المطالبة»). One old town, one day, seven shots:
//   0-1 wide, morning: the man (cream robe, red cloak, white turban) at his shop lends to people: a man in blue receives a
//       purse, an older man in grey-brown takes a sack on credit (label «يُدَايِنُ الناسَ»);
//   2   medium two-shot: he speaks to his servant (an adult young man: ochre robe, white cap) — verbatim speech captions
//       «لفتاه», «إذا أتيتَ مُعسِرًا فتجاوز عنه», «لعل اللهَ يَتجاوزُ عنا»; the servant nods, hand on his chest;
//   3   travelling shot: the servant crosses the town (passers-by, a well, palms; footsteps);
//   4   the man in blue answers the knock and pays (a purse, coins);
//   5   afternoon, the poorest edge of town: the older man comes out of his hut, shakes out an empty purse (close shot on
//       his hands, label «مُعسِرًا»), the servant's reaction, then he gently closes the man's hands and lays his hand on
//       his shoulder (label «فتجاوز عنه»); relief: the old man straightens, hand on his chest;
//   6   sunset: the servant returns; his master's hand on his shoulder;
//   7   days pass (time-lapse), then a quiet night over the closed shop: the ending «فلقي اللهَ فتجاوز عنه» is ONLY the
//       verbatim text label. Nothing of the hereafter is drawn, no light or sign from the sky, nothing for Allah, never
//       the Prophet ﷺ. Faceless adult men only (passers-by too). No text here: every string comes from render_data.
const MH = 360, GY = 300, BASE = 236, PS = 2;
const BACK = { Y: BASE + 14, sc: 0.74 }, INSIDE = { Y: BASE - 8, sc: 0.9 }, DOORLANE = { Y: BASE + 12, sc: 0.93 };
const STEP = 0.31;                                   // one footfall every 0.31 body heights (walkPose stride 0.62)
let K, D, TL, TLX, MSK, MSKX, FZ, FZX, LO, LOX, FZ_KEY = -1, CUR_T = 0;
const WALKS = {}, SPR = [], WINS = [];
let MID = [], FARP = [], CLOUD = [];

// ------------------------------------------------------------------ characters (distinct, consistent looks)
const LOOK = {
  M: { skin: '#c99a74', beard: '#5e5248', robe: '#eee2c9', robe2: '#86302a', cloak: true, wrap: '#f8f3e8', wrapStyle: 'turban', trousers: '#6b5a48' },
  S: { skin: '#b98760', beard: '#2a1d15', robe: '#d39243', wrap: '#f4eddd', wrapStyle: 'cap', trousers: '#5d4532', rolled: true },
  A: { skin: '#c69472', beard: '#2c2420', robe: '#3f6496', wrap: '#efe9dc', wrapStyle: 'ghutra', trousers: '#3a3a48' },
  B: { skin: '#b48a66', beard: '#aaa59c', robe: '#8c7d69', wrap: '#cdc4b2', wrapStyle: 'turban', trousers: '#5a5046' },
};
const PASS_LOOKS = [
  { skin: '#c09272', beard: '#3a2c22', robe: '#a8937a', wrap: '#e8e0d0', wrapStyle: 'turban', trousers: '#5a4a3c' },
  { skin: '#b88a66', beard: '#2c241e', robe: '#7f8b78', wrap: '#ddd6c6', wrapStyle: 'ghutra', trousers: '#4a4a40' },
  { skin: '#c49a78', beard: '#4a3a2e', robe: '#b6a184', robe2: '#6d5a48', cloak: true, wrap: '#efe8da', wrapStyle: 'turban', trousers: '#5a4a3c' },
  { skin: '#b4865f', beard: '#2a2018', robe: '#8a7a90', wrap: '#e4dccb', wrapStyle: 'cap', trousers: '#4c4450' },
  { skin: '#bf9070', beard: '#3c3026', robe: '#9c8062', wrap: '#e9e2d2', wrapStyle: 'ghutra', trousers: '#54463a', bundle: '#6e5a44' },
];
// passers-by in the back lane (market life): x0 at t0, speed px/s, dir; shown only in the busy shots
const PASSERS = [
  { x0: -1700, t0: 0, v: 90, dir: 1, look: 0 }, { x0: 400, t0: 0, v: 80, dir: 1, look: 1 }, { x0: -700, t0: 0, v: 75, dir: -1, look: 2 },
  { x0: 1500, t0: 0, v: 85, dir: -1, look: 3 }, { x0: -300, t0: 0, v: 100, dir: 1, look: 4 },
  { x0: 1900, t0: 21.2, v: 92, dir: -1, look: 0 }, { x0: 260, t0: 21.2, v: 84, dir: 1, look: 2 }, { x0: 900, t0: 21.2, v: 78, dir: -1, look: 3 },
  { x0: 2600, t0: 21.2, v: 96, dir: -1, look: 4 }, { x0: 1350, t0: 21.2, v: 70, dir: 1, look: 1 },
];
const PASS_ON = (t) => t < 12.4 || (t >= 21.2 && t < 27.0);

// ------------------------------------------------------------------ the town (world X; facades stand on BASE)
// door kinds: wood (painted shut), anim (a door that opens: drawn per frame), curtain (per frame), shop (open front)
const FACS = [
  { x0: -1720, w: 420, h: 500, col: '#d6b590', par: 'crenel', seed: 11, wins: [[80, -400, 'tri'], [300, -400, 'tri'], [200, -260, 'arch']], door: { x: 70, w: 96, h: 176, k: 'wood', col: '#7a5236' } },
  { x0: -1300, w: 430, h: 590, col: '#cfa77c', par: 'flat', seed: 12, wins: [[215, -430, 'lattice', 160, 130], [80, -200, 'slit'], [350, -200, 'slit']], door: { x: 260, w: 100, h: 190, k: 'wood', col: '#6d4a30' } },
  { x0: -870, w: 440, h: 440, col: '#dcc09a', par: 'round', seed: 13, wins: [[110, -300, 'square'], [330, -300, 'square']], door: { x: 175, w: 110, h: 200, k: 'wood', col: '#865c3a' }, niche: [80, -110] },
  { x0: -430, w: 660, h: 545, col: '#d4b088', par: 'crenel', seed: 14, kind: 'shop', open: [50, 600], openH: 300, wins: [[140, -450, 'arch'], [330, -455, 'lattice', 150, 110], [520, -450, 'arch']] },
  { x0: 230, w: 380, h: 470, col: '#caa47e', par: 'flat', seed: 15, wins: [[100, -340, 'arch'], [280, -340, 'arch']], door: { x: 150, w: 92, h: 180, k: 'wood', col: '#5e6a4a' } },
  { x0: 610, w: 460, h: 620, col: '#d9bc98', par: 'crenel', seed: 16, wins: [[230, -470, 'lattice', 180, 150], [100, -250, 'slit'], [360, -250, 'slit']], door: { x: 60, w: 104, h: 200, k: 'wood', col: '#7a5236' } },
  { x0: 1070, w: 400, h: 480, col: '#cfae86', par: 'round', seed: 17, wins: [[110, -330, 'square'], [290, -330, 'square']], door: { x: 240, w: 100, h: 190, k: 'wood', col: '#4f6f5a' } },
  { x0: 1470, w: 500, h: 220, col: '#c9a57e', par: 'round', seed: 18, kind: 'wall' },
  { x0: 1970, w: 420, h: 540, col: '#d2b18a', par: 'crenel', seed: 19, wins: [[100, -400, 'arch'], [320, -400, 'arch'], [210, -230, 'square']], door: { x: 40, w: 96, h: 180, k: 'wood', col: '#7a5236' } },
  { x0: 2390, w: 400, h: 520, col: '#dcc4a0', par: 'flat', seed: 20, kind: 'payer', wins: [[300, -390, 'arch', 0, 0, '#2f5f8f'], [90, -390, 'tri']], door: { x: 110, w: 120, h: 236, k: 'anim', col: '#2f6194' } },
  { x0: 2790, w: 440, h: 580, col: '#cfa985', par: 'crenel', seed: 21, wins: [[220, -440, 'lattice', 170, 140], [90, -230, 'slit']], door: { x: 300, w: 96, h: 184, k: 'wood', col: '#6d4a30' } },
  { x0: 3230, w: 320, h: 390, col: '#c8a37c', par: 'round', seed: 22, wins: [[160, -280, 'square']], door: { x: 60, w: 90, h: 170, k: 'wood', col: '#6a4a34' } },
  { x0: 3550, w: 260, h: 165, col: '#bf9b74', par: 'ruin', seed: 23, kind: 'wall' },
  { x0: 4120, w: 380, h: 270, col: '#b99472', par: 'hut', seed: 24, kind: 'hut', door: { x: 140, w: 110, h: 196, k: 'curtain' } },
];
const SHOP = FACS[3], PAYER = FACS[9], HUT = FACS[13];
const SHOP_OPEN = [SHOP.x0 + SHOP.open[0], SHOP.x0 + SHOP.open[1]];
const PDOOR = { x: PAYER.x0 + PAYER.door.x, w: PAYER.door.w, h: PAYER.door.h };
const HDOOR = { x: HUT.x0 + HUT.door.x, w: HUT.door.w, h: HUT.door.h };
const SACKS = [[60, BASE + 26], [112, BASE + 30], [86, BASE + 22]];   // the sack pile by the shop (X, ground Y)
const LANTERN = { X: SHOP_OPEN[1] + 30, Y: BASE - SHOP.openH - 8 };

// ------------------------------------------------------------------ time of day (keyed on t; the shots jump in time)
const TOD = {
  morning: { top: '#5d84b6', mid: '#9cbad2', low: '#efd6b0', hor: '#f6c690', far: '#9aa2b6', mid1: '#b49a82', hazeC: '#f2d2aa', hazeA: 0.4, ground: '#d6b48c', groundD: '#9c7a5a',
    grade: '#ffeed8', sunX: 0.13, sunY: 250, sunA: 1, star: 0, moon: 0, lamp: 0, win: 0, dir: -1, rim: '#ffd8a0', rimA: 0.6, gold: 0.35, night: 0, shadowL: 1.2, dust: 0.25 },
  morning2: { top: '#5a83b8', mid: '#9dbcd4', low: '#e9dcc0', hor: '#f3d0a0', far: '#9ea7ba', mid1: '#b59d86', hazeC: '#f0d6b4', hazeA: 0.34, ground: '#d8b88f', groundD: '#9e7d5c',
    grade: '#fff2e0', sunX: 0.1, sunY: 420, sunA: 1, star: 0, moon: 0, lamp: 0, win: 0, dir: -1, rim: '#ffdcaa', rimA: 0.55, gold: 0.2, night: 0, shadowL: 0.9, dust: 0.2 },
  noon: { top: '#4674b2', mid: '#86afd6', low: '#d3e4ec', hor: '#ece6d6', far: '#a4b0c4', mid1: '#bba48c', hazeC: '#e8e6dc', hazeA: 0.3, ground: '#dcbf98', groundD: '#a48463',
    grade: '#ffffff', sunX: 0.3, sunY: 1200, sunA: 0, star: 0, moon: 0, lamp: 0, win: 0, dir: -1, rim: '#fff0d0', rimA: 0.4, gold: 0, night: 0, shadowL: 0.35, dust: 0.1 },
  after: { top: '#5980b2', mid: '#a3bacb', low: '#eed4a6', hor: '#f2c084', far: '#a39aa8', mid1: '#b0947a', hazeC: '#f0c890', hazeA: 0.5, ground: '#d4ad80', groundD: '#9a7553',
    grade: '#ffe0b8', sunX: 0.88, sunY: 430, sunA: 1, star: 0, moon: 0, lamp: 0, win: 0, dir: 1, rim: '#ffc98a', rimA: 0.65, gold: 0.5, night: 0, shadowL: 1.0, dust: 0.6 },
  after2: { top: '#5a7bac', mid: '#a7b4c2', low: '#f0cc98', hor: '#f4b978', far: '#a3949e', mid1: '#ad8f75', hazeC: '#f2c288', hazeA: 0.55, ground: '#d2a97c', groundD: '#977150',
    grade: '#ffd9ac', sunX: 0.86, sunY: 330, sunA: 1, star: 0, moon: 0, lamp: 0, win: 0, dir: 1, rim: '#ffc080', rimA: 0.7, gold: 0.65, night: 0, shadowL: 1.3, dust: 0.6 },
  sunset: { top: '#33457c', mid: '#86699a', low: '#ee9c78', hor: '#ffc583', far: '#7a6688', mid1: '#8c6a6e', hazeC: '#f6ad7c', hazeA: 0.5, ground: '#d2a47c', groundD: '#8e6650',
    grade: '#f0b088', sunX: 0.84, sunY: 120, sunA: 1, star: 0, moon: 0, lamp: 0.7, win: 0.2, dir: 1, rim: '#ffae6a', rimA: 0.8, gold: 1, night: 0, shadowL: 1.8, dust: 0.3 },
  dusk: { top: '#1c2450', mid: '#46467a', low: '#b4728a', hor: '#df9a80', far: '#4a4570', mid1: '#4e4466', hazeC: '#b07a8c', hazeA: 0.4, ground: '#c49c80', groundD: '#7a5a4c',
    grade: '#8e86b2', sunX: 0.84, sunY: -60, sunA: 0, star: 0.3, moon: 0, lamp: 1, win: 0.7, dir: 1, rim: '#ff9e70', rimA: 0.4, gold: 0.6, night: 0.5, shadowL: 0.4, dust: 0 },
  night: { top: '#050a20', mid: '#0d1740', low: '#1b285c', hor: '#2c3a72', far: '#1a2250', mid1: '#151c40', hazeC: '#26346a', hazeA: 0.35, ground: '#c49c80', groundD: '#7a5a4c',
    grade: '#3e4c8c', sunX: 0.5, sunY: -200, sunA: 0, star: 1, moon: 1, lamp: 0, win: 0.55, dir: -1, rim: '#9fb0ff', rimA: 0.35, gold: 0, night: 1, shadowL: 0, dust: 0 },
  dawn: { top: '#2c3a72', mid: '#6a6c9e', low: '#d89a8e', hor: '#f6c092', far: '#6e6c90', mid1: '#7c6c7c', hazeC: '#e0a890', hazeA: 0.4, ground: '#d0aa86', groundD: '#8c6a54',
    grade: '#d8b8b0', sunX: 0.1, sunY: 30, sunA: 0.8, star: 0.2, moon: 0, lamp: 0, win: 0.2, dir: -1, rim: '#ffc090', rimA: 0.5, gold: 0.6, night: 0.3, shadowL: 1.4, dust: 0 },
};
const SEG = [   // [from, to, keyframes] — inside a segment the light changes smoothly; between segments it jumps (a cut)
  [0, 33.4, [[0, TOD.morning], [12.4, TOD.morning2], [21.2, TOD.morning2], [27.0, TOD.noon], [33.4, TOD.noon]]],
  [33.4, 46.2, [[33.4, TOD.after], [46.2, TOD.after2]]],
  [46.2, 51.4, [[46.2, TOD.sunset], [51.4, TOD.dusk]]],
];
const LAPSE = { a: 51.4, b: 53.9, f0: 0.78, f1: 2.0 };     // days pass: phase of the day 0 = midnight, 0.5 = noon
const PHASE_KF = [[0, TOD.night], [0.2, TOD.night], [0.27, TOD.dawn], [0.36, TOD.morning2], [0.5, TOD.noon], [0.64, TOD.after2], [0.72, TOD.sunset], [0.79, TOD.dusk], [0.86, TOD.night], [1, TOD.night]];
function phaseAt(t) { return K.lerp(LAPSE.f0, LAPSE.f1, K.ease.inOutSine(K.prog(t, LAPSE.a, LAPSE.b))); }
function tod(t) {
  for (const [a, b, kf] of SEG) if (t < b) return K.palAt(t, kf);
  if (t < LAPSE.b) {
    const f = phaseAt(t) % 1, P = { ...K.palAt(f, PHASE_KF) };
    const s = (f - 0.25) / 0.5;                          // the sun's arc (left = east .. right = west)
    P.sunX = K.lerp(0.04, 0.96, s); P.sunY = Math.sin(Math.PI * K.clamp(s)) * 1000 - 80; P.sunA = s > -0.05 && s < 1.05 ? 1 : 0;
    P.lamp = 0;
    return P;
  }
  return TOD.night;
}
// the shop's shutter (1 = closed): open by day; closed at night and for good at the end
function shutterAt(t) {
  if (t < LAPSE.a) return 0;
  if (t >= LAPSE.b) return 1;
  const f = phaseAt(t) % 1;
  return 1 - K.sstep(0.28, 0.34, f) * (1 - K.sstep(0.74, 0.8, f));
}
// the shop lantern (lit at sunset, out at the end)
function lanternAt(t) {
  if (t < 46.2) return 0;
  if (t < LAPSE.a) return K.sstep(46.4, 47.6, t);
  if (t < LAPSE.b) { const f = phaseAt(t) % 1; return K.sstep(0.74, 0.78, f) * (1 - K.sstep(0.95, 0.99, f)) + (f < 0.05 ? 0 : 0); }
  return 0;
}

// ------------------------------------------------------------------ shots (cuts and dissolves) and their cameras
const look = (X, Y, z, sy, sx = 540, extra = {}) => ({ x: X, y: Y, z, hy: sy, cx: sx, ...extra });
const SHOTS = [
  // 0-1: establishing wide shot (cover), then the push-in on the lending
  { a: 0, b: 12.4, cam: (t) => look(K.keys(t, [[0, 40], [5.4, -40], [7.2, -128], [9.3, -110], [10.6, 40], [12.4, 48]], K.ease.inOutSine), GY,
    K.keys(t, [[0, 0.56], [5.4, 0.66], [7.2, 1.2], [9.3, 1.16], [10.6, 1.22], [12.4, 1.26]], K.ease.inOutSine), K.keys(t, [[0, 1730], [5.4, 1690], [7.2, 1660], [12.4, 1650]], K.ease.inOutSine)) },
  // 2: medium two-shot, master and servant
  { a: 12.4, b: 21.2, cam: (t) => look(K.lerp(-136, -142, K.prog(t, 12.4, 21.2)), GY - 0.56 * MH, K.lerp(2.12, 2.36, K.ease.inOutSine(K.prog(t, 12.4, 21.2))), 1170) },
  // 3: travelling shot through the town
  { a: 21.2, b: 27.0, fade: 0.8, cam: (t) => { const X = sX(t); return look(X + 120 + 20 * Math.sin(t * 0.7), GY, 0.96, 1660, 540, { fg: 1 }); } },
  // 4: the blue door
  { a: 27.0, b: 33.4, cam: (t) => look(K.lerp(2506, 2516, K.prog(t, 27, 33.4)), GY - 0.5 * MH, K.lerp(1.72, 1.86, K.ease.inOutSine(K.prog(t, 27, 33.4))), 1300) },
  // 5a: the poorest edge of the town, wide
  { a: 33.4, b: 35.6, fade: 0.8, cam: (t) => look(K.lerp(3990, 4070, K.prog(t, 33.4, 35.6)), GY, K.lerp(0.8, 0.86, K.prog(t, 33.4, 35.6)), 1690) },
  // 5b: medium two-shot at the hut
  { a: 35.6, b: 39.0, cam: (t) => look(K.lerp(4234, 4240, K.prog(t, 35.6, 39)), GY - 0.55 * MH, K.lerp(2.05, 2.2, K.ease.inOutSine(K.prog(t, 35.6, 39))), 1225) },
  // 5c: close shot over the servant's shoulder: the empty purse shaken out
  { a: 39.0, b: 41.4, cam: (t) => look(K.lerp(4232, 4236, K.prog(t, 39, 41.4)), GY - 0.56 * MH, K.lerp(5.1, 5.45, K.ease.inOutSine(K.prog(t, 39, 41.4))), 1000, 540, { dof: 5 }) },
  // 5d: reaction shot on the servant
  { a: 41.4, b: 42.8, cam: (t) => look(4172, GY - 0.86 * MH, K.lerp(4.7, 5.0, K.ease.inOutSine(K.prog(t, 41.4, 42.8))), 880, 430, { dof: 6 }) },
  // 5e: back to the two-shot: he overlooks the debt
  { a: 42.8, b: 46.2, cam: (t) => look(K.lerp(4236, 4244, K.prog(t, 42.8, 46.2)), GY - 0.55 * MH, K.lerp(2.1, 2.3, K.ease.inOutSine(K.prog(t, 42.8, 46.2))), 1225) },
  // 6: sunset, the servant comes home
  { a: 46.2, b: 51.4, fade: 0.9, cam: (t) => look(K.keys(t, [[46.2, 260], [48.6, 40], [51.4, 20]], K.ease.inOutSine), GY - 0.3 * MH * K.ease.inOutSine(K.prog(t, 47.5, 49.5)),
    K.keys(t, [[46.2, 0.98], [48.6, 1.35], [51.4, 1.6]], K.ease.inOutSine), K.keys(t, [[46.2, 1660], [48.6, 1500], [51.4, 1480]], K.ease.inOutSine)) },
  // 7: days pass; the quiet night; the ending text; the hadith pages
  { a: 51.4, b: 1e9, fade: 0.9, cam: (t) => look(K.keys(t, [[51.4, -30], [66.4, -10]], K.ease.inOutSine), GY, K.keys(t, [[51.4, 0.66], [56.6, 0.6], [66.4, 0.54]], K.ease.inOutSine), K.keys(t, [[51.4, 1670], [66.4, 1690]], K.ease.inOutSine)) },
];
function shotAt(t) { for (let i = SHOTS.length - 1; i >= 0; i--) if (t >= SHOTS[i].a) return i; return 0; }
function camAt(t) { const c = SHOTS[shotAt(t)].cam(t); c.hz = c.hy + (-40 - c.y) * c.z; return c; }

// ------------------------------------------------------------------ setup: walks, painted facades
function setup(k, d) {
  K = k; D = d;
  for (const e of D.sfx || []) {
    if (e.type !== 'steps' || !e.who || e.who === 'sfx') continue;
    (WALKS[e.who] = WALKS[e.who] || []).push({ a: e.start, b: e.end, x0: e.x0, dir: e.dir, V: (STEP * MH) / e.period, at: e.at ?? e.start });
  }
  for (const w of Object.values(WALKS)) w.sort((p, q) => p.at - q.at);
  [TL, TLX] = K.mk(K.W, K.H); [MSK, MSKX] = K.mk(K.W, K.H); [FZ, FZX] = K.mk(K.W, K.H); [LO, LOX] = K.mk(K.W / 2, K.H / 2);
  for (const f of FACS) SPR.push(paintFacade(f));
  // the distant town (p = 0.5): roofs, domes, a minaret, palms; sparse towards the town's edge
  let X = -2600, i = 0;
  while (X < 3400) {
    const edge = K.clamp((X - 1300) / 500), r = K.rnd(i, 3);
    let type = r < 0.5 - 0.35 * edge ? 'house' : r < 0.82 ? 'palm' : 'house2';
    if (i === 13) type = 'minaret';
    if (i === 9 || i === 22) type = 'dome';
    const w = type === 'palm' ? 60 : type === 'minaret' ? 230 : K.rr(i, 4, 140, 260);
    MID.push({ X, w, h: type === 'palm' ? K.rr(i, 5, 260, 380) : type === 'minaret' ? 150 : K.rr(i, 5, 120, 300) * (1 - 0.5 * edge), type, k: K.rr(i, 6, -0.07, 0.07), i });
    X += (type === 'palm' ? K.rr(i, 7, 50, 140) : w * K.rr(i, 8, 0.75, 1.05)) + edge * 120;
    i++;
  }
  // painted clouds: one band, three colourings (day, golden, night)
  for (const [lit, sh] of [['#fffaf2', '#c3cddd'], ['#ffdcb0', '#c08a96'], ['#334070', '#151c3c']]) {
    const [c, x] = K.mk(2400, 820);
    for (let i = 0; i < 15; i++) {
      const cx = K.rnd(i, 401) * 2400, cy = 140 + Math.pow(K.rnd(i, 402), 0.8) * 600, L = 260 + K.rnd(i, 403) * 520, T = 26 + K.rnd(i, 404) * 40 * (cy / 820 + 0.4);
      for (let k = 0; k < 60; k++) {
        const u = K.rnd(i * 97 + k, 405) - 0.5, v = K.rnd(i * 97 + k, 406), dx = u * L, bump = Math.cos(u * Math.PI) * T;
        const yy = cy - v * bump, col = K.mix(sh, lit, Math.pow(v, 0.7));
        for (const ox of [0, 2400, -2400]) K.dab(x, cx + dx + ox, yy, 50 + K.rnd(i * 97 + k, 407) * 140 * Math.cos(u * 2.6), 6 + 14 * K.rnd(i * 97 + k, 408), (K.rnd(i * 97 + k, 409) - 0.5) * 0.06, col, 0.35, i * 1000 + k, 4);
      }
    }
    CLOUD.push(c);
  }
  for (let j = 0; j < 46; j++) FARP.push({ X: -2600 + j * 150 + K.rr(j, 9, -40, 40), h: K.rr(j, 10, 70, 140), i: j });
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
  if (f.kind === 'hut' || f.kind === 'wall') {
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
  if (f.kind === 'payer') {     // a potted plant by the blue door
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
  if (rect) WINS.push({ X: f.x0 + rect[0] + rect[2] / 2, Y: BASE + rect[1] + rect[3] / 2, w: rect[2], h: rect[3], lit: K.rnd(WINS.length, 77) < 0.6, k: K.rnd(WINS.length, 78), kind });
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

// ------------------------------------------------------------------ actors
function walkState(who, t) {
  const ws = WALKS[who];
  if (!ws) return null;
  let cur = null;
  for (const w of ws) if (t >= w.at) cur = w;
  if (!cur) return { X: ws[0].x0, walking: null, dir: ws[0].dir, before: true };
  const tt = K.clamp(t, cur.a, cur.b), X = cur.x0 + cur.dir * cur.V * (tt - cur.a);
  return { X, walking: t > cur.a && t < cur.b ? { dist: (cur.V * (t - cur.a)) / MH } : null, dir: cur.dir, w: cur };
}
function sX(t) { return walkState('S', t).X; }
const P0 = (a, b) => [a, b];
const REST = [[-0.02, -0.5], [0.02, -0.49]];
const CHEST = [0.06, -0.66];
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
// fractional facing for a turn (squash through the side view): from -> to over [a, a+d]
function turn(t, a, from, to, d = 0.3) {
  if (t <= a) return from; if (t >= a + d) return to;
  const u = (t - a) / d, f = K.lerp(from, to, (1 - Math.cos(Math.PI * u)) / 2);
  return Math.sign(f || to) * Math.max(0.14, Math.abs(f));
}
// world point -> local figure coordinates (units of the body height s, +x = facing)
function toLocal(a, X, Y) { const s = MH * (a.sc || 1), f = Math.sign(a.facing) || 1; return [((X - a.X) / s) * f, (Y - a.Y) / s]; }
const breathe = (t, ph = 0) => 0.004 * Math.sin(t * 1.9 + ph);

// the merchant
function stateM(t) {
  const a = { who: 'M', X: -60, Y: GY - 12, sc: 1, facing: 1, look: LOOK.M, on: t < LAPSE.a };
  const ws = walkState('M', t); a.X = ws.X;
  let lean = 0.01, head = breathe(t), hands = [REST[0], REST[1].slice()], held = null;
  if (t < 12.4) {
    a.facing = turn(t, 5.0, 1, -1); a.facing = t >= 9.5 ? turn(t, 9.5, -1, 1) : a.facing;
    head += 0.05 * pulse(t, 1.6, 2.4, 3.2, 4.0);
    // the purse to the man in blue: from his robe (chest) to the meeting point
    const meet = [-137, GY - 0.48 * MH];
    const toChest = io(t, 6.8, 7.15), reach = io(t, 7.3, 7.85), back = io(t, 7.95, 8.45);
    const tgt = toLocal(a, meet[0] + 10, meet[1]);
    let h = mixP(REST[1], CHEST, toChest * (1 - reach));
    h = mixP(h, tgt, reach * (1 - back)); h = mixP(h, REST[1], back * (1 - io(t, 9.4, 9.6)));
    if (t >= 7.05 && t < 7.92) held = { kind: 'purse', full: 1 };
    lean += 0.06 * reach * (1 - back); head += 0.08 * pulse(t, 8.4, 8.7, 8.8, 9.1);
    // the sack for the older man: bend to the pile, lift it, hand it over
    const bend = io(t, 9.9, 10.35) * (1 - io(t, 10.45, 10.85)), lift = io(t, 10.45, 10.85), give = io(t, 10.9, 11.2), rel = io(t, 11.25, 11.6);
    if (t >= 9.8) {
      const sackP = toLocal(a, SACKS[2][0], SACKS[2][1] - 0.1 * MH), hold = [0.2, -0.56], out = toLocal(a, 108, GY - 0.52 * MH);
      let hn = mixP(REST[1], sackP, bend); hn = mixP(hn, hold, lift); hn = mixP(hn, out, give); hn = mixP(hn, REST[1], rel);
      let hf = mixP(REST[0], [sackP[0] - 0.07, sackP[1]], bend); hf = mixP(hf, [hold[0] - 0.08, hold[1] + 0.01], lift); hf = mixP(hf, [out[0] - 0.08, out[1]], give); hf = mixP(hf, REST[0], rel);
      hands = [hf, hn]; lean += 0.42 * bend + 0.05 * give * (1 - rel);
      if (t >= 10.42 && t < 11.22) held = { kind: 'sack', two: true };
    } else hands[1] = h;
  } else if (t < 21.2) {
    a.facing = turn(t, 12.4, -1, -1);
    // speaking to his servant: the open hand moves with the words; then the hand on the chest (hope)
    const talk = pulse(t, 14.5, 14.9, 17.7, 18.1), hope = io(t, 18.05, 18.5);
    const beat = Math.sin((t - 14.5) * 2 * Math.PI * 0.75) * 0.025 + Math.sin((t - 14.5) * 2 * Math.PI * 1.7) * 0.01;
    hands[1] = mixP(mixP(REST[1], [0.2, -0.6 + beat], talk), CHEST, hope);
    head += 0.03 * talk * Math.sin((t - 14.5) * 3.1) + 0.1 * hope + 0.04 * pulse(t, 12.9, 13.2, 13.5, 13.8);
    lean += 0.03 * talk + 0.03 * hope;
  } else if (t < 27.0) {
    a.facing = 1;   // he watches his servant go down the street
  } else if (t >= 46.2) {
    a.facing = 1;
    const sh = io(t, 48.85, 49.35) * (1 - io(t, 50.9, 51.3));
    const sv = stateS(t), tgt = toLocal(a, sv.X + 0.03 * MH, GY - 0.8 * MH);
    hands[1] = mixP(REST[1], tgt, sh); lean += 0.03 * sh; head += 0.1 * pulse(t, 49.4, 49.7, 50.0, 50.3);
  }
  if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.04 }), held };
  a.pose = K.standPose({ lean, hands, headTilt: head }); a.held = held;
  return a;
}
// the servant
function stateS(t) {
  const a = { who: 'S', X: -170, Y: INSIDE.Y, sc: INSIDE.sc, facing: -1, look: LOOK.S, on: t < LAPSE.a };
  const ws = walkState('S', t);
  let lean = 0.01, head = breathe(t, 1), hands = [REST[0], REST[1].slice()], held = null, bag = t >= 12.4;
  if (t < 12.4) {
    // inside the shop, arranging the jars on the shelf
    const cyc = ((t + 0.6) % 2.6) / 2.6, up = Math.sin(Math.PI * K.clamp(cyc / 0.8));
    hands[1] = mixP([0.12, -0.55], [0.26, -0.9], up); hands[0] = mixP([0.08, -0.5], [0.2, -0.82], up * 0.7);
    head -= 0.12 * up; a.facing = t > 7.6 && t < 8.8 ? turn(t, 7.6, -1, 1, 0.25) : t >= 8.8 ? turn(t, 8.8, 1, -1, 0.25) : -1;
    if (t > 7.6 && t < 9.05) { hands = [REST[0], REST[1]]; head = 0; }
  } else {
    a.X = ws.X; a.Y = GY - 8; a.sc = 1; a.facing = ws.dir;
    if (t < 21.2) {
      a.facing = 1;
      const nod1 = pulse(t, 17.9, 18.15, 18.2, 18.45), nod2 = pulse(t, 20.85, 21.0, 21.05, 21.2), ch = io(t, 20.2, 20.6);
      head += 0.16 * (nod1 + nod2) - 0.03 * pulse(t, 13.2, 13.6, 14.0, 14.4); hands[1] = mixP(REST[1], CHEST, ch); lean += 0.04 * ch;
    } else if (t >= 27.0 && t < 33.4) {
      // knocking on the blue door, receiving the purse
      const kn = pulse(t, 27.65, 27.95, 28.85, 29.15);
      const doorP = toLocal(a, PDOOR.x + 12, BASE - 128);
      const tap = [28.1, 28.42, 28.74].reduce((m, k) => Math.max(m, Math.exp(-Math.pow((t - k) / 0.07, 2))), 0);
      let h = mixP(REST[1], [doorP[0] - 0.05 + 0.05 * tap, doorP[1]], kn);
      const recv = io(t, 30.6, 31.0), tuck = io(t, 31.1, 31.45), thank = pulse(t, 31.5, 31.75, 32.1, 32.4);
      const meet = toLocal(a, 2512, GY - 0.48 * MH);
      h = mixP(h, meet, recv * (1 - tuck)); h = mixP(h, CHEST, tuck); h = mixP(h, REST[1], io(t, 31.5, 31.6) * (1 - thank)); h = mixP(h, CHEST, thank);
      hands[1] = h; head += 0.1 * thank; lean += 0.04 * thank;
      if (t >= 31.05 && t < 31.45) held = { kind: 'purse', full: 1 };
    } else if (t >= 35.6 && t < 46.2) {
      // the hut: a tap on the door post; he waits; (reaction) he lowers his head, then decides; he closes the man's hands
      const kn = pulse(t, 35.65, 35.85, 36.45, 36.7);
      const postP = toLocal(a, HDOOR.x - 6, BASE - 120);
      const tap = [35.98, 36.3].reduce((m, k) => Math.max(m, Math.exp(-Math.pow((t - k) / 0.07, 2))), 0);
      let h = mixP(REST[1], [postP[0] - 0.05 + 0.05 * tap, postP[1]], kn);
      head += 0.18 * io(t, 41.6, 42.1) * (1 - io(t, 42.25, 42.6)) - 0.04 * io(t, 37.0, 37.6) * (1 - io(t, 41.5, 41.8));
      lean += 0.02 * io(t, 41.6, 42.1) * (1 - io(t, 42.3, 42.6));
      const Bp = stateB(Math.min(t, 43.3)), bl = Bp.pose.hands[1], bhW = [Bp.X + (Math.sign(Bp.facing) || 1) * bl[0] * MH * Bp.sc, Bp.Y + bl[1] * MH * Bp.sc];
      const close = io(t, 43.25, 43.75), down = io(t, 43.75, 44.1), shoulder = io(t, 44.15, 44.6), off = io(t, 45.35, 45.7), thank = io(t, 45.75, 46.05);
      if (t >= 43.2) {
        const bh = toLocal(a, bhW[0], bhW[1]);
        const sh = toLocal(a, stateB(t).X + 0.02 * MH, GY - 0.8 * MH);
        h = mixP(REST[1], [bh[0] - 0.02, bh[1] - 0.02], close); h = mixP(h, [bh[0] - 0.04, bh[1] + 0.06], down);
        h = mixP(h, sh, shoulder); h = mixP(h, REST[1], off); h = mixP(h, CHEST, thank);
        const hf = mixP(REST[0], [bh[0] - 0.08, bh[1] + 0.02], close * (1 - io(t, 43.9, 44.3)));
        hands[0] = hf; lean += 0.05 * close * (1 - off) + 0.04 * thank; head += 0.06 * close * (1 - off) + 0.1 * thank;
      }
      hands[1] = h;
    } else if (t >= 46.2) {
      a.facing = ws.walking ? -1 : -1;
      head += 0.12 * io(t, 48.9, 49.3) * (1 - io(t, 50.8, 51.2));
    }
  }
  a.bag = bag;
  if (ws && ws.walking && t >= 12.4) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.06 }), held };
  a.pose = K.standPose({ lean, hands, headTilt: head }); a.held = held;
  return a;
}
// the man in blue (pays his debt)
function stateA(t) {
  const a = { who: 'A', X: -215, Y: GY, sc: 1, facing: 1, look: LOOK.A, on: (t < 12.4) || (t >= 29.25 && t < 33.4) };
  const ws = walkState('A', t);
  let lean = 0.01, head = breathe(t, 2), hands = [REST[0], REST[1].slice()], held = null;
  if (t < 27) {
    a.X = ws.X; a.facing = t >= 9.0 ? turn(t, 9.0, 1, -1, 0.25) : 1;
    if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.05 }), held: t > 9 ? null : null };
    const recv = io(t, 7.45, 7.9), toC = io(t, 7.95, 8.35), thank = pulse(t, 8.35, 8.6, 8.85, 9.05);
    const meet = toLocal(a, -137 - 10, GY - 0.48 * MH);
    let h = mixP(REST[1], meet, recv); h = mixP(h, CHEST, toC); hands[1] = h;
    lean += 0.06 * thank + 0.03 * recv * (1 - toC); head += 0.12 * thank;
    if (t >= 7.9 && t < 9.05) held = { kind: 'purse', full: 1, at: 'near' };
  } else {
    // at his blue door: steps out, pays, steps back to his door
    a.X = 2574; a.facing = -1;
    const out = io(t, 29.45, 30.1), back = io(t, 32.1, 32.6);
    const u = out * (1 - back);
    a.Y = K.lerp(DOORLANE.Y, GY - 2, u); a.sc = K.lerp(DOORLANE.sc, 1, u); a.X = K.lerp(2574, 2582, u);
    a.dim = 1 - u;
    if ((t > 29.45 && t < 30.1) || (t > 32.1 && t < 32.6)) {
      const dist = (t < 31 ? (t - 29.45) : (32.6 - t)) * 1.15;
      return { ...a, pose: K.walkPose(dist, { lean: 0.04 }), held: null };
    }
    const get = io(t, 30.1, 30.35), give = io(t, 30.4, 30.95), rel = io(t, 31.05, 31.4), thank = pulse(t, 31.5, 31.75, 32.0, 32.3);
    const meet = toLocal(a, 2518, GY - 0.48 * MH);
    let h = mixP(REST[1], CHEST, get); h = mixP(h, meet, give); h = mixP(h, REST[1], rel); h = mixP(h, CHEST, thank);
    hands[1] = h; lean += 0.05 * thank + 0.04 * give * (1 - rel); head += 0.1 * thank;
    if (t >= 30.25 && t < 31.05) held = { kind: 'purse', full: 1 };
  }
  a.pose = K.standPose({ lean, hands, headTilt: head }); a.held = held;
  return a;
}
// the older man in grey-brown (the insolvent one)
function stateB(t) {
  const a = { who: 'B', X: 150, Y: GY + 4, sc: 1, facing: -1, look: LOOK.B, on: (t < 12.6) || (t >= 36.75 && t < 46.2) };
  const ws = walkState('B', t);
  let lean = 0.06, head = breathe(t, 3), hands = [REST[0], REST[1].slice()], held = null;
  if (t < 27) {
    a.X = ws.X; a.facing = t >= 11.6 ? turn(t, 11.6, -1, 1, 0.3) : -1;
    const take = io(t, 10.95, 11.25);
    const carry = [[0.12, -0.56], [0.2, -0.55]];
    if (t >= 10.9) { const tgt = toLocal(a, 108 + 8, GY - 0.52 * MH); hands = [mixP(REST[0], [tgt[0] + 0.0, tgt[1] + 0.01], take), mixP(REST[1], [tgt[0] + 0.08, tgt[1]], take)]; if (t > 11.3) hands = carry; }
    if (t >= 11.22) held = { kind: 'sack', two: true };
    head += 0.12 * pulse(t, 11.3, 11.45, 11.5, 11.65);
    if (ws.walking) { const p = K.walkPose(ws.walking.dist, { lean: 0.08 }); if (t > 11.3) p.hands = carry; return { ...a, pose: p, held }; }
  } else {
    a.X = 4318; a.facing = -1;
    const out = io(t, 36.95, 37.75);
    a.Y = K.lerp(DOORLANE.Y, GY - 2, out); a.sc = K.lerp(DOORLANE.sc, 1, out); a.X = K.lerp(4318, 4300, out); a.dim = 1 - out;
    if (t > 36.95 && t < 37.75) return { ...a, pose: K.walkPose((t - 36.95) * 0.9, { lean: 0.12 }), held: null };
    // ashamed: head down; he shows an empty purse, upside down, shaking it; nothing falls but dust
    const down = io(t, 37.8, 38.3), relief = io(t, 44.0, 44.9);
    lean = K.lerp(0.12 + 0.05 * down, 0.02, relief); head += K.lerp(0.26 * down, -0.05, relief);
    const show = io(t, 38.3, 38.75) * (1 - io(t, 43.35, 43.85));
    const shake = Math.sin(t * 2 * Math.PI * 2.6) * 0.016 * pulse(t, 38.8, 39.1, 40.9, 41.3);
    const hp = [0.22, -0.6 + shake], hf = [0.2, -0.5];
    let hn = mixP(REST[1], hp, show), hfar = mixP(REST[0], hf, show);
    // his hands lowered by the servant's hands, then his hand on his chest
    const lowered = io(t, 43.35, 43.85) * (1 - io(t, 44.6, 45.0));
    hn = mixP(hn, [0.12, -0.47], lowered); hfar = mixP(hfar, [0.08, -0.46], lowered);
    hn = mixP(hn, CHEST, io(t, 44.95, 45.45));
    hands = [hfar, hn];
    if (t >= 38.5 && t < 45.2) held = { kind: 'purse', full: 0, flip: show > 0.5 };
  }
  a.pose = K.standPose({ lean, hands, headTilt: head }); a.held = held;
  return a;
}
function passerState(p, t) {
  const sc = BACK.sc, X = p.x0 + p.dir * p.v * (t - p.t0);
  return { X, Y: BACK.Y, sc, facing: p.dir, look: PASS_LOOKS[p.look], pose: K.walkPose((p.v * Math.max(0, t - p.t0)) / (MH * sc), { lean: 0.04 }), passer: true };
}

// ------------------------------------------------------------------ drawing helpers
function S(cam, X, Y, p = 1) { return K.proj(cam, X, Y, p); }
function drawActor(ctx, cam, a, P) {
  const [sx, sy, z] = S(cam, a.X, a.Y), s = MH * z * (a.sc || 1);
  if (sx < -s || sx > K.W + s || sy - s > K.H + 50 || sy < -50) return;
  const light = { dir: P.dir, rim: P.rim, rimA: P.rimA * (1 - 0.6 * (a.dim || 0)), key: '#fff1da', keyA: 0.14 * (1 - (a.dim || 0)), amb: '#2a1c14', ambA: 0.32 * (a.dim || 0) + (a.passer ? 0.1 : 0), tex: 0.12 };
  castShadow(ctx, sx, sy, s, P, a);
  K.figure(ctx, sx, sy, s, a.facing, a.pose, a.look, light, { shadowA: 0.42 });
  a.screen = { sx, sy, s, z };
  if (a.pose._hands) a.handsW = a.pose._hands.map((h) => [a.X + h[0] * MH * (a.sc || 1) * (Math.sign(a.facing) || 1), a.Y + h[1] * MH * (a.sc || 1)]);
  if (a.bag) satchel(ctx, a);
  if (a.held) drawHeld(ctx, a);
}
// the servant's collecting bag: a strap from his near shoulder, the bag at his back hip
function satchel(ctx, a) {
  const { sx, sy, s } = a.screen, f = a.facing, P = a.pose, lean = P.lean || 0, hipY = P.hip ? P.hip[1] : -0.5;
  const L = (lx, ly) => { const c = Math.cos(lean), sn = Math.sin(lean), dx = lx, dy = ly - hipY; return [sx + f * (dx * c - dy * sn) * s, sy + (hipY + dx * sn + dy * c) * s]; };
  const sh = L(0.035, -0.81), bg = L(-0.075, -0.44);
  ctx.save();
  ctx.strokeStyle = '#5a3c22'; ctx.lineWidth = Math.max(1.5, 0.014 * s); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(sh[0], sh[1]); ctx.quadraticCurveTo(L(0.04, -0.62)[0], L(0.04, -0.62)[1], bg[0], bg[1] - 0.04 * s); ctx.stroke();
  ctx.translate(bg[0], bg[1]); ctx.rotate(f * (lean * 0.6 + (P.sway || 0) * 0.04));
  const bw = 0.11 * s, bh = 0.1 * s;
  ctx.fillStyle = '#7a5636'; ctx.beginPath(); ctx.roundRect(-bw / 2, -bh / 2, bw, bh, 0.025 * s); ctx.fill();
  ctx.fillStyle = '#5e4028'; ctx.beginPath(); ctx.roundRect(-bw / 2, -bh / 2, bw, bh * 0.45, [0.025 * s, 0.025 * s, 0.01 * s, 0.01 * s]); ctx.fill();
  ctx.fillStyle = '#c9a466'; ctx.beginPath(); ctx.arc(0, -bh * 0.05, 0.008 * s, 0, K.TAU); ctx.fill();
  ctx.restore();
}
function castShadow(ctx, sx, sy, s, P, a) {
  const L = P.shadowL;
  if (L <= 0.05) return;
  ctx.save(); ctx.globalAlpha = 0.2 * Math.min(1, L) * (1 - 0.7 * (a.dim || 0));
  ctx.translate(sx, sy); ctx.transform(1, 0, P.dir * L * 0.9, 0.12, 0, 0);
  ctx.drawImage(K.glowSprite('#1a0e06'), -s * 0.16, -s * 1.0, s * 0.32, s * 1.0);
  ctx.restore();
}
function drawHeld(ctx, a) {
  const { sx, sy, s } = a.screen, f = a.facing, H = a.pose._hands;
  const pt = (h) => [sx + f * h[0] * s, sy + h[1] * s];
  const hn = pt(H[1]), hf = pt(H[0]);
  if (a.held.kind === 'purse') {
    const px = hn[0] + f * 0.012 * s, py = hn[1] + 0.045 * s;
    purse(ctx, px, py, s, a.held.full, a.held.flip);
    // shaken out upside down: only a little dust falls from its mouth
    if (a.held.flip) K.emit(CUR_T, { rate: 14, life: 1.1, t0: 38.9, t1: 41.0, seed: 97 }, (i, age, u, r) => {
      const dx = px + (r(0) - 0.5) * 0.04 * s + age * 0.02 * s * (r(2) - 0.3), dy = py + 0.05 * s + age * age * 0.35 * s;
      ctx.save(); ctx.globalAlpha = 0.55 * (1 - u); ctx.fillStyle = '#e6d4b0';
      ctx.beginPath(); ctx.arc(dx, dy, Math.max(1, 0.0035 * s * (0.6 + r(1))), 0, K.TAU); ctx.fill(); ctx.restore();
      if (r(3) < 0.25) K.puff(ctx, dx, dy, 0.03 * s * (0.5 + u), '#e0cba4', 0.18 * (1 - u), i, r(4) * 6);
    });
  }
  else if (a.held.kind === 'sack') sack(ctx, (hn[0] + hf[0]) / 2 + f * 0.04 * s, (hn[1] + hf[1]) / 2 - 0.02 * s, s);
}
function purse(ctx, x, y, s, full = 1, flip = false) {
  const r = 0.042 * s;
  ctx.save(); ctx.translate(x, y); if (flip) ctx.rotate(Math.PI);
  ctx.fillStyle = '#b07a44'; ctx.strokeStyle = '#4a2c16'; ctx.lineWidth = Math.max(1, r * 0.08);
  ctx.beginPath();
  if (full > 0.5) { ctx.ellipse(0, r * 0.25, r, r * 0.95, 0, 0, K.TAU); }
  else { ctx.moveTo(-r * 0.55, -r * 0.6); ctx.quadraticCurveTo(-r * 0.9, r * 0.6, -r * 0.3, r * 1.15); ctx.lineTo(r * 0.35, r * 1.1); ctx.quadraticCurveTo(r * 0.8, r * 0.5, r * 0.5, -r * 0.6); ctx.closePath(); }
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#7a4c26'; ctx.beginPath(); ctx.ellipse(0, -r * 0.72, r * 0.5, r * 0.2, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = '#c9a060'; ctx.lineWidth = Math.max(1, r * 0.12); ctx.beginPath(); ctx.moveTo(-r * 0.5, -r * 0.55); ctx.quadraticCurveTo(0, -r * 0.35, r * 0.5, -r * 0.55); ctx.stroke();
  if (full <= 0.5) { ctx.strokeStyle = K.rgba('#000000', 0.25); ctx.beginPath(); ctx.moveTo(-r * 0.2, -r * 0.3); ctx.lineTo(-r * 0.1, r * 0.9); ctx.stroke(); }
  else { ctx.fillStyle = K.rgba('#ffffff', 0.14); ctx.beginPath(); ctx.ellipse(-r * 0.35, 0, r * 0.25, r * 0.4, -0.4, 0, K.TAU); ctx.fill(); }
  ctx.restore();
}
function sack(ctx, x, y, s, sc = 1) {
  const w = 0.13 * s * sc, h = 0.17 * s * sc;
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = '#c4a272';
  ctx.beginPath(); ctx.moveTo(-w, h * 0.5); ctx.quadraticCurveTo(-w * 1.2, -h * 0.3, -w * 0.35, -h * 0.55); ctx.lineTo(w * 0.35, -h * 0.55); ctx.quadraticCurveTo(w * 1.2, -h * 0.3, w, h * 0.5); ctx.quadraticCurveTo(0, h * 0.68, -w, h * 0.5); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#a8865a'; ctx.beginPath(); ctx.moveTo(-w * 0.3, -h * 0.55); ctx.lineTo(-w * 0.18, -h * 0.85); ctx.lineTo(w * 0.18, -h * 0.85); ctx.lineTo(w * 0.3, -h * 0.55); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#6e5232'; ctx.lineWidth = Math.max(1, s * 0.006); ctx.beginPath(); ctx.moveTo(-w * 0.32, -h * 0.56); ctx.lineTo(w * 0.32, -h * 0.56); ctx.stroke();
  ctx.strokeStyle = K.rgba('#000000', 0.12); ctx.beginPath(); ctx.moveTo(-w * 0.5, 0); ctx.quadraticCurveTo(0, h * 0.15, w * 0.5, -h * 0.05); ctx.stroke();
  ctx.restore();
}

// ------------------------------------------------------------------ sky, distance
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
function ground(x, cam, t, P) {
  const yb = S(cam, 0, BASE)[1];
  const g = x.createLinearGradient(0, yb, 0, K.H);
  g.addColorStop(0, K.shade(P.ground, 0.04)); g.addColorStop(0.35, P.ground); g.addColorStop(1, P.groundD);
  x.fillStyle = g; x.fillRect(0, yb - 2, K.W, K.H - yb + 2);
  const z = cam.z, Xa = cam.x - cam.cx / z - 100, Xb = cam.x + (K.W - cam.cx) / z + 100;
  // the dry, cracked ground at the edge of the town
  const dry = (X) => K.clamp((X - 3500) / 300);
  if (Xb > 3500) {
    x.strokeStyle = K.rgba('#5a3e26', 0.35); x.lineWidth = Math.max(1, 1.6 * z);
    for (let i = Math.floor(Math.max(Xa, 3500) / 60); i < Xb / 60; i++) {
      const X0 = i * 60 + K.rr(i, 51, 0, 40), Y0 = BASE + 40 + K.rr(i, 52, 0, 420);
      if (dry(X0) <= 0) continue;
      let [px, py] = S(cam, X0, Y0); x.beginPath(); x.moveTo(px, py);
      for (let k = 0; k < 4; k++) { const [qx, qy] = S(cam, X0 + (k + 1) * 18 + K.rr(i * 5 + k, 53, -6, 6), Y0 + K.rr(i * 5 + k, 54, -10, 10)); x.lineTo(qx, qy); }
      x.stroke();
    }
  }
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
function facades(x, cam) {
  x.imageSmoothingQuality = 'high';
  for (const s of SPR) {
    const [sx, sy, z] = S(cam, s.X0, s.Y0);
    const w = s.w * z, h = s.h * z;
    if (sx > K.W || sx + w < 0) continue;
    x.drawImage(s.c, sx, sy, w, h);
  }
}
// gap scenery between the town's last houses and the hut: a dead tree, thorn bushes, the broken pot and a worn mat
function edgeProps(x, cam, t, P) {
  const z = cam.z;
  // dead tree
  {
    const [tx, ty] = S(cam, 3960, BASE + 6), h = 330 * z;
    if (tx > -300 && tx < K.W + 300) {
      x.strokeStyle = '#5a4030'; x.lineCap = 'round';
      const br = (x0, y0, a, L, w, d) => {
        if (d > 4 || L < 8) return;
        const sw = Math.sin(t * 0.9 + d) * 0.02 * d, x1 = x0 + Math.cos(a + sw) * L, y1 = y0 + Math.sin(a + sw) * L;
        x.lineWidth = w; x.beginPath(); x.moveTo(x0, y0); x.lineTo(x1, y1); x.stroke();
        br(x1, y1, a - 0.45 - 0.2 * K.rnd(d, 61), L * 0.68, w * 0.62, d + 1); br(x1, y1, a + 0.5 + 0.2 * K.rnd(d, 62), L * 0.62, w * 0.6, d + 1);
      };
      br(tx, ty, -Math.PI / 2 - 0.1, h * 0.42, 16 * z, 0);
    }
  }
  // thorn bushes
  for (const [X, Y] of [[3820, BASE + 30], [4560, BASE + 20], [4660, BASE + 60]]) {
    const [bx, by] = S(cam, X, Y); if (bx < -100 || bx > K.W + 100) continue;
    x.strokeStyle = '#6e5636'; x.lineWidth = 2.2 * z;
    for (let k = 0; k < 14; k++) { const a = -Math.PI + (k / 13) * Math.PI, L = (30 + 20 * K.rnd(k, 63)) * z; x.beginPath(); x.moveTo(bx, by); x.lineTo(bx + Math.cos(a) * L, by + Math.sin(a) * L * 0.8 + Math.sin(t * 1.3 + k) * 1.5 * z); x.stroke(); }
  }
  // the worn mat by the hut and the broken, empty pot lying on its side
  {
    const [mx, my] = S(cam, HDOOR.x - 50, BASE + 14);
    if (mx > -400 && mx < K.W + 400) {
      x.fillStyle = '#9a8058'; x.beginPath(); x.ellipse(mx + 40 * z, my, 70 * z, 10 * z, 0, 0, K.TAU); x.fill();
      x.strokeStyle = K.rgba('#5a4a30', 0.5); x.lineWidth = 1.5 * z; for (let k = -3; k <= 3; k++) { x.beginPath(); x.moveTo(mx + 40 * z + k * 18 * z, my - 8 * z); x.lineTo(mx + 40 * z + k * 18 * z, my + 8 * z); x.stroke(); }
      const [px, py] = S(cam, HDOOR.x + HDOOR.w + 70, BASE + 44), r = 26 * z;
      x.save(); x.translate(px, py - r * 0.9); x.rotate(-1.35);
      x.fillStyle = '#a2603a'; x.beginPath(); x.ellipse(0, 0, r, r * 0.9, 0, 0, K.TAU); x.fill();
      x.fillRect(-r * 0.35, -r * 1.25, r * 0.7, r * 0.45);
      x.fillStyle = '#2a1810'; x.beginPath(); x.ellipse(0, -r * 1.25, r * 0.35, r * 0.13, 0, 0, K.TAU); x.fill();
      x.fillStyle = K.rgba('#ffffff', 0.12); x.beginPath(); x.ellipse(-r * 0.3, -r * 0.1, r * 0.25, r * 0.5, 0.3, 0, K.TAU); x.fill();
      x.restore();
      x.fillStyle = '#a2603a'; x.beginPath(); x.moveTo(px + 40 * z, py); x.lineTo(px + 58 * z, py - 10 * z); x.lineTo(px + 70 * z, py - 2 * z); x.closePath(); x.fill();
    }
  }
}
// a well in the street (travelling shot)
function well(x, cam, t) {
  const [wx, wy, z] = S(cam, 1720, BASE + 40); if (wx < -200 || wx > K.W + 200) return;
  x.fillStyle = '#a88a66'; x.beginPath(); x.roundRect(wx - 70 * z, wy - 56 * z, 140 * z, 58 * z, 10 * z); x.fill();
  x.fillStyle = K.rgba('#000000', 0.18); x.fillRect(wx - 70 * z, wy - 14 * z, 140 * z, 14 * z);
  x.fillStyle = '#c4a47e'; x.beginPath(); x.roundRect(wx - 76 * z, wy - 64 * z, 152 * z, 14 * z, 6 * z); x.fill();
  x.strokeStyle = '#6a4a30'; x.lineWidth = 7 * z; x.lineCap = 'round';
  x.beginPath(); x.moveTo(wx - 58 * z, wy - 60 * z); x.lineTo(wx - 58 * z, wy - 170 * z); x.lineTo(wx + 58 * z, wy - 170 * z); x.lineTo(wx + 58 * z, wy - 60 * z); x.stroke();
  x.lineWidth = 1.6 * z; x.strokeStyle = '#4a3420'; const sw = Math.sin(t * 1.3) * 3 * z;
  x.beginPath(); x.moveTo(wx, wy - 170 * z); x.lineTo(wx + sw, wy - 100 * z); x.stroke();
  x.fillStyle = '#6e4a2c'; x.fillRect(wx - 12 * z + sw, wy - 100 * z, 24 * z, 20 * z);
}
// the shop's awning (sways), its sack pile, the jars, the lantern bracket, and the shutter at night
function shopProps(x, cam, t, P) {
  const z = cam.z, o0 = SHOP_OPEN[0] - 22, o1 = SHOP_OPEN[1] + 22, top = BASE - SHOP.openH - 22;
  const [ax0, ay0] = S(cam, o0, top), [ax1] = S(cam, o1, top);
  if (ax1 < -50 || ax0 > K.W + 50) return;
  // shutter (closed at night)
  const sh = shutterAt(t);
  if (sh > 0.001) {
    const [sx0, sy0] = S(cam, SHOP_OPEN[0], BASE - SHOP.openH), [sx1, sy1] = S(cam, SHOP_OPEN[1], BASE);
    const hh = (sy1 - sy0) * sh;
    x.fillStyle = '#7a5434'; x.fillRect(sx0, sy0, sx1 - sx0, hh);
    x.strokeStyle = K.rgba('#2a1a10', 0.5); x.lineWidth = 2 * z;
    for (let u = sx0 + 26 * z; u < sx1; u += 26 * z) { x.beginPath(); x.moveTo(u, sy0); x.lineTo(u, sy0 + hh); x.stroke(); }
    x.fillStyle = '#4a3020'; for (const yy of [0.25, 0.7]) if (yy < sh) x.fillRect(sx0, sy0 + (sy1 - sy0) * yy, sx1 - sx0, 7 * z);
  }
  // awning: striped cloth with a scalloped hem, swaying a little in the breeze
  const drop = 54 * z, sw = Math.sin(t * 1.4) * 3 * z, stripes = 14, ww = (ax1 - ax0) / stripes;
  for (let k = 0; k < stripes; k++) {
    const xa = ax0 + k * ww, xb = xa + ww;
    x.fillStyle = k % 2 ? '#efe4cc' : '#a8382e';
    x.beginPath(); x.moveTo(xa, ay0); x.lineTo(xb, ay0); x.lineTo(xb + sw, ay0 + drop); x.quadraticCurveTo((xa + xb) / 2 + sw, ay0 + drop + 16 * z, xa + sw, ay0 + drop); x.closePath(); x.fill();
  }
  const ag = x.createLinearGradient(0, ay0, 0, ay0 + drop); ag.addColorStop(0, K.rgba('#000000', 0.25)); ag.addColorStop(1, K.rgba('#000000', 0));
  x.fillStyle = ag; x.fillRect(ax0, ay0, ax1 - ax0, drop);
  x.fillStyle = '#5a3a22'; x.fillRect(ax0 - 4 * z, ay0 - 8 * z, ax1 - ax0 + 8 * z, 10 * z);
  // awning shadow on the wall
  const [, wy] = S(cam, 0, BASE - SHOP.openH + 40);
  x.fillStyle = K.rgba('#2a1608', 0.14); x.fillRect(ax0, ay0 + drop, ax1 - ax0, Math.max(0, wy - ay0 - drop) * 0.5);
  // jars by the door
  for (let j = 0; j < 3; j++) {
    const [jx, jy] = S(cam, -410 + j * 36, BASE + 22 + (j % 2) * 8), r = (22 + 6 * (j % 2)) * z;
    x.fillStyle = ['#b06a40', '#c2864e', '#9a5a36'][j]; x.beginPath(); x.ellipse(jx, jy - r, r * 0.8, r, 0, 0, K.TAU); x.fill();
    x.fillRect(jx - r * 0.3, jy - r * 2.2, r * 0.6, r * 0.5);
    x.fillStyle = K.rgba('#ffffff', 0.12); x.beginPath(); x.ellipse(jx - r * 0.3, jy - r * 1.1, r * 0.2, r * 0.45, 0, 0, K.TAU); x.fill();
  }
  // the lantern bracket and lantern body (its light is added after the grade)
  const [lx, ly] = S(cam, LANTERN.X, LANTERN.Y);
  x.strokeStyle = '#3a2a1c'; x.lineWidth = 4 * z; x.beginPath(); x.moveTo(lx - 30 * z, ly - 30 * z); x.lineTo(lx, ly - 30 * z); x.lineTo(lx, ly - 18 * z); x.stroke();
  x.fillStyle = '#6a4a22'; x.beginPath(); x.moveTo(lx - 12 * z, ly - 18 * z); x.lineTo(lx + 12 * z, ly - 18 * z); x.lineTo(lx + 9 * z, ly + 16 * z); x.lineTo(lx - 9 * z, ly + 16 * z); x.closePath(); x.fill();
  x.fillStyle = K.mix('#4a3a2a', '#ffd890', lanternAt(t)); x.fillRect(lx - 7 * z, ly - 12 * z, 14 * z, 24 * z);
}
function sackPile(x, cam, t) {
  const taken = t >= 10.42 && t < LAPSE.a ? 1 : 0;
  for (let i = 0; i < SACKS.length; i++) {
    if (i === 2 && taken) continue;
    const [sx, sy, z] = S(cam, SACKS[i][0], SACKS[i][1]);
    if (sx < -100 || sx > K.W + 100) continue;
    sack(x, sx, sy - 0.08 * MH * z, MH * z, 1.0);
  }
}
// the blue door (opens inward: the leaf narrows towards its hinge) and the hut's cloth curtain
function payerDoor(x, cam, t) {
  const [dx0, dy0, z] = S(cam, PDOOR.x, BASE - PDOOR.h), [dx1, dy1] = S(cam, PDOOR.x + PDOOR.w, BASE);
  if (dx1 < -50 || dx0 > K.W + 50) return;
  const open = io(t, 29.0, 29.6) * (1 - io(t, 32.25, 32.9)) * (t >= 27 && t < 34 ? 1 : 0);
  const w = (dx1 - dx0) * (1 - 0.82 * open), r = (dx1 - dx0) / 2;
  x.save(); x.beginPath(); x.moveTo(dx0, dy1); x.lineTo(dx0, dy0 + r); x.arc(dx0 + r, dy0 + r, r, Math.PI, 0); x.lineTo(dx1, dy1); x.closePath(); x.clip();
  if (open > 0.01) { const g = x.createRadialGradient(dx0 + r, dy1 - r, 10, dx0 + r, dy1 - r, r * 3); g.addColorStop(0, '#6a4428'); g.addColorStop(1, '#22150d'); x.fillStyle = g; x.fillRect(dx0, dy0, dx1 - dx0, dy1 - dy0); }
  x.fillStyle = '#2f6194'; x.fillRect(dx0, dy0, w, dy1 - dy0);
  x.fillStyle = K.rgba('#000000', 0.12 + 0.3 * open); x.fillRect(dx0, dy0, w, dy1 - dy0);
  x.strokeStyle = K.rgba('#14304e', 0.6); x.lineWidth = 2 * z;
  for (let k = 1; k < 4; k++) { const u = dx0 + (w * k) / 4; x.beginPath(); x.moveTo(u, dy0); x.lineTo(u, dy1); x.stroke(); }
  x.fillStyle = '#d8c08a'; for (const yy of [0.3, 0.55, 0.8]) for (let k = 0; k < 4; k++) { x.beginPath(); x.arc(dx0 + w * (0.15 + k * 0.23), dy0 + (dy1 - dy0) * yy, 2.2 * z, 0, K.TAU); x.fill(); }
  x.fillStyle = '#c9a868'; x.beginPath(); x.arc(dx0 + w * 0.82, dy0 + (dy1 - dy0) * 0.52, 5 * z, 0, K.TAU); x.fill();
  x.restore();
}
function hutCurtain(x, cam, t) {
  const [dx0, dy0, z] = S(cam, HDOOR.x + 4, BASE - HDOOR.h + 8), [dx1, dy1] = S(cam, HDOOR.x + HDOOR.w - 4, BASE);
  if (dx1 < -50 || dx0 > K.W + 50) return;
  // pulled aside by the man coming out, then hanging loose again; the wind moves it
  const aside = io(t, 36.55, 37.0) * (1 - io(t, 37.8, 38.6)) * (t > 30 && t < 47 ? 1 : 0);
  const wind = Math.sin(t * 2.3) * 0.5 + Math.sin(t * 3.7 + 1) * 0.3;
  const w = dx1 - dx0, h = dy1 - dy0, right = dx1 - (w * 0.82) * aside;
  const cg = x.createLinearGradient(dx0, 0, dx1, 0); cg.addColorStop(0, '#5f6b84'); cg.addColorStop(0.5, '#76809a'); cg.addColorStop(1, '#58627a');
  x.fillStyle = cg;
  x.beginPath(); x.moveTo(dx0, dy0);
  x.lineTo(right, dy0);
  x.quadraticCurveTo(right + (6 + 4 * wind) * z - 20 * aside * z, dy0 + h * 0.5, right + (10 + 8 * wind) * z * (1 - aside), dy1 - 4 * z);
  x.lineTo(dx0 + 6 * z * wind, dy1 - 2 * z); x.closePath(); x.fill();
  x.strokeStyle = K.rgba('#2a2a3a', 0.35); x.lineWidth = 3 * z;
  for (let k = 1; k < 5; k++) { const u = dx0 + (right - dx0) * (k / 5); x.beginPath(); x.moveTo(u, dy0 + 4 * z); x.quadraticCurveTo(u + 4 * z * wind, dy0 + h * 0.5, u + (6 + 6 * wind) * z * (k / 5), dy1 - 6 * z); x.stroke(); }
  x.fillStyle = K.rgba('#d8c8a8', 0.55); for (const v of [0.18, 0.24, 0.7]) x.fillRect(dx0, dy0 + h * v, (right - dx0), 5 * z);
  x.fillStyle = '#a07a52'; x.fillRect(dx0 + (right - dx0) * 0.3, dy0 + h * 0.45, 22 * z, 26 * z);   // a mended patch
  x.fillStyle = '#4a3020'; x.fillRect(dx0 - 8 * z, dy0 - 6 * z, dx1 - dx0 + 16 * z, 7 * z);
}
// foreground silhouettes passing close to the camera (travelling shots): palm trunks, a post, a big jar
const FG = [[-420, 'jar'], [380, 'palm'], [1080, 'jar'], [1500, 'palm'], [2240, 'jar']];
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
function renderShot(ctx, t, cam) {
  const P = tod(t); CUR_T = t;
  sky(ctx, t, P, cam);
  const q = cam.dof ? (cam.dof >= 5 ? 0.2 : 0.25) : 0;
  if (q) soft(ctx, q, (c) => { far(c, cam, P); midTown(c, cam, t, P); });
  else { far(ctx, cam, P); midTown(ctx, cam, t, P); }
  // the town layer
  const x = TLX;
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, K.W, K.H);
  const street = (c) => { ground(c, cam, t, P); facades(c, cam); payerDoor(c, cam, t); hutCurtain(c, cam, t); shopProps(c, cam, t, P); edgeProps(c, cam, t, P); well(c, cam, t); };
  if (q) soft(x, q, street); else street(x);
  // people, back to front (in the close shots the one out of focus is soft)
  const actors = [];
  if (PASS_ON(t)) for (const p of PASSERS) actors.push(passerState(p, t));
  for (const f of [stateM, stateS, stateA, stateB]) { const a = f(t); if (a.on) actors.push(a); }
  actors.push({ sackPile: true, Y: BASE + 25 });
  actors.sort((p, q2) => p.Y - q2.Y);
  for (const a of actors) {
    if (a.sackPile) { sackPile(x, cam, t); continue; }
    if (q && a.who && a.who !== (t < 41.4 ? 'B' : 'S')) { soft(x, Math.min(0.5, q * 2), (c) => drawActor(c, cam, a, P)); continue; }
    drawActor(x, cam, a, P);
  }
  dust(x, cam, t, P);
  foreground(x, cam, t, P);
  gradeLayer(K.mix('#ffffff', P.grade, 1));
  ctx.drawImage(TL, 0, 0);
  lights(ctx, cam, t, P);
}
function dust(x, cam, t, P) {
  if (P.dust <= 0.02) return;
  K.motes(x, t, { n: 46, y0: 300, y1: 1800, col: '#fff0d0', a: 0.35 * P.dust, r: [1.2, 3.2], rise: 6, seed: 23, sway: 60 });
  if (t > 33.4 && t < 46.2) {   // the afternoon wind lifts thin dust along the ground
    K.emit(t, { rate: 3, life: 3.2, seed: 71 }, (i, age, u, r) => {
      const [px, py] = S(cam, 3800 + r(0) * 700 + age * 90, BASE + 60 + r(1) * 260);
      K.puff(x, px, py - age * 20, (50 + 120 * u) * cam.z, '#e8c89a', 0.12 * Math.sin(Math.PI * u), i, r(2) * 6);
    });
  }
}
function lights(ctx, cam, t, P) {
  // the shop lantern
  const la = lanternAt(t);
  if (la > 0.01) {
    const [lx, ly, z] = S(cam, LANTERN.X, LANTERN.Y), fl = 0.9 + 0.06 * Math.sin(t * 9) + 0.04 * Math.sin(t * 15 + 1);
    K.glow(ctx, lx, ly, 360 * z, '#ffb45a', 0.35 * la * fl);
    K.glow(ctx, lx, ly, 70 * z, '#fff0c0', 0.8 * la * fl);
  }
  // lit windows at night
  if (P.win > 0.02) {
    for (const w of WINS) {
      if (!w.lit) continue;
      const [wx, wy, z] = S(cam, w.X, w.Y); if (wx < -100 || wx > K.W + 100) continue;
      const fl = 0.85 + 0.15 * Math.sin(t * (2 + 3 * w.k) + w.k * 9), on = P.win * K.sstep(w.k * 0.6, w.k * 0.6 + 0.3, P.win + 0.25);
      ctx.save(); ctx.globalAlpha = 0.75 * on * fl; ctx.fillStyle = '#ffc878'; ctx.fillRect(wx - (w.w / 2) * z * 0.8, wy - (w.h / 2) * z * 0.8, w.w * z * 0.8, w.h * z * 0.8); ctx.restore();
      K.glow(ctx, wx, wy, 90 * z, '#ffb25a', 0.4 * on * fl);
    }
  }
  // warm air towards the sun (morning / afternoon / sunset)
  if (P.sunA > 0.05 && P.gold > 0.05) K.glow(ctx, P.sunX * K.W, cam.hz - P.sunY * 0.6, 900, '#ffcf96', 0.16 * P.gold * P.sunA, 'lighter', 0.8);
}

// ------------------------------------------------------------------ draw (cuts + dissolves)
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

// ------------------------------------------------------------------ labels: speech captions above the speaker
function headPoint(a, cam) {
  const [x, y, z] = S(cam, a.X, a.Y), s = MH * z * (a.sc || 1);
  return [x + (Math.sign(a.facing) || 1) * 0.02 * s, y - 1.0 * s - 26];
}
function labelAt(key, t) {
  const cam = camAt(t);
  if (key === 'lends' || key === 'rule' || key === 'hope') return headPoint(stateM(t), cam);
  if (key === 'fata' || key === 'overlook') return headPoint(stateS(t), cam);
  if (key === 'insolvent') { const B = stateB(t), [x, y] = S(cam, B.X - 0.2 * MH, B.Y - 0.7 * MH); return [x, K.clamp(y - 10, 330, 760)]; }
  if (key === 'met') return [540, 900];
  return null;
}

// ------------------------------------------------------------------ time map (pipeline/vo_retime.py)
// The voice-over needs more time on some lines: the shots play slower between those caption starts.
// Pairs [new time, old time]; the shots keep their old times, the captions and sounds (scene json) use the new ones.
const __TW = [[0.000, 0.000], [1.050, 1.050], [8.289, 6.300], [68.389, 66.400]];
let __TN = 0;
function __tw(t) {
  for (let i = 1; i < __TW.length; i++) if (t <= __TW[i][0]) {
    const [n0, o0] = __TW[i - 1], [n1, o1] = __TW[i];
    return n1 > n0 ? o0 + (t - n0) * (o1 - o0) / (n1 - n0) : o0;
  }
  return t - (__TW[__TW.length - 1][0] - __TW[__TW.length - 1][1]);
}
function __twDraw(ctx, t, K) { __TN = t; return draw(ctx, __tw(t), K); }

export default {
  style: 'story_town', setup, draw: __twDraw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 250, bottom: 900 }, hookBias: 0.12,
  endRegion: { top: 240, bottom: 1200 }, endBias: 0.25,
  scrim: 0.34, vignette: 0.5, grain: 0.045,
};
