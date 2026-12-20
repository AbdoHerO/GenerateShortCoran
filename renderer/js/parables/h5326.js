// h5326 «أتدرون ما الغيبة؟»، قالوا: الله ورسوله أعلم، قال: «ذكرك أخاك بما يكره»، قيل: أفرأيت إن كان في أخي ما أقول؟ قال:
// «إن كان فيه ما تقول فقد اغتبته، وإن لم يكن فيه فقد بهته» (Abu Hurayrah; Muslim 2589) : STORY EPISODE for a SAYING
// (everyday situations, no named people, no claimed historical event). Built only from the hadith and its HadeethEnc
// explanation: «ذِكْرُ المسلم الغائب بما يَكره … ولو كانت تلك الصفة موجودة فيه» · «وأما إذا لم تكنْ فيه الصفةُ فهذا أشدُّ من
// الغيبة، وهو البُهْتَان» · benefit «صيانة الشريعة للمجتمع بحفظ الحقوق والأخوة بينهم». One market lane, one day:
//   0  cover: before the date shop, the man in rust whispers and points at a closed stall; the man in slate laughs behind
//      his hand; the shopkeeper (ivory robe, indigo cloak) looks up (the title over it)
//   1  hook: morning; the camera comes down into the lane; the basket weaver (green robe) pulls the reed blind down over his
//      stall, takes his bundle and goes
//   2  narrator line: he walks up the lane past the date shop; he and the shopkeeper greet each other; two men (rust, slate)
//      come up the lane to the date shop (the weaver is now ABSENT)
//   3  «أتدرون ما الغيبة؟»  NEUTRAL object shot: the closed stall, its blind and a hanging basket in the wind, a dove (no figure)
//   4  «قالوا: الله ورسوله أعلم،»  four men by the corner bench, two facing two, turned towards EACH OTHER, a hand on the chest,
//      nodding to one another: no common addressee, nobody faces the camera or a frame edge
//   5  «ذكرك أخاك بما يكره»  the date shop: the man in rust whispers behind his hand, turns and points at the closed stall, a
//      dismissive flick; the man in slate laughs behind his hand (no mimicry of any body trait, no disability shown)
//   6  «قيل: أفرأيت إن كان في أخي ما أقول؟»  by the bench one of the four turns to the man beside him, an open hand (asking);
//      his question sits over him; he faces his companion, not an off-screen addressee
//   7  «إن كان فيه ما تقول فقد اغتبته،»  NEUTRAL: the palm garden by the water channel; the weaver at his honest work, unaware
//   8  «وإن لم يكن فيه فقد بهته»  NEUTRAL close shot: his hands weaving the basket, row after row
//   9  the date shop again: the talk starts again; the shopkeeper sets down his scoop and raises his palm, firm and calm; the
//      man in rust stops, lowers his hand, looks down; the shopkeeper comes round, a hand on his shoulder; a hand on the chest
//  10  golden hour: the weaver comes back with a stack of new baskets; the shopkeeper greets him; he goes to his stall
//  11  dusk: he raises his blind; the camera pulls back over the lane; the hadith pages, the source, the brand.
// The Prophet ﷺ is NEVER shown or implied (no figure, hand, seat, empty place, nobody facing an off-screen addressee); his
// words are captions at the top attached to no one, over eye-level shots with no sun, no rays, no light from the sky.
// Nothing for Allah. Nothing of the unseen. No violence. Faceless adult men only (no women, no children). No text here:
// every string comes from render_data.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX, CUR_T = 0;
const A = {}, ANCH = {};

// ------------------------------------------------------------------ characters (distinct, consistent looks)
const LK = {
  // the basket weaver (the absent brother): green robe, cream turban, brown beard, sleeves rolled up
  Y: { skin: '#b98a64', beard: '#5a4030', robe: '#4f7d5a', wrap: '#f3ead6', wrapStyle: 'turban', trousers: '#34483a', rolled: true },
  // the date seller (he stops the talk): ivory robe, indigo cloak, white turban, dark grey beard
  S: { skin: '#c09272', beard: '#3a3029', robe: '#ece4d2', robe2: '#34497a', cloak: true, wrap: '#ffffff', wrapStyle: 'turban', trousers: '#4a4a52' },
  // the man who speaks ill: rust robe, cream head-cloth, black beard
  G1: { skin: '#b08460', beard: '#1c1410', robe: '#a0532e', wrap: '#efe6d2', wrapStyle: 'ghutra', trousers: '#4a3020' },
  // his companion: slate-blue robe, cap, brown beard
  G2: { skin: '#a87a58', beard: '#4a3426', robe: '#5a6a86', wrap: '#ddd6c6', wrapStyle: 'cap', trousers: '#3a4250' },
};
// the four men by the corner bench
const LQ = [
  { skin: '#b4865f', beard: '#3a2c20', robe: '#a8803e', wrap: '#ece4d2', wrapStyle: 'turban', trousers: '#5a4430' },
  { skin: '#bf9070', beard: '#6a5a4a', robe: '#7a5a7e', robe2: '#d8ccb0', cloak: true, wrap: '#f4eee0', wrapStyle: 'cap', trousers: '#46384a' },
  { skin: '#a87a58', beard: '#241a14', robe: '#d8ccb4', wrap: '#fbf8f0', wrapStyle: 'ghutra', trousers: '#6a5a48' },
  { skin: '#b88a66', beard: '#8a8378', robe: '#8a6a50', wrap: '#e4dccb', wrapStyle: 'turban', trousers: '#4a3a2c' },
];
const PASS = [
  { skin: '#b88a66', beard: '#3a2c22', robe: '#9c8a70', wrap: '#e8e0d0', wrapStyle: 'turban', trousers: '#5a4a3c', bundle: '#6e5a44' },
  { skin: '#b4865f', beard: '#2c241e', robe: '#8a9a6a', wrap: '#ddd6c6', wrapStyle: 'cap', trousers: '#4a5040' },
  { skin: '#bf9070', beard: '#3c3026', robe: '#8a7a60', wrap: '#e9e2d2', wrapStyle: 'ghutra', trousers: '#54463a' },
];

// ------------------------------------------------------------------ time of day
const BASEP = { top: '#3f72b6', mid: '#8fb4da', low: '#ecdcc0', hor: '#f6e2b8', sunA: 1, sunX: 0.8, sunH: 560, cloudA: 0.72, cw: 0.12,
  grade: '#fff0d8', gradeA: 0.1, rim: '#ffe2b0', rimA: 0.6, key: '#fff2d8', keyA: 0.18, dir: 1, hazeC: '#eadcc4', hazeA: 0.3, dust: 0.18,
  shadowA: 0.42, glowC: '#ffe0a8', glowA: 0.07, shadowL: 1.0, star: 0, night: 0 };
