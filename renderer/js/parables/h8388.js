// h8388 «ما من مسلم يتوضأ فيحسن وضوءه، ثم يقوم فيصلي ركعتين، مقبل عليهما بقلبه ووجهه، إلا وجبت له الجنة» (‘Uqbah ibn ‘Amir;
// Muslim 234) : STORY EPISODE (a narrated event, then the teaching shown as a saying). The hadith: «كانت علينا رعاية الإبل
// فجاءت نوبتي فروحتها بعشي فأدركت رسول الله ﷺ قائما يحدث الناس فأدركت من قوله: «ما من مسلم …» قال فقلت: ما أجود هذه، فإذا
// قائل بين يدي يقول: التي قبلها أجود، فنظرت فإذا عمر قال: إني قد رأيتك جئت آنفا، قال: «ما منكم من أحد يتوضأ فيبلغ - أو فيسبغ -
// الوضوء ثم يقول: أشهد … إلا فتحت له أبواب الجنة الثمانية …»». HadeethEnc: «أعطى كل عضو حقَّه من الماء» · «مُقبلًا عليهما بقلبه
// بالإخلاص والخشوع، وخضع بوجهه وجميع أعضاء جسده لله» · benefit «تعاونهم على ذلك وفي أمور معيشتهم» (the herding by turns).
//   0  cover: in a quiet courtyard in the evening a man kneels at a stone basin and pours water over his hands (the title)
//   1  hook + the narrator line: morning on the open pasture; the camels graze among the acacias; ‘Uqbah with his staff
//   2  «فجاءت نوبتي»: he drives the herd out across the sand (tracking shot)
//   3  «فروحتها بعشي»: late afternoon; he raises his staff, the camels lift their heads, turn and walk home
//   4  dusk at the edge of the town: the camels walk into their pen of palm fronds; he lays the rail across the gate and goes
//      on alone into the town. NOTHING is shown for «فأدركت رسول الله ﷺ قائما يحدث الناس»: no standing figure, no crowd,
//      no gathering seen from behind; nobody is framed facing an off-screen speaker.
//   5  «ما من مسلم يتوضأ فيحسن وضوءه،» (a caption attached to no figure): the teaching as a saying, close shots of a careful
//      ablution: water from the jug over the hands, the face, the forearm to the elbow, the foot (another man, a plain
//      courtyard: no claim that this is a historical event)
//   6  «ثم يقوم فيصلي ركعتين،» he steps onto his mat, raises his hands, stands in prayer (alone: nobody leads him)
//   7  «مقبل عليهما بقلبه ووجهه،» still, his head lowered; bowing; prostration
//   8  «إلا وجبت له الجنة» (text only): wide, the quiet courtyard, he goes down in prostration again
//   9  «ما أجود هذه،» (his caption above him): the lane at dusk, ‘Uqbah, his hand on his chest
//  10  «التي قبلها أجود،» · «إني قد رأيتك جئت آنفا،» : ‘Umar, walking a few steps ahead of him, turns round and faces him (the
//      two men face each other); he points back along the lane, the way ‘Uqbah came from the camels
//  11  «ما منكم من أحد يتوضأ فيبلغ - أو فيسبغ - الوضوء» (no figure attached): the thorough ablution, arms to the elbows,
//      the head wiped, the feet to the ankles
//  12  «ثم يقول: أشهد …» he sits back by the basin, his hands on his knees, his head lowered (nothing else)
//  13  «إلا فتحت له أبواب الجنة الثمانية …» (text only): night at the edge of the town, the camels lying in their pen (no gate,
//      door or anything counted for the eight gates); the hadith pages.
// The Prophet ﷺ is NEVER shown or implied: no figure, hand, shadow, seat, light or empty place stands for him; his words are
// only captions attached to no figure, over neutral eye-level shots (no sun-burst, no rays, no glowing point). Nothing for
// Allah; nothing of the unseen (Paradise is words only). Faceless adult men only. ‘Uqbah = rust robe, cream head-cloth,
// black beard, a staff; ‘Umar = tall, cream robe, brown cloak, white turban, dark beard; the man of the saying = blue robe,
// white cap, sleeves rolled up. No text here: every string comes from render_data.
const MH = 360, GY = 300, FB = 236, CH = 400, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX, LO, LOX;
const ANCH = {}, A = {}, F = {}, HEAD = {};

// ------------------------------------------------------------------ characters
const LK = {
  U: { skin: '#b98a64', beard: '#1e1610', robe: '#8e4630', wrap: '#efe6d2', wrapStyle: 'ghutra', trousers: '#4a3024', staff: '#6a4a2c' },
  UM: { skin: '#b08460', beard: '#2a2018', robe: '#e6dcc8', robe2: '#6a4e34', cloak: true, wrap: '#f7f2e6', wrapStyle: 'turban', trousers: '#5a4a3a' },
  WD: { skin: '#c49a76', beard: '#3a2a1e', robe: '#3e6a8a', wrap: '#f6f1e6', wrapStyle: 'cap', trousers: '#2c3a4e', rolled: true },
};
const LK_U0 = { ...LK.U, staff: null };
const CAMC = ['#b98d60', '#9a6a42', '#c49a68', '#87573a', '#a87c52'];

// ------------------------------------------------------------------ time of day
const BASEP = { top: '#3f72b6', mid: '#8fb4da', low: '#ecdcc0', hor: '#f6e2b8', sunA: 1, sunX: 0.2, sunH: 420, cloudA: 0.7, cw: 0.15,
  grade: '#fff0d8', gradeA: 0.1, rim: '#ffe2b0', rimA: 0.6, key: '#fff2d8', keyA: 0.18, dir: -1, hazeC: '#eadcc4', hazeA: 0.3, dust: 0.2,
  shadowA: 0.42, glowC: '#ffe0a8', glowA: 0.08, shadowL: 1.1, star: 0, win: 0, night: 0, mist: 0 };
const T_ = (o) => ({ ...BASEP, ...o });
const TOD = {
  morning: T_({ top: '#4676b6', mid: '#8bb0d4', low: '#ecd6b6', hor: '#f8d8a6', sunX: -0.2, sunH: 300, cw: 0.3, grade: '#ffeed8', gradeA: 0.13,
    rim: '#ffe2b8', rimA: 0.65, key: '#fff0d2', keyA: 0.2, dust: 0.24, glowA: 0.1, shadowL: 1.3, mist: 0.35 }),
  after: T_({ top: '#4170b2', mid: '#93b2d2', low: '#eed8b4', hor: '#f8d6a0', sunX: 1.25, sunH: 520, cw: 0.25, grade: '#ffe8cc', gradeA: 0.12,
    rim: '#ffd8a4', rimA: 0.7, key: '#ffecc8', keyA: 0.2, dir: 1, dust: 0.22, glowA: 0.08, shadowL: 1.1 }),
  golden: T_({ top: '#465c9a', mid: '#bc98a6', low: '#ffb884', hor: '#ffd49a', sunX: 1.25, sunH: 150, cloudA: 0.75, cw: 0.8, grade: '#ffcf9c', gradeA: 0.2,
    rim: '#ffb46c', rimA: 0.92, key: '#ffd6a8', keyA: 0.18, hazeC: '#f2b890', hazeA: 0.45, dust: 0.35, shadowA: 0.36, glowC: '#ffb060', glowA: 0.2,
    shadowL: 1.8, dir: 1, mist: 0.2 }),
  sunset: T_({ top: '#2e3a6e', mid: '#8a6a86', low: '#f09a7a', hor: '#ffa868', sunX: 1.25, sunH: 30, sunA: 0.8, cloudA: 0.8, cw: 0.95, grade: '#e6a68a', gradeA: 0.3,
    rim: '#ff9e64', rimA: 0.7, key: '#ffb880', keyA: 0.14, hazeC: '#d6a890', hazeA: 0.4, dust: 0.12, shadowA: 0.3, glowC: '#ff9a58', glowA: 0.18,
    shadowL: 0.9, dir: 1, win: 0.5, mist: 0.3, night: 0.3 }),
  dusk: T_({ top: '#151d3e', mid: '#3c3c6c', low: '#8c627a', hor: '#c27c6a', sunA: 0, sunX: 1.25, sunH: -40, cloudA: 0.45, cw: 0.9, grade: '#8a94c4', gradeA: 0.4,
    rim: '#ffb070', rimA: 0.42, key: '#ffc890', keyA: 0.08, hazeC: '#6c6c92', hazeA: 0.35, dust: 0.02, shadowA: 0.24, glowA: 0.05, shadowL: 0.2,
    dir: 1, star: 0.6, win: 1, mist: 0.4, night: 1 }),
  night: T_({ top: '#0a1028', mid: '#1c2850', low: '#3a4272', hor: '#5a5684', sunA: 0, sunX: 1.25, sunH: -80, cloudA: 0.3, cw: 0.9, grade: '#7a88c4', gradeA: 0.38,
    rim: '#ffc080', rimA: 0.75, key: '#ffd0a0', keyA: 0.12, hazeC: '#3a4068', hazeA: 0.35, dust: 0, shadowA: 0.2, glowA: 0, shadowL: 0.1,
    dir: 1, star: 1, win: 1, mist: 0.5, night: 1 }),
};
function todAt(t) {
  return K.palAt(t, [[0, TOD.morning], [9.0, TOD.morning], [11.6, TOD.after], [13.6, TOD.golden], [15.6, TOD.sunset], [18.6, TOD.dusk],
    [44.5, TOD.dusk], [58.5, TOD.night], [90, TOD.night]]);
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
  return { dir: o.dir ?? P.dir, rim: o.rim || P.rim, rimA: (o.rimA ?? P.rimA) * (1 - 0.6 * sh), key: o.key || P.key, keyA: P.keyA * (1 - 0.5 * sh),
    amb: sh > 0 ? '#3a2616' : (P.night > 0.3 ? '#2a3058' : '#2a2436'), ambA: sh > 0 ? 0.12 * sh : 0.05 + 0.12 * P.night, shadow: '#24182a', tex: 0.12 };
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
  if (a.pose.mode === 'stand' && !a.noCast) castShadow(ctx, x, y, s, P, al);
  K.figure(ctx, x, y, s, a.facing, a.pose, a.look, a.light || light(P, { shade: a.shade }), { shadowA: P.shadowA * al, alpha: al });
  HEAD[a.who] = [x + a.facing * 0.03 * s, y - (a.pose.mode === 'stand' ? 1.0 : 0.72) * s];
  return a;
}
const walk = (a, dist, lean = 0.05) => { a.pose = K.walkPose(dist / (MH * (a.sc || 1)), { lean }); return a; };
const actorItem = (cam, P, a) => ({ Y: a.Y, f: () => { man(cam.ctx, cam, a, P); if (a.draw && (a.alpha ?? 1) > 0.01) a.draw(cam.ctx, cam, a, P); } });

// ------------------------------------------------------------------ the camel rig (from h5354 / h3716)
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
  x.beginPath(); x.moveTo(0.185, 0.024); x.quadraticCurveTo(0.16, 0.03, 0.13, 0.03 + (P.chew || 0)); x.stroke();
  if (P.halter) { x.strokeStyle = '#5a3a24'; x.lineWidth = 0.012; x.beginPath(); x.ellipse(0.11, 0.012, 0.012, 0.042, 0.15, 0, K.TAU); x.stroke(); }
  x.restore();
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
}
function camel(ctx, sx, sy, s, facing, P, Lt, alpha = 1, col = CAMC[0]) {
  if (s < 2 || alpha <= 0.004) return;
  const cw = Math.ceil(s * 1.75), ch = Math.ceil(s * 1.25), ox = Math.ceil(s * 0.55), oy = Math.ceil(s * 1.13);
  if (F.a.width < cw + 2 || F.a.height < ch + 2) { [F.a, F.ax] = K.mk(Math.max(cw + 2, F.a.width), Math.max(ch + 2, F.a.height)); [F.b, F.bx] = K.mk(F.a.width, F.a.height); }
  const x = F.ax;
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.clearRect(0, 0, F.a.width, F.a.height);
  x.save(); x.beginPath(); x.rect(0, 0, cw, oy + 0.004 * s); x.clip();
  x.setTransform(s, 0, 0, s, ox, oy);
  camelShape(x, P, col);
  x.restore();
  x.setTransform(1, 0, 0, 1, 0, 0);
  const lx = (Lt.dir ?? -1) * Math.sign(facing), sg = Math.sign(lx) || 1;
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
}

