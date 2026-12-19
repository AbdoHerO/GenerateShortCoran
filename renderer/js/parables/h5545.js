// h5545 «إن الله يحب العبد التقي الغني الخفي» (Muslim 2965) : STORY EPISODE for a SAYING. The film shows one day and
// night of one plain man of a small town who lives the three words, built only from the hadith and its HadeethEnc
// explanation (no named people, no claim of a historical event):
//   «التقي: المُمْتَثِل لأوامر الله، المجتنب لنواهِيهِ» · «الغني: الذي استغنى عن الناسِ بالله عز وجل لا يَلْتَفِتُ إلى غيره»
//   · «الخفي: المُتَواضِع، المُتَعَبِّد لربِّه، المُشتغل بما ينفعه، الذي لا يَهْتَمُّ أنْ يَعْرِفَه أحدٌ أو يَتَحَدَّث عنه بمدحٍ وثَنَاءٍ»
//   (+ the lesson: «التقوى والتواضع والرضى بما قَسَمَ الله»).
//   0   cover: night, his small room: he kneels on his mat by the oil lamp, hands raised in supplication;
//   1   before dawn: the camera comes down over the sleeping town; the mosque windows are lit (the narrator line);
//   2   his small mud house at the edge of the town: he steps out, shuts his door and goes;
//   3   he walks with a few men to the mosque under the last stars and goes in  «إن الله يحب العبد»
//   4   inside: he joins the end of the row: takbir, bowing, prostration       «التقي»
//   5   morning: his small stall of palm-leaf baskets by the wall; he weaves (close on his hands)   «الغني»
//       a man buys a basket and pays him; noon: in the shade he eats his plain bread and lifts his hands in thanks;
//   6   evening in the mosque: men talk by the door and leave; he sits alone at the back by a column, his head lowered,
//       remembering his Lord, unnoticed                                         «الخفي»
//   7   night: in his room he prays alone by the lamp; then the camera pulls back out of his little window over the
//       dark town (the hadith page and the source come over it).
// Faceless adult men only (no women, no children). Nothing for Allah: «إن الله يحب» exists only in the verbatim caption;
// no light, ray or sign comes from the sky (no sun or moon in those shots). Never the Prophet ﷺ; no imam stands for anyone:
// the row faces the prayer niche with no one in front of it. No text here: every string comes from render_data.
const MH = 360, GY = 300, BASE = 236, PS = 2;
const BACK = { Y: BASE + 14, sc: 0.74 }, DOORLANE = { Y: BASE + 12, sc: 0.93 };
const STEP = 0.31;
let K, D, TL, TLX, MSK, MSKX, FZ, FZX, LO, LOX, FZ_KEY = -1;
const WALKS = {}, SPR = [], WINS = [];
let MID = [], FARP = [], CLOUD = [], MOSQ = null, CANOPY = [], INSIDE = null, ROOM = null;

