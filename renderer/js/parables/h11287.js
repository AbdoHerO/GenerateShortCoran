// h11287 «هل تسمع النداء بالصلاة؟ فقال: نعم، قال: فأجب» : a STORY EPISODE (painted oasis town, one day and the days after).
// The hadith (Muslim 653) told as a short film, shot by shot, in its own order. HadeethEnc's explanation: a blind man came
// to the Prophet ﷺ, he had no one to help him and take him by the hand to the mosque «ليس عندي من يساعدني ويأخذ بيدي إلى
// المسجد»; he wanted a dispensation from the congregation; it was given; as he turned away he was called back: «هل تسمع
// الأذان بالصلاة؟ قال: نعم، قال: فأجب المنادي بالصلاة».
//   S1   dawn, wide (cover): the blind man (olive robe, cream cloak, white turban, grey beard, a staff) stands at his door;
//        far over the palms a caller stands on a roof and soft rings of the call travel over the town (picture only: no
//        voice); he lifts his head, steps out, pulls his door shut and sets off, tapping the ground.
//   S2   the long path between garden walls and palms (tracking)        -> «أتى النبي ﷺ رجل أعمى»
//        close: the staff finds the edge of a water channel, searches, finds the plank; his feet cross it; wide: he walks on.
//   S3   the mosque of palm trunks and fronds; he arrives alone at its doorway (the Prophet ﷺ is never shown: whoever
//        answers is out of the picture, only the verbatim captions carry the words)
//                                                                       -> «يا رسول الله، إنه ليس لي قائد يقودني إلى المسجد»
//        close on him (hand on his chest), a glimpse of his house far away -> «فسأل رسول الله ﷺ أن يرخص له فيصلي في بيته»
//        he bows his thanks and turns to go                             -> «فرخص له»
//   S4   he walks away; he stops, turns back towards the doorway        -> «فلما ولى دعاه»
//   S5   the question (a glimpse of the call reaching his roof at dawn) -> «هل تسمع النداء بالصلاة؟»
//   S6   he nods, hand to his chest                                    -> «فقال: نعم»   then «فأجب»: he grips his staff
//   S7   the answer, day after day (the meaning of «فأجب», the explanation: «فأجب المنادي بالصلاة»): before dawn he steps out
//        of his door; at noon he crosses the plank without stopping; at sunset he reaches the doorway with other men and
//        goes in; the camera rises to the evening sky for the hadith page, the source and the brand.
// Faceless adult men only (no women, no children). Nothing for Allah, never the Prophet ﷺ. No text here: the core draws
// every string (title, verbatim captions cut from the hadith, the pages, the source, the brand).
const MH = 360, GY = 300, FB = 236;                // man height, lane centre and the facades' base (world px at zoom 1)
const V = 112.5, STR = 0.5, STEP = (MH * STR) / 2 / V;  // the blind man's careful walk: one step every 0.8 s
let K, D, BUF, BUFX;
const ANCH = {}, A = {};
const W = 1080, H = 1920;

// ------------------------------------------------------------------ looks (distinct and consistent)
const LK = {
  blind: { skin: '#b98d68', beard: '#b4ab9e', robe: '#69784f', robe2: '#e6d8b6', cloak: true, wrap: '#f5f0e4', wrapStyle: 'turban', trousers: '#4b4636' },
  caller: { skin: '#8d6449', beard: '#221a14', robe: '#ece5d4', wrap: '#f4f0e6', wrapStyle: 'turban', trousers: '#5a5246' },
  w1: { skin: '#c29672', beard: '#3a2c22', robe: '#a9805a', wrap: '#efe7d6', wrapStyle: 'ghutra', trousers: '#5a4a3c' },
  w2: { skin: '#b4865f', beard: '#2a2018', robe: '#5d6f8c', robe2: '#d8c9a8', cloak: true, wrap: '#e9e2d2', wrapStyle: 'turban', trousers: '#3e4250' },
  w3: { skin: '#c49a78', beard: '#4a3a2e', robe: '#8a7a90', wrap: '#efe8da', wrapStyle: 'cap', trousers: '#4c4450' },
  w1b: { skin: '#b88a66', beard: '#6a5a4c', robe: '#7f8b78', robe2: '#c8b48e', cloak: true, wrap: '#ddd6c6', wrapStyle: 'ghutra', trousers: '#4a4a40' },
};

// ------------------------------------------------------------------ time of day (pre-grade colours; the land is graded)
const BASEP = { top: '#4b7cba', mid: '#8db2d6', low: '#e7d8bf', hor: '#f7d9aa', sunA: 1, sunX: 0.84, sunH: 430, moonA: 0, starA: 0,
  cw: 0.2, cn: 0, cloudA: 0.85, grade: '#ffe9cc', gradeA: 0.12, rim: '#ffd9a2', rimA: 0.6, key: '#fff0d2', keyA: 0.18, dir: 1,
  lamp: 0, hazeC: '#f3dcb8', hazeA: 0.3, dust: 0.35, shadowA: 0.42, ring: 0, glowC: '#ffe0a8', glowA: 0.1, inner: 0 };
const T = (o) => ({ ...BASEP, ...o });
const TOD = {
  night: T({ top: '#060c22', mid: '#121d44', low: '#27325e', hor: '#3f4672', sunA: 0, sunH: -200, moonA: 0.95, starA: 1, cw: 0, cn: 1, cloudA: 0.4,
    grade: '#4a5a98', gradeA: 0.72, rim: '#aebfff', rimA: 0.3, key: '#c8d4ff', keyA: 0.06, dir: 1, lamp: 1, hazeC: '#3a4470', hazeA: 0.2, dust: 0.04, shadowA: 0.2, glowC: '#8fa6ff', glowA: 0.0, inner: 0.6 }),
  predawn: T({ top: '#0c1634', mid: '#24305e', low: '#5a5680', hor: '#9a7a8c', sunA: 0, sunH: -120, moonA: 0.7, starA: 0.75, cw: 0.3, cn: 0.8, cloudA: 0.5,
    grade: '#6a6aa6', gradeA: 0.62, rim: '#c4c4ff', rimA: 0.3, key: '#d8d4ff', keyA: 0.06, lamp: 1, hazeC: '#5a5680', hazeA: 0.2, dust: 0.05, shadowA: 0.22, glowA: 0, inner: 0.5 }),
  dawn: T({ top: '#25376c', mid: '#6b6d9c', low: '#d69a8c', hor: '#ffc994', sunA: 0, sunX: 0.9, sunH: 10, moonA: 0.25, starA: 0.3, cw: 1, cn: 0.15, cloudA: 0.8,
    grade: '#d0aec2', gradeA: 0.4, rim: '#ffcfa6', rimA: 0.5, key: '#ffe0c8', keyA: 0.12, lamp: 0.55, hazeC: '#d9a59a', hazeA: 0.32, dust: 0.08, shadowA: 0.3, glowC: '#ffc9a0', glowA: 0.12, inner: 0.25 }),
  sunrise: T({ top: '#35558f', mid: '#8a96bb', low: '#efbe98', hor: '#ffd59c', sunA: 1, sunX: 0.88, sunH: 120, cw: 0.8, cn: 0, grade: '#ffd9bc', gradeA: 0.22,
    rim: '#ffcf96', rimA: 0.62, lamp: 0.1, hazeC: '#f2c9a6', dust: 0.25, glowC: '#ffd09a', glowA: 0.14 }),
  morning: T({}),
  noon: T({ top: '#3a6db3', mid: '#7cadd9', low: '#cfe2ec', hor: '#ece6d4', sunA: 1, sunX: 0.62, sunH: 1500, cw: 0, grade: '#fff8ec', gradeA: 0.04,
    rim: '#fff4dc', rimA: 0.38, keyA: 0.24, dir: 0.3, hazeC: '#ece6d6', hazeA: 0.25, dust: 0.2, shadowA: 0.55, glowA: 0.06 }),
  sunset: T({ top: '#33437e', mid: '#a6768c', low: '#f09a62', hor: '#ffc070', sunA: 1, sunX: 0.14, sunH: 150, cw: 1, cn: 0, grade: '#ffb27a', gradeA: 0.3,
    rim: '#ffb070', rimA: 0.75, key: '#ffd2a0', keyA: 0.2, dir: -1, lamp: 0.3, hazeC: '#f0a070', hazeA: 0.32, dust: 0.4, glowC: '#ffb070', glowA: 0.16, inner: 0.35 }),
  dusk: T({ top: '#121a3e', mid: '#373a6c', low: '#8e5c70', hor: '#d9845e', sunA: 0, sunX: 0.12, sunH: -60, starA: 0.55, moonA: 0.5, cw: 0.7, cn: 0.6, cloudA: 0.6,
    grade: '#7d6fb0', gradeA: 0.5, rim: '#ffb987', rimA: 0.38, key: '#ffcf9c', keyA: 0.1, dir: -1, lamp: 1, hazeC: '#6a5a80', hazeA: 0.25, dust: 0.1, shadowA: 0.28, glowC: '#ffb070', glowA: 0.05, inner: 1 }),
};

// ------------------------------------------------------------------ small helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
// path keyframes [[t, X, Y], ...] (linear; Y moves count 1.6x as depth) -> {X, Y, dist, moving}
function pathAt(t, k) {
  if (t <= k[0][0]) return { X: k[0][1], Y: k[0][2], dist: 0, moving: false };
  let dist = 0;
  for (let i = 0; i < k.length - 1; i++) {
    const [ta, xa, ya] = k[i], [tb, xb, yb] = k[i + 1], L = Math.hypot(xb - xa, (yb - ya) * 1.6);
    if (t <= tb) { const u = (t - ta) / Math.max(1e-6, tb - ta); return { X: K.lerp(xa, xb, u), Y: K.lerp(ya, yb, u), dist: dist + L * u, moving: L > 1, dir: Math.sign(xb - xa) || 1 }; }
    dist += L;
  }
  const e = k[k.length - 1];
  return { X: e[1], Y: e[2], dist, moving: false };
}
const dS = (Y) => 1 + (Y - GY) * 0.0009;
// a turn: facing goes from `from` to `to` through a squash (0.3 s)
const turnF = (t, a, from, to, d = 0.32) => {
  if (t <= a) return from;
  if (t >= a + d) return to;
  const f = K.lerp(from, to, K.ease.inOutSine((t - a) / d));
  return Math.sign(f || to) * Math.max(0.3, Math.abs(f));   // never a zero-width figure in the middle of the turn
};
const light = (P) => ({ dir: P.dir, rim: P.rim, rimA: P.rimA, key: P.key, keyA: P.keyA, amb: '#ffe8c4', ambA: 0.04, shadow: '#24182a' });

