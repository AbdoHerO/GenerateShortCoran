// h6258 «مثل المؤمن الذي يقرأ القرآن كمثل الأترجة…» (Abu Musa al-Ash'ari; agreed upon) : STORY EPISODE for a PARABLE (a
// SAYING: no named people, no claimed historical event). Built only from the hadith's own image (four plants: smell and
// taste) and its HadeethEnc explanation: «فهو كَثَمَرَةِ الأترجة، طَيِّبُ الطعم والرائحة وحَسَن اللون» · «فهو كالتَّمْرَة، طعمُها
// حُلْو، ولا ريح لها» · «فهو كالريحانة، لها رائحة طيبة وطعمها مُرّ» · «فهو كالحَنْظَلَة، حيثُ إنها لا رائحة لها، ومُرٌّ مذاقُها».
// The four plants are the heroes; smell = soft drifting wisps of scent (only from the citron and the basil), taste = a warm
// the fruit glistening with juice on the plate or in the hand at chest height (sweet / good; never a light around a person) or a cold grey-green shade (bitter). One walled garden at the edge of an oasis, one day:
//   0  cover: under the citron tree, by his book stand, a man holds a ripe citron to his face, its scent drifting
//   1  hook + narrator line: dawn over the garden and the desert beyond, then a slow travel past the young plants
//      (NO figure while the narrator line names the Prophet ﷺ)
//   2  «مثل المؤمن الذي يقرأ القرآن كمثل الأترجة،»  he sits reading under the citron tree (the book's pages show only
//      abstract lines, never any text); time-lapse: the citrons swell and turn gold; their scent starts to drift
//   3  «ريحها طيب وطعمها طيب،»  he takes a low citron, holds it to his face (the scent flows), sets it on his plate,
//      tastes a slice: the cut citron on the plate glistens, his hand on his chest
//   4  «ومثل المؤمن الذي لا يقرأ القرآن كمثل التمرة،»  the date palm: time-lapse ripening of its clusters; a second man
//      comes with a basket and picks dates from a low cluster
//   5  «لا ريح لها وطعمها حلو،»  close: he holds a date to his face: no scent rises; he eats it: the next date glistens in his other hand at chest height, hand on chest
//   6  «ومثل المنافق الذي يقرأ القرآن مثل الريحانة،»  NO figure: the basil bed grows (time-lapse) and its scent drifts
//   7  «ريحها طيب وطعمها مر،»  NO figure: close on one basil sprig: the scent swirls, then the light turns cold and a
//      grey-green shade seeps from it (bitter)
//   8  «ومثل المنافق الذي لا يقرأ القرآن كمثل الحنظلة،»  NO figure: outside the wall, on the hot sand, the colocynth vine
//      creeps and its gourds swell and yellow; hot wind and dust, no scent
//   9  «ليس لها ريح وطعمها مر»  NO figure: close on one gourd: the wind brings only dust; the dry gourd cracks open: pale
//      pulp and seeds under a cold grey-green shade
//  10  dusk: back under the citron tree, he reads again by a small oil lamp, the scent glowing in its light; the camera
//      pulls back over the whole garden and the desert (the hadith pages, the source).
// The hypocrite's parts are shown ONLY through the basil and the colocynth: no man is on screen in shots 6-9, no man is
// ever labelled or singled out. Faceless adult men only (no women, no children). Never the Prophet ﷺ; nothing for Allah;
// nothing of the unseen. No text here: every string comes from render_data (the book shows plain lines only).
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920;
let K, D, BUF, BUFX, SM, SMX, SM2, SM2X;
const ANCH = {}, A = {};

// ------------------------------------------------------------------ characters
const LK = {
  // the reader: cream robe, deep green cloak, white turban, black beard
  A: { skin: '#b98a66', beard: '#1e1610', robe: '#efe7d6', robe2: '#3d6a58', cloak: true, wrap: '#fbf7ec', wrapStyle: 'turban', trousers: '#5a5040' },
  // the date picker: brown robe, sleeves rolled, cream cap, grey beard
  B: { skin: '#b07e58', beard: '#9a948a', robe: '#8a5a36', wrap: '#ebe0c6', wrapStyle: 'cap', trousers: '#4a3a2c', rolled: true },
};

// ------------------------------------------------------------------ time of day
const BASEP = { top: '#3f72b6', mid: '#8fb4da', low: '#ecdcc0', hor: '#f6e2b8', sunA: 1, sunX: 0.8, sunH: 420, cloudA: 0.7, cw: 0.15,
  grade: '#fff0d8', gradeA: 0.1, rim: '#ffe2b0', rimA: 0.6, key: '#fff2d8', keyA: 0.18, dir: 1, hazeC: '#eadcc4', hazeA: 0.3, dust: 0.2,
  shadowA: 0.42, glowC: '#ffe0a8', glowA: 0.08, shadowL: 1.1, star: 0, win: 0, night: 0, mist: 0, leafL: '#6e9a42', leafD: '#22401e', heat: 0 };
const T = (o) => ({ ...BASEP, ...o });
const TOD = {
  dawn: T({ top: '#2c3868', mid: '#7a6c9a', low: '#dc9e8e', hor: '#ffcc9c', sunA: 0, sunH: -20, cloudA: 0.55, cw: 0.9, grade: '#dca8a8', gradeA: 0.28,
    rim: '#ffb894', rimA: 0.5, key: '#ffd2b4', keyA: 0.08, hazeC: '#c4a2b8', hazeA: 0.5, dust: 0.06, shadowA: 0.24, glowC: '#ffae80', glowA: 0.16,
    shadowL: 0.4, star: 0.35, win: 0.7, mist: 1, leafL: '#56684a', leafD: '#1e2a20' }),
  sunrise: T({ top: '#40568e', mid: '#b29cae', low: '#ffc490', hor: '#ffe0aa', sunH: 110, cloudA: 0.6, cw: 0.75, grade: '#ffcfa0', gradeA: 0.2,
    rim: '#ffbe80', rimA: 0.85, key: '#ffe0b8', keyA: 0.16, hazeC: '#f0c6aa', hazeA: 0.42, dust: 0.3, shadowA: 0.36, glowC: '#ffbe70', glowA: 0.2,
    shadowL: 1.7, mist: 0.5, win: 0.15, leafL: '#7e9a4c', leafD: '#2a4224' }),
  morning: T({}),
  noon: T({ top: '#3a78c4', mid: '#9cc4e6', low: '#e8e4d0', hor: '#f8eccc', sunX: 0.62, sunH: 760, cloudA: 0.55, grade: '#fff4e0', gradeA: 0.06,
    rimA: 0.4, keyA: 0.22, shadowL: 0.6, dust: 0.15, leafL: '#78a84a', leafD: '#26481e' }),
  heat: T({ top: '#6a98c8', mid: '#bcd0dc', low: '#f2e6cc', hor: '#fff2d4', sunX: 0.5, sunH: 820, cloudA: 0.25, grade: '#ffe6b8', gradeA: 0.2,
    rim: '#fff0d0', rimA: 0.35, key: '#fff4e0', keyA: 0.24, hazeC: '#f6e8cc', hazeA: 0.55, dust: 0.45, shadowA: 0.5, glowC: '#fff2d0', glowA: 0.2,
    shadowL: 0.45, heat: 1, leafL: '#8a9a5a', leafD: '#3a4a28' }),
  golden: T({ top: '#465c9a', mid: '#bc98a6', low: '#ffb884', hor: '#ffd49a', sunX: 0.18, sunH: 150, cloudA: 0.75, cw: 0.8, grade: '#ffcf9c', gradeA: 0.2,
    rim: '#ffb46c', rimA: 0.92, key: '#ffd6a8', keyA: 0.18, hazeC: '#f2b890', hazeA: 0.45, dust: 0.35, shadowA: 0.36, glowC: '#ffb060', glowA: 0.24,
    shadowL: 1.8, dir: -1, mist: 0.2, leafL: '#8a8a48', leafD: '#2e3a20' }),
  dusk: T({ top: '#151d3e', mid: '#3c3c6c', low: '#8c627a', hor: '#c27c6a', sunA: 0, sunX: 0.18, sunH: -40, cloudA: 0.45, cw: 0.9, grade: '#8a94c4', gradeA: 0.42,
    rim: '#ffb070', rimA: 0.4, key: '#ffc890', keyA: 0.08, hazeC: '#6c6c92', hazeA: 0.35, dust: 0.02, shadowA: 0.24, glowA: 0.06, shadowL: 0.2,
    dir: -1, star: 0.8, win: 1, mist: 0.4, leafL: '#3e4a40', leafD: '#161c1e', night: 1 }),
};
function todAt(t) {
  return K.palAt(t, [[0, TOD.dawn], [7, TOD.dawn], [13.6, TOD.sunrise], [18, TOD.morning], [33.5, TOD.morning], [35.5, TOD.noon], [44.4, TOD.noon],
    [45.6, TOD.heat], [56, TOD.heat], [57.2, TOD.golden], [63, TOD.golden], [72, TOD.dusk]]);
}
// growth of the four plants (time-lapse in their own shots; young at dawn, grown at dusk)
const citRip = (t) => (t < 14 ? 0.12 : 0.12 + 0.88 * io(t, 14.6, 17.8));
const dateRip = (t) => (t < 24 ? 0 : 1.15 * io(t, 24.9, 26.6) + 0.85 * io(t, 26.6, 28.2));   // 0 green .. 1 yellow-red .. 2 brown
const basGrow = (t) => (t < 34 ? 0.22 : 0.22 + 0.78 * io(t, 35.2, 38.6));
const coloGrow = (t) => (t < 44 ? 0.3 : 0.3 + 0.7 * io(t, 45.4, 49.2));
const coloRip = (t) => (t < 44 ? 0 : io(t, 48.0, 50.6));
const windAt = (t) => 0.15 + 0.35 * io(t, 44.8, 46.0) * (1 - io(t, 56, 57.5)) + 0.4 * pulse(t, 52.0, 52.8, 53.4, 54.4);

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const REST = [[-0.02, -0.5], [0.02, -0.49]], CHEST = [0.07, -0.66], CHS = [0.05, -0.29];
const breathe = (t, ph = 0) => 0.006 * Math.sin(t * 1.9 + ph);
const cm = (X, z, hy) => ({ x: X, y: 0, z, hy, cx: W / 2 });
function camA(ctx, X, z, sy, Y = GY) { const c = cm(X, z, sy - Y * z); c.ctx = ctx; return c; }
function light(P) {
  return { dir: P.dir, rim: P.rim, rimA: P.rimA, key: P.key, keyA: P.keyA, amb: P.night > 0.3 ? '#2a3058' : '#2a2436', ambA: 0.05 + 0.12 * P.night, shadow: '#24182a', tex: 0.12 };
}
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
  if (a.pose.mode === 'stand') castShadow(ctx, x, y, s, P, al);
  K.figure(ctx, x, y, s, a.facing, a.pose, a.look, light(P), { shadowA: P.shadowA * al, alpha: al });
  return a;
}
const walk = (a, dist, lean = 0.05) => { a.pose = K.walkPose(dist / (MH * (a.sc || 1)), { lean }); return a; };
const actorItem = (cam, P, a) => ({ Y: a.Y, f: () => { man(cam.ctx, cam, a, P); if (a.draw && (a.alpha ?? 1) > 0.01) a.draw(cam.ctx, cam, a); } });