// ------------------------------------------------------------------ characters
const LOOK = {
  A: { skin: '#c09070', beard: '#2e2218', robe: '#b29e74', wrap: '#efe9dc', wrapStyle: 'turban', trousers: '#5a4a38', rolled: true },
  Ap: { skin: '#c09070', beard: '#2e2218', robe: '#b29e74', wrap: '#efe9dc', wrapStyle: 'turban', trousers: '#5a4a38' },   // sleeves down to pray
  C: { skin: '#b98760', beard: '#3a2a1e', robe: '#6e7c9a', wrap: '#e2d6bc', wrapStyle: 'ghutra', trousers: '#3a3a48' },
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
// passers-by in the back lane during the market morning
const PASSERS = [
  { x0: -2300, t0: 24.6, v: 70, dir: 1, look: 0 }, { x0: -100, t0: 24.6, v: 64, dir: -1, look: 1 }, { x0: -1500, t0: 24.6, v: 76, dir: 1, look: 2 },
  { x0: 600, t0: 24.6, v: 74, dir: -1, look: 3 }, { x0: -1000, t0: 24.6, v: 80, dir: 1, look: 0 }, { x0: 1300, t0: 24.6, v: 70, dir: -1, look: 2 },
];
const PASS_ON = (t) => t >= 24.6 && t < 35.6;
// the men who walk to the mosque before dawn with him (they go in through the portal ahead of him)
const DAWNMEN = [{ x0: 230, a: 14.0, look: 2, far: 1 }, { x0: -380, a: 14.6, look: 0, far: 1 }, { x0: 640, a: 7.6, look: 3, far: 1 }, { x0: -900, a: 6.4, look: 1, far: 1 }];

// ------------------------------------------------------------------ the town (world X)
const FACS = [
  { x0: -3440, w: 350, h: 210, col: '#c4a07a', par: 'ruin', seed: 46, kind: 'wall' },
  { x0: -3090, w: 330, h: 330, col: '#c9a57e', par: 'hut', seed: 47, kind: 'hut', wins: [[250, -220, 'square']], door: { x: 80, w: 92, h: 172, k: 'anim', col: '#6e5034' } },
  { x0: -2740, w: 420, h: 470, col: '#d6b590', par: 'round', seed: 49, wins: [[100, -330, 'square'], [300, -330, 'square']], door: { x: 160, w: 96, h: 180, k: 'wood', col: '#7a5236' } },
  { x0: -2320, w: 440, h: 500, col: '#d2b18a', par: 'flat', seed: 50, wins: [[110, -370, 'arch'], [330, -370, 'arch']], door: { x: 170, w: 96, h: 180, k: 'wood', col: '#7a5236' } },
  { x0: -1880, w: 640, h: 540, col: '#cfa77c', par: 'crenel', seed: 51, wins: [[110, -430, 'slit'], [530, -430, 'slit'], [320, -455, 'lattice', 170, 110]], door: { x: 230, w: 200, h: 262, k: 'wood', col: '#6a4a2c' } },
  { x0: -1240, w: 380, h: 470, col: '#d6b590', par: 'round', seed: 52, wins: [[100, -330, 'square'], [280, -330, 'square']], door: { x: 140, w: 96, h: 180, k: 'wood', col: '#865c3a' } },
  { x0: -860, w: 1120, h: 236, col: '#cba882', par: 'round', seed: 53, kind: 'wall' },
  { x0: 1160, w: 440, h: 500, col: '#d4b088', par: 'crenel', seed: 55, wins: [[110, -380, 'arch'], [330, -380, 'arch'], [220, -250, 'lattice', 140, 100]], door: { x: 170, w: 96, h: 180, k: 'wood', col: '#5e6a4a' } },
  { x0: 1600, w: 420, h: 450, col: '#dcc09a', par: 'flat', seed: 56, wins: [[110, -320, 'arch'], [310, -320, 'arch']], door: { x: 160, w: 96, h: 180, k: 'wood', col: '#7a5236' } },
  { x0: 2020, w: 460, h: 520, col: '#d2b08a', par: 'round', seed: 57, wins: [[120, -380, 'square'], [340, -380, 'square']], door: { x: 180, w: 100, h: 190, k: 'wood', col: '#7a5236' } },
];
const HUT = FACS[1];
const HDOOR = { x: HUT.x0 + HUT.door.x, w: HUT.door.w, h: HUT.door.h, col: HUT.door.col };
const HD_X = HDOOR.x + HDOOR.w / 2;                                      // -2964 : the door of his house
const WIN_A = { X: HUT.x0 + 250, Y: BASE - 220 };                        // his little window
const MOSQUE = { x0: 260, w: 900, h: 420 };
const PORTAL = { x: MOSQUE.x0 + 450, w: 150, h: 300 };                   // the open doorway (centre X = 710)
const TREE = { X: -200, Y: BASE + 30 };
const MAT = { Y: GY - 30 };                                              // (the tree's shade line)
const STALL = { x0: -700, x1: -420, Y: GY - 6 };                         // his stall of baskets against the low wall
const LAPSE = { a: 1e9, b: 1e9 };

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
// before dawn (no sun, no moon: only the last stars) and the night (stars only)
const PREDAWN = { top: '#0e1638', mid: '#26306a', low: '#56528a', hor: '#8a6c8e', far: '#3a3a64', mid1: '#3c3858', hazeC: '#6a5a82', hazeA: 0.35, ground: '#b89a80', groundD: '#6a5448',
  grade: '#7c82b4', sunX: 0.1, sunY: -100, sunA: 0, star: 0.75, moon: 0, win: 0.85, dir: -1, rim: '#a8b8ff', rimA: 0.3, gold: 0, night: 0.75, shadowL: 0, dust: 0 };
const PREDAWN2 = { ...PREDAWN, top: '#16204a', mid: '#3a3e7a', low: '#7a6492', hor: '#b88a92', star: 0.45, grade: '#8a8cb8', night: 0.62 };
const NIGHT = { ...TOD.night, moon: 0, win: 0.6 };
// story time: the cover (t < 5.4) shows a slowed moment of the end of the night (shot 10b: his supplication)
const storyT = (t) => (t < 5.4 ? 50.45 + 0.06 * t : t);
function tod(st) {
  if (st < 19.0) return K.palAt(st, [[5.4, PREDAWN], [19.0, PREDAWN2]]);
  if (st < 35.6) return K.palAt(st, [[24.6, TOD.morning2], [31.6, TOD.noon]]);
  if (st < 39.6) return TOD.noon;
  return NIGHT;
}
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
function hDoorAt(st) { return st < 10.8 ? 0 : io(st, 10.8, 11.3) * (1 - io(st, 12.4, 12.85)); }

// ------------------------------------------------------------------ shots
const look = (X, Y, z, sy, sx = 540, extra = {}) => ({ x: X, y: Y, z, hy: sy, cx: sx, ...extra });
const kk = (t, kf) => K.keys(t, kf, K.ease.inOutSine);
const SHOTS = [
  // 0 cover: his room at night, his supplication by the lamp
  { a: 0, b: 5.4, room: 1, cam: (t) => ({ room: 1, z: K.lerp(1.26, 1.32, io(t, 0, 5.4)), x: K.lerp(-14, -4, K.prog(t, 0, 5.4)) }) },
  // 1 before dawn: the camera comes down over the sleeping town; the mosque windows are lit
  { a: 5.4, b: 10.4, fade: 0.8, cam: (t) => look(kk(t, [[5.4, 420], [10.4, 120]]), GY, kk(t, [[5.4, 0.62], [10.4, 0.76]]), kk(t, [[5.4, 2120], [8.4, 1820], [10.4, 1700]])) },
  // 2 his house: he steps out, shuts his door, goes
  { a: 10.4, b: 14.6, cam: (t) => look(kk(t, [[10.4, -2950], [12.9, -2930], [14.6, -2840]]), GY - 0.5 * MH, kk(t, [[10.4, 1.52], [14.6, 1.62]]), 1330) },
  // 3 to the mosque with the men of the town, under the last stars; he goes in
  { a: 14.6, b: 19.0, cam: (t) => look(Math.min(stateA(t).X + 80, 660), GY - 0.32 * MH, kk(t, [[14.6, 1.22], [19.0, 1.12]]), 1460) },
  // 4a inside: he joins the end of the row; takbir; bowing
  { a: 19.0, b: 22.9, fade: 0.5, cam: (t) => look(kk(t, [[19.0, 40], [22.9, 100]]), GY - 0.36 * MH, kk(t, [[19.0, 1.2], [22.9, 1.34]]), 1360, 540, { inside: 1 }) },
  // 4b inside, wider: the prostration
  { a: 22.9, b: 24.6, cam: (t) => look(140, GY - 0.12 * MH, K.lerp(0.98, 1.03, K.prog(t, 22.9, 24.6)), 1300, 540, { inside: 1 }) },
  // 5 morning: the market and his small stall of baskets by the wall; he weaves
  { a: 24.6, b: 28.4, fade: 0.8, cam: (t) => look(kk(t, [[24.6, -300], [28.4, -500]]), kk(t, [[24.6, GY], [28.4, GY - 0.3 * MH]]), kk(t, [[24.6, 0.92], [28.4, 1.55]]), kk(t, [[24.6, 1620], [28.4, 1430]])) },
  // 6 close: his hands weaving; the basket grows
  { a: 28.4, b: 31.6, cam: (t) => look(K.lerp(-478, -484, K.prog(t, 28.4, 31.6)), GY - 0.2 * MH, K.lerp(3.9, 4.15, io(t, 28.4, 31.6)), 1100, 540, { dof: 5 }) },
  // 7 a man buys a basket and pays him
  { a: 31.6, b: 35.6, cam: (t) => look(kk(t, [[31.6, -430], [33.3, -462], [35.6, -470]]), GY - 0.42 * MH, kk(t, [[31.6, 2.05], [35.6, 2.25]]), 1300, 540, { quiet: true }) },
  // 8 noon in the shade: his plain bread; his hands lifted in thanks
  { a: 35.6, b: 39.6, fade: 0.6, cam: (t) => look(K.lerp(-532, -540, K.prog(t, 35.6, 39.6)), GY - 0.3 * MH, K.lerp(2.12, 2.3, io(t, 35.6, 39.6)), 1300) },
  // 9 evening in the mosque: the men leave; he stays alone at the back by a column
  { a: 39.6, b: 45.6, fade: 0.8, cam: (t) => look(kk(t, [[39.6, -120], [45.6, -400]]), GY - 0.3 * MH, kk(t, [[39.6, 1.08], [45.6, 1.5]]), 1380, 540, { inside: 2 }) },
  // 10a night, his room: he prays alone by the lamp
  { a: 45.6, b: 48.8, fade: 0.8, room: 1, cam: (t) => ({ room: 1, z: K.lerp(1.0, 1.06, io(t, 45.6, 48.8)), x: K.lerp(20, 0, K.prog(t, 45.6, 48.8)) }) },
  // 10b closer: the prostration, then his supplication
  { a: 48.8, b: 51.0, room: 1, cam: (t) => ({ room: 1, z: K.lerp(1.12, 1.16, io(t, 48.8, 51.0)), x: K.lerp(-6, -10, K.prog(t, 48.8, 51.0)) }) },
  // 11 the camera pulls back out of his little window over the dark town (the hadith page and the source come over it)
  { a: 51.0, b: 1e9, fade: 1.0, cam: (t) => look(kk(t, [[51.0, WIN_A.X], [57.0, -2620], [64.4, -2480]]), kk(t, [[51.0, WIN_A.Y], [57.0, GY - 0.2 * MH], [64.4, GY]]), kk(t, [[51.0, 2.6], [57.0, 0.78], [64.4, 0.62]]), kk(t, [[51.0, 980], [57.0, 1600], [64.4, 1740]])) },
];
function shotAt(t) { for (let i = SHOTS.length - 1; i >= 0; i--) if (t >= SHOTS[i].a) return i; return 0; }
function camAt(t) { const c = SHOTS[shotAt(t)].cam(t); if (!c.room) c.hz = c.hy + (-40 - c.y) * c.z; return c; }
function shadeShift(t, P) { return P.sunA > 0.5 ? (0.5 - P.sunX) * 600 : -30; }

// ------------------------------------------------------------------ setup
function setup(k, d) {
  K = k; D = d;
  for (const e of D.sfx || []) {
    if (e.type !== 'steps' || !e.who || e.who === 'sfx') continue;
    (WALKS[e.who] = WALKS[e.who] || []).push({ a: e.start, b: e.end, x0: e.x0, dir: e.dir, V: (STEP * MH) / e.period, at: e.at ?? e.start });
  }
  for (const w of Object.values(WALKS)) w.sort((p, q) => p.at - q.at);
  [TL, TLX] = K.mk(K.W, K.H); [MSK, MSKX] = K.mk(K.W, K.H); [FZ, FZX] = K.mk(K.W, K.H); [LO, LOX] = K.mk(K.W / 2, K.H / 2);
  for (const f of FACS) SPR.push(paintFacade(f));
  // at night most windows of the town are dark (people asleep); his little window keeps its lamp
  for (const w of WINS) { w.lit = K.rnd(Math.round(w.X), 81) < 0.3; if (Math.abs(w.X - WIN_A.X) < 40) { w.lit = true; w.k = 0.05; w.mine = true; } }
  MOSQ = paintMosque();
  let X = -3800, i = 0;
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
  for (let j = 0; j < 60; j++) FARP.push({ X: -3800 + j * 150 + K.rr(j, 9, -40, 40), h: K.rr(j, 10, 70, 140), i: j });
  CANOPY = [paintCanopy('#5e7a3e', '#3e5a2a', '#88a050')];
  INSIDE = paintInside();
  ROOM = paintRoom();
}

// ------------------------------------------------------------------ painting (facades: shared town painter; the mosque; the hall)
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


// ------------------------------------------------------------------ the room (his small house at night), painted once
const RM = { floor: 1540, s: 760, Ax: 560, lamp: [214, 860], win: [850, 690] };
function paintRoom() {
  const [c, x] = K.mk(K.W, K.H);
  // mud-plaster walls, a beam ceiling of palm trunks
  const g = x.createLinearGradient(0, 0, 0, 1360); g.addColorStop(0, '#2e2018'); g.addColorStop(0.55, '#5e4030'); g.addColorStop(1, '#6e4c36');
  x.fillStyle = g; x.fillRect(0, 0, K.W, 1360);
  for (let i = 0; i < 1000; i++) K.dab(x, K.rnd(i, 901) * K.W, K.rnd(i, 902) * 1350, 30 + K.rnd(i, 903) * 110, 4 + K.rnd(i, 904) * 10, (K.rnd(i, 905) - 0.5) * 0.3, K.shade('#5e4030', (K.rnd(i, 906) - 0.5) * 0.3), 0.25, i, 3);
  // patches where the plaster fell off (mud bricks)
  for (const [px, py, pw, ph] of [[120, 1180, 120, 70], [700, 420, 110, 60], [960, 1100, 90, 80]]) {
    x.save(); x.beginPath(); x.ellipse(px, py, pw / 2, ph / 2, 0, 0, K.TAU); x.clip();
    x.fillStyle = '#4e3426'; x.fillRect(px - pw, py - ph, pw * 2, ph * 2);
    x.strokeStyle = K.rgba('#2a1a12', 0.6); x.lineWidth = 2;
    for (let r = -3; r <= 3; r++) { const yy = py + r * 14; x.beginPath(); x.moveTo(px - pw, yy); x.lineTo(px + pw, yy); x.stroke(); for (let b = -3; b <= 3; b++) { const xx = px + (b + (r % 2) * 0.5) * 30; x.beginPath(); x.moveTo(xx, yy); x.lineTo(xx, yy + 14); x.stroke(); } }
    x.restore();
  }
  x.fillStyle = '#24160e'; x.fillRect(0, 140, K.W, 40);
  for (let u = 20; u < K.W; u += 96) { x.fillStyle = '#3e2a1a'; x.beginPath(); x.roundRect(u, 170, 46, 28, 10); x.fill(); x.fillStyle = K.rgba('#000000', 0.3); x.fillRect(u + 4, 196, 40, 6); }
  // the lamp niche (arched) with a small shelf
  const [nx, ny] = RM.lamp;
  x.fillStyle = '#6e4e36'; x.beginPath(); x.roundRect(nx - 74, ny - 180, 148, 220, [74, 74, 6, 6]); x.fill();
  x.fillStyle = '#241610'; x.beginPath(); x.roundRect(nx - 60, ny - 166, 120, 194, [60, 60, 2, 2]); x.fill();
  x.fillStyle = '#4e3220'; x.fillRect(nx - 80, ny + 28, 160, 12);
  // the small window (night outside: painted per frame through the cut-out); wooden bars
  const [wx, wy] = RM.win;
  x.fillStyle = '#3e2818'; x.beginPath(); x.roundRect(wx - 78, wy - 120, 156, 210, [12, 12, 6, 6]); x.fill();
  x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.roundRect(wx - 64, wy - 106, 128, 182, [6, 6, 2, 2]); x.fill(); x.globalCompositeOperation = 'source-over';
  x.strokeStyle = '#3e2818'; x.lineWidth = 7; for (const dx of [-21, 21]) { x.beginPath(); x.moveTo(wx + dx, wy - 106); x.lineTo(wx + dx, wy + 76); x.stroke(); }
  x.fillStyle = '#4e3220'; x.fillRect(wx - 90, wy + 90, 180, 14);
  // floor (beaten earth) and his reed mat
  x.fillStyle = '#3e2a1e'; x.fillRect(0, 1350, K.W, K.H - 1350);
  for (let i = 0; i < 300; i++) K.dab(x, K.rnd(i, 911) * K.W, 1350 + K.rnd(i, 912) * 570, 30 + K.rnd(i, 913) * 80, 3 + K.rnd(i, 914) * 6, 0, K.shade('#3e2a1e', (K.rnd(i, 915) - 0.5) * 0.3), 0.3, i + 3000, 3);
  const mat = [250, 1450, 640, 190];
  x.fillStyle = '#a8864e'; x.fillRect(mat[0], mat[1], mat[2], mat[3]);
  x.strokeStyle = K.rgba('#6a5030', 0.6); x.lineWidth = 3; for (let u = mat[0] + 12; u < mat[0] + mat[2]; u += 16) { x.beginPath(); x.moveTo(u, mat[1]); x.lineTo(u, mat[1] + mat[3]); x.stroke(); }
  x.fillStyle = '#7a4a2a'; x.fillRect(mat[0], mat[1] + 16, mat[2], 6); x.fillRect(mat[0], mat[1] + mat[3] - 22, mat[2], 6);
  // his work in the corner: baskets one in another, bundles of palm leaves; a water jar by the niche
  const basket = (bx, by, w, h, col) => {
    x.fillStyle = col; x.beginPath(); x.moveTo(bx - w / 2, by - h); x.lineTo(bx + w / 2, by - h); x.lineTo(bx + w * 0.38, by); x.lineTo(bx - w * 0.38, by); x.closePath(); x.fill();
    x.strokeStyle = K.rgba('#5a3a1a', 0.55); x.lineWidth = 2.5; for (let r = 1; r < 6; r++) { const yy = by - h + (h * r) / 6; x.beginPath(); x.moveTo(bx - w / 2 + (w * 0.12 * r) / 6, yy); x.lineTo(bx + w / 2 - (w * 0.12 * r) / 6, yy); x.stroke(); }
    x.fillStyle = K.shade(col, -0.25); x.beginPath(); x.ellipse(bx, by - h, w / 2, h * 0.12, 0, 0, K.TAU); x.fill();
  };
  basket(980, 1420, 140, 120, '#c49a5a'); basket(980, 1310, 120, 80, '#b88a4e'); basket(880, 1430, 100, 90, '#a87a42');
  x.strokeStyle = '#8a8a4a'; x.lineWidth = 5; x.lineCap = 'round';
  for (let k = 0; k < 14; k++) { const bx = 1000 + (k - 7) * 5; x.beginPath(); x.moveTo(bx, 1440); x.quadraticCurveTo(bx + 10, 1260, bx + 30 + k * 3, 1130 + k * 4); x.stroke(); }
  x.fillStyle = '#9a5a36'; x.beginPath(); x.ellipse(110, 1420, 46, 58, 0, 0, K.TAU); x.fill(); x.fillRect(92, 1342, 36, 26);
  x.fillStyle = K.rgba('#ffffff', 0.1); x.beginPath(); x.ellipse(96, 1408, 10, 24, 0, 0, K.TAU); x.fill();
  return c;
}

// ------------------------------------------------------------------ actors
function walkState(who, t, from = -1e9) {
  const ws = (WALKS[who] || []).filter((w) => w.at >= from);
  if (!ws.length) return null;
  let cur = null;
  for (const w of ws) if (t >= w.at) cur = w;
  if (!cur) return { X: ws[0].x0, walking: null, dir: ws[0].dir, before: true };
  const tt = K.clamp(t, cur.a, cur.b), X = cur.x0 + cur.dir * cur.V * (tt - cur.a);
  return { X, walking: t > cur.a && t < cur.b ? { dist: (cur.V * (t - cur.a)) / MH } : null, dir: cur.dir, w: cur };
}
const REST = [[-0.02, -0.5], [0.02, -0.49]];
const CHEST = [0.06, -0.66];
const LAP = [[0.15, -0.17], [0.18, -0.16]];
const DUA_SIT = [[0.11, -0.46], [0.14, -0.48]], DUA_KNEEL = [[0.1, -0.5], [0.135, -0.52]];
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
function turn(t, a, from, to, d = 0.3) {
  if (t <= a) return from; if (t >= a + d) return to;
  const u = (t - a) / d, f = K.lerp(from, to, (1 - Math.cos(Math.PI * u)) / 2);
  return Math.sign(f || to) * Math.max(0.14, Math.abs(f));
}
function toLocal(a, X, Y) { const s = MH * (a.sc || 1), f = Math.sign(a.facing) || 1; return [((X - a.X) / s) * f, (Y - a.Y) / s]; }
const breathe = (t, ph = 0) => 0.004 * Math.sin(t * 1.9 + ph);
// prayer poses: takbir (tk), hands folded (fold), bowing (ruku); prostration
function prayPose(tk, fold, ruku, t0) {
  const ears = [[0.05, -0.9], [0.08, -0.9]], chest = [[0.08, -0.62], [0.1, -0.63]], knees = [[0.1, -0.3], [0.12, -0.31]];
  let hf = mixP(REST[0], ears[0], tk), hn = mixP(REST[1], ears[1], tk);
  hf = mixP(hf, chest[0], fold * (1 - tk)); hn = mixP(hn, chest[1], fold * (1 - tk));
  hf = mixP(hf, knees[0], ruku); hn = mixP(hn, knees[1], ruku);
  return K.standPose({ lean: 1.2 * ruku, hands: [hf, hn], headTilt: -0.05 * tk + 0.12 * ruku + breathe(t0) });
}
function sujud(u) { const p = K.prostratePose(K.lerp(0.45, 1, K.ease.inOutSine(K.clamp(u)))); p.neck = 0.25; return p; }
const STALL_X = -560, FIN = [-452, GY + 8 - 0.15 * MH], HANDOVER = [-466, GY - 0.5 * MH], BREAD = [-470, GY + 6];

// A, the plain man (wheat robe, white turban, dark beard, sleeves rolled)
function stateA(t) {
  const a = { who: 'A', X: HD_X, Y: GY, sc: 1, facing: 1, look: LOOK.A, on: false };
  let lean = 0.01, head = breathe(t), hands = [REST[0], REST[1].slice()];
  if (t < 10.4) return a;
  if (t < 14.6) {
    // he steps out of his house, shuts the door and goes
    a.on = true;
    const ws = walkState('A', t, 13.3);
    if (ws && ws.walking) { a.X = ws.X; return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.05 }) }; }
    const u = io(t, 11.4, 12.0);
    a.Y = K.lerp(DOORLANE.Y, GY, u); a.sc = K.lerp(DOORLANE.sc, 1, u); a.X = K.lerp(HD_X, HD_X + 20, u); a.dim = (1 - u) * 0.8;
    a.alpha = t < 11.3 ? 0 : K.prog(t, 11.3, 11.5);
    if (t > 11.4 && t < 12.0) return { ...a, pose: K.walkPose((t - 11.4) * 1.1, { lean: 0.05 }) };
    a.facing = t < 12.0 ? 1 : t < 12.9 ? turn(t, 12.0, 1, -1, 0.3) : turn(t, 12.9, -1, 1, 0.3);
    const pull = pulse(t, 12.25, 12.45, 12.75, 12.95), dr = toLocal(a, HDOOR.x + HDOOR.w - 10, BASE - 100);
    hands[1] = mixP(REST[1], [Math.min(0.3, dr[0]), -0.6], pull); lean += 0.06 * pull;
    if (ws && !ws.before) a.X = ws.X;
  } else if (t < 19.0) {
    // to the mosque; up the steps and in through the portal
    a.on = true;
    const ws = walkState('A', t, 14.6); a.X = ws.X;
    if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.06 }) };
    const u = io(t, 17.3, 18.55);
    a.X = K.lerp(ws.X, PORTAL.x, u); a.Y = K.lerp(GY, DOORLANE.Y, u); a.sc = K.lerp(1, DOORLANE.sc, u); a.dim = io(t, 18.0, 18.6); a.alpha = 1 - io(t, 18.15, 18.65); a.on = a.alpha > 0.01;
    return { ...a, pose: K.walkPose(3 + (t - 17.3) * 0.55, { lean: 0.08 }) };
  } else if (t < 24.6) {
    // inside: he walks to the end of the row; takbir; bowing; up; prostration
    a.on = true; a.inside = true; a.Y = GY + 34; a.sc = 1.04; a.look = LOOK.Ap;
    const wk = io(t, 19.0, 20.1); a.X = K.lerp(-420, 18, wk);
    if (t < 20.1) return { ...a, pose: K.walkPose(1 + (t - 19.0) * 0.62, { lean: 0.05 }) };
    if (t >= 22.9) return { ...a, pose: sujud(K.prog(t, 22.9, 23.35)) };
    const tk = pulse(t, 20.2, 20.35, 20.5, 20.7), fold = io(t, 20.5, 20.75) * (1 - io(t, 22.35, 22.75)), ruku = io(t, 21.6, 22.05) * (1 - io(t, 22.35, 22.75));
    return { ...a, pose: prayPose(tk, fold, ruku, t) };
  } else if (t < 39.6) {
    // his stall: weaving baskets; a customer; noon: his bread and his thanks
    a.on = true; a.X = STALL_X; a.Y = STALL.Y; a.facing = 1; a.sit = true;
    hands = [LAP[0], LAP[1].slice()]; lean = 0.1; head = breathe(t) + 0.12;
    const weave = t < 33.4 ? 1 : t < 35.6 ? 0 : 0;
    if (weave) {
      const w = 2 * Math.PI / 0.9, ph = (t - 24.6) * w;
      hands = [[0.2, -0.22], [0.3 + 0.05 * Math.cos(ph), -0.25 + 0.035 * Math.sin(ph)]];
      head += 0.04 + 0.01 * Math.sin(ph);
      a.basket = 'lap';
    } else if (t < 35.6) {
      // the sale: he lifts a finished basket and hands it up; then his open palm takes the coins; hand on the chest
      const pick = io(t, 33.55, 33.9) * (1 - io(t, 33.95, 34.35)), up = io(t, 33.95, 34.35) * (1 - io(t, 34.45, 34.8));
      const palm = io(t, 34.8, 35.1) * (1 - io(t, 35.25, 35.45)), chest = io(t, 35.3, 35.55);
      const F = toLocal(a, FIN[0], FIN[1] - 10), Hh = toLocal(a, HANDOVER[0] - 12, HANDOVER[1] + 8), Pm = toLocal(a, HANDOVER[0] - 10, HANDOVER[1] + 22);
      let hn = LAP[1]; hn = mixP(hn, F, pick); hn = mixP(hn, Hh, up); hn = mixP(hn, Pm, palm); hn = mixP(hn, [0.06, -0.4], chest);
      hands = [[0.2, -0.22], hn];
      lean += 0.18 * pick + 0.06 * up + 0.06 * palm; head += 0.06 * pick - 0.08 * up + 0.04 * palm + 0.08 * chest;
      a.basket = 'aside'; a.held = t >= 33.85 && t < 34.4 ? 'basket' : null;
      a.coinsIn = t >= 35.0 && t < 35.5;
    } else {
      // noon: the cloth opened, a piece of plain bread, slowly; then his hands lifted in thanks
      const B = toLocal(a, BREAD[0], BREAD[1] - 20);
      const open = pulse(t, 36.0, 36.25, 36.45, 36.65), tear = pulse(t, 36.7, 36.9, 37.0, 37.15);
      const eat1 = pulse(t, 37.15, 37.45, 37.7, 37.95), tear2 = pulse(t, 38.0, 38.15, 38.2, 38.35), eat2 = pulse(t, 38.35, 38.6, 38.75, 38.95);
      const dua = io(t, 39.0, 39.35);
      let hn = LAP[1]; hn = mixP(hn, B, Math.max(open, tear, tear2)); hn = mixP(hn, [0.085, -0.5], Math.max(eat1, eat2));
      hands = [mixP([0.17, -0.2], DUA_SIT[0], dua), mixP(hn, DUA_SIT[1], dua)];
      lean = 0.06 + 0.16 * Math.max(open, tear, tear2) - 0.02 * dua; head = breathe(t) + 0.08 - 0.06 * Math.max(eat1, eat2) + 0.12 * dua;
      a.basket = 'aside'; a.held = (t >= 36.95 && t < 37.8) || (t >= 38.25 && t < 38.85) ? 'bread' : null;
    }
    a.pose = K.sitPose({ lean, hands, headTilt: head });
    return a;
  } else if (t < 45.6) {
    // evening in the mosque: alone at the back by a column, his head lowered (remembering his Lord), unnoticed
    a.on = true; a.inside = true; a.X = -560; a.Y = GY - 36; a.sc = 0.98; a.facing = 1; a.sit = true; a.look = LOOK.Ap;
    const nod = 0.03 * Math.sin(t * 1.3) + 0.015 * Math.sin(t * 3.1);
    const tick = 0.012 * Math.sin(t * 5.5);
    a.pose = K.sitPose({ lean: 0.1, hands: [[0.15, -0.2], [0.18, -0.22 + tick]], headTilt: 0.2 + nod });
    return a;
  } else {
    // night, his room (screen-space figure: see drawRoom)
    a.on = false; a.room = true;
    if (t < 48.8) {
      const tk = pulse(t, 45.95, 46.1, 46.3, 46.5), fold = io(t, 46.3, 46.55), ruku = io(t, 47.7, 48.2);
      a.pose = prayPose(tk, fold, ruku, t);
    } else if (t < 49.9) a.pose = sujud(K.prog(t, 48.8, 49.25));
    else if (t < 50.35) { const p = K.prostratePose(1 - io(t, 49.9, 50.35)); p.neck = 0.25 * (1 - io(t, 49.9, 50.35)); a.pose = p; }
    else {
      const up = io(t, 50.35, 50.75);
      a.pose = K.kneelPose({ lean: 0.04, hands: [mixP([0.11, -0.2], DUA_KNEEL[0], up), mixP([0.13, -0.19], DUA_KNEEL[1], up)], headTilt: 0.1 + 0.08 * up + breathe(t) });
    }
    return a;
  }
  a.pose = K.standPose({ lean, hands, headTilt: head });
  return a;
}
// the customer (slate-blue robe, cream head cloth)
function stateC(t) {
  const a = { who: 'C', X: -40, Y: GY + 4, sc: 1, facing: -1, look: LOOK.C, on: t >= 31.6 && t < 36.8 };
  if (!a.on) return a;
  const ws = walkState('C', t); a.X = ws.X; a.facing = ws.dir;
  if (ws.walking) {
    const p = K.walkPose(ws.walking.dist, { lean: 0.04 });
    if (t > 35) p.hands[1] = [0.1, -0.42];
    return { ...a, pose: p, held: t > 35 ? 'basket' : null };
  }
  a.facing = -1;
  let hands = [REST[0], REST[1].slice()], lean = 0.02, head = breathe(t, 1) + 0.04;
  const point = pulse(t, 33.25, 33.5, 33.75, 33.95), F = toLocal(a, FIN[0] + 10, FIN[1] - 20);
  const take = io(t, 34.15, 34.4) * (1 - io(t, 34.5, 34.85)), Hh = toLocal(a, HANDOVER[0] + 10, HANDOVER[1] + 6);
  const pay = io(t, 34.75, 35.05) * (1 - io(t, 35.2, 35.4)), Pm = toLocal(a, HANDOVER[0] + 6, HANDOVER[1] + 4);
  let hn = mixP(REST[1], [Math.min(0.32, F[0]), Math.max(-0.4, F[1])], point); hn = mixP(hn, Hh, take);
  hn = mixP(hn, [0.1, -0.42], io(t, 34.5, 34.85));
  hands[1] = hn; hands[0] = mixP(REST[0], Pm, pay);
  lean += 0.08 * point + 0.04 * take + 0.05 * pay; head += 0.06 * point + 0.05 * pay;
  if (t >= 35.35) a.facing = turn(t, 35.4, -1, 1, 0.3);
  a.held = t >= 34.4 ? 'basket' : null; a.coinsOut = t >= 34.8 && t < 35.05;
  a.pose = K.standPose({ lean, hands, headTilt: head });
  return a;
}
// the men walking to the mosque before dawn (picture only: they go in through the portal)
function dawnMan(m, t) {
  const V = 205, Xs = 560;
  const a = { X: m.x0, Y: m.far ? BACK.Y : GY - 8, sc: m.far ? BACK.sc : 0.97, facing: 1, look: PASS_LOOKS[m.look], passer: true, on: t >= 5.4 && t < 19.0 };
  if (!a.on) return a;
  const tw = m.a + Math.max(0, Xs - m.x0) / V;     // when he reaches the steps
  if (t < m.a) { a.pose = K.standPose({}); a.on = false; return a; }
  if (t < tw) { a.X = m.x0 + V * (t - m.a); a.pose = K.walkPose((V * (t - m.a)) / (MH * a.sc), { lean: 0.06 }); return a; }
  const u = io(t, tw, tw + 1.3);
  a.X = K.lerp(Xs, PORTAL.x - 30, u); a.Y = K.lerp(a.Y, DOORLANE.Y, u); a.sc = K.lerp(a.sc, DOORLANE.sc, u); a.alpha = 1 - io(t, tw + 0.85, tw + 1.35); a.dim = u;
  a.on = a.alpha > 0.01;
  a.pose = K.walkPose(3 + (t - tw) * 0.55, { lean: 0.08 });
  return a;
}
// the row inside at dawn (no one stands in front of it), and the men by the door in the evening
const ROW = [
  { who: 'W1', X: 178, Y: GY - 98, sc: 0.86 }, { who: 'W2', X: 136, Y: GY - 64, sc: 0.91 },
  { who: 'W3', X: 96, Y: GY - 30, sc: 0.96 }, { who: 'W4', X: 56, Y: GY + 2, sc: 1.0 },
];
function worshipper(t, r, i) {
  const a = { who: r.who, X: r.X, Y: r.Y, sc: r.sc, facing: 1, look: LOOK[r.who], on: t >= 19.0 && t < 24.6, inside: true, extra: true };
  if (!a.on) { a.pose = K.standPose({}); return a; }
  if (t >= 22.9) { a.pose = sujud(K.prog(t, 22.88 - i * 0.03, 23.32)); return a; }
  a.pose = prayPose(0, 1 - io(t, 22.33 - i * 0.02, 22.73), io(t, 21.56 - i * 0.02, 22.0) * (1 - io(t, 22.33 - i * 0.02, 22.73)), t + i);
  return a;
}
const EVEMEN = [{ who: 'W1', X: 90, Y: GY - 20, f: -1, go: 42.3 }, { who: 'W2', X: 190, Y: GY + 12, f: -1, go: 43.1 }, { who: 'W4', X: 290, Y: GY - 44, f: -1, go: 43.9 }];
function eveMan(m, t, i) {
  const a = { who: m.who, X: m.X, Y: m.Y, sc: 0.97, facing: m.f, look: LOOK[m.who], on: t >= 39.6 && t < 45.6, inside: true, extra: true };
  if (!a.on) return a;
  if (t >= m.go) {
    const d = 190 * (t - m.go - 0.3);
    a.facing = t < m.go + 0.3 ? turn(t, m.go, m.f, 1, 0.3) : 1; a.X = m.X + Math.max(0, d);
    a.pose = d > 0 ? K.walkPose(d / MH, { lean: 0.04 }) : K.standPose({});
    return a;
  }
  const g = pulse(t, 40.2 + i * 0.7, 40.5 + i * 0.7, 40.9 + i * 0.7, 41.2 + i * 0.7);
  a.facing = i === 1 ? 1 : -1;
  a.pose = K.standPose({ hands: [REST[0], mixP(REST[1], [0.24, -0.62], g)], headTilt: 0.03 * Math.sin(t + i) + 0.05 * g });
  return a;
}
function passerState(p, t) {
  const sc = BACK.sc, X = p.x0 + p.dir * p.v * (t - p.t0);
  return { X, Y: BACK.Y, sc, facing: p.dir, look: PASS_LOOKS[p.look], pose: K.walkPose((p.v * Math.max(0, t - p.t0)) / (MH * sc), { lean: 0.04 }), passer: true };
}

