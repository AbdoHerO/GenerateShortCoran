// h6468 «الإيمان بضع وسبعون -أو بضع وستون- شعبة، فأفضلها قول لا إله إلا الله، وأدناها إماطة الأذى عن الطريق، والحياء شعبة من
// الإيمان» (Abu Hurayrah; al-Bukhari 9, Muslim 35) : STORY EPISODE for a SAYING (everyday situations, no named people, no
// claimed historical event). Built only from the hadith and its HadeethEnc explanation: «الإيمانَ شُعَبٌ وخِصَالٌ كثيرة، تشتمل
// على أعمالٍ واعتقاداتٍ وأقوالٍ» · «أعلى خِصال الإيمان وأفضلَها قول: «لا إله إلا الله»، عالمًا بمعناها، عاملًا بمقتضاها» ·
// «أقلَّ أعمال الإيمان هو تَنْحِيَةُ كلِّ ما يؤذي الناسَ في طرقاتِهم» · «الحياءَ … خُلُقٌ يبعث على فعل الجميل وترك القبيح».
// One day of one man in an oasis town, dawn to night:
//   0  cover: in the lane he drags a thorny branch out of the way (the title over it)
//   1  hook + narrator line: before dawn the camera comes down over the town (stars, lit windows, mist): NO figure while the
//      narrator names Abu Hurayrah and the Messenger of Allah ﷺ
//   2  first light: the empty lane; under an acacia in an empty plot a dry thorny branch and a stone lie across the way
//   3  «الإيمان بضع وسبعون -أو بضع وستون- شعبة،» (a caption attached to no figure): his door opens, he comes out and walks
//      with the men of the town to the mosque at dawn (no countable set of anything is shown for the number)
//   4  «فأفضلها قول لا إله إلا الله،» the mosque courtyard at sunrise: he sits in the tashahhud; close on his hand on his
//      thigh, the index finger raised (no light, sign or figure for Allah; nobody stands before the row)
//   5  «وأدناها إماطة الأذى عن الطريق،» morning, the lane: he stops at the branch, looks back along the lane, lifts it by its
//      thick end and drags it out of the way to the foot of the wall, then carries the stone there too
//   6  an old man with a staff and a porter with a basket walk through the cleared lane; he greets them, his hand on his chest
//   7  «والحياء شعبة من الإيمان».» the market at noon: he walks with his gaze lowered; the wind lifts his cloak and he draws it
//      closed; he sits with two men on a bench, knees covered, eyes down (modesty by posture only)
//   8  golden hour to night: he walks home past the cleared spot and goes in; the window lights; the hadith page.
// The man = blue robe, cream cloak, white turban, black beard. Faceless adult men only (no women, no children). Never the
// Prophet ﷺ in any form; nothing for Allah (the shahada exists only as the verbatim caption and the man's raised finger);
// nothing of the unseen; no countable "branches" are drawn (the number is uncertain in the text itself). No text here:
// every string comes from render_data.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX, LO, LOX;
const ANCH = {}, A = {}, HEAD = {};

// ------------------------------------------------------------------ characters
const LK = {
  M: { skin: '#c49a76', beard: '#1e1610', robe: '#3e5f86', robe2: '#e2d4b0', cloak: true, wrap: '#f6f1e6', wrapStyle: 'turban', trousers: '#2c3a4e' },
  O: { skin: '#b08460', beard: '#e2dcd0', robe: '#8a6e4e', wrap: '#efe8da', wrapStyle: 'cap', trousers: '#5a4c3c', staff: '#6a4a2c' },
  B: { skin: '#a87a58', beard: '#2a1e16', robe: '#9a4a32', wrap: '#e8e0d0', wrapStyle: 'turban', trousers: '#4a3428', rolled: true },
  Q1: { skin: '#c09272', beard: '#3a2c22', robe: '#76784a', wrap: '#f4efe4', wrapStyle: 'turban', trousers: '#44483a' },
  Q2: { skin: '#b88a66', beard: '#8a8378', robe: '#d8ccb4', wrap: '#fbf8f0', wrapStyle: 'turban', trousers: '#6a5a48' },
  Q3: { skin: '#a87a58', beard: '#241a14', robe: '#6a5a7e', wrap: '#ddd6c6', wrapStyle: 'cap', trousers: '#4a4a40' },
  Q4: { skin: '#bd9070', beard: '#5a4a3a', robe: '#a0623a', wrap: '#efe6d2', wrapStyle: 'ghutra', trousers: '#4a3428' },
  S1: { skin: '#b4865f', beard: '#3a2a1e', robe: '#5e7a4a', wrap: '#ece4d0', wrapStyle: 'cap', trousers: '#3a3a30' },
  S2: { skin: '#c09272', beard: '#9a948a', robe: '#8a4a5a', robe2: '#e0d4bc', cloak: true, wrap: '#f4efe4', wrapStyle: 'ghutra', trousers: '#44383a' },
  V1: { skin: '#b88a66', beard: '#2c241e', robe: '#c08a3a', wrap: '#ddd6c6', wrapStyle: 'cap', trousers: '#5a4a3a', rolled: true },
  V2: { skin: '#a87a58', beard: '#6a5a4a', robe: '#4e6c7e', wrap: '#efe8da', wrapStyle: 'turban', trousers: '#3a3e44', rolled: true },
};

// ------------------------------------------------------------------ time of day
const BASEP = { top: '#3f72b6', mid: '#8fb4da', low: '#ecdcc0', hor: '#f6e2b8', sunA: 1, sunX: 0.2, sunH: 420, cloudA: 0.7, cw: 0.15,
  grade: '#fff0d8', gradeA: 0.1, rim: '#ffe2b0', rimA: 0.6, key: '#fff2d8', keyA: 0.18, dir: -1, hazeC: '#eadcc4', hazeA: 0.3, dust: 0.2,
  shadowA: 0.42, glowC: '#ffe0a8', glowA: 0.08, shadowL: 1.1, star: 0, win: 0, night: 0, mist: 0 };
