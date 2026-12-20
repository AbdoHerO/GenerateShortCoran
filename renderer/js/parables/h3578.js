// h3578 «إني لأعلم كلمة لو قالها ذهب عنه ما يجد، لو قال: أعوذ بالله من الشيطان، ذهب عنه ما يجد» (Sulayman ibn Surad;
// al-Bukhari 3282, Muslim 2610) : STORY EPISODE (a narrated event). The hadith, in its order: «ورجلان يستبان» · «فأحدهما احمر
// وجهه، وانتفخت أوداجه» · «فقال النبي ﷺ: «إني لأعلم كلمة لو قالها ذهب عنه ما يجد، لو قال: أعوذ بالله من الشيطان، ذهب عنه ما
// يجد»» · «فقالوا له: إن النبي ﷺ قال: «تعوذ بالله من الشيطان»» · «فقال: وهل بي جنون؟». HadeethEnc: «استبَّ وتشاتم رجلان …
// وقد احمرَّ وجه أحدهما، وانتفخت عروقه المحيطة بعنقه» · lesson «نقل النصيحة لمن لم يسمعها» · «التحذير من السباب».
// The film follows that order; the only additions are neutral staging (the town lane, its shops, the light, time passing):
//   0  cover: the quarrel at its peak in the lane: the man in blue points, his faceless head flushed red; the man in olive
//      raises his palm (the title over it)
//   1  hook + narrator line: the sky over the town, the camera comes down into the lane (no figure while the narrator speaks)
//   2  «رجلان يستبان،»  the two men face to face before the shops: pointing, raised palms, arms thrown wide, a raised fist,
//      a dismissive flick, leaning in. No blow, no push, no contact, no weapon.
//   3  «فأحدهما احمر وجهه،»  close on the man in blue: his head flushes red (a tint of the skin only: no features, no glow),
//      fists clenched at his sides, heavy breathing; the other man at the frame edge
//   4  «وانتفخت أوداجه،»  closer: the veins of his neck swell and throb (lines on the neck; the face stays blank)
//   5  «فقال النبي ﷺ: «إني لأعلم كلمة …»»  three NEUTRAL eye-level cutaways, no figure: a water jar on a bench by a wall (palm
//      shadows, a dove) · the quiet end of the lane (an awning in the wind, doves) · the water channel by the palm garden.
//      The words are captions at the top attached to no figure; no sun, no rays, no light from the sky.
//   6  «فقالوا له:» «إن النبي ﷺ قال: «تعوذ بالله من الشيطان»،»  two ordinary men walk up the lane to the angry man; one touches
//      his shoulder, he turns to them; they speak in turn with open hands (the caption sits over the two of them together:
//      it is THEIR report). They face the angry man (each other), never the camera or a frame edge.
//   7  «فقال: وهل بي جنون؟»  he flings his hand outward, chin up, steps back and turns his back, arms crossed (his caption
//      above him). The text does not say that his anger left him: the film does not show it either.
//   8  the two men turn to each other; the camera pulls back over the lane into the evening; the hadith pages.
// «الشيطان» is text only: nothing is drawn for it. The Prophet ﷺ is NEVER shown or implied: no figure, hand, seat, empty place
// or onlooker stands for him; Sulayman's sitting with him is not staged. Nothing for Allah. Faceless adult men only (no women,
// no children). No text here: every string comes from render_data.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX, CUR_T = 0;
const A = {}, ANCH = {};

// ------------------------------------------------------------------ characters (distinct, consistent looks)
const LK = {
  // the angry man: deep blue robe, cream turban, black beard
  A: { skin: '#b98a64', beard: '#1c1410', robe: '#3d5a8a', wrap: '#efe6d2', wrapStyle: 'turban', trousers: '#2c3448' },
  // the other man: olive robe, brown cloak, white head-cloth, brown beard
  B: { skin: '#b08460', beard: '#6a5240', robe: '#7d8442', robe2: '#5a4430', cloak: true, wrap: '#f6f1e4', wrapStyle: 'ghutra', trousers: '#4a4a30' },
  // the two men who tell him (ordinary men of the town): ochre robe and cap; maroon robe and turban
  M1: { skin: '#b4865f', beard: '#3a2c20', robe: '#a0703e', wrap: '#e8e0d0', wrapStyle: 'cap', trousers: '#5a4430' },
  M2: { skin: '#a87a58', beard: '#241a14', robe: '#8a3a2e', wrap: '#efe6d4', wrapStyle: 'turban', trousers: '#4a3428' },
};
const PASS = [
  { skin: '#b88a66', beard: '#3a2c22', robe: '#9c8a70', wrap: '#e8e0d0', wrapStyle: 'turban', trousers: '#5a4a3c', bundle: '#6e5a44' },
  { skin: '#b4865f', beard: '#2c241e', robe: '#6a7a8a', wrap: '#ddd6c6', wrapStyle: 'cap', trousers: '#3a4250' },
];
const RED = '#c8402a';

// ------------------------------------------------------------------ time of day
const BASEP = { top: '#3f72b6', mid: '#8fb4da', low: '#ecdcc0', hor: '#f6e2b8', sunA: 1, sunX: 0.8, sunH: 560, cloudA: 0.72, cw: 0.12,
  grade: '#fff0d8', gradeA: 0.1, rim: '#ffe2b0', rimA: 0.6, key: '#fff2d8', keyA: 0.18, dir: 1, hazeC: '#eadcc4', hazeA: 0.3, dust: 0.18,
  shadowA: 0.42, glowC: '#ffe0a8', glowA: 0.07, shadowL: 1.0, star: 0, night: 0, wall: 0 };
