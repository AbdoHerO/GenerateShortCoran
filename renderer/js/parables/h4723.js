// h4723 «ما ملأ آدمي وعاء شرا من بطن …» : STORY EPISODE (a SAYING: everyday situations, no named people, no claimed
// historical event). Built only from the hadith's words and its HadeethEnc explanation: eat little, as much as keeps a man
// standing and gives him strength for his necessary work («بقدر ما يسد رمقه ويقويه على أعماله اللازمة»); the worst vessel
// filled is the stomach; if he must eat more, a third for food, a third for drink, a third for breath, so that no
// discomfort, harm or laziness keeps him from his duties of religion and world («ضيق وضرر، وكسل عن تأدية ما أوجب الله عليه في
// أمر دينه أو دنياه»).
// The film, in order (one day in a palm grove):
//   A  cover: noon, under the palm-frond shade: two farm workers at a low table, H (teal robe, white turban) lifts one small
//      morsel, G (ochre robe, brown head cloth) eats from a heaped bowl;
//   B  the grove at noon: H hoes the field; G walks in along the path carrying the covered pot of the meal;
//   C  under the shade: G sets the pot on the table and sits; H lays down his hoe, comes and sits; G lifts the lid (steam);
//   D  close: G ladles food into his bowl until it is heaped and spills over (caption: the vessel), then eats fast;
//   E  H eats a few mouthfuls and straightens his back (caption: a few mouthfuls that keep his back straight);
//   F  G pushes the pot to H and offers more; H nods and takes a small portion (caption: if he must);
//   G-I a golden line drawing of a vessel beside H fills in thirds: food as he eats, drink as he pours and drinks, and the
//      top third stays for breath as he breathes in the breeze (captions: the three thirds);
//   J  afternoon: H rises lightly and goes back to hoe his field; G leans back, a hand on his full belly, and dozes;
//   K  golden hour: H comes back, kneels by G and wakes him gently with a hand on his shoulder; he offers his hand;
//   L  sunset: the two walk along the path towards the village and its minaret (the hadith page and the source come over
//      this shot).
// Adult men only, faceless; no women, no children; never the Prophet ﷺ; nothing for Allah; nothing of the unseen; no
// disease or suffering is pictured (G is only heavy and drowsy). The vessel is the hadith's own image («وعاء»), drawn as
// a symbol beside the man, never as a body. No text here: every string comes from render_data.
const MH = 360, HZ = -24, STEP = 0.31;
let K, D, FZ, FZX, LO, LOX, FZ_KEY = -1;
const WALKS = {};
let CROWNS = [], ROOF = null, CLOUD = [], FARP = [], MIDP = [], VILL = [];

// ------------------------------------------------------------------ characters (distinct, consistent looks)
const LOOK = {
  H: { skin: '#c69a74', beard: '#211812', robe: '#2f6c70', wrap: '#f4efe2', wrapStyle: 'turban', trousers: '#2e3a36', rolled: true },
  G: { skin: '#b98a62', beard: '#5a3a24', robe: '#bb7630', wrap: '#7a5232', wrapStyle: 'ghutra', trousers: '#5a4026' },
};

// ------------------------------------------------------------------ the place (world X; feet on Y = 0; Y down)
const SEAT = { H: -150, G: 150 };
const TBL = { X: 0, top: -44, rx: 100, ry: 17 };
const POT = { x0: 18, x1: -8, push: [26.6, 27.0] };
const BOWL = { H: -56, G: 66 };
const CUP = { X: -82 }, JUG = { X: -100, Y: 12 }, BREAD = { X: -28 }, LID_AT = { X: 92 };
const CANOPY = { x0: -300, x1: 300, roofY: -470 };
const HOE_GROUND = { X: -842, Y: -4 };
const FIELD_X = -430;                       // the tilled field lies left of this X
// near palms (p = 1, just behind the character plane): X, height, crown variant, lean
const NEARP = [[-1500, 980, 0, -0.03], [-1180, 860, 1, 0.04], [-1900, 900, 1, -0.02], [-560, 1060, 2, -0.02], [-300 - 160, 0, 0, 0], [520, 1020, 1, 0.03], [880, 900, 0, -0.04], [1380, 1080, 2, 0.02],
  [1800, 940, 1, -0.03], [2350, 1040, 0, 0.03], [2900, 980, 2, -0.02], [3400, 900, 1, 0.02], [-2100, 960, 2, 0.03], [-2600, 1000, 0, -0.02], [3900, 980, 2, 0.03]].filter((p) => p[1] > 0);

// ------------------------------------------------------------------ time of day
const TOD = {
  noon: { top: '#3e76b6', mid: '#84b0d8', low: '#cfe1ea', hor: '#eee5cf', far: '#a4b0b6', farP: '#8a9a82', hazeC: '#eee6d4', hazeA: 0.36,
    ground: '#d8b98c', groundD: '#a9875f', field: '#6f9046', grade: '#ffffff', gradeA: 0, sunX: 0.72, sunY: 1500, sunA: 0, gold: 0, night: 0,
    rim: '#fff2d2', rimA: 0.32, dir: 1, shadowL: 0.3, dapple: 1, keyA: 0.16 },
  after: { top: '#4a7ab0', mid: '#97b6d0', low: '#e8d9b6', hor: '#f2cd98', far: '#a8a2a6', farP: '#8c8c74', hazeC: '#f0d4a6', hazeA: 0.42,
    ground: '#d6b184', groundD: '#a07a54', field: '#6e8a42', grade: '#fff0da', gradeA: 0.35, sunX: 0.86, sunY: 560, sunA: 1, gold: 0.35, night: 0,
    rim: '#ffd8a0', rimA: 0.5, dir: 1, shadowL: 0.9, dapple: 0.6, keyA: 0.18 },
  golden: { top: '#55739f', mid: '#a5aebb', low: '#f2c993', hor: '#f7b274', far: '#a08c90', farP: '#86795e', hazeC: '#f4c088', hazeA: 0.5,
    ground: '#d4a676', groundD: '#93694a', field: '#6c7c3a', grade: '#ffd9a8', gradeA: 0.55, sunX: 0.84, sunY: 300, sunA: 1, gold: 0.75, night: 0,
    rim: '#ffbe78', rimA: 0.72, dir: 1, shadowL: 1.5, dapple: 0.25, keyA: 0.2 },
  sunset: { top: '#2c3c72', mid: '#7a6898', low: '#ec9a76', hor: '#ffc07c', far: '#76637e', farP: '#5e4e5c', hazeC: '#f2a478', hazeA: 0.52,
    ground: '#cc9a72', groundD: '#7e5640', field: '#58602e', grade: '#f2b28c', gradeA: 0.6, sunX: 0.74, sunY: 110, sunA: 1, gold: 1, night: 0.1,
    rim: '#ffa868', rimA: 0.8, dir: 1, shadowL: 1.8, dapple: 0, keyA: 0.16 },
  dusk: { top: '#1a2350', mid: '#45457a', low: '#b2708a', hor: '#de977e', far: '#463f68', farP: '#30294a', hazeC: '#ad7a8c', hazeA: 0.42,
    ground: '#b48c74', groundD: '#684a40', field: '#3e4430', grade: '#9a8cb8', gradeA: 0.6, sunX: 0.74, sunY: -40, sunA: 0, gold: 0.5, night: 0.6,
    rim: '#ff9e72', rimA: 0.42, dir: 1, shadowL: 0.4, dapple: 0, keyA: 0.1 },
};
const SEG = [[0, 42.6, [[0, TOD.noon], [42.6, TOD.noon]]], [42.6, 48.8, [[42.6, TOD.after], [48.8, TOD.after]]],
  [48.8, 52.8, [[48.8, TOD.golden], [52.8, TOD.golden]]], [52.8, 1e9, [[52.8, TOD.sunset], [61.0, TOD.sunset], [66.0, TOD.dusk]]]];
function tod(t) { for (const [, b, kf] of SEG) if (t < b) return K.palAt(t, kf); return TOD.dusk; }

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const breathe = (t, ph = 0) => 0.004 * Math.sin(t * 1.9 + ph);
// keyframed 2D point / number: kf = [[t, v], ...], smooth between keys
function kp(t, kf) {
  if (t <= kf[0][0]) return kf[0][1];
  for (let i = 0; i < kf.length - 1; i++) if (t <= kf[i + 1][0]) return mixP(kf[i][1], kf[i + 1][1], io(t, kf[i][0], kf[i + 1][0]));
  return kf[kf.length - 1][1];
}
const kn = (t, kf) => K.keys(t, kf, K.ease.inOutSine);
function toLocal(a, X, Y) { const f = Math.sign(a.facing) || 1; return [((X - a.X) / MH) * f, (Y - a.Y) / MH]; }
function S(cam, X, Y, p = 1) { return K.proj(cam, X, Y, p); }

// ------------------------------------------------------------------ shots and cameras
const look = (X, Y, z, sy, extra = {}) => ({ x: X, y: Y, z, hy: sy, cx: 540, ...extra });
const SHOTS = [
  // A cover: two-shot under the shade
  { a: 0, b: 5.6, cam: (t) => look(K.lerp(4, -4, K.prog(t, 0, 5.6)), -120, kn(t, [[0, 2.3], [5.6, 2.42]]), 1450) },
  // B the grove at noon, wide: H hoes; G brings the pot along the path
  { a: 5.6, b: 11.0, fade: 0.8, cam: (t) => look(kn(t, [[5.6, -600], [8.6, -440], [11.0, -170]]), -200, kn(t, [[5.6, 0.72], [11.0, 0.8]]), 1330, { fg: 1 }) },
  // C under the shade, medium: the pot set down, H sits, the lid lifted
  { a: 11.0, b: 15.4, cam: (t) => look(kn(t, [[11.0, -40], [15.4, 6]]), -150, kn(t, [[11.0, 1.3], [15.4, 1.42]]), 1300) },
  // D1 close: the ladle heaps G's bowl
  { a: 15.4, b: 18.0, cam: (t) => look(kn(t, [[15.4, 62], [18.0, 72]]), -74, kn(t, [[15.4, 3.3], [18.0, 3.5]]), 1220, { dof: 1 }) },
  // D2 medium on G eating fast
  { a: 18.0, b: 20.4, cam: (t) => look(kn(t, [[18.0, 96], [20.4, 104]]), -150, kn(t, [[18.0, 2.25], [20.4, 2.38]]), 1150, { dof: 1 }) },
  // E medium on H: a few mouthfuls, his back straightens
  { a: 20.4, b: 26.0, cam: (t) => look(kn(t, [[20.4, -104], [26.0, -96]]), -150, kn(t, [[20.4, 2.25], [26.0, 2.45]]), 1150, { dof: 1 }) },
  // F two-shot: G pushes the pot to H; H takes a small portion
  { a: 26.0, b: 30.0, cam: (t) => look(kn(t, [[26.0, 0], [30.0, -14]]), -130, kn(t, [[26.0, 1.72], [30.0, 1.8]]), 1260) },
  // G H with the vessel beside him: the food third
  { a: 30.0, b: 34.0, cam: (t) => look(kn(t, [[30.0, -64], [34.0, -60]]), -150, kn(t, [[30.0, 2.15], [34.0, 2.25]]), 1290, { dof: 1 }) },
  // H1 close insert: the jug pours into the cup
  { a: 34.0, b: 35.8, cam: (t) => look(kn(t, [[34.0, -96], [35.8, -90]]), -90, kn(t, [[34.0, 3.3], [35.8, 3.45]]), 1150, { dof: 1 }) },
  // H2 back on H: he drinks (the drink third)
  { a: 35.8, b: 38.0, cam: (t) => look(kn(t, [[35.8, -60], [38.0, -58]]), -150, kn(t, [[35.8, 2.25], [38.0, 2.3]]), 1290, { dof: 1 }) },
  // I he breathes in the breeze (the breath third)
  { a: 38.0, b: 42.6, cam: (t) => look(kn(t, [[38.0, -58], [42.6, -74]]), kn(t, [[38.0, -150], [42.6, -170]]), kn(t, [[38.0, 2.3], [42.6, 2.0]]), 1290, { dof: 1 }) },
  // J afternoon, wide: H back to his field; G dozes in the shade
  { a: 42.6, b: 48.8, fade: 0.6, cam: (t) => look(kn(t, [[42.6, -160], [44.4, -260], [48.8, -420]]), -170, kn(t, [[42.6, 0.9], [48.8, 0.84]]), 1360, { fg: 1 }) },
  // K golden hour: H wakes G gently
  { a: 48.8, b: 52.8, fade: 1.0, cam: (t) => look(kn(t, [[48.8, -30], [51.2, 70], [52.8, 96]]), -150, kn(t, [[48.8, 1.4], [52.8, 1.72]]), 1290) },
  // L sunset: the two walk to the village (the hadith page comes over this shot)
  { a: 52.8, b: 1e9, fade: 1.0, cam: (t) => look(kn(t, [[52.8, 420], [66.0, 2280]]), -140, kn(t, [[52.8, 0.82], [66.0, 0.74]]), 1520, { fg: 1 }) },
];
function shotAt(t) { for (let i = SHOTS.length - 1; i >= 0; i--) if (t >= SHOTS[i].a) return i; return 0; }
function camOf(i, t) { const c = SHOTS[i].cam(t); c.hz = c.hy + (HZ - c.y) * c.z; return c; }

