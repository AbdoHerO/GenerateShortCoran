// h5497 «وإن الله أوحى إلي أن تواضعوا حتى لا يفخر أحد على أحد، ولا يبغي أحد على أحد» (Muslim 2865) : STORY EPISODE
// for a SAYING. The film shows one day in a market town in which two men act on the teaching, built only from the hadith's
// words and its HadeethEnc explanation (no named people, no claim of a historical event):
//   «يجب على الناس أن يتواضعوا فيما بينهم، وذلك بخفض الجناح للخلق ولين الجانب، حتى لا يفخر بادعاء العظمة والكبرياء والشرف
//    أحدٌ بنسبه أو ماله أو غير ذلك على أحد، ولا يظلم ولا يعتدي أحدٌ على أحد».
// The narrator line (the sermon, «قام فينا رسول الله ﷺ ذات يوم خطيبا») plays over the town at dawn only: no sermon, no
// pulpit, no gathering and no figure stands for anyone it names. «أوحى إلي» exists only in the verbatim caption, over a
// plain working shot: nothing pictures revelation, nothing stands for Allah.
//   0   cover: the rich merchant (blue robe, gold cloak) carries a sack on his own shoulder beside the porter (patched brown
//       robe, cap), each under his load, through the market lane;
//   1   dawn: the camera comes down over the waking town; the merchant opens his storehouse and lays out his fine cloth;
//   2   morning, by the well at the edge of the market: a pile of sacks; the porter comes with his rope; greetings, hand on
//       the chest; the merchant points to the sacks and to his shop                     (the narrator line)
//   3   the porter ropes a sack and heaves it onto his back                          «وإن الله أوحى إلي»
//   4   the merchant does not stand by: he bends, lifts the second sack onto his own shoulder; the porter turns his head
//                                                                                    «أن تواضعوا»
//   5   they walk side by side through the market (travelling shot) and set the sacks down at the storehouse door;
//   6   noon, in the shade of the awning, on one mat: the merchant sits down beside the porter, pours water into one cup and
//       hands it to him first (close shot on the cup passing from hand to hand); then he drinks after him from the same cup
//                                                                                    «حتى لا يفخر أحد على أحد»
//   7   time-lapse: the porter carries the rest of the sacks while the sun goes down the sky;
//   8   sunset: the last sack is set down; the merchant comes at once with his purse and pours the wage into the porter's
//       palm (close shot), closing his fingers over it; hand on the chest           «ولا يبغي أحد على أحد»
//   9   dusk: the porter walks home and turns to wave; the merchant waves back; lanterns (the hadith page and the source).
// Faceless adult men only (no women, no children). Nothing for Allah, never the Prophet ﷺ, no revelation pictured.
// No text here: every string (captions, page, source) comes from render_data. The walks come from the steps events (D.sfx).
const MH = 360, GY = 300, BASE = 236, PS = 2;
const BACK = { Y: BASE + 14, sc: 0.74 };
const STEP = 0.31;
let K, D, TL, TLX, MSK, MSKX, FZ, FZX, LO, LOX, FZ_KEY = -1;
const WALKS = {}, SPR = [], WINS = [];
let MID = [], FARP = [], CLOUD = [];

// ------------------------------------------------------------------ characters (distinct, consistent looks)
const LOOK = {
  M: { skin: '#c49a74', beard: '#1e1612', robe: '#2d5c7c', robe2: '#c9a04e', cloak: true, wrap: '#f8f3e8', wrapStyle: 'turban', trousers: '#3a3a48' },
  P: { skin: '#b4835c', beard: '#7c6c5c', robe: '#8c6a48', wrap: '#cdb894', wrapStyle: 'cap', trousers: '#5a4632', rolled: true },
};

const PASS_LOOKS = [
  { skin: '#c09272', beard: '#3a2c22', robe: '#a8937a', wrap: '#e8e0d0', wrapStyle: 'turban', trousers: '#5a4a3c' },
  { skin: '#b88a66', beard: '#2c241e', robe: '#7f8b78', wrap: '#ddd6c6', wrapStyle: 'ghutra', trousers: '#4a4a40' },
  { skin: '#c49a78', beard: '#4a3a2e', robe: '#b6a184', robe2: '#6d5a48', cloak: true, wrap: '#efe8da', wrapStyle: 'turban', trousers: '#5a4a3c' },
  { skin: '#b4865f', beard: '#2a2018', robe: '#8a7a90', wrap: '#e4dccb', wrapStyle: 'cap', trousers: '#4c4450' },
  { skin: '#bf9070', beard: '#3c3026', robe: '#9c8062', wrap: '#e9e2d2', wrapStyle: 'ghutra', trousers: '#54463a', bundle: '#6e5a44' },
];
// passers-by in the back lane: x0 at t0, speed px/s, dir (market life in the morning, a quiet lane at noon)
// passers-by in the back lane (story time): market life in the morning; nobody at noon; a few walkers at dusk
const PASSERS = [
  { x0: -2300, t0: 0, v: 90, dir: 1, look: 0 }, { x0: -200, t0: 0, v: 80, dir: 1, look: 1 }, { x0: 300, t0: 0, v: 75, dir: -1, look: 2 },
  { x0: 900, t0: 0, v: 85, dir: -1, look: 3 }, { x0: -1500, t0: 0, v: 70, dir: 1, look: 4 }, { x0: 2100, t0: 0, v: 95, dir: -1, look: 1 },
  { x0: 3300, t0: 0, v: 82, dir: -1, look: 0 }, { x0: -3400, t0: 0, v: 88, dir: 1, look: 3 },
];
const PASS_ON = (t) => (t >= 8.0 && t < 38.2) || (t >= 61.4 && t < 1e9);
const EVENING = [{ x0: 900, t0: 61.4, v: 70, dir: -1, look: 2 }, { x0: -1400, t0: 61.4, v: 64, dir: 1, look: 4 }];
// customers at the merchant's shop during the time-lapse (fast: they come, stop, go)
const CUST = [{ a: 48.6, dir: 1, look: 1 }, { a: 49.9, dir: -1, look: 3 }, { a: 51.1, dir: 1, look: 0 }];

// ------------------------------------------------------------------ the market town (world X; facades stand on BASE)
const FACS = [
  { x0: -2320, w: 420, h: 500, col: '#d6b590', par: 'crenel', seed: 11, wins: [[80, -400, 'tri'], [300, -400, 'tri'], [200, -260, 'arch']], door: { x: 70, w: 96, h: 176, k: 'wood', col: '#7a5236' } },
  { x0: -1900, w: 430, h: 590, col: '#cfa77c', par: 'flat', seed: 12, wins: [[215, -430, 'lattice', 160, 130], [80, -200, 'slit'], [350, -200, 'slit']], door: { x: 260, w: 100, h: 190, k: 'wood', col: '#6d4a30' } },
  { x0: -1470, w: 430, h: 440, col: '#dcc09a', par: 'round', seed: 13, wins: [[110, -300, 'square'], [330, -300, 'square']], door: { x: 175, w: 110, h: 200, k: 'wood', col: '#865c3a' }, niche: [80, -110] },
  { x0: -1040, w: 620, h: 545, col: '#d4b088', par: 'crenel', seed: 14, kind: 'shop', open: [50, 570], openH: 300, wins: [[140, -450, 'arch'], [310, -455, 'lattice', 150, 110], [480, -450, 'arch']] },
  { x0: -420, w: 400, h: 520, col: '#dcc4a0', par: 'flat', seed: 20, plant: true, wins: [[330, -390, 'arch', 0, 0, '#2d5c7c'], [74, -400, 'lattice', 120, 100]], door: { x: 149, w: 112, h: 226, k: 'anim', col: '#2d5c7c' } },
  { x0: -20, w: 390, h: 480, col: '#cfae86', par: 'round', seed: 17, wins: [[90, -330, 'square'], [300, -330, 'arch', 0, 0, '#2f6194']], door: { x: 140, w: 104, h: 206, k: 'wood', col: '#2f6194' } },
  { x0: 370, w: 440, h: 580, col: '#d2b18a', par: 'crenel', seed: 19, wins: [[220, -440, 'lattice', 170, 140], [90, -230, 'slit']], door: { x: 300, w: 96, h: 184, k: 'wood', col: '#6d4a30' } },
  { x0: 810, w: 420, h: 230, col: '#c9a57e', par: 'round', seed: 18, kind: 'wall' },
  { x0: 1230, w: 330, h: 470, col: '#d9bc98', par: 'flat', seed: 16, wins: [[100, -330, 'arch'], [250, -330, 'arch']], door: { x: 60, w: 100, h: 190, k: 'wood', col: '#6d4a30' } },
  { x0: 1560, w: 260, h: 190, col: '#bf9b74', par: 'ruin', seed: 23, kind: 'wall' },
];
const SHOP = FACS[3], HH = FACS[4];
const SHOP_OPEN = [SHOP.x0 + SHOP.open[0], SHOP.x0 + SHOP.open[1]];      // -990 .. -470 : the merchant's cloth shop
const HDOOR = { x: HH.x0 + HH.door.x, w: HH.door.w, h: HH.door.h, col: HH.door.col };
const HD_X = HDOOR.x + HDOOR.w / 2;                                      // -215 : his storehouse door
const LANTERN = { X: HDOOR.x - 30, Y: BASE - HDOOR.h - 10 };
const WELL_X = 1180;
// the sacks: a pile by the well (5) and the stack at the storehouse door; [X, ground Y] of each sack's bottom
const SACK_L = 118;
const PILE = [[720, GY + 10], [830, GY + 10], [940, GY + 10], [775, GY + 10 - 58], [885, GY + 10 - 58]];
const STACK = [[-300, GY - 20], [-195, GY - 20], [-405, GY - 20], [-352, GY - 78], [-247, GY - 78]];
const PILE_GONE = [52.0, 50.4, 48.6, 22.3, 26.7];        // story time at which each pile sack is lifted
const STACK_IN = [35.0, 35.5, 49.5, 51.3, 54.3];         // story time at which each stack sack is set down
const BENCH = { x0: -800, x1: -606, Y: GY - 40 };        // the low bench in front of the shop (fine cloth)
const MAT = { x0: -820, x1: -400, y0: GY - 30, y1: GY + 34 };
const JUG = [-582, GY + 18], CUP0 = [-630, GY + 16], HAND_CUP = [-612, GY - 0.36 * MH];

