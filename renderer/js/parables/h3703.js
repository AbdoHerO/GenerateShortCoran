// h3703 «يا حكيم، إن هذا المال خضر حلو» (Hakim ibn Hizam, al-Bukhari 2750) : STORY EPISODE, a short film across years.
// The hadith IS the story; HadeethEnc's explanation: Hakim asked the Prophet ﷺ «من متاع الدنيا فأعطاه، ثم سأله أخرى
// فأعطاه», then heard the advice; he swore «لا أنقص مال أحدٍ بالطلب منه بعدك حتى أفارق الدنيا»; Abu Bakr, then Umar called
// him to give him his share and he refused; Umar said so before the Muslims; he never took anything until he died.
//   0   cover: the courtyard, years later: Umar holds out a money bag, Hakim (red robe) raises his palm: he refuses;
//   1   morning in Medina: Hakim steps out from his house and walks through the market street (the narrator line);
//   2   he walks on and out of the picture                                         «سألت رسول الله صلى الله عليه وسلم»
//       (the Prophet ﷺ is NEVER shown, nor anything that stands for him: Hakim simply leaves the frame and comes back)
//   3   he comes back into the street, weighing a money bag in his hand             «فأعطاني»
//   4   he turns, goes out again; he comes back with two bags                       «ثم سألته فأعطاني»
//   5   he stands still with the two bags; the advice is a narrated caption only    «يا حكيم، إن هذا المال خضر حلو»
//       insert: a bunch of fresh green dates glistening on a palm (the hadith's own image «خضر حلو»);
//   6   illustration of the saying between ordinary men (never the Prophet ﷺ): a shopkeeper's hand above drops coins into
//       the cupped hands of a poor man seated below                                «واليد العليا خير من اليد السفلى»
//   7   Hakim, his hand on his chest, gives his word                                «لا أرزأ أحدا بعدك شيئا حتى أفارق الدنيا»
//       and walks home with what he was given;
//   8   time-lapse at his house: days and nights race, the dates on the palm ripen and fall again (years pass, his beard whitens);
//   9   a courtyard with a palm-frond shade, sacks and a chest of money bags: Abu Bakr (white robe, brown cloak, henna beard)
//       calls him, takes a bag and holds it out           «فكان أبو بكر يدعو حكيما ليعطيه العطاء»
//       Hakim raises his palm, hand on his chest, and leaves                        «فيأبى أن يقبل منه شيئا»
//   10  later, the same courtyard full of seated men: Umar (tall, slate-blue robe, cream head cloth) calls him and holds out
//       his share                                                                   «ثم إن عمر دعاه ليعطيه»
//       Hakim refuses                                                               «فيأبى أن يقبله»
//       Umar turns to the gathered Muslims, the bag raised, then shows Hakim        «إني أعرض عليه حقه الذي قسم الله له من هذا الفيء»
//   11  sunset, years on: Hakim, white-bearded, sits at peace on the bench by his door; dusk falls (no death scene)
//                                                                                   «فلم يرزأ حكيم أحدا من الناس» «حتى توفي رحمه الله»
//       then the hadith pages, the source and the brand over the evening.
// Faceless adult men only; no women, no children. Nothing for Allah (His name is only in the verbatim captions), never the
// Prophet ﷺ in any form. No text here: every string (captions, pages, source) comes from render_data. Every cut and gesture
// is anchored on the caption times (D.labels) and the walks come from the steps events (D.sfx), so the picture follows the
// narration when it is retimed.
const MH = 360, GY = 300, BASE = 236, PS = 2;
const BACK = { Y: BASE + 14, sc: 0.74 };
const STEP = 0.31;
let K, D, TL, TLX, MSK, MSKX, FZ, FZX, LO, LOX, FZ_KEY = -1;
const WALKS = {}, SPR = [], WINS = [];
let MID = [], FARP = [], CLOUD = [], BUNCH = null, FRONDS = [];
const T = {}, E = {}, SH = {};
let SHOTS = [];

// ------------------------------------------------------------------ characters (distinct, consistent looks)
const LOOK = {
  H: { skin: '#c99a74', beard: '#8e8a83', robe: '#9a3430', robe2: '#2f3b3c', cloak: true, wrap: '#f4efe2', wrapStyle: 'turban', trousers: '#4a3a32' },
  AB: { skin: '#d4a886', beard: '#a3502c', robe: '#efe8d8', robe2: '#86643f', cloak: true, wrap: '#f8f4ea', wrapStyle: 'turban', trousers: '#6a5a48' },
  U: { skin: '#b48660', beard: '#2c231c', robe: '#3e4a5e', wrap: '#e9e1cf', wrapStyle: 'ghutra', trousers: '#2e3440' },
  G: { skin: '#c09272', beard: '#3a2c22', robe: '#a8835a', wrap: '#e8e0d0', wrapStyle: 'cap', trousers: '#5a4a3c', rolled: true, apron: '#d9c9a6' },
  R: { skin: '#b07e58', beard: '#5a4a3c', robe: '#7a7264', wrap: '#c9bfa8', wrapStyle: 'cap', trousers: '#4a443c' },
  K1: { skin: '#c09272', beard: '#3a2c22', robe: '#8a6f5a', wrap: '#e8e0d0', wrapStyle: 'cap', trousers: '#5a4a3c', rolled: true },
};
// Hakim's beard whitens across the years (grey at the asking: he was already old; white at the end)
const BEARDS = ['#8e8a83', '#bab5ab', '#d9d5cc', '#f1eee8'];
const HLOOK = BEARDS.map((b) => ({ ...LOOK.H, beard: b }));
const PASS_LOOKS = [
  { skin: '#c09272', beard: '#3a2c22', robe: '#a8937a', wrap: '#e8e0d0', wrapStyle: 'turban', trousers: '#5a4a3c' },
  { skin: '#b88a66', beard: '#2c241e', robe: '#7f8b78', wrap: '#ddd6c6', wrapStyle: 'cap', trousers: '#4a4a40' },
  { skin: '#c49a78', beard: '#4a3a2e', robe: '#b6a184', robe2: '#6d5a48', cloak: true, wrap: '#efe8da', wrapStyle: 'turban', trousers: '#5a4a3c' },
  { skin: '#b4865f', beard: '#2a2018', robe: '#9a6a5a', wrap: '#e4dccb', wrapStyle: 'cap', trousers: '#4c4450' },
  { skin: '#bf9070', beard: '#3c3026', robe: '#9c8062', wrap: '#e9e2d2', wrapStyle: 'turban', trousers: '#54463a', bundle: '#6e5a44' },
  { skin: '#c8a07c', beard: '#6a5a4a', robe: '#c9b896', wrap: '#f0eadc', wrapStyle: 'ghutra', trousers: '#5a4a3c' },
  { skin: '#b07e58', beard: '#2a2018', robe: '#6e7a8a', robe2: '#a89070', cloak: true, wrap: '#e6dfcf', wrapStyle: 'turban', trousers: '#3c3c44' },
];
// street life (the market lane behind): x0 at t0, speed px/s, dir
const PASSERS = [
  { x0: -2100, t0: 0, v: 88, dir: 1, look: 0 }, { x0: -600, t0: 0, v: 80, dir: 1, look: 1 }, { x0: 300, t0: 0, v: 76, dir: -1, look: 2 },
  { x0: -300, t0: 0, v: 92, dir: -1, look: 3 }, { x0: 900, t0: 0, v: 84, dir: -1, look: 4 }, { x0: -1500, t0: 0, v: 70, dir: 1, look: 5 },
  { x0: 1900, t0: 0, v: 86, dir: -1, look: 6 }, { x0: 2600, t0: 0, v: 90, dir: -1, look: 0 }, { x0: 600, t0: 0, v: 74, dir: 1, look: 3 },
];