const T_ = (o) => ({ ...BASEP, ...o });
const TOD = {
  predawn: T_({ top: '#0e1430', mid: '#262c56', low: '#54486c', hor: '#80667a', sunA: 0, sunH: -80, cloudA: 0.35, cw: 0.9, grade: '#7a84b8', gradeA: 0.42,
    rim: '#9aa6d8', rimA: 0.25, key: '#c8ccf0', keyA: 0.05, hazeC: '#5a5a84', hazeA: 0.4, dust: 0.0, shadowA: 0.2, glowA: 0, shadowL: 0.1,
    star: 1, win: 1, mist: 0.8, night: 1 }),
  dawn: T_({ top: '#2c3868', mid: '#7a6c9a', low: '#dc9e8e', hor: '#ffcc9c', sunA: 0, sunH: -20, cloudA: 0.55, cw: 0.9, grade: '#dca8a8', gradeA: 0.28,
    rim: '#ffb894', rimA: 0.5, key: '#ffd2b4', keyA: 0.08, hazeC: '#c4a2b8', hazeA: 0.5, dust: 0.06, shadowA: 0.24, glowC: '#ffae80', glowA: 0.16,
    shadowL: 0.4, star: 0.35, win: 0.7, mist: 1, night: 0.2 }),
  sunrise: T_({ top: '#40568e', mid: '#b29cae', low: '#ffc490', hor: '#ffe0aa', sunH: 110, cloudA: 0.6, cw: 0.75, grade: '#ffcfa0', gradeA: 0.2,
    rim: '#ffbe80', rimA: 0.85, key: '#ffe0b8', keyA: 0.16, hazeC: '#f0c6aa', hazeA: 0.42, dust: 0.3, shadowA: 0.36, glowC: '#ffbe70', glowA: 0.2,
    shadowL: 1.7, mist: 0.5, win: 0.15 }),
  morning: T_({ sunX: 0.24, sunH: 420, mist: 0.1 }),
  noon: T_({ top: '#3f72b8', mid: '#86b0d8', low: '#e9dcc4', hor: '#f4e0b8', sunX: 0.56, sunH: 900, sunA: 0.85, cw: 0.12, grade: '#fff2e0', gradeA: 0.07,
    rim: '#fff0d0', rimA: 0.45, key: '#fff6e0', keyA: 0.24, dir: -0.3, dust: 0.18, glowA: 0.05, shadowL: 0.45 }),
  golden: T_({ top: '#465c9a', mid: '#bc98a6', low: '#ffb884', hor: '#ffd49a', sunX: 0.18, sunH: 150, cloudA: 0.75, cw: 0.8, grade: '#ffcf9c', gradeA: 0.2,
    rim: '#ffb46c', rimA: 0.92, key: '#ffd6a8', keyA: 0.18, hazeC: '#f2b890', hazeA: 0.45, dust: 0.35, shadowA: 0.36, glowC: '#ffb060', glowA: 0.24,
    shadowL: 1.8, dir: -1, mist: 0.2 }),
  sunset: T_({ top: '#2e3a6e', mid: '#8a6a86', low: '#f09a7a', hor: '#ffa868', sunX: 0.14, sunH: 30, sunA: 0.8, cloudA: 0.8, cw: 0.95, grade: '#e6a68a', gradeA: 0.32,
    rim: '#ff9e64', rimA: 0.7, key: '#ffb880', keyA: 0.14, hazeC: '#d6a890', hazeA: 0.4, dust: 0.12, shadowA: 0.3, glowC: '#ff9a58', glowA: 0.22,
    shadowL: 0.9, dir: -1, win: 0.5, mist: 0.3, night: 0.3 }),
  dusk: T_({ top: '#151d3e', mid: '#3c3c6c', low: '#8c627a', hor: '#c27c6a', sunA: 0, sunX: 0.14, sunH: -40, cloudA: 0.45, cw: 0.9, grade: '#8a94c4', gradeA: 0.42,
    rim: '#ffb070', rimA: 0.4, key: '#ffc890', keyA: 0.08, hazeC: '#6c6c92', hazeA: 0.35, dust: 0.02, shadowA: 0.24, glowA: 0.06, shadowL: 0.2,
    dir: -1, star: 0.8, win: 1, mist: 0.4, night: 1 }),
};
function todAt(t) {
  return K.palAt(t, [[0, TOD.predawn], [6, TOD.predawn], [12.5, TOD.dawn], [20, TOD.dawn], [24, TOD.sunrise], [30, TOD.morning], [40, TOD.morning],
    [44, TOD.noon], [50, TOD.noon], [54, TOD.golden], [58.5, TOD.sunset], [64, TOD.dusk]]);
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
  if (P.glowA > 0) K.glow(ctx, P.sunX * W, hz - P.sunH - 300, 1300, P.glowC, P.glowA, 'lighter', 0.55);
  if (o.rays > 0.01 && P.sunA > 0.05) K.rays(ctx, P.sunX * W - cam.x * 0.02, hz - P.sunH - 300, 1900, '#ffe0a8', 0.14 * o.rays * P.sunA, t, { n: 9, spread: 0.9, dir: Math.PI * (P.sunX > 0.5 ? 0.72 : 0.28), width: 0.06, seed: 7 });
  sand(ctx, cam, t, o.sand || 0);
  if (P.dust > 0.02) K.motes(ctx, t, { n: 26, y0: 500, y1: 1700, col: '#ffe8bf', a: P.dust, r: [1.2, 3], rise: 8, seed: 97 });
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
// saddle gear on a camel (C = screen points from camel()): a striped blanket, two saddlebags, a limp water skin

// ------------------------------------------------------------------ the town (X -3300 .. 1400): the mosque, his house, the plot with the acacia
const RW = { X0: -3300, X1: 1400, top: 760 };
const HOUSE = { x0: -1860, x1: -1560, door: -1700, win: -1622 };
const PLOT = { x0: -330, x1: -60 }, ACACIA = { X: -250, Y: FB - 2 };
const MOSQ = { x0: -3300, x1: -2550, gate: -2800, mina: -3060 };
function paintRow() {
  const pad = 20, w = RW.X1 - RW.X0, top = RW.top;
  const [c, x] = K.mk((w + 2 * pad) * PS, (top + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, top * PS);
  const L = (X) => X - RW.X0;
  for (let i = 0; i < 22; i++) palmShape(x, 140 + i * 210 + K.rnd(i, 71) * 90, -160, 380 + K.rnd(i, 72) * 140, (K.rnd(i, 73) - 0.5) * 70, K.shade('#55783c', (K.rnd(i, 74) - 0.5) * 0.2), '#7a6448');
  // the mosque: a plain wall with merlons, an arched gate, a square minaret (generic: no dome)
  const mc = '#d9bd94', mx0 = L(MOSQ.x0), mx1 = L(MOSQ.x1);
  const mt = L(MOSQ.mina);
  x.fillStyle = K.shade(mc, -0.04); x.fillRect(mt - 40, -640, 80, 640);
  for (let k = 0; k < 300; k++) K.dab(x, mt - 40 + K.rnd(k, 701) * 80, -K.rnd(k, 702) * 640, 12 + K.rnd(k, 703) * 30, 3 + K.rnd(k, 704) * 4, 0, K.shade(mc, (K.rnd(k, 705) - 0.5) * 0.16), 0.3, k + 7000, 3);
  x.fillStyle = K.shade(mc, 0.1); x.fillRect(mt - 52, -560, 104, 14); x.fillRect(mt - 48, -650, 96, 12);
  x.fillStyle = '#3a2618'; for (const dx of [-18, 18]) { x.beginPath(); x.roundRect(mt + dx - 9, -540, 18, 44, [9, 9, 0, 0]); x.fill(); }
  x.fillStyle = K.shade(mc, 0.05); x.beginPath(); x.moveTo(mt - 34, -650); x.lineTo(mt, -700); x.lineTo(mt + 34, -650); x.closePath(); x.fill();
  x.fillStyle = mc; x.fillRect(mx0, -300, mx1 - mx0, 300);
  for (let k = 0; k < ((mx1 - mx0) * 300) / 240; k++) K.dab(x, mx0 + K.rnd(k, 711) * (mx1 - mx0), -K.rnd(k, 712) * 300, 16 + K.rnd(k, 713) * 50, 3 + K.rnd(k, 714) * 6, 0, K.shade(mc, (K.rnd(k, 715) - 0.5) * 0.16), 0.3, k + 7100, 3);
  for (let u = mx0 + 6; u < mx1 - 20; u += 46) { x.fillStyle = K.shade(mc, 0.08); x.beginPath(); x.moveTo(u, -300); x.lineTo(u, -322); x.quadraticCurveTo(u + 14, -336, u + 28, -322); x.lineTo(u + 28, -300); x.closePath(); x.fill(); }
  const gx = L(MOSQ.gate);
  x.fillStyle = K.shade(mc, 0.12); x.beginPath(); x.moveTo(gx - 82, 0); x.lineTo(gx - 82, -170); x.quadraticCurveTo(gx - 82, -262, gx, -282); x.quadraticCurveTo(gx + 82, -262, gx + 82, -170); x.lineTo(gx + 82, 0); x.closePath(); x.fill();
  x.fillStyle = '#2a1a10'; x.beginPath(); x.moveTo(gx - 62, 0); x.lineTo(gx - 62, -160); x.quadraticCurveTo(gx - 62, -238, gx, -256); x.quadraticCurveTo(gx + 62, -238, gx + 62, -160); x.lineTo(gx + 62, 0); x.closePath(); x.fill();
  let X = MOSQ.x1 + 10, i = 0;
  const plotGap = (X0, X1) => X1 > PLOT.x0 && X0 < PLOT.x1;
  const houseGap = (X0, X1) => X1 > HOUSE.x0 - 6 && X0 < HOUSE.x1 + 6;
  while (X < RW.X1) {
    if (X >= HOUSE.x0 - 6 && X < HOUSE.x1) { X = HOUSE.x1 + 6; continue; }
    if (X >= PLOT.x0 && X < PLOT.x1) { X = PLOT.x1 + 6; continue; }
    let bw = 160 + K.rnd(i, 81) * 130; const bh = 200 + K.rnd(i, 82) * 130;
    if (houseGap(X, X + bw)) bw = HOUSE.x0 - 6 - X;
    if (plotGap(X, X + bw)) bw = PLOT.x0 - X;
    bw = Math.min(bw, RW.X1 - X);
    if (bw >= 60) houseBlock(x, L(X), bw, bh, ['#d8b88c', '#cba47c', '#e0c49c', '#c49c72'][i % 4], i, bw > 130 ? L(X) + bw * (0.25 + 0.5 * K.rnd(i, 89)) : null);
    X += Math.max(bw, 20) + 6; i++;
  }
  // his house: a plain door (the overlay opens it), a small window
  houseBlock(x, L(HOUSE.x0), HOUSE.x1 - HOUSE.x0, 270, '#d4b088', 55, L(HOUSE.door));
  x.fillStyle = '#3a2618'; x.fillRect(L(HOUSE.win) - 17, -236, 34, 40);
  x.strokeStyle = '#7a5434'; x.lineWidth = 3; for (const q of [-6, 6]) { x.beginPath(); x.moveTo(L(HOUSE.win) + q, -236); x.lineTo(L(HOUSE.win) + q, -196); x.stroke(); }
  // the empty plot: a low broken wall and rubble
  lowWall(x, L(PLOT.x0), L(PLOT.x1), 96, '#ccaa82', 731, 0.7);
  for (let k = 0; k < 14; k++) { const u = L(PLOT.x0) + 20 + K.rnd(k, 741) * (PLOT.x1 - PLOT.x0 - 40), r = 8 + K.rnd(k, 742) * 12; x.fillStyle = K.shade('#b8996e', (K.rnd(k, 743) - 0.5) * 0.3); x.beginPath(); x.ellipse(u, -r * 0.4, r * 1.3, r * 0.7, 0, Math.PI, 0); x.fill(); }
  return { c, X0: RW.X0 - pad, Y0: FB - top, w: w + 2 * pad, h: top + 6 };
}
// the acacia in the plot (drawn per frame: its crown sways); the dry branch in the lane came from it
function acacia(ctx, cam, t) {
  const [x, y, z] = K.proj(cam, ACACIA.X, ACACIA.Y, 1);
  if (x < -400 * z || x > W + 400 * z) return;
  const sw = 6 * z * Math.sin(t * 0.7) + 3 * z * Math.sin(t * 1.9);
  ctx.strokeStyle = '#5a4434'; ctx.lineCap = 'round';
  const limbs = [[0, -150, 12], [-60, -250, 7], [70, -260, 7], [-140, -300, 5], [150, -300, 5], [10, -320, 6]];
  ctx.lineWidth = 16 * z; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x - 10 * z, y - 80 * z, x + 4 * z, y - 150 * z); ctx.stroke();
  for (const [dx, dy, lw] of limbs.slice(1)) { ctx.lineWidth = lw * z; ctx.beginPath(); ctx.moveTo(x + 4 * z, y - 150 * z); ctx.quadraticCurveTo(x + dx * 0.4 * z, y + (dy * 0.7) * z, x + dx * z + sw, y + dy * z); ctx.stroke(); }
  // the flat crown: clumps of tiny leaves (no countable boughs)
  for (let k = 0; k < 60; k++) {
    const u = K.rnd(k, 751), cx = x + (u - 0.5) * 360 * z + sw * (0.6 + u), cy = y - (290 + K.rnd(k, 752) * 50 - Math.abs(u - 0.5) * 60) * z;
    ctx.fillStyle = K.shade('#6a7a3a', (K.rnd(k, 753) - 0.5) * 0.3); ctx.beginPath(); ctx.ellipse(cx, cy, (26 + K.rnd(k, 754) * 22) * z, (9 + K.rnd(k, 755) * 6) * z, 0, 0, K.TAU); ctx.fill();
  }
}
// the thorny branch: thick end A, tip B (world [X, Y, h]); drawn with its twigs and thorns
const TWIGS = [];
for (let i = 0; i < 9; i++) TWIGS.push({ f: 0.16 + i * 0.09, sd: i % 2 ? 1 : -1, a: 0.5 + ((i * 37) % 10) / 22, l: 0.16 + ((i * 53) % 10) / 50, sub: ((i * 29) % 10) / 10 });
function branch(ctx, cam, A, B) {
  const [ax, ay, z] = K.proj(cam, A[0], A[1], 1), [bx, by] = K.proj(cam, B[0], B[1], 1);
  const p0 = [ax, ay - A[2] * z], p1 = [bx, by - B[2] * z];
  if (Math.max(p0[0], p1[0]) < -200 || Math.min(p0[0], p1[0]) > W + 200) return;
  const dx = p1[0] - p0[0], dy = p1[1] - p0[1], len = Math.hypot(dx, dy) || 1, ux = dx / len, uy = dy / len, nx = -uy, ny = ux;
  const c = [(p0[0] + p1[0]) / 2 + nx * len * 0.05, (p0[1] + p1[1]) / 2 + ny * len * 0.05];
  const at = (f) => { const a1 = (1 - f) * (1 - f), b1 = 2 * f * (1 - f), c1 = f * f; return [a1 * p0[0] + b1 * c[0] + c1 * p1[0], a1 * p0[1] + b1 * c[1] + c1 * p1[1]]; };
  // its shadow on the ground (only the part lying down)
  ctx.save(); ctx.globalAlpha = 0.3;
  const g0 = [ax, ay], g1 = [bx, by];
  ctx.translate((g0[0] + g1[0]) / 2, (g0[1] + g1[1]) / 2 + 6 * z); ctx.rotate(Math.atan2(g1[1] - g0[1], g1[0] - g0[0]));
  ctx.drawImage(K.glowSprite('#1a0e06'), -Math.hypot(g1[0] - g0[0], g1[1] - g0[1]) * 0.6, -18 * z, Math.hypot(g1[0] - g0[0], g1[1] - g0[1]) * 1.2, 36 * z);
  ctx.restore();
  const thorn = (p, ang, s) => {
    ctx.beginPath(); ctx.moveTo(p[0] + Math.cos(ang + 1.57) * s * 0.18, p[1] + Math.sin(ang + 1.57) * s * 0.18);
    ctx.lineTo(p[0] + Math.cos(ang) * s, p[1] + Math.sin(ang) * s); ctx.lineTo(p[0] - Math.cos(ang + 1.57) * s * 0.18, p[1] - Math.sin(ang + 1.57) * s * 0.18); ctx.closePath(); ctx.fill();
  };
  const stick = (q0, q1, w0, w1) => {
    const n = 8; ctx.fillStyle = '#6e5a46';
    const ddx = q1[0] - q0[0], ddy = q1[1] - q0[1], l = Math.hypot(ddx, ddy) || 1, mx = -ddy / l, my = ddx / l;
    ctx.beginPath(); ctx.moveTo(q0[0] + mx * w0, q0[1] + my * w0); ctx.lineTo(q1[0] + mx * w1, q1[1] + my * w1); ctx.lineTo(q1[0] - mx * w1, q1[1] - my * w1); ctx.lineTo(q0[0] - mx * w0, q0[1] - my * w0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#efe6cf'; const base = Math.atan2(ddy, ddx);
    for (let k = 1; k < n; k++) { const f = k / n, p = [q0[0] + ddx * f, q0[1] + ddy * f], ww = K.lerp(w0, w1, f); for (const sd of [-1, 1]) thorn([p[0] + mx * ww * sd, p[1] + my * ww * sd], base + sd * 1.25 - 0.4, 9 * z); }
  };
  // twigs first (behind the main stick)
  for (const tw of TWIGS) {
    const p = at(tw.f), ang = Math.atan2(uy, ux) + tw.sd * tw.a, L = len * tw.l * (1 - tw.f * 0.4);
    const q = [p[0] + Math.cos(ang) * L, p[1] + Math.sin(ang) * L];
    stick(p, q, 2.6 * z, 1.0 * z);
    if (tw.sub > 0.3) { const m = [K.lerp(p[0], q[0], 0.55), K.lerp(p[1], q[1], 0.55)], a2 = ang - tw.sd * 0.7, q2 = [m[0] + Math.cos(a2) * L * 0.45, m[1] + Math.sin(a2) * L * 0.45]; stick(m, q2, 1.6 * z, 0.8 * z); }
    ctx.fillStyle = K.rgba('#7a8a4a', 0.85); for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.ellipse(q[0] - Math.cos(ang) * k * 7 * z, q[1] - Math.sin(ang) * k * 7 * z, 5 * z, 2.4 * z, ang + 1.2, 0, K.TAU); ctx.fill(); }
  }
  // the main stick (tapered, in short pieces along the curve)
  for (let k = 0; k < 10; k++) stick(at(k / 10), at((k + 1) / 10), K.lerp(8, 2.2, k / 10) * z, K.lerp(8, 2.2, (k + 1) / 10) * z);
  ctx.fillStyle = '#8a7258'; ctx.beginPath(); ctx.ellipse(p0[0], p0[1], 7 * z, 8 * z, Math.atan2(uy, ux), 0, K.TAU); ctx.fill();
}
// a stone (world [X, Y, h])
function rock(ctx, cam, S) {
  const [x, y, z] = K.proj(cam, S[0], S[1], 1), r = 30 * z, yy = y - S[2] * z;
  if (x < -100 || x > W + 100) return;
  if (S[2] < 4) { ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), x - r * 1.4, y - r * 0.25, r * 2.8, r * 0.5); ctx.restore(); }
  const g = ctx.createLinearGradient(x - r, yy - r, x + r, yy); g.addColorStop(0, '#b8a084'); g.addColorStop(1, '#7a6650');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - r * 1.1, yy); ctx.quadraticCurveTo(x - r * 1.0, yy - r * 0.9, x - r * 0.1, yy - r * 0.95); ctx.quadraticCurveTo(x + r * 1.0, yy - r * 0.8, x + r * 1.05, yy); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.rgba('#ffffff', 0.18); ctx.beginPath(); ctx.ellipse(x - r * 0.35, yy - r * 0.7, r * 0.35, r * 0.12, -0.2, 0, K.TAU); ctx.fill();
}
// his door (opened 0..1) and his window light; the mosque gate's lamp; the minaret lamp before dawn
function houseLights(ctx, cam, t, P, glows) {
  const z = cam.z;
  const dOpen = Math.max(pulse(t, 15.0, 15.6, 16.4, 17.0), pulse(t, 59.6, 60.2, 61.2, 61.8));
  const [dx, dy] = K.proj(cam, HOUSE.door, FB, 1);
  if (dx > -100 && dx < W + 100) {
    if (dOpen > 0.01) {
      ctx.fillStyle = '#24160c'; ctx.beginPath(); ctx.roundRect(dx - 26 * z, dy - 150 * z, 52 * z, 150 * z, [5 * z, 5 * z, 0, 0]); ctx.fill();
      glows.push([dx, dy - 70 * z, 130 * z, 0.55 * dOpen]);
      ctx.fillStyle = K.rgba('#ffb860', 0.35 * dOpen); ctx.fillRect(dx - 24 * z, dy - 148 * z, 48 * z, 148 * z);
      ctx.fillStyle = '#7a5434';
      const lw = 24 * z * (1 - 0.85 * dOpen);
      ctx.fillRect(dx - 26 * z, dy - 150 * z, lw, 150 * z); ctx.fillRect(dx + 26 * z - lw, dy - 150 * z, lw, 150 * z);
    }
    const winOn = Math.max(P.win * 0.9 * (t < 20 ? 1 : 0), io(t, 61.4, 62.4));
    if (winOn > 0.01) {
      const [wx, wy] = K.proj(cam, HOUSE.win, FB - 216, 1);
      ctx.fillStyle = K.rgba('#ffc878', 0.9 * winOn); ctx.fillRect(wx - 15 * z, wy - 18 * z, 30 * z, 36 * z);
      glows.push([wx, wy, 90 * z, 0.5 * winOn]);
    }
  }
  const [gx, gy] = K.proj(cam, MOSQ.gate, FB, 1);
  if (gx > -200 && gx < W + 200 && P.win > 0.05) glows.push([gx, gy - 110 * z, 160 * z, 0.5 * P.win]);
  const [mx, my] = K.proj(cam, MOSQ.mina, FB - 520, 1);
  if (mx > -100 && mx < W + 100 && P.night > 0.05) glows.push([mx, my, 70 * z, 0.6 * P.night]);
}
// market stalls (striped awnings that flap in the wind) and the stone bench
const STALLS = [{ X: 330, c1: '#a83a32', goods: 'dates' }, { X: 640, c1: '#2f5e8a', goods: 'cloth' }, { X: 1250, c1: '#c08a2a', goods: 'jars' }];
const gust = (t) => pulse(t, 42.9, 43.3, 43.9, 44.5);
function stall(ctx, cam, S, t, i) {
  const [x, y, z] = K.proj(cam, S.X, FB + 26, 1);
  if (x < -260 * z || x > W + 260 * z) return;
  const w = 220 * z, hp = 270 * z, flap = (3 + 22 * gust(t)) * z * Math.sin(t * 9 + i);
  ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), x - w * 0.6, y - 14 * z, w * 1.2, 28 * z); ctx.restore();
  ctx.fillStyle = '#6a4a2c'; for (const s of [-1, 1]) ctx.fillRect(x + s * w / 2 - 5 * z, y - hp, 10 * z, hp);
  // the table and the goods
  ctx.fillStyle = '#7a5838'; ctx.fillRect(x - w * 0.46, y - 92 * z, w * 0.92, 12 * z);
  ctx.fillStyle = '#5a4028'; for (const s of [-0.38, 0.38]) ctx.fillRect(x + s * w - 4 * z, y - 82 * z, 8 * z, 82 * z);
  if (S.goods === 'dates') for (let k = 0; k < 4; k++) { const cx = x + (k - 1.5) * 46 * z; ctx.fillStyle = '#c8a46a'; ctx.beginPath(); ctx.ellipse(cx, y - 96 * z, 22 * z, 9 * z, 0, 0, K.TAU); ctx.fill(); ctx.fillStyle = K.shade('#6a3a1e', (k % 2) * 0.1); ctx.beginPath(); ctx.ellipse(cx, y - 104 * z, 17 * z, 12 * z, 0, Math.PI, 0); ctx.fill(); }
  if (S.goods === 'cloth') for (let k = 0; k < 5; k++) { ctx.fillStyle = ['#b04a3a', '#e0d4b8', '#5e7a4a', '#d8b860', '#8a4a7a'][k]; ctx.beginPath(); ctx.roundRect(x + (k - 2) * 36 * z - 15 * z, y - 116 * z, 30 * z, 22 * z, 4 * z); ctx.fill(); }
  if (S.goods === 'jars') for (let k = 0; k < 4; k++) { const cx = x + (k - 1.5) * 44 * z, hh = (40 + (k % 2) * 12) * z; ctx.fillStyle = ['#a8643a', '#c08050', '#8a5232'][k % 3]; ctx.beginPath(); ctx.ellipse(cx, y - 92 * z - hh * 0.5, 15 * z, hh * 0.5, 0, 0, K.TAU); ctx.fill(); ctx.fillRect(cx - 6 * z, y - 92 * z - hh - 8 * z, 12 * z, 10 * z); }
  // the awning: a striped cloth, its scalloped front edge lifting in the wind
  const top = y - hp, fr = y - hp + 50 * z + flap;
  ctx.save(); ctx.beginPath(); ctx.moveTo(x - w * 0.6, top - 20 * z); ctx.lineTo(x + w * 0.6, top - 20 * z); ctx.lineTo(x + w * 0.66, fr);
  for (let k = 8; k >= 0; k--) { const xx = x - w * 0.66 + (w * 1.32 * k) / 8; ctx.quadraticCurveTo(xx + w * 0.08, fr + 16 * z, xx, fr); }
  ctx.closePath(); ctx.fillStyle = S.c1; ctx.fill(); ctx.clip();
  ctx.fillStyle = '#f2e8d2'; for (let k = 0; k < 7; k++) { const xx = x - w * 0.66 + k * w * 0.2; ctx.beginPath(); ctx.moveTo(xx, top - 30 * z); ctx.lineTo(xx + w * 0.09, top - 30 * z); ctx.lineTo(xx + w * 0.1, fr + 20 * z); ctx.lineTo(xx + w * 0.01, fr + 20 * z); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = K.rgba('#000000', 0.15); ctx.fillRect(x - w, fr - 6 * z, w * 2, 30 * z);
  ctx.restore();
}
const BENCH = { x0: 760, x1: 1190, Y: GY - 4 };
function bench(ctx, cam) {
  const [x0, y, z] = K.proj(cam, BENCH.x0, BENCH.Y, 1), [x1] = K.proj(cam, BENCH.x1, BENCH.Y, 1), hh = 0.13 * MH * z;
  if (x1 < -50 || x0 > W + 50) return;
  ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), x0 - 20 * z, y - 10 * z, x1 - x0 + 40 * z, 22 * z); ctx.restore();
  ctx.fillStyle = '#c8b090'; ctx.fillRect(x0, y - hh, x1 - x0, hh);
  ctx.fillStyle = '#e0ccaa'; ctx.fillRect(x0 - 6 * z, y - hh - 8 * z, x1 - x0 + 12 * z, 10 * z);
  ctx.strokeStyle = K.rgba('#5a4026', 0.3); ctx.lineWidth = Math.max(1, 1.4 * z); for (let k = 1; k < 4; k++) { const xx = K.lerp(x0, x1, k / 4); ctx.beginPath(); ctx.moveTo(xx, y - hh); ctx.lineTo(xx, y); ctx.stroke(); }
}

