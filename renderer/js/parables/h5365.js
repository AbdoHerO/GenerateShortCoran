// h5365 «لا يحل لرجل أن يهجر أخاه فوق ثلاث ليال، يلتقيان، فيعرض هذا ويعرض هذا، وخيرهما الذي يبدأ بالسلام» : STORY EPISODE.
// The hadith pictures two estranged men (HadeethEnc: «هجر المسلم أخاه المسلم … يلتقي كلٌّ منهما بالآخر ولا يسلم عليه ولا
// يكلمه … وأفضل هذين المتخاصمين مَن يُحاوِل إزالةَ الهجر، ويبدأ بالسلام»). The film stages exactly those events, in order:
//   0   cover: the market street, two men standing back to back, each turned away from the other (the picture of the hadith);
//   1   afternoon: the two brothers sit together on the stone bench between their two houses, talking;
//   2   the falling out (no cause is shown, no violence): sharp gestures, each turns his back (label «لا يحل لرجل أن يهجر
//       أخاه»), each walks to his own house (A: green door, B: blue door) and shuts the door;
//   3   time-lapse: three nights pass (label «فوق ثلاث ليال»; the counter ١ ٢ ٣ = the number the hadith states); each man
//       alone behind his own lit window;
//   4   the market: they walk towards each other and stop face to face (label «يلتقيان»);
//   5   each turns his back on the other (label «فيعرض هذا ويعرض هذا»), arms folded; close shot; they walk apart;
//   6   A slows, stops, his hand on his chest (label «وخيرهما»), turns back;
//   7   he hurries back to his brother, raises his hand in greeting (label «الذي يبدأ بالسلام»); B turns; the handshake
//       (close shot on the clasped hands); they stand together;
//   8   they walk home side by side in the golden light (the hadith pages and the source come over this shot).
// Two adult men, faceless; distinct looks: A = cream robe, green cloak, white turban, black beard; B = blue robe, off-white
// head cloth, brown beard. Passers-by are market silhouettes only. Nothing for Allah, never the Prophet ﷺ. No text here:
// every string (labels, pages, counter number) comes from render_data.
const MH = 360, GY = 300, BASE = 236, PS = 2;
const BACK = { Y: BASE + 14, sc: 0.74 }, INSIDE = { Y: BASE - 8, sc: 0.9 }, DOORLANE = { Y: BASE + 12, sc: 0.93 };
const STEP = 0.31;                                   // one footfall every 0.31 body heights (walkPose stride 0.62)
let K, D, TL, TLX, MSK, MSKX, FZ, FZX, LO, LOX, FZ_KEY = -1, CUR_T = 0;
const WALKS = {}, SPR = [], WINS = [];
let MID = [], FARP = [], CLOUD = [];

// ------------------------------------------------------------------ characters (distinct, consistent looks)
const LOOK = {
  A: { skin: '#c99a74', beard: '#241a14', robe: '#efe6d2', robe2: '#3f6e4e', cloak: true, wrap: '#f8f3e8', wrapStyle: 'turban', trousers: '#6b5a48' },
  B: { skin: '#b98760', beard: '#6a4630', robe: '#34588e', wrap: '#ece2c8', wrapStyle: 'ghutra', trousers: '#3a3a48' },
  K1: { skin: '#c09272', beard: '#3a2c22', robe: '#a8835a', wrap: '#e8e0d0', wrapStyle: 'cap', trousers: '#5a4a3c', rolled: true },
  K2: { skin: '#b4865f', beard: '#8a8378', robe: '#8a6f8a', wrap: '#e4dccb', wrapStyle: 'turban', trousers: '#4c4450' },
};
const PASS_LOOKS = [
  { skin: '#c09272', beard: '#3a2c22', robe: '#a8937a', wrap: '#e8e0d0', wrapStyle: 'turban', trousers: '#5a4a3c' },
  { skin: '#b88a66', beard: '#2c241e', robe: '#7f8b78', wrap: '#ddd6c6', wrapStyle: 'cap', trousers: '#4a4a40' },
  { skin: '#c49a78', beard: '#4a3a2e', robe: '#b6a184', robe2: '#6d5a48', cloak: true, wrap: '#efe8da', wrapStyle: 'turban', trousers: '#5a4a3c' },
  { skin: '#b4865f', beard: '#2a2018', robe: '#9a6a5a', wrap: '#e4dccb', wrapStyle: 'cap', trousers: '#4c4450' },
  { skin: '#bf9070', beard: '#3c3026', robe: '#9c8062', wrap: '#e9e2d2', wrapStyle: 'turban', trousers: '#54463a', bundle: '#6e5a44' },
];
// passers-by in the back lane of the market (life of the street); x0 at t0, speed px/s, dir
const PASSERS = [
  { x0: -1900, t0: 0, v: 88, dir: 1, look: 0 }, { x0: -200, t0: 0, v: 80, dir: 1, look: 1 }, { x0: 300, t0: 0, v: 76, dir: -1, look: 2 },
  { x0: -1100, t0: 0, v: 92, dir: -1, look: 3 }, { x0: 900, t0: 0, v: 84, dir: -1, look: 4 },
  { x0: -2600, t0: 27, v: 90, dir: 1, look: 0 }, { x0: -900, t0: 27, v: 82, dir: 1, look: 2 }, { x0: 700, t0: 27, v: 78, dir: -1, look: 3 },
  { x0: 1500, t0: 27, v: 94, dir: -1, look: 4 }, { x0: -300, t0: 27, v: 70, dir: -1, look: 1 }, { x0: -3300, t0: 27, v: 86, dir: 1, look: 3 },
  { x0: 2300, t0: 27, v: 80, dir: -1, look: 0 },
];
const MARKET_ON = (t) => t < 5.0 || t >= 27.0;