// ------------------------------------------------------------------ time of day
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
// story time: the cover (t < 5.6) shows a slowed moment of the walk side by side (shot 5)
const storyT = (t) => (t < 5.6 ? 30.3 + 0.5 * t : t);
// time of day on the story clock (smooth inside a part; a jump between parts is hidden by a cut or a dissolve)
const SEG = [
  [15.6, [[5.6, TOD.dawn], [11.0, TOD.dawn], [15.6, TOD.morning]]],
  [38.2, [[15.6, TOD.morning], [38.2, TOD.morning2]]],
  [48.4, [[38.2, TOD.noon], [48.4, TOD.noon]]],
  [52.4, [[48.4, TOD.noon], [50.2, TOD.after], [52.4, TOD.after2]]],
  [61.4, [[52.4, TOD.after2], [55.0, TOD.sunset], [61.4, TOD.sunset]]],
  [1e9, [[61.4, TOD.sunset], [65.5, TOD.dusk], [80, TOD.dusk]]],
];
function tod(st) {
  if (st < 5.6) return TOD.morning2;
  for (const [b, kf] of SEG) if (st < b) return K.palAt(st, kf);
  return TOD.dusk;
}
function lanternAt(st) { return K.sstep(58.6, 60.2, st); }
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
function hDoorAt(st) { return st < 5.6 ? 1 : io(st, 9.95, 10.6); }

// ------------------------------------------------------------------ shots (cuts and dissolves) and their cameras
const look = (X, Y, z, sy, sx = 540, extra = {}) => ({ x: X, y: Y, z, hy: sy, cx: sx, ...extra });
const kk = (t, kf) => K.keys(t, kf, K.ease.inOutSine);
const SHOTS = [
  // 0 cover: side by side under their loads (a slowed moment of shot 6), the camera travels with them
  { a: 0, b: 5.6, cam: (t) => { const st = storyT(t), m = (stateP(st).X + stateM(st).X) / 2; return look(m + 10, GY - 0.5 * MH, K.lerp(1.78, 1.88, io(t, 0, 5.6)), 1400); } },
  // 1 dawn: the camera comes down over the waking town; the merchant walks to his storehouse and opens it
  { a: 5.6, b: 11.0, fade: 0.8, cam: (t) => look(kk(t, [[5.6, -250], [11.0, -330]]), GY, kk(t, [[5.6, 0.74], [11.0, 0.9]]), kk(t, [[5.6, 2120], [8.8, 1820], [11.0, 1690]])) },
  // 2 at his shop: he unrolls his fine cloth on the bench, looks down the lane and goes
  { a: 11.0, b: 15.6, cam: (t) => look(K.lerp(-640, -662, K.prog(t, 11.0, 15.6)), GY - 0.5 * MH, K.lerp(1.74, 1.86, io(t, 11.0, 15.6)), 1330, 540, { quiet: true }) },
  // 3 by the well: the pile of sacks; the porter comes; greetings; the merchant shows the work
  { a: 15.6, b: 21.0, cam: (t) => look(kk(t, [[15.6, 640], [17.8, 800], [21.0, 835]]), GY - 0.45 * MH, kk(t, [[15.6, 1.24], [21.0, 1.36]]), 1380) },
  // 4 the porter ropes a sack and heaves it onto his back
  { a: 21.0, b: 25.0, cam: (t) => look(K.lerp(688, 702, K.prog(t, 21.0, 25.0)), GY - 0.45 * MH, K.lerp(1.95, 2.1, io(t, 21.0, 25.0)), 1300) },
  // 5a the merchant lifts the second sack onto his own shoulder
  { a: 25.0, b: 27.8, cam: (t) => look(K.lerp(992, 978, K.prog(t, 25.0, 27.8)), GY - 0.5 * MH, K.lerp(2.0, 2.14, io(t, 25.0, 27.8)), 1300) },
  // 5b the porter turns to him; they set off
  { a: 27.8, b: 29.6, cam: (t) => look(kk(t, [[27.8, 860], [29.6, 740]]), GY - 0.45 * MH, kk(t, [[27.8, 1.34], [29.6, 1.44]]), 1360) },
  // 6 travelling shot: side by side through the market
  { a: 29.6, b: 34.4, cam: (t) => { const m = (stateP(t).X + stateM(t).X) / 2; return look(m - 30, GY - 0.5 * MH, kk(t, [[29.6, 1.5], [34.4, 1.62]]), 1360); } },
  // 7 at the storehouse door: the sacks set down; a hand on the shoulder
  { a: 34.4, b: 38.2, cam: (t) => look(K.lerp(-138, -152, K.prog(t, 34.4, 38.2)), GY - 0.5 * MH, K.lerp(1.76, 1.92, io(t, 34.4, 38.2)), 1330) },
  // 8 noon, the shade of the awning: one mat, the water poured
  { a: 38.2, b: 42.6, fade: 0.8, cam: (t) => look(K.lerp(-604, -612, K.prog(t, 38.2, 42.6)), GY - 0.3 * MH, K.lerp(2.2, 2.4, io(t, 38.2, 42.6)), 1290) },
  // 9 close: the cup passes from the rich man's hand to the porter's hand
  { a: 42.6, b: 45.4, cam: (t) => look(K.lerp(-608, -614, K.prog(t, 42.6, 45.4)), GY - 0.37 * MH, K.lerp(4.9, 5.2, io(t, 42.6, 45.4)), 1080, 540, { dof: 5 }) },
  // 10 the porter drinks; the merchant drinks after him from the same cup
  { a: 45.4, b: 48.4, cam: (t) => look(K.lerp(-598, -606, K.prog(t, 45.4, 48.4)), GY - 0.32 * MH, K.lerp(2.14, 2.26, io(t, 45.4, 48.4)), 1290) },
  // 11 time-lapse: the rest of the sacks; the sun goes down the sky
  { a: 48.4, b: 52.4, fade: 0.6, cam: (t) => look(K.lerp(275, 255, K.prog(t, 48.4, 52.4)), GY - 0.4 * MH, K.lerp(0.98, 1.0, K.prog(t, 48.4, 52.4)), 1460) },
  // 12 sunset at the door: the last sack; the merchant comes with his purse
  { a: 52.4, b: 55.4, fade: 0.6, cam: (t) => look(kk(t, [[52.4, -110], [55.4, -168]]), GY - 0.5 * MH, kk(t, [[52.4, 1.6], [55.4, 1.86]]), 1320) },
  // 13 close: the wage poured into the porter's palm
  { a: 55.4, b: 57.8, cam: (t) => look(K.lerp(-166, -172, K.prog(t, 55.4, 57.8)), GY - 0.6 * MH, K.lerp(4.6, 4.9, io(t, 55.4, 57.8)), 1100, 540, { dof: 5 }) },
  // 14 thanks; the porter goes home
  { a: 57.8, b: 61.4, cam: (t) => look(kk(t, [[57.8, -170], [59.4, -150], [61.4, -40]]), GY - 0.5 * MH, kk(t, [[57.8, 1.8], [61.4, 1.56]]), 1330) },
  // 15 dusk: the wave; the lane at dusk (the hadith page and the source come over it)
  { a: 61.4, b: 1e9, fade: 1.0, cam: (t) => look(kk(t, [[61.4, 10], [72, 160]]), GY, kk(t, [[61.4, 1.16], [72, 0.86]]), kk(t, [[61.4, 1680], [72, 1735]])) },
];
function shotAt(t) { for (let i = SHOTS.length - 1; i >= 0; i--) if (t >= SHOTS[i].a) return i; return 0; }
function camAt(t) { const c = SHOTS[shotAt(t)].cam(t); c.hz = c.hy + (-40 - c.y) * c.z; return c; }