// ------------------------------------------------------------------ painting (setup)
function paintClouds() {
  const base = K.paintSky({ w: 2160, h: 900, seed: 61, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.2, y1: 0.85, cover: 0.32, col: '#c9cfdc', lit: '#ffffff', litBottom: 0.75, sx: 640, sy: 70, flat: false } });
  return [base, K.tint(base, '#ff9c70', 0.6, { lift: '#ff8a70', liftA: 0.14 })];
}
function paintFar() {
  const r1 = K.paintRidge({ w: 2600, h: 640, seed: 33, top: 260, amp: 170, cells: 3, oct: 5, stops: [[0, '#b08a7c'], [0.5, '#9a7468'], [1, '#86645a']], paint: 0.7, rim: { col: '#ffe8d0', a: 0.35, w: 2 },
    deco: (x, ry) => { for (let i = 0; i < 220; i++) { const u = K.rnd(i, 31) * 2600, y = ry(u) + 10 + K.rnd(i, 32) * 300; x.strokeStyle = K.rgba(K.rnd(i, 33) > 0.5 ? '#6a4a40' : '#d8b0a0', 0.25); x.lineWidth = 2; x.beginPath(); x.moveTo(u, y); x.lineTo(u + 20 + K.rnd(i, 34) * 40, y + 30 + K.rnd(i, 35) * 60); x.stroke(); } } });
  A.far1 = { variants: [r1.c], p: 0.04, x0: -1300, y0: -660, tile: true };
  const r2 = K.paintRidge({ w: 2800, h: 560, seed: 39, top: 250, amp: 80, cells: 5, oct: 4, stops: [[0, '#c4a27e'], [0.4, '#b08e6a'], [1, '#9a7a58']], paint: 0.5, rim: { col: '#ffe8c8', a: 0.25, w: 2 } });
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
}
// the oasis far behind the garden: palm groves and a few flat roofs (tiles)
const OW = 3000, OH = 720, OP = 0.3, OWIN = [];
function paintOasis() {
  const [c, x] = K.mk(OW, OH), base = 640;
  for (let i = 0; i < 70; i++) {
    const u = K.rnd(i, 41) * OW, hh = 160 + K.rnd(i, 42) * 120;
    for (const ox of [0, OW, -OW]) palmShape(x, u + ox, base - 120 - K.rnd(i, 43) * 80, hh, (K.rnd(i, 44) - 0.5) * 40, K.shade('#4e6a3a', (K.rnd(i, 45) - 0.5) * 0.25), '#6a5a44');
  }
  const houses = [];
  for (let i = 0; i < 50; i++) {
    const cl = Math.floor(K.rnd(i, 51) * 4), u = (cl + 0.5) * (OW / 4) + (K.rnd(i, 52) - 0.5) * 300;
    houses.push({ u, y: base - 60 - K.rnd(i, 53) * 110, w: 30 + K.rnd(i, 54) * 50, h: 22 + K.rnd(i, 55) * 30, col: ['#d6b48a', '#c8a47a', '#e0c49a', '#bf9a70'][i % 4], i });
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
// the garden's back wall (mud brick, X -1800 .. 2440) with orchard crowns and palms behind it
const WALL = { X0: -1800, X1: 2440, top: 420, wh: 132 };
function paintWall() {
  const pad = 20, w = WALL.X1 - WALL.X0, top = WALL.top, PSW = 1.5, wh = WALL.wh;
  const [c, x] = K.mk((w + 2 * pad) * PSW, (top + 6) * PSW);
  x.setTransform(PSW, 0, 0, PSW, pad * PSW, top * PSW);
  for (let i = 0; i < 17; i++) palmShape(x, 40 + i * 250 + K.rnd(i, 71) * 110, -wh + 20, 300 + K.rnd(i, 72) * 110, (K.rnd(i, 73) - 0.5) * 60, K.shade('#4e7238', (K.rnd(i, 74) - 0.5) * 0.2), '#6e5a42');
  for (let i = 0; i < 46; i++) {
    const u = K.rnd(i, 75) * w, cy = -wh - 20 - K.rnd(i, 76) * 50, r = 44 + K.rnd(i, 77) * 44;
    for (let k = 0; k < 4; k++) { x.fillStyle = K.shade('#3a5a2a', (K.rnd(i * 4 + k, 78) - 0.5) * 0.3); x.beginPath(); x.arc(u + (k - 1.5) * r * 0.45, cy + (k % 2) * r * 0.25, r * (0.7 + 0.2 * K.rnd(k, i)), 0, K.TAU); x.fill(); }
    x.fillStyle = K.rgba('#c8d890', 0.18); x.beginPath(); x.arc(u - r * 0.3, cy - r * 0.3, r * 0.5, 0, K.TAU); x.fill();
    if (K.rnd(i, 79) < 0.55) for (let k = 0; k < 9; k++) { x.fillStyle = K.rnd(i, 80) < 0.5 ? '#e8b830' : '#e88a2a'; x.beginPath(); x.arc(u + (K.rnd(k, i + 81) - 0.5) * r * 1.6, cy + (K.rnd(k, i + 82) - 0.3) * r * 0.9, 4.5, 0, K.TAU); x.fill(); }
  }
  // the wall
  const col = '#c9a67a';
  x.fillStyle = col; x.fillRect(0, -wh, w, wh + 4);
  for (let k = 0; k < (w * wh) / 220; k++) K.dab(x, K.rnd(k, 83) * w, -K.rnd(k, 84) * wh, 16 + K.rnd(k, 85) * 60, 3 + K.rnd(k, 86) * 6, (K.rnd(k, 87) - 0.5) * 0.3, K.shade(col, (K.rnd(k, 88) - 0.5) * 0.18), 0.3, k + 5000, 3);
  x.fillStyle = K.shade(col, 0.14); x.fillRect(-4, -wh - 12, w + 8, 14);
  x.fillStyle = K.rgba('#3a2414', 0.18); x.fillRect(0, -10, w, 14);
  for (let i = 0; i < 30; i++) { const u = K.rnd(i, 89) * w, y0 = -wh + 10 + K.rnd(i, 90) * 80; x.strokeStyle = K.rgba('#6a4a30', 0.3); x.lineWidth = 1.5; x.beginPath(); x.moveTo(u, y0); x.lineTo(u + (K.rnd(i, 91) - 0.5) * 20, y0 + 20 + K.rnd(i, 92) * 30); x.stroke(); }
  // brick courses showing through the plaster, and low shrubs along the foot of the wall
  x.strokeStyle = K.rgba('#8a6a48', 0.22); x.lineWidth = 1.4;
  for (let r = 1; r < 7; r++) { const yy = -wh + r * (wh / 7); for (let u = (r % 2) * 30; u < w; u += 60) { if (K.rnd(r * 977 + u, 93) < 0.55) continue; x.beginPath(); x.moveTo(u, yy); x.lineTo(u + 56, yy); x.moveTo(u + 56, yy); x.lineTo(u + 56, yy + wh / 7); x.stroke(); } }
  for (let i = 0; i < 70; i++) {
    const u = K.rnd(i, 94) * w, r = 18 + K.rnd(i, 95) * 26;
    for (let k = 0; k < 3; k++) { x.fillStyle = K.shade('#466a30', (K.rnd(i * 3 + k, 96) - 0.5) * 0.3); x.beginPath(); x.ellipse(u + (k - 1) * r * 0.7, -r * 0.45 + (k % 2) * 4, r * 0.8, r * 0.6, 0, 0, K.TAU); x.fill(); }
    x.fillStyle = K.rgba('#c8e090', 0.2); x.beginPath(); x.ellipse(u - r * 0.3, -r * 0.75, r * 0.4, r * 0.25, 0, 0, K.TAU); x.fill();
  }
  // the end of the wall: a crumbling corner post
  x.fillStyle = K.shade(col, -0.08); x.fillRect(w - 34, -wh - 26, 34, wh + 28);
  x.fillStyle = K.shade(col, 0.1); x.beginPath(); x.moveTo(w - 38, -wh - 26); x.lineTo(w + 2, -wh - 30); x.lineTo(w + 2, -wh - 18); x.lineTo(w - 38, -wh - 14); x.closePath(); x.fill();
  return { c, X0: WALL.X0 - pad, Y0: FB - top, w: w + 2 * pad, h: top + 6 };
}
// the dunes beyond the end of the wall (X 2300 .. 4800)
function paintDunes() {
  const w = 2500, h = 220, [c, x] = K.mk(w, h), top = (u) => 70 + 34 * Math.sin(u / 380 + 1) + 16 * Math.sin(u / 170);
  x.beginPath(); x.moveTo(0, h); for (let u = 0; u <= w; u += 6) x.lineTo(u, top(u)); x.lineTo(w, h); x.closePath();
  const g = x.createLinearGradient(0, 80, 0, h); g.addColorStop(0, '#e2b97e'); g.addColorStop(1, '#c49460'); x.fillStyle = g; x.fill();
  x.save(); x.clip();
  for (let i = 0; i < 70; i++) { const u = K.rnd(i, 101) * w, y = top(u) + 20 + K.rnd(i, 102) * 200; x.strokeStyle = K.rgba('#b88a58', 0.3); x.lineWidth = 2; x.beginPath(); x.moveTo(u, y); x.quadraticCurveTo(u + 60, y - 8, u + 140, y + 4); x.stroke(); }
  const sh = x.createLinearGradient(0, 0, w, 0); sh.addColorStop(0, 'rgba(120,80,40,0.2)'); sh.addColorStop(0.5, 'rgba(120,80,40,0)'); sh.addColorStop(1, 'rgba(120,80,40,0.15)');
  x.fillStyle = sh; x.fillRect(0, 0, w, h);
  x.restore();
  x.strokeStyle = 'rgba(255,244,222,0.45)'; x.lineWidth = 2; x.beginPath(); for (let u = 0; u <= w; u += 6) x.lineTo(u, top(u) + 1); x.stroke();
  for (let i = 0; i < 26; i++) {
    const u = 120 + K.rnd(i, 103) * (w - 200), y = top(u) + 24 + K.rnd(i, 104) * 90, r = 10 + K.rnd(i, 105) * 18;
    x.fillStyle = K.rgba('#5a3c1e', 0.25); x.beginPath(); x.ellipse(u + r * 0.4, y + 2, r * 1.2, r * 0.25, 0, 0, K.TAU); x.fill();
    if (i % 3) { x.strokeStyle = K.shade('#8a7448', (K.rnd(i, 106) - 0.5) * 0.3); x.lineWidth = 1.8; for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + (k / 8 - 0.5) * 2.4; x.beginPath(); x.moveTo(u, y); x.quadraticCurveTo(u + Math.cos(a) * r * 0.5, y + Math.sin(a) * r * 0.7, u + Math.cos(a) * r, y + Math.sin(a) * r * 1.1); x.stroke(); } }
    else { x.fillStyle = K.shade('#b89a72', (K.rnd(i, 107) - 0.5) * 0.3); x.beginPath(); x.ellipse(u, y - r * 0.3, r * 0.9, r * 0.5, 0, 0, K.TAU); x.fill(); }
  }
  return { c, X0: 2300, Y0: FB - 120, w, h };
}
// the ground: tilled garden earth (X < 2380) turning to sand (X > 2560); the trodden path (X < 1450)
const GR = { X0: -1800, X1: 4200, Y0: FB - 6, h: 640 };
function paintGround() {
  const w = GR.X1 - GR.X0, h = GR.h, [c, x] = K.mk(w, h), L = (X) => X - GR.X0;
  const gg = x.createLinearGradient(0, 0, 0, h); gg.addColorStop(0, '#8a7048'); gg.addColorStop(1, '#6c5436');
  x.fillStyle = gg; x.fillRect(0, 0, L(2470), h);
  const sg = x.createLinearGradient(0, 0, 0, h); sg.addColorStop(0, '#e6c894'); sg.addColorStop(1, '#d0aa72');
  x.fillStyle = sg; x.fillRect(L(2470), 0, w - L(2470), h);
  // soft transition (sand blown over the earth)
  const tg = x.createLinearGradient(L(2300), 0, L(2620), 0); tg.addColorStop(0, 'rgba(230,200,148,0)'); tg.addColorStop(0.5, 'rgba(230,200,148,0.8)'); tg.addColorStop(1, 'rgba(230,200,148,0)');
  x.fillStyle = tg; x.fillRect(L(2300), 0, 320, h);
  for (let i = 0; i < 2600; i++) {
    const X = GR.X0 + K.rnd(i, 111) * w, cy = Math.pow(K.rnd(i, 112), 0.9) * h, sand = X > 2480, Lw = (20 + K.rnd(i, 113) * 70) * (0.6 + cy / 400);
    K.dab(x, L(X), cy, Lw, 3 + cy / 140, sand ? (K.rnd(i, 114) - 0.5) * 0.1 : 0, K.shade(sand ? '#dcbc86' : '#7e6644', (K.rnd(i, 115) - 0.5) * 0.24), 0.25, i + 7100, 3);
  }
  // furrows in the garden beds
  for (let j = 0; j < 9; j++) { const y = 40 + j * (24 + j * 5); x.strokeStyle = K.rgba('#4a3420', 0.28); x.lineWidth = 2 + j * 0.4; x.beginPath(); x.moveTo(0, y); x.lineTo(L(2300), y + 6); x.stroke(); }
  // the path
  x.fillStyle = 'rgba(214,190,140,0.24)'; x.fillRect(0, GY - GR.Y0 - 24, L(1450), 48);
  // grass tufts in the garden, dry tufts and ripples on the sand
  for (let i = 0; i < 700; i++) {
    const X = GR.X0 + K.rnd(i, 116) * w, cy = 4 + K.rnd(i, 117) * (h - 20), sand = X > 2480, n = sand ? 3 : 5, hg = (sand ? 8 : 12) + K.rnd(i, 118) * 14 * (0.6 + cy / 300);
    if (sand && K.rnd(i, 119) > 0.35) continue;
    x.strokeStyle = K.shade(sand ? '#a89a62' : '#6e8a3c', (K.rnd(i, 120) - 0.5) * 0.3); x.lineWidth = 2;
    for (let k = 0; k < n; k++) { const a = (k / (n - 1) - 0.5) * 1.2; x.beginPath(); x.moveTo(L(X), cy); x.quadraticCurveTo(L(X) + Math.sin(a) * hg * 0.4, cy - hg * 0.6, L(X) + Math.sin(a) * hg, cy - hg * Math.cos(a)); x.stroke(); }
  }
  for (let i = 0; i < 160; i++) { const u = L(2520) + K.rnd(i, 121) * (w - L(2520)), y = K.rnd(i, 122) * h; x.strokeStyle = K.rgba('#b08a5a', 0.28); x.lineWidth = 1.6; x.beginPath(); x.moveTo(u, y); x.quadraticCurveTo(u + 50, y - 6, u + 110, y + 3); x.stroke(); }
  for (let i = 0; i < 300; i++) { const X = GR.X0 + K.rnd(i, 123) * w, cy = K.rnd(i, 124) * h, r = (1.5 + K.rnd(i, 125) * 3) * (0.6 + cy / 300); x.fillStyle = K.rgba('#3a2a18', 0.2); x.beginPath(); x.ellipse(L(X), cy, r * 1.3, r * 0.6, 0, 0, K.TAU); x.fill(); x.fillStyle = K.shade(X > 2480 ? '#cdb084' : '#9a8464', (K.rnd(i, 126) - 0.5) * 0.3); x.beginPath(); x.ellipse(L(X), cy - r * 0.2, r * 1.1, r * 0.55, 0, 0, K.TAU); x.fill(); }
  return { c, X0: GR.X0, Y0: GR.Y0, w, h };
}
// foreground strip (bottom edge): tall grass and small flowers in the garden, dry tufts and pebbles on the sand
const FG = { X0: -1800, X1: 4200, Y0: GY + 96, h: 170 };
function paintFore() {
  const w = FG.X1 - FG.X0, h = FG.h, [c, x] = K.mk(w, h), L = (X) => X - FG.X0;
  for (let i = 0; i < 1500; i++) {
    const X = FG.X0 + K.rnd(i, 131) * w, sand = X > 2470;
    if (sand && K.rnd(i, 132) > 0.12) continue;
    const cy = h - K.rnd(i, 133) * 30, hg = (sand ? 18 : 34) + K.rnd(i, 134) * (sand ? 20 : 50), a = (K.rnd(i, 135) - 0.5) * 0.7;
    x.strokeStyle = K.shade(sand ? '#a8945a' : '#5e7e34', (K.rnd(i, 136) - 0.5) * 0.35); x.lineWidth = 3;
    x.beginPath(); x.moveTo(L(X), cy); x.quadraticCurveTo(L(X) + Math.sin(a) * hg * 0.5, cy - hg * 0.6, L(X) + Math.sin(a) * hg, cy - hg); x.stroke();
  }
  for (let i = 0; i < 90; i++) { const X = FG.X0 + K.rnd(i, 137) * 4200, cy = h - 20 - K.rnd(i, 138) * 40; if (X > 2400) continue; x.fillStyle = ['#f4ecd8', '#e8c84a', '#d88aa8'][i % 3]; x.beginPath(); x.arc(L(X), cy, 4 + K.rnd(i, 139) * 3, 0, K.TAU); x.fill(); }
  return { c, X0: FG.X0, Y0: FG.Y0, w, h };
}

// ------------------------------------------------------------------ the citron tree (al-utrujja)
const CIT = { X: 40, Y: FB + 16, h: 400, rx: 280, ry: 185, seed: 3 };
const LOWF = { X: -211, Y: 45 };   // the low citron he takes (shot 3)
function growCitron() {
  CIT.blobs = []; CIT.fruit = []; CIT.leaf = [];
  for (let i = 0; i < 56; i++) {
    const a = K.rnd(i, 141) * K.TAU, r = Math.sqrt(K.rnd(i, 142)), dx = Math.cos(a) * CIT.rx * r, dy = Math.sin(a) * CIT.ry * r * 0.9;
    CIT.blobs.push({ dx, dy, r: 44 + K.rnd(i, 143) * 38, f: 0.5 + 0.8 * (0.5 - dy / CIT.ry / 2), lit: K.clamp(0.5 - (dy / CIT.ry) * 0.5 + (K.rnd(i, 144) - 0.5) * 0.4) });
  }
  CIT.blobs.sort((p, q) => p.lit - q.lit);
  for (let i = 0; i < 150; i++) {
    const a = K.rnd(i, 145) * K.TAU, r = 0.75 + 0.3 * K.rnd(i, 146);
    CIT.leaf.push({ dx: Math.cos(a) * CIT.rx * r, dy: Math.sin(a) * CIT.ry * r * 0.92, rot: a + Math.PI / 2 + (K.rnd(i, 147) - 0.5) * 0.8, l: 15 + K.rnd(i, 148) * 10, k: K.rnd(i, 149) });
  }
  for (let i = 0; i < 60 && CIT.fruit.length < 22; i++) {
    const a = K.rnd(i, 151) * K.TAU, r = 0.35 + 0.6 * K.rnd(i, 152), dx = Math.cos(a) * CIT.rx * r, dy = Math.sin(a) * CIT.ry * r;
    if (dy < -CIT.ry * 0.35) continue;
    if (CIT.fruit.some((f) => Math.hypot(f.dx - dx, f.dy - dy) < 48)) continue;
    CIT.fruit.push({ dx, dy, r: 21 + 5 * K.rnd(i, 153), rot: (K.rnd(i, 154) - 0.5) * 0.5 });
  }
}
function citronFruit(ctx, x, y, r, rip, rot = 0, a = 1) {
  if (r < 0.8) return;
  const col = K.mix('#5e7e22', '#f2cc30', rip), dark = K.mix('#33501a', '#b88414', rip), lit = K.mix('#a2c052', '#fff4a8', rip);
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha = a;
  ctx.strokeStyle = '#4a3a1e'; ctx.lineWidth = Math.max(1, r * 0.09); ctx.beginPath(); ctx.moveTo(0, -r * 0.9); ctx.lineTo(r * 0.06, -r * 1.3); ctx.stroke();
  const g = ctx.createRadialGradient(-r * 0.3, -r * 0.35, r * 0.1, 0, 0, r * 1.15);
  g.addColorStop(0, lit); g.addColorStop(0.55, col); g.addColorStop(1, dark);
  ctx.fillStyle = g; ctx.beginPath();
  for (let k = 0; k <= 30; k++) {
    const q = (k / 30) * K.TAU, bump = 1 + 0.045 * Math.sin(q * 7 + 1.3) + 0.025 * Math.sin(q * 13), low = 1 + 0.1 * Math.max(0, Math.cos(q - Math.PI)) ** 3;
    const px = Math.sin(q) * r * 0.74 * bump, py = -Math.cos(q) * r * bump * low;
    if (k) ctx.lineTo(px, py); else ctx.moveTo(px, py);
  }
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = dark; ctx.beginPath(); ctx.ellipse(0, r * 1.08, r * 0.13, r * 0.1, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.rgba('#fffbe6', 0.42); ctx.beginPath(); ctx.ellipse(-r * 0.28, -r * 0.38, r * 0.14, r * 0.27, -0.35, 0, K.TAU); ctx.fill();
  if (r > 14) { ctx.fillStyle = K.rgba(dark, 0.35); for (let k = 0; k < 14; k++) { ctx.beginPath(); ctx.arc((K.rnd(k, 155) - 0.5) * r * 1.1, (K.rnd(k, 156) - 0.5) * r * 1.6, r * 0.03, 0, K.TAU); ctx.fill(); } }
  // a citron leaf by the stem
  ctx.fillStyle = K.mix('#2e5a26', '#3e6e2e', 0.5); ctx.beginPath(); ctx.ellipse(r * 0.32, -r * 1.12, r * 0.42, r * 0.15, -0.5, 0, K.TAU); ctx.fill();
  ctx.restore();
}
// the cut citron: half (cut face) and slices (thick white pith, pale juicy segments)
function citronHalf(ctx, x, y, r, a = 1, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha = a;
  ctx.fillStyle = '#e0b424'; ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.8, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#fbf6e2'; ctx.beginPath(); ctx.ellipse(0, 0, r * 0.88, r * 0.7, 0, 0, K.TAU); ctx.fill();
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 0.55); g.addColorStop(0, '#fff6c4'); g.addColorStop(1, '#f6e07a');
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, r * 0.52, r * 0.42, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,250,0.85)'; ctx.lineWidth = Math.max(1, r * 0.035);
  for (let k = 0; k < 9; k++) { const q = (k / 9) * K.TAU; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(q) * r * 0.52, Math.sin(q) * r * 0.42); ctx.stroke(); }
  ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.beginPath(); ctx.ellipse(-r * 0.2, -r * 0.15, r * 0.14, r * 0.07, -0.4, 0, K.TAU); ctx.fill();
  ctx.restore();
}
function citronSlice(ctx, x, y, r, a = 1, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha = a;
  ctx.fillStyle = '#e8bc28'; ctx.beginPath(); ctx.arc(0, 0, r, Math.PI, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#fbf6e2'; ctx.beginPath(); ctx.arc(0, 0, r * 0.88, Math.PI, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#f8e486'; ctx.beginPath(); ctx.arc(0, 0, r * 0.55, Math.PI, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,250,0.9)'; ctx.lineWidth = Math.max(1, r * 0.04);
  for (let k = 1; k < 5; k++) { const q = Math.PI + (k / 5) * Math.PI; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(q) * r * 0.55, Math.sin(q) * r * 0.55); ctx.stroke(); }
  ctx.restore();
}
function citronTree(ctx, cam, t, P, o = {}) {
  const [x, y, z] = K.proj(cam, CIT.X, CIT.Y, 1);
  const out = [];
  if (x < -420 * z || x > W + 420 * z) return out;
  const rip = citRip(t), w = windAt(t), sway = (Math.sin(t * 1.1 + 2) * 0.6 + Math.sin(t * 2.7) * 0.4) * (3 + 14 * w);
  const cx = x + sway * 0.6 * z, cy = y - CIT.h * z;
  ctx.save(); ctx.globalAlpha = 0.38; ctx.drawImage(K.glowSprite('#1e1408'), x - 260 * z, y - 16 * z, 520 * z, 34 * z); ctx.restore();
  ctx.lineCap = 'round';
  // trunk and limbs, and the low limb reaching over the reader's place
  const lowEnd = K.proj(cam, LOWF.X + sway * 0.3, LOWF.Y - 18, 1);
  for (const [ox, bx, by, lw] of [[-10, -90, -10, 26], [8, 80, -20, 24], [0, -10, -100, 20], [14, 150, 30, 14]]) {
    ctx.strokeStyle = '#5e4a3a'; ctx.lineWidth = lw * z;
    ctx.beginPath(); ctx.moveTo(x + ox * z, y); ctx.bezierCurveTo(x + ox * z - 18 * z, y - 120 * z, cx + bx * 0.3 * z, cy + 170 * z, cx + bx * z, cy + by * z); ctx.stroke();
  }
  ctx.strokeStyle = '#5e4a3a'; ctx.lineWidth = 12 * z;
  ctx.beginPath(); ctx.moveTo(x - 6 * z, y - 150 * z); ctx.bezierCurveTo(x - 60 * z, y - 210 * z, lowEnd[0] + 90 * z, lowEnd[1] - 30 * z, lowEnd[0], lowEnd[1]); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,240,220,0.16)'; ctx.lineWidth = 5 * z; ctx.beginPath(); ctx.moveTo(x - 16 * z, y - 4 * z); ctx.bezierCurveTo(x - 34 * z, y - 120 * z, cx - 30 * z, cy + 170 * z, cx - 90 * z, cy - 10 * z); ctx.stroke();
  const ls = P.dir;
  for (const b of CIT.blobs) {
    const bx = cx + (b.dx + sway * b.f * 0.5) * z, by = cy + b.dy * z, lit = K.clamp(b.lit + 0.25 * ls * (b.dx / CIT.rx));
    ctx.fillStyle = K.mix(P.leafD, P.leafL, lit); ctx.beginPath(); ctx.ellipse(bx, by, b.r * z, b.r * 0.82 * z, 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = K.rgba(K.mix(P.leafL, '#fff6d8', 0.35), 0.28 * lit); ctx.beginPath(); ctx.ellipse(bx + b.r * 0.3 * z * ls, by - b.r * 0.32 * z, b.r * 0.45 * z, b.r * 0.3 * z, 0, 0, K.TAU); ctx.fill();
  }
  // glossy pointed leaves along the edge of the crown
  for (const l of CIT.leaf) {
    const lx = cx + (l.dx + sway * 0.5) * z, ly = cy + l.dy * z;
    ctx.save(); ctx.translate(lx, ly); ctx.rotate(l.rot + 0.08 * Math.sin(t * 2 + l.k * 9) * (1 + 2 * w));
    ctx.fillStyle = K.mix(P.leafD, P.leafL, 0.25 + 0.6 * l.k); ctx.beginPath(); ctx.moveTo(-l.l * z, 0); ctx.quadraticCurveTo(0, -l.l * 0.42 * z, l.l * z, 0); ctx.quadraticCurveTo(0, l.l * 0.42 * z, -l.l * z, 0); ctx.fill();
    ctx.restore();
  }
  // the low limb's leaves and its citron (gone once he has taken it)
  for (let k = 0; k < 9; k++) {
    const u = k / 8, px = K.lerp(lowEnd[0] + 80 * z, lowEnd[0] - 12 * z, u), py = K.lerp(lowEnd[1] - 34 * z, lowEnd[1] - 4 * z, u);
    ctx.save(); ctx.translate(px, py - 10 * z); ctx.rotate(-0.6 + k * 0.4 + 0.1 * Math.sin(t * 2.1 + k));
    ctx.fillStyle = K.mix(P.leafD, P.leafL, 0.3 + 0.08 * (k % 3)); ctx.beginPath(); ctx.ellipse(0, -14 * z, 7 * z, 17 * z, 0, 0, K.TAU); ctx.fill(); ctx.restore();
  }
  if (!o.taken) { const r = 23 * (0.45 + 0.55 * rip) * z; citronFruit(ctx, lowEnd[0], lowEnd[1] + 18 * z + r * 0.4, r, rip, 0.1 * Math.sin(t * 1.7)); out.push([lowEnd[0], lowEnd[1] + 18 * z]); }
  for (const f of CIT.fruit) {
    const fx = cx + (f.dx + sway * 0.6) * z, fy = cy + f.dy * z, r = f.r * (0.4 + 0.6 * rip) * z;
    citronFruit(ctx, fx, fy, r, rip, f.rot + 0.05 * Math.sin(t * 1.5 + f.dx));
    out.push([fx, fy]);
  }
  return out;
}

