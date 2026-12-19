// h5437 «من كان يؤمن بالله واليوم الآخر فليقل خيرا أو ليصمت، ... فليكرم جاره، ... فليكرم ضيفه» : STORY EPISODE (a short film).
// The hadith names three deeds of the believer; HadeethEnc explains them: good speech, e.g. reconciling between people
// («الإصلاح بين الناس»), and if not, keeping silent and holding back one's harm («فليلزم السكوت ويكف أذاه ويحفظ لسانه»);
// honouring the neighbour by doing good to him («بالإحسان إليه»); honouring the guest with kind words and food («بطيب
// الكلام وإطعام الطعام»). The film shows them as one day of one man (green robe, white turban) in one neighbourhood:
//   PART 1, morning, at his shop (the tongue): a customer (rust robe) argues with him, arms raised; he breathes, his hand
//       on his chest; he answers gently (label «فليقل خيرا»); the man flares up again and he stays silent, hands folded,
//       head lowered (label «أو ليصمت»); the anger falls; the man lowers his head, they shake hands, he leaves calm.
//   PART 2, noon, the lane of the two houses (the neighbour): his old neighbour (grey beard, cane) comes home bent under a
//       bundle of firewood and stops to rest; the man runs out of his door, lifts the load off his back (label «فليكرم
//       جاره»), carries it to the neighbour's door; the neighbour's hand on his chest, then on his shoulder.
//   PART 3, sunset and night (the guest): a tired traveller (indigo robe, staff, bundle) walks in from the desert road,
//       knocks on the man's door; the door opens on warm light; open arms; inside, the man uncovers a steaming dish,
//       pours him water, the guest eats (label «فليكرم ضيفه»); the lit windows of the quiet lane at night.
// Each part opens with the narrator's «من كان يؤمن بالله واليوم الآخر» (verbatim caption, read by the AI narrator).
// No women and no children (the household stays behind the door), never the Prophet ﷺ, nothing for Allah, nothing of the
// Last Day drawn; faceless adult men only (passers-by too); no violence (the argument is words and gestures only).
// No text here: every string comes from render_data.
const MH = 360, GY = 300, BASE = 236, PS = 2;
const BACK = { Y: BASE + 14, sc: 0.74 }, DOORLANE = { Y: BASE + 12, sc: 0.93 };
const STEP = 0.31;                                   // one footfall every 0.31 body heights (walkPose stride 0.62)
let K, D, TL, TLX, MSK, MSKX, FZ, FZX, LO, LOX, FZ_KEY = -1, CUR_T = 0, ROOM = null;
const WALKS = {}, SPR = [], WINS = [];
let MID = [], FARP = [], CLOUD = [];

// ------------------------------------------------------------------ characters (distinct, consistent looks)
const LOOK = {
  H: { skin: '#c99a74', beard: '#2a1d15', robe: '#3f6e4e', wrap: '#f8f3e8', wrapStyle: 'turban', trousers: '#3e3428' },
  C: { skin: '#b98760', beard: '#3a2a1e', robe: '#b4542f', wrap: '#e2cfa8', wrapStyle: 'ghutra', trousers: '#5a3a28' },
  N: { skin: '#c49a78', beard: '#d2cdc4', robe: '#8a7560', robe2: '#5e4c3c', cloak: true, wrap: '#ece6d8', wrapStyle: 'turban', trousers: '#4a4038', staff: '#6a4a2c' },
  T: { skin: '#b48a66', beard: '#2c241e', robe: '#3d5580', robe2: '#8c7a5e', cloak: true, wrap: '#e6d9bd', wrapStyle: 'ghutra', trousers: '#3a3a48', bundle: '#7a6248', staff: '#7a5a36' },
};
const PASS_LOOKS = [
  { skin: '#c09272', beard: '#3a2c22', robe: '#a8937a', wrap: '#e8e0d0', wrapStyle: 'turban', trousers: '#5a4a3c' },
  { skin: '#b88a66', beard: '#2c241e', robe: '#7f8b78', wrap: '#ddd6c6', wrapStyle: 'ghutra', trousers: '#4a4a40' },
  { skin: '#c49a78', beard: '#4a3a2e', robe: '#b6a184', robe2: '#6d5a48', cloak: true, wrap: '#efe8da', wrapStyle: 'turban', trousers: '#5a4a3c' },
  { skin: '#b4865f', beard: '#2a2018', robe: '#8a7a90', wrap: '#e4dccb', wrapStyle: 'cap', trousers: '#4c4450' },
  { skin: '#bf9070', beard: '#3c3026', robe: '#9c8062', wrap: '#e9e2d2', wrapStyle: 'ghutra', trousers: '#54463a', bundle: '#6e5a44' },
];
// passers-by in the back lane: x0 at t0, speed px/s, dir (market life in the morning, a quiet lane at noon)
const PASSERS = [
  { x0: -2300, t0: 0, v: 90, dir: 1, look: 0 }, { x0: -200, t0: 0, v: 80, dir: 1, look: 1 }, { x0: 300, t0: 0, v: 75, dir: -1, look: 2 },
  { x0: 900, t0: 0, v: 85, dir: -1, look: 3 }, { x0: -1500, t0: 0, v: 70, dir: 1, look: 4 }, { x0: 2100, t0: 0, v: 95, dir: -1, look: 1 },
  { x0: -900, t0: 30.4, v: 70, dir: 1, look: 3 },
];
const PASS_ON = (t) => t < 44.4;
// two onlookers stop in the back lane and turn towards the argument
const ONLOOK = [{ X: -540, look: 2, facing: -1, a: 6.2 }, { X: -1190, look: 1, facing: 1, a: 7.4 }];

// ------------------------------------------------------------------ the neighbourhood (world X; facades stand on BASE)
const FACS = [
  { x0: -2320, w: 420, h: 500, col: '#d6b590', par: 'crenel', seed: 11, wins: [[80, -400, 'tri'], [300, -400, 'tri'], [200, -260, 'arch']], door: { x: 70, w: 96, h: 176, k: 'wood', col: '#7a5236' } },
  { x0: -1900, w: 430, h: 590, col: '#cfa77c', par: 'flat', seed: 12, wins: [[215, -430, 'lattice', 160, 130], [80, -200, 'slit'], [350, -200, 'slit']], door: { x: 260, w: 100, h: 190, k: 'wood', col: '#6d4a30' } },
  { x0: -1470, w: 430, h: 440, col: '#dcc09a', par: 'round', seed: 13, wins: [[110, -300, 'square'], [330, -300, 'square']], door: { x: 175, w: 110, h: 200, k: 'wood', col: '#865c3a' }, niche: [80, -110] },
  { x0: -1040, w: 620, h: 545, col: '#d4b088', par: 'crenel', seed: 14, kind: 'shop', open: [50, 570], openH: 300, wins: [[140, -450, 'arch'], [310, -455, 'lattice', 150, 110], [480, -450, 'arch']] },
  { x0: -420, w: 400, h: 520, col: '#dcc4a0', par: 'flat', seed: 20, plant: true, wins: [[330, -390, 'arch', 0, 0, '#3f6e4e'], [74, -400, 'lattice', 120, 100]], door: { x: 149, w: 112, h: 226, k: 'anim', col: '#3f6e4e' } },
  { x0: -20, w: 390, h: 480, col: '#cfae86', par: 'round', seed: 17, wins: [[90, -330, 'square'], [300, -330, 'arch', 0, 0, '#2f6194']], door: { x: 140, w: 104, h: 206, k: 'anim', col: '#2f6194' } },
  { x0: 370, w: 440, h: 580, col: '#d2b18a', par: 'crenel', seed: 19, wins: [[220, -440, 'lattice', 170, 140], [90, -230, 'slit']], door: { x: 300, w: 96, h: 184, k: 'wood', col: '#6d4a30' } },
  { x0: 810, w: 420, h: 230, col: '#c9a57e', par: 'round', seed: 18, kind: 'wall' },
  { x0: 1230, w: 330, h: 470, col: '#d9bc98', par: 'flat', seed: 16, wins: [[100, -330, 'arch'], [250, -330, 'arch']], door: { x: 60, w: 100, h: 190, k: 'wood', col: '#6d4a30' } },
  { x0: 1560, w: 260, h: 190, col: '#bf9b74', par: 'ruin', seed: 23, kind: 'wall' },
];
const SHOP = FACS[3], HH = FACS[4], NH = FACS[5];
const SHOP_OPEN = [SHOP.x0 + SHOP.open[0], SHOP.x0 + SHOP.open[1]];
const HDOOR = { x: HH.x0 + HH.door.x, w: HH.door.w, h: HH.door.h, col: HH.door.col };
const NDOOR = { x: NH.x0 + NH.door.x, w: NH.door.w, h: NH.door.h, col: NH.door.col };
const HD_X = HDOOR.x + HDOOR.w / 2, ND_X = NDOOR.x + NDOOR.w / 2;   // -215, 172
const LANTERN = { X: HDOOR.x - 30, Y: BASE - HDOOR.h - 10 };
const WOOD_AT = { X: 58, Y: BASE + 30 };                              // where the firewood is set down by the neighbour's wall
const MEET = [-820, GY - 0.52 * MH];                                  // the handshake (part 1)

// ------------------------------------------------------------------ time of day (keyed on t; the parts jump in time)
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
const ROOMP = { top: '#0b1030', mid: '#141a44', low: '#1e2858', hor: '#2c3a72', far: '#1a2250', mid1: '#151c40', hazeC: '#26346a', hazeA: 0.3, ground: '#c49c80', groundD: '#7a5a4c',
  grade: '#3e4c8c', sunX: 0.5, sunY: -200, sunA: 0, star: 1, moon: 1, lamp: 0, win: 1, dir: -1, rim: '#9fb0ff', rimA: 0.3, gold: 0, night: 1, shadowL: 0, dust: 0 };
const SEG = [   // [from, to, keyframes]: inside a part the light changes smoothly; between parts it jumps (a cut or dissolve)
  [0, 30.4, [[0, TOD.morning], [30.4, TOD.morning2]]],
  [30.4, 44.4, [[30.4, TOD.noon], [44.4, TOD.after]]],
  [44.4, 54.4, [[44.4, TOD.after2], [47.5, TOD.sunset], [52.6, TOD.dusk], [54.4, TOD.dusk]]],
];
function tod(t) {
  for (const [a, b, kf] of SEG) if (t < b) return K.palAt(t, kf);
  return TOD.night;
}
function lanternAt(t) { return t < 49.0 ? 0 : t < 54.4 ? K.sstep(49.2, 50.6, t) : 1; }
// the two doors: 0 closed .. 1 open
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
function hDoorAt(t) {
  if (t >= 30.4 && t < 44.4) return io(t, 33.0, 33.5) * (1 - io(t, 42.8, 43.6) * 0);
  if (t >= 49.6 && t < 54.4) return io(t, 51.8, 52.4);
  return 0;
}
function nDoorAt(t) { return t >= 30.4 && t < 44.4 ? io(t, 43.0, 43.6) : 0; }