// ------------------------------------------------------------------ the town (world X; facades stand on BASE)
// market (three shops with awnings) on the left; the two brothers' houses with the bench between them on the right
const FACS = [
  { x0: -2420, w: 420, h: 500, col: '#d2b18a', par: 'flat', seed: 30, wins: [[100, -380, 'arch'], [320, -380, 'arch']], door: { x: 160, w: 96, h: 180, k: 'wood', col: '#7a5236' } },
  { x0: -2000, w: 400, h: 540, col: '#d6b590', par: 'crenel', seed: 31, wins: [[80, -400, 'tri'], [300, -400, 'tri'], [200, -260, 'arch']], door: { x: 70, w: 96, h: 176, k: 'wood', col: '#7a5236' } },
  { x0: -1600, w: 620, h: 540, col: '#d4b088', par: 'crenel', seed: 32, kind: 'shop', open: [40, 580], openH: 290, awn: ['#a8382e', '#efe4cc'], wins: [[130, -450, 'arch'], [310, -455, 'lattice', 150, 110], [490, -450, 'arch']] },
  { x0: -980, w: 380, h: 600, col: '#cfa77c', par: 'flat', seed: 33, wins: [[190, -440, 'lattice', 160, 130], [80, -200, 'slit'], [300, -200, 'slit']], door: { x: 140, w: 100, h: 190, k: 'wood', col: '#6d4a30' } },
  { x0: -600, w: 600, h: 500, col: '#dcc09a', par: 'round', seed: 34, kind: 'shop', open: [40, 560], openH: 280, awn: ['#2f6a5a', '#efe4cc'], wins: [[150, -420, 'arch'], [450, -420, 'arch']] },
  { x0: 0, w: 560, h: 560, col: '#cfae86', par: 'crenel', seed: 35, kind: 'shop', open: [40, 520], openH: 290, awn: ['#c48a2e', '#f2e8d0'], wins: [[280, -460, 'lattice', 170, 120]] },
  { x0: 560, w: 400, h: 470, col: '#caa47e', par: 'flat', seed: 36, wins: [[100, -340, 'arch'], [280, -340, 'arch']], door: { x: 150, w: 92, h: 180, k: 'wood', col: '#5e6a4a' } },
  { x0: 960, w: 440, h: 430, col: '#d9bc98', par: 'round', seed: 37, wins: [[110, -300, 'square'], [330, -300, 'square']], door: { x: 175, w: 100, h: 190, k: 'wood', col: '#865c3a' } },
  { x0: 1400, w: 460, h: 520, col: '#d6b48e', par: 'crenel', seed: 38, kind: 'homeA', wins: [[92, -380, 'arch', 0, 0, '#3f7a52'], [368, -380, 'arch', 0, 0, '#3f7a52'], [230, -455, 'lattice', 130, 96]], door: { x: 170, w: 112, h: 226, k: 'anim', col: '#3f7a52' } },
  { x0: 1860, w: 520, h: 236, col: '#cba882', par: 'round', seed: 39, kind: 'wall' },
  { x0: 2380, w: 460, h: 540, col: '#dcc4a0', par: 'flat', seed: 40, kind: 'homeB', plant: true, wins: [[92, -400, 'arch', 0, 0, '#2f6194'], [368, -400, 'arch', 0, 0, '#2f6194'], [230, -250, 'square']], door: { x: 175, w: 112, h: 226, k: 'anim', col: '#2f6194' } },
  { x0: 2840, w: 420, h: 480, col: '#cfa985', par: 'crenel', seed: 41, wins: [[220, -380, 'lattice', 170, 140], [90, -200, 'slit']], door: { x: 300, w: 96, h: 184, k: 'wood', col: '#6d4a30' } },
  { x0: 3260, w: 400, h: 520, col: '#d2b08a', par: 'round', seed: 42, wins: [[110, -380, 'square'], [290, -380, 'square']], door: { x: 150, w: 100, h: 190, k: 'wood', col: '#7a5236' } },
];
const HOME_A = FACS[8], HOME_B = FACS[10];
const ADOOR = { x: HOME_A.x0 + HOME_A.door.x, w: HOME_A.door.w, h: HOME_A.door.h, col: HOME_A.door.col };
const BDOOR = { x: HOME_B.x0 + HOME_B.door.x, w: HOME_B.door.w, h: HOME_B.door.h, col: HOME_B.door.col };
const SHOPS = FACS.filter((f) => f.kind === 'shop');
const BENCH = { x0: 1960, x1: 2300, h: 0.13 * MH };