// ------------------------------------------------------------------ the town: shadows, sky, distance, ground, doors, tree, steps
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
// a door that opens inward (his house)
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
  const old = 0;
  x.save(); x.imageSmoothingQuality = 'high';
  for (const [c, a] of [[CANOPY[0], 1 - old]]) {
    if (a <= 0.01) continue;
    x.globalAlpha = a;
    x.drawImage(c, px - w / 2 + 20 * z + sway * z, py - 985 * z, w, h);
  }
  x.restore();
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

// ------------------------------------------------------------------ drawing the actors
function S(cam, X, Y, p = 1) { return K.proj(cam, X, Y, p); }
function lightOf(P, a) {
  return { dir: P.dir, rim: P.rim, rimA: P.rimA * (1 - 0.6 * (a.dim || 0)), key: '#fff1da', keyA: 0.14 * (1 - (a.dim || 0)), amb: '#2a1c14', ambA: 0.3 * (a.dim || 0) + (a.passer || a.extra ? 0.08 : 0) + 0.22 * (P.night || 0), tex: 0.12 };
}
function handPt(a, i) { const { sx, sy, s } = a.screen, h = a.pose._hands[i]; return [sx + a.facing * h[0] * s, sy + h[1] * s]; }
function drawActor(ctx, cam, a, P) {
  const [sx, sy, z] = S(cam, a.X, a.Y), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  if (sx < -s * 1.3 || sx > K.W + s * 1.3 || sy - s > K.H + 50 || sy < -50 || al <= 0.01) return;
  if (!a.sit && !a.inside) castShadow(ctx, sx, sy, s, P, a);
  if (a.inside) { ctx.save(); ctx.globalAlpha = 0.3 * al; ctx.drawImage(K.glowSprite('#1a0806'), sx - s * 0.3, sy - s * 0.04, s * 0.6, s * 0.08); ctx.restore(); }
  K.figure(ctx, sx, sy, s, a.facing, a.pose, a.look, lightOf(P, a), { shadowA: 0.42 * al, alpha: al });
  a.screen = { sx, sy, s, z };
  if (a.passer) return;
  if (a.held === 'basket') { const h = handPt(a, 1); basketDraw(ctx, h[0], h[1] + 0.1 * s, 0.17 * s, 0.13 * s, P, 6); }
  if (a.held === 'bread') { const h = handPt(a, 1); ctx.fillStyle = '#d9a866'; ctx.beginPath(); ctx.ellipse(h[0] + 0.01 * s * a.facing, h[1] + 0.006 * s, 0.03 * s, 0.014 * s, 0.3, 0, K.TAU); ctx.fill(); }
  if (a.coinsIn) { const h = handPt(a, 1); for (let k = 0; k < 3; k++) coin(ctx, h[0] + (k - 1) * 0.012 * s, h[1] - 0.012 * s, 0.011 * s, k * 0.4); }
  if (a.coinsOut) { const h = handPt(a, 0); for (let k = 0; k < 3; k++) coin(ctx, h[0] + (k - 1) * 0.01 * s, h[1] + 0.006 * s, 0.011 * s, k * 0.5); }
}
function coin(ctx, x, y, r, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = '#b8862e'; ctx.beginPath(); ctx.ellipse(0, r * 0.15, r, r * 0.42, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#efc65a'; ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.42, 0, 0, K.TAU); ctx.fill();
  ctx.restore();
}
// a palm-leaf basket: (x, y) bottom centre, w top width, h height; rows = coils shown (for the one being woven)
function basketDraw(ctx, x, y, w, h, P, rows = 6, rim = true) {
  const nt = P ? 0.5 * (P.night || 0) : 0, col = K.mix('#c9a060', '#4a4450', nt), dk = K.mix('#7a5a2c', '#2a2430', nt);
  const hh = h * Math.min(1, rows / 6);
  ctx.save();
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x - w * 0.36, y); ctx.lineTo(x + w * 0.36, y); ctx.quadraticCurveTo(x + w * 0.52, y - hh * 0.5, x + w / 2, y - hh); ctx.lineTo(x - w / 2, y - hh); ctx.quadraticCurveTo(x - w * 0.52, y - hh * 0.5, x - w * 0.36, y); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba(dk, 0.6); ctx.lineWidth = Math.max(1, h * 0.03);
  const n = Math.max(1, Math.round(rows));
  for (let r = 1; r <= n; r++) { const yy = y - (hh * r) / (n + 0.4), ww = K.lerp(w * 0.72, w, r / (n + 0.4)); ctx.beginPath(); ctx.moveTo(x - ww / 2, yy); ctx.quadraticCurveTo(x, yy + h * 0.04, x + ww / 2, yy); ctx.stroke(); }
  ctx.strokeStyle = K.rgba(dk, 0.35); ctx.lineWidth = Math.max(1, h * 0.02);
  for (let k = -3; k <= 3; k++) { ctx.beginPath(); ctx.moveTo(x + k * w * 0.1, y - hh); ctx.lineTo(x + k * w * 0.08, y); ctx.stroke(); }
  if (rim) { ctx.fillStyle = K.shade(col, -0.22); ctx.beginPath(); ctx.ellipse(x, y - hh, w / 2, Math.max(2, h * 0.1), 0, 0, K.TAU); ctx.fill(); ctx.fillStyle = K.shade(col, -0.45); ctx.beginPath(); ctx.ellipse(x, y - hh + h * 0.02, w * 0.42, Math.max(1.5, h * 0.06), 0, 0, K.TAU); ctx.fill(); }
  ctx.restore();
}
// his stall against the low wall: a lean-to of palm fronds on two poles, a mat, stacks of baskets, a bundle of leaves
function stall(x, cam, t, P) {
  const z = cam.z, [x0] = S(cam, STALL.x0, 0), [x1] = S(cam, STALL.x1, 0);
  if (x1 < -200 || x0 > K.W + 200) return;
  const nt = 0.5 * (P.night || 0), pole = K.mix('#6a4a2c', '#24202c', nt), frond = K.mix('#9a8a4a', '#2a2a30', nt), frondD = K.shade(frond, -0.25);
  const [, yb] = S(cam, 0, BASE), [, yf] = S(cam, 0, GY + 24), [, ywall] = S(cam, 0, BASE - 220), roofF = yf - 0.95 * MH * z;
  // the mat
  const [, my0] = S(cam, 0, GY - 40), [, my1] = S(cam, 0, GY + 30);
  x.fillStyle = K.mix('#b08a50', '#3a3440', nt); x.fillRect(x0 + 10 * z, my0, x1 - x0 - 20 * z, my1 - my0);
  x.strokeStyle = K.rgba('#6a5030', 0.5); x.lineWidth = 2 * z; for (let u = x0 + 20 * z; u < x1 - 10 * z; u += 14 * z) { x.beginPath(); x.moveTo(u, my0); x.lineTo(u, my1); x.stroke(); }
  // stacks of finished baskets (left, by the wall), a bundle of palm leaves (right), a few in front
  for (const [X, Y, w, h, n] of [[-670, BASE + 34, 120, 92, 2], [-640, BASE + 34 - 70, 104, 80, 1], [-430, BASE + 40, 100, 74, 1]]) {
    const [bx, by] = S(cam, X, Y); for (let k = 0; k < n; k++) basketDraw(x, bx, by - k * h * 0.55 * z, w * z, h * z, P, 6);
  }
  const fin = t < 34.4 || t > 36.9;     // the finished basket on top of the little stack (sold at 34.4)
  { const [bx, by] = S(cam, FIN[0], GY + 8); basketDraw(x, bx, by, 88 * z, 60 * z, P, 6); if (fin) basketDraw(x, bx, by - 0.15 * MH * z + 6 * z, 84 * z, 62 * z, P, 6); }
  x.strokeStyle = K.mix('#8a8a4a', '#2a2a30', nt); x.lineWidth = 5 * z; x.lineCap = 'round';
  const [lx, ly] = S(cam, -395, BASE + 30);
  for (let k = 0; k < 12; k++) { x.beginPath(); x.moveTo(lx + (k - 6) * 4 * z, ly); x.quadraticCurveTo(lx + (k - 6) * 6 * z, ly - 90 * z, lx + (k - 6) * 12 * z + 20 * z, ly - (150 + 6 * k) * z); x.stroke(); }
  // poles and the frond roof: a thick band sloping down to the front, its fringe hanging over the front edge
  const rf = yf - 0.86 * MH * z, rb = rf - 54 * z;
  x.fillStyle = pole; for (const px of [x0 + 12 * z, x1 - 22 * z]) x.fillRect(px, rf - 6 * z, 10 * z, yf - rf + 6 * z);
  x.fillStyle = K.shade(frond, 0.12); x.beginPath(); x.moveTo(x0 - 4 * z, rb); x.lineTo(x1 + 4 * z, rb); x.lineTo(x1 + 26 * z, rf); x.lineTo(x0 - 26 * z, rf); x.closePath(); x.fill();
  x.strokeStyle = frondD; x.lineWidth = 2.5 * z;
  for (let u = x0 - 22 * z; u < x1 + 22 * z; u += 8 * z) { const k = (u - x0) / Math.max(1, x1 - x0), ub = K.lerp(x0, x1, k); x.beginPath(); x.moveTo(ub, rb); x.lineTo(u, rf); x.stroke(); }
  x.fillStyle = frond;
  for (let u = x0 - 26 * z; u < x1 + 26 * z; u += 7 * z) { const L = (18 + 14 * K.rnd(Math.round(u / z), 9)) * z, sw = Math.sin(t * 1.3 + u * 0.04) * 2 * z; x.beginPath(); x.moveTo(u - 3 * z, rf - 2 * z); x.lineTo(u + 4 * z, rf - 2 * z); x.lineTo(u + sw + 1 * z, rf + L); x.closePath(); x.fill(); }
  x.fillStyle = K.rgba('#000000', 0.12); x.fillRect(x0, rf, x1 - x0, 10 * z);
  void roofF; void ywall;
  void yb;
}
// the basket in progress in his lap (it grows through the morning), or set aside at noon
function lapBasket(x, cam, a, P) {
  if (!a.screen || !a.basket) return;
  const s = a.screen.s, rows = K.clamp(2 + (CUR_ST - 24.6) * 0.55, 2, 6);
  if (a.basket === 'lap') {
    const f = Math.sign(a.facing), [bx, by] = [a.screen.sx + f * 0.25 * s, a.screen.sy - 0.1 * s];
    basketDraw(x, bx, by, 0.2 * s, 0.13 * s, P, rows);
    // the strand from his near hand into the coil
    const h = handPt(a, 1);
    x.save(); x.strokeStyle = K.mix('#c9b070', '#4a4450', 0.5 * (P.night || 0)); x.lineWidth = Math.max(1.5, 0.006 * s); x.beginPath();
    x.moveTo(h[0], h[1]); x.quadraticCurveTo((h[0] + bx) / 2, h[1] - 0.04 * s, bx + f * 0.05 * s, by - 0.13 * s * Math.min(1, rows / 6)); x.stroke(); x.restore();
  } else {
    const [bx, by] = S(cam, STALL_X - 90, STALL.Y + 4); basketDraw(x, bx, by, 0.2 * s, 0.13 * s, P, 6);
  }
}
// his bread wrapped in a cloth (noon)
function breadCloth(x, cam, t, P) {
  if (!(t >= 35.6 && t < 39.6)) return;
  const [bx, by, z] = S(cam, BREAD[0], BREAD[1]), open = io(t, 36.1, 36.5);
  x.fillStyle = '#e8dcc0'; x.beginPath(); x.ellipse(bx, by - 6 * z, (34 + 16 * open) * z, (12 + 4 * open) * z, 0, 0, K.TAU); x.fill();
  if (open > 0.3) { x.fillStyle = '#d9a866'; x.beginPath(); x.ellipse(bx, by - 10 * z, 26 * z, 9 * z, 0, 0, K.TAU); x.fill(); x.fillStyle = K.rgba('#8a5a2a', 0.4); x.beginPath(); x.ellipse(bx - 6 * z, by - 12 * z, 6 * z, 2.5 * z, 0.3, 0, K.TAU); x.fill(); }
  else { x.strokeStyle = K.rgba('#9a8a6a', 0.7); x.lineWidth = 2 * z; x.beginPath(); x.moveTo(bx - 20 * z, by - 10 * z); x.lineTo(bx + 16 * z, by - 4 * z); x.stroke(); }
}
// coins from the customer's hand into his palm
function coinsFall(x, st, Ca, Aa) {
  if (st < 34.85 || st > 35.2 || !Ca.screen || !Aa.screen) return;
  const [cx, cy] = handPt(Ca, 0), [ax, ay] = handPt(Aa, 1), s = Aa.screen.s;
  K.emit(st, { rate: 12, life: 0.22, t0: 34.88, t1: 35.05, seed: 151 }, (i, age, u, r) => coin(x, K.lerp(cx, ax + (r(0) - 0.5) * 0.02 * s, u), K.lerp(cy, ay - 0.01 * s, u * u), 0.011 * s, r(1) * 6));
}