// ------------------------------------------------------------------ setup
function setup(k, d) {
  K = k; D = d;
  for (const e of D.sfx || []) {
    if (e.type !== 'steps' || !e.who) continue;
    (WALKS[e.who] = WALKS[e.who] || []).push({ a: e.start, b: e.end, x0: e.x0, dir: e.dir, V: (STEP * MH) / e.period });
  }
  for (const w of Object.values(WALKS)) w.sort((p, q) => p.a - q.a);
  [FZ, FZX] = K.mk(K.W, K.H); [LO, LOX] = K.mk(K.W / 2, K.H / 2);
  for (let v = 0; v < 3; v++) CROWNS.push(paintCrown(v));
  ROOF = paintRoof();
  // painted clouds (day, golden, dusk colourings), as in the town episodes
  for (const [lit, sh] of [['#fffaf2', '#c3cddd'], ['#ffdcb0', '#c08a96'], ['#58507e', '#2a2a50']]) {
    const [c, x] = K.mk(2400, 700);
    for (let i = 0; i < 12; i++) {
      const cx = K.rnd(i, 401) * 2400, cy = 120 + Math.pow(K.rnd(i, 402), 0.8) * 520, L = 260 + K.rnd(i, 403) * 520, T = 24 + K.rnd(i, 404) * 36 * (cy / 700 + 0.4);
      for (let q = 0; q < 55; q++) {
        const u = K.rnd(i * 97 + q, 405) - 0.5, v = K.rnd(i * 97 + q, 406), dx = u * L, bump = Math.cos(u * Math.PI) * T;
        const col = K.mix(sh, lit, Math.pow(v, 0.7));
        for (const ox of [0, 2400, -2400]) K.dab(x, cx + dx + ox, cy - v * bump, 50 + K.rnd(i * 97 + q, 407) * 140 * Math.cos(u * 2.6), 6 + 14 * K.rnd(i * 97 + q, 408), (K.rnd(i * 97 + q, 409) - 0.5) * 0.06, col, 0.35, i * 1000 + q, 4);
      }
    }
    CLOUD.push(c);
  }
  // far palms (p = 0.16) and mid palms (p = 0.5), the village far right (p = 0.2)
  for (let j = 0; j < 70; j++) FARP.push({ X: -3200 + j * 110 + K.rr(j, 9, -40, 40), h: K.rr(j, 10, 90, 170), i: j });
  for (let j = 0; j < 46; j++) MIDP.push({ X: -3600 + j * 170 + K.rr(j, 11, -60, 60), h: K.rr(j, 12, 620, 900), v: j % 3, i: j, lean: K.rr(j, 13, -0.05, 0.05) });
  let X = 230; for (let i = 0; i < 16; i++) {
    const type = i === 7 ? 'minaret' : i === 5 ? 'dome' : K.rnd(i, 14) < 0.25 ? 'palm' : 'house';
    const w = type === 'palm' ? 40 : type === 'minaret' ? 90 : K.rr(i, 15, 70, 150);
    VILL.push({ X, w, h: type === 'palm' ? K.rr(i, 16, 120, 180) : type === 'minaret' ? 70 : K.rr(i, 16, 50, 110), type, i, k: K.rr(i, 17, -0.06, 0.06) });
    X += type === 'palm' ? 40 : w * K.rr(i, 18, 0.8, 1.05);
  }
}

// ------------------------------------------------------------------ painting: palm crowns, the frond roof
function paintCrown(v) {
  const W2 = 1000, H2 = 640, cx = W2 / 2, cy = 230;
  const [c, x] = K.mk(W2, H2);
  const n = 15 + v * 2, dk = ['#2f4a22', '#344e24', '#2c4420'][v], lt = ['#7d9c48', '#86a250', '#73923f'][v];
  x.lineCap = 'round';
  const fronds = [];
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + (i / (n - 1) - 0.5) * 3.9 + (K.rnd(i, 500 + v) - 0.5) * 0.22;
    const L = 330 + 130 * K.rnd(i, 510 + v), droop = 0.35 + 0.5 * Math.pow(Math.abs(Math.cos(a)), 1.2);
    fronds.push({ a, L, droop, back: K.rnd(i, 520 + v) < 0.45 });
  }
  fronds.sort((p, q) => (p.back === q.back ? 0 : p.back ? -1 : 1));
  for (const [i, f] of fronds.entries()) {
    const ex = cx + Math.cos(f.a) * f.L, ey = cy + Math.sin(f.a) * f.L * 0.62 + f.L * f.droop;
    const qx = cx + Math.cos(f.a) * f.L * 0.55, qy = cy + Math.sin(f.a) * f.L * 0.6 - 30;
    const at = (u) => [(1 - u) * (1 - u) * cx + 2 * (1 - u) * u * qx + u * u * ex, (1 - u) * (1 - u) * cy + 2 * (1 - u) * u * qy + u * u * ey];
    const base = f.back ? K.shade(dk, -0.25) : dk, tip = f.back ? K.mix(dk, lt, 0.45) : lt;
    // leaflets: pairs of thin drooping blades along the rachis
    for (let k = 3; k < 46; k++) {
      const u = k / 46, [px, py] = at(u), [nx, ny] = at(Math.min(1, u + 0.02));
      const tx = nx - px, ty = ny - py, tl = Math.hypot(tx, ty) || 1, ux = tx / tl, uy = ty / tl;
      const len = 78 * (1 - 0.55 * u) * (0.8 + 0.4 * K.rnd(i * 50 + k, 530 + v));
      for (const s of [-1, 1]) {
        const ang = Math.atan2(uy, ux) + s * (0.95 - 0.3 * u);
        const lx = px + Math.cos(ang) * len, ly = py + Math.sin(ang) * len + len * 0.35;
        x.strokeStyle = K.mix(base, tip, Math.min(1, u * 0.9 + (s < 0 ? 0.15 : 0) + 0.2 * K.rnd(k, 540 + i)));
        x.lineWidth = 5.5 * (1 - 0.5 * u);
        x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo((px + lx) / 2 + ux * 8, (py + ly) / 2 - 6, lx, ly); x.stroke();
      }
    }
    x.strokeStyle = K.shade(base, -0.1); x.lineWidth = 7;
    x.beginPath(); x.moveTo(cx, cy); x.quadraticCurveTo(qx, qy, ex, ey); x.stroke();
  }
  // date clusters under the crown, and the frond bases
  if (v !== 1) for (let k = 0; k < 3; k++) {
    const dx = cx + (k - 1) * 46, dy = cy + 44 + 10 * (k % 2);
    for (let q = 0; q < 26; q++) { x.fillStyle = K.mix('#b8541e', '#e0952e', K.rnd(q, 560 + k)); x.beginPath(); x.ellipse(dx + (K.rnd(q, 570 + k) - 0.5) * 34, dy + K.rnd(q, 580 + k) * 70, 6, 8, 0, 0, K.TAU); x.fill(); }
  }
  x.fillStyle = '#5a4026'; x.beginPath(); x.ellipse(cx, cy + 8, 26, 22, 0, 0, K.TAU); x.fill();
  return c;
}
function paintRoof() {
  // the shade roof: poles laid across, palm fronds over them, gaps of light
  const W2 = 1400, H2 = 260; const [c, x] = K.mk(W2, H2);
  x.lineCap = 'round';
  for (let i = 0; i < 70; i++) {
    const sx = K.rnd(i, 600) * W2, sy = 60 + K.rnd(i, 601) * 60, L = 220 + K.rnd(i, 602) * 200, a = (K.rnd(i, 603) - 0.5) * 0.4 + (K.rnd(i, 604) < 0.5 ? 0 : Math.PI);
    const col = K.mix('#5e5028', '#9a8a4a', K.rnd(i, 605));
    for (let k = 0; k < 22; k++) {
      const u = k / 22, px = sx + Math.cos(a) * L * u, py = sy + Math.sin(a) * L * u;
      for (const s of [-1, 1]) {
        const len = 46 * (1 - 0.5 * u), ang = a + s * 1.2;
        x.strokeStyle = K.shade(col, (K.rnd(i * 30 + k, 606) - 0.5) * 0.3); x.lineWidth = 4;
        x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(ang) * len, py + Math.sin(ang) * len + 26); x.stroke();
      }
    }
  }
  // the poles of the roof
  x.fillStyle = '#5a3c22'; x.fillRect(0, 70, W2, 16); x.fillStyle = '#6e4c2c'; x.fillRect(0, 70, W2, 6);
  for (let u = 40; u < W2; u += 120) { x.fillStyle = '#4e3420'; x.beginPath(); x.roundRect(u, 60, 14, 36, 5); x.fill(); }
  return c;
}

// ------------------------------------------------------------------ walks
function walkState(who, t, from = -1e9, to = 1e9) {
  const ws = (WALKS[who] || []).filter((w) => w.a >= from && w.a < to);
  if (!ws.length) return null;
  let cur = null;
  for (const w of ws) if (t >= w.a) cur = w;
  if (!cur) return { X: ws[0].x0, walking: null, dir: ws[0].dir, before: true };
  const tt = K.clamp(t, cur.a, cur.b), X = cur.x0 + cur.dir * cur.V * (tt - cur.a);
  return { X, walking: t > cur.a && t < cur.b ? { dist: (cur.V * (t - cur.a)) / MH } : null, dir: cur.dir };
}

// ------------------------------------------------------------------ poses
const KNEE = [[0.17, -0.17], [0.19, -0.16]];
const MOUTH = [0.086, -0.5], CHEST_S = [0.075, -0.31], BELLY = [0.1, -0.24];
// a hoe stroke: strike at u = 0; drag (0..0.4), raise (0.4..0.85), strike down (0.85..1)
function hoeAt(u) {
  const strike = { g: [0.29, -0.47], th: 0.95, lean: 0.36 }, drag = { g: [0.2, -0.5], th: 1.1, lean: 0.24 }, up = { g: [0.1, -0.84], th: -1.25, lean: -0.06 };
  let A, B, w;
  if (u < 0.4) { A = strike; B = drag; w = io(u, 0, 0.4); }
  else if (u < 0.85) { A = drag; B = up; w = io(u, 0.4, 0.85); }
  else { A = up; B = strike; w = K.ease.inCubic(K.prog(u, 0.85, 1)); }
  return { g: mixP(A.g, B.g, w), th: K.lerp(A.th, B.th, w), lean: K.lerp(A.lean, B.lean, w) };
}
function hoeHands(h) { const dx = Math.cos(h.th), dy = Math.sin(h.th); return [[h.g[0] - dx * 0.09, h.g[1] - dy * 0.09], [h.g[0] + dx * 0.08, h.g[1] + dy * 0.08]]; }
// sitting down / standing up: a dissolve stand -> kneel -> sit (u 0..1)
function sitDown(u, lean = 0.05) {
  if (u <= 0) return { pose: K.standPose({ lean }) };
  if (u >= 1) return { pose: K.sitPose({ lean: 0.06, hands: KNEE }) };
  if (u < 0.5) return { pose: K.standPose({ lean: lean + 0.1 }), pose2: K.kneelPose({ lean: 0.18 }), mix: K.smooth(u * 2) };
  return { pose: K.kneelPose({ lean: 0.18 }), pose2: K.sitPose({ lean: 0.06, hands: KNEE }), mix: K.smooth(u * 2 - 1) };
}

