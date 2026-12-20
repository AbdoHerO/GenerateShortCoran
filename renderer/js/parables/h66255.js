// h66255 «لا يشكر الله من لا يشكر الناس» : STORY EPISODE (a SAYING: everyday situations, no named people, no claimed
// historical event). Built only from the hadith and its HadeethEnc explanation: «لا يشكر الله عادةً من لا يشكر الناس على
// المعروف والجميل الذي صنعوه له … من طبعه وعادته كفران نعمة الناس وترك شكرهم، سيكون من عادته كفر نعمة الله والتقصير في شكره
// عليها» (+ benefits: «أهمية شكر الناس على المعروف»، «شكر الناس من شكر الله تعالى»).
// The film, in order:
//   0   cover: at the water-seller's stall, A (his basket on his shoulder) thanks B, his hand on his chest;
//   1   morning market: A walks through the lane with a heavy basket of pomegranates; B keeps his water stall;
//   2   A trips on a stone: the basket falls, the pomegranates roll over the street;
//   3   B leaves his stall, kneels with him, they gather the fruit; together they lift the basket onto A's shoulder
//       (a kindness: المعروف);
//   4   A turns to B, his hand on his chest, and bows his head (he thanks him); B answers in kind; A goes on his way;
//   5   noon: a dusty traveller (C) stops at the stall; B pours him water; C drinks, sets the cup down and walks off
//       without a word or a gesture; B watches him go (label «من لا يشكر الناس»);
//   6   time-lapse: the day goes down over the market;
//   7   night, at his door: A breaks open a pomegranate from his basket, eats, then raises his hands in supplication
//       (label: the whole saying «لا يشكر الله من لا يشكر الناس»);
//   8   pull back over the night town (the hadith page and the source come over this shot).
// Adult men only, faceless. A = sand robe, brown cloak, white turban; B = green robe, apron, cap; C = grey-violet robe,
// red head cloth, a bundle. Nothing for Allah (no light or sign from the sky: only the man's own raised hands and the
// verbatim caption), never the Prophet ﷺ, nothing of the unseen. No text in this file: every string comes from render_data.
const MH = 360, GY = 300, BASE = 236, PS = 2;
const BACK = { Y: BASE + 14, sc: 0.74 }, INSIDE = { Y: BASE - 8, sc: 0.9 };
const STEP = 0.31;
let K, D, TL, TLX, MSK, MSKX, FZ, FZX, LO, LOX, FZ_KEY = -1, CUR_T = 0;
const WALKS = {}, SPR = [], WINS = [];
let MID = [], FARP = [], CLOUD = [];

// ------------------------------------------------------------------ characters
const LOOK = {
  A: { skin: '#c99a74', beard: '#1e1611', robe: '#d6c08f', robe2: '#7a4e2e', cloak: true, wrap: '#f8f3e8', wrapStyle: 'turban', trousers: '#6b5a48' },
  B: { skin: '#b98760', beard: '#5a3c28', robe: '#3f6e5e', wrap: '#efe8da', wrapStyle: 'cap', trousers: '#3a3a48', apron: '#cbb48a', rolled: true },
  C: { skin: '#b4886a', beard: '#2a2018', robe: '#7a6a8a', wrap: '#b85a3e', wrapStyle: 'ghutra', trousers: '#4a4450', bundle: '#6e5a44' },
  K1: { skin: '#c09272', beard: '#3a2c22', robe: '#a8835a', wrap: '#e8e0d0', wrapStyle: 'cap', trousers: '#5a4a3c', rolled: true },
};
const PASS_LOOKS = [
  { skin: '#c09272', beard: '#3a2c22', robe: '#a8937a', wrap: '#e8e0d0', wrapStyle: 'turban', trousers: '#5a4a3c' },
  { skin: '#b88a66', beard: '#2c241e', robe: '#7f8b78', wrap: '#ddd6c6', wrapStyle: 'cap', trousers: '#4a4a40' },
  { skin: '#c49a78', beard: '#4a3a2e', robe: '#b6a184', robe2: '#6d5a48', cloak: true, wrap: '#efe8da', wrapStyle: 'turban', trousers: '#5a4a3c' },
  { skin: '#b4865f', beard: '#2a2018', robe: '#9a6a5a', wrap: '#e4dccb', wrapStyle: 'cap', trousers: '#4c4450' },
  { skin: '#bf9070', beard: '#3c3026', robe: '#9c8062', wrap: '#e9e2d2', wrapStyle: 'turban', trousers: '#54463a', bundle: '#6e5a44' },
];
const PASSERS = [
  { x0: -2600, v: 86, dir: 1, look: 0 }, { x0: -900, v: 80, dir: 1, look: 1 }, { x0: 200, v: 76, dir: -1, look: 2 },
  { x0: -300, v: 92, dir: -1, look: 3 }, { x0: 1100, v: 84, dir: -1, look: 4 }, { x0: -1800, v: 78, dir: 1, look: 2 },
  { x0: 1900, v: 88, dir: -1, look: 0 }, { x0: -3300, v: 90, dir: 1, look: 3 },
];
const PASS_ON = (t) => t >= 5.0 && t < 41.0 && !(t >= 13.0 && t < 26.2) && !(t >= 31.0 && t < 33.2);
// passers' clock: during the time-lapse they hurry by (time runs faster)
function passT(t) { return t < LAPSE.a ? t : LAPSE.a + (Math.min(t, LAPSE.b) - LAPSE.a) * 7; }