// ------------------------------------------------------------------ setup: walks, painted facades, the town
function setup(k, d) {
  K = k; D = d;
  for (const e of D.sfx || []) {
    if (e.type !== 'steps' || !e.who || e.who === 'sfx') continue;
    (WALKS[e.who] = WALKS[e.who] || []).push({ a: e.start, b: e.end, x0: e.x0, dir: e.dir, V: (STEP * MH) / e.period, at: e.at ?? e.start });
  }
  for (const w of Object.values(WALKS)) w.sort((p, q) => p.at - q.at);
  [TL, TLX] = K.mk(K.W, K.H); [MSK, MSKX] = K.mk(K.W, K.H); [FZ, FZX] = K.mk(K.W, K.H); [LO, LOX] = K.mk(K.W / 2, K.H / 2);
  for (const f of FACS) SPR.push(paintFacade(f));
  // the merchant's house keeps its windows lit at dusk
  for (const w of WINS) if (w.X > HH.x0 && w.X < HH.x0 + HH.w) { w.lit = true; w.k = 0.1; }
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
}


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

// ------------------------------------------------------------------ actors (all on the story clock)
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
const SHOULDER = [0.05, -0.88], CARRY = [SHOULDER, [0.085, -0.86]];
const ROPE = [[0.07, -0.69], [0.1, -0.71]];          // the porter holds the rope over his chest
const LAP = [[0.15, -0.17], [0.18, -0.16]];          // sitting: hands on the knees
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
function turn(t, a, from, to, d = 0.3) {
  if (t <= a) return from; if (t >= a + d) return to;
  const u = (t - a) / d, f = K.lerp(from, to, (1 - Math.cos(Math.PI * u)) / 2);
  return Math.sign(f || to) * Math.max(0.14, Math.abs(f));
}
function toLocal(a, X, Y) { const s = MH * (a.sc || 1), f = Math.sign(a.facing) || 1; return [((X - a.X) / s) * f, (Y - a.Y) / s]; }
const breathe = (t, ph = 0) => 0.004 * Math.sin(t * 1.9 + ph);
const PAY = [-170, GY - 0.6 * MH];                   // where the wage changes hands (porter at -90, merchant at -250)

// the porter (patched brown robe, cap, greying beard, a coil of rope)
function stateP(t) {
  const a = { who: 'P', X: 610, Y: GY, sc: 1, facing: 1, look: LOOK.P, on: false, rope: 'coil', sack: null };
  if (t < 15.6) return a;
  a.on = true;
  let lean = 0.02, head = breathe(t, 2), hands = [REST[0], REST[1].slice()];
  if (t < 30.1) {
    // he comes with his rope; greets; is shown the work; ropes a sack and heaves it onto his back; waits for the merchant
    const ws = walkState('P', t); a.X = ws.X;
    if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.04 }) };
    a.X = 610;
    const chest = pulse(t, 18.0, 18.4, 18.9, 19.3), nod = pulse(t, 20.6, 20.8, 20.95, 21.15);
    hands[1] = mixP(REST[1], CHEST, chest); head += 0.1 * chest + 0.12 * nod; lean += 0.03 * chest;
    const grip = io(t, 21.3, 22.1), lift = io(t, 22.3, 23.1);
    if (t >= 21.3) {
      const g = toLocal(a, PILE[3][0] - 40, PILE[3][1] - 40);
      let hf = mixP(REST[0], [g[0] - 0.03, g[1] + 0.02], grip), hn = mixP(REST[1], [g[0] + 0.05, g[1]], grip);
      hf = mixP(hf, ROPE[0], lift); hn = mixP(hn, ROPE[1], lift);
      hands = [hf, hn];
      lean = 0.02 + 0.6 * grip * (1 - lift) + 0.17 * lift; head += 0.16 * grip * (1 - lift) + 0.05 * lift;
      if (t >= 21.75) a.rope = 'tied';
      if (t >= 22.3) a.sack = lift < 1 ? { u: lift, from: PILE[3] } : 'back';
      // the rope pulled tight once, then he waits under the load (watching the merchant lift the other sack)
      const tug = pulse(t, 24.0, 24.2, 24.35, 24.6) + pulse(t, 29.1, 29.3, 29.45, 29.7);
      hands = hands.map((h) => [h[0], h[1] + 0.03 * tug]);
      head += -0.09 * pulse(t, 26.95, 27.35, 28.0, 28.4);           // he raises his head: the merchant carries too
      a.facing = turn(t, 28.4, 1, -1, 0.35);
    }
  } else if (t < 38.2) {
    // side by side to the storehouse; at the door he lets the sack slide down; the merchant's hand on his shoulder
    const ws = walkState('P', t, 30.1); a.X = ws.X; a.facing = -1; a.rope = 'tied'; a.sack = 'back';
    if (ws.walking) {
      const p = K.walkPose(ws.walking.dist, { lean: 0.17, stride: 0.5 }); p.hands = ROPE.map((h) => h.slice()); p.headTilt += 0.05;
      return { ...a, pose: p };
    }
    const bend = io(t, 35.0, 35.45), up = io(t, 35.6, 36.05), slide = io(t, 35.2, 35.5);
    lean = 0.17 + 0.32 * bend * (1 - up) - 0.15 * up; head += 0.05 + 0.1 * bend * (1 - up) - 0.05 * up;
    const dn = toLocal(a, STACK[1][0] + 30, STACK[1][1] - 50);
    hands = [mixP(ROPE[0], [dn[0] - 0.04, dn[1]], bend * (1 - up)), mixP(ROPE[1], [dn[0] + 0.03, dn[1]], bend * (1 - up))];
    if (up > 0) hands = hands.map((h, i) => mixP(h, REST[i], up));
    if (t >= 35.2) a.sack = slide < 1 ? { u: 1 - slide, to: STACK[1] } : null;
    if (t >= 35.7) a.rope = 'coil';
    const chest = pulse(t, 37.0, 37.4, 37.8, 38.15);
    hands[1] = mixP(hands[1], CHEST, chest); head += 0.1 * chest + 0.04 * pulse(t, 36.6, 36.9, 37.0, 37.3);
  } else if (t < 48.4) {
    // noon: sitting on the mat in the shade; he takes the cup, drinks, gives it back
    a.X = -700; a.facing = 1; a.sit = true;
    hands = [LAP[0], LAP[1].slice()]; lean = 0.06; head = breathe(t, 2) + 0.06;
    const H = toLocal(a, HAND_CUP[0] - 9, HAND_CUP[1]);
    const reach = io(t, 42.1, 42.5) * (1 - io(t, 43.9, 44.5)), bring = io(t, 43.9, 44.5), drink = pulse(t, 45.5, 45.9, 46.3, 46.6);
    const back = io(t, 46.6, 47.0) * (1 - io(t, 47.1, 47.5));
    let hn = mixP(LAP[1], H, reach);
    hn = mixP(hn, [0.15, -0.36], bring * (1 - io(t, 47.1, 47.5)));
    hn = mixP(hn, [0.085, -0.5], drink);
    hn = mixP(hn, [H[0] - 0.01, H[1]], back);
    const chest = pulse(t, 47.6, 47.95, 48.1, 48.4);
    hn = mixP(hn, [0.06, -0.38], chest);
    hands[1] = hn; lean += 0.1 * reach + 0.06 * back - 0.03 * drink; head += -0.12 * drink + 0.08 * chest + 0.04 * reach;
    a.cup = t >= 43.2 && t < 46.95;
    a.pose = K.sitPose({ lean, hands, headTilt: head });
    return a;
  } else if (t < 52.4) {
    // time-lapse: back and forth between the pile and the storehouse, fast
    return porterLapse(a, t);
  } else {
    // sunset: the last sack; the wage; thanks; he goes home, turns and waves
    const ws = walkState('P', t, 52.4); a.X = ws.X; a.facing = ws.dir;
    if (t < 53.8) { a.rope = 'tied'; a.sack = 'back'; }
    if (ws.walking) {
      const loaded = t < 53.8, p = K.walkPose(ws.walking.dist, { lean: loaded ? 0.17 : 0.05, stride: loaded ? 0.5 : 0.62 });
      if (loaded) p.hands = ROPE.map((h) => h.slice());
      else if (t > 59) p.hands[1] = [0.07, -0.64];     // the wage held to his chest as he walks
      return { ...a, pose: p };
    }
    if (t < 59.3) a.facing = -1;
    if (t >= 59.3 && t < 62.6) a.facing = t < 60.8 ? 1 : turn(t, 60.8, 1, -1, 0.35);
    if (t >= 62.2) a.facing = turn(t, 62.25, -1, 1, 0.3);
    if (t < 55) {
      const bend = io(t, 53.8, 54.15), up = io(t, 54.35, 54.7);
      lean = 0.17 + 0.2 * bend * (1 - up) - 0.15 * up;
      hands = [mixP(ROPE[0], REST[0], up), mixP(ROPE[1], REST[1], up)];
      if (t >= 53.8 && t < 54.3) { a.rope = 'tied'; a.sack = { u: 1 - io(t, 53.95, 54.3), to: STACK[4], arc: 1 }; }
      if (t >= 54.3) a.rope = 'coil';
    }
    // his open hand held out; the coins; the merchant's hand closes his fingers over them; to his chest
    const mid = PAY;
    const H = toLocal(a, mid[0] + 8, mid[1] + 6);
    const hold = io(t, 54.8, 55.2) * (1 - io(t, 57.9, 58.4)), chest = io(t, 57.9, 58.4) * (1 - io(t, 59.2, 59.4));
    hands[1] = mixP(mixP(hands[1], H, hold), [0.07, -0.64], chest);
    lean += 0.05 * hold + 0.04 * chest; head += 0.06 * hold + 0.1 * pulse(t, 58.2, 58.5, 58.7, 59.0);
    // the wave from down the lane
    const wave = pulse(t, 61.2, 61.5, 62.0, 62.3);
    hands[1] = mixP(hands[1], [0.13, -1.0 + 0.03 * Math.sin(t * 13)], wave); head += -0.05 * wave;
    a.coins = t >= 56.0;
  }
  a.pose = K.standPose({ lean, hands, headTilt: head });
  return a;
}
// the time-lapse: [t0, t1, X0, X1, loaded]; he lifts at the pile, drops at the door
const LAPSE = [[48.4, 48.6, 610, 610, 0], [48.6, 49.3, 610, -90, 1], [49.3, 49.5, -90, -90, 1], [49.5, 50.2, -90, 610, 0], [50.2, 50.4, 610, 610, 0],
  [50.4, 51.1, 610, -90, 1], [51.1, 51.3, -90, -90, 1], [51.3, 52.0, -90, 610, 0], [52.0, 52.4, 610, 610, 1]];
