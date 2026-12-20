// h65053 «أيحب أحدكم إذا رجع إلى أهله أن يجد فيه ثلاث خلفات عظام سمان؟ ... فثلاث آيات يقرأ بهن أحدكم في صلاته خير له من
// ثلاث خلفات عظام سمان» : STORY EPISODE (a short film). The Prophet ﷺ asks his companions a question with a picture in it,
// and HadeethEnc explains it: finding in one's house three great, fat she-camels, pregnant («ثلاث نوق حوامل عظام سمان»),
// is less than the reward of three verses recited in the prayer. The film stages the question, then the answer:
//   1 (cover) late afternoon: a man comes home (ochre robe, brown cloak, white turban, staff and bundle); in the open gate
//     of his courtyard he stops: three great, fat, pregnant she-camels stand and rest in his courtyard;
//   2 beauty shots of the three camels (the round bellies, the chewing heads); he steps in, slowly, amazed;
//   3 «أيحب أحدكم إذا رجع إلى أهله»: he looks to his house door (his family stays inside, never shown), then back;
//   4 «أن يجد فيه ثلاث خلفات عظام سمان؟»: he walks among them and lays his hand on each one, one, two, three;
//   5 «قلنا: نعم» (the companions' answer, a narration caption): he stands among them, arms open, delighted;
//   6 time-lapse: the sun goes down, the camels couch one after the other, he goes in to his family, the window lights up;
//   7 «فثلاث آيات يقرأ بهن أحدكم في صلاته»: at night, inside, he stands in prayer on his mat by the lamp, his back to the
//     window where the three camels sleep in the moonlit courtyard. No recitation is heard and no Quranic text is shown:
//     the verses are only the hadith's own words in the caption; nothing stands for them but the man praying;
//   8 «خير له من ثلاث خلفات عظام سمان»: he bows and goes down in prostration; the camels outside stay small in the dark
//     window; the warm lamp light is on him;
//   9 the house at night, the lit window, the sleeping camels, the stars; then the hadith pages.
// Never the Prophet ﷺ or the companions (their answer is only the verbatim caption), nothing for Allah, nothing of the
// unseen; faceless adult man only; no woman, no child. No text here: every string comes from render_data.
const MH = 360, GY = 300, BASE = 236, PS = 2, CH = 400;
const DOORLANE = { Y: BASE + 12, sc: 0.93 };
const YM = GY + 150, SCM = 1.08;                 // the man's lane in the courtyard: in front of the camels
const STEP = 0.31;
let K, D, TL, TLX, MSK, MSKX, FZ, FZX, LO, LOX, FZ_KEY = -1, CUR_T = 0, ROOM = null;
const WALKS = {}, SPR = [], WINS = [];
let MID = [], FARP = [], CLOUD = [];
const F = {};                                    // offscreen canvases for the camel rig
const CAMEL_COL = '#b88a5c';

// ------------------------------------------------------------------ the man and the three camels
const LOOK = {
  M: { skin: '#c99a74', beard: '#2a1d15', robe: '#c58a3a', robe2: '#5e3f2a', cloak: true, wrap: '#f6efe2', wrapStyle: 'turban', trousers: '#4a3828', bundle: '#7a6248' },
};
LOOK.M2 = { ...LOOK.M, robe2: null, cloak: false, bundle: null, staff: null };      // at home, without the travel things
// world X, lane Y, scale, facing, colour; pose: 'stand' or 'couch'; kneel: when it couches at dusk
const CAMELS = [
  { i: 0, X: -205, Y: GY + 40, sc: 1.0, facing: -1, col: '#c49564', pose: 'stand', kneel: 26.0 },
  { i: 1, X: 335, Y: GY + 60, sc: 0.92, facing: -1, col: '#a97c52', pose: 'couch', kneel: 0 },
  { i: 2, X: 255, Y: GY - 40, sc: 0.82, facing: 1, col: '#d2ab7c', pose: 'stand', kneel: 27.2 },
];
const TOUCH = [{ c: 0, a: 17.45, b: 18.15 }, { c: 2, a: 20.4, b: 21.0 }, { c: 1, a: 21.75, b: 22.35 }];

// ------------------------------------------------------------------ the courtyard (world X; walls stand on BASE)
const FACS = [
  { x0: -1220, w: 760, h: 262, col: '#c9a57e', par: 'round', seed: 31, kind: 'wall' },
  { x0: -460, w: 920, h: 268, col: '#cfa985', par: 'round', seed: 32, kind: 'wall', door: { x: 385, w: 150, h: 236, k: 'anim', col: '#7a5236' } },
  { x0: 460, w: 600, h: 520, col: '#d8bc96', par: 'crenel', seed: 33, plant: false, wins: [[470, -330, 'lattice', 150, 120], [84, -360, 'arch', 0, 0, '#6e4a2c']], door: { x: 220, w: 124, h: 236, k: 'anim', col: '#6e4a2c' } },
  { x0: 1060, w: 760, h: 262, col: '#c7a27a', par: 'round', seed: 34, kind: 'wall' },
];
const GW = FACS[1], HSE = FACS[2];
const GATE = { x: GW.x0 + GW.door.x, w: GW.door.w, h: GW.door.h, col: GW.door.col };
const HDOOR = { x: HSE.x0 + HSE.door.x, w: HSE.door.w, h: HSE.door.h, col: HSE.door.col };
const GATE_X = GATE.x + GATE.w / 2, HD_X = HDOOR.x + HDOOR.w / 2;     // 0, 742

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
const SEG = [
  [0, 25.2, [[0, TOD.after], [25.2, TOD.after2]]],
  [25.2, 31.0, [[25.2, TOD.after2], [26.6, TOD.sunset], [28.4, TOD.dusk], [30.2, TOD.night], [31.0, TOD.night]]],
];
function tod(t) {
  for (const [a, b, kf] of SEG) if (t < b) return K.palAt(t, kf);
  return TOD.night;
}
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
function gateAt(t) { return 1 - 0.7 * io(t, 29.0, 30.4); }
function houseDoorAt(t) { return t < 25 ? 0.25 : t < 31 ? Math.max(0.25, io(t, 28.0, 28.5)) * (1 - 0.8 * io(t, 29.5, 30.0)) : 0.05; }