// ------------------------------------------------------------------ painting (setup)
function paintClouds() {
  const base = K.paintSky({ w: 2160, h: 900, seed: 83, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.2, y1: 0.85, cover: 0.3, col: '#c9cfdc', lit: '#ffffff', litBottom: 0.75, sx: 640, sy: 70, flat: false } });
  return [base, K.tint(base, '#ff9c70', 0.6, { lift: '#ff8a70', liftA: 0.14 })];
}
function paintFar() {
  const r1 = K.paintRidge({ w: 2600, h: 640, seed: 71, top: 280, amp: 150, cells: 3, oct: 5, stops: [[0, '#b8927c'], [0.5, '#a27a68'], [1, '#8c6a5a']], paint: 0.7, rim: { col: '#ffe8d0', a: 0.35, w: 2 },
    deco: (x, ry) => { for (let i = 0; i < 220; i++) { const u = K.rnd(i, 31) * 2600, y = ry(u) + 10 + K.rnd(i, 32) * 300; x.strokeStyle = K.rgba(K.rnd(i, 33) > 0.5 ? '#6a4a40' : '#d8b0a0', 0.25); x.lineWidth = 2; x.beginPath(); x.moveTo(u, y); x.lineTo(u + 20 + K.rnd(i, 34) * 40, y + 30 + K.rnd(i, 35) * 60); x.stroke(); } } });
  A.far1 = { variants: [r1.c], p: 0.04, x0: -1300, y0: -660, tile: true };
  const r2 = K.paintRidge({ w: 2800, h: 560, seed: 77, top: 250, amp: 70, cells: 5, oct: 4, stops: [[0, '#c4a07a'], [0.4, '#b08c68'], [1, '#9a7a5a']], paint: 0.5, rim: { col: '#ffe8c8', a: 0.25, w: 2 } });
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
}
const OW = 3000, OH = 720, OP = 0.3;
const OWIN = [];
function paintOasis() {
  const [c, x] = K.mk(OW, OH), base = 640;
  for (let i = 0; i < 60; i++) {
    const u = K.rnd(i, 41) * OW, hh = 160 + K.rnd(i, 42) * 120;
    for (const ox of [0, OW, -OW]) palmShape(x, u + ox, base - 120 - K.rnd(i, 43) * 80, hh, (K.rnd(i, 44) - 0.5) * 40, K.shade('#4e6a3a', (K.rnd(i, 45) - 0.5) * 0.25), '#6a5a44');
  }
  const houses = [];
  for (let i = 0; i < 80; i++) {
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
  for (let i = 0; i < 50; i++) {
    const u = K.rnd(i, 61) * OW, hh = 200 + K.rnd(i, 62) * 140;
    for (const ox of [0, OW, -OW]) palmShape(x, u + ox, base + 40, hh, (K.rnd(i, 63) - 0.5) * 50, K.shade('#55743e', (K.rnd(i, 64) - 0.5) * 0.25), '#76644a');
  }
  const g = x.createLinearGradient(0, 300, 0, OH); g.addColorStop(0, 'rgba(240,220,190,0)'); g.addColorStop(1, 'rgba(240,220,190,0.25)');
  x.globalCompositeOperation = 'source-atop'; x.fillStyle = g; x.fillRect(0, 0, OW, OH);
  A.oasis = { variants: [c], p: OP, x0: -1500, y0: 170 - OH, tile: true };
}
// the town (X -1700 .. 2600): the lane's houses (doors, lamps at night) behind the street
const RW = { X0: -1700, X1: 2600, top: 720 };
const DOORS = [];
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
function paintRow() {
  const pad = 20, w = RW.X1 - RW.X0, top = RW.top;
  const [c, x] = K.mk((w + 2 * pad) * PS, (top + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, top * PS);
  const L = (X) => X - RW.X0;
  for (let i = 0; i < 20; i++) palmShape(x, 60 + i * 215 + K.rnd(i, 71) * 90, -150, 380 + K.rnd(i, 72) * 140, (K.rnd(i, 73) - 0.5) * 70, K.shade('#55783c', (K.rnd(i, 74) - 0.5) * 0.2), '#7a6448');
  let X = -1500, i = 0;
  while (X < RW.X1 - 40) {
    let bw = 170 + K.rnd(i, 81) * 140; const bh = 210 + K.rnd(i, 82) * 120;
    if (X + bw > RW.X1 - 20) bw = RW.X1 - 20 - X;
    if (bw < 60) break;
    // doors only on some houses (never a run of doors in a row)
    const door = bw > 150 && i % 3 !== 1 ? X + bw * (0.3 + 0.4 * K.rnd(i, 89)) : null;
    if (door != null) DOORS.push(door);
    houseBlock(x, L(X), bw, bh, ['#d8b88c', '#cba47c', '#e0c49c', '#c49c72'][i % 4], i, door != null ? L(door) : null);
    X += bw + 6; i++;
  }
  return { c, X0: RW.X0 - pad, Y0: FB - top, w: w + 2 * pad, h: top + 6 };
}
// the dunes of the open pasture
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
  // scattered dark shrubs on the dune faces (the pasture)
  x.globalCompositeOperation = 'source-over';
  for (let i = 0; i < w / 40; i++) { const u = K.rnd(i, seed + 7) * w, y = prof(u) + 20 + K.rnd(i, seed + 8) * 220, r = 5 + K.rnd(i, seed + 9) * 9; x.fillStyle = K.rgba(K.rnd(i, seed + 10) > 0.5 ? '#6e7a44' : '#7e8650', 0.8); x.beginPath(); x.ellipse(u, y, r * 1.6, r, 0, Math.PI, 0); x.fill(); }
  return c;
}
const DUNE = { X0: -10200, w: 6800 };
const GW = 2400;
function paintEarth() {
  const Hc = 560, [c, x] = K.mk(GW, Hc);
  const g = x.createLinearGradient(0, 0, 0, Hc); g.addColorStop(0, '#d8bc8e'); g.addColorStop(1, '#b4966a');
  x.fillStyle = g; x.fillRect(0, 0, GW, Hc);
  for (let i = 0; i < 1000; i++) {
    const cx = K.rnd(i, 91) * GW, cy = Math.pow(K.rnd(i, 92), 0.9) * Hc, L = (20 + K.rnd(i, 93) * 70) * (0.6 + cy / 400);
    for (const ox of [-GW, 0, GW]) K.dab(x, cx + ox, cy, L, 3 + cy / 140, 0, K.shade('#cbaf80', (K.rnd(i, 94) - 0.5) * 0.24), 0.25, i + 6100, 3);
  }
  for (let i = 0; i < 300; i++) { const cx = K.rnd(i, 95) * GW, cy = K.rnd(i, 96) * Hc, r = (1.5 + K.rnd(i, 97) * 3) * (0.6 + cy / 300); x.fillStyle = K.rgba('#5a4026', 0.2); x.beginPath(); x.ellipse(cx, cy, r * 1.3, r * 0.6, 0, 0, K.TAU); x.fill(); x.fillStyle = K.shade('#ccb088', (K.rnd(i, 98) - 0.5) * 0.3); x.beginPath(); x.ellipse(cx, cy - r * 0.2, r * 1.1, r * 0.55, 0, 0, K.TAU); x.fill(); }
  // dry grass tufts (what the camels graze)
  for (let i = 0; i < 140; i++) { const cx = K.rnd(i, 99) * GW, cy = 6 + K.rnd(i, 100) * 420, n = 5, hh = 10 + cy / 30; x.strokeStyle = K.shade('#9a8a4a', (K.rnd(i, 101) - 0.5) * 0.3); x.lineWidth = 2; for (let k = 0; k < n; k++) { const a = (k / (n - 1) - 0.5) * 1.3; for (const ox of [-GW, 0, GW]) { x.beginPath(); x.moveTo(cx + ox, cy); x.lineTo(cx + ox + Math.sin(a) * hh, cy - hh * Math.cos(a)); x.stroke(); } } }
  return c;
}

// ------------------------------------------------------------------ sky, layers, finish (exterior)
function sky(ctx, cam, t, P) {
  const hz = cam.hy - 40 * cam.z, g = ctx.createLinearGradient(0, hz - 1500, 0, hz + 30);
  g.addColorStop(0, P.top); g.addColorStop(0.45, P.mid); g.addColorStop(0.82, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  if (P.star > 0.02) K.stars(ctx, t, { n: 170, y0: 0, y1: Math.max(10, hz - 520), a: P.star * 0.8, seed: 29 });
  // the sun stays out of frame (no disc, no rays): only a warm wash on its side of the sky
  if (P.glowA > 0.01) K.glow(ctx, P.sunX > 0.5 ? W + 200 : -200, hz - P.sunH - 200, 1100, P.glowC, P.glowA * 1.4, 'lighter', 0.6);
  const y = hz - 1550, drift = -(t * 9 + cam.x * 0.03);
  for (const [i, a] of [[0, 1 - P.cw], [1, P.cw]]) {
    if (a * P.cloudA < 0.01) continue;
    ctx.save(); ctx.globalAlpha = Math.min(1, a) * P.cloudA * (1 - 0.6 * P.night);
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
    ctx.globalAlpha = P.mist * (0.3 - i * 0.04) * (1 - 0.5 * P.night);
    ctx.drawImage(K.glowSprite('#f6e6da'), x, y - 60, 1800, 130);
    ctx.drawImage(K.glowSprite('#f6e6da'), x - 2100, y - 50, 1800, 120);
  }
  ctx.restore();
}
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
  sand(ctx, cam, t, o.sand || 0);
  if (P.dust > 0.02) K.motes(ctx, t, { n: 26, y0: 500, y1: 1700, col: '#ffe8bf', a: P.dust, r: [1.2, 3], rise: 8, seed: 97 });
}

// ------------------------------------------------------------------ props: acacias, stones, the pen, door lamps
const ACACIAS = [[-9100, 170, 330], [-8350, 180, 420], [-7820, 380, 440], [-6760, 160, 400], [-5900, 175, 300], [-5300, 390, 420], [-4500, 168, 340], [-3700, 176, 300]];
function acacia(ctx, cam, t, p, i) {
  const [x, y, z] = K.proj(cam, p[0], p[1], 1), s = p[2] * z;
  if (x < -s * 1.2 || x > W + s * 1.2) return;
  const sway = (0.012 * Math.sin(t * 0.8 + i * 1.3) + 0.006 * Math.sin(t * 2.0 + i)) * s;
  ctx.save(); ctx.globalAlpha = 0.3; ctx.drawImage(K.glowSprite('#1a0e06'), x - s * 0.7, y - s * 0.05, s * 1.4, s * 0.1); ctx.restore();
  ctx.strokeStyle = '#5c4632'; ctx.lineCap = 'round';
  ctx.lineWidth = s * 0.05; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x - s * 0.06, y - s * 0.3, x + s * 0.02, y - s * 0.5); ctx.stroke();
  const fork = [x + s * 0.02, y - s * 0.5];
  for (const [dx, dy, wd] of [[-0.42, -0.8, 0.03], [0.44, -0.82, 0.03], [-0.12, -0.9, 0.024], [0.16, -0.78, 0.022], [-0.26, -0.7, 0.018]]) {
    ctx.lineWidth = s * wd; ctx.beginPath(); ctx.moveTo(fork[0], fork[1]); ctx.quadraticCurveTo(fork[0] + dx * s * 0.4, fork[1] - s * 0.18, x + dx * s + sway * 0.6, y + dy * s); ctx.stroke();
  }
  // the flat umbrella crown: layered dark-green dabs, lit on top
  for (let k = 0; k < 34; k++) {
    const u = K.rnd(i * 97 + k, 3) - 0.5, v = K.rnd(i * 97 + k, 4), cx = x + u * s * 1.25 + sway, cy = y - s * (0.82 + 0.1 * v) + Math.abs(u) * s * 0.12;
    ctx.fillStyle = K.shade('#56663a', (v - 0.6) * 0.3); ctx.beginPath(); ctx.ellipse(cx, cy, s * (0.14 + 0.08 * K.rnd(i * 97 + k, 5)), s * 0.055, 0, 0, K.TAU); ctx.fill();
  }
  for (let k = 0; k < 14; k++) {
    const u = K.rnd(i * 61 + k, 6) - 0.5, cx = x + u * s * 1.1 + sway, cy = y - s * 0.92 + Math.abs(u) * s * 0.1;
    ctx.fillStyle = K.rgba('#a4b070', 0.55); ctx.beginPath(); ctx.ellipse(cx, cy, s * 0.1, s * 0.03, 0, 0, K.TAU); ctx.fill();
  }
}
const STONES = [];
for (let i = 0; i < 60; i++) STONES.push([-9800 + i * 230 + ((i * 97) % 110), GY + 110 + ((i * 53) % 100), 12 + ((i * 31) % 22), i % 3]);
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
// the camels' pen of palm fronds at the edge of the town: a back fence, a low front fence, the gate posts at its left end
const PEN = { x0: -2600, x1: -1720, yB: GY - 130, yF: GY + 34, hB: 150, hF: 70 };
function fence(ctx, cam, x0, x1, Y, hgt, seed) {
  const [ax, ay, z] = K.proj(cam, x0, Y, 1), [bx] = K.proj(cam, x1, Y, 1);
  if (bx < -20 || ax > W + 20) return;
  const h = hgt * z;
  // fronds standing side by side (a woven screen), two lashed rails, posts
  for (let k = 0; k < (bx - ax) / (7 * z); k++) {
    const xx = ax + k * 7 * z + Math.sin(k * 1.7) * 2 * z, hh = h * (0.86 + 0.14 * K.rnd(k, seed));
    ctx.strokeStyle = K.shade('#9a8150', (K.rnd(k, seed + 1) - 0.5) * 0.3); ctx.lineWidth = Math.max(1, 5 * z); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(xx, ay); ctx.lineTo(xx + 3 * z, ay - hh); ctx.stroke();
  }
  ctx.fillStyle = K.rgba('#2a1a0c', 0.25); ctx.fillRect(ax, ay - h * 0.4, bx - ax, h * 0.4);
  ctx.strokeStyle = '#6a5030'; ctx.lineWidth = Math.max(1.5, 6 * z);
  for (const v of [0.32, 0.72]) { ctx.beginPath(); ctx.moveTo(ax, ay - h * v); ctx.lineTo(bx, ay - h * v - 3 * z); ctx.stroke(); }
  ctx.fillStyle = '#5a4026'; for (let xx = ax; xx <= bx + 1; xx += 150 * z) ctx.fillRect(xx - 5 * z, ay - h * 1.06, 10 * z, h * 1.06);
}
function gatePosts(ctx, cam, rail) {
  // two posts at the open left end (front and back); the rail laid across them (rail 0 open .. 1 laid)
  const pb = K.proj(cam, PEN.x0, PEN.yB, 1), pf = K.proj(cam, PEN.x0, PEN.yF, 1);
  const tb = [pb[0], pb[1] - PEN.hB * pb[2] * 0.9], tf = [pf[0], pf[1] - PEN.hF * pf[2] * 1.15];
  ctx.fillStyle = '#4e3822';
  ctx.fillRect(pb[0] - 6 * pb[2], tb[1], 12 * pb[2], pb[1] - tb[1]);
  ctx.fillRect(pf[0] - 7 * pf[2], tf[1], 14 * pf[2], pf[1] - tf[1]);
  return { tb, tf };
}
function railDraw(ctx, p0, p1, z) {
  ctx.save(); ctx.strokeStyle = '#7a5a34'; ctx.lineWidth = Math.max(2, 9 * z); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke();
  ctx.strokeStyle = K.rgba('#ffe0b0', 0.25); ctx.lineWidth = Math.max(1, 2.5 * z); ctx.beginPath(); ctx.moveTo(p0[0], p0[1] - 2 * z); ctx.lineTo(p1[0], p1[1] - 2 * z); ctx.stroke(); ctx.restore();
}
// the edge palms of the town (drawn per frame: they sway)
const EDGE_PALMS = [[-3150, FB + 10, 560, -20], [-2900, FB + 24, 470, 30], [-1500, FB + 4, 600, -30], [-1320, FB + 30, 420, 26], [2700, FB + 6, 560, 30]];
function edgePalm(ctx, cam, t, p, i) {
  const [x, y, z] = K.proj(cam, p[0], p[1], 1);
  if (x < -500 * z || x > W + 500 * z) return;
  const sway = 0.05 * Math.sin(t * 0.9 + i * 1.3) + 0.03 * Math.sin(t * 2.1 + i);
  palmShape(ctx, x, y, p[2] * z, p[3] * z + sway * 40 * z, K.shade('#4f7a3a', (i % 3 - 1) * 0.08), '#7a6448', sway);
}
function doorLamps(ctx, cam, t, P) {
  if (P.win < 0.05) return;
  for (let k = 0; k < DOORS.length; k++) {
    if (k % 2) continue;
    const [x, y, z] = K.proj(cam, DOORS[k] + 46, FB - 150, 1);
    if (x < -60 || x > W + 60) continue;
    const f = 0.9 + 0.06 * Math.sin(t * 7 + k) + 0.04 * Math.sin(t * 13 + k * 2);
    ctx.fillStyle = '#3a2618'; ctx.fillRect(x - 4 * z, y - 4 * z, 8 * z, 14 * z);
    ctx.fillStyle = K.rgba('#ffd890', 0.95 * P.win); ctx.beginPath(); ctx.ellipse(x, y + 14 * z, 6 * z, 8 * z, 0, 0, K.TAU); ctx.fill();
    K.glow(ctx, x, y + 14 * z, 80 * z, '#ffb860', 0.5 * P.win * f);
    K.glow(ctx, x, y + 120 * z, 150 * z, '#ffa050', 0.12 * P.win * f, 'lighter', 0.5);
  }
}

