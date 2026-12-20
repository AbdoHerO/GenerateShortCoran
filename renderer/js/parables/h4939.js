// h4939 «مَنْ يُحْرَمِ الرِّفْقَ يُحْرَمِ الْخَيْرَ» (Jarir; Muslim 2592) : STORY EPISODE for a SAYING (everyday situations, no
// named people, no claimed historical event). Built only from the hadith and its HadeethEnc explanation and benefits:
// «مَن يُحرَم الرفق فلم يوفق له في أمور الدين والدنيا وفيما يتصرَّف فيه لنفسه، وفيما يتصرَّف فيه مع غيره، فقد مُنِعَ الخيرَ كله»
// · «ذم العنف» · «العنف ناتج عن الغضب والفظاظة» (harshness comes from anger and rudeness; gentleness brings the good).
// One morning in a caravan yard under the town wall, two men and their kneeling camels:
//   0 cover   the man in blue strokes the neck of his kneeling camel, gently (title over it)
//   1 hook + narrator line: the yard at sunrise; the man in red stands by his camel with the halter rope; the man in blue
//            comes out of the town gate to his own camel
//   2 «مَنْ يُحْرَمِ الرِّفْقَ»  the man in red yanks the rope again and again, leaning back; between the yanks he jabs his
//            free hand at the camel (a raised voice shown only by posture); the camel throws its head back and stays down
//   3 he stamps his foot (dust), throws the rope down and both arms up; the camel turns its head away
//   4 he heaves a sack onto its back and shoves it: the camel lurches up, the sack slides off and bursts;
//      «يُحْرَمِ الْخَيْرَ» the grain pours out on the sand; the camel backs away from him
//   5 he sits by the spilled grain, his head down; the grain runs through his fingers; the sun climbs (time passes)
//   6 the man in blue at his camel: slow strokes along its neck, he leans close; a handful of fodder from his bag
//   7 he lays his two sacks on it, one by one, ties them, and at a light lift of the rope the camel rises, load and all
//   8 he leads it over to the man in red, a hand on his chest, then an open hand towards the red man's camel
//   9 the man in red goes to his camel slowly, an open palm; it lowers its head to his hand; he strokes it; it kneels
//  10 both lead their loaded camels out of the yard along the palm road (the hadith pages, the source, the brand).
// No beating, no blow: harshness is only impatience (tugging, stamping, arms thrown up). The Prophet ﷺ is never shown
// and no figure stands for him: his words are captions at the top centre attached to no one, over neutral eye-level
// shots (no sun, no rays). Faceless adult men only; no women, no children. Nothing for Allah. No text here: every string
// comes from render_data.
const MH = 360, CH = 400, GY = 300, BASE = 236, PS = 2, STEP = 0.31, W = 1080, H = 1920;
let K, D, TL, TLX, MSK, MSKX, FZ, FZX, FZ_KEY = -1;
const F = {}, WALKS = {}, SPR = [], WINS = [];
let MID = [], FARP = [], CLOUD = [], ROADP = [];
let SCR = {};

// ------------------------------------------------------------------ characters
const LOOK = {
  // the harsh man: brick-red robe, dark brown turban, black beard
  A: { skin: '#b0835e', beard: '#1c1410', robe: '#9a3a2a', wrap: '#3e3028', wrapStyle: 'turban', trousers: '#4a2a22' },
  // the gentle man: blue robe, white turban, brown beard, a shoulder bag (fodder)
  B: { skin: '#c49a76', beard: '#5a4636', robe: '#356a8e', wrap: '#f6efe2', wrapStyle: 'turban', trousers: '#2a3448', bundle: '#8a6a44' },
};
const CA_COL = '#8e5e36', CB_COL = '#b9844c';
const SACK_COL = '#cfae74', GRAIN = '#e9b23e';

// ------------------------------------------------------------------ time of day (no sun disc anywhere: light from the left)
const TOD = {
  early: { top: '#5a7fb4', mid: '#a3b9cf', low: '#f1d3aa', hor: '#f7c58e', far: '#a29aae', mid1: '#b49a82', hazeC: '#f4d0a4', hazeA: 0.45, ground: '#d8b088', groundD: '#9c7656',
    grade: '#ffe6c8', dir: -1, rim: '#ffcf96', rimA: 0.7, gold: 0.55, shadowL: 1.5, dust: 0.35 },
  morning: { top: '#5b83b8', mid: '#9fbdd5', low: '#eadbc0', hor: '#f4d2a2', far: '#a2a8ba', mid1: '#b59d86', hazeC: '#f0d6b4', hazeA: 0.36, ground: '#dab890', groundD: '#9e7d5c',
    grade: '#fff0dc', dir: -1, rim: '#ffdcaa', rimA: 0.55, gold: 0.25, shadowL: 1.0, dust: 0.25 },
  late: { top: '#4f7cb6', mid: '#90b6d8', low: '#dfe4e0', hor: '#f0e2c6', far: '#a8b0c2', mid1: '#b9a28a', hazeC: '#ece2cc', hazeA: 0.3, ground: '#dcbf98', groundD: '#a48463',
    grade: '#fff8ec', dir: -1, rim: '#fff0d0', rimA: 0.45, gold: 0.1, shadowL: 0.6, dust: 0.15 },
};
function tod(t) { return K.palAt(t, [[0, TOD.early], [19.6, TOD.morning], [23.0, TOD.late], [62, TOD.late]]); }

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

// ------------------------------------------------------------------ props: sacks, grain, fodder, ropes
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
// a heap of grain on the sand (r = radius px, grows), with loose grains around it
function heap(ctx, x, y, r, seed = 1) {
  if (r < 1) return;
  ctx.save();
  ctx.drawImage(K.glowSprite('#3a2408'), x - r * 1.5, y - r * 0.28, r * 3, r * 0.56);
  const g = ctx.createLinearGradient(0, y - r * 0.5, 0, y + r * 0.1); g.addColorStop(0, K.shade(GRAIN, 0.15)); g.addColorStop(1, K.shade(GRAIN, -0.22));
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - r * 1.3, y + r * 0.06); ctx.quadraticCurveTo(x - r * 0.5, y - r * 0.62, x, y - r * 0.55); ctx.quadraticCurveTo(x + r * 0.6, y - r * 0.5, x + r * 1.25, y + r * 0.08); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.rgba('#fff4cc', 0.35); ctx.beginPath(); ctx.ellipse(x - r * 0.25, y - r * 0.4, r * 0.35, r * 0.08, -0.1, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.shade(GRAIN, -0.1);
  for (let k = 0; k < 40; k++) {
    const a = K.rnd(k, 300 + seed) * K.TAU, d = r * (1.1 + 0.9 * K.rnd(k, 301 + seed));
    ctx.beginPath(); ctx.ellipse(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.22, Math.max(1, r * 0.022), Math.max(0.8, r * 0.014), a, 0, K.TAU); ctx.fill();
  }
  ctx.restore();
}
function tuft(ctx, x, y, s) {
  ctx.save(); ctx.strokeStyle = '#b89a48'; ctx.lineWidth = Math.max(1, s * 0.006); ctx.lineCap = 'round';
  for (let k = 0; k < 14; k++) { const a = -Math.PI / 2 + (K.rnd(k, 71) - 0.5) * 2.2, L = s * (0.05 + 0.04 * K.rnd(k, 72)); ctx.strokeStyle = k % 3 ? '#c8ac58' : '#8a9a40'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L); ctx.stroke(); }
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