// H, the man who eats little
function stateH(t) {
  const a = { who: 'H', X: SEAT.H, Y: 0, facing: 1, look: LOOK.H, on: true };
  if (t < 5.6) {          // cover: he lifts one small morsel
    const hn = kp(t, [[0, KNEE[1]], [0.6, [0.26, -0.15]], [1.1, [0.25, -0.16]], [1.7, MOUTH], [2.6, MOUTH], [3.2, KNEE[1]], [3.9, [0.26, -0.15]], [4.4, [0.25, -0.16]], [5.0, MOUTH]]);
    const lean = kn(t, [[0, 0.1], [0.6, 0.36], [1.1, 0.34], [1.7, 0.12], [2.6, 0.1], [3.2, 0.08], [3.9, 0.36], [4.4, 0.34], [5.0, 0.12]]);
    a.pose = K.sitPose({ lean, hands: [KNEE[0], hn], headTilt: 0.04 + breathe(t) }); a.morsel = (t > 1.0 && t < 2.5) || t > 4.3; return a;
  }
  if (t < 11.0) {          // B: hoeing in the field, then the hoe laid down, the walk to the shade
    a.X = -900;
    if (t < 8.6) {
      const u = (((t - 6.15) / 1.0) % 1 + 1) % 1, h = hoeAt(t < 8.15 || u < 0.4 ? u : 0.2);
      a.pose = K.standPose({ lean: h.lean, hands: hoeHands(h), headTilt: 0.1 + 0.1 * h.lean }); a.hoe = h; return a;
    }
    if (t < 9.3) {
      const h0 = hoeAt(0.35), w = io(t, 8.6, 9.0), h = { g: mixP(h0.g, [0.36, -0.02], w), th: K.lerp(h0.th, 0.0, w), lean: K.lerp(h0.lean, 0.7, w) };
      const up = io(t, 9.0, 9.28);
      if (t < 9.0) { a.pose = K.standPose({ lean: h.lean, hands: hoeHands(h), headTilt: 0.15 }); a.hoe = h; }
      else a.pose = K.standPose({ lean: K.lerp(0.7, 0.04, up), hands: [mixP([0.3, -0.12], [-0.02, -0.5], up), mixP([0.42, -0.1], [0.02, -0.49], up)], headTilt: 0.1 * (1 - up) });
      return a;
    }
  }
  if (t < 15.4) {          // the walk, then he sits at the table
    const ws = walkState('H', t, 9, 13); a.X = ws.X;
    if (ws.walking) { a.pose = K.walkPose(ws.walking.dist, { lean: 0.05 }); return a; }
    if (t < 13.3) return { ...a, ...sitDown(io(t, 12.55, 13.25)) };
    a.pose = K.sitPose({ lean: 0.06, hands: KNEE, headTilt: 0.03 + breathe(t) + 0.04 * pulse(t, 13.7, 14.0, 14.6, 14.9) }); return a;
  }
  if (t < 42.6) {          // the meal
    const bowl = toLocal(a, BOWL.H, TBL.top - 8), bread = toLocal(a, BREAD.X, TBL.top - 8), cup = toLocal(a, CUP.X, TBL.top - 12);
    const jug = toLocal(a, JUG.X - 22, JUG.Y - 28), pot = toLocal(a, potX(t), TBL.top - 30), pourP = [0.085, -0.335];
    const hn = kp(t, [[15.4, KNEE[1]], [20.8, KNEE[1]], [21.1, bread], [21.3, [bread[0] - 0.03, bread[1] - 0.02]], [21.55, bowl], [21.8, bowl], [22.05, MOUTH], [22.35, MOUTH],
      [22.6, bowl], [22.85, bowl], [23.1, MOUTH], [23.4, MOUTH], [23.65, bowl], [23.9, bowl], [24.15, MOUTH], [24.55, MOUTH], [24.95, KNEE[1]],
      [28.2, KNEE[1]], [28.55, pot], [28.8, pot], [29.1, [bowl[0] + 0.01, bowl[1] - 0.06]], [29.35, [bowl[0] + 0.01, bowl[1] - 0.05]], [29.7, KNEE[1]],
      [30.45, KNEE[1]], [30.75, bowl], [30.95, bowl], [31.25, MOUTH], [31.6, MOUTH], [31.85, bowl], [32.05, bowl], [32.35, MOUTH], [32.7, MOUTH], [33.1, KNEE[1]],
      [34.0, KNEE[1]], [34.35, jug], [34.5, jug], [34.75, pourP], [35.55, pourP], [35.8, jug], [35.92, jug], [36.15, cup], [36.25, cup], [36.55, MOUTH], [37.05, MOUTH], [37.45, [0.16, -0.25]],
      [38.0, [0.16, -0.25]], [38.3, cup], [38.42, cup], [38.85, CHEST_S], [41.9, CHEST_S], [42.4, KNEE[1]]]);
    const hf = kp(t, [[15.4, KNEE[0]], [36.3, KNEE[0]], [36.55, [0.1, -0.44]], [37.05, [0.1, -0.44]], [37.45, KNEE[0]]]);
    const breath = Math.max(pulse(t, 39.0, 39.6, 39.6, 40.2), pulse(t, 40.4, 41.0, 41.0, 41.6));
    const lean = kn(t, [[15.4, 0.06], [20.8, 0.08], [21.1, 0.44], [21.55, 0.36], [21.8, 0.36], [22.05, 0.13], [22.6, 0.35], [22.85, 0.35], [23.1, 0.13], [23.65, 0.35], [23.9, 0.35], [24.15, 0.13],
      [24.95, 0.12], [25.1, 0.12], [25.7, -0.04], [28.2, -0.03], [28.55, 0.52], [28.8, 0.5], [29.1, 0.36], [29.7, 0.02],
      [30.45, 0.02], [30.75, 0.35], [30.95, 0.35], [31.25, 0.12], [31.85, 0.35], [32.05, 0.35], [32.35, 0.12], [33.1, 0.0],
      [34.0, 0.0], [34.35, 0.5], [34.5, 0.48], [34.75, 0.3], [35.55, 0.3], [35.8, 0.48], [35.92, 0.46], [36.15, 0.4], [36.25, 0.4], [36.55, 0.06], [37.05, 0.04], [37.45, 0.02],
      [38.0, 0.02], [38.3, 0.38], [38.42, 0.36], [38.85, 0.0], [42.4, 0.0]]) - 0.06 * breath;
    const chew = Math.max(pulse(t, 22.0, 22.1, 22.3, 22.4), pulse(t, 23.05, 23.15, 23.35, 23.45), pulse(t, 24.1, 24.2, 24.45, 24.55), pulse(t, 31.2, 31.3, 31.5, 31.6), pulse(t, 32.3, 32.4, 32.6, 32.7));
    let head = 0.04 + breathe(t) + 0.03 * Math.sin(t * 9) * chew - 0.05 * io(t, 25.1, 25.7) + 0.05 * io(t, 28.2, 28.6);
    head += 0.1 * pulse(t, 27.7, 27.85, 27.9, 28.05) - 0.15 * pulse(t, 36.4, 36.6, 36.95, 37.1) - 0.12 * breath + 0.06 * pulse(t, 41.8, 41.95, 42.0, 42.15) - 0.05 * io(t, 28.6, 29.7);
    a.pose = K.sitPose({ lean, hands: [hf, hn], headTilt: head });
    a.morsel = (t > 21.2 && t < 22.3) || (t > 22.75 && t < 23.35) || (t > 23.8 && t < 24.45) || (t > 30.9 && t < 31.5) || (t > 32.0 && t < 32.6);
    a.ladle = t > 28.4 && t < 29.5 ? (t > 29.1 ? 0.7 * pulse(t, 29.1, 29.25, 29.35, 29.5) : 0) : null;
    a.jug = t > 34.42 && t < 35.88 ? 1.05 * pulse(t, 34.75, 34.95, 35.4, 35.6) : null;
    a.cup = t > 36.18 && t < 38.38;
    return a;
  }
  if (t < 48.8) {          // J: he rises lightly, walks back to the field, hoes
    if (t < 43.8) return { ...a, ...sitDownInv(io(t, 42.9, 43.6)) };
    const ws = walkState('H', t, 43, 47); a.X = ws.X; a.facing = ws.dir;
    if (ws.walking) { a.pose = K.walkPose(ws.walking.dist, { lean: 0.07, stride: 0.66 }); return a; }
    a.facing = t < 46.6 ? -1 : 1;
    if (t < 47.1) { const w = io(t, 46.6, 46.95); a.pose = K.standPose({ lean: 0.65 * w, hands: [[0.3 * w, -0.5 + 0.38 * w], [0.4 * w, -0.48 + 0.38 * w]], headTilt: 0.12 * w }); a.groundHoe = t < 46.95 ? 'ground' : null; if (t >= 46.95) a.hoe = { g: [0.36, -0.1], th: 0, lean: 0.65 }; return a; }
    const u = ((((t - 47.45) / 0.8) % 1) + 1) % 1, h = hoeAt(t < 47.1 + 0.2 ? K.lerp(0.4, 0.6, io(t, 47.1, 47.3)) : u);
    a.pose = K.standPose({ lean: h.lean, hands: hoeHands(h), headTilt: 0.08 + 0.1 * h.lean }); a.hoe = h; return a;
  }
  if (t < 52.8) {          // K: back at the shade; he kneels by G and wakes him
    const ws = walkState('H', t, 48, 52); a.X = ws.X;
    if (ws.walking) { a.pose = K.walkPose(ws.walking.dist, { lean: 0.05 }); return a; }
    const kneel = io(t, 51.25, 51.65);
    const g = stateG(t), sh = toLocal(a, g.X + 0.03 * MH, -0.42 * MH);
    const touch = pulse(t, 51.7, 52.0, 52.3, 52.5), offer = io(t, 52.35, 52.65);
    const hn = mixP(mixP([0.1, -0.22], sh, touch), [0.27, -0.4], offer);
    const kp2 = K.kneelPose({ lean: 0.2 + 0.08 * touch, hands: [[0.11, -0.2], hn], headTilt: 0.08 });
    if (kneel < 1) return { ...a, pose: K.standPose({ lean: 0.08 }), pose2: kp2, mix: kneel };
    a.pose = kp2; return a;
  }
  // L: walking to the village
  const ws = walkState('H', t, 52.5); a.X = ws.X; a.facing = 1;
  a.pose = K.walkPose(ws.walking ? ws.walking.dist : 0, { lean: 0.05 });
  return a;
}
function sitDownInv(u) { const s = sitDown(1 - u); return s.pose2 ? { pose: s.pose2, pose2: s.pose, mix: 1 - s.mix } : s; }
function potX(t) { return K.lerp(POT.x0, POT.x1, io(t, POT.push[0], POT.push[1])); }
// heap of food in G's bowl (0 empty .. 1 full to the rim .. 1.25 heaped over)
const SCOOPS = [15.6, 16.25, 16.9, 17.55];
function heapG(t) {
  if (t < 5.6) return 1.08 - 0.03 * K.prog(t, 0, 5.6);
  if (t < 15.4) return 0;
  let h = 0.12; for (const s of SCOOPS) h += 0.29 * io(t, s + 0.32, s + 0.42);
  return h - 0.25 * K.prog(t, 18.2, 42.0);
}
function heapH(t) { if (t < 5.6) return 0.35; if (t < 15.4) return 0; return 0.3 + 0.18 * io(t, 29.15, 29.35) - 0.05 * K.prog(t, 21, 25) - 0.06 * K.prog(t, 30.5, 33); }

