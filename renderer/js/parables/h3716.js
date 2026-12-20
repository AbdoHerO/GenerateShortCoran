// h3716 «رَحِمَ اللهُ رَجُلًا سَمْحًا إِذَا بَاعَ، وَإِذَا اشْتَرَى، وَإِذَا اقْتَضَى» (Jabir; al-Bukhari) : STORY EPISODE for a SAYING
// (everyday situations, no named people, no claimed historical event). Built only from the hadith and its HadeethEnc
// explanation: the man is «سهلًا جوادًا سخيًّا» (1) in his selling: «فلا يُشدِّد على المشتري في سعرها ويعامله بخُلُقٍ حَسَن»;
// (2) when he buys: «فلا يَبْخَس ويُقَلِّل من قيمة البضاعة»; (3) when he asks for the debts owed to him: «فلا يُشدِّد على الفقير
// والمحتاج، بل يُطالِبه برفق ولُطف، ويُنْظِر المُعسر». One day of a cloth merchant in a caravanserai (khan), morning to dusk:
//   0 cover   his shop under the arcade: he hands a folded cloth with both hands to a buyer
//   1 hook + narrator line: dawn over the khan (two-storey arcades with striped arches, the gate, kneeling camels, the well);
//     the camera cranes down; a man draws water, doves
//   2 the merchant sets out his cloth; a porter passes, they greet each other
//   3 «رحم الله رجلا سمحا» closer on the merchant; a buyer walks in and greets him; he welcomes him
//   4 «إذا باع،» the buyer points at a blue cloth; the merchant unfolds it, the buyer touches it, nods; he pours his coins
//     into his palm and holds them out, unsure
//   5 close on the hands: the merchant takes a few coins and gently closes the buyer's hand over the rest (not pressing on
//     the price); the buyer's hand goes to his chest
//   6 he gives the cloth with both hands, a hand on his chest; the buyer bows and goes; a small wave
//   7 time-lapse to noon: the trader takes a rolled rug off his kneeling camel and carries it over; the merchant comes out
//   8 «وإذا اشترى،» the trader unrolls the rug; the merchant feels the weave, nods, lifts its corner, opens his hands (he
//     does not belittle the goods)
//   9 he takes the rug and pays: coins dropped into the trader's palm; the trader's hand on his chest; a hand on his shoulder
//  10 time-lapse to dusk: lamps are lit under the arches; the merchant takes the rug into his shop
//  11 «وإذا اقتضى».» a poor basket weaver at his alcove; the merchant comes and greets him; the man turns out his empty purse
//     and bows his head
//  12 close: the merchant kneels beside him (gentle, at his level), a calming hand, a hand on his shoulder (respite); the
//     weaver's hand on his chest
//  13 wide, the camera rises over the khan at dusk; the merchant walks back, the weaver weaves again; the hadith pages.
// The four captions build up one under the other (top centre): the condition words never stand alone.
// Faceless adult men only; no women, no children. Nothing for Allah (no light or sky effect at «رحم الله»); the Prophet ﷺ
// is never shown and no figure stands for him. No text here: every string comes from render_data.
const MH = 360, GY = 300, FB = 236, CH = 400, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX, LO, LOX;
const ANCH = {}, A = {}, F = {};

const LK = {
  // the merchant: indigo robe, saffron cloak, white turban, black beard
  M: { skin: '#c09272', beard: '#241a14', robe: '#2e4a7a', robe2: '#c8963c', cloak: true, wrap: '#fbf6ea', wrapStyle: 'turban', trousers: '#2a3248' },
  // the buyer: pale grey-blue robe, cap, brown beard
  B: { skin: '#b4865f', beard: '#5a4030', robe: '#8fa6ac', wrap: '#ece4d0', wrapStyle: 'cap', trousers: '#4a4a40' },
  // the rug trader: rust robe, brown cloak, head-cloth, grey beard
  S: { skin: '#a87a58', beard: '#8e877c', robe: '#9a4a32', robe2: '#6a4a2e', cloak: true, wrap: '#efe6d2', wrapStyle: 'ghutra', trousers: '#4a3428' },
  // the basket weaver (the debtor): worn brown robe, cap, greying beard
  N: { skin: '#b08460', beard: '#a39c90', robe: '#7a6a52', wrap: '#d8ccb0', wrapStyle: 'cap', trousers: '#5a4c3c' },
  P1: { skin: '#b4865f', beard: '#2a1e16', robe: '#a8946e', wrap: '#e2d8c2', wrapStyle: 'cap', trousers: '#5a4a3a' },
  WD: { skin: '#bd9070', beard: '#3a2c22', robe: '#5a6e4a', wrap: '#efe8da', wrapStyle: 'turban', trousers: '#44483a' },
  Q1: { skin: '#c09272', beard: '#3a2c22', robe: '#9a4a3a', wrap: '#e8e0d0', wrapStyle: 'turban', trousers: '#5a4a3c' },
  Q2: { skin: '#b88a66', beard: '#2c241e', robe: '#6a5a7e', wrap: '#ddd6c6', wrapStyle: 'cap', trousers: '#4a4a40', bundle: '#6e5a44' },
  Q3: { skin: '#bd9070', beard: '#5a4a3a', robe: '#3f5f6e', wrap: '#f2ece0', wrapStyle: 'ghutra', trousers: '#44483a' },
};
const GOLD = '#f0bf4a', GOLDL = '#fff0b0', GOLDD = '#a87a22';
const BLUEC = '#2f6fa8';                                   // the blue cloth he sells
const CAMEL_COL = '#c09468';

// ------------------------------------------------------------------ time of day (dawn → noon → golden → dusk → blue)
const BASEP = { top: '#4b7cba', mid: '#8db2d6', low: '#e7d8bf', hor: '#f7d9aa', sunA: 1, sunX: 0.5, sunH: 300, cw: 0.2, cloudA: 0.7,
  grade: '#ffe9cc', gradeA: 0.12, rim: '#ffd9a2', rimA: 0.6, key: '#fff0d2', keyA: 0.18, dir: -1, hazeC: '#f3dcb8', hazeA: 0.3,
  dust: 0.2, shadowA: 0.42, glowC: '#ffe0a8', glowA: 0.1, shadowL: 1, night: 0 };
const T = (o) => ({ ...BASEP, ...o });
const TOD = {
  dawn: T({ top: '#5a78ae', mid: '#a9b6cc', low: '#f0cfae', hor: '#ffc994', sunX: 0.12, sunH: 300, cw: 0.45, grade: '#ffe0c0', gradeA: 0.16,
    rim: '#ffd0a0', rimA: 0.7, key: '#ffe4c4', keyA: 0.2, dir: -1, dust: 0.24, glowC: '#ffc890', glowA: 0.12, shadowL: 1.25 }),
  morning: T({ top: '#4676b6', mid: '#8bb0d4', low: '#ecd6b6', hor: '#f8d8a6', sunX: 0.2, sunH: 520, cw: 0.25, grade: '#ffeed8', gradeA: 0.12,
    rim: '#ffe2b8', rimA: 0.6, key: '#fff0d2', keyA: 0.2, dir: -1, dust: 0.22, glowA: 0.07, shadowL: 1.0 }),
  noon: T({ top: '#3f72b8', mid: '#86b0d8', low: '#e9dcc4', hor: '#f4e0b8', sunX: 0.56, sunH: 820, sunA: 0.85, cw: 0.12, grade: '#fff2e0', gradeA: 0.07,
    rim: '#fff0d0', rimA: 0.45, key: '#fff6e0', keyA: 0.24, dir: -0.3, dust: 0.18, glowA: 0.05, shadowL: 0.45 }),
  golden: T({ top: '#4a68a0', mid: '#b9a892', low: '#f2c690', hor: '#ffbe78', sunX: 0.86, sunH: 330, cw: 0.5, grade: '#ffd6a4', gradeA: 0.24,
    rim: '#ffc47c', rimA: 0.8, key: '#ffd49c', keyA: 0.24, dir: 1, dust: 0.3, glowC: '#ffbe70', glowA: 0.14, shadowL: 1.35 }),
  dusk: T({ top: '#2f3a6a', mid: '#8a6a82', low: '#e6a07a', hor: '#ffa868', sunX: 0.92, sunH: 70, sunA: 0.6, cw: 0.7, cloudA: 0.8, grade: '#e6a68a', gradeA: 0.36,
    rim: '#ff9e64', rimA: 0.66, key: '#ffb880', keyA: 0.16, dir: 1, hazeC: '#d6a890', hazeA: 0.34, dust: 0.14, glowC: '#ff9a58', glowA: 0.14,
    shadowL: 0.8, shadowA: 0.34, night: 0.35 }),
  blue: T({ top: '#151d3e', mid: '#3c3c6c', low: '#8c627a', hor: '#c27c6a', sunA: 0, cw: 0.75, cloudA: 0.45, grade: '#8a94c4', gradeA: 0.44,
    rim: '#ffb070', rimA: 0.45, key: '#ffc890', keyA: 0.1, dir: 1, hazeC: '#6c6c92', hazeA: 0.3, dust: 0.06, glowA: 0, shadowL: 0.15,
    shadowA: 0.28, night: 1 }),
};
function todAt(t) {
  return K.palAt(t, [[0, TOD.dawn], [7, TOD.morning], [27.6, TOD.morning], [30.2, TOD.noon], [40.4, TOD.noon], [42.2, TOD.golden],
    [44.6, TOD.golden], [52, TOD.dusk], [63, TOD.blue]]);
}
// the sky runs fast during the two time-lapses
const skyT = (t) => t + 34 * io(t, 27.6, 30.4) + 34 * io(t, 40.4, 43.2);
// the lamps under the arches are lit as the light goes (each one a little after the other)
const lampOn = (t, i) => io(t, 41.6 + 0.37 * ((i * 7 + 3) % 11), 42.4 + 0.37 * ((i * 7 + 3) % 11));

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const REST = [[-0.02, -0.5], [0.02, -0.49]];
const CHEST = [0.065, -0.66];
const breathe = (t, ph = 0) => 0.006 * Math.sin(t * 1.9 + ph);
function turn(t, a, from, to, d = 0.3) {
  if (t <= a) return from; if (t >= a + d) return to;
  const u = (t - a) / d, f = K.lerp(from, to, (1 - Math.cos(Math.PI * u)) / 2);
  return Math.sign(f || to) * Math.max(0.14, Math.abs(f));
}
const cm = (X, z, hy) => ({ x: X, y: 0, z, hy, cx: W / 2 });
const cl = (X, z, sy, Y = GY) => cm(X, z, sy - Y * z);
function light(P, o = {}) {
  const sh = o.shade ?? 0;
  return { dir: o.dir ?? P.dir, rim: P.rim, rimA: (o.rimA ?? P.rimA) * (1 - 0.55 * sh), key: P.key, keyA: P.keyA * (1 - 0.6 * sh),
    amb: sh > 0 ? '#3a2616' : (P.night > 0.3 ? '#2a3058' : '#ffe8c4'), ambA: sh > 0 ? 0.16 * sh : (P.night > 0.3 ? 0.1 * P.night : 0.04), shadow: '#24182a', tex: 0.12 };
}
function bodyPt(a, p) {
  const P = a.pose, hip = P.hip, lean = P.lean || 0, f = a.facing, s = MH * (a.sc || 1);
  const q = [p[0] + hip[0], p[1] + hip[1] + 0.5], dx = q[0] - hip[0], dy = q[1] - hip[1], c = Math.cos(lean), sn = Math.sin(lean);
  const r = [hip[0] + dx * c - dy * sn, hip[1] + dx * sn + dy * c];
  return [a.X + f * r[0] * s, a.Y + r[1] * s];
}
function handScr(a, i) { const h = a.pose._hands?.[i] || a.pose.hands[i]; return [a.sx + a.facing * h[0] * a.s, a.sy + h[1] * a.s]; }
const locScr = (a, p) => [a.sx + a.facing * p[0] * a.s, a.sy + p[1] * a.s];
const scrOf = (cam, p) => K.proj(cam, p[0], p[1], 1);
function castShadow(ctx, sx, sy, s, P, al = 1) {
  const L = P.shadowL;
  if (L <= 0.05) return;
  ctx.save(); ctx.globalAlpha = 0.2 * Math.min(1, L) * al;
  ctx.translate(sx, sy); ctx.transform(1, 0, -P.dir * L * 0.9, 0.12, 0, 0);
  ctx.drawImage(K.glowSprite('#1a0e06'), -s * 0.16, -s * 1.0, s * 0.32, s * 1.0);
  ctx.restore();
}
function man(ctx, cam, a, P, o = {}) {
  const [x, y, z] = K.proj(cam, a.X, a.Y, 1), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  a.sx = x; a.sy = y; a.s = s;
  if (x < -s || x > W + s || al <= 0.01) return a;
  const L = o.L || light(P, o);
  if (!o.noShadow && P && a.pose.mode === 'stand') castShadow(ctx, x, y, s, P, al * (1 - 0.8 * (o.shade ?? 0)));
  K.figure(ctx, x, y, s, a.facing, a.pose, a.look, L, { shadowA: (P ? P.shadowA : 0.4) * al, alpha: al });
  if (a.patch) patches(ctx, cam, a);
  return a;
}
// the weaver's robe: sewn patches placed on the body so they follow the pose
function patches(ctx, cam, a) {
  if ((a.alpha ?? 1) < 0.5) return;
  const spots = a.pose.mode === 'stand' ? [[0.03, -0.32, 0.07, 0.06, '#5e5040'], [-0.045, -0.66, 0.05, 0.055, '#9a8a6e'], [0.01, -0.13, 0.06, 0.05, '#9a8a6e']]
    : [[-0.02, -0.4, 0.05, 0.05, '#9a8a6e'], [0.03, -0.55, 0.045, 0.045, '#5e5040']];
  for (const [px, py, w, h, c] of spots) {
    const p = scrOf(cam, bodyPt(a, [px, py])), s = a.s;
    ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate((a.pose.lean || 0) * a.facing);
    ctx.fillStyle = c; ctx.beginPath(); ctx.roundRect(-w * s / 2, -h * s / 2, w * s, h * s, s * 0.006); ctx.fill();
    ctx.strokeStyle = K.rgba('#2e2418', 0.55); ctx.lineWidth = Math.max(1, s * 0.0032); ctx.setLineDash([s * 0.008, s * 0.006]);
    ctx.strokeRect(-w * s / 2 + s * 0.004, -h * s / 2 + s * 0.004, w * s - s * 0.008, h * s - s * 0.008);
    ctx.restore();
  }
}
const walk = (a, dist, lean = 0.05) => { a.pose = K.walkPose(dist / MH, { lean, stride: 0.5 }); return a; };