// ------------------------------------------------------------------ the market lane (world X) and A's house
const FACS = [
  { x0: -2420, w: 420, h: 500, col: '#d2b18a', par: 'flat', seed: 30, wins: [[100, -380, 'arch'], [320, -380, 'arch']], door: { x: 160, w: 96, h: 180, k: 'wood', col: '#7a5236' } },
  { x0: -2000, w: 620, h: 540, col: '#d4b088', par: 'crenel', seed: 32, kind: 'shop', open: [40, 580], openH: 290, awn: ['#a8382e', '#efe4cc'], wins: [[130, -450, 'arch'], [310, -455, 'lattice', 150, 110], [490, -450, 'arch']] },
  { x0: -1380, w: 400, h: 600, col: '#cfa77c', par: 'flat', seed: 33, wins: [[200, -440, 'lattice', 160, 130], [80, -200, 'slit'], [320, -200, 'slit']], door: { x: 150, w: 100, h: 190, k: 'wood', col: '#6d4a30' } },
  { x0: -980, w: 600, h: 520, col: '#dcc09a', par: 'round', seed: 34, kind: 'shop', open: [40, 560], openH: 280, awn: ['#2f6a5a', '#efe4cc'], wins: [[150, -420, 'arch'], [450, -420, 'arch']] },
  { x0: -380, w: 420, h: 470, col: '#caa47e', par: 'flat', seed: 36, wins: [[100, -340, 'arch'], [300, -340, 'arch']], door: { x: 160, w: 92, h: 180, k: 'wood', col: '#5e6a4a' } },
  { x0: 40, w: 560, h: 560, col: '#cfae86', par: 'crenel', seed: 35, kind: 'shop', open: [40, 520], openH: 290, awn: ['#c48a2e', '#f2e8d0'], wins: [[280, -460, 'lattice', 170, 120]] },
  { x0: 600, w: 440, h: 430, col: '#d9bc98', par: 'round', seed: 37, wins: [[110, -300, 'square'], [330, -300, 'square']], door: { x: 175, w: 100, h: 190, k: 'wood', col: '#865c3a' } },
  { x0: 1040, w: 460, h: 500, col: '#d6b48e', par: 'crenel', seed: 38, wins: [[110, -360, 'arch'], [350, -360, 'arch']], door: { x: 180, w: 100, h: 190, k: 'wood', col: '#7a5236' } },
  { x0: 1500, w: 520, h: 236, col: '#cba882', par: 'round', seed: 39, kind: 'wall' },
  { x0: 2020, w: 520, h: 520, col: '#d6b48e', par: 'crenel', seed: 40, kind: 'homeA', plant: true, wins: [[100, -390, 'arch', 0, 0, '#5a4a2e'], [420, -390, 'arch', 0, 0, '#5a4a2e'], [260, -455, 'lattice', 130, 96]], door: { x: 204, w: 112, h: 226, k: 'wood', col: '#6a4a2c' } },
  { x0: 2540, w: 440, h: 480, col: '#cfa985', par: 'flat', seed: 41, wins: [[220, -380, 'lattice', 170, 140], [90, -200, 'slit']], door: { x: 300, w: 96, h: 184, k: 'wood', col: '#6d4a30' } },
  { x0: 2980, w: 420, h: 520, col: '#d2b08a', par: 'round', seed: 42, wins: [[110, -380, 'square'], [290, -380, 'square']], door: { x: 150, w: 100, h: 190, k: 'wood', col: '#7a5236' } },
];
const SHOPS = FACS.filter((f) => f.kind === 'shop');
const STALL = { x0: -790, x1: -520, Y: GY - 30, h: 0.36 * MH };     // B's water stall (counter with jars and cups)
const BENCH = { x0: 2080, x1: 2440, h: 0.13 * MH };                // the stone bench by A's door
const TRIP = -470, BASKET_G = { X: -385, Y: GY + 10 };              // where A trips; where the basket lies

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
const LAPSE = { a: 37.2, b: 41.0 };
const DAYKF = [[0, TOD.morning2], [5.0, TOD.morning2], [22, TOD.morning2], [27.6, TOD.noon], [LAPSE.a, TOD.noon], [38.3, TOD.after2], [39.3, TOD.sunset], [40.2, TOD.dusk], [41.0, TOD.night], [70, TOD.night]];
function tod(t) { return K.palAt(t, DAYKF); }

