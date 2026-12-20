// h5354 «من دل على خير فله مثل أجر فاعله» (Abu Mas'ud al-Ansari; Muslim 1893) : STORY EPISODE (a narrated event).
// The hadith: a man came and said «إني أُبْدِعَ بي فاحملني»; the answer «ما عندي»; a man said «يا رسول الله، أنا أدله على من
// يحمله»; then «من دل على خير فله مثل أجر فاعله». HadeethEnc: «إني هَلَكَتْ راحلتي، فاحملني على دابةٍ، وأعطني مركوبًا يوصلني» ·
// «فقال رجلٌ وكان حاضرًا: يا رسول الله، أنا أَدُلُّه على مَن يَحمله» · «أنه شريكٌ للمتصدِّق في الأجر، لأنه دلَّ المحتاجَ عليه».
// The film follows that order; the only additions are neutral staging (the desert road, the oasis town, the light, the walk
// through the lanes, the camels at the giver's house):
//   0  cover: at the giver's door the giver hands the halter rope of a camel to the traveller; the guide beside them, his
//      hand on his chest (the title over it)
//   1  hook + narrator line: morning over the desert and the oasis town (NO figure while the narrator names Abu Mas'ud)
//   2  the traveller rides his worn-out camel along the desert edge; it slows, staggers and goes down on its knees, its neck
//      sinks to the sand («أُبدع بي» / «هلكت راحلتي»)
//   3  on foot: he gently lifts the halter; the camel does not rise; he strokes its neck
//   4  «إني أبدع بي فاحملني» (his caption above him): side view, he faces his camel only: his open hand towards it, then his
//      hand on his chest
//   5  «ما عندي» : a caption attached to no figure over a neutral cutaway at eye level (the quiet lane at noon; the sun
//      out of frame, no rays, no light from the sky)
//   6  «يا رسول الله، أنا أدله على من يحمله» (caption above the guide): the guide (green robe, white turban) walks in from the
//      lane towards the traveller (side view, walking: he faces only the traveller), lays a hand on his shoulder and points
//      down the lane
//   7  the guide leads him through the lanes of the town (he beckons, points the way; the well, doves, passers-by)
//   8  the giver's house: the guide greets the giver and shows him the traveller; the giver nods, unties a camel from the
//      post, leads it over and hands the rope to the traveller (the explanation's «المتصدِّق» and «دلَّ المحتاجَ عليه»)
//   9  mounted, the traveller rides out into the desert; the guide and the giver stand side by side and wave
//  10  «من دل على خير فله مثل أجر فاعله» : a caption attached to no figure over the wide shot of the town at golden hour (the
//      rider small on the dunes); dusk; the hadith pages.
// The Prophet ﷺ is NEVER shown or implied: no figure, hand, shadow, seat, mount or empty place stands for him, nobody is
// framed facing an off-screen addressee; his words are only captions attached to no figure. Nothing for Allah (no light or
// sign from the sky); nothing of the unseen; the reward is never pictured. Faceless adult men only (no women, no children).
// The traveller = dusty sand robe, brown cloak, cream head-cloth, greying beard, a bundle; the guide = green robe, white
// turban, black beard; the giver = maroon robe, cream cloak, white head-cloth, grey beard. No text here: every string comes
// from render_data.
const MH = 360, GY = 300, FB = 236, CH = 400, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX;
const ANCH = {}, A = {}, F = {}, HEAD = {};

// ------------------------------------------------------------------ characters
const LK = {
  T: { skin: '#b0805c', beard: '#6a5a4a', robe: '#a8977c', robe2: '#6b4f36', cloak: true, wrap: '#e6dcc6', wrapStyle: 'ghutra', trousers: '#5a4a3a', bundle: '#7a5e44' },
  G: { skin: '#c09272', beard: '#1e1610', robe: '#3f6b4a', wrap: '#f7f2e6', wrapStyle: 'turban', trousers: '#2b4636' },
  V: { skin: '#b4865f', beard: '#a8a195', robe: '#7a3530', robe2: '#e4d6b8', cloak: true, wrap: '#f4efe4', wrapStyle: 'ghutra', trousers: '#4a3428' },
  WM: { skin: '#b88a66', beard: '#5a4a3a', robe: '#4e6c7e', wrap: '#ddd6c6', wrapStyle: 'cap', trousers: '#3a3e44', rolled: true },
  Q1: { skin: '#c09272', beard: '#3a2c22', robe: '#9a6a3a', wrap: '#e8e0d0', wrapStyle: 'turban', trousers: '#5a4a3c' },
  Q2: { skin: '#b88a66', beard: '#2c241e', robe: '#6a5a7e', wrap: '#ddd6c6', wrapStyle: 'cap', trousers: '#4a4a40', bundle: '#6e5a44' },
};
const LK_T_RIDE = { ...LK.T };
const CAM_T = '#c9a57c', CAM_V = '#a8744a';

// ------------------------------------------------------------------ time of day
const BASEP = { top: '#3f72b6', mid: '#8fb4da', low: '#ecdcc0', hor: '#f6e2b8', sunA: 1, sunX: 0.2, sunH: 420, cloudA: 0.7, cw: 0.15,
  grade: '#fff0d8', gradeA: 0.1, rim: '#ffe2b0', rimA: 0.6, key: '#fff2d8', keyA: 0.18, dir: -1, hazeC: '#eadcc4', hazeA: 0.3, dust: 0.2,
  shadowA: 0.42, glowC: '#ffe0a8', glowA: 0.08, shadowL: 1.1, star: 0, win: 0, night: 0, mist: 0 };
const T_ = (o) => ({ ...BASEP, ...o });
const TOD = {
  morning: T_({ top: '#4676b6', mid: '#8bb0d4', low: '#ecd6b6', hor: '#f8d8a6', sunX: 0.16, sunH: 300, cw: 0.3, grade: '#ffeed8', gradeA: 0.13,
    rim: '#ffe2b8', rimA: 0.65, key: '#fff0d2', keyA: 0.2, dust: 0.24, glowA: 0.1, shadowL: 1.3, mist: 0.35 }),
  noon: T_({ top: '#3f72b8', mid: '#86b0d8', low: '#e9dcc4', hor: '#f4e0b8', sunX: 0.56, sunH: 900, sunA: 0.85, cw: 0.12, grade: '#fff2e0', gradeA: 0.07,
    rim: '#fff0d0', rimA: 0.45, key: '#fff6e0', keyA: 0.24, dir: -0.3, dust: 0.18, glowA: 0.05, shadowL: 0.45 }),
  after: T_({ top: '#4170b2', mid: '#93b2d2', low: '#eed8b4', hor: '#f8d6a0', sunX: 0.74, sunH: 520, cw: 0.25, grade: '#ffe8cc', gradeA: 0.12,
    rim: '#ffd8a4', rimA: 0.7, key: '#ffecc8', keyA: 0.2, dir: 1, dust: 0.22, glowA: 0.08, shadowL: 1.1 }),
  golden: T_({ top: '#465c9a', mid: '#bc98a6', low: '#ffb884', hor: '#ffd49a', sunX: 0.82, sunH: 150, cloudA: 0.75, cw: 0.8, grade: '#ffcf9c', gradeA: 0.2,
    rim: '#ffb46c', rimA: 0.92, key: '#ffd6a8', keyA: 0.18, hazeC: '#f2b890', hazeA: 0.45, dust: 0.35, shadowA: 0.36, glowC: '#ffb060', glowA: 0.24,
    shadowL: 1.8, dir: 1, mist: 0.2 }),
  sunset: T_({ top: '#2e3a6e', mid: '#8a6a86', low: '#f09a7a', hor: '#ffa868', sunX: 0.84, sunH: 30, sunA: 0.8, cloudA: 0.8, cw: 0.95, grade: '#e6a68a', gradeA: 0.32,
    rim: '#ff9e64', rimA: 0.7, key: '#ffb880', keyA: 0.14, hazeC: '#d6a890', hazeA: 0.4, dust: 0.12, shadowA: 0.3, glowC: '#ff9a58', glowA: 0.22,
    shadowL: 0.9, dir: 1, win: 0.5, mist: 0.3, night: 0.3 }),
  dusk: T_({ top: '#151d3e', mid: '#3c3c6c', low: '#8c627a', hor: '#c27c6a', sunA: 0, sunX: 0.84, sunH: -40, cloudA: 0.45, cw: 0.9, grade: '#8a94c4', gradeA: 0.42,
    rim: '#ffb070', rimA: 0.4, key: '#ffc890', keyA: 0.08, hazeC: '#6c6c92', hazeA: 0.35, dust: 0.02, shadowA: 0.24, glowA: 0.06, shadowL: 0.2,
    dir: 1, star: 0.8, win: 1, mist: 0.4, night: 1 }),
};
function todAt(t) {
  return K.palAt(t, [[0, TOD.morning], [9, TOD.morning], [22, TOD.noon], [36, TOD.noon], [41, TOD.after], [46, TOD.after], [50, TOD.golden],
    [56, TOD.golden], [63, TOD.sunset], [72, TOD.dusk]]);
}

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const REST = [[-0.02, -0.5], [0.02, -0.49]], CHEST = [0.07, -0.66];
const breathe = (t, ph = 0) => 0.006 * Math.sin(t * 1.9 + ph);
function turn(t, a, from, to, d = 0.3) {
  if (t <= a) return from; if (t >= a + d) return to;
  const u = (t - a) / d, f = K.lerp(from, to, (1 - Math.cos(Math.PI * u)) / 2);
  return Math.sign(f || to) * Math.max(0.14, Math.abs(f));
}
const cm = (X, z, hy) => ({ x: X, y: 0, z, hy, cx: W / 2 });
function camA(ctx, X, z, sy, Y = GY) { const c = cm(X, z, sy - Y * z); c.ctx = ctx; return c; }
function light(P, o = {}) {
  const sh = o.shade || 0;
  return { dir: P.dir, rim: P.rim, rimA: P.rimA * (1 - 0.6 * sh), key: P.key, keyA: P.keyA * (1 - 0.5 * sh), amb: sh > 0 ? '#3a2616' : (P.night > 0.3 ? '#2a3058' : '#2a2436'),
    ambA: sh > 0 ? 0.12 * sh : 0.05 + 0.12 * P.night, shadow: '#24182a', tex: 0.12 };
}
function handScr(a, i) { const h = a.pose._hands?.[i] || a.pose.hands[i]; return [a.sx + a.facing * h[0] * a.s, a.sy + h[1] * a.s]; }
function castShadow(ctx, sx, sy, s, P, al = 1, w = 0.16) {
  const L = P.shadowL;
  if (L <= 0.05) return;
  ctx.save(); ctx.globalAlpha = 0.2 * Math.min(1, L) * al;
  ctx.translate(sx, sy); ctx.transform(1, 0, -P.dir * L * 0.9, 0.12, 0, 0);
  ctx.drawImage(K.glowSprite('#1a0e06'), -s * w, -s * 1.0, s * w * 2, s * 1.0);
  ctx.restore();
}
function man(ctx, cam, a, P) {
  const [x, y, z] = K.proj(cam, a.X, a.Y, 1), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  a.sx = x; a.sy = y; a.s = s;
  if (x < -s || x > W + s || al <= 0.01) return a;
  if (a.pose.mode === 'stand') castShadow(ctx, x, y, s, P, al);
  K.figure(ctx, x, y, s, a.facing, a.pose, a.look, light(P, { shade: a.shade }), { shadowA: P.shadowA * al, alpha: al });
  HEAD[a.who] = [x + a.facing * 0.03 * s, y - (a.pose.mode === 'stand' ? 1.0 : 0.7) * s];
  return a;
}
const walk = (a, dist, lean = 0.05) => { a.pose = K.walkPose(dist / (MH * (a.sc || 1)), { lean }); return a; };
const actorItem = (cam, P, a) => ({ Y: a.Y, f: () => { man(cam.ctx, cam, a, P); if (a.draw && (a.alpha ?? 1) > 0.01) a.draw(cam.ctx, cam, a, P); } });
function rope(ctx, a, b, sag, z, col = '#4a3020') {
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, 2.4 * z); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo((a[0] + b[0]) / 2, Math.max(a[1], b[1]) + sag, b[0], b[1]); ctx.stroke(); ctx.restore();
}

