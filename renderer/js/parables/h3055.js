// h3055 «الحياء لا يأتي إلا بخير» (‘Imran ibn Husayn; al-Bukhari & Muslim) : STORY EPISODE for a SAYING (everyday
// situations, no named people, no claimed historical event). Built only from the hadith and its HadeethEnc explanation:
// «الحياء صفة في النفس تحمل الإنسان على فعل ما يجمل ويزين، وترك ما يدنس ويشين، فلذلك لا يأتي إلا بالخير» (+ benefits: «الحث
// على التخلق بخلق الحياء»، «الحياء خير للفرد والمجتمع»، «ترك ... الجهر بالنصح والمطالبة بالحقوق ضعف وجبن وليس من الحياء في شيء»:
// so the modest man here still speaks up and runs after the owner).
// The film, in order (one evening in a lantern-lit night market):
//   0   cover: in the lane, A holds out a cloth bundle with both hands, his head lowered; B reaches for it;
//   1   the night market: lanterns, stalls, people walking (the narrator line);
//   2   the public fountain: A and an elder (C) reach the basin together; A steps back and offers him the place with
//       his open hand; C fills the cup, drinks, hands the cup to A, his hand on his chest  «الحياء»
//   3   A's lamp stall: B lays his bundle on the counter, points to a lantern; A takes it down and hands it to him;
//       B pays and goes, the lit lantern in his hand; the bundle stays on the counter;
//   4   close: the bundle; A picks it up, looks into the crowd, a moment's shyness (his hand on his chest), then he goes;
//   5   he hurries through the crowd and calls (his raised hand); B turns round;
//   6   A holds the bundle out with both hands, his head lowered; B takes it, holds it to his chest and thanks him with
//       his head; A, his hand on his chest, lowers his head                    «الحياء لا يأتي إلا بخير»
//   7   back at his stall A hangs a new lantern; the elder passes and greets him; A answers, his hand on his chest
//                                                                             «الحياء كله خير»
//   8   the camera rises over the lantern-lit market (the hadith page and the source come over this shot).
// Adult men only, faceless. A = olive robe, sand cloak, white turban, short black beard; B = maroon robe, brown head cloth,
// grey beard; C = white robe and turban, white beard. Nothing for Allah, never the Prophet ﷺ, nothing of the unseen.
// No text in this file: every string comes from render_data.
const MH = 360, GY = 300, BASE = 236, PS = 2, STEP = 0.31;
const BACK = { Y: BASE + 14, sc: 0.74 }, FRONT = { Y: GY + 330, sc: 1.12 }, INSIDE = { Y: BASE - 8, sc: 0.9 };
let K, D, TL, TLX, MSK, MSKX, FZ, FZX, LO, LOX, FZ_KEY = -1;
const WALKS = {}, SPR = [], WINS = [], LANT = [], GLOWS = [], LIT = [];
let MID = [], FARP = [], CLOUD = null;

// ------------------------------------------------------------------ characters
const LOOK = {
  A: { skin: '#c49670', beard: '#1e1611', robe: '#6a7444', robe2: '#c8ae7c', cloak: true, wrap: '#f6f1e6', wrapStyle: 'turban', trousers: '#4a4a34' },
  B: { skin: '#b88a68', beard: '#8a8580', robe: '#7a2e3a', wrap: '#6a4a32', wrapStyle: 'ghutra', trousers: '#3a2a2e' },
  C: { skin: '#c09a7c', beard: '#ece6dc', robe: '#e6e0d2', wrap: '#f8f4ea', wrapStyle: 'turban', trousers: '#8a8478' },
};
const PASS_LOOKS = [
  { skin: '#c09272', beard: '#3a2c22', robe: '#8a7a62', wrap: '#e8e0d0', wrapStyle: 'turban', trousers: '#5a4a3c' },
  { skin: '#b88a66', beard: '#2c241e', robe: '#4f6a78', wrap: '#ddd6c6', wrapStyle: 'cap', trousers: '#4a4a40' },
  { skin: '#c49a78', beard: '#4a3a2e', robe: '#9a8a6a', robe2: '#5d4a38', cloak: true, wrap: '#efe8da', wrapStyle: 'turban', trousers: '#5a4a3c' },
  { skin: '#b4865f', beard: '#2a2018', robe: '#6a5a7a', wrap: '#e4dccb', wrapStyle: 'ghutra', trousers: '#4c4450' },
  { skin: '#bf9070', beard: '#3c3026', robe: '#a0704a', wrap: '#e9e2d2', wrapStyle: 'cap', trousers: '#54463a', bundle: '#6e5a44' },
  { skin: '#c4a080', beard: '#d0c8bc', robe: '#7a8a6a', wrap: '#f0ebe0', wrapStyle: 'turban', trousers: '#5a5444' },
];
const PASSERS = [
  { x0: -2600, v: 70, dir: 1, look: 0 }, { x0: -900, v: 76, dir: 1, look: 1 }, { x0: 300, v: 72, dir: -1, look: 2 },
  { x0: -200, v: 84, dir: -1, look: 3 }, { x0: 1300, v: 78, dir: -1, look: 4 }, { x0: -1800, v: 74, dir: 1, look: 5 },
  { x0: 2100, v: 82, dir: -1, look: 0 }, { x0: -3300, v: 80, dir: 1, look: 3 }, { x0: 900, v: 68, dir: 1, look: 5 },
  { x0: 2900, v: 76, dir: -1, look: 1 },
];
// people close to the lens in the chase (A hurries past them)
const FRONTS = [{ x0: -200 - 70 * 33, v: 70, dir: 1, look: 2 }, { x0: -760 - 64 * 33, v: 64, dir: 1, look: 0 }, { x0: -1650 - 72 * 33, v: 72, dir: 1, look: 4 }];
const PASS_ON = (t) => t >= 5.6 && !(t >= 23.0 && t < 25.0) && !(t >= 27.0 && t < 30.6) && !(t >= 35.6 && t < 42.0);

// ------------------------------------------------------------------ the market lane (world X)
const FACS = [
  { x0: -3200, w: 500, h: 520, col: '#d2b18a', par: 'crenel', seed: 70, wins: [[120, -390, 'arch'], [380, -390, 'arch']], door: { x: 200, w: 96, h: 186, k: 'wood', col: '#5a4a6a' } },
  { x0: -2700, w: 460, h: 540, col: '#d4b088', par: 'flat', seed: 71, wins: [[230, -430, 'lattice', 160, 120], [90, -200, 'slit']], door: { x: 280, w: 100, h: 190, k: 'wood', col: '#7a5236' } },
  { x0: -2240, w: 560, h: 500, col: '#cfa77c', par: 'round', seed: 72, kind: 'shop', goods: 'spice', open: [40, 520], openH: 280, awn: ['#8a2e2a', '#efe4cc'], wins: [[280, -420, 'arch']] },
  { x0: -1680, w: 400, h: 580, col: '#dcc09a', par: 'crenel', seed: 73, wins: [[200, -450, 'lattice', 160, 130], [80, -200, 'slit'], [320, -200, 'slit']], door: { x: 150, w: 100, h: 190, k: 'wood', col: '#6d4a30' } },
  { x0: -1280, w: 560, h: 520, col: '#caa47e', par: 'flat', seed: 74, kind: 'shop', goods: 'cloth', open: [40, 520], openH: 290, awn: ['#2f5a6a', '#efe4cc'], wins: [[150, -440, 'arch'], [410, -440, 'arch']] },
  { x0: -720, w: 380, h: 480, col: '#d8c4a0', par: 'crenel', seed: 75, kind: 'sabil', wins: [[300, -380, 'lattice', 110, 90]] },
  { x0: -340, w: 300, h: 450, col: '#cfae86', par: 'round', seed: 76, wins: [[150, -330, 'arch']], door: { x: 100, w: 96, h: 184, k: 'wood', col: '#3f5e7a' } },
  { x0: -40, w: 600, h: 560, col: '#d9bc98', par: 'crenel', seed: 77, kind: 'shop', goods: 'lamps', open: [40, 560], openH: 300, awn: ['#b8862e', '#f2e8d0'], wins: [[300, -470, 'lattice', 180, 120]] },
  { x0: 560, w: 440, h: 500, col: '#d6b48e', par: 'flat', seed: 78, wins: [[110, -360, 'arch'], [330, -360, 'arch']], door: { x: 180, w: 100, h: 190, k: 'wood', col: '#7a5236' } },
  { x0: 1000, w: 560, h: 520, col: '#cba882', par: 'round', seed: 79, kind: 'shop', goods: 'copper', open: [40, 520], openH: 280, awn: ['#3a6a3a', '#efe4cc'], wins: [[280, -440, 'lattice', 150, 110]] },
  { x0: 1560, w: 460, h: 560, col: '#d6b48e', par: 'crenel', seed: 80, wins: [[110, -400, 'arch'], [350, -400, 'arch']], door: { x: 180, w: 100, h: 190, k: 'wood', col: '#6a4a2c' } },
  { x0: 2020, w: 560, h: 500, col: '#cfa985', par: 'flat', seed: 81, kind: 'shop', goods: 'cloth', open: [40, 520], openH: 280, awn: ['#a8382e', '#efe4cc'], wins: [[280, -420, 'arch']] },
  { x0: 2580, w: 460, h: 520, col: '#d2b08a', par: 'round', seed: 82, wins: [[110, -380, 'square'], [330, -380, 'square']], door: { x: 180, w: 100, h: 190, k: 'wood', col: '#7a5236' } },
];
const SHOPS = FACS.filter((f) => f.kind === 'shop');
const STALL = { x0: 20, x1: 480, Y: GY - 30, h: 0.36 * MH };        // A's counter in front of the lamp shop
const HOOKS = [30, 120, 210, 290, 380, 470];                         // lanterns hung at the front of his shop
const HOOK_Y = BASE - 300, SOLD = 3;
const NICHE = { X: -530, spoutY: BASE - 196 }, BASIN = { x0: -640, x1: -420, Y: BASE + 18, h: 64 }, CUPHOOK = [-462, BASE - 168];
const BUNDLE_C = [412, STALL.Y - STALL.h];                          // where the bundle lies on the counter