const T_ = (o) => ({ ...BASEP, ...o });
const TOD = {
  morning: T_({}),
  after: T_({ top: '#4170b2', mid: '#93b2d2', low: '#eed8b4', hor: '#f8d6a0', sunH: 470, cw: 0.22, grade: '#ffe8cc', gradeA: 0.12,
    rim: '#ffd8a4', rimA: 0.7, keyA: 0.2, dust: 0.22, glowA: 0.09, shadowL: 1.15 }),
  golden: T_({ top: '#465c9a', mid: '#bc98a6', low: '#ffb884', hor: '#ffd49a', sunX: 0.8, sunH: 170, cloudA: 0.75, cw: 0.8, grade: '#ffcf9c', gradeA: 0.2,
    rim: '#ffb46c', rimA: 0.92, key: '#ffd6a8', keyA: 0.18, hazeC: '#f2b890', hazeA: 0.45, dust: 0.32, shadowA: 0.36, glowC: '#ffb060', glowA: 0.22, shadowL: 1.8 }),
  sunset: T_({ top: '#2e3a6e', mid: '#8a6a86', low: '#f09a7a', hor: '#ffa868', sunX: 0.8, sunH: 20, sunA: 0.6, cloudA: 0.8, cw: 0.95, grade: '#e6a68a', gradeA: 0.3,
    rim: '#ff9e64', rimA: 0.7, key: '#ffb880', keyA: 0.14, hazeC: '#d6a890', hazeA: 0.4, dust: 0.1, shadowA: 0.3, glowC: '#ff9a58', glowA: 0.2, shadowL: 0.9, night: 0.25 }),
  dusk: T_({ top: '#151d3e', mid: '#3c3c6c', low: '#8c627a', hor: '#c27c6a', sunA: 0, sunH: -60, cloudA: 0.45, cw: 0.9, grade: '#8a94c4', gradeA: 0.4,
    rim: '#ffb070', rimA: 0.4, key: '#ffc890', keyA: 0.08, hazeC: '#6c6c92', hazeA: 0.35, dust: 0.02, shadowA: 0.24, glowA: 0.05, shadowL: 0.2, star: 0.7, night: 1 }),
};
function todAt(t) {
  return K.palAt(t, [[0, TOD.morning], [30, TOD.morning], [40, TOD.after], [50, TOD.after], [56, TOD.golden], [63, TOD.sunset], [70, TOD.dusk]]);
}

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const REST = [[-0.02, -0.5], [0.02, -0.49]], CHEST = [0.065, -0.66], CROSS = [[0.1, -0.665], [0.095, -0.615]];
const breathe = (t, ph = 0) => 0.006 * Math.sin(t * 1.9 + ph);
function turn(t, a, from, to, d = 0.3) {
  if (t <= a) return from; if (t >= a + d) return to;
  const u = (t - a) / d, f = K.lerp(from, to, (1 - Math.cos(Math.PI * u)) / 2);
  return Math.sign(f || to) * Math.max(0.14, Math.abs(f));
}
function camA(ctx, X, z, sy, Y = GY) { return { x: X, y: 0, z, hy: sy - Y * z, cx: W / 2, ctx }; }
function light(P) {
  return { dir: P.dir, rim: P.rim, rimA: P.rimA, key: P.key, keyA: P.keyA, amb: P.night > 0.3 ? '#2a3058' : '#2a2436', ambA: 0.05 + 0.12 * P.night, shadow: '#24182a', tex: 0.12 };
}
function castShadow(ctx, sx, sy, s, P, al = 1) {
  const L = P.shadowL;
  if (L <= 0.05) return;
  ctx.save(); ctx.globalAlpha = 0.2 * Math.min(1, L) * al;
  ctx.translate(sx, sy); ctx.transform(1, 0, -P.dir * L * 0.9, 0.12, 0, 0);
  ctx.drawImage(K.glowSprite('#1a0e06'), -s * 0.16, -s * 1.0, s * 0.32, s * 1.0);
  ctx.restore();
}
function toLocal(a, X, Y) { const s = MH * (a.sc || 1), f = Math.sign(a.facing) || 1; return [((X - a.X) / s) * f, (Y - a.Y) / s]; }
// the veins of the neck (head-local coordinates of the rig: the neck runs below the head centre; the face stays blank)
function neckVeins(ctx, a, k, t) {
  const P = a.pose, hc = P._hc;
  if (!hc || k <= 0.01 || a.s < 500) return;
  const s = a.s, f = Math.sign(a.facing) || 1, tl = (P.headTilt || 0) + (P.lean || 0) * 0.4, c = Math.cos(tl), sn = Math.sin(tl);
  const L = (x, y) => { const lx = hc[0] + x * c - y * sn, ly = hc[1] + x * sn + y * c; return [a.sx + f * lx * s, a.sy + ly * s]; };
  const th = 0.75 + 0.25 * Math.sin(t * 8.4) + 0.15 * Math.sin(t * 16.8 + 1);
  ctx.save(); ctx.lineCap = 'round';
  for (const [pts, w] of [[[[-0.019, 0.036], [-0.023, 0.058], [-0.018, 0.088]], 0.0075], [[[-0.012, 0.066], [-0.006, 0.076], [-0.004, 0.09]], 0.006]]) {
    const p = pts.map(([x, y]) => L(x, y));
    ctx.strokeStyle = K.rgba('#7a2014', 0.42 * k); ctx.lineWidth = Math.max(1.5, w * s * th);
    ctx.beginPath(); ctx.moveTo(p[0][0], p[0][1]); ctx.quadraticCurveTo(p[1][0], p[1][1], p[2][0], p[2][1]); ctx.stroke();
    ctx.strokeStyle = K.rgba('#f0a080', 0.25 * k); ctx.lineWidth = Math.max(1, w * s * th * 0.35);
    ctx.beginPath(); ctx.moveTo(p[0][0] - f * w * s * 0.25, p[0][1]); ctx.quadraticCurveTo(p[1][0] - f * w * s * 0.25, p[1][1], p[2][0] - f * w * s * 0.25, p[2][1]); ctx.stroke();
  }
  ctx.restore();
}
function man(ctx, cam, a, P) {
  const [x, y, z] = K.proj(cam, a.X, a.Y, 1), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  a.sx = x; a.sy = y; a.s = s;
  if (x < -s || x > W + s || al <= 0.01) return a;
  if (a.pose.mode === 'stand') castShadow(ctx, x, y, s, P, al);
  const look = a.red > 0.005 ? { ...a.look, skin: K.mix(a.look.skin, RED, 0.62 * a.red) } : a.look;
  K.figure(ctx, x, y, s, a.facing, a.pose, look, light(P), { shadowA: P.shadowA * al, alpha: al });
  if (a.veins) neckVeins(ctx, a, a.veins, CUR_T);
  return a;
}
const walk = (a, dist, lean = 0.05) => { a.pose = K.walkPose(dist / (MH * (a.sc || 1)), { lean }); return a; };
const stepPose = (u, lean = 0.03) => K.walkPose(u * 0.31, { lean, stride: 0.5 });
const actorItem = (cam, P, a) => ({ Y: a.Y, f: () => man(cam.ctx, cam, a, P) });