// ------------------------------------------------------------------ the camel rig (from h3716 / h3152)
const BODY = [[0.3, -0.43], [0.37, -0.54], [0.39, -0.65], [0.32, -0.77], [0.2, -0.86], [0.08, -0.97], [-0.03, -1.02], [-0.15, -0.98], [-0.25, -0.89],
  [-0.35, -0.81], [-0.43, -0.73], [-0.46, -0.62], [-0.43, -0.5], [-0.33, -0.43], [-0.2, -0.39], [-0.04, -0.375], [0.12, -0.385], [0.24, -0.42]];
const ROOT = { fn: [0.24, -0.47], ff: [0.21, -0.47], hn: [-0.29, -0.47], hf: [-0.32, -0.47] };
const LEG = { f: [0.235, 0.235], h: [0.245, 0.24] };
const FOLD = { x: 0.36, y: -0.047 };
const KNEEL_FOOT = { fn: [0.215, -0.015], ff: [0.185, -0.015], hn: [-0.13, -0.015], hf: [-0.16, -0.015] };
const rot2 = (p, a) => [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)];
function bodyT(P) {
  const SF = [0.24, -0.47 + 0.36 * P.kF + (P.bob || 0)], SR = [-0.3, -0.47 + 0.39 * P.kR + (P.bob || 0)];
  const a = Math.atan2(SF[1] - SR[1], SF[0] - SR[0]), M = [(SF[0] + SR[0]) / 2, (SF[1] + SR[1]) / 2];
  return (p) => { const q = rot2([p[0] + 0.03, p[1] + 0.47], a); return [M[0] + q[0], M[1] + q[1]]; };
}
function standFeet() { return { fn: [0.24, 0], ff: [0.21, 0], hn: [-0.29, 0], hf: [-0.32, 0] }; }
const CSTEP = 0.36 / 0.62;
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
function camelShape(x, P, col) {
  const Tf = bodyT(P), dark = K.shade(col, -0.3), far = K.shade(col, -0.2);
  const legs = { hf: legPts(Tf, P, 'hf'), ff: legPts(Tf, P, 'ff'), hn: legPts(Tf, P, 'hn'), fn: legPts(Tf, P, 'fn') };
  drawLeg(x, legs.hf, 'hf', dark); drawLeg(x, legs.ff, 'ff', far);
  const tb = Tf([-0.425, -0.7]), sw = P.tail || 0;
  x.strokeStyle = K.shade(col, -0.12); x.lineWidth = 0.022; x.lineCap = 'round';
  x.beginPath(); x.moveTo(tb[0], tb[1]); x.quadraticCurveTo(tb[0] - 0.05, tb[1] + 0.08, tb[0] - 0.03 + sw, tb[1] + 0.21); x.stroke();
  x.fillStyle = K.shade(col, -0.35); x.beginPath(); x.ellipse(tb[0] - 0.03 + sw, tb[1] + 0.22, 0.016, 0.035, 0.1, 0, K.TAU); x.fill();
  x.fillStyle = col; poly(x, catmull(BODY.map(Tf), true, 6)); x.fill();
  const bg = x.createLinearGradient(0, -1.05, 0, -0.35); bg.addColorStop(0, K.rgba('#fff4dc', 0.14)); bg.addColorStop(0.6, K.rgba('#000000', 0)); bg.addColorStop(1, K.rgba('#3a2010', 0.18));
  x.fillStyle = bg; poly(x, catmull(BODY.map(Tf), true, 6)); x.fill();
  // worn out: the ribs show under the dusty hide
  if (P.ribs) { x.strokeStyle = K.rgba('#5a3a20', 0.22 * P.ribs); x.lineWidth = 0.008; for (let k = 0; k < 4; k++) { const a1 = Tf([0.12 - k * 0.07, -0.78]), a2 = Tf([0.1 - k * 0.07, -0.5]); x.beginPath(); x.moveTo(a1[0], a1[1]); x.quadraticCurveTo(a1[0] + 0.03, (a1[1] + a2[1]) / 2, a2[0], a2[1]); x.stroke(); } }
  const B0 = Tf([0.37, -0.6]), n = P.neck || [0, 0], kn = P.kF ?? 0;
  const H0 = [B0[0] + 0.31 + n[0], B0[1] - 0.3 - 0.1 * kn + n[1]];
  const C1 = [B0[0] + 0.12 + n[0] * 0.3, B0[1] + 0.035 + n[1] * 0.2], C2 = [B0[0] + 0.25 + n[0] * 0.7, B0[1] - 0.06 + n[1] * 0.6];
  x.fillStyle = col; tube(x, [Tf([0.22, -0.68]), B0, C1, C2, H0], [0.15, 0.115, 0.08, 0.06, 0.05]);
  const ha = P.head || 0.12;
  x.save(); x.translate(H0[0], H0[1]); x.rotate(ha); x.scale(1.32, 1.32);
  x.fillStyle = col;
  poly(x, catmull([[-0.045, -0.02], [0.0, -0.046], [0.07, -0.04], [0.15, -0.022], [0.188, 0.0], [0.19, 0.022], [0.17, 0.038], [0.14, 0.05], [0.09, 0.046], [0.02, 0.05], [-0.04, 0.03]], true, 5)); x.fill();
  x.fillStyle = K.shade(col, -0.18);
  x.beginPath(); x.ellipse(-0.035, -0.036, 0.022, 0.012, -0.5 + (P.ear || 0), 0, K.TAU); x.fill();
  x.strokeStyle = K.rgba('#000000', 0.18); x.lineWidth = 0.006;
  x.beginPath(); x.moveTo(0.185, 0.024); x.quadraticCurveTo(0.16, 0.03, 0.13, 0.03); x.stroke();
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
  return { muzzle, neck: Tf([0.36, -0.7]), seat: Tf([-0.07, -1.0]), rump: Tf([-0.4, -0.72]), shoulder: Tf([0.2, -0.75]), head: H0,
    tilt: Math.atan2((-0.47 + 0.36 * P.kF) - (-0.47 + 0.39 * P.kR), 0.54) };
}
function camel(ctx, sx, sy, s, facing, P, Lt, alpha = 1, col = CAM_T) {
  if (s < 2 || alpha <= 0.004) return null;
  const cw = Math.ceil(s * 1.75), ch = Math.ceil(s * 1.25), ox = Math.ceil(s * 0.55), oy = Math.ceil(s * 1.13);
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
  if (Lt.amb && (Lt.ambA ?? 0) > 0) { x.globalAlpha = Lt.ambA; x.fillStyle = Lt.amb; x.fillRect(0, 0, cw, ch); x.globalAlpha = 1; }
  x.restore();
  if (Lt.rimA > 0.01) {
    const b = F.bx, rw = Math.max(1.5, s * 0.011);
    b.setTransform(1, 0, 0, 1, 0, 0); b.globalCompositeOperation = 'source-over'; b.globalAlpha = 1; b.clearRect(0, 0, F.b.width, F.b.height);
    b.drawImage(F.a, 0, 0); b.globalCompositeOperation = 'destination-out'; b.drawImage(F.a, -Math.sign(lx || 1) * rw, rw * 0.5);
    b.globalCompositeOperation = 'source-in'; b.fillStyle = Lt.rim; b.fillRect(0, 0, cw, ch);
    x.save(); x.globalCompositeOperation = 'source-atop'; x.globalAlpha = Math.min(1, Lt.rimA); x.drawImage(F.b, 0, 0); x.restore();
  }
  ctx.save(); ctx.globalAlpha = alpha;
  ctx.drawImage(K.glowSprite('#000000'), sx - s * 0.55, sy - s * 0.03, s * 1.3, s * 0.07);
  ctx.translate(sx, sy); ctx.scale(facing, 1); ctx.drawImage(F.a, 0, 0, cw, ch, -ox, -oy, cw, ch);
  ctx.restore();
  const S = (p) => [sx + facing * p[0] * s, sy + p[1] * s];
  return { muzzle: S(pts.muzzle), neck: S(pts.neck), seat: S(pts.seat), rump: S(pts.rump), shoulder: S(pts.shoulder), head: S(pts.head), tilt: pts.tilt, s, facing };
}

