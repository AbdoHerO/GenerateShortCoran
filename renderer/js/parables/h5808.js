// h5808 «أن رجلا سأل النبي ﷺ: أي الإسلام خير؟ قال: تطعم الطعام، وتقرأ السلام على من عرفت ومن لم تعرف» ('Abdullah ibn
// 'Amr; agreed upon) : STORY EPISODE. The narration tells only a question and its answer; the film stages the question
// (a man on the road, his question above him) and then the answer as a SAYING: everyday situations in which men act on it,
// built only from the hadith and its HadeethEnc explanation: «الإكثار من إطعام الفقراء، ويدخل فيه الصدقة والهدية والضيافة
// والوليمة» · «إلقاء السلام على كلِّ مسلم، عَرَفْتَه أوْ لم تَعْرِفْه» (+ «بهاتين الخصلتين يجتمع الإحسان بالقول والفعل»). Shots:
//   0  cover: golden hour under a palm-frond shade: a host hands bread to a traveller beside a shared tray (title over it)
//   1  hook + narrator line: dawn over an oasis town (NO figure while the narrator line names its narrator)
//   2  «أن رجلا سأل النبي ﷺ:»  the empty road at the edge of the town at sunrise (NO figure: the words are a caption at the
//      top, attached to no one)
//   3  «أي الإسلام خير؟»  a man (blue robe, white head-cloth, a staff) walks along the road; his question floats above him;
//      he faces no one and stops before no one: no figure, seat or place stands for the one he asked
//   4  «قال: «تطعم الطعام،»  NO figure: a clay oven glowing by a door, a basket of fresh round bread steaming (the answer is
//      a caption attached to no figure)
//   5  the host (cream robe, olive cloak, white turban) steps out of his door, takes the basket and gives bread to a poor
//      traveller sitting by the wall; the traveller lays his hand on his chest
//   6  noon under the shade: a shared tray of bread and dates; the host, the traveller and a neighbour eat together
//   7  «وتقرأ السلام»  afternoon in the lane: the host greets the man drawing water at the well; two passers-by greet
//   8  «على من عرفت»  a friend (rust robe) comes up the lane: raised hands, a handshake, hands on their chests
//   9  «ومن لم تعرف»  on the road out of town a stranger (ochre robe, sand head-cloth, staff and bundle) comes: the host
//      greets him first, they lay their hands on their chests; the host's open hand: come; they walk to the town together
//  10  golden hour to dusk: the four share the meal under the shade; the host hands the stranger bread; a lamp is lit;
//      the camera pulls back over the town (the hadith page, the source).
// The Prophet ﷺ is never shown or implied: no figure, hand, shadow, seat or place stands for him; the answer is never
// spoken by a figure on screen. Nothing for Allah; nothing of the unseen. Faceless adult men only (no women, no children).
// No text here: every string comes from render_data.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX;
const ANCH = {}, A = {};

// ------------------------------------------------------------------ characters
const LK = {
  Q: { skin: '#b4865f', beard: '#1e1610', robe: '#2e4a7a', wrap: '#f4eee0', wrapStyle: 'ghutra', trousers: '#2a3040', staff: '#6a4a2c' },        // the man who asks
  H: { skin: '#bd8e68', beard: '#2a1d14', robe: '#ece0c6', robe2: '#5f6f3c', cloak: true, wrap: '#fbf6ea', wrapStyle: 'turban', trousers: '#5a4a3a' }, // the host
  T: { skin: '#a87a58', beard: '#a09a8e', robe: '#8e7e62', wrap: '#cfc6b4', wrapStyle: 'cap', trousers: '#4a4034', bundle: '#6a5a44' },             // poor traveller
  G: { skin: '#c09272', beard: '#3a2c22', robe: '#5d6e88', wrap: '#f2ece0', wrapStyle: 'cap', trousers: '#3a3e4a' },                                 // neighbour
  F: { skin: '#b88a66', beard: '#1a1410', robe: '#9a4a2e', wrap: '#f4efe4', wrapStyle: 'turban', trousers: '#4a3428' },                              // friend
  S: { skin: '#b07e58', beard: '#4a3424', robe: '#9a7444', robe2: '#4a3a2a', cloak: true, wrap: '#d8c49a', wrapStyle: 'ghutra', trousers: '#4a3a2c', staff: '#5a3e24', bundle: '#7a5a3a' }, // stranger
  Ss: { skin: '#b07e58', beard: '#4a3424', robe: '#9a7444', robe2: '#4a3a2a', cloak: true, wrap: '#d8c49a', wrapStyle: 'ghutra', trousers: '#4a3a2c' },   // the stranger, seated (staff and bundle laid down)
  Tm: { skin: '#a87a58', beard: '#a09a8e', robe: '#8e7e62', wrap: '#cfc6b4', wrapStyle: 'cap', trousers: '#4a4034' },   // the traveller at the meal
  WM: { skin: '#b88a66', beard: '#5a4a3a', robe: '#4e6c7e', wrap: '#ddd6c6', wrapStyle: 'cap', trousers: '#3a3e44', rolled: true },
  P1: { skin: '#b4865f', beard: '#3a2a1e', robe: '#7a5a6e', wrap: '#ece4d0', wrapStyle: 'turban', trousers: '#3a3a40' },
  P2: { skin: '#c09272', beard: '#9a948a', robe: '#a08a62', wrap: '#f4efe4', wrapStyle: 'cap', trousers: '#44483a' },
};

// ------------------------------------------------------------------ time of day
const BASEP = { top: '#3f72b6', mid: '#8fb4da', low: '#ecdcc0', hor: '#f6e2b8', sunA: 1, sunX: 0.2, sunH: 420, cloudA: 0.7, cw: 0.15,
  grade: '#fff0d8', gradeA: 0.1, rim: '#ffe2b0', rimA: 0.6, key: '#fff2d8', keyA: 0.18, dir: -1, hazeC: '#eadcc4', hazeA: 0.3, dust: 0.2,
  shadowA: 0.42, glowC: '#ffe0a8', glowA: 0.08, shadowL: 1.1, star: 0, win: 0, night: 0, mist: 0 };
