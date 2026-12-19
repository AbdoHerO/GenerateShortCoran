// h3863 «لئن كنت كما قلت، فكأنما تسفهم المل …» : STORY EPISODE.
// The hadith: a man said: «يا رسول الله إن لي قرابة أصلهم ويقطعوني، وأحسن إليهم ويسيئون إلي، وأحلم عنهم ويجهلون علي»,
// and the answer. HadeethEnc explains each pair: «فيَصِلُهم ويأتِيْهم وهم يَقْطَعونه، ويُحسن إليهم بالبر والوفاء ويُسيئون
// إليه بالجَوْر والجَفَاء، ويَحلم ويعفو عنهم ويَجهلون عليه بالقبيح من القول والفعل»; the answer: «إنك تُخزِيهم وتَحْقِرُهم
// في أنفسهم، وكأنك تُطعِمُهم الرَّمَاد الحارّ … ما دُمْتَ على ما ذَكرتَ من إحسانك إليهم». The film stages the man's three
// pairs as what he lived, then the answer (verbatim captions only: the Prophet ﷺ is never shown, no figure stands for him):
//   0   cover: the man with a basket of dates knocking at his relatives' shut door;
//   1   morning: he leaves his house with the basket (label «أن رجلا قال»);
//   2   wide: his relatives (two men) at their door (label «يا رسول الله إن لي قرابة»);
//   3   he greets them (label «أصلهم»); they turn away, go in and shut the door (label «ويقطعوني»); he knocks: no answer;
//   4   another day: he holds out the basket (label «وأحسن إليهم»); the elder takes it, sets it down without a look, waves
//       him off and shuts the door (label «ويسيئون إلي»);
//   5   in the street they speak harshly to him, arms waving (no violence, nobody touches him); he stands calm, his hand on
//       his chest (labels «وأحلم عنهم», «ويجهلون علي»), and walks away;
//   6   sunset: he walks home, calm (the answer begins: «لئن كنت كما قلت»);
//   7   night: the hot ashes glowing in the relatives' brazier (the hadith's own image, «فكأنما تسفهم المل»); the elder
//       looks at the man's basket beside him and lowers his head (the explanation: their own conduct shames them);
//   8   morning: the man sets out again with a basket (label «ولا يزال معك من الله ظهير عليهم»: text only, nothing for
//       Allah is drawn, no light or sign from the sky);
//   9   days pass: every day he brings his basket to their door (label «ما دمت على ذلك»); the hadith pages.
// Faceless adult men only. No text here: every string comes from render_data.
const MH = 360, GY = 300, BASE = 236, PS = 2;
const BACK = { Y: BASE + 14, sc: 0.74 }, DOORLANE = { Y: BASE + 12, sc: 0.93 };
const STEP = 0.31;
let K, D, TL, TLX, MSK, MSKX, FZ, FZX, LO, LOX, FZ_KEY = -1, CUR_T = 0;
const WALKS = {}, SPR = [], WINS = [];
let MID = [], FARP = [], CLOUD = [];

// ------------------------------------------------------------------ characters (distinct, consistent looks)
const LOOK = {
  M: { skin: '#c49470', beard: '#1f1814', robe: '#ece2cc', robe2: '#7a4a2e', cloak: true, wrap: '#fbf6ea', wrapStyle: 'turban', trousers: '#6b5a48' },
  R1: { skin: '#b88a66', beard: '#bdb6aa', robe: '#6e2e2a', wrap: '#e2d8c4', wrapStyle: 'ghutra', trousers: '#4a3a34' },
  R2: { skin: '#c09272', beard: '#2c241e', robe: '#4f6a52', wrap: '#efe8da', wrapStyle: 'cap', trousers: '#3e463c' },
};
const PASS_LOOKS = [
  { skin: '#c09272', beard: '#3a2c22', robe: '#a8937a', wrap: '#e8e0d0', wrapStyle: 'turban', trousers: '#5a4a3c' },
  { skin: '#b88a66', beard: '#2c241e', robe: '#7f8b78', wrap: '#ddd6c6', wrapStyle: 'cap', trousers: '#4a4a40' },
  { skin: '#b4865f', beard: '#2a2018', robe: '#8a7a90', wrap: '#e4dccb', wrapStyle: 'cap', trousers: '#4c4450' },
  { skin: '#bf9070', beard: '#3c3026', robe: '#9c8062', wrap: '#e9e2d2', wrapStyle: 'turban', trousers: '#54463a', bundle: '#6e5a44' },
];
const PASSERS = [
  { x0: -600, t0: 5, v: 80, dir: 1, look: 0 }, { x0: 900, t0: 5, v: 86, dir: -1, look: 1 }, { x0: 2600, t0: 5, v: 76, dir: -1, look: 2 },
  { x0: 1300, t0: 5, v: 90, dir: 1, look: 3 }, { x0: 300, t0: 28, v: 84, dir: 1, look: 2 }, { x0: 1700, t0: 28, v: 80, dir: -1, look: 0 },
  { x0: -300, t0: 46, v: 82, dir: 1, look: 1 }, { x0: 1400, t0: 46, v: 88, dir: -1, look: 3 },
];
const STREET_ON = (t) => (t >= 5.0 && t < 10.8) || (t >= 46.0 && t < 53.0);

// ------------------------------------------------------------------ the town (world X; facades stand on BASE)
const FACS = [
  { x0: -820, w: 400, h: 480, col: '#d2b18a', par: 'flat', seed: 50, wins: [[100, -360, 'arch'], [300, -360, 'arch']], door: { x: 150, w: 96, h: 180, k: 'wood', col: '#7a5236' } },
  { x0: -420, w: 420, h: 470, col: '#d9bc98', par: 'round', seed: 51, kind: 'homeM', wins: [[86, -340, 'arch', 0, 0, '#8a5a34'], [334, -340, 'arch', 0, 0, '#8a5a34']], door: { x: 160, w: 104, h: 210, k: 'anim', col: '#8a5a34' } },
  { x0: 0, w: 440, h: 520, col: '#cfa77c', par: 'crenel', seed: 52, wins: [[220, -420, 'lattice', 160, 120], [90, -200, 'slit'], [350, -200, 'slit']], door: { x: 170, w: 100, h: 190, k: 'wood', col: '#6d4a30' } },
  { x0: 440, w: 360, h: 236, col: '#cba882', par: 'round', seed: 53, kind: 'wall' },
  { x0: 800, w: 420, h: 560, col: '#dcc09a', par: 'flat', seed: 54, wins: [[110, -420, 'arch'], [310, -420, 'arch'], [210, -250, 'square']], door: { x: 160, w: 100, h: 190, k: 'wood', col: '#4f6f5a' } },
  { x0: 1220, w: 380, h: 470, col: '#caa47e', par: 'round', seed: 55, wins: [[100, -330, 'square'], [280, -330, 'square']], door: { x: 140, w: 96, h: 184, k: 'wood', col: '#7a5236' } },
  { x0: 1600, w: 200, h: 236, col: '#c9a57e', par: 'flat', seed: 56, kind: 'wall' },
  { x0: 1800, w: 560, h: 620, col: '#d4b088', par: 'crenel', seed: 57, kind: 'homeR', wins: [[110, -480, 'lattice', 150, 120], [450, -480, 'lattice', 150, 120], [300, -330, 'arch', 0, 0, '#6a3a26']], door: { x: 200, w: 120, h: 240, k: 'anim', col: '#6a3a26' } },
  { x0: 2360, w: 420, h: 500, col: '#d9bc98', par: 'flat', seed: 58, wins: [[110, -380, 'arch'], [310, -380, 'arch']], door: { x: 250, w: 96, h: 184, k: 'wood', col: '#6d4a30' } },
  { x0: 2780, w: 400, h: 540, col: '#cfae86', par: 'crenel', seed: 59, wins: [[200, -420, 'lattice', 160, 120]], door: { x: 80, w: 96, h: 184, k: 'wood', col: '#865c3a' } },
];
const HOME_M = FACS[1], HOME_R = FACS[7];
const MDOOR = { x: HOME_M.x0 + HOME_M.door.x, w: HOME_M.door.w, h: HOME_M.door.h, col: HOME_M.door.col };
const RDOOR = { x: HOME_R.x0 + HOME_R.door.x, w: HOME_R.door.w, h: HOME_R.door.h, col: HOME_R.door.col };
const MDX = MDOOR.x + MDOOR.w / 2, RDX = RDOOR.x + RDOOR.w / 2;     // -208, 2060
const BRAZIER = { X: 2236, Y: GY + 18 };