// ------------------------------------------------------------------ painting (setup)
function paintPalm(x, bx, by, h, seed, o = {}) {
  const r = (k) => K.rnd(seed, 700 + k);
  const lean = o.lean ?? (r(1) - 0.5) * 0.18;
  const tx = bx + lean * h, ty = by - h * 0.74, cx = bx + lean * h * 0.25 + (r(2) - 0.5) * h * 0.06, cy = by - h * 0.38;
  const q = (u) => { const v = 1 - u; return [v * v * bx + 2 * v * u * cx + u * u * tx, v * v * by + 2 * v * u * cy + u * u * ty]; };
  const trunk = o.trunk || '#7b6048', w0 = h * (o.simple ? 0.03 : 0.04), w1 = h * (o.simple ? 0.022 : 0.028);
  // trunk
  const L = [], R = [];
  for (let i = 0; i <= 24; i++) { const u = i / 24, p = q(u), p2 = q(Math.min(1, u + 0.02)), d = Math.hypot(p2[0] - p[0], p2[1] - p[1]) || 1, nx = -(p2[1] - p[1]) / d, ny = (p2[0] - p[0]) / d, w = K.lerp(w0, w1, u) * (u < 0.06 ? 1 + (0.06 - u) * 6 : 1); L.push([p[0] + nx * w, p[1] + ny * w]); R.push([p[0] - nx * w, p[1] - ny * w]); }
  x.fillStyle = trunk; x.beginPath(); L.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); for (let i = R.length - 1; i >= 0; i--) x.lineTo(R[i][0], R[i][1]); x.closePath(); x.fill();
  if (!o.simple) {
    // leaf-base scales: chevrons up the trunk, lit edge on the left
    for (let i = 1; i < 60; i++) {
      const u = i / 60, p = q(u), w = K.lerp(w0, w1, u);
      x.strokeStyle = K.rgba('#2e2216', 0.45); x.lineWidth = h * 0.004;
      x.beginPath(); x.moveTo(p[0] - w, p[1] - w * 0.2); x.quadraticCurveTo(p[0], p[1] + w * 0.45, p[0] + w, p[1] - w * 0.2); x.stroke();
      x.strokeStyle = K.rgba('#d9bf98', 0.28); x.lineWidth = h * 0.003;
      x.beginPath(); x.moveTo(p[0] - w * 0.95, p[1] - w * 0.35); x.quadraticCurveTo(p[0] - w * 0.5, p[1] + w * 0.05, p[0] - w * 0.1, p[1] + w * 0.12); x.stroke();
    }
  }
  // crown: back fronds first (darker), then front ones; dry fronds hang below
  const nF = o.fronds ?? (o.simple ? 11 : 19);
  const fr = [];
  for (let k = 0; k < nF; k++) {
    const dry = !o.simple && k < 3;
    const ang = dry ? Math.PI / 2 + (k - 1) * 0.5 + (r(10 + k) - 0.5) * 0.3 : -Math.PI / 2 + ((k + 0.5) / nF - 0.5) * 3.3 + (r(10 + k) - 0.5) * 0.25;
    fr.push({ ang, L: h * (dry ? 0.22 : 0.3) * (0.78 + 0.4 * r(30 + k)), depth: r(40 + k), dry, k });
  }
  fr.sort((a, b) => (a.dry === b.dry ? a.depth - b.depth : a.dry ? -1 : 1));
  for (const f of fr) {
    const c = Math.cos(f.ang), s = Math.sin(f.ang), Lf = f.L;
    const ex = tx + c * Lf, ey = ty + s * Lf * 0.8 + Lf * 0.34 * Math.abs(c) + (f.dry ? Lf * 0.3 : 0);
    const mx = tx + c * Lf * 0.55, my = ty + s * Lf * 0.62 - Lf * 0.12 * (1 - Math.abs(s));
    const B = (u) => { const v = 1 - u; return [v * v * tx + 2 * v * u * mx + u * u * ex, v * v * ty + 2 * v * u * my + u * u * ey]; };
    const shadeK = f.dry ? 0 : (f.depth - 0.5) * 0.35;
    const col = f.dry ? K.shade('#8f7448', (r(50 + f.k) - 0.5) * 0.2) : K.shade(o.leaf || '#6c873d', shadeK);
    x.strokeStyle = K.shade(col, -0.15); x.lineWidth = h * 0.006; x.lineCap = 'round';
    x.beginPath(); x.moveTo(tx, ty); x.quadraticCurveTo(mx, my, ex, ey); x.stroke();
    const n = o.simple ? 9 : 26;
    for (let j = 1; j <= n; j++) {
      const u = 0.08 + 0.92 * (j / n), p = B(u), p2 = B(Math.min(1, u + 0.02)), ta = Math.atan2(p2[1] - p[1], p2[0] - p[0]);
      const ll = Lf * (o.simple ? 0.2 : 0.17) * (1 - 0.6 * u) * (0.8 + 0.4 * K.rnd(j, seed + f.k * 13));
      for (const sd of [-1, 1]) {
        const a = ta + sd * (0.85 - 0.35 * u) + 0.35 * (Math.cos(ta) > 0 ? 1 : -1) * (sd > 0 ? 0.5 : 0.2) + (f.dry ? 0.5 : 0);
        x.strokeStyle = sd > 0 ? col : K.shade(col, -0.12); x.lineWidth = h * (o.simple ? 0.009 : 0.0055);
        x.beginPath(); x.moveTo(p[0], p[1]); x.lineTo(p[0] + Math.cos(a) * ll, p[1] + Math.sin(a) * ll + ll * 0.3); x.stroke();
      }
    }
  }
  // lit leaves on the top of the crown
  if (!o.simple) for (let i = 0; i < 26; i++) { const a = -Math.PI / 2 + (r(80 + i) - 0.5) * 2.6, d = h * 0.05 + r(90 + i) * h * 0.18; K.dab(x, tx + Math.cos(a) * d, ty + Math.sin(a) * d * 0.5, h * 0.05, h * 0.008, a, '#b4c069', 0.35, seed * 31 + i); }
  // date clusters under the crown
  if (!o.simple && o.dates !== false) for (let k = 0; k < 3; k++) {
    const dx = (k - 1) * h * 0.035 + (r(60 + k) - 0.5) * h * 0.02, dy = h * 0.035;
    x.strokeStyle = '#b07a3a'; x.lineWidth = h * 0.004; x.beginPath(); x.moveTo(tx + dx * 0.3, ty + 4); x.quadraticCurveTo(tx + dx, ty + dy * 0.3, tx + dx * 1.3, ty + dy); x.stroke();
    for (let j = 0; j < 14; j++) { x.fillStyle = j % 3 ? '#a8692e' : '#8a4e22'; x.beginPath(); x.ellipse(tx + dx * 1.3 + (r(100 + j + k * 20) - 0.5) * h * 0.024, ty + dy + r(120 + j + k * 20) * h * 0.028, h * 0.0045, h * 0.006, 0, 0, K.TAU); x.fill(); }
  }
  return [tx, ty];
}
function palmSprite(seed, h, o = {}) {
  const w = Math.ceil(h * 0.95), ch = Math.ceil(h * 1.08);
  const [c, x] = K.mk(w, ch);
  const bx = w / 2 - (o.lean ?? 0) * h * 0.5, by = ch - 4;
  paintPalm(x, bx, by, h, seed, o);
  x.save(); x.globalCompositeOperation = 'source-atop'; x.globalAlpha = 0.12; x.drawImage(K.TEX.brush, 0, 0, w, ch); x.restore();
  return { c, bx, by, h };
}
// a mud-brick facade: f = {w, h, col, seed, par, top, door:{x,w,h,hole}, wins:[[x, y(from base, <0), kind, w, h]], beams, stones, fronds}
function paintFacade(f) {
  const top = f.top ?? 120, w = f.w, by = top + f.h, ch = by + 30;
  const [c, x] = K.mk(w, ch);
  const r = (i, k) => K.rnd(i, f.seed * 100 + k);
  const outline = () => {
    x.beginPath(); x.moveTo(0, ch); x.lineTo(0, top + 6);
    if (f.par === 'round') {
      const n = Math.max(2, Math.round(w / 120)), sw = w / n;
      for (let k = 0; k < n; k++) { const a = k * sw; x.lineTo(a + sw * 0.1, top + 6); x.quadraticCurveTo(a + sw * 0.5, top - 46 - 8 * r(k, 1), a + sw * 0.9, top + 6); }
    } else if (f.par === 'crenel') {
      const n = Math.max(3, Math.round(w / 74)), sw = w / n;
      for (let k = 0; k < n; k++) { const a = k * sw; x.lineTo(a + sw * 0.2, top + 6); x.lineTo(a + sw * 0.2, top - 34); x.quadraticCurveTo(a + sw * 0.5, top - 44, a + sw * 0.8, top - 34); x.lineTo(a + sw * 0.8, top + 6); }
    } else x.lineTo(w, top);
    x.lineTo(w, top + 6); x.lineTo(w, ch); x.closePath();
  };
  if (f.fronds) {
    // the palm-frond roof laid over the walls: dry fronds sticking out above and over the front edge
    for (let i = 0; i < w / 7; i++) {
      const xx = r(i, 40) * w, yy = top + 2 - r(i, 41) * 26, L = 60 + r(i, 42) * 150, a = (r(i, 43) - 0.5) * 0.7 + (r(i, 44) > 0.5 ? 0 : Math.PI);
      const col = K.shade(r(i, 45) > 0.5 ? '#a48c5a' : '#86704a', (r(i, 46) - 0.5) * 0.2);
      x.strokeStyle = col; x.lineWidth = 3; x.lineCap = 'round';
      const ex = xx + Math.cos(a) * L, ey = yy + Math.sin(a) * L * 0.3 - 6;
      x.beginPath(); x.moveTo(xx, yy); x.quadraticCurveTo((xx + ex) / 2, yy - 14, ex, ey + 8); x.stroke();
      x.lineWidth = 1.6;
      for (let j = 1; j < 9; j++) { const u = j / 9, px = K.lerp(xx, ex, u), py = K.lerp(yy, ey, u) - 10 * Math.sin(Math.PI * u); x.beginPath(); x.moveTo(px, py); x.lineTo(px + 10 * Math.cos(a + 0.7), py - 9); x.moveTo(px, py); x.lineTo(px + 10 * Math.cos(a - 0.7), py + 7); x.stroke(); }
    }
  }
  const g = x.createLinearGradient(0, top - 40, 0, by);
  g.addColorStop(0, K.shade(f.col, 0.08)); g.addColorStop(1, K.shade(f.col, -0.12));
  outline(); x.fillStyle = g; x.fill();
  x.save(); outline(); x.clip();
  for (let i = 0; i < (w * (f.h + 60)) / 700; i++) K.dab(x, r(i, 2) * w, top - 46 + r(i, 3) * (f.h + 90), 18 + r(i, 4) * 90, 4 + r(i, 5) * 9, (r(i, 6) - 0.5) * 0.3, K.shade(f.col, (r(i, 7) - 0.5) * 0.18), 0.3, i + f.seed * 999);
  // exposed bricks where the plaster fell
  for (let k = 0; k < (f.bricks ?? Math.round(w / 260)); k++) {
    const bx = 40 + r(k, 10) * (w - 140), byy = top + 60 + r(k, 11) * (f.h - 160);
    for (let j = 0; j < 3; j++) for (let i = 0; i < 3 - (j % 2); i++) { x.fillStyle = K.shade('#a8784e', (r(k * 9 + i + j * 3, 12) - 0.5) * 0.2); x.fillRect(bx + i * 34 + (j % 2) * 17, byy + j * 16, 31, 13); }
  }
  // cracks
  x.strokeStyle = K.rgba('#5a3e28', 0.35); x.lineWidth = 1.6;
  for (let k = 0; k < 3; k++) { let px = r(k, 20) * w, py = top + 10; x.beginPath(); x.moveTo(px, py); for (let j = 0; j < 6; j++) { px += (r(k * 7 + j, 21) - 0.5) * 30; py += 12 + r(k * 7 + j, 22) * 18; x.lineTo(px, py); } x.stroke(); }
  // damp band and a stone footing
  const dg = x.createLinearGradient(0, by - 90, 0, by); dg.addColorStop(0, 'rgba(80,52,30,0)'); dg.addColorStop(1, 'rgba(80,52,30,0.32)');
  x.fillStyle = dg; x.fillRect(0, by - 90, w, 90);
  if (f.stones) for (let i = 0; i < w / 26; i++) { const sx = i * 26 + (r(i, 30) - 0.5) * 8, sy = by - 18 - r(i, 31) * 34; x.fillStyle = K.shade('#8d8174', (r(i, 32) - 0.5) * 0.3); x.beginPath(); x.ellipse(sx, sy, 16 + r(i, 33) * 6, 10 + r(i, 34) * 5, 0, 0, K.TAU); x.fill(); x.fillStyle = 'rgba(255,240,215,0.25)'; x.beginPath(); x.ellipse(sx - 4, sy - 4, 8, 3, 0, 0, K.TAU); x.fill(); }
  // rafter ends (palm trunks) under the roof line
  if (f.beams) for (let bx = 40; bx < w - 20; bx += 78) { x.fillStyle = '#5e4632'; x.beginPath(); x.ellipse(bx, top + 30, 11, 10, 0, 0, K.TAU); x.fill(); x.fillStyle = '#8a6a4c'; x.beginPath(); x.ellipse(bx - 2, top + 28, 6, 5, 0, 0, K.TAU); x.fill(); }
  x.restore();
  // light from the side + a lit parapet edge
  x.save(); outline(); x.clip();
  const lg = x.createLinearGradient(0, 0, w, 0); lg.addColorStop(0, 'rgba(255,240,215,0.12)'); lg.addColorStop(1, 'rgba(40,24,20,0.12)');
  x.fillStyle = lg; x.fillRect(0, 0, w, ch); x.restore();
  x.save(); x.strokeStyle = 'rgba(255,240,210,0.4)'; x.lineWidth = 3; outline(); x.stroke(); x.restore();
  // windows
  for (const wd of f.wins || []) paintWindow(x, wd[0], by + wd[1], wd[2], wd[3] || 70, wd[4] || 80, f.seed);
  // the door: an opening (hole: what is behind is drawn per frame) or a closed wooden door
  if (f.door) {
    const d = f.door, dx = d.x, dy = by - d.h;
    x.fillStyle = '#6a4a30'; x.fillRect(dx - 18, dy - 26, d.w + 36, 26);
    x.fillStyle = 'rgba(255,230,190,0.3)'; x.fillRect(dx - 18, dy - 26, d.w + 36, 4);
    if (d.hole) {
      x.save(); x.globalCompositeOperation = 'destination-out'; x.fillStyle = '#000'; x.globalAlpha = 1; x.fillRect(dx, dy, d.w, d.h + 2); x.restore();
      x.fillStyle = K.shade(f.col, -0.35); x.fillRect(dx, dy, 14, d.h);
    } else woodDoor(x, dx, dy, d.w, d.h, d.col || '#6d4a2f', f.seed);
    x.fillStyle = '#a49a8c'; x.fillRect(dx - 10, by - 4, d.w + 20, 16);
    x.fillStyle = 'rgba(255,245,225,0.35)'; x.fillRect(dx - 10, by - 4, d.w + 20, 3);
  }
  return { c, top, by, f };
}
function woodDoor(x, dx, dy, w, h, col, seed) {
  x.fillStyle = col; x.fillRect(dx, dy, w, h);
  for (let i = 1; i < 5; i++) { x.fillStyle = 'rgba(30,18,10,0.35)'; x.fillRect(dx + (w * i) / 5 - 1, dy, 2, h); }
  for (let i = 0; i < 5; i++) { x.fillStyle = K.rgba(K.shade(col, (K.rnd(i, seed) - 0.5) * 0.3), 0.5); x.fillRect(dx + (w * i) / 5 + 3, dy, w / 5 - 6, h); }
  x.fillStyle = '#2d2018';
  for (const yy of [0.15, 0.5, 0.85]) for (let i = 0; i < 6; i++) { x.beginPath(); x.arc(dx + 10 + (i * (w - 20)) / 5, dy + h * yy, 2.6, 0, K.TAU); x.fill(); }
  x.strokeStyle = '#2d2018'; x.lineWidth = 3; x.beginPath(); x.arc(dx + w * 0.78, dy + h * 0.52, 9, 0, K.TAU); x.stroke();
}
function paintWindow(x, cx, cy, kind, w, h, seed) {
  if (kind === 'slit') { x.fillStyle = '#2a1c14'; x.fillRect(cx - 9, cy - h / 2, 18, h); return; }
  x.fillStyle = '#5a3e28'; x.fillRect(cx - w / 2 - 8, cy - h / 2 - 8, w + 16, h + 16);
  x.fillStyle = '#2a1c14'; x.fillRect(cx - w / 2, cy - h / 2, w, h);
  if (kind === 'lattice') {
    x.strokeStyle = '#6e4e34'; x.lineWidth = 3;
    for (let i = 1; i < 6; i++) { x.beginPath(); x.moveTo(cx - w / 2 + (w * i) / 6, cy - h / 2); x.lineTo(cx - w / 2 + (w * i) / 6, cy + h / 2); x.stroke(); }
    for (let i = 1; i < 6; i++) { x.beginPath(); x.moveTo(cx - w / 2, cy - h / 2 + (h * i) / 6); x.lineTo(cx + w / 2, cy - h / 2 + (h * i) / 6); x.stroke(); }
  }
  x.fillStyle = 'rgba(255,235,200,0.3)'; x.fillRect(cx - w / 2 - 8, cy + h / 2 + 4, w + 16, 4);
}
function paintClouds() {
  const base = K.paintSky({ w: 2160, h: 900, seed: 21, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.12, y1: 0.85, cover: 0.42, col: '#c9cfdc', lit: '#ffffff', litBottom: 0.7, sx: 640, sy: 90 } });
  return [base, K.tint(base, '#ffb48c', 0.55, { lift: '#ff9a80', liftA: 0.12 }), K.tint(base, '#3a4878', 0.72)];
}
function paintFar() {
  const r = K.paintRidge({ w: 2400, h: 640, seed: 51, top: 300, amp: 150, cells: 5, oct: 5, stops: [[0, '#8f8296'], [0.4, '#857a90'], [1, '#7c7488']], paint: 0.8, rim: { col: '#ffe6cc', a: 0.35, w: 2 } });
  return { variants: [r.c], p: 0.1, x0: -1200, y0: -460, tile: true };
}
function paintMid() {
  const w = 2400, h = 640, hz = 420;
  const [c, x] = K.mk(w, h);
  const g = x.createLinearGradient(0, hz - 20, 0, h); g.addColorStop(0, '#bda47c'); g.addColorStop(1, '#a88e68');
  x.fillStyle = g; x.fillRect(0, hz, w, h - hz);
  // far palm groves and flat-roofed houses (a hazy oasis town)
  const items = [];
  for (let i = 0; i < 36; i++) items.push({ k: 'h', x: K.rnd(i, 310) * w, d: K.rnd(i, 311) });
  for (let i = 0; i < 90; i++) items.push({ k: 'p', x: K.rnd(i, 320) * w, d: K.rnd(i, 321) });
  items.sort((a, b) => a.d - b.d);
  for (const it of items) {
    const yy = hz + 4 + it.d * 30;
    for (const ox of [0, w, -w]) {
      if (it.k === 'h') {
        const hw = 60 + K.rnd(it.x | 0, 330) * 90, hh = 40 + K.rnd(it.x | 0, 331) * 50, col = K.shade('#c4a582', (it.d - 0.5) * 0.15);
        x.fillStyle = col; x.fillRect(it.x + ox - hw / 2, yy - hh, hw, hh);
        x.fillStyle = K.shade(col, -0.25); x.fillRect(it.x + ox - hw / 2 + hw * 0.6, yy - hh, hw * 0.4, hh);
        x.fillStyle = '#5a4434'; x.fillRect(it.x + ox - hw * 0.25, yy - hh * 0.55, 6, 9);
      } else paintPalm(x, it.x + ox, yy, 120 + K.rnd(it.x | 0, 340) * 140, (it.x | 0) + 7, { simple: true, leaf: K.shade('#6a7c44', (it.d - 0.5) * 0.2), trunk: '#7a6450' });
    }
  }
  return { variants: [c], p: 0.4, x0: -1200, y0: -10 - hz, tile: true };
}
// the near ground with a lane (packed earth band at world GY±55), stones and dry tufts
function paintGround() {
  const y0 = -40;
  const near = K.paintRidge({ w: 2400, h: 1500, seed: 85, top: 40, amp: 6, cells: 6, stops: [[0, '#d7b98e'], [0.1, '#cfae82'], [0.45, '#b9926a'], [1, '#8f6c4e']], paint: 1, dabs: 1.0,
    rim: { col: '#fff0cc', a: 0.3, w: 2 }, deco: (x) => {
      const a = GY - 55 - y0, b = GY + 55 - y0;
      const g = x.createLinearGradient(0, a - 30, 0, b + 30);
      g.addColorStop(0, 'rgba(240,220,180,0)'); g.addColorStop(0.22, 'rgba(240,220,180,0.85)'); g.addColorStop(0.8, 'rgba(232,208,164,0.85)'); g.addColorStop(1, 'rgba(232,208,164,0)');
      x.fillStyle = g; x.fillRect(0, a - 30, 2400, b - a + 60);
      for (let i = 0; i < 600; i++) K.dab(x, K.rnd(i, 400) * 2400, a - 4 + K.rnd(i, 401) * (b - a + 8), 40 + K.rnd(i, 402) * 140, 2 + K.rnd(i, 403) * 5, (K.rnd(i, 404) - 0.5) * 0.03, K.shade('#ecd3a4', (K.rnd(i, 405) - 0.5) * 0.12), 0.32, i);
      for (let i = 0; i < 200; i++) { x.fillStyle = 'rgba(140,100,64,0.15)'; x.beginPath(); x.ellipse(K.rnd(i, 420) * 2400, a + 18 + K.rnd(i, 421) * (b - a - 30), 7, 2.5, 0, 0, K.TAU); x.fill(); }
      for (let i = 0; i < 320; i++) { const cx = K.rnd(i, 440) * 2400, cy = 20 + Math.pow(K.rnd(i, 441), 0.8) * 1450; if (cy > a - 24 && cy < b + 24) continue; stone(x, cx, cy, 2.5 + K.rnd(i, 442) * 7 * (0.6 + cy / 700), i + 500); }
      for (let i = 0; i < 160; i++) { const cx = K.rnd(i, 450) * 2400, cy = 30 + K.rnd(i, 451) * 1400; if (cy > a - 30 && cy < b + 30) continue; tuft(x, cx, cy, 0.6 + cy / 600, i); }
    } });
  return { variants: [near.c], p: 1, x0: -1200, y0, tile: true };
}
function stone(x, cx, cy, r, i) {
  x.fillStyle = 'rgba(60,40,26,0.25)'; x.beginPath(); x.ellipse(cx + r * 0.3, cy + r * 0.35, r * 1.7, r * 0.55, 0, 0, K.TAU); x.fill();
  x.fillStyle = K.shade('#8f7356', (K.rnd(i, 460) - 0.5) * 0.3); x.beginPath(); x.ellipse(cx, cy, r * 1.5, r * 0.85, 0, Math.PI * 1.02, Math.PI * 1.98 + 0.3); x.lineTo(cx + r * 1.4, cy + r * 0.3); x.quadraticCurveTo(cx, cy + r * 0.55, cx - r * 1.45, cy + r * 0.25); x.closePath(); x.fill();
  x.fillStyle = 'rgba(255,236,200,0.38)'; x.beginPath(); x.ellipse(cx - r * 0.45, cy - r * 0.38, r * 0.75, r * 0.28, -0.1, 0, K.TAU); x.fill();
}
function tuft(x, cx, cy, s, i) {
  x.strokeStyle = K.shade('#9a8a52', (K.rnd(i, 470) - 0.5) * 0.3); x.lineWidth = 2 * s; x.lineCap = 'round';
  for (let b = 0; b < 7; b++) { const a = -Math.PI / 2 + (b / 6 - 0.5) * 1.3, L = (10 + (b % 3) * 7) * s; x.beginPath(); x.moveTo(cx, cy); x.quadraticCurveTo(cx + Math.cos(a) * L * 0.4, cy + Math.sin(a) * L * 0.7, cx + Math.cos(a) * L, cy + Math.sin(a) * L); x.stroke(); }
}
function paintTrunkFG() {
  const [c, x] = K.mk(260, 1900);
  x.filter = 'blur(7px)';
  x.fillStyle = '#3e2e22'; x.beginPath(); x.moveTo(90, 1900); x.quadraticCurveTo(70, 900, 120, 0); x.lineTo(190, 0); x.quadraticCurveTo(150, 900, 180, 1900); x.closePath(); x.fill();
  x.strokeStyle = 'rgba(20,12,8,0.6)'; x.lineWidth = 6;
  for (let y = 40; y < 1900; y += 46) { x.beginPath(); x.moveTo(95, y); x.quadraticCurveTo(140, y + 26, 185, y); x.stroke(); }
  x.filter = 'none';
  return c;
}
function paintFG() {
  const [c, x] = K.mk(2400, 420);
  x.filter = 'blur(6px)';
  for (let i = 0; i < 40; i++) {
    const cx = K.rnd(i, 500) * 2400, cy = 160 + K.rnd(i, 501) * 220, s = 0.8 + K.rnd(i, 502) * 1.3;
    if (K.rnd(i, 503) < 0.35) { x.fillStyle = K.shade('#5a4030', (K.rnd(i, 504) - 0.5) * 0.3); x.beginPath(); x.ellipse(cx, cy + 50, 80 * s, 40 * s, 0, Math.PI, 0); x.fill(); continue; }
    x.strokeStyle = K.shade('#5f6a34', (K.rnd(i, 505) - 0.5) * 0.3); x.lineWidth = 7 * s; x.lineCap = 'round';
    for (let b = 0; b < 9; b++) { const a = -Math.PI / 2 + (b / 8 - 0.5) * 1.5, L = (60 + (b % 3) * 30) * s; x.beginPath(); x.moveTo(cx, cy + 60); x.quadraticCurveTo(cx + Math.cos(a) * L * 0.4, cy + 60 + Math.sin(a) * L * 0.7, cx + Math.cos(a) * L, cy + 60 + Math.sin(a) * L); x.stroke(); }
  }
  x.filter = 'none';
  return { variants: [c], p: 1.4, x0: -1200, y0: GY + 420, tile: true };
}
// the mosque seen through its doorway: palm-trunk pillars, a roof of fronds, light through it, a reed mat
function paintMosqueInside() {
  const w = 420, h = 560;
  const [c, x] = K.mk(w, h);
  const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#120c08'); g.addColorStop(0.5, '#24180f'); g.addColorStop(1, '#5e4630');
  x.fillStyle = g; x.fillRect(0, 0, w, h);
  // the sunlit courtyard far behind (a bright band low, between the pillars)
  const cg = x.createLinearGradient(0, 280, 0, 430); cg.addColorStop(0, 'rgba(255,220,160,0)'); cg.addColorStop(0.55, 'rgba(255,220,160,0.42)'); cg.addColorStop(1, 'rgba(255,220,160,0.08)');
  x.fillStyle = cg; x.fillRect(0, 270, w, 170);
  // pillars (palm trunks), far ones thinner and lighter
  for (const [px, pw, a] of [[70, 16, 0.8], [190, 12, 0.7], [300, 18, 0.85], [380, 28, 1], [20, 34, 1]]) {
    x.fillStyle = K.rgba('#20160e', a); x.fillRect(px - pw / 2, 0, pw, 430 + pw * 2);
    x.strokeStyle = K.rgba('#1a120c', a * 0.6); x.lineWidth = 2; for (let y = 12; y < 430; y += 18) { x.beginPath(); x.moveTo(px - pw / 2, y); x.quadraticCurveTo(px, y + 7, px + pw / 2, y); x.stroke(); }
  }
  // frond roof (dark, with light holes)
  x.fillStyle = '#1c140e'; x.fillRect(0, 0, w, 90);
  for (let i = 0; i < 70; i++) { x.fillStyle = K.rgba('#ffe2a8', 0.15 + K.rnd(i, 7) * 0.4); x.beginPath(); x.ellipse(K.rnd(i, 8) * w, 20 + K.rnd(i, 9) * 60, 3 + K.rnd(i, 10) * 6, 1.5, 0, 0, K.TAU); x.fill(); }
  // reed mats on the floor
  x.fillStyle = 'rgba(196,164,108,0.55)'; x.beginPath(); x.moveTo(0, 470); x.lineTo(w, 450); x.lineTo(w, h); x.lineTo(0, h); x.closePath(); x.fill();
  x.strokeStyle = 'rgba(120,92,56,0.4)'; x.lineWidth = 2; for (let i = 0; i < 16; i++) { x.beginPath(); x.moveTo(i * 28, 470 - i * 1.3); x.lineTo(i * 28 - 20, h); x.stroke(); }
  return c;
}
function paintHouseInside() {
  const w = 260, h = 440;
  const [c, x] = K.mk(w, h);
  const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#1d1510'); g.addColorStop(1, '#3a2a1e');
  x.fillStyle = g; x.fillRect(0, 0, w, h);
  x.fillStyle = '#6e2c28'; x.fillRect(30, h - 60, 200, 22); x.fillStyle = '#a2523a'; for (let k = 0; k < 8; k++) x.fillRect(38 + k * 24, h - 55, 10, 4);
  x.fillStyle = '#4a3424'; x.fillRect(150, 150, 70, 8);   // a shelf
  x.fillStyle = '#7a5a3c'; x.beginPath(); x.ellipse(170, 142, 12, 9, 0, 0, K.TAU); x.fill();   // a jar
  return c;
}