// ------------------------------------------------------------------ the camel rig (kneeling camels; from h3152 / h65053)
const BODY = [[0.3, -0.43], [0.37, -0.54], [0.39, -0.65], [0.32, -0.77], [0.2, -0.86], [0.08, -0.97], [-0.03, -1.02], [-0.15, -0.98], [-0.25, -0.89],
  [-0.35, -0.81], [-0.43, -0.73], [-0.46, -0.62], [-0.43, -0.5], [-0.33, -0.43], [-0.2, -0.39], [-0.04, -0.375], [0.12, -0.385], [0.24, -0.42]];
const ROOT = { fn: [0.24, -0.47], ff: [0.21, -0.47], hn: [-0.29, -0.47], hf: [-0.32, -0.47] };
const LEG = { f: [0.235, 0.235], h: [0.245, 0.24] };
const FOLD = { x: 0.36, y: -0.047 };
const KNEEL_FOOT = { fn: [0.215, -0.015], ff: [0.185, -0.015], hn: [-0.13, -0.015], hf: [-0.16, -0.015] };
const rot = (p, a) => [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)];
function bodyT(P) {
  const SF = [0.24, -0.47 + 0.36 * P.kF + (P.bob || 0)], SR = [-0.3, -0.47 + 0.39 * P.kR + (P.bob || 0)];
  const a = Math.atan2(SF[1] - SR[1], SF[0] - SR[0]), M = [(SF[0] + SR[0]) / 2, (SF[1] + SR[1]) / 2];
  return (p) => { const q = rot([p[0] + 0.03, p[1] + 0.47], a); return [M[0] + q[0], M[1] + q[1]]; };
}
function standFeet() { return { fn: [0.24, 0], ff: [0.21, 0], hn: [-0.29, 0], hf: [-0.32, 0] }; }
const CSTEP = 0.36 / 0.62;           // world distance (camel units) per pacing cycle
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
  x.beginPath(); x.arc(pts[1][0], pts[1][1], front ? 0.038 : 0.036, 0, K.TAU); x.fill();
  const f = pts[2];
  x.beginPath(); x.ellipse(f[0] + 0.018, f[1] - 0.012, 0.05, 0.02, 0, 0, K.TAU); x.fill();
}
// returns local points: {head (muzzle), neck (rope rest), seat (on the hump), rump}
function camelShape(x, P, col) {
  const Tf = bodyT(P), dark = K.shade(col, -0.3), far = K.shade(col, -0.2);
  const legs = { hf: legPts(Tf, P, 'hf'), ff: legPts(Tf, P, 'ff'), hn: legPts(Tf, P, 'hn'), fn: legPts(Tf, P, 'fn') };
  drawLeg(x, legs.hf, 'hf', dark); drawLeg(x, legs.ff, 'ff', far);
  const tb = Tf([-0.425, -0.7]), sw = P.tail || 0;
  x.strokeStyle = K.shade(col, -0.12); x.lineWidth = 0.022; x.lineCap = 'round';
  x.beginPath(); x.moveTo(tb[0], tb[1]); x.quadraticCurveTo(tb[0] - 0.05, tb[1] + 0.08, tb[0] - 0.03 + sw, tb[1] + 0.21); x.stroke();
  x.fillStyle = K.shade(col, -0.35); x.beginPath(); x.ellipse(tb[0] - 0.03 + sw, tb[1] + 0.22, 0.016, 0.035, 0.1, 0, K.TAU); x.fill();
  x.fillStyle = col; poly(x, catmull(BODY.map(Tf), true, 6)); x.fill();
  // a lighter belly and a soft shading of the hump
  const bg = x.createLinearGradient(0, -1.05, 0, -0.35); bg.addColorStop(0, K.rgba('#fff4dc', 0.14)); bg.addColorStop(0.6, K.rgba('#000000', 0)); bg.addColorStop(1, K.rgba('#3a2010', 0.18));
  x.fillStyle = bg; poly(x, catmull(BODY.map(Tf), true, 6)); x.fill();
  const B0 = Tf([0.37, -0.6]), n = P.neck || [0, 0], kn = P.kF ?? 0;
  const H0 = [B0[0] + 0.31 + n[0], B0[1] - 0.3 - 0.1 * kn + n[1]];
  const C1 = [B0[0] + 0.12 + n[0] * 0.3, B0[1] + 0.035 + n[1] * 0.2], C2 = [B0[0] + 0.25 + n[0] * 0.7, B0[1] - 0.06 + n[1] * 0.6];
  x.fillStyle = col; tube(x, [Tf([0.22, -0.68]), B0, C1, C2, H0], [0.15, 0.115, 0.08, 0.06, 0.05]);
  const ha = P.head || 0.12;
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
  const muzzle = [H0[0] + Math.cos(ha) * 0.15 - Math.sin(ha) * 0.05, H0[1] + Math.sin(ha) * 0.15 + Math.cos(ha) * 0.05];
  drawLeg(x, legs.hn, 'hn', K.shade(col, -0.04));
  const fold = K.clamp((kn - 0.6) / 0.4);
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
  return { muzzle, neck: Tf([0.36, -0.7]), seat: Tf([-0.07, -1.0]), rump: Tf([-0.4, -0.72]), shoulder: Tf([0.2, -0.75]), tilt: Math.atan2((-0.47 + 0.36 * P.kF) - (-0.47 + 0.39 * P.kR), 0.54) };
}
function camel(ctx, sx, sy, s, facing, P, Lt, alpha = 1, col = CAMEL_COL) {
  if (s < 2 || alpha <= 0.004) return null;
  const cw = Math.ceil(s * 1.55), ch = Math.ceil(s * 1.25), ox = Math.ceil(s * 0.55), oy = Math.ceil(s * 1.13);
  if (F.a.width < cw + 2 || F.a.height < ch + 2) { [F.a, F.ax] = K.mk(Math.max(cw + 2, F.a.width), Math.max(ch + 2, F.a.height)); [F.b, F.bx] = K.mk(F.a.width, F.a.height); }
  const x = F.ax;
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.clearRect(0, 0, F.a.width, F.a.height);
  x.save(); x.beginPath(); x.rect(0, 0, cw, oy + 0.004 * s); x.clip();
  x.setTransform(s, 0, 0, s, ox, oy);
  const pts = camelShape(x, P, col);
  x.restore();
  x.setTransform(1, 0, 0, 1, 0, 0);
  const lx = (Lt.dir ?? -1) * facing, sg = Math.sign(lx) || 1;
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
    b.drawImage(F.a, 0, 0); b.globalCompositeOperation = 'destination-out'; b.drawImage(F.a, -Math.sign(lx || 1) * rw, rw * 0.5);
    b.globalCompositeOperation = 'source-in'; b.fillStyle = Lt.rim; b.fillRect(0, 0, cw, ch);
    x.save(); x.globalCompositeOperation = 'source-atop'; x.globalAlpha = Math.min(1, Lt.rimA); x.drawImage(F.b, 0, 0); x.restore();
  }
  ctx.save(); ctx.globalAlpha = alpha;
  ctx.drawImage(K.glowSprite('#000000'), sx - s * 0.5, sy - s * 0.03, s * 1.15, s * 0.07);
  ctx.translate(sx, sy); ctx.scale(facing, 1); ctx.drawImage(F.a, 0, 0, cw, ch, -ox, -oy, cw, ch);
  ctx.restore();
  const S = (p) => [sx + facing * p[0] * s, sy + p[1] * s];
  return { muzzle: S(pts.muzzle), neck: S(pts.neck), seat: S(pts.seat), rump: S(pts.rump), shoulder: S(pts.shoulder), tilt: pts.tilt };
}
function rope(ctx, a, b, sag, z, col = '#4a3020') {
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, 2.4 * z); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo((a[0] + b[0]) / 2, Math.max(a[1], b[1]) + sag, b[0], b[1]); ctx.stroke(); ctx.restore();
}
// 2-D keyframes [[t, [x, y]], ...]
const kp = (t, k) => [kf(t, k.map(([tt, p]) => [tt, p[0]])), kf(t, k.map(([tt, p]) => [tt, p[1]]))];
// a kneeling camel, alive (chewing, the head turning now and then)
function kneelCamel(t, ph = 0) {
  const feet = {}; for (const k in KNEEL_FOOT) feet[k] = [...KNEEL_FOOT[k]];
  const nod = Math.sin(t * 0.6 + ph), look = Math.max(0, Math.sin(t * 0.21 + ph)) ** 6;
  return { kF: 1, kR: 1, feet, bob: 0, tail: 0.02 * Math.sin(t * 0.9 + ph),
    neck: [0.015 * nod - 0.05 * look, 0.012 * Math.sin(t * 2.2 + ph) + 0.01 * nod], head: 0.08 + 0.05 * nod - 0.1 * look };
}

