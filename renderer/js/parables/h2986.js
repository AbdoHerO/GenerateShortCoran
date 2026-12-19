// h2986 «من لبس الحرير في الدنيا لم يلبسه في الآخرة» (‘Umar; al-Bukhari & Muslim) : STORY EPISODE for a SAYING (everyday
// situations, no named people, no claimed historical event). Built only from the hadith and its HadeethEnc explanation
// «أنه من لبس الحرير من الرجال في الدنيا لم يلبسها في الآخرة» and its benefits «تحريم لبس الحرير على الرجال» and «النهي عن
// لبس الحرير يعم لبسه وافتراشه»: men at a cloth market in the morning choose plain cotton and wool over silk.
//   0   cover: at the cloth stall, A holds up the plain white cotton garment he chose; the silk robes on the rack behind
//   1   the market lane in the morning: awnings, shops, people walking; A (worn brown robe) walks in (the narrator line)
//   2   the cloth stall: the seller greets him (hand on chest) and shows him the rack; A's hand goes to a silk robe that
//       shines in the sun                                                                   «من لبس الحرير»
//   3   closer: his hand on the silk, the sheen running over it; he lifts his hand away and lays it on his chest
//                                                                                           «في الدنيا»
//   4   he raises his palm (no) and points to the plain white cotton; the seller lifts it off the rack and hands it to
//       him; A holds it up in front of him and nods                                         «لم يلبسه في الآخرة»
//   5   close: he pays, coins into the seller's palm; both lay a hand on the chest
//   6   the bedding stall next door: another man (green robe) touches a silk cushion, declines it, takes a rolled wool
//       rug on his shoulder and pays the old seller (the benefit: the prohibition covers sitting and lying on silk too)
//   7   A walks on through the market with his folded garment
//   8   wide: the two walk out along the lane (the hadith page and the source come over this shot).
// The Hereafter is never pictured: its word stays a caption; the picture stays in this world. Never the Prophet ﷺ in any
// form (his words are captions only), nothing for Allah. Faceless adult men only; no women, no children.
// No text in this file: every string comes from render_data.
const MH = 360, GY = 300, BASE = 236, PS = 2, STEP = 0.31;
const BACK = { Y: BASE + 14, sc: 0.74 }, INSIDE = { Y: BASE - 8, sc: 0.9 };
let K, D, TL, TLX, MSK, MSKX, FZ, FZX, LO, LOX, FZ_KEY = -1;
const WALKS = {}, SPR = [], WINS = [];
let MID = [], FARP = [], CLOUD = null;

// ------------------------------------------------------------------ characters
const LOOK = {
  A: { skin: '#c69872', beard: '#2a1d15', robe: '#8c6a4a', wrap: '#f4efe4', wrapStyle: 'turban', trousers: '#4a3a2a' },                                   // the buyer: a worn brown robe
  S: { skin: '#bb8d6a', beard: '#9a948c', robe: '#6e3444', robe2: '#d8c49a', cloak: true, wrap: '#ece2c8', wrapStyle: 'ghutra', trousers: '#3a2a2e' }, // the cloth seller
  D: { skin: '#b88a66', beard: '#1e1611', robe: '#4a6a52', wrap: '#f2ede2', wrapStyle: 'cap', trousers: '#33402f' },                                      // the second buyer
  E: { skin: '#c09272', beard: '#e8e2d8', robe: '#5a5a7a', wrap: '#f0ebe0', wrapStyle: 'turban', trousers: '#3e3e50' },                                   // the old bedding seller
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
  { x0: 2900, v: 76, dir: -1, look: 1 }, { x0: 3900, v: 74, dir: -1, look: 2 }, { x0: 600, v: 70, dir: 1, look: 4 },
];
const PASS_ON = (t) => !(t >= 13.0 && t < 19.4) && !(t >= 26.6 && t < 31.8);