// ------------------------------------------------------------------ time of day
const TOD = {
  morning: { top: '#5d84b6', mid: '#9cbad2', low: '#efd6b0', hor: '#f6c690', far: '#9aa2b6', mid1: '#b49a82', hazeC: '#f2d2aa', hazeA: 0.4, ground: '#d6b48c', groundD: '#9c7a5a',
    grade: '#ffeed8', sunX: 0.13, sunY: 250, sunA: 1, star: 0, moon: 0, win: 0, dir: -1, rim: '#ffd8a0', rimA: 0.6, gold: 0.35, night: 0, shadowL: 1.2, dust: 0.25 },
  morning2: { top: '#5a83b8', mid: '#9dbcd4', low: '#e9dcc0', hor: '#f3d0a0', far: '#9ea7ba', mid1: '#b59d86', hazeC: '#f0d6b4', hazeA: 0.34, ground: '#d8b88f', groundD: '#9e7d5c',
    grade: '#fff2e0', sunX: 0.1, sunY: 420, sunA: 1, star: 0, moon: 0, win: 0, dir: -1, rim: '#ffdcaa', rimA: 0.55, gold: 0.2, night: 0, shadowL: 0.9, dust: 0.2 },
  noon: { top: '#4674b2', mid: '#86afd6', low: '#d3e4ec', hor: '#ece6d6', far: '#a4b0c4', mid1: '#bba48c', hazeC: '#e8e6dc', hazeA: 0.3, ground: '#dcbf98', groundD: '#a48463',
    grade: '#ffffff', sunX: 0.3, sunY: 1200, sunA: 0, star: 0, moon: 0, win: 0, dir: -1, rim: '#fff0d0', rimA: 0.4, gold: 0, night: 0, shadowL: 0.35, dust: 0.1 },
  after2: { top: '#5a7bac', mid: '#a7b4c2', low: '#f0cc98', hor: '#f4b978', far: '#a3949e', mid1: '#ad8f75', hazeC: '#f2c288', hazeA: 0.55, ground: '#d2a97c', groundD: '#977150',
    grade: '#ffd9ac', sunX: 0.86, sunY: 330, sunA: 1, star: 0, moon: 0, win: 0, dir: 1, rim: '#ffc080', rimA: 0.7, gold: 0.65, night: 0, shadowL: 1.3, dust: 0.6 },
  sunset: { top: '#33457c', mid: '#86699a', low: '#ee9c78', hor: '#ffc583', far: '#7a6688', mid1: '#8c6a6e', hazeC: '#f6ad7c', hazeA: 0.5, ground: '#d2a47c', groundD: '#8e6650',
    grade: '#f0b088', sunX: 0.16, sunY: 120, sunA: 1, star: 0, moon: 0, win: 0.2, dir: -1, rim: '#ffae6a', rimA: 0.8, gold: 1, night: 0, shadowL: 1.8, dust: 0.3 },
  dusk: { top: '#1c2450', mid: '#46467a', low: '#b4728a', hor: '#df9a80', far: '#4a4570', mid1: '#4e4466', hazeC: '#b07a8c', hazeA: 0.4, ground: '#c49c80', groundD: '#7a5a4c',
    grade: '#8e86b2', sunX: 0.84, sunY: -60, sunA: 0, star: 0.3, moon: 0, win: 0.7, dir: 1, rim: '#ff9e70', rimA: 0.4, gold: 0.6, night: 0.5, shadowL: 0.4, dust: 0 },
  night: { top: '#050a20', mid: '#0d1740', low: '#1b285c', hor: '#2c3a72', far: '#1a2250', mid1: '#151c40', hazeC: '#26346a', hazeA: 0.35, ground: '#c49c80', groundD: '#7a5a4c',
    grade: '#3e4c8c', sunX: 0.5, sunY: -200, sunA: 0, star: 1, moon: 1, win: 0.75, dir: -1, rim: '#9fb0ff', rimA: 0.35, gold: 0, night: 1, shadowL: 0, dust: 0 },
  dawn: { top: '#2c3a72', mid: '#6a6c9e', low: '#d89a8e', hor: '#f6c092', far: '#6e6c90', mid1: '#7c6c7c', hazeC: '#e0a890', hazeA: 0.4, ground: '#d0aa86', groundD: '#8c6a54',
    grade: '#d8b8b0', sunX: 0.1, sunY: 30, sunA: 0.8, star: 0.2, moon: 0, win: 0.2, dir: -1, rim: '#ffc090', rimA: 0.5, gold: 0.6, night: 0.3, shadowL: 1.4, dust: 0 },
};
const LAPSE = { a: 53.0, b: 58.4, f0: 0.34, f1: 2.8 };     // days pass: phase of the day 0 = midnight, 0.5 = noon
const SEG = [
  [0, 5.0, [[0, TOD.morning], [5.0, TOD.morning]]],
  [5.0, 21.0, [[5.0, TOD.morning], [15.0, TOD.morning2], [21.0, TOD.morning2]]],
  [21.0, 28.4, [[21.0, TOD.morning], [28.4, TOD.morning2]]],
  [28.4, 35.4, [[28.4, TOD.noon], [35.4, TOD.noon]]],
  [35.4, 40.0, [[35.4, TOD.sunset], [39.0, TOD.sunset], [40.0, TOD.dusk]]],
  [40.0, 46.0, [[40.0, TOD.night], [46.0, TOD.night]]],
  [46.0, LAPSE.a, [[46.0, TOD.morning], [53.0, TOD.morning2]]],
];
const PHASE_KF = [[0, TOD.night], [0.2, TOD.night], [0.27, TOD.dawn], [0.36, TOD.morning2], [0.5, TOD.noon], [0.64, TOD.after2], [0.72, TOD.sunset], [0.79, TOD.dusk], [0.86, TOD.night], [1, TOD.night]];
// each day the time slows while he brings his basket (phase 0.4 .. 0.6), and runs fast through the nights
const PHK = [[53.0, 0.34], [53.3, 0.4], [54.4, 0.6], [54.95, 1.4], [56.05, 1.6], [56.6, 2.4], [57.7, 2.6], [58.4, 2.8]];
function phaseAt(t) { return K.keys(t, PHK, (u) => u); }
function phaseP(f) {
  f = f % 1; const P = { ...K.palAt(f, PHASE_KF) };
  const s = (f - 0.25) / 0.5;
  P.sunX = K.lerp(0.04, 0.96, s); P.sunY = Math.sin(Math.PI * K.clamp(s)) * 1000 - 80; P.sunA = s > -0.05 && s < 1.05 ? 1 : 0;
  return P;
}
function tod(t) {
  for (const [a, b, kf] of SEG) if (t < b) return K.palAt(t, kf);
  if (t < LAPSE.b) return phaseP(phaseAt(t));
  return phaseP(K.lerp(LAPSE.f1, 2.83, K.prog(t, LAPSE.b, 74)));
}