const T = (o) => ({ ...BASEP, ...o });
const TOD = {
  dawn: T({ top: '#2c3868', mid: '#7a6c9a', low: '#dc9e8e', hor: '#ffcc9c', sunA: 0, sunH: -20, cloudA: 0.55, cw: 0.9, grade: '#dca8a8', gradeA: 0.28,
    rim: '#ffb894', rimA: 0.5, key: '#ffd2b4', keyA: 0.08, hazeC: '#c4a2b8', hazeA: 0.5, dust: 0.06, shadowA: 0.24, glowC: '#ffae80', glowA: 0.16,
    shadowL: 0.4, star: 0.35, win: 0.7, mist: 1 }),
  sunrise: T({ top: '#40568e', mid: '#b29cae', low: '#ffc490', hor: '#ffe0aa', sunH: 110, cloudA: 0.6, cw: 0.75, grade: '#ffcfa0', gradeA: 0.2,
    rim: '#ffbe80', rimA: 0.85, key: '#ffe0b8', keyA: 0.16, hazeC: '#f0c6aa', hazeA: 0.42, dust: 0.3, shadowA: 0.36, glowC: '#ffbe70', glowA: 0.2,
    shadowL: 1.7, mist: 0.5, win: 0.15 }),
  morning: T({}),
  noon: T({ top: '#3a78c4', mid: '#9cc4e6', low: '#e8e4d0', hor: '#f8eccc', sunX: 0.5, sunH: 760, cloudA: 0.55, grade: '#fff4e0', gradeA: 0.06,
    rimA: 0.4, keyA: 0.22, shadowL: 0.6, dust: 0.15 }),
  after: T({ top: '#3c6cb0', mid: '#94b8d8', low: '#f0dcb8', hor: '#f8dcaa', sunX: 0.78, sunH: 380, cloudA: 0.65, cw: 0.35, grade: '#ffe6c4', gradeA: 0.14,
    rim: '#ffd09a', rimA: 0.7, keyA: 0.18, dir: 1, shadowL: 1.3, dust: 0.25 }),
  golden: T({ top: '#465c9a', mid: '#bc98a6', low: '#ffb884', hor: '#ffd49a', sunX: 0.82, sunH: 150, cloudA: 0.75, cw: 0.8, grade: '#ffcf9c', gradeA: 0.2,
    rim: '#ffb46c', rimA: 0.92, key: '#ffd6a8', keyA: 0.18, hazeC: '#f2b890', hazeA: 0.45, dust: 0.35, shadowA: 0.36, glowC: '#ffb060', glowA: 0.24,
    shadowL: 1.8, dir: 1, mist: 0.2 }),
  sunset: T({ top: '#2e3a6e', mid: '#8a6a86', low: '#f09a7a', hor: '#ffa868', sunX: 0.84, sunH: 30, sunA: 0.8, cloudA: 0.8, cw: 0.95, grade: '#e6a68a', gradeA: 0.32,
    rim: '#ff9e64', rimA: 0.7, key: '#ffb880', keyA: 0.14, hazeC: '#d6a890', hazeA: 0.4, dust: 0.12, shadowA: 0.3, glowC: '#ff9a58', glowA: 0.22,
    shadowL: 0.9, dir: 1, win: 0.5, mist: 0.3, night: 0.3 }),
  dusk: T({ top: '#151d3e', mid: '#3c3c6c', low: '#8c627a', hor: '#c27c6a', sunA: 0, sunX: 0.84, sunH: -40, cloudA: 0.45, cw: 0.9, grade: '#8a94c4', gradeA: 0.42,
    rim: '#ffb070', rimA: 0.4, key: '#ffc890', keyA: 0.08, hazeC: '#6c6c92', hazeA: 0.35, dust: 0.02, shadowA: 0.24, glowA: 0.06, shadowL: 0.2,
    dir: 1, star: 0.8, win: 1, mist: 0.4, night: 1 }),
};
function todAt(t) {
  return K.palAt(t, [[0, TOD.dawn], [7, TOD.dawn], [12.5, TOD.sunrise], [17.5, TOD.morning], [28.6, TOD.morning], [29.4, TOD.noon], [32.6, TOD.noon],
    [33.4, TOD.after], [44.0, TOD.after], [45.0, TOD.golden], [50, TOD.golden], [55, TOD.sunset], [60.9, TOD.dusk]]);
}

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const REST = [[-0.02, -0.5], [0.02, -0.49]], CHEST = [0.07, -0.66], CHS = [0.05, -0.29], KNEE = [[0.17, -0.17], [0.19, -0.16]], GREET = [0.12, -0.98];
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
function toLocal(a, X, Y) { const s = MH * (a.sc || 1), f = Math.sign(a.facing) || 1; return [((X - a.X) / s) * f, (Y - a.Y) / s]; }
function handScr(a, i) { const h = a.pose._hands?.[i] || a.pose.hands[i]; return [a.sx + a.facing * h[0] * a.s, a.sy + h[1] * a.s]; }
function castShadow(ctx, sx, sy, s, P, al = 1) {
  const L = P.shadowL;
  if (L <= 0.05) return;
  ctx.save(); ctx.globalAlpha = 0.2 * Math.min(1, L) * al;
  ctx.translate(sx, sy); ctx.transform(1, 0, -P.dir * L * 0.9, 0.12, 0, 0);
  ctx.drawImage(K.glowSprite('#1a0e06'), -s * 0.16, -s * 1.0, s * 0.32, s * 1.0);
  ctx.restore();
}
function man(ctx, cam, a, P) {
  const [x, y, z] = K.proj(cam, a.X, a.Y, 1), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  a.sx = x; a.sy = y; a.s = s;
  if (x < -s || x > W + s || al <= 0.01) return a;
  if (a.pose.mode === 'stand' && !a.shade) castShadow(ctx, x, y, s, P, al);
  K.figure(ctx, x, y, s, a.facing, a.pose, a.look, light(P, { shade: a.shade }), { shadowA: P.shadowA * al, alpha: al });
  return a;
}
const walk = (a, dist, lean = 0.05) => { a.pose = K.walkPose(dist / (MH * (a.sc || 1)), { lean, staff: !!a.look.staff }); return a; };
const actorItem = (cam, P, a) => ({ Y: a.Y, f: () => { man(cam.ctx, cam, a, P); if (a.draw && (a.alpha ?? 1) > 0.01) a.draw(cam.ctx, cam, a); } });

