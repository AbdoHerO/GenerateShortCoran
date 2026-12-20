// h5514 «مَنْ رَدَّ عَنْ عِرْضِ أَخِيهِ رَدَّ اللهُ عَنْ وَجْهِهِ النَّارَ يَوْمَ الْقِيَامَةِ» (Abu ad-Darda'; at-Tirmidhi 1931, Ahmad 27543) :
// STORY EPISODE for a SAYING (everyday situations, no named people, no claimed historical event). Built only from the hadith
// and its HadeethEnc explanation: «مَن دافَعَ عن عِرْضِ أخيه المسلم في غَيْبته بمنع ذَمِّهِ أو الإساءة إليه» · benefits «النهي عن
// الكلام في أعراض المسلمين» · «الإسلام دين التآخي والتناصُر بين أهله». One afternoon at the edge of a small town:
//   0  cover: under a palm-frond shade four men sit on a mat; the man in white (green cloak) raises his palm, calm and firm;
//      the man in maroon stops, his hand in the air (the title over it)
//   1  hook: the camera comes down on a carpenter's workshop: the carpenter (ochre robe, leather apron) saws a plank
//   2  narrator line: the camera travels up the lane to the shade by the garden wall, where four men sit with water and dates;
//      the man in maroon jerks his thumb back towards the workshop, a dismissive flick; one leans in, one laughs: they speak
//      ill of their absent brother (gestures only: no words are invented, nothing is mimicked)
//   3  close: the man in white raises his palm, firm and calm; the maroon hand freezes and comes down, the head goes down
//   4  he speaks for his brother: a hand on his chest, an open hand towards the workshop, a slow nod; the talk stops
//   5  «من رد عن عرض أخيه»  wide, eye level: the men sit quietly; he pours water for the man in maroon (no light effect)
//   6  «رد الله عن وجهه النار يوم القيامة»  NEUTRAL: the quiet lane at eye level, doves; cool blue afternoon light. «النار» and
//      «يوم القيامة» are TEXT ONLY: no fire, no flame, no glow, no warm sky, no Judgement imagery anywhere in this film
//   7  the carpenter at his work, unaware: he planes the plank (close on the plane and the shavings), runs his palm along it,
//      brushes the shavings off and straightens
//   8  evening (blue, no lamp, no flame): the camera pulls back over the lane; the hadith page, the source, the brand.
// The Prophet ﷺ is NEVER shown or implied (no figure, hand, seat, empty place, nobody facing an off-screen addressee); his
// words are captions at the top attached to no one; no sun disc, no rays, no light from the sky. Nothing for Allah. Nothing
// of the unseen. No violence. Faceless adult men only (no women, no children). No text here: every string comes from
// render_data.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX, CUR_T = 0;
const A = {}, ANCH = {};

// ------------------------------------------------------------------ characters (distinct, consistent looks)
const LK = {
  // the carpenter (the absent brother): ochre robe, leather apron, cream cap, black beard, sleeves rolled up
  A: { skin: '#b4865f', beard: '#1c1410', robe: '#c08a3a', wrap: '#f2ead8', wrapStyle: 'cap', trousers: '#5a4428', rolled: true, apron: '#6a4a2e' },
  // the man who defends him: white robe, dark green cloak, white turban, grey beard
  D: { skin: '#c09272', beard: '#8a8378', robe: '#efe9dc', robe2: '#2f5a44', cloak: true, wrap: '#ffffff', wrapStyle: 'turban', trousers: '#4a4a40' },
  // the man who speaks ill: maroon robe, cream head-cloth, black beard
  G1: { skin: '#a87a58', beard: '#1c1410', robe: '#7a2e2e', wrap: '#efe6d2', wrapStyle: 'ghutra', trousers: '#4a2420' },
  // the man who leans in: slate-blue robe, cap, brown beard
  G2: { skin: '#b88a66', beard: '#4a3426', robe: '#4e5e7a', wrap: '#ddd6c6', wrapStyle: 'cap', trousers: '#343c4c' },
  // the man who laughs: sand robe, turban, dark beard
  G3: { skin: '#bf9070', beard: '#3a2c20', robe: '#b8a07a', wrap: '#e9e2d2', wrapStyle: 'turban', trousers: '#5a4a38' },
};
const PASS = [
  { skin: '#b88a66', beard: '#3a2c22', robe: '#9c8a70', wrap: '#e8e0d0', wrapStyle: 'turban', trousers: '#5a4a3c', bundle: '#6e5a44' },
  { skin: '#b4865f', beard: '#2c241e', robe: '#8a9a6a', wrap: '#ddd6c6', wrapStyle: 'cap', trousers: '#4a5040' },
];

// ------------------------------------------------------------------ time of day (cool light only: no orange or red sky)
const BASEP = { top: '#3f72b6', mid: '#8fb4da', low: '#e6dcc8', hor: '#eee0c2', sunA: 0, sunX: 0.8, sunH: 560, cloudA: 0.72, cw: 0,
  grade: '#fff0dc', gradeA: 0.1, rim: '#ffe6c0', rimA: 0.6, key: '#fff2d8', keyA: 0.18, dir: 1, hazeC: '#e4dccc', hazeA: 0.3, dust: 0.12,
  shadowA: 0.42, glowC: '#ffe0a8', glowA: 0, shadowL: 1.0, star: 0, night: 0 };