// ------------------------------------------------------------------ rendering (outside)
let CUR_ST = 0;
function renderShot(ctx, t, cam) {
  const st = storyT(t);
  CUR_ST = st;
  if (cam.room) return drawRoom(ctx, t, st, cam);
  if (cam.inside) return renderInside(ctx, t, st, cam);
  const P = tod(st);
  sky(ctx, t, P, cam);
  const q = cam.dof ? 0.22 : 0;
  if (q) soft(ctx, q, (c) => { far(c, cam, P); midTown(c, cam, t, P); });
  else { far(ctx, cam, P); midTown(ctx, cam, t, P); }
  const x = TLX;
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, K.W, K.H);
  const street = (c) => { ground(c, cam, t, P); facades(c, cam); doorLeaf(c, cam, t, HDOOR, hDoorAt(st)); treeShade(c, cam, st, P); tree(c, cam, t, P); steps(c, cam); stall(c, cam, st, P); breadCloth(c, cam, st, P); };
  if (q) soft(x, q, street); else street(x);
  const acts = [];
  if (PASS_ON(st) && cam.z < 1.9 && !cam.quiet) for (const p of PASSERS) acts.push(passerState(p, st));
  if (st < 19.0) for (const m of DAWNMEN) { const a = dawnMan(m, st); if (a.on) acts.push(a); }
  const A = stateA(st), C = stateC(st);
  if (A.on && !A.inside) acts.push(A);
  if (C.on) acts.push(C);
  acts.sort((p, q2) => p.Y - q2.Y);
  for (const a of acts) { drawActor(x, cam, a, P); if (a === A) lapBasket(x, cam, A, P); }
  coinsFall(x, st, C, A);
  if (P.dust > 0.02) K.motes(x, t, { n: 40, y0: 300, y1: 1800, col: '#fff0d0', a: 0.3 * P.dust, r: [1.2, 3.2], rise: 6, seed: 23, sway: 60 });
  gradeLayer(K.mix('#ffffff', P.grade, 1));
  ctx.drawImage(TL, 0, 0);
  lights(ctx, cam, t, st, P);
}
function lights(ctx, cam, t, st, P) {
  if (P.win > 0.02) {
    for (const w of WINS) {
      if (!w.lit) continue;
      const [wx, wy, z] = S(cam, w.X, w.Y); if (wx < -100 || wx > K.W + 100) continue;
      const fl = 0.85 + 0.15 * Math.sin(t * (2 + 3 * w.k) + w.k * 9), on = P.win * K.sstep(w.k * 0.6, w.k * 0.6 + 0.3, P.win + 0.25) * (w.mine ? 1.25 : 1);
      const rw = w.w * z * 0.8, rh = w.h * z * 0.8;
      ctx.save(); ctx.globalAlpha = Math.min(1, 0.78 * on * fl); ctx.fillStyle = '#ffc878'; ctx.fillRect(wx - rw / 2, wy - rh / 2, rw, rh); ctx.restore();
      K.glow(ctx, wx, wy, (w.mine ? 130 : 90) * z, '#ffb25a', 0.42 * on * fl);
    }
  }
  // the mosque doorway glows in the dark; his door lets out the lamplight when it opens
  { const [dx, dy, z] = S(cam, PORTAL.x, BASE - 110); K.glow(ctx, dx, dy, 180 * z, '#ffc070', 0.12 + 0.45 * P.win); }
  const od = hDoorAt(st);
  if (od > 0.01) { const [dx, dy, z] = S(cam, HD_X, BASE - 80); K.glow(ctx, dx, dy, 220 * z, '#ffb460', 0.5 * od); }
  if (P.sunA > 0.05 && P.gold > 0.05) K.glow(ctx, P.sunX * K.W, cam.hz - P.sunY * 0.6, 900, '#ffcf96', 0.16 * P.gold * P.sunA, 'lighter', 0.8);
}