// ------------------------------------------------------------------ painting (setup)
function wallTex(x, w, h, col, seed, dens = 240) {
  for (let i = 0; i < (w * h) / dens; i++) {
    const cx = K.rnd(i, seed) * w, cy = -K.rnd(i, seed + 1) * h;
    K.dab(x, cx, cy, 18 + K.rnd(i, seed + 2) * 60, 3 + K.rnd(i, seed + 3) * 7, (K.rnd(i, seed + 4) - 0.5) * 0.25, K.shade(col, (K.rnd(i, seed + 5) - 0.5) * 0.14), 0.28, i + seed * 1000, 3);
  }
}
function ashlar(x, w, y0, y1, col, seed) {
  x.strokeStyle = K.rgba(K.shade(col, -0.4), 0.14); x.lineWidth = 1.5;
  for (let r = 0, y = y0; y > y1; r++, y -= 34) {
    x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke();
    for (let u = (r % 2) * 40 + K.rnd(r, seed) * 30; u < w; u += 80 + K.rnd(r * 7 + Math.floor(u), seed) * 16) { x.beginPath(); x.moveTo(u, y); x.lineTo(u, y - 34); x.stroke(); }
  }
}
function paintClouds() {
  const base = K.paintSky({ w: 2160, h: 900, seed: 41, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.2, y1: 0.8, cover: 0.34, col: '#c9cfdc', lit: '#ffffff', litBottom: 0.75, sx: 700, sy: 70, flat: false } });
  return [base, K.tint(base, '#ff9c70', 0.6, { lift: '#ff8a70', liftA: 0.14 })];
}
function palmCrown(ctx, x, y, L, sway, col) {
  ctx.fillStyle = col;
  for (let k = 0; k < 9; k++) {
    const a = -Math.PI / 2 + (k / 8 - 0.5) * 3.6 + sway * 0.05, Lk = L * (0.8 + 0.25 * (k % 3) / 2);
    const ex = x + Math.cos(a) * Lk, ey = y + Math.sin(a) * Lk * 0.55 + Lk * 0.3;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + Math.cos(a) * Lk * 0.6, y + Math.sin(a) * Lk * 0.6 - Lk * 0.15, ex, ey);
    ctx.quadraticCurveTo(x + Math.cos(a) * Lk * 0.5, y + Math.sin(a) * Lk * 0.5 + Lk * 0.03, x, y + 4); ctx.fill();
  }
}
// far: the hills, and beyond the khan's walls the town (flat roofs, two domes, palm crowns) in haze
function paintFar() {
  const ridge = K.paintRidge({ w: 2600, h: 520, seed: 23, top: 240, amp: 130, cells: 3, oct: 3, stops: [[0, '#9a8a8e'], [0.6, '#8a7c80'], [1, '#7a6e72']], paint: 0.6, rim: { col: '#ffe8cc', a: 0.3, w: 2 } });
  A.ridge = { variants: [ridge.c], p: 0.06, x0: -1300, y0: -560, tile: true };
  const [c, x] = K.mk(2600, 420);
  for (let i = 0; i < 40; i++) {
    const bx = K.rnd(i, 37) * 2600, bw = 80 + K.rnd(i, 38) * 120, bh = 50 + K.rnd(i, 39) * 80, base = 400 - K.rnd(i, 40) * 30;
    x.fillStyle = K.shade('#c9a884', (K.rnd(i, 35) - 0.5) * 0.12); x.fillRect(bx, base - bh, bw, bh + 40);
    x.fillStyle = K.rgba('#6a4a30', 0.3); x.fillRect(bx + bw * 0.3, base - bh * 0.6, 7, 10);
    x.fillStyle = K.rgba('#ffffff', 0.12); x.fillRect(bx, base - bh, bw, 4);
  }
  for (const [dx, r] of [[620, 70], [1880, 56]]) {
    x.fillStyle = '#cdb08e'; x.fillRect(dx - r * 1.1, 330 - r * 0.4, r * 2.2, r * 1.4);
    const g = x.createLinearGradient(dx - r, 0, dx + r, 0); g.addColorStop(0, '#d8c0a0'); g.addColorStop(1, '#a8906e');
    x.fillStyle = g; x.beginPath(); x.ellipse(dx, 330 - r * 0.4, r, r * 0.95, 0, Math.PI, 0); x.fill();
    x.fillStyle = '#8a7050'; x.fillRect(dx - 2, 330 - r * 1.55, 4, 22);
  }
  for (let i = 0; i < 24; i++) { const px = K.rnd(i, 47) * 2600, py = 290 - K.rnd(i, 48) * 90; x.strokeStyle = '#7a6a50'; x.lineWidth = 5; x.beginPath(); x.moveTo(px, 420); x.quadraticCurveTo(px + 8, (py + 420) / 2, px + 4, py); x.stroke(); palmCrown(x, px + 4, py, 46 + K.rnd(i, 49) * 20, 0, '#7f8a5a'); }
  A.town = { variants: [c], p: 0.22, x0: -1300, y0: -620, tile: true };
}
// the khan: the long back range of the courtyard, two storeys of pointed arches with striped (ablaq) voussoirs.
// Bay k is centred on world X = k * BAYW. The merchant's shop is bay 0, the weaver's alcove bay -3, the great gate bay -6.
const BAYW = 320, KX0 = -2720, KW = 5440, KH = 650;
const SHOP_K = 0, WEAVER_K = -3, GATE_K = -6;
const AR = { w: 232, e: 46, ys: 170 };                                    // ground-floor arch: width, point, springing
const arR = (w, e) => w / 2 + e;
const arApex = (w, e, ys) => ys + Math.sqrt(arR(w, e) ** 2 - e * e);
function archPath(x, xm, y0, w, e, ys) {
  const R = arR(w, e);
  x.beginPath(); x.moveTo(xm - w / 2, y0); x.lineTo(xm - w / 2, y0 - ys);
  x.arc(xm + e, y0 - ys, R, Math.PI, 2 * Math.PI - Math.acos(-e / R), false);
  x.arc(xm - e, y0 - ys, R, 2 * Math.PI - Math.acos(e / R), 2 * Math.PI, false);
  x.lineTo(xm + w / 2, y0); x.closePath();
}
function voussoirs(x, xm, y0, w, e, ys, th, c1, c2, n = 7) {
  const R = arR(w, e), aL = 2 * Math.PI - Math.acos(-e / R), aR = 2 * Math.PI - Math.acos(e / R);
  for (const [cx, a0, a1, side] of [[xm + e, Math.PI, aL, 0], [xm - e, aR, 2 * Math.PI, 1]]) {
    for (let i = 0; i < n; i++) {
      const u0 = a0 + (a1 - a0) * i / n, u1 = a0 + (a1 - a0) * (i + 1) / n;
      x.fillStyle = (i + side) % 2 ? c1 : c2;
      x.beginPath(); x.arc(cx, y0 - ys, R + th, u0, u1, false); x.arc(cx, y0 - ys, R, u1, u0, true); x.closePath(); x.fill();
      x.strokeStyle = K.rgba('#3a2414', 0.25); x.lineWidth = 1.2; x.stroke();
    }
  }
}
function bayKind(k) {
  if (k === SHOP_K) return 'shop'; if (k === WEAVER_K) return 'baskets'; if (k === GATE_K) return 'gate';
  return ['door', 'jars', 'bales', 'sacks', 'door', 'rug', 'bales', 'jars', 'sacks'][((k % 9) + 9) % 9];
}
function bayGoods(x, xm, kind, seed) {
  const r = (i) => K.rnd(i, seed);
  if (kind === 'shop') {
    for (const sy of [-70, -140, -210]) { x.fillStyle = '#6a4a30'; x.fillRect(xm - 100, sy, 200, 7); }
    const cols = ['#b04a3a', '#2f6fa8', '#d8b860', '#5e7a4a', '#8a4a7a', '#e0d4b8', '#c06a3a', '#3e6a8a'];
    for (const [si, sy] of [[0, -70], [1, -140], [2, -210]]) for (let j = 0; j < 6; j++) {
      const cx = xm - 84 + j * 33, n = 3 + ((j + si) % 2);
      for (let q = 0; q < n; q++) { x.fillStyle = cols[(j * 3 + q + si * 2) % 8]; x.beginPath(); x.roundRect(cx - 14, sy - (q + 1) * 11, 28, 10, 3); x.fill(); x.fillStyle = K.rgba('#000000', 0.16); x.fillRect(cx + 8, sy - (q + 1) * 11, 4, 10); }
    }
    x.fillStyle = '#8a3a2a'; x.fillRect(xm - 60, -300, 120, 70);
    x.strokeStyle = '#e0c080'; x.lineWidth = 3; x.strokeRect(xm - 54, -294, 108, 58);
    x.fillStyle = '#2f4a6a'; x.beginPath(); x.moveTo(xm, -286); x.lineTo(xm + 24, -265); x.lineTo(xm, -244); x.lineTo(xm - 24, -265); x.closePath(); x.fill();
  } else if (kind === 'baskets') {
    for (let j = 0; j < 9; j++) {
      const bx = xm - 90 + (j % 4) * 46 + (j > 3 ? 20 : 0), by = -(j > 3 ? (j > 7 ? 104 : 52) : 0);
      basketShape(x, bx, by, 21, '#c8a46a');
    }
    for (let j = 0; j < 5; j++) { x.strokeStyle = K.shade('#9a8a4a', (r(j) - 0.5) * 0.2); x.lineWidth = 5; x.beginPath(); x.moveTo(xm + 70 + j * 6, 0); x.quadraticCurveTo(xm + 74 + j * 8, -120, xm + 52 + j * 12, -230); x.stroke(); }
  } else if (kind === 'bales') {
    for (let j = 0; j < 5; j++) {
      const bx = xm - 80 + (j % 3) * 70 + (j > 2 ? 35 : 0), by = j > 2 ? -62 : 0;
      x.fillStyle = K.shade('#cbb894', (r(j) - 0.5) * 0.15); x.beginPath(); x.roundRect(bx - 32, by - 60, 64, 60, 12); x.fill();
      x.strokeStyle = '#6a4a2a'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(bx - 12, by - 60); x.lineTo(bx - 12, by); x.moveTo(bx + 14, by - 60); x.lineTo(bx + 14, by); x.stroke();
    }
  } else if (kind === 'jars') {
    for (let j = 0; j < 4; j++) {
      const bx = xm - 72 + j * 48, h = 70 + (j % 2) * 18, col = ['#a8643a', '#c08050', '#8a5232'][j % 3];
      x.fillStyle = col; x.beginPath(); x.ellipse(bx, -h * 0.5, 22, h * 0.5, 0, 0, K.TAU); x.fill();
      x.fillRect(bx - 9, -h - 10, 18, 14);
      x.fillStyle = K.rgba('#ffffff', 0.14); x.beginPath(); x.ellipse(bx - 8, -h * 0.55, 5, h * 0.25, 0, 0, K.TAU); x.fill();
    }
  } else if (kind === 'sacks') {
    for (let j = 0; j < 5; j++) {
      const bx = xm - 80 + (j % 3) * 66 + (j > 2 ? 33 : 0), by = j > 2 ? -50 : 0, col = K.shade('#c8b088', (r(j + 9) - 0.5) * 0.2);
      x.fillStyle = col; x.beginPath(); x.moveTo(bx - 26, by); x.quadraticCurveTo(bx - 36, by - 30, bx - 24, by - 56); x.lineTo(bx + 24, by - 56); x.quadraticCurveTo(bx + 36, by - 30, bx + 26, by); x.closePath(); x.fill();
      x.fillStyle = K.shade(col, -0.2); x.beginPath(); x.ellipse(bx, by - 56, 22, 7, 0, 0, K.TAU); x.fill();
    }
  } else if (kind === 'rug') {
    x.fillStyle = '#7a2e2a'; x.fillRect(xm - 70, -260, 140, 220);
    x.strokeStyle = '#d8b870'; x.lineWidth = 5; x.strokeRect(xm - 60, -250, 120, 200);
    x.fillStyle = '#244a6a'; x.beginPath(); x.moveTo(xm, -220); x.lineTo(xm + 40, -150); x.lineTo(xm, -80); x.lineTo(xm - 40, -150); x.closePath(); x.fill();
  }
}
function basketShape(x, cx, by, r, col) {
  const g = x.createLinearGradient(cx - r, 0, cx + r, 0); g.addColorStop(0, K.shade(col, -0.18)); g.addColorStop(0.45, K.shade(col, 0.1)); g.addColorStop(1, K.shade(col, -0.25));
  x.fillStyle = g; x.beginPath(); x.moveTo(cx - r, by - r * 1.9); x.lineTo(cx + r, by - r * 1.9); x.lineTo(cx + r * 0.72, by); x.lineTo(cx - r * 0.72, by); x.closePath(); x.fill();
  x.strokeStyle = K.rgba('#5a3e1e', 0.45); x.lineWidth = Math.max(1, r * 0.08);
  for (let k = 1; k < 5; k++) { const yy = by - r * 1.9 * k / 5, xx = K.lerp(r * 0.72, r, k / 5); x.beginPath(); x.moveTo(cx - xx, yy); x.lineTo(cx + xx, yy); x.stroke(); }
  x.fillStyle = K.shade(col, -0.3); x.beginPath(); x.ellipse(cx, by - r * 1.9, r, r * 0.22, 0, 0, K.TAU); x.fill();
}
function paintKhan() {
  const pad = 20, top = 50, col = '#d6b68a';
  const [c, x] = K.mk((KW + 2 * pad) * PS, (KH + top + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, (KH + top) * PS);
  const g = x.createLinearGradient(0, -KH, 0, 0); g.addColorStop(0, K.shade(col, 0.06)); g.addColorStop(1, K.shade(col, -0.08));
  x.fillStyle = g; x.fillRect(0, -KH + 40, KW, KH - 36);
  x.save(); x.beginPath(); x.rect(0, -KH + 40, KW, KH - 36); x.clip(); wallTex(x, KW, KH, col, 61, 320); ashlar(x, KW, -4, -KH + 40, col, 5); x.restore();
  // string course between the floors, the cornice and the merlons
  x.fillStyle = K.shade(col, 0.12); x.fillRect(0, -392, KW, 14); x.fillStyle = K.rgba('#2a1a10', 0.2); x.fillRect(0, -378, KW, 4);
  x.fillStyle = K.shade(col, 0.1); x.fillRect(-4, -KH + 40, KW + 8, 16); x.fillStyle = K.rgba('#2a1a10', 0.22); x.fillRect(-4, -KH + 56, KW + 8, 5);
  for (let u = 6; u < KW; u += 52) { x.fillStyle = K.shade(col, 0.06); x.beginPath(); x.moveTo(u, -KH + 40); x.lineTo(u, -KH + 14); x.quadraticCurveTo(u + 16, -KH - 2, u + 32, -KH + 14); x.lineTo(u + 32, -KH + 40); x.closePath(); x.fill(); }
  const L = (k) => k * BAYW - KX0;
  for (let k = -8; k <= 8; k++) {
    const xm = L(k), kind = bayKind(k);
    if (kind === 'gate') continue;
    // ground floor: the arch, its dark depth, the goods, the striped ring
    archPath(x, xm, 0, AR.w, AR.e, AR.ys);
    const dg = x.createLinearGradient(0, -330, 0, 0); dg.addColorStop(0, '#1c120c'); dg.addColorStop(1, '#3e2a1c');
    x.fillStyle = dg; x.fill();
    x.save(); archPath(x, xm, 0, AR.w, AR.e, AR.ys); x.clip();
    if (kind === 'door') {
      x.fillStyle = '#6e4a2c'; x.fillRect(xm - AR.w / 2, -340, AR.w, 340);
      x.strokeStyle = K.rgba('#2a1a10', 0.45); x.lineWidth = 2.5; for (let q = 1; q < 6; q++) { x.beginPath(); x.moveTo(xm - AR.w / 2 + AR.w * q / 6, -340); x.lineTo(xm - AR.w / 2 + AR.w * q / 6, 0); x.stroke(); }
      x.fillStyle = '#3a2a1c'; x.fillRect(xm - 3, -340, 6, 340);
      for (const yy of [-80, -200]) for (let q = 0; q < 7; q++) { x.fillStyle = '#2a1c12'; x.beginPath(); x.arc(xm - AR.w / 2 + 18 + q * 32, yy, 3.5, 0, K.TAU); x.fill(); }
    } else bayGoods(x, xm, kind, k + 20);
    const ig = x.createLinearGradient(0, -340, 0, 0); ig.addColorStop(0, K.rgba('#0e0806', 0.55)); ig.addColorStop(0.5, K.rgba('#0e0806', 0.1)); ig.addColorStop(1, K.rgba('#0e0806', 0.3));
    x.fillStyle = ig; x.fillRect(xm - AR.w / 2, -340, AR.w, 340);
    x.restore();
    voussoirs(x, xm, 0, AR.w, AR.e, AR.ys, 26, '#eedcb4', '#b4875a', 7);
    x.fillStyle = K.shade(col, 0.14); x.fillRect(xm - AR.w / 2 - 12, -AR.ys - 4, 16, 10); x.fillRect(xm + AR.w / 2 - 4, -AR.ys - 4, 16, 10);
    x.fillStyle = K.rgba('#2a1a10', 0.3); x.fillRect(xm - AR.w / 2 - 6, -6, AR.w + 12, 6);
    // upper gallery: two small arches, a wooden balustrade, now and then a cloth hung over it
    for (const s of [-1, 1]) {
      const ux = xm + s * 78;
      archPath(x, ux, -394, 96, 20, 80);
      x.fillStyle = '#2a1c14'; x.fill();
      voussoirs(x, ux, -394, 96, 20, 80, 14, '#eedcb4', '#b4875a', 5);
      x.fillStyle = '#5a3c24'; x.fillRect(ux - 50, -446, 100, 7); x.fillRect(ux - 50, -400, 100, 6);
      for (let q = 0; q < 7; q++) { x.fillStyle = '#6e4a2c'; x.fillRect(ux - 44 + q * 14, -442, 5, 42); }
      const hc = K.rnd(k * 2 + s, 77);
      if (hc > 0.62) { const cc = ['#a84a3a', '#3e6a7c', '#d0a848', '#5e7a3a'][Math.floor(hc * 40) % 4]; x.fillStyle = cc; x.fillRect(ux - 30, -446, 60, 58); x.fillStyle = K.rgba('#ffffff', 0.18); for (let q = 0; q < 4; q++) x.fillRect(ux - 30, -436 + q * 13, 60, 4); }
    }
  }
  // the great gate (pishtaq): a tall frame, the high arch open onto the bright desert, the gate leaves folded back
  const gx = L(GATE_K), gw = 276, ge = 56, gys = 300;
  x.fillStyle = K.shade(col, 0.05); x.fillRect(gx - 200, -KH - 30, 400, KH + 30);
  x.save(); x.beginPath(); x.rect(gx - 200, -KH - 30, 400, KH + 30); x.clip(); wallTex(x, 400, KH + 30, col, 97, 300); x.restore();
  x.strokeStyle = '#b4875a'; x.lineWidth = 10; x.strokeRect(gx - 186, -KH - 16, 372, KH + 16);
  x.strokeStyle = '#eedcb4'; x.lineWidth = 4; x.strokeRect(gx - 172, -KH - 2, 344, KH + 2);
  for (let q = 0; q < 9; q++) { x.fillStyle = q % 2 ? '#b4875a' : '#eedcb4'; x.fillRect(gx - 160 + q * 35.5, -KH + 10, 35.5, 22); }
  archPath(x, gx, 0, gw, ge, gys);
  const og = x.createLinearGradient(0, -arApex(gw, ge, gys), 0, 0); og.addColorStop(0, '#f6e8cc'); og.addColorStop(0.62, '#f2d8aa'); og.addColorStop(0.63, '#e2bc88'); og.addColorStop(1, '#d4aa78');
  x.fillStyle = og; x.fill();
  x.save(); archPath(x, gx, 0, gw, ge, gys); x.clip();
  x.fillStyle = '#e8c894'; x.beginPath(); x.moveTo(gx - 160, -170); x.quadraticCurveTo(gx - 40, -230, gx + 60, -180); x.quadraticCurveTo(gx + 120, -150, gx + 160, -190); x.lineTo(gx + 160, -120); x.lineTo(gx - 160, -120); x.closePath(); x.fill();
  x.fillStyle = '#6e4a2c'; x.fillRect(gx - gw / 2, -330, 34, 330); x.fillRect(gx + gw / 2 - 34, -330, 34, 330);
  x.restore();
  voussoirs(x, gx, 0, gw, ge, gys, 34, '#eedcb4', '#b4875a', 9);
  const c2 = c;
  return { c: c2, X0: KX0 - pad, Y0: FB - KH - top, w: KW + 2 * pad, h: KH + top + 6 };
}
// the courtyard: big worn flagstones
function paintYard(seed) {
  const [c, x] = K.mk(2400, 1500);
  const g = x.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, '#d2b890'); g.addColorStop(0.35, '#c8ad84'); g.addColorStop(1, '#a48a64');
  x.fillStyle = g; x.fillRect(0, 0, 2400, 1500);
  for (let i = 0; i < 700; i++) {
    const cx = K.rnd(i, seed) * 2400, cy = Math.pow(K.rnd(i, seed + 1), 0.9) * 1500, L = (20 + K.rnd(i, seed + 2) * 70) * (0.6 + cy / 900);
    for (const ox of [-2400, 0, 2400]) K.dab(x, cx + ox, cy, L, 3 + cy / 300, 0, K.shade('#c4a87e', (K.rnd(i, seed + 3) - 0.5) * 0.2), 0.22, i + seed * 99, 3);
  }
  x.strokeStyle = K.rgba('#5a4026', 0.26);
  for (let r = 0, y = 18; y < 1500; r++) {
    const hgt = 26 + r * 9;
    x.lineWidth = 1.2 + r * 0.25; x.beginPath(); x.moveTo(0, y); x.lineTo(2400, y); x.stroke();
    const step = 120 + r * 30;
    for (let u = (r % 2) * step * 0.5 + K.rnd(r, seed + 4) * 30; u < 2400; u += step * (0.85 + 0.3 * K.rnd(Math.floor(u) + r, seed + 5))) { x.beginPath(); x.moveTo(u, y); x.lineTo(u + (u - 1200) * 0.06, y + hgt); x.stroke(); }
    y += hgt;
  }
  for (let i = 0; i < 260; i++) { const cx = K.rnd(i, seed + 6) * 2400, cy = K.rnd(i, seed + 7) * 1500, r = 1 + K.rnd(i, seed + 8) * 2.4 * (0.6 + cy / 900); x.fillStyle = K.rgba('#5a4026', 0.18); x.beginPath(); x.ellipse(cx, cy, r * 1.3, r * 0.6, 0, 0, K.TAU); x.fill(); }
  return c;
}