// ------------------------------------------------------------------ the herd
const HERD = [0, 1, 2, 3, 4].map((i) => ({ i, col: CAMC[i], sc: [1, 0.94, 1.04, 0.9, 0.98][i], dY: [-64, -26, -94, -8, -48][i], ph: i * 1.37 }));
const PENX = [-2470, -2300, -2140, -1990, -1860];
function camelPose(t, c, X, o) {
  // o: {amp (walking 0..1), graze (0..1 neck down), couch (0..1), turnFace}
  const ph = X / (CSTEP * CH * c.sc), amp = o.amp ?? 0, cch = o.couch ?? 0;
  const wf = walkFeet(ph), st = standFeet(), lf = (p, q, w) => [K.lerp(p[0], q[0], w), K.lerp(p[1], q[1], w)];
  const feet = {};
  for (const k of ['fn', 'ff', 'hn', 'hf']) feet[k] = lf(lf(st[k], wf[k], amp), KNEEL_FOOT[k], cch);
  const nod = Math.sin(ph * K.TAU * 2) * amp, gz = (o.graze ?? 0) * (1 - cch);
  const chew = gz < 0.5 ? 0.008 * Math.sin(t * 5 + c.ph) : 0;
  const nibble = gz * 0.03 * Math.sin(t * 3.1 + c.ph);
  return { kF: cch, kR: cch, feet, bob: amp * 0.014 * nod + cch * 0.004 * Math.sin(t * 1.4 + c.ph), tail: 0.02 * Math.sin(t * 1.1 + c.ph), chew,
    neck: [K.lerp(0.012 * nod, 0.1, gz), K.lerp(0.012 * nod + 0.01 * Math.sin(t * 0.7 + c.ph), 0.86, gz) + nibble + cch * 0.06], head: K.lerp(0.1 + 0.03 * nod, 1.45, gz) + cch * 0.05 };
}
function herd(t) {
  return HERD.map((c) => {
    const i = c.i;
    let X, Y = GY + c.dY, facing = 1, P;
    if (t < 6.6) {
      // the open pasture in the morning: grazing, heads up now and then
      X = -7150 + i * 215 + 30 * Math.sin(t * 0.21 + c.ph); facing = [1, -1, 1, 1, -1][i];
      const up = Math.pow(Math.max(0, Math.sin(t * 0.55 + c.ph * 1.7)), 6);
      P = camelPose(t, c, X, { graze: 1 - up });
    } else if (t < 10.8) {
      // driven out across the sand (to the left, away from the town)
      X = -6400 + i * 185 + ((i * 53) % 60) - 112 * (t - 6.6); facing = -1;
      P = camelPose(t, c, X, { amp: 1, graze: 0.12 * Math.max(0, Math.sin(t * 0.9 + c.ph)) });
    } else if (t < 14.8) {
      // late afternoon: grazing; his call; the heads come up, they turn and walk home (to the right)
      const X0 = -7020 + i * 205, tu = 12.6 + i * 0.12, tw = 13.3 + i * 0.1;
      const up = io(t, 12.2 + i * 0.08, 12.6 + i * 0.08);
      facing = t < tu ? [1, -1, -1, 1, -1][i] : turn(t, tu, [1, -1, -1, 1, -1][i], 1, 0.5);
      X = X0 + 118 * Math.max(0, t - tw);
      P = camelPose(t, c, X, { amp: K.clamp((t - tw) / 0.5), graze: 1 - up });
    } else if (t < 34) {
      // dusk: into the pen at the edge of the town; they stand
      const ta = 16.5 + i * 0.28;
      X = PENX[i] - 118 * Math.max(0, ta - t); facing = 1;
      const amp = t < ta - 0.4 ? 1 : K.clamp((ta - t) / 0.4);
      P = camelPose(t, c, X, { amp, graze: 0.25 * io(t, ta + 0.6, ta + 1.6) });
      if (i === 2) facing = turn(t, 18.2, 1, -1, 0.5);
    } else {
      // night: lying down in the pen
      X = PENX[i]; facing = [1, -1, 1, 1, -1][i];
      P = camelPose(t, c, X, { couch: 1, graze: 0 });
      P.neck = [0.03, -0.04 + 0.02 * Math.sin(t * 0.5 + c.ph)]; P.head = 0.08 + 0.04 * Math.sin(t * 0.4 + c.ph); P.chew = 0.008 * Math.sin(t * 4 + c.ph);
    }
    return { c, X, Y, facing, P };
  });
}
function herdItems(cam, P, t) {
  return herd(t).map((h) => ({ Y: h.Y, f: () => {
    const [x, y, z] = K.proj(cam, h.X, h.Y, 1), s = CH * z * h.c.sc;
    if (x < -1.3 * s || x > W + 1.3 * s) return;
    if (h.P.kF < 0.5) castShadow(cam.ctx, x, y, s, P, 1, 0.5);
    camel(cam.ctx, x, y, s, h.facing, h.P, light(P), 1, h.c.col);
    const amp = h.P.bob;
    if (Math.abs(amp) > 0.004 && P.dust > 0.05) for (let k = 0; k < 2; k++) { const ta = Math.floor(t / 0.6) * 0.6 - k * 0.6, u = (t - ta) / 1.1; if (u > 0 && u < 1) K.puff(cam.ctx, x - h.facing * (0.3 - 0.5 * ((k + Math.floor(t / 0.6) + h.c.i) % 2)) * s, y - 6 * z - 18 * u * z, (12 + 24 * u) * z, '#ead2a8', 0.26 * (1 - u), k + h.c.i); }
  } }));
}