// ------------------------------------------------------------------ rendering (inside the mosque: before dawn, and the evening)
const PIN = { dir: -1, rim: '#ffe2b0', rimA: 0.5, shadowL: 0, night: 0, gold: 0 };
function renderInside(ctx, t, st, cam) {
  const I = INSIDE, [sx, sy, z] = S(cam, I.X0, I.Y0), eve = cam.inside === 2;
  ctx.fillStyle = '#2a1a12'; ctx.fillRect(0, 0, K.W, K.H);
  ctx.save(); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(I.c, sx, sy, I.w * z, I.h * z); ctx.restore();
  // lamp-lit: the high windows are dark outside; a warm dim hall
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = eve ? '#8a7088' : '#8a88b4'; ctx.fillRect(0, 0, K.W, K.H); ctx.restore();
  if (eve) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = '#d8b894'; ctx.fillRect(0, 0, K.W, K.H); ctx.restore(); }
  for (let k = 0; k < 10; k++) {
    const [wx, wy] = S(cam, -1350 + k * 300, BASE - 700);
    ctx.save(); ctx.globalAlpha = 0.75; ctx.fillStyle = eve ? '#1c1c3c' : '#2a3264'; ctx.beginPath(); ctx.roundRect(wx - 26 * z, wy - 4 * z, 52 * z, 112 * z, [26 * z, 26 * z, 2, 2]); ctx.fill(); ctx.restore();
  }
  for (const X of [-900, -300, 300, 900]) {
    const sw = Math.sin(t * 0.8 + X) * 4 * z, [lx, ly] = S(cam, X, BASE - 620);
    ctx.save(); ctx.strokeStyle = '#4a3420'; ctx.lineWidth = 2 * z; ctx.beginPath(); ctx.moveTo(lx, 0); ctx.lineTo(lx + sw, ly); ctx.stroke();
    ctx.fillStyle = '#c9a457'; ctx.beginPath(); ctx.moveTo(lx + sw - 26 * z, ly); ctx.lineTo(lx + sw + 26 * z, ly); ctx.lineTo(lx + sw + 12 * z, ly + 34 * z); ctx.lineTo(lx + sw - 12 * z, ly + 34 * z); ctx.closePath(); ctx.fill();
    const fl = 0.9 + 0.08 * Math.sin(t * 7 + X);
    ctx.fillStyle = '#ffe6a8'; ctx.beginPath(); ctx.ellipse(lx + sw, ly + 22 * z, 10 * z, 12 * z, 0, 0, K.TAU); ctx.fill();
    ctx.restore();
    K.glow(ctx, lx + sw, ly + 20 * z, 260 * z, '#ffb860', 0.42 * fl);
    K.glow(ctx, lx + sw, ly + 20 * z, 60 * z, '#fff0c0', 0.6 * fl);
  }
  const items = [];
  if (!eve) for (let i = 0; i < ROW.length; i++) { const a = worshipper(st, ROW[i], i); if (a.on) items.push(a); }
  if (eve) EVEMEN.forEach((m, i) => { const a = eveMan(m, st, i); if (a.on) items.push(a); });
  const A = stateA(st); if (A.on && A.inside) items.push(A);
  items.sort((p, q) => p.Y - q.Y);
  for (const a of items) drawActor(ctx, cam, a, PIN);
  // the warm pool of lamplight on the carpet, dust in the air
  K.glow(ctx, 540, 1500, 900, '#ff9a50', 0.1);
  K.motes(ctx, t, { n: 40, y0: 200, y1: 1700, col: '#fff0d0', a: 0.22, r: [1.2, 3], rise: 5, seed: 41, sway: 50 });
}