// ------------------------------------------------------------------ the date palm
const PALM = { X: 980, Y: FB + 24, h: 440, lean: 30 };
const CLUS = [
  { a: -0.5, L: 150, n: 46 }, { a: 0.35, L: 165, n: 52 }, { a: 1.1, L: 130, n: 40 }, { a: -1.2, L: 120, n: 38 }, { a: 0.75, L: 190, n: 58, low: true },
];
function dateCol(rip) {
  return rip < 1 ? K.mix('#8aa23e', '#e8a42c', rip) : K.mix('#e8a42c', '#6a2c14', K.clamp(rip - 1));
}
function dateFruit(ctx, x, y, r, rip, rot = 0) {
  const col = dateCol(rip);
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = K.shade(col, -0.2); ctx.beginPath(); ctx.ellipse(r * 0.08, r * 0.06, r * 0.56, r, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, 0, r * 0.52, r * 0.95, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.rgba('#fff4dc', rip > 1.3 ? 0.5 : 0.3); ctx.beginPath(); ctx.ellipse(-r * 0.18, -r * 0.35, r * 0.12, r * 0.3, 0, 0, K.TAU); ctx.fill();
  ctx.restore();
}
function palmTree(ctx, cam, t, P, o = {}) {
  const [x, y, z] = K.proj(cam, PALM.X, PALM.Y, 1);
  if (x < -480 * z || x > W + 480 * z) return;
  const w = windAt(t), sw = (Math.sin(t * 0.9) * 0.6 + Math.sin(t * 2.3 + 1) * 0.4) * (4 + 12 * w);
  const tx = x + (PALM.lean + sw) * z, ty = y - PALM.h * z;
  ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#1e1408'), x - 200 * z, y - 14 * z, 400 * z, 30 * z); ctx.restore();
  // trunk: a tapering column with the diamond pattern of old leaf bases
  const pt = (u) => [K.lerp(x, tx, u * u * 0.6 + u * 0.4), K.lerp(y, ty, u)];
  ctx.fillStyle = '#7a6448'; ctx.beginPath();
  for (let k = 0; k <= 20; k++) { const u = k / 20, [px, py] = pt(u), hw = (19 - 7 * u) * z; if (k) ctx.lineTo(px - hw, py); else ctx.moveTo(px - hw, py); }
  for (let k = 20; k >= 0; k--) { const u = k / 20, [px, py] = pt(u), hw = (19 - 7 * u) * z; ctx.lineTo(px + hw, py); }
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#3a2a1a', 0.45); ctx.lineWidth = Math.max(1, 2 * z);
  for (let k = 1; k < 24; k++) {
    const u = k / 24, [px, py] = pt(u), hw = (19 - 7 * u) * z;
    ctx.beginPath(); ctx.moveTo(px - hw, py + 6 * z); ctx.lineTo(px, py - 4 * z); ctx.lineTo(px + hw, py + 6 * z); ctx.stroke();
  }
  ctx.fillStyle = K.rgba('#fff0d0', 0.12 * (P.dir > 0 ? 1 : 0.5)); ctx.beginPath();
  for (let k = 0; k <= 20; k++) { const u = k / 20, [px, py] = pt(u), hw = (19 - 7 * u) * z; if (k) ctx.lineTo(px + P.dir * hw * 0.2, py); else ctx.moveTo(px + P.dir * hw * 0.2, py); }
  for (let k = 20; k >= 0; k--) { const u = k / 20, [px, py] = pt(u), hw = (19 - 7 * u) * z; ctx.lineTo(px + P.dir * hw, py); }
  ctx.closePath(); ctx.fill();
  const frond = (f, back) => {
    const a = -Math.PI / 2 + ((f + 0.5) / 16 - 0.5) * 4.2 + 0.03 * Math.sin(t * 1.3 + f) * (1 + 3 * w) + sw * 0.003, L = (230 + 40 * ((f * 7) % 3)) * z;
    const droop = (Math.abs(Math.cos(a)) * 0.55 + 0.1) * L;
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.55 + droop;
    const mx = tx + Math.cos(a) * L * 0.55, my = ty + Math.sin(a) * L * 0.55 - L * 0.12;
    const col = back ? P.leafD : K.mix(P.leafD, P.leafL, 0.55 + 0.25 * ((f * 5) % 3) / 2);
    ctx.strokeStyle = K.shade(col, -0.15); ctx.lineWidth = 3.4 * z; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.quadraticCurveTo(mx, my, ex, ey); ctx.stroke();
    ctx.strokeStyle = col; ctx.lineWidth = 2.4 * z;
    for (let k = 2; k < 22; k++) {
      const u = k / 22, qx = (1 - u) * (1 - u) * tx + 2 * u * (1 - u) * mx + u * u * ex, qy = (1 - u) * (1 - u) * ty + 2 * u * (1 - u) * my + u * u * ey;
      const dx = 2 * (1 - u) * (mx - tx) + 2 * u * (ex - mx), dy = 2 * (1 - u) * (my - ty) + 2 * u * (ey - my), d = Math.hypot(dx, dy) || 1;
      const nx = -dy / d, ny = dx / d, ll = (40 - 26 * u) * z;
      for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(qx, qy); ctx.lineTo(qx + (nx * s * 0.8 + dx / d * 0.5) * ll, qy + (ny * s * 0.8 + dy / d * 0.5) * ll + ll * 0.35); ctx.stroke(); }
    }
  };
  for (let f = 0; f < 16; f += 2) frond(f, true);
  // date clusters hanging under the crown
  const rip = dateRip(t);
  for (const [ci, C] of CLUS.entries()) {
    const sx = tx + Math.sin(C.a) * 30 * z, sy = ty + 18 * z, bend = Math.sin(C.a) * 0.6;
    const ex = sx + Math.sin(C.a + bend) * C.L * 0.45 * z + sw * 0.4 * z, ey = sy + C.L * z * (C.low ? 0.95 : 0.8);
    ctx.strokeStyle = K.mix('#c89040', '#d8a040', 0.5); ctx.lineWidth = 6 * z;
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(sx + Math.sin(C.a) * 60 * z, sy + 10 * z, ex, ey - C.L * 0.35 * z); ctx.stroke();
    const n = C.n - (C.low && o.picked ? Math.round(o.picked) : 0);
    for (let k = 0; k < n; k++) {
      const u = K.rnd(k, 160 + ci), v = K.rnd(k, 170 + ci), px = ex + (u - 0.5) * 70 * z + Math.sin(t * 1.4 + ci) * 2 * z, py = ey - C.L * 0.35 * z + v * C.L * 0.45 * z;
      dateFruit(ctx, px, py, 9 * z * (0.6 + 0.4 * Math.min(1, rip + 0.4)), rip + (K.rnd(k, 180 + ci) - 0.5) * 0.25, (u - 0.5) * 0.5);
    }
    if (C.low) PALM.low = [ex, ey];
  }
  for (let f = 1; f < 16; f += 2) frond(f, false);
}

