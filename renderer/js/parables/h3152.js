// h3152 «أن نبي الله ﷺ رأى رجلا يسوق بدنة، فقال: اركبها، قال: إنها بدنة، قال: اركبها» : STORY EPISODE (a narrated event).
// The hadith (Abu Hurayrah): «رأى رجلا يَسُوقُ بَدَنَةً، فقال: اركبها، قال: إنها بَدَنَةٌ، قال اركبها، فرأيته رَاكِبَهَا، يُسَايِرُ النبي
// صلى الله عليه وسلم»; and another wording: «قال في الثانية، أو الثالثة: اركبها وَيْلَكَ أو وَيْحَكَ».
// HadeethEnc: the man drives (يسوق: walks behind) his she-camel dedicated to the House, «هو في حاجة إلى ركوبها» (he needs to
// ride it: he walks, worn out); because the offering was revered he answered «إنها بدنة»; «فعاوده الثانية والثالثة، فقال:
// اركبها، مغلظًا له الخطاب ... فركبها الرجل»; «يساير النبي ﷺ» = «يسير إلى جنبه».
// The film follows that order; the only additions are neutral staging (the road, the light, the walk, the camel kneeling so
// that he can mount it, the ride):
//   0 cover   morning on a desert road between dark hills: the man walks behind the great she-camel, driving it with a stick
//   1 «عن أبي هريرة» wide: the valley, the road, the tiny man and camel
//   2 «أن نبي الله ﷺ رأى رجلا يسوق بدنة» tracking: he drives it on (taps with the stick), bent, wiping his brow; close shot on
//     the feet in the dust (the camel's soft pads, his worn steps)
//   3 «فقال: اركبها» he stops; the camel stops; he turns his head back towards the voice (the speaker is never shown)
//   4 «قال: إنها بدنة» his hand on the camel, then his open palm: he shakes his head
//   5 «قال اركبها» close: he looks at the camel, lowers his head, rubs his neck: he hesitates
//   6 «اركبها ويلك أو ويحك» (the stern repetition): he straightens, nods, goes to the camel's shoulder, pulls the rope: the
//     camel kneels; cut: he sits on it and it rises (hind legs first, then the forelegs)
//   7 «فرأيته راكبها، يساير النبي ﷺ» tracking: he rides on, upright, the camel walking briskly; nobody beside him in frame
//   8 golden light: the rider on the long road towards the hills; the hadith pages, the source, the brand.
// The Prophet ﷺ is NEVER shown in any form: no figure, hand, shadow, mount or empty place stands for him; his words are only
// the captions (top centre); the camera stays on the man, the camel and the road, and no other person appears in the film.
// One faceless adult man: indigo robe, brown cloak, white head-cloth, black beard; the she-camel is pale sand, unsaddled.
// Nothing for Allah, nothing of the unseen. No text here: every string comes from render_data.
const MH = 360, GY = 300, CH = 400, W = 1080, H = 1920;
let K, D, BUF, BUFX, LO, LOX;
const ANCH = {}, A = {}, F = {};
const LOOK = { skin: '#b07e5a', beard: '#1e1610', robe: '#3a5684', robe2: '#6e4a30', cloak: true, wrap: '#f4efe4', wrapStyle: 'ghutra', trousers: '#2c3448' };
const CAMEL_COL = '#b8865a';

// ------------------------------------------------------------------ time of day
const BASEP = { top: '#4b7cba', mid: '#8db2d6', low: '#e7d8bf', hor: '#f7d9aa', sunA: 1, sunX: 0.5, sunH: 300, cw: 0.2, cloudA: 0.6,
  grade: '#ffe9cc', gradeA: 0.12, rim: '#ffd9a2', rimA: 0.6, key: '#fff0d2', keyA: 0.18, dir: -1, hazeC: '#f3dcb8', hazeA: 0.3,
  dust: 0.2, shadowA: 0.42, glowC: '#ffe0a8', glowA: 0.1, shadowL: 1 };