// ------------------------------------------------------------------ painting (setup)
function paintClouds() {
  const base = K.paintSky({ w: 2160, h: 900, seed: 83, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.2, y1: 0.85, cover: 0.34, col: '#c9cfdc', lit: '#ffffff', litBottom: 0.75, sx: 640, sy: 70, flat: false } });
  return [base, K.tint(base, '#ff9c70', 0.6, { lift: '#ff8a70', liftA: 0.14 })];
}
function paintFar() {
  const r1 = K.paintRidge({ w: 2600, h: 640, seed: 41, top: 270, amp: 150, cells: 3, oct: 5, stops: [[0, '#b4907e'], [0.5, '#9e786a'], [1, '#8a665a']], paint: 0.7, rim: { col: '#ffe8d0', a: 0.35, w: 2 },
    deco: (x, ry) => { for (let i = 0; i < 200; i++) { const u = K.rnd(i, 31) * 2600, y = ry(u) + 10 + K.rnd(i, 32) * 300; x.strokeStyle = K.rgba(K.rnd(i, 33) > 0.5 ? '#6a4a40' : '#d8b0a0', 0.25); x.lineWidth = 2; x.beginPath(); x.moveTo(u, y); x.lineTo(u + 20 + K.rnd(i, 34) * 40, y + 30 + K.rnd(i, 35) * 60); x.stroke(); } } });
  A.far1 = { variants: [r1.c], p: 0.05, x0: -1300, y0: -660, tile: true };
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
// the town far behind the lane: flat roofs and palm groves (tiles)
const OW = 3000, OH = 720, OP = 0.3;
function paintTown() {
  const [c, x] = K.mk(OW, OH), base = 640;
  for (let i = 0; i < 60; i++) {
    const u = K.rnd(i, 41) * OW, hh = 160 + K.rnd(i, 42) * 120;
    for (const ox of [0, OW, -OW]) palmShape(x, u + ox, base - 120 - K.rnd(i, 43) * 80, hh, (K.rnd(i, 44) - 0.5) * 40, K.shade('#4e6a3a', (K.rnd(i, 45) - 0.5) * 0.25), '#6a5a44');
  }
  const houses = [];
  for (let i = 0; i < 110; i++) {
    const cl = Math.floor(K.rnd(i, 51) * 7), u = (cl + 0.5) * (OW / 7) + (K.rnd(i, 52) - 0.5) * 420;
    houses.push({ u, y: base - 40 - K.rnd(i, 53) * 130, w: 34 + K.rnd(i, 54) * 56, h: 24 + K.rnd(i, 55) * 34, col: ['#d6b48a', '#c8a47a', '#e0c49a', '#bf9a70'][i % 4], i });
  }
  houses.sort((p, q) => p.y - q.y);
  for (const hs of houses) for (const ox of [0, OW, -OW]) {
    const { u, y, w, h, col } = hs, X = u + ox;
    x.fillStyle = K.shade(col, -0.22); x.fillRect(X + w * 0.5, y - h, w * 0.22, h + 3);
    x.fillStyle = col; x.fillRect(X - w * 0.5, y - h, w, h + 3);
    x.fillStyle = K.shade(col, 0.12); x.fillRect(X - w * 0.5 - 1, y - h - 3, w + 2, 4);
    x.fillStyle = '#4a3424'; x.fillRect(X - 3, y - h * 0.5, 5, 7);
  }
  for (let i = 0; i < 40; i++) {
    const u = K.rnd(i, 61) * OW, hh = 200 + K.rnd(i, 62) * 140;
    for (const ox of [0, OW, -OW]) palmShape(x, u + ox, base + 40, hh, (K.rnd(i, 63) - 0.5) * 50, K.shade('#55743e', (K.rnd(i, 64) - 0.5) * 0.25), '#76644a');
  }
  const g = x.createLinearGradient(0, 300, 0, OH); g.addColorStop(0, 'rgba(240,220,190,0)'); g.addColorStop(1, 'rgba(240,220,190,0.28)');
  x.globalCompositeOperation = 'source-atop'; x.fillStyle = g; x.fillRect(0, 0, OW, OH);
  A.town = { variants: [c], p: OP, x0: -1500, y0: 190 - OH, tile: true };
}
// the lane (world X -2400 .. 3000): houses, shop fronts, the plain corner wall with its bench, the low wall of the palm garden
const RW = { X0: -2400, X1: 3000, top: 760 };
const HOUSES = [
  [-2400, 300, 262, 'house'], [-2100, 360, 300, 'house'], [-1740, 480, 236, 'corner'], [-1260, 280, 322, 'house'],
  [-980, 240, 272, 'house'], [-740, 300, 300, 'shop'], [-440, 262, 330, 'house'], [-180, 360, 284, 'shop'],
  [180, 282, 312, 'house'], [460, 320, 290, 'shop'], [780, 262, 332, 'house'], [1040, 340, 282, 'shop'],
  [1380, 300, 300, 'house'], [1680, 1320, 150, 'garden'],
];
const SHOPS = [];      // {X0, X1} shop openings (world): awning + goods drawn per frame
const BENCH = { X0: -1660, X1: -1380, h: 46 };
const CORNER = { X0: -1740, X1: -1260, h: 236 };
function paintRow() {
  const pad = 20, w = RW.X1 - RW.X0, top = RW.top;
  const [c, x] = K.mk((w + 2 * pad) * PS, (top + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, top * PS);
  const L = (X) => X - RW.X0;
  for (let i = 0; i < 22; i++) palmShape(x, 60 + i * 250 + K.rnd(i, 71) * 90, -150, 380 + K.rnd(i, 72) * 140, (K.rnd(i, 73) - 0.5) * 70, K.shade('#55783c', (K.rnd(i, 74) - 0.5) * 0.2), '#7a6448');
  for (let i = 0; i < 12; i++) palmShape(x, L(1720) + i * 110 + K.rnd(i, 75) * 60, -40, 360 + K.rnd(i, 76) * 160, (K.rnd(i, 77) - 0.5) * 80, K.shade('#4f7238', (K.rnd(i, 78) - 0.5) * 0.25), '#76604a');
  HOUSES.forEach(([X, bw, bh, kind], i) => {
    const col = kind === 'garden' ? '#cdab82' : kind === 'corner' ? '#d6b68e' : ['#d8b88c', '#cba47c', '#e0c49c', '#c49c72'][i % 4], x0 = L(X);
    x.fillStyle = col; x.fillRect(x0, -bh, bw, bh);
    for (let k = 0; k < (bw * bh) / 220; k++) K.dab(x, x0 + K.rnd(k + i * 991, 83) * bw, -K.rnd(k + i * 991, 84) * bh, 16 + K.rnd(k, 85) * 50, 3 + K.rnd(k, 86) * 6, (K.rnd(k, 87) - 0.5) * 0.3, K.shade(col, (K.rnd(k + i, 88) - 0.5) * 0.16), 0.3, k + i * 3000, 3);
    // mud-brick patches showing through the plaster
    for (let p = 0; p < (kind === 'garden' ? 6 : 2); p++) {
      const px = x0 + 20 + K.rnd(p + i * 13, 89) * (bw - 90), py = -20 - K.rnd(p + i * 13, 90) * (bh - 60), pw = 40 + K.rnd(p, 91) * 50, ph = 22 + K.rnd(p, 92) * 22;
      x.save(); x.beginPath(); x.ellipse(px + pw / 2, py, pw / 2, ph / 2, 0, 0, K.TAU); x.clip();
      x.fillStyle = K.shade(col, -0.12); x.fillRect(px, py - ph, pw, ph * 2);
      x.strokeStyle = K.rgba(K.shade(col, -0.4), 0.5); x.lineWidth = 1.3;
      for (let r = 0; r < 5; r++) { const yy = py - ph / 2 + r * 10; x.beginPath(); x.moveTo(px, yy); x.lineTo(px + pw, yy); x.stroke(); for (let b = 0; b < 5; b++) { const xx = px + ((b + (r % 2) * 0.5) * pw) / 4; x.beginPath(); x.moveTo(xx, yy); x.lineTo(xx, yy + 10); x.stroke(); } }
      x.restore();
    }
    x.fillStyle = K.shade(col, 0.1); x.fillRect(x0 - 4, -bh - 12, bw + 8, 14);
    if (kind !== 'garden') { x.fillStyle = '#5a3e26'; for (let u = x0 + 14; u < x0 + bw - 8; u += 34) x.fillRect(u, -bh + 8, 10, 8); }
    const ao = x.createLinearGradient(0, -50, 0, 0); ao.addColorStop(0, 'rgba(42,22,10,0)'); ao.addColorStop(1, 'rgba(42,22,10,0.28)');
    x.fillStyle = ao; x.fillRect(x0, -50, bw, 50);
    if (kind === 'house') {
      const dx = x0 + bw * (0.3 + 0.4 * K.rnd(i, 93));
      x.fillStyle = '#3a2618'; x.beginPath(); x.roundRect(dx - 32, -162, 64, 162, [30, 30, 0, 0]); x.fill();
      x.fillStyle = ['#7a5434', '#5e6e6a', '#6a4a30'][i % 3]; x.beginPath(); x.roundRect(dx - 27, -156, 54, 156, [26, 26, 0, 0]); x.fill();
      x.strokeStyle = 'rgba(0,0,0,0.25)'; x.lineWidth = 1.6; for (const u of [-13, 0, 13]) { x.beginPath(); x.moveTo(dx + u, -150); x.lineTo(dx + u, 0); x.stroke(); }
      x.fillStyle = '#3a2a1c'; x.beginPath(); x.arc(dx + 16, -80, 3, 0, K.TAU); x.fill();
      x.fillStyle = K.shade(col, -0.22); x.fillRect(dx - 40, -4, 80, 6);
      if (bh > 290) { const wx = x0 + (dx - x0 > bw / 2 ? bw * 0.22 : bw * 0.72); x.fillStyle = '#3a2618'; x.fillRect(wx - 18, -bh + 60, 36, 42); x.strokeStyle = '#8a6440'; x.lineWidth = 3; for (let q = 1; q < 4; q++) { x.beginPath(); x.moveTo(wx - 18 + q * 9, -bh + 60); x.lineTo(wx - 18 + q * 9, -bh + 102); x.stroke(); } }
    } else if (kind === 'shop') {
      const o0 = x0 + bw * 0.16, o1 = x0 + bw * 0.84;
      SHOPS.push({ X0: X + bw * 0.12, X1: X + bw * 0.88, i });
      x.fillStyle = '#2e1e12'; x.fillRect(o0, -150, o1 - o0, 150);
      const ig = x.createLinearGradient(0, -150, 0, 0); ig.addColorStop(0, 'rgba(90,60,36,0.0)'); ig.addColorStop(1, 'rgba(90,60,36,0.5)'); x.fillStyle = ig; x.fillRect(o0, -150, o1 - o0, 150);
      x.fillStyle = '#6a4a2e'; for (const yy of [-112, -70]) x.fillRect(o0 + 6, yy, o1 - o0 - 12, 6);
      for (let k = 0; k < 9; k++) { const px = o0 + 16 + k * ((o1 - o0 - 32) / 8), yy = k % 2 ? -112 : -70; x.fillStyle = ['#a0603a', '#8a5a3a', '#b07a4a'][k % 3]; x.beginPath(); x.ellipse(px, yy - 12, 9, 13, 0, 0, K.TAU); x.fill(); x.fillRect(px - 4, yy - 30, 8, 8); }
      x.fillStyle = '#5a3a22'; x.fillRect(o0 - 10, -162, o1 - o0 + 20, 14);
    } else if (kind === 'corner') {
      // the bench of packed earth (mastaba), a small niche, a wooden peg with a coil of rope
      const b0 = L(BENCH.X0), b1 = L(BENCH.X1);
      x.fillStyle = K.shade(col, -0.1); x.beginPath(); x.roundRect(b0, -BENCH.h, b1 - b0, BENCH.h, [6, 6, 0, 0]); x.fill();
      x.fillStyle = K.shade(col, 0.1); x.fillRect(b0, -BENCH.h, b1 - b0, 6);
      x.fillStyle = 'rgba(40,20,8,0.22)'; x.fillRect(b0, -8, b1 - b0, 8);
      const nx = L(-1350); x.fillStyle = K.shade(col, -0.32); x.beginPath(); x.moveTo(nx - 18, -130); x.lineTo(nx - 18, -160); x.arc(nx, -160, 18, Math.PI, 0); x.lineTo(nx + 18, -130); x.closePath(); x.fill();
      x.fillStyle = '#8a5a34'; x.beginPath(); x.ellipse(nx, -136, 11, 5, 0, 0, K.TAU); x.fill(); x.beginPath(); x.ellipse(nx, -146, 8, 10, 0, 0, K.TAU); x.fill();
      const px = L(-1590); x.fillStyle = '#5a3a22'; x.fillRect(px - 4, -176, 22, 7);
      x.strokeStyle = '#a8865a'; x.lineWidth = 3; for (let r = 0; r < 4; r++) { x.beginPath(); x.ellipse(px + 4, -150 + r * 2, 14 - r, 22 - r * 2, 0, 0, K.TAU); x.stroke(); }
    } else if (kind === 'garden') {
      // the low wall of the palm garden, with a gate
      x.fillStyle = '#3a2618'; x.beginPath(); x.roundRect(L(2600) - 30, -128, 60, 128, [24, 24, 0, 0]); x.fill();
      x.fillStyle = '#6a5032'; x.fillRect(L(2600) - 24, -110, 48, 110);
    }
    x.fillStyle = 'rgba(20,12,6,0.16)'; x.fillRect(x0 + bw - 16, -bh, 16, bh);
  });
  return { c, X0: RW.X0 - pad, Y0: FB - top, w: w + 2 * pad, h: top + 6 };
}
const GW = 2400;
function paintEarth() {
  const Hc = 560, [c, x] = K.mk(GW, Hc);
  const g = x.createLinearGradient(0, 0, 0, Hc); g.addColorStop(0, '#d2b68c'); g.addColorStop(1, '#a88c62');
  x.fillStyle = g; x.fillRect(0, 0, GW, Hc);
  for (let i = 0; i < 1000; i++) {
    const cx = K.rnd(i, 91) * GW, cy = Math.pow(K.rnd(i, 92), 0.9) * Hc, L = (20 + K.rnd(i, 93) * 70) * (0.6 + cy / 400);
    for (const ox of [-GW, 0, GW]) K.dab(x, cx + ox, cy, L, 3 + cy / 140, 0, K.shade('#c4a87c', (K.rnd(i, 94) - 0.5) * 0.24), 0.25, i + 6100, 3);
  }
  const py = GY - FB + 4;
  x.fillStyle = 'rgba(236,214,172,0.16)'; x.fillRect(0, py - 30, GW, 60);
  for (let i = 0; i < 300; i++) { const cx = K.rnd(i, 95) * GW, cy = K.rnd(i, 96) * Hc, r = (1.5 + K.rnd(i, 97) * 3) * (0.6 + cy / 300); x.fillStyle = K.rgba('#5a4026', 0.2); x.beginPath(); x.ellipse(cx, cy, r * 1.3, r * 0.6, 0, 0, K.TAU); x.fill(); x.fillStyle = K.shade('#c8ae84', (K.rnd(i, 98) - 0.5) * 0.3); x.beginPath(); x.ellipse(cx, cy - r * 0.2, r * 1.1, r * 0.55, 0, 0, K.TAU); x.fill(); }
  return c;
}
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H);
  A.clouds = paintClouds();
  paintFar(); paintTown();
  A.row = paintRow(); A.earth = paintEarth();
}

