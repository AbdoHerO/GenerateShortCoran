// h3588 «السواك مطهرة للفم، مرضاة للرب» (narrated by ‘Aishah, may Allah be pleased with her - she is never shown; an-Nasa’i and
// Ahmad): STORY EPISODE for a SAYING (everyday men, no names, no claimed historical event). Built only from the hadith and its
// HadeethEnc explanation («تنظيفَ الأسنانِ بِعُوْدِ شجرةِ الأَرَاك ونحوِه يُطَهِّر الفَمَ من الأوساخ والروائح الكريهة … لأن فيه طاعة لله
// واستجابة لأمره، ولما فيه من النظافة») and its benefit («الأفضل في التسوُّك استعمال عُوْد شجر الأراك»): one day of a tooth-stick, from
// the arak tree to the mosque.
//   0  cover: the market: the old seller on his bench hands a fresh arak stick to the man in white and blue (the title above)
//   1  hook + narrator line: a dry valley at first light, arak trees along the stony wadi bed (NO figure)
//   2  the old man under an arak tree cuts a thin stick from a hanging branch, lays it on his bundle, ties it, shoulders it
//   3  «السواك» the market: bundles of arak sticks on his bench; the man in white and blue comes, points; the seller draws out a
//      stick and holds it up between them
//   4  close: the seller's hands shave the bark from the tip with a small knife; the pale fibres open into a brush
//   5  he hands the tooth-stick over; a coin in return
//   6  close: at the mosque fountain at noon the stick is held under the running water, then shaken
//   7  «مطهرة للفم،» medium: he cleans his teeth with it beside the fountain; facing him across the water another man washes
//   8  «مرضاة للرب» he tucks the stick into his turban and walks with the other man to the prayer hall door; they leave their
//      sandals and go in (the door's inside stays in plain shade: no light)
//   9  evening over the valley of arak trees, birds going home; the hadith page, the source, the brand.
// Nothing for Allah: «مرضاة للرب» is caption text only, over an eye-level courtyard shot; no light from the sky, no rays, no glow on
// anyone, no sun disk under the Prophet's ﷺ words. Never the Prophet ﷺ; ‘Aishah is never shown. Faceless adult men only (the
// close shots show only hands and objects, never a head). No text here: every string comes from render_data.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX, LO, LOX, LB, LBX;
const A = {}, TOPC = [W / 2, 420];

// ------------------------------------------------------------------ the men (distinct, consistent looks)
const LK = {
  Se: { skin: '#a06e48', beard: '#d6cfc2', robe: '#c8955a', wrap: '#f4ecdc', wrapStyle: 'ghutra', trousers: '#6a5030', rolled: true },                 // the arak gatherer and seller
  Bu: { skin: '#c09070', beard: '#1e1610', robe: '#f0ead8', robe2: '#3e5a7a', cloak: true, wrap: '#ffffff', wrapStyle: 'turban', trousers: '#8a8070' }, // the man in white and blue
  Wu: { skin: '#b48a68', beard: '#3a2a1e', robe: '#5a7a52', wrap: '#efe6d0', wrapStyle: 'cap', trousers: '#3e4a38', rolled: true },                    // the man at the fountain
  P1: { skin: '#b07e5a', beard: '#4a3a2a', robe: '#b8743a', wrap: '#ece2cc', wrapStyle: 'turban', trousers: '#5a4430', bundle: '#a88a5a' },
  P2: { skin: '#c8a080', beard: '#2a201a', robe: '#6a4a6e', wrap: '#f2ecde', wrapStyle: 'ghutra', trousers: '#3a3040' },
};
// the tooth-stick: bark and inner wood
const BARK = '#8a6e4a', BARKD = '#6a5236', WOODL = '#eadcb6';

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
const kp = (t, k) => [kf(t, k.map(([a, p]) => [a, p[0]])), kf(t, k.map(([a, p]) => [a, p[1]]))];
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const REST = [[-0.02, -0.5], [0.02, -0.49]];
const breathe = (t, ph = 0) => 0.006 * Math.sin(t * 1.9 + ph);
const cm = (X, z, hy) => ({ x: X, y: 0, z, hy, cx: W / 2 });
const cl = (X, z, sy, Y = GY) => cm(X, z, sy - Y * z);
function handScr(a, i) { const h = a.pose._hands?.[i] || a.pose.hands[i]; return [a.sx + a.facing * h[0] * a.s, a.sy + h[1] * a.s]; }
function loc(a, p) { return [a.sx + a.facing * p[0] * a.s, a.sy + p[1] * a.s]; }
function lerpPose(p, q, u) {
  if (u <= 0) return p; if (u >= 1) return q;
  const L = (a, b) => a.map((v, i) => K.lerp(v, b[i], u));
  return { ...q, hip: L(p.hip, q.hip), lean: K.lerp(p.lean || 0, q.lean || 0, u), feet: p.feet.map((f, i) => L(f, q.feet[i])),
    hands: p.hands.map((h, i) => L(h, q.hands[i])), headTilt: K.lerp(p.headTilt || 0, q.headTilt || 0, u), sway: K.lerp(p.sway || 0, q.sway || 0, u) };
}
const crouchPose = (hands, lean = 0.3, tilt = 0.2) => ({ ...K.standPose({ lean, headTilt: tilt, hands }), hip: [-0.04, -0.3], feet: [[-0.13, 0, 0], [0.15, 0, 0]] });
function poly(x, pts) { x.beginPath(); pts.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); x.closePath(); }

// ------------------------------------------------------------------ the time of day
const P0 = { top: '#3f78c0', mid: '#86b4e0', low: '#d0e4f0', hor: '#eeeedc', glow: '#ffb060', glowA: 0, star: 0, tint: '#141a3c', tintA: 0,
  rim: '#fff2d6', rimA: 0.5, key: '#fff6e6', keyA: 0.2, amb: '#d8e0ff', ambA: 0.04, dir: -1, sh: 0.5, cw: 0, cn: 0, cloudA: 0.85, grade: '#fff2dc', gradeA: 0.06, sunA: 1 };
const T_ = (o) => ({ ...P0, ...o });
const TOD = {
  dawn: T_({ top: '#4a68a6', mid: '#a6a6c8', low: '#f2c6a8', hor: '#ffdcb4', glow: '#ffd0a0', glowA: 0.45, tint: '#6a5a7a', tintA: 0.12, rim: '#ffcfa0', rimA: 0.65, amb: '#6a6a90', ambA: 0.08, cw: 0.8, cloudA: 0.7, dir: -1, grade: '#ffe0d0', gradeA: 0.1, sh: 0.9, sunA: 0.7 }),
  morning: T_({}),
  noon: T_({ top: '#2f6cb6', mid: '#6fa6da', low: '#bcdaee', hor: '#dcecf4', dir: -0.3, sh: 0.22, rimA: 0.4 }),
  golden: T_({ top: '#3a5aa0', mid: '#ae9eb4', low: '#ffc890', hor: '#ffd8a0', glow: '#ffb060', glowA: 0.4, tint: '#8a5a3a', tintA: 0.08, rim: '#ffb46c', rimA: 0.85, cw: 0.9, dir: 1, grade: '#ffd0a0', gradeA: 0.14, sh: 0.8 }),
  sunset: T_({ top: '#34468a', mid: '#9a7aa0', low: '#f0a07a', hor: '#ffc890', glow: '#ff9a58', glowA: 0.5, tint: '#5a3a5a', tintA: 0.16, rim: '#ffb070', rimA: 0.75, dir: 1, cw: 1, cloudA: 0.75, grade: '#ffd0b0', gradeA: 0.12, sh: 1.0, sunA: 0.6 }),
  dusk: T_({ top: '#1e285a', mid: '#54487a', low: '#b8767e', hor: '#ec9c74', glow: '#ff8a50', glowA: 0.36, star: 0.3, tint: '#2a2450', tintA: 0.34, rim: '#ffb070', rimA: 0.35, amb: '#2a2a58', ambA: 0.18, dir: 1, cw: 0.6, cn: 0.4, cloudA: 0.6, gradeA: 0.08, sh: 0, sunA: 0 }),
};
const TODK = [[0, TOD.dawn], [11.0, TOD.dawn], [11.8, TOD.morning], [24.4, TOD.morning], [25.2, TOD.noon], [41.6, TOD.noon], [42.4, TOD.golden], [47.5, TOD.sunset], [54, TOD.dusk], [60, TOD.dusk]];
const todAt = (t) => K.palAt(t, TODK);
function lightOf(P) { return { dir: P.dir, rim: P.rim, rimA: P.rimA, key: P.key, keyA: P.keyA, amb: P.amb, ambA: P.ambA, shadow: '#1a1426', tex: 0.12 }; }