// ------------------------------------------------------------------ the mosque courtyard (separate set): an arcade, mats, palms above
const CW = 2800;
function paintCourt() {
  const top = 760, [c, x] = K.mk(CW * PS, (top + 6) * PS);
  x.setTransform(PS, 0, 0, PS, 0, top * PS);
  for (let i = 0; i < 14; i++) palmShape(x, 60 + i * 210 + K.rnd(i, 801) * 80, -300, 380 + K.rnd(i, 802) * 120, (K.rnd(i, 803) - 0.5) * 60, K.shade('#55783c', (K.rnd(i, 804) - 0.5) * 0.2), '#7a6448');
  const col = '#dcc29a';
  x.fillStyle = col; x.fillRect(0, -360, CW, 360);
  for (let k = 0; k < (CW * 360) / 260; k++) K.dab(x, K.rnd(k, 811) * CW, -K.rnd(k, 812) * 360, 16 + K.rnd(k, 813) * 50, 3 + K.rnd(k, 814) * 6, 0, K.shade(col, (K.rnd(k, 815) - 0.5) * 0.14), 0.3, k + 8100, 3);
  x.fillStyle = K.shade(col, 0.1); x.fillRect(0, -372, CW, 14);
  for (let u = 4; u < CW; u += 46) { x.fillStyle = K.shade(col, 0.06); x.beginPath(); x.moveTo(u, -372); x.lineTo(u, -392); x.quadraticCurveTo(u + 14, -406, u + 28, -392); x.lineTo(u + 28, -372); x.closePath(); x.fill(); }
  // the arcade: pointed arches on square piers; the shaded hall behind
  for (let k = 0; k < 11; k++) {
    const xm = 140 + k * 260, w2 = 96;
    x.fillStyle = '#3a281a'; x.beginPath(); x.moveTo(xm - w2, 0); x.lineTo(xm - w2, -170); x.quadraticCurveTo(xm - w2, -250, xm, -282); x.quadraticCurveTo(xm + w2, -250, xm + w2, -170); x.lineTo(xm + w2, 0); x.closePath(); x.fill();
    const g = x.createLinearGradient(0, -282, 0, 0); g.addColorStop(0, 'rgba(0,0,0,0.35)'); g.addColorStop(1, 'rgba(90,60,30,0.25)'); x.fillStyle = g; x.fill();
    x.strokeStyle = K.shade(col, 0.15); x.lineWidth = 8; x.beginPath(); x.moveTo(xm - w2, -170); x.quadraticCurveTo(xm - w2, -250, xm, -282); x.quadraticCurveTo(xm + w2, -250, xm + w2, -170); x.stroke();
    x.strokeStyle = '#3a2a1a'; x.lineWidth = 2; x.beginPath(); x.moveTo(xm, -282); x.lineTo(xm, -230); x.stroke();
  }
  return { c, X0: -1400, Y0: FB - top, w: CW, h: top + 6 };
}
function paintMats() {
  const w = 2800, h = 260, [c, x] = K.mk(w, h);
  for (let r = 0; r < 3; r++) {
    const y0 = 20 + r * 80;
    x.fillStyle = K.shade('#c8a866', (r - 1) * 0.06); x.fillRect(0, y0, w, 64);
    x.strokeStyle = K.rgba('#8a6a3a', 0.4); x.lineWidth = 1.4; for (let k = 0; k < 10; k++) { x.beginPath(); x.moveTo(0, y0 + 4 + k * 6); x.lineTo(w, y0 + 4 + k * 6); x.stroke(); }
    x.fillStyle = K.rgba('#7a3a2a', 0.45); x.fillRect(0, y0 + 2, w, 4); x.fillRect(0, y0 + 58, w, 4);
  }
  return c;
}
function court(ctx, cam, t, P, items, o = {}) {
  sky(ctx, cam, t, P);
  K.drawLayer(ctx, cam, A.far1, 0); K.haze(ctx, cam.hy - 180 * cam.z, 170, P.hazeC, P.hazeA);
  const S = A.court, [sx, sy, z] = K.proj(cam, S.X0, S.Y0, 1);
  ctx.drawImage(S.c, sx, sy, S.w * z, S.h * z);
  K.drawLayer(ctx, cam, { variants: [A.earth], p: 1, x0: -1200, y0: FB - 4, tile: true }, 0);
  const gb = K.proj(cam, 0, FB + 555, 1)[1];
  if (gb < H) { ctx.fillStyle = '#b4966a'; ctx.fillRect(0, gb, W, H - gb); }
  const [mx, my] = K.proj(cam, -1400, GY - 70, 1);
  ctx.drawImage(A.mats, mx, my, 2800 * z, 260 * z);
  // the morning sun reaches into the courtyard (a soft warm wash, no beam on anyone)
  const list = [...items];
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  finish(ctx, cam, t, P, o);
}