// ------------------------------------------------------------------ painting (setup)
function paintClouds() {
  const base = K.paintSky({ w: 2160, h: 900, seed: 53, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.2, y1: 0.85, cover: 0.32, col: '#c9cfdc', lit: '#ffffff', litBottom: 0.75, sx: 640, sy: 70, flat: false } });
  return [base, K.tint(base, '#ff9c70', 0.6, { lift: '#ff8a70', liftA: 0.14 })];
}
function paintFar() {
  const r1 = K.paintRidge({ w: 2600, h: 640, seed: 61, top: 280, amp: 150, cells: 3, oct: 5, stops: [[0, '#b8927c'], [0.5, '#a27a68'], [1, '#8c6a5a']], paint: 0.7, rim: { col: '#ffe8d0', a: 0.35, w: 2 },
    deco: (x, ry) => { for (let i = 0; i < 220; i++) { const u = K.rnd(i, 31) * 2600, y = ry(u) + 10 + K.rnd(i, 32) * 300; x.strokeStyle = K.rgba(K.rnd(i, 33) > 0.5 ? '#6a4a40' : '#d8b0a0', 0.25); x.lineWidth = 2; x.beginPath(); x.moveTo(u, y); x.lineTo(u + 20 + K.rnd(i, 34) * 40, y + 30 + K.rnd(i, 35) * 60); x.stroke(); } } });
  A.far1 = { variants: [r1.c], p: 0.04, x0: -1300, y0: -660, tile: true };
  const r2 = K.paintRidge({ w: 2800, h: 560, seed: 67, top: 250, amp: 70, cells: 5, oct: 4, stops: [[0, '#c4a07a'], [0.4, '#b08c68'], [1, '#9a7a5a']], paint: 0.5, rim: { col: '#ffe8c8', a: 0.25, w: 2 } });
  A.far2 = { variants: [r2.c], p: 0.09, x0: -1400, y0: -440, tile: true };
}
function palmShape(x, px, base, hh, lean, col, trunk, sway = 0) {
  x.strokeStyle = trunk; x.lineWidth = hh * 0.035; x.lineCap = 'round';
  x.beginPath(); x.moveTo(px, base); x.quadraticCurveTo(px + lean * 0.4, base - hh * 0.55, px + lean, base - hh); x.stroke();
  x.strokeStyle = K.rgba('#000000', 0.18); x.lineWidth = hh * 0.008;
  for (let k = 1; k < 14; k++) { const u = k / 14, yy = base - hh * u, xx = px + lean * (0.4 * 2 * u * (1 - u) + u * u); x.beginPath(); x.moveTo(xx - hh * 0.018, yy); x.lineTo(xx + hh * 0.018, yy - hh * 0.01); x.stroke(); }
  const tx = px + lean, ty = base - hh;
  x.fillStyle = col;
  for (let f = 0; f < 11; f++) {
    const a = -Math.PI / 2 + (f / 10 - 0.5) * 3.7 + sway * (0.6 + 0.4 * Math.sin(f * 1.7)), L = hh * (0.3 + 0.06 * (f % 3));
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.6 + L * 0.35;
    x.beginPath(); x.moveTo(tx, ty); x.quadraticCurveTo(tx + Math.cos(a) * L * 0.6, ty + Math.sin(a) * L * 0.6 - L * 0.16, ex, ey);
    x.quadraticCurveTo(tx + Math.cos(a) * L * 0.5, ty + Math.sin(a) * L * 0.5 + L * 0.04, tx, ty + 4); x.fill();
  }
  x.fillStyle = '#b86a2a'; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(tx + s * hh * 0.04, ty + hh * 0.05, hh * 0.025, hh * 0.04, 0, 0, K.TAU); x.fill(); }
}
const OW = 3000, OH = 720, OP = 0.3;
const OWIN = [];
function paintOasis() {
  const [c, x] = K.mk(OW, OH), base = 640;
  for (let i = 0; i < 70; i++) {
    const u = K.rnd(i, 41) * OW, hh = 160 + K.rnd(i, 42) * 120;
    for (const ox of [0, OW, -OW]) palmShape(x, u + ox, base - 120 - K.rnd(i, 43) * 80, hh, (K.rnd(i, 44) - 0.5) * 40, K.shade('#4e6a3a', (K.rnd(i, 45) - 0.5) * 0.25), '#6a5a44');
  }
  const houses = [];
  for (let i = 0; i < 90; i++) {
    const cl = Math.floor(K.rnd(i, 51) * 6), u = (cl + 0.5) * (OW / 6) + (K.rnd(i, 52) - 0.5) * 380;
    houses.push({ u, y: base - 60 - K.rnd(i, 53) * 120, w: 30 + K.rnd(i, 54) * 50, h: 22 + K.rnd(i, 55) * 30, col: ['#d6b48a', '#c8a47a', '#e0c49a', '#bf9a70'][i % 4], i });
  }
  houses.sort((p, q) => p.y - q.y);
  for (const hs of houses) for (const ox of [0, OW, -OW]) {
    const { u, y, w, h, col, i } = hs, X = u + ox;
    x.fillStyle = K.shade(col, -0.22); x.fillRect(X + w * 0.5, y - h, w * 0.22, h + 3);
    x.fillStyle = col; x.fillRect(X - w * 0.5, y - h, w, h + 3);
    x.fillStyle = K.shade(col, 0.12); x.fillRect(X - w * 0.5 - 1, y - h - 3, w + 2, 4);
    x.fillStyle = '#4a3424'; x.fillRect(X - 3, y - h * 0.5, 5, 7);
    if (ox === 0 && K.rnd(i, 56) < 0.5) OWIN.push([u, y - h * 0.5 + 3, K.rnd(i, 57)]);
  }
  for (let i = 0; i < 60; i++) {
    const u = K.rnd(i, 61) * OW, hh = 200 + K.rnd(i, 62) * 140;
    for (const ox of [0, OW, -OW]) palmShape(x, u + ox, base + 40, hh, (K.rnd(i, 63) - 0.5) * 50, K.shade('#55743e', (K.rnd(i, 64) - 0.5) * 0.25), '#76644a');
  }
  const g = x.createLinearGradient(0, 300, 0, OH); g.addColorStop(0, 'rgba(240,220,190,0)'); g.addColorStop(1, 'rgba(240,220,190,0.25)');
  x.globalCompositeOperation = 'source-atop'; x.fillStyle = g; x.fillRect(0, 0, OW, OH);
  A.oasis = { variants: [c], p: OP, x0: -1500, y0: 170 - OH, tile: true };
}
// the town (X -2420 .. 1580): the broken low wall at the desert edge, the lane's houses, the giver's house and yard walls
const RW = { X0: -2420, X1: 1580, top: 720 };
const GHOUSE = { x0: 900, x1: 1300, door: 1120 };
function houseBlock(x, x0, bw, bh, col, i, door) {
  x.fillStyle = col; x.fillRect(x0, -bh, bw, bh);
  for (let k = 0; k < (bw * bh) / 240; k++) K.dab(x, x0 + K.rnd(k + i * 991, 83) * bw, -K.rnd(k + i * 991, 84) * bh, 16 + K.rnd(k, 85) * 50, 3 + K.rnd(k, 86) * 6, (K.rnd(k, 87) - 0.5) * 0.3, K.shade(col, (K.rnd(k + i, 88) - 0.5) * 0.16), 0.3, k + i * 3000, 3);
  x.fillStyle = K.shade(col, 0.1); x.fillRect(x0 - 4, -bh - 12, bw + 8, 14);
  x.fillStyle = '#5a3e26'; for (let u = x0 + 14; u < x0 + bw - 8; u += 34) x.fillRect(u, -bh + 8, 10, 8);
  if (door != null) {
    const dx = door;
    x.fillStyle = '#3a2618'; x.beginPath(); x.roundRect(dx - 30, -156, 60, 156, [6, 6, 0, 0]); x.fill();
    x.fillStyle = '#7a5434'; x.fillRect(dx - 26, -150, 24, 150); x.fillRect(dx + 2, -150, 24, 150);
    x.fillStyle = '#5a3a22'; x.fillRect(dx - 40, -170, 80, 12);
  }
  if (bh > 250) { x.fillStyle = '#3a2618'; x.fillRect(x0 + bw * 0.66, -bh + 50, 34, 40); }
  x.fillStyle = 'rgba(20,12,6,0.18)'; x.fillRect(x0 + bw - 18, -bh, 18, bh);
}
function lowWall(x, x0, x1, hgt, col, seed, broken = 0) {
  x.fillStyle = col; x.beginPath(); x.moveTo(x0, 0);
  for (let u = x0; u <= x1; u += 20) { const k = (u - x0) / Math.max(1, x1 - x0), hb = hgt * (1 - broken * Math.max(0, k - 0.4) * 1.4) + (K.rnd(Math.floor(u), seed) - 0.5) * 10 * broken; x.lineTo(u, -Math.max(20, hb)); }
  x.lineTo(x1, 0); x.closePath(); x.fill();
  for (let k = 0; k < ((x1 - x0) * hgt) / 200; k++) K.dab(x, x0 + K.rnd(k, seed + 1) * (x1 - x0), -K.rnd(k, seed + 2) * hgt * 0.9, 14 + K.rnd(k, seed + 3) * 40, 3 + K.rnd(k, seed + 4) * 5, 0, K.shade(col, (K.rnd(k, seed + 5) - 0.5) * 0.18), 0.3, k + seed * 77, 3);
  x.fillStyle = K.rgba('#ffffff', 0.12); x.fillRect(x0, -hgt, x1 - x0, 5);
}
function paintRow() {
  const pad = 20, w = RW.X1 - RW.X0, top = RW.top;
  const [c, x] = K.mk((w + 2 * pad) * PS, (top + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, top * PS);
  const L = (X) => X - RW.X0;
  for (let i = 0; i < 19; i++) palmShape(x, 120 + i * 205 + K.rnd(i, 71) * 90, -150, 380 + K.rnd(i, 72) * 140, (K.rnd(i, 73) - 0.5) * 70, K.shade('#55783c', (K.rnd(i, 74) - 0.5) * 0.2), '#7a6448');
  // the desert edge: a low broken wall
  lowWall(x, L(-2420), L(-2230), 110, '#cfae86', 301, 0.9);
  let X = -2230, i = 0;
  while (X < 640) {
    let bw = 160 + K.rnd(i, 81) * 130; const bh = 200 + K.rnd(i, 82) * 130;
    if (X + bw > 640) bw = 640 - X;
    if (bw < 60) break;
    houseBlock(x, L(X), bw, bh, ['#d8b88c', '#cba47c', '#e0c49c', '#c49c72'][i % 4], i, bw > 120 ? L(X) + bw * (0.25 + 0.5 * K.rnd(i, 89)) : null);
    X += bw + 6; i++;
  }
  // the giver's yard: low walls either side of his house; a palm-frond awning over his door
  lowWall(x, L(640), L(GHOUSE.x0), 130, '#d2b08a', 311);
  houseBlock(x, L(GHOUSE.x0), GHOUSE.x1 - GHOUSE.x0, 250, '#d6b28a', 77, L(GHOUSE.door));
  lowWall(x, L(GHOUSE.x1), L(RW.X1), 120, '#ccaa82', 321, 0.6);
  const ax0 = L(GHOUSE.door - 120), ax1 = L(GHOUSE.door + 120);
  x.fillStyle = '#6a4a2c'; x.fillRect(ax0, -196, ax1 - ax0, 8); x.fillRect(ax0 + 6, -196, 7, 196); x.fillRect(ax1 - 13, -196, 7, 196);
  for (let k = 0; k < 120; k++) { const u = ax0 + K.rnd(k, 331) * (ax1 - ax0), v = -214 + K.rnd(k, 332) * 26, Lf = 30 + K.rnd(k, 333) * 40, a = (K.rnd(k, 334) - 0.5) * 0.4; x.strokeStyle = K.shade('#b89a5e', (K.rnd(k, 335) - 0.5) * 0.3); x.lineWidth = 2.4; x.beginPath(); x.moveTo(u, v); x.lineTo(u + Math.cos(a) * Lf, v + Math.sin(a) * Lf * 0.3 + 8); x.stroke(); }
  // a water jar by his door
  x.fillStyle = '#a8643a'; x.beginPath(); x.ellipse(L(GHOUSE.door + 70), -34, 22, 34, 0, 0, K.TAU); x.fill(); x.fillRect(L(GHOUSE.door + 70) - 9, -76, 18, 12);
  return { c, X0: RW.X0 - pad, Y0: FB - top, w: w + 2 * pad, h: top + 6 };
}
// the dunes beyond the town on both sides (lit faces / shaded faces, wind ripples)
function paintDunes(w, seed, rise) {
  const hh = 420, [c, x] = K.mk(w, hh);
  const prof = (u) => { const k = rise(u / w); return hh - 30 - k * (120 + 230 * K.fbm1((u / w) * 5, seed, 4)); };
  for (let u = 0; u < w; u += 2) {
    const y = prof(u), sl = prof(u + 6) - prof(u - 6);
    const col = K.mix('#f0cf98', '#c69a68', K.clamp(0.5 + sl * 0.09));
    const g = x.createLinearGradient(0, y, 0, hh); g.addColorStop(0, col); g.addColorStop(1, K.shade(col, -0.12));
    x.fillStyle = g; x.fillRect(u, y, 2.6, hh - y);
  }
  x.globalCompositeOperation = 'source-atop';
  for (let i = 0; i < w / 6; i++) { const u = K.rnd(i, seed + 3) * w, y = prof(u) + 14 + K.rnd(i, seed + 4) * 200; x.strokeStyle = K.rgba(K.rnd(i, seed + 5) > 0.5 ? '#fff0cc' : '#a87c50', 0.22); x.lineWidth = 1.6; x.beginPath(); x.moveTo(u, y); x.quadraticCurveTo(u + 30, y - 4, u + 70, y + 2); x.stroke(); }
  return c;
}
const DUNE_L = { X0: -5900, w: 3560 }, DUNE_R = { X0: 1500, w: 3800 };
const GW = 2400;
function paintEarth() {
  const Hc = 560, [c, x] = K.mk(GW, Hc);
  const g = x.createLinearGradient(0, 0, 0, Hc); g.addColorStop(0, '#d8bc8e'); g.addColorStop(1, '#b4966a');
  x.fillStyle = g; x.fillRect(0, 0, GW, Hc);
  for (let i = 0; i < 1000; i++) {
    const cx = K.rnd(i, 91) * GW, cy = Math.pow(K.rnd(i, 92), 0.9) * Hc, L = (20 + K.rnd(i, 93) * 70) * (0.6 + cy / 400);
    for (const ox of [-GW, 0, GW]) K.dab(x, cx + ox, cy, L, 3 + cy / 140, 0, K.shade('#cbaf80', (K.rnd(i, 94) - 0.5) * 0.24), 0.25, i + 6100, 3);
  }
  const py = GY - FB + 4;
  x.fillStyle = 'rgba(240,220,180,0.2)'; x.fillRect(0, py - 30, GW, 60);
  for (let i = 0; i < 300; i++) { const cx = K.rnd(i, 95) * GW, cy = K.rnd(i, 96) * Hc, r = (1.5 + K.rnd(i, 97) * 3) * (0.6 + cy / 300); x.fillStyle = K.rgba('#5a4026', 0.2); x.beginPath(); x.ellipse(cx, cy, r * 1.3, r * 0.6, 0, 0, K.TAU); x.fill(); x.fillStyle = K.shade('#ccb088', (K.rnd(i, 98) - 0.5) * 0.3); x.beginPath(); x.ellipse(cx, cy - r * 0.2, r * 1.1, r * 0.55, 0, 0, K.TAU); x.fill(); }
  for (let i = 0; i < 60; i++) { const cx = K.rnd(i, 99) * GW, cy = 6 + K.rnd(i, 100) * 30, n = 4; x.strokeStyle = K.shade('#9a8a4a', (K.rnd(i, 101) - 0.5) * 0.3); x.lineWidth = 2; for (let k = 0; k < n; k++) { const a = (k / (n - 1) - 0.5) * 1.2; for (const ox of [-GW, 0, GW]) { x.beginPath(); x.moveTo(cx + ox, cy); x.lineTo(cx + ox + Math.sin(a) * 14, cy - 14 * Math.cos(a)); x.stroke(); } } }
  return c;
}
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H);
  [F.a, F.ax] = K.mk(900, 700); [F.b, F.bx] = K.mk(900, 700);
  A.clouds = paintClouds();
  paintFar(); paintOasis();
  A.row = paintRow(); A.earth = paintEarth();
  A.duneL = paintDunes(DUNE_L.w, 401, (k) => K.clamp((1 - k) * 4 - 0.12));
  A.duneR = paintDunes(DUNE_R.w, 431, (k) => K.clamp(k * 4 - 0.12));
}