function porterLapse(a, t) {
  let seg = LAPSE[LAPSE.length - 1];
  for (const s of LAPSE) if (t >= s[0] && t < s[1]) { seg = s; break; }
  const [t0, t1, X0, X1, loaded] = seg, u = K.prog(t, t0, t1);
  a.X = K.lerp(X0, X1, u); a.facing = X1 < X0 ? -1 : X1 > X0 ? 1 : (X0 > 0 ? 1 : -1);
  a.rope = loaded ? 'tied' : 'coil'; a.sack = loaded ? 'back' : null; a.blur = X0 !== X1;
  if (X0 !== X1) {
    const d = Math.abs(a.X - X0) / MH, p = K.walkPose(d, { lean: loaded ? 0.17 : 0.06, stride: loaded ? 0.5 : 0.62 });
    if (loaded) p.hands = ROPE.map((h) => h.slice());
    a.pose = p; return a;
  }
  const bend = Math.sin(Math.PI * u);
  a.pose = K.standPose({ lean: (loaded ? 0.17 : 0.06) + 0.35 * bend, hands: loaded ? ROPE : [[0.2, -0.3], [0.24, -0.3]], headTilt: 0.1 * bend });
  return a;
}

// the merchant (blue robe, gold cloak, white turban, black beard)
function stateM(t) {
  const a = { who: 'M', X: -1100, Y: GY, sc: 1, facing: 1, look: LOOK.M, on: true, sack: null };
  let lean = 0.01, head = breathe(t), hands = [REST[0], REST[1].slice()];
  if (t < 11.0) {
    // dawn: he walks to his storehouse and opens it
    const ws = walkState('M', t); a.X = ws.X; a.facing = 1;
    if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.04 }) };
    const push = pulse(t, 9.85, 10.2, 10.5, 10.85), dr = toLocal(a, HDOOR.x + 20, BASE - 110);
    hands[1] = mixP(REST[1], [Math.min(0.3, dr[0]), -0.62], push); lean += 0.05 * push;
  } else if (t < 15.6) {
    // at his shop: he unrolls a bolt of fine cloth on the bench and smooths it; he looks down the lane and goes
    const ws = walkState('M', t, 14.0); a.X = -560; a.facing = -1;
    if (ws && ws.walking) { a.X = ws.X; a.facing = 1; return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.04 }) }; }
    if (ws && !ws.before) { a.X = ws.X; a.facing = 1; }
    const u = io(t, 11.4, 13.2), roll = clothRollX(t), r = toLocal(a, roll, BENCH.Y - 0.22 * MH);
    const work = io(t, 11.3, 11.6) * (1 - io(t, 13.7, 14.0));
    const smooth = pulse(t, 13.2, 13.35, 13.6, 13.75) * Math.sin((t - 13.2) * 14);
    hands = [mixP(REST[0], [r[0] - 0.05, r[1] + 0.01], work), mixP(REST[1], [r[0] + 0.02 + 0.03 * smooth, r[1]], work)];
    lean += 0.22 * work; head += 0.12 * work;
    if (t >= 13.9) { a.facing = turn(t, 13.95, -1, 1, 0.35); head += -0.04 * io(t, 14.0, 14.3); }
    void u;
  } else if (t < 30.62) {
    // by the pile: his hand on the top sack; greets; points to the sacks, then to his shop; lifts a sack himself
    a.X = 1050; a.facing = -1;
    const ws = walkState('M', t, 27.8);
    if (ws && ws.walking) { a.X = ws.X; a.Y = GY + 30 * io(t, 27.8, 29.0); const p = K.walkPose(ws.walking.dist, { lean: 0.05 }); p.hands = CARRY.map((h) => h.slice()); return { ...a, pose: p, sack: 'shoulder' }; }
    const touch = pulse(t, 15.8, 16.2, 16.9, 17.3), tp = toLocal(a, PILE[4][0] + 20, PILE[4][1] - 0.62 * SACK_L);
    const chest = pulse(t, 18.25, 18.65, 19.0, 19.35);
    const ptS = pulse(t, 19.45, 19.8, 20.0, 20.3), ps = toLocal(a, PILE[1][0], PILE[1][1] - 60);
    const ptT = pulse(t, 20.25, 20.6, 20.95, 21.3);
    let hn = mixP(REST[1], [Math.min(0.32, tp[0]), tp[1]], touch);
    hn = mixP(hn, CHEST, chest);
    hn = mixP(hn, [Math.min(0.33, ps[0]), Math.max(-0.75, ps[1])], ptS);
    hn = mixP(hn, [0.32, -0.74], ptT);
    hands[1] = hn; lean += 0.12 * touch + 0.04 * chest + 0.05 * ptS; head += 0.08 * touch + 0.1 * chest + 0.08 * ptS - 0.03 * ptT;
    head += 0.07 * pulse(t, 21.4, 21.8, 24.6, 25.0);                       // he watches the porter take his load
    const grip = io(t, 25.8, 26.6), lift = io(t, 26.7, 27.5);
    if (t >= 25.6) {
      const g = toLocal(a, PILE[4][0], PILE[4][1] - 40);
      let hf = mixP(REST[0], [g[0] - 0.05, g[1] + 0.02], grip), hn2 = mixP(REST[1], [g[0] + 0.04, g[1]], grip);
      hf = mixP(hf, CARRY[0], lift); hn2 = mixP(hn2, CARRY[1], lift);
      hands = [hf, hn2];
      lean = 0.01 + 0.62 * grip * (1 - lift) + 0.03 * lift; head = breathe(t) + 0.18 * grip * (1 - lift) + 0.08 * pulse(t, 27.5, 27.65, 27.7, 27.8);
      if (t >= 26.7) a.sack = lift < 1 ? { u: lift, from: PILE[4] } : 'shoulder';
    }
    head += -0.05 * pulse(t, 25.1, 25.35, 25.6, 25.8);
  } else if (t < 38.2) {
    // side by side; at the door he sets his sack down; turns to the porter, his hand on his shoulder
    const ws = walkState('M', t, 30.62); a.X = ws.X; a.Y = GY + 30; a.facing = -1; a.sack = 'shoulder';
    if (ws.walking) { const p = K.walkPose(ws.walking.dist, { lean: 0.05 }); p.hands = CARRY.map((h) => h.slice()); return { ...a, pose: p }; }
    const bend = io(t, 34.55, 34.95) * (1 - io(t, 35.05, 35.45)), drop = io(t, 34.7, 35.0);
    const dn = toLocal(a, STACK[0][0] + 20, STACK[0][1] - 50);
    hands = [mixP(CARRY[0], [dn[0] - 0.04, dn[1]], io(t, 34.55, 34.95)), mixP(CARRY[1], [dn[0] + 0.04, dn[1]], io(t, 34.55, 34.95))];
    const rel = io(t, 35.05, 35.45); hands = hands.map((h, i) => mixP(h, REST[i], rel));
    lean = 0.03 + 0.45 * bend; head += 0.12 * bend;
    if (t >= 34.7) a.sack = drop < 1 ? { u: 1 - drop, to: STACK[0] } : null;
    if (t >= 35.9) a.facing = turn(t, 35.95, -1, 1, 0.35);
    // a step towards the porter, then his hand on his shoulder
    if (t >= 36.0) { a.X = K.lerp(-250, -196, io(t, 36.0, 36.45)); if (t < 36.45) { const p = K.walkPose((a.X + 250) / MH, { lean: 0.03 }); return { ...a, pose: p }; } }
    const sh = toLocal(a, -90 + 4, GY - 0.8 * MH);
    const pat = pulse(t, 36.5, 36.9, 37.55, 37.95);
    hands[1] = mixP(hands[1], sh, pat * (t >= 36.3 ? 1 : 0)); lean += 0.04 * pat; head += 0.05 * pat;
  } else if (t < 48.4) {
    // noon: sitting beside the porter on the same mat; he pours water into one cup and hands it to him first;
    // then he drinks after him from the same cup
    a.X = -520; a.facing = -1; a.sit = true;
    hands = [LAP[0], LAP[1].slice()]; lean = 0.04; head = breathe(t) + 0.05;
    const J = toLocal(a, JUG[0], JUG[1] - 0.12 * MH), C = toLocal(a, CUP0[0], CUP0[1] - 0.05 * MH), H = toLocal(a, HAND_CUP[0] + 9, HAND_CUP[1]);
    const jr = io(t, 39.0, 39.4), jl = io(t, 39.4, 39.8), pour = pulse(t, 39.9, 40.1, 40.9, 41.1), jd = io(t, 41.1, 41.4);
    const cr = io(t, 41.45, 41.75), off = io(t, 41.8, 42.3), rel = io(t, 43.4, 43.9);
    const rb = io(t, 46.5, 46.9), drink = pulse(t, 47.15, 47.5, 47.95, 48.3);
    let hn = LAP[1];
    hn = mixP(hn, J, jr * (1 - jd)); hn = mixP(hn, [0.24, -0.44], jl * (1 - jd)); hn = mixP(hn, J, jd * (1 - cr));
    hn = mixP(hn, C, cr * (1 - off)); hn = mixP(hn, H, off * (1 - rel)); hn = mixP(hn, LAP[1], rel * (1 - rb));
    hn = mixP(hn, H, rb * (1 - io(t, 47.0, 47.15))); hn = mixP(hn, [0.15, -0.36], io(t, 47.0, 47.15) * (1 - drink)); hn = mixP(hn, [0.085, -0.5], drink);
    if (t >= 48.3) hn = mixP([0.15, -0.36], LAP[1], io(t, 48.3, 48.4));
    hands[1] = hn;
    lean += 0.16 * jr * (1 - jl) + 0.06 * jl * (1 - jd) + 0.14 * cr * (1 - off) + 0.08 * off * (1 - rel) + 0.08 * rb * (1 - drink) - 0.03 * drink;
    head += 0.1 * pour + 0.06 * off * (1 - rel) - 0.12 * drink;
    a.jug = t >= 39.4 && t < 41.4 ? { tilt: pour } : null;
    a.cup = (t >= 41.6 && t < 43.2) || t >= 46.95;
    a.pose = K.sitPose({ lean, hands, headTilt: head });
    return a;
  } else if (t < 52.4) {
    // time-lapse: at his shop, quick customers
    a.X = -640; a.facing = 1;
    const g = Math.max(...CUST.map((c) => pulse(t, c.a + 0.15, c.a + 0.3, c.a + 0.6, c.a + 0.75)));
    hands[1] = mixP(REST[1], [0.26, -0.6], g); lean += 0.05 * g; head += 0.06 * g;
  } else {
    // sunset: he comes at once with his purse; pours the wage into the porter's palm and closes his fingers over it
    const ws = walkState('M', t, 52.6); a.X = ws ? ws.X : -640; a.facing = ws ? ws.dir : 1;
    a.purse = t < 57.4;
    if (ws && ws.walking) { const p = K.walkPose(ws.walking.dist, { lean: 0.04 }); if (a.purse) p.hands[1] = [0.12, -0.55]; return { ...a, pose: p }; }
    if (t < 62.6) a.facing = 1;
    if (t >= 63.9) a.facing = turn(t, 64.0, -1, 1, 0.35);
    const mid = PAY;
    const up = io(t, 54.55, 55.0) * (1 - io(t, 57.2, 57.6)), tip = pulse(t, 55.6, 55.8, 56.2, 56.4);
    const pp = toLocal(a, mid[0] - 6, mid[1] - 0.09 * MH);
    let hn = mixP([0.08, -0.52], pp, up);
    hands[1] = hn;
    const cover = io(t, 56.5, 56.9) * (1 - io(t, 57.2, 57.6)), cp = toLocal(a, mid[0] + 14, mid[1] - 0.005 * MH);
    hands[0] = mixP(REST[0], cp, cover);
    const chest = pulse(t, 58.2, 58.6, 59.2, 59.6), wave = pulse(t, 61.4, 61.7, 62.3, 62.6);
    hands[1] = mixP(hands[1], CHEST, chest);
    hands[1] = mixP(hands[1], [0.13, -1.0 + 0.03 * Math.sin(t * 12)], wave);
    lean += 0.05 * up + 0.06 * cover + 0.03 * chest; head += 0.08 * up + 0.08 * tip + 0.08 * chest - 0.04 * wave;
    a.tip = tip;
  }
  a.pose = K.standPose({ lean, hands, headTilt: head });
  return a;
}
function clothRollX(t) { return K.lerp(BENCH.x1 - 10, BENCH.x0 + 30, io(t, 11.4, 13.2)); }
function passerState(p, t) {
  const sc = BACK.sc, X = p.x0 + p.dir * p.v * (t - p.t0);
  return { X, Y: BACK.Y, sc, facing: p.dir, look: PASS_LOOKS[p.look], pose: K.walkPose((p.v * Math.max(0, t - p.t0)) / (MH * sc), { lean: 0.04 }), passer: true };
}
// the quick customers of the time-lapse: they come along the back lane, stop at the shop, go on
function custState(c, t) {
  const sc = BACK.sc, X0 = -640, v = 1500, Xs = X0 - c.dir * 1400;
  let X, walk = null;
  if (t < c.a) { X = Xs + c.dir * v * (t - (c.a - 1400 / v)); walk = (v * (t - (c.a - 1400 / v))) / (MH * sc); }
  else if (t < c.a + 0.9) X = X0;
  else { X = X0 + c.dir * v * (t - c.a - 0.9); walk = (v * (t - c.a - 0.9)) / (MH * sc); }
  const pose = walk != null ? K.walkPose(walk, { lean: 0.04 }) : K.standPose({ hands: [[-0.02, -0.5], [0.24, -0.6]] });
  return { X, Y: BACK.Y + 6, sc, facing: walk != null ? c.dir : 1, look: PASS_LOOKS[c.look], pose, passer: true, blur: walk != null };
}

