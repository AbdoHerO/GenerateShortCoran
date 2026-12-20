// h5346 «كُلُّ مَعْرُوفٍ صَدَقَةٌ» (Jabir; al-Bukhari 6021, and Muslim 1005 via Hudhayfah) : STORY EPISODE for a SAYING
// (everyday situations, no named people, no claimed historical event). Built only from the hadith and its HadeethEnc
// explanation and benefits: «كلَّ إحسانٍ ونَفْعِ للآخرين مِن قول أو عمل يكون صدقةً» · «الصَّدَقة لا تنحصر فيما يخرجه الإنسان من
// ماله، بل تشمل كلَّ خير يفعله الإنسان أو يقوله ويوصله إلى الآخرين» · «عدم احتقار شيءٍ من المعروف، ولو كان يسيرًا».
// One day in one street of a town, a chain of small kindnesses (deeds and a word), each man who is helped helping the next:
//   0 cover  two men lift a heavy sack together onto a kneeling camel (title over it)
//   1 hook + narrator line: dawn in the street; a traveller (ochre robe, brown cloak, staff, bundle) walks in and stops
//            at a corner, lost; a door opens: a man in green steps out
//   2 «كُلُّ مَعْرُوفٍ»  the traveller looks this way and that; the man in green greets him, the traveller asks with an
//            open hand; the man in green points the way and walks a few steps with him; hands on their chests; he goes on
//   3 «صَدَقَةٌ»  further on, a merchant (rust robe) tries to lift a heavy sack onto his kneeling camel and cannot; the man
//            in green takes the other side: together they lift it on; the merchant's hand on his chest
//   4 noon at the well: a porter (grey-blue robe) sits worn out by his load; the merchant draws water, pours a cup and
//            gives it to the porter first; he drinks; hands on their chests
//   5 afternoon: the porter walks on with his load on his back; a stone lies in the middle of the lane; he picks it up and
//            sets it down by the wall, out of the way
//   6 golden hour: an old man (cream robe, white beard) sits alone on a bench by his door, his head down; the porter greets
//            him and speaks kindly (shown only by gesture: a hand on the chest, an open hand); the old man lifts his head,
//            his hand on his chest; the porter's hand on his shoulder; he walks on; the old man raises his hand
//   7 dusk: the street, the lamps in the windows, the porter walking away; the camera rises (the hadith page, the source).
// The Prophet ﷺ is never shown and no figure stands for him: his words are captions at the top centre attached to no
// one, over neutral eye-level shots (no sun disc, no rays, no glow around anyone). Faceless adult men only; no women, no
// children. Nothing for Allah; nothing of the unseen. No text here: every string comes from render_data.
const MH = 360, CH = 400, GY = 300, BASE = 236, PS = 2, STEP = 0.31, W = 1080, H = 1920;
let K, D, TL, TLX, MSK, MSKX, FZ, FZX, FZ_KEY = -1;
const F = {}, WALKS = {}, SPR = [], WINS = [];
let MID = [], FARP = [], CLOUD = [];
let SCR = {};

// ------------------------------------------------------------------ characters
const LOOK = {
  // the traveller: ochre robe, brown cloak, sand head-cloth, staff and bundle
  T: { skin: '#b07e58', beard: '#4a3424', robe: '#a87a42', robe2: '#4a3a2a', cloak: true, wrap: '#d8c49a', wrapStyle: 'ghutra', trousers: '#4a3a2c', staff: '#5a3e24', bundle: '#7a5a3a' },
  // the man in green: green robe, white turban, black beard
  G: { skin: '#c49a76', beard: '#20160e', robe: '#3f6b46', wrap: '#f8f3e8', wrapStyle: 'turban', trousers: '#2b4232' },
  // the merchant: rust robe, dark cap
  M: { skin: '#b88a66', beard: '#1a1410', robe: '#a2482c', wrap: '#2e2622', wrapStyle: 'cap', trousers: '#4a3428' },
  // the porter: grey-blue robe, sleeves rolled up, light cap
  P: { skin: '#a87a58', beard: '#5a4a3a', robe: '#5d6e88', wrap: '#ddd6c6', wrapStyle: 'cap', trousers: '#3a3e44', rolled: true },
  // the old man: cream robe, brown cloak, white turban, white beard
  O: { skin: '#b88a66', beard: '#e2ddd2', robe: '#ece0c6', robe2: '#6a5a44', cloak: true, wrap: '#fbf6ea', wrapStyle: 'turban', trousers: '#5a4a3a' },
  X1: { skin: '#a88060', beard: '#3a2c22', robe: '#7a6a52', wrap: '#cfc6b4', wrapStyle: 'cap', trousers: '#4a4034' },
  X2: { skin: '#b48a66', beard: '#2a2018', robe: '#4e5e70', wrap: '#e8e0d0', wrapStyle: 'ghutra', trousers: '#33383e' },
};
const CM_COL = '#a8743f', SACK_COL = '#cfae74', GRAIN = '#e9b23e';

// ------------------------------------------------------------------ one day: dawn to dusk (no sun disc anywhere)
const TOD = {
  dawn: { top: '#45578e', mid: '#8a86aa', low: '#e2ab96', hor: '#f4c49a', far: '#8a82a0', mid1: '#a08c8c', hazeC: '#e8b8a0', hazeA: 0.45, ground: '#d2ac8a', groundD: '#93705a',
    grade: '#f2d4c4', dir: -1, rim: '#ffc89a', rimA: 0.6, gold: 0.7, shadowL: 1.3, dust: 0.1, win: 0.25 },
  morning: { top: '#5b83b8', mid: '#9fbdd5', low: '#eadbc0', hor: '#f4d2a2', far: '#a2a8ba', mid1: '#b59d86', hazeC: '#f0d6b4', hazeA: 0.36, ground: '#dab890', groundD: '#9e7d5c',
    grade: '#fff0dc', dir: -1, rim: '#ffdcaa', rimA: 0.55, gold: 0.3, shadowL: 1.1, dust: 0.25, win: 0 },
  noon: { top: '#4674b2', mid: '#86afd6', low: '#d3e4ec', hor: '#ece6d6', far: '#a4b0c4', mid1: '#bba48c', hazeC: '#e8e6dc', hazeA: 0.3, ground: '#dcbf98', groundD: '#a48463',
    grade: '#ffffff', dir: -1, rim: '#fff0d0', rimA: 0.4, gold: 0, shadowL: 0.35, dust: 0.1, win: 0 },
  after: { top: '#5980b2', mid: '#a3bacb', low: '#eed4a6', hor: '#f2c084', far: '#a39aa8', mid1: '#b0947a', hazeC: '#f0c890', hazeA: 0.5, ground: '#d4ad80', groundD: '#9a7553',
    grade: '#ffe0b8', dir: 1, rim: '#ffc98a', rimA: 0.65, gold: 0.5, shadowL: 1.0, dust: 0.45, win: 0 },
  golden: { top: '#5a7bac', mid: '#a7b4c2', low: '#f0cc98', hor: '#f4b978', far: '#a3949e', mid1: '#ad8f75', hazeC: '#f2c288', hazeA: 0.55, ground: '#d2a97c', groundD: '#977150',
    grade: '#ffd4a4', dir: 1, rim: '#ffbc78', rimA: 0.75, gold: 0.75, shadowL: 1.4, dust: 0.55, win: 0 },
  sunset: { top: '#33457c', mid: '#86699a', low: '#ee9c78', hor: '#ffc583', far: '#7a6688', mid1: '#8c6a6e', hazeC: '#f6ad7c', hazeA: 0.5, ground: '#d2a47c', groundD: '#8e6650',
    grade: '#f0b088', dir: 1, rim: '#ffae6a', rimA: 0.8, gold: 1, shadowL: 1.8, dust: 0.3, win: 0.35 },
  dusk: { top: '#1c2450', mid: '#46467a', low: '#b4728a', hor: '#df9a80', far: '#4a4570', mid1: '#4e4466', hazeC: '#b07a8c', hazeA: 0.4, ground: '#c49c80', groundD: '#7a5a4c',
    grade: '#9a90bc', dir: 1, rim: '#ff9e70', rimA: 0.45, gold: 0.6, shadowL: 0.4, dust: 0, win: 0.9 },
};
function tod(t) {
  return K.palAt(t, [[0, TOD.dawn], [7.6, TOD.morning], [14.0, TOD.morning], [21.0, TOD.noon], [28.4, TOD.after], [35.6, TOD.golden], [43.6, TOD.golden], [48.5, TOD.sunset], [54.0, TOD.dusk], [58.5, TOD.dusk]]);
}

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const REST = [[-0.02, -0.5], [0.02, -0.49]], CHEST = [0.06, -0.66];
const breathe = (t, ph = 0) => 0.004 * Math.sin(t * 1.9 + ph);
const stand = (lean, hands, head, feet) => K.standPose({ lean, hands, headTilt: head, feet });
function turn(t, a, from, to, d = 0.3) {
  if (t <= a) return from; if (t >= a + d) return to;
  const u = (t - a) / d, f = K.lerp(from, to, (1 - Math.cos(Math.PI * u)) / 2);
  return Math.sign(f || to) * Math.max(0.14, Math.abs(f));
}
function toLocal(a, X, Y) { const s = MH * (a.sc || 1), f = Math.sign(a.facing) || 1; return [((X - a.X) / s) * f, (Y - a.Y) / s]; }
function walkState(who, t) {
  const ws = WALKS[who] || [];
  if (!ws.length) return null;
  let cur = null;
  for (const w of ws) if (t >= w.at) cur = w;
  if (!cur) return { X: ws[0].x0, walking: null, dir: ws[0].dir, before: true };
  const tt = K.clamp(t, cur.a, cur.b), X = cur.x0 + cur.dir * cur.V * (tt - cur.a);
  return { X, walking: t > cur.a && t < cur.b ? { dist: (cur.V * (t - cur.a)) / MH } : null, dir: cur.dir, w: cur };
}
function S(cam, X, Y, p = 1) { return K.proj(cam, X, Y, p); }
const look = (X, Y, z, sy, sx = 540) => ({ x: X, y: Y, z, hy: sy, cx: sx });
const kk = (t, kf) => K.keys(t, kf, K.ease.inOutSine);

// ------------------------------------------------------------------ the camel rig (unit = CH, x forward, y up < 0)
const BODY = [[0.3, -0.43], [0.37, -0.54], [0.39, -0.65], [0.32, -0.77], [0.2, -0.86], [0.08, -0.97], [-0.03, -1.02], [-0.15, -0.98], [-0.25, -0.89],
  [-0.35, -0.81], [-0.43, -0.73], [-0.46, -0.62], [-0.43, -0.5], [-0.33, -0.43], [-0.2, -0.39], [-0.04, -0.375], [0.12, -0.385], [0.24, -0.42]];
