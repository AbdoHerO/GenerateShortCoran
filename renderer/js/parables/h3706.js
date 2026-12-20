// h3706 «حق المسلم على المسلم خمس: رد السلام، وعيادة المريض، واتباع الجنائز، وإجابة الدعوة، وتشميت العاطس» (Abu Hurayrah;
// agreed upon) : STORY EPISODE for a SAYING (everyday situations, no named people, no claimed historical event). Built only
// from the hadith and its HadeethEnc explanation: «أول هذه الحقوق: ردُّ السلام لمن ألقى عليك السلام. الحق الثاني: عيادة
// المريض وزيارته. الحق الثالث: اتباع الجنازة من بيته إلى المصلَّى إلى المقبرة… الحق الرابع: إجابة الدعوة إذا دعاه إلى وليمة
// عرس وغير ذلك. الحق الخامس: تَشميت العاطس، وهو أن يقول له إذا حَمِدَ الله: يرحمُك الله، ثم يقول العاطسُ: يهديكم الله…»
// (+ benefit: «توثيق الأُخوَّة والمحبة بينهم»).
// One day in one town; the same man (A) meets each of the five rights, in the hadith's order:
//   0  cover: the morning lane, A and a neighbour clasp hands (the title over it);
//   1  the town in the morning light, men going out (narrator line);
//   2  A comes out of his door; a man coming the other way greets him first; A answers, they clasp hands
//                                         «حق المسلم على المسلم خمس:» … «رد السلام،»
//   3  a room: a sick man in his bed; a knock, A comes in, greets him, sits by his head, his hand on his forehead; the
//      sick man's hand on A's hand                                                         «وعيادة المريض،»
//   4  noon: A comes out of that house as a funeral passes: four men carry a covered bier on their shoulders, men walk
//      calmly behind it; A stands a moment, then walks behind it with them (only the walk in the lane: nothing of the
//      grave, no body is shown, no grief theatrics)                                        «واتباع الجنائز،»
//   5  afternoon: a man comes out of his house, greets A and invites him (open hand towards his door); A accepts,
//      hand on chest; at dusk A comes to that door, the host welcomes him in                «وإجابة الدعوة،»
//   6  the meal in the host's courtyard under lanterns: one of the guests sneezes, puts his hand on his chest (he
//      praises Allah: shown by the gesture only); A turns to him with his open hand; the man answers with his open hand
//                                                                                          «وتشميت العاطس»
//   7  night over the lane; A and his neighbour walk home (the hadith page, the source, the brand).
// Adult men only, faceless. A = blue robe, white turban, black beard; the neighbour (B) = maroon robe, cream cap; the sick
// man = pale robe, grey beard; the host = white robe, green cloak, head-cloth; the man who sneezes = ochre robe. No sneeze
// is voiced or written; the captions are the hadith's words read as a narration at the top (never anyone's speech).
// Nothing for Allah, never the Prophet ﷺ, nothing of the unseen. No text here: every string comes from render_data.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX;
const A = {}, WGL = [];

const LK = {
  A: { skin: '#c49a78', beard: '#1e1612', robe: '#2f5f8a', wrap: '#f4efe4', wrapStyle: 'turban', trousers: '#2e3a4c' },
  B: { skin: '#b5835e', beard: '#4a3a2e', robe: '#86372c', wrap: '#ece2cc', wrapStyle: 'cap', trousers: '#4a3430' },
  S: { skin: '#c8a07c', beard: '#b8b0a4', robe: '#7a6a5a', wrap: '#f2ede2', wrapStyle: 'cap', trousers: '#6a5a4a' },
  H: { skin: '#b88a66', beard: '#2c241e', robe: '#efe8da', robe2: '#3e6e52', cloak: true, wrap: '#f6f1e6', wrapStyle: 'ghutra', trousers: '#5a4a3c' },
  N: { skin: '#b4865f', beard: '#5a3e28', robe: '#b0823a', wrap: '#e8dcc0', wrapStyle: 'ghutra', trousers: '#4a3a30' },
};
const PASS = [
  { skin: '#c09272', beard: '#3a2c22', robe: '#8a8a7a', wrap: '#e8e0d0', wrapStyle: 'turban', trousers: '#5a4a3c' },
  { skin: '#b88a66', beard: '#2c241e', robe: '#5f7a78', wrap: '#ddd6c6', wrapStyle: 'cap', trousers: '#4a4a40' },
  { skin: '#c49a78', beard: '#d8d0c4', robe: '#c8b89a', wrap: '#f2ede2', wrapStyle: 'turban', trousers: '#5a4a3c' },
  { skin: '#b4865f', beard: '#2a2018', robe: '#6a4a5a', wrap: '#e4dccb', wrapStyle: 'ghutra', trousers: '#4c4450' },
  { skin: '#c8a07c', beard: '#4a3626', robe: '#3e5a50', wrap: '#efe8da', wrapStyle: 'turban', trousers: '#33364a' },
  { skin: '#b07e58', beard: '#6a5a4a', robe: '#9a7a54', wrap: '#e8dcc0', wrapStyle: 'cap', trousers: '#4a3a30' },
  { skin: '#c09272', beard: '#22201c', robe: '#54606e', wrap: '#f0eadc', wrapStyle: 'ghutra', trousers: '#3a3a40' },
];

// ------------------------------------------------------------------ time of day (the lane)
const BASEP = { top: '#4a78b4', mid: '#98b8d6', low: '#f0dcbc', hor: '#f8dcae', sunX: 0.2, sunY: 520, sunA: 1, glowC: '#ffe0a8', cloudA: 0.7,
  far: '#c9b9a4', grade: '#fff0dc', gA: 0.1, rim: '#ffe2b0', rimA: 0.6, key: '#fff0d8', keyA: 0.18, dir: -1, shadowL: 1.2, shadowA: 0.4,
  win: 0, lamp: 0, star: 0, moon: 0, dust: 0.25, night: 0 };
const T = (o) => ({ ...BASEP, ...o });
const TOD = {
  morn: T({}),
  noon: T({ top: '#3c70b6', mid: '#86b0da', low: '#e2e2d6', hor: '#f2ead6', sunX: 0.56, sunY: 980, glowC: '#fff2d0', far: '#cfc4b4', grade: '#fffaf0', gA: 0.05,
    rim: '#fff6e0', rimA: 0.4, keyA: 0.24, dir: 1, shadowL: 0.35, shadowA: 0.5, dust: 0.12 }),
  aft: T({ top: '#5a76a8', mid: '#c0b8c0', low: '#f6c890', hor: '#ffc684', sunX: 0.95, sunY: 640, glowC: '#ffc070', far: '#c4a88e', grade: '#ffd8a8', gA: 0.18,
    rim: '#ffd09a', rimA: 0.8, key: '#ffe6c4', keyA: 0.2, dir: 1, shadowL: 1.7, dust: 0.3 }),
  dusk: T({ top: '#2a3566', mid: '#7a6a96', low: '#e8a080', hor: '#ffb080', sunX: 0.9, sunY: 40, sunA: 0.0, glowC: '#ff9a70', cloudA: 0.5, far: '#7a6a7e', grade: '#d8a8b8', gA: 0.32,
    rim: '#ffb890', rimA: 0.5, key: '#ffc8a8', keyA: 0.1, dir: 1, shadowL: 0.5, shadowA: 0.3, win: 0.75, lamp: 1, star: 0.25, dust: 0.08, night: 0.4 }),
  night: T({ top: '#081030', mid: '#18225a', low: '#323a72', hor: '#4a4478', sunA: 0, cloudA: 0.25, far: '#262a4c', grade: '#5a62a0', gA: 0.42,
    rim: '#9fb0ff', rimA: 0.35, key: '#b8c4ff', keyA: 0.06, dir: -1, shadowL: 0.2, shadowA: 0.25, win: 1, lamp: 1, star: 1, moon: 1, dust: 0, night: 1 }),
};

