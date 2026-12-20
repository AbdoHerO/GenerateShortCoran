// h3736 «إن لكل أُمَّة فتنة، وفِتنة أُمَّتي: المال» (Ka'b ibn 'Iyad; at-Tirmidhi, an-Nasa'i, Ahmad): STORY EPISODE for a
// SAYING (an everyday situation, no named people, no claimed historical event). Built only from the hadith and its
// HadeethEnc explanation: «فتنة: ما يمتحنون ويختبرون به»; «فاللهو بالمال يشغل البال عن القيام بالطاعة وينسي الآخرة»; the
// benefits: wealth is the test «حيث يظهر به صدق التزامهم وزكاة نفوسهم»; «الحرص على المال والتعلق به … يورث الشح»; and the
// advice quoted there: take wealth «بسخاوة نفس … من غير أن يكون له في القلب مكانة».
// One merchant in a market lane; his wealth grows (the test), and he stays upright: the gold does not keep him from the
// prayer, and he gives from it with an open hand.
//   0 cover: the merchant at his counter, a heap of gold glittering before him (the title over it)
//   1 wide, morning: the market lane; he walks to his shop                                   -> narrator line (top)
//   2 at his counter: a buyer takes a bolt of cloth and pays; the coin drops on a small heap  -> «سمعت رسول الله ﷺ يقول:»
//   3 time-lapse: days pass over the shop (sun and shadows race, buyers come and go), the heap of gold grows, purses pile up
//   4 wide over the busy market: men buying and selling everywhere                          -> «إن لكل أمة فتنة،»
//   5 close: the heap of gold, his hand runs through it; coins slip through his fingers      -> «وفتنة أمتي: المال».»
//   6 men walk briskly past the shops; he looks up from his gold, looks after them, sweeps the gold into its chest, shuts
//     it and goes after them; at the mosque door he goes in with them (the wealth does not keep him from the obedience)
//   7 later: a poor man in a patched robe comes to his counter, head lowered; the merchant takes a purse from the chest
//     and pours the dinars into his cupped hands; the poor man draws them to his chest and goes his way (no stinginess)
//   8 golden light: he walks home along the lane, his hands empty and easy; the hadith page, the source, the brand.
// Faceless adult men only; no women, no children. Nothing for Allah; never the Prophet ﷺ in any form; nothing of the
// unseen (the Hereafter is not pictured). No text here: every string comes from render_data.
const MH = 360, GY = 300, BASE = 236, PS = 2;
const BACK = { Y: BASE + 14, sc: 0.74 }, INSIDE = { Y: BASE - 8, sc: 0.9 };
const STEP = 0.31;                                   // one footfall every 0.31 body heights (walkPose stride 0.62)
const V0 = (STEP * MH) / 0.8;                        // walking speed for a step every 0.8 s
// his shop (the facade at X 440 with the green awning), his place, the counter, the buyers' place
const M_X = 600, M_Y = BASE + 64, CUST = { X: 864, Y: BASE + 68 };
const CNT = { x0: 636, x1: 806, Y: BASE + 66, h: 0.46 * MH };
const HEAP_X = 652, BOX_X = 708, BOLT_X = 786;
const FRONT_Y = GY + 100, DOOR_X = -945;             // the lane in front (men walking to the mosque); the mosque door
let K, D, TL, TLX, MSK, MSKX, FZ, FZX, FZ_KEY = -1, CUR_T = 0;
const WALKS = {}, SPR = [];
let MID = [], FARP = [], CLOUD = [];

// ------------------------------------------------------------------ characters (distinct, consistent looks)
const LOOK = {
  // the merchant: indigo robe, cream cloak, white turban, black beard
  M: { skin: '#c69a74', beard: '#1c1410', robe: '#34507a', robe2: '#e4d8be', cloak: true, wrap: '#fbf6ea', wrapStyle: 'turban', trousers: '#353c4c' },
  // the first buyer: rust robe, cap
  C: { skin: '#b88a66', beard: '#4a3a2c', robe: '#9a5a3a', wrap: '#ece4d2', wrapStyle: 'cap', trousers: '#4a3a30' },
  // the poor man: faded patched grey-brown robe, worn cap
  B: { skin: '#a87a58', beard: '#6a5c50', robe: '#8c7c66', wrap: '#cbbd9f', wrapStyle: 'cap', trousers: '#5a4c3c' },
  K1: { skin: '#c09272', beard: '#3a2c22', robe: '#a8835a', wrap: '#e8e0d0', wrapStyle: 'cap', trousers: '#5a4a3c', rolled: true },
  K2: { skin: '#b4865f', beard: '#8a8378', robe: '#8a6f8a', wrap: '#e4dccb', wrapStyle: 'turban', trousers: '#4c4450' },
};
const PASS_LOOKS = [
  { skin: '#c09272', beard: '#3a2c22', robe: '#a8937a', wrap: '#e8e0d0', wrapStyle: 'turban', trousers: '#5a4a3c' },
  { skin: '#b88a66', beard: '#2c241e', robe: '#7f8b78', wrap: '#ddd6c6', wrapStyle: 'cap', trousers: '#4a4a40' },
  { skin: '#c49a78', beard: '#4a3a2e', robe: '#b6a184', robe2: '#6d5a48', cloak: true, wrap: '#efe8da', wrapStyle: 'turban', trousers: '#5a4a3c' },
  { skin: '#b4865f', beard: '#2a2018', robe: '#9a6a5a', wrap: '#e4dccb', wrapStyle: 'cap', trousers: '#4c4450' },
  { skin: '#bf9070', beard: '#3c3026', robe: '#9c8062', wrap: '#e9e2d2', wrapStyle: 'turban', trousers: '#54463a', bundle: '#6e5a44' },
  { skin: '#c49a78', beard: '#d8d0c4', robe: '#c8b89a', wrap: '#f2ede2', wrapStyle: 'turban', trousers: '#5a4a3c' },
];
// market life in the back lane (x0 at t0, speed px/s, dir); kept away from the front of his shop
const PASSERS = [
  { x0: 2300, t0: 0, v: 84, dir: -1, look: 0 }, { x0: 600, t0: 0, v: 78, dir: 1, look: 1 }, { x0: 1500, t0: 0, v: 72, dir: -1, look: 2 },
  { x0: -900, t0: 0, v: 88, dir: -1, look: 3 }, { x0: -2000, t0: 0, v: 80, dir: 1, look: 4 }, { x0: 2900, t0: 0, v: 90, dir: -1, look: 1 },
  { x0: -1500, t0: 0, v: 74, dir: 1, look: 2 }, { x0: 1100, t0: 0, v: 86, dir: 1, look: 3 }, { x0: 200, t0: 0, v: 82, dir: -1, look: 5 },
];
const passerOK = (X) => X < 360 || X > 1080;

// ------------------------------------------------------------------ the lane (world X; facades stand on BASE)
// the mosque on the left (arched door, a small minaret); a plain wall; his shop (green awning); more shops to the right
const FACS = [
  { x0: -3060, w: 330, h: 210, col: '#c9a57e', par: 'ruin', seed: 23, kind: 'wall' },
  { x0: -2730, w: 420, h: 480, col: '#d2b18a', par: 'flat', seed: 30, wins: [[100, -360, 'arch'], [320, -360, 'arch']], door: { x: 160, w: 96, h: 180, k: 'wood', col: '#7a5236' } },
  { x0: -2310, w: 400, h: 540, col: '#d6b590', par: 'crenel', seed: 31, wins: [[80, -400, 'tri'], [300, -400, 'tri'], [200, -260, 'arch']], door: { x: 70, w: 96, h: 176, k: 'wood', col: '#7a5236' } },
  { x0: -1910, w: 600, h: 520, col: '#d4b088', par: 'crenel', seed: 32, kind: 'shop', open: [40, 560], openH: 280, awn: ['#a8382e', '#efe4cc'], wins: [[130, -430, 'arch'], [300, -435, 'lattice', 150, 110], [470, -430, 'arch']] },
  { x0: -1310, w: 870, h: 500, col: '#e0c8a2', par: 'crenel', seed: 44, kind: 'mosque' },
  { x0: -440, w: 880, h: 470, col: '#d8bc96', par: 'crenel', seed: 35, wins: [[160, -380, 'lattice', 140, 110], [720, -380, 'lattice', 140, 110]], door: { x: 770, w: 92, h: 180, k: 'wood', col: '#5e6a4a' } },
  { x0: 440, w: 560, h: 540, col: '#cfae86', par: 'round', seed: 36, kind: 'shop', open: [40, 520], openH: 280, awn: ['#2f6a5a', '#efe4cc'], wins: [[150, -440, 'arch'], [410, -440, 'arch']] },
  { x0: 1000, w: 600, h: 560, col: '#d4b088', par: 'crenel', seed: 37, kind: 'shop', open: [40, 560], openH: 290, awn: ['#c48a2e', '#f2e8d0'], wins: [[300, -470, 'lattice', 170, 120]] },
  { x0: 1600, w: 440, h: 470, col: '#caa47e', par: 'flat', seed: 38, wins: [[110, -340, 'arch'], [330, -340, 'arch']], door: { x: 170, w: 92, h: 180, k: 'wood', col: '#6d4a30' } },
  { x0: 2040, w: 520, h: 500, col: '#d9bc98', par: 'round', seed: 39, kind: 'shop', open: [40, 480], openH: 270, awn: ['#6a3a6a', '#efe4cc'], wins: [[260, -420, 'arch']] },
  { x0: 2560, w: 440, h: 520, col: '#cfa985', par: 'crenel', seed: 41, wins: [[220, -380, 'lattice', 170, 140], [90, -200, 'slit']], door: { x: 300, w: 96, h: 184, k: 'wood', col: '#6d4a30' } },
];
const SHOPS = FACS.filter((f) => f.kind === 'shop');
const PALMS = [[-3420, 640], [-3200, 560], [-2980, 700], [-2760, 520], [-3640, 600], [-1500, 640], [-200, 600], [1020, 640], [2300, 580], [3100, 620]];