// ------------------------------------------------------------------ painting (setup)
function paintClouds() {
  const base = K.paintSky({ w: 2160, h: 900, seed: 73, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.2, y1: 0.85, cover: 0.32, col: '#c9cfdc', lit: '#ffffff', litBottom: 0.75, sx: 640, sy: 70, flat: false } });
  return [base, K.tint(base, '#ff9c70', 0.6, { lift: '#ff8a70', liftA: 0.14 })];
}
function paintFar() {
  const r1 = K.paintRidge({ w: 2600, h: 640, seed: 27, top: 260, amp: 170, cells: 3, oct: 5, stops: [[0, '#b08a7c'], [0.5, '#9a7468'], [1, '#86645a']], paint: 0.7, rim: { col: '#ffe8d0', a: 0.35, w: 2 },
    deco: (x, ry) => { for (let i = 0; i < 220; i++) { const u = K.rnd(i, 31) * 2600, y = ry(u) + 10 + K.rnd(i, 32) * 300; x.strokeStyle = K.rgba(K.rnd(i, 33) > 0.5 ? '#6a4a40' : '#d8b0a0', 0.25); x.lineWidth = 2; x.beginPath(); x.moveTo(u, y); x.lineTo(u + 20 + K.rnd(i, 34) * 40, y + 30 + K.rnd(i, 35) * 60); x.stroke(); } } });
  A.far1 = { variants: [r1.c], p: 0.04, x0: -1300, y0: -660, tile: true };
  const r2 = K.paintRidge({ w: 2800, h: 560, seed: 35, top: 250, amp: 80, cells: 5, oct: 4, stops: [[0, '#8a7262'], [0.4, '#7a6656'], [1, '#6a5a4a']], paint: 0.5, rim: { col: '#ffe0c0', a: 0.2, w: 2 } });
  A.far2 = { variants: [r2.c], p: 0.09, x0: -1400, y0: -440, tile: true };
}
function palmShape(x, px, base, hh, lean, col, trunk) {
  x.strokeStyle = trunk; x.lineWidth = hh * 0.035; x.lineCap = 'round';
  x.beginPath(); x.moveTo(px, base); x.quadraticCurveTo(px + lean * 0.4, base - hh * 0.55, px + lean, base - hh); x.stroke();
  x.strokeStyle = K.rgba('#000000', 0.18); x.lineWidth = hh * 0.008;
  for (let k = 1; k < 14; k++) { const u = k / 14, yy = base - hh * u, xx = px + lean * (0.4 * 2 * u * (1 - u) + u * u); x.beginPath(); x.moveTo(xx - hh * 0.018, yy); x.lineTo(xx + hh * 0.018, yy - hh * 0.01); x.stroke(); }
  const tx = px + lean, ty = base - hh;
  x.fillStyle = col;
  for (let f = 0; f < 11; f++) {
    const a = -Math.PI / 2 + (f / 10 - 0.5) * 3.7, L = hh * (0.3 + 0.06 * (f % 3));
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.6 + L * 0.35;
    x.beginPath(); x.moveTo(tx, ty); x.quadraticCurveTo(tx + Math.cos(a) * L * 0.6, ty + Math.sin(a) * L * 0.6 - L * 0.16, ex, ey);
    x.quadraticCurveTo(tx + Math.cos(a) * L * 0.5, ty + Math.sin(a) * L * 0.5 + L * 0.04, tx, ty + 4); x.fill();
  }
  x.fillStyle = '#b86a2a'; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(tx + s * hh * 0.04, ty + hh * 0.05, hh * 0.025, hh * 0.04, 0, 0, K.TAU); x.fill(); }
}
const OW = 3000, OH = 720, OP = 0.3, OWIN = [];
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
// the lane (X -2400 .. 1800): mud-brick houses; the host's house (X -800 .. -360) with its doorway (the leaf is drawn per
// frame); the plain wall behind the shade (X -360 .. 360). Beyond 1800: the road out of the town (palms, low walls).
const RW = { X0: -2400, X1: 1800, top: 720 };
const DOOR = { X: -610, W: 104, H: 206 };
function paintRow() {
  const pad = 20, w = RW.X1 - RW.X0, top = RW.top;
  const [c, x] = K.mk((w + 2 * pad) * PS, (top + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, top * PS);
  const L = (X) => X - RW.X0;
  for (let i = 0; i < 20; i++) palmShape(x, 60 + i * 215 + K.rnd(i, 71) * 90, -170, 380 + K.rnd(i, 72) * 140, (K.rnd(i, 73) - 0.5) * 70, K.shade('#55783c', (K.rnd(i, 74) - 0.5) * 0.2), '#7a6448');
  const blocks = [];
  let X = RW.X0 - 10, i = 0;
  while (X < -820) { const bw = 160 + K.rnd(i, 81) * 130; blocks.push({ x0: X, bw: Math.min(bw, -820 - X), bh: 200 + K.rnd(i, 82) * 130, i }); X += bw + 6; i++; }
  blocks.push({ x0: -810, bw: 446, bh: 268, i: 99, host: true });
  blocks.push({ x0: -360, bw: 720, bh: 232, i: 98, plain: true });
  X = 366;
  while (X < RW.X1) { const bw = 160 + K.rnd(i, 81) * 130; blocks.push({ x0: X, bw, bh: 200 + K.rnd(i, 82) * 130, i }); X += bw + 6; i++; }
  for (const b of blocks) {
    const { bw, bh, i: k } = b, x0 = L(b.x0);
    const col = b.plain ? '#d2b08a' : b.host ? '#dcbc90' : ['#d8b88c', '#cba47c', '#e0c49c', '#c49c72'][k % 4];
    x.fillStyle = col; x.fillRect(x0, -bh, bw, bh);
    for (let q = 0; q < (bw * bh) / 240; q++) K.dab(x, x0 + K.rnd(q + k * 991, 83) * bw, -K.rnd(q + k * 991, 84) * bh, 16 + K.rnd(q, 85) * 50, 3 + K.rnd(q, 86) * 6, (K.rnd(q, 87) - 0.5) * 0.3, K.shade(col, (K.rnd(q + k, 88) - 0.5) * 0.16), 0.3, q + k * 3000, 3);
    x.fillStyle = K.shade(col, 0.1); x.fillRect(x0 - 4, -bh - 12, bw + 8, 14);
    x.fillStyle = '#5a3e26'; for (let u = x0 + 14; u < x0 + bw - 8; u += 34) x.fillRect(u, -bh + 8, 10, 8);
    if (b.plain) {
      x.fillStyle = '#3a2618'; x.fillRect(L(160), -170, 40, 46); x.strokeStyle = '#8a6440'; x.lineWidth = 3; for (let q = 1; q < 4; q++) { x.beginPath(); x.moveTo(L(160) + q * 10, -170); x.lineTo(L(160) + q * 10, -124); x.stroke(); }
    } else if (b.host) {
      // the host's doorway (dark; the wooden leaf is drawn per frame), its lintel, a window with a wooden grille
      const dx = L(DOOR.X);
      x.fillStyle = '#e4c89e'; x.fillRect(dx - DOOR.W / 2 - 12, -DOOR.H - 12, DOOR.W + 24, DOOR.H + 12);
      const dg = x.createLinearGradient(0, -DOOR.H, 0, 0); dg.addColorStop(0, '#1c120c'); dg.addColorStop(1, '#3a2818');
      x.fillStyle = dg; x.beginPath(); x.roundRect(dx - DOOR.W / 2, -DOOR.H, DOOR.W, DOOR.H, [8, 8, 0, 0]); x.fill();
      x.fillStyle = '#5a3a22'; x.fillRect(dx - DOOR.W / 2 - 22, -DOOR.H - 26, DOOR.W + 44, 14);
      x.fillStyle = '#3a2618'; x.fillRect(L(-470), -200, 50, 56); x.strokeStyle = '#8a6440'; x.lineWidth = 3; for (let q = 1; q < 5; q++) { x.beginPath(); x.moveTo(L(-470) + q * 10, -200); x.lineTo(L(-470) + q * 10, -144); x.stroke(); }
      x.fillStyle = 'rgba(20,12,6,0.18)'; x.fillRect(x0 + bw - 18, -bh, 18, bh);
    } else {
      const dx = x0 + bw * (0.25 + 0.5 * K.rnd(k, 89));
      x.fillStyle = '#3a2618'; x.beginPath(); x.roundRect(dx - 30, -156, 60, 156, [6, 6, 0, 0]); x.fill();
      x.fillStyle = '#7a5434'; x.fillRect(dx - 26, -150, 24, 150); x.fillRect(dx + 2, -150, 24, 150);
      x.fillStyle = '#5a3a22'; x.fillRect(dx - 40, -170, 80, 12);
      if (bh > 250) { x.fillStyle = '#3a2618'; x.fillRect(x0 + bw * 0.66, -bh + 50, 34, 40); }
      x.fillStyle = 'rgba(20,12,6,0.18)'; x.fillRect(x0 + bw - 18, -bh, 18, bh);
    }
  }
  return { c, X0: RW.X0 - pad, Y0: FB - top, w: w + 2 * pad, h: top + 6 };
}
// the road out of the town: tall palms, a low crumbling wall, bushes (X 1820 .. 3800)
const RS = { X0: 1820, X1: 3800, top: 620 };
function paintRoadside() {
  const pad = 20, w = RS.X1 - RS.X0, top = RS.top, [c, x] = K.mk((w + 2 * pad) * PS, (top + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, top * PS);
  for (let i = 0; i < 12; i++) palmShape(x, 40 + i * 170 + K.rnd(i, 121) * 80, -10 - K.rnd(i, 122) * 30, 360 + K.rnd(i, 123) * 200, (K.rnd(i, 124) - 0.5) * 80, K.shade('#55783c', (K.rnd(i, 125) - 0.5) * 0.25), '#7a6448');
  // a low mud wall along the gardens, with gaps
  for (let i = 0; i < 9; i++) {
    const u = i * 230 + K.rnd(i, 126) * 40, ww = 150 + K.rnd(i, 127) * 60, hh = 70 + K.rnd(i, 128) * 30, col = '#cfae84';
    x.fillStyle = col; x.beginPath(); x.moveTo(u, 0); x.lineTo(u, -hh); x.lineTo(u + ww * 0.3, -hh - 6); x.lineTo(u + ww, -hh + 10); x.lineTo(u + ww, 0); x.closePath(); x.fill();
    x.fillStyle = K.rgba('#5a3e26', 0.2); x.fillRect(u, -8, ww, 8);
    for (let k = 0; k < 2; k++) {
      const bx = u + ww * (0.2 + 0.6 * K.rnd(i * 4 + k, 130)), by = -hh - 4;
      for (let q = 0; q < 14; q++) { const a = Math.PI + K.rnd(q, i * 9 + k + 131) * Math.PI, d = 6 + K.rnd(q, i * 9 + k + 132) * 26; x.fillStyle = K.shade('#5a7a3a', (K.rnd(q, i * 9 + k + 133) - 0.5) * 0.35); x.beginPath(); x.ellipse(bx + Math.cos(a) * d * 1.3, by + Math.sin(a) * d * 0.8, 7 + K.rnd(q, i + 134) * 5, 5 + K.rnd(q, i + 135) * 3, a, 0, K.TAU); x.fill(); }
    }
  }
  return { c, X0: RS.X0 - pad, Y0: FB - top, w: w + 2 * pad, h: top + 6 };
}
const GW = 2400, GY0 = FB - 70;
function paintEarth() {
  const Hc = 560, [c, x] = K.mk(GW, Hc);
  const g = x.createLinearGradient(0, 0, 0, Hc); g.addColorStop(0, '#cfb48a'); g.addColorStop(1, '#a88c62');
  x.fillStyle = g; x.fillRect(0, 0, GW, Hc);
  for (let i = 0; i < 1000; i++) {
    const cx = K.rnd(i, 91) * GW, cy = Math.pow(K.rnd(i, 92), 0.9) * Hc, L = (20 + K.rnd(i, 93) * 70) * (0.6 + cy / 400);
    for (const ox of [-GW, 0, GW]) K.dab(x, cx + ox, cy, L, 3 + cy / 140, 0, K.shade('#c2a67a', (K.rnd(i, 94) - 0.5) * 0.24), 0.25, i + 6100, 3);
  }
  const py = GY - GY0;
  x.fillStyle = 'rgba(236,214,172,0.18)'; x.fillRect(0, py - 26, GW, 52);
  for (let i = 0; i < 300; i++) { const cx = K.rnd(i, 95) * GW, cy = K.rnd(i, 96) * Hc, r = (1.5 + K.rnd(i, 97) * 3) * (0.6 + cy / 300); x.fillStyle = K.rgba('#5a4026', 0.2); x.beginPath(); x.ellipse(cx, cy, r * 1.3, r * 0.6, 0, 0, K.TAU); x.fill(); x.fillStyle = K.shade('#c8ae84', (K.rnd(i, 98) - 0.5) * 0.3); x.beginPath(); x.ellipse(cx, cy - r * 0.2, r * 1.1, r * 0.55, 0, 0, K.TAU); x.fill(); }
  for (let i = 0; i < 90; i++) { const cx = K.rnd(i, 99) * GW, cy = 6 + K.rnd(i, 100) * 30, n = 4; x.strokeStyle = K.shade('#8a8a4a', (K.rnd(i, 101) - 0.5) * 0.3); x.lineWidth = 2; for (let k = 0; k < n; k++) { const a = (k / (n - 1) - 0.5) * 1.2; for (const ox of [-GW, 0, GW]) { x.beginPath(); x.moveTo(cx + ox, cy); x.lineTo(cx + ox + Math.sin(a) * 14, cy - 14 * Math.cos(a)); x.stroke(); } } }
  return c;
}
const SHD = { x0: -330, x1: 330, yB: FB + 10, yF: GY + 74, h0: 446, h1: 500 };
function paintFronds() {
  const w = SHD.x1 - SHD.x0 + 120, h = 120, [c, x] = K.mk(w * PS, h * PS);
  x.scale(PS, PS);
  x.fillStyle = '#6a4a2c'; x.fillRect(0, 70, w, 12); x.fillRect(0, 40, w, 10);
  for (let i = 0; i < 420; i++) {
    const u = K.rnd(i, 111) * w, v = 20 + K.rnd(i, 112) * 70, L = 50 + K.rnd(i, 113) * 70, a = (K.rnd(i, 114) - 0.5) * 0.5 + (K.rnd(i, 115) > 0.5 ? 0 : Math.PI);
    const col = K.shade(K.rnd(i, 116) > 0.35 ? '#b89a5e' : '#8a9a52', (K.rnd(i, 117) - 0.5) * 0.3);
    x.strokeStyle = col; x.lineWidth = 2.6; x.beginPath(); x.moveTo(u, v); x.lineTo(u + Math.cos(a) * L, v + Math.sin(a) * L * 0.25); x.stroke();
    for (let k = 1; k < 7; k++) { const px = u + Math.cos(a) * L * k / 7, py = v + Math.sin(a) * L * 0.25 * k / 7; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a + 0.9) * 10, py + 9); x.stroke(); }
  }
  for (let i = 0; i < 120; i++) { const u = K.rnd(i, 118) * w; x.strokeStyle = K.shade('#a88a50', (K.rnd(i, 119) - 0.5) * 0.3); x.lineWidth = 2; x.beginPath(); x.moveTo(u, 86); x.lineTo(u + (K.rnd(i, 120) - 0.5) * 10, 100 + K.rnd(i, 121) * 18); x.stroke(); }
  return c;
}
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H);
  A.clouds = paintClouds();
  paintFar(); paintOasis();
  A.row = paintRow(); A.road = paintRoadside(); A.earth = paintEarth(); A.fronds = paintFronds();
}