// ------------------------------------------------------------------ rendering (his room at night: screen space)
function drawRoom(ctx, t, st, cam) {
  const z = cam.z, ox = cam.x, pivot = [560, 1420];
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, K.W, K.H);
  ctx.save();
  ctx.translate(pivot[0] + ox, pivot[1]); ctx.scale(z, z); ctx.translate(-pivot[0], -pivot[1]);
  // the night through the little window: stars only, the dark roofs
  const [wx, wy] = RM.win, sg = ctx.createLinearGradient(0, wy - 110, 0, wy + 80);
  sg.addColorStop(0, '#060c28'); sg.addColorStop(1, '#1a2458'); ctx.fillStyle = sg; ctx.fillRect(wx - 66, wy - 108, 132, 186);
  ctx.save(); ctx.beginPath(); ctx.rect(wx - 66, wy - 108, 132, 186); ctx.clip();
  K.stars(ctx, t, { n: 22, y0: wy - 100, y1: wy + 30, a: 0.9, seed: 63 });
  ctx.fillStyle = '#10142c'; ctx.beginPath(); ctx.moveTo(wx - 66, wy + 80); for (let u = 0; u <= 132; u += 22) ctx.lineTo(wx - 66 + u, wy + 40 - 26 * K.rnd(u, 613)); ctx.lineTo(wx + 66, wy + 80); ctx.fill();
  ctx.restore();
  ctx.drawImage(ROOM, 0, 0);
  // the oil lamp in its niche
  const [lx, ly] = RM.lamp, fl = 0.9 + 0.06 * Math.sin(t * 9) + 0.04 * Math.sin(t * 15 + 1);
  ctx.fillStyle = '#a8643a'; ctx.beginPath(); ctx.ellipse(lx, ly + 14, 30, 12, 0, 0, K.TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(lx + 22, ly + 10); ctx.lineTo(lx + 44, ly + 4); ctx.lineTo(lx + 26, ly + 18); ctx.fill();
  ctx.fillStyle = '#fff0b8'; ctx.beginPath(); ctx.ellipse(lx + 42, ly - 8 + Math.sin(t * 11) * 1.5, 6, 15 * fl, Math.sin(t * 7) * 0.1, 0, K.TAU); ctx.fill();
  // he prays on his mat
  const A = stateA(st);
  const light = { dir: -1, rim: '#ffb870', rimA: 0.6, key: '#ffd8a0', keyA: 0.22, amb: '#1a0e10', ambA: 0.14, tex: 0.12 };
  K.figure(ctx, RM.Ax, RM.floor, RM.s, 1, A.pose, LOOK.Ap, light, { shadowA: 0.5 });
  ctx.restore();
  const L = [(lx + 42 - pivot[0]) * z + pivot[0] + ox, (ly - 8 - pivot[1]) * z + pivot[1]];
  K.glow(ctx, L[0], L[1], 900, '#ffb460', 0.3 * fl);
  K.glow(ctx, L[0], L[1], 110, '#fff0c0', 0.7 * fl);
  K.glow(ctx, 560, 1420, 700, '#ff9a50', 0.1 * fl);
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = '#e0c0a8'; ctx.fillRect(0, 0, K.W, K.H); ctx.restore();
  K.motes(ctx, t, { n: 18, x0: 120, x1: 700, y0: 600, y1: 1300, col: '#ffe0a0', a: 0.25, r: [1, 2.4], rise: 4, seed: 71, sway: 30 });
}