// ------------------------------------------------------------------ the camels
const CA = { i: 0, X: -560, Y: GY + 40, sc: 1, col: CA_COL };
const CB = { i: 1, X: 640, Y: GY + 40, sc: 1, col: CB_COL };
const YANKS = [5.4, 8.2, 9.3, 10.4, 11.3];
const RV = 148.8, R0 = 45.0;                          // the road: walking speed, start
function camelA(t) {
  const c = { ...CA, facing: 1, camel: true, load: 0 };
  const chew = Math.sin(t * 2.3) * 0.008, nod = Math.sin(t * 0.7);
  let kF = 1, kR = 1, n0 = 0.012 * nod, n1 = 0.01 * nod + chew, head = 0.1 + 0.05 * nod, walk = null;
  if (t < 16.4) {
    for (const ty of YANKS) {
      const pull = pulse(t, ty, ty + 0.12, ty + 0.22, ty + 0.42), res = pulse(t, ty + 0.2, ty + 0.45, ty + 0.95, ty + 1.5);
      n0 += 0.08 * pull - 0.1 * res; n1 += 0.03 * pull - 0.07 * res; head += 0.12 * pull - 0.4 * res;
    }
    const away = pulse(t, 12.2, 12.6, 15.8, 16.3);
    n0 += -0.11 * away; n1 += -0.08 * away; head += -0.45 * away + 0.06 * Math.sin(t * 10) * pulse(t, 12.3, 12.45, 12.9, 13.3);
  } else if (t < R0) {
    kR = 1 - io(t, 16.4, 16.85); kF = 1 - io(t, 16.8, 17.35);
    const al = io(t, 16.4, 16.75) * (1 - io(t, 41.3, 42.2));
    n0 = -0.08 * al + 0.012 * nod; n1 = -0.08 * al + chew * 0.5; head = -0.28 * al + 0.04 * nod;
    if (t >= 17.4) {
      // it backs away from him, its head high
      const u = K.prog(t, 17.4, 19.2), e = K.ease.inOutSine(u);
      c.X = K.lerp(CA.X, -820, e);
      walk = { ph: (c.X - CA.X) / (CSTEP * CH), w: pulse(t, 17.4, 17.6, 19.0, 19.25) };
    }
    if (t >= 39.2) {
      // the red man's open palm: a start, then it lowers its head to his hand, and kneels for him
      const st = pulse(t, 40.95, 41.1, 41.2, 41.45), low = io(t, 41.3, 42.2);
      n0 += 0.07 * low - 0.03 * st; n1 += 0.22 * low - 0.03 * st; head += 0.42 * low - 0.12 * st;
      kF = io(t, 42.9, 43.6); kR = io(t, 43.4, 44.3);
      const sweep = Math.sin((t - 41.4) * K.TAU / 1.1) * pulse(t, 41.4, 41.7, 42.7, 43.0);
      n0 += 0.015 * sweep;
    }
  } else {
    // on the road, loaded, following the red man
    const a = walkState('A', t); c.X = a.X - 400; c.load = 1;
    kF = 0; kR = 0; head = 0.1 + 0.04 * nod; n0 = 0.01 * nod; n1 = 0.01 * nod;
    walk = { ph: (c.X - 240) / (CSTEP * CH), w: 1 };
  }
  c.P = camelPose({ kF, kR, walk, neck: [n0, n1], head, tail: 0.02 * Math.sin(t * 1.1) + 0.03 * Math.max(0, Math.sin(t * 0.37)) ** 8, bob: 0.003 * Math.sin(t * 0.9), blanket: ['#8e2e22', '#efdcb2'] });
  return c;
}
function camelB(t) {
  const c = { ...CB, facing: -1, camel: true, load: 0 };
  const chew = Math.sin(t * 2.3 + 2) * 0.008, nod = Math.sin(t * 0.7 + 1.3);
  let kF = 1, kR = 1, n0 = 0.012 * nod, n1 = 0.01 * nod + chew, head = 0.1 + 0.05 * nod, walk = null;
  if (t < 35.2) {
    // his hand on its neck: it lowers its head, calm; the fodder: the muzzle down to his hand, chewing
    const low = pulse(t, 24.4, 25.1, 27.3, 27.7), food = pulse(t, 27.7, 28.2, 29.0, 29.4);
    n1 += 0.05 * low; head += 0.22 * low - 0.04 * pulse(t, 25.8, 26.2, 26.8, 27.1);
    n0 += 0.03 * pulse(t, 25.8, 26.2, 26.8, 27.1);
    n0 += -0.02 * food; n1 += 0.2 * food + 0.012 * Math.sin(t * 9) * food; head += 0.42 * food;
    if (t >= 29.6) c.load = 1;
    if (t >= 30.6) c.load = 2;
    kR = 1 - io(t, 34.0, 34.5); kF = 1 - io(t, 34.4, 35.2);
    if (t >= 33.9) { head = 0.12 + 0.04 * nod; n0 = 0.01 * nod; n1 = 0.01 * nod + chew * 0.5; }
  } else if (t < R0) {
    c.load = 2; kF = 0; kR = 0;
    const b = walkState('B', K.clamp(t, 35.4, 39.2));
    c.X = b.X + 400;
    const moving = pulse(t, 35.4, 35.6, 37.55, 37.8);
    walk = { ph: (c.X - 520) / (CSTEP * CH), w: moving };
  } else {
    c.load = 2; kF = 0; kR = 0; c.facing = 1;
    const b = walkState('B', t); c.X = b.X - 400;
    walk = { ph: (c.X - 1000) / (CSTEP * CH), w: 1 };
  }
  c.P = camelPose({ kF, kR, walk, neck: [n0, n1], head, tail: 0.02 * Math.sin(t * 1.1 + 2) + 0.03 * Math.max(0, Math.sin(t * 0.37 + 1)) ** 8, bob: 0.003 * Math.sin(t * 0.9 + 1), blanket: ['#2c5f86', '#f0e4c4'] });
  return c;
}