const T_ = (o) => ({ ...BASEP, ...o });
const TOD = {
  morning: T_({ top: '#4a7cba', mid: '#9dbcdc', low: '#f0dcbc', hor: '#f8dcb0', dir: -1, rim: '#ffe6bc', grade: '#fff2e0' }),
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
  return K.palAt(t, [[0, TOD.morning], [22, TOD.morning], [32, TOD.after], [50.6, TOD.after], [51.4, TOD.golden], [58, TOD.sunset], [66, TOD.dusk]]);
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
// the lane (world X -2400 .. 3000): houses, shop fronts, the corner wall with its bench, the weaver's stall, the date shop,
// the low wall of the palm garden
const RW = { X0: -2400, X1: 3000, top: 760 };
const HOUSES = [
  [-2400, 300, 262, 'house'], [-2100, 360, 300, 'house'], [-1740, 480, 236, 'corner'], [-1260, 280, 322, 'house'],
  [-980, 260, 272, 'shop'], [-720, 300, 300, 'house'], [-420, 330, 300, 'stall'], [-90, 250, 330, 'house'],
  [160, 400, 312, 'dates'], [560, 300, 290, 'house'], [860, 262, 332, 'house'], [1120, 340, 282, 'shop'],
  [1460, 220, 300, 'house'], [1680, 1320, 150, 'garden'],
];
const SHOPS = [];      // {X0, X1, i, kind} shop openings (world): awning (+ goods) drawn per frame
const STALL = {};      // the weaver's stall opening (world)
const BENCH = { X0: -1660, X1: -1380, h: 46 };
const CORNER = { X0: -1740, X1: -1260, h: 236 };
function basketShape(x, cx, by, r, h, col) {
  // a woven basket seen from the side (painted once): body, rows, rim
  x.fillStyle = col; x.beginPath(); x.moveTo(cx - r, by - h); x.lineTo(cx + r, by - h); x.lineTo(cx + r * 0.78, by); x.lineTo(cx - r * 0.78, by); x.closePath(); x.fill();
  x.strokeStyle = K.rgba('#4a3014', 0.35); x.lineWidth = Math.max(1, r * 0.07);
  for (let k = 1; k < 4; k++) { const yy = by - h + (k * h) / 4, w2 = K.lerp(r, r * 0.78, k / 4); x.beginPath(); x.moveTo(cx - w2, yy); x.lineTo(cx + w2, yy); x.stroke(); }
  x.fillStyle = K.shade(col, -0.25); x.beginPath(); x.ellipse(cx, by - h, r, r * 0.22, 0, 0, K.TAU); x.fill();
}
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
    } else if (kind === 'shop' || kind === 'stall' || kind === 'dates') {
      const o0 = x0 + bw * 0.16, o1 = x0 + bw * 0.84;
      SHOPS.push({ X0: X + bw * 0.12, X1: X + bw * 0.88, i, kind });
      if (kind === 'stall') Object.assign(STALL, { o0: X + bw * 0.16, o1: X + bw * 0.84, X0: X, X1: X + bw });
      x.fillStyle = '#2e1e12'; x.fillRect(o0, -150, o1 - o0, 150);
      const ig = x.createLinearGradient(0, -150, 0, 0); ig.addColorStop(0, 'rgba(90,60,36,0.0)'); ig.addColorStop(1, 'rgba(90,60,36,0.5)'); x.fillStyle = ig; x.fillRect(o0, -150, o1 - o0, 150);
      x.fillStyle = '#6a4a2e'; for (const yy of [-112, -70]) x.fillRect(o0 + 6, yy, o1 - o0 - 12, 6);
      if (kind === 'stall') {
        // the weaver's baskets on the shelves (hidden when his blind is down)
        for (let k = 0; k < 7; k++) { const px = o0 + 22 + k * ((o1 - o0 - 44) / 6), yy = k % 2 ? -112 : -70; basketShape(x, px, yy, 14 + (k % 3) * 2, 18 + (k % 2) * 6, ['#c89a58', '#b08446', '#d8ac6a'][k % 3]); }
        for (let k = 0; k < 4; k++) basketShape(x, o0 + 30 + k * ((o1 - o0 - 60) / 3), -2, 20, 30, ['#c4964e', '#d8ac6a'][k % 2]);
      } else if (kind === 'dates') {
        // sacks and jars of the date shop
        for (let k = 0; k < 8; k++) { const px = o0 + 18 + k * ((o1 - o0 - 36) / 7), yy = k % 2 ? -112 : -70; x.fillStyle = ['#7a4a26', '#a8703e', '#5a3018'][k % 3]; x.beginPath(); x.ellipse(px, yy - 12, 11, 14, 0, 0, K.TAU); x.fill(); x.fillStyle = '#c8a878'; x.fillRect(px - 8, yy - 27, 16, 5); }
      } else {
        for (let k = 0; k < 9; k++) { const px = o0 + 16 + k * ((o1 - o0 - 32) / 8), yy = k % 2 ? -112 : -70; x.fillStyle = ['#a0603a', '#8a5a3a', '#b07a4a'][k % 3]; x.beginPath(); x.ellipse(px, yy - 12, 9, 13, 0, 0, K.TAU); x.fill(); x.fillRect(px - 4, yy - 30, 8, 8); }
      }
      x.fillStyle = '#5a3a22'; x.fillRect(o0 - 10, -162, o1 - o0 + 20, 14);
    } else if (kind === 'corner') {
      const b0 = L(BENCH.X0), b1 = L(BENCH.X1);
      x.fillStyle = K.shade(col, -0.1); x.beginPath(); x.roundRect(b0, -BENCH.h, b1 - b0, BENCH.h, [6, 6, 0, 0]); x.fill();
      x.fillStyle = K.shade(col, 0.1); x.fillRect(b0, -BENCH.h, b1 - b0, 6);
      x.fillStyle = 'rgba(40,20,8,0.22)'; x.fillRect(b0, -8, b1 - b0, 8);
      const nx = L(-1350); x.fillStyle = K.shade(col, -0.32); x.beginPath(); x.moveTo(nx - 18, -130); x.lineTo(nx - 18, -160); x.arc(nx, -160, 18, Math.PI, 0); x.lineTo(nx + 18, -130); x.closePath(); x.fill();
      x.fillStyle = '#8a5a34'; x.beginPath(); x.ellipse(nx, -136, 11, 5, 0, 0, K.TAU); x.fill(); x.beginPath(); x.ellipse(nx, -146, 8, 10, 0, 0, K.TAU); x.fill();
    } else if (kind === 'garden') {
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
// a woven basket drawn per frame (x, y = bottom centre; r = half width; h = height; rows = visible weave rows)
function wovenBasket(ctx, x, y, r, h, col = '#c89a58', rows = 0) {
  const top = y - h, rb = r * 0.8;
  ctx.save(); ctx.globalAlpha *= 0.35; ctx.drawImage(K.glowSprite('#1a0e06'), x - r * 1.3, y - r * 0.12, r * 2.6, r * 0.3); ctx.restore();
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x - r, top); ctx.lineTo(x + r, top); ctx.lineTo(x + rb, y); ctx.lineTo(x - rb, y); ctx.closePath(); ctx.fill();
  const nr = rows || Math.max(3, Math.round(h / (r * 0.16)));
  ctx.save(); ctx.beginPath(); ctx.moveTo(x - r, top); ctx.lineTo(x + r, top); ctx.lineTo(x + rb, y); ctx.lineTo(x - rb, y); ctx.closePath(); ctx.clip();
  for (let k = 0; k < nr; k++) {
    const y0 = top + (k * h) / nr, y1 = top + ((k + 1) * h) / nr, wr = K.lerp(r, rb, (k + 0.5) / nr), nseg = 9;
    for (let j = 0; j < nseg; j++) {
      const xa = x - wr + (j * 2 * wr) / nseg, xb = xa + (2 * wr) / nseg;
      ctx.fillStyle = (j + k) % 2 ? K.shade(col, -0.16) : K.shade(col, 0.1);
      ctx.beginPath(); ctx.ellipse((xa + xb) / 2, (y0 + y1) / 2, (xb - xa) * 0.5, (y1 - y0) * 0.46, 0, 0, K.TAU); ctx.fill();
    }
  }
  const g = ctx.createLinearGradient(x - r, 0, x + r, 0); g.addColorStop(0, 'rgba(30,16,6,0.32)'); g.addColorStop(0.4, 'rgba(30,16,6,0)'); g.addColorStop(1, 'rgba(30,16,6,0.25)');
  ctx.fillStyle = g; ctx.fillRect(x - r, top, 2 * r, h);
  ctx.restore();
  ctx.fillStyle = K.shade(col, -0.35); ctx.beginPath(); ctx.ellipse(x, top, r, r * 0.2, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.shade(col, 0.18); ctx.lineWidth = Math.max(1.2, r * 0.07); ctx.beginPath(); ctx.ellipse(x, top, r, r * 0.2, 0, Math.PI * 0.05, Math.PI * 0.95); ctx.stroke();
}
// the weaver's reed blind over his stall opening: u = 0 rolled up .. 1 down
const blindEdge = (u) => FB - 150 + u * 138;
function stallBlind(ctx, cam, t, u) {
  const z = cam.z, [x0, yT] = K.proj(cam, STALL.o0 - 6, FB - 156, 1), [x1] = K.proj(cam, STALL.o1 + 6, 0, 1), yE = K.proj(cam, 0, blindEdge(u), 1)[1];
  if (x1 < -40 || x0 > W + 40) return;
  const wv = (xx) => 2.5 * z * Math.sin(xx * 0.02 / z + t * 1.7) * u;
  if (u > 0.01) {
    ctx.fillStyle = '#c8a870'; ctx.beginPath(); ctx.moveTo(x0, yT);
    ctx.lineTo(x1, yT); for (let xx = x1; xx >= x0 - 1; xx -= 8) ctx.lineTo(xx, yE + wv(xx)); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.clip();
    ctx.strokeStyle = 'rgba(110,80,40,0.45)'; ctx.lineWidth = Math.max(1, 1.4 * z);
    for (let yy = yT + 5 * z; yy < yE + 4 * z; yy += 6 * z) { ctx.beginPath(); ctx.moveTo(x0, yy); ctx.lineTo(x1, yy + wv(x1) * 0.3); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(90,60,30,0.6)'; ctx.lineWidth = Math.max(1.2, 2.2 * z);
    for (const f of [0.22, 0.5, 0.78]) { const xx = K.lerp(x0, x1, f); ctx.beginPath(); ctx.moveTo(xx, yT); ctx.lineTo(xx, yE + wv(xx)); ctx.stroke(); }
    const sh = ctx.createLinearGradient(0, yT, 0, yE); sh.addColorStop(0, 'rgba(255,240,200,0.12)'); sh.addColorStop(1, 'rgba(60,36,14,0.25)');
    ctx.fillStyle = sh; ctx.fillRect(x0, yT, x1 - x0, yE - yT + 6 * z);
    ctx.restore();
    ctx.fillStyle = '#8a6a40'; ctx.beginPath(); ctx.roundRect(x0 - 2 * z, yE + wv(x0) - 3 * z, x1 - x0 + 4 * z, 6 * z, 3 * z); ctx.fill();
  }
  // the rolled top of the blind
  const ry = yT - 4 * z, rr = (7 + 7 * (1 - u)) * z;
  ctx.fillStyle = '#a88850'; ctx.beginPath(); ctx.roundRect(x0 - 4 * z, ry - rr / 2, x1 - x0 + 8 * z, rr, rr / 2); ctx.fill();
  ctx.strokeStyle = 'rgba(70,46,20,0.5)'; ctx.lineWidth = Math.max(1, 1.2 * z);
  for (let k = 1; k < 3; k++) { ctx.beginPath(); ctx.moveTo(x0, ry - rr / 2 + (k * rr) / 3); ctx.lineTo(x1, ry - rr / 2 + (k * rr) / 3); ctx.stroke(); }
}
// a sample basket hanging on a peg beside the stall (the sign of a basket maker), swinging in the wind
function stallSign(ctx, cam, t) {
  const z = cam.z, [px, py] = K.proj(cam, STALL.o1 + 22, FB - 168, 1);
  if (px < -80 || px > W + 80) return;
  const a = 0.07 * Math.sin(t * 1.5) + 0.03 * Math.sin(t * 3.1), L = 34 * z;
  ctx.fillStyle = '#4a3420'; ctx.fillRect(px - 3 * z, py - 3 * z, 12 * z, 5 * z);
  const ex = px + Math.sin(a) * L, ey = py + Math.cos(a) * L;
  ctx.strokeStyle = '#4a3420'; ctx.lineWidth = Math.max(1, 1.6 * z); ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(ex, ey); ctx.stroke();
  ctx.save(); ctx.translate(ex, ey); ctx.rotate(a); wovenBasket(ctx, 0, 44 * z, 22 * z, 38 * z, '#d0a060', 5); ctx.restore();
}
// the date seller's counter (a tall wooden counter before his shop): heaps of dates in open sacks, a cloth bag, a scoop
const CT = { X0: 392, X1: 562, Y: 274, h: 172 };
function dateHeap(ctx, x, y, r, col) {
  ctx.fillStyle = '#b89a6a'; ctx.beginPath(); ctx.moveTo(x - r * 1.05, y); ctx.quadraticCurveTo(x - r * 1.2, y - r * 0.9, x - r * 0.95, y - r * 0.75);
  ctx.lineTo(x + r * 0.95, y - r * 0.75); ctx.quadraticCurveTo(x + r * 1.2, y - r * 0.9, x + r * 1.05, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, y - r * 0.75, r * 0.95, r * 0.5, 0, Math.PI, 0); ctx.fill();
  ctx.fillStyle = K.rgba('#ffd8a0', 0.3); for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.ellipse(x - r * 0.6 + k * r * 0.24, y - r * 0.85 - (k % 2) * r * 0.12, r * 0.09, r * 0.05, 0.4, 0, K.TAU); ctx.fill(); }
  ctx.strokeStyle = K.rgba('#7a5a30', 0.6); ctx.lineWidth = Math.max(1, r * 0.08); ctx.beginPath(); ctx.ellipse(x, y - r * 0.75, r * 0.98, r * 0.16, 0, 0, Math.PI); ctx.stroke();
}
const BAG = { X: 408 };
function counter(ctx, cam, t, o = {}) {
  const z = cam.z, [x0, yb] = K.proj(cam, CT.X0, CT.Y, 1), [x1] = K.proj(cam, CT.X1, CT.Y, 1), yt = K.proj(cam, 0, CT.Y - CT.h, 1)[1];
  if (x1 < -60 || x0 > W + 60) return;
  ctx.save(); ctx.globalAlpha = 0.4; ctx.drawImage(K.glowSprite('#1a0e06'), x0 - 20 * z, yb - 12 * z, x1 - x0 + 40 * z, 26 * z); ctx.restore();
  // heaps on the top (behind the front board)
  dateHeap(ctx, K.proj(cam, 452, 0, 1)[0], yt + 2 * z, 26 * z, '#5a2412');
  dateHeap(ctx, K.proj(cam, 505, 0, 1)[0], yt, 24 * z, '#b07a34');
  dateHeap(ctx, K.proj(cam, 548, 0, 1)[0], yt + 2 * z, 20 * z, '#6a3018');
  // the cloth bag being filled (o.bag 0..1)
  const bg = o.bag ?? 0, [bx] = K.proj(cam, BAG.X, 0, 1), bh = (16 + 18 * bg) * z, bw = 15 * z;
  if (bg > 0.01) {
    ctx.fillStyle = '#e6d8b8'; ctx.beginPath(); ctx.moveTo(bx - bw, yt + 1 * z); ctx.quadraticCurveTo(bx - bw * 1.25, yt - bh * 0.6, bx - bw * 0.55, yt - bh);
    ctx.lineTo(bx + bw * 0.55, yt - bh); ctx.quadraticCurveTo(bx + bw * 1.25, yt - bh * 0.6, bx + bw, yt + 1 * z); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#5a2412'; ctx.beginPath(); ctx.ellipse(bx, yt - bh, bw * 0.55, bw * 0.18, 0, 0, K.TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(120,90,50,0.5)'; ctx.lineWidth = Math.max(1, 1.3 * z); ctx.beginPath(); ctx.moveTo(bx - bw * 0.7, yt - bh * 0.35); ctx.lineTo(bx + bw * 0.7, yt - bh * 0.35); ctx.stroke();
  }
  // the scoop lying on the counter when it is not in his hand
  if (!o.scoopInHand) { const [sx] = K.proj(cam, 478, 0, 1); scoop(ctx, sx, yt - 3 * z, 12 * z, 0.15); }
  // the front board
  const g = ctx.createLinearGradient(0, yt, 0, yb); g.addColorStop(0, '#8a6440'); g.addColorStop(1, '#5e4028');
  ctx.fillStyle = g; ctx.fillRect(x0, yt, x1 - x0, yb - yt);
  ctx.strokeStyle = 'rgba(30,16,6,0.35)'; ctx.lineWidth = Math.max(1, 1.6 * z);
  for (let k = 1; k < 5; k++) { const xx = K.lerp(x0, x1, k / 5); ctx.beginPath(); ctx.moveTo(xx, yt + 10 * z); ctx.lineTo(xx, yb); ctx.stroke(); }
  ctx.fillStyle = '#a07a4e'; ctx.fillRect(x0 - 6 * z, yt - 2 * z, x1 - x0 + 12 * z, 10 * z);
  ctx.fillStyle = 'rgba(255,236,200,0.2)'; ctx.fillRect(x0 - 6 * z, yt - 2 * z, x1 - x0 + 12 * z, 3 * z);
  // a small woven tray of dates on the front edge
  basket(ctx, K.lerp(x0, x1, 0.72), yb - 52 * z, 18 * z, '#6a3018');
}
function scoop(ctx, x, y, r, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = '#c89a40'; ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.55, 0, 0, Math.PI); ctx.fill();
  ctx.fillStyle = '#e8c070'; ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.22, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = '#7a5a2a'; ctx.lineWidth = Math.max(1.5, r * 0.22); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(r * 0.9, -r * 0.05); ctx.lineTo(r * 1.9, -r * 0.4); ctx.stroke();
  ctx.restore();
}
// the big water jar on the corner bench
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
function benchDoves(ctx, cam, t) {
  const yb = FB - BENCH.h + 4;
  for (let i = 0; i < 2; i++) {
    const X = i ? -1420 - 30 * Math.sin(t * 0.4) : -1600 + ((t * 22) % 160), [x, y, z] = K.proj(cam, X, yb, 1), s = 28 * z, pk = Math.pow(Math.max(0, Math.sin(t * 3.1 + i * 1.9)), 4);
    if (x < -60 || x > W + 60) continue;
    dove(ctx, x, y, s, i ? -1 : 1, pk, false, t, i);
  }
}
// a dove pecking before the closed stall, another landing on its counter edge (neutral shot)
function stallDoves(ctx, cam, t) {
  const X = -330 + 26 * Math.sin(t * 0.35), [x, y, z] = K.proj(cam, X, GY - 22, 1);
  dove(ctx, x, y, 30 * z, Math.cos(t * 0.35) > 0 ? 1 : -1, Math.pow(Math.max(0, Math.sin(t * 3.3)), 4), false, t, 0);
  const land = K.clamp((t - 15.3) / 2.2), X2 = -180 + (1 - land) * 260, Y2 = FB + 24 - (1 - land) * 200;
  if (t > 15.3) { const [x2, y2, z2] = K.proj(cam, X2, Y2, 1); dove(ctx, x2, y2, 28 * z2, -1, land < 1 ? 0 : Math.pow(Math.max(0, Math.sin(t * 2.7 + 1)), 4), land < 1, t, 1); }
}
function flyingDoves(ctx, cam, t, t0) {
  for (let i = 0; i < 5; i++) {
    const u = t - t0 - i * 0.18; if (u < 0 || u > 3.6) continue;
    const X = cam.x + 700 - u * 420 - i * 40, Yw = FB - 220 - u * 70 - 30 * Math.sin(u * 3 + i) - (i % 2) * 40;
    const [x, y, z] = K.proj(cam, X, Yw, 1);
    dove(ctx, x, y, 26 * z, -1, 0, true, t, i);
  }
}
// the water channel along the palm garden
const CH = { X0: 1690, X1: 3000, y0: 250, y1: 330 };
function channel(ctx, cam, t, P) {
  const z = cam.z, [x0, ya] = K.proj(cam, CH.X0, CH.y0, 1), [x1, yb] = K.proj(cam, CH.X1, CH.y1, 1);
  if (x1 < 0 || x0 > W) return;
  const g = ctx.createLinearGradient(0, ya, 0, yb); g.addColorStop(0, K.mix(P.low, '#5a7a8a', 0.5)); g.addColorStop(0.5, K.mix(P.mid, '#3e6a7a', 0.5)); g.addColorStop(1, K.mix(P.top, '#2a4a5a', 0.4));
  ctx.fillStyle = g; ctx.fillRect(Math.max(0, x0), ya, Math.min(W, x1) - Math.max(0, x0), yb - ya);
  ctx.save(); ctx.beginPath(); ctx.rect(x0, ya, x1 - x0, yb - ya); ctx.clip();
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
  for (const [Yw, sd] of [[CH.y0, 0], [CH.y1, 1]]) {
    for (let i = 0; i < 70; i++) {
      const X = CH.X0 + i * 19 + 8 * K.rnd(i, 410 + sd), [sx, sy] = K.proj(cam, X, Yw, 1), r = (8 + 5 * K.rnd(i, 412 + sd)) * z;
      if (sx < -30 || sx > W + 30) continue;
      ctx.fillStyle = K.shade('#a89070', (K.rnd(i, 414 + sd) - 0.5) * 0.3); ctx.beginPath(); ctx.ellipse(sx, sy, r * 1.2, r * 0.6, 0, 0, K.TAU); ctx.fill();
      ctx.fillStyle = 'rgba(255,240,210,0.22)'; ctx.beginPath(); ctx.ellipse(sx - r * 0.2, sy - r * 0.2, r * 0.6, r * 0.22, 0, 0, K.TAU); ctx.fill();
    }
  }
}
// the weaver's corner of the palm garden: a reed mat, a pile of palm leaves, the finished baskets
const WV = { X: 2300, Y: GY + 40 };
function grove(ctx, cam, t, P) {
  const z = cam.z;
  // the reed mat
  const [m0, my] = K.proj(cam, WV.X - 150, WV.Y + 4, 1), [m1] = K.proj(cam, WV.X + 130, WV.Y + 4, 1);
  if (m1 < -200 || m0 > W + 200) return;
  ctx.fillStyle = '#b8955a'; ctx.beginPath(); ctx.ellipse((m0 + m1) / 2, my, (m1 - m0) / 2, 14 * z, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.rgba('#6a4a24', 0.35); ctx.lineWidth = Math.max(1, 1.4 * z);
  for (let k = 1; k < 6; k++) { ctx.beginPath(); ctx.ellipse((m0 + m1) / 2, my, ((m1 - m0) / 2) * (k / 6), 14 * z * (k / 6), 0, 0, K.TAU); ctx.stroke(); }
  // the pile of palm leaves behind him (strips fanning out)
  const [px, py] = K.proj(cam, WV.X + 92, WV.Y - 2, 1);
  for (let k = 0; k < 16; k++) {
    const a = -Math.PI + 0.25 + (k / 15) * (Math.PI - 0.5), L = (70 + 30 * K.rnd(k, 7)) * z, sw = 0.03 * Math.sin(t * 1.3 + k);
    ctx.strokeStyle = K.shade(k % 3 ? '#9aa64a' : '#c8b45a', (K.rnd(k, 8) - 0.5) * 0.2); ctx.lineWidth = Math.max(1.5, 4 * z); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(px, py); ctx.quadraticCurveTo(px + Math.cos(a + sw) * L * 0.5, py + Math.sin(a + sw) * L * 0.25 - 6 * z, px + Math.cos(a + sw) * L, py + Math.sin(a + sw) * L * 0.18); ctx.stroke();
  }
}
function finishedBaskets(ctx, cam, t) {
  const z = cam.z, [x, y] = K.proj(cam, WV.X - 215, WV.Y + 8, 1);
  if (x < -200 || x > W + 200) return;
  wovenBasket(ctx, x, y, 30 * z, 46 * z, '#c4964e', 6);
  wovenBasket(ctx, x + 6 * z, y - 40 * z, 26 * z, 38 * z, '#d8ac6a', 5);
  wovenBasket(ctx, x + 50 * z, y + 2 * z, 22 * z, 30 * z, '#b88a48', 4);
}
// the basket growing in his lap; the near hand passes the palm strip round its rim
const WEAVE_T0 = 34.0;
const weaveH = (t) => 0.05 + 0.07 * K.clamp((t - WEAVE_T0) / 10.5);
function lapBasket(ctx, a) {
  const s = a.s, f = Math.sign(a.facing) || 1, hb = weaveH(CUR_T), cx = a.sx + f * 0.22 * s, by = a.sy - 0.055 * s;
  wovenBasket(ctx, cx, by, 0.085 * s, hb * s, '#c89a58', Math.max(3, Math.round(hb / 0.012)));
  // the strip in his hand, running to the rim
  const hn = a.pose._hands?.[1];
  if (hn) {
    const [hx, hy] = scr(a, hn), rimY = by - hb * s;
    ctx.strokeStyle = '#a8b04e'; ctx.lineWidth = Math.max(1.5, 0.008 * s); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(hx, hy); ctx.quadraticCurveTo((hx + cx) / 2, Math.min(hy, rimY) - 0.03 * s, cx + f * 0.03 * s, rimY + 0.005 * s); ctx.stroke();
    ctx.strokeStyle = '#c8b45a'; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.quadraticCurveTo(hx - f * 0.08 * s, hy - 0.06 * s, hx - f * 0.16 * s, hy - 0.01 * s); ctx.stroke();
  }
}
// palm trunks near the lens in the garden (soft, dark), for depth
function gardenFront(ctx, cam, t, P) {
  const z = cam.z;
  for (const [X, ph] of [[2040, 0.3], [2540, 1.9]]) {
    const [x, y] = K.proj(cam, X, GY + 150, 1);
    if (x < -200 || x > W + 200) continue;
    const w = 46 * z, lean = 30 * z * Math.sin(ph);
    ctx.fillStyle = K.mix('#5a4630', '#1a1a2a', P.night * 0.7);
    ctx.beginPath(); ctx.moveTo(x - w / 2, y + 40); ctx.quadraticCurveTo(x - w / 2 + lean * 0.4, y - 900 * z, x - w * 0.4 + lean, -50); ctx.lineTo(x + w * 0.4 + lean, -50);
    ctx.quadraticCurveTo(x + w / 2 + lean * 0.4, y - 900 * z, x + w / 2, y + 40); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = Math.max(1.5, 3 * z);
    for (let k = 0; k < 30; k++) { const yy = y - k * 40 * z; if (yy < -40) break; const xx = x + lean * ((y - yy) / (y + 50)); ctx.beginPath(); ctx.moveTo(xx - w / 2, yy); ctx.lineTo(xx + w / 2, yy - 10 * z); ctx.stroke(); }
  }
  // dappled light moving on the ground (palm-leaf shade)
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 10; i++) {
    const X = 2120 + i * 52 + 18 * Math.sin(t * 0.5 + i * 1.7), Yw = GY + 30 + (i % 4) * 22, [x, y] = K.proj(cam, X, Yw, 1);
    ctx.globalAlpha = 0.07 + 0.04 * Math.sin(t * 0.9 + i); ctx.drawImage(K.glowSprite('#fff0c8'), x - 40 * z, y - 8 * z, 80 * z, 16 * z);
  }
  ctx.restore();
}
// the stack of new baskets he carries home (on his far shoulder, held by the far hand)
function carriedStack(ctx, a) {
  const s = a.s, f = Math.sign(a.facing) || 1, x = a.sx + f * 0.0 * s, y = a.sy - 0.9 * s;
  for (let k = 0; k < 3; k++) wovenBasket(ctx, x - f * 0.01 * s * k, y - k * 0.085 * s, 0.07 * s - k * 0.004 * s, 0.095 * s, ['#c4964e', '#d8ac6a', '#b88a48'][k], 4);
}
// the stack he set down by his stall (dusk)
function droppedStack(ctx, cam, t) {
  const z = cam.z, [x, y] = K.proj(cam, -48, GY - 2, 1);
  for (let k = 0; k < 3; k++) wovenBasket(ctx, x - k * 2 * z, y - k * 0.085 * MH * z, (0.07 - k * 0.004) * MH * z, 0.095 * MH * z, ['#c4964e', '#d8ac6a', '#b88a48'][k], 4);
}