const T = (o) => ({ ...BASEP, ...o });
const TOD = {
  morning: T({ top: '#3f6eae', mid: '#8aaed2', low: '#efd4ae', hor: '#ffd9a2', sunX: 0.14, sunH: 360, cw: 0.4, grade: '#ffe2c0', gradeA: 0.16,
    rim: '#ffd8a4', rimA: 0.8, key: '#ffe6c6', keyA: 0.18, dir: -1, hazeC: '#f2cfa6', hazeA: 0.36, dust: 0.28, glowC: '#ffd09a', glowA: 0.12, shadowL: 1.5 }),
  noon: T({ top: '#3a6cb4', mid: '#88b0d8', low: '#ecdcc0', hor: '#f6e2b8', sunX: 0.86, sunH: 1250, sunA: 0.75, cw: 0.15, grade: '#fff0dc', gradeA: 0.1,
    rim: '#fff0d0', rimA: 0.5, key: '#fff6e0', keyA: 0.24, dir: -0.4, hazeC: '#f6e4c4', hazeA: 0.42, dust: 0.22, glowA: 0.05, shadowL: 0.6 }),
  after: T({ top: '#4470b0', mid: '#93b4d2', low: '#efd6b0', hor: '#f6d4a0', sunX: 0.82, sunH: 600, cw: 0.35, grade: '#ffe6c8', gradeA: 0.15,
    rim: '#ffdcae', rimA: 0.65, key: '#fff0d2', keyA: 0.2, dir: 1, dust: 0.28, glowA: 0.08, shadowL: 1.0 }),
  golden: T({ top: '#3f5a96', mid: '#a88a98', low: '#f2b07a', hor: '#ffd08a', sunX: 0.8, sunH: 250, cw: 0.9, grade: '#ffc890', gradeA: 0.26,
    rim: '#ffc27a', rimA: 0.9, key: '#ffd8a8', keyA: 0.2, dir: 1, hazeC: '#f0b080', hazeA: 0.34, dust: 0.42, glowC: '#ffb868', glowA: 0.18, shadowL: 1.7 }),
  dusk: T({ top: '#2c3a6e', mid: '#7a6a8e', low: '#e09a78', hor: '#f6b884', sunX: 0.8, sunH: 50, cw: 1, cloudA: 0.7, grade: '#e8a888', gradeA: 0.3,
    rim: '#ffb070', rimA: 0.8, key: '#ffc89a', keyA: 0.14, dir: 1, hazeC: '#d89880', hazeA: 0.38, dust: 0.3, glowC: '#ff9c60', glowA: 0.18, shadowL: 1.9 }),
};
function todAt(t) {
  return K.palAt(t, [[5, TOD.morning], [14, TOD.morning], [20, TOD.noon], [30, TOD.noon], [36, TOD.after], [42, TOD.golden], [52, TOD.golden], [61, TOD.dusk]]);
}

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const REST = [[-0.02, -0.5], [0.02, -0.49]];
const breathe = (t, ph = 0) => 0.006 * Math.sin(t * 1.9 + ph);
function turn(t, a, from, to, d = 0.3) {
  if (t <= a) return from; if (t >= a + d) return to;
  const u = (t - a) / d, f = K.lerp(from, to, (1 - Math.cos(Math.PI * u)) / 2);
  return Math.sign(f || to) * Math.max(0.14, Math.abs(f));
}
const cm = (X, z, hy) => ({ x: X, y: 0, z, hy, cx: W / 2 });
const cl = (X, z, sy, Y = GY) => cm(X, z, sy - Y * z);
const light = (P, o = {}) => ({ dir: o.dir ?? P.dir, rim: P.rim, rimA: (o.rimA ?? P.rimA), key: P.key, keyA: P.keyA, amb: '#ffe8c4', ambA: 0.04, shadow: '#24182a', tex: 0.12 });
function handScr(a, i) { const h = a.pose._hands?.[i] || a.pose.hands[i]; return [a.sx + a.facing * h[0] * a.s, a.sy + h[1] * a.s]; }
function castShadow(ctx, sx, sy, s, P, al = 1, w = 0.16) {
  const L = P.shadowL;
  if (L <= 0.05) return;
  ctx.save(); ctx.globalAlpha = 0.2 * Math.min(1, L) * al;
  ctx.translate(sx, sy); ctx.transform(1, 0, -P.dir * L * 0.9, 0.12, 0, 0);
  ctx.drawImage(K.glowSprite('#1a0e06'), -s * w, -s * 1.0, s * w * 2, s * 1.0);
  ctx.restore();
}
function soft(dst, q, fn) {
  LOX.setTransform(1, 0, 0, 1, 0, 0); LOX.globalAlpha = 1; LOX.globalCompositeOperation = 'source-over'; LOX.clearRect(0, 0, LO.width, LO.height);
  LOX.setTransform(q, 0, 0, q, 0, 0); fn(LOX); LOX.setTransform(1, 0, 0, 1, 0, 0);
  dst.save(); dst.imageSmoothingEnabled = true; dst.imageSmoothingQuality = 'high';
  dst.drawImage(LO, 0, 0, W * q, H * q, 0, 0, W, H); dst.restore();
}