// ------------------------------------------------------------------ the basil bed (al-rayhana)
const BAS = [];
function growBasil() {
  const rows = [FB + 30, FB + 56, GY + 20, GY + 46];
  rows.forEach((Y, j) => { for (let i = 0; i < 7; i++) BAS.push({ X: 1540 + i * 84 + (j % 2) * 42 + (K.rnd(i, 190 + j) - 0.5) * 20, Y, s: 0.85 + 0.3 * K.rnd(i, 195 + j), seed: i * 7 + j }); });
  BAS.sort((p, q) => p.Y - q.Y);
}
function basilLeaf(ctx, x, y, l, rot, col, colD) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  const g = ctx.createLinearGradient(0, -l * 0.4, 0, l * 0.4); g.addColorStop(0, K.shade(col, 0.18)); g.addColorStop(1, colD);
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(l * 0.25, -l * 0.55, l * 0.85, -l * 0.42, l, 0); ctx.bezierCurveTo(l * 0.85, l * 0.36, l * 0.25, l * 0.5, 0, 0); ctx.fill();
  ctx.strokeStyle = K.rgba('#e8f6c8', 0.45); ctx.lineWidth = Math.max(0.8, l * 0.04); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(l * 0.92, 0); ctx.stroke();
  if (l > 40) {
    ctx.lineWidth = Math.max(0.8, l * 0.012);
    for (let k = 1; k < 6; k++) { const u = k / 6; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(l * u * 0.85, 0); ctx.quadraticCurveTo(l * (u * 0.85 + 0.08), sd * l * 0.12, l * (u * 0.85 + 0.16), sd * l * 0.22 * Math.sin(Math.PI * Math.min(1, u + 0.1))); ctx.stroke(); } }
    ctx.fillStyle = K.rgba('#ffffff', 0.12); ctx.beginPath(); ctx.ellipse(l * 0.45, -l * 0.1, l * 0.3, l * 0.08, 0, 0, K.TAU); ctx.fill();
  }
  ctx.restore();
}
// one basil plant: stems with opposite pairs of soft leaves, white flower spikes on top; g = growth 0..1
function basilPlant(ctx, cam, t, P, b, g, o = {}) {
  const [x, y, z] = K.proj(cam, b.X, b.Y, 1);
  if (x < -200 * z || x > W + 200 * z) return null;
  const hh = (34 + 120 * g) * b.s * z, w = windAt(t);
  ctx.save(); ctx.globalAlpha = 0.3; ctx.drawImage(K.glowSprite('#1e1408'), x - 50 * z * (0.4 + g), y - 6 * z, 100 * z * (0.4 + g), 14 * z); ctx.restore();
  const col = K.mix(P.leafD, '#6aa83c', 0.7 + 0.2 * K.rnd(b.seed, 3)), colD = K.mix(P.leafD, '#2e6a24', 0.6);
  const tops = [];
  const ns = 5;
  for (let s = 0; s < ns; s++) {
    const a0 = ((s + 0.5) / ns - 0.5) * 0.9, bend = 0.05 * Math.sin(t * 1.8 + b.seed + s) * (1 + 3 * w) + 0.08 * w;
    const L = hh * (0.75 + 0.25 * Math.cos(a0 * 2));
    const pt = (u) => [x + Math.sin(a0 + bend * u) * L * u * 0.8, y - Math.cos(a0 * 0.6) * L * u];
    ctx.strokeStyle = K.shade(colD, -0.1); ctx.lineWidth = Math.max(1, 2.6 * z); ctx.beginPath();
    for (let k = 0; k <= 6; k++) { const [px, py] = pt(k / 6); if (k) ctx.lineTo(px, py); else ctx.moveTo(px, py); } ctx.stroke();
    const pairs = Math.max(1, Math.round(2 + 4 * g));
    for (let k = 1; k <= pairs; k++) {
      const u = k / (pairs + 0.6), [px, py] = pt(u), l = (22 - 7 * u) * z * (0.7 + 0.5 * g) * b.s;
      for (const sd of [-1, 1]) basilLeaf(ctx, px, py, l, -Math.PI / 2 + sd * (1.05 - 0.3 * u) + a0 + bend, col, colD);
    }
    const [qx, qy] = pt(1);
    tops.push([qx, qy]);
    if (g > 0.55 && s > 0 && s < ns - 1) {
      const fl = K.clamp((g - 0.55) / 0.45);
      for (let k = 0; k < 5; k++) for (const sd of [-1, 1]) { ctx.fillStyle = (k + (sd > 0)) % 2 ? '#f6f2f8' : '#e2d4ec'; ctx.beginPath(); ctx.ellipse(qx + Math.sin(a0 + bend) * k * 4 * z + sd * 2.6 * z, qy - k * 6 * z * fl, 2.2 * z * fl, 1.6 * z * fl, 0, 0, K.TAU); ctx.fill(); }
    }
  }
  if (o.collect) o.collect.push(...tops);
  return tops;
}