// ------------------------------------------------------------------ ‘Uqbah (exterior shots)
function uqbah(t) {
  const a = { who: 'U', X: -7420, Y: GY + 24, facing: 1, look: LK.U, sc: 1 };
  let hn = [0.17, -0.55], hf = REST[0], lean = 0, head = breathe(t);
  if (t < 6.6) {
    // watching over the grazing herd, leaning on his staff; he looks along the herd
    head = 0.03 * Math.sin(t * 0.5) + breathe(t);
    hn = [0.17, -0.56 + 0.01 * Math.sin(t * 0.9)];
  } else if (t < 10.8) {
    a.facing = -1; a.X = -6400 + 4 * 185 + 330 - 112 * (t - 6.6); walk(a, 112 * (t - 6.6), 0.06);
    const wave = pulse(t, 8.4, 8.7, 9.3, 9.6);
    a.pose.hands[0] = mixP(a.pose.hands[0], [0.2, -0.86 + 0.03 * Math.sin((t - 8.6) * 9)], wave);
    return a;
  } else if (t < 14.8) {
    // he raises his staff and calls them home; then walks behind them
    a.X = -7330; a.look = t < 12.0 || t > 12.95 ? LK.U : LK_U0;
    const raise = pulse(t, 12.0, 12.25, 12.65, 12.95);
    hn = mixP([0.17, -0.56], [0.22, -0.98], raise);
    head = -0.06 * raise + breathe(t);
    if (raise > 0.02) a.draw = (ctx, cam, m) => { const h = handScr(m, 1), s = m.s; ctx.save(); ctx.strokeStyle = LK.U.staff; ctx.lineWidth = Math.max(2, s * 0.016); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(h[0] - s * 0.05, h[1] + s * 0.3); ctx.lineTo(h[0] + s * 0.06, h[1] - s * 0.32); ctx.stroke(); ctx.restore(); };
    if (t > 13.6) { a.X = -7330 + 118 * (t - 13.6); walk(a, 118 * (t - 13.6), 0.05); return a; }
  } else if (t < 34) {
    // dusk: behind the herd into the pen; he lays the rail across the gate; he goes on alone into the town
    a.Y = GY + 40;
    if (t < 16.9) { a.X = PEN.x0 - 120 - 118 * Math.max(0, 16.9 - t); walk(a, 118 * t, 0.05); return a; }
    a.X = PEN.x0 - 120; a.look = LK_U0;
    const lift = io(t, 17.0, 17.35), lay = io(t, 17.35, 17.8);
    hn = mixP(mixP(REST[1], [0.18, -0.36], lift), [0.36, -0.7], lay); hf = mixP(mixP(REST[0], [0.12, -0.4], lift), [0.3, -0.66], lay);
    lean = 0.25 * lift * (1 - lay) + 0.06 * lay; head = 0.1 * lift + breathe(t);
    a.rail = lift > 0 ? { lift, lay } : null;
    if (t > 17.95) {
      a.X = PEN.x0 - 120 + 135 * (t - 17.95); a.Y = GY + 40 + 60 * K.clamp((t - 17.95) / 0.6);
      walk(a, 135 * (t - 17.95), 0.05); a.rail = { lift: 1, lay: 1, done: true }; return a;
    }
  }
  a.pose = K.standPose({ lean, hands: [hf, hn], headTilt: head });
  return a;
}
// the lane at dusk: ‘Uqbah (no staff) and ‘Umar walking a few steps ahead of him
function laneU(t) {
  const a = { who: 'U', X: 40, Y: GY + 18, facing: 1, look: LK_U0, sc: 1 };
  if (t < 35.6) { a.X = 40 + 120 * (t - 34.6); walk(a, 120 * (t - 34.6), 0.04); return a; }
  a.X = 160;
  const chest = pulse(t, 35.4, 35.8, 37.0, 37.4), nod = 0.06 * pulse(t, 36.1, 36.3, 36.4, 36.6) + 0.06 * pulse(t, 36.7, 36.9, 37.0, 37.2);
  const up = io(t, 37.6, 38.0), back = pulse(t, 41.5, 41.75, 42.5, 42.75), nod2 = 0.07 * pulse(t, 42.9, 43.1, 43.2, 43.4) + 0.07 * pulse(t, 43.4, 43.6, 43.7, 43.9);
  const hn = mixP(REST[1], CHEST, chest), hf = REST[0];
  a.facing = back > 0.5 ? -1 : 1;
  a.pose = K.standPose({ lean: 0.02 * chest, hands: [hf, hn], headTilt: 0.04 * chest + nod - 0.07 * up * (1 - back) + nod2 + breathe(t) });
  return a;
}
function laneUmar(t) {
  const a = { who: 'UM', X: 330, Y: GY + 8, facing: 1, look: LK.UM, sc: 1.08 };
  if (t < 37.4) { a.X = 330 + 110 * (t - 34.6); walk(a, 110 * (t - 34.6), 0.03); return a; }
  a.X = 330 + 110 * 2.8;
  a.facing = turn(t, 37.4, 1, -1, 0.35);
  const open = pulse(t, 37.8, 38.1, 39.6, 39.9), point = pulse(t, 40.7, 41.0, 41.8, 42.1), open2 = pulse(t, 42.1, 42.4, 43.4, 43.7);
  let hn = mixP(REST[1], [0.3, -0.6 + 0.012 * Math.sin((t - 38) * 4)], open);
  hn = mixP(hn, [0.3, -0.62], open2);
  hn = mixP(hn, [0.44, -0.88], point);
  a.pose = K.standPose({ lean: 0.03 * open, hands: [REST[0], hn], headTilt: 0.03 * open - 0.05 * point + breathe(t, 1) });
  return a;
}

// ------------------------------------------------------------------ the exterior set
function world(ctx, cam, t, P, items, o = {}) {
  sky(ctx, cam, t, P);
  K.drawLayer(ctx, cam, A.far1, 0); K.haze(ctx, cam.hy - 180 * cam.z, 170, P.hazeC, P.hazeA);
  K.drawLayer(ctx, cam, A.far2, 0); K.haze(ctx, cam.hy - 80 * cam.z, 120, P.hazeC, P.hazeA * 0.8);
  { const oa = K.clamp((cam.x + 4600) / 900); if (oa > 0.01) { ctx.save(); ctx.globalAlpha = oa; K.drawLayer(ctx, cam, A.oasis, 0); ctx.restore(); } }
  if (P.win > 0.05 && cam.x > -4600) {
    const zp = 1 + (cam.z - 1) * OP;
    for (const [u, v, k] of OWIN) for (const ox of [0, OW, -OW]) {
      if (k > P.win) continue;
      const x = cam.cx + (A.oasis.x0 + u + ox - cam.x * OP) * zp, y = cam.hy + (A.oasis.y0 + v) * zp;
      if (x < -20 || x > W + 20) continue;
      ctx.fillStyle = K.rgba('#ffd08a', 0.85 * P.win); ctx.fillRect(x - 2 * zp, y - 3 * zp, 4 * zp, 6 * zp); K.glow(ctx, x, y, 14 * zp, '#ffb860', 0.4 * P.win);
    }
  }
  mist(ctx, cam, t, P);
  { const [sx, sy, z] = K.proj(cam, DUNE.X0, FB + 6 - A.dune.height, 1); if (sx < W && sx + A.dune.width * z > 0) ctx.drawImage(A.dune, sx, sy, A.dune.width * z, A.dune.height * z); }
  const S = A.row, [sx, sy, z] = K.proj(cam, S.X0, S.Y0, 1);
  if (sx < W && sx + S.w * z > 0) ctx.drawImage(S.c, sx, sy, S.w * z, S.h * z);
  K.drawLayer(ctx, cam, { variants: [A.earth], p: 1, x0: -1200, y0: FB - 4, tile: true }, 0);
  const gb = K.proj(cam, 0, FB + 555, 1)[1];
  if (gb < H) { ctx.fillStyle = '#b4966a'; ctx.fillRect(0, gb, W, H - gb); }
  const yb = K.proj(cam, 0, FB - 4, 1)[1], ao = ctx.createLinearGradient(0, yb - 4, 0, yb + 40 * cam.z); ao.addColorStop(0, K.rgba('#2a1608', 0.35)); ao.addColorStop(1, K.rgba('#2a1608', 0));
  ctx.fillStyle = ao; ctx.fillRect(0, yb - 4, W, 44 * cam.z + 4);
  doorLamps(ctx, cam, t, P);
  const list = [...items];
  ACACIAS.forEach((p, i) => list.push({ Y: p[1], f: () => acacia(ctx, cam, t, p, i) }));
  EDGE_PALMS.forEach((p, i) => list.push({ Y: p[1], f: () => edgePalm(ctx, cam, t, p, i) }));
  for (const s of STONES) list.push({ Y: s[1], f: () => stone(ctx, cam, s) });
  if (cam.x > -4400 && cam.x < 200) {
    list.push({ Y: PEN.yB, f: () => fence(ctx, cam, PEN.x0, PEN.x1, PEN.yB, PEN.hB, 701) });
    list.push({ Y: PEN.yF, f: () => { fence(ctx, cam, PEN.x0 + 40, PEN.x1, PEN.yF, PEN.hF, 711); A.gate = gatePosts(ctx, cam); } });
  }
  list.sort((p, q) => p.Y - q.Y);
  A.gate = null;
  for (const it of list) it.f();
  if (o.rail && A.gate) o.rail(ctx, cam);
  finish(ctx, cam, t, P, o);
  if (o.birds) birds(ctx, t, o.birds[0], o.birds[1], o.birds[2], o.birds[3], o.birds[4], o.birds[5] ?? 1);
}
// the rail across the gate: lying open on the ground by the front post, lifted, laid on the two posts
function railFn(U, t) {
  return (ctx, cam) => {
    const g = A.gate; if (!g) return;
    const z = cam.z, groundA = K.proj(cam, PEN.x0 - 40, PEN.yF + 30, 1), groundB = K.proj(cam, PEN.x0 - 260, PEN.yF + 50, 1);
    const R = U && U.rail;
    if (!R) { railDraw(ctx, [groundA[0], groundA[1] - 4 * z], [groundB[0], groundB[1] - 4 * z], z); return; }
    if (R.done) { railDraw(ctx, g.tb, g.tf, z); return; }
    const hA = handScr(U, 1), held = [hA[0] + 30 * z, hA[1] - 10 * z], far = [hA[0] + 290 * z, hA[1] - 70 * z];
    const p0 = mixP(mixP([groundA[0], groundA[1] - 4 * z], held, R.lift), g.tf, R.lay), p1 = mixP(mixP([groundB[0], groundB[1] - 4 * z], far, R.lift), g.tb, R.lay);
    railDraw(ctx, p0, p1, z);
  };
}

// ------------------------------------------------------------------ the courtyard of the saying (its own set): evening, a lamp in a niche
const CP = { top: '#18224a', mid: '#3a4478', low: '#a07890', hor: '#e0a888', wall: '#d2ae84', wallD: '#a8865e', floor: '#b8986e', floorD: '#9c7e58',
  rim: '#ffc882', rimA: 0.75, key: '#ffd8a8', keyA: 0.22 };