// ------------------------------------------------------------------ the people
const MS = 1.04;
// the branch and the stone (world [X, Y, h]) follow his hands while he moves them
const BR_A0 = [-590, GY + 34, 0], BR_B0 = [-360, GY - 8, 0], BR_AF = [-915, FB + 44, 0], BR_BF = [-690, FB + 30, 0];
const ST0 = [-770, GY + 30, 0], STF = [-985, FB + 52, 0];
function manM(t) {
  const a = { who: 'M', X: -1700, Y: GY + 10, facing: 1, look: LK.M, sc: MS };
  let hn = REST[1], hf = REST[0], lean = 0, head = breathe(t);
  if (t < 21.8) {
    // dawn: out of his door, he closes it, walks to the mosque
    a.Y = FB + 18 + K.clamp((t - 15.6) / 0.8) * (GY - FB - 8);
    if (t < 15.6) { a.alpha = 0; a.pose = K.standPose({ hands: REST }); return a; }
    a.alpha = K.clamp((t - 15.6) / 0.3);
    if (t < 16.4) { a.facing = 1; walk(a, (t - 15.6) * 90, 0.04); a.X = -1700 + (t - 15.6) * 20; return a; }
    if (t < 17.0) { a.X = -1684; a.facing = turn(t, 16.4, 1, -1, 0.25); const cl = pulse(t, 16.45, 16.65, 16.8, 17.0); a.pose = K.standPose({ hands: [REST[0], mixP(REST[1], [0.22, -0.62], cl)], headTilt: 0.04 }); return a; }
    a.facing = -1; a.X = -1684 - 140 * (t - 17.0); walk(a, 140 * (t - 17.0), 0.05); a.Y = GY + 10;
    return a;
  }
  if (t < 30.0) {
    // the mosque courtyard: kneeling in the tashahhud, the index finger raised
    a.X = 0; a.Y = GY - 4; a.facing = 1;
    const fin = 1 - io(t, 28.6, 29.0);
    a.finger = fin;
    a.pose = K.kneelPose({ lean: 0.02, hands: [[0.12, -0.2], [0.16, -0.21]], headTilt: 0.1 + breathe(t) });
    return a;
  }
  if (t < 41.6) {
    a.Y = GY + 10;
    if (t < 31.5) { a.X = -1000 + 200 * (t - 30.0); walk(a, 200 * (t - 30.0), 0.05); return a; }
    a.X = -700;
    if (t < 32.3) {
      // he looks down at the branch, then back along the lane (people will come this way)
      a.facing = t < 31.85 ? 1 : turn(t, 31.85, 1, -1, 0.2);
      if (t > 32.1) a.facing = turn(t, 32.1, -1, 1, 0.2);
      head = 0.2 * io(t, 31.5, 31.7) * (1 - io(t, 31.8, 31.9)) + breathe(t);
      a.pose = K.standPose({ hands: REST, headTilt: head }); return a;
    }
    if (t < 33.1) {
      a.facing = 1;
      const bend = io(t, 32.3, 32.75), up = io(t, 32.8, 33.1);
      hn = mixP(REST[1], [0.3, -0.12], bend * (1 - up)); hn = mixP(hn, [0.22, -0.42], up);
      lean = 0.36 * bend * (1 - up) + 0.08 * up; head = 0.18 * bend + breathe(t);
      a.hold = up > 0.01 || bend > 0.95 ? 1 : null;
      a.pose = K.standPose({ lean, hands: [hf, hn], headTilt: head }); return a;
    }
    if (t < 35.4) {
      // he turns and drags it to the foot of the wall, holding the thick end behind him
      a.facing = turn(t, 33.1, 1, -1, 0.3);
      if (t < 33.4) { a.pose = K.standPose({ hands: [[-0.17, -0.44], [0.22, -0.42]], headTilt: 0.05 }); a.hold = t < 33.25 ? 1 : 0; return a; }
      const u = K.prog(t, 33.4, 35.4);
      a.X = K.lerp(-700, -980, u); a.Y = K.lerp(GY + 10, FB + 46, u);
      walk(a, 300 * u, 0.12); a.pose.hands[0] = [-0.17, -0.42]; a.hold = 0;
      return a;
    }
    a.X = -980; a.Y = FB + 46;
    if (t < 35.9) {
      a.facing = -1; const lay = io(t, 35.4, 35.8);
      a.pose = K.standPose({ lean: 0.22 * lay, hands: [mixP([-0.17, -0.42], [-0.1, -0.12], lay), REST[1]], headTilt: 0.12 * lay });
      a.hold = lay < 0.95 ? 0 : null; return a;
    }
    if (t < 37.0) {
      a.facing = turn(t, 35.9, -1, 1, 0.3);
      if (t < 36.25) { a.pose = K.standPose({ hands: REST, headTilt: 0.08 }); return a; }
      const u = K.prog(t, 36.25, 37.0); a.X = K.lerp(-980, -850, u); a.Y = K.lerp(FB + 46, GY + 12, u); walk(a, 140 * u, 0.05); return a;
    }
    a.X = -850; a.Y = GY + 12;
    if (t < 37.55) {
      a.facing = 1; const bend = io(t, 37.0, 37.3), up = io(t, 37.3, 37.55);
      hn = mixP(REST[1], [0.24, -0.1], bend); hf = mixP(REST[0], [0.2, -0.1], bend);
      hn = mixP(hn, [0.2, -0.44], up); hf = mixP(hf, [0.16, -0.43], up);
      a.pose = K.standPose({ lean: 0.4 * bend * (1 - up) + 0.06 * up, hands: [hf, hn], headTilt: 0.2 * bend });
      a.stone = bend > 0.9 || up > 0 ? 1 : 0; return a;
    }
    if (t < 38.5) {
      a.facing = turn(t, 37.55, 1, -1, 0.3);
      if (t < 37.85) { a.pose = K.standPose({ hands: [[0.16, -0.43], [0.2, -0.44]], headTilt: 0.04 }); a.stone = 1; return a; }
      const u = K.prog(t, 37.85, 38.5); a.X = K.lerp(-850, -935, u); a.Y = K.lerp(GY + 12, FB + 50, u); walk(a, 110 * u, 0.06);
      a.pose.hands = [[0.16, -0.43], [0.2, -0.44]]; a.stone = 1; return a;
    }
    a.X = -935; a.Y = FB + 50;
    if (t < 39.0) {
      a.facing = -1; const put = io(t, 38.5, 38.85);
      a.pose = K.standPose({ lean: 0.3 * put, hands: [mixP([0.16, -0.43], [0.2, -0.1], put), mixP([0.2, -0.44], [0.24, -0.1], put)], headTilt: 0.15 * put });
      a.stone = put < 0.98 ? 1 : 0; return a;
    }
    // he straightens, brushes his hands, turns to the lane; greets the passers-by, his hand on his chest
    a.facing = turn(t, 39.4, -1, 1, 0.3);
    const rub = pulse(t, 39.0, 39.15, 39.35, 39.5), chest = pulse(t, 40.2, 40.5, 41.0, 41.3);
    hn = mixP(REST[1], [0.12, -0.5 + 0.02 * Math.sin(t * 30)], rub); hf = mixP(REST[0], [0.1, -0.5], rub);
    hn = mixP(hn, CHEST, chest);
    a.pose = K.standPose({ lean: 0.02, hands: [hf, hn], headTilt: 0.05 * chest + breathe(t) });
    return a;
  }
  if (t < 50.4) {
    // the market: gaze lowered; in the gust he draws his cloak closed; then he sits on the bench with the two men
    if (t < 45.9) {
      a.Y = GY + 14; a.X = 80 + 165 * (t - 41.6); walk(a, 165 * (t - 41.6), 0.03);
      const cl = io(t, 43.1, 43.5) * (1 - io(t, 45.0, 45.4));
      a.pose.hands[1] = mixP(a.pose.hands[1], [0.07, -0.69], cl); a.pose.hands[0] = mixP(a.pose.hands[0], [0.05, -0.67], cl);
      a.pose.headTilt += 0.16;
      return a;
    }
    a.X = 830; a.Y = BENCH.Y + 2;
    const chest = pulse(t, 46.2, 46.45, 46.8, 47.05), nod = 0.06 * pulse(t, 48.2, 48.35, 48.45, 48.6) + 0.06 * pulse(t, 49.3, 49.45, 49.55, 49.7);
    hn = mixP([0.17, -0.3], [0.06, -0.6], chest);
    a.pose = K.sitPose({ seat: 0.13, lean: 0.06, hands: [[0.15, -0.29], hn], headTilt: 0.16 + 0.04 * chest + nod + breathe(t) });
    return a;
  }
  // golden hour to night: home along the lane; in at his door
  a.facing = -1; a.Y = GY + 10;
  if (t < 59.6) { a.X = -450 - 131 * (t - 50.4); walk(a, 131 * (t - 50.4), 0.05); return a; }
  a.X = -1655;
  if (t < 60.2) { a.facing = turn(t, 59.6, -1, 1, 0.2); a.facing = -1; a.pose = K.standPose({ hands: [REST[0], [0.2, -0.6]], headTilt: 0.02 }); return a; }
  const u = K.prog(t, 60.2, 61.0);
  a.X = K.lerp(-1655, -1700, u); a.Y = K.lerp(GY + 10, FB + 16, u); a.alpha = 1 - io(t, 60.5, 61.0);
  walk(a, 60 * u, 0.04);
  return a;
}
function others(t) {
  const out = [];
  if (t >= 14.6 && t < 22.0) {
    // the men of the town walk to the mosque at dawn (in and out of the frame: no set to count)
    for (const [X0, v, lk, Y, sc] of [[-1300, 120, 'Q1', FB + 36, 0.88], [-950, 150, 'Q2', FB + 52, 0.9], [-2050, 100, 'Q3', FB + 30, 0.86], [-520, 175, 'Q4', GY + 44, 1.0]]) {
      const a = { who: lk, X: X0 - v * (t - 14.0), Y, facing: -1, look: LK[lk], sc };
      walk(a, v * t, 0.04); out.push(a);
    }
  }
  if (t >= 38.0 && t < 42.0) {
    // an old man with a staff and a porter with a basket on his head walk through the cleared lane
    const o = { who: 'O', X: -240 - 95 * (t - 38.0), Y: GY + 22, facing: -1, look: LK.O, sc: 0.95 };
    o.pose = K.walkPose(95 * t / (MH * 0.95), { lean: 0.1, staff: true }); o.pose.headTilt += 0.06;
    const chestO = pulse(t, 40.4, 40.65, 41.0, 41.3);
    o.pose.hands[0] = mixP(o.pose.hands[0], [0.07, -0.66], chestO);
    const b = { who: 'B', X: -80 - 120 * (t - 38.0), Y: GY + 4, facing: -1, look: LK.B, sc: 1.0 };
    walk(b, 120 * t, 0.03); b.pose.hands[1] = [0.05, -1.0]; b.pose.hands[0] = [0.02, -0.99];
    b.draw = (ctx, cam, m) => { const s = m.s, hx = m.sx + m.facing * 0.03 * s, hy = m.sy - 1.02 * s; basket(ctx, hx, hy, s * 0.09); };
    out.push(o, b);
  }
  return out;
}
function basket(ctx, x, y, r) {
  const g = ctx.createLinearGradient(x - r, 0, x + r, 0); g.addColorStop(0, '#a8844e'); g.addColorStop(0.45, '#d4b070'); g.addColorStop(1, '#8a6a3a');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - r * 1.2, y - r * 0.9); ctx.lineTo(x + r * 1.2, y - r * 0.9); ctx.lineTo(x + r * 0.9, y); ctx.lineTo(x - r * 0.9, y); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#5a3e1e', 0.5); ctx.lineWidth = Math.max(1, r * 0.08); for (let k = 1; k < 4; k++) { const yy = y - r * 0.9 * k / 4; ctx.beginPath(); ctx.moveTo(x - r * (0.9 + 0.3 * k / 4), yy); ctx.lineTo(x + r * (0.9 + 0.3 * k / 4), yy); ctx.stroke(); }
  ctx.fillStyle = '#c44a2a'; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.arc(x + (k - 1.5) * r * 0.5, y - r * 1.0, r * 0.28, 0, K.TAU); ctx.fill(); }
}
// the mosque courtyard: men sitting apart, all facing the same way; nobody before them
function worshippers(t) {
  return [[-300, GY - 40, 'Q1', 0.94, 0.4], [-560, GY - 62, 'Q2', 0.9, 1.3], [-820, GY - 30, 'Q4', 0.96, 2.2]].map(([X, Y, lk, sc, ph]) => {
    const a = { who: lk, X, Y, facing: 1, look: LK[lk], sc };
    a.pose = K.kneelPose({ lean: 0.02, hands: [[0.12, -0.2], [0.14, -0.2]], headTilt: 0.1 + breathe(t, ph) });
    return a;
  });
}
// the market people: sellers behind their stalls, a buyer, a passer-by; the two men on the bench
function market(t) {
  const out = [];
  const s1 = { who: 'V1', X: 330, Y: FB + 10, facing: 1, look: LK.V1, sc: 0.95 };
  s1.pose = K.standPose({ hands: [REST[0], [0.24, -0.5 + 0.04 * Math.sin(t * 2.4)]], headTilt: 0.04 * Math.sin(t * 1.3) });
  const s2 = { who: 'V2', X: 650, Y: FB + 10, facing: -1, look: LK.V2, sc: 0.95 };
  s2.pose = K.standPose({ hands: [[0.2, -0.56 + 0.03 * Math.sin(t * 3)], [0.24, -0.6 + 0.03 * Math.cos(t * 2.6)]], headTilt: 0.05 });
  const by = { who: 'Q3', X: 420, Y: GY - 20, facing: -1, look: LK.Q3, sc: 0.97 };
  by.pose = K.standPose({ hands: [REST[0], [0.28, -0.6 + 0.02 * Math.sin(t * 2)]], headTilt: 0.06 });
  const ps = { who: 'Q2', X: 1500 - 110 * (t - 41.6), Y: GY + 34, facing: -1, look: LK.Q2, sc: 1.0, alpha: t < 45.6 ? 1 : 0 };
  walk(ps, 110 * t, 0.04);
  const b1 = { who: 'S1', X: 1010, Y: BENCH.Y + 2, facing: -1, look: LK.S1, sc: 1.0 };
  const talk = Math.max(pulse(t, 46.6, 46.9, 47.6, 47.9), pulse(t, 48.8, 49.0, 49.6, 49.9));
  b1.pose = K.sitPose({ seat: 0.13, lean: 0.06, hands: [[0.15, -0.29], mixP([0.17, -0.3], [0.3, -0.45 + 0.03 * Math.sin(t * 7)], talk)], headTilt: 0.04 + breathe(t, 1) });
  const greet = pulse(t, 45.9, 46.15, 46.6, 46.85);
  b1.pose.hands[1] = mixP(b1.pose.hands[1], [0.06, -0.6], greet);
  const b2 = { who: 'S2', X: 1120, Y: BENCH.Y - 2, facing: -1, look: LK.S2, sc: 1.0 };
  b2.pose = K.sitPose({ seat: 0.13, lean: 0.04, hands: [[0.15, -0.29], [0.17, -0.3]], headTilt: 0.06 + 0.06 * pulse(t, 47.0, 47.15, 47.25, 47.4) + breathe(t, 2) });
  out.push(s1, s2, by, ps, b1, b2);
  return out;
}

