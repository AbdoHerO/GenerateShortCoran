// h10948 «من سبح الله في دبر كل صلاة ثلاثا وثلاثين، وحمد الله ثلاثا وثلاثين، وكبر الله ثلاثا وثلاثين، فتلك تسعة وتسعون، وقال: تمام
// المائة: لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير غفرت خطاياه وإن كانت مثل زبد البحر» (Abu Hurayrah;
// Muslim 597) : STORY EPISODE for a SAYING (everyday situations, no named people, no claimed historical event). Built only from
// the hadith and its HadeethEnc explanation: «من قال بعد انقضاء الصلاة المفروضة: ثلاثًا وثلاثين مرة …» · «وتكملة العدد مئة» ·
// «ولو كانت كثيرة مثل الرغوة البيضاء التي تعلو البحر عند تموُّجِه وهيجانِه» (+ benefit «استحباب هذا الذِّكر بعد الصَّلوات المفروضة»).
// One day in a small town by the sea:
//   0  cover: close on a man's right hand raised before his chest after the prayer, the thumb on the joints of his fingers,
//      counting (the title over it)
//   1  hook + the narrator line: the town by the sea at noon, the mosque's minaret, boats, the surf (NO figure while the
//      narrator names Abu Hurayrah and the Messenger of Allah ﷺ)
//   2  «من سبح الله في دبر كل صلاة ثلاثا وثلاثين،» (captions of the saying are attached to no figure): inside the mosque the
//      prayer has ended: the men of the row rise and go; he stays seated and raises his right hand (the row's front, and
//      whoever led the prayer, are never in the frame; nobody stands before the men)
//   3  «وحمد الله ثلاثا وثلاثين،» close: the thumb moves over the joints; a small counter shows ٣٣ when a set is complete
//      (only the numbers the hadith states: ٣٣ · ٣٣ · ٣٣ · ٩٩ · ١٠٠)
//   4  «وكبر الله ثلاثا وثلاثين،» an old man seated by a pillar, facing the other way, counts on his fingers too
//   5  «فتلك تسعة وتسعون،» wide: the quiet hall, men seated apart in different places; the three ٣٣ become ٩٩
//   6  «وقال: تمام المائة:» close: one more; ٩٩ → ١٠٠; the hand comes down
//   7  «لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير» he rises and goes out into his day: the quay,
//      two fishermen mending a net; he greets them, sits down with them and takes up the net
//   8  «غفرت خطاياه وإن كانت مثل زبد البحر».» the hadith's own comparison, nothing else: the sea, rough under the wind, its
//      white foam washing up the sand, then the whole shore white with it (no light, no sign: the foam stays; nothing is
//      shown for the forgiveness, which is Allah's)
//   9  golden hour to dusk: he walks back along the wet sand towards the mosque for the next prayer; the hadith pages.
// Never the Prophet ﷺ in any form; nothing for Allah; nothing of the unseen; faceless adult men only (the close shots never
// show a head). No text here: every string comes from render_data; the counter draws only Arabic-Indic digits.
// The man = teal-green robe, white turban, black beard; the old man = cream robe, white head-cloth, white beard.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX, LO, LOX;
const ANCH = {}, A = {}, HEAD = {};

// ------------------------------------------------------------------ characters
const LK = {
  M: { skin: '#c39672', beard: '#1c140e', robe: '#2f6a5e', wrap: '#f6f1e6', wrapStyle: 'turban', trousers: '#24443c' },
  O: { skin: '#b88a66', beard: '#ece6da', robe: '#ddd2bc', robe2: '#8a6e4e', cloak: true, wrap: '#f8f4ea', wrapStyle: 'ghutra', trousers: '#6a5a48' },
  R1: { skin: '#a87a58', beard: '#2a1e16', robe: '#8a5a3a', wrap: '#ece4d2', wrapStyle: 'cap', trousers: '#4a3428' },
  R2: { skin: '#bd9070', beard: '#5a4a3a', robe: '#5a6a80', wrap: '#efe6d2', wrapStyle: 'turban', trousers: '#3a4250' },
  E: { skin: '#b4865f', beard: '#3a2a1e', robe: '#7a4a5a', wrap: '#f4efe4', wrapStyle: 'cap', trousers: '#44383a' },
  F1: { skin: '#9c6e4c', beard: '#2c241e', robe: '#c8b48e', wrap: '#e8e0d0', wrapStyle: 'cap', trousers: '#6a5a40', rolled: true },
  F2: { skin: '#a87a56', beard: '#8a8378', robe: '#4e6c7e', wrap: '#ddd6c6', wrapStyle: 'ghutra', trousers: '#3a3e44', rolled: true },
};

// ------------------------------------------------------------------ time of day (exteriors)
const BASEP = { top: '#3f74ba', mid: '#8cb6de', low: '#dde8ec', hor: '#eef0e4', sea: '#3a8aa6', seaFar: '#9cc6d4', seaNear: '#1f6a86', sand: '#e2cfa6',
  sandD: '#c8b086', wet: '#a89470', grade: '#fff0d8', gradeA: 0.08, rim: '#fff0d0', rimA: 0.5, key: '#fff6e0', keyA: 0.22, dir: -1, shadowA: 0.42,
  shadowL: 0.6, glowC: '#ffe0a8', glowA: 0.05, sunSide: -1, cloudA: 0.7, cw: 0.1, night: 0, win: 0, star: 0, foamC: '#ffffff' };
const T_ = (o) => ({ ...BASEP, ...o });
const TOD = {
  noon: T_({}),
  after: T_({ top: '#4172b6', mid: '#93b8da', low: '#e8e6dc', hor: '#f4e8cc', sea: '#347e9c', seaFar: '#a4c4cc', grade: '#ffe8cc', gradeA: 0.1, rim: '#ffe0b0',
    rimA: 0.65, dir: 1, sunSide: 1, shadowL: 1.0, glowA: 0.08, cw: 0.25 }),
  late: T_({ top: '#3e64a8', mid: '#a0aac8', low: '#f0d8bc', hor: '#fad8a8', sea: '#2e6e8e', seaFar: '#c4b8b0', seaNear: '#1c5a76', sand: '#e6c89a', grade: '#ffd8ac',
    gradeA: 0.15, rim: '#ffc888', rimA: 0.8, key: '#ffe0b8', dir: 1, sunSide: 1, shadowL: 1.5, glowC: '#ffc070', glowA: 0.14, cw: 0.5 }),
  golden: T_({ top: '#3a5296', mid: '#b896a6', low: '#ffbe8c', hor: '#ffd49c', sea: '#3a6486', seaFar: '#e8b090', seaNear: '#24506e', sand: '#e8be8c', sandD: '#c49a6a',
    wet: '#9a7a5e', grade: '#ffcf9c', gradeA: 0.22, rim: '#ffb46c', rimA: 0.92, key: '#ffd6a8', dir: 1, sunSide: 1, shadowL: 1.8, glowC: '#ffb060', glowA: 0.22, cw: 0.8 }),
  sunset: T_({ top: '#283668', mid: '#7a6488', low: '#ec9478', hor: '#ffa868', sea: '#3a4e74', seaFar: '#e89a80', seaNear: '#1e3654', sand: '#d8a880', sandD: '#b08460',
    wet: '#7a6252', grade: '#e6a68a', gradeA: 0.3, rim: '#ff9e64', rimA: 0.75, key: '#ffb880', keyA: 0.14, dir: 1, sunSide: 1, shadowL: 0.9, glowC: '#ff9a58',
    glowA: 0.2, cw: 0.95, win: 0.5, night: 0.3 }),
  dusk: T_({ top: '#141c3e', mid: '#3a3c6a', low: '#8a6278', hor: '#c27c6a', sea: '#26304e', seaFar: '#8a6a80', seaNear: '#141c34', sand: '#9a8070', sandD: '#7a6458',
    wet: '#5a4a48', grade: '#8a94c4', gradeA: 0.4, rim: '#ffb070', rimA: 0.45, key: '#ffc890', keyA: 0.08, dir: 1, sunSide: 1, shadowL: 0.2, glowA: 0.05,
    cw: 0.9, win: 1, night: 1, star: 0.6 }),
};
function todAt(t) {
  return K.palAt(t, [[0, TOD.noon], [12, TOD.noon], [30, TOD.after], [36.5, TOD.after], [42, TOD.late], [46, TOD.golden], [53, TOD.sunset], [61, TOD.dusk]]);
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
  return { dir: o.dir ?? P.dir, rim: P.rim, rimA: P.rimA, key: P.key, keyA: P.keyA, amb: P.night > 0.3 ? '#2a3058' : '#2a2436',
    ambA: 0.05 + 0.12 * P.night, shadow: '#24182a', tex: 0.12 };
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
  K.figure(ctx, x, y, s, a.facing, a.pose, a.look, a.light || light(P), { shadowA: P.shadowA * al, alpha: al });
  HEAD[a.who] = [x + a.facing * 0.03 * s, y - (a.pose.mode === 'stand' ? 1.0 : 0.72) * s];
  if (a.counting) miniHand(ctx, a, a.counting);
  return a;
}
const walk = (a, dist, lean = 0.05) => { a.pose = K.walkPose(dist / (MH * (a.sc || 1)), { lean }); return a; };
const actorItem = (cam, P, a) => ({ Y: a.Y, f: () => { man(cam.ctx, cam, a, P); if (a.draw && (a.alpha ?? 1) > 0.01) a.draw(cam.ctx, cam, a, P); } });
function poly(x, pts) { x.beginPath(); pts.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); x.closePath(); }
// a small raised hand drawn over a figure's near hand in medium shots, the thumb ticking over the fingers (counting)
function miniHand(ctx, a, tick) {
  const h = handScr(a, 1), s = a.s * 0.1, f = a.facing, ph = tick.t / 0.34, k = Math.floor(ph) % 9, u = ph % 1;
  ctx.save(); ctx.translate(h[0] + f * s * 0.05, h[1] - s * 0.2); ctx.scale(f, 1);
  const skin = a.look.skin, line = K.shade(skin, -0.4);
  ctx.fillStyle = line; ctx.beginPath(); ctx.roundRect(-s * 0.32, -s * 0.2, s * 0.64, s * 0.62, s * 0.2); ctx.fill();
  ctx.fillStyle = skin; ctx.beginPath(); ctx.roundRect(-s * 0.28, -s * 0.16, s * 0.56, s * 0.54, s * 0.18); ctx.fill();
  for (let i = 0; i < 4; i++) {
    const fx = s * (0.2 - i * 0.135), bent = Math.floor(k / 3) === i ? 0.3 * Math.sin(Math.PI * Math.min(1, u * 2)) : 0, L = s * [0.5, 0.56, 0.52, 0.4][i] * (1 - bent);
    ctx.strokeStyle = line; ctx.lineCap = 'round'; ctx.lineWidth = s * 0.15; ctx.beginPath(); ctx.moveTo(fx, -s * 0.12); ctx.lineTo(fx + s * 0.02 * (1.5 - i), -s * 0.12 - L); ctx.stroke();
    ctx.strokeStyle = skin; ctx.lineWidth = s * 0.11; ctx.beginPath(); ctx.moveTo(fx, -s * 0.12); ctx.lineTo(fx + s * 0.02 * (1.5 - i), -s * 0.12 - L); ctx.stroke();
  }
  const fi = Math.floor(k / 3), seg = k % 3, tx = s * (0.2 - fi * 0.135), ty = -s * 0.12 - s * [0.5, 0.56, 0.52][fi] * [0.2, 0.5, 0.78][seg] * 0.85;
  const press = Math.sin(Math.PI * Math.min(1, u * 1.6));
  const tip = mixP([s * 0.36, s * 0.05], [tx + s * 0.03, ty + s * 0.04], 0.55 + 0.45 * press);
  ctx.strokeStyle = line; ctx.lineWidth = s * 0.17; ctx.beginPath(); ctx.moveTo(s * 0.26, s * 0.3); ctx.quadraticCurveTo(s * 0.46, s * 0.1, tip[0], tip[1]); ctx.stroke();
  ctx.strokeStyle = K.shade(skin, 0.08); ctx.lineWidth = s * 0.13; ctx.beginPath(); ctx.moveTo(s * 0.26, s * 0.3); ctx.quadraticCurveTo(s * 0.46, s * 0.1, tip[0], tip[1]); ctx.stroke();
  ctx.restore();
}