// ------------------------------------------------------------------ the town (world X; facades stand on BASE)
const FACS = [
  { x0: -2620, w: 440, h: 500, col: '#d2b18a', par: 'flat', seed: 30, wins: [[110, -360, 'arch'], [320, -360, 'arch']], door: { x: 170, w: 96, h: 180, k: 'wood', col: '#7a5236' } },
  { x0: -2180, w: 480, h: 560, col: '#d6b590', par: 'crenel', seed: 31, wins: [[240, -430, 'lattice', 150, 110], [90, -220, 'slit'], [390, -220, 'slit']], door: { x: 60, w: 96, h: 176, k: 'wood', col: '#6d4a30' } },
  // Hakim's house: a dark wooden door, two arched windows, a mashrabiya; the stone bench along its wall
  { x0: -1700, w: 500, h: 530, col: '#d8b88e', par: 'crenel', seed: 32, kind: 'homeH', wins: [[300, -390, 'arch', 0, 0, '#5a3c26'], [430, -390, 'arch', 0, 0, '#5a3c26'], [150, -460, 'lattice', 140, 100]], door: { x: 90, w: 112, h: 226, k: 'wood', col: '#5b3a26' } },
  { x0: -1200, w: 380, h: 236, col: '#cba882', par: 'round', seed: 33, kind: 'wall' },
  { x0: -820, w: 600, h: 540, col: '#d4b088', par: 'crenel', seed: 34, kind: 'shop', open: [40, 560], openH: 290, awn: ['#a8382e', '#efe4cc'], wins: [[150, -450, 'arch'], [450, -450, 'arch']] },
  { x0: -220, w: 560, h: 500, col: '#dcc09a', par: 'round', seed: 35, kind: 'shop', open: [40, 520], openH: 280, awn: ['#2f6a5a', '#efe4cc'], wins: [[280, -420, 'lattice', 170, 120]] },
  { x0: 340, w: 400, h: 470, col: '#caa47e', par: 'flat', seed: 36, wins: [[100, -340, 'arch'], [280, -340, 'arch']], door: { x: 150, w: 92, h: 180, k: 'wood', col: '#5e6a4a' } },
  { x0: 740, w: 440, h: 430, col: '#d9bc98', par: 'round', seed: 37, wins: [[110, -300, 'square'], [330, -300, 'square']], door: { x: 175, w: 100, h: 190, k: 'wood', col: '#865c3a' } },
  { x0: 1180, w: 520, h: 540, col: '#d6b48e', par: 'crenel', seed: 38, wins: [[130, -400, 'arch'], [390, -400, 'arch'], [260, -250, 'square']], door: { x: 210, w: 100, h: 196, k: 'wood', col: '#6d4a30' } },
  // the shop of the hands illustration
  { x0: 1700, w: 600, h: 520, col: '#cfae86', par: 'crenel', seed: 39, kind: 'shop', open: [40, 560], openH: 290, awn: ['#c48a2e', '#f2e8d0'], wins: [[300, -460, 'lattice', 170, 120]] },
  { x0: 2300, w: 440, h: 480, col: '#cfa985', par: 'crenel', seed: 40, wins: [[220, -380, 'lattice', 170, 140], [90, -200, 'slit']], door: { x: 300, w: 96, h: 184, k: 'wood', col: '#6d4a30' } },
  { x0: 2740, w: 420, h: 520, col: '#d2b08a', par: 'round', seed: 41, wins: [[110, -380, 'square'], [290, -380, 'square']], door: { x: 150, w: 100, h: 190, k: 'wood', col: '#7a5236' } },
  // the courtyard where the shares were given (Abu Bakr, then Umar): a long mud-brick wall with an open gateway
  { x0: 3900, w: 2300, h: 300, col: '#d0ae86', par: 'round', seed: 50, kind: 'cwall', wins: [[700, -210, 'slit'], [1500, -210, 'slit'], [1900, -210, 'slit']], door: { x: 240, w: 140, h: 236, k: 'open', col: '#5a3c26' } },
];
const HOME = FACS[2];
const HDOOR = { x: HOME.x0 + HOME.door.x, w: HOME.door.w, h: HOME.door.h };
const BENCH = { x0: HOME.x0 + 236, x1: HOME.x0 + 470, h: 0.13 * MH };
const SHOPS = FACS.filter((f) => f.kind === 'shop');
// the courtyard set
const ARBOR = { x0: 5180, x1: 5920, Y: BASE + 34, top: -1.75 * MH };
const CHEST = { X: 5118, w: 118, Y: GY - 32, h: 0.2 * MH };
const UX = 5000;                               // where Abu Bakr, then Umar, stands
// the gathered men (Umar's scene; the first three also in Abu Bakr's)
const CROWD = [
  { X: 4590, Y: BASE + 48, sc: 0.84, f: 1, pose: 'sit', look: 1, ab: true },
  { X: 5450, Y: BASE + 46, sc: 0.84, f: -1, pose: 'sit', look: 3, ab: true },
  { X: 5605, Y: BASE + 50, sc: 0.84, f: -1, pose: 'sit', look: 5, ab: true },
  { X: 4440, Y: BASE + 50, sc: 0.84, f: 1, pose: 'sit', look: 4 },
  { X: 5300, Y: BASE + 48, sc: 0.84, f: -1, pose: 'sit', look: 0 },
  { X: 4735, Y: BASE + 26, sc: 0.8, f: 1, pose: 'stand', look: 6 },
  { X: 5720, Y: BASE + 26, sc: 0.8, f: -1, pose: 'stand', look: 2 },
  { X: 4385, Y: GY + 92, sc: 1.14, f: 1, pose: 'sit', look: 2, front: true },
  { X: 5590, Y: GY + 84, sc: 1.12, f: -1, pose: 'sit', look: 6, front: true },
];
// the hands illustration (giver standing at his shop, a poor man seated by it)
const GIVER = { X: 1990 }, POOR = { X: 2112 };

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
  sunset: { top: '#33457c', mid: '#86699a', low: '#ee9c78', hor: '#ffc583', far: '#7a6688', mid1: '#8c6a6e', hazeC: '#f6ad7c', hazeA: 0.5, ground: '#d2a47c', groundD: '#8e6650',
    grade: '#f0b088', sunX: 0.84, sunY: 120, sunA: 1, star: 0, moon: 0, win: 0.25, dir: 1, rim: '#ffae6a', rimA: 0.8, gold: 1, night: 0, shadowL: 1.8, dust: 0.3 },
  dusk: { top: '#1c2450', mid: '#46467a', low: '#b4728a', hor: '#df9a80', far: '#4a4570', mid1: '#4e4466', hazeC: '#b07a8c', hazeA: 0.4, ground: '#c49c80', groundD: '#7a5a4c',
    grade: '#8e86b2', sunX: 0.84, sunY: -60, sunA: 0, star: 0.35, moon: 0.6, win: 0.8, dir: 1, rim: '#ff9e70', rimA: 0.4, gold: 0.6, night: 0.5, shadowL: 0.4, dust: 0 },
  night: { top: '#050a20', mid: '#0d1740', low: '#1b285c', hor: '#2c3a72', far: '#1a2250', mid1: '#151c40', hazeC: '#26346a', hazeA: 0.35, ground: '#c49c80', groundD: '#7a5a4c',
    grade: '#3e4c8c', sunX: 0.5, sunY: -200, sunA: 0, star: 1, moon: 1, win: 0.75, dir: -1, rim: '#9fb0ff', rimA: 0.35, gold: 0, night: 1, shadowL: 0, dust: 0 },
  dawn: { top: '#2c3a72', mid: '#6a6c9e', low: '#d89a8e', hor: '#f6c092', far: '#6e6c90', mid1: '#7c6c7c', hazeC: '#e0a890', hazeA: 0.4, ground: '#d0aa86', groundD: '#8c6a54',
    grade: '#d8b8b0', sunX: 0.1, sunY: 30, sunA: 0.8, star: 0.2, moon: 0, win: 0.2, dir: -1, rim: '#ffc090', rimA: 0.5, gold: 0.6, night: 0.3, shadowL: 1.4, dust: 0 },
};
const PHASE_KF = [[0, TOD.night], [0.2, TOD.night], [0.27, TOD.dawn], [0.36, TOD.morning], [0.5, TOD.noon], [0.64, TOD.after2], [0.72, TOD.sunset], [0.79, TOD.dusk], [0.86, TOD.night], [1, TOD.night]];
const LAPSE_F = [0.45, 2.4];                         // the time-lapse: from the late morning of the oath to a morning years later
function phaseAt(t) { return K.lerp(LAPSE_F[0], LAPSE_F[1], K.ease.inOutSine(K.prog(t, SH.lapseA, SH.lapseB))); }
function tod(t) {
  if (t < 4.6) return TOD.after2;                                                    // cover: Umar's afternoon
  if (t < SH.lapseA) return K.palAt(t, [[4.6, TOD.morning], [SH.lapseA, K.palAt(0.4, [[0, TOD.morning], [1, TOD.noon]])]]);
  if (t < SH.lapseB) {
    const f = phaseAt(t) % 1, P = { ...K.palAt(f, PHASE_KF) }, s = (f - 0.25) / 0.5;
    P.sunX = K.lerp(0.04, 0.96, s); P.sunY = Math.sin(Math.PI * K.clamp(s)) * 1000 - 80; P.sunA = s > -0.05 && s < 1.05 ? 1 : 0;
    return P;
  }
  if (t < SH.umarA) return K.palAt(t, [[SH.lapseB, TOD.morning], [SH.umarA, K.palAt(0.6, [[0, TOD.morning], [1, TOD.noon]])]]);
  if (t < SH.endA) return K.palAt(t, [[SH.umarA, TOD.after], [SH.endA, TOD.after2]]);
  return K.palAt(t, [[SH.endA, TOD.sunset], [T.until + 1.0, TOD.sunset], [SH.dusk, TOD.dusk], [D.duration, K.palAt(0.45, [[0, TOD.dusk], [1, TOD.night]])]]);
}
function era(st) { return st < SH.lapseA + 1.0 ? 0 : st < SH.umarA ? 1 : st < SH.endA ? 2 : 3; }