// ------------------------------------------------------------------ time of day: one night (a cooler sky at the start)
const TOD = {
  night: { top: '#040820', mid: '#0c1640', low: '#1a275a', hor: '#2c3a70', far: '#18204a', mid1: '#151c40', hazeC: '#26346a', hazeA: 0.35, ground: '#c09c7c', groundD: '#6e5646',
    grade: '#948ab4', star: 1, moon: 1, win: 0.85, dir: -1, rim: '#ffb870', rimA: 0.42 },
  night2: { top: '#060a26', mid: '#121c4c', low: '#24306a', hor: '#3a4680', far: '#1e2654', mid1: '#1a2046', hazeC: '#2e3c74', hazeA: 0.38, ground: '#c4a080', groundD: '#725a48',
    grade: '#9c90b6', star: 0.9, moon: 1, win: 0.9, dir: -1, rim: '#ffbc78', rimA: 0.46 },
};
const DAYKF = [[0, TOD.night2], [5.59, TOD.night2], [5.6, TOD.night], [30, TOD.night], [44, TOD.night2], [70, TOD.night2]];
function tod(t) { return K.palAt(t, DAYKF); }

// ------------------------------------------------------------------ shots
const look = (X, Y, z, sy, sx = 540, extra = {}) => ({ x: X, y: Y, z, hy: sy, cx: sx, ...extra });
const kk = (t, kf) => K.keys(t, kf, K.ease.inOutSine);
const SHOTS = [
  // 0 cover: the bundle held out (a slowed moment of shot 6)
  { a: 0, b: 5.6, cam: (t) => look(K.lerp(-1064, -1058, t / 5.6), GY - 0.6 * MH, K.lerp(2.12, 2.2, K.ease.inOutSine(t / 5.6)), 1250) },
  // 1 the night market: the camera comes down from the moon and the lanterns into the lane
  { a: 5.6, b: 11.4, fade: 0.9, cam: (t) => look(kk(t, [[5.6, -300], [11.4, -700]]), GY, kk(t, [[5.6, 0.72], [11.4, 0.86]]), kk(t, [[5.6, 2050], [11.4, 1640]])) },
  // 2a the fountain: A and the elder reach the basin together
  { a: 11.4, b: 15.2, cam: (t) => look(kk(t, [[11.4, -640], [15.2, -560]]), GY - 0.32 * MH, kk(t, [[11.4, 1.32], [15.2, 1.45]]), 1440) },
  // 2b closer: the elder drinks and gives the cup to A
  { a: 15.2, b: 19.0, cam: (t) => look(kk(t, [[15.2, -545], [19.0, -560]]), GY - 0.5 * MH, kk(t, [[15.2, 1.85], [19.0, 1.98]]), 1300) },
  // 3a the lamp stall: B comes, lays down his bundle, points to a lantern; A takes it down
  { a: 19.0, b: 23.0, fade: 0.6, cam: (t) => look(kk(t, [[19, 430], [23, 335]]), GY - 0.36 * MH, kk(t, [[19, 1.3], [23, 1.45]]), 1420) },
  // 3b close: the lantern handed over, the coins
  { a: 23.0, b: 25.0, cam: (t) => look(K.lerp(338, 346, K.prog(t, 23, 25)), GY - 0.58 * MH, K.lerp(2.35, 2.48, K.ease.inOutSine(K.prog(t, 23, 25))), 1200, 540, { dof: 1 }) },
  // 3c B goes off into the crowd with his lantern; the bundle stays on the counter
  { a: 25.0, b: 27.0, cam: (t) => look(kk(t, [[25, 250], [27, 70]]), GY - 0.25 * MH, 1.15, 1500) },
  // 4 close: the bundle; A picks it up, looks for the man, a moment's shyness, then he goes
  { a: 27.0, b: 30.6, cam: (t) => look(kk(t, [[27, 410], [30.6, 372]]), GY - 0.62 * MH, kk(t, [[27, 2.6], [30.6, 2.4]]), 1150, 540, { dof: 1 }) },
  // 5 he hurries through the crowd (travelling, people close to the lens)
  { a: 30.6, b: 35.6, cam: (t) => look(wX('A', t) - 160, GY - 0.3 * MH, 1.22, 1480, 540, { fg: 1 }) },
  // 6a he holds the bundle out; B takes it
  { a: 35.6, b: 39.6, cam: (t) => look(kk(t, [[35.6, -1046], [39.6, -1056]]), GY - 0.55 * MH, kk(t, [[35.6, 1.72], [39.6, 1.9]]), 1330) },
  // 6b close on A: his head lowered, his hand on his chest
  { a: 39.6, b: 42.0, cam: (t) => look(K.lerp(-1000, -994, K.prog(t, 39.6, 42)), GY - 0.78 * MH, K.lerp(2.7, 2.85, K.ease.inOutSine(K.prog(t, 39.6, 42))), 1090, 540, { dof: 1 }) },
  // 6c they part: B goes with his lantern, A turns back to his stall
  { a: 42.0, b: 44.6, cam: (t) => look(kk(t, [[42, -1060], [44.6, -800]]), GY - 0.25 * MH, 1.2, 1500) },
  // 7 back at the stall: the new lantern; the elder greets him
  { a: 44.6, b: 51.0, fade: 0.6, cam: (t) => look(kk(t, [[44.6, 300], [51, 286]]), GY - 0.42 * MH, kk(t, [[44.6, 1.48], [51, 1.68]]), 1380) },
  // 8 the camera rises over the lantern-lit market (the hadith page and the source come over this shot)
  { a: 51.0, b: 1e9, fade: 0.9, cam: (t) => look(kk(t, [[51, 280], [64, 100]]), GY, kk(t, [[51, 1.05], [64, 0.64]]), kk(t, [[51, 1450], [64, 1760]])) },
];
function shotAt(t) { for (let i = SHOTS.length - 1; i >= 0; i--) if (t >= SHOTS[i].a) return i; return 0; }
function camOf(i, t) { const c = SHOTS[i].cam(t); c.hz = c.hy + (-40 - c.y) * c.z; return c; }
function camAt(t) { return camOf(shotAt(t), t); }

// ------------------------------------------------------------------ setup
const LCOL = ['#ffb850', '#e8604a', '#7ac878', '#6aa8e8', '#ffd070', '#d870a8'];
function setup(k, d) {
  K = k; D = d;
  for (const e of D.sfx || []) {
    if (e.type !== 'steps' || !e.who) continue;
    (WALKS[e.who] = WALKS[e.who] || []).push({ a: e.start, b: e.end, x0: e.x0, dir: e.dir, V: ((e.step ?? STEP) * MH * (e.sc || 1)) / e.period, at: e.at ?? e.start, sc: e.sc || 1 });
  }
  for (const w of Object.values(WALKS)) w.sort((p, q) => p.at - q.at);
  [TL, TLX] = K.mk(K.W, K.H); [MSK, MSKX] = K.mk(K.W, K.H); [FZ, FZX] = K.mk(K.W, K.H); [LO, LOX] = K.mk(K.W / 2, K.H / 2);
  for (const f of FACS) SPR.push(paintFacade(f));
  // garlands of lanterns along the upper walls (not over the lamp shop, which has its own)
  for (const f of FACS) {
    if (f.goods === 'lamps') continue;
    const xa = f.x0 + 16, xb = f.x0 + f.w - 16, y0 = BASE - Math.min(f.h - 40, 380) + 40, n = Math.max(3, Math.round((xb - xa) / 82));
    LANT.push({ rope: [xa, xb, y0, 46] });
    for (let i = 1; i < n; i++) { const u = i / n; LANT.push({ X: K.lerp(xa, xb, u), Y: y0 + 46 * 4 * u * (1 - u), col: LCOL[(i + f.seed) % LCOL.length], ph: K.rnd(i, f.seed) * 6, s: 0.8 + 0.3 * K.rnd(i, f.seed + 3) }); }
  }
  let X = -4000, i = 0;
  while (X < 4000) {
    const r = K.rnd(i, 3);
    let type = r < 0.55 ? 'house' : r < 0.8 ? 'palm' : 'house2';
    if (i === 12 || i === 30) type = 'minaret';
    if (i === 7 || i === 21) type = 'dome';
    const w = type === 'palm' ? 60 : type === 'minaret' ? 230 : K.rr(i, 4, 140, 260);
    MID.push({ X, w, h: type === 'palm' ? K.rr(i, 5, 260, 380) : type === 'minaret' ? 150 : K.rr(i, 5, 120, 300), type, k: K.rr(i, 6, -0.07, 0.07), i });
    X += type === 'palm' ? K.rr(i, 7, 50, 140) : w * K.rr(i, 8, 0.75, 1.05);
    i++;
  }
  {
    const [c, x] = K.mk(2400, 820);
    for (let i = 0; i < 12; i++) {
      const cx = K.rnd(i, 611) * 2400, cy = 140 + Math.pow(K.rnd(i, 612), 0.8) * 600, L = 260 + K.rnd(i, 613) * 520, T = 26 + K.rnd(i, 614) * 40 * (cy / 820 + 0.4);
      for (let k = 0; k < 60; k++) {
        const u = K.rnd(i * 97 + k, 605) - 0.5, v = K.rnd(i * 97 + k, 606), dx = u * L, bump = Math.cos(u * Math.PI) * T;
        const yy = cy - v * bump, col = K.mix('#121a3c', '#3c4a80', Math.pow(v, 0.7));
        for (const ox of [0, 2400, -2400]) K.dab(x, cx + dx + ox, yy, 50 + K.rnd(i * 97 + k, 607) * 140 * Math.cos(u * 2.6), 6 + 14 * K.rnd(i * 97 + k, 608), (K.rnd(i * 97 + k, 609) - 0.5) * 0.06, col, 0.35, i * 1000 + k, 4);
      }
    }
    CLOUD = c;
  }
  for (let j = 0; j < 64; j++) FARP.push({ X: -3600 + j * 150 + K.rr(j, 9, -40, 40), h: K.rr(j, 10, 70, 140), i: j });
}