const CW2 = 2200, CHT = 900, BASIN = { X: -300, Y: GY + 8 }, NICHE = { X: -640, Y: -560 }, MAT = { x0: 30, x1: 400 };
function paintCourt() {
  const [c, x] = K.mk(CW2 * PS, CHT * PS);
  x.setTransform(PS, 0, 0, PS, 0, 0);
  const L = (X) => X + CW2 / 2, top = 250, base = CHT;
  // palm crowns behind the wall
  for (let i = 0; i < 9; i++) palmShape(x, 80 + i * 260 + K.rnd(i, 901) * 90, top + 120, 300 + K.rnd(i, 902) * 120, (K.rnd(i, 903) - 0.5) * 60, K.shade('#3e5a34', (K.rnd(i, 904) - 0.5) * 0.2), '#5a4a38');
  // the plastered wall
  const g = x.createLinearGradient(0, top, 0, base); g.addColorStop(0, CP.wallD); g.addColorStop(1, CP.wall);
  x.fillStyle = g; x.fillRect(0, top, CW2, base - top);
  for (let k = 0; k < (CW2 * (base - top)) / 260; k++) K.dab(x, K.rnd(k, 911) * CW2, top + K.rnd(k, 912) * (base - top), 16 + K.rnd(k, 913) * 60, 3 + K.rnd(k, 914) * 7, (K.rnd(k, 915) - 0.5) * 0.3, K.shade(CP.wall, (K.rnd(k, 916) - 0.5) * 0.16), 0.3, k + 9100, 3);
  x.fillStyle = K.shade(CP.wall, 0.12); x.fillRect(0, top - 14, CW2, 16);
  x.fillStyle = '#6a4a2c'; for (let u = 20; u < CW2; u += 52) x.fillRect(u, top + 6, 12, 9);
  // the niche with its lamp ledge
  const nx = L(NICHE.X), ny = base + NICHE.Y;
  x.fillStyle = '#5a3c26'; x.beginPath(); x.moveTo(nx - 46, ny + 60); x.lineTo(nx - 46, ny - 30); x.quadraticCurveTo(nx - 46, ny - 80, nx, ny - 96); x.quadraticCurveTo(nx + 46, ny - 80, nx + 46, ny - 30); x.lineTo(nx + 46, ny + 60); x.closePath(); x.fill();
  x.fillStyle = K.shade(CP.wall, 0.15); x.fillRect(nx - 58, ny + 58, 116, 10);
  // a wooden door, shut, at the far right (one door only)
  const dx = L(820);
  x.fillStyle = '#3a2618'; x.beginPath(); x.roundRect(dx - 70, base - 330, 140, 330, [10, 10, 0, 0]); x.fill();
  x.fillStyle = '#7a5434'; x.fillRect(dx - 62, base - 320, 58, 320); x.fillRect(dx + 4, base - 320, 58, 320);
  x.fillStyle = '#5a3a22'; for (const yy of [base - 260, base - 120]) x.fillRect(dx - 62, yy, 124, 10);
  // a low bench of stone along the wall (left), a big water jar by the basin
  x.fillStyle = K.shade(CP.wall, -0.18); x.fillRect(L(-1000), base - 70, 420, 70); x.fillStyle = K.shade(CP.wall, 0.06); x.fillRect(L(-1006), base - 76, 432, 10);
  x.fillStyle = 'rgba(30,16,8,0.2)'; x.fillRect(0, base - 30, CW2, 30);
  return { c, X0: -CW2 / 2, Y0: GY - CHT, w: CW2, h: CHT };
}
function jar(ctx, x, y, s) {
  ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), x - s * 0.5, y - s * 0.06, s, s * 0.12); ctx.restore();
  const g = ctx.createLinearGradient(x - s * 0.4, 0, x + s * 0.4, 0); g.addColorStop(0, '#7a4228'); g.addColorStop(0.45, '#b8683e'); g.addColorStop(1, '#6a3820');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - s * 0.14, y); ctx.bezierCurveTo(x - s * 0.46, y - s * 0.2, x - s * 0.42, y - s * 0.7, x - s * 0.16, y - s * 0.82);
  ctx.lineTo(x - s * 0.17, y - s * 0.95); ctx.lineTo(x + s * 0.17, y - s * 0.95); ctx.lineTo(x + s * 0.16, y - s * 0.82); ctx.bezierCurveTo(x + s * 0.42, y - s * 0.7, x + s * 0.46, y - s * 0.2, x + s * 0.14, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#8a4c2c'; ctx.fillRect(x - s * 0.2, y - s * 1.0, s * 0.4, s * 0.07);
}
// the ewer (ibriq): base at (x, y), height h, tilt (radians, + = spout down to the right) ; returns the spout tip
function ewer(ctx, x, y, h, tilt = 0, col = '#a86a3c', flip = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(flip, 1); ctx.rotate(tilt);
  const g = ctx.createLinearGradient(-h * 0.3, 0, h * 0.3, 0); g.addColorStop(0, K.shade(col, -0.3)); g.addColorStop(0.45, K.shade(col, 0.15)); g.addColorStop(1, K.shade(col, -0.35));
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-h * 0.16, 0); ctx.bezierCurveTo(-h * 0.38, -h * 0.12, -h * 0.36, -h * 0.5, -h * 0.12, -h * 0.62);
  ctx.lineTo(-h * 0.1, -h * 0.86); ctx.lineTo(h * 0.1, -h * 0.86); ctx.lineTo(h * 0.12, -h * 0.62); ctx.bezierCurveTo(h * 0.36, -h * 0.5, h * 0.38, -h * 0.12, h * 0.16, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.shade(col, -0.2); ctx.fillRect(-h * 0.13, -h * 0.92, h * 0.26, h * 0.08);
  // the spout (curving up and out to the right) and the handle (left)
  ctx.strokeStyle = K.shade(col, -0.1); ctx.lineCap = 'round'; ctx.lineWidth = h * 0.07;
  ctx.beginPath(); ctx.moveTo(h * 0.26, -h * 0.3); ctx.quadraticCurveTo(h * 0.5, -h * 0.4, h * 0.6, -h * 0.72); ctx.stroke();
  ctx.lineWidth = h * 0.05; ctx.strokeStyle = K.shade(col, -0.3);
  ctx.beginPath(); ctx.moveTo(-h * 0.1, -h * 0.8); ctx.quadraticCurveTo(-h * 0.5, -h * 0.78, -h * 0.3, -h * 0.3); ctx.stroke();
  ctx.fillStyle = K.rgba('#fff0d8', 0.22); ctx.beginPath(); ctx.ellipse(h * 0.08, -h * 0.32, h * 0.05, h * 0.18, 0.2, 0, K.TAU); ctx.fill();
  ctx.restore();
  const c = Math.cos(tilt), s = Math.sin(tilt), sp = [h * 0.6, -h * 0.72];
  return [x + flip * (sp[0] * c - sp[1] * s), y + sp[0] * s + sp[1] * c];
}
function stream(ctx, a, b, w, t, a0 = 0.6) {
  // a falling stream of water from a to b (a soft curve), with bright flowing dashes
  const mx = (a[0] + b[0]) / 2 + (b[0] - a[0]) * 0.15, my = Math.min(a[1], b[1]) + Math.abs(b[1] - a[1]) * 0.2;
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = K.rgba('#cfe6f2', 0.35 * a0); ctx.lineWidth = w * 1.8; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(mx, my, b[0], b[1]); ctx.stroke();
  ctx.strokeStyle = K.rgba('#eef8ff', 0.7 * a0); ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(mx, my, b[0], b[1]); ctx.stroke();
  ctx.setLineDash([w * 1.6, w * 2.6]); ctx.lineDashOffset = -t * w * 22;
  ctx.strokeStyle = K.rgba('#ffffff', 0.85 * a0); ctx.lineWidth = w * 0.4; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(mx, my, b[0], b[1]); ctx.stroke();
  ctx.setLineDash([]); ctx.restore();
}
function splash(ctx, t, x, y, r, seed, a0 = 1) {
  K.emit(t, { rate: 30, life: 0.5, seed }, (i, age, u, rr) => {
    const ang = -Math.PI / 2 + (rr(0) - 0.5) * 2.4, sp = r * (1.6 + 1.6 * rr(1)), px = x + Math.cos(ang) * sp * age * 2, py = y + Math.sin(ang) * sp * age * 2 + 900 * age * age * (r / 60);
    ctx.fillStyle = K.rgba('#eaf6fc', 0.8 * (1 - u) * a0); ctx.beginPath(); ctx.arc(px, py, Math.max(1, r * 0.05 * (1 - 0.5 * u)), 0, K.TAU); ctx.fill();
  });
}
function drips(ctx, t, x, y, len, r, seed, a0 = 1) {
  K.emit(t, { rate: 7, life: 0.55, seed }, (i, age, u, rr) => {
    const px = x + (rr(0) - 0.5) * r * 3, py = y + len * u * u;
    ctx.fillStyle = K.rgba('#e6f4fa', 0.85 * (1 - u * 0.6) * a0); ctx.beginPath(); ctx.ellipse(px, py, Math.max(1, r * 0.06), Math.max(1.5, r * 0.1), 0, 0, K.TAU); ctx.fill();
  });
}
// the man of the saying, in the courtyard (world X; ground GY)
// timeline: 19.0-23.6 first ablution (kneeling at the basin) · 23.6 to the mat, the prayer to 34.6 · 44.2-50.2 the thorough ablution ·
// 50.2- he sits back by the basin
const PR = { X: 110 };
const EARS = [[0.05, -0.9], [0.08, -0.9]], CHEST2 = [[0.08, -0.62], [0.1, -0.63]], KNEES = [[0.1, -0.3], [0.12, -0.31]];
function standPray(tk, fold, ruku, tb) {
  let hf = mixP(REST[0], EARS[0], tk), hn = mixP(REST[1], EARS[1], tk);
  hf = mixP(hf, CHEST2[0], fold * (1 - tk)); hn = mixP(hn, CHEST2[1], fold * (1 - tk));
  hf = mixP(hf, KNEES[0], ruku); hn = mixP(hn, KNEES[1], ruku);
  return K.standPose({ lean: 1.2 * ruku, hands: [hf, hn], headTilt: -0.04 * tk + 0.12 * ruku + 0.07 * fold * (1 - ruku) + breathe(tb) });
}
function sujud(t, a, b) {
  if (t < a + 0.6) { const p = K.prostratePose(K.lerp(0.45, 1, io(t, a, a + 0.6))); p.neck = 0.25; return p; }
  if (t < b) { const p = K.prostratePose(1); p.neck = 0.25; return p; }
  const up = io(t, b, b + 0.5); const p = K.prostratePose(1 - up); p.neck = 0.25 * (1 - up); return p;
}
const sitP = (t) => K.kneelPose({ lean: 0.04, hands: [[0.11, -0.2], [0.13, -0.19]], headTilt: 0.12 + breathe(t) });
const TK = 25.0, RK = 28.6, RU = 29.7, SJ1 = 30.3, SU1 = 31.6, SJ2 = 32.5, SU2 = 34.0;
function prayPose(t) {
  if (t < TK) return K.standPose({ hands: REST, headTilt: 0.08 + breathe(t) });
  if (t < SJ1) {
    const tk = pulse(t, TK, TK + 0.3, TK + 0.55, TK + 0.9), fold = io(t, TK + 0.55, TK + 0.9) * (1 - io(t, RK, RK + 0.3));
    const ruku = io(t, RK, RK + 0.5) * (1 - io(t, RU, RU + 0.45));
    return standPray(tk, fold, ruku, t);
  }
  if (t < SU1 + 0.5) return sujud(t, SJ1, SU1);
  if (t < SJ2) return sitP(t);
  if (t < SU2 + 0.5) return sujud(t, SJ2, SU2);
  return sitP(t);
}
function saying(t) {
  const a = { who: 'WD', X: -150, Y: GY + 14, facing: -1, look: LK.WD, sc: 1 };
  // kneeling at the basin, facing it (left)
  const kneel = (hands, lean = 0.12, head = 0.14) => K.kneelPose({ lean, hands, headTilt: head + breathe(t) });
  if (t < 23.6 || (t >= 44.2 && t < 50.2) || t < 1.0) {
    const tt = t < 1.0 ? 19.4 + 0.3 * t : t;
    let hands = [[0.2, -0.34], [0.22, -0.36]], lean = 0.14, head = 0.16;
    if (tt < 20.2 || (tt >= 44.2 && tt < 46.0)) { const r = Math.sin(tt * 7); hands = [[0.12, -0.52], [0.3 + 0.015 * r, -0.32 - 0.01 * r]]; lean = 0.16; head = 0.2; }
    else if (tt < 21.3) { const u = Math.sin((tt - 20.2) * 5.5); hands = [[0.06, -0.64 + 0.025 * u], [0.075, -0.65 + 0.025 * u]]; lean = 0.03; head = 0.04; }
    else if (tt >= 46.0 && tt < 48.0) {
      // the head wiped from the forehead back to the nape and the ears; then the forearm to the elbow
      const u = K.prog(tt, 46.0, 47.0), w2 = Math.sin(u * Math.PI);
      if (tt < 47.0) { hands = [[K.lerp(0.06, -0.1, u), -0.73 + 0.03 * w2], [K.lerp(0.075, -0.09, u), -0.74 + 0.03 * w2]]; lean = 0.03; head = 0.1; }
      else { const v = K.prog(tt, 47.0, 48.0); hands = [[0.16, -0.42], [K.lerp(0.18, 0.02, (Math.sin(v * K.TAU * 1.5 - 1.57) + 1) / 2), -0.46]]; lean = 0.08; head = 0.18; }
    } else { const v = Math.sin(tt * 6); hands = [[0.16, -0.42], [0.1 + 0.06 * v, -0.45]]; lean = 0.08; head = 0.18; }
    a.pose = kneel(hands, lean, head); a.pour = tt < 20.2 || (tt >= 44.2 && tt < 46.0);
    return a;
  }
  if (t < 34.6) {
    a.facing = 1;
    if (t < 24.7) {
      const u = K.prog(t, 23.6, 24.0);
      if (t < 24.0) { a.pose = K.kneelPose({ lean: K.lerp(0.12, 0.3, u), hands: [[0.2, -0.3], [0.22, -0.3]], headTilt: 0.1 }); a.facing = turn(t, 23.65, -1, 1, 0.3); return a; }
      a.X = K.lerp(-150, PR.X, K.prog(t, 24.0, 24.7)); a.Y = K.lerp(GY + 14, GY + 10, K.prog(t, 24.0, 24.7)); walk(a, (PR.X + 150) * K.prog(t, 24.0, 24.7), 0.04); return a;
    }
    a.X = PR.X; a.Y = GY + 10; a.pose = prayPose(t); return a;
  }
  // sitting back by the basin after the ablution: hands on his knees, head lowered
  a.X = -150; a.facing = -1;
  const settle = io(t, 50.2, 51.2), dry = pulse(t, 50.2, 50.4, 51.0, 51.3);
  const r = Math.sin(t * 8) * dry;
  a.pose = K.kneelPose({ lean: K.lerp(0.12, 0.03, settle), hands: [[K.lerp(0.2, 0.11, settle) + 0.01 * r, K.lerp(-0.36, -0.2, settle)], [K.lerp(0.22, 0.13, settle) - 0.01 * r, K.lerp(-0.38, -0.19, settle)]], headTilt: K.lerp(0.16, 0.2, settle) + breathe(t) });
  return a;
}
const CPL = { shadowL: 0.3, dir: -1, shadowA: 0.42 };
function courtLight(P) { return { dir: -1, rim: CP.rim, rimA: CP.rimA, key: CP.key, keyA: CP.keyA, amb: '#3a2a50', ambA: 0.12, shadow: '#24182a', tex: 0.12 }; }
function court(ctx, cam, t, o = {}) {
  const hz = cam.hy - 380 * cam.z;
  const g = ctx.createLinearGradient(0, hz - 900, 0, hz + 200); g.addColorStop(0, CP.top); g.addColorStop(0.55, CP.mid); g.addColorStop(0.85, CP.low); g.addColorStop(1, CP.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  K.stars(ctx, t, { n: 90, y0: 0, y1: Math.max(10, hz - 300), a: 0.5, seed: 41 });
  const S = A.court, [sx, sy, z] = K.proj(cam, S.X0, S.Y0, 1);
  ctx.drawImage(S.c, sx, sy, S.w * z, S.h * z);
  // the floor of packed earth and flagstones
  const fy = K.proj(cam, 0, GY - 2, 1)[1];
  const fg = ctx.createLinearGradient(0, fy, 0, H); fg.addColorStop(0, CP.floorD); fg.addColorStop(1, CP.floor);
  ctx.fillStyle = fg; ctx.fillRect(0, fy, W, H - fy);
  for (let r = 0; r < 7; r++) { const yy = K.proj(cam, 0, GY + 8 + r * r * 14, 1)[1]; ctx.strokeStyle = K.rgba('#5a4026', 0.18); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(W, yy); ctx.stroke();
    for (let k = -8; k < 9; k++) { const p = K.proj(cam, k * 170 + (r % 2) * 85, GY + 8 + r * r * 14, 1), q = K.proj(cam, k * 170 + (r % 2) * 85, GY + 8 + (r + 1) * (r + 1) * 14, 1); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); } }
  // the lamp in the niche (a small flame and its warm light on the wall)
  const [lx, ly, lz] = K.proj(cam, NICHE.X, GY + NICHE.Y + 40, 1), fl = 0.9 + 0.06 * Math.sin(t * 7) + 0.04 * Math.sin(t * 13);
  K.glow(ctx, lx, ly - 30 * lz, 420 * lz, '#ffb060', 0.36 * fl);
  ctx.fillStyle = '#8a5a2a'; ctx.beginPath(); ctx.ellipse(lx, ly, 22 * lz, 8 * lz, 0, 0, K.TAU); ctx.fill();
  const fh = (18 + 3 * Math.sin(t * 9)) * lz;
  ctx.fillStyle = '#ffe7a8'; ctx.beginPath(); ctx.moveTo(lx + 10 * lz, ly - 4 * lz); ctx.quadraticCurveTo(lx + 14 * lz, ly - 4 * lz - fh * 1.3, lx + 18 * lz, ly - 4 * lz); ctx.closePath(); ctx.fill();
  K.glow(ctx, lx + 14 * lz, ly - 12 * lz, 70 * lz, '#ffc870', 0.8 * fl);
  // the mat, the basin, the jar
  const list = [];
  list.push({ Y: GY - 30, f: () => {
    const a = K.proj(cam, MAT.x0, GY + 40, 1), b = K.proj(cam, MAT.x1, GY + 40, 1), a2 = K.proj(cam, MAT.x0 + 24, GY - 24, 1), b2 = K.proj(cam, MAT.x1 + 24, GY - 24, 1);
    ctx.fillStyle = '#c9a463'; poly(ctx, [a, b, b2, a2]); ctx.fill();
    ctx.strokeStyle = K.rgba('#8a6a3a', 0.6); ctx.lineWidth = Math.max(1, 1.6 * a[2]); for (let k = 1; k < 14; k++) { const u = k / 14; ctx.beginPath(); ctx.moveTo(K.lerp(a[0], b[0], u), a[1]); ctx.lineTo(K.lerp(a2[0], b2[0], u), a2[1]); ctx.stroke(); }
    ctx.strokeStyle = '#7a3a2a'; ctx.lineWidth = Math.max(1.5, 4 * a[2]); poly(ctx, [a, b, b2, a2]); ctx.stroke();
  } });
  list.push({ Y: BASIN.Y, f: () => {
    const [x, y, zz] = K.proj(cam, BASIN.X, BASIN.Y, 1), w = 120 * zz, h = 54 * zz;
    ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), x - w * 1.3, y - 10 * zz, w * 2.6, 24 * zz); ctx.restore();
    const gg = ctx.createLinearGradient(x - w, 0, x + w, 0); gg.addColorStop(0, '#9a8466'); gg.addColorStop(0.45, '#c8b08a'); gg.addColorStop(1, '#8a7458');
    ctx.fillStyle = gg; ctx.fillRect(x - w, y - h, 2 * w, h);
    ctx.fillStyle = '#d8c4a0'; ctx.beginPath(); ctx.ellipse(x, y - h, w, w * 0.16, 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = '#4e7c8e'; ctx.beginPath(); ctx.ellipse(x, y - h, w * 0.86, w * 0.11, 0, 0, K.TAU); ctx.fill();
    for (let i = 0; i < 3; i++) { const u = (t * 0.6 + i / 3) % 1; ctx.strokeStyle = K.rgba('#e8f4f6', 0.4 * (1 - u)); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(x + 20 * zz, y - h, w * 0.7 * u, w * 0.09 * u, 0, 0, K.TAU); ctx.stroke(); }
    jar(ctx, x - w - 70 * zz, y + 6 * zz, 190 * zz);
  } });
  if (o.ewerOnRim !== false) list.push({ Y: BASIN.Y + 1, f: () => { const [x, y, zz] = K.proj(cam, BASIN.X + 60, BASIN.Y, 1); ewer(ctx, x, y - 54 * zz, 70 * zz); } });
  if (o.man) {
    const m = o.man;
    list.push({ Y: m.Y, f: () => {
      man(ctx, cam, m, CPL);
      if (m.pour && m.sx != null) {
        // the ewer in his far hand tilted over the near hand, the water running into the basin
        const hf = handScr(m, 0), hnn = handScr(m, 1), sp = ewer(ctx, hf[0], hf[1] + 14 * cam.z, 58 * cam.z, 1.0, '#a86a3c', m.facing);
        stream(ctx, sp, [hnn[0], hnn[1] - 4 * cam.z], 4 * cam.z, t, 0.8);
        drips(ctx, t, hnn[0], hnn[1], 60 * cam.z, 20 * cam.z, 31);
      }
    } });
  }
  if (o.items) list.push(...o.items);
  list.sort((p, q) => p.Y - q.Y);
  // the man's light comes from the lamp side
  for (const it of list) it.f();
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = 0.28; ctx.fillStyle = '#8a8ac0'; ctx.fillRect(0, 0, W, H); ctx.restore();
  K.motes(ctx, t, { n: 14, y0: 300, y1: 1500, col: '#ffe0b0', a: 0.18, r: [1, 2.4], rise: 5, seed: 47 });
}
// light for the man in the courtyard (man() calls light(P) when a.light is missing: give it explicitly)
function sayingItem(t) { const m = saying(t); m.light = courtLight(); return m; }