// ------------------------------------------------------------------ the set
function townSet(ctx, cam, t, P, items, o = {}) {
  CUR_T = t;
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
  const list = [...items];
  SHOPS.forEach((Sh, k) => {
    if (Sh.kind === 'shop') list.push({ Y: FB + 22, f: () => goods(ctx, cam, t, Sh, k) });
    list.push({ Y: FB + 26.5, f: () => awning(ctx, cam, t, Sh, k) });
  });
  list.push({ Y: FB + 1, f: () => { stallBlind(ctx, cam, t, blindAt(t)); stallSign(ctx, cam, t); } });
  list.push({ Y: CT.Y, f: () => counter(ctx, cam, t, o.counter || counterState(t)) });
  list.push({ Y: FB - BENCH.h + 6, f: () => { jarCorner(ctx, cam, t); benchDoves(ctx, cam, t); } });
  list.push({ Y: CH.y0, f: () => channel(ctx, cam, t, P) });
  list.push({ Y: WV.Y - 1, f: () => grove(ctx, cam, t, P) });
  list.push({ Y: WV.Y + 8, f: () => finishedBaskets(ctx, cam, t) });
  if (o.doves) list.push({ Y: GY - 22, f: () => stallDoves(ctx, cam, t) });
  if (o.dropped) list.push({ Y: GY - 2, f: () => droppedStack(ctx, cam, t) });
  if (o.flyDoves != null) list.push({ Y: FB + 30, f: () => flyingDoves(ctx, cam, t, o.flyDoves) });
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  if (o.garden) gardenFront(ctx, cam, t, P);
  finish(ctx, cam, t, P);
  if (o.birds) birds(ctx, t, o.birds[0], o.birds[1], o.birds[2], o.birds[3], o.birds[4], o.birds[5] ?? 1);
}