// ------------------------------------------------------------------ time of day
const TOD = {
  morning2: { top: '#5a83b8', mid: '#9dbcd4', low: '#e9dcc0', hor: '#f3d0a0', far: '#9ea7ba', mid1: '#b59d86', hazeC: '#f0d6b4', hazeA: 0.34, ground: '#d8b88f', groundD: '#9e7d5c',
    grade: '#fff2e0', sunX: 0.1, sunY: 420, sunA: 1, dir: -1, rim: '#ffdcaa', rimA: 0.55, gold: 0.2, shadowL: 0.9, dust: 0.22 },
  late: { top: '#4f7cb6', mid: '#93b6d6', low: '#dfe2dc', hor: '#efdcc0', far: '#a2acbe', mid1: '#b8a28a', hazeC: '#ece2d0', hazeA: 0.3, ground: '#dabd95', groundD: '#a28262',
    grade: '#fff8ee', sunX: 0.22, sunY: 760, sunA: 1, dir: -1, rim: '#ffe6c0', rimA: 0.48, gold: 0.08, shadowL: 0.6, dust: 0.16 },
  after2: { top: '#5a7bac', mid: '#a7b4c2', low: '#f0cc98', hor: '#f4b978', far: '#a3949e', mid1: '#ad8f75', hazeC: '#f2c288', hazeA: 0.55, ground: '#d2a97c', groundD: '#977150',
    grade: '#ffd9ac', sunX: 0.86, sunY: 330, sunA: 1, dir: 1, rim: '#ffc080', rimA: 0.7, gold: 0.65, shadowL: 1.3, dust: 0.6 },
  golden: { top: '#4a5f96', mid: '#b0909a', low: '#f2b47c', hor: '#ffcf8a', far: '#a88c8c', mid1: '#a8826a', hazeC: '#f4bc84', hazeA: 0.6, ground: '#d6a576', groundD: '#93694a',
    grade: '#ffcf9c', sunX: 0.82, sunY: 200, sunA: 1, dir: 1, rim: '#ffb870', rimA: 0.85, gold: 0.9, shadowL: 1.6, dust: 0.7 },
  dusk: { top: '#28335e', mid: '#56587e', low: '#b8867a', hor: '#dc9c6c', far: '#686a86', mid1: '#7a6a70', hazeC: '#b08080', hazeA: 0.4, ground: '#9a7c62', groundD: '#5e4a3a',
    grade: '#a8a4c8', sunX: 0.95, sunY: 40, sunA: 0.3, dir: 1, rim: '#ff9a60', rimA: 0.45, gold: 0.4, shadowL: 0.3, dust: 0.08 },
};
let AFTER1 = null;
function tod(t) {
  if (t < 16.2) return TOD.morning2;
  // the time-lapse: two days race over the shop
  if (t < 22.6) return K.palAt(t, [[16.2, TOD.morning2], [17.2, TOD.late], [18.2, TOD.after2], [18.9, TOD.golden], [19.4, TOD.dusk], [19.8, TOD.dusk], [20.4, TOD.morning2], [21.5, TOD.late]]);
  if (t < 40.6) return TOD.late;
  if (t < 47.8) return AFTER1;
  return K.palAt(t, [[47.8, TOD.after2], [55, TOD.golden], [70, TOD.golden]]);
}

// ------------------------------------------------------------------ helpers
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
function turn(t, a, from, to, d = 0.3) {
  if (t <= a) return from; if (t >= a + d) return to;
  const u = (t - a) / d, f = K.lerp(from, to, (1 - Math.cos(Math.PI * u)) / 2);
  return Math.sign(f || to) * Math.max(0.14, Math.abs(f));
}
const breathe = (t, ph = 0) => 0.004 * Math.sin(t * 1.9 + ph);
const REST = [[-0.02, -0.5], [0.02, -0.49]], CHEST = [0.07, -0.66];
const look = (X, Y, z, sy, sx = 540) => ({ x: X, y: Y, z, hy: sy, cx: sx });
const kk = (t, kf) => K.keys(t, kf, K.ease.inOutSine);

// ------------------------------------------------------------------ shots (cuts and dissolves) and their cameras
// st: the story time a shot shows; ft: the time of the life around (the time-lapse runs it fast); pal: a fixed light
const SHOP_CAM = (t, z = 1.55) => look(720, M_Y - 0.4 * MH, z, 1300, 540);
const SHOTS = [
  // 0 cover: at his counter, the heap of gold glittering (a held moment at the end of the time-lapse, warm light)
  { a: 0, b: 5.0, st: () => 22.5, ft: (t) => t, pal: 'after2', cam: (t) => look(645, M_Y - 0.55 * MH, 2.55 + 0.015 * t, 1400, 590) },
  // 1 wide, morning: the market lane; he walks to his shop
  { a: 5.0, b: 10.4, fade: 0.8, cam: (t) => look(kk(t, [[5, 180], [10.4, 520]]), GY - 0.35 * MH, kk(t, [[5, 0.86], [10.4, 0.94]]), 1330) },
  // 2 at his counter: the first sale
  { a: 10.4, b: 16.2, cam: (t) => look(kk(t, [[10.4, 760], [16.2, 724]]), M_Y - 0.4 * MH, kk(t, [[10.4, 1.48], [16.2, 1.58]]), 1300) },
  // 3 time-lapse over the shop
  { a: 16.2, b: 22.6, fade: 0.5, ft: (t) => 16.2 + (t - 16.2) * 7, cam: (t) => look(kk(t, [[16.2, 724], [22.6, 700]]), M_Y - 0.4 * MH, kk(t, [[16.2, 1.36], [22.6, 1.62]]), 1300) },
  // 4 wide over the busy market
  { a: 22.6, b: 27.0, fade: 0.6, cam: (t) => look(kk(t, [[22.6, 1080], [27, 900]]), GY - 0.3 * MH, kk(t, [[22.6, 0.74], [27, 0.8]]), 1290) },
  // 5 close: the heap of gold under his hand
  { a: 27.0, b: 31.6, cam: (t) => look(kk(t, [[27, 680], [31.6, 668]]), M_Y - 0.47 * MH, kk(t, [[27, 3.1], [31.6, 3.45]]), 1300, 600) },
  // 6a the lane: men walk briskly past the shops (towards the mosque)
  { a: 31.6, b: 33.4, cam: (t) => look(kk(t, [[31.6, 1000], [33.4, 900]]), GY - 0.35 * MH, 1.0, 1330) },
  // 6b at his counter: he looks after them; he puts the gold away and goes
  { a: 33.4, b: 37.4, cam: (t) => look(kk(t, [[33.4, 730], [37.4, 690]]), M_Y - 0.4 * MH, kk(t, [[33.4, 1.5], [37.4, 1.58]]), 1300) },
  // 6c the mosque door: they go in, and he goes in after them
  { a: 37.4, b: 40.6, cam: (t) => look(kk(t, [[37.4, -780], [40.6, -880]]), GY - 0.32 * MH, kk(t, [[37.4, 0.98], [40.6, 1.04]]), 1340) },
  // 7 later, at his counter: the poor man
  { a: 40.6, b: 47.8, fade: 0.8, cam: (t) => look(kk(t, [[40.6, 760], [43.4, 740], [47.8, 744]]), M_Y - 0.4 * MH, kk(t, [[40.6, 1.42], [44, 1.62], [47.8, 1.66]]), 1300) },
  // 8 golden light: he walks home; the camera draws back (the hadith page comes over this shot)
  { a: 47.8, b: 1e9, fade: 1.0, cam: (t) => look(kk(t, [[47.8, 420], [63.8, -880]]), GY, kk(t, [[47.8, 1.0], [56, 0.84], [63.8, 0.8]]), kk(t, [[47.8, 1480], [56, 1690], [63.8, 1760]])) },
];
function shotAt(t) { for (let i = SHOTS.length - 1; i >= 0; i--) if (t >= SHOTS[i].a) return i; return 0; }
function storyT(i, t) { return SHOTS[i].st ? SHOTS[i].st(t) : t; }
function lifeT(i, t) { return SHOTS[i].ft ? SHOTS[i].ft(t) : t; }
function camOf(i, t) { const c = SHOTS[i].cam(t); c.hz = c.hy + (-40 - c.y) * c.z; return c; }
function camAt(t) { return camOf(shotAt(t), t); }