// G, the man who fills his stomach
function eatCycle(t, t0, per, bowl) {
  const u = ((((t - t0) / per) % 1) + 1) % 1;
  const hn = u < 0.25 ? mixP(KNEE[1], bowl, io(u, 0, 0.25)) : u < 0.45 ? bowl : u < 0.7 ? mixP(bowl, MOUTH, io(u, 0.45, 0.7)) : mixP(MOUTH, KNEE[1], io(u, 0.82, 1));
  const lean = u < 0.25 ? K.lerp(0.12, 0.38, io(u, 0, 0.25)) : u < 0.45 ? 0.38 : u < 0.7 ? K.lerp(0.38, 0.16, io(u, 0.45, 0.7)) : 0.16 - 0.04 * io(u, 0.82, 1);
  return { hn, lean, food: u > 0.4 && u < 0.85, chew: u > 0.7 && u < 0.95 };
}
function stateG(t) {
  const a = { who: 'G', X: SEAT.G, Y: 0, facing: -1, look: LOOK.G, on: true };
  const bowl = toLocal(a, BOWL.G, TBL.top - 8);
  if (t < 5.6) {
    const e = eatCycle(t, 0.1, 1.15, bowl);
    a.pose = K.sitPose({ lean: e.lean, hands: [KNEE[0], e.hn], headTilt: 0.05 + 0.03 * Math.sin(t * 10) * (e.chew ? 1 : 0) }); a.morsel = e.food; return a;
  }
  if (t < 15.4) {
    const ws = walkState('G', t, 5, 10); a.X = ws.X;
    const potHands = [[0.17, -0.52], [0.2, -0.5]];
    if (ws.walking) { const p = K.walkPose(ws.walking.dist, { lean: 0.03, swing: 0.1 }); p.hands = potHands; a.pose = p; a.potHeld = true; return a; }
    if (t < 10.75) {
      const s = sitDown(io(t, 10.0, 10.7)), lap = [[0.18, -0.22], [0.21, -0.21]];
      if (s.pose) s.pose.hands = potHands; if (s.pose2) s.pose2.hands = s.pose2.mode === 'sit' ? lap : [[0.17, -0.3], [0.2, -0.28]];
      return { ...a, ...s, potHeld: true };
    }
    const pot = toLocal(a, POT.x0, TBL.top - 24), lid = toLocal(a, POT.x0, TBL.top - 62), lidAt = toLocal(a, LID_AT.X, TBL.top - 8), ladle = toLocal(a, POT.x0 + 14, TBL.top - 70);
    const hn = kp(t, [[10.75, [0.21, -0.21]], [11.15, pot], [11.4, pot], [11.8, KNEE[1]], [13.6, KNEE[1]], [13.85, lid], [13.95, lid], [14.2, [lid[0] - 0.04, lid[1] - 0.1]], [14.45, lidAt], [14.55, lidAt], [14.9, ladle], [15.4, ladle]]);
    const hf = kp(t, [[10.75, [0.18, -0.22]], [11.15, [pot[0] - 0.02, pot[1] + 0.01]], [11.4, [pot[0] - 0.02, pot[1] + 0.01]], [11.8, KNEE[0]]]);
    const lean = kn(t, [[10.75, 0.12], [11.15, 0.5], [11.4, 0.5], [11.8, 0.08], [13.6, 0.08], [13.85, 0.46], [13.95, 0.46], [14.2, 0.3], [14.45, 0.4], [14.55, 0.4], [14.9, 0.36], [15.4, 0.36]]);
    a.pose = K.sitPose({ lean, hands: [hf, hn], headTilt: 0.05 + breathe(t, 1) - 0.04 * pulse(t, 12.0, 12.3, 13.0, 13.4) });
    a.potHeld = t < 11.3; a.lidHeld = t > 13.92 && t < 14.5; a.ladleHeld = t > 14.85 ? { tip: 0 } : null;
    return a;
  }
  if (t < 18.0) {          // D1: four ladles heap his bowl
    const potT = toLocal(a, POT.x0 + 32, -138), potIn = toLocal(a, POT.x0 + 32, -112), over = [bowl[0] - 0.09, bowl[1] - 0.17];
    const kf = [[15.4, toLocal(a, POT.x0 + 14, TBL.top - 70)]];
    for (const s of SCOOPS) kf.push([s - 0.12, potT], [s, potIn], [s + 0.1, potT], [s + 0.26, over], [s + 0.44, over]);
    const hn = kp(t, kf), tip = SCOOPS.reduce((m, s) => Math.max(m, pulse(t, s + 0.28, s + 0.34, s + 0.4, s + 0.5)), 0);
    const lean = 0.42 + 0.04 * Math.sin(t * 6);
    a.pose = K.sitPose({ lean, hands: [KNEE[0], hn], headTilt: 0.1 }); a.ladleHeld = { tip }; return a;
  }
  if (t < 26.0) {          // D2 / E: he eats fast (then on, slower)
    const e = t < 20.4 ? eatCycle(t, 18.1, 0.56, bowl) : eatCycle(t, 18.1, 1.05, bowl);
    a.pose = K.sitPose({ lean: e.lean + 0.04, hands: [mixP(KNEE[0], [bowl[0] - 0.04, bowl[1] - 0.02], t < 20.4 ? 1 : 0.3), e.hn], headTilt: 0.07 + 0.035 * Math.sin(t * 11) * (e.chew ? 1 : 0) });
    a.morsel = e.food; return a;
  }
  if (t < 30.0) {          // F: he pushes the pot to H and offers it
    const p0 = toLocal(a, POT.x0, TBL.top - 26), p1 = toLocal(a, POT.x1, TBL.top - 26);
    const hn = kp(t, [[26.0, KNEE[1]], [26.4, p0], [26.6, p0], [27.0, p1], [27.3, KNEE[1]], [27.4, KNEE[1]], [27.65, [0.3, -0.3]], [28.1, [0.31, -0.29]], [28.45, KNEE[1]]]);
    const hf = kp(t, [[26.0, KNEE[0]], [26.4, [p0[0] - 0.03, p0[1]]], [26.6, [p0[0] - 0.03, p0[1]]], [27.0, [p1[0] - 0.03, p1[1]]], [27.3, KNEE[0]]]);
    const lean = kn(t, [[26.0, 0.1], [26.4, 0.5], [26.6, 0.5], [27.0, 0.62], [27.3, 0.12], [27.65, 0.18], [28.1, 0.18], [28.45, 0.1], [30.0, 0.1]]);
    a.pose = K.sitPose({ lean, hands: [hf, hn], headTilt: 0.04 + breathe(t, 1) - 0.04 * pulse(t, 27.4, 27.6, 28.0, 28.3) });
    return a;
  }
  if (t < 42.6) {          // he keeps eating, slower and slower; then leans back, a hand on his belly
    const e = eatCycle(t, 30.3, 1.4 + 0.4 * K.prog(t, 30, 40), bowl), back = io(t, 40.0, 41.4);
    a.pose = K.sitPose({ lean: K.lerp(e.lean, -0.13, back), hands: [mixP(KNEE[0], [-0.14, -0.04], back), mixP(e.hn, BELLY, back)], headTilt: K.lerp(0.06, 0.12, back) + 0.03 * Math.sin(t * 10) * (e.chew && back < 0.5 ? 1 : 0) });
    a.morsel = e.food && back < 0.2; return a;
  }
  if (t < 52.8) {          // J / K: he dozes in the shade; H wakes him; he lifts his head and takes H's hand
    const doze = 0.16 + 0.035 * Math.sin(t * 0.9) + 0.03 * Math.max(0, Math.sin(t * 0.45)) ** 6;
    const wake = io(t, 51.95, 52.3), take = io(t, 52.4, 52.75);
    const big = Math.sin(t * 1.25) * 0.02;
    a.pose = K.sitPose({ lean: -0.15 + big + 0.12 * wake, hands: [[-0.15, -0.04], mixP(BELLY, [0.25, -0.38], take)], headTilt: K.lerp(doze, -0.02, wake) });
    a.noTable = t >= 48.8; return a;
  }
  const ws = walkState('G', t, 52.5); a.X = ws ? ws.X : 190; a.facing = 1;
  a.pose = K.walkPose(ws && ws.walking ? ws.walking.dist : 0, { lean: 0.07, stride: 0.56 });
  return a;
}