// ------------------------------------------------------------------ the town set
function town(ctx, cam, t, P, items, o = {}) {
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
  const S = A.row, [sx, sy, z] = K.proj(cam, S.X0, S.Y0, 1);
  if (sx < W && sx + S.w * z > 0) ctx.drawImage(S.c, sx, sy, S.w * z, S.h * z);
  K.drawLayer(ctx, cam, { variants: [A.earth], p: 1, x0: -1200, y0: FB - 4, tile: true }, 0);
  const gb = K.proj(cam, 0, FB + 555, 1)[1];
  if (gb < H) { ctx.fillStyle = '#b4966a'; ctx.fillRect(0, gb, W, H - gb); }
  const yb = K.proj(cam, 0, FB - 4, 1)[1], ao = ctx.createLinearGradient(0, yb - 4, 0, yb + 40 * cam.z); ao.addColorStop(0, K.rgba('#2a1608', 0.35)); ao.addColorStop(1, K.rgba('#2a1608', 0));
  ctx.fillStyle = ao; ctx.fillRect(0, yb - 4, W, 44 * cam.z + 4);
  const glows = [];
  houseLights(ctx, cam, t, P, glows);
  const list = [...items];
  list.push({ Y: ACACIA.Y, f: () => acacia(ctx, cam, t) });
  if (o.market) { STALLS.forEach((s, i) => list.push({ Y: FB + 26, f: () => stall(ctx, cam, s, t, i) })); list.push({ Y: BENCH.Y - 6, f: () => bench(ctx, cam) }); }
  if (o.doves) doves(ctx, cam, t, list, o.doves[0], o.doves[1], o.doves[2], o.doves[3]);
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  grade(ctx, P);
  for (const L of glows) K.glow(ctx, L[0], L[1], L[2], '#ffb45a', L[3], 'lighter');
  const hz = cam.hy - 40 * cam.z;
  if (P.glowA > 0) K.glow(ctx, P.sunX * W, hz - P.sunH - 300, 1300, P.glowC, P.glowA, 'lighter', 0.55);
  if (o.rays > 0.01 && P.sunA > 0.05) K.rays(ctx, P.sunX * W - cam.x * 0.02, hz - P.sunH - 300, 1900, '#ffe0a8', 0.14 * o.rays * P.sunA, t, { n: 9, spread: 0.9, dir: Math.PI * (P.sunX > 0.5 ? 0.72 : 0.28), width: 0.06, seed: 7 });
  sand(ctx, cam, t, o.sand || 0);
  if (P.dust > 0.02) K.motes(ctx, t, { n: 26, y0: 500, y1: 1700, col: '#ffe8bf', a: P.dust, r: [1.2, 3], rise: 8, seed: 97 });
  if (o.birds) birds(ctx, t, o.birds[0], o.birds[1], o.birds[2], o.birds[3], o.birds[4], o.birds[5] ?? 1);
}
// the lane items: the man, the branch and the stone (they follow his hands while he moves them), the passers-by
function laneItems(cam, P, t) {
  const M = manM(t), items = [];
  items.push(actorItem(cam, P, M));
  for (const q of others(t)) items.push(actorItem(cam, P, q));
  // the branch and the stone: resting, held (the point follows his hand), laid down
  let brY = BR_A0[1];
  const brDraw = () => {
    let a = BR_A0, b = BR_B0;
    if (t >= 35.8) { a = BR_AF; b = BR_BF; }
    else if (M.hold != null && M.sx != null) {
      const h = handScr(M, M.hold), z = cam.z;
      const X = cam.x + (h[0] - cam.cx) / z, gy = K.proj(cam, 0, M.Y + 6, 1)[1], hh = Math.max(0, (gy - h[1]) / z);
      a = [X, M.Y + 6, hh];
      const lay = t > 35.4 ? io(t, 35.4, 35.8) : 0;
      const dir = t < 33.1 ? [BR_B0[0] - BR_A0[0], BR_B0[1] - BR_A0[1]] : [BR_BF[0] - BR_AF[0], BR_BF[1] - BR_AF[1]];
      b = [a[0] + dir[0], a[1] + dir[1] * (1 - lay * 0.3), 0];
      a[2] *= 1 - lay;
    }
    branch(cam.ctx, cam, a, b);
  };
  brY = t >= 35.8 ? BR_AF[1] : (M.hold != null ? M.Y + 1 : BR_A0[1]);
  items.push({ Y: brY, f: brDraw });
  const stY = t >= 38.9 ? STF[1] : (M.stone ? M.Y + 1 : ST0[1]);
  items.push({ Y: stY, f: () => {
    let S = ST0;
    if (t >= 38.9) S = STF;
    else if (M.stone && M.sx != null) {
      const h0 = handScr(M, 0), h1 = handScr(M, 1), mx = (h0[0] + h1[0]) / 2, my = (h0[1] + h1[1]) / 2, z = cam.z;
      const gy = K.proj(cam, 0, M.Y + 4, 1)[1];
      S = [cam.x + (mx - cam.cx) / z, M.Y + 4, Math.max(0, (gy - my) / z - 18)];
    }
    rock(cam.ctx, cam, S);
  } });
  return { items, M };
}
// close shot: his hand on his thigh in the tashahhud, the index finger raised
function handInsert(ctx, t) {
  const P = todAt(t), u = K.prog(t, 24.6, 28.8), zc = 1 + 0.06 * u;
  ctx.save();
  ctx.translate(W / 2, H / 2); ctx.scale(zc, zc); ctx.translate(-W / 2, -H / 2);
  // soft background: the arcade's dark arches and warm light between them, the mat
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#5a4030'); g.addColorStop(0.55, '#a8865e'); g.addColorStop(1, '#c8a46a');
  ctx.fillStyle = g; ctx.fillRect(-100, -100, W + 200, H + 200);
  for (let k = 0; k < 4; k++) { const x = -200 + k * 520 - 40 * u; ctx.fillStyle = K.rgba('#20140c', 0.55); ctx.beginPath(); ctx.moveTo(x - 160, 1000); ctx.lineTo(x - 160, 420); ctx.quadraticCurveTo(x - 160, 200, x, 120); ctx.quadraticCurveTo(x + 160, 200, x + 160, 420); ctx.lineTo(x + 160, 1000); ctx.closePath(); ctx.fill(); }
  K.glow(ctx, 760, 700, 700, '#ffd8a0', 0.35);
  ctx.fillStyle = '#c8a866'; ctx.fillRect(-100, 1380, W + 200, 700);
  ctx.strokeStyle = K.rgba('#8a6a3a', 0.45); ctx.lineWidth = 3; for (let k = 0; k < 24; k++) { ctx.beginPath(); ctx.moveTo(-100, 1400 + k * 22); ctx.lineTo(W + 100, 1400 + k * 22); ctx.stroke(); }
  // the thigh under the robe (from the left), the knee at the right
  const robe = LK.M.robe, b = 0.006 * Math.sin(t * 1.9);
  ctx.save(); ctx.translate(0, b * 400);
  ctx.fillStyle = K.shade(robe, -0.12); ctx.beginPath(); ctx.moveTo(-60, 1060); ctx.quadraticCurveTo(500, 1010, 860, 1060); ctx.quadraticCurveTo(1010, 1090, 1000, 1240); ctx.quadraticCurveTo(990, 1400, 840, 1420); ctx.lineTo(-60, 1440); ctx.closePath(); ctx.fill();
  ctx.fillStyle = robe; ctx.beginPath(); ctx.moveTo(-60, 1080); ctx.quadraticCurveTo(500, 1040, 850, 1085); ctx.quadraticCurveTo(960, 1110, 960, 1220); ctx.quadraticCurveTo(940, 1330, 820, 1350); ctx.lineTo(-60, 1360); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba(K.shade(robe, -0.35), 0.6); ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (const [y0, y1] of [[1120, 1160], [1200, 1250], [1290, 1320]]) { ctx.beginPath(); ctx.moveTo(60, y0); ctx.quadraticCurveTo(400, y0 - 20, 760, y1); ctx.stroke(); }
  // the sleeve and the hand resting on the thigh: fingers curled, the thumb along them, the index finger raised forward
  const skin = LK.M.skin, lift = 0.035 * Math.sin(t * 2.2);
  ctx.fillStyle = K.shade(robe, -0.22); ctx.beginPath(); ctx.ellipse(330, 1080, 150, 86, -0.04, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.shade(robe, 0.06); ctx.beginPath(); ctx.ellipse(420, 1074, 50, 80, -0.04, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.rgba(K.shade(robe, -0.4), 0.5); ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(420, 1074, 50, 80, -0.04, -1.2, 1.2); ctx.stroke();
  const sk = (y0, y1) => { const g2 = ctx.createLinearGradient(0, y0, 0, y1); g2.addColorStop(0, K.shade(skin, 0.14)); g2.addColorStop(1, K.shade(skin, -0.2)); return g2; };
  // the curled fingers (three, folded under, their knuckles in a row)
  for (let k = 2; k >= 0; k--) {
    const fx = 690 + k * 4, fy = 1064 + k * 30;
    ctx.fillStyle = sk(fy - 22, fy + 22); ctx.beginPath(); ctx.roundRect(fx - 60, fy - 20, 108, 42, 21); ctx.fill();
    ctx.strokeStyle = K.rgba('#5a3a28', 0.3); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(fx + 20, fy - 14); ctx.quadraticCurveTo(fx + 26, fy, fx + 20, fy + 14); ctx.stroke();
  }
  // the back of the hand
  ctx.fillStyle = sk(1000, 1120);
  ctx.beginPath(); ctx.moveTo(440, 1030); ctx.quadraticCurveTo(560, 990, 700, 1010); ctx.quadraticCurveTo(745, 1030, 735, 1070); ctx.quadraticCurveTo(700, 1110, 600, 1118); ctx.quadraticCurveTo(500, 1122, 440, 1112); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#5a3a28', 0.18); ctx.lineWidth = 3; for (const [x0, x1] of [[520, 690], [530, 700]]) { ctx.beginPath(); ctx.moveTo(x0, 1046 + (x1 - 690) * 2); ctx.quadraticCurveTo((x0 + x1) / 2, 1030, x1, 1036 + (x1 - 690) * 3); ctx.stroke(); }
  // the thumb, along the curled fingers
  ctx.fillStyle = sk(1090, 1140); ctx.beginPath(); ctx.moveTo(560, 1100); ctx.quadraticCurveTo(640, 1150, 720, 1130); ctx.quadraticCurveTo(745, 1118, 728, 1104); ctx.quadraticCurveTo(650, 1108, 590, 1086); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.rgba('#f4dcc8', 0.55); ctx.beginPath(); ctx.ellipse(722, 1116, 11, 7, -0.3, 0, K.TAU); ctx.fill();
  // the index finger, raised towards the front
  ctx.save(); ctx.translate(706, 1026); ctx.rotate(-0.34 - lift);
  ctx.fillStyle = sk(-24, 24); ctx.beginPath(); ctx.roundRect(-14, -23, 200, 46, 23); ctx.fill();
  ctx.strokeStyle = K.rgba('#5a3a28', 0.32); ctx.lineWidth = 2.6; for (const xx of [62, 124]) { ctx.beginPath(); ctx.moveTo(xx, -13); ctx.quadraticCurveTo(xx + 4, 0, xx, 13); ctx.stroke(); }
  ctx.fillStyle = K.rgba('#f4dcc8', 0.6); ctx.beginPath(); ctx.roundRect(150, -18, 30, 18, 8); ctx.fill();
  ctx.restore();
  ctx.restore();
  ctx.restore();
  grade(ctx, P);
  K.motes(ctx, t, { n: 24, x0: 0, y0: 200, x1: W, y1: 1300, col: '#ffe8c0', a: 0.35, r: [1.2, 3.2], rise: 5, seed: 71 });
}

function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H); [LO, LOX] = K.mk(W / 2, H / 2);
  A.clouds = paintClouds();
  paintFar(); paintOasis();
  A.row = paintRow(); A.earth = paintEarth(); A.court = paintCourt(); A.mats = paintMats();
}

