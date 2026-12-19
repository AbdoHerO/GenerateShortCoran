// h5449 «نعمتان مغبون فيهما كثير من الناس: الصحة والفراغ» : STORY EPISODE (a SAYING: everyday situations, no named people,
// no claimed historical event). Built only from the hadith and its HadeethEnc explanation:
//   «نعمتين عظيمتين … يخسر فيهما كثير من الناس … إذا اجتمع له نعمة الصحة مع الفراغ، فغلب عليه الكسل عن الطاعة فهو الخاسر؛ وهي
//    حال أكثر الناس، وإن استعمل فراغه وصحته في طاعة الله فهو الرابح … والفراغ يعقبه الشغل، والصحة يعقبها السقم، ولو لم يكن إلا
//    الهرم لكفى» (+ benefit: «ومن ضيعه خسر وندم»).
// The film, in order:
//   0   cover: the town square at noon: A asleep in the shade of the big tree, B walking on towards the mosque;
//   1   morning: two strong men (A, B) heave the last sacks onto the stack at the storehouse; B shuts its door: work done;
//   2   in the sun, A stretches, B looks at the high sun: a whole free afternoon (label «نعمتان»);
//   3   they part on the square: A walks to the shade where many men lounge, B walks on;
//   4   A passes the idle men and lies down among them (label «مغبون فيهما كثير من الناس») while B walks past to the mosque;
//   5   B climbs the mosque steps, joins the row: takbir, bowing, prostration (label «الصحة»);
//   6   afternoon: B reads in the mosque while the sun shafts slide over the carpet (label «والفراغ»); A still asleep, the
//       shade has moved off him;
//   7   time-lapse: days and nights pass over the square; the young palm by the mosque grows tall (years pass);
//   8   years later: old B, white-bearded, walks slowly with his staff to the mosque; old A, sitting under the same tree,
//       grips his staff, tries to rise, cannot, and lowers his head;
//   9   sunset over the square (the hadith page and the source come over this shot).
// Adult men only, faceless. A = orange robe, brown cap, black beard; B = cream robe, blue cloak, white turban. Nothing for
// Allah, never the Prophet ﷺ, nothing of the unseen (no reward is pictured: only the worldly deeds). No text in this file:
// every string comes from render_data.
const MH = 360, GY = 300, BASE = 236, PS = 2;
const BACK = { Y: BASE + 14, sc: 0.74 }, DOORLANE = { Y: BASE + 12, sc: 0.93 };
const STEP = 0.31;
let K, D, TL, TLX, MSK, MSKX, FZ, FZX, LO, LOX, FZ_KEY = -1, CUR_T = 0;
const WALKS = {}, SPR = [], WINS = [];
let MID = [], FARP = [], CLOUD = [], MOSQ = null, CANOPY = [], INSIDE = null;

// ------------------------------------------------------------------ characters
const LOOK = {
  A: { skin: '#c69670', beard: '#231912', robe: '#c47a3a', wrap: '#6e4426', wrapStyle: 'cap', trousers: '#5a4030' },
  B: { skin: '#bf8f6a', beard: '#2c2018', robe: '#ede5d2', robe2: '#2e4f7c', cloak: true, wrap: '#fbf7ee', wrapStyle: 'turban', trousers: '#4a4a52' },
  OA: { skin: '#b68a68', beard: '#dedad2', robe: '#a9784c', wrap: '#6a4a32', wrapStyle: 'cap', trousers: '#5a4030' },
  OB: { skin: '#b4886a', beard: '#eeeae2', robe: '#e6dfcd', robe2: '#3a5578', cloak: true, wrap: '#fbf7ee', wrapStyle: 'turban', trousers: '#4a4a52', staff: '#6a4a2e' },
  I1: { skin: '#b88a66', beard: '#3a2c22', robe: '#8f9a7a', wrap: '#e8e0d0', wrapStyle: 'ghutra', trousers: '#4a4a40' },
  I2: { skin: '#c09272', beard: '#2c241e', robe: '#9a6a5a', wrap: '#ddd6c6', wrapStyle: 'cap', trousers: '#4c4450' },
  I3: { skin: '#c49a78', beard: '#4a3a2e', robe: '#b6a184', robe2: '#6d5a48', cloak: true, wrap: '#efe8da', wrapStyle: 'turban', trousers: '#5a4a3c' },
  I4: { skin: '#b4865f', beard: '#2a2018', robe: '#7d7090', wrap: '#e4dccb', wrapStyle: 'turban', trousers: '#4c4450' },
  W1: { skin: '#c09272', beard: '#3a2c22', robe: '#e9e2d0', wrap: '#f4efe4', wrapStyle: 'turban', trousers: '#5a4a3c' },
  W2: { skin: '#b88a66', beard: '#5a4636', robe: '#6f7f96', wrap: '#ece4d2', wrapStyle: 'ghutra', trousers: '#4a4a52' },
  W3: { skin: '#c49a78', beard: '#2a2018', robe: '#d8cbb0', robe2: '#7a5a3e', cloak: true, wrap: '#f4efe4', wrapStyle: 'turban', trousers: '#5a4a3c' },
  W4: { skin: '#b4865f', beard: '#8a8378', robe: '#a08a6a', wrap: '#e8e0d0', wrapStyle: 'cap', trousers: '#4c4450' },
};
const PASS_LOOKS = [
  { skin: '#c09272', beard: '#3a2c22', robe: '#a8937a', wrap: '#e8e0d0', wrapStyle: 'turban', trousers: '#5a4a3c' },
  { skin: '#b88a66', beard: '#2c241e', robe: '#7f8b78', wrap: '#ddd6c6', wrapStyle: 'cap', trousers: '#4a4a40' },
  { skin: '#bf9070', beard: '#3c3026', robe: '#9c8062', wrap: '#e9e2d2', wrapStyle: 'turban', trousers: '#54463a', bundle: '#6e5a44' },
  { skin: '#b4865f', beard: '#2a2018', robe: '#9a6a5a', wrap: '#e4dccb', wrapStyle: 'cap', trousers: '#4c4450' },
];
const PASSERS = [
  { x0: -2300, t0: 5, v: 70, dir: 1, look: 0 }, { x0: -600, t0: 5, v: 64, dir: -1, look: 1 }, { x0: -1500, t0: 5, v: 76, dir: 1, look: 2 },
  { x0: 300, t0: 17, v: 74, dir: -1, look: 3 }, { x0: -1900, t0: 17, v: 80, dir: 1, look: 0 }, { x0: 1300, t0: 17, v: 70, dir: -1, look: 2 },
  { x0: -400, t0: 46, v: 60, dir: 1, look: 1 }, { x0: 1500, t0: 46, v: 66, dir: -1, look: 3 },
];
const PASS_ON = (t) => (t >= 5 && t < 12.6) || (t >= 17.4 && t < 26.8) || (t >= 46 && t < 50) || t >= 53.4;

// ------------------------------------------------------------------ the town square (world X)
const FACS = [
  { x0: -2740, w: 420, h: 470, col: '#d6b590', par: 'round', seed: 49, wins: [[100, -330, 'square'], [300, -330, 'square']], door: { x: 160, w: 96, h: 180, k: 'wood', col: '#7a5236' } },
  { x0: -2320, w: 440, h: 500, col: '#d2b18a', par: 'flat', seed: 50, wins: [[110, -370, 'arch'], [330, -370, 'arch']], door: { x: 170, w: 96, h: 180, k: 'wood', col: '#7a5236' } },
  { x0: -1880, w: 640, h: 540, col: '#cfa77c', par: 'crenel', seed: 51, kind: 'store', wins: [[110, -430, 'slit'], [530, -430, 'slit'], [320, -455, 'lattice', 170, 110]], door: { x: 230, w: 200, h: 262, k: 'anim', col: '#6a4a2c' } },
  { x0: -1240, w: 380, h: 470, col: '#d6b590', par: 'round', seed: 52, wins: [[100, -330, 'square'], [280, -330, 'square']], door: { x: 140, w: 96, h: 180, k: 'wood', col: '#865c3a' } },
  { x0: -860, w: 1120, h: 236, col: '#cba882', par: 'round', seed: 53, kind: 'wall' },
  { x0: 1160, w: 440, h: 500, col: '#d4b088', par: 'crenel', seed: 55, wins: [[110, -380, 'arch'], [330, -380, 'arch'], [220, -250, 'lattice', 140, 100]], door: { x: 170, w: 96, h: 180, k: 'wood', col: '#5e6a4a' } },
  { x0: 1600, w: 420, h: 450, col: '#dcc09a', par: 'flat', seed: 56, wins: [[110, -320, 'arch'], [310, -320, 'arch']], door: { x: 160, w: 96, h: 180, k: 'wood', col: '#7a5236' } },
  { x0: 2020, w: 460, h: 520, col: '#d2b08a', par: 'round', seed: 57, wins: [[120, -380, 'square'], [340, -380, 'square']], door: { x: 180, w: 100, h: 190, k: 'wood', col: '#7a5236' } },
];
const STORE = FACS[2];
const SDOOR = { x: STORE.x0 + STORE.door.x, w: STORE.door.w, h: STORE.door.h, col: STORE.door.col };
const MOSQUE = { x0: 260, w: 900, h: 420 };
const PORTAL = { x: MOSQUE.x0 + 450, w: 150, h: 300 };            // the open doorway (centre X)
const TREE = { X: -200, Y: BASE + 30 };
const MAT = { x0: -600, x1: 470, Y: GY - 30, Y0: GY - 64, Y1: GY + 40 };
const STACK = { x0: -1440, x1: -1300 };
const SAPLING = { X: 1110, Y: BASE + 30 };

// ------------------------------------------------------------------ time of day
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
const LAPSE = { a: 38.8, b: 46.0, f0: 0.66, f1: 5.66 };    // five days pass (and many more: the palm grows)
const SEG = [
  [0, 5.0, [[0, TOD.noon], [5.0, TOD.noon]]],
  [5.0, 12.6, [[5.0, TOD.morning2], [12.6, TOD.morning2]]],
  [12.6, 36.0, [[12.6, TOD.noon], [26.8, TOD.noon], [28.8, TOD.after]]],
  [36.0, LAPSE.a, [[36.0, TOD.after2], [38.8, TOD.after2]]],
];
const SEG2 = [[46.0, TOD.after2], [52.0, TOD.sunset], [60.0, TOD.sunset], [65.5, TOD.dusk]];
const PHASE_KF = [[0, TOD.night], [0.2, TOD.night], [0.27, TOD.dawn], [0.36, TOD.morning2], [0.5, TOD.noon], [0.64, TOD.after2], [0.72, TOD.sunset], [0.79, TOD.dusk], [0.86, TOD.night], [1, TOD.night]];
function phaseAt(t) { return K.lerp(LAPSE.f0, LAPSE.f1, K.ease.inOutSine(K.prog(t, LAPSE.a, LAPSE.b))); }
function tod(t) {
  for (const [, b, kf] of SEG) if (t < b) return K.palAt(t, kf);
  if (t < LAPSE.b) {
    const f = phaseAt(t) % 1, P = { ...K.palAt(f, PHASE_KF) };
    const s = (f - 0.25) / 0.5;
    P.sunX = K.lerp(0.04, 0.96, s); P.sunY = Math.sin(Math.PI * K.clamp(s)) * 1000 - 80; P.sunA = s > -0.05 && s < 1.05 ? 1 : 0;
    P.dir = s < 0.5 ? -1 : 1; P.shadowL = 0.6;
    return P;
  }
  return K.palAt(t, SEG2);
}
// the tree's shade moves with the sun: offset (world px) of the shade from under the canopy
function shadeShift(t, P) {
  if (t >= 36.0 && t < 38.8) return -330 - 50 * K.prog(t, 36, 38.8);
  if (t >= 32.4 && t < 36.0) return -120 - 200 * K.prog(t, 32.4, 36.0);
  if (t >= LAPSE.a && t < LAPSE.b) return P.sunA > 0.5 ? (0.5 - P.sunX) * 700 : 0;
  if (t >= 46) return -260 - 80 * K.prog(t, 46, 65);
  return -30;
}