// ------------------------------------------------------------------ helpers (as in the other story episodes)
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const REST = [[-0.02, -0.5], [0.02, -0.49]], CHEST = [0.07, -0.66], RAISE = [0.12, -0.98], OPEN = [0.23, -0.74];
const SREST = [[0.17, -0.17], [0.19, -0.16]], SCHEST = [0.07, -0.3], SOPEN = [0.27, -0.4];
const breathe = (t, ph = 0) => 0.006 * Math.sin(t * 1.9 + ph);
function turn(t, a, from, to, d = 0.35) {
  if (t <= a) return from; if (t >= a + d) return to;
  const u = (t - a) / d, f = K.lerp(from, to, (1 - Math.cos(Math.PI * u)) / 2);
  return Math.sign(f || to) * Math.max(0.14, Math.abs(f));
}
const cm = (X, z, hy) => ({ x: X, y: 0, z, hy, cx: W / 2 });
function camA(ctx, X, z, sy, Y = GY) { const c = cm(X, z, sy - Y * z); c.ctx = ctx; return c; }
function light(P) { return { dir: P.dir, rim: P.rim, rimA: P.rimA, key: P.key, keyA: P.keyA, amb: '#2a2448', ambA: 0.05 + 0.2 * P.night, shadow: '#24182a', tex: 0.12 }; }
function toLocal(a, X, Y) { const s = MH * (a.sc || 1), f = Math.sign(a.facing) || 1; return [((X - a.X) / s) * f, (Y - a.Y) / s]; }
function man(ctx, cam, a, L, P) {
  const [x, y, z] = K.proj(cam, a.X, a.Y, 1), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  a.sx = x; a.sy = y; a.s = s;
  if (x < -s || x > W + s || al <= 0.01) return a;
  const sl = P ? P.shadowL : 0.8;
  if (sl > 0.05) {
    ctx.save(); ctx.globalAlpha = 0.2 * Math.min(1, sl) * al; ctx.translate(x, y); ctx.transform(1, 0, -L.dir * sl * 0.9, 0.12, 0, 0);
    ctx.drawImage(K.glowSprite('#1a0e06'), -s * 0.16, -s, s * 0.32, s); ctx.restore();
  }
  if (a.pose2) {
    K.figure(ctx, x, y, s, a.facing, a.pose, a.look, L, { shadowA: 0.38 * al * (1 - a.mix), alpha: al * (1 - a.mix) });
    K.figure(ctx, x, y, s, a.facing, a.pose2, a.look, L, { shadowA: 0.38 * al * a.mix, alpha: al * a.mix });
  } else K.figure(ctx, x, y, s, a.facing, a.pose, a.look, L, { shadowA: (P ? P.shadowA : 0.38) * al, alpha: al });
  return a;
}
const walk = (a, dist, lean = 0.05, stride = 0.62) => { a.pose = K.walkPose(dist / MH, { lean, stride }); return a; };
function poseMix(p, q, u) { return u <= 0 ? { pose: p } : u >= 1 ? { pose: q } : { pose: p, pose2: q, mix: K.smooth(u) }; }
function grade(ctx, col, a, y0 = 0) { if (a <= 0.005) return; ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(0, y0, W, H - y0); ctx.restore(); }
function spriteAt(ctx, cam, S) { const [sx, sy, z] = K.proj(cam, S.X0, S.Y0, 1); if (sx < W && sx + S.w * z > 0) ctx.drawImage(S.c, sx, sy, S.w * z, S.h * z); }
function sprite(X0, X1, Hmax, fn, pad = 30) {
  const w = X1 - X0, [c, x] = K.mk((w + 2 * pad) * PS, (Hmax + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, Hmax * PS);
  fn(x, w);
  return { c, X0: X0 - pad, Y0: FB - Hmax, w: w + 2 * pad, h: Hmax + 6 };
}
function wallTex(x, u0, w, h, col, seed, dens = 240) {
  for (let i = 0; i < (w * h) / dens; i++) {
    const cx = u0 + K.rnd(i, seed) * w, cy = -K.rnd(i, seed + 1) * h;
    K.dab(x, cx, cy, 18 + K.rnd(i, seed + 2) * 60, 3 + K.rnd(i, seed + 3) * 7, (K.rnd(i, seed + 4) - 0.5) * 0.25, K.shade(col, (K.rnd(i, seed + 5) - 0.5) * 0.14), 0.3, i + seed * 1000, 3);
  }
}
function stones(x, w, h, seed, col) {
  for (let y = 0, r = 0; y < h; r++) {
    const hh = 24 + K.rnd(r, seed) * 14;
    for (let u = -K.rnd(r, seed + 1) * 60; u < w; ) {
      const ww = 50 + K.rnd(r * 31 + Math.floor(u), seed + 2) * 56;
      x.fillStyle = K.shade(col, (K.rnd(r * 17 + Math.floor(u), seed + 3) - 0.5) * 0.16);
      x.beginPath(); x.roundRect(u + 1.5, y + 1.5, ww - 3, hh - 3, 5); x.fill();
      x.fillStyle = K.rgba('#fff6e6', 0.12); x.fillRect(u + 5, y + 3, ww - 10, 3);
      u += ww;
    }
    y += hh;
  }
}
function woodRect(x, x0, y0, w, h, col, seed, vert = false) {
  x.fillStyle = col; x.fillRect(x0, y0, w, h);
  x.strokeStyle = K.rgba('#2a1608', 0.22); x.lineWidth = 1.2;
  const n = Math.max(2, Math.floor((vert ? w : h) / 7));
  for (let k = 1; k < n; k++) {
    x.beginPath();
    if (vert) { const u = x0 + (k / n) * w + (K.rnd(k, seed) - 0.5) * 2; x.moveTo(u, y0); x.bezierCurveTo(u + 2, y0 + h * 0.3, u - 2, y0 + h * 0.7, u + 1, y0 + h); }
    else { const v = y0 + (k / n) * h + (K.rnd(k, seed) - 0.5) * 2; x.moveTo(x0, v); x.bezierCurveTo(x0 + w * 0.3, v + 2, x0 + w * 0.7, v - 2, x0 + w, v + 1); }
    x.stroke();
  }
  x.fillStyle = K.rgba('#fff2dc', 0.18); if (vert) x.fillRect(x0, y0, 3, h); else x.fillRect(x0, y0, w, 3);
}
function archWin(x, cx, cy, w2 = 24, h2 = 58) {
  x.fillStyle = 'rgba(255,240,220,0.25)'; x.beginPath(); x.roundRect(cx - w2 - 6, cy - h2 / 2 - 6, 2 * w2 + 12, h2 + 12, [w2 + 6, w2 + 6, 2, 2]); x.fill();
  x.fillStyle = '#2a1c12'; x.beginPath(); x.roundRect(cx - w2, cy - h2 / 2, 2 * w2, h2, [w2, w2, 1, 1]); x.fill();
  x.strokeStyle = '#8a6a40'; x.lineWidth = 2; for (let k = -1; k <= 1; k++) { x.beginPath(); x.moveTo(cx + k * 10, cy - h2 / 2 + 8); x.lineTo(cx + k * 10, cy + h2 / 2); x.stroke(); }
}
function grilleWin(x, cx, cy, w, h) {
  x.fillStyle = '#6a4428'; x.fillRect(cx - w / 2 - 8, cy - h / 2 - 8, w + 16, h + 16);
  x.fillStyle = '#2a1c12'; x.fillRect(cx - w / 2, cy - h / 2, w, h);
  x.strokeStyle = '#8a6a40'; x.lineWidth = 3;
  for (let k = 1; k < 6; k++) { x.beginPath(); x.moveTo(cx - w / 2 + (k * w) / 6, cy - h / 2); x.lineTo(cx - w / 2 + (k * w) / 6, cy + h / 2); x.stroke(); }
  x.beginPath(); x.moveTo(cx - w / 2, cy); x.lineTo(cx + w / 2, cy); x.stroke();
}
function plankDoor(x, cx, w, h, col, arch = false) {
  const r = w / 2;
  const path = (p) => { x.beginPath(); if (arch) { x.moveTo(cx - r - p, 0); x.lineTo(cx - r - p, -h + r); x.arc(cx, -h + r, r + p, Math.PI, 0); x.lineTo(cx + r + p, 0); } else x.rect(cx - r - p, -h - p, w + 2 * p, h + p); x.closePath(); };
  path(14); x.fillStyle = '#e8d6b2'; x.fill();
  path(6); x.fillStyle = '#4a2e1a'; x.fill();
  path(0); x.fillStyle = col; x.fill();
  x.save(); path(0); x.clip();
  x.strokeStyle = K.rgba('#1a0e06', 0.35); x.lineWidth = 2.5; for (let u = cx - r + w / 5; u < cx + r - 2; u += w / 5) { x.beginPath(); x.moveTo(u, -h - 4); x.lineTo(u, 0); x.stroke(); }
  x.fillStyle = K.rgba('#1a0e06', 0.3); x.fillRect(cx - r, -h * 0.72, w, 8); x.fillRect(cx - r, -h * 0.28, w, 8);
  x.fillStyle = '#c8a050'; for (const v of [-h * 0.72 + 4, -h * 0.28 + 4]) for (let u = cx - r + 10; u < cx + r - 6; u += 18) { x.beginPath(); x.arc(u, v, 2.6, 0, K.TAU); x.fill(); }
  x.restore();
  x.fillStyle = '#c8a050'; x.beginPath(); x.arc(cx + r * 0.55, -h * 0.48, 5, 0, K.TAU); x.fill();
}

// ------------------------------------------------------------------ the lane (painted once)
const HOUSES = [
  // [X0, X1, height, colour, kind]
  [-2600, -1980, 380, '#e2cfa8', 'mud'], [-1980, -1460, 470, '#d6b892', 'stone'], [-1460, -1060, 330, '#e6d2ae', 'mud'],
  [-1060, -380, 420, '#dcc39a', 'mud'],     // A's house (blue door)
  [-380, 200, 350, '#cfb48a', 'stone'],
  [200, 780, 400, '#e4d4b4', 'mud'],        // the sick man's house
  [780, 1460, 300, '#ebe0cb', 'plaster'],   // the mosque's wall (its dome and minaret behind it)
  [1460, 2240, 440, '#d8bd94', 'stone'],    // the host's house (arched door)
  [2240, 2900, 360, '#e2cfa8', 'mud'],
];
const DA = { X: -700, w: 124, h: 236, col: '#3f5e7a' }, DS = { X: 500, w: 120, h: 226, col: '#7a5232' }, DH = { X: 1850, w: 150, h: 270, col: '#5a3a22' };
const FAC = { X0: -2600, X1: 2900, h: 720 };
function paintFacade() {
  return sprite(FAC.X0, FAC.X1, FAC.h, (x) => {
    const X = (v) => v - FAC.X0;
    // behind the mosque's wall: the dome on its drum and the minaret
    const dcx = X(1080), dby = -300;
    x.fillStyle = '#e2d8c2'; x.fillRect(dcx - 130, dby - 50, 260, 52);
    const dg = x.createLinearGradient(dcx - 140, 0, dcx + 140, 0); dg.addColorStop(0, '#fbf6ea'); dg.addColorStop(0.6, '#efe6d2'); dg.addColorStop(1, '#c8b896');
    x.fillStyle = dg; x.beginPath(); x.moveTo(dcx - 136, dby - 48); x.bezierCurveTo(dcx - 136, dby - 210, dcx - 22, dby - 232, dcx, dby - 262); x.bezierCurveTo(dcx + 22, dby - 232, dcx + 136, dby - 210, dcx + 136, dby - 48); x.closePath(); x.fill();
    x.fillStyle = '#b89a5a'; x.fillRect(dcx - 3, dby - 300, 6, 40); x.beginPath(); x.arc(dcx, dby - 304, 7, 0, K.TAU); x.fill();
    const mx = X(1390), mh = 640;
    x.fillStyle = '#efe6d2'; x.fillRect(mx - 28, -mh, 56, mh); x.fillStyle = 'rgba(120,100,70,0.22)'; x.fillRect(mx + 8, -mh, 20, mh);
    x.fillStyle = '#d8ccb0'; x.fillRect(mx - 40, -mh - 12, 80, 14); x.fillStyle = '#efe6d2'; x.fillRect(mx - 18, -mh - 70, 36, 60);
    x.beginPath(); x.moveTo(mx - 24, -mh - 70); x.quadraticCurveTo(mx - 18, -mh - 104, mx, -mh - 118); x.quadraticCurveTo(mx + 18, -mh - 104, mx + 24, -mh - 70); x.closePath(); x.fill();
    for (const v of [0.45, 0.75]) { x.fillStyle = '#3a2a1c'; x.beginPath(); x.roundRect(mx - 6, -mh * v - 13, 12, 26, [6, 6, 0, 0]); x.fill(); WGL.push([1390, FB - mh * v, 12, 26]); }
    for (const [h0, h1, hh, col, kind] of HOUSES) {
      const u0 = X(h0), w = h1 - h0;
      x.fillStyle = col; x.fillRect(u0, -hh, w, hh + 6);
      x.save(); x.beginPath(); x.rect(u0, -hh, w, hh + 6); x.clip();
      if (kind === 'stone') { x.translate(u0, -hh); stones(x, w, hh + 10, h0 & 255, col); } else wallTex(x, u0, w, hh, col, (h0 & 255) + 7);
      x.restore();
      const g = x.createLinearGradient(0, -70, 0, 0); g.addColorStop(0, 'rgba(40,26,14,0)'); g.addColorStop(1, 'rgba(40,26,14,0.3)');
      x.fillStyle = g; x.fillRect(u0, -70, w, 76);
      x.fillStyle = K.shade(col, 0.1); x.fillRect(u0 - 4, -hh - 12, w + 8, 14);
      x.fillStyle = 'rgba(40,26,14,0.22)'; x.fillRect(u0 - 4, -hh + 2, w + 8, 5);
      if (kind === 'stone') for (let u = u0 + 40; u < u0 + w - 30; u += 120) { x.fillStyle = '#6a4428'; x.fillRect(u, -hh + 18, 34, 12); }
      else for (let u = u0 + 8; u < u0 + w - 18; u += 26) { x.fillStyle = K.shade(col, 0.05); x.beginPath(); x.moveTo(u, -hh - 12); x.lineTo(u + 9, -hh - 30); x.lineTo(u + 18, -hh - 12); x.closePath(); x.fill(); }
      x.fillStyle = 'rgba(40,26,14,0.14)'; x.fillRect(u0 + w - 12, -hh, 12, hh);
    }
    // doors (closed; the ones that open are drawn per frame)
    plankDoor(x, X(DA.X), DA.w, DA.h, DA.col);
    plankDoor(x, X(DS.X), DS.w, DS.h, DS.col);
    plankDoor(x, X(DH.X), DH.w, DH.h, DH.col, true);
    for (const [dx, col] of [[-2300, '#6a4a30'], [-1720, '#4f6e5a'], [-1250, '#7a5232'], [-60, '#5a4030'], [2560, '#3f5e7a']]) plankDoor(x, X(dx), 112, 216, col);
    plankDoor(x, X(1120), 170, 260, '#6a4428', true);
    // the host's door: a carved frame and two lantern hooks
    x.strokeStyle = '#b8966c'; x.lineWidth = 6; x.beginPath(); x.arc(X(DH.X), -DH.h + 75, 108, Math.PI, 0); x.stroke();
    for (const s of [-1, 1]) { x.fillStyle = '#4a2e1a'; x.fillRect(X(DH.X) + s * 130 - 4, -DH.h - 40, 8, 26); }
    // windows (the lit ones are remembered for the night)
    const wins = [[-2440, -240, 'g'], [-2150, -250, 'a'], [-1860, -300, 'g'], [-1580, -330, 'a'], [-1320, -230, 'a'], [-940, -300, 'g'], [-480, -300, 'a'],
      [-260, -250, 'a'], [90, -260, 'g'], [320, -290, 'a'], [680, -290, 'g'], [900, -190, 'a'], [1340, -190, 'a'], [1580, -320, 'g'], [2100, -320, 'g'], [2400, -250, 'a'], [2760, -250, 'g']];
    for (const [wx, wy, k] of wins) {
      if (k === 'g') { grilleWin(x, X(wx), wy, 90, 70); WGL.push([wx, FB + wy, 90, 70]); }
      else { archWin(x, X(wx), wy, 22, 54); WGL.push([wx, FB + wy, 44, 54]); }
    }
    // benches of packed earth along some walls; pots; a water jar by A's door
    for (const [b0, b1] of [[-1960, -1760], [-360, -160], [2280, 2480]]) { x.fillStyle = '#c4a47c'; x.fillRect(X(b0), -46, b1 - b0, 46); x.fillStyle = '#d8bc94'; x.fillRect(X(b0) - 4, -52, b1 - b0 + 8, 10); }
    x.fillStyle = '#9a5634'; x.beginPath(); x.ellipse(X(-560), -40, 30, 38, 0, 0, K.TAU); x.fill(); x.fillRect(X(-560) - 12, -96, 24, 20);
    for (const px of [-2000, 760, 1620]) { x.fillStyle = '#a8603a'; x.beginPath(); x.ellipse(X(px), -30, 34, 30, 0, 0, K.TAU); x.fill(); x.fillStyle = '#5a7a3e'; for (let k = 0; k < 6; k++) { x.beginPath(); x.ellipse(X(px) + (k - 2.5) * 10, -70 - (k % 2) * 16, 10, 26, (k - 2.5) * 0.25, 0, K.TAU); x.fill(); } }
  });
}
function paintLane() {
  const [c, x] = K.mk(2400, 1500);
  const g = x.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, '#d8bf98'); g.addColorStop(0.3, '#cfb58c'); g.addColorStop(1, '#a88c66');
  x.fillStyle = g; x.fillRect(0, 0, 2400, 1500);
  for (let i = 0; i < 900; i++) {
    const cx = K.rnd(i, 301) * 2400, cy = Math.pow(K.rnd(i, 302), 0.9) * 1500, L = (20 + K.rnd(i, 303) * 70) * (0.6 + cy / 900);
    for (const ox of [-2400, 0, 2400]) K.dab(x, cx + ox, cy, L, 3 + cy / 300, 0, K.shade('#c8ad84', (K.rnd(i, 304) - 0.5) * 0.2), 0.25, i + 3000, 3);
  }
  for (let i = 0; i < 260; i++) {
    const cx = K.rnd(i, 305) * 2400, cy = 10 + Math.pow(K.rnd(i, 306), 0.8) * 1480, r = (1.2 + K.rnd(i, 307) * 2.4) * (0.6 + cy / 900);
    x.fillStyle = K.rgba('#5a4026', 0.22); x.beginPath(); x.ellipse(cx + r * 0.3, cy + r * 0.3, r * 1.3, r * 0.6, 0, 0, K.TAU); x.fill();
    x.fillStyle = K.shade('#a88a66', (K.rnd(i, 308) - 0.5) * 0.4); x.beginPath(); x.ellipse(cx, cy, r * 1.2, r * 0.7, 0, 0, K.TAU); x.fill();
  }
  const sh = x.createLinearGradient(0, 0, 0, 50); sh.addColorStop(0, K.rgba('#2a1608', 0.35)); sh.addColorStop(1, K.rgba('#2a1608', 0));
  x.fillStyle = sh; x.fillRect(0, 0, 2400, 50);
  return c;
}
function paintFloor(col, seed) {
  const Wc = 2400, Hc = 900, [c, x] = K.mk(Wc, Hc);
  const g = x.createLinearGradient(0, 0, 0, Hc); g.addColorStop(0, K.shade(col, -0.06)); g.addColorStop(0.35, col); g.addColorStop(1, K.shade(col, -0.12));
  x.fillStyle = g; x.fillRect(0, 0, Wc, Hc);
  for (let i = 0; i < 900; i++) {
    const cx = K.rnd(i, seed) * Wc, cy = Math.pow(K.rnd(i, seed + 1), 0.9) * Hc, L = (20 + K.rnd(i, seed + 2) * 70) * (0.6 + cy / 600);
    for (const ox of [-Wc, 0, Wc]) K.dab(x, cx + ox, cy, L, 3 + cy / 250, 0, K.shade(col, (K.rnd(i, seed + 3) - 0.5) * 0.2), 0.25, i + 6000, 3);
  }
  const sh = x.createLinearGradient(0, 0, 0, 60); sh.addColorStop(0, K.rgba('#2a1608', 0.4)); sh.addColorStop(1, K.rgba('#2a1608', 0));
  x.fillStyle = sh; x.fillRect(0, 0, Wc, 60);
  return c;
}