// ------------------------------------------------------------------ painting (setup)
function paintClouds() {
  const base = K.paintSky({ w: 2160, h: 900, seed: 83, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.2, y1: 0.78, cover: 0.3, col: '#c9cfdc', lit: '#ffffff', litBottom: 0.75, sx: 760, sy: 64, flat: false } });
  return [base, K.tint(base, '#ff9c70', 0.6, { lift: '#ff8a70', liftA: 0.14 })];
}
// the hills of the Hijaz: a far hazy range, a dark rocky ridge (lava hills), a reddish nearer ridge; the plain and the road
function paintLand() {
  const far = K.paintRidge({ w: 2600, h: 760, seed: 11, top: 300, amp: 230, cells: 5, oct: 4, stops: [[0, '#9a8698'], [0.5, '#8a7888'], [1, '#7a6a7a']], paint: 0.6, rim: { col: '#ffe0c0', a: 0.35, w: 2 } });
  A.far = { variants: [far.c], p: 0.06, x0: -1300, y0: -640, tile: true };
  const mid = K.paintRidge({ w: 2600, h: 700, seed: 29, top: 260, amp: 190, cells: 7, oct: 5, stops: [[0, '#5e4a48'], [0.4, '#4e3e3e'], [1, '#463838']], paint: 0.85, rim: { col: '#ffd4a8', a: 0.5, w: 2.5 },
    deco: (x, ry) => { for (let i = 0; i < 260; i++) { const cx = K.rnd(i, 30) * 2600, cy = ry(cx) + 20 + K.rnd(i, 31) * 380; x.fillStyle = K.rgba(K.rnd(i, 32) > 0.5 ? '#2e2424' : '#7a6058', 0.35); x.beginPath(); x.ellipse(cx, cy, 6 + 16 * K.rnd(i, 33), 3 + 6 * K.rnd(i, 34), 0, 0, K.TAU); x.fill(); } } });
  A.mid = { variants: [mid.c], p: 0.18, x0: -1300, y0: -520, tile: true };
  const near = K.paintRidge({ w: 2600, h: 600, seed: 47, top: 300, amp: 90, cells: 4, oct: 3, stops: [[0, '#b27e56'], [0.4, '#a2704c'], [1, '#946446']], paint: 0.9, rim: { col: '#ffe4c0', a: 0.55, w: 2.5 },
    deco: (x, ry) => { x.strokeStyle = 'rgba(80,50,30,0.25)'; x.lineWidth = 2; for (let i = 0; i < 80; i++) { const cx = K.rnd(i, 50) * 2600, cy = ry(cx) + 10 + K.rnd(i, 51) * 200; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + 20 + 30 * K.rnd(i, 52), cy + 40 + 60 * K.rnd(i, 53)); x.stroke(); } } });
  A.near = { variants: [near.c], p: 0.4, x0: -1300, y0: -360, tile: true };
  // the plain: sand and gravel, the beaten track along the lane (world Y GY-60 .. GY+90)
  const [c, x] = K.mk(2400, 1500);
  const g = x.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, '#d9b98c'); g.addColorStop(0.25, '#cfae80'); g.addColorStop(1, '#a8845c');
  x.fillStyle = g; x.fillRect(0, 0, 2400, 1500);
  for (let i = 0; i < 1000; i++) {
    const cx = K.rnd(i, 61) * 2400, cy = Math.pow(K.rnd(i, 62), 0.9) * 1500, L = (20 + K.rnd(i, 63) * 80) * (0.6 + cy / 900);
    const col = K.shade('#c8a478', (K.rnd(i, 64) - 0.5) * 0.22);
    for (const ox of [-2400, 0, 2400]) K.dab(x, cx + ox, cy, L, 3 + cy / 300, 0, col, 0.25, i + 7000, 3);
  }
  const TY = 60 + (GY - 60) - 36;   // canvas y of the lane (the canvas top is at world Y 60)
  x.fillStyle = 'rgba(120,80,46,0.13)'; x.fillRect(0, TY - 20, 2400, 170);
  x.fillStyle = 'rgba(255,236,200,0.10)'; x.fillRect(0, TY + 60, 2400, 18);
  for (let i = 0; i < 220; i++) { const cx = K.rnd(i, 66) * 2400, cy = TY + K.rnd(i, 67) * 150; x.fillStyle = 'rgba(96,62,36,0.18)'; x.beginPath(); x.ellipse(cx, cy, 10, 3.4, 0, 0, K.TAU); x.fill(); }
  for (let i = 0; i < 700; i++) {
    const cx = K.rnd(i, 70) * 2400, cy = 8 + Math.pow(K.rnd(i, 71), 0.8) * 1490, r = (1.2 + K.rnd(i, 72) * 3) * (0.6 + cy / 900);
    x.fillStyle = K.rgba('#4a3020', 0.22); x.beginPath(); x.ellipse(cx + r * 0.3, cy + r * 0.3, r * 1.3, r * 0.6, 0, 0, K.TAU); x.fill();
    x.fillStyle = K.shade(K.rnd(i, 73) > 0.7 ? '#5a4a48' : '#a8865e', (K.rnd(i, 74) - 0.5) * 0.3); x.beginPath(); x.ellipse(cx, cy, r * 1.2, r * 0.7, 0, 0, K.TAU); x.fill();
  }
  A.ground = { variants: [c], p: 1, x0: -1200, y0: 60, tile: true };
}
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H); [LO, LOX] = K.mk(W / 2, H / 2);
  [F.a, F.ax] = K.mk(800, 700); [F.b, F.bx] = K.mk(800, 700);
  A.clouds = paintClouds();
  paintLand();
}