// ------------------------------------------------------------------ setup: walks, painted facades
function setup(k, d) {
  K = k; D = d;
  AFTER1 = K.palAt(0.4, [[0, TOD.late], [1, TOD.after2]]);
  for (const e of D.sfx || []) {
    if (e.type !== 'steps' || !e.who) continue;
    (WALKS[e.who] = WALKS[e.who] || []).push({ a: e.start, b: e.end, x0: e.x0, dir: e.dir, sc: 1, V: (STEP * MH) / e.period, at: e.at ?? e.start });
  }
  for (const w of Object.values(WALKS)) w.sort((p, q) => p.at - q.at);
  [TL, TLX] = K.mk(K.W, K.H); [MSK, MSKX] = K.mk(K.W, K.H); [FZ, FZX] = K.mk(K.W, K.H);
  for (const f of FACS) SPR.push(paintFacade(f));
  let X = -4200, i = 0;
  while (X < 4600) {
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
  for (let j = 0; j < 64; j++) FARP.push({ X: -4200 + j * 150 + K.rr(j, 9, -40, 40), h: K.rr(j, 10, 70, 140), i: j });
}

// the mosque front: a tall pointed-arch doorway in a framed panel (mats and a warm glow inside), a band of relief, two
// small arched windows, and a slender minaret at the right end (painted on the facade canvas, origin bottom-left)
function paintMosque(x, f) {
  const w = f.w, h = f.h, col = f.col, cx = DOOR_X - f.x0, dw = 150, dh = 270;
  x.fillStyle = K.shade(col, 0.08); x.fillRect(cx - dw / 2 - 40, -dh - 86, dw + 80, dh + 86);
  x.strokeStyle = K.rgba(K.shade(col, -0.4), 0.45); x.lineWidth = 3; x.strokeRect(cx - dw / 2 - 30, -dh - 76, dw + 60, dh + 76);
  const arch = (ww, hh) => { x.beginPath(); x.moveTo(cx - ww / 2, 0); x.lineTo(cx - ww / 2, -hh + ww * 0.5); x.quadraticCurveTo(cx - ww / 2, -hh, cx, -hh - ww * 0.16); x.quadraticCurveTo(cx + ww / 2, -hh, cx + ww / 2, -hh + ww * 0.5); x.lineTo(cx + ww / 2, 0); x.closePath(); };
  arch(dw + 26, dh + 16); x.fillStyle = K.shade(col, -0.2); x.fill();
  arch(dw, dh); const g = x.createLinearGradient(0, -dh, 0, 0); g.addColorStop(0, '#24160e'); g.addColorStop(1, '#4a301c'); x.fillStyle = g; x.fill();
  x.save(); arch(dw, dh); x.clip();
  const lg = x.createRadialGradient(cx, -dh * 0.35, 4, cx, -dh * 0.35, dh * 0.7); lg.addColorStop(0, K.rgba('#ffcf88', 0.22)); lg.addColorStop(1, K.rgba('#ffcf88', 0));
  x.fillStyle = lg; x.fillRect(cx - dw, -dh, dw * 2, dh);
  x.fillStyle = K.rgba('#a8844c', 0.6); x.fillRect(cx - dw / 2, -22, dw, 22);
  x.strokeStyle = K.rgba('#6a4e2a', 0.5); x.lineWidth = 1.5; for (let k = 1; k < 3; k++) { x.beginPath(); x.moveTo(cx - dw / 2, -k * 7); x.lineTo(cx + dw / 2, -k * 7); x.stroke(); }
  x.restore();
  // relief band above the doorway (a row of small diamonds)
  for (let u = cx - dw / 2 - 18; u <= cx + dw / 2 + 18; u += 19) {
    x.fillStyle = K.shade(col, -0.22); x.beginPath(); x.moveTo(u, -dh - 62); x.lineTo(u + 7, -dh - 54); x.lineTo(u, -dh - 46); x.lineTo(u - 7, -dh - 54); x.closePath(); x.fill();
  }
  for (const wx of [cx - 250, cx + 200]) {
    x.fillStyle = K.shade(col, 0.1); x.beginPath(); x.roundRect(wx - 30, -h * 0.66 - 44, 60, 92, [30, 30, 3, 3]); x.fill();
    x.fillStyle = '#2a1c12'; x.beginPath(); x.roundRect(wx - 22, -h * 0.66 - 36, 44, 76, [22, 22, 2, 2]); x.fill();
    x.strokeStyle = '#6a4a2c'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(wx, -h * 0.66 - 36); x.lineTo(wx, -h * 0.66 + 40); x.moveTo(wx - 22, -h * 0.66); x.lineTo(wx + 22, -h * 0.66); x.stroke();
  }
  // the minaret
  const mx = w - 150, mw = 96, top = -h - 330, bal = -h - 200;
  const tg = x.createLinearGradient(mx, 0, mx + mw, 0); tg.addColorStop(0, K.shade(col, 0.1)); tg.addColorStop(0.65, col); tg.addColorStop(1, K.shade(col, -0.2));
  x.fillStyle = tg; x.fillRect(mx, bal, mw, -bal);
  x.fillStyle = K.rgba('#3a2414', 0.12); for (let k = 0; k < 3; k++) x.fillRect(mx, bal + 60 + k * 120, mw, 6);
  for (const yy of [bal + 70, bal + 190]) { x.fillStyle = '#2a1c12'; x.beginPath(); x.roundRect(mx + mw / 2 - 9, yy, 18, 40, [9, 9, 1, 1]); x.fill(); }
  x.fillStyle = K.shade(col, 0.12); x.fillRect(mx - 16, bal - 14, mw + 32, 16);
  for (let u = mx - 12; u < mx + mw + 12; u += 14) { x.fillStyle = K.shade(col, -0.25); x.fillRect(u, bal - 34, 4, 20); }
  x.fillStyle = K.shade(col, 0.12); x.fillRect(mx - 16, bal - 38, mw + 32, 6);
  const ug = x.createLinearGradient(mx + 14, 0, mx + mw - 14, 0); ug.addColorStop(0, K.shade(col, 0.1)); ug.addColorStop(1, K.shade(col, -0.18));
  x.fillStyle = ug; x.fillRect(mx + 16, top + 30, mw - 32, bal - 38 - top - 30);
  x.fillStyle = '#2a1c12'; x.beginPath(); x.roundRect(mx + mw / 2 - 8, top + 52, 16, 34, [8, 8, 1, 1]); x.fill();
  x.fillStyle = K.shade(col, 0.05); x.beginPath(); x.ellipse(mx + mw / 2, top + 32, mw / 2 - 10, 34, 0, Math.PI, 0); x.fill();
  x.strokeStyle = '#8a6a3a'; x.lineWidth = 3; x.beginPath(); x.moveTo(mx + mw / 2, top - 2); x.lineTo(mx + mw / 2, top - 34); x.stroke();
  x.fillStyle = '#8a6a3a'; x.beginPath(); x.arc(mx + mw / 2, top - 38, 5, 0, K.TAU); x.fill();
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
  const pad = 40, top = f.kind === 'mosque' ? 480 : 90, w = f.w, h = f.h;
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
  if (f.kind === 'mosque') paintMosque(x, f);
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

// two pigeons on the parapet of the plain wall: they peck and hop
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
// doves crossing the evening sky
function flyingDoves(ctx, cam, t, t0, n = 7) {
  if (t < t0 || t > t0 + 9) return;
  for (let i = 0; i < n; i++) {
    const u = (t - t0 - i * 0.12) / 9; if (u < 0) continue;
    const x = K.lerp(K.W + 140, -160, u) - i * 36, y = cam.hz - 520 - 240 * u - 50 * Math.sin(u * 5 + i) + (i % 3) * 34;
    const f = Math.sin(t * 9 + i * 1.7), w = 15 + (i % 2) * 4;
    ctx.save(); ctx.strokeStyle = 'rgba(70,62,72,0.75)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - w, y - f * 8); ctx.quadraticCurveTo(x - w * 0.4, y - 4 - f * 4, x, y); ctx.quadraticCurveTo(x + w * 0.4, y - 4 - f * 4, x + w, y - f * 8); ctx.stroke(); ctx.restore();
  }
}

// ------------------------------------------------------------------ grading, dust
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

// ------------------------------------------------------------------ gold, purse, chest, cloth (screen space; s = body height px)
const GOLD = '#f0bf4a', GOLDL = '#fff0b0', GOLDD = '#a87a22';
function sparkle(ctx, x, y, r, a) {
  if (a <= 0.01) return;
  K.glow(ctx, x, y, r * 1.4, GOLDL, a * 0.6);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = Math.min(1, a); ctx.fillStyle = '#fff6d8';
  ctx.beginPath(); ctx.moveTo(x, y - r); ctx.lineTo(x + r * 0.12, y); ctx.lineTo(x, y + r); ctx.lineTo(x - r * 0.12, y); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - r * 0.7, y); ctx.lineTo(x, y + r * 0.1); ctx.lineTo(x + r * 0.7, y); ctx.lineTo(x, y - r * 0.1); ctx.closePath(); ctx.fill();
  ctx.restore();
}
function coin(ctx, x, y, r, tilt = 0.55, sh = 0) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = GOLDD; ctx.beginPath(); ctx.ellipse(0, r * 0.12, r, r * tilt, 0, 0, K.TAU); ctx.fill();
  const g = ctx.createLinearGradient(-r, -r, r, r); g.addColorStop(0, GOLDL); g.addColorStop(0.45, GOLD); g.addColorStop(1, K.shade(GOLD, -0.2));
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, r, r * tilt, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.rgba(GOLDD, 0.7); ctx.lineWidth = Math.max(0.8, r * 0.1); ctx.beginPath(); ctx.ellipse(0, 0, r * 0.72, r * 0.72 * tilt, 0, 0, K.TAU); ctx.stroke();
  if (sh > 0) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = Math.min(1, sh); ctx.fillStyle = '#fff2c0'; ctx.beginPath(); ctx.ellipse(-r * 0.3, -r * 0.18 * tilt, r * 0.35, r * 0.12, -0.3, 0, K.TAU); ctx.fill(); }
  ctx.restore();
}
// the heap of gold on the counter (x, y = its foot on the counter top); g = 0..1 its size; glints that wander over it
function heap(ctx, x, y, s, g, t) {
  if (g <= 0.01) return;
  const r = s * (0.03 + 0.08 * g), hg = s * (0.012 + 0.09 * g);
  ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#2a1606'), x - r * 1.3, y - r * 0.12, r * 2.6, r * 0.34); ctx.restore();
  const gr = ctx.createLinearGradient(x - r, y - hg, x + r * 0.6, y); gr.addColorStop(0, GOLDL); gr.addColorStop(0.45, GOLD); gr.addColorStop(1, GOLDD);
  ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(x - r, y);
  for (let k = 0; k <= 16; k++) { const u = k / 16 * 2 - 1; ctx.lineTo(x + u * r, y - hg * (1 - u * u) * (0.92 + 0.08 * Math.cos(u * 9))); }
  ctx.closePath(); ctx.fill();
  const n = Math.round(12 + 60 * g);
  for (let i = 0; i < n; i++) {
    const u = K.rnd(i, 71) * 2 - 1, top = y - hg * (1 - u * u), py = top + K.rnd(i, 72) * (y - top) * 0.8;
    coin(ctx, x + u * r * 0.9, py, s * (0.0095 + 0.003 * K.rnd(i, 73)), 0.5, 0.3 * K.rnd(i, 74));
  }
  for (let k = 0; k < 4; k++) {
    const ph = (t * 0.7 + k * 0.27) % 1, u = (K.rnd(k + Math.floor(t * 0.7 + k * 0.27) * 5, 75) * 2 - 1) * 0.8;
    sparkle(ctx, x + u * r, y - hg * (1 - u * u) * 0.9, s * 0.025 * (0.6 + g), Math.sin(Math.PI * ph) * (0.5 + 0.5 * g));
  }
}
// a small iron-banded chest (x, y = bottom centre); lid 0 shut .. 1 open; inside: gold when open
function chest(ctx, x, y, s, lid, gold, t) {
  const w = s * 0.14, h = s * 0.08, lh = s * 0.024;
  ctx.save(); ctx.globalAlpha = 0.4; ctx.drawImage(K.glowSprite('#000000'), x - w * 0.65, y - h * 0.1, w * 1.3, h * 0.3); ctx.restore();
  if (lid > 0.02) {
    // the open lid stands up behind (its underside dark), the gold inside
    const up = s * 0.07 * lid;
    ctx.fillStyle = '#4e321e'; ctx.fillRect(x - w / 2 - 1, y - h - up, w + 2, up);
    ctx.fillStyle = '#4a4440'; for (const u of [0.18, 0.78]) ctx.fillRect(x - w / 2 + w * u, y - h - up, s * 0.008, up);
    ctx.fillStyle = '#1e120a'; ctx.fillRect(x - w / 2 + 2, y - h - s * 0.012, w - 4, s * 0.014);
    if (gold > 0) for (let k = 0; k < 7; k++) coin(ctx, x - w * 0.36 + k * w * 0.12, y - h - s * 0.006, s * 0.009, 0.45, 0.5 + 0.5 * Math.sin(t * 6 + k));
    if (gold > 0) sparkle(ctx, x, y - h - s * 0.01, s * 0.03, 0.6 * lid * (0.6 + 0.4 * Math.sin(t * 7)));
  }
  const g = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0); g.addColorStop(0, '#7a5232'); g.addColorStop(1, '#4e321e');
  ctx.fillStyle = g; ctx.fillRect(x - w / 2, y - h, w, h);
  ctx.strokeStyle = K.rgba('#2a1a10', 0.45); ctx.lineWidth = Math.max(1, s * 0.003); for (let k = 1; k < 3; k++) { ctx.beginPath(); ctx.moveTo(x - w / 2, y - h + k * h / 3); ctx.lineTo(x + w / 2, y - h + k * h / 3); ctx.stroke(); }
  ctx.fillStyle = '#4a4440'; for (const u of [0.18, 0.78]) ctx.fillRect(x - w / 2 + w * u, y - h, s * 0.008, h);
  if (lid <= 0.02) {
    ctx.fillStyle = '#8a6038'; ctx.beginPath(); ctx.roundRect(x - w / 2 - 2, y - h - lh, w + 4, lh + 2, [lh, lh, 1, 1]); ctx.fill();
    ctx.fillStyle = '#4a4440'; for (const u of [0.18, 0.78]) ctx.fillRect(x - w / 2 + w * u, y - h - lh, s * 0.008, lh);
  }
  ctx.fillStyle = '#c8a050'; ctx.fillRect(x - s * 0.007, y - h - (lid > 0.02 ? 0 : lh * 0.5), s * 0.014, s * 0.018);
}
// a leather purse (centre x, y): open 0..1 shows the gold; full < 1: nearly empty
function pouch(ctx, x, y, s, { open = 0, rot = 0, glint = 0, t = 0, full = 1, flat = false } = {}) {
  const w = 0.075 * s, h = 0.085 * s * (0.55 + 0.45 * full) * (flat ? 0.6 : 1);
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  const g = ctx.createLinearGradient(-w, -h, w, h); g.addColorStop(0, '#a5764a'); g.addColorStop(0.55, '#7e5432'); g.addColorStop(1, '#55371f');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(-w * 0.22 - open * w * 0.2, -h * 0.42);
  ctx.quadraticCurveTo(-w * 0.75, -h * 0.1, -w * 0.58, h * 0.32); ctx.quadraticCurveTo(0, h * 0.72, w * 0.58, h * 0.32);
  ctx.quadraticCurveTo(w * 0.75, -h * 0.1, w * 0.22 + open * w * 0.2, -h * 0.42); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.rgba('#ffe6c0', 0.2); ctx.beginPath(); ctx.ellipse(-w * 0.25, h * 0.05, w * 0.14, h * 0.22, 0.3, 0, K.TAU); ctx.fill();
  if (open > 0.05) {
    ctx.fillStyle = '#3a2414'; ctx.beginPath(); ctx.ellipse(0, -h * 0.42, (w * 0.22 + open * w * 0.2), h * 0.1 * open + 1, 0, 0, K.TAU); ctx.fill();
    const nc = Math.round(5 * full);
    for (let k = 0; k < nc; k++) { ctx.fillStyle = k % 2 ? GOLD : K.shade(GOLD, 0.15); ctx.beginPath(); ctx.ellipse((k - (nc - 1) / 2) * w * 0.09 * open, -h * 0.43 - (k % 2) * h * 0.03, w * 0.08, w * 0.04, 0, 0, K.TAU); ctx.fill(); }
    if (glint > 0) sparkle(ctx, w * 0.05, -h * 0.47, w * 0.6, glint * (0.6 + 0.4 * Math.sin(t * 9)));
  } else {
    ctx.strokeStyle = '#3e2614'; ctx.lineWidth = Math.max(1, s * 0.006);
    ctx.beginPath(); ctx.moveTo(-w * 0.24, -h * 0.3); ctx.quadraticCurveTo(0, -h * 0.22, w * 0.24, -h * 0.3); ctx.stroke();
    ctx.fillStyle = '#6e4a2c'; ctx.beginPath(); ctx.ellipse(0, -h * 0.47, w * 0.2, h * 0.08, 0, 0, K.TAU); ctx.fill();
  }
  ctx.restore();
}
function pouchMouth(x, y, s, rot, full = 1) {
  const h = 0.085 * s * (0.55 + 0.45 * full), c = Math.cos(rot), sn = Math.sin(rot);
  return [x + h * 0.45 * sn, y - h * 0.45 * c];
}
// a bolt of cloth lying on its side (x, y = bottom centre)
const BOLT_COLS = ['#a8382e', '#2f5d8a', '#d9b45a'];
function bolt(ctx, x, y, s, col, rot = 0) {
  const w = s * 0.1, h = s * 0.034;
  ctx.save(); ctx.translate(x, y - h / 2); ctx.rotate(rot);
  ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h * 0.3); ctx.fill();
  ctx.fillStyle = K.rgba('#000000', 0.18); ctx.fillRect(-w / 2, h * 0.12, w, h * 0.38);
  ctx.fillStyle = K.rgba('#ffffff', 0.18); ctx.fillRect(-w / 2 + h * 0.2, -h * 0.38, w - h * 0.4, h * 0.16);
  ctx.fillStyle = K.shade(col, 0.2); ctx.beginPath(); ctx.ellipse(w / 2, 0, h * 0.2, h / 2, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.shade(col, -0.35); ctx.lineWidth = Math.max(1, s * 0.002); ctx.beginPath(); ctx.ellipse(w / 2, 0, h * 0.1, h * 0.28, 0, 0, K.TAU); ctx.stroke();
  ctx.restore();
}
// a falling coin from p to q (u = 0..1)
function fallCoin(ctx, p, q, u, r) { coin(ctx, K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u * u), r, 0.6, 0.8); }