// ------------------------------------------------------------------ painting (facades: the shared town painter)
function wallPath(x, f, wob) {
  const w = f.w, h = f.h;
  x.beginPath(); x.moveTo(-2, 4); x.lineTo(-1, -h * 0.5); x.lineTo(2, -h + 2);
  for (let u = 2; u <= w - 2; u += 12) x.lineTo(u, -h + wob * (K.rnd(u, f.seed) - 0.5));
  x.lineTo(w - 2, -h + 2); x.lineTo(w + 1, -h * 0.5); x.lineTo(w + 2, 4); x.closePath();
}
function paintFacade(f) {
  const pad = 40, top = 90, w = f.w, h = f.h;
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
  for (let p = 0; p < 2; p++) {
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
  for (let u = 22; u < w - 16; u += 40) {
    x.fillStyle = K.rgba('#2a1a10', 0.25); x.fillRect(u + 2, -h + 30, 11, 10);
    x.fillStyle = '#6e4c30'; x.beginPath(); x.roundRect(u, -h + 26, 11, 9, 3); x.fill();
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
  if (f.kind === 'sabil') paintSabil(x, f);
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
    rect = [cx - 24, cy - 24, 48, 48];
  } else if (kind === 'arch') {
    const w2 = 26, h2 = 62;
    x.fillStyle = K.shade(f.col, 0.1); x.beginPath(); x.roundRect(cx - w2 - 6, cy - h2 / 2 - 6, 2 * w2 + 12, h2 + 12, [w2 + 6, w2 + 6, 2, 2]); x.fill();
    x.fillStyle = dark; x.beginPath(); x.roundRect(cx - w2, cy - h2 / 2, 2 * w2, h2, [w2, w2, 1, 1]); x.fill();
    x.fillStyle = shutter;
    x.beginPath(); x.roundRect(cx - w2 - 16, cy - h2 / 2 + 10, 14, h2 - 10, 2); x.fill();
    x.beginPath(); x.roundRect(cx + w2 + 2, cy - h2 / 2 + 10, 14, h2 - 10, 2); x.fill();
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
    rect = [x0 + 8, y0 + 8, bw - 16, bh - 22];
  }
  if (rect) WINS.push({ X: f.x0 + rect[0] + rect[2] / 2, Y: BASE + rect[1] + rect[3] / 2, w: rect[2], h: rect[3], lit: K.rnd(WINS.length, 77) < 0.62, k: K.rnd(WINS.length, 78), kind });
}
function paintShopFront(x, f) {
  const [o0, o1] = f.open, oh = f.openH;
  x.fillStyle = K.shade(f.col, -0.3); x.fillRect(o0 - 14, -oh - 16, o1 - o0 + 28, oh + 16);
  const ig = x.createLinearGradient(0, -oh, 0, 0); ig.addColorStop(0, '#5a3a24'); ig.addColorStop(1, '#7a5034');
  x.fillStyle = ig; x.fillRect(o0, -oh, o1 - o0, oh);
  x.save(); x.beginPath(); x.rect(o0, -oh, o1 - o0, oh); x.clip();
  for (let i = 0; i < 260; i++) K.dab(x, o0 + K.rnd(i, 31) * (o1 - o0), -K.rnd(i, 32) * oh, 20 + K.rnd(i, 33) * 50, 4 + K.rnd(i, 34) * 6, 0, K.shade('#6a4630', (K.rnd(i, 35) - 0.5) * 0.25), 0.3, i, 3);
  const g = f.goods;
  for (const sy of [-oh + 92, -oh + 182]) {
    x.fillStyle = '#4a2e1c'; x.fillRect(o0 + 6, sy, o1 - o0 - 12, 10);
    x.fillStyle = K.rgba('#000000', 0.25); x.fillRect(o0 + 6, sy + 10, o1 - o0 - 12, 8);
    let u = o0 + 24, n = 0;
    while (u < o1 - 40) {
      if (g === 'lamps') {
        // brass oil lamps on the shelves
        const lw = 40 + 8 * K.rnd(n, 36), c = ['#c8a050', '#b88a3a', '#d8b464'][n % 3];
        x.fillStyle = c; x.beginPath(); x.ellipse(u + lw / 2, sy - 12, lw / 2, 11, 0, 0, K.TAU); x.fill();
        x.beginPath(); x.moveTo(u + lw - 4, sy - 16); x.lineTo(u + lw + 14, sy - 22); x.lineTo(u + lw + 12, sy - 15); x.closePath(); x.fill();
        x.strokeStyle = c; x.lineWidth = 3; x.beginPath(); x.arc(u + 2, sy - 16, 7, Math.PI * 0.5, Math.PI * 1.5); x.stroke();
        x.fillStyle = K.rgba('#fff2c0', 0.4); x.beginPath(); x.ellipse(u + lw * 0.38, sy - 16, lw * 0.16, 3, 0, 0, K.TAU); x.fill();
        u += lw + 26;
      } else if (g === 'copper') {
        const pw = 36 + 16 * K.rnd(n, 37), ph = 30 + 26 * K.rnd(n, 38);
        x.fillStyle = ['#b8643a', '#c87a48', '#a85a34'][n % 3]; x.beginPath(); x.ellipse(u + pw / 2, sy - ph * 0.45, pw / 2, ph * 0.45, 0, 0, K.TAU); x.fill();
        x.fillRect(u + pw * 0.25, sy - ph, pw * 0.5, ph * 0.25);
        x.fillStyle = K.rgba('#ffe0b0', 0.35); x.beginPath(); x.ellipse(u + pw * 0.32, sy - ph * 0.5, pw * 0.1, ph * 0.2, 0, 0, K.TAU); x.fill();
        u += pw + 14;
      } else if (g === 'spice') {
        const jw = 30 + 10 * K.rnd(n, 36), jh = 44 + 16 * K.rnd(n, 37);
        x.fillStyle = ['#c9a060', '#e9dfc8', '#8a5a3a'][n % 3]; x.beginPath(); x.roundRect(u, sy - jh, jw, jh, 5); x.fill();
        x.fillStyle = ['#b8382a', '#d8a030', '#6a8a3a', '#8a4a2a'][n % 4]; x.fillRect(u + 2, sy - jh, jw - 4, 9);
        u += jw + 12;
      } else {
        const cw2 = 44 + 10 * K.rnd(n, 39), stack = 2 + Math.floor(3 * K.rnd(n, 40)), clothCols = ['#a8382e', '#2f5d8a', '#d9b45a', '#3d7a5a', '#e9dfc8', '#7a3a6a'];
        for (let s = 0; s < stack; s++) { x.fillStyle = clothCols[(n + s * 2) % clothCols.length]; x.beginPath(); x.roundRect(u, sy - 15 * (s + 1), cw2, 14, 4); x.fill(); x.fillStyle = K.rgba('#000000', 0.18); x.fillRect(u, sy - 15 * (s + 1) + 10, cw2, 4); }
        u += cw2 + 10;
      }
      n++;
    }
  }
  if (g === 'lamps') {
    // glass lanterns hanging inside the shop
    for (let k = 0; k < 5; k++) { const lx = o0 + 60 + k * 110, ly = -oh + 40 + (k % 2) * 16; lanternShape(x, lx, ly, 26, LCOL[k % LCOL.length], 0); }
  } else if (g === 'cloth') {
    for (let k = 0; k < 4; k++) { x.fillStyle = ['#a8382e', '#2f5d8a', '#d9b45a', '#3d7a5a'][k]; x.fillRect(o0 + 30 + k * 120, -oh + 6, 70, 70 + 20 * (k % 2)); }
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
// the public fountain: a pointed niche with a tiled back, a brass spout (the basin and the water are drawn live)
function paintSabil(x, f) {
  const cx = NICHE.X - f.x0, w2 = 92, top = -360, bot = -96;
  x.fillStyle = K.shade(f.col, 0.14); x.beginPath(); x.moveTo(cx - w2 - 22, bot + 10); x.lineTo(cx - w2 - 22, top + 60); x.quadraticCurveTo(cx - w2 - 22, top - 34, cx, top - 70); x.quadraticCurveTo(cx + w2 + 22, top - 34, cx + w2 + 22, top + 60); x.lineTo(cx + w2 + 22, bot + 10); x.closePath(); x.fill();
  x.fillStyle = '#6a5a48'; x.beginPath(); x.moveTo(cx - w2, bot); x.lineTo(cx - w2, top + 70); x.quadraticCurveTo(cx - w2, top - 10, cx, top - 44); x.quadraticCurveTo(cx + w2, top - 10, cx + w2, top + 70); x.lineTo(cx + w2, bot); x.closePath(); x.fill();
  x.save(); x.clip();
  // blue and white tiles
  for (let yy = top - 50; yy < bot; yy += 28) for (let xx = cx - w2; xx < cx + w2; xx += 28) {
    x.fillStyle = (Math.round((xx - cx) / 28) + Math.round(yy / 28)) % 2 ? '#2f5a8a' : '#e8e2d4'; x.fillRect(xx, yy, 27, 27);
    x.fillStyle = (Math.round((xx - cx) / 28) + Math.round(yy / 28)) % 2 ? '#e8e2d4' : '#2f5a8a'; x.beginPath(); x.moveTo(xx + 13.5, yy + 5); x.lineTo(xx + 22, yy + 13.5); x.lineTo(xx + 13.5, yy + 22); x.lineTo(xx + 5, yy + 13.5); x.closePath(); x.fill();
  }
  const sg = x.createLinearGradient(cx - w2, 0, cx + w2, 0); sg.addColorStop(0, K.rgba('#000000', 0.35)); sg.addColorStop(0.5, K.rgba('#000000', 0.05)); sg.addColorStop(1, K.rgba('#000000', 0.3));
  x.fillStyle = sg; x.fillRect(cx - w2, top - 60, 2 * w2, bot - top + 60);
  x.restore();
  // the spout (a brass lion-less pipe with a rosette)
  const sy = NICHE.spoutY - BASE;
  x.fillStyle = '#c8a050'; x.beginPath(); x.arc(cx, sy - 8, 16, 0, K.TAU); x.fill();
  x.fillRect(cx - 5, sy - 8, 10, 26); x.fillStyle = '#8a6a30'; x.beginPath(); x.arc(cx, sy - 8, 7, 0, K.TAU); x.fill();
  // the chain hook for the cup
  x.fillStyle = '#6a5030'; x.beginPath(); x.arc(CUPHOOK[0] - f.x0, CUPHOOK[1] - BASE - 40, 5, 0, K.TAU); x.fill();
}
function lanternShape(x, cx, cy, s, col, rot) {
  x.save(); x.translate(cx, cy); x.rotate(rot);
  x.strokeStyle = '#4a3a24'; x.lineWidth = Math.max(1, s * 0.07); x.beginPath(); x.moveTo(0, -s * 1.1); x.lineTo(0, -s * 0.55); x.stroke();
  x.fillStyle = '#8a6a34'; x.beginPath(); x.moveTo(-s * 0.32, -s * 0.5); x.lineTo(s * 0.32, -s * 0.5); x.lineTo(s * 0.12, -s * 0.72); x.lineTo(-s * 0.12, -s * 0.72); x.closePath(); x.fill();
  x.fillStyle = col; x.beginPath(); x.moveTo(-s * 0.36, -s * 0.48); x.lineTo(s * 0.36, -s * 0.48); x.lineTo(s * 0.44, 0); x.lineTo(s * 0.3, s * 0.42); x.lineTo(-s * 0.3, s * 0.42); x.lineTo(-s * 0.44, 0); x.closePath(); x.fill();
  x.fillStyle = K.rgba('#fff6d8', 0.55); x.beginPath(); x.ellipse(0, -s * 0.02, s * 0.14, s * 0.26, 0, 0, K.TAU); x.fill();
  x.strokeStyle = K.rgba('#3a2a14', 0.6); x.lineWidth = Math.max(1, s * 0.05); x.beginPath(); x.moveTo(-s * 0.44, 0); x.lineTo(s * 0.44, 0); x.moveTo(0, -s * 0.48); x.lineTo(0, s * 0.42); x.stroke();
  x.fillStyle = '#8a6a34'; x.fillRect(-s * 0.3, s * 0.4, s * 0.6, s * 0.1);
  x.restore();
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
const storyT = (t) => (t < 5.6 ? 36.25 + 0.07 * t : t);
const OFFER = [-1058, GY - 0.5 * MH];
// A: olive robe, sand cloak, white turban (the modest lamp seller)
function stateA(t0) {
  const t = storyT(t0);
  const a = { who: 'A', X: 250, Y: GY - 52, sc: 0.97, facing: 1, look: LOOK.A, on: true };
  let lean = 0.02, head = breathe(t0), hands = [REST[0], REST[1].slice()];
  if (t < 11.4) { a.on = false; a.pose = K.standPose({}); return a; }
  if (t < 19.0) {
    // the fountain
    a.Y = GY; a.sc = 1;
    const ws = walkState('A', t); a.X = ws.X;
    if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.05 }) };
    const back = io(t, 13.6, 14.2), fwd = io(t, 17.2, 17.7), fill = io(t, 18.3, 18.6);
    a.X = ws.X - 60 * back + 115 * fwd;
    if (t > 13.6 && t < 14.2) { a.facing = 1; }
    // the open hand: «please, after you»; his head lowered a little
    const offer = pulse(t, 13.95, 14.4, 15.2, 15.7);
    hands[1] = mixP(REST[1], [0.24, -0.55], offer);
    head += 0.1 * io(t, 13.9, 14.3) * (1 - fwd) - 0.02;
    lean = 0.05 * offer + 0.04 * io(t, 13.9, 14.3) * (1 - fwd);
    // he takes the cup from the elder, lowers his head; then fills it at the spout
    const take = io(t, 17.6, 17.95);
    if (t > 17.5) {
      hands[1] = mixP([0.24, -0.58], toLocal(a, -500, GY - 0.6 * MH), take);
      head += 0.08 * pulse(t, 17.95, 18.1, 18.2, 18.35);
      hands[1] = mixP(hands[1], toLocal(a, NICHE.X + 4, NICHE.spoutY + 46), fill);
    }
    a.pose = K.standPose({ lean, hands, headTilt: head, feet: back > 0.01 && back < 0.99 ? [[-0.035 - 0.05 * Math.sin(Math.PI * back), 0, 0], [0.045, 0, 0]] : null });
    return { ...a, cup: t > 17.85 };
  }
  if (t < 30.6) {
    // behind his counter (his legs are hidden by it)
    a.X = 250; a.Y = GY - 52; a.sc = 0.97; a.facing = 1;
    if (t < 22.3) {
      // he lights a little clay lamp on the counter, arranges the lamps
      const light = pulse(t, 19.3, 19.7, 20.3, 20.7), cyc = ((t + 0.4) % 2.4) / 2.4, up = Math.sin(Math.PI * K.clamp(cyc / 0.6));
      hands = [mixP([0.12, -0.52], [0.22, -0.6], up * 0.4), mixP(mixP([0.16, -0.55], [0.28, -0.62], up * 0.6), toLocal(a, 150, STALL.Y - STALL.h - 14), light)];
      head += 0.12 * light - 0.05 * up; lean = 0.05 + 0.06 * light;
      a.pose = K.standPose({ lean, hands, headTilt: head });
      return { ...a, flameLit: t > 19.65 };
    }
    if (t < 25.2) {
      // he takes the lantern down from its hook and hands it to B; B pays him
      const hook = toLocal(a, HOOKS[SOLD] - 40, HOOK_Y + 18), give = toLocal(a, 336, GY - 0.62 * MH), pay = toLocal(a, 340, STALL.Y - STALL.h - 40);
      let hn = mixP([0.16, -0.55], hook, io(t, 22.35, 22.8));
      hn = mixP(hn, give, io(t, 22.95, 23.4));
      hn = mixP(hn, pay, io(t, 23.6, 23.95)); hn = mixP(hn, [0.12, -0.55], io(t, 24.3, 24.7));
      const nod = pulse(t, 24.5, 24.7, 24.85, 25.1);
      a.pose = K.standPose({ lean: 0.04 + 0.06 * io(t, 22.95, 23.4) * (1 - io(t, 23.5, 23.8)), hands: [[0.12, -0.52], hn], headTilt: head - 0.12 * io(t, 22.35, 22.8) * (1 - io(t, 22.9, 23.2)) + 0.1 * nod });
      return { ...a, lantern: t > 22.8 && t < 23.42 ? 'hand' : null, coins: t > 23.98 && t < 24.6 };
    }
    // back to his lamps; then the bundle: he sees it, picks it up, looks for the man, a moment's shyness, he goes
    a.X = 250 + 110 * io(t, 27.2, 27.8);
    const take = io(t, 27.95, 28.35), bundle = t > 28.3;
    const look = t > 28.5;
    a.facing = t < 28.55 ? 1 : turn(t, 28.55, 1, -1, 0.35);
    let hn = mixP([0.14, -0.55], toLocal(a, BUNDLE_C[0], BUNDLE_C[1] - 14), take);
    if (bundle) hn = mixP(toLocal({ ...a, facing: 1 }, BUNDLE_C[0], BUNDLE_C[1] - 14), [0.1, -0.6], io(t, 28.3, 28.7));
    const shy = pulse(t, 29.0, 29.35, 29.75, 30.05);
    const hf = mixP(REST[0], [0.08, -0.65], shy);
    head += -0.04 * (look ? 1 : 0) + 0.14 * shy + 0.12 * (1 - (look ? 1 : 0)) * io(t, 27.6, 27.9);
    a.pose = K.standPose({ lean: 0.03 + 0.06 * take * (1 - io(t, 28.3, 28.6)) + 0.05 * shy, hands: [hf, hn], headTilt: head });
    return { ...a, bundle: bundle ? 1 : 0 };
  }
  if (t < 42.8) {
    a.Y = GY; a.sc = 1;
    if (t < 35.6) {
      // hurrying through the crowd, the bundle held to his chest; he raises his hand to call
      const ws = walkState('A', t); a.X = ws.X; a.facing = -1;
      const p = K.walkPose(ws.walking ? ws.walking.dist : 0, { lean: 0.09, stride: 0.7 });
      p.hands[0] = [0.06, -0.6];
      const call = pulse(t, 33.9, 34.2, 34.9, 35.3);
      p.hands[1] = mixP(p.hands[1], [0.17, -1.0 + 0.02 * Math.sin(t * 14)], call);
      return { ...a, pose: p, bundle: 2 };
    }
    // he holds the bundle out with both hands, his head lowered; then his hand on his chest
    a.X = -975; a.facing = -1;
    const offer = toLocal(a, OFFER[0] + 22, OFFER[1]), out = io(t, 35.7, 36.35) * (1 - io(t, 36.95, 37.4));
    let hf = mixP([0.06, -0.6], [offer[0] - 0.02, offer[1] + 0.01], out), hn = mixP([0.08, -0.58], offer, out);
    hn = mixP(hn, CHEST, io(t, 37.5, 37.95) * (1 - io(t, 41.4, 41.8)));
    // a small modest gesture of the open hand: «it is nothing»
    hf = mixP(hf, [0.2, -0.42], pulse(t, 39.2, 39.6, 40.2, 40.6));
    head += 0.16 * io(t, 35.8, 36.3) + 0.06 * pulse(t, 38.0, 38.3, 38.6, 38.9) + 0.03;
    lean = 0.05 + 0.06 * out;
    a.facing = t < 42.3 ? -1 : turn(t, 42.3, -1, 1, 0.35);
    a.pose = K.standPose({ lean, hands: [hf, hn], headTilt: head });
    return { ...a, bundle: t < 36.95 ? 3 : 0 };
  }
  if (t < 44.6) {
    a.Y = GY; a.sc = 1;
    const ws = walkState('A', t); a.X = ws.X; a.facing = 1;
    if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.05 }) };
  }
  // back at his stall: a new lantern from the counter, lit, hung on the hook; he answers the elder's greeting
  a.X = 250; a.Y = GY - 52; a.sc = 0.97; a.facing = 1;
  const take = io(t, 45.0, 45.35), lightIt = pulse(t, 45.45, 45.7, 45.95, 46.1), hang = io(t, 46.1, 46.6), back = io(t, 46.75, 47.1);
  const lamp = toLocal(a, 150, STALL.Y - STALL.h - 14), hook = toLocal(a, HOOKS[SOLD] - 40, HOOK_Y + 18);
  let hn = mixP([0.14, -0.55], toLocal(a, 230, STALL.Y - STALL.h - 20), take);
  hn = mixP(hn, [lamp[0] + 0.05, lamp[1] - 0.06], lightIt);
  hn = mixP(hn, hook, hang); hn = mixP(hn, [0.12, -0.55], back);
  const greet = io(t, 47.55, 47.95) * (1 - io(t, 48.9, 49.3)), nod = pulse(t, 47.95, 48.15, 48.3, 48.5);
  hn = mixP(hn, CHEST, greet);
  a.pose = K.standPose({ lean: 0.03 + 0.05 * lightIt + 0.05 * nod, hands: [[0.12, -0.52], hn], headTilt: head - 0.1 * hang * (1 - back) + 0.05 * greet + 0.1 * nod });
  return { ...a, lantern: t > 45.3 && t < 46.55 ? 'hand' : null, flameLit: true };
}
// B: maroon robe, brown head cloth, grey beard (the customer who forgets his bundle)
function stateB(t0) {
  const t = storyT(t0);
  const a = { who: 'B', X: 420, Y: GY, sc: 1, facing: -1, look: LOOK.B, on: true };
  let lean = 0.02, head = breathe(t0, 1.3), hands = [REST[0], REST[1].slice()];
  if (t < 19.0 || t >= 46.5) { a.on = false; a.pose = K.standPose({}); return a; }
  if (t < 25.2) {
    const ws = walkState('B', t); a.X = ws.X; a.facing = -1;
    if (ws.walking) { const p = K.walkPose(ws.walking.dist, { lean: 0.05 }); p.hands[1] = [0.1, -0.48]; return { ...a, pose: p, bundle: 1 }; }
    // lays the bundle on the counter; points to the lantern; takes it; pays
    const put = io(t, 21.65, 22.05), point = pulse(t, 22.15, 22.45, 22.8, 23.0);
    const counter = toLocal(a, BUNDLE_C[0], BUNDLE_C[1] - 14), hook = toLocal(a, HOOKS[SOLD], HOOK_Y + 70), give = toLocal(a, 340, GY - 0.62 * MH), pay = toLocal(a, 346, STALL.Y - STALL.h - 40);
    let hn = mixP([0.1, -0.48], counter, put * (1 - io(t, 22.05, 22.3)));
    hn = mixP(hn, hook, point);
    hn = mixP(hn, give, io(t, 23.0, 23.35)); hn = mixP(hn, [0.12, -0.5], io(t, 23.55, 23.9));
    const hf = mixP(REST[0], pay, pulse(t, 23.55, 23.9, 24.1, 24.45));
    const nod = pulse(t, 24.55, 24.75, 24.9, 25.1);
    a.facing = t < 25.0 ? -1 : -1;
    a.pose = K.standPose({ lean: 0.03 + 0.05 * put * (1 - io(t, 22.05, 22.3)) + 0.04 * io(t, 23.0, 23.35) * (1 - io(t, 23.5, 23.8)), hands: [hf, hn], headTilt: head - 0.14 * point + 0.1 * nod + 0.06 * put * (1 - io(t, 22.05, 22.3)) });
    return { ...a, bundle: t < 21.95 ? 1 : 0, lantern: t > 23.4 ? 'hand' : null, coins: t > 23.7 && t < 24.0 };
  }
  if (t < 35.6) {
    const ws = walkState('B', t); a.X = ws.X; a.facing = -1;
    if (ws.walking) { const p = K.walkPose(ws.walking.dist, { lean: 0.05 }); p.hands[1] = [0.12, -0.5]; return { ...a, pose: p, lantern: 'hand' }; }
    // he stops at a stall; he hears, turns round
    a.facing = t < 34.6 ? -1 : turn(t, 34.6, -1, 1, 0.4);
    hands[1] = [0.12, -0.5];
    head += -0.06 * io(t, 34.5, 34.8);
    a.pose = K.standPose({ hands, headTilt: head });
    return { ...a, lantern: 'hand' };
  }
  if (t < 42.0) {
    // he takes the bundle, holds it to his chest, thanks him with his head; the lantern in his other hand
    a.X = -1142; a.facing = 1;
    const offer = toLocal(a, OFFER[0] - 10, OFFER[1] + 4), reach = io(t, 36.45, 36.9), chest = io(t, 37.1, 37.7);
    let hn = mixP(REST[1], offer, reach * (1 - chest)); hn = mixP(hn, [0.06, -0.63], chest);
    const nod = pulse(t, 37.9, 38.1, 38.25, 38.5) + pulse(t, 38.6, 38.8, 38.95, 39.2);
    a.pose = K.standPose({ lean: 0.03 + 0.05 * reach * (1 - chest) + 0.05 * nod, hands: [[-0.02, -0.48], hn], headTilt: head - 0.04 + 0.12 * nod });
    return { ...a, lantern: 'far', bundle: t > 36.95 ? 4 : 0 };
  }
  const ws = walkState('B', t); a.X = ws.X; a.facing = -1;
  const p = ws.walking ? K.walkPose(ws.walking.dist, { lean: 0.05 }) : K.standPose({});
  p.hands[1] = [0.06, -0.62]; p.hands[0] = [-0.02, -0.48];
  return { ...a, pose: p, lantern: 'far', bundle: 4 };
}
// C: the elder (white robe and turban, white beard)
function stateC(t0) {
  const t = storyT(t0);
  const a = { who: 'C', X: -420, Y: GY, sc: 0.98, facing: -1, look: LOOK.C, on: true };
  let lean = 0.06, head = breathe(t0, 2.1) + 0.04, hands = [REST[0], REST[1].slice()];
  if (t < 11.4 || (t >= 21.0 && t < 44.6) || t >= 51.0) { a.on = false; a.pose = K.standPose({}); return a; }
  const ws = walkState('C', t); a.X = ws.X; a.facing = ws.dir;
  if (t < 21.0) {
    if (t > 18.6) a.Y = GY + 26;
    if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.08, stride: 0.55 }) };
    // he nods to A; takes the cup from its hook, fills it at the spout, drinks; gives it to A, his hand on his chest
    const nod0 = pulse(t, 14.3, 14.5, 14.7, 14.95), step = io(t, 14.9, 15.3);
    a.X = ws.X - 32 * step;
    const cupHook = toLocal(a, CUPHOOK[0], CUPHOOK[1] - 20), spout = toLocal(a, NICHE.X + 6, NICHE.spoutY + 46);
    const getCup = io(t, 15.05, 15.4), toSpout = io(t, 15.45, 15.75), drink = pulse(t, 16.45, 16.75, 17.1, 17.35), give = io(t, 17.4, 17.75), chest = io(t, 17.95, 18.25) * (1 - io(t, 18.45, 18.6));
    let hn = mixP(REST[1], cupHook, getCup * (1 - toSpout)); hn = mixP(hn, spout, toSpout);
    hn = mixP(hn, [0.1, -0.88], drink); hn = mixP(hn, toLocal(a, -500, GY - 0.6 * MH), give * (1 - io(t, 17.85, 18.0)));
    if (t > 17.9) hn = mixP([0.2, -0.56], CHEST, chest);
    head += 0.12 * nod0 - 0.32 * drink + 0.1 * chest - 0.06 * toSpout * (1 - drink) * (1 - give);
    a.pose = K.standPose({ lean: lean + 0.06 * toSpout * (1 - drink) * (1 - give) + 0.05 * chest, hands: [hands[0], hn], headTilt: head });
    return { ...a, cup: t > 15.38 && t < 17.85, cupTilt: drink };
  }
  // the evening: he walks past A's stall and greets him with his raised hand
  if (ws.walking) return { ...a, pose: K.walkPose(ws.walking.dist, { lean: 0.08, stride: 0.55 }) };
  a.facing = t < 47.3 ? 1 : turn(t, 47.3, 1, -1, 0.35);
  if (t > 48.4) a.facing = turn(t, 48.4, -1, 1, 0.3);
  const greet = pulse(t, 47.45, 47.8, 48.2, 48.45);
  hands[1] = mixP(REST[1], [0.16, -0.98 + 0.015 * Math.sin(t * 12)], greet);
  a.pose = K.standPose({ lean, hands, headTilt: head - 0.05 * greet });
  return a;
}
function keeper(t, X, ph, lk) {
  const a = { who: 'K', X, Y: INSIDE.Y, sc: INSIDE.sc, facing: ph > 0.5 ? 1 : -1, look: PASS_LOOKS[lk], on: true, keeper: true };
  const cyc = ((t + ph * 3) % 3.4) / 3.4, up = Math.sin(Math.PI * K.clamp(cyc / 0.7));
  a.pose = K.standPose({ lean: 0.02, hands: [mixP([0.08, -0.5], [0.18, -0.78], up * 0.6), mixP([0.12, -0.55], [0.26, -0.86], up)], headTilt: -0.1 * up + breathe(t, ph) });
  return a;
}
function passerState(p, t, row) {
  const sc = row.sc, X = p.x0 + p.dir * p.v * t;
  return { X, Y: row.Y, sc, facing: p.dir, look: PASS_LOOKS[p.look], pose: K.walkPose((p.v * Math.max(0, t)) / (MH * sc), { lean: 0.04 }), passer: true };
}