// ------------------------------------------------------------------ painting (setup)
const LIME = '#e4d2ac', WASH = '#eee5d2', OCHRE = '#d9b585', WOOD = '#6e4a2e', SHUT = '#3f6a5a', TILE = '#2f6c84';
function wallTex(x, w, h, col, seed, dens = 240) {
  for (let i = 0; i < (w * h) / dens; i++) {
    const cx = K.rnd(i, seed) * w, cy = -K.rnd(i, seed + 1) * h;
    K.dab(x, cx, cy, 18 + K.rnd(i, seed + 2) * 60, 3 + K.rnd(i, seed + 3) * 7, (K.rnd(i, seed + 4) - 0.5) * 0.25, K.shade(col, (K.rnd(i, seed + 5) - 0.5) * 0.14), 0.3, i + seed * 1000, 3);
  }
}
function roundArch(x, a, b, spring) { x.moveTo(a, spring); x.arc((a + b) / 2, spring, (b - a) / 2, Math.PI, 0); }
function pointedArch(x, a, b, spring, top) {
  x.lineTo(a, spring); x.quadraticCurveTo(a + (b - a) * 0.04, top + (spring - top) * 0.25, (a + b) / 2, top);
  x.quadraticCurveTo(b - (b - a) * 0.04, top + (spring - top) * 0.25, b, spring);
}
function smallWin(x, cx, cy, w, h) {
  x.fillStyle = '#2a2420'; x.beginPath(); x.roundRect(cx - w / 2, cy, w, h, [w / 2, w / 2, 2, 2]); x.fill();
  x.fillStyle = SHUT; x.fillRect(cx - w / 2 - w * 0.55, cy + 6, w * 0.52, h - 6); x.fillRect(cx + w / 2 + 3, cy + 6, w * 0.52, h - 6);
  x.strokeStyle = K.rgba('#000000', 0.22); x.lineWidth = 2;
  for (let k = 0; k < 7; k++) { const y = cy + 12 + k * (h - 14) / 7; x.beginPath(); x.moveTo(cx - w / 2 - w * 0.55, y); x.lineTo(cx - w / 2 - 3, y); x.moveTo(cx + w / 2 + 3, y); x.lineTo(cx + w / 2 + 3 + w * 0.52, y); x.stroke(); }
}
function mashrabiya(x, cx, by, w, h) {
  x.fillStyle = K.shade(WOOD, -0.1); x.fillRect(cx - w / 2 - 10, by - 10, w + 20, 14);
  for (let k = 0; k < 3; k++) { x.fillStyle = WOOD; x.beginPath(); x.moveTo(cx - w / 2 + 10 + k * (w - 20) / 2, by + 4); x.lineTo(cx - w / 2 + 22 + k * (w - 20) / 2, by + 34); x.lineTo(cx - w / 2 + 34 + k * (w - 20) / 2, by + 4); x.closePath(); x.fill(); }
  x.fillStyle = '#8a6040'; x.fillRect(cx - w / 2, by - h, w, h - 8);
  x.save(); x.beginPath(); x.rect(cx - w / 2 + 8, by - h + 10, w - 16, h - 26); x.clip();
  x.fillStyle = '#2e2018'; x.fillRect(cx - w / 2, by - h, w, h);
  x.strokeStyle = '#a2744a'; x.lineWidth = 3;
  for (let u = -h; u < w + h; u += 14) { x.beginPath(); x.moveTo(cx - w / 2 + u, by - h); x.lineTo(cx - w / 2 + u - h, by); x.stroke(); x.beginPath(); x.moveTo(cx - w / 2 + u - h, by - h); x.lineTo(cx - w / 2 + u, by); x.stroke(); }
  x.restore();
  x.fillStyle = K.shade(WOOD, 0.1); x.fillRect(cx - w / 2 - 8, by - h - 12, w + 16, 14);
}
// a bundle of arak sticks: n sticks from (x0, y0) to (x1, y1) (thickness th), tied with a red cord when `tied`
function sticks(x, x0, y0, x1, y1, n, th, tied, seed = 1) {
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  x.lineCap = 'round';
  for (let k = 0; k < n; k++) {
    const o = (k - (n - 1) / 2) * th * 0.9, j = (K.rnd(k, seed) - 0.5) * th * 0.6, e = (K.rnd(k, seed + 1) - 0.5) * L * 0.08;
    const a = [x0 + nx * (o + j) - dx / L * e, y0 + ny * (o + j) - dy / L * e], b = [x1 + nx * (o - j) + dx / L * e * 0.5, y1 + ny * (o - j) + dy / L * e * 0.5];
    x.strokeStyle = K.shade(BARK, (K.rnd(k, seed + 2) - 0.5) * 0.3); x.lineWidth = th;
    x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke();
    x.fillStyle = WOODL; x.beginPath(); x.arc(b[0], b[1], th * 0.42, 0, K.TAU); x.fill();
  }
  if (tied) {
    x.strokeStyle = '#b03a2a'; x.lineWidth = Math.max(1.5, th * 0.45);
    for (const u of [0.28, 0.7]) { const cx = x0 + dx * u, cy = y0 + dy * u, r = n * th * 0.5 + th * 0.2; x.beginPath(); x.moveTo(cx - nx * r, cy - ny * r); x.lineTo(cx + nx * r, cy + ny * r); x.stroke(); }
  }
}
function paintClouds(col, lit, seed) {
  return K.paintSky({ w: 2160, h: 900, seed, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.2, y1: 0.8, cover: 0.3, col, lit, litBottom: 0.4, sx: 620, sy: 80, flat: false } });
}
// the arak tree (Salvadora persica): several pale crooked stems, a broad low crown of drooping branches with small oval
// pale-green leaves that hang down to the ground, clusters of small red berries
function paintArak(seed, sc = 1) {
  const w = 1100, h = 760, [c, x] = K.mk(w * sc, h * sc);
  x.scale(sc, sc); x.translate(w / 2, h);
  const leaf = (lx, ly, r, a, col) => { x.fillStyle = col; x.beginPath(); x.ellipse(lx, ly, r, r * 0.55, a, 0, K.TAU); x.fill(); };
  // the shadow inside the crown
  x.fillStyle = '#3e5232'; x.beginPath(); x.ellipse(0, -330, 430, 250, 0, 0, K.TAU); x.fill();
  // stems
  x.strokeStyle = '#b8ab94'; x.lineCap = 'round';
  for (let k = 0; k < 5; k++) {
    const bx = (k - 2) * 26, ex = (k - 2) * 150 + (K.rnd(k, seed) - 0.5) * 60, ey = -380 - K.rnd(k, seed + 1) * 120;
    x.lineWidth = 26 - Math.abs(k - 2) * 5; x.beginPath(); x.moveTo(bx, 0); x.bezierCurveTo(bx + (K.rnd(k, seed + 2) - 0.5) * 80, -120, ex * 0.6, -220, ex, ey); x.stroke();
    x.strokeStyle = K.rgba('#5a4e3e', 0.4); x.lineWidth = 4; x.beginPath(); x.moveTo(bx + 6, 0); x.bezierCurveTo(bx + 6 + (K.rnd(k, seed + 2) - 0.5) * 80, -120, ex * 0.6 + 6, -220, ex + 6, ey); x.stroke();
    x.strokeStyle = '#b8ab94';
  }
  // drooping branches: from the top of the crown outwards and down, leafy all along
  const greens = ['#7e9a4c', '#93ad5a', '#a8be6a', '#6e8a44', '#b4c878'];
  for (let i = 0; i < 70; i++) {
    const a0 = (K.rnd(i, seed + 3) - 0.5) * 2.4, sx = Math.sin(a0) * 250, sy = -460 - Math.cos(a0) * 120 + K.rnd(i, seed + 4) * 60;
    const ex = sx + Math.sin(a0) * (180 + K.rnd(i, seed + 5) * 160), ey = -40 - K.rnd(i, seed + 6) * 200;
    const mx = (sx + ex) / 2 + Math.sin(a0) * 120, my = sy - 30;
    x.strokeStyle = K.rgba('#8a8070', 0.7); x.lineWidth = 3;
    x.beginPath(); x.moveTo(sx, sy); x.quadraticCurveTo(mx, my, ex, ey); x.stroke();
    for (let j = 0; j < 22; j++) {
      const u = j / 21, px = (1 - u) * (1 - u) * sx + 2 * u * (1 - u) * mx + u * u * ex, py = (1 - u) * (1 - u) * sy + 2 * u * (1 - u) * my + u * u * ey;
      for (const s of [-1, 1]) leaf(px + s * 9 + (K.rnd(i * 50 + j, seed + 7) - 0.5) * 8, py + 6 + K.rnd(i * 50 + j, seed + 8) * 8, 9 + K.rnd(i * 50 + j, seed + 9) * 6, s * 0.9 + 1.4, greens[(i + j + (s > 0 ? 1 : 0)) % 5]);
    }
    if (K.rnd(i, seed + 10) < 0.2) for (let b = 0; b < 6; b++) { x.fillStyle = b % 3 ? '#c84a5a' : '#7a2a4a'; x.beginPath(); x.arc(ex + (b % 3 - 1) * 6, ey - 8 + Math.floor(b / 3) * 7, 3.4, 0, K.TAU); x.fill(); }
  }
  // the dense top of the crown
  for (let i = 0; i < 900; i++) {
    const a = K.rnd(i, seed + 11) * K.TAU, r = Math.sqrt(K.rnd(i, seed + 12)), lx = Math.cos(a) * r * 400, ly = -400 + Math.sin(a) * r * 170 - (1 - r) * 40;
    leaf(lx, ly, 10 + K.rnd(i, seed + 13) * 7, K.rnd(i, seed + 14) * 3, K.shade(greens[i % 5], (ly + 400) / 900 - 0.04 + (K.rnd(i, seed + 15) - 0.5) * 0.12));
  }
  for (let i = 0; i < 160; i++) { const a = K.rnd(i, seed + 16) * K.TAU, r = Math.sqrt(K.rnd(i, seed + 17)); leaf(Math.cos(a) * r * 340 - 40, -470 + Math.sin(a) * r * 110, 8, K.rnd(i, seed + 18) * 3, K.rgba('#e8f0c8', 0.5)); }
  for (let i = 0; i < 14; i++) { const a = K.rnd(i, seed + 19) * K.TAU, r = 0.5 + 0.5 * K.rnd(i, seed + 20), bx = Math.cos(a) * r * 380, by = -380 + Math.sin(a) * r * 160; for (let b = 0; b < 6; b++) { x.fillStyle = b % 3 ? '#c84a5a' : '#7a2a4a'; x.beginPath(); x.arc(bx + (b % 3 - 1) * 6, by + Math.floor(b / 3) * 7, 3.4, 0, K.TAU); x.fill(); } }
  return c;
}
function paintSand() {
  const [c, x] = K.mk(2400, 1500);
  const g = x.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, '#dcc496'); g.addColorStop(0.35, '#d0b686'); g.addColorStop(1, '#b49868');
  x.fillStyle = g; x.fillRect(0, 0, 2400, 1500);
  for (let i = 0; i < 1100; i++) { const cx = K.rnd(i, 711) * 2400, cy = Math.pow(K.rnd(i, 712), 0.9) * 1500; for (const ox of [-2400, 0, 2400]) K.dab(x, cx + ox, cy, (20 + K.rnd(i, 713) * 70) * (0.6 + cy / 900), 3 + cy / 300, 0, K.shade('#d4bc8c', (K.rnd(i, 714) - 0.5) * 0.18), 0.3, i + 7000, 3); }
  // pebbles of the wadi bed
  for (let i = 0; i < 900; i++) {
    const cy = Math.pow(K.rnd(i, 721), 0.8) * 1500, cx = K.rnd(i, 722) * 2400, s = (4 + K.rnd(i, 723) * 9) * (0.5 + cy / 500);
    x.fillStyle = K.shade(K.rnd(i, 725) < 0.5 ? '#a8987a' : '#c8b694', (K.rnd(i, 724) - 0.5) * 0.25); x.beginPath(); x.ellipse(cx, cy, s, s * 0.6, 0, 0, K.TAU); x.fill();
    x.fillStyle = K.rgba('#fff4dc', 0.3); x.beginPath(); x.ellipse(cx - s * 0.2, cy - s * 0.2, s * 0.5, s * 0.2, 0, 0, K.TAU); x.fill();
  }
  return c;
}
function paintPaving(col = '#d8cdb4') {
  const [c, x] = K.mk(2400, 1500);
  const g = x.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, col); g.addColorStop(1, K.shade(col, -0.18));
  x.fillStyle = g; x.fillRect(0, 0, 2400, 1500);
  let y = 6;
  for (let r = 0; y < 1500; r++) {
    const hh = 14 + y * 0.09, sc = 0.6 + y / 700;
    let u = -K.rnd(r, 801) * 120, k = 0;
    while (u < 2400) {
      const ww = 110 * sc;
      x.fillStyle = K.shade(col, ((k + r) % 2 ? 0.05 : -0.05) + (K.rnd(r * 97 + k, 803) - 0.5) * 0.06 - y / 9000);
      x.beginPath(); x.roundRect(u + 2, y + 1.5, ww - 4, hh - 3, 3 * sc); x.fill();
      u += ww; k++;
    }
    y += hh;
  }
  const sh = x.createLinearGradient(0, 0, 0, 50); sh.addColorStop(0, K.rgba('#2a1a0e', 0.3)); sh.addColorStop(1, K.rgba('#2a1a0e', 0));
  x.fillStyle = sh; x.fillRect(0, 0, 2400, 50);
  return c;
}
// the market: house fronts, the seller's shop behind his bench (bundles of sticks on the shelves and hanging), a bay window
const MK = { x0: -1400, w: 2800, h: 720 };
function paintMarket() {
  const { w, h } = MK, pad = 10, U = (X) => X - MK.x0;
  const [c, x] = K.mk((w + 2 * pad) * PS, (h + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, h * PS);
  const segs = [[-1400, -760, 560, WASH], [-760, 120, 640, OCHRE], [120, 760, 540, LIME], [760, 1400, 600, WASH]];
  segs.forEach(([a, b, hh, col], k) => {
    const u0 = U(a), sw = b - a;
    x.fillStyle = col; x.fillRect(u0, -hh, sw, hh + 6);
    x.save(); x.beginPath(); x.rect(u0, -hh, sw, hh + 6); x.clip(); x.translate(u0, 0); wallTex(x, sw, hh, col, 400 + k * 9, 230); x.restore();
    x.fillStyle = K.shade(col, 0.07); x.fillRect(u0 - 4, -hh - 12, sw + 8, 14);
    x.fillStyle = K.rgba('#000000', 0.08); x.fillRect(u0 + sw - 12, -hh, 12, hh);
    x.fillStyle = K.rgba(K.shade(col, -0.3), 0.22); x.fillRect(u0, -70, sw, 70);
  });
  // the seller's shop: a wide arched opening, shelves with standing bundles of sticks, bundles hanging from a beam
  const cx = U(-250), ow = 440, oh = 330;
  x.fillStyle = K.shade(LIME, -0.08); x.beginPath(); x.moveTo(cx - ow / 2 - 18, 0); x.lineTo(cx - ow / 2 - 18, -oh + ow / 2); roundArch(x, cx - ow / 2 - 18, cx + ow / 2 + 18, -oh + ow / 2); x.lineTo(cx + ow / 2 + 18, 0); x.closePath(); x.fill();
  const clip = () => { x.beginPath(); x.moveTo(cx - ow / 2, 0); x.lineTo(cx - ow / 2, -oh + ow / 2); roundArch(x, cx - ow / 2, cx + ow / 2, -oh + ow / 2); x.lineTo(cx + ow / 2, 0); x.closePath(); };
  const g = x.createLinearGradient(0, -oh, 0, 0); g.addColorStop(0, '#4a3626'); g.addColorStop(1, '#7a5c40');
  x.fillStyle = g; clip(); x.fill();
  x.save(); clip(); x.clip();
  for (let r = 0; r < 2; r++) {
    const sy = -110 - r * 100;
    x.fillStyle = '#6a4a2c'; x.fillRect(cx - ow / 2 + 14, sy, ow - 28, 7);
    for (let k = 0; k < 7; k++) { const bx = cx - ow / 2 + 50 + k * 56; sticks(x, bx, sy, bx + (k % 2 ? 4 : -4), sy - 70, 6, 7, true, 30 + r * 9 + k); }
  }
  x.fillStyle = '#5a3e26'; x.fillRect(cx - ow / 2 + 10, -oh + 60, ow - 20, 8);
  for (let k = 0; k < 6; k++) { const bx = cx - ow / 2 + 60 + k * 64; x.strokeStyle = '#3a2a1c'; x.lineWidth = 2; x.beginPath(); x.moveTo(bx, -oh + 64); x.lineTo(bx, -oh + 84); x.stroke(); sticks(x, bx, -oh + 84, bx + 3, -oh + 170, 5, 6, true, 60 + k); }
  const sg = x.createLinearGradient(0, -oh, 0, 0); sg.addColorStop(0, K.rgba('#1a120c', 0.35)); sg.addColorStop(1, K.rgba('#1a120c', 0.05));
  x.fillStyle = sg; x.fillRect(cx - ow / 2, -oh - 20, ow, oh + 20);
  x.restore();
  mashrabiya(x, U(-250), -430, 200, 120);
  // neighbours: a door, windows, a bay window
  const dx = U(-1080);
  x.fillStyle = K.shade(LIME, -0.12); x.beginPath(); x.moveTo(dx - 74, 0); x.lineTo(dx - 74, -200); roundArch(x, dx - 74, dx + 74, -200); x.lineTo(dx + 74, 0); x.closePath(); x.fill();
  x.fillStyle = SHUT; x.beginPath(); x.moveTo(dx - 60, 0); x.lineTo(dx - 60, -200); roundArch(x, dx - 60, dx + 60, -200); x.lineTo(dx + 60, 0); x.closePath(); x.fill();
  x.strokeStyle = K.rgba('#000000', 0.25); x.lineWidth = 3; x.beginPath(); x.moveTo(dx, 0); x.lineTo(dx, -258); x.stroke();
  smallWin(x, U(-1250), -380, 48, 80); smallWin(x, U(300), -400, 48, 80); smallWin(x, U(560), -400, 48, 80); mashrabiya(x, U(1080), -400, 170, 130);
  // a shop of cloth on the right
  const cx2 = U(1080), ow2 = 300, oh2 = 280;
  x.fillStyle = '#3a2a1e'; x.beginPath(); x.moveTo(cx2 - ow2 / 2, 0); x.lineTo(cx2 - ow2 / 2, -oh2 + ow2 / 2); roundArch(x, cx2 - ow2 / 2, cx2 + ow2 / 2, -oh2 + ow2 / 2); x.lineTo(cx2 + ow2 / 2, 0); x.closePath(); x.fill();
  const cs = ['#c9553a', '#2f5e8a', '#e2c47a', '#6a4a8a', '#3a7a5a'];
  for (let k = 0; k < 5; k++) { x.fillStyle = cs[k]; x.fillRect(cx2 - ow2 / 2 + 20 + k * 54, -oh2 + 90, 40, 150 - (k % 2) * 30); }
  x.fillStyle = K.shade(LIME, -0.16); x.fillRect(0, -18, w, 18);
  return { c, X0: MK.x0 - pad, Y0: FB - h, w: w + 2 * pad, h: h + 6 };
}
// the mosque courtyard: an arcade (pointed arches on slender columns, shade behind), the prayer hall door, the round minaret
const CY = { x0: -1500, w: 3000, h: 1300, wh: 600, DX: 640, MX: -620 };
function roundMinaret(x, cx, base, mw, mh, col) {
  const top = base - mh;
  const g = x.createLinearGradient(cx - mw / 2, 0, cx + mw / 2, 0); g.addColorStop(0, K.shade(col, 0.1)); g.addColorStop(0.55, col); g.addColorStop(1, K.shade(col, -0.18));
  x.fillStyle = g; x.beginPath(); x.moveTo(cx - mw / 2, base); x.lineTo(cx - mw * 0.42, top); x.lineTo(cx + mw * 0.42, top); x.lineTo(cx + mw / 2, base); x.closePath(); x.fill();
  x.fillStyle = K.rgba('#5a4430', 0.5); for (const f of [0.25, 0.55]) { x.beginPath(); x.roundRect(cx - mw * 0.08, top + mh * f, mw * 0.16, mh * 0.08, [mw * 0.08, mw * 0.08, 1, 1]); x.fill(); }
  x.fillStyle = TILE; x.fillRect(cx - mw * 0.44, top + mh * 0.04, mw * 0.88, mh * 0.025);
  x.fillStyle = K.shade(col, -0.08); x.fillRect(cx - mw * 0.72, top - mw * 0.06, mw * 1.44, mw * 0.12);
  for (let k = 0; k < 5; k++) { x.fillStyle = K.shade(col, -0.2); x.beginPath(); x.moveTo(cx - mw * 0.6 + k * mw * 0.3, top + mw * 0.06); x.lineTo(cx - mw * 0.5 + k * mw * 0.3, top + mw * 0.22); x.lineTo(cx - mw * 0.4 + k * mw * 0.3, top + mw * 0.06); x.closePath(); x.fill(); }
  x.strokeStyle = K.shade(col, -0.1); x.lineWidth = Math.max(1.5, mw * 0.04);
  x.beginPath(); x.moveTo(cx - mw * 0.7, top - mw * 0.06); x.lineTo(cx - mw * 0.7, top - mw * 0.3); x.lineTo(cx + mw * 0.7, top - mw * 0.3); x.lineTo(cx + mw * 0.7, top - mw * 0.06); x.stroke();
  for (let u = -0.55; u < 0.6; u += 0.18) { x.beginPath(); x.moveTo(cx + u * mw, top - mw * 0.06); x.lineTo(cx + u * mw, top - mw * 0.3); x.stroke(); }
  const lw = mw * 0.56, lh = mw * 1.0, lt = top - mw * 0.06 - lh;
  x.fillStyle = col; x.fillRect(cx - lw / 2, lt, lw, lh);
  x.fillStyle = K.shade(col, -0.16); x.fillRect(cx + lw / 2 - lw * 0.24, lt, lw * 0.24, lh);
  x.fillStyle = '#3a2e24'; x.beginPath(); x.roundRect(cx - lw * 0.16, lt + lh * 0.22, lw * 0.32, lh * 0.5, [lw * 0.16, lw * 0.16, 1, 1]); x.fill();
  x.fillStyle = '#3f7a6a'; x.beginPath(); x.moveTo(cx - lw / 2 - 3, lt); x.quadraticCurveTo(cx - lw * 0.45, lt - lw * 0.9, cx, lt - lw * 1.1); x.quadraticCurveTo(cx + lw * 0.45, lt - lw * 0.9, cx + lw / 2 + 3, lt); x.closePath(); x.fill();
  x.strokeStyle = '#b08a40'; x.lineWidth = Math.max(1.2, mw * 0.04); x.beginPath(); x.moveTo(cx, lt - lw * 1.1); x.lineTo(cx, lt - lw * 1.7); x.stroke();
  x.fillStyle = '#b08a40'; x.beginPath(); x.arc(cx, lt - lw * 1.35, mw * 0.05, 0, K.TAU); x.fill();
}
function paintCourt() {
  const { w, h, wh } = CY, pad = 20, U = (X) => X - CY.x0;
  const [c, x] = K.mk((w + 2 * pad) * PS, (h + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, h * PS);
  roundMinaret(x, U(CY.MX), -wh + 20, 130, 640, WASH);
  // the back wall over the arcade, crenellated
  x.fillStyle = WASH; x.fillRect(0, -wh, w, wh + 6);
  x.save(); x.beginPath(); x.rect(0, -wh, w, wh + 6); x.clip(); wallTex(x, w, wh, WASH, 431, 230); x.restore();
  x.fillStyle = K.shade(WASH, 0.04); for (let u = 0; u < w; u += 44) { x.beginPath(); x.moveTo(u + 4, -wh); x.lineTo(u + 4, -wh - 22); x.lineTo(u + 22, -wh - 34); x.lineTo(u + 40, -wh - 22); x.lineTo(u + 40, -wh); x.closePath(); x.fill(); }
  x.fillStyle = TILE; x.fillRect(0, -wh + 40, w, 12);
  // the arcade: pointed arches in the shade, slender columns
  const ah = 380, aw = 230;
  for (let k = 0; k < 13; k++) {
    const ax = k * aw + aw / 2 - 40;
    if (Math.abs(ax - U(CY.DX)) < aw * 0.9) continue;
    const g = x.createLinearGradient(0, -ah, 0, 0); g.addColorStop(0, '#5a4a3a'); g.addColorStop(1, '#8a7656');
    x.fillStyle = g; x.beginPath(); x.moveTo(ax - aw * 0.4, 0); pointedArch(x, ax - aw * 0.4, ax + aw * 0.4, -ah + aw * 0.5, -ah); x.lineTo(ax + aw * 0.4, 0); x.closePath(); x.fill();
    // the back wall of the walkway: a little lighter at the bottom, a window
    x.fillStyle = K.rgba('#ffe8c0', 0.12); x.fillRect(ax - aw * 0.3, -150, aw * 0.6, 150);
    x.fillStyle = '#3a2e24'; x.beginPath(); x.roundRect(ax - 16, -230, 32, 60, [16, 16, 1, 1]); x.fill();
    x.fillStyle = K.shade(WASH, -0.06); x.fillRect(ax + aw * 0.4, -ah + aw * 0.5 + 8, aw * 0.2, ah - aw * 0.5);
    x.fillStyle = K.shade(WASH, -0.12); x.fillRect(ax + aw * 0.4 - 4, -ah + aw * 0.5, aw * 0.2 + 8, 14);
  }
  // the prayer hall door: a tall horseshoe-pointed arch in a tile frame, the two leaves open, the inside in plain shade
  const dx = U(CY.DX), dw = 230, dh = 420;
  x.fillStyle = '#d8c8a4'; x.fillRect(dx - dw / 2 - 50, -dh - 80, dw + 100, dh + 80);
  x.strokeStyle = TILE; x.lineWidth = 8; x.strokeRect(dx - dw / 2 - 42, -dh - 72, dw + 84, dh + 72);
  x.fillStyle = TILE; for (let k = 0; k < 7; k++) { x.beginPath(); x.arc(dx - dw / 2 - 20 + k * ((dw + 40) / 6), -dh - 48, 7, 0, K.TAU); x.fill(); }
  const dg = x.createLinearGradient(0, -dh, 0, 0); dg.addColorStop(0, '#2e221a'); dg.addColorStop(1, '#5a4430');
  x.fillStyle = dg; x.beginPath(); x.moveTo(dx - dw / 2, 0); pointedArch(x, dx - dw / 2, dx + dw / 2, -dh * 0.62, -dh); x.lineTo(dx + dw / 2, 0); x.closePath(); x.fill();
  x.fillStyle = '#8e2f2a'; x.fillRect(dx - dw / 2 + 10, -12, dw - 20, 12);
  for (const s of [-1, 1]) { x.fillStyle = '#7a4a2c'; x.fillRect(dx + s * (dw / 2 - 2) - (s > 0 ? 0 : 30), -dh * 0.62, 30, dh * 0.62); x.fillStyle = K.rgba('#000000', 0.2); for (let k = 0; k < 5; k++) x.fillRect(dx + s * (dw / 2 - 2) - (s > 0 ? 0 : 30) + 5, -dh * 0.58 + k * 50, 20, 3); }
  x.fillStyle = K.shade(LIME, 0.04); x.fillRect(dx - dw / 2 - 60, -18, dw + 120, 18);
  x.fillStyle = K.shade(LIME, -0.16); x.fillRect(0, -16, w, 16);
  return { c, X0: CY.x0 - pad, Y0: FB - h, w: w + 2 * pad, h: h + 6 };
}
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H); [LO, LOX] = K.mk(W / 2, H / 2); [LB, LBX] = K.mk(W, H);
  A.clouds = { day: paintClouds('#d6e2ee', '#ffffff', 63), warm: paintClouds('#c88a8a', '#ffd2a0', 64), night: paintClouds('#3a3a66', '#6a5a80', 65) };
  A.arak = [paintArak(101), paintArak(211), paintArak(307)];
  A.arakS = A.arak.map((c) => { const [s, x] = K.mk(c.width * 0.4, c.height * 0.4); x.drawImage(c, 0, 0, s.width, s.height); return s; });
  A.sand = paintSand();
  A.pave = paintPaving('#d8cdb4');
  A.street = paintPaving('#cdbb98');
  A.market = paintMarket();
  A.court = paintCourt();
}