// ------------------------------------------------------------------ time of day (keyed on t; the shots jump in time)
const TOD = {
  noon: { top: '#4674b2', mid: '#86afd6', low: '#d3e4ec', hor: '#ece6d6', far: '#a4b0c4', mid1: '#bba48c', hazeC: '#e8e6dc', hazeA: 0.3, ground: '#dcbf98', groundD: '#a48463',
    grade: '#ffffff', sunX: 0.3, sunY: 1200, sunA: 0, star: 0, moon: 0, win: 0, dir: -1, rim: '#fff0d0', rimA: 0.4, gold: 0, night: 0, shadowL: 0.35, dust: 0.1 },
  morning2: { top: '#5a83b8', mid: '#9dbcd4', low: '#e9dcc0', hor: '#f3d0a0', far: '#9ea7ba', mid1: '#b59d86', hazeC: '#f0d6b4', hazeA: 0.34, ground: '#d8b88f', groundD: '#9e7d5c',
    grade: '#fff2e0', sunX: 0.1, sunY: 420, sunA: 1, star: 0, moon: 0, win: 0, dir: -1, rim: '#ffdcaa', rimA: 0.55, gold: 0.2, night: 0, shadowL: 0.9, dust: 0.2 },
  after: { top: '#5980b2', mid: '#a3bacb', low: '#eed4a6', hor: '#f2c084', far: '#a39aa8', mid1: '#b0947a', hazeC: '#f0c890', hazeA: 0.5, ground: '#d4ad80', groundD: '#9a7553',
    grade: '#ffe0b8', sunX: 0.88, sunY: 430, sunA: 1, star: 0, moon: 0, win: 0, dir: 1, rim: '#ffc98a', rimA: 0.65, gold: 0.5, night: 0, shadowL: 1.0, dust: 0.6 },
  after2: { top: '#5a7bac', mid: '#a7b4c2', low: '#f0cc98', hor: '#f4b978', far: '#a3949e', mid1: '#ad8f75', hazeC: '#f2c288', hazeA: 0.55, ground: '#d2a97c', groundD: '#977150',
    grade: '#ffd9ac', sunX: 0.86, sunY: 330, sunA: 1, star: 0, moon: 0, win: 0, dir: 1, rim: '#ffc080', rimA: 0.7, gold: 0.65, night: 0, shadowL: 1.3, dust: 0.6 },
  sunset: { top: '#33457c', mid: '#86699a', low: '#ee9c78', hor: '#ffc583', far: '#7a6688', mid1: '#8c6a6e', hazeC: '#f6ad7c', hazeA: 0.5, ground: '#d2a47c', groundD: '#8e6650',
    grade: '#f0b088', sunX: 0.84, sunY: 120, sunA: 1, star: 0, moon: 0, win: 0.2, dir: 1, rim: '#ffae6a', rimA: 0.8, gold: 1, night: 0, shadowL: 1.8, dust: 0.3 },
  dusk: { top: '#1c2450', mid: '#46467a', low: '#b4728a', hor: '#df9a80', far: '#4a4570', mid1: '#4e4466', hazeC: '#b07a8c', hazeA: 0.4, ground: '#c49c80', groundD: '#7a5a4c',
    grade: '#8e86b2', sunX: 0.84, sunY: -60, sunA: 0, star: 0.3, moon: 0, win: 0.7, dir: 1, rim: '#ff9e70', rimA: 0.4, gold: 0.6, night: 0.5, shadowL: 0.4, dust: 0 },
  night: { top: '#050a20', mid: '#0d1740', low: '#1b285c', hor: '#2c3a72', far: '#1a2250', mid1: '#151c40', hazeC: '#26346a', hazeA: 0.35, ground: '#c49c80', groundD: '#7a5a4c',
    grade: '#3e4c8c', sunX: 0.5, sunY: -200, sunA: 0, star: 1, moon: 1, win: 0.75, dir: -1, rim: '#9fb0ff', rimA: 0.35, gold: 0, night: 1, shadowL: 0, dust: 0 },
  dawn: { top: '#2c3a72', mid: '#6a6c9e', low: '#d89a8e', hor: '#f6c092', far: '#6e6c90', mid1: '#7c6c7c', hazeC: '#e0a890', hazeA: 0.4, ground: '#d0aa86', groundD: '#8c6a54',
    grade: '#d8b8b0', sunX: 0.1, sunY: 30, sunA: 0.8, star: 0.2, moon: 0, win: 0.2, dir: -1, rim: '#ffc090', rimA: 0.5, gold: 0.6, night: 0.3, shadowL: 1.4, dust: 0 },
};
const LAPSE = { a: 18.6, b: 27.0, f0: 0.79, f1: 3.62 };   // three nights pass: phase of the day 0 = midnight, 0.5 = noon
const SEG = [   // [from, to, keyframes] — inside a segment the light changes smoothly; between segments it jumps (a cut)
  [0, 5.0, [[0, TOD.after2], [5.0, TOD.after2]]],
  [5.0, LAPSE.a, [[5.0, TOD.after], [11.4, TOD.after2], [15.6, TOD.sunset], [18.6, TOD.dusk]]],
];
const SEG2 = [[27.0, TOD.after], [44.2, TOD.after2], [60, TOD.sunset], [67, TOD.sunset]];
const PHASE_KF = [[0, TOD.night], [0.2, TOD.night], [0.27, TOD.dawn], [0.36, TOD.morning2], [0.5, TOD.noon], [0.64, TOD.after2], [0.72, TOD.sunset], [0.79, TOD.dusk], [0.86, TOD.night], [1, TOD.night]];
function phaseAt(t) { return K.lerp(LAPSE.f0, LAPSE.f1, K.ease.inOutSine(K.prog(t, LAPSE.a, LAPSE.b))); }
function tod(t) {
  for (const [a, b, kf] of SEG) if (t < b) return K.palAt(t, kf);
  if (t < LAPSE.b) {
    const f = phaseAt(t) % 1, P = { ...K.palAt(f, PHASE_KF) };
    const s = (f - 0.25) / 0.5;                          // the sun's arc (left = east .. right = west)
    P.sunX = K.lerp(0.04, 0.96, s); P.sunY = Math.sin(Math.PI * K.clamp(s)) * 1000 - 80; P.sunA = s > -0.05 && s < 1.05 ? 1 : 0;
    return P;
  }
  return K.palAt(t, SEG2);
}
// the nights counter: ١ at the first night, ٢ at the second, ٣ at the third (the number the hadith states)
function nightValue(t) {
  const ni = phaseAt(t) - 0.8;                         // 0 = first dusk, 1 = second dusk, 2 = third dusk
  const k = K.clamp(Math.floor(ni), 0, 2), f = k < 2 ? K.sstep(0.84, 0.98, ni - k) : 0;
  return 1 + k + (f > 0 ? 0.6 + 0.4 * f : 0);
}