// ------------------------------------------------------------------ the colocynth (al-hanzala) on the sand
const VINES = [], GOURDS = [];
function growColocynth() {
  for (let v = 0; v < 5; v++) {
    const pts = [];
    let X = 2620 + v * 150 + K.rnd(v, 201) * 60, Y = FB + 30 + K.rnd(v, 202) * 110, a = (K.rnd(v, 203) - 0.5) * 0.6;
    for (let k = 0; k < 26; k++) { pts.push([X, Y]); a += (K.rnd(k, 204 + v) - 0.5) * 0.7; X += Math.cos(a) * 26; Y += Math.sin(a) * 7; Y = K.clamp(Y, FB + 20, GY + 90); }
    VINES.push(pts);
  }
  const spots = [[0, 9], [0, 19], [1, 7], [1, 16], [2, 11], [2, 22], [3, 6], [3, 15], [4, 12], [4, 20]];
  for (const [v, k] of spots) { const [X, Y] = VINES[v][k]; GOURDS.push({ X, Y: Y + 4, r: 15 + 4 * K.rnd(v * 31 + k, 205), k: k / 26, ph: K.rnd(k, v + 206) * 6 }); }
  GOURDS.push({ X: 2960, Y: GY + 40, r: 21, k: 0.3, ph: 1, hero: true });
}
function lobedLeaf(ctx, x, y, r, rot, col) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = col; ctx.beginPath();
  for (let k = 0; k <= 40; k++) { const q = (k / 40) * K.TAU, rr = r * (0.55 + 0.45 * Math.abs(Math.cos(q * 2.5))); const px = Math.cos(q) * rr, py = Math.sin(q) * rr * 0.62; if (k) ctx.lineTo(px, py); else ctx.moveTo(px, py); }
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#e8ecd0', 0.35); ctx.lineWidth = Math.max(0.8, r * 0.05);
  for (let k = 0; k < 5; k++) { const q = (k / 5) * K.TAU + 0.3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(q) * r * 0.8, Math.sin(q) * r * 0.5); ctx.stroke(); }
  ctx.restore();
}
function gourd(ctx, x, y, r, rip, a = 1) {
  const base = K.mix('#5e8a3a', '#cdb85a', rip), stripe = K.mix('#2e5424', '#8e9a44', rip), lit = K.mix('#a6c870', '#ece4a8', rip);
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y);
  ctx.globalAlpha = 0.35 * a; ctx.drawImage(K.glowSprite('#2a1a0a'), -r * 1.3, r * 0.6, r * 2.6, r * 0.7); ctx.globalAlpha = a;
  const g = ctx.createRadialGradient(-r * 0.35, -r * 0.35, r * 0.1, 0, 0, r * 1.05); g.addColorStop(0, lit); g.addColorStop(0.6, base); g.addColorStop(1, K.shade(base, -0.3));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, K.TAU); ctx.fill();
  ctx.save(); ctx.clip(); ctx.strokeStyle = K.rgba(stripe, 0.75); ctx.lineWidth = r * 0.16;
  for (let k = -3; k <= 3; k++) { ctx.beginPath(); ctx.ellipse(0, 0, Math.abs(k) * r * 0.3 + r * 0.05, r * 1.05, 0, 0, K.TAU); ctx.stroke(); }
  ctx.fillStyle = K.rgba(lit, 0.35); for (let k = 0; k < 10; k++) { ctx.beginPath(); ctx.arc((K.rnd(k, 207) - 0.5) * r * 1.6, (K.rnd(k, 208) - 0.5) * r * 1.6, r * 0.08, 0, K.TAU); ctx.fill(); }
  ctx.restore();
  ctx.fillStyle = 'rgba(255,255,240,0.22)'; ctx.beginPath(); ctx.ellipse(-r * 0.35, -r * 0.4, r * 0.22, r * 0.13, -0.6, 0, K.TAU); ctx.fill();
  ctx.restore();
}
// the dry gourd split open: two halves, pale spongy pulp with seeds
function gourdOpen(ctx, x, y, r, u, rip) {
  const gap = r * 0.6 * u;
  for (const s of [-1, 1]) {
    ctx.save(); ctx.translate(x + s * gap, y + r * 0.08 * u); ctx.rotate(s * 0.22 * u);
    const a0 = s > 0 ? -Math.PI / 2 : Math.PI / 2, a1 = s > 0 ? Math.PI / 2 : Math.PI * 1.5;
    const g = ctx.createRadialGradient(s * r * 0.3, -r * 0.3, r * 0.1, 0, 0, r); g.addColorStop(0, '#d8c870'); g.addColorStop(1, K.mix('#9a8a3a', '#8a7a30', rip));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, a0, a1); ctx.closePath(); ctx.fill();
    // the cut face: pale dry spongy pulp full of seeds
    ctx.save(); ctx.beginPath(); ctx.ellipse(-s * r * 0.02, 0, r * 0.62 * u, r * 0.92, 0, 0, K.TAU); ctx.clip();
    ctx.fillStyle = '#efe8d0'; ctx.fillRect(-r, -r, 2 * r, 2 * r);
    ctx.fillStyle = K.rgba('#c8bc98', 0.6); for (let k = 0; k < 40; k++) { ctx.beginPath(); ctx.arc((K.rnd(k, 212) - 0.5) * r * 1.2, (K.rnd(k, 213) - 0.5) * r * 1.8, r * 0.03, 0, K.TAU); ctx.fill(); }
    ctx.fillStyle = '#9a8656'; for (let k = 0; k < 16; k++) { const q = (k / 16) * K.TAU, d = r * (0.25 + 0.3 * K.rnd(k, 214)); ctx.beginPath(); ctx.ellipse(Math.cos(q) * d * 0.55 * u, Math.sin(q) * d, r * 0.045, r * 0.075, q, 0, K.TAU); ctx.fill(); }
    ctx.restore();
    ctx.strokeStyle = K.rgba('#e8d090', 0.7); ctx.lineWidth = Math.max(1, r * 0.04); ctx.beginPath(); ctx.ellipse(-s * r * 0.02, 0, r * 0.62 * u, r * 0.92, 0, 0, K.TAU); ctx.stroke();
    ctx.restore();
  }
}
function colocynthPatch(ctx, cam, t, P, o = {}) {
  const g = coloGrow(t), rip = coloRip(t), w = windAt(t), z = cam.z;
  const [xa] = K.proj(cam, 2560, 0, 1);
  if (xa > W + 50) return;
  const leafCol = K.mix('#6e8a4e', '#8a9a62', 0.4);
  for (const pts of VINES) {
    const n = Math.max(2, Math.round(pts.length * (0.25 + 0.75 * g)));
    ctx.strokeStyle = '#5e7a3a'; ctx.lineWidth = Math.max(1, 3 * z); ctx.lineCap = 'round'; ctx.beginPath();
    for (let k = 0; k < n; k++) { const [px, py] = K.proj(cam, pts[k][0], pts[k][1], 1); if (k) ctx.lineTo(px, py); else ctx.moveTo(px, py); }
    ctx.stroke();
    for (let k = 1; k < n; k++) {
      const [px, py] = K.proj(cam, pts[k][0], pts[k][1], 1), grow = K.clamp((n - k) / 3);
      lobedLeaf(ctx, px + (k % 2 ? -8 : 10) * z, py - 8 * z, (k % 2 ? 15 : 21) * z * grow, -0.4 + 0.15 * Math.sin(t * 2.4 + k) * (1 + 2 * w), K.shade(leafCol, (K.rnd(k, 211) - 0.5) * 0.2));
      if (k % 5 === 3 && g > 0.4) { ctx.fillStyle = '#f2d040'; ctx.beginPath(); ctx.arc(px, py - 14 * z, 4 * z * grow, 0, K.TAU); ctx.fill(); }
    }
  }
  for (const G of GOURDS) {
    if (G.hero && o.open > 0) continue;
    if (!G.hero && G.k > 0.45 + 0.75 * g) continue;
    const [px, py] = K.proj(cam, G.X, G.Y, 1), r = G.r * z * (G.hero ? 1 : 0.35 + 0.65 * K.clamp(g * 1.2 - G.k * 0.3));
    gourd(ctx, px, py - r * 0.75, r, K.clamp(rip * 1.1 - G.k * 0.15));
  }
  if (o.open > 0) { const G = GOURDS[GOURDS.length - 1], [px, py] = K.proj(cam, G.X, G.Y, 1); gourdOpen(ctx, px, py - G.r * z * 0.75, G.r * z, o.open, rip); }
}

// ------------------------------------------------------------------ props
const STAND = { X: -167, Y: GY + 2 };
// the book stand (a folding wooden stand) with the open book: its pages show plain lines only, never any text
function bookStand(ctx, cam, t, P, turn = 0) {
  const [x, y, z] = K.proj(cam, STAND.X, STAND.Y, 1);
  if (x < -100 * z || x > W + 100 * z) return;
  ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), x - 50 * z, y - 6 * z, 100 * z, 14 * z); ctx.restore();
  ctx.lineCap = 'round';
  for (const [a, b, c] of [[-36, 30, '#6a4428'], [36, -30, '#7e5432']]) {
    ctx.strokeStyle = c; ctx.lineWidth = 9 * z; ctx.beginPath(); ctx.moveTo(x + a * z, y); ctx.lineTo(x + b * z, y - 92 * z); ctx.stroke();
  }
  ctx.fillStyle = '#b48a52'; ctx.beginPath(); ctx.arc(x, y - 46 * z, 4 * z, 0, K.TAU); ctx.fill();
  // the open book in the V of the stand, turned a little towards us
  const by = y - 92 * z;
  const page = (s) => {
    ctx.fillStyle = s < 0 ? '#3e5a44' : '#466650';
    ctx.beginPath(); ctx.moveTo(x, by + 8 * z); ctx.lineTo(x + s * 54 * z, by - 12 * z); ctx.lineTo(x + s * 56 * z, by - 46 * z); ctx.lineTo(x, by - 30 * z); ctx.closePath(); ctx.fill();
    ctx.fillStyle = s < 0 ? '#f6eed8' : '#efe4c8';
    ctx.beginPath(); ctx.moveTo(x, by + 4 * z); ctx.lineTo(x + s * 50 * z, by - 14 * z); ctx.lineTo(x + s * 52 * z, by - 44 * z); ctx.lineTo(x, by - 32 * z); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = K.rgba('#7a6448', 0.4); ctx.lineWidth = Math.max(0.7, 1.3 * z);
    for (let k = 0; k < 6; k++) {
      const u = (k + 1) / 7, l0 = 0.12, l1 = 0.86 - 0.1 * ((k * 3) % 4) / 3;
      ctx.beginPath(); ctx.moveTo(x + s * 50 * l0 * z, by + (4 - 36 * u) * z - 18 * l0 * z); ctx.lineTo(x + s * 50 * l1 * z, by + (4 - 36 * u) * z - 18 * l1 * z); ctx.stroke();
    }
  };
  page(-1); page(1);
  if (turn > 0 && turn < 1) {
    // a page lifting from right to left
    const q = Math.PI * turn, s = Math.cos(q);
    ctx.fillStyle = '#f8f0dc'; ctx.beginPath(); ctx.moveTo(x, by + 4 * z); ctx.lineTo(x + s * 50 * z, by - 14 * z - Math.sin(q) * 16 * z); ctx.lineTo(x + s * 52 * z, by - 44 * z - Math.sin(q) * 16 * z); ctx.lineTo(x, by - 32 * z); ctx.closePath(); ctx.fill();
  }
}
const PLATE = { X: -228, Y: GY + 14 };
function plate(ctx, cam, t, o = {}) {
  const [x, y, z] = K.proj(cam, PLATE.X, PLATE.Y, 1);
  if (x < -80 * z || x > W + 80 * z) return;
  ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), x - 40 * z, y - 5 * z, 80 * z, 12 * z); ctx.restore();
  ctx.fillStyle = '#9a5a32'; ctx.beginPath(); ctx.ellipse(x, y - 3 * z, 34 * z, 9 * z, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#c47e48'; ctx.beginPath(); ctx.ellipse(x, y - 6 * z, 30 * z, 7 * z, 0, 0, K.TAU); ctx.fill();
  citronHalf(ctx, x - 10 * z, y - 12 * z, 11 * z, 1, -0.2);
  if (!o.noSlice) citronSlice(ctx, x + 14 * z, y - 9 * z, 8 * z, 1, 0.1);
  citronSlice(ctx, x + 2 * z, y - 7 * z, 8 * z, 1, -0.15);
  if (o.whole) citronFruit(ctx, x + 18 * z, y - 18 * z, 13 * z, 1, 1.35);
  if (o.glint) glisten(ctx, x - 6 * z, y - 12 * z, t, o.glint, z * 1.1, 2.2);
}
function lamp(ctx, cam, t, a) {
  if (a <= 0.01) return;
  const [x, y, z] = K.proj(cam, -110, GY + 10, 1);
  ctx.fillStyle = '#8a4a2a'; ctx.beginPath(); ctx.ellipse(x, y - 6 * z, 16 * z, 7 * z, 0, 0, K.TAU); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x + 10 * z, y - 8 * z); ctx.lineTo(x + 24 * z, y - 11 * z); ctx.lineTo(x + 12 * z, y - 3 * z); ctx.fill();
  const fl = 0.85 + 0.15 * Math.sin(t * 13) * Math.sin(t * 7.3);
  ctx.fillStyle = K.rgba('#ffd27a', a); ctx.beginPath(); ctx.ellipse(x + 23 * z, y - 18 * z * fl, 3.6 * z, 8 * z * fl, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.rgba('#fff4d0', a); ctx.beginPath(); ctx.ellipse(x + 23 * z, y - 15 * z, 1.8 * z, 4 * z, 0, 0, K.TAU); ctx.fill();
  K.glow(ctx, x + 23 * z, y - 18 * z, 260 * z * fl, '#ffb050', 0.42 * a);
  K.glow(ctx, x + 23 * z, y - 18 * z, 60 * z, '#ffe0a0', 0.6 * a);
}
function basket(ctx, x, y, r, fill, rip) {
  ctx.save(); ctx.translate(x, y);
  ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), -r * 1.2, -r * 0.12, r * 2.4, r * 0.26); ctx.globalAlpha = 1;
  if (fill > 0.02) for (let i = 0; i < Math.round(4 + 22 * fill); i++) { const xx = (K.rnd(i, 221) - 0.5) * 1.6 * r, yy = -r * 0.9 - K.rnd(i, 222) * r * 0.35 * fill; dateFruit(ctx, xx, yy, r * 0.13, rip, K.rnd(i, 223) * 2); }
  const g = ctx.createLinearGradient(-r, 0, r, 0); g.addColorStop(0, '#c9a35e'); g.addColorStop(0.5, '#b08a48'); g.addColorStop(1, '#86662e');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-r, -r * 0.9); ctx.lineTo(r, -r * 0.9); ctx.lineTo(r * 0.72, 0); ctx.lineTo(-r * 0.72, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#6a4e22', 0.6); ctx.lineWidth = Math.max(1, r * 0.04);
  for (let k = 1; k < 5; k++) { const yy = -r * 0.9 * (k / 5), w = K.lerp(0.72, 1, k / 5) * r; ctx.beginPath(); ctx.moveTo(-w, yy); ctx.lineTo(w, yy); ctx.stroke(); }
  for (let k = -3; k <= 3; k++) { ctx.beginPath(); ctx.moveTo(k * r * 0.24, -r * 0.9); ctx.lineTo(k * r * 0.17, 0); ctx.stroke(); }
  ctx.fillStyle = '#9a7838'; ctx.beginPath(); ctx.ellipse(0, -r * 0.9, r, r * 0.09, 0, 0, K.TAU); ctx.fill();
  ctx.restore();
}