// ------------------------------------------------------------------ the market lane (world X)
const FACS = [
  { x0: -3200, w: 500, h: 520, col: '#d2b18a', par: 'crenel', seed: 90, wins: [[120, -390, 'arch'], [380, -390, 'arch']], door: { x: 200, w: 96, h: 186, k: 'wood', col: '#5a4a6a' } },
  { x0: -2700, w: 460, h: 540, col: '#d4b088', par: 'flat', seed: 91, wins: [[230, -430, 'lattice', 160, 120], [90, -200, 'slit']], door: { x: 280, w: 100, h: 190, k: 'wood', col: '#7a5236' } },
  { x0: -2240, w: 560, h: 500, col: '#cfa77c', par: 'round', seed: 92, kind: 'shop', goods: 'spice', open: [40, 520], openH: 280, awn: ['#8a2e2a', '#efe4cc'], wins: [[280, -420, 'arch']] },
  { x0: -1680, w: 400, h: 580, col: '#dcc09a', par: 'crenel', seed: 93, wins: [[200, -450, 'lattice', 160, 130], [80, -200, 'slit'], [320, -200, 'slit']], door: { x: 150, w: 100, h: 190, k: 'wood', col: '#6d4a30' } },
  { x0: -1280, w: 560, h: 520, col: '#caa47e', par: 'flat', seed: 94, kind: 'shop', goods: 'copper', open: [40, 520], openH: 290, awn: ['#3a6a3a', '#efe4cc'], wins: [[150, -440, 'arch'], [410, -440, 'arch']] },
  { x0: -720, w: 380, h: 480, col: '#d8c4a0', par: 'crenel', seed: 95, wins: [[190, -380, 'lattice', 130, 100]], door: { x: 140, w: 100, h: 190, k: 'wood', col: '#3f5e7a' } },
  { x0: -340, w: 300, h: 450, col: '#cfae86', par: 'round', seed: 96, wins: [[150, -330, 'arch']], door: { x: 100, w: 96, h: 184, k: 'wood', col: '#6d4a30' } },
  { x0: -40, w: 600, h: 560, col: '#d9bc98', par: 'crenel', seed: 97, kind: 'shop', goods: 'cloth', open: [40, 560], openH: 300, awn: ['#2f5a6a', '#f2e8d0'], wins: [[300, -470, 'lattice', 180, 120]] },
  { x0: 560, w: 440, h: 500, col: '#d6b48e', par: 'flat', seed: 98, wins: [[110, -360, 'arch'], [330, -360, 'arch']], door: { x: 180, w: 100, h: 190, k: 'wood', col: '#7a5236' } },
  { x0: 1000, w: 560, h: 520, col: '#cba882', par: 'round', seed: 99, kind: 'shop', goods: 'bedding', open: [40, 520], openH: 280, awn: ['#a8382e', '#efe4cc'], wins: [[280, -440, 'lattice', 150, 110]] },
  { x0: 1560, w: 460, h: 560, col: '#d6b48e', par: 'crenel', seed: 100, wins: [[110, -400, 'arch'], [350, -400, 'arch']], door: { x: 180, w: 100, h: 190, k: 'wood', col: '#6a4a2c' } },
  { x0: 2020, w: 560, h: 500, col: '#cfa985', par: 'flat', seed: 101, kind: 'shop', goods: 'copper', open: [40, 520], openH: 280, awn: ['#b8862e', '#efe4cc'], wins: [[280, -420, 'arch']] },
  { x0: 2580, w: 460, h: 520, col: '#d2b08a', par: 'round', seed: 102, wins: [[110, -380, 'square'], [330, -380, 'square']], door: { x: 180, w: 100, h: 190, k: 'wood', col: '#7a5236' } },
  { x0: 3040, w: 560, h: 500, col: '#d4b088', par: 'crenel', seed: 103, kind: 'shop', goods: 'spice', open: [40, 520], openH: 280, awn: ['#2f5a6a', '#efe4cc'], wins: [[280, -420, 'arch']] },
  { x0: 3600, w: 480, h: 540, col: '#cfa77c', par: 'flat', seed: 104, wins: [[240, -430, 'lattice', 160, 120], [90, -200, 'slit']], door: { x: 300, w: 100, h: 190, k: 'wood', col: '#5a4a6a' } },
  { x0: 4080, w: 500, h: 500, col: '#dcc09a', par: 'round', seed: 105, wins: [[120, -380, 'arch'], [380, -380, 'arch']], door: { x: 210, w: 96, h: 186, k: 'wood', col: '#6d4a30' } },
];
const SHOPS = FACS.filter((f) => f.kind === 'shop');
// the garment rack in front of the cloth shop: two silk robes, a plain white cotton garment, an undyed wool cloak
const RACK = { x0: -96, x1: 236, Y: GY - 16, h: 0.66 * MH };
const GARMS = [
  { X: -42, kind: 'silk', col: '#a8202e', hi: '#ffb0a0', trim: '#e8b04a' },
  { X: 30, kind: 'silk', col: '#17675a', hi: '#a8f0d8', trim: '#e8c060' },
  { X: 110, kind: 'cotton', col: '#f3efe4' },
  { X: 182, kind: 'wool', col: '#b49670' },
];
const COTTON = GARMS[2];
// the bedding stall: a silk cushion on a low bench, rolled wool rugs on the ground
const BENCH = { x0: 1150, x1: 1262, Y: GY - 22, h: 0.15 * MH };
const RUGS = [{ X: 1318, Y: GY - 26, c: ['#8a4a2a', '#e0cfa8', '#3a5a6a'] }, { X: 1362, Y: GY - 30, c: ['#6a3a2a', '#d8b878', '#2e4a3a'] }, { X: 1340, Y: GY - 18, c: ['#9a6a3a', '#efe2c4', '#7a2e2a'] }];
const TAKEN_RUG = 2;

// ------------------------------------------------------------------ time of day: a market morning; late morning at the end
const TOD = {
  morning: { top: '#5d84b6', mid: '#9cbad2', low: '#efd6b0', hor: '#f6c690', far: '#9aa2b6', mid1: '#b49a82', hazeC: '#f2d2aa', hazeA: 0.4, ground: '#d6b48c', groundD: '#9c7a5a',
    grade: '#fff0dc', win: 0, dir: -1, rim: '#ffd8a0', rimA: 0.6, sunX: 0.1, sunY: 1380, dust: 0.25 },
  late: { top: '#4f7bb4', mid: '#94b6d4', low: '#e6dcc4', hor: '#f0d2a4', far: '#a0a8ba', mid1: '#b8a08a', hazeC: '#eedcbc', hazeA: 0.34, ground: '#d8b88f', groundD: '#9e7d5c',
    grade: '#fff4e4', win: 0, dir: -1, rim: '#ffe0b0', rimA: 0.5, sunX: 0.16, sunY: 1450, dust: 0.2 },
  after: { top: '#5980b2', mid: '#a3bacb', low: '#eed4a6', hor: '#f2c084', far: '#a39aa8', mid1: '#b0947a', hazeC: '#f0c890', hazeA: 0.5, ground: '#d4ad80', groundD: '#9a7553',
    grade: '#ffe4c0', win: 0, dir: 1, rim: '#ffc98a', rimA: 0.6, sunX: 0.9, sunY: 1720, dust: 0.45 },
};
const DAYKF = [[0, TOD.morning], [31.6, TOD.morning], [31.61, TOD.late], [44.8, TOD.late], [57, TOD.after]];
function tod(t) { return K.palAt(t, DAYKF); }

