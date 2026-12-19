// h3880 «هذا خير من ملء الأرض مثل هذا» (Sahl ibn Sa'd, al-Bukhari) : STORY EPISODE (a narrated event, a short film).
// The hadith told shot by shot, in its own order. HadeethEnc: two men passed by the Prophet ﷺ; the first «من أشراف القوم،
// وممن له كلمة فيهم … ويسمع إذا قال», the second «رجل من ضعفاء المسلمين ليس له قيمة»; its lessons: «فرب أشعث أغبر خير من
// مِلء الأرض من الأثرياء وأصحاب المظاهر» and Allah does not look at «الشرف، والجاه، والنسب، والمال، والصورة، واللباس».
//   0 cover: the poor man walks in the warm light; behind him the plain filled with men like the first (the hadith's image)
//   1 wide, morning: a lane of Madinah by the market; a man sits in the shade of a palm-frond awning against a wall («رجل
//     عنده جالس»); the first man comes along the lane (tall, burgundy robe, gold cloak, white turban)  -> «مر رجل على النبي ﷺ»
//   2 tracking beside him: the fine cloak, the slow, upright walk                                  -> «ما رأيك في هذا؟»
//   3 the sitting man follows him with his eyes as he passes, his open hand towards him           -> «رجل من أشراف الناس»
//   4 wide: the first man walks away down the lane; the sitting man still speaks  -> «هذا والله حري إن خطب أن ينكح …»
//   5 the quiet lane: the shade, the dust in the light, two pigeons on the wall              -> «فسكت رسول الله ﷺ»
//   6 wide (the same frame as 1): another man comes, slowly: faded patched robe, cap, dust («أشعث أغبر»)
//                                                                                 -> «ثم مر رجل آخر» / «ما رأيك في هذا؟»
//   7 two-shot: he passes in front of the sitting man                       -> «يا رسول الله، هذا رجل من فقراء المسلمين»
//   8 wide (the same frame as 4): he walks away; then the sitting man alone   -> «هذا حري إن خطب أن لا ينكح …» / «وإن قال …»
//   9 close: his dusty feet in the lane, the camera rises to his lowered head              -> «فقال رسول الله ﷺ»
//  10 the hadith's image: he walks on in a warm light while the land behind him fills, row after row, with men like the
//     first, to the horizon (a picture of the words «ملء الأرض مثل هذا»; never a crowd that gathers)
//                                                                                 -> «هذا خير من ملء الأرض مثل هذا»
//  11 golden light: he walks out of the lane towards the palm gardens; the hadith pages, the source, the brand.
// The Prophet ﷺ is never shown in any form (no figure, hand, shadow, seat or place of his): his words and the narration are
// captions at the top of the frame while the camera stays on the passers-by and the sitting man; the sitting man's words
// are captions above him. Nothing for Allah (His regard is never pictured). Faceless adult men only; no women, no children.
// No text here: every string comes from render_data.
const MH = 360, GY = 300, BASE = 236, PS = 2;
const BACK = { Y: BASE + 14, sc: 0.74 }, INSIDE = { Y: BASE - 8, sc: 0.9 };
const STEP = 0.31;                                   // one footfall every 0.31 body heights (walkPose stride 0.62)
const SC = { A: 1.06, B: 0.94, C: 1.0 };             // the first man is tall, the second slight
const CX = 0, SEAT_Y = BASE + 30, WALK_Y = GY + 30;  // the sitting man's place under the awning; the lane of the passers-by
const AWN = { x0: -250, x1: 250, poleY: GY + 6, front: 0.9 * MH, back: 440 };
let K, D, TL, TLX, MSK, MSKX, FZ, FZX, LO, LOX, FZ_KEY = -1, CUR_T = 0;
const WALKS = {}, SPR = [], WINS = [], CROWD = [];
let MID = [], FARP = [], CLOUD = [];