// ------------------------------------------------------------------ smell and taste
// scent: thin wisps that rise and curl from the source points, sparkling at their heads; `to` pulls them towards a point
function wisps(ctx, t, pts, o) {
  if (!pts.length || o.a <= 0.01) return;
  const z = o.z || 1, wd = o.w || 1;
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  K.emit(t, { rate: o.rate, life: o.life || 3.2, t0: o.t0 ?? 0, t1: o.t1 ?? 1e9, seed: o.seed || 5 }, (k, age, u, r) => {
    const p = pts[Math.floor(r(0) * pts.length) % pts.length];
    const ph = r(3) * K.TAU, fw = 1.4 + r(4) * 1.3, amp = (12 + r(5) * 22) * z, rise = (o.rise || 70) * (0.7 + 0.6 * r(6)) * z, drift = ((r(7) - 0.5) * 30 + (o.drift || 0)) * z;
    const pos = (s) => {
      let xx = p[0] + Math.sin(s * fw + ph) * amp * Math.min(1, s * 1.5) + drift * s, yy = p[1] - rise * s;
      if (o.to) { const k2 = K.smooth(K.clamp(s / (o.life || 3.2) * 1.4)); xx = K.lerp(xx, o.to[0] + Math.sin(s * 3 + ph) * 14 * z, k2 * 0.85); yy = K.lerp(yy, o.to[1] + Math.cos(s * 2.6 + ph) * 10 * z, k2 * 0.85); }
      return [xx, yy];
    };
    const al = o.a * Math.sin(Math.PI * u) * (0.6 + 0.4 * r(8));
    const P = [];
    for (let j = 0; j <= 10; j++) P.push(pos(Math.max(0, age - 1.0 + j * 0.1)));
    for (const [lw, aa, col] of [[8, 0.16, o.col], [3.2, 0.55, o.col], [1.3, 0.9, '#fffbe8']]) {
      for (let j = 1; j <= 10; j++) {
        ctx.strokeStyle = K.rgba(col, al * aa * (j / 10)); ctx.lineWidth = lw * z * wd * (0.4 + 0.6 * j / 10);
        ctx.beginPath(); ctx.moveTo(P[j - 1][0], P[j - 1][1]); ctx.lineTo(P[j][0], P[j][1]); ctx.stroke();
      }
    }
    const hd = P[10];
    if (!o.noGlow) K.glow(ctx, hd[0], hd[1], 22 * z * wd, o.col, al * 0.9);
    ctx.fillStyle = K.rgba('#fffbe8', al); ctx.beginPath(); ctx.arc(hd[0], hd[1], 2.4 * z * wd, 0, K.TAU); ctx.fill();
  });
  ctx.restore();
}
// sweet / good taste: the fruit itself glistens with juice: a small soft sheen and a few twinkling glints ON the fruit
// (never around a person: drawn only at the plate or at a fruit held at chest height)
function glisten(ctx, x, y, t, t0, z = 1, dur = 1.8) {
  const u = (t - t0) / dur;
  if (u <= 0 || u >= 1) return;
  const al = Math.sin(Math.PI * u);
  K.glow(ctx, x, y, 22 * z, '#fff2c0', 0.3 * al);
  ctx.save();
  for (let i = 0; i < 5; i++) {
    const px = x + (K.rnd(i, 231) - 0.5) * 26 * z, py = y + (K.rnd(i, 232) - 0.5) * 16 * z, tw = Math.max(0, Math.sin(t * 7 + i * 2.1)), s2 = (2 + 3 * tw) * z;
    ctx.fillStyle = K.rgba('#fffbe8', al * (0.4 + 0.6 * tw)); ctx.beginPath();
    ctx.moveTo(px, py - s2); ctx.quadraticCurveTo(px, py, px + s2, py); ctx.quadraticCurveTo(px, py, px, py + s2); ctx.quadraticCurveTo(px, py, px - s2, py); ctx.quadraticCurveTo(px, py, px, py - s2); ctx.fill();
  }
  ctx.restore();
}
// bitter taste: the light turns cold and a grey-green shade seeps out around a point
function bitter(ctx, x, y, t, t0, z = 1) {
  const u = K.clamp((t - t0) / 1.4);
  if (u <= 0) return;
  ctx.save();
  ctx.globalCompositeOperation = 'saturation'; ctx.globalAlpha = 0.55 * u; ctx.fillStyle = '#808080'; ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = 0.32 * u; ctx.fillStyle = '#7c9088'; ctx.fillRect(0, 0, W, H);
  ctx.restore();
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * K.TAU + t * 0.2, d = (20 + 120 * K.ease.outCubic(u) * (0.5 + 0.5 * K.rnd(i, 241))) * z;
    K.puff(ctx, x + Math.cos(a) * d, y + Math.sin(a) * d * 0.6 - 30 * u * z, (50 + 60 * u) * z, '#5e6e52', 0.22 * u * (1 - 0.4 * u), i, t * 0.1 + i);
  }
}

// ------------------------------------------------------------------ the set
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H); [SM, SMX] = K.mk(360, 640); [SM2, SM2X] = K.mk(360, 640);
  A.clouds = paintClouds();
  paintFar(); paintOasis();
  A.wall = paintWall(); A.dunes = paintDunes(); A.ground = paintGround(); A.fore = paintFore();
  growCitron(); growBasil(); growColocynth();
}
function sky(ctx, cam, t, P) {
  const hz = cam.hy - 40 * cam.z, g = ctx.createLinearGradient(0, hz - 1500, 0, hz + 30);
  g.addColorStop(0, P.top); g.addColorStop(0.45, P.mid); g.addColorStop(0.82, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  if (P.star > 0.02) K.stars(ctx, t, { n: 180, y0: 0, y1: Math.max(10, hz - 500), a: P.star, seed: 29 });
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
function runnel(ctx, cam, t, P) {
  const Y0 = GY + 70, Y1 = GY + 84, z = cam.z;
  const [, y0] = K.proj(cam, 0, Y0, 1), [, y1] = K.proj(cam, 0, Y1, 1), [xa] = K.proj(cam, -1800, 0, 1), [xb] = K.proj(cam, 1500, 0, 1);
  const L = Math.max(-10, xa), R = Math.min(W + 10, xb);
  if (y0 > H || R < L) return;
  ctx.fillStyle = '#8a7a60'; ctx.fillRect(L, y0 - 6 * z, R - L, 6 * z);
  const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.mix(P.hor, '#6a8aa0', 0.4)); g.addColorStop(1, K.mix(P.mid, '#3e5e74', 0.5));
  ctx.fillStyle = g; ctx.fillRect(L, y0, R - L, y1 - y0);
  ctx.save(); ctx.beginPath(); ctx.rect(L, y0, R - L, y1 - y0); ctx.clip(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 50; i++) {
    const X = ((K.rnd(i, 251) * 3300 + t * 46) % 3300) - 1800, yy = K.lerp(y0 + 2 * z, y1 - 2 * z, K.rnd(i, 252));
    const x = K.proj(cam, X, 0, 1)[0]; if (x < -40 || x > W + 40) continue;
    ctx.fillStyle = K.rgba('#fff4dc', Math.max(0, 0.25 + 0.2 * Math.sin(t * 2.3 + i * 1.7))); ctx.fillRect(x, yy, (10 + 24 * K.rnd(i, 253)) * z, Math.max(1, 1.5 * z));
  }
  ctx.restore();
  ctx.fillStyle = '#7a6a50'; ctx.fillRect(L, y1, R - L, 6 * z);
}
function sprite(ctx, cam, S) { const [sx, sy, z] = K.proj(cam, S.X0, S.Y0, 1); if (sx < W && sx + S.w * z > 0 && sy < H) ctx.drawImage(S.c, sx, sy, S.w * z, S.h * z); }
function dust(ctx, t, a) {
  if (a <= 0.01) return;
  ctx.save();
  for (let i = 0; i < 46; i++) {
    const sp = 0.5 + 0.6 * K.rnd(i, 261), u = (t * sp * 0.45 + K.rnd(i, 262)) % 1;
    const x = W + 200 - u * (W + 500), y = 900 + 900 * K.rnd(i, 263) + 40 * Math.sin(t * 1.7 + i);
    ctx.globalAlpha = a * 0.5 * Math.sin(Math.PI * u);
    ctx.drawImage(K.glowSprite('#f4dcb0'), x - 120, y - 10, 240 + 160 * K.rnd(i, 264), 20);
  }
  ctx.restore();
}
function heatShimmer(ctx, cam, t, P) {
  if (P.heat < 0.02) return;
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 6; i++) {
    const y = cam.hy + (150 + i * 22) * cam.z * 0.5 + 6 * Math.sin(t * 3 + i);
    ctx.globalAlpha = P.heat * 0.12; ctx.drawImage(K.glowSprite('#fff6e0'), -200 + 40 * Math.sin(t * 0.7 + i), y - 30, W + 400, 60);
  }
  ctx.restore();
}
// o: {rays, birds, taken, picked, open, citWisp, basWisp, lamp}
function gardenSet(ctx, cam, t, P, items, o = {}) {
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
  // beyond the end of the wall: the open sand plain running to the far palms (rolling dune lines, hazy with distance)
  const xs = K.proj(cam, 2400, 0, 1)[0];
  if (xs < W) {
    const yOB = cam.hy + (A.oasis.y0 + OH - 8) * (1 + (cam.z - 1) * OP), yG = K.proj(cam, 0, FB - 6, 1)[1];
    if (yG > yOB) {
      const g = ctx.createLinearGradient(0, yOB, 0, yG); g.addColorStop(0, K.mix('#e8d2a8', P.hazeC, 0.4)); g.addColorStop(1, '#d8b47c');
      ctx.fillStyle = g; ctx.fillRect(Math.max(0, xs), yOB, W - Math.max(0, xs), yG - yOB + 2);
      ctx.save(); ctx.beginPath(); ctx.rect(Math.max(0, xs), yOB, W - Math.max(0, xs), yG - yOB + 2); ctx.clip();
      for (let k = 0; k < 7; k++) {
        const u = (k + 1) / 8, yy = K.lerp(yOB, yG, u * u), amp = 6 + 26 * u * cam.z * 0.4, ph = k * 1.7 - cam.x * 0.0015 * (0.3 + u);
        ctx.strokeStyle = K.rgba('#b88c58', 0.18 + 0.2 * u); ctx.lineWidth = 2 + 2 * u; ctx.beginPath();
        for (let x = Math.max(0, xs) - 20; x <= W + 20; x += 20) ctx.lineTo(x, yy + Math.sin(x / (160 + 200 * u) + ph) * amp);
        ctx.stroke();
      }
      ctx.restore();
      K.haze(ctx, yOB + 10, 60, P.hazeC, 0.5 * P.hazeA);
    }
  }
  sprite(ctx, cam, A.dunes);
  sprite(ctx, cam, A.wall);
  sprite(ctx, cam, A.ground);
  const gb = K.proj(cam, 0, GR.Y0 + GR.h - 2, 1)[1];
  if (gb < H) { ctx.fillStyle = '#6c5436'; ctx.fillRect(0, gb, W, H - gb); }
  const yb = K.proj(cam, 0, FB - 4, 1)[1], ao = ctx.createLinearGradient(0, yb - 4, 0, yb + 40 * cam.z); ao.addColorStop(0, K.rgba('#2a1608', 0.4)); ao.addColorStop(1, K.rgba('#2a1608', 0));
  ctx.fillStyle = ao; ctx.fillRect(0, yb - 4, W, 44 * cam.z + 4);
  heatShimmer(ctx, cam, t, P);
  const list = [...items];
  let citPts = [], basPts = [];
  list.push({ Y: CIT.Y, f: () => { citPts = citronTree(ctx, cam, t, P, o); } });
  list.push({ Y: PALM.Y, f: () => palmTree(ctx, cam, t, P, o) });
  for (const b of BAS) list.push({ Y: b.Y, f: () => basilPlant(ctx, cam, t, P, b, basGrow(t), { collect: basPts }) });
  list.push({ Y: GY + 60, f: () => colocynthPatch(ctx, cam, t, P, o) });
  list.push({ Y: GY + 70, f: () => runnel(ctx, cam, t, P) });
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  sprite(ctx, cam, A.fore);
  // the scents (drawn over the set: they float in the air)
  const z = cam.z;
  if (o.citWisp > 0.01 && citPts.length) wisps(ctx, t, citPts, { rate: 9, life: 3.4, a: 0.7 * o.citWisp, col: '#ffe8a0', z, rise: 60, seed: 11, drift: 6 });
  if (o.basWisp > 0.01 && basPts.length) wisps(ctx, t, basPts, { rate: 14, life: 3.0, a: 0.65 * o.basWisp, col: '#e8f8c8', z, rise: 85, seed: 13, drift: 10 });
  if (o.lamp > 0) lamp(ctx, cam, t, o.lamp);
  finish(ctx, cam, t, P, o);
}
function finish(ctx, cam, t, P, o = {}) {
  grade(ctx, P);
  const hz = cam.hy - 40 * cam.z;
  if (P.glowA > 0) K.glow(ctx, P.sunX * W, hz - P.sunH - 300, 1300, P.glowC, P.glowA, 'lighter', 0.55);
  if (o.rays > 0.01 && P.sunA > 0.05) K.rays(ctx, P.sunX * W - cam.x * 0.02, hz - P.sunH - 300, 1900, '#ffe0a8', 0.14 * o.rays * P.sunA, t, { n: 9, spread: 0.9, dir: Math.PI * (P.sunX > 0.5 ? 0.72 : 0.28), width: 0.06, seed: 7 });
  if (P.dust > 0.02) K.motes(ctx, t, { n: 26, y0: 500, y1: 1700, col: '#ffe8bf', a: P.dust, r: [1.2, 3], rise: 8, seed: 97 });
  dust(ctx, t, P.heat * (0.6 + 0.8 * windAt(t)));
  if (o.birds) birds(ctx, t, ...o.birds);
}