// ------------------------------------------------------------------ shots
const look = (X, Y, z, sy, sx = 540, extra = {}) => ({ x: X, y: Y, z, hy: sy, cx: sx, ...extra });
const kk = (t, kf) => K.keys(t, kf, K.ease.inOutSine);
const SHOTS = [
  // 0 cover: A holds up the white cotton garment (a slowed moment of shot 4)
  { a: 0, b: 1.0, cam: (t) => look(K.lerp(40, 46, t), GY - 0.55 * MH, K.lerp(1.78, 1.8, t), 1330) },
  // 1 the market lane in the morning; A walks in (travelling)
  { a: 1.0, b: 7.0, fade: 0.9, cam: (t) => look(kk(t, [[1, -1150], [7, -400]]), GY, kk(t, [[1, 0.8], [7, 0.94]]), kk(t, [[1, 1660], [7, 1630]])) },
  // 2 the cloth stall, two-shot: the greeting, the rack, his hand goes to the silk
  { a: 7.0, b: 13.0, fade: 0.6, cam: (t) => look(kk(t, [[7, 30], [13, 0]]), GY - 0.45 * MH, kk(t, [[7, 1.38], [13, 1.5]]), 1330) },
  // 3 closer on A and the silk robe (the street soft behind)
  { a: 13.0, b: 19.2, cam: (t) => look(K.lerp(-62, -70, K.prog(t, 13, 19.2)), GY - 0.62 * MH, K.lerp(2.45, 2.62, K.ease.inOutSine(K.prog(t, 13, 19.2))), 1120, 540, { dof: 1 }) },
  // 4 two-shot: no to the silk; the cotton handed over, held up
  { a: 19.2, b: 26.6, cam: (t) => look(kk(t, [[19.2, 70], [26.6, 58]]), GY - 0.5 * MH, kk(t, [[19.2, 1.6], [26.6, 1.74]]), 1260) },
  // 5 close: the payment
  { a: 26.6, b: 31.6, cam: (t) => look(K.lerp(96, 100, K.prog(t, 26.6, 31.6)), GY - 0.56 * MH, K.lerp(2.12, 2.24, K.ease.inOutSine(K.prog(t, 26.6, 31.6))), 1200, 540, { dof: 1 }) },
  // 6 the bedding stall: the silk cushion declined, the wool rug taken and paid for
  { a: 31.6, b: 39.4, fade: 0.7, cam: (t) => look(kk(t, [[31.6, 1250], [39.4, 1280]]), GY - 0.45 * MH, kk(t, [[31.6, 1.48], [39.4, 1.62]]), 1320) },
  // 7 A walks on through the market (travelling)
  { a: 39.4, b: 44.8, fade: 0.4, cam: (t) => look(wX('A', t) + 150, GY - 0.3 * MH, 1.12, 1460) },
  // 8 wide, rising: the two walk out along the lane (the hadith page and the source come over this shot)
  { a: 44.8, b: 1e9, fade: 0.9, cam: (t) => look(kk(t, [[44.8, 1000], [57, 2950]]), GY, kk(t, [[44.8, 1.0], [57, 0.74]]), kk(t, [[44.8, 1560], [57, 1720]])) },
];
function shotAt(t) { for (let i = SHOTS.length - 1; i >= 0; i--) if (t >= SHOTS[i].a) return i; return 0; }
function camOf(i, t) { const c = SHOTS[i].cam(t); c.hz = c.hy + (-40 - c.y) * c.z; return c; }
function camAt(t) { return camOf(shotAt(t), t); }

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
  let X = -4000, i = 0;
  while (X < 5200) {
    const r = K.rnd(i, 3);
    let type = r < 0.55 ? 'house' : r < 0.8 ? 'palm' : 'house2';
    if (i === 12 || i === 34) type = 'minaret';
    if (i === 7 || i === 23) type = 'dome';
    const w = type === 'palm' ? 60 : type === 'minaret' ? 230 : K.rr(i, 4, 140, 260);
    MID.push({ X, w, h: type === 'palm' ? K.rr(i, 5, 260, 380) : type === 'minaret' ? 150 : K.rr(i, 5, 120, 300), type, k: K.rr(i, 6, -0.07, 0.07), i });
    X += type === 'palm' ? K.rr(i, 7, 50, 140) : w * K.rr(i, 8, 0.75, 1.05);
    i++;
  }
  {
    const [c, x] = K.mk(2400, 820);
    for (let i = 0; i < 13; i++) {
      const cx = K.rnd(i, 711) * 2400, cy = 140 + Math.pow(K.rnd(i, 712), 0.8) * 600, L = 260 + K.rnd(i, 713) * 520, T = 26 + K.rnd(i, 714) * 40 * (cy / 820 + 0.4);
      for (let k = 0; k < 60; k++) {
        const u = K.rnd(i * 97 + k, 705) - 0.5, v = K.rnd(i * 97 + k, 706), dx = u * L, bump = Math.cos(u * Math.PI) * T;
        const yy = cy - v * bump, col = K.mix('#c3cddd', '#fffaf2', Math.pow(v, 0.7));
        for (const ox of [0, 2400, -2400]) K.dab(x, cx + dx + ox, yy, 50 + K.rnd(i * 97 + k, 707) * 140 * Math.cos(u * 2.6), 6 + 14 * K.rnd(i * 97 + k, 708), (K.rnd(i * 97 + k, 709) - 0.5) * 0.06, col, 0.35, i * 1000 + k, 4);
      }
    }
    CLOUD = c;
  }
  for (let j = 0; j < 80; j++) FARP.push({ X: -3600 + j * 150 + K.rr(j, 9, -40, 40), h: K.rr(j, 10, 70, 140), i: j });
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
    for (let k = 0; k < 4; k++) { x.fillStyle = ['#e9dfc8', '#2f5d8a', '#c8b08a', '#3d7a5a'][k]; x.fillRect(o0 + 30 + k * 120, -oh + 6, 70, 70 + 20 * (k % 2)); }
  } else if (g === 'bedding') {
    // striped woven rugs hanging at the back of the shop
    for (let k = 0; k < 4; k++) {
      const rx = o0 + 24 + k * 122, rw = 92, rh = 80 + 14 * (k % 2);
      x.fillStyle = ['#8a3a2a', '#3a5a6a', '#9a6a3a', '#5a3a4a'][k]; x.fillRect(rx, -oh + 6, rw, rh);
      for (let s = 0; s < 6; s++) { x.fillStyle = ['#e8d8b0', '#c8a060', '#2e4a3a'][(s + k) % 3]; x.fillRect(rx, -oh + 14 + s * (rh - 12) / 6, rw, 5); }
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
function turn(t, a, from, to, d = 0.3) {
  if (t <= a) return from; if (t >= a + d) return to;
  const u = (t - a) / d, f = K.lerp(from, to, (1 - Math.cos(Math.PI * u)) / 2);
  return Math.sign(f || to) * Math.max(0.14, Math.abs(f));
}
function toLocal(a, X, Y) { const s = MH * (a.sc || 1), f = Math.sign(a.facing) || 1; return [((X - a.X) / s) * f, (Y - a.Y) / s]; }
function passerState(p, t, row) {
  const sc = row.sc, X = p.x0 + p.dir * p.v * t;
  return { X, Y: row.Y, sc, facing: p.dir, look: PASS_LOOKS[p.look], pose: K.walkPose((p.v * Math.max(0, t)) / (MH * sc), { lean: 0.04 }), passer: true };
}
function keeper(t, X, ph, lk) {
  const a = { who: 'K', X, Y: INSIDE.Y, sc: INSIDE.sc, facing: ph > 0.5 ? 1 : -1, look: PASS_LOOKS[lk], on: true, keeper: true };
  const cyc = ((t + ph * 3) % 3.4) / 3.4, up = Math.sin(Math.PI * K.clamp(cyc / 0.7));
  a.pose = K.standPose({ lean: 0.02, hands: [mixP([0.08, -0.5], [0.18, -0.78], up * 0.6), mixP([0.12, -0.55], [0.26, -0.86], up)], headTilt: -0.1 * up + breathe(t, ph) });
  return a;
}
function S(cam, X, Y, p = 1) { return K.proj(cam, X, Y, p); }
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
function gradeLayer(col) {
  MSKX.globalCompositeOperation = 'copy'; MSKX.drawImage(TL, 0, 0);
  TLX.globalCompositeOperation = 'multiply'; TLX.fillStyle = col; TLX.fillRect(0, 0, K.W, K.H);
  TLX.globalCompositeOperation = 'destination-in'; TLX.drawImage(MSK, 0, 0);
  TLX.globalCompositeOperation = 'source-over';
}


// ------------------------------------------------------------------ actors
const REST = [[-0.02, -0.5], [0.02, -0.49]];
const CHEST = [0.06, -0.66];
const RUGHAND = [0.07, -0.85];
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const breathe = (t, ph = 0) => 0.004 * Math.sin(t * 1.9 + ph);
const storyT = (t) => (t < 1.0 ? 25.3 + 0.12 * t : t);     // the cover: a slowed moment of shot 4
const GIVE = [92, GY - 0.66 * MH], PAY = [98, GY - 0.5 * MH], PAYE = [1335, GY - 0.48 * MH];
const CUSH = { X: 1182, w: 0.2 * MH, h: 0.08 * MH }, CUSH2 = { X: 1236, w: 0.17 * MH, h: 0.07 * MH };
const KEEPERS = [[-2000, 0.2, 1], [-1050, 0.7, 4], [2250, 0.4, 0], [3280, 0.6, 3]];
// a short walk from X0 to X1 between t0 and t1 (sets a.X; returns true while walking, with the walking pose)
function shuffle(a, t, t0, t1, X0, X1) {
  if (t <= t0) { a.X = X0; return false; }
  if (t >= t1) { a.X = X1; return false; }
  a.X = K.lerp(X0, X1, io(t, t0, t1));
  a.pose = K.walkPose(Math.abs(a.X - X0) / (MH * (a.sc || 1)), { lean: 0.04 });
  return true;
}
// A: the buyer (worn brown robe, white turban, short black beard)
function stateA(t0) {
  const t = storyT(t0);
  const a = { who: 'A', X: -118, Y: GY + 10, sc: 1, facing: 1, look: LOOK.A, on: true };
  const ws = walkState('A', t);
  if (t < 8.0 || t >= 39.8) {
    a.X = ws.X; a.pose = ws.walking ? K.walkPose(ws.walking.dist, { lean: 0.05 }) : K.standPose({ hands: REST, headTilt: breathe(t) });
    if (t >= 39.8) { a.folded = 'arm'; a.pose.hands[0] = [0.03, -0.56]; }
    return a;
  }
  if (shuffle(a, t, 23.0, 23.8, -118, -10)) return a;
  let lean = 0.02, head = breathe(t), hf = REST[0], hn = REST[1];
  // the greeting, then he points to the rack
  const greet = pulse(t, 8.3, 8.6, 9.0, 9.3); hn = mixP(hn, CHEST, greet); head += 0.08 * greet;
  const point = pulse(t, 9.3, 9.6, 9.9, 10.2); hn = mixP(hn, [0.28, -0.6], point);
  // his hand goes to the silk robe and stays on it, a slow touch along the cloth; his head bent to it
  const silk = io(t, 10.2, 10.7) * (1 - io(t, 16.3, 16.9));
  const sp = toLocal(a, GARMS[0].X - 10 + 7 * Math.sin((t - 10.7) * 1.3) * K.sstep(10.7, 11.4, t), RACK.Y - RACK.h + 0.2 * MH);
  hn = mixP(hn, sp, silk); head += 0.12 * silk; lean += 0.03 * silk;
  // then his hand on his chest, his head lowered: he thinks
  const chest = io(t, 16.6, 17.2) * (1 - io(t, 19.6, 19.9)); hn = mixP(hn, CHEST, chest); head += 0.1 * chest;
  // no: the palm raised toward the silk, a small shake of the head
  const no = pulse(t, 19.8, 20.2, 20.9, 21.2); hn = mixP(hn, [0.21, -0.74], no); head += 0.05 * Math.sin((t - 19.9) * 13) * no;
  // he points to the plain white cotton garment
  const pc = pulse(t, 21.2, 21.6, 22.2, 22.6); hn = mixP(hn, toLocal(a, COTTON.X, RACK.Y - RACK.h + 0.22 * MH), pc);
  // he takes it with both hands, holds it up before him and nods; then it lies folded over his arm
  if (t > 23.8 && t < 26.7) {
    const take = io(t, 23.85, 24.25), up = io(t, 24.35, 24.8) * (1 - io(t, 26.2, 26.6)), tp = toLocal(a, GIVE[0], GIVE[1]);
    hf = mixP(hf, [tp[0] - 0.035, tp[1]], take); hn = mixP(hn, tp, take);
    hf = mixP(hf, [0.16, -0.8], up); hn = mixP(hn, [0.205, -0.8], up);
    hf = mixP(hf, [0.05, -0.53], io(t, 26.2, 26.6)); hn = mixP(hn, REST[1], io(t, 26.2, 26.6));
    head += 0.07 * pulse(t, 25.3, 25.45, 25.55, 25.7) + 0.07 * pulse(t, 25.75, 25.9, 26.0, 26.15) - 0.03 * up;
  }
  if (t >= 24.25 && t < 26.45) a.garment = { g: COTTON };
  if (t >= 26.45) { a.folded = 'hand'; hf = [0.05, -0.53]; }
  // he pays: his hand to his belt, then the coins into the seller's palm; then his hand on his chest
  const purse = pulse(t, 27.3, 27.6, 27.7, 28.0), pay = pulse(t, 27.9, 28.35, 28.7, 29.0);
  hn = mixP(hn, [0.03, -0.47], purse); hn = mixP(hn, toLocal(a, PAY[0], PAY[1]), pay);
  if (t > 27.75 && t < 28.62) a.coins = true;
  const th = pulse(t, 29.3, 29.7, 30.4, 30.8); hn = mixP(hn, CHEST, th); head += 0.1 * th;
  a.pose = K.standPose({ lean, hands: [hf, hn], headTilt: head });
  return a;
}
// S: the cloth seller (maroon robe, sand cloak, grey beard), beside his rack
function stateS(t0) {
  const t = storyT(t0);
  const a = { who: 'S', X: 285, Y: GY - 30, sc: 0.98, facing: -1, look: LOOK.S, on: true };
  if (shuffle(a, t, 21.9, 22.5, 285, 205)) return a;
  let lean = 0.02, head = breathe(t, 1), hf = REST[0], hn = REST[1];
  const greet = pulse(t, 8.2, 8.5, 9.1, 9.4); hn = mixP(hn, CHEST, greet); head += 0.08 * greet;
  const show = pulse(t, 9.6, 10.0, 10.8, 11.2); hn = mixP(hn, [0.27, -0.58], show);
  head += 0.07 * pulse(t, 20.9, 21.05, 21.2, 21.4) + 0.07 * pulse(t, 21.8, 21.95, 22.0, 22.2);
  // he lifts the cotton garment off the rack and holds it out to A
  if (t > 22.5 && t < 24.8) {
    const reach = io(t, 22.5, 22.9), lift = io(t, 22.9, 23.3), hold = io(t, 23.3, 23.85), rel = io(t, 24.25, 24.7);
    const top = toLocal(a, COTTON.X, RACK.Y - RACK.h + 6), up = toLocal(a, COTTON.X + 8, RACK.Y - RACK.h - 26), out = toLocal(a, GIVE[0] + 6, GIVE[1]);
    let p = mixP(hn, top, reach); p = mixP(p, up, lift); p = mixP(p, out, hold); p = mixP(p, REST[1], rel);
    hn = p; hf = mixP(hf, [out[0] - 0.04, out[1]], hold * (1 - rel));
  }
  if (t >= 22.95 && t < 24.25) a.garment = { g: COTTON };
  // the coins in his palm, then his hand on his chest
  const palm = pulse(t, 27.7, 28.1, 28.8, 29.1); hn = mixP(hn, toLocal(a, PAY[0] + 14, PAY[1] + 10), palm);
  const th = pulse(t, 29.0, 29.4, 30.2, 30.6); hn = mixP(hn, CHEST, th); head += 0.1 * th;
  a.pose = K.standPose({ lean, hands: [hf, hn], headTilt: head });
  return a;
}
// D: the second buyer (green robe, white cap), at the bedding stall
function stateD(t) {
  const a = { who: 'D', X: 1100, Y: GY + 12, sc: 1, facing: 1, look: LOOK.D, on: true };
  if (t >= 45.6) {
    const ws = walkState('D', t); a.X = ws.X;
    a.pose = ws.walking ? K.walkPose(ws.walking.dist, { lean: 0.05 }) : K.standPose({});
    a.pose.hands[1] = RUGHAND; a.rug = 'shoulder';
    return a;
  }
  const carry = t >= 37.45;
  if (shuffle(a, t, 35.8, 36.4, 1100, 1230)) return a;
  let lean = 0.02, head = breathe(t, 2), hf = REST[0], hn = REST[1];
  // his hand on the silk cushion, then away; the palm raised: no
  const cu = io(t, 32.4, 33.0) * (1 - io(t, 34.6, 35.1));
  hn = mixP(hn, toLocal(a, CUSH.X - 8 + 9 * Math.sin((t - 33) * 1.4) * K.sstep(33.0, 33.5, t), BENCH.Y - BENCH.h - 0.05 * MH), cu);
  lean += 0.3 * cu; head += 0.12 * cu;
  const no = pulse(t, 35.0, 35.3, 35.55, 35.8); hn = mixP(hn, [0.21, -0.74], no); head += 0.05 * Math.sin((t - 35) * 13) * no;
  // he bends to the rolled wool rugs, lifts one onto his shoulder
  const R = RUGS[TAKEN_RUG], rp = toLocal(a, R.X - 14, R.Y - 0.04 * MH);
  const bend = io(t, 36.45, 36.95) * (1 - io(t, 36.95, 37.45)), sh = io(t, 36.95, 37.45);
  hn = mixP(hn, rp, bend); hf = mixP(hf, [rp[0] - 0.06, rp[1]], bend); lean += 0.55 * bend; head += 0.15 * bend;
  hn = mixP(hn, RUGHAND, sh);
  if (t >= 36.9) a.rug = carry ? 'shoulder' : 'hand';
  // he pays the old seller with his other hand, and nods
  const pay = pulse(t, 37.75, 38.05, 38.3, 38.6); hf = mixP(hf, toLocal(a, PAYE[0], PAYE[1]), pay);
  if (t > 37.85 && t < 38.27) a.coinsFar = true;
  head += 0.08 * pulse(t, 38.8, 38.95, 39.05, 39.25);
  a.pose = K.standPose({ lean, hands: [hf, hn], headTilt: head });
  return a;
}
// E: the old bedding seller (blue-grey robe, white beard)
function stateE(t) {
  const a = { who: 'E', X: 1440, Y: GY - 24, sc: 0.98, facing: -1, look: LOOK.E, on: true };
  let head = breathe(t, 3), hn = REST[1];
  const greet = pulse(t, 31.9, 32.2, 32.8, 33.1); hn = mixP(hn, CHEST, greet); head += 0.08 * greet;
  head += 0.07 * pulse(t, 35.3, 35.45, 35.55, 35.7);
  const palm = pulse(t, 37.6, 37.95, 38.4, 38.7); hn = mixP(hn, toLocal(a, PAYE[0] + 12, PAYE[1] + 10), palm);
  const th = pulse(t, 38.6, 38.95, 39.6, 39.9); hn = mixP(hn, CHEST, th); head += 0.1 * th;
  a.pose = K.standPose({ lean: 0.03, hands: [REST[0], hn], headTilt: head });
  return a;
}

// ------------------------------------------------------------------ props
function lightOf(P, a) {
  return { dir: P.dir, rim: P.rim, rimA: P.rimA * (a.passer || a.keeper ? 0.7 : 1), key: '#fff0d8', keyA: 0.2, amb: '#3a2c3c', ambA: a.passer || a.keeper ? 0.1 : 0.03, tex: 0.12, shadow: '#1c1220' };
}
// a garment hanging from its top centre (x, y), facing the camera; h = its length in px
function garmentShape(ctx, x, y, h, g, t, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  const path = () => {
    ctx.beginPath();
    ctx.moveTo(-0.085 * h, 0);
    ctx.quadraticCurveTo(-0.2 * h, 0.008 * h, -0.235 * h, 0.05 * h);
    ctx.lineTo(-0.35 * h, 0.4 * h); ctx.lineTo(-0.26 * h, 0.43 * h); ctx.lineTo(-0.195 * h, 0.23 * h);
    ctx.quadraticCurveTo(-0.215 * h, 0.62 * h, -0.25 * h, h);
    ctx.quadraticCurveTo(0, 1.03 * h, 0.25 * h, h);
    ctx.quadraticCurveTo(0.215 * h, 0.62 * h, 0.195 * h, 0.23 * h);
    ctx.lineTo(0.26 * h, 0.43 * h); ctx.lineTo(0.35 * h, 0.4 * h); ctx.lineTo(0.235 * h, 0.05 * h);
    ctx.quadraticCurveTo(0.2 * h, 0.008 * h, 0.085 * h, 0);
    ctx.quadraticCurveTo(0, 0.07 * h, -0.085 * h, 0);
    ctx.closePath();
  };
  ctx.save(); ctx.globalAlpha = 0.3; ctx.translate(0.03 * h, 0.03 * h); path(); ctx.fillStyle = '#1a1010'; ctx.fill(); ctx.restore();
  const g0 = ctx.createLinearGradient(-0.3 * h, 0, 0.3 * h, 0);
  if (g.kind === 'silk') { g0.addColorStop(0, K.shade(g.col, 0.12)); g0.addColorStop(0.5, g.col); g0.addColorStop(1, K.shade(g.col, -0.3)); }
  else { g0.addColorStop(0, K.shade(g.col, 0.05)); g0.addColorStop(0.55, g.col); g0.addColorStop(1, K.shade(g.col, -0.16)); }
  path(); ctx.fillStyle = g0; ctx.fill();
  ctx.save(); path(); ctx.clip();
  // the folds
  ctx.strokeStyle = K.rgba('#000000', g.kind === 'silk' ? 0.2 : 0.1); ctx.lineWidth = 0.014 * h; ctx.lineCap = 'round';
  for (const u of [-0.12, -0.03, 0.07, 0.15]) { ctx.beginPath(); ctx.moveTo(u * h, 0.25 * h); ctx.quadraticCurveTo((u + 0.02) * h, 0.62 * h, (u * 1.25) * h, h); ctx.stroke(); }
  if (g.kind === 'silk') {
    // the sheen: a band of light runs over the silk as it moves
    ctx.globalCompositeOperation = 'lighter';
    for (const [sp, a, wd] of [[0.3, 0.5, 0.16], [0.21, 0.28, 0.1]]) {
      const u = (((t * sp + g.X * 0.0037) % 1.5) + 1.5) % 1.5 - 0.25, cx = K.lerp(-0.5, 0.5, u) * h;
      const gg = ctx.createLinearGradient(cx - wd * h, -0.2 * h, cx + wd * h + 0.3 * h, h);
      gg.addColorStop(0, K.rgba(g.hi, 0)); gg.addColorStop(0.45, K.rgba(g.hi, a)); gg.addColorStop(0.55, K.rgba('#ffffff', a * 0.8)); gg.addColorStop(1, K.rgba(g.hi, 0));
      ctx.fillStyle = gg; ctx.fillRect(-0.5 * h, -0.1 * h, h, 1.2 * h);
    }
    ctx.globalCompositeOperation = 'source-over';
    // gold embroidery at the neck and the cuffs
    ctx.strokeStyle = g.trim; ctx.lineWidth = 0.018 * h;
    ctx.beginPath(); ctx.moveTo(-0.085 * h, 0.01 * h); ctx.quadraticCurveTo(0, 0.09 * h, 0.085 * h, 0.01 * h); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 0.06 * h); ctx.lineTo(0, 0.3 * h); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-0.34 * h, 0.39 * h); ctx.lineTo(-0.265 * h, 0.415 * h); ctx.moveTo(0.34 * h, 0.39 * h); ctx.lineTo(0.265 * h, 0.415 * h); ctx.stroke();
  } else if (g.kind === 'wool') {
    ctx.fillStyle = K.rgba('#5a4028', 0.18);
    for (let i = 0; i < 60; i++) { ctx.beginPath(); ctx.arc((K.rnd(i, 71) - 0.5) * 0.6 * h, K.rnd(i, 72) * h, 0.006 * h, 0, K.TAU); ctx.fill(); }
    ctx.fillStyle = K.rgba('#6a4a2c', 0.5); ctx.fillRect(-0.5 * h, 0.9 * h, h, 0.04 * h);
  } else {
    ctx.strokeStyle = K.rgba('#8a7a60', 0.12); ctx.lineWidth = 0.004 * h;
    for (let u = -0.3; u < 0.3; u += 0.025) { ctx.beginPath(); ctx.moveTo(u * h, 0); ctx.lineTo(u * h, h); ctx.stroke(); }
  }
  ctx.restore();
  ctx.fillStyle = K.rgba('#2a1a14', 0.55); ctx.beginPath(); ctx.ellipse(0, 0.012 * h, 0.06 * h, 0.025 * h, 0, 0, K.TAU); ctx.fill();
  ctx.restore();
}
// the rack: two posts, the pole, the garments on their hooks (the cotton one is gone once the seller lifts it)
function rack(x, cam, t) {
  const [x0, yT, z] = S(cam, RACK.x0, RACK.Y - RACK.h), [x1, yB] = S(cam, RACK.x1, RACK.Y);
  if (x1 < -200 || x0 > K.W + 200) return;
  x.fillStyle = '#6a4428';
  for (const px of [x0, x1]) { x.fillRect(px - 5 * z, yT - 6 * z, 10 * z, yB - yT + 6 * z); x.fillRect(px - 22 * z, yB - 6 * z, 44 * z, 8 * z); }
  x.fillStyle = '#8a5a34'; x.fillRect(x0 - 10 * z, yT - 8 * z, x1 - x0 + 20 * z, 9 * z);
  const L = 0.5 * MH * z;
  GARMS.forEach((g, i) => {
    if (g === COTTON && t >= 22.95) return;
    const [gx, gy] = S(cam, g.X, RACK.Y - RACK.h + 8);
    const touch = i === 0 ? K.sstep(10.6, 11.0, t) * (1 - K.sstep(16.3, 16.9, t)) : 0;
    const sway = 0.02 * Math.sin(t * 0.9 + i * 1.7) + 0.035 * touch * Math.sin((t - 10.7) * 2.6);
    x.strokeStyle = '#3a2a1a'; x.lineWidth = Math.max(1, 2.4 * z); x.beginPath(); x.moveTo(gx, yT - 4 * z); x.lineTo(gx, gy + 2 * z); x.stroke();
    garmentShape(x, gx, gy, L, g, t, sway);
  });
}
// the bedding stall's bench with the silk cushion and a wool one
function cushion(x, cx, cy, w, h, silk, t) {
  x.save(); x.translate(cx, cy);
  const col = silk ? '#a62436' : '#c8b08a';
  x.globalAlpha = 0.3; x.fillStyle = '#1a1010'; x.beginPath(); x.ellipse(0.06 * w, 0.05 * h, w * 0.55, h * 0.35, 0, 0, K.TAU); x.fill(); x.globalAlpha = 1;
  const g = x.createLinearGradient(0, -h, 0, 0); g.addColorStop(0, K.shade(col, 0.12)); g.addColorStop(1, K.shade(col, -0.22));
  x.fillStyle = g; x.beginPath(); x.moveTo(-w / 2, 0); x.quadraticCurveTo(-w / 2 - 0.04 * w, -h / 2, -w / 2 + 0.02 * w, -h);
  x.quadraticCurveTo(0, -h - 0.12 * h, w / 2 - 0.02 * w, -h); x.quadraticCurveTo(w / 2 + 0.04 * w, -h / 2, w / 2, 0); x.quadraticCurveTo(0, 0.1 * h, -w / 2, 0); x.closePath(); x.fill();
  if (silk) {
    x.save(); x.clip(); x.globalCompositeOperation = 'lighter';
    const u = ((t * 0.34) % 1.5) - 0.25, sx = K.lerp(-0.7, 0.7, u) * w;
    const sg = x.createLinearGradient(sx - 0.2 * w, -h, sx + 0.25 * w, 0); sg.addColorStop(0, K.rgba('#ffc0b0', 0)); sg.addColorStop(0.5, K.rgba('#ffe8e0', 0.55)); sg.addColorStop(1, K.rgba('#ffc0b0', 0));
    x.fillStyle = sg; x.fillRect(-w, -1.3 * h, 2 * w, 1.5 * h); x.restore();
    x.strokeStyle = '#e8b04a'; x.lineWidth = 0.06 * h; x.beginPath(); x.ellipse(0, -h / 2, w * 0.28, h * 0.28, 0, 0, K.TAU); x.stroke();
    x.fillStyle = '#e8b04a'; for (const sx of [-1, 1]) { x.beginPath(); x.ellipse(sx * w * 0.5, -0.05 * h, 0.04 * w, 0.18 * h, 0, 0, K.TAU); x.fill(); }
  } else {
    x.strokeStyle = K.rgba('#6a4a2c', 0.45); x.lineWidth = 0.05 * h;
    for (const k of [-0.25, 0, 0.25]) { x.beginPath(); x.moveTo(k * w, -h * 0.95); x.lineTo(k * w, -h * 0.08); x.stroke(); }
  }
  x.restore();
}
function bench(x, cam, t) {
  const [x0, yT, z] = S(cam, BENCH.x0, BENCH.Y - BENCH.h), [x1, yB] = S(cam, BENCH.x1, BENCH.Y);
  if (x1 < -200 || x0 > K.W + 200) return;
  x.fillStyle = '#7a5234'; x.fillRect(x0, yT, x1 - x0, yB - yT);
  x.fillStyle = '#946642'; x.fillRect(x0 - 5 * z, yT - 5 * z, x1 - x0 + 10 * z, 9 * z);
  x.strokeStyle = K.rgba('#3a2414', 0.4); x.lineWidth = 2 * z; for (let k = 1; k < 4; k++) { const u = x0 + ((x1 - x0) * k) / 4; x.beginPath(); x.moveTo(u, yT + 6 * z); x.lineTo(u, yB); x.stroke(); }
  const [c1x, cy] = S(cam, CUSH.X, BENCH.Y - BENCH.h - 2), [c2x] = S(cam, CUSH2.X, 0);
  cushion(x, c2x, cy, CUSH2.w * z, CUSH2.h * z, false, t);
  cushion(x, c1x, cy, CUSH.w * z, CUSH.h * z, true, t);
}
// a rolled wool rug: (x, y) its middle, len and r in px, rot (radians)
function rugRoll(x, cx, cy, len, r, cols, rot = 0) {
  x.save(); x.translate(cx, cy); x.rotate(rot);
  x.fillStyle = cols[0]; x.beginPath(); x.roundRect(-len / 2, -r, len, 2 * r, r); x.fill();
  for (let k = 0; k < 7; k++) { x.fillStyle = cols[1 + (k % 2)]; x.fillRect(-len / 2 + r + k * (len - 2 * r) / 7, -r, (len - 2 * r) / 14, 2 * r); }
  const g = x.createLinearGradient(0, -r, 0, r); g.addColorStop(0, K.rgba('#ffffff', 0.18)); g.addColorStop(0.5, K.rgba('#000000', 0)); g.addColorStop(1, K.rgba('#000000', 0.32));
  x.fillStyle = g; x.beginPath(); x.roundRect(-len / 2, -r, len, 2 * r, r); x.fill();
  x.fillStyle = K.shade(cols[0], -0.2); x.beginPath(); x.ellipse(len / 2 - r * 0.4, 0, r * 0.4, r * 0.92, 0, 0, K.TAU); x.fill();
  x.strokeStyle = K.rgba(cols[1], 0.8); x.lineWidth = r * 0.12; x.beginPath(); x.arc(len / 2 - r * 0.4, 0, r * 0.45, 0, 5); x.stroke();
  x.restore();
}
function rugs(x, cam, t) {
  RUGS.forEach((R, i) => {
    if (i === TAKEN_RUG && t >= 36.9 && t < 45.6) return;
    if (i === TAKEN_RUG && t >= 45.6) return;
    const [rx, ry, z] = S(cam, R.X, R.Y); if (rx < -300 || rx > K.W + 300) return;
    const r = 0.05 * MH * z, lift = i === TAKEN_RUG ? 2 * r : r;
    x.globalAlpha = 0.3; x.fillStyle = '#1a1010'; x.beginPath(); x.ellipse(rx + 6 * z, ry, 0.2 * MH * z, r * 0.4, 0, 0, K.TAU); x.fill(); x.globalAlpha = 1;
    rugRoll(x, rx, ry - lift, 0.36 * MH * z, r, R.c);
  });
}
function drawActor(ctx, cam, a, P) {
  const [sx, sy, z] = S(cam, a.X, a.Y), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  if (sx < -s || sx > K.W + s || sy - s > K.H + 50 || sy < -50 || al <= 0.01) return;
  const f = Math.sign(a.facing) || 1;
  K.figure(ctx, sx, sy, s, a.facing, a.pose, a.look, lightOf(P, a), { shadowA: 0.4 * al, alpha: al });
  a.screen = { sx, sy, s, z };
  const hs = a.pose._hands; if (!hs) return;
  const hp = (h) => [sx + f * h[0] * s, sy + h[1] * s];
  a.hp = hp(hs[1]); a.hpf = hp(hs[0]);
  if (a.garment && a.who === 'A') { const m = mixP(hp(hs[0]), hp(hs[1]), 0.5); garmentShape(ctx, m[0], m[1] - 0.01 * s, 0.5 * s, a.garment.g, CUR_T, 0.02 * Math.sin(CUR_T * 2.2)); }
  if (a.folded) {
    const p = a.folded === 'arm' ? [sx + f * 0.02 * s, sy - 0.6 * s] : hp(hs[0]);
    // the white garment folded in three layers, its edges soft
    ctx.save(); ctx.translate(p[0], p[1]);
    for (let k = 0; k < 3; k++) {
      const y = 0.03 * s - k * 0.024 * s, w = 0.19 * s - k * 0.012 * s;
      ctx.fillStyle = K.shade(COTTON.col, -0.14 + k * 0.06); ctx.beginPath(); ctx.roundRect(-w / 2, y - 0.026 * s, w, 0.03 * s, 0.014 * s); ctx.fill();
    }
    ctx.strokeStyle = K.rgba('#8a7a60', 0.3); ctx.lineWidth = 0.004 * s;
    for (const k of [0, 1]) { ctx.beginPath(); ctx.moveTo(-0.085 * s, 0.006 * s - k * 0.024 * s); ctx.quadraticCurveTo(0, 0.012 * s - k * 0.024 * s, 0.085 * s, 0.006 * s - k * 0.024 * s); ctx.stroke(); }
    ctx.restore();
  }
  if (a.rug) {
    const R = RUGS[TAKEN_RUG], r = 0.05 * s;
    if (a.rug === 'hand') { const m = mixP(hp(hs[0]), hp(hs[1]), 0.5); rugRoll(ctx, m[0] - f * 0.02 * s, m[1] + r * 0.6, 0.36 * s, r, R.c, 0); }
    else rugRoll(ctx, sx + f * 0.03 * s, sy - 0.875 * s, 0.36 * s, r, R.c, -f * 0.12);
  }
  const coins = (p) => { ctx.fillStyle = '#e8c060'; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.ellipse(p[0] + (k - 1) * 0.012 * s, p[1] - 0.006 * s, 0.009 * s, 0.005 * s, 0, 0, K.TAU); ctx.fill(); } };
  if (a.coins) coins(hp(hs[1]));
  if (a.coinsFar) coins(hp(hs[0]));
}
let CUR_T = 0;
function sky(ctx, t, P, cam) {
  const hz = cam.hz;
  const g = ctx.createLinearGradient(0, Math.min(0, hz - 1500), 0, hz);
  g.addColorStop(0, P.top); g.addColorStop(0.5, P.mid); g.addColorStop(0.86, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, K.W, Math.max(0, hz + 2));
  ctx.fillStyle = P.hor; ctx.fillRect(0, hz, K.W, K.H - hz);
  const sx = P.sunX * K.W - cam.x * 0.012, sy = hz - P.sunY;
  K.glow(ctx, sx, sy, 760, '#fff0c8', 0.3); K.sun(ctx, sx, sy, 30, 0.85, { col: '#fffbea', halo: '#ffe2a8' });
  const w = 2400, h = 820, y = hz - 260 - h, off = -(((t * 7 + cam.x * 0.04) % w) + w) % w;
  ctx.save(); ctx.globalAlpha = 0.75;
  for (let x = off; x < K.W; x += w) ctx.drawImage(CLOUD, x, y, w + 1, h);
  ctx.restore();
}
function soft(dst, q, fn) {
  LOX.setTransform(1, 0, 0, 1, 0, 0); LOX.globalAlpha = 1; LOX.globalCompositeOperation = 'source-over'; LOX.clearRect(0, 0, LO.width, LO.height);
  LOX.setTransform(q, 0, 0, q, 0, 0); fn(LOX); LOX.setTransform(1, 0, 0, 1, 0, 0);
  dst.save(); dst.imageSmoothingEnabled = true; dst.imageSmoothingQuality = 'high';
  if (q < 0.3) dst.filter = `blur(${Math.round(1.4 / q)}px)`;
  dst.drawImage(LO, 0, 0, K.W * q, K.H * q, 0, 0, K.W, K.H); dst.restore();
}