// ------------------------------------------------------------------ the men
// A: the harsh man (red)
function stateA(t, cA) {
  const a = { who: 'A', X: -40, Y: GY + 20, sc: 1, facing: -1, look: LOOK.A, on: true };
  let lean = 0.02, head = breathe(t), hands = [REST[0], REST[1].slice()], feet = null;
  if (t < 12.0) {
    // the halter rope in his near hand, towards the muzzle; impatient
    a.rope = 1;
    const m = camelPts(cA).muzzle, toM = toLocal(a, m[0], m[1]);
    let hn = mixP([0.24, -0.56], [toM[0] * 0.6, K.lerp(-0.56, toM[1], 0.4)], 0.5), hf = REST[0];
    const tap = Math.max(0, Math.sin(t * 9)) * pulse(t, 1.6, 1.8, 3.8, 4.0);
    feet = [[-0.035, 0, 0], [0.045, -0.018 * tap, -0.2 * tap]];
    head += -0.12 * pulse(t, 4.2, 4.5, 4.9, 5.2);
    for (const ty of YANKS) {
      const y = pulse(t, ty, ty + 0.12, ty + 0.3, ty + 0.62);
      hn = mixP(hn, [0.05, -0.62], y); lean += -0.17 * y; head += -0.05 * y;
    }
    // between the yanks: he leans in and jabs his free hand at the camel (a raised voice, shown only by posture)
    for (const [ta, tb] of [[6.2, 7.2], [8.85, 9.25], [9.95, 10.35], [10.95, 11.3], [11.95, 12.3]]) {
      const j = pulse(t, ta, ta + 0.12, tb - 0.12, tb);
      hf = mixP(hf, [0.3, -0.9 + 0.035 * Math.sin(t * 15)], j); lean += 0.1 * j; head += 0.04 * j;
    }
    if (t >= 7.6) feet = [[-0.11, 0, 0], [0.07, 0, 0]];
    a.pose = stand(lean, [hf, hn], head, feet); return a;
  }
  if (t < 14.6) {
    // he stamps his foot twice, throws the rope down and both arms up
    a.rope = t < 13.45 ? 1 : 0;
    let hn = [0.22, -0.56], hf = mixP(REST[0], [0.28, -0.86], pulse(t, 12.0, 12.1, 12.35, 12.5));
    const st = (ts) => { const u = K.prog(t, ts - 0.28, ts); return t < ts - 0.28 || t > ts + 0.1 ? 0 : Math.sin(Math.PI * u) * (u < 1 ? 1 : 0); };
    const lift = Math.max(st(12.55), st(13.1));
    feet = [[-0.06, 0, 0], [0.07, -0.1 * lift, -0.25 * lift]];
    lean += 0.06 * lift - 0.03;
    const up = pulse(t, 13.45, 13.7, 14.3, 14.6);
    hn = mixP(hn, [0.22, -1.03 + 0.02 * Math.sin(t * 8)], up); hf = mixP(hf, [-0.14, -1.0 + 0.02 * Math.sin(t * 8 + 1)], up);
    lean += -0.06 * up; head += -0.14 * up + 0.08 * pulse(t, 12.4, 12.55, 13.1, 13.3);
    a.pose = stand(lean, [hf, hn], head, feet); return a;
  }
  if (t < 19.6) {
    const ws = walkState('A', t); a.X = ws.X; a.Y = GY + 75;
    if (ws.walking) { a.pose = K.walkPose(ws.walking.dist, { lean: 0.1, stride: 0.66 }); return a; }
    if (t < 16.6) {
      // he bends to the sack, heaves it up onto the kneeling camel's back and shoves it
      const sk = toLocal(a, -520, GY + 70), seat = camelPts(cA).seat, st = toLocal(a, seat[0], seat[1] + 30);
      const bend = pulse(t, 15.36, 15.7, 15.85, 16.2), lift = io(t, 15.75, 16.25), shove = pulse(t, 16.25, 16.33, 16.4, 16.6);
      let hn = mixP(REST[1], [sk[0] + 0.04, sk[1]], io(t, 15.36, 15.65)), hf = mixP(REST[0], [sk[0] - 0.04, sk[1] + 0.01], io(t, 15.36, 15.65));
      hn = mixP(hn, [st[0], st[1]], lift); hf = mixP(hf, [st[0] - 0.06, st[1] + 0.02], lift);
      hn = mixP(hn, [st[0] + 0.1, st[1] - 0.04], shove); hf = mixP(hf, [st[0] + 0.04, st[1] - 0.02], shove);
      lean += 0.55 * bend - 0.08 * lift + 0.12 * shove; head += 0.12 * bend - 0.1 * lift;
      a.carry = t >= 15.62 && t < 16.3;
      a.pose = stand(lean, [hf, hn], head, [[-0.1, 0, 0], [0.08, 0, 0]]); return a;
    }
    // the camel lurches up: he jumps back, startled; then both hands on his head over the spilled grain
    const jb = K.ease.outCubic(K.prog(t, 16.6, 17.0));
    a.X = K.lerp(-470, -400, jb); a.Y = K.lerp(GY + 75, GY + 135, jb);
    const jump = Math.sin(Math.PI * K.prog(t, 16.6, 17.0));
    const sta = pulse(t, 16.6, 16.75, 17.3, 17.7), dis = pulse(t, 17.7, 18.1, 19.2, 19.6);
    let hf = mixP(REST[0], [0.1, -0.86], sta), hn = mixP(REST[1], [0.2, -0.82], sta);
    hf = mixP(hf, [0.02, -0.95], dis); hn = mixP(hn, [0.06, -0.97], dis);
    lean += -0.12 * sta + 0.08 * dis; head += -0.08 * sta + 0.22 * dis + 0.05 * Math.sin(t * 5) * dis;
    a.pose = stand(lean, [hf, hn], head, [[-0.06 - 0.04 * jump, -0.03 * jump, 0], [0.05, -0.05 * jump, 0]]); return a;
  }
  if (t < 39.2) {
    // he sits by the spilled grain, his head down; the grain runs through his fingers
    a.X = -330; a.Y = GY + 80; a.facing = -1;
    let hf = [0.16, -0.17], hn = [0.19, -0.16], lean2 = 0.18, hd = 0.3 + 0.07 * Math.sin((t - 19.8) * 4.6) * pulse(t, 19.8, 20.1, 20.9, 21.2);
    const grab = pulse(t, 21.3, 21.7, 22.6, 23.0);
    hn = mixP(hn, [0.3, -0.06], pulse(t, 21.3, 21.55, 21.65, 21.85)); if (t > 21.65) hn = mixP(hn, [0.22, -0.36], grab);
    a.grain = t > 21.7 && t < 22.9 ? K.prog(t, 21.7, 22.9) : 0;
    lean2 += 0.12 * pulse(t, 21.3, 21.5, 21.7, 21.9);
    if (t >= 35.2) {
      // he hears the blue man: turns to him, looks up; a nod; then turns back to his own camel
      a.facing = turn(t, 35.5, -1, 1, 0.4); if (t > 38.5) a.facing = turn(t, 38.5, 1, -1, 0.4);
      hd = 0.3 - 0.36 * io(t, 35.5, 36.0) + 0.1 * pulse(t, 37.95, 38.1, 38.2, 38.35) + 0.15 * io(t, 38.5, 38.9);
      lean2 = 0.18 - 0.12 * io(t, 35.5, 36.0);
      hn = mixP(hn, CHEST, pulse(t, 38.0, 38.25, 38.45, 38.7));
    }
    a.pose = K.sitPose({ lean: lean2 + breathe(t), hands: [hf, hn], headTilt: hd }); return a;
  }
  if (t < R0) {
    a.X = -330; a.Y = GY + 80; a.facing = -1;
    if (t < 39.75) { a.pose = K.kneelPose({ lean: 0.25 - 0.2 * io(t, 39.2, 39.75), hands: [[0.12, -0.2], [0.16, -0.24]], headTilt: 0.1 }); return a; }
    a.Y = GY + 70;
    const ws = walkState('A', t); a.X = ws.X;
    if (t < 40.0) { a.pose = stand(0.3 * (1 - io(t, 39.75, 40.0)), REST, 0.05); return a; }
    if (ws.walking) { a.pose = K.walkPose(ws.walking.dist * 0.75, { lean: 0.02, stride: 0.42, swing: 0.15 }); return a; }
    // slowly: an open palm up towards its face; it lowers its head; he strokes it; it kneels
    const m = camelPts(cA), face = toLocal(a, m.face[0], m.face[1]), nk = toLocal(a, m.poll[0], m.poll[1]);
    let hn = mixP(REST[1], [Math.min(0.3, face[0] + 0.02), Math.max(-1.0, face[1] + 0.03)], io(t, 41.0, 41.5));
    const strokeU = 0.5 + 0.5 * Math.sin((t - 41.6) * K.TAU / 1.1);
    const along = mixP([Math.min(0.32, face[0]), Math.max(-1.0, face[1] - 0.02)], [Math.min(0.34, nk[0]), Math.max(-1.02, nk[1])], strokeU);
    hn = mixP(hn, along, pulse(t, 41.5, 41.8, 43.0, 43.4));
    let hf = mixP(REST[0], CHEST, pulse(t, 41.7, 42.1, 42.8, 43.2));
    if (t > 43.4) { hn = mixP(REST[1], [0.24, -0.5], pulse(t, 43.6, 43.9, 44.6, 45.0)); }
    lean += 0.06 * io(t, 41.0, 41.5) - 0.04 * pulse(t, 42.9, 43.1, 43.6, 43.8);
    head += -0.08 * io(t, 41.0, 41.4) + 0.1 * io(t, 43.2, 43.8);
    a.pose = stand(lean, [hf, hn], head, [[-0.04, 0, 0], [0.05, 0, 0]]); return a;
  }
  // on the road: the rope of his camel in his far hand behind him
  const ws = walkState('A', t); a.X = ws.X; a.Y = GY + 70; a.facing = 1;
  const p = K.walkPose(ws.walking ? ws.walking.dist : 0, { lean: 0.05 }); p.hands[0] = [-0.13, -0.5 + 0.01 * Math.sin(t * 4)];
  a.pose = p; a.rope = 2; return a;
}
// B: the gentle man (blue)
function stateB(t, cB) {
  const a = { who: 'B', X: 170, Y: GY + 60, sc: 1, facing: 1, look: LOOK.B, on: true };
  let lean = 0.01, head = breathe(t, 1.4), hands = [REST[0], REST[1].slice()];
  if (t < 23.0) {
    if (t < 4.4) {
      // out of the town gate, into the yard (back-lit in the gateway)
      const u = io(t, 2.8, 4.4);
      a.X = K.lerp(120, 170, u); a.Y = K.lerp(BASE + 14, GY + 60, u); a.sc = K.lerp(0.84, 1, u); a.dim = 0.45 * (1 - u);
      if (t > 2.8) { a.pose = K.walkPose((t - 2.8) * 1.7, { lean: 0.04 }); return a; }
      a.pose = stand(0.02, REST, 0.02); return a;
    }
    // his hand to the strap of his bag; then he turns: the red man is pulling at his camel
    hands[0] = mixP(REST[0], [0.02, -0.72], pulse(t, 4.6, 4.9, 5.3, 5.6));
    a.facing = turn(t, 6.0, 1, -1, 0.4);
    head += 0.04 * pulse(t, 6.4, 6.8, 7.2, 7.6);
    a.pose = stand(lean, hands, head); return a;
  }
  if (t < 28.6) {
    const ws = walkState('B', t); a.X = ws.X; a.facing = 1;
    if (ws.walking) { a.pose = K.walkPose(ws.walking.dist * 0.7, { lean: 0.02, stride: 0.4, swing: 0.15 }); return a; }
    // slow strokes along its neck; he leans close; then a handful of fodder from his bag
    // (his hand goes from the camel's face up over its head, again and again)
    const m = camelPts(cB), fc = toLocal(a, m.face[0], m.face[1]), pl = toLocal(a, m.poll[0], m.poll[1]);
    const strokeU = 0.5 + 0.5 * Math.sin((t - 24.6) * K.TAU / 1.25 - Math.PI / 2);
    let hn = mixP(REST[1], [fc[0], fc[1] - 0.02], io(t, 23.9, 24.5));
    hn = mixP(hn, mixP([fc[0], fc[1] - 0.02], [Math.min(0.34, pl[0]), pl[1] - 0.01], strokeU), pulse(t, 24.5, 24.7, 26.9, 27.2));
    const close = pulse(t, 25.8, 26.2, 26.8, 27.2);
    lean += 0.05 * io(t, 23.9, 24.5) + 0.08 * close; head += 0.06 * io(t, 23.9, 24.5) + 0.1 * close;
    let hf = REST[0];
    const bag = pulse(t, 27.1, 27.35, 27.45, 27.7);
    hf = mixP(hf, [-0.08, -0.62], bag);
    hn = mixP(hn, [-0.06, -0.6], bag);
    const hold = io(t, 27.6, 28.0);
    hn = mixP(hn, [0.21, -0.5], hold);
    a.fodder = t > 27.45;
    a.pose = stand(lean, [hf, hn], head); return a;
  }
  if (t < 35.2) {
    a.X = 560; a.facing = 1;
    if (t < 31.9) {
      // the sacks, one by one: bend, lift, lay it on; then he ties them
      const seat = camelPts(cB).seat, st = toLocal(a, seat[0], seat[1] + 40);
      let hn = REST[1], hf = REST[0], ln = 0, hd = 0;
      for (const [s0, k] of [[28.7, 0], [29.75, 1]]) {
        const sk = toLocal(a, 610 + 80 * k, GY + 80);
        const reach = pulse(t, s0, s0 + 0.35, s0 + 0.45, s0 + 0.75), up = pulse(t, s0 + 0.4, s0 + 0.8, s0 + 0.9, s0 + 1.1);
        hn = mixP(hn, [sk[0] + 0.03, sk[1]], reach); hf = mixP(hf, [sk[0] - 0.04, sk[1]], reach);
        hn = mixP(hn, [st[0], st[1] - 0.06 * k], up); hf = mixP(hf, [st[0] - 0.06, st[1] - 0.06 * k + 0.02], up);
        ln += 0.5 * reach - 0.05 * up; hd += 0.1 * reach - 0.06 * up;
        if (t >= s0 + 0.42 && t < s0 + 0.9) { a.carry = true; a.carryK = k; }
      }
      const tie = pulse(t, 30.85, 31.0, 31.55, 31.8);
      hn = mixP(hn, [st[0] - 0.02 + 0.03 * Math.sin(t * 9), st[1] + 0.06 + 0.02 * Math.cos(t * 9)], tie);
      hf = mixP(hf, [st[0] - 0.08, st[1] + 0.08], tie);
      a.pose = stand(lean + ln + 0.04 * tie, [hf, hn], head + hd + 0.06 * tie); return a;
    }
    const ws = walkState('B', t); a.X = ws.X; a.facing = -1;
    if (ws.walking) { a.pose = K.walkPose(ws.walking.dist, { lean: 0.04 }); return a; }
    // at its head: the rope slack in his hand, a light lift; it rises
    a.facing = turn(t, 33.9, -1, 1, 0.3); a.rope = 1;
    let hn = [0.2, -0.6];
    hn = mixP(hn, [0.22, -0.74], pulse(t, 34.0, 34.25, 34.55, 34.95));
    const hf = mixP(REST[0], CHEST, pulse(t, 34.7, 34.95, 35.05, 35.2));
    a.pose = stand(lean, [hf, hn], head + 0.04 - 0.1 * io(t, 34.2, 35.0)); return a;
  }
  if (t < R0) {
    // he leads his loaded camel over to the red man: a hand on his chest, then an open hand towards the red man's camel
    const ws = walkState('B', Math.max(t, 35.4)); a.X = ws.X; a.facing = -1; a.rope = 2;
    if (ws.walking) { const p = K.walkPose(ws.walking.dist * 0.8, { lean: 0.03, stride: 0.5 }); p.hands[0] = [-0.13, -0.52]; a.pose = p; return a; }
    let hn = mixP(REST[1], CHEST, pulse(t, 37.9, 38.15, 38.4, 38.6));
    hn = mixP(hn, [0.3, -0.58], pulse(t, 38.55, 38.85, 39.5, 39.9));
    head += 0.06 * pulse(t, 37.9, 38.15, 38.4, 38.6) + 0.04 * pulse(t, 42.8, 43.0, 43.2, 43.5);
    a.pose = stand(lean, [[-0.13, -0.52], hn], head); return a;
  }
  const ws = walkState('B', t); a.X = ws.X; a.facing = 1; a.rope = 2;
  const p = K.walkPose(ws.walking ? ws.walking.dist : 0, { lean: 0.05 }); p.hands[0] = [-0.13, -0.5 + 0.01 * Math.sin(t * 4 + 1)];
  a.pose = p; return a;
}