// ------------------------------------------------------------------ sky, land, grade
function sky(ctx, cam, t, P) {
  const hz = cam.hy - 40 * cam.z, g = ctx.createLinearGradient(0, hz - 1500, 0, hz + 30);
  g.addColorStop(0, P.top); g.addColorStop(0.45, P.mid); g.addColorStop(0.82, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, Math.max(0, Math.min(H, hz + 260)));
  if (P.sunA > 0.01) { const sx = P.sunX * W - cam.x * 0.01, sy = hz - P.sunH; K.glow(ctx, sx, sy, 480, P.glowC, 0.28 * P.sunA); K.sun(ctx, sx, sy, 28, P.sunA, { col: '#fff3d6', halo: P.glowC }); }
  const y = hz - 1450, drift = -(t * 8 + cam.x * 0.03);
  for (const [i, a] of [[0, 1 - P.cw], [1, P.cw]]) {
    if (a * P.cloudA < 0.01) continue;
    ctx.save(); ctx.globalAlpha = a * P.cloudA;
    const c = A.clouds[i], cw = c.width;
    for (let x = ((drift % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(c, x, y, cw, c.height);
    ctx.restore();
  }
}
function land(ctx, cam, t, P) {
  K.drawLayer(ctx, cam, A.far, 0);
  K.haze(ctx, cam.hy - 120 * cam.z, 140, P.hazeC, P.hazeA);
  K.drawLayer(ctx, cam, A.mid, 0);
  K.haze(ctx, cam.hy - 50 * cam.z, 100, P.hazeC, P.hazeA * 0.8);
  K.drawLayer(ctx, cam, A.near, 0);
  K.haze(ctx, cam.hy + 20 * cam.z, 70, P.hazeC, P.hazeA * 0.6);
  K.drawLayer(ctx, cam, A.ground, 0);
}
function grade(ctx, P) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.gradeA; ctx.fillStyle = P.grade; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function finish(ctx, cam, t, P) {
  grade(ctx, P);
  if (P.glowA > 0) K.glow(ctx, P.sunX * W, cam.hy - 40 * cam.z - P.sunH * 0.6, 1300, P.glowC, P.glowA, 'lighter', 0.55);
  if (P.dust > 0.02) K.motes(ctx, t, { n: 26, y0: 500, y1: 1700, col: '#ffe8bf', a: P.dust, r: [1.2, 3], rise: 8, seed: 93 });
}
// an acacia (samur): a forked trunk under a flat, wide crown
function acacia(ctx, cam, t, X, Y, h, P, i) {
  const [x, y, z] = K.proj(cam, X, Y, 1), hh = h * z;
  if (x < -300 * z || x > W + 300 * z) return;
  const sw = Math.sin(t * 0.7 + i) * 2 * z;
  ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), x - 140 * z, y - 12 * z, 280 * z, 24 * z); ctx.restore();
  ctx.strokeStyle = '#4e3a2a'; ctx.lineCap = 'round';
  ctx.lineWidth = 12 * z; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x - 6 * z, y - hh * 0.4, x - 40 * z, y - hh * 0.8); ctx.stroke();
  ctx.lineWidth = 8 * z; ctx.beginPath(); ctx.moveTo(x - 4 * z, y - hh * 0.35); ctx.quadraticCurveTo(x + 30 * z, y - hh * 0.6, x + 60 * z, y - hh * 0.82); ctx.stroke();
  ctx.lineWidth = 5 * z; ctx.beginPath(); ctx.moveTo(x - 20 * z, y - hh * 0.62); ctx.lineTo(x - 90 * z, y - hh * 0.86); ctx.stroke();
  const leaf = K.mix('#5e6a3a', P.hazeC, 0.12);
  for (let k = 0; k < 9; k++) {
    const cx = x + (k - 4) * 26 * z + sw, cy = y - hh * 0.88 - Math.sin((k / 8) * Math.PI) * 22 * z;
    ctx.fillStyle = k % 2 ? leaf : K.shade(leaf, -0.18); ctx.beginPath(); ctx.ellipse(cx, cy, 52 * z, 20 * z, 0, 0, K.TAU); ctx.fill();
  }
  ctx.fillStyle = K.rgba('#fff0c0', 0.2); ctx.beginPath(); ctx.ellipse(x + sw - 10 * z, y - hh * 0.95, 110 * z, 10 * z, 0, 0, K.TAU); ctx.fill();
}
function boulder(ctx, cam, X, Y, r, P, i) {
  const [x, y, z] = K.proj(cam, X, Y, 1), R = r * z;
  if (x < -R * 2 || x > W + R * 2) return;
  ctx.save(); ctx.globalAlpha = 0.4; ctx.drawImage(K.glowSprite('#000000'), x - R * 1.6, y - R * 0.25, R * 3.2, R * 0.5); ctx.restore();
  const col = K.shade(K.rnd(i, 5) > 0.5 ? '#6a5048' : '#8a6a54', (K.rnd(i, 6) - 0.5) * 0.2);
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x - R * 1.3, y); ctx.quadraticCurveTo(x - R * 1.2, y - R * 0.9, x - R * 0.2, y - R * (1 + 0.3 * K.rnd(i, 7)));
  ctx.quadraticCurveTo(x + R * 1.1, y - R * 0.8, x + R * 1.25, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.rgba('#ffe8c8', 0.25); ctx.beginPath(); ctx.ellipse(x - R * 0.4 * P.dir, y - R * 0.75, R * 0.5, R * 0.18, -0.2, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.rgba('#1a1010', 0.25); ctx.beginPath(); ctx.ellipse(x + R * 0.5 * P.dir, y - R * 0.3, R * 0.6, R * 0.3, 0, 0, K.TAU); ctx.fill();
}
// scenery along the road: acacias and boulders at fixed world places (behind and in front of the lane)
function scenery(ctx, cam, t, P, list) {
  const z = cam.z, Xa = cam.x - cam.cx / z - 600, Xb = cam.x + (W - cam.cx) / z + 600;
  for (let k = Math.floor(Xa / 700); k <= Math.ceil(Xb / 700); k++) {
    const X = k * 700 + 300 * K.rnd(k, 1);
    if (K.rnd(k, 2) < 0.55) { const Y = GY - 70 - 60 * K.rnd(k, 3); list.push({ Y, f: () => acacia(ctx, cam, t, X, Y, 280 + 120 * K.rnd(k, 4), P, k) }); }
    if (K.rnd(k, 5) < 0.7) { const Y = GY - 40 - 40 * K.rnd(k, 6), X2 = X + 260; list.push({ Y, f: () => boulder(ctx, cam, X2, Y, 22 + 30 * K.rnd(k, 7), P, k) }); }
    if (K.rnd(k, 8) < 0.5) { const Y = GY + 160 + 120 * K.rnd(k, 9), X3 = X + 420; list.push({ Y, f: () => boulder(ctx, cam, X3, Y, 26 + 34 * K.rnd(k, 10), P, k + 50) }); }
  }
  // close shots: pebbles of the track at their world places
  if (z > 1.8) {
    for (let k = Math.floor(Xa / 40); k <= Math.ceil(Xb / 40); k++) {
      for (let j = 0; j < 3; j++) {
        const X = k * 40 + 40 * K.rnd(k, 20 + j), Y = GY - 40 + 260 * K.rnd(k, 30 + j), r = 1.5 + 3.5 * K.rnd(k, 40 + j);
        list.push({ Y: Y - 300, f: () => { const [x, y, zz] = K.proj(cam, X, Y, 1); if (x < -20 || x > W + 20) return; ctx.fillStyle = K.rgba('#3a2618', 0.25); ctx.beginPath(); ctx.ellipse(x + r * zz * 0.3, y + r * zz * 0.25, r * zz * 1.2, r * zz * 0.5, 0, 0, K.TAU); ctx.fill(); ctx.fillStyle = K.shade(K.rnd(k, 50 + j) > 0.6 ? '#6a5650' : '#b08c62', (K.rnd(k, 60 + j) - 0.5) * 0.3); ctx.beginPath(); ctx.ellipse(x, y, r * zz, r * zz * 0.6, 0, 0, K.TAU); ctx.fill(); } });
      }
    }
  }
}

// ------------------------------------------------------------------ the she-camel (rig adapted from h65053: pacing walk, kneel / rise)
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

// ------------------------------------------------------------------ the story in world coordinates
const V = 150, X_STOP = V * 16.9 + V * 0.3, CAM_OFF = 300;     // the man stops at X_STOP; the camel walks 300 ahead of him
const X_NEAR = X_STOP + 60, X_SH = X_STOP + CAM_OFF + 90;       // a step closer (its rump); then at its shoulder
const T_RIDE = 33.3, V2 = 175;
function manX(t) {
  if (t <= 16.9) return V * t;
  if (t <= 17.5) { const u = t - 16.9; return V * 16.9 + V * u - (V * u * u) / 1.2; }
  if (t <= 20.95) return X_STOP;
  if (t <= 21.45) return K.lerp(X_STOP, X_NEAR, io(t, 20.95, 21.45));
  if (t <= 28.05) return X_NEAR;
  if (t <= 29.45) return K.lerp(X_NEAR, X_SH, K.prog(t, 28.05, 29.45));
  return X_SH;
}
function camelX(t) {
  if (t < T_RIDE) return Math.min(manX(Math.min(t, 17.5)), X_STOP) + CAM_OFF;
  const u = t - T_RIDE, acc = 1.2;
  return X_STOP + CAM_OFF + (u < acc ? (V2 * u * u) / (2 * acc) : (V2 * acc) / 2 + V2 * (u - acc));
}
function camelV(t) { if (t < 16.9) return V; if (t < 17.5) return V * (1 - (t - 16.9) / 0.6); if (t < T_RIDE) return 0; return Math.min(V2, (V2 * (t - T_RIDE)) / 1.2); }
// kneel (29.6–31.0: forelegs first) / rise with the rider (31.5–33.1: hind legs first, then the forelegs)
function camelSt(t) {
  const X = camelX(t), v = camelV(t), amp = K.clamp(v / V);
  let kF = 0, kR = 0;
  if (t >= 29.6 && t < 31.3) { kF = io(t, 29.6, 30.3); kR = io(t, 30.15, 31.0); }
  else if (t >= 31.3 && t < 33.2) { kR = 1 - io(t, 31.55, 32.35); kF = 1 - io(t, 32.2, 33.05); }
  const ph = X / (CSTEP * CH);
  const wf = walkFeet(ph), st = standFeet(), lf = (p, q, w) => [K.lerp(p[0], q[0], w), K.lerp(p[1], q[1], w)];
  const feet = {};
  for (const k of ['fn', 'ff', 'hn', 'hf']) { const base = lf(st[k], wf[k], amp); feet[k] = lf(base, KNEEL_FOOT[k], k[0] === 'f' ? kF : kR); }
  const chew = Math.sin(t * 2.3) * 0.008, nod = Math.sin(t * 0.7);
  const bob = amp * 0.012 * Math.sin(ph * K.TAU * 2);
  const listen = pulse(t, 17.7, 18.3, 23.8, 24.4);
  const P = { kF, kR, feet, tail: 0.02 * Math.sin(t * 1.1) + 0.03 * Math.max(0, Math.sin(t * 0.37)) ** 8, bob,
    neck: [0.012 * nod + 0.02 * amp * Math.sin(ph * K.TAU * 2), 0.01 * nod + chew * (1 - amp) + 0.03 * kF], head: 0.1 + 0.05 * nod - 0.06 * listen };
  return { X, Y: GY - 40, P };
}
// the man: walks behind (the stick in his near hand), stops, turns back to the voice, his hand on the camel, the open palm,
// the hesitation, the nod; at its shoulder he pulls the rope; then he rides (seated on the hump)
function manSt(t) {
  const a = { who: 'M', X: manX(t), Y: GY + 10, facing: 1, look: LOOK, sc: 1, stick: null };
  const walking = t < 17.5 || (t > 20.95 && t < 21.45) || (t > 28.05 && t < 29.45);
  if (walking) {
    const tired = t < 17.5 ? 1 : 0;
    a.pose = K.walkPose(a.X / MH, { lean: 0.05 + 0.1 * tired });
    a.pose.headTilt += 0.1 * tired;
    const wipe = pulse(t, 12.5, 12.85, 13.25, 13.6);
    a.pose.hands[0] = mixP(a.pose.hands[0], [0.07, -0.9], wipe);
    a.pose.headTilt += 0.06 * wipe;
    if (t < 17.5) {
      a.pose.hands[1] = [0.2, -0.55];
      // tap: the stick lifts and comes down on the camel's rump
      const tap = Math.max(pulse(t, 11.1, 11.3, 11.4, 11.6), pulse(t, 13.65, 13.85, 13.95, 14.15), pulse(t, 15.55, 15.75, 15.85, 16.05));
      a.stick = { hand: 1, ang: -0.32 - 0.45 * tap + 0.05 * Math.sin(t * 2), len: 0.62 };
    } else a.stick = { hand: 0, ang: 1.35, len: 0.62 };
    if (t > 20.95) a.facing = 1;
    return a;
  }
  let lean = 0.04, head = breathe(t), hn = REST[1], hf = REST[0];
  // stop -> he turns his head back to the voice (facing left)
  a.facing = t < 20.8 ? turn(t, 18.0, 1, -1, 0.32) : 1;
  if (t < 20.8) {
    lean = K.lerp(0.15, 0.03, io(t, 17.5, 18.2)); head = K.lerp(0.1, -0.02, io(t, 17.6, 18.3)) + breathe(t);
  } else if (t < 23.8) {
    // «إنها بدنة»: a hand on its rump, then back to the voice, the open palm, a shake of the head
    const touch = pulse(t, 21.45, 21.75, 22.0, 22.25);
    a.facing = t < 22.15 ? 1 : turn(t, 22.15, 1, -1, 0.3);
    hn = mixP(REST[1], [0.32, -0.78], touch);
    const palm = pulse(t, 22.4, 22.7, 23.3, 23.7), shake = 0.1 * Math.sin((t - 22.6) * 2 * Math.PI * 1.7) * pulse(t, 22.6, 22.75, 23.3, 23.5);
    hn = mixP(hn, [0.3, -0.64], palm);
    if (t > 22.45) a.facing = -1 + shake;
    lean = 0.03 + 0.05 * touch; head = 0.06 * touch - 0.04 * palm + breathe(t);
  } else if (t < 26.8) {
    // hesitation: he looks at the camel, lowers his head, rubs his neck
    a.facing = turn(t, 24.6, -1, 1, 0.35);
    const rub = pulse(t, 25.0, 25.35, 26.1, 26.5), down = io(t, 24.9, 25.4) * (1 - io(t, 26.3, 26.7));
    hf = mixP(REST[0], [-0.03, -0.9], rub);
    lean = 0.03 + 0.03 * down; head = 0.16 * down + 0.03 * Math.sin((t - 25) * 5) * rub + breathe(t);
  } else if (t < 28.05) {
    // the stern repetition: he turns back at once, straightens, nods twice
    a.facing = t < 27.9 ? turn(t, 26.85, 1, -1, 0.22) : turn(t, 27.9, -1, 1, 0.2);
    const start = pulse(t, 26.9, 27.05, 27.2, 27.4), nod = 0.12 * (pulse(t, 27.35, 27.5, 27.55, 27.7) + pulse(t, 27.65, 27.78, 27.82, 27.95));
    lean = 0.02 - 0.06 * start; head = -0.05 * start + nod + breathe(t);
  } else {
    // at the shoulder: he takes the rope and pulls it down; the camel kneels
    const take = io(t, 29.45, 29.7), pull = io(t, 29.7, 30.1);
    hn = mixP(mixP(REST[1], [0.27, -0.88], take), [0.28, -0.6], pull);
    lean = 0.02 + 0.08 * pull * (1 - io(t, 30.6, 31.0)); head = 0.05 + 0.08 * io(t, 30.1, 30.8) + breathe(t);
  }
  a.stick = { hand: 0, ang: 1.35, len: 0.62 };
  a.pose = K.standPose({ lean, hands: [hf, hn], headTilt: head });
  return a;
}
function riderPose(t, tilt) {
  const sway = Math.sin(t * 2.6) * 0.012;
  return K.sitPose({ lean: 0.04 - tilt * 0.35 + sway, hands: [[0.16, -0.3], [0.22, -0.36]], headTilt: -0.02 + tilt * 0.2 + breathe(t) });
}
// the man's dust: a puff where each foot came down (his steps and the camel's pads), fading
function dust(ctx, cam, t, P) {
  const z = cam.z, life = 0.9;
  const stepD = 0.31 * MH;
  const k1 = Math.floor(manX(t) / stepD);
  if (t < 17.6) for (let k = k1 - 3; k <= k1; k++) {
    const X = k * stepD, tk = X / V, age = t - tk; if (age < 0 || age > life) continue;
    const [x, y] = K.proj(cam, X + 30, GY + 14, 1), u = age / life;
    K.puff(ctx, x + u * 20 * z, y - (8 + 26 * u) * z, (14 + 30 * u) * z, '#e8cfa6', 0.35 * (1 - u), k);
  }
  const cs = CSTEP * CH / 2, c1 = Math.floor(camelX(t) / cs), v = camelV(t);
  if (v > 10) for (let k = c1 - 3; k <= c1; k++) {
    const X = k * cs, age = (camelX(t) - X) / Math.max(1, v); if (age < 0 || age > life) continue;
    const [x, y] = K.proj(cam, X + 60, GY - 30, 1), u = age / life;
    K.puff(ctx, x - u * 30 * z, y - (6 + 20 * u) * z, (16 + 34 * u) * z, '#e8cfa6', 0.3 * (1 - u), k + 9);
  }
}
// the whole road scene at time t (story time ts for the actors)
function roadShot(ctx, t, cam, o = {}) {
  const ts = o.story ?? t, P = todAt(o.tod ?? ts);
  sky(ctx, cam, t, P);
  if (o.dof) soft(ctx, o.dof, (c) => land(c, cam, t, P)); else land(ctx, cam, t, P);
  const list = [];
  scenery(ctx, cam, t, P, list);
  const C = camelSt(ts), M = manSt(ts), out = {};
  const riding = o.riding ?? ts >= 31.3;   // S7 keeps him standing, S8 seats him: the dissolve between them is the mount
  list.push({ Y: C.Y, f: () => {
    const [x, y, z] = K.proj(cam, C.X, C.Y, 1);
    castShadow(ctx, x, y, CH * z, P, 1, 0.5);
    out.C = camel(ctx, x, y, CH * z, 1, C.P, light(P));
    if (riding && out.C) {
      // the rider on the hump; the halter rope runs to his hand
      // he sits with the camel's back (pitched while it rises), leaning back a little against the pitch
      const s = MH * z, tilt = out.C.tilt, rotA = tilt * 0.8;
      const R = { who: 'M', facing: 1, look: LOOK, pose: riderPose(ts, tilt) };
      const sx = out.C.seat[0], sy = out.C.seat[1] + s * 0.02;
      ctx.save(); ctx.translate(sx, sy); ctx.rotate(rotA);
      K.figure(ctx, 0, 0, s, 1, R.pose, LOOK, light(P), { shadow: false });
      ctx.restore();
      R.sx = sx; R.sy = sy; R.s = s;
      const hl = R.pose._hands[1], hx = hl[0] * s, hy = hl[1] * s;
      const h = [sx + hx * Math.cos(rotA) - hy * Math.sin(rotA), sy + hx * Math.sin(rotA) + hy * Math.cos(rotA)];
      rope(ctx, out.C.muzzle, h, 30 * z, z);
      out.M = R;
    }
  } });
  if (!riding) list.push({ Y: M.Y, f: () => {
    const [x, y, z] = K.proj(cam, M.X, M.Y, 1), s = MH * z;
    M.sx = x; M.sy = y; M.s = s;
    castShadow(ctx, x, y, s, P);
    K.figure(ctx, x, y, s, M.facing, M.pose, M.look, light(P), { shadowA: P.shadowA });
    if (M.stick) {
      const h = handScr(M, M.stick.hand), L = M.stick.len * s, ang = M.stick.ang;
      const ex = h[0] + Math.sign(M.facing) * Math.cos(ang) * L, ey = h[1] + Math.sin(ang) * L;
      const bx = h[0] - Math.sign(M.facing) * Math.cos(ang) * L * 0.12, by = h[1] - Math.sin(ang) * L * 0.12;
      ctx.save(); ctx.strokeStyle = '#5a3c22'; ctx.lineWidth = Math.max(1.5, s * 0.011); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(ex, ey); ctx.stroke(); ctx.restore();
    }
    out.M = M;
  } });
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  // the halter rope: hanging from the muzzle to the neck; in his hand when he pulls it down
  if (!riding && out.C) {
    const z = cam.z;
    if (ts >= 29.5 && out.M) rope(ctx, out.C.muzzle, handScr(out.M, 1), 10 * z, z);
    else rope(ctx, out.C.muzzle, out.C.neck, 60 * z * (1 + 0.1 * Math.sin(t * 2)), z);
  }
  dust(ctx, cam, ts, P);
  finish(ctx, cam, t, P);
  if (o.birds != null) birds(ctx, cam, t, o.birds);
  return out;
}
function birds(ctx, cam, t, t0) {
  if (t < t0 || t > t0 + 10) return;
  for (let i = 0; i < 5; i++) {
    const u = (t - t0 - i * 0.2) / 10; if (u < 0) continue;
    const x = K.lerp(-100, W + 120, u) + i * 40, y = 520 + 120 * u - 40 * Math.sin(u * 4 + i) + (i % 2) * 30;
    const f = Math.sin(t * 7 + i * 1.7), w = 13 + (i % 2) * 4;
    ctx.save(); ctx.strokeStyle = 'rgba(60,50,56,0.7)'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - w, y - f * 7); ctx.quadraticCurveTo(x - w * 0.4, y - 4 - f * 4, x, y); ctx.quadraticCurveTo(x + w * 0.4, y - 4 - f * 4, x + w, y - f * 7); ctx.stroke(); ctx.restore();
  }
}