// ------------------------------------------------------------------ sky, layers, finish
function sky(ctx, cam, t, P) {
  const hz = cam.hy - 40 * cam.z, g = ctx.createLinearGradient(0, hz - 1500, 0, hz + 30);
  g.addColorStop(0, P.top); g.addColorStop(0.45, P.mid); g.addColorStop(0.82, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  if (P.star > 0.02) K.stars(ctx, t, { n: 180, y0: 0, y1: Math.max(10, hz - 500), a: P.star, seed: 23 });
  const sx = P.sunX * W - cam.x * 0.02, sy = hz - P.sunH - 300;
  if (P.sunA > 0.01) { K.glow(ctx, sx, sy, 560, P.glowC, 0.3 * P.sunA); K.sun(ctx, sx, sy, 30, P.sunA, { col: '#fff3d6', halo: P.glowC }); }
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
    ctx.drawImage(K.glowSprite('#f2e2e6'), x, y - 60, 1800, 130);
    ctx.drawImage(K.glowSprite('#f2e2e6'), x - 2100, y - 50, 1800, 120);
  }
  ctx.restore();
}
function finish(ctx, cam, t, P, o = {}) {
  grade(ctx, P);
  const hz = cam.hy - 40 * cam.z;
  if (P.glowA > 0) K.glow(ctx, P.sunX * W, hz - P.sunH - 300, 1300, P.glowC, P.glowA, 'lighter', 0.55);
  if (o.rays > 0.01 && P.sunA > 0.05) K.rays(ctx, P.sunX * W - cam.x * 0.02, hz - P.sunH - 300, 1900, '#ffe0a8', 0.14 * o.rays * P.sunA, t, { n: 9, spread: 0.9, dir: Math.PI * (P.sunX > 0.5 ? 0.72 : 0.28), width: 0.06, seed: 7 });
  if (P.dust > 0.02) K.motes(ctx, t, { n: 26, y0: 500, y1: 1700, col: '#ffe8bf', a: P.dust, r: [1.2, 3], rise: 8, seed: 97 });
}