// ------------------------------------------------------------------ background
function sky(ctx, t, P, cam) {
  const hz = cam.hz;
  const g = ctx.createLinearGradient(0, Math.min(0, hz - 1500), 0, hz);
  g.addColorStop(0, P.top); g.addColorStop(0.5, P.mid); g.addColorStop(0.86, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, K.W, Math.max(0, hz + 2));
  if (P.sunA > 0.01) { const sx = P.sunX * K.W - cam.x * 0.02, sy = hz - P.sunY; K.sun(ctx, sx, sy, 36, P.sunA * K.clamp((hz + 30 - sy) / 120), { col: '#fff4d8', halo: K.mix('#ffd9a0', '#ff8a4a', P.gold) }); }
  const w = 2400, h = 700, sc = 1 + (cam.z - 1) * 0.04, y = hz - 260 - h * sc, off = -(((t * 8 + cam.x * 0.04) % w) + w) % w;
  ctx.save();
  for (const [c, a] of [[CLOUD[0], 0.8 * (1 - P.gold) * (1 - P.night)], [CLOUD[1], 0.85 * P.gold * (1 - P.night)], [CLOUD[2], 0.7 * P.night]]) {
    if (a <= 0.01) continue; ctx.globalAlpha = a;
    for (let x = off; x < K.W; x += w * sc) ctx.drawImage(c, x, y, w * sc + 1, h * sc);
  }
  ctx.restore();
}
function silPalm(ctx, x, y, h, sway, col) {
  ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = Math.max(1.5, h * 0.045);
  const tx = x + sway * h * 0.12, ty = y - h;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + sway * h * 0.02, y - h * 0.5, tx, ty); ctx.stroke();
  for (let k = 0; k < 9; k++) {
    const a = -Math.PI / 2 + (k / 8 - 0.5) * 3.5 + sway * 0.08, L = h * (0.34 + 0.06 * (k % 3));
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.6 + L * 0.28;
    ctx.beginPath(); ctx.moveTo(tx, ty); ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.6, ty + Math.sin(a) * L * 0.6 - L * 0.12, ex, ey);
    ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.5, ty + Math.sin(a) * L * 0.5 + L * 0.02, tx, ty + 2); ctx.fill();
  }
  ctx.restore();
}
function far(ctx, cam, t, P) {
  const hz = cam.hz, zp = 1 + (cam.z - 1) * 0.06;
  ctx.fillStyle = P.far; ctx.beginPath(); ctx.moveTo(0, hz + 4);
  for (let sx = 0; sx <= K.W + 10; sx += 10) { const X = (sx - cam.cx) / zp + cam.x * 0.06; ctx.lineTo(sx, hz - (24 + 60 * K.fbm1(X / 800, 5, 3)) * zp); }
  ctx.lineTo(K.W, hz + 4); ctx.closePath(); ctx.fill();
  // the village and its minaret (p = 0.2)
  const p = 0.2, zv = 1 + (cam.z - 1) * p, vcol = K.mix(P.far, P.farP, 0.5);
  for (const m of VILL) {
    const sx = cam.cx + (m.X - cam.x * p) * zv, w = m.w * zv, h = m.h * zv, base = hz + 4 * zv;
    if (sx + w < -60 || sx > K.W + 60) continue;
    const col = K.shade(vcol, m.k); ctx.fillStyle = col;
    if (m.type === 'palm') { silPalm(ctx, sx, base, h, 0.4 * Math.sin(t * 0.6 + m.i), col); continue; }
    ctx.fillRect(sx, base - h, w, h + 2);
    if (m.type === 'minaret') {
      const c2 = sx + w / 2, mh = 170 * zv;
      ctx.beginPath(); ctx.moveTo(c2 - 9 * zv, base - h); ctx.lineTo(c2 - 7 * zv, base - h - mh); ctx.lineTo(c2 + 7 * zv, base - h - mh); ctx.lineTo(c2 + 9 * zv, base - h); ctx.fill();
      ctx.fillRect(c2 - 13 * zv, base - h - mh - 5 * zv, 26 * zv, 6 * zv); ctx.fillRect(c2 - 6 * zv, base - h - mh - 30 * zv, 12 * zv, 26 * zv);
      ctx.beginPath(); ctx.moveTo(c2 - 7 * zv, base - h - mh - 30 * zv); ctx.quadraticCurveTo(c2, base - h - mh - 52 * zv, c2 + 7 * zv, base - h - mh - 30 * zv); ctx.fill();
    }
    if (m.type === 'dome') { ctx.beginPath(); ctx.ellipse(sx + w / 2, base - h, w * 0.34, w * 0.32, 0, Math.PI, 0); ctx.fill(); }
    if (P.night > 0.05) { ctx.fillStyle = K.rgba('#ffc070', 0.7 * P.night); for (let k = 0; k < 2; k++) if (K.rnd(m.i * 3 + k, 19) < 0.6) ctx.fillRect(sx + w * (0.3 + 0.4 * k) - 2 * zv, base - h * 0.6, 4 * zv, 6 * zv); }
  }
  K.haze(ctx, hz - 6, 60, P.hazeC, P.hazeA);
  const zp2 = 1 + (cam.z - 1) * 0.16;
  for (const q of FARP) {
    const sx = cam.cx + (q.X - cam.x * 0.16) * zp2; if (sx < -60 || sx > K.W + 60) continue;
    silPalm(ctx, sx, hz + 6, q.h * zp2, 0.5 * Math.sin(t * 0.5 + q.i), K.mix(P.far, P.farP, 0.75));
  }
}
function trunk(ctx, x, y, tx, ty, w0, w1, col, P) {
  const dx = tx - x, dy = ty - y, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  const g = ctx.createLinearGradient(x - w0, 0, x + w0, 0);
  g.addColorStop(0, K.shade(col, -0.3)); g.addColorStop(0.45, col); g.addColorStop(0.75, K.shade(col, 0.12 + 0.1 * P.gold)); g.addColorStop(1, K.shade(col, -0.2));
  ctx.fillStyle = g; ctx.beginPath();
  ctx.moveTo(x + nx * w0, y + ny * w0); ctx.quadraticCurveTo((x + tx) / 2 + nx * w0 * 0.9 + dx * 0.02, (y + ty) / 2, tx + nx * w1, ty + ny * w1);
  ctx.lineTo(tx - nx * w1, ty - ny * w1); ctx.quadraticCurveTo((x + tx) / 2 - nx * w0 * 0.9 + dx * 0.02, (y + ty) / 2, x - nx * w0, y - ny * w0); ctx.closePath(); ctx.fill();
  // the stubs of old fronds: a diamond crosshatch
  ctx.save(); ctx.clip(); ctx.strokeStyle = K.rgba('#24160c', 0.35); ctx.lineWidth = Math.max(1, w0 * 0.08);
  const n = Math.floor(L / (w0 * 0.9));
  for (let k = 0; k < n; k++) { const u = k / n, px = x + dx * u, py = y + dy * u, w = K.lerp(w0, w1, u); ctx.beginPath(); ctx.moveTo(px - w, py + w * 0.5); ctx.lineTo(px + w, py - w * 0.4); ctx.moveTo(px - w, py - w * 0.4); ctx.lineTo(px + w, py + w * 0.5); ctx.stroke(); }
  ctx.restore();
}
function bigPalm(ctx, x, y, h, v, lean, t, P, sc = 1, hazeK = 0) {
  if (x < -800 * sc || x > K.W + 800 * sc) return;
  const sway = Math.sin(t * 0.7 + x * 0.003) * 0.025 + Math.sin(t * 1.9 + v) * 0.008;
  const tx = x + lean * h, ty = y - h;
  const col = K.mix(K.mix('#7a5c3c', '#3a2a3a', P.night), P.hazeC, hazeK);
  trunk(ctx, x, y, tx, ty, 26 * sc, 17 * sc, col, P);
  const cw = CROWNS[v], W2 = cw.width * 0.62 * sc, H2 = cw.height * 0.62 * sc;
  ctx.save(); ctx.translate(tx, ty); ctx.rotate(sway + lean * 0.4);
  ctx.drawImage(cw, -W2 / 2, -230 * 0.62 * sc, W2, H2);
  ctx.restore();
}
function midPalms(ctx, cam, t, P) {
  const p = 0.5, zp = 1 + (cam.z - 1) * p;
  ctx.save();
  for (const m of MIDP) {
    const sx = cam.cx + (m.X - cam.x * p) * zp; if (sx < -500 || sx > K.W + 500) continue;
    bigPalm(ctx, sx, cam.hz + 14 * zp, m.h * zp, m.v, m.lean, t, P, zp * 0.62, 0.45);
  }
  ctx.restore();
  K.haze(ctx, cam.hz - 80 * zp, 160 * zp, P.hazeC, P.hazeA * 0.55);
}
function ground(ctx, cam, t, P) {
  const yb = cam.hz;
  const g = ctx.createLinearGradient(0, yb, 0, K.H);
  g.addColorStop(0, K.shade(P.ground, 0.06)); g.addColorStop(0.3, P.ground); g.addColorStop(1, P.groundD);
  ctx.fillStyle = g; ctx.fillRect(0, yb - 2, K.W, K.H - yb + 2);
  const z = cam.z, Xa = cam.x - cam.cx / z - 120, Xb = cam.x + (K.W - cam.cx) / z + 120;
  // the tilled field (left): furrow ridges with young green shoots
  if (Xa < FIELD_X) {
    const xe = Math.min(Xb, FIELD_X);
    const [fx0, fy0] = S(cam, Math.max(Xa, -3200), -20), [fx1, fy1] = S(cam, xe, 140);
    ctx.fillStyle = K.rgba(K.shade(P.groundD, -0.1), 0.35); ctx.fillRect(fx0, fy0, fx1 - fx0, fy1 - fy0);
    for (let r = 0; r < 6; r++) {
      const Y = -14 + r * 26, [, yy] = S(cam, 0, Y), [ax] = S(cam, Math.max(Xa, -3200), Y), [bx] = S(cam, xe - r * 18, Y);
      if (yy > K.H + 40) continue;
      ctx.fillStyle = K.rgba(K.shade(P.groundD, -0.35), 0.5); ctx.fillRect(ax, yy + 2 * z, bx - ax, 6 * z);
      const sp = 30, lit = K.mix(P.field, '#b8cc6a', 0.45), dk = K.shade(P.field, -0.25);
      for (let X = Math.ceil(Math.max(Xa, -3200) / sp) * sp; X < xe - r * 18; X += sp) {
        const [px, py] = S(cam, X + 10 * K.rnd(X, r), Y + 2), hh = (20 + 12 * K.rnd(X, r + 30)) * z, sw = Math.sin(t * 1.6 + X * 0.03) * 2.2 * z;
        for (let b = 0; b < 5; b++) {
          const ang = (b / 4 - 0.5) * 1.1, ex = px + Math.sin(ang) * hh * 0.7 + sw * (0.5 + b * 0.2), ey = py - Math.cos(ang) * hh * (0.75 + 0.25 * K.rnd(X * 5 + b, r + 50));
          ctx.fillStyle = b % 2 ? dk : lit;
          ctx.beginPath(); ctx.moveTo(px - 2.2 * z, py); ctx.quadraticCurveTo((px + ex) / 2 - 3 * z, (py + ey) / 2, ex, ey); ctx.quadraticCurveTo((px + ex) / 2 + 3 * z, (py + ey) / 2, px + 2.2 * z, py); ctx.fill();
        }
      }
    }
  }
  // the path to the village (right): a pale worn band
  if (Xb > 360) {
    ctx.save(); ctx.globalAlpha = 0.4;
    const [ax] = S(cam, Math.max(Xa, 360), 0), [bx] = S(cam, Xb, 0), [, ty] = S(cam, 0, -8), [, by] = S(cam, 0, 56);
    const rg = ctx.createLinearGradient(ax, 0, ax + 260 * z, 0); rg.addColorStop(0, K.rgba('#f4dfba', 0)); rg.addColorStop(1, K.rgba('#f4dfba', 1));
    ctx.fillStyle = rg; ctx.fillRect(ax, ty, bx - ax, by - ty); ctx.restore();
  }
  // pebbles
  for (let i = Math.floor(Xa / 30); i < Xb / 30; i++) {
    const X = i * 30 + K.rr(i, 55, 0, 26), Y = -10 + Math.pow(K.rnd(i, 56), 1.3) * 420;
    const [px, py] = S(cam, X, Y), r = (2 + 4 * K.rnd(i, 57)) * z;
    if (py > K.H + 10 || (X < FIELD_X && Y < 200)) continue;
    ctx.fillStyle = K.rgba(K.rnd(i, 58) < 0.5 ? '#6a4a30' : '#f4e2c4', 0.28 + 0.2 * K.rnd(i, 59));
    ctx.beginPath(); ctx.ellipse(px, py, r * 1.6, r * 0.7, 0, 0, K.TAU); ctx.fill();
  }
  // the irrigation channel in front: water running, with a lit edge
  const [, cy0] = S(cam, 0, 150), [, cy1] = S(cam, 0, 178);
  if (cy0 < K.H + 40) {
    ctx.fillStyle = K.shade(P.groundD, -0.2); ctx.fillRect(0, cy0 - 5 * z, K.W, cy1 - cy0 + 10 * z);
    const wg = ctx.createLinearGradient(0, cy0, 0, cy1); wg.addColorStop(0, K.mix('#6f9cb8', P.top, 0.3)); wg.addColorStop(1, K.mix('#9cc4d6', P.low, 0.3));
    ctx.fillStyle = wg; ctx.fillRect(0, cy0, K.W, cy1 - cy0);
    ctx.strokeStyle = K.rgba('#ffffff', 0.4); ctx.lineWidth = 2 * z;
    for (let k = 0; k < 40; k++) {
      const X = Xa + (((k * 97 + t * 60) % (Xb - Xa)) + (Xb - Xa)) % (Xb - Xa), [px] = S(cam, X, 0), yy = K.lerp(cy0, cy1, K.rnd(k, 61) * 0.8 + 0.1);
      ctx.beginPath(); ctx.moveTo(px, yy); ctx.lineTo(px + (14 + 20 * K.rnd(k, 62)) * z, yy); ctx.stroke();
    }
  }
  const ao = ctx.createLinearGradient(0, yb - 4, 0, yb + 30 * z); ao.addColorStop(0, K.rgba('#2a1608', 0.25)); ao.addColorStop(1, K.rgba('#2a1608', 0));
  ctx.fillStyle = ao; ctx.fillRect(0, yb - 4, K.W, 34 * z + 4);
}
// ------------------------------------------------------------------ the shade (canopy), mat, table, pot, bowls
function shadeOn(t) { return t < 48.8 || (t >= 48.8 && t < 52.8); }
function canopyBack(ctx, cam, t, P) {
  const z = cam.z;
  // the shade on the ground under the roof
  const [sx0, sy0] = S(cam, CANOPY.x0 - 40, -14), [sx1, sy1] = S(cam, CANOPY.x1 + 60, 40);
  ctx.save(); ctx.globalAlpha = 0.28 * (1 - 0.6 * P.gold); ctx.fillStyle = '#3a2412';
  ctx.beginPath(); ctx.ellipse((sx0 + sx1) / 2 + P.shadowL * 30 * z, (sy0 + sy1) / 2, (sx1 - sx0) / 2 + 40 * z, (sy1 - sy0) / 2 + 10 * z, 0, 0, K.TAU); ctx.fill(); ctx.restore();
  // back poles
  for (const X of [CANOPY.x0 + 40, CANOPY.x1 - 40]) { const [px, py] = S(cam, X, -14), [, ty] = S(cam, X, CANOPY.roofY + 6); ctx.fillStyle = K.mix('#4a3220', '#20182a', P.night); ctx.fillRect(px - 9 * z, ty, 18 * z, py - ty); }
  // the mat (woven palm leaf)
  const [m0, my0] = S(cam, CANOPY.x0 + 10, -10), [m1, my1] = S(cam, CANOPY.x1 - 10, 22);
  ctx.fillStyle = K.mix('#c9a86a', '#6a5a50', P.night * 0.5); ctx.beginPath(); ctx.moveTo(m0 + 10 * z, my0); ctx.lineTo(m1 - 10 * z, my0); ctx.lineTo(m1 + 6 * z, my1); ctx.lineTo(m0 - 6 * z, my1); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#8a6a3a', 0.55); ctx.lineWidth = 1.4 * z;
  for (let k = 0; k < 7; k++) { const yy = K.lerp(my0, my1, k / 6); ctx.beginPath(); ctx.moveTo(m0, yy); ctx.lineTo(m1, yy); ctx.stroke(); }
  for (let X = CANOPY.x0 + 20; X < CANOPY.x1; X += 22) { const [ax, ay] = S(cam, X, -10), [bx, by] = S(cam, X + 6, 22); ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke(); }
}
function canopyFront(ctx, cam, t, P) {
  const z = cam.z;
  for (const X of [CANOPY.x0, CANOPY.x1]) {
    const [px, py] = S(cam, X, 18), [, ty] = S(cam, X, CANOPY.roofY + 10);
    const g = ctx.createLinearGradient(px - 13 * z, 0, px + 13 * z, 0); g.addColorStop(0, '#3e2a18'); g.addColorStop(0.5, '#6e4c2e'); g.addColorStop(1, '#3a2614');
    ctx.fillStyle = g; ctx.fillRect(px - 13 * z, ty, 26 * z, py - ty);
    ctx.strokeStyle = K.rgba('#20140a', 0.4); ctx.lineWidth = 2 * z; for (let k = 1; k < 14; k++) { const yy = K.lerp(ty, py, k / 14); ctx.beginPath(); ctx.moveTo(px - 13 * z, yy); ctx.lineTo(px + 13 * z, yy + 4 * z); ctx.stroke(); }
  }
  // the roof of fronds, its edges swaying a little
  const [rx0, ry] = S(cam, CANOPY.x0 - 160, CANOPY.roofY - 100), [rx1] = S(cam, CANOPY.x1 + 160, 0), w = rx1 - rx0, h = (ROOF.height / ROOF.width) * w;
  ctx.drawImage(ROOF, rx0, ry + Math.sin(t * 1.1) * 2 * z, w, h);
  if (P.night > 0.05 || P.gold > 0.2) { ctx.save(); ctx.globalAlpha = 0.35 * Math.max(P.night, P.gold * 0.5); ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(ROOF, rx0, ry + Math.sin(t * 1.1) * 2 * z, w, h); ctx.restore(); }
}
// the light falling through the roof: soft moving spots on the mat, the table and the men
function dapple(ctx, cam, t, P) {
  if (P.dapple <= 0.02) return;
  for (let i = 0; i < 34; i++) {
    const onTable = i < 6, X = onTable ? TBL.X + (K.rnd(i, 700) - 0.5) * 1.6 * TBL.rx : CANOPY.x0 - 30 + K.rnd(i, 700) * (CANOPY.x1 - CANOPY.x0 + 60);
    const Y = onTable ? TBL.top + (K.rnd(i, 701) - 0.5) * 18 : -12 + K.rnd(i, 701) * 60;
    const [px, py, z] = S(cam, X + Math.sin(t * 0.9 + i) * 8, Y), r = (onTable ? 10 : 16 + 26 * K.rnd(i, 702)) * z, fl = 0.55 + 0.45 * Math.sin(t * (1.3 + K.rnd(i, 703)) + i * 2.1);
    K.glow(ctx, px, py, r, '#fff2cc', 0.32 * fl * P.dapple, 'lighter', 0.3);
  }
}
function table(ctx, cam, t, P) {
  const z = cam.z, [cx, cy] = S(cam, TBL.X, TBL.top), rx = TBL.rx * z, ry = TBL.ry * z, wood = K.mix('#8a5a34', '#3a2a30', P.night * 0.6);
  const [, gy] = S(cam, 0, 4);
  ctx.fillStyle = K.shade(wood, -0.3); for (const lx of [-0.62, 0.62]) ctx.fillRect(cx + lx * rx - 6 * z, cy, 12 * z, gy - cy);
  ctx.fillStyle = K.shade(wood, -0.2); ctx.beginPath(); ctx.ellipse(cx, cy + 7 * z, rx, ry, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = wood; ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.rgba('#f0c890', 0.35); ctx.lineWidth = 2 * z; ctx.beginPath(); ctx.ellipse(cx, cy, rx * 0.92, ry * 0.8, 0, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
}
function potDraw(ctx, x, y, z, P, open, steamT) {
  // a clay cooking pot: (x, y) = bottom centre on screen
  const col = K.mix('#9a5232', '#3a2a30', P.night * 0.5);
  ctx.fillStyle = K.shade(col, -0.2); ctx.beginPath(); ctx.ellipse(x, y - 2 * z, 26 * z, 6 * z, 0, 0, K.TAU); ctx.fill();
  const g = ctx.createLinearGradient(x - 34 * z, 0, x + 34 * z, 0); g.addColorStop(0, K.shade(col, -0.25)); g.addColorStop(0.4, col); g.addColorStop(0.7, K.shade(col, 0.15)); g.addColorStop(1, K.shade(col, -0.3));
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y - 26 * z, 34 * z, 26 * z, 0, 0, K.TAU); ctx.fill();
  ctx.fillRect(x - 24 * z, y - 52 * z, 48 * z, 14 * z);
  ctx.fillStyle = K.shade(col, -0.15); ctx.beginPath(); ctx.ellipse(x, y - 52 * z, 26 * z, 6 * z, 0, 0, K.TAU); ctx.fill();
  for (const s of [-1, 1]) { ctx.strokeStyle = K.shade(col, -0.2); ctx.lineWidth = 4 * z; ctx.beginPath(); ctx.arc(x + s * 33 * z, y - 36 * z, 6 * z, -Math.PI / 2, Math.PI / 2, s < 0); ctx.stroke(); }
  if (open) {
    ctx.fillStyle = '#7a3a1a'; ctx.beginPath(); ctx.ellipse(x, y - 52 * z, 22 * z, 4.5 * z, 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = '#c8783a'; for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.arc(x - 14 * z + k * 6 * z, y - 52.5 * z + Math.sin(k * 2) * 1.2 * z, 2.2 * z, 0, K.TAU); ctx.fill(); }
    if (steamT != null) K.emit(steamT, { rate: 4, life: 2.4, seed: 81 }, (i, age, u, r) => K.puff(ctx, x - 12 * z + r(0) * 24 * z + Math.sin(age * 2 + i) * 6 * z, y - 56 * z - age * 46 * z, (16 + 30 * u) * z, '#fff4e4', 0.2 * Math.sin(Math.PI * u), i, r(1) * 6));
  } else lidDraw(ctx, x, y - 54 * z, z, P);
}
function lidDraw(ctx, x, y, z, P) {
  const col = K.mix('#b0663c', '#3a2a30', P.night * 0.5);
  ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, y, 28 * z, 16 * z, 0, Math.PI, 0); ctx.fill();
  ctx.fillStyle = K.shade(col, -0.2); ctx.fillRect(x - 28 * z, y - 1, 56 * z, 3 * z);
  ctx.fillStyle = K.shade(col, -0.3); ctx.beginPath(); ctx.arc(x, y - 16 * z, 5 * z, 0, K.TAU); ctx.fill();
}
function bowlDraw(ctx, x, y, z, P, heap, small, crumbs = 0) {
  // a wooden bowl, (x, y) = rim centre on screen; heap 0..1.25 of food (tharid) in it
  const r = (small ? 21 : 29) * z, dep = (small ? 13 : 17) * z, wood = K.mix('#7a4a28', '#30262c', P.night * 0.5);
  if (heap > 0.02) {
    const hh = Math.max(0, heap - 0.6) * (small ? 34 : 50) * z, lvl = Math.min(heap, 0.6) / 0.6;
    ctx.fillStyle = '#b8682e'; ctx.beginPath(); ctx.ellipse(x, y + dep * (1 - lvl) * 0.6, r * (0.8 + 0.2 * lvl), 4.5 * z, 0, 0, K.TAU); ctx.fill();
    if (hh > 0.5) {
      ctx.fillStyle = '#c47636'; ctx.beginPath(); ctx.moveTo(x - r * 0.96, y); ctx.quadraticCurveTo(x - r * 0.5, y - hh * 1.1, x, y - hh); ctx.quadraticCurveTo(x + r * 0.5, y - hh * 1.1, x + r * 0.96, y); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#e2a058'; for (let k = 0; k < 7; k++) { ctx.beginPath(); ctx.arc(x - r * 0.6 + k * r * 0.2, y - hh * (0.35 + 0.5 * Math.sin((k / 6) * Math.PI)) , 2.4 * z, 0, K.TAU); ctx.fill(); }
      if (heap > 1.12) { ctx.fillStyle = '#b8682e'; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.ellipse(x + (k - 1) * r * 0.9, y + 3 * z + dep * 0.3 * (k % 2), 4 * z, 2.5 * z, 0.3, 0, K.TAU); ctx.fill(); } }
    }
  }
  ctx.fillStyle = wood; ctx.beginPath(); ctx.moveTo(x - r, y); ctx.quadraticCurveTo(x - r * 0.95, y + dep, x, y + dep); ctx.quadraticCurveTo(x + r * 0.95, y + dep, x + r, y); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.shade(wood, 0.25); ctx.lineWidth = 2 * z; ctx.beginPath(); ctx.ellipse(x, y, r, 4 * z, 0, 0, Math.PI); ctx.stroke();
  if (crumbs) { ctx.fillStyle = '#c47636'; ctx.beginPath(); ctx.ellipse(x + r * 1.2, y + dep * 0.8, 4 * z, 2 * z, 0, 0, K.TAU); ctx.fill(); }
}
function breadDraw(ctx, x, y, z, n) { for (let k = 0; k < n; k++) { ctx.fillStyle = K.shade('#d9a866', -0.07 * k); ctx.beginPath(); ctx.ellipse(x, y - k * 4 * z, 22 * z, 6 * z, 0, 0, K.TAU); ctx.fill(); ctx.fillStyle = K.rgba('#8a5a2a', 0.3); ctx.beginPath(); ctx.arc(x - 6 * z, y - k * 4 * z - 1 * z, 2 * z, 0, K.TAU); ctx.fill(); } }
function jugDraw(ctx, x, y, z, tilt, P) {
  // a clay water jug, (x, y) = bottom on screen; tilt radians (pouring forward = negative for facing right)
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt);
  const col = K.mix('#a65a34', '#3a2a30', P.night * 0.5);
  ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, -18 * z, 15 * z, 18 * z, 0, 0, K.TAU); ctx.fill(); ctx.fillRect(-6 * z, -46 * z, 12 * z, 14 * z);
  ctx.beginPath(); ctx.moveTo(6 * z, -44 * z); ctx.lineTo(15 * z, -50 * z); ctx.lineTo(6 * z, -38 * z); ctx.fill();
  ctx.strokeStyle = K.shade(col, -0.25); ctx.lineWidth = 3.4 * z; ctx.beginPath(); ctx.arc(-14 * z, -28 * z, 8 * z, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke();
  ctx.fillStyle = K.rgba('#ffffff', 0.14); ctx.beginPath(); ctx.ellipse(-5 * z, -20 * z, 4 * z, 9 * z, 0, 0, K.TAU); ctx.fill();
  ctx.restore();
}
function cupDraw(ctx, x, y, z, full) {
  ctx.fillStyle = '#d8c8a8'; ctx.beginPath(); ctx.moveTo(x - 10 * z, y - 16 * z); ctx.lineTo(x + 10 * z, y - 16 * z); ctx.lineTo(x + 7 * z, y); ctx.lineTo(x - 7 * z, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = full > 0.05 ? K.mix('#b89a78', '#7aa8cc', full) : '#9a8466'; ctx.beginPath(); ctx.ellipse(x, y - 16 * z, 10 * z, 3 * z, 0, 0, K.TAU); ctx.fill();
}
function ladleDraw(ctx, hx, hy, z, f, tip) {
  // a wooden ladle held at (hx, hy): handle down-forward, its cup at the end (tip: 0 level .. 1 poured)
  ctx.save(); ctx.translate(hx, hy); ctx.scale(f, 1); ctx.rotate(0.6 + 0.55 * tip);
  ctx.strokeStyle = '#9a6a3a'; ctx.lineWidth = 5 * z; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-8 * z, 0); ctx.lineTo(44 * z, 0); ctx.stroke();
  ctx.fillStyle = '#7a4a26'; ctx.beginPath(); ctx.ellipse(52 * z, 3 * z, 12 * z, 8 * z, 0.2, 0, K.TAU); ctx.fill();
  if (tip < 0.6) { ctx.fillStyle = '#c47636'; ctx.beginPath(); ctx.ellipse(52 * z, -1 * z, 10 * z, 4.5 * z, 0.2, 0, K.TAU); ctx.fill(); ctx.fillStyle = '#e2a058'; ctx.beginPath(); ctx.arc(49 * z, -3 * z, 2.4 * z, 0, K.TAU); ctx.fill(); }
  ctx.restore();
}
function hoeDraw(ctx, a, z, P) {
  // the hoe in H's hands: handle through the grip point, iron blade at its lower end
  const { sx, sy, s } = a.screen, f = a.facing, h = a.hoe, dx = Math.cos(h.th), dy = Math.sin(h.th);
  const W = (lx, ly) => [sx + f * lx * s, sy + ly * s];   // hand targets are in the figure's unrotated frame
  const g = h.g, top = W(g[0] - dx * 0.2, g[1] - dy * 0.2), end = W(g[0] + dx * 0.46, g[1] + dy * 0.46);
  ctx.save(); ctx.strokeStyle = '#8a6438'; ctx.lineWidth = 0.016 * s; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(end[0], end[1]); ctx.stroke();
  const ang = Math.atan2(end[1] - top[1], end[0] - top[0]) + f * Math.PI / 2;
  ctx.translate(end[0], end[1]); ctx.rotate(ang);
  ctx.fillStyle = K.mix('#5a5a5e', '#2a2a34', P.night); ctx.beginPath(); ctx.moveTo(-0.01 * s, -0.012 * s); ctx.lineTo(0.1 * s, -0.022 * s); ctx.lineTo(0.1 * s, 0.022 * s); ctx.lineTo(-0.01 * s, 0.012 * s); ctx.closePath(); ctx.fill();
  ctx.restore();
}
function hoeOnGround(ctx, cam, P) {
  const [ax, ay, z] = S(cam, HOE_GROUND.X, HOE_GROUND.Y), [bx] = S(cam, HOE_GROUND.X + 0.66 * MH, HOE_GROUND.Y);
  if (bx < -50 || ax > K.W + 50) return;
  ctx.strokeStyle = '#8a6438'; ctx.lineWidth = 0.016 * MH * z; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, ay); ctx.stroke();
  ctx.fillStyle = K.mix('#5a5a5e', '#2a2a34', P.night); ctx.beginPath(); ctx.moveTo(bx - 0.012 * MH * z, ay); ctx.lineTo(bx + 0.012 * MH * z, ay); ctx.lineTo(bx + 0.022 * MH * z, ay + 0.03 * MH * z); ctx.lineTo(bx - 0.022 * MH * z, ay + 0.03 * MH * z); ctx.closePath(); ctx.fill();
}