// ------------------------------------------------------------------ characters (distinct, consistent looks)
const LOOK = {
  A: { skin: '#c99a74', beard: '#1e1612', robe: '#7c2c3c', robe2: '#d9aa48', cloak: true, wrap: '#fbf6ea', wrapStyle: 'turban', trousers: '#4a3a30' },
  B: { skin: '#b0805a', beard: '#5a4a3a', robe: '#8e7a60', wrap: '#cdbfa2', wrapStyle: 'cap', trousers: '#5a4a3a' },
  C: { skin: '#c49a78', beard: '#3a2a1e', robe: '#56708a', wrap: '#f2ece0', wrapStyle: 'turban', trousers: '#3e4450' },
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
// market life in the back lane (x0 at t0, speed px/s, dir); never near the sitting man (see passerOK)
const PASSERS = [
  { x0: 2300, t0: 0, v: 84, dir: -1, look: 0 }, { x0: 600, t0: 0, v: 78, dir: 1, look: 1 }, { x0: 1500, t0: 0, v: 72, dir: -1, look: 2 },
  { x0: -900, t0: 0, v: 88, dir: -1, look: 3 }, { x0: -2000, t0: 0, v: 80, dir: 1, look: 4 }, { x0: 2900, t0: 0, v: 90, dir: -1, look: 1 },
  { x0: -1500, t0: 0, v: 74, dir: 1, look: 2 }, { x0: 1100, t0: 0, v: 86, dir: 1, look: 3 },
];
const passerOK = (X) => Math.abs(X - CX) > 430;

// ------------------------------------------------------------------ the lane (world X; facades stand on BASE)
// the market (shops with awnings) on the right, where the two men come from; the plain wall with the palm-frond awning
// in the middle; houses to the left, then the end of the lane and the palm gardens
const FACS = [
  { x0: -3060, w: 330, h: 210, col: '#c9a57e', par: 'ruin', seed: 23, kind: 'wall' },
  { x0: -2730, w: 420, h: 480, col: '#d2b18a', par: 'flat', seed: 30, wins: [[100, -360, 'arch'], [320, -360, 'arch']], door: { x: 160, w: 96, h: 180, k: 'wood', col: '#7a5236' } },
  { x0: -2310, w: 400, h: 540, col: '#d6b590', par: 'crenel', seed: 31, wins: [[80, -400, 'tri'], [300, -400, 'tri'], [200, -260, 'arch']], door: { x: 70, w: 96, h: 176, k: 'wood', col: '#7a5236' } },
  { x0: -1910, w: 600, h: 520, col: '#d4b088', par: 'crenel', seed: 32, kind: 'shop', open: [40, 560], openH: 280, awn: ['#a8382e', '#efe4cc'], wins: [[130, -430, 'arch'], [300, -435, 'lattice', 150, 110], [470, -430, 'arch']] },
  { x0: -1310, w: 400, h: 590, col: '#cfa77c', par: 'flat', seed: 33, wins: [[200, -440, 'lattice', 160, 130], [80, -200, 'slit'], [320, -200, 'slit']], door: { x: 150, w: 100, h: 190, k: 'wood', col: '#6d4a30' } },
  { x0: -910, w: 470, h: 460, col: '#dcc09a', par: 'round', seed: 34, wins: [[110, -320, 'square'], [360, -320, 'square']], door: { x: 190, w: 104, h: 196, k: 'wood', col: '#865c3a' } },
  { x0: -440, w: 880, h: 470, col: '#d8bc96', par: 'crenel', seed: 35, wins: [[160, -380, 'lattice', 140, 110], [720, -380, 'lattice', 140, 110]], door: { x: 770, w: 92, h: 180, k: 'wood', col: '#5e6a4a' } },
  { x0: 440, w: 560, h: 540, col: '#cfae86', par: 'round', seed: 36, kind: 'shop', open: [40, 520], openH: 280, awn: ['#2f6a5a', '#efe4cc'], wins: [[150, -440, 'arch'], [410, -440, 'arch']] },
  { x0: 1000, w: 600, h: 560, col: '#d4b088', par: 'crenel', seed: 37, kind: 'shop', open: [40, 560], openH: 290, awn: ['#c48a2e', '#f2e8d0'], wins: [[300, -470, 'lattice', 170, 120]] },
  { x0: 1600, w: 440, h: 470, col: '#caa47e', par: 'flat', seed: 38, wins: [[110, -340, 'arch'], [330, -340, 'arch']], door: { x: 170, w: 92, h: 180, k: 'wood', col: '#6d4a30' } },
  { x0: 2040, w: 420, h: 430, col: '#d9bc98', par: 'round', seed: 39, wins: [[110, -300, 'square'], [310, -300, 'square']], door: { x: 165, w: 100, h: 190, k: 'wood', col: '#865c3a' } },
  { x0: 2460, w: 440, h: 520, col: '#cfa985', par: 'crenel', seed: 41, wins: [[220, -380, 'lattice', 170, 140], [90, -200, 'slit']], door: { x: 300, w: 96, h: 184, k: 'wood', col: '#6d4a30' } },
];
const SHOPS = FACS.filter((f) => f.kind === 'shop');
const PALMS = [[-3420, 640], [-3200, 560], [-2980, 700], [-2760, 520], [-3640, 600], [-1100, 600], [900, 640], [2300, 580]];   // [X, height]

// ------------------------------------------------------------------ time of day
const TOD = {
  morning2: { top: '#5a83b8', mid: '#9dbcd4', low: '#e9dcc0', hor: '#f3d0a0', far: '#9ea7ba', mid1: '#b59d86', hazeC: '#f0d6b4', hazeA: 0.34, ground: '#d8b88f', groundD: '#9e7d5c',
    grade: '#fff2e0', sunX: 0.1, sunY: 420, sunA: 1, star: 0, moon: 0, win: 0, dir: -1, rim: '#ffdcaa', rimA: 0.55, gold: 0.2, night: 0, shadowL: 0.9, dust: 0.22 },
  late: { top: '#4f7cb6', mid: '#93b6d6', low: '#dfe2dc', hor: '#efdcc0', far: '#a2acbe', mid1: '#b8a28a', hazeC: '#ece2d0', hazeA: 0.3, ground: '#dabd95', groundD: '#a28262',
    grade: '#fff8ee', sunX: 0.22, sunY: 760, sunA: 1, star: 0, moon: 0, win: 0, dir: -1, rim: '#ffe6c0', rimA: 0.48, gold: 0.08, night: 0, shadowL: 0.6, dust: 0.16 },
  after2: { top: '#5a7bac', mid: '#a7b4c2', low: '#f0cc98', hor: '#f4b978', far: '#a3949e', mid1: '#ad8f75', hazeC: '#f2c288', hazeA: 0.55, ground: '#d2a97c', groundD: '#977150',
    grade: '#ffd9ac', sunX: 0.86, sunY: 330, sunA: 1, star: 0, moon: 0, win: 0, dir: 1, rim: '#ffc080', rimA: 0.7, gold: 0.65, night: 0, shadowL: 1.3, dust: 0.6 },
  golden: { top: '#4a5f96', mid: '#b0909a', low: '#f2b47c', hor: '#ffcf8a', far: '#a88c8c', mid1: '#a8826a', hazeC: '#f4bc84', hazeA: 0.6, ground: '#d6a576', groundD: '#93694a',
    grade: '#ffcf9c', sunX: 0.82, sunY: 200, sunA: 1, star: 0, moon: 0, win: 0, dir: 1, rim: '#ffb870', rimA: 0.85, gold: 0.9, night: 0, shadowL: 1.6, dust: 0.7 },
};
const SEG = [[0, 58.8, [[0, TOD.morning2], [27.6, TOD.late], [52.0, TOD.late]]]];
function tod(t) { for (const [, b, kf] of SEG) if (t < b) return K.palAt(t, kf); return K.palAt(t, [[58.8, TOD.after2], [70, TOD.golden], [80, TOD.golden]]); }

// ------------------------------------------------------------------ shots (cuts and dissolves) and their cameras
const look = (X, Y, z, sy, sx = 540, extra = {}) => ({ x: X, y: Y, z, hy: sy, cx: sx, ...extra });
const kk = (t, kf) => K.keys(t, kf, K.ease.inOutSine);
const SHOTS = [
  // 0 cover: the hadith's image (a held moment of shot 10)
  { a: 0, b: 5.0, vision: true },
  // 1 wide: the lane by the market; the sitting man under the awning; the first man comes
  { a: 5.0, b: 11.0, fade: 0.8, cam: (t) => look(kk(t, [[5, 440], [11, 300]]), GY - 0.35 * MH, kk(t, [[5, 0.9], [11, 0.98]]), 1330) },
  // 2 tracking beside the first man
  { a: 11.0, b: 13.6, cam: (t) => look(wX('A', t) + 70, WALK_Y - 0.52 * MH * SC.A, K.lerp(1.86, 1.96, io(t, 11, 13.6)), 1160) },
  // 3 the sitting man: he follows him with his eyes as he passes
  { a: 13.6, b: 16.6, cam: (t) => look(K.lerp(-20, -60, K.prog(t, 13.6, 16.6)), SEAT_Y - 0.3 * MH, K.lerp(1.7, 1.82, io(t, 13.6, 16.6)), 1300) },
  // 4 wide two-shot: the first man walks away down the lane
  { a: 16.6, b: 22.6, cam: (t) => look(kk(t, [[16.6, -390], [22.6, -520]]), GY - 0.35 * MH, kk(t, [[16.6, 0.92], [22.6, 0.95]]), 1330) },
  // 5 the quiet lane: the shade, the dust in the light, the pigeons
  { a: 22.6, b: 27.6, fade: 0.8, cam: (t) => look(kk(t, [[22.6, -40], [27.6, 10]]), SEAT_Y - 0.62 * MH, kk(t, [[22.6, 1.24], [27.6, 1.36]]), 1250) },
  // 6 wide (as 1): the second man comes
  { a: 27.6, b: 33.0, cam: (t) => look(kk(t, [[27.6, 440], [33, 300]]), GY - 0.35 * MH, kk(t, [[27.6, 0.9], [33, 0.98]]), 1330) },
  // 7 two-shot: he passes in front of the sitting man
  { a: 33.0, b: 38.4, cam: (t) => look(kk(t, [[33, 150], [38.4, 40]]), SEAT_Y - 0.3 * MH, kk(t, [[33, 1.45], [38.4, 1.56]]), 1330) },
  // 8a wide (as 4): he walks away
  { a: 38.4, b: 43.7, cam: (t) => look(kk(t, [[38.4, -390], [43.7, -480]]), GY - 0.35 * MH, kk(t, [[38.4, 0.92], [43.7, 0.95]]), 1330) },
  // 8b the sitting man alone, looking after him
  { a: 43.7, b: 47.4, cam: (t) => look(kk(t, [[43.7, -140], [47.4, -170]]), SEAT_Y - 0.45 * MH, kk(t, [[43.7, 2.0], [47.4, 2.12]]), 1210) },
  // 9 close: his dusty feet; the camera rises to his lowered head
  { a: 47.4, b: 52.0, cam: (t) => look(wX('B', t) - 30, kk(t, [[47.4, WALK_Y - 0.1 * MH], [49.4, WALK_Y - 0.11 * MH], [52.0, WALK_Y - 0.66 * MH * SC.B]]), kk(t, [[47.4, 6.0], [49.4, 5.7], [52.0, 2.1]]), kk(t, [[47.4, 1500], [49.4, 1480], [52.0, 1150]])) },
  // 10 the hadith's image
  { a: 52.0, b: 58.8, fade: 1.0, vision: true },
  // 11 golden light: he walks out of the lane towards the palm gardens (the hadith pages come over this shot)
  { a: 58.8, b: 1e9, fade: 1.0, cam: (t) => look(kk(t, [[58.8, -2500], [76.2, -2600]]), GY, kk(t, [[58.8, 0.95], [66, 0.82], [76.2, 0.78]]), kk(t, [[58.8, 1560], [66, 1720], [76.2, 1760]])) },
];
function shotAt(t) { for (let i = SHOTS.length - 1; i >= 0; i--) if (t >= SHOTS[i].a) return i; return 0; }
function camOf(i, t) { const sh = SHOTS[i]; if (sh.vision) return { vision: true }; const c = sh.cam(t); c.hz = c.hy + (-40 - c.y) * c.z; return c; }
function camAt(t) { return camOf(shotAt(t), t); }

// ------------------------------------------------------------------ setup: walks, painted facades, the crowd sprites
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
  // the distant town (p = 0.5): roofs, domes, palms
  let X = -4200, i = 0;
  while (X < 4200) {
    const r = K.rnd(i, 3);
    let type = r < 0.5 ? 'house' : r < 0.8 ? 'palm' : 'house2';
    if (i === 9 || i === 24) type = 'dome';
    const w = type === 'palm' ? 60 : K.rr(i, 4, 140, 260);
    MID.push({ X, w, h: type === 'palm' ? K.rr(i, 5, 260, 380) : K.rr(i, 5, 120, 300), type, k: K.rr(i, 6, -0.07, 0.07), i });
    X += (type === 'palm' ? K.rr(i, 7, 50, 140) : w * K.rr(i, 8, 0.75, 1.05));
    i++;
  }
  for (const [lit, sh] of [['#fffaf2', '#c3cddd'], ['#ffdcb0', '#c08a96']]) {
    const [c, x] = K.mk(2400, 820);
    for (let i = 0; i < 15; i++) {
      const cx = K.rnd(i, 421) * 2400, cy = 140 + Math.pow(K.rnd(i, 422), 0.8) * 600, L = 260 + K.rnd(i, 423) * 520, T = 26 + K.rnd(i, 424) * 40 * (cy / 820 + 0.4);
      for (let k = 0; k < 60; k++) {
        const u = K.rnd(i * 97 + k, 405) - 0.5, v = K.rnd(i * 97 + k, 406), dx = u * L, bump = Math.cos(u * Math.PI) * T;
        const yy = cy - v * bump, col = K.mix(sh, lit, Math.pow(v, 0.7));
        for (const ox of [0, 2400, -2400]) K.dab(x, cx + dx + ox, yy, 50 + K.rnd(i * 97 + k, 407) * 140 * Math.cos(u * 2.6), 6 + 14 * K.rnd(i * 97 + k, 408), (K.rnd(i * 97 + k, 409) - 0.5) * 0.06, col, 0.35, i * 1000 + k, 4);
      }
    }
    CLOUD.push(c);
  }
  for (let j = 0; j < 60; j++) FARP.push({ X: -4200 + j * 150 + K.rr(j, 9, -40, 40), h: K.rr(j, 10, 70, 140), i: j });
  // men like the first (shot 10): pre-painted standing figures, both facings, two postures
  const s = 300, cw = Math.ceil(s * 1.25), ch = Math.ceil(s * 1.3);
  const lt = { dir: 1, rim: '#ffc27a', rimA: 0.85, key: '#ffe0b0', keyA: 0.12, amb: '#3a2416', ambA: 0.12, tex: 0.12 };
  for (const facing of [1, -1]) for (const v of [0, 1]) {
    const [c, x] = K.mk(cw, ch);
    const pose = K.standPose({ lean: -0.01, headTilt: -0.04, hands: v ? [[-0.02, -0.5], [0.05, -0.66]] : [[-0.02, -0.5], [0.02, -0.49]] });
    K.figure(x, cw / 2, ch - s * 0.1, s, facing, pose, LOOK.A, lt, { shadow: false });
    CROWD.push({ c, facing, v, s, cw, ch });
  }
}