// ------------------------------------------------------------------ props
const WELL = { X: -1160, Y: FB + 22 };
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
function post(ctx, cam, X, Y) {
  const z = cam.z, [x, yb] = K.proj(cam, X, Y, 1), [, yt] = K.proj(cam, X, GY - SHD.h0 - 10, 1);
  if (x < -60 || x > W + 60) return;
  const g = ctx.createLinearGradient(x - 10 * z, 0, x + 10 * z, 0); g.addColorStop(0, '#8a6e50'); g.addColorStop(0.5, '#6e5640'); g.addColorStop(1, '#4a3a2a');
  ctx.fillStyle = g; ctx.fillRect(x - 10 * z, yt, 20 * z, yb - yt);
  ctx.strokeStyle = 'rgba(30,20,10,0.3)'; ctx.lineWidth = Math.max(1, 1.5 * z);
  for (let k = 1; k < 16; k++) { const yy = K.lerp(yb, yt, k / 16); ctx.beginPath(); ctx.moveTo(x - 10 * z, yy); ctx.lineTo(x + 10 * z, yy - 4 * z); ctx.stroke(); }
}
function shadeBack(ctx, cam, t, P) {
  const z = cam.z;
  const [m0, my0] = K.proj(cam, SHD.x0 + 30, FB + 24, 1), [m1, my1] = K.proj(cam, SHD.x1 - 30, GY + 44, 1);
  if (m1 > -100 && m0 < W + 100) {
    ctx.fillStyle = '#c8a866'; ctx.beginPath(); ctx.moveTo(m0 + 20 * z, my0); ctx.lineTo(m1 + 20 * z, my0); ctx.lineTo(m1, my1); ctx.lineTo(m0, my1); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.clip(); ctx.strokeStyle = K.rgba('#8a6a3a', 0.45); ctx.lineWidth = Math.max(1, 1.6 * z);
    for (let k = 0; k < 30; k++) { const yy = K.lerp(my0, my1, k / 30); ctx.beginPath(); ctx.moveTo(m0 - 20 * z, yy); ctx.lineTo(m1 + 40 * z, yy); ctx.stroke(); }
    ctx.fillStyle = K.rgba('#7a3a2a', 0.5); ctx.fillRect(m0 - 20 * z, K.lerp(my0, my1, 0.1), m1 - m0 + 60 * z, 4 * z); ctx.fillRect(m0 - 20 * z, K.lerp(my0, my1, 0.9), m1 - m0 + 60 * z, 4 * z);
    ctx.restore();
  }
  const [s0, sy0] = K.proj(cam, SHD.x0 + 60, FB + 6, 1), [s1, sy1] = K.proj(cam, SHD.x1 + 80, GY + 80, 1);
  ctx.save(); ctx.globalAlpha = 0.5 * Math.min(1, P.shadowL + 0.3);
  ctx.drawImage(K.glowSprite('#2a1808'), s0 - 80 * z, sy0 - 30 * z, s1 - s0 + 160 * z, sy1 - sy0 + 60 * z); ctx.restore();
  for (const X of [SHD.x0, 0, SHD.x1]) post(ctx, cam, X, SHD.yB);
}
function shadeFront(ctx, cam, t, P, lampA = 0) {
  for (const X of [SHD.x0, SHD.x1]) post(ctx, cam, X, SHD.yF);
  const z = cam.z, [x, y] = K.proj(cam, SHD.x0 - 60 + 2 * Math.sin(t * 0.8), GY - SHD.h1 - 20, 1);
  ctx.drawImage(A.fronds, x, y, (SHD.x1 - SHD.x0 + 120) * z, 120 * z);
  // a small lantern hanging from the roof beam (lit at dusk)
  const sw = 0.05 * Math.sin(t * 1.3), [lx, ly] = K.proj(cam, 170, GY - SHD.h1 + 70, 1), L = 70 * z;
  const bx = lx + Math.sin(sw) * L, by = ly + Math.cos(sw) * L;
  ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = Math.max(1, 1.6 * z); ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(bx, by); ctx.stroke();
  ctx.fillStyle = '#6a4a2a'; ctx.fillRect(bx - 12 * z, by, 24 * z, 6 * z); ctx.fillRect(bx - 12 * z, by + 34 * z, 24 * z, 6 * z);
  ctx.fillStyle = lampA > 0.05 ? K.mix('#7a6a50', '#ffd27a', lampA) : 'rgba(220,210,190,0.5)'; ctx.fillRect(bx - 9 * z, by + 6 * z, 18 * z, 28 * z);
  if (lampA > 0.01) { const fl = 0.88 + 0.12 * Math.sin(t * 11) * Math.sin(t * 6.1); K.glow(ctx, bx, by + 20 * z, 300 * z * fl, '#ffb050', 0.45 * lampA); K.glow(ctx, bx, by + 20 * z, 60 * z, '#fff0c0', 0.7 * lampA); }
}
function dapple(ctx, cam, t, P, a = 1) {
  if (P.sunA < 0.1 || a <= 0.01) return;
  for (let i = 0; i < 16; i++) {
    const X = SHD.x0 + 40 + K.rnd(i, 131) * (SHD.x1 - SHD.x0 - 80) + 10 * Math.sin(t * 0.5 + i), Y = FB + 30 + K.rnd(i, 132) * 110;
    const [x, y, z] = K.proj(cam, X, Y, 1), fl = 0.6 + 0.4 * Math.sin(t * 0.9 + i * 2.1);
    K.glow(ctx, x, y, 34 * z, '#fff0c8', 0.22 * fl * a, 'lighter', 0.4);
  }
}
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
// round flatbread: a toasted disc (lying: squashed; held: upright)
function bread(ctx, x, y, r, sq = 0.35, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = '#b07a3a'; ctx.beginPath(); ctx.ellipse(0, r * 0.06, r, r * sq + r * 0.06, 0, 0, K.TAU); ctx.fill();
  const g = ctx.createRadialGradient(-r * 0.2, -r * sq * 0.3, r * 0.1, 0, 0, r); g.addColorStop(0, '#f2cc86'); g.addColorStop(1, '#c88e48');
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, r, r * sq, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.rgba('#8a5a28', 0.5); for (let k = 0; k < 7; k++) { ctx.beginPath(); ctx.ellipse((K.rnd(k, 141) - 0.5) * r * 1.3, (K.rnd(k, 142) - 0.5) * r * sq * 1.2, r * 0.09, r * 0.09 * sq * 1.4, 0, 0, K.TAU); ctx.fill(); }
  ctx.restore();
}
function steam(ctx, t, x, y, z, a = 1, n = 5) {
  for (let i = 0; i < n; i++) {
    const u = ((t * 0.35 + i / n) % 1), px = x + Math.sin(t * 1.3 + i * 2) * 14 * z + (i - n / 2) * 8 * z, py = y - u * 120 * z;
    K.puff(ctx, px, py, (14 + 30 * u) * z, '#fffaf0', 0.22 * a * Math.sin(Math.PI * u), i, t * 0.2 + i);
  }
}
const BASKET = { X: -450, Y: FB + 52 }, OVEN = { X: -350, Y: FB + 34 };
function breadBasket(ctx, x, y, r, n = 6) {
  ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), x - r * 1.3, y - r * 0.14, r * 2.6, r * 0.3); ctx.restore();
  const g = ctx.createLinearGradient(x - r, 0, x + r, 0); g.addColorStop(0, '#c9a35e'); g.addColorStop(0.5, '#b08a48'); g.addColorStop(1, '#86662e');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - r, y - r * 0.55); ctx.lineTo(x + r, y - r * 0.55); ctx.lineTo(x + r * 0.8, y); ctx.lineTo(x - r * 0.8, y); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#6a4e22', 0.6); ctx.lineWidth = Math.max(1, r * 0.04);
  for (let k = 1; k < 4; k++) { const yy = y - r * 0.55 * (k / 4); ctx.beginPath(); ctx.moveTo(x - r * (0.8 + 0.2 * k / 4), yy); ctx.lineTo(x + r * (0.8 + 0.2 * k / 4), yy); ctx.stroke(); }
  for (let k = 0; k < n; k++) bread(ctx, x + (K.rnd(k, 143) - 0.5) * r * 0.9, y - r * 0.6 - k * r * 0.09, r * 0.62, 0.3, (K.rnd(k, 144) - 0.5) * 0.2);
}
function oven(ctx, cam, t, P) {
  const [x, y, z] = K.proj(cam, OVEN.X, OVEN.Y, 1);
  if (x < -150 * z || x > W + 150 * z) return;
  ctx.save(); ctx.globalAlpha = 0.4; ctx.drawImage(K.glowSprite('#000000'), x - 80 * z, y - 10 * z, 160 * z, 22 * z); ctx.restore();
  const g = ctx.createLinearGradient(x - 60 * z, 0, x + 60 * z, 0); g.addColorStop(0, '#c08a5a'); g.addColorStop(0.5, '#a8704a'); g.addColorStop(1, '#7a4e32');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - 62 * z, y); ctx.bezierCurveTo(x - 66 * z, y - 120 * z, x - 26 * z, y - 140 * z, x - 18 * z, y - 140 * z); ctx.lineTo(x + 18 * z, y - 140 * z); ctx.bezierCurveTo(x + 26 * z, y - 140 * z, x + 66 * z, y - 120 * z, x + 62 * z, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#5a3a24'; ctx.beginPath(); ctx.ellipse(x, y - 140 * z, 19 * z, 5 * z, 0, 0, K.TAU); ctx.fill();
  // the glowing mouth at its foot
  const fl = 0.85 + 0.15 * Math.sin(t * 9) * Math.sin(t * 5.3);
  ctx.fillStyle = '#2a1408'; ctx.beginPath(); ctx.ellipse(x + 8 * z, y - 22 * z, 22 * z, 18 * z, 0, Math.PI, 0); ctx.fill();
  ctx.fillStyle = K.rgba('#ff9a3a', 0.9 * fl); ctx.beginPath(); ctx.ellipse(x + 8 * z, y - 18 * z, 15 * z, 11 * z, 0, Math.PI, 0); ctx.fill();
  K.glow(ctx, x + 8 * z, y - 18 * z, 90 * z * fl, '#ff9a40', 0.5);
  for (let i = 0; i < 4; i++) { const u = (t * 0.25 + i / 4) % 1; K.puff(ctx, x + Math.sin(t + i) * 10 * z, y - 150 * z - u * 220 * z, (16 + 40 * u) * z, '#d8d0c8', 0.18 * Math.sin(Math.PI * u), i, t * 0.1 + i); }
}
function doorLeaf(ctx, cam, open) {
  const [x0, yb, z] = K.proj(cam, DOOR.X - DOOR.W / 2, FB, 1), dw = DOOR.W * z, dh = DOOR.H * z;
  if (x0 > W || x0 + dw < 0) return;
  const w = dw * (1 - 0.82 * open);
  ctx.fillStyle = K.shade('#6e4c2e', -0.2 * open); ctx.fillRect(x0 + (dw - w), yb - dh, w, dh);
  ctx.strokeStyle = K.rgba('#2a1a10', 0.45); ctx.lineWidth = Math.max(1, 2 * z);
  for (let k = 1; k < 5; k++) { const xx = x0 + (dw - w) + (w * k) / 5; ctx.beginPath(); ctx.moveTo(xx, yb - dh); ctx.lineTo(xx, yb); ctx.stroke(); }
  for (const yy of [0.25, 0.75]) { ctx.fillStyle = '#3a2a1c'; ctx.fillRect(x0 + (dw - w), yb - dh * yy, w, 5 * z); }
  ctx.fillStyle = '#c8a050'; ctx.beginPath(); ctx.arc(x0 + (dw - w) + w * 0.18, yb - dh * 0.5, 4 * z, 0, K.TAU); ctx.fill();
}
// the shared tray: a round copper tray with bread, dates and a bowl
const TRAY = { X: 0, Y: GY + 22 };
function tray(ctx, cam, t, eaten = 0) {
  const [x, y, z] = K.proj(cam, TRAY.X, TRAY.Y, 1);
  if (x < -150 * z || x > W + 150 * z) return;
  ctx.save(); ctx.globalAlpha = 0.4; ctx.drawImage(K.glowSprite('#000000'), x - 100 * z, y - 10 * z, 200 * z, 24 * z); ctx.restore();
  ctx.fillStyle = '#8a5428'; ctx.beginPath(); ctx.ellipse(x, y - 4 * z, 92 * z, 20 * z, 0, 0, K.TAU); ctx.fill();
  const g = ctx.createLinearGradient(x - 90 * z, 0, x + 90 * z, 0); g.addColorStop(0, '#d89a58'); g.addColorStop(0.5, '#f0c080'); g.addColorStop(1, '#b07438');
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y - 8 * z, 86 * z, 17 * z, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#e8e0d0'; ctx.beginPath(); ctx.ellipse(x + 20 * z, y - 16 * z, 26 * z, 9 * z, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#f6f0e0'; ctx.beginPath(); ctx.ellipse(x + 20 * z, y - 19 * z, 20 * z, 5 * z, 0, 0, K.TAU); ctx.fill();
  const nb = Math.max(1, 4 - Math.floor(eaten));
  for (let k = 0; k < nb; k++) bread(ctx, x - 50 * z + k * 16 * z, y - 12 * z - (k % 2) * 4 * z, 22 * z, 0.3, -0.1 + k * 0.06);
  for (let k = 0; k < 12; k++) { ctx.fillStyle = k % 3 ? '#6a2c14' : '#8a3c1c'; ctx.beginPath(); ctx.ellipse(x + 52 * z + (K.rnd(k, 151) - 0.5) * 28 * z, y - 12 * z - K.rnd(k, 152) * 8 * z, 5 * z, 3.4 * z, K.rnd(k, 153), 0, K.TAU); ctx.fill(); }
  steam(ctx, t, x + 20 * z, y - 24 * z, z, 0.6, 3);
}