// ------------------------------------------------------------------ painting (setup)
function paintClouds() {
  const base = K.paintSky({ w: 2160, h: 900, seed: 91, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.2, y1: 0.85, cover: 0.3, col: '#c9cfdc', lit: '#ffffff', litBottom: 0.75, sx: 640, sy: 70, flat: false } });
  return [base, K.tint(base, '#ff9c70', 0.6, { lift: '#ff8a70', liftA: 0.14 })];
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
// a whitewashed house of the coast town
function house(x, x0, bw, bh, col, i, door) {
  x.fillStyle = col; x.fillRect(x0, -bh, bw, bh);
  for (let k = 0; k < (bw * bh) / 260; k++) K.dab(x, x0 + K.rnd(k + i * 991, 83) * bw, -K.rnd(k + i * 991, 84) * bh, 16 + K.rnd(k, 85) * 50, 3 + K.rnd(k, 86) * 6, (K.rnd(k, 87) - 0.5) * 0.3, K.shade(col, (K.rnd(k + i, 88) - 0.5) * 0.1), 0.3, k + i * 3000, 3);
  x.fillStyle = K.shade(col, 0.06); x.fillRect(x0 - 4, -bh - 10, bw + 8, 12);
  if (door != null) { x.fillStyle = '#2e5a72'; x.beginPath(); x.roundRect(door - 28, -150, 56, 150, [26, 26, 0, 0]); x.fill(); x.fillStyle = '#3e7090'; x.fillRect(door - 22, -140, 44, 140); }
  const nw = Math.floor((bw - 40) / 90);
  for (let k = 0; k < nw; k++) { const wx = x0 + 30 + k * 90 + K.rnd(i * 7 + k, 89) * 20; if (door != null && Math.abs(wx + 15 - door) < 60) continue; x.fillStyle = '#2e5a72'; x.fillRect(wx, -bh + 50, 30, 40); x.fillStyle = '#5e8aa4'; x.fillRect(wx + 4, -bh + 54, 22, 32); }
  x.fillStyle = 'rgba(20,24,40,0.14)'; x.fillRect(x0 + bw - 16, -bh, 16, bh);
}
function minaret(x, mx, base, col) {
  x.fillStyle = col; x.fillRect(mx - 34, base - 560, 68, 560);
  x.fillStyle = K.shade(col, -0.12); x.fillRect(mx + 14, base - 560, 20, 560);
  x.fillStyle = K.shade(col, 0.08); x.fillRect(mx - 50, base - 440, 100, 18); x.fillRect(mx - 46, base - 590, 92, 30);
  x.fillStyle = '#2e5a72'; for (const yy of [-300, -200, -520]) x.fillRect(mx - 9, base + yy, 18, 36);
  x.fillStyle = K.shade(col, 0.1); x.beginPath(); x.moveTo(mx - 40, base - 590); x.quadraticCurveTo(mx - 38, base - 660, mx, base - 690); x.quadraticCurveTo(mx + 38, base - 660, mx + 40, base - 590); x.closePath(); x.fill();
  x.strokeStyle = K.shade(col, -0.3); x.lineWidth = 4; x.beginPath(); x.moveTo(mx, base - 690); x.lineTo(mx, base - 730); x.stroke();
}
// the seafront (stage world X 1300 .. 4300): houses, the mosque with its minaret
const RW = { X0: 1300, X1: 4300, top: 820 }, MOSQUE = { x0: 2350, x1: 2950, mx: 2860 };
function paintRow() {
  const pad = 20, w = RW.X1 - RW.X0, top = RW.top;
  const [c, x] = K.mk((w + 2 * pad) * PS, (top + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, top * PS);
  const L = (X) => X - RW.X0;
  for (let i = 0; i < 14; i++) palmShape(x, 80 + i * 230 + K.rnd(i, 71) * 90, -160, 380 + K.rnd(i, 72) * 140, (K.rnd(i, 73) - 0.5) * 70, K.shade('#55783c', (K.rnd(i, 74) - 0.5) * 0.2), '#7a6448');
  let X = RW.X0 + 40, i = 0;
  while (X < RW.X1 - 40) {
    if (X >= MOSQUE.x0 - 10 && X < MOSQUE.x1) { X = MOSQUE.x1 + 10; continue; }
    let bw = 170 + K.rnd(i, 81) * 140; const bh = 200 + K.rnd(i, 82) * 130;
    if (X < MOSQUE.x0 && X + bw > MOSQUE.x0 - 10) bw = MOSQUE.x0 - 10 - X;
    if (X + bw > RW.X1 - 20) bw = RW.X1 - 20 - X;
    if (bw < 60) { X += 80; i++; continue; }
    house(x, L(X), bw, bh, ['#f2ece0', '#e8e0cc', '#f6f2e8', '#e4d8c0'][i % 4], i, bw > 150 && i % 2 === 0 ? L(X) + bw * 0.5 : null);
    X += bw + 6; i++;
  }
  // the mosque: a long wall with pointed-arched openings, a gate, the minaret at its right end
  const mc = '#efe6d4';
  minaret(x, L(MOSQUE.mx), 0, mc);
  x.fillStyle = mc; x.fillRect(L(MOSQUE.x0), -270, MOSQUE.x1 - MOSQUE.x0 - 60, 270);
  x.fillStyle = K.shade(mc, 0.06); for (let u = L(MOSQUE.x0) + 4; u < L(MOSQUE.x1) - 70; u += 40) { x.beginPath(); x.moveTo(u, -270); x.lineTo(u, -288); x.quadraticCurveTo(u + 12, -300, u + 24, -288); x.lineTo(u + 24, -270); x.closePath(); x.fill(); }
  for (let k = 0; k < 4; k++) { const ax = L(MOSQUE.x0) + 70 + k * 120; x.fillStyle = '#4a3a2e'; x.beginPath(); x.moveTo(ax - 32, 0); x.lineTo(ax - 32, -150); x.quadraticCurveTo(ax - 32, -200, ax, -214); x.quadraticCurveTo(ax + 32, -200, ax + 32, -150); x.lineTo(ax + 32, 0); x.closePath(); x.fill(); }
  return { c, X0: RW.X0 - pad, Y0: FB - top, w: w + 2 * pad, h: top + 6 };
}
// the far headland across the bay
function paintFar() {
  const r1 = K.paintRidge({ w: 2600, h: 420, seed: 93, top: 260, amp: 110, cells: 3, oct: 5, stops: [[0, '#a8a4a0'], [0.5, '#968e88'], [1, '#867e78']], paint: 0.6, rim: { col: '#fff0e0', a: 0.3, w: 2 } });
  A.far = r1.c;
}
const GW = 2400;
function paintSand() {
  const Hc = 560, [c, x] = K.mk(GW, Hc);
  const g = x.createLinearGradient(0, 0, 0, Hc); g.addColorStop(0, '#e0cca2'); g.addColorStop(1, '#cbb488');
  x.fillStyle = g; x.fillRect(0, 0, GW, Hc);
  for (let i = 0; i < 900; i++) {
    const cx = K.rnd(i, 91) * GW, cy = Math.pow(K.rnd(i, 92), 0.9) * Hc, L = (20 + K.rnd(i, 93) * 70) * (0.6 + cy / 400);
    for (const ox of [-GW, 0, GW]) K.dab(x, cx + ox, cy, L, 3 + cy / 140, 0, K.shade('#d8c49a', (K.rnd(i, 94) - 0.5) * 0.18), 0.25, i + 6100, 3);
  }
  for (let i = 0; i < 200; i++) { const cx = K.rnd(i, 95) * GW, cy = K.rnd(i, 96) * Hc, r = (1.5 + K.rnd(i, 97) * 3) * (0.6 + cy / 300); x.fillStyle = K.rgba('#8a7458', 0.25); x.beginPath(); x.ellipse(cx, cy, r * 1.3, r * 0.6, 0, 0, K.TAU); x.fill(); }
  // shells
  for (let i = 0; i < 40; i++) { const cx = K.rnd(i, 98) * GW, cy = 40 + K.rnd(i, 99) * 480; x.fillStyle = K.rgba('#f8efe0', 0.8); x.beginPath(); x.ellipse(cx, cy, 5, 3, 0.4, 0, K.TAU); x.fill(); }
  return c;
}

// ------------------------------------------------------------------ the sea (stage): horizon at world Y HZY, the water's edge at SHORE
const HZY = -420, SHORE = 214, QUAY = { x0: -200, x1: 1300, top: FB - 4 };
function sky(ctx, cam, t, P) {
  const hz = K.proj(cam, 0, HZY, 1)[1];
  const g = ctx.createLinearGradient(0, hz - 1500, 0, hz + 10);
  g.addColorStop(0, P.top); g.addColorStop(0.5, P.mid); g.addColorStop(0.85, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, hz + 12);
  if (P.star > 0.02) K.stars(ctx, t, { n: 150, y0: 0, y1: Math.max(10, hz - 300), a: P.star * 0.8, seed: 31 });
  // the sun stays out of frame: only a warm wash on its side
  if (P.glowA > 0.01) K.glow(ctx, P.sunSide > 0 ? W + 260 : -260, hz - 260, 1200, P.glowC, P.glowA * 1.5, 'lighter', 0.55);
  const y = hz - 1450, drift = -(t * 8 + cam.x * 0.02);
  for (const [i, a] of [[0, 1 - P.cw], [1, P.cw]]) {
    if (a * P.cloudA < 0.01) continue;
    ctx.save(); ctx.globalAlpha = Math.min(1, a) * P.cloudA * (1 - 0.6 * P.night);
    const c = A.clouds[i], cw = c.width;
    for (let x = ((drift % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(c, x, y, cw, c.height);
    ctx.restore();
  }
  // the headland across the bay
  const [hx, hy, hzp] = K.proj(cam, cam.x * 0.92 - 1300, HZY - 230, 0.08);
  ctx.save(); ctx.globalAlpha = 0.85; const fw = A.far.width * hzp; for (let x = hx - fw * Math.ceil((hx + 10) / fw); x < W; x += fw) ctx.drawImage(A.far, x, hz - 230 * hzp + 6, fw, A.far.height * hzp * 0.6); ctx.restore();
  K.haze(ctx, hz - 30, 60, P.hor, 0.5);
}
// rows of water between the horizon and the shore; whitecaps (more of them in rough water); boats
function sea(ctx, cam, t, P, rough = 0.3) {
  const hz = K.proj(cam, 0, HZY, 1)[1], ys = K.proj(cam, 0, SHORE, 1)[1], z = cam.z;
  const g = ctx.createLinearGradient(0, hz, 0, ys); g.addColorStop(0, P.seaFar); g.addColorStop(0.35, P.sea); g.addColorStop(1, P.seaNear);
  ctx.fillStyle = g; ctx.fillRect(0, hz, W, ys - hz + 2);
  const N = 30;
  for (let r = 0; r < N; r++) {
    const u = (r + 0.5) / N, Y = HZY + (SHORE - HZY) * Math.pow(u, 1.8), y = K.proj(cam, 0, Y, 1)[1], persp = 0.2 + 1.3 * u;
    const wy = (sx) => y + Math.sin(sx * 0.012 / persp + t * 1.3 + r * 1.7) * 3 * persp * z;
    ctx.strokeStyle = K.rgba('#e8f4f8', 0.06 + 0.12 * u); ctx.lineWidth = Math.max(1, (1 + 1.6 * u) * z); ctx.lineCap = 'round';
    for (let j = 0; j < 6; j++) {
      const id = r * 17 + j, c = ((K.rnd(id, 60) * (W + 400) - cam.x * persp * z * 0.5 + t * 10 * persp) % (W + 400) + W + 400) % (W + 400) - 200, L = (60 + 150 * K.rnd(id, 61)) * persp * z;
      ctx.beginPath(); for (let k = 0; k <= 6; k++) { const xx = c - L / 2 + (L * k) / 6; k ? ctx.lineTo(xx, wy(xx)) : ctx.moveTo(xx, wy(xx)); } ctx.stroke();
    }
    // whitecaps: foam on the crests, appearing and spreading, then settling
    const n = Math.round(3 + 14 * rough);
    for (let j = 0; j < n; j++) {
      const id = r * 41 + j, per = 3 + 3 * K.rnd(id, 70), ph = ((t + K.rnd(id, 71) * per) % per) / per, life = Math.sin(Math.PI * Math.min(1, ph * 1.4));
      if (life <= 0.02) continue;
      const cx = ((K.rnd(id, 72) * (W + 600) - cam.x * persp * z * 0.5 + t * 14 * persp) % (W + 600) + W + 600) % (W + 600) - 300;
      const L = (40 + 120 * K.rnd(id, 73)) * persp * z * (0.6 + 0.6 * ph);
      ctx.strokeStyle = K.rgba(P.foamC, (0.45 + 0.4 * u) * life * (0.5 + rough)); ctx.lineWidth = Math.max(1.2, (2 + 4 * u) * z);
      for (let k = 0; k < 3; k++) { const o = (K.rnd(id, 80 + k) - 0.5) * L, l = L * (0.3 + 0.4 * K.rnd(id, 90 + k)), x0 = cx + o, y0 = wy(x0) - 1.5 * persp * z; ctx.beginPath(); ctx.moveTo(x0 - l / 2, y0); ctx.quadraticCurveTo(x0, y0 - 2 * persp * z, x0 + l / 2, y0 + 1); ctx.stroke(); }
    }
  }
}
// the surf along the water's edge (beach part, X < x1): waves rise, break into foam that runs up the sand and slides back,
// leaving lacy lines; amount of foam grows with `rough`
function surf(ctx, cam, t, P, rough = 0.4, x1 = QUAY.x0) {
  const ys = K.proj(cam, 0, SHORE, 1)[1], z = cam.z, xr = Math.min(W + 20, K.proj(cam, x1, 0, 1)[0]);
  if (xr < -20) return;
  ctx.save(); ctx.beginPath(); ctx.rect(-20, 0, xr + 20, H); ctx.clip();
  // the wet sand band
  const wet = K.proj(cam, 0, SHORE + 70, 1)[1];
  const g = ctx.createLinearGradient(0, ys, 0, wet); g.addColorStop(0, P.wet); g.addColorStop(1, K.rgba(P.wet, 0));
  ctx.fillStyle = g; ctx.fillRect(0, ys - 2, W, wet - ys + 2);
  for (let w = 0; w < 3; w++) {
    const per = 5.2, ph = ((t + w * per / 3) % per) / per;
    // the breaking crest moving in, then the sheet of foam running up and back
    const run = ph < 0.35 ? 0 : ph < 0.7 ? K.ease.outCubic((ph - 0.35) / 0.35) : 1 - K.ease.inOutSine((ph - 0.7) / 0.3) * 0.85;
    const crestY = ph < 0.35 ? K.lerp(SHORE - 70, SHORE - 6, ph / 0.35) : SHORE - 6;
    const a = ph < 0.35 ? ph / 0.35 : 1 - Math.max(0, (ph - 0.8) / 0.2);
    if (ph < 0.4) {
      const cy = K.proj(cam, 0, crestY, 1)[1];
      ctx.strokeStyle = K.rgba(P.foamC, 0.8 * a); ctx.lineWidth = Math.max(2, 5 * z * (0.6 + rough));
      ctx.beginPath(); for (let sx = -20; sx <= W + 20; sx += 20) { const yy = cy + Math.sin(sx * 0.01 + w * 2 + t) * 4 * z; sx < 0 ? ctx.moveTo(sx, yy) : ctx.lineTo(sx, yy); } ctx.stroke();
    }
    const edgeY = K.proj(cam, 0, SHORE - 6 + 64 * run, 1)[1];
    if (ph >= 0.3) {
      // the foam sheet between the break line and the running edge: white, with lace (holes) and a bright scalloped edge
      ctx.fillStyle = K.rgba(P.foamC, (0.45 + 0.35 * rough) * a);
      ctx.beginPath(); ctx.moveTo(-20, ys - 6 * z);
      for (let sx = -20; sx <= W + 20; sx += 16) ctx.lineTo(sx, edgeY + Math.sin(sx * 0.02 + w * 3.1) * 8 * z + Math.sin(sx * 0.053 + w) * 5 * z);
      ctx.lineTo(W + 20, ys - 6 * z); ctx.closePath(); ctx.fill();
      ctx.fillStyle = K.rgba(P.wet, 0.55 * a);
      for (let k = 0; k < 60; k++) { const hx = K.rnd(k + w * 100, 5) * W, hy = K.lerp(ys, edgeY, K.rnd(k + w * 100, 6)), r = (4 + 10 * K.rnd(k + w * 100, 7)) * z; ctx.beginPath(); ctx.ellipse(hx + Math.sin(t + k) * 2, hy, r * 1.8, r * 0.5, 0, 0, K.TAU); ctx.fill(); }
      ctx.strokeStyle = K.rgba('#ffffff', 0.9 * a); ctx.lineWidth = Math.max(1.5, 3 * z);
      ctx.beginPath(); for (let sx = -20; sx <= W + 20; sx += 16) { const yy = edgeY + Math.sin(sx * 0.02 + w * 3.1) * 8 * z + Math.sin(sx * 0.053 + w) * 5 * z; sx < 0 ? ctx.moveTo(sx, yy) : ctx.lineTo(sx, yy); } ctx.stroke();
    }
  }
  ctx.restore();
}
function boat(ctx, cam, t, X, Y, s, col, i) {
  const [x, y, z] = K.proj(cam, X, Y, 1), L = s * z, bob = Math.sin(t * 1.3 + i) * 4 * z, rk = Math.sin(t * 1.1 + i * 2) * 0.03;
  if (x < -L || x > W + L) return;
  ctx.save(); ctx.translate(x, y + bob); ctx.rotate(rk);
  ctx.fillStyle = K.rgba('#0a2a3a', 0.25); ctx.beginPath(); ctx.ellipse(0, 6 * z, L * 0.55, 8 * z, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-L * 0.5, -L * 0.12); ctx.quadraticCurveTo(-L * 0.42, L * 0.02, -L * 0.25, L * 0.03); ctx.lineTo(L * 0.32, L * 0.03); ctx.quadraticCurveTo(L * 0.48, 0, L * 0.55, -L * 0.15); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.shade(col, 0.3); ctx.fillRect(-L * 0.48, -L * 0.13, L * 1.0, L * 0.025);
  ctx.strokeStyle = '#5a4026'; ctx.lineWidth = Math.max(1.5, 4 * z); ctx.beginPath(); ctx.moveTo(-L * 0.02, -L * 0.12); ctx.lineTo(-L * 0.02, -L * 0.62); ctx.stroke();
  ctx.fillStyle = '#efe6d2'; ctx.beginPath(); ctx.moveTo(-L * 0.01, -L * 0.6); ctx.quadraticCurveTo(L * 0.22 + Math.sin(t + i) * 4 * z, -L * 0.36, L * 0.25, -L * 0.17); ctx.lineTo(-L * 0.01, -L * 0.17); ctx.closePath(); ctx.fill();
  ctx.restore();
}
function grade(ctx, P) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.gradeA; ctx.fillStyle = P.grade; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function gulls(ctx, t, t0, dur, n, y0, dir = 1, sc = 1) {
  if (t < t0 || t > t0 + dur) return;
  for (let i = 0; i < n; i++) {
    const u = (t - t0 - i * 0.2) / dur; if (u < 0) continue;
    const x = dir < 0 ? K.lerp(W + 140, -160, u) - i * 40 * sc : K.lerp(-140, W + 160, u) + i * 40 * sc, y = y0 - 120 * u + 30 * Math.sin(u * 4 + i) + (i % 3) * 36 * sc;
    const f = Math.sin(t * 6 + i * 1.7), w = (16 + (i % 2) * 5) * sc;
    ctx.save(); ctx.strokeStyle = 'rgba(250,250,250,0.9)'; ctx.lineWidth = 3 * sc; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - w, y - f * 8 * sc); ctx.quadraticCurveTo(x - w * 0.4, y - 5 - f * 3 * sc, x, y); ctx.quadraticCurveTo(x + w * 0.4, y - 5 - f * 3 * sc, x + w, y - f * 8 * sc); ctx.stroke(); ctx.restore();
  }
}
// the quay: a stone edge above the water, nets, baskets, mooring posts
function quay(ctx, cam, t, P) {
  const [ax, ay, z] = K.proj(cam, QUAY.x0, QUAY.top, 1), [bx] = K.proj(cam, QUAY.x1, QUAY.top, 1);
  if (bx < -20 || ax > W + 20) return;
  const by = K.proj(cam, 0, SHORE + 6, 1)[1];
  ctx.fillStyle = '#b8a888'; ctx.fillRect(ax, ay, bx - ax, by - ay + 30 * z);
  ctx.strokeStyle = K.rgba('#5a4a36', 0.35); ctx.lineWidth = Math.max(1, 2 * z);
  for (let r = 0; r < 3; r++) { const yy = ay + (r + 1) * (by - ay) / 3; ctx.beginPath(); ctx.moveTo(ax, yy); ctx.lineTo(bx, yy); ctx.stroke(); for (let xx = ax + (r % 2) * 40 * z; xx < bx; xx += 80 * z) { ctx.beginPath(); ctx.moveTo(xx, yy - (by - ay) / 3); ctx.lineTo(xx, yy); ctx.stroke(); } }
  ctx.fillStyle = '#d6c8a8'; ctx.fillRect(ax, ay - 8 * z, bx - ax, 10 * z);
  for (const X of [QUAY.x0 + 160, QUAY.x0 + 700, QUAY.x0 + 1250]) { const [px, py, pz] = K.proj(cam, X, QUAY.top + 6, 1); ctx.fillStyle = '#5a4430'; ctx.fillRect(px - 9 * pz, py - 46 * pz, 18 * pz, 46 * pz); ctx.fillStyle = '#6e5640'; ctx.beginPath(); ctx.ellipse(px, py - 46 * pz, 12 * pz, 5 * pz, 0, 0, K.TAU); ctx.fill(); }
}
function basket(ctx, cam, X, Y, r) {
  const [x, y, z] = K.proj(cam, X, Y, 1), s = r * z;
  ctx.save(); ctx.globalAlpha = 0.3; ctx.drawImage(K.glowSprite('#000000'), x - s * 1.4, y - s * 0.2, s * 2.8, s * 0.4); ctx.restore();
  ctx.fillStyle = '#a07a44'; ctx.beginPath(); ctx.moveTo(x - s, y - s * 1.1); ctx.lineTo(x + s, y - s * 1.1); ctx.lineTo(x + s * 0.8, y); ctx.lineTo(x - s * 0.8, y); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#5a4020', 0.5); ctx.lineWidth = Math.max(1, 2 * z); for (let k = 1; k < 4; k++) { const yy = y - s * 1.1 * k / 4; ctx.beginPath(); ctx.moveTo(x - s * (0.8 + 0.2 * k / 4), yy); ctx.lineTo(x + s * (0.8 + 0.2 * k / 4), yy); ctx.stroke(); }
  ctx.fillStyle = '#8a6434'; ctx.beginPath(); ctx.ellipse(x, y - s * 1.1, s, s * 0.22, 0, 0, K.TAU); ctx.fill();
}
// the stage by the sea: sky, sea, the beach's surf, the quay with boats, the seafront houses and the mosque
function seaWorld(ctx, cam, t, P, items, o = {}) {
  sky(ctx, cam, t, P);
  sea(ctx, cam, t, P, o.rough ?? 0.3);
  [[200, SHORE - 60, 300, '#3e6e8e', 0], [700, SHORE - 120, 220, '#a8463a', 1], [-900, HZY + 140, 140, '#6a5a4a', 2], [1100, SHORE - 30, 280, '#2e5a6e', 3]].forEach((b) => boat(ctx, cam, t, b[0], b[1], b[2], b[3], b[4]));
  // the sand of the beach and the street
  K.drawLayer(ctx, cam, { variants: [A.sand], p: 1, x0: -1200, y0: SHORE - 2, tile: true }, 0);
  const gb = K.proj(cam, 0, SHORE + 556, 1)[1];
  if (gb < H) { ctx.fillStyle = '#cbb488'; ctx.fillRect(0, gb, W, H - gb); }
  surf(ctx, cam, t, P, o.rough ?? 0.4);
  quay(ctx, cam, t, P);
  const S = A.row, [sx, sy, z] = K.proj(cam, S.X0, S.Y0, 1);
  if (sx < W && sx + S.w * z > 0) ctx.drawImage(S.c, sx, sy, S.w * z, S.h * z);
  // lamps in the seafront windows at dusk
  if (P.win > 0.05) for (let k = 0; k < 18; k++) { const X = RW.X0 + 120 + k * 160, [lx, ly, lz] = K.proj(cam, X, FB - 160 - 60 * K.rnd(k, 3), 1); if (lx < -30 || lx > W + 30 || K.rnd(k, 4) > P.win) continue; ctx.fillStyle = K.rgba('#ffd890', 0.9 * P.win); ctx.fillRect(lx - 9 * lz, ly - 12 * lz, 18 * lz, 24 * lz); K.glow(ctx, lx, ly, 50 * lz, '#ffb860', 0.4 * P.win); }
  const list = [...items];
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  grade(ctx, P);
  K.motes(ctx, t, { n: 16, y0: 500, y1: 1700, col: '#fff4dc', a: 0.12 * (1 - P.night), r: [1.2, 2.6], rise: 6, seed: 97 });
  if (o.gulls) gulls(ctx, t, ...o.gulls);
}

// ------------------------------------------------------------------ the panorama of the bay (screen space): S1 and the wide shore (S7b)
// virtual canvas 2600 wide; horizon at y 760; the coastline runs from the bottom left up to the town on the right
const PANO = { w: 2600, hz: 760 };
const coastY = (x) => 1560 - 640 * K.smooth(K.clamp((x - 200) / 2000));
function paintPano() {
  const [c, x] = K.mk(PANO.w, H);
  // the land: from the coastline down (sand), the town on the higher ground at the right
  x.fillStyle = '#e0cca2'; x.beginPath(); x.moveTo(0, H); for (let u = 0; u <= PANO.w; u += 20) x.lineTo(u, coastY(u)); x.lineTo(PANO.w, H); x.closePath(); x.fill();
  for (let i = 0; i < 700; i++) { const u = K.rnd(i, 501) * PANO.w, y = coastY(u) + 10 + K.rnd(i, 502) * (H - coastY(u)); K.dab(x, u, y, 20 + K.rnd(i, 503) * 60, 3 + K.rnd(i, 504) * 5, 0, K.shade('#d8c49a', (K.rnd(i, 505) - 0.5) * 0.18), 0.3, i + 5000, 3); }
  // the town: houses stacked up the slope, the mosque and its minaret
  const items = [];
  for (let i = 0; i < 110; i++) { const u = 1300 + K.rnd(i, 511) * 1300, base = coastY(u) + 60 + K.rnd(i, 512) * 360; items.push({ u, base, w: 60 + K.rnd(i, 513) * 80, h: 40 + K.rnd(i, 514) * 60, col: ['#f2ece0', '#e8e0cc', '#f6f2e8', '#e4d8c0'][i % 4], i }); }
  for (let i = 0; i < 30; i++) items.push({ palm: true, u: 1250 + K.rnd(i, 521) * 1350, base: coastY(1250 + K.rnd(i, 521) * 1350) + 80 + K.rnd(i, 522) * 380, h: 150 + K.rnd(i, 523) * 90, i });
  items.push({ mosque: true, u: 1900, base: coastY(1900) + 150 });
  items.sort((p, q) => p.base - q.base);
  for (const it of items) {
    if (it.palm) { palmShape(x, it.u, it.base, it.h, (K.rnd(it.i, 524) - 0.5) * 30, K.shade('#55783c', (K.rnd(it.i, 525) - 0.5) * 0.2), '#7a6448'); continue; }
    if (it.mosque) {
      const b = it.base, mc = '#efe6d4';
      x.save(); x.translate(it.u, b); x.scale(0.42, 0.42); minaret(x, 260, 0, mc); x.fillStyle = mc; x.fillRect(-260, -270, 480, 270);
      for (let k = 0; k < 4; k++) { const ax = -200 + k * 120; x.fillStyle = '#4a3a2e'; x.beginPath(); x.moveTo(ax - 32, 0); x.lineTo(ax - 32, -150); x.quadraticCurveTo(ax - 32, -200, ax, -214); x.quadraticCurveTo(ax + 32, -200, ax + 32, -150); x.lineTo(ax + 32, 0); x.closePath(); x.fill(); }
      x.restore(); continue;
    }
    const { u, base, w, h, col } = it;
    x.fillStyle = K.shade(col, -0.18); x.fillRect(u + w * 0.5, base - h, w * 0.2, h);
    x.fillStyle = col; x.fillRect(u - w * 0.5, base - h, w, h);
    x.fillStyle = K.shade(col, 0.06); x.fillRect(u - w * 0.5 - 2, base - h - 4, w + 4, 6);
    x.fillStyle = '#2e5a72'; x.fillRect(u - 6, base - h * 0.6, 12, 16);
  }
  // the beach's dark wet edge along the coastline
  x.strokeStyle = K.rgba('#8a7458', 0.5); x.lineWidth = 16; x.beginPath(); for (let u = 0; u <= PANO.w; u += 20) u ? x.lineTo(u, coastY(u) + 8) : x.moveTo(u, coastY(u) + 8); x.stroke();
  return c;
}
// the bay: view {x: left edge in pano px, z: zoom about the screen centre, rough}
function pano(ctx, t, P, v) {
  ctx.save();
  ctx.translate(W / 2, H / 2); ctx.scale(v.z, v.z); ctx.translate(-W / 2 - v.x, -H / 2 + (v.y || 0));
  const x0 = v.x - 300, x1 = v.x + W + 300;
  const hz = PANO.hz;
  const g = ctx.createLinearGradient(0, hz - 1400, 0, hz); g.addColorStop(0, P.top); g.addColorStop(0.5, P.mid); g.addColorStop(0.85, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(x0, -600, x1 - x0, hz + 600);
  if (P.glowA > 0.01) K.glow(ctx, P.sunSide > 0 ? x1 + 200 : x0 - 200, hz - 300, 1300, P.glowC, P.glowA * 1.5, 'lighter', 0.55);
  for (const [i, a] of [[0, 1 - P.cw], [1, P.cw]]) {
    if (a * P.cloudA < 0.01) continue;
    ctx.save(); ctx.globalAlpha = Math.min(1, a) * P.cloudA; const c = A.clouds[i], cw = c.width, d = -t * 8;
    for (let x = x0 + ((d % cw) + cw) % cw - cw; x < x1; x += cw) ctx.drawImage(c, x, hz - 1250, cw, c.height);
    ctx.restore();
  }
  ctx.save(); ctx.globalAlpha = 0.8; ctx.drawImage(A.far, -400, hz - 130, 1800, 160); ctx.restore();
  // the sea
  const sg = ctx.createLinearGradient(0, hz, 0, 1600); sg.addColorStop(0, P.seaFar); sg.addColorStop(0.3, P.sea); sg.addColorStop(1, P.seaNear);
  ctx.fillStyle = sg; ctx.fillRect(x0, hz, x1 - x0, 1700 - hz);
  const rough = v.rough ?? 0.3;
  for (let r = 0; r < 34; r++) {
    const u = (r + 0.5) / 34, y = hz + (1600 - hz) * Math.pow(u, 1.7), persp = 0.25 + 1.4 * u;
    ctx.strokeStyle = K.rgba('#e8f4f8', 0.06 + 0.14 * u); ctx.lineWidth = 1 + 2 * u; ctx.lineCap = 'round';
    for (let j = 0; j < 9; j++) { const id = r * 13 + j, c = x0 + ((K.rnd(id, 60) * (x1 - x0) + t * 12 * persp) % (x1 - x0)), L = (60 + 160 * K.rnd(id, 61)) * persp, yy = y + Math.sin(c * 0.01 + t + r) * 3 * persp; ctx.beginPath(); ctx.moveTo(c - L / 2, yy); ctx.quadraticCurveTo(c, yy - 3 * persp, c + L / 2, yy); ctx.stroke(); }
    const n = Math.round(4 + 18 * rough);
    for (let j = 0; j < n; j++) {
      const id = r * 37 + j, per = 3 + 3 * K.rnd(id, 70), ph = ((t + K.rnd(id, 71) * per) % per) / per, life = Math.sin(Math.PI * Math.min(1, ph * 1.4));
      const cx = x0 + ((K.rnd(id, 72) * (x1 - x0) + t * 16 * persp) % (x1 - x0)), L = (40 + 130 * K.rnd(id, 73)) * persp * (0.6 + 0.6 * ph), yy = y + Math.sin(cx * 0.01 + t + r) * 3 * persp - 2;
      if (life < 0.03 || yy > coastY(cx) - 6) continue;
      ctx.strokeStyle = K.rgba('#ffffff', (0.4 + 0.45 * u) * life * (0.5 + rough)); ctx.lineWidth = 2 + 4 * u;
      for (let k = 0; k < 3; k++) { const o = (K.rnd(id, 80 + k) - 0.5) * L, l = L * (0.3 + 0.4 * K.rnd(id, 90 + k)); ctx.beginPath(); ctx.moveTo(cx + o - l / 2, yy); ctx.quadraticCurveTo(cx + o, yy - 2 * persp, cx + o + l / 2, yy + 1); ctx.stroke(); }
    }
  }
  // boats out on the bay
  for (const [bx, by, s, col, i] of [[700, 900, 70, '#a8463a', 0], [1250, 860, 50, '#3e6e8e', 1], [1700, 1010, 90, '#2e5a6e', 2]]) {
    ctx.save(); ctx.translate(bx + 10 * Math.sin(t * 0.2 + i), by + 3 * Math.sin(t * 1.2 + i)); ctx.rotate(0.04 * Math.sin(t * 1.1 + i));
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-s * 0.5, -s * 0.1); ctx.lineTo(s * 0.5, -s * 0.14); ctx.lineTo(s * 0.32, s * 0.04); ctx.lineTo(-s * 0.3, s * 0.04); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#5a4026'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, -s * 0.1); ctx.lineTo(0, -s * 0.6); ctx.stroke();
    ctx.fillStyle = '#efe6d2'; ctx.beginPath(); ctx.moveTo(2, -s * 0.58); ctx.lineTo(s * 0.3, -s * 0.14); ctx.lineTo(2, -s * 0.14); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  // the surf: lines of foam running in parallel to the coastline, breaking on the sand (more and wider when rough)
  ctx.fillStyle = '#d8c49a'; ctx.fillRect(x0, H - 4, x1 - x0, 1400);
  ctx.drawImage(A.pano, 0, 0);
  for (let w = 0; w < 5; w++) {
    const per = 6, ph = ((t + w * per / 5) % per) / per, off = K.lerp(140, -10, K.ease.inOutSine(Math.min(1, ph * 1.2))), a = Math.sin(Math.PI * Math.min(1, ph * 1.05));
    ctx.strokeStyle = K.rgba('#ffffff', (0.55 + 0.35 * rough) * a); ctx.lineWidth = (4 + 10 * rough) * (0.6 + 0.6 * (1 - ph));
    ctx.beginPath(); for (let u = x0; u <= Math.min(x1, 2200); u += 16) { const yy = coastY(u) - off * (0.4 + 0.6 * (1 - u / 2600)) + Math.sin(u * 0.03 + w * 2) * 5; u === x0 ? ctx.moveTo(u, yy) : ctx.lineTo(u, yy); } ctx.stroke();
  }
  // the foam that has washed up: a white lacy band along the whole water's edge
  ctx.fillStyle = K.rgba('#ffffff', 0.5 + 0.35 * rough);
  ctx.beginPath(); for (let u = x0; u <= Math.min(x1, 2300); u += 14) ctx.lineTo(u, coastY(u) - 4 + Math.sin(u * 0.05 + t) * 3);
  for (let u = Math.min(x1, 2300); u >= x0; u -= 14) ctx.lineTo(u, coastY(u) + (10 + 18 * rough) * (1 - u / 2600) + Math.sin(u * 0.07 + 1 + t * 0.7) * 6);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}

// ------------------------------------------------------------------ the shore, close (screen space): S7a
function shoreClose(ctx, t, t0) {
  const P = todAt(t), u = t - t0, pan = u * 60, hz = 640, ys = 1060;
  const g = ctx.createLinearGradient(0, 0, 0, hz); g.addColorStop(0, P.top); g.addColorStop(0.6, P.mid); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, hz + 2);
  K.glow(ctx, W + 260, hz - 200, 1200, P.glowC, P.glowA * 1.5, 'lighter', 0.55);
  ctx.save(); ctx.globalAlpha = 0.85; const c0 = A.clouds[1], cw = c0.width; for (let x = -((t * 10) % cw) - cw * 0.3; x < W; x += cw) ctx.drawImage(c0, x, hz - 1000, cw, c0.height); ctx.restore();
  // the sea rising towards the camera, rough, crowded with whitecaps
  const sg = ctx.createLinearGradient(0, hz, 0, ys); sg.addColorStop(0, P.seaFar); sg.addColorStop(0.4, P.sea); sg.addColorStop(1, P.seaNear);
  ctx.fillStyle = sg; ctx.fillRect(0, hz, W, ys - hz + 4);
  for (let r = 0; r < 24; r++) {
    const v = (r + 0.5) / 24, y = hz + (ys - hz) * Math.pow(v, 1.6), persp = 0.3 + 2.2 * v;
    for (let j = 0; j < 10; j++) {
      const id = r * 29 + j, per = 2.5 + 2.5 * K.rnd(id, 70), ph = ((t + K.rnd(id, 71) * per) % per) / per, life = Math.sin(Math.PI * Math.min(1, ph * 1.3));
      const cx = ((K.rnd(id, 72) * (W + 600) - pan * persp * 0.6 + t * 20 * persp) % (W + 600) + W + 600) % (W + 600) - 300, L = (50 + 150 * K.rnd(id, 73)) * persp * (0.6 + 0.7 * ph);
      ctx.strokeStyle = K.rgba('#ffffff', (0.5 + 0.4 * v) * life); ctx.lineWidth = 2 + 5 * v; ctx.lineCap = 'round';
      for (let k = 0; k < 4; k++) { const o = (K.rnd(id, 80 + k) - 0.5) * L, l = L * (0.25 + 0.4 * K.rnd(id, 90 + k)), yy = y - 2 + Math.sin(cx * 0.01 + t + r) * 3 * persp; ctx.beginPath(); ctx.moveTo(cx + o - l / 2, yy); ctx.quadraticCurveTo(cx + o, yy - 3 * persp, cx + o + l / 2, yy + 1); ctx.stroke(); }
    }
  }
  // the beach (wet sand that mirrors the sky), then dry sand towards the camera
  const bg = ctx.createLinearGradient(0, ys, 0, H); bg.addColorStop(0, P.wet); bg.addColorStop(0.35, K.mix(P.wet, P.sand, 0.5)); bg.addColorStop(1, P.sand);
  ctx.fillStyle = bg; ctx.fillRect(0, ys, W, H - ys);
  ctx.save(); ctx.globalAlpha = 0.25; ctx.fillStyle = P.low; ctx.fillRect(0, ys, W, 260); ctx.restore();
  // waves breaking at ys and their foam running up the sand towards the camera, sliding back; old foam lines remain
  for (let k = 0; k < 6; k++) { const yy = ys + 90 + k * 70 + 6 * Math.sin(t * 0.3 + k), off = (k * 157 - pan * 0.9) % 400; ctx.strokeStyle = K.rgba('#ffffff', 0.35 - 0.04 * k); ctx.lineWidth = 3; ctx.beginPath(); for (let sx = -40; sx <= W + 40; sx += 20) { const y2 = yy + Math.sin((sx + off) * 0.018 + k) * 10 + Math.sin((sx + off) * 0.05) * 4; sx < 0 ? ctx.moveTo(sx, y2) : ctx.lineTo(sx, y2); } ctx.stroke(); }
  for (let w = 0; w < 3; w++) {
    const per = 4.2, ph = ((u + 1.2 + w * per / 3) % per) / per;
    const run = ph < 0.3 ? 0 : ph < 0.65 ? K.ease.outCubic((ph - 0.3) / 0.35) : 1 - K.ease.inOutSine((ph - 0.65) / 0.35) * 0.8;
    const a = ph < 0.3 ? ph / 0.3 : 1 - Math.max(0, (ph - 0.82) / 0.18);
    if (ph < 0.38) {
      // the curling crest
      const cy = K.lerp(ys - 90, ys - 4, ph / 0.38);
      ctx.fillStyle = K.rgba(P.seaNear, 0.9 * a); ctx.beginPath(); ctx.moveTo(-20, cy + 30); for (let sx = -20; sx <= W + 20; sx += 20) ctx.lineTo(sx, cy - 14 * Math.sin(Math.PI * ph / 0.38) + Math.sin(sx * 0.008 + w) * 6); ctx.lineTo(W + 20, cy + 30); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = K.rgba('#ffffff', 0.85 * a); ctx.lineWidth = 8; ctx.beginPath(); for (let sx = -20; sx <= W + 20; sx += 20) { const yy = cy - 14 * Math.sin(Math.PI * ph / 0.38) + Math.sin(sx * 0.008 + w) * 6; sx < 0 ? ctx.moveTo(sx, yy) : ctx.lineTo(sx, yy); } ctx.stroke();
    }
    if (ph >= 0.26) {
      const edge = ys + (280 + 80 * w) * run, off = w * 210 - pan;
      const eY = (sx) => edge + Math.sin((sx + off) * 0.012 + w * 3.1) * 26 + Math.sin((sx + off) * 0.037 + w) * 12;
      const bY = (sx) => Math.max(ys - 6, eY(sx) - 110 - 40 * Math.sin((sx + off) * 0.009 + w));
      // the thin sheet of water running up the sand (it mirrors the sky)
      ctx.fillStyle = K.rgba(P.mid, 0.28 * a);
      ctx.beginPath(); ctx.moveTo(-20, ys - 8); for (let sx = -20; sx <= W + 20; sx += 14) ctx.lineTo(sx, eY(sx) + 4); ctx.lineTo(W + 20, ys - 8); ctx.closePath(); ctx.fill();
      // the band of foam riding at its edge, thicker at the front, with lace (holes) and streaks trailing behind
      ctx.fillStyle = K.rgba('#f8fcff', 0.85 * a);
      ctx.beginPath(); for (let sx = -20; sx <= W + 20; sx += 14) { const yy = bY(sx); sx < 0 ? ctx.moveTo(sx, yy) : ctx.lineTo(sx, yy); }
      for (let sx = W + 20; sx >= -20; sx -= 14) ctx.lineTo(sx, eY(sx)); ctx.closePath(); ctx.fill();
      ctx.fillStyle = K.mix(P.wet, P.mid, 0.3);
      for (let k = 0; k < 150; k++) {
        const hx = ((K.rnd(k + w * 300, 5) * (W + 200) - pan) % (W + 200) + W + 200) % (W + 200) - 100, f = K.rnd(k + w * 300, 6);
        const hy = K.lerp(bY(hx) + 4, eY(hx) - 8, f), r = 3 + 14 * (1 - f) * K.rnd(k + w * 300, 7);
        ctx.globalAlpha = 0.7 * a; ctx.beginPath(); ctx.ellipse(hx + Math.sin(t * 0.8 + k) * 3, hy, r * 1.8, r * 0.55, 0, 0, K.TAU); ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.strokeStyle = K.rgba('#ffffff', 0.95 * a); ctx.lineWidth = 5; ctx.beginPath(); for (let sx = -20; sx <= W + 20; sx += 14) { const yy = eY(sx); sx < 0 ? ctx.moveTo(sx, yy) : ctx.lineTo(sx, yy); } ctx.stroke();
      for (let k = 0; k < 40; k++) { const bx = K.rnd(k + w * 50, 8) * W, by = eY(bx) + 4 + K.rnd(k + w * 50, 9) * 18; ctx.fillStyle = K.rgba('#ffffff', 0.7 * a); ctx.beginPath(); ctx.arc(bx, by, 2 + 4 * K.rnd(k + w * 50, 10), 0, K.TAU); ctx.fill(); }
    }
  }
  grade(ctx, P);
}

// ------------------------------------------------------------------ the mosque hall (its own set): arcades onto the bright courtyard
const HP = { wall: '#e6d6b6', wallD: '#b49c78', floor: '#8a2e2a', floorL: '#a8443a', light: '#fff0d0' };
const HW2 = 3000, HHT = 1000, COLS = [-1500, -900, -300, 300, 900, 1500];
function paintHall() {
  const [c, x] = K.mk(HW2 * PS, HHT * PS);
  x.setTransform(PS, 0, 0, PS, 0, 0);
  const L = (X) => X + HW2 / 2, base = HHT;
  // the bright courtyard seen through the arches: sky, sunlit wall, palms
  const g0 = x.createLinearGradient(0, 0, 0, base); g0.addColorStop(0, '#9cc4e4'); g0.addColorStop(0.55, '#e8eef0'); g0.addColorStop(0.62, '#f6ead0'); g0.addColorStop(1, '#f0dcb4');
  x.fillStyle = g0; x.fillRect(0, 0, HW2, base);
  for (let i = 0; i < 10; i++) palmShape(x, 100 + i * 310 + K.rnd(i, 601) * 80, base - 250, 360 + K.rnd(i, 602) * 100, (K.rnd(i, 603) - 0.5) * 50, K.shade('#5a8a44', (K.rnd(i, 604) - 0.5) * 0.2), '#8a7458');
  x.fillStyle = '#f4ecda'; x.fillRect(0, base - 260, HW2, 260); x.fillStyle = '#e4d8bc'; x.fillRect(0, base - 268, HW2, 10);
  // the back wall of the hall with its arched openings
  x.fillStyle = HP.wallD;
  x.beginPath(); x.rect(0, 0, HW2, base);
  for (let k = 0; k < 10; k++) {
    const ax = 150 + k * 300, w2 = 112, top = base - 560;
    x.moveTo(ax - w2, base); x.lineTo(ax - w2, top + 150); x.quadraticCurveTo(ax - w2, top + 40, ax, top); x.quadraticCurveTo(ax + w2, top + 40, ax + w2, top + 150); x.lineTo(ax + w2, base); x.closePath();
  }
  x.fill('evenodd');
  for (let k = 0; k < (HW2 * base) / 500; k++) { const u = K.rnd(k, 611) * HW2, v = K.rnd(k, 612) * base; K.dab(x, u, v, 20 + K.rnd(k, 613) * 60, 4 + K.rnd(k, 614) * 6, 0, K.shade(HP.wallD, (K.rnd(k, 615) - 0.5) * 0.12), 0.25, k + 6100, 3); }
  x.globalCompositeOperation = 'destination-out';
  for (let k = 0; k < 10; k++) { const ax = 150 + k * 300, w2 = 112, top = base - 560; x.beginPath(); x.moveTo(ax - w2, base); x.lineTo(ax - w2, top + 150); x.quadraticCurveTo(ax - w2, top + 40, ax, top); x.quadraticCurveTo(ax + w2, top + 40, ax + w2, top + 150); x.lineTo(ax + w2, base); x.closePath(); x.fill(); }
  x.globalCompositeOperation = 'destination-over';
  x.fillStyle = g0; x.fillRect(0, 0, HW2, base);
  x.globalCompositeOperation = 'source-over';
  // re-paint the courtyard into the openings (palms + sunlit wall)
  x.save(); x.beginPath(); for (let k = 0; k < 10; k++) { const ax = 150 + k * 300, w2 = 112, top = base - 560; x.moveTo(ax - w2, base); x.lineTo(ax - w2, top + 150); x.quadraticCurveTo(ax - w2, top + 40, ax, top); x.quadraticCurveTo(ax + w2, top + 40, ax + w2, top + 150); x.lineTo(ax + w2, base); x.closePath(); } x.clip();
  for (let i = 0; i < 10; i++) palmShape(x, 100 + i * 310 + K.rnd(i, 601) * 80, base - 250, 360 + K.rnd(i, 602) * 100, (K.rnd(i, 603) - 0.5) * 50, K.shade('#5a8a44', (K.rnd(i, 604) - 0.5) * 0.2), '#8a7458');
  x.fillStyle = '#f4ecda'; x.fillRect(0, base - 260, HW2, 260); x.fillStyle = '#e4d8bc'; x.fillRect(0, base - 268, HW2, 10);
  x.restore();
  for (let k = 0; k < 10; k++) { const ax = 150 + k * 300, w2 = 112, top = base - 560; x.strokeStyle = K.shade(HP.wall, 0.1); x.lineWidth = 12; x.beginPath(); x.moveTo(ax - w2, base); x.lineTo(ax - w2, top + 150); x.quadraticCurveTo(ax - w2, top + 40, ax, top); x.quadraticCurveTo(ax + w2, top + 40, ax + w2, top + 150); x.lineTo(ax + w2, base); x.stroke(); }
  // a band of plain geometric tiles along the top
  x.fillStyle = '#2e5a72'; x.fillRect(0, base - 700, HW2, 26); x.fillStyle = '#c8a050'; for (let u = 10; u < HW2; u += 40) { x.beginPath(); x.moveTo(u, base - 687); x.lineTo(u + 10, base - 697); x.lineTo(u + 20, base - 687); x.lineTo(u + 10, base - 677); x.closePath(); x.fill(); }
  return { c, X0: -HW2 / 2, Y0: GY - 120 - HHT, w: HW2, h: HHT };
}
function column(ctx, cam, X, Y, P) {
  const [x, y, z] = K.proj(cam, X, Y, 1), w = 64 * z, h = 820 * z;
  if (x < -w * 2 || x > W + w * 2) return;
  ctx.save(); ctx.globalAlpha = 0.3; ctx.drawImage(K.glowSprite('#000000'), x - w * 1.6, y - 12 * z, w * 3.2, 28 * z); ctx.restore();
  const g = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0); g.addColorStop(0, '#f2e6cc'); g.addColorStop(0.4, '#e4d2ae'); g.addColorStop(1, '#a8906c');
  ctx.fillStyle = g; ctx.fillRect(x - w / 2, y - h, w, h);
  ctx.fillStyle = '#d4c09a'; ctx.fillRect(x - w * 0.75, y - 26 * z, w * 1.5, 26 * z); ctx.fillRect(x - w * 0.8, y - h - 10 * z, w * 1.6, 34 * z);
}
function hall(ctx, cam, t, items, o = {}) {
  ctx.fillStyle = '#3a2a20'; ctx.fillRect(0, 0, W, H);
  const S = A.hall, [sx, sy, z] = K.proj(cam, S.X0, S.Y0, 1);
  ctx.drawImage(S.c, sx, sy, S.w * z, S.h * z);
  // the ceiling beams' shadow above, the warm interior shade over the back wall
  const top = sy + 0 * z; ctx.fillStyle = 'rgba(40,24,14,0.35)'; ctx.fillRect(0, 0, W, Math.max(0, top + 120 * z));
  // the carpet floor with its row lines
  const fy = K.proj(cam, 0, GY - 120, 1)[1];
  const fg = ctx.createLinearGradient(0, fy, 0, H); fg.addColorStop(0, '#6a2420'); fg.addColorStop(1, HP.floor);
  ctx.fillStyle = fg; ctx.fillRect(0, fy, W, H - fy);
  for (let r = 0; r < 6; r++) { const yy = K.proj(cam, 0, GY - 100 + r * 60, 1)[1]; ctx.fillStyle = K.rgba('#d8b060', 0.45); ctx.fillRect(0, yy, W, Math.max(1, 3 * z)); ctx.fillStyle = K.rgba('#5a1a16', 0.25); ctx.fillRect(0, yy + 3 * z, W, 10 * z); }
  // soft patches of daylight on the carpet below the arches (no beams)
  for (let k = 0; k < 10; k++) { const [px, py, pz] = K.proj(cam, -1350 + k * 300, GY - 70, 1); K.glow(ctx, px + 40 * pz, py, 220 * pz, '#ffd8a0', 0.22, 'lighter', 0.22); }
  const list = [...items];
  for (const X of COLS) list.push({ Y: GY - 60, f: () => column(ctx, cam, X, GY - 60) });
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = 0.12; ctx.fillStyle = '#ffd8b0'; ctx.fillRect(0, 0, W, H); ctx.restore();
  K.motes(ctx, t, { n: 22, y0: 300, y1: 1500, col: '#fff0d0', a: 0.22, r: [1.2, 3], rise: 5, seed: 57 });
}
const HL = { dir: -1, rim: '#fff0d0', rimA: 0.65, key: '#fff4dc', keyA: 0.2, amb: '#3a2430', ambA: 0.12, shadow: '#24182a', tex: 0.12 };
const HPAL = { shadowL: 0.2, dir: -1, shadowA: 0.42 };

// ------------------------------------------------------------------ the people of the hall
// the prayer ends at 9.4 (the men of the row sit in the final sitting before it); then the row rises and goes
function hallMan(t) {
  const a = { who: 'M', X: 0, Y: GY + 10, facing: 1, look: LK.M, sc: 1, light: HL };
  const sit = io(t, 10.2, 10.9), raise = io(t, 11.2, 11.7) * (1 - io(t, 27.8, 28.6));
  if (t < 30.0) {
    if (sit < 0.5) { a.pose = K.kneelPose({ lean: 0.04, hands: [[0.11, -0.2], [0.13, -0.19]], headTilt: 0.1 + breathe(t) }); return a; }
    a.pose = K.sitPose({ lean: 0.02, hands: [[0.17, -0.17], mixP([0.19, -0.16], [0.16, -0.46], raise)], headTilt: 0.1 + 0.04 * raise + breathe(t) });
    if (raise > 0.6 && t < 27.8) a.counting = { t: t - 11.7 };
    return a;
  }
  // he rises and walks out through the arch on the left into the light
  if (t < 30.6) { a.pose = K.kneelPose({ lean: 0.1, hands: [[0.14, -0.22], [0.16, -0.22]], headTilt: 0.06 }); return a; }
  a.facing = -1;
  if (t < 30.9) { a.pose = K.standPose({ hands: REST, headTilt: 0.02 + breathe(t) }); return a; }
  a.X = -150 * (t - 30.9); walk(a, 150 * (t - 30.9), 0.05);
  return a;
}
function rowMen(t) {
  return [['R1', 46, -40, 9.95, -1], ['R2', 92, -80, 10.5, 1]].map(([lk, dx, dy, up, dir]) => {
    const a = { who: lk, X: dx, Y: GY + 10 + dy, facing: 1, look: LK[lk], sc: 0.98, light: HL };
    if (t < up) { a.pose = K.kneelPose({ lean: 0.04, hands: [[0.11, -0.2], [0.13, -0.19]], headTilt: 0.1 + breathe(t, dx) }); return a; }
    if (t < up + 0.5) { a.pose = K.standPose({ hands: REST, headTilt: 0.04 }); a.facing = turn(t, up + 0.15, 1, dir, 0.3); return a; }
    a.facing = dir; a.X = dx + dir * 140 * (t - up - 0.5); walk(a, 140 * (t - up - 0.5), 0.05);
    return a;
  });
}
function oldMan(t) {
  const a = { who: 'O', X: -250, Y: GY - 30, facing: -1, look: LK.O, sc: 0.97, light: HL };
  const raise = io(t, 18.0, 18.5);
  a.pose = K.sitPose({ lean: 0.04, hands: [[0.17, -0.17], mixP([0.19, -0.16], [0.16, -0.46], raise)], headTilt: 0.14 + breathe(t, 2) });
  if (raise > 0.6) a.counting = { t: t - 18.5 + 0.13 };
  return a;
}
function otherMan(t) {
  const a = { who: 'E', X: 780, Y: GY - 50, facing: -1, look: LK.E, sc: 0.95, light: HL };
  a.pose = K.sitPose({ lean: 0.03, hands: [[0.17, -0.17], [0.16, -0.46]], headTilt: 0.12 + breathe(t, 3) });
  a.counting = { t: t + 0.21 };
  return a;
}

// ------------------------------------------------------------------ the counting hand, close (screen space)
// his right hand raised before his chest, palm to the camera, the thumb (on the viewer's right) pressing the joints of the
// index, middle and ring fingers one after another; the frame stops below his chin (no head is ever in the shot)
const CNT = { tick: 0.36 };
function countAt(t, t0) { const ph = Math.max(0, t - t0) / CNT.tick; return { k: Math.floor(ph) % 9, u: ph % 1 }; }
function closeHand(ctx, t, o = {}) {
  const skin = LK.M.skin, robe = LK.M.robe, line = K.shade(skin, -0.42), u = o.u ?? 0;
  // background: the hall softened (arches, light) at the left; his chest in the robe filling most of the frame
  LOX.setTransform(1, 0, 0, 1, 0, 0); LOX.globalAlpha = 1; LOX.globalCompositeOperation = 'source-over'; LOX.filter = 'none';
  LOX.save(); LOX.scale(0.5, 0.5); hall(LOX, camA(LOX, -500, 2.0, 1900), t, []); LOX.restore();
  ctx.save(); ctx.filter = 'blur(14px)'; ctx.drawImage(LO, -40, -40, W + 80, H + 80); ctx.restore();
  const bob = 6 * Math.sin(t * 1.9), zoom = 1 + 0.03 * u;
  ctx.save(); ctx.translate(W / 2, H * 0.6); ctx.scale(zoom, zoom); ctx.translate(-W / 2, -H * 0.6 + bob);
  // the chest and the shoulders
  const rg = ctx.createLinearGradient(150, 0, 1080, 0); rg.addColorStop(0, K.shade(robe, 0.18)); rg.addColorStop(0.5, robe); rg.addColorStop(1, K.shade(robe, -0.35));
  ctx.fillStyle = rg; ctx.beginPath(); ctx.moveTo(130, H + 60); ctx.bezierCurveTo(100, 1100, 150, 500, 260, -120); ctx.lineTo(W + 60, -120); ctx.lineTo(W + 60, H + 60); ctx.closePath(); ctx.fill();
  // the edge of the shoulder catching the light, the opening of the robe, folds
  ctx.strokeStyle = K.rgba('#fff0d0', 0.25); ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(136, H); ctx.bezierCurveTo(106, 1100, 156, 500, 266, -120); ctx.stroke();
  ctx.strokeStyle = K.rgba(K.shade(robe, -0.4), 0.5); ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(640, -120); ctx.quadraticCurveTo(660, 200, 700, 520); ctx.stroke();
  ctx.strokeStyle = K.rgba(K.shade(robe, 0.2), 0.35); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(652, -120); ctx.quadraticCurveTo(672, 200, 712, 520); ctx.stroke();
  ctx.strokeStyle = K.rgba(K.shade(robe, -0.4), 0.45); ctx.lineWidth = 8;
  for (const [x0, y0, x1, y1] of [[300, 520, 360, 1500], [920, 300, 980, 1300], [820, 900, 860, 1800]]) { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2 + 30, (y0 + y1) / 2, x1, y1); ctx.stroke(); }
  // the raised right hand
  const low = o.lower ?? 0, hc = [600, (o.hy ?? 1170) + 560 * low], s = 640;
  const c = o.count != null ? o.count : null;
  // forearm with the sleeve, from below
  ctx.fillStyle = K.shade(robe, -0.1); ctx.beginPath(); ctx.moveTo(hc[0] - 150, H + 40); ctx.quadraticCurveTo(hc[0] - 130, hc[1] + 420, hc[0] - 100, hc[1] + 270); ctx.lineTo(hc[0] + 120, hc[1] + 270); ctx.quadraticCurveTo(hc[0] + 170, hc[1] + 420, hc[0] + 200, H + 40); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#000000', 0.2); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(hc[0] - 100, hc[1] + 270); ctx.lineTo(hc[0] + 120, hc[1] + 270); ctx.stroke();
  ctx.save(); ctx.translate(hc[0], hc[1]); ctx.scale(s, s);
  const sk = (y0, y1, k = 0) => { const g = ctx.createLinearGradient(-0.25, y0, 0.25, y1); g.addColorStop(0, K.shade(skin, 0.14 + k)); g.addColorStop(1, K.shade(skin, -0.14 + k)); return g; };
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // wrist + palm (the thenar bulge on the thumb side, at the right)
  const palm = () => { ctx.beginPath(); ctx.moveTo(-0.15, 0.42); ctx.lineTo(-0.2, 0.2); ctx.quadraticCurveTo(-0.23, -0.02, -0.19, -0.06); ctx.lineTo(0.2, -0.07); ctx.quadraticCurveTo(0.25, 0.06, 0.26, 0.18); ctx.quadraticCurveTo(0.24, 0.34, 0.15, 0.42); ctx.closePath(); };
  ctx.strokeStyle = line; ctx.lineWidth = 0.012; palm(); ctx.fillStyle = sk(-0.1, 0.4); ctx.fill(); ctx.stroke();
  // the fingers (index nearest the thumb), each in three joints; the one being counted bends forward (shorter)
  const FX = [0.15, 0.05, -0.05, -0.15], FL = [0.42, 0.47, 0.44, 0.34], FA = [0.07, 0.02, -0.03, -0.09];
  const active = c ? Math.floor(c.k / 3) : -1, press = c ? Math.sin(Math.PI * Math.min(1, c.u * 1.5)) : 0;
  const fpts = [];
  for (let f = 3; f >= 0; f--) {
    const bend = f === active ? 0.25 + 0.55 * press : (c ? 0.08 : 0.04), Lf = FL[f] * (1 - 0.42 * bend), a = FA[f] - bend * 0.12 * (f - 1);
    const b = [FX[f], -0.05], tip = [b[0] + Math.sin(a) * Lf, b[1] - Math.cos(a) * Lf];
    fpts[f] = { b, tip, Lf, a };
    ctx.strokeStyle = line; ctx.lineWidth = 0.095; ctx.beginPath(); ctx.moveTo(b[0], b[1] + 0.03); ctx.lineTo(tip[0], tip[1]); ctx.stroke();
    ctx.strokeStyle = f === active ? K.shade(skin, 0.02) : K.shade(skin, 0.06 - 0.03 * f); ctx.lineWidth = 0.078; ctx.beginPath(); ctx.moveTo(b[0], b[1] + 0.03); ctx.lineTo(tip[0], tip[1]); ctx.stroke();
    // the joint creases
    ctx.strokeStyle = K.rgba(K.shade(skin, -0.45), 0.6); ctx.lineWidth = 0.007;
    for (const q of [0.42, 0.72]) { const px = b[0] + Math.sin(a) * Lf * q, py = b[1] - Math.cos(a) * Lf * q; ctx.beginPath(); ctx.moveTo(px - 0.03, py + 0.003); ctx.quadraticCurveTo(px, py + 0.012, px + 0.03, py + 0.003); ctx.stroke(); }
    ctx.fillStyle = K.rgba('#f6dcc8', 0.35); ctx.beginPath(); ctx.ellipse(tip[0], tip[1] + 0.02, 0.025, 0.03, a, 0, K.TAU); ctx.fill();
  }
  // palm creases
  ctx.strokeStyle = K.rgba(K.shade(skin, -0.45), 0.4); ctx.lineWidth = 0.008;
  ctx.beginPath(); ctx.moveTo(-0.19, 0.05); ctx.quadraticCurveTo(0.0, 0.0, 0.18, 0.04); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-0.18, 0.12); ctx.quadraticCurveTo(0.02, 0.1, 0.12, 0.2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0.16, 0.06); ctx.quadraticCurveTo(0.08, 0.22, 0.1, 0.38); ctx.stroke();
  // the thumb: from the bulge at the right, its tip on the counted joint (or resting along the palm)
  const root = [0.21, 0.17];
  let target = [0.25, -0.02];
  if (c) {
    const fp = fpts[active], q = [0.21, 0.57, 0.86][c.k % 3], seg = [fp.b[0] + Math.sin(fp.a) * fp.Lf * q, fp.b[1] - Math.cos(fp.a) * fp.Lf * q];
    const near = [seg[0] + 0.07, seg[1] + 0.06];
    target = mixP(near, [seg[0] + 0.02, seg[1] + 0.01], press);
  }
  const [j] = K.ik(root, target, 0.27, 0.25, -1);
  ctx.strokeStyle = line; ctx.lineWidth = 0.115; ctx.beginPath(); ctx.moveTo(root[0], root[1]); ctx.lineTo(j[0], j[1]); ctx.lineTo(target[0], target[1]); ctx.stroke();
  ctx.strokeStyle = sk(-0.1, 0.3, 0.06); ctx.lineWidth = 0.097; ctx.beginPath(); ctx.moveTo(root[0], root[1]); ctx.lineTo(j[0], j[1]); ctx.lineTo(target[0], target[1]); ctx.stroke();
  ctx.strokeStyle = K.rgba(K.shade(skin, -0.45), 0.5); ctx.lineWidth = 0.007; ctx.beginPath(); ctx.arc(j[0], j[1], 0.035, 0.5, 2.2); ctx.stroke();
  ctx.restore();
  ctx.restore();
  // the light of the hall from the left, warm
  K.glow(ctx, -100, 700, 900, '#ffd8a0', 0.18, 'lighter', 0.8);
  K.motes(ctx, t, { n: 18, y0: 200, y1: 1500, col: '#fff0d0', a: 0.25, r: [1.2, 3], rise: 5, seed: 71 });
}

// ------------------------------------------------------------------ the counter: ٣٣ · ٣٣ · ٣٣ → ٩٩ → ١٠٠ (only the hadith's numbers)
function badge(ctx, cx, cy, n, a, sc = 1) {
  if (a <= 0.01) return;
  const w = (n >= 100 ? 210 : 170) * sc, h = 116 * sc;
  ctx.save(); ctx.globalAlpha = a;
  ctx.fillStyle = 'rgba(14,18,36,0.72)'; ctx.beginPath(); ctx.roundRect(cx - w / 2, cy - h / 2, w, h, 22 * sc); ctx.fill();
  ctx.strokeStyle = K.rgba('#e9c886', 0.85); ctx.lineWidth = 2.2; ctx.beginPath(); ctx.roundRect(cx - w / 2, cy - h / 2, w, h, 22 * sc); ctx.stroke();
  ctx.restore();
  K.counter(ctx, cx, cy + 30 * sc, n, { size: 84 * sc, col: '#f6d48c', a, roll: n % 1 > 0 });
}
const B_AT = [13.7, 17.7, 21.7], B_X = [330, 540, 750], B_Y = 670;
function counterOverlay(ctx, t) {
  const fade = 1 - io(t, 31.0, 31.8);
  if (fade <= 0.01 || t < B_AT[0]) return;
  const merge = io(t, 22.6, 23.3);
  if (merge < 1) for (let i = 0; i < 3; i++) {
    const pop = K.ease.outBack ? K.ease.outBack(K.prog(t, B_AT[i], B_AT[i] + 0.45)) : io(t, B_AT[i], B_AT[i] + 0.45);
    if (pop <= 0.01) continue;
    const x = K.lerp(B_X[i], 540, merge);
    badge(ctx, x, B_Y, 33, Math.min(1, pop) * (1 - merge * (i === 1 ? 0.2 : 1)) * fade, 0.85 + 0.15 * Math.min(1.1, pop));
  }
  if (merge > 0) {
    const n = 99 + io(t, 26.3, 26.9);
    const pulseS = 1 + 0.08 * pulse(t, 26.8, 27.0, 27.1, 27.5);
    badge(ctx, 540, B_Y, n >= 99.999 ? 100 : n, merge * fade, pulseS);
  }
}

// ------------------------------------------------------------------ the quay: the fishermen, their net; he joins them
function fishers(t) {
  const F1 = { who: 'F1', X: 280, Y: GY - 6, facing: 1, look: LK.F1, sc: 0.98 }, F2 = { who: 'F2', X: 640, Y: GY - 16, facing: -1, look: LK.F2, sc: 0.98 };
  const greet = pulse(t, 35.0, 35.3, 35.9, 36.2);
  for (const [a, ph] of [[F1, 0], [F2, 1.3]]) {
    const m = Math.sin(t * 3.2 + ph), up = a === F1 ? greet : 0;
    a.pose = K.sitPose({ lean: 0.1, hands: [[0.24 + 0.02 * m, -0.24], mixP([0.27 - 0.02 * m, -0.27 + 0.02 * m], CHEST, up)], headTilt: 0.2 - 0.14 * up + breathe(t, ph) });
  }
  // the first one turns to him to return his greeting, then back to the net
  F1.facing = t < 34.9 ? 1 : t < 36.3 ? turn(t, 34.9, 1, -1, 0.3) : turn(t, 36.3, -1, 1, 0.3);
  return [F1, F2];
}
function quayMan(t) {
  const a = { who: 'M', X: -140, Y: GY + 14, facing: 1, look: LK.M, sc: 1 };
  if (t < 34.9) { a.X = -140 + 150 * (t - 33.4); walk(a, 150 * (t - 33.4), 0.05); return a; }
  a.X = -140 + 150 * 1.5;
  const chest = pulse(t, 35.0, 35.3, 35.9, 36.2);
  if (t < 36.3) { a.pose = K.standPose({ hands: [REST[0], mixP(REST[1], CHEST, chest)], headTilt: 0.05 * chest + breathe(t) }); return a; }
  // he sits down by them and takes up the edge of the net
  a.X += 30;
  const m = Math.sin(t * 3.0 + 2) * io(t, 36.9, 37.3);
  a.pose = K.sitPose({ lean: 0.1, hands: [[0.24 + 0.02 * m, -0.24], [0.27 - 0.02 * m, -0.27]], headTilt: 0.2 + breathe(t) });
  return a;
}
function net(ctx, cam, pts, t) {
  // a fishing net spread over the ground between the men's hands (a mesh of fine lines)
  const z = cam.z;
  ctx.save(); ctx.strokeStyle = K.rgba('#6a5a3e', 0.7); ctx.lineWidth = Math.max(1, 1.6 * z);
  const [a, b] = pts, gy = K.proj(cam, 0, GY + 30, 1)[1];
  const n = 16;
  for (let i = 0; i <= n; i++) { const u = i / n, x = K.lerp(a[0], b[0], u), y = K.lerp(a[1], b[1], u) + Math.sin(Math.PI * u) * 40 * z; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 10 * z, (y + gy) / 2, x - 20 * z + 6 * Math.sin(t + i), gy); ctx.stroke(); }
  for (let k = 0; k < 6; k++) { const v = k / 6; ctx.beginPath(); for (let i = 0; i <= n; i++) { const u = i / n, x = K.lerp(a[0], b[0], u) - 20 * z * v, y = K.lerp(K.lerp(a[1], b[1], u) + Math.sin(Math.PI * u) * 40 * z, gy, v); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }
  ctx.fillStyle = '#e8d8b0'; for (let i = 0; i < 8; i++) { const u = (i + 0.5) / 8; ctx.beginPath(); ctx.arc(K.lerp(a[0], b[0], u), K.lerp(a[1], b[1], u) + Math.sin(Math.PI * u) * 40 * z, 5 * z, 0, K.TAU); ctx.fill(); }
  ctx.restore();
}
// the beach at the end of the day: he walks back along the wet sand towards the mosque
function beachMan(t) {
  const a = { who: 'M', X: -1500 + 120 * (t - 44.4), Y: GY + 6, facing: 1, look: LK.M, sc: 1 };
  walk(a, 120 * (t - 44.4), 0.05);
  return a;
}

function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H); [LO, LOX] = K.mk(W / 2, H / 2);
  A.clouds = paintClouds(); paintFar();
  A.row = paintRow(); A.sand = paintSand(); A.hall = paintHall(); A.pano = paintPano();
}