// ------------------------------------------------------------------ story state of the props
// the blind: down 3.0 → 4.6 (morning), up again 59.8 → 61.2 (dusk)
function blindAt(t) { return io(t, 3.0, 4.6) * (1 - io(t, 59.8, 61.2)); }
function counterState(t) {
  // the bag fills while he scoops (24 → 28.6) and stays on the counter until he hands it over
  return { bag: t < 23.9 ? 0 : t > 51.0 ? 0 : 0.15 + 0.85 * K.clamp((t - 24.2) / 4.4), scoopInHand: (t > 23.8 && t < 45.2) };
}

// ------------------------------------------------------------------ the people
const V = 140;                                // walking speed (world px / s)
const YX0 = -95;                              // where the weaver stands at his stall (right of the opening)
// the basket weaver: closes his stall (2.6 → 5.6), walks up the lane (5.8 →), greets the date seller (8.5 → 9.45);
// in the palm garden he weaves (34 → 45); at golden hour he comes back with new baskets (51 →), greets, opens his stall
function weaver(t) {
  const a = { who: 'Y', X: YX0, Y: GY - 6, facing: -1, look: LK.Y };
  let hf = REST[0], hn = REST[1], lean = 0.02, head = 0.02 + breathe(t, 0.5);
  if (t >= 33.0 && t < 46.0) {
    // in the palm garden, sitting cross-legged, weaving
    a.X = WV.X; a.Y = WV.Y; a.facing = -1;
    const hb = weaveH(t), th = t * 2.7, lift = 0.02 * Math.abs(Math.sin(th * 2));
    const near = [0.22 + 0.075 * Math.cos(th), -0.055 - hb - 0.012 * Math.sin(th) - lift];
    const far = [0.16, -0.06 - hb * 0.9];
    a.pose = K.sitPose({ lean: 0.28 + 0.02 * Math.sin(th), hands: [far, near], headTilt: 0.2 + 0.015 * Math.sin(t * 0.8) });
    a.post = lapBasket;
    return a;
  }
  if (t >= 51.0) {
    // he comes back down the lane with a stack of new baskets on his shoulder
    const t1 = 51.0 + (920 - YX0) / 130;
    a.X = Math.max(YX0, 920 - 130 * (t - 51.0)); a.Y = GY - 4; a.facing = -1;
    if (t < 59.0) {
      a.pre = carriedStack;
      const p = K.walkPose(Math.min(t, t1) * 130 / MH, { lean: 0.05, swing: 0.25 });
      p.hands = [[0.01, -0.93], p.hands[1]];
      const g = pulse(t, 54.2, 54.45, 54.9, 55.15);
      if (g > 0) p.hands[1] = mixP(p.hands[1], WAVE, g);
      if (t >= t1) { a.pose = K.standPose({ lean: 0.02, hands: [[0.01, -0.93], REST[1]], headTilt: 0.02 }); return a; }
      a.pose = p; return a;
    }
    // he sets the stack down and raises his blind
    const dn = io(t, 59.0, 59.5) * (1 - io(t, 59.5, 59.8));
    const up = io(t, 59.8, 61.2);
    hf = mixP([0.13, -0.27], [0.17, -0.6], up); hn = mixP([0.15, -0.26], [0.19, -0.61], up);
    if (t < 59.8) { hf = mixP(REST[0], [0.1, -0.12], dn); hn = mixP(REST[1], [0.13, -0.12], dn); }
    lean = 0.4 * dn + 0.25 * (1 - up) * (t >= 59.8 ? 1 : 0);
    if (t > 61.3) { hf = mixP(hf, REST[0], io(t, 61.3, 61.8)); hn = mixP(hn, REST[1], io(t, 61.3, 61.8)); lean *= 1 - io(t, 61.3, 61.8); }
    a.pose = K.standPose({ lean, hands: [hf, hn], headTilt: head });
    return a;
  }
  if (t < 5.6) {
    // at his stall: hands up to the rolled blind, he pulls it down to the counter
    const reach = io(t, 2.6, 3.0), u = blindAt(t), hx = (YX0 - (STALL.o1 - 14)) / MH, ey = (blindEdge(u) - a.Y) / MH;
    const tgtF = [hx - 0.03, ey], tgtN = [hx + 0.02, ey + 0.01];
    hf = mixP(REST[0], tgtF, reach); hn = mixP(REST[1], tgtN, reach);
    lean = 0.42 * u * reach;
    if (t > 4.6) { const tie = Math.sin((t - 4.6) * 14) * 0.012 * (1 - io(t, 4.85, 5.0)); hn = [hn[0] + tie, hn[1]]; }
    // straightens, bends to pick up his bundle (rope and empty basket), which goes on his back
    const rel = io(t, 4.9, 5.15), pick = pulse(t, 5.1, 5.28, 5.36, 5.56);
    hf = mixP(hf, REST[0], rel); hn = mixP(hn, REST[1], rel); lean = lean * (1 - rel) + 0.4 * pick;
    hn = mixP(hn, [0.16, -0.1], pick);
    if (t > 5.34) a.look = { ...LK.Y, bundle: '#8a7254' };
    a.pose = K.standPose({ lean, hands: [hf, hn], headTilt: head + 0.05 * reach });
    return a;
  }
  // walking up the lane (to the right), the bundle on his back
  a.look = { ...LK.Y, bundle: '#8a7254' };
  a.facing = turn(t, 5.6, -1, 1, 0.25);
  const d = Math.max(0, t - 5.8) * V;
  a.X = YX0 + d; a.Y = GY;
  const p = K.walkPose(d / MH, { lean: 0.05 });
  const g = pulse(t, 8.5, 8.75, 9.2, 9.45);
  if (g > 0) { p.hands = [p.hands[0], mixP(p.hands[1], WAVE, g)]; p.headTilt = (p.headTilt || 0) - 0.04 * g; }
  if (t < 5.8) { a.pose = K.standPose({ lean: 0.02, hands: REST, headTilt: head }); return a; }
  a.pose = p;
  return a;
}
// the date seller (behind his counter)
const SX = 470, SY = 267;
function seller(t) {
  const a = { who: 'S', X: SX, Y: SY, facing: -1, look: LK.S, sc: 0.97 };
  let hf = [0.11, -0.5], hn = [0.17, -0.51], lean = 0.06, head = 0.05 + breathe(t, 1.1);
  const arrange = (k = 1) => { const u = 0.5 + 0.5 * Math.sin(t * 1.7); hn = mixP(hn, mixP([0.1, -0.5], [0.2, -0.52], u), k); hf = [0.08, -0.5 + 0.01 * Math.sin(t * 1.3)]; };
  if (t < 23.8) {
    arrange();
    // greets the weaver as he passes; welcomes the two men
    const g = pulse(t, 8.3, 8.6, 9.3, 9.6);
    hn = mixP(hn, WAVE, g); lean -= 0.05 * g; head -= 0.05 * g;
    const w = pulse(t, 14.7, 15.0, 15.6, 15.9);
    hn = mixP(hn, CHEST, w); head += 0.05 * w;
  } else if (t < 47.9) {
    // scooping dates into the bag; he looks up at their talk (27.4 → 28.4); he sets the scoop down (45.0 → 45.4) and raises
    // his palm (45.8 → 47.6), firm and calm
    const cyc = ((t - 23.8) % 1.5) / 1.5, arc = Math.sin(Math.PI * cyc);
    hn = mixP([0.1, -0.51], [0.2, -0.53], cyc < 0.5 ? cyc * 2 : 2 - cyc * 2); hn = [hn[0], hn[1] - 0.05 * arc];
    head += 0.05 - 0.09 * pulse(t, 27.4, 27.7, 28.2, 28.5) - 0.06 * pulse(t, 44.6, 44.9, 45.0, 45.3);
    const down = io(t, 45.0, 45.4), palm = io(t, 45.8, 46.2) * (1 - io(t, 47.6, 47.95));
    hn = mixP(hn, [0.16, -0.49], down);
    lean += 0.04 * pulse(t, 45.0, 45.2, 45.3, 45.5) - 0.06 * palm;
    hn = mixP(hn, PALM, palm); hf = mixP(hf, REST[0], palm);
    head -= 0.04 * palm;
    a.scoop = t < 45.25;
  } else if (t < 51.2) {
    // he comes out from behind his counter to the man in rust: a hand on his shoulder
    const w1 = K.clamp((t - 47.95) / 0.55), w2 = K.clamp((t - 48.6) / 0.6);
    a.X = K.lerp(SX, 372, K.ease.inOutSine(w1)); a.X = K.lerp(a.X, 262, K.ease.inOutSine(w2)); a.Y = K.lerp(SY, 291, K.ease.inOutSine(w2)); a.sc = K.lerp(0.97, 1, w2);
    if (t < 49.2) { const d = (t - 47.95) * 150; a.pose = K.walkPose(d / MH, { lean: 0.04 }); return a; }
    const sh = io(t, 49.3, 49.7) * (1 - io(t, 50.6, 51.0)), pat = 0.012 * Math.sin((t - 49.7) * 9) * pulse(t, 49.7, 49.8, 50.3, 50.5);
    const tgt = toLocal(a, G1X + 6, GY - 0.78 * MH);
    hn = mixP(REST[1], [tgt[0], tgt[1] + pat], sh); hf = REST[0]; lean = 0.03 * sh; head = 0.06 + breathe(t, 1.1);
  } else {
    // golden hour: back at his counter; he greets the weaver coming home
    arrange();
    const g = pulse(t, 54.0, 54.3, 55.1, 55.4);
    hn = mixP(hn, WAVE, g); lean -= 0.05 * g; head -= 0.05 * g;
  }
  a.pose = K.standPose({ lean, hands: [hf, hn], headTilt: head });
  if (a.scoop) a.post = (ctx, aa) => { const h = aa.pose._hands?.[1]; if (h) { const [x, y] = scr(aa, h); scoop(ctx, x + aa.facing * 0.03 * aa.s, y + 0.01 * aa.s, 0.032 * aa.s, aa.facing > 0 ? 0.2 : Math.PI - 0.2); } };
  return a;
}
// the man who speaks ill (rust) and his companion (slate): they come up the lane (11.6 → 15.07) to the date shop
const G1X = 200, G2X = 322;
function speaker(t) {
  const a = { who: 'G1', X: G1X, Y: GY, facing: 1, look: LK.G1 };
  if (t < 15.07) { a.X = -320 + 150 * (t - 11.6); return walk(a, 150 * Math.max(0, t - 11.6)); }
  let hf = REST[0], hn = REST[1], lean = 0.03, head = 0.03 + breathe(t, 0.7);
  // c3: he whispers behind his hand, turns and points at the closed stall, turns back, a dismissive flick
  const wh = pulse(t, 24.0, 24.35, 25.3, 25.6);
  hf = mixP(hf, MOUTH, wh); lean += 0.07 * wh; head += 0.05 * wh;
  let f = turn(t, 25.6, 1, -1, 0.3);
  if (t > 27.3) f = turn(t, 27.3, -1, 1, 0.3);
  const pt = pulse(t, 25.85, 26.15, 27.0, 27.3);
  hn = mixP(hn, [POINT[0], POINT[1] + 0.012 * Math.sin(t * 11)], pt); lean += 0.05 * pt;
  const fl = pulse(t, 27.75, 27.95, 28.6, 28.9);
  hn = mixP(hn, mixP([0.06, -0.7], [0.27, -0.52], io(t, 27.95, 28.25)), fl); head -= 0.06 * fl;
  // the talk again (44.5 →): an open hand, the point at the stall, the flick ... stopped by the seller's raised palm
  const tk = pulse(t, 44.5, 44.75, 45.0, 45.2);
  hn = mixP(hn, [0.22, -0.62 + 0.01 * Math.sin(t * 9)], tk); lean += 0.03 * tk;
  if (t > 45.2) f = turn(t, 45.2, 1, -1, 0.25);
  if (t > 45.85) f = turn(t, 45.85, -1, 1, 0.25);
  const p2 = pulse(t, 45.4, 45.55, 45.7, 45.85);
  hn = mixP(hn, POINT, p2);
  // the flick starts ... and freezes half-way when he sees the raised palm; the hand comes down, the head goes down
  const fz = io(t, 46.1, 46.35) * (1 - io(t, 46.8, 47.6));
  hn = mixP(hn, [0.2, -0.6], fz); head -= 0.05 * fz * (1 - io(t, 46.4, 46.6));
  head += 0.13 * io(t, 47.2, 47.8) * (1 - 0.5 * io(t, 51.0, 52.0)); lean += 0.03 * io(t, 47.2, 47.8);
  // the seller's hand on his shoulder: his hand goes to his chest
  const ch = io(t, 49.6, 50.2) * (1 - io(t, 51.3, 51.8));
  hn = mixP(hn, CHEST, ch);
  a.facing = f;
  a.pose = K.standPose({ lean, hands: [hf, hn], headTilt: head });
  return a;
}
function companion(t) {
  const a = { who: 'G2', X: G2X, Y: GY + 14, facing: -1, look: LK.G2 };
  if (t < 15.07) { a.X = -198 + 150 * (t - 11.6); a.facing = 1; return walk(a, 150 * Math.max(0, t - 11.6)); }
  let f = turn(t, 15.1, 1, -1, 0.3);
  let hf = REST[0], hn = REST[1], lean = 0.02, head = 0.03 + breathe(t, 2.1);
  // he laughs (c3, and again 44.7 → 46.7): a hand on his belly, the chin up, the shoulders shaking
  const lg = io(t, 24.7, 25.0) * (1 - io(t, 28.7, 29.1)) + io(t, 44.7, 44.95) * (1 - io(t, 46.5, 46.9));
  const shake = Math.sin(t * 21) * (0.5 + 0.5 * Math.sin(t * 3.3));
  hn = mixP(hn, [0.075, -0.57], lg); hf = mixP(hf, [0.05, -0.6], lg * 0.7); lean += (-0.035 + 0.014 * shake) * lg; head += (-0.08 + 0.025 * shake) * lg;
  // he turns round to see the seller's palm, then back to the man in rust when the seller comes to him
  if (t > 46.6) f = turn(t, 46.6, -1, 1, 0.3);
  if (t > 48.9) f = turn(t, 48.9, 1, -1, 0.3);
  head += 0.08 * io(t, 47.0, 47.5) * (1 - io(t, 51.2, 52)) + 0.05 * pulse(t, 50.0, 50.2, 50.3, 50.5);
  a.facing = f;
  a.pose = K.standPose({ lean, hands: [hf, hn], headTilt: head });
  return a;
}
// the four men by the corner bench: two facing two, turned towards each other
const QP = [[-1630, GY - 10, 1], [-1562, GY + 12, 1], [-1452, GY - 6, -1], [-1386, GY + 14, -1]];
function quartet(t) {
  return QP.map(([X, Y, f], i) => {
    let hf = REST[0], hn = REST[1], lean = 0.02 + 0.01 * Math.sin(t * 0.6 + i), head = 0.04 + breathe(t, i * 1.3);
    // «قالوا: الله ورسوله أعلم»: they bow their heads a little to one another, a hand on the chest, nods in turn
    const o = (i % 2) * 0.3 + (f > 0 ? 0 : 0.15);
    const nod = pulse(t, 20.2 + o, 20.4 + o, 20.5 + o, 20.75 + o) + pulse(t, 21.4 + o, 21.6 + o, 21.7 + o, 21.95 + o) + pulse(t, 22.6 + o, 22.8 + o, 22.9 + o, 23.15 + o);
    head += 0.1 * nod; lean += 0.05 * io(t, 20.1, 20.6) * (1 - io(t, 23.0, 23.6));
    if (i === 0 || i === 3) hn = mixP(hn, CHEST, io(t, 19.9 + 0.3 * (i === 3), 20.3 + 0.3 * (i === 3)) * (1 - io(t, 23.2, 23.7)));
    if (i === 2) hf = mixP(hf, [0.04, -0.55], 0.6);
    // the question: the man in plum turns to the man beside him, an open hand (asking); his companion leans in to listen
    if (i === 1) {
      const q = io(t, 29.7, 30.1) * (1 - io(t, 33.8, 34.3));
      hn = mixP(hn, [0.22, -0.6 + 0.015 * Math.sin(t * 5)], q); head -= 0.05 * q; lean += 0.04 * q;
      hn = [hn[0], hn[1] - 0.02 * q * pulse(t, 31.0, 31.15, 31.3, 31.45)];
    }
    if (i === 2) { const l = io(t, 30.0, 30.5) * (1 - io(t, 33.9, 34.4)); lean += 0.05 * l; head += 0.07 * l; }
    return { who: 'Q' + i, X, Y, facing: f, look: LQ[i], pose: K.standPose({ lean, hands: [hf, hn], headTilt: head }) };
  });
}
function passers(t) {
  const out = [];
  const mk = (X, f, look, v, t0, Y = FB + 40, sc = 0.86) => { const p = { X, Y, sc, facing: f, look: PASS[look] }; walk(p, v * Math.max(0, t - t0), 0.05); return p; };
  if (t < 12.4) {
    out.push(mk(1500 - 70 * (t - 1), -1, 0, 70, 1));
    out.push(mk(-860 + 80 * (t - 1), 1, 2, 80, 1, FB + 34, 0.84));
  }
  if (t > 50 && t < 75) out.push(mk(-500 + 76 * (t - 50), 1, 1, 76, 50, FB + 36, 0.85));
  return out;
}