function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H);
  A.clouds = paintClouds();
  A.far = paintFar();
  A.mid = paintMid();
  A.ground = paintGround();
  A.fg = paintFG();
  A.trunk = paintTrunkFG();
  A.palms = [palmSprite(11, 1250), palmSprite(23, 1100, { lean: 0.08 }), palmSprite(37, 1350, { lean: -0.06 }), palmSprite(41, 1000)];
  // the blind man's house and its neighbours; the caller's tall house (far, on the mid layer)
  A.house = paintFacade({ w: 560, h: 640, col: '#d4af84', seed: 3, par: 'round', beams: true, bricks: 2, door: { x: 300, w: 170, h: 380, hole: true }, wins: [[120, -440, 'lattice', 96, 92]] });
  A.neigh = paintFacade({ w: 700, h: 780, col: '#cda67b', seed: 4, par: 'crenel', beams: true, door: { x: 110, w: 150, h: 350, col: '#5e6a4a' }, wins: [[420, -560, 'lattice', 150, 120], [560, -300, 'slit', 0, 70], [330, -300, 'slit', 0, 70]] });
  A.gwall = paintFacade({ w: 920, h: 250, col: '#c9a37a', seed: 5, par: 'round', bricks: 2, top: 70 });
  A.caller = paintFacade({ w: 420, h: 900, col: '#d2b08a', seed: 6, par: 'crenel', beams: true, wins: [[210, -700, 'lattice', 120, 110], [110, -380, 'slit', 0, 80], [310, -380, 'slit', 0, 80]], door: { x: 150, w: 130, h: 320, col: '#6d4a2f' } });
  // the path: garden walls
  A.walls = [[-760, 0], [330, 1], [1120, 2], [2060, 3]].map(([x0, i]) => ({ x0, f: paintFacade({ w: [900, 650, 780, 700][i], h: [240, 260, 230, 250][i], col: ['#c9a37a', '#c39c74', '#cca67e', '#c49e78'][i], seed: 8 + i, par: 'round', bricks: 2, top: 70 }) }));
  // the mosque: mud-brick wall on a stone footing, palm-trunk rafters, a roof of fronds; an open doorway
  A.mosque = paintFacade({ w: 1800, h: 560, col: '#cba57c', seed: 12, par: 'flat', beams: true, stones: true, fronds: true, top: 90, door: { x: 600, w: 190, h: 400, hole: true }, bricks: 5 });
  A.mosqueIn = paintMosqueInside();
  A.houseIn = paintHouseInside();
}