// ------------------------------------------------------------------ the sky and the generic stage
function sky(ctx, cam, t, P) {
  const hz = cam.hy - 30 * cam.z, g = ctx.createLinearGradient(0, hz - 1800, 0, hz);
  g.addColorStop(0, P.top); g.addColorStop(0.45, P.mid); g.addColorStop(0.82, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // the glow of the horizon at first light and at sunset (a band, never a sun disk or rays)
  K.haze(ctx, hz - 40, 300, P.glow, P.glowA * 0.6);
  K.stars(ctx, t, { n: 200, y0: 0, y1: Math.max(200, hz - 300), a: P.star, seed: 17, ox: -t * 1.5 });
  const drift = -(t * 9 + cam.x * 0.03);
  for (const [c, a] of [[A.clouds.day, (1 - P.cw) * (1 - P.cn)], [A.clouds.warm, P.cw * (1 - P.cn)], [A.clouds.night, P.cn]]) {
    if (a * P.cloudA < 0.01) continue;
    const cw = c.width;
    ctx.save(); ctx.globalAlpha = a * P.cloudA; for (let x = ((drift % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(c, x, hz - 1550, cw, c.height); ctx.restore();
  }
}
function lit(ctx, P, fn) {
  LBX.setTransform(1, 0, 0, 1, 0, 0); LBX.globalAlpha = 1; LBX.globalCompositeOperation = 'source-over'; LBX.filter = 'none'; LBX.clearRect(0, 0, W, H);
  fn(LBX);
  const a = Math.min(0.85, P.tintA);
  if (a > 0.005) { LBX.globalCompositeOperation = 'source-atop'; LBX.globalAlpha = a; LBX.fillStyle = P.tint; LBX.fillRect(0, 0, W, H); LBX.globalCompositeOperation = 'source-over'; LBX.globalAlpha = 1; }
  ctx.drawImage(LB, 0, 0);
}
function sprite(ctx, cam, S) { const [x0, y0, z] = K.proj(cam, S.X0, S.Y0, 1); ctx.drawImage(S.c, x0, y0, S.w * z, S.h * z); }
function ground(ctx, cam, c, y0 = FB - 4) { K.drawLayer(ctx, cam, { variants: [c], p: 1, x0: -1200, y0, tile: true }, 0); }
function castShadow(ctx, sx, sy, s, P, al = 1) {
  if (P.sh <= 0.05 || P.sunA <= 0.05) return;
  ctx.save(); ctx.globalAlpha = 0.17 * al * Math.min(1, P.sh * 2) * P.sunA; ctx.translate(sx, sy); ctx.transform(1, 0, -P.dir * P.sh * 0.8, 0.09, 0, 0);
  ctx.drawImage(K.glowSprite('#1a0e06'), -s * 0.17, -s, s * 0.34, s); ctx.restore();
}
function drawMan(ctx, cam, a, P) {
  const [x, y, z] = K.proj(cam, a.X, a.Y, 1), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  a.sx = x; a.sy = y; a.s = s;
  if (x < -s || x > W + s || al <= 0.01) return a;
  if (a.pose.mode === 'stand') castShadow(ctx, x, y, s, P, al);
  K.figure(ctx, x, y, s, a.facing, a.pose, a.look, lightOf(P), { shadowA: 0.36 * al, alpha: al });
  return a;
}
function layer(list) { list.sort((p, q) => p.Y - q.Y); for (const it of list) it.f(); }
function finish(ctx, t, P) {
  if (P.gradeA > 0.005) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.gradeA; ctx.fillStyle = P.grade; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  K.motes(ctx, t, { n: 14, y0: 500, y1: 1750, col: '#fff0d8', a: 0.14 * (1 - P.cn * 0.7), r: [1.2, 2.6], rise: 5, seed: 81 });
}
// a small flight of birds (dark silhouettes) crossing between t0 and t0 + dur
function birds(ctx, t, t0, dur, n, y0, dir = 1, col = '#2a2030', sc = 1) {
  const u = (t - t0) / dur; if (u < 0 || u > 1) return;
  ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 2.6 * sc;
  for (let k = 0; k < n; k++) {
    const x = dir > 0 ? K.lerp(-120, W + 120, u) - k * 46 * sc - (k % 2) * 20 : K.lerp(W + 120, -120, u) + k * 46 * sc + (k % 2) * 20, y = y0 + (k % 3) * 22 * sc + Math.sin(u * 6 + k) * 10;
    const fl = Math.sin(t * 11 + k * 1.7), w = 12 * sc;
    ctx.beginPath(); ctx.moveTo(x - w, y - fl * 6 * sc); ctx.quadraticCurveTo(x - w * 0.4, y - 3 * sc, x, y); ctx.quadraticCurveTo(x + w * 0.4, y - 3 * sc, x + w, y - fl * 6 * sc); ctx.stroke();
  }
  ctx.restore();
}
// a tooth-stick in screen space from a to b (thickness th); `brush` 0..1 shows the opened fibres at b
function stick(ctx, a, b, th, brush = 0, wet = 0) {
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = BARKD; ctx.lineWidth = th * 1.15; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
  ctx.strokeStyle = BARK; ctx.lineWidth = th; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
  ctx.strokeStyle = K.rgba('#ffffff', 0.18); ctx.lineWidth = th * 0.3; ctx.beginPath(); ctx.moveTo(a[0] - uy * th * 0.2, a[1] + ux * th * 0.2); ctx.lineTo(b[0] - uy * th * 0.2, b[1] + ux * th * 0.2); ctx.stroke();
  if (brush > 0.01) {
    const bl = th * 1.6 * brush, c0 = [b[0] - ux * bl, b[1] - uy * bl];
    ctx.strokeStyle = WOODL; ctx.lineWidth = th; ctx.beginPath(); ctx.moveTo(c0[0], c0[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    ctx.strokeStyle = K.shade(WOODL, -0.15); ctx.lineWidth = Math.max(1, th * 0.08);
    for (let k = -4; k <= 4; k++) { const sp = k * th * 0.11 * (0.6 + brush); ctx.beginPath(); ctx.moveTo(c0[0] - uy * sp * 0.6, c0[1] + ux * sp * 0.6); ctx.lineTo(b[0] + ux * th * 0.5 * brush - uy * sp, b[1] + uy * th * 0.5 * brush + ux * sp); ctx.stroke(); }
  }
  if (wet > 0.01) { ctx.fillStyle = K.rgba('#ffffff', 0.7 * wet); for (let k = 0; k < 4; k++) { const u = 0.55 + k * 0.12; ctx.beginPath(); ctx.ellipse(a[0] + dx * u, a[1] + dy * u + th * 0.2, th * 0.16, th * 0.12, 0, 0, K.TAU); ctx.fill(); } }
  ctx.restore();
}

// ------------------------------------------------------------------ the wadi (world X 0 = the gatherer)
const TREES = [[330, FB + 8, 1.0, 0], [-760, FB + 2, 0.85, 1], [1150, FB + 14, 0.92, 2], [-1650, FB + 4, 0.9, 2], [2000, FB + 6, 0.8, 1]];
function tree(ctx, cam, t, X, Y, sc, i, small = false) {
  const c = small ? A.arakS[i % 3] : A.arak[i % 3], k = small ? 2.5 : 1, [x, y, z] = K.proj(cam, X, Y, small ? 0.6 : 1), w = c.width * sc * z * k, h = c.height * sc * z * k;
  if (x + w < -40 || x - w > W + 40) return;
  ctx.save(); ctx.globalAlpha = 0.3; ctx.drawImage(K.glowSprite('#1a1208'), x - w * 0.42, y - 18 * z, w * 0.84, 36 * z); ctx.restore();
  ctx.save(); ctx.translate(x, y); ctx.transform(1, 0, 0.012 * Math.sin(t * 0.7 + i * 2), 1, 0, 0); ctx.drawImage(c, -w / 2, -h, w, h); ctx.restore();
}
function rocks(ctx, cam) {
  for (let i = 0; i < 14; i++) {
    const X = -1800 + i * 300 + K.rnd(i, 61) * 160, Y = FB + 30 + K.rnd(i, 62) * 160, [x, y, z] = K.proj(cam, X, Y, 1), s = (20 + K.rnd(i, 63) * 46) * z;
    if (x < -100 || x > W + 100 || Math.abs(X) < 220) continue;
    ctx.fillStyle = '#9a8a70'; ctx.beginPath(); ctx.ellipse(x, y - s * 0.4, s, s * 0.55, 0, Math.PI, 0); ctx.lineTo(x + s, y); ctx.lineTo(x - s, y); ctx.fill();
    ctx.fillStyle = K.rgba('#fff2d6', 0.35); ctx.beginPath(); ctx.ellipse(x - s * 0.3, y - s * 0.65, s * 0.45, s * 0.18, -0.2, 0, K.TAU); ctx.fill();
  }
}
// the gatherer: cuts a hanging stick, lays it on his bundle, ties the bundle, shoulders it and walks off
const CUT = 7.9, LAY = 9.0, TIE = [9.4, 10.3], LIFT = [10.3, 10.9], GO = 11.0;
const BND = [0.3, 0];   // the bundle on the ground (local, in front of his feet)
function stateSeW(t) {
  const a = { who: 'Se', look: LK.Se, X: 0, Y: GY, facing: 1, sc: 1 };
  const str = t < CUT ? Math.max(0, Math.sin((t - 6.1) * 10)) ** 2 * K.sstep(6.0, 6.3, t) : 0;
  const up = K.standPose({ lean: 0.04, headTilt: 0.06, hands: [[0.27, -0.7], [0.22 + 0.03 * str, -0.6 - 0.02 * str]] });
  const cr = crouchPose([[0.32, -0.12], [0.36, -0.1]], 0.32, 0.22);
  const tieH = 0.02 * Math.sin(t * 14);
  const crT = crouchPose([[0.3, -0.1 + tieH], [0.38, -0.12 - tieH]], 0.34, 0.24);
  const sh = K.standPose({ lean: 0.04, headTilt: 0.04, hands: [[0.08, -0.82], [0.12, -0.84]] });
  let p = up;
  if (t > CUT + 0.1) p = lerpPose(up, cr, io(t, CUT + 0.1, LAY));
  if (t > LAY + 0.2) p = lerpPose(cr, crT, io(t, LAY + 0.2, TIE[0]));
  if (t > TIE[1]) p = lerpPose(crT, sh, io(t, TIE[1], LIFT[1]));
  a.pose = p; a.str = str;
  a.stick = t < CUT ? 'hang' : t < LAY + 0.1 ? 'hand' : 'laid';
  a.n = t < LAY ? 6 : 7; a.tied = t > TIE[0] + 0.5; a.lift = io(t, TIE[1] + 0.1, LIFT[1]);
  if (t >= GO) { const d = (t - GO) * 120; a.X = d; a.pose = lerpPose(sh, { ...K.walkPose(d / MH, { lean: 0.07 }), hands: [K.walkPose(d / MH).hands[0], [0.12, -0.84]] }, io(t, GO, GO + 0.3)); }
  return a;
}
function gathererProps(ctx, a, t) {
  if (!a.sx) return;
  const s = a.s, f = a.facing;
  // the bundle: on the ground, then on his shoulder
  const g0 = loc(a, [BND[0] - 0.22, BND[1] - 0.03]), g1 = loc(a, [BND[0] + 0.24, BND[1] - 0.05]);
  const s0 = loc(a, [-0.24, -0.86]), s1 = loc(a, [0.26, -0.8]);
  const u = a.lift, p0 = mixP(g0, s0, u), p1 = mixP(g1, s1, u);
  if (u < 0.999 || a.X > -1) sticks(ctx, p0[0], p0[1], p1[0], p1[1], a.n, 0.024 * s, a.tied, 5);
  // the leafy branch hanging from the crown in front of him (he holds it at chest height and cuts a piece from it); after
  // the cut, the short bare piece in his hand
  const hf = handScr(a, 0), hn = handScr(a, 1);
  const leafy = (x0, y0, x1, y1, n, k0) => {
    ctx.strokeStyle = '#8a7a5a'; ctx.lineWidth = 0.012 * s; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2 + f * 0.06 * s, (y0 + y1) / 2, x1, y1); ctx.stroke();
    for (let j = 0; j < n; j++) { const u = j / (n - 1), px = (1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * ((x0 + x1) / 2 + f * 0.06 * s) + u * u * x1, py = (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * (y0 + y1) / 2 + u * u * y1;
      for (const sd of [-1, 1]) { ctx.fillStyle = ['#93ad5a', '#7e9a4c', '#a8be6a'][(j + k0 + (sd > 0 ? 1 : 0)) % 3]; ctx.beginPath(); ctx.ellipse(px + sd * 0.018 * s, py + 0.01 * s, 0.017 * s, 0.009 * s, sd * 0.9 + 1.4, 0, K.TAU); ctx.fill(); } }
  };
  if (a.stick === 'hang') {
    // from the crown above his head, down through his far hand; the cut point between his hands
    leafy(hf[0] + f * 0.12 * s, hf[1] - 0.55 * s, hf[0] + f * 0.01 * s, hf[1], 12, 0);
    leafy(hf[0] + f * 0.01 * s, hf[1], hf[0] - f * 0.03 * s, hf[1] + 0.2 * s, 5, 3);
    // the small knife in his near hand, its blade on the branch
    ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#5a3a22'; ctx.lineWidth = 0.016 * s; ctx.beginPath(); ctx.moveTo(hn[0] - f * 0.03 * s, hn[1] + 0.02 * s); ctx.lineTo(hn[0] + f * 0.01 * s, hn[1]); ctx.stroke();
    ctx.strokeStyle = '#d8dce2'; ctx.lineWidth = 0.01 * s; ctx.beginPath(); ctx.moveTo(hn[0] + f * 0.01 * s, hn[1]); ctx.lineTo(hn[0] + f * 0.04 * s, hn[1] - 0.025 * s); ctx.stroke(); ctx.restore();
    for (let k = 0; k < 5; k++) { const ph = ((t * 1.3 + k / 5) % 1); if (t < 6.1) continue; ctx.fillStyle = K.rgba('#c8a878', 0.9 * (1 - ph)); ctx.beginPath(); ctx.ellipse(hn[0] + f * 0.04 * s + Math.sin(k * 3 + t) * 0.03 * s, hn[1] + ph * 0.55 * s, 0.008 * s, 0.004 * s, k, 0, K.TAU); ctx.fill(); }
  } else {
    // the branch springs back up into the crown; the cut piece (short, bare) in his hand
    const back = io(t, CUT, CUT + 0.6), [bx, by] = [a.sx + f * 0.39 * s, a.sy - 0.7 * s - 0.25 * s * back];
    leafy(bx + f * 0.12 * s, a.sy - 1.25 * s, bx, by, 10, 1);
    if (a.stick === 'hand') stick(ctx, [hf[0] - f * 0.01 * s, hf[1] + 0.07 * s], [hf[0] + f * 0.04 * s, hf[1] - 0.2 * s], 0.02 * s);
  }
}
function wadiSet(ctx, cam, t, o = {}) {
  const P = o.P || todAt(t);
  sky(ctx, cam, t, P);
  lit(ctx, P, (c) => {
    K.profile(c, cam, 0.1, (X) => FB - 620 - 180 * K.fbm1(X / 800, 11, 4) - 50 * Math.sin(X / 1000), [[0, K.mix('#8a7a9a', P.low, 0.35)], [1, K.mix('#b0a0a8', P.hor, 0.45)]]);
    K.profile(c, cam, 0.28, (X) => FB - 300 - 120 * K.fbm1(X / 520, 23, 4), [[0, K.mix('#b08a62', P.low, 0.2)], [1, K.mix('#c8a478', P.hor, 0.25)]], { rim: P.rim, rimA: 0.3, rimW: 3 });
    // the far bank of the wadi with small arak trees
    K.profile(c, cam, 0.6, (X) => FB - 40 - 50 * K.fbm1(X / 400, 31, 3), [[0, '#c8aa7c'], [1, '#d4ba8c']]);
    for (let i = 0; i < 14; i++) { const X = -2400 + i * 360 + K.rnd(i, 51) * 200, [, gy] = K.proj(cam, X, FB - 40 - 50 * K.fbm1(X / 400, 31, 3) + 10, 0.6); void gy; tree(c, cam, t, X, FB - 30 - 50 * K.fbm1(X / 400, 31, 3), 0.55 + K.rnd(i, 52) * 0.3, i, true); }
    ground(c, cam, A.sand, FB - 4);
    const list = [];
    for (const [X, Y, sc, i] of TREES) list.push({ Y, f: () => tree(c, cam, t, X, Y, sc, i) });
    list.push({ Y: FB + 40, f: () => rocks(c, cam) });
    if (o.gatherer) { const Se = stateSeW(t); list.push({ Y: Se.Y, f: () => { drawMan(c, cam, Se, P); gathererProps(c, Se, t); } }); }
    layer(list);
  });
  if (o.birds) birds(ctx, t, o.birds[0], o.birds[1], 7, o.birds[2], o.birds[3] || 1, '#2a2030', 1.1);
  finish(ctx, t, P);
}

// ------------------------------------------------------------------ the market (world X 0 = between the seller and the buyer)
const SE_M = { X: -150, Y: FB + 40, seat: 0.22 }, BU_STOP = 105, BU_T0 = 11.2, BU_V = 140, BU_X0 = 560;
const BU_TS = BU_T0 + (BU_X0 - BU_STOP) / BU_V;
const PICK = 13.9, HOLD = [14.3, 16.6], KNIFE = 16.8, GIVE = [22.2, 22.9], COIN = [23.3, 24.0];
function stateSeM(t) {
  const a = { who: 'Se', look: LK.Se, X: SE_M.X, Y: SE_M.Y, facing: 1, sc: 1 };
  const pick = io(t, PICK, PICK + 0.4), hold = io(t, HOLD[0], HOLD[0] + 0.5), knife = io(t, KNIFE, KNIFE + 0.5), give = io(t, GIVE[0], GIVE[1]), back = io(t, GIVE[1] + 0.2, GIVE[1] + 0.8);
  const coin = io(t, COIN[0], COIN[1]), keep = io(t, COIN[1] + 0.2, COIN[1] + 0.8);
  // near hand: down to the bundle beside him, up with a stick, held between them, then to his lap (trimming), then out to the
  // buyer; far hand rests, then takes the coin
  let hn = mixP([0.18, -0.34], [0.3, -0.3], pick);
  hn = mixP(hn, [0.25, -0.8], hold); hn = mixP(hn, [0.2, -0.4], knife); hn = mixP(hn, [0.3, -0.56], give); hn = mixP(hn, [0.18, -0.36], back);
  let hf = mixP([0.16, -0.33], [0.24, -0.46], knife * (1 - give));
  hf = mixP(hf, [0.28, -0.52], coin); hf = mixP(hf, [0.14, -0.38], keep);
  a.pose = K.sitPose({ seat: SE_M.seat, lean: 0.06 + 0.06 * knife * (1 - give), hands: [hf, hn], headTilt: 0.06 - 0.1 * hold * (1 - knife) + 0.16 * knife * (1 - give) + breathe(t) });
  a.holding = t > PICK + 0.3 && t < GIVE[1];
  a.coin = t > COIN[1] - 0.05;
  return a;
}
function stateBu(t) {
  const a = { who: 'Bu', look: LK.Bu, X: BU_STOP, Y: GY + 14, facing: -1, sc: 1.02 };
  if (t < BU_TS) { const d = BU_V * (t - BU_T0); a.X = BU_X0 - d; a.pose = K.walkPose(d / MH, { lean: 0.05 }); return a; }
  const point = pulse(t, 13.4, 13.8, 14.4, 14.9), take = io(t, GIVE[0] + 0.1, GIVE[1]), coin = io(t, COIN[0] - 0.4, COIN[0] + 0.3), back = io(t, COIN[1], COIN[1] + 0.5);
  let hn = mixP(REST[1], [0.28, -0.42], point);
  hn = mixP(hn, [0.27, -0.56], take); hn = mixP(hn, [0.12, -0.62], io(t, GIVE[1] + 0.3, GIVE[1] + 0.9));
  let hf = mixP(REST[0], [0.06, -0.5], coin); hf = mixP(hf, [0.26, -0.53], io(t, COIN[0] + 0.2, COIN[1])); hf = mixP(hf, REST[0], back);
  a.pose = lerpPose(K.walkPose((BU_X0 - BU_STOP) / MH, { lean: 0.05 }), K.standPose({ hands: [hf, hn], headTilt: 0.08 + 0.06 * point + breathe(t, 1) }), io(t, BU_TS, BU_TS + 0.4));
  a.has = t > GIVE[1] - 0.05; a.coin = t > COIN[0] && t < COIN[1];
  if (t > 24.6) { const d = (t - 24.6) * 130; a.X = BU_STOP + d; a.facing = 1; a.pose = { ...K.walkPose(d / MH, { lean: 0.05 }), hands: [K.walkPose(d / MH).hands[0], [0.12, -0.62]] }; }
  return a;
}
function marketPasser(t, k) {
  const L = k ? LK.P2 : LK.P1, v = k ? -100 : 120, X0 = k ? 1400 : 180, t0 = k ? 14.0 : 10.0;
  const a = { who: 'P' + k, look: L, Y: FB + 22 + k * 8, facing: Math.sign(v), sc: 0.95 };
  const d = Math.abs(v) * Math.max(0, t - t0); a.X = X0 + Math.sign(v) * d; a.pose = K.walkPose(d / MH, { lean: 0.07 });
  return a;
}
// the seller's bench (a raised wooden platform with a mat), the baskets of bundles, the awning over it
function bench(ctx, cam, part) {
  const p = (X, Y) => K.proj(cam, X, Y, 1), z = cam.z, X0 = -420, X1 = 10, hh = SE_M.seat * MH;
  const [x0, yb] = p(X0, FB + 12), [x1] = p(X1, FB + 12), [, yf] = p(0, FB + 64);
  if (part === 'top') {
    ctx.fillStyle = '#8a6440'; poly(ctx, [[x0, yb - hh * z], [x1, yb - hh * z], [x1 + 10 * z, yf - hh * z], [x0 - 10 * z, yf - hh * z]]); ctx.fill();
    ctx.fillStyle = '#b8483a'; poly(ctx, [[x0 + 40 * z, yb - hh * z + 2], [x1 - 30 * z, yb - hh * z + 2], [x1 - 22 * z, yf - hh * z - 4], [x0 + 46 * z, yf - hh * z - 4]]); ctx.fill();
    ctx.strokeStyle = K.rgba('#f2d890', 0.6); ctx.lineWidth = 3 * z; for (const u of [0.2, 0.8]) { ctx.beginPath(); ctx.moveTo(K.lerp(x0 + 44 * z, x1 - 26 * z, u), yb - hh * z + 4); ctx.lineTo(K.lerp(x0 + 50 * z, x1 - 18 * z, u), yf - hh * z - 6); ctx.stroke(); }
    // baskets of standing bundles behind him and at the front edge
    for (const [X, Y, n] of [[-390, FB + 30, 3], [-30, FB + 34, 2]]) {
      const [bx, by] = p(X, Y), bw = 70 * z;
      for (let k = 0; k < n; k++) sticks(ctx, bx - bw * 0.3 + k * 18 * z, by - hh * z - 10 * z, bx - bw * 0.3 + k * 18 * z + (k - 1) * 4 * z, by - hh * z - 90 * z, 5, 7 * z, true, 80 + k + X);
      ctx.fillStyle = '#a07848'; poly(ctx, [[bx - bw / 2, by - hh * z - 40 * z], [bx + bw / 2, by - hh * z - 40 * z], [bx + bw * 0.42, by - hh * z], [bx - bw * 0.42, by - hh * z]]); ctx.fill();
      ctx.strokeStyle = K.rgba('#5a3a1e', 0.5); ctx.lineWidth = 2 * z; for (let j = 1; j < 4; j++) { ctx.beginPath(); ctx.moveTo(bx - bw / 2 + 2, by - hh * z - 40 * z + j * 10 * z); ctx.lineTo(bx + bw / 2 - 2, by - hh * z - 40 * z + j * 10 * z); ctx.stroke(); }
    }
    // loose sticks laid in a row on the mat
    const [lx, ly] = p(-250, FB + 50);
    for (let k = 0; k < 6; k++) stick(ctx, [lx + k * 14 * z, ly - hh * z - 4 * z], [lx + k * 14 * z + 70 * z, ly - hh * z - 10 * z], 6 * z);
  } else {
    const g = ctx.createLinearGradient(0, yf - hh * z, 0, yf); g.addColorStop(0, '#7a5434'); g.addColorStop(1, '#5a3c24');
    ctx.fillStyle = g; ctx.fillRect(x0 - 10 * z, yf - hh * z, x1 - x0 + 20 * z, hh * z);
    ctx.strokeStyle = K.rgba('#2a1a0e', 0.4); ctx.lineWidth = 2 * z; for (let u = x0; u < x1; u += 46 * z) { ctx.beginPath(); ctx.moveTo(u, yf - hh * z + 4); ctx.lineTo(u, yf); ctx.stroke(); }
    ctx.fillStyle = '#9a7048'; ctx.fillRect(x0 - 14 * z, yf - hh * z - 6 * z, x1 - x0 + 28 * z, 8 * z);
  }
}
function awning(ctx, cam, t, X0, X1, top, dep, cA, cB, seed) {
  const p = (X, Y) => K.proj(cam, X, Y, 1), z = cam.z;
  const [bx0, by] = p(X0, FB - top), [bx1] = p(X1, FB - top), [fx0, fy] = p(X0 - 26, FB - top + dep), [fx1] = p(X1 + 26, FB - top + dep);
  const [, gy] = p(0, FB + 54);
  ctx.strokeStyle = WOOD; ctx.lineWidth = 7 * z; ctx.lineCap = 'round';
  for (const fx of [fx0 + 8 * z, fx1 - 8 * z]) { ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx, gy); ctx.stroke(); }
  const n = 9, sway = 3 * z * Math.sin(t * 1.6 + seed);
  for (let k = 0; k < n; k++) { ctx.fillStyle = k % 2 ? cA : cB; poly(ctx, [[K.lerp(bx0, bx1, k / n), by], [K.lerp(bx0, bx1, (k + 1) / n), by], [K.lerp(fx0, fx1, (k + 1) / n), fy + sway], [K.lerp(fx0, fx1, k / n), fy + sway]]); ctx.fill(); }
  const sc = 14 * z;
  for (let k = 0; k < Math.ceil((fx1 - fx0) / (sc * 2)); k++) { const cx = fx0 + sc + k * sc * 2; ctx.fillStyle = Math.floor((cx - fx0) / ((fx1 - fx0) / n)) % 2 ? cA : cB; ctx.beginPath(); ctx.arc(cx, fy + sway + Math.sin(t * 2.3 + k * 0.7) * 2 * z, sc, 0, Math.PI); ctx.fill(); }
}
function marketSet(ctx, cam, t) {
  const P = todAt(t);
  sky(ctx, cam, t, P);
  const Se = stateSeM(t), Bu = stateBu(t);
  lit(ctx, P, (c) => {
    // roofs and a minaret far behind
    K.profile(c, cam, 0.5, (X) => FB - 700 - 40 * Math.sin(X / 300) - (Math.abs(((X % 260) + 260) % 260 - 130) < 70 ? 30 : 0), [[0, '#e4d8c0'], [1, '#d8c8a8']]);
    sprite(c, cam, A.market);
    ground(c, cam, A.street);
    const list = [];
    list.push({ Y: FB + 5, f: () => awning(c, cam, t, -470, 60, 470, 90, '#efe6d2', '#3f6a5a', 1) });
    list.push({ Y: FB + 30, f: () => bench(c, cam, 'top') });
    list.push({ Y: Se.Y, f: () => { drawMan(c, cam, Se, P); if (Se.holding && Se.sx) { const h = handScr(Se, 1); stick(c, [h[0] - 0.02 * Se.s, h[1] + 0.07 * Se.s], [h[0] + 0.07 * Se.s, h[1] - 0.26 * Se.s], 0.026 * Se.s, t > 21.0 ? 1 : 0); } if (Se.coin && Se.sx) { const h = handScr(Se, 0); c.fillStyle = '#e8c060'; c.beginPath(); c.arc(h[0] + 4, h[1] - 6, 0.012 * Se.s, 0, K.TAU); c.fill(); } } });
    list.push({ Y: FB + 64, f: () => bench(c, cam, 'front') });
    for (const k of [0, 1]) { const Pk = marketPasser(t, k); list.push({ Y: Pk.Y, f: () => drawMan(c, cam, Pk, P) }); }
    list.push({ Y: Bu.Y, f: () => {
      drawMan(c, cam, Bu, P);
      if (Bu.has && Bu.sx) { const h = handScr(Bu, 1); stick(c, [h[0] - Bu.facing * 0.02 * Bu.s, h[1] + 0.07 * Bu.s], [h[0] + Bu.facing * 0.06 * Bu.s, h[1] - 0.25 * Bu.s], 0.026 * Bu.s, 1); }
      if (Bu.coin && Bu.sx) { const h = handScr(Bu, 0); c.fillStyle = '#e8c060'; c.beginPath(); c.arc(h[0], h[1] - 6, 0.012 * Bu.s, 0, K.TAU); c.fill(); }
    } });
    layer(list);
  });
  finish(ctx, t, P);
}

// ------------------------------------------------------------------ the courtyard (world X 0 = the fountain)
const FT_ = { X: 0, Y: FB + 100, w: 300 };
function fountain(ctx, cam, t) {
  const p = (X, Y) => K.proj(cam, X, Y, 1), z = cam.z, [x0, y0] = p(-FT_.w / 2, FT_.Y), [x1] = p(FT_.w / 2, FT_.Y), [cx] = p(0, 0), top = y0 - 80 * z;
  ctx.save(); ctx.globalAlpha = 0.3; ctx.drawImage(K.glowSprite('#000000'), x0 - 30 * z, y0 - 12 * z, x1 - x0 + 60 * z, 24 * z); ctx.restore();
  // the central column and its small bowl; the water rising and falling back on both sides
  const colTop = top - 120 * z;
  ctx.fillStyle = '#e8dcc4'; ctx.fillRect(cx - 14 * z, colTop, 28 * z, top - colTop + 4);
  ctx.fillStyle = '#d8ccb0'; ctx.beginPath(); ctx.ellipse(cx, colTop, 46 * z, 12 * z, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#c8b898'; ctx.beginPath(); ctx.moveTo(cx - 46 * z, colTop); ctx.quadraticCurveTo(cx, colTop + 34 * z, cx + 46 * z, colTop); ctx.fill();
  ctx.strokeStyle = K.rgba('#e8f6ff', 0.85); ctx.lineCap = 'round';
  for (const s of [-1, 1]) for (let k = 0; k < 3; k++) {
    ctx.lineWidth = (3.5 - k) * z; const r = (60 + k * 18) * z;
    ctx.beginPath(); ctx.moveTo(cx + s * 10 * z, colTop - 24 * z); ctx.quadraticCurveTo(cx + s * r * 0.8, colTop - 70 * z - k * 6 * z, cx + s * r * 1.5, top + 8 * z); ctx.stroke();
  }
  ctx.strokeStyle = K.rgba('#ffffff', 0.9); ctx.lineWidth = 4 * z; ctx.beginPath(); ctx.moveTo(cx, colTop - 4 * z); ctx.lineTo(cx, colTop - 30 * z - 4 * Math.sin(t * 9) * z); ctx.stroke();
  for (let k = 0; k < 10; k++) { const ph = (t * 1.4 + k / 10) % 1, s = k % 2 ? 1 : -1, r = (60 + (k % 3) * 18) * z; ctx.fillStyle = K.rgba('#ffffff', 0.85 * (1 - ph)); ctx.beginPath(); ctx.arc(cx + s * r * (0.4 + 1.1 * ph), colTop - 50 * z + ph * (top - colTop + 60 * z) * ph, 2.4 * z, 0, K.TAU); ctx.fill(); }
  // the basin (octagonal: three faces seen), the water inside, its rim
  const g = ctx.createLinearGradient(0, top, 0, y0); g.addColorStop(0, '#e2d6bc'); g.addColorStop(1, '#bcab88');
  ctx.fillStyle = g; poly(ctx, [[x0, top], [x0 + (x1 - x0) * 0.2, top + 6 * z], [x0 + (x1 - x0) * 0.8, top + 6 * z], [x1, top], [x1, y0 - 4 * z], [x0 + (x1 - x0) * 0.8, y0], [x0 + (x1 - x0) * 0.2, y0], [x0, y0 - 4 * z]]); ctx.fill();
  ctx.fillStyle = K.rgba('#000000', 0.08); ctx.fillRect(x0, top, (x1 - x0) * 0.2, y0 - top); ctx.fillStyle = K.rgba('#ffffff', 0.1); ctx.fillRect(x0 + (x1 - x0) * 0.8, top, (x1 - x0) * 0.2, y0 - top);
  ctx.strokeStyle = TILE; ctx.lineWidth = 6 * z; ctx.beginPath(); ctx.moveTo(x0, top + 30 * z); ctx.lineTo(x1, top + 30 * z); ctx.stroke();
  ctx.fillStyle = '#6aa0b8'; ctx.beginPath(); ctx.ellipse(cx, top, (x1 - x0) / 2 - 8 * z, 12 * z, 0, Math.PI, 0); ctx.fill();
  for (let k = 0; k < 3; k++) { const ph = (t * 0.7 + k / 3) % 1; ctx.strokeStyle = K.rgba('#ffffff', 0.5 * (1 - ph)); ctx.lineWidth = 1.5 * z; ctx.beginPath(); ctx.ellipse(cx, top - 2 * z, 30 * z + ph * 90 * z, 3 * z + ph * 4 * z, 0, Math.PI, K.TAU); ctx.stroke(); }
  ctx.fillStyle = '#efe4cc'; ctx.fillRect(x0 - 6 * z, top - 6 * z, x1 - x0 + 12 * z, 9 * z);
}
// the man in white and blue at the fountain: wets the stick, cleans his teeth, tucks the stick into his turban, goes to the door
const BRUSH = [29.0, 35.6], TUCK = [36.0, 37.0], WALK = 37.4;
const MOUTH = [0.16, -0.865];
function stateBuC(t) {
  const a = { who: 'Bu', look: LK.Bu, X: -215, Y: GY + 20, facing: 1, sc: 1.02 };
  const b = Math.sin(t * 15), b2 = Math.sin(t * 7.3);
  let hn = [0.31, -0.6], hf = REST[0], tilt = 0.12;
  if (t < BRUSH[0]) { hn = [0.32 + 0.01 * Math.sin(t * 6), -0.6]; tilt = 0.2; }
  else {
    const toM = io(t, BRUSH[0], BRUSH[0] + 0.5);
    hn = mixP([0.31, -0.6], [MOUTH[0] + 0.012 * b * (t < BRUSH[1] ? 1 : 0), MOUTH[1] + 0.006 * b2 * (t < BRUSH[1] ? 1 : 0)], toM);
    hf = mixP(REST[0], [0.04, -0.56], toM);
    tilt = K.lerp(0.12, -0.02, toM) + 0.015 * b2 * (t < BRUSH[1] ? 1 : 0);
    if (t > BRUSH[1]) { const dn = io(t, BRUSH[1], BRUSH[1] + 0.3), tuck = io(t, TUCK[0], TUCK[1] - 0.3), off = io(t, TUCK[1] - 0.2, TUCK[1] + 0.3); hn = mixP(mixP(hn, [0.24, -0.6], dn), [0.0, -1.0], tuck); hn = mixP(hn, REST[1], off); hf = mixP(hf, REST[0], dn); tilt = K.lerp(tilt, 0.05, dn) - 0.04 * tuck * (1 - off); }
  }
  a.pose = K.standPose({ lean: 0.02, hands: [hf, hn], headTilt: tilt + breathe(t, 0.4) });
  a.stickMode = t < TUCK[1] - 0.15 ? 'hand' : 'turban';
  a.brushing = t > BRUSH[0] + 0.4 && t < BRUSH[1];
  if (t > WALK) { const d = (t - WALK) * 125; a.X = -215 + d; a.Y = K.lerp(GY + 20, GY + 50, io(t, WALK, WALK + 1.5)); a.pose = lerpPose(a.pose, K.walkPose(d / MH, { lean: 0.05 }), io(t, WALK, WALK + 0.3)); doorIn(a, t, d); }
  return a;
}
// the man in green across the fountain: washes his hands and forearms in the falling water, then goes in ahead
function stateWu(t) {
  const a = { who: 'Wu', look: LK.Wu, X: 215, Y: GY + 20, facing: -1, sc: 1 };
  const r = Math.sin(t * 6.5), r2 = Math.cos(t * 6.5);
  a.pose = K.standPose({ lean: 0.1, hands: [[0.3 + 0.03 * r, -0.6 + 0.02 * r2], [0.33 - 0.03 * r, -0.62 - 0.02 * r2]], headTilt: 0.22 + breathe(t, 2) });
  if (t > 35.8) { const sh = io(t, 35.8, 36.4); a.pose = lerpPose(a.pose, K.standPose({ lean: 0.02, headTilt: 0.06 }), sh); }
  if (t > 36.6) { const d = (t - 36.6) * 110; a.facing = 1; a.X = 215 + d; a.Y = K.lerp(GY + 20, GY + 34, io(t, 36.6, 37.8)); a.pose = lerpPose(K.standPose({ lean: 0.02, headTilt: 0.06 }), K.walkPose(d / MH, { lean: 0.05 }), io(t, 36.6, 36.9)); doorIn(a, t, d); }
  return a;
}
// a man reaching the door: he steps up to the threshold, leaves his sandals and goes into the shade
function doorIn(a, t, d) {
  const dX = CY.DX - 20;
  if (a.X > dX - 60) { const u = K.clamp((a.X - (dX - 60)) / 80); a.X = Math.min(a.X, dX + 20); a.Y = K.lerp(a.Y, FB + 8, u); a.sc = K.lerp(a.sc, 0.92, u); a.alpha = 1 - K.sstep(0.6, 1, u); a.inside = u > 0.7; }
}
function courtSet(ctx, cam, t, o = {}) {
  const P = todAt(t);
  sky(ctx, cam, t, P);
  const Bu = stateBuC(t), Wu = stateWu(t);
  lit(ctx, P, (c) => {
    sprite(c, cam, A.court);
    ground(c, cam, A.pave);
    const list = [];
    list.push({ Y: FT_.Y, f: () => fountain(c, cam, t) });
    list.push({ Y: Wu.Y - 0.5, f: () => drawMan(c, cam, Wu, P) });
    list.push({ Y: Bu.Y, f: () => {
      drawMan(c, cam, Bu, P);
      if (!Bu.sx || (Bu.alpha ?? 1) < 0.05) return;
      if (Bu.stickMode === 'hand') {
        const h = handScr(Bu, 1), s = Bu.s, f = Bu.facing;
        // held across: the bristled tip towards his mouth when brushing, down into the water before
        const toward = t > BRUSH[0] + 0.2 ? [h[0] - f * 0.11 * s, h[1] - 0.004 * s] : [h[0] + f * 0.09 * s, h[1] + 0.1 * s];
        stick(c, [h[0] + f * 0.05 * s, h[1] + 0.012 * s], toward, 0.018 * s, 1, t < BRUSH[0] + 0.6 ? 1 : 0);
        // the beard covers the brush end at the mouth
        if (Bu.brushing) { const hc = Bu.pose._hc; if (hc) { const hx = Bu.sx + f * hc[0] * s, hy = Bu.sy + hc[1] * s; c.fillStyle = LK.Bu.beard; c.beginPath(); c.ellipse(hx + f * 0.044 * s, hy + 0.04 * s, 0.017 * s, 0.024 * s, 0, 0, K.TAU); c.fill(); } }
      } else {
        // the stick tucked into the turban above the ear
        const hc = Bu.pose._hc; if (hc) { const s = Bu.s, f = Bu.facing, hx = Bu.sx + f * hc[0] * s, hy = Bu.sy + hc[1] * s; stick(c, [hx - f * 0.05 * s, hy - 0.035 * s], [hx + f * 0.015 * s, hy - 0.075 * s], 0.014 * s, 0); c.fillStyle = LK.Bu.wrap; c.beginPath(); c.ellipse(hx - f * 0.02 * s, hy - 0.05 * s, 0.03 * s, 0.014 * s, -0.3 * f, 0, K.TAU); c.fill(); }
      }
    } });
    // sandals left at the door
    list.push({ Y: FB + 14, f: () => { const n = (Wu.inside ? 1 : 0) + (Bu.inside ? 1 : 0); for (let k = 0; k < n; k++) { const [x, y, z] = K.proj(cam, CY.DX - 60 + k * 44, FB + 16 + (k % 2) * 6, 1); c.fillStyle = k ? '#5a3a24' : '#7a4a2c'; for (const dd of [-7, 7]) { c.beginPath(); c.ellipse(x + dd * z, y, 5.5 * z, 13 * z, 0.15, 0, K.TAU); c.fill(); } } } });
    layer(list);
  });
  // pigeons on the arcade cornice
  for (let k = 0; k < 4; k++) { const [x, y, z] = K.proj(cam, -380 + k * 70, FB - CY.wh + 2, 1); const pk = Math.max(0, Math.sin(t * 2.6 + k * 1.9)) ** 6; ctx.save(); ctx.translate(x, y); ctx.rotate(0.3 * pk); ctx.fillStyle = k % 2 ? '#cfcac4' : '#9a9aa4'; ctx.beginPath(); ctx.ellipse(0, -5 * z, 9 * z, 5 * z, 0, 0, K.TAU); ctx.fill(); ctx.beginPath(); ctx.arc((k % 2 ? 8 : -8) * z, -9 * z, 3.2 * z, 0, K.TAU); ctx.fill(); ctx.restore(); }
  finish(ctx, t, P);
}

// ------------------------------------------------------------------ close shots (hands and objects only)
function blurBg(ctx, fn) {
  LOX.setTransform(1, 0, 0, 1, 0, 0); LOX.globalAlpha = 1; LOX.globalCompositeOperation = 'source-over'; LOX.filter = 'none';
  LOX.save(); LOX.scale(0.5, 0.5); fn(LOX); LOX.restore();
  ctx.save(); ctx.filter = 'blur(14px)'; ctx.drawImage(LO, -40, -40, W + 80, H + 80); ctx.restore();
}
// a big stylised hand (screen); see h3342: wrist at (x, y), pointing along ang, s = palm length, curl 0..1
function bigHand(ctx, x, y, s, ang, curl, skin, { flip = 1, palm = false, thumb = 0.4 } = {}) {
  const line = K.shade(skin, -0.45), lite = K.shade(skin, palm ? 0.14 : 0.06);
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s * flip);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const fing = [[-0.27, 0.58], [-0.09, 0.66], [0.09, 0.62], [0.26, 0.5]];
  const fpts = (fy, L, k) => {
    const a1 = curl * 0.9 + k * 0.05 * (1 - curl), a2 = a1 + curl * 1.3, b = [0.95, fy];
    const j = [b[0] + Math.cos(a1) * L * 0.55, b[1] + Math.sin(a1) * L * 0.55], e = [j[0] + Math.cos(a2) * L * 0.45, j[1] + Math.sin(a2) * L * 0.45];
    return [b, j, e];
  };
  const strokeF = (pts, w, col) => { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); ctx.quadraticCurveTo(pts[1][0], pts[1][1], (pts[1][0] + pts[2][0]) / 2, (pts[1][1] + pts[2][1]) / 2); ctx.lineTo(pts[2][0], pts[2][1]); ctx.stroke(); };
  fing.forEach(([fy, L], k) => strokeF(fpts(fy, L, k), 0.25, line));
  fing.forEach(([fy, L], k) => strokeF(fpts(fy, L, k), 0.2, K.shade(skin, 0.04 - k * 0.03)));
  fing.forEach(([fy, L], k) => { const e = fpts(fy, L, k)[2]; ctx.fillStyle = K.rgba(palm ? '#f6dccc' : '#f2e0d0', 0.45); ctx.beginPath(); ctx.ellipse(e[0], e[1], 0.06, 0.045, 0, 0, K.TAU); ctx.fill(); });
  ctx.fillStyle = line; ctx.beginPath(); ctx.roundRect(-0.04, -0.46, 1.04, 0.92, 0.3); ctx.fill();
  const g = ctx.createLinearGradient(0, -0.42, 0, 0.42); g.addColorStop(0, lite); g.addColorStop(1, K.shade(skin, -0.1));
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(0, -0.42, 0.98, 0.84, 0.27); ctx.fill();
  ctx.strokeStyle = K.rgba(line, 0.3); ctx.lineWidth = 0.02; for (const fy of [-0.24, -0.08, 0.08, 0.24]) { ctx.beginPath(); ctx.moveTo(0.3, fy * 0.8); ctx.lineTo(0.85, fy); ctx.stroke(); }
  const ta = -0.9 + thumb * 0.9, t1 = [0.25, -0.38], t2 = [t1[0] + Math.cos(ta) * 0.4, t1[1] + Math.sin(ta) * 0.4], t3 = [t2[0] + Math.cos(ta + 0.5 + curl * 0.4) * 0.32, t2[1] + Math.sin(ta + 0.5 + curl * 0.4) * 0.32];
  strokeF([t1, t2, t3], 0.27, line); strokeF([t1, t2, t3], 0.21, K.shade(skin, 0.08));
  ctx.restore();
}
// a fist closed round a stick that runs across it (the back of the hand towards the viewer); (x, y) = centre of the grip,
// s = size, dir = +1 the fingers wrap from above on the right side; the stick must be drawn before
function fist(ctx, x, y, s, skin, ang = 0) {
  const line = K.shade(skin, -0.45);
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); ctx.lineJoin = 'round';
  // the back of the hand rising from the wrist below
  ctx.fillStyle = line; ctx.beginPath(); ctx.roundRect(-0.52, -0.22, 1.04, 1.1, 0.34); ctx.fill();
  const g = ctx.createLinearGradient(0, -0.2, 0, 0.9); g.addColorStop(0, K.shade(skin, 0.1)); g.addColorStop(1, K.shade(skin, -0.12));
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(-0.48, -0.18, 0.96, 1.04, 0.3); ctx.fill();
  // four curled fingers over the stick (seen as rolls), knuckle lines
  for (let k = 0; k < 4; k++) {
    const fx = -0.36 + k * 0.24;
    ctx.fillStyle = line; ctx.beginPath(); ctx.roundRect(fx - 0.13, -0.36, 0.26, 0.44, 0.13); ctx.fill();
    ctx.fillStyle = K.shade(skin, 0.06 - k * 0.025); ctx.beginPath(); ctx.roundRect(fx - 0.105, -0.335, 0.21, 0.39, 0.105); ctx.fill();
    ctx.fillStyle = K.rgba('#f2e0d0', 0.45); ctx.beginPath(); ctx.ellipse(fx, -0.26, 0.06, 0.04, 0, 0, K.TAU); ctx.fill();
  }
  // the thumb across the front
  ctx.strokeStyle = line; ctx.lineWidth = 0.27; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-0.5, 0.42); ctx.quadraticCurveTo(-0.2, 0.2, 0.18, 0.18); ctx.stroke();
  ctx.strokeStyle = K.shade(skin, 0.1); ctx.lineWidth = 0.21; ctx.beginPath(); ctx.moveTo(-0.5, 0.42); ctx.quadraticCurveTo(-0.2, 0.2, 0.18, 0.18); ctx.stroke();
  ctx.restore();
}
function cuffSleeve(ctx, x, y, s, ang, col, cuff, cloak) {
  // a sleeve from the wrist (x, y) running along `ang` off the frame: a tapered tube, lit on one side, with folds
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  if (cloak) {
    const cg = ctx.createLinearGradient(0, -1.3, 0, 1.3); cg.addColorStop(0, K.shade(cloak, 0.15)); cg.addColorStop(1, K.shade(cloak, -0.25));
    ctx.fillStyle = cg; ctx.beginPath(); ctx.moveTo(0.5, -0.78); ctx.quadraticCurveTo(2.2, -1.25, 4, -1.35); ctx.lineTo(4, 1.45); ctx.quadraticCurveTo(2.2, 1.3, 0.45, 0.82); ctx.closePath(); ctx.fill();
  }
  const g = ctx.createLinearGradient(0, -0.9, 0, 0.9); g.addColorStop(0, K.shade(col, 0.16)); g.addColorStop(0.55, col); g.addColorStop(1, K.shade(col, -0.28));
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0.02, -0.5); ctx.quadraticCurveTo(1.6, -0.72, 4, -0.95); ctx.lineTo(4, 0.95); ctx.quadraticCurveTo(1.6, 0.72, 0.02, 0.5); ctx.quadraticCurveTo(-0.06, 0, 0.02, -0.5); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba(K.shade(col, -0.45), 0.45); ctx.lineWidth = 0.05; ctx.lineCap = 'round';
  for (const [a0, a1, b] of [[0.5, 1.6, -0.15], [1.2, 2.6, 0.25], [2.0, 3.5, -0.3]]) { ctx.beginPath(); ctx.moveTo(a0, b * 0.6); ctx.quadraticCurveTo((a0 + a1) / 2, b + 0.18, a1, b * 1.2); ctx.stroke(); }
  if (cuff) { ctx.fillStyle = cuff; ctx.beginPath(); ctx.roundRect(-0.04, -0.54, 0.24, 1.08, 0.1); ctx.fill(); ctx.strokeStyle = K.rgba('#000000', 0.12); ctx.lineWidth = 0.03; ctx.beginPath(); ctx.moveTo(0.2, -0.52); ctx.lineTo(0.2, 0.52); ctx.stroke(); }
  ctx.restore();
}
// a bare forearm from the wrist (x, y) along `ang`, the rolled sleeve and the sleeve beyond (the seller works with his sleeves up)
function forearm(ctx, x, y, s, ang, skin, col) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  const g = ctx.createLinearGradient(0, -0.6, 0, 0.6); g.addColorStop(0, K.shade(skin, 0.1)); g.addColorStop(1, K.shade(skin, -0.22));
  ctx.fillStyle = K.shade(skin, -0.45); ctx.beginPath(); ctx.moveTo(0, -0.42); ctx.quadraticCurveTo(0.9, -0.62, 1.9, -0.56); ctx.lineTo(1.9, 0.58); ctx.quadraticCurveTo(0.9, 0.62, 0, 0.42); ctx.closePath(); ctx.fill();
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, -0.38); ctx.quadraticCurveTo(0.9, -0.57, 1.9, -0.52); ctx.lineTo(1.9, 0.54); ctx.quadraticCurveTo(0.9, 0.57, 0, 0.38); ctx.closePath(); ctx.fill();
  const cg = ctx.createLinearGradient(0, -0.8, 0, 0.8); cg.addColorStop(0, K.shade(col, 0.15)); cg.addColorStop(1, K.shade(col, -0.25));
  ctx.fillStyle = cg; ctx.beginPath(); ctx.roundRect(1.8, -0.72, 0.5, 1.44, 0.22); ctx.fill();
  ctx.strokeStyle = K.rgba('#000000', 0.2); ctx.lineWidth = 0.04; for (const u of [1.95, 2.1]) { ctx.beginPath(); ctx.moveTo(u, -0.7); ctx.lineTo(u, 0.7); ctx.stroke(); }
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(2.25, -0.8); ctx.lineTo(4.5, -1.0); ctx.lineTo(4.5, 1.0); ctx.lineTo(2.25, 0.8); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// close: the seller's hands shave the bark off the tip; the fibres open into a brush
function trimClose(ctx, t) {
  blurBg(ctx, (c) => marketSet(c, cl(-120, 2.2, 1500), t));
  const P = todAt(t), u = t - 17.6, skin = LK.Se.skin;
  // the stick across the frame, held in his left fist, the tip to the right
  const sy = 1060 + 8 * Math.sin(t * 1.1), a = [60, sy + 40], b = [780, sy - 30], brush = io(u, 2.9, 3.9);
  const peel = K.clamp(u / 2.6);
  // the bark shaved back from the tip (the bare pale wood shows), the brush opening at the very end
  stick(ctx, a, b, 46, 0);
  const bareL = 150 * peel, ux = (b[0] - a[0]) / Math.hypot(b[0] - a[0], b[1] - a[1]), uy = (b[1] - a[1]) / Math.hypot(b[0] - a[0], b[1] - a[1]);
  if (bareL > 1) { ctx.save(); ctx.lineCap = 'butt'; ctx.strokeStyle = WOODL; ctx.lineWidth = 40; ctx.beginPath(); ctx.moveTo(b[0] - ux * bareL, b[1] - uy * bareL); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.strokeStyle = K.rgba('#c8b088', 0.6); ctx.lineWidth = 2; for (let k = -3; k <= 3; k++) { ctx.beginPath(); ctx.moveTo(b[0] - ux * bareL - uy * k * 5, b[1] - uy * bareL + ux * k * 5); ctx.lineTo(b[0] - uy * k * 5, b[1] + ux * k * 5); ctx.stroke(); } ctx.restore(); }
  if (brush > 0.01) {
    ctx.save(); ctx.strokeStyle = WOODL; ctx.lineCap = 'round';
    for (let k = -9; k <= 9; k++) { const sp = k * 2.6 * (0.6 + brush), L = 60 * brush * (0.8 + 0.2 * Math.cos(k)); ctx.strokeStyle = K.shade(WOODL, (k % 3) * 0.04 - 0.04); ctx.lineWidth = 3.2; ctx.beginPath(); ctx.moveTo(b[0] - ux * 30 - uy * k * 2, b[1] - uy * 30 + ux * k * 2); ctx.quadraticCurveTo(b[0] - uy * sp * 0.6, b[1] + ux * sp * 0.6, b[0] + ux * L - uy * sp * 1.4, b[1] + uy * L + ux * sp * 1.4); ctx.stroke(); }
    ctx.restore();
  }
  // curls of bark falling from the blade
  for (const [t0, k] of [[17.95, 0], [18.75, 1], [19.55, 2]]) { const v = t - t0; if (v < 0 || v > 1.6) continue; const x = b[0] - ux * (40 + k * 45) + 30 * v, y = b[1] + 30 + 520 * v * v; ctx.save(); ctx.translate(x, y); ctx.rotate(v * 4 + k); ctx.strokeStyle = BARK; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, 16, 0.3, 3.6); ctx.stroke(); ctx.strokeStyle = WOODL; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, 12, 0.5, 3.3); ctx.stroke(); ctx.restore(); }
  // his left hand holds the stick
  forearm(ctx, 300, sy + 120, 150, Math.PI / 2 + 0.35, skin, LK.Se.robe);
  fist(ctx, 300, sy + 6, 150, skin, -0.09);
  // his right hand with the small knife (in his fist, from the upper right): short strokes along the tip towards the end
  const stroke = u < 2.6 ? (u * 1.25) % 1 : 1, e = K.ease.inOutSine(stroke), away = io(u, 2.6, 3.1);
  const kx = K.lerp(b[0] - ux * 170, b[0] - ux * 40, e) + 200 * away, ky = K.lerp(b[1] - uy * 170, b[1] - uy * 40, e) - 30 - 260 * away;
  const fx = kx + 60, fy = ky - 110;
  forearm(ctx, fx + 30, fy - 60, 125, -Math.PI / 2 + 0.55, skin, LK.Se.robe);
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = '#4a2e1a'; ctx.lineWidth = 30; ctx.beginPath(); ctx.moveTo(fx + 30, fy - 40); ctx.lineTo(fx - 20, fy + 60); ctx.stroke();
  ctx.fillStyle = '#7a8088'; ctx.beginPath(); ctx.moveTo(fx - 40, fy + 50); ctx.lineTo(kx - 50, ky + 14); ctx.quadraticCurveTo(kx - 6, ky - 4, kx + 24, ky - 30); ctx.lineTo(fx + 4, fy + 80); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#d8dce2'; ctx.beginPath(); ctx.moveTo(fx - 34, fy + 54); ctx.lineTo(kx - 42, ky + 9); ctx.quadraticCurveTo(kx - 6, ky - 8, kx + 16, ky - 28); ctx.lineTo(fx - 2, fy + 76); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.rgba('#ffffff', 0.7); ctx.beginPath(); ctx.moveTo(fx - 22, fy + 64); ctx.lineTo(kx - 30, ky + 4); ctx.lineTo(kx - 20, ky); ctx.closePath(); ctx.fill();
  ctx.restore();
  fist(ctx, fx + 6, fy + 4, 120, skin, 0.5);
  finish(ctx, t, P);
  function ease(x) { return K.ease.inOutSine(x); }
}
// close: at the fountain the tooth-stick is held under the falling water, then shaken
function rinseClose(ctx, t) {
  blurBg(ctx, (c) => courtSet(c, cl(-60, 2.0, 1600), t));
  const P = todAt(t), u = t - 24.8, skin = LK.Bu.skin;
  // the stream of water falling from the top through the frame into the basin water at the bottom
  const wx = 640, by = 1520;
  ctx.fillStyle = '#7fb0c4'; ctx.beginPath(); ctx.ellipse(540, by + 60, 640, 110, 0, Math.PI, K.TAU); ctx.lineTo(1180, H); ctx.lineTo(-100, H); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e8dcc4'; ctx.fillRect(-20, by - 50 + 110, W + 40, 18);
  for (let k = 0; k < 4; k++) { const ph = (t * 0.9 + k / 4) % 1; ctx.strokeStyle = K.rgba('#ffffff', 0.6 * (1 - ph)); ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(wx, by + 20, 40 + ph * 240, 8 + ph * 22, 0, 0, K.TAU); ctx.stroke(); }
  const flow = (y0, y1, w, a) => { const g = ctx.createLinearGradient(wx - w, 0, wx + w, 0); g.addColorStop(0, K.rgba('#9ccbe0', 0)); g.addColorStop(0.18, K.rgba('#bfe0f0', a * 0.8)); g.addColorStop(0.45, K.rgba('#ffffff', a)); g.addColorStop(0.6, K.rgba('#e8f6ff', a)); g.addColorStop(0.85, K.rgba('#9ccbe0', a * 0.7)); g.addColorStop(1, K.rgba('#9ccbe0', 0)); ctx.fillStyle = g; ctx.fillRect(wx - w, y0, 2 * w, y1 - y0); ctx.strokeStyle = K.rgba('#ffffff', a * 0.7); ctx.lineWidth = 3; for (let k = 0; k < 3; k++) { const ox = (k - 1) * w * 0.35, ph = (t * 3 + k * 0.3) % 1; ctx.beginPath(); ctx.moveTo(wx + ox, y0 + (y1 - y0) * ph * 0.5); ctx.lineTo(wx + ox, y0 + (y1 - y0) * (ph * 0.5 + 0.3)); ctx.stroke(); } };
  // the stick enters the stream at sy; below it the water is broken into drops
  const inW = io(u, 0.4, 1.0) * (1 - io(u, 2.8, 3.2)), shake = u > 3.2 ? Math.sin((u - 3.2) * 30) * Math.exp(-(u - 3.2) * 2.5) : 0;
  const sy = 1000 + 30 * shake + 10 * Math.sin(t * 1.3), tipX = K.lerp(470, 720, inW) + 10 * shake;
  // the spout at the top of the frame
  ctx.fillStyle = '#b08a40'; ctx.beginPath(); ctx.roundRect(wx - 40, -30, 80, 90, 18); ctx.fill(); ctx.fillStyle = '#8a6a30'; ctx.fillRect(wx - 26, 50, 52, 16);
  flow(60, sy - 10, 52, 0.9);
  flow(sy + 20, by + 20, 58 * (1 - 0.4 * inW), 0.85 - 0.35 * inW);
  if (inW > 0.2) for (let k = 0; k < 8; k++) { const ph = (t * 2.2 + k / 8) % 1; ctx.fillStyle = K.rgba('#ffffff', 0.8 * (1 - ph)); ctx.beginPath(); ctx.arc(wx + Math.cos(k * 2.1) * 90 * ph, sy - 6 - Math.abs(Math.sin(k * 1.3)) * 70 * ph + 120 * ph * ph, 4, 0, K.TAU); ctx.fill(); }
  for (let k = 0; k < 18; k++) { const ph = (t * 1.6 + k / 18) % 1, side = k % 2 ? 1 : -1; if (inW < 0.2 && k > 6) continue; ctx.fillStyle = K.rgba('#ffffff', 0.85 * (1 - ph)); ctx.beginPath(); ctx.arc(wx + side * (10 + ph * (60 + (k % 5) * 30) * (0.3 + inW)), sy + 10 + ph * 420 * ph + (k % 3) * 10, 3 + (k % 3), 0, K.TAU); ctx.fill(); }
  // the stick held in his right fist from the left; the bristled end in the water
  const a = [150, sy + 50], b = [tipX, sy];
  stick(ctx, a, b, 40, 1, inW > 0.2 || u > 2.8 ? 1 : 0);
  // drops flying off when he shakes it
  if (u > 3.2) for (let k = 0; k < 10; k++) { const v = (u - 3.2) * 1.4 - k * 0.04; if (v < 0 || v > 1) continue; ctx.fillStyle = K.rgba('#ffffff', 0.9 * (1 - v)); ctx.beginPath(); ctx.arc(b[0] + Math.cos(k * 1.7) * 220 * v, b[1] + Math.sin(k * 1.7) * 120 * v + 300 * v * v, 5, 0, K.TAU); ctx.fill(); }
  cuffSleeve(ctx, 230, sy + 170, 170, Math.PI / 2 + 0.6, LK.Bu.robe, '#f8f4ea', LK.Bu.robe2);
  fist(ctx, 250, sy + 36, 150, skin, -0.05);
  finish(ctx, t, P);
}