// ------------------------------------------------------------------ draw (cuts + dissolves)
function draw(ctx, t) {
  const i = shotAt(t), sh = SHOTS[i];
  renderShot(ctx, t, camAt(t));
  if (sh.fade && i > 0 && t < sh.a + sh.fade) {
    if (FZ_KEY !== i - 1) {
      const tf = sh.a - 1 / 60, c = SHOTS[i - 1].cam(tf);
      if (!c.room) c.hz = c.hy + (-40 - c.y) * c.z;
      FZX.setTransform(1, 0, 0, 1, 0, 0); FZX.globalAlpha = 1; FZX.globalCompositeOperation = 'source-over'; FZX.filter = 'none';
      FZX.fillStyle = '#000'; FZX.fillRect(0, 0, K.W, K.H);
      renderShot(FZX, tf, c); FZ_KEY = i - 1;
    }
    ctx.save(); ctx.globalAlpha = 1 - K.ease.inOutSine(K.prog(t, sh.a, sh.a + sh.fade)); ctx.drawImage(FZ, 0, 0); ctx.restore();
  }
}

// ------------------------------------------------------------------ labels: «إن الله يحب العبد» at the top (attached to no one); the three words above him
function headPoint(a, cam) {
  const [x, y, z] = S(cam, a.X, a.Y), s = MH * z * (a.sc || 1);
  const up = a.pose && a.pose.mode === 'sit' ? 0.66 : a.pose && a.pose.mode === 'prostrate' ? 0.45 : 1.0;
  return [x + (Math.sign(a.facing) || 1) * 0.02 * s, y - up * s - 26];
}
function labelAt(key, t) {
  if (key === 'c1') return [540, 430];
  const cam = camAt(t), st = storyT(t);
  if (cam.room || cam.z > 3) return [540, 480];
  const p = headPoint(stateA(st), cam);
  return [K.clamp(p[0], 300, 780), K.clamp(p[1] - 10, 340, 1350)];
}

export default {
  style: 'story_town', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 880 }, hookBias: 0.1,
  endRegion: { top: 240, bottom: 1200 }, endBias: 0.25,
  scrim: 0.34, vignette: 0.5, grain: 0.045,
};