// ------------------------------------------------------------------ shots
const TOPC = [W / 2, 470];
function S0(ctx, t) { const c = countAt(t + 12, 11.7); closeHand(ctx, t, { count: c, u: t, hy: 1340 }); }
// the town by the sea at noon (no figure)
function S1(ctx, t) { const u = K.ease.inOutSine(K.prog(t, 1.0, 8.9)); pano(ctx, t, todAt(t), { x: K.lerp(1450, 1150, u), z: K.lerp(1.05, 1.18, u), y: K.lerp(-40, 40, u), rough: 0.3 }); }
// inside: the prayer has ended; the row rises and goes; he stays, raises his hand
function S2(ctx, t) {
  const cam = camA(ctx, kf(t, [[8.6, 120], [14.4, 40]]), kf(t, [[8.6, 1.35], [11.0, 1.4], [14.4, 1.85]]), 1560);
  const items = [hallMan(t), ...rowMen(t), oldMan(t)].map((a) => ({ Y: a.Y, f: () => man(ctx, cam, a, HPAL) }));
  hall(ctx, cam, t, items);
}
function S3(ctx, t) { closeHand(ctx, t, { count: countAt(t, 11.7), u: t - 14.4 }); }
// the old man by the pillar counts too
function S4(ctx, t) {
  const cam = camA(ctx, kf(t, [[18.4, -420], [22.4, -380]]), kf(t, [[18.4, 2.25], [22.4, 2.4]]), 1600);
  const items = [oldMan(t), hallMan(t)].map((a) => ({ Y: a.Y, f: () => man(ctx, cam, a, HPAL) }));
  hall(ctx, cam, t, items);
}
// wide: men seated apart in the hall
function S5(ctx, t) {
  const cam = camA(ctx, kf(t, [[22.4, 140], [25.6, 180]]), kf(t, [[22.4, 1.0], [25.6, 1.06]]), 1560);
  const items = [hallMan(t), oldMan(t), otherMan(t)].map((a) => ({ Y: a.Y, f: () => man(ctx, cam, a, HPAL) }));
  hall(ctx, cam, t, items);
}
// close: one more joint; the hand comes down
function S6a(ctx, t) {
  const c = t < 26.9 ? countAt(t, 11.7) : { k: 4, u: 0.35 };
  closeHand(ctx, t, { count: t < 27.6 ? c : null, u: t - 25.6, lower: io(t, 27.8, 28.8) });
}
// he rises and goes out through the arch into the light
function S6b(ctx, t) {
  const cam = camA(ctx, kf(t, [[28.8, 0], [30.6, -40], [33.4, -380]]), kf(t, [[28.8, 1.6], [30.6, 1.45], [33.4, 1.3]]), 1560);
  const items = [hallMan(t), oldMan(t), otherMan(t)].map((a) => ({ Y: a.Y, f: () => man(ctx, cam, a, HPAL) }));
  hall(ctx, cam, t, items);
}
// the quay: two fishermen mending a net; he greets them and sits with them
function S6c(ctx, t) {
  const cam = camA(ctx, kf(t, [[33.4, 180], [35.4, 300], [37.8, 340]]), kf(t, [[33.4, 1.15], [37.8, 1.28]]), 1540), P = todAt(t);
  const [F1, F2] = fishers(t), M = quayMan(t);
  const items = [actorItem(cam, P, F1), actorItem(cam, P, F2), actorItem(cam, P, M)];
  items.push({ Y: GY + 20, f: () => { if (F1.sx != null && F2.sx != null) net(ctx, cam, [handScr(F1, 1), handScr(F2, 1)], t); } });
  items.push({ Y: GY - 40, f: () => { basket(ctx, cam, 820, GY - 40, 40); basket(ctx, cam, 900, GY - 30, 34); } });
  seaWorld(ctx, cam, t, P, items, { rough: 0.3, gulls: [33.6, 7, 4, 700, -1, 1] });
}
// the foam of the sea, close at the water's edge, then the whole shore white with it
function S7a(ctx, t) { shoreClose(ctx, t, 37.8); }
function S7b(ctx, t) { const u = K.ease.inOutSine(K.prog(t, 41.0, 44.8)); pano(ctx, t, todAt(t), { x: K.lerp(250, 150, u), z: K.lerp(1.35, 1.12, u), y: K.lerp(-260, -160, u), rough: 1 }); }
// golden hour to dusk: back along the wet sand towards the mosque; the pages
function S8(ctx, t) {
  const M = beachMan(Math.min(t, 58)), u = K.ease.inOutSine(K.prog(t, 44.4, 58));
  const cam = camA(ctx, K.lerp(-1200, 700, u), K.lerp(1.05, 0.62, u), K.lerp(1560, 1500, u)), P = todAt(t);
  seaWorld(ctx, cam, t, P, [actorItem(cam, P, M)], { rough: 0.45, gulls: [46, 9, 5, 650, 1, 0.9] });
}
const SHOTS = [[0, S0, 0], [1.0, S1, 0.8], [8.6, S2, 0.7], [14.4, S3, 0.5], [18.4, S4, 0.5], [22.4, S5, 0.5], [25.6, S6a, 0.5], [28.8, S6b, 0.5],
  [33.4, S6c, 0.7], [37.8, S7a, 0.6], [41.0, S7b, 0.8], [44.4, S8, 0.9]];