const T_ = (o) => ({ ...BASEP, ...o });
const TOD = {
  aft: T_({}),
  late: T_({ top: '#46689f', mid: '#97a9c8', low: '#d8d2cc', hor: '#e2d8c8', grade: '#f2ead8', gradeA: 0.14, rim: '#f4dcc0', rimA: 0.55, keyA: 0.14,
    hazeC: '#d0ccc8', hazeA: 0.34, dust: 0.06, shadowL: 1.3 }),
  eve: T_({ top: '#2c3a6a', mid: '#5e6c98', low: '#a4a2bc', hor: '#bcb6c4', grade: '#b4b8d0', gradeA: 0.32, rim: '#d8d0e8', rimA: 0.4, key: '#e8e0f0', keyA: 0.08,
    hazeC: '#8c8ca8', hazeA: 0.34, dust: 0, shadowA: 0.3, shadowL: 0.4, star: 0.2, night: 0.5 }),
  dusk: T_({ top: '#141c3c', mid: '#34406c', low: '#6a6c90', hor: '#86849e', grade: '#8a94c4', gradeA: 0.42, rim: '#b8c0ff', rimA: 0.32, key: '#d0d4f0', keyA: 0.06,
    hazeC: '#5c6086', hazeA: 0.35, dust: 0, shadowA: 0.24, shadowL: 0.1, star: 0.8, night: 1 }),
};
function todAt(t) {
  return K.palAt(t, [[0, TOD.aft], [29.8, TOD.aft], [35.4, TOD.late], [42, TOD.late], [47, TOD.eve], [53, TOD.dusk]]);
}

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const REST = [[-0.02, -0.5], [0.02, -0.49]], CHEST = [0.065, -0.66];
const MOUTH = [0.075, -0.855], PALM = [0.175, -0.87], POINT = [0.31, -0.75], WAVE = [0.12, -0.96];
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
function man(ctx, cam, a, P) {
  const [x, y, z] = K.proj(cam, a.X, a.Y, 1), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  a.sx = x; a.sy = y; a.s = s;
  if (x < -s || x > W + s || al <= 0.01) return a;
  if (a.pre) a.pre(ctx, a);
  if (a.pose.mode === 'stand') castShadow(ctx, x, y, s, P, al);
  K.figure(ctx, x, y, s, a.facing, a.pose, a.look, light(P), { shadowA: P.shadowA * al, alpha: al });
  if (a.post) a.post(ctx, a);
  return a;
}
// screen point of a local rig point of a drawn actor
const scr = (a, p) => [a.sx + (Math.sign(a.facing) || 1) * p[0] * a.s, a.sy + p[1] * a.s];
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
  const r1 = K.paintRidge({ w: 2600, h: 640, seed: 47, top: 270, amp: 150, cells: 3, oct: 5, stops: [[0, '#b4907e'], [0.5, '#9e786a'], [1, '#8a665a']], paint: 0.7, rim: { col: '#ffe8d0', a: 0.35, w: 2 },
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
// the lane (world X -2400 .. 3000): houses, the carpenter's workshop, the low garden wall with the shade before it, a shop
const RW = { X0: -2400, X1: 3000, top: 760 };
const HOUSES = [
  [-2400, 300, 262, 'house'], [-2100, 340, 300, 'house'], [-1760, 440, 300, 'workshop'], [-1320, 280, 322, 'house'],
  [-1040, 300, 272, 'house'], [-740, 640, 250, 'garden'], [-100, 280, 300, 'house'], [180, 340, 282, 'shop'],
  [520, 300, 320, 'house'], [820, 262, 290, 'house'], [1082, 1918, 150, 'garden'],
];
const SHOPS = [];
const WS = {};          // the workshop opening (world)
function tool(x, kind, px, py, s) {
  // tools hanging on the back wall of the workshop (silhouettes: a saw, a square, a mallet, a coil of rope)
  x.fillStyle = '#1a120a';
  if (kind === 'saw') { x.beginPath(); x.moveTo(px - 6 * s, py); x.lineTo(px + 6 * s, py); x.lineTo(px + 3 * s, py + 60 * s); x.lineTo(px - 3 * s, py + 60 * s); x.closePath(); x.fill(); x.fillRect(px - 8 * s, py - 14 * s, 16 * s, 16 * s); }
  if (kind === 'square') { x.fillRect(px, py, 5 * s, 46 * s); x.fillRect(px, py + 41 * s, 30 * s, 5 * s); }
  if (kind === 'mallet') { x.fillRect(px - 2 * s, py, 4 * s, 40 * s); x.fillRect(px - 10 * s, py - 6 * s, 20 * s, 12 * s); }
  if (kind === 'rope') { x.strokeStyle = '#1a120a'; x.lineWidth = 3 * s; for (let r = 0; r < 3; r++) { x.beginPath(); x.ellipse(px, py + 18 * s, (12 - r * 2) * s, (18 - r * 3) * s, 0, 0, K.TAU); x.stroke(); } }
}
function paintRow() {
  const pad = 20, w = RW.X1 - RW.X0, top = RW.top;
  const [c, x] = K.mk((w + 2 * pad) * PS, (top + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, top * PS);
  const L = (X) => X - RW.X0;
  for (let i = 0; i < 22; i++) palmShape(x, 60 + i * 250 + K.rnd(i, 71) * 90, -150, 380 + K.rnd(i, 72) * 140, (K.rnd(i, 73) - 0.5) * 70, K.shade('#55783c', (K.rnd(i, 74) - 0.5) * 0.2), '#7a6448');
  // palm groves behind the two garden walls
  for (let i = 0; i < 7; i++) palmShape(x, L(-720) + i * 95 + K.rnd(i, 79) * 40, -120, 300 + K.rnd(i, 80) * 150, (K.rnd(i, 81) - 0.5) * 80, K.shade('#4f7238', (K.rnd(i, 82) - 0.5) * 0.25), '#76604a');
  for (let i = 0; i < 16; i++) palmShape(x, L(1110) + i * 118 + K.rnd(i, 75) * 60, -40, 360 + K.rnd(i, 76) * 160, (K.rnd(i, 77) - 0.5) * 80, K.shade('#4f7238', (K.rnd(i, 78) - 0.5) * 0.25), '#76604a');
  HOUSES.forEach(([X, bw, bh, kind], i) => {
    const col = kind === 'garden' ? '#cdab82' : kind === 'workshop' ? '#d2b088' : ['#d8b88c', '#cba47c', '#e0c49c', '#c49c72'][i % 4], x0 = L(X);
    x.fillStyle = col; x.fillRect(x0, -bh, bw, bh);
    for (let k = 0; k < (bw * bh) / 220; k++) K.dab(x, x0 + K.rnd(k + i * 991, 83) * bw, -K.rnd(k + i * 991, 84) * bh, 16 + K.rnd(k, 85) * 50, 3 + K.rnd(k, 86) * 6, (K.rnd(k, 87) - 0.5) * 0.3, K.shade(col, (K.rnd(k + i, 88) - 0.5) * 0.16), 0.3, k + i * 3000, 3);
    for (let p = 0; p < (kind === 'garden' ? Math.round(bw / 220) : 2); p++) {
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
      SHOPS.push({ X0: X + bw * 0.12, X1: X + bw * 0.88, i, kind });
      x.fillStyle = '#2e1e12'; x.fillRect(o0, -150, o1 - o0, 150);
      const ig = x.createLinearGradient(0, -150, 0, 0); ig.addColorStop(0, 'rgba(90,60,36,0.0)'); ig.addColorStop(1, 'rgba(90,60,36,0.5)'); x.fillStyle = ig; x.fillRect(o0, -150, o1 - o0, 150);
      x.fillStyle = '#6a4a2e'; for (const yy of [-112, -70]) x.fillRect(o0 + 6, yy, o1 - o0 - 12, 6);
      for (let k = 0; k < 9; k++) { const px = o0 + 16 + k * ((o1 - o0 - 32) / 8), yy = k % 2 ? -112 : -70; x.fillStyle = ['#a0603a', '#8a5a3a', '#b07a4a'][k % 3]; x.beginPath(); x.ellipse(px, yy - 12, 9, 13, 0, 0, K.TAU); x.fill(); x.fillRect(px - 4, yy - 30, 8, 8); }
      x.fillStyle = '#5a3a22'; x.fillRect(o0 - 10, -162, o1 - o0 + 20, 14);
    } else if (kind === 'workshop') {
      // a wide open front: dark interior, planks leaning inside, tools on the back wall, a heavy lintel
      const o0 = x0 + bw * 0.1, o1 = x0 + bw * 0.9;
      Object.assign(WS, { o0: X + bw * 0.1, o1: X + bw * 0.9 });
      const ig = x.createLinearGradient(0, -200, 0, 0); ig.addColorStop(0, '#24160c'); ig.addColorStop(1, '#4a3220');
      x.fillStyle = ig; x.fillRect(o0, -200, o1 - o0, 200);
      for (let k = 0; k < 6; k++) { const px = o0 + 14 + k * 16; x.save(); x.translate(px, 0); x.rotate(-0.12 - k * 0.015); x.fillStyle = ['#a8804e', '#b88e58', '#9a7244'][k % 3]; x.fillRect(0, -184 + k * 4, 13, 184 - k * 4); x.fillStyle = 'rgba(0,0,0,0.25)'; x.fillRect(10, -184 + k * 4, 3, 184 - k * 4); x.restore(); }
      tool(x, 'saw', o0 + 150, -170, 1); tool(x, 'square', o0 + 190, -172, 1); tool(x, 'mallet', o0 + 246, -166, 1); tool(x, 'rope', o0 + 290, -176, 1);
      x.fillStyle = '#5a3e26'; x.fillRect(o0 + 130, -100, 200, 7);
      for (let k = 0; k < 5; k++) { x.fillStyle = ['#8a5a34', '#a06a3c', '#7a4a2a'][k % 3]; x.beginPath(); x.ellipse(o0 + 150 + k * 38, -108, 13, 8, 0, Math.PI, 0); x.fill(); }
      x.fillStyle = '#5a3a22'; x.fillRect(o0 - 14, -214, o1 - o0 + 28, 18);
      x.fillStyle = 'rgba(255,236,200,0.18)'; x.fillRect(o0 - 14, -214, o1 - o0 + 28, 4);
      x.fillStyle = 'rgba(20,12,6,0.4)'; x.fillRect(o0, -196, o1 - o0, 8);
    }
    if (kind === 'garden' && X === -740) {
      // behind the shade: a small arched niche with a jar, a peg with a coil of rope, a woven mat rolled on the wall top
      const nx = L(-520); x.fillStyle = K.shade(col, -0.32); x.beginPath(); x.moveTo(nx - 20, -120); x.lineTo(nx - 20, -152); x.arc(nx, -152, 20, Math.PI, 0); x.lineTo(nx + 20, -120); x.closePath(); x.fill();
      x.fillStyle = '#9a5a34'; x.beginPath(); x.ellipse(nx, -133, 12, 13, 0, 0, K.TAU); x.fill(); x.fillRect(nx - 5, -152, 10, 7);
      const px = L(-330); x.fillStyle = '#5a3a22'; x.fillRect(px - 4, -186, 20, 7);
      x.strokeStyle = '#a8865a'; x.lineWidth = 3; for (let r = 0; r < 4; r++) { x.beginPath(); x.ellipse(px + 4, -160 + r * 2, 13 - r, 20 - r * 2, 0, 0, K.TAU); x.stroke(); }
      x.fillStyle = '#b8955a'; x.beginPath(); x.roundRect(L(-690), -bh - 26, 140, 22, 11); x.fill();
      x.strokeStyle = 'rgba(90,60,30,0.4)'; x.lineWidth = 1.5; for (let k = 1; k < 6; k++) { x.beginPath(); x.moveTo(L(-690) + k * 23, -bh - 26); x.lineTo(L(-690) + k * 23, -bh - 4); x.stroke(); }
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
function sky(ctx, cam, t, P) {
  const hz = cam.hy - 40 * cam.z, g = ctx.createLinearGradient(0, hz - 1500, 0, hz + 30);
  g.addColorStop(0, P.top); g.addColorStop(0.45, P.mid); g.addColorStop(0.82, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  if (P.star > 0.02) K.stars(ctx, t, { n: 160, y0: 0, y1: Math.max(10, hz - 500), a: P.star, seed: 29 });
  // no sun disc and no rays in this film (several shots carry the Prophet's words)
  const y = hz - 1550, drift = -(t * 9 + cam.x * 0.03);
  for (const [i, a] of [[0, 1 - P.cw], [1, P.cw]]) {
    if (a * P.cloudA < 0.01) continue;
    ctx.save(); ctx.globalAlpha = Math.min(1, a) * P.cloudA;
    const c = A.clouds[i], cw = c.width;
    for (let x = ((drift % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(c, x, y, cw, c.height);
    ctx.restore();
  }
}
function finish(ctx, cam, t, P) {
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.gradeA; ctx.fillStyle = P.grade; ctx.fillRect(0, 0, W, H); ctx.restore();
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
const AWN = { shop: [['#2f5f7a', '#efe6d0'], ['#8a5a8a', '#efe4d2']], stall: [['#4f7d5a', '#efe6d0']], dates: [['#b8432e', '#efe2c4']] };
function awning(ctx, cam, t, S, k) {
  const z = cam.z, [x0, yb] = K.proj(cam, S.X0, FB + 26, 1), [x1] = K.proj(cam, S.X1, FB + 26, 1);
  if (x1 < -40 || x0 > W + 40) return;
  const yTop = K.proj(cam, 0, FB - 218, 1)[1], yBot = K.proj(cam, 0, FB + 26 - 186, 1)[1], pal = AWN[S.kind] || AWN.shop, [c1, c2] = pal[k % pal.length];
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
// ------------------------------------------------------------------ the carpenter's bench, saw, plane, shavings
const AX = -1545, AY = 266;
const BN = { X0: -1720, X1: -1430, Y: 286, top: 85, th: 16, legs: [-1590, -1470], cut: -1631 };
let AH = null;            // the carpenter's hands this frame (screen), set when he is drawn (he is drawn before his bench)
function bench(ctx, cam, t, st) {
  const z = cam.z, [x0, yt] = K.proj(cam, BN.X0, BN.top, 1), [x1] = K.proj(cam, BN.X1, BN.top, 1), yg = K.proj(cam, 0, BN.Y, 1)[1];
  if (x1 < -300 || x0 > W + 300) return;
  // sawdust pile under the cut and shavings on the floor
  const [cx] = K.proj(cam, BN.cut, 0, 1), pile = (10 + 14 * K.clamp(t / 11)) * z;
  ctx.fillStyle = '#e6c890'; ctx.beginPath(); ctx.ellipse(cx, yg, pile * 1.8, pile * 0.5, 0, Math.PI, 0); ctx.fill();
  ctx.fillStyle = 'rgba(255,240,210,0.35)'; ctx.beginPath(); ctx.ellipse(cx - pile * 0.3, yg - pile * 0.25, pile * 0.8, pile * 0.18, 0, 0, K.TAU); ctx.fill();
  for (let k = 0; k < 9; k++) { const sx = K.lerp(x0, x1, 0.35 + 0.07 * k + 0.03 * K.rnd(k, 3)), sy = yg - 2 * z; curl(ctx, sx, sy, (5 + 3 * K.rnd(k, 4)) * z, K.rnd(k, 5) * 6); }
  // the trestles (A-frame legs)
  ctx.strokeStyle = '#6a4a2c'; ctx.lineWidth = Math.max(2, 9 * z); ctx.lineCap = 'round';
  for (const L of BN.legs) {
    const [lx] = K.proj(cam, L, 0, 1);
    ctx.beginPath(); ctx.moveTo(lx - 22 * z, yg); ctx.lineTo(lx, yt + BN.th * z); ctx.lineTo(lx + 22 * z, yg); ctx.stroke();
    ctx.lineWidth = Math.max(1.5, 5 * z); ctx.beginPath(); ctx.moveTo(lx - 14 * z, yg - (yg - yt) * 0.4); ctx.lineTo(lx + 14 * z, yg - (yg - yt) * 0.4); ctx.stroke(); ctx.lineWidth = Math.max(2, 9 * z);
  }
  ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#1a0e06'), x0, yg - 10 * z, x1 - x0, 22 * z); ctx.restore();
  // the plank
  const g = ctx.createLinearGradient(0, yt, 0, yt + BN.th * z); g.addColorStop(0, '#e2b878'); g.addColorStop(1, '#b8884c');
  ctx.fillStyle = g; ctx.fillRect(x0, yt, x1 - x0, BN.th * z);
  ctx.fillStyle = '#f0cc90'; ctx.fillRect(x0, yt - 3 * z, x1 - x0, 4 * z);
  ctx.strokeStyle = 'rgba(120,80,40,0.35)'; ctx.lineWidth = Math.max(1, 1.2 * z);
  for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(x0, yt + (4 + 4 * k) * z); ctx.bezierCurveTo(K.lerp(x0, x1, 0.3), yt + (3 + 4 * k) * z, K.lerp(x0, x1, 0.6), yt + (6 + 4 * k) * z, x1, yt + (4 + 4 * k) * z); ctx.stroke(); }
  // the smooth stretch left behind by the plane shines a little (a sheen on the wood only)
  if (st.smooth > 0) { ctx.fillStyle = K.rgba('#fff2d0', 0.35 * st.smooth); ctx.fillRect(K.lerp(x0, x1, 0.25), yt - 3 * z, (x1 - x0) * 0.45, 3 * z); }
  // the saw in his near hand (handle in the hand, blade down through the plank at the cut)
  if (st.saw && AH) {
    const [hx, hy] = AH.n, f = AH.f, dx = f * 0.42, dy = 0.91, s = AH.s, L = 0.32 * s;
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(Math.atan2(dy, dx));
    ctx.fillStyle = '#9aa0a8'; ctx.beginPath(); ctx.moveTo(0.02 * s, -0.022 * s); ctx.lineTo(L, -0.012 * s); ctx.lineTo(L, 0.01 * s); ctx.lineTo(0.02 * s, 0.026 * s); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#c8ccd2'; ctx.fillRect(0.02 * s, -0.022 * s, L - 0.02 * s, 0.006 * s);
    ctx.fillStyle = '#5a6068'; for (let k = 0; k < 14; k++) { const u = 0.03 * s + (k * (L - 0.04 * s)) / 14; ctx.beginPath(); ctx.moveTo(u, 0.024 * s - k * 0.001 * s); ctx.lineTo(u + 0.008 * s, 0.03 * s - k * 0.001 * s); ctx.lineTo(u + 0.016 * s, 0.022 * s - k * 0.001 * s); ctx.fill(); }
    ctx.fillStyle = '#6a3e1e'; ctx.beginPath(); ctx.roundRect(-0.03 * s, -0.03 * s, 0.06 * s, 0.06 * s, 0.012 * s); ctx.fill();
    ctx.restore();
    // sawdust falling from the cut
    const [kx, ky] = K.proj(cam, BN.cut, BN.top + BN.th, 1);
    K.emit(t, { rate: 14, life: 0.9, t0: 0, t1: st.sawEnd ?? 1e9, seed: 51 }, (k, age, u, r) => {
      const x = kx + (r(0) - 0.5) * 10 * z + 18 * z * u * (r(1) - 0.3), y = ky + (yg - ky) * Math.min(1, u * u * 1.4);
      ctx.fillStyle = K.rgba('#f2d8a0', 0.85 * (1 - u * 0.5)); ctx.beginPath(); ctx.arc(x, y, (1.2 + 1.6 * r(2)) * z, 0, K.TAU); ctx.fill();
    });
  }
  // the plane between his two hands, on the plank; shavings curl off its mouth while it is pushed
  if (st.plane && AH) {
    const px = (AH.n[0] + AH.f2[0]) / 2, s = AH.s, pw = 0.11 * s, ph = 0.035 * s, py = yt - 2 * z - st.lift * s;
    ctx.fillStyle = '#8a5a30'; ctx.beginPath(); ctx.roundRect(px - pw / 2, py - ph, pw, ph, 0.008 * s); ctx.fill();
    ctx.fillStyle = '#a8743e'; ctx.fillRect(px - pw / 2, py - ph, pw, ph * 0.3);
    ctx.fillStyle = '#5a3a1e'; ctx.beginPath(); ctx.ellipse(px - AH.f * pw * 0.32, py - ph * 1.25, pw * 0.14, ph * 0.6, 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = '#6a7078'; ctx.fillRect(px + AH.f * pw * 0.05, py - ph * 1.5, 0.008 * s, ph * 0.7);
    if (st.push > 0.05 && st.push < 0.98 && st.pushing) {
      const fx = px + AH.f * pw * 0.5;
      for (let k = 0; k < 3; k++) curl(ctx, fx + AH.f * (k * 0.014 * s), py - ph * (0.9 + 0.5 * k * st.push), (0.01 + 0.006 * k) * s * (0.4 + st.push), t * 3 + k);
    }
    // shavings falling off the front edge of the plank
    const [ex] = K.proj(cam, BN.X0 + 40, 0, 1);
    K.emit(t, { rate: 3, life: 1.0, t0: 35.4, t1: st.planeEnd ?? 1e9, seed: 61 }, (k, age, u, r) => {
      const x = K.lerp(px, ex, 0.2 + 0.3 * r(0)) + (r(1) - 0.5) * 20 * z, y = yt + (yg - yt) * Math.min(1, u * u * 1.2);
      curl(ctx, x, y, (4 + 3 * r(2)) * z, t * 4 + k);
    });
  }
}
function curl(ctx, x, y, r, ph) {
  ctx.strokeStyle = '#f0d098'; ctx.lineWidth = Math.max(1, r * 0.35); ctx.lineCap = 'round';
  ctx.beginPath(); for (let k = 0; k <= 14; k++) { const a = ph + k * 0.45, rr = r * (1 - k / 20); const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr * 0.7; k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke();
}
// finished planks leaning against the wall beside the workshop
function leaning(ctx, cam, t) {
  const z = cam.z, [x, y] = K.proj(cam, -1300, FB + 6, 1);
  if (x < -200 || x > W + 200) return;
  for (let k = 0; k < 4; k++) {
    ctx.save(); ctx.translate(x + k * 15 * z, y); ctx.rotate(-0.16 + k * 0.02);
    ctx.fillStyle = ['#d8ac6a', '#c89a58', '#e0b678', '#b88a4c'][k]; ctx.fillRect(-7 * z, -230 * z, 14 * z, 230 * z);
    ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.fillRect(4 * z, -230 * z, 3 * z, 230 * z); ctx.restore();
  }
}

// ------------------------------------------------------------------ the shade (palm-frond roof on palm-trunk posts) and the mat
const ARB = { X0: -800, X1: -130, under: -66, top: -102 };
function shadeGround(ctx, cam, t) {
  const z = cam.z, [x0, y] = K.proj(cam, ARB.X0 - 20, GY + 6, 1), [x1] = K.proj(cam, ARB.X1 + 20, 0, 1);
  if (x1 < -100 || x0 > W + 100) return;
  ctx.save(); ctx.globalAlpha = 0.28; ctx.drawImage(K.glowSprite('#2a1808'), x0, y - 70 * z, x1 - x0, 150 * z); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 12; i++) {
    const X = ARB.X0 + 40 + i * 55 + 14 * Math.sin(t * 0.6 + i * 1.3), Yw = GY - 24 + (i % 4) * 18, [dx, dy] = K.proj(cam, X, Yw, 1);
    ctx.globalAlpha = 0.06 + 0.03 * Math.sin(t * 0.8 + i); ctx.drawImage(K.glowSprite('#fff4d8'), dx - 34 * z, dy - 7 * z, 68 * z, 14 * z);
  }
  ctx.restore();
  // the reed mat
  const [m0, my] = K.proj(cam, -730, GY + 16, 1), [m1] = K.proj(cam, -200, 0, 1);
  ctx.fillStyle = '#b8955a'; ctx.beginPath(); ctx.ellipse((m0 + m1) / 2, my, (m1 - m0) / 2, 18 * z, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.rgba('#6a4a24', 0.35); ctx.lineWidth = Math.max(1, 1.4 * z);
  for (let k = 1; k < 7; k++) { ctx.beginPath(); ctx.ellipse((m0 + m1) / 2, my, ((m1 - m0) / 2) * (k / 7), 18 * z * (k / 7), 0, 0, K.TAU); ctx.stroke(); }
}
function post(ctx, cam, X, Yg, w) {
  const z = cam.z, [x, yb] = K.proj(cam, X, Yg, 1), yt = K.proj(cam, 0, ARB.under + 6, 1)[1];
  if (x < -60 || x > W + 60) return;
  ctx.fillStyle = '#6a5038'; ctx.fillRect(x - w * z / 2, yt, w * z, yb - yt);
  ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = Math.max(1, 2 * z);
  for (let yy = yt + 10 * z; yy < yb; yy += 18 * z) { ctx.beginPath(); ctx.moveTo(x - w * z / 2, yy); ctx.lineTo(x + w * z / 2, yy - 5 * z); ctx.stroke(); }
  ctx.fillStyle = 'rgba(255,230,190,0.15)'; ctx.fillRect(x - w * z / 2, yt, 3 * z, yb - yt);
}
function shadeBack(ctx, cam, t) { post(ctx, cam, ARB.X0 + 50, FB + 12, 14); post(ctx, cam, ARB.X1 - 50, FB + 12, 14); }
function shadeFront(ctx, cam, t) {
  const z = cam.z;
  post(ctx, cam, ARB.X0 + 6, GY + 46, 18); post(ctx, cam, ARB.X1 - 6, GY + 46, 18);
  const [x0, yu] = K.proj(cam, ARB.X0 - 40, ARB.under, 1), [x1] = K.proj(cam, ARB.X1 + 40, 0, 1), yt = K.proj(cam, 0, ARB.top, 1)[1];
  if (x1 < -60 || x0 > W + 60) return;
  // beams
  ctx.fillStyle = '#5a4030'; ctx.fillRect(x0 + 20 * z, yu - 8 * z, x1 - x0 - 40 * z, 12 * z);
  // the roof of palm fronds: a thick layer with leaflets hanging from its edge, stirring in the breeze
  ctx.fillStyle = '#8a8a4a'; ctx.beginPath(); ctx.moveTo(x0, yu); ctx.lineTo(x0 + 30 * z, yt); ctx.lineTo(x1 - 30 * z, yt); ctx.lineTo(x1, yu); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 70; i++) {
    const u = K.rnd(i, 301), x = K.lerp(x0 + 10 * z, x1 - 10 * z, u), y = K.lerp(yt, yu, K.rnd(i, 302)), L = (30 + 40 * K.rnd(i, 303)) * z;
    ctx.strokeStyle = K.shade(i % 3 ? '#9a9a52' : '#b4a860', (K.rnd(i, 304) - 0.5) * 0.3); ctx.lineWidth = Math.max(1.5, 5 * z);
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (K.rnd(i, 305) - 0.5) * L, y - L * 0.2); ctx.stroke();
  }
  ctx.lineCap = 'round';
  for (let i = 0; i < 40; i++) {
    const x = K.lerp(x0 + 6 * z, x1 - 6 * z, (i + 0.5) / 40), L = (22 + 26 * K.rnd(i, 311)) * z, sw = 0.12 * Math.sin(t * 1.4 + i * 0.7) + 0.05 * Math.sin(t * 3.1 + i);
    ctx.strokeStyle = K.shade('#8a8a48', (K.rnd(i, 312) - 0.5) * 0.3); ctx.lineWidth = Math.max(1.5, 4 * z);
    ctx.beginPath(); ctx.moveTo(x, yu - 2 * z); ctx.quadraticCurveTo(x + Math.sin(sw) * L * 0.5, yu + L * 0.5, x + Math.sin(sw) * L, yu + L * Math.cos(sw)); ctx.stroke();
  }
  const sh = ctx.createLinearGradient(0, yt, 0, yu); sh.addColorStop(0, 'rgba(255,250,220,0.12)'); sh.addColorStop(1, 'rgba(30,24,10,0.3)');
  ctx.fillStyle = sh; ctx.beginPath(); ctx.moveTo(x0, yu); ctx.lineTo(x0 + 30 * z, yt); ctx.lineTo(x1 - 30 * z, yt); ctx.lineTo(x1, yu); ctx.closePath(); ctx.fill();
}
function date(ctx, x, y, r, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = '#5a2412'; ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.62, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.rgba('#ffcf9a', 0.35); ctx.beginPath(); ctx.ellipse(-r * 0.3, -r * 0.2, r * 0.4, r * 0.16, -0.3, 0, K.TAU); ctx.fill();
  ctx.restore();
}
// the tray of dates and the cups between them; the water jug by the man in white
const TRAY = { X: -465, Y: GY + 20 }, JUG = { X: -428, Y: GY + 24 };
function tray(ctx, cam, t, st) {
  const z = cam.z, [x, y] = K.proj(cam, TRAY.X, TRAY.Y, 1), r = 0.13 * MH * z;
  if (x < -300 || x > W + 300) return;
  ctx.save(); ctx.globalAlpha = 0.4; ctx.drawImage(K.glowSprite('#1a0e06'), x - r * 1.25, y - r * 0.2, r * 2.5, r * 0.4); ctx.restore();
  ctx.fillStyle = '#7a4424'; ctx.beginPath(); ctx.ellipse(x, y - r * 0.05, r, r * 0.26, 0, 0, K.TAU); ctx.fill();
  const g = ctx.createLinearGradient(x - r, 0, x + r, 0); g.addColorStop(0, '#9a5a2e'); g.addColorStop(0.5, '#c88a4a'); g.addColorStop(1, '#8a4e26');
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y - r * 0.1, r, r * 0.25, 0, 0, K.TAU); ctx.fill();
  const nd = 12 - Math.round(4 * K.clamp((t - 9) / 30));
  for (let k = 0; k < nd; k++) date(ctx, x + ((k % 6) - 2.5) * r * 0.13, y - r * 0.16 - Math.floor(k / 6) * r * 0.07, r * 0.07, 0.4 * ((k % 3) - 1));
  // the cups
  if (!st.g1cup) cup(ctx, x - r * 0.75, y - r * 0.12, r * 0.28);
  cup(ctx, x + r * 0.7, y - r * 0.1, r * 0.28);
}
function cup(ctx, x, y, h) {
  ctx.fillStyle = '#9a5a36'; ctx.beginPath(); ctx.moveTo(x - h * 0.42, y - h); ctx.lineTo(x + h * 0.42, y - h); ctx.lineTo(x + h * 0.32, y); ctx.lineTo(x - h * 0.32, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#6a8a9a'; ctx.beginPath(); ctx.ellipse(x, y - h, h * 0.42, h * 0.1, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.rgba('#ffffff', 0.18); ctx.fillRect(x - h * 0.3, y - h * 0.9, h * 0.1, h * 0.75);
}
function jugShape(ctx, x, y, h, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = '#b5683e'; ctx.beginPath(); ctx.moveTo(-h * 0.14, 0); ctx.bezierCurveTo(-h * 0.42, -h * 0.2, -h * 0.36, -h * 0.66, -h * 0.12, -h * 0.78);
  ctx.lineTo(-h * 0.14, -h); ctx.lineTo(h * 0.14, -h); ctx.lineTo(h * 0.2, -h * 1.06); ctx.lineTo(h * 0.12, -h * 0.78); ctx.bezierCurveTo(h * 0.36, -h * 0.66, h * 0.42, -h * 0.2, h * 0.14, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8a4a28'; ctx.lineWidth = Math.max(1.5, h * 0.06); ctx.beginPath(); ctx.moveTo(-h * 0.13, -h * 0.85); ctx.quadraticCurveTo(-h * 0.45, -h * 0.75, -h * 0.3, -h * 0.45); ctx.stroke();
  ctx.fillStyle = K.rgba('#ffffff', 0.16); ctx.beginPath(); ctx.ellipse(h * 0.12, -h * 0.45, h * 0.06, h * 0.2, 0.2, 0, K.TAU); ctx.fill();
  ctx.restore();
}
function jugRest(ctx, cam, t, st) {
  if (st.jugInHand) return;
  const z = cam.z, [x, y] = K.proj(cam, JUG.X, JUG.Y, 1);
  if (x < -200 || x > W + 200) return;
  ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#1a0e06'), x - 30 * z, y - 6 * z, 60 * z, 12 * z); ctx.restore();
  jugShape(ctx, x, y, 0.2 * MH * z);
}
// doves walking and pecking in the quiet lane; two land (neutral shot)
function laneDoves(ctx, cam, t) {
  for (let i = 0; i < 3; i++) {
    const X = 230 + i * 70 + 24 * Math.sin(t * 0.4 + i * 2), Yw = GY - 12 + i * 9, [x, y, z] = K.proj(cam, X, Yw, 1);
    dove(ctx, x, y, 30 * z, Math.cos(t * 0.4 + i * 2) > 0 ? 1 : -1, Math.pow(Math.max(0, Math.sin(t * 3.1 + i * 1.7)), 4), false, t, i);
  }
  for (let i = 0; i < 2; i++) {
    const land = K.clamp((t - 31.2 - i * 0.4) / 1.6), X = 420 + i * 60 + (1 - land) * 300, Yw = GY - 4 + i * 10 - (1 - land) * 260, [x, y, z] = K.proj(cam, X, Yw, 1);
    if (t < 31.2 + i * 0.4) continue;
    dove(ctx, x, y, 30 * z, -1, land < 1 ? 0 : Math.pow(Math.max(0, Math.sin(t * 2.7 + i)), 4), land < 1, t, i + 3);
  }
}

// ------------------------------------------------------------------ the set
function townSet(ctx, cam, t, P, items, o = {}) {
  CUR_T = t; AH = null;
  sky(ctx, cam, t, P);
  K.drawLayer(ctx, cam, A.far1, 0); K.haze(ctx, cam.hy - 160 * cam.z, 170, P.hazeC, P.hazeA);
  K.drawLayer(ctx, cam, A.town, 0); K.haze(ctx, cam.hy - 30 * cam.z, 120, P.hazeC, P.hazeA * 0.7);
  const S = A.row, [sx, sy, z] = K.proj(cam, S.X0, S.Y0, 1);
  if (sx < W && sx + S.w * z > 0) ctx.drawImage(S.c, sx, sy, S.w * z, S.h * z);
  K.drawLayer(ctx, cam, { variants: [A.earth], p: 1, x0: -1200, y0: FB - 4, tile: true }, 0);
  const gb = K.proj(cam, 0, FB + 555, 1)[1];
  if (gb < H) { ctx.fillStyle = '#a88c62'; ctx.fillRect(0, gb, W, H - gb); }
  const yb = K.proj(cam, 0, FB - 4, 1)[1], ao = ctx.createLinearGradient(0, yb - 4, 0, yb + 40 * cam.z); ao.addColorStop(0, K.rgba('#2a1608', 0.4)); ao.addColorStop(1, K.rgba('#2a1608', 0));
  ctx.fillStyle = ao; ctx.fillRect(0, yb - 4, W, 44 * cam.z + 4);
  const st = propState(t), list = [...items];
  SHOPS.forEach((Sh, k) => { list.push({ Y: FB + 22, f: () => goods(ctx, cam, t, Sh, k) }); list.push({ Y: FB + 26.5, f: () => awning(ctx, cam, t, Sh, k) }); });
  list.push({ Y: FB + 6, f: () => leaning(ctx, cam, t) });
  list.push({ Y: BN.Y, f: () => bench(ctx, cam, t, st) });
  list.push({ Y: FB + 12, f: () => shadeBack(ctx, cam, t) });
  list.push({ Y: FB + 13, f: () => shadeGround(ctx, cam, t) });
  list.push({ Y: TRAY.Y - 7, f: () => tray(ctx, cam, t, st) });
  list.push({ Y: JUG.Y - 10, f: () => jugRest(ctx, cam, t, st) });
  list.push({ Y: GY + 46, f: () => shadeFront(ctx, cam, t) });
  if (o.doves) list.push({ Y: GY - 13, f: () => laneDoves(ctx, cam, t) });
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  finish(ctx, cam, t, P);
  if (o.birds) birds(ctx, t, o.birds[0], o.birds[1], o.birds[2], o.birds[3], o.birds[4], o.birds[5] ?? 1);
}

// ------------------------------------------------------------------ story state of the props
const PL_T0 = 35.4, PL_P = 1.25;
function planeCyc(t) {
  const c = ((((t - PL_T0) % PL_P) + PL_P) % PL_P) / PL_P, pushing = c < 0.62;
  return { push: pushing ? K.ease.inOutSine(c / 0.62) : 1 - K.ease.inOutSine((c - 0.62) / 0.38), lift: pushing ? 0 : 0.02 * Math.sin((Math.PI * (c - 0.62)) / 0.38), pushing };
}
const planing = (t) => (t >= 35.4 && t < 41.85) || t >= 45.0;
function propState(t) {
  const pc = planeCyc(t);
  return { saw: t < 30, sawEnd: 30, plane: planing(t), planeEnd: 41.8, push: pc.push, lift: pc.lift, pushing: pc.pushing,
    smooth: K.clamp((t - 36) / 5), g1cup: t > 25.95 && t < 29.2, jugInHand: t > 26.15 && t < 28.15 };
}

// ------------------------------------------------------------------ the people
const sitL = (p) => [p[0] - 0.02, p[1] + 0.38];         // a standing hand target, for a man sitting cross-legged
const LAP = [[0.15, -0.17], [0.19, -0.18]];
const storeHands = (ctx, a) => { const h = a.pose._hands; if (h) AH = { n: scr(a, h[1]), f2: scr(a, h[0]), f: Math.sign(a.facing) || 1, s: a.s }; };
// the carpenter: saws the plank (hook); planes it (35.4 →), runs his palm along it, brushes the shavings off, straightens
function carpenter(t) {
  const a = { who: 'A', X: AX, Y: AY, facing: -1, look: LK.A, sc: 0.97, post: storeHands };
  let hf, hn, lean, head = 0.2 + breathe(t);
  if (t < 30) {
    const s = Math.sin(t * 1.15 * K.TAU);
    hn = [0.2 + 0.021 * s, -0.62 + 0.045 * s]; hf = [0.1, -0.53];
    lean = 0.24 + 0.02 * s; head = 0.24 + 0.012 * s;
    a.pose = K.standPose({ lean, hands: [hf, hn], headTilt: head });
    return a;
  }
  const pc = planeCyc(t), px = 0.04 + 0.2 * pc.push;
  const plane = { hf: [px, -0.585 - pc.lift], hn: [px + 0.09, -0.565 - pc.lift], lean: 0.22 + 0.1 * pc.push, head: 0.25 + 0.02 * pc.push };
  if (planing(t) && t < 44) { a.pose = K.standPose({ lean: plane.lean, hands: [plane.hf, plane.hn], headTilt: plane.head }); return a; }
  // the palm along the smooth plank, the shavings brushed off, a stretch
  hf = [0.05, -0.53]; hn = [0.06 + 0.22 * io(t, 41.95, 42.75), -0.535]; lean = 0.25; head = 0.27;
  const br = io(t, 42.9, 43.05) * (1 - io(t, 43.55, 43.7));
  hn = mixP(hn, [0.16 + 0.08 * Math.sin((t - 43.0) * 14), -0.55], br);
  const str = io(t, 43.75, 44.25) * (1 - io(t, 44.7, 45.0));
  hf = mixP(hf, [-0.08, -0.55], str); hn = mixP(hn, [-0.05, -0.56], str); lean = K.lerp(lean, -0.06, str); head = K.lerp(head, -0.06, str);
  const back = io(t, 44.7, 45.0);
  if (back > 0) { hf = mixP(hf, plane.hf, back); hn = mixP(hn, plane.hn, back); lean = K.lerp(lean, plane.lean, back); head = K.lerp(head, plane.head, back); }
  a.pose = K.standPose({ lean, hands: [hf, hn], headTilt: head });
  return a;
}
// the man in maroon (speaks ill), sitting at the left, facing right
function maroon(t) {
  const a = { who: 'G1', X: -575, Y: GY + 12, facing: 1, look: LK.G1 };
  let hf = LAP[0], hn = LAP[1], lean = 0.06 + 0.01 * Math.sin(t * 0.7), head = 0.08 + breathe(t);
  // a date from the tray before the talk
  const e1 = pulse(t, 9.0, 9.4, 9.5, 9.9), m1 = pulse(t, 9.9, 10.2, 10.6, 10.9);
  hn = mixP(hn, [0.3, -0.12], e1); hn = mixP(hn, [0.07, -0.47], m1); lean += 0.2 * e1;
  // his arm thrown back towards the workshop behind him, a dismissive flick, the hand waving as he talks, a flick again
  const th = pulse(t, 12.3, 12.55, 13.05, 13.35);
  hn = mixP(hn, [-0.27, -0.36 + 0.012 * Math.sin(t * 12)], th); head -= 0.04 * th; lean -= 0.07 * th;
  const fl = pulse(t, 13.6, 13.8, 14.2, 14.5);
  hn = mixP(hn, mixP([0.04, -0.32], [0.26, -0.2], io(t, 13.8, 14.1)), fl); head -= 0.05 * fl;
  const wv = pulse(t, 14.7, 15.0, 15.8, 16.1);
  hn = mixP(hn, [0.24 + 0.02 * Math.sin(t * 8), -0.33 + 0.02 * Math.sin(t * 9)], wv); lean += 0.08 * wv;
  // ... he starts again, and freezes when the man in white raises his palm; the hand comes down, the head goes down
  const up = io(t, 16.3, 16.6) * (1 - io(t, 18.2, 19.0));
  hn = mixP(hn, mixP([0.06, -0.34], [0.21, -0.3], io(t, 16.6, 17.2)), up); lean += 0.05 * up;
  head += 0.15 * io(t, 18.8, 19.4) * (1 - 0.6 * io(t, 25.0, 25.8));
  // a hand on his chest (he accepts)
  hn = mixP(hn, sitL(CHEST), pulse(t, 23.8, 24.2, 24.9, 25.3));
  // he holds out his cup; then drinks
  const cupOut = io(t, 25.95, 26.35) * (1 - io(t, 27.7, 28.0)), drink = io(t, 27.9, 28.3) * (1 - io(t, 28.7, 29.1));
  hn = mixP(hn, [0.27, -0.25], cupOut); hn = mixP(hn, [0.07, -0.47], drink); lean += 0.12 * cupOut; head -= 0.05 * drink;
  a.pose = K.sitPose({ lean, hands: [hf, hn], headTilt: head });
  a.post = (ctx, aa) => { if (propState(CUR_T).g1cup) { const h = aa.pose._hands?.[1]; if (h) { const [x, y] = scr(aa, h); G1CUP = [x + aa.s * 0.015, y - aa.s * 0.01]; cup(ctx, G1CUP[0], G1CUP[1] + aa.s * 0.03, aa.s * 0.05); } } };
  return a;
}
let G1CUP = null;
// the man in white (he defends his absent brother), sitting at the right, facing left
function defender(t) {
  const a = { who: 'D', X: -355, Y: GY + 12.5, facing: -1, look: LK.D };
  let hf = LAP[0], hn = LAP[1], lean = 0.06 + 0.01 * Math.sin(t * 0.6 + 1), head = 0.1 + breathe(t, 1.2);
  const e1 = pulse(t, 10.4, 10.8, 10.9, 11.3), m1 = pulse(t, 11.3, 11.6, 12.0, 12.3);
  hn = mixP(hn, [0.3, -0.12], e1); hn = mixP(hn, [0.07, -0.47], m1); lean += 0.2 * e1;
  // he lifts his head at the talk; a little back; the palm raised, firm and calm
  head -= 0.11 * io(t, 13.9, 14.3);
  lean -= 0.04 * io(t, 15.3, 16.0) * (1 - io(t, 17.3, 17.6));
  const palm = io(t, 17.4, 17.8) * (1 - io(t, 19.6, 20.0));
  hn = mixP(hn, sitL(PALM), palm); lean += 0.03 * palm;
  // he speaks for his brother: a hand on his chest, an open hand towards the workshop, a slow nod
  hn = mixP(hn, sitL(CHEST), pulse(t, 20.6, 20.95, 21.9, 22.2));
  const op = pulse(t, 22.2, 22.55, 23.4, 23.8);
  hn = mixP(hn, [0.27, -0.34 + 0.015 * Math.sin((t - 22.5) * 7)], op); lean += 0.05 * op;
  head += 0.1 * pulse(t, 23.8, 24.05, 24.15, 24.45) + 0.08 * io(t, 24.6, 25.2) * (1 - io(t, 29.0, 30.0));
  // he pours water for the man in maroon
  const reach = io(t, 25.75, 26.15), lift = io(t, 26.15, 26.5) * (1 - io(t, 27.6, 27.95)), back = io(t, 27.95, 28.2) * (1 - io(t, 28.2, 28.5));
  if (t > 25.7 && t < 28.6) {
    hn = mixP(hn, [0.19, -0.06], reach); hn = mixP(hn, [0.29, -0.3], lift); lean += 0.22 * reach * (1 - back * 0.5) + 0.06 * lift;
    a.pour = K.clamp((t - 26.5) / 0.25) * (1 - K.clamp((t - 27.35) / 0.25));
  }
  a.pose = K.sitPose({ lean, hands: [hf, hn], headTilt: head });
  a.post = (ctx, aa) => {
    if (!propState(CUR_T).jugInHand) return;
    const h = aa.pose._hands?.[1]; if (!h) return;
    const [x, y] = scr(aa, h), hh = 0.2 * MH * (aa.s / MH), tilt = -aa.facing * (0.15 + 1.0 * (aa.pour || 0));
    jugShape(ctx, x, y + hh * 0.55, hh, tilt);
    if ((aa.pour || 0) > 0.3 && G1CUP) {
      const sx = x + Math.sin(tilt) * hh * 1.0 + (-aa.facing) * hh * 0.18, sy = y + hh * 0.55 - Math.cos(tilt) * hh * 1.0;
      ctx.strokeStyle = K.rgba('#cfe6f0', 0.8); ctx.lineWidth = Math.max(1.5, aa.s * 0.006); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(sx + (G1CUP[0] - sx) * 0.7, sy + 4, G1CUP[0], G1CUP[1] - aa.s * 0.01); ctx.stroke();
    }
  };
  return a;
}
// the man in slate (leans in), sitting behind on the right, facing left
function slate(t) {
  const a = { who: 'G2', X: -268, Y: GY - 4, facing: -1, look: LK.G2, sc: 0.98 };
  let hf = LAP[0], hn = LAP[1], lean = 0.05 + 0.01 * Math.sin(t * 0.5 + 2), head = 0.06 + breathe(t, 2.2);
  const lin = io(t, 12.8, 13.3) * (1 - io(t, 17.5, 18.1));
  lean += 0.12 * lin; head += 0.04 * lin + 0.08 * pulse(t, 13.5, 13.7, 13.8, 14.0) + 0.08 * pulse(t, 15.1, 15.3, 15.4, 15.6);
  lean -= 0.04 * io(t, 17.6, 18.2) * (1 - io(t, 24.5, 25.5));
  head += 0.08 * pulse(t, 22.6, 22.8, 22.9, 23.1) + 0.08 * pulse(t, 23.9, 24.1, 24.2, 24.4) + 0.06 * io(t, 18.4, 19.0) * (1 - io(t, 24.5, 25.5));
  const d = pulse(t, 27.9, 28.3, 28.6, 29.0), m = pulse(t, 29.0, 29.3, 29.6, 29.9);
  hn = mixP(hn, [0.36, -0.1], d); hn = mixP(hn, [0.07, -0.47], m); lean += 0.22 * d;
  a.pose = K.sitPose({ lean, hands: [hf, hn], headTilt: head });
  return a;
}
// the man in sand (laughs), sitting behind on the left, facing right
function sand(t) {
  const a = { who: 'G3', X: -662, Y: GY - 4, facing: 1, look: LK.G3, sc: 0.98 };
  let hf = LAP[0], hn = LAP[1], lean = 0.05 + 0.01 * Math.sin(t * 0.55), head = 0.07 + breathe(t, 0.4);
  const lg = io(t, 13.4, 13.7) * (1 - io(t, 17.6, 18.0)), sh = Math.sin(t * 21) * (0.5 + 0.5 * Math.sin(t * 3.3));
  hn = mixP(hn, sitL([0.075, -0.57]), lg); hf = mixP(hf, sitL([0.05, -0.6]), 0.7 * lg);
  lean += (-0.04 + 0.014 * sh) * lg; head += (-0.09 + 0.025 * sh) * lg;
  head += 0.1 * io(t, 18.3, 18.9) * (1 - io(t, 25.0, 26.0));
  a.pose = K.sitPose({ lean, hands: [hf, hn], headTilt: head });
  return a;
}
function passers(t) {
  const out = [];
  const mk = (X, f, look, v, t0, Y = FB + 40, sc = 0.86) => { const p = { X, Y, sc, facing: f, look: PASS[look] }; walk(p, v * Math.max(0, t - t0), 0.05); return p; };
  // one passer-by in the lane during the travelling shot only (gone before the camera reaches the shade)
  if (t > 7 && t < 10.6) out.push(mk(-1330 + 74 * (t - 7), 1, 0, 74, 7));
  return out;
}
const circle = (t) => [maroon(t), defender(t), slate(t), sand(t)];

// ------------------------------------------------------------------ shots
const TOPC = [W / 2, 470];
const CAMS = {
  S0: (t) => [-465 + 3 * t, 2.0, 1490],
  S1: (t) => { const u = K.ease.inOutCubic(K.prog(t, 1.0, 3.4)); return [K.lerp(-1530, -1590, u) + 4 * (t - 1), K.lerp(0.9, 1.55, u), K.lerp(2240, 1525, u)]; },
  S2: (t) => { const u = K.ease.inOutSine(K.prog(t, 8.0, 11.8)); return [K.lerp(-1555, -470, u), K.lerp(1.5, 1.4, u), 1500]; },
  S2b: (t) => [kf(t, [[11.6, -470], [16.2, -462]]), kf(t, [[11.6, 1.75], [16.2, 1.86]]), 1470],
  S3: (t) => [kf(t, [[16.2, -462], [20.6, -468]]), kf(t, [[16.2, 2.6], [20.6, 2.76]]), 1440],
  S4: (t) => [kf(t, [[20.6, -420], [25.4, -410]]), kf(t, [[20.6, 2.2], [25.4, 2.3]]), 1450],
  S5: (t) => [kf(t, [[25.4, -468], [29.8, -476]]), kf(t, [[25.4, 1.5], [29.8, 1.58]]), 1490],
  S6: (t) => [kf(t, [[29.8, 250], [35.4, 330]]), kf(t, [[29.8, 1.36], [35.4, 1.44]]), 1545],
  S7a: (t) => [kf(t, [[35.4, -1572], [39.2, -1560]]), kf(t, [[35.4, 1.9], [39.2, 2.0]]), 1505],
  S7b: (t) => [kf(t, [[39.2, -1612], [41.8, -1606]]), kf(t, [[39.2, 4.0], [41.8, 4.25]]), 1180, 80],
  S7c: (t) => [kf(t, [[41.8, -1556], [44.6, -1548]]), kf(t, [[41.8, 1.8], [44.6, 1.75]]), 1505],
  S8: (t) => { const u = K.ease.inOutSine(K.prog(t, 44.6, 56.9)); return [K.lerp(-1548, -1150, u), K.lerp(1.72, 0.85, u), K.lerp(1505, 1450, u)]; },
};
const cam = (ctx, k, t) => camA(ctx, ...CAMS[k](t));
const cast = (c, P, list) => list.map((a) => actorItem(c, P, a));
function S0(ctx, t) { const ts = 18.0 + 0.05 * t, c = cam(ctx, 'S0', t), P = todAt(ts); townSet(ctx, c, ts, P, cast(c, P, circle(ts))); }
function S1(ctx, t) { const c = cam(ctx, 'S1', t), P = todAt(t); townSet(ctx, c, t, P, cast(c, P, [carpenter(t)]), { birds: [1.4, 8, 7, 760, 1, 1] }); }
function S2(ctx, t) { const c = cam(ctx, 'S2', t), P = todAt(t); townSet(ctx, c, t, P, cast(c, P, [carpenter(t), ...circle(t), ...passers(t)])); }
function S2b(ctx, t) { const c = cam(ctx, 'S2b', t), P = todAt(t); townSet(ctx, c, t, P, cast(c, P, circle(t))); }
function S3(ctx, t) { const c = cam(ctx, 'S3', t), P = todAt(t); townSet(ctx, c, t, P, cast(c, P, circle(t))); }
function S4(ctx, t) { const c = cam(ctx, 'S4', t), P = todAt(t); townSet(ctx, c, t, P, cast(c, P, circle(t))); }
function S5(ctx, t) { const c = cam(ctx, 'S5', t), P = todAt(t); townSet(ctx, c, t, P, cast(c, P, circle(t))); }
// neutral: the quiet lane at eye level, doves, no figure; cool light, no sun, no glow
function S6(ctx, t) { const c = cam(ctx, 'S6', t), P = { ...todAt(t), dust: 0 }; townSet(ctx, c, t, P, [], { doves: 1, birds: [31.0, 6, 5, 700, -1, 0.9] }); }
function S7a(ctx, t) { const c = cam(ctx, 'S7a', t), P = todAt(t); townSet(ctx, c, t, P, cast(c, P, [carpenter(t)])); }
function S7b(ctx, t) { const c = cam(ctx, 'S7b', t), P = todAt(t); townSet(ctx, c, t, P, cast(c, P, [carpenter(t)])); }
function S7c(ctx, t) { const c = cam(ctx, 'S7c', t), P = todAt(t); townSet(ctx, c, t, P, cast(c, P, [carpenter(t)])); }
function S8(ctx, t) { const c = cam(ctx, 'S8', t), P = todAt(t); townSet(ctx, c, t, P, cast(c, P, [carpenter(t), ...circle(t)]), { birds: [49.0, 9, 7, 620, -1, 0.9] }); }
const SHOTS = [[0, S0, 0], [1.0, S1, 0.8], [8.2, S2, 0.6], [11.6, S2b, 0.6], [16.2, S3, 0], [20.6, S4, 0.5], [25.4, S5, 0.7], [29.8, S6, 0.8],
  [35.4, S7a, 0.8], [39.2, S7b, 0.5], [41.8, S7c, 0.5], [44.6, S8, 0.6]];
function draw(ctx, t) {
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][0]) i--;
  const nb = SHOTS[i + 1], pb = SHOTS[i];
  if (nb && nb[2] > 0 && t > nb[0] - nb[2] / 2) dissolve(ctx, t, pb[1], nb[1], K.prog(t, nb[0] - nb[2] / 2, nb[0] + nb[2] / 2));
  else if (i > 0 && pb[2] > 0 && t < pb[0] + pb[2] / 2) dissolve(ctx, t, SHOTS[i - 1][1], pb[1], K.prog(t, pb[0] - pb[2] / 2, pb[0] + pb[2] / 2));
  else pb[1](ctx, t);
  // the Prophet's words: top centre, attached to no figure
  ANCH.c1 = TOPC; ANCH.c2 = TOPC;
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
  style: 'story_defend_honour', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 880 }, hookBias: 0.1,
  endRegion: { top: 230, bottom: 1160 }, endBias: 0.22,
  scrim: 0.42, vignette: 0.45, grain: 0.045,
};