// ------------------------------------------------------------------ close shots of the ablution (screen space)
// a tapered tube with an outline (a darker, slightly wider pass under it)
function limb(ctx, pts, ws, col, line, g = null) {
  ctx.fillStyle = line; tube(ctx, pts, ws.map((w) => w + 0.012));
  ctx.fillStyle = g || col; tube(ctx, pts, ws);
}
// a hand seen from the thumb side (profile): wrist at the origin, the fingers along +x, unit = hand length (px = s).
// o: {curl 0..1 (fingers bend towards the palm), up (palm up: mirrored), grip (a fist round a handle), spread}
function handP(ctx, x, y, s, ang, skin, o = {}) {
  const curl = o.grip ? 1.15 : (o.curl ?? 0.1), up = o.up ? -1 : 1, line = K.shade(skin, -0.42);
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s * up);
  const lit = (c, k = 0) => { const g = ctx.createLinearGradient(0, -0.16 * up, 0, 0.16 * up); g.addColorStop(0, K.shade(c, 0.16 + k)); g.addColorStop(1, K.shade(c, -0.18 + k)); return g; };
  const finger = (f) => {
    // centre line from the knuckle, three segments bending by curl
    const L = [0.44, 0.48, 0.44, 0.35][f], k0 = [0.47, -0.035 + f * 0.022], segs = [0.44, 0.31, 0.25];
    let p = k0, a = (o.spread || 0) * (f - 1.5) * 0.4 + 0.02 * f;
    const pts = [p];
    for (let k = 0; k < 3; k++) { a += curl * [0.75, 0.85, 0.7][k]; p = [p[0] + Math.cos(a) * L * segs[k], p[1] + Math.sin(a) * L * segs[k]]; pts.push(p); }
    return pts;
  };
  // far fingers (little, ring, middle) a little darker, then the palm, the index, the thumb
  for (const f of [3, 2, 1]) { const pts = finger(f), w = [0.05, 0.052, 0.054][f - 1]; limb(ctx, pts, [w, w * 0.95, w * 0.9, w * 0.82], null, line, lit(skin, -0.06 * f)); }
  limb(ctx, [[0, 0.0], [0.2, -0.01], [0.38, -0.005], [0.5, 0.0]], [0.12, 0.14, 0.145, 0.13], null, line, lit(skin));
  ctx.strokeStyle = K.rgba(K.shade(skin, -0.4), 0.35); ctx.lineWidth = 0.01; ctx.beginPath(); ctx.moveTo(0.42, -0.11); ctx.quadraticCurveTo(0.5, -0.135, 0.56, -0.1); ctx.stroke();
  const fi = finger(0); limb(ctx, fi, [0.058, 0.055, 0.05, 0.044], null, line, lit(skin, 0.03));
  // creases at the joints and the nail
  ctx.strokeStyle = K.rgba(K.shade(skin, -0.45), 0.4); ctx.lineWidth = 0.008;
  for (const k of [1, 2]) { const q = fi[k], q2 = fi[k + 1], d = Math.atan2(q2[1] - q[1], q2[0] - q[0]); ctx.beginPath(); ctx.moveTo(q[0] + Math.sin(d) * 0.045, q[1] - Math.cos(d) * 0.045); ctx.lineTo(q[0] + Math.sin(d) * 0.015, q[1] - Math.cos(d) * 0.015); ctx.stroke(); }
  { const q = fi[3], q2 = fi[2], d = Math.atan2(q[1] - q2[1], q[0] - q2[0]); ctx.fillStyle = K.rgba('#f8e2d0', 0.75); ctx.beginPath(); ctx.ellipse(q[0] - Math.cos(d) * 0.035 + Math.sin(d) * 0.022, q[1] - Math.sin(d) * 0.035 - Math.cos(d) * 0.022, 0.03, 0.016, d, 0, K.TAU); ctx.fill(); }
  // the thumb, on the near side, lying along the index (or round the handle in a grip)
  const tb = o.grip ? [[0.08, 0.05], [0.26, 0.0], [0.4, -0.04], [0.5, -0.02]] : [[0.08, 0.05], [0.24, 0.1], [0.38, 0.11], [0.5, 0.1]];
  limb(ctx, tb, [0.07, 0.06, 0.05, 0.044], null, line, lit(skin, 0.06));
  { const q = tb[3]; ctx.fillStyle = K.rgba('#f8e2d0', 0.7); ctx.beginPath(); ctx.ellipse(q[0] - 0.02, q[1] - 0.018, 0.028, 0.015, 0, 0, K.TAU); ctx.fill(); }
  ctx.restore();
}
// forearm (elbow e -> wrist w, screen px) with the sleeve rolled above the elbow, then the hand continuing from the wrist
function armHand(ctx, e, w, s, skin, sleeve, o = {}) {
  const d = Math.atan2(w[1] - e[1], w[0] - e[0]), L = Math.hypot(w[0] - e[0], w[1] - e[1]), line = K.shade(skin, -0.42);
  ctx.save(); ctx.translate(e[0], e[1]); ctx.rotate(d); ctx.scale(1, o.up ? -1 : 1);
  const g = ctx.createLinearGradient(0, -s * 0.2, 0, s * 0.2); g.addColorStop(0, K.shade(skin, 0.12)); g.addColorStop(1, K.shade(skin, -0.22));
  ctx.save(); ctx.scale(s, s); limb(ctx, [[0, 0], [L / s * 0.5, -0.01], [L / s, 0]], [0.2, 0.17, 0.125], null, line, null); ctx.restore();
  ctx.fillStyle = g; ctx.save(); ctx.scale(s, s); tube(ctx, [[0, 0], [L / s * 0.5, -0.01], [L / s, 0]], [0.2, 0.17, 0.125]); ctx.restore();
  if (sleeve) {
    // the rolled sleeve: a soft roll of cloth over the elbow, the sleeve going on out of frame
    ctx.fillStyle = K.shade(sleeve, -0.2); ctx.beginPath(); ctx.roundRect(-s * 1.2, -s * 0.27, s * 1.15, s * 0.54, s * 0.2); ctx.fill();
    ctx.fillStyle = sleeve; ctx.beginPath(); ctx.ellipse(-s * 0.02, 0, s * 0.11, s * 0.26, 0, 0, K.TAU); ctx.fill();
    ctx.strokeStyle = K.rgba('#000000', 0.22); ctx.lineWidth = s * 0.012; ctx.beginPath(); ctx.ellipse(-s * 0.02, 0, s * 0.09, s * 0.22, 0, -1.2, 1.2); ctx.stroke();
  }
  ctx.restore();
  handP(ctx, w[0], w[1], s, d + (o.bend || 0) * (o.up ? -1 : 1), skin, o);
}
// the softened courtyard behind a close shot: the set rendered small and blurred, darker at the edges, the lamp's warmth
function closeBack(ctx, t, X, Y, z, yS) {
  LOX.setTransform(1, 0, 0, 1, 0, 0); LOX.globalAlpha = 1; LOX.globalCompositeOperation = 'source-over'; LOX.filter = 'none';
  LOX.save(); LOX.scale(0.5, 0.5);
  const cam = camA(LOX, X, z, yS, Y); court(LOX, cam, t, { ewerOnRim: false });
  LOX.restore();
  ctx.save(); ctx.filter = 'blur(12px)'; ctx.drawImage(LO, -40, -40, W + 80, H + 80); ctx.restore();
  ctx.fillStyle = 'rgba(18,14,40,0.42)'; ctx.fillRect(0, 0, W, H);
  const g = ctx.createRadialGradient(W / 2, H * 0.55, 200, W / 2, H * 0.55, 1250); g.addColorStop(0, 'rgba(20,12,24,0)'); g.addColorStop(1, 'rgba(14,8,20,0.6)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 6; i++) { const bx = 120 + K.rnd(i, 801) * 840, by = 260 + K.rnd(i, 802) * 700; K.glow(ctx, bx + 10 * Math.sin(t * 0.3 + i), by, 60 + 50 * K.rnd(i, 803), '#ffc07a', 0.14 + 0.05 * Math.sin(t * 1.3 + i)); }
}
function basinRim(ctx, t, y) {
  ctx.fillStyle = '#9c8466'; ctx.beginPath(); ctx.ellipse(540, y + 40, 820, 230, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#c4ac86'; ctx.beginPath(); ctx.ellipse(540, y, 820, 210, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#3e6a7c'; ctx.beginPath(); ctx.ellipse(540, y + 18, 730, 170, 0, 0, K.TAU); ctx.fill();
  for (let i = 0; i < 4; i++) { const v = (t * 0.7 + i / 4) % 1; ctx.strokeStyle = K.rgba('#e8f4f6', 0.4 * (1 - v)); ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(580, y + 10, 520 * v, 110 * v, 0, 0, K.TAU); ctx.stroke(); }
}
function waterSheet(ctx, x, y, rx, ry, rot, t) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = K.rgba('#9ccbe0', 0.18); ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.rgba('#e8f8ff', 0.5); ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(x, y, rx * 0.8, ry * 0.6, rot, Math.PI * 1.1 + 0.3 * Math.sin(t * 3), Math.PI * 1.7 + 0.3 * Math.sin(t * 3)); ctx.stroke();
  ctx.restore();
}
// the far hand holding the ewer from the top left; returns the spout tip
function ewerHeld(ctx, t, base, h, tilt, flip = 1) {
  const skin = K.shade(LK.WD.skin, -0.08), c = Math.cos(tilt), s = Math.sin(tilt);
  // the handle's outer point (local -0.42h, -0.6h) rotated
  const lx = -0.42 * h, ly = -0.6 * h, hx = base[0] + flip * (lx * c - ly * s), hy = base[1] + lx * s + ly * c;
  const sp = ewer(ctx, base[0], base[1], h, tilt, '#a86a3c', flip);
  armHand(ctx, [hx - flip * h * 1.6, hy - h * 0.55], [hx - flip * h * 0.3, hy - h * 0.06], h * 0.55, skin, K.shade(LK.WD.robe, -0.1), { grip: true, bend: flip > 0 ? 0.5 : -0.5 });
  return sp;
}
// insert A: the water from the ewer over the near hand (palm up, cupped), rubbed; in the thorough ablution the fingers
// of both hands are worked through each other under the water
function insHands(ctx, t, t0, o = {}) {
  const u = t - t0, push = 1 + 0.03 * u;
  closeBack(ctx, t, BASIN.X - 40, GY - 60, 2.4, 1500);
  ctx.save(); ctx.translate(W / 2, H * 0.58); ctx.scale(push, push); ctx.translate(-W / 2, -H * 0.58);
  basinRim(ctx, t, 1640);
  const skin = LK.WD.skin, rub = Math.sin(u * 6.5);
  const sp = ewerHeld(ctx, t, [250 + 8 * Math.sin(u * 1.3), 880], 300, 0.9);
  let hit;
  if (!o.interlace) {
    const wr = [790 + 16 * rub, 1150 - 8 * rub];
    armHand(ctx, [1240, 1420], wr, 330, skin, LK.WD.robe, { up: true, curl: 0.42, bend: 0.25 + 0.08 * rub });
    hit = [wr[0] - 150, wr[1] - 30];
  } else {
    const wr = [820 + 22 * rub, 1160], wl = [250 - 22 * rub, 1200];
    armHand(ctx, [-160, 1460], wl, 310, K.shade(skin, -0.05), LK.WD.robe, { curl: 0.2, bend: -0.2, spread: 0.6 });
    armHand(ctx, [1240, 1440], wr, 320, skin, LK.WD.robe, { curl: 0.2, bend: 0.2, spread: 0.6 });
    hit = [560, 1120];
  }
  stream(ctx, sp, hit, 16, t, 0.95);
  splash(ctx, t, hit[0], hit[1], 80, 41);
  waterSheet(ctx, hit[0] + 40, hit[1] + 20, 150, 40, 0.1, t);
  drips(ctx, t, hit[0] - 120, hit[1] + 80, 420, 140, 43);
  drips(ctx, t, hit[0] + 60, hit[1] + 100, 380, 100, 44);
  ctx.restore();
}
// insert C: the forearm under the water (sloping down to the elbow so the water runs to it); the other hand runs up to the elbow
function insArm(ctx, t, t0, o = {}) {
  const u = t - t0, push = 1 + 0.025 * u;
  closeBack(ctx, t, BASIN.X + 80, GY - 160, 2.2, 1400);
  ctx.save(); ctx.translate(W / 2, H * 0.58); ctx.scale(push, push); ctx.translate(-W / 2, -H * 0.58);
  basinRim(ctx, t, 1720);
  const skin = LK.WD.skin, e = [170, 1250 - (o.high ? 60 : 0)], w = [830, 1010];
  armHand(ctx, e, w, 300, skin, LK.WD.robe, { curl: 0.15, bend: -0.1 });
  // the water poured at the wrist runs down the arm and drips from the elbow
  const sp = ewerHeld(ctx, t, [590, 640], 270, 0.9);
  const hit = [w[0] - 50, w[1] - 40];
  stream(ctx, sp, hit, 14, t, 0.95);
  splash(ctx, t, hit[0], hit[1], 60, 51);
  // the water running down along the top of the arm to the elbow: a thin bright film with moving glints
  ctx.save(); ctx.lineCap = 'round'; ctx.globalCompositeOperation = 'lighter';
  const ang = Math.atan2(e[1] - w[1], e[0] - w[0]), nx = Math.sin(ang) * 46, ny = -Math.cos(ang) * 46;
  ctx.strokeStyle = K.rgba('#9ccbe0', 0.22); ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(hit[0] - nx * 0.2, hit[1] - ny * 0.2); ctx.lineTo(e[0] + 40 + nx, e[1] - 30 + ny); ctx.stroke();
  ctx.setLineDash([14, 70]); ctx.lineDashOffset = -t * 300; ctx.strokeStyle = K.rgba('#f0faff', 0.7); ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(hit[0] - nx * 0.2, hit[1] - ny * 0.2); ctx.lineTo(e[0] + 40 + nx, e[1] - 30 + ny); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
  // the other hand slides from the wrist up to the elbow and back, wrapped over the arm (its arm comes from below)
  const v = (Math.sin(u * 3.4 - 1.57) + 1) / 2, along = mixP(w, e, 0.2 + 0.62 * v);
  armHand(ctx, [along[0] + 360, along[1] + 760], [along[0] + 40, along[1] + 120], 250, K.shade(skin, -0.04), LK.WD.robe, { curl: 0.8, bend: 0.55 });
  drips(ctx, t, e[0] + 20, e[1] + 70, 420, 50, 53);
  drips(ctx, t, (e[0] + w[0]) / 2, (e[1] + w[1]) / 2 + 60, 380, 120, 54);
  ctx.restore();
}
// insert D: the foot on the stone step, the water poured over it, the hand working over the toes (or round the ankle)
function insFoot(ctx, t, t0, o = {}) {
  const u = t - t0, push = 1 + 0.025 * u;
  closeBack(ctx, t, BASIN.X - 140, GY - 20, 2.6, 1300);
  ctx.save(); ctx.translate(W / 2, H * 0.6); ctx.scale(push, push); ctx.translate(-W / 2, -H * 0.6);
  // the stone step, wet
  const sg = ctx.createLinearGradient(0, 1300, 0, 1500); sg.addColorStop(0, '#c2aa84'); sg.addColorStop(1, '#8e7656');
  ctx.fillStyle = sg; ctx.fillRect(-60, 1300, W + 120, 760); ctx.fillStyle = '#d4bc94'; ctx.fillRect(-60, 1290, W + 120, 22);
  ctx.fillStyle = K.rgba('#3e6a7c', 0.45); ctx.beginPath(); ctx.ellipse(600, 1318, 460, 24, 0, 0, K.TAU); ctx.fill();
  const skin = K.shade(LK.WD.skin, -0.03), line = K.shade(skin, -0.42);
  // the shin (trousers rolled up below the knee), the foot in profile, toes to the right
  const g = ctx.createLinearGradient(300, 0, 480, 0); g.addColorStop(0, K.shade(skin, -0.2)); g.addColorStop(0.55, K.shade(skin, 0.1)); g.addColorStop(1, K.shade(skin, -0.12));
  const footPath = () => {
    ctx.beginPath(); ctx.moveTo(326, 120); ctx.lineTo(462, 120); ctx.quadraticCurveTo(470, 380, 452, 600); ctx.quadraticCurveTo(455, 900, 472, 1060);
    ctx.quadraticCurveTo(600, 1130, 800, 1210); ctx.quadraticCurveTo(905, 1238, 906, 1278); ctx.quadraticCurveTo(904, 1302, 870, 1304);
    ctx.lineTo(330, 1304); ctx.quadraticCurveTo(268, 1290, 280, 1200); ctx.quadraticCurveTo(300, 1110, 312, 1000); ctx.closePath();
  };
  ctx.strokeStyle = line; ctx.lineWidth = 5; footPath(); ctx.stroke(); ctx.fillStyle = g; footPath(); ctx.fill();
  // the trouser rolled up to the knee (out of frame above) and the robe's hem tucked
  ctx.fillStyle = K.shade(LK.WD.trousers, 0.1); ctx.beginPath(); ctx.roundRect(290, -60, 210, 250, 50); ctx.fill();
  ctx.fillStyle = K.shade(LK.WD.trousers, 0.25); ctx.beginPath(); ctx.ellipse(395, 180, 112, 38, 0.04, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.rgba('#000000', 0.25); ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(395, 180, 100, 30, 0.04, 0.2, Math.PI - 0.2); ctx.stroke();
  ctx.fillStyle = K.rgba('#ffffff', 0.12); ctx.beginPath(); ctx.ellipse(408, 1090, 34, 28, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.rgba(line, 0.5); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(330, 1240); ctx.quadraticCurveTo(560, 1262, 760, 1270); ctx.stroke();
  for (let k = 4; k >= 0; k--) { const tx = 892 - k * 30, ty = 1278 - k * 7, r = 25 - k * 3; ctx.fillStyle = K.shade(skin, 0.06 - k * 0.04); ctx.strokeStyle = line; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(tx, ty, r, r * 0.82, 0, 0, K.TAU); ctx.fill(); ctx.stroke();
    if (k === 0) { ctx.fillStyle = K.rgba('#f8e2d0', 0.7); ctx.beginPath(); ctx.ellipse(tx + 6, ty - 9, 11, 7, 0.3, 0, K.TAU); ctx.fill(); } }
  ctx.fillStyle = 'rgba(30,16,8,0.3)'; ctx.fillRect(300, 1300, 620, 14);
  // the hand working over the top of the foot and between the toes, or round the ankle
  const v = Math.sin(u * 7), hp = o.ankle ? [470 + 26 * v, 1010 - 18 * v] : [690 + 55 * v, 1160 - 14 * v];
  armHand(ctx, [hp[0] + 520, hp[1] - 620], [hp[0] + 150, hp[1] - 120], 260, K.shade(LK.WD.skin, -0.05), LK.WD.robe, { curl: 0.6, bend: 0.35 });
  // water from the ewer (held from the top right)
  const hit = o.ankle ? [450, 960] : [610, 1120];
  const sp = ewerHeld(ctx, t, o.ankle ? [700, 520] : [880, 560], 250, 0.9, -1);
  stream(ctx, sp, hit, 14, t, 0.95);
  splash(ctx, t, hit[0], hit[1], 60, 61);
  waterSheet(ctx, hit[0] + 50, hit[1] + 60, 150, 40, 0.2, t);
  drips(ctx, t, 600, 1300, 300, 280, 62);
  ctx.restore();
}

function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H); [LO, LOX] = K.mk(W / 2, H / 2);
  [F.a, F.ax] = K.mk(900, 700); [F.b, F.bx] = K.mk(900, 700);
  A.clouds = paintClouds();
  paintFar(); paintOasis();
  A.row = paintRow(); A.earth = paintEarth(); A.court = paintCourt();
  A.dune = paintDunes(DUNE.w, 405, (k2) => K.clamp(1.15 - k2 * 0.9));
}

// ------------------------------------------------------------------ shots
const TOPC = [W / 2, 470];
// cover: the man of the saying kneels at the basin and pours water over his hand (the title over it)
function S0(ctx, t) {
  const cam = camA(ctx, -250 + 4 * t, 2.35, 1590); court(ctx, cam, 19.4 + 0.3 * t, { man: sayingItem(t) });
}
// morning on the open pasture: the camels graze among the acacias; ‘Uqbah with his staff
function S1(ctx, t) {
  const u = K.ease.inOutSine(K.prog(t, 1.0, 6.6)), cam = camA(ctx, K.lerp(-6900, -6830, u), K.lerp(0.62, 0.74, u), K.lerp(1660, 1580, u)), P = todAt(t);
  world(ctx, cam, t, P, [...herdItems(cam, P, t), actorItem(cam, P, uqbah(t))], { birds: [2.0, 9, 5, 900, 1, 0.9], sand: 0.25 });
}
// «فجاءت نوبتي»: he drives the herd out across the sand (tracking)
function S2(ctx, t) {
  const U = uqbah(t), cam = camA(ctx, U.X - 330, 1.0, 1540), P = todAt(t);
  world(ctx, cam, t, P, [...herdItems(cam, P, t), actorItem(cam, P, U)], { sand: 0.35 });
}
// «فروحتها بعشي»: afternoon to golden: his staff raised, the heads come up, they turn and walk home
function S3(ctx, t) {
  const cam = camA(ctx, kf(t, [[10.8, -6800], [13.0, -6760], [14.8, -6560]]), kf(t, [[10.8, 0.8], [14.8, 0.86]]), 1550), P = todAt(t);
  world(ctx, cam, t, P, [...herdItems(cam, P, t), actorItem(cam, P, uqbah(t))], { sand: 0.2, birds: [11.5, 8, 4, 780, -1, 0.8] });
}
// dusk at the edge of the town: into the pen; the rail across the gate; he goes on alone into the town
function S4(ctx, t) {
  const U = uqbah(t), cam = camA(ctx, kf(t, [[14.8, -2650], [17.0, -2380], [19.0, -2330]]), kf(t, [[14.8, 0.9], [17.0, 0.86], [19.0, 0.9]]), 1540), P = todAt(t);
  world(ctx, cam, t, P, [...herdItems(cam, P, t), actorItem(cam, P, U)], { rail: railFn(U, t) });
}
// the first saying: close shots of the ablution (hands, face, forearm, foot)
function S5a(ctx, t) { insHands(ctx, t, 19.0); }
function S5b(ctx, t) { const cam = camA(ctx, kf(t, [[20.2, -250], [21.3, -240]]), 2.1, 1560); court(ctx, cam, t, { man: sayingItem(t) }); }
function S5c(ctx, t) { insArm(ctx, t, 21.3); }
function S5d(ctx, t) { insFoot(ctx, t, 22.4); }
// «ثم يقوم فيصلي ركعتين،» he steps onto the mat; takbir; he stands in prayer
function S6(ctx, t) { const cam = camA(ctx, kf(t, [[23.6, 40], [27.2, 170]]), kf(t, [[23.6, 1.45], [27.2, 1.62]]), 1560); court(ctx, cam, t, { man: sayingItem(t) }); }
// «مقبل عليهما بقلبه ووجهه،» close: still, head lowered; bowing; prostration
function S7(ctx, t) { const cam = camA(ctx, kf(t, [[27.2, 190], [31.2, 240]]), kf(t, [[27.2, 2.3], [31.2, 2.15]]), 1600); court(ctx, cam, t, { man: sayingItem(t) }); }
// «إلا وجبت له الجنة»: wide, the quiet courtyard
function S8(ctx, t) { const cam = camA(ctx, kf(t, [[31.2, 60], [34.6, 20]]), kf(t, [[31.2, 1.12], [34.6, 1.02]]), 1580); court(ctx, cam, t, { man: sayingItem(t) }); }
// «ما أجود هذه،» · ‘Umar turns: «التي قبلها أجود،» · «إني قد رأيتك جئت آنفا،»
function S9(ctx, t) {
  const cam = camA(ctx, kf(t, [[34.6, 130], [36.6, 270], [37.8, 395], [44.2, 405]]), kf(t, [[34.6, 1.5], [36.6, 1.42], [37.8, 1.34], [44.2, 1.42]]), 1530), P = todAt(t);
  world(ctx, cam, t, P, [actorItem(cam, P, laneU(t)), actorItem(cam, P, laneUmar(t))], {});
}
// the thorough ablution: the fingers worked through each other, the head wiped, the arm to the elbow, the foot to the ankle
function S11a(ctx, t) { insHands(ctx, t, 44.2, { interlace: true }); }
function S11b(ctx, t) { const cam = camA(ctx, kf(t, [[46.0, -230], [48.0, -250]]), 2.0, 1580); court(ctx, cam, t, { man: sayingItem(t) }); }
function S11c(ctx, t) { insFoot(ctx, t, 48.0, { ankle: true }); }
// «ثم يقول: أشهد …» he sits back by the basin, hands on his knees, head lowered
function S12(ctx, t) { const cam = camA(ctx, kf(t, [[50.2, -200], [57.7, -180]]), kf(t, [[50.2, 1.55], [57.7, 1.75]]), 1580); court(ctx, cam, t, { man: sayingItem(t) }); }
// «إلا فتحت له أبواب الجنة الثمانية …»: night at the edge of the town, the camels lying in the pen; the pages
function S13(ctx, t) {
  const u = K.ease.inOutSine(K.prog(t, 57.7, 76.0)), cam = camA(ctx, K.lerp(-2160, -2000, u), K.lerp(1.12, 0.72, u), K.lerp(1520, 1560, u)), P = todAt(t);
  world(ctx, cam, t, P, herdItems(cam, P, t), { rail: railFn({ rail: { done: true } }, t) });
}
const SHOTS = [[0, S0, 0], [1.0, S1, 0.8], [6.6, S2, 0.6], [10.8, S3, 0.6], [14.8, S4, 0.7], [19.0, S5a, 0.5], [20.2, S5b, 0.3], [21.3, S5c, 0.3],
  [22.4, S5d, 0.3], [23.6, S6, 0.5], [27.2, S7, 0.5], [31.2, S8, 0.5], [34.6, S9, 0.7], [44.2, S11a, 0.6], [46.0, S11b, 0.3], [48.0, S11c, 0.3],
  [50.2, S12, 0.5], [57.7, S13, 0.8]];
function draw(ctx, t) {
  for (const k in HEAD) delete HEAD[k];
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][0]) i--;
  const nb = SHOTS[i + 1], pb = SHOTS[i];
  if (nb && nb[2] > 0 && t > nb[0] - nb[2] / 2) dissolve(ctx, t, pb[1], nb[1], K.prog(t, nb[0] - nb[2] / 2, nb[0] + nb[2] / 2));
  else if (i > 0 && pb[2] > 0 && t < pb[0] + pb[2] / 2) dissolve(ctx, t, SHOTS[i - 1][1], pb[1], K.prog(t, pb[0] - pb[2] / 2, pb[0] + pb[2] / 2));
  else pb[1](ctx, t);
  for (const k of ['c1', 'c2', 'c3', 'c4', 'c8', 'c9', 'c10']) ANCH[k] = TOPC;
  ANCH.c5 = HEAD.U ? [HEAD.U[0], Math.max(420, HEAD.U[1] - 30)] : TOPC;
  ANCH.c6 = ANCH.c7 = HEAD.UM ? [HEAD.UM[0], Math.max(420, HEAD.UM[1] - 30)] : TOPC;
}
function dissolve(ctx, t, Af, Bf, u) {
  Af(ctx, t);
  BUFX.setTransform(1, 0, 0, 1, 0, 0); BUFX.globalAlpha = 1; BUFX.globalCompositeOperation = 'source-over'; BUFX.filter = 'none';
  BUFX.clearRect(0, 0, W, H);
  Bf(BUFX, t);
  ctx.save(); ctx.globalAlpha = K.ease.inOutSine(u); ctx.drawImage(BUF, 0, 0); ctx.restore();
}
function labelAt(key) { return ANCH[key] || null; }

// ------------------------------------------------------------------ time map (pipeline/vo_retime.py)
// The voice-over needs more time on some lines: the shots play slower between those caption starts.
// Pairs [new time, old time]; the shots keep their old times, the captions and sounds (scene json) use the new ones.
const __TW = [[0.000, 0.000], [1.050, 1.050], [19.189, 19.000], [44.389, 44.200], [50.593, 50.200], [81.493, 81.100]];
let __TN = 0;
function __tw(t) {
  for (let i = 1; i < __TW.length; i++) if (t <= __TW[i][0]) {
    const [n0, o0] = __TW[i - 1], [n1, o1] = __TW[i];
    return n1 > n0 ? o0 + (t - n0) * (o1 - o0) / (n1 - n0) : o0;
  }
  return t - (__TW[__TW.length - 1][0] - __TW[__TW.length - 1][1]);
}
function __twDraw(ctx, t, K) { __TN = t; return draw(ctx, __tw(t), K); }

export default {
  style: 'story_camels', setup, draw: __twDraw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 860 }, hookBias: 0.1,
  endRegion: { top: 230, bottom: 1130 }, endBias: 0.22,
  scrim: 0.42, vignette: 0.45, grain: 0.045,
};