// ------------------------------------------------------------------ painting a facade (once, at PS x resolution)
function wallPath(x, f, wob) {
  const w = f.w, h = f.h;
  x.beginPath(); x.moveTo(-2, 4);
  x.lineTo(-1, -h * 0.5);
  if (f.par === 'ruin') {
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
  const g = x.createLinearGradient(0, -h, 0, 0);
  g.addColorStop(0, K.shade(col, 0.08)); g.addColorStop(0.7, col); g.addColorStop(1, K.shade(col, -0.16));
  wallPath(x, f, 3); x.fillStyle = g; x.fill();
  x.save(); wallPath(x, f, 3); x.clip();
  for (let i = 0; i < (w * h) / 260; i++) {
    const cx = K.rnd(i, S) * w, cy = -K.rnd(i, S + 1) * h;
    K.dab(x, cx, cy, 18 + K.rnd(i, S + 2) * 60, 3 + K.rnd(i, S + 3) * 7, (K.rnd(i, S + 4) - 0.5) * 0.25, K.shade(col, (K.rnd(i, S + 5) - 0.5) * 0.18), 0.32, i + S * 1000, 3);
  }
  const nPatch = f.kind === 'wall' ? 3 : 2;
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
  if (f.kind === 'wall') {
    x.strokeStyle = K.rgba('#3a2414', 0.55); x.lineWidth = 1.6;
    for (let q = 0; q < 6; q++) {
      let cx = K.rr(q, S + 13, 10, w - 10), cy = -K.rr(q, S + 14, 20, h - 30);
      x.beginPath(); x.moveTo(cx, cy);
      for (let st = 0; st < 6; st++) { cx += K.rr(q * 7 + st, S + 15, -10, 10); cy += K.rr(q * 7 + st, S + 16, 8, 18); x.lineTo(cx, cy); }
      x.stroke();
    }
  }
  const eg = x.createLinearGradient(0, 0, w, 0);
  eg.addColorStop(0, K.rgba('#fff4dc', 0.16)); eg.addColorStop(0.08, K.rgba('#fff4dc', 0)); eg.addColorStop(0.9, K.rgba('#2a1a10', 0)); eg.addColorStop(1, K.rgba('#2a1a10', 0.22));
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
  if (f.par !== 'ruin' && f.kind !== 'wall') {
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
    x.fillStyle = K.shade(col, -0.22); x.beginPath(); x.roundRect(dx - 8, -6, dw + 16, 8, 3); x.fill();
  }
  if (f.kind === 'shop') paintShopFront(x, f);
  return { c, f, pad, top, X0: f.x0 - pad, Y0: BASE - h - top, w: w + 2 * pad, h: h + top + 6 };
}
function paintWindow(x, f, wd) {
  const [cx, cy, kind, ww = 0, wh = 0, shutter = '#6e4a2c'] = wd;
  const dark = '#22160e';
  if (kind === 'tri') {
    x.fillStyle = dark;
    for (let k = -1; k <= 1; k++) { x.beginPath(); x.moveTo(cx + k * 22 - 7, cy + 8); x.lineTo(cx + k * 22, cy - 8); x.lineTo(cx + k * 22 + 7, cy + 8); x.closePath(); x.fill(); }
  } else if (kind === 'slit') {
    x.fillStyle = dark; x.beginPath(); x.roundRect(cx - 6, cy - 22, 12, 44, [6, 6, 1, 1]); x.fill();
  } else if (kind === 'square') {
    x.fillStyle = K.shade(f.col, 0.1); x.fillRect(cx - 30, cy - 30, 60, 60);
    x.fillStyle = dark; x.fillRect(cx - 24, cy - 24, 48, 48);
    x.strokeStyle = '#5a3c24'; x.lineWidth = 3; for (let k = -1; k <= 1; k++) { x.beginPath(); x.moveTo(cx + k * 12, cy - 24); x.lineTo(cx + k * 12, cy + 24); x.stroke(); }
    x.fillStyle = '#6a4a30'; x.fillRect(cx - 30, cy + 24, 60, 6);
  } else if (kind === 'arch') {
    const w2 = 26, h2 = 62;
    x.fillStyle = K.shade(f.col, 0.1); x.beginPath(); x.roundRect(cx - w2 - 6, cy - h2 / 2 - 6, 2 * w2 + 12, h2 + 12, [w2 + 6, w2 + 6, 2, 2]); x.fill();
    x.fillStyle = dark; x.beginPath(); x.roundRect(cx - w2, cy - h2 / 2, 2 * w2, h2, [w2, w2, 1, 1]); x.fill();
    x.fillStyle = shutter;
    x.beginPath(); x.roundRect(cx - w2 - 16, cy - h2 / 2 + 10, 14, h2 - 10, 2); x.fill();
    x.beginPath(); x.roundRect(cx + w2 + 2, cy - h2 / 2 + 10, 14, h2 - 10, 2); x.fill();
    x.strokeStyle = K.rgba('#000000', 0.25); x.lineWidth = 1.2;
    for (const sx of [cx - w2 - 9, cx + w2 + 9]) for (let k = 0; k < 6; k++) { x.beginPath(); x.moveTo(sx - 5, cy - h2 / 2 + 16 + k * 8); x.lineTo(sx + 5, cy - h2 / 2 + 16 + k * 8); x.stroke(); }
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
  }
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
        const jw = 26 + 14 * K.rnd(n + f.seed, 36), jh = 40 + 26 * K.rnd(n + f.seed, 37), c = jarCols[n % jarCols.length];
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
  x.fillStyle = '#9a7040'; x.beginPath(); x.ellipse(o0 + 70, -20, 40, 22, 0, 0, Math.PI, true); x.fill();
  const shg = x.createLinearGradient(0, -oh, 0, -oh + 80); shg.addColorStop(0, K.rgba('#000000', 0.45)); shg.addColorStop(1, K.rgba('#000000', 0));
  x.fillStyle = shg; x.fillRect(o0, -oh, o1 - o0, 80);
  x.restore();
  x.fillStyle = '#6e4a2e'; x.fillRect(o0 - 16, -oh - 18, o1 - o0 + 32, 20);
  x.fillRect(o0 - 14, -oh, 14, oh); x.fillRect(o1, -oh, 14, oh);
  x.fillStyle = K.rgba('#000000', 0.2); for (let u = o0 - 10; u < o1 + 10; u += 30) x.fillRect(u, -oh - 16, 2, 16);
}

// ------------------------------------------------------------------ sky, far land, distant town
function sky(ctx, t, P, cam) {
  const hz = cam.hz;
  const g = ctx.createLinearGradient(0, Math.min(0, hz - 1500), 0, hz);
  g.addColorStop(0, P.top); g.addColorStop(0.5, P.mid); g.addColorStop(0.86, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, K.W, Math.max(0, hz + 2));
  ctx.fillStyle = P.hor; ctx.fillRect(0, hz, K.W, K.H - hz);
  if (P.sunA > 0.01) {
    const sx = P.sunX * K.W - cam.x * 0.02, sy = hz - P.sunY;
    K.sun(ctx, sx, sy, 34, P.sunA * K.clamp((hz + 30 - sy) / 120), { col: '#fff4d8', halo: K.mix('#ffd9a0', '#ff9a5a', P.gold) });
  }
  clouds(ctx, t, P, cam);
}
function clouds(ctx, t, P, cam) {
  const hz = cam.hz, w = 2400, h = 820, sc = 1 + (cam.z - 1) * 0.04, y = hz - 230 - h * sc, off = -(((t * 9 + cam.x * 0.04) % w) + w) % w;
  ctx.save();
  for (const [c, a] of [[CLOUD[0], 0.85 * (1 - P.gold)], [CLOUD[1], 0.85 * P.gold]]) {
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
    if (m.type === 'palm') { palm(ctx, sx, base, h, 0.5 * Math.sin(t * 0.7 + m.i), K.shade(K.mix(P.mid1, '#4a5a3a', 0.25), m.k), col); continue; }
    ctx.fillRect(sx, base - h, w, h + 4);
    if (m.type === 'dome') { ctx.beginPath(); ctx.ellipse(sx + w / 2, base - h, w * 0.32, w * 0.3, 0, Math.PI, 0); ctx.fill(); }
    for (let u = 4 * zp; u < w - 8 * zp; u += 18 * zp) { ctx.beginPath(); ctx.moveTo(sx + u, base - h); ctx.lineTo(sx + u + 6 * zp, base - h - 12 * zp); ctx.lineTo(sx + u + 12 * zp, base - h); ctx.fill(); }
    const nw = Math.max(1, Math.floor(w / (60 * zp)));
    for (let k = 0; k < nw; k++) {
      const wx = sx + (k + 0.5) * (w / nw), wy = base - h * 0.62;
      ctx.fillStyle = K.shade(col, -0.25); ctx.fillRect(wx - 4 * zp, wy - 8 * zp, 8 * zp, 14 * zp);
    }
  }
  K.haze(ctx, base - 30 * zp, 90 * zp, P.hazeC, P.hazeA * 0.8);
}

// ------------------------------------------------------------------ the lane (town layer: graded as a whole)
function S(cam, X, Y, p = 1) { return K.proj(cam, X, Y, p); }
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
function shopProps(x, cam, t) {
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
// date palms behind the walls and in the gardens at the end of the lane (fronds sway)
function palms(x, cam, t, P) {
  for (const [X, hh] of PALMS) {
    const [px, py, z] = S(cam, X, BASE - 20), h = hh * z;
    if (px < -400 || px > K.W + 400) continue;
    const sway = Math.sin(t * 0.8 + X) * 0.5 + Math.sin(t * 1.9 + X * 0.3) * 0.2;
    const trunk = '#7a5a3c', leaf = K.mix('#4f6a3a', '#7a6a3a', P.gold * 0.4), leafD = K.shade(leaf, -0.25);
    const tx = px + 18 * z + sway * 6 * z, ty = py - h;
    x.save(); x.lineCap = 'round';
    x.strokeStyle = trunk; x.lineWidth = 24 * z;
    x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo(px + 30 * z, py - h * 0.5, tx, ty); x.stroke();
    x.strokeStyle = K.rgba('#000000', 0.22); x.lineWidth = 3 * z;
    for (let k = 1; k < 14; k++) { const u = k / 14, cx = K.lerp(px, tx, u) + Math.sin(u * Math.PI) * 18 * z, cy = K.lerp(py, ty, u); x.beginPath(); x.moveTo(cx - 11 * z, cy); x.lineTo(cx + 11 * z, cy - 5 * z); x.stroke(); }
    for (let k = 0; k < 11; k++) {
      const a = -Math.PI / 2 + (k / 10 - 0.5) * 3.6 + sway * 0.05 * (k % 2 ? 1 : -1), L = (hh * 0.3 + 40 * (k % 3)) * z;
      const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.55 + L * 0.32;
      x.fillStyle = k % 2 ? leaf : leafD;
      x.beginPath(); x.moveTo(tx, ty);
      x.quadraticCurveTo(tx + Math.cos(a) * L * 0.6, ty + Math.sin(a) * L * 0.6 - L * 0.16, ex, ey);
      x.quadraticCurveTo(tx + Math.cos(a) * L * 0.5, ty + Math.sin(a) * L * 0.5 + L * 0.03, tx, ty + 4 * z); x.fill();
    }
    x.restore();
  }
}
// the palm-frond awning against the plain wall: its shade, the mat, the water jar on its stand (drawn behind the man)
function awningBack(x, cam, t, P) {
  const z = cam.z, A = AWN;
  const [bx0, by0] = S(cam, A.x0, BASE - A.back), [bx1] = S(cam, A.x1, BASE - A.back);
  if (bx1 < -200 || bx0 > K.W + 200) return;
  // shade on the wall under the roof and on the ground under it
  const [wx0, wyTop] = S(cam, A.x0 + 10, BASE - A.back + 10), [wx1, wyB] = S(cam, A.x1 - 10, BASE);
  x.fillStyle = K.rgba('#3a2414', 0.26); x.fillRect(wx0, wyTop, wx1 - wx0, wyB - wyTop);
  const [gx0, gy0] = S(cam, A.x0 - 20, BASE), [gx1, gy1] = S(cam, A.x1 + 30, A.poleY + 18);
  const sg = x.createLinearGradient(0, gy0, 0, gy1); sg.addColorStop(0, K.rgba('#3a2414', 0.34)); sg.addColorStop(1, K.rgba('#3a2414', 0.08));
  x.fillStyle = sg; x.beginPath(); x.moveTo(gx0 + 10 * z, gy0); x.lineTo(gx1, gy0); x.lineTo(gx1 + 40 * z * P.dir * -1, gy1); x.lineTo(gx0 + 40 * z * P.dir * -1, gy1); x.closePath(); x.fill();
  // the woven mat
  const [m0, my0] = S(cam, CX - 165, SEAT_Y - 14), [m1, my1] = S(cam, CX + 118, SEAT_Y + 12);
  x.fillStyle = '#9a4a32'; x.beginPath(); x.moveTo(m0 + 12 * z, my0); x.lineTo(m1 - 8 * z, my0); x.lineTo(m1, my1); x.lineTo(m0, my1); x.closePath(); x.fill();
  x.save(); x.clip();
  x.strokeStyle = K.rgba('#f0d8a8', 0.45); x.lineWidth = 2 * z;
  for (let k = 0; k < 4; k++) { const yy = K.lerp(my0, my1, (k + 0.5) / 4); x.beginPath(); x.moveTo(m0, yy); x.lineTo(m1, yy); x.stroke(); }
  x.fillStyle = K.rgba('#3a1a10', 0.25); for (let u = m0; u < m1; u += 14 * z) x.fillRect(u, my0, 3 * z, my1 - my0);
  x.restore();
  // the water jar on its wooden stand (left of the man)
  const [jx, jy] = S(cam, CX - 105, SEAT_Y - 6), r = 34 * z;
  x.strokeStyle = '#5a3a22'; x.lineWidth = 5 * z; x.lineCap = 'round';
  for (const dx of [-0.8, 0, 0.8]) { x.beginPath(); x.moveTo(jx + dx * r * 0.8, jy); x.lineTo(jx + dx * r * 0.3, jy - r * 1.0); x.stroke(); }
  x.fillStyle = '#6a4428'; x.fillRect(jx - r * 0.9, jy - r * 1.05, r * 1.8, 6 * z);
  const jg = x.createRadialGradient(jx - r * 0.35, jy - r * 1.9, r * 0.1, jx, jy - r * 1.7, r * 1.3); jg.addColorStop(0, '#c98258'); jg.addColorStop(1, '#7a4024');
  x.fillStyle = jg; x.beginPath(); x.ellipse(jx, jy - r * 1.75, r * 0.82, r * 0.78, 0, 0, K.TAU); x.fill();
  x.fillStyle = '#8a4c2c'; x.fillRect(jx - r * 0.28, jy - r * 2.75, r * 0.56, r * 0.32);
  x.fillStyle = '#a8603a'; x.beginPath(); x.ellipse(jx, jy - r * 2.75, r * 0.36, r * 0.1, 0, 0, K.TAU); x.fill();
  // a drop of water slipping down the cool jar now and then
  const dk = ((t * 0.37) % 1);
  x.fillStyle = K.rgba('#e8f0ff', 0.55 * Math.sin(Math.PI * dk)); x.beginPath(); x.ellipse(jx + r * 0.42, jy - r * (2.1 - 0.8 * dk), 2.4 * z, 3.4 * z, 0, 0, K.TAU); x.fill();
  x.fillStyle = K.rgba('#ffffff', 0.14); x.beginPath(); x.ellipse(jx - r * 0.38, jy - r * 1.85, r * 0.16, r * 0.34, 0, 0, K.TAU); x.fill();
}
// the roof of fronds on two palm-trunk poles (drawn in front of the man)
function awningFront(x, cam, t, P) {
  const z = cam.z, A = AWN;
  const pts = [S(cam, A.x0, BASE - A.back), S(cam, A.x1, BASE - A.back), S(cam, A.x1 + 20, A.poleY - A.front), S(cam, A.x0 - 20, A.poleY - A.front)];
  if (pts[1][0] < -200 || pts[0][0] > K.W + 200) return;
  // poles
  for (const X of [A.x0 + 6, A.x1 - 6]) {
    const [px, py] = S(cam, X, A.poleY), [, pt] = S(cam, X, A.poleY - A.front - 6);
    const g = x.createLinearGradient(px - 9 * z, 0, px + 9 * z, 0); g.addColorStop(0, '#4a3220'); g.addColorStop(0.5, '#7a5634'); g.addColorStop(1, '#4a3220');
    x.fillStyle = g; x.fillRect(px - 9 * z, pt, 18 * z, py - pt);
    x.strokeStyle = K.rgba('#000000', 0.25); x.lineWidth = 2 * z;
    for (let yy = pt + 14 * z; yy < py; yy += 22 * z) { x.beginPath(); x.moveTo(px - 9 * z, yy); x.lineTo(px + 9 * z, yy - 4 * z); x.stroke(); }
  }
  // the thatch: a sloping band of fronds with a ragged front fringe that stirs in the breeze
  x.fillStyle = '#8a6c42'; x.beginPath(); pts.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); x.closePath(); x.fill();
  x.save(); x.clip();
  for (let i = 0; i < 70; i++) {
    const u = K.rnd(i, 801), v = K.rnd(i, 802);
    const xa = K.lerp(K.lerp(pts[0][0], pts[1][0], u), K.lerp(pts[3][0], pts[2][0], u), v), ya = K.lerp(K.lerp(pts[0][1], pts[1][1], u), K.lerp(pts[3][1], pts[2][1], u), v);
    x.strokeStyle = K.shade('#8a6c42', (K.rnd(i, 803) - 0.5) * 0.5); x.lineWidth = (3 + 4 * K.rnd(i, 804)) * z;
    x.beginPath(); x.moveTo(xa - 30 * z, ya - 4 * z); x.quadraticCurveTo(xa, ya - 10 * z, xa + 34 * z, ya + 6 * z); x.stroke();
  }
  const sh = x.createLinearGradient(0, pts[0][1], 0, pts[3][1]); sh.addColorStop(0, K.rgba('#2a1a0c', 0.35)); sh.addColorStop(1, K.rgba('#ffe0a8', 0.12));
  x.fillStyle = sh; x.fillRect(pts[3][0] - 40 * z, pts[0][1], pts[2][0] - pts[3][0] + 80 * z, pts[3][1] - pts[0][1] + 4);
  x.restore();
  for (let u = pts[3][0]; u < pts[2][0]; u += 7 * z) {
    const L = (14 + 16 * K.rnd(Math.round(u / z), 811)) * z, sw = Math.sin(t * 2.1 + u * 0.03) * 3 * z, yb = K.lerp(pts[3][1], pts[2][1], (u - pts[3][0]) / (pts[2][0] - pts[3][0]));
    x.strokeStyle = K.shade('#7a5c36', (K.rnd(Math.round(u / z), 812) - 0.5) * 0.4); x.lineWidth = 3 * z;
    x.beginPath(); x.moveTo(u, yb - 4 * z); x.quadraticCurveTo(u + sw * 0.5, yb + L * 0.5, u + sw, yb + L); x.stroke();
  }
}
// two pigeons on the parapet of the plain wall: they peck and hop (life in the quiet shot)
function pigeons(x, cam, t) {
  const top = BASE - 470;
  for (const [X0, ph] of [[150, 0], [215, 1.7]]) {
    const hop = Math.max(0, Math.sin((t + ph) * 0.9)) > 0.97 ? 1 : 0, peck = Math.max(0, Math.sin((t + ph) * 3.1)) ** 6;
    const X = X0 + 20 * Math.floor((t + ph) * 0.9 / K.TAU) % 40;
    const [px, py, z] = S(cam, X, top - 6 - 8 * hop), s = 16 * z;
    if (px < -40 || px > K.W + 40) continue;
    const f = Math.sin((t + ph) * 0.4) > 0 ? 1 : -1;
    x.save(); x.translate(px, py); x.scale(f, 1);
    x.fillStyle = '#8a8c96'; x.beginPath(); x.ellipse(0, -s * 0.7, s * 1.1, s * 0.62, -0.15, 0, K.TAU); x.fill();
    x.fillStyle = '#6a6c78'; x.beginPath(); x.moveTo(-s * 0.9, -s * 0.8); x.lineTo(-s * 1.9, -s * 0.55); x.lineTo(-s * 0.8, -s * 0.45); x.closePath(); x.fill();
    x.fillStyle = '#9a9ca6'; x.beginPath(); x.arc(s * 0.85, -s * (1.25 - 0.55 * peck), s * 0.42, 0, K.TAU); x.fill();
    x.fillStyle = '#c8a070'; x.fillRect(s * 1.2, -s * (1.27 - 0.55 * peck), s * 0.32, s * 0.12);
    x.strokeStyle = '#b06a50'; x.lineWidth = 1.5 * z; x.beginPath(); x.moveTo(-s * 0.1, -s * 0.15); x.lineTo(-s * 0.1, 0); x.moveTo(s * 0.2, -s * 0.15); x.lineTo(s * 0.25, 0); x.stroke();
    x.restore();
  }
}

// ------------------------------------------------------------------ grading, soft, dust
function gradeLayer(col) {
  if (col === '#ffffff') return;
  MSKX.globalCompositeOperation = 'copy'; MSKX.drawImage(TL, 0, 0);
  TLX.globalCompositeOperation = 'multiply'; TLX.fillStyle = col; TLX.fillRect(0, 0, K.W, K.H);
  TLX.globalCompositeOperation = 'destination-in'; TLX.drawImage(MSK, 0, 0);
  TLX.globalCompositeOperation = 'source-over';
}
function dust(x, cam, t, P) {
  if (P.dust <= 0.02) return;
  K.motes(x, t, { n: 46, y0: 300, y1: 1800, col: '#fff0d0', a: 0.35 * P.dust, r: [1.2, 3.2], rise: 6, seed: 23, sway: 60 });
}
// light shafts slanting under the awning, with dust turning in them (the quiet shot)
function shafts(ctx, cam, t, a) {
  if (a <= 0.01) return;
  const [x0, y0, z] = S(cam, AWN.x0 + 40, BASE - AWN.back + 30), [x1, y1] = S(cam, AWN.x1 - 60, SEAT_Y + 10);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let k = 0; k < 3; k++) {
    const u = (k + 0.5) / 3, xa = K.lerp(x0, x1, u) - 60 * z, w = (26 + 14 * k) * z, sw = Math.sin(t * 0.3 + k) * 6 * z;
    const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.rgba('#ffe6b8', 0.0)); g.addColorStop(0.3, K.rgba('#ffe6b8', 0.12 * a)); g.addColorStop(1, K.rgba('#ffe6b8', 0.0));
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(xa + sw, y0); ctx.lineTo(xa + w + sw, y0); ctx.lineTo(xa + w + 120 * z, y1); ctx.lineTo(xa + 120 * z, y1); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  K.motes(ctx, t, { n: 40, x0: x0, x1: x1 + 120 * z, y0: y0, y1: y1, col: '#fff2d8', a: 0.5 * a, r: [1.2, 2.8], rise: 4, seed: 51, sway: 30 });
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
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
function turn(t, a, from, to, d = 0.3) {
  if (t <= a) return from; if (t >= a + d) return to;
  const u = (t - a) / d, f = K.lerp(from, to, (1 - Math.cos(Math.PI * u)) / 2);
  return Math.sign(f || to) * Math.max(0.14, Math.abs(f));
}
const breathe = (t, ph = 0) => 0.004 * Math.sin(t * 1.9 + ph);
const LAP = [[0.16, -0.17], [0.18, -0.16]];

// A: the first man (tall; burgundy robe, gold cloak, white turban): an upright, unhurried walk, his hand at his cloak
function stateA(t) {
  const a = { who: 'A', X: 0, Y: WALK_Y, sc: SC.A, facing: -1, look: LOOK.A, on: t >= 5.0 && t < 22.8 };
  const ws = walkState('A', t); a.X = ws.X;
  const p = K.walkPose(ws.walking ? ws.walking.dist : 0, { stride: 0.56, lean: -0.005, swing: 0.2 });
  p.hands[1] = [0.05 + 0.006 * Math.sin((ws.walking?.dist || 0) * 10), -0.66];
  p.headTilt = -0.035 + p.headTilt * 0.5;
  a.pose = p; return a;
}
// B: the second man (slight; faded patched robe, a worn cap, dust): a slow walk, a little bent, head lowered
function stateB(t) {
  const on = (t >= 27.9 && t < 52.2) || t >= 58.8;
  const a = { who: 'B', X: 0, Y: WALK_Y, sc: SC.B, facing: -1, look: LOOK.B, on };
  const ws = walkState('B', t); a.X = ws.X;
  const p = K.walkPose(ws.walking ? ws.walking.dist : 0, { stride: 0.5, lean: 0.085, swing: 0.24 });
  p.headTilt = 0.09 + p.headTilt;
  a.pose = p; return a;
}
// C: the man sitting in the shade (slate-blue robe, white turban): he follows each passer-by with his eyes and speaks of
// him with his open hand
function stateC(t) {
  const a = { who: 'C', X: CX + 40, Y: SEAT_Y, sc: SC.C, facing: 1, look: LOOK.C, on: t >= 5.0 && t < 52.0 };
  let head = breathe(t, 0.7), lean = 0.04, hn = LAP[1];
  // facing: towards the market (where they come from), then after each man as he passes
  // (each turn happens while the passer-by crosses in front of him, or on a cut)
  if (t < 13.7) a.facing = 1;
  else if (t < 27.6) a.facing = turn(t, 13.7, 1, -1, 0.4);
  else if (t < 36.85) a.facing = 1;
  else a.facing = turn(t, 36.85, 1, -1, 0.4);
  // watching the passer-by come: the head rises a little
  head += -0.05 * pulse(t, 9.0, 10.0, 13.6, 14.2) - 0.05 * pulse(t, 31.0, 32.0, 36.6, 37.2);
  // speaking: the open hand goes out towards the man, small beats; a nod
  const talk = Math.max(pulse(t, 14.5, 14.9, 16.1, 16.6), pulse(t, 17.0, 17.4, 21.8, 22.4), pulse(t, 33.4, 33.8, 37.6, 38.0), pulse(t, 38.4, 38.8, 43.2, 43.6), pulse(t, 44.0, 44.4, 46.8, 47.3));
  const beat = Math.sin((t - 14.5) * 2 * Math.PI * 0.75) * 0.025;
  hn = mixP(LAP[1], [0.27, -0.38 + beat], talk);
  lean += 0.03 * talk;
  head += 0.05 * pulse(t, 19.2, 19.4, 19.6, 19.8) + 0.05 * pulse(t, 41.0, 41.2, 41.4, 41.6);
  // quiet: hands in the lap, the head bowed a little (the silence)
  head += 0.07 * pulse(t, 23.6, 24.4, 27.0, 27.6) + 0.08 * pulse(t, 45.8, 46.4, 47.4, 48.0);
  a.pose = K.sitPose({ seat: 0, lean, hands: [LAP[0], hn], headTilt: head });
  return a;
}
function keeper(t, who, X, ph) {
  const a = { who, X, Y: INSIDE.Y, sc: INSIDE.sc, facing: who === 'K1' ? 1 : -1, look: LOOK[who], on: true, keeper: true };
  const cyc = ((t + ph) % 3.4) / 3.4, up = Math.sin(Math.PI * K.clamp(cyc / 0.7));
  a.pose = K.standPose({ lean: 0.02, hands: [mixP([0.08, -0.5], [0.18, -0.78], up * 0.6), mixP([0.12, -0.55], [0.26, -0.86], up)], headTilt: -0.1 * up + breathe(t, ph) });
  return a;
}
function passerState(p, t) {
  const sc = BACK.sc, X = p.x0 + p.dir * p.v * (t - p.t0);
  return { X, Y: BACK.Y, sc, facing: p.dir, look: PASS_LOOKS[p.look], pose: K.walkPose((p.v * Math.max(0, t - p.t0)) / (MH * sc), { lean: 0.04 }), passer: true };
}

// ------------------------------------------------------------------ details on the figures
function bodyScr(a, p) {
  const P = a.pose, hip = P.hip, lean = P.lean || 0, { sx, sy, s } = a.screen;
  const q = [p[0] + hip[0], p[1] + hip[1] + 0.5], dx = q[0] - hip[0], dy = q[1] - hip[1], c = Math.cos(lean), sn = Math.sin(lean);
  const r = [hip[0] + dx * c - dy * sn, hip[1] + dx * sn + dy * c];
  return [sx + a.facing * r[0] * s, sy + r[1] * s];
}
// patches sewn on the second man's robe
function patches(ctx, a) {
  const s = a.screen.s;
  for (const [u, v, r, col] of [[0.035, -0.36, 0.05, '#a8946e'], [-0.035, -0.64, 0.042, '#6e5e46'], [0.02, -0.2, 0.038, '#7e6a4e']]) {
    const [x, y] = bodyScr(a, [u, v]);
    ctx.save(); ctx.translate(x, y); ctx.rotate((a.pose.lean || 0) * a.facing + 0.1);
    ctx.fillStyle = col; ctx.fillRect(-r * s / 2, -r * s / 2, r * s, r * s * 0.9);
    ctx.strokeStyle = K.rgba('#2a1e14', 0.5); ctx.lineWidth = Math.max(1, s * 0.003); ctx.setLineDash([s * 0.006, s * 0.005]);
    ctx.strokeRect(-r * s / 2 + s * 0.003, -r * s / 2 + s * 0.003, r * s - s * 0.006, r * s * 0.9 - s * 0.006); ctx.setLineDash([]);
    ctx.restore();
  }
}
// «أشعث أغبر»: wisps of unkempt hair from under the cap, dust on the hem and the feet
function dishevelled(ctx, a) {
  const s = a.screen.s, P = a.pose, hc = P._hc;
  if (!hc) return;
  const hx = a.screen.sx + a.facing * hc[0] * s, hy = a.screen.sy + hc[1] * s;
  ctx.save(); ctx.strokeStyle = '#3a2c20'; ctx.lineWidth = Math.max(1, s * 0.0045); ctx.lineCap = 'round';
  for (const [u, v, L] of [[-0.046, -0.005, 0.02], [-0.05, 0.012, 0.017], [-0.04, 0.022, 0.014], [0.03, -0.03, 0.01]]) {
    const ax = hx + a.facing * u * s, ay = hy + v * s;
    ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo(ax - a.facing * L * 0.6 * s, ay + L * 0.3 * s, ax - a.facing * L * s, ay + L * 0.9 * s); ctx.stroke();
  }
  ctx.restore();
}
// the first man's fine clothes: an embroidered gold band at the cloak's edge and a sash
function finery(ctx, a) {
  const s = a.screen.s;
  ctx.save(); ctx.strokeStyle = '#f6dc8a'; ctx.lineWidth = Math.max(1.5, s * 0.008); ctx.lineCap = 'round';
  const p0 = bodyScr(a, [0.045, -0.79]), p1 = bodyScr(a, [0.028, -0.5]), p2 = bodyScr(a, [0.03, -0.14]);
  ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.quadraticCurveTo(p1[0], p1[1], p2[0], p2[1]); ctx.stroke();
  ctx.strokeStyle = '#e8c060'; ctx.lineWidth = Math.max(2, s * 0.014);
  const w0 = bodyScr(a, [-0.07, -0.53]), w1 = bodyScr(a, [0.068, -0.55]);
  ctx.beginPath(); ctx.moveTo(w0[0], w0[1]); ctx.lineTo(w1[0], w1[1]); ctx.stroke();
  ctx.restore();
}
function castShadow(ctx, sx, sy, s, P, a) {
  const L = P.shadowL;
  if (L <= 0.05) return;
  ctx.save(); ctx.globalAlpha = 0.2 * Math.min(1, L) * (a.alpha ?? 1);
  ctx.translate(sx, sy); ctx.transform(1, 0, P.dir * L * 0.9, 0.12, 0, 0);
  ctx.drawImage(K.glowSprite('#1a0e06'), -s * 0.16, -s * 1.0, s * 0.32, s * 1.0);
  ctx.restore();
}
function drawActor(ctx, cam, a, P) {
  const [sx, sy, z] = S(cam, a.X, a.Y), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  if (sx < -s || sx > K.W + s || sy - s > K.H + 60 || sy < -60 || al <= 0.01) return;
  a.screen = { sx, sy, s, z };
  const shaded = a.who === 'C';
  const light = { dir: P.dir, rim: P.rim, rimA: P.rimA * (shaded ? 0.45 : 1), key: '#fff1da', keyA: shaded ? 0.06 : 0.14, amb: '#2a1c14', ambA: (a.passer || a.keeper ? 0.1 : 0) + (shaded ? 0.16 : 0), tex: 0.12 };
  if (a.pose.mode === 'stand') castShadow(ctx, sx, sy, s, P, a);
  K.figure(ctx, sx, sy, s, a.facing, a.pose, a.look, light, { shadowA: 0.42 * al, alpha: al });
  if (a.who === 'B') { patches(ctx, a); dishevelled(ctx, a); }
  if (a.who === 'A') finery(ctx, a);
  // dust kicked up at each footfall in the close shot
  if (a.who === 'B' && cam.z > 2.2) footDust(ctx, a, CUR_T);
}
function footDust(ctx, a, t) {
  const w = walkState('B', t).w; if (!w) return;
  const per = (STEP * MH * w.sc) / w.V;
  for (let k = 0; k < 3; k++) {
    const tk = w.a + (Math.floor((t - w.a) / per) - k) * per, age = t - tk;
    if (age < 0 || age > 1.2 || tk < w.a) continue;
    const X = w.x0 + w.dir * w.V * (tk - w.a), [x, y, z] = [a.screen.sx + (X - a.X) * a.screen.z, a.screen.sy, a.screen.z];
    for (let j = 0; j < 5; j++) {
      const r = (10 + 26 * age) * z * (0.7 + 0.5 * K.rnd(j + k * 7, 61)), ox = (K.rnd(j + k * 7, 62) - 0.5) * 70 * z + 40 * age * z;
      K.puff(ctx, x + ox, y - 6 * z - 18 * age * z * K.rnd(j, 63), r, '#d8bc94', 0.28 * (1 - age / 1.2), j + k * 5);
    }
  }
}

// ------------------------------------------------------------------ rendering one shot (camera) at time t
function renderShot(ctx, t, cam) {
  const P = tod(t); CUR_T = t;
  sky(ctx, t, P, cam);
  far(ctx, cam, P); midTown(ctx, cam, t, P);
  const x = TLX;
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, K.W, K.H);
  ground(x, cam, t, P); palms(x, cam, t, P); facades(x, cam); shopProps(x, cam, t); pigeons(x, cam, t);
  awningBack(x, cam, t, P);
  const items = [];
  if (t < 47.4) {
    for (const p of PASSERS) { const s = passerState(p, t); if (passerOK(s.X)) items.push(s); }
    items.push(keeper(t, 'K1', 520, 0.3), keeper(t, 'K2', 1240, 1.7), keeper(t, 'K1', -1820, 2.2));
  }
  for (const f of [stateA, stateB, stateC]) { const a = f(t); if (a.on) items.push(a); }
  items.push({ prop: (c, cm) => awningFront(c, cm, t, P), Y: AWN.poleY });
  items.sort((p, q2) => p.Y - q2.Y);
  for (const a of items) {
    if (a.prop) { a.prop(x, cam); continue; }
    drawActor(x, cam, a, P);
  }
  dust(x, cam, t, P);
  gradeLayer(K.mix('#ffffff', P.grade, 1));
  ctx.drawImage(TL, 0, 0);
  const qa = t >= 22.6 && t < 27.6 ? 1 : 0.35 * (t < 52 ? 1 : 0);
  shafts(ctx, cam, t, qa);
  if (P.sunA > 0.05 && P.gold > 0.05) K.glow(ctx, P.sunX * K.W, cam.hz - P.sunY * 0.6, 900, '#ffcf96', 0.16 * P.gold * P.sunA, 'lighter', 0.8);
}