// ------------------------------------------------------------------ the people
// A, the reader: sits on his mat under the citron tree, his book on the stand before him
const AS = { X: -290, Y: GY + 4 };
const TURNS = [16.2, 18.9, 59.5, 66.0];
function reader(t, o = {}) {
  const a = { X: AS.X, Y: AS.Y, facing: 1, look: LK.A, sc: 1 };
  let hf = [0.25, -0.33], hn = [0.28, -0.35], head = 0.12 + 0.025 * Math.sin(t * 1.3), lean = 0.1 + 0.015 * Math.sin(t * 1.3);
  let turn = 0;
  for (const c of TURNS) { const u = K.prog(t, c, c + 0.9); if (u > 0 && u < 1) { turn = u; hn = mixP(hn, [0.37 - 0.12 * u, -0.38 - 0.05 * Math.sin(Math.PI * u)], Math.sin(Math.PI * u)); } }
  a.turn = turn;
  a.pose = K.sitPose({ lean, hands: [hf, hn], headTilt: head + breathe(t) });
  return a;
}
// shot 3: he takes the low citron, holds it to his face, sets it on the plate, tastes a slice, his hand on his chest
const T3 = { reach: 20.55, grab: 21.05, face: 21.25, smell: 21.55, down: 22.35, slice: 22.75, mouth: 23.05, chest: 23.45 };
function readerTaste(t) {
  const a = { X: AS.X, Y: AS.Y, facing: 1, look: LK.A, sc: 1 };
  const low = [0.215, -0.74], face = [0.13, -0.47], onPlate = [0.17, -0.07], mouth = [0.07, -0.5];
  let hn = [0.28, -0.35], hf = [0.25, -0.33], lean = 0.1, head = 0.12;
  const up = io(t, T3.reach, T3.grab), toFace = io(t, T3.face, T3.smell), down = io(t, T3.down, T3.slice - 0.1), take = io(t, T3.slice - 0.1, T3.slice + 0.1);
  const eat = io(t, T3.slice + 0.1, T3.mouth + 0.1), chest = io(t, T3.chest, T3.chest + 0.35);
  hn = mixP(hn, low, up); hn = mixP(hn, face, toFace); hn = mixP(hn, onPlate, down); hn = mixP(hn, mouth, eat); hn = mixP(hn, CHS, chest);
  hf = mixP(hf, [0.16, -0.3], up * (1 - chest));
  head += -0.2 * up * (1 - toFace) + 0.02 * toFace - 0.08 * pulse(t, T3.smell + 0.1, T3.smell + 0.4, T3.smell + 0.6, T3.down) + 0.06 * down * (1 - eat) + 0.1 * pulse(t, T3.chest + 0.3, T3.chest + 0.5, T3.chest + 0.6, T3.chest + 0.85);
  head *= 1; lean += 0.28 * down * (1 - eat) - 0.04 * up * (1 - toFace);
  a.pose = K.sitPose({ lean, hands: [hf, hn], headTilt: head + breathe(t) });
  a.draw = (ctx, cam, m) => {
    const h = handScr(m, 1), z = cam.z;
    if (t > T3.grab && t < T3.down + 0.35) citronFruit(ctx, h[0] + 8 * z, h[1] + 2 * z, 19 * z, 1, 0.5 + 0.3 * toFace);
    if (t > T3.slice && t < T3.mouth + 0.1) citronSlice(ctx, h[0] + 6 * z, h[1] - 6 * z, 9 * z, 1, -0.4);
    if (t > T3.face && t < T3.down) wisps(ctx, t, [[h[0] + 14 * z, h[1] - 6 * z]], { rate: 12, life: 1.5, a: 0.8, col: '#ffe8a0', z, rise: 22, drift: 48, seed: 17, t0: T3.face, w: 0.8, noGlow: true });
  };
  a.taken = t > T3.grab; a.whole = t > T3.down + 0.3; a.noSlice = t > T3.slice; a.glint = T3.mouth + 0.05;
  return a;
}
// B, the date picker
const BS = { X: 870, Y: GY };
const PICK = [28.1, 29.6];
function picker(t) {
  const a = { X: BS.X, Y: BS.Y, facing: 1, look: LK.B, sc: 1 };
  const hold = [0.04, -0.47];
  if (t < 27.55) {
    a.X = K.lerp(560, BS.X, K.clamp((t - 25.2) / 2.35)); walk(a, (a.X - 560), 0.05); a.pose.hands[1] = hold;
    a.basket = 'hand'; return a;
  }
  let hn = hold, hf = REST[0], lean = 0, head = breathe(t);
  const set = pulse(t, 27.55, 27.8, 27.85, 28.05);
  hn = mixP(hn, [0.27, -0.16], set); lean += 0.34 * set; head += 0.14 * set;
  hn = mixP(hn, REST[1], io(t, 27.85, 28.05));
  for (const c of PICK) {
    const up = pulse(t, c, c + 0.4, c + 0.65, c + 0.95), dn = pulse(t, c + 0.65, c + 0.95, c + 1.05, c + 1.35);
    const tug = 0.012 * Math.sin((t - c) * 34) * pulse(t, c + 0.38, c + 0.44, c + 0.58, c + 0.65);
    hn = mixP(hn, [0.3 + tug, -0.96], up); hf = mixP(hf, [0.24, -0.9], up * 0.8); hn = mixP(hn, [0.27, -0.17], dn);
    lean += 0.34 * dn - 0.03 * up; head += -0.22 * up + 0.14 * dn;
  }
  a.pose = K.standPose({ lean, hands: [hf, hn], headTilt: head });
  a.draw = (ctx, cam, m) => { for (const c of PICK) if (t > c + 0.6 && t < c + 1.2) { const h = handScr(m, 1); for (let k = 0; k < 4; k++) dateFruit(ctx, h[0] + (k - 1.5) * 7 * cam.z, h[1] + (k % 2) * 6 * cam.z, 8 * cam.z, dateRip(t), 0.3 * k); } };
  a.basket = 'ground';
  return a;
}
const T5 = { up: 31.0, face: 31.45, eat: 32.35, mouth: 32.75, chest: 33.15 };
function pickerTaste(t) {
  const a = { X: BS.X, Y: BS.Y, facing: 1, look: LK.B, sc: 1 };
  let hn = [0.2, -0.62], hf = REST[0], head = breathe(t), lean = 0;
  const face = io(t, T5.up, T5.face), eat = io(t, T5.eat, T5.mouth), chest = io(t, T5.chest, T5.chest + 0.4);
  hf = mixP(hf, [0.2, -0.5], io(t, T5.mouth - 0.2, T5.mouth + 0.25));
  hn = mixP(hn, [0.11, -0.86], face); hn = mixP(hn, [0.07, -0.85], eat); hn = mixP(hn, CHEST, chest);
  // the date held to his face: he leans in to smell it, a small turn of the head: nothing
  head += 0.08 * face * (1 - eat) + 0.05 * Math.sin((t - T5.face) * 5) * pulse(t, T5.face + 0.2, T5.face + 0.4, T5.eat - 0.3, T5.eat) + 0.1 * pulse(t, T5.chest + 0.35, T5.chest + 0.55, T5.chest + 0.65, T5.chest + 0.9);
  a.pose = K.standPose({ lean: lean + 0.02 * face, hands: [hf, hn], headTilt: head });
  a.draw = (ctx, cam, m) => {
    const h = handScr(m, 1), z = cam.z;
    if (t < T5.mouth) dateFruit(ctx, h[0] + 3 * z, h[1] - 8 * z, 11 * z, 1.75, 0.5);
    if (t > T5.mouth - 0.2) { const g = handScr(m, 0); dateFruit(ctx, g[0] + 4 * z, g[1] - 6 * z, 11 * z, 1.75, 0.4); glisten(ctx, g[0] + 4 * z, g[1] - 6 * z, t, T5.mouth + 0.1, z, 2.0); }
  };
  a.basket = 'ground';
  return a;
}