// ------------------------------------------------------------------ shots
const look = (X, Y, z, sy, sx = 540, extra = {}) => ({ x: X, y: Y, z, hy: sy, cx: sx, ...extra });
const kk = (t, kf) => K.keys(t, kf, K.ease.inOutSine);
const SHOTS = [
  // 0 cover: the square at noon (A asleep under the tree, B walking on towards the mosque)
  { a: 0, b: 5.0, cam: (t) => look(K.lerp(356, 366, t / 5), GY, K.lerp(1.28, 1.34, K.ease.inOutSine(t / 5)), 1770) },
  // 1 morning at the storehouse: wide, slow push-in on the two men at work
  { a: 5.0, b: 12.6, fade: 0.9, cam: (t) => look(kk(t, [[5, -1330], [12.6, -1300]]), kk(t, [[5, GY], [12.6, GY - 0.22 * MH]]), kk(t, [[5, 0.95], [12.6, 1.38]]), kk(t, [[5, 1660], [12.6, 1470]])) },
  // 2 two-shot in the sun: the free afternoon ahead
  { a: 12.6, b: 17.4, cam: (t) => look(K.lerp(-1252, -1240, K.prog(t, 12.6, 17.4)), GY - 0.5 * MH, K.lerp(1.6, 1.74, K.ease.inOutSine(K.prog(t, 12.6, 17.4))), 1230) },
  // 3 wide pan over the square: they part
  { a: 17.4, b: 21.0, cam: (t) => look(kk(t, [[17.4, -1120], [21.0, -560]]), GY, 0.82, 1660) },
  // 4a the shade: A walks past the idle men
  { a: 21.0, b: 22.8, cam: (t) => look(kk(t, [[21, -300], [22.8, -250]]), GY, kk(t, [[21, 1.1], [22.8, 1.18]]), 1640) },
  // 4b closer: A lies down among them; B walks past in front
  { a: 22.8, b: 26.8, cam: (t) => look(kk(t, [[22.8, 30], [26.8, 70]]), GY - 0.12 * MH, kk(t, [[22.8, 1.42], [26.8, 1.6]]), 1500) },
  // 5a travelling: B at the mosque steps
  { a: 26.8, b: 28.8, cam: (t) => look(Math.min(wX('B', t) + 120, 760), GY - 0.1 * MH, kk(t, [[26.8, 1.02], [28.8, 1.12]]), 1600) },
  // 5b inside: B joins the row; takbir; bowing
  { a: 28.8, b: 31.4, fade: 0.5, inside: 1, cam: (t) => look(kk(t, [[28.8, 60], [31.4, 110]]), GY - 0.36 * MH, kk(t, [[28.8, 1.2], [31.4, 1.32]]), 1360, 540, { inside: 1 }) },
  // 5c inside, higher and wider: the prostration
  { a: 31.4, b: 32.4, inside: 1, cam: (t) => look(150, GY - 0.12 * MH, K.lerp(0.98, 1.02, K.prog(t, 31.4, 32.4)), 1300, 540, { inside: 1 }) },
  // 6a inside, afternoon: B reads; the sun shafts slide over the carpet
  { a: 32.4, b: 36.0, fade: 0.8, inside: 1, cam: (t) => look(kk(t, [[32.4, -250], [36.0, -236]]), GY - 0.42 * MH, kk(t, [[32.4, 1.55], [36.0, 1.82]]), 1240, 540, { inside: 1 }) },
  // 6b the shade has moved off A: he sleeps in the sun
  { a: 36.0, b: 38.8, cam: (t) => look(kk(t, [[36, 150], [38.8, 170]]), GY - 0.18 * MH, kk(t, [[36, 1.5], [38.8, 1.62]]), 1450) },
  // 7 time-lapse over the square
  { a: 38.8, b: 46.0, fade: 0.7, cam: (t) => look(300, GY, kk(t, [[38.8, 0.66], [46, 0.62]]), 1690) },
  // 8a years later: old B walks in slowly; old A under the tree
  { a: 46.0, b: 50.0, fade: 1.0, cam: (t) => look(kk(t, [[46, -330], [50, -200]]), GY - 0.05 * MH, kk(t, [[46, 1.0], [50, 1.1]]), 1640) },
  // 8b medium on old A: he tries to rise and cannot
  { a: 50.0, b: 53.4, cam: (t) => look(kk(t, [[50, 150], [53.4, 140]]), GY - 0.3 * MH, kk(t, [[50, 1.85], [53.4, 2.05]]), 1320) },
  // 8c old B reaches the mosque steps
  { a: 53.4, b: 55.4, cam: (t) => look(kk(t, [[53.4, 560], [55.4, 600]]), GY - 0.2 * MH, kk(t, [[53.4, 1.3], [55.4, 1.2]]), 1500) },
  // 9 sunset: pull back over the square (the hadith page and the source come over this shot)
  { a: 55.4, b: 1e9, fade: 0.8, cam: (t) => look(kk(t, [[55.4, 330], [65.5, 300]]), GY, kk(t, [[55.4, 0.86], [65.5, 0.64]]), kk(t, [[55.4, 1690], [65.5, 1760]])) },
];
function shotAt(t) { for (let i = SHOTS.length - 1; i >= 0; i--) if (t >= SHOTS[i].a) return i; return 0; }
function camAt(t) { const c = SHOTS[shotAt(t)].cam(t); c.hz = c.hy + (-40 - c.y) * c.z; return c; }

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
  MOSQ = paintMosque();
  let X = -3600, i = 0;
  while (X < 4200) {
    const r = K.rnd(i, 3);
    let type = r < 0.5 ? 'house' : r < 0.8 ? 'palm' : 'house2';
    if (i === 9 || i === 33) type = 'minaret';
    if (i === 6 || i === 21 || i === 28) type = 'dome';
    const w = type === 'palm' ? 60 : type === 'minaret' ? 230 : K.rr(i, 4, 140, 260);
    MID.push({ X, w, h: type === 'palm' ? K.rr(i, 5, 260, 380) : type === 'minaret' ? 150 : K.rr(i, 5, 120, 300), type, k: K.rr(i, 6, -0.07, 0.07), i });
    X += (type === 'palm' ? K.rr(i, 7, 50, 140) : w * K.rr(i, 8, 0.75, 1.05));
    i++;
  }
  for (const [lit, sh] of [['#fffaf2', '#c3cddd'], ['#ffdcb0', '#c08a96'], ['#334070', '#151c3c']]) {
    const [c, x] = K.mk(2400, 820);
    for (let i = 0; i < 15; i++) {
      const cx = K.rnd(i, 511) * 2400, cy = 140 + Math.pow(K.rnd(i, 512), 0.8) * 600, L = 260 + K.rnd(i, 513) * 520, T = 26 + K.rnd(i, 514) * 40 * (cy / 820 + 0.4);
      for (let k = 0; k < 60; k++) {
        const u = K.rnd(i * 97 + k, 505) - 0.5, v = K.rnd(i * 97 + k, 506), dx = u * L, bump = Math.cos(u * Math.PI) * T;
        const yy = cy - v * bump, col = K.mix(sh, lit, Math.pow(v, 0.7));
        for (const ox of [0, 2400, -2400]) K.dab(x, cx + dx + ox, yy, 50 + K.rnd(i * 97 + k, 507) * 140 * Math.cos(u * 2.6), 6 + 14 * K.rnd(i * 97 + k, 508), (K.rnd(i * 97 + k, 509) - 0.5) * 0.06, col, 0.35, i * 1000 + k, 4);
      }
    }
    CLOUD.push(c);
  }
  for (let j = 0; j < 60; j++) FARP.push({ X: -3600 + j * 150 + K.rr(j, 9, -40, 40), h: K.rr(j, 10, 70, 140), i: j });
  CANOPY = [paintCanopy('#5e7a3e', '#3e5a2a', '#88a050'), paintCanopy('#4a5a36', '#2e3a22', '#a08a4a')];
  INSIDE = paintInside();
}

// ------------------------------------------------------------------ painting (facades: shared town painter)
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