// ------------------------------------------------------------------ shots
const look = (X, Y, z, sy, sx = 540, extra = {}) => ({ x: X, y: Y, z, hy: sy, cx: sx, ...extra });
const kk = (t, kf) => K.keys(t, kf, K.ease.inOutSine);
const SHOTS = [
  // 1 (cover): the gate, the man in it, the three camels in the courtyard
  { a: 0, b: 5.6, cam: (t) => look(K.lerp(-10, -26, K.prog(t, 0, 5.6)), GY - 0.42 * MH, kk(t, [[0, 1.3], [5.6, 1.38]]), 1430) },
  // 2a: close travelling along the front camel (the round belly, the chewing head)
  { a: 5.6, b: 8.6, fade: 0.6, cam: (t) => look(kk(t, [[5.6, -210], [8.6, -390]]), GY - 0.25 * MH, kk(t, [[5.6, 2.7], [8.6, 2.55]]), 1180, 540, { dof: 5, focus: 'c0' }) },
  // 2b: he steps in through the gate and walks slowly towards them
  { a: 8.6, b: 12.8, cam: (t) => look(kk(t, [[8.6, 0], [12.8, -150]]), YM - 0.55 * MH, kk(t, [[8.6, 1.38], [12.8, 1.52]]), 1260) },
  // 3: he looks to his house door (his family), then back at the camels
  { a: 12.8, b: 17.2, cam: (t) => look(kk(t, [[12.8, 240], [17.2, 200]]), GY - 0.3 * MH, kk(t, [[12.8, 0.9], [17.2, 0.97]]), 1400) },
  // 4: one, two, three: his hand on each of them (travelling)
  { a: 17.2, b: 22.6, cam: (t) => look(kk(t, [[17.2, -150], [18.3, -130], [20.3, 140], [22.6, 230]]), YM - 0.55 * MH, kk(t, [[17.2, 1.5], [22.6, 1.6]]), 1250) },
  // 5: among them, delighted (wide)
  { a: 22.6, b: 25.2, cam: (t) => look(kk(t, [[22.6, 250], [25.2, 230]]), YM - 0.55 * MH, kk(t, [[22.6, 1.5], [25.2, 1.32]]), 1250) },
  // 6: time-lapse: the sun goes down, the camels couch, he goes in to his family
  { a: 25.2, b: 31.0, fade: 0.5, cam: (t) => look(kk(t, [[25.2, 300], [31.0, 420]]), GY - 0.25 * MH, kk(t, [[25.2, 0.98], [31.0, 0.92]]), 1430) },
  // 7-8: inside, the prayer by the lamp (screen-space room)
  { a: 31.0, b: 43.6, fade: 0.8, room: true, cam: (t) => ({ z: kk(t, [[31.0, 1.0], [34.4, 1.1], [37.2, 1.18], [38.0, 0.98], [43.6, 1.04]]), x: kk(t, [[31.0, 0], [37.2, -40], [38.0, 0], [43.6, -10]]), y: kk(t, [[31.0, 0], [37.2, 60], [38.0, 0], [43.6, 30]]) }) },
  // 9: the house at night, the lit window, the camels asleep; crane up to the stars
  { a: 43.6, b: 1e9, fade: 1.0, cam: (t) => look(kk(t, [[43.6, 300], [61.0, 260]]), kk(t, [[43.6, GY - 0.4 * MH], [61.0, GY - 0.7 * MH]]), kk(t, [[43.6, 1.08], [61.0, 0.86]]), kk(t, [[43.6, 1450], [61.0, 1570]])) },
];
function shotAt(t) { for (let i = SHOTS.length - 1; i >= 0; i--) if (t >= SHOTS[i].a) return i; return 0; }
function camAt(t) { const sh = SHOTS[shotAt(t)], c = sh.cam(t); if (sh.room) { c.room = true; return c; } c.hz = c.hy + (-40 - c.y) * c.z; return c; }