// ------------------------------------------------------------------ shots (cuts and dissolves) and their cameras
const look = (X, Y, z, sy, sx = 540, extra = {}) => ({ x: X, y: Y, z, hy: sy, cx: sx, ...extra });
const kk = (t, kf) => K.keys(t, kf, K.ease.inOutSine);
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
function buildShots() {
  const L = T, Q = E;
  SH.lapseA = Q.oath + 1.2; SH.lapseB = L.bakr - 0.3; SH.abB = L.bakr + 2.6; SH.umarA = Q.no1 + 0.5; SH.endA = Q.offer + 0.5;
  SH.dusk = Math.min(D.duration - 4, (D.pages?.[0]?.start ?? L.until + 3) + 4);
  SH.HX = walkState('H', L.green).X;                 // where Hakim stops with the two bags
  const HX = SH.HX;
  SHOTS = [
    // 0 cover: the refusal before Umar (a slowed moment of shot 10b)
    { a: 0, b: 4.6, story: (t) => L.no2 + 0.35 + 0.08 * t, cam: (t) => look(4868, GY - 0.6 * MH, K.lerp(1.9, 1.98, K.ease.inOutSine(t / 4.6)), 1340) },
    // 1 morning in Medina: wide, panning with Hakim from his door through the market
    { a: 4.6, b: L.ask - 0.1, fade: 0.9, cam: (t) => look(kk(t, [[4.6, -1330], [L.ask, -820]]), GY, kk(t, [[4.6, 0.86], [L.ask, 0.98]]), kk(t, [[4.6, 1640], [L.ask, 1660]]), 540, { fg: 0 }) },
    // 2 the market: he crosses the frame and walks out of it, to the right
    { a: L.ask - 0.1, b: L.gave - 0.25, cam: (t) => look(K.lerp(-430, -380, K.prog(t, L.ask, L.gave)), GY - 0.3 * MH, 1.15, 1450, 540, { fg: 1 }) },
    // 3 he comes back with a bag; he stops; turns; goes again (the camera whips after him)
    { a: L.gave - 0.25, b: L.again + 1.3, cam: (t) => look(200 + 300 * K.ease.inCubic(K.prog(t, L.again + 0.75, L.again + 1.3)), GY - 0.45 * MH, 1.35, 1250) },
    // 4 he comes back with two bags (a whip into the shot)
    { a: L.again + 1.3, b: L.green - 0.3, fade: 0.3, cam: (t) => look(400 - 160 * K.ease.outCubic(K.prog(t, L.again + 1.3, L.again + 1.8)) + 0 * t, GY - 0.42 * MH, 1.4, 1280) },
    // 5 medium on Hakim holding the two bags
    { a: L.green - 0.3, b: L.green + 1.1, cam: (t) => look(HX - 40, GY - 0.72 * MH, K.lerp(2.3, 2.5, K.prog(t, L.green - 0.3, L.green + 1.1)), 1080, 540, { dof: 4 }) },
    // 6 insert: fresh green dates on the palm
    { a: L.green + 1.1, b: L.hand - 0.25, fade: 0.45, insert: 'dates', cam: () => look(HX, GY, 1, 1500) },
    // 7a the giver at his shop and the poor man seated by it (an illustration between ordinary men)
    { a: L.hand - 0.25, b: L.hand + 0.9, fade: 0.4, cam: (t) => look(K.lerp(2030, 2045, K.prog(t, L.hand - 0.25, L.hand + 0.9)), GY - 0.5 * MH, K.lerp(1.55, 1.75, K.prog(t, L.hand - 0.25, L.hand + 0.9)), 1250) },
    // 7b close: the upper hand gives, the lower hand receives
    { a: L.hand + 0.9, b: L.oath - 0.35, insert: 'hands', cam: () => look(2075, GY - 0.82 * MH, 2.4, 920) },
    // 8 Hakim gives his word, then walks home
    { a: L.oath - 0.35, b: Q.oath + 1.2, fade: 0.4, cam: (t) => look(HX + 30 - 40 * io(t, Q.oath, Q.oath + 1.2), GY - 0.74 * MH, K.lerp(2.55, 2.75, K.ease.inOutSine(K.prog(t, L.oath - 0.35, Q.oath))) - 0.6 * io(t, Q.oath, Q.oath + 1.2), 1100, 540, { dof: 4 }) },
    // 9 years pass at his house (time-lapse)
    { a: Q.oath + 1.2, b: L.bakr - 0.3, fade: 0.35, lapse: true, cam: (t) => look(K.lerp(-1260, -1200, K.prog(t, SH.lapseA, SH.lapseB)), GY, 0.66, 1600) },
    // 10a the courtyard: Abu Bakr calls Hakim
    { a: L.bakr - 0.3, b: SH.abB, fade: 0.5, cam: (t) => look(kk(t, [[L.bakr - 0.3, 4660], [SH.abB, 4860]]), kk(t, [[L.bakr - 0.3, GY - 0.15 * MH], [SH.abB, GY - 0.4 * MH]]), kk(t, [[L.bakr - 0.3, 0.86], [SH.abB, 1.4]]), kk(t, [[L.bakr - 0.3, 1580], [SH.abB, 1420]])) },
    // 10b two-shot: the offer, the raised palm
    { a: SH.abB, b: L.no1 + 1.6, cam: (t) => look(4875, GY - 0.6 * MH, K.lerp(1.95, 2.08, K.prog(t, SH.abB, L.no1 + 1.6)), 1300) },
    // 10c he leaves; Abu Bakr lowers the bag
    { a: L.no1 + 1.6, b: Q.no1 + 0.5, cam: (t) => look(K.lerp(4820, 4780, K.prog(t, L.no1 + 1.6, Q.no1 + 0.5)), GY - 0.28 * MH, K.lerp(1.3, 1.18, K.prog(t, L.no1 + 1.6, Q.no1 + 0.5)), 1480) },
    // 11a later: the courtyard full of men; Umar calls him and holds out his share
    { a: Q.no1 + 0.5, b: L.no2 - 0.3, fade: 0.6, cam: (t) => look(kk(t, [[Q.no1 + 0.5, 4930], [L.no2 - 0.3, 4880]]), GY - 0.2 * MH, kk(t, [[Q.no1 + 0.5, 0.84], [L.no2 - 0.3, 1.12]]), 1560) },
    // 11b close two-shot: he refuses
    { a: L.no2 - 0.3, b: L.offer - 0.5, cam: (t) => look(4868, GY - 0.6 * MH, K.lerp(1.94, 2.06, K.prog(t, L.no2 - 0.3, L.offer - 0.5)), 1330) },
    // 11c Umar turns to the gathered Muslims, the bag raised
    { a: L.offer - 0.5, b: L.offer + 2.4, cam: (t) => look(K.lerp(5170, 5190, K.prog(t, L.offer - 0.5, L.offer + 2.4)), GY - 0.5 * MH, K.lerp(1.36, 1.44, K.prog(t, L.offer - 0.5, L.offer + 2.4)), 1300) },
    // 11d all of them: Umar shows Hakim, who stands with his hand on his chest
    { a: L.offer + 2.4, b: Q.offer + 0.5, cam: (t) => look(K.lerp(4960, 4930, K.prog(t, L.offer + 2.4, Q.offer + 0.5)), GY - 0.25 * MH, K.lerp(1.12, 0.98, K.prog(t, L.offer + 2.4, Q.offer + 0.5)), 1500) },
    // 12 sunset, years on: old Hakim at peace on the bench by his door; the camera draws back into the dusk
    { a: Q.offer + 0.5, b: 1e9, fade: 0.9, cam: (t) => { const u = io(t, Q.offer + 0.5, D.duration); return look(K.lerp(-1335, -1300, u), K.lerp(GY - 0.42 * MH, GY - 0.1 * MH, u), K.lerp(1.55, 0.74, u), K.lerp(1330, 1640, u)); } },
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
  // the distant town (p = 0.5): flat roofs and palms (no minarets or domes: Medina in the first years)
  let X = -3600, i = 0;
  while (X < 7400) {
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
  paintDates();
}

// ------------------------------------------------------------------ painting a facade (once, at PS x resolution)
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

// ------------------------------------------------------------------ the dates insert (painted once)
function frond(x, x0, y0, ang, L, col, seed, curl = 0.25) {
  // a palm frond: a curved rachis with long leaflets on both sides
  const pts = [];
  for (let i = 0; i <= 24; i++) { const u = i / 24, a = ang + curl * u * u; pts.push([x0 + Math.cos(a) * L * u, y0 + Math.sin(a) * L * u + 0.18 * L * u * u]); }
  x.strokeStyle = K.shade(col, -0.2); x.lineWidth = L * 0.018; x.lineCap = 'round';
  x.beginPath(); pts.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); x.stroke();
  for (let i = 2; i < 24; i++) {
    const p = pts[i], q = pts[i + 1], da = Math.atan2(q[1] - p[1], q[0] - p[0]), u = i / 24, ll = L * 0.3 * Math.sin(Math.PI * (0.15 + 0.85 * u)) * (0.8 + 0.3 * K.rnd(i, seed));
    for (const sd of [-1, 1]) {
      const a = da + sd * (0.55 + 0.25 * K.rnd(i * 2 + sd, seed + 1)) + 0.35;
      x.fillStyle = K.shade(col, (K.rnd(i * 3 + sd, seed + 2) - 0.5) * 0.25);
      x.beginPath(); x.moveTo(p[0], p[1]);
      x.quadraticCurveTo(p[0] + Math.cos(a - sd * 0.12) * ll * 0.5 - L * 0.006, p[1] + Math.sin(a - sd * 0.12) * ll * 0.5, p[0] + Math.cos(a) * ll, p[1] + Math.sin(a) * ll + ll * 0.25);
      x.quadraticCurveTo(p[0] + Math.cos(a + sd * 0.1) * ll * 0.5 + L * 0.006, p[1] + Math.sin(a + sd * 0.1) * ll * 0.5 + L * 0.012, q[0], q[1]);
      x.closePath(); x.fill();
    }
  }
}
function paintDates() {
  // the bunch: a thick golden stalk, many strands fanning down, each hung with long glossy fresh dates (green to yellow)
  const [c, x] = K.mk(900, 1300);
  x.lineCap = 'round';
  const strands = [];
  for (let i = 0; i < 30; i++) {
    const a = (i / 29 - 0.5) * 1.5 + (K.rnd(i, 5) - 0.5) * 0.1, L = 640 + 300 * K.rnd(i, 6) - 180 * Math.abs(a);
    const x0 = 470 + (K.rnd(i, 7) - 0.5) * 50, y0 = 230 + K.rnd(i, 8) * 70;
    strands.push({ i, x0, y0, x1: x0 + Math.sin(a) * L * 0.62, y1: y0 + L * (0.92 + 0.06 * Math.cos(a)), cx: x0 + Math.sin(a) * L * 0.5, cy: y0 + L * 0.18, depth: K.rnd(i, 9) });
  }
  strands.sort((p, q) => p.depth - q.depth);
  x.strokeStyle = '#c0862a'; x.lineWidth = 34; x.beginPath(); x.moveTo(440, -10); x.quadraticCurveTo(420, 150, 470, 290); x.stroke();
  x.strokeStyle = K.rgba('#ffe7a8', 0.45); x.lineWidth = 9; x.beginPath(); x.moveTo(430, 0); x.quadraticCurveTo(410, 150, 456, 280); x.stroke();
  for (const s of strands) {
    const dk = 0.32 * (1 - s.depth);
    x.strokeStyle = K.shade('#d09a3a', -dk); x.lineWidth = 7;
    x.beginPath(); x.moveTo(s.x0, s.y0); x.quadraticCurveTo(s.cx, s.cy, s.x1, s.y1); x.stroke();
    const n = 17;
    for (let k = 0; k < n; k++) {
      const u = 0.16 + (0.84 * k) / (n - 1), iu = 1 - u;
      const px = iu * iu * s.x0 + 2 * iu * u * s.cx + u * u * s.x1, py = iu * iu * s.y0 + 2 * iu * u * s.cy + u * u * s.y1;
      const tx = 2 * iu * (s.cx - s.x0) + 2 * u * (s.x1 - s.cx), ty = 2 * iu * (s.cy - s.y0) + 2 * u * (s.y1 - s.cy), ang = Math.atan2(ty, tx) - Math.PI / 2;
      for (const sd of [-1, 1]) {
        const j = s.i * 97 + k * 2 + (sd > 0 ? 1 : 0);
        const off = 15 + 5 * K.rnd(j, 11), rx = 12.5 + 2 * K.rnd(j, 14), ry = 25 + 4 * K.rnd(j, 15);
        const gx = px + Math.cos(ang) * sd * off + Math.cos(ang + Math.PI / 2) * 14, gy = py + Math.sin(ang) * sd * off + Math.sin(ang + Math.PI / 2) * 14;
        const ripe = K.rnd(j, 13);
        const base = ripe > 0.88 ? K.mix('#d9b43c', '#e8c858', K.rnd(j, 16)) : K.mix('#6f9e32', '#b6c444', ripe * 0.9);
        const col = K.shade(base, -dk - 0.04);
        x.save(); x.translate(gx, gy); x.rotate(ang + sd * 0.28);
        const g = x.createRadialGradient(-rx * 0.35, -ry * 0.25, 1, 0, 0, ry * 1.05);
        g.addColorStop(0, K.shade(col, 0.42)); g.addColorStop(0.4, K.shade(col, 0.08)); g.addColorStop(1, K.shade(col, -0.38));
        x.fillStyle = g; x.beginPath(); x.ellipse(0, 0, rx, ry, 0, 0, K.TAU); x.fill();
        x.fillStyle = K.rgba('#fffbe6', 0.6 * (0.45 + s.depth)); x.beginPath(); x.ellipse(-rx * 0.38, -ry * 0.3, rx * 0.17, ry * 0.2, 0.2, 0, K.TAU); x.fill();
        x.fillStyle = '#9a7a2c'; x.beginPath(); x.ellipse(0, -ry * 0.92, 6, 4, 0, 0, K.TAU); x.fill();
        x.restore();
      }
    }
  }
  BUNCH = c;
  for (let f = 0; f < 3; f++) {
    const [fc, fx] = K.mk(1400, 900);
    frond(fx, 40, 120 + f * 60, -0.15 + f * 0.12, 1300, ['#4f7a34', '#5e8a3c', '#3f6a2c'][f], 70 + f * 9, 0.32);
    FRONDS.push(fc);
  }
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
const REST = [[-0.02, -0.5], [0.02, -0.49]];
const CHESTP = [0.06, -0.66];
const STOP = [0.13, -0.93];                         // the raised open hand of a polite « no »
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
function turn(t, a, from, to, d = 0.3) {
  if (t <= a) return from; if (t >= a + d) return to;
  const u = (t - a) / d, f = K.lerp(from, to, (1 - Math.cos(Math.PI * u)) / 2);
  return Math.sign(f || to) * Math.max(0.14, Math.abs(f));
}
const breathe = (t, ph = 0) => 0.004 * Math.sin(t * 1.9 + ph);
const bounce = (t, at) => (t > at ? Math.sin((t - at) * 22) * Math.exp(-(t - at) * 7) : 0);
function toLocal(a, X, Y) { const s = MH * (a.sc || 1), f = Math.sign(a.facing) || 1; return [((X - a.X) / s) * f, (Y - a.Y) / s]; }

// Hakim (red robe, dark cloak, white turban; grey beard turning white)
function stateH(st) {
  const L = T, Q = E;
  const a = { who: 'H', X: 0, Y: GY, sc: 1, facing: 1, look: HLOOK[era(st)], on: true, bags: [0, 0] };
  let lean = 0.015, head = breathe(st), hands = [REST[0], REST[1].slice()];
  const ws = walkState('H', st);
  a.X = ws.X; a.facing = ws.dir;
  if (st < SH.lapseA) {
    if (st < L.gave - 0.25) {                                          // out through the market
      if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.05 }) };
      a.on = false; return a;
    }
    if (st < L.again + 1.3) {                                          // back with one bag: he weighs it, turns, goes again
      a.bags = [0, 1];
      const lift = io(st, L.gave - 0.1, L.gave + 0.3) * (1 - io(st, L.again + 0.25, L.again + 0.5));
      const hold = [0.17, -0.6 + 0.025 * (bounce(st, L.gave + 0.45) + bounce(st, L.gave + 1.0))];
      if (ws.walking) {
        const p = K.walkPose(ws.walking.dist, { lean: ws.dir < 0 ? 0.03 : 0.08 });
        p.hands[1] = mixP(p.hands[1], hold, lift); p.headTilt += 0.13 * lift;
        return { ...a, pose: p };
      }
      a.facing = turn(st, L.again + 0.02, -1, 1, 0.3);
      hands[1] = mixP(REST[1], hold, lift); head += 0.13 * lift + 0.03 * pulse(st, L.again - 0.3, L.again - 0.1, L.again + 0.05, L.again + 0.2);
      a.pose = K.standPose({ lean, hands, headTilt: head }); return a;
    }
    if (st < L.oath - 0.35) {                                          // back with two bags; he stands and looks at them
      a.bags = [1, 1];
      const up = io(st, L.green - 0.5, L.green - 0.05);
      const hf = [0.13, -0.58 + 0.012 * Math.sin(st * 1.3)], hn = [0.19, -0.6 + 0.012 * Math.sin(st * 1.3 + 1)];
      if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.04 }) };
      hands = [mixP(REST[0], hf, up), mixP(REST[1], hn, up)];
      head += 0.16 * up - 0.05 * pulse(st, L.green + 0.4, L.green + 0.8, L.green + 1.4, L.green + 1.8); lean += 0.02 * up;
      a.pose = K.standPose({ lean, hands, headTilt: head }); return a;
    }
    // the oath: facing the way he came, both bags in his far hand, his hand on his chest; then he walks home
    a.bags = [2, 0];
    if (ws.walking) { const p = K.walkPose(ws.walking.dist, { lean: 0.04 }); return { ...a, pose: p }; }
    a.facing = st < Q.oath - 0.1 ? 1 : turn(st, Q.oath - 0.1, 1, -1, 0.3);
    const hand = io(st, L.oath - 0.3, L.oath + 0.25) * (1 - io(st, Q.oath - 0.4, Q.oath - 0.05));
    const low = 1 - io(st, L.oath + 0.4, L.oath + 0.9), firm = pulse(st, L.oath + 1.2, L.oath + 1.5, L.oath + 2.6, L.oath + 3.0);
    hands = [[-0.02, -0.52], mixP(REST[1], CHESTP, hand)];
    head += 0.1 * low - 0.03 * (1 - low) + 0.04 * firm + 0.015 * Math.sin((st - L.oath) * 3.1) * (1 - low);
    lean += 0.02 * low + 0.02 * firm;
    a.pose = K.standPose({ lean, hands, headTilt: head }); return a;
  }
  if (st < SH.lapseB) { a.on = false; return a; }
  if (st < SH.umarA) {                                                 // Abu Bakr's courtyard
    if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.04 }) };
    if (st < L.bakr + 1.4) { head += -0.04 * io(st, L.bakr + 0.8, L.bakr + 1.1); a.pose = K.standPose({ lean, hands, headTilt: head }); return a; }
    if (st < L.no1 + 1.6) {
      const palm = io(st, L.no1 - 0.25, L.no1 + 0.15) * (1 - io(st, L.no1 + 0.95, L.no1 + 1.25)), chest = io(st, L.no1 + 0.95, L.no1 + 1.3);
      hands[1] = mixP(mixP(REST[1], STOP, palm), CHESTP, chest);
      a.X -= 14 * io(st, L.no1, L.no1 + 0.4);
      head += 0.07 * palm + 0.1 * chest; lean += -0.07 * palm + 0.05 * chest;
      a.facing = 1; a.pose = K.standPose({ lean, hands, headTilt: head }); return a;
    }
    a.facing = turn(st, L.no1 + 1.6, 1, -1, 0.3);
    hands[1] = mixP(CHESTP, REST[1], io(st, L.no1 + 1.5, L.no1 + 1.9));
    a.pose = K.standPose({ lean, hands, headTilt: head + 0.06 }); return a;
  }
  if (st < SH.endA) {                                                  // Umar's courtyard
    if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.04 }) };
    a.facing = 1;
    const palm = io(st, L.no2 - 0.25, L.no2 + 0.15) * (1 - io(st, L.no2 + 0.85, L.no2 + 1.15)), chest = io(st, L.no2 + 0.85, L.no2 + 1.2);
    hands[1] = mixP(mixP(REST[1], STOP, palm), CHESTP, chest);
    a.X -= 14 * io(st, L.no2, L.no2 + 0.4);
    const shown = io(st, L.offer + 2.6, L.offer + 3.1);
    head += 0.07 * palm + 0.08 * chest + 0.06 * shown + 0.01 * Math.sin(st * 0.9); lean += -0.07 * palm + 0.03 * chest + 0.03 * shown;
    a.pose = K.standPose({ lean, hands, headTilt: head }); return a;
  }
  // old age: on the bench by his door, at peace
  a.X = HOME.x0 + 340; a.Y = GY - 12; a.facing = 1;
  const seat = 0.13, nod = pulse(st, L.never + 0.6, L.never + 1.0, L.never + 1.4, L.never + 1.9), rest = io(st, L.until + 0.2, L.until + 1.4);
  hands = [[0.16, -0.17 - seat], [0.2 + 0.01 * Math.sin(st * 0.7), -0.19 - seat]];
  a.pose = K.sitPose({ seat, lean: 0.07 + 0.02 * rest, hands, headTilt: 0.04 + 0.08 * nod + 0.06 * rest + breathe(st) });
  return a;
}
// Abu Bakr (white robe, brown cloak, henna beard)
function stateAB(st) {
  const L = T;
  const a = { who: 'AB', X: UX, Y: GY - 6, sc: 0.99, facing: -1, look: LOOK.AB, on: st >= SH.lapseB && st < SH.umarA, bags: [0, 0] };
  if (!a.on) return a;
  let lean = 0.02, head = breathe(st, 2), hands = [REST[0], REST[1].slice()];
  const beck = pulse(st, L.bakr + 0.25, L.bakr + 0.5, L.bakr + 1.2, L.bakr + 1.45), wave = Math.sin((st - L.bakr) * 9) * 0.04 * beck;
  hands[1] = mixP(REST[1], [0.16 + wave, -0.92], beck);
  a.facing = st < L.bakr + 1.6 ? -1 : st < L.bakr + 2.3 ? turn(st, L.bakr + 1.6, -1, 1, 0.3) : turn(st, L.bakr + 2.3, 1, -1, 0.3);
  if (st >= L.bakr + 1.6 && st < L.bakr + 2.6) {
    const reach = pulse(st, L.bakr + 1.8, L.bakr + 2.0, L.bakr + 2.15, L.bakr + 2.35);
    hands[1] = mixP(REST[1], [0.27, -0.3], reach); lean += 0.22 * reach; head += 0.15 * reach;
  }
  if (st >= L.bakr + 2.15) a.bags = [0, 1];
  const offer = io(st, L.bakr + 2.6, L.bakr + 3.05) * (1 - io(st, L.no1 + 1.3, L.no1 + 1.9));
  if (st >= L.bakr + 2.3) hands[1] = mixP(REST[1], [0.3, -0.6], offer);
  lean += 0.05 * offer; head += 0.03 * offer + 0.05 * io(st, L.no1 + 1.6, L.no1 + 2.2);
  a.pose = K.standPose({ lean, hands, headTilt: head });
  return a;
}
// Umar (tall; slate-blue robe, cream head cloth)
function stateU(st) {
  const L = T;
  const a = { who: 'U', X: UX, Y: GY - 6, sc: 1.07, facing: -1, look: LOOK.U, on: st >= SH.umarA && st < SH.endA, bags: [0, 1] };
  if (!a.on) return a;
  let lean = 0.015, head = breathe(st, 1), hands = [REST[0], REST[1].slice()];
  const beck = pulse(st, L.umar - 0.3, L.umar - 0.05, L.umar + 0.6, L.umar + 0.85), wave = Math.sin((st - L.umar) * 9) * 0.04 * beck;
  hands[0] = mixP(REST[0], [0.12 + wave, -0.93], beck);
  const hold = io(st, L.umar + 0.8, L.umar + 1.3) * (1 - io(st, L.no2 + 1.1, L.no2 + 1.6));
  hands[1] = mixP(REST[1], [0.3, -0.6], hold);
  lean += 0.05 * hold;
  // he turns to the gathered men, the bag raised as he speaks; then he turns back and shows Hakim with his open hand
  const toCrowd = st < L.offer + 2.3;
  a.facing = st < L.offer - 0.5 ? -1 : toCrowd ? turn(st, L.offer - 0.5, -1, 1, 0.35) : turn(st, L.offer + 2.3, 1, -1, 0.35);
  if (st >= L.offer - 0.5) {
    const raise = io(st, L.offer - 0.25, L.offer + 0.2) * (1 - io(st, L.offer + 2.0, L.offer + 2.4)), beat = Math.sin((st - L.offer) * 4.2) * 0.025 * raise;
    hands[1] = mixP(REST[1], [0.2, -0.86 + beat], raise);
    const show = io(st, L.offer + 2.45, L.offer + 2.9);
    hands[0] = mixP(REST[0], [0.28, -0.62], show);
    lean += 0.03 * raise + 0.04 * show; head += -0.05 * raise + 0.03 * show + 0.015 * Math.sin((st - L.offer) * 3.3) * raise;
  }
  a.pose = K.standPose({ lean, hands, headTilt: head });
  return a;
}
function crowdState(c, i, st) {
  const L = T;
  const ab = st < SH.umarA;
  const a = { who: 'C' + i, X: c.X, Y: c.Y, sc: c.sc, facing: c.f, look: PASS_LOOKS[c.look], on: (st >= SH.lapseB && st < SH.endA) && (!ab || c.ab), crowd: true, front: c.front, shade: c.Y < GY - 20 };
  if (!a.on) return a;
  const listen = ab ? 0 : io(st, L.offer - 0.3, L.offer + 0.4), look2 = ab ? 0 : io(st, L.offer + 2.5, L.offer + 3.2);
  const ph = c.X * 0.01, b = breathe(st, ph) + 0.012 * Math.sin(st * 0.6 + ph);
  if (c.pose === 'sit') {
    const seat = 0;
    const hands = [[0.16, -0.17], [0.19 + 0.01 * Math.sin(st * 0.8 + ph), -0.16]];
    a.pose = K.sitPose({ seat, lean: 0.05 + 0.04 * listen, hands, headTilt: b - 0.04 * listen + 0.05 * look2 * (i % 2) });
  } else {
    a.pose = K.standPose({ lean: 0.01 + 0.02 * listen, hands: REST, headTilt: b - 0.03 * listen });
    if (c.f < 0 && look2 > 0) a.facing = -1;
  }
  return a;
}
// the illustration: the shopkeeper's hand above, the poor man's cupped hands below
function stateG(st) {
  const L = T, on = st >= L.hand - 0.25 - 0.5 && st < L.oath - 0.35 + 0.1;
  const a = { who: 'G', X: GIVER.X, Y: GY, sc: 1, facing: 1, look: LOOK.G, on, bags: [0, 0] };
  if (!on) return a;
  const R = { X: POOR.X, Y: GY - 4, sc: 0.98, facing: -1 };
  const cup = poorHands(R);
  const tgt = toLocal(a, cup[0] + 4, cup[1] - 0.12 * MH);
  const give = io(st, L.hand + 0.0, L.hand + 0.55) * (1 - io(st, L.hand + 2.6, L.hand + 3.2));
  const hands = [REST[0], mixP(REST[1], [tgt[0], tgt[1] + 0.01 * Math.sin(st * 2)], give)];
  a.pose = K.standPose({ lean: 0.03 + 0.1 * give, hands, headTilt: 0.12 * give + breathe(st) });
  return a;
}
function poorHands(R) { return [R.X - 0.2 * MH * (R.sc || 1), R.Y - 0.4 * MH * (R.sc || 1)]; }
function stateR(st) {
  const L = T, on = st >= L.hand - 0.25 - 0.5 && st < L.oath - 0.35 + 0.1;
  const a = { who: 'R', X: POOR.X, Y: GY - 4, sc: 0.98, facing: -1, look: LOOK.R, on, bags: [0, 0] };
  if (!on) return a;
  const up = io(st, L.hand - 0.4, L.hand + 0.2), close = io(st, L.hand + 2.9, L.hand + 3.5);
  const hf = mixP([0.16, -0.17], [0.19, -0.4], up), hn = mixP([0.19, -0.16], [0.21, -0.39], up);
  a.pose = K.sitPose({ seat: 0, lean: 0.06 + 0.04 * up - 0.03 * close, hands: [mixP(hf, [0.1, -0.5], close), mixP(hn, [0.12, -0.49], close)], headTilt: -0.06 * up + 0.12 * close + breathe(st) });
  return a;
}
function passerState(p, t, lapse) {
  const sc = BACK.sc, v = lapse ? p.v * 12 : p.v, X = p.x0 + p.dir * v * (t - p.t0);
  return { X: lapse ? -1900 + ((((X + 1900) % 2400) + 2400) % 2400) : X, Y: BACK.Y, sc, facing: p.dir, look: PASS_LOOKS[p.look], pose: K.walkPose((v * Math.max(0, t - p.t0)) / (MH * sc), { lean: 0.04 }), passer: true, alpha: lapse ? 0.45 : 1 };
}
function keeper(t, X, ph) {
  const a = { who: 'K1', X, Y: BASE - 8, sc: 0.9, facing: 1, look: LOOK.K1, on: true, keeper: true };
  const cyc = ((t + ph) % 3.4) / 3.4, up = Math.sin(Math.PI * K.clamp(cyc / 0.7));
  a.pose = K.standPose({ lean: 0.02, hands: [mixP([0.08, -0.5], [0.18, -0.78], up * 0.6), mixP([0.12, -0.55], [0.26, -0.86], up)], headTilt: -0.1 * up + breathe(t, ph) });
  return a;
}