// ------------------------------------------------------------------ actors
function drawActor(ctx, cam, a, P, dim = 0) {
  const [sx, sy, z] = S(cam, a.X, a.Y), s = MH * z;
  if (sx < -s || sx > K.W + s) return;
  const under = Math.abs(a.X) < CANOPY.x1 + 20 && P.dapple > 0.05;
  const light = { dir: P.dir, rim: P.rim, rimA: P.rimA * (under ? 0.35 : 1), key: '#fff1da', keyA: under ? 0.08 : P.keyA, amb: '#2a1c14', ambA: (under ? 0.16 : 0.05) + 0.25 * P.night + dim, tex: 0.12 };
  if (!under && P.shadowL > 0.1) { ctx.save(); ctx.globalAlpha = 0.18 * Math.min(1, P.shadowL); ctx.translate(sx, sy); ctx.transform(1, 0, -P.dir * P.shadowL * 0.9, 0.12, 0, 0); ctx.drawImage(K.glowSprite('#1a0e06'), -s * 0.16, -s, s * 0.32, s); ctx.restore(); }
  if (a.pose2) {
    K.figure(ctx, sx, sy, s, a.facing, a.pose, a.look, light, { shadowA: 0.42 * (1 - a.mix), alpha: 1 - a.mix });
    K.figure(ctx, sx, sy, s, a.facing, a.pose2, a.look, light, { shadowA: 0.42 * a.mix, alpha: a.mix });
    a.pose = a.mix > 0.5 ? a.pose2 : a.pose;
  } else K.figure(ctx, sx, sy, s, a.facing, a.pose, a.look, light, { shadowA: 0.42 });
  a.screen = { sx, sy, s, z };
  const H = a.pose._hands, f = a.facing, hn = H ? [sx + f * H[1][0] * s, sy + H[1][1] * s] : null, hf = H ? [sx + f * H[0][0] * s, sy + H[0][1] * s] : null;
  if (!H) return;
  if (a.morsel) { ctx.fillStyle = '#d9a060'; ctx.beginPath(); ctx.ellipse(hn[0] + f * 2 * z, hn[1] - 1 * z, 6 * z, 4 * z, 0.4, 0, K.TAU); ctx.fill(); }
  if (a.hoe) hoeDraw(ctx, a, z, P);
  if (a.potHeld) potDraw(ctx, (hn[0] + hf[0]) / 2 + f * 4 * z, Math.max(hn[1], hf[1]) + 26 * z, z, P, false);
  if (a.lidHeld) lidDraw(ctx, hn[0] + f * 6 * z, hn[1] + 6 * z, z, P);
  if (a.ladleHeld) ladleDraw(ctx, hn[0], hn[1], z, f, a.ladleHeld.tip);
  if (a.ladle != null) ladleDraw(ctx, hn[0], hn[1], z, f, a.ladle);
  if (a.jug != null) { ctx.save(); ctx.translate(hn[0], hn[1]); ctx.scale(f, 1); ctx.rotate(a.jug); jugDraw(ctx, 22 * z, 28 * z, z, 0, P); ctx.restore(); }
  if (a.cup) cupDraw(ctx, hn[0] + f * 6 * z, hn[1] + 10 * z, z, 1 - io(CUR_T, 36.6, 37.0));
}
let CUR_T = 0;
function tableItems(ctx, cam, t, P) {
  if (t >= 48.8) return;      // cleared by the golden hour
  table(ctx, cam, t, P);
  const z = cam.z, top = TBL.top;
  const g = stateGCache, h = stateHCache;
  // H's side: bread, his bowl, his cup; the jug on the mat
  if (t >= 13.0 || t < 5.6) {
    const breadN = t < 5.6 ? 2 : t < 21.2 ? 3 : 2;
    const [bx, by] = S(cam, BREAD.X, top + 2); breadDraw(ctx, bx, by, z, breadN);
    const [ux, uy] = S(cam, BOWL.H, top - 8); bowlDraw(ctx, ux, uy, z, P, heapH(t), true);
    if (!h.cup) { const [cx, cy] = S(cam, CUP.X, top + 4); cupDraw(ctx, cx, cy, z, t > 35.5 && t < 36.2 ? K.prog(t, 34.8, 35.5) : t < 5.6 ? 0.6 : t > 38.3 ? 0.15 : 0); }
    if (h.jug == null) { const [jx, jy] = S(cam, JUG.X, JUG.Y); jugDraw(ctx, jx, jy, z, 0, P); }
  }
  // the pot (once G has set it down), G's bowl, the lid by the table
  if (t >= 11.3 || t < 5.6) {
    const [px, py] = S(cam, potX(t), top + 6); potDraw(ctx, px, py, z, P, t > 14.1 || t < 5.6, t > 14.1 || t < 5.6 ? t : null);
    if (t > 14.5 && t < 48.8) { const [lx, ly] = S(cam, LID_AT.X, top - 2); lidDraw(ctx, lx, ly, z * 0.95, P); }
  }
  if (t >= 13.0 || t < 5.6) { const [gx, gy] = S(cam, BOWL.G, top - 8); bowlDraw(ctx, gx, gy, z, P, heapG(t), false, t > 17.8 && t < 48.8); }
  // falling grains from the heaped bowl
  if (t > 17.0 && t < 18.6) {
    const [gx, gy] = S(cam, BOWL.G, top - 8);
    K.emit(t, { rate: 9, life: 0.5, t0: 17.0, t1: 18.0, seed: 91 }, (i, age, u, r) => { ctx.fillStyle = '#c47636'; ctx.beginPath(); ctx.arc(gx + (r(0) - 0.5) * 50 * z, gy - 4 * z + age * age * 260 * z, 2.4 * z, 0, K.TAU); ctx.fill(); });
  }
  // the poured water stream
  if (h.jug != null && h.jug > 0.3 && h.screen) {
    const [cx, cy] = S(cam, CUP.X, top - 12), Hs = h.pose._hands, f = h.facing, hn = [h.screen.sx + f * Hs[1][0] * h.screen.s, h.screen.sy + Hs[1][1] * h.screen.s];
    const ca = Math.cos(h.jug), sa = Math.sin(h.jug), spx = hn[0] + f * (37 * ca + 22 * sa) * z, spy = hn[1] + (37 * sa - 22 * ca) * z;
    ctx.save(); ctx.strokeStyle = K.rgba('#cfe4ff', 0.8 * K.prog(h.jug, 0.3, 0.6)); ctx.lineWidth = 3.4 * z; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(spx, spy); ctx.quadraticCurveTo(spx + f * 6 * z, spy + 4 * z, cx, cy - 2 * z); ctx.stroke(); ctx.restore();
    K.glow(ctx, cx, cy - 4 * z, 16 * z, '#e8f2ff', 0.4);
  }
}
let stateGCache = null, stateHCache = null;