// ------------------------------------------------------------------ sky, grade, finish
function sky(ctx, cam, t, P) {
  const hz = cam.hy - 40 * cam.z, g = ctx.createLinearGradient(0, hz - 1500, 0, hz + 30);
  g.addColorStop(0, P.top); g.addColorStop(0.45, P.mid); g.addColorStop(0.82, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, Math.max(0, Math.min(H, hz + 260)));
  if (P.night > 0.15) K.stars(ctx, t, { n: 150, y0: 0, y1: Math.max(10, hz - 700), a: K.clamp((P.night - 0.15) * 1.1), seed: 7 });
  if (P.sunA > 0.01) { const sx = P.sunX * W - cam.x * 0.02, sy = hz - P.sunH; K.glow(ctx, sx, sy, 520, P.glowC, 0.3 * P.sunA); K.sun(ctx, sx, sy, 30, P.sunA, { col: '#fff3d6', halo: P.glowC }); }
  const y = hz - 1450, drift = -(skyT(t) * 8 + cam.x * 0.03);
  for (const [i, a] of [[0, 1 - P.cw], [1, P.cw]]) {
    if (a * P.cloudA < 0.01) continue;
    ctx.save(); ctx.globalAlpha = a * P.cloudA;
    const c = A.clouds[i], cw = c.width;
    for (let x = ((drift % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(c, x, y, cw, c.height);
    ctx.restore();
  }
}
function far(ctx, cam, P) {
  K.drawLayer(ctx, cam, A.ridge, 0);
  K.haze(ctx, cam.hy - 300 * cam.z, 110, P.hazeC, P.hazeA);
  K.drawLayer(ctx, cam, A.town, 0);
  K.haze(ctx, cam.hy - 260 * cam.z, 80, P.hazeC, P.hazeA * 0.7);
}
function grade(ctx, P) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.gradeA; ctx.fillStyle = P.grade; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function finish(ctx, cam, t, P, lamps) {
  grade(ctx, P);
  for (const L of lamps) K.glow(ctx, L[0], L[1], L[2], '#ffb45a', L[3], 'lighter');
  if (P.glowA > 0) K.glow(ctx, P.sunX * W, cam.hy - 40 * cam.z - P.sunH * 0.6, 1300, P.glowC, P.glowA, 'lighter', 0.55);
  if (P.dust > 0.02) K.motes(ctx, t, { n: 26, y0: 500, y1: 1700, col: '#ffe8bf', a: P.dust, r: [1.2, 3], rise: 8, seed: 97 });
}
function soft(dst, q, fn) {
  LOX.setTransform(1, 0, 0, 1, 0, 0); LOX.globalAlpha = 1; LOX.globalCompositeOperation = 'source-over'; LOX.clearRect(0, 0, LO.width, LO.height);
  LOX.setTransform(q, 0, 0, q, 0, 0); fn(LOX); LOX.setTransform(1, 0, 0, 1, 0, 0);
  dst.save(); dst.imageSmoothingEnabled = true; dst.imageSmoothingQuality = 'high';
  dst.drawImage(LO, 0, 0, W * q, H * q, 0, 0, W, H); dst.restore();
}
function facadeSprite(ctx, cam, S) {
  const [sx, sy, z] = K.proj(cam, S.X0, S.Y0, 1), w = S.w * z, h = S.h * z;
  if (sx > W || sx + w < 0) return;
  ctx.drawImage(S.c, sx, sy, w, h);
}
function ground(ctx, cam, C, Y0) {
  K.drawLayer(ctx, cam, { variants: [C], p: 1, x0: -1200, y0: Y0, tile: true }, 0);
  const yb = K.proj(cam, 0, Y0, 1)[1];
  const ao = ctx.createLinearGradient(0, yb - 4, 0, yb + 44 * cam.z); ao.addColorStop(0, K.rgba('#2a1608', 0.42)); ao.addColorStop(1, K.rgba('#2a1608', 0));
  ctx.fillStyle = ao; ctx.fillRect(0, yb - 4, W, 48 * cam.z + 4);
}
function flyingDoves(ctx, cam, t, t0, n = 7, y0 = 560, dir = -1) {
  if (t < t0 || t > t0 + 9) return;
  for (let i = 0; i < n; i++) {
    const u = (t - t0 - i * 0.12) / 9; if (u < 0) continue;
    const x = dir < 0 ? K.lerp(W + 140, -160, u) - i * 36 : K.lerp(-140, W + 160, u) + i * 36, y = cam.hy - y0 * cam.z - 240 * u - 50 * Math.sin(u * 5 + i) + (i % 3) * 34;
    const f = Math.sin(t * 9 + i * 1.7), w = 15 + (i % 2) * 4;
    ctx.save(); ctx.strokeStyle = 'rgba(70,62,72,0.75)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - w, y - f * 8); ctx.quadraticCurveTo(x - w * 0.4, y - 4 - f * 4, x, y); ctx.quadraticCurveTo(x + w * 0.4, y - 4 - f * 4, x + w, y - f * 8); ctx.stroke(); ctx.restore();
  }
}
function doves(ctx, cam, t, list, X0, n, Yb) {
  for (let i = 0; i < n; i++) {
    const Xi = X0 + i * 95 + 40 * K.rnd(i, 7), Y = Yb + 70 * K.rnd(i, 8);
    list.push({ Y, f: () => {
      const hop = Math.max(0, Math.sin(t * 0.9 + i * 2.1)) ** 16, X = Xi + 30 * Math.sin(t * 0.23 + i);
      const [x, y, z] = K.proj(cam, X, Y, 1), s = 26 * z, f = Math.sin(t * 0.23 + i) > 0 ? 1 : -1;
      if (x < -60 || x > W + 60) return;
      const peck = Math.max(0, Math.sin(t * 3.1 + i * 1.3)) ** 4;
      ctx.save(); ctx.translate(x, y - hop * 10 * z); ctx.scale(f, 1);
      ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), -s * 0.7, hop * 10 * z - s * 0.12, s * 1.4, s * 0.24); ctx.globalAlpha = 1;
      ctx.fillStyle = '#8c8a94'; ctx.beginPath(); ctx.ellipse(0, -s * 0.45, s * 0.55, s * 0.32, -0.15, 0, K.TAU); ctx.fill();
      ctx.fillStyle = '#6a6874'; ctx.beginPath(); ctx.moveTo(-s * 0.45, -s * 0.5); ctx.lineTo(-s * 0.95, -s * 0.42); ctx.lineTo(-s * 0.5, -s * 0.32); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#a4a2ae'; ctx.beginPath(); ctx.ellipse(-s * 0.05, -s * 0.52, s * 0.34, s * 0.16, -0.2, 0, K.TAU); ctx.fill();
      ctx.fillStyle = '#7a7884'; ctx.beginPath(); ctx.arc(s * 0.48, -s * 0.72 + peck * s * 0.42, s * 0.17, 0, K.TAU); ctx.fill();
      ctx.strokeStyle = '#b07050'; ctx.lineWidth = Math.max(1, s * 0.06); ctx.beginPath(); ctx.moveTo(-s * 0.05, -s * 0.18); ctx.lineTo(-s * 0.05, 0); ctx.moveTo(s * 0.12, -s * 0.18); ctx.lineTo(s * 0.14, 0); ctx.stroke();
      ctx.restore();
    } });
  }
}

// ------------------------------------------------------------------ props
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
  if (sh > 0) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = sh; ctx.fillStyle = '#fff2c0'; ctx.beginPath(); ctx.ellipse(-r * 0.3, -r * 0.18 * tilt, r * 0.35, r * 0.12, -0.3, 0, K.TAU); ctx.fill(); }
  ctx.restore();
}
function coinHeap(ctx, p, s, n, t) { for (let k = 0; k < n; k++) coin(ctx, p[0] + (k - (n - 1) / 2) * s * 0.014, p[1] - s * 0.012 - (k % 2) * s * 0.008, s * 0.012, 0.5, 0.4 + 0.3 * Math.sin(t * 5 + k)); }
// a small leather purse (x, y = its middle; s = body px; rot; open shows the dark mouth)
function purse(ctx, x, y, s, rot = 0, col = '#8a6440') {
  const w = 0.05 * s, h = 0.06 * s;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  const g = ctx.createLinearGradient(-w, -h, w, h); g.addColorStop(0, K.shade(col, 0.15)); g.addColorStop(1, K.shade(col, -0.3));
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-w * 0.3, -h * 0.45); ctx.quadraticCurveTo(-w * 0.8, -h * 0.1, -w * 0.6, h * 0.32); ctx.quadraticCurveTo(0, h * 0.7, w * 0.6, h * 0.32); ctx.quadraticCurveTo(w * 0.8, -h * 0.1, w * 0.3, -h * 0.45); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.shade(col, -0.4); ctx.beginPath(); ctx.ellipse(0, -h * 0.45, w * 0.32, h * 0.08, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = '#3e2614'; ctx.lineWidth = Math.max(1, s * 0.004); ctx.beginPath(); ctx.moveTo(-w * 0.3, -h * 0.3); ctx.quadraticCurveTo(0, -h * 0.2, w * 0.3, -h * 0.3); ctx.stroke();
  ctx.restore();
}
// a folded cloth (a bolt) centred at x, y, w px wide
function bolt(ctx, x, y, w, col, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  const h = w * 0.36;
  ctx.fillStyle = K.rgba('#000000', 0.18); ctx.beginPath(); ctx.ellipse(w * 0.04, h * 0.55, w * 0.5, h * 0.18, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.shade(col, -0.12); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h * 0.25); ctx.fill();
  ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h * 0.62, h * 0.22); ctx.fill();
  ctx.strokeStyle = K.rgba('#ffffff', 0.35); ctx.lineWidth = Math.max(1, h * 0.06); ctx.beginPath(); ctx.moveTo(-w * 0.44, -h * 0.05); ctx.lineTo(w * 0.44, -h * 0.05); ctx.stroke();
  ctx.fillStyle = K.rgba('#f0d070', 0.8); ctx.fillRect(-w / 2, h * 0.18, w, h * 0.08);
  ctx.restore();
}
// the cloth unfolded, hanging from two hands (p0, p1), len px long; u (0..1) how far it has fallen open
function hangingCloth(ctx, p0, p1, len, col, u, t) {
  if (u <= 0.01) return;
  const L = len * u, sw = Math.sin(t * 2.1) * len * 0.02;
  ctx.save();
  const g = ctx.createLinearGradient(p0[0], 0, p1[0], 0); g.addColorStop(0, K.shade(col, -0.2)); g.addColorStop(0.4, K.shade(col, 0.08)); g.addColorStop(1, K.shade(col, -0.25));
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]);
  ctx.quadraticCurveTo(p1[0] + sw * 0.6, p1[1] + L * 0.5, p1[0] + sw, p1[1] + L);
  const n = 5;
  for (let k = n; k >= 0; k--) { const xx = K.lerp(p0[0] + sw, p1[0] + sw, k / n), yy = K.lerp(p0[1], p1[1], k / n) + L + Math.sin(k * 2.2 + t * 2) * len * 0.015; ctx.lineTo(xx, yy); }
  ctx.quadraticCurveTo(p0[0] + sw * 0.6, p0[1] + L * 0.5, p0[0], p0[1]); ctx.closePath(); ctx.fill();
  ctx.clip();
  ctx.fillStyle = K.rgba('#f0d070', 0.75);
  for (const v of [0.18, 0.82]) ctx.fillRect(Math.min(p0[0], p1[0]) - 20, K.lerp(p0[1], p1[1], 0.5) + L * v, Math.abs(p1[0] - p0[0]) + 40, Math.max(2, len * 0.025));
  ctx.strokeStyle = K.rgba('#000000', 0.12); ctx.lineWidth = Math.max(1, len * 0.012);
  for (let k = 1; k < 4; k++) { const xx = K.lerp(p0[0], p1[0], k / 4); ctx.beginPath(); ctx.moveTo(xx, K.lerp(p0[1], p1[1], k / 4)); ctx.lineTo(xx + sw, K.lerp(p0[1], p1[1], k / 4) + L); ctx.stroke(); }
  ctx.restore();
}
// the rug the trader shows, hanging from his two hands (p0, p1): L px long, unrolled u (0..1), roll at the bottom edge;
// corner = how far the merchant lifts the lower near corner (0..1) towards the point cp
function rugHang(ctx, p0, p1, L, u, t, corner = 0, cp = null) {
  const len = L * u, wd = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), sw = Math.sin(t * 1.6) * L * 0.012;
  const bl = [p0[0] + sw, p0[1] + len], br = [p1[0] + sw, p1[1] + len];
  if (corner > 0 && cp) { bl[0] = K.lerp(bl[0], cp[0], corner); bl[1] = K.lerp(bl[1], cp[1], corner); }
  ctx.save();
  ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.lineTo(br[0], br[1]); ctx.lineTo(bl[0], bl[1]); ctx.closePath();
  ctx.fillStyle = '#8e2c26'; ctx.fill();
  ctx.clip();
  // border, field and a central medallion, laid out in the rug's own frame (p0 → p1 across, down the length)
  const ax = [(p1[0] - p0[0]) / wd, (p1[1] - p0[1]) / wd];
  ctx.translate(p0[0], p0[1]); ctx.transform(ax[0], ax[1], (bl[0] - p0[0]) / Math.max(1, len), (bl[1] - p0[1]) / Math.max(1, len), 0, 0);
  const bw = wd * 0.1, RL = L;
  ctx.fillStyle = '#e8c87a'; ctx.fillRect(0, 0, wd, RL); ctx.fillStyle = '#8e2c26'; ctx.fillRect(bw * 0.5, bw * 0.5, wd - bw, RL - bw);
  ctx.fillStyle = '#23405e'; ctx.fillRect(bw, bw, wd - 2 * bw, RL - 2 * bw); ctx.fillStyle = '#9a3028'; ctx.fillRect(bw * 1.4, bw * 1.4, wd - 2.8 * bw, RL - 2.8 * bw);
  ctx.fillStyle = '#e8c87a';
  const cx = wd / 2;
  for (const cy of [RL * 0.28, RL * 0.5, RL * 0.72]) { const r = wd * (cy === RL * 0.5 ? 0.26 : 0.13); ctx.beginPath(); ctx.moveTo(cx, cy - r); ctx.lineTo(cx + r * 0.8, cy); ctx.lineTo(cx, cy + r); ctx.lineTo(cx - r * 0.8, cy); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = '#23405e'; ctx.beginPath(); ctx.moveTo(cx, RL * 0.5 - wd * 0.15); ctx.lineTo(cx + wd * 0.12, RL * 0.5); ctx.lineTo(cx, RL * 0.5 + wd * 0.15); ctx.lineTo(cx - wd * 0.12, RL * 0.5); ctx.closePath(); ctx.fill();
  for (let k = 0; k < 7; k++) { ctx.fillStyle = k % 2 ? '#e8c87a' : '#23405e'; ctx.fillRect(bw * 0.15 + k * (wd - bw * 0.3) / 7, bw * 0.15, (wd - bw * 0.3) / 14, bw * 0.3); }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.restore();
  ctx.save(); ctx.fillStyle = K.rgba('#000000', 0.18);
  ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.lineTo(br[0], br[1]); ctx.lineTo(bl[0], bl[1]); ctx.closePath();
  const sg = ctx.createLinearGradient(p0[0], 0, p1[0], 0); sg.addColorStop(0, K.rgba('#000000', 0.16)); sg.addColorStop(0.5, K.rgba('#000000', 0)); sg.addColorStop(1, K.rgba('#000000', 0.2));
  ctx.fillStyle = sg; ctx.fill(); ctx.restore();
  // the roll still at the bottom while it unrolls
  if (u < 0.98) rugRoll(ctx, (bl[0] + br[0]) / 2, (bl[1] + br[1]) / 2, wd * 1.04, wd * 0.11 * (1 - 0.5 * u), Math.atan2(br[1] - bl[1], br[0] - bl[0]));
  // fringe at the bottom
  if (u > 0.9) { ctx.save(); ctx.strokeStyle = '#efe2c4'; ctx.lineWidth = Math.max(1, wd * 0.01); for (let k = 0; k <= 12; k++) { const p = [K.lerp(bl[0], br[0], k / 12), K.lerp(bl[1], br[1], k / 12)]; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + sw * 0.5, p[1] + wd * 0.06); ctx.stroke(); } ctx.restore(); }
}
// a rolled rug: centre x, y, length L px, radius r px, rotation rot
function rugRoll(ctx, x, y, L, r, rot = 0, col = '#8e2c26') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  const g = ctx.createLinearGradient(0, -r, 0, r); g.addColorStop(0, K.shade(col, 0.2)); g.addColorStop(0.5, col); g.addColorStop(1, K.shade(col, -0.4));
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(-L / 2, -r, L, 2 * r, r * 0.4); ctx.fill();
  ctx.fillStyle = K.rgba('#e8c87a', 0.85); for (const v of [-0.36, 0.36]) ctx.fillRect(L * v - r * 0.12, -r, r * 0.24, 2 * r);
  ctx.fillStyle = K.shade(col, -0.25); ctx.beginPath(); ctx.ellipse(L / 2, 0, r * 0.35, r, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = '#e8c87a'; ctx.lineWidth = Math.max(1, r * 0.12); ctx.beginPath(); ctx.ellipse(L / 2, 0, r * 0.2, r * 0.55, 0, 0, K.TAU); ctx.stroke();
  ctx.restore();
}
// a palm-leaf basket being woven: bottom centre x, y, r half width, u = how high the weave has grown
function wovenBasket(ctx, x, y, r, u, t) {
  ctx.save();
  const hgt = r * 1.6 * (0.45 + 0.55 * u);
  ctx.fillStyle = K.rgba('#000000', 0.2); ctx.beginPath(); ctx.ellipse(x, y, r * 1.1, r * 0.18, 0, 0, K.TAU); ctx.fill();
  const g = ctx.createLinearGradient(x - r, 0, x + r, 0); g.addColorStop(0, '#a8844e'); g.addColorStop(0.45, '#d4b070'); g.addColorStop(1, '#8a6a3a');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - r, y - hgt); ctx.lineTo(x + r, y - hgt); ctx.lineTo(x + r * 0.75, y); ctx.lineTo(x - r * 0.75, y); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#5a3e1e', 0.5); ctx.lineWidth = Math.max(1, r * 0.06);
  for (let k = 1; k < 6; k++) { const yy = y - hgt * k / 6, xx = K.lerp(r * 0.75, r, k / 6); ctx.beginPath(); ctx.moveTo(x - xx, yy); ctx.lineTo(x + xx, yy); ctx.stroke(); }
  // loose strands rising from the rim (the weave goes on)
  ctx.strokeStyle = '#c8a866'; ctx.lineWidth = Math.max(1, r * 0.07);
  for (let k = 0; k < 7; k++) { const xx = x - r + k * r / 3, sw = Math.sin(t * 1.3 + k) * r * 0.06; ctx.beginPath(); ctx.moveTo(xx, y - hgt); ctx.quadraticCurveTo(xx + sw, y - hgt - r * 0.5, xx + sw * 2 + (k - 3) * r * 0.08, y - hgt - r * 0.9); ctx.stroke(); }
  ctx.restore();
}
// a brass lantern hanging from the arch (x, y = its hook; s = scale px); lit 0..1 (returns the glow to add after the grade)
function lantern(ctx, x, y, s, lit, t, lamps) {
  ctx.save(); ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = Math.max(1, s * 0.03); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + s * 0.5); ctx.stroke();
  const ly = y + s * 0.5, sw = Math.sin(t * 1.3 + x * 0.01) * s * 0.02;
  ctx.fillStyle = '#7a5a2a'; ctx.beginPath(); ctx.moveTo(x - s * 0.12 + sw, ly); ctx.lineTo(x + s * 0.12 + sw, ly); ctx.lineTo(x + s * 0.2 + sw, ly + s * 0.12); ctx.lineTo(x - s * 0.2 + sw, ly + s * 0.12); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.mix('#5a4a3a', '#ffd88a', lit); ctx.beginPath(); ctx.roundRect(x - s * 0.17 + sw, ly + s * 0.12, s * 0.34, s * 0.4, s * 0.06); ctx.fill();
  ctx.strokeStyle = '#7a5a2a'; ctx.lineWidth = Math.max(1, s * 0.025); for (const v of [-0.06, 0.06]) { ctx.beginPath(); ctx.moveTo(x + v * s + sw, ly + s * 0.12); ctx.lineTo(x + v * s + sw, ly + s * 0.52); ctx.stroke(); }
  ctx.fillStyle = '#7a5a2a'; ctx.beginPath(); ctx.moveTo(x - s * 0.2 + sw, ly + s * 0.52); ctx.lineTo(x + s * 0.2 + sw, ly + s * 0.52); ctx.lineTo(x + sw, ly + s * 0.66); ctx.closePath(); ctx.fill();
  ctx.restore();
  if (lit > 0.01) lamps.push([x + sw, ly + s * 0.32, s * 3.2, 0.5 * lit * (0.92 + 0.08 * Math.sin(t * 7 + x))]);
}