// ------------------------------------------------------------------ sky, finish
function sky(ctx, cam, t, P, o) {
  const hz = cam.hy - 40 * cam.z, g = ctx.createLinearGradient(0, hz - 1500, 0, hz + 30);
  g.addColorStop(0, P.top); g.addColorStop(0.45, P.mid); g.addColorStop(0.82, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  if (P.star > 0.02) K.stars(ctx, t, { n: 160, y0: 0, y1: Math.max(10, hz - 500), a: P.star, seed: 29 });
  // the sun only where a shot asks for it (never under the Prophet's words)
  if (o.sun && P.sunA > 0.01) { const sx = P.sunX * W - cam.x * 0.02, sy = hz - P.sunH - 300; K.glow(ctx, sx, sy, 520, P.glowC, 0.3 * P.sunA); K.sun(ctx, sx, sy, 30, P.sunA, { col: '#fff3d6', halo: P.glowC }); }
  const y = hz - 1550, drift = -(t * 9 + cam.x * 0.03);
  for (const [i, a] of [[0, 1 - P.cw], [1, P.cw]]) {
    if (a * P.cloudA < 0.01) continue;
    ctx.save(); ctx.globalAlpha = Math.min(1, a) * P.cloudA;
    const c = A.clouds[i], cw = c.width;
    for (let x = ((drift % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(c, x, y, cw, c.height);
    ctx.restore();
  }
}
function finish(ctx, cam, t, P, o) {
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.gradeA; ctx.fillStyle = P.grade; ctx.fillRect(0, 0, W, H); ctx.restore();
  if (o.sun && P.glowA > 0) K.glow(ctx, P.sunX * W, cam.hy - 40 * cam.z - P.sunH - 300, 1300, P.glowC, P.glowA, 'lighter', 0.55);
  if (P.dust > 0.02) K.motes(ctx, t, { n: 24, y0: 500, y1: 1700, col: '#ffe8bf', a: P.dust, r: [1.2, 3], rise: 8, seed: 97 });
}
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

// ------------------------------------------------------------------ props (drawn per frame)
const AWN = [['#b8432e', '#efe2c4'], ['#2f5f7a', '#efe6d0'], ['#6a7a3a', '#f0e4c4'], ['#8a5a8a', '#efe4d2']];
// a striped awning over a shop front, its valance waving in the wind; poles to the ground
function awning(ctx, cam, t, S, k) {
  const z = cam.z, [x0, yb] = K.proj(cam, S.X0, FB + 26, 1), [x1] = K.proj(cam, S.X1, FB + 26, 1);
  if (x1 < -40 || x0 > W + 40) return;
  const yTop = K.proj(cam, 0, FB - 218, 1)[1], yBot = K.proj(cam, 0, FB + 26 - 186, 1)[1], [c1, c2] = AWN[k % AWN.length];
  const bil = 3 * Math.sin(t * 1.3 + k) * z, n = Math.max(4, Math.round((S.X1 - S.X0) / 36));
  ctx.strokeStyle = '#5a3e26'; ctx.lineWidth = Math.max(2, 5 * z);
  for (const px of [x0 + 3 * z, x1 - 3 * z]) { ctx.beginPath(); ctx.moveTo(px, yb); ctx.lineTo(px, yBot + bil); ctx.stroke(); }
  for (let i = 0; i < n; i++) {
    const u0 = i / n, u1 = (i + 1) / n, a0 = K.lerp(x0, x1, u0), a1 = K.lerp(x0, x1, u1);
    ctx.fillStyle = i % 2 ? c2 : c1;
    ctx.beginPath(); ctx.moveTo(a0 + (x1 - x0) * 0.02 * (0.5 - u0), yTop); ctx.lineTo(a1 + (x1 - x0) * 0.02 * (0.5 - u1), yTop);
    const d1 = 18 * z + 6 * z * Math.sin(t * 2.4 + i * 0.9 + k), d0 = 18 * z + 6 * z * Math.sin(t * 2.4 + (i - 1) * 0.9 + k);
    ctx.lineTo(a1, yBot + bil); ctx.quadraticCurveTo((a0 + a1) / 2, yBot + bil + Math.max(d0, d1) * 1.4, a0, yBot + bil); ctx.closePath(); ctx.fill();
  }
  const sh = ctx.createLinearGradient(0, yTop, 0, yBot + 30 * z); sh.addColorStop(0, 'rgba(255,240,210,0.18)'); sh.addColorStop(1, 'rgba(40,20,10,0.22)');
  ctx.fillStyle = sh; ctx.fillRect(x0, yTop, x1 - x0, yBot - yTop + bil);
  ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#1a0e06'), x0, yb - 26 * z, x1 - x0, 40 * z); ctx.restore();
}
function basket(ctx, x, y, r, fill) {
  ctx.fillStyle = '#8a6236'; ctx.beginPath(); ctx.moveTo(x - r, y - r * 0.5); ctx.lineTo(x + r, y - r * 0.5); ctx.lineTo(x + r * 0.78, y); ctx.lineTo(x - r * 0.78, y); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(40,24,10,0.35)'; ctx.lineWidth = Math.max(1, r * 0.06); for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(x - r + k * r * 0.05, y - r * 0.5 + k * r * 0.12); ctx.lineTo(x + r - k * r * 0.05, y - r * 0.5 + k * r * 0.12); ctx.stroke(); }
  ctx.fillStyle = fill; ctx.beginPath(); ctx.ellipse(x, y - r * 0.5, r * 0.96, r * 0.32, 0, Math.PI, 0); ctx.fill();
  ctx.fillStyle = 'rgba(255,240,200,0.25)'; for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.arc(x - r * 0.6 + k * r * 0.3, y - r * 0.62 - (k % 2) * r * 0.08, r * 0.07, 0, K.TAU); ctx.fill(); }
}
function goods(ctx, cam, t, S, k) {
  const z = cam.z, [x0, y] = K.proj(cam, S.X0 + 14, FB + 22, 1), [x1] = K.proj(cam, S.X1 - 14, FB + 22, 1);
  if (x1 < -40 || x0 > W + 40) return;
  const th = 44 * z;
  ctx.fillStyle = '#6a4a2c'; ctx.fillRect(x0, y - th, x1 - x0, 8 * z); ctx.fillRect(x0 + 6 * z, y - th, 6 * z, th); ctx.fillRect(x1 - 12 * z, y - th, 6 * z, th);
  const fills = ['#5a2412', '#d8b24a', '#7a3a1a', '#c8c0a0'], n = Math.max(2, Math.round((x1 - x0) / (70 * z)));
  for (let i = 0; i < n; i++) basket(ctx, K.lerp(x0 + 32 * z, x1 - 32 * z, n > 1 ? i / (n - 1) : 0.5), y - th, 28 * z, fills[(i + k) % fills.length]);
}
// the big water jar on the bench by the corner wall, a cup on its wooden lid
function jarCorner(ctx, cam, t) {
  const z = cam.z, [x, y] = K.proj(cam, -1525, FB - BENCH.h + 6, 1);
  if (x < -300 || x > W + 300) return;
  const r = 50 * z, h = 120 * z;
  ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#1a0e06'), x - r * 1.4, y - 8 * z, r * 2.8, 18 * z); ctx.restore();
  const g = ctx.createLinearGradient(x - r, 0, x + r, 0); g.addColorStop(0, '#8a4a28'); g.addColorStop(0.45, '#c47a46'); g.addColorStop(1, '#6a3a20');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - r * 0.42, y); ctx.bezierCurveTo(x - r * 1.25, y - h * 0.25, x - r * 1.1, y - h * 0.78, x - r * 0.42, y - h * 0.9);
  ctx.lineTo(x + r * 0.42, y - h * 0.9); ctx.bezierCurveTo(x + r * 1.1, y - h * 0.78, x + r * 1.25, y - h * 0.25, x + r * 0.42, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#9a5a34'; ctx.fillRect(x - r * 0.46, y - h, r * 0.92, h * 0.12);
  ctx.fillStyle = 'rgba(255,230,190,0.22)'; ctx.beginPath(); ctx.ellipse(x - r * 0.45, y - h * 0.5, r * 0.12, h * 0.25, 0.1, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#6a4a2c'; ctx.beginPath(); ctx.ellipse(x, y - h, r * 0.62, r * 0.14, 0, 0, K.TAU); ctx.fill();
  // the cup on the lid
  ctx.fillStyle = '#a8a29a'; ctx.beginPath(); ctx.moveTo(x + r * 0.05, y - h - 2 * z); ctx.lineTo(x + r * 0.4, y - h - 2 * z); ctx.lineTo(x + r * 0.36, y - h - 26 * z); ctx.lineTo(x + r * 0.09, y - h - 26 * z); ctx.closePath(); ctx.fill();
  // a small pot beside it
  const [px] = K.proj(cam, -1430, 0, 1);
  ctx.fillStyle = '#a05c34'; ctx.beginPath(); ctx.ellipse(px, y - 22 * z, 24 * z, 22 * z, 0, 0, K.TAU); ctx.fill(); ctx.fillRect(px - 10 * z, y - 50 * z, 20 * z, 10 * z);
}
// palm-frond shadows moving on the corner wall (two fronds: a curved rib with its leaflets; soft, no fan of rays)
function frondShadow(ctx, bx, by, L, ang, sw) {
  for (let k = 1; k <= 26; k++) {
    const u = k / 26, a = ang + sw + 0.55 * u, px = bx + Math.cos(ang + sw + 0.28 * u) * L * u, py = by + Math.sin(ang + sw + 0.28 * u) * L * u;
    for (const sd of [-1, 1]) {
      const la = a + sd * (1.05 - 0.35 * u) + 0.25, ll = L * 0.2 * (1 - 0.55 * u);
      ctx.save(); ctx.translate(px, py); ctx.rotate(la); ctx.beginPath(); ctx.ellipse(ll / 2, 0, ll / 2, Math.max(1.5, L * 0.012), 0, 0, K.TAU); ctx.fill(); ctx.restore();
    }
  }
  ctx.lineWidth = Math.max(1.5, L * 0.008); ctx.beginPath(); ctx.moveTo(bx, by);
  for (let k = 1; k <= 26; k++) { const u = k / 26; ctx.lineTo(bx + Math.cos(ang + sw + 0.28 * u) * L * u, by + Math.sin(ang + sw + 0.28 * u) * L * u); }
  ctx.stroke();
}
function wallShadows(ctx, cam, t, P) {
  const [x0, yT] = K.proj(cam, CORNER.X0, FB - CORNER.h, 1), [x1, yB] = K.proj(cam, CORNER.X1, FB, 1);
  if (x1 < 0 || x0 > W) return;
  ctx.save(); ctx.beginPath(); ctx.rect(x0, yT, x1 - x0, yB - yT); ctx.clip();
  ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = 0.3 * Math.min(1, P.shadowL);
  ctx.fillStyle = '#7a5a4a'; ctx.strokeStyle = '#7a5a4a';
  const [ax, ay] = K.proj(cam, -1800, FB - 250, 1), [bx, by] = K.proj(cam, -1150, FB - 270, 1);
  frondShadow(ctx, ax, ay, 300 * cam.z, 0.25, 0.05 * Math.sin(t * 0.8) + 0.02 * Math.sin(t * 2.3));
  frondShadow(ctx, bx, by, 260 * cam.z, Math.PI - 0.15, -0.05 * Math.sin(t * 0.7 + 1) - 0.02 * Math.sin(t * 1.9));
  ctx.restore();
}
function dove(ctx, x, y, s, f, peck, fly, t, i) {
  ctx.save(); ctx.translate(x, y); ctx.scale(f, 1);
  if (!fly) { ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), -s * 0.7, -s * 0.12, s * 1.4, s * 0.24); ctx.globalAlpha = 1; }
  ctx.fillStyle = '#8c8a94'; ctx.beginPath(); ctx.ellipse(0, -s * 0.45, s * 0.55, s * 0.32, -0.15, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#6a6874'; ctx.beginPath(); ctx.moveTo(-s * 0.45, -s * 0.5); ctx.lineTo(-s * 0.95, -s * 0.42); ctx.lineTo(-s * 0.5, -s * 0.32); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#7a7884'; ctx.beginPath(); ctx.arc(s * 0.48, -s * 0.72 + peck * s * 0.42, s * 0.17, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#d88a5a'; ctx.beginPath(); ctx.moveTo(s * 0.62, -s * 0.72 + peck * s * 0.42); ctx.lineTo(s * 0.76, -s * 0.68 + peck * s * 0.42); ctx.lineTo(s * 0.62, -s * 0.66 + peck * s * 0.42); ctx.closePath(); ctx.fill();
  if (fly) { const fl = Math.sin(t * 22 + i); ctx.fillStyle = '#a4a2ae'; ctx.beginPath(); ctx.moveTo(-s * 0.1, -s * 0.55); ctx.lineTo(-s * 0.3, -s * (0.55 + 0.6 * fl)); ctx.lineTo(s * 0.25, -s * 0.55); ctx.closePath(); ctx.fill(); }
  else { ctx.fillStyle = '#a4a2ae'; ctx.beginPath(); ctx.ellipse(-s * 0.05, -s * 0.52, s * 0.34, s * 0.16, -0.2, 0, K.TAU); ctx.fill(); }
  if (!fly) { ctx.strokeStyle = '#c87a5a'; ctx.lineWidth = Math.max(1, s * 0.05); ctx.beginPath(); ctx.moveTo(0, -s * 0.15); ctx.lineTo(-s * 0.04, 0); ctx.moveTo(s * 0.1, -s * 0.15); ctx.lineTo(s * 0.12, 0); ctx.stroke(); }
  ctx.restore();
}
// a dove walking along the bench, pecking; a second one lands at t1
function benchDoves(ctx, cam, t) {
  const yb = FB - BENCH.h + 4;
  for (let i = 0; i < 2; i++) {
    let X = i ? -1420 - 30 * Math.sin(t * 0.4) : -1600 + ((t * 22) % 160), Y = yb, f = i ? -1 : 1, lift = 0, fly = false;
    if (i === 1) { const land = K.clamp((t - 21.4) / 0.9); if (land < 1) { fly = true; X += (1 - land) * 260; lift = (1 - land) * 220; } }
    const [x, y, z] = K.proj(cam, X, Y, 1), s = 28 * z, pk = fly ? 0 : Math.pow(Math.max(0, Math.sin(t * 3.1 + i * 1.9)), 4);
    if (x < -60 || x > W + 60) continue;
    dove(ctx, x, y - lift * z, s, f, pk, fly, t, i);
  }
}
// a few doves fly across the quiet lane
function flyingDoves(ctx, cam, t, t0) {
  for (let i = 0; i < 5; i++) {
    const u = t - t0 - i * 0.18; if (u < 0 || u > 3.2) continue;
    const X = 1500 - u * 420 - i * 40, Yw = FB - 180 - u * 70 - 30 * Math.sin(u * 3 + i) - (i % 2) * 40;
    const [x, y, z] = K.proj(cam, X, Yw, 1);
    dove(ctx, x, y, 26 * z, -1, 0, true, t, i);
  }
}
// baskets hanging from the awning rail of the quiet shop, swinging a little
function hanging(ctx, cam, t, S) {
  const z = cam.z, yBot = K.proj(cam, 0, FB + 26 - 186, 1)[1];
  for (let i = 0; i < 3; i++) {
    const X = K.lerp(S.X0 + 50, S.X1 - 50, i / 2), [x] = K.proj(cam, X, 0, 1), a = 0.08 * Math.sin(t * 1.6 + i * 1.3), L = (50 + 14 * i) * z;
    if (x < -60 || x > W + 60) continue;
    const ex = x + Math.sin(a) * L, ey = yBot + 14 * z + Math.cos(a) * L;
    ctx.strokeStyle = '#4a3420'; ctx.lineWidth = Math.max(1, 2 * z); ctx.beginPath(); ctx.moveTo(x, yBot + 14 * z); ctx.lineTo(ex, ey); ctx.stroke();
    ctx.save(); ctx.translate(ex, ey); ctx.rotate(a);
    ctx.fillStyle = ['#a8844e', '#8a6a3e', '#b89a62'][i]; ctx.beginPath(); ctx.ellipse(0, 18 * z, 22 * z, 20 * z, 0, 0, K.TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(60,36,14,0.4)'; ctx.lineWidth = Math.max(1, 1.5 * z); for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.ellipse(0, 18 * z + k * 7 * z, 21 * z, 4 * z, 0, 0, Math.PI); ctx.stroke(); }
    ctx.restore();
  }
}
// the water channel along the palm garden: stone edges, slow ripples, leaves drifting
const CH = { X0: 1690, X1: 3000, y0: 250, y1: 330 };
function channel(ctx, cam, t, P) {
  const z = cam.z, [x0, ya] = K.proj(cam, CH.X0, CH.y0, 1), [x1, yb] = K.proj(cam, CH.X1, CH.y1, 1);
  if (x1 < 0 || x0 > W) return;
  const g = ctx.createLinearGradient(0, ya, 0, yb); g.addColorStop(0, K.mix(P.low, '#5a7a8a', 0.5)); g.addColorStop(0.5, K.mix(P.mid, '#3e6a7a', 0.5)); g.addColorStop(1, K.mix(P.top, '#2a4a5a', 0.4));
  ctx.fillStyle = g; ctx.fillRect(Math.max(0, x0), ya, Math.min(W, x1) - Math.max(0, x0), yb - ya);
  ctx.save(); ctx.beginPath(); ctx.rect(x0, ya, x1 - x0, yb - ya); ctx.clip();
  // reflections of the palms (dark wavy bands) and ripples running downstream (+X)
  for (let i = 0; i < 9; i++) {
    const X = CH.X0 + 60 + i * 150, [rx] = K.proj(cam, X, 0, 1);
    ctx.fillStyle = 'rgba(30,50,30,0.22)'; ctx.beginPath(); ctx.ellipse(rx + 4 * z * Math.sin(t * 1.2 + i), ya + (yb - ya) * 0.3, 18 * z, (yb - ya) * 0.3, 0, 0, K.TAU); ctx.fill();
  }
  ctx.lineCap = 'round';
  for (let i = 0; i < 40; i++) {
    const v = K.rnd(i, 401), X = CH.X0 + (((K.rnd(i, 402) * 1400 + t * (40 + 30 * v)) % 1400) + 1400) % 1400, Yw = CH.y0 + 6 + v * (CH.y1 - CH.y0 - 12);
    const [rx, ry] = K.proj(cam, X, Yw, 1), L = (10 + 26 * K.rnd(i, 403)) * z;
    ctx.strokeStyle = K.rgba(i % 3 ? '#e8f2f0' : '#ffffff', 0.25 + 0.25 * Math.sin(t * 2 + i)); ctx.lineWidth = Math.max(1, 1.6 * z);
    ctx.beginPath(); ctx.moveTo(rx - L, ry); ctx.quadraticCurveTo(rx, ry - 2 * z, rx + L, ry); ctx.stroke();
  }
  for (let i = 0; i < 4; i++) {
    const X = CH.X0 + (((i * 380 + t * 34) % 1300) + 1300) % 1300, Yw = CH.y0 + 14 + i * 7, [lx, ly] = K.proj(cam, X, Yw, 1);
    ctx.save(); ctx.translate(lx, ly + 1.5 * z * Math.sin(t * 2 + i)); ctx.rotate(0.3 * Math.sin(t * 0.7 + i));
    ctx.fillStyle = i % 2 ? '#8a9a4a' : '#b89a4a'; ctx.beginPath(); ctx.ellipse(0, 0, 14 * z, 4 * z, 0, 0, K.TAU); ctx.fill(); ctx.restore();
  }
  ctx.restore();
  // stone edges
  for (const [Yw, sd] of [[CH.y0, 0], [CH.y1, 1]]) {
    for (let i = 0; i < 70; i++) {
      const X = CH.X0 + i * 19 + 8 * K.rnd(i, 410 + sd), [sx, sy] = K.proj(cam, X, Yw, 1), r = (8 + 5 * K.rnd(i, 412 + sd)) * z;
      if (sx < -30 || sx > W + 30) continue;
      ctx.fillStyle = K.shade('#a89070', (K.rnd(i, 414 + sd) - 0.5) * 0.3); ctx.beginPath(); ctx.ellipse(sx, sy, r * 1.2, r * 0.6, 0, 0, K.TAU); ctx.fill();
      ctx.fillStyle = 'rgba(255,240,210,0.22)'; ctx.beginPath(); ctx.ellipse(sx - r * 0.2, sy - r * 0.2, r * 0.6, r * 0.22, 0, 0, K.TAU); ctx.fill();
    }
  }
}

// ------------------------------------------------------------------ the set
function townSet(ctx, cam, t, P, items, o = {}) {
  CUR_T = t;
  sky(ctx, cam, t, P, o);
  K.drawLayer(ctx, cam, A.far1, 0); K.haze(ctx, cam.hy - 160 * cam.z, 170, P.hazeC, P.hazeA);
  K.drawLayer(ctx, cam, A.town, 0); K.haze(ctx, cam.hy - 30 * cam.z, 120, P.hazeC, P.hazeA * 0.7);
  const S = A.row, [sx, sy, z] = K.proj(cam, S.X0, S.Y0, 1);
  if (sx < W && sx + S.w * z > 0) ctx.drawImage(S.c, sx, sy, S.w * z, S.h * z);
  K.drawLayer(ctx, cam, { variants: [A.earth], p: 1, x0: -1200, y0: FB - 4, tile: true }, 0);
  const gb = K.proj(cam, 0, FB + 555, 1)[1];
  if (gb < H) { ctx.fillStyle = '#a88c62'; ctx.fillRect(0, gb, W, H - gb); }
  const yb = K.proj(cam, 0, FB - 4, 1)[1], ao = ctx.createLinearGradient(0, yb - 4, 0, yb + 40 * cam.z); ao.addColorStop(0, K.rgba('#2a1608', 0.4)); ao.addColorStop(1, K.rgba('#2a1608', 0));
  ctx.fillStyle = ao; ctx.fillRect(0, yb - 4, W, 44 * cam.z + 4);
  const list = [...items];
  SHOPS.forEach((Sh, k) => { list.push({ Y: FB + 22, f: () => goods(ctx, cam, t, Sh, k) }); list.push({ Y: FB + 26.5, f: () => awning(ctx, cam, t, Sh, k) }); });
  list.push({ Y: FB - BENCH.h + 6, f: () => { jarCorner(ctx, cam, t); benchDoves(ctx, cam, t); } });
  list.push({ Y: CH.y0, f: () => channel(ctx, cam, t, P) });
  if (o.hang) list.push({ Y: FB + 27, f: () => hanging(ctx, cam, t, SHOPS[3]) });
  if (o.flyDoves != null) list.push({ Y: FB + 30, f: () => flyingDoves(ctx, cam, t, o.flyDoves) });
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  finish(ctx, cam, t, P, o);
  if (o.birds) birds(ctx, t, o.birds[0], o.birds[1], o.birds[2], o.birds[3], o.birds[4], o.birds[5] ?? 1);
}

// ------------------------------------------------------------------ the people
const AX0 = -110, BX0 = 110;
// the angry man (blue): the quarrel (5.6–12), the flush and the veins (12–19), arms crossed; touched on the shoulder he
// turns (38.9); «وهل بي جنون؟» : the hand flung outward, chin up, a step back, he turns his back, arms crossed (46–48.6)
function angryMan(t) {
  const a = { who: 'A', X: AX0, Y: GY, facing: 1, look: LK.A };
  const heat = K.clamp(0.4 * io(t, 5.6, 9.0) + 0.6 * io(t, 12.5, 15.4)) - 0.15 * io(t, 20, 36) + 0.15 * pulse(t, 46.0, 46.5, 48.0, 49.5);
  a.red = heat; a.veins = io(t, 16.1, 17.4) * (1 - 0.3 * io(t, 21, 36));
  const hb = Math.sin(t * K.TAU * 0.95);
  let lean = 0.03 + 0.016 * hb * heat, head = 0.02 + 0.012 * hb * heat + breathe(t), hf = REST[0], hn = REST[1];
  a.X = AX0 + 15 * io(t, 10.2, 10.5);
  if (t < 12.0) {
    const p0 = pulse(t, 5.6, 5.85, 6.45, 6.7), pA = pulse(t, 6.9, 7.15, 7.9, 8.15), wA = pulse(t, 8.55, 8.8, 9.35, 9.6), fA = pulse(t, 10.2, 10.45, 11.25, 11.5);
    hn = mixP(hn, [0.28 + 0.022 * Math.sin(t * 15), -0.79], Math.max(pA, 0.85 * p0));
    hf = mixP(hf, [0.17, -0.63], wA); hn = mixP(hn, [0.26, -0.66], wA);
    hn = mixP(hn, [0.13 + 0.012 * Math.sin(t * 17), -0.93], fA);
    lean += 0.08 * Math.max(pA, p0) + 0.04 * wA + 0.07 * fA; head += 0.05 * pA - 0.07 * wA + 0.03 * fA;
    if (t > 10.2 && t < 10.5) { const p = stepPose(io(t, 10.2, 10.5) * 0.5, lean); p.hands = [hf, hn]; p.headTilt = head; a.pose = p; return a; }
  } else if (t < 19.5) {
    // fists clenched at his sides, breathing hard, head pushed forward
    const k = io(t, 12.0, 12.5), tr = 0.004 * Math.sin(t * 23);
    hf = mixP(REST[0], [0.035, -0.52 + tr], k); hn = mixP(REST[1], [0.075, -0.52 - tr], k);
    lean = 0.06 + 0.026 * hb; head = 0.07 + 0.02 * hb + 0.03 * pulse(t, 14.2, 14.4, 14.6, 14.9) - 0.04 * pulse(t, 17.6, 17.9, 18.4, 18.8);
  } else {
    hf = CROSS[0]; hn = CROSS[1]; lean = 0.0 + 0.012 * hb; head = -0.03 + 0.01 * hb;
    a.facing = turn(t, 38.9, 1, -1, 0.35);
    if (t > 38.6 && t < 39.6) { const u = pulse(t, 38.6, 38.9, 39.2, 39.6); hf = mixP(CROSS[0], REST[0], u); hn = mixP(CROSS[1], REST[1], u); }
    head -= 0.03 * io(t, 39.3, 39.8);
    // «وهل بي جنون؟»
    if (t > 45.8) {
      // a shrug of disdain: both forearms out, open, at the waist; the chin goes up
      const unc = io(t, 45.85, 46.15), sh = io(t, 46.15, 46.5) * (1 - io(t, 47.3, 47.7));
      hf = mixP(CROSS[0], REST[0], unc); hn = mixP(CROSS[1], REST[1], unc);
      hf = mixP(hf, [0.13, -0.56], sh); hn = mixP(hn, [0.21, -0.58 - 0.015 * Math.sin((t - 46.2) * 9)], sh);
      head -= 0.11 * io(t, 46.1, 46.5) * (1 - 0.6 * io(t, 47.6, 48.2)); lean -= 0.05 * io(t, 46.1, 46.5) * (1 - io(t, 47.6, 48.2));
      a.X += 22 * io(t, 46.7, 47.1);
      if (t > 46.7 && t < 47.1) { const p = stepPose(io(t, 46.7, 47.1) * 0.5, lean); p.hands = [hf, hn]; p.headTilt = head; a.pose = p; return a; }
      a.facing = turn(t, 47.8, -1, 1, 0.35);
      if (t > 48.15) { const cr = io(t, 48.15, 48.55); hf = mixP(REST[0], CROSS[0], cr); hn = mixP(hn, CROSS[1], cr); }
    }
  }
  a.pose = K.standPose({ lean, hands: [hf, hn], headTilt: head });
  return a;
}
// the other man (olive): he answers the insults (palm up, pointing back, a dismissive flick), then turns his back
function otherMan(t) {
  const a = { who: 'B', X: BX0, Y: GY, facing: -1, look: LK.B };
  let lean = 0.02, head = 0.02 + breathe(t, 1.3), hf = REST[0], hn = REST[1];
  if (t < 19.5) {
    const p0 = pulse(t, 5.9, 6.15, 6.6, 6.85), pB = pulse(t, 7.7, 7.95, 8.5, 8.75), qB = pulse(t, 9.7, 9.95, 10.5, 10.75), dB = pulse(t, 11.0, 11.2, 11.9, 12.2);
    const p2 = 0;
    hn = mixP(hn, [0.16, -0.9], Math.max(pB, 0.8 * p0)); hn = mixP(hn, [0.15, -0.92], p2); lean -= 0.05 * pB + 0.04 * p2; head -= 0.05 * pB;
    hn = mixP(hn, [0.28 + 0.02 * Math.sin(t * 13), -0.78], qB); lean += 0.06 * qB;
    hn = mixP(hn, mixP([0.06, -0.7], [0.27, -0.52], io(t, 11.25, 11.6)), dB); head -= 0.06 * dB;
    hf = mixP(hf, [0.1, -0.55], 0.6 * dB);
  } else {
    // later: a little apart, his back turned, arms crossed
    a.X = BX0 + 25; a.facing = 1; hf = CROSS[0]; hn = CROSS[1]; head = 0.06 + breathe(t, 1.3);
  }
  a.pose = K.standPose({ lean, hands: [hf, hn], headTilt: head });
  return a;
}
// the two men who tell him (they walk in up the lane, 35.8 → 38.5)
const V = 180, M1_STOP = -215, M2_STOP = -330;
function elder(t) {
  const a = { who: 'M1', X: M1_STOP, Y: GY + 6, facing: 1, look: LK.M1 };
  const t1 = 35.8 + (M1_STOP + 700) / V;
  if (t < t1) { a.X = -700 + V * (t - 35.8); return walk(a, V * (t - 35.8), 0.05); }
  let hf = REST[0], hn = REST[1], lean = 0.03, head = 0.03 + breathe(t, 0.4);
  // a hand on the angry man's shoulder; then a step back
  const A0 = angryMan(38.6), sh = pulse(t, 38.5, 38.8, 39.05, 39.35);
  hn = mixP(hn, toLocal(a, A0.X - 0.06 * MH, GY - 0.78 * MH), sh); lean += 0.05 * sh;
  a.X = M1_STOP - 30 * io(t, 39.2, 39.6);
  if (t > 39.2 && t < 39.6) { const p = K.walkPose(0.15 - io(t, 39.2, 39.6) * 0.15, { lean: 0.02, stride: 0.5 }); p.hands = [hf, hn]; a.pose = p; return a; }
  // he speaks: an open hand, the hand on his chest, the open hand again (beats)
  const o1 = pulse(t, 39.7, 40.05, 40.9, 41.25), ch = pulse(t, 41.35, 41.7, 42.5, 42.85), o2 = pulse(t, 43.0, 43.35, 44.6, 44.95);
  hn = mixP(hn, [0.24, -0.6 + 0.012 * Math.sin(t * 7)], o1); hn = mixP(hn, CHEST, ch); hn = mixP(hn, [0.22 + 0.015 * Math.sin(t * 6), -0.62], o2);
  lean += 0.03 * (o1 + o2); head += 0.04 * ch + 0.04 * pulse(t, 40.3, 40.5, 40.6, 40.8) + 0.04 * pulse(t, 43.8, 44.0, 44.1, 44.3);
  // after his reply: he turns to his companion, an open hand low
  a.facing = turn(t, 49.9, 1, -1, 0.35);
  const lo = pulse(t, 50.3, 50.7, 51.8, 52.3);
  hn = mixP(hn, [0.2, -0.47], lo); head += 0.06 * lo;
  a.pose = K.standPose({ lean, hands: [hf, hn], headTilt: head });
  return a;
}
function companion(t) {
  const a = { who: 'M2', X: M2_STOP, Y: GY - 16, facing: 1, look: LK.M2, sc: 0.97 };
  const t1 = 35.95 + (M2_STOP + 790) / V;
  if (t < t1) { a.X = -790 + V * (t - 35.95); return walk(a, V * (t - 35.95), 0.05); }
  let hf = REST[0], hn = REST[1], head = 0.02 + breathe(t, 2.2);
  const ch = io(t, 39.6, 40.0) * (1 - io(t, 41.3, 41.6)) + io(t, 44.0, 44.3) * (1 - io(t, 45.0, 45.5)), op = pulse(t, 41.45, 41.8, 43.6, 43.95);
  hn = mixP(hn, CHEST, ch); hn = mixP(hn, [0.23 + 0.012 * Math.sin(t * 6.5), -0.6], op);
  head += 0.07 * pulse(t, 40.6, 40.8, 40.9, 41.1) + 0.07 * pulse(t, 42.8, 43.0, 43.1, 43.3) + 0.07 * pulse(t, 44.2, 44.4, 44.5, 44.7) + 0.06 * pulse(t, 50.9, 51.2, 51.5, 51.9);
  a.pose = K.standPose({ lean: 0.02, hands: [hf, hn], headTilt: head });
  return a;
}
function passers(t) {
  const out = [];
  if (t > 5.0 && t < 13.0) {
    const p1 = { X: 720 - 72 * (t - 5.0), Y: FB + 40, sc: 0.86, facing: -1, look: PASS[0] }; walk(p1, 72 * (t - 5.0), 0.05); out.push(p1);
    const p2 = { X: -860 + 84 * (t - 5.0), Y: FB + 34, sc: 0.84, facing: 1, look: PASS[1] }; walk(p2, 84 * (t - 5.0), 0.05); out.push(p2);
  }
  return out;
}

// ------------------------------------------------------------------ shots
const TOPC = [W / 2, 470];
const CAMS = {
  S0: (t) => [-4 + 4 * t, 1.92, 1545],
  S1: (t) => { const u = K.ease.inOutCubic(K.prog(t, 1.0, 6.9)); return [K.lerp(-520, -20, u), K.lerp(0.8, 1.22, u), K.lerp(2280, 1545, u)]; },
  S2: (t) => [kf(t, [[6.6, -20], [12.0, 8]]), kf(t, [[6.6, 1.7], [12.0, 1.9]]), 1540],
  S3: (t) => [kf(t, [[12.0, -50], [15.8, -60]]), kf(t, [[12.0, 3.0], [15.8, 3.25]]), 1950],
  S4: (t) => [kf(t, [[15.8, -70], [19.2, -74]]), kf(t, [[15.8, 4.3], [19.2, 4.6]]), 2280],
  S5a: (t) => [kf(t, [[19.2, -1520], [24.8, -1490]]), kf(t, [[19.2, 2.5], [24.8, 2.72]]), 1400],
  S5b: (t) => [kf(t, [[24.0, 1180], [30.2, 1235]]), kf(t, [[24.0, 1.62], [30.2, 1.72]]), 1560],
  S5c: (t) => [kf(t, [[29.4, 2040], [36.2, 2120]]), kf(t, [[29.4, 2.3], [36.2, 2.42]]), 1400],
  S6: (t) => [kf(t, [[35.4, -230], [39.0, -205], [45.6, -195]]), kf(t, [[35.4, 1.5], [45.6, 1.6]]), 1525],
  S7: (t) => [kf(t, [[45.6, -150], [49.6, -140]]), kf(t, [[45.6, 2.25], [49.6, 2.35]]), 1560],
  S8: (t) => { const u = K.ease.inOutSine(K.prog(t, 49.6, 70.0)); return [K.lerp(-170, -60, u), K.lerp(1.9, 0.86, u), K.lerp(1550, 1500, u)]; },
};
const cam = (ctx, k, t) => camA(ctx, ...CAMS[k](t));
const cast = (t, c, P, list) => list.map((a) => actorItem(c, P, a));
function S0(ctx, t) {
  // the cover: the quarrel at its peak (his head already flushed, as the hadith tells)
  const ts = 7.98 + 0.06 * t, c = cam(ctx, 'S0', t), P = todAt(ts), am = angryMan(ts); am.red = 0.9;
  townSet(ctx, c, ts, P, cast(ts, c, P, [am, otherMan(ts)]));
}
function S1(ctx, t) {
  const c = cam(ctx, 'S1', t), P = todAt(t), on = t > 5.2;
  townSet(ctx, c, t, P, on ? cast(t, c, P, [angryMan(t), otherMan(t), ...passers(t)]) : [], { birds: [1.6, 8, 7, 760, 1, 1] });
}
function S2(ctx, t) { const c = cam(ctx, 'S2', t), P = todAt(t); townSet(ctx, c, t, P, cast(t, c, P, [angryMan(t), otherMan(t), ...passers(t)])); }
function S3(ctx, t) { const c = cam(ctx, 'S3', t), P = todAt(t); townSet(ctx, c, t, P, cast(t, c, P, [angryMan(t), otherMan(t)])); }
function S4(ctx, t) { const c = cam(ctx, 'S4', t), P = todAt(t); townSet(ctx, c, t, P, cast(t, c, P, [angryMan(t), otherMan(t)])); }
// the three neutral cutaways under the Prophet's words: no figure, no sun, no rays
function S5a(ctx, t) { const c = cam(ctx, 'S5a', t), P = todAt(t); townSet(ctx, c, t, P, []); }
function S5b(ctx, t) { const c = cam(ctx, 'S5b', t), P = todAt(t); townSet(ctx, c, t, P, [], { hang: 1, flyDoves: 26.6 }); }
function S5c(ctx, t) { const c = cam(ctx, 'S5c', t), P = todAt(t); townSet(ctx, c, t, P, []); }
const group = (t) => [angryMan(t), otherMan(t), elder(t), companion(t)];
function S6(ctx, t) { const c = cam(ctx, 'S6', t), P = todAt(t); townSet(ctx, c, t, P, cast(t, c, P, group(t))); }
function S7(ctx, t) { const c = cam(ctx, 'S7', t), P = todAt(t); townSet(ctx, c, t, P, cast(t, c, P, group(t))); }
function S8(ctx, t) { const c = cam(ctx, 'S8', t), P = todAt(t); townSet(ctx, c, t, P, cast(t, c, P, group(t)), { sun: t > 54, birds: [57.0, 9, 7, 620, -1, 0.9] }); }
const SHOTS = [[0, S0, 0], [1.0, S1, 0.8], [6.6, S2, 0.5], [12.0, S3, 0], [15.8, S4, 0], [19.2, S5a, 0.8], [24.4, S5b, 0.8], [29.8, S5c, 0.8],
  [35.8, S6, 0.8], [45.6, S7, 0], [49.6, S8, 0.6]];
function draw(ctx, t) {
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][0]) i--;
  const nb = SHOTS[i + 1], pb = SHOTS[i];
  let shot = pb;
  if (nb && nb[2] > 0 && t > nb[0] - nb[2] / 2) { dissolve(ctx, t, pb[1], nb[1], K.prog(t, nb[0] - nb[2] / 2, nb[0] + nb[2] / 2)); if (t > nb[0]) shot = nb; }
  else if (i > 0 && pb[2] > 0 && t < pb[0] + pb[2] / 2) dissolve(ctx, t, SHOTS[i - 1][1], pb[1], K.prog(t, pb[0] - pb[2] / 2, pb[0] + pb[2] / 2));
  else pb[1](ctx, t);
  // narration and the Prophet's words: top centre, attached to no figure
  for (const k of ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7']) ANCH[k] = TOPC;
  // the elder's words above him; the angry man's reply above him (from the current shot's camera)
  const nm = shot[1].name, cc = camA(null, ...(CAMS[nm] || CAMS.S6)(t));
  // «إن النبي ﷺ قال: …» is what THEY said: the caption sits over the two men together, not over one of them
  const m1 = elder(t), m2 = companion(t), [mx, my, mz] = K.proj(cc, m1.X, m1.Y, 1), [nx, ny, nz] = K.proj(cc, m2.X, m2.Y, 1);
  ANCH.c8 = [(mx + nx) / 2, Math.max(560, Math.min(my - 1.02 * MH * mz, ny - 1.02 * MH * nz * 0.97) - 26)];
  const am = angryMan(t), [ax, ay, az] = K.proj(cc, am.X, am.Y, 1);
  ANCH.c9 = [ax, Math.max(520, ay - 1.02 * MH * az - 26)];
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
  style: 'story_anger', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 880 }, hookBias: 0.1,
  endRegion: { top: 230, bottom: 1160 }, endBias: 0.22,
  scrim: 0.42, vignette: 0.45, grain: 0.045,
};