// ------------------------------------------------------------------ the vessel (the hadith's own image), drawn beside H
const JAR = { x: 802, y: 880, h: 430 };
function jarState(t) {
  const on = (t >= 30.0 && t < 34.0) || (t >= 35.8 && t < 42.6);
  if (!on) return null;
  return { a: Math.min(K.prog(t, 30.0, 30.5) + (t >= 35.8 ? 1 : 0), 1) * (1 - io(t, 41.7, 42.5)), draw: K.prog(t, 30.0, 30.8),
    f1: io(t, 30.8, 32.5), f2: io(t, 35.9, 37.2), f3: io(t, 39.0, 40.9), glow: pulse(t, 41.0, 41.4, 41.6, 42.2) };
}
function jarPath(ctx, cx, top, h) {
  const w = h * 0.36, nk = h * 0.14;
  ctx.beginPath();
  ctx.moveTo(cx - nk, top); ctx.lineTo(cx - nk * 0.85, top + h * 0.12);
  ctx.bezierCurveTo(cx - w * 1.05, top + h * 0.22, cx - w * 1.1, top + h * 0.75, cx - w * 0.55, top + h);
  ctx.lineTo(cx + w * 0.55, top + h);
  ctx.bezierCurveTo(cx + w * 1.1, top + h * 0.75, cx + w * 1.05, top + h * 0.22, cx + nk * 0.85, top + h * 0.12);
  ctx.lineTo(cx + nk, top);
}
function drawJar(ctx, t) {
  const J = jarState(t); if (!J || J.a <= 0.01) return;
  const { x: cx, h } = JAR, top = JAR.y - h / 2, b0 = top + h, bands = [b0, top + h * 0.75, top + h * 0.47, top + h * 0.17];
  ctx.save(); ctx.globalAlpha = J.a;
  K.glow(ctx, cx, JAR.y, h * 0.75, '#fff3d6', 0.18, 'lighter');
  // fills, clipped to the jar
  ctx.save(); jarPath(ctx, cx, top, h); ctx.closePath(); ctx.clip();
  const gi = ctx.createLinearGradient(cx - h * 0.4, 0, cx + h * 0.4, 0); gi.addColorStop(0, 'rgba(255,246,226,0.34)'); gi.addColorStop(0.35, 'rgba(255,250,240,0.16)'); gi.addColorStop(1, 'rgba(255,240,214,0.3)');
  ctx.fillStyle = gi; ctx.fillRect(cx - h, top, 2 * h, h);
  const fill = (y0, y1, u, col, col2) => { if (u <= 0.002) return; const yy = K.lerp(y0, y1, u); const g = ctx.createLinearGradient(0, yy, 0, y0); g.addColorStop(0, col2); g.addColorStop(1, col); ctx.fillStyle = g; ctx.fillRect(cx - h, yy, 2 * h, y0 - yy + 1); return yy; };
  const y1 = fill(bands[0], bands[1], J.f1, '#a85a26', '#d89046');
  if (J.f1 > 0.02) { ctx.fillStyle = K.rgba('#f2c070', 0.8); for (let k = 0; k < 22; k++) { const px = cx + (K.rnd(k, 801) - 0.5) * h * 0.6, py = K.lerp(bands[0], y1 || bands[0], K.rnd(k, 802)); ctx.beginPath(); ctx.arc(px, py, 4, 0, K.TAU); ctx.fill(); } }
  if (J.f2 > 0.002) {
    const yy = K.lerp(bands[1], bands[2], J.f2), g = ctx.createLinearGradient(0, yy, 0, bands[1]); g.addColorStop(0, '#8ccbe8'); g.addColorStop(1, '#3f86b4');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(cx - h, bands[1] + 1);
    for (let x = cx - h; x <= cx + h; x += 10) ctx.lineTo(x, yy + Math.sin(x * 0.045 + t * 4) * 4 * Math.min(1, J.f2 * 3));
    ctx.lineTo(cx + h, bands[1] + 1); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = K.rgba('#e8f6ff', 0.8); ctx.lineWidth = 2.5; ctx.beginPath(); for (let x = cx - h; x <= cx + h; x += 10) { const y = yy + Math.sin(x * 0.045 + t * 4) * 4 * Math.min(1, J.f2 * 3); x === cx - h ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke();
  }
  if (J.f3 > 0.002) {
    const yy = K.lerp(bands[2], bands[3], J.f3);
    ctx.fillStyle = K.rgba('#eaf4ff', 0.16 * J.f3); ctx.fillRect(cx - h, yy, 2 * h, bands[2] - yy);
    ctx.strokeStyle = K.rgba('#ffffff', 0.7 * J.f3); ctx.lineWidth = 3; ctx.lineCap = 'round';
    for (let k = 0; k < 5; k++) {   // curls of air rising
      const ph = (t * 0.5 + k / 5) % 1, px = cx + (K.rnd(k, 811) - 0.5) * h * 0.4, py = K.lerp(bands[2] - 10, yy + 10, ph);
      if (py < yy) continue;
      ctx.globalAlpha = J.a * Math.sin(Math.PI * ph); ctx.beginPath(); ctx.arc(px, py, 16 + 6 * k % 3, Math.PI * 0.2, Math.PI * 1.5); ctx.stroke();
    }
    ctx.globalAlpha = J.a;
    K.motes(ctx, t, { n: 14, x0: cx - h * 0.25, x1: cx + h * 0.25, y0: yy, y1: bands[2], col: '#ffffff', a: 0.8 * J.f3, r: [1.5, 3.5], rise: 30, seed: 7, sway: 14 });
  }
  ctx.restore();
  // the outline (drawn on), the two lines between the thirds
  const gl = 1 + 0.8 * J.glow;
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  for (const [lw, al] of [[16, 0.12], [8, 0.25], [3.6, 1]]) {
    ctx.strokeStyle = K.rgba(lw > 4 ? '#ffc65c' : '#fff1c8', al * gl); ctx.lineWidth = lw;
    ctx.setLineDash([h * 3 * J.draw, h * 4]); jarPath(ctx, cx, top, h); ctx.stroke(); ctx.setLineDash([]);
  }
  ctx.strokeStyle = K.rgba('#ffe7a8', 0.75 * K.prog(J.draw, 0.6, 1)); ctx.lineWidth = 2.4; ctx.setLineDash([10, 9]);
  for (const yy of [bands[1], bands[2]]) { ctx.beginPath(); ctx.moveTo(cx - h * 0.4, yy); ctx.lineTo(cx + h * 0.4, yy); ctx.stroke(); }
  ctx.setLineDash([]);
  if (J.glow > 0.01) K.glow(ctx, cx, JAR.y, h * 0.7, '#ffd98a', 0.25 * J.glow);
  ctx.restore();
}

// ------------------------------------------------------------------ rendering one shot
function soft(dst, q, fn) {
  LOX.setTransform(1, 0, 0, 1, 0, 0); LOX.globalAlpha = 1; LOX.globalCompositeOperation = 'source-over'; LOX.clearRect(0, 0, LO.width, LO.height);
  LOX.setTransform(q, 0, 0, q, 0, 0); fn(LOX); LOX.setTransform(1, 0, 0, 1, 0, 0);
  dst.save(); dst.imageSmoothingEnabled = true; dst.imageSmoothingQuality = 'high'; dst.drawImage(LO, 0, 0, K.W * q, K.H * q, 0, 0, K.W, K.H); dst.restore();
}
function nearPalms(ctx, cam, t, P) {
  for (const [X, h, v, lean] of NEARP) { const [sx, sy, z] = S(cam, X, -6); bigPalm(ctx, sx, sy, h * z, v, lean, t, P, z * 1.0, 0.08); }
}
function foreground(ctx, cam, t, P) {
  if (!cam.fg) return;
  soft(ctx, 0.3, (c) => {
    for (const [X, side, v] of [[-1400, 1, 0], [-200, -1, 2], [1100, 1, 1], [2300, -1, 0], [3500, 1, 2]]) {
      const sx = cam.cx + (X - cam.x * 1.3) * cam.z * 1.5; if (sx < -900 || sx > K.W + 900) continue;
      const cw = CROWNS[v], w = cw.width * 1.5, h = cw.height * 1.5, sw = Math.sin(t * 0.8 + X) * 0.03;
      c.save(); c.translate(sx, -170); c.rotate(sw + side * 0.1); c.scale(side, 1);
      c.drawImage(cw, -w / 2, -230 * 1.5, w, h);
      c.globalCompositeOperation = 'source-atop'; c.fillStyle = K.rgba(K.mix('#1e2a14', '#120c18', P.night), 0.55); c.fillRect(-w, -h, 2 * w, 2 * h);
      c.restore();
    }
  });
}
function renderShot(ctx, t, cam) {
  CUR_T = t;
  const P = tod(t);
  sky(ctx, t, P, cam);
  const back = (c) => { far(c, cam, t, P); midPalms(c, cam, t, P); ground(c, cam, t, P); nearPalms(c, cam, t, P); };
  if (cam.dof) soft(ctx, 0.25, back); else back(ctx);
  canopyBack(ctx, cam, t, P);
  if (t >= 9.0 && t < 46.95) hoeOnGround(ctx, cam, P);
  const H = stateH(t), G = stateG(t);
  stateHCache = H; stateGCache = G;
  // back to front: G and H sit behind the table; the table and its things in front of their knees
  for (const a of [G, H]) drawActor(ctx, cam, a, P);
  tableItems(ctx, cam, t, P);
  canopyFront(ctx, cam, t, P);
  dapple(ctx, cam, t, P);
  // dust from the hoe strokes
  for (const s of [6.15, 7.15, 8.15, 47.45, 48.25]) if (t > s && t < s + 1.2) {
    const [px, py, z] = S(cam, H.X + 0.56 * MH, 8);
    K.emit(t, { rate: 14, life: 1.0, t0: s, t1: s + 0.15, seed: 95 + Math.round(s) }, (i, age, u, r) => K.puff(ctx, px + (r(0) - 0.3) * 90 * z * age, py - age * 50 * z, (20 + 50 * u) * z, '#e2c49a', 0.3 * (1 - u), i, r(1) * 6));
  }
  foreground(ctx, cam, t, P);
  K.motes(ctx, t, { n: 22, y0: 900, y1: 1700, col: '#fff0d0', a: 0.12 * (1 - P.night), r: [1, 2.4], rise: 6, seed: 23, sway: 50 });
  // the grade of the time of day, and the low sun's glow
  if (P.gradeA > 0.01) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.gradeA; ctx.fillStyle = P.grade; ctx.fillRect(0, 0, K.W, K.H); ctx.restore(); }
  if (P.sunA > 0.05 && P.gold > 0.05) K.glow(ctx, P.sunX * K.W - cam.x * 0.02, cam.hz - P.sunY * 0.6, 900, '#ffcf96', 0.18 * P.gold * P.sunA, 'lighter', 0.8);
}