// ------------------------------------------------------------------ shots (cuts and dissolves) and their cameras
const look = (X, Y, z, sy, sx = 540, extra = {}) => ({ x: X, y: Y, z, hy: sy, cx: sx, ...extra });
const kk = (t, kf) => K.keys(t, kf, K.ease.inOutSine);
const SHOTS = [
  // A (cover): the argument at the shop, two-shot
  { a: 0, b: 5.6, cam: (t) => look(K.lerp(-784, -790, K.prog(t, 0, 5.6)), GY - 0.5 * MH, kk(t, [[0, 1.86], [5.6, 1.98]]), 1390) },
  // B: the neighbourhood, wide; the onlookers stop
  { a: 5.6, b: 12.6, fade: 0.8, cam: (t) => look(kk(t, [[5.6, -470], [12.6, -730]]), GY, kk(t, [[5.6, 0.7], [12.6, 0.95]]), kk(t, [[5.6, 1690], [12.6, 1610]])) },
  // C: over the angry man's shoulder onto the shopkeeper (he composes himself)
  { a: 12.6, b: 17.4, cam: (t) => look(K.lerp(-762, -754, K.prog(t, 12.6, 17.4)), GY - 0.7 * MH, K.lerp(2.8, 2.96, io(t, 12.6, 17.4)), 1080, 540, { dof: 5, focus: 'H' }) },
  // D: two-shot, the good word
  { a: 17.4, b: 21.6, cam: (t) => look(K.lerp(-792, -786, K.prog(t, 17.4, 21.6)), GY - 0.56 * MH, K.lerp(2.05, 2.22, io(t, 17.4, 21.6)), 1170) },
  // E: close on the shopkeeper: silence (the angry arm out of focus in the foreground)
  { a: 21.6, b: 25.6, cam: (t) => look(K.lerp(-664, -670, K.prog(t, 21.6, 25.6)), GY - 0.82 * MH, K.lerp(3.35, 3.6, io(t, 21.6, 25.6)), 990, 540, { dof: 6, focus: 'H' }) },
  // F: two-shot, the anger falls, the handshake, he leaves
  { a: 25.6, b: 30.4, cam: (t) => look(kk(t, [[25.6, -800], [28.8, -812], [30.4, -850]]), GY - 0.45 * MH, kk(t, [[25.6, 1.62], [30.4, 1.42]]), 1320) },
  // G: noon, the lane of the two houses, wide; the old neighbour comes home under his load
  { a: 30.4, b: 35.0, fade: 1.0, cam: (t) => look(kk(t, [[30.4, 430], [33.0, 250], [35.0, 140]]), GY - 0.2 * MH, kk(t, [[30.4, 1.0], [35.0, 1.06]]), 1640) },
  // H: two-shot: he lifts the load off his neighbour's back; they walk to the door
  { a: 35.0, b: 39.0, cam: (t) => look(kk(t, [[35.0, 330], [37.7, 352], [39.0, 290]]), GY - 0.52 * MH, kk(t, [[35.0, 1.7], [39.0, 1.84]]), 1250) },
  // I: at the neighbour's door: the load set down; thanks
  { a: 39.0, b: 44.4, cam: (t) => look(K.lerp(150, 168, K.prog(t, 39, 44.4)), GY - 0.55 * MH, K.lerp(1.92, 2.08, io(t, 39, 44.4)), 1225) },
  // J: sunset, the desert road: the traveller walks in (travelling shot)
  { a: 44.4, b: 49.6, fade: 1.0, cam: (t) => { const X = tX(t); return look(X - 110, GY - 0.45 * MH, K.lerp(1.42, 1.5, io(t, 44.4, 49.6)), 1420, 540, { fg: 1 }); } },
  // K: dusk, the man's door: the knock, the welcome
  { a: 49.6, b: 54.4, cam: (t) => look(kk(t, [[49.6, -110], [51.0, -150], [54.4, -176]]), GY - 0.5 * MH, kk(t, [[49.6, 1.5], [54.4, 1.78]]), 1300) },
  // L: inside, by the lamp: the meal (screen-space room)
  { a: 54.4, b: 61.0, room: true, cam: (t) => ({ z: K.lerp(1.13, 1.21, io(t, 54.4, 61.0)), x: K.lerp(0, -14, K.prog(t, 54.4, 61.0)) }) },
  // M: the quiet lane at night (the hadith pages come over it)
  { a: 61.0, b: 1e9, fade: 1.0, cam: (t) => look(kk(t, [[61.0, -30], [72.8, -10]]), GY, kk(t, [[61.0, 1.22], [72.8, 1.02]]), kk(t, [[61.0, 1680], [72.8, 1720]])) },
];
function shotAt(t) { for (let i = SHOTS.length - 1; i >= 0; i--) if (t >= SHOTS[i].a) return i; return 0; }
function camAt(t) { const sh = SHOTS[shotAt(t)], c = sh.cam(t); if (sh.room) { c.room = true; return c; } c.hz = c.hy + (-40 - c.y) * c.z; return c; }