// the mosque: whitewashed wall, a tall portal with an open doorway, a dome behind, a minaret (painted once)
function paintMosque() {
  const { x0, w, h } = MOSQUE, pad = 60, top = 1180;
  const [c, x] = K.mk((w + 2 * pad) * PS, (top + 8) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, top * PS);       // origin: bottom-left of the wall (on BASE)
  const wall = '#e8dcc0', wallD = '#cdbb98', tile = '#2f6a7a', gold = '#c9a457';
  // minaret (behind the wall, right): square base, octagonal shaft, balcony, lantern, cap
  const mx = 760;
  x.fillStyle = K.shade(wall, -0.02); x.fillRect(mx - 52, -720, 104, 720);
  x.fillStyle = K.shade(wall, -0.14); x.fillRect(mx + 16, -720, 36, 720);
  x.fillStyle = K.shade(wall, 0.03); x.fillRect(mx - 38, -1000, 76, 290);
  x.fillStyle = K.shade(wall, -0.12); x.fillRect(mx + 10, -1000, 28, 290);
  x.fillStyle = tile; x.fillRect(mx - 40, -870, 80, 10); x.fillRect(mx - 40, -790, 80, 10);
  x.fillStyle = K.shade(wall, 0.06); x.fillRect(mx - 62, -1018, 124, 18);
  for (let k = -3; k <= 3; k++) { x.beginPath(); x.moveTo(mx + k * 16 - 6, -1000); x.lineTo(mx + k * 16 + 6, -1000); x.lineTo(mx + k * 16, -984); x.closePath(); x.fill(); }
  x.fillRect(mx - 60, -1046, 5, 30); x.fillRect(mx + 55, -1046, 5, 30); x.fillRect(mx - 62, -1050, 124, 6);
  x.fillStyle = K.shade(wall, 0.02); x.fillRect(mx - 26, -1120, 52, 74);
  x.fillStyle = '#6a4a30'; for (const dx of [-12, 8]) { x.beginPath(); x.roundRect(mx + dx - 4, -1104, 10, 34, [5, 5, 0, 0]); x.fill(); }
  x.fillStyle = K.shade(wall, 0.05); x.beginPath(); x.moveTo(mx - 32, -1120); x.quadraticCurveTo(mx - 26, -1158, mx, -1176); x.quadraticCurveTo(mx + 26, -1158, mx + 32, -1120); x.closePath(); x.fill();
  // dome (behind the wall, left of the portal)
  const dx = 230, dr = 170;
  x.fillStyle = K.shade(wall, -0.04); x.fillRect(dx - dr - 14, -h - 60, 2 * dr + 28, 70);
  const dg = x.createLinearGradient(dx - dr, 0, dx + dr, 0); dg.addColorStop(0, K.shade(wall, 0.1)); dg.addColorStop(0.6, wall); dg.addColorStop(1, K.shade(wall, -0.2));
  x.fillStyle = dg; x.beginPath(); x.moveTo(dx - dr, -h - 58);
  x.bezierCurveTo(dx - dr, -h - 58 - dr * 1.05, dx - dr * 0.25, -h - 58 - dr * 1.25, dx, -h - 58 - dr * 1.42);
  x.bezierCurveTo(dx + dr * 0.25, -h - 58 - dr * 1.25, dx + dr, -h - 58 - dr * 1.05, dx + dr, -h - 58); x.closePath(); x.fill();
  x.strokeStyle = K.rgba('#8a7454', 0.35); x.lineWidth = 2;
  for (let k = -2; k <= 2; k++) { x.beginPath(); x.moveTo(dx + k * dr * 0.36, -h - 58); x.quadraticCurveTo(dx + k * dr * 0.2, -h - 58 - dr * 1.1, dx, -h - 58 - dr * 1.4); x.stroke(); }
  x.fillStyle = gold; x.fillRect(dx - 3, -h - 58 - dr * 1.42 - 40, 6, 42); x.beginPath(); x.arc(dx, -h - 58 - dr * 1.42 - 24, 7, 0, K.TAU); x.fill();
  // the wall
  const g = x.createLinearGradient(0, -h, 0, 0); g.addColorStop(0, K.shade(wall, 0.06)); g.addColorStop(0.7, wall); g.addColorStop(1, wallD);
  x.fillStyle = g; x.fillRect(0, -h, w, h + 4);
  x.save(); x.beginPath(); x.rect(0, -h, w, h + 4); x.clip();
  for (let i = 0; i < (w * h) / 300; i++) K.dab(x, K.rnd(i, 61) * w, -K.rnd(i, 62) * h, 18 + K.rnd(i, 63) * 60, 3 + K.rnd(i, 64) * 6, (K.rnd(i, 65) - 0.5) * 0.2, K.shade(wall, (K.rnd(i, 66) - 0.5) * 0.12), 0.3, i + 9000, 3);
  const gg = x.createLinearGradient(0, -60, 0, 0); gg.addColorStop(0, K.rgba('#3a2414', 0)); gg.addColorStop(1, K.rgba('#3a2414', 0.25));
  x.fillStyle = gg; x.fillRect(0, -60, w, 64);
  x.restore();
  // stepped merlons along the top
  x.fillStyle = K.shade(wall, 0.04); x.fillRect(-4, -h - 8, w + 8, 12);
  for (let u = 8; u < w - 20; u += 34) { x.fillRect(u, -h - 24, 22, 18); x.fillRect(u + 5, -h - 34, 12, 12); }
  // windows: pointed arches with a lattice
  for (const wx of [90, 200, 690, 830]) {
    x.fillStyle = K.shade(wall, -0.1); x.beginPath(); x.moveTo(wx - 26, -170); x.lineTo(wx - 26, -260); x.quadraticCurveTo(wx - 24, -300, wx, -318); x.quadraticCurveTo(wx + 24, -300, wx + 26, -260); x.lineTo(wx + 26, -170); x.closePath(); x.fill();
    x.fillStyle = '#2a1e16'; x.beginPath(); x.moveTo(wx - 19, -176); x.lineTo(wx - 19, -258); x.quadraticCurveTo(wx - 17, -290, wx, -304); x.quadraticCurveTo(wx + 17, -290, wx + 19, -258); x.lineTo(wx + 19, -176); x.closePath(); x.fill();
    x.save(); x.clip(); x.strokeStyle = '#7a5a3c'; x.lineWidth = 2;
    for (let u = -60; u < 60; u += 9) { x.beginPath(); x.moveTo(wx + u, -176); x.lineTo(wx + u + 40, -304); x.stroke(); x.beginPath(); x.moveTo(wx + u + 40, -176); x.lineTo(wx + u, -304); x.stroke(); }
    x.restore();
    WINS.push({ X: x0 + wx, Y: BASE - 240, w: 34, h: 110, lit: true, k: K.rnd(wx, 7), kind: 'mosque', house: 'mosque' });
  }
  // the portal (pishtaq): a projecting frame taller than the wall, a tiled band, the deep pointed recess, the doorway
  const px0 = 300, px1 = 600, ph = 560, cx = 450;
  x.fillStyle = K.rgba('#2a1a10', 0.18); x.fillRect(px1, -ph + 10, 14, ph);
  x.fillStyle = K.shade(wall, 0.08); x.fillRect(px0, -ph, px1 - px0, ph + 4);
  x.fillStyle = K.shade(wall, 0.1); x.fillRect(px0 - 6, -ph - 10, px1 - px0 + 12, 14);
  for (let u = px0; u < px1 - 10; u += 30) { x.fillRect(u + 4, -ph - 26, 20, 18); }
  const arch = (hw, top, bot) => { x.beginPath(); x.moveTo(cx - hw, bot); x.lineTo(cx - hw, top + hw * 1.1); x.quadraticCurveTo(cx - hw * 0.95, top + hw * 0.25, cx, top); x.quadraticCurveTo(cx + hw * 0.95, top + hw * 0.25, cx + hw, top + hw * 1.1); x.lineTo(cx + hw, bot); x.closePath(); };
  arch(124, -500, 4); x.fillStyle = tile; x.fill();
  // a geometric border on the tiles (small gold diamonds)
  x.fillStyle = gold;
  for (let v = -470; v < 0; v += 26) for (const sx of [cx - 116, cx + 116]) { x.beginPath(); x.moveTo(sx, v - 7); x.lineTo(sx + 6, v); x.lineTo(sx, v + 7); x.lineTo(sx - 6, v); x.closePath(); x.fill(); }
  arch(106, -478, 4); x.fillStyle = K.shade(wall, -0.18); x.fill();
  // muqarnas-like steps at the top of the recess
  x.save(); arch(106, -478, 4); x.clip();
  for (let r = 0; r < 4; r++) for (let k = -4 + r; k <= 4 - r; k++) {
    x.fillStyle = K.shade(wall, -0.06 - 0.05 * ((k + r) % 2)); x.beginPath(); x.ellipse(cx + k * 24, -420 + r * 26, 12, 16, 0, Math.PI, 0); x.fill();
  }
  const rg = x.createLinearGradient(0, -420, 0, 0); rg.addColorStop(0, K.rgba('#000000', 0.22)); rg.addColorStop(1, K.rgba('#000000', 0.05));
  x.fillStyle = rg; x.fillRect(cx - 110, -480, 220, 484);
  x.restore();
  // the open doorway: warm light inside
  const dw = PORTAL.w / 2, dh = PORTAL.h;
  x.fillStyle = K.shade(wall, -0.3); x.beginPath(); x.moveTo(cx - dw - 8, 2); x.lineTo(cx - dw - 8, -dh + dw); x.quadraticCurveTo(cx - dw, -dh - 10, cx, -dh - 24); x.quadraticCurveTo(cx + dw, -dh - 10, cx + dw + 8, -dh + dw); x.lineTo(cx + dw + 8, 2); x.closePath(); x.fill();
  const ig = x.createLinearGradient(0, -dh, 0, 0); ig.addColorStop(0, '#5a3a22'); ig.addColorStop(0.6, '#9a6a3a'); ig.addColorStop(1, '#c89058');
  x.fillStyle = ig; x.beginPath(); x.moveTo(cx - dw, 2); x.lineTo(cx - dw, -dh + dw); x.quadraticCurveTo(cx - dw * 0.9, -dh, cx, -dh - 14); x.quadraticCurveTo(cx + dw * 0.9, -dh, cx + dw, -dh + dw); x.lineTo(cx + dw, 2); x.closePath(); x.fill();
  // inside: a far arch and a hanging lamp glimpsed through the door
  x.fillStyle = K.rgba('#3a2414', 0.35); x.beginPath(); x.moveTo(cx - 40, 0); x.lineTo(cx - 40, -150); x.quadraticCurveTo(cx, -200, cx + 40, -150); x.lineTo(cx + 40, 0); x.closePath(); x.fill();
  x.fillStyle = '#ffd890'; x.beginPath(); x.ellipse(cx, -210, 9, 12, 0, 0, K.TAU); x.fill();
  // two wooden door leaves folded open against the jambs
  x.fillStyle = '#5a3a22'; x.fillRect(cx - dw - 30, -dh + 40, 22, dh - 40); x.fillRect(cx + dw + 8, -dh + 40, 22, dh - 40);
  x.fillStyle = '#c9a868'; for (const sx of [cx - dw - 19, cx + dw + 19]) for (let v = -dh + 60; v < -10; v += 40) { x.beginPath(); x.arc(sx, v, 2.4, 0, K.TAU); x.fill(); }
  return { c, pad, top, X0: x0 - pad, Y0: BASE - top, w: w + 2 * pad, h: top + 8 };
}
// the big shade tree: a wide crown of leaf clusters (two colourings: young / old), painted once
function paintCanopy(base, dark, lit) {
  const W2 = 1240, H2 = 560, [c, x] = K.mk(W2, H2);
  for (let i = 0; i < 520; i++) {
    const u = K.rnd(i, 701), v = K.rnd(i, 702);
    const cx = 60 + u * (W2 - 120), cy = 70 + v * (H2 - 140);
    const ex = (cx - W2 / 2) / (W2 / 2), ey = (cy - H2 * 0.5) / (H2 * 0.5);
    if (ex * ex + ey * ey * 1.15 > 1) continue;
    const r = 26 + K.rnd(i, 703) * 46, col = v < 0.35 ? K.mix(base, lit, 0.5 * K.rnd(i, 704)) : v > 0.7 ? K.mix(dark, base, K.rnd(i, 705) * 0.6) : K.mix(base, dark, K.rnd(i, 706) * 0.5);
    x.fillStyle = col; x.globalAlpha = 0.85;
    x.beginPath(); x.ellipse(cx, cy, r * 1.25, r * 0.85, (K.rnd(i, 707) - 0.5) * 0.6, 0, K.TAU); x.fill();
  }
  x.globalAlpha = 1;
  x.globalCompositeOperation = 'source-atop';
  const g = x.createLinearGradient(0, 0, 0, H2); g.addColorStop(0, K.rgba('#fff6c8', 0.18)); g.addColorStop(0.6, K.rgba('#000000', 0)); g.addColorStop(1, K.rgba('#000000', 0.3));
  x.fillStyle = g; x.fillRect(0, 0, W2, H2);
  x.globalCompositeOperation = 'source-over';
  return c;
}
// the mosque inside: arcade, carpet with rows, mihrab, lamps (painted once; light shafts are drawn per frame)
function paintInside() {
  const W2 = 3000, H2 = 2000, [c, x] = K.mk(W2, H2), X0 = -1500, Y0 = BASE - 1300;   // world rect
  const wy = (Y) => Y - Y0, wx = (X) => X - X0;
  const wall = '#eadfc6', deep = '#b9a27e';
  x.fillStyle = wall; x.fillRect(0, 0, W2, wy(BASE));
  for (let i = 0; i < 2200; i++) K.dab(x, K.rnd(i, 801) * W2, K.rnd(i, 802) * wy(BASE), 20 + K.rnd(i, 803) * 60, 3 + K.rnd(i, 804) * 6, 0, K.shade(wall, (K.rnd(i, 805) - 0.5) * 0.1), 0.28, i + 12000, 3);
  // arcade: pointed arches between columns
  for (let k = 0; k < 11; k++) {
    const X = -1500 + k * 300, a = wx(X + 30), b = wx(X + 270), top = wy(BASE - 500), spring = wy(BASE - 340);
    x.fillStyle = deep; x.beginPath(); x.moveTo(a, wy(BASE)); x.lineTo(a, spring); x.quadraticCurveTo(a + 10, top + 40, (a + b) / 2, top); x.quadraticCurveTo(b - 10, top + 40, b, spring); x.lineTo(b, wy(BASE)); x.closePath(); x.fill();
    const g = x.createLinearGradient(0, top, 0, wy(BASE)); g.addColorStop(0, K.rgba('#3a2414', 0.35)); g.addColorStop(1, K.rgba('#3a2414', 0.08));
    x.fillStyle = g; x.fill();
    // a small high window in the deep wall behind each arch
    x.fillStyle = '#f6e2b0'; x.beginPath(); x.roundRect((a + b) / 2 - 14, top + 70, 28, 56, [14, 14, 2, 2]); x.fill();
    // the arch's voussoirs (alternating stones)
    for (let s = 0; s < 13; s++) {
      const u = s / 12, px = K.lerp(a, b, u), py = spring - Math.sin(Math.PI * u) * (spring - top) - 10;
      x.fillStyle = s % 2 ? '#b8784a' : '#efe4cc'; x.beginPath(); x.arc(px, py, 9, 0, K.TAU); x.fill();
    }
    // column: shaft, capital, base
    const cx = wx(X);
    x.fillStyle = '#d8c8a8'; x.fillRect(cx - 18, spring, 36, wy(BASE) - spring);
    x.fillStyle = K.rgba('#6a5034', 0.2); x.fillRect(cx + 4, spring, 14, wy(BASE) - spring);
    x.fillStyle = '#c9b48e'; x.fillRect(cx - 28, spring - 16, 56, 18); x.fillRect(cx - 26, wy(BASE) - 20, 52, 20);
  }
  // frieze band and high lattice windows above the arcade
  x.fillStyle = '#2f6a7a'; x.fillRect(0, wy(BASE - 560), W2, 18);
  x.fillStyle = '#c9a457'; for (let u = 10; u < W2; u += 28) { x.beginPath(); x.moveTo(u, wy(BASE - 551) - 6); x.lineTo(u + 6, wy(BASE - 551)); x.lineTo(u, wy(BASE - 551) + 6); x.lineTo(u - 6, wy(BASE - 551)); x.closePath(); x.fill(); }
  for (let k = 0; k < 10; k++) {
    const X = -1350 + k * 300, cx = wx(X), y0 = wy(BASE - 760);
    x.fillStyle = '#3a2a1c'; x.beginPath(); x.roundRect(cx - 34, y0, 68, 130, [34, 34, 2, 2]); x.fill();
    x.fillStyle = '#f8e6b8'; x.save(); x.beginPath(); x.roundRect(cx - 28, y0 + 6, 56, 118, [28, 28, 2, 2]); x.clip(); x.fillRect(cx - 30, y0, 60, 130);
    x.strokeStyle = '#6a4a30'; x.lineWidth = 3; for (let u = -80; u < 80; u += 12) { x.beginPath(); x.moveTo(cx + u, y0); x.lineTo(cx + u + 60, y0 + 130); x.stroke(); x.beginPath(); x.moveTo(cx + u + 60, y0); x.lineTo(cx + u, y0 + 130); x.stroke(); }
    x.restore();
  }
  // the mihrab niche (the direction the rows face), right part of the wall
  const mx = wx(760), my = wy(BASE);
  x.fillStyle = '#2f6a7a'; x.beginPath(); x.moveTo(mx - 96, my); x.lineTo(mx - 96, my - 300); x.quadraticCurveTo(mx - 90, my - 400, mx, my - 440); x.quadraticCurveTo(mx + 90, my - 400, mx + 96, my - 300); x.lineTo(mx + 96, my); x.closePath(); x.fill();
  x.fillStyle = '#c9a457'; x.beginPath(); x.moveTo(mx - 82, my); x.lineTo(mx - 82, my - 296); x.quadraticCurveTo(mx - 76, my - 384, mx, my - 420); x.quadraticCurveTo(mx + 76, my - 384, mx + 82, my - 296); x.lineTo(mx + 82, my); x.closePath(); x.fill();
  const ng = x.createLinearGradient(0, my - 400, 0, my); ng.addColorStop(0, '#8a6a46'); ng.addColorStop(1, '#c9ad80');
  x.fillStyle = ng; x.beginPath(); x.moveTo(mx - 66, my); x.lineTo(mx - 66, my - 290); x.quadraticCurveTo(mx - 60, my - 366, mx, my - 398); x.quadraticCurveTo(mx + 60, my - 366, mx + 66, my - 290); x.lineTo(mx + 66, my); x.closePath(); x.fill();
  for (let r = 0; r < 3; r++) for (let k = -2 + r; k <= 2 - r; k++) { x.fillStyle = K.rgba('#5a3e26', 0.25 + 0.1 * ((k + r) % 2)); x.beginPath(); x.ellipse(mx + k * 22, my - 330 + r * 22, 11, 14, 0, Math.PI, 0); x.fill(); }
  // the carpet: red with lighter row bands (the prayer rows), seen in depth
  const fy0 = wy(BASE);
  x.fillStyle = '#8e2f2a'; x.fillRect(0, fy0, W2, H2 - fy0);
  for (let i = 0; i < 1600; i++) K.dab(x, K.rnd(i, 811) * W2, fy0 + K.rnd(i, 812) * (H2 - fy0), 30 + K.rnd(i, 813) * 60, 2 + K.rnd(i, 814) * 4, 0, K.shade('#8e2f2a', (K.rnd(i, 815) - 0.5) * 0.16), 0.3, i + 15000, 3);
  for (const Y of [BASE + 18, BASE + 52, BASE + 96, BASE + 152, BASE + 222]) {
    x.fillStyle = K.rgba('#e2b866', 0.55); x.fillRect(0, wy(Y), W2, 3 + (Y - BASE) * 0.03);
    x.fillStyle = K.rgba('#3a120e', 0.35); x.fillRect(0, wy(Y) + 4 + (Y - BASE) * 0.03, W2, 2 + (Y - BASE) * 0.02);
  }
  const sh = x.createLinearGradient(0, fy0, 0, fy0 + 40); sh.addColorStop(0, K.rgba('#1a0a06', 0.45)); sh.addColorStop(1, K.rgba('#1a0a06', 0));
  x.fillStyle = sh; x.fillRect(0, fy0, W2, 40);
  return { c, X0, Y0, w: W2, h: H2 };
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
const SEAT = 0;
const LYING = Math.PI / 2;
// story time of the actors: the cover (t < 5) shows a slowed moment of shot 4b (A asleep, B walking on)
const storyT = (t) => (t < 5.0 ? 27.25 + 0.1 * t : t);
const SHOULDER = [0.05, -0.88];
// a sack carried: returns its local position (relative to the figure) for the carry phases
function sackLift(t, bend0, lift0, turn0, step0, heave0) {
  // phases: rest on the ground in front, bend & grip, lift to the shoulder, turn, step, heave onto the stack
  const grip = io(t, bend0, bend0 + 0.8), lift = io(t, lift0, lift0 + 0.8), heave = io(t, heave0, heave0 + 0.45);
  return { grip, lift, heave };
}
// A: orange robe, brown cap (the one who sleeps the free afternoon away)
function stateA(t0) {
  const t = storyT(t0);
  const a = { who: 'A', X: -1200, Y: GY, sc: 1, facing: 1, look: LOOK.A, on: true };
  let lean = 0.01, head = breathe(t0), hands = [REST[0], REST[1].slice()];
  if (t < 12.6) {
    // the morning work: bend, lift the sack to the shoulder, turn, step to the stack, heave it up; dust the hands
    const { grip, lift, heave } = sackLift(t, 5.6, 6.4, 7.2, 7.7, 8.4);
    const tr = turn(t, 7.2, 1, -1, 0.45);
    a.facing = t < 9.2 ? tr : turn(t, 9.2, -1, 1, 0.4);
    const stp = io(t, 7.7, 8.4); a.X = K.lerp(-1200, -1285, stp);
    if (t > 7.7 && t < 8.4) { const p = K.walkPose((t - 7.7) * 0.5, { lean: 0.05 }); p.hands = [SHOULDER, [SHOULDER[0] + 0.03, SHOULDER[1] + 0.02]]; return { ...a, pose: p, sack: 'carry' }; }
    if (t >= 9.2) a.X = -1285;
    const down = [0.24, -0.1];
    let hf = mixP(REST[0], down, grip), hn = mixP(REST[1], [down[0] + 0.03, down[1]], grip);
    hf = mixP(hf, SHOULDER, lift); hn = mixP(hn, [SHOULDER[0] + 0.03, SHOULDER[1] + 0.02], lift);
    const up = [0.24, -1.02];
    hf = mixP(hf, up, heave); hn = mixP(hn, [up[0] + 0.02, up[1]], heave);
    const drop = io(t, 8.95, 9.5); hf = mixP(hf, REST[0], drop); hn = mixP(hn, REST[1], drop);
    lean = 0.75 * grip * (1 - lift) + 0.08 * heave * (1 - drop) - 0.05 * heave * (1 - drop);
    head += 0.2 * grip * (1 - lift) - 0.12 * heave * (1 - drop);
    // dusting the hands, then the back of the hand across the brow
    const dust = pulse(t, 9.9, 10.05, 10.55, 10.75), clap = Math.abs(Math.sin((t - 9.95) * Math.PI * 3.4)) * dust;
    hf = mixP(hf, [0.12, -0.58 + 0.03 * clap], dust); hn = mixP(hn, [0.16 - 0.04 * clap, -0.6], dust);
    const brow = pulse(t, 11.0, 11.35, 11.8, 12.2); hn = mixP(hn, [0.1, -0.93], brow); head += -0.06 * brow;
    hands = [hf, hn];
    const sack = t < lift0(6.4) ? 'ground' : t < 8.85 ? 'carry' : null;
    a.pose = K.standPose({ lean, hands, headTilt: head });
    return { ...a, sack, sackGround: [-1130, GY - 6], sackFly: t >= 8.85 && t < 9.25 ? K.prog(t, 8.85, 9.25) : null };
  }
  if (t < 17.4) {
    // in the sun: a long stretch, a look at the square, a small wave as they part
    a.X = -1330; a.facing = 1;
    const st = pulse(t, 13.2, 13.9, 14.5, 15.1);
    hands = [mixP(REST[0], [-0.04, -1.12], st), mixP(REST[1], [0.02, -1.13], st)];
    lean = -0.13 * st; head += -0.24 * st + 0.04 * pulse(t, 15.4, 15.8, 16.2, 16.5);
    const wave = pulse(t, 16.5, 16.8, 17.0, 17.3); hands[1] = mixP(hands[1], [0.14, -0.98 + 0.03 * Math.sin(t * 14)], wave);
  } else if (t < 22.8) {
    const ws = walkState('A', t); a.X = ws.X; a.Y = GY; a.facing = 1;
    if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.05 }) };
    head += 0.06 * Math.sin(t * 0.8);
  } else if (t < LAPSE.a) {
    // lying on the mat in the shade, his head to the right: a yawn and a stretch, hands behind his head
    // in the afternoon the sun reaches him: he lifts an arm over his face and sleeps on
    a.X = -20; a.Y = GY + 24; a.lie = true; a.facing = 1; a.sc = 1.0;
    a.stretch = pulse(t, 22.9, 23.4, 23.9, 24.5); a.armOver = io(t, 36.7, 37.3); a.breath = Math.sin(t0 * 1.6);
    a.pose = K.standPose({});
    return a;
  } else if (t < 46.0) {
    a.on = false; a.pose = K.standPose({}); return a;
  } else {
    // years later: old A sits alone under the same tree; he watches old B pass, grips his staff, tries to rise, cannot
    a.look = LOOK.OA; a.X = 60; a.Y = GY + 18; a.facing = 1;
    const grip = io(t, 51.4, 51.9), push = pulse(t, 51.95, 52.5, 52.8, 53.35), low = io(t, 53.2, 53.9);
    const tremble = 0.005 * Math.sin(t0 * 23) * (0.4 + grip);
    const staffTop = [0.3, -0.6];
    const hn = [staffTop[0] - 0.005, staffTop[1] + 0.1 + tremble - 0.04 * push];
    const hf = mixP([0.16, -0.17], [staffTop[0] - 0.01, staffTop[1] + 0.03 + tremble - 0.04 * push], grip);
    const watch = K.clamp((wX('OB', t) - 60) / 500, -0.5, 0.6);
    lean = 0.1 + 0.18 * push - 0.03 * low; head = 0.1 - 0.08 * watch * (1 - grip) - 0.06 * push + 0.26 * low + breathe(t0);
    a.pose = K.sitPose({ seat: 0, lean, hands: [hf, hn], headTilt: head });
    a.staff = { base: [0.36, 0], top: staffTop, tremble };
    return a;
  }
  a.pose = K.standPose({ lean, hands, headTilt: head });
  return a;
}
function lift0(x) { return x; }
// B: cream robe, blue cloak, white turban (the one who uses his health and his free time)
function stateB(t0) {
  const t = storyT(t0);
  const a = { who: 'B', X: -1100, Y: GY, sc: 1, facing: 1, look: LOOK.B, on: true, inside: false };
  let lean = 0.01, head = breathe(t0, 1.3), hands = [REST[0], REST[1].slice()];
  if (t < 12.6) {
    const tr = turn(t, 8.0, 1, -1, 0.45);
    a.facing = tr;
    const grip = io(t, 6.4, 7.2), lift = io(t, 7.2, 8.0), heave = io(t, 9.2, 9.65), drop = io(t, 9.7, 10.1);
    a.X = K.lerp(-1100, -1190, io(t, 8.5, 9.2));
    if (t > 8.5 && t < 9.2) { const p = K.walkPose((t - 8.5) * 0.45, { lean: 0.05 }); p.hands = [SHOULDER, [SHOULDER[0] + 0.03, SHOULDER[1] + 0.02]]; return { ...a, pose: p, sack: 'carry' }; }
    if (t >= 10.1) {
      // he walks to the storehouse door and swings it shut
      const ws = walkState('B', t); a.X = ws.X; a.facing = -1;
      if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.05 }) };
      const push = io(t, 11.15, 11.75), back = io(t, 12.0, 12.4);
      hands = [REST[0], mixP(REST[1], [0.26, -0.62], push * (1 - back))];
      lean = 0.08 * push * (1 - back);
      if (t > 12.0) a.facing = turn(t, 12.0, -1, 1, 0.4);
      a.pose = K.standPose({ lean, hands, headTilt: head });
      return a;
    }
    const down = [0.24, -0.1], up = [0.24, -1.02];
    let hf = mixP(REST[0], down, grip), hn = mixP(REST[1], [down[0] + 0.03, down[1]], grip);
    hf = mixP(hf, SHOULDER, lift); hn = mixP(hn, [SHOULDER[0] + 0.03, SHOULDER[1] + 0.02], lift);
    hf = mixP(hf, up, heave); hn = mixP(hn, [up[0] + 0.02, up[1]], heave);
    hf = mixP(hf, REST[0], drop); hn = mixP(hn, REST[1], drop);
    lean = 0.75 * grip * (1 - lift) + 0.03 * heave * (1 - drop); head += 0.2 * grip * (1 - lift) - 0.12 * heave * (1 - drop);
    a.pose = K.standPose({ lean, hands: [hf, hn], headTilt: head });
    const sack = t < 7.2 ? 'ground' : t < 9.65 ? 'carry' : null;
    return { ...a, sack, sackGround: [-1030, GY - 6], sackFly: t >= 9.65 && t < 10.05 ? K.prog(t, 9.65, 10.05) : null };
  }
  if (t < 17.4) {
    // he looks up at the high sun, shading his eyes: the whole afternoon is free; a nod, and they part
    a.X = -1175; a.facing = -1;
    const shadeE = pulse(t, 13.7, 14.1, 15.2, 15.6), nod = pulse(t, 16.1, 16.3, 16.4, 16.6);
    a.facing = t < 13.3 ? -1 : t < 15.7 ? turn(t, 13.3, -1, 1, 0.4) : turn(t, 15.7, 1, -1, 0.4);
    hands[1] = mixP(REST[1], [0.135, -0.975], shadeE);
    head += -0.2 * shadeE + 0.12 * nod;
  } else if (t < 27.05) {
    const ws = walkState('B', t); a.X = ws.X; a.Y = GY; a.facing = 1;
    if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.07 }) };
    if (ws.before) { a.facing = 1; head += 0.03 * Math.sin(t); }
  } else if (t < 28.8) {
    // up the mosque steps and in through the portal
    const u = io(t, 27.05, 28.3);
    a.X = K.lerp(wX('B', 27.05), PORTAL.x, u); a.Y = K.lerp(GY, DOORLANE.Y, u); a.sc = K.lerp(1, DOORLANE.sc, u); a.facing = 1; a.dim = io(t, 28.0, 28.6); a.alpha = 1 - io(t, 28.15, 28.65); a.on = a.alpha > 0.01;
    return { ...a, pose: K.walkPose(4 + (t - 27.05) * 0.55, { lean: 0.1 }) };
  } else if (t < 32.4) {
    // inside: he walks in, stands at the end of the row, raises his hands (takbir), folds them; the bowing; prostration
    a.inside = true; a.Y = GY + 34; a.sc = 1.04;
    const wk = io(t, 28.8, 29.9); a.X = K.lerp(-420, 18, wk); a.facing = 1;
    if (t < 29.9) return { ...a, pose: K.walkPose(1 + (t - 28.8) * 0.62, { lean: 0.05 }) };
    if (t >= 31.4) return { ...a, pose: sujud(K.prog(t, 31.4, 31.85)) };
    const tk = pulse(t, 30.0, 30.2, 30.35, 30.55), fold = io(t, 30.35, 30.6), ruku = io(t, 30.8, 31.25);
    return { ...a, pose: prayPose(tk, fold, ruku, t0) };
  } else if (t < 36.0) {
    // afternoon: he sits by a column and reads from a book on a stand; he turns a page
    a.inside = true; a.X = -300; a.Y = GY - 20; a.facing = 1;
    const turnP = pulse(t, 35.0, 35.3, 35.6, 35.9);
    const hn = mixP([0.3, -0.27], [0.4, -0.31], turnP), hf = [0.27, -0.25];
    a.pose = K.sitPose({ seat: 0, lean: 0.12 + 0.015 * Math.sin(t0 * 1.4), hands: [hf, hn], headTilt: 0.16 + 0.02 * Math.sin(t0 * 1.4) });
    a.book = { turn: K.prog(t, 35.05, 35.75) };
    return a;
  } else if (t < 46.0) {
    a.on = false; a.pose = K.standPose({}); return a;
  } else {
    // years later: old B walks slowly with his staff to the mosque, up the steps, and in
    a.look = LOOK.OB;
    const ws = walkState('OB', t);
    a.Y = BASE + 18; a.sc = 0.95;
    if (t < 52.5) {
      a.X = ws.X; a.facing = 1;
      if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.16, stride: 0.44, staff: true, swing: 0.12 }) };
    } else {
      const u = io(t, 52.5, 55.9);
      a.X = K.lerp(wX('OB', 52.49), PORTAL.x, u); a.Y = K.lerp(BASE + 18, DOORLANE.Y, u); a.sc = K.lerp(0.95, DOORLANE.sc, u); a.facing = 1;
      a.dim = io(t, 55.5, 56.3); a.alpha = 1 - io(t, 55.7, 56.4); a.on = a.alpha > 0.01;
      return { ...a, pose: K.walkPose(8 + (t - 52.5) * 0.3, { lean: 0.18, stride: 0.36, staff: true, swing: 0.1 }) };
    }
    a.pose = K.standPose({ lean: 0.14, hands: [REST[0], [0.15, -0.53]], headTilt: 0.06 });
    return a;
  }
  a.pose = K.standPose({ lean, hands, headTilt: head });
  return a;
}
// prayer poses (inside the mosque)
function prayPose(tk, fold, ruku, t0) {
  const ears = [[0.05, -0.9], [0.08, -0.9]], chest = [[0.08, -0.62], [0.1, -0.63]], knees = [[0.1, -0.3], [0.12, -0.31]];
  let hf = mixP(REST[0], ears[0], tk), hn = mixP(REST[1], ears[1], tk);
  hf = mixP(hf, chest[0], fold * (1 - tk)); hn = mixP(hn, chest[1], fold * (1 - tk));
  hf = mixP(hf, knees[0], ruku); hn = mixP(hn, knees[1], ruku);
  return K.standPose({ lean: 1.2 * ruku, hands: [hf, hn], headTilt: -0.05 * tk + 0.12 * ruku + breathe(t0) });
}
function sujud(u) { const p = K.prostratePose(K.lerp(0.45, 1, K.ease.inOutSine(u))); p.neck = 0.25; return p; }
// the row of worshippers inside (already standing when B comes in)
const ROW = [
  { who: 'W1', X: 178, Y: GY - 98, sc: 0.86 }, { who: 'W2', X: 136, Y: GY - 64, sc: 0.91 },
  { who: 'W3', X: 96, Y: GY - 30, sc: 0.96 }, { who: 'W4', X: 56, Y: GY + 2, sc: 1.0 },
];
function worshipper(t, r, i) {
  const a = { who: r.who, X: r.X, Y: r.Y, sc: r.sc, facing: 1, look: LOOK[r.who], on: t >= 28.8 && t < 32.4, inside: true, extra: true };
  if (!a.on) { a.pose = K.standPose({}); return a; }
  if (t >= 31.4) { a.pose = sujud(K.prog(t, 31.35 - i * 0.03, 31.8)); return a; }
  a.pose = prayPose(0, 1, io(t, 30.78 - i * 0.02, 31.22), t + i);
  return a;
}
// idle men in the shade of the tree (the cover, shots 3–4, fewer in the afternoon)
function idler(t0, who) {
  const t = storyT(t0);
  const on = (t < 26.8 || (t >= 36.0 && t < 38.8)) && !(t >= 5 && t < 17.4);
  const a = { who, X: 0, Y: MAT.Y - 10, sc: 0.95, facing: 1, look: LOOK[who], on, extra: true };
  if (!on) { a.pose = K.standPose({}); return a; }
  const late = t >= 36.0;
  if (who === 'I1') {           // sitting against the trunk, dozing (head nodding)
    a.X = -255; a.facing = 1; a.Y = MAT.Y - 14;
    const nod = 0.28 + 0.06 * Math.sin(t0 * 0.9) + 0.05 * Math.max(0, Math.sin(t0 * 0.37));
    a.pose = K.sitPose({ seat: 0, lean: -0.14, hands: [[0.14, -0.17], [0.18, -0.16]], headTilt: nod });
  } else if (who === 'I2') {    // fanning himself with a palm-leaf fan
    if (late) { a.on = false; a.pose = K.standPose({}); return a; }
    a.X = -470; a.facing = 1;
    const f = Math.sin(t0 * 7.0);
    a.pose = K.sitPose({ seat: 0, lean: -0.04, hands: [[0.15, -0.17], [0.13 + 0.03 * f, -0.56]], headTilt: -0.06 });
    a.fan = f;
  } else if (who === 'I3') {    // chatting lazily with I2, slow idle hand
    if (late) { a.on = false; a.pose = K.standPose({}); return a; }
    a.X = -330; a.facing = -1;
    const g = 0.5 + 0.5 * Math.sin(t0 * 1.1);
    a.pose = K.sitPose({ seat: 0, lean: -0.08, hands: [[0.15, -0.17], mixP([0.18, -0.2], [0.26, -0.42], g * 0.7)], headTilt: 0.04 * Math.sin(t0 * 0.8) });
  } else {                      // lying asleep at the back of the mat
    if (late) { a.on = false; a.pose = K.standPose({}); return a; }
    a.X = -590; a.Y = MAT.Y - 44; a.sc = 0.9; a.lie = true; a.facing = 1; a.breath = Math.sin(t0 * 1.4 + 2);
    a.pose = K.standPose({});
  }
  return a;
}
function passerState(p, t) {
  const sc = BACK.sc, X = p.x0 + p.dir * p.v * (t - p.t0);
  return { X, Y: BACK.Y, sc, facing: p.dir, look: PASS_LOOKS[p.look], pose: K.walkPose((p.v * Math.max(0, t - p.t0)) / (MH * sc), { lean: 0.04 }), passer: true };
}