// ------------------------------------------------------------------ shot 10 (and the cover): «ملء الأرض مثل هذا»
// the second man walks on in a warm light; behind him the plain fills, row after row, with men like the first, to the
// horizon (the camera tracks him: the rows slide by with depth)
const VIS = { rows: 11, t0: 52.4, t1: 55.8 };
const storyT = (t) => (t < 5.0 ? 56.2 + 0.24 * t : t);
function drawVision(ctx, t0) {
  const t = storyT(t0), P = TOD.golden, u = K.prog(t, 52.0, 58.8);
  const hz = K.lerp(1010, 980, u), track = (t - 52.0) * 60;
  // sky
  const g = ctx.createLinearGradient(0, hz - 1400, 0, hz);
  g.addColorStop(0, P.top); g.addColorStop(0.5, P.mid); g.addColorStop(0.86, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, K.W, hz + 2);
  const sx = 0.8 * K.W, sy = hz - 150;
  K.glow(ctx, sx, sy, 700, '#ffc070', 0.35); K.sun(ctx, sx, sy, 40, 1, { col: '#fff4d8', halo: '#ffb060' });
  const cam = { x: track * 0.3, z: 1, hz, cx: 540 };
  clouds(ctx, t, { ...P, gold: 1 }, cam);
  // far hills and the plain
  ctx.fillStyle = '#b08a7c'; ctx.beginPath(); ctx.moveTo(0, hz + 4);
  for (let x = 0; x <= K.W + 10; x += 10) ctx.lineTo(x, hz - (26 + 50 * K.fbm1((x + track * 0.05) / 520, 5, 3)));
  ctx.lineTo(K.W, hz + 4); ctx.closePath(); ctx.fill();
  const pg = ctx.createLinearGradient(0, hz, 0, K.H); pg.addColorStop(0, '#e9b880'); pg.addColorStop(0.4, '#d6a272'); pg.addColorStop(1, '#a8764e');
  ctx.fillStyle = pg; ctx.fillRect(0, hz, K.W, K.H - hz);
  // furrows of light across the plain
  for (let k = 0; k < 14; k++) { const d = k / 13, y = hz + 6 + 640 * Math.pow(d, 1.7); ctx.fillStyle = K.rgba('#fff0cc', 0.06 + 0.06 * (1 - d)); ctx.fillRect(0, y, K.W, 2 + 3 * d); }
  K.haze(ctx, hz - 20, 90, '#f6c890', 0.5);
  // the rows of men like the first: far rows first; each figure rises in as the wave reaches its row
  for (let r = 0; r < VIS.rows; r++) {
    const d = r / (VIS.rows - 1), e = Math.pow(d, 1.75), y = hz + 8 + 600 * e, s = 22 + 300 * e, sp = s * 0.5;
    const off = ((track * (0.15 + 0.85 * e)) % sp + sp) % sp + (r % 2) * sp * 0.5;
    const n = Math.ceil(K.W / sp) + 3;
    for (let c = -1; c < n; c++) {
      const x = c * sp + off - sp, i = r * 100 + c;
      const ta = VIS.t0 + (VIS.t1 - VIS.t0) * (0.08 + 0.85 * d) + 0.35 * K.rnd(i + 7, 91);
      const a = K.sstep(ta, ta + 0.5, t);
      if (a <= 0.01) continue;
      const spr = CROWD[(K.rnd(i, 92) < 0.5 ? 0 : 2) + (K.rnd(i, 93) < 0.4 ? 1 : 0)], k = s / spr.s;
      const yy = y + (1 - a) * 10 * (0.3 + e);
      ctx.save(); ctx.globalAlpha = a * (0.5 + 0.42 * e);
      ctx.drawImage(spr.c, x - spr.cw * k / 2, yy - (spr.ch - spr.s * 0.1) * k, spr.cw * k, spr.ch * k);
      ctx.restore();
    }
    // the air thickens with distance
    if (r < VIS.rows - 1) K.haze(ctx, y - s * 0.4, s * 0.6, '#f4c08a', 0.16 * (1 - d));
  }
  K.haze(ctx, hz - 10, 60, '#ffd8a0', 0.35);
  // the second man in front, in the warm light, walking on
  const bs = 760, bx = 560, by = 1800, dist = (t - 52.0) * 0.42;
  ctx.save(); ctx.globalAlpha = 0.3; ctx.drawImage(K.glowSprite('#3a2010'), bx - bs * 0.3, by - bs * 0.04, bs * 0.6, bs * 0.09); ctx.restore();
  K.glow(ctx, bx + 120, by - bs * 0.6, bs * 0.9, '#ffb870', 0.22);
  const pose = K.walkPose(dist, { stride: 0.5, lean: 0.07, swing: 0.24 }); pose.headTilt = 0.08 - 0.05 * io(t, 54.0, 56.0) + pose.headTilt;
  const a = { who: 'B', X: 0, Y: 0, sc: 1, facing: -1, look: LOOK.B, pose };
  a.screen = { sx: bx, sy: by, s: bs, z: 1 };
  K.figure(ctx, bx, by, bs, -1, pose, LOOK.B, { dir: 1, rim: '#ffc07a', rimA: 0.95, key: '#ffe2b8', keyA: 0.16, amb: '#3a2414', ambA: 0.06, tex: 0.12 }, { shadow: false });
  patches(ctx, a); dishevelled(ctx, a);
  K.motes(ctx, t, { n: 50, y0: 500, y1: 1800, col: '#ffe2b0', a: 0.55, r: [1.2, 3.4], rise: 10, seed: 77, sway: 50 });
}