// ------------------------------------------------------------------ the shots
const TOPC = [W / 2, 400];
const anchorAbove = (a, dy = 30) => (a && a.s ? [a.sx, Math.max(330, a.sy - a.s * 1.06 - dy)] : null);
// cover: the man walks behind the great she-camel, driving it with his stick, in the morning light
function S0(ctx, t) {
  const ts = 8.0 + 0.9 * t;
  const cam = cl(manX(ts) + 175 + 4 * t, 1.08 + 0.008 * t, 1820);
  roadShot(ctx, t, cam, { story: ts, tod: 8 });
}
// wide: the valley between the hills, the road; the tiny man and camel come along it
function S1(ctx, t) {
  const cam = cl(1080 + 60 * (t - 6), kf(t, [[6, 0.4], [10.8, 0.48]]), kf(t, [[6, 1600], [10.8, 1640]]));
  roadShot(ctx, t, cam, { birds: 6.4 });
  ANCH.nar = TOPC;
}
// tracking: he drives it on, worn out, wiping his brow; the taps of the stick
function S2(ctx, t) {
  const cam = cl(manX(t) + kf(t, [[10.8, 250], [14.4, 215]]), kf(t, [[10.8, 1.12], [14.4, 1.26]]), kf(t, [[10.8, 1780], [14.4, 1800]]));
  roadShot(ctx, t, cam);
  ANCH.saw = TOPC;
}
// close: the tired man walking behind its swaying hindquarters, the stick, the dust
function S3(ctx, t) {
  const cam = cl(manX(t) + kf(t, [[14.4, 70], [16.6, 90]]), kf(t, [[14.4, 3.2], [16.6, 3.4]]), kf(t, [[14.4, 2020], [16.6, 2060]]), GY + 10);
  roadShot(ctx, t, cam, { dof: 0.3 });
  ANCH.saw = TOPC;
}
// he stops; he turns his head back towards the voice
function S4(ctx, t) {
  const cam = cl(manX(t) + kf(t, [[16.6, 170], [18.4, 110], [20.6, 100]]), kf(t, [[16.6, 1.45], [20.6, 1.62]]), kf(t, [[16.6, 1800], [20.6, 1820]]));
  roadShot(ctx, t, cam);
  ANCH.r1 = TOPC;
}
// two-shot: his hand on the camel; the open palm: «إنها بدنة»
function S5(ctx, t) {
  const cam = cl(kf(t, [[20.6, X_STOP + 150], [23.8, X_STOP + 170]]), kf(t, [[20.6, 1.88], [23.8, 2.0]]), kf(t, [[20.6, 1860], [23.8, 1870]]));
  const out = roadShot(ctx, t, cam);
  ANCH.badana = anchorAbove(out.M, 34);
}
// close: he hesitates (looks at the camel, lowers his head, rubs his neck)
function S6(ctx, t) {
  const cam = cl(kf(t, [[23.8, X_NEAR + 40], [26.6, X_NEAR + 52]]), kf(t, [[23.8, 2.9], [26.6, 3.05]]), kf(t, [[23.8, 1950], [26.6, 1970]]));
  roadShot(ctx, t, cam, { dof: 0.35 });
  ANCH.r2 = TOPC;
}
// the stern repetition: he nods, goes to its shoulder, pulls the rope down: the camel kneels
function S7(ctx, t) {
  const cam = cl(kf(t, [[26.6, X_NEAR + 160], [28.4, X_STOP + 380], [31.2, X_STOP + 400]]), kf(t, [[26.6, 1.3], [31.2, 1.42]]), kf(t, [[26.6, 1780], [31.2, 1800]]));
  roadShot(ctx, t, cam, { riding: false });
  ANCH.r3 = TOPC;
}
// he sits on it; it rises, hind legs first, then the forelegs
function S8(ctx, t) {
  const cam = cl(kf(t, [[31.2, X_STOP + 330], [33.4, X_STOP + 350]]), kf(t, [[31.2, 1.25], [33.4, 1.15]]), kf(t, [[31.2, 1760], [33.4, 1740]]));
  roadShot(ctx, t, cam, { riding: true });
}
// tracking: he rides on, upright; the road moves under them
function S9(ctx, t) {
  const cam = cl(camelX(t) + kf(t, [[33.4, -40], [37, 40], [40, 120]]), kf(t, [[33.4, 1.2], [40, 1.05]]), kf(t, [[33.4, 1740], [40, 1720]]));
  roadShot(ctx, t, cam);
  ANCH.rode = TOPC;
}
// golden light: the rider on the long road towards the hills (the hadith pages come over it)
function S10(ctx, t) {
  const u = io(t, 40, 52), v = K.prog(t, 52, 62);
  const cam = cl(camelX(40) + 300 + 60 * (t - 40), K.lerp(0.75, 0.48, u) - 0.03 * v, K.lerp(1720, 1680, u));
  roadShot(ctx, t, cam, { birds: 44 });
}
const SHOTS = [[0, S0, 0], [6.0, S1, 0.9], [10.8, S2, 0.5], [14.4, S3, 0], [16.6, S4, 0], [20.6, S5, 0], [23.8, S6, 0], [26.6, S7, 0],
  [31.2, S8, 0.6], [33.4, S9, 0], [40.0, S10, 0.8]];