// ------------------------------------------------------------------ the sick man's room (painted once)
const RM = { X0: -1200, X1: 1100, h: 1060 }, RD = { X: -640, w: 150, h: 300 }, RWN = { X: 60, top: -660, sill: -440, w: 170 };
const BED = { x0: -340, x1: 130, Y: GY - 30, top: GY - 116, hip: -100 };
function paintRoom() {
  return sprite(RM.X0, RM.X1, RM.h, (x, w) => {
    const X = (v) => v - RM.X0, col = '#cfa884';
    x.fillStyle = col; x.fillRect(0, -RM.h, w, RM.h + 6); wallTex(x, 0, w, RM.h, col, 401, 220);
    x.fillStyle = '#a8805c'; x.fillRect(0, -200, w, 206); wallTex(x, 0, w, 200, '#a8805c', 409, 160);
    x.fillStyle = K.rgba('#5a3a24', 0.4); x.fillRect(0, -204, w, 5);
    // the ceiling: dark beams and palm-rib planks
    const cg = x.createLinearGradient(0, -RM.h, 0, -880); cg.addColorStop(0, '#1e140e'); cg.addColorStop(1, '#3a2618');
    x.fillStyle = cg; x.fillRect(0, -RM.h, w, RM.h - 880);
    x.fillStyle = '#3e2a1c'; x.fillRect(0, -930, w, 50);
    for (let u = 30; u < w; u += 140) { x.fillStyle = '#5a3c26'; x.beginPath(); x.roundRect(u, -884, 46, 28, 6); x.fill(); x.fillStyle = K.rgba('#000000', 0.2); x.fillRect(u + 4, -856, 40, 10); }
    // the window (the opening shows a bright sky; the shutters open)
    const { X: wx, top: wt, sill: ws, w: ww } = RWN, r = ww / 2, cx = X(wx);
    const arch = (pad) => { x.beginPath(); x.moveTo(cx - r - pad, ws + pad); x.lineTo(cx - r - pad, wt + r); x.arc(cx, wt + r, r + pad, Math.PI, 0); x.lineTo(cx + r + pad, ws + pad); x.closePath(); };
    arch(20); x.fillStyle = '#e2c49c'; x.fill(); arch(9); x.fillStyle = '#5a3a24'; x.fill();
    arch(0); const sg = x.createLinearGradient(0, wt, 0, ws); sg.addColorStop(0, '#8ab4dc'); sg.addColorStop(0.7, '#e8e4d0'); sg.addColorStop(1, '#d8c4a0'); x.fillStyle = sg; x.fill();
    x.save(); arch(0); x.clip(); x.fillStyle = '#c8b090'; for (let k = 0; k < 5; k++) x.fillRect(cx - r + k * 40 - 10, ws - 40 - (k % 2) * 30, 34, 60); x.fillStyle = '#efe6d2'; x.fillRect(cx + 30, ws - 150, 14, 120); x.restore();
    x.strokeStyle = '#5a3a24'; x.lineWidth = 6; x.beginPath(); x.moveTo(cx, wt + 6); x.lineTo(cx, ws); x.moveTo(cx - r, ws - 110); x.lineTo(cx + r, ws - 110); x.stroke();
    for (const s of [-1, 1]) { x.fillStyle = '#6e4a2e'; x.beginPath(); x.roundRect(cx + s * (r + 22) - (s < 0 ? 54 : 0), wt + 50, 54, ws - wt - 50, 4); x.fill(); }
    x.fillStyle = '#7a5236'; x.fillRect(cx - r - 34, ws + 8, ww + 68, 16);
    // the door in the back wall (closed; it opens per frame)
    plankDoor(x, X(RD.X), RD.w, RD.h, '#6a4428');
    // the lamp niche over the bed's head, a peg with a cloth, a shelf with a jug and cups
    x.fillStyle = '#e0bc94'; x.beginPath(); x.roundRect(X(-200) - 64, -560, 128, 170, [64, 64, 6, 6]); x.fill();
    x.fillStyle = '#2a1a10'; x.beginPath(); x.roundRect(X(-200) - 50, -546, 100, 150, [50, 50, 2, 2]); x.fill();
    x.fillStyle = '#a8643a'; x.beginPath(); x.ellipse(X(-200), -406, 24, 9, 0, 0, K.TAU); x.fill();
    x.fillStyle = '#5a3a24'; x.fillRect(X(-200) - 70, -394, 140, 10);
    woodRect(x, X(560), -520, 300, 18, '#7a5232', 3);
    x.fillStyle = '#9a5634'; x.beginPath(); x.ellipse(X(620), -556, 26, 34, 0, 0, K.TAU); x.fill(); x.fillRect(X(620) - 10, -600, 20, 16);
    x.fillStyle = '#d8c8a8'; for (const u of [700, 760, 820]) { x.beginPath(); x.moveTo(X(u) - 14, -548); x.lineTo(X(u) + 14, -548); x.lineTo(X(u) + 10, -520); x.lineTo(X(u) - 10, -520); x.closePath(); x.fill(); }
    x.fillStyle = '#5a3a24'; x.fillRect(X(-440), -560, 14, 10);
    x.fillStyle = '#2f5d6a'; x.beginPath(); x.moveTo(X(-456), -552); x.lineTo(X(-406), -552); x.lineTo(X(-412), -400); x.lineTo(X(-452), -400); x.closePath(); x.fill();
    x.fillStyle = '#c8a050'; x.fillRect(X(-456), -450, 46, 6);
  });
}
// the low bed, the sleeper and his blanket (per frame)
function bed(ctx, cam) {
  const P = (X, Y) => K.proj(cam, X, Y, 1), z = cam.z;
  const [b0, bt] = P(BED.x0, BED.top), [b1] = P(BED.x1, BED.top), [, by] = P(0, BED.Y);
  ctx.fillStyle = '#5a3620'; for (const lx of [BED.x0 + 14, BED.x1 - 30]) { const [px] = P(lx, 0); ctx.fillRect(px, bt + 34 * z, 16 * z, by - bt - 34 * z); }
  ctx.fillStyle = '#7a4a2a'; ctx.fillRect(b0, bt + 26 * z, b1 - b0, 18 * z); ctx.fillStyle = '#5a3420'; ctx.fillRect(b0, bt + 44 * z, b1 - b0, 6 * z);
  ctx.fillStyle = '#7a4a2a'; ctx.fillRect(b0 - 8 * z, bt - 64 * z, 16 * z, by - bt + 64 * z);
  ctx.fillStyle = '#e8dcc4'; ctx.beginPath(); ctx.roundRect(b0 + 4 * z, bt, b1 - b0 - 8 * z, 28 * z, 9 * z); ctx.fill();
  ctx.strokeStyle = K.rgba('#9a8a70', 0.5); ctx.lineWidth = 2 * z; for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(b0 + 6 * z, bt + k * 7 * z); ctx.lineTo(b1 - 6 * z, bt + k * 7 * z); ctx.stroke(); }
  const [px, py] = P(BED.x0 + 70, BED.top - 8); ctx.fillStyle = '#f4ecda'; ctx.beginPath(); ctx.ellipse(px, py, 56 * z, 17 * z, 0.04, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.rgba('#000000', 0.25); ctx.fillRect(b0, by - 6 * z, b1 - b0, 8 * z);
}
function blanket(ctx, cam, x0, x1, base, hgt, col, stripe) {
  const pts = [];
  for (let i = 0; i <= 26; i++) { const v = i / 26, X = K.lerp(x0, x1, v), edge = K.smooth(K.clamp(v / 0.08)) * K.smooth(K.clamp((1 - v) / 0.05)); pts.push(K.proj(cam, X, base - hgt(v) * edge, 1)); }
  const [bxL, byL] = K.proj(cam, x0 - 4, BED.top + 28, 1), [bxR, byR] = K.proj(cam, x1 + 4, BED.top + 32, 1);
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(bxL, byL); pts.forEach((p) => ctx.lineTo(p[0], p[1])); ctx.lineTo(bxR, byR); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = stripe; ctx.lineWidth = 2.5 * cam.z;
  for (let k = 1; k <= 3; k++) { ctx.beginPath(); pts.forEach((p, i) => { const y = Math.min(p[1] + k * 8 * cam.z, byL); i ? ctx.lineTo(p[0], y) : ctx.moveTo(p[0], y); }); ctx.stroke(); }
}
// the sick man lies on his back, his head on the pillow at the left, the blanket up to his shoulders, one arm on it
const HX = BED.x0 + 92, HY = BED.top - 0.055 * MH;
function sleeper(ctx, cam, t) {
  const P = (X, Y) => K.proj(cam, X, Y, 1), z = cam.z, s = MH * z, lk = LK.S;
  const toDoor = pulse(t, 19.6, 20.0, 22.6, 23.2), lift = pulse(t, 21.4, 21.8, 22.2, 22.6), onHand = io(t, 24.6, 25.1) * (1 - io(t, 27.0, 27.5));
  const nod = pulse(t, 25.6, 25.8, 26.0, 26.3), br = 0.004 * Math.sin(t * 1.3);
  // the body under the blanket (breathing gently)
  blanket(ctx, cam, HX + 0.05 * MH, BED.x1 - 8, BED.top + 4, (v) => MH * (0.045 + br + 0.04 * Math.exp(-(((v - 0.2) / 0.17) ** 2)) + 0.032 * Math.exp(-(((v - 0.9) / 0.06) ** 2))), '#8a3a30', '#b8644a');
  // the head on the pillow: a skin oval (no face), the cap towards the crown, the grey beard at the chin
  const [hx, hy] = P(HX, HY), tilt = 0.14 * toDoor + 0.18 * onHand - 0.1 * nod;
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(-Math.PI / 2 + tilt); ctx.scale(s, s);
  ctx.fillStyle = K.shade(lk.skin, -0.12); ctx.fillRect(-0.025, 0.03, 0.045, 0.06);
  ctx.fillStyle = lk.skin; ctx.beginPath(); ctx.ellipse(0, 0, 0.05, 0.064, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = lk.beard; ctx.beginPath(); ctx.moveTo(-0.022, 0.006); ctx.quadraticCurveTo(-0.01, 0.07, 0.03, 0.068); ctx.quadraticCurveTo(0.055, 0.06, 0.052, 0.028);
  ctx.quadraticCurveTo(0.045, 0.034, 0.03, 0.03); ctx.quadraticCurveTo(0.0, 0.03, -0.006, 0.0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = lk.wrap; ctx.beginPath(); ctx.ellipse(-0.004, -0.03, 0.052, 0.04, 0, Math.PI, K.TAU); ctx.fill();
  ctx.restore();
  // the near arm on the blanket: it rises to greet, then holds the visitor's hand
  const sh = [HX + 0.12 * MH, BED.top - 0.085 * MH], el = [HX + 0.29 * MH, BED.top - 0.095 * MH];
  const th = 0.2 + (-1.9 - 0.2) * lift + (-2.95 - 0.2) * onHand, hand = [el[0] + 0.16 * MH * Math.cos(th), el[1] + 0.16 * MH * Math.sin(th)];
  const Ps = P(...sh), Pe = P(...el), Ph = P(...hand);
  ctx.lineCap = 'round'; ctx.strokeStyle = lk.robe; ctx.lineWidth = 0.075 * s;
  ctx.beginPath(); ctx.moveTo(...Ps); ctx.lineTo(...Pe); ctx.lineTo(...Ph); ctx.stroke();
  ctx.strokeStyle = K.rgba('#000000', 0.16); ctx.lineWidth = 0.012 * s; ctx.beginPath(); ctx.moveTo(...Pe); ctx.lineTo(...Ph); ctx.stroke();
  ctx.fillStyle = lk.skin; ctx.beginPath(); ctx.ellipse(Ph[0], Ph[1], 0.028 * s, 0.022 * s, Math.atan2(Ph[1] - Pe[1], Ph[0] - Pe[0]), 0, K.TAU); ctx.fill();
}

// ------------------------------------------------------------------ the host's courtyard (painted once)
const CY = { X0: -1400, X1: 1400, h: 760 }, CD = { X: -500, w: 210, h: 340 };
function paintCourt() {
  return sprite(CY.X0, CY.X1, CY.h, (x, w) => {
    const X = (v) => v - CY.X0, col = '#dcc6a0', top = 560;
    x.fillStyle = col; x.fillRect(0, -top, w, top + 6); wallTex(x, 0, w, top, col, 501, 220);
    x.fillStyle = '#b89a72'; x.fillRect(0, -80, w, 86); wallTex(x, 0, w, 80, '#b89a72', 507, 160);
    x.fillStyle = K.shade(col, 0.1); x.fillRect(-4, -top - 14, w + 8, 16);
    for (let u = 8; u < w - 18; u += 26) { x.fillStyle = K.shade(col, 0.05); x.beginPath(); x.moveTo(u, -top - 14); x.lineTo(u + 9, -top - 32); x.lineTo(u + 18, -top - 14); x.closePath(); x.fill(); }
    // the arched doorway into the house: warm lamplight inside
    const cx = X(CD.X), r = CD.w / 2;
    const path = (p) => { x.beginPath(); x.moveTo(cx - r - p, 0); x.lineTo(cx - r - p, -CD.h + r); x.arc(cx, -CD.h + r, r + p, Math.PI, 0); x.lineTo(cx + r + p, 0); x.closePath(); };
    path(16); x.fillStyle = '#ecdcb8'; x.fill();
    path(0); const ig = x.createLinearGradient(0, -CD.h, 0, 0); ig.addColorStop(0, '#6a3e20'); ig.addColorStop(0.6, '#c4843e'); ig.addColorStop(1, '#e0a050'); x.fillStyle = ig; x.fill();
    x.save(); path(0); x.clip(); x.fillStyle = '#8a3a2a'; x.fillRect(cx - r, -26, CD.w, 26); x.fillStyle = 'rgba(90,50,24,0.6)'; x.fillRect(cx + r * 0.35, -CD.h, 16, CD.h - 26); x.restore();
    // a carved wooden window, lit from inside; cushions along the wall bench
    const wx = X(520);
    x.fillStyle = '#6a4428'; x.fillRect(wx - 110, -380, 220, 170); x.fillStyle = '#f0b060'; x.fillRect(wx - 96, -366, 192, 142);
    x.strokeStyle = '#6a4428'; x.lineWidth = 6; for (let u = -96; u <= 96; u += 24) { x.beginPath(); x.moveTo(wx + u, -366); x.lineTo(wx + u, -224); x.stroke(); } for (let v = -366; v <= -224; v += 24) { x.beginPath(); x.moveTo(wx - 96, v); x.lineTo(wx + 96, v); x.stroke(); }
    x.fillStyle = '#c4a47c'; x.fillRect(X(-1300), -60, X(-700) - X(-1300), 60); x.fillRect(X(200), -60, X(1300) - X(200), 60);
    for (let k = 0; k < 6; k++) { const ux = X(260) + k * 170; x.fillStyle = ['#8a3a30', '#2f5d6a', '#b07a30'][k % 3]; x.beginPath(); x.roundRect(ux, -112, 140, 56, 18); x.fill(); x.fillStyle = K.rgba('#000000', 0.15); x.fillRect(ux + 8, -66, 124, 8); }
    for (const px of [-1150, 1180]) { x.fillStyle = '#a8603a'; x.beginPath(); x.ellipse(X(px), -40, 44, 40, 0, 0, K.TAU); x.fill(); x.fillStyle = '#4e6a38'; for (let k = 0; k < 7; k++) { x.beginPath(); x.ellipse(X(px) + (k - 3) * 13, -96 - (k % 2) * 20, 12, 34, (k - 3) * 0.22, 0, K.TAU); x.fill(); } }
  });
}

function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H);
  A.facade = paintFacade(); A.lane = paintLane(); A.room = paintRoom(); A.court = paintCourt();
  A.floor = paintFloor('#8a6a4c', 611); A.cfloor = paintFloor('#c2a47e', 621);
  A.clouds = K.paintSky({ w: 2160, h: 900, seed: 77, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.2, y1: 0.8, cover: 0.3, col: '#c9cfdc', lit: '#ffffff', litBottom: 0.75, sx: 700, sy: 70, flat: false } });
}