// ------------------------------------------------------------------ shots
const TOPC = [W / 2, 430];
const ACT = (cam, P, a) => actorItem(cam, P, a);
const propItems = (cam, t, P, o = {}) => [
  { Y: STAND.Y, f: () => bookStand(cam.ctx, cam, t, P, o.turn || 0) },
  { Y: PLATE.Y, f: () => plate(cam.ctx, cam, t, o) },
  { Y: AS.Y - 30, f: () => mat(cam.ctx, cam) },
];
function mat(ctx, cam) {
  const [x0, y0] = K.proj(cam, AS.X - 120, AS.Y - 26, 1), [x1, y1] = K.proj(cam, AS.X + 140, AS.Y + 26, 1);
  if (x1 < -50 || x0 > W + 50) return;
  ctx.fillStyle = '#9a3a2c'; ctx.beginPath(); ctx.moveTo(x0 + 20 * cam.z, y0); ctx.lineTo(x1 + 20 * cam.z, y0); ctx.lineTo(x1, y1); ctx.lineTo(x0, y1); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.rgba('#e8c070', 0.7); ctx.fillRect(x0 + 6 * cam.z, K.lerp(y0, y1, 0.2), x1 - x0, 3 * cam.z); ctx.fillRect(x0 + 2 * cam.z, K.lerp(y0, y1, 0.8), x1 - x0, 3 * cam.z);
}
const basketItem = (cam, t, X, Y, fill) => ({ Y, f: () => { const [x, y, z] = K.proj(cam, X, Y, 1); if (x > -100 && x < W + 100) basket(cam.ctx, x, y, 36 * z, fill, dateRip(t)); } });
const picked = (t) => PICK.filter((c) => t > c + 0.62).length * 4;
// cover: he holds the ripe citron to his face; its scent drifts to him (a slowed moment of shot 3)
function S0(ctx, t) {
  const ts = 21.75 + 0.06 * t, cam = camA(ctx, -170 + 4 * t, 1.9 + 0.01 * t, 1560), P = todAt(ts);
  const r = readerTaste(ts);
  gardenSet(ctx, cam, ts, P, [ACT(cam, P, r), ...propItems(cam, ts, P, r)], { taken: r.taken, citWisp: 1, rays: 0.5 });
}
// dawn over the garden: the camera comes down out of the sky (no figure)
function S1(ctx, t) {
  const u = K.ease.inOutCubic(K.prog(t, 1.0, 8.4)), cam = camA(ctx, K.lerp(1900, 1250, u), K.lerp(0.5, 0.74, u), K.lerp(2100, 1640, u)), P = todAt(t);
  gardenSet(ctx, cam, t, P, [], { birds: [2.2, 9, 7, 860, 1, 1] });
}
// a slow travel past the young plants: basil, the palm, the citron tree (no figure)
function S1b(ctx, t) {
  const u = K.ease.inOutSine(K.prog(t, 7.8, 14.2)), cam = camA(ctx, K.lerp(1900, 120, u), K.lerp(1.0, 1.12, u), 1640), P = todAt(t);
  gardenSet(ctx, cam, t, P, [], { rays: 0.6 * io(t, 11, 14), birds: [9.5, 7, 5, 700, -1, 0.9] });
}
// «مثل المؤمن الذي يقرأ القرآن كمثل الأترجة»: he reads under the citron tree; the citrons ripen; their scent begins
function S2(ctx, t) {
  const cam = camA(ctx, kf(t, [[14.0, -150], [20.6, -120]]), kf(t, [[14.0, 1.4], [20.6, 1.62]]), 1450), P = todAt(t);
  const r = reader(t);
  gardenSet(ctx, cam, t, P, [ACT(cam, P, r), ...propItems(cam, t, P, { turn: r.turn })], { citWisp: io(t, 16.4, 18.2), rays: 0.7 });
}
// «ريحها طيب وطعمها طيب»: the citron to his face, then a slice: the cut citron glistens on the plate; hand on chest
function S3(ctx, t) {
  const cam = camA(ctx, kf(t, [[20.4, -232], [24.6, -244]]), kf(t, [[20.4, 2.2], [24.6, 2.42]]), 1470), P = todAt(t);
  const r = readerTaste(t);
  gardenSet(ctx, cam, t, P, [ACT(cam, P, r), ...propItems(cam, t, P, r)], { taken: r.taken, citWisp: 0.6, rays: 0.4 });
}
// «ومثل المؤمن الذي لا يقرأ القرآن كمثل التمرة»: the palm's clusters ripen; tilt down to the picker at work
function S4(ctx, t) {
  const cam = camA(ctx, kf(t, [[24.4, 1010], [26.0, 1000], [27.8, 940]]), kf(t, [[24.4, 2.3], [26.0, 2.15], [27.8, 1.42]]), kf(t, [[24.4, 2120], [26.0, 2080], [27.8, 1560]])), P = todAt(t);
  const p = picker(t), items = [ACT(cam, P, p)];
  if (p.basket === 'ground') items.push(basketItem(cam, t, 962, GY + 12, 0.25 + 0.3 * PICK.filter((c) => t > c + 1.1).length));
  else p.draw = (ctx2, cm2, m) => { const h = handScr(m, 1); basket(ctx2, h[0] + 2 * cm2.z, h[1] + 34 * cm2.z, 36 * cm2.z, 0.1, dateRip(t)); };
  gardenSet(ctx, cam, t, P, items, { picked: picked(t), rays: 0.5 });
}
// «لا ريح لها وطعمها حلو»: close: the date to his face (no scent rises), then he eats it: the next date glistens in his hand
function S5(ctx, t) {
  const cam = camA(ctx, kf(t, [[30.6, 906], [35.0, 918]]), kf(t, [[30.6, 2.3], [35.0, 2.5]]), 1720), P = todAt(t);
  gardenSet(ctx, cam, t, P, [ACT(cam, P, pickerTaste(t)), basketItem(cam, t, 962, GY + 12, 0.85)], { picked: 8, rays: 0.3 });
}
// «ومثل المنافق الذي يقرأ القرآن مثل الريحانة»: the basil bed grows and its scent drifts (no figure)
function S6(ctx, t) {
  const cam = camA(ctx, kf(t, [[34.6, 1700], [41.4, 1900]]), kf(t, [[34.6, 2.4], [41.4, 2.6]]), 1830), P = todAt(t);
  gardenSet(ctx, cam, t, P, [], { basWisp: io(t, 37.6, 39.0), rays: 0.5 });
}
// a soft (out of focus) background: the set drawn at a third of the size, blurred, scaled up
function softBg(ctx, fn, blur = 2.5) {
  SMX.setTransform(1, 0, 0, 1, 0, 0); SMX.globalAlpha = 1; SMX.globalCompositeOperation = 'source-over'; SMX.filter = 'none';
  SMX.clearRect(0, 0, 360, 640);
  SMX.setTransform(1 / 3, 0, 0, 1 / 3, 0, 0);
  fn(SMX);
  SMX.setTransform(1, 0, 0, 1, 0, 0);
  SM2X.setTransform(1, 0, 0, 1, 0, 0); SM2X.globalAlpha = 1; SM2X.globalCompositeOperation = 'source-over';
  SM2X.clearRect(0, 0, 360, 640); SM2X.filter = `blur(${blur}px)`; SM2X.drawImage(SM, -8, -8, 376, 656); SM2X.filter = 'none';
  ctx.save(); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(SM2, 0, 0, W, H); ctx.restore();
}
// the hero basil sprig (screen space): stem, pairs of soft cupped leaves, a white flower spike; returns scent points
function heroBasil(ctx, t, P, cx, by, sc) {
  const w = windAt(t), sway = (Math.sin(t * 1.2) * 0.6 + Math.sin(t * 2.7 + 1) * 0.4) * 0.05, Ls = 780 * sc;
  const pt = (u) => [cx + Math.sin(0.06 + sway * u * 2) * Ls * u * 0.4, by - Ls * u];
  const col = K.mix(P.leafD, '#6cae3e', 0.78), colD = K.mix(P.leafD, '#2c6a22', 0.7), out = [];
  ctx.save(); ctx.lineCap = 'round';
  for (let k = 0; k < 12; k++) { const u0 = k / 12, u1 = (k + 1) / 12, [x0, y0] = pt(u0), [x1, y1] = pt(u1); ctx.strokeStyle = K.shade(colD, -0.15); ctx.lineWidth = (14 - 9 * u0) * sc; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); }
  const pairs = [[0.16, 250], [0.33, 225], [0.49, 196], [0.63, 160], [0.75, 120]];
  pairs.forEach(([u, l], i) => {
    const [px, py] = pt(u);
    for (const sd of [-1, 1]) {
      const ang = -Math.PI / 2 + sd * (1.2 - 0.35 * u) + sway * 2 + 0.05 * Math.sin(t * 1.9 + i + sd);
      basilLeaf(ctx, px, py, l * sc, ang, K.shade(col, (i % 2) * 0.05), colD);
      out.push([px + Math.cos(ang) * l * sc * 0.6, py + Math.sin(ang) * l * sc * 0.6]);
      if (i > 0 && i < 4) basilLeaf(ctx, px, py - 8 * sc, l * 0.42 * sc, ang - sd * 0.5, K.shade(col, 0.08), colD);
    }
  });
  for (let k = 0; k < 7; k++) {
    const u = 0.8 + k * 0.03, [px, py] = pt(u), r = (9 - k * 0.6) * sc;
    for (const sd of [-1, 1]) { ctx.fillStyle = k % 2 ? '#f6f2f8' : '#e4d6ee'; ctx.beginPath(); ctx.ellipse(px + sd * r * 1.2, py, r, r * 0.7, sd * 0.4, 0, K.TAU); ctx.fill(); }
    ctx.fillStyle = K.shade(colD, 0.1); ctx.beginPath(); ctx.ellipse(px, py + r * 0.6, r * 0.9, r * 0.35, 0, 0, K.TAU); ctx.fill();
    out.push([px, py]);
  }
  ctx.restore();
  return out;
}
function soilBed(ctx, y0, P, sand = false) {
  const g = ctx.createLinearGradient(0, y0 - 40, 0, H);
  if (sand) { g.addColorStop(0, K.mix('#e8cc98', P.hor, 0.2)); g.addColorStop(1, '#c8a06a'); } else { g.addColorStop(0, '#7a6040'); g.addColorStop(1, '#4e3a24'); }
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(0, y0 + 30);
  for (let x = 0; x <= W; x += 40) ctx.lineTo(x, y0 + 30 * Math.sin(x / 300 + 1) * (sand ? 0.6 : 1) - (sand ? 0 : 40 * Math.exp(-(((x - 560) / 260) ** 2))));
  ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 90; i++) {
    const x = K.rnd(i, 271) * W, y = y0 + 20 + Math.pow(K.rnd(i, 272), 0.8) * (H - y0), r = (3 + K.rnd(i, 273) * 9) * (0.5 + (y - y0) / 500);
    if (sand) { ctx.strokeStyle = K.rgba('#a8804e', 0.35); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x - r * 6, y); ctx.quadraticCurveTo(x, y - r * 0.8, x + r * 6, y + 2); ctx.stroke(); }
    else { ctx.fillStyle = K.rgba('#2e2012', 0.3); ctx.beginPath(); ctx.ellipse(x + r * 0.3, y + r * 0.3, r * 1.3, r * 0.6, 0, 0, K.TAU); ctx.fill(); ctx.fillStyle = K.shade('#8a6e4a', (K.rnd(i, 274) - 0.5) * 0.3); ctx.beginPath(); ctx.ellipse(x, y, r * 1.2, r * 0.65, 0, 0, K.TAU); ctx.fill(); }
  }
  if (sand) for (let i = 0; i < 14; i++) { const x = K.rnd(i, 275) * W, y = y0 + 80 + K.rnd(i, 276) * 400; ctx.strokeStyle = K.rgba('#8a6440', 0.4); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); for (let k = 1; k < 5; k++) ctx.lineTo(x + k * 22 + (K.rnd(i * 5 + k, 277) - 0.5) * 20, y + (K.rnd(i * 5 + k, 278) - 0.5) * 18); ctx.stroke(); }
}
// «ريحها طيب وطعمها مر»: one basil sprig, close: its scent swirls up; then the light turns cold (bitter) (no figure)
function S7(ctx, t) {
  const P = todAt(t), push = io(t, 41.0, 45.2);
  softBg(ctx, (c) => { const cam = camA(c, 1860 + 40 * push, 2.1, 1560); gardenSet(c, cam, t, P, [], { basWisp: 0.5 }); });
  soilBed(ctx, 1500, P);
  const sc = 1.0 + 0.06 * push, pts = heroBasil(ctx, t, P, 520, 1560, sc);
  wisps(ctx, t, pts, { rate: 16, life: 2.8, a: 0.85 * (1 - 0.75 * io(t, 42.8, 43.8)), col: '#eef8d0', z: 2.2, rise: 70, seed: 19, drift: 8, w: 0.8 });
  bitter(ctx, 540, 1120, t, 42.9, 1.6);
}
// «ليس لها ريح وطعمها مر»: one gourd on the hot sand, close: the wind brings only dust; the dry gourd cracks open
function S9(ctx, t) {
  const P = todAt(t), push = io(t, 51.6, 56.4);
  softBg(ctx, (c) => { const cam = camA(c, 2950 + 30 * push, 2.3, 1380); gardenSet(c, cam, t, P, [], {}); });
  soilBed(ctx, 1320, P, true);
  const z = 4.6 + 0.4 * push, cx = 560, cy = 1330;
  // the vine crossing the sand, three leaves and a flower
  ctx.save(); ctx.strokeStyle = '#5e7a3a'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-40, 1520); ctx.bezierCurveTo(240, 1440, 380, 1500, cx - 60, cy + 70); ctx.bezierCurveTo(cx + 120, cy + 140, 860, 1560, W + 40, 1480); ctx.stroke(); ctx.restore();
  for (const [lx, ly, lr, lrot] of [[200, 1450, 80, -0.3], [800, 1500, 90, 0.4], [930, 1420, 60, -0.2]]) lobedLeaf(ctx, lx, ly, lr, lrot + 0.06 * Math.sin(t * 2.6 + lx) * (1 + 2 * windAt(t)), '#7a8e54');
  ctx.fillStyle = '#f2d040'; ctx.beginPath(); ctx.arc(330, 1430, 16, 0, K.TAU); ctx.fill();
  const r = 32 * z, wob = 0.02 * Math.sin(t * 3.1) * windAt(t), open = t > 53.6 ? Math.max(0.01, K.ease.outBack(K.prog(t, 53.6, 54.2))) : 0;
  const crack = K.prog(t, 53.15, 53.6);
  if (!open) {
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(wob); gourd(ctx, 0, -r * 0.82, r, 0.95); 
    if (crack > 0) { ctx.strokeStyle = '#3a2a14'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, -r * 1.8); for (let k = 1; k <= 8; k++) { const u = k / 8 * crack; ctx.lineTo((K.rnd(k, 281) - 0.5) * 14, -r * 1.8 + u * r * 2); } ctx.stroke(); }
    ctx.restore();
  } else {
    ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#2a1a0a'), cx - r * 1.8, cy - r * 0.2, r * 3.6, r * 0.6); ctx.restore();
    gourdOpen(ctx, cx, cy - r * 0.82, r, open, 0.95);
  }
  dust(ctx, t, 1.4);
  bitter(ctx, cx, cy - r, t, 53.8, 1.8);
}
// «ومثل المنافق الذي لا يقرأ القرآن كمثل الحنظلة»: outside the wall, the colocynth on the hot sand (no figure)
function S8(ctx, t) {
  const cam = camA(ctx, kf(t, [[44.8, 2830], [52.0, 3010]]), kf(t, [[44.8, 3.1], [52.0, 3.35]]), 1400), P = todAt(t);
  gardenSet(ctx, cam, t, P, [], { rays: 0.3 });
}
// dusk: under the citron tree he reads again by the lamp; the camera pulls back over the garden and the desert
function S10(ctx, t) {
  const u = K.ease.inOutSine(K.prog(t, 57.0, 72.5)), cam = camA(ctx, K.lerp(-210, 760, u), K.lerp(1.9, 0.62, u), K.lerp(1500, 1700, u)), P = todAt(t);
  const r = reader(t);
  gardenSet(ctx, cam, t, P, [ACT(cam, P, r), ...propItems(cam, t, P, { turn: r.turn, whole: 1 })], { citWisp: 1, basWisp: 0.6, lamp: io(t, 58.5, 62.0), rays: 0.5 });
}
const SHOTS = [[0, S0, 0], [1.0, S1, 0.8], [7.8, S1b, 0.8], [14.5, S2, 0.5], [20.4, S3, 0], [24.4, S4, 0.6], [30.6, S5, 0], [34.6, S6, 0.7], [41.0, S7, 0.5], [44.8, S8, 0.8], [51.6, S9, 0.5], [56.2, S10, 0.7]];
function draw(ctx, t) {
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][0]) i--;
  const nb = SHOTS[i + 1], pb = SHOTS[i];
  if (nb && nb[2] > 0 && t > nb[0] - nb[2] / 2) dissolve(ctx, t, pb[1], nb[1], K.prog(t, nb[0] - nb[2] / 2, nb[0] + nb[2] / 2));
  else if (i > 0 && pb[2] > 0 && t < pb[0] + pb[2] / 2) dissolve(ctx, t, SHOTS[i - 1][1], pb[1], K.prog(t, pb[0] - pb[2] / 2, pb[0] + pb[2] / 2));
  else pb[1](ctx, t);
  for (const k of ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8']) ANCH[k] = TOPC;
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
  style: 'story_garden', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 900 }, hookBias: 0.1,
  endRegion: { top: 230, bottom: 1160 }, endBias: 0.22,
  scrim: 0.42, vignette: 0.45, grain: 0.045,
};