// ------------------------------------------------------------------ shots (cuts and dissolves) and their cameras
const look = (X, Y, z, sy, sx = 540, extra = {}) => ({ x: X, y: Y, z, hy: sy, cx: sx, ...extra });
const kk = (t, kf) => K.keys(t, kf, K.ease.inOutSine);
const MEET = { A: -560, B: -440 }, HAND = { A: -17, B: 95 };
const SHOTS = [
  // 0 cover: the market, the two men back to back (a moment of shot 5), slow push-in
  { a: 0, b: 5.0, cam: (t) => look(K.lerp(-508, -500, t / 5), GY, K.lerp(1.74, 1.9, K.ease.inOutSine(t / 5)), 1790) },
  // 1 the bench between the two houses: wide, then a slow push-in on the two brothers
  { a: 5.0, b: 11.4, fade: 0.9, cam: (t) => look(kk(t, [[5.0, 2110], [11.4, 2124]]), kk(t, [[5.0, GY], [8.2, GY - 0.12 * MH], [11.4, GY - 0.32 * MH]]),
    kk(t, [[5.0, 0.66], [8.2, 1.1], [11.4, 1.62]]), kk(t, [[5.0, 1640], [8.2, 1500], [11.4, 1330]])) },
  // 2 cut on the action: they stand; the falling out; the pull-back as each goes to his own house
  { a: 11.4, b: LAPSE.a, cam: (t) => look(kk(t, [[11.4, 2126], [14.2, 2126], [17.4, 2118]]), kk(t, [[11.4, GY - 0.55 * MH], [14.2, GY - 0.55 * MH], [17.4, GY]]),
    kk(t, [[11.4, 1.86], [14.2, 1.96], [17.4, 0.62]]), kk(t, [[11.4, 1190], [14.2, 1180], [17.4, 1520]])) },
  // 3 three nights pass (time-lapse over the two houses)
  { a: LAPSE.a, b: 27.0, cam: (t) => look(K.lerp(2122, 2126, K.prog(t, LAPSE.a, 27)), GY, kk(t, [[LAPSE.a, 0.62], [20.4, 0.74], [27, 0.7]]), kk(t, [[LAPSE.a, 1520], [20.4, 1580], [27, 1590]])) },
  // 4a the market: travelling with A
  { a: 27.0, b: 29.8, fade: 0.8, cam: (t) => { const X = wX('A', t); return look(X + 150 + 16 * Math.sin(t * 0.7), GY, 1.0, 1660, 540, { fg: 1 }); } },
  // 4b wide two-shot: they come towards each other and stop
  { a: 29.8, b: 33.8, cam: (t) => look(kk(t, [[29.8, -480], [33.8, -500]]), GY, kk(t, [[29.8, 1.22], [33.8, 1.42]]), 1700) },
  // 5a medium two-shot: each turns his back
  { a: 33.8, b: 35.2, cam: (t) => look(-500, GY - 0.55 * MH, K.lerp(1.9, 1.98, K.prog(t, 33.8, 35.2)), 1160) },
  // 5b close shot: the two heads, back to back
  { a: 35.2, b: 36.8, cam: (t) => look(-500, GY - 0.86 * MH, K.lerp(4.4, 4.7, K.ease.inOutSine(K.prog(t, 35.2, 36.8))), 1120, 540, { dof: 5 }) },
  // 5c pull back: they walk apart
  { a: 36.8, b: 39.6, cam: (t) => look(kk(t, [[36.8, -500], [39.6, -520]]), GY, kk(t, [[36.8, 1.2], [39.6, 0.66]]), kk(t, [[36.8, 1660], [39.6, 1680]])) },
  // 6a medium on A: he slows and stops
  { a: 39.6, b: 41.4, cam: (t) => look(K.lerp(-1130, -1140, K.prog(t, 39.6, 41.4)), GY - 0.5 * MH, K.lerp(1.66, 1.76, K.prog(t, 39.6, 41.4)), 1250) },
  // 6b close shot on A: head lowered, his hand on his chest; he turns back
  { a: 41.4, b: 44.2, cam: (t) => look(K.lerp(-1176, -1170, K.prog(t, 41.4, 44.2)), GY - 0.76 * MH, K.lerp(3.2, 3.45, K.ease.inOutSine(K.prog(t, 41.4, 44.2))), 1040, 540, { dof: 5 }) },
  // 7a travelling: he hurries back
  { a: 44.2, b: 47.6, cam: (t) => { const X = wX('A', t); return look(X + 170 + 14 * Math.sin(t * 0.8), GY, 1.02, 1660, 540, { fg: 1 }); } },
  // 7b two-shot: the greeting; B turns
  { a: 47.6, b: 50.0, cam: (t) => look(K.lerp(22, 39, K.prog(t, 47.6, 50)), GY - 0.5 * MH, K.lerp(1.62, 1.78, K.ease.inOutSine(K.prog(t, 47.6, 50))), 1230) },
  // 7c close shot on the clasped hands
  { a: 50.0, b: 51.6, cam: (t) => look(39, GY - 0.57 * MH, K.lerp(5.4, 5.8, K.ease.inOutSine(K.prog(t, 50, 51.6))), 1060, 540, { dof: 6 }) },
  // 7d medium two-shot: together again
  { a: 51.6, b: 53.4, cam: (t) => look(39, GY - 0.5 * MH, K.lerp(1.86, 1.7, K.ease.inOutSine(K.prog(t, 51.6, 53.4))), 1210) },
  // 8 they walk on together; the camera pulls back (the hadith pages come over this shot)
  { a: 53.4, b: 1e9, fade: 0.8, cam: (t) => { const X = wX('A', t); return look(X + kk(t, [[53.4, 110], [60, 160]]), GY, kk(t, [[53.4, 1.25], [58.0, 0.8], [67, 0.72]]), kk(t, [[53.4, 1640], [58.0, 1720], [67, 1730]])); } },
];
function shotAt(t) { for (let i = SHOTS.length - 1; i >= 0; i--) if (t >= SHOTS[i].a) return i; return 0; }
function camAt(t) { const c = SHOTS[shotAt(t)].cam(t); c.hz = c.hy + (-40 - c.y) * c.z; return c; }