// ------------------------------------------------------------------ the set
// o: {rays, doves, birds, pull, door, basket, tray, eaten, lamp, dapple}
function townSet(ctx, cam, t, P, items, o = {}) {
  sky(ctx, cam, t, P);
  K.drawLayer(ctx, cam, A.far1, 0); K.haze(ctx, cam.hy - 180 * cam.z, 170, P.hazeC, P.hazeA);
  K.drawLayer(ctx, cam, A.far2, 0); K.haze(ctx, cam.hy - 80 * cam.z, 120, P.hazeC, P.hazeA * 0.8);
  K.drawLayer(ctx, cam, A.oasis, 0);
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
  for (const S of [A.row, A.road]) { const [sx, sy, z] = K.proj(cam, S.X0, S.Y0, 1); if (sx < W && sx + S.w * z > 0) ctx.drawImage(S.c, sx, sy, S.w * z, S.h * z); }
  K.drawLayer(ctx, cam, { variants: [A.earth], p: 1, x0: -1200, y0: FB - 4, tile: true }, 0);
  const gb = K.proj(cam, 0, FB + 555, 1)[1];
  if (gb < H) { ctx.fillStyle = '#a88c62'; ctx.fillRect(0, gb, W, H - gb); }
  const yb = K.proj(cam, 0, FB - 4, 1)[1], ao = ctx.createLinearGradient(0, yb - 4, 0, yb + 40 * cam.z); ao.addColorStop(0, K.rgba('#2a1608', 0.4)); ao.addColorStop(1, K.rgba('#2a1608', 0));
  ctx.fillStyle = ao; ctx.fillRect(0, yb - 4, W, 44 * cam.z + 4);
  const list = [...items];
  list.push({ Y: FB - 1, f: () => doorLeaf(ctx, cam, o.door || 0) });
  list.push({ Y: SHD.yB, f: () => shadeBack(ctx, cam, t, P) });
  list.push({ Y: WELL.Y, f: () => well(ctx, cam, t, o.pull ? pullAt(t) : 0) });
  list.push({ Y: OVEN.Y, f: () => oven(ctx, cam, t, P) });
  if (o.basket !== false) list.push({ Y: BASKET.Y, f: () => { const [x, y, z] = K.proj(cam, BASKET.X, BASKET.Y, 1); breadBasket(ctx, x, y, 38 * z); steam(ctx, t, x, y - 40 * z, z, 0.8, 4); } });
  if (o.tray) list.push({ Y: TRAY.Y, f: () => tray(ctx, cam, t, o.eaten || 0) });
  if (o.doves) doves(ctx, cam, t, list, o.doves[0], o.doves[1], o.doves[2], o.doves[3]);
  list.push({ Y: SHD.yF, f: () => shadeFront(ctx, cam, t, P, o.lamp || 0) });
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  dapple(ctx, cam, t, P, o.dapple ?? 1);
  finish(ctx, cam, t, P, o);
  if (o.birds) birds(ctx, t, ...o.birds);
}