// ------------------------------------------------------------------ the lane, drawn per frame
function palm(ctx, cam, t, X, Y, h, ph = 0, P) {
  const [px, py, z] = K.proj(cam, X, Y, 1), hh = h * z;
  if (px < -400 * z || px > W + 400 * z) return;
  const sway = Math.sin(t * 0.8 + ph) * 0.5 + Math.sin(t * 1.9 + ph) * 0.2;
  const leaf = K.mix('#55703e', '#1e2a30', P.night * 0.7), leafD = K.shade(leaf, -0.25);
  const tx = px + 18 * z + sway * 6 * z, ty = py - hh;
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = K.mix('#7a5a3c', '#2a2430', P.night * 0.6); ctx.lineWidth = 24 * z;
  ctx.beginPath(); ctx.moveTo(px, py); ctx.quadraticCurveTo(px + 30 * z, py - hh * 0.5, tx, ty); ctx.stroke();
  for (let k = 0; k < 11; k++) {
    const a = -Math.PI / 2 + (k / 10 - 0.5) * 3.6 + sway * 0.05 * (k % 2 ? 1 : -1), L = (160 + 40 * (k % 3)) * z;
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.55 + L * 0.32;
    ctx.fillStyle = k % 2 ? leaf : leafD;
    ctx.beginPath(); ctx.moveTo(tx, ty);
    ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.6, ty + Math.sin(a) * L * 0.6 - L * 0.16, ex, ey);
    ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.5, ty + Math.sin(a) * L * 0.5 + L * 0.03, tx, ty + 4 * z); ctx.fill();
  }
  ctx.restore();
}
function skyAndTown(ctx, cam, t, P) {
  const z = cam.z, top = cam.hy + (FB - 470) * z;
  const g = ctx.createLinearGradient(0, Math.min(0, top - 1100), 0, top + 160);
  g.addColorStop(0, P.top); g.addColorStop(0.5, P.mid); g.addColorStop(0.84, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  if (P.star > 0.01) K.stars(ctx, t, { n: 170, y0: 0, y1: Math.max(300, top), a: P.star, seed: 19, ox: -cam.x * 0.02 });
  if (P.moon > 0.01) K.moon(ctx, 960 - cam.x * 0.01, 150, 26, P.moon, { phase: 0.25, side: 1, darkCol: K.mix(P.top, P.mid, 0.4) });
  const sx = P.sunX * W - cam.x * 0.02, sy = top + 120 - P.sunY;
  if (P.sunA > 0.01) { K.glow(ctx, sx, sy, 560, P.glowC, 0.3 * P.sunA); K.sun(ctx, sx, sy, 30, P.sunA, { col: '#fff3d6', halo: P.glowC }); }
  else if (P.night < 0.9) K.glow(ctx, sx, top + 100, 900, P.glowC, 0.25 * (1 - P.night));
  const c = A.clouds, cw = c.width, drift = -(t * 8 + cam.x * 0.03);
  if (P.cloudA > 0.02) { ctx.save(); ctx.globalAlpha = P.cloudA * (1 - 0.6 * P.night); for (let x = ((drift % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(c, x, top - 1300, cw, c.height); ctx.restore(); }
  // the town beyond the lane: roofs, a far minaret, palms (slight parallax)
  const zf = 1 + (z - 1) * 0.35, base = cam.hy + (FB - 240) * z;
  ctx.fillStyle = P.far;
  for (let i = 0; i < 46; i++) {
    const X = -3400 + i * 150 + K.rr(i, 3, -40, 40), px = cam.cx + (X - cam.x * 0.35) * zf, w = K.rr(i, 4, 100, 180) * zf, h = K.rr(i, 5, 120, 330) * zf;
    if (px + w < -60 || px > W + 60) continue;
    ctx.fillRect(px, base - h, w, h + 300);
    if (K.rnd(i, 6) < 0.3) { ctx.beginPath(); ctx.ellipse(px + w / 2, base - h, w * 0.3, w * 0.28, 0, Math.PI, 0); ctx.fill(); }
    if (P.win > 0.1 && K.rnd(i, 8) < 0.4) { ctx.save(); ctx.fillStyle = K.rgba('#ffc070', 0.8 * P.win); ctx.fillRect(px + w * 0.4, base - h * 0.6, 5 * zf, 8 * zf); ctx.restore(); }
  }
  const mx = cam.cx + (-900 - cam.x * 0.35) * zf;
  ctx.fillRect(mx - 14 * zf, base - 560 * zf, 28 * zf, 560 * zf); ctx.fillRect(mx - 22 * zf, base - 470 * zf, 44 * zf, 8 * zf);
  ctx.beginPath(); ctx.moveTo(mx - 12 * zf, base - 560 * zf); ctx.quadraticCurveTo(mx, base - 610 * zf, mx + 12 * zf, base - 560 * zf); ctx.fill();
  K.haze(ctx, base - 120 * zf, 160 * zf, P.low, 0.25 * (1 - P.night));
}
function laneSet(ctx, cam, t, P, items, o = {}) {
  skyAndTown(ctx, cam, t, P);
  K.drawLayer(ctx, cam, { variants: [A.lane], p: 1, x0: -1200, y0: FB - 4, tile: true }, 0);
  const L = light(P);
  const list = [];
  list.push({ Y: FB - 3, f: () => { spriteAt(ctx, cam, A.facade); doors(ctx, cam, t, P, o); } });
  for (const [X, h, ph] of [[-1640, 620, 0], [90, 560, 1.3], [880, 600, 2.1], [2320, 640, 0.6]]) list.push({ Y: FB - 2, f: () => palm(ctx, cam, t, X, FB - 6, h, ph, P) });
  list.push({ Y: FB - 1, f: () => lanterns(ctx, cam, t, P) });
  for (const it of items) list.push(it.Y != null && it.f ? it : { Y: it.Y, f: () => man(ctx, cam, it, L, P) });
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  finishLane(ctx, cam, t, P);
}
// a door that is open: the dark (or lit) inside, the leaf swung in
function openDoor(ctx, cam, Dr, u, P, arch = false) {
  if (u <= 0.01) return;
  const z = cam.z, [x0, y0] = K.proj(cam, Dr.X - Dr.w / 2, FB - Dr.h, 1), [x1, y1] = K.proj(cam, Dr.X + Dr.w / 2, FB, 1), r = (x1 - x0) / 2;
  if (x1 < 0 || x0 > W) return;
  ctx.save(); ctx.beginPath();
  if (arch) { ctx.moveTo(x0, y1); ctx.lineTo(x0, y0 + r); ctx.arc((x0 + x1) / 2, y0 + r, r, Math.PI, 0); ctx.lineTo(x1, y1); } else ctx.rect(x0, y0, x1 - x0, y1 - y0);
  ctx.closePath(); ctx.clip();
  const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.mix('#1e140c', '#8a4a20', P.lamp)); g.addColorStop(1, K.mix('#3a2818', '#e0a050', P.lamp));
  ctx.fillStyle = g; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  const lw = (x1 - x0) * (1 - 0.72 * u);
  ctx.fillStyle = K.shade(Dr.col, -0.15); ctx.fillRect(x0, y0, lw * (1 - u) + 6 * z, y1 - y0);
  ctx.fillStyle = Dr.col; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + lw * 0.35 + 10 * z, y0 + 14 * z); ctx.lineTo(x0 + lw * 0.35 + 10 * z, y1 - 8 * z); ctx.lineTo(x0, y1); ctx.closePath(); ctx.fill();
  ctx.restore();
  if (P.lamp > 0.05) K.glow(ctx, (x0 + x1) / 2, y1 - 40 * z, 160 * z, '#ffb060', 0.35 * P.lamp * u);
}
function doors(ctx, cam, t, P, o) {
  openDoor(ctx, cam, DA, o.dA ?? 0, P);
  openDoor(ctx, cam, DS, o.dS ?? 0, P);
  openDoor(ctx, cam, DH, o.dH ?? 0, P, true);
}
function lanterns(ctx, cam, t, P) {
  for (const s of [-1, 1]) {
    const X = DH.X + s * 130, sw = 0.05 * Math.sin(t * 1.3 + s), [hx, hy, z] = K.proj(cam, X, FB - DH.h - 16, 1);
    if (hx < -80 || hx > W + 80) continue;
    const L = 70 * z, lx = hx + Math.sin(sw) * L, ly = hy + Math.cos(sw) * L;
    ctx.strokeStyle = '#3a2618'; ctx.lineWidth = 2 * z; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(lx, ly); ctx.stroke();
    ctx.fillStyle = '#6a4a2a'; ctx.beginPath(); ctx.moveTo(lx - 14 * z, ly + 8 * z); ctx.lineTo(lx + 14 * z, ly + 8 * z); ctx.lineTo(lx, ly - 4 * z); ctx.closePath(); ctx.fill();
    ctx.fillStyle = K.mix('#c8a060', '#ffd890', P.lamp); ctx.beginPath(); ctx.roundRect(lx - 12 * z, ly + 8 * z, 24 * z, 34 * z, 6 * z); ctx.fill();
    ctx.strokeStyle = '#6a4a2a'; ctx.lineWidth = 2 * z; ctx.beginPath(); ctx.moveTo(lx, ly + 8 * z); ctx.lineTo(lx, ly + 42 * z); ctx.stroke();
    ctx.fillStyle = '#6a4a2a'; ctx.fillRect(lx - 14 * z, ly + 40 * z, 28 * z, 6 * z);
    if (P.lamp > 0.02) { const fl = 0.9 + 0.1 * Math.sin(t * 9 + s); K.glow(ctx, lx, ly + 24 * z, 150 * z, '#ffb860', 0.55 * P.lamp * fl); K.glow(ctx, lx, ly + 24 * z, 40 * z, '#fff0c0', 0.8 * P.lamp * fl); }
  }
}
function finishLane(ctx, cam, t, P) {
  grade(ctx, P.grade, P.gA);
  if (P.win > 0.02) for (const [X, Y, w, h] of WGL) {
    const [x, y, z] = K.proj(cam, X, Y, 1); if (x < -100 || x > W + 100) continue;
    const fl = 0.9 + 0.1 * Math.sin(t * 5 + X);
    ctx.fillStyle = K.rgba('#ffc070', 0.75 * P.win * fl); ctx.fillRect(x - (w / 2 - 3) * z, y - (h / 2 - 3) * z, (w - 6) * z, (h - 6) * z);
    K.glow(ctx, x, y, (w + 40) * z, '#ffb45a', 0.4 * P.win * fl);
  }
  if (P.dust > 0.02) K.motes(ctx, t, { n: 24, y0: 500, y1: 1700, col: '#ffe8bf', a: P.dust, r: [1.2, 3], rise: 8, seed: 93 });
}

// ------------------------------------------------------------------ actors
// S2: A comes out of his door; B (coming the other way) greets him first; A answers; they clasp hands
const xA2 = (t) => DA.X + 120 * K.clamp(t - 11.7, 0, 2.9), XA2 = DA.X + 348, XB2 = XA2 + 136;
function A2(t) {
  const a = { X: DA.X, Y: GY, facing: 1, look: LK.A, sc: 1 };
  if (t < 10.9) { a.alpha = 0; a.pose = K.standPose({}); return a; }
  if (t < 11.7) { const u = io(t, 10.9, 11.7); a.alpha = K.clamp((t - 10.9) / 0.3); a.Y = K.lerp(FB + 8, GY, u); a.sc = K.lerp(0.93, 1, u); return walk(a, (t - 10.9) * 90, 0.04); }
  if (t < 14.6) { a.X = xA2(t); return walk(a, 72 + (t - 11.7) * 120, 0.05); }
  if (t < 18.1) {
    a.X = XA2;
    const raise = pulse(t, 15.2, 15.55, 15.75, 16.0), cl = io(t, 15.95, 16.2) * (1 - io(t, 17.3, 17.6)), shake = 0.012 * Math.sin((t - 16.2) * 10) * pulse(t, 16.2, 16.35, 17.0, 17.3);
    const clasp = toLocal(a, (XA2 + XB2) / 2, GY - 7 - 0.5 * MH), chest = io(t, 16.45, 16.8) * (1 - io(t, 17.4, 17.8)), nod = pulse(t, 16.7, 16.9, 17.05, 17.3);
    let hn = mixP(REST[1], RAISE, raise); hn = mixP(hn, [clasp[0], clasp[1] + shake], cl);
    a.pose = K.standPose({ lean: 0.03 + 0.03 * cl + 0.04 * nod, hands: [mixP(REST[0], CHEST, chest), hn], headTilt: 0.04 + 0.08 * nod + breathe(t) });
    return a;
  }
  a.X = XA2 + 120 * (t - 18.1); return walk(a, (t - 18.1) * 120, 0.05);
}
function B2(t) {
  const a = { X: Math.max(XB2, 190 - 115 * (t - 10.4)), Y: GY - 14, facing: -1, look: LK.B, sc: 1 };
  if (a.X > XB2 + 0.5) return walk(a, (t - 10.4) * 115, 0.05);
  if (t < 17.9) {
    const raise = pulse(t, 14.45, 14.8, 15.3, 15.6), cl = io(t, 15.95, 16.2) * (1 - io(t, 17.3, 17.6)), shake = 0.012 * Math.sin((t - 16.2) * 10) * pulse(t, 16.2, 16.35, 17.0, 17.3);
    const clasp = toLocal(a, (XA2 + XB2) / 2 + 3, GY - 6 - 0.5 * MH), chest = pulse(t, 16.3, 16.6, 17.2, 17.6);
    let hn = mixP(REST[1], RAISE, raise); hn = mixP(hn, [clasp[0], clasp[1] + shake], cl);
    a.pose = K.standPose({ lean: 0.03 + 0.04 * chest, hands: [mixP(REST[0], CHEST, chest), hn], headTilt: 0.05 + 0.05 * chest + breathe(t, 1) });
    return a;
  }
  a.X = XB2 - 115 * (t - 17.9); return walk(a, (t - 17.9) * 115, 0.05);
}
function passers2(t) {
  return [[-1700, 1, 70, GY + 40, 1, 1], [-500, -1, 80, GY - 30, 3, 0.95], [-1450, 1, 70, GY - 56, 5, 0.9], [-900, -1, 75, GY + 70, 6, 1], [-2000, 1, 95, GY - 10, 0, 1]].map(([x0, dir, v, Y, lk, sc], i) => {
    const a = { X: x0 + dir * v * (t - 5), Y, facing: dir, look: PASS[lk], sc };
    return walk(a, v * (t - 5) + i * 60, 0.05);
  });
}
// S3: the room: the knock, the door, A comes in, greets, sits by the sick man's head, his hand on his forehead
const AX3 = -392;
function A3(t) {
  const a = { X: RD.X, Y: GY, facing: 1, look: LK.A, sc: 1 };
  if (t < 20.45) { a.alpha = 0; a.pose = K.standPose({}); return a; }
  const greet = pulse(t, 21.0, 21.35, 21.9, 22.2);
  if (t < 21.25) { const u = io(t, 20.45, 21.25); a.alpha = K.clamp((t - 20.45) / 0.3); a.Y = K.lerp(FB + 8, GY, u); a.sc = K.lerp(0.93, 1, u); walk(a, (t - 20.45) * 90, 0.04); a.pose.hands[1] = mixP(a.pose.hands[1], RAISE, greet); return a; }
  if (t < 21.45) { a.pose = K.standPose({ hands: [REST[0], mixP(REST[1], RAISE, greet)], headTilt: 0.04 }); return a; }
  if (t < 23.05) { a.X = RD.X + (AX3 - RD.X) * K.clamp((t - 21.45) / 1.6); walk(a, (t - 21.45) * 150, 0.05); a.pose.hands[1] = mixP(a.pose.hands[1], RAISE, greet); return a; }
  a.X = AX3;
  if (t < 23.9) {
    const u = io(t, 23.05, 23.85), st = K.standPose({ lean: 0.06, headTilt: 0.06 }), kn = K.kneelPose({ lean: 0.2, hands: [[0.11, -0.2], [0.13, -0.2]], headTilt: 0.12 }), si = K.sitPose({ lean: 0.1, hands: SREST, headTilt: 0.1 });
    return { ...a, ...(u < 0.5 ? poseMix(st, kn, u * 2) : poseMix(kn, si, u * 2 - 1)) };
  }
  const on = io(t, 24.0, 24.45) * (1 - io(t, 27.1, 27.6)), head = toLocal(a, HX - 0.025 * MH, HY - 0.05 * MH);
  const nod = pulse(t, 25.3, 25.5, 25.7, 26.0) + pulse(t, 26.4, 26.6, 26.8, 27.1);
  a.pose = K.sitPose({ lean: 0.1 + 0.18 * on + 0.04 * nod, hands: [SREST[0], mixP(SREST[1], head, on)], headTilt: 0.12 + 0.06 * on + 0.08 * nod + breathe(t) });
  return a;
}
// S4: the funeral passes (to the left); A comes out of the sick man's door, stands, then walks behind it
const XF = (t) => 200 - 75 * (t - 28.4), YP = GY - 8 - 0.81 * MH;
const BEARERS = [[0, GY - 8, 1], [290, GY - 8, 4], [14, GY - 34, 6], [304, GY - 34, 0]];
const FOLLOW = [[400, GY - 14, 2], [620, GY + 2, 5], [760, GY - 22, 3], [900, GY + 6, 0], [1040, GY - 10, 6]];
function bearer(t, [dx, Y, lk], i) {
  const a = { X: XF(t) + dx, Y, facing: -1, look: PASS[lk], sc: 1 };
  walk(a, 75 * (t - 28.4) + i * 47, 0.03, 0.5);
  const yp = a.Y - 0.81 * MH + 4;
  a.pose.hands = [toLocal(a, a.X - 0.02 * MH, yp + 2), toLocal(a, a.X - 0.07 * MH, yp)];
  a.pose.headTilt = 0.04;
  return a;
}
function follower(t, [dx, Y, lk], i) {
  const a = { X: XF(t) + dx, Y, facing: -1, look: PASS[lk], sc: 1 };
  walk(a, 75 * (t - 28.4) + i * 61 + 20, 0.05, 0.5);
  a.pose.headTilt += 0.1; a.pose.hands = [mixP(a.pose.hands[0], [0.04, -0.52], 0.5), mixP(a.pose.hands[1], [0.06, -0.52], 0.5)];
  return a;
}
const SLOT = 510;
function A4(t) {
  const a = { X: DS.X, Y: GY + 26, facing: 1, look: LK.A, sc: 1 };
  if (t < 28.5) { a.alpha = 0; a.pose = K.standPose({}); return a; }
  if (t < 29.2) { const u = io(t, 28.5, 29.2); a.alpha = K.clamp((t - 28.5) / 0.3); a.Y = K.lerp(FB + 8, GY + 26, u); a.sc = K.lerp(0.93, 1, u); return walk(a, (t - 28.5) * 80, 0.04); }
  const tj = 28.4 + (200 + SLOT - DS.X) / 75;      // when his place in the line reaches him
  if (t < tj) {
    a.facing = turn(t, 29.3, 1, -1, 0.45);
    const chest = io(t, 29.7, 30.1) * (1 - io(t, tj - 0.5, tj - 0.1));
    a.pose = K.standPose({ lean: 0.02 + 0.03 * chest, hands: [REST[0], mixP(REST[1], CHEST, chest)], headTilt: 0.04 + 0.12 * chest + breathe(t) });
    return a;
  }
  a.facing = -1; a.X = XF(t) + SLOT; a.Y = K.lerp(GY + 26, GY - 4, io(t, tj, tj + 1.4));
  walk(a, 75 * (t - tj), 0.05, 0.5); a.pose.headTilt += 0.1;
  return a;
}
function bier(ctx, cam, t) {
  const z = cam.z, x0 = XF(t) - 50, x1 = XF(t) + 345, [ax, ay] = K.proj(cam, x0, YP, 1), [bx] = K.proj(cam, x1, YP, 1);
  if (bx < -50 || ax > W + 50) return;
  const bob = 2 * z * Math.sin(t * 5.2);
  // the two poles, the bed of the bier, the plain cover (flat, a plain border): nothing of the body is shown
  ctx.fillStyle = '#6a4428'; ctx.fillRect(ax, ay - 6 * z + bob, bx - ax, 10 * z);
  const [cx0] = K.proj(cam, x0 + 40, 0, 1), [cx1] = K.proj(cam, x1 - 40, 0, 1), top = ay - 66 * z + bob;
  ctx.fillStyle = '#5a3a22'; ctx.fillRect(cx0, ay - 18 * z + bob, cx1 - cx0, 14 * z);
  ctx.fillStyle = '#2f5a46'; ctx.beginPath(); ctx.moveTo(cx0 - 10 * z, ay + 14 * z + bob); ctx.lineTo(cx0 - 4 * z, top + 14 * z); ctx.quadraticCurveTo(cx0, top, cx0 + 20 * z, top);
  ctx.lineTo(cx1 - 20 * z, top); ctx.quadraticCurveTo(cx1, top, cx1 + 4 * z, top + 14 * z); ctx.lineTo(cx1 + 10 * z, ay + 14 * z + bob); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#d8c490', 0.7); ctx.lineWidth = 3 * z; ctx.beginPath(); ctx.moveTo(cx0 - 6 * z, ay + 6 * z + bob); ctx.lineTo(cx1 + 6 * z, ay + 6 * z + bob); ctx.stroke();
  ctx.fillStyle = K.rgba('#ffffff', 0.12); ctx.fillRect(cx0 + 20 * z, top + 3 * z, cx1 - cx0 - 40 * z, 5 * z);
  ctx.strokeStyle = K.rgba('#000000', 0.18); ctx.lineWidth = 2 * z; for (const u of [0.3, 0.5, 0.7]) { const xx = K.lerp(cx0, cx1, u); ctx.beginPath(); ctx.moveTo(xx, top + 10 * z); ctx.quadraticCurveTo(xx + 6 * z, ay - 20 * z, xx + 2 * z, ay + 12 * z + bob); ctx.stroke(); }
}
function funeralItems(cam, t, P, withA) {
  const L = light(P), its = [];
  BEARERS.forEach((b, i) => its.push(bearer(t, b, i)));
  FOLLOW.forEach((f, i) => its.push(follower(t, f, i)));
  if (withA) its.push(A4(t));
  const out = its.map((a) => ({ Y: a.Y, f: () => man(cam.ctx, cam, a, L, P) }));
  out.push({ Y: GY - 20, f: () => bier(cam.ctx, cam, t) });
  return out;
}
// S5: the invitation: the host comes out, greets A, invites him (open hand towards his door); A accepts
const XA5 = 1662, XH5 = 1796;
function A5(t) {
  const a = { X: Math.min(XA5, 1400 + 115 * (t - 37.0)), Y: GY, facing: 1, look: LK.A, sc: 1 };
  if (a.X < XA5 - 0.5) return walk(a, (t - 37.0) * 115, 0.05);
  if (t < 43.2) {
    const raise = pulse(t, 39.7, 40.0, 40.2, 40.45), chest = io(t, 41.7, 42.05) * (1 - io(t, 42.9, 43.2));
    const nod = pulse(t, 41.9, 42.1, 42.3, 42.55) + pulse(t, 42.55, 42.75, 42.9, 43.15);
    a.pose = K.standPose({ lean: 0.03 + 0.04 * nod, hands: [mixP(REST[0], CHEST, chest), mixP(REST[1], RAISE, raise)], headTilt: 0.04 + 0.1 * nod + breathe(t) });
    return a;
  }
  a.facing = turn(t, 43.2, 1, -1, 0.4);
  if (t < 43.6) { a.pose = K.standPose({ headTilt: 0.04 }); return a; }
  a.X = XA5 - 115 * (t - 43.6); return walk(a, (t - 43.6) * 115, 0.05);
}
function H5(t) {
  const a = { X: DH.X, Y: GY - 12, facing: -1, look: LK.H, sc: 1 };
  if (t < 37.9) { a.alpha = 0; a.pose = K.standPose({}); return a; }
  if (t < 38.6) { const u = io(t, 37.9, 38.6); a.alpha = K.clamp((t - 37.9) / 0.3); a.Y = K.lerp(FB + 8, GY - 12, u); a.sc = K.lerp(0.93, 1, u); return walk(a, (t - 37.9) * 80, 0.04); }
  if (t < 39.1) { a.X = DH.X + (XH5 - DH.X) * io(t, 38.6, 39.1); return walk(a, (t - 38.6) * 110 + 56, 0.05); }
  a.X = XH5;
  if (t < 43.1) {
    const raise = pulse(t, 39.25, 39.6, 39.85, 40.1), chest = pulse(t, 40.3, 40.55, 40.75, 41.0);
    const back = pulse(t, 40.8, 41.05, 41.5, 41.75);       // he half turns and opens his hand towards his door
    a.facing = t < 41.3 ? turn(t, 40.8, -1, 1, 0.3) : turn(t, 41.45, 1, -1, 0.3);
    const inv = pulse(t, 41.6, 41.85, 42.6, 42.9);
    let hn = mixP(REST[1], RAISE, raise); hn = mixP(hn, OPEN, Math.max(back, inv));
    a.pose = K.standPose({ lean: 0.03 + 0.03 * chest, hands: [mixP(REST[0], CHEST, chest), hn], headTilt: 0.04 + 0.05 * chest + breathe(t, 2) });
    return a;
  }
  a.facing = turn(t, 43.1, -1, 1, 0.4);
  if (t < 43.5) { a.pose = K.standPose({}); return a; }
  a.X = XH5 + (DH.X - XH5) * io(t, 43.5, 43.95); a.Y = K.lerp(GY - 12, FB + 8, io(t, 43.7, 44.0)); a.alpha = 1 - K.clamp((t - 43.8) / 0.2);
  return walk(a, (t - 43.5) * 100, 0.04);
}
// S5b: dusk at the host's door: the host welcomes A (and B behind him) in
function H5b(t) {
  const a = { X: DH.X + 120, Y: GY - 22, facing: -1, look: LK.H, sc: 1 };
  const inv = pulse(t, 44.6, 44.9, 45.9, 46.3), chest = pulse(t, 45.0, 45.3, 45.6, 45.9);
  a.pose = K.standPose({ lean: 0.03, hands: [mixP(REST[0], CHEST, chest), mixP(REST[1], OPEN, inv)], headTilt: 0.05 + breathe(t, 3) });
  return a;
}
function A5b(t) {
  const a = { X: Math.min(DH.X, 1560 + 140 * (t - 44.0)), Y: GY, facing: 1, look: LK.A, sc: 1 };
  if (a.X < DH.X - 0.5) { walk(a, (t - 44.0) * 140, 0.05); return a; }
  const tin = 44.0 + (DH.X - 1560) / 140, u = io(t, tin, tin + 0.6);
  a.Y = K.lerp(GY, FB + 8, u); a.sc = K.lerp(1, 0.93, u); a.alpha = 1 - K.clamp((t - tin - 0.3) / 0.3);
  return walk(a, (t - 44.0) * 140, 0.04);
}
function B5b(t) {
  const a = { X: Math.min(DH.X - 90, 1330 + 140 * (t - 44.0)), Y: GY - 8, facing: 1, look: LK.B, sc: 1 };
  if (a.X < DH.X - 90.5) return walk(a, (t - 44.0) * 140 + 40, 0.05);
  a.pose = K.standPose({ headTilt: 0.04 + breathe(t, 1) });
  return a;
}
// S6: the meal: five men sit round the dish; the man who sneezes (N), A answers him
const SEAT = { G: [-350, GY - 2, 1, 2], N: [-200, GY + 12, 1], B: [-40, GY - 84, -1], A: [210, GY + 12, -1], H: [360, GY - 2, -1] };
const TRAY = { X: 0, Y: GY - 8 };
function eatHand(a, t, ph, per = 3.4) {
  const c = ((t + ph) % per) / per, toDish = [0.33 + 0.05 * K.rnd(Math.floor((t + ph) / per), 7), -0.09];
  const dip = c < 0.25 ? io(c, 0, 0.12) * (1 - io(c, 0.14, 0.25)) : 0, mouth = c >= 0.22 && c < 0.5 ? io(c, 0.22, 0.32) * (1 - io(c, 0.4, 0.5)) : 0;
  let h = mixP(SREST[1], toDish, dip); h = mixP(h, [0.08, -0.5], mouth);
  return { h, lean: 0.14 * dip + 0.04 * mouth };
}
function sitter(t, key, look, opt = {}) {
  const [X, Y, f] = SEAT[key], a = { X, Y, facing: f, look, sc: key === 'B' ? 0.88 : 1 };
  const e = opt.noEat ? { h: SREST[1], lean: 0 } : eatHand(a, t, opt.ph || 0, opt.per || 3.4);
  a.pose = K.sitPose({ lean: 0.05 + e.lean, hands: [SREST[0], e.h], headTilt: 0.06 + breathe(t, X) });
  return a;
}
const EAT_OFF = [49.6, 54.5];
function N6(t) {
  const a = { X: SEAT.N[0], Y: SEAT.N[1], facing: 1, look: LK.N, sc: 1 };
  if (t < EAT_OFF[0] || t > EAT_OFF[1]) return sitter(t, 'N', LK.N, { ph: 1.1 });
  const pre = pulse(t, 49.95, 50.2, 50.22, 50.3), jerk = pulse(t, 50.22, 50.32, 50.5, 50.95), face = pulse(t, 50.05, 50.25, 50.6, 50.85);
  const chest = io(t, 50.85, 51.2) * (1 - io(t, 52.3, 52.7)), open = pulse(t, 53.1, 53.4, 54.0, 54.3), nod = pulse(t, 53.3, 53.5, 53.7, 53.95);
  let hn = mixP(SREST[1], [0.08, -0.5], face); hn = mixP(hn, SCHEST, chest); hn = mixP(hn, SOPEN, open);
  a.pose = K.sitPose({ lean: 0.05 - 0.05 * pre + 0.2 * jerk + 0.03 * chest + 0.04 * nod, hands: [SREST[0], hn], headTilt: 0.06 - 0.16 * pre + 0.36 * jerk + 0.08 * nod + breathe(t) });
  return a;
}
function A6(t) {
  const a = { X: SEAT.A[0], Y: SEAT.A[1], facing: -1, look: LK.A, sc: 1 };
  if (t < EAT_OFF[0] || t > EAT_OFF[1]) return sitter(t, 'A', LK.A, { ph: 2.3 });
  const look = io(t, 50.3, 50.7), open = pulse(t, 51.4, 51.75, 52.9, 53.3), chest = pulse(t, 53.5, 53.8, 54.1, 54.4), nod = pulse(t, 51.9, 52.1, 52.3, 52.6);
  let hn = mixP(SREST[1], SOPEN, open); hn = mixP(hn, SCHEST, chest);
  a.pose = K.sitPose({ lean: 0.05 + 0.04 * look + 0.04 * nod, hands: [SREST[0], hn], headTilt: 0.06 - 0.04 * look + 0.08 * nod + breathe(t, 2) });
  return a;
}
function mealItems(cam, t, L) {
  const its = [sitter(t, 'G', PASS[2], { ph: 0.4, per: 3.9 }), N6(t), sitter(t, 'B', LK.B, { ph: 1.9, per: 3.6, noEat: t > EAT_OFF[0] && t < EAT_OFF[1] }), A6(t),
    sitter(t, 'H', LK.H, { ph: 2.9, per: 4.2, noEat: t > EAT_OFF[0] && t < EAT_OFF[1] })];
  const out = its.map((a) => ({ Y: a.Y, f: () => man(cam.ctx, cam, a, L, null) }));
  out.push({ Y: TRAY.Y, f: () => tray(cam.ctx, cam, t) });
  return out;
}
function tray(ctx, cam, t) {
  const z = cam.z, [cx, cy] = K.proj(cam, TRAY.X, TRAY.Y, 1);
  ctx.fillStyle = '#e8dcc0'; ctx.beginPath(); ctx.ellipse(cx, cy + 6 * z, 330 * z, 50 * z, 0, 0, K.TAU); ctx.fill();          // the cloth
  ctx.strokeStyle = K.rgba('#b8964c', 0.7); ctx.lineWidth = 3 * z; ctx.beginPath(); ctx.ellipse(cx, cy + 6 * z, 316 * z, 44 * z, 0, 0, K.TAU); ctx.stroke();
  ctx.fillStyle = '#b88a3c'; ctx.beginPath(); ctx.ellipse(cx, cy - 4 * z, 158 * z, 30 * z, 0, 0, K.TAU); ctx.fill();          // the tray
  ctx.fillStyle = '#d8aa54'; ctx.beginPath(); ctx.ellipse(cx, cy - 8 * z, 146 * z, 24 * z, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#f0e0b8'; ctx.beginPath(); ctx.moveTo(cx - 120 * z, cy - 8 * z); ctx.quadraticCurveTo(cx - 60 * z, cy - 74 * z, cx, cy - 76 * z); ctx.quadraticCurveTo(cx + 60 * z, cy - 74 * z, cx + 120 * z, cy - 8 * z); ctx.closePath(); ctx.fill();   // the rice
  ctx.fillStyle = '#e4cc98'; for (let i = 0; i < 26; i++) { const u = K.rnd(i, 3) * 2 - 1, v = K.rnd(i, 4); ctx.beginPath(); ctx.arc(cx + u * 100 * z, cy - 14 * z - v * 46 * z * (1 - Math.abs(u) * 0.6), 4 * z, 0, K.TAU); ctx.fill(); }
  ctx.fillStyle = '#8a4a2a'; for (const [u, v, r] of [[-30, -60, 18], [24, -58, 16], [-62, -34, 15], [60, -32, 17], [0, -40, 15]]) { ctx.beginPath(); ctx.ellipse(cx + u * z, cy + v * z, r * z, r * 0.7 * z, 0.3, 0, K.TAU); ctx.fill(); }
  for (const [u, v] of [[-240, 8], [250, 10], [-180, 26], [190, 26]]) { ctx.fillStyle = '#d8a860'; ctx.beginPath(); ctx.ellipse(cx + u * z, cy + v * z, 34 * z, 11 * z, 0, 0, K.TAU); ctx.fill(); ctx.fillStyle = K.rgba('#8a5a2a', 0.4); ctx.beginPath(); ctx.ellipse(cx + u * z, cy + (v - 2) * z, 22 * z, 6 * z, 0, 0, K.TAU); ctx.fill(); }
  // steam
  for (let i = 0; i < 4; i++) { const ph = ((t * 0.35 + i * 0.25) % 1); K.glow(ctx, cx + (i - 1.5) * 40 * z + Math.sin(t + i) * 10 * z, cy - 90 * z - ph * 140 * z, 30 * z, '#ffffff', 0.12 * Math.sin(Math.PI * ph)); }
}
function courtSet(ctx, cam, t, items) {
  const z = cam.z, top = cam.hy + (FB - 560) * z;
  const g = ctx.createLinearGradient(0, top - 900, 0, top + 40); g.addColorStop(0, '#1e2654'); g.addColorStop(0.6, '#5a4c7e'); g.addColorStop(1, '#c4808a');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  K.stars(ctx, t, { n: 120, y0: 0, y1: Math.max(200, top - 100), a: 0.6, seed: 23 });
  spriteAt(ctx, cam, A.court);
  const [, fy] = K.proj(cam, 0, FB, 1);
  ctx.fillStyle = '#b09070'; ctx.fillRect(0, fy, W, H - fy);
  K.drawLayer(ctx, cam, { variants: [A.cfloor], p: 1, x0: -1200, y0: FB, tile: true }, 0);
  // the rug under the meal
  const q = [K.proj(cam, -620, GY - 120, 1), K.proj(cam, 620, GY - 120, 1), K.proj(cam, 660, GY + 70, 1), K.proj(cam, -660, GY + 70, 1)];
  ctx.fillStyle = '#7a2a28'; ctx.beginPath(); ctx.moveTo(...q[0]); for (const p of q.slice(1)) ctx.lineTo(...p); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.clip(); ctx.strokeStyle = '#d8b46a'; ctx.lineWidth = 4 * z; ctx.beginPath(); const inset = (p, c, k) => [K.lerp(p[0], c[0], k), K.lerp(p[1], c[1], k)], C = K.proj(cam, 0, GY - 25, 1);
  const qi = q.map((p) => inset(p, C, 0.07)); ctx.moveTo(...qi[0]); for (const p of qi.slice(1)) ctx.lineTo(...p); ctx.closePath(); ctx.stroke();
  ctx.fillStyle = '#2f4f6a'; const qj = q.map((p) => inset(p, C, 0.14)); ctx.beginPath(); ctx.moveTo(...qj[0]); for (const p of qj.slice(1)) ctx.lineTo(...p); ctx.closePath(); ctx.fill(); ctx.restore();
  palm(ctx, cam, t, 1050, FB - 4, 700, 0.8, { night: 0.5 });
  const L = { dir: -1, rim: '#ffc070', rimA: 0.7, key: '#ffd8a0', keyA: 0.16, amb: '#2a2040', ambA: 0.12, shadow: '#24182a', tex: 0.12 };
  const list = items(cam, t, L);
  list.sort((p, q2) => p.Y - q2.Y);
  for (const it of list) it.f();
  // the string of lanterns across the courtyard
  const [ax, ay] = K.proj(cam, -1250, FB - 600, 1), [bx, by] = K.proj(cam, 1250, FB - 600, 1);
  ctx.strokeStyle = '#3a2618'; ctx.lineWidth = 2.5 * z; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo((ax + bx) / 2, ay + 200 * z, bx, by); ctx.stroke();
  for (let k = 1; k < 8; k++) {
    const u = k / 8, px = K.lerp(ax, bx, u), py = (1 - u) * (1 - u) * ay + 2 * u * (1 - u) * (ay + 200 * z) + u * u * by, sw = 0.08 * Math.sin(t * 1.2 + k);
    const lx = px + Math.sin(sw) * 30 * z, ly = py + 30 * z, fl = 0.9 + 0.1 * Math.sin(t * 8 + k * 2);
    ctx.strokeStyle = '#3a2618'; ctx.lineWidth = 1.5 * z; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(lx, ly); ctx.stroke();
    ctx.fillStyle = ['#ffd890', '#ffc070', '#ffe0a0'][k % 3]; ctx.beginPath(); ctx.roundRect(lx - 11 * z, ly, 22 * z, 30 * z, 7 * z); ctx.fill();
    ctx.fillStyle = '#6a4a2a'; ctx.fillRect(lx - 13 * z, ly - 3 * z, 26 * z, 5 * z); ctx.fillRect(lx - 13 * z, ly + 28 * z, 26 * z, 5 * z);
    K.glow(ctx, lx, ly + 15 * z, 130 * z, '#ffb460', 0.4 * fl); K.glow(ctx, lx, ly + 15 * z, 36 * z, '#fff0c0', 0.7 * fl);
  }
  grade(ctx, '#e8b890', 0.16);
  const [dx, dy] = K.proj(cam, CD.X, FB - 80, 1); K.glow(ctx, dx, dy, 300 * z, '#ffa850', 0.25);
  K.glow(ctx, K.proj(cam, 0, 0, 1)[0], K.proj(cam, 0, GY - 60, 1)[1], 700 * z, '#ffb060', 0.12, 'lighter', 0.45);
  K.motes(ctx, t, { n: 22, y0: 400, y1: 1700, col: '#ffd8a0', a: 0.22, r: [1, 2.6], rise: 6, seed: 41 });
}
// the room, per frame
function roomSet(ctx, cam, t) {
  ctx.fillStyle = '#1e140e'; ctx.fillRect(0, 0, W, H);
  spriteAt(ctx, cam, A.room);
  const z = cam.z, [, fy] = K.proj(cam, 0, FB, 1);
  ctx.fillStyle = '#7e5e42'; ctx.fillRect(0, fy, W, H - fy);
  K.drawLayer(ctx, cam, { variants: [A.floor], p: 1, x0: -1200, y0: FB, tile: true }, 0);
  // the door opens on the bright lane
  const u = io(t, 20.1, 20.6);
  if (u > 0.01) {
    const [x0, y0] = K.proj(cam, RD.X - RD.w / 2, FB - RD.h, 1), [x1, y1] = K.proj(cam, RD.X + RD.w / 2, FB, 1);
    const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#fbe8c4'); g.addColorStop(0.7, '#f0d2a0'); g.addColorStop(1, '#e2c08c');
    ctx.fillStyle = g; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
    ctx.fillStyle = K.rgba('#c8a070', 0.5); for (let k = 0; k < 3; k++) ctx.fillRect(x0 + (x1 - x0) * (0.1 + k * 0.3), y0 + (y1 - y0) * 0.3, (x1 - x0) * 0.2, (y1 - y0) * 0.1);
    const lw = (x1 - x0) * (1 - 0.8 * u);
    ctx.fillStyle = '#5a3a22'; ctx.beginPath(); ctx.moveTo(x1, y0); ctx.lineTo(x1 + (x1 - x0) * 0.55 * u, y0 + 26 * z); ctx.lineTo(x1 + (x1 - x0) * 0.55 * u, y1 + 20 * z); ctx.lineTo(x1, y1); ctx.closePath(); ctx.fill();
    if (u < 1) { ctx.fillStyle = '#6a4428'; ctx.fillRect(x0, y0, lw * (1 - u), y1 - y0); }
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.18 * u;
    const lg = ctx.createLinearGradient(0, y1, 0, y1 + 260 * z); lg.addColorStop(0, '#ffe8c0'); lg.addColorStop(1, 'rgba(255,232,192,0)');
    ctx.fillStyle = lg; ctx.beginPath(); ctx.moveTo(x0, y1); ctx.lineTo(x1, y1); ctx.lineTo(x1 + 160 * z, y1 + 260 * z); ctx.lineTo(x0 + 40 * z, y1 + 260 * z); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  const L = { dir: 1, rim: '#ffe0b0', rimA: 0.55, key: '#fff0d8', keyA: 0.14, amb: '#3a2616', ambA: 0.1, shadow: '#24182a', tex: 0.12 };
  const a = A3(t);
  const list = [{ Y: BED.Y, f: () => { bed(ctx, cam); sleeper(ctx, cam, t); } }, { Y: a.Y, f: () => man(ctx, cam, a, L, null) },
    { Y: GY + 14, f: () => { const [jx, jy] = K.proj(cam, 260, GY + 14, 1); ctx.fillStyle = '#9a5634'; ctx.beginPath(); ctx.ellipse(jx, jy - 36 * z, 26 * z, 34 * z, 0, 0, K.TAU); ctx.fill(); ctx.fillRect(jx - 10 * z, jy - 84 * z, 20 * z, 16 * z); ctx.fillStyle = '#d8c8a8'; ctx.fillRect(jx + 40 * z, jy - 30 * z, 26 * z, 30 * z); } }];
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  // the window's light over the bed
  const [wx, wy] = K.proj(cam, RWN.X, FB + RWN.sill, 1), [fx, fy2] = K.proj(cam, RWN.X - 300, GY + 40, 1);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const sg = ctx.createLinearGradient(wx, wy, fx, fy2); sg.addColorStop(0, 'rgba(255,232,180,0.14)'); sg.addColorStop(1, 'rgba(255,220,160,0.03)');
  ctx.fillStyle = sg; ctx.beginPath(); ctx.moveTo(wx - 80 * z, wy - 180 * z); ctx.lineTo(wx + 80 * z, wy - 100 * z); ctx.lineTo(fx + 150 * z, fy2); ctx.lineTo(fx - 160 * z, fy2); ctx.closePath(); ctx.fill(); ctx.restore();
  K.motes(ctx, t, { n: 30, y0: 300, y1: 1700, col: '#fff0c8', a: 0.26, r: [1.1, 2.6], rise: 4, seed: 33 });
  grade(ctx, '#ffe6c8', 0.12);
}

// ------------------------------------------------------------------ the shots
const TOD_AT = (t) => K.palAt(t, [[0, TOD.morn], [19.2, TOD.morn], [28.0, TOD.noon], [36.8, TOD.noon], [37.2, TOD.aft], [43.9, TOD.aft], [44.0, TOD.dusk], [57.8, TOD.dusk], [58.4, TOD.night], [70, TOD.night]]);
function S0(ctx, t) {      // cover: the greeting in the morning lane (a slowed moment)
  const ts = 16.55 + 0.05 * t, cam = camA(ctx, -276 + 3 * t, 1.78 + 0.012 * t, 1820), P = TOD.morn;
  laneSet(ctx, cam, ts, P, [A2(ts), B2(ts)], { dA: 1 });
}
function S1(ctx, t) {      // the town in the morning
  const u = io(t, 4.6, 10.8), cam = camA(ctx, K.lerp(-1200, -840, u), K.lerp(0.74, 0.98, u), K.lerp(1620, 1720, u)), P = TOD.morn;
  laneSet(ctx, cam, t, P, passers2(t));
  doves(ctx, t, 6.2);
}
function S2(ctx, t) {      // A comes out; the greeting and its answer
  const cam = camA(ctx, kf(t, [[10.4, -640], [11.8, -600], [14.6, -320], [17.8, -290], [19.4, -230]]), kf(t, [[10.4, 1.25], [14.6, 1.38], [17.4, 1.5], [19.4, 1.44]]), 1760), P = TOD.morn;
  laneSet(ctx, cam, t, P, [A2(t), B2(t), ...passers2(t)], { dA: io(t, 10.55, 10.95) });
}
function S3a(ctx, t) {     // the room: a knock; A comes in, greets, sits by the sick man's head
  roomSet(ctx, camA(ctx, kf(t, [[19.2, -290], [23.0, -320]]), kf(t, [[19.2, 1.42], [23.0, 1.5]]), 1640), t);
}
function S3b(ctx, t) {     // closer: his hand on the sick man's forehead; the sick man's hand on his
  roomSet(ctx, camA(ctx, kf(t, [[23.0, -335], [28.4, -310]]), kf(t, [[23.0, 1.9], [28.4, 2.05]]), 1640), t);
}
function S4a(ctx, t) {     // noon: A comes out; the funeral passes; he walks behind it
  const P = TOD_AT(t), cam = camA(ctx, kf(t, [[28.4, 470], [30.6, 440], [33.0, XF(33.0) + 440]]), kf(t, [[28.4, 0.95], [33.0, 1.02]]), 1700);
  laneSet(ctx, cam, t, P, funeralItems(cam, t, P, true), { dS: io(t, 28.4, 28.7) * (1 - io(t, 30.0, 30.6)) });
}
function S4b(ctx, t) {     // tracking the men who walk behind the bier
  const P = TOD_AT(t), cam = camA(ctx, kf(t, [[33.0, XF(33.0) + 330], [35.4, XF(35.4) + 330], [37.0, XF(35.4) + 300]]), kf(t, [[33.0, 1.18], [37.0, 1.26]]), 1730);
  laneSet(ctx, cam, t, P, funeralItems(cam, t, P, true));
}
function S5a(ctx, t) {     // afternoon: the invitation and its acceptance
  const P = TOD_AT(t), cam = camA(ctx, kf(t, [[37.0, 1500], [39.3, 1700], [43.8, 1730]]), kf(t, [[37.0, 1.2], [40.0, 1.42], [43.8, 1.48]]), 1770);
  laneSet(ctx, cam, t, P, [A5(t), H5(t)], { dH: io(t, 37.6, 38.0) * (1 - io(t, 43.9, 44.3)) });
}
function S5b(ctx, t) {     // dusk: the host welcomes them in
  const P = TOD.dusk, cam = camA(ctx, kf(t, [[44.0, 1700], [46.4, 1780]]), kf(t, [[44.0, 1.05], [46.4, 1.14]]), 1720);
  laneSet(ctx, cam, t, P, [H5b(t), A5b(t), B5b(t)], { dH: 1 });
}
function S6a(ctx, t) { courtSet(ctx, camA(ctx, kf(t, [[46.4, 40], [49.8, 10]]), kf(t, [[46.4, 1.22], [49.8, 1.3]]), 1690), t, mealItems); }
function S6b(ctx, t) { courtSet(ctx, camA(ctx, kf(t, [[49.8, -10], [54.6, 10]]), kf(t, [[49.8, 1.55], [54.6, 1.64]]), 1650), t, mealItems); }
function S6c(ctx, t) { courtSet(ctx, camA(ctx, kf(t, [[54.6, 20], [57.8, 0]]), kf(t, [[54.6, 1.3], [57.8, 1.0]]), kf(t, [[54.6, 1690], [57.8, 1620]])), t, mealItems); }
function A7(t, dx, look, Y, ph) {
  const t0 = 58.4 + ph, a = { X: DH.X + dx, Y, facing: -1, look, sc: 1 };
  if (t < t0) { a.alpha = 0; a.pose = K.standPose({}); return a; }
  const u = io(t, t0, t0 + 0.7); a.alpha = K.clamp((t - t0) / 0.3); a.Y = K.lerp(FB + 8, Y, u); a.sc = K.lerp(0.93, 1, u);
  a.X = DH.X + dx - 95 * Math.max(0, t - t0 - 0.5);
  return walk(a, (t - t0) * 95, 0.05);
}
function H7(t) {
  const a = { X: DH.X + 110, Y: GY - 24, facing: -1, look: LK.H, sc: 1 }, raise = pulse(t, 60.4, 60.8, 61.6, 62.0);
  a.alpha = K.clamp((t - 59.4) / 0.4);
  a.pose = K.standPose({ hands: [REST[0], mixP(REST[1], RAISE, raise)], headTilt: 0.04 + breathe(t, 4) });
  return a;
}
function S7(ctx, t) {      // night: they walk home; the camera draws back
  const u = io(t, 57.8, 69.6), cam = camA(ctx, K.lerp(1780, 1420, u), K.lerp(1.15, 0.62, u), K.lerp(1720, 1580, u)), P = TOD.night;
  laneSet(ctx, cam, t, P, [H7(t), A7(t, 0, LK.A, GY, 0), A7(t, 0, LK.B, GY - 16, 0.5)], { dH: 1 });
}
function doves(ctx, t, t0, n = 7, y0 = 560) {
  if (t < t0 || t > t0 + 9) return;
  for (let i = 0; i < n; i++) {
    const u = (t - t0 - i * 0.12) / 9; if (u < 0) continue;
    const x = K.lerp(-160, W + 140, u) + i * 36, y = y0 - 260 * u - 50 * Math.sin(u * 5 + i) + (i % 3) * 34;
    const f = Math.sin(t * 9 + i * 1.7), w = 15 + (i % 2) * 4;
    ctx.save(); ctx.strokeStyle = 'rgba(70,62,72,0.75)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - w, y - f * 8); ctx.quadraticCurveTo(x - w * 0.4, y - 4 - f * 4, x, y); ctx.quadraticCurveTo(x + w * 0.4, y - 4 - f * 4, x + w, y - f * 8); ctx.stroke(); ctx.restore();
  }
}
const SHOTS = [[0, S0, 0], [5.0, S1, 0.9], [10.4, S2, 0.8], [19.2, S3a, 0.7], [23.0, S3b, 0.4], [28.4, S4a, 0.8], [33.0, S4b, 0.5], [37.0, S5a, 0.8],
  [44.0, S5b, 0.6], [46.4, S6a, 0.8], [49.8, S6b, 0.5], [54.6, S6c, 0.5], [57.8, S7, 1.0]];
function draw(ctx, t) {
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][0]) i--;
  const nb = SHOTS[i + 1], pb = SHOTS[i];
  if (nb && nb[2] > 0 && t > nb[0] - nb[2] / 2) return dissolve(ctx, t, pb[1], nb[1], K.prog(t, nb[0] - nb[2] / 2, nb[0] + nb[2] / 2));
  if (i > 0 && pb[2] > 0 && t < pb[0] + pb[2] / 2) return dissolve(ctx, t, SHOTS[i - 1][1], pb[1], K.prog(t, pb[0] - pb[2] / 2, pb[0] + pb[2] / 2));
  pb[1](ctx, t);
}
function dissolve(ctx, t, Af, Bf, u) {
  Af(ctx, t);
  BUFX.setTransform(1, 0, 0, 1, 0, 0); BUFX.globalAlpha = 1; BUFX.globalCompositeOperation = 'source-over';
  BUFX.clearRect(0, 0, W, H);
  Bf(BUFX, t);
  ctx.save(); ctx.globalAlpha = K.ease.inOutSine(u); ctx.drawImage(BUF, 0, 0); ctx.restore();
}
// captions: the hadith's words, read by the narrator, at a fixed place near the top (never as anyone's speech)
const TOPC = [W / 2, 430];
function labelAt() { return TOPC; }

export default {
  style: 'story_rights', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 240, bottom: 880 }, hookBias: 0.08,
  endRegion: { top: 230, bottom: 1120 }, endBias: 0.2,
  scrim: 0.42, vignette: 0.45, grain: 0.045,
};