// ------------------------------------------------------------------ rendering one shot
function renderShot(ctx, t, cam) {
  const P = tod(t); CUR_T = t;
  sky(ctx, t, P, cam);
  const q = cam.dof ? 0.24 : 0, i = shotAt(t);
  if (q) soft(ctx, q, (c) => { far(c, cam, P); midTown(c, cam, t, P); });
  else { far(ctx, cam, P); midTown(ctx, cam, t, P); }
  const x = TLX;
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, K.W, K.H);
  const street = (c) => { ground(c, cam, t, P); facades(c, cam); shopProps(c, cam, t, P); };
  if (q) soft(x, q, street); else street(x);
  const A = stateA(t), Sl = stateS(t), Dd = stateD(t), E = stateE(t);
  const items = [
    { prop: (c, cm) => rack(c, cm, t), Y: RACK.Y, sharp: i === 3 },
    { prop: (c, cm) => bench(c, cm, t), Y: BENCH.Y },
    { prop: (c, cm) => rugs(c, cm, t), Y: GY - 28 },
  ];
  // the garment in the seller's hands goes in front of the rack
  if (Sl.garment) items.push({ prop: (c) => { if (!Sl.hp) return; const m = mixP(Sl.hp, Sl.hpf, 0.5), s = Sl.screen.s; garmentShape(c, m[0], m[1] - 0.01 * s, 0.5 * s, COTTON, t, 0.03 * Math.sin(t * 2.4)); }, Y: RACK.Y + 1 });
  if (PASS_ON(t)) for (const p of PASSERS) items.push(passerState(p, t, BACK));
  for (const [X, ph, lk] of KEEPERS) items.push(keeper(t, X, ph, lk));
  for (const a of [A, Sl, Dd, E]) if (a.on) items.push(a);
  items.sort((p, q2) => p.Y - q2.Y);
  for (const a of items) {
    if (a.prop) { if (q && !a.sharp) soft(x, 0.5, (c) => a.prop(c, cam)); else a.prop(x, cam); continue; }
    if (q && !(a.who === 'A' || a.who === 'S')) { soft(x, 0.5, (c) => drawActor(c, cam, a, P)); continue; }
    drawActor(x, cam, a, P);
  }
  K.motes(x, t, { n: 30, y0: 300, y1: 1800, col: '#fff2d0', a: P.dust, r: [1.2, 3.0], rise: 10, seed: 37, sway: 50 });
  gradeLayer(P.grade);
  ctx.drawImage(TL, 0, 0);
  // the morning sun across the lane
  const sx = P.sunX * K.W - cam.x * 0.012, sy = cam.hz - P.sunY;
  K.rays(ctx, sx, sy, 2400, '#fff0c8', 0.035, t, { n: 7, spread: 0.9, dir: Math.atan2(K.H - sy, K.W * 0.5 - sx), width: 0.06, seed: 9 });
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
// the Prophet's ﷺ words: captions in the upper part of the frame (nobody stands for him)
function labelAt() { return [540, 430]; }

export default {
  style: 'story_clothmarket', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 250, bottom: 880 }, hookBias: 0.1,
  endRegion: { top: 240, bottom: 1180 }, endBias: 0.25,
  scrim: 0.42, vignette: 0.45, grain: 0.045,
};