// ------------------------------------------------------------------ the people
// Q, the man who asks: he walks along the road out of the town (shot 3); he never stops before anyone
function asker(t) {
  const a = { X: 2240 + (t - 15.6) * 128, Y: GY, facing: 1, look: LK.Q, sc: 1.0 };
  walk(a, (t - 15.6) * 128, 0.07);
  a.pose.headTilt = -0.05 + 0.02 * Math.sin(t * 2.2);
  return a;
}
// H, the host. shot 5: out of his door, takes the basket, gives bread to the poor traveller
const T5 = { out: 24.2, step: 24.7, stop1: 24.75, lift: 24.85, go: 25.4, stop2: 26.7, give: 26.85, back: 27.6 };
const GIVE_PT = [-296, 156];
const TS = { X: -228, Y: FB + 46 };
function hostOut(t) {
  const a = { X: DOOR.X, Y: FB + 6, facing: 1, look: LK.H, sc: 0.96 };
  const hip = [0.05, -0.47], carryF = [-0.06, -0.48];
  if (t < T5.step) {
    const u = io(t, T5.out + 0.15, T5.step);
    a.Y = K.lerp(FB + 6, GY - 8, u); a.sc = K.lerp(0.92, 1, u); a.X = DOOR.X + 30 * u; a.alpha = K.clamp((t - T5.out - 0.15) / 0.25);
    walk(a, Math.max(0, t - T5.out) * 70); return a;
  }
  if (t < T5.stop1) { const d = (t - T5.step) * 135; a.X = DOOR.X + 30 + d; a.Y = GY - 8; walk(a, d); return a; }
  const X1 = DOOR.X + 30 + (T5.stop1 - T5.step) * 135;
  a.Y = GY - 8;
  if (t < T5.go) {
    a.X = X1;
    const reach = pulse(t, T5.lift - 0.05, T5.lift + 0.2, T5.lift + 0.3, T5.go);
    const tg = toLocal(a, BASKET.X, BASKET.Y - 26);
    a.pose = K.standPose({ lean: 0.42 * reach, hands: [mixP(REST[0], [tg[0] - 0.04, tg[1]], reach), mixP(REST[1], tg, reach)], headTilt: 0.18 * reach + breathe(t) });
    a.hasBasket = t > T5.lift + 0.22; a.draw = basketDraw(a, t); return a;
  }
  const X2 = X1 + (T5.stop2 - T5.go) * 135;
  if (t < T5.stop2) { const d = (t - T5.go) * 135; a.X = X1 + d; walk(a, d); a.pose.hands[0] = carryF; a.hasBasket = true; a.draw = basketDraw(a, t); return a; }
  a.X = X2;
  const give = pulse(t, T5.give, T5.give + 0.35, T5.back, T5.back + 0.4), chest = io(t, T5.back + 0.5, T5.back + 0.8);
  const tg = toLocal(a, GIVE_PT[0], GIVE_PT[1]);
  a.pose = K.standPose({ lean: 0.24 * give + 0.03 * chest, hands: [carryF, mixP(mixP(REST[1], tg, give), CHEST, chest)], headTilt: 0.16 * give + 0.08 * chest + breathe(t) });
  a.hasBasket = true; a.draw = basketDraw(a, t, t < T5.give + 0.45);
  return a;
}
function basketDraw(a, t, loaf = false) {
  return (ctx, cam, m) => {
    const z = cam.z;
    if (m.hasBasket) { const h = handScr(m, 0); breadBasket(ctx, h[0] - 4 * z, h[1] + 30 * z, 34 * z, 5); }
    if (loaf) { const h = handScr(m, 1); bread(ctx, h[0] + 8 * z, h[1] - 4 * z, 20 * z, 0.95, 0.2); }
  };
}
function traveller(t, X = TS.X, Y = TS.Y, facing = -1) {
  const a = { X, Y, facing, look: LK.T, sc: 0.96 };
  let hn = KNEE[1], hf = KNEE[0];
  const take = pulse(t, T5.give + 0.25, T5.give + 0.55, T5.back, T5.back + 0.35), chest = pulse(t, T5.back + 0.4, T5.back + 0.7, 29.4, 29.8);
  const tg = toLocal(a, GIVE_PT[0], GIVE_PT[1]);
  hn = mixP(hn, tg, take); hn = mixP(hn, CHS, chest); hf = mixP(hf, [0.16, -0.24], chest);
  a.pose = K.sitPose({ lean: 0.06 + 0.1 * take, hands: [hf, hn], headTilt: -0.08 * take + 0.1 * chest + 0.08 * pulse(t, T5.back + 0.7, T5.back + 0.9, T5.back + 1.0, T5.back + 1.25) + breathe(t, 1) });
  a.draw = (ctx, cam, m) => { if (t > T5.back - 0.05) { const h = handScr(m, 0); bread(ctx, h[0], h[1] - 4 * cam.z, 18 * cam.z, 0.4, 0.2); } };
  a.shade = 0.6;
  return a;
}
// the meal under the shade (shot 6 at noon, shot 10 at dusk): each man reaches to the tray and eats, in turn
function eater(t, who, X, Y, facing, ph, o = {}) {
  const a = { X, Y, facing, look: LK[who], sc: o.sc || 1, shade: 1 };
  const tg = o.tg || [0.27, -0.1];
  let hn = KNEE[1], hf = KNEE[0], lean = 0.06, head = 0.05;
  const P = 2.4, c = ((t + ph) % P + P) % P;
  const reach = pulse(c, 0.0, 0.4, 0.55, 0.9), mouth = pulse(c, 0.9, 1.25, 1.5, 1.85);
  if (!o.still) { hn = mixP(hn, tg, reach); hn = mixP(hn, [0.07, -0.5], mouth); lean += 0.26 * reach; head += 0.12 * reach + 0.02 * mouth; }
  a.pose = K.sitPose({ lean, hands: [hf, hn], headTilt: head + breathe(t, ph) });
  a.draw = (ctx, cam, m) => { if (!o.still && c > 0.5 && c < 1.6) { const h = handScr(m, 1); bread(ctx, h[0] + 4 * cam.z, h[1] - 2 * cam.z, 10 * cam.z, 0.6, 0.3); } };
  return a;
}
// H in the meal: hands bread across the tray (shot 6 to the traveller at 30.0; shot 10 to the stranger at 45.4)
function hostMeal(t, tHand, toX) {
  const a = { X: -130, Y: GY + 10, facing: 1, look: LK.H, sc: 1, shade: 1 };
  const give = pulse(t, tHand, tHand + 0.45, tHand + 1.0, tHand + 1.4), chest = pulse(t, tHand + 1.5, tHand + 1.8, tHand + 2.6, tHand + 2.9);
  const tg = toLocal(a, (a.X + toX) / 2, GY - 70);
  let hn = mixP(KNEE[1], tg, give); hn = mixP(hn, CHS, chest);
  a.pose = K.sitPose({ lean: 0.06 + 0.22 * give, hands: [KNEE[0], hn], headTilt: 0.05 + 0.06 * give + 0.08 * chest + breathe(t) });
  a.draw = (ctx, cam, m) => { if (give > 0.25) { const h = handScr(m, 1); bread(ctx, h[0] + 8 * cam.z, h[1] - 6 * cam.z, 18 * cam.z, 0.9, 0.2); } };
  a.shade = 1;
  return a;
}
function receiver(t, who, tHand, X) {
  const a = { X, Y: GY + 14, facing: -1, look: LK[who], sc: who === 'Ss' ? 1.02 : 0.96, shade: 1 };
  const take = pulse(t, tHand + 0.5, tHand + 0.85, tHand + 1.05, tHand + 1.4), chest = pulse(t, tHand + 1.4, tHand + 1.7, tHand + 2.7, tHand + 3.0);
  const tg = toLocal(a, (-130 + X) / 2, GY - 70);
  let hn = mixP(KNEE[1], tg, take); hn = mixP(hn, CHS, chest);
  a.pose = K.sitPose({ lean: 0.06 + 0.16 * take, hands: [mixP(KNEE[0], [0.16, -0.24], chest), hn], headTilt: 0.04 + 0.1 * chest + 0.07 * pulse(t, tHand + 1.8, tHand + 2.0, tHand + 2.1, tHand + 2.35) + breathe(t, 2) });
  a.draw = (ctx, cam, m) => { if (t > tHand + 1.0 && t < tHand + 3.2) { const h = handScr(m, 0); bread(ctx, h[0], h[1] - 4 * cam.z, 16 * cam.z, 0.4, 0.2); } };
  return a;
}
// shot 7: H walks up the lane and greets the man at the well; two passers-by greet each other
function hostLane(t) {
  const a = { X: -1800 + (t - 32.6) * 128, Y: GY, facing: 1, look: LK.H, sc: 1 };
  walk(a, (t - 32.6) * 128);
  const g = pulse(t, 34.3, 34.6, 35.0, 35.3);
  if (g > 0) a.pose.hands[1] = mixP(a.pose.hands[1], GREET, g);
  return a;
}
function wellMan(t) {
  const a = { X: WELL.X - 104, Y: WELL.Y + 6, facing: 1, look: LK.WM, sc: 0.96 };
  const ph = t * K.TAU / PULL_P, greet = pulse(t, 34.5, 34.8, 35.2, 35.5), look = io(t, 34.2, 34.5) * (1 - io(t, 35.6, 35.9));
  let hn = [0.24, -0.78 + 0.1 * Math.sin(ph + 1.6)], hf = [0.22, -0.78 - 0.1 * Math.sin(ph + 1.6)];
  hn = mixP(hn, GREET, greet);
  a.facing = t < 35.6 ? turn(t, 34.25, 1, -1, 0.3) : turn(t, 35.6, -1, 1, 0.3);
  a.pose = K.standPose({ lean: -0.05 + 0.04 * Math.sin(ph) * (1 - look), hands: [hf, hn], headTilt: -0.08 + 0.06 * greet + breathe(t) });
  a.draw = (ctx, cam, m) => {
    if (look > 0.3) return;
    const [wx, wy, z] = K.proj(cam, WELL.X, WELL.Y, 1), top = [wx - 9 * z, wy - 64 * z - 168 * z], h = handScr(m, 1);
    ctx.save(); ctx.strokeStyle = '#4a3020'; ctx.lineWidth = Math.max(1, 2.4 * z); ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.quadraticCurveTo((top[0] + h[0]) / 2, Math.max(top[1], h[1]) + 4 * z, h[0], h[1]); ctx.stroke(); ctx.restore();
  };
  return a;
}
function passer(t, who, X0, v, Y, tg, sc = 0.86) {
  const a = { X: X0 + (t - 32.6) * v, Y, facing: Math.sign(v), look: LK[who], sc };
  walk(a, Math.abs((t - 32.6) * v));
  const g = pulse(t, tg, tg + 0.3, tg + 0.7, tg + 1.0);
  if (g > 0) a.pose.hands[1] = mixP(a.pose.hands[1], GREET, g);
  return a;
}
// shot 8: H meets his friend: raised hands, a handshake, hands on their chests
const T8 = { stop: 37.55, greet: 37.65, shake: 38.25, rel: 39.25, chest: 39.4 };
const MEET = 1000, SHAKE_PT = [MEET, GY - 0.6 * MH];
function meetPose(t, a, sgn) {
  const greet = pulse(t, T8.greet, T8.greet + 0.3, T8.shake - 0.2, T8.shake), shake = pulse(t, T8.shake, T8.shake + 0.3, T8.rel, T8.rel + 0.3), chest = pulse(t, T8.chest, T8.chest + 0.35, 40.2, 40.6);
  const tg = toLocal(a, SHAKE_PT[0], SHAKE_PT[1] + 6 * Math.sin((t - T8.shake) * 9) * shake);
  let hn = mixP(REST[1], GREET, greet); hn = mixP(hn, tg, shake); hn = mixP(hn, CHEST, chest);
  const hf = mixP(REST[0], [tg[0] - 0.03, tg[1] - 0.04], shake * 0.9);
  a.pose = K.standPose({ lean: 0.03 * shake + 0.03 * chest, hands: [hf, hn], headTilt: 0.06 * shake + 0.1 * chest + 0.05 * pulse(t, T8.greet + 0.1, T8.greet + 0.3, T8.greet + 0.4, T8.greet + 0.6) + breathe(t, sgn) });
}
function hostMeet(t) {
  const a = { X: MEET - 64, Y: GY, facing: 1, look: LK.H, sc: 1 };
  if (t < T8.stop) { const d = (t - 36.0) * 128; a.X = MEET - 64 - (T8.stop - t) * 128; walk(a, d); return a; }
  meetPose(t, a, 0); return a;
}
function friend(t) {
  const a = { X: MEET + 64, Y: GY, facing: -1, look: LK.F, sc: 1 };
  if (t < T8.stop) { const d = (t - 36.0) * 120; a.X = MEET + 64 + (T8.stop - t) * 120; walk(a, d); return a; }
  meetPose(t, a, 1); return a;
}
// shot 9: on the road the host greets the stranger first; hands on chests; his open hand: come; they walk to the town
const T9 = { greetH: 40.85, greetS: 41.2, stop: 41.45, chestH: 41.6, chestS: 41.8, invite: 42.5, turn: 43.3, walk: 43.6 };
const ROADM = 2380;
function hostRoad(t) {
  const a = { X: ROADM - 66, Y: GY, facing: 1, look: LK.H, sc: 1 };
  if (t < T9.stop) {
    const d = (t - 39.6) * 120; a.X = ROADM - 66 - (T9.stop - t) * 120; walk(a, d);
    const g = pulse(t, T9.greetH, T9.greetH + 0.3, T9.stop + 0.1, T9.stop + 0.3);
    a.pose.hands[1] = mixP(a.pose.hands[1], GREET, g); return a;
  }
  if (t > T9.walk) { a.facing = -1; const d = (t - T9.walk) * 110; a.X = ROADM - 66 - d; walk(a, d); return a; }
  const g = 1 - io(t, T9.stop, T9.stop + 0.3), chest = pulse(t, T9.chestH, T9.chestH + 0.3, T9.invite - 0.1, T9.invite + 0.2), inv = pulse(t, T9.invite, T9.invite + 0.35, T9.turn - 0.1, T9.turn + 0.1);
  let hn = mixP(REST[1], GREET, g); hn = mixP(hn, CHEST, chest); hn = mixP(hn, [0.18 - 0.22 * io(t, T9.invite + 0.3, T9.invite + 0.7), -0.62], inv);
  a.facing = turn(t, T9.turn, 1, -1, 0.3);
  a.pose = K.standPose({ hands: [REST[0], hn], headTilt: 0.1 * chest + 0.04 * inv + breathe(t) });
  return a;
}
function stranger(t) {
  const a = { X: ROADM + 66, Y: GY, facing: -1, look: LK.S, sc: 1.02 };
  if (t < T9.stop) {
    const d = (t - 39.6) * 112; a.X = ROADM + 66 + (T9.stop - t) * 112; walk(a, d);
    const g = pulse(t, T9.greetS, T9.greetS + 0.3, T9.stop + 0.2, T9.stop + 0.4);
    a.pose.hands[0] = mixP(a.pose.hands[0], GREET, g); return a;
  }
  if (t > T9.walk + 0.25) { const d = (t - T9.walk - 0.25) * 110; a.X = ROADM + 66 - d; walk(a, d); return a; }
  const chest = pulse(t, T9.chestS, T9.chestS + 0.3, T9.turn, T9.turn + 0.3);
  a.pose = K.standPose({ hands: [mixP([0.12, -0.6], CHEST, chest), [0.15, -0.53]], headTilt: 0.1 * chest + 0.06 * pulse(t, T9.invite + 0.5, T9.invite + 0.7, T9.invite + 0.8, T9.invite + 1.0) + breathe(t, 1) });
  return a;
}

