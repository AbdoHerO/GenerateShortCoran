// h3135 «الساعي على الأرملة والمسكين، كالمجاهد في سبيل الله، أو القائم الليل الصائم النهار» (Abu Hurayrah; agreed upon):
// STORY EPISODE for a SAYING (everyday situations, no named people, no claimed historical event). Built only from the hadith
// and its HadeethEnc explanation («الذي يقوم بمصالح المرأة التي مات عنها زوجها وليس لها أحد يقوم بشؤونها، والمسكين المحتاج،
// وينفق عليهم محتسبا الأجر عند الله»; «كالقائم في صلاة التهجد … الصائم الذي لا يفطر»): one day of a man in a mud-brick market
// town who does the errands of a widow and helps a poor man - and the two pictures the hadith compares him with.
//   0  cover: at a closed green door the man kneels and sets a basket of bread and dates on the threshold, a water skin on
//      his back (the title over the wall and the sky)
//   1  hook + narrator line: the town at sunrise among its palms (NO figure)
//   2  the market: he pays the grain seller and takes a basket of bread and dates; passers-by; awnings in the wind
//   3  the well: he draws a bucket hand over hand and fills his water skin
//   4  «الساعي على الأرملة» the lane: he carries them to a closed door, kneels, leaves the basket and the skin on the
//      threshold, knocks twice, rises and goes away without waiting (the widow is never shown: the door stays shut)
//   5  close: the basket and the water skin on the threshold before the closed door
//   6  «والمسكين،» a corner of the lane: a poor man sits on a mat; the man kneels facing him, gives him bread and a small purse;
//      the poor man lays a hand on his chest, then eats
//   7  «كالمجاهد في سبيل الله،» a calm road across the plain to the hills at midday (no figure, no weapon, nothing of war)
//   8  «أو القائم الليل» night: a man prays alone in his room by a small lamp (no one in front of him): standing, bowing,
//      prostrating
//   9  «الصائم النهار» sunset on a roof: a man breaks his fast with a date and a cup of water
//  10  dusk: the threshold is empty now, a light in the high window; the first man walks past on his way home
//  11  the town from dusk into the night; the hadith page, the source, the brand.
// Faceless adult men only; no woman (the widow is only a closed door), no children. Nothing for Allah; never the Prophet ﷺ; no
// light pours from the sky, no glow around anyone; the sun is never drawn under his ﷺ words (only the after-glow band).
// No text here: every string comes from render_data.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX, LO, LOX, LB, LBX;
const A = {}, TOPC = [W / 2, 420];

// ------------------------------------------------------------------ the men (distinct, consistent looks)
const LK = {
  Hl: { skin: '#b48660', beard: '#20160f', robe: '#2f4f7f', wrap: '#f4efe4', wrapStyle: 'ghutra', trousers: '#283a54' },                     // the man who strives for them
  Pm: { skin: '#a87a5a', beard: '#9a9186', robe: '#86745a', wrap: '#d8cfba', wrapStyle: 'cap', trousers: '#5a4a38' },                        // the poor man
  Wo: { skin: '#c09070', beard: '#3a2a1e', robe: '#efe9dc', robe2: '#5e6a4a', cloak: true, wrap: '#f8f4ec', wrapStyle: 'turban', trousers: '#8a7a64' },   // the one who prays and fasts
  Se: { skin: '#b07c58', beard: '#2a1d14', robe: '#7a3a30', wrap: '#e8dcc4', wrapStyle: 'cap', trousers: '#4a2a24', apron: '#c8b088', rolled: true },  // the grain seller
  Sa: { skin: '#a87650', beard: '#4a3a2a', robe: '#5a7a4a', wrap: '#ece2cc', wrapStyle: 'turban', trousers: '#3a4a2e' },                     // the date seller
  Sc: { skin: '#bd9070', beard: '#6a5a4a', robe: '#a07a52', wrap: '#f0e8d8', wrapStyle: 'cap', trousers: '#5a4430', apron: '#8a6a4a' },     // the oil seller
  Pa: { skin: '#b98a64', beard: '#2a1d14', robe: '#6a4a6a', wrap: '#ece2cc', wrapStyle: 'ghutra', trousers: '#3a2a3a', bundle: '#a88a5a' },  // a passer-by
};
const HL_SKIN = { ...LK.Hl, bundle: '#7a5434' };   // the water skin on his back

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const REST = [[-0.02, -0.5], [0.02, -0.49]];
const breathe = (t, ph = 0) => 0.006 * Math.sin(t * 1.9 + ph);
const cm = (X, z, hy) => ({ x: X, y: 0, z, hy, cx: W / 2 });
const cl = (X, z, sy, Y = GY) => cm(X, z, sy - Y * z);
function handScr(a, i) { const h = a.pose._hands?.[i] || a.pose.hands[i]; return [a.sx + a.facing * h[0] * a.s, a.sy + h[1] * a.s]; }
function toLocal(a, p) { return [(p[0] - a.sx) / a.s * a.facing, (p[1] - a.sy) / a.s]; }
function poly(x, pts) { x.beginPath(); pts.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); x.closePath(); }

// ------------------------------------------------------------------ the time of day
const P0 = { top: '#3a4a8a', mid: '#a07a9a', low: '#f4a074', hor: '#ffc888', glow: '#ff9a58', glowA: 0, star: 0, tint: '#141a3c', tintA: 0, winA: 0,
  rim: '#ffd8a8', rimA: 0.5, key: '#ffe8cc', keyA: 0.15, amb: '#3a3a60', ambA: 0.08, dir: 1, cw: 0, cn: 0, cloudA: 0.7, grade: '#ffe0c0', gradeA: 0.06, sh: 0.3 };
const T_ = (o) => ({ ...P0, ...o });
const TOD = {
  dawn: T_({ top: '#4a68a6', mid: '#a6a6c8', low: '#f2c6a8', hor: '#ffdcb4', glow: '#ffd0a0', glowA: 0.45, tint: '#6a5a7a', tintA: 0.16, rim: '#ffcfa0', rimA: 0.65, amb: '#6a6a90', ambA: 0.08, cw: 0.8, cloudA: 0.7, dir: -1, grade: '#ffe0d0', gradeA: 0.1, sh: 0.7 }),
  morning: T_({ top: '#3f78c0', mid: '#86b4e0', low: '#d0e4f0', hor: '#eeeedc', glowA: 0, tintA: 0, rim: '#fff2d6', rimA: 0.5, key: '#fff6e6', keyA: 0.2, amb: '#d8e0ff', ambA: 0.04, cloudA: 0.85, dir: -1, gradeA: 0.05, sh: 0.5 }),
  noon: T_({ top: '#2f6cb6', mid: '#6fa6da', low: '#bcdaee', hor: '#e4eef0', glowA: 0, tintA: 0, rim: '#fff6dc', rimA: 0.45, key: '#fff8e8', keyA: 0.2, amb: '#d8e6ff', ambA: 0.05, cloudA: 0.9, dir: -1, gradeA: 0.06, grade: '#fff2dc', sh: 0.35 }),
  sunset: T_({ top: '#34468a', mid: '#9a7aa0', low: '#f0a07a', hor: '#ffc890', glow: '#ff9a58', glowA: 0.55, tint: '#5a3a5a', tintA: 0.16, winA: 0.25, rim: '#ffb070', rimA: 0.75, dir: 1, cw: 1, cloudA: 0.75, grade: '#ffd0b0', gradeA: 0.12, sh: 0.9 }),
  dusk: T_({ top: '#1e285a', mid: '#54487a', low: '#b8767e', hor: '#ec9c74', glow: '#ff8a50', glowA: 0.36, star: 0.25, tint: '#2a2450', tintA: 0.36, winA: 0.7, rim: '#ffb070', rimA: 0.4, amb: '#2a2a58', ambA: 0.18, cw: 0.6, cn: 0.4, cloudA: 0.6, gradeA: 0.08, sh: 0.2 }),
  night: T_({ top: '#070a22', mid: '#10183a', low: '#20264c', hor: '#2e3056', glowA: 0, star: 1, tint: '#0e1232', tintA: 0.6, winA: 1, rimA: 0.25, amb: '#141a40', ambA: 0.36, cn: 1, cloudA: 0.35, gradeA: 0, sh: 0 }),
};
const TODK = [[0, TOD.dawn], [6.2, TOD.dawn], [7.6, TOD.morning], [29.4, TOD.morning], [29.8, TOD.noon], [34.4, TOD.noon], [34.6, TOD.night], [40.0, TOD.night], [40.2, TOD.sunset],
  [44.6, TOD.sunset], [45.4, TOD.dusk], [49.5, TOD.dusk], [54, TOD.night], [80, TOD.night]];
const todAt = (t) => K.palAt(t, TODK);
function lightOf(P, o = {}) {
  return { dir: o.dir ?? P.dir, rim: o.rim ?? P.rim, rimA: o.rimA ?? P.rimA, key: P.key, keyA: P.keyA, amb: P.amb, ambA: o.ambA ?? P.ambA, shadow: '#1a1426', tex: 0.12 };
}