// ------------------------------------------------------------------ setup: walks, painted facades, the room
function setup(k, d) {
  K = k; D = d;
  for (const e of D.sfx || []) {
    if (e.type !== 'steps' || !e.who || e.who === 'sfx') continue;
    (WALKS[e.who] = WALKS[e.who] || []).push({ a: e.start, b: e.end, x0: e.x0, dir: e.dir, V: (STEP * MH) / e.period, at: e.at ?? e.start });
  }
  for (const w of Object.values(WALKS)) w.sort((p, q) => p.at - q.at);
  [TL, TLX] = K.mk(K.W, K.H); [MSK, MSKX] = K.mk(K.W, K.H); [FZ, FZX] = K.mk(K.W, K.H); [LO, LOX] = K.mk(K.W / 2, K.H / 2);
  for (const f of FACS) SPR.push(paintFacade(f));
  // the two houses of the story keep their windows lit at night
  for (const w of WINS) if ((w.X > HH.x0 && w.X < HH.x0 + HH.w) || (w.X > NH.x0 && w.X < NH.x0 + NH.w)) { w.lit = true; w.k = 0.1; }
  // the distant town (p = 0.5): roofs, domes, a minaret, palms; sparse towards the desert road
  let X = -2800, i = 0;
  while (X < 3600) {
    const edge = K.clamp((X - 1500) / 600), r = K.rnd(i, 3);
    let type = r < 0.5 - 0.35 * edge ? 'house' : r < 0.82 ? 'palm' : 'house2';
    if (i === 12) type = 'minaret';
    if (i === 8 || i === 21) type = 'dome';
    const w = type === 'palm' ? 60 : type === 'minaret' ? 230 : K.rr(i, 4, 140, 260);
    MID.push({ X, w, h: type === 'palm' ? K.rr(i, 5, 260, 380) : type === 'minaret' ? 150 : K.rr(i, 5, 120, 300) * (1 - 0.6 * edge), type, k: K.rr(i, 6, -0.07, 0.07), i });
    X += (type === 'palm' ? K.rr(i, 7, 50, 140) : w * K.rr(i, 8, 0.75, 1.05)) + edge * 160;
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
  for (let j = 0; j < 50; j++) FARP.push({ X: -2800 + j * 150 + K.rr(j, 9, -40, 40), h: K.rr(j, 10, 70, 140), i: j });
  ROOM = paintRoom();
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
  if (f.plant) {     // a potted plant by the door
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


function S(cam, X, Y, p = 1) { return K.proj(cam, X, Y, p); }
function castShadow(ctx, sx, sy, s, P, a) {
  const L = P.shadowL;
  if (L <= 0.05) return;
  ctx.save(); ctx.globalAlpha = 0.2 * Math.min(1, L) * (1 - 0.7 * (a.dim || 0));
  ctx.translate(sx, sy); ctx.transform(1, 0, P.dir * L * 0.9, 0.12, 0, 0);
  ctx.drawImage(K.glowSprite('#1a0e06'), -s * 0.16, -s * 1.0, s * 0.32, s * 1.0);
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
function tX(t) { return walkState('T', t).X; }
const REST = [[-0.02, -0.5], [0.02, -0.49]];
const CHEST = [0.06, -0.66];
const FOLD = [[0.06, -0.53], [0.09, -0.52]];       // hands folded in front (silence)
const CROSS = [[0.04, -0.64], [0.08, -0.62]];      // arms crossed (listening, still tense)
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
// fractional facing for a turn (squash through the side view): from -> to over [a, a+d]
function turn(t, a, from, to, d = 0.3) {
  if (t <= a) return from; if (t >= a + d) return to;
  const u = (t - a) / d, f = K.lerp(from, to, (1 - Math.cos(Math.PI * u)) / 2);
  return Math.sign(f || to) * Math.max(0.14, Math.abs(f));
}
// world point -> local figure coordinates (units of the body height s, +x = facing)
function toLocal(a, X, Y) { const s = MH * (a.sc || 1), f = Math.sign(a.facing) || 1; return [((X - a.X) / s) * f, (Y - a.Y) / s]; }
const breathe = (t, ph = 0) => 0.004 * Math.sin(t * 1.9 + ph);
// stepping out of a doorway (DOORLANE, dim) onto the street lane over [a, b]
function doorStep(a, t, t0, t1, X0, X1) {
  const u = io(t, t0, t1);
  a.Y = K.lerp(DOORLANE.Y, GY - 2, u); a.sc = K.lerp(DOORLANE.sc, 1, u); a.X = K.lerp(X0, X1, u); a.dim = 1 - u;
  return t > t0 && t < t1 ? (t - t0) * 1.1 : null;
}

// the angry customer's gestures: each swish is a new gesture (point / spread / chop), with a shake that dies away
const GEST = [0.5, 1.7, 3.0, 4.4, 7.1, 8.5, 9.9, 11.3, 13.3, 14.7, 16.1, 22.0, 22.8, 23.6, 24.4];
const GPOSE = [
  { n: [0.3, -0.93], f: [-0.07, -0.5], lean: 0.08, head: 0.04 },          // pointing high
  { n: [0.27, -0.67], f: [-0.2, -0.64], lean: 0.03, head: -0.04 },        // both arms spread ("and this?")
  { n: [0.3, -0.72], f: [-0.06, -0.52], lean: 0.1, head: 0.07 },          // a chopping hand
];
function angryPose(t) {
  let i = -1;
  for (let k = 0; k < GEST.length; k++) if (t >= GEST[k] - 0.12) i = k;
  if (i < 0) return { n: GPOSE[0].n, f: GPOSE[0].f, lean: GPOSE[0].lean, head: GPOSE[0].head };
  const cur = GPOSE[i % 3], prev = GPOSE[(i + 2) % 3], u = K.ease.outCubic(K.prog(t, GEST[i] - 0.12, GEST[i] + 0.18));
  const age = t - GEST[i], sh = Math.sin(age * 2 * Math.PI * 2.6) * 0.022 * Math.exp(-age * 1.3);
  return { n: [K.lerp(prev.n[0], cur.n[0], u), K.lerp(prev.n[1], cur.n[1], u) + sh], f: mixP(prev.f, cur.f, u), lean: K.lerp(prev.lean, cur.lean, u), head: K.lerp(prev.head, cur.head, u) + 0.4 * sh };
}

// the shopkeeper (the believer of the story)
function stateH(t) {
  const a = { who: 'H', X: -700, Y: GY, sc: 1, facing: -1, look: LOOK.H, on: false };
  let lean = 0.01, head = breathe(t), hands = [REST[0], REST[1].slice()], held = null, walk = null;
  if (t < 30.4) {
    a.on = true;
    const ws = walkState('H', t); a.X = Math.min(-700, ws.X);
    if (ws.walking && t < 28) walk = ws.walking.dist;
    // the cover and the first seconds: calm, his hand on his chest
    const chest0 = 1 - io(t, 4.4, 5.0);
    // C: he composes himself (a breath, the hand on the chest, the head lowered, then raised)
    const breath = pulse(t, 13.0, 13.6, 13.8, 14.3), chest1 = pulse(t, 13.8, 14.4, 16.6, 17.2), down1 = pulse(t, 14.3, 15.0, 16.2, 16.9);
    // D: he speaks gently: the open hand moves with his words
    const talk = pulse(t, 17.7, 18.1, 20.8, 21.3), beat = Math.sin((t - 17.7) * 2 * Math.PI * 0.7) * 0.022 + Math.sin((t - 17.7) * 2 * Math.PI * 1.6) * 0.008;
    // E: silent: hands folded, head lowered, still
    const fold = pulse(t, 21.4, 21.9, 26.6, 27.1), down2 = pulse(t, 21.7, 22.3, 26.4, 26.9);
    // F: the handshake, then his hand on his chest as the man leaves
    const reach = io(t, 27.45, 27.85) * (1 - io(t, 28.8, 29.1)), chest2 = io(t, 29.15, 29.6);
    const meet = toLocal(a, MEET[0], MEET[1]), shake = Math.sin((t - 27.9) * 2 * Math.PI * 2.2) * 0.014 * pulse(t, 27.85, 27.95, 28.65, 28.8);
    let hn = mixP(REST[1], CHEST, Math.max(chest0, chest1));
    hn = mixP(hn, [0.21, -0.6 + beat], talk);
    hn = mixP(hn, FOLD[1], fold);
    hn = mixP(hn, [meet[0], meet[1] + shake], reach);
    hn = mixP(hn, CHEST, chest2);
    hands = [mixP(REST[0], FOLD[0], fold), hn];
    lean += -0.03 * breath + 0.03 * talk + 0.04 * down2 + 0.05 * reach + 0.03 * chest2;
    head += -0.07 * breath + 0.1 * (down1 + down2) + 0.05 * talk * Math.sin((t - 17.7) * 2.4) + 0.06 * Math.max(chest0 * 0.5, 0) + 0.06 * pulse(t, 29.3, 29.6, 29.8, 30.1);
  } else if (t < 44.4) {
    // noon: out of his door, to his neighbour, the load, back to the neighbour's door
    if (t < 33.0) return a;
    a.on = true;
    const ws = walkState('H', t, 34.2);
    if (t < 34.2) {
      const st = doorStep(a, t, 33.3, 33.9, HD_X, HD_X + 10);
      a.facing = 1; if (st != null) walk = st;
      head += 0.04 * io(t, 33.9, 34.1);     // he sees the old man stop under his load
      if (t < 33.3) a.dim = 1;
    } else {
      a.X = ws.X; a.facing = ws.dir; if (ws.walking) walk = ws.walking.dist;
      if (t >= 36.1 && t < 37.9) a.facing = 1;
      if (t >= 38.9) a.facing = turn(t, 40.05, -1, 1, 0.35);
    }
    if (t >= 36.1 && t < 38.95) {
      // he takes the bundle from the old man's back with both hands and carries it in his arms
      const reach = io(t, 36.15, 36.55), lift = io(t, 36.6, 37.2);
      const n0 = stateN(t), bx = n0.X - 0.12 * MH, by = GY - 0.72 * MH;
      const tgt = toLocal(a, bx, by), carry = [[0.13, -0.62], [0.2, -0.6]];
      hands = [mixP(mixP(REST[0], [tgt[0] - 0.06, tgt[1] + 0.02], reach), carry[0], lift), mixP(mixP(REST[1], [tgt[0] + 0.04, tgt[1]], reach), carry[1], lift)];
      lean += 0.08 * reach * (1 - lift) + 0.05 * lift;
      if (t >= 36.75) held = 'wood';
    }
    if (t >= 38.95 && t < 40.2) {
      // he sets it down by the neighbour's wall
      const bend = io(t, 39.0, 39.5) * (1 - io(t, 39.65, 40.1)), down = toLocal(a, WOOD_AT.X + 30, WOOD_AT.Y - 0.12 * MH);
      const carry = [[0.13, -0.62], [0.2, -0.6]];
      hands = [mixP(carry[0], [down[0] - 0.05, down[1]], bend), mixP(carry[1], [down[0] + 0.05, down[1]], bend)];
      if (t >= 39.65) hands = [mixP([down[0] - 0.05, down[1]], REST[0], io(t, 39.65, 40.1)), mixP([down[0] + 0.05, down[1]], REST[1], io(t, 39.65, 40.1))];
      lean += 0.4 * bend; head += 0.1 * bend;
      if (t < 39.58) held = 'wood';
    }
    if (t >= 40.2) {
      // the old man's hand on his shoulder: his own hand on his chest, a nod
      const ch = pulse(t, 41.7, 42.15, 43.3, 43.7);
      hands[1] = mixP(REST[1], CHEST, ch); head += 0.1 * ch + 0.06 * pulse(t, 42.2, 42.45, 42.55, 42.8); lean += 0.03 * ch;
    }
    if (held && walk != null) { const p = K.walkPose(walk, { lean: 0.06 }); p.hands = [[0.13, -0.62], [0.2, -0.6]]; return { ...a, pose: p, held }; }
  } else if (t < 54.4) {
    // dusk: he opens his door to the traveller and welcomes him
    if (t < 51.9) return a;
    a.on = true; a.facing = 1;
    const st = doorStep(a, t, 52.45, 53.0, HD_X, HD_X + 14);
    if (st != null) walk = st;
    if (t < 52.45) a.dim = 1;
    const open = pulse(t, 53.0, 53.45, 53.75, 54.1), chest = io(t, 53.8, 54.15);
    hands = [mixP(REST[0], [-0.2, -0.8], open), mixP(mixP(REST[1], [0.22, -0.82], open), CHEST, chest)];
    lean += -0.02 * open + 0.05 * chest; head += -0.05 * open + 0.1 * chest;
  }
  if (walk != null) return { ...a, pose: K.walkPose(walk, { lean: 0.05 }), held };
  a.pose = K.standPose({ lean, hands, headTilt: head }); a.held = held;
  return a;
}
// the angry customer
function stateC(t) {
  const a = { who: 'C', X: -880, Y: GY, sc: 1, facing: 1, look: LOOK.C, on: t < 30.4 };
  const ws = walkState('C', t); a.X = ws.X;
  if (ws.walking) { a.facing = -1; return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.04 }) }; }
  if (t >= 30.6) a.facing = -1;
  let lean = 0.02, head = breathe(t, 1), hands = [REST[0], REST[1].slice()];
  const ang = angryPose(t);
  const angry = 1 - pulse(t, 17.1, 17.7, 21.6, 21.95) - io(t, 25.7, 26.3);
  const cross = pulse(t, 17.2, 17.7, 21.5, 21.85);
  hands = [mixP(mixP(REST[0], CROSS[0], cross), ang.f, K.clamp(angry)), mixP(mixP(REST[1], CROSS[1], cross), ang.n, K.clamp(angry))];
  lean += ang.lean * K.clamp(angry) + 0.01 * cross;
  head += ang.head * K.clamp(angry) + 0.05 * cross + 0.02 * cross * Math.sin(t * 1.3);
  // the anger falls: stillness, the head lowered, his hand on his chest; the handshake; he leaves
  const shame = io(t, 26.5, 27.0), chest = pulse(t, 27.0, 27.4, 27.55, 27.8), reach = io(t, 27.6, 27.9) * (1 - io(t, 28.8, 29.05)), chest2 = io(t, 28.95, 29.35);
  const meet = toLocal(a, MEET[0], MEET[1]), shake = Math.sin((t - 27.9) * 2 * Math.PI * 2.2) * 0.014 * pulse(t, 27.85, 27.95, 28.65, 28.8);
  if (t >= 25.7) {
    let hn = mixP(hands[1], CHEST, chest); hn = mixP(hn, [meet[0], meet[1] + shake], reach); hn = mixP(hn, CHEST, chest2);
    hands[1] = hn; head += 0.14 * shame * (1 - 0.6 * reach) + 0.08 * pulse(t, 29.1, 29.3, 29.35, 29.5); lean += 0.04 * shame + 0.04 * reach;
  }
  if (t >= 29.4) a.facing = turn(t, 29.35, 1, -1, 0.2);
  a.pose = K.standPose({ lean, hands, headTilt: head });
  return a;
}
// the old neighbour (cane, bundle of firewood on his back until the man takes it)
function stateN(t) {
  const a = { who: 'N', X: 1000, Y: GY + 2, sc: 0.98, facing: -1, look: LOOK.N, on: t >= 30.4 && t < 44.4, wood: t < 36.75 };
  if (!a.on) return a;
  const ws = walkState('N', t); a.X = ws.X;
  if (ws.walking) {
    const p = K.walkPose(ws.walking.dist, { lean: a.wood ? 0.17 : 0.09, staff: true, stride: 0.5 });
    p.headTilt += a.wood ? 0.06 : 0.02;
    return { ...a, pose: p };
  }
  let lean = a.wood ? 0.18 : 0.07, head = breathe(t, 2) + (a.wood ? 0.08 : 0.02), hands = [REST[0], [0.15, -0.53]];
  // he stops to rest under the load: a hand on his lower back
  const rest = pulse(t, 33.45, 33.8, 34.0, 34.35);
  hands[0] = mixP(hands[0], [-0.08, -0.52], rest); lean += 0.07 * rest; head += 0.06 * rest;
  // the man takes the load: he leans so it can be lifted, then straightens, relieved
  const offer = pulse(t, 36.1, 36.5, 36.9, 37.4), relief = io(t, 37.0, 37.6);
  lean += 0.06 * offer - 0.04 * relief; head += -0.08 * pulse(t, 37.1, 37.4, 37.6, 37.9);
  if (t >= 37.2 && t < 38.0) hands[1] = mixP([0.15, -0.53], CHEST, pulse(t, 37.3, 37.6, 37.7, 37.95));
  // at his door: the cane against the wall, his hand on his chest, then on the man's shoulder
  if (t >= 39.3) {
    a.facing = -1; a.look = t >= 39.75 ? LOOK.Nn : LOOK.N;
    const wall = pulse(t, 39.4, 39.7, 39.75, 40.0), chest = pulse(t, 40.25, 40.7, 40.8, 41.0);
    const sh = pulse(t, 41.0, 41.4, 42.6, 43.0), H = stateH(Math.min(t, 41.4)), tgt = toLocal(a, H.X - 0.02 * MH, GY - 0.82 * MH);
    let hn = mixP([0.15, -0.53], [0.18, -0.7], wall); if (t >= 39.75) hn = mixP(REST[1], CHEST, chest);
    hn = mixP(hn, tgt, sh); hands[1] = hn;
    lean += 0.03 * chest + 0.05 * sh; head += 0.1 * chest + 0.05 * sh;
    if (t >= 43.0) a.facing = turn(t, 43.05, -1, -1);
  }
  a.pose = K.standPose({ lean, hands, headTilt: head });
  return a;
}
// the traveller
function stateT(t) {
  const a = { who: 'T', X: 2500, Y: GY, sc: 1, facing: -1, look: LOOK.T, on: t >= 44.4 && t < 54.4 };
  if (!a.on) return a;
  const ws = walkState('T', t); a.X = ws.X;
  if (ws.walking) {
    const p = K.walkPose(ws.walking.dist, { lean: 0.09, staff: true, stride: 0.56 });
    p.headTilt += 0.05;
    return { ...a, pose: p };
  }
  let lean = 0.05, head = breathe(t, 3) + 0.04, hands = [REST[0], [0.15, -0.53]];
  // he knocks with his free hand
  const kn = pulse(t, 50.85, 51.0, 51.65, 51.85), door = toLocal(a, HDOOR.x + HDOOR.w - 6, BASE - 124);
  const tap = [51.0, 51.3, 51.6].reduce((m, k) => Math.max(m, Math.exp(-Math.pow((t - k) / 0.07, 2))), 0);
  hands[0] = mixP(REST[0], [door[0] - 0.04 + 0.04 * tap, door[1]], kn);
  // the door opens: he lifts his head; the welcome: his hand on his chest
  head += -0.06 * io(t, 51.9, 52.3) + 0.12 * io(t, 53.7, 54.1); lean += 0.04 * io(t, 53.7, 54.1);
  hands[1] = mixP(hands[1], [0.1, -0.64], io(t, 53.65, 54.05));
  a.pose = K.standPose({ lean, hands, headTilt: head });
  return a;
}
function passerState(p, t) {
  const sc = BACK.sc, X = p.x0 + p.dir * p.v * (t - p.t0);
  return { X, Y: BACK.Y, sc, facing: p.dir, look: PASS_LOOKS[p.look], pose: K.walkPose((p.v * Math.max(0, t - p.t0)) / (MH * sc), { lean: 0.04 }), passer: true };
}
// onlookers: walk in along the back lane, stop and look at the argument, walk on when it is over
function onlookState(o, t) {
  const sc = BACK.sc, v = 80, X0 = o.X - o.facing * v * 2.4;
  const a = { X: o.X, Y: BACK.Y, sc, facing: o.facing, look: PASS_LOOKS[o.look], passer: true };
  if (t < o.a) { const d = v * Math.max(0, t - (o.a - 2.4)); a.X = X0 + o.facing * d; return { ...a, pose: K.walkPose(d / (MH * sc), { lean: 0.04 }) }; }
  if (t > 29.8) { const d = v * (t - 29.8); a.X = o.X + o.facing * d; return { ...a, pose: K.walkPose(d / (MH * sc), { lean: 0.04 }) }; }
  const lookAt = o.facing * 0.04 * Math.sin(t * 0.8 + o.X);
  return { ...a, pose: K.standPose({ headTilt: 0.03 + lookAt, hands: o.look === 2 ? [[-0.02, -0.5], [0.06, -0.62]] : null }) };
}


// ------------------------------------------------------------------ drawing helpers
LOOK.Nn = { ...LOOK.N, staff: null };
function drawActor(ctx, cam, a, P) {
  const [sx, sy, z] = S(cam, a.X, a.Y), s = MH * z * (a.sc || 1);
  if (sx < -s || sx > K.W + s || sy - s > K.H + 50 || sy < -50) return;
  const light = { dir: P.dir, rim: P.rim, rimA: P.rimA * (1 - 0.6 * (a.dim || 0)), key: '#fff1da', keyA: 0.14 * (1 - (a.dim || 0)), amb: '#2a1c14', ambA: 0.34 * (a.dim || 0) + (a.passer ? 0.1 : 0) + 0.25 * P.night, tex: 0.12 };
  castShadow(ctx, sx, sy, s, P, a);
  K.figure(ctx, sx, sy, s, a.facing, a.pose, a.look, light, { shadowA: 0.42 });
  a.screen = { sx, sy, s, z };
  if (a.wood) woodOnBack(ctx, a, P);
  if (a.held === 'wood') woodInArms(ctx, a, P);
}
// local figure point (with the body's lean around the hip) -> screen
function bodyPt(a, lx, ly) {
  const { sx, sy, s } = a.screen, f = a.facing, P = a.pose, lean = P.lean || 0, hipY = P.hip ? P.hip[1] : -0.5;
  const c = Math.cos(lean), sn = Math.sin(lean), dy = ly - hipY;
  return [sx + f * (lx * c - dy * sn) * s, sy + (hipY + lx * sn + dy * c) * s];
}
// a bundle of firewood: sticks tied with two cords; (x, y) centre, len/th in px, rot radians
function woodBundle(ctx, x, y, len, th, rot, P) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  const dk = K.mix('#5a3a22', '#1a1420', 0.5 * (P.night || 0));
  for (let k = 0; k < 11; k++) {
    const oy = (k / 10 - 0.5) * th * 0.9, L = len * (0.82 + 0.18 * K.rnd(k, 601)), ox = (K.rnd(k, 602) - 0.5) * len * 0.12, w = th * (0.13 + 0.05 * K.rnd(k, 603));
    ctx.fillStyle = K.shade(K.mix('#7a5232', '#2a2030', 0.5 * (P.night || 0)), (K.rnd(k, 604) - 0.5) * 0.3);
    ctx.beginPath(); ctx.roundRect(ox - L / 2, oy - w / 2, L, w, w / 2); ctx.fill();
    ctx.fillStyle = K.mix('#d8b888', '#5a5060', 0.5 * (P.night || 0));
    for (const e of [-1, 1]) { ctx.beginPath(); ctx.ellipse(ox + e * L / 2, oy, w * 0.28, w * 0.46, 0, 0, K.TAU); ctx.fill(); }
  }
  ctx.fillStyle = K.rgba('#000000', 0.18); ctx.fillRect(-len / 2, th * 0.25, len, th * 0.22);
  ctx.strokeStyle = dk; ctx.lineWidth = Math.max(1.5, th * 0.07);
  for (const u of [-0.25, 0.25]) { ctx.beginPath(); ctx.moveTo(u * len, -th * 0.55); ctx.quadraticCurveTo(u * len + th * 0.08, 0, u * len, th * 0.55); ctx.stroke(); }
  ctx.restore();
}
function woodOnBack(ctx, a, P) {
  const s = a.screen.s, c = bodyPt(a, -0.13, -0.7), lean = (a.pose.lean || 0) * a.facing;
  woodBundle(ctx, c[0], c[1], 0.44 * s, 0.15 * s, a.facing * 1.25 + lean, P);
  // the cord over his shoulder
  const sh = bodyPt(a, 0.03, -0.8), w0 = bodyPt(a, -0.1, -0.6);
  ctx.save(); ctx.strokeStyle = '#4a3020'; ctx.lineWidth = Math.max(1.5, 0.012 * s); ctx.beginPath(); ctx.moveTo(c[0], c[1] - 0.06 * s); ctx.quadraticCurveTo(sh[0], sh[1], w0[0] + a.facing * 0.1 * s, w0[1]); ctx.stroke(); ctx.restore();
}
function woodInArms(ctx, a, P) {
  const { sx, sy, s } = a.screen, f = a.facing, H = a.pose._hands;
  const hn = [sx + f * H[1][0] * s, sy + H[1][1] * s], hf = [sx + f * H[0][0] * s, sy + H[0][1] * s];
  woodBundle(ctx, (hn[0] + hf[0]) / 2 + f * 0.02 * s, (hn[1] + hf[1]) / 2 - 0.03 * s, 0.46 * s, 0.15 * s, f * 0.12, P);
}
function woodOnGround(x, cam, P) {
  const [wx, wy, z] = S(cam, WOOD_AT.X, WOOD_AT.Y); if (wx < -200 || wx > K.W + 200) return;
  woodBundle(x, wx, wy - 0.07 * MH * z, 0.46 * MH * z, 0.15 * MH * z, -0.06, P);
}