// ------------------------------------------------------------------ drawing helpers
function S(cam, X, Y, p = 1) { return K.proj(cam, X, Y, p); }
function lightOf(P, a) {
  return { dir: P.dir, rim: P.rim, rimA: P.rimA * (1 - 0.6 * (a.dim || 0)), key: '#fff1da', keyA: 0.14 * (1 - (a.dim || 0)), amb: '#2a1c14', ambA: 0.32 * (a.dim || 0) + (a.passer || a.extra ? 0.08 : 0), tex: 0.12 };
}
function drawActor(ctx, cam, a, P) {
  const [sx, sy, z] = S(cam, a.X, a.Y), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  if (sx < -s * 1.2 || sx > K.W + s * 1.2 || sy - s > K.H + 50 || sy < -50 || al <= 0.01) return;
  const light = lightOf(P, a);
  if (a.lie) {
    ctx.save(); ctx.globalAlpha = 0.35 * al; ctx.drawImage(K.glowSprite('#1a0e06'), sx - s * 0.1, sy - s * 0.05, s * 1.2, s * 0.1); ctx.restore();
    lyingMan(ctx, sx, sy, s, a.look, P, { breath: a.breath || 0, armOver: a.armOver || 0, stretch: a.stretch || 0, alpha: al });
    a.screen = { sx, sy, s, z };
    return;
  }
  castShadow(ctx, sx, sy, s, P, a);
  if (a.staff) {
    // a staff planted on the ground in front of the sitting man (his hands on it)
    const f = Math.sign(a.facing) || 1, b = [sx + f * a.staff.base[0] * s, sy + a.staff.base[1] * s], tp = [sx + f * (a.staff.top[0] - 0.01) * s, sy + (a.staff.top[1] - 0.1 + a.staff.tremble) * s];
    ctx.save(); ctx.strokeStyle = '#5a3e26'; ctx.lineWidth = Math.max(2, 0.018 * s); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(tp[0], tp[1]); ctx.stroke(); ctx.restore();
  }
  K.figure(ctx, sx, sy, s, a.facing, a.pose, a.look, light, { shadowA: 0.42 * al, alpha: al });
  a.screen = { sx, sy, s, z };
  const f = Math.sign(a.facing) || 1, hs = a.pose._hands;
  const hp = (h) => [sx + f * h[0] * s, sy + h[1] * s];
  if (a.fan != null && hs) {
    // a palm-leaf fan in the near hand
    const [hx, hy] = hp(hs[1]);
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(-0.6 * f + 0.35 * a.fan * f);
    ctx.fillStyle = '#a88a5a'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, -0.02 * s, 0.06 * s, -Math.PI * 0.95, -Math.PI * 0.05); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = K.rgba('#7a5a30', 0.6); ctx.lineWidth = 1.2; for (let k = 0; k < 7; k++) { const an = -Math.PI * (0.9 - k * 0.13); ctx.beginPath(); ctx.moveTo(0, -0.02 * s); ctx.lineTo(Math.cos(an) * 0.06 * s, -0.02 * s + Math.sin(an) * 0.06 * s); ctx.stroke(); }
    ctx.restore();
  }
  if (a.sack === 'carry' && hs) {
    // the sack on the shoulder, held by both hands
    const [hx, hy] = hp(hs[1]);
    sackShape(ctx, hx - f * 0.02 * s, hy - 0.05 * s, s * 0.3, -0.25 * f);
  }
}
// a man lying on his back on the mat, head to the right on a rolled cloth, one knee up, hands behind his head
// (armOver 0..1: the near arm moves over his face against the sun; stretch 0..1: both arms stretched past the head).
// Faceless like the rig: a skin oval, head cloth and beard only.
let LYC = null, LYX = null;
function lyingMan(ctx, x, y, s, look, P, o) {
  const cw = Math.ceil(s * 1.25), ch = Math.ceil(s * 0.5);
  if (!LYC || LYC.width < cw || LYC.height < ch) [LYC, LYX] = K.mk(Math.max(cw, LYC?.width || 0), Math.max(ch, LYC?.height || 0));
  const c = LYX, ox = s * 0.08, oy = ch - s * 0.03;
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.clearRect(0, 0, LYC.width, LYC.height);
  c.setTransform(s, 0, 0, s, ox, oy);
  const robe = look.robe, robeD = K.shade(robe, -0.24), skin = look.skin, br = 0.004 * (o.breath || 0);
  const cap = (pts, w, col) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (const q of pts.slice(1)) c.lineTo(q[0], q[1]); c.stroke(); };
  // rolled cloth under the head
  c.fillStyle = '#cdb68e'; c.beginPath(); c.ellipse(0.93, -0.032, 0.08, 0.033, 0, 0, K.TAU); c.fill();
  c.strokeStyle = K.rgba('#6a5034', 0.4); c.lineWidth = 0.005; c.beginPath(); c.moveTo(0.87, -0.05); c.quadraticCurveTo(0.93, -0.01, 0.99, -0.05); c.stroke();
  // the far leg, flat along the mat
  c.fillStyle = robeD; c.beginPath(); c.moveTo(0.04, 0); c.lineTo(0.035, -0.05); c.quadraticCurveTo(0.25, -0.075, 0.47, -0.08); c.lineTo(0.47, 0); c.closePath(); c.fill();
  c.fillStyle = K.shade(skin, -0.18); c.beginPath(); c.ellipse(0.025, -0.035, 0.016, 0.04, -0.15, 0, K.TAU); c.fill();
  // the near leg, knee raised (the robe drapes over it)
  c.fillStyle = K.shade(skin, -0.05); c.beginPath(); c.ellipse(0.13, -0.03, 0.04, 0.017, 0, 0, K.TAU); c.fill();
  c.fillStyle = robe; c.beginPath(); c.moveTo(0.1, 0); c.quadraticCurveTo(0.12, -0.12, 0.27, -0.215); c.quadraticCurveTo(0.31, -0.225, 0.34, -0.2); c.quadraticCurveTo(0.43, -0.12, 0.52, -0.07); c.lineTo(0.52, 0); c.closePath(); c.fill();
  c.strokeStyle = K.rgba(robeD, 0.7); c.lineWidth = 0.007; c.beginPath(); c.moveTo(0.29, -0.2); c.quadraticCurveTo(0.24, -0.1, 0.2, -0.01); c.stroke();
  c.beginPath(); c.moveTo(0.33, -0.19); c.quadraticCurveTo(0.38, -0.1, 0.42, -0.02); c.stroke();
  // torso (the chest rises and falls)
  c.fillStyle = robe; c.beginPath(); c.moveTo(0.45, 0); c.lineTo(0.45, -0.1); c.quadraticCurveTo(0.6, -0.13 - br, 0.72, -0.135 - br); c.quadraticCurveTo(0.82, -0.13, 0.85, -0.1); c.lineTo(0.86, 0); c.closePath(); c.fill();
  if (look.cloak) { c.fillStyle = look.robe2; c.beginPath(); c.moveTo(0.47, -0.02); c.quadraticCurveTo(0.62, -0.09, 0.82, -0.09); c.lineTo(0.84, -0.05); c.quadraticCurveTo(0.64, -0.05, 0.47, 0); c.closePath(); c.fill(); }
  c.strokeStyle = K.rgba(robeD, 0.6); c.lineWidth = 0.007; c.beginPath(); c.moveTo(0.5, -0.04); c.quadraticCurveTo(0.62, -0.08, 0.76, -0.09); c.stroke();
  // far arm behind the head
  const st = o.stretch || 0;
  cap([[0.8, -0.1], K.lerp(0.77, 0.95, st) && [K.lerp(0.77, 1.0, st), K.lerp(-0.2, -0.13, st)], [K.lerp(0.95, 1.12, st), K.lerp(-0.075, -0.12, st)]], 0.05, robeD);
  // neck + head (faceless skin oval, face turned up), beard along the jaw, head cloth on the crown
  c.fillStyle = K.shade(skin, -0.12); c.fillRect(0.84, -0.1, 0.05, 0.05);
  c.save(); c.translate(0.915, -0.08); c.rotate(-Math.PI / 2 + 0.12);
  c.fillStyle = skin; c.beginPath(); c.ellipse(0, 0, 0.05, 0.064, 0, 0, K.TAU); c.fill();
  if (look.beard) { c.fillStyle = look.beard; c.beginPath(); c.moveTo(-0.022, 0.006); c.quadraticCurveTo(-0.01, 0.07, 0.03, 0.068); c.quadraticCurveTo(0.055, 0.06, 0.052, 0.028); c.quadraticCurveTo(0.045, 0.034, 0.03, 0.03); c.quadraticCurveTo(0.0, 0.03, -0.006, 0.0); c.closePath(); c.fill(); }
  c.fillStyle = look.wrap || '#e9e2d0';
  if (look.wrapStyle === 'cap') { c.beginPath(); c.ellipse(-0.004, -0.03, 0.052, 0.04, 0, Math.PI, K.TAU); c.fill(); }
  else { c.beginPath(); c.moveTo(0.054, -0.012); c.bezierCurveTo(0.06, -0.075, -0.02, -0.098, -0.052, -0.05); c.bezierCurveTo(-0.068, -0.02, -0.062, 0.02, -0.046, 0.035); c.lineTo(-0.02, 0.0); c.quadraticCurveTo(0.02, -0.012, 0.054, -0.012); c.closePath(); c.fill(); }
  c.restore();
  // near arm: elbow up, hand behind the head — or over the face (sun), or stretched (a yawn)
  const ao = o.armOver || 0;
  const el = [K.lerp(K.lerp(0.79, 1.0, st), 0.86, ao), K.lerp(K.lerp(-0.24, -0.16, st), -0.2, ao)], hd = [K.lerp(K.lerp(0.95, 1.13, st), 0.925, ao), K.lerp(K.lerp(-0.1, -0.15, st), -0.12, ao)];
  cap([[0.8, -0.115], el, hd], 0.052, robe);
  c.fillStyle = skin; c.beginPath(); c.ellipse(hd[0] + 0.01, hd[1], 0.026, 0.021, 0.4, 0, K.TAU); c.fill();
  // light: lit from above, dark underside; a warm rim on the top edge
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-atop';
  const g = c.createLinearGradient(0, oy - s * 0.25, 0, oy); g.addColorStop(0, K.rgba('#fff1d6', 0.16)); g.addColorStop(0.55, K.rgba('#000000', 0)); g.addColorStop(1, K.rgba('#120c1c', 0.32));
  c.fillStyle = g; c.fillRect(0, 0, LYC.width, LYC.height);
  c.globalAlpha = 0.12; c.drawImage(K.TEX.brush, 0, 0, 512, 512, 0, 0, s * 1.4, s * 1.4); c.globalAlpha = 1;
  c.globalCompositeOperation = 'source-over';
  ctx.save(); ctx.globalAlpha = o.alpha ?? 1; ctx.drawImage(LYC, 0, 0, cw, ch, x - ox, y - oy, cw, ch); ctx.restore();
}
function sackShape(ctx, x, y, w, rotA = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rotA);
  const h = w * 0.55, g = ctx.createLinearGradient(0, -h, 0, h); g.addColorStop(0, '#dcc49a'); g.addColorStop(1, '#a88a5e');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.quadraticCurveTo(-w / 2, -h, -w * 0.3, -h); ctx.lineTo(w * 0.3, -h); ctx.quadraticCurveTo(w / 2, -h, w / 2, 0); ctx.quadraticCurveTo(w / 2, h * 0.9, w * 0.3, h); ctx.lineTo(-w * 0.3, h); ctx.quadraticCurveTo(-w / 2, h * 0.9, -w / 2, 0); ctx.fill();
  ctx.strokeStyle = K.rgba('#6a5030', 0.45); ctx.lineWidth = Math.max(1, w * 0.02);
  ctx.beginPath(); ctx.moveTo(-w * 0.42, -h * 0.55); ctx.lineTo(-w * 0.3, -h * 0.4); ctx.moveTo(w * 0.42, -h * 0.55); ctx.lineTo(w * 0.3, -h * 0.4); ctx.stroke();
  ctx.fillStyle = K.rgba('#8a6a40', 0.5); ctx.fillRect(-w * 0.12, -h * 0.2, w * 0.24, h * 0.3);
  ctx.restore();
}
function castShadow(ctx, sx, sy, s, P, a) {
  const L = P.shadowL;
  if (L <= 0.05 || a.inside) return;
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
const openS = (t) => (t < 5 ? 1 : 1 - io(t, 11.2, 11.8));
function facades(x, cam) {
  x.imageSmoothingQuality = 'high';
  for (const s of [...SPR, MOSQ]) {
    const [sx, sy, z] = S(cam, s.X0, s.Y0);
    const w = s.w * z, h = s.h * z;
    if (sx > K.W || sx + w < 0) continue;
    x.drawImage(s.c, sx, sy, w, h);
  }
}
// the young palm by the mosque: it grows during the years of the time-lapse
function sapling(x, cam, t, P) {
  const g = t < LAPSE.a ? 0 : t < LAPSE.b ? K.ease.inOutSine(K.prog(t, LAPSE.a + 0.4, LAPSE.b - 0.3)) : 1;
  const [px, py, z] = S(cam, SAPLING.X, SAPLING.Y), h = K.lerp(120, 640, g) * z;
  if (px < -400 || px > K.W + 400) return;
  const sway = Math.sin(t * 0.9) * 0.5 + Math.sin(t * 2.1) * 0.15;
  const trunk = K.mix('#7a5a3c', '#22202e', P.night), leaf = K.mix('#5a7a3a', '#141c26', P.night), leafD = K.shade(leaf, -0.25);
  const tx = px + 10 * z + sway * 5 * z * (0.3 + g), ty = py - h;
  x.save(); x.lineCap = 'round';
  x.strokeStyle = trunk; x.lineWidth = K.lerp(7, 22, g) * z;
  x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo(px + 14 * z, py - h * 0.5, tx, ty); x.stroke();
  x.strokeStyle = K.rgba('#000000', 0.22); x.lineWidth = 2.5 * z;
  for (let k = 1; k < 4 + 10 * g; k++) { const u = k / (4 + 10 * g), cx = K.lerp(px, tx, u) + Math.sin(u * Math.PI) * 8 * z, cy = K.lerp(py, ty, u); x.beginPath(); x.moveTo(cx - 8 * z, cy); x.lineTo(cx + 8 * z, cy - 4 * z); x.stroke(); }
  const L0 = K.lerp(70, 180, g);
  for (let k = 0; k < 10; k++) {
    const an = -Math.PI / 2 + (k / 9 - 0.5) * 3.4 + sway * 0.05 * (k % 2 ? 1 : -1), L = (L0 + 30 * (k % 3) * g) * z;
    const ex = tx + Math.cos(an) * L, ey = ty + Math.sin(an) * L * 0.55 + L * 0.32;
    x.fillStyle = k % 2 ? leaf : leafD;
    x.beginPath(); x.moveTo(tx, ty); x.quadraticCurveTo(tx + Math.cos(an) * L * 0.6, ty + Math.sin(an) * L * 0.6 - L * 0.16, ex, ey);
    x.quadraticCurveTo(tx + Math.cos(an) * L * 0.5, ty + Math.sin(an) * L * 0.5 + L * 0.03, tx, ty + 4 * z); x.fill();
  }
  x.restore();
}
// the big shade tree: its shade on the ground (moves with the sun), the trunk, the swaying crown
function treeShade(x, cam, t, P) {
  const sh = shadeShift(t, P), [cx, cy, z] = S(cam, TREE.X + sh, MAT.Y + 10);
  x.save(); x.globalAlpha = 0.42 * (1 - 0.8 * P.night); x.drawImage(K.glowSprite('#1c1208'), cx - 620 * z, cy - 90 * z, 1240 * z, 180 * z); x.restore();
}
function tree(x, cam, t, P) {
  const [px, py, z] = S(cam, TREE.X, TREE.Y);
  if (px < -900 || px > K.W + 900) return;
  const trunk = K.mix('#6a4e34', '#1e1c28', P.night), trunkD = K.shade(trunk, -0.3);
  x.save(); x.lineCap = 'round';
  // trunk and two big limbs
  const g = x.createLinearGradient(px - 40 * z, 0, px + 40 * z, 0); g.addColorStop(0, trunkD); g.addColorStop(0.4, trunk); g.addColorStop(1, trunkD);
  x.fillStyle = g; x.beginPath(); x.moveTo(px - 46 * z, py); x.quadraticCurveTo(px - 30 * z, py - 300 * z, px - 26 * z, py - 470 * z); x.lineTo(px + 30 * z, py - 470 * z); x.quadraticCurveTo(px + 30 * z, py - 280 * z, px + 52 * z, py); x.closePath(); x.fill();
  x.strokeStyle = trunk; x.lineWidth = 30 * z;
  x.beginPath(); x.moveTo(px - 10 * z, py - 440 * z); x.quadraticCurveTo(px - 130 * z, py - 520 * z, px - 290 * z, py - 600 * z); x.stroke();
  x.beginPath(); x.moveTo(px + 10 * z, py - 440 * z); x.quadraticCurveTo(px + 130 * z, py - 540 * z, px + 280 * z, py - 610 * z); x.stroke();
  x.lineWidth = 18 * z; x.beginPath(); x.moveTo(px, py - 460 * z); x.quadraticCurveTo(px + 10 * z, py - 580 * z, px - 20 * z, py - 680 * z); x.stroke();
  x.strokeStyle = K.rgba('#000000', 0.18); x.lineWidth = 2.5 * z;
  for (let k = 0; k < 13; k++) { const yy = py - (30 + k * 32) * z; x.beginPath(); x.moveTo(px - 26 * z, yy); x.quadraticCurveTo(px, yy - 8 * z, px + 28 * z, yy - 3 * z); x.stroke(); }
  x.restore();
  // crown: the painted canopy, gently swaying (old colouring after the years)
  const sway = Math.sin(t * 0.7) * 6 + Math.sin(t * 1.7) * 2, w = 1240 * z, h = 560 * z;
  const old = t >= 46 ? 1 : t >= LAPSE.a ? K.prog(t, LAPSE.a + 1, LAPSE.b - 1) * 0.6 : 0;
  x.save(); x.imageSmoothingQuality = 'high';
  for (const [c, a] of [[CANOPY[0], 1], [CANOPY[1], old]]) {
    if (a <= 0.01) continue;
    x.globalAlpha = a;
    x.drawImage(c, px - w / 2 + 20 * z + sway * z, py - 985 * z, w, h);
  }
  x.restore();
}
function mat(x, cam) {
  const [x0, y0, z] = S(cam, MAT.x0 + 30, MAT.Y0), [x1, y1] = S(cam, MAT.x1, MAT.Y1);
  if (x1 < -50 || x0 > K.W + 50) return;
  x.fillStyle = '#9a7a4a'; x.beginPath(); x.moveTo(x0 + 20 * z, y0); x.lineTo(x1 - 30 * z, y0); x.lineTo(x1, y1); x.lineTo(x0 - 20 * z, y1); x.closePath(); x.fill();
  x.strokeStyle = K.rgba('#5a4026', 0.4); x.lineWidth = 2 * z;
  for (let k = 1; k < 6; k++) { const yy = K.lerp(y0, y1, k / 6); x.beginPath(); x.moveTo(x0 + 20 * z - 40 * z * (k / 6), yy); x.lineTo(x1 - 30 * z + 30 * z * (k / 6), yy); x.stroke(); }
  x.fillStyle = K.rgba('#7a2a22', 0.55); x.fillRect(x0 + 10 * z, y1 - 6 * z, x1 - x0 - 20 * z, 4 * z);
}
function steps(x, cam) {
  for (let k = 0; k < 3; k++) {
    const Y = BASE + 8 + k * 12, hw = 150 + k * 22;
    const [x0, y0, z] = S(cam, PORTAL.x - hw, Y), [x1, y1] = S(cam, PORTAL.x + hw, Y + 12);
    if (x1 < -50 || x0 > K.W + 50) continue;
    x.fillStyle = '#dccaa6'; x.fillRect(x0, y0, x1 - x0, 5 * z);
    x.fillStyle = '#bba57e'; x.fillRect(x0, y0 + 5 * z, x1 - x0, y1 - y0 - 5 * z);
  }
}
// the sacks: a stack by the storehouse door (it grows by two), and the sacks still on the ground
function stack(x, cam, t) {
  const n = t < 5 || t >= 12.6 ? 8 : 6 + (t >= 9.25 ? 1 : 0) + (t >= 10.05 ? 1 : 0);
  const pos = [[0, 0], [1, 0], [2, 0], [0.5, 1], [1.5, 1], [1, 2], [0, 1.3], [2.1, 1.1]];
  for (let i = 0; i < n; i++) {
    const [u, v] = pos[i], [sx, sy, z] = S(cam, STACK.x0 + 20 + u * 52, BASE + 26 - v * 30);
    if (sx < -100 || sx > K.W + 100) continue;
    sackShape(x, sx, sy - 14 * z, 62 * z, (K.rnd(i, 91) - 0.5) * 0.2);
  }
}
function groundSack(x, cam, a) {
  if (!a.sackGround || a.sack !== 'ground') return;
  const [sx, sy, z] = S(cam, a.sackGround[0], a.sackGround[1]);
  sackShape(x, sx, sy - 14 * z, 62 * z, 0.05);
}
function flyingSack(x, cam, a, slot) {
  if (a.sackFly == null) return;
  const u = a.sackFly, f = Math.sign(a.facing) || 1, [x0, y0, z] = S(cam, a.X + f * 0.24 * MH, a.Y - 1.05 * MH), [x1, y1] = S(cam, STACK.x0 + 20 + slot[0] * 52, BASE + 26 - slot[1] * 30 - 14);
  sackShape(x, K.lerp(x0, x1, u), K.lerp(y0, y1, u) - Math.sin(Math.PI * u) * 40 * z, 62 * z, 0.3 * (1 - u));
}
// the book on its folding stand, in front of B (inside); the page turns from right to left
function bookStand(x, cam, a) {
  const f = Math.sign(a.facing) || 1, [bx, by, z] = S(cam, a.X + f * 0.42 * MH, a.Y), s = MH * z;
  x.save(); x.strokeStyle = '#6a4428'; x.lineWidth = 0.02 * s; x.lineCap = 'round';
  x.beginPath(); x.moveTo(bx - 0.08 * s, by); x.lineTo(bx + 0.06 * s, by - 0.2 * s); x.moveTo(bx + 0.08 * s, by); x.lineTo(bx - 0.06 * s, by - 0.2 * s); x.stroke();
  const cy = by - 0.22 * s;
  x.fillStyle = '#5a2a20'; x.beginPath(); x.moveTo(bx - 0.13 * s, cy + 0.02 * s); x.lineTo(bx, cy + 0.05 * s); x.lineTo(bx + 0.13 * s, cy + 0.02 * s); x.lineTo(bx + 0.13 * s, cy + 0.035 * s); x.lineTo(bx, cy + 0.065 * s); x.lineTo(bx - 0.13 * s, cy + 0.035 * s); x.closePath(); x.fill();
  x.fillStyle = '#f4ecd8';
  x.beginPath(); x.moveTo(bx, cy + 0.045 * s); x.quadraticCurveTo(bx - 0.06 * s, cy - 0.01 * s, bx - 0.12 * s, cy + 0.01 * s); x.lineTo(bx - 0.12 * s, cy + 0.02 * s); x.lineTo(bx, cy + 0.055 * s); x.fill();
  x.beginPath(); x.moveTo(bx, cy + 0.045 * s); x.quadraticCurveTo(bx + 0.06 * s, cy - 0.01 * s, bx + 0.12 * s, cy + 0.01 * s); x.lineTo(bx + 0.12 * s, cy + 0.02 * s); x.lineTo(bx, cy + 0.055 * s); x.fill();
  const u = a.book?.turn ?? 0;
  if (u > 0 && u < 1) {
    const ex = bx + Math.cos(Math.PI * u) * 0.12 * s, ey = cy + 0.01 * s - Math.sin(Math.PI * u) * 0.06 * s;
    x.fillStyle = '#fffaf0'; x.beginPath(); x.moveTo(bx, cy + 0.045 * s); x.quadraticCurveTo((bx + ex) / 2, Math.min(ey, cy) - 0.02 * s, ex, ey); x.lineTo(ex, ey + 0.012 * s); x.lineTo(bx, cy + 0.055 * s); x.closePath(); x.fill();
  }
  x.restore();
}
function birds(ctx, t, P, cam) {
  const on = (t >= 5 && t < 12.6) || t >= 46;
  if (!on) return;
  ctx.save(); ctx.strokeStyle = K.rgba(K.mix('#3a3040', '#1a1420', P.night), 0.7); ctx.lineCap = 'round';
  for (let i = 0; i < 7; i++) {
    const sp = 40 + 20 * K.rnd(i, 31), x = ((K.rnd(i, 32) * 1600 + t * sp - cam.x * 0.05) % 1600) - 260, y = cam.hz - 700 - K.rnd(i, 33) * 500 + 20 * Math.sin(t * 0.5 + i);
    const fl = Math.sin(t * (7 + 2 * K.rnd(i, 34)) + i), w = 10 + 6 * K.rnd(i, 35);
    ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(x - w, y - fl * 5); ctx.quadraticCurveTo(x - w * 0.4, y - 4, x, y); ctx.quadraticCurveTo(x + w * 0.4, y - 4, x + w, y - fl * 5); ctx.stroke();
  }
  ctx.restore();
}

// ------------------------------------------------------------------ rendering (outside)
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
function actorsOut(t) {
  const list = [];
  if (PASS_ON(t)) for (const p of PASSERS) list.push(passerState(p, t));
  for (const w of ['I1', 'I2', 'I3', 'I4']) { const a = idler(t, w); if (a.on) list.push(a); }
  for (const f of [stateA, stateB]) { const a = f(t); if (a.on && !a.inside) list.push(a); }
  return list;
}
function renderShot(ctx, t, cam) {
  if (cam.inside) return renderInside(ctx, t, cam);
  const P = tod(t); CUR_T = t;
  sky(ctx, t, P, cam);
  birds(ctx, t, P, cam);
  const q = cam.dof ? 0.25 : 0;
  if (q) soft(ctx, q, (c) => { far(c, cam, P); midTown(c, cam, t, P); });
  else { far(ctx, cam, P); midTown(ctx, cam, t, P); }
  const x = TLX;
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, K.W, K.H);
  const street = (c) => { ground(c, cam, t, P); sapling(c, cam, t, P); facades(c, cam); doorLeaf(c, cam, t, SDOOR, openS(t)); treeShade(c, cam, t, P); tree(c, cam, t, P); steps(c, cam); };
  if (q) soft(x, q, street); else street(x);
  const items = [{ prop: mat, Y: MAT.Y0 - 1 }, { prop: (c, cm) => stack(c, cm, t), Y: BASE + 20 }];
  const acts = t >= LAPSE.a && t < LAPSE.b ? [] : actorsOut(t);
  for (const a of acts) items.push(a);
  items.sort((p, q2) => p.Y - q2.Y);
  for (const a of items) {
    if (a.prop) { a.prop(x, cam); continue; }
    groundSack(x, cam, a);
    drawActor(x, cam, a, P);
  }
  const A = acts.find((a) => a.who === 'A'), B = acts.find((a) => a.who === 'B');
  if (A) flyingSack(x, cam, A, [0, 1.3]);
  if (B) flyingSack(x, cam, B, [2.1, 1.1]);
  dust(x, cam, t, P);
  gradeLayer(K.mix('#ffffff', P.grade, 1));
  ctx.drawImage(TL, 0, 0);
  lights(ctx, cam, t, P);
}
function dust(x, cam, t, P) {
  if (P.dust <= 0.02) return;
  K.motes(x, t, { n: 46, y0: 300, y1: 1800, col: '#fff0d0', a: 0.35 * P.dust, r: [1.2, 3.2], rise: 6, seed: 23, sway: 60 });
}
function lights(ctx, cam, t, P) {
  if (P.win > 0.02) {
    for (const w of WINS) {
      if (!w.lit) continue;
      const [wx, wy, z] = S(cam, w.X, w.Y); if (wx < -100 || wx > K.W + 100) continue;
      const fl = 0.85 + 0.15 * Math.sin(t * (2 + 3 * w.k) + w.k * 9), on = P.win * K.sstep(w.k * 0.6, w.k * 0.6 + 0.3, P.win + 0.25);
      const rw = w.w * z * 0.8, rh = w.h * z * 0.8;
      ctx.save(); ctx.globalAlpha = 0.78 * on * fl; ctx.fillStyle = '#ffc878'; ctx.fillRect(wx - rw / 2, wy - rh / 2, rw, rh); ctx.restore();
      K.glow(ctx, wx, wy, 90 * z, '#ffb25a', 0.42 * on * fl);
    }
  }
  // the mosque doorway glows warmer as the evening comes
  {
    const [dx, dy, z] = S(cam, PORTAL.x, BASE - 110);
    const a = 0.12 + 0.4 * P.win;
    K.glow(ctx, dx, dy, 180 * z, '#ffc070', a);
  }
  if (P.sunA > 0.05 && P.gold > 0.05) K.glow(ctx, P.sunX * K.W, cam.hz - P.sunY * 0.6, 900, '#ffcf96', 0.16 * P.gold * P.sunA, 'lighter', 0.8);
}