// ------------------------------------------------------------------ draw (cuts + dissolves)
function draw(ctx, t) {
  const i = shotAt(t), sh = SHOTS[i];
  renderShot(ctx, t, camOf(i, t));
  if (sh.fade && i > 0 && t < sh.a + sh.fade) {
    if (FZ_KEY !== i - 1) {
      const tf = sh.a - 1 / 60;
      FZX.setTransform(1, 0, 0, 1, 0, 0); FZX.globalAlpha = 1; FZX.globalCompositeOperation = 'source-over';
      FZX.fillStyle = '#000'; FZX.fillRect(0, 0, K.W, K.H);
      renderShot(FZX, tf, camOf(i - 1, tf)); FZ_KEY = i - 1;
    }
    ctx.save(); ctx.globalAlpha = 1 - K.ease.inOutSine(K.prog(t, sh.a, sh.a + sh.fade)); ctx.drawImage(FZ, 0, 0); ctx.restore();
  }
  drawJar(ctx, t);
}

// captions: the hadith's words, read by the narrator, at a fixed place near the top (never as anyone's speech)
function labelAt(key, t) { return [540, 430]; }

export default {
  style: 'story_grove', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 860 }, hookBias: 0.08,
  endRegion: { top: 240, bottom: 1180 }, endBias: 0.25,
  scrim: 0.34, vignette: 0.5, grain: 0.045,
};