// ------------------------------------------------------------------ setup
function setup(k, d) {
  K = k; D = d;
  for (const e of D.sfx || []) {
    if (e.type !== 'steps' || !e.who || e.who === 'sfx') continue;
    (WALKS[e.who] = WALKS[e.who] || []).push({ a: e.start, b: e.end, x0: e.x0, dir: e.dir, V: (STEP * MH) / e.period, at: e.at ?? e.start });
  }
  for (const w of Object.values(WALKS)) w.sort((p, q) => p.at - q.at);
  [TL, TLX] = K.mk(K.W, K.H); [MSK, MSKX] = K.mk(K.W, K.H); [FZ, FZX] = K.mk(K.W, K.H); [LO, LOX] = K.mk(K.W / 2, K.H / 2);
  [F.a, F.ax] = K.mk(1700, 1500); [F.b, F.bx] = K.mk(1700, 1500);
  for (const f of FACS) SPR.push(paintFacade(f));
  for (const w of WINS) { w.lit = w.X > HSE.x0 && w.X < HSE.x0 + HSE.w; w.k = 0.1; }
  // the village beyond the courtyard wall (p = 0.5): roofs, domes, a minaret, palms
  let X = -2800, i = 0;
  while (X < 3000) {
    const r = K.rnd(i, 3);
    let type = r < 0.42 ? 'house' : r < 0.82 ? 'palm' : 'house2';
    if (i === 10) type = 'minaret';
    if (i === 6 || i === 19) type = 'dome';
    const w = type === 'palm' ? 60 : type === 'minaret' ? 230 : K.rr(i, 4, 140, 260);
    MID.push({ X, w, h: type === 'palm' ? K.rr(i, 5, 300, 420) : type === 'minaret' ? 150 : K.rr(i, 5, 120, 280), type, k: K.rr(i, 6, -0.07, 0.07), i });
    X += type === 'palm' ? K.rr(i, 7, 50, 140) : w * K.rr(i, 8, 0.75, 1.05);
    i++;
  }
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
  for (let j = 0; j < 46; j++) FARP.push({ X: -2800 + j * 140 + K.rr(j, 9, -40, 40), h: K.rr(j, 10, 70, 140), i: j });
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

// ------------------------------------------------------------------ the camel rig (unit = CH, x forward, y up < 0)
// a great, fat, pregnant she-camel («خلفات عظام سمان»): a full hump and a deep round belly hanging under the flanks
const BODY = [[0.3, -0.43], [0.37, -0.54], [0.39, -0.65], [0.32, -0.77], [0.2, -0.86], [0.08, -0.97], [-0.03, -1.02], [-0.15, -0.98], [-0.25, -0.89],
  [-0.35, -0.81], [-0.43, -0.73], [-0.46, -0.62], [-0.43, -0.5], [-0.33, -0.43], [-0.2, -0.37], [-0.04, -0.345], [0.12, -0.365], [0.24, -0.41]];
const ROOT = { fn: [0.24, -0.47], ff: [0.21, -0.47], hn: [-0.29, -0.47], hf: [-0.32, -0.47] };
const LEG = { f: [0.235, 0.235], h: [0.245, 0.24] };
const FOLD = { x: 0.36, y: -0.047 };          // the folded foreleg (kneeling): where the hobble is tied
const KNEEL_FOOT = { fn: [0.215, -0.015], ff: [0.185, -0.015], hn: [-0.13, -0.015], hf: [-0.16, -0.015] };
const rot = (p, a) => [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)];
function bodyT(P) {
  // P.kF / P.kR: 0 standing .. 1 kneeling (front / rear); the body hangs between the shoulder and the hip
  const SF = [0.24, -0.47 + 0.36 * P.kF + (P.bob || 0)], SR = [-0.3, -0.47 + 0.39 * P.kR + (P.bob || 0)];
  const a = Math.atan2(SF[1] - SR[1], SF[0] - SR[0]), M = [(SF[0] + SR[0]) / 2, (SF[1] + SR[1]) / 2];
  return (p) => { const q = rot([p[0] + 0.03, p[1] + 0.47], a); return [M[0] + q[0], M[1] + q[1]]; };
}
function standFeet() { return { fn: [0.24, 0], ff: [0.21, 0], hn: [-0.29, 0], hf: [-0.32, 0] }; }
// pacing walk: the two legs of one side move together (ph 0..1 per cycle)
function walkFeet(ph) {
  const Ls = 0.36, beta = 0.62, lift = 0.07;
  const foot = (q, nx) => {
    q = ((q % 1) + 1) % 1;
    if (q < beta) return [nx + K.lerp(Ls / 2, -Ls / 2, q / beta), 0];
    const u = (q - beta) / (1 - beta);
    return [nx + K.lerp(-Ls / 2, Ls / 2, K.ease.inOutSine(u)), -lift * Math.sin(Math.PI * u)];
  };
  return { fn: foot(ph, 0.24), hn: foot(ph + 0.03, -0.29), ff: foot(ph + 0.5, 0.21), hf: foot(ph + 0.53, -0.32) };
}
function legPts(T, P, key) {
  const front = key[0] === 'f', r = T(ROOT[key]), f = P.feet[key];
  const [j] = K.ik(r, [f[0], f[1]], LEG[key[0]][0], LEG[key[0]][1], front ? -1 : 1);
  return [r, j, f];
}
function catmull(pts, closed, n = 6) {
  const out = [], N = pts.length, get = (i) => (closed ? pts[((i % N) + N) % N] : pts[Math.max(0, Math.min(N - 1, i))]);
  const segs = closed ? N : N - 1;
  for (let i = 0; i < segs; i++) {
    const p0 = get(i - 1), p1 = get(i), p2 = get(i + 1), p3 = get(i + 2);
    for (let k = 0; k < n; k++) {
      const u = k / n, u2 = u * u, u3 = u2 * u;
      out.push([0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * u + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * u2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * u3),
        0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * u + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * u2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * u3)]);
    }
  }
  if (!closed) out.push(pts[N - 1]);
  return out;
}
function poly(x, pts) { x.beginPath(); pts.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); x.closePath(); }
// a smooth tapered tube through pts (half-widths ws, one per point)
function tube(x, pts, ws) {
  const S = catmull(pts, false, 8), L = [], R = [];
  for (let i = 0; i < S.length; i++) {
    const u = (i / (S.length - 1)) * (pts.length - 1), k = Math.min(pts.length - 2, Math.floor(u)), w = K.lerp(ws[k], ws[k + 1], u - k);
    const a = S[Math.max(0, i - 1)], b = S[Math.min(S.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1;
    L.push([S[i][0] - (dy / d) * w, S[i][1] + (dx / d) * w]); R.push([S[i][0] + (dy / d) * w, S[i][1] - (dx / d) * w]);
  }
  poly(x, L.concat(R.reverse())); x.fill();
  for (const [p, w] of [[S[0], ws[0]], [S[S.length - 1], ws[ws.length - 1]]]) { x.beginPath(); x.arc(p[0], p[1], w, 0, K.TAU); x.fill(); }
}
function drawLeg(x, pts, key, col) {
  const front = key[0] === 'f';
  x.fillStyle = col;
  tube(x, pts, front ? [0.062, 0.034, 0.026] : [0.075, 0.036, 0.026]);
  // the knee callus and the broad soft foot pad
  x.beginPath(); x.arc(pts[1][0], pts[1][1], front ? 0.038 : 0.036, 0, K.TAU); x.fill();
  const f = pts[2];
  x.beginPath(); x.ellipse(f[0] + 0.018, f[1] - 0.012, 0.045, 0.019, 0, 0, K.TAU); x.fill();
}
// draw the camel (local units) into x; returns the near front knee (local) for the hobble
function camelShape(x, P, col) {
  const T = bodyT(P), dark = K.shade(col, -0.3), far = K.shade(col, -0.2);
  const legs = { hf: legPts(T, P, 'hf'), ff: legPts(T, P, 'ff'), hn: legPts(T, P, 'hn'), fn: legPts(T, P, 'fn') };
  drawLeg(x, legs.hf, 'hf', dark); drawLeg(x, legs.ff, 'ff', far);
  // tail
  const tb = T([-0.425, -0.7]), sw = P.tail || 0;
  x.strokeStyle = K.shade(col, -0.12); x.lineWidth = 0.022; x.lineCap = 'round';
  x.beginPath(); x.moveTo(tb[0], tb[1]); x.quadraticCurveTo(tb[0] - 0.05, tb[1] + 0.08, tb[0] - 0.03 + sw, tb[1] + 0.21); x.stroke();
  x.fillStyle = K.shade(col, -0.35); x.beginPath(); x.ellipse(tb[0] - 0.03 + sw, tb[1] + 0.22, 0.016, 0.035, 0.1, 0, K.TAU); x.fill();
  // body
  x.fillStyle = col; poly(x, catmull(BODY.map(T), true, 6)); x.fill();
  // neck + head (thick at the chest, thin at the head; the head is held level whatever the body does)
  const B0 = T([0.37, -0.6]), n = P.neck || [0, 0], kn = P.kF ?? 0;
  const H0 = [B0[0] + 0.31 + n[0], B0[1] - 0.3 - 0.1 * kn + n[1]];
  const C1 = [B0[0] + 0.12 + n[0] * 0.3, B0[1] + 0.035 + n[1] * 0.2], C2 = [B0[0] + 0.25 + n[0] * 0.7, B0[1] - 0.06 + n[1] * 0.6];
  x.fillStyle = col; tube(x, [T([0.22, -0.68]), B0, C1, C2, H0], [0.15, 0.115, 0.08, 0.06, 0.05]);
  x.save(); x.translate(H0[0], H0[1]); x.rotate(P.head || 0.12); x.scale(1.32, 1.32);
  x.fillStyle = col;
  poly(x, catmull([[-0.045, -0.02], [0.0, -0.046], [0.07, -0.04], [0.15, -0.022], [0.188, 0.0], [0.19, 0.022], [0.17, 0.038], [0.14, 0.05], [0.09, 0.046], [0.02, 0.05], [-0.04, 0.03]], true, 5)); x.fill();
  x.fillStyle = K.shade(col, -0.18);
  x.beginPath(); x.ellipse(-0.035, -0.036, 0.022, 0.012, -0.5, 0, K.TAU); x.fill();
  // the drooping lip line (no eye: the style keeps every face plain)
  x.strokeStyle = K.rgba('#000000', 0.18); x.lineWidth = 0.006;
  x.beginPath(); x.moveTo(0.185, 0.024); x.quadraticCurveTo(0.16, 0.03, 0.13, 0.03); x.stroke();
  x.restore();
  // near legs over the belly; while it kneels, the near foreleg lies folded in front of the chest (the hobbled leg)
  drawLeg(x, legs.hn, 'hn', K.shade(col, -0.04));
  const fold = K.clamp((kn - 0.6) / 0.4);
  if (fold > 0) {
    x.save(); x.globalAlpha = fold; x.fillStyle = K.shade(col, 0.04);
    x.beginPath(); x.roundRect(0.16, FOLD.y - 0.047, 0.32, 0.094, 0.047); x.fill();
    x.fillStyle = K.shade(col, -0.1); x.beginPath(); x.ellipse(0.455, FOLD.y + 0.005, 0.03, 0.036, 0, 0, K.TAU); x.fill();
    x.restore();
    if (fold < 1) { x.save(); x.globalAlpha = 1 - fold; drawLeg(x, legs.fn, 'fn', K.shade(col, 0.02)); x.restore(); }
  } else drawLeg(x, legs.fn, 'fn', K.shade(col, 0.02));
  // a soft fold of the hump and the thigh
  x.strokeStyle = K.rgba('#000000', 0.12); x.lineWidth = 0.008;
  const h1 = T([-0.2, -0.62]), h2 = T([-0.26, -0.5]), h3 = T([-0.33, -0.56]);
  x.beginPath(); x.moveTo(h1[0], h1[1]); x.quadraticCurveTo(h3[0], h3[1], h2[0], h2[1]); x.stroke();
  return legs.fn[1];
}
// draw a camel at screen (sx, sy) (ground point), s = CH in px, light: {dir, rim, rimA, amb, ambA, key, keyA}
function camel(ctx, sx, sy, s, facing, P, light, alpha = 1, col = CAMEL_COL) {
  if (s < 2 || alpha <= 0.004) return null;
  const cw = Math.ceil(s * 1.55), ch = Math.ceil(s * 1.25), ox = Math.ceil(s * 0.55), oy = Math.ceil(s * 1.13);
  const x = F.ax;
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.clearRect(0, 0, cw + 2, ch + 2);
  x.save(); x.beginPath(); x.rect(0, 0, cw, oy + 0.004 * s); x.clip();
  x.setTransform(s, 0, 0, s, ox, oy);
  const knee = camelShape(x, P, col);
  x.restore();
  x.setTransform(1, 0, 0, 1, 0, 0);
  // light: lit side towards the light, ground occlusion, night ambience, rim
  const lx = (light.dir ?? -1) * facing;
  x.save(); x.globalCompositeOperation = 'source-atop';
  const g = x.createLinearGradient(ox - lx * s * 0.5, 0, ox + lx * s * 0.5, 0);
  g.addColorStop(0, K.rgba('#120c1c', 0.32)); g.addColorStop(0.5, K.rgba('#120c1c', 0.08)); g.addColorStop(1, K.rgba(light.key || '#ffd1a0', light.keyA ?? 0.1));
  x.fillStyle = g; x.fillRect(0, 0, cw, ch);
  const v = x.createLinearGradient(0, oy - s * 0.5, 0, oy); v.addColorStop(0, K.rgba('#120c1c', 0)); v.addColorStop(1, K.rgba('#120c1c', 0.28));
  x.fillStyle = v; x.fillRect(0, 0, cw, ch);
  if (light.ambA > 0) { x.globalAlpha = light.ambA; x.fillStyle = light.amb; x.fillRect(0, 0, cw, ch); x.globalAlpha = 1; }
  x.restore();
  if (light.rimA > 0.01) {
    const b = F.bx, rw = Math.max(1.5, s * 0.011);
    b.setTransform(1, 0, 0, 1, 0, 0); b.globalCompositeOperation = 'source-over'; b.globalAlpha = 1; b.clearRect(0, 0, cw + 2, ch + 2);
    b.drawImage(F.a, 0, 0); b.globalCompositeOperation = 'destination-out'; b.drawImage(F.a, -Math.sign(lx || 1) * rw, rw * 0.5);
    b.globalCompositeOperation = 'source-in'; b.fillStyle = light.rim; b.fillRect(0, 0, cw, ch);
    x.save(); x.globalCompositeOperation = 'source-atop'; x.globalAlpha = Math.min(1, light.rimA); x.drawImage(F.b, 0, 0); x.restore();
  }
  ctx.save(); ctx.globalAlpha = alpha;
  ctx.drawImage(K.glowSprite('#000000'), sx - s * 0.5, sy - s * 0.03, s * 1.15, s * 0.07);
  ctx.translate(sx, sy); ctx.scale(facing, 1); ctx.drawImage(F.a, 0, 0, cw, ch, -ox, -oy, cw, ch);
  ctx.restore();
  return [sx + facing * knee[0] * s, sy + knee[1] * s];
}


// ------------------------------------------------------------------ the man
function walkState(who, t) {
  const ws = WALKS[who] || [];
  if (!ws.length) return null;
  let cur = null;
  for (const w of ws) if (t >= w.at) cur = w;
  if (!cur) return { X: ws[0].x0, walking: null, dir: ws[0].dir, before: true };
  const tt = K.clamp(t, cur.a, cur.b), X = cur.x0 + cur.dir * cur.V * (tt - cur.a);
  return { X, walking: t > cur.a && t < cur.b ? { dist: (cur.V * (t - cur.a)) / MH } : null, dir: cur.dir, w: cur };
}
const REST = [[-0.02, -0.5], [0.02, -0.49]];
const CHEST = [0.06, -0.66];
const STAFF = [0.15, -0.53];
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
function turn(t, a, from, to, d = 0.3) {
  if (t <= a) return from; if (t >= a + d) return to;
  const u = (t - a) / d, f = K.lerp(from, to, (1 - Math.cos(Math.PI * u)) / 2);
  return Math.sign(f || to) * Math.max(0.14, Math.abs(f));
}
function toLocal(a, X, Y) { const s = MH * (a.sc || 1), f = Math.sign(a.facing) || 1; return [((X - a.X) / s) * f, (Y - a.Y) / s]; }
const breathe = (t, ph = 0) => 0.004 * Math.sin(t * 1.9 + ph);
// world point on a camel (local camel units: x forward, y up < 0) at its current place
function camelPt(c, lx, ly) { return [c.X + c.facing * lx * CH * c.sc, c.Y + ly * CH * c.sc]; }

function stateM(t) {
  const a = { who: 'M', X: GATE_X, Y: GY, sc: 1, facing: 1, look: LOOK.M, on: t < 29.5 };
  if (!a.on) return a;
  let lean = 0.02, head = breathe(t), hands = [REST[0], REST[1].slice()], walk = null;
  if (t < 8.6) {
    // in the gateway, back-lit, still: he sees them
    a.Y = DOORLANE.Y; a.sc = DOORLANE.sc; a.dim = 0.55;
    const start = pulse(t, 1.2, 1.6, 2.6, 3.4);
    lean += -0.04 * start; head += -0.05 * start + 0.03 * Math.sin(t * 0.6) * io(t, 3.4, 4.4);
    hands[1] = mixP(REST[1], [0.14, -0.64], pulse(t, 1.3, 1.8, 6.6, 7.4));
  } else if (t < 9.55) {
    const u = io(t, 8.6, 9.5);
    a.Y = K.lerp(DOORLANE.Y, YM, u); a.sc = K.lerp(DOORLANE.sc, SCM, u); a.X = K.lerp(GATE_X, 20, u); a.dim = 0.55 * (1 - u);
    walk = (t - 8.6) * 1.5;
  } else {
    const ws = walkState('M', t); a.X = ws.X; a.facing = ws.dir; a.Y = YM; a.sc = SCM;
    if (ws.walking) walk = ws.walking.dist;
    // he looks to his house door (his family inside), his hand on his chest; then turns to the camel behind him
    if (t >= 12.8 && t < 18.2) {
      a.facing = turn(t, 15.0, 1, 1, 0.4);
      const ch = pulse(t, 13.3, 13.8, 14.5, 14.9);
      hands[1] = mixP(REST[1], CHEST, ch); head += -0.05 * pulse(t, 13.0, 13.4, 14.4, 14.8) + 0.06 * ch;
    }
    if (t >= 18.0 && t < 18.3) a.facing = turn(t, 18.0, -1, 1, 0.3);
    if (t >= 10.9 && t < 12.6) a.facing = 1;
    // one, two, three: his free hand laid on each camel
    for (const T of TOUCH) {
      if (t < T.a - 0.05 || t > T.b + 0.05) continue;
      const c = camelState(CAMELS[T.c], t), u = pulse(t, T.a, T.a + 0.3, T.b - 0.25, T.b);
      const pt = T.c === 0 ? camelPt(c, -0.2, -0.45) : T.c === 1 ? camelPt(c, 0.0, -0.3) : camelPt(c, -0.05, -0.38);
      const tgt = toLocal(a, pt[0], pt[1]);
      hands[1] = mixP(REST[1], [tgt[0], tgt[1]], u); lean += 0.06 * u; head += 0.08 * u;
    }
    // «نعم»: arms open, delighted
    if (t >= 22.5 && t < 25.6) {
      const op = pulse(t, 22.7, 23.2, 24.3, 24.9), ch = io(t, 24.6, 25.1);
      hands = [mixP(REST[0], [-0.22, -0.84], op), mixP(mixP(REST[1], [0.26, -0.86], op), CHEST, ch)];
      lean += -0.05 * op; head += -0.1 * op + 0.06 * ch;
      a.facing = 1;
    }
    // he goes in to his family: into the doorway (dim), then gone
    if (t >= 28.6) {
      const u = io(t, 28.6, 29.3);
      a.Y = K.lerp(YM, DOORLANE.Y, u); a.sc = K.lerp(SCM, DOORLANE.sc, u); a.X = K.lerp(a.X, HD_X, u); a.dim = 0.8 * u; a.alpha = 1 - K.sstep(29.05, 29.45, t);
      if (t < 29.3) walk = (t - 28.6) * 1.6;
    }
  }
  if (walk != null) return { ...a, pose: K.walkPose(walk, { lean: 0.05 }) };
  a.pose = K.standPose({ lean, hands, headTilt: head });
  return a;
}

// ------------------------------------------------------------------ the camels: stand / couch / chew / turn the head to his hand
function camelState(c, t) {
  const chew = Math.sin(t * 2.3 + c.i * 2) * 0.008, nod = Math.sin(t * 0.7 + c.i * 1.3), tail = 0.02 * Math.sin(t * 1.1 + c.i * 2) + 0.03 * Math.max(0, Math.sin(t * 0.37 + c.i)) ** 8;
  let touch = 0;
  for (const T of TOUCH) if (T.c === c.i) touch = Math.max(touch, pulse(t, T.a + 0.1, T.a + 0.5, T.b + 0.3, T.b + 0.9));
  const night = t >= 31 ? 1 : 0;
  let kF = 0, kR = 0;
  if (c.pose === 'couch' || night) { kF = 1; kR = 1; }
  else if (t >= c.kneel && c.kneel > 0) {
    // camels go down front first: the forelegs fold, then the hind legs
    const u = K.prog(t, c.kneel, c.kneel + 1.4);
    kF = K.ease.inOutSine(K.prog(u, 0, 0.5)); kR = K.ease.inOutSine(K.prog(u, 0.38, 1));
  }
  const st = standFeet(), lf = (p, q, w) => [K.lerp(p[0], q[0], w), K.lerp(p[1], q[1], w)];
  const feet = { fn: lf(st.fn, KNEEL_FOOT.fn, kF), ff: lf(st.ff, KNEEL_FOOT.ff, kF), hn: lf(st.hn, KNEEL_FOOT.hn, kR), hf: lf(st.hf, KNEEL_FOOT.hf, kR) };
  const sleep = night && t > 43.6 ? 1 : 0;
  const P = {
    kF, kR, feet, tail,
    neck: [0.012 * nod - 0.07 * touch + 0.03 * sleep, 0.01 * nod + chew * (1 - sleep) - 0.04 * touch + 0.09 * sleep],
    head: 0.1 + 0.05 * nod + 0.12 * touch + 0.25 * sleep, bob: 0.004 * Math.sin(t * 0.9 + c.i),
  };
  return { ...c, P };
}


// ------------------------------------------------------------------ drawing the man and the camels
function drawActor(ctx, cam, a, P) {
  const [sx, sy, z] = S(cam, a.X, a.Y), s = MH * z * (a.sc || 1);
  if (sx < -s || sx > K.W + s || sy - s > K.H + 50 || sy < -50) return;
  const light = { dir: P.dir, rim: P.rim, rimA: P.rimA * (1 - 0.3 * (a.dim || 0)), key: '#fff1da', keyA: 0.14 * (1 - (a.dim || 0)), amb: '#2a1c14', ambA: 0.42 * (a.dim || 0) + 0.25 * P.night, tex: 0.12 };
  castShadow(ctx, sx, sy, s, P, a);
  K.figure(ctx, sx, sy, s, a.facing, a.pose, a.look, light, { shadowA: 0.42, alpha: a.alpha ?? 1 });
}
function drawCamel(ctx, cam, c, P) {
  const [sx, sy, z] = S(cam, c.X, c.Y), s = CH * z * c.sc;
  if (sx < -s * 1.4 || sx > K.W + s * 1.4) return;
  const light = { dir: P.dir, rim: K.mix(P.rim, '#c4d0ff', P.night), rimA: 0.55 * P.rimA + 0.2 + 0.4 * P.night, key: '#ffe2b8', keyA: 0.12 * (1 - P.night), amb: '#1a1430', ambA: 0.22 * P.night };
  castShadow(ctx, sx, sy, s * 1.1, P, {});
  camel(ctx, sx, sy, s, c.facing, c.P, light, 1, K.mix(c.col, '#6a6488', 0.4 * P.night));
}

// ------------------------------------------------------------------ the courtyard: ground, gate, door, props
function ground(x, cam, t, P) {
  const yb = S(cam, 0, BASE)[1];
  const g = x.createLinearGradient(0, yb, 0, K.H);
  g.addColorStop(0, K.shade(P.ground, 0.04)); g.addColorStop(0.35, P.ground); g.addColorStop(1, P.groundD);
  x.fillStyle = g; x.fillRect(0, yb - 2, K.W, K.H - yb + 2);
  const z = cam.z, Xa = cam.x - cam.cx / z - 100, Xb = cam.x + (K.W - cam.cx) / z + 100;
  // packed earth: pebbles and scattered straw
  for (let i = Math.floor(Xa / 30); i < Xb / 30; i++) {
    const X = i * 30 + K.rr(i, 55, 0, 26), Y = BASE + 24 + Math.pow(K.rnd(i, 56), 1.3) * 560;
    const [px, py] = S(cam, X, Y), r = (2 + 4 * K.rnd(i, 57)) * z;
    if (py > K.H + 10) continue;
    if (K.rnd(i, 58) < 0.45) {
      x.strokeStyle = K.rgba(K.mix('#e8c878', '#5a5470', P.night), 0.55); x.lineWidth = 1.6 * z;
      const a = K.rnd(i, 59) * Math.PI; x.beginPath(); x.moveTo(px - Math.cos(a) * 7 * z, py - Math.sin(a) * 2 * z); x.lineTo(px + Math.cos(a) * 7 * z, py + Math.sin(a) * 2 * z); x.stroke();
    } else {
      x.fillStyle = K.rgba(K.rnd(i, 60) < 0.5 ? '#6a4a30' : '#f4e2c4', 0.3);
      x.beginPath(); x.ellipse(px, py, r * 1.6, r * 0.7, 0, 0, K.TAU); x.fill();
    }
  }
  const ao = x.createLinearGradient(0, yb - 4, 0, yb + 34 * z); ao.addColorStop(0, K.rgba('#2a1608', 0.4)); ao.addColorStop(1, K.rgba('#2a1608', 0));
  x.fillStyle = ao; x.fillRect(0, yb - 4, K.W, 38 * z + 4);
}
// the courtyard gate: through it, the bright street outside; the leaf swings open (narrows towards its hinge)
function gateDoor(x, cam, t, P) {
  const [dx0, dy0, z] = S(cam, GATE.x, BASE - GATE.h), [dx1, dy1] = S(cam, GATE.x + GATE.w, BASE);
  if (dx1 < -50 || dx0 > K.W + 50) return;
  const open = gateAt(t), r = (dx1 - dx0) / 2;
  x.save(); x.beginPath(); x.moveTo(dx0, dy1); x.lineTo(dx0, dy0 + r); x.arc(dx0 + r, dy0 + r, r, Math.PI, 0); x.lineTo(dx1, dy1); x.closePath(); x.clip();
  const g = x.createLinearGradient(0, dy0, 0, dy1); g.addColorStop(0, K.mix(P.low, '#ffffff', 0.25)); g.addColorStop(0.55, P.hor); g.addColorStop(0.56, K.shade(P.ground, 0.1)); g.addColorStop(1, P.ground);
  x.fillStyle = g; x.fillRect(dx0, dy0, dx1 - dx0, dy1 - dy0);
  x.fillStyle = K.mix(P.far, P.mid1, 0.5);
  for (let k = 0; k < 3; k++) palm(x, dx0 + (dx1 - dx0) * (0.2 + 0.32 * k), dy0 + (dy1 - dy0) * 0.56, (dy1 - dy0) * (0.42 + 0.1 * K.rnd(k, 91)), 0.4 * Math.sin(t * 0.7 + k), x.fillStyle);
  K.glow(x, (dx0 + dx1) / 2, dy0 + (dy1 - dy0) * 0.5, (dx1 - dx0) * 1.2, '#fff0d0', 0.25 * (1 - P.night));
  const w = (dx1 - dx0) * (1 - 0.84 * open);
  x.fillStyle = GATE.col; x.fillRect(dx0, dy0, w, dy1 - dy0);
  x.fillStyle = K.rgba('#000000', 0.15 + 0.3 * open); x.fillRect(dx0, dy0, w, dy1 - dy0);
  x.strokeStyle = K.rgba('#2a1a10', 0.5); x.lineWidth = 2 * z;
  for (let k = 1; k < 5; k++) { const u = dx0 + (w * k) / 5; x.beginPath(); x.moveTo(u, dy0); x.lineTo(u, dy1); x.stroke(); }
  x.fillStyle = '#3a2416'; for (const v of [0.25, 0.7]) x.fillRect(dx0, dy0 + (dy1 - dy0) * v, w, 6 * z);
  x.restore();
}
function houseDoor(x, cam, t, P) {
  const [dx0, dy0, z] = S(cam, HDOOR.x, BASE - HDOOR.h), [dx1, dy1] = S(cam, HDOOR.x + HDOOR.w, BASE);
  if (dx1 < -50 || dx0 > K.W + 50) return;
  const open = houseDoorAt(t), r = (dx1 - dx0) / 2;
  x.save(); x.beginPath(); x.moveTo(dx0, dy1); x.lineTo(dx0, dy0 + r); x.arc(dx0 + r, dy0 + r, r, Math.PI, 0); x.lineTo(dx1, dy1); x.closePath(); x.clip();
  const g = x.createRadialGradient(dx0 + r, dy1 - r, 10, dx0 + r, dy1 - r, r * 3);
  g.addColorStop(0, '#ffc77a'); g.addColorStop(1, '#8a4a22');
  x.fillStyle = g; x.fillRect(dx0, dy0, dx1 - dx0, dy1 - dy0);
  const w = (dx1 - dx0) * (1 - 0.82 * open);
  x.fillStyle = HDOOR.col; x.fillRect(dx1 - w, dy0, w, dy1 - dy0);
  x.fillStyle = K.rgba('#000000', 0.12 + 0.3 * open); x.fillRect(dx1 - w, dy0, w, dy1 - dy0);
  x.strokeStyle = K.rgba('#2a1a10', 0.5); x.lineWidth = 2 * z;
  for (let k = 1; k < 4; k++) { const u = dx1 - w + (w * k) / 4; x.beginPath(); x.moveTo(u, dy0); x.lineTo(u, dy1); x.stroke(); }
  x.fillStyle = '#c9a868'; x.beginPath(); x.arc(dx1 - w + w * 0.18, dy0 + (dy1 - dy0) * 0.52, 5 * z, 0, K.TAU); x.fill();
  x.restore();
}
// a palm in the courtyard, a trough, hay, a water jar
function props(x, cam, t, P) {
  const z = cam.z, night = P.night;
  { const [px, py] = S(cam, 900, BASE + 20); if (px > -300 && px < K.W + 300) palm(x, px, py, 640 * z, 0.5 * Math.sin(t * 0.6), K.mix('#4e5a34', '#1e2236', night), K.mix('#6a5032', '#2a2a3a', night)); }
  { // the trough (a hollowed log on stones) by the left camel
    const [tx, ty] = S(cam, -330, BASE + 40);
    if (tx > -300 && tx < K.W + 300) {
      x.fillStyle = K.mix('#8a8070', '#3a3648', night); x.beginPath(); x.ellipse(tx - 60 * z, ty, 26 * z, 12 * z, 0, 0, K.TAU); x.ellipse(tx + 60 * z, ty, 26 * z, 12 * z, 0, 0, K.TAU); x.fill();
      x.fillStyle = K.mix('#6e4a2c', '#2a2232', night); x.beginPath(); x.roundRect(tx - 100 * z, ty - 46 * z, 200 * z, 40 * z, 14 * z); x.fill();
      x.fillStyle = K.mix('#3a2416', '#141020', night); x.beginPath(); x.ellipse(tx, ty - 44 * z, 92 * z, 8 * z, 0, 0, K.TAU); x.fill();
      x.fillStyle = K.mix('#8ab0c8', '#3a4a70', night); x.globalAlpha = 0.7; x.beginPath(); x.ellipse(tx, ty - 43 * z, 84 * z, 5 * z, 0, 0, K.TAU); x.fill(); x.globalAlpha = 1;
    }
  }
  { // hay
    const [hx, hy] = S(cam, 640, BASE + 30);
    if (hx > -300 && hx < K.W + 300) {
      x.fillStyle = K.mix('#d8b060', '#4a4258', night); x.beginPath(); x.moveTo(hx - 80 * z, hy); x.quadraticCurveTo(hx - 70 * z, hy - 70 * z, hx, hy - 78 * z); x.quadraticCurveTo(hx + 70 * z, hy - 70 * z, hx + 80 * z, hy); x.closePath(); x.fill();
      x.strokeStyle = K.rgba(K.mix('#f0d080', '#5a5470', night), 0.8); x.lineWidth = 1.5 * z;
      for (let k = 0; k < 18; k++) { const u = K.rnd(k, 93) - 0.5, v = K.rnd(k, 94); x.beginPath(); x.moveTo(hx + u * 140 * z, hy - v * 60 * z); x.lineTo(hx + u * 140 * z + 14 * z, hy - v * 60 * z - 6 * z); x.stroke(); }
    }
  }
  { // a water jar by the house wall
    const [jx, jy] = S(cam, 170, BASE + 18), r = 26 * z;
    if (jx > -100 && jx < K.W + 100) {
      x.fillStyle = K.mix('#a65a34', '#3a2a3a', night); x.beginPath(); x.ellipse(jx, jy - r, r * 0.8, r, 0, 0, K.TAU); x.fill(); x.fillRect(jx - r * 0.3, jy - r * 2.2, r * 0.6, r * 0.5);
    }
  }
}

// ------------------------------------------------------------------ the prayer room (night)
const RM = { floor: 1590, s: 900, X: 600, lamp: [412, 800], win: [165, 640] };
function paintRoom() {
  const [c, x] = K.mk(K.W, K.H);
  const g = x.createLinearGradient(0, 0, 0, 1400); g.addColorStop(0, '#2a1c1a'); g.addColorStop(0.6, '#5e3e30'); g.addColorStop(1, '#72503a');
  x.fillStyle = g; x.fillRect(0, 0, K.W, 1400);
  for (let i = 0; i < 900; i++) K.dab(x, K.rnd(i, 701) * K.W, K.rnd(i, 702) * 1390, 30 + K.rnd(i, 703) * 110, 4 + K.rnd(i, 704) * 10, (K.rnd(i, 705) - 0.5) * 0.3, K.shade('#5e3e30', (K.rnd(i, 706) - 0.5) * 0.3), 0.25, i, 3);
  x.fillStyle = '#24160e'; x.fillRect(0, 130, K.W, 54);
  for (let u = 30; u < K.W; u += 120) { x.fillStyle = '#3e2616'; x.beginPath(); x.roundRect(u, 176, 42, 30, 6); x.fill(); }
  // the window (cut out: the courtyard is drawn behind it per frame)
  const [wx, wy] = RM.win;
  x.fillStyle = '#3e2618'; x.beginPath(); x.roundRect(wx - 168, wy - 250, 336, 480, [168, 168, 6, 6]); x.fill();
  x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.roundRect(wx - 150, wy - 232, 300, 444, [150, 150, 2, 2]); x.fill(); x.globalCompositeOperation = 'source-over';
  x.strokeStyle = '#3e2618'; x.lineWidth = 8; x.beginPath(); x.moveTo(wx, wy - 232); x.lineTo(wx, wy + 212); x.stroke();
  x.fillStyle = '#4a2e1c'; x.fillRect(wx - 182, wy + 226, 364, 20);
  // a plain wall in front of him; a low skirting band along the floor
  x.fillStyle = K.rgba('#2a1810', 0.35); x.fillRect(0, 1340, K.W, 50);
  // the lamp niche (behind him, by the window)
  const [nx, ny] = RM.lamp;
  x.fillStyle = '#7a5640'; x.beginPath(); x.roundRect(nx - 74, ny - 190, 148, 226, [74, 74, 6, 6]); x.fill();
  x.fillStyle = '#26160e'; x.beginPath(); x.roundRect(nx - 60, ny - 176, 120, 200, [60, 60, 2, 2]); x.fill();
  x.fillStyle = '#5a3a24'; x.fillRect(nx - 80, ny + 24, 160, 14);
  // floor
  x.fillStyle = '#3e2618'; x.fillRect(0, 1390, K.W, K.H - 1390);
  for (let i = 0; i < 260; i++) K.dab(x, K.rnd(i, 711) * K.W, 1400 + K.rnd(i, 712) * 520, 40 + K.rnd(i, 713) * 120, 4 + K.rnd(i, 714) * 8, 0, K.shade('#3e2618', (K.rnd(i, 715) - 0.5) * 0.3), 0.3, i, 3);
  // the prayer mat (a woven rug with a simple border, under the man)
  const m0 = RM.X - 150, m1 = RM.X + 520, my = RM.floor;
  x.fillStyle = '#5a2a3a'; x.beginPath(); x.moveTo(m0 - 30, my + 40); x.lineTo(m1 + 30, my + 40); x.lineTo(m1, my - 26); x.lineTo(m0, my - 26); x.closePath(); x.fill();
  x.strokeStyle = '#d8b46a'; x.lineWidth = 4; x.beginPath(); x.moveTo(m0 - 10, my + 30); x.lineTo(m1 + 10, my + 30); x.lineTo(m1 - 8, my - 18); x.lineTo(m0 + 8, my - 18); x.closePath(); x.stroke();
  x.fillStyle = '#2f4f6a'; x.fillRect(m0 + 20, my - 6, m1 - m0 - 40, 10);
  return c;
}
const QIYAM = [[0.07, -0.66], [0.09, -0.64]], THIGHS = [[0.12, -0.21], [0.14, -0.2]];
const lerpH = (A, B, u) => A.map((p, i) => [K.lerp(p[0], B[i][0], u), K.lerp(p[1], B[i][1], u)]);
function sujudPose(u) {
  const e = K.ease.inOutSine(u);
  return { mode: 'prostrate', u: e, hip: [K.lerp(-0.07, -0.1, e), K.lerp(-0.25, -0.33, e)], lean: K.lerp(0.04, 2.02, e), feet: [],
    hands: [[K.lerp(0.12, 0.2, e), K.lerp(-0.21, -0.014, e)], [K.lerp(0.14, 0.23, e), K.lerp(-0.2, -0.014, e)]], headTilt: K.lerp(0.08, -0.2, e), sway: 0, bend: [1, 1] };
}
function prayPose(t) {
  if (t < 38.2) return K.standPose({ lean: 0.02, hands: QIYAM, headTilt: 0.13 + 0.006 * Math.sin(t * 0.9), feet: [[-0.04, 0, 0], [0.05, 0, 0]] });
  if (t < 40.85) {
    const d = io(t, 38.2, 38.75) * (1 - io(t, 39.75, 40.3));
    const hands = lerpH(QIYAM, [[0.13, -0.43], [0.15, -0.43]], d);
    return K.standPose({ lean: 1.38 * d, headTilt: 0.13 * (1 - d) + 0.1 * d, hands: t > 40.3 ? lerpH(hands, [[-0.02, -0.5], [0.02, -0.49]], io(t, 40.3, 40.6)) : hands, feet: [[-0.04, 0, 0], [0.05, 0, 0]] });
  }
  if (t < 41.3) {
    const k = io(t, 40.85, 41.3);
    return { mode: 'kneel', hip: [K.lerp(0, -0.07, k), K.lerp(-0.5, -0.25, k)], lean: 0.04, feet: [], hands: lerpH([[-0.02, -0.5], [0.02, -0.49]], THIGHS, k), headTilt: 0.08, sway: 0, bend: [1, 1] };
  }
  return sujudPose(io(t, 41.3, 41.85));
}
// the courtyard seen through the window: night, the moon, the three camels couched (small, far)
function windowView(ctx, t) {
  const [wx, wy] = RM.win, x0 = wx - 152, y0 = wy - 234, w = 304, h = 448;
  ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, w, h); ctx.clip();
  const g = ctx.createLinearGradient(0, y0, 0, y0 + h); g.addColorStop(0, '#060c28'); g.addColorStop(0.6, '#16225a'); g.addColorStop(1, '#24306a');
  ctx.fillStyle = g; ctx.fillRect(x0, y0, w, h);
  K.stars(ctx, t, { n: 40, y0: y0, y1: y0 + h * 0.55, a: 0.9, seed: 63 });
  K.moon(ctx, wx + 78, y0 + 84, 22, 1, { phase: 0.3, side: -1, darkCol: '#0c1440' });
  const gy = y0 + h * 0.6;
  ctx.fillStyle = '#2a2a4a'; ctx.fillRect(x0, gy - 46, w, 46);   // the courtyard wall beyond
  ctx.fillStyle = '#3a3a5e'; ctx.fillRect(x0, gy, w, h);           // moonlit ground
  const light = { dir: 1, rim: '#d0daff', rimA: 0.85, key: '#c4d0ff', keyA: 0.1, amb: '#141a3c', ambA: 0.25 };
  const cs = [[wx - 78, gy + 70, 96, 1, '#a97c52'], [wx + 84, gy + 64, 90, -1, '#d2ab7c'], [wx + 4, gy + 108, 116, -1, '#c49564']];
  for (const [cx, cy, s, f, col] of cs) camel(ctx, cx, cy, s, f, { kF: 1, kR: 1, feet: KNEEL_FOOT, neck: [0.03, 0.09], head: 0.35, tail: 0, bob: 0.003 * Math.sin(t * 0.8 + cx) }, light, 1, K.mix(col, '#5a5480', 0.45));
  ctx.restore();
}
function drawRoom(ctx, t, cam) {
  const z = cam.z, pivot = [RM.X + 60, 1300];
  ctx.save();
  ctx.translate(pivot[0] + cam.x, pivot[1] + (cam.y || 0)); ctx.scale(z, z); ctx.translate(-pivot[0], -pivot[1]);
  windowView(ctx, t);
  ctx.drawImage(ROOM, 0, 0);
  const [lx, ly] = RM.lamp, fl = 0.9 + 0.06 * Math.sin(t * 9) + 0.04 * Math.sin(t * 15 + 1);
  ctx.fillStyle = '#a8643a'; ctx.beginPath(); ctx.ellipse(lx, ly + 14, 30, 12, 0, 0, K.TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(lx + 22, ly + 10); ctx.lineTo(lx + 44, ly + 4); ctx.lineTo(lx + 26, ly + 18); ctx.fill();
  ctx.fillStyle = '#fff0b8'; ctx.beginPath(); ctx.ellipse(lx + 42, ly - 8 + Math.sin(t * 11) * 1.5, 6, 15 * fl, Math.sin(t * 7) * 0.1, 0, K.TAU); ctx.fill();
  // moonlight from the window on the floor
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.08;
  ctx.fillStyle = '#9fb4ff'; ctx.beginPath(); ctx.moveTo(RM.win[0] - 140, RM.win[1] + 220); ctx.lineTo(RM.win[0] + 140, RM.win[1] + 220); ctx.lineTo(RM.win[0] + 420, RM.floor + 60); ctx.lineTo(RM.win[0] + 40, RM.floor + 60); ctx.closePath(); ctx.fill(); ctx.restore();
  const light = { dir: -1, rim: '#ffbc78', rimA: 0.65, key: '#ffd8a0', keyA: 0.24, amb: '#1a0e10', ambA: 0.1, tex: 0.12 };
  K.figure(ctx, RM.X, RM.floor, RM.s, 1, prayPose(t), LOOK.M2, light, { shadowA: 0.5 });
  ctx.restore();
  const L = [(lx + 42 - pivot[0]) * z + pivot[0] + cam.x, (ly - 8 - pivot[1]) * z + pivot[1] + (cam.y || 0)];
  K.glow(ctx, L[0], L[1], 1000, '#ffb460', 0.3 * fl);
  K.glow(ctx, L[0], L[1], 110, '#fff0c0', 0.7 * fl);
  K.glow(ctx, (RM.X + 80 - pivot[0]) * z + pivot[0] + cam.x, (RM.floor - 400 - pivot[1]) * z + pivot[1] + (cam.y || 0), 600, '#ff9a50', 0.1 * fl);
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = '#e8c8a8'; ctx.fillRect(0, 0, K.W, K.H); ctx.restore();
  K.vignette(ctx, 0.6);
}

// ------------------------------------------------------------------ rendering one shot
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
  const yard = (c) => { ground(c, cam, t, P); facades(c, cam); gateDoor(c, cam, t, P); houseDoor(c, cam, t, P); props(c, cam, t, P); };
  if (q) soft(x, q, yard); else yard(x);
  const items = [];
  const m = stateM(t); if (m.on) items.push(m);
  for (const c of CAMELS) items.push({ camel: true, ...camelState(c, t) });
  items.sort((p, q2) => p.Y - q2.Y);
  for (const it of items) {
    const draw1 = (c) => (it.camel ? drawCamel(c, cam, it, P) : drawActor(c, cam, it, P));
    const id = it.camel ? 'c' + it.i : 'M';
    if (q && id !== cam.focus) { soft(x, Math.min(0.5, q * 2), draw1); continue; }
    draw1(x);
  }
  dust(x, cam, t, P);
  gradeLayer(K.mix('#ffffff', P.grade, 1));
  ctx.drawImage(TL, 0, 0);
  lights(ctx, cam, t, P);
}
function dust(x, cam, t, P) {
  if (P.dust <= 0.02) return;
  K.motes(x, t, { n: 50, y0: 300, y1: 1800, col: '#fff0d0', a: 0.4 * P.dust, r: [1.2, 3.4], rise: 6, seed: 23, sway: 60 });
}
function lights(ctx, cam, t, P) {
  // the house door, ajar: warm light from inside (his family's home)
  const od = houseDoorAt(t);
  if (od > 0.01) {
    const [dx, dy, z] = S(cam, HD_X, BASE - 90);
    K.glow(ctx, dx, dy, 220 * z, '#ffb460', (0.25 + 0.35 * P.night) * Math.min(1, od * 2));
  }
  if (P.win > 0.02) {
    for (const w of WINS) {
      if (!w.lit) continue;
      const [wx, wy, z] = S(cam, w.X, w.Y); if (wx < -100 || wx > K.W + 100) continue;
      const fl = 0.85 + 0.15 * Math.sin(t * (2 + 3 * w.k) + w.k * 9), on = P.win * K.sstep(w.k * 0.6, w.k * 0.6 + 0.3, P.win + 0.25);
      ctx.save(); ctx.globalAlpha = 0.8 * on * fl; ctx.fillStyle = '#ffc878'; ctx.fillRect(wx - (w.w / 2) * z * 0.8, wy - (w.h / 2) * z * 0.8, w.w * z * 0.8, w.h * z * 0.8); ctx.restore();
      K.glow(ctx, wx, wy, 120 * z, '#ffb25a', 0.5 * on * fl);
    }
  }
  if (P.sunA > 0.05 && P.gold > 0.05) K.glow(ctx, P.sunX * K.W, cam.hz - P.sunY * 0.6, 900, '#ffcf96', 0.18 * P.gold * P.sunA, 'lighter', 0.8);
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
// every caption is the narration of the hadith (the question, the companions' answer, the answer): at the top
function labelAt(key, t) { return [540, 450]; }

export default {
  style: 'story_court', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 930 }, hookBias: 0.08,
  endRegion: { top: 240, bottom: 1200 }, endBias: 0.25,
  scrim: 0.36, vignette: 0.5, grain: 0.045,
};