// ------------------------------------------------------------------ the counter, its goods and the gold (world prop)
const GT = [16.9, 18.0, 19.1, 20.2, 21.3];           // the time-lapse buyers (each coin lands on the heap at gt + 0.6)
function heapG(t) {
  if (t < 14.6) return 0.1;
  let g = 0.14;
  for (const gt of GT) g += 0.172 * K.sstep(gt + 0.5, gt + 0.65, t);
  return g * (1 - K.prog(t, 36.25, 36.6));            // swept into the chest
}
const purses = (t) => (t < 16.2 ? 0 : Math.min(3, Math.floor((heapG(Math.min(t, 36.2)) - 0.14) / 0.25 + 1e-4)));
const lidAt = (t) => io(t, 35.98, 36.1) * (1 - io(t, 36.62, 36.72)) + io(t, 42.52, 42.66) * (1 - io(t, 43.28, 43.4));
function counterTop(cam) {
  const z = cam.z, [xa, yb] = S(cam, CNT.x0, CNT.Y), [xb] = S(cam, CNT.x1, CNT.Y), ht = CNT.h * z;
  return { z, xa, xb, yb, yt: yb - ht, d: 22 * z, ht };
}
const topAt = (cam, X, C) => [S(cam, X, CNT.Y)[0] + 3 * C.z, C.yt - C.d * 0.45];
function counter(x, cam, t) {
  const C = counterTop(cam), { z, xa, xb, yb, yt, d } = C;
  if (xb < -150 || xa > K.W + 150) return;
  x.save(); x.globalAlpha = 0.35; x.drawImage(K.glowSprite('#1a0e06'), xa - 20 * z, yb - 12 * z, xb - xa + 40 * z, 24 * z); x.restore();
  const g = x.createLinearGradient(0, yt, 0, yb); g.addColorStop(0, '#8a5e38'); g.addColorStop(1, '#5a3a22');
  x.fillStyle = g; x.fillRect(xa + 6 * z, yt + 8 * z, xb - xa - 12 * z, yb - yt - 8 * z);
  x.strokeStyle = K.rgba('#2a1a10', 0.4); x.lineWidth = Math.max(1, 2 * z);
  for (let k = 1; k < 4; k++) { const yy = K.lerp(yt + 10 * z, yb, k / 4); x.beginPath(); x.moveTo(xa + 6 * z, yy); x.lineTo(xb - 6 * z, yy); x.stroke(); }
  x.fillStyle = K.rgba('#2a1a10', 0.25); x.fillRect(xb - 22 * z, yt + 8 * z, 16 * z, yb - yt - 8 * z);
  // the top slab and its top face (a little depth)
  x.fillStyle = '#b08250'; x.beginPath(); x.moveTo(xa - 4 * z, yt); x.lineTo(xb + 4 * z, yt); x.lineTo(xb + 10 * z, yt - d); x.lineTo(xa + 2 * z, yt - d); x.closePath(); x.fill();
  x.fillStyle = K.rgba('#ffe6c0', 0.16); x.fillRect(xa + 2 * z, yt - d, xb - xa + 8 * z, 3 * z);
  x.fillStyle = '#7a5232'; x.fillRect(xa - 4 * z, yt, xb - xa + 8 * z, 10 * z);
  const s = MH * z;
  // the goods: bolts of cloth at the buyers' end (the first buyer takes one)
  const nb = t < 12.2 ? 3 : 2;
  const [bx, by] = topAt(cam, BOLT_X, C);
  bolt(x, bx - s * 0.03, by + 2 * z, s, BOLT_COLS[1]);
  if (nb > 2) bolt(x, bx + s * 0.03, by + 2 * z, s, BOLT_COLS[0]);
  bolt(x, bx, by - s * 0.03, s, BOLT_COLS[2]);
  // the chest
  const [cx, cy] = topAt(cam, BOX_X, C);
  chest(x, cx, cy, s, lidAt(t), t > 33 ? 1 : 0.4, t);
  // the purses he has filled (time-lapse) beside the chest
  for (let k = 0; k < purses(t); k++) { const [px, py] = topAt(cam, BOX_X + 38 + k * 13, C); pouch(x, px, py - s * 0.03 + k * 1.5 * z, s * 0.62, { rot: 0.1 * (k - 1), t }); }
  // the heap
  const [hx, hy] = topAt(cam, HEAP_X, C);
  heap(x, hx, hy, s, heapG(t), t);
  // the gold slides into the chest (shot 6b)
  const sw = K.prog(t, 36.25, 36.6);
  if (sw > 0 && sw < 1) for (let k = 0; k < 6; k++) { const u = K.clamp(sw * 1.4 - k * 0.07); if (u > 0 && u < 1) coin(x, K.lerp(hx, cx, u), K.lerp(hy - s * 0.03, cy - s * 0.1, u) - Math.sin(Math.PI * u) * s * 0.03, s * 0.011, 0.55, 0.7); }
}

