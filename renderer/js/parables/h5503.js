// h5503 «سيد الاستغفار أن تقول: اللهم أنت ربي لا إله إلا أنت، خلقتني وأنا عبدك، وأنا على عهدك ووعدك ما استطعت، أعوذ بك من شر
// ما صنعت، أبوء لك بنعمتك علي، وأبوء لك بذنبي فاغفر لي، فإنه لا يغفر الذنوب إلا أنت» قال: «ومن قالها من النهار موقنا بها، فمات من
// يومه قبل أن يمسي، فهو من أهل الجنة، ومن قالها من الليل وهو موقن بها، فمات قبل أن يصبح، فهو من أهل الجنة» (Shaddad ibn Aws;
// al-Bukhari): STORY EPISODE for a SAYING (an everyday man, no name, no claimed historical event). Built only from the hadith and
// its HadeethEnc explanation («أنها من أذكار الصباح والليل»: said in the morning and at night; «فمن قالها بيقين واستحضار لمعانيها»):
// one day and night of a potter in a mud-brick town, who says these words at nightfall and again in the morning.
//   0  cover: on his roof at dusk, kneeling on a mat, hands raised low, his clay lamp on the parapet behind him; the town below
//   1  hook + narrator line: the town at sunset, birds going home, lamps lit in the windows one by one (NO figure)
//   2  his roof terrace, empty, the sky deepening; a warm light rises in the stairwell door
//   3  «سيد الاستغفار أن تقول:» he comes up with the lamp, sets it on the parapet, kneels on the mat
//   4  «اللهم أنت ربي لا إله إلا أنت،» close: his two hands raised low, palms up, in the lamplight (no head in the frame)
//   5  «خلقتني وأنا عبدك،» medium, side view: kneeling, head bowed
//   6  «وأنا على عهدك ووعدك ما استطعت،» wide from above: his roof among the roofs, the lit windows, the first stars
//   7  «أعوذ بك من شر ما صنعت،» close: his right hand comes to rest on his chest
//   8  «أبوء لك بنعمتك علي، وأبوء لك بذنبي فاغفر لي،» closer side view: palms open; his head bows lower; the hands rise again
//   9  «فإنه لا يغفر الذنوب إلا أنت» wide: the roof at night; he lowers his hands and stays a while in the quiet
//  10  the night passes (time-lapse over the town): the stars turn, the windows go dark, the east pales
//  11  «ومن قالها من النهار موقنا بها،» first light: he steps out of his door, a hand on his chest, says it again; goes to work
//  12  «فمات من يومه قبل أن يمسي، فهو من أهل الجنة،» his workshop: he shapes a jar on the wheel; jars dry in the sun
//  13  the day passes over the workshop (the light warms, the row of jars grows)
//  14  «ومن قالها من الليل وهو موقن بها،» sunset: he walks home and goes in; in his room he lights the lamp, kneels, hands raised
//  15  «فمات قبل أن يصبح، فهو من أهل الجنة» his house at night, his window lit, the stars
//  16  the town through the night to the first light again; the hadith pages, the source, the brand.
// The words about dying and Paradise are TEXT ONLY: no death, no bed, no covered body, nothing of the unseen; his window stays lit.
// Nothing for Allah: no light from the sky, no rays, no glow on him; the one he addresses is never drawn (his head is bowed, his
// hands low; the only light near him is his clay lamp). Never the Prophet ﷺ. Faceless adult men only. No text here.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX, LO, LOX, LB, LBX;
const A = {}, TOPC = [W / 2, 420];

// ------------------------------------------------------------------ the man (one look all day: cream robe, brown cloak, white head-cloth,
// black beard; at work the cloak hangs on a peg and he wears an apron)
const LK = {
  M: { skin: '#c09070', beard: '#21170f', robe: '#ebe3d0', robe2: '#6e4a2e', cloak: true, wrap: '#f7f3ea', wrapStyle: 'ghutra', trousers: '#8a7a64' },
  Mw: { skin: '#c09070', beard: '#21170f', robe: '#e6dcc6', wrap: '#f7f3ea', wrapStyle: 'ghutra', trousers: '#8a7a64', apron: '#8a6040', rolled: true },
  Pa: { skin: '#a87a58', beard: '#3a2a1e', robe: '#5a6e5a', wrap: '#e8dcc4', wrapStyle: 'cap', trousers: '#3e4a3e', bundle: '#a88a5a' },
};

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const REST = [[-0.02, -0.5], [0.02, -0.49]], CHEST = [0.068, -0.655];
const breathe = (t, ph = 0) => 0.006 * Math.sin(t * 1.9 + ph);
const cm = (X, z, hy) => ({ x: X, y: 0, z, hy, cx: W / 2 });
const cl = (X, z, sy, Y = GY) => cm(X, z, sy - Y * z);
function handScr(a, i) { const h = a.pose._hands?.[i] || a.pose.hands[i]; return [a.sx + a.facing * h[0] * a.s, a.sy + h[1] * a.s]; }
function lerpPose(p, q, u) {
  if (u <= 0) return p; if (u >= 1) return q;
  const L = (a, b) => a.map((v, i) => K.lerp(v, b[i], u));
  return { ...q, hip: L(p.hip, q.hip), lean: K.lerp(p.lean || 0, q.lean || 0, u), feet: p.feet.map((f, i) => L(f, q.feet[i])),
    hands: p.hands.map((h, i) => L(h, q.hands[i])), headTilt: K.lerp(p.headTilt || 0, q.headTilt || 0, u), sway: K.lerp(p.sway || 0, q.sway || 0, u) };
}

// ------------------------------------------------------------------ the time of day (exteriors)
const P0 = { top: '#3a4a8a', mid: '#a07a9a', low: '#f4a074', hor: '#ffc888', glow: '#ff9a58', glowA: 0, star: 0, tint: '#141a3c', tintA: 0, winA: 0,
  rim: '#ffd8a8', rimA: 0.5, key: '#ffe8cc', keyA: 0.15, amb: '#3a3a60', ambA: 0.08, dir: 1, cw: 0, cn: 0, cloudA: 0.7, grade: '#ffe0c0', gradeA: 0.06, sh: 0.3 };
const T_ = (o) => ({ ...P0, ...o });
const TOD = {
  sunset: T_({ top: '#34468a', mid: '#9a7aa0', low: '#f0a07a', hor: '#ffc890', glow: '#ff9a58', glowA: 0.5, tint: '#5a3a5a', tintA: 0.14, winA: 0.25, rim: '#ffb070', rimA: 0.75, dir: 1, cw: 1, cloudA: 0.75, grade: '#ffd0b0', gradeA: 0.12 }),
  dusk: T_({ top: '#1e285a', mid: '#54487a', low: '#b8767e', hor: '#ec9c74', glow: '#ff8a50', glowA: 0.36, star: 0.25, tint: '#2a2450', tintA: 0.34, winA: 0.7, rim: '#ffb070', rimA: 0.4, amb: '#2a2a58', ambA: 0.18, cw: 0.6, cn: 0.4, cloudA: 0.6, gradeA: 0.08 }),
  blue: T_({ top: '#111842', mid: '#262e62', low: '#4e4676', hor: '#7c5672', glow: '#b06a5e', glowA: 0.16, star: 0.65, tint: '#161c44', tintA: 0.5, winA: 0.95, rimA: 0.3, amb: '#1e2450', ambA: 0.3, cw: 0.15, cn: 0.85, cloudA: 0.45, gradeA: 0.05 }),
  night: T_({ top: '#070a22', mid: '#10183a', low: '#20264c', hor: '#2e3056', glowA: 0, star: 1, tint: '#0e1232', tintA: 0.6, winA: 1, rimA: 0.25, amb: '#141a40', ambA: 0.36, cn: 1, cloudA: 0.35, gradeA: 0 }),
  predawn: T_({ top: '#121a44', mid: '#34447a', low: '#84789a', hor: '#d49e8a', glow: '#ffb890', glowA: 0.28, star: 0.4, tint: '#2a3060', tintA: 0.42, winA: 0.25, rimA: 0.3, amb: '#28305a', ambA: 0.26, cn: 0.7, cw: 0.3, cloudA: 0.5, dir: -1 }),
  dawn: T_({ top: '#4a68a6', mid: '#a6a6c8', low: '#f2c6a8', hor: '#ffdcb4', glow: '#ffd0a0', glowA: 0.45, star: 0, tint: '#6a5a7a', tintA: 0.14, winA: 0, rim: '#ffcfa0', rimA: 0.65, amb: '#6a6a90', ambA: 0.08, cw: 0.8, cloudA: 0.7, dir: -1, grade: '#ffe0d0', gradeA: 0.1 }),
  morning: T_({ top: '#3f78c0', mid: '#86b4e0', low: '#d0e4f0', hor: '#eeeedc', glowA: 0, tintA: 0, winA: 0, rim: '#fff2d6', rimA: 0.5, key: '#fff6e6', keyA: 0.2, amb: '#d8e0ff', ambA: 0.04, cloudA: 0.85, dir: -1, gradeA: 0.05, sh: 0.5 }),
  golden: T_({ top: '#3a5aa0', mid: '#ae9eb4', low: '#ffc890', hor: '#ffd8a0', glow: '#ffb060', glowA: 0.4, tint: '#8a5a3a', tintA: 0.08, rim: '#ffb46c', rimA: 0.85, cw: 0.9, dir: 1, grade: '#ffd0a0', gradeA: 0.14, sh: 0.8 }),
};
const TODK = [[0, TOD.sunset], [4, TOD.sunset], [9, TOD.dusk], [17, TOD.blue], [27, TOD.night], [36.9, TOD.night], [37.7, TOD.predawn], [38.7, TOD.dawn], [41.5, TOD.dawn],
  [44, TOD.morning], [48.7, TOD.morning], [49.6, TOD.golden], [50.4, TOD.sunset], [52.4, TOD.dusk], [55.5, TOD.blue], [58.5, TOD.night], [66, TOD.night], [74, TOD.predawn], [79.1, TOD.dawn]];