// ------------------------------------------------------------------ shots
const look = (X, Y, z, sy, sx = 540, extra = {}) => ({ x: X, y: Y, z, hy: sy, cx: sx, ...extra });
const kk = (t, kf) => K.keys(t, kf, K.ease.inOutSine);
const SHOTS = [
  // 0 cover: the thanks at the stall (a slowed moment of shot 4)
  { a: 0, b: 5.0, cam: (t) => look(K.lerp(-390, -384, t / 5), GY - 0.55 * MH, K.lerp(1.74, 1.82, K.ease.inOutSine(t / 5)), 1300) },
  // 1a the market in the morning: wide
  { a: 5.0, b: 9.0, fade: 0.9, cam: (t) => look(kk(t, [[5, -1240], [9, -1120]]), GY, kk(t, [[5, 0.74], [9, 0.86]]), 1680) },
  // 1b travelling with A and his heavy basket
  { a: 9.0, b: 13.0, cam: (t) => { const X = wX('A', t); return look(X + 140 + 12 * Math.sin(t * 0.7), GY - 0.1 * MH, 1.12, 1600, 540, { fg: 1 }); } },
  // 2a he trips: the basket falls
  { a: 13.0, b: 14.5, cam: (t) => look(K.lerp(-430, -420, K.prog(t, 13, 14.5)), GY - 0.25 * MH, K.lerp(1.42, 1.5, K.prog(t, 13, 14.5)), 1430) },
  // 2b close: the pomegranates on the ground, A's hands
  { a: 14.5, b: 16.0, cam: (t) => look(K.lerp(-410, -400, K.prog(t, 14.5, 16)), GY - 0.06 * MH, K.lerp(2.5, 2.65, K.ease.inOutSine(K.prog(t, 14.5, 16))), 1250, 540, { dof: 5 }) },
  // 3a B comes round his stall and kneels with him: they gather the fruit
  { a: 16.0, b: 20.0, cam: (t) => look(kk(t, [[16, -470], [20, -400]]), GY - 0.22 * MH, kk(t, [[16, 1.3], [20, 1.55]]), 1480) },
  // 3b together they lift the basket onto A's shoulder
  { a: 20.0, b: 22.4, cam: (t) => look(K.lerp(-392, -386, K.prog(t, 20, 22.4)), GY - 0.5 * MH, K.lerp(1.62, 1.72, K.ease.inOutSine(K.prog(t, 20, 22.4))), 1240) },
  // 4a the thanks: two-shot
  { a: 22.4, b: 24.8, cam: (t) => look(K.lerp(-388, -384, K.prog(t, 22.4, 24.8)), GY - 0.42 * MH, K.lerp(1.6, 1.7, K.prog(t, 22.4, 24.8)), 1330) },
  // 4b close on A: his hand on his chest, head bowed
  { a: 24.8, b: 26.2, cam: (t) => look(-470, GY - 0.72 * MH, K.lerp(3.0, 3.2, K.ease.inOutSine(K.prog(t, 24.8, 26.2))), 1060, 540, { dof: 5 }) },
  // 4c he goes on his way; B goes back behind his counter
  { a: 26.2, b: 27.6, cam: (t) => look(kk(t, [[26.2, -420], [27.6, -330]]), GY, kk(t, [[26.2, 1.2], [27.6, 1.08]]), 1640) },
  // 5a noon: the traveller comes to the stall
  { a: 27.6, b: 31.0, fade: 0.6, cam: (t) => look(kk(t, [[27.6, -380], [31, -560]]), GY - 0.25 * MH, kk(t, [[27.6, 1.1], [31, 1.42]]), 1460) },
  // 5b closer: he drinks, sets the cup down
  { a: 31.0, b: 33.2, cam: (t) => look(K.lerp(-560, -552, K.prog(t, 31, 33.2)), GY - 0.55 * MH, K.lerp(1.9, 2.0, K.ease.inOutSine(K.prog(t, 31, 33.2))), 1180) },
  // 5c he turns his back and walks off; B watches him go
  { a: 33.2, b: 35.0, cam: (t) => look(kk(t, [[33.2, -640], [35.0, -700]]), GY - 0.2 * MH, kk(t, [[33.2, 1.3], [35.0, 1.24]]), 1500) },
  // 5d close on B: he watches the traveller go, then takes back the cup
  { a: 35.0, b: LAPSE.a, cam: (t) => look(K.lerp(-628, -620, K.prog(t, 35, LAPSE.a)), GY - 0.78 * MH, K.lerp(2.55, 2.7, K.ease.inOutSine(K.prog(t, 35, LAPSE.a))), 1080, 540, { dof: 5 }) },
  // 6 time-lapse: the day goes down over the market
  { a: LAPSE.a, b: 41.0, fade: 0.5, cam: (t) => look(kk(t, [[LAPSE.a, -700], [41, -620]]), GY, kk(t, [[LAPSE.a, 0.78], [41, 0.74]]), 1680) },
  // 7 night at A's door: the pomegranate; the raised hands
  { a: 41.0, b: 50.5, fade: 0.9, cam: (t) => look(kk(t, [[41, 2262], [50.5, 2272]]), GY - 0.4 * MH, kk(t, [[41, 1.55], [44, 1.8], [50.5, 2.05]]), kk(t, [[41, 1360], [44, 1290], [50.5, 1230]])) },
  // 8 pull back over the night town (the hadith page and the source come over this shot)
  { a: 50.5, b: 1e9, fade: 0.9, cam: (t) => look(kk(t, [[50.5, 2260], [60.5, 2230]]), GY, kk(t, [[50.5, 1.05], [60.5, 0.7]]), kk(t, [[50.5, 1680], [60.5, 1740]])) },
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
  let X = -3600, i = 0;
  while (X < 4400) {
    const r = K.rnd(i, 3);
    let type = r < 0.5 ? 'house' : r < 0.8 ? 'palm' : 'house2';
    if (i === 12 || i === 34) type = 'minaret';
    if (i === 8 || i === 22 || i === 29) type = 'dome';
    const w = type === 'palm' ? 60 : type === 'minaret' ? 230 : K.rr(i, 4, 140, 260);
    MID.push({ X, w, h: type === 'palm' ? K.rr(i, 5, 260, 380) : type === 'minaret' ? 150 : K.rr(i, 5, 120, 300), type, k: K.rr(i, 6, -0.07, 0.07), i });
    X += (type === 'palm' ? K.rr(i, 7, 50, 140) : w * K.rr(i, 8, 0.75, 1.05));
    i++;
  }
  for (const [lit, sh] of [['#fffaf2', '#c3cddd'], ['#ffdcb0', '#c08a96'], ['#334070', '#151c3c']]) {
    const [c, x] = K.mk(2400, 820);
    for (let i = 0; i < 15; i++) {
      const cx = K.rnd(i, 611) * 2400, cy = 140 + Math.pow(K.rnd(i, 612), 0.8) * 600, L = 260 + K.rnd(i, 613) * 520, T = 26 + K.rnd(i, 614) * 40 * (cy / 820 + 0.4);
      for (let k = 0; k < 60; k++) {
        const u = K.rnd(i * 97 + k, 605) - 0.5, v = K.rnd(i * 97 + k, 606), dx = u * L, bump = Math.cos(u * Math.PI) * T;
        const yy = cy - v * bump, col = K.mix(sh, lit, Math.pow(v, 0.7));
        for (const ox of [0, 2400, -2400]) K.dab(x, cx + dx + ox, yy, 50 + K.rnd(i * 97 + k, 607) * 140 * Math.cos(u * 2.6), 6 + 14 * K.rnd(i * 97 + k, 608), (K.rnd(i * 97 + k, 609) - 0.5) * 0.06, col, 0.35, i * 1000 + k, 4);
      }
    }
    CLOUD.push(c);
  }
  for (let j = 0; j < 64; j++) FARP.push({ X: -3600 + j * 150 + K.rr(j, 9, -40, 40), h: K.rr(j, 10, 70, 140), i: j });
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
const SEAT = 0.13;
const storyT = (t) => (t < 5.0 ? 23.55 + 0.1 * t : t);
const CARRY = [-0.03, -0.9];                 // far hand up behind the head, holding the basket on the far shoulder
// the pomegranates: where each one rolls to, who picks it up and when (all in world units)
const FRUIT = [
  [-548, GY + 34, 'A', 17.3], [-505, GY + 66, 'A', 17.9], [-455, GY + 48, 'A', 18.5], [-430, GY + 80, 'B', 19.3],
  [-350, GY + 40, 'B', 17.5], [-300, GY + 70, 'B', 18.1], [-262, GY + 28, 'B', 18.7], [-405, GY + 22, 'A', 19.1],
  [-588, GY + 56, 'A', 19.6],
];
function fruitPos(i, t) {
  const [X1, Y1, , tp] = FRUIT[i];
  const X0 = BASKET_G.X - 20 + (i % 3) * 14, Y0 = GY - 0.15 * MH;
  if (t < 13.62) return null;                                   // still in the basket
  if (t < 16.0) {
    // tumble out and roll (a bounce, then rolling to a stop), staggered
    const st = 13.62 + i * 0.05, u = K.clamp((t - st) / (0.75 + 0.07 * i));
    const e = 1 - Math.pow(1 - u, 2.4), X = K.lerp(X0, X1, e), Y = K.lerp(Y0, Y1, Math.min(1, u * 1.6));
    const hop = Math.abs(Math.sin(Math.PI * Math.min(1, u * 2.2))) * (1 - u) * 50;
    return { X, Y, lift: hop, rot: (X - X0) / 14 };
  }
  // picked up and put back in the basket
  if (t < tp - 0.05) return { X: X1, Y: Y1, lift: 0, rot: (X1 - X0) / 14 };
  const u = K.clamp((t - tp + 0.05) / 0.45);
  if (u >= 1) return null;
  return { X: K.lerp(X1, BASKET_G.X + (i % 3 - 1) * 16, u), Y: K.lerp(Y1, BASKET_G.Y - 10, u), lift: Math.sin(Math.PI * u) * 70 + 40 * u, rot: 0 };
}
// the hand of the picker reaches for the fruit, then to the basket
function pickHand(a, who, t) {
  let best = null;
  for (let i = 0; i < FRUIT.length; i++) {
    const [X1, Y1, w, tp] = FRUIT[i];
    if (w !== who || t < tp - 0.55 || t > tp + 0.5) continue;
    const reach = io(t, tp - 0.55, tp - 0.1), back = io(t, tp, tp + 0.45);
    const fx = toLocal(a, X1, Y1 - 12), bx = toLocal(a, BASKET_G.X, BASKET_G.Y - 40);
    best = mixP(mixP([0.16, -0.22], fx, reach), bx, back);
  }
  return best;
}
// A: sand robe, brown cloak, white turban (the man who thanks)
function stateA(t0) {
  const t = storyT(t0);
  const a = { who: 'A', X: -1900, Y: GY, sc: 1, facing: 1, look: LOOK.A, on: true };
  let lean = 0.01, head = breathe(t0), hands = [REST[0], REST[1].slice()];
  if (t < 13.15) {
    const ws = walkState('A', t); a.X = ws.X;
    if (ws.walking) { const p = K.walkPose(ws.walking.dist, { lean: 0.08 }); p.hands[0] = CARRY; return { ...a, pose: p, basket: 'carry' }; }
    hands[0] = CARRY;
  } else if (t < 14.5) {
    // the foot catches on a stone: he lurches forward, the basket flies off his shoulder; he catches his balance
    a.X = TRIP + 18 * io(t, 13.15, 13.45);
    const lurch = pulse(t, 13.15, 13.35, 13.6, 14.1);
    hands = [mixP(CARRY, [0.26, -0.72], io(t, 13.2, 13.4)), mixP(REST[1], [0.3, -0.62], lurch)];
    hands[0] = mixP(hands[0], REST[0], io(t, 13.7, 14.2));
    lean = 0.32 * lurch; head += 0.2 * lurch + 0.18 * io(t, 13.8, 14.2);
    a.pose = K.standPose({ lean, hands, headTilt: head, feet: [[-0.035 - 0.08 * lurch, 0, 0], [0.045 + 0.12 * lurch, 0, 0]] });
    return { ...a, basketFly: t < 13.7 ? K.prog(t, 13.22, 13.7) : null };
  } else if (t < 20.0) {
    // kneeling by the fruit, gathering it into the basket
    a.X = TRIP; a.Y = GY + 6;
    const hp = pickHand(a, 'A', t);
    hands = [[0.13, -0.2], hp || [0.18, -0.2]];
    lean = 0.18 + (hp ? 0.12 : 0); head = 0.22 + breathe(t0);
    a.pose = K.kneelPose({ lean, hands, headTilt: head });
    return a;
  } else if (t < 22.4) {
    // standing: they lift the basket together; it goes up onto his shoulder
    a.X = -455;
    const L = basketLift(t), bl = toLocal(a, L.X - 40, L.Y + 20);
    hands = [mixP(mixP(REST[0], bl, io(t, 20.1, 20.4)), CARRY, io(t, 21.0, 21.7)), mixP(mixP(REST[1], [bl[0] + 0.02, bl[1] + 0.02], io(t, 20.1, 20.4)), REST[1], io(t, 21.2, 21.8))];
    lean = 0.18 * (1 - io(t, 20.4, 21.0)); head += 0.1 * (1 - io(t, 20.4, 21.0));
    a.pose = K.standPose({ lean, hands, headTilt: head });
    return { ...a, basket: t > 21.75 ? 'carry' : null };
  } else if (t < 26.2) {
    // he turns to B, lays his hand on his chest, bows his head: he thanks him
    a.X = -455;
    const chest = io(t, 22.7, 23.2) * (1 - io(t, 25.7, 26.1)), bow = pulse(t, 23.0, 23.5, 24.5, 25.1);
    hands = [CARRY, mixP(REST[1], CHEST, chest)];
    lean = 0.14 * bow; head += 0.22 * bow + 0.04 * chest;
    a.pose = K.standPose({ lean, hands, headTilt: head });
    return { ...a, basket: 'carry' };
  } else if (t < LAPSE.a) {
    const ws = walkState('A', t); a.X = ws.X; a.facing = 1;
    if (t > 28.4) { a.on = false; a.pose = K.standPose({}); return a; }
    if (ws.walking) { const p = K.walkPose(ws.walking.dist, { lean: 0.07 }); p.hands[0] = CARRY; return { ...a, pose: p, basket: 'carry' }; }
    hands[0] = CARRY;
    const wave = pulse(t, 26.25, 26.4, 26.6, 26.8); hands[1] = mixP(REST[1], [0.15, -0.98 + 0.02 * Math.sin(t * 16)], wave);
    a.pose = K.standPose({ lean, hands, headTilt: head });
    return { ...a, basket: 'carry' };
  } else if (t < 41.0) {
    a.on = false; a.pose = K.standPose({}); return a;
  } else {
    // night, on the bench by his door: a pomegranate from the basket, broken open; he eats; then his hands rise in du'a
    a.X = 2250; a.Y = GY - 12; a.facing = 1; a.lamp = true;
    const take = io(t, 41.5, 41.95), toLap = io(t, 41.95, 42.35), split = io(t, 42.45, 42.75), eat = pulse(t, 42.9, 43.1, 43.3, 43.5) + pulse(t, 43.55, 43.75, 43.95, 44.15);
    const down = io(t, 44.2, 44.6), raise = io(t, 44.7, 45.3) * (1 - io(t, 49.4, 50.0));
    const basketL = toLocal(a, 2405, GY - 12 - BENCH.h - 30);
    let hn = mixP([0.19, -0.18 - SEAT], basketL, take * (1 - toLap)); hn = mixP(hn, [0.22, -0.32], toLap);
    let hf = mixP([0.16, -0.17 - SEAT], [0.2, -0.31], toLap);
    hn = mixP(hn, [0.27, -0.33], split); hf = mixP(hf, [0.15, -0.31], split);
    hn = mixP(hn, [0.09, -0.6], eat);
    hn = mixP(hn, [0.19, -0.18 - SEAT], down); hf = mixP(hf, [0.16, -0.17 - SEAT], down);
    const lift = 0.006 * Math.sin(t0 * 1.3);
    hf = mixP(hf, [0.19, -0.49 + lift], raise); hn = mixP(hn, [0.235, -0.51 + lift], raise);
    lean = 0.05 + 0.05 * toLap * (1 - down) + 0.04 * raise; head = 0.06 + 0.12 * toLap * (1 - down) - 0.05 * eat + 0.16 * raise + breathe(t0);
    a.pose = K.sitPose({ seat: SEAT, lean, hands: [hf, hn], headTilt: head });
    a.pom = t < 41.5 ? null : t < 42.45 ? 'whole' : t < 44.4 ? 'halves' : null;
    a.palms = raise;
    return a;
  }
  a.pose = K.standPose({ lean, hands, headTilt: head });
  return { ...a, basket: hands[0] === CARRY ? 'carry' : null };
}
// the basket's path when they lift it together: ground -> chest height -> onto A's far shoulder
function basketLift(t) {
  const up = io(t, 20.3, 20.95), on = io(t, 21.0, 21.75);
  const p0 = [BASKET_G.X, BASKET_G.Y], p1 = [-385, GY - 0.6 * MH], p2 = [-455 - 0.04 * MH, GY - 0.98 * MH];
  return { X: K.lerp(K.lerp(p0[0], p1[0], up), p2[0], on), Y: K.lerp(K.lerp(p0[1], p1[1], up), p2[1], on) - Math.sin(Math.PI * on) * 30 };
}
// B: green robe, apron, cap (the water seller who helps)
function stateB(t0) {
  const t = storyT(t0);
  const a = { who: 'B', X: -640, Y: GY - 52, sc: 0.97, facing: 1, look: LOOK.B, on: true };
  let lean = 0.01, head = breathe(t0, 1.3), hands = [REST[0], REST[1].slice()];
  if (t < 13.2) {
    // behind his counter: he rinses and sets out his cups (small arranging motions)
    const cyc = ((t + 0.6) % 2.6) / 2.6, up = Math.sin(Math.PI * K.clamp(cyc / 0.6));
    hands = [mixP([0.12, -0.52], [0.22, -0.62], up * 0.5), mixP([0.16, -0.55], [0.3, -0.66], up)];
    a.facing = 1; lean = 0.05; head += -0.08 * up;
  } else if (t < 16.0) {
    // he sees the basket fall: head up, a step out from behind the counter
    a.facing = 1; head += -0.1 * io(t, 13.5, 13.8);
    hands[1] = mixP(REST[1], [0.2, -0.6], pulse(t, 13.6, 13.8, 14.3, 14.6));
  } else if (t < 20.0) {
    if (t < 17.0) {
      // round the end of the counter and over to the fruit
      const u = io(t, 16.0, 17.0);
      a.X = K.lerp(-500, -300, u); a.Y = K.lerp(GY - 34, GY + 6, u); a.sc = K.lerp(0.98, 1, u); a.facing = t < 16.75 ? 1 : turn(t, 16.75, 1, -1, 0.25);
      return { ...a, pose: K.walkPose(2 + (t - 16.0) * 0.9, { lean: 0.07 }) };
    }
    a.X = -300; a.Y = GY + 6; a.sc = 1; a.facing = -1;
    const hp = pickHand(a, 'B', t);
    a.pose = K.kneelPose({ lean: 0.18 + (hp ? 0.12 : 0), hands: [[0.13, -0.2], hp || [0.18, -0.2]], headTilt: 0.22 + breathe(t0, 1) });
    return a;
  } else if (t < 22.4) {
    a.X = -315; a.Y = GY + 4; a.sc = 1; a.facing = -1;
    const L = basketLift(t), bl = toLocal(a, L.X + 40, L.Y + 20), push = io(t, 21.0, 21.6);
    hands = [mixP(mixP(REST[0], bl, io(t, 20.1, 20.4)), REST[0], io(t, 21.7, 22.1)), mixP(mixP(REST[1], [bl[0] + 0.02, bl[1] + 0.02], io(t, 20.1, 20.4)), REST[1], io(t, 21.8, 22.2))];
    lean = 0.18 * (1 - io(t, 20.4, 21.0)) + 0.06 * push * (1 - io(t, 21.7, 22.1)); head += 0.1 * (1 - io(t, 20.4, 21.0)) - 0.08 * push;
  } else if (t < 26.2) {
    // he answers: his hand on his chest, a nod
    a.X = -315; a.Y = GY + 4; a.sc = 1; a.facing = -1;
    const chest = io(t, 23.4, 23.8) * (1 - io(t, 25.6, 26.0)), nod = pulse(t, 23.9, 24.1, 24.3, 24.5) + pulse(t, 24.6, 24.8, 25.0, 25.2);
    hands[1] = mixP(REST[1], CHEST, chest); head += 0.1 * nod + 0.03 * chest;
  } else if (t < 27.6) {
    // back behind his counter
    const u = io(t, 26.5, 27.5);
    a.X = K.lerp(-315, -500, u); a.Y = K.lerp(GY + 4, GY - 34, u); a.sc = K.lerp(1, 0.98, u); a.facing = t < 26.6 ? turn(t, 26.3, -1, -1, 0.2) : -1;
    if (t > 26.5 && t < 27.5) return { ...a, pose: K.walkPose(1 + (t - 26.5) * 0.9, { lean: 0.06 }) };
  } else if (t < LAPSE.a) {
    // noon: the traveller; B pours water into a cup and hands it over; C leaves; B watches him go, then takes the cup
    a.X = -620; a.Y = GY - 52; a.sc = 0.97; a.facing = 1;
    const jug = pulse(t, 30.0, 30.3, 30.9, 31.15), give = pulse(t, 31.1, 31.4, 31.6, 31.9);
    const take = pulse(t, 35.8, 36.1, 36.6, 36.9), look = io(t, 33.4, 33.9);
    hands = [mixP([0.14, -0.55], [0.28, -0.6], jug + give), mixP([0.16, -0.52], [0.3, -0.72], jug)];
    hands[0] = mixP(hands[0], [0.23, -0.6], give);
    hands[1] = mixP(hands[1], [0.25, -0.34], take);
    // he follows C with his eyes, lowers his head a moment, turns back and quietly takes the cup
    a.facing = t < 33.4 ? 1 : t < 35.55 ? turn(t, 33.4, 1, -1, 0.4) : turn(t, 35.55, -1, 1, 0.4);
    head += -0.04 * jug + 0.12 * pulse(t, 34.9, 35.15, 35.45, 35.7) + 0.1 * take;
    lean = 0.04 + 0.05 * give + 0.04 * take;
    a.pose = K.standPose({ lean, hands, headTilt: head });
    return { ...a, jug, cup: t < 31.6 ? (t > 30.0 ? 'B' : null) : null, cupTake: take };
  } else {
    a.X = -620; a.Y = GY - 52; a.sc = 0.97; a.facing = 1;
    const cyc = ((t + 0.2) % 2.8) / 2.8, up = Math.sin(Math.PI * K.clamp(cyc / 0.6));
    hands = [mixP([0.12, -0.52], [0.22, -0.62], up * 0.5), mixP([0.16, -0.55], [0.3, -0.66], up)];
    if (t >= 41.0) { a.on = false; a.pose = K.standPose({}); return a; }
  }
  a.pose = K.standPose({ lean, hands, headTilt: head });
  return a;
}
// C: the traveller (grey-violet robe, red head cloth, a bundle on his back)
function stateC(t0) {
  const t = storyT(t0);
  const a = { who: 'C', X: -50, Y: GY, sc: 1, facing: -1, look: LOOK.C, on: t >= 27.6 && t < LAPSE.a };
  if (!a.on) { a.pose = K.standPose({}); return a; }
  let lean = 0.02, head = breathe(t0, 2.1), hands = [REST[0], REST[1].slice()];
  const ws = walkState('C', t); a.X = ws.X; a.facing = -1;
  if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.09 }) };
  if (t < 33.4) {
    // at the counter: wipes his brow; takes the cup; drinks (head back); sets the cup down on the counter
    const brow = pulse(t, 29.85, 30.15, 30.5, 30.8), take = io(t, 31.35, 31.6), drink = pulse(t, 31.7, 32.0, 32.5, 32.75), put = pulse(t, 32.75, 32.95, 33.05, 33.3);
    hands[1] = mixP(REST[1], [0.1, -0.93], brow);
    hands[1] = mixP(hands[1], [0.11, -0.6], take * (1 - drink) * (1 - io(t, 32.9, 33.2)));
    hands[1] = mixP(hands[1], [0.1, -0.88], drink);
    hands[1] = mixP(hands[1], [0.1, -0.46], put);
    lean = 0.04 - 0.04 * drink + 0.05 * put; head += -0.06 * brow - 0.3 * drink + 0.06 * put;
    a.pose = K.standPose({ lean, hands, headTilt: head });
    return { ...a, cup: t >= 31.55 && t < 33.05 ? 'C' : null };
  }
  // he turns his back and walks off (no word, no gesture)
  a.facing = -1;
  a.pose = K.standPose({ lean, hands, headTilt: head });
  return a;
}
// a shopkeeper in the red-awning shop (market life)
function keeper(t) {
  const a = { who: 'K1', X: -1700, Y: INSIDE.Y, sc: INSIDE.sc, facing: 1, look: LOOK.K1, on: t < 41.0, keeper: true };
  const cyc = ((t + 0.3) % 3.4) / 3.4, up = Math.sin(Math.PI * K.clamp(cyc / 0.7));
  a.pose = K.standPose({ lean: 0.02, hands: [mixP([0.08, -0.5], [0.18, -0.78], up * 0.6), mixP([0.12, -0.55], [0.26, -0.86], up)], headTilt: -0.1 * up + breathe(t, 0.3) });
  return a;
}
function passerState(p, t) {
  const sc = BACK.sc, tt = passT(t), X = p.x0 + p.dir * p.v * tt;
  return { X, Y: BACK.Y, sc, facing: p.dir, look: PASS_LOOKS[p.look], pose: K.walkPose((p.v * Math.max(0, tt)) / (MH * sc), { lean: 0.04 }), passer: true };
}