// ------------------------------------------------------------------ walking
function walkState(who, t) {
  const ws = WALKS[who];
  if (!ws) return { X: 0, walking: null, dir: 1 };
  let cur = null;
  for (const w of ws) if (t >= w.at) cur = w;
  if (!cur) return { X: ws[0].x0, walking: null, dir: ws[0].dir, before: true };
  const tt = K.clamp(t, cur.a, cur.b), X = cur.x0 + cur.dir * cur.V * (tt - cur.a);
  return { X, walking: t > cur.a && t < cur.b ? { dist: (cur.V * (t - cur.a)) / (MH * cur.sc) } : null, dir: cur.dir, w: cur };
}
const walkAt = (t, t0, x0, dir, V) => { const d = Math.max(0, t - t0) * V; return { X: x0 + dir * d, dist: d / MH }; };
const wpose = (dist, o = {}) => K.walkPose(dist, { stride: 0.58, lean: 0.03, swing: 0.25, ...o });

// ------------------------------------------------------------------ actors
// local hand targets of the merchant at his counter (he faces the buyers, +1)
const HEAPH = [0.14, -0.5], BOXH = [0.27, -0.5], XCH = [0.34, -0.63], HOLD = [0.17, -0.6];
function stateM(t) {
  const a = { who: 'M', X: M_X, Y: M_Y, sc: 1, facing: 1, look: LOOK.M, on: true };
  if (t < 9.644) {                                   // he walks to his shop
    const ws = walkState('M', t); a.X = ws.X; a.on = t >= 5.0;
    a.pose = wpose(ws.walking ? ws.walking.dist : 0); return a;
  }
  if (t >= 36.95 && t < 37.4) {                      // he leaves his counter, after the men
    const w = walkAt(t, 36.95, M_X, -1, V0); a.X = w.X; a.facing = -1; a.pose = wpose(w.dist, { lean: 0.05 }); return a;
  }
  if (t >= 37.4 && t < 40.6) {                       // at the mosque door: he goes in
    a.facing = -1;
    const w = walkAt(t, 37.4, -636, -1, V0);
    if (w.X > DOOR_X) { a.X = w.X; a.Y = FRONT_Y; a.pose = wpose(w.dist, { lean: 0.05 }); return a; }
    const u = io(t, 39.615, 40.4), dist = (309 + u * 120) / MH;
    a.X = DOOR_X; a.Y = K.lerp(FRONT_Y, BASE + 6, u); a.sc = K.lerp(1, 0.86, u); a.alpha = 1 - K.clamp((u - 0.45) / 0.5);
    a.pose = wpose(dist, { lean: 0.05 }); return a;
  }
  if (t >= 47.8) {                                   // he walks home
    const ws = walkState('M', t); a.X = ws.X; a.Y = GY + 40; a.facing = -1;
    a.pose = wpose(ws.walking ? ws.walking.dist : 0, { lean: 0.02, swing: 0.27 }); a.pose.headTilt = -0.01 + a.pose.headTilt; return a;
  }
  // at his counter
  let hn = mixP(REST[1], HEAPH, io(t, 9.7, 10.2)), hf = REST[0], lean = K.lerp(0.01, 0.12, io(t, 9.7, 10.2)), head = 0.07 + breathe(t);
  hn = [hn[0] + 0.008 * Math.sin(t * 2.6), hn[1] + 0.006 * Math.sin(t * 3.7)];
  // the first sale: he looks up at the buyer, takes the coin, drops it on the heap; a nod
  head -= 0.05 * pulse(t, 11.0, 11.5, 14.3, 14.8);
  let x = pulse(t, 13.45, 13.8, 14.05, 14.45);
  // the time-lapse buyers
  for (const gt of GT) x = Math.max(x, pulse(t, gt - 0.25, gt - 0.05, gt + 0.15, gt + 0.45));
  hn = mixP(hn, XCH, x); lean += 0.13 * x;
  head += 0.04 * Math.sin((t - 14.5) * 7) * pulse(t, 14.5, 14.6, 15.0, 15.2);
  // close on the gold: he lifts a handful and lets it run through his fingers
  const lift = pulse(t, 27.9, 28.3, 28.6, 29.0) + pulse(t, 29.6, 30.0, 30.3, 30.7);
  hn = mixP(hn, HOLD, lift); head += 0.05 * io(t, 27.0, 27.6) * (1 - io(t, 31.2, 31.8));
  // the men pass: he looks up, turns to look after them, turns back, sweeps the gold into the chest, shuts it, goes
  head -= 0.07 * pulse(t, 33.7, 34.1, 36.0, 36.3);
  if (t >= 31.6 && t < 37.0) {
    a.facing = t < 35.9 ? turn(t, 35.0, 1, -1, 0.3) : t < 36.8 ? turn(t, 35.9, -1, 1, 0.25) : turn(t, 36.8, 1, -1, 0.15);
    const away = io(t, 34.9, 35.2) * (1 - io(t, 35.85, 36.0)) + io(t, 36.75, 36.9);
    const b1 = pulse(t, 35.95, 36.05, 36.1, 36.2), sw = io(t, 36.2, 36.5) * (1 - io(t, 36.66, 36.78));
    hn = mixP(hn, BOXH, Math.max(b1, sw)); lean += 0.16 * Math.max(b1, sw);
    hn = mixP(hn, REST[1], away); lean = K.lerp(lean, 0.02, away);
  }
  // the poor man: he sees him, opens the chest, takes a purse, holds it out over the counter and pours; then a nod
  if (t >= 40.6) {
    head -= 0.05 * pulse(t, 42.1, 42.5, 45.0, 45.4);
    const toBox = pulse(t, 42.4, 42.55, 42.75, 42.95), hold = io(t, 42.85, 43.15) * (1 - io(t, 43.45, 43.85));
    const out = io(t, 43.45, 43.85) * (1 - io(t, 45.05, 45.5));
    hn = mixP(hn, BOXH, toBox); hn = mixP(hn, HOLD, hold); hn = mixP(hn, XCH, out);
    lean += 0.16 * toBox + 0.12 * out;
    head += 0.05 * Math.sin((t - 45.7) * 6) * pulse(t, 45.7, 45.9, 46.5, 46.7);
  }
  a.pose = K.standPose({ lean, hands: [hf, hn], headTilt: head });
  return a;
}
// the first buyer: he comes, takes a bolt of cloth, pays, nods and goes
function stateC(t) {
  const a = { who: 'C', X: CUST.X, Y: CUST.Y, sc: 1, facing: -1, look: LOOK.C, on: t >= 7.9 && t < 16.4 };
  const ws = walkState('C', t); a.X = ws.X;
  const carry = t > 12.45;
  if (ws.walking) {
    a.facing = ws.dir; a.pose = wpose(ws.walking.dist);
    if (carry) a.pose.hands[0] = [0.06, -0.6];
    return a;
  }
  const reach = pulse(t, 11.55, 11.95, 12.15, 12.5), pay = pulse(t, 13.3, 13.75, 13.95, 14.35);
  let hn = mixP(REST[1], [0.2, -0.5], reach); hn = mixP(hn, XCH, pay);
  const hf = carry ? [0.06, -0.6] : REST[0];
  a.facing = turn(t, 14.85, -1, 1, 0.3);
  a.pose = K.standPose({ lean: 0.03 + 0.12 * Math.max(reach, pay), hands: [hf, hn], headTilt: 0.05 + 0.06 * reach + 0.04 * Math.sin((t - 14.4) * 7) * pulse(t, 14.4, 14.5, 14.8, 14.9) + breathe(t, 1) });
  return a;
}
// the buyers of the time-lapse: each appears at the counter, pays and is gone
function ghosts(t) {
  const out = [];
  GT.forEach((gt, i) => {
    const al = K.env(t, gt - 0.45, gt + 0.75, 0.2, 0.2);
    if (al <= 0.01) return;
    const pay = pulse(t, gt - 0.25, gt - 0.05, gt + 0.15, gt + 0.4);
    const a = { who: 'G' + i, X: CUST.X + (i % 2) * 10, Y: CUST.Y, sc: 0.97 + 0.03 * (i % 3), facing: -1, look: PASS_LOOKS[(i * 2 + 1) % PASS_LOOKS.length], alpha: 0.92 * al };
    a.pose = K.standPose({ lean: 0.03 + 0.12 * pay, hands: [REST[0], mixP(REST[1], XCH, pay)], headTilt: 0.05 });
    out.push(a);
  });
  return out;
}
// the poor man: slow, a little bent, head lowered; he cups his hands; draws them to his chest; bows; goes his way
function stateB(t) {
  const a = { who: 'B', X: CUST.X, Y: CUST.Y, sc: 0.96, facing: -1, look: LOOK.B, on: t >= 40.6 && t < 48.0, patch: true };
  const ws = walkState('B', t); a.X = ws.X;
  if (ws.walking) {
    a.facing = ws.dir; a.pose = K.walkPose(ws.walking.dist, { stride: 0.5, lean: 0.08, swing: 0.22 }); a.pose.headTilt = 0.1 + a.pose.headTilt;
    if (t > 46) a.pose.hands = [[0.06, -0.6], [0.08, -0.62]];
    return a;
  }
  const cup = io(t, 43.45, 43.9) * (1 - io(t, 45.15, 45.6)), chestA = io(t, 45.15, 45.6), bow = pulse(t, 45.5, 45.9, 46.1, 46.5);
  let hn = mixP(REST[1], [0.33, -0.6], cup), hf = mixP(REST[0], [0.3, -0.59], cup);
  if (t > 46) { hn = [0.08, -0.62]; hf = [0.06, -0.6]; } else { hn = mixP(hn, [0.08, -0.62], chestA); hf = mixP(hf, [0.06, -0.6], chestA); }
  a.facing = turn(t, 46.6, -1, 1, 0.3);
  a.pose = K.standPose({ lean: 0.05 + 0.06 * cup + 0.08 * bow, hands: [hf, hn], headTilt: 0.13 - 0.05 * io(t, 42.9, 43.4) + 0.14 * bow + breathe(t, 2) });
  return a;
}
// men walking briskly to the mosque (shots 6a, 6b) and going in at its door (shot 6c)
const GOERS = [{ x0: 900, look: 0, sc: 1.0, dy: 0 }, { x0: 990, look: 2, sc: 0.97, dy: 8 }, { x0: 1100, look: 3, sc: 1.02, dy: 2 }, { x0: 1200, look: 5, sc: 0.98, dy: 10 }];
function goers(t) {
  const out = [];
  if (t >= 31.6 && t < 37.4) {
    GOERS.forEach((g, i) => {
      const w = walkAt(t, 31.6, g.x0, -1, 200);
      if (w.X < -300) return;
      out.push({ who: 'W' + i, X: w.X, Y: FRONT_Y + g.dy, sc: g.sc, facing: -1, look: PASS_LOOKS[g.look], pose: wpose(w.dist / g.sc, { lean: 0.06 }) });
    });
  }
  if (t >= 37.4 && t < 40.6) {
    const enter = (i, t0, look, sc, d0) => {
      const u = io(t, t0, t0 + 0.8);
      if (u >= 1) return;
      out.push({ who: 'E' + i, X: DOOR_X, Y: K.lerp(FRONT_Y, BASE + 6, u), sc: sc * K.lerp(1, 0.86, u), facing: -1, look: PASS_LOOKS[look], alpha: 1 - K.clamp((u - 0.45) / 0.5), pose: wpose(d0 + u * 0.4, { lean: 0.06 }) });
    };
    enter(0, 37.4, 2, 0.97, 1.0);
    const w = walkAt(t, 37.4, -760, -1, 200);
    if (w.X > DOOR_X) out.push({ who: 'E1', X: w.X, Y: FRONT_Y + 6, sc: 1.02, facing: -1, look: PASS_LOOKS[3], pose: wpose(w.dist, { lean: 0.06 }) });
    else enter(1, 38.325, 3, 1.02, 0.5);
  }
  return out;
}
// the busy market (shot 4): men walking in the lane, buyers at the other shops
function crowd(t) {
  const out = [];
  for (const [x0, v, dir, lk, dy] of [[1700, 95, -1, 0, 70], [300, 88, 1, 3, 96], [2100, 100, -1, 4, 118], [-100, 92, 1, 1, 60], [1260, 80, 1, 5, 130], [1900, 86, -1, 2, 84]]) {
    const X = x0 + dir * v * (t - 22.6);
    out.push({ who: 'X', X, Y: GY + dy, sc: 1, facing: dir, look: PASS_LOOKS[lk], pose: K.walkPose((v * Math.max(0, t - 22.6)) / MH, { lean: 0.04 }), passer: true });
  }
  for (const [X, f, lk, ph] of [[1150, 1, 2, 0.4], [1470, -1, 0, 1.6], [2090, 1, 1, 0.9]]) {
    const cyc = ((t + ph) % 3.0) / 3.0, g = Math.sin(Math.PI * K.clamp(cyc / 0.5));
    out.push({ who: 'Y', X, Y: BASE + 60, sc: 0.98, facing: f, look: PASS_LOOKS[lk], pose: K.standPose({ lean: 0.03 + 0.06 * g, hands: [REST[0], mixP(REST[1], [0.3, -0.62], g)], headTilt: 0.04 + breathe(t, ph) }), passer: true });
  }
  return out;
}
function keeper(t, who, X, ph) {
  const a = { who, X, Y: INSIDE.Y, sc: INSIDE.sc, facing: who === 'K1' ? 1 : -1, look: LOOK[who], keeper: true };
  const cyc = ((t + ph) % 3.4) / 3.4, up = Math.sin(Math.PI * K.clamp(cyc / 0.7));
  a.pose = K.standPose({ lean: 0.02, hands: [mixP([0.08, -0.5], [0.18, -0.78], up * 0.6), mixP([0.12, -0.55], [0.26, -0.86], up)], headTilt: -0.1 * up + breathe(t, ph) });
  return a;
}
function passerState(p, t) {
  const sc = BACK.sc, X = p.x0 + p.dir * p.v * (t - p.t0);
  return { X, Y: BACK.Y, sc, facing: p.dir, look: PASS_LOOKS[p.look], pose: K.walkPose((p.v * Math.max(0, t - p.t0)) / (MH * sc), { lean: 0.04 }), passer: true };
}