// ------------------------------------------------------------------ per-frame drawing: sky, layers, objects
function sky(ctx, cam, t, P) {
  const hy = cam.hy, g = ctx.createLinearGradient(0, hy - 1500, 0, hy + 30);
  g.addColorStop(0, P.top); g.addColorStop(0.45, P.mid); g.addColorStop(0.82, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, Math.max(0, Math.min(H, hy + 200)));
  K.stars(ctx, t, { a: P.starA, y0: 0, y1: Math.max(300, hy - 250), seed: 3, ox: -cam.x * 0.02 });
  if (P.moonA > 0.01) K.moon(ctx, W * 0.24 - cam.x * 0.01, hy - 1180, 30, P.moonA, { phase: 0.32, side: -1 });
  if (P.sunA > 0.01) { const sx = P.sunX * W - cam.x * 0.02, sy = hy - P.sunH; K.glow(ctx, sx, sy, 420, P.glowC, 0.22 * P.sunA); K.sun(ctx, sx, sy, 26, P.sunA, { col: '#fff6df', halo: P.glowC }); }
  if (P.birds !== 0 && P.starA < 0.5) birds(ctx, cam, t);
  // clouds: day / warm / night tints cross-faded
  const ca = P.cloudA, wd = (1 - P.cw) * (1 - P.cn), ww = P.cw * (1 - P.cn), wn = P.cn;
  const y = hy - 1420, drift = -(t * 8 + cam.x * 0.03);
  for (const [i, a] of [[0, wd], [1, ww], [2, wn]]) {
    if (a * ca < 0.01) continue;
    ctx.save(); ctx.globalAlpha = a * ca;
    const c = A.clouds[i], cw = c.width;
    for (let x = ((drift % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(c, x, y, cw, c.height);
    ctx.restore();
  }
}
function birds(ctx, cam, t) {
  for (let k = 0; k < 6; k++) {
    const u = ((t * 0.02 + k * 0.011 + 0.3) % 1.4) - 0.2, x = W * (1.1 - u) - cam.x * 0.05 + k * 28, y = cam.hy - 820 - 50 * Math.sin(u * 4 + k) + (k % 3) * 22;
    if (y < -20 || y > H) continue;
    const f = Math.sin(t * 7 + k * 1.7), w = 12 + (k % 2) * 3;
    ctx.save(); ctx.strokeStyle = 'rgba(60,52,66,0.7)'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - w, y - f * 6); ctx.quadraticCurveTo(x - w * 0.4, y - 3 - f * 3, x, y); ctx.quadraticCurveTo(x + w * 0.4, y - 3 - f * 3, x + w, y - f * 6); ctx.stroke(); ctx.restore();
  }
}
function land(ctx, cam, t, P) {
  K.drawLayer(ctx, cam, A.far, 0);
  K.haze(ctx, cam.hy - 40, 90, P.hazeC, P.hazeA);
  K.drawLayer(ctx, cam, A.mid, 0);
  K.haze(ctx, cam.hy + 10, 50, P.hazeC, P.hazeA * 0.6);
  K.drawLayer(ctx, cam, A.ground, 0);
}
// a palm sprite at world (X, Y) on layer depth p, scale sc; its crown sways in the breeze
function palm(ctx, cam, i, X, Y, sc, t, p = 1) {
  const S = A.palms[i % A.palms.length], [x, y, z] = K.proj(cam, X, Y, p), s = z * sc;
  if (x + S.c.width * s < -50 || x - S.c.width * s > W + 50 || y - S.c.height * s > H) return;
  ctx.save(); ctx.translate(x, y); ctx.transform(1, 0, 0.018 * Math.sin(t * 0.8 + i * 1.3), 1, 0, 0);
  ctx.drawImage(S.c, -S.bx * s, -S.by * s, S.c.width * s, S.c.height * s); ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.3; ctx.drawImage(K.glowSprite('#2a1a10'), x - 120 * s, y - 14 * s, 240 * s, 30 * s); ctx.restore();
}
// a painted facade standing with its base at world (X0, Yb) (left edge X0)
function facade(ctx, cam, F, X0, Yb, p = 1, sc = 1) {
  const [x, y, z] = K.proj(cam, X0, Yb, p), s = z * sc;
  if (x > W + 20 || x + F.c.width * s < -20) return null;
  ctx.drawImage(F.c, x, y - F.by * s, F.c.width * s, F.c.height * s);
  return { x, y, s };
}
function doorRect(cam, F, X0, Yb) {
  const d = F.f.door, [x, y, z] = K.proj(cam, X0 + d.x, Yb, 1);
  return { x, y: y - d.h * z, w: d.w * z, h: d.h * z, z };
}
// the house door (hole): the dark room behind, the leaf (open 0..1, swung inwards), a lamp at night
function houseDoor(ctx, cam, X0, Yb, open, P) {
  const r = doorRect(cam, A.house, X0, Yb);
  ctx.drawImage(A.houseIn, r.x, r.y, r.w, r.h + 2);
  if (P.lamp > 0.02) K.glow(ctx, r.x + r.w * 0.7, r.y + r.h * 0.45, r.w * 1.4, '#ffb45a', 0.55 * P.lamp * open);
  // the leaf, hinged on the left, swinging into the room
  const lw = r.w * (1 - 0.82 * open), sk = r.h * 0.05 * open;
  ctx.save(); ctx.beginPath(); ctx.moveTo(r.x, r.y); ctx.lineTo(r.x + lw, r.y + sk); ctx.lineTo(r.x + lw, r.y + r.h - sk * 0.5); ctx.lineTo(r.x, r.y + r.h); ctx.closePath(); ctx.clip();
  ctx.fillStyle = K.shade('#7a5232', -0.45 * open); ctx.fillRect(r.x, r.y, r.w, r.h);
  for (let i = 1; i < 4; i++) { ctx.fillStyle = 'rgba(20,12,6,0.4)'; ctx.fillRect(r.x + (lw * i) / 4 - 1, r.y, 2, r.h); }
  ctx.fillStyle = '#2a1d14'; for (const yy of [0.15, 0.5, 0.85]) for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(r.x + 6 * r.z + (i * (lw - 12 * r.z)) / 3, r.y + r.h * yy, 2.4 * r.z, 0, K.TAU); ctx.fill(); }
  ctx.restore();
  return r;
}
function mosqueDoor(ctx, cam, X0, Yb, P, t) {
  const r = doorRect(cam, A.mosque, X0, Yb), ex = r.w * 0.35;
  ctx.drawImage(A.mosqueIn, r.x - ex, r.y - r.h * 0.05, r.w + ex * 2, r.h * 1.1);
  // shafts of light through the frond roof, drifting slowly
  ctx.save(); ctx.beginPath(); ctx.rect(r.x, r.y, r.w, r.h); ctx.clip(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 4; i++) {
    const xx = r.x + r.w * (0.15 + 0.25 * i) + Math.sin(t * 0.2 + i) * 6 * r.z, a = (0.035 + 0.025 * Math.sin(t * 0.5 + i * 2)) * (1 - P.inner * 0.8);
    const g = ctx.createLinearGradient(xx, r.y, xx - r.w * 0.3, r.y + r.h); g.addColorStop(0, K.rgba('#ffe6b0', a)); g.addColorStop(1, K.rgba('#ffe6b0', 0));
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(xx, r.y); ctx.lineTo(xx + 10 * r.z, r.y); ctx.lineTo(xx - r.w * 0.25, r.y + r.h); ctx.lineTo(xx - r.w * 0.35, r.y + r.h); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  return r;
}
// the call to prayer, in picture only: soft rings travelling out from the caller (no voice, no sign from the sky)
function rings(ctx, cx, cy, t, t0, t1, scale, a = 1, period = 1.6) {
  if (t < t0 || t > t1 + 3) return;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  for (let k = Math.max(0, Math.floor((t - t0 - 3.2) / period)); k <= Math.floor((t - t0) / period); k++) {
    const b = t0 + k * period; if (b > t1) break;
    const age = t - b; if (age < 0 || age > 3.2) continue;
    const u = age / 3.2, R = (30 + 900 * Math.pow(u, 0.85)) * scale, al = a * 0.75 * Math.pow(1 - u, 1.3) * Math.min(1, age * 4);
    ctx.strokeStyle = K.rgba('#ffe7b4', al); ctx.lineWidth = Math.max(2, 6 * scale * (1 - u * 0.5));
    for (const [a0, a1] of [[Math.PI - 0.75, Math.PI + 0.55], [-0.55, 0.75]]) { ctx.beginPath(); ctx.arc(cx, cy, R, a0, a1); ctx.stroke(); }
    ctx.strokeStyle = K.rgba('#ffd890', al * 0.35); ctx.lineWidth *= 4;
    for (const [a0, a1] of [[Math.PI - 0.7, Math.PI + 0.5], [-0.5, 0.7]]) { ctx.beginPath(); ctx.arc(cx, cy, R, a0, a1); ctx.stroke(); }
  }
  ctx.restore();
}
function grade(ctx, P) {
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.gradeA; ctx.fillStyle = P.grade; ctx.fillRect(0, 0, W, H); ctx.restore();
}

// ------------------------------------------------------------------ the blind man (and the other men)
// careful walk: short steps, the far hand a little forward, the staff sweeping ahead and tapping between the steps
function blindWalk(dist) {
  const p = K.walkPose(dist / MH, { stride: STR, lift: 0.04, swing: 0.1, lean: 0.03 });
  const ph = p.ph, u = (((ph * 2 - 0.5) % 1) + 1) % 1;
  p.hands[1] = [0.17, -0.55 + 0.01 * Math.sin(ph * K.TAU * 2)];
  p.hands[0] = [0.18 + 0.025 * Math.sin(ph * K.TAU), -0.64];
  p.headTilt = -0.07;
  let tx, ty;
  if (u < 0.35) { tx = K.lerp(0.5, 0.415, u / 0.35); ty = 0; } else { const v = (u - 0.35) / 0.65; tx = K.lerp(0.415, 0.5, K.ease.inOutSine(v)) + 0.03 * Math.sin(Math.PI * v); ty = -0.045 * Math.sin(Math.PI * v); }
  p.staff = [tx, ty];
  return p;
}
function blindStand(o = {}) {
  const p = K.standPose({ lean: o.lean ?? 0.02, headTilt: o.head ?? -0.06 });
  p.hands = [o.far || [0.02, -0.5], o.near || [0.17, -0.55]];
  p.staff = o.staff || [0.34, 0];
  return p;
}
// draw the blind man at world (X, Y); his staff from its tip through his near hand
function blindMan(ctx, cam, X, Y, facing, pose, P, opts = {}) {
  const [x, y, z] = K.proj(cam, X, Y, 1), s = MH * z * dS(Y);
  K.figure(ctx, x, y, s, facing, pose, LK.blind, light(P), { shadowA: P.shadowA, ...opts });
  if (pose.staff) {
    const hx = x + facing * (pose.hands[1][0] + 0.01) * s, hy = y + (pose.hands[1][1] + 0.01) * s;
    const tx = x + facing * pose.staff[0] * s, ty = y + pose.staff[1] * s + (pose.staffDY || 0) * z;
    const dx = hx - tx, dy = hy - ty, d = Math.hypot(dx, dy) || 1, ex = hx + (dx / d) * 0.12 * s, ey = hy + (dy / d) * 0.12 * s;
    ctx.save(); ctx.globalAlpha = opts.alpha ?? 1; ctx.lineCap = 'round';
    ctx.strokeStyle = '#5a3d26'; ctx.lineWidth = Math.max(2, 0.017 * s); ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(ex, ey); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,226,180,0.35)'; ctx.lineWidth = Math.max(1, 0.005 * s); ctx.beginPath(); ctx.moveTo(tx - 0.004 * s, ty); ctx.lineTo(ex - 0.004 * s, ey); ctx.stroke();
    ctx.fillStyle = LK.blind.skin; ctx.beginPath(); ctx.ellipse(hx, hy, 0.027 * s, 0.022 * s, 0, 0, K.TAU); ctx.fill();
    ctx.restore();
  }
  return { x, y, s, top: y - s * 1.02 };
}
function man(ctx, cam, X, Y, facing, pose, look, P, opts = {}) {
  const [x, y, z] = K.proj(cam, X, Y, 1), s = MH * z * dS(Y);
  K.figure(ctx, x, y, s, facing, pose, look, light(P), { shadowA: P.shadowA, ...opts });
  return { x, y, s, top: y - s * 1.02 };
}

// ------------------------------------------------------------------ the three places
// HOUSE: his house (door at X -320+300 .. +470), the neighbour's, a garden wall with palms; far: the caller's roof
const HX = -620, NX = -1320, GX = -60;
const DOORC = HX + 300 + 85;     // the centre of his door (world X)
function houseSet(ctx, cam, t, P, o) {
  sky(ctx, cam, t, P);
  land(ctx, cam, t, P);
  // the caller's tall house beyond the palms (mid distance), the caller on its roof and the rings of the call
  const cs = 0.38, cp = 0.45, CX = 103;
  palm(ctx, cam, 2, CX - 60, -18, 0.42, t, cp);
  const cf = facade(ctx, cam, A.caller, CX, -18, cp, cs);
  palm(ctx, cam, 1, CX + 230, -18, 0.4, t, cp);
  if (cf) {
    const [rx, ry, rz] = K.proj(cam, CX + 230 * cs, -18, cp), roofY = ry - 900 * rz * cs, fs = MH * rz * cs;
    const pose = K.standPose({ lean: -0.03 });
    const up = o.call ? 1 : 0;
    pose.hands = [[0.05 - 0.02 * up, K.lerp(-0.5, -0.9, up)], [0.07, K.lerp(-0.49, -0.9, up)]];
    K.figure(ctx, rx, roofY + 4, fs, -1, pose, LK.caller, light(P), { shadowA: 0.2 });
    o.callerHead = [rx - 0.02 * fs, roofY - 0.92 * fs];
  }
  palm(ctx, cam, 3, NX - 60, FB - 70, 0.95, t);
  palm(ctx, cam, 0, HX + 40, FB - 80, 1.0, t);
  facade(ctx, cam, A.neigh, NX, FB);
  const doorR = houseDoor(ctx, cam, HX, FB, o.open, P);
  o.inside?.(ctx);
  facade(ctx, cam, A.house, HX, FB);
  palm(ctx, cam, 2, GX + 40, FB - 60, 1.0, t);
  palm(ctx, cam, 1, GX + 640, FB - 50, 0.92, t);
  palm(ctx, cam, 3, GX + 980, FB - 40, 1.05, t);
  facade(ctx, cam, A.gwall, GX, FB - 10);
  // lamp in his window (night)
  if (P.lamp > 0.02) { const [wx, wy, wz] = K.proj(cam, HX + 120, FB - 440, 1); o.lamps.push([wx, wy, 70 * wz, P.lamp * (o.winLamp ?? 1)]); }
  if (o.open > 0.05 && P.lamp > 0.02) o.lamps.push([doorR.x + doorR.w * 0.5, doorR.y + doorR.h * 0.55, doorR.w * 1.3, P.lamp * o.open * 0.7]);
  return doorR;
}
// PATH: garden walls, palms, a water channel with a plank across the lane
const CH = 1040, CW = 150;        // the water channel crossing the lane (X CH .. CH+CW); a narrow plank lies across it
const PATH_PALMS = [[-560, 0, 1.0], [-220, 2, 1.08], [120, 1, 0.95], [420, 3, 1.1], [760, 0, 1.02], [1110, 2, 1.12], [1400, 1, 0.98], [1600, 3, 1.05], [1900, 0, 1.0], [2250, 2, 1.1], [2600, 1, 0.96]];
function pathSet(ctx, cam, t, P, o) {
  sky(ctx, cam, t, P);
  land(ctx, cam, t, P);
  for (const [X, i, sc] of PATH_PALMS) palm(ctx, cam, i, X, FB - 70, sc, t);
  for (const w of A.walls) facade(ctx, cam, w.f, w.x0, FB - 20);
  pebbles(ctx, cam);
  channel(ctx, cam, t);
}
// crisp pebbles on the lane in close shots (the painted ground goes soft when the camera is near)
function pebbles(ctx, cam) {
  const zp = cam.z;
  if (zp < 1.8) return;
  const Xl = (-40 - cam.cx) / zp + cam.x, Xr = (W + 40 - cam.cx) / zp + cam.x;
  for (let i = Math.floor(Xl / 22); i <= Math.ceil(Xr / 22); i++) {
    if (K.rnd(i, 61) < 0.35) continue;
    const X = i * 22 + K.rr(i, 62, 0, 18), Y = GY + K.rr(i, 63, -60, 160), r = K.rr(i, 64, 1.2, 3.8);
    if (X > CH - 10 && X < CH + CW + 10) continue;
    const [px, py, z] = K.proj(cam, X, Y, 1);
    ctx.fillStyle = 'rgba(70,48,30,0.35)'; ctx.beginPath(); ctx.ellipse(px + r * 0.4 * z, py + r * 0.4 * z, r * 1.6 * z, r * 0.6 * z, 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = K.shade('#9a7c5c', (K.rnd(i, 65) - 0.5) * 0.4); ctx.beginPath(); ctx.ellipse(px, py, r * 1.4 * z, r * 0.8 * z, 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = 'rgba(255,238,206,0.45)'; ctx.beginPath(); ctx.ellipse(px - r * 0.4 * z, py - r * 0.3 * z, r * 0.7 * z, r * 0.3 * z, 0, 0, K.TAU); ctx.fill();
  }
}
const PLANK = { x0: CH - 36, x1: CH + CW + 36, y0: GY - 15, y1: GY + 15, th: 10 };
function channel(ctx, cam, t) {
  const q = (X, Y) => K.proj(cam, X, Y, 1);
  const pts = [q(CH + 6, FB - 22), q(CH + CW - 6, FB - 22), q(CH + CW + 20, GY + 900), q(CH - 20, GY + 900)];
  ctx.save(); ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath();
  const g = ctx.createLinearGradient(0, pts[0][1], 0, pts[2][1]); g.addColorStop(0, '#6a8a90'); g.addColorStop(0.5, '#3f6270'); g.addColorStop(1, '#2a4656');
  ctx.fillStyle = g; ctx.fill(); ctx.clip();
  // the water flows towards the camera: moving glints
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 60; i++) {
    const Y = FB - 20 + ((i * 31 + t * 70) % 930), X = CH + 14 + K.rnd(i, 81) * (CW - 28), [x, y, z] = q(X, Y);
    ctx.fillStyle = K.rgba('#d8f0ff', 0.22 + 0.2 * K.rnd(i, 82)); ctx.beginPath(); ctx.ellipse(x, y, (6 + 8 * K.rnd(i, 83)) * z, 1.3 * z, 0, 0, K.TAU); ctx.fill();
  }
  ctx.restore();
  // banks: dark wet edges with a light lip
  ctx.save(); ctx.lineCap = 'round';
  for (const [a, b] of [[pts[0], pts[3]], [pts[1], pts[2]]]) {
    ctx.strokeStyle = 'rgba(60,40,24,0.7)'; ctx.lineWidth = 7 * cam.z; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,236,200,0.35)'; ctx.lineWidth = 2 * cam.z; ctx.beginPath(); ctx.moveTo(a[0] - 4 * cam.z, a[1]); ctx.lineTo(b[0] - 4 * cam.z, b[1]); ctx.stroke();
  }
  ctx.restore();
  // the plank: a narrow board along the lane
  const a = q(PLANK.x0, PLANK.y0), b = q(PLANK.x1, PLANK.y0), c = q(PLANK.x1, PLANK.y1), d = q(PLANK.x0, PLANK.y1), z = cam.z;
  ctx.save();
  ctx.drawImage(K.glowSprite('#0a1418'), d[0], d[1] - 2 * z, c[0] - d[0], 22 * z);
  ctx.fillStyle = '#5e4028'; ctx.beginPath(); ctx.moveTo(d[0], d[1]); ctx.lineTo(c[0], c[1]); ctx.lineTo(c[0], c[1] + PLANK.th * z); ctx.lineTo(d[0], d[1] + PLANK.th * z); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#a57d52'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(70,46,26,0.45)'; ctx.lineWidth = 1.2 * z; ctx.beginPath(); ctx.moveTo(K.lerp(a[0], d[0], 0.5), K.lerp(a[1], d[1], 0.5)); ctx.lineTo(K.lerp(b[0], c[0], 0.5), K.lerp(b[1], c[1], 0.5)); ctx.stroke();
  ctx.fillStyle = 'rgba(255,236,200,0.3)'; ctx.fillRect(a[0], a[1], b[0] - a[0], 2 * z);
  ctx.restore();
}
// a few ripples where the staff dipped into the water
function ripple(ctx, x, y, z, age) {
  if (age < 0 || age > 1.2) return;
  ctx.save(); ctx.strokeStyle = K.rgba('#e8f6ff', 0.6 * (1 - age / 1.2)); ctx.lineWidth = 2 * z;
  for (const k of [0, 0.25]) { const u = Math.max(0, age - k); ctx.beginPath(); ctx.ellipse(x, y, (6 + 60 * u) * z, (2 + 14 * u) * z, 0, 0, K.TAU); ctx.stroke(); }
  if (age < 0.4) for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * 0.35, d = 30 * age * z * 3; ctx.fillStyle = K.rgba('#e8f6ff', 0.7 * (1 - age / 0.4)); ctx.beginPath(); ctx.arc(x + Math.cos(a) * d, y + Math.sin(a) * d - 40 * age * z * (1 - age * 2), 2.2 * z, 0, K.TAU); ctx.fill(); }
  ctx.restore();
}
// MOSQUE: the long wall (door at X 600..790), palms behind it, a palm by the lane
const MX = 0, MDOOR = MX + 600 + 95;
function mosqueSet(ctx, cam, t, P, o) {
  sky(ctx, cam, t, P);
  land(ctx, cam, t, P);
  for (const [X, i, sc] of [[-520, 1, 1.05], [140, 0, 1.15], [1060, 2, 1.2], [1500, 3, 1.1], [2050, 1, 1.0]]) palm(ctx, cam, i, X, FB - 110, sc, t);
  const r = mosqueDoor(ctx, cam, MX, FB, P, t);
  if (P.inner > 0.02) o.lamps.push([r.x + r.w * 0.5, r.y + r.h * 0.6, r.w * 1.6, P.inner * 0.6]);
  o.inside?.(ctx);
  facade(ctx, cam, A.mosque, MX, FB);
  palm(ctx, cam, 0, -380, FB + 8, 1.05, t);
  return r;
}
function foreground(ctx, cam, t, P, trunks = []) {
  for (const X of trunks) { const [x] = K.proj(cam, X, 0, 1.5); if (x > -200 && x < W + 200) ctx.drawImage(A.trunk, x - 130 * cam.z, 0, 260 * cam.z, H); }
  K.drawLayer(ctx, cam, A.fg, 0);
}
function finish(ctx, cam, t, P, o) {
  grade(ctx, P);
  for (const [x, y, r, a] of o.lamps) K.glow(ctx, x, y, r, '#ffb45a', 0.7 * a);
  if (P.glowA > 0) K.glow(ctx, P.sunX * W, cam.hy - P.sunH * 0.6, 1300, P.glowC, P.glowA, 'lighter', 0.55);
  if (P.dust > 0.02) K.motes(ctx, t, { n: 30, y0: 500, y1: 1700, col: '#ffe8bf', a: P.dust, r: [1.2, 3], rise: 8, seed: 91 });
}