// ------------------------------------------------------------------ rendering (inside the mosque)
const PIN = { dir: -1, rim: '#ffe2b0', rimA: 0.5, shadowL: 0, night: 0, gold: 0 };
function renderInside(ctx, t, cam) {
  CUR_T = t;
  const I = INSIDE, [sx, sy, z] = S(cam, I.X0, I.Y0);
  ctx.fillStyle = '#2a1a12'; ctx.fillRect(0, 0, K.W, K.H);
  ctx.save(); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(I.c, sx, sy, I.w * z, I.h * z); ctx.restore();
  // sun shafts from the high windows, falling across the hall onto the carpet; in the afternoon they slide (time passes)
  const late = t >= 32.4, slide = late ? K.prog(t, 32.4, 36.0) : 0;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let k = 0; k < 10; k++) {
    const X = -1350 + k * 300, [wx, wy] = S(cam, X, BASE - 700), dxs = (late ? K.lerp(260, 520, slide) : 220) * z;
    const [, fy] = S(cam, X, BASE + 120);
    const g = ctx.createLinearGradient(wx, wy, wx + dxs, fy);
    g.addColorStop(0, K.rgba('#fff0c8', late ? 0.16 : 0.12)); g.addColorStop(1, K.rgba('#ffd890', 0.0));
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(wx - 26 * z, wy); ctx.lineTo(wx + 26 * z, wy); ctx.lineTo(wx + dxs + 70 * z, fy); ctx.lineTo(wx + dxs - 40 * z, fy); ctx.closePath(); ctx.fill();
    // the bright patch on the carpet
    ctx.globalAlpha = 0.5; ctx.drawImage(K.glowSprite('#ffcf8a'), wx + dxs - 90 * z, fy - 26 * z, 200 * z, 52 * z); ctx.globalAlpha = 1;
  }
  ctx.restore();
  // hanging lamps (chains from the ceiling), a slow sway
  for (const X of [-900, -300, 300, 900]) {
    const sw = Math.sin(t * 0.8 + X) * 4 * z, [lx, ly] = S(cam, X, BASE - 620);
    ctx.save(); ctx.strokeStyle = '#4a3420'; ctx.lineWidth = 2 * z; ctx.beginPath(); ctx.moveTo(lx, 0); ctx.lineTo(lx + sw, ly); ctx.stroke();
    ctx.fillStyle = '#c9a457'; ctx.beginPath(); ctx.moveTo(lx + sw - 26 * z, ly); ctx.lineTo(lx + sw + 26 * z, ly); ctx.lineTo(lx + sw + 12 * z, ly + 34 * z); ctx.lineTo(lx + sw - 12 * z, ly + 34 * z); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffe6a8'; ctx.beginPath(); ctx.ellipse(lx + sw, ly + 22 * z, 10 * z, 12 * z, 0, 0, K.TAU); ctx.fill();
    ctx.restore();
    K.glow(ctx, lx + sw, ly + 20 * z, 120 * z, '#ffc878', 0.35);
  }
  // people
  const items = [];
  for (let i = 0; i < ROW.length; i++) { const a = worshipper(t, ROW[i], i); if (a.on) items.push(a); }
  const B = stateB(t); if (B.on && B.inside) items.push(B);
  if (t >= 32.4 && t < 36.0) items.push({ who: 'R2', X: 420, Y: GY - 90, sc: 0.84, facing: -1, look: LOOK.W2, inside: true, extra: true, pose: K.sitPose({ seat: 0, lean: 0.14, hands: [[0.2, -0.2], [0.24, -0.22]], headTilt: 0.18 + 0.02 * Math.sin(t * 1.2) }) });
  items.sort((p, q) => p.Y - q.Y);
  for (const a of items) {
    const [ax, ay, az] = S(cam, a.X, a.Y), s = MH * az * (a.sc || 1);
    ctx.save(); ctx.globalAlpha = 0.3; ctx.drawImage(K.glowSprite('#1a0806'), ax - s * 0.3, ay - s * 0.04, s * 0.6, s * 0.08); ctx.restore();
    drawActor(ctx, cam, a, PIN);
    if (a.book) bookStand(ctx, cam, a);
  }
  K.motes(ctx, t, { n: 50, y0: 200, y1: 1700, col: '#fff0d0', a: 0.3, r: [1.2, 3], rise: 5, seed: 41, sway: 50 });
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
  if (a.lie) return [x + s * 0.6, y - 0.3 * s - 26];
  const up = a.pose && (a.pose.mode === 'sit') ? 0.62 : a.pose && a.pose.mode === 'prostrate' ? 0.45 : 1.0;
  return [x + (Math.sign(a.facing) || 1) * 0.02 * s, y - up * s - 26];
}
function labelAt(key, t) {
  const cam = camAt(t);
  const cl = (p) => [p[0], K.clamp(p[1], 330, 1500)];
  if (key === 'two') {
    const p = headPoint(stateA(t), cam), q = headPoint(stateB(t), cam);
    return cl([(p[0] + q[0]) / 2, Math.min(p[1], q[1]) - 6]);
  }
  if (key === 'loss') {
    const ids = ['I1', 'I2', 'I3'].map((w) => idler(t, w)).filter((a) => a.on);
    const pts = ids.map((a) => headPoint(a, cam));
    const A = stateA(t); pts.push(headPoint(A, cam));
    const xs = pts.map((p) => p[0]).filter((v) => v > 60 && v < K.W - 60);
    return cl([xs.length ? (Math.min(...xs) + Math.max(...xs)) / 2 : 540, Math.min(...pts.map((p) => p[1])) - 20]);
  }
  if (key === 'health' || key === 'free') {
    const B = stateB(t);
    if (!B.on) return [540, 900];
    return cl(headPoint(B, cam));
  }
  return null;
}

export default {
  style: 'story_town', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 250, bottom: 900 }, hookBias: 0.1,
  endRegion: { top: 240, bottom: 1200 }, endBias: 0.25,
  scrim: 0.34, vignette: 0.5, grain: 0.045,
};