// ------------------------------------------------------------------ the yard and the road (world X; walls on BASE)
const FACS = [
  { x0: -2000, w: 700, h: 290, col: '#e0c8a4', par: 'round', seed: 31, kind: 'wall' },
  { x0: -1300, w: 680, h: 400, col: '#e8d3b2', par: 'crenel', seed: 32, wins: [[150, -300, 'square'], [560, -300, 'arch']], door: { x: 300, w: 120, h: 220, k: 'wood', col: '#6e4a2c' } },
  { x0: -620, w: 560, h: 300, col: '#dfc6a2', par: 'round', seed: 33, kind: 'wall' },
  { x0: -60, w: 420, h: 470, col: '#ead6b6', par: 'crenel', seed: 34, wins: [[60, -390, 'slit'], [360, -390, 'slit']], door: { x: 130, w: 160, h: 270, k: 'gate', col: '#6e4a2c' } },
  { x0: 360, w: 760, h: 300, col: '#e0c8a4', par: 'round', seed: 35, kind: 'wall' },
  { x0: 1120, w: 190, h: 450, col: '#e6d0ae', par: 'crenel', seed: 36, wins: [[95, -330, 'slit']] },
];
const GATE = { x: FACS[3].x0 + 130, w: 160, h: 270 };
const WALL_END = 1310;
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
function paintWindow(x, f, wd) {
  const [cx, cy, kind] = wd, dark = '#22160e';
  if (kind === 'slit') { x.fillStyle = dark; x.beginPath(); x.roundRect(cx - 6, cy - 22, 12, 44, [6, 6, 1, 1]); x.fill(); }
  else if (kind === 'square') {
    x.fillStyle = K.shade(f.col, 0.1); x.fillRect(cx - 30, cy - 30, 60, 60);
    x.fillStyle = dark; x.fillRect(cx - 24, cy - 24, 48, 48);
    x.strokeStyle = '#5a3c24'; x.lineWidth = 3; for (let k = -1; k <= 1; k++) { x.beginPath(); x.moveTo(cx + k * 12, cy - 24); x.lineTo(cx + k * 12, cy + 24); x.stroke(); }
    x.fillStyle = '#6a4a30'; x.fillRect(cx - 30, cy + 24, 60, 6);
  } else if (kind === 'arch') {
    const w2 = 26, h2 = 62;
    x.fillStyle = K.shade(f.col, 0.1); x.beginPath(); x.roundRect(cx - w2 - 6, cy - h2 / 2 - 6, 2 * w2 + 12, h2 + 12, [w2 + 6, w2 + 6, 2, 2]); x.fill();
    x.fillStyle = dark; x.beginPath(); x.roundRect(cx - w2, cy - h2 / 2, 2 * w2, h2, [w2, w2, 1, 1]); x.fill();
    x.fillStyle = '#6e4a2c';
    x.beginPath(); x.roundRect(cx - w2 - 16, cy - h2 / 2 + 10, 14, h2 - 10, 2); x.fill();
    x.beginPath(); x.roundRect(cx + w2 + 2, cy - h2 / 2 + 10, 14, h2 - 10, 2); x.fill();
  }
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
// a trough, hay, water jars in the yard; big palms along the road
function props(x, cam, t, P) {
  const z = cam.z;
  { const [tx, ty] = S(cam, -900, BASE + 40);
    if (tx > -300 && tx < W + 300) {
      x.fillStyle = '#8a8070'; x.beginPath(); x.ellipse(tx - 60 * z, ty, 26 * z, 12 * z, 0, 0, K.TAU); x.ellipse(tx + 60 * z, ty, 26 * z, 12 * z, 0, 0, K.TAU); x.fill();
      x.fillStyle = '#6e4a2c'; x.beginPath(); x.roundRect(tx - 100 * z, ty - 46 * z, 200 * z, 40 * z, 14 * z); x.fill();
      x.fillStyle = '#3a2416'; x.beginPath(); x.ellipse(tx, ty - 44 * z, 92 * z, 8 * z, 0, 0, K.TAU); x.fill();
      x.fillStyle = K.rgba('#8ab0c8', 0.7); x.beginPath(); x.ellipse(tx, ty - 43 * z, 84 * z, 5 * z, 0, 0, K.TAU); x.fill();
    } }
  { const [hx, hy] = S(cam, 930, BASE + 30);
    if (hx > -300 && hx < W + 300) {
      x.fillStyle = '#d8b060'; x.beginPath(); x.moveTo(hx - 80 * z, hy); x.quadraticCurveTo(hx - 70 * z, hy - 70 * z, hx, hy - 78 * z); x.quadraticCurveTo(hx + 70 * z, hy - 70 * z, hx + 80 * z, hy); x.closePath(); x.fill();
      x.strokeStyle = K.rgba('#f0d080', 0.8); x.lineWidth = 1.5 * z;
      for (let k = 0; k < 18; k++) { const u = K.rnd(k, 93) - 0.5, v = K.rnd(k, 94); x.beginPath(); x.moveTo(hx + u * 140 * z, hy - v * 60 * z); x.lineTo(hx + u * 140 * z + 14 * z, hy - v * 60 * z - 6 * z); x.stroke(); }
    } }
  for (const [jX, r0] of [[-1060, 26], [-1010, 20], [1000, 24]]) {
    const [jx, jy] = S(cam, jX, BASE + 18), r = r0 * z;
    if (jx < -100 || jx > W + 100) continue;
    x.fillStyle = '#a65a34'; x.beginPath(); x.ellipse(jx, jy - r, r * 0.8, r, 0, 0, K.TAU); x.fill(); x.fillRect(jx - r * 0.3, jy - r * 2.2, r * 0.6, r * 0.5);
    x.fillStyle = K.rgba('#ffe0b0', 0.25); x.beginPath(); x.ellipse(jx - r * 0.3, jy - r * 1.2, r * 0.18, r * 0.4, 0, 0, K.TAU); x.fill();
  }
  for (const p of ROADP) {
    const [px, py] = S(cam, p.X, BASE + 16); if (px < -400 || px > W + 400) continue;
    palm(x, px, py, p.h * z, 0.45 * Math.sin(t * 0.6 + p.ph), '#55703c', '#7a5a3c');
  }
}

// ------------------------------------------------------------------ drawing the men, the camels, the sacks
function drawMan(ctx, cam, a, P) {
  const [sx, sy, z] = S(cam, a.X, a.Y), s = MH * z * (a.sc || 1);
  if (sx < -s || sx > W + s) return;
  const dim = a.dim || 0;
  const light = { dir: P.dir, rim: P.rim, rimA: P.rimA * (1 - 0.4 * dim), key: '#fff1da', keyA: 0.14 * (1 - dim), amb: '#2a1c14', ambA: 0.45 * dim, tex: 0.12 };
  castShadow(ctx, sx, sy, s, P, a);
  K.figure(ctx, sx, sy, s, a.facing, a.pose, a.look, light, { shadowA: 0.42 });
  const Hh = a.pose._hands || a.pose.hands, f = Math.sign(a.facing) || 1;
  const pt = (h) => [sx + a.facing * h[0] * s, sy + h[1] * s];
  SCR['h' + a.who] = [pt(Hh[0]), pt(Hh[1])];
  if (a.carry) { const p0 = pt(Hh[0]), p1 = pt(Hh[1]); sack(ctx, (p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2 + 0.06 * s, 0.26 * s, 0.15 * f, SACK_COL, { stripe: a.who === 'B' ? '#3a6a8e' : '#8e3a2a' }); }
  if (a.fodder) { const p = pt(Hh[1]); tuft(ctx, p[0] + f * 0.01 * s, p[1] - 0.01 * s, s); }
  if (a.grain > 0) {
    const p = pt(Hh[1]);
    K.emit(a.grain * 10, { rate: 14, life: 0.7, t0: 0, t1: 9 }, (k, age, u, r) => {
      ctx.fillStyle = K.shade(GRAIN, (r(0) - 0.5) * 0.3);
      ctx.beginPath(); ctx.ellipse(p[0] + (r(1) - 0.5) * 0.02 * s, p[1] + 0.02 * s + age * age * 1.4 * s * 0.25, Math.max(1, 0.006 * s), Math.max(1, 0.004 * s), 0, 0, K.TAU); ctx.fill();
    });
  }
}
function drawCamel(ctx, cam, c, P) {
  const [sx, sy, z] = S(cam, c.X, c.Y), s = CH * z * c.sc;
  if (sx < -s * 1.6 || sx > W + s * 1.6) return;
  const light = { dir: P.dir, rim: P.rim, rimA: 0.55 * P.rimA + 0.2, key: '#ffe2b8', keyA: 0.12 };
  castShadow(ctx, sx, sy, s * 1.1, P, {});
  if (c.load >= 2) loadFar(ctx, cam, c);
  camelDraw(ctx, sx, sy, s, c.facing, c.P, light, c.col);
  if (c.load >= 1) loadNear(ctx, cam, c);
  if (c.loose) { const p = camelPts(c), [hx, hy] = S(cam, p.hump[0], p.hump[1]); sack(ctx, hx + 0.02 * s, hy + 0.02 * s, 0.26 * s, 1.1, SACK_COL, { stripe: '#8e3a2a' }); }
  const m = camelPts(c).muzzle; SCR['m' + c.i] = S(cam, m[0], m[1]);
}
// the red man's sack: on the ground, heaved, shoved, sliding off, bursting (world)
const SA1 = { X: -520, Y: GY + 70 }, SPILL = { X: -470, Y: GY + 64 }, SA2 = { X: -615, Y: GY + 96 };
function sackItems(t, cA, items) {
  if (t < 15.62) items.push({ Y: SA1.Y, draw: (x, cam) => groundSack(x, cam, SA1.X, SA1.Y, 0.04, '#8e3a2a') });
  if (t >= 16.3 && t < 16.45) cA.loose = true;
  if (t >= 16.45 && t < 17.05) {
    const u = K.prog(t, 16.45, 17.05), p0 = camelPts(camelA(16.45)).hump;
    const X = K.lerp(p0[0], SPILL.X, u), Y = K.lerp(p0[1], SPILL.Y - 30, u * u);
    items.push({ Y: K.lerp(cA.Y + 1, SPILL.Y, u), draw: (x, cam) => { const [px, py, z] = S(cam, X, Y); sack(x, px, py, 0.26 * MH * z, 1.1 + 0.6 * u, SACK_COL, { stripe: '#8e3a2a' }); } });
  }
  if (t >= 17.05 && t < R0) {
    items.push({ Y: SPILL.Y, draw: (x, cam) => {
      const [px, py, z] = S(cam, SPILL.X, SPILL.Y), h = 0.26 * MH * z;
      const grow = K.ease.outCubic(K.prog(t, 17.05, 19.2));
      heap(x, px - 0.32 * h * 2.4, py + 0.03 * h, (0.3 + 0.9 * grow) * h * 0.95, 3);
      sack(x, px, py - 0.3 * h, h * (1 - 0.15 * grow), 1.62, SACK_COL, { open: true, stripe: '#8e3a2a' });
      // the stream of grain from the burst mouth
      if (t < 19.6) K.emit(t, { rate: 50 * (1 - 0.8 * grow), life: 0.5, t0: 17.05, t1: 19.6, seed: 11 }, (k, age, u, r) => {
        x.fillStyle = K.shade(GRAIN, (r(0) - 0.5) * 0.3);
        const gx = px - 0.42 * h - age * (0.6 + 0.8 * r(1)) * h * 1.4, gy = py - 0.32 * h + age * age * h * 3.2 * (0.5 + r(2));
        x.beginPath(); x.ellipse(gx, Math.min(gy, py + 0.05 * h), Math.max(1, 0.03 * h), Math.max(1, 0.02 * h), r(3) * 3, 0, K.TAU); x.fill();
      });
    } });
  }
  if (t < R0) items.push({ Y: SA2.Y, draw: (x, cam) => groundSack(x, cam, SA2.X, SA2.Y, -0.06, '#8e3a2a') });
  // the blue man's two sacks by his camel
  if (t < 29.17) items.push({ Y: GY + 100, draw: (x, cam) => groundSack(x, cam, 610, GY + 100, 0.05, '#3a6a8e') });
  if (t < 30.22) items.push({ Y: GY + 104, draw: (x, cam) => groundSack(x, cam, 690, GY + 104, -0.05, '#3a6a8e') });
}
function groundSack(x, cam, X, Y, r, stripe) {
  const [px, py, z] = S(cam, X, Y), h = 0.26 * MH * z;
  if (px < -200 || px > W + 200) return;
  x.save(); x.globalAlpha = 0.4; x.drawImage(K.glowSprite('#1a0e06'), px - h * 0.6, py - h * 0.08, h * 1.2, h * 0.16); x.restore();
  sack(x, px, py - h * 0.48, h, r, SACK_COL, { stripe });
}
function ropes(x, cam, t, A, B, cA, cB) {
  const z = cam.z;
  const hang = (c, key) => { const m = SCR['m' + c.i]; if (!m) return; const p = camelPts(c).muzzle, g = S(cam, p[0] + c.facing * 70, c.Y + 34); rope(x, m, [g[0], g[1]], 4 * z); };
  if (A.on && A.rope && SCR.hA) rope(x, SCR.hA[A.rope === 2 ? 0 : 1], SCR.m0, A.rope === 1 && t < 12.0 ? 2 * z : 26 * z);
  else hang(cA);
  if (B.on && B.rope && SCR.hB) rope(x, SCR.hB[B.rope === 2 ? 0 : 1], SCR.m1, 30 * z);
  else hang(cB);
}
// a puff of dust under the stamping foot (and when the camel lurches up)
function dustPuffs(x, cam, t, A) {
  for (const [ts, X, Y, n] of [[12.55, -65, GY + 22, 4], [13.1, -65, GY + 22, 4], [16.45, -560, GY + 50, 7], [17.05, -470, GY + 64, 5], [43.6, -760, GY + 50, 5]]) {
    const u = K.prog(t, ts, ts + 1.3); if (u <= 0 || u >= 1) continue;
    const [px, py, z] = S(cam, X, Y);
    for (let k = 0; k < n; k++) K.puff(x, px + (k - n / 2) * 26 * z * (0.6 + u), py - 20 * z * u - k * 4 * z, (30 + 50 * u) * z * (0.7 + 0.3 * K.rnd(k, 5)), '#e8cfa4', 0.5 * (1 - u), k, u);
  }
}

// ------------------------------------------------------------------ rendering one shot
function gradeLayer(col) {
  if (col === '#ffffff') return;
  MSKX.globalCompositeOperation = 'copy'; MSKX.drawImage(TL, 0, 0);
  TLX.globalCompositeOperation = 'multiply'; TLX.fillStyle = col; TLX.fillRect(0, 0, W, H);
  TLX.globalCompositeOperation = 'destination-in'; TLX.drawImage(MSK, 0, 0);
  TLX.globalCompositeOperation = 'source-over';
}
function renderShot(ctx, t, cam) {
  const P = tod(t); SCR = {};
  sky(ctx, t, P, cam); far(ctx, cam, t, P); midTown(ctx, cam, t, P);
  const x = TLX;
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, W, H);
  ground(x, cam, t, P); facades(x, cam); gateView(x, cam, t, P); props(x, cam, t, P);
  const cA = camelA(t), cB = camelB(t), A = stateA(t, cA), B = stateB(t, cB);
  const items = [cA, cB];
  if (A.on) items.push(A); if (B.on) items.push(B);
  sackItems(t, cA, items);
  items.sort((p, q) => p.Y - q.Y);
  for (const it of items) { if (it.draw) it.draw(x, cam); else if (it.camel) drawCamel(x, cam, it, P); else drawMan(x, cam, it, P); }
  ropes(x, cam, t, A, B, cA, cB);
  dustPuffs(x, cam, t, A);
  if (P.dust > 0.02) K.motes(x, t, { n: 46, y0: 300, y1: 1800, col: '#fff0d0', a: 0.4 * P.dust, r: [1.2, 3.4], rise: 6, seed: 23, sway: 60 });
  gradeLayer(K.mix('#ffffff', P.grade, 1));
  ctx.drawImage(TL, 0, 0);
  // warm morning light from the left, off-screen (no sun disc, no rays)
  K.glow(ctx, -260, cam.hz - 120, 1100, '#ffd6a0', 0.14 * P.gold + 0.04, 'lighter', 0.8);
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

// ------------------------------------------------------------------ shots
const SHOTS = [
  // 0 cover: the blue man's hand on his camel's neck (the soothing moment)
  { a: 0, b: 1.0, tt: (t) => 25.0 + 0.4 * t, cam: (t) => look(330 + 6 * t, GY - 0.45 * MH, 1.8, 1350) },
  // 1 hook: the yard at sunrise, the gate; the blue man comes out of the town
  { a: 1.0, b: 7.6, fade: 0.5, cam: (t) => look(kk(t, [[1.0, 70], [7.6, 30]]), GY - 0.3 * MH, kk(t, [[1.0, 0.86], [7.6, 0.94]]), 1320), extra: (ctx, t) => birds(ctx, t, 1.4, 360, 1, 7, 6.5) },
  // 2 «مَنْ يُحْرَمِ الرِّفْقَ»: the yanks
  { a: 7.6, b: 12.0, cam: (t) => look(kk(t, [[7.6, -260], [12.0, -230]]), GY - 0.45 * MH, kk(t, [[7.6, 1.45], [12.0, 1.55]]), 1250) },
  // 3 the stamp, the arms thrown up (low, close)
  { a: 12.0, b: 14.6, cam: (t) => look(kk(t, [[12.0, -170], [14.6, -150]]), GY - 0.35 * MH, kk(t, [[12.0, 1.95], [14.6, 2.05]]), 1240) },
  // 4 the sack, the lurch, «يُحْرَمِ الْخَيْرَ» the grain
  { a: 14.6, b: 19.6, cam: (t) => look(kk(t, [[14.6, -470], [16.4, -500], [19.6, -560]]), GY - 0.45 * MH, kk(t, [[14.6, 1.3], [19.6, 1.15]]), 1150) },
  // 5 he sits by the spilled grain; the camel apart; time passes
  { a: 19.6, b: 23.0, fade: 0.4, cam: (t) => look(kk(t, [[19.6, -440], [23.0, -420]]), GY - 0.3 * MH, kk(t, [[19.6, 1.85], [23.0, 1.95]]), 1150) },
  // 6 the blue man soothes his camel
  { a: 23.0, b: 28.6, fade: 0.6, cam: (t) => look(kk(t, [[23.0, 300], [28.6, 320]]), GY - 0.4 * MH, kk(t, [[23.0, 1.7], [26.0, 1.85], [28.6, 1.95]]), 1120) },
  // 7 he loads it; it rises
  { a: 28.6, b: 35.2, cam: (t) => look(kk(t, [[28.6, 560], [31.8, 560], [33.8, 440], [35.2, 430]]), GY - 0.45 * MH, kk(t, [[28.6, 1.3], [33.8, 1.15], [35.2, 1.1]]), 1180) },
  // 8 he leads it over to the red man
  { a: 35.2, b: 39.2, cam: (t) => look(kk(t, [[35.2, -120], [39.2, -220]]), GY - 0.4 * MH, kk(t, [[35.2, 1.35], [39.2, 1.45]]), 1210) },
  // 9 the red man, gently, at his camel
  { a: 39.2, b: 45.0, cam: (t) => look(kk(t, [[39.2, -470], [41.0, -540], [45.0, -560]]), GY - 0.5 * MH, kk(t, [[39.2, 1.4], [42.0, 1.55], [45.0, 1.5]]), 1150) },
  // 10 the road: both caravans out along the palms; crane up
  { a: 45.0, b: 1e9, fade: 0.8, cam: (t) => { const b = walkState('B', t).X; return look(b - 520, kk(t, [[45.0, GY - 0.6 * MH], [62, GY - 1.1 * MH]]), kk(t, [[45.0, 0.86], [52.0, 0.78], [62, 0.7]]), kk(t, [[45.0, 1300], [62, 1380]])); }, extra: (ctx, t) => birds(ctx, t, 47.0, 330, -1, 8, 7) },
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
  // the town behind the wall (p = 0.5): roofs, domes, palms; beyond the wall's end only palms
  let X = -2800, i = 0;
  while (X < 1150) {
    const r = K.rnd(i, 3);
    let type = r < 0.45 ? 'house' : r < 0.82 ? 'palm' : 'house2';
    if (i === 7 || i === 15) type = 'dome';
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
  for (let j = 0, X2 = 1480; X2 < 6000; j++) { ROADP.push({ X: X2, h: K.rr(j, 12, 520, 660), ph: K.rr(j, 13, 0, 6) }); X2 += K.rr(j, 14, 380, 620); }
}

// ------------------------------------------------------------------ captions: the Prophet's words, top centre, attached to no
// figure; the two halves build up one under the other (the condition is never left alone for long)
const STACK = { c1: [W / 2, 420], c2: [W / 2, 542] };
function labelAt(key) { return STACK[key] || null; }

export default {
  style: 'story_caravan', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 880 }, hookBias: 0.08,
  endRegion: { top: 240, bottom: 1180 }, endBias: 0.25,
  scrim: 0.36, vignette: 0.5, grain: 0.045,
};