const todAt = (t) => K.palAt(t, TODK);
function lightOf(P, o = {}) {
  return { dir: o.dir ?? P.dir, rim: o.rim ?? P.rim, rimA: o.rimA ?? P.rimA, key: P.key, keyA: P.keyA, amb: P.amb, ambA: o.ambA ?? P.ambA, shadow: '#1a1426', tex: 0.12 };
}

// ------------------------------------------------------------------ painting
function poly(x, pts) { x.beginPath(); pts.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); x.closePath(); }
function mudTex(x, x0, w, h, col, seed, dens = 260) {
  for (let i = 0; i < (w * h) / dens; i++) {
    const cx = x0 + K.rnd(i, seed) * w, cy = -K.rnd(i, seed + 1) * h;
    K.dab(x, cx, cy, 10 + K.rnd(i, seed + 2) * 40, 3 + K.rnd(i, seed + 3) * 6, Math.PI / 2 + (K.rnd(i, seed + 4) - 0.5) * 0.3, K.shade(col, (K.rnd(i, seed + 5) - 0.5) * 0.16), 0.28, i + seed * 1000, 3);
  }
}
function crenel(x, u0, u1, top, col, sz = 22) { x.fillStyle = col; for (let u = u0; u < u1 - sz * 0.5; u += sz) { x.beginPath(); x.moveTo(u, top); x.lineTo(u + sz / 2, top - sz * 0.75); x.lineTo(u + sz, top); x.closePath(); x.fill(); } }
const MUD = '#c9a274';
// a Najdi mud house: walls, a shadow side, a parapet with triangular crenels, a band of small triangular vents, windows (recorded
// for the live window lights), a wooden spout
function mudHouse(x, u, base, bw, bh, col, k, win, sc = 1) {
  x.fillStyle = col; x.fillRect(u, base - bh, bw, bh);
  mudTex(x, u, bw, bh, col, 700 + k, 300 / sc);
  x.save(); x.translate(0, base); x.restore();
  x.fillStyle = K.shade(col, -0.2); x.fillRect(u + bw - 12 * sc, base - bh, 12 * sc, bh);
  x.fillStyle = K.shade(col, 0.06); x.fillRect(u - 2 * sc, base - bh - 5 * sc, bw + 4 * sc, 7 * sc);
  crenel(x, u, u + bw, base - bh - 5 * sc, K.shade(col, 0.03), 22 * sc);
  x.fillStyle = K.shade(col, -0.45);
  for (let v = u + 16 * sc; v < u + bw - 24 * sc; v += 26 * sc) { x.beginPath(); x.moveTo(v, base - bh + 26 * sc); x.lineTo(v + 6 * sc, base - bh + 16 * sc); x.lineTo(v + 12 * sc, base - bh + 26 * sc); x.closePath(); x.fill(); }
  const n = 1 + Math.floor(K.rnd(k, 31) * 2.6);
  for (let j = 0; j < n; j++) {
    const wx = u + 22 * sc + (n > 1 ? j * (bw - 60 * sc) / (n - 1) : (bw - 60 * sc) * K.rnd(k, 32)), wy = base - bh * (0.42 + 0.2 * K.rnd(k * 3 + j, 33)), ww = 18 * sc, wh = 24 * sc;
    x.fillStyle = '#3a2618'; x.fillRect(wx, wy, ww, wh);
    x.fillStyle = '#6a4a2c'; x.fillRect(wx - 3 * sc, wy - 3 * sc, ww + 6 * sc, 3 * sc);
    if (win) win.push({ x: wx, y: wy, w: ww, h: wh, k: k * 7 + j });
  }
  x.fillStyle = '#6a4a2c'; x.fillRect(u + bw * 0.3, base - bh + 8 * sc, 26 * sc, 5 * sc);
}
function palmSil(x, bx, by, h, lean, col, i, sc = 1) {
  const tx = bx + lean * h, ty = by - h;
  x.strokeStyle = col; x.lineCap = 'round';
  for (let s = 0; s < 12; s++) { const u0 = s / 12, u1 = (s + 1) / 12, p = (u) => [bx + lean * h * u * u, by - h * u]; const [ax, ay] = p(u0), [cx, cy] = p(u1); x.lineWidth = (14 - 6 * u0) * sc; x.beginPath(); x.moveTo(ax, ay); x.lineTo(cx, cy); x.stroke(); }
  x.fillStyle = col;
  for (let k = 0; k < 11; k++) {
    const a = -Math.PI / 2 + (k / 10 - 0.5) * 3.6 + (K.rnd(i * 11 + k, 5) - 0.5) * 0.2, L = (100 + (k % 3) * 22 + K.rnd(i * 11 + k, 6) * 26) * sc;
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.5 + L * 0.42;
    x.beginPath(); x.moveTo(tx, ty); x.quadraticCurveTo(tx + Math.cos(a) * L * 0.6, ty + Math.sin(a) * L * 0.6 - 16 * sc, ex, ey);
    x.quadraticCurveTo(tx + Math.cos(a) * L * 0.55, ty + Math.sin(a) * L * 0.5 + 5 * sc, tx, ty); x.fill();
  }
}
// the town: a band of mud houses with palms and a mosque with a tapered minaret; canvas bottom = the street level
const TOWN = { w: 3600, h: 900, MIN: 2280 };
function paintTown(seed, sc, withMosque, win) {
  const w = TOWN.w, h = TOWN.h, [c, x] = K.mk(w, h);
  x.setTransform(1, 0, 0, 1, 0, h);
  // the desert ridge beyond
  x.fillStyle = '#b49a7c'; x.beginPath(); x.moveTo(0, 0); for (let u = 0; u <= w; u += 24) x.lineTo(u, -420 * sc - 90 * K.fbm1(u / 600, seed, 3)); x.lineTo(w, 0); x.closePath(); x.fill();
  // palms behind the roofs
  for (let i = 0; i < (sc > 1 ? 5 : 18); i++) palmSil(x, K.rnd(i, seed + 1) * w, -150 * sc, (260 + K.rnd(i, seed + 2) * 160) * sc, (K.rnd(i, seed + 3) - 0.5) * 0.25, '#56704a', i + seed, sc);
  // back row then front row
  for (const row of [0, 1]) {
    let u = -40 - K.rnd(row, seed + 4) * 100;
    for (let i = 0; u < w; i++) {
      const k = seed * 13 + row * 400 + i, bw = (140 + K.rnd(k, 41) * 190) * sc, bh = (row ? 150 : 250) * sc + K.rnd(k, 42) * 170 * sc, base = row ? 0 : -50 * sc;
      if (withMosque && row === 0 && Math.abs(u + bw / 2 - TOWN.MIN) < 260 * sc) { u += bw; continue; }
      const col = K.mix(K.shade(MUD, (K.rnd(k, 43) - 0.5) * 0.14), '#d8c0a0', row ? 0 : 0.28);
      mudHouse(x, u, base, bw, bh, col, k, win, sc);
      if (row === 1 && K.rnd(k, 44) < (sc > 1 ? 0.12 : 0.3)) palmSil(x, u + bw + 10 * sc, 0, (300 + K.rnd(k, 45) * 120) * sc, (K.rnd(k, 46) - 0.5) * 0.3, '#4a6440', k, sc * 1.1);
      u += bw - 4 * sc;
    }
  }
  if (withMosque) {
    // the mosque's hall and its tapered mud minaret
    const mx = TOWN.MIN, base = -50 * sc, col = K.mix(MUD, '#d8c0a0', 0.22);
    x.fillStyle = col; x.fillRect(mx - 230 * sc, base - 200 * sc, 460 * sc, 200 * sc);
    mudTex(x, mx - 230 * sc, 460 * sc, 200 * sc, col, 911, 300);
    crenel(x, mx - 230 * sc, mx + 230 * sc, base - 205 * sc, K.shade(col, 0.04), 22 * sc);
    for (let j = 0; j < 4; j++) { x.fillStyle = '#3a2618'; x.beginPath(); x.roundRect(mx - 170 * sc + j * 100 * sc, base - 140 * sc, 20 * sc, 40 * sc, [10 * sc, 10 * sc, 0, 0]); x.fill(); }
    const b0 = 64 * sc, b1 = 40 * sc, mh = 470 * sc, top = base - 200 * sc - mh;
    const g = x.createLinearGradient(mx - b0 / 2, 0, mx + b0 / 2, 0); g.addColorStop(0, K.shade(col, 0.08)); g.addColorStop(1, K.shade(col, -0.18));
    x.fillStyle = g; poly(x, [[mx - b0 / 2, base - 200 * sc], [mx - b1 / 2, top], [mx + b1 / 2, top], [mx + b0 / 2, base - 200 * sc]]); x.fill();
    for (let j = 0; j < 4; j++) { const yy = base - 260 * sc - j * 90 * sc; x.fillStyle = K.shade(col, -0.45); x.beginPath(); x.moveTo(mx - 6 * sc, yy); x.lineTo(mx, yy - 12 * sc); x.lineTo(mx + 6 * sc, yy); x.closePath(); x.fill(); }
    x.fillStyle = K.shade(col, 0.05); x.fillRect(mx - b1 / 2 - 6 * sc, top - 8 * sc, b1 + 12 * sc, 8 * sc);
    crenel(x, mx - b1 / 2 - 6 * sc, mx + b1 / 2 + 6 * sc, top - 8 * sc, K.shade(col, 0.05), 13 * sc);
  }
  return c;
}
function paintClouds() {
  const base = K.paintSky({ w: 2160, h: 900, seed: 77, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.25, y1: 0.8, cover: 0.3, col: '#ffffff', lit: '#ffffff', litBottom: 0.7, sx: 700, sy: 60, flat: false } });
  const tintC = (col) => { const [c, x] = K.mk(base.width, base.height); x.drawImage(base, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, c.width, c.height); return c; };
  return { day: tintC('#f4f2f0'), warm: tintC('#f6a88a'), night: tintC('#2a2e5a') };
}
function paintClay(col) {
  const [c, x] = K.mk(2400, 1500);
  const g = x.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, K.shade(col, 0.04)); g.addColorStop(1, K.shade(col, -0.18));
  x.fillStyle = g; x.fillRect(0, 0, 2400, 1500);
  for (let i = 0; i < 900; i++) { const cx = K.rnd(i, 301) * 2400, cy = Math.pow(K.rnd(i, 302), 0.9) * 1500, L = (20 + K.rnd(i, 303) * 60) * (0.6 + cy / 900); for (const ox of [-2400, 0, 2400]) K.dab(x, cx + ox, cy, L, 3 + cy / 300, 0, K.shade(col, (K.rnd(i, 304) - 0.5) * 0.18), 0.25, i + 3000, 3); }
  for (let i = 0; i < 200; i++) { const cx = K.rnd(i, 305) * 2400, cy = 10 + Math.pow(K.rnd(i, 306), 0.8) * 1480, r = (1.2 + K.rnd(i, 307) * 2.2) * (0.6 + cy / 900); x.fillStyle = K.rgba('#4a3420', 0.2); x.beginPath(); x.ellipse(cx, cy, r * 1.3, r * 0.6, 0, 0, K.TAU); x.fill(); }
  const sh = x.createLinearGradient(0, 0, 0, 50); sh.addColorStop(0, K.rgba('#2a1608', 0.32)); sh.addColorStop(1, K.rgba('#2a1608', 0));
  x.fillStyle = sh; x.fillRect(0, 0, 2400, 50);
  return c;
}
// his roof: the parapet with crenels, the little stairwell room with its doorway (world X -500)
const RF = { x0: -1100, w: 2200, h: 330, ph: 130 };
function paintRoof() {
  const { w, h, ph } = RF, pad = 10, [c, x] = K.mk((w + 2 * pad) * PS, (h + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, h * PS);
  const col = '#c49a6c';
  // the stairwell room (behind the parapet line)
  const s0 = -RF.x0 - 640, s1 = -RF.x0 - 360;
  x.fillStyle = K.shade(col, -0.04); x.fillRect(s0, -300, s1 - s0, 300);
  mudTex(x, s0, s1 - s0, 300, K.shade(col, -0.04), 811);
  x.fillStyle = K.shade(col, -0.22); x.fillRect(s1 - 14, -300, 14, 300);
  crenel(x, s0, s1, -304, K.shade(col, 0.02), 24);
  x.fillStyle = K.shade(col, 0.05); x.fillRect(s0 - 2, -306, s1 - s0 + 4, 7);
  const dx = -RF.x0 - 500;
  x.fillStyle = '#2a1a10'; x.beginPath(); x.roundRect(dx - 48, -214, 96, 214, [10, 10, 0, 0]); x.fill();
  x.fillStyle = '#6a4a2c'; x.fillRect(dx - 56, -222, 112, 10);
  // the parapet
  x.fillStyle = col; x.fillRect(0, -ph, w, ph + 6);
  mudTex(x, 0, w, ph, col, 812);
  x.fillStyle = K.shade(col, 0.07); x.fillRect(-2, -ph - 6, w + 4, 8);
  crenel(x, 0, w, -ph - 6, K.shade(col, 0.04), 26);
  x.fillStyle = K.shade(col, -0.45);
  for (let v = 20; v < w - 30; v += 30) { x.beginPath(); x.moveTo(v, -ph + 34); x.lineTo(v + 7, -ph + 22); x.lineTo(v + 14, -ph + 34); x.closePath(); x.fill(); }
  x.fillStyle = '#6a4a2c'; x.fillRect(-RF.x0 + 420, -ph + 10, 40, 7);
  x.fillStyle = K.shade(col, -0.15); x.fillRect(0, -16, w, 16);
  return { c, X0: RF.x0 - pad, Y0: FB - h, w: w + 2 * pad, h: h + 6 };
}
// the lane: mud walls, his house (door at world X 0, his window above it), a neighbour's door, a palm over the wall
const LN = { x0: -1200, w: 2400, h: 700, WY: -400 };
function paintLane() {
  const { w, h } = LN, pad = 10, [c, x] = K.mk((w + 2 * pad) * PS, (h + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, h * PS);
  palmSil(x, -LN.x0 + 620, -300, 380, 0.16, '#4e6a42', 3);
  palmSil(x, -LN.x0 - 760, -280, 340, -0.12, '#4a6440', 5);
  const segs = [[0, 700, 380], [700, 560, 560], [1260, 400, 300], [1660, 740, 420]];
  for (const [s0, sw, sh] of segs) {
    const col = K.shade(MUD, (K.rnd(s0, 361) - 0.5) * 0.1);
    x.fillStyle = col; x.fillRect(s0, -sh, sw, sh + 6);
    mudTex(x, s0, sw, sh, col, 362 + s0);
    x.fillStyle = K.shade(col, 0.06); x.fillRect(s0 - 3, -sh - 5, sw + 6, 7);
    crenel(x, s0, s0 + sw, -sh - 5, K.shade(col, 0.03), 26);
    x.fillStyle = K.rgba('#000000', 0.1); x.fillRect(s0 + sw - 10, -sh, 10, sh);
    x.fillStyle = K.shade(col, -0.45);
    for (let v = s0 + 18; v < s0 + sw - 28; v += 30) { x.beginPath(); x.moveTo(v, -sh + 30); x.lineTo(v + 7, -sh + 18); x.lineTo(v + 14, -sh + 30); x.closePath(); x.fill(); }
  }
  // his door (world X 0): studded wooden leaves under a lintel; his window above it
  const dx = -LN.x0;
  x.fillStyle = K.shade(MUD, -0.1); x.fillRect(dx - 84, -250, 168, 250);
  x.fillStyle = '#2f5a6a'; x.fillRect(dx - 66, -228, 132, 228);
  x.strokeStyle = K.rgba('#000000', 0.3); x.lineWidth = 3; x.beginPath(); x.moveTo(dx, -228); x.lineTo(dx, 0); x.stroke();
  for (let r = 0; r < 6; r++) for (let q = 0; q < 4; q++) { x.fillStyle = '#c8a050'; x.beginPath(); x.arc(dx - 52 + q * 34 + (q > 1 ? 8 : 0), -200 + r * 36, 3.4, 0, K.TAU); x.fill(); }
  x.fillStyle = '#6a4a2c'; x.fillRect(dx - 96, -262, 192, 14);
  x.fillStyle = '#3a2618'; x.fillRect(dx - 26, LN.WY, 52, 66);
  x.fillStyle = '#6a4a2c'; x.fillRect(dx - 34, LN.WY - 8, 68, 8); x.fillRect(dx - 34, LN.WY + 66, 68, 6);
  // the neighbour's door
  const nx = dx + 860;
  x.fillStyle = K.shade(MUD, -0.1); x.fillRect(nx - 70, -210, 140, 210); x.fillStyle = '#6a3a2a'; x.fillRect(nx - 56, -192, 112, 192);
  x.fillStyle = '#6a4a2c'; x.fillRect(nx - 80, -220, 160, 12);
  x.fillStyle = K.shade(MUD, -0.15); x.fillRect(0, -18, w, 18);
  return { c, X0: LN.x0 - pad, Y0: FB - h, w: w + 2 * pad, h: h + 6 };
}
// the potter's workshop: an open front under a palm-frond awning, shelves of jars, his cloak on a peg; drying boards outside
const WS = { x0: -1000, w: 2000, h: 560 };
function paintShop() {
  const { w, h } = WS, pad = 10, [c, x] = K.mk((w + 2 * pad) * PS, (h + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, h * PS);
  const col = K.shade(MUD, 0.02), wh = 430;
  x.fillStyle = col; x.fillRect(0, -wh, w, wh + 6); mudTex(x, 0, w, wh, col, 821);
  x.fillStyle = K.shade(col, 0.06); x.fillRect(-3, -wh - 5, w + 6, 7); crenel(x, 0, w, -wh - 5, K.shade(col, 0.03), 26);
  const o0 = -WS.x0 - 420, o1 = -WS.x0 + 300, oh = 310;
  const g = x.createLinearGradient(0, -oh, 0, 0); g.addColorStop(0, '#2e1e12'); g.addColorStop(1, '#5e4228');
  x.fillStyle = g; x.fillRect(o0, -oh, o1 - o0, oh);
  // shelves with jars inside
  for (let r = 0; r < 2; r++) {
    const sy = -110 - r * 100; x.fillStyle = '#6a4a2c'; x.fillRect(o0 + 30, sy, o1 - o0 - 60, 7);
    for (let k = 0; k < 9; k++) { const jx = o0 + 70 + k * 68, jh = 34 + (k % 3) * 10; x.fillStyle = K.shade('#a8683e', (k % 3) * 0.06 - 0.12); x.beginPath(); x.ellipse(jx, sy - jh * 0.45, 20, jh * 0.5, 0, 0, K.TAU); x.fill(); x.fillRect(jx - 8, sy - jh - 6, 16, 10); }
  }
  // his cloak on a peg (inside, left)
  x.fillStyle = '#3a2618'; x.fillRect(o0 + 40, -oh + 36, 8, 10);
  x.fillStyle = '#6e4a2e'; x.beginPath(); x.moveTo(o0 + 30, -oh + 44); x.quadraticCurveTo(o0 + 12, -oh + 150, o0 + 24, -oh + 210); x.lineTo(o0 + 80, -oh + 214); x.quadraticCurveTo(o0 + 70, -oh + 140, o0 + 56, -oh + 44); x.closePath(); x.fill();
  // poles and the palm-frond awning
  for (const px of [o0 - 30, (o0 + o1) / 2, o1 + 30]) { x.fillStyle = '#7a5a3a'; x.fillRect(px - 7, -oh - 40, 14, oh + 40); }
  x.fillStyle = '#9a7a4a'; poly(x, [[o0 - 70, -oh - 60], [o1 + 70, -oh - 60], [o1 + 110, -oh - 4], [o0 - 110, -oh - 4]]); x.fill();
  x.strokeStyle = '#6a5030'; x.lineWidth = 3; for (let u = o0 - 100; u < o1 + 100; u += 14) { x.beginPath(); x.moveTo(u, -oh - 58); x.lineTo(u + 8, -oh - 2); x.stroke(); }
  for (let u = o0 - 106; u < o1 + 106; u += 9) { x.strokeStyle = '#7a5e38'; x.lineWidth = 2; x.beginPath(); x.moveTo(u, -oh - 4); x.lineTo(u + 3, -oh + 10 + 6 * Math.sin(u)); x.stroke(); }
  // the heap of clay by the door
  x.fillStyle = '#9a6a48'; x.beginPath(); x.ellipse(o0 + 90, -4, 70, 26, 0, Math.PI, 0); x.fill();
  x.fillStyle = K.shade(col, -0.15); x.fillRect(0, -16, w, 16);
  return { c, X0: WS.x0 - pad, Y0: FB - h, w: w + 2 * pad, h: h + 6 };
}
// his room at dusk (the toolkit's cut-away house)
const HW = 880, HH = 680, RPS = 2;
function paintRoom() {
  const H0 = K.paintHouse({ w: HW * RPS, h: HH * RPS, wall: '#8a5a40', wallD: '#4e3026', wood: '#9a6a40', roof: '#5a3a2a', rug: '#7a2a24', win: '#2c3170', seed: 53 });
  const x = H0.c.getContext('2d'), a = H0.anchors, fy = a.floorY, s = RPS, X = (wx) => (wx + HW / 2) * s;
  x.fillStyle = '#4a2a22'; x.fillRect(a.inner[0], fy - 9 * s, a.inner[2] - a.inner[0], 11 * s);
  const r0 = X(20), r1 = X(330), rh = 6 * s;
  x.fillStyle = '#6e2a26'; x.fillRect(r0, fy - rh, r1 - r0, rh);
  x.fillStyle = '#d8b46a'; x.fillRect(r0, fy - rh, r1 - r0, 1.6 * s); x.fillRect(r0, fy - 1.8 * s, r1 - r0, 1.4 * s);
  // a shelf with a jar and a bowl; a wall niche
  const s0 = X(-330), s1 = X(-200), sy = fy - 290 * s;
  x.fillStyle = '#7a4a2c'; x.fillRect(s0, sy, s1 - s0, 6 * s);
  x.fillStyle = '#9a5a36'; x.beginPath(); x.ellipse(s0 + 34 * s, sy - 22 * s, 16 * s, 22 * s, 0, 0, K.TAU); x.fill(); x.fillRect(s0 + 28 * s, sy - 52 * s, 12 * s, 12 * s);
  x.fillStyle = '#b07a46'; x.beginPath(); x.ellipse(s0 + 90 * s, sy - 7 * s, 18 * s, 8 * s, 0, 0, Math.PI); x.fill();
  x.fillStyle = '#382220'; x.fillRect(a.inner[0] - 10 * s, fy + 2 * s, a.inner[2] - a.inner[0] + 20 * s, H0.c.height - fy - 2 * s);
  A.room = H0.c; A.roomD = K.tint(H0.c, '#1c2052', 0.6);
  A.roomA = { x0: -HW / 2, y0: GY - fy / s, win: a.win.map((v) => v / s), inner: a.inner.map((v) => v / s) };
}
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H); [LO, LOX] = K.mk(W / 2, H / 2); [LB, LBX] = K.mk(W, H);
  A.clouds = paintClouds();
  A.win = []; A.winN = [];
  A.town = paintTown(11, 1, true, A.win);
  A.townN = paintTown(23, 1.5, false, A.winN);
  A.clay = paintClay('#b89470');
  A.sand = paintClay('#cdb08a');
  A.roof = paintRoof();
  A.lane = paintLane();
  A.shop = paintShop();
  paintRoom();
}

// ------------------------------------------------------------------ sky, town, lights
function sky(ctx, cam, t, P, o = {}) {
  const hz = cam.hy - 30 * cam.z, g = ctx.createLinearGradient(0, hz - 1800, 0, hz);
  g.addColorStop(0, P.top); g.addColorStop(0.45, P.mid); g.addColorStop(0.82, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // the glow of the horizon after sunset / before sunrise (a band, never a sun disk or rays)
  K.haze(ctx, hz - 40, 300, P.glow, P.glowA * 0.6);
  K.stars(ctx, t, { n: 230, y0: 0, y1: Math.max(200, hz - 120), a: P.star, seed: 17, ox: o.starOx ?? -t * 1.5 });
  const drift = -(t * 7 + cam.x * 0.03) + (o.cloudOx || 0);
  for (const [c, a] of [[A.clouds.day, (1 - P.cw) * (1 - P.cn)], [A.clouds.warm, P.cw * (1 - P.cn)], [A.clouds.night, P.cn]]) {
    if (a * P.cloudA < 0.01) continue;
    const cw = c.width;
    ctx.save(); ctx.globalAlpha = a * P.cloudA; for (let x = ((drift % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(c, x, hz - 1500, cw, c.height); ctx.restore();
  }
}
// draw opaque set pieces into the layer buffer, tint them towards the night colour, put them on the frame
function lit(ctx, P, fn, extra = 0) {
  LBX.setTransform(1, 0, 0, 1, 0, 0); LBX.globalAlpha = 1; LBX.globalCompositeOperation = 'source-over'; LBX.filter = 'none'; LBX.clearRect(0, 0, W, H);
  fn(LBX);
  const a = Math.min(0.85, P.tintA + extra);
  if (a > 0.005) { LBX.globalCompositeOperation = 'source-atop'; LBX.globalAlpha = a; LBX.fillStyle = P.tint; LBX.fillRect(0, 0, W, H); LBX.globalCompositeOperation = 'source-over'; LBX.globalAlpha = 1; }
  ctx.drawImage(LB, 0, 0);
}
// window k: lit in the evening, dark late at night; lit again the next evening, dark towards the end of the night
function winLit(k, t) {
  const r = K.rnd(k, 51), r2 = K.rnd(k, 52);
  const on1 = 2 + r * 12, off1 = 36.9 + r2 * 1.3, on2 = 50.6 + r * 6, off2 = 74.5 + r2 * 4;
  return Math.max(K.sstep(on1, on1 + 0.4, t) * (1 - K.sstep(off1, off1 + 0.2, t)), K.sstep(on2, on2 + 0.4, t) * (1 - K.sstep(off2, off2 + 0.3, t)));
}
function townLayer(c, cam, can, fx, lift, p) { K.drawLayer(c, cam, { variants: [can], p, x0: fx, y0: FB - lift - can.height }, 0); }
function winLights(ctx, cam, list, fx, lift, p, t, P, can, mul = 1) {
  if (P.winA * mul < 0.02) return;
  const zp = 1 + (cam.z - 1) * p;
  for (const wd of list) {
    const a = P.winA * mul * winLit(wd.k, t);
    if (a < 0.02) continue;
    const [x, y] = K.proj(cam, fx + wd.x, FB - lift - can.height + (can.height + wd.y), p);
    if (x < -40 || x > W + 40 || y < -40 || y > H + 40) continue;
    const fl = 0.85 + 0.15 * Math.sin(t * 5 + wd.k);
    ctx.save(); ctx.globalAlpha = a * fl; ctx.fillStyle = '#ffc874'; ctx.fillRect(x, y, wd.w * zp, wd.h * zp); ctx.restore();
    K.glow(ctx, x + wd.w * zp / 2, y + wd.h * zp / 2, 34 * zp, '#ffb050', 0.35 * a * fl);
  }
}
function sprite(ctx, cam, S) { const [x0, y0, z] = K.proj(cam, S.X0, S.Y0, 1); ctx.drawImage(S.c, x0, y0, S.w * z, S.h * z); }
function ground(ctx, cam, c, y0 = FB - 4) { K.drawLayer(ctx, cam, { variants: [c], p: 1, x0: -1200, y0, tile: true }, 0); }
function castShadow(ctx, sx, sy, s, P, al = 1) {
  if (P.sh <= 0.05) return;
  ctx.save(); ctx.globalAlpha = 0.18 * al * Math.min(1, P.sh * 2); ctx.translate(sx, sy); ctx.transform(1, 0, -P.dir * P.sh, 0.1, 0, 0);
  ctx.drawImage(K.glowSprite('#1a0e06'), -s * 0.17, -s, s * 0.34, s); ctx.restore();
}
function drawMan(ctx, cam, a, L, P) {
  const [x, y, z] = K.proj(cam, a.X, a.Y, 1), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  a.sx = x; a.sy = y; a.s = s;
  if (x < -s || x > W + s || al <= 0.01) return a;
  if (P && a.pose.mode === 'stand') castShadow(ctx, x, y, s, P, al);
  K.figure(ctx, x, y, s, a.facing, a.pose, a.look, L, { shadowA: 0.36 * al, alpha: al });
  return a;
}
function layer(list) { list.sort((p, q) => p.Y - q.Y); for (const it of list) it.f(); }
function finish(ctx, t, P) {
  if (P.gradeA > 0.005) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.gradeA; ctx.fillStyle = P.grade; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  K.motes(ctx, t, { n: 14, y0: 500, y1: 1750, col: '#fff0d8', a: 0.14 * (1 - P.cn * 0.6), r: [1.2, 2.6], rise: 5, seed: 81 });
}
// a small flight of birds (dark silhouettes), crossing between t0 and t0 + dur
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
// the clay lamp (screen): body, spout, flame and its light
function lamp(ctx, x, y, z, t, on = 1, gl = 1) {
  ctx.fillStyle = '#9a6234'; ctx.beginPath(); ctx.ellipse(x, y - 6 * z, 18 * z, 8 * z, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#7a4a26'; ctx.beginPath(); ctx.ellipse(x, y - 1 * z, 14 * z, 4 * z, 0, 0, Math.PI); ctx.fill();
  ctx.fillStyle = '#9a6234'; poly(ctx, [[x + 10 * z, y - 9 * z], [x + 24 * z, y - 13 * z], [x + 22 * z, y - 7 * z]]); ctx.fill();
  if (on <= 0.01) return;
  const fl = 0.9 + 0.06 * Math.sin(t * 7.3) + 0.04 * Math.sin(t * 13.1 + 1);
  const fh = (16 + 3 * Math.sin(t * 9)) * z * on, fx = x + 23 * z, fy = y - 13 * z, sw = Math.sin(t * 3.1) * 2 * z;
  K.glow(ctx, fx, fy - fh * 0.4, 170 * z * gl, '#ffa850', 0.4 * fl * on * gl);
  ctx.fillStyle = '#ffd98a'; ctx.beginPath(); ctx.moveTo(fx - 4.5 * z, fy); ctx.quadraticCurveTo(fx - 4 * z, fy - fh * 0.6, fx + sw, fy - fh); ctx.quadraticCurveTo(fx + 4.5 * z, fy - fh * 0.6, fx + 4.5 * z, fy); ctx.closePath(); ctx.fill();
  K.glow(ctx, fx, fy - fh * 0.4, 44 * z, '#fff0c0', 0.75 * fl * on);
}

// the hand laid flat on the chest, drawn clearly over the figure's near hand (the back of the hand, fingers towards the heart)
function chestHand(ctx, a, k) {
  if (!a.sx || !(k > 0.05) || (a.alpha ?? 1) < 0.05) return;
  const h = handScr(a, 1), s = a.s, f = a.facing, skin = a.look.skin, line = K.shade(skin, -0.42);
  ctx.save(); ctx.globalAlpha = Math.min(1, k * 1.6) * (a.alpha ?? 1); ctx.translate(h[0] - f * 0.01 * s, h[1] - 0.004 * s); ctx.scale(f, 1); ctx.rotate(0.55);
  ctx.fillStyle = line; ctx.beginPath(); ctx.ellipse(-0.006 * s, 0, 0.05 * s, 0.029 * s, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(-0.006 * s, 0, 0.045 * s, 0.0245 * s, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.shade(skin, 0.12); ctx.beginPath(); ctx.ellipse(0.004 * s, -0.008 * s, 0.025 * s, 0.009 * s, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.rgba(line, 0.75); ctx.lineWidth = Math.max(1, 0.0045 * s); ctx.lineCap = 'round';
  for (const d of [-0.011, 0, 0.011]) { ctx.beginPath(); ctx.moveTo(-0.018 * s, d * s); ctx.lineTo(-0.046 * s, d * 1.15 * s); ctx.stroke(); }
  ctx.restore();
}
// ------------------------------------------------------------------ the roof at nightfall (world X 0 = the middle of his mat)
const MAT = { X0: -70, X1: 230, Y: GY - 8 };
const DOOR_X = -500, LAMP_X = -66, LAMP_Y = GY - 26, STOP = 320, MAN_X = 20;
const T_UP = 7.9;
// raised hands (kneeling): low before the chest, palms up
const DUA = [[0.1, -0.43], [0.125, -0.425]];
function stateRoof(t) {
  const a = { who: 'M', look: LK.M, X: DOOR_X, Y: FB + 6, facing: 1, sc: 1, alpha: 1 };
  const carry = [0.22, -0.52];
  if (t < 10.0) {
    // out of the stairwell door with the lamp, along the parapet
    const d = Math.max(0, t - T_UP) * 155;
    a.X = DOOR_X + Math.min(d, STOP); a.Y = K.lerp(FB + 6, GY - 4, io(t, T_UP, T_UP + 1.0));
    a.alpha = io(t, T_UP, T_UP + 0.5);
    const w = K.walkPose(d / MH, { lean: 0.04 }); w.hands = [w.hands[0], carry];
    a.pose = d < STOP ? w : K.standPose({ hands: [REST[0], carry] });
    a.lampHand = true; return a;
  }
  const X0 = DOOR_X + STOP, walkT = (MAN_X - X0) / 165;
  if (t < 10.6 + walkT) {
    // he stoops and sets the lamp down on the roof floor before him (10.0-10.65), then walks on to the mat
    a.X = X0; a.Y = GY - 4;
    const set = pulse(t, 10.0, 10.25, 10.4, 10.65);
    a.pose = K.standPose({ lean: 0.42 * set, hands: [mixP(REST[0], [0.1, -0.36], set), mixP(carry, [0.34, -0.14], set)], headTilt: 0.2 * set });
    a.lampHand = t < 10.32;
    if (t >= 10.6) { const d = (t - 10.6) * 165; a.X += d; a.pose = K.walkPose(d / MH, { lean: 0.04 }); }
    return a;
  }
  // he kneels on the mat and raises his hands
  a.X = MAN_X; a.Y = GY - 4;
  const tk = 10.6 + walkT;
  a.kneel = io(t, tk, tk + 0.4);
  a.standPose = K.standPose({ lean: 0.1, hands: [REST[0], REST[1]], headTilt: 0.12 });
  let hands = DUA, tilt = 0.18, lean = 0.05;
  hands = [mixP([0.11, -0.2], DUA[0], io(t, tk + 0.3, tk + 0.9)), mixP([0.13, -0.19], DUA[1], io(t, tk + 0.3, tk + 0.9))];
  // the right hand on his chest (23.8-26.8)
  const ch = pulse(t, 23.8, 24.5, 26.6, 27.2);
  hands = [hands[0], mixP(hands[1], [0.03, -0.45], ch)];
  // his head bows lower and the hands sink at «وأبوء لك بذنبي» (29.9), rise again at «فاغفر لي» (31.4)
  const bow = pulse(t, 29.9, 30.5, 31.3, 31.9), lift = pulse(t, 31.4, 31.9, 32.6, 33.2);
  hands = [mixP(hands[0], [0.1, -0.36], bow), mixP(hands[1], [0.12, -0.355], bow)];
  hands = [mixP(hands[0], [0.11, -0.47], lift * 0.6), mixP(hands[1], [0.13, -0.465], lift * 0.6)];
  tilt = 0.18 + 0.14 * bow; lean = 0.05 + 0.08 * bow;
  // he lowers his hands to his lap and stays (34.0-34.8)
  const rest = io(t, 34.0, 34.8);
  hands = [mixP(hands[0], [0.12, -0.21], rest), mixP(hands[1], [0.14, -0.2], rest)];
  tilt = K.lerp(tilt, 0.12, rest);
  a.pose = K.kneelPose({ lean, hands, headTilt: tilt + breathe(t) });
  return a;
}
function mat(ctx, cam) {
  const p = (X, Y) => K.proj(cam, X, Y, 1), z = cam.z, [x0, y0] = p(MAT.X0, MAT.Y - 10), [x1, y1] = p(MAT.X1, MAT.Y + 14);
  ctx.fillStyle = '#7a2a24'; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  ctx.fillStyle = '#d8b46a'; ctx.fillRect(x0, y0, x1 - x0, 2.5 * z); ctx.fillRect(x0, y1 - 3 * z, x1 - x0, 2.5 * z);
  ctx.fillStyle = '#a8483a'; for (let k = 0; k < 12; k++) { const cx = x0 + 12 * z + k * ((x1 - x0 - 24 * z) / 11); poly(ctx, [[cx, y0 + 4 * z], [cx + 5 * z, (y0 + y1) / 2], [cx, y1 - 5 * z], [cx - 5 * z, (y0 + y1) / 2]]); ctx.fill(); }
}
function roofSet(ctx, cam, t, o = {}) {
  const P = todAt(t);
  sky(ctx, cam, t, P);
  const a = o.empty ? null : stateRoof(t);
  lit(ctx, P, (c) => {
    townLayer(c, cam, A.town, TF, -40, 0.5);
    ground(c, cam, A.clay);
    sprite(c, cam, A.roof);
    mat(c, cam);
  });
  winLights(ctx, cam, A.win, TF, -40, 0.5, t, P, A.town);
  // the stairwell door glows as he comes up with the lamp
  const dg = pulse(t, 7.2, 7.9, 8.6, 9.4);
  if (dg > 0.01) { const [dx, dy, z] = K.proj(cam, DOOR_X, FB - 100, 1); K.glow(ctx, dx, dy, 140 * z, '#ffb060', 0.5 * dg, 'lighter', 1.4); }
  // the lamp on the parapet (once he has set it there)
  const L = o.empty ? 0 : 1;
  let lampScr = null;
  if (a && !a.lampHand && t > 10.2) { const [lx, ly, z] = K.proj(cam, LAMP_X, LAMP_Y, 1); lampScr = [lx, ly, z]; lamp(ctx, lx, ly, z, t, L); }
  if (a) {
    const light = lightOf(P, { dir: -1, rim: '#ffb868', rimA: 0.55 + 0.25 * P.cn, ambA: P.ambA * 0.85 });
    if (a.kneel != null && a.kneel < 1) {
      const st = { ...a, pose: a.standPose, alpha: 1 - a.kneel };
      drawMan(ctx, cam, st, light, P);
      drawMan(ctx, cam, { ...a, alpha: a.kneel }, light, P);
      a.sx = st.sx; a.sy = st.sy; a.s = st.s;
    } else drawMan(ctx, cam, a, light, P);
    if (a.lampHand && a.sx) { const h = handScr(a, 1); lamp(ctx, h[0] - 4 * cam.z, h[1] + 10 * cam.z, cam.z, t, 1, 0.6); }
  }
  if (lampScr) K.glow(ctx, lampScr[0] + 40 * lampScr[2], lampScr[1] + 10 * lampScr[2], 420 * lampScr[2], '#ffa850', 0.13 * (0.5 + 0.5 * P.cn), 'lighter', 0.35);
  finish(ctx, t, P);
}
const TF = -1500, NEAR_L = -720;

// ------------------------------------------------------------------ the town from above (no figure)
function townWide(ctx, t, v) {
  const cam = cl(v.x, v.z, v.sy), P = todAt(v.tod ?? t);
  sky(ctx, cam, t, P, { starOx: v.starOx, cloudOx: v.cloudOx });
  if (v.birds) birds(ctx, t, v.birds[0], v.birds[1], 7, v.birds[2], -1, '#2a2030', 1.1);
  lit(ctx, P, (c) => {
    townLayer(c, cam, A.town, -1700, -100, 0.42);
    townLayer(c, cam, A.townN, -2500, NEAR_L, 0.9);
  });
  winLights(ctx, cam, A.win, -1700, -100, 0.42, t, P, A.town);
  winLights(ctx, cam, A.winN, -2500, NEAR_L, 0.9, t, P, A.townN);
  finish(ctx, t, P);
}

// ------------------------------------------------------------------ the lane (world X 0 = his door)
function laneSet(ctx, cam, t, a, o = {}) {
  const P = todAt(t);
  sky(ctx, cam, t, P);
  lit(ctx, P, (c) => {
    townLayer(c, cam, A.town, -1400, 120, 0.45);
    ground(c, cam, A.sand);
    sprite(c, cam, A.lane);
  });
  winLights(ctx, cam, A.win, -1400, 120, 0.45, t, P, A.town);
  // his window
  const wl = o.window ?? 0;
  if (wl > 0.01) {
    const [x, y, z] = K.proj(cam, -26, FB + LN.WY, 1), fl = 0.9 + 0.08 * Math.sin(t * 6.3);
    ctx.save(); ctx.globalAlpha = wl * fl; ctx.fillStyle = '#ffc874'; ctx.fillRect(x, y, 52 * z, 66 * z); ctx.restore();
    K.glow(ctx, x + 26 * z, y + 33 * z, 150 * z, '#ffa850', 0.4 * wl * fl);
  }
  // the door opens (a dark gap) while he goes through it
  if (o.doorOpen > 0.01) { const [x, y, z] = K.proj(cam, -60, FB - 228, 1); ctx.fillStyle = K.rgba('#120a06', 0.9 * o.doorOpen); ctx.fillRect(x, y, 120 * z * o.doorOpen, 228 * z); }
  if (a) { drawMan(ctx, cam, a, lightOf(P), P); chestHand(ctx, a, a.chestK); }
  finish(ctx, t, P);
}
// first light: he comes out of his door, stands with a hand on his chest, then walks off to work
function stateMorning(t) {
  const a = { who: 'M', look: LK.M, X: 0, Y: FB + 8, facing: 1, sc: 1, alpha: io(t, 38.8, 39.3) };
  const out = io(t, 38.8, 39.8);
  a.X = K.lerp(0, 70, out); a.Y = K.lerp(FB + 8, GY - 2, out);
  if (t < 39.8) { a.pose = K.walkPose(70 * out / MH, { lean: 0.03 }); return a; }
  const ch = io(t, 39.9, 40.5) * (1 - io(t, 41.9, 42.3));
  a.pose = K.standPose({ hands: [mixP(REST[0], [0.12, -0.5], ch), mixP(REST[1], CHEST, ch)], headTilt: 0.04 + 0.1 * ch + breathe(t) }); a.chestK = ch;
  if (t >= 42.2) { const d = (t - 42.2) * 160; a.X = 70 + d; a.pose = K.walkPose(d / MH, { lean: 0.05 }); }
  return a;
}
// sunset: he walks home and goes in
function stateEvening(t) {
  const a = { who: 'M', look: LK.M, facing: -1, sc: 1, Y: GY - 2 };
  const d = (t - 49.9) * 160;
  a.X = Math.max(70, 300 - d);
  a.pose = a.X > 70 ? K.walkPose(d / MH, { lean: 0.05 }) : K.standPose({ hands: [REST[0], [0.2, -0.55]], headTilt: 0.04 });
  const tIn = 49.9 + 230 / 160;
  if (t > tIn) { const u = io(t, tIn + 0.1, tIn + 0.9); a.X = K.lerp(70, 0, u); a.Y = K.lerp(GY - 2, FB + 8, u); a.alpha = 1 - K.sstep(0.4, 1, u); a.pose = K.walkPose((d + 70 * u) / MH, { lean: 0.04 }); }
  return a;
}

// ------------------------------------------------------------------ the workshop (world X 0 = his seat at the wheel)
const WH = { X: 120, top: 0.28 };
function jarH(t) { return K.clamp((t - 43.4) / 4.2) ; }
function potterSet(ctx, cam, t, o = {}) {
  const P = todAt(t);
  sky(ctx, cam, t, P);
  lit(ctx, P, (c) => {
    townLayer(c, cam, A.town, -1600, 60, 0.45);
    ground(c, cam, A.sand);
    sprite(c, cam, A.shop);
  });
  const z = cam.z;
  // the drying boards in the sun (right): the row of jars grows through the day
  const n = 5 + Math.floor(K.clamp((t - 46) / 4) * 6);
  for (let k = 0; k < 11; k++) {
    const [jx, jy] = K.proj(cam, 420 + k * 62, GY - 30 + (k % 2) * 12, 1);
    if (k === 0) { const [bx, by] = K.proj(cam, 390, GY - 14, 1); ctx.fillStyle = '#8a6a44'; ctx.fillRect(bx, by, 720 * z, 10 * z); }
    if (k >= n) continue;
    const pop = K.clamp((t - 46 - (k - 5) * 0.62) / 0.3);
    const hh = (46 + (k % 3) * 8) * z * (k < 5 ? 1 : pop);
    if (hh < 1) continue;
    ctx.fillStyle = K.shade('#b87a4a', (k % 3) * 0.05 - 0.05); ctx.beginPath(); ctx.ellipse(jx, jy - hh * 0.45, 20 * z, hh * 0.5, 0, 0, K.TAU); ctx.fill();
    ctx.fillRect(jx - 8 * z, jy - hh - 6 * z, 16 * z, 10 * z);
    ctx.fillStyle = K.rgba('#000000', 0.15); ctx.beginPath(); ctx.ellipse(jx + 8 * z, jy - hh * 0.45, 9 * z, hh * 0.45, 0, 0, K.TAU); ctx.fill();
  }
  // the potter at his wheel
  const a = { who: 'M', look: LK.Mw, X: 0, Y: GY - 20, facing: 1, sc: 1 };
  const work = Math.sin(t * 2.1) * 0.012, hgt = jarH(t);
  a.pose = K.sitPose({ seat: 0.12, lean: 0.2, headTilt: 0.26 + 0.02 * Math.sin(t * 0.9), hands: [[0.3, -0.34 - 0.1 * hgt + work], [0.34, -0.36 - 0.1 * hgt - work]] });
  const [wx, wy] = K.proj(cam, WH.X, a.Y, 1), s = MH * z;
  // the wheel: the flywheel below, the shaft, the turning head
  ctx.fillStyle = '#5e4228'; ctx.beginPath(); ctx.ellipse(wx, wy - 0.02 * s, 0.17 * s, 0.035 * s, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#4a3220'; ctx.fillRect(wx - 0.012 * s, wy - WH.top * s, 0.024 * s, WH.top * s);
  drawMan(ctx, cam, a, lightOf(P, { dir: -1 }), P);
  const ty = wy - WH.top * s;
  ctx.fillStyle = '#7a5634'; ctx.beginPath(); ctx.ellipse(wx, ty, 0.11 * s, 0.022 * s, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.rgba('#2a1a10', 0.5); ctx.lineWidth = 2 * z;
  for (let k = 0; k < 4; k++) { const ph = (t * 3.2 + k / 4) % 1, xx = wx + Math.cos(ph * K.TAU) * 0.1 * s; if (Math.sin(ph * K.TAU) > 0) { ctx.beginPath(); ctx.moveTo(xx, ty - 0.008 * s); ctx.lineTo(xx, ty + 0.012 * s); ctx.stroke(); } }
  // the jar rising on the wheel head
  const jh = (0.04 + 0.14 * hgt) * s, jw = (0.05 + 0.02 * hgt) * s;
  ctx.fillStyle = '#a8724a'; ctx.beginPath(); ctx.moveTo(wx - jw * 0.7, ty); ctx.bezierCurveTo(wx - jw * 1.3, ty - jh * 0.5, wx - jw * 0.5, ty - jh * 0.85, wx - jw * 0.45, ty - jh);
  ctx.lineTo(wx + jw * 0.45, ty - jh); ctx.bezierCurveTo(wx + jw * 0.5, ty - jh * 0.85, wx + jw * 1.3, ty - jh * 0.5, wx + jw * 0.7, ty); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#5a3a22', 0.45); ctx.lineWidth = 1.5 * z;
  for (let k = 1; k < 5; k++) { const yy = ty - jh * k / 5, off = ((t * 40 + k * 7) % 10) / 10; ctx.beginPath(); ctx.moveTo(wx - jw * 0.6 + off * 4 * z, yy); ctx.lineTo(wx + jw * 0.6 + off * 4 * z, yy); ctx.stroke(); }
  // the near hand back over the clay (drawn on top)
  const h = handScr(a, 1); ctx.fillStyle = LK.Mw.skin; ctx.beginPath(); ctx.ellipse(h[0], h[1], 0.03 * s, 0.022 * s, 0.4, 0, K.TAU); ctx.fill();
  if (o.passer) {
    const pa = { who: 'Pa', look: LK.Pa, X: 900 - (t - o.passer) * 120, Y: GY + 70, facing: -1, sc: 1.04 };
    pa.pose = K.walkPose((t - o.passer) * 120 / MH, { lean: 0.05 }); drawMan(ctx, cam, pa, lightOf(P), P);
  }
  finish(ctx, t, P);
}

// ------------------------------------------------------------------ his room at dusk: he lights the lamp and kneels, hands raised
// he stands by the stool facing the lamp and lights it (the spark at 52.6), turns, steps to his mat, kneels, raises his hands
function roomMan(t) {
  const a = { who: 'M', look: LK.M, Y: GY, sc: 1, facing: 1, X: -98 };
  if (t < 52.85) {
    const b = pulse(t, 51.95, 52.3, 52.55, 52.8);
    a.facing = -1;
    a.pose = K.standPose({ lean: 0.36 * b, hands: [mixP(REST[0], [0.1, -0.4], b), mixP(REST[1], [0.2, -0.19], b)], headTilt: 0.06 + 0.2 * b + breathe(t) });
    return a;
  }
  // he turns from the lamp, kneels where he stands (left of the window, the lamp behind him) and raises his hands
  a.kneel = io(t, 52.95, 53.35); a.standPose = K.standPose({ lean: 0.1, headTilt: 0.12 });
  const up = io(t, 53.25, 53.85);
  a.pose = K.kneelPose({ lean: 0.06, hands: [mixP([0.12, -0.21], DUA[0], up), mixP([0.14, -0.2], DUA[1], up)], headTilt: 0.16 + breathe(t) });
  return a;
}
const RM = { lamp: -184, spark: 52.45 };
function roomSet(ctx, cam, t) {
  const P = todAt(t), L = io(t, RM.spark - 0.1, RM.spark + 0.4);
  sky(ctx, cam, t, P);
  lit(ctx, P, (c) => { townLayer(c, cam, A.town, -1600, 200, 0.4); ground(c, cam, A.sand); });
  winLights(ctx, cam, A.win, -1600, 200, 0.4, t, P, A.town);
  const R = A.roomA, [ox, oy, z] = K.proj(cam, R.x0, R.y0, 1);
  ctx.drawImage(A.roomD, ox, oy, HW * z, HH * z);
  if (L > 0.003) { ctx.save(); ctx.globalAlpha = L; ctx.drawImage(A.room, ox, oy, HW * z, HH * z); ctx.restore(); }
  // the window: the dusk sky outside
  const [wx, wy, ww, wh] = R.win, w0 = K.proj(cam, R.x0 + wx, R.y0 + wy, 1);
  ctx.save(); ctx.beginPath(); ctx.roundRect(w0[0], w0[1], ww * z, wh * z, (ww * z) / 2); ctx.clip();
  const g = ctx.createLinearGradient(0, w0[1], 0, w0[1] + wh * z); g.addColorStop(0, P.top); g.addColorStop(0.6, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(w0[0], w0[1], ww * z, wh * z);
  ctx.restore();
  const fl = 0.9 + 0.05 * Math.sin(t * 7.3) + 0.03 * Math.sin(t * 13.1 + 1);
  const [sx, sy] = K.proj(cam, RM.lamp, GY, 1);
  K.glow(ctx, sx + 30 * z, sy - 70 * z, 520 * z, '#ffad5a', 0.3 * fl * L);
  // the stool and the lamp
  ctx.fillStyle = K.mix('#2a1a20', '#5c3520', L); ctx.fillRect(sx - 14 * z, sy - 46 * z, 5 * z, 46 * z); ctx.fillRect(sx + 9 * z, sy - 46 * z, 5 * z, 46 * z);
  ctx.fillStyle = K.mix('#3a2428', '#8a5230', L); ctx.fillRect(sx - 18 * z, sy - 52 * z, 36 * z, 7 * z);
  lamp(ctx, sx, sy - 52 * z, z, t, L);
  const sp = K.prog(t, RM.spark - 0.1, RM.spark + 0.5);
  if (sp > 0 && sp < 1) K.glow(ctx, sx + 23 * z, sy - 66 * z, 60 * z, '#fff2c8', 0.9 * Math.sin(Math.PI * sp));
  const a = roomMan(t);
  const light = { dir: -1, rim: K.mix('#8a9ae0', '#ffc46a', L), rimA: 0.5 + 0.3 * L * fl, key: K.mix('#b8c4ff', '#ffdca0', L), keyA: 0.12 + 0.16 * L, amb: K.mix('#141a48', '#a0603a', L), ambA: K.lerp(0.4, 0.12, L), shadow: '#1a1028' };
  if (a.kneel != null && a.kneel < 1) { drawMan(ctx, cam, { ...a, pose: a.standPose, alpha: 1 - a.kneel }, light, null); drawMan(ctx, cam, { ...a, alpha: a.kneel }, light, null); }
  else drawMan(ctx, cam, a, light, null);
  K.glow(ctx, sx + 160 * z, sy - 30 * z, 380 * z, '#ffb867', 0.16 * fl * L, 'lighter', 0.45);
}

// ------------------------------------------------------------------ close-up, side view (no head in the frame): his chest at the left,
// his hands raised low before him, palms up and a little cupped; his clay lamp low on the floor behind; ch (0..1): the near hand
// goes back to rest flat on his chest
function sideHand(ctx, x, y, sc, ang, skin, dark, cup = 1) {
  const col = dark ? K.shade(skin, -0.18) : skin, line = K.shade(skin, -0.45);
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(sc, sc);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  for (let k = 3; k >= 0; k--) {
    const y0 = 0.025 + k * 0.024, L = [0.4, 0.44, 0.42, 0.34][k], tip = [0.44 + L, y0 - 0.1 * cup - 0.02 * k];
    const path = () => { ctx.beginPath(); ctx.moveTo(0.42, y0); ctx.quadraticCurveTo(0.44 + L * 0.62, y0 + 0.02, tip[0], tip[1]); };
    ctx.strokeStyle = line; ctx.lineWidth = 0.078; path(); ctx.stroke();
    ctx.strokeStyle = K.shade(col, 0.05 - k * 0.04); ctx.lineWidth = 0.062; path(); ctx.stroke();
    ctx.fillStyle = K.rgba('#f6dcc8', 0.45); ctx.beginPath(); ctx.ellipse(tip[0] - 0.02, tip[1] + 0.012, 0.022, 0.016, -0.5, 0, K.TAU); ctx.fill();
  }
  ctx.fillStyle = col; ctx.strokeStyle = line; ctx.lineWidth = 0.011;
  ctx.beginPath(); ctx.moveTo(0, -0.075); ctx.quadraticCurveTo(0.22, -0.11, 0.47, -0.05); ctx.lineTo(0.49, 0.11); ctx.quadraticCurveTo(0.22, 0.15, 0, 0.095); ctx.closePath(); ctx.fill(); ctx.stroke();
  // the open palm seen a little from above (a lighter hollow) and its crease
  ctx.fillStyle = K.rgba(K.shade(skin, 0.2), 0.85); ctx.beginPath(); ctx.ellipse(0.28, -0.045, 0.19, 0.036 * cup + 0.006, -0.06, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.rgba(K.shade(skin, -0.4), 0.4); ctx.lineWidth = 0.008; ctx.beginPath(); ctx.moveTo(0.14, -0.04); ctx.quadraticCurveTo(0.28, -0.06, 0.42, -0.04); ctx.stroke();
  // the thumb along the top, pointing forward
  ctx.strokeStyle = line; ctx.lineWidth = 0.088; ctx.beginPath(); ctx.moveTo(0.08, -0.07); ctx.quadraticCurveTo(0.28, -0.17, 0.47, -0.15); ctx.stroke();
  ctx.strokeStyle = K.shade(col, 0.08); ctx.lineWidth = 0.07; ctx.beginPath(); ctx.moveTo(0.08, -0.07); ctx.quadraticCurveTo(0.28, -0.17, 0.47, -0.15); ctx.stroke();
  ctx.restore();
}
function arm(ctx, el, wr, wSleeve, cloak, robe, dark) {
  const dx = wr[0] - el[0], dy = wr[1] - el[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  ctx.fillStyle = dark ? K.shade(cloak, -0.25) : cloak;
  ctx.beginPath(); ctx.moveTo(el[0] + nx * wSleeve * 1.3, el[1] + ny * wSleeve * 1.3); ctx.lineTo(wr[0] + nx * wSleeve, wr[1] + ny * wSleeve); ctx.lineTo(wr[0] - nx * wSleeve, wr[1] - ny * wSleeve); ctx.lineTo(el[0] - nx * wSleeve * 1.3, el[1] - ny * wSleeve * 1.3); ctx.closePath(); ctx.fill();
  if (!dark) { ctx.strokeStyle = K.rgba('#ffd8a0', 0.3); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(el[0] - nx * wSleeve * 1.3, el[1] - ny * wSleeve * 1.3); ctx.lineTo(wr[0] - nx * wSleeve, wr[1] - ny * wSleeve); ctx.stroke(); }
  ctx.save(); ctx.translate(wr[0], wr[1]); ctx.rotate(Math.atan2(dy, dx)); ctx.fillStyle = dark ? K.shade(robe, -0.3) : K.shade(robe, -0.05); ctx.beginPath(); ctx.ellipse(-6, 0, 16, wSleeve * 0.92, 0, 0, K.TAU); ctx.fill(); ctx.restore();
}
function duaClose(ctx, t, o) {
  // the roof and the town behind him, softened
  LOX.setTransform(1, 0, 0, 1, 0, 0); LOX.globalAlpha = 1; LOX.globalCompositeOperation = 'source-over'; LOX.filter = 'none';
  LOX.save(); LOX.scale(0.5, 0.5); roofSet(LOX, cl(420, 1.7, 2250), t, { empty: true }); LOX.restore();
  ctx.save(); ctx.filter = 'blur(14px)'; ctx.drawImage(LO, -40, -40, W + 80, H + 80); ctx.restore();
  const P = todAt(t), skin = LK.M.skin, robe = LK.M.robe, cloak = LK.M.robe2, u = o.u, ch = o.ch ?? 0;
  const br = Math.sin(t * 1.6), zoom = 1 + 0.02 * u;
  ctx.save(); ctx.translate(W * 0.4, H * 0.55); ctx.scale(zoom, zoom); ctx.translate(-W * 0.4, -H * 0.55 + 5 * br);
  // the mat under him, then his body kneeling (he faces right): the brown cloak over his back, the cream robe over the chest
  // and the lap, the knees forward to the right
  ctx.fillStyle = '#6e2622'; ctx.fillRect(-80, 1640, W + 160, 400); ctx.fillStyle = '#d8b46a'; ctx.fillRect(-80, 1640, W + 160, 8);
  ctx.fillStyle = '#9a3a30'; for (let k = 0; k < 9; k++) { const cx = 40 + k * 130; poly(ctx, [[cx, 1670], [cx + 26, 1720], [cx, 1770], [cx - 26, 1720]]); ctx.fill(); }
  const rgL = ctx.createLinearGradient(300, 1200, 300, 1660); rgL.addColorStop(0, robe); rgL.addColorStop(1, K.shade(robe, -0.25));
  ctx.fillStyle = rgL; ctx.beginPath(); ctx.moveTo(200, 1180); ctx.quadraticCurveTo(520, 1260, 820, 1380); ctx.quadraticCurveTo(900, 1440, 870, 1520); ctx.quadraticCurveTo(880, 1600, 860, 1650); ctx.lineTo(120, 1650); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba(K.shade(robe, -0.4), 0.45); ctx.lineWidth = 7; ctx.lineCap = 'round';
  for (const [x0, y0, x1, y1] of [[360, 1300, 760, 1420], [330, 1400, 820, 1560], [480, 1480, 860, 1630]]) { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + 20, x1, y1); ctx.stroke(); }
  ctx.fillStyle = cloak; ctx.beginPath(); ctx.moveTo(-80, -40); ctx.lineTo(270, -40); ctx.quadraticCurveTo(320, 700, 250, 1280); ctx.quadraticCurveTo(200, 1500, 120, 1650); ctx.lineTo(-80, 1650); ctx.closePath(); ctx.fill();
  ctx.fillStyle = robe; ctx.beginPath(); ctx.moveTo(270, -40); ctx.lineTo(330, -40); ctx.quadraticCurveTo(410, 620, 380, 1000); ctx.quadraticCurveTo(360, 1180, 300, 1240); ctx.lineTo(250, 1280); ctx.quadraticCurveTo(320, 700, 270, -40); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#c9a24a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(270, -40); ctx.quadraticCurveTo(320, 700, 250, 1280); ctx.quadraticCurveTo(200, 1500, 120, 1650); ctx.stroke();
  ctx.strokeStyle = K.rgba('#ffd8a0', 0.32); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(330, -40); ctx.quadraticCurveTo(410, 620, 380, 1000); ctx.stroke();
  ctx.strokeStyle = K.rgba('#000000', 0.18); ctx.lineWidth = 8; for (const xx of [60, 160]) { ctx.beginPath(); ctx.moveTo(xx, 200); ctx.quadraticCurveTo(xx + 30, 900, xx - 20, 1600); ctx.stroke(); }
  // the far arm (behind), then the near arm; wrists before him over the lap, hands palms up
  const lift = 8 * Math.sin(t * 1.3);
  const farW = [590, 1010 + lift], farE = [330, 1150];
  const nearW0 = [620, 1075 + lift], nearW1 = [520, 930], nearW = mixP(nearW0, nearW1, io(ch, 0, 1)), nearE = mixP([340, 1220], [420, 1230], io(ch, 0, 1));
  arm(ctx, farE, farW, 58, cloak, robe, true);
  sideHand(ctx, farW[0] + 6, farW[1] - 6, 360, -0.22, skin, true, 1);
  arm(ctx, nearE, nearW, 64, cloak, robe, false);
  const flat = io(ch, 0.3, 1);
  sideHand(ctx, nearW[0] + 4, nearW[1] - 4, 370, K.lerp(-0.16, -2.95, flat), skin, false, 1 - flat);
  ctx.restore();
  // the clay lamp low on the floor behind him (bottom left, out of focus), its warm light
  const lx = 70, ly = 1650, fl = 0.9 + 0.06 * Math.sin(t * 7.3) + 0.04 * Math.sin(t * 13.1 + 1);
  K.glow(ctx, lx + 30, ly - 40, 520, '#ffa850', 0.3 * fl, 'lighter', 0.7);
  ctx.save(); ctx.filter = 'blur(5px)'; lamp(ctx, lx, ly, 2.4, t, 1); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = 0.22 + 0.2 * P.cn; ctx.fillStyle = '#4a4a7a'; ctx.fillRect(0, 0, W, H); ctx.restore();
  K.motes(ctx, t, { n: 12, y0: 300, y1: 1500, col: '#ffe0b0', a: 0.16, r: [1.2, 2.6], rise: 4, seed: 71 });
}

// ------------------------------------------------------------------ the shots
const LABEL_KEYS = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8', 'c9', 'c10', 'c11'];
// cover: on his roof at dusk, kneeling, hands raised low
function S0(ctx, t) { roofSet(ctx, cl(60 + 8 * t, 1.75, 1860), 18.2 + 0.3 * t); }
// the town at sunset, birds going home, windows lighting up (no figure)
function S1(ctx, t) { const u = io(t, 0.6, 5.2); townWide(ctx, t, { x: K.lerp(-200, 40, u), z: K.lerp(0.7, 0.8, u), sy: K.lerp(1480, 1560, u), birds: [1.2, 5.0, 520] }); }
// his roof, empty; the light rises in the stairwell door
function S2(ctx, t) { const u = io(t, 4.2, 8.6); roofSet(ctx, cl(K.lerp(-60, -260, u), K.lerp(0.95, 1.25, u), K.lerp(1700, 1780, u)), t, { empty: t < T_UP }); }
// he comes up with the lamp, sets it down, kneels
function S3(ctx, t) { roofSet(ctx, cl(kf(t, [[8.2, -300], [10.4, -200], [12.2, -40]]), kf(t, [[8.2, 1.3], [12.2, 1.45]]), 1800), t); }
// close: the hands raised, palms up
function S4(ctx, t) { duaClose(ctx, t, { u: t - 11.8 }); }
// side view, head bowed
function S5(ctx, t) { roofSet(ctx, cl(kf(t, [[15.6, 30], [19.4, 60]]), kf(t, [[15.6, 1.75], [19.4, 1.95]]), 1760), t); }
// wide from above: the roof among the roofs, the lit windows, the stars
function S6(ctx, t) { roofSet(ctx, cl(kf(t, [[18.8, 40], [23.8, -40]]), kf(t, [[18.8, 1.05], [23.8, 0.86]]), kf(t, [[18.8, 1720], [23.8, 1640]])), t); }
// close: the right hand to the chest
function S7(ctx, t) { duaClose(ctx, t, { u: t - 23.4, ch: io(t, 23.9, 24.9) }); }
// closer side view: palms open; the head bows lower; the hands rise again
function S8(ctx, t) { roofSet(ctx, cl(kf(t, [[26.6, 70], [33.0, 90]]), kf(t, [[26.6, 2.2], [33.0, 2.45]]), 1820), t); }
// wide: the roof at night; he lowers his hands and stays
function S9(ctx, t) { roofSet(ctx, cl(kf(t, [[32.4, 0], [37.2, -60]]), kf(t, [[32.4, 1.2], [37.2, 1.0]]), 1720), t); }
// the night passes (time-lapse)
function S10(ctx, t) {
  const u = io(t, 36.4, 39.0), lap = K.prog(t, 36.4, 39.0);
  townWide(ctx, t, { x: K.lerp(60, 140, u), z: K.lerp(0.78, 0.74, u), sy: K.lerp(1560, 1520, u), starOx: -t * 1.5 - lap * 900, cloudOx: -lap * 1600 });
}
// first light: out of his door, a hand on his chest, then off to work
function S11(ctx, t) { laneSet(ctx, cl(kf(t, [[38.4, 20], [41.0, 60], [43.4, 160]]), kf(t, [[38.4, 1.45], [43.4, 1.6]]), 1820), t, stateMorning(t), { doorOpen: pulse(t, 38.6, 38.8, 39.5, 39.8) }); }
// the workshop: the jar on the wheel; jars drying in the sun; a passer-by
function S12(ctx, t) { potterSet(ctx, cl(kf(t, [[42.8, 160], [48.8, 120]]), kf(t, [[42.8, 1.35], [48.8, 1.6]]), 1660), t, { passer: 43.6 }); }
// the day passes over the workshop
function S13(ctx, t) { potterSet(ctx, cl(kf(t, [[48.4, 260], [50.4, 300]]), kf(t, [[48.4, 1.0], [50.4, 0.96]]), 1700), t); }
// sunset: he walks home and goes in
function S14a(ctx, t) { laneSet(ctx, cl(kf(t, [[49.8, 260], [52.4, 120]]), kf(t, [[49.8, 1.35], [52.4, 1.45]]), 1810), t, stateEvening(t), { doorOpen: pulse(t, 51.25, 51.45, 52.1, 52.4), window: 0 }); }
// his room: he lights the lamp, kneels, raises his hands
function S14b(ctx, t) { roomSet(ctx, cl(kf(t, [[52.0, -96], [54.8, -66]]), kf(t, [[52.0, 2.2], [54.8, 2.35]]), 1560), t); }
// his house at night, the window lit; the camera rises
function S15(ctx, t) { const u = io(t, 54.2, 59.6); laneSet(ctx, cl(K.lerp(-20, -60, u), K.lerp(1.2, 0.95, u), K.lerp(1700, 1980, u)), t, null, { window: 1 }); }
// the town through the night to the first light
function S16(ctx, t) {
  const u = io(t, 59.0, 79.1);
  townWide(ctx, t, { x: K.lerp(-60, 120, u), z: K.lerp(0.8, 0.72, u), sy: K.lerp(1580, 1520, u) });
}
const SHOTS = [[0, S0, 0], [1.0, S1, 0.8], [4.4, S2, 0.8], [8.2, S3, 0.5], [12.0, S4, 0.6], [15.9, S5, 0.6], [19.2, S6, 0.7], [23.6, S7, 0.6],
  [26.9, S8, 0.6], [32.7, S9, 0.7], [36.8, S10, 0.8], [38.6, S11, 0.8], [43.1, S12, 0.6], [48.6, S13, 0.6], [50.0, S14a, 0.6], [52.2, S14b, 0.5],
  [54.5, S15, 0.8], [59.2, S16, 1.2]];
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

// ------------------------------------------------------------------ time map (pipeline/vo_retime.py)
// The voice-over needs more time on some lines: the shots play slower between those caption starts.
// Pairs [new time, old time]; the shots keep their old times, the captions and sounds (scene json) use the new ones.
const __TW = [[0.000, 0.000], [12.000, 12.000], [16.625, 16.200], [27.525, 27.100], [33.543, 33.000], [79.643, 79.100]];
let __TN = 0;
function __tw(t) {
  for (let i = 1; i < __TW.length; i++) if (t <= __TW[i][0]) {
    const [n0, o0] = __TW[i - 1], [n1, o1] = __TW[i];
    return n1 > n0 ? o0 + (t - n0) * (o1 - o0) / (n1 - n0) : o0;
  }
  return t - (__TW[__TW.length - 1][0] - __TW[__TW.length - 1][1]);
}
function __twDraw(ctx, t, K) { __TN = t; return draw(ctx, __tw(t), K); }

export default {
  style: 'story_day_night', setup, draw: __twDraw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 260, bottom: 820 }, hookBias: 0.1,
  endRegion: { top: 210, bottom: 1440 }, endBias: 0.12,
  scrim: 0.44, vignette: 0.5, grain: 0.045,
};