// ------------------------------------------------------------------ setup: walks, painted facades
function setup(k, d) {
  K = k; D = d;
  for (const e of D.sfx || []) {
    if (e.type !== 'steps' || !e.who) continue;
    (WALKS[e.who] = WALKS[e.who] || []).push({ a: e.start, b: e.end, x0: e.x0, dir: e.dir, V: (STEP * MH) / e.period, at: e.at ?? e.start });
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

// ------------------------------------------------------------------ actors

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
function wX(who, t) { return walkState(who, t).X; }
const REST = [[-0.02, -0.5], [0.02, -0.49]];
const CHEST = [0.06, -0.66];
const FOLD = [[0.07, -0.6], [0.1, -0.62]];          // arms folded over the chest (far hand, near hand)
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
// story time of the actors: the cover (t < 5) shows a slowed moment of shot 5 (both men back to back)
const storyT = (t) => (t < 5.0 ? 35.4 + 0.2 * t : t);
const SEAT = 0.13;
const MEETY = GY - 0.56 * MH;                         // the height of the handshake

// A: cream robe, green cloak (the one who starts the greeting)
function stateA(t0) {
  const t = storyT(t0);
  const a = { who: 'A', X: 2060, Y: GY - 12, sc: 1, facing: 1, look: LOOK.A, on: true };
  let lean = 0.01, head = breathe(t0), hands = [REST[0], REST[1].slice()];
  if (t < 11.4) {
    // on the bench, talking with his brother: his open hand moves with his words; then the mood turns
    a.X = 2060; a.Y = GY - 12;
    const talk = pulse(t, 5.6, 5.9, 7.3, 7.7), beat = Math.sin((t - 5.6) * 2 * Math.PI * 0.8) * 0.03;
    const back = io(t, 9.5, 9.9), palm = pulse(t, 10.4, 10.7, 11.2, 11.4);
    let hn = mixP([0.18, -0.18 - SEAT], [0.24, -0.46 + beat], talk);
    hn = mixP(hn, [0.2, -0.5], palm);
    hands = [[0.16, -0.17 - SEAT], hn];
    lean = 0.04 + 0.04 * talk - 0.1 * back + 0.04 * palm; head += 0.05 * pulse(t, 7.9, 8.2, 8.5, 8.8) - 0.12 * back;
    a.pose = K.sitPose({ seat: SEAT, lean, hands, headTilt: head });
    return a;
  }
  if (t < 14.4) {
    // standing: he raises his palm (refusing), turns his back, folds his arms
    a.X = 2030; a.Y = GY;
    const palm = pulse(t, 11.5, 11.8, 12.5, 12.8), fold = io(t, 13.1, 13.5);
    a.facing = turn(t, 12.85, 1, -1, 0.32);
    hands = [mixP(REST[0], FOLD[0], fold), mixP(mixP(REST[1], [0.19, -0.7], palm), FOLD[1], fold)];
    lean = 0.02 - 0.05 * palm - 0.02 * fold; head += -0.06 * palm - 0.08 * fold;
  } else if (t < 18.6) {
    // home: he walks to his green door and goes in (the door shuts behind him)
    const ws = walkState('A', t); a.X = ws.X; a.Y = GY; a.facing = -1;
    if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.07 }) };
    const inn = io(t, 16.3, 17.0);
    a.X = K.lerp(1650, ADOOR.x + ADOOR.w / 2, inn); a.Y = K.lerp(GY, DOORLANE.Y, inn); a.sc = K.lerp(1, DOORLANE.sc, inn);
    a.dim = inn; a.alpha = 1 - io(t, 16.6, 17.05); a.on = a.alpha > 0.01;
    if (t > 16.3 && t < 17.0) return { ...a, pose: K.walkPose(1.2 + (t - 16.3) * 0.8, { lean: 0.07 }) };
  } else if (t < 27.0) {
    a.on = false; a.pose = K.standPose({}); return a;
  } else if (t < 36.6) {
    // the market: he walks, sees his brother, stops; he turns his back on him and folds his arms
    const ws = walkState('A', t); a.X = ws.X; a.Y = GY; a.facing = 1;
    if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.05 }) };
    a.facing = turn(t, 34.0, 1, -1, 0.34);
    const away = io(t, 34.35, 34.95); a.X -= 25 * away;
    if (t > 34.35 && t < 34.95) return { ...a, pose: K.walkPose((t - 34.35) * 0.12, { lean: 0.03 }) };
    const fold = io(t, 34.5, 35.0), see = pulse(t, 31.1, 31.4, 33.4, 33.8);
    hands = [mixP(REST[0], FOLD[0], fold), mixP(REST[1], FOLD[1], fold)];
    head += -0.07 * see - 0.09 * fold + 0.02 * Math.sin(t0 * 0.9); lean += -0.02 * see - 0.02 * fold;
  } else if (t < 44.2) {
    // he walks away … slows, stops; head lowered, his hand on his chest; a glance back; he turns round
    const ws = walkState('A', t); a.X = ws.X; a.Y = GY; a.facing = -1;
    if (ws.walking) {
      const p = K.walkPose(ws.walking.dist, { lean: 0.03 + 0.04 * io(t, 38.4, 39.4) });
      return { ...a, pose: p };
    }
    const low = io(t, 39.7, 40.3), hand = io(t, 41.5, 42.1), glance = pulse(t, 42.6, 42.9, 43.2, 43.45);
    a.facing = t < 43.6 ? -1 + 0.55 * glance : turn(t, 43.6, -1, 1, 0.36);
    hands[1] = mixP(REST[1], CHEST, hand);
    head += 0.16 * low * (1 - io(t, 42.3, 42.8)) + 0.04 * hand; lean += 0.05 * low * (1 - io(t, 42.4, 42.9)) + 0.02 * hand;
  } else if (t < 53.4) {
    // he hurries back, raises his hand in greeting; the handshake
    const ws = walkState('A', t); a.X = ws.X; a.Y = GY; a.facing = 1;
    const raise = io(t, 47.7, 48.2) * (1 - io(t, 48.95, 49.3));
    const raised = [0.13, -0.98];
    if (ws.walking) { const p = K.walkPose(ws.walking.dist, { lean: 0.09 }); p.hands[1] = mixP(p.hands[1], raised, raise); return { ...a, pose: p }; }
    const B = { X: K.lerp(143, HAND.B, io(t, 49.0, 49.6)) }, M = [(a.X + B.X) / 2, MEETY];
    const reach = io(t, 49.2, 49.75), shake = Math.sin((t - 49.9) * 2 * Math.PI * 1.6) * 0.012 * pulse(t, 49.9, 50.1, 51.2, 51.5);
    const rel = io(t, 52.1, 52.5), shoulder = io(t, 51.9, 52.4) * (1 - io(t, 53.0, 53.4));
    const m = toLocal(a, M[0] - 6, M[1]);
    let hn = mixP(REST[1], raised, raise); hn = mixP(hn, [m[0], m[1] + shake], reach); hn = mixP(hn, REST[1], rel);
    const sh = toLocal(a, B.X + 0.04 * MH, GY - 0.8 * MH);
    hands = [mixP(REST[0], sh, shoulder), hn];
    lean += 0.06 * reach * (1 - rel) + 0.04 * shoulder; head += 0.08 * pulse(t, 49.8, 50.1, 50.6, 50.9) + 0.05 * shoulder;
  } else {
    // together, homewards
    const ws = walkState('A', t); a.X = ws.X; a.Y = GY + 4; a.facing = 1;
    if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.04 }) };
  }
  a.pose = K.standPose({ lean, hands, headTilt: head });
  return a;
}
// B: blue robe, off-white head cloth
function stateB(t0) {
  const t = storyT(t0);
  const a = { who: 'B', X: 2190, Y: GY - 12, sc: 1, facing: -1, look: LOOK.B, on: true };
  let lean = 0.01, head = breathe(t0, 1.3), hands = [REST[0], REST[1].slice()];
  if (t < 11.4) {
    a.X = 2190; a.Y = GY - 12;
    const nod = pulse(t, 6.3, 6.5, 6.6, 6.8) + pulse(t, 7.0, 7.2, 7.3, 7.5);
    const talk = pulse(t, 7.7, 8.0, 9.1, 9.4), beat = Math.sin((t - 7.7) * 2 * Math.PI * 0.9) * 0.03;
    const chop = pulse(t, 9.35, 9.55, 10.9, 11.3), cut = Math.max(0, Math.sin((t - 9.55) * 2 * Math.PI * 1.5)) * chop;
    let hn = mixP([0.18, -0.18 - SEAT], [0.24, -0.46 + beat], talk);
    hn = mixP(hn, [0.13, -0.68 + 0.16 * cut], chop);
    hands = [[0.16, -0.17 - SEAT], hn];
    lean = 0.04 + 0.03 * talk + 0.05 * chop; head += 0.1 * nod - 0.04 * chop;
    a.pose = K.sitPose({ seat: SEAT, lean, hands, headTilt: head });
    return a;
  }
  if (t < 14.8) {
    a.X = 2220; a.Y = GY;
    // the sharp gesture, then he too turns his back and folds his arms
    const point = pulse(t, 11.4, 11.6, 12.4, 12.8), cut = Math.sin((t - 11.5) * 2 * Math.PI * 1.4) * point, fold = io(t, 13.35, 13.8);
    a.facing = turn(t, 13.15, -1, 1, 0.32);
    hands = [mixP(REST[0], FOLD[0], fold), mixP(mixP(REST[1], [0.17, -0.74 + 0.06 * cut], point), FOLD[1], fold)];
    lean = 0.02 + 0.04 * point - 0.02 * fold; head += -0.05 * point - 0.08 * fold;
  } else if (t < 18.6) {
    const ws = walkState('B', t); a.X = ws.X; a.Y = GY; a.facing = 1;
    if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.07 }) };
    const inn = io(t, 16.7, 17.4);
    a.X = K.lerp(2600, BDOOR.x + BDOOR.w / 2, inn); a.Y = K.lerp(GY, DOORLANE.Y, inn); a.sc = K.lerp(1, DOORLANE.sc, inn);
    a.dim = inn; a.alpha = 1 - io(t, 17.0, 17.45); a.on = a.alpha > 0.01;
    if (t > 16.7 && t < 17.4) return { ...a, pose: K.walkPose(1.2 + (t - 16.7) * 0.8, { lean: 0.07 }) };
  } else if (t < 27.0) {
    a.on = false; a.pose = K.standPose({}); return a;
  } else if (t < 36.8) {
    const ws = walkState('B', t); a.X = ws.X; a.Y = GY; a.facing = -1;
    if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.05 }) };
    a.facing = turn(t, 34.4, -1, 1, 0.34);
    const away = io(t, 34.75, 35.3); a.X += 25 * away;
    if (t > 34.75 && t < 35.3) return { ...a, pose: K.walkPose((t - 34.75) * 0.12, { lean: 0.03 }) };
    const fold = io(t, 34.85, 35.3), see = pulse(t, 31.2, 31.5, 33.5, 33.9);
    hands = [mixP(REST[0], FOLD[0], fold), mixP(REST[1], FOLD[1], fold)];
    head += -0.07 * see - 0.1 * fold + 0.02 * Math.sin(t0 * 0.8 + 1); lean += -0.02 * see - 0.02 * fold;
  } else if (t < 53.4) {
    // he walks away and stops at the cloth stall, his back to his brother; he hears the greeting and turns; the handshake
    const ws = walkState('B', t); a.X = ws.X; a.Y = GY; a.facing = 1;
    if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.04 }) };
    const browse = pulse(t, 40.2, 40.8, 47.6, 48.1), feel = Math.sin(t * 1.7) * 0.02;
    hands[1] = mixP(REST[1], [0.24, -0.6 + feel], browse);
    head += 0.07 * browse;
    a.facing = turn(t, 48.35, 1, -1, 0.4);
    const step = io(t, 49.0, 49.6);
    a.X = K.lerp(143, HAND.B, step);
    if (t > 49.0 && t < 49.6) return { ...a, pose: K.walkPose((t - 49.0) * 0.55, { lean: 0.04 }) };
    if (t >= 48.35) {
      const A = { X: wX('A', t) }, M = [(A.X + a.X) / 2, MEETY];
      const reach = io(t, 49.45, 49.85), cover = io(t, 49.95, 50.35) * (1 - io(t, 51.4, 51.8)), rel = io(t, 52.1, 52.5);
      const shake = Math.sin((t - 49.9) * 2 * Math.PI * 1.6) * 0.012 * pulse(t, 49.9, 50.1, 51.2, 51.5);
      const m = toLocal(a, M[0] + 6, M[1]);
      const hf = mixP(mixP(REST[0], [m[0], m[1] + shake], reach), REST[0], rel);
      const hn = mixP(mixP(REST[1], [m[0] - 0.01, m[1] - 0.035 + shake], cover), CHEST, io(t, 51.9, 52.4) * (1 - io(t, 53.0, 53.4)));
      hands = [hf, hn];
      lean += 0.05 * reach * (1 - rel); head += 0.1 * pulse(t, 50.4, 50.7, 51.0, 51.3) + 0.08 * io(t, 51.9, 52.4) * (1 - io(t, 53.0, 53.3));
      a.facing = t >= 53.0 ? turn(t, 53.0, -1, 1, 0.35) : a.facing;
    }
  } else {
    const ws = walkState('B', t); a.X = ws.X; a.Y = GY - 16; a.facing = 1;
    if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist + 0.17, { lean: 0.04 }) };
  }
  a.pose = K.standPose({ lean, hands, headTilt: head });
  return a;
}
// two shopkeepers inside their shops (market life): small arranging motions
function keeper(t, who, X, ph) {
  const a = { who, X, Y: INSIDE.Y, sc: INSIDE.sc, facing: who === 'K1' ? 1 : -1, look: LOOK[who], on: MARKET_ON(t), keeper: true };
  const cyc = ((t + ph) % 3.4) / 3.4, up = Math.sin(Math.PI * K.clamp(cyc / 0.7));
  const hands = [mixP([0.08, -0.5], [0.18, -0.78], up * 0.6), mixP([0.12, -0.55], [0.26, -0.86], up)];
  a.pose = K.standPose({ lean: 0.02, hands, headTilt: -0.1 * up + breathe(t, ph) });
  return a;
}
function passerState(p, t) {
  const sc = BACK.sc, X = p.x0 + p.dir * p.v * (t - p.t0);
  return { X, Y: BACK.Y, sc, facing: p.dir, look: PASS_LOOKS[p.look], pose: K.walkPose((p.v * Math.max(0, t - p.t0)) / (MH * sc), { lean: 0.04 }), passer: true };
}