// ------------------------------------------------------------------ the lane: ground, doors, shop, props
function ground(x, cam, t, P) {
  const yb = S(cam, 0, BASE)[1];
  const g = x.createLinearGradient(0, yb, 0, K.H);
  g.addColorStop(0, K.shade(P.ground, 0.04)); g.addColorStop(0.35, P.ground); g.addColorStop(1, P.groundD);
  x.fillStyle = g; x.fillRect(0, yb - 2, K.W, K.H - yb + 2);
  const z = cam.z, Xa = cam.x - cam.cx / z - 100, Xb = cam.x + (K.W - cam.cx) / z + 100;
  // the desert road beyond the last houses: a pale worn track
  if (Xb > 1700) {
    x.save(); x.globalAlpha = 0.35;
    const [ax] = S(cam, Math.max(Xa, 1700), GY), [bx] = S(cam, Xb, GY), [, ty] = S(cam, 0, GY - 46), [, by] = S(cam, 0, GY + 60);
    const rg = x.createLinearGradient(ax, 0, ax + 300 * z, 0); rg.addColorStop(0, K.rgba('#f2dcb6', 0)); rg.addColorStop(1, K.rgba('#f2dcb6', 1));
    x.fillStyle = rg; x.fillRect(ax, ty, bx - ax, by - ty); x.restore();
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
// a door that opens inward (the leaf narrows towards its hinge); warm light inside at dusk
function animDoor(x, cam, t, DR, open, P, warm = 0) {
  const [dx0, dy0, z] = S(cam, DR.x, BASE - DR.h), [dx1, dy1] = S(cam, DR.x + DR.w, BASE);
  if (dx1 < -50 || dx0 > K.W + 50) return;
  const w = (dx1 - dx0) * (1 - 0.82 * open), r = (dx1 - dx0) / 2;
  x.save(); x.beginPath(); x.moveTo(dx0, dy1); x.lineTo(dx0, dy0 + r); x.arc(dx0 + r, dy0 + r, r, Math.PI, 0); x.lineTo(dx1, dy1); x.closePath(); x.clip();
  if (open > 0.01) {
    const g = x.createRadialGradient(dx0 + r, dy1 - r, 10, dx0 + r, dy1 - r, r * 3);
    g.addColorStop(0, K.mix('#6a4428', '#ffcf8a', warm)); g.addColorStop(1, K.mix('#22150d', '#8a4a22', warm));
    x.fillStyle = g; x.fillRect(dx0, dy0, dx1 - dx0, dy1 - dy0);
  }
  x.fillStyle = DR.col; x.fillRect(dx0, dy0, w, dy1 - dy0);
  x.fillStyle = K.rgba('#000000', 0.12 + 0.3 * open); x.fillRect(dx0, dy0, w, dy1 - dy0);
  x.strokeStyle = K.rgba('#14202a', 0.5); x.lineWidth = 2 * z;
  for (let k = 1; k < 4; k++) { const u = dx0 + (w * k) / 4; x.beginPath(); x.moveTo(u, dy0); x.lineTo(u, dy1); x.stroke(); }
  x.fillStyle = '#d8c08a'; for (const yy of [0.3, 0.55, 0.8]) for (let k = 0; k < 4; k++) { x.beginPath(); x.arc(dx0 + w * (0.15 + k * 0.23), dy0 + (dy1 - dy0) * yy, 2.2 * z, 0, K.TAU); x.fill(); }
  x.fillStyle = '#c9a868'; x.beginPath(); x.arc(dx0 + w * 0.82, dy0 + (dy1 - dy0) * 0.52, 5 * z, 0, K.TAU); x.fill();
  x.restore();
}
// the shop: striped awning (sways), date baskets, jars, cloth on a bench
function shopProps(x, cam, t, P) {
  const z = cam.z, o0 = SHOP_OPEN[0] - 22, o1 = SHOP_OPEN[1] + 22, top = BASE - SHOP.openH - 22;
  const [ax0, ay0] = S(cam, o0, top), [ax1] = S(cam, o1, top);
  if (ax1 < -50 || ax0 > K.W + 50) return;
  const drop = 54 * z, sw = Math.sin(t * 1.4) * 3 * z, stripes = 14, ww = (ax1 - ax0) / stripes;
  for (let k = 0; k < stripes; k++) {
    const xa = ax0 + k * ww, xb = xa + ww;
    x.fillStyle = k % 2 ? '#efe4cc' : '#3f6e4e';
    x.beginPath(); x.moveTo(xa, ay0); x.lineTo(xb, ay0); x.lineTo(xb + sw, ay0 + drop); x.quadraticCurveTo((xa + xb) / 2 + sw, ay0 + drop + 16 * z, xa + sw, ay0 + drop); x.closePath(); x.fill();
  }
  const ag = x.createLinearGradient(0, ay0, 0, ay0 + drop); ag.addColorStop(0, K.rgba('#000000', 0.25)); ag.addColorStop(1, K.rgba('#000000', 0));
  x.fillStyle = ag; x.fillRect(ax0, ay0, ax1 - ax0, drop);
  x.fillStyle = '#5a3a22'; x.fillRect(ax0 - 4 * z, ay0 - 8 * z, ax1 - ax0 + 8 * z, 10 * z);
  const [, wy] = S(cam, 0, BASE - SHOP.openH + 40);
  x.fillStyle = K.rgba('#2a1608', 0.14); x.fillRect(ax0, ay0 + drop, ax1 - ax0, Math.max(0, wy - ay0 - drop) * 0.5);
  // baskets of dates on the left of the opening, jars on the right
  for (let j = 0; j < 3; j++) {
    const [bx, by] = S(cam, SHOP_OPEN[0] + 40 + j * 62, BASE + 18 + (j % 2) * 10), r = (30 + 4 * (j % 2)) * z;
    x.fillStyle = '#a8804a'; x.beginPath(); x.moveTo(bx - r, by - r * 1.1); x.lineTo(bx + r, by - r * 1.1); x.lineTo(bx + r * 0.8, by); x.lineTo(bx - r * 0.8, by); x.closePath(); x.fill();
    x.strokeStyle = K.rgba('#5a3a1a', 0.5); x.lineWidth = 1.5 * z; for (let q = 1; q < 4; q++) { x.beginPath(); x.moveTo(bx - r * (1 - q * 0.05), by - r * 1.1 + q * r * 0.27); x.lineTo(bx + r * (1 - q * 0.05), by - r * 1.1 + q * r * 0.27); x.stroke(); }
    x.fillStyle = '#5a2a1a'; x.beginPath(); x.ellipse(bx, by - r * 1.1, r * 0.98, r * 0.32, 0, Math.PI, 0); x.fill();
    x.fillStyle = '#7a3a22'; for (let q = 0; q < 7; q++) { x.beginPath(); x.ellipse(bx + (q / 6 - 0.5) * r * 1.5, by - r * 1.15 - 0.12 * r * Math.sin(q * 1.7), r * 0.14, r * 0.09, 0.4, 0, K.TAU); x.fill(); }
  }
  for (let j = 0; j < 3; j++) {
    const [jx, jy] = S(cam, SHOP_OPEN[1] - 120 + j * 40, BASE + 22 + (j % 2) * 8), r = (22 + 6 * (j % 2)) * z;
    x.fillStyle = ['#b06a40', '#c2864e', '#9a5a36'][j]; x.beginPath(); x.ellipse(jx, jy - r, r * 0.8, r, 0, 0, K.TAU); x.fill();
    x.fillRect(jx - r * 0.3, jy - r * 2.2, r * 0.6, r * 0.5);
    x.fillStyle = K.rgba('#ffffff', 0.12); x.beginPath(); x.ellipse(jx - r * 0.3, jy - r * 1.1, r * 0.2, r * 0.45, 0, 0, K.TAU); x.fill();
  }
}
// the lantern by the man's door (body; its light is added after the grade)
function lantern(x, cam, t) {
  const [lx, ly, z] = S(cam, LANTERN.X, LANTERN.Y); if (lx < -60 || lx > K.W + 60) return;
  x.strokeStyle = '#3a2a1c'; x.lineWidth = 4 * z; x.beginPath(); x.moveTo(lx + 30 * z, ly - 30 * z); x.lineTo(lx, ly - 30 * z); x.lineTo(lx, ly - 18 * z); x.stroke();
  x.fillStyle = '#6a4a22'; x.beginPath(); x.moveTo(lx - 12 * z, ly - 18 * z); x.lineTo(lx + 12 * z, ly - 18 * z); x.lineTo(lx + 9 * z, ly + 16 * z); x.lineTo(lx - 9 * z, ly + 16 * z); x.closePath(); x.fill();
  x.fillStyle = K.mix('#4a3a2a', '#ffd890', lanternAt(t)); x.fillRect(lx - 7 * z, ly - 12 * z, 14 * z, 24 * z);
}
// the old man's cane leaning by his door (once he has put it there)
function caneProp(x, cam, t) {
  if (t < 39.75 || t >= 44.4) return;
  const [cx, cy, z] = S(cam, NDOOR.x - 16, BASE + 4); if (cx < -60 || cx > K.W + 60) return;
  x.strokeStyle = LOOK.N.staff; x.lineWidth = 0.016 * MH * z; x.lineCap = 'round';
  x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + 0.09 * MH * z, cy - 0.5 * MH * z); x.stroke();
}
// a well in the lane
function well(x, cam, t) {
  const [wx, wy, z] = S(cam, 1010, BASE + 40); if (wx < -200 || wx > K.W + 200) return;
  x.fillStyle = '#a88a66'; x.beginPath(); x.roundRect(wx - 70 * z, wy - 56 * z, 140 * z, 58 * z, 10 * z); x.fill();
  x.fillStyle = K.rgba('#000000', 0.18); x.fillRect(wx - 70 * z, wy - 14 * z, 140 * z, 14 * z);
  x.fillStyle = '#c4a47e'; x.beginPath(); x.roundRect(wx - 76 * z, wy - 64 * z, 152 * z, 14 * z, 6 * z); x.fill();
  x.strokeStyle = '#6a4a30'; x.lineWidth = 7 * z; x.lineCap = 'round';
  x.beginPath(); x.moveTo(wx - 58 * z, wy - 60 * z); x.lineTo(wx - 58 * z, wy - 170 * z); x.lineTo(wx + 58 * z, wy - 170 * z); x.lineTo(wx + 58 * z, wy - 60 * z); x.stroke();
  x.lineWidth = 1.6 * z; x.strokeStyle = '#4a3420'; const sw = Math.sin(t * 1.3) * 3 * z;
  x.beginPath(); x.moveTo(wx, wy - 170 * z); x.lineTo(wx + sw, wy - 100 * z); x.stroke();
  x.fillStyle = '#6e4a2c'; x.fillRect(wx - 12 * z + sw, wy - 100 * z, 24 * z, 20 * z);
}
// the desert road: palms, thorn bushes and stones beyond the last houses
const ROADP = [[1900, 'palm', 420], [2060, 'bush'], [2260, 'palm', 360], [2380, 'palm', 300], [2600, 'bush'], [2760, 'palm', 400], [2980, 'stone'], [1780, 'bush']];
function roadProps(x, cam, t, P) {
  for (const [X, kind, h] of ROADP) {
    const [bx, by, z] = S(cam, X, BASE + 10); if (bx < -300 || bx > K.W + 300) continue;
    if (kind === 'palm') palm(x, bx, by, h * z, 0.6 * Math.sin(t * 0.8 + X), K.mix('#4e5a34', '#2a2a3a', P.night), K.mix('#6a5032', '#2a2a3a', P.night));
    else if (kind === 'bush') {
      x.strokeStyle = K.mix('#6e5636', '#2a2a3a', P.night); x.lineWidth = 2.2 * z;
      for (let k = 0; k < 14; k++) { const a = -Math.PI + (k / 13) * Math.PI, L = (30 + 20 * K.rnd(k, 63)) * z; x.beginPath(); x.moveTo(bx, by); x.lineTo(bx + Math.cos(a) * L, by + Math.sin(a) * L * 0.8 + Math.sin(t * 1.3 + k) * 1.5 * z); x.stroke(); }
    } else { x.fillStyle = K.mix('#a08462', '#3a3448', P.night); x.beginPath(); x.ellipse(bx, by - 14 * z, 46 * z, 22 * z, 0, Math.PI, 0); x.fill(); }
  }
}
// foreground palm trunks passing close to the lens (travelling shot on the road)
const FG = [[3300, 'palm'], [1760, 'palm']];      // one trunk leaves at the start of the shot, one comes in at its end
function foreground(x, cam, t, P) {
  if (!cam.fg) return;
  const p = 1.35, k = cam.z * 1.45, base = K.mix('#5a3e26', '#10101c', P.night * 0.6 + 0.3 * P.gold), dk = K.shade(base, -0.35);
  soft(x, 0.33, (x) => {
    for (const [X] of FG) {
      const sx = cam.cx + (X - cam.x * p) * k, by = K.H + 40;
      if (sx < -300 || sx > K.W + 300) continue;
      const g = x.createLinearGradient(sx - 70, 0, sx + 70, 0); g.addColorStop(0, dk); g.addColorStop(0.35, base); g.addColorStop(0.7, K.shade(base, 0.18)); g.addColorStop(1, dk);
      x.fillStyle = g; x.beginPath(); x.moveTo(sx - 75, by); x.quadraticCurveTo(sx - 52, by - 1000, sx - 30, -60); x.lineTo(sx + 52, -60); x.quadraticCurveTo(sx + 66, by - 1000, sx + 75, by); x.closePath(); x.fill();
      x.strokeStyle = K.rgba('#000000', 0.3); x.lineWidth = 7;
      for (let yy = by; yy > -60; yy -= 46) { const hw = 75 - (by - yy) * 0.022; x.beginPath(); x.moveTo(sx - hw, yy); x.quadraticCurveTo(sx, yy - 22, sx + hw, yy - 6); x.stroke(); }
    }
  });
}


// ------------------------------------------------------------------ the room (part 3: the guest is fed)
const RM = { floor: 1520, s: 760, Tx: 232, Hx: 872, tray: [562, 1500], lamp: [205, 742], win: [880, 650] };
function paintRoom() {
  const [c, x] = K.mk(K.W, K.H);
  // back wall: warm plaster
  const g = x.createLinearGradient(0, 0, 0, 1340); g.addColorStop(0, '#3a2620'); g.addColorStop(0.6, '#6a4432'); g.addColorStop(1, '#7c5238');
  x.fillStyle = g; x.fillRect(0, 0, K.W, 1340);
  for (let i = 0; i < 900; i++) K.dab(x, K.rnd(i, 701) * K.W, K.rnd(i, 702) * 1330, 30 + K.rnd(i, 703) * 110, 4 + K.rnd(i, 704) * 10, (K.rnd(i, 705) - 0.5) * 0.3, K.shade('#6a4432', (K.rnd(i, 706) - 0.5) * 0.3), 0.25, i, 3);
  // ceiling beams
  x.fillStyle = '#2e1c12'; x.fillRect(0, 150, K.W, 54);
  for (let u = 30; u < K.W; u += 120) { x.fillStyle = '#4a2e1a'; x.beginPath(); x.roundRect(u, 196, 42, 30, 6); x.fill(); }
  // the lamp niche (arched) with a shelf
  const [nx, ny] = RM.lamp;
  x.fillStyle = '#7e5a40'; x.beginPath(); x.roundRect(nx - 82, ny - 200, 164, 240, [82, 82, 6, 6]); x.fill();
  x.fillStyle = '#2a1810'; x.beginPath(); x.roundRect(nx - 66, ny - 184, 132, 210, [66, 66, 2, 2]); x.fill();
  x.fillStyle = '#5a3a24'; x.fillRect(nx - 86, ny + 26, 172, 14);
  // a woven hanging on the wall (geometric bands)
  const hx0 = 380, hy0 = 430, hw = 330, hh = 480;
  x.fillStyle = '#5a1e1c'; x.fillRect(hx0, hy0, hw, hh);
  for (let r = 0; r < 8; r++) {
    const yy = hy0 + 30 + r * 56, col = ['#c89a4a', '#2f4f6a', '#e6d6b0', '#7a2a26'][r % 4];
    x.fillStyle = col; x.fillRect(hx0 + 16, yy, hw - 32, 10);
    for (let k = 0; k < 9; k++) { const cx = hx0 + 34 + k * ((hw - 68) / 8); x.beginPath(); x.moveTo(cx, yy + 16); x.lineTo(cx + 12, yy + 30); x.lineTo(cx, yy + 44); x.lineTo(cx - 12, yy + 30); x.closePath(); x.fill(); }
  }
  x.fillStyle = '#3a2416'; x.fillRect(hx0 - 14, hy0 - 12, hw + 28, 14);
  x.strokeStyle = '#c89a4a'; x.lineWidth = 3; for (let k = 0; k < 16; k++) { const fx = hx0 + 8 + k * ((hw - 16) / 15); x.beginPath(); x.moveTo(fx, hy0 + hh); x.lineTo(fx, hy0 + hh + 26); x.stroke(); }
  // the window (night outside: painted later per frame through the cut-out)
  const [wx, wy] = RM.win;
  x.fillStyle = '#4a2e1c'; x.beginPath(); x.roundRect(wx - 92, wy - 170, 184, 300, [92, 92, 6, 6]); x.fill();
  x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.roundRect(wx - 76, wy - 154, 152, 270, [76, 76, 2, 2]); x.fill(); x.globalCompositeOperation = 'source-over';
  x.strokeStyle = '#4a2e1c'; x.lineWidth = 7; x.beginPath(); x.moveTo(wx, wy - 154); x.lineTo(wx, wy + 116); x.moveTo(wx - 76, wy - 10); x.lineTo(wx + 76, wy - 10); x.stroke();
  x.fillStyle = '#5a3a24'; x.fillRect(wx - 104, wy + 124, 208, 16);
  // floor and the rug
  x.fillStyle = '#4a2c1c'; x.fillRect(0, 1330, K.W, K.H - 1330);
  const rug = [40, 1390, 1000, 420];
  x.fillStyle = '#7b2f2c'; x.fillRect(rug[0], rug[1], rug[2], rug[3]);
  x.strokeStyle = '#d8b46a'; x.lineWidth = 6; x.strokeRect(rug[0] + 18, rug[1] + 16, rug[2] - 36, rug[3] - 32);
  x.strokeStyle = '#2f4f6a'; x.lineWidth = 10; x.strokeRect(rug[0] + 34, rug[1] + 32, rug[2] - 68, rug[3] - 64);
  for (let k = 0; k < 14; k++) { const cx = rug[0] + 70 + k * 66; x.fillStyle = k % 2 ? '#d8b46a' : '#e9dcc0'; x.beginPath(); x.moveTo(cx, 1600); x.lineTo(cx + 18, 1630); x.lineTo(cx, 1660); x.lineTo(cx - 18, 1630); x.closePath(); x.fill(); }
  // cushions along the wall
  for (let k = 0; k < 6; k++) {
    const cx = 40 + k * 172, col = ['#8a2a26', '#2f4f6a', '#8a2a26', '#6a5a2a', '#2f4f6a', '#8a2a26'][k];
    x.fillStyle = col; x.beginPath(); x.roundRect(cx, 1210, 164, 140, 40); x.fill();
    x.fillStyle = K.rgba('#ffffff', 0.12); x.fillRect(cx + 20, 1240, 124, 8);
    x.fillStyle = K.rgba('#000000', 0.25); x.fillRect(cx, 1320, 164, 30);
  }
  // a water jar and cups on a low shelf (right)
  x.fillStyle = '#9a5a36'; x.beginPath(); x.ellipse(1010, 1250, 40, 52, 0, 0, K.TAU); x.fill(); x.fillRect(994, 1180, 32, 26);
  return c;
}
// the guest (sitting) and the host (kneeling) in the room: local coordinates, +x towards each other
const SCH = [0.05, -0.3], KCH = [0.06, -0.43];
function roomT(t) {
  let hands = [[0.15, -0.17], [0.18, -0.16]], lean = 0.02, head = breathe(t, 3) + 0.04, cup = null;
  const L = (X, Y) => [(X - RM.Tx) / RM.s, (Y - RM.floor) / RM.s];
  // he takes the cup, drinks, puts it down; he takes bread and eats; his hand on his chest
  const meet = L(512, 1392), take = io(t, 57.75, 58.05), drink = io(t, 58.3, 58.75) * (1 - io(t, 58.95, 59.35)), put = io(t, 59.35, 59.6);
  let hn = mixP(hands[1], meet, take * (1 - put)); hn = mixP(hn, [0.1, -0.52], drink); hn = mixP(hn, L(588, 1480), put * (1 - io(t, 59.65, 59.85)));
  if (t >= 58.05 && t < 59.6) cup = 'T';
  const bread = io(t, 59.85, 60.15) * (1 - io(t, 60.2, 60.4)), eat = io(t, 60.25, 60.55) * (1 - io(t, 60.7, 60.95));
  hn = mixP(hn, L(470, 1472), bread); hn = mixP(hn, [0.1, -0.5], eat);
  hands[1] = hn; lean += 0.12 * take * (1 - drink) + 0.14 * bread - 0.04 * drink; head += -0.12 * drink + 0.06 * bread;
  return { x: RM.Tx, facing: 1, pose: K.sitPose({ lean, hands, headTilt: head }), cup, held: t >= 60.15 && t < 60.95 ? 'bread' : null };
}
function roomH(t) {
  let hands = [[0.11, -0.2], [0.13, -0.19]], lean = 0.03, head = breathe(t, 1) + 0.04, held = null;
  const L = (X, Y) => [(RM.Hx - X) / RM.s, (Y - RM.floor) / RM.s];
  // he lifts the cover off the dish, sets it aside; pours water into the cup; hands it to his guest; sits back
  const toCov = io(t, 54.75, 55.1), lift = io(t, 55.15, 55.6), aside = io(t, 55.6, 55.95), back = io(t, 56.0, 56.2);
  let hn = mixP(hands[1], L(RM.tray[0], 1424), toCov); hn = mixP(hn, [0.22, -0.52], lift); hn = mixP(hn, L(RM.Hx + 70, 1500), aside); hn = mixP(hn, hands[1], back);
  if (t >= 55.1 && t < 55.95) held = 'cover';
  const jug = io(t, 56.1, 56.35), up = io(t, 56.35, 56.6) * (1 - io(t, 57.35, 57.55)), jdown = io(t, 57.55, 57.7);
  let hj = mixP(hn, L(650, 1470), jug * (1 - jdown)); hj = mixP(hj, [0.27, -0.6], up); hj = mixP(hj, hands[1], io(t, 57.72, 57.95) * 0 + jdown * 0);
  if (t >= 56.3 && t < 57.6) { held = 'jug'; hn = hj; } else if (t >= 56.1 && t < 56.3) hn = hj;
  if (t >= 57.6 && t < 57.75) hn = mixP(L(650, 1470), hands[1], io(t, 57.6, 57.75));
  // the cup (on the tray) to the guest's hand
  const give = io(t, 57.7, 58.0) * (1 - io(t, 58.05, 58.35));
  hands[0] = mixP(hands[0], L(512, 1392), give);
  const pour = pulse(t, 56.5, 56.65, 57.25, 57.4);
  const chest = io(t, 58.9, 59.4);
  hn = mixP(hn, KCH, chest);
  hands[1] = hn;
  lean += 0.2 * toCov * (1 - lift) + 0.06 * lift * (1 - aside) + 0.08 * up + 0.18 * give - 0.03 * chest;
  head += 0.06 * toCov + 0.1 * pour + 0.1 * chest + 0.06 * pulse(t, 60.3, 60.55, 60.6, 60.85);
  return { x: RM.Hx, facing: -1, pose: K.kneelPose({ lean, hands, headTilt: head }), held, pour, cupGive: give > 0.01 && t < 58.05 };
}
function drawRoom(ctx, t, cam) {
  const z = cam.z, ox = cam.x, pivot = [560, 1420];
  ctx.save();
  ctx.translate(pivot[0] + ox, pivot[1]); ctx.scale(z, z); ctx.translate(-pivot[0], -pivot[1]);
  // the night through the window
  const [wx, wy] = RM.win, sg = ctx.createLinearGradient(0, wy - 160, 0, wy + 120);
  sg.addColorStop(0, '#081030'); sg.addColorStop(1, '#1c2a60'); ctx.fillStyle = sg; ctx.fillRect(wx - 80, wy - 160, 160, 280);
  ctx.save(); ctx.beginPath(); ctx.rect(wx - 80, wy - 160, 160, 280); ctx.clip();
  K.stars(ctx, t, { n: 26, y0: wy - 150, y1: wy + 60, a: 0.9, seed: 61 });
  K.moon(ctx, wx + 34, wy - 96, 16, 1, { phase: 0.3, side: -1, darkCol: '#101a44' });
  ctx.fillStyle = '#141830'; ctx.beginPath(); ctx.moveTo(wx - 80, wy + 120); for (let u = 0; u <= 160; u += 20) ctx.lineTo(wx - 80 + u, wy + 70 - 26 * K.rnd(u, 611)); ctx.lineTo(wx + 80, wy + 120); ctx.fill();
  ctx.restore();
  ctx.drawImage(ROOM, 0, 0);
  // the guest's staff against the wall and his bundle on the floor (continuity with the road)
  ctx.strokeStyle = LOOK.T.staff; ctx.lineWidth = 13; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(66, 1470); ctx.lineTo(118, 1000); ctx.stroke();
  ctx.fillStyle = LOOK.T.bundle; ctx.beginPath(); ctx.ellipse(104, 1448, 58, 44, -0.2, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.shade(LOOK.T.bundle, -0.25); ctx.beginPath(); ctx.ellipse(118, 1408, 20, 14, 0, 0, K.TAU); ctx.fill();
  // the oil lamp in its niche
  const [lx, ly] = RM.lamp, fl = 0.9 + 0.06 * Math.sin(t * 9) + 0.04 * Math.sin(t * 15 + 1);
  ctx.fillStyle = '#a8643a'; ctx.beginPath(); ctx.ellipse(lx, ly + 14, 30, 12, 0, 0, K.TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(lx + 22, ly + 10); ctx.lineTo(lx + 44, ly + 4); ctx.lineTo(lx + 26, ly + 18); ctx.fill();
  ctx.fillStyle = '#fff0b8'; ctx.beginPath(); ctx.ellipse(lx + 42, ly - 8 + Math.sin(t * 11) * 1.5, 6, 15 * fl, Math.sin(t * 7) * 0.1, 0, K.TAU); ctx.fill();
  // the tray (food) under the hands
  const T = roomT(t), Hs = roomH(t);
  drawTray(ctx, t, Hs);
  const light = (f) => ({ dir: -1, rim: '#ffb870', rimA: 0.55, key: '#ffd8a0', keyA: 0.22, amb: '#1a0e10', ambA: 0.12, tex: 0.12 });
  K.figure(ctx, T.x, RM.floor, RM.s, T.facing, T.pose, LOOK.T0, light(1), { shadowA: 0.5 });
  T.hands = T.pose._hands.map((h) => [T.x + h[0] * RM.s, RM.floor + h[1] * RM.s]);
  K.figure(ctx, Hs.x, RM.floor, RM.s, Hs.facing, Hs.pose, LOOK.H, light(-1), { shadowA: 0.5 });
  Hs.hands = Hs.pose._hands.map((h) => [Hs.x - h[0] * RM.s, RM.floor + h[1] * RM.s]);
  // what the hands hold
  if (Hs.held === 'cover') cover(ctx, Hs.hands[1][0], Hs.hands[1][1] + 22, 1);
  if (Hs.held === 'jug') {
    const [jx, jy] = Hs.hands[1]; jugAt(ctx, jx, jy + 10, -0.9 * Hs.pour);
    if (Hs.pour > 0.02) {
      const sx = jx - 46, sy = jy + 10, cx = 606, cy = 1470;
      ctx.save(); ctx.strokeStyle = K.rgba('#cfe4ff', 0.75 * Hs.pour); ctx.lineWidth = 5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(sx - 18, (sy + cy) / 2, cx, cy - 8); ctx.stroke(); ctx.restore();
      K.glow(ctx, cx, cy - 10, 24, '#e8f2ff', 0.3 * Hs.pour);
    }
  }
  if (Hs.cupGive) cupAt(ctx, Hs.hands[0][0], Hs.hands[0][1] + 8);
  if (T.cup) cupAt(ctx, T.hands[1][0], T.hands[1][1] + 8);
  if (T.held === 'bread') { ctx.fillStyle = '#d9a866'; ctx.beginPath(); ctx.ellipse(T.hands[1][0] + 6, T.hands[1][1] + 6, 22, 9, 0.3, 0, K.TAU); ctx.fill(); }
  ctx.restore();
  // lamp light, warm grade, dark corners
  K.glow(ctx, (lx + 42 - pivot[0]) * z + pivot[0] + ox, (ly - 8 - pivot[1]) * z + pivot[1], 900, '#ffb460', 0.3 * fl);
  K.glow(ctx, (lx + 42 - pivot[0]) * z + pivot[0] + ox, (ly - 8 - pivot[1]) * z + pivot[1], 110, '#fff0c0', 0.7 * fl);
  K.glow(ctx, 560, 1420, 700, '#ff9a50', 0.12 * fl);
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = '#e8c8a8'; ctx.fillRect(0, 0, K.W, K.H); ctx.restore();
  K.vignette(ctx, 0.55);
}
function drawTray(ctx, t, Hs) {
  const [tx, ty] = RM.tray;
  ctx.fillStyle = '#3a2416'; ctx.beginPath(); ctx.ellipse(tx, ty + 18, 118, 24, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#b8863e'; ctx.beginPath(); ctx.ellipse(tx, ty, 128, 32, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = '#e2b866'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(tx, ty - 2, 118, 27, 0, 0, K.TAU); ctx.stroke();
  // bread (left), dates (right), the big dish (centre), the cup (front right) when on the tray
  for (let k = 0; k < 3; k++) { ctx.fillStyle = K.shade('#d9a866', -0.08 * k); ctx.beginPath(); ctx.ellipse(tx - 78, ty - 6 - k * 6, 36, 12, 0, 0, K.TAU); ctx.fill(); }
  ctx.fillStyle = '#c9a77a'; ctx.beginPath(); ctx.ellipse(tx + 76, ty - 8, 30, 12, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#5a2216'; for (let k = 0; k < 7; k++) { ctx.beginPath(); ctx.ellipse(tx + 62 + (k % 4) * 9, ty - 13 - Math.floor(k / 4) * 6, 6, 4, 0.5, 0, K.TAU); ctx.fill(); }
  ctx.fillStyle = '#7a4a2a'; ctx.beginPath(); ctx.ellipse(tx, ty - 12, 50, 18, 0, 0, Math.PI); ctx.fill();
  ctx.fillStyle = '#c27a3a'; ctx.beginPath(); ctx.ellipse(tx, ty - 16, 46, 12, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#e0a050'; for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.arc(tx - 26 + k * 13, ty - 17 + Math.sin(k) * 2, 4, 0, K.TAU); ctx.fill(); }
  const cupOnTray = !(t >= 57.7 && t < 59.6);
  if (cupOnTray) cupAt(ctx, t >= 59.6 ? 588 : 606, ty - 2);
  // the jug rests on the tray edge until he takes it
  if (!(t >= 56.25 && t < 57.62)) jugAt(ctx, 650, ty - 6, 0);
  // the dome cover: on the dish until he lifts it, then on the floor beside him
  if (t < 55.1) cover(ctx, tx, ty - 22, 1);
  else if (t >= 55.95) cover(ctx, RM.Hx + 70 - 10, 1508, 0.9);
  // steam from the uncovered dish
  if (t > 55.2) K.emit(t, { rate: 5, life: 2.6, t0: 55.2, seed: 81 }, (i, age, u, r) => {
    K.puff(ctx, tx - 20 + r(0) * 40 + Math.sin(age * 2 + i) * 10, ty - 30 - age * 70, 26 + 50 * u, '#fff4e4', 0.22 * Math.sin(Math.PI * u) * (t < 56 ? 1.4 : 1), i, r(1) * 6);
  });
}
function cover(ctx, x, y, sc) {
  ctx.fillStyle = '#c8a060'; ctx.beginPath(); ctx.moveTo(x - 54 * sc, y + 8 * sc); ctx.quadraticCurveTo(x - 40 * sc, y - 50 * sc, x, y - 58 * sc); ctx.quadraticCurveTo(x + 40 * sc, y - 50 * sc, x + 54 * sc, y + 8 * sc); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8a3a2a'; ctx.lineWidth = 4 * sc; for (const v of [0.3, 0.6]) { ctx.beginPath(); ctx.moveTo(x - 54 * sc * (1 - v * 0.6), y + 8 * sc - 58 * sc * v); ctx.lineTo(x + 54 * sc * (1 - v * 0.6), y + 8 * sc - 58 * sc * v); ctx.stroke(); }
  ctx.fillStyle = '#7a4a22'; ctx.beginPath(); ctx.arc(x, y - 60 * sc, 7 * sc, 0, K.TAU); ctx.fill();
}
function jugAt(ctx, x, y, tilt) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt);
  ctx.fillStyle = '#a65a34'; ctx.beginPath(); ctx.ellipse(0, 6, 22, 26, 0, 0, K.TAU); ctx.fill(); ctx.fillRect(-9, -30, 18, 18);
  ctx.beginPath(); ctx.moveTo(-9, -26); ctx.lineTo(-26, -34); ctx.lineTo(-9, -18); ctx.fill();
  ctx.strokeStyle = '#7a3e22'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(20, -6, 12, -1.2, 1.4); ctx.stroke();
  ctx.fillStyle = K.rgba('#ffffff', 0.15); ctx.beginPath(); ctx.ellipse(-8, 4, 6, 14, 0, 0, K.TAU); ctx.fill();
  ctx.restore();
}
function cupAt(ctx, x, y) {
  ctx.fillStyle = '#d8c8a8'; ctx.beginPath(); ctx.moveTo(x - 13, y - 20); ctx.lineTo(x + 13, y - 20); ctx.lineTo(x + 9, y); ctx.lineTo(x - 9, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#8ab0d0'; ctx.beginPath(); ctx.ellipse(x, y - 20, 13, 4, 0, 0, K.TAU); ctx.fill();
}
LOOK.T0 = { ...LOOK.T, bundle: null, staff: null };

// ------------------------------------------------------------------ rendering one shot (camera) at time t
function renderShot(ctx, t, cam) {
  CUR_T = t;
  if (cam.room) { drawRoom(ctx, t, cam); return; }
  const P = tod(t);
  sky(ctx, t, P, cam);
  const q = cam.dof ? (cam.dof >= 5 ? 0.2 : 0.25) : 0;
  if (q) soft(ctx, q, (c) => { far(c, cam, P); midTown(c, cam, t, P); });
  else { far(ctx, cam, P); midTown(ctx, cam, t, P); }
  const x = TLX;
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, K.W, K.H);
  const street = (c) => {
    ground(c, cam, t, P); facades(c, cam);
    animDoor(c, cam, t, HDOOR, hDoorAt(t), P, t > 49 ? 1 : 0.3); animDoor(c, cam, t, NDOOR, nDoorAt(t), P, 0.2);
    shopProps(c, cam, t, P); lantern(c, cam, t); well(c, cam, t); roadProps(c, cam, t, P); caneProp(c, cam, t);
    if (t >= 39.58) woodOnGround(c, cam, P);
  };
  if (q) soft(x, q, street); else street(x);
  // people, back to front (in the close shots the one out of focus is soft)
  const actors = [];
  const crowd = cam.z < 1.9;
  if (PASS_ON(t) && crowd) for (const p of PASSERS) if (t >= p.t0 && (p.t0 > 0 || t < 30.4)) actors.push(passerState(p, t));
  if (t < 30.4 && crowd) for (const o of ONLOOK) actors.push(onlookState(o, t));
  for (const f of [stateH, stateC, stateN, stateT]) { const a = f(t); if (a.on) actors.push(a); }
  actors.sort((p, q2) => p.Y - q2.Y);
  for (const a of actors) {
    if (q && a.who !== cam.focus) { soft(x, Math.min(0.5, q * 2), (c) => drawActor(c, cam, a, P)); continue; }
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
  if (t > 44.4 && t < 49.6) {   // the evening wind lifts thin dust along the road
    K.emit(t, { rate: 3, life: 3.2, seed: 71 }, (i, age, u, r) => {
      const [px, py] = S(cam, 1500 + r(0) * 1300 - age * 90, BASE + 60 + r(1) * 260);
      K.puff(x, px, py - age * 20, (50 + 120 * u) * cam.z, '#e8c89a', 0.12 * Math.sin(Math.PI * u), i, r(2) * 6);
    });
  }
  if (t > 39.5 && t < 41.2) {    // a little dust where the load was set down
    K.emit(t, { rate: 10, life: 1.2, t0: 39.55, t1: 39.9, seed: 73 }, (i, age, u, r) => {
      const [px, py, z] = S(cam, WOOD_AT.X + (r(0) - 0.5) * 160, WOOD_AT.Y);
      K.puff(x, px + (r(1) - 0.5) * 60 * age * z, py - age * 40 * z, (30 + 60 * u) * z, '#e8d0a8', 0.25 * (1 - u), i, r(2) * 6);
    });
  }
}
function lights(ctx, cam, t, P) {
  const la = lanternAt(t);
  if (la > 0.01) {
    const [lx, ly, z] = S(cam, LANTERN.X, LANTERN.Y), fl = 0.9 + 0.06 * Math.sin(t * 9) + 0.04 * Math.sin(t * 15 + 1);
    K.glow(ctx, lx, ly, 360 * z, '#ffb45a', 0.35 * la * fl);
    K.glow(ctx, lx, ly, 70 * z, '#fff0c0', 0.8 * la * fl);
  }
  // the warm light of the open door at dusk
  const od = hDoorAt(t) * (t > 49 ? 1 : 0);
  if (od > 0.01) {
    const [dx, dy, z] = S(cam, HD_X, BASE - 80);
    K.glow(ctx, dx, dy, 260 * z, '#ffb460', 0.45 * od);
    const [gx, gy] = S(cam, HD_X + 20, GY + 30); K.glow(ctx, gx, gy, 260 * z, '#ffa850', 0.3 * od, 'lighter', 0.3);
  }
  if (P.win > 0.02) {
    for (const w of WINS) {
      if (!w.lit) continue;
      const [wx, wy, z] = S(cam, w.X, w.Y); if (wx < -100 || wx > K.W + 100) continue;
      const fl = 0.85 + 0.15 * Math.sin(t * (2 + 3 * w.k) + w.k * 9), on = P.win * K.sstep(w.k * 0.6, w.k * 0.6 + 0.3, P.win + 0.25);
      ctx.save(); ctx.globalAlpha = 0.75 * on * fl; ctx.fillStyle = '#ffc878'; ctx.fillRect(wx - (w.w / 2) * z * 0.8, wy - (w.h / 2) * z * 0.8, w.w * z * 0.8, w.h * z * 0.8); ctx.restore();
      K.glow(ctx, wx, wy, 90 * z, '#ffb25a', 0.4 * on * fl);
    }
  }
  if (P.sunA > 0.05 && P.gold > 0.05) K.glow(ctx, P.sunX * K.W, cam.hz - P.sunY * 0.6, 900, '#ffcf96', 0.16 * P.gold * P.sunA, 'lighter', 0.8);
}

// ------------------------------------------------------------------ draw (cuts + dissolves)
function draw(ctx, t) {
  const i = shotAt(t), sh = SHOTS[i];
  renderShot(ctx, t, camAt(t));
  if (sh.fade && i > 0 && t < sh.a + sh.fade) {
    if (FZ_KEY !== i - 1) {
      const tf = sh.a - 1 / 60, c = SHOTS[i - 1].cam(tf);
      if (SHOTS[i - 1].room) c.room = true; else c.hz = c.hy + (-40 - c.y) * c.z;
      FZX.setTransform(1, 0, 0, 1, 0, 0); FZX.globalAlpha = 1; FZX.globalCompositeOperation = 'source-over'; FZX.filter = 'none';
      FZX.fillStyle = '#000'; FZX.fillRect(0, 0, K.W, K.H);
      renderShot(FZX, tf, c); FZ_KEY = i - 1;
    }
    ctx.save(); ctx.globalAlpha = 1 - K.ease.inOutSine(K.prog(t, sh.a, sh.a + sh.fade)); ctx.drawImage(FZ, 0, 0); ctx.restore();
  }
}

// ------------------------------------------------------------------ labels: captions above the man, narration at the top
function headPoint(a, cam) {
  const [x, y, z] = S(cam, a.X, a.Y), s = MH * z * (a.sc || 1);
  return [x + (Math.sign(a.facing) || 1) * 0.02 * s, Math.max(330, y - 1.0 * s - 26)];
}
function labelAt(key, t) {
  if (key === 'c1' || key === 'c2' || key === 'c3') return [540, 450];
  const cam = camAt(t);
  if (cam.room) { const z = cam.z, hx = RM.Hx - 0.04 * RM.s, hy = RM.floor - 0.78 * RM.s; return [(hx - 560) * z + 560 + cam.x, (hy - 1420) * z + 1420 - 20]; }
  if (key === 'say' || key === 'silent' || key === 'neighbor' || key === 'guest') return headPoint(stateH(t), cam);
  return null;
}

export default {
  style: 'story_town', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 880 }, hookBias: 0.1,
  endRegion: { top: 240, bottom: 1200 }, endBias: 0.25,
  scrim: 0.34, vignette: 0.5, grain: 0.045,
};