// ------------------------------------------------------------------ drawing the figures
function bodyScr(a, p) {
  const P = a.pose, hip = P.hip, lean = P.lean || 0, { sx, sy, s } = a.screen;
  const q = [p[0] + hip[0], p[1] + hip[1] + 0.5], dx = q[0] - hip[0], dy = q[1] - hip[1], c = Math.cos(lean), sn = Math.sin(lean);
  const r = [hip[0] + dx * c - dy * sn, hip[1] + dx * sn + dy * c];
  return [sx + a.facing * r[0] * s, sy + r[1] * s];
}
function handScr(a, i) { const h = a.pose._hands?.[i] || a.pose.hands[i]; return [a.screen.sx + a.facing * h[0] * a.screen.s, a.screen.sy + h[1] * a.screen.s]; }
function patches(ctx, a) {
  const s = a.screen.s;
  for (const [u, v, r, col] of [[0.035, -0.36, 0.05, '#a8946e'], [-0.035, -0.64, 0.042, '#6e5e46'], [0.02, -0.2, 0.038, '#7e6a4e']]) {
    const [x, y] = bodyScr(a, [u, v]);
    ctx.save(); ctx.globalAlpha = a.alpha ?? 1; ctx.translate(x, y); ctx.rotate((a.pose.lean || 0) * a.facing + 0.1);
    ctx.fillStyle = col; ctx.fillRect(-r * s / 2, -r * s / 2, r * s, r * s * 0.9);
    ctx.strokeStyle = K.rgba('#2a1e14', 0.5); ctx.lineWidth = Math.max(1, s * 0.003); ctx.setLineDash([s * 0.006, s * 0.005]);
    ctx.strokeRect(-r * s / 2 + s * 0.003, -r * s / 2 + s * 0.003, r * s - s * 0.006, r * s * 0.9 - s * 0.006); ctx.setLineDash([]);
    ctx.restore();
  }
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
  a.screen = { sx, sy, s, z };
  if (sx < -s || sx > K.W + s || sy - s > K.H + 60 || sy < -60 || al <= 0.01) { a.hidden = true; return; }
  const main = a.who === 'M' || a.who === 'B' || a.who === 'C';
  const light = { dir: P.dir, rim: P.rim, rimA: P.rimA * (main ? 1.1 : 1), key: '#fff1da', keyA: main ? 0.15 : 0.12, amb: '#2a1c14', ambA: a.passer || a.keeper ? 0.1 : 0, tex: 0.12 };
  if (a.pose.mode === 'stand') castShadow(ctx, sx, sy, s, P, a);
  K.figure(ctx, sx, sy, s, a.facing, a.pose, a.look, light, { shadowA: 0.42 * al, alpha: al });
  if (a.patch) patches(ctx, a);
}
// what the hands hold: the bolt and the coin of the first sale, the coins of the time-lapse, the gold running through his
// fingers, the purse and the dinars poured into the poor man's hands
function handProps(ctx, cam, t, A) {
  const m = A.M, C = counterTop(cam), s = MH * cam.z;
  const [hx, hy] = topAt(cam, HEAP_X, C), heapTop = [hx, hy - s * (0.012 + 0.09 * heapG(t)) * 0.9];
  const mh = m && !m.hidden ? handScr(m, 1) : null;
  if (A.C && !A.C.hidden) {
    const c = A.C, ch = handScr(c, 1);
    if (t > 12.15 && t < 12.45) bolt(ctx, ch[0], ch[1] + s * 0.02, s, BOLT_COLS[0], -0.2);
    if (t >= 12.45) { const p = handScr(c, 0); bolt(ctx, p[0] + c.facing * s * 0.02, p[1] + s * 0.02, s, BOLT_COLS[0], 0.15 * c.facing); }
    if (t > 13.3 && t < 13.85) coin(ctx, ch[0], ch[1] - s * 0.008, s * 0.012, 0.6, 0.8);
  }
  if (mh) {
    if (t >= 13.85 && t < 14.45) coin(ctx, mh[0], mh[1] - s * 0.008, s * 0.012, 0.6, 0.8);
    if (t >= 14.45 && t < 14.62) fallCoin(ctx, mh, heapTop, K.prog(t, 14.45, 14.62), s * 0.012);
    for (const gt of GT) {
      if (t >= gt + 0.05 && t < gt + 0.45) coin(ctx, mh[0], mh[1] - s * 0.008, s * 0.012, 0.6, 0.8);
      if (t >= gt + 0.45 && t < gt + 0.62) fallCoin(ctx, mh, heapTop, K.prog(t, gt + 0.45, gt + 0.62), s * 0.012);
    }
    // the handful of gold, and the coins slipping from his fingers
    for (const [t0, t1] of [[28.3, 28.62], [30.0, 30.32]]) if (t > t0 - 0.1 && t < t1) for (let k = 0; k < 4; k++) coin(ctx, mh[0] + (k - 1.5) * s * 0.012, mh[1] - s * 0.012 - (k % 2) * s * 0.006, s * 0.011, 0.55, 0.9);
    for (const t0 of [28.55, 30.25]) for (let k = 0; k < 7; k++) {
      const a0 = t0 + k * 0.07, u = K.prog(t, a0, a0 + 0.3);
      if (u > 0 && u < 1) fallCoin(ctx, [mh[0] + (k % 3 - 1) * s * 0.01, mh[1]], [heapTop[0] + (k % 4 - 1.5) * s * 0.02, heapTop[1] + s * 0.01], u, s * 0.011);
    }
    // the purse
    if (t >= 42.85 && t < 45.6) {
      const pourA = io(t, 43.95, 44.1) * (1 - io(t, 44.85, 45.05)), openA = io(t, 43.7, 43.95) * (1 - io(t, 44.95, 45.2)), fullA = 1 - 0.6 * K.prog(t, 44.1, 44.8);
      const px = mh[0] + m.facing * s * 0.012, py = mh[1] + s * 0.03, rot = m.facing * 1.15 * pourA;
      ctx.save(); ctx.globalAlpha = 1 - K.prog(t, 45.4, 45.6);
      pouch(ctx, px, py, s, { open: openA, rot, glint: openA * 0.8, t, full: fullA });
      ctx.restore();
      if (A.B && !A.B.hidden) {
        const b = A.B, p0 = handScr(b, 0), p1 = handScr(b, 1), palm = [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2 - s * 0.02];
        const mouth = pouchMouth(px, py, s, rot, fullA), TG = [44.2, 44.35, 44.5, 44.65, 44.8];
        TG.forEach((tl, k) => {
          if (t < tl - 0.22) return;
          if (t < tl) { const u = K.prog(t, tl - 0.22, tl); coin(ctx, K.lerp(mouth[0], palm[0], u), K.lerp(mouth[1], palm[1], u) - Math.sin(Math.PI * u) * s * 0.02, s * 0.014, 0.6, 0.8); return; }
          coin(ctx, palm[0] + ((k % 3) - 1) * s * 0.016, palm[1] - Math.floor(k / 3) * s * 0.01, s * 0.015, 0.62, 0.5 + 0.5 * Math.sin(t * 6 + k));
        });
        if (t > TG[0]) sparkle(ctx, palm[0], palm[1] - s * 0.02, s * 0.04, 0.8 * (0.5 + 0.5 * Math.sin(t * 7.3)));
      }
    }
  }
  // the coins rest in the poor man's hands until he draws them to his chest
  if (A.B && !A.B.hidden && t >= 45.6 && t < 45.8) {
    const b = A.B, p0 = handScr(b, 0), p1 = handScr(b, 1);
    coin(ctx, (p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2 - s * 0.02, s * 0.015, 0.62, 0.6);
  }
}

// ------------------------------------------------------------------ rendering one shot (camera) at time t
// t = film time; st = story time of the shot; ft = the life around (fast in the time-lapse)
const SHOP_SHOTS = new Set([0, 2, 3, 5, 7, 9]);
function renderShot(ctx, t, cam, i) {
  const st = storyT(i, t), ft = lifeT(i, t), sh = SHOTS[i];
  const P = sh.pal ? TOD[sh.pal] : tod(st); CUR_T = t;
  sky(ctx, ft, P, cam);
  far(ctx, cam, P); midTown(ctx, cam, ft, P);
  const x = TLX;
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, K.W, K.H);
  ground(x, cam, ft, P); palms(x, cam, ft, P); facades(x, cam); shopProps(x, cam, ft); pigeons(x, cam, ft);
  const items = [], near = SHOP_SHOTS.has(i);
  for (const p of PASSERS) { const s = passerState(p, ft); if (!near || passerOK(s.X)) items.push(s); }
  items.push(keeper(ft, 'K2', 1240, 1.7), keeper(ft, 'K1', -1820, 2.2), keeper(ft, 'K1', 2140, 0.9));
  const A = {};
  const m = stateM(st); if (m.on) { items.push(m); A.M = m; }
  const c = stateC(st); if (c.on) { items.push(c); A.C = c; }
  const b = stateB(st); if (b.on) { items.push(b); A.B = b; }
  if (st >= 16.2 && st < 22.6) items.push(...ghosts(st));
  items.push(...goers(st));
  if (i === 4) items.push(...crowd(st));
  items.push({ prop: true, Y: CNT.Y });
  items.sort((p, q2) => p.Y - q2.Y);
  for (const a of items) { if (a.prop) counter(x, cam, st); else drawActor(x, cam, a, P); }
  handProps(x, cam, st, A);
  dust(x, cam, t, P);
  gradeLayer(K.mix('#ffffff', P.grade, 1));
  ctx.drawImage(TL, 0, 0);
  if (P.sunA > 0.05 && P.gold > 0.05) K.glow(ctx, P.sunX * K.W, cam.hz - P.sunY * 0.6, 900, '#ffcf96', 0.16 * P.gold * P.sunA, 'lighter', 0.8);
  if (i === 3) {   // time-lapse: the light flickers with the passing days
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.05 * Math.max(0, Math.sin(ft * 1.7)); ctx.fillStyle = '#fff0d0'; ctx.fillRect(0, 0, K.W, K.H); ctx.restore();
  }
  if (i === 10) flyingDoves(ctx, cam, t, 49.2, 7);
}
function renderAny(ctx, t, i) { renderShot(ctx, t, camOf(i, t), i); }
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

// ------------------------------------------------------------------ labels: the narration and the hadith at the top
const TOP = [540, 470];
function labelAt() { return TOP; }

export default {
  style: 'story_trial', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 880 }, hookBias: 0.1,
  endRegion: { top: 240, bottom: 1200 }, endBias: 0.22,
  scrim: 0.34, vignette: 0.5, grain: 0.045,
};