// ------------------------------------------------------------------ drawing helpers
function S(cam, X, Y, p = 1) { return K.proj(cam, X, Y, p); }
function lightOf(P, a) {
  if (a.lamp) return { dir: -1, rim: '#ffb860', rimA: 0.8, key: '#ffcf90', keyA: 0.24, amb: '#241a3a', ambA: 0.3, tex: 0.12, shadow: '#140a12' };
  return { dir: P.dir, rim: P.rim, rimA: P.rimA * (1 - 0.6 * (a.dim || 0)), key: '#fff1da', keyA: 0.14 * (1 - (a.dim || 0)), amb: '#2a1c14', ambA: 0.32 * (a.dim || 0) + (a.passer || a.keeper ? 0.1 : 0), tex: 0.12 };
}
function drawActor(ctx, cam, a, P) {
  const [sx, sy, z] = S(cam, a.X, a.Y), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  if (sx < -s || sx > K.W + s || sy - s > K.H + 50 || sy < -50 || al <= 0.01) return;
  const f = Math.sign(a.facing) || 1;
  if (!a.lamp) castShadow(ctx, sx, sy, s, P, a);
  // the basket on the far shoulder is behind the head (drawn first)
  if (a.basket === 'carry') basketShape(ctx, sx + f * -0.05 * s, sy - 0.99 * s, s * 0.34, 0.12 * f, 9);
  K.figure(ctx, sx, sy, s, a.facing, a.pose, a.look, lightOf(P, a), { shadowA: 0.42 * al, alpha: al });
  a.screen = { sx, sy, s, z };
  const hs = a.pose._hands; if (!hs) return;
  const hp = (h) => [sx + f * h[0] * s, sy + h[1] * s];
  if (a.jug > 0.01) {
    // a clay jug in the near hand, tilted to pour; the far hand holds the cup under it
    const [hx, hy] = hp(hs[1]), [cx, cy] = hp(hs[0]), tilt = 0.9 * K.clamp(a.jug * 1.4);
    if (a.jug > 0.55) { ctx.save(); ctx.strokeStyle = K.rgba('#d8ecf4', 0.85); ctx.lineWidth = Math.max(1.5, 0.007 * s); ctx.beginPath(); ctx.moveTo(hx + f * 0.06 * s, hy - 0.02 * s); ctx.quadraticCurveTo(cx + f * 0.02 * s, hy, cx, cy - 0.03 * s); ctx.stroke(); ctx.restore(); }
    ctx.save(); ctx.translate(hx, hy); ctx.scale(f, 1); ctx.rotate(tilt);
    ctx.fillStyle = '#b06a40'; ctx.beginPath(); ctx.ellipse(0.02 * s, 0.01 * s, 0.045 * s, 0.06 * s, 0, 0, K.TAU); ctx.fill();
    ctx.fillRect(0.0, -0.075 * s, 0.035 * s, 0.03 * s); ctx.fillStyle = K.rgba('#ffffff', 0.15); ctx.beginPath(); ctx.ellipse(0.0, 0.0, 0.012 * s, 0.03 * s, 0, 0, K.TAU); ctx.fill();
    ctx.restore();
  }
  const cupAt = a.cup === 'B' ? hp(hs[0]) : a.cup === 'C' ? hp(hs[1]) : null;
  if (cupAt) cupShape(ctx, cupAt[0] + f * 0.01 * s, cupAt[1] - 0.01 * s, s * 0.045, a.cup === 'C' && a.pose.headTilt < -0.15 ? -0.9 * f : 0);
  if (a.cupTake > 0.3) { const p = hp(hs[1]); cupShape(ctx, p[0], p[1] - 0.01 * s, s * 0.045, 0); }
  if (a.pom) {
    const [hx, hy] = hp(hs[1]), [gx, gy] = hp(hs[0]);
    if (a.pom === 'whole') pomegranate(ctx, hx + f * 0.01 * s, hy - 0.02 * s, 0.028 * s, 0);
    else { pomHalf(ctx, hx + f * 0.01 * s, hy - 0.015 * s, 0.028 * s, f); pomHalf(ctx, gx + f * 0.01 * s, gy - 0.015 * s, 0.028 * s, -f); }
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
function pomegranate(ctx, x, y, r, rotA) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rotA);
  const g = ctx.createRadialGradient(-r * 0.35, -r * 0.35, r * 0.1, 0, 0, r * 1.05); g.addColorStop(0, '#e0604a'); g.addColorStop(0.6, '#b3322a'); g.addColorStop(1, '#6e1c18');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#6e2a1c'; ctx.beginPath(); ctx.moveTo(-r * 0.28, -r * 0.88); ctx.lineTo(-r * 0.18, -r * 1.22); ctx.lineTo(-r * 0.04, -r * 0.98); ctx.lineTo(r * 0.08, -r * 1.24); ctx.lineTo(r * 0.18, -r * 0.98); ctx.lineTo(r * 0.3, -r * 1.18); ctx.lineTo(r * 0.3, -r * 0.86); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.rgba('#ffffff', 0.28); ctx.beginPath(); ctx.ellipse(-r * 0.38, -r * 0.38, r * 0.2, r * 0.12, -0.6, 0, K.TAU); ctx.fill();
  ctx.restore();
}
function pomHalf(ctx, x, y, r, f) {
  ctx.save(); ctx.translate(x, y); ctx.scale(f, 1);
  ctx.fillStyle = '#9a2a22'; ctx.beginPath(); ctx.arc(0, 0, r, -Math.PI / 2, Math.PI / 2); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#f0d8b0'; ctx.beginPath(); ctx.ellipse(0, 0, r * 0.32, r * 0.95, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#c8242e';
  for (let k = 0; k < 9; k++) { ctx.beginPath(); ctx.arc((K.rnd(k, 51) - 0.5) * r * 0.35, (K.rnd(k, 52) - 0.5) * r * 1.6, r * 0.13, 0, K.TAU); ctx.fill(); }
  ctx.restore();
}
function cupShape(ctx, x, y, w, rotA) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rotA);
  ctx.fillStyle = '#a8603a'; ctx.beginPath(); ctx.moveTo(-w * 0.5, -w * 0.6); ctx.lineTo(w * 0.5, -w * 0.6); ctx.lineTo(w * 0.36, w * 0.5); ctx.lineTo(-w * 0.36, w * 0.5); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#6a3a22'; ctx.beginPath(); ctx.ellipse(0, -w * 0.6, w * 0.5, w * 0.14, 0, 0, K.TAU); ctx.fill();
  ctx.restore();
}
// a woven basket full of pomegranates (n fruits showing on top)
function basketShape(ctx, x, y, w, rotA, n) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rotA);
  const h = w * 0.62;
  for (let k = 0; k < n; k++) pomegranate(ctx, (k % 4 - 1.5) * w * 0.22 + (k > 3 ? w * 0.1 : 0), -h * 0.5 - (k > 3 ? w * 0.12 : 0) - (k > 7 ? w * 0.1 : 0), w * 0.13, k);
  ctx.fillStyle = '#9a7040'; ctx.beginPath(); ctx.moveTo(-w / 2, -h * 0.5); ctx.lineTo(w / 2, -h * 0.5); ctx.lineTo(w * 0.38, h * 0.5); ctx.lineTo(-w * 0.38, h * 0.5); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#5a3a1c', 0.55); ctx.lineWidth = Math.max(1, w * 0.02);
  for (let k = 1; k < 5; k++) { const yy = -h * 0.5 + (k * h) / 5, hw = w / 2 - (w * 0.12 * k) / 5; ctx.beginPath(); ctx.moveTo(-hw, yy); ctx.lineTo(hw, yy); ctx.stroke(); }
  for (let k = -3; k <= 3; k++) { ctx.beginPath(); ctx.moveTo(k * w * 0.13, -h * 0.5); ctx.lineTo(k * w * 0.1, h * 0.5); ctx.stroke(); }
  ctx.fillStyle = '#7a5430'; ctx.fillRect(-w / 2 - w * 0.03, -h * 0.5 - w * 0.04, w * 1.06, w * 0.07);
  ctx.restore();
}
// the sky (the moon and the stars do not drift with the camera, so a dissolve between two night shots shows one moon)
function sky(ctx, t, P, cam) {
  const hz = cam.hz;
  const g = ctx.createLinearGradient(0, Math.min(0, hz - 1500), 0, hz);
  g.addColorStop(0, P.top); g.addColorStop(0.5, P.mid); g.addColorStop(0.86, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, K.W, Math.max(0, hz + 2));
  ctx.fillStyle = P.hor; ctx.fillRect(0, hz, K.W, K.H - hz);
  // stars and the moon at night
  if (P.star > 0.01) K.stars(ctx, t, { n: 200, y0: 0, y1: hz - 60, a: P.star, seed: 37, ox: 0 });
  if (P.moon > 0.01) K.moon(ctx, 880, 172, 30, P.moon, { phase: 0.28, side: -1, darkCol: K.mix(P.top, P.mid, 0.4) });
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

function facades(x, cam) {
  x.imageSmoothingQuality = 'high';
  for (const s of SPR) {
    const [sx, sy, z] = S(cam, s.X0, s.Y0);
    const w = s.w * z, h = s.h * z;
    if (sx > K.W || sx + w < 0) continue;
    x.drawImage(s.c, sx, sy, w, h);
  }
}
// B's water stall: a counter, three big water jars, a row of cups; the cup C sets down stays on it
function stall(x, cam, t) {
  const [x0, yT, z] = S(cam, STALL.x0, STALL.Y - STALL.h), [x1, yB] = S(cam, STALL.x1, STALL.Y);
  if (x1 < -80 || x0 > K.W + 80) return;
  for (let j = 0; j < 3; j++) {
    const [jx, jy] = S(cam, STALL.x0 + 30 + j * 70, STALL.Y - STALL.h - 4), r = (34 - 4 * j) * z;
    x.fillStyle = ['#b06a40', '#9a5a36', '#c07a4a'][j]; x.beginPath(); x.ellipse(jx, jy - r, r * 0.8, r, 0, 0, K.TAU); x.fill();
    x.fillRect(jx - r * 0.3, jy - r * 2.2, r * 0.6, r * 0.5);
    x.fillStyle = K.rgba('#ffffff', 0.13); x.beginPath(); x.ellipse(jx - r * 0.3, jy - r * 1.1, r * 0.2, r * 0.45, 0, 0, K.TAU); x.fill();
    x.fillStyle = K.rgba('#3a2a1c', 0.5); x.beginPath(); x.ellipse(jx, jy - r * 2.2, r * 0.32, r * 0.08, 0, 0, K.TAU); x.fill();
  }
  for (let c = 0; c < 4; c++) { const [cx, cy] = S(cam, STALL.x0 + 200 + c * 18, STALL.Y - STALL.h - 2); cupShape(x, cx, cy - 6 * z, 15 * z, 0); }
  if (t >= 33.05 && t < 36.1) { const [cx, cy] = S(cam, STALL.x1 - 14, STALL.Y - STALL.h - 2); cupShape(x, cx, cy - 6 * z, 15 * z, 0); }
  x.fillStyle = '#6e4a2e'; x.fillRect(x0, yT, x1 - x0, yB - yT);
  x.fillStyle = '#8a5e3a'; x.fillRect(x0 - 6 * z, yT - 6 * z, x1 - x0 + 12 * z, 12 * z);
  x.strokeStyle = K.rgba('#3a2414', 0.4); x.lineWidth = 2 * z;
  for (let k = 1; k < 6; k++) { const u = x0 + ((x1 - x0) * k) / 6; x.beginPath(); x.moveTo(u, yT + 8 * z); x.lineTo(u, yB); x.stroke(); }
  const g = x.createLinearGradient(0, yT, 0, yB); g.addColorStop(0, K.rgba('#000000', 0)); g.addColorStop(1, K.rgba('#000000', 0.25));
  x.fillStyle = g; x.fillRect(x0, yT, x1 - x0, yB - yT);
}
// the stone on which A trips (a half-buried cobble)
function stone(x, cam) {
  const [sx, sy, z] = S(cam, TRIP + 60, GY + 4);
  x.fillStyle = '#9a8468'; x.beginPath(); x.ellipse(sx, sy, 18 * z, 9 * z, 0, Math.PI, 0); x.fill();
  x.fillStyle = K.rgba('#ffffff', 0.18); x.beginPath(); x.ellipse(sx - 5 * z, sy - 5 * z, 7 * z, 3 * z, 0, 0, K.TAU); x.fill();
}
// the fallen basket and the spilled fruit (shots 2–3)
function spill(x, cam, t) {
  if (t < 13.2 || t >= 22.4) return;
  if (t >= 13.7 && t < 20.3) {
    // the basket on the ground: on its side after the fall, upright while they gather the fruit (it fills up)
    const [bx, by, z] = S(cam, BASKET_G.X, BASKET_G.Y), upright = t >= 16.0;
    const n = upright ? FRUIT.filter((f) => t > f[3] + 0.4).length : 0;
    basketShape(x, bx, by - (upright ? 26 : 18) * z, 104 * z, upright ? 0 : 1.35, n);
  }
  for (let i = 0; i < FRUIT.length; i++) {
    const p = fruitPos(i, t); if (!p) continue;
    const [fx, fy, z] = S(cam, p.X, p.Y);
    x.save(); x.globalAlpha = 0.35; x.drawImage(K.glowSprite('#1a0e06'), fx - 18 * z, fy - 4 * z, 36 * z, 8 * z); x.restore();
    pomegranate(x, fx, fy - 13 * z - p.lift * z, 13 * z, p.rot);
  }
}
function flyingBasket(x, cam, A) {
  if (A.basketFly == null) return;
  const u = A.basketFly, [x0, y0, z] = S(cam, A.X - 0.05 * MH, A.Y - 0.99 * MH), [x1, y1] = S(cam, BASKET_G.X, BASKET_G.Y - 18);
  basketShape(x, K.lerp(x0, x1, u), K.lerp(y0, y1, u * u) - Math.sin(Math.PI * u) * 30 * z, 104 * z, 1.35 * K.ease.inOutSine(u), 9);
}
function liftedBasket(x, cam, t) {
  if (t < 20.0 || t >= 21.75) return;
  const L = basketLift(t), [bx, by, z] = S(cam, L.X, L.Y);
  basketShape(x, bx, by, 104 * z, 0, 9);
}
// night at A's door: the oil lamp on the bench, the basket, the plate (drawn lamp-lit, after the night grade)
function lampGroup(ctx, cam, t, P) {
  const [lx, ly, z] = S(cam, 2150, GY - 12 - BENCH.h - 4);
  const fl = 0.9 + 0.1 * Math.sin(t * 13) * Math.sin(t * 7.3);
  K.glow(ctx, lx, ly - 40 * z, 560 * z, '#ffb060', 0.34 * fl);
  ctx.fillStyle = '#8a5a34'; ctx.beginPath(); ctx.ellipse(lx, ly - 6 * z, 22 * z, 9 * z, 0, 0, K.TAU); ctx.fill();
  ctx.fillRect(lx + 14 * z, ly - 12 * z, 14 * z, 5 * z);
  ctx.fillStyle = '#ffe2a0'; ctx.beginPath(); ctx.ellipse(lx + 26 * z, ly - 20 * z + Math.sin(t * 11) * z, 4 * z, 10 * z * fl, 0, 0, K.TAU); ctx.fill();
  K.glow(ctx, lx + 26 * z, ly - 22 * z, 60 * z, '#ffd080', 0.8 * fl);
  const [bx, by] = S(cam, 2405, GY - 12 - BENCH.h);
  basketShape(ctx, bx, by - 30 * z, 104 * z, 0, t < 41.6 ? 9 : 8);
  const [px, py] = S(cam, 2322, GY - 12 - BENCH.h);
  ctx.fillStyle = '#c9a87a'; ctx.beginPath(); ctx.ellipse(px, py - 4 * z, 34 * z, 9 * z, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#d8b06a'; ctx.beginPath(); ctx.ellipse(px - 8 * z, py - 9 * z, 16 * z, 6 * z, 0, 0, K.TAU); ctx.fill();
  if (t >= 44.4) { pomHalf(ctx, px + 10 * z, py - 14 * z, 11 * z, 1); pomHalf(ctx, px + 22 * z, py - 14 * z, 11 * z, -1); }
}

// ------------------------------------------------------------------ rendering one shot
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
function renderShot(ctx, t, cam) {
  const P = tod(t); CUR_T = t;
  sky(ctx, t, P, cam);
  const q = cam.dof ? 0.22 : 0;
  if (q) soft(ctx, q, (c) => { far(c, cam, P); midTown(c, cam, t, P); });
  else { far(ctx, cam, P); midTown(ctx, cam, t, P); }
  const x = TLX;
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, K.W, K.H);
  const street = (c) => { ground(c, cam, t, P); facades(c, cam); shopProps(c, cam, t, P); bench(c, cam); stone(c, cam); };
  if (q) soft(x, q, street); else street(x);
  const items = [{ prop: (c, cm) => stall(c, cm, t), Y: STALL.Y }, { prop: (c, cm) => spill(c, cm, t), Y: GY + 40 }];
  if (PASS_ON(t)) for (const p of PASSERS) items.push(passerState(p, t));
  const kp = keeper(t); if (kp.on) items.push(kp);
  let lampA = null;
  for (const f of [stateA, stateB, stateC]) { const a = f(t); if (!a.on) continue; if (a.lamp) lampA = a; else items.push(a); }
  items.sort((p, q2) => p.Y - q2.Y);
  for (const a of items) {
    if (a.prop) { if (q) soft(x, q * 2, (c) => a.prop(c, cam)); else a.prop(x, cam); continue; }
    if (q && a.who !== (t >= 33.2 && t < 41 ? 'B' : 'A')) { soft(x, Math.min(0.5, q * 2), (c) => drawActor(c, cam, a, P)); continue; }
    drawActor(x, cam, a, P);
  }
  const A = items.find((a) => a.who === 'A');
  if (A) flyingBasket(x, cam, A);
  liftedBasket(x, cam, t);
  foreground(x, cam, t, P);
  K.motes(x, t, { n: 40, y0: 300, y1: 1800, col: '#fff0d0', a: 0.3 * P.dust, r: [1.2, 3.2], rise: 6, seed: 29, sway: 60 });
  gradeLayer(K.mix('#ffffff', P.grade, 1));
  ctx.drawImage(TL, 0, 0);
  lights(ctx, cam, t, P);
  if (lampA) { lampGroup(ctx, cam, t, P); drawActor(ctx, cam, lampA, P); }
}
function lights(ctx, cam, t, P) {
  if (P.win > 0.02) {
    for (const w of WINS) {
      const home = w.house === 'homeA';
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

// ------------------------------------------------------------------ labels
function headPoint(a, cam) {
  const [x, y, z] = S(cam, a.X, a.Y), s = MH * z * (a.sc || 1);
  const up = a.pose && a.pose.mode === 'sit' ? 0.62 + SEAT : 1.0;
  return [x + (Math.sign(a.facing) || 1) * 0.02 * s, y - up * s - 26];
}
function labelAt(key, t) {
  const cam = camAt(t);
  if (key === 'people') {
    const who = t >= 35.0 ? stateB(t) : stateC(t);
    if (!who.on) return [540, 700];
    const p = headPoint(who, cam); return [p[0], K.clamp(p[1], 330, 1500)];
  }
  if (key === 'full') { const A = stateA(t); if (!A.on) return [540, 700]; const p = headPoint(A, cam); return [p[0], K.clamp(p[1] - 20, 330, 1500)]; }
  return null;
}

export default {
  style: 'story_town', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 250, bottom: 900 }, hookBias: 0.1,
  endRegion: { top: 240, bottom: 1200 }, endBias: 0.25,
  scrim: 0.34, vignette: 0.5, grain: 0.045,
};