// ------------------------------------------------------------------ shots
const TOPC = [W / 2, 470];
const CAMS = {
  S0: (t) => [140 + 4 * t, 1.3, 1500],
  S1: (t) => { const u = K.ease.inOutCubic(K.prog(t, 1.0, 3.4)); return [K.lerp(-70, 30, u) + 6 * (t - 1), K.lerp(0.9, 1.2, u), K.lerp(2240, 1545, u)]; },
  S2: (t) => [kf(t, [[7.6, 290], [12.6, 760]]), 1.35, 1545],
  S2b: (t) => [kf(t, [[12.6, 150], [15.4, 235]]), kf(t, [[12.6, 1.42], [15.4, 1.5]]), 1545],
  S3: (t) => [kf(t, [[15.4, -275], [19.4, -245]]), kf(t, [[15.4, 2.45], [19.4, 2.68]]), 1520],
  S4: (t) => [kf(t, [[19.4, -1522], [23.8, -1496]]), kf(t, [[19.4, 1.55], [23.8, 1.66]]), 1545],
  S5: (t) => [kf(t, [[23.8, 300], [25.6, 290]]), kf(t, [[23.8, 1.98], [25.6, 2.06]]), 1505],
  S5b: (t) => [kf(t, [[25.6, 70], [29.0, 46]]), kf(t, [[25.6, 1.2], [29.0, 1.26]]), 1545],
  S6: (t) => [kf(t, [[29.0, -1512], [34.6, -1500]]), kf(t, [[29.0, 2.0], [34.6, 2.14]]), 1505],
  S7: (t) => { const z = kf(t, [[34.6, 2.2], [39.8, 2.36]]); return [kf(t, [[34.6, 2232], [39.8, 2252]]), z, 1440 - 40 * z]; },
  S8: (t) => [kf(t, [[39.8, 2224], [44.4, 2219]]), kf(t, [[39.8, 4.4], [44.4, 4.75]]), 1290, WV.Y - 0.13 * MH],
  S9a: (t) => [kf(t, [[44.4, 296], [46.4, 306]]), kf(t, [[44.4, 1.68], [46.4, 1.74]]), 1530],
  S9b: (t) => [kf(t, [[46.4, 332], [48.6, 338]]), kf(t, [[46.4, 2.3], [48.6, 2.42]]), 1520],
  S9c: (t) => [kf(t, [[48.6, 270], [51.4, 262]]), kf(t, [[48.6, 2.0], [51.4, 2.08]]), 1510],
  S10: (t) => [kf(t, [[51.4, 760], [55.2, 420]]), 1.36, 1545],
  S11: (t) => { const u = K.ease.inOutSine(K.prog(t, 55.2, 73.5)); return [K.lerp(330, 60, u), K.lerp(1.32, 0.8, u), K.lerp(1545, 1470, u)]; },
};
const cam = (ctx, k, t) => camA(ctx, ...CAMS[k](t));
const cast = (c, P, list) => list.map((a) => actorItem(c, P, a));
const shop = (t) => [seller(t), speaker(t), companion(t)];
function S0(ctx, t) {
  // the cover: the talk at the date shop, the closed stall in the frame
  const ts = 26.5 + 0.05 * t, c = cam(ctx, 'S0', t), P = todAt(ts);
  townSet(ctx, c, ts, P, cast(c, P, shop(ts)));
}
function S1(ctx, t) { const c = cam(ctx, 'S1', t), P = todAt(t); townSet(ctx, c, t, P, cast(c, P, [weaver(t), seller(t), ...passers(t)]), { birds: [1.4, 8, 7, 760, 1, 1] }); }
function S2(ctx, t) { const c = cam(ctx, 'S2', t), P = todAt(t); townSet(ctx, c, t, P, cast(c, P, [weaver(t), seller(t), ...passers(t)])); }
function S2b(ctx, t) { const c = cam(ctx, 'S2b', t), P = todAt(t); townSet(ctx, c, t, P, cast(c, P, [...shop(t), ...passers(t)])); }
// neutral: the closed stall, no figure
function S3(ctx, t) { const c = cam(ctx, 'S3', t), P = todAt(t); townSet(ctx, c, t, P, [], { doves: 1 }); }
function S4(ctx, t) { const c = cam(ctx, 'S4', t), P = todAt(t); townSet(ctx, c, t, P, cast(c, P, quartet(t))); }
function S5(ctx, t) { const c = cam(ctx, 'S5', t), P = todAt(t); townSet(ctx, c, t, P, cast(c, P, shop(t))); }
function S5b(ctx, t) { const c = cam(ctx, 'S5b', t), P = todAt(t); townSet(ctx, c, t, P, cast(c, P, shop(t))); }
function S6(ctx, t) { const c = cam(ctx, 'S6', t), P = todAt(t); townSet(ctx, c, t, P, cast(c, P, quartet(t))); }
// neutral: the weaver at his work in the palm garden (eye level; no sun, no rays)
function S7(ctx, t) { const c = cam(ctx, 'S7', t), P = todAt(t); townSet(ctx, c, t, P, cast(c, P, [weaver(t)]), { garden: 1 }); }
function S8(ctx, t) { const c = cam(ctx, 'S8', t), P = todAt(t); townSet(ctx, c, t, P, cast(c, P, [weaver(t)]), { garden: 1 }); }
function S9a(ctx, t) { const c = cam(ctx, 'S9a', t), P = todAt(t); townSet(ctx, c, t, P, cast(c, P, shop(t))); }
function S9b(ctx, t) { const c = cam(ctx, 'S9b', t), P = todAt(t); townSet(ctx, c, t, P, cast(c, P, shop(t))); }
function S9c(ctx, t) { const c = cam(ctx, 'S9c', t), P = todAt(t); townSet(ctx, c, t, P, cast(c, P, shop(t))); }
function S10(ctx, t) { const c = cam(ctx, 'S10', t), P = todAt(t); townSet(ctx, c, t, P, cast(c, P, [weaver(t), seller(t), ...passers(t)])); }
function S11(ctx, t) {
  const c = cam(ctx, 'S11', t), P = todAt(t);
  townSet(ctx, c, t, P, cast(c, P, [weaver(t), seller(t), ...passers(t)]), { dropped: t > 59.0, flyDoves: 57.5, birds: [62.0, 9, 7, 620, -1, 0.9] });
}
const SHOTS = [[0, S0, 0], [1.0, S1, 0.8], [7.6, S2, 0.5], [12.6, S2b, 0.6], [15.4, S3, 0.6], [19.4, S4, 0.7], [23.8, S5, 0.6], [25.6, S5b, 0],
  [29.0, S6, 0.6], [34.6, S7, 0.8], [39.8, S8, 0.6], [44.4, S9a, 0.7], [46.4, S9b, 0], [48.6, S9c, 0], [51.4, S10, 0.9], [55.2, S11, 0.6]];