// ------------------------------------------------------------------ shots
const TOPC = [W / 2, 470];
const SEATS10 = (t, still = false) => [hostMeal(t, 45.4, 130), receiver(t, 'Ss', 45.4, 130), eater(t, 'F', 6, FB + 18, 1, 0.9, { sc: 0.92, still })];
// cover: golden hour under the shade: the host hands bread to the stranger beside the shared tray
function S0(ctx, t) {
  const ts = 46.0 + 0.08 * t, cam = camA(ctx, 0 + 3 * t, 1.92 + 0.01 * t, 1450), P = todAt(ts);
  townSet(ctx, cam, ts, P, SEATS10(ts, true).map((a) => actorItem(cam, P, a)), { tray: 1, rays: 0.5, basket: false });
}
// dawn over the oasis town (no figure)
function S1(ctx, t) {
  const u = K.ease.inOutCubic(K.prog(t, 1.0, 10.6)), cam = camA(ctx, K.lerp(-200, 700, u), K.lerp(0.56, 0.84, u), K.lerp(2300, 1640, u)), P = todAt(t);
  townSet(ctx, cam, t, P, [], { birds: [2.0, 9, 7, 820, 1, 1], dapple: 0 });
}
// «أن رجلا سأل النبي ﷺ:»: the empty road at sunrise (no figure)
function S2(ctx, t) {
  const cam = camA(ctx, kf(t, [[10.0, 1900], [16.4, 2240]]), kf(t, [[10.0, 1.2], [16.4, 1.34]]), 1580), P = todAt(t);
  townSet(ctx, cam, t, P, [], { rays: 0.9, doves: [2120, 5, GY + 40, 99], birds: [11.5, 8, 6, 760, -1, 0.9], dapple: 0 });
}
// «أي الإسلام خير؟»: the man walks along the road; his question floats above him
const CAM3 = (t) => [asker(t).X + 60, kf(t, [[16.0, 1.62], [20.4, 1.7]]), 1600];
function S3(ctx, t) {
  const cam = camA(ctx, ...CAM3(t)), P = todAt(t);
  townSet(ctx, cam, t, P, [actorItem(cam, P, asker(t))], { rays: 0.6, dapple: 0 });
}
// «قال: «تطعم الطعام،»: no figure: the clay oven glowing by the door, the basket of fresh bread steaming
function S4(ctx, t) {
  const cam = camA(ctx, kf(t, [[20.0, -420], [24.2, -440]]), kf(t, [[20.0, 2.6], [24.2, 2.95]]), 1520), P = todAt(t);
  townSet(ctx, cam, t, P, [], { rays: 0.4, dapple: 0.5 });
}
// the host gives bread to the poor traveller sitting by the wall
function S5(ctx, t) {
  const h = hostOut(t), cam = camA(ctx, kf(t, [[24.0, -520], [26.0, -440], [28.4, -380]]), kf(t, [[24.0, 1.7], [28.4, 1.85]]), 1560), P = todAt(t);
  townSet(ctx, cam, t, P, [actorItem(cam, P, h), actorItem(cam, P, traveller(t))], { door: io(t, 23.9, 24.35) * (1 - io(t, 25.4, 26.0)), basket: !h.hasBasket, rays: 0.4 });
}
// noon under the shade: the shared tray; the host hands bread to the traveller; they eat with a neighbour
function S6(ctx, t) {
  const cam = camA(ctx, kf(t, [[28.8, -10], [33.2, 10]]), kf(t, [[28.8, 2.0], [33.2, 2.12]]), 1450), P = todAt(t);
  const items = [hostMeal(t, 29.7, 130), receiver(t, 'Tm', 29.7, 130), eater(t, 'G', 6, FB + 18, -1, 0.6, { sc: 0.92 })].map((a) => actorItem(cam, P, a));
  townSet(ctx, cam, t, P, items, { tray: 1, eaten: io(t, 29, 33) * 1.5, basket: false, rays: 0.3 });
}
// «وتقرأ السلام»: afternoon in the lane: the host greets the man at the well; two passers-by greet each other
function S7(ctx, t) {
  const h = hostLane(t), cam = camA(ctx, kf(t, [[32.8, -1520], [36.6, -1260]]), kf(t, [[32.8, 1.42], [36.6, 1.5]]), 1600), P = todAt(t);
  const items = [h, wellMan(t), passer(t, 'P1', -1850, 70, FB + 10, 33.9), passer(t, 'P2', -1450, -70, FB + 20, 34.0)].map((a) => actorItem(cam, P, a));
  townSet(ctx, cam, t, P, items, { pull: 1, rays: 0.4, basket: false });
}
// «على من عرفت»: his friend: raised hands, a handshake, hands on their chests
function S8(ctx, t) {
  const cam = camA(ctx, kf(t, [[36.2, MEET - 40], [40.2, MEET]]), kf(t, [[36.2, 1.9], [40.2, 2.15]]), 1580), P = todAt(t);
  townSet(ctx, cam, t, P, [actorItem(cam, P, hostMeet(t)), actorItem(cam, P, friend(t))], { rays: 0.3, basket: false });
}
// «ومن لم تعرف»: on the road, the stranger: the host greets him first; come; they walk to the town together
function S9(ctx, t) {
  const cam = camA(ctx, kf(t, [[40.0, ROADM - 40], [42.6, ROADM], [44.6, ROADM - 120]]), kf(t, [[40.0, 1.8], [42.6, 2.0], [44.6, 1.8]]), 1580), P = todAt(t);
  townSet(ctx, cam, t, P, [actorItem(cam, P, hostRoad(t)), actorItem(cam, P, stranger(t))], { rays: 0.6, basket: false });
}
// golden hour to dusk: the meal under the shade with the stranger; the lamp is lit; the camera pulls back over the town
function S10(ctx, t) {
  const u = K.ease.inOutSine(K.prog(t, 46.5, 60.0)), cam = camA(ctx, K.lerp(0, 260, u), K.lerp(1.95, 0.74, u), K.lerp(1450, 1660, u)), P = todAt(t);
  townSet(ctx, cam, t, P, SEATS10(t).map((a) => actorItem(cam, P, a)), { tray: 1, eaten: io(t, 46, 56) * 2, lamp: io(t, 51.5, 54.5), basket: false, rays: 0.5, birds: [52.5, 9, 7, 700, -1, 0.9] });
}
const SHOTS = [[0, S0, 0], [1.0, S1, 0.8], [10.0, S2, 0.8], [16.2, S3, 0.6], [20.0, S4, 0.6], [24.0, S5, 0.5], [28.8, S6, 0.6], [32.8, S7, 0.6], [36.2, S8, 0.5], [40.0, S9, 0.6], [44.4, S10, 0.9]];
function draw(ctx, t) {
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][0]) i--;
  const nb = SHOTS[i + 1], pb = SHOTS[i];
  if (nb && nb[2] > 0 && t > nb[0] - nb[2] / 2) dissolve(ctx, t, pb[1], nb[1], K.prog(t, nb[0] - nb[2] / 2, nb[0] + nb[2] / 2));
  else if (i > 0 && pb[2] > 0 && t < pb[0] + pb[2] / 2) dissolve(ctx, t, SHOTS[i - 1][1], pb[1], K.prog(t, pb[0] - pb[2] / 2, pb[0] + pb[2] / 2));
  else pb[1](ctx, t);
  for (const k of ['c1', 'c3', 'c4', 'c5', 'c6']) ANCH[k] = TOPC;
  // the question floats above the man who asks (shot 3)
  const c = CAM3(t), cam = camA(null, c[0], c[1], c[2]), q = asker(t), [x, y, z] = K.proj(cam, q.X, q.Y, 1), s = MH * z;
  ANCH.c2 = [x + 0.03 * s, Math.max(470, y - 1.04 * s - 30)];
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
  style: 'story_salam', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 860 }, hookBias: 0.1,
  endRegion: { top: 230, bottom: 1120 }, endBias: 0.22,
  scrim: 0.42, vignette: 0.45, grain: 0.045,
};