function draw(ctx, t) {
  for (const k in HEAD) delete HEAD[k];
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][0]) i--;
  const nb = SHOTS[i + 1], pb = SHOTS[i];
  if (nb && nb[2] > 0 && t > nb[0] - nb[2] / 2) dissolve(ctx, t, pb[1], nb[1], K.prog(t, nb[0] - nb[2] / 2, nb[0] + nb[2] / 2));
  else if (i > 0 && pb[2] > 0 && t < pb[0] + pb[2] / 2) dissolve(ctx, t, SHOTS[i - 1][1], pb[1], K.prog(t, pb[0] - pb[2] / 2, pb[0] + pb[2] / 2));
  else pb[1](ctx, t);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.filter = 'none';
  counterOverlay(ctx, t);
  for (const k of ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7']) ANCH[k] = TOPC;
}
function dissolve(ctx, t, Af, Bf, u) {
  Af(ctx, t);
  BUFX.setTransform(1, 0, 0, 1, 0, 0); BUFX.globalAlpha = 1; BUFX.globalCompositeOperation = 'source-over'; BUFX.filter = 'none';
  BUFX.clearRect(0, 0, W, H);
  Bf(BUFX, t);
  ctx.save(); ctx.globalAlpha = K.ease.inOutSine(u); ctx.drawImage(BUF, 0, 0); ctx.restore();
}
function labelAt(key) { return ANCH[key] || null; }

export default {
  style: 'story_counting', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 220, bottom: 1000 }, hookBias: 0.1,
  endRegion: { top: 230, bottom: 1130 }, endBias: 0.22,
  scrim: 0.42, vignette: 0.45, grain: 0.045,
};