// ------------------------------------------------------------------ shots and cameras
const look = (X, Y, z, sy, sx = 540, extra = {}) => ({ x: X, y: Y, z, hy: sy, cx: sx, ...extra });
const kk = (t, kf) => K.keys(t, kf, K.ease.inOutSine);
const SHOTS = [
  // 0 cover: the man with his basket at the shut door
  { a: 0, b: 5.0, cam: (t) => look(K.lerp(1996, 1990, t / 5), GY, K.lerp(1.78, 1.92, K.ease.inOutSine(t / 5)), 1790) },
  // 1 his house: he steps out with the basket; the camera follows him down the street
  { a: 5.0, b: 10.8, fade: 0.9, cam: (t) => look(kk(t, [[5.0, -200], [6.4, -170], [10.8, wX('M', 10.8) + 90]]), kk(t, [[5.0, GY - 0.3 * MH], [7.2, GY]]),
    kk(t, [[5.0, 1.6], [7.2, 1.15], [10.8, 1.05]]), kk(t, [[5.0, 1450], [7.2, 1680], [10.8, 1680]]), 540, { fg: 1 }) },
  // 2 wide: the relatives at their door; he arrives
  { a: 10.8, b: 15.0, cam: (t) => look(kk(t, [[10.8, 1840], [15.0, 1950]]), GY, kk(t, [[10.8, 0.82], [15.0, 1.08]]), 1690) },
  // 3a two-shot: he greets them; they turn away and go in
  { a: 15.0, b: 18.0, cam: (t) => look(K.lerp(1950, 1975, K.prog(t, 15, 18)), GY, K.lerp(1.3, 1.42, K.ease.inOutSine(K.prog(t, 15, 18))), 1700) },
  // 3b medium: the shut door; he knocks; no answer
  { a: 18.0, b: 21.0, cam: (t) => look(K.lerp(2010, 2000, K.prog(t, 18, 21)), GY - 0.45 * MH, K.lerp(1.66, 1.78, K.ease.inOutSine(K.prog(t, 18, 21))), 1290) },
  // 4a another day: he holds out the basket
  { a: 21.0, b: 24.0, fade: 0.7, cam: (t) => look(K.lerp(1996, 2004, K.prog(t, 21, 24)), GY - 0.5 * MH, K.lerp(1.62, 1.72, K.ease.inOutSine(K.prog(t, 21, 24))), 1240) },
  // 4b the elder sets it down without a look and waves him off
  { a: 24.0, b: 26.0, cam: (t) => look(K.lerp(2080, 2070, K.prog(t, 24, 26)), GY - 0.5 * MH, K.lerp(1.78, 1.84, K.prog(t, 24, 26)), 1240) },
  // 4c close on the man: the door shut on him, the basket left on the ground
  { a: 26.0, b: 28.4, cam: (t) => look(K.lerp(1985, 1995, K.prog(t, 26, 28.4)), GY - 0.62 * MH, K.lerp(2.4, 2.55, K.ease.inOutSine(K.prog(t, 26, 28.4))), 1150) },
  // 5a the street: the harsh words
  { a: 28.4, b: 31.6, fade: 0.6, cam: (t) => look(K.lerp(950, 965, K.prog(t, 28.4, 31.6)), GY, K.lerp(1.34, 1.42, K.ease.inOutSine(K.prog(t, 28.4, 31.6))), 1720) },
  // 5b close on the man: calm, his hand on his chest
  { a: 31.6, b: 33.2, cam: (t) => look(K.lerp(864, 870, K.prog(t, 31.6, 33.2)), GY - 0.76 * MH, K.lerp(3.3, 3.5, K.ease.inOutSine(K.prog(t, 31.6, 33.2))), 1040, 540, { dof: 5 }) },
  // 5c two-shot: he walks away
  { a: 33.2, b: 35.4, cam: (t) => look(K.lerp(960, 900, K.prog(t, 33.2, 35.4)), GY, K.lerp(1.36, 1.3, K.prog(t, 33.2, 35.4)), 1720) },
  // 6 sunset: he walks home and goes in
  { a: 35.4, b: 40.0, fade: 0.8, cam: (t) => look(Math.max(wX('M', t) - 110, -150) + 10 * Math.sin(t * 0.6), GY, kk(t, [[35.4, 1.0], [40.0, 1.12]]), 1680, 540, { fg: 1 }) },
  // 7a night: the hot ashes in the brazier
  { a: 40.0, b: 42.2, fade: 0.8, cam: (t) => look(K.lerp(2232, 2238, K.prog(t, 40, 42.2)), GY - 0.1 * MH, K.lerp(4.9, 4.5, K.ease.inOutSine(K.prog(t, 40, 42.2))), 1260, 540, { dof: 5 }) },
  // 7b pull back: the elder and the basket
  { a: 42.2, b: 46.0, cam: (t) => look(kk(t, [[42.2, 2230], [46.0, 2210]]), GY - 0.3 * MH, kk(t, [[42.2, 2.6], [43.4, 1.9], [46.0, 2.05]]), kk(t, [[42.2, 1330], [43.4, 1400], [46.0, 1380]])) },
  // 8 morning: he sets out again
  { a: 46.0, b: LAPSE.a, fade: 0.8, cam: (t) => look(kk(t, [[46.0, -200], [47.4, -150], [53.0, wX('M', 53.0) + 110]]), kk(t, [[46.0, GY - 0.3 * MH], [48.0, GY]]),
    kk(t, [[46.0, 1.55], [48.0, 1.1], [53.0, 1.0]]), kk(t, [[46.0, 1450], [48.0, 1690], [53.0, 1690]]), 540, { fg: 1 }) },
  // 9 days pass at the relatives' door; then dusk (the hadith pages come over this shot)
  { a: LAPSE.a, b: 1e9, fade: 0.8, cam: (t) => look(kk(t, [[53.0, 1930], [58.4, 1990], [74, 2040]]), GY, kk(t, [[53.0, 0.86], [58.4, 0.8], [74, 0.74]]), kk(t, [[53.0, 1700], [74, 1720]])) },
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
const CARRY = [0.07, -0.43];                         // the near hand holding the basket by its handle, at the hip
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
const tap = (t, ks) => ks.reduce((m, k) => Math.max(m, Math.exp(-Math.pow((t - k) / 0.07, 2))), 0);
const GIVE = [2000, GY - 0.52 * MH];                  // where the basket changes hands at the door
// the basket: who holds it (or where it lies) at time t
function basketAt(t) {
  if (t < 5.0) return { by: 'M', how: 'carry' };
  if (t >= 21.0 && t < 23.4) return { by: 'M', how: t >= 22.6 ? 'offer' : 'carry' };
  if (t >= 23.4 && t < 24.5) return { by: 'R1', how: 'two' };
  if (t >= 24.5 && t < 28.4) return { ground: [2166, GY + 8] };
  if (t >= 40.0 && t < 46.0) return { ground: [2108, GY + 6] };
  if (t >= 46.0 && t < LAPSE.a) return { by: 'M', how: 'carry' };
  if (t >= LAPSE.a) {
    const L = lapseM(t);
    if (L && L.u < 0.5) return { by: 'M', how: 'carry' };
    const p = t < LAPSE.b ? phaseAt(t) : LAPSE.f1, f = p % 1;
    if (f > 0.5 && f < 0.97) return { ground: [2150, GY + 8], a: L && L.u < 0.56 ? K.sstep(0.5, 0.56, L.u) : 1 - K.sstep(0.9, 0.97, f) };
    if (t >= LAPSE.b) return { ground: [2150, GY + 8], a: 1 };
  }
  return null;
}
// the time-lapse: each day he walks to their door, sets his basket down and walks back
function lapseM(t) {
  if (t < LAPSE.a || t >= LAPSE.b) return null;
  const f = phaseAt(t) % 1, u = (f - 0.4) / 0.2;
  if (u < 0 || u > 1) return null;
  return { u };
}

// the man (cream robe, brown cloak, white turban, black beard)
function stateM(t) {
  const a = { who: 'M', X: 1930, Y: GY, sc: 1, facing: 1, look: LOOK.M, on: true };
  let lean = 0.01, head = breathe(t), hands = [REST[0], REST[1].slice()];
  const bk = basketAt(t);
  if (bk && bk.by === 'M' && bk.how === 'carry') hands[1] = CARRY;
  if (t < 5.0) {
    // cover: he knocks at the shut door, the basket in his other hand
    const kn = 1 - io(t, 2.6, 3.0), tp = tap(t, [0.9, 1.3, 1.7]);
    const doorP = toLocal(a, RDOOR.x + 6, BASE - 128);
    hands[0] = mixP(REST[0], [doorP[0] - 0.05 + 0.05 * tp, doorP[1]], kn);
    head += 0.04 * kn - 0.03 * io(t, 3.2, 4.2);
  } else if (t < 10.8) {
    // he steps out of his house and sets off
    const out = io(t, 5.45, 6.15);
    a.X = K.lerp(MDX, -190, out); a.Y = K.lerp(DOORLANE.Y, GY, out); a.sc = K.lerp(DOORLANE.sc, 1, out); a.dim = 1 - out;
    a.alpha = K.sstep(5.35, 5.75, t);
    if (t < 6.15) return { ...a, pose: K.walkPose(Math.max(0, t - 5.45) * 0.9, { lean: 0.05 }) };
    const ws = walkState('M', t); a.X = ws.X;
    if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.05 }) };
  } else if (t < 21.0) {
    const ws = walkState('M', t); a.X = ws.X;
    if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.05 }) };
    // he raises his hand in greeting; they go in; he knocks at the shut door; he waits
    const greet = pulse(t, 14.45, 14.85, 15.9, 16.3), low = io(t, 17.3, 17.8) * (1 - io(t, 18.2, 18.4));
    hands[1] = mixP(REST[1], [0.13, -0.97], greet);
    const kn = pulse(t, 19.05, 19.2, 20.0, 20.25), tp = tap(t, [19.25, 19.55, 19.85]);
    const doorP = toLocal(a, RDOOR.x + 8, BASE - 128);
    if (t > 19.0) hands[1] = mixP(REST[1], [doorP[0] - 0.05 + 0.05 * tp, doorP[1]], kn);
    const wait = io(t, 20.3, 20.7);
    head += 0.12 * low + 0.14 * wait + 0.03 * greet; lean += 0.03 * low + 0.04 * wait;
  } else if (t < 28.4) {
    // another day: he knocks, holds the basket out, it is taken and set down; the door shuts; he walks off
    a.X = 1930;
    const kn = pulse(t, 21.05, 21.2, 21.75, 21.95), tp = tap(t, [21.3, 21.6]);
    const doorP = toLocal(a, RDOOR.x + 6, BASE - 128);
    hands[0] = mixP(REST[0], [doorP[0] - 0.05 + 0.05 * tp, doorP[1]], kn);
    const offer = io(t, 22.6, 23.15) * (1 - io(t, 23.5, 23.9));
    const g = toLocal(a, GIVE[0], GIVE[1]);
    if (t >= 22.4 && t < 24.0) hands = [mixP(REST[0], [g[0] - 0.05, g[1] + 0.01], offer), mixP(t < 23.4 ? CARRY : REST[1], [g[0] + 0.02, g[1]], offer)];
    const down = io(t, 24.6, 25.1), look2 = io(t, 26.2, 26.8);
    head += 0.05 * offer + 0.1 * down + 0.06 * look2; lean += 0.05 * offer + 0.03 * down;
    a.facing = turn(t, 27.3, 1, -1, 0.3);
    const ws = walkState('M', t);
    if (t >= 27.6) { a.X = ws.X; if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.07 }) }; }
  } else if (t < 35.4) {
    // in the street: they speak harshly to him; he stays calm, his hand on his chest; then he walks away
    a.X = 840;
    const ch = io(t, 28.9, 29.5) * (1 - io(t, 34.2, 34.6)), nod = pulse(t, 33.6, 33.8, 33.9, 34.1);
    hands[1] = mixP(REST[1], [0.085, -0.7], ch);
    head += 0.14 * ch + 0.08 * nod; lean += 0.03 * ch;
    a.facing = turn(t, 34.45, 1, -1, 0.35);
    const ws = walkState('M', t);
    if (t >= 34.9) { a.X = ws.X; if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.05 }) }; }
  } else if (t < 40.0) {
    // sunset: home; he goes in
    const ws = walkState('M', t); a.X = ws.X; a.facing = -1;
    if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.05 }) };
    const inn = io(t, 39.5, 40.0);
    a.X = K.lerp(ws.X, MDX, inn); a.Y = K.lerp(GY, DOORLANE.Y, inn); a.sc = K.lerp(1, DOORLANE.sc, inn); a.dim = inn; a.alpha = 1 - K.sstep(39.6, 39.98, t);
    if (t > 39.5) return { ...a, pose: K.walkPose(1 + (t - 39.5) * 0.8, { lean: 0.05 }) };
  } else if (t < 46.0) {
    a.on = false; a.pose = K.standPose({}); return a;
  } else if (t < LAPSE.a) {
    // morning: out again with a basket
    const out = io(t, 46.25, 46.95);
    a.X = K.lerp(MDX, -190, out); a.Y = K.lerp(DOORLANE.Y, GY, out); a.sc = K.lerp(DOORLANE.sc, 1, out); a.dim = 1 - out;
    a.alpha = K.sstep(46.15, 46.55, t);
    if (t < 46.95) { const p = K.walkPose(Math.max(0, t - 46.25) * 0.9, { lean: 0.05 }); p.hands[1] = CARRY; return { ...a, pose: p }; }
    const ws = walkState('M', t); a.X = ws.X;
    if (ws.walking) { const p = K.walkPose(ws.walking.dist, { lean: 0.03 }); p.hands[1] = CARRY; return { ...a, pose: p }; }
  } else {
    const L = lapseM(t);
    if (!L) { a.on = false; a.pose = K.standPose({}); return a; }
    const u = L.u, inU = K.clamp(u / 0.4), outU = K.clamp((u - 0.6) / 0.4);
    a.alpha = K.sstep(0, 0.08, u) * (1 - K.sstep(0.92, 1, u));
    if (u < 0.4) { a.X = K.lerp(1660, 1960, inU); a.facing = 1; const p = K.walkPose(inU * 0.83, { lean: 0.04 }); p.hands[1] = CARRY; return { ...a, pose: p }; }
    if (u > 0.6) { a.X = K.lerp(1960, 1660, outU); a.facing = -1; return { ...a, pose: K.walkPose(outU * 0.83, { lean: 0.04 }) }; }
    a.X = 1960; const bend = Math.sin(Math.PI * (u - 0.4) / 0.2);
    hands[1] = mixP(CARRY, [0.28, -0.12], bend); lean += 0.35 * bend;
    if (u > 0.5) hands[1] = mixP([0.28, -0.12], REST[1], (u - 0.5) / 0.1);
  }
  a.pose = K.standPose({ lean, hands, headTilt: head });
  return a;
}
// the elder relative (dark red robe, grey beard)
function stateR1(t) {
  const a = { who: 'R1', X: 1990, Y: GY, sc: 1, facing: 1, look: LOOK.R1, on: false };
  let lean = 0.02, head = breathe(t, 1.1), hands = [REST[0], REST[1].slice()];
  if (t >= 10.8 && t < 17.4) {
    a.on = true;
    const talk = pulse(t, 11.2, 11.5, 13.6, 14.0), beat = Math.sin((t - 11.2) * 2 * Math.PI * 0.8) * 0.03;
    hands[1] = mixP(REST[1], [0.2, -0.6 + beat], talk);
    a.facing = t < 15.35 ? 1 : turn(t, 15.35, 1, -1, 0.3);
    if (t >= 16.15) a.facing = turn(t, 16.15, -1, 1, 0.3);
    const inn = io(t, 16.5, 17.3);
    a.X = K.lerp(1990, RDX - 14, inn); a.Y = K.lerp(GY, DOORLANE.Y, inn); a.sc = K.lerp(1, DOORLANE.sc, inn); a.dim = inn; a.alpha = 1 - K.sstep(16.8, 17.35, t);
    if (t > 16.5) return { ...a, pose: K.walkPose((t - 16.5) * 0.7, { lean: 0.05 }) };
    head += 0.04 * talk - 0.06 * pulse(t, 15.4, 15.6, 16.0, 16.2);
  } else if (t >= 22.3 && t < 26.9) {
    // he steps out, takes the basket, sets it down without a look, waves the man off and goes back in
    a.on = true;
    const out = io(t, 22.3, 22.9), back = io(t, 26.1, 26.85);
    a.X = K.lerp(RDX, 2070, out * (1 - back)) + (back > 0 ? 0 : 0); a.Y = K.lerp(DOORLANE.Y, GY, out * (1 - back)); a.sc = K.lerp(DOORLANE.sc, 1, out * (1 - back));
    a.dim = 1 - out * (1 - back); a.alpha = K.sstep(22.3, 22.6, t) * (1 - K.sstep(26.4, 26.85, t));
    a.facing = -1;
    if (t < 22.9) return { ...a, pose: K.walkPose((t - 22.3) * 0.8, { lean: 0.04 }) };
    const take = io(t, 23.15, 23.45);
    const g = toLocal(a, GIVE[0], GIVE[1]);
    hands = [mixP(REST[0], [g[0] - 0.02, g[1] + 0.01], take), mixP(REST[1], [g[0] + 0.05, g[1]], take)];
    a.facing = turn(t, 23.75, -1, 1, 0.35);
    if (t >= 23.75) {
      const bend = io(t, 24.05, 24.45) * (1 - io(t, 24.6, 24.95));
      const hold = [[0.14, -0.52], [0.19, -0.52]], floor = [[0.24, -0.12], [0.3, -0.12]];
      const h0 = mixP(mixP(hold[0], floor[0], bend), REST[0], io(t, 24.5, 24.8)), h1 = mixP(mixP(hold[1], floor[1], bend), REST[1], io(t, 24.5, 24.8));
      hands = [h0, h1]; lean += 0.5 * bend;
      a.facing = t >= 24.8 ? turn(t, 24.8, 1, -1, 0.3) : a.facing;
    }
    if (t >= 25.0) {
      // the dismissive wave: the back of the hand flicked away, twice
      const w = pulse(t, 25.05, 25.25, 25.75, 25.95), flick = 0.5 + 0.5 * Math.sin((t - 25.1) * 2 * Math.PI * 2.2);
      hands = [REST[0], mixP(REST[1], mixP([0.16, -0.6], [0.06, -0.46], flick), w)];
      head += -0.06 * w; lean -= 0.02 * w;
      a.facing = t >= 25.95 ? turn(t, 25.95, -1, 1, 0.3) : -1;
    }
    if (t > 26.1) return { ...a, pose: K.walkPose((t - 26.1) * 0.7, { lean: 0.04 }) };
  } else if (t >= 28.4 && t < 35.4) {
    // the harsh words in the street (pointing, jabbing the air): nobody touches anybody
    a.on = true; a.X = 1020; a.facing = -1;
    const g = pulse(t, 28.4, 28.6, 34.9, 35.3), jab = Math.sin((t - 28.4) * 2 * Math.PI * 1.9), sw = Math.sin((t - 28.4) * 2 * Math.PI * 0.7);
    hands = [mixP(REST[0], [-0.04, -0.52], g), mixP(REST[1], [0.16 + 0.025 * jab, -0.74 + 0.05 * sw], g)];
    lean += 0.07 * g + 0.02 * jab * g; head += (-0.05 + 0.04 * jab) * g;
  } else if (t >= 40.0 && t < 46.0) {
    // night, by the brazier: he looks at the man's basket beside him and lowers his head
    a.on = true; a.X = 2172; a.Y = GY + 4; a.fire = 1;
    a.facing = t < 42.9 ? 1 : turn(t, 42.9, 1, -1, 0.4);
    if (t >= 43.9) a.facing = turn(t, 43.9, -1, 1, 0.4);
    const warm = pulse(t, 40.2, 40.6, 42.4, 42.8), low = io(t, 44.2, 44.9), hand = io(t, 44.6, 45.2);
    const h1 = mixP(mixP([0.17, -0.17], [0.22, -0.26], warm), [0.1, -0.5], hand);
    a.pose = K.sitPose({ lean: 0.06 + 0.06 * warm + 0.12 * low, hands: [[0.16, -0.17], h1], headTilt: head + 0.08 * io(t, 43.3, 43.7) + 0.22 * low });
    return a;
  }
  a.pose = K.standPose({ lean, hands, headTilt: head });
  return a;
}
// the younger relative (green robe, cap)
function stateR2(t) {
  const a = { who: 'R2', X: 2130, Y: GY, sc: 1, facing: -1, look: LOOK.R2, on: false };
  let lean = 0.02, head = breathe(t, 2.3), hands = [REST[0], REST[1].slice()];
  if (t >= 10.8 && t < 17.6) {
    a.on = true;
    const nod = pulse(t, 12.0, 12.2, 12.3, 12.5) + pulse(t, 13.0, 13.2, 13.3, 13.5), talk = pulse(t, 13.9, 14.2, 15.0, 15.3);
    hands[1] = mixP(REST[1], [0.19, -0.6 + 0.03 * Math.sin(t * 5)], talk);
    head += 0.1 * nod + 0.04 * talk - 0.05 * pulse(t, 15.4, 15.6, 16.1, 16.3);
    a.facing = t < 16.3 ? -1 : turn(t, 16.3, -1, 1, 0.3);
    const inn = io(t, 16.7, 17.5);
    a.X = K.lerp(2130, RDX + 16, inn); a.Y = K.lerp(GY, DOORLANE.Y, inn); a.sc = K.lerp(1, DOORLANE.sc, inn); a.dim = inn; a.alpha = 1 - K.sstep(17.0, 17.55, t);
    if (t > 16.7) return { ...a, pose: K.walkPose((t - 16.7) * 0.7, { lean: 0.05 }) };
  } else if (t >= 28.4 && t < 35.4) {
    a.on = true; a.X = 1135; a.Y = GY - 14; a.facing = -1;
    const g = pulse(t, 28.5, 28.8, 34.9, 35.3), w1 = Math.sin((t - 28.4) * 2 * Math.PI * 1.3), w2 = Math.sin((t - 28.4) * 2 * Math.PI * 1.3 + 2);
    hands = [mixP(REST[0], [0.1 + 0.03 * w2, -0.82 + 0.06 * w2], g), mixP(REST[1], [0.14 + 0.03 * w1, -0.86 + 0.07 * w1], g)];
    lean += 0.05 * g; head += 0.05 * w1 * g;
  } else if (t >= 40.0 && t < 46.0) {
    a.on = true; a.X = 2306; a.Y = GY + 6; a.facing = -1; a.fire = 1;
    const warm = pulse(t, 40.4, 40.8, 43.4, 43.8), low = io(t, 44.7, 45.4);
    a.pose = K.sitPose({ lean: 0.08 + 0.05 * warm + 0.08 * low, hands: [[0.16, -0.17], mixP([0.18, -0.16], [0.24, -0.27], warm)], headTilt: head + 0.15 * low });
    return a;
  }
  a.pose = K.standPose({ lean, hands, headTilt: head });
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
  let light = { dir: P.dir, rim: P.rim, rimA: P.rimA * (1 - 0.6 * (a.dim || 0)), key: '#fff1da', keyA: 0.14 * (1 - (a.dim || 0)), amb: '#2a1c14', ambA: 0.32 * (a.dim || 0) + (a.passer ? 0.1 : 0), tex: 0.12 };
  if (a.fire) {   // lit by the embers of the brazier
    const fl = 0.85 + 0.1 * Math.sin(CUR_T * 7 + a.X) + 0.05 * Math.sin(CUR_T * 13);
    light = { dir: Math.sign(BRAZIER.X - a.X), rim: '#ff9a48', rimA: 0.95 * fl, rimW: 0.016, key: '#ffb070', keyA: 0.32 * fl, shadow: '#0a0612', amb: '#120a1c', ambA: 0.18, tex: 0.1 };
  }
  castShadow(ctx, sx, sy, s, P, a);
  K.figure(ctx, sx, sy, s, a.facing, a.pose, a.look, light, { shadowA: 0.42 * al, alpha: al });
  a.screen = { sx, sy, s, z };
  const bk = basketAt(CUR_T);
  if (bk && bk.by === a.who && a.pose._hands) {
    const f = a.facing, H = a.pose._hands, pt = (h) => [sx + f * h[0] * s, sy + h[1] * s];
    const hn = pt(H[1]), hf = pt(H[0]);
    ctx.save(); ctx.globalAlpha = al;
    if (bk.how === 'carry') basket(ctx, hn[0], hn[1] + 0.085 * s, s, true);
    else basket(ctx, (hn[0] + hf[0]) / 2, (hn[1] + hf[1]) / 2 + 0.01 * s, s, false);
    ctx.restore();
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
// a woven basket of dates (handle up when carried)
function basket(ctx, x, y, s, handle) {
  const w = 0.2 * s, h = 0.085 * s;
  ctx.save(); ctx.translate(x, y);
  if (handle) { ctx.strokeStyle = '#7a5530'; ctx.lineWidth = Math.max(1.5, 0.012 * s); ctx.beginPath(); ctx.ellipse(0, -h * 0.25, w * 0.32, h * 1.05, 0, Math.PI, 0); ctx.stroke(); }
  // the heap of dates
  const dc = ['#5a2a16', '#6e3418', '#4a2010', '#7a3a1c'];
  for (let k = 0; k < 13; k++) { const u = (k % 7) / 6 - 0.5, row = k >= 7 ? 1 : 0; ctx.fillStyle = dc[k % 4]; ctx.beginPath(); ctx.ellipse(u * w * 0.78 + row * w * 0.06, -h * 0.28 - row * h * 0.28 - Math.cos(u * 2) * h * 0.12, w * 0.075, w * 0.05, u, 0, K.TAU); ctx.fill(); }
  ctx.fillStyle = K.rgba('#ffd9a0', 0.25); for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.arc((k / 4 - 0.5) * w * 0.6, -h * 0.42, w * 0.018, 0, K.TAU); ctx.fill(); }
  // the woven body
  const g = ctx.createLinearGradient(0, -h * 0.3, 0, h * 0.6); g.addColorStop(0, '#c99a58'); g.addColorStop(1, '#8a6232');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-w / 2, -h * 0.3); ctx.lineTo(w / 2, -h * 0.3); ctx.quadraticCurveTo(w * 0.46, h * 0.55, w * 0.3, h * 0.62); ctx.lineTo(-w * 0.3, h * 0.62); ctx.quadraticCurveTo(-w * 0.46, h * 0.55, -w / 2, -h * 0.3); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#5a3a1a', 0.55); ctx.lineWidth = Math.max(1, 0.004 * s);
  for (let k = 1; k < 4; k++) { const yy = -h * 0.3 + (k * h * 0.92) / 4; ctx.beginPath(); ctx.moveTo(-w * (0.5 - 0.05 * k), yy); ctx.lineTo(w * (0.5 - 0.05 * k), yy); ctx.stroke(); }
  for (let k = -4; k <= 4; k++) { ctx.beginPath(); ctx.moveTo((k / 9) * w, -h * 0.3); ctx.lineTo((k / 9) * w * 0.7, h * 0.6); ctx.stroke(); }
  ctx.fillStyle = '#b08448'; ctx.beginPath(); ctx.ellipse(0, -h * 0.3, w / 2, h * 0.12, 0, 0, K.TAU); ctx.fill();
  ctx.restore();
}