// ------------------------------------------------------------------ shots
const TOPC = [W / 2, 470];
// cover: he drags the thorny branch out of the lane (the title over it)
function S0(ctx, t) {
  const ts = 34.0 + 0.12 * t, cam = camA(ctx, -830 - 6 * t, 1.5, 1660), P = todAt(ts), L = laneItems(cam, P, ts);
  town(ctx, cam, ts, P, L.items, { rays: 0.4 });
}
// before dawn: the camera comes down over the town (no figure)
function S1(ctx, t) {
  const u = K.ease.inOutCubic(K.prog(t, 1.0, 8.8)), cam = camA(ctx, K.lerp(-2300, -1600, u), K.lerp(0.5, 0.8, u), K.lerp(2150, 1620, u)), P = todAt(t);
  town(ctx, cam, t, P, [], { birds: [6.0, 8, 5, 900, 1, 0.9] });
}
// first light: the empty lane; the branch and the stone lie across the way under the acacia (no figure)
function S1b(ctx, t) {
  const cam = camA(ctx, kf(t, [[8.4, -1450], [12.0, -740], [14.6, -470]]), kf(t, [[8.4, 1.1], [12.0, 1.4], [14.6, 2.05]]), kf(t, [[8.4, 1540], [12.0, 1500], [14.6, 1390]])), P = todAt(t), L = laneItems(cam, P, t);
  town(ctx, cam, t, P, L.items, { sand: 0.35 * pulse(t, 11.6, 12.2, 13.4, 14.2), doves: [-1100, 4, GY + 40, 99] });
}
// «الإيمان بضع وسبعون …»: his door opens; he walks with the men of the town to the mosque at dawn
function S2(ctx, t) {
  const cam = camA(ctx, kf(t, [[14.6, -1640], [17.0, -1720], [21.8, -2520]]), kf(t, [[14.6, 1.12], [21.8, 1.08]]), 1540), P = todAt(t), L = laneItems(cam, P, t);
  town(ctx, cam, t, P, L.items, {});
}
// «فأفضلها قول لا إله إلا الله،»: the courtyard at sunrise, he sits in the tashahhud
function S3(ctx, t) {
  const cam = camA(ctx, kf(t, [[21.8, -60], [25.0, 20]]), kf(t, [[21.8, 1.5], [25.0, 1.68]]), 1540), P = todAt(t);
  const M = manM(t), items = [...worshippers(t).map((a) => actorItem(cam, P, a)), actorItem(cam, P, M)];
  items.push({ Y: M.Y + 1, f: () => fingerTip(ctx, M) });
  court(ctx, cam, t, P, items, { rays: 0.3 });
}
function fingerTip(ctx, M) {
  if (!M.sx || !(M.finger > 0.01)) return;
  const h = handScr(M, 1), s = M.s;
  ctx.save(); ctx.strokeStyle = M.look.skin; ctx.lineCap = 'round'; ctx.lineWidth = Math.max(2, s * 0.011); ctx.globalAlpha = M.finger;
  ctx.beginPath(); ctx.moveTo(h[0], h[1]); ctx.lineTo(h[0] + M.facing * s * 0.045, h[1] - s * 0.022); ctx.stroke(); ctx.restore();
}
// close on the hand: the index finger raised
function S3b(ctx, t) { handInsert(ctx, t); }
// the courtyard again: the prayer ends, the light grows
function S3c(ctx, t) {
  const cam = camA(ctx, kf(t, [[28.4, 60], [30.0, 90]]), kf(t, [[28.4, 1.3], [30.0, 1.22]]), 1540), P = todAt(t);
  const M = manM(t), items = [...worshippers(t).map((a) => actorItem(cam, P, a)), actorItem(cam, P, M)];
  items.push({ Y: M.Y + 1, f: () => fingerTip(ctx, M) });
  court(ctx, cam, t, P, items, { rays: 0.6 });
}
// «وأدناها إماطة الأذى عن الطريق،»: the lane in the morning; the branch dragged away, the stone carried to the wall
function S4(ctx, t) {
  const cam = camA(ctx, kf(t, [[30.0, -880], [32.4, -760], [35.5, -860], [38.6, -820]]), kf(t, [[30.0, 1.32], [33.0, 1.5], [36.0, 1.42], [38.6, 1.36]]), 1450), P = todAt(t), L = laneItems(cam, P, t);
  town(ctx, cam, t, P, L.items, { rays: 0.5 });
}
// the cleared lane: the old man and the porter walk through; he greets them
function S4c(ctx, t) {
  const cam = camA(ctx, kf(t, [[38.6, -700], [41.6, -760]]), kf(t, [[38.6, 1.12], [41.6, 1.16]]), 1470), P = todAt(t), L = laneItems(cam, P, t);
  town(ctx, cam, t, P, L.items, { rays: 0.5 });
}
// «والحياء شعبة من الإيمان».»: the market at noon; he walks with his gaze lowered and draws his cloak closed in the wind
function S5(ctx, t) {
  const M = manM(t), cam = camA(ctx, kf(t, [[41.6, 360], [45.9, 760]]), 1.16, 1540), P = todAt(t);
  const items = [actorItem(cam, P, M), ...market(t).map((a) => actorItem(cam, P, a))];
  town(ctx, cam, t, P, items, { market: true, sand: 0.7 * gust(t) + 0.08, rays: 0.3 });
}
// he sits on the bench with the two men: knees covered, eyes down
function S5b(ctx, t) {
  const cam = camA(ctx, kf(t, [[45.9, 960], [50.4, 980]]), kf(t, [[45.9, 1.62], [50.4, 1.72]]), 1550), P = todAt(t);
  const items = [actorItem(cam, P, manM(t)), ...market(t).map((a) => actorItem(cam, P, a))];
  town(ctx, cam, t, P, items, { market: true, sand: 0.06 });
}
// golden hour to night: home past the cleared spot; in at his door; the window lights; the camera rises (pages)
function S6(ctx, t) {
  const M = manM(Math.min(t, 59.6)), fx = M.X + 40, u = K.ease.inOutSine(K.prog(t, 59.0, 66.5));
  const cam = camA(ctx, K.lerp(Math.max(fx, -1640), -1500, u), K.lerp(1.14, 0.7, u), K.lerp(1540, 1500, u)), P = todAt(t), L = laneItems(cam, P, t);
  town(ctx, cam, t, P, L.items, { rays: 0.6, birds: [55.5, 9, 6, 760, 1, 0.8] });
}
const SHOTS = [[0, S0, 0], [1.0, S1, 0.8], [8.4, S1b, 0.8], [14.6, S2, 0.6], [21.8, S3, 0.7], [25.0, S3b, 0.5], [28.4, S3c, 0.5], [30.0, S4, 0.6],
  [38.6, S4c, 0.5], [41.6, S5, 0.7], [45.9, S5b, 0.5], [50.4, S6, 0.8]];
function draw(ctx, t) {
  for (const k in HEAD) delete HEAD[k];
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][0]) i--;
  const nb = SHOTS[i + 1], pb = SHOTS[i];
  if (nb && nb[2] > 0 && t > nb[0] - nb[2] / 2) dissolve(ctx, t, pb[1], nb[1], K.prog(t, nb[0] - nb[2] / 2, nb[0] + nb[2] / 2));
  else if (i > 0 && pb[2] > 0 && t < pb[0] + pb[2] / 2) dissolve(ctx, t, SHOTS[i - 1][1], pb[1], K.prog(t, pb[0] - pb[2] / 2, pb[0] + pb[2] / 2));
  else pb[1](ctx, t);
  for (const k of ['c1', 'c2', 'c3', 'c4']) ANCH[k] = TOPC;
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
  style: 'story_branches', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 220, bottom: 1080 }, hookBias: 0.05,
  endRegion: { top: 230, bottom: 1130 }, endBias: 0.22,
  scrim: 0.42, vignette: 0.45, grain: 0.045,
};