const ROOT = { fn: [0.24, -0.47], ff: [0.21, -0.47], hn: [-0.29, -0.47], hf: [-0.32, -0.47] };
const LEG = { f: [0.235, 0.235], h: [0.245, 0.24] };
const FOLD = { x: 0.36, y: -0.047 };
const KNEEL_FOOT = { fn: [0.215, -0.015], ff: [0.185, -0.015], hn: [-0.13, -0.015], hf: [-0.16, -0.015] };
const CSTEP = 0.36 / 0.62;
const rot = (p, a) => [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)];
function bodyT(P) {
  const SF = [0.24, -0.47 + 0.36 * P.kF + (P.bob || 0)], SR = [-0.3, -0.47 + 0.39 * P.kR + (P.bob || 0)];
  const a = Math.atan2(SF[1] - SR[1], SF[0] - SR[0]), M = [(SF[0] + SR[0]) / 2, (SF[1] + SR[1]) / 2];
  return (p) => { const q = rot([p[0] + 0.03, p[1] + 0.47], a); return [M[0] + q[0], M[1] + q[1]]; };
}
function standFeet() { return { fn: [0.24, 0], ff: [0.21, 0], hn: [-0.29, 0], hf: [-0.32, 0] }; }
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
function legPts(Tf, P, key) {
  const front = key[0] === 'f', r = Tf(ROOT[key]), f = P.feet[key];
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
function tube(x, pts, ws) {
  const Sp = catmull(pts, false, 8), L = [], R = [];
  for (let i = 0; i < Sp.length; i++) {
    const u = (i / (Sp.length - 1)) * (pts.length - 1), k = Math.min(pts.length - 2, Math.floor(u)), w = K.lerp(ws[k], ws[k + 1], u - k);
    const a = Sp[Math.max(0, i - 1)], b = Sp[Math.min(Sp.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1;
    L.push([Sp[i][0] - (dy / d) * w, Sp[i][1] + (dx / d) * w]); R.push([Sp[i][0] + (dy / d) * w, Sp[i][1] - (dx / d) * w]);
  }
  poly(x, L.concat(R.reverse())); x.fill();
  for (const [p, w] of [[Sp[0], ws[0]], [Sp[Sp.length - 1], ws[ws.length - 1]]]) { x.beginPath(); x.arc(p[0], p[1], w, 0, K.TAU); x.fill(); }
}
function drawLeg(x, pts, key, col) {
  const front = key[0] === 'f';
  x.fillStyle = col;
  tube(x, pts, front ? [0.062, 0.034, 0.026] : [0.075, 0.036, 0.026]);
  x.beginPath(); x.arc(pts[1][0], pts[1][1], front ? 0.038 : 0.036, 0, K.TAU); x.fill();
  const f = pts[2];
  x.beginPath(); x.ellipse(f[0] + 0.018, f[1] - 0.012, 0.05, 0.02, 0, 0, K.TAU); x.fill();
}
// local head geometry (shared by the drawing and by the rope / hand anchors)
function headGeo(P) {
  const Tf = bodyT(P), B0 = Tf([0.37, -0.6]), n = P.neck || [0, 0], kn = P.kF ?? 0;
  const H0 = [B0[0] + 0.31 + n[0], B0[1] - 0.3 - 0.1 * kn + n[1]];
  const C1 = [B0[0] + 0.12 + n[0] * 0.3, B0[1] + 0.035 + n[1] * 0.2], C2 = [B0[0] + 0.25 + n[0] * 0.7, B0[1] - 0.06 + n[1] * 0.6];
  const ha = P.head ?? 0.12, r = rot([0.2, 0.02], ha);
  return { Tf, B0, H0, C1, C2, ha, muzzle: [H0[0] + r[0], H0[1] + r[1]] };
}
function camelShape(x, P, col) {
  const { Tf, B0, H0, C1, C2, ha } = headGeo(P), dark = K.shade(col, -0.3), far = K.shade(col, -0.2);
  const legs = { hf: legPts(Tf, P, 'hf'), ff: legPts(Tf, P, 'ff'), hn: legPts(Tf, P, 'hn'), fn: legPts(Tf, P, 'fn') };
  drawLeg(x, legs.hf, 'hf', dark); drawLeg(x, legs.ff, 'ff', far);
  const tb = Tf([-0.425, -0.7]), sw = P.tail || 0;
  x.strokeStyle = K.shade(col, -0.12); x.lineWidth = 0.022; x.lineCap = 'round';
  x.beginPath(); x.moveTo(tb[0], tb[1]); x.quadraticCurveTo(tb[0] - 0.05, tb[1] + 0.08, tb[0] - 0.03 + sw, tb[1] + 0.21); x.stroke();
  x.fillStyle = K.shade(col, -0.35); x.beginPath(); x.ellipse(tb[0] - 0.03 + sw, tb[1] + 0.22, 0.016, 0.035, 0.1, 0, K.TAU); x.fill();
  x.fillStyle = col; poly(x, catmull(BODY.map(Tf), true, 6)); x.fill();
  const bg = x.createLinearGradient(0, -1.05, 0, -0.35); bg.addColorStop(0, K.rgba('#fff4dc', 0.14)); bg.addColorStop(0.6, K.rgba('#000000', 0)); bg.addColorStop(1, K.rgba('#3a2010', 0.18));
  x.fillStyle = bg; poly(x, catmull(BODY.map(Tf), true, 6)); x.fill();
  x.fillStyle = col; tube(x, [Tf([0.22, -0.68]), B0, C1, C2, H0], [0.15, 0.115, 0.08, 0.06, 0.05]);
  x.save(); x.translate(H0[0], H0[1]); x.rotate(ha); x.scale(1.32, 1.32);
  x.fillStyle = col;
  poly(x, catmull([[-0.045, -0.02], [0.0, -0.046], [0.07, -0.04], [0.15, -0.022], [0.188, 0.0], [0.19, 0.022], [0.17, 0.038], [0.14, 0.05], [0.09, 0.046], [0.02, 0.05], [-0.04, 0.03]], true, 5)); x.fill();
  x.fillStyle = K.shade(col, -0.18);
  x.beginPath(); x.ellipse(-0.035, -0.036, 0.022, 0.012, -0.5, 0, K.TAU); x.fill();
  x.strokeStyle = K.rgba('#000000', 0.18); x.lineWidth = 0.006;
  x.beginPath(); x.moveTo(0.185, 0.024); x.quadraticCurveTo(0.16, 0.03, 0.13, 0.03); x.stroke();
  // the halter: a cord round the muzzle and behind the ears
  x.strokeStyle = '#5a3a24'; x.lineWidth = 0.012;
  x.beginPath(); x.ellipse(0.11, 0.012, 0.012, 0.042, 0.15, 0, K.TAU); x.stroke();
  x.beginPath(); x.moveTo(0.11, -0.03); x.lineTo(0.0, -0.04); x.stroke();
  x.restore();
  if (P.blanket) {
    // the saddle blanket over the hump (follows the body when it kneels, rises, walks)
    const top = [[0.24, -0.82], [0.12, -0.945], [-0.02, -1.015], [-0.16, -0.975], [-0.29, -0.86]].map(([u, v]) => [u, v - 0.014]);
    const bot = top.map(([u, v]) => [u * 0.9, v + 0.23]).reverse();
    x.fillStyle = P.blanket[0]; poly(x, catmull(top.concat(bot).map(Tf), true, 4)); x.fill();
    const s1 = top.map(([u, v]) => [u * 0.92, v + 0.155]), s2 = top.map(([u, v]) => [u * 0.91, v + 0.19]).reverse();
    x.fillStyle = P.blanket[1]; poly(x, catmull(s1.concat(s2).map(Tf), true, 4)); x.fill();
    x.fillStyle = K.rgba('#000000', 0.18); const s3 = top.map(([u, v]) => [u * 0.9, v + 0.2]), s4 = top.map(([u, v]) => [u * 0.9, v + 0.23]).reverse(); poly(x, catmull(s3.concat(s4).map(Tf), true, 4)); x.fill();
    x.strokeStyle = P.blanket[1]; x.lineWidth = 0.007;
    for (let k = 0; k < 13; k++) { const u = K.lerp(0.21, -0.26, k / 12), v = -0.98 + 1.15 * u * u + 0.23 - 0.014, a = Tf([u, v]), b = Tf([u, v + 0.035]); x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke(); }
  }
  drawLeg(x, legs.hn, 'hn', K.shade(col, -0.04));
  const fold = K.clamp(((P.kF ?? 0) - 0.6) / 0.4);
  if (fold > 0) {
    x.save(); x.globalAlpha = fold; x.fillStyle = K.shade(col, 0.04);
    x.beginPath(); x.roundRect(0.16, FOLD.y - 0.047, 0.32, 0.094, 0.047); x.fill();
    x.fillStyle = K.shade(col, -0.1); x.beginPath(); x.ellipse(0.455, FOLD.y + 0.005, 0.03, 0.036, 0, 0, K.TAU); x.fill();
    x.restore();
    if (fold < 1) { x.save(); x.globalAlpha = 1 - fold; drawLeg(x, legs.fn, 'fn', K.shade(col, 0.02)); x.restore(); }
  } else drawLeg(x, legs.fn, 'fn', K.shade(col, 0.02));
  x.strokeStyle = K.rgba('#000000', 0.12); x.lineWidth = 0.008;
  const h1 = Tf([-0.2, -0.62]), h2 = Tf([-0.26, -0.5]), h3 = Tf([-0.33, -0.56]);
  x.beginPath(); x.moveTo(h1[0], h1[1]); x.quadraticCurveTo(h3[0], h3[1], h2[0], h2[1]); x.stroke();
}
function camelDraw(ctx, sx, sy, s, facing, P, Lt, col) {
  if (s < 2) return;
  const cw = Math.ceil(s * 1.55), ch = Math.ceil(s * 1.25), ox = Math.ceil(s * 0.55), oy = Math.ceil(s * 1.13);
  if (F.a.width < cw + 2 || F.a.height < ch + 2) { [F.a, F.ax] = K.mk(Math.max(cw + 2, F.a.width), Math.max(ch + 2, F.a.height)); [F.b, F.bx] = K.mk(F.a.width, F.a.height); }
  const x = F.ax;
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.clearRect(0, 0, F.a.width, F.a.height);
  x.save(); x.beginPath(); x.rect(0, 0, cw, oy + 0.004 * s); x.clip();
  x.setTransform(s, 0, 0, s, ox, oy);
  camelShape(x, P, col);
  x.restore();
  x.setTransform(1, 0, 0, 1, 0, 0);
  const lx = (Lt.dir ?? -1) * (Math.sign(facing) || 1), sg = Math.sign(lx) || 1;
  x.save(); x.globalCompositeOperation = 'source-atop';
  const g = x.createLinearGradient(ox - sg * s * 0.6, 0, ox + sg * s * 0.6, 0);
  g.addColorStop(0, K.rgba('#120c1c', 0.3)); g.addColorStop(0.5, K.rgba('#120c1c', 0.06)); g.addColorStop(1, K.rgba(Lt.key || '#ffd1a0', Lt.keyA ?? 0.14));
  x.fillStyle = g; x.fillRect(0, 0, cw, ch);
  const v = x.createLinearGradient(0, oy - s * 0.5, 0, oy); v.addColorStop(0, K.rgba('#120c1c', 0)); v.addColorStop(1, K.rgba('#120c1c', 0.26));
  x.fillStyle = v; x.fillRect(0, 0, cw, ch);
  x.globalAlpha = 0.12; x.drawImage(K.TEX.brush, 0, 0, 512, 512, 0, 0, s * 1.5, s * 1.5); x.globalAlpha = 1;
  x.restore();
  if (Lt.rimA > 0.01) {
    const b = F.bx, rw = Math.max(1.5, s * 0.011);
    b.setTransform(1, 0, 0, 1, 0, 0); b.globalCompositeOperation = 'source-over'; b.globalAlpha = 1; b.clearRect(0, 0, F.b.width, F.b.height);
    b.drawImage(F.a, 0, 0); b.globalCompositeOperation = 'destination-out'; b.drawImage(F.a, -sg * rw, rw * 0.5);
    b.globalCompositeOperation = 'source-in'; b.fillStyle = Lt.rim; b.fillRect(0, 0, cw, ch);
    x.save(); x.globalCompositeOperation = 'source-atop'; x.globalAlpha = Math.min(1, Lt.rimA); x.drawImage(F.b, 0, 0); x.restore();
  }
  ctx.save();
  ctx.drawImage(K.glowSprite('#000000'), sx - s * 0.5, sy - s * 0.03, s * 1.15, s * 0.07);
  ctx.translate(sx, sy); ctx.scale(facing, 1); ctx.drawImage(F.a, 0, 0, cw, ch, -ox, -oy, cw, ch);
  ctx.restore();
}
// a camel pose: kF / kR 0 standing .. 1 kneeling; walk: {ph, w} (w = weight of the pacing feet)
function camelPose(o) {
  const st = standFeet(), wf = o.walk ? walkFeet(o.walk.ph) : null, ww = o.walk ? o.walk.w : 0;
  const lf = (p, q, w) => [K.lerp(p[0], q[0], w), K.lerp(p[1], q[1], w)];
  const base = {}; for (const k in st) base[k] = wf ? lf(st[k], wf[k], ww) : st[k];
  const feet = { fn: lf(base.fn, KNEEL_FOOT.fn, o.kF), ff: lf(base.ff, KNEEL_FOOT.ff, o.kF), hn: lf(base.hn, KNEEL_FOOT.hn, o.kR), hf: lf(base.hf, KNEEL_FOOT.hf, o.kR) };
  const bob = (o.bob || 0) + (wf ? 0.006 * ww * Math.sin(o.walk.ph * K.TAU * 2) : 0);
  return { kF: o.kF, kR: o.kR, feet, neck: o.neck || [0, 0], head: o.head ?? 0.12, tail: o.tail || 0, bob, blanket: o.blanket };
}
// world point of a camel-local point
function cW(c, p) { return [c.X + c.facing * p[0] * CH * c.sc, c.Y + p[1] * CH * c.sc]; }
function camelPts(c) {
  const g = headGeo(c.P), Tf = g.Tf;
  const nk = [K.lerp(g.C2[0], g.H0[0], 0.35), K.lerp(g.C2[1], g.H0[1], 0.35) - 0.035];
  const face = [K.lerp(g.muzzle[0], g.H0[0], 0.3), K.lerp(g.muzzle[1], g.H0[1], 0.3) - 0.03];
  return { muzzle: cW(c, g.muzzle), head: cW(c, g.H0), face: cW(c, face), poll: cW(c, [g.H0[0], g.H0[1] - 0.04]), neckTop: cW(c, nk), neckMid: cW(c, [g.C2[0], g.C2[1] - 0.05]),
    seat: cW(c, Tf([-0.07, -1.0])), flank: cW(c, Tf([-0.06, -0.66])), hump: cW(c, Tf([-0.02, -0.96])) };
}
function camelTilt(c) {
  const P = c.P, a = Math.atan2((-0.47 + 0.36 * P.kF) - (-0.47 + 0.39 * P.kR), 0.54);
  return (Math.sign(c.facing) || 1) * a;
}

// ------------------------------------------------------------------ props
// a tied grain sack, centre (x, y), height h px, rotation r
function sack(ctx, x, y, h, r = 0, col = SACK_COL, o = {}) {
  const w = h * 0.98, lw = Math.max(1, h * 0.014);
  ctx.save(); ctx.translate(x, y); ctx.rotate(r);
  const body = () => {
    ctx.beginPath(); ctx.moveTo(-w * 0.17, -h * 0.34);
    ctx.bezierCurveTo(-w * 0.42, -h * 0.3, -w * 0.53, -h * 0.12, -w * 0.5, h * 0.14);
    ctx.bezierCurveTo(-w * 0.49, h * 0.44, -w * 0.3, h * 0.52, 0, h * 0.52);
    ctx.bezierCurveTo(w * 0.3, h * 0.52, w * 0.49, h * 0.44, w * 0.5, h * 0.14);
    ctx.bezierCurveTo(w * 0.53, -h * 0.12, w * 0.42, -h * 0.3, w * 0.17, -h * 0.34);
    ctx.closePath();
  };
  ctx.fillStyle = col; body(); ctx.fill();
  ctx.save(); body(); ctx.clip();
  const g = ctx.createLinearGradient(-w / 2, 0, w / 2, 0); g.addColorStop(0, K.rgba('#2a1808', 0.32)); g.addColorStop(0.5, K.rgba('#2a1808', 0)); g.addColorStop(1, K.rgba('#fff2d8', 0.16));
  ctx.fillStyle = g; ctx.fillRect(-w, -h, 2 * w, 2 * h);
  const g2 = ctx.createLinearGradient(0, -h * 0.3, 0, h * 0.52); g2.addColorStop(0, K.rgba('#2a1808', 0)); g2.addColorStop(1, K.rgba('#2a1808', 0.25));
  ctx.fillStyle = g2; ctx.fillRect(-w, -h, 2 * w, 2 * h);
  // the burlap weave and two folds
  ctx.strokeStyle = K.rgba('#6a4a24', 0.18); ctx.lineWidth = lw * 0.7;
  for (let k = -6; k <= 6; k++) { ctx.beginPath(); ctx.moveTo(k * w * 0.08, -h * 0.4); ctx.lineTo(k * w * 0.085, h * 0.55); ctx.stroke(); }
  for (let k = -4; k <= 6; k++) { ctx.beginPath(); ctx.moveTo(-w * 0.6, k * h * 0.08); ctx.lineTo(w * 0.6, k * h * 0.08 + h * 0.02); ctx.stroke(); }
  ctx.strokeStyle = K.rgba('#5a3a18', 0.35); ctx.lineWidth = lw;
  ctx.beginPath(); ctx.moveTo(-w * 0.12, -h * 0.3); ctx.quadraticCurveTo(-w * 0.22, h * 0.05, -w * 0.16, h * 0.4); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(w * 0.1, -h * 0.28); ctx.quadraticCurveTo(w * 0.2, 0, w * 0.26, h * 0.3); ctx.stroke();
  if (o.stripe) { ctx.fillStyle = K.rgba(o.stripe, 0.85); ctx.beginPath(); ctx.moveTo(-w, h * 0.02); ctx.quadraticCurveTo(0, h * 0.08, w, h * 0.02); ctx.lineTo(w, h * 0.12); ctx.quadraticCurveTo(0, h * 0.18, -w, h * 0.12); ctx.closePath(); ctx.fill(); }
  ctx.restore();
  if (o.open) {
    ctx.fillStyle = K.shade(col, -0.1); ctx.beginPath(); ctx.ellipse(0, -h * 0.35, w * 0.25, h * 0.08, 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = '#4a2e14'; ctx.beginPath(); ctx.ellipse(0, -h * 0.35, w * 0.19, h * 0.05, 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = GRAIN; ctx.beginPath(); ctx.ellipse(0, -h * 0.33, w * 0.15, h * 0.03, 0, 0, K.TAU); ctx.fill();
  } else {
    // the gathered neck, flaring above the cord
    ctx.fillStyle = K.shade(col, -0.06);
    ctx.beginPath(); ctx.moveTo(-w * 0.15, -h * 0.33); ctx.quadraticCurveTo(-w * 0.1, -h * 0.42, -w * 0.24, -h * 0.56); ctx.quadraticCurveTo(0, -h * 0.5, w * 0.24, -h * 0.57); ctx.quadraticCurveTo(w * 0.1, -h * 0.42, w * 0.15, -h * 0.33); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = K.rgba('#5a3a18', 0.3); ctx.lineWidth = lw * 0.8;
    for (const u of [-0.1, 0, 0.1]) { ctx.beginPath(); ctx.moveTo(u * w, -h * 0.36); ctx.lineTo(u * w * 1.6, -h * 0.53); ctx.stroke(); }
    ctx.strokeStyle = '#5a3a1c'; ctx.lineWidth = Math.max(1.5, h * 0.04); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-w * 0.17, -h * 0.385); ctx.quadraticCurveTo(0, -h * 0.35, w * 0.17, -h * 0.385); ctx.stroke();
  }
  ctx.restore();
}
function rope(ctx, a, b, sag, z, col = '#4a3020') {
  if (!a || !b) return;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = Math.max(1.2, 2.6 * z); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo((a[0] + b[0]) / 2, Math.max(a[1], b[1]) + sag, b[0], b[1]); ctx.stroke(); ctx.restore();
}
// the load on a camel: the near sack (drawn over it) and the far one peeking over the hump (drawn before it)
function loadNear(ctx, cam, c) {
  const p = camelPts(c), [fx, fy, z] = S(cam, p.flank[0], p.flank[1]), s = CH * z * c.sc, r = camelTilt(c);
  sack(ctx, fx, fy, 0.3 * s, r + 0.05, SACK_COL, { stripe: c.i ? '#3a6a8e' : '#8e3a2a' });
  ctx.save(); ctx.strokeStyle = '#5a3a20'; ctx.lineWidth = Math.max(1.5, 0.008 * s);
  const [hx, hy] = S(cam, p.hump[0], p.hump[1]);
  ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(fx, fy - 0.12 * s); ctx.stroke(); ctx.restore();
}
function loadFar(ctx, cam, c) {
  const p = camelPts(c), [hx, hy, z] = S(cam, p.hump[0], p.hump[1]), s = CH * z * c.sc, r = camelTilt(c);
  sack(ctx, hx + c.facing * 0.03 * s, hy - 0.04 * s, 0.24 * s, r - 0.2, K.shade(SACK_COL, -0.18));
}
function stone(ctx, x, y, r, seed = 1) {
  ctx.save();
  ctx.drawImage(K.glowSprite('#1a0e06'), x - r * 1.3, y - r * 0.25, r * 2.6, r * 0.5);
  ctx.fillStyle = '#8a8276';
  ctx.beginPath();
  for (let k = 0; k <= 10; k++) {
    const a = Math.PI + (k / 10) * Math.PI, rr = r * (0.85 + 0.25 * K.rnd(k, 500 + seed));
    const px = x + Math.cos(a) * rr * 1.25, py = y + Math.sin(a) * rr * 0.95;
    k ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
  }
  ctx.quadraticCurveTo(x + r * 0.6, y + r * 0.12, x, y + r * 0.1); ctx.quadraticCurveTo(x - r * 0.7, y + r * 0.12, x - r * 1.2, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.rgba('#fff4e0', 0.28); ctx.beginPath(); ctx.ellipse(x - r * 0.3, y - r * 0.55, r * 0.45, r * 0.18, -0.2, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.rgba('#2a2018', 0.25); ctx.beginPath(); ctx.ellipse(x + r * 0.45, y - r * 0.2, r * 0.5, r * 0.3, 0.3, 0, K.TAU); ctx.fill();
  ctx.restore();
}
function cup(ctx, x, y, h) {
  ctx.fillStyle = '#9a5a36'; ctx.beginPath(); ctx.moveTo(x - h * 0.42, y - h); ctx.lineTo(x + h * 0.42, y - h); ctx.lineTo(x + h * 0.32, y); ctx.lineTo(x - h * 0.32, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#6a8a9a'; ctx.beginPath(); ctx.ellipse(x, y - h, h * 0.42, h * 0.1, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.rgba('#ffffff', 0.18); ctx.fillRect(x - h * 0.3, y - h * 0.9, h * 0.1, h * 0.75);
}
function bucket(ctx, x, y, s, tilt) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(-1.1 * tilt);
  ctx.fillStyle = '#6a4a2e'; ctx.beginPath(); ctx.moveTo(-0.05 * s, -0.02 * s); ctx.lineTo(0.05 * s, -0.02 * s); ctx.lineTo(0.04 * s, 0.06 * s); ctx.lineTo(-0.04 * s, 0.06 * s); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = Math.max(1, 0.006 * s); ctx.beginPath(); ctx.ellipse(0, -0.02 * s, 0.05 * s, 0.012 * s, 0, 0, K.TAU); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -0.03 * s, 0.045 * s, Math.PI, 0); ctx.stroke();
  ctx.restore();
}
// the porter's load: a big cloth bundle tied with rope (x, y = its centre; s = body px)
function porterLoad(ctx, x, y, s, r = 0) {
  const w = 0.3 * s, h = 0.34 * s;
  ctx.save(); ctx.translate(x, y); ctx.rotate(r);
  ctx.fillStyle = '#8a7350'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, w * 0.3); ctx.fill();
  const g = ctx.createLinearGradient(-w / 2, 0, w / 2, 0); g.addColorStop(0, K.rgba('#000000', 0.25)); g.addColorStop(0.6, K.rgba('#000000', 0)); g.addColorStop(1, K.rgba('#fff0d0', 0.12));
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, w * 0.3); ctx.fill();
  ctx.fillStyle = '#b05a3a'; ctx.fillRect(-w / 2, -h * 0.08, w, h * 0.12);
  ctx.strokeStyle = '#4a3420'; ctx.lineWidth = Math.max(1.2, 0.01 * s);
  ctx.beginPath(); ctx.moveTo(-w / 2, -h * 0.3); ctx.lineTo(w / 2, -h * 0.32); ctx.moveTo(-w / 2, h * 0.3); ctx.lineTo(w / 2, h * 0.28); ctx.moveTo(-w * 0.1, -h / 2); ctx.lineTo(-w * 0.08, h / 2); ctx.stroke();
  ctx.fillStyle = '#7a6448'; ctx.beginPath(); ctx.ellipse(0, -h / 2, w * 0.22, h * 0.07, 0, 0, K.TAU); ctx.fill();
  ctx.restore();
}

// ------------------------------------------------------------------ the merchant's camel
const CM = { i: 0, X: 760, Y: GY + 40, sc: 1, col: CM_COL };
function camelM(t) {
  const c = { ...CM, facing: 1, camel: true, load: t >= 17.7 ? 1 : 0 };
  const chew = Math.sin(t * 2.3) * 0.008, nod = Math.sin(t * 0.7);
  let kF = 1, kR = 1, n0 = 0.012 * nod, n1 = 0.01 * nod + chew, head = 0.1 + 0.05 * nod, walk = null;
  // it turns its head a little towards the men when the sack is laid on
  const lk = pulse(t, 17.6, 18.0, 18.8, 19.4); n0 += -0.05 * lk; head += -0.12 * lk;
  if (t >= 21.0) {
    kF = 0; kR = 0;
    const m = walkState('M', K.clamp(t, 21.0, 25.4)); c.X = m.X - 400;
    walk = { ph: (c.X - 660) / (CSTEP * CH), w: pulse(t, 21.0, 21.15, 23.05, 23.3) };
    head = 0.12 + 0.05 * nod; n0 = 0.012 * nod; n1 = 0.01 * nod + chew * 0.6;
    if (t > 23.4) { n1 += 0.1 * pulse(t, 24.0, 24.8, 27.0, 27.8); head += 0.25 * pulse(t, 24.0, 24.8, 27.0, 27.8); }
  }
  c.P = camelPose({ kF, kR, walk, neck: [n0, n1], head, tail: 0.02 * Math.sin(t * 1.1) + 0.03 * Math.max(0, Math.sin(t * 0.37)) ** 8, bob: 0.003 * Math.sin(t * 0.9), blanket: ['#7a3a5a', '#efdcb2'] });
  return c;
}

// ------------------------------------------------------------------ the men
const GDOOR = { x: -610, w: 120, h: 220 }, ALLEY = { x: -60, w: 150, h: 250 }, GATE = ALLEY;
const SACK = { X: 745, Y: GY + 95 };
// T: the traveller
function stateT(t) {
  const a = { who: 'T', X: -560, Y: GY + 40, sc: 1, facing: 1, look: LOOK.T, on: t >= 1.6 && t < 14.4 };
  if (!a.on) return a;
  let lean = 0.02, head = breathe(t), hf = REST[0];
  const ws = walkState('T', t); a.X = ws.X; a.facing = ws.dir;
  if (ws.walking) { a.pose = K.walkPose(ws.walking.dist, { lean: 0.06, staff: true }); return a; }
  if (t < 12.0) {
    // lost at the corner: he looks back the way he came, then on, then up the side alley; then at the man in green
    a.facing = turn(t, 5.7, 1, -1, 0.35); if (t > 6.7) a.facing = turn(t, 6.7, -1, 1, 0.35); if (t > 8.2) a.facing = turn(t, 8.2, 1, -1, 0.35);
    if (t > 11.05) a.facing = turn(t, 11.05, -1, 1, 0.35);
    head += -0.08 * pulse(t, 7.0, 7.3, 7.8, 8.1) + 0.06 * pulse(t, 5.4, 5.6, 5.9, 6.1);
    hf = mixP(hf, CHEST, pulse(t, 9.5, 9.75, 9.95, 10.15));
    hf = mixP(hf, [0.24, -0.6], pulse(t, 10.1, 10.35, 10.7, 10.95));      // the open hand: which way?
    lean += 0.04 * pulse(t, 10.1, 10.35, 10.7, 10.95);
    a.pose = stand(lean, [hf, [0.15, -0.53]], head); return a;
  }
  // a hand on his chest to the man in green, then on his way
  a.facing = turn(t, 12.9, 1, -1, 0.3); if (t > 13.45) a.facing = turn(t, 13.45, -1, 1, 0.3);
  hf = mixP(hf, CHEST, pulse(t, 13.0, 13.2, 13.35, 13.5));
  a.pose = stand(lean, [hf, [0.15, -0.53]], head + 0.06 * pulse(t, 13.0, 13.2, 13.35, 13.5)); return a;
}
// G: the man in green
function stateG(t) {
  const a = { who: 'G', X: -550, Y: GY + 50, sc: 1, facing: 1, look: LOOK.G, on: t >= 6.1 && t < 21.2 };
  if (!a.on) return a;
  let lean = 0.01, head = breathe(t, 1.1), hn = REST[1], hf = REST[0];
  if (t < 7.6) {
    // out of his door into the street
    const u = io(t, 6.6, 7.6);
    a.X = K.lerp(-550, -470, u); a.Y = K.lerp(BASE + 12, GY + 50, u); a.sc = K.lerp(0.93, 1, u); a.dim = 0.5 * (1 - u);
    if (t > 6.6) { a.pose = K.walkPose((t - 6.6) * 1.6, { lean: 0.04 }); return a; }
    a.pose = stand(0.02, REST, 0.02); return a;
  }
  const ws = walkState('G', t); a.X = ws.X; a.facing = ws.dir;
  if (ws.walking) { a.pose = K.walkPose(ws.walking.dist, { lean: 0.05 }); return a; }
  if (t < 14.0) {
    a.facing = 1;
    hn = mixP(hn, CHEST, pulse(t, 9.4, 9.65, 9.85, 10.05));
    // he points the way down the street (over the traveller's shoulder)
    hn = mixP(hn, [0.34, -0.99], pulse(t, 10.9, 11.2, 11.75, 12.0));
    lean += 0.03 * pulse(t, 10.9, 11.2, 11.75, 12.0); head += -0.04 * pulse(t, 10.9, 11.2, 11.75, 12.0);
    hn = mixP(hn, CHEST, pulse(t, 13.05, 13.25, 13.4, 13.6)); head += 0.05 * pulse(t, 13.05, 13.25, 13.4, 13.6);
    a.pose = stand(lean, [hf, hn], head); return a;
  }
  if (t < 19.6) {
    // the merchant's sack: an open hand (let me help), then together they lift it onto the camel
    a.facing = 1;
    hn = mixP(hn, [0.26, -0.56], pulse(t, 15.7, 15.95, 16.1, 16.3));
    const sk = sackAt(t), grip = io(t, 16.3, 16.75);
    const L = toLocal(a, sk[0] - 0.34 * 0.26 * MH, sk[1]), L2 = toLocal(a, sk[0] - 0.3 * 0.26 * MH, sk[1] + 12);
    hn = mixP(hn, L, grip); hf = mixP(hf, L2, grip);
    const rel = io(t, 17.62, 17.9); hn = mixP(hn, REST[1], rel); hf = mixP(hf, REST[0], rel);
    lean += 0.45 * pulse(t, 16.3, 16.75, 16.85, 17.4) - 0.05 * pulse(t, 17.0, 17.3, 17.5, 17.7);
    head += 0.1 * pulse(t, 16.3, 16.75, 16.85, 17.4);
    hn = mixP(hn, CHEST, pulse(t, 18.3, 18.55, 18.75, 19.0)); head += 0.06 * pulse(t, 18.3, 18.55, 18.75, 19.0);
    a.pose = stand(lean, [hf, hn], head); return a;
  }
  a.facing = -1; a.pose = stand(lean, [hf, hn], head); return a;
}
// the sack the merchant cannot lift alone (centre, world)
function sackAt(t) {
  const sh = 0.26 * MH, g = [SACK.X, SACK.Y - 0.48 * sh];
  const tryU = pulse(t, 14.6, 14.95, 15.0, 15.2), shake = 3 * Math.sin(t * 40) * tryU;
  if (t < 16.85) return [g[0] + shake, g[1] - 22 * tryU];
  const fl = camelPts(camelM(17.7)).flank, u = io(t, 16.85, 17.65);
  return [K.lerp(g[0], fl[0], u), K.lerp(g[1], fl[1], u) - 95 * Math.sin(Math.PI * u)];
}
// M: the merchant
function stateM(t) {
  const a = { who: 'M', X: 850, Y: GY + 70, sc: 1, facing: -1, look: LOOK.M, on: t < 28.6 };
  if (!a.on) return a;
  let lean = 0.02, head = breathe(t, 0.6), hn = REST[1], hf = REST[0];
  if (t < 21.0) {
    const sk = sackAt(t), R1 = toLocal(a, sk[0] + 0.34 * 0.26 * MH, sk[1]), R2 = toLocal(a, sk[0] + 0.3 * 0.26 * MH, sk[1] + 12);
    // alone: he grips it, strains, it drops back; a hand to his back
    const g1 = pulse(t, 14.0, 14.3, 15.15, 15.4), g2 = io(t, 16.3, 16.75) * (1 - io(t, 17.62, 17.9));
    const g = Math.max(g1, g2);
    hn = mixP(hn, R1, g); hf = mixP(hf, R2, g);
    lean += 0.5 * pulse(t, 14.0, 14.3, 14.55, 14.8) + 0.3 * pulse(t, 14.8, 14.9, 15.1, 15.3) + 0.45 * pulse(t, 16.3, 16.75, 16.85, 17.4);
    head += 0.12 * g - 0.08 * pulse(t, 14.6, 14.8, 15.0, 15.2);
    hf = mixP(hf, [-0.1, -0.52], pulse(t, 15.4, 15.7, 15.9, 16.2)); head += 0.05 * Math.sin(t * 6) * pulse(t, 15.4, 15.6, 15.9, 16.1);
    head += 0.05 * pulse(t, 16.0, 16.15, 16.2, 16.35);
    hn = mixP(hn, CHEST, pulse(t, 18.0, 18.25, 18.55, 18.8)); head += 0.08 * pulse(t, 18.0, 18.25, 18.55, 18.8);
    a.facing = t < 19.3 ? -1 : turn(t, 19.3, -1, 1, 0.35);
    hn = mixP(hn, [0.26, -0.56], pulse(t, 19.8, 20.1, 20.5, 20.8));
    a.pose = stand(lean, [hf, hn], head); return a;
  }
  const ws = walkState('M', t); a.X = ws.X; a.facing = 1; a.Y = GY + 70;
  if (t < 23.2) { a.rope = 1; const p = K.walkPose(ws.walking ? ws.walking.dist : 0, { lean: 0.05 }); p.hands[0] = [-0.14, -0.5]; a.pose = p; return a; }
  if (t < 25.5) {
    // he draws water (hand over hand), takes the bucket and pours a cup
    if (t < 24.7) {
      const ph = (t - 23.3) * K.TAU / 0.9, on = pulse(t, 23.2, 23.35, 24.6, 24.7);
      hn = mixP(REST[1], [0.22, -0.82 + 0.1 * Math.sin(ph + 1.6)], on); hf = mixP(REST[0], [0.2, -0.82 - 0.1 * Math.sin(ph + 1.6)], on);
      lean += -0.04 * on + 0.04 * Math.sin(ph) * on; head += -0.08 * on; a.pull = on > 0.5;
      a.pose = stand(lean, [hf, hn], head); return a;
    }
    const tilt = io(t, 24.95, 25.1) * (1 - io(t, 25.3, 25.45));
    a.bucket = tilt; a.pose = stand(lean + 0.04, [[0.2, -0.5], [0.27, -0.6 + 0.02 * tilt]], head + 0.1); return a;
  }
  a.Y = K.lerp(GY + 70, GY + 92, io(t, 25.5, 26.4));
  if (ws.walking) { a.cup = 'far'; const p = K.walkPose(ws.walking.dist * 0.9, { lean: 0.03, stride: 0.5 }); p.hands[0] = [0.12, -0.52]; a.pose = p; return a; }
  // he gives the cup to the porter first
  const off = pulse(t, 26.5, 26.85, 27.0, 27.35);
  hn = mixP(REST[1], [0.24, -0.42], off); if (t < 26.7) hn = mixP([0.12, -0.52], hn, io(t, 26.44, 26.7));
  a.cup = t < 27.1 ? 'near' : null; lean += 0.12 * off; head += 0.08 * off;
  hn = mixP(hn, CHEST, pulse(t, 28.1, 28.3, 28.45, 28.6)); head += 0.05 * pulse(t, 28.1, 28.3, 28.45, 28.6);
  a.pose = stand(lean, [hf, hn], head); return a;
}
// P: the porter
function stateP(t) {
  const a = { who: 'P', X: 1680, Y: GY + 80, sc: 1, facing: -1, look: LOOK.P, on: t >= 20.4 };
  if (!a.on) return a;
  let lean = 0.02, head = breathe(t, 2.1);
  if (t < 28.6) {
    // worn out by the well, his load beside him: he wipes his brow; he takes the cup and drinks; a hand on his chest
    let hn = [0.19, -0.16], hf = [0.17, -0.17], ln = 0.2, hd = 0.28;
    hn = mixP(hn, [0.09, -0.62], pulse(t, 21.3, 21.6, 21.8, 22.1)); hd += -0.06 * pulse(t, 21.3, 21.6, 21.8, 22.1);
    hd += -0.25 * io(t, 26.2, 26.6); ln += -0.12 * io(t, 26.2, 26.6);
    const take = io(t, 26.9, 27.12), drink = pulse(t, 27.3, 27.55, 27.75, 27.95);
    hn = mixP(hn, [0.16, -0.36], take); hn = mixP(hn, [0.08, -0.5], drink); hd += -0.1 * drink;
    a.cup = t >= 27.1 && t < 28.0 ? 'near' : null;
    hf = mixP(hf, [0.05, -0.42], pulse(t, 28.0, 28.2, 28.4, 28.6)); hd += 0.06 * pulse(t, 28.0, 28.2, 28.4, 28.6);
    a.loadGround = true;
    a.pose = K.sitPose({ lean: ln + breathe(t), hands: [hf, hn], headTilt: hd }); return a;
  }
  a.Y = GY + 60; a.facing = 1; a.loadBack = true;
  const ws = walkState('P', t); a.X = ws.X;
  if (t < 35.6) {
    if (ws.walking) { a.pose = K.walkPose(ws.walking.dist, { lean: 0.14 }); if (t > 34.3) a.Y = K.lerp(GY + 16, GY + 60, io(t, 34.3, 35.4)); return a; }
    if (t >= 32.05 && t < 32.85) {
      // carrying the stone to the foot of the wall
      const u = K.prog(t, 32.05, 32.85); a.X = K.lerp(2260, 2360, u); a.Y = K.lerp(GY + 60, GY + 16, u);
      const p = K.walkPose((t - 32.05) * 1.3, { lean: 0.16, stride: 0.45 }); const st = stoneAt(t), L = toLocal(a, st[0], st[1]);
      p.hands = [[L[0] - 0.05, L[1]], [L[0] + 0.05, L[1]]]; a.pose = p; return a;
    }
    if (t >= 32.85) { a.X = 2360; a.Y = GY + 16; }
    if (t >= 34.1 && t < 34.3) { a.X = 2360; a.Y = GY + 16; }
    // he sees the stone, bends, lifts it; sets it down by the wall; brushes his hands
    const st = stoneAt(t), L = toLocal(a, st[0], st[1]);
    const look = pulse(t, 30.5, 30.8, 31.0, 31.2), hold = io(t, 31.05, 31.5) * (1 - io(t, 33.4, 33.7));
    let hn = mixP(REST[1], [L[0] + 0.05, L[1]], hold), hf = mixP(REST[0], [L[0] - 0.05, L[1] + 0.01], hold);
    const bend = pulse(t, 31.0, 31.45, 31.6, 32.0) + pulse(t, 32.9, 33.3, 33.5, 33.9);
    const brush = pulse(t, 33.7, 33.8, 34.0, 34.1), bx = 0.02 * Math.sin(t * 30) * brush;
    hn = mixP(hn, [0.14 + bx, -0.55], brush); hf = mixP(hf, [0.12 - bx, -0.57], brush);
    a.stone = hold > 0.5;
    a.pose = stand(lean + 0.1 + 0.6 * bend, [hf, hn], head + 0.2 * look + 0.15 * bend); return a;
  }
  // the old man on his bench (walking on, he passes behind the bench, along the wall)
  if (t >= 42.0) a.Y = K.lerp(GY + 60, GY + 10, io(t, 42.0, 42.7));
  if (ws.walking) { a.pose = K.walkPose(ws.walking.dist, { lean: 0.12 }); return a; }
  if (t < 42.0) a.X += 72 * pulse(t, 40.15, 40.45, 41.3, 41.6);
  let hn = REST[1], hf = REST[0];
  hn = mixP(hn, CHEST, pulse(t, 37.45, 37.7, 37.9, 38.15)); head += 0.06 * pulse(t, 37.45, 37.7, 37.9, 38.15);
  // kind words: an open hand, twice, gently
  for (const [g0] of [[38.3], [39.0]]) { hn = mixP(hn, [0.24, -0.6], pulse(t, g0, g0 + 0.2, g0 + 0.45, g0 + 0.65)); head += 0.03 * pulse(t, g0, g0 + 0.2, g0 + 0.45, g0 + 0.65); }
  const sh = toLocal(a, 3078, GY - 116);
  hn = mixP(hn, [Math.min(0.3, sh[0]), sh[1]], pulse(t, 40.4, 40.65, 41.05, 41.3)); lean += 0.12 * pulse(t, 40.4, 40.65, 41.05, 41.3);
  hn = mixP(hn, CHEST, pulse(t, 41.4, 41.6, 41.75, 41.95));
  a.pose = stand(lean + 0.06, [hf, hn], head + 0.04); return a;
}
// the stone in the lane: on the ground, in his hands, set down by the wall
function stoneAt(t) {
  if (t < 31.5) return [2330, GY + 64];
  if (t < 32.05) { const u = io(t, 31.5, 32.0); return [K.lerp(2330, 2320 + 0.0, u), K.lerp(GY + 64, GY - 110, u)]; }
  if (t < 32.85) { const u = K.prog(t, 32.05, 32.85); return [K.lerp(2260, 2360, u) + 0.2 * MH, K.lerp(GY - 104, GY - 148, u)]; }
  if (t < 33.45) { const u = io(t, 32.9, 33.4); return [2360 + 0.2 * MH + 10 * u, K.lerp(GY - 148, BASE + 30, u)]; }
  return [2440, BASE + 30];
}
// O: the old man
function stateO(t) {
  const a = { who: 'O', X: 3080, Y: GY + 46, sc: 1, facing: -1, look: LOOK.O, on: t >= 34.5 };
  if (!a.on) return a;
  let ln = 0.22, hd = 0.34 + breathe(t), hn = [0.19, -0.16 - 0.12], hf = [0.17, -0.17 - 0.12];
  const up = io(t, 37.7, 38.3), straight = io(t, 39.5, 40.3);
  hd += -0.24 * up - 0.12 * straight; ln += -0.08 * up - 0.12 * straight;
  hn = mixP(hn, [0.06, -0.54], pulse(t, 40.0, 40.25, 40.6, 40.85)); hd += 0.06 * pulse(t, 40.0, 40.25, 40.6, 40.85);
  hn = mixP(hn, [0.2, -0.78], pulse(t, 42.4, 42.7, 43.4, 43.8)); hn[0] += 0.02 * Math.sin(t * 9) * pulse(t, 42.6, 42.8, 43.2, 43.5);
  a.pose = K.sitPose({ seat: 0.12, lean: ln, hands: [hf, hn], headTilt: hd }); return a;
}
// passers-by far down the street (dawn and dusk only)
function passers(t) {
  const out = [];
  for (const [who, t0, t1, x0, v, Y, sc] of [['X1', 1.0, 7.6, -1400, 90, BASE + 26, 0.82], ['X2', 1.0, 7.6, 700, -60, BASE + 30, 0.8], ['X1', 43.6, 60, 3700, -105, BASE + 26, 0.84], ['X2', 43.6, 60, 2500, 90, BASE + 32, 0.8]]) {
    if (t < t0 || t >= t1) continue;
    const X = x0 + v * (t - t0);
    out.push({ who, X, Y, sc, facing: Math.sign(v), look: LOOK[who], on: true, dim: 0.35, pose: K.walkPose((Math.abs(v) * (t - t0)) / (MH * sc), { lean: 0.05 }) });
  }
  return out;
}

// ------------------------------------------------------------------ the street (world X; walls on BASE)
const FACS = [
  { x0: -1500, w: 600, h: 300, col: '#e0c8a4', par: 'round', seed: 31, kind: 'wall' },
  { x0: -900, w: 640, h: 420, col: '#e8d3b2', par: 'crenel', seed: 32, wins: [[110, -310, 'square'], [530, -320, 'arch']], door: { x: 290, w: 120, h: 220, k: 'anim', col: '#6e4a2c' } },
  { x0: -260, w: 520, h: 340, col: '#dfc6a2', par: 'round', seed: 33, kind: 'wall', door: { x: 200, w: 150, h: 250, k: 'gate', col: '#6e4a2c' } },
  { x0: 260, w: 900, h: 300, col: '#e2caa6', par: 'round', seed: 34, kind: 'wall' },
  { x0: 1160, w: 700, h: 460, col: '#ead6b6', par: 'crenel', seed: 35, wins: [[150, -340, 'arch'], [560, -340, 'square']] },
  { x0: 1860, w: 800, h: 300, col: '#e0c8a4', par: 'round', seed: 36, kind: 'wall' },
  { x0: 2660, w: 760, h: 420, col: '#e6d0ae', par: 'crenel', seed: 37, wins: [[140, -300, 'square'], [640, -300, 'arch']], door: { x: 380, w: 120, h: 220, k: 'wood', col: '#6a4428' } },
  { x0: 3420, w: 800, h: 330, col: '#dfc6a2', par: 'round', seed: 38, kind: 'wall' },
  { x0: 4220, w: 700, h: 400, col: '#e8d3b2', par: 'crenel', seed: 39, wins: [[200, -300, 'square'], [520, -300, 'arch']], door: { x: 300, w: 120, h: 220, k: 'wood', col: '#6e4a2c' } },
  { x0: 4920, w: 900, h: 310, col: '#e0c8a4', par: 'round', seed: 40, kind: 'wall' },
];
const WALL_END = 1e9;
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
  const col = f.col, Sd = f.seed;
  const g = x.createLinearGradient(0, -h, 0, 0);
  g.addColorStop(0, K.shade(col, 0.08)); g.addColorStop(0.7, col); g.addColorStop(1, K.shade(col, -0.16));
  wallPath(x, f, 3); x.fillStyle = g; x.fill();
  x.save(); wallPath(x, f, 3); x.clip();
  for (let i = 0; i < (w * h) / 260; i++) {
    const cx = K.rnd(i, Sd) * w, cy = -K.rnd(i, Sd + 1) * h;
    K.dab(x, cx, cy, 18 + K.rnd(i, Sd + 2) * 60, 3 + K.rnd(i, Sd + 3) * 7, (K.rnd(i, Sd + 4) - 0.5) * 0.25, K.shade(col, (K.rnd(i, Sd + 5) - 0.5) * 0.18), 0.32, i + Sd * 1000, 3);
  }
  const nPatch = f.kind === 'wall' ? 3 : 2;
  for (let p = 0; p < nPatch; p++) {
    const px = K.rr(p, Sd + 6, 20, w - 80), py = -K.rr(p, Sd + 7, 30, h - 60), pw = K.rr(p, Sd + 8, 40, 90), ph = K.rr(p, Sd + 9, 24, 50);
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
    const sx = K.rr(s, Sd + 10, 6, w - 6), L = K.rr(s, Sd + 11, 30, 120);
    const sg = x.createLinearGradient(0, -h + 20, 0, -h + 20 + L); sg.addColorStop(0, K.rgba('#5a3e28', 0.16)); sg.addColorStop(1, K.rgba('#5a3e28', 0));
    x.fillStyle = sg; x.fillRect(sx, -h + 20, K.rr(s, Sd + 12, 3, 9), L);
  }
  if (f.kind === 'wall') {
    x.strokeStyle = K.rgba('#3a2414', 0.5); x.lineWidth = 1.6;
    for (let q = 0; q < 5; q++) {
      let cx = K.rr(q, Sd + 13, 10, w - 10), cy = -K.rr(q, Sd + 14, 20, h - 30);
      x.beginPath(); x.moveTo(cx, cy);
      for (let st = 0; st < 6; st++) { cx += K.rr(q * 7 + st, Sd + 15, -10, 10); cy += K.rr(q * 7 + st, Sd + 16, 8, 18); x.lineTo(cx, cy); }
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
  } else {
    x.beginPath(); x.moveTo(-3, -h + 4);
    for (let u = 0; u <= w; u += 4) x.lineTo(u, -h - 6 - 5 * Math.abs(Math.sin((u / w) * Math.PI * Math.round(w / 70))));
    x.lineTo(w + 3, -h + 4); x.closePath(); x.fill();
  }
  if (f.kind !== 'wall') {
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
      x.restore();
      x.fillStyle = '#3a2a1c'; x.beginPath(); x.arc(dx + dw * 0.78, -dh * 0.45, 3.2, 0, K.TAU); x.fill();
    }
    x.fillStyle = K.shade(col, -0.22); x.beginPath(); x.roundRect(dx - 8, -6, dw + 16, 8, 3); x.fill();
  }
  return { c, f, pad, top, X0: f.x0 - pad, Y0: BASE - h - top, w: w + 2 * pad, h: h + top + 6 };
}
function facades(x, cam) {
  x.imageSmoothingQuality = 'high';
  for (const s of SPR) {
    const [sx, sy, z] = S(cam, s.X0, s.Y0);
    const w = s.w * z, h = s.h * z;
    if (sx > W || sx + w < 0) continue;
    x.drawImage(s.c, sx, sy, w, h);
  }
}
function paintWindow(x, f, wd) {
  const [cx, cy, kind] = wd, dark = '#22160e';
  let rect;
  if (kind === 'square') {
    x.fillStyle = K.shade(f.col, 0.1); x.fillRect(cx - 30, cy - 30, 60, 60);
    x.fillStyle = dark; x.fillRect(cx - 24, cy - 24, 48, 48);
    x.strokeStyle = '#5a3c24'; x.lineWidth = 3; for (let k = -1; k <= 1; k++) { x.beginPath(); x.moveTo(cx + k * 12, cy - 24); x.lineTo(cx + k * 12, cy + 24); x.stroke(); }
    x.fillStyle = '#6a4a30'; x.fillRect(cx - 30, cy + 24, 60, 6);
    rect = [cx - 24, cy - 24, 48, 48];
  } else if (kind === 'arch') {
    const w2 = 26, h2 = 62;
    x.fillStyle = K.shade(f.col, 0.1); x.beginPath(); x.roundRect(cx - w2 - 6, cy - h2 / 2 - 6, 2 * w2 + 12, h2 + 12, [w2 + 6, w2 + 6, 2, 2]); x.fill();
    x.fillStyle = dark; x.beginPath(); x.roundRect(cx - w2, cy - h2 / 2, 2 * w2, h2, [w2, w2, 1, 1]); x.fill();
    x.fillStyle = '#6e4a2c';
    x.beginPath(); x.roundRect(cx - w2 - 16, cy - h2 / 2 + 10, 14, h2 - 10, 2); x.fill();
    x.beginPath(); x.roundRect(cx + w2 + 2, cy - h2 / 2 + 10, 14, h2 - 10, 2); x.fill();
    rect = [cx - w2, cy - h2 / 2, 2 * w2, h2];
  }
  if (rect) WINS.push({ X: f.x0 + rect[0] + rect[2] / 2, Y: BASE + rect[1] + rect[3] / 2, w: rect[2], h: rect[3], k: K.rnd(WINS.length, 78) });
}
// the town gate: open; through it the bright street of the town (houses, a palm)
function gateView(x, cam, t, P) {
  const [dx0, dy0, z] = S(cam, GATE.x, BASE - GATE.h), [dx1, dy1] = S(cam, GATE.x + GATE.w, BASE);
  if (dx1 < -50 || dx0 > W + 50) return;
  const r = (dx1 - dx0) / 2;
  x.save(); x.beginPath(); x.moveTo(dx0, dy1); x.lineTo(dx0, dy0 + r); x.arc(dx0 + r, dy0 + r, r, Math.PI, 0); x.lineTo(dx1, dy1); x.closePath(); x.clip();
  const g = x.createLinearGradient(0, dy0, 0, dy1); g.addColorStop(0, '#3a2a1e'); g.addColorStop(0.45, '#6a5038'); g.addColorStop(0.62, K.mix(P.hor, '#8a6a4a', 0.4)); g.addColorStop(1, K.shade(P.ground, -0.05));
  x.fillStyle = g; x.fillRect(dx0, dy0, dx1 - dx0, dy1 - dy0);
  const hy = dy0 + (dy1 - dy0) * 0.62, ww = dx1 - dx0;
  x.fillStyle = K.mix(P.mid1, '#ffffff', 0.15);
  x.fillRect(dx0 - 4, hy - ww * 0.42, ww * 0.38, ww * 0.42); x.fillRect(dx0 + ww * 0.66, hy - ww * 0.5, ww * 0.4, ww * 0.5);
  x.fillStyle = K.mix(P.mid1, '#5a4a3a', 0.35); x.fillRect(dx0 + ww * 0.1, hy - ww * 0.26, ww * 0.08, ww * 0.16); x.fillRect(dx0 + ww * 0.78, hy - ww * 0.36, ww * 0.08, ww * 0.14);
  // the shade of the vaulted passage over the top of the opening
  const sg = x.createLinearGradient(0, dy0, 0, hy - ww * 0.3); sg.addColorStop(0, K.rgba('#24170f', 0.95)); sg.addColorStop(1, K.rgba('#24170f', 0));
  x.fillStyle = sg; x.fillRect(dx0, dy0, ww, hy - ww * 0.3 - dy0);
  // the two open leaves folded back against the jambs
  x.fillStyle = '#6e4a2c'; x.fillRect(dx0, dy0 + r * 0.6, ww * 0.12, dy1 - dy0); x.fillRect(dx1 - ww * 0.12, dy0 + r * 0.6, ww * 0.12, dy1 - dy0);
  x.fillStyle = K.rgba('#000000', 0.3); x.fillRect(dx0 + ww * 0.12, dy0, ww * 0.06, dy1 - dy0); x.fillRect(dx1 - ww * 0.18, dy0, ww * 0.06, dy1 - dy0);
  x.restore();
}
// the green man's door: it opens at dawn (warm dim light inside); the leaf swings back on its hinge
function doorLeaf(x, cam, t, P) {
  const [dx0, dy0, z] = S(cam, GDOOR.x, BASE - GDOOR.h), [dx1, dy1] = S(cam, GDOOR.x + GDOOR.w, BASE);
  if (dx1 < -50 || dx0 > W + 50) return;
  const open = 0.85 * io(t, 5.9, 6.5) * (1 - 0.65 * io(t, 9.0, 9.8)), r = (dx1 - dx0) / 2;
  x.save(); x.beginPath(); x.moveTo(dx0, dy1); x.lineTo(dx0, dy0 + r); x.arc(dx0 + r, dy0 + r, r, Math.PI, 0); x.lineTo(dx1, dy1); x.closePath(); x.clip();
  const g = x.createLinearGradient(0, dy0, 0, dy1); g.addColorStop(0, '#2a1a10'); g.addColorStop(1, '#6a4428');
  x.fillStyle = g; x.fillRect(dx0, dy0, dx1 - dx0, dy1 - dy0);
  const w = (dx1 - dx0) * (1 - 0.82 * open);
  x.fillStyle = '#6e4a2c'; x.fillRect(dx1 - w, dy0, w, dy1 - dy0);
  x.fillStyle = K.rgba('#000000', 0.12 + 0.3 * open); x.fillRect(dx1 - w, dy0, w, dy1 - dy0);
  x.strokeStyle = K.rgba('#2a1a10', 0.5); x.lineWidth = 2 * z;
  for (let k = 1; k < 4; k++) { const u = dx1 - w + (w * k) / 4; x.beginPath(); x.moveTo(u, dy0); x.lineTo(u, dy1); x.stroke(); }
  x.fillStyle = '#c9a868'; x.beginPath(); x.arc(dx1 - w + w * 0.18, dy0 + (dy1 - dy0) * 0.52, 5 * z, 0, K.TAU); x.fill();
  x.restore();
}
function castShadow(ctx, sx, sy, s, P, a) {
  const L = P.shadowL;
  if (L <= 0.05) return;
  ctx.save(); ctx.globalAlpha = 0.2 * Math.min(1, L) * (1 - 0.7 * (a.dim || 0));
  ctx.translate(sx, sy); ctx.transform(1, 0, P.dir * L * 0.9, 0.12, 0, 0);
  ctx.drawImage(K.glowSprite('#1a0e06'), -s * 0.16, -s * 1.0, s * 0.32, s * 1.0);
  ctx.restore();
}
function sky(ctx, t, P, cam) {
  const hz = cam.hz;
  const g = ctx.createLinearGradient(0, Math.min(0, hz - 1500), 0, hz);
  g.addColorStop(0, P.top); g.addColorStop(0.5, P.mid); g.addColorStop(0.86, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, Math.max(0, hz + 2));
  ctx.fillStyle = P.hor; ctx.fillRect(0, hz, W, H - hz);
  const w = 2400, h = 820, sc = 1 + (cam.z - 1) * 0.04, y = hz - 230 - h * sc, off = -(((t * 9 + cam.x * 0.04) % w) + w) % w;
  ctx.save();
  for (const [c, a] of [[CLOUD[0], 0.85], [CLOUD[1], 0.85 * P.gold]]) {
    if (a <= 0.01) continue;
    ctx.globalAlpha = a;
    for (let x = off; x < W; x += w * sc) ctx.drawImage(c, x, y, w * sc + 1, h * sc);
  }
  ctx.restore();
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
function far(ctx, cam, t, P) {
  const hz = cam.hz, zp = 1 + (cam.z - 1) * 0.08;
  ctx.fillStyle = P.far; ctx.beginPath(); ctx.moveTo(0, hz + 4);
  for (let sx = 0; sx <= W + 10; sx += 10) { const X = (sx - cam.cx) / zp + cam.x * 0.08; ctx.lineTo(sx, hz - (40 + 90 * K.fbm1(X / 700, 5, 3) + 40 * K.fbm1(X / 210, 6, 2)) * zp); }
  ctx.lineTo(W, hz + 4); ctx.closePath(); ctx.fill();
  K.haze(ctx, hz - 10, 70, P.hazeC, P.hazeA);
  const zp2 = 1 + (cam.z - 1) * 0.22, col = K.mix(K.mix(P.far, P.mid1, 0.5), '#6a7a54', 0.3);
  for (const p of FARP) {
    const sx = cam.cx + (p.X - cam.x * 0.22) * zp2; if (sx < -60 || sx > W + 60) continue;
    palm(ctx, sx, hz + 6, p.h * zp2, 0.6 * Math.sin(p.i + t * 0.3), col);
  }
}
function midTown(ctx, cam, t, P) {
  const p = 0.5, zp = 1 + (cam.z - 1) * p, base = cam.hz + 30 * zp;
  for (const m of MID) {
    const sx = cam.cx + (m.X - cam.x * p) * zp, w = m.w * zp;
    if (sx + w < -80 || sx > W + 80) continue;
    const col = K.shade(P.mid1, m.k), h = m.h * zp;
    ctx.fillStyle = col;
    if (m.type === 'palm') { palm(ctx, sx, base, h, 0.5 * Math.sin(t * 0.7 + m.i), K.shade(K.mix(P.mid1, '#56703c', 0.55), m.k), K.mix(col, '#7a5a3c', 0.4)); continue; }
    ctx.fillRect(sx, base - h, w, h + 4);
    if (m.type === 'dome') { ctx.beginPath(); ctx.ellipse(sx + w / 2, base - h, w * 0.32, w * 0.3, 0, Math.PI, 0); ctx.fill(); }
    for (let u = 4 * zp; u < w - 8 * zp; u += 18 * zp) { ctx.beginPath(); ctx.moveTo(sx + u, base - h); ctx.lineTo(sx + u + 6 * zp, base - h - 12 * zp); ctx.lineTo(sx + u + 12 * zp, base - h); ctx.fill(); }
    const nw = Math.max(1, Math.floor(w / (60 * zp)));
    ctx.fillStyle = K.shade(col, -0.25);
    for (let k = 0; k < nw; k++) { const wx = sx + (k + 0.5) * (w / nw), wy = base - h * 0.62; ctx.fillRect(wx - 4 * zp, wy - 8 * zp, 8 * zp, 14 * zp); }
  }
  K.haze(ctx, base - 30 * zp, 90 * zp, P.hazeC, P.hazeA * 0.8);
}
function ground(x, cam, t, P) {
  const yb = S(cam, 0, BASE)[1];
  // the open plain between the horizon and the yard (seen beyond the wall's end): hazy, darker dune bands
  if (yb > cam.hz) {
    const pg = x.createLinearGradient(0, cam.hz, 0, yb); pg.addColorStop(0, K.mix(P.hazeC, P.ground, 0.45)); pg.addColorStop(1, K.shade(P.ground, -0.04));
    x.fillStyle = pg; x.fillRect(0, cam.hz - 2, W, yb - cam.hz + 4);
    for (const [Y, a] of [[40, 0.1], [110, 0.12], [180, 0.1]]) {
      x.fillStyle = K.rgba('#8a6a4a', a); x.beginPath(); x.moveTo(0, S(cam, 0, Y)[1] + 30);
      for (let sx = 0; sx <= W + 20; sx += 20) { const X = (sx - cam.cx) / cam.z + cam.x; x.lineTo(sx, S(cam, X, Y + 10 * Math.sin(X / 300 + Y))[1]); }
      x.lineTo(W, S(cam, 0, Y)[1] + 30); x.closePath(); x.fill();
    }
  }
  const g = x.createLinearGradient(0, yb, 0, H);
  g.addColorStop(0, K.shade(P.ground, 0.04)); g.addColorStop(0.35, P.ground); g.addColorStop(1, P.groundD);
  x.fillStyle = g; x.fillRect(0, yb - 2, W, H - yb + 2);
  const z = cam.z, Xa = cam.x - cam.cx / z - 100, Xb = cam.x + (W - cam.cx) / z + 100;
  // the road beyond the wall: a paler beaten track
  if (Xb > WALL_END - 200) {
    const [r0] = S(cam, WALL_END - 120, 0), [, y0] = S(cam, 0, GY - 30), [, y1] = S(cam, 0, GY + 150);
    x.save(); x.beginPath(); x.rect(Math.max(0, r0), y0, W, y1 - y0); x.clip();
    const rg = x.createLinearGradient(0, y0, 0, y1); rg.addColorStop(0, K.rgba('#fff4dc', 0)); rg.addColorStop(0.5, K.rgba('#fff4dc', 0.14)); rg.addColorStop(1, K.rgba('#fff4dc', 0));
    x.fillStyle = rg; x.fillRect(0, y0, W, y1 - y0);
    x.restore();
  }
  for (let i = Math.floor(Xa / 30); i < Xb / 30; i++) {
    const X = i * 30 + K.rr(i, 55, 0, 26), Y = BASE + 24 + Math.pow(K.rnd(i, 56), 1.3) * 560;
    const [px, py] = S(cam, X, Y), r = (2 + 4 * K.rnd(i, 57)) * z;
    if (py > H + 10) continue;
    if (K.rnd(i, 58) < 0.45) {
      x.strokeStyle = K.rgba('#e8c878', 0.55); x.lineWidth = 1.6 * z;
      const a = K.rnd(i, 59) * Math.PI; x.beginPath(); x.moveTo(px - Math.cos(a) * 7 * z, py - Math.sin(a) * 2 * z); x.lineTo(px + Math.cos(a) * 7 * z, py + Math.sin(a) * 2 * z); x.stroke();
    } else {
      x.fillStyle = K.rgba(K.rnd(i, 60) < 0.5 ? '#6a4a30' : '#f4e2c4', 0.3);
      x.beginPath(); x.ellipse(px, py, r * 1.6, r * 0.7, 0, 0, K.TAU); x.fill();
    }
  }
  // camel tracks and footprints across the yard
  for (let i = Math.floor(Xa / 70); i < Xb / 70; i++) {
    const X = i * 70 + 20 * K.rnd(i, 61), Y = GY + 120 + 60 * Math.sin(i * 0.7);
    const [px, py] = S(cam, X, Y); x.fillStyle = K.rgba('#7a5a3a', 0.12);
    x.beginPath(); x.ellipse(px, py, 10 * z, 4 * z, 0, 0, K.TAU); x.fill();
  }
  const ao = x.createLinearGradient(0, yb - 4, 0, yb + 34 * z); ao.addColorStop(0, K.rgba('#2a1608', 0.4)); ao.addColorStop(1, K.rgba('#2a1608', 0));
  x.fillStyle = ao; x.fillRect(0, yb - 4, W, 38 * z + 4);
}
// the well in the little square, a palm, the old man's bench, jars by the doors, stones at the foot of the wall
const WELL = { X: 1520, Y: GY - 12 };
function well(x, cam, t, P) {
  const [wx, wy, z] = S(cam, WELL.X, WELL.Y);
  if (wx < -250 * z || wx > W + 250 * z) return;
  const r = 70 * z, h = 70 * z, pulling = t >= 23.3 && t < 24.7;
  x.save(); x.globalAlpha = 0.4; x.drawImage(K.glowSprite('#000000'), wx - r * 1.3, wy - 10 * z, r * 2.6, 26 * z); x.restore();
  x.fillStyle = '#5a4a3a'; for (const s of [-1, 1]) x.fillRect(wx + s * r * 0.85 - 6 * z, wy - h - 190 * z, 12 * z, 190 * z);
  x.fillStyle = '#6e5038'; x.fillRect(wx - r - 10 * z, wy - h - 196 * z, 2 * r + 20 * z, 12 * z);
  const wr = 16 * z, wyy = wy - h - 176 * z;
  x.fillStyle = '#4a3624'; x.beginPath(); x.arc(wx, wyy, wr, 0, K.TAU); x.fill();
  x.strokeStyle = '#8a6a4a'; x.lineWidth = Math.max(1, 2 * z); const ang = -(pulling ? (t - 23.3) * 4 : 0);
  for (let k = 0; k < 3; k++) { x.beginPath(); x.moveTo(wx + Math.cos(ang + k * 2.1) * wr, wyy + Math.sin(ang + k * 2.1) * wr); x.lineTo(wx - Math.cos(ang + k * 2.1) * wr, wyy - Math.sin(ang + k * 2.1) * wr); x.stroke(); }
  if (pulling) {
    const by = wy - h + 10 * z - 130 * K.prog(t, 23.35, 24.6) * z;
    x.strokeStyle = '#3a2a1a'; x.lineWidth = Math.max(1, 2 * z); x.beginPath(); x.moveTo(wx + wr * 0.6, wyy); x.lineTo(wx + wr * 0.6, by); x.stroke();
    if (by < wy - h + 2 * z) bucket(x, wx + wr * 0.6, by + 14 * z, MH * z, 0);
  } else if (t < 23.3 || t >= 25.5) bucket(x, wx + r * 0.62, wy - h - 2 * z, MH * z, 0);
  const g = x.createLinearGradient(wx - r, 0, wx + r, 0); g.addColorStop(0, '#b49a78'); g.addColorStop(0.4, '#dcc4a0'); g.addColorStop(1, '#9a8060');
  x.fillStyle = g; x.fillRect(wx - r, wy - h, 2 * r, h);
  x.strokeStyle = K.rgba('#5a4026', 0.3); x.lineWidth = Math.max(1, 1.4 * z); for (let k = 1; k < 3; k++) { x.beginPath(); x.moveTo(wx - r, wy - h * k / 3); x.lineTo(wx + r, wy - h * k / 3); x.stroke(); }
  x.fillStyle = '#e8d4b0'; x.beginPath(); x.ellipse(wx, wy - h, r, r * 0.2, 0, 0, K.TAU); x.fill();
  x.fillStyle = '#2a1e16'; x.beginPath(); x.ellipse(wx, wy - h, r * 0.78, r * 0.13, 0, 0, K.TAU); x.fill();
  SCR.pulley = [wx - wr * 0.6, wyy];
}
function bench(x, cam) {
  const [bx, by, z] = S(cam, 3080, GY + 44);
  if (bx < -300 || bx > W + 300) return;
  x.save(); x.globalAlpha = 0.4; x.drawImage(K.glowSprite('#1a0e06'), bx - 110 * z, by - 8 * z, 220 * z, 16 * z); x.restore();
  x.fillStyle = '#b8a084'; x.fillRect(bx - 90 * z, by - 44 * z, 180 * z, 44 * z);
  x.fillStyle = '#d0b896'; x.beginPath(); x.roundRect(bx - 98 * z, by - 52 * z, 196 * z, 12 * z, 4 * z); x.fill();
  x.fillStyle = K.rgba('#3a2a1a', 0.18); x.fillRect(bx - 90 * z, by - 40 * z, 180 * z, 6 * z);
}
function props(x, cam, t, P) {
  const z = cam.z;
  { const [px, py] = S(cam, 1250, BASE + 16); if (px > -400 && px < W + 400) palm(x, px, py, 620 * z, 0.45 * Math.sin(t * 0.6), '#55703c', '#7a5a3c'); }
  { const [px, py] = S(cam, 3560, BASE + 16); if (px > -400 && px < W + 400) palm(x, px, py, 600 * z, 0.45 * Math.sin(t * 0.6 + 2), '#55703c', '#7a5a3c'); }
  for (const [jX, r0] of [[-760, 24], [-410, 20], [1800, 24], [2980, 22], [3240, 26]]) {
    const [jx, jy] = S(cam, jX, BASE + 18), r = r0 * z;
    if (jx < -100 || jx > W + 100) continue;
    x.fillStyle = '#a65a34'; x.beginPath(); x.ellipse(jx, jy - r, r * 0.8, r, 0, 0, K.TAU); x.fill(); x.fillRect(jx - r * 0.3, jy - r * 2.2, r * 0.6, r * 0.5);
    x.fillStyle = K.rgba('#ffe0b0', 0.25); x.beginPath(); x.ellipse(jx - r * 0.3, jy - r * 1.2, r * 0.18, r * 0.4, 0, 0, K.TAU); x.fill();
  }
  // a few stones already at the foot of the wall (where he will set his down)
  for (const [sX, r0, sd] of [[2470, 13, 3], [2500, 9, 4], [2415, 8, 5]]) { const [sx, sy, zz] = S(cam, sX, BASE + 28); if (sx > -100 && sx < W + 100) stone(x, sx, sy, r0 * zz, sd); }
}

// ------------------------------------------------------------------ drawing
function drawMan(ctx, cam, a, P) {
  const [sx, sy, z] = S(cam, a.X, a.Y), s = MH * z * (a.sc || 1);
  if (sx < -s || sx > W + s) return;
  const dim = a.dim || 0, f = Math.sign(a.facing) || 1;
  const light = { dir: P.dir, rim: P.rim, rimA: P.rimA * (1 - 0.4 * dim), key: '#fff1da', keyA: 0.14 * (1 - dim), amb: '#2a1c14', ambA: 0.45 * dim, tex: 0.12 };
  castShadow(ctx, sx, sy, s, P, a);
  if (a.loadBack) {
    const L = a.pose.lean || 0, hip = a.pose.hip || [0, -0.5], c = Math.cos(L), sn = Math.sin(L);
    const px = hip[0] + (-0.17) * c - (-0.2) * sn, py = hip[1] + (-0.17) * sn + (-0.2) * c;
    porterLoad(ctx, sx + a.facing * px * s, sy + py * s, s, f * L);
  }
  K.figure(ctx, sx, sy, s, a.facing, a.pose, a.look, light, { shadowA: 0.42 * (1 - 0.5 * dim) });
  const Hh = a.pose._hands || a.pose.hands;
  const pt = (h) => [sx + a.facing * h[0] * s, sy + h[1] * s];
  SCR['h' + a.who] = [pt(Hh[0]), pt(Hh[1])];
  if (a.cup === 'near') { const p = pt(Hh[1]); cup(ctx, p[0] + f * 0.005 * s, p[1] + 0.02 * s, 0.05 * s); }
  if (a.cup === 'far') { const p = pt(Hh[0]); cup(ctx, p[0], p[1] + 0.02 * s, 0.05 * s); }
  if (a.bucket != null) {
    const pn = pt(Hh[1]), pf = pt(Hh[0]); bucket(ctx, pn[0], pn[1] - 0.02 * s, s, a.bucket);
    cup(ctx, pf[0], pf[1] + 0.02 * s, 0.05 * s);
    if (a.bucket > 0.4) { ctx.strokeStyle = K.rgba('#cfe6ee', 0.85); ctx.lineWidth = Math.max(1.5, 0.008 * s); ctx.beginPath(); ctx.moveTo(pn[0] - f * 0.04 * s, pn[1] - 0.03 * s); ctx.quadraticCurveTo(pf[0] + f * 0.02 * s, pn[1] - 0.02 * s, pf[0], pf[1] - 0.025 * s); ctx.stroke(); }
  }
  if (a.stone) { const p0 = pt(Hh[0]), p1 = pt(Hh[1]); stone(ctx, (p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2 + 0.04 * s, 0.095 * s, 2); }
}
function drawCamel(ctx, cam, c, P) {
  const [sx, sy, z] = S(cam, c.X, c.Y), s = CH * z * c.sc;
  if (sx < -s * 1.6 || sx > W + s * 1.6) return;
  const light = { dir: P.dir, rim: P.rim, rimA: 0.55 * P.rimA + 0.2, key: '#ffe2b8', keyA: 0.12 };
  castShadow(ctx, sx, sy, s * 1.1, P, {});
  if (c.load >= 2) loadFar(ctx, cam, c);
  camelDraw(ctx, sx, sy, s, c.facing, c.P, light, c.col);
  if (c.load >= 1) loadNear(ctx, cam, c);
  const m = camelPts(c).muzzle; SCR['m' + c.i] = S(cam, m[0], m[1]);
}
function groundSack(x, cam, X, Y, r, stripe) {
  const [px, py, z] = S(cam, X, Y), h = 0.26 * MH * z;
  if (px < -200 || px > W + 200) return;
  x.save(); x.globalAlpha = 0.4; x.drawImage(K.glowSprite('#1a0e06'), px - h * 0.6, py - h * 0.08, h * 1.2, h * 0.16); x.restore();
  sack(x, px, py - h * 0.48, h, r, SACK_COL, { stripe });
}

// ------------------------------------------------------------------ rendering one shot
function renderShot(ctx, t, cam) {
  const P = tod(t); SCR = {};
  sky(ctx, t, P, cam); far(ctx, cam, t, P); midTown(ctx, cam, t, P);
  const x = TLX;
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, W, H);
  ground(x, cam, t, P); facades(x, cam); gateView(x, cam, t, P); doorLeaf(x, cam, t, P); props(x, cam, t, P);
  const cm = camelM(t), T = stateT(t), G = stateG(t), M = stateM(t), Pp = stateP(t), O = stateO(t);
  const items = [{ Y: WELL.Y, draw: (c, cm2) => well(c, cm2, t, P) }, { Y: GY + 44, draw: (c, cm2) => bench(c, cm2) }];
  if (t < 28.6) items.push(cm);
  for (const a of [T, G, M, Pp, O, ...passers(t)]) if (a.on) items.push(a);
  // the merchant's sack on the ground (before the lift); the stone in the lane / set down by the wall
  if (t < 16.85) items.push({ Y: SACK.Y, draw: (c, cm2) => { const sk = sackAt(t), [px, py, z] = S(cm2, sk[0], sk[1]), h = 0.26 * MH * z; if (sk[1] > SACK.Y - 0.48 * 0.26 * MH - 1) { c.save(); c.globalAlpha = 0.4; c.drawImage(K.glowSprite('#1a0e06'), px - h * 0.6, py + 0.4 * h, h * 1.2, h * 0.16); c.restore(); } sack(c, px, py, h, 0.04, SACK_COL, { stripe: '#7a3a5a' }); } });
  if (Pp.on && Pp.loadGround) items.push({ Y: GY + 70, draw: (c, cm2) => { const [px, py, z] = S(cm2, 1768, GY + 70); c.save(); c.globalAlpha = 0.4; c.drawImage(K.glowSprite('#1a0e06'), px - 60 * z, py - 8 * z, 120 * z, 16 * z); c.restore(); porterLoad(c, px, py - 0.16 * MH * z, MH * z, 0.08); } });
  if (t < 31.5 || t >= 33.45) items.push({ Y: t < 31.5 ? GY + 64 : BASE + 30, draw: (c, cm2) => { const st = stoneAt(t), [px, py, z] = S(cm2, st[0], st[1]); stone(c, px, py, 0.095 * MH * z, 2); } });
  items.sort((p, q) => p.Y - q.Y);
  for (const it of items) { if (it.draw) it.draw(x, cam); else if (it.camel) drawCamel(x, cam, it, P); else drawMan(x, cam, it, P); }
  // the sack lifted between the two men (over their hands)
  if (t >= 16.85 && t < 17.7) { const sk = sackAt(t), [px, py, z] = S(cam, sk[0], sk[1]); sack(x, px, py, 0.26 * MH * z, 0.04 - 0.1 * io(t, 16.85, 17.6), SACK_COL, { stripe: '#7a3a5a' }); }
  // ropes: the well rope to his hands; the camel's halter rope (led, or hanging)
  if (M.on && M.pull && SCR.hM && SCR.pulley) rope(x, SCR.pulley, SCR.hM[1], 0, cam.z, '#3a2a1a');
  if (t < 28.6 && SCR.m0) {
    if (M.rope && SCR.hM) rope(x, SCR.hM[0], SCR.m0, 26 * cam.z);
    else { const p = camelPts(cm).muzzle, g = S(cam, p[0] + 70, cm.Y + 34); rope(x, SCR.m0, g, 4 * cam.z); }
  }
  if (P.dust > 0.02) K.motes(x, t, { n: 46, y0: 300, y1: 1800, col: '#fff0d0', a: 0.4 * P.dust, r: [1.2, 3.4], rise: 6, seed: 23, sway: 60 });
  gradeLayer(K.mix('#ffffff', P.grade, 1));
  ctx.drawImage(TL, 0, 0);
  lights(ctx, cam, t, P);
}
function lights(ctx, cam, t, P) {
  if (P.win > 0.02) {
    for (const w of WINS) {
      const [wx, wy, z] = S(cam, w.X, w.Y); if (wx < -100 || wx > W + 100) continue;
      const fl = 0.85 + 0.15 * Math.sin(t * (2 + 3 * w.k) + w.k * 9), on = P.win * K.sstep(w.k * 0.6, w.k * 0.6 + 0.3, P.win + 0.25);
      ctx.save(); ctx.globalAlpha = 0.8 * on * fl; ctx.fillStyle = '#ffc878'; ctx.fillRect(wx - (w.w / 2) * z * 0.8, wy - (w.h / 2) * z * 0.8, w.w * z * 0.8, w.h * z * 0.8); ctx.restore();
      K.glow(ctx, wx, wy, 120 * z, '#ffb25a', 0.45 * on * fl);
    }
  }
  // the warm light of the hour, from the side, off-screen (no sun disc, no rays)
  const side = P.dir > 0 ? W + 260 : -260;
  K.glow(ctx, side, cam.hz - 120, 1100, '#ffd6a0', 0.14 * P.gold + 0.03, 'lighter', 0.8);
}
function birds(ctx, t, t0, y0, dir = 1, n = 6, dur = 6) {
  if (t < t0 || t > t0 + dur) return;
  for (let i = 0; i < n; i++) {
    const u = (t - t0 - i * 0.1) / dur; if (u < 0) continue;
    const x = dir > 0 ? -80 + u * (W + 200) + K.rnd(i, 3) * 140 : W + 80 - u * (W + 200) - K.rnd(i, 3) * 140, y = y0 + K.rnd(i, 4) * 160 - u * 140;
    const fl = Math.sin(t * 13 + i * 1.7), s = 12 + K.rnd(i, 5) * 6;
    ctx.save(); ctx.strokeStyle = 'rgba(70,60,70,0.7)'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - s, y - fl * s * 0.6); ctx.quadraticCurveTo(x - s * 0.4, y - s * 0.3, x, y); ctx.quadraticCurveTo(x + s * 0.4, y - s * 0.3, x + s, y - fl * s * 0.6); ctx.stroke(); ctx.restore();
  }
}
function gradeLayer(col) {
  if (col === '#ffffff') return;
  MSKX.globalCompositeOperation = 'copy'; MSKX.drawImage(TL, 0, 0);
  TLX.globalCompositeOperation = 'multiply'; TLX.fillStyle = col; TLX.fillRect(0, 0, W, H);
  TLX.globalCompositeOperation = 'destination-in'; TLX.drawImage(MSK, 0, 0);
  TLX.globalCompositeOperation = 'source-over';
}

// ------------------------------------------------------------------ shots
const SHOTS = [
  // 0 cover: the two men lift the merchant's sack together onto the kneeling camel
  { a: 0, b: 1.0, tt: (t) => 17.05 + 0.25 * t, cam: (t) => look(748 - 4 * t, GY - 0.42 * MH, 1.5, 1290) },
  // 1 hook: dawn in the street; the traveller walks in and stops at the corner; the green man's door opens
  { a: 1.0, b: 7.6, fade: 0.5, cam: (t) => look(kk(t, [[1.0, -300], [7.6, -230]]), GY - 0.3 * MH, kk(t, [[1.0, 0.86], [7.6, 0.95]]), 1320), extra: (ctx, t) => birds(ctx, t, 1.6, 380, 1, 6, 6) },
  // 2 «كُلُّ مَعْرُوفٍ»: the way shown, a few steps together
  { a: 7.6, b: 14.0, cam: (t) => look(kk(t, [[7.6, -120], [10.6, -70], [14.0, 10]]), GY - 0.45 * MH, kk(t, [[7.6, 1.3], [11.0, 1.45], [14.0, 1.38]]), 1230) },
  // 3 «صَدَقَةٌ»: the sack lifted together
  { a: 14.0, b: 21.0, cam: (t) => look(kk(t, [[14.0, 760], [16.4, 740], [21.0, 700]]), GY - 0.45 * MH, kk(t, [[14.0, 1.25], [17.6, 1.42], [21.0, 1.32]]), 1200) },
  // 4 noon at the well: the cup to the porter first
  { a: 21.0, b: 28.6, fade: 0.6, cam: (t) => look(kk(t, [[21.0, 1440], [23.4, 1470], [26.6, 1560], [28.6, 1580]]), GY - 0.42 * MH, kk(t, [[21.0, 1.3], [26.6, 1.5], [28.6, 1.55]]), 1200) },
  // 5 afternoon: the stone out of the way (tracking, then close on his hands)
  { a: 28.6, b: 35.6, fade: 0.5, cam: (t) => look(kk(t, [[28.6, 2080], [30.5, 2250], [31.3, 2310], [33.6, 2360], [35.6, 2480]]), kk(t, [[28.6, GY - 0.45 * MH], [31.0, GY - 0.3 * MH], [33.8, GY - 0.3 * MH], [35.0, GY - 0.45 * MH]]), kk(t, [[28.6, 1.35], [30.5, 1.4], [31.3, 1.8], [33.6, 1.8], [34.6, 1.4]]), 1200) },
  // 6 golden hour: the kind word to the old man
  { a: 35.6, b: 43.6, fade: 0.5, cam: (t) => look(kk(t, [[35.6, 2930], [38.0, 3020], [43.6, 3040]]), GY - 0.42 * MH, kk(t, [[35.6, 1.4], [39.0, 1.6], [43.6, 1.5]]), 1200) },
  // 7 dusk: the street, the lamps, the porter walking away; crane up
  { a: 43.6, b: 1e9, fade: 0.8, cam: (t) => look(kk(t, [[43.6, 3080], [58.5, 3320]]), kk(t, [[43.6, GY - 0.5 * MH], [58.5, GY - 1.3 * MH]]), kk(t, [[43.6, 1.15], [51.0, 0.86], [58.5, 0.72]]), kk(t, [[43.6, 1250], [58.5, 1420]])), extra: (ctx, t) => birds(ctx, t, 45.0, 340, -1, 8, 7) },
];
function shotAt(t) { for (let i = SHOTS.length - 1; i >= 0; i--) if (t >= SHOTS[i].a) return i; return 0; }
function camOf(sh, t) { const c = sh.cam(t); c.hz = c.hy + (-40 - c.y) * c.z; return c; }
function renderAt2(ctx, i, t) {
  const sh = SHOTS[i], tt = sh.tt ? sh.tt(t) : t;
  renderShot(ctx, tt, camOf(sh, t));
  if (sh.extra) sh.extra(ctx, t);
}
function draw(ctx, t) {
  const i = shotAt(t), sh = SHOTS[i];
  renderAt2(ctx, i, t);
  if (sh.fade && i > 0 && t < sh.a + sh.fade) {
    if (FZ_KEY !== i - 1) {
      FZX.setTransform(1, 0, 0, 1, 0, 0); FZX.globalAlpha = 1; FZX.globalCompositeOperation = 'source-over'; FZX.filter = 'none';
      FZX.fillStyle = '#000'; FZX.fillRect(0, 0, W, H);
      renderAt2(FZX, i - 1, sh.a - 1 / 60); FZ_KEY = i - 1;
    }
    ctx.save(); ctx.globalAlpha = 1 - K.ease.inOutSine(K.prog(t, sh.a, sh.a + sh.fade)); ctx.drawImage(FZ, 0, 0); ctx.restore();
  }
}

// ------------------------------------------------------------------ setup
function setup(k, d) {
  K = k; D = d;
  for (const e of D.sfx || []) {
    if (e.type !== 'steps' || !e.who) continue;
    (WALKS[e.who] = WALKS[e.who] || []).push({ a: e.start, b: e.end, x0: e.x0, dir: e.dir, V: (STEP * MH) / e.period, at: e.start });
  }
  for (const w of Object.values(WALKS)) w.sort((p, q) => p.at - q.at);
  [TL, TLX] = K.mk(W, H); [MSK, MSKX] = K.mk(W, H); [FZ, FZX] = K.mk(W, H);
  [F.a, F.ax] = K.mk(1700, 1500); [F.b, F.bx] = K.mk(1700, 1500);
  for (const f of FACS) SPR.push(paintFacade(f));
  // the town beyond the street (p = 0.5): roofs, domes, palms
  let X = -2800, i = 0;
  while (X < 7000) {
    const r = K.rnd(i, 3);
    let type = r < 0.45 ? 'house' : r < 0.82 ? 'palm' : 'house2';
    if (i % 13 === 7) type = 'dome';
    const w = type === 'palm' ? 60 : K.rr(i, 4, 140, 260);
    MID.push({ X, w, h: type === 'palm' ? K.rr(i, 5, 300, 420) : K.rr(i, 5, 120, 280), type, k: K.rr(i, 6, -0.07, 0.07), i });
    X += type === 'palm' ? K.rr(i, 7, 50, 140) : w * K.rr(i, 8, 0.75, 1.05);
    i++;
  }
  for (const [lit, sh] of [['#fffaf2', '#c3cddd'], ['#ffdcb0', '#c08a96']]) {
    const [c, x] = K.mk(2400, 820);
    for (let q = 0; q < 15; q++) {
      const cx = K.rnd(q, 401) * 2400, cy = 140 + Math.pow(K.rnd(q, 402), 0.8) * 600, L = 260 + K.rnd(q, 403) * 520, T = 26 + K.rnd(q, 404) * 40 * (cy / 820 + 0.4);
      for (let k2 = 0; k2 < 60; k2++) {
        const u = K.rnd(q * 97 + k2, 405) - 0.5, v = K.rnd(q * 97 + k2, 406), dx = u * L, bump = Math.cos(u * Math.PI) * T;
        const yy = cy - v * bump, col = K.mix(sh, lit, Math.pow(v, 0.7));
        for (const ox of [0, 2400, -2400]) K.dab(x, cx + dx + ox, yy, 50 + K.rnd(q * 97 + k2, 407) * 140 * Math.cos(u * 2.6), 6 + 14 * K.rnd(q * 97 + k2, 408), (K.rnd(q * 97 + k2, 409) - 0.5) * 0.06, col, 0.35, q * 1000 + k2, 4);
      }
    }
    CLOUD.push(c);
  }
  for (let j = 0; j < 90; j++) FARP.push({ X: -2800 + j * 120 + K.rr(j, 9, -40, 40), h: K.rr(j, 10, 70, 140), i: j });
}

// ------------------------------------------------------------------ captions: the Prophet's words, top centre, attached to no
// figure; the two halves build up one under the other
const STACK = { c1: [W / 2, 420], c2: [W / 2, 542] };
function labelAt(key) { return STACK[key] || null; }

export default {
  style: 'story_kindness', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 880 }, hookBias: 0.08,
  endRegion: { top: 240, bottom: 1180 }, endBias: 0.25,
  scrim: 0.36, vignette: 0.5, grain: 0.045,
};