// ------------------------------------------------------------------ set pieces
const COUNTER = { X: 0, w: 300, Y: 272, Hc: 140 };
const MX = 40, MY = 244;                       // the merchant behind his counter
const BX = -125, BYY = GY + 4;                 // the buyer before it
const CAMEL1 = { X: 900, Y: GY - 44, f: -1 }, CAMEL2 = { X: 1780, Y: GY - 60, f: 1 };
const TX0 = 772, TXM = 392, MXO = 210;          // the trader by his camel; where he shows the rug; the merchant out in the yard
const WX = -960, WY = GY - 6;                  // the weaver sits before his alcove
const WELL = { X: 1390, Y: GY - 24 };
// the merchant's stone counter with the folded cloth on it (the blue one lies there until he takes it)
function counter(ctx, cam, t, P) {
  const { X, w, Y, Hc } = COUNTER, [x0, yg, z] = K.proj(cam, X - w / 2, Y, 1), x1 = x0 + w * z, yt = yg - Hc * z;
  if (x1 < -60 || x0 > W + 60) return;
  ctx.save(); ctx.globalAlpha = 0.45; ctx.drawImage(K.glowSprite('#000000'), x0 - 24 * z, yg - 14 * z, x1 - x0 + 48 * z, 28 * z); ctx.restore();
  const g = ctx.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, '#d8bc94'); g.addColorStop(1, '#b89a72');
  ctx.fillStyle = g; ctx.fillRect(x0, yt, x1 - x0, yg - yt);
  ctx.strokeStyle = K.rgba('#5a4026', 0.3); ctx.lineWidth = Math.max(1, 1.6 * z);
  for (let r = 1; r < 4; r++) { const yy = K.lerp(yt, yg, r / 4); ctx.beginPath(); ctx.moveTo(x0, yy); ctx.lineTo(x1, yy); ctx.stroke(); for (let k = 0; k < 4; k++) { const xx = x0 + ((k + (r % 2) * 0.5) / 4) * (x1 - x0); ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx, yy - (yg - yt) / 4); ctx.stroke(); } }
  ctx.fillStyle = '#e4cca4'; ctx.fillRect(x0 - 8 * z, yt - 8 * z, x1 - x0 + 16 * z, 12 * z);
  ctx.fillStyle = K.rgba('#fff4dc', 0.25); ctx.fillRect(x0 - 8 * z, yt - 8 * z, x1 - x0 + 16 * z, 3 * z);
  // a striped cloth over the front
  ctx.fillStyle = '#7a2e2a'; ctx.fillRect(x0 + (x1 - x0) * 0.2, yt + 4 * z, (x1 - x0) * 0.6, 60 * z);
  ctx.fillStyle = '#e0c080'; for (let k = 0; k < 3; k++) ctx.fillRect(x0 + (x1 - x0) * 0.2, yt + (12 + k * 18) * z, (x1 - x0) * 0.6, 4 * z);
  // stacks of folded cloth on the counter
  const stacks = [[-120, ['#b04a3a', '#d8b860', '#5e7a4a', '#e0d4b8']], [90, ['#8a4a7a', '#3e6a8a', '#c06a3a']], [130, ['#e0d4b8', '#b04a3a']]];
  for (const [dx, cols] of stacks) { const [px] = K.proj(cam, X + dx, Y, 1); cols.forEach((c, k) => bolt(ctx, px, yt - 10 * z - k * 15 * z, 58 * z, c)); }
  if (t < 16.35) { const [px] = K.proj(cam, X - 40, Y, 1); bolt(ctx, px, yt - 10 * z, 60 * z, BLUEC); }
  if (t >= 42.85) { const [px] = K.proj(cam, X + 10, Y, 1); rugRoll(ctx, px, yt - 22 * z, 120 * z, 13 * z, 0); }
}
// the well: a round stone kerb, two posts, a beam and a turning pulley; the bucket rises with the drawer's pulls
function well(ctx, cam, t, bucketY) {
  const [x, y, z] = K.proj(cam, WELL.X, WELL.Y, 1);
  if (x < -200 * z || x > W + 200 * z) return;
  const r = 70 * z, h = 70 * z;
  ctx.save(); ctx.globalAlpha = 0.4; ctx.drawImage(K.glowSprite('#000000'), x - r * 1.3, y - 10 * z, r * 2.6, 26 * z); ctx.restore();
  ctx.fillStyle = '#5a4a3a'; for (const s of [-1, 1]) ctx.fillRect(x + s * r * 0.85 - 6 * z, y - h - 190 * z, 12 * z, 190 * z);
  ctx.fillStyle = '#6e5038'; ctx.fillRect(x - r - 10 * z, y - h - 196 * z, 2 * r + 20 * z, 12 * z);
  const wr = 16 * z, wy = y - h - 176 * z;
  ctx.fillStyle = '#4a3624'; ctx.beginPath(); ctx.arc(x, wy, wr, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = '#8a6a4a'; ctx.lineWidth = Math.max(1, 2 * z); const ang = -bucketY * 0.08;
  for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(x + Math.cos(ang + k * 2.1) * wr, wy + Math.sin(ang + k * 2.1) * wr); ctx.lineTo(x - Math.cos(ang + k * 2.1) * wr, wy - Math.sin(ang + k * 2.1) * wr); ctx.stroke(); }
  const by = y - h + 10 * z - bucketY * z;
  ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = Math.max(1, 2 * z); ctx.beginPath(); ctx.moveTo(x + wr * 0.6, wy); ctx.lineTo(x + wr * 0.6, by); ctx.stroke();
  if (by < y - h + 2 * z) { ctx.fillStyle = '#6a4a2e'; ctx.beginPath(); ctx.moveTo(x + wr * 0.6 - 14 * z, by); ctx.lineTo(x + wr * 0.6 + 14 * z, by); ctx.lineTo(x + wr * 0.6 + 11 * z, by + 22 * z); ctx.lineTo(x + wr * 0.6 - 11 * z, by + 22 * z); ctx.closePath(); ctx.fill(); }
  const g = ctx.createLinearGradient(x - r, 0, x + r, 0); g.addColorStop(0, '#b49a78'); g.addColorStop(0.4, '#dcc4a0'); g.addColorStop(1, '#9a8060');
  ctx.fillStyle = g; ctx.fillRect(x - r, y - h, 2 * r, h);
  ctx.strokeStyle = K.rgba('#5a4026', 0.3); ctx.lineWidth = Math.max(1, 1.4 * z); for (let k = 1; k < 3; k++) { ctx.beginPath(); ctx.moveTo(x - r, y - h * k / 3); ctx.lineTo(x + r, y - h * k / 3); ctx.stroke(); }
  ctx.fillStyle = '#e8d4b0'; ctx.beginPath(); ctx.ellipse(x, y - h, r, r * 0.2, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#2a1e16'; ctx.beginPath(); ctx.ellipse(x, y - h, r * 0.78, r * 0.13, 0, 0, K.TAU); ctx.fill();
}
const DRAW_P = 1.9;                                             // one pull of the well rope (s)
const bucketAt = (t) => 60 + 60 * Math.sin(t * K.TAU / (DRAW_P * 4));
function drawer(t) {
  const a = { who: 'WD', X: WELL.X - 110, Y: GY - 18, facing: 1, look: LK.WD, sc: 0.96, alpha: 1 - io(t, 43.5, 44.5) };
  const ph = t * K.TAU / DRAW_P;
  a.pose = K.standPose({ lean: -0.05 + 0.04 * Math.sin(ph), hands: [[0.24, -0.78 - 0.1 * Math.sin(ph + 1.6)], [0.26, -0.78 + 0.1 * Math.sin(ph + 1.6)]], headTilt: -0.08 + breathe(t) });
  a.draw = (ctx, cam, m) => { const [wx, wy, z] = K.proj(cam, WELL.X, WELL.Y, 1); const wr = 16 * z, top = [wx - wr * 0.6, wy - 70 * z - 176 * z]; const h = handScr(m, 1); rope(ctx, top, h, 4 * z, z); };
  return a;
}
// the camel's load: a striped blanket and rolled rugs over the hump (the top one is the rug the trader takes)
function camelLoad(ctx, C, s, t, rugTaken, bales = false) {
  if (!C) return;
  const [x, y] = C.seat;
  ctx.save();
  ctx.fillStyle = '#7a3a2a'; ctx.beginPath(); ctx.ellipse(x, y + s * 0.04, s * 0.2, s * 0.07, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#e0c080'; ctx.fillRect(x - s * 0.19, y + s * 0.03, s * 0.38, s * 0.015);
  if (bales) {
    for (const [dx, dy] of [[-0.12, 0.08], [0.12, 0.08], [0, -0.02]]) { ctx.fillStyle = '#cbb894'; ctx.beginPath(); ctx.roundRect(x + dx * s - s * 0.09, y + dy * s - s * 0.08, s * 0.18, s * 0.13, s * 0.03); ctx.fill(); ctx.strokeStyle = '#6a4a2a'; ctx.lineWidth = Math.max(1, s * 0.006); ctx.beginPath(); ctx.moveTo(x + dx * s, y + dy * s - s * 0.08); ctx.lineTo(x + dx * s, y + dy * s + s * 0.05); ctx.stroke(); }
  } else {
    rugRoll(ctx, x - s * 0.02, y + s * 0.02, s * 0.36, s * 0.035, 0.02);
    rugRoll(ctx, x + s * 0.01, y - s * 0.03, s * 0.34, s * 0.033, -0.03, '#2a4a6e');
    if (!rugTaken) rugRoll(ctx, x, y - s * 0.085, s * 0.32, s * 0.034, 0.03);
  }
  ctx.restore();
}

// ------------------------------------------------------------------ the people
// note: the merchant behind his counter stands 60 units deeper than the buyer, so a hand that meets the buyer's hand is
// 0.167 body higher in the merchant's own frame
const CHS = [0.05, -0.28];                                   // the chest of a man sitting cross-legged
function merchant(t) {
  const a = { who: 'M', X: MX, Y: MY, facing: -1, look: LK.M, sc: 1, shade: 0.12 };
  let hn, hf, tilt = 0, lean = 0;
  if (t < 27.9) {
    const amp = 1 - io(t, 12.0, 12.5), g = Math.sin(t * 2.4), g2 = Math.cos(t * 2.4);
    if (t < 12.5) {
      hn = [0.24 + 0.04 * g * amp, -0.37 + 0.02 * g2 * amp]; hf = [0.2 - 0.03 * g * amp, -0.36];
      const gp = pulse(t, 8.3, 8.7, 9.0, 9.4);               // he greets the porter who passes
      hn = mixP(hn, CHEST, gp); tilt = 0.16 * amp - 0.18 * gp;
      lean = 0.06 * amp;
    } else {
      hn = kp(t, [[12.5, [0.24, -0.37]], [12.9, [0.06, -0.5]], [13.0, [0.06, -0.5]], [13.4, [0.3, -0.56]], [13.7, [0.3, -0.56]], [14.1, CHEST], [14.8, CHEST],
        [15.2, [0.04, -0.5]], [16.0, [0.04, -0.5]], [16.35, [0.26, -0.33]], [16.8, [0.31, -0.62]], [18.6, [0.31, -0.62]], [19.0, [0.2, -0.52]], [20.2, [0.2, -0.52]],
        [20.6, [0.06, -0.5]], [20.9, [0.06, -0.5]], [21.25, [0.2, -0.45]], [21.5, [0.2, -0.45]], [21.7, [0.215, -0.44]], [22.25, [0.17, -0.44]], [22.65, [0.04, -0.5]],
        [23.6, [0.04, -0.5]], [23.95, [0.2, -0.46]], [24.5, [0.27, -0.44]], [24.8, [0.12, -0.5]], [25.2, CHEST], [25.8, CHEST], [26.2, [0.03, -0.5]],
        [26.5, [0.2, -0.86]], [27.1, [0.2, -0.86]], [27.4, [0.02, -0.5]]]);
      hn[0] += 0.03 * Math.sin(t * 10) * pulse(t, 26.5, 26.6, 27.0, 27.1);
      hf = kp(t, [[12.5, [0.2, -0.36]], [12.9, REST[0]], [16.0, REST[0]], [16.35, [0.22, -0.33]], [16.8, [0.15, -0.64]], [18.6, [0.15, -0.64]], [19.0, [0.15, -0.52]],
        [20.2, [0.15, -0.52]], [20.6, [0.1, -0.6]], [23.6, [0.1, -0.6]], [23.95, [0.17, -0.47]], [24.5, [0.23, -0.45]], [24.8, REST[0]]]);
      tilt = 0.06 * pulse(t, 16.0, 16.3, 18.8, 19.2) + 0.1 * pulse(t, 20.3, 20.7, 22.3, 22.7) + 0.09 * pulse(t, 22.0, 22.2, 22.3, 22.55)
        + 0.08 * pulse(t, 25.2, 25.45, 25.65, 25.95) + 0.05 * pulse(t, 23.9, 24.2, 24.6, 24.9);
      lean = 0.06 * pulse(t, 16.0, 16.3, 16.45, 16.8) + 0.05 * pulse(t, 21.0, 21.3, 22.2, 22.6) + 0.05 * pulse(t, 23.9, 24.3, 24.6, 24.9);
    }
    a.pose = K.standPose({ lean, hands: [hf, hn], headTilt: tilt + breathe(t, 2) });
    if (t > 27.4) { a.facing = turn(t, 27.9, -1, 1, 0.3); }
  } else if (t < 29.8) {
    // he comes out from behind his counter into the yard
    a.facing = turn(t, 27.9, -1, 1, 0.3);
    if (t < 28.2) a.pose = K.standPose({ hands: REST, headTilt: 0.04 });
    else if (t < 29.2) { a.X = K.lerp(MX, 205, K.prog(t, 28.2, 29.2)); walk(a, (t - 28.2) * 165, 0.04); }
    else { const u = K.prog(t, 29.2, 29.8); a.X = K.lerp(205, MXO, u); a.Y = K.lerp(MY, GY, u); a.shade = 0.12 * (1 - u); walk(a, (t - 28.2) * 165, 0.04); }
  } else if (t < 40.9) {
    a.X = MXO; a.Y = GY; a.facing = 1; a.shade = 0;
    if (t > 39.45) { const u = io(t, 39.45, 39.85); a.X = K.lerp(MXO, MXO + 40, u); }
    hn = kp(t, [[29.8, REST[1]], [31.5, REST[1]], [31.9, CHEST], [32.3, CHEST], [32.6, REST[1]], [33.5, REST[1]], [33.8, [0.29, -0.5]], [35.0, [0.29, -0.5]],
      [35.25, [0.17, -0.42]], [35.6, [0.21, -0.56]], [35.95, [0.21, -0.56]], [36.15, [0.25, -0.62]], [36.5, [0.25, -0.62]], [36.75, [0.08, -0.52]], [37.1, [0.08, -0.52]],
      [37.4, [0.26, -0.64]], [37.6, [0.26, -0.64]], [37.85, [0.1, -0.56]], [38.0, [0.04, -0.46]], [38.25, [0.17, -0.72]], [39.25, [0.17, -0.72]], [39.5, [0.04, -0.5]],
      [39.85, [0.04, -0.5]], [40.2, [0.3, -0.76]], [40.7, [0.3, -0.76]], [40.9, REST[1]]]);
    hn[1] += 0.06 * Math.sin((t - 33.8) * 6) * pulse(t, 33.8, 34.0, 34.8, 35.0);
    hf = kp(t, [[29.8, REST[0]], [36.0, REST[0]], [36.15, [0.19, -0.6]], [36.5, [0.19, -0.6]], [36.75, REST[0]], [37.1, REST[0]], [37.4, [0.22, -0.63]], [37.6, [0.22, -0.63]], [37.85, [0.03, -0.6]]]);
    tilt = 0.05 + 0.1 * pulse(t, 34.1, 34.25, 34.35, 34.55) + 0.1 * pulse(t, 34.7, 34.85, 34.95, 35.15) + 0.05 * pulse(t, 38.2, 38.5, 39.1, 39.4) - 0.04 * pulse(t, 35.9, 36.1, 36.4, 36.6);
    lean = 0.05 * pulse(t, 33.7, 33.9, 34.9, 35.1) + 0.06 * pulse(t, 35.2, 35.4, 35.8, 36.0) + 0.06 * pulse(t, 40.0, 40.2, 40.6, 40.85);
    if (t > 39.45 && t < 39.85) { walk(a, (t - 39.45) * 100, 0.03); a.pose.hands = [hf, hn]; }
    else a.pose = K.standPose({ lean, hands: [hf, hn], headTilt: tilt + breathe(t, 2) });
  } else if (t < 43.4) {
    // back to his shop with the rug; he lays it on his counter
    a.facing = turn(t, 40.9, 1, -1, 0.3); a.shade = 0;
    const RX = MXO + 40;
    if (t < 41.2) { a.X = RX; a.Y = GY; a.pose = K.standPose({ hands: [[0.03, -0.6], REST[1]], headTilt: 0.03 }); }
    else if (t < 41.6) { a.X = K.lerp(RX, 205, K.prog(t, 41.2, 41.6)); a.Y = GY; walk(a, (t - 41.2) * 150, 0.04); }
    else if (t < 42.1) { const u = K.prog(t, 41.6, 42.1); a.X = K.lerp(205, 190, u); a.Y = K.lerp(GY, MY, u); a.shade = 0.12 * u; walk(a, (t - 41.2) * 150, 0.04); }
    else if (t < 42.6) { a.X = K.lerp(190, 70, K.prog(t, 42.1, 42.6)); a.Y = MY; a.shade = 0.12; walk(a, (t - 41.2) * 150, 0.04); }
    else {
      a.X = 70; a.Y = MY; a.shade = 0.12;
      const put = pulse(t, 42.6, 42.85, 43.0, 43.3);
      const hf2 = kp(t, [[42.6, [0.03, -0.6]], [42.85, [0.26, -0.34]], [43.0, [0.26, -0.34]], [43.3, REST[0]]]);
      a.pose = K.standPose({ lean: 0.06 * put, hands: [hf2, REST[1]], headTilt: 0.06 * put });
    }
    if (t > 41.2 && t < 42.6) a.pose.hands[0] = [0.03, -0.6];
  } else if (t < 48.0) {
    // at the weaver's alcove: he comes, greets him, waits; then he bends to sit by him
    a.facing = -1; a.Y = WY + 4; a.shade = 0;
    a.X = Math.max(-790, -540 - 140 * (t - 43.4));
    if (t < 45.19) walk(a, 140 * (t - 43.4), 0.04);
    else {
      hn = kp(t, [[45.2, REST[1]], [45.3, REST[1]], [45.65, CHEST], [46.0, CHEST], [46.4, REST[1]], [47.5, REST[1]], [48.0, [0.2, -0.42]]]);
      hf = kp(t, [[45.2, REST[0]], [47.5, REST[0]], [48.0, [0.16, -0.42]]]);
      tilt = 0.06 * pulse(t, 45.4, 45.7, 45.9, 46.2) + 0.12 * io(t, 46.5, 47.0) + 0.06 * io(t, 47.5, 48.0);
      a.pose = K.standPose({ lean: 0.2 * io(t, 47.4, 48.0), hands: [hf, hn], headTilt: tilt + breathe(t, 2) });
    }
  } else if (t < 51.6) {
    // he kneels at the weaver's level: a calming hand, then his hand on the man's shoulder
    // (his hand comes to rest over the weaver's hand that holds the empty purse: keep it, there is time; then on his own chest)
    a.facing = -1; a.X = -835; a.Y = WY + 6; a.shade = 0;
    hn = kp(t, [[48.0, [0.14, -0.3]], [48.35, [0.24, -0.4]], [49.15, [0.24, -0.4]], [49.45, [0.19, -0.25]], [50.0, [0.19, -0.25]], [50.35, [0.1, -0.36]], [50.7, [0.11, -0.45]], [51.4, [0.11, -0.45]]]);
    hn[1] += 0.025 * Math.sin((t - 48.35) * 8) * pulse(t, 48.35, 48.5, 49.0, 49.15) + 0.01 * Math.sin((t - 49.5) * 7) * pulse(t, 49.45, 49.55, 49.9, 50.0);
    hf = [0.1, -0.2];
    a.pose = K.kneelPose({ lean: 0.22 + 0.18 * pulse(t, 49.15, 49.45, 50.0, 50.35), hands: [hf, hn], headTilt: 0.12 + 0.05 * pulse(t, 50.0, 50.3, 50.6, 50.9) + breathe(t, 2) });
  } else {
    a.Y = WY + 4; a.shade = 0;
    a.facing = turn(t, 51.6, -1, 1, 0.3);
    if (t < 51.9) { a.X = -860; a.pose = K.standPose({ hands: REST, headTilt: 0.05 }); }
    else { a.X = -860 + 120 * (t - 51.9); walk(a, 120 * (t - 51.9), 0.04); }
  }
  a.draw = (ctx, cam, m) => {
    const s = m.s, hN = handScr(m, 1), hF = handScr(m, 0), mid = [(hN[0] + hF[0]) / 2, (hN[1] + hF[1]) / 2];
    if (t >= 16.35 && t < 16.8) bolt(ctx, mid[0], mid[1], 0.17 * s, BLUEC, 0.1);
    else if (t >= 16.8 && t < 19.0) {
      const u = io(t, 16.8, 17.35) * (1 - io(t, 18.6, 19.0));
      hangingCloth(ctx, hF, hN, 0.5 * s, BLUEC, u, t);
      if (u < 0.6) bolt(ctx, mid[0], mid[1], 0.17 * s * (1 - u), BLUEC, 0.1);
    } else if (t >= 19.0 && t < 20.4) bolt(ctx, mid[0], mid[1] + 0.01 * s, 0.17 * s, BLUEC, 0.05);
    else if (t >= 20.4 && t < 23.95) bolt(ctx, hF[0], hF[1] + 0.01 * s, 0.17 * s, BLUEC, -0.05);
    else if (t >= 23.95 && t < 24.55) bolt(ctx, mid[0], mid[1] + 0.01 * s, 0.17 * s, BLUEC, 0);
    if (t >= 21.45 && t < 22.6) coinHeap(ctx, [hN[0], hN[1] - 0.004 * s], s, 3, t);
    // the rug he bought: in both hands, then under his arm until he lays it on the counter
    if (t >= 37.45 && t < 37.85) rugRoll(ctx, mid[0], mid[1], 0.34 * s, 0.032 * s, 0.05);
    else if (t >= 37.85 && t < 42.85) rugRoll(ctx, hF[0] - m.facing * 0.01 * s, hF[1] - 0.06 * s, 0.34 * s, 0.032 * s, -Math.PI / 2 + 0.12 * m.facing);
    // his purse when he pays: tipped over the trader's palm
    if (t >= 38.0 && t < 39.45) { const tip = io(t, 38.25, 38.4) * (1 - io(t, 39.1, 39.3)); purse(ctx, hN[0], hN[1] - 0.02 * s, s, m.facing * (2.4 * tip), '#6e4a2c'); }
  };
  return a;
}
function buyer(t) {
  const a = { who: 'B', X: BX, Y: BYY, facing: 1, look: LK.B, sc: 1 };
  let hn, hf, tilt = 0;
  if (t < 13.4) {
    a.X = BX - 118 * (13.4 - t); walk(a, a.X + 3000, 0.04);
  } else if (t < 26.0) {
    hn = kp(t, [[13.4, REST[1]], [13.55, REST[1]], [13.9, CHEST], [14.5, CHEST], [14.9, REST[1]], [15.25, REST[1]], [15.6, [0.34, -0.47]], [16.1, [0.34, -0.47]],
      [16.45, REST[1]], [17.35, REST[1]], [17.7, [0.24, -0.62]], [18.1, [0.24, -0.62]], [18.45, REST[1]], [19.15, REST[1]], [19.45, [0.2, -0.57]], [20.25, [0.2, -0.57]],
      [20.65, [0.26, -0.6]], [21.65, [0.26, -0.6]], [22.25, [0.18, -0.6]], [22.7, [0.18, -0.6]], [23.05, CHEST], [23.55, CHEST], [23.9, [0.21, -0.6]],
      [24.5, [0.21, -0.6]], [24.9, [0.12, -0.62]]]);
    hn[1] += 0.02 * Math.sin((t - 17.7) * 12) * pulse(t, 17.7, 17.8, 18.0, 18.1);
    hf = kp(t, [[13.4, REST[0]], [18.95, REST[0]], [19.2, [0.04, -0.46]], [19.5, [0.17, -0.69]], [19.95, [0.17, -0.69]], [20.25, [0.04, -0.46]], [20.45, REST[0]],
      [23.85, REST[0]], [24.25, [0.25, -0.6]], [24.5, [0.25, -0.6]], [24.9, [0.1, -0.6]]]);
    tilt = 0.12 * pulse(t, 13.7, 14.0, 14.3, 14.6) + 0.07 * pulse(t, 15.2, 15.5, 18.2, 18.5) + 0.07 * pulse(t, 18.0, 18.2, 18.25, 18.45) + 0.07 * pulse(t, 18.5, 18.7, 18.75, 18.95)
      + 0.16 * pulse(t, 19.5, 19.8, 21.8, 22.2) - 0.04 * pulse(t, 22.2, 22.5, 22.8, 23.0) + 0.12 * pulse(t, 23.0, 23.3, 23.5, 23.8) + 0.1 * pulse(t, 25.3, 25.55, 25.75, 26.0);
    a.pose = K.standPose({ lean: 0.04 * pulse(t, 15.3, 15.6, 16.0, 16.3) + 0.04 * pulse(t, 20.4, 20.7, 21.6, 22.0) + 0.05 * pulse(t, 23.0, 23.3, 23.5, 23.8),
      hands: [hf, hn], headTilt: tilt + breathe(t) });
  } else {
    a.facing = turn(t, 26.0, 1, -1, 0.35);
    if (t < 26.35) a.pose = K.standPose({ hands: [[0.1, -0.6], [0.12, -0.62]], headTilt: 0.04 });
    else { a.X = BX - 110 * (t - 26.35); walk(a, 110 * (t - 26.35), 0.04); a.pose.hands[1] = [0.12, -0.62]; }
  }
  a.draw = (ctx, cam, m) => {
    const s = m.s, hN = handScr(m, 1), hF = handScr(m, 0);
    if (t < 19.2 || t > 20.25) { const p = scrOf(cam, bodyPt(m, [0.06, -0.46])); if (t < 19.2 || t > 20.45) purse(ctx, p[0], p[1], s * 0.8, 0.1 * m.facing); }
    if (t >= 19.2 && t < 20.45) { const tip = io(t, 19.5, 19.65) * (1 - io(t, 19.9, 20.05)); purse(ctx, hF[0], hF[1], s * 0.8, m.facing * 2.3 * tip); }
    let n = 0;
    if (t >= 19.6 && t < 21.45) n = Math.min(5, 1 + Math.floor((t - 19.6) / 0.07));
    else if (t >= 21.45 && t < 21.8) n = 2;
    if (n) coinHeap(ctx, [hN[0], hN[1] - 0.004 * s], s, n, t);
    if (t >= 24.55) { const p = t < 24.9 ? [(hN[0] + hF[0]) / 2, (hN[1] + hF[1]) / 2] : hN; bolt(ctx, p[0], p[1] + 0.01 * s, 0.17 * s, BLUEC, 0); }
  };
  return a;
}
let SEAT1 = null;                                           // where the camel's load is on screen this frame
function trader(t) {
  const a = { who: 'S', X: TX0, Y: GY - 20, facing: 1, look: LK.S, sc: 1 };
  let hn, hf, tilt = 0;
  if (t < 29.1) {
    const busy = 1 - io(t, 27.9, 28.2);
    hn = mixP([0.3, -0.86], [0.3 + 0.02 * Math.sin(t * 2), -0.84 + 0.03 * Math.cos(t * 2.2)], busy);
    hf = mixP([0.27, -0.86], [0.28, -0.82 + 0.02 * Math.sin(t * 1.7)], busy);
    const lift = io(t, 28.5, 29.1);
    hn = mixP(hn, [0.03, -0.88], lift); hf = mixP(hf, [-0.01, -0.86], lift);
    a.pose = K.standPose({ lean: 0.03 + 0.04 * busy, hands: [hf, hn], headTilt: -0.08 * (1 - lift) + breathe(t, 1) });
  } else if (t < 31.85) {
    a.facing = turn(t, 29.1, 1, -1, 0.25);
    if (t < 29.35) a.pose = K.standPose({ hands: [[-0.01, -0.86], [0.03, -0.88]], headTilt: 0 });
    else { const u = K.prog(t, 29.35, 31.85); a.X = K.lerp(TX0, TXM, u); a.Y = K.lerp(GY - 20, GY, u); walk(a, (t - 29.35) * 171, 0.04); a.pose.hands = [[-0.01, -0.86], [0.03, -0.88]]; }
  } else if (t < 40.5) {
    a.X = TXM; a.Y = GY; a.facing = -1;
    hn = kp(t, [[31.85, [0.03, -0.88]], [32.1, [0.03, -0.88]], [32.6, [0.3, -0.92]], [36.6, [0.3, -0.92]], [37.1, [0.24, -0.8]], [37.45, [0.3, -0.66]], [37.8, REST[1]],
      [38.1, REST[1]], [38.3, [0.29, -0.58]], [39.3, [0.29, -0.58]], [39.65, CHEST], [40.5, CHEST]]);
    hf = kp(t, [[31.85, [-0.01, -0.86]], [32.1, [-0.01, -0.86]], [32.6, [0.04, -0.97]], [36.6, [0.04, -0.97]], [37.1, [0.1, -0.82]], [37.45, [0.25, -0.65]], [37.8, REST[0]]]);
    const sw = 0.008 * Math.sin(t * 1.6) * pulse(t, 33.0, 33.4, 36.4, 36.6);
    hn[0] += sw; hf[0] += sw;
    tilt = 0.06 * pulse(t, 31.9, 32.05, 32.15, 32.3) + 0.12 * pulse(t, 39.5, 39.8, 40.1, 40.4) + 0.05 * pulse(t, 38.3, 38.5, 39.1, 39.3);
    a.pose = K.standPose({ lean: 0.04 * pulse(t, 37.1, 37.3, 37.5, 37.8) + 0.1 * pulse(t, 39.5, 39.8, 40.1, 40.4), hands: [hf, hn], headTilt: tilt + breathe(t, 1) });
  } else {
    a.facing = turn(t, 40.5, -1, 1, 0.3); a.Y = GY;
    if (t < 40.8) { a.X = TXM; a.pose = K.standPose({ hands: [REST[0], CHEST], headTilt: 0.05 }); }
    else { a.X = Math.min(TX0, TXM + 150 * (t - 40.8)); walk(a, 150 * (t - 40.8), 0.04); }
  }
  a.draw = (ctx, cam, m) => {
    const s = m.s, hN = handScr(m, 1), hF = handScr(m, 0), mid = [(hN[0] + hF[0]) / 2, (hN[1] + hF[1]) / 2];
    if (t >= 28.5 && t < 29.1 && SEAT1) { const u = io(t, 28.5, 29.1); rugRoll(ctx, K.lerp(SEAT1[0], mid[0], u), K.lerp(SEAT1[1] - 0.085 * CH * cam.z, mid[1] - 0.01 * s, u), 0.32 * CH * cam.z, 0.034 * CH * cam.z, 0.03); }
    else if (t >= 29.1 && t < 32.1) rugRoll(ctx, mid[0], mid[1] - 0.01 * s, 0.34 * s, 0.035 * s, 0);
    else if (t >= 32.1 && t < 37.1) {
      const L = 0.86 * s, u = t < 32.6 ? 0 : io(t, 32.6, 33.4) * (1 - io(t, 36.6, 37.1));
      const corner = io(t, 35.3, 35.6) * (1 - io(t, 35.95, 36.2));
      if (u < 0.02) rugRoll(ctx, (hF[0] + hN[0]) / 2, (hF[1] + hN[1]) / 2 + 0.03 * s, Math.abs(hN[0] - hF[0]) * 1.04, 0.035 * s, Math.atan2(hN[1] - hF[1], hN[0] - hF[0]));
      else rugHang(ctx, hN, hF, L, u, t, corner, RUGC);
    } else if (t >= 37.1 && t < 37.45) rugRoll(ctx, mid[0], mid[1], 0.34 * s, 0.032 * s, 0.05);
    let n = 0;
    if (t >= 38.45 && t < 39.4) n = 1 + (t >= 38.8) + (t >= 39.15);
    if (n) coinHeap(ctx, [hN[0], hN[1] - 0.004 * s], s, n, t);
    // a coin falling from the purse into his palm
    for (const ta of [38.3, 38.65, 39.0]) if (t >= ta && t < ta + 0.15) { const u = (t - ta) / 0.15; coin(ctx, hN[0], K.lerp(hN[1] - 0.12 * s, hN[1] - 0.01 * s, u * u), s * 0.012, 0.5, 0.6); }
  };
  return a;
}
let RUGC = null;                                             // the merchant's near hand on screen (the rug corner follows it)
function weaver(t) {
  const a = { who: 'N', X: WX, Y: WY, facing: 1, look: LK.N, sc: 1, patch: true };
  const w = 1 - io(t, 44.7, 45.1) + io(t, 52.2, 52.8);
  const wv = [0.25 + 0.03 * Math.sin(t * 4.4), -0.12 + 0.02 * Math.cos(t * 4.4)], wf = [0.21 - 0.02 * Math.sin(t * 4.4 + 1), -0.11];
  let hn = kp(t, [[45.1, [0.2, -0.18]], [45.5, [0.2, -0.18]], [45.85, CHS], [46.2, CHS], [46.5, [0.06, -0.24]], [46.65, [0.06, -0.24]], [47.0, [0.22, -0.4]],
    [47.5, [0.22, -0.4]], [47.9, [0.16, -0.22]], [50.1, [0.16, -0.22]], [50.45, CHS], [51.6, CHS], [52.0, [0.2, -0.16]]]);
  let hf = [0.18, -0.16];
  hn = mixP(hn, wv, K.clamp(w)); hf = mixP(hf, wf, K.clamp(w));
  const tilt = K.lerp(0.02, 0.2, K.clamp(w)) + 0.26 * pulse(t, 47.2, 47.7, 49.9, 50.3) + 0.12 * pulse(t, 50.6, 50.85, 51.05, 51.35) + 0.04 * pulse(t, 45.6, 45.8, 46.0, 46.2);
  a.pose = K.sitPose({ lean: 0.08 * K.clamp(w) + 0.06 * pulse(t, 47.2, 47.7, 49.9, 50.3), hands: [hf, hn], headTilt: tilt + breathe(t, 3) });
  a.draw = (ctx, cam, m) => {
    const s = m.s, b = locScr(m, [0.3, 0.0]);
    wovenBasket(ctx, b[0], b[1], 0.065 * s, K.clamp(0.25 + (t - 40) * 0.012), t);
    const hN = handScr(m, 1);
    if (t >= 46.65 && t < 50.1) { const flip = io(t, 46.85, 47.05) * (1 - io(t, 47.5, 47.75)); purse(ctx, hN[0], hN[1] - 0.014 * s, s * 1.2, Math.PI * flip + 0.35 * Math.sin(t * 22) * pulse(t, 47.0, 47.1, 47.4, 47.5), '#7a5a3a'); }
    else { const p = locScr(m, [0.04, -0.15]); purse(ctx, p[0], p[1], s * 0.7, 0.2, '#7a5a3a'); }
  };
  return a;
}
// finished baskets stacked beside the weaver, and his palm-leaf mat
function weaverPlace(ctx, cam, t) {
  const [x, y, z] = K.proj(cam, WX - 20, WY - 2, 1);
  if (x < -300 * z || x > W + 300 * z) return;
  ctx.fillStyle = '#b89a5a'; ctx.beginPath(); ctx.ellipse(x + 40 * z, y + 2 * z, 120 * z, 14 * z, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.rgba('#6a4a2a', 0.4); ctx.lineWidth = Math.max(1, 1.5 * z); for (let k = -4; k <= 4; k++) { ctx.beginPath(); ctx.moveTo(x + 40 * z + k * 26 * z, y - 10 * z); ctx.lineTo(x + 40 * z + k * 26 * z, y + 14 * z); ctx.stroke(); }
  for (const [dx, dy] of [[-120, 0], [-78, 0], [-100, -44], [-150, 0]]) basketShape(ctx, x + dx * z, y + dy * z, 22 * z, '#c8a46a');
}
function porter(t) {
  const a = { who: 'P', X: -430 + 125 * (t - 6.4), Y: GY + 26, facing: 1, look: LK.P1, sc: 1, alpha: K.clamp((t - 6.0) / 0.4) * (1 - K.clamp((t - 11.0) / 0.4)) };
  walk(a, 125 * (t - 6.4), 0.07);
  a.pose.hands[1] = [0.05, -0.88];
  a.pose.headTilt += 0.12 * pulse(t, 8.5, 8.75, 8.9, 9.2);
  a.draw = (ctx, cam, m) => { const p = handScr(m, 1); ctx.save(); ctx.globalAlpha = m.alpha; const s = m.s, col = '#c8b088'; ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(p[0] - m.facing * 0.05 * s, p[1] + 0.01 * s, 0.1 * s, 0.055 * s, -0.15 * m.facing, 0, K.TAU); ctx.fill(); ctx.fillStyle = K.shade(col, -0.2); ctx.beginPath(); ctx.ellipse(p[0] - m.facing * 0.14 * s, p[1] + 0.02 * s, 0.02 * s, 0.04 * s, 0, 0, K.TAU); ctx.fill(); ctx.restore(); };
  return a;
}
function passers(t, list) {
  return list.map(([X0, v, lk, Y]) => {
    const X = (((X0 + v * t + 2300) % 4600) + 4600) % 4600 - 2300;
    const a = { who: 'Q', X, Y, facing: Math.sign(v), look: LK[lk], sc: 0.95 };
    a.pose = K.walkPose(Math.abs(v * t) / MH, { lean: 0.04, stride: 0.5 });
    return a;
  });
}
const BGQ = [[-1800, 80, 'Q1', FB + 52], [300, -70, 'Q2', GY + 74], [1300, -85, 'Q3', FB + 58]];

// ------------------------------------------------------------------ the set: the khan's courtyard
function khanSet(ctx, cam, t, P, actors, o = {}) {
  sky(ctx, cam, t, P);
  far(ctx, cam, P);
  const list = [], glows = [];
  list.push({ Y: FB - 2, f: () => facadeSprite(ctx, cam, A.khan) });
  ground(ctx, cam, A.yard, FB - 4);
  // lanterns under the arches (lit at dusk); the warm light inside the shop and the weaver's alcove
  const night = P.night;
  list.push({ Y: FB - 1, f: () => {
    for (let k = -8; k <= 8; k++) {
      if (k === GATE_K) continue;
      const [lx, ly, z] = K.proj(cam, k * BAYW, FB - arApex(AR.w, AR.e, AR.ys) + 6, 1);
      if (lx < -80 || lx > W + 80) continue;
      lantern(ctx, lx, ly, 62 * z, lampOn(t, k + 8), t, glows);
    }
    for (const [k, a0] of [[SHOP_K, 0.3], [WEAVER_K, 0.14]]) {
      const [gx, gy, z] = K.proj(cam, k * BAYW, FB - 200, 1);
      const a = a0 * io(t, 42.0, 46.0);
      if (a > 0.01 && gx > -300 && gx < W + 300) glows.push([gx, gy, 200 * z, a]);
    }
  } });
  list.push({ Y: COUNTER.Y - 0.4, f: () => counter(ctx, cam, t, P) });
  list.push({ Y: WY - 3, f: () => weaverPlace(ctx, cam, t) });
  list.push({ Y: WELL.Y, f: () => well(ctx, cam, t, bucketAt(t)) });
  for (const [C, ph, bales] of [[CAMEL1, 0, false], [CAMEL2, 2.3, true]]) {
    list.push({ Y: C.Y, f: () => {
      const [x, y, z] = K.proj(cam, C.X, C.Y, 1), s = CH * z;
      if (x < -s || x > W + s) { if (C === CAMEL1) SEAT1 = null; return; }
      const r = camel(ctx, x, y, s, C.f, kneelCamel(t, ph), light(P));
      if (C === CAMEL1) SEAT1 = r ? r.seat : null;
      camelLoad(ctx, r, s, t, C === CAMEL1 && t >= 28.5, bales);
    } });
  }
  doves(ctx, cam, t, list, o.doveX ?? 1060, 5, GY + 50);
  RUGC = null;
  for (const a of actors) if (a.who === 'M' && a.pose.mode === 'stand') {
    const [x, y, z] = K.proj(cam, a.X, a.Y, 1), s = MH * z, h = a.pose.hands[1];
    RUGC = [x + a.facing * h[0] * s, y + h[1] * s];
  }
  for (const a of [...(o.bg ? passers(t, BGQ) : []), ...(o.drawer !== false ? [drawer(t)] : []), ...actors]) {
    list.push({ Y: a.Y + (a.who === 'M' && a.pose.mode === 'kneel' ? 1 : 0), f: () => {
      if (a.soft) soft(ctx, 0.35, (c) => man(c, cam, a, P, { shade: a.shade || 0 })); else man(ctx, cam, a, P, { shade: a.shade || 0 });
      if (a.draw) { ctx.save(); ctx.globalAlpha = a.alpha ?? 1; a.draw(ctx, cam, a); ctx.restore(); }
    } });
  }
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  finish(ctx, cam, t, P, glows);
  for (const f of o.flyAt || []) flyingDoves(ctx, cam, t, f, 7, o.flyY || 700, o.flyDir || -1);
}

function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H); [LO, LOX] = K.mk(W / 2, H / 2);
  [F.a, F.ax] = K.mk(800, 700); [F.b, F.bx] = K.mk(800, 700);
  A.clouds = paintClouds();
  paintFar();
  A.khan = paintKhan();
  A.yard = paintYard(211);
}

// ------------------------------------------------------------------ the shots
const STACK = { c1: [W / 2, 380], c2: [W / 2, 502], c3: [W / 2, 624], c4: [W / 2, 746] };
// the merchant must be drawn after the trader (his hand lifts the rug corner): the trader is drawn first at the same depth
const all = (t, o = {}) => {
  const out = [merchant(t), buyer(t), trader(t), weaver(t), porter(t)];
  out[2].Y -= 0.01;
  return out;
};
// cover: he hands the folded blue cloth with both hands to the buyer, across his counter
function S0(ctx, t) {
  const ts = 24.15 + 0.15 * t;
  khanSet(ctx, cl(-44 + 4 * t, 2.55, 2200), ts, todAt(ts), all(ts), { drawer: false });
}
// dawn over the khan: the camera cranes down from the sky to the courtyard; a man draws water; doves fly over
function S1(ctx, t) {
  const cam = cl(kf(t, [[1.0, 1250], [6.4, 180]]), kf(t, [[1.0, 0.7], [6.4, 0.92]]), kf(t, [[1.0, 2160], [6.4, 1700]]));
  khanSet(ctx, cam, t, todAt(t), all(t), { bg: true, flyAt: [1.4], flyY: 900 });
}
// the merchant sets out his cloth; a porter passes and they greet each other
function S2(ctx, t) {
  khanSet(ctx, cl(kf(t, [[6.4, 20], [10.6, -10]]), kf(t, [[6.4, 1.55], [10.6, 1.68]]), 1800), t, todAt(t), all(t), { drawer: false });
}
// closer on the merchant; the buyer walks in and greets him
function S3(ctx, t) {
  khanSet(ctx, cl(kf(t, [[10.6, 50], [15.0, -30]]), kf(t, [[10.6, 1.9], [15.0, 2.05]]), 1880), t, todAt(t), all(t), { drawer: false });
}
// «إذا باع،» the blue cloth is shown, felt, and the buyer holds out his coins
function S4(ctx, t) {
  khanSet(ctx, cl(-45, kf(t, [[15.0, 2.0], [20.0, 2.12]]), 1900), t, todAt(t), all(t), { drawer: false });
}
// close on the hands: he takes a few coins and closes the buyer's hand over the rest
function S5(ctx, t) {
  khanSet(ctx, cl(kf(t, [[20.0, -46], [23.8, -38]]), kf(t, [[20.0, 3.45], [23.8, 3.6]]), 1950), t, todAt(t), all(t), { drawer: false });
}
// he gives the cloth; a hand on his chest; the buyer bows and goes
function S6(ctx, t) {
  khanSet(ctx, cl(kf(t, [[23.8, -30], [27.6, -110]]), kf(t, [[23.8, 1.95], [27.6, 1.85]]), 1860), t, todAt(t), all(t), { drawer: false });
}
// time-lapse to noon; the trader takes a rug from his camel and brings it; the merchant comes out into the yard
function S7(ctx, t) {
  khanSet(ctx, cl(kf(t, [[27.6, 640], [31.6, 400]]), kf(t, [[27.6, 0.98], [31.6, 1.08]]), 1700), t, todAt(t), all(t), { bg: true });
}
// «وإذا اشترى،» the rug is unrolled; he feels it, nods, lifts its corner, opens his hands
function S8(ctx, t) {
  khanSet(ctx, cl(kf(t, [[31.6, 300], [36.4, 312]]), kf(t, [[31.6, 1.85], [36.4, 1.98]]), 1850), t, todAt(t), all(t), { drawer: false });
}
// he takes the rug and pays into the trader's palm; a hand on his shoulder
function S9(ctx, t) {
  khanSet(ctx, cl(kf(t, [[36.4, 300], [40.4, 322]]), kf(t, [[36.4, 2.3], [40.4, 2.42]]), 1960), t, todAt(t), all(t), { drawer: false });
}
// time-lapse to dusk: lamps come on; the trader goes back to his camel, the merchant lays the rug on his counter
function S10(ctx, t) {
  khanSet(ctx, cl(kf(t, [[40.4, 360], [43.4, 240]]), kf(t, [[40.4, 0.98], [43.4, 0.92]]), 1690), t, todAt(t), all(t), { bg: true });
}
// «وإذا اقتضى».» the weaver at his alcove; the merchant comes, greets him; the empty purse
function S11(ctx, t) {
  khanSet(ctx, cl(kf(t, [[43.4, -850], [48.0, -885]]), kf(t, [[43.4, 1.72], [48.0, 1.86]]), 1820), t, todAt(t), all(t), { drawer: false });
}
// close: kneeling beside him, a calming hand, a hand on his shoulder
function S12(ctx, t) {
  khanSet(ctx, cl(kf(t, [[48.0, -888], [51.6, -896]]), kf(t, [[48.0, 2.45], [51.6, 2.6]]), 1790), t, todAt(t), all(t), { drawer: false });
}
// wide, rising over the khan at dusk; the merchant walks back, the weaver weaves again; the hadith pages
function S13(ctx, t) {
  const u = K.ease.outCubic(K.prog(t, 51.6, 63));
  khanSet(ctx, cl(K.lerp(-820, -120, u), K.lerp(1.5, 0.64, u), K.lerp(1840, 1700, u)), t, todAt(t), all(t), { bg: true, drawer: false, flyAt: [54.0], flyDir: 1, flyY: 760 });
}
const SHOTS = [[0, S0, 0], [1.0, S1, 0.8], [6.4, S2, 0.6], [10.6, S3, 0.5], [15.0, S4, 0], [20.0, S5, 0], [23.8, S6, 0], [27.6, S7, 0.6], [31.6, S8, 0.5],
  [36.4, S9, 0], [40.4, S10, 0.6], [43.4, S11, 0], [48.0, S12, 0], [51.6, S13, 0]];
function draw(ctx, t) {
  for (const k in ANCH) delete ANCH[k];
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][0]) i--;
  const nb = SHOTS[i + 1], pb = SHOTS[i];
  if (nb && nb[2] > 0 && t > nb[0] - nb[2] / 2) blend(ctx, t, pb[1], nb[1], K.prog(t, nb[0] - nb[2] / 2, nb[0] + nb[2] / 2));
  else if (i > 0 && pb[2] > 0 && t < pb[0] + pb[2] / 2) blend(ctx, t, SHOTS[i - 1][1], pb[1], K.prog(t, pb[0] - pb[2] / 2, pb[0] + pb[2] / 2));
  else pb[1](ctx, t);
  Object.assign(ANCH, STACK);
}
function blend(ctx, t, Af, Bf, u) {
  Af(ctx, t);
  BUFX.setTransform(1, 0, 0, 1, 0, 0); BUFX.globalAlpha = 1; BUFX.globalCompositeOperation = 'source-over';
  BUFX.clearRect(0, 0, W, H);
  Bf(BUFX, t);
  ctx.save(); ctx.globalAlpha = K.ease.inOutSine(u); ctx.drawImage(BUF, 0, 0); ctx.restore();
}
function labelAt(key) { return ANCH[key] || null; }

export default {
  style: 'story_khan', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 200, bottom: 1120 }, hookBias: 0.0,
  endRegion: { top: 220, bottom: 1130 }, endBias: 0.2,
  scrim: 0.42, vignette: 0.45, grain: 0.045,
};