// ------------------------------------------------------------------ the shots
const LABEL_KEYS = ['c1', 'c2', 'c3'];
// cover: the seller hands the fresh stick to the man in white and blue (market, morning)
function S0(ctx, t) { marketSet(ctx, cl(-40 + 6 * t, 2.05, 1830), 22.8 + 0.1 * t); }
// the valley of arak trees at first light
function S1(ctx, t) { const u = io(t, 0.6, 6.0); wadiSet(ctx, cl(K.lerp(-500, -150, u), K.lerp(0.62, 0.7, u), K.lerp(1500, 1560, u)), t, { birds: [1.6, 6.5, 620, 1] }); }
// the old man cuts a stick under an arak tree, bundles, shoulders it
function S2(ctx, t) { wadiSet(ctx, cl(kf(t, [[5.4, 70], [9.0, 110], [11.8, 260]]), kf(t, [[5.4, 1.75], [9.0, 1.6], [11.8, 1.4]]), 1800), t, { gatherer: true }); }
// the market: the man in white and blue comes to the bench; the seller holds up a stick
function S3(ctx, t) { marketSet(ctx, cl(kf(t, [[11.6, 200], [13.6, 40], [14.8, -80], [17.8, -100]]), kf(t, [[11.6, 1.3], [13.6, 1.7], [14.8, 2.15], [17.8, 2.3]]), 1820), t); }
// close: trimming the tip
function S4(ctx, t) { trimClose(ctx, t); }
// the stick handed over, a coin in return
function S5(ctx, t) { marketSet(ctx, cl(kf(t, [[21.8, -40], [24.9, 40]]), kf(t, [[21.8, 1.95], [24.9, 1.7]]), 1810), t); }
// close: the stick under the running water of the fountain
function S6(ctx, t) { rinseClose(ctx, t); }
// medium: cleaning his teeth beside the fountain; the other man washing across the water
function S7(ctx, t) { courtSet(ctx, cl(kf(t, [[28.8, -60], [35.4, -10]]), kf(t, [[28.8, 1.62], [35.4, 1.72]]), 1800), t); }
// the stick in the turban; the two men go to the prayer hall door and in
function S8(ctx, t) { courtSet(ctx, cl(kf(t, [[35.4, 40], [38.0, 260], [42.2, 420]]), kf(t, [[35.4, 1.25], [42.2, 1.05]]), 1790), t); }
// evening over the valley of arak trees
function S9(ctx, t) { const u = io(t, 41.8, 58.9); wadiSet(ctx, cl(K.lerp(300, -200, u), K.lerp(1.0, 0.66, u), K.lerp(1720, 1560, u)), t, { birds: [43.0, 9.0, 700, -1] }); }
const SHOTS = [[0, S0, 0], [1.0, S1, 0.8], [5.6, S2, 0.8], [11.6, S3, 0.8], [17.6, S4, 0.5], [21.9, S5, 0.5], [24.8, S6, 0.6], [28.9, S7, 0.5],
  [35.4, S8, 0.6], [42.0, S9, 1.0]];