// ------------------------------------------------------------------ the street (town layer: graded as a whole)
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
// palms behind the garden walls (drawn before the facades)
function gardenPalms(x, cam, t, P) {
  for (const [X, hh, ph] of [[520, 560, 0], [700, 470, 1.7], [1680, 520, 3.1]]) {
    const [px, py, z] = S(cam, X, BASE - 24), h = hh * z;
    if (px < -400 || px > K.W + 400) continue;
    const sway = Math.sin(t * 0.8 + ph) * 0.5 + Math.sin(t * 1.9 + ph) * 0.2;
    const trunk = K.mix('#7a5a3c', '#22202e', P.night), leaf = K.mix('#4f6a3a', '#141c26', P.night), leafD = K.shade(leaf, -0.25);
    const tx = px + 14 * z + sway * 6 * z, ty = py - h;
    x.save(); x.lineCap = 'round'; x.strokeStyle = trunk; x.lineWidth = 22 * z;
    x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo(px + 26 * z, py - h * 0.5, tx, ty); x.stroke();
    x.strokeStyle = K.rgba('#000000', 0.22); x.lineWidth = 3 * z;
    for (let k = 1; k < 12; k++) { const u = k / 12, cx = K.lerp(px, tx, u) + Math.sin(u * Math.PI) * 15 * z, cy = K.lerp(py, ty, u); x.beginPath(); x.moveTo(cx - 10 * z, cy); x.lineTo(cx + 10 * z, cy - 4 * z); x.stroke(); }
    for (let k = 0; k < 11; k++) {
      const a = -Math.PI / 2 + (k / 10 - 0.5) * 3.6 + sway * 0.05 * (k % 2 ? 1 : -1), L = (150 + 36 * (k % 3)) * z;
      const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.55 + L * 0.32;
      x.fillStyle = k % 2 ? leaf : leafD;
      x.beginPath(); x.moveTo(tx, ty);
      x.quadraticCurveTo(tx + Math.cos(a) * L * 0.6, ty + Math.sin(a) * L * 0.6 - L * 0.16, ex, ey);
      x.quadraticCurveTo(tx + Math.cos(a) * L * 0.5, ty + Math.sin(a) * L * 0.5 + L * 0.03, tx, ty + 4 * z); x.fill();
    }
    x.restore();
  }
}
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
function openM(t) {
  if (t > 4.5 && t < 8) return io(t, 5.05, 5.4) * (1 - io(t, 6.4, 6.9));
  if (t > 38.5 && t < 41) return io(t, 39.2, 39.55) * (1 - io(t, 40.0, 40.4));
  if (t > 45.5 && t < 48.5) return io(t, 45.95, 46.3) * (1 - io(t, 47.4, 47.9));
  return 0;
}
function openR(t) {
  if (t >= 10.8 && t < 18.4) return 1 - io(t, 17.6, 18.2);
  if (t >= 21.5 && t < 27.6) return io(t, 22.0, 22.45) * (1 - io(t, 26.9, 27.4));
  return 0;
}
// the relatives' brazier at night: a copper bowl of hot ashes with embers breathing under the ash, sparks, thin smoke
function brazier(x, cam, t) {
  if (t < 40.0 || t >= 46.0) return;
  const [bx, by, z] = S(cam, BRAZIER.X, BRAZIER.Y), r = 0.13 * MH * z;
  if (bx < -r * 3 || bx > K.W + r * 3) return;
  // a straw mat under the two men
  const [m0, my] = S(cam, 2110, GY + 12), [m1] = S(cam, 2380, GY + 12);
  x.fillStyle = '#7a4a30'; x.beginPath(); x.ellipse((m0 + m1) / 2, my, (m1 - m0) / 2, 10 * z, 0, 0, K.TAU); x.fill();
  // legs and bowl
  x.fillStyle = '#3a2418';
  for (const k of [-0.7, 0, 0.7]) x.fillRect(bx + k * r - 0.06 * r, by - 0.5 * r, 0.12 * r, 0.5 * r);
  const g = x.createLinearGradient(bx - r, 0, bx + r, 0); g.addColorStop(0, '#5a2e18'); g.addColorStop(0.45, '#a8582e'); g.addColorStop(1, '#4a2614');
  x.fillStyle = g; x.beginPath(); x.moveTo(bx - r, by - 0.95 * r); x.quadraticCurveTo(bx - r * 0.95, by - 0.38 * r, bx, by - 0.36 * r); x.quadraticCurveTo(bx + r * 0.95, by - 0.38 * r, bx + r, by - 0.95 * r); x.closePath(); x.fill();
  // the ash bed (grey) with glowing cracks that breathe
  x.save(); x.beginPath(); x.ellipse(bx, by - 0.95 * r, r * 0.96, r * 0.24, 0, 0, K.TAU); x.clip();
  x.fillStyle = '#6e6660'; x.fillRect(bx - r, by - 1.25 * r, 2 * r, 0.6 * r);
  for (let i = 0; i < 26; i++) {
    const u = K.rnd(i, 901) - 0.5, v = K.rnd(i, 902) - 0.5, br = 0.5 + 0.5 * Math.sin(t * (1.3 + K.rnd(i, 903)) + i * 1.7);
    x.fillStyle = K.mix('#8a3a1a', '#ffb040', br * K.rnd(i, 904));
    x.beginPath(); x.ellipse(bx + u * r * 1.7, by - 0.95 * r + v * r * 0.34, r * (0.06 + 0.06 * K.rnd(i, 905)), r * 0.03, 0, 0, K.TAU); x.fill();
  }
  x.fillStyle = K.rgba('#b8b0a8', 0.55);
  for (let i = 0; i < 18; i++) { x.beginPath(); x.arc(bx + (K.rnd(i, 906) - 0.5) * r * 1.6, by - 0.95 * r + (K.rnd(i, 907) - 0.5) * r * 0.3, r * 0.04, 0, K.TAU); x.fill(); }
  x.restore();
  x.strokeStyle = '#c87a40'; x.lineWidth = Math.max(1, 0.04 * r); x.beginPath(); x.ellipse(bx, by - 0.95 * r, r * 0.98, r * 0.25, 0, 0, K.TAU); x.stroke();
  // thin smoke
  K.emit(t, { rate: 2.2, life: 3.0, t0: 40.0, seed: 911 }, (i, age, u, rr) => {
    K.puff(x, bx + (rr(0) - 0.5) * r * 0.6 + Math.sin(age * 1.3 + i) * r * 0.3, by - r - age * r * 1.4, r * (0.25 + 0.9 * u), '#9a9098', 0.16 * Math.sin(Math.PI * u), i, rr(1) * 6);
  });
}
function brazierLight(ctx, cam, t) {
  if (t < 40.0 || t >= 46.0) return;
  const [bx, by, z] = S(cam, BRAZIER.X, BRAZIER.Y), r = 0.13 * MH * z, fl = 0.85 + 0.1 * Math.sin(t * 7) + 0.05 * Math.sin(t * 13 + 1);
  K.glow(ctx, bx, by - r, 900 * z * 0.5, '#ff8a3a', 0.32 * fl);
  K.glow(ctx, bx, by - r, r * 2.2, '#ffb050', 0.55 * fl, 'lighter', 0.5);
  // sparks rising from the embers
  K.emit(t, { rate: 9, life: 1.4, t0: 40.0, seed: 921 }, (i, age, u, rr) => {
    const sx = bx + (rr(0) - 0.5) * r * 1.4 + Math.sin(age * 4 + i) * r * 0.12, sy = by - r - age * r * (1.2 + rr(1) * 1.4);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.9 * (1 - u); ctx.fillStyle = '#ffc070';
    ctx.beginPath(); ctx.arc(sx, sy, Math.max(1, r * 0.025 * (1 - u * 0.5)), 0, K.TAU); ctx.fill(); ctx.restore();
  });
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
function facades(x, cam) {
  x.imageSmoothingQuality = 'high';
  for (const s of SPR) {
    const [sx, sy, z] = S(cam, s.X0, s.Y0);
    const w = s.w * z, h = s.h * z;
    if (sx > K.W || sx + w < 0) continue;
    x.drawImage(s.c, sx, sy, w, h);
  }
}
const FG = [[-120, 'jar'], [640, 'jar'], [980, 'palm'], [1250, 'jar']];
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
function groundBasket(x, cam, t) {
  const bk = basketAt(t);
  if (!bk || !bk.ground) return;
  const [bx, by, z] = S(cam, bk.ground[0], bk.ground[1]), s = MH * z;
  if (bx < -200 || bx > K.W + 200) return;
  x.save(); x.globalAlpha = bk.a ?? 1;
  x.drawImage(K.glowSprite('#1a0e06'), bx - 0.13 * s, by - 0.02 * s, 0.26 * s, 0.04 * s);
  basket(x, bx, by - 0.085 * s * 0.62, s, false);
  x.restore();
}
function renderShot(ctx, t, cam) {
  const P = tod(t); CUR_T = t;
  sky(ctx, t, P, cam);
  const q = cam.dof ? (cam.dof >= 5 ? 0.2 : 0.25) : 0;
  if (q) soft(ctx, q, (c) => { far(c, cam, P); midTown(c, cam, t, P); });
  else { far(ctx, cam, P); midTown(ctx, cam, t, P); }
  const x = TLX;
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, K.W, K.H);
  const street = (c) => { ground(c, cam, t, P); gardenPalms(c, cam, t, P); facades(c, cam); doorLeaf(c, cam, t, MDOOR, openM(t)); doorLeaf(c, cam, t, RDOOR, openR(t)); };
  if (q) soft(x, q, street); else street(x);
  const items = [];
  if (STREET_ON(t) && !q) for (const p of PASSERS) items.push(passerState(p, t));
  items.push({ prop: (c, cm) => groundBasket(c, cm, t), Y: GY + 7 }, { prop: (c, cm) => brazier(c, cm, t), Y: BRAZIER.Y });
  for (const f of [stateM, stateR1, stateR2]) { const a = f(t); if (a.on) items.push(a); }
  items.sort((p, q2) => p.Y - q2.Y);
  for (const a of items) {
    if (a.prop) { a.prop(x, cam); continue; }
    if (q && a.who !== FOCUS(t)) { soft(x, Math.min(0.5, q * 2), (c) => drawActor(c, cam, a, P)); continue; }
    drawActor(x, cam, a, P);
  }
  if (P.dust > 0.02) K.motes(x, t, { n: 46, y0: 300, y1: 1800, col: '#fff0d0', a: 0.35 * P.dust, r: [1.2, 3.2], rise: 6, seed: 23, sway: 60 });
  foreground(x, cam, t, P);
  gradeLayer(K.mix('#ffffff', P.grade, 1));
  ctx.drawImage(TL, 0, 0);
  lights(ctx, cam, t, P);
  brazierLight(ctx, cam, t);
}
// who stays sharp in the soft-focus close shots
const FOCUS = (t) => (t >= 40.0 && t < 46.0 ? 'none' : 'M');
function lights(ctx, cam, t, P) {
  if (P.win > 0.02) {
    for (const w of WINS) {
      const home = w.house === 'homeR' || w.house === 'homeM';
      if (!w.lit && !home) continue;
      const [wx, wy, z] = S(cam, w.X, w.Y); if (wx < -100 || wx > K.W + 100) continue;
      const fl = 0.85 + 0.15 * Math.sin(t * (2 + 3 * w.k) + w.k * 9), on = P.win * (home ? 1 : K.sstep(w.k * 0.6, w.k * 0.6 + 0.3, P.win + 0.25));
      const rw = w.w * z * 0.8, rh = w.h * z * 0.8;
      ctx.save(); ctx.globalAlpha = 0.75 * on * fl; ctx.fillStyle = '#ffc878'; ctx.fillRect(wx - rw / 2, wy - rh / 2, rw, rh); ctx.restore();
      K.glow(ctx, wx, wy, 90 * z, '#ffb25a', 0.4 * on * fl);
    }
  }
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



// ------------------------------------------------------------------ labels: captions above the speaker (the answer: high, centred)
function headPoint(a, cam) {
  const [x, y, z] = S(cam, a.X, a.Y), s = MH * z * (a.sc || 1), seated = a.pose && a.pose.mode === 'sit';
  return [x + (Math.sign(a.facing) || 1) * 0.02 * s, y - (seated ? 0.72 : 1.0) * s - 26];
}
const clampY = (p) => [p[0], K.clamp(p[1], 330, 1500)];
function labelAt(key, t) {
  const cam = camAt(t);
  if (key === 'said' || key === 'relatives' || key === 'keep' || key === 'kind' || key === 'bear') return clampY(headPoint(stateM(t), cam));
  if (key === 'cut') { const [x, y] = S(cam, RDX, BASE - RDOOR.h); return clampY([x, y - 30]); }
  if (key === 'harm') return clampY(headPoint(stateR1(t), cam));
  if (key === 'harsh') { const p = headPoint(stateR1(t), cam), q = headPoint(stateR2(t), cam); return clampY([(p[0] + q[0]) / 2, Math.min(p[1], q[1]) - 6]); }
  if (key === 'ifso' || key === 'ashes' || key === 'support' || key === 'aslong') return [540, 560];
  return null;
}

export default {
  style: 'story_town', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 250, bottom: 900 }, hookBias: 0.12,
  endRegion: { top: 240, bottom: 1200 }, endBias: 0.25,
  scrim: 0.34, vignette: 0.5, grain: 0.045,
};