// ------------------------------------------------------------------ shots
const cam0 = () => K.makeCam();
const O = () => ({ lamps: [], open: 0 });
// S1 dawn: the call; he stands at his door, steps out, pulls it shut, sets off
const W1 = [[5.4, DOORC + 30, FB + 26], [6.4, DOORC + 140, GY - 10], [9.6, DOORC + 140 + 3.2 * V, GY]];
function walkPoseAt(p) { return p.moving ? blindWalk(p.dist) : null; }
function sHouseDawn(ctx, t, opts) {
  const { t0 = 0, cover = true, walk = W1, open0 = 0.75, closeAt = 6.05, openAt = null, toD } = opts;
  const cam = cam0();
  cam.z = opts.cam.z(t); cam.x = opts.cam.x(t); cam.hy = opts.cam.hy(t);
  const P = K.palAt(t, toD);
  const o = O();
  o.call = true;
  o.open = openAt != null ? io(t, openAt, openAt + 0.6) * (1 - io(t, closeAt, closeAt + 0.55)) * open0 : open0 * (1 - io(t, closeAt, closeAt + 0.55));
  o.winLamp = opts.winLamp ?? 1;
  houseSet(ctx, cam, t, P, o);
  // the man
  if (walk) {
    const p = pathAt(t, walk);
    let pose, facing = 1;
    if (t < walk[0][0]) {
      const lis = Math.sin(t * 1.3) * 0.03;
      pose = blindStand({ head: -0.13 + lis, far: [0.06, -0.52], staff: [0.3, 0] });
    } else if (p.moving) {
      pose = blindWalk(p.dist);
      if (t > closeAt - 0.4 && t < closeAt + 0.4) pose.hands[0] = [-0.2, -0.56];   // pulls the door shut behind him
    } else pose = blindStand({});
    const vis = opts.hideBefore != null ? io(t, opts.hideBefore, opts.hideBefore + 0.35) : 1;
    if (vis > 0) {
      const fig = blindMan(ctx, cam, p.X, p.Y, facing, pose, P, { alpha: vis, shadowA: P.shadowA * vis });
      ANCH.blind = [fig.x + 40, fig.top - 40];
    }
  }
  foreground(ctx, cam, t, P);
  finish(ctx, cam, t, P, o);
  if (o.callerHead) rings(ctx, o.callerHead[0], o.callerHead[1], t, opts.ringT[0], opts.ringT[1], cam.z * 0.9, opts.ringA ?? 1);
  return { cam, o };
}
const TOD_S1 = [[0, TOD.dawn], [9.6, TOD.sunrise]];
function S1(ctx, t) {
  sHouseDawn(ctx, t, { toD: TOD_S1, ringT: [-3, 7.4],
    cam: { z: (t) => kf(t, [[0, 1.1], [1.0, 1.1], [5.4, 1.16], [9.6, 1.25]]), x: (t) => kf(t, [[0, -105], [1.0, -105], [5.4, -95], [9.6, 150]]), hy: (t) => kf(t, [[0, 1272], [1.0, 1272], [5.4, 1250], [9.6, 1130]]) } });
}
// S2 the long path (tracking), the channel (close), on again (wide)
const STOPX = 200 + 6.8 * V;                                       // 965: his toes at the edge of the water
const W2a = [[9.2, 200, GY], [16.0, STOPX, GY]];
const W2b = [[17.0, STOPX, GY], [19.9, STOPX + 2.9 * V, GY]];
function pathMan(ctx, cam, t, P, walks, extra) {
  let p = null, pose = null;
  for (const w of walks) if (t >= w[0][0] && t <= w[w.length - 1][0]) { p = pathAt(t, w); pose = blindWalk(p.dist); }
  if (!p) {
    // standing at the edge of the water: the staff reaches out, dips into the water beside the plank, lifts, and finds
    // the board (16.0 .. 17.0)
    const X = STOPX, dip = pulse(t, 16.05, 16.3, 16.45, 16.6), find = io(t, 16.55, 16.8);
    const st = [K.lerp(0.42, 0.44, dip), -0.05 * Math.sin(Math.PI * K.prog(t, 16.0, 16.3)) + 0.03 * dip];
    if (t > 16.45) { st[0] = K.lerp(0.44, 0.4, find); st[1] = -0.06 * Math.sin(Math.PI * K.prog(t, 16.45, 16.8)) - 0.028 * find; }
    pose = blindStand({ lean: 0.07, head: 0.03, far: [0.17, -0.62], staff: st, near: [0.19, -0.52] });
    pose.staffDY = 46 * dip;                                         // the tip goes in front of the board, into the water
    p = { X, Y: GY };
  }
  extra?.(pose);
  return blindMan(ctx, cam, p.X, p.Y, 1, pose, P);
}
function S2a(ctx, t) {
  const cam = cam0(), X = pathAt(t, W2a).X, P = K.palAt(t, [[9.2, TOD.sunrise], [15, TOD.morning]]), o = O();
  cam.z = 1.32; cam.x = X + 70 + 20 * Math.sin(t * 0.3); cam.hy = 960;
  pathSet(ctx, cam, t, P, o);
  const fig = pathMan(ctx, cam, t, P, [W2a]);
  ANCH.blind = [fig.x + 60, fig.top - 50];
  foreground(ctx, cam, t, P);
  finish(ctx, cam, t, P, o);
}
function S2b(ctx, t) {      // close on the ground: the staff tip, the water, the plank, his feet
  const cam = cam0(), P = TOD.morning, o = O();
  cam.z = kf(t, [[15.0, 3.6], [17.6, 3.9]]); cam.x = kf(t, [[15.0, 990], [16.0, 1050], [17.6, 1110]]); cam.hy = 1480 - GY * cam.z;
  pathSet(ctx, cam, t, P, o);
  pathMan(ctx, cam, t, P, [W2a, W2b]);
  const [tx, ty, tz] = K.proj(cam, STOPX + 0.44 * MH, GY + 46, 1);
  ripple(ctx, tx, ty, tz, t - 16.32);
  foreground(ctx, cam, t, P);
  finish(ctx, cam, t, P, o);
}
function S2c(ctx, t) {
  const cam = cam0(), P = TOD.morning, o = O();
  cam.z = kf(t, [[17.6, 1.5], [20.4, 0.82]]); cam.x = kf(t, [[17.6, 1060], [20.4, 1230]]); cam.hy = kf(t, [[17.6, 900], [20.4, 1180]]);
  pathSet(ctx, cam, t, P, o);
  pathMan(ctx, cam, t, P, [W2b]);
  foreground(ctx, cam, t, P);
  finish(ctx, cam, t, P, o);
}
// S3 the mosque doorway
const W3 = [[19.6, 300, GY], [20.6, 300 + V, GY], [21.5, 540, FB + 48]];
const SPOT = [540, FB + 48];
function atDoor(t) {
  // standing at the doorway: taps the threshold, speaks (open hand, then a sweep back the way he came), hand on chest,
  // bows his thanks, turns to go
  const tap = (a) => 0.05 * pulse(t, a - 0.18, a - 0.08, a, a + 0.06);
  let staff = [0.36, -0.05 * pulse(t, 21.55, 21.65, 21.75, 21.85) - 0.05 * pulse(t, 22.0, 22.1, 22.2, 22.3)];
  const speak = pulse(t, 22.6, 23.1, 24.4, 24.8), back = pulse(t, 24.6, 25.1, 26.4, 26.9);
  const chest = pulse(t, 27.8, 28.4, 36.6, 37.0), bow = pulse(t, 35.8, 36.2, 36.4, 36.8);
  let far = [0.02, -0.5];
  far = [K.lerp(far[0], 0.26, speak), K.lerp(far[1], -0.62, speak)];
  far = [K.lerp(far[0], -0.2, back), K.lerp(far[1], -0.6, back)];
  far = [K.lerp(far[0], 0.07, chest), K.lerp(far[1], -0.68, chest)];
  const head = -0.04 + 0.12 * pulse(t, 27.8, 28.6, 33.2, 34.0) - 0.06 * speak + 0.2 * bow;
  return blindStand({ lean: 0.03 + 0.22 * bow, head, far, staff });
}
function mosqueMan(ctx, cam, t, P) {
  if (t < W3[W3.length - 1][0]) { const p = pathAt(t, W3); return blindMan(ctx, cam, p.X, p.Y, 1, p.moving ? blindWalk(p.dist) : blindStand({}), P); }
  if (t < 37.0) return blindMan(ctx, cam, SPOT[0], SPOT[1], 1, atDoor(t), P);
  // turns and walks away (S3c-S4), stops, turns back towards the doorway
  const f = turnF(t, 37.0, 1, -1);
  const p = pathAt(t, W4);
  if (t < 37.3) return blindMan(ctx, cam, SPOT[0], SPOT[1], f, blindStand({}), P);
  if (p.moving) return blindMan(ctx, cam, p.X, p.Y, -1, blindWalk(p.dist), P);
  const ff = turnF(t, 40.0, -1, 1, 0.4);
  const nod = 0.17 * Math.max(0, Math.sin((t - 46.9) * 7)) * (t > 46.9 && t < 47.9 ? 1 : 0);
  const chest = pulse(t, 47.3, 47.8, 49.3, 49.8), grip = io(t, 50.1, 50.5);
  const far = [K.lerp(0.04, 0.07, chest), K.lerp(-0.5, -0.68, chest)];
  const pose = blindStand({ lean: K.lerp(0.04, -0.02, grip), head: K.lerp(-0.1, -0.14, io(t, 45, 46)) + nod, far: grip > 0 ? [K.lerp(far[0], 0.15, grip), K.lerp(far[1], -0.6, grip)] : far,
    staff: [0.3, -0.05 * pulse(t, 50.45, 50.55, 50.62, 50.7)] });
  if (t > 39.8 && t < 40.0) pose.headTilt = -0.02;
  return blindMan(ctx, cam, p.X, p.Y, ff, pose, P);
}
const W4 = [[37.3, 540, FB + 48], [38.2, 440, GY - 4], [39.8, 440 - 1.6 * V, GY - 4]];
function mosqueShot(ctx, t, camK, P, anchors) {
  const cam = cam0(), o = O();
  cam.z = kf(t, camK.z); cam.x = kf(t, camK.x); cam.hy = kf(t, camK.hy);
  const r = mosqueSet(ctx, cam, t, P, o);
  const fig = mosqueMan(ctx, cam, t, P);
  anchors?.(fig, r, cam);
  foreground(ctx, cam, t, P);
  finish(ctx, cam, t, P, o);
}
function S3a(ctx, t) {
  mosqueShot(ctx, t, { z: [[19.6, 0.95], [23.3, 1.12], [27.2, 1.2]], x: [[19.6, 330], [23.3, 560], [27.2, 585]], hy: [[19.6, 1160], [27.2, 1110]] }, TOD.morning,
    (fig) => { ANCH.noguide = [fig.x + 30, fig.top - 50]; });
}
function S3b(ctx, t) {
  mosqueShot(ctx, t, { z: [[27.4, 2.5], [35.4, 2.7]], x: [[27.4, 575], [35.4, 610]], hy: [[27.4, 985], [35.4, 960]] }, TOD.morning,
    (fig) => { ANCH.asked = [W / 2, Math.max(260, fig.top - 60)]; });
}
function S3insert(ctx, t) {     // his house, far away, in the morning (what he asks: to pray in his house)
  sHouseDawn(ctx, t, { toD: [[0, TOD.morning]], walk: null, open0: 0, ringT: [-9, -9], winLamp: 0,
    cam: { z: (t) => kf(t, [[30.4, 0.95], [33.2, 1.12]]), x: (t) => kf(t, [[30.4, -240], [33.2, -200]]), hy: (t) => 1220 } });
  ANCH.asked = [W / 2, 520];
}
function S3c(ctx, t) {
  mosqueShot(ctx, t, { z: [[35.4, 1.45], [37.9, 1.5]], x: [[35.4, 560], [37.9, 520]], hy: [[35.4, 1030], [37.9, 1030]] }, TOD.morning,
    (fig) => { ANCH.granted = [fig.x, fig.top - 50]; });
}
function S4(ctx, t) {
  mosqueShot(ctx, t, { z: [[37.9, 1.0], [42.3, 1.3]], x: [[37.9, 410], [42.3, 390]], hy: [[37.9, 1150], [42.3, 1060]] }, TOD.morning,
    (fig) => { ANCH.called = [fig.x + 40, fig.top - 50]; });
}
function S5insert(ctx, t) {    // the call reaching his roof at dawn
  sHouseDawn(ctx, t, { toD: [[0, TOD.dawn]], walk: null, open0: 0, ringT: [41.4, 45.6], ringA: 1.2,
    cam: { z: (t) => kf(t, [[42.3, 0.8], [45.2, 0.9]]), x: (t) => kf(t, [[42.3, 40], [45.2, 0]]), hy: (t) => kf(t, [[42.3, 1240], [45.2, 1200]]) } });
  ANCH.hear = [W / 2, 640];
}
function S5back(ctx, t) {
  mosqueShot(ctx, t, { z: [[44.9, 1.35], [46.3, 1.42]], x: [[44.9, 420], [46.3, 430]], hy: [[44.9, 1060], [46.3, 1050]] }, TOD.morning,
    (fig, r) => { ANCH.hear = [r.x + r.w * 0.3, r.y - 30]; });
}
function S6(ctx, t) {
  mosqueShot(ctx, t, { z: [[46.3, 1.75], [53.6, 1.95]], x: [[46.3, 470], [53.6, 500]], hy: [[46.3, 970], [53.6, 950]] }, K.palAt(t, [[46.3, TOD.morning], [50.2, TOD.morning], [52.5, TOD.sunrise]]),
    (fig, r) => { ANCH.yes = [fig.x - 20, fig.top - 50]; ANCH.respond = [Math.min(W - 200, r.x + r.w * 0.2), Math.max(300, r.y - 40)]; });
}
// S7 day after day
const W7a = [[54.5, DOORC + 30, FB + 26], [55.5, DOORC + 140, GY - 10], [57.0, DOORC + 140 + 1.5 * V, GY]];
function S7a(ctx, t) {
  sHouseDawn(ctx, t, { toD: [[53.2, TOD.night], [57.0, TOD.predawn]], walk: W7a, open0: 0.8, openAt: 53.8, closeAt: 55.15, ringT: [52.8, 56.4], hideBefore: 54.2,
    cam: { z: (t) => kf(t, [[53.0, 0.92], [57.0, 1.0]]), x: (t) => kf(t, [[53.0, -100], [57.0, 20]]), hy: (t) => kf(t, [[53.0, 1260], [57.0, 1220]]) } });
}
const W7b = [[56.4, 700, GY], [60.2, 700 + 3.8 * V, GY]];
function S7b(ctx, t) {
  const cam = cam0(), X = pathAt(t, W7b).X, P = TOD.noon, o = O();
  cam.z = 1.15; cam.x = X + 90; cam.hy = 1030;
  pathSet(ctx, cam, t, P, o);
  pathMan(ctx, cam, t, P, [W7b]);
  foreground(ctx, cam, t, P);
  finish(ctx, cam, t, P, o);
}
// sunset: other men go in; he reaches the doorway, his staff finds the threshold, he goes in
const W7c = [[59.4, 20, GY], [63.0, 20 + 3.6 * V, GY], [63.9, 545, FB + 40]];
const IN7 = [[64.5, 545, FB + 40], [65.3, 640, FB + 6], [66.3, 690, FB - 50]];
const WW1 = [[59.4, 1360, GY + 24], [62.6, 860, GY + 12], [63.5, 740, FB + 26], [64.4, 700, FB - 50]];
const WW2 = [[59.4, 60, GY - 8], [62.1, 520, GY - 8], [62.9, 650, FB + 20], [63.7, 690, FB - 50]];
// at dusk two more men come to the call
const WW3 = [[66.0, -260, GY + 10], [70.0, 560, GY + 10], [70.9, 660, FB + 20], [71.7, 690, FB - 50]];
const WW4 = [[67.2, 1500, GY - 10], [71.4, 820, GY - 10], [72.2, 735, FB + 20], [73.0, 705, FB - 50]];
function S7c(ctx, t) {
  const cam = cam0(), P = K.palAt(t, [[59.4, TOD.sunset], [64, TOD.sunset], [70, TOD.dusk]]), o = O();
  cam.z = kf(t, [[59.4, 1.0], [64.0, 0.95], [70.0, 0.86], [75, 0.84]]); cam.x = kf(t, [[59.4, 300], [63.5, 520], [75, 620]]); cam.hy = kf(t, [[59.4, 1180], [62.0, 1230], [70, 1300], [75, 1310]]);
  const men = [];
  const doorIn = (Y) => Y < FB - 2;
  const addMan = (k, look) => {
    const p = pathAt(t, k);
    if (t > k[k.length - 1][0] + 0.2 || t < k[0][0]) return;
    const f = p.dir ?? (look === LK.w1 ? -1 : 1);
    const pose = p.moving ? K.walkPose(p.dist / MH, { stride: 0.62, lean: 0.05 }) : K.standPose({});
    const a = 1 - io(t, k[k.length - 1][0] - 0.5, k[k.length - 1][0] + 0.2);
    const fc = k[1][1] < k[0][1] ? -1 : 1;
    men.push({ Y: p.Y, inside: doorIn(p.Y), f: (c) => man(c, cam, p.X, p.Y, fc, pose, look, P, { alpha: a, shadowA: P.shadowA * a }) });
  };
  addMan(WW1, LK.w1); addMan(WW2, LK.w2); addMan(WW3, LK.w3); addMan(WW4, LK.w1b);
  // the blind man
  if (t < IN7[IN7.length - 1][0] + 0.2) {
    let p, pose;
    if (t < W7c[W7c.length - 1][0]) { p = pathAt(t, W7c); pose = p.moving ? blindWalk(p.dist) : blindStand({}); }
    else if (t < IN7[0][0]) { p = { X: 545, Y: FB + 40 }; pose = blindStand({ head: -0.1, staff: [0.36, -0.05 * pulse(t, 64.0, 64.1, 64.2, 64.3)] }); }
    else { p = pathAt(t, IN7); pose = blindWalk(p.dist); }
    const a = 1 - io(t, IN7[IN7.length - 1][0] - 0.5, IN7[IN7.length - 1][0] + 0.2);
    men.push({ Y: p.Y, inside: doorIn(p.Y), f: (c) => blindMan(c, cam, p.X, p.Y, 1, pose, P, { alpha: a, shadowA: P.shadowA * a }) });
  }
  o.inside = (c) => {
    // men inside the doorway (drawn behind the wall, seen through the opening)
    const r = doorRect(cam, A.mosque, MX, FB);
    c.save(); c.beginPath(); c.rect(r.x, r.y - 400, r.w, r.h + 400); c.clip();
    men.filter((m) => m.inside).sort((a, b) => a.Y - b.Y).forEach((m) => m.f(c));
    c.restore();
  };
  mosqueSet(ctx, cam, t, P, o);
  men.filter((m) => !m.inside).sort((a, b) => a.Y - b.Y).forEach((m) => m.f(ctx));
  foreground(ctx, cam, t, P);
  finish(ctx, cam, t, P, o);
}