// ------------------------------------------------------------------ painting
function mudTex(x, x0, w, h, col, seed, dens = 260) {
  for (let i = 0; i < (w * h) / dens; i++) {
    const cx = x0 + K.rnd(i, seed) * w, cy = -K.rnd(i, seed + 1) * h;
    K.dab(x, cx, cy, 10 + K.rnd(i, seed + 2) * 40, 3 + K.rnd(i, seed + 3) * 6, Math.PI / 2 + (K.rnd(i, seed + 4) - 0.5) * 0.3, K.shade(col, (K.rnd(i, seed + 5) - 0.5) * 0.16), 0.28, i + seed * 1000, 3);
  }
}
function crenel(x, u0, u1, top, col, sz = 22) { x.fillStyle = col; for (let u = u0; u < u1 - sz * 0.5; u += sz) { x.beginPath(); x.moveTo(u, top); x.lineTo(u + sz / 2, top - sz * 0.75); x.lineTo(u + sz, top); x.closePath(); x.fill(); } }
function vents(x, u0, u1, y, col, sz = 14) { x.fillStyle = col; for (let v = u0 + 16; v < u1 - 24; v += sz * 2.1) { x.beginPath(); x.moveTo(v, y + sz * 0.9); x.lineTo(v + sz / 2, y); x.lineTo(v + sz, y + sz * 0.9); x.closePath(); x.fill(); } }
const MUD = '#c9a274';
function mudHouse(x, u, base, bw, bh, col, k, win, sc = 1) {
  x.fillStyle = col; x.fillRect(u, base - bh, bw, bh);
  mudTex(x, u, bw, bh, col, 700 + k, 300 / sc);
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
const TOWN = { w: 3600, h: 900, MIN: 1500 };
function paintTown(seed, sc, withMosque, win) {
  const w = TOWN.w, h = TOWN.h, [c, x] = K.mk(w, h);
  x.setTransform(1, 0, 0, 1, 0, h);
  x.fillStyle = '#b09a80'; x.beginPath(); x.moveTo(0, 0); for (let u = 0; u <= w; u += 24) x.lineTo(u, -430 * sc - 110 * K.fbm1(u / 520, seed, 3)); x.lineTo(w, 0); x.closePath(); x.fill();
  for (let i = 0; i < (sc > 1 ? 6 : 20); i++) palmSil(x, K.rnd(i, seed + 1) * w, -150 * sc, (240 + K.rnd(i, seed + 2) * 150) * sc, (K.rnd(i, seed + 3) - 0.5) * 0.25, '#56704a', i + seed, sc * 1.2);
  for (const row of [0, 1]) {
    let u = -40 - K.rnd(row, seed + 4) * 100;
    for (let i = 0; u < w; i++) {
      const k = seed * 13 + row * 400 + i, bw = (140 + K.rnd(k, 41) * 190) * sc, bh = (row ? 160 : 260) * sc + K.rnd(k, 42) * 180 * sc, base = row ? 0 : -50 * sc;
      if (withMosque && row === 0 && Math.abs(u + bw / 2 - TOWN.MIN) < 260 * sc) { u += bw; continue; }
      const col = K.mix(K.shade(MUD, (K.rnd(k, 43) - 0.5) * 0.14), '#d8c0a0', row ? 0 : 0.28);
      mudHouse(x, u, base, bw, bh, col, k, win, sc);
      if (row === 1 && K.rnd(k, 44) < (sc > 1 ? 0.14 : 0.3)) palmSil(x, u + bw + 10 * sc, 0, (280 + K.rnd(k, 45) * 120) * sc, (K.rnd(k, 46) - 0.5) * 0.3, '#4a6440', k, sc * 1.25);
      u += bw - 4 * sc;
    }
  }
  if (withMosque) {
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
  const base = K.paintSky({ w: 2160, h: 900, seed: 93, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.25, y1: 0.8, cover: 0.32, col: '#ffffff', lit: '#ffffff', litBottom: 0.7, sx: 700, sy: 60, flat: false } });
  const tintC = (col) => { const [c, x] = K.mk(base.width, base.height); x.drawImage(base, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, c.width, c.height); return c; };
  return { day: tintC('#f4f2f0'), warm: tintC('#f6a88a'), night: tintC('#2a2e5a') };
}
function paintClay(col, seed = 301) {
  const [c, x] = K.mk(2400, 1500);
  const g = x.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, K.shade(col, 0.04)); g.addColorStop(1, K.shade(col, -0.18));
  x.fillStyle = g; x.fillRect(0, 0, 2400, 1500);
  for (let i = 0; i < 900; i++) { const cx = K.rnd(i, seed) * 2400, cy = Math.pow(K.rnd(i, seed + 1), 0.9) * 1500, L = (20 + K.rnd(i, seed + 2) * 60) * (0.6 + cy / 900); for (const ox of [-2400, 0, 2400]) K.dab(x, cx + ox, cy, L, 3 + cy / 300, 0, K.shade(col, (K.rnd(i, seed + 3) - 0.5) * 0.18), 0.25, i + 3000, 3); }
  for (let i = 0; i < 200; i++) { const cx = K.rnd(i, seed + 4) * 2400, cy = 10 + Math.pow(K.rnd(i, seed + 5), 0.8) * 1480, r = (1.2 + K.rnd(i, seed + 6) * 2.2) * (0.6 + cy / 900); x.fillStyle = K.rgba('#4a3420', 0.2); x.beginPath(); x.ellipse(cx, cy, r * 1.3, r * 0.6, 0, 0, K.TAU); x.fill(); }
  const sh = x.createLinearGradient(0, 0, 0, 50); sh.addColorStop(0, K.rgba('#2a1608', 0.32)); sh.addColorStop(1, K.rgba('#2a1608', 0));
  x.fillStyle = sh; x.fillRect(0, 0, 2400, 50);
  return c;
}
// the market street: two-storey mud shops; three shop fronts open behind their stalls (world X -760, 90, 900)
const MK = { x0: -1500, w: 3000, h: 800, ST: [-760, 90, 900] };
function paintMarket() {
  const { w, h } = MK, pad = 10, [c, x] = K.mk((w + 2 * pad) * PS, (h + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, h * PS);
  const X = (wx) => wx - MK.x0;
  palmSil(x, X(-300), -600, 360, 0.1, '#56704a', 4); palmSil(x, X(540), -660, 330, -0.12, '#5a7448', 5); palmSil(x, X(1320), -560, 300, 0.08, '#56704a', 6);
  const segs = [[0, 560, 560], [560, 700, 640], [1260, 620, 540], [1880, 1120, 600]];
  for (const [s0, sw, sh] of segs) {
    const col = K.shade(MUD, (K.rnd(s0, 361) - 0.5) * 0.1);
    x.fillStyle = col; x.fillRect(s0, -sh, sw, sh + 6); mudTex(x, s0, sw, sh, col, 562 + s0);
    x.fillStyle = K.shade(col, 0.06); x.fillRect(s0 - 3, -sh - 5, sw + 6, 7); crenel(x, s0, s0 + sw, -sh - 5, K.shade(col, 0.03), 26);
    x.fillStyle = K.rgba('#000000', 0.1); x.fillRect(s0 + sw - 10, -sh, 10, sh);
    vents(x, s0, s0 + sw, -sh + 18, K.shade(col, -0.45));
    for (let u = s0 + 90; u < s0 + sw - 80; u += 210) { x.fillStyle = '#3a2618'; x.fillRect(u, -sh + 110, 40, 56); x.fillStyle = '#6a4a2c'; x.fillRect(u - 6, -sh + 104, 52, 6); x.fillRect(u - 6, -sh + 166, 52, 6); }
  }
  // the shop fronts: dark openings with shelves of goods
  MK.ST.forEach((sx, k) => {
    const ox = X(sx);
    const g = x.createLinearGradient(0, -310, 0, 0); g.addColorStop(0, '#2a1a10'); g.addColorStop(1, '#4e3620');
    x.fillStyle = g; x.fillRect(ox - 180, -310, 360, 310);
    for (let r = 0; r < 2; r++) { const sy = -120 - r * 90; x.fillStyle = '#6a4a2c'; x.fillRect(ox - 160, sy, 320, 7);
      for (let j = 0; j < 6; j++) { const jx = ox - 130 + j * 52; x.fillStyle = K.shade(['#a8683e', '#c8b088', '#8a5a3a'][(j + r + k) % 3], -0.15); if ((j + k) % 2) { x.beginPath(); x.ellipse(jx, sy - 22, 17, 22, 0, 0, K.TAU); x.fill(); } else { x.beginPath(); x.roundRect(jx - 18, sy - 40, 36, 40, 8); x.fill(); } } }
    x.fillStyle = '#5a3a22'; x.fillRect(ox - 196, -326, 392, 16);
  });
  // doors between the shops
  for (const dx of [X(-330), X(500), X(1340)]) { x.fillStyle = K.shade(MUD, -0.1); x.fillRect(dx - 70, -220, 140, 220); x.fillStyle = '#5a3a2a'; x.fillRect(dx - 56, -204, 112, 204); x.fillStyle = '#6a4a2c'; x.fillRect(dx - 80, -230, 160, 12); }
  x.fillStyle = K.shade(MUD, -0.15); x.fillRect(0, -18, w, 18);
  return { c, X0: MK.x0 - pad, Y0: FB - h, w: w + 2 * pad, h: h + 6 };
}
// the lane: mud walls; the widow's green door (world X 0) with a threshold stone and a small shuttered window high above;
// the poor man's corner (world X ~1150); a well square on the left (world X -900)
const LN = { x0: -1500, w: 3000, h: 700, WY: -430 };
function paintLane() {
  const { w, h } = LN, pad = 10, [c, x] = K.mk((w + 2 * pad) * PS, (h + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, h * PS);
  const X = (wx) => wx - LN.x0;
  palmSil(x, X(560), -320, 420, 0.16, '#4e6a42', 3); palmSil(x, X(-1150), -300, 380, -0.12, '#4a6440', 5); palmSil(x, X(-620), -260, 340, 0.1, '#506c44', 8); palmSil(x, X(1320), -340, 360, -0.08, '#506c44', 6);
  const segs = [[X(-1500), 820, 300], [X(-680), 560, 420], [X(-120), 600, 560], [X(480), 520, 360], [X(1000), 500, 430]];
  for (const [s0, sw, sh] of segs) {
    const col = K.shade(MUD, (K.rnd(s0, 361) - 0.5) * 0.1);
    x.fillStyle = col; x.fillRect(s0, -sh, sw, sh + 6); mudTex(x, s0, sw, sh, col, 362 + s0);
    x.fillStyle = K.shade(col, 0.06); x.fillRect(s0 - 3, -sh - 5, sw + 6, 7); crenel(x, s0, s0 + sw, -sh - 5, K.shade(col, 0.03), 26);
    x.fillStyle = K.rgba('#000000', 0.1); x.fillRect(s0 + sw - 10, -sh, 10, sh);
    vents(x, s0, s0 + sw, -sh + 18, K.shade(col, -0.45));
  }
  // the widow's door: a green door, an iron ring, a lintel, a wide threshold stone
  const dx = X(0);
  x.fillStyle = K.shade(MUD, -0.1); x.fillRect(dx - 84, -250, 168, 250);
  x.fillStyle = '#3e6a52'; x.fillRect(dx - 66, -228, 132, 228);
  x.strokeStyle = K.rgba('#000000', 0.3); x.lineWidth = 3; x.beginPath(); x.moveTo(dx, -228); x.lineTo(dx, 0); x.stroke();
  for (const yy of [-170, -80]) { x.beginPath(); x.moveTo(dx - 66, yy); x.lineTo(dx + 66, yy); x.stroke(); }
  x.strokeStyle = '#2a2a2a'; x.lineWidth = 4; x.beginPath(); x.arc(dx + 26, -118, 10, 0, K.TAU); x.stroke();
  x.fillStyle = '#6a4a2c'; x.fillRect(dx - 96, -262, 192, 14);
  // the small window high above, its shutters closed
  x.fillStyle = '#6a4a2c'; x.fillRect(dx - 40, LN.WY - 8, 80, 8); x.fillRect(dx - 40, LN.WY + 70, 80, 6);
  x.fillStyle = '#3e6a52'; x.fillRect(dx - 32, LN.WY, 30, 70); x.fillRect(dx + 2, LN.WY, 30, 70);
  x.strokeStyle = K.rgba('#000000', 0.25); x.lineWidth = 2; for (let k = 0; k < 6; k++) { x.beginPath(); x.moveTo(dx - 30, LN.WY + 8 + k * 11); x.lineTo(dx + 30, LN.WY + 8 + k * 11); x.stroke(); }
  // other doors
  for (const [nx, col] of [[X(-420), '#6a3a2a'], [X(720), '#5a4a2a']]) { x.fillStyle = K.shade(MUD, -0.1); x.fillRect(nx - 70, -210, 140, 210); x.fillStyle = col; x.fillRect(nx - 56, -192, 112, 192); x.fillStyle = '#6a4a2c'; x.fillRect(nx - 80, -220, 160, 12); }
  // the poor man's corner: a low mud bench along the wall, a shade cloth on two poles
  const px = X(1150);
  x.fillStyle = K.shade(MUD, -0.06); x.fillRect(px - 190, -58, 380, 58); x.fillStyle = K.shade(MUD, 0.08); x.fillRect(px - 196, -64, 392, 8);
  x.fillStyle = K.shade(MUD, -0.15); x.fillRect(0, -18, w, 18);
  return { c, X0: LN.x0 - pad, Y0: FB - h, w: w + 2 * pad, h: h + 6 };
}
// a room by night (plastered wall, a small arched window cut out, a shelf, a rolled mat); world X 0 = the middle
const RM = { x0: -1000, w: 2000, h: 800, wh: 720, WIN: 420, WW: 90, WH: 130, WY: -500 };
function paintRoom() {
  const { w, h, wh } = RM, pad = 10, [c, x] = K.mk((w + 2 * pad) * PS, (h + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, h * PS);
  const X = (wx) => wx - RM.x0, col = '#cdbb9a';
  const g = x.createLinearGradient(0, -wh, 0, 0); g.addColorStop(0, K.shade(col, -0.14)); g.addColorStop(1, K.shade(col, 0.04));
  x.fillStyle = g; x.fillRect(0, -wh, w, wh + 6); mudTex(x, 0, w, wh, col, 611, 200);
  x.fillStyle = K.shade(col, -0.2); x.fillRect(0, -110, w, 110); x.fillStyle = '#3e6a6a'; x.fillRect(0, -116, w, 6);
  x.fillStyle = '#3e2a1c'; x.fillRect(0, -h, w, h - wh + 10);
  for (let u = 60; u < w; u += 150) { x.fillStyle = '#5e4028'; x.beginPath(); x.ellipse(u, -wh + 4, 26, 18, 0, 0, K.TAU); x.fill(); }
  const wx = X(RM.WIN);
  x.fillStyle = '#5a3a22'; x.beginPath(); x.roundRect(wx - RM.WW / 2 - 12, RM.WY - 12, RM.WW + 24, RM.WH + 24, [RM.WW / 2 + 12, RM.WW / 2 + 12, 4, 4]); x.fill();
  // a shelf with jars, a hanging bag, a rolled sleeping mat by the wall
  x.fillStyle = '#6a4a2c'; x.fillRect(X(-620), -470, 220, 8);
  for (let k = 0; k < 3; k++) { const jx = X(-590) + k * 64; x.fillStyle = K.shade('#a8683e', k * 0.06 - 0.08); x.beginPath(); x.ellipse(jx, -490, 18, 22, 0, 0, K.TAU); x.fill(); x.fillRect(jx - 7, -520, 14, 10); }
  x.fillStyle = '#7a5a3a'; x.beginPath(); x.ellipse(X(-820), -330, 30, 42, 0, 0, K.TAU); x.fill();
  x.fillStyle = '#9a8a5a'; x.beginPath(); x.roundRect(X(640), -96, 220, 96, 46); x.fill(); x.strokeStyle = '#6a5a3a'; x.lineWidth = 3; for (let u = 20; u < 220; u += 24) { x.beginPath(); x.moveTo(X(640) + u, -94); x.lineTo(X(640) + u, -2); x.stroke(); }
  x.globalCompositeOperation = 'destination-out'; x.fillStyle = '#000';
  x.beginPath(); x.roundRect(wx - RM.WW / 2, RM.WY, RM.WW, RM.WH, [RM.WW / 2, RM.WW / 2, 0, 0]); x.fill();
  x.globalCompositeOperation = 'source-over';
  x.strokeStyle = '#5a3a22'; x.lineWidth = 5; x.beginPath(); x.moveTo(wx, RM.WY + 10); x.lineTo(wx, RM.WY + RM.WH); x.stroke(); x.beginPath(); x.moveTo(wx - RM.WW / 2, RM.WY + RM.WH * 0.55); x.lineTo(wx + RM.WW / 2, RM.WY + RM.WH * 0.55); x.stroke();
  return { c, X0: RM.x0 - pad, Y0: FB - h, w: w + 2 * pad, h: h + 6 };
}
// the roof terrace: a parapet with crenels; world X 0 = the mat
const RF = { x0: -1100, w: 2200, h: 200, ph: 120 };
function paintRoof() {
  const { w, h, ph } = RF, pad = 10, [c, x] = K.mk((w + 2 * pad) * PS, (h + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, h * PS);
  const col = '#c49a6c';
  x.fillStyle = col; x.fillRect(0, -ph, w, ph + 6); mudTex(x, 0, w, ph, col, 812);
  x.fillStyle = K.shade(col, 0.07); x.fillRect(-2, -ph - 6, w + 4, 8); crenel(x, 0, w, -ph - 6, K.shade(col, 0.04), 26);
  vents(x, 0, w, -ph + 22, K.shade(col, -0.45), 14);
  x.fillStyle = K.shade(col, -0.15); x.fillRect(0, -16, w, 16);
  return { c, X0: RF.x0 - pad, Y0: FB - h, w: w + 2 * pad, h: h + 6 };
}
function paintGrove(seed) {
  const w = 3600, h = 600, [c, x] = K.mk(w, h);
  x.setTransform(1, 0, 0, 1, 0, h);
  for (let i = 0; i < 26; i++) { const bx = (i + 0.2 + K.rnd(i, seed) * 0.6) * w / 26, hh = 150 + K.rnd(i, seed + 1) * 110; palmSil(x, bx, -10 - K.rnd(i, seed + 2) * 40, hh, (K.rnd(i, seed + 3) - 0.5) * 0.3, K.shade('#4a6440', (K.rnd(i, seed + 4) - 0.5) * 0.2), i + seed, 1.4); }
  x.fillStyle = '#6a7448'; x.beginPath(); x.moveTo(0, 0); for (let u = 0; u <= w; u += 30) x.lineTo(u, -40 - 22 * K.fbm1(u / 300, seed + 7, 3)); x.lineTo(w, 0); x.closePath(); x.fill();
  return c;
}
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H); [LO, LOX] = K.mk(W / 2, H / 2); [LB, LBX] = K.mk(W, H);
  A.clouds = paintClouds();
  A.win = []; A.winN = [];
  A.town = paintTown(41, 1, true, A.win);
  A.townN = paintTown(53, 1.5, false, A.winN);
  A.grove = paintGrove(61);
  A.sand = paintClay('#cdb08a');
  A.floor = paintClay('#8a7056', 361);
  A.roofF = paintClay('#b89470', 371);
  A.market = paintMarket();
  A.lane = paintLane();
  A.room = paintRoom();
  A.roof = paintRoof();
}

// ------------------------------------------------------------------ sky, town, lights
function sky(ctx, cam, t, P, o = {}) {
  const hz = cam.hy - 30 * cam.z, g = ctx.createLinearGradient(0, hz - 1800, 0, hz);
  g.addColorStop(0, P.top); g.addColorStop(0.45, P.mid); g.addColorStop(0.82, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  K.haze(ctx, hz - 40, 300, P.glow, P.glowA * 0.6);
  K.stars(ctx, t, { n: 230, y0: 0, y1: Math.max(200, hz - 120), a: P.star, seed: 17, ox: -t * 1.5 });
  const drift = -(t * 7 + cam.x * 0.03) + (o.cloudOx || 0);
  for (const [c, a] of [[A.clouds.day, (1 - P.cw) * (1 - P.cn)], [A.clouds.warm, P.cw * (1 - P.cn)], [A.clouds.night, P.cn]]) {
    if (a * P.cloudA < 0.01) continue;
    const cw = c.width;
    ctx.save(); ctx.globalAlpha = a * P.cloudA; for (let x = ((drift % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(c, x, hz - 1500, cw, c.height); ctx.restore();
  }
}
function lit(ctx, P, fn, extra = 0) {
  LBX.setTransform(1, 0, 0, 1, 0, 0); LBX.globalAlpha = 1; LBX.globalCompositeOperation = 'source-over'; LBX.filter = 'none'; LBX.clearRect(0, 0, W, H);
  fn(LBX);
  const a = Math.min(0.85, P.tintA + extra);
  if (a > 0.005) { LBX.globalCompositeOperation = 'source-atop'; LBX.globalAlpha = a; LBX.fillStyle = P.tint; LBX.fillRect(0, 0, W, H); LBX.globalCompositeOperation = 'source-over'; LBX.globalAlpha = 1; }
  ctx.drawImage(LB, 0, 0);
}
function winLit(k, t) { const on = 45.4 + K.rnd(k, 51) * 7; return K.rnd(k, 53) < 0.66 ? K.sstep(on, on + 0.4, t) : 0; }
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
// a man who kneels or rises: the two poses cross-fade (k = 0 standing .. 1 kneeling)
function drawKneeler(ctx, cam, a, L, P) {
  if (a.kneel != null && a.kneel > 0 && a.kneel < 1) {
    drawMan(ctx, cam, { ...a, pose: a.standPose, alpha: (a.alpha ?? 1) * (1 - a.kneel) }, L, P);
    const b = drawMan(ctx, cam, { ...a, alpha: (a.alpha ?? 1) * a.kneel }, L, null);
    a.sx = b.sx; a.sy = b.sy; a.s = b.s; a.pose = a.kneel > 0.5 ? a.pose : a.standPose;
    return a;
  }
  if (a.kneel === 0) a.pose = a.standPose;
  return drawMan(ctx, cam, a, L, a.pose.mode === 'stand' ? P : null);
}
function place(cam, a) { const [x, y, z] = K.proj(cam, a.X, a.Y, 1); a.sx = x; a.sy = y; a.s = MH * z * (a.sc || 1); return a; }
function layer(list) { list.sort((p, q) => p.Y - q.Y); for (const it of list) it.f(); }
function finish(ctx, t, P) {
  if (P.gradeA > 0.005) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.gradeA; ctx.fillStyle = P.grade; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  K.motes(ctx, t, { n: 14, y0: 500, y1: 1750, col: '#fff0d8', a: 0.14 * (1 - P.cn * 0.6), r: [1.2, 2.6], rise: 5, seed: 81 });
}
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
// ------------------------------------------------------------------ objects (screen space)
function cup(ctx, x, y, r, fill = 0) {
  const c = '#9a5a34';
  ctx.fillStyle = K.shade(c, -0.15); ctx.beginPath(); ctx.ellipse(x, y + r * 0.84, r * 0.4, r * 0.1, 0, 0, K.TAU); ctx.fill();
  const g = ctx.createLinearGradient(x - r, 0, x + r, 0); g.addColorStop(0, K.shade(c, 0.15)); g.addColorStop(1, K.shade(c, -0.25));
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - r, y); ctx.bezierCurveTo(x - r, y + r * 0.7, x - r * 0.45, y + r * 0.86, x, y + r * 0.86); ctx.bezierCurveTo(x + r * 0.45, y + r * 0.86, x + r, y + r * 0.7, x + r, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#4a2a18'; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.26, 0, 0, K.TAU); ctx.fill();
  if (fill > 0.02) { ctx.fillStyle = '#7aa6ba'; ctx.beginPath(); ctx.ellipse(x, y + r * 0.3 * (1 - fill), r * (0.6 + 0.36 * fill), r * 0.2 * (0.6 + 0.4 * fill), 0, 0, K.TAU); ctx.fill(); }
  ctx.strokeStyle = K.shade(c, 0.2); ctx.lineWidth = Math.max(1, r * 0.07); ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.26, 0, 0, K.TAU); ctx.stroke();
}
function bread(ctx, x, y, r, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = '#c88a48'; ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.42, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#e4b070'; ctx.beginPath(); ctx.ellipse(-r * 0.08, -r * 0.08, r * 0.82, r * 0.3, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.rgba('#8a5220', 0.55); for (let k = 0; k < 7; k++) { ctx.beginPath(); ctx.ellipse((K.rnd(k, 91) - 0.5) * r * 1.2, (K.rnd(k, 92) - 0.5) * r * 0.4, r * 0.08, r * 0.04, 0, 0, K.TAU); ctx.fill(); }
  ctx.restore();
}
function dates(ctx, x, y, r, n = 7) {
  ctx.fillStyle = '#d8c8a8'; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.3, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#a89878'; ctx.beginPath(); ctx.ellipse(x, y + r * 0.06, r * 0.75, r * 0.2, 0, 0, K.TAU); ctx.fill();
  for (let k = 0; k < n; k++) { const dx = (K.rnd(k, 93) - 0.5) * r * 1.1, dy = (K.rnd(k, 94) - 0.6) * r * 0.32; ctx.fillStyle = K.shade('#6a2e14', (K.rnd(k, 95) - 0.5) * 0.3); ctx.beginPath(); ctx.ellipse(x + dx, y + dy, r * 0.17, r * 0.1, K.rnd(k, 96) * 3, 0, K.TAU); ctx.fill(); ctx.fillStyle = K.rgba('#ffffff', 0.25); ctx.beginPath(); ctx.ellipse(x + dx - r * 0.04, y + dy - r * 0.03, r * 0.06, r * 0.025, 0, 0, K.TAU); ctx.fill(); }
}
// a wicker basket with bread and dates under a cloth corner; (x, y) = the top of its handle, s = its height in px
function basket(ctx, x, y, s, wind = 0) {
  const top = y + s * 0.42, bot = y + s, w0 = s * 0.62, w1 = s * 0.46;
  ctx.strokeStyle = '#8a6434'; ctx.lineWidth = s * 0.05; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - w0 * 0.8, top); ctx.quadraticCurveTo(x, y - s * 0.12, x + w0 * 0.8, top); ctx.stroke();
  bread(ctx, x - s * 0.18, top - s * 0.06, s * 0.26, -0.2); bread(ctx, x + s * 0.12, top - s * 0.09, s * 0.24, 0.25);
  for (let k = 0; k < 6; k++) { ctx.fillStyle = K.shade('#6a2e14', (k % 3) * 0.06); ctx.beginPath(); ctx.ellipse(x + s * (0.3 + (k % 3) * 0.08), top - s * (0.02 + Math.floor(k / 3) * 0.05), s * 0.05, s * 0.032, 0.4, 0, K.TAU); ctx.fill(); }
  ctx.fillStyle = '#e8dcc0'; ctx.beginPath(); ctx.moveTo(x - w0 * 0.9, top - s * 0.02); ctx.quadraticCurveTo(x - w0 * 0.6 + wind * s * 0.04, top - s * 0.14, x - w0 * 0.2, top - s * 0.04); ctx.lineTo(x - w0 * 0.4, top + s * 0.1); ctx.closePath(); ctx.fill();
  const g = ctx.createLinearGradient(x - w0, 0, x + w0, 0); g.addColorStop(0, '#c89a5a'); g.addColorStop(1, '#8a6434');
  ctx.fillStyle = g; poly(ctx, [[x - w0, top], [x + w0, top], [x + w1, bot], [x - w1, bot]]); ctx.fill();
  ctx.strokeStyle = K.rgba('#5a3a1a', 0.45); ctx.lineWidth = Math.max(1, s * 0.015);
  for (let k = 1; k < 5; k++) { const yy = K.lerp(top, bot, k / 5), ww = K.lerp(w0, w1, k / 5); ctx.beginPath(); ctx.moveTo(x - ww, yy); ctx.lineTo(x + ww, yy); ctx.stroke(); }
  for (let k = -4; k <= 4; k++) { ctx.beginPath(); ctx.moveTo(x + k * w0 / 4.5, top); ctx.lineTo(x + k * w1 / 4.5, bot); ctx.stroke(); }
  ctx.fillStyle = '#b08448'; ctx.fillRect(x - w0 - s * 0.02, top - s * 0.03, 2 * w0 + s * 0.04, s * 0.06);
}
// the leather water skin, full; (x, y) its bottom centre, s its length
function waterSkin(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  const g = ctx.createLinearGradient(-s * 0.4, 0, s * 0.4, 0); g.addColorStop(0, '#9a6a44'); g.addColorStop(1, '#5e3e24');
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, -s * 0.22, s * 0.42, s * 0.22, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#6e4a2c'; ctx.beginPath(); ctx.moveTo(s * 0.32, -s * 0.34); ctx.quadraticCurveTo(s * 0.5, -s * 0.5, s * 0.46, -s * 0.6); ctx.lineTo(s * 0.38, -s * 0.58); ctx.quadraticCurveTo(s * 0.38, -s * 0.46, s * 0.24, -s * 0.38); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#3a2414'; ctx.lineWidth = s * 0.03; ctx.beginPath(); ctx.moveTo(s * 0.36, -s * 0.54); ctx.lineTo(s * 0.48, -s * 0.52); ctx.stroke();
  ctx.strokeStyle = K.rgba('#f0d0a0', 0.3); ctx.lineWidth = s * 0.02; ctx.beginPath(); ctx.ellipse(-s * 0.05, -s * 0.3, s * 0.28, s * 0.08, 0, Math.PI * 1.1, Math.PI * 1.8); ctx.stroke();
  ctx.restore();
}
function purse(ctx, x, y, s) {
  ctx.fillStyle = '#7a4a2a'; ctx.beginPath(); ctx.ellipse(x, y, s * 0.5, s * 0.42, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#5a3418'; ctx.beginPath(); ctx.moveTo(x - s * 0.22, y - s * 0.36); ctx.lineTo(x + s * 0.22, y - s * 0.36); ctx.lineTo(x + s * 0.12, y - s * 0.6); ctx.lineTo(x - s * 0.12, y - s * 0.6); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#d8b46a'; ctx.lineWidth = Math.max(1, s * 0.08); ctx.beginPath(); ctx.moveTo(x - s * 0.24, y - s * 0.38); ctx.lineTo(x + s * 0.24, y - s * 0.38); ctx.stroke();
}
function coinGlint(ctx, x, y, s, a) { if (a <= 0.02) return; ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#e8c870'; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.ellipse(x + (k - 1) * s * 0.6, y - k * s * 0.15, s * 0.42, s * 0.18, 0, 0, K.TAU); ctx.fill(); } ctx.restore(); }

// ------------------------------------------------------------------ the town from afar (no figure)
function townWide(ctx, t, v) {
  const cam = cl(v.x, v.z, v.sy), P = todAt(v.tod ?? t);
  sky(ctx, cam, t, P);
  if (v.moon) K.moon(ctx, v.moon[0], v.moon[1], 30, K.sstep(51, 54, t), { phase: 0.3, side: -1 });
  if (v.birds) birds(ctx, t, v.birds[0], v.birds[1], 7, v.birds[2], 1, '#2a2030', 1.1);
  lit(ctx, P, (c) => {
    townLayer(c, cam, A.town, -1800, -100, 0.42);
    K.drawLayer(c, cam, { variants: [A.grove], p: 0.66, x0: -2400, y0: FB + 120 - A.grove.height }, 0);
    townLayer(c, cam, A.townN, -2300, -700, 0.9);
  });
  winLights(ctx, cam, A.win, -1800, -100, 0.42, t, P, A.town);
  winLights(ctx, cam, A.winN, -2300, -700, 0.9, t, P, A.townN);
  finish(ctx, t, P);
}

// ------------------------------------------------------------------ the market (world X 90 = the grain seller's stall)
function stall(ctx, cam, t, X, kind) {
  const p = (x, y, hh = 0) => { const [sx, sy, z] = K.proj(cam, x, y, 1); return [sx, sy - hh * z]; }, z = cam.z;
  // the counter
  const c0 = p(X - 165, FB + 58, 110), c1 = p(X + 165, FB + 58, 110), c2 = p(X + 165, FB + 58), c3 = p(X - 165, FB + 58), b0 = p(X - 160, FB + 26, 110), b1 = p(X + 160, FB + 26, 110);
  ctx.save(); ctx.globalAlpha = 0.3; ctx.drawImage(K.glowSprite('#000000'), c3[0] - 20 * z, c3[1] - 10 * z, c2[0] - c3[0] + 40 * z, 22 * z); ctx.restore();
  ctx.fillStyle = '#a07a4c'; poly(ctx, [b0, b1, c1, c0]); ctx.fill();
  const g = ctx.createLinearGradient(0, c0[1], 0, c3[1]); g.addColorStop(0, '#8a6440'); g.addColorStop(1, '#5e4228');
  ctx.fillStyle = g; ctx.fillRect(c0[0], c0[1], c1[0] - c0[0], c3[1] - c0[1]);
  ctx.strokeStyle = K.rgba('#3a2414', 0.4); ctx.lineWidth = 2 * z; for (let u = c0[0] + 30 * z; u < c1[0]; u += 44 * z) { ctx.beginPath(); ctx.moveTo(u, c0[1] + 6 * z); ctx.lineTo(u, c3[1]); ctx.stroke(); }
  // the goods on it
  const gy = (b0[1] + c0[1]) / 2;
  if (kind === 'grain') {
    for (const [dx, col, top] of [[-110, '#efe6d0', '#f8f2e4'], [-30, '#d8b860', '#e8c870'], [50, '#c89a5a', '#d8aa6a']]) {
      const x0 = (c0[0] + c1[0]) / 2 + dx * z;
      ctx.fillStyle = '#b89a6a'; ctx.beginPath(); ctx.moveTo(x0 - 34 * z, gy); ctx.quadraticCurveTo(x0 - 40 * z, gy - 50 * z, x0 - 30 * z, gy - 62 * z); ctx.lineTo(x0 + 30 * z, gy - 62 * z); ctx.quadraticCurveTo(x0 + 40 * z, gy - 50 * z, x0 + 34 * z, gy); ctx.closePath(); ctx.fill();
      ctx.fillStyle = top; ctx.beginPath(); ctx.ellipse(x0, gy - 62 * z, 30 * z, 10 * z, 0, 0, K.TAU); ctx.fill();
      ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x0, gy - 66 * z, 22 * z, 10 * z, 0, Math.PI, 0); ctx.fill();
    }
  } else if (kind === 'dates') {
    for (const dx of [-90, 0, 90]) { const x0 = (c0[0] + c1[0]) / 2 + dx * z; ctx.fillStyle = '#a8804a'; ctx.beginPath(); ctx.ellipse(x0, gy - 4 * z, 44 * z, 14 * z, 0, 0, K.TAU); ctx.fill(); ctx.fillStyle = '#6a2e14'; ctx.beginPath(); ctx.ellipse(x0, gy - 14 * z, 36 * z, 20 * z, 0, Math.PI, 0); ctx.fill(); ctx.fillStyle = K.rgba('#ffffff', 0.18); for (let k = 0; k < 8; k++) { ctx.beginPath(); ctx.ellipse(x0 + (k - 4) * 8 * z, gy - 18 * z - (k % 2) * 6 * z, 4 * z, 2 * z, 0, 0, K.TAU); ctx.fill(); } }
  } else {
    for (const dx of [-100, -30, 40, 110]) { const x0 = (c0[0] + c1[0]) / 2 + dx * z, hh = (dx % 20 ? 70 : 56) * z; ctx.fillStyle = K.shade('#a8683e', dx * 0.001); ctx.beginPath(); ctx.ellipse(x0, gy - hh * 0.45, 24 * z, hh * 0.5, 0, 0, K.TAU); ctx.fill(); ctx.fillRect(x0 - 9 * z, gy - hh - 8 * z, 18 * z, 12 * z); }
  }
}
// the awning over a stall: striped cloth from the wall to two front posts, its front edge fluttering
function awning(ctx, cam, t, X, k) {
  const p = (x, y, hh = 0) => { const [sx, sy, z] = K.proj(cam, x, y, 1); return [sx, sy - hh * z]; }, z = cam.z;
  const f0 = p(X - 215, FB + 64, 0), f1 = p(X + 215, FB + 64, 0), t0 = p(X - 215, FB + 64, 380), t1 = p(X + 215, FB + 64, 380), w0 = p(X - 195, FB + 2, 440), w1 = p(X + 195, FB + 2, 440);
  ctx.strokeStyle = '#6a4a2c'; ctx.lineWidth = 9 * z; for (const [a, b] of [[f0, t0], [f1, t1]]) { ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  const cols = [['#c84a38', '#f0e2c4'], ['#2f5e8a', '#f0e2c4'], ['#3a7a5a', '#e8d8a8']][k % 3], n = 8;
  for (let i = 0; i < n; i++) {
    const u0 = i / n, u1 = (i + 1) / n, a = mixP(w0, w1, u0), b = mixP(w0, w1, u1), c = mixP(t0, t1, u1), d = mixP(t0, t1, u0);
    const fl0 = 5 * z * Math.sin(t * 3.1 + i * 0.9 + k), fl1 = 5 * z * Math.sin(t * 3.1 + (i + 1) * 0.9 + k);
    ctx.fillStyle = cols[i % 2]; poly(ctx, [a, b, [c[0], c[1] + fl1], [d[0], d[1] + fl0]]); ctx.fill();
    // the scalloped valance
    ctx.beginPath(); ctx.moveTo(d[0], d[1] + fl0); ctx.lineTo(c[0], c[1] + fl1); ctx.quadraticCurveTo((c[0] + d[0]) / 2, (c[1] + d[1]) / 2 + 26 * z + (fl0 + fl1) / 2, d[0], d[1] + fl0); ctx.fill();
  }
  ctx.fillStyle = K.rgba('#000000', 0.12); poly(ctx, [w0, w1, mixP(w1, t1, 0.3), mixP(w0, t0, 0.3)]); ctx.fill();
}
// S2 (6.6-11.0): he walks to the grain stall, pays, takes the basket, goes
const MKT = { t0: 6.6, X0: -400, X1: -150, v: 150 };
function marketState(t) {
  const H = { who: 'Hl', look: LK.Hl, X: MKT.X0, Y: GY + 20, facing: 1, sc: 1 };
  const tArr = MKT.t0 + (MKT.X1 - MKT.X0) / MKT.v;
  const pay = pulse(t, 8.15, 8.5, 8.75, 9.05), take = io(t, 9.25, 9.6);
  if (t < tArr) { const d = (t - MKT.t0) * MKT.v; H.X = MKT.X0 + d; H.pose = K.walkPose(d / MH, { lean: 0.05 }); }
  else if (t < 9.85) { H.X = MKT.X1; H.pose = K.standPose({ lean: 0.04 + 0.05 * pay + 0.06 * pulse(t, 9.2, 9.45, 9.6, 9.85), hands: [mixP(REST[0], [0.3, -0.52], pulse(t, 9.15, 9.4, 9.7, 9.95)), mixP(mixP(REST[1], [0.32, -0.56], pay), [0.31, -0.52], pulse(t, 9.15, 9.4, 9.6, 9.85))], headTilt: 0.06 + breathe(t) }); }
  else { const d = (t - 9.85) * MKT.v; H.facing = -1; H.X = MKT.X1 - d; H.pose = K.walkPose(d / MH, { lean: 0.05 }); H.pose.hands = [H.pose.hands[0], [0.1, -0.47]]; }
  H.carry = take > 0.5 && t >= 9.6;
  const S = { who: 'Se', look: LK.Se, X: 90, Y: FB + 18, facing: -1, sc: 1 };
  const reach = pulse(t, 8.35, 8.6, 8.8, 9.05), hold = pulse(t, 8.95, 9.25, 9.5, 9.8);
  const busy = t < 8.2 ? 0.05 * Math.sin(t * 3) : 0;
  S.pose = K.standPose({ lean: 0.08 + 0.1 * hold, hands: [mixP([0.22, -0.48 + busy], [0.32, -0.52], hold), mixP(mixP([0.24, -0.47 - busy], [0.3, -0.55], reach), [0.33, -0.52], hold)], headTilt: 0.08 + breathe(t, 2) });
  return { H, S, pay, reach, hold, take };
}
function marketSet(ctx, cam, t) {
  const P = todAt(t);
  sky(ctx, cam, t, P);
  lit(ctx, P, (c) => { townLayer(c, cam, A.town, -1600, 240, 0.45); ground(c, cam, A.sand); sprite(c, cam, A.market); });
  const L = lightOf(P), st = marketState(t), z = cam.z;
  const list = [];
  const kinds = ['dates', 'grain', 'jars'], sellers = [{ look: LK.Sa, f: 1 }, null, { look: LK.Sc, f: -1 }];
  MK.ST.forEach((X, k) => {
    if (sellers[k]) list.push({ Y: FB + 18, f: () => { const s = { who: 'S' + k, look: sellers[k].look, X: X + (k ? 60 : -40), Y: FB + 18, facing: sellers[k].f, sc: 0.98 }; const b = 0.04 * Math.sin(t * 2.2 + k); s.pose = K.standPose({ lean: 0.1, hands: [[0.22, -0.47 + b], [0.25, -0.48 - b]], headTilt: 0.12 + 0.04 * Math.sin(t * 0.8 + k) }); drawMan(ctx, cam, s, L, null); } });
    list.push({ Y: FB + 58, f: () => stall(ctx, cam, t, X, kinds[k]) });
    list.push({ Y: FB + 64, f: () => awning(ctx, cam, t, X, k) });
  });
  list.push({ Y: FB + 18, f: () => {
    drawMan(ctx, cam, st.S, L, null);
    // the basket on the counter, lifted by the seller and passed to the man
    const [bx, by] = K.proj(cam, 6, FB + 40, 1), hs = handScr(st.S, 1);
    let at = [bx, by - 110 * z - 0.2 * MH * z];
    if (st.hold > 0.02) at = mixP(at, [hs[0], hs[1] - 6 * z], st.hold);
    st.basket = t < 9.45 ? at : null;
  } });
  list.push({ Y: FB + 59, f: () => { if (st.basket) basket(ctx, st.basket[0], st.basket[1], 0.2 * MH * z, Math.sin(t * 3)); } });
  list.push({ Y: st.H.Y, f: () => {
    drawMan(ctx, cam, st.H, L, P);
    if (st.pay > 0.05) { const h = handScr(st.H, 1); coinGlint(ctx, h[0] + 6 * z, h[1] - 4 * z, 10 * z, Math.min(1, st.pay * 2) * (t < 8.75 ? 1 : 0)); }
    if (t >= 9.45) { const h = st.H.facing > 0 ? mixP(handScr(st.H, 0), handScr(st.H, 1), 0.5) : handScr(st.H, 1); basket(ctx, h[0], h[1] - 4 * z, 0.2 * MH * z, Math.sin(t * 3)); }
  } });
  // a passer-by walks off to the right
  list.push({ Y: GY + 80, f: () => { const d = Math.max(0, t - 6.6) * 120; const p = { who: 'Pa', look: LK.Pa, X: 60 + d, Y: GY + 80, facing: 1, sc: 1.03 }; p.pose = K.walkPose(d / MH, { lean: 0.05 }); drawMan(ctx, cam, p, L, P); } });
  layer(list);
  finish(ctx, t, P);
}

// ------------------------------------------------------------------ the well (world X -900 in the lane)
const WL = { X: -900, Y: FB + 92 };
function wellPull(t) { return K.clamp((t - 11.0) / 1.2); }
function well(ctx, cam, t, front) {
  const p = (x, y, hh = 0) => { const [sx, sy, z] = K.proj(cam, x, y, 1); return [sx, sy - hh * z]; }, z = cam.z;
  const [cx, cy] = p(WL.X, WL.Y), rx = 120 * z, ry = 34 * z, hh = 110 * z;
  if (!front) {
    ctx.save(); ctx.globalAlpha = 0.3; ctx.drawImage(K.glowSprite('#000000'), cx - rx * 1.3, cy - 14 * z, rx * 2.6, 34 * z); ctx.restore();
    // posts and the beam with its pulley (behind the shaft)
    ctx.strokeStyle = '#6a4a2c'; ctx.lineWidth = 14 * z; ctx.lineCap = 'butt';
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(cx + s * 112 * z, cy - hh * 0.5); ctx.lineTo(cx + s * 112 * z, cy - 430 * z); ctx.stroke(); }
    ctx.lineWidth = 12 * z; ctx.beginPath(); ctx.moveTo(cx - 130 * z, cy - 424 * z); ctx.lineTo(cx + 130 * z, cy - 424 * z); ctx.stroke();
    const ang = wellPull(t) * 9;
    ctx.save(); ctx.translate(cx, cy - 400 * z); ctx.rotate(ang); ctx.fillStyle = '#7a5a3a'; ctx.beginPath(); ctx.arc(0, 0, 24 * z, 0, K.TAU); ctx.fill(); ctx.strokeStyle = '#4a3020'; ctx.lineWidth = 3 * z; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(-20 * z * Math.cos(k), -20 * z * Math.sin(k)); ctx.lineTo(20 * z * Math.cos(k), 20 * z * Math.sin(k)); ctx.stroke(); } ctx.restore();
    // the dark mouth
    ctx.fillStyle = '#9a8a6a'; ctx.beginPath(); ctx.ellipse(cx, cy - hh, rx, ry, 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = '#1a1410'; ctx.beginPath(); ctx.ellipse(cx, cy - hh, rx * 0.82, ry * 0.72, 0, 0, K.TAU); ctx.fill();
    return;
  }
  // the stone shaft (front half)
  const g = ctx.createLinearGradient(cx - rx, 0, cx + rx, 0); g.addColorStop(0, '#c8b490'); g.addColorStop(1, '#8a7656');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(cx - rx, cy - hh); ctx.ellipse(cx, cy - hh, rx, ry, 0, Math.PI, 0, true); ctx.lineTo(cx + rx, cy); ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#4a3a26', 0.4); ctx.lineWidth = 2 * z;
  for (let r = 1; r < 4; r++) { const yy = cy - hh * r / 4; ctx.beginPath(); ctx.ellipse(cx, yy, rx, ry, 0, 0, Math.PI); ctx.stroke(); for (let k = 0; k < 6; k++) { const a = (k + (r % 2) * 0.5) / 6 * Math.PI; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * rx, yy + Math.sin(a) * ry); ctx.lineTo(cx + Math.cos(a) * rx, yy + Math.sin(a) * ry + hh / 4); ctx.stroke(); } }
  ctx.strokeStyle = '#d8c8a4'; ctx.lineWidth = 6 * z; ctx.beginPath(); ctx.ellipse(cx, cy - hh, rx, ry, 0, 0, Math.PI); ctx.stroke();
}
function wellState(t) {
  const a = { who: 'Hl', look: LK.Hl, X: WL.X - 190, Y: WL.Y + 30, facing: 1, sc: 1 };
  const pull = wellPull(t), ph = (t - 11.0) / 0.6, sw = 0.5 + 0.5 * Math.sin(ph * K.TAU);
  let hands = [[0.24, K.lerp(-0.58, -0.86, sw)], [0.26, K.lerp(-0.86, -0.58, sw)]], lean = -0.04;
  const grab = io(t, 12.2, 12.55), pour = io(t, 12.6, 13.0);
  if (t > 12.2) { hands = [mixP(hands[0], [0.38, -0.5], grab), mixP(hands[1], [0.42, -0.5], grab)]; lean = K.lerp(lean, 0.16, grab); }
  if (t > 12.6) { hands = [mixP(hands[0], [0.3, -0.42], pour), mixP(hands[1], [0.4, -0.5], pour)]; lean = K.lerp(lean, 0.12, pour); }
  a.pose = K.standPose({ lean, hands, headTilt: K.lerp(-0.06, 0.2, Math.max(grab, pour)) + breathe(t), feet: [[-0.07, 0, 0], [0.09, 0, 0]] });
  a.pull = pull; a.grab = grab; a.pour = pour;
  return a;
}
function bucket(ctx, x, y, s, tilt = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt);
  ctx.fillStyle = '#7a5a3a'; poly(ctx, [[-s * 0.5, 0], [s * 0.5, 0], [s * 0.4, s * 0.8], [-s * 0.4, s * 0.8]]); ctx.fill();
  ctx.fillStyle = '#5a3e24'; ctx.fillRect(-s * 0.52, s * 0.15, s * 1.04, s * 0.08); ctx.fillRect(-s * 0.46, s * 0.6, s * 0.92, s * 0.08);
  ctx.fillStyle = '#6a9ab0'; ctx.beginPath(); ctx.ellipse(0, 0, s * 0.48, s * 0.12, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = '#4a3020'; ctx.lineWidth = s * 0.05; ctx.beginPath(); ctx.moveTo(-s * 0.48, 0); ctx.quadraticCurveTo(0, -s * 0.6, s * 0.48, 0); ctx.stroke();
  ctx.restore();
}
function wellSet(ctx, cam, t) {
  const P = todAt(t);
  sky(ctx, cam, t, P);
  lit(ctx, P, (c) => { townLayer(c, cam, A.town, -2400, 200, 0.45); ground(c, cam, A.sand); sprite(c, cam, A.lane); });
  const L = lightOf(P), z = cam.z, a = wellState(t), [cx, cy] = K.proj(cam, WL.X, WL.Y, 1);
  well(ctx, cam, t, false);
  // the bucket rising out of the mouth, then in his hands
  const by = cy - 110 * z - K.lerp(-40, 70, a.pull) * z;
  const skinAt = K.proj(cam, WL.X - 70, WL.Y + 46, 1);
  if (t < 12.2) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, cy - 110 * z); ctx.clip(); bucket(ctx, cx, by - 40 * z, 50 * z, 0); ctx.restore(); }
  // the rope: pulley -> bucket, pulley -> his hands
  place(cam, a);
  const hA = [a.sx + 0.25 * a.s, a.sy - 0.72 * a.s];
  ctx.strokeStyle = '#c8a46a'; ctx.lineWidth = 3 * z;
  if (t < 12.2) { ctx.beginPath(); ctx.moveTo(cx, cy - 400 * z); ctx.lineTo(cx, by - 50 * z); ctx.stroke(); ctx.beginPath(); ctx.moveTo(cx - 20 * z, cy - 406 * z); ctx.quadraticCurveTo(hA[0] + 40 * z, hA[1] - 120 * z, hA[0], hA[1]); ctx.lineTo(hA[0] - 10 * z, a.sy - 0.1 * a.s); ctx.stroke(); }
  well(ctx, cam, t, true);
  waterSkin(ctx, skinAt[0], skinAt[1], 110 * z, 0.05);
  drawMan(ctx, cam, a, L, P);
  if (t >= 12.2) {
    const h0 = handScr(a, 0), h1 = handScr(a, 1), m = mixP(h0, h1, 0.5), tl = a.pour * 1.2;
    bucket(ctx, m[0] + 10 * z, m[1] - 8 * z, 50 * z, tl);
    const fl = pulse(t, 12.75, 12.9, 13.3, 13.5);
    if (fl > 0.02) { ctx.strokeStyle = K.rgba('#cfe8f6', 0.85 * fl); ctx.lineWidth = 7 * z * fl; ctx.lineCap = 'round'; const sx = m[0] + 34 * z, sy = m[1] - 2 * z; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(sx + 6 * z, (sy + skinAt[1]) / 2, skinAt[0] + 40 * z, skinAt[1] - 64 * z); ctx.stroke(); }
  }
  finish(ctx, t, P);
}

// ------------------------------------------------------------------ the lane: the widow's door (world X 0)
const LT = { t0: 13.6, X0: -600, X1: -110, v: 172 };
const T_ARR = LT.t0 + (LT.X1 - LT.X0) / LT.v;   // ~16.45
const SPOT = { basket: [42, FB + 20], skin: [-22, FB + 22] };
function laneMan(t) {
  const a = { who: 'Hl', look: HL_SKIN, X: LT.X0, Y: GY + 20, facing: 1, sc: 1 };
  if (t < T_ARR) {
    const d = Math.max(0, t - LT.t0) * LT.v;
    a.X = LT.X0 + d; a.Y = K.lerp(GY + 20, FB + 54, io(t, T_ARR - 0.9, T_ARR));
    a.pose = K.walkPose(d / MH, { lean: 0.05 }); a.pose.hands = [a.pose.hands[0], [0.1, -0.47]]; a.carry = 'walk';
    return a;
  }
  a.X = LT.X1; a.Y = FB + 54;
  // he kneels at the threshold, sets the basket down (16.9-17.45), unslings the water skin and sets it down (17.55-18.15),
  // knocks twice (18.3-18.85), rises (18.95-19.3) and walks away (19.35-)
  a.kneel = io(t, T_ARR + 0.05, T_ARR + 0.45) * (1 - io(t, 18.95, 19.3));
  a.standPose = K.standPose({ lean: 0.12, hands: [REST[0], [0.12, -0.45]], headTilt: 0.12 });
  const setB = io(t, 16.9, 17.45), setS = io(t, 17.55, 18.15), kn = pulse(t, 18.3, 18.45, 18.75, 18.9), tap = Math.max(0, Math.sin((t - 18.35) / 0.3 * Math.PI)) * (t > 18.35 && t < 18.95 ? 1 : 0);
  let near = mixP([0.14, -0.26], [0.36, -0.24], pulse(t, 16.85, 17.15, 17.4, 17.6));
  near = mixP(near, [0.3, -0.26], pulse(t, 17.75, 17.95, 18.1, 18.3));
  near = mixP(near, [0.22 + 0.03 * tap, -0.62], kn);
  const far = mixP([0.11, -0.2], [-0.04, -0.62], pulse(t, 17.5, 17.65, 17.75, 17.95));
  a.pose = K.kneelPose({ lean: 0.2 + 0.25 * pulse(t, 16.85, 17.15, 17.35, 17.6) + 0.22 * pulse(t, 17.75, 17.95, 18.1, 18.3), hands: [far, near], headTilt: 0.14 - 0.12 * kn + breathe(t) });
  a.look = t < 17.65 ? HL_SKIN : LK.Hl;
  a.setB = setB; a.setS = setS;
  if (t >= 19.3) {
    const d = (t - 19.35) * 150; a.facing = -1; a.X = LT.X1 - Math.max(0, d); a.Y = K.lerp(FB + 54, GY + 20, io(t, 19.35, 20.3));
    a.kneel = 0; a.standPose = K.walkPose(Math.max(0, d) / MH, { lean: 0.05 });
  }
  return a;
}
function laneSet(ctx, cam, t, o = {}) {
  const P = todAt(o.tod ?? t);
  sky(ctx, cam, t, P);
  lit(ctx, P, (c) => { townLayer(c, cam, A.town, -1500, 120, 0.45); ground(c, cam, A.sand); sprite(c, cam, A.lane); });
  winLights(ctx, cam, A.win, -1500, 120, 0.45, t, P, A.town);
  const L = lightOf(P), z = cam.z;
  // the widow's window and the line of light under her door (at dusk)
  const wl = o.window ?? 0;
  if (wl > 0.01) {
    const [x, y] = K.proj(cam, -32, FB + LN.WY, 1), fl = 0.9 + 0.08 * Math.sin(t * 6.3);
    ctx.save(); ctx.globalAlpha = wl * fl; ctx.fillStyle = '#ffc874'; ctx.fillRect(x + 22 * z, y, 20 * z, 70 * z); ctx.restore();
    K.glow(ctx, x + 32 * z, y + 35 * z, 120 * z, '#ffa850', 0.35 * wl * fl);
    const [ux, uy] = K.proj(cam, -60, FB - 3, 1); ctx.save(); ctx.globalAlpha = 0.8 * wl * fl; ctx.fillStyle = '#ffc874'; ctx.fillRect(ux, uy, 120 * z, 3 * z); ctx.restore();
    K.glow(ctx, ux + 60 * z, uy + 6 * z, 90 * z, '#ffa850', 0.25 * wl, 'lighter', 0.25);
  }
  const list = [];
  for (const it of o.items || []) list.push(it(ctx, cam, L, P));
  layer(list);
  finish(ctx, t, P);
}
function doorItems(t) {
  return [(ctx, cam, L, P) => {
    const a = laneMan(t), z = cam.z;
    return { Y: a.Y, f: () => {
      const bAt = K.proj(cam, SPOT.basket[0], SPOT.basket[1], 1), sAt = K.proj(cam, SPOT.skin[0], SPOT.skin[1], 1), bs = 0.22 * MH * z;
      // what already lies on the threshold
      if (a.setS >= 1) waterSkin(ctx, sAt[0], sAt[1], 0.3 * MH * z, -0.06);
      if (a.setB >= 1) basket(ctx, bAt[0], bAt[1] - bs, bs, Math.sin(t * 2.4));
      drawKneeler(ctx, cam, a, L, P);
      if (a.carry === 'walk' && a.sx) { const h = handScr(a, 1); basket(ctx, h[0], h[1] - 4 * z, bs, Math.sin(t * 3)); return; }
      if (a.setB < 1 && t >= T_ARR) { const h = handScr(a, 1); const p = mixP([h[0], h[1] - 4 * z], [bAt[0], bAt[1] - bs], a.setB); basket(ctx, p[0], p[1], bs, Math.sin(t * 3)); }
      if (t > 17.65 && a.setS < 1) { const h = handScr(a, 1); const p = mixP([h[0] + 10 * z, h[1] + 30 * z], sAt, a.setS); waterSkin(ctx, p[0], p[1], 0.3 * MH * z, -0.06); }
    } };
  }];
}
// dusk: the threshold is empty now; he walks past, homeward
function duskItems(t) {
  return [(ctx, cam, L, P) => {
    const d = Math.max(0, t - 45.0) * 150, a = { who: 'Hl', look: LK.Hl, X: -560 + d, Y: GY + 40, facing: 1, sc: 1 };
    a.pose = K.walkPose(d / MH, { lean: 0.05 });
    return { Y: a.Y, f: () => drawMan(ctx, cam, a, L, P) };
  }];
}
// the poor man's corner (world X 1150): he sits on a mat; the man kneels facing him and gives
const PM = { X: 1190, Y: FB + 54 };
const PSEAT = 0.16;
function poorItems(t) {
  return [(ctx, cam, L, P) => ({ Y: PM.Y, f: () => {
    const z = cam.z;
    // the mat and his empty bowl
    const m0 = K.proj(cam, PM.X - 150, PM.Y - 30, 1), m1 = K.proj(cam, PM.X + 120, PM.Y + 20, 1);
    ctx.fillStyle = '#b8a070'; ctx.fillRect(m0[0], m1[1] - 58 * z - 14 * z, m1[0] - m0[0], 14 * z);
    const a = { who: 'Pm', look: LK.Pm, X: PM.X, Y: PM.Y, facing: -1, sc: 0.97 };
    const take = pulse(t, 24.7, 25.0, 25.35, 25.6), takeP = pulse(t, 25.9, 26.15, 26.35, 26.6), chest = pulse(t, 26.6, 27.0, 27.6, 27.9);
    const eat = t > 28.0 ? Math.max(0, Math.sin((t - 28.0) * 2.4)) ** 2 : 0;
    a.pose = K.sitPose({ seat: PSEAT, lean: 0.14, headTilt: 0.16 - 0.12 * Math.max(take, takeP) + breathe(t, 3), hands: [mixP([0.16, -0.17 - PSEAT], [0.28, -0.32 - PSEAT], take), mixP(mixP(mixP([0.18, -0.16 - PSEAT], [0.3, -0.33 - PSEAT], Math.max(take, takeP)), [0.06, -0.36 - PSEAT], chest), [0.08, -0.46 - PSEAT], eat)] });
    drawMan(ctx, cam, a, L, null);
    const [bx, by] = K.proj(cam, PM.X + 80, PM.Y + 18, 1); cup(ctx, bx, by - 58 * z - 18 * z, 18 * z, 0);
    if (t > 25.35) { const h = handScr(a, t > 26.6 ? 0 : 0); bread(ctx, h[0] - 4 * z, h[1] - 4 * z, 16 * z, 0.3); }
    if (t > 26.35 && t < 26.8) { const h = handScr(a, 1); purse(ctx, h[0], h[1], 18 * z); }
    if (t > 28.0) { const h = handScr(a, 1); bread(ctx, h[0] - 2 * z, h[1] - 2 * z, 10 * z, 0.3); }
    PM.cur = a;
  } }), (ctx, cam, L, P) => {
    const tArr = 23.85, a = { who: 'Hl', look: LK.Hl, X: 720, Y: GY + 26, facing: 1, sc: 1 }, z = cam.z;
    const d = Math.max(0, Math.min(t, tArr) - 22.4) * 168; a.X = 720 + d;
    if (t < tArr) { a.pose = K.walkPose(d / MH, { lean: 0.05 }); a.pose.hands = [a.pose.hands[0], [0.12, -0.48]]; a.kneel = null; a.bundle = 'hand'; }
    else {
      a.kneel = io(t, tArr, tArr + 0.4); a.standPose = K.standPose({ lean: 0.12, hands: [REST[0], [0.14, -0.44]], headTilt: 0.1 });
      const give = pulse(t, 24.6, 24.95, 25.3, 25.6), purseG = pulse(t, 25.75, 26.1, 26.3, 26.6), talk = t > 27.6 ? 0.04 * Math.sin(t * 2.2) : 0;
      a.pose = K.kneelPose({ lean: 0.12 + 0.12 * Math.max(give, purseG), headTilt: 0.12 + talk, hands: [mixP([0.11, -0.2], [0.33, -0.34], give), mixP([0.13, -0.19], [0.34, -0.36], Math.max(give * 0.6, purseG))] });
      a.give = give; a.purseG = purseG;
    }
    return { Y: a.Y, f: () => {
      // his cloth bundle, set down beside him once he kneels
      const [kx, ky] = K.proj(cam, a.X - 80, a.Y - 4, 1);
      if (t >= tArr + 0.3) { ctx.fillStyle = '#e8dcc0'; ctx.beginPath(); ctx.ellipse(kx, ky - 12 * z, 34 * z, 18 * z, 0, 0, K.TAU); ctx.fill(); ctx.fillStyle = '#c8b890'; ctx.beginPath(); ctx.moveTo(kx - 8 * z, ky - 28 * z); ctx.lineTo(kx + 8 * z, ky - 28 * z); ctx.lineTo(kx, ky - 40 * z); ctx.closePath(); ctx.fill(); }
      drawKneeler(ctx, cam, a, L, P);
      if (a.bundle === 'hand' && a.sx) { const h = handScr(a, 1); ctx.fillStyle = '#e8dcc0'; ctx.beginPath(); ctx.ellipse(h[0] + 2 * z, h[1] + 18 * z, 30 * z, 20 * z, 0, 0, K.TAU); ctx.fill(); }
      if (a.give > 0.05 && t < 25.35) { const h = handScr(a, 0); bread(ctx, h[0] + 4 * z, h[1] - 4 * z, 16 * z, -0.2); }
      if (a.purseG > 0.05 && t < 26.35) { const h = handScr(a, 1); purse(ctx, h[0] + 2 * z, h[1] - 2 * z, 18 * z); }
    } };
  }];
}

// ------------------------------------------------------------------ the road across the plain (no figure)
function roadSet(ctx, t, v) {
  const P = todAt(t), hz = v.hz, vx = v.vx;
  const cam = { x: 0, y: 0, z: 1, hy: hz + 30, cx: W / 2 };
  sky(ctx, cam, t, P);
  // far hills in two bands
  for (const [k, col, amp, base] of [[0, '#9aa8c0', 120, 70], [1, '#b8a888', 70, 20]]) {
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, hz + 2);
    for (let x = 0; x <= W; x += 12) ctx.lineTo(x, hz - base - amp * K.fbm1((x + t * (4 + k * 6) + 300 * k) / 420, 21 + k, 3));
    ctx.lineTo(W, hz + 2); ctx.closePath(); ctx.fill();
  }
  // the plain
  const g = ctx.createLinearGradient(0, hz, 0, H); g.addColorStop(0, '#d8c09a'); g.addColorStop(0.4, '#c8a878'); g.addColorStop(1, '#a88458');
  ctx.fillStyle = g; ctx.fillRect(0, hz, W, H - hz);
  // a palm grove at mid distance (both sides)
  K.drawLayer(ctx, cam, { variants: [A.grove], p: 0.3, x0: -1800 + (v.gx || 0) - t * 6, y0: -40 - A.grove.height, tile: true }, 0);
  ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = '#e8dcc0'; ctx.fillRect(0, hz - 4, W, 40); ctx.restore();
  // the road: a track narrowing to the horizon, worn ruts and stones that come towards the viewer
  const road = (u) => { const y = hz + (H + 200 - hz) * u * u, wd = 10 + 760 * u * u; return [vx + (W / 2 - vx) * u * u + 150 * Math.sin(u * 4.2 + 0.6) * u * (1 - u), y, wd]; };
  // cloud shadows drifting over the plain
  for (let k = 0; k < 4; k++) {
    const u = ((K.rnd(k, 51) + t * 0.035) % 1), y = hz + 40 + (H - hz) * u * u * 0.9, x = ((K.rnd(k, 52) * 1600 + t * 40) % 1600) - 260;
    ctx.save(); ctx.globalAlpha = 0.16 * Math.sin(Math.PI * u); ctx.drawImage(K.glowSprite('#4a3a28'), x - 260 * (0.3 + u), y - 40 * (0.3 + u), 520 * (0.3 + u), 80 * (0.3 + u)); ctx.restore();
  }
  ctx.fillStyle = '#e2cfa8'; ctx.beginPath();
  for (let i = 0; i <= 30; i++) { const [x, y, wd] = road(i / 30); i ? ctx.lineTo(x - wd / 2, y) : ctx.moveTo(x - wd / 2, y); }
  for (let i = 30; i >= 0; i--) { const [x, y, wd] = road(i / 30); ctx.lineTo(x + wd / 2, y); }
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#a88458', 0.5); ctx.lineWidth = 3;
  for (const s of [-0.22, 0.22]) { ctx.beginPath(); for (let i = 0; i <= 30; i++) { const [x, y, wd] = road(i / 30); i ? ctx.lineTo(x + s * wd, y) : ctx.moveTo(x + s * wd, y); } ctx.stroke(); }
  const sp = 0.07;
  for (let k = 0; k < 40; k++) {
    const u = Math.sqrt(((K.rnd(k, 31) + t * sp * (0.8 + 0.4 * K.rnd(k, 32))) % 1)), [x, y, wd] = road(u), side = (K.rnd(k, 33) - 0.5) * 1.6;
    ctx.fillStyle = K.rgba('#8a6a44', 0.55); ctx.beginPath(); ctx.ellipse(x + side * wd * 0.5, y, 1 + 9 * u, 0.6 + 4 * u, 0, 0, K.TAU); ctx.fill();
  }
  // low acacia bushes on the plain, passing by
  for (let k = 0; k < 9; k++) {
    const u = Math.sqrt(((K.rnd(k, 61) + t * 0.05) % 1)), [x, y, wd] = road(u), side = k % 2 ? 1 : -1, bx = x + side * wd * (1.4 + K.rnd(k, 62) * 2.4), s = 6 + 150 * u * u;
    if (u < 0.08) continue;
    ctx.fillStyle = '#6a5a3a'; ctx.fillRect(bx - s * 0.03, y - s * 0.5, s * 0.06, s * 0.5);
    ctx.fillStyle = K.shade('#5e7040', (K.rnd(k, 63) - 0.5) * 0.2); ctx.beginPath(); ctx.ellipse(bx + Math.sin(t * 1.3 + k) * s * 0.02, y - s * 0.55, s * 0.7, s * 0.2, 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = K.rgba('#000000', 0.15); ctx.beginPath(); ctx.ellipse(bx + s * 0.2, y, s * 0.5, s * 0.06, 0, 0, K.TAU); ctx.fill();
  }
  // grass tufts and stones beside the road (they pass by: the travelling camera), swaying in the wind
  for (let k = 0; k < 46; k++) {
    const u = Math.sqrt(((K.rnd(k, 41) + t * sp * 0.9) % 1)), [x, y, wd] = road(u), side = K.rnd(k, 42) > 0.5 ? 1 : -1, off = wd * (0.62 + K.rnd(k, 43) * 1.6);
    const tx = x + side * off, s = 4 + 60 * u * u, sway = Math.sin(t * 2.6 + k) * 0.25;
    if (K.rnd(k, 44) < 0.3) { ctx.fillStyle = '#9a8a6a'; ctx.beginPath(); ctx.ellipse(tx, y, s * 0.6, s * 0.3, 0, 0, K.TAU); ctx.fill(); continue; }
    ctx.strokeStyle = K.shade('#8a9a4a', (K.rnd(k, 45) - 0.5) * 0.3); ctx.lineWidth = Math.max(1, s * 0.08); ctx.lineCap = 'round';
    for (let j = -2; j <= 2; j++) { ctx.beginPath(); ctx.moveTo(tx + j * s * 0.08, y); ctx.quadraticCurveTo(tx + j * s * 0.2 + sway * s * 0.3, y - s * 0.5, tx + j * s * 0.3 + sway * s, y - s * (0.8 + 0.1 * Math.abs(j))); ctx.stroke(); }
  }
  // dust blown across the plain
  K.emit(t, { rate: 1.2, life: 4, seed: 71 }, (k, age, u, r) => { const x = -100 + (W + 200) * u, y = hz + 60 + r(1) * 500; K.puff(ctx, x, y - 30 * u, 60 + 120 * u, '#f0e0c0', 0.12 * Math.sin(Math.PI * u), k % 3, u); });
  birds(ctx, t, 30.2, 4.2, 4, hz - 380, 1, '#3a3040', 0.8);
  finish(ctx, t, P);
}

// ------------------------------------------------------------------ the room at night: a man prays alone (world X 0 = the middle)
function roomPray(ctx, cam, t) {
  const z = cam.z, fl = 0.9 + 0.06 * Math.sin(t * 7.3) + 0.04 * Math.sin(t * 13.1 + 1);
  ctx.fillStyle = '#120c10'; ctx.fillRect(0, 0, W, H);
  // the night sky in the window
  const [wx, wy] = K.proj(cam, RM.WIN - RM.WW / 2, FB + RM.WY, 1);
  const g = ctx.createLinearGradient(0, wy, 0, wy + RM.WH * z); g.addColorStop(0, '#0b1030'); g.addColorStop(1, '#25295e');
  ctx.fillStyle = g; ctx.fillRect(wx - 2, wy - 2, RM.WW * z + 4, RM.WH * z + 4);
  ctx.fillStyle = '#fff6dd'; for (let k = 0; k < 4; k++) { ctx.globalAlpha = 0.5 + 0.5 * Math.sin(t * 2 + k * 2); ctx.beginPath(); ctx.arc(wx + RM.WW * z * (0.2 + K.rnd(k, 7) * 0.6), wy + RM.WH * z * (0.3 + K.rnd(k, 8) * 0.5), 1.6 * z, 0, K.TAU); ctx.fill(); } ctx.globalAlpha = 1;
  LBX.setTransform(1, 0, 0, 1, 0, 0); LBX.globalAlpha = 1; LBX.globalCompositeOperation = 'source-over'; LBX.filter = 'none'; LBX.clearRect(0, 0, W, H);
  sprite(LBX, cam, A.room); ground(LBX, cam, A.floor);
  // his prayer mat
  const q = (X, Y) => K.proj(cam, X, Y, 1), m = [q(-120, GY - 30), q(330, GY - 30), q(360, GY + 34), q(-150, GY + 34)];
  LBX.fillStyle = '#2f5a4a'; poly(LBX, m); LBX.fill();
  LBX.strokeStyle = '#d8b46a'; LBX.lineWidth = 3 * z; poly(LBX, [[m[0][0] + 12 * z, m[0][1] + 5 * z], [m[1][0] - 12 * z, m[1][1] + 5 * z], [m[2][0] - 14 * z, m[2][1] - 5 * z], [m[3][0] + 14 * z, m[3][1] - 5 * z]]); LBX.stroke();
  LBX.fillStyle = '#d8b46a'; poly(LBX, [[m[1][0] - 40 * z, (m[1][1] + m[2][1]) / 2], [m[1][0] - 20 * z, m[1][1] + 8 * z], [m[2][0] - 18 * z, m[2][1] - 8 * z]]); LBX.fill();
  LBX.globalCompositeOperation = 'source-atop'; LBX.globalAlpha = 0.66; LBX.fillStyle = '#0e1030'; LBX.fillRect(0, 0, W, H);
  LBX.globalCompositeOperation = 'source-over'; LBX.globalAlpha = 1;
  ctx.drawImage(LB, 0, 0);
  // the lamp on the floor behind him lights the room
  const [lx, ly] = K.proj(cam, -120, GY - 10, 1);
  K.glow(ctx, lx + 30 * z, ly - 160 * z, 900 * z, '#ffa050', 0.4 * fl, 'lighter', 0.8);
  lamp(ctx, lx, ly, z * 1.1, t, 1, 0.9);
  const a = prayState(t), L = { dir: -1, rim: '#ffbe6a', rimA: 0.62 * fl, key: '#ffd8a0', keyA: 0.2, amb: '#2a2048', ambA: 0.26, shadow: '#140c18', tex: 0.12 };
  if (a.mix != null) { drawMan(ctx, cam, { ...a, pose: a.poseA, alpha: 1 - a.mix }, L, null); drawMan(ctx, cam, { ...a, pose: a.poseB, alpha: a.mix }, L, null); }
  else drawMan(ctx, cam, a, L, null);
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = 0.18; ctx.fillStyle = '#4a3a6a'; ctx.fillRect(0, 0, W, H); ctx.restore();
  K.motes(ctx, t, { n: 10, y0: 500, y1: 1700, col: '#fff0d8', a: 0.07, r: [1.2, 2.4], rise: 4, seed: 83 });
}
// standing (hands on the chest) -> bowing (36.8) -> standing (38.0) -> prostrating (38.6)
function prayState(t) {
  const a = { who: 'Wo', look: LK.Wo, X: 40, Y: GY, facing: 1, sc: 1 };
  const fold = [[0.07, -0.6], [0.09, -0.61]], knees = [[0.2, -0.3], [0.22, -0.3]];
  const bow = pulse(t, 36.8, 37.3, 37.95, 38.4);
  if (t < 38.55) { a.pose = K.standPose({ lean: 1.3 * bow, hands: [mixP(fold[0], knees[0], bow), mixP(fold[1], knees[1], bow)], headTilt: 0.18 + 0.1 * bow + breathe(t), feet: [[-0.03, 0, 0], [0.05, 0, 0]] }); return a; }
  const kn = io(t, 38.55, 38.95), down = io(t, 38.9, 39.5);
  if (kn < 1) { a.mix = kn; a.poseA = K.standPose({ lean: 0.1, hands: [REST[0], REST[1]], headTilt: 0.2 }); a.poseB = K.prostratePose(0); a.pose = a.poseB; return a; }
  a.pose = K.prostratePose(K.lerp(0.0, 1, down)); a.pose.neck = 0.28 * down;
  return a;
}

// ------------------------------------------------------------------ sunset on a roof: a man breaks his fast (world X 0 = his mat)
function iftarSet(ctx, cam, t) {
  const P = todAt(t), z = cam.z;
  sky(ctx, cam, t, P);
  birds(ctx, t, 40.4, 4.4, 6, 520, -1, '#2a2030', 1.0);
  lit(ctx, P, (c) => { townLayer(c, cam, A.town, -1700, -30, 0.5); ground(c, cam, A.roofF); sprite(c, cam, A.roof); });
  winLights(ctx, cam, A.win, -1700, -30, 0.5, t, P, A.town);
  const L = lightOf(P, { dir: 1, rimA: 0.85 });
  // the mat and the tray with dates, a cup of water, a jug
  const q = (X, Y) => K.proj(cam, X, Y, 1), m = [q(-170, GY - 40), q(300, GY - 40), q(320, GY + 30), q(-190, GY + 30)];
  ctx.fillStyle = '#8a2e28'; poly(ctx, m); ctx.fill(); ctx.fillStyle = '#d8b46a'; ctx.fillRect(m[3][0], m[3][1] - 4 * z, m[2][0] - m[3][0], 3 * z);
  const a = { who: 'Wo', look: LK.Wo, X: 20, Y: GY - 6, facing: 1, sc: 1 }, seat = 0;
  const reach = pulse(t, 41.2, 41.5, 41.6, 41.9), mouth = pulse(t, 41.8, 42.1, 42.3, 42.6), cupU = pulse(t, 42.6, 42.95, 43.9, 44.3), drink = pulse(t, 43.0, 43.3, 43.7, 44.0);
  let near = mixP([0.19, -0.16], [0.3, -0.18], reach); near = mixP(near, [0.08, -0.46], mouth);
  near = mixP(near, mixP([0.3, -0.24], [0.1, -0.44], drink), cupU);
  const far = mixP([0.16, -0.17], mixP([0.28, -0.24], [0.08, -0.44], drink), cupU);
  a.pose = K.sitPose({ seat, lean: 0.1 + 0.25 * reach - 0.06 * drink, headTilt: 0.14 + 0.08 * reach - 0.2 * drink + breathe(t), hands: [far, near] });
  const [tx, ty] = q(150, GY - 10);
  ctx.fillStyle = '#b08a4a'; ctx.beginPath(); ctx.ellipse(tx, ty, 70 * z, 18 * z, 0, 0, K.TAU); ctx.fill(); ctx.fillStyle = '#8a6a34'; ctx.beginPath(); ctx.ellipse(tx, ty + 3 * z, 70 * z, 18 * z, 0, 0, Math.PI); ctx.fill();
  dates(ctx, tx - 16 * z, ty - 6 * z, 34 * z, 9);
  drawMan(ctx, cam, a, L, null);
  const h0 = handScr(a, 0), h1 = handScr(a, 1);
  const cupAt = cupU > 0.02 ? mixP([tx + 38 * z, ty - 18 * z], mixP(h0, h1, 0.5), cupU) : [tx + 38 * z, ty - 18 * z];
  cup(ctx, cupAt[0], cupAt[1] - 4 * z, 15 * z, 0.7 - 0.5 * K.clamp((t - 43.3) / 0.6));
  if (reach > 0.5 || mouth > 0.05) { ctx.fillStyle = '#6a2e14'; ctx.beginPath(); ctx.ellipse(h1[0] + 3 * z, h1[1] - 3 * z, 6 * z, 4 * z, 0.4, 0, K.TAU); ctx.fill(); }
  // the jug beside the tray
  const [jx, jy] = q(250, GY - 20); ctx.fillStyle = '#a8683e'; ctx.beginPath(); ctx.ellipse(jx, jy - 30 * z, 22 * z, 30 * z, 0, 0, K.TAU); ctx.fill(); ctx.fillRect(jx - 9 * z, jy - 72 * z, 18 * z, 16 * z);
  finish(ctx, t, P);
}

// ------------------------------------------------------------------ close: the basket and the skin on the threshold before the closed door
function thresholdClose(ctx, t) {
  laneSet(ctx, cl(kf(t, [[20.2, 20], [22.6, 14]]), kf(t, [[20.2, 2.7], [22.6, 2.9]]), 1600), t, { items: doorItems(t) });
}

// ------------------------------------------------------------------ the shots
const LABEL_KEYS = ['c1', 'c2', 'c3', 'c4', 'c5'];
// cover: he kneels at the closed door and sets the basket on the threshold
function S0(ctx, t) { const tt = 17.15 + 0.25 * t; laneSet(ctx, cl(-40 + 6 * t, 2.45, 1830), tt, { items: doorItems(tt) }); }
// the town at sunrise among its palms
function S1(ctx, t) { const u = io(t, 0.6, 6.8); townWide(ctx, t, { x: K.lerp(-240, 20, u), z: K.lerp(0.74, 0.84, u), sy: K.lerp(1500, 1580, u), birds: [1.6, 5.0, 520] }); }
// the market
function S2(ctx, t) { marketSet(ctx, cl(kf(t, [[6.4, -260], [8.4, -60], [11.2, -120]]), kf(t, [[6.4, 1.4], [11.2, 1.56]]), 1500), t); }
// the well
function S3(ctx, t) { wellSet(ctx, cl(kf(t, [[10.8, -1010], [13.8, -980]]), kf(t, [[10.8, 1.5], [13.8, 1.62]]), 1500), t); }
// «الساعي على الأرملة» to the widow's door
function S4(ctx, t) { laneSet(ctx, cl(kf(t, [[13.6, -520], [16.4, -90], [18.8, -60], [20.6, -150]]), kf(t, [[13.6, 1.55], [16.4, 1.75], [20.6, 1.7]]), 1500), t, { items: doorItems(t) }); }
// close: the basket and the skin on the threshold
function S5(ctx, t) { thresholdClose(ctx, t); }
// «والمسكين،» the poor man's corner
function S6(ctx, t) { laneSet(ctx, cl(kf(t, [[22.2, 860], [24.4, 1060], [29.8, 1090]]), kf(t, [[22.2, 1.55], [24.4, 1.8], [29.8, 1.95]]), 1500), t, { items: poorItems(t) }); }
// «كالمجاهد في سبيل الله،» the calm road to the hills
function S7(ctx, t) { const u = io(t, 29.2, 35.0); roadSet(ctx, t, { hz: K.lerp(860, 900, u), vx: K.lerp(600, 520, u), gx: u * 120 }); }
// «أو القائم الليل» a man prays alone at night
function S8(ctx, t) { roomPray(ctx, cl(kf(t, [[34.4, 150], [40.4, 130]]), kf(t, [[34.4, 1.85], [40.4, 2.0]]), 1520), t); }
// «الصائم النهار» sunset on a roof: the date and the water
function S9(ctx, t) { iftarSet(ctx, cl(kf(t, [[40.0, 60], [45.2, 90]]), kf(t, [[40.0, 1.75], [45.2, 1.9]]), 1500), t); }
// dusk: the empty threshold, a light in the window; he walks past, homeward
function S10(ctx, t) { laneSet(ctx, cl(kf(t, [[44.8, -260], [49.2, 160]]), kf(t, [[44.8, 1.5], [49.2, 1.38]]), 1500), t, { window: io(t, 45.0, 45.8), items: duskItems(t) }); }
// the town from dusk into the night
function S11(ctx, t) { const u = io(t, 48.6, 63.9); townWide(ctx, t, { x: K.lerp(-40, 140, u), z: K.lerp(0.84, 0.74, u), sy: K.lerp(1600, 1520, u), moon: [250, 360] }); }
const SHOTS = [[0, S0, 0], [1.0, S1, 0.8], [6.6, S2, 0.6], [11.0, S3, 0.5], [13.6, S4, 0.5], [20.4, S5, 0.5], [22.4, S6, 0.5], [29.6, S7, 0.6],
  [34.6, S8, 0.6], [40.2, S9, 0.6], [45.0, S10, 0.6], [49.0, S11, 1.0]];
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
  style: 'story_widow_poor', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 900 }, hookBias: 0.06,
  endRegion: { top: 220, bottom: 1240 }, endBias: 0.2,
  scrim: 0.42, vignette: 0.45, grain: 0.045,
};