function draw(ctx, t) {
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][0]) i--;
  const nb = SHOTS[i + 1], pb = SHOTS[i];
  if (nb && nb[2] > 0 && t > nb[0] - nb[2] / 2) dissolve(ctx, t, pb[1], nb[1], K.prog(t, nb[0] - nb[2] / 2, nb[0] + nb[2] / 2));
  else if (i > 0 && pb[2] > 0 && t < pb[0] + pb[2] / 2) dissolve(ctx, t, SHOTS[i - 1][1], pb[1], K.prog(t, pb[0] - pb[2] / 2, pb[0] + pb[2] / 2));
  else pb[1](ctx, t);
}
function dissolve(ctx, t, Af, Bf, u) {
  Af(ctx, t);
  BUFX.setTransform(1, 0, 0, 1, 0, 0); BUFX.globalAlpha = 1; BUFX.globalCompositeOperation = 'source-over'; BUFX.filter = 'none';
  BUFX.clearRect(0, 0, W, H);
  Bf(BUFX, t);
  ctx.save(); ctx.globalAlpha = K.ease.inOutSine(u); ctx.drawImage(BUF, 0, 0); ctx.restore();
}
function labelAt(key) { return LABEL_KEYS.includes(key) ? TOPC : null; }

export default {
  style: 'story_siwak_day', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 960 }, hookBias: 0.04,
  endRegion: { top: 220, bottom: 1180 }, endBias: 0.2,
  scrim: 0.4, vignette: 0.42, grain: 0.045,
};