// shot list: [start, draw, dissolve into the next (s)]
const SHOTS = [[0, S1, 0.7], [9.2, S2a, 0], [15.0, S2b, 0], [17.6, S2c, 0.8], [19.6, S3a, 0], [27.4, S3b, 0.5], [30.6, S3insert, 0.5], [33.0, S3b, 0],
  [35.4, S3c, 0], [37.9, S4, 0.5], [42.3, S5insert, 0.45], [44.9, S5back, 0], [46.3, S6, 1.0], [53.6, S7a, 0.7], [56.6, S7b, 0.8], [59.6, S7c, 0]];
function draw(ctx, t) {
  for (const k in ANCH) delete ANCH[k];
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][0]) i--;
  const nb = SHOTS[i + 1], pb = SHOTS[i], prevD = i > 0 ? SHOTS[i - 1][2] : 0;
  if (nb && pb[2] > 0 && t > nb[0] - pb[2] / 2) return dissolve(ctx, t, pb[1], nb[1], K.prog(t, nb[0] - pb[2] / 2, nb[0] + pb[2] / 2));
  if (i > 0 && prevD > 0 && t < pb[0] + prevD / 2) return dissolve(ctx, t, SHOTS[i - 1][1], pb[1], K.prog(t, pb[0] - prevD / 2, pb[0] + prevD / 2));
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
  style: 'landscape', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 240, bottom: 870 }, hookBias: 0.05,
  endRegion: { top: 200, bottom: 1010 }, endBias: 0.12,
  scrim: 0.36, vignette: 0.42, grain: 0.045,
};