// ------------------------------------------------------------------ the lane: ground, doors, shop, lantern, well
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
    x.fillStyle = k % 2 ? '#efe4cc' : '#2d5c7c';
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
function well(x, cam, t) {
  const [wx, wy, z] = S(cam, WELL_X, BASE + 40); if (wx < -200 || wx > K.W + 200) return;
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

// ------------------------------------------------------------------ drawing the actors and what they carry
function lightOf(P, a) {
  return { dir: P.dir, rim: P.rim, rimA: P.rimA, key: '#fff1da', keyA: 0.14, amb: '#2a1c14', ambA: (a.passer ? 0.1 : 0) + 0.25 * P.night + (a.sit ? 0.1 : 0), tex: 0.12 };
}
function handPt(a, i) { const { sx, sy, s } = a.screen, h = a.pose._hands[i]; return [sx + a.facing * h[0] * s, sy + h[1] * s]; }
// a local body point (hip-relative rig coordinates, with the lean) -> screen; works for standing and sitting poses
function bodyPt(a, lx, ly) {
  const { sx, sy, s } = a.screen, f = a.facing, P = a.pose, lean = P.lean || 0, hip = P.hip || [0, -0.5];
  const ox = lx + hip[0], oy = ly + hip[1] + 0.5, c = Math.cos(lean), sn = Math.sin(lean), dx = ox - hip[0], dy = oy - hip[1];
  return [sx + f * (hip[0] + dx * c - dy * sn) * s, sy + (hip[1] + dx * sn + dy * c) * s];
}
function drawActor(ctx, cam, a, P) {
  const [sx, sy, z] = S(cam, a.X, a.Y), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  if (sx < -s * 1.3 || sx > K.W + s * 1.3 || sy - s > K.H + 50 || sy < -50 || al <= 0.01) return;
  if (!a.sit) castShadow(ctx, sx, sy, s, P, a);
  a.screen = { sx, sy, s, z };
  // a sack carried on the back (porter) or on the far shoulder (merchant) is drawn behind the body and the head
  const f0 = Math.sign(a.facing) || 1;
  const back = () => { const c = bodyPt(a, -0.16, -0.7); return { x: c[0], y: c[1], len: 0.34 * s, rot: f0 * (Math.PI / 2 - 0.3 + (a.pose.lean || 0)) }; };
  const shoulder = () => { const c = bodyPt(a, -0.12, -0.95); return { x: c[0], y: c[1], len: 0.34 * s, rot: f0 * (0.5 + 0.6 * (a.pose.lean || 0)) }; };
  if (!a.passer && a.sack) sackCarry(ctx, cam, a, a.who === 'P' ? back : shoulder, P);
  K.figure(ctx, sx, sy, s, a.facing, a.pose, a.look, lightOf(P, a), { shadowA: 0.42 * al, alpha: al });
  if (a.passer) return;
  if (a.who === 'P') {
    patches(ctx, a, P);
    if (a.rope === 'tied' && a.sack) ropeTied(ctx, a, P);
    if (a.cup) { const h = handPt(a, 1); cupAt(ctx, h[0] + 0.004 * s, h[1] + 0.012 * s, s / MH / 1.0, st0(), true); }
    if (a.coins) coinsInHand(ctx, a);
  } else if (a.who === 'M') {
    if (a.jug) { const h = handPt(a, 1); jugAt(ctx, h[0], h[1] + 0.03 * s, s / MH, Math.sign(a.facing) * 0.95 * a.jug.tilt, Math.sign(a.facing)); }
    if (a.cup) { const h = handPt(a, 1); cupAt(ctx, h[0] - 0.004 * s, h[1] + 0.012 * s, s / MH, st0(), true); }
    if (a.purse) { const h = handPt(a, 1); purseAt(ctx, h[0], h[1], 0.62 * s / MH, Math.sign(a.facing), a.tip || 0); }
  }
}
let CUR_ST = 0;
const st0 = () => CUR_ST;
// a sack being carried (getCarry() -> its pose on the body), lifted from the ground or set down onto the stack
function sackCarry(ctx, cam, a, getCarry, P) {
  if (!a.sack) return;
  const z = cam.z, cr = getCarry();
  if (a.sack === 'back' || a.sack === 'shoulder') { sackDraw(ctx, cr.x, cr.y, cr.len, cr.rot, P); return; }
  const slot = a.sack.from || a.sack.to, u = K.ease.inOutSine(a.sack.u);
  const [gx, gy] = S(cam, slot[0], slot[1] - 0.29 * SACK_L), arc = a.sack.arc ? Math.sin(Math.PI * u) * 60 * z : 0;
  sackDraw(ctx, K.lerp(gx, cr.x, u), K.lerp(gy, cr.y, u) - arc, K.lerp(SACK_L * z, cr.len, u), K.lerp(0, cr.rot, u), P);
}
// a burlap grain sack lying on its side: (x, y) centre, len = its length in px, rot radians
function sackDraw(ctx, x, y, len, rot, P) {
  const th = len * 0.6, nt = P ? P.night || 0 : 0, base = K.mix('#b89a72', '#5a5462', 0.55 * nt);
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  const g = ctx.createLinearGradient(0, -th / 2, 0, th / 2);
  g.addColorStop(0, K.shade(base, 0.14)); g.addColorStop(0.5, base); g.addColorStop(1, K.shade(base, -0.3));
  // a full, lumpy body; the gathered neck tied with cord at one end
  ctx.fillStyle = g; ctx.beginPath();
  ctx.moveTo(-len * 0.44, -th * 0.1);
  ctx.bezierCurveTo(-len * 0.5, -th * 0.55, -len * 0.12, -th * 0.62, len * 0.12, -th * 0.5);
  ctx.bezierCurveTo(len * 0.3, -th * 0.44, len * 0.4, -th * 0.3, len * 0.42, -th * 0.12);
  ctx.lineTo(len * 0.42, th * 0.12);
  ctx.bezierCurveTo(len * 0.4, th * 0.42, len * 0.2, th * 0.56, -len * 0.06, th * 0.52);
  ctx.bezierCurveTo(-len * 0.38, th * 0.5, -len * 0.5, th * 0.32, -len * 0.44, -th * 0.1);
  ctx.closePath(); ctx.fill();
  const nk = K.shade(base, -0.08);
  // the gathered end: a short frayed tuft tied with cord (not a neck)
  ctx.fillStyle = nk; ctx.beginPath(); ctx.moveTo(len * 0.41, -th * 0.2); ctx.quadraticCurveTo(len * 0.46, -th * 0.06, len * 0.5, -th * 0.16);
  ctx.lineTo(len * 0.53, -th * 0.1); ctx.lineTo(len * 0.5, -th * 0.02); ctx.lineTo(len * 0.54, th * 0.05); ctx.lineTo(len * 0.5, th * 0.12);
  ctx.quadraticCurveTo(len * 0.46, th * 0.08, len * 0.41, th * 0.2); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.mix('#6a4424', '#2a2430', 0.5 * nt); ctx.lineWidth = Math.max(1.2, len * 0.026); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(len * 0.455, -th * 0.12); ctx.lineTo(len * 0.455, th * 0.12); ctx.stroke();
  // folds and the stamp
  ctx.strokeStyle = K.rgba('#4a3420', 0.3); ctx.lineWidth = Math.max(1, len * 0.014);
  ctx.beginPath(); ctx.moveTo(len * 0.3, -th * 0.36); ctx.quadraticCurveTo(len * 0.2, -th * 0.1, len * 0.28, th * 0.3); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-len * 0.3, -th * 0.3); ctx.quadraticCurveTo(-len * 0.38, 0, -len * 0.3, th * 0.32); ctx.stroke();
  ctx.fillStyle = K.rgba('#7a3a22', 0.35); ctx.beginPath(); ctx.ellipse(-len * 0.04, -th * 0.02, len * 0.09, th * 0.14, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.rgba('#ffffff', 0.08); ctx.beginPath(); ctx.ellipse(-len * 0.1, -th * 0.3, len * 0.22, th * 0.08, -0.05, 0, K.TAU); ctx.fill();
  ctx.restore();
}
// the porter's robe: two sewn patches (they move with the body)
function patches(ctx, a, P) {
  const s = a.screen.s, nt = P.night || 0;
  for (const [lx, ly, w, h, c] of [[-0.035, -0.64, 0.05, 0.06, '#a07e58'], [0.03, -0.3, 0.06, 0.05, '#76583c']]) {
    const [px, py] = bodyPt(a, lx, ly);
    ctx.save(); ctx.translate(px, py); ctx.rotate((a.pose.lean || 0) * Math.sign(a.facing));
    ctx.fillStyle = K.mix(c, '#3a3440', 0.5 * nt); ctx.fillRect(-w * s / 2, -h * s / 2, w * s, h * s);
    ctx.strokeStyle = K.rgba('#3a2818', 0.5); ctx.lineWidth = Math.max(1, s * 0.003); ctx.setLineDash([s * 0.006, s * 0.005]);
    ctx.strokeRect(-w * s / 2 + s * 0.004, -h * s / 2 + s * 0.004, w * s - s * 0.008, h * s - s * 0.008); ctx.setLineDash([]);
    ctx.restore();
  }
}
const ROPE_C = '#b89a64';
function ropeCoil(ctx, a, P) {
  // the coiled rope hangs from his near shoulder at his back (not drawn while he sits)
  if (a.sit) return;
  const s = a.screen.s, [cx, cy] = bodyPt(a, -0.085, -0.66), f = Math.sign(a.facing), lean = (a.pose.lean || 0) * f, nt = 0.5 * (P.night || 0);
  ctx.save();
  for (const [lw, col] of [[0.016, K.mix('#5a4426', '#1a1820', nt)], [0.009, K.mix(ROPE_C, '#4a4450', nt)]]) {
    ctx.strokeStyle = col; ctx.lineWidth = Math.max(1.5, s * lw);
    for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.ellipse(cx - f * k * 0.005 * s, cy + k * 0.006 * s, 0.028 * s, 0.075 * s, lean - f * 0.18, 0, K.TAU); ctx.stroke(); }
  }
  ctx.restore();
}
function ropeTied(ctx, a, P) {
  const s = a.screen.s, sh = bodyPt(a, 0.0, -0.8), top = bodyPt(a, -0.12, -0.86), low = bodyPt(a, -0.13, -0.5);
  const h0 = handPt(a, 0), h1 = handPt(a, 1);
  ctx.save(); ctx.strokeStyle = K.mix('#8a7048', '#3a3440', 0.5 * (P.night || 0)); ctx.lineWidth = Math.max(1.5, s * 0.012); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(h1[0], h1[1]); ctx.quadraticCurveTo(sh[0], sh[1] - 0.02 * s, top[0], top[1]); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(h0[0], h0[1]); ctx.quadraticCurveTo(low[0] + 0.05 * s * Math.sign(a.facing), low[1] - 0.12 * s, low[0], low[1]); ctx.stroke();
  ctx.restore();
}
// the jug (handle away from the spout), the cup, the purse, the coins
function jugAt(ctx, x, y, sc, tilt = 0, f = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt); ctx.scale(sc * f, sc);
  ctx.fillStyle = '#a65a34'; ctx.beginPath(); ctx.ellipse(0, 6, 22, 26, 0, 0, K.TAU); ctx.fill(); ctx.fillRect(-9, -30, 18, 18);
  ctx.beginPath(); ctx.moveTo(9, -26); ctx.lineTo(27, -34); ctx.lineTo(9, -18); ctx.fill();
  ctx.strokeStyle = '#7a3e22'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(-20, -6, 12, Math.PI - 1.4, Math.PI + 1.2); ctx.stroke();
  ctx.fillStyle = K.rgba('#ffffff', 0.15); ctx.beginPath(); ctx.ellipse(8, 4, 6, 14, 0, 0, K.TAU); ctx.fill();
  ctx.restore();
}
function cupAt(ctx, x, y, sc, st, held) {
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  ctx.fillStyle = '#d8c8a8'; ctx.beginPath(); ctx.moveTo(-13, -20); ctx.lineTo(13, -20); ctx.lineTo(9, 0); ctx.lineTo(-9, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.rgba('#000000', 0.12); ctx.fillRect(-11, -9, 21, 3);
  const full = st >= 40.4 && !(st >= 46.4 && st < 46.95) && !(st >= 47.9);
  ctx.fillStyle = full ? '#7fb0d8' : '#8a7a62'; ctx.beginPath(); ctx.ellipse(0, -20, 13, 4, 0, 0, K.TAU); ctx.fill();
  ctx.restore();
  void held;
}
function purseAt(ctx, x, y, sc, f, tip) {
  ctx.save(); ctx.translate(x, y + 0.01 * MH * sc); ctx.rotate(f * (0.2 + 1.5 * tip)); ctx.scale(sc, sc);
  ctx.fillStyle = '#6e4426'; ctx.beginPath(); ctx.moveTo(-8, -10); ctx.quadraticCurveTo(-22, 12, -6, 22); ctx.lineTo(10, 22); ctx.quadraticCurveTo(24, 10, 10, -10); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#8a5a32'; ctx.beginPath(); ctx.ellipse(1, -11, 11, 4, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = '#c9a04e'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(-9, -6); ctx.quadraticCurveTo(1, -2, 11, -6); ctx.stroke();
  ctx.fillStyle = K.rgba('#ffffff', 0.12); ctx.beginPath(); ctx.ellipse(-5, 6, 4, 8, 0.3, 0, K.TAU); ctx.fill();
  ctx.restore();
}
function coin(ctx, x, y, r, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = '#b8862e'; ctx.beginPath(); ctx.ellipse(0, r * 0.15, r, r * 0.42, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#efc65a'; ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.42, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.rgba('#8a5a1a', 0.6); ctx.lineWidth = Math.max(0.8, r * 0.12); ctx.beginPath(); ctx.ellipse(0, 0, r * 0.62, r * 0.25, 0, 0, K.TAU); ctx.stroke();
  ctx.restore();
}
function coinsInHand(ctx, a) {
  const st = CUR_ST; if (st >= 57.9) return;        // closed in his fist, then held to his chest
  const s = a.screen.s, h = handPt(a, 1), n = Math.min(6, Math.floor(K.prog(st, 55.75, 56.3) * 6.99));
  const closed = io(st, 56.6, 56.95);
  for (let k = 0; k < n; k++) coin(ctx, h[0] + (k % 3 - 1) * 0.014 * s * (1 - 0.6 * closed), h[1] - 0.014 * s - Math.floor(k / 3) * 0.007 * s, 0.016 * s * (1 - 0.3 * closed), (k - 2) * 0.3);
}
// coins falling from the tipped purse into the open palm
function coinsFall(ctx, cam, st, Pa, Ma) {
  if (st < 55.7 || st > 56.5 || !Ma.screen || !Pa.screen) return;
  const [mx, my] = handPt(Ma, 1), [px, py] = handPt(Pa, 1), s = Ma.screen.s;
  K.emit(st, { rate: 12, life: 0.28, t0: 55.75, t1: 56.3, seed: 131 }, (i, age, u, r) => {
    const x0 = mx + Math.sign(Ma.facing) * 0.03 * s, y0 = my + 0.02 * s;
    const x = K.lerp(x0, px + (r(0) - 0.5) * 0.02 * s, u), y = K.lerp(y0, py - 0.012 * s, u * u) - Math.sin(Math.PI * u) * 0.015 * s;
    coin(ctx, x, y, 0.016 * s, r(1) * 6 + age * 20);
    if (u > 0.85) K.glow(ctx, x, y, 0.03 * s, '#ffe09a', 0.35);
  });
}

// ------------------------------------------------------------------ the lane props: shade, bench and cloth, mat, sacks
function noonShade(x, cam, st) {
  const a = st >= 38.2 && st < 48.4 ? 0.22 : st >= 15.6 && st < 38.2 ? 0.1 : 0.06;
  const [x0, y0] = S(cam, SHOP_OPEN[0] - 30, BASE), [x1, y1] = S(cam, SHOP_OPEN[1] + 30, GY + 46);
  if (x1 < -50 || x0 > K.W + 50) return;
  const g = x.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.rgba('#2a1608', a)); g.addColorStop(0.75, K.rgba('#2a1608', a * 0.8)); g.addColorStop(1, K.rgba('#2a1608', 0));
  x.fillStyle = g; x.beginPath(); x.roundRect(x0, y0, x1 - x0, y1 - y0, 30 * cam.z); x.fill();
}
function bench(x, cam, st, P) {
  const z = cam.z, [b0, by] = S(cam, BENCH.x0, BENCH.Y), [b1] = S(cam, BENCH.x1, BENCH.Y), hh = 0.2 * MH * z;
  if (b1 < -50 || b0 > K.W + 50) return;
  const wood = K.mix('#7a5232', '#2a2434', 0.5 * P.night);
  x.fillStyle = K.shade(wood, -0.3); for (const lx of [b0 + 12 * z, b1 - 22 * z]) x.fillRect(lx, by - hh, 10 * z, hh);
  x.fillStyle = wood; x.fillRect(b0, by - hh - 10 * z, b1 - b0, 12 * z);
  // the bolts of fine cloth: one already unrolled over the bench (rolling from the right), two folded stacks
  const rx = S(cam, st < 11.0 ? BENCH.x1 - 10 : clothRollX(st), 0)[0], top = by - hh - 10 * z;
  const cl = K.mix('#a8302c', '#3a2a3c', 0.5 * P.night), gold = K.mix('#e2b858', '#5a5060', 0.5 * P.night);
  x.fillStyle = cl; x.fillRect(rx, top - 4 * z, b1 - rx, 8 * z);
  x.fillRect(b1 - 6 * z, top - 4 * z, 10 * z, hh * 0.75);                      // hanging over the front edge
  x.fillStyle = gold; for (let k = 0; k < 3; k++) x.fillRect(rx, top - 2 * z + k * 3 * z, b1 - rx, 1.2 * z);
  x.fillStyle = K.shade(cl, -0.15); x.beginPath(); x.ellipse(rx, top - 6 * z, 9 * z, 13 * z, 0, 0, K.TAU); x.fill();
  x.fillStyle = gold; x.beginPath(); x.ellipse(rx, top - 6 * z, 4 * z, 6 * z, 0, 0, K.TAU); x.fill();
  const stacks = [[BENCH.x0 + 24, ['#2d5c7c', '#e9dfc8', '#3d7a5a']], [BENCH.x0 + 76, ['#d9b45a', '#7a3a6a']]];
  for (const [sxW, cols] of stacks) {
    const [qx] = S(cam, sxW, 0);
    if (qx > rx - 50 * z) continue;
    cols.forEach((c, k) => { x.fillStyle = K.mix(c, '#3a3440', 0.5 * P.night); x.beginPath(); x.roundRect(qx, top - 12 * z * (k + 1), 44 * z, 11 * z, 3 * z); x.fill(); });
  }
}
function mat(x, cam, P) {
  const [x0, y0] = S(cam, MAT.x0, MAT.y0), [x1, y1] = S(cam, MAT.x1, MAT.y1);
  if (x1 < -50 || x0 > K.W + 50) return;
  x.fillStyle = K.rgba('#000000', 0.15); x.fillRect(x0 + 4, y0 + 6, x1 - x0, y1 - y0);
  x.fillStyle = '#c8a466'; x.fillRect(x0, y0, x1 - x0, y1 - y0);
  x.strokeStyle = K.rgba('#8a6a3a', 0.6); x.lineWidth = Math.max(1, 2 * cam.z);
  for (let u = x0 + 10 * cam.z; u < x1; u += 14 * cam.z) { x.beginPath(); x.moveTo(u, y0); x.lineTo(u, y1); x.stroke(); }
  x.fillStyle = '#9a3a2a'; x.fillRect(x0, y0 + (y1 - y0) * 0.2, x1 - x0, 4 * cam.z); x.fillRect(x0, y0 + (y1 - y0) * 0.75, x1 - x0, 4 * cam.z);
  void P;
}
function pile(x, cam, st, P) {
  for (const i of [0, 1, 2, 3, 4]) {
    if (st >= PILE_GONE[i]) continue;
    const [sx, sy, z] = S(cam, PILE[i][0], PILE[i][1] - 0.29 * SACK_L); if (sx < -150 || sx > K.W + 150) continue;
    sackDraw(x, sx, sy, SACK_L * z, (K.rnd(i, 17) - 0.5) * 0.12, P);
  }
}
function stack(x, cam, st, P) {
  for (const i of [0, 1, 2, 3, 4]) {
    if (st < STACK_IN[i] || st < 5.6) continue;
    const [sx, sy, z] = S(cam, STACK[i][0], STACK[i][1] - 0.29 * SACK_L); if (sx < -150 || sx > K.W + 150) continue;
    sackDraw(x, sx, sy, SACK_L * z, (K.rnd(i, 19) - 0.5) * 0.1, P);
  }
}
function matThings(x, cam, st, Ma) {
  if (!(st >= 38.2 && st < 48.4)) return;
  const z = cam.z;
  if (!Ma.jug) { const [jx, jy] = S(cam, JUG[0], JUG[1]); jugAt(x, jx, jy - 30 * z, z, 0, -1); }
  if (!Ma.cup && !(st >= 43.2 && st < 46.95)) { const [cx, cy] = S(cam, CUP0[0], CUP0[1]); cupAt(x, cx, cy, z, st, false); }
}
function pourStream(ctx, cam, st, Ma) {
  if (!Ma.jug || Ma.jug.tilt < 0.05 || !Ma.screen) return;
  const s = Ma.screen.s, h = handPt(Ma, 1), f = Math.sign(Ma.facing), u = Ma.jug.tilt;
  const sx = h[0] + f * 0.075 * s, sy = h[1] - 0.04 * s, [cx, cy] = S(cam, CUP0[0], CUP0[1] - 20);
  ctx.save(); ctx.strokeStyle = K.rgba('#cfe4ff', 0.8 * u); ctx.lineWidth = Math.max(2, 0.008 * s); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(sx + f * 0.02 * s, (sy + cy) / 2, cx, cy); ctx.stroke(); ctx.restore();
  K.glow(ctx, cx, cy, 0.04 * s, '#e8f2ff', 0.3 * u);
}
// birds crossing the sky at dawn and at dusk
function birds(ctx, t, cam, P) {
  const a = t >= 5.6 && t < 11 ? 1 : t >= 61.4 ? 1 : 0;
  if (!a) return;
  const t0 = t < 11 ? 5.6 : 61.4, col = K.mix('#3a3040', '#141224', P.night);
  ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round';
  for (let i = 0; i < 7; i++) {
    const x = -80 + (t - t0) * (120 + 14 * i) + K.rnd(i, 3) * 160 - i * 40, y = cam.hz - 520 - K.rnd(i, 4) * 300 + Math.sin(t * 0.8 + i) * 12 + i * 18;
    if (x < -60 || x > K.W + 60) continue;
    const w = 9 + 5 * K.rnd(i, 5), fl = Math.sin(t * (9 + i) + i * 2) * 0.6;
    ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(x - w, y - w * fl * 0.6); ctx.quadraticCurveTo(x - w * 0.4, y - w * 0.3, x, y); ctx.quadraticCurveTo(x + w * 0.4, y - w * 0.3, x + w, y - w * fl * 0.6); ctx.stroke();
  }
  ctx.restore();
}

// ------------------------------------------------------------------ rendering one shot (camera) at time t
function renderShot(ctx, t, cam) {
  const st = storyT(t), P = tod(st);
  CUR_ST = st;
  sky(ctx, t, P, cam);
  birds(ctx, t, cam, P);
  const q = cam.dof ? 0.22 : 0;
  if (q) soft(ctx, q, (c) => { far(c, cam, P); midTown(c, cam, t, P); });
  else { far(ctx, cam, P); midTown(ctx, cam, t, P); }
  const x = TLX;
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, K.W, K.H);
  const Pa = stateP(st), Ma = stateM(st);
  const street = (c) => {
    ground(c, cam, t, P); noonShade(c, cam, st); facades(c, cam);
    animDoor(c, cam, t, HDOOR, hDoorAt(st), P, 0.35);
    shopProps(c, cam, t, P); lantern(c, cam, st); well(c, cam, t);
    if (st >= 38.2 && st < 48.4) mat(c, cam, P);
    bench(c, cam, st, P);
    stack(c, cam, st, P); pile(c, cam, st, P);
  };
  if (q) soft(x, q, street); else street(x);
  if (q) { mat(x, cam, P); }
  matThings(x, cam, st, Ma);
  const actors = [];
  const crowd = cam.z < 1.9 && !cam.quiet;
  if (PASS_ON(st) && crowd && t >= 5.6) for (const p of PASSERS) actors.push(passerState(p, st));
  if (st >= 61.4 && crowd) for (const p of EVENING) actors.push(passerState(p, st));
  if (st >= 48.4 && st < 52.4) for (const c of CUST) actors.push(custState(c, st));
  for (const a of [Pa, Ma]) if (a.on) actors.push(a);
  actors.sort((p, q2) => p.Y - q2.Y);
  for (const a of actors) {
    if (a.blur) {     // the time-lapse: two fading ghosts behind the fast walkers
      for (const [dt, al] of [[0.09, 0.18], [0.045, 0.32]]) {
        const g = a.who === 'P' ? stateP(st - dt) : custState(CUST.find((c) => a.look === PASS_LOOKS[c.look]) || CUST[0], st - dt);
        g.alpha = al; g.passer = true; drawActor(x, cam, g, P);
      }
    }
    drawActor(x, cam, a, P);
  }
  pourStream(x, cam, st, Ma);
  coinsFall(x, cam, st, Pa, Ma);
  dust(x, cam, t, st, P);
  gradeLayer(K.mix('#ffffff', P.grade, 1));
  ctx.drawImage(TL, 0, 0);
  lights(ctx, cam, t, st, P);
}
function dust(x, cam, t, st, P) {
  if (P.dust > 0.02) K.motes(x, t, { n: 46, y0: 300, y1: 1800, col: '#fff0d0', a: 0.35 * P.dust, r: [1.2, 3.2], rise: 6, seed: 23, sway: 60 });
  // a little dust where a sack is set down
  for (const [t0, i] of [[35.0, 0], [35.5, 1], [54.3, 4]]) {
    if (st < t0 || st > t0 + 1.4) continue;
    K.emit(st, { rate: 14, life: 1.1, t0, t1: t0 + 0.3, seed: 73 + i }, (k, age, u, r) => {
      const [px, py, z] = S(cam, STACK[i][0] + (r(0) - 0.5) * 140, STACK[i][1]);
      K.puff(x, px + (r(1) - 0.5) * 60 * age * z, py - age * 40 * z, (26 + 50 * u) * z, '#e8d0a8', 0.24 * (1 - u), k, r(2) * 6);
    });
  }
}
function lights(ctx, cam, t, st, P) {
  const la = lanternAt(st);
  if (la > 0.01) {
    const [lx, ly, z] = S(cam, LANTERN.X, LANTERN.Y), fl = 0.9 + 0.06 * Math.sin(t * 9) + 0.04 * Math.sin(t * 15 + 1);
    K.glow(ctx, lx, ly, 360 * z, '#ffb45a', 0.35 * la * fl);
    K.glow(ctx, lx, ly, 70 * z, '#fff0c0', 0.8 * la * fl);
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
      c.hz = c.hy + (-40 - c.y) * c.z;
      FZX.setTransform(1, 0, 0, 1, 0, 0); FZX.globalAlpha = 1; FZX.globalCompositeOperation = 'source-over'; FZX.filter = 'none';
      FZX.fillStyle = '#000'; FZX.fillRect(0, 0, K.W, K.H);
      renderShot(FZX, tf, c); FZ_KEY = i - 1;
    }
    ctx.save(); ctx.globalAlpha = 1 - K.ease.inOutSine(K.prog(t, sh.a, sh.a + sh.fade)); ctx.drawImage(FZ, 0, 0); ctx.restore();
  }
}

// ------------------------------------------------------------------ labels: «وإن الله أوحى إلي» at the top (attached to no one), the others over the two men
function headPoint(a, cam) {
  const [x, y, z] = S(cam, a.X, a.Y), s = MH * z * (a.sc || 1);
  return [x + (Math.sign(a.facing) || 1) * 0.02 * s, y - (a.sit ? 0.66 : 1.0) * s - 26];
}
function labelAt(key, t) {
  if (key === 'c1') return [540, 430];
  const cam = camAt(t), st = storyT(t);
  if (cam.z > 3) return [540, 480];
  const p = headPoint(stateP(st), cam), m = headPoint(stateM(st), cam);
  if (key === 'humble' && t < 27.8) return [K.clamp(m[0], 300, 780), K.clamp(m[1] - 30, 340, 1300)];
  return [K.clamp((p[0] + m[0]) / 2, 300, 780), K.clamp(Math.min(p[1], m[1]) - 20, 340, 1300)];
}

export default {
  style: 'story_town', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 880 }, hookBias: 0.1,
  endRegion: { top: 240, bottom: 1200 }, endBias: 0.25,
  scrim: 0.34, vignette: 0.5, grain: 0.045,
};