function renderAny(ctx, t, i) {
  if (SHOTS[i].vision) drawVision(ctx, t); else renderShot(ctx, t, camOf(i, t));
}
function draw(ctx, t) {
  const i = shotAt(t), sh = SHOTS[i];
  renderAny(ctx, t, i);
  if (sh.fade && i > 0 && t < sh.a + sh.fade) {
    if (FZ_KEY !== i - 1) {
      const tf = sh.a - 1 / 60;
      FZX.setTransform(1, 0, 0, 1, 0, 0); FZX.globalAlpha = 1; FZX.globalCompositeOperation = 'source-over'; FZX.filter = 'none';
      FZX.fillStyle = '#000'; FZX.fillRect(0, 0, K.W, K.H);
      renderAny(FZX, tf, i - 1); FZ_KEY = i - 1;
    }
    ctx.save(); ctx.globalAlpha = 1 - K.ease.inOutSine(K.prog(t, sh.a, sh.a + sh.fade)); ctx.drawImage(FZ, 0, 0); ctx.restore();
  }
}

// ------------------------------------------------------------------ labels
// the narration and the Prophet's ﷺ words: at the top of the frame (no speaker drawn); the sitting man's words: above him
const TOP = [540, 470];
function labelAt(key, t) {
  if (['p1', 'q1', 's1', 'p2', 'q2', 'f1', 'f2'].includes(key)) return TOP;
  const cam = camAt(t);
  if (cam.vision) return TOP;
  const c = stateC(t), [x, y, z] = S(cam, c.X, c.Y), s = MH * z;
  return [x, K.clamp(y - 0.86 * s - 40, 380, 1500)];
}

export default {
  style: 'story_town', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 880 }, hookBias: 0.1,
  endRegion: { top: 240, bottom: 1200 }, endBias: 0.22,
  scrim: 0.34, vignette: 0.5, grain: 0.045,
};