// ------------------------------------------------------------------ drawing helpers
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
const BAGCOL = ['#c9a062', '#d6b47a', '#b88a50'];
function handPt(a, i, useDrawn) {
  const s = a.screen.s, h = useDrawn && a.pose._hands ? a.pose._hands[i] : a.pose.hands[i];
  return [a.screen.sx + a.facing * h[0] * s, a.screen.sy + h[1] * s];
}
function drawActor(ctx, cam, a, P) {
  const [sx, sy, z] = S(cam, a.X, a.Y), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  if (sx < -s || sx > K.W + s || sy - s > K.H + 50 || sy < -50 || al <= 0.01) return;
  a.screen = { sx, sy, s, z };
  const shd = a.shade ? 0.28 : 0;
  const light = { dir: P.dir, rim: P.rim, rimA: P.rimA * (1 - 0.7 * shd), key: '#fff1da', keyA: 0.14 * (1 - shd), amb: '#2a1c14', ambA: shd + (a.passer || a.keeper ? 0.1 : 0) + (a.front ? 0.18 : 0), tex: 0.12 };
  castShadow(ctx, sx, sy, s, P, a);
  const sw = a.pose.mode === 'stand' && a.pose.sway ? a.pose.sway * 0.12 : 0;
  // a bag in the far hand is behind the body: drawn first
  if (a.bags && a.bags[0]) { const [hx, hy] = handPt(a, 0, false); for (let k = 0; k < a.bags[0]; k++) bag(ctx, hx - a.facing * k * s * 0.035, hy - s * 0.004 + k * s * 0.01, s, BAGCOL[k + 1], 0.95, -sw + k * 0.15 * a.facing); }
  K.figure(ctx, sx, sy, s, a.facing, a.pose, a.look, light, { shadowA: 0.42 * al, alpha: al });
  if (a.bags && a.bags[1]) { const [hx, hy] = handPt(a, 1, true); bag(ctx, hx, hy - s * 0.006, s, BAGCOL[0], 1, sw); }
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

// ------------------------------------------------------------------ the street and the courtyard (town layer, graded as a whole)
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
// date palms standing behind the walls; their fruit ripens and is picked again during the time-lapse
function fruitCol(t, P) {
  if (t >= SH.lapseA && t < SH.lapseB) {
    const y = ((phaseAt(t) - LAPSE_F[0]) / 0.95) % 1;
    return { col: K.stopsAt([[0, '#7a9a34'], [0.3, '#c9b23a'], [0.55, '#c0602a'], [0.75, '#7a3a22'], [0.85, '#7a3a22'], [1, '#7a9a34']], y), n: y > 0.82 && y < 0.95 ? 0 : 1 };
  }
  return { col: t < SH.lapseA ? '#7a9a34' : '#a0582a', n: 1 };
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
function bench(x, cam) {
  const [x0, yTop, z] = S(cam, BENCH.x0, GY - 12 - BENCH.h), [x1, yBot] = S(cam, BENCH.x1, GY - 6);
  if (x1 < -50 || x0 > K.W + 50) return;
  const [, yBack] = S(cam, 0, BASE + 4);
  x.fillStyle = '#b8936a'; x.beginPath(); x.moveTo(x0 + 10 * z, yBack); x.lineTo(x1 - 10 * z, yBack); x.lineTo(x1, yTop); x.lineTo(x0, yTop); x.closePath(); x.fill();
  const g = x.createLinearGradient(0, yTop, 0, yBot); g.addColorStop(0, '#c9a57c'); g.addColorStop(1, '#9c7852');
  x.fillStyle = g; x.beginPath(); x.roundRect(x0, yTop, x1 - x0, yBot - yTop, 4 * z); x.fill();
  x.fillStyle = '#dcbb92'; x.fillRect(x0, yTop - 3 * z, x1 - x0, 6 * z);
  x.strokeStyle = K.rgba('#5a3e26', 0.35); x.lineWidth = 2 * z;
  for (let k = 1; k < 5; k++) { const u = x0 + ((x1 - x0) * k) / 5; x.beginPath(); x.moveTo(u, yTop + 4 * z); x.lineTo(u + 3 * z, yBot); x.stroke(); }
  x.fillStyle = '#7a3a2e'; x.fillRect(x0 + 30 * z, yTop - 5 * z, (x1 - x0) - 60 * z, 7 * z);
  x.fillStyle = K.rgba('#f0dcb0', 0.6); for (let k = 0; k < 12; k++) x.fillRect(x0 + 36 * z + k * ((x1 - x0 - 72 * z) / 12), yTop - 4 * z, 3 * z, 5 * z);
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
// the palm-frond shade of the courtyard: trunk posts, a beam, a roof of fronds, its shadow on the wall and the ground
function arbor(x, cam, t, P) {
  const [ax0, , z] = S(cam, ARBOR.x0, 0), [ax1] = S(cam, ARBOR.x1, 0);
  if (ax1 < -50 || ax0 > K.W + 50) return;
  const [, yTop] = S(cam, 0, ARBOR.Y + ARBOR.top), [, yFoot] = S(cam, 0, ARBOR.Y), [, yWall] = S(cam, 0, BASE - 300);
  // the shade under the roof (wall and ground)
  const sg = x.createLinearGradient(0, yWall, 0, yFoot + 40 * z); sg.addColorStop(0, K.rgba('#2a1608', 0.38)); sg.addColorStop(0.8, K.rgba('#2a1608', 0.3)); sg.addColorStop(1, K.rgba('#2a1608', 0));
  x.fillStyle = sg; x.fillRect(ax0, yWall, ax1 - ax0, yFoot + 40 * z - yWall);
  // dappled sun through the fronds on the wall
  x.save(); x.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 26; i++) {
    const X = ARBOR.x0 + K.rnd(i, 601) * (ARBOR.x1 - ARBOR.x0), Y = BASE - 40 - K.rnd(i, 602) * 220, [dx, dy] = S(cam, X + 6 * Math.sin(t * 0.7 + i), Y);
    x.fillStyle = K.rgba('#ffd9a0', 0.08 * (1 - P.night)); x.beginPath(); x.ellipse(dx, dy, (10 + 14 * K.rnd(i, 603)) * z, (5 + 6 * K.rnd(i, 604)) * z, 0, 0, K.TAU); x.fill();
  }
  x.restore();
  // posts (palm trunks)
  for (let X = ARBOR.x0 + 30; X < ARBOR.x1; X += 345) {
    const [px] = S(cam, X, 0), w = 22 * z;
    const g = x.createLinearGradient(px - w, 0, px + w, 0); g.addColorStop(0, '#5a4028'); g.addColorStop(0.45, '#8a6a46'); g.addColorStop(1, '#4a3420');
    x.fillStyle = g; x.fillRect(px - w / 2, yTop, w, yFoot - yTop);
    x.strokeStyle = K.rgba('#2a1a0e', 0.35); x.lineWidth = 2 * z;
    for (let yy = yTop + 12 * z; yy < yFoot; yy += 16 * z) { x.beginPath(); x.moveTo(px - w / 2, yy); x.lineTo(px + w / 2, yy - 4 * z); x.stroke(); }
  }
  // the beam and the roof of fronds with their fringe
  x.fillStyle = '#6a4a2c'; x.fillRect(ax0 - 20 * z, yTop - 10 * z, ax1 - ax0 + 40 * z, 16 * z);
  const rg = x.createLinearGradient(0, yTop - 60 * z, 0, yTop); rg.addColorStop(0, '#7a6a3a'); rg.addColorStop(1, '#5a5028');
  x.fillStyle = rg; x.fillRect(ax0 - 30 * z, yTop - 54 * z, ax1 - ax0 + 60 * z, 46 * z);
  for (let X = ARBOR.x0 - 30; X < ARBOR.x1 + 30; X += 9) {
    const [fx] = S(cam, X, 0), L = (18 + 26 * K.rnd(X, 611)) * z, sw = Math.sin(t * 1.3 + X * 0.05) * 2 * z;
    x.strokeStyle = K.shade(K.mix('#6a6a32', '#8a7a44', K.rnd(X, 612)), -0.1 * P.night); x.lineWidth = 3 * z;
    x.beginPath(); x.moveTo(fx, yTop - 50 * z + 30 * K.rnd(X, 613) * z); x.quadraticCurveTo(fx + 3 * z, yTop - 10 * z, fx + sw, yTop + L - 10 * z); x.stroke();
  }
}
function mats(x, cam) {
  for (const [m0, m1] of [[4380, 4800], [5240, 5760]]) {
    const [mx0, my, mz] = S(cam, m0, BASE + 52), [mx1] = S(cam, m1, BASE + 52);
    x.fillStyle = '#9a6a3a'; x.fillRect(mx0, my - 4 * mz, mx1 - mx0, 12 * mz);
    x.fillStyle = K.rgba('#e8c890', 0.5); for (let k = 0; k < 24; k++) x.fillRect(mx0 + k * (mx1 - mx0) / 24, my - 2 * mz, 3 * mz, 8 * mz);
  }
}
// the chest of money bags and the sacks
function chestProp(x, cam, t) {
  const [cx0, cy, z] = S(cam, CHEST.X, CHEST.Y), [cx1] = S(cam, CHEST.X + CHEST.w, CHEST.Y), h = CHEST.h * z;
  if (cx1 < -80 || cx0 > K.W + 180) return;
  // sacks of grain to the right
  for (let s = 0; s < 3; s++) {
    const [sx, sy] = S(cam, CHEST.X + CHEST.w + 40 + s * 62, CHEST.Y - 6 + (s % 2) * 8), sh = (64 + 10 * (s % 2)) * z, sw = 30 * z;
    x.fillStyle = K.shade('#c8a878', (K.rnd(s, 621) - 0.5) * 0.18);
    x.beginPath(); x.moveTo(sx - sw, sy); x.quadraticCurveTo(sx - sw * 1.25, sy - sh * 0.7, sx - sw * 0.4, sy - sh); x.lineTo(sx + sw * 0.4, sy - sh); x.quadraticCurveTo(sx + sw * 1.25, sy - sh * 0.7, sx + sw, sy); x.closePath(); x.fill();
    x.strokeStyle = '#7a5a34'; x.lineWidth = 3 * z; x.beginPath(); x.moveTo(sx - sw * 0.5, sy - sh * 0.86); x.lineTo(sx + sw * 0.5, sy - sh * 0.86); x.stroke();
  }
  // the chest: lid open against the wall, money bags inside
  x.fillStyle = '#5a3a22'; x.beginPath(); x.moveTo(cx0 + 4 * z, cy - h); x.lineTo(cx1 - 4 * z, cy - h); x.lineTo(cx1 - 10 * z, cy - h - 52 * z); x.lineTo(cx0 + 10 * z, cy - h - 52 * z); x.closePath(); x.fill();
  for (let k = 0; k < 5; k++) bag(x, cx0 + (16 + k * 21) * z, cy - h - (16 + (k % 2) * 6) * z, 300 * z, BAGCOL[k % 3], 0.95, (k - 2) * 0.12);
  const g = x.createLinearGradient(0, cy - h, 0, cy); g.addColorStop(0, '#8a5a34'); g.addColorStop(1, '#5e3a22');
  x.fillStyle = g; x.fillRect(cx0, cy - h, cx1 - cx0, h);
  x.fillStyle = '#c9a052'; for (const u of [0.08, 0.92]) x.fillRect(cx0 + (cx1 - cx0) * u - 3 * z, cy - h, 6 * z, h);
  x.fillRect(cx0, cy - h * 0.55, cx1 - cx0, 4 * z);
  x.fillStyle = K.rgba('#000000', 0.3); x.fillRect(cx0, cy - 6 * z, cx1 - cx0, 6 * z);
}
const FG = [[-1900, 'jar'], [-1150, 'palm'], [-700, 'jar'], [-200, 'palm'], [350, 'jar'], [900, 'palm']];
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
// coins falling from the giver's hand into the cupped hands (the illustration)
function coins(ctx, cam, t, G) {
  const L = T;
  if (!G.on || !G.screen || t < L.hand + 0.95 || t > L.hand + 3.0) return;
  const [hx, hy] = handPt(G, 1, true), R = { X: POOR.X, Y: GY - 4, sc: 0.98 }, cup = poorHands(R), [, cy] = S(cam, cup[0], cup[1]);
  const s = G.screen.s;
  for (let k = 0; k < 7; k++) {
    const b = L.hand + 0.5 + k * 0.28, age = t - b, fall = cy - hy - s * 0.02;
    if (age < 0) continue;
    const y = Math.min(hy + 0.5 * 2200 * (s / 360) * age * age, hy + fall), landed = y >= hy + fall - 0.5;
    const x0 = hx + (K.rnd(k, 631) - 0.5) * s * 0.02, r = s * 0.011, spin = Math.abs(Math.cos(age * 14 + k));
    if (landed && age > 0.9) continue;
    ctx.save(); ctx.fillStyle = '#e8c45a'; ctx.beginPath(); ctx.ellipse(x0, y, r, r * (landed ? 0.45 : 0.25 + 0.75 * spin), 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = '#fff2b8'; ctx.beginPath(); ctx.ellipse(x0 - r * 0.3, y - r * 0.15, r * 0.3, r * 0.2, 0, 0, K.TAU); ctx.fill(); ctx.restore();
    K.glow(ctx, x0, y, s * 0.03, '#ffe08a', 0.5 * (1 - K.clamp(age - 0.5)));
  }
}

// ------------------------------------------------------------------ rendering one shot (camera) at time t
function renderShot(ctx, t, cam, sh) {
  if (sh.insert === 'dates') return drawDates(ctx, t, sh);
  if (sh.insert === 'hands') return drawHands(ctx, t, sh);
  const st = sh.story ? sh.story(t) : t;
  const P = tod(t);
  cam.lapse = !!sh.lapse;
  sky(ctx, t, P, cam);
  const q = cam.dof ? 0.25 : 0;
  if (q) soft(ctx, q, (c) => { far(c, cam, P); midTown(c, cam, t, P); });
  else { far(ctx, cam, P); midTown(ctx, cam, t, P); }
  const x = TLX;
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, K.W, K.H);
  const street = (c) => {
    ground(c, cam, t, P);
    bigPalm(c, cam, t, P, -1010, BASE - 30, 640, 1); bigPalm(c, cam, t, P, 4280, BASE - 40, 600, 2); bigPalm(c, cam, t, P, 5980, BASE - 40, 660, 3);
    facades(c, cam); shopProps(c, cam, t, P); bench(c, cam); arbor(c, cam, t, P); mats(c, cam);
  };
  if (q) soft(x, q, street); else street(x);
  const items = [];
  const inStreet = st < SH.lapseB;
  if (inStreet) {
    if (!q) for (const p of PASSERS) items.push(passerState(p, t, sh.lapse));
    if (!q && !sh.lapse) items.push(keeper(t, -520, 0.3), keeper(t, 60, 1.7));
    if (sh.lapse) {                                   // the days race: each evening Hakim sits a moment on his bench
      const ph = phaseAt(t), f = ph % 1, al = K.sstep(0.6, 0.66, f) * (1 - K.sstep(0.78, 0.84, f));
      if (al > 0.02) items.push({ who: 'Hg', X: HOME.x0 + 340, Y: GY - 12, sc: 1, facing: 1, look: HLOOK[ph > 1.5 ? 1 : 0], alpha: 0.85 * al, on: true,
        pose: K.sitPose({ seat: 0.13, lean: 0.06, hands: [[0.16, -0.3], [0.2, -0.32]], headTilt: 0.05 }) });
    }
  } else if (st < SH.endA) {
    items.push({ prop: chestProp, Y: CHEST.Y });
    CROWD.forEach((c, i) => { const a = crowdState(c, i, st); if (a.on) items.push(a); });
  }
  let G = null;
  for (const f of [stateH, stateAB, stateU, stateG, stateR]) { const a = f(st); if (a.on) { items.push(a); if (a.who === 'G') G = a; } }
  items.sort((p, q2) => p.Y - q2.Y);
  const main = (a) => a.who === 'H' || a.who === 'AB' || a.who === 'U' || a.who === 'G' || a.who === 'R';
  for (const a of items) {
    if (a.prop) { if (q) soft(x, 0.5, (c) => a.prop(c, cam, t)); else a.prop(x, cam, t); continue; }
    if (q && !main(a)) { soft(x, 0.5, (c) => drawActor(c, cam, a, P)); continue; }
    drawActor(x, cam, a, P);
  }
  if (G) coins(x, cam, st, G);
  dust(x, cam, t, P);
  foreground(x, cam, t, P);
  gradeLayer(P.grade);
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
// the insert: fresh green dates glistening in the morning sun (the picture of «خضر حلو»)
function drawDates(ctx, t, sh) {
  const u = K.prog(t, sh.a, sh.b), z = 1.0 + 0.08 * K.ease.inOutSine(u);
  const g = ctx.createLinearGradient(0, 0, 0, K.H); g.addColorStop(0, '#4f82be'); g.addColorStop(0.5, '#9fc0da'); g.addColorStop(1, '#e9dcb8');
  ctx.fillStyle = g; ctx.fillRect(0, 0, K.W, K.H);
  K.glow(ctx, 170, 260, 700, '#fff0c8', 0.85);
  K.rays(ctx, 170, 260, 1700, '#fff2cc', 0.07, t, { n: 12, spread: 1.3, dir: 0.95, width: 0.05, seed: 7 });
  // the palm crown and far palms, out of focus
  soft(ctx, 0.2, (c) => {
    c.save(); c.translate(540, 960); c.scale(z, z); c.translate(-540, -960);
    for (let f = 0; f < 5; f++) { c.save(); c.translate(500 + f * 40, -40); c.rotate(-0.4 + f * 0.62 + 0.03 * Math.sin(t * 0.9 + f)); c.globalAlpha = 0.9; c.drawImage(FRONDS[f % 3], -40, -150, 1500, 960); c.restore(); }
    c.restore();
  });
  // the bunch, close, swaying slightly in the breeze
  ctx.save(); ctx.translate(540, 960); ctx.scale(z, z); ctx.translate(-540, -960);
  ctx.translate(520, -40); ctx.rotate(0.04 + 0.02 * Math.sin(t * 1.1)); ctx.drawImage(BUNCH, -560, 0, 1120, 1618);
  ctx.restore();
  // glints on the wet skins
  for (let k = 0; k < 18; k++) {
    const gx = 160 + K.rnd(k, 641) * 760, gy = 520 + K.rnd(k, 642) * 1000, tw = Math.pow(0.5 + 0.5 * Math.sin(t * (2.2 + K.rnd(k, 643) * 2) + k * 2.1), 6);
    K.glow(ctx, gx, gy, 24, '#fffbe0', 0.85 * tw);
  }
  K.motes(ctx, t, { n: 34, y0: 150, y1: 1800, col: '#fff3d0', a: 0.5, r: [1.2, 3.2], rise: 8, seed: 31, sway: 40 });
  soft(ctx, 0.2, (c) => { c.save(); c.translate(-120, 1720 + 20 * Math.sin(t * 0.8)); c.rotate(-0.5); c.globalAlpha = 0.95; c.drawImage(FRONDS[2], 0, -300, 1500, 960); c.restore(); });
}
// the insert of the saying «اليد العليا خير من اليد السفلى»: the giver's hand above releases coins into the cupped hands
// of the poor man below (ordinary men of the market; nothing else in the picture)
function capsuleP(ctx, a, b, w) { ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
function upperHand(ctx, open, P) {
  // local frame: wrist at 0, +x towards the fingers, +y = the palm side (down); unit = hand length. Seen from the thumb side.
  const skin = LOOK.G.skin, dk = K.shade(skin, -0.24), lt = K.shade(skin, 0.2), line = K.rgba('#5a2e18', 0.55);
  // the rolled sleeve and the forearm
  ctx.fillStyle = K.shade(LOOK.G.robe, -0.05); ctx.beginPath(); ctx.moveTo(-1.9, -0.32); ctx.lineTo(-0.95, -0.24); ctx.lineTo(-0.9, 0.25); ctx.lineTo(-1.9, 0.36); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.shade(LOOK.G.robe, 0.14); ctx.beginPath(); ctx.roundRect(-1.08, -0.27, 0.2, 0.56, 0.07); ctx.fill();
  ctx.fillStyle = skin; ctx.beginPath(); ctx.moveTo(-0.9, -0.18); ctx.quadraticCurveTo(-0.45, -0.19, 0, -0.14); ctx.lineTo(0.02, 0.15); ctx.quadraticCurveTo(-0.45, 0.21, -0.9, 0.21); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.rgba('#000000', 0.1); ctx.beginPath(); ctx.moveTo(-0.9, 0.09); ctx.quadraticCurveTo(-0.45, 0.13, 0.02, 0.07); ctx.lineTo(0.02, 0.15); ctx.quadraticCurveTo(-0.45, 0.21, -0.9, 0.21); ctx.closePath(); ctx.fill();
  // the back of the hand and the four fingers as one mitten (they bend down at the knuckles as the coins are let go)
  ctx.fillStyle = skin; ctx.beginPath(); ctx.moveTo(-0.02, -0.14); ctx.quadraticCurveTo(0.24, -0.2, 0.48, -0.12); ctx.lineTo(0.5, 0.17); ctx.quadraticCurveTo(0.24, 0.2, 0.0, 0.16); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.translate(0.46, 0.02); ctx.rotate(0.15 + 0.38 * open);
  ctx.fillStyle = skin; ctx.beginPath(); ctx.moveTo(-0.04, -0.14); ctx.quadraticCurveTo(0.22, -0.15, 0.42, -0.06); ctx.quadraticCurveTo(0.5, -0.02, 0.48, 0.05);
  ctx.quadraticCurveTo(0.45, 0.13, 0.36, 0.13); ctx.quadraticCurveTo(0.18, 0.16, -0.04, 0.15); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = line; ctx.lineWidth = 0.012; ctx.lineCap = 'round';
  for (const [y0, y1] of [[-0.07, -0.04], [0.0, 0.02], [0.07, 0.08]]) { ctx.beginPath(); ctx.moveTo(0.02, y0); ctx.quadraticCurveTo(0.24, y0 + 0.005, 0.44, y1); ctx.stroke(); }
  ctx.fillStyle = lt; for (const [nx, ny] of [[0.43, -0.04], [0.45, 0.03], [0.42, 0.095]]) { ctx.beginPath(); ctx.ellipse(nx, ny, 0.03, 0.018, 0.3, 0, K.TAU); ctx.fill(); }
  ctx.restore();
  ctx.fillStyle = lt; ctx.beginPath(); ctx.ellipse(0.22, -0.12, 0.2, 0.03, -0.1, 0, K.TAU); ctx.fill();
  for (const kx of [0.36, 0.42, 0.47]) { ctx.fillStyle = K.rgba('#000000', 0.08); ctx.beginPath(); ctx.arc(kx, -0.11 + (kx - 0.36) * 0.4, 0.025, 0, K.TAU); ctx.fill(); }
  // the thumb, nearest to us, along the underside
  ctx.save(); ctx.translate(0.12, 0.13); ctx.rotate(0.42 + 0.2 * open);
  ctx.fillStyle = K.shade(skin, 0.06); ctx.beginPath(); ctx.moveTo(0, -0.06); ctx.quadraticCurveTo(0.2, -0.08, 0.34, -0.03); ctx.quadraticCurveTo(0.42, 0.0, 0.36, 0.05); ctx.quadraticCurveTo(0.2, 0.08, 0, 0.07); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = line; ctx.lineWidth = 0.01; ctx.stroke();
  ctx.fillStyle = lt; ctx.beginPath(); ctx.ellipse(0.33, -0.01, 0.03, 0.02, 0, 0, K.TAU); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = K.rgba(P.rim, 0.55 * P.rimA); ctx.lineWidth = 0.02; ctx.beginPath(); ctx.moveTo(-0.9, -0.19); ctx.quadraticCurveTo(-0.45, -0.2, 0.02, -0.15); ctx.quadraticCurveTo(0.26, -0.21, 0.48, -0.13); ctx.stroke();
}
function cupHands(ctx, pile, P) {
  // local frame: the cup's centre at 0; fingertips towards the left (the giver), wrists to the right, thumbs on top;
  // two open palms side by side, seen from the side and a little above
  const skin = K.shade(LOOK.R.skin, 0.1), dk = K.shade(skin, -0.25), inner = K.mix(skin, '#f2c6a6', 0.55), line = K.rgba('#4a2414', 0.5);
  for (const [ox, oy, sh] of [[0.06, 0.08, -0.12], [0, 0, 0]]) {
    ctx.fillStyle = K.shade(skin, sh); ctx.beginPath(); ctx.moveTo(0.3 + ox, 0.1 + oy); ctx.lineTo(0.58 + ox, -0.02 + oy); ctx.lineTo(1.2 + ox, 0.85 + oy); ctx.lineTo(0.92 + ox, 1.0 + oy); ctx.closePath(); ctx.fill();
    ctx.fillStyle = K.shade(LOOK.R.robe, sh); ctx.beginPath(); ctx.moveTo(0.78 + ox, 0.6 + oy); ctx.lineTo(1.08 + ox, 0.47 + oy); ctx.lineTo(1.9 + ox, 1.5 + oy); ctx.lineTo(1.4 + ox, 1.75 + oy); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = K.shade(LOOK.R.robe, 0.22); ctx.save(); ctx.translate(1.16, 0.95); ctx.rotate(0.9); ctx.fillRect(-0.09, -0.07, 0.18, 0.14); ctx.restore();
  // the outer side of the palms (the bowl)
  const g = ctx.createLinearGradient(0, -0.1, 0, 0.4); g.addColorStop(0, skin); g.addColorStop(1, dk);
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-0.5, -0.06); ctx.bezierCurveTo(-0.52, 0.2, -0.28, 0.36, 0.02, 0.35); ctx.bezierCurveTo(0.34, 0.34, 0.54, 0.18, 0.58, -0.04); ctx.closePath(); ctx.fill();
  // the inside of the palms, and the coins in them
  ctx.fillStyle = inner; ctx.beginPath(); ctx.ellipse(0.04, -0.05, 0.5, 0.11, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.rgba('#a0603a', 0.35); ctx.lineWidth = 0.01;
  ctx.beginPath(); ctx.moveTo(-0.2, -0.07); ctx.quadraticCurveTo(0.0, -0.02, 0.2, -0.08); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-0.1, -0.12); ctx.quadraticCurveTo(0.1, -0.08, 0.28, -0.12); ctx.stroke();
  for (let k = 0; k < pile; k++) {
    const cx = -0.14 + (k % 4) * 0.1 + (K.rnd(k, 651) - 0.5) * 0.05, cy = -0.04 - Math.floor(k / 4) * 0.028 + (K.rnd(k, 652) - 0.5) * 0.025;
    ctx.fillStyle = '#c9952e'; ctx.beginPath(); ctx.ellipse(cx, cy + 0.008, 0.05, 0.02, 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = '#f2cf62'; ctx.beginPath(); ctx.ellipse(cx, cy, 0.05, 0.018, 0, 0, K.TAU); ctx.fill();
  }
  // the fingers of both hands curling up at the left end (eight fingertips in two rows), the crease between the hands
  for (let r = 0; r < 2; r++) for (let k = 0; k < 4; k++) {
    const fx = -0.47 - 0.06 * r + k * 0.012, fy = -0.16 + k * 0.075 + r * 0.03, col = r ? K.shade(skin, -0.12) : skin;
    ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(fx, fy, 0.075, 0.042, 0.35, 0, K.TAU); ctx.fill();
    ctx.strokeStyle = line; ctx.lineWidth = 0.008; ctx.beginPath(); ctx.ellipse(fx, fy, 0.075, 0.042, 0.35, Math.PI * 0.2, Math.PI * 1.1); ctx.stroke();
    if (!r) { ctx.fillStyle = K.shade(skin, 0.22); ctx.beginPath(); ctx.ellipse(fx - 0.04, fy - 0.012, 0.022, 0.014, 0.35, 0, K.TAU); ctx.fill(); }
  }
  ctx.strokeStyle = line; ctx.lineWidth = 0.012; ctx.beginPath(); ctx.moveTo(-0.06, 0.08); ctx.quadraticCurveTo(-0.02, 0.22, 0.02, 0.35); ctx.stroke();
  // the two thumbs lying along the rim
  for (const [y, sh] of [[-0.17, -0.08], [-0.11, 0.04]]) {
    ctx.fillStyle = K.shade(skin, sh); ctx.beginPath(); ctx.moveTo(0.56, y + 0.05); ctx.quadraticCurveTo(0.36, y + 0.06, 0.22, y + 0.02); ctx.quadraticCurveTo(0.17, y - 0.015, 0.22, y - 0.035); ctx.quadraticCurveTo(0.38, y - 0.04, 0.56, y - 0.02); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = line; ctx.lineWidth = 0.008; ctx.stroke();
  }
  ctx.strokeStyle = K.rgba(P.rim, 0.45 * P.rimA); ctx.lineWidth = 0.016; ctx.beginPath(); ctx.moveTo(-0.5, -0.06); ctx.bezierCurveTo(-0.52, 0.2, -0.28, 0.36, 0.02, 0.35); ctx.stroke();
}
function drawHands(ctx, t, sh) {
  const L = T, u = K.prog(t, sh.a, sh.b), z = 1 + 0.06 * K.ease.inOutSine(u), P = tod(t);
  const cam = look(2075, GY - 0.82 * MH, 2.4, 920); cam.hz = cam.hy + (-40 - cam.y) * cam.z;
  sky(ctx, t, P, cam);
  soft(ctx, 0.2, (c) => { ground(c, cam, t, P); facades(c, cam); shopProps(c, cam, t, P); });
  ctx.fillStyle = K.rgba('#2a1a10', 0.18); ctx.fillRect(0, 0, K.W, K.H);
  K.glow(ctx, 300, 420, 700, '#ffe2b0', 0.35);
  ctx.save(); ctx.translate(540, 1000); ctx.scale(z, z); ctx.translate(-540, -1000 + 24 * u);
  // the coins: let go one after another from the giver's fingers, falling into the cupped hands
  const t0 = L.hand + 1.0, n = 8, open = io(t, t0 - 0.25, t0 + 0.1) * (1 - 0.5 * io(t, t0 + 2.0, t0 + 2.4));
  const W = [330, 700], A = 0.38, U = 380, rel = [W[0] + U * (Math.cos(A) * 0.86 - Math.sin(A) * 0.22), W[1] + U * (Math.sin(A) * 0.86 + Math.cos(A) * 0.22)];
  const C = [650, 1260 - 14 * io(t, t0 - 0.6, t0)], U2 = 360, rimY = C[1] - 0.05 * U2;
  let pile = 0;
  const falling = [];
  for (let k = 0; k < n; k++) {
    const b = t0 + k * 0.24, age = t - b;
    if (age < 0) continue;
    const fall = rimY - rel[1], tf = Math.sqrt((2 * fall) / 3000);
    if (age >= tf) { pile++; continue; }
    falling.push([rel[0] + (K.rnd(k, 661) - 0.5) * 30 + age * 60 * (K.rnd(k, 662) - 0.3), rel[1] + 0.5 * 3000 * age * age, age]);
  }
  ctx.save(); ctx.translate(C[0], C[1]); ctx.scale(U2, U2); cupHands(ctx, Math.min(pile, 8), P); ctx.restore();
  for (const [cx, cy, age] of falling) {
    const r = 15, spin = Math.abs(Math.cos(age * 16));
    ctx.fillStyle = '#e8c45a'; ctx.beginPath(); ctx.ellipse(cx, cy, r, r * (0.2 + 0.8 * spin), age * 3, 0, K.TAU); ctx.fill();
    ctx.fillStyle = '#fff2b8'; ctx.beginPath(); ctx.ellipse(cx - 4, cy - 2, 4, 3, 0, 0, K.TAU); ctx.fill();
    K.glow(ctx, cx, cy, 40, '#ffe08a', 0.5);
  }
  ctx.save(); ctx.translate(W[0] + 6 * Math.sin(t * 1.3), W[1] + 4 * Math.sin(t * 1.7)); ctx.rotate(A); ctx.scale(U, U); upperHand(ctx, open, P); ctx.restore();
  ctx.restore();
  K.motes(ctx, t, { n: 26, y0: 200, y1: 1700, col: '#fff0d0', a: 0.4, r: [1.2, 3], rise: 6, seed: 29, sway: 40 });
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

// ------------------------------------------------------------------ labels: captions above the speakers, or narration at the top
function headPoint(a, cam) {
  const [x, y, z] = S(cam, a.X, a.Y), s = MH * z * (a.sc || 1), sit = a.pose && a.pose.mode === 'sit';
  return [x + (Math.sign(a.facing) || 1) * 0.02 * s, y - (sit ? 0.66 : 1.0) * s - 28];
}
const clampY = (y) => K.clamp(y, 330, 1450);
function labelAt(key, t) {
  const cam = camAt(t), st = storyAt(t);
  const H = stateH(st), hp = headPoint(H, cam);
  if (key === 'ask' || key === 'gave' || key === 'again') return [K.clamp(hp[0], 260, 820), clampY(hp[1])];
  if (key === 'green' || key === 'hand') return [540, 380];
  if (key === 'oath' || key === 'no1' || key === 'no2') return [K.clamp(hp[0], 260, 820), clampY(hp[1])];
  if (key === 'bakr') { const q = headPoint(stateAB(st), cam); return [(hp[0] + q[0]) / 2, clampY(Math.min(hp[1], q[1]) - 6)]; }
  if (key === 'umar') { const q = headPoint(stateU(st), cam); return [(hp[0] + q[0]) / 2, clampY(Math.min(hp[1], q[1]) - 6)]; }
  if (key === 'offer') { const q = headPoint(stateU(st), cam); return [K.clamp(q[0], 300, 780), clampY(q[1])]; }
  if (key === 'never' || key === 'until') return [540, 420];
  return null;
}

export default {
  style: 'story_town', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 250, bottom: 900 }, hookBias: 0.12,
  endRegion: { top: 230, bottom: 1300 }, endBias: 0.2,
  scrim: 0.4, vignette: 0.5, grain: 0.045,
};