// ------------------------------------------------------------------ drawing helpers
function S(cam, X, Y, p = 1) { return K.proj(cam, X, Y, p); }
function drawActor(ctx, cam, a, P) {
  const [sx, sy, z] = S(cam, a.X, a.Y), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  if (sx < -s || sx > K.W + s || sy - s > K.H + 50 || sy < -50 || al <= 0.01) return;
  const light = { dir: P.dir, rim: P.rim, rimA: P.rimA * (1 - 0.6 * (a.dim || 0)), key: '#fff1da', keyA: 0.14 * (1 - (a.dim || 0)), amb: '#2a1c14', ambA: 0.32 * (a.dim || 0) + (a.passer || a.keeper ? 0.1 : 0), tex: 0.12 };
  castShadow(ctx, sx, sy, s, P, a);
  K.figure(ctx, sx, sy, s, a.facing, a.pose, a.look, light, { shadowA: 0.42 * al, alpha: al });
  a.screen = { sx, sy, s, z };
}
function castShadow(ctx, sx, sy, s, P, a) {
  const L = P.shadowL;
  if (L <= 0.05) return;
  ctx.save(); ctx.globalAlpha = 0.2 * Math.min(1, L) * (1 - 0.7 * (a.dim || 0)) * (a.alpha ?? 1);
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
// a date palm standing behind the courtyard wall between the two houses (drawn before the facades)
function homePalm(x, cam, t, P) {
  const [px, py, z] = S(cam, 2150, BASE - 30), h = 640 * z;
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
  x.fillStyle = K.mix('#a0582a', '#2a1c20', P.night);
  for (let k = 0; k < 5; k++) { x.beginPath(); x.arc(tx + (k - 2) * 9 * z, ty + 22 * z + (k % 2) * 8 * z, 7 * z, 0, K.TAU); x.fill(); }
  x.restore();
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
const openA = (t) => io(t, 15.5, 16.05) * (1 - io(t, 17.05, 17.6)) * (t > 14 && t < 19 ? 1 : 0);
const openB = (t) => io(t, 15.9, 16.45) * (1 - io(t, 17.45, 18.0)) * (t > 14 && t < 19 ? 1 : 0);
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
// produce baskets in front of the green-awning shop (behind the meeting place), drawn in depth order
function baskets(x, cam) {
  const fruit = [['#7a3a22', '#5a2a18'], ['#c0442e', '#8e2a1e'], ['#d6a23a', '#a87a22'], ['#6e8a3a', '#4e6a2a']];
  for (let b = 0; b < 4; b++) {
    const [bx, by, z] = S(cam, -540 + b * 130, BASE + 22), r = 34 * z;
    if (bx < -80 || bx > K.W + 80) continue;
    x.fillStyle = '#8a6438'; x.beginPath(); x.moveTo(bx - r, by - r * 0.9); x.lineTo(bx + r, by - r * 0.9); x.lineTo(bx + r * 0.78, by); x.lineTo(bx - r * 0.78, by); x.closePath(); x.fill();
    x.strokeStyle = K.rgba('#4a3018', 0.5); x.lineWidth = 1.6 * z; for (let k = 1; k < 4; k++) { x.beginPath(); x.moveTo(bx - r * (1 - 0.06 * k), by - r * 0.9 + k * r * 0.22); x.lineTo(bx + r * (1 - 0.06 * k), by - r * 0.9 + k * r * 0.22); x.stroke(); }
    const [c1, c2] = fruit[b];
    for (let k = 0; k < 9; k++) { x.fillStyle = k % 3 ? c1 : c2; x.beginPath(); x.arc(bx - r * 0.75 + (k % 5) * r * 0.38, by - r * 0.92 - (k > 4 ? r * 0.22 : 0), r * 0.2, 0, K.TAU); x.fill(); }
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

// ------------------------------------------------------------------ rendering one shot (camera) at time t
function renderShot(ctx, t, cam) {
  const P = tod(t); CUR_T = t;
  sky(ctx, t, P, cam);
  const q = cam.dof ? (cam.dof >= 5 ? 0.2 : 0.25) : 0;
  if (q) soft(ctx, q, (c) => { far(c, cam, P); midTown(c, cam, t, P); });
  else { far(ctx, cam, P); midTown(ctx, cam, t, P); }
  const x = TLX;
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, K.W, K.H);
  const street = (c) => { ground(c, cam, t, P); homePalm(c, cam, t, P); facades(c, cam); doorLeaf(c, cam, t, ADOOR, openA(t)); doorLeaf(c, cam, t, BDOOR, openB(t)); shopProps(c, cam, t, P); bench(c, cam); };
  if (q) soft(x, q, street); else street(x);
  // people and props, back to front (in the close shots everything but the two brothers is soft)
  const items = [];
  if (MARKET_ON(t)) {
    if (!q) for (const p of PASSERS) items.push(passerState(p, t));
    if (!q) items.push(keeper(t, 'K1', -1480, 0.3), keeper(t, 'K2', 330, 1.7));
    items.push({ prop: baskets, Y: BASE + 22 }, { prop: stall, Y: STALL.Y });
  }
  for (const f of [stateA, stateB]) { const a = f(t); if (a.on) items.push(a); }
  items.sort((p, q2) => p.Y - q2.Y);
  for (const a of items) {
    if (a.prop) { if (q) soft(x, q * 2, (c) => a.prop(c, cam)); else a.prop(x, cam); continue; }
    if (q && !(a.who === 'A' || a.who === 'B')) { soft(x, Math.min(0.5, q * 2), (c) => drawActor(c, cam, a, P)); continue; }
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
}
function lights(ctx, cam, t, P) {
  // lit windows at night; each brother alone behind his own window during the three nights
  if (P.win > 0.02) {
    for (const w of WINS) {
      const home = w.house === 'homeA' || w.house === 'homeB';
      if (!w.lit && !home) continue;
      const [wx, wy, z] = S(cam, w.X, w.Y); if (wx < -100 || wx > K.W + 100) continue;
      const fl = 0.85 + 0.15 * Math.sin(t * (2 + 3 * w.k) + w.k * 9), on = P.win * (home ? 1 : K.sstep(w.k * 0.6, w.k * 0.6 + 0.3, P.win + 0.25));
      const rw = w.w * z * 0.8, rh = w.h * z * 0.8;
      ctx.save(); ctx.globalAlpha = 0.78 * on * fl; ctx.fillStyle = '#ffc878'; ctx.fillRect(wx - rw / 2, wy - rh / 2, rw, rh); ctx.restore();
      if (home && w.kind === 'arch' && t > LAPSE.a && t < LAPSE.b) {
        // a still, dark head-and-shoulders silhouette in the lamp light (A at his left window, B at his right one)
        const isA = w.house === 'homeA', first = isA ? w.X < HOME_A.x0 + 200 : w.X > HOME_B.x0 + 260;
        if (first) {
          ctx.save(); ctx.globalAlpha = 0.82 * on; ctx.fillStyle = '#2a1c18';
          ctx.beginPath(); ctx.rect(wx - rw / 2, wy - rh / 2, rw, rh); ctx.clip();
          const hx = wx + (isA ? 4 : -4) * z, hy = wy + rh * 0.1;
          ctx.beginPath(); ctx.ellipse(hx, hy, rw * 0.2, rh * 0.15, 0, 0, K.TAU); ctx.fill();
          ctx.beginPath(); ctx.ellipse(hx, hy + rh * 0.42, rw * 0.46, rh * 0.26, 0, Math.PI, 0); ctx.fill();
          ctx.restore();
        }
      }
      K.glow(ctx, wx, wy, 90 * z, '#ffb25a', 0.42 * on * fl);
    }
  }
  // warm air towards the sun (afternoon / sunset)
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



// ------------------------------------------------------------------ labels: speech captions above the speakers
function headPoint(a, cam) {
  const [x, y, z] = S(cam, a.X, a.Y), s = MH * z * (a.sc || 1);
  return [x + (Math.sign(a.facing) || 1) * 0.02 * s, y - 1.0 * s - 26];
}
function between(t, cam) {
  const p = headPoint(stateA(t), cam), q = headPoint(stateB(t), cam);
  return [(p[0] + q[0]) / 2, K.clamp(Math.min(p[1], q[1]) - 6, 330, 1500)];
}
function labelAt(key, t) {
  const cam = camAt(t);
  if (key === 'desert' || key === 'meet' || key === 'turn') return between(t, cam);
  if (key === 'nights') return [540, 790];
  if (key === 'best' || key === 'salam') { const p = headPoint(stateA(t), cam); return [p[0], K.clamp(p[1], 330, 1500)]; }
  return null;
}
function drawAll(ctx, t) {
  draw(ctx, t);
  // the three nights: the counter ١ → ٣ in the sky (the number of the hadith), under the moon
  if (t > LAPSE.a && t < LAPSE.b + 0.2) {
    const a = K.sstep(19.6, 20.3, t) * (1 - K.sstep(26.3, 26.9, t));
    if (a > 0.01) {
      K.glow(ctx, 540, 560, 210, '#ffd890', 0.18 * a);
      K.counter(ctx, 540, 600, nightValue(t), { size: 150, col: '#f6d48c', a, roll: 1 });
    }
  }
}

export default {
  style: 'story_town', setup, draw: drawAll, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 250, bottom: 900 }, hookBias: 0.12,
  endRegion: { top: 240, bottom: 1200 }, endBias: 0.25,
  scrim: 0.34, vignette: 0.5, grain: 0.045,
};