function draw(ctx, t) {
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][0]) i--;
  const nb = SHOTS[i + 1], pb = SHOTS[i];
  if (nb && nb[2] > 0 && t > nb[0] - nb[2] / 2) dissolve(ctx, t, pb[1], nb[1], K.prog(t, nb[0] - nb[2] / 2, nb[0] + nb[2] / 2));
  else if (i > 0 && pb[2] > 0 && t < pb[0] + pb[2] / 2) dissolve(ctx, t, SHOTS[i - 1][1], pb[1], K.prog(t, pb[0] - pb[2] / 2, pb[0] + pb[2] / 2));
  else pb[1](ctx, t);
  // the Prophet's words: top centre, attached to no figure
  for (const k of ['c1', 'c3', 'c5', 'c6']) ANCH[k] = TOPC;
  // «قالوا: …» over the four men together (they answer as one, facing each other)
  const c4 = camA(null, ...CAMS.S4(K.clamp(t, 19.4, 23.8)));
  const q = QP.map(([X, Y]) => K.proj(c4, X, Y, 1));
  ANCH.c2 = [(q[0][0] + q[3][0]) / 2, Math.min(...q.map((p) => p[1] - 1.0 * MH * p[2])) - 34];
  // «قيل: …» over the man who asks (he turns to his companion)
  const c6 = camA(null, ...CAMS.S6(K.clamp(t, 29.0, 34.6))), [ax, ay, az] = K.proj(c6, QP[1][0], QP[1][1], 1);
  ANCH.c4 = [ax + 40, ay - 1.0 * MH * az - 34];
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
  style: 'story_backbiting', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 880 }, hookBias: 0.1,
  endRegion: { top: 230, bottom: 1160 }, endBias: 0.22,
  scrim: 0.42, vignette: 0.45, grain: 0.045,
};