// ------------------------------------------------------------------ drawing helpers
function S(cam, X, Y, p = 1) { return K.proj(cam, X, Y, p); }
function lightOf(P, a) {
  return { dir: P.dir, rim: P.rim, rimA: P.rimA * (a.passer || a.keeper ? 0.7 : 1), key: '#ffcf90', keyA: 0.2, amb: '#1c1834', ambA: a.passer || a.keeper ? 0.14 : 0.04, tex: 0.12, shadow: '#140a18' };
}
function drawActor(ctx, cam, a, P) {
  const [sx, sy, z] = S(cam, a.X, a.Y), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  if (sx < -s || sx > K.W + s || sy - s > K.H + 50 || sy < -50 || al <= 0.01) return;
  const f = Math.sign(a.facing) || 1;
  K.figure(ctx, sx, sy, s, a.facing, a.pose, a.look, lightOf(P, a), { shadowA: 0.4 * al, alpha: al });
  a.screen = { sx, sy, s, z };
  if (a.who === 'A' || a.who === 'B') LIT.push(a.screen);
  const hs = a.pose._hands; if (!hs) return;
  const hp = (h) => [sx + f * h[0] * s, sy + h[1] * s];
  if (a.cup) { const [hx, hy] = hp(hs[1]); cupShape(ctx, hx + f * 0.01 * s, hy - 0.01 * s, 0.045 * s, a.cupTilt > 0.3 ? -0.9 * f * a.cupTilt : 0); }
  if (a.bundle) {
    const [hx, hy] = a.bundle === 3 ? mixP(hp(hs[0]), hp(hs[1]), 0.5) : hp(a.bundle === 2 ? hs[0] : hs[1]);
    bundleShape(ctx, hx + f * 0.02 * s, hy + 0.01 * s, 0.085 * s);
  }
  if (a.lantern) {
    const [hx, hy] = hp(a.lantern === 'far' ? hs[0] : hs[1]), ls = 0.075 * s, sw = 0.08 * Math.sin(CUR_T * 3.2 + (a.who === 'B' ? 1 : 0));
    lanternShape(ctx, hx, hy + ls * 1.15, ls, LCOL[0], sw);
    if (a.who !== 'A' || CUR_T < 30 || CUR_T > 45.75) GLOWS.push({ x: hx, y: hy + ls * 1.15, r: (a.who === 'A' ? 80 : 120) * z, col: '#ffb860', a: a.who === 'A' ? 0.35 : 0.55 });
  }
  if (a.coins) { const [hx, hy] = hp(a.who === 'B' ? hs[0] : hs[1]); ctx.fillStyle = '#e8c060'; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.ellipse(hx + (k - 1) * 0.012 * s, hy - 0.006 * s, 0.009 * s, 0.005 * s, 0, 0, K.TAU); ctx.fill(); } }
}
let CUR_T = 0;
function cupShape(ctx, x, y, w, rotA) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rotA);
  ctx.fillStyle = '#b8783a'; ctx.beginPath(); ctx.moveTo(-w * 0.5, -w * 0.5); ctx.lineTo(w * 0.5, -w * 0.5); ctx.lineTo(w * 0.34, w * 0.45); ctx.lineTo(-w * 0.34, w * 0.45); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e0a860'; ctx.beginPath(); ctx.ellipse(0, -w * 0.5, w * 0.5, w * 0.13, 0, 0, K.TAU); ctx.fill();
  ctx.restore();
}
// the forgotten bundle: an indigo cloth tied with a knot
function bundleShape(ctx, x, y, w) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = '#34447a'; ctx.beginPath(); ctx.roundRect(-w * 0.55, -w * 0.5, w * 1.1, w * 0.78, w * 0.22); ctx.fill();
  ctx.fillStyle = K.rgba('#e8dcc0', 0.75); for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.arc(-w * 0.33 + k * w * 0.22, -w * 0.12 + (k % 2) * w * 0.14, w * 0.045, 0, K.TAU); ctx.fill(); }
  ctx.fillStyle = '#2a3666'; ctx.beginPath(); ctx.moveTo(-w * 0.12, -w * 0.5); ctx.quadraticCurveTo(-w * 0.32, -w * 0.82, -w * 0.06, -w * 0.72); ctx.lineTo(0, -w * 0.52); ctx.lineTo(w * 0.06, -w * 0.72); ctx.quadraticCurveTo(w * 0.32, -w * 0.82, w * 0.12, -w * 0.5); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.rgba('#000000', 0.2); ctx.fillRect(-w * 0.55, w * 0.12, w * 1.1, w * 0.16);
  ctx.restore();
}
function sky(ctx, t, P, cam) {
  const hz = cam.hz;
  const g = ctx.createLinearGradient(0, Math.min(0, hz - 1500), 0, hz);
  g.addColorStop(0, P.top); g.addColorStop(0.5, P.mid); g.addColorStop(0.86, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, K.W, Math.max(0, hz + 2));
  ctx.fillStyle = P.hor; ctx.fillRect(0, hz, K.W, K.H - hz);
  K.stars(ctx, t, { n: 220, y0: 0, y1: hz - 60, a: P.star, seed: 53, ox: 0 });
  const my = Math.min(260, hz - 900);
  if (my > -60) K.moon(ctx, 880, my, 34, P.moon, { phase: 0.22, side: -1, darkCol: K.mix(P.top, P.mid, 0.4) });
  const w = 2400, h = 820, y = hz - 260 - h, off = -(((t * 7 + cam.x * 0.04) % w) + w) % w;
  ctx.save(); ctx.globalAlpha = 0.6;
  for (let x = off; x < K.W; x += w) ctx.drawImage(CLOUD, x, y, w + 1, h);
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
    if (m.type === 'palm') { palm(ctx, sx, base, h, 0.5 * Math.sin(t * 0.7 + m.i), K.shade(P.mid1, m.k), col); continue; }
    ctx.fillRect(sx, base - h, w, h + 4);
    if (m.type === 'minaret') {
      const cxm = sx + w / 2, b0 = base - h, mh = 300 * zp, w0 = 40 * zp, w1 = 30 * zp;
      ctx.beginPath(); ctx.moveTo(cxm - w0 / 2, b0); ctx.lineTo(cxm - w1 / 2, b0 - mh); ctx.lineTo(cxm + w1 / 2, b0 - mh); ctx.lineTo(cxm + w0 / 2, b0); ctx.closePath(); ctx.fill();
      ctx.fillRect(cxm - w1 / 2 - 12 * zp, b0 - mh - 8 * zp, w1 + 24 * zp, 9 * zp);
      ctx.fillRect(cxm - w1 * 0.38, b0 - mh - 70 * zp, w1 * 0.76, 62 * zp);
      ctx.beginPath(); ctx.moveTo(cxm - w1 * 0.45, b0 - mh - 70 * zp); ctx.quadraticCurveTo(cxm - w1 * 0.4, b0 - mh - 100 * zp, cxm, b0 - mh - 112 * zp); ctx.quadraticCurveTo(cxm + w1 * 0.4, b0 - mh - 100 * zp, cxm + w1 * 0.45, b0 - mh - 70 * zp); ctx.closePath(); ctx.fill();
      ctx.fillStyle = K.mix(K.shade(col, -0.35), '#ffc070', P.win);
      ctx.beginPath(); ctx.roundRect(cxm - 4 * zp, b0 - mh - 58 * zp, 8 * zp, 22 * zp, [4 * zp, 4 * zp, 0, 0]); ctx.fill();
      K.glow(ctx, cxm, b0 - mh - 48 * zp, 40 * zp, '#ffb860', 0.4 * P.win);
      ctx.fillStyle = col;
    }
    if (m.type === 'dome') { ctx.beginPath(); ctx.ellipse(sx + w / 2, base - h, w * 0.32, w * 0.3, 0, Math.PI, 0); ctx.fill(); }
    for (let u = 4 * zp; u < w - 8 * zp; u += 18 * zp) { ctx.beginPath(); ctx.moveTo(sx + u, base - h); ctx.lineTo(sx + u + 6 * zp, base - h - 12 * zp); ctx.lineTo(sx + u + 12 * zp, base - h); ctx.fill(); }
    const nw = Math.max(1, Math.floor(w / (60 * zp)));
    for (let k = 0; k < nw; k++) {
      const wx = sx + (k + 0.5) * (w / nw), wy = base - h * 0.62, lit = K.rnd(m.i * 7 + k, 91) < 0.55;
      ctx.fillStyle = K.mix(K.shade(col, -0.25), '#ffc070', lit ? P.win : 0); ctx.fillRect(wx - 4 * zp, wy - 8 * zp, 8 * zp, 14 * zp);
      if (lit) K.glow(ctx, wx, wy, 22 * zp, '#ffb860', 0.35 * P.win);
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
  // cobbles
  for (let i = Math.floor(Xa / 30); i < Xb / 30; i++) {
    const X = i * 30 + K.rr(i, 55, 0, 26), Y = BASE + 20 + Math.pow(K.rnd(i, 56), 1.2) * 560;
    const [px, py] = S(cam, X, Y), r = (5 + 7 * K.rnd(i, 57)) * z;
    if (py > K.H + 10) continue;
    x.fillStyle = K.rgba(K.rnd(i, 58) < 0.55 ? '#6a4a30' : '#f4e2c4', 0.22 + 0.16 * K.rnd(i, 59));
    x.beginPath(); x.ellipse(px, py, r * 1.6, r * 0.65, 0, 0, K.TAU); x.fill();
  }
  const ao = x.createLinearGradient(0, yb - 4, 0, yb + 34 * z); ao.addColorStop(0, K.rgba('#2a1608', 0.4)); ao.addColorStop(1, K.rgba('#2a1608', 0));
  x.fillStyle = ao; x.fillRect(0, yb - 4, K.W, 38 * z + 4);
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
    // goods out in front of the shop
    if (f.goods === 'spice') for (let j = 0; j < 4; j++) {
      const [jx, jy] = S(cam, f.x0 + 90 + j * 110, BASE + 26), r = 40 * z;
      x.fillStyle = '#9a7040'; x.beginPath(); x.ellipse(jx, jy - r * 0.4, r, r * 0.42, 0, 0, Math.PI); x.lineTo(jx - r, jy - r * 0.4); x.fill();
      x.fillStyle = ['#c0442e', '#e0a830', '#7a5a2a', '#b86a2a'][j]; x.beginPath(); x.moveTo(jx - r * 0.95, jy - r * 0.42); x.quadraticCurveTo(jx, jy - r * 1.5, jx + r * 0.95, jy - r * 0.42); x.closePath(); x.fill();
    } else if (f.goods === 'copper') for (let j = 0; j < 5; j++) {
      const [jx, jy] = S(cam, f.x0 + 70 + j * 100, top + 70 + (j % 2) * 20), r = 22 * z;
      x.strokeStyle = '#4a3a24'; x.lineWidth = 2 * z; x.beginPath(); x.moveTo(jx, S(cam, 0, top + 30)[1]); x.lineTo(jx, jy - r); x.stroke();
      x.fillStyle = ['#c87a48', '#b8643a'][j % 2]; x.beginPath(); x.ellipse(jx, jy, r * 1.2, r, 0, 0, K.TAU); x.fill();
    }
  }
}
// garlands of lanterns (live: they sway)
function garlands(x, cam, t) {
  const z = cam.z;
  for (const L of LANT) {
    if (L.rope) {
      const [xa, xb, y0, sag] = L.rope, [sa] = S(cam, xa, y0), [sb] = S(cam, xb, y0);
      if (sb < -50 || sa > K.W + 50) continue;
      x.strokeStyle = K.rgba('#2a1e14', 0.8); x.lineWidth = Math.max(1, 2 * z); x.beginPath();
      for (let k = 0; k <= 16; k++) { const u = k / 16, [px, py] = S(cam, K.lerp(xa, xb, u), y0 + sag * 4 * u * (1 - u)); k ? x.lineTo(px, py) : x.moveTo(px, py); }
      x.stroke();
      continue;
    }
    const [lx, ly] = S(cam, L.X, L.Y); if (lx < -40 || lx > K.W + 40) continue;
    const s = 30 * z * L.s;
    lanternShape(x, lx, ly + s * 1.1, s, L.col, 0.08 * Math.sin(t * 1.3 + L.ph));
  }
  // the lanterns at the front of A's lamp shop (one sold at 22.8, a new one hung at 46.6)
  for (let i = 0; i < HOOKS.length; i++) {
    if (i === SOLD && t >= 22.8 && t < 46.55) continue;
    const [hx, hy] = S(cam, HOOKS[i] - 40, HOOK_Y), s = 40 * z;
    if (hx < -60 || hx > K.W + 60) continue;
    x.strokeStyle = '#3a2a1a'; x.lineWidth = Math.max(1, 2 * z); x.beginPath(); x.moveTo(hx, S(cam, 0, HOOK_Y - 20)[1]); x.lineTo(hx, hy); x.stroke();
    lanternShape(x, hx, hy + s * 1.1, s, LCOL[(i + 2) % LCOL.length], 0.06 * Math.sin(t * 1.1 + i * 1.7));
  }
}
// A's counter, with clay lamps, a brass lamp and the little lamp he lights; the bundle when it lies there
function stall(x, cam, t, A) {
  const [x0, yT, z] = S(cam, STALL.x0, STALL.Y - STALL.h), [x1, yB] = S(cam, STALL.x1, STALL.Y);
  if (x1 < -80 || x0 > K.W + 80) return;
  for (let j = 0; j < 4; j++) {
    const [lx, ly] = S(cam, STALL.x0 + 60 + j * 52, STALL.Y - STALL.h - 2);
    if (j === 2) continue;
    x.fillStyle = ['#a8603a', '#b8703e', '#c8a050', '#9a5a36'][j]; x.beginPath(); x.ellipse(lx, ly - 8 * z, 20 * z, 9 * z, 0, 0, K.TAU); x.fill();
    x.beginPath(); x.moveTo(lx + 16 * z, ly - 10 * z); x.lineTo(lx + 30 * z, ly - 16 * z); x.lineTo(lx + 28 * z, ly - 8 * z); x.closePath(); x.fill();
  }
  // the little lamp he lights (its flame is drawn in the light pass)
  { const [lx, ly] = S(cam, 150, STALL.Y - STALL.h - 2); x.fillStyle = '#b06a3e'; x.beginPath(); x.ellipse(lx, ly - 8 * z, 22 * z, 10 * z, 0, 0, K.TAU); x.fill(); x.beginPath(); x.moveTo(lx + 18 * z, ly - 10 * z); x.lineTo(lx + 32 * z, ly - 17 * z); x.lineTo(lx + 30 * z, ly - 8 * z); x.closePath(); x.fill(); }
  // the new lantern waiting on the counter (taken at 45.3)
  if (t < 45.3) { const [lx, ly] = S(cam, 230, STALL.Y - STALL.h - 4); lanternShape(x, lx, ly - 22 * z, 36 * z, LCOL[0], 0); }
  // the bundle on the counter
  if (t >= 21.95 && t < 28.3) { const [bx, by] = S(cam, BUNDLE_C[0], BUNDLE_C[1]); bundleShape(x, bx, by - 6 * z, 34 * z); }
  x.fillStyle = '#6e4a2e'; x.fillRect(x0, yT, x1 - x0, yB - yT);
  x.fillStyle = '#8a5e3a'; x.fillRect(x0 - 6 * z, yT - 6 * z, x1 - x0 + 12 * z, 12 * z);
  x.strokeStyle = K.rgba('#3a2414', 0.4); x.lineWidth = 2 * z;
  for (let k = 1; k < 6; k++) { const u = x0 + ((x1 - x0) * k) / 6; x.beginPath(); x.moveTo(u, yT + 8 * z); x.lineTo(u, yB); x.stroke(); }
  // a woven cloth hanging over the front of the counter
  x.fillStyle = '#8a2e2a'; x.fillRect(x0 + (x1 - x0) * 0.1, yT + 10 * z, (x1 - x0) * 0.8, (yB - yT) * 0.55);
  x.fillStyle = K.rgba('#e8c880', 0.7); for (let k = 0; k < 14; k++) x.fillRect(x0 + (x1 - x0) * (0.12 + k * 0.055), yT + (yB - yT) * 0.42, 6 * z, 6 * z);
  const g = x.createLinearGradient(0, yT, 0, yB); g.addColorStop(0, K.rgba('#000000', 0)); g.addColorStop(1, K.rgba('#000000', 0.3));
  x.fillStyle = g; x.fillRect(x0, yT, x1 - x0, yB - yT);
}
// the fountain basin and the running water; the cup on its hook
function fountain(x, cam, t, C) {
  const [bx0, by, z] = S(cam, BASIN.x0, BASIN.Y), [bx1] = S(cam, BASIN.x1, BASIN.Y), [, bt] = S(cam, 0, BASIN.Y - BASIN.h);
  if (bx1 < -80 || bx0 > K.W + 80) return;
  // the water from the spout
  const [sx, sy] = S(cam, NICHE.X, NICHE.spoutY + 16), [, wy] = S(cam, 0, BASIN.Y - BASIN.h + 8);
  x.strokeStyle = K.rgba('#cfe6f2', 0.75); x.lineWidth = Math.max(1.5, 5 * z); x.beginPath(); x.moveTo(sx, sy); x.lineTo(sx + 2 * z, wy); x.stroke();
  x.strokeStyle = K.rgba('#ffffff', 0.6); x.lineWidth = Math.max(1, 1.6 * z);
  for (let k = 0; k < 4; k++) { const u = ((t * 2.2 + k / 4) % 1); x.beginPath(); x.moveTo(sx, K.lerp(sy, wy, u)); x.lineTo(sx, K.lerp(sy, wy, Math.min(1, u + 0.08))); x.stroke(); }
  x.fillStyle = '#a89070'; x.beginPath(); x.roundRect(bx0, bt, bx1 - bx0, by - bt, 6 * z); x.fill();
  x.fillStyle = '#c4ae8c'; x.fillRect(bx0 - 6 * z, bt - 6 * z, bx1 - bx0 + 12 * z, 12 * z);
  x.fillStyle = '#5a7a8a'; x.fillRect(bx0 + 8 * z, bt - 4 * z, bx1 - bx0 - 16 * z, 5 * z);
  for (let k = 0; k < 3; k++) { const u = ((t * 0.9 + k / 3) % 1); x.strokeStyle = K.rgba('#e0f0f8', 0.5 * (1 - u)); x.lineWidth = 1.5 * z; x.beginPath(); x.ellipse(sx, bt - 2 * z, 10 * z + 50 * z * u, 2.5 * z + 2 * z * u, 0, 0, K.TAU); x.stroke(); }
  x.strokeStyle = K.rgba('#5a4430', 0.45); x.lineWidth = 2 * z;
  for (let k = 1; k < 4; k++) { const u = bx0 + ((bx1 - bx0) * k) / 4; x.beginPath(); x.moveTo(u, bt + 8 * z); x.lineTo(u, by); x.stroke(); }
  // the cup hanging on its chain when nobody holds it
  const held = (t > 15.38 && t < 19.0);
  const [hx, hy] = S(cam, CUPHOOK[0], CUPHOOK[1] - 40);
  x.strokeStyle = '#6a5030'; x.lineWidth = Math.max(1, 1.6 * z);
  if (!held) { x.beginPath(); x.moveTo(hx, hy); x.lineTo(hx, hy + 34 * z); x.stroke(); cupShape(x, hx, hy + 44 * z, 16 * z, 0); }
  else { x.beginPath(); x.moveTo(hx, hy); x.quadraticCurveTo(hx - 10 * z, hy + 50 * z, hx - 6 * z, hy + 70 * z); x.stroke(); }
}
function foreground(x, cam, t, P) {
  if (!cam.fg) return;
  // people very close to the lens pass across (soft)
  soft(x, 0.33, (c) => {
    for (const p of FRONTS) {
      const a = passerState(p, t, FRONT), [sx, sy, z] = S(cam, a.X, a.Y, 1.3);
      if (sx < -400 || sx > K.W + 400) continue;
      a.passer = true;
      K.figure(c, sx, sy, MH * 1.9 * z, a.facing, a.pose, a.look, { dir: -1, rim: '#ffb870', rimA: 0.45, key: '#ffcf90', keyA: 0.16, amb: '#140e24', ambA: 0.22, tex: 0.1 }, { shadowA: 0 });
    }
  });
}