// ------------------------------------------------------------------ sky, layers, finish
function sky(ctx, cam, t, P, o = {}) {
  const hz = cam.hy - 40 * cam.z, g = ctx.createLinearGradient(0, hz - 1500, 0, hz + 30);
  g.addColorStop(0, P.top); g.addColorStop(0.45, P.mid); g.addColorStop(0.82, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  if (P.star > 0.02) K.stars(ctx, t, { n: 180, y0: 0, y1: Math.max(10, hz - 500), a: P.star, seed: 23 });
  const sx = P.sunX * W - cam.x * 0.02, sy = hz - P.sunH - 300;
  if (P.sunA > 0.01 && !o.noSun) { K.glow(ctx, sx, sy, 560, P.glowC, 0.3 * P.sunA); K.sun(ctx, sx, sy, 30, P.sunA, { col: '#fff3d6', halo: P.glowC }); }
  const y = hz - 1550, drift = -(t * 9 + cam.x * 0.03);
  for (const [i, a] of [[0, 1 - P.cw], [1, P.cw]]) {
    if (a * P.cloudA < 0.01) continue;
    ctx.save(); ctx.globalAlpha = Math.min(1, a) * P.cloudA;
    const c = A.clouds[i], cw = c.width;
    for (let x = ((drift % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(c, x, y, cw, c.height);
    ctx.restore();
  }
}
function grade(ctx, P) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.gradeA; ctx.fillStyle = P.grade; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function birds(ctx, t, t0, dur, n, y0, dir = -1, sc = 1) {
  if (t < t0 || t > t0 + dur) return;
  for (let i = 0; i < n; i++) {
    const u = (t - t0 - i * 0.14) / dur; if (u < 0) continue;
    const x = dir < 0 ? K.lerp(W + 140, -160, u) - i * 34 * sc : K.lerp(-140, W + 160, u) + i * 34 * sc, y = y0 - 200 * u - 40 * Math.sin(u * 5 + i) + (i % 3) * 30 * sc;
    const f = Math.sin(t * 9 + i * 1.7), w = (13 + (i % 2) * 4) * sc;
    ctx.save(); ctx.strokeStyle = 'rgba(50,46,58,0.75)'; ctx.lineWidth = 2.6 * sc; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - w, y - f * 7 * sc); ctx.quadraticCurveTo(x - w * 0.4, y - 4 - f * 4 * sc, x, y); ctx.quadraticCurveTo(x + w * 0.4, y - 4 - f * 4 * sc, x + w, y - f * 7 * sc); ctx.stroke(); ctx.restore();
  }
}
function mist(ctx, cam, t, P) {
  if (P.mist < 0.02) return;
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  const zp = 1 + (cam.z - 1) * OP;
  for (let i = 0; i < 5; i++) {
    const y = cam.hy + (60 + i * 40) * zp, x = ((t * (6 + i * 2) + i * 400 - cam.x * (0.3 + i * 0.05)) % 2400 + 2400) % 2400 - 700;
    ctx.globalAlpha = P.mist * (0.3 - i * 0.04);
    ctx.drawImage(K.glowSprite('#f6e6da'), x, y - 60, 1800, 130);
    ctx.drawImage(K.glowSprite('#f6e6da'), x - 2100, y - 50, 1800, 120);
  }
  ctx.restore();
}
// wind-blown sand: thin bright streaks running low over the ground
function sand(ctx, cam, t, a) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.lineCap = 'round';
  for (let i = 0; i < 40; i++) {
    const sp = 260 + K.rnd(i, 501) * 260, Y = FB - 10 + K.rnd(i, 502) * 220, span = 2600;
    const X = cam.x - 1300 + (((K.rnd(i, 503) * span + t * sp) % span) + span) % span;
    const [x, y, z] = K.proj(cam, X, Y, 1), L = (60 + K.rnd(i, 504) * 120) * z, wob = Math.sin(t * 3 + i) * 4 * z;
    ctx.globalAlpha = a * (0.25 + 0.35 * K.rnd(i, 505)); ctx.strokeStyle = '#fff2d6'; ctx.lineWidth = Math.max(1, 2 * z);
    ctx.beginPath(); ctx.moveTo(x - L, y + wob); ctx.quadraticCurveTo(x - L / 2, y - 3 * z, x, y); ctx.stroke();
  }
  ctx.restore();
}
function finish(ctx, cam, t, P, o = {}) {
  grade(ctx, P);
  const hz = cam.hy - 40 * cam.z;
  if (P.glowA > 0 && !o.noSun) K.glow(ctx, P.sunX * W, hz - P.sunH - 300, 1300, P.glowC, P.glowA, 'lighter', 0.55);
  if (o.rays > 0.01 && P.sunA > 0.05 && !o.noSun) K.rays(ctx, P.sunX * W - cam.x * 0.02, hz - P.sunH - 300, 1900, '#ffe0a8', 0.14 * o.rays * P.sunA, t, { n: 9, spread: 0.9, dir: Math.PI * (P.sunX > 0.5 ? 0.72 : 0.28), width: 0.06, seed: 7 });
  sand(ctx, cam, t, o.sand || 0);
  if (P.dust > 0.02) K.motes(ctx, t, { n: 26, y0: 500, y1: 1700, col: '#ffe8bf', a: P.dust, r: [1.2, 3], rise: 8, seed: 97 });
}

// ------------------------------------------------------------------ props
const WELL = { X: -1150, Y: FB + 22 };
function well(ctx, cam, t, pull) {
  const [x, y, z] = K.proj(cam, WELL.X, WELL.Y, 1);
  if (x < -200 * z || x > W + 200 * z) return;
  const r = 64 * z, h = 64 * z;
  ctx.save(); ctx.globalAlpha = 0.4; ctx.drawImage(K.glowSprite('#000000'), x - r * 1.3, y - 10 * z, r * 2.6, 24 * z); ctx.restore();
  ctx.fillStyle = '#6a4a30'; for (const s of [-1, 1]) ctx.fillRect(x + s * r * 0.85 - 6 * z, y - h - 180 * z, 12 * z, 180 * z);
  ctx.fillStyle = '#7a5838'; ctx.fillRect(x - r - 10 * z, y - h - 186 * z, 2 * r + 20 * z, 12 * z);
  const wr = 15 * z, wy = y - h - 168 * z;
  ctx.fillStyle = '#4a3624'; ctx.beginPath(); ctx.arc(x, wy, wr, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = '#8a6a4a'; ctx.lineWidth = Math.max(1, 2 * z); const ang = -pull * 0.08;
  for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(x + Math.cos(ang + k * 2.1) * wr, wy + Math.sin(ang + k * 2.1) * wr); ctx.lineTo(x - Math.cos(ang + k * 2.1) * wr, wy - Math.sin(ang + k * 2.1) * wr); ctx.stroke(); }
  const by = y - h + 8 * z - pull * z;
  ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = Math.max(1, 2 * z); ctx.beginPath(); ctx.moveTo(x + wr * 0.6, wy); ctx.lineTo(x + wr * 0.6, by); ctx.stroke();
  if (by < y - h + 2 * z) { ctx.fillStyle = '#6a4a2e'; ctx.beginPath(); ctx.moveTo(x + wr * 0.6 - 13 * z, by); ctx.lineTo(x + wr * 0.6 + 13 * z, by); ctx.lineTo(x + wr * 0.6 + 10 * z, by + 20 * z); ctx.lineTo(x + wr * 0.6 - 10 * z, by + 20 * z); ctx.closePath(); ctx.fill(); }
  const g = ctx.createLinearGradient(x - r, 0, x + r, 0); g.addColorStop(0, '#b49a78'); g.addColorStop(0.4, '#dcc4a0'); g.addColorStop(1, '#9a8060');
  ctx.fillStyle = g; ctx.fillRect(x - r, y - h, 2 * r, h);
  ctx.strokeStyle = K.rgba('#5a4026', 0.3); ctx.lineWidth = Math.max(1, 1.4 * z); for (let k = 1; k < 3; k++) { ctx.beginPath(); ctx.moveTo(x - r, y - h * k / 3); ctx.lineTo(x + r, y - h * k / 3); ctx.stroke(); }
  ctx.fillStyle = '#e8d4b0'; ctx.beginPath(); ctx.ellipse(x, y - h, r, r * 0.2, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#2a1e16'; ctx.beginPath(); ctx.ellipse(x, y - h, r * 0.78, r * 0.13, 0, 0, K.TAU); ctx.fill();
}
const PULL_P = 1.8, pullAt = (t) => 55 + 55 * Math.sin(t * K.TAU / (PULL_P * 4));
// the giver's hitching post (a palm trunk with a peg) and a stone water trough
const POST = { X: 1050, Y: GY - 46 };
function post(ctx, cam) {
  const [x, y, z] = K.proj(cam, POST.X, POST.Y, 1);
  if (x < -100 || x > W + 100) return null;
  ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), x - 30 * z, y - 8 * z, 60 * z, 16 * z); ctx.restore();
  const g = ctx.createLinearGradient(x - 11 * z, 0, x + 11 * z, 0); g.addColorStop(0, '#8a6e50'); g.addColorStop(0.5, '#6e5640'); g.addColorStop(1, '#4a3a2a');
  ctx.fillStyle = g; ctx.fillRect(x - 11 * z, y - 230 * z, 22 * z, 230 * z);
  ctx.strokeStyle = 'rgba(30,20,10,0.3)'; ctx.lineWidth = Math.max(1, 1.5 * z);
  for (let k = 1; k < 10; k++) { const yy = y - 230 * z * k / 10; ctx.beginPath(); ctx.moveTo(x - 11 * z, yy); ctx.lineTo(x + 11 * z, yy - 4 * z); ctx.stroke(); }
  ctx.fillStyle = '#5a4430'; ctx.fillRect(x - 24 * z, y - 150 * z, 48 * z, 9 * z);
  return [x, y - 146 * z];
}
const TROUGH = { X: 1560, Y: GY - 10 };
function trough(ctx, cam, t) {
  const [x, y, z] = K.proj(cam, TROUGH.X, TROUGH.Y, 1);
  if (x < -200 * z || x > W + 200 * z) return;
  ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), x - 120 * z, y - 10 * z, 240 * z, 24 * z); ctx.restore();
  ctx.fillStyle = '#b8a07e'; ctx.fillRect(x - 100 * z, y - 48 * z, 200 * z, 48 * z);
  ctx.fillStyle = '#d6c4a2'; ctx.fillRect(x - 104 * z, y - 54 * z, 208 * z, 10 * z);
  ctx.fillStyle = '#4e7c8a'; ctx.fillRect(x - 92 * z, y - 50 * z, 184 * z, 5 * z);
  ctx.fillStyle = K.rgba('#ffffff', 0.35 + 0.15 * Math.sin(t * 2)); ctx.fillRect(x - 60 * z + 20 * z * Math.sin(t * 0.8), y - 50 * z, 30 * z, 2 * z);
}
// the edge palms of the oasis (drawn per frame: they sway)
const EDGE_PALMS = [[-2620, FB + 4, 520, -20], [-2530, FB + 14, 430, 30], [-2380, FB + 2, 600, -40], [-2300, FB + 30, 380, 26], [1620, FB + 6, 560, 30], [1760, FB + 20, 440, -24], [1900, FB + 4, 500, 18]];
function edgePalm(ctx, cam, t, p, i) {
  const [x, y, z] = K.proj(cam, p[0], p[1], 1);
  if (x < -500 * z || x > W + 500 * z) return;
  const sway = 0.05 * Math.sin(t * 0.9 + i * 1.3) + 0.03 * Math.sin(t * 2.1 + i);
  palmShape(ctx, x, y, p[2] * z, p[3] * z + sway * 40 * z, K.shade('#4f7a3a', (i % 3 - 1) * 0.08), '#7a6448', sway);
}
// desert stones and tufts near the camera (parallax in the tracking shots)
const STONES = [];
for (let i = 0; i < 26; i++) STONES.push([-4200 + i * 260 + ((i * 97) % 110), GY + 120 + ((i * 53) % 90), 14 + ((i * 31) % 22), i % 3]);
function stone(ctx, cam, s) {
  const [x, y, z] = K.proj(cam, s[0], s[1], 1);
  if (x < -100 || x > W + 100) return;
  const r = s[2] * z;
  if (s[3] === 0) {
    ctx.strokeStyle = '#8e8a4c'; ctx.lineWidth = Math.max(1, 2.4 * z); ctx.lineCap = 'round';
    for (let k = 0; k < 6; k++) { const a = (k / 5 - 0.5) * 1.4; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.sin(a) * r * 1.6, y - Math.cos(a) * r * 1.6); ctx.stroke(); }
  } else {
    ctx.fillStyle = K.rgba('#000000', 0.2); ctx.beginPath(); ctx.ellipse(x + r * 0.2, y + r * 0.1, r * 1.3, r * 0.35, 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = s[3] === 1 ? '#a8876a' : '#94785e'; ctx.beginPath(); ctx.ellipse(x, y - r * 0.4, r * 1.1, r * 0.6, 0, Math.PI, 0); ctx.fill();
    ctx.fillStyle = K.rgba('#ffffff', 0.15); ctx.beginPath(); ctx.ellipse(x - r * 0.3, y - r * 0.7, r * 0.4, r * 0.14, 0, 0, K.TAU); ctx.fill();
  }
}
// doves on the lane; they fly up when the two men come near
function doves(ctx, cam, t, list, X0, n, Yb, t0) {
  for (let i = 0; i < n; i++) {
    const Xi = X0 + i * 70 + 30 * K.rnd(i, 7), Y = Yb + 60 * K.rnd(i, 8), go = t0 + i * 0.12;
    list.push({ Y, f: () => {
      let X = Xi + 20 * Math.sin(t * 0.23 + i), lift = 0;
      if (t > go) { const u = t - go; X += 240 * u; lift = 160 * u + 90 * u * u; }
      const [x, y0, z] = K.proj(cam, X, Y, 1), y = y0 - lift * z, s = 24 * z, f = t > go ? 1 : (Math.sin(t * 0.23 + i) > 0 ? 1 : -1);
      if (x < -60 || x > W + 60 || y < -60) return;
      ctx.save(); ctx.translate(x, y); ctx.scale(f, 1);
      if (t <= go) { ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), -s * 0.7, -s * 0.12, s * 1.4, s * 0.24); ctx.globalAlpha = 1; }
      ctx.fillStyle = '#8c8a94'; ctx.beginPath(); ctx.ellipse(0, -s * 0.45, s * 0.55, s * 0.32, -0.15, 0, K.TAU); ctx.fill();
      ctx.fillStyle = '#6a6874'; ctx.beginPath(); ctx.moveTo(-s * 0.45, -s * 0.5); ctx.lineTo(-s * 0.95, -s * 0.42); ctx.lineTo(-s * 0.5, -s * 0.32); ctx.closePath(); ctx.fill();
      const peck = t > go ? 0 : Math.max(0, Math.sin(t * 3.1 + i * 1.3)) ** 4;
      ctx.fillStyle = '#7a7884'; ctx.beginPath(); ctx.arc(s * 0.48, -s * 0.72 + peck * s * 0.42, s * 0.17, 0, K.TAU); ctx.fill();
      if (t > go) { const fl = Math.sin(t * 22 + i); ctx.fillStyle = '#a4a2ae'; ctx.beginPath(); ctx.moveTo(-s * 0.1, -s * 0.55); ctx.lineTo(-s * 0.3, -s * (0.55 + 0.6 * fl)); ctx.lineTo(s * 0.25, -s * 0.55); ctx.closePath(); ctx.fill(); }
      else { ctx.fillStyle = '#a4a2ae'; ctx.beginPath(); ctx.ellipse(-s * 0.05, -s * 0.52, s * 0.34, s * 0.16, -0.2, 0, K.TAU); ctx.fill(); }
      ctx.restore();
    } });
  }
}
// saddle gear on a camel (C = screen points from camel()): a striped blanket, two saddlebags, a limp water skin
function gear(ctx, C, kind, t) {
  if (!C) return;
  const s = C.s, f = C.facing, [x, y] = C.seat, r = f * C.tilt * 0.9;
  ctx.save(); ctx.translate(x, y + s * 0.035); ctx.rotate(r); ctx.scale(f, 1);
  const bc = kind === 'T' ? '#7a4a34' : '#9a2e2a';
  ctx.fillStyle = bc; ctx.beginPath(); ctx.ellipse(0, s * 0.01, s * 0.17, s * 0.05, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = kind === 'T' ? '#c8a870' : '#e8c87a'; ctx.fillRect(-s * 0.2, s * 0.02, s * 0.4, s * 0.016);
  if (kind === 'T') {
    ctx.fillStyle = '#5e4a32'; ctx.beginPath(); ctx.roundRect(-s * 0.2, s * 0.03, s * 0.12, s * 0.15, s * 0.02); ctx.fill();
    ctx.fillStyle = '#7a6040'; ctx.beginPath(); ctx.roundRect(s * 0.05, s * 0.03, s * 0.12, s * 0.15, s * 0.02); ctx.fill();
    ctx.strokeStyle = '#c8a870'; ctx.lineWidth = Math.max(1, s * 0.006); for (const bx of [-0.14, 0.11]) { ctx.beginPath(); ctx.moveTo(bx * s - s * 0.05, s * 0.09); ctx.lineTo(bx * s + s * 0.05, s * 0.09); ctx.stroke(); }
    // the empty water skin, hanging limp
    ctx.fillStyle = '#4a3624'; ctx.beginPath(); ctx.moveTo(-s * 0.03, s * 0.05); ctx.quadraticCurveTo(-s * 0.06, s * 0.17 + Math.sin(t * 2) * s * 0.004, -s * 0.01, s * 0.2); ctx.quadraticCurveTo(s * 0.03, s * 0.16, s * 0.0, s * 0.05); ctx.closePath(); ctx.fill();
  } else {
    ctx.fillStyle = '#e8c87a'; for (let k = 0; k < 9; k++) ctx.fillRect(-s * 0.19 + k * s * 0.045, s * 0.06, s * 0.012, s * 0.03);
  }
  ctx.restore();
}

// ------------------------------------------------------------------ the camels
// the traveller's camel: worn out (head low, slow), it staggers, goes down on its knees, its neck sinks to the sand
const XC = -3000, YC = GY - 30, VC = 150, T_STOP = 14.2;
function ctX(t) { if (t < 13.7) return XC - VC * (T_STOP - 0.25 - t); if (t < T_STOP + 0.3) return XC - VC * 0.25 * (1 - K.prog(t, 13.7, T_STOP + 0.3)) ** 2; return XC; }
function ctState(t) {
  const X = ctX(t), amp = t < 13.7 ? 1 : 1 - K.prog(t, 13.7, T_STOP + 0.2);
  const kF = Math.max(io(t, 14.25, 14.95), 0.22 * pulse(t, 12.9, 13.1, 13.2, 13.5)), kR = io(t, 14.8, 15.5);
  const sink = io(t, 15.0, 16.0), lift = 0.55 * pulse(t, 16.45, 16.85, 16.95, 17.6);
  const ph = X / (CSTEP * CH);
  const wf = walkFeet(ph), st = standFeet(), lf = (p, q, w) => [K.lerp(p[0], q[0], w), K.lerp(p[1], q[1], w)];
  const feet = {};
  for (const k of ['fn', 'ff', 'hn', 'hf']) { const base = lf(st[k], wf[k], amp); feet[k] = lf(base, KNEEL_FOOT[k], k[0] === 'f' ? kF : kR); }
  const nod = Math.sin(ph * K.TAU * 2), heave = Math.sin(t * 2.6);
  const s1 = sink * (1 - lift);
  const P = { kF, kR, feet, ribs: 1, bob: amp * 0.016 * nod + (1 - amp) * 0.005 * heave, tail: 0.01 * Math.sin(t * 0.8),
    neck: [K.lerp(0.06 + 0.02 * nod * amp, 0.16, s1), K.lerp(0.15 + 0.035 * nod * amp, 0.55, s1) + 0.01 * heave * sink], head: K.lerp(0.3, 0.55, s1), ear: 0.4 * sink };
  return { X, Y: YC, P };
}
// the giver's camel: standing at the post, then led over
const XV0 = 1420, XV1 = 1360, YV = GY - 40;
function cvX(t) { if (t < 44.8) return XV0; if (t < 46.3) return K.lerp(XV0, XV1, K.prog(t, 44.8, 46.3)); return XV1; }
function cvState(t) {
  const X = cvX(t), moving = t > 44.8 && t < 46.3 ? Math.min(1, (t - 44.8) / 0.3, (46.3 - t) / 0.3) : 0;
  const ph = X / (CSTEP * CH), wf = walkFeet(ph), st = standFeet(), lf = (p, q, w) => [K.lerp(p[0], q[0], w), K.lerp(p[1], q[1], w)];
  const feet = {}; for (const k of ['fn', 'ff', 'hn', 'hf']) feet[k] = lf(st[k], wf[k], moving);
  const chew = Math.sin(t * 2.3) * 0.008, nod = Math.sin(t * 0.7), look = Math.max(0, Math.sin(t * 0.31 + 1)) ** 6;
  return { X, Y: YV, P: { kF: 0, kR: 0, feet, bob: moving * 0.01 * Math.sin(ph * K.TAU * 2), tail: 0.02 * Math.sin(t * 1.1),
    neck: [0.012 * nod - 0.04 * look, 0.01 * nod + chew * (1 - moving)], head: 0.1 + 0.05 * nod - 0.08 * look } };
}
// the ride out (S8, S9): the traveller on the giver's camel, walking out to the right
const XR0 = 1120, VR = 112;
function crState(t) {
  const X = XR0 + VR * Math.max(0, t - 47.6), ph = X / (CSTEP * CH), wf = walkFeet(ph);
  const nod = Math.sin(ph * K.TAU * 2);
  return { X, Y: GY - 20, P: { kF: 0, kR: 0, feet: wf, bob: 0.012 * nod, tail: 0.02 * Math.sin(t * 1.1), neck: [0.01 * nod, 0.012 * nod], head: 0.1 + 0.03 * nod } };
}
function riderPose(t, tilt, o = {}) {
  const sway = Math.sin(t * 2.6) * 0.012;
  const hn = o.hn || [0.22, -0.36], hf = o.hf || [0.16, -0.3];
  return K.sitPose({ lean: (o.lean ?? 0.04) - tilt * 0.35 + sway, hands: [hf, hn], headTilt: (o.head ?? -0.02) + tilt * 0.2 + breathe(t) });
}
function rider(ctx, C, z, look, pose, P) {
  const s = MH * z, rotA = C.facing * C.tilt * 0.8, sx = C.seat[0], sy = C.seat[1] + s * 0.02;
  ctx.save(); ctx.translate(sx, sy); ctx.rotate(rotA);
  K.figure(ctx, 0, 0, s, C.facing, pose, look, light(P), { shadow: false });
  ctx.restore();
  const hl = pose._hands[1], hx = C.facing * hl[0] * s, hy = hl[1] * s;
  HEAD.T = [sx, sy - 0.75 * s];
  return [sx + hx * Math.cos(rotA) - hy * Math.sin(rotA), sy + hx * Math.sin(rotA) + hy * Math.cos(rotA)];
}
// item: the traveller's camel (+ the rider until he is down, + the halter rope)
function ctItem(cam, P, t, o = {}) {
  const S = ctState(t);
  return { Y: S.Y, f: () => {
    const ctx = cam.ctx, [x, y, z] = K.proj(cam, S.X, S.Y, 1), s = CH * z;
    if (x < -1.2 * s || x > W + 1.2 * s) return;
    castShadow(ctx, x, y, s, P, 1, 0.5);
    const C = camel(ctx, x, y, s, 1, S.P, light(P), 1, CAM_T);
    if (!C) return;
    A.ctC = C;
    gear(ctx, C, 'T', t);
    if (o.rider) {
      const pat = pulse(t, 12.0, 12.25, 12.75, 13.0);
      const hn = mixP([0.22, -0.36], [0.33, -0.36 + 0.02 * Math.sin(t * 16)], pat);
      const pose = riderPose(t, C.tilt, { hn, lean: 0.12 + 0.1 * io(t, 14.3, 15.0), head: 0.08 + 0.1 * io(t, 14.4, 15.2) });
      const h = rider(ctx, C, z, LK_T_RIDE, pose, P);
      rope(ctx, C.muzzle, h, 30 * z, z);
    } else if (!o.held) rope(ctx, C.muzzle, [C.muzzle[0] + 70 * z, y + 4 * z], 0, z);
    // dust where it went down
    for (const [ta, dx] of [[14.9, 0.3], [15.45, -0.25]]) { const u = (t - ta) / 1.4; if (u > 0 && u < 1) for (let k = 0; k < 4; k++) K.puff(ctx, x + (dx + (k - 1.5) * 0.12) * s + u * 40 * z * (k - 1.5), y - (10 + 50 * u) * z, (30 + 60 * u) * z, '#ead2a8', 0.4 * (1 - u), k + 3); }
    if (o.rider && t < 14.3) for (let k = 0; k < 3; k++) { const ta = Math.floor(t / 0.55) * 0.55 - k * 0.55, u = (t - ta) / 1.0; if (u > 0 && u < 1) K.puff(ctx, x + (0.2 - 0.5 * ((k + Math.floor(t / 0.55)) % 2)) * s - (t - ta) * VC * z, y - 8 * z - 20 * u * z, (14 + 26 * u) * z, '#ead2a8', 0.3 * (1 - u), k); }
  } };
}
function cvItem(cam, P, t) {
  const S = cvState(t);
  return { Y: S.Y, f: () => {
    const ctx = cam.ctx, [x, y, z] = K.proj(cam, S.X, S.Y, 1), s = CH * z * 0.98;
    if (x < -1.3 * s || x > W + 1.3 * s) { A.cvC = null; return; }
    castShadow(ctx, x, y, s, P, 1, 0.5);
    A.cvC = camel(ctx, x, y, s, -1, S.P, light(P), 1, CAM_V);
    gear(ctx, A.cvC, 'V', t);
  } };
}
function crItem(cam, P, t) {
  const S = crState(t);
  return { Y: S.Y, f: () => {
    const ctx = cam.ctx, [x, y, z] = K.proj(cam, S.X, S.Y, 1), s = CH * z * 0.98;
    if (x < -1.3 * s || x > W + 1.3 * s) return;
    castShadow(ctx, x, y, s, P, 1, 0.5);
    const C = camel(ctx, x, y, s, 1, S.P, light(P), 1, CAM_V);
    if (!C) return;
    gear(ctx, C, 'V', t);
    const h = rider(ctx, C, z, LK_T_RIDE, riderPose(t, C.tilt, { lean: 0.02 }), P);
    rope(ctx, C.muzzle, h, 26 * z, z);
    for (let k = 0; k < 3; k++) { const ta = Math.floor(t / 0.5) * 0.5 - k * 0.5, u = (t - ta) / 1.0; if (u > 0 && u < 1) K.puff(ctx, x - (0.2 - 0.5 * ((k + Math.floor(t / 0.5)) % 2)) * s - (t - ta) * VR * z, y - 8 * z - 20 * u * z, (14 + 26 * u) * z, '#ead2a8', 0.28 * (1 - u), k); }
  } };
}

// ------------------------------------------------------------------ the people
const TX = -2470, TY = GY + 12;
function traveller(t) {
  const a = { who: 'T', X: TX, Y: TY, facing: -1, look: LK.T, sc: 1 };
  let hn = REST[1], hf = REST[0], lean = 0, head = breathe(t);
  if (t < 18.0) {
    // dismounted at its head: he lifts the halter gently, it does not rise; he lets go and strokes its neck
    const pull = pulse(t, 16.3, 16.6, 17.0, 17.25), stroke = io(t, 17.25, 17.6);
    hn = mixP([0.27, -0.45], [0.2, -0.56], pull);
    hn = mixP(hn, [0.34, -0.27 + 0.025 * Math.sin((t - 17.6) * 7)], stroke);
    lean = 0.08 - 0.07 * pull + 0.28 * stroke; head = 0.1 + 0.08 * stroke + breathe(t);
    a.held = stroke < 0.5;
  } else if (t < 27.2) {
    // «إني أبدع بي فاحملني»: his open hand towards his camel, then his hand on his chest; his head goes down
    const open = pulse(t, 18.5, 18.9, 20.2, 20.55), chest = pulse(t, 20.55, 20.9, 22.4, 22.8), down = io(t, 21.4, 22.2);
    hn = mixP(REST[1], [0.31, -0.5 + 0.012 * Math.sin((t - 18.9) * 3)], open);
    hn = mixP(hn, CHEST, chest);
    lean = 0.04 * open + 0.03 * down; head = -0.03 * open + 0.06 * chest + 0.12 * down + breathe(t);
  } else if (t < 34.4) {
    // he bends to his camel again; he straightens and turns to the guide who comes; the hand on his shoulder; he looks
    // where the guide points and nods
    const bend = io(t, 27.2, 27.6) * (1 - io(t, 29.8, 30.3));
    hn = mixP(REST[1], [0.33, -0.28 + 0.02 * Math.sin((t - 27.6) * 6)], bend);
    a.facing = turn(t, 30.2, -1, 1, 0.35);
    const chest = pulse(t, 32.3, 32.6, 33.0, 33.3), nod = 0.1 * pulse(t, 33.75, 33.9, 34.0, 34.2);
    hn = mixP(hn, CHEST, chest);
    lean = 0.26 * bend + 0.03 * chest; head = 0.12 * bend + 0.05 * chest + nod - 0.04 * io(t, 33.1, 33.4) + breathe(t);
  } else if (t < 39.4) {
    a.facing = 1; a.X = -1500 + 150 * (t - 34.4); walk(a, 150 * (t - 34.4), 0.05);
    a.pose.headTilt -= 0.04 * pulse(t, 36.3, 36.5, 36.9, 37.1);
    return a;
  } else if (t < 47.6) {
    a.facing = 1;
    if (t < 40.8) { a.X = 200 + 200 * (t - 39.4); a.Y = GY + 16; walk(a, 200 * (t - 39.4), 0.05); return a; }
    a.Y = GY + 16;
    if (t < 44.6) a.X = 480;
    else if (t < 45.5) { a.X = K.lerp(480, 760, K.prog(t, 44.6, 45.5)); walk(a, 280 * K.prog(t, 44.6, 45.5) + 30, 0.04); return a; }
    else a.X = 760;
    const chest = pulse(t, 42.2, 42.5, 42.9, 43.2), take = io(t, 46.75, 47.1), chest2 = io(t, 47.25, 47.55);
    hn = mixP(REST[1], CHEST, chest); hn = mixP(hn, [0.3, -0.55], take);
    hf = mixP(REST[0], [0.08, -0.64], chest2);
    lean = 0.03 * chest + 0.05 * take; head = 0.06 * chest + 0.08 * chest2 + 0.05 * pulse(t, 43.0, 43.2, 43.3, 43.5) + breathe(t);
    a.rope = take > 0.6;
  }
  a.pose = K.standPose({ lean, hands: [hf, hn], headTilt: head });
  return a;
}
function guide(t) {
  const a = { who: 'G', X: -2350, Y: GY + 4, facing: -1, look: LK.G, sc: 1.02 };
  let hn = REST[1], hf = REST[0], lean = 0, head = breathe(t, 1);
  if (t < 34.4) {
    if (t < 31.6) { a.X = -2350 + 150 * (31.6 - t); walk(a, 150 * (31.6 - t), 0.05); return a; }
    const shoulder = pulse(t, 31.8, 32.1, 32.75, 33.0);
    a.facing = t < 32.95 ? -1 : turn(t, 32.95, -1, 1, 0.3);
    hn = mixP(REST[1], [0.31, -0.8], shoulder);
    const point = io(t, 33.25, 33.55);
    if (t > 33.1) hn = mixP(REST[1], [0.42, -0.86], point);
    lean = 0.04 * shoulder; head = 0.05 * shoulder - 0.04 * point + breathe(t, 1);
  } else if (t < 39.4) {
    // the lanes: he walks ahead, stops and beckons, points the way
    a.facing = 1; a.Y = GY - 6;
    if (t < 36.2) { a.X = -1240 + 165 * (t - 34.4); walk(a, 165 * (t - 34.4), 0.05); return a; }
    if (t < 37.0) {
      a.X = -943; a.facing = turn(t, 36.2, 1, -1, 0.25);
      const wave = pulse(t, 36.3, 36.45, 36.8, 36.95);
      hn = mixP(REST[1], [0.24, -0.78 + 0.05 * Math.sin((t - 36.3) * 14)], wave);
      a.pose = K.standPose({ hands: [hf, hn], headTilt: -0.03 + breathe(t, 1) });
      if (t > 36.85) a.facing = turn(t, 36.85, -1, 1, 0.15);
      return a;
    }
    a.X = -943 + 165 * (t - 37.0); walk(a, 165 * (t - 37.0) + 40, 0.05);
    const point = pulse(t, 38.3, 38.55, 39.0, 39.3);
    a.pose.hands[1] = mixP(a.pose.hands[1], [0.42, -0.84], point);
    return a;
  } else if (t < 47.6) {
    a.facing = 1; a.Y = GY - 22;
    if (t < 40.8) { a.X = 360 + 200 * (t - 39.4); walk(a, 200 * (t - 39.4), 0.05); return a; }
    a.X = 640;
    const greet = pulse(t, 40.95, 41.2, 41.5, 41.75);
    hn = mixP(REST[1], [0.12, -0.98], greet);
    // he shows the giver the traveller: half-turns back with an open palm towards him, then the palm towards the giver
    a.facing = t < 41.6 ? 1 : t < 42.45 ? turn(t, 41.6, 1, -1, 0.25) : turn(t, 42.45, -1, 1, 0.25);
    const showT = pulse(t, 41.7, 41.95, 42.25, 42.45), showV = pulse(t, 42.6, 42.85, 43.25, 43.5);
    hn = mixP(hn, [0.3, -0.56], showT); hn = mixP(hn, [0.32, -0.6 + 0.015 * Math.sin((t - 42.85) * 6)], showV);
    const chest = io(t, 47.25, 47.55);
    hf = mixP(REST[0], [0.08, -0.64], chest);
    lean = 0.04 * showV; head = 0.06 * chest + breathe(t, 1);
  } else {
    // S8/S9: beside the giver, watching the rider go; a wave; then back into the town
    a.X = 760; a.Y = GY - 22; a.facing = 1;
    if (t > 55.0) { a.facing = -1; a.X = 760 - 120 * (t - 55.3); if (t > 55.3) { walk(a, 120 * (t - 55.3), 0.05); return a; } }
    const wave = pulse(t, 48.9, 49.15, 49.9, 50.2);
    hn = mixP(REST[1], [0.16, -1.0 + 0.03 * Math.sin((t - 49.1) * 10)], wave);
    const chest = pulse(t, 50.6, 50.9, 53.6, 54.0);
    hf = mixP(REST[0], [0.08, -0.64], chest);
    head = -0.03 + 0.05 * chest + breathe(t, 1);
  }
  a.pose = K.standPose({ lean, hands: [hf, hn], headTilt: head });
  return a;
}
function giver(t) {
  const a = { who: 'V', X: 960, Y: GY - 8, facing: 1, look: LK.V, sc: 1 };
  let hn = REST[1], hf = REST[0], lean = 0, head = breathe(t, 2);
  if (t < 47.6) {
    if (t < 40.5) {
      // at his camel's head: his hand on its neck
      hn = [0.3, -0.84 + 0.02 * Math.sin(t * 2.2)]; lean = 0.03;
    }
    a.facing = t < 43.6 ? turn(t, 40.5, 1, -1, 0.3) : t < 44.8 ? turn(t, 43.6, -1, 1, 0.3) : turn(t, 44.8, 1, -1, 0.3);
    const chest = pulse(t, 41.0, 41.3, 41.6, 41.9) + pulse(t, 43.1, 43.3, 43.45, 43.6);
    hn = mixP(hn, CHEST, Math.min(1, chest));
    head += 0.1 * pulse(t, 42.95, 43.1, 43.2, 43.35) + 0.06 * Math.min(1, chest);
    if (t > 43.7 && t < 44.0) { a.X = K.lerp(960, 1000, K.prog(t, 43.7, 44.0)); walk(a, 40 * K.prog(t, 43.7, 44.0) * 3, 0.03); return a; }
    if (t >= 44.0 && t < 44.8) {
      a.X = 1000;
      const u = Math.sin((t - 44.0) * 9);
      hn = [0.2 + 0.02 * u, -0.6]; hf = [0.18 - 0.02 * u, -0.58]; lean = 0.12; head = 0.12;
    }
    if (t >= 44.8 && t < 46.3) { a.X = K.lerp(1000, 940, K.prog(t, 44.8, 46.3)); walk(a, 60 * K.prog(t, 44.8, 46.3) * 2.5, 0.03); a.pose.hands[0] = [-0.16, -0.5]; a.ropeHand = 0; return a; }
    if (t >= 46.3) {
      a.X = 940; a.facing = -1;
      const give = io(t, 46.35, 46.75) * (1 - io(t, 47.1, 47.4)), chest2 = io(t, 47.3, 47.6);
      hn = mixP(REST[1], [0.3, -0.55], give); hn = mixP(hn, CHEST, chest2);
      lean = 0.05 * give; head = 0.05 * give + 0.06 * chest2 + breathe(t, 2);
      a.ropeHand = t < 47.0 ? 1 : null;
    } else if (t >= 44.0) a.ropeHand = 1;
  } else {
    a.X = 940; a.facing = 1;
    if (t > 55.6) { a.facing = turn(t, 55.6, 1, -1, 0.3); }
    const wave = pulse(t, 49.1, 49.35, 50.0, 50.3);
    hn = mixP(REST[1], [0.16, -1.0 + 0.03 * Math.sin((t - 49.3) * 10)], wave);
    head = -0.02 + breathe(t, 2);
  }
  a.pose = K.standPose({ lean, hands: [hf, hn], headTilt: head });
  return a;
}
function wellMan(t) {
  const a = { who: 'WM', X: WELL.X - 104, Y: WELL.Y + 6, facing: 1, look: LK.WM, sc: 0.96 };
  const ph = t * K.TAU / PULL_P, greet = pulse(t, 36.7, 36.95, 37.35, 37.6);
  let hn = [0.24, -0.78 + 0.1 * Math.sin(ph + 1.6)], hf = [0.22, -0.78 - 0.1 * Math.sin(ph + 1.6)];
  hn = mixP(hn, [0.04, -0.98], greet);
  a.pose = K.standPose({ lean: -0.05 + 0.04 * Math.sin(ph) * (1 - greet), hands: [hf, hn], headTilt: -0.08 + 0.06 * greet + breathe(t) });
  a.draw = (ctx, cam, m) => {
    if (greet > 0.5) return;
    const [wx, wy, z] = K.proj(cam, WELL.X, WELL.Y, 1), top = [wx - 9 * z, wy - 64 * z - 168 * z], h = handScr(m, 1);
    rope(ctx, top, h, 4 * z, z);
  };
  return a;
}
function passers(t) {
  return [[-1900, 70, 'Q1', FB + 40, 0.9], [-300, -60, 'Q2', FB + 52, 0.92]].map(([X0, v, lk, Y, sc]) => {
    const X = X0 + v * (t - 34);
    const a = { who: lk, X, Y, facing: Math.sign(v), look: LK[lk], sc };
    a.pose = K.walkPose(Math.abs(v * t) / (MH * sc), { lean: 0.04 });
    return a;
  });
}

// ------------------------------------------------------------------ the set
function world(ctx, cam, t, P, items, o = {}) {
  sky(ctx, cam, t, P, o);
  K.drawLayer(ctx, cam, A.far1, 0); K.haze(ctx, cam.hy - 180 * cam.z, 170, P.hazeC, P.hazeA);
  K.drawLayer(ctx, cam, A.far2, 0); K.haze(ctx, cam.hy - 80 * cam.z, 120, P.hazeC, P.hazeA * 0.8);
  { const oa = K.clamp((cam.x + 3700) / 700) * K.clamp((2900 - cam.x) / 700); if (oa > 0.01) { ctx.save(); ctx.globalAlpha = oa; K.drawLayer(ctx, cam, A.oasis, 0); ctx.restore(); } }
  if (P.win > 0.05) {
    const zp = 1 + (cam.z - 1) * OP;
    for (const [u, v, k] of OWIN) for (const ox of [0, OW, -OW]) {
      if (k > P.win) continue;
      const x = cam.cx + (A.oasis.x0 + u + ox - cam.x * OP) * zp, y = cam.hy + (A.oasis.y0 + v) * zp;
      if (x < -20 || x > W + 20) continue;
      ctx.fillStyle = K.rgba('#ffd08a', 0.85 * P.win); ctx.fillRect(x - 2 * zp, y - 3 * zp, 4 * zp, 6 * zp); K.glow(ctx, x, y, 14 * zp, '#ffb860', 0.4 * P.win);
    }
  }
  mist(ctx, cam, t, P);
  for (const [c, X0] of [[A.duneL, DUNE_L.X0], [A.duneR, DUNE_R.X0]]) {
    const [sx, sy, z] = K.proj(cam, X0, FB + 6 - c.height, 1);
    if (sx < W && sx + c.width * z > 0) ctx.drawImage(c, sx, sy, c.width * z, c.height * z);
  }
  const S = A.row, [sx, sy, z] = K.proj(cam, S.X0, S.Y0, 1);
  if (sx < W && sx + S.w * z > 0) ctx.drawImage(S.c, sx, sy, S.w * z, S.h * z);
  K.drawLayer(ctx, cam, { variants: [A.earth], p: 1, x0: -1200, y0: FB - 4, tile: true }, 0);
  const gb = K.proj(cam, 0, FB + 555, 1)[1];
  if (gb < H) { ctx.fillStyle = '#b4966a'; ctx.fillRect(0, gb, W, H - gb); }
  const yb = K.proj(cam, 0, FB - 4, 1)[1], ao = ctx.createLinearGradient(0, yb - 4, 0, yb + 40 * cam.z); ao.addColorStop(0, K.rgba('#2a1608', 0.35)); ao.addColorStop(1, K.rgba('#2a1608', 0));
  ctx.fillStyle = ao; ctx.fillRect(0, yb - 4, W, 44 * cam.z + 4);
  const list = [...items];
  EDGE_PALMS.forEach((p, i) => list.push({ Y: p[1], f: () => edgePalm(ctx, cam, t, p, i) }));
  list.push({ Y: WELL.Y, f: () => well(ctx, cam, t, o.pull ? pullAt(t) : 0) });
  list.push({ Y: POST.Y, f: () => { A.postTop = post(ctx, cam); } });
  list.push({ Y: TROUGH.Y, f: () => trough(ctx, cam, t) });
  for (const s of STONES) list.push({ Y: s[1], f: () => stone(ctx, cam, s) });
  if (o.doves) doves(ctx, cam, t, list, o.doves[0], o.doves[1], o.doves[2], o.doves[3]);
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  if (o.after) o.after();
  finish(ctx, cam, t, P, o);
  if (o.birds) birds(ctx, t, o.birds[0], o.birds[1], o.birds[2], o.birds[3], o.birds[4], o.birds[5] ?? 1);
}
// the yard cast (S0, S7, S8, S9): guide, traveller, giver, the camels; the rope passes from the giver to the traveller
function yardItems(cam, P, t, o = {}) {
  const T = traveller(t), G = guide(t), V = giver(t);
  const items = [actorItem(cam, P, G), actorItem(cam, P, V)];
  if (t < 47.6 || o.standing) { items.push(cvItem(cam, P, t), actorItem(cam, P, T)); }
  else items.push(crItem(cam, P, t));
  return { items, after: () => {
    const C = A.cvC, z = cam.z;
    if (!C || t >= 47.6) return;
    if (t < 44.0 && A.postTop) rope(cam.ctx, C.muzzle, A.postTop, 26 * z, z);
    else if (V.ropeHand != null && V.sx != null) rope(cam.ctx, C.muzzle, handScr(V, V.ropeHand), 22 * z, z);
    else if (T.rope && T.sx != null) rope(cam.ctx, C.muzzle, handScr(T, 1), 30 * z, z);
    else if (A.postTop) rope(cam.ctx, C.muzzle, A.postTop, 26 * z, z);
  } };
}

// ------------------------------------------------------------------ shots
const TOPC = [W / 2, 470];
// cover: the giver hands the halter rope to the traveller; the guide beside them
function S0(ctx, t) {
  const ts = 46.95 + 0.1 * t, cam = camA(ctx, 860 + 4 * t, 1.52, 1660), P = todAt(ts), Y = yardItems(cam, P, ts);
  world(ctx, cam, ts, P, Y.items, { after: Y.after, rays: 0.3 });
}
// morning over the desert and the oasis town: no figure
function S1(ctx, t) {
  const u = K.ease.inOutCubic(K.prog(t, 1.0, 10.8)), cam = camA(ctx, K.lerp(-3900, -2900, u), K.lerp(0.5, 0.78, u), K.lerp(2050, 1640, u)), P = todAt(t);
  world(ctx, cam, t, P, [], { birds: [2.2, 9, 7, 820, 1, 1], sand: 0.5, rays: 0.6 });
}
// the worn-out camel staggers and goes down; the rider pitches forward
function S2(ctx, t) {
  const cx = Math.min(ctX(t), XC) + 120, cam = camA(ctx, cx, kf(t, [[10.6, 1.12], [14.2, 1.18], [16.0, 1.3]]), 1500), P = todAt(t);
  world(ctx, cam, t, P, [ctItem(cam, P, t, { rider: true })], { sand: 0.45 });
}
// on foot: he lifts the halter; the camel does not rise; he strokes its neck
function S2b(ctx, t) {
  const cam = camA(ctx, kf(t, [[16.0, -2760], [18.0, -2770]]), kf(t, [[16.0, 1.34], [18.0, 1.4]]), 1520), P = todAt(t);
  const T = traveller(t), ci = ctItem(cam, P, t, { held: T.held });
  world(ctx, cam, t, P, [ci, actorItem(cam, P, T)], { sand: 0.3, after: () => { if (T.held && A.ctC && T.sx != null) rope(ctx, A.ctC.muzzle, handScr(T, 1), 8 * cam.z, cam.z); } });
}
// «إني أبدع بي فاحملني»: side view, he faces his camel only
function S3(ctx, t) {
  const cam = camA(ctx, kf(t, [[18.0, -2770], [23.6, -2720]]), kf(t, [[18.0, 1.4], [23.6, 1.5]]), 1530), P = todAt(t);
  world(ctx, cam, t, P, [ctItem(cam, P, t), actorItem(cam, P, traveller(t))], { sand: 0.25 });
}
// «ما عندي»: a neutral cutaway at eye level, the quiet lane of the town at noon (no figure, the sun out of frame, no rays)
function S4(ctx, t) {
  const cam = camA(ctx, kf(t, [[23.2, -1020], [27.6, -1110]]), kf(t, [[23.2, 1.28], [27.6, 1.34]]), 1500), P = todAt(t);
  world(ctx, cam, t, P, [], { noSun: true, doves: [-1010, 5, GY + 30, 99] });
}
// «يا رسول الله، أنا أدله على من يحمله»: the guide walks in towards the traveller; a hand on his shoulder; he points the way
function S5(ctx, t) {
  const cam = camA(ctx, kf(t, [[27.2, -2150], [31.4, -2400], [34.4, -2390]]), kf(t, [[27.2, 1.1], [31.6, 1.46], [34.4, 1.54]]), 1530), P = todAt(t);
  world(ctx, cam, t, P, [ctItem(cam, P, t), actorItem(cam, P, traveller(t)), actorItem(cam, P, guide(t))], { sand: 0.2 });
}
// the lanes: he leads the traveller through the town (the well, doves, passers-by)
function S6(ctx, t) {
  const g = guide(t), cx = (traveller(t).X + g.X) / 2 + 60;
  const cam = camA(ctx, cx, 1.22, 1540), P = todAt(t);
  world(ctx, cam, t, P, [actorItem(cam, P, traveller(t)), actorItem(cam, P, g), actorItem(cam, P, wellMan(t)), ...passers(t).map((q) => actorItem(cam, P, q))],
    { doves: [-1010, 5, GY + 40, 36.4], rays: 0.4, pull: true });
}
// the giver's house: greeting, the traveller shown, the camel untied, led over and handed over
function S7(ctx, t) {
  const cam = camA(ctx, kf(t, [[39.4, 560], [41.0, 740], [44.6, 780], [47.6, 830]]), kf(t, [[39.4, 1.08], [47.6, 1.2]]), 1540), P = todAt(t), Y = yardItems(cam, P, t);
  world(ctx, cam, t, P, Y.items, { after: Y.after, rays: 0.3 });
}
// mounted, he rides out; the guide and the giver wave
function S8(ctx, t) {
  const cam = camA(ctx, kf(t, [[47.6, 1080], [51.8, 1340]]), kf(t, [[47.6, 1.02], [51.8, 0.96]]), 1540), P = todAt(t), Y = yardItems(cam, P, t);
  world(ctx, cam, t, P, Y.items, { rays: 0.5 });
}
// «من دل على خير فله مثل أجر فاعله»: wide, the town at golden hour, the rider small on the dunes; dusk; the pages
function S9(ctx, t) {
  const u = K.ease.inOutSine(K.prog(t, 51.8, 72.0));
  const cam = camA(ctx, K.lerp(1500, 3000, u), K.lerp(0.9, 0.45, u), K.lerp(1540, 1470, u)), P = todAt(t), Y = yardItems(cam, P, t);
  world(ctx, cam, t, P, Y.items, { rays: 0.7, birds: [56.0, 10, 7, 760, -1, 0.8], sand: 0.15 });
}
const SHOTS = [[0, S0, 0], [1.0, S1, 0.8], [10.6, S2, 0.6], [16.0, S2b, 0.4], [18.0, S3, 0.4], [23.6, S4, 0.6], [27.2, S5, 0.6], [34.4, S6, 0.6],
  [39.4, S7, 0.6], [47.6, S8, 0.7], [51.8, S9, 0.8]];
function draw(ctx, t) {
  for (const k in HEAD) delete HEAD[k];
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][0]) i--;
  const nb = SHOTS[i + 1], pb = SHOTS[i];
  if (nb && nb[2] > 0 && t > nb[0] - nb[2] / 2) dissolve(ctx, t, pb[1], nb[1], K.prog(t, nb[0] - nb[2] / 2, nb[0] + nb[2] / 2));
  else if (i > 0 && pb[2] > 0 && t < pb[0] + pb[2] / 2) dissolve(ctx, t, SHOTS[i - 1][1], pb[1], K.prog(t, pb[0] - pb[2] / 2, pb[0] + pb[2] / 2));
  else pb[1](ctx, t);
  ANCH.c2 = TOPC; ANCH.c4 = TOPC;
  ANCH.c1 = HEAD.T ? [HEAD.T[0], Math.max(420, HEAD.T[1] - 30)] : null;
  ANCH.c3 = HEAD.G ? [HEAD.G[0], Math.max(420, HEAD.G[1] - 30)] : null;
}
function dissolve(ctx, t, Af, Bf, u) {
  Af(ctx, t);
  BUFX.setTransform(1, 0, 0, 1, 0, 0); BUFX.globalAlpha = 1; BUFX.globalCompositeOperation = 'source-over';
  BUFX.clearRect(0, 0, W, H);
  Bf(BUFX, t);
  ctx.save(); ctx.globalAlpha = K.ease.inOutSine(u); ctx.drawImage(BUF, 0, 0); ctx.restore();
}
function labelAt(key) { return ANCH[key] || null; }

export default {
  style: 'story_guide', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 860 }, hookBias: 0.1,
  endRegion: { top: 230, bottom: 1130 }, endBias: 0.22,
  scrim: 0.42, vignette: 0.45, grain: 0.045,
};