function draw(ctx, t) {
  for (const k in ANCH) delete ANCH[k];
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][0]) i--;
  const nb = SHOTS[i + 1], pb = SHOTS[i];
  if (nb && nb[2] > 0 && t > nb[0] - nb[2] / 2) return dissolve(ctx, t, pb[1], nb[1], K.prog(t, nb[0] - nb[2] / 2, nb[0] + nb[2] / 2));
  if (i > 0 && pb[2] > 0 && t < pb[0] + pb[2] / 2) return dissolve(ctx, t, SHOTS[i - 1][1], pb[1], K.prog(t, pb[0] - pb[2] / 2, pb[0] + pb[2] / 2));
  pb[1](ctx, t);
}
function dissolve(ctx, t, Af, Bf, u) {
  Af(ctx, t);
  const keep = { ...ANCH };
  BUFX.setTransform(1, 0, 0, 1, 0, 0); BUFX.globalAlpha = 1; BUFX.globalCompositeOperation = 'source-over';
  BUFX.clearRect(0, 0, W, H);
  Bf(BUFX, t);
  ctx.save(); ctx.globalAlpha = K.ease.inOutSine(u); ctx.drawImage(BUF, 0, 0); ctx.restore();
  if (u < 0.5) Object.assign(ANCH, keep);
}
function labelAt(key) { return ANCH[key] || null; }

export default {
  style: 'story_road', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 220, bottom: 930 }, hookBias: 0.04,
  endRegion: { top: 220, bottom: 1130 }, endBias: 0.2,
  scrim: 0.38, vignette: 0.45, grain: 0.045,
};