// ------------------------------------------------------------------ rendering one shot
function gradeLayer(col) {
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
  const P = tod(t); CUR_T = t; GLOWS.length = 0; LIT.length = 0;
  sky(ctx, t, P, cam);
  const q = cam.dof ? 0.22 : 0;
  if (q) soft(ctx, q, (c) => { far(c, cam, P); midTown(c, cam, t, P); });
  else { far(ctx, cam, P); midTown(ctx, cam, t, P); }
  const x = TLX;
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, K.W, K.H);
  const street = (c) => { ground(c, cam, t, P); facades(c, cam); shopProps(c, cam, t, P); garlands(c, cam, t); };
  if (q) soft(x, q, street); else street(x);
  const A = stateA(t), B = stateB(t), C = stateC(t);
  const items = [{ prop: (c, cm) => stall(c, cm, t, A), Y: STALL.Y }, { prop: (c, cm) => fountain(c, cm, t, C), Y: BASIN.Y }];
  if (PASS_ON(t)) for (const p of PASSERS) items.push(passerState(p, t, BACK));
  if (t >= 5.6) for (const [X, ph, lk] of [[-2000, 0.2, 1], [-1210, 0.7, 4], [1250, 0.4, 0]]) items.push(keeper(t, X, ph, lk));
  for (const a of [A, B, C]) if (a.on) items.push(a);
  items.sort((p, q2) => p.Y - q2.Y);
  for (const a of items) {
    if (a.prop) { if (q) soft(x, 0.5, (c) => a.prop(c, cam)); else a.prop(x, cam); continue; }
    if (q && !(a.who === 'A' || (a.who === 'B' && t < 27))) { soft(x, 0.5, (c) => drawActor(c, cam, a, P)); continue; }
    drawActor(x, cam, a, P);
  }
  foreground(x, cam, t, P);
  K.motes(x, t, { n: 30, y0: 300, y1: 1800, col: '#ffd8a0', a: 0.18, r: [1.2, 3.0], rise: 10, seed: 31, sway: 50 });
  gradeLayer(P.grade);
  ctx.drawImage(TL, 0, 0);
  lights(ctx, cam, t, P, A);
}
function lights(ctx, cam, t, P, A) {
  const z = cam.z;
  for (const w of WINS) {
    if (!w.lit) continue;
    const [wx, wy] = S(cam, w.X, w.Y); if (wx < -100 || wx > K.W + 100) continue;
    const fl = 0.85 + 0.15 * Math.sin(t * (2 + 3 * w.k) + w.k * 9), on = P.win;
    const rw = w.w * z * 0.8, rh = w.h * z * 0.8;
    ctx.save(); ctx.globalAlpha = 0.75 * on * fl; ctx.fillStyle = '#ffc878'; ctx.fillRect(wx - rw / 2, wy - rh / 2, rw, rh); ctx.restore();
    K.glow(ctx, wx, wy, 90 * z, '#ffb25a', 0.4 * on * fl);
  }
  // the warm insides of the shops
  for (const f of SHOPS) {
    const [ox, oy] = S(cam, f.x0 + (f.open[0] + f.open[1]) / 2, BASE - f.openH * 0.5); if (ox < -400 || ox > K.W + 400) continue;
    K.glow(ctx, ox, oy, (f.goods === 'lamps' ? 420 : 300) * z, '#ffb05a', f.goods === 'lamps' ? 0.42 : 0.26, 'lighter', 0.7);
  }
  // the lanterns
  for (const L of LANT) {
    if (L.rope) continue;
    const s = 30 * z * L.s, [lx, ly] = S(cam, L.X, L.Y); if (lx < -100 || lx > K.W + 100) continue;
    const fl = 0.85 + 0.15 * Math.sin(t * 5 + L.ph * 3) * Math.sin(t * 3.1 + L.ph);
    K.glow(ctx, lx, ly + s * 1.1, 90 * z * L.s, L.col, 0.5 * fl);
  }
  for (let i = 0; i < HOOKS.length; i++) {
    if (i === SOLD && t >= 22.8 && t < 46.55) continue;
    const [hx, hy] = S(cam, HOOKS[i] - 40, HOOK_Y); if (hx < -100 || hx > K.W + 100) continue;
    const fl = 0.85 + 0.15 * Math.sin(t * 4.3 + i * 2);
    K.glow(ctx, hx, hy + 44 * z, 130 * z, LCOL[(i + 2) % LCOL.length], 0.55 * fl);
  }
  // the little lamp's flame, lit at 19.65
  if (t > 19.65 || t < 5.6) {
    // (hidden behind a man who walks in front of the counter: only a little of its light spills round him)
    const hid = [stateB(t), stateC(t)].some((o) => o.on && o.Y > STALL.Y && Math.abs(o.X - 181) < 0.16 * MH);
    const [lx, ly] = S(cam, 150 + 31, STALL.Y - STALL.h - 20), fl = 0.9 + 0.1 * Math.sin(t * 13) * Math.sin(t * 7.3), grow = t < 5.6 ? 1 : K.clamp((t - 19.65) / 0.3);
    if (!hid) { ctx.fillStyle = '#ffe2a0'; ctx.beginPath(); ctx.ellipse(lx, ly - 6 * z * grow, 4 * z * grow, 10 * z * fl * grow, 0, 0, K.TAU); ctx.fill(); }
    K.glow(ctx, lx, ly - 8 * z, 90 * z, '#ffd080', (hid ? 0.2 : 0.8) * fl * grow);
  }
  // the fountain's niche lamp
  { const [nx, ny] = S(cam, NICHE.X, BASE - 330); if (nx > -200 && nx < K.W + 200) K.glow(ctx, nx, ny, 200 * z, '#ffc070', 0.25); }
  for (const g of GLOWS) K.glow(ctx, g.x, g.y, g.r, g.col, g.a * (0.9 + 0.1 * Math.sin(t * 6)));
  for (const a of LIT) K.glow(ctx, a.sx, a.sy - a.s * 0.55, a.s * 0.62, '#ffc884', 0.2, 'lighter', 1.5);
  // out-of-focus lanterns close to the lens (top of the frame) in the medium and close shots
  if (z > 1.1) for (let i = 0; i < 7; i++) {
    const X = -3000 + i * 900 + 200 * K.rnd(i, 401), p = 1.35, zp = 1 + (z - 1) * p, sx = cam.cx + (X - cam.x * p) * zp * 0.7;
    if (sx < -200 || sx > K.W + 200) continue;
    const sy = 120 + 120 * K.rnd(i, 402) + 10 * Math.sin(t * 0.9 + i);
    K.glow(ctx, sx, sy, 110 + 40 * K.rnd(i, 403), LCOL[i % LCOL.length], 0.22, 'lighter', 1);
  }
}
function draw(ctx, t) {
  const i = shotAt(t), sh = SHOTS[i];
  renderShot(ctx, t, camOf(i, t));
  if (sh.fade && i > 0 && t < sh.a + sh.fade) {
    if (FZ_KEY !== i - 1) {
      const tf = sh.a - 1 / 60, c = camOf(i - 1, tf);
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
  return [x + (Math.sign(a.facing) || 1) * 0.02 * s, y - s - 26];
}
function labelAt(key, t) {
  const cam = camAt(t);
  if (key === 'nar') return [540, 560];
  if (key === 'haya' || key === 'good' || key === 'all') { const A = stateA(t); if (!A.on) return [540, 700]; const p = headPoint(A, cam); return [p[0], K.clamp(p[1] - 10, 330, 1500)]; }
  return null;
}

export default {
  style: 'story_nightmarket', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 250, bottom: 880 }, hookBias: 0.1,
  endRegion: { top: 240, bottom: 1180 }, endBias: 0.25,
  scrim: 0.38, scrimCol: '8,8,24', vignette: 0.55, grain: 0.045,
};
