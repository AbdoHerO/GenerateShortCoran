// h3718 «رغم أنف، ثم رغم أنف، ثم رغم أنف» قيل: من؟ يا رسول الله قال: «من أدرك أبويه عند الكبر، أحدهما أو كليهما فلم يدخل الجنة»
// (Abu Hurayrah; Muslim): STORY EPISODE for a SAYING (everyday situations, no named people, no claimed historical event).
// Built only from the hadith and its HadeethEnc explanation («من أدرك والديه عند الكبر … فلم يكونا سببا بدخوله الجنة؛ وذلك بسبب
// عدم الإحسان إليهما»; benefit «وجوب بر الوالدين … خصوصا عند كبرهما وضعفهما»): one day of a grown son with his elderly father in a
// mud-brick oasis village - the opportunity the explanation describes: water and food, a supporting arm, company, the night.
//   0  cover: the courtyard in the golden afternoon: the son walks his old father (staff in hand) out into the courtyard,
//      holding his arm (the title over the sky)
//   1  hook + narrator line: the village among its palms at dawn, birds crossing (NO figure)
//   2  «رغم أنف،» an empty lane at sunrise, a closed blue door, pigeons on the wall (neutral)
//   3  «ثم رغم أنف،» the courtyard, empty: the clay water jar dripping, the bench, the palm's shadow (neutral)
//   4  «ثم رغم أنف» close: the closed door of the old man's room, his sandals and his staff by it (neutral)
//   5  «قيل: من؟ يا رسول الله» the lane: the son walks home carrying a jug of water and a bundle of bread (side view, he
//      faces no one); he reaches the blue door and goes in
//   6  the father's room: the old man sits on his mattress; the door opens, the son comes in and kneels before him
//   7  «من أدرك أبويه عند الكبر، أحدهما أو كليهما» close: the son pours water into the cup held in his father's old hands and
//      steadies it with his own; then the father drinks and the son hands him bread
//   8  the courtyard, afternoon: the son walks his father out, holding his arm; they sit together on the bench under the palm
//      and the light goes golden, then red (time passing)
//   9  the room at night, the lamp in its niche: the son spreads a blanket over his father's legs and sits by him, holding
//      his hand (no caption over the son)
//  10  «فلم يدخل الجنة» the house at night, its window lit, no one in the frame; the village under the stars; the hadith
//      page, the source, the brand.
// No mother on screen (no women); «أحدهما أو كليهما» is text only. «فلم يدخل الجنة» is TEXT ONLY: nothing of the unseen. Nobody
// is humiliated, no violence. The three «رغم أنف» lines and «فلم يدخل الجنة» play over places with no one in them. Never the Prophet ﷺ; nothing for
// Allah; no glow, halo or rays around anyone; no light pours from the sky. Faceless adult men only. No text here: every string
// comes from render_data.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX, LO, LOX, LB, LBX;
const A = {}, TOPC = [W / 2, 420];

// ------------------------------------------------------------------ the two men (distinct, consistent looks)
const LK = {
  Fa: { skin: '#b08466', beard: '#f3efe7', robe: '#e8dfcb', robe2: '#6c4a30', cloak: true, wrap: '#f8f4ec', wrapStyle: 'turban', trousers: '#8a7a64' },   // the old father
  Sn: { skin: '#b98a64', beard: '#1c1410', robe: '#3c6e69', wrap: '#f3ecdc', wrapStyle: 'ghutra', trousers: '#28423f' },                                // his son
};
const FA_STAFF = { ...LK.Fa, staff: '#7a5a3a' };
const SN_BUNDLE = { ...LK.Sn, bundle: '#d8c6a0' };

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
// screen point -> local pose units of figure a
function toLocal(a, p) { return [(p[0] - a.sx) / a.s * a.facing, (p[1] - a.sy) / a.s]; }
function poly(x, pts) { x.beginPath(); pts.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); x.closePath(); }

// ------------------------------------------------------------------ the time of day (exteriors)
const P0 = { top: '#3a4a8a', mid: '#a07a9a', low: '#f4a074', hor: '#ffc888', glow: '#ff9a58', glowA: 0, star: 0, tint: '#141a3c', tintA: 0, winA: 0,
  rim: '#ffd8a8', rimA: 0.5, key: '#ffe8cc', keyA: 0.15, amb: '#3a3a60', ambA: 0.08, dir: 1, cw: 0, cn: 0, cloudA: 0.7, grade: '#ffe0c0', gradeA: 0.06, sh: 0.3 };
const T_ = (o) => ({ ...P0, ...o });
const TOD = {
  dawn: T_({ top: '#4a68a6', mid: '#a6a6c8', low: '#f2c6a8', hor: '#ffdcb4', glow: '#ffd0a0', glowA: 0.45, tint: '#6a5a7a', tintA: 0.16, rim: '#ffcfa0', rimA: 0.65, amb: '#6a6a90', ambA: 0.08, cw: 0.8, cloudA: 0.7, dir: -1, grade: '#ffe0d0', gradeA: 0.1, sh: 0.7 }),
  morning: T_({ top: '#3f78c0', mid: '#86b4e0', low: '#d0e4f0', hor: '#eeeedc', glowA: 0, tintA: 0, rim: '#fff2d6', rimA: 0.5, key: '#fff6e6', keyA: 0.2, amb: '#d8e0ff', ambA: 0.04, cloudA: 0.85, dir: -1, gradeA: 0.05, sh: 0.5 }),
  golden: T_({ top: '#3a5aa0', mid: '#ae9eb4', low: '#ffc890', hor: '#ffd8a0', glow: '#ffb060', glowA: 0.4, tint: '#8a5a3a', tintA: 0.08, rim: '#ffb46c', rimA: 0.85, cw: 0.9, dir: 1, grade: '#ffd0a0', gradeA: 0.14, sh: 0.8 }),
  sunset: T_({ top: '#34468a', mid: '#9a7aa0', low: '#f0a07a', hor: '#ffc890', glow: '#ff9a58', glowA: 0.5, tint: '#5a3a5a', tintA: 0.16, winA: 0.25, rim: '#ffb070', rimA: 0.75, dir: 1, cw: 1, cloudA: 0.75, grade: '#ffd0b0', gradeA: 0.12, sh: 0.9 }),
  dusk: T_({ top: '#1e285a', mid: '#54487a', low: '#b8767e', hor: '#ec9c74', glow: '#ff8a50', glowA: 0.36, star: 0.25, tint: '#2a2450', tintA: 0.36, winA: 0.7, rim: '#ffb070', rimA: 0.4, amb: '#2a2a58', ambA: 0.18, cw: 0.6, cn: 0.4, cloudA: 0.6, gradeA: 0.08, sh: 0.2 }),
  night: T_({ top: '#070a22', mid: '#10183a', low: '#20264c', hor: '#2e3056', glowA: 0, star: 1, tint: '#0e1232', tintA: 0.6, winA: 1, rimA: 0.25, amb: '#141a40', ambA: 0.36, cn: 1, cloudA: 0.35, gradeA: 0, sh: 0 }),
};
const TODK = [[0, TOD.dawn], [8.6, TOD.dawn], [11.4, TOD.morning], [32.8, TOD.morning], [33.4, TOD.golden], [36.9, TOD.golden], [38.2, TOD.sunset], [39.2, TOD.dusk], [39.6, TOD.night], [80, TOD.night]];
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
// the village: a band of mud houses among palms, a mosque with a tapered minaret; canvas bottom = the street level
const TOWN = { w: 3600, h: 900, MIN: 2280 };
function paintTown(seed, sc, withMosque, win) {
  const w = TOWN.w, h = TOWN.h, [c, x] = K.mk(w, h);
  x.setTransform(1, 0, 0, 1, 0, h);
  x.fillStyle = '#b49a7c'; x.beginPath(); x.moveTo(0, 0); for (let u = 0; u <= w; u += 24) x.lineTo(u, -420 * sc - 90 * K.fbm1(u / 600, seed, 3)); x.lineTo(w, 0); x.closePath(); x.fill();
  for (let i = 0; i < (sc > 1 ? 7 : 26); i++) palmSil(x, K.rnd(i, seed + 1) * w, -150 * sc, (260 + K.rnd(i, seed + 2) * 180) * sc, (K.rnd(i, seed + 3) - 0.5) * 0.25, '#56704a', i + seed, sc);
  for (const row of [0, 1]) {
    let u = -40 - K.rnd(row, seed + 4) * 100;
    for (let i = 0; u < w; i++) {
      const k = seed * 13 + row * 400 + i, bw = (140 + K.rnd(k, 41) * 190) * sc, bh = (row ? 150 : 250) * sc + K.rnd(k, 42) * 170 * sc, base = row ? 0 : -50 * sc;
      if (withMosque && row === 0 && Math.abs(u + bw / 2 - TOWN.MIN) < 260 * sc) { u += bw; continue; }
      const col = K.mix(K.shade(MUD, (K.rnd(k, 43) - 0.5) * 0.14), '#d8c0a0', row ? 0 : 0.28);
      mudHouse(x, u, base, bw, bh, col, k, win, sc);
      if (row === 1 && K.rnd(k, 44) < (sc > 1 ? 0.16 : 0.36)) palmSil(x, u + bw + 10 * sc, 0, (300 + K.rnd(k, 45) * 120) * sc, (K.rnd(k, 46) - 0.5) * 0.3, '#4a6440', k, sc * 1.1);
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
// a field of palms in front of the village (the oasis), canvas bottom = its foot
function paintGrove(seed) {
  const w = 3600, h = 700, [c, x] = K.mk(w, h);
  x.setTransform(1, 0, 0, 1, 0, h);
  for (let i = 0; i < 16; i++) {
    const bx = (i + 0.2 + K.rnd(i, seed) * 0.6) * w / 16, hh = 170 + K.rnd(i, seed + 1) * 120;
    palmSil(x, bx, -20 - K.rnd(i, seed + 2) * 50, hh, (K.rnd(i, seed + 3) - 0.5) * 0.3, K.shade('#3e5a36', (K.rnd(i, seed + 4) - 0.5) * 0.2), i + seed, 1.55);
  }
  x.fillStyle = '#5a6a3e'; x.beginPath(); x.moveTo(0, 0); for (let u = 0; u <= w; u += 30) x.lineTo(u, -60 - 26 * K.fbm1(u / 300, seed + 7, 3)); x.lineTo(w, 0); x.closePath(); x.fill();
  return c;
}
function paintClouds() {
  const base = K.paintSky({ w: 2160, h: 900, seed: 71, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.25, y1: 0.8, cover: 0.3, col: '#ffffff', lit: '#ffffff', litBottom: 0.7, sx: 700, sy: 60, flat: false } });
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
// the lane: mud walls, the family's blue door (world X 0) with the father's window above it, a neighbour's door, palms over the walls
const LN = { x0: -1300, w: 2600, h: 700, WY: -400 };
function paintLane() {
  const { w, h } = LN, pad = 10, [c, x] = K.mk((w + 2 * pad) * PS, (h + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, h * PS);
  palmSil(x, -LN.x0 + 560, -300, 400, 0.16, '#4e6a42', 3);
  palmSil(x, -LN.x0 - 820, -300, 360, -0.12, '#4a6440', 5);
  palmSil(x, -LN.x0 + 1080, -280, 330, -0.08, '#506c44', 6);
  const segs = [[0, 760, 380], [760, 640, 560], [1400, 420, 300], [1820, 780, 420]];
  for (const [s0, sw, sh] of segs) {
    const col = K.shade(MUD, (K.rnd(s0, 361) - 0.5) * 0.1);
    x.fillStyle = col; x.fillRect(s0, -sh, sw, sh + 6);
    mudTex(x, s0, sw, sh, col, 362 + s0);
    x.fillStyle = K.shade(col, 0.06); x.fillRect(s0 - 3, -sh - 5, sw + 6, 7);
    crenel(x, s0, s0 + sw, -sh - 5, K.shade(col, 0.03), 26);
    x.fillStyle = K.rgba('#000000', 0.1); x.fillRect(s0 + sw - 10, -sh, 10, sh);
    vents(x, s0, s0 + sw, -sh + 18, K.shade(col, -0.45));
  }
  const dx = -LN.x0;
  x.fillStyle = K.shade(MUD, -0.1); x.fillRect(dx - 84, -250, 168, 250);
  x.fillStyle = '#2f6272'; x.fillRect(dx - 66, -228, 132, 228);
  x.strokeStyle = K.rgba('#000000', 0.3); x.lineWidth = 3; x.beginPath(); x.moveTo(dx, -228); x.lineTo(dx, 0); x.stroke();
  for (let r = 0; r < 6; r++) for (let q = 0; q < 4; q++) { x.fillStyle = '#c8a050'; x.beginPath(); x.arc(dx - 52 + q * 34 + (q > 1 ? 8 : 0), -200 + r * 36, 3.4, 0, K.TAU); x.fill(); }
  x.fillStyle = '#d8b46a'; x.beginPath(); x.arc(dx + 22, -118, 8, 0, K.TAU); x.fill(); x.fillStyle = '#6a4a2c'; x.beginPath(); x.arc(dx + 22, -118, 4, 0, K.TAU); x.fill();
  x.fillStyle = '#6a4a2c'; x.fillRect(dx - 96, -262, 192, 14);
  x.fillStyle = K.shade(MUD, 0.05); x.fillRect(dx - 110, -14, 220, 14);
  x.fillStyle = '#3a2618'; x.fillRect(dx - 26, LN.WY, 52, 66);
  x.fillStyle = '#6a4a2c'; x.fillRect(dx - 34, LN.WY - 8, 68, 8); x.fillRect(dx - 34, LN.WY + 66, 68, 6);
  x.strokeStyle = '#6a4a2c'; x.lineWidth = 3; for (let k = 1; k < 4; k++) { x.beginPath(); x.moveTo(dx - 26 + k * 13, LN.WY); x.lineTo(dx - 26 + k * 13, LN.WY + 66); x.stroke(); }
  const nx = dx + 900;
  x.fillStyle = K.shade(MUD, -0.1); x.fillRect(nx - 70, -210, 140, 210); x.fillStyle = '#6a3a2a'; x.fillRect(nx - 56, -192, 112, 192);
  x.fillStyle = '#6a4a2c'; x.fillRect(nx - 80, -220, 160, 12);
  const n2 = dx - 900;
  x.fillStyle = K.shade(MUD, -0.1); x.fillRect(n2 - 64, -200, 128, 200); x.fillStyle = '#5a4a2a'; x.fillRect(n2 - 50, -184, 100, 184);
  x.fillStyle = '#6a4a2c'; x.fillRect(n2 - 74, -210, 148, 12);
  x.fillStyle = K.shade(MUD, -0.15); x.fillRect(0, -18, w, 18);
  return { c, X0: LN.x0 - pad, Y0: FB - h, w: w + 2 * pad, h: h + 6 };
}
// the courtyard: the room's front (its door at world X -380, a lattice window), the lower courtyard wall on the right
const CT = { x0: -1500, w: 3000, h: 900, wh: 440, rh: 600, R0: -820, R1: 180, DOOR: -380, WIN: -40 };
function paintCourt() {
  const { w, h, wh, rh } = CT, pad = 10, [c, x] = K.mk((w + 2 * pad) * PS, (h + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, h * PS);
  const X = (wx) => wx - CT.x0;
  // beyond the wall: neighbours' houses and palms
  palmSil(x, X(820), -wh + 40, 420, 0.1, '#56704a', 7);
  palmSil(x, X(1240), -wh + 30, 360, -0.14, '#5a7448', 8);
  palmSil(x, X(-1300), -wh + 20, 380, 0.12, '#56704a', 9);
  mudHouse(x, X(380), -wh + 40, 420, 200, K.shade(MUD, 0.06), 43, null);
  mudHouse(x, X(-1480), -wh + 40, 360, 240, K.shade(MUD, 0.02), 47, null);
  // the low courtyard wall
  const col = K.shade(MUD, 0.03);
  x.fillStyle = col; x.fillRect(0, -wh, w, wh + 6); mudTex(x, 0, w, wh, col, 381);
  x.fillStyle = K.shade(col, 0.06); x.fillRect(-3, -wh - 5, w + 6, 7); crenel(x, 0, w, -wh - 5, K.shade(col, 0.03), 26);
  vents(x, 0, w, -wh + 18, K.shade(col, -0.45));
  // the room block (taller), slightly projecting
  const r0 = X(CT.R0), r1 = X(CT.R1), rc = K.shade(MUD, -0.02);
  x.fillStyle = K.rgba('#000000', 0.18); x.fillRect(r1, -rh + 20, 18, rh - 20);
  x.fillStyle = rc; x.fillRect(r0, -rh, r1 - r0, rh + 6); mudTex(x, r0, r1 - r0, rh, rc, 391);
  x.fillStyle = K.shade(rc, 0.07); x.fillRect(r0 - 4, -rh - 6, r1 - r0 + 8, 8); crenel(x, r0, r1, -rh - 6, K.shade(rc, 0.04), 26);
  vents(x, r0, r1, -rh + 20, K.shade(rc, -0.45), 15);
  x.fillStyle = K.shade(rc, -0.2); x.fillRect(r1 - 12, -rh, 12, rh);
  // a white plaster band and a wooden spout
  x.fillStyle = K.rgba('#f2e6cc', 0.55); x.fillRect(r0, -rh + 64, r1 - r0, 10);
  x.fillStyle = '#6a4a2c'; x.fillRect(r0 + 120, -rh + 4, 44, 9);
  // the room's door: wooden leaves with studs under a lintel; a step
  const dx = X(CT.DOOR);
  x.fillStyle = K.shade(rc, -0.12); x.fillRect(dx - 92, -318, 184, 318);
  x.fillStyle = '#7a4a2c'; x.fillRect(dx - 75, -300, 150, 300);
  x.strokeStyle = K.rgba('#000000', 0.3); x.lineWidth = 3; x.beginPath(); x.moveTo(dx, -300); x.lineTo(dx, 0); x.stroke();
  for (const yy of [-250, -150, -50]) { x.beginPath(); x.moveTo(dx - 75, yy); x.lineTo(dx + 75, yy); x.stroke(); }
  for (let r = 0; r < 7; r++) for (let q = 0; q < 4; q++) { x.fillStyle = '#c8a050'; x.beginPath(); x.arc(dx - 58 + q * 38 + (q > 1 ? 4 : 0), -276 + r * 40, 3.2, 0, K.TAU); x.fill(); }
  x.fillStyle = '#5a3a22'; x.fillRect(dx - 104, -334, 208, 16);
  x.fillStyle = K.shade(rc, 0.06); x.fillRect(dx - 110, -14, 220, 14);
  // the lattice window
  const wx = X(CT.WIN);
  x.fillStyle = '#3a2618'; x.fillRect(wx - 46, -380, 92, 110);
  x.fillStyle = '#6a4a2c'; x.fillRect(wx - 54, -390, 108, 10); x.fillRect(wx - 54, -270, 108, 8);
  x.strokeStyle = '#8a6440'; x.lineWidth = 4; for (let k = -2; k <= 2; k++) { x.beginPath(); x.moveTo(wx + k * 18, -380); x.lineTo(wx + k * 18, -270); x.stroke(); } x.beginPath(); x.moveTo(wx - 46, -325); x.lineTo(wx + 46, -325); x.stroke();
  // a little wall niche with a pot by the door
  x.fillStyle = K.shade(rc, -0.3); x.beginPath(); x.moveTo(dx + 160, -150); x.lineTo(dx + 160, -200); x.lineTo(dx + 182, -224); x.lineTo(dx + 204, -200); x.lineTo(dx + 204, -150); x.closePath(); x.fill();
  x.fillStyle = '#a8683e'; x.beginPath(); x.ellipse(dx + 182, -166, 12, 14, 0, 0, K.TAU); x.fill();
  // a palm-wood ladder up to the roof, pots of basil along the wall's foot
  const lx = X(CT.R0 - 260);
  x.strokeStyle = '#7a5a3a'; x.lineWidth = 12; x.lineCap = 'round';
  for (const o of [0, 70]) { x.beginPath(); x.moveTo(lx + o, -4); x.lineTo(lx + o + 60, -wh - 30); x.stroke(); }
  x.lineWidth = 8; for (let k = 1; k < 9; k++) { const f = k / 9; x.beginPath(); x.moveTo(lx + f * 60, -4 - f * (wh + 26)); x.lineTo(lx + 70 + f * 60, -4 - f * (wh + 26)); x.stroke(); }
  for (const [px, ps] of [[X(-700), 1], [X(-640), 0.8], [X(-560), 0.9]]) {
    x.fillStyle = '#a8683e'; x.beginPath(); x.moveTo(px - 22 * ps, -50 * ps); x.lineTo(px + 22 * ps, -50 * ps); x.lineTo(px + 16 * ps, 0); x.lineTo(px - 16 * ps, 0); x.closePath(); x.fill();
    for (let i = 0; i < 26; i++) { x.fillStyle = K.shade('#4e8a3a', (K.rnd(i + px, 351) - 0.5) * 0.3); x.beginPath(); x.ellipse(px + (K.rnd(i + px, 352) - 0.5) * 50 * ps, -58 * ps - K.rnd(i + px, 353) * 40 * ps, 8 * ps, 5 * ps, K.rnd(i, 354) * 3, 0, K.TAU); x.fill(); }
  }
  x.fillStyle = K.shade(col, -0.15); x.fillRect(0, -16, w, 16);
  return { c, X0: CT.x0 - pad, Y0: FB - h, w: w + 2 * pad, h: h + 6 };
}
// the courtyard's palm (a near tree, painted once): trunk with leaf scars and a crown of fronds
function paintPalm() {
  const [c, x] = K.mk(1100, 1500);
  x.translate(550, 1500);
  const pts = []; for (let k = 0; k <= 30; k++) { const u = k / 30; pts.push([90 * u * u - 20 * Math.sin(u * 3), -1180 * u]); }
  for (let k = 0; k < 30; k++) {
    const [ax, ay] = pts[k], [bx, by] = pts[k + 1], wd = 54 - 18 * (k / 30);
    x.fillStyle = K.shade('#7a5e40', (k % 2) * 0.06 - 0.04); x.beginPath(); x.moveTo(ax - wd / 2, ay); x.lineTo(bx - wd / 2, by - 2); x.lineTo(bx + wd / 2, by - 2); x.lineTo(ax + wd / 2, ay); x.closePath(); x.fill();
    x.strokeStyle = K.rgba('#3a2a1a', 0.45); x.lineWidth = 3; x.beginPath(); x.moveTo(ax - wd / 2, ay - 6); x.quadraticCurveTo(ax, ay + 4, ax + wd / 2, ay - 6); x.stroke();
  }
  x.fillStyle = K.rgba('#000000', 0.16); for (let k = 0; k < 30; k++) { const [ax, ay] = pts[k], [bx, by] = pts[k + 1], wd = 54 - 18 * (k / 30); x.beginPath(); x.moveTo(ax + wd * 0.15, ay); x.lineTo(bx + wd * 0.15, by - 2); x.lineTo(bx + wd / 2, by - 2); x.lineTo(ax + wd / 2, ay); x.closePath(); x.fill(); }
  const [tx, ty] = pts[30];
  // dates hanging under the crown
  for (let k = 0; k < 3; k++) { const hx = tx - 40 + k * 40, hy = ty + 40; x.fillStyle = '#b8742c'; for (let j = 0; j < 14; j++) { x.beginPath(); x.ellipse(hx + (K.rnd(j + k * 20, 61) - 0.5) * 36, hy + K.rnd(j + k * 20, 62) * 60, 6, 8, 0, 0, K.TAU); x.fill(); } }
  for (let k = 0; k < 16; k++) {
    const a = -Math.PI / 2 + (k / 15 - 0.5) * 3.9 + (K.rnd(k, 63) - 0.5) * 0.15, L = 300 + (k % 3) * 60 + K.rnd(k, 64) * 60;
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.55 + L * 0.4;
    const col = K.shade('#4e6e3e', (K.rnd(k, 65) - 0.5) * 0.25);
    x.strokeStyle = K.shade(col, -0.2); x.lineWidth = 6; x.beginPath(); x.moveTo(tx, ty); x.quadraticCurveTo(tx + Math.cos(a) * L * 0.6, ty + Math.sin(a) * L * 0.6 - 40, ex, ey); x.stroke();
    // leaflets along the rib
    for (let j = 2; j < 22; j++) {
      const u = j / 22, mx = (1 - u) * (1 - u) * tx + 2 * u * (1 - u) * (tx + Math.cos(a) * L * 0.6) + u * u * ex, my = (1 - u) * (1 - u) * ty + 2 * u * (1 - u) * (ty + Math.sin(a) * L * 0.6 - 40) + u * u * ey;
      const ll = 70 * Math.sin(Math.PI * Math.min(1, u * 1.15)) + 10, ang = a + Math.PI / 2;
      x.strokeStyle = col; x.lineWidth = 7; x.lineCap = 'round';
      for (const s of [-1, 1]) { x.beginPath(); x.moveTo(mx, my); x.lineTo(mx + Math.cos(ang + s * 0.5) * ll * s * 0.9, my + Math.sin(ang + s * 0.5) * ll * 0.5 + ll * 0.45); x.stroke(); }
    }
  }
  return c;
}
// the father's room: plastered mud wall, palm-trunk beams, a niche for the lamp, a shelf; the door (world X -420) and the
// window (world X 380) are cut out (what is behind them is drawn per frame)
const RM = { x0: -1000, w: 2000, h: 800, wh: 720, DOOR: -420, DW: 150, DH: 300, WIN: 380, WW: 120, WH: 140, WY: -470, NICHE: -150 };
function paintRoom() {
  const { w, h, wh } = RM, pad = 10, [c, x] = K.mk((w + 2 * pad) * PS, (h + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, h * PS);
  const X = (wx) => wx - RM.x0, col = '#c8a078';
  const g = x.createLinearGradient(0, -wh, 0, 0); g.addColorStop(0, K.shade(col, -0.16)); g.addColorStop(1, K.shade(col, 0.04));
  x.fillStyle = g; x.fillRect(0, -wh, w, wh + 6); mudTex(x, 0, w, wh, col, 411, 200);
  // the dado (a darker band at the foot of the wall) and a red-ochre line
  x.fillStyle = K.shade(col, -0.22); x.fillRect(0, -120, w, 120); x.fillStyle = '#8a3a2a'; x.fillRect(0, -126, w, 6);
  // ceiling beams (palm trunks seen end-on) and the reed ceiling above
  x.fillStyle = '#4a3020'; x.fillRect(0, -h, w, h - wh + 10);
  x.strokeStyle = K.rgba('#2a1a10', 0.5); x.lineWidth = 3; for (let u = 6; u < w; u += 14) { x.beginPath(); x.moveTo(u, -h); x.lineTo(u + 4, -wh + 6); x.stroke(); }
  for (let u = 60; u < w; u += 150) { x.fillStyle = '#5e4028'; x.beginPath(); x.ellipse(u, -wh + 4, 26, 18, 0, 0, K.TAU); x.fill(); x.strokeStyle = K.rgba('#2a1a10', 0.5); x.lineWidth = 2; x.beginPath(); x.ellipse(u, -wh + 4, 14, 9, 0, 0, K.TAU); x.stroke(); }
  // the door frame and lintel
  const dx = X(RM.DOOR);
  x.fillStyle = '#5a3a22'; x.fillRect(dx - RM.DW / 2 - 16, -RM.DH - 22, RM.DW + 32, 22); x.fillRect(dx - RM.DW / 2 - 12, -RM.DH, 12, RM.DH); x.fillRect(dx + RM.DW / 2, -RM.DH, 12, RM.DH);
  // the window frame
  const wx = X(RM.WIN);
  x.fillStyle = '#5a3a22'; x.fillRect(wx - RM.WW / 2 - 12, RM.WY - 12, RM.WW + 24, RM.WH + 24);
  x.fillStyle = K.shade(col, 0.1); x.fillRect(wx - RM.WW / 2 - 20, RM.WY + RM.WH + 12, RM.WW + 40, 10);
  // the lamp niche (pointed) with a soot mark above it
  const nx = X(RM.NICHE);
  x.fillStyle = K.rgba('#2a1a10', 0.18); x.beginPath(); x.ellipse(nx, -440, 34, 50, 0, 0, K.TAU); x.fill();
  x.fillStyle = K.shade(col, -0.42); poly(x, [[nx - 42, -300], [nx - 42, -372], [nx, -410], [nx + 42, -372], [nx + 42, -300]]); x.fill();
  x.fillStyle = K.shade(col, 0.08); x.fillRect(nx - 50, -302, 100, 8);
  // a shelf with jars and a bowl; a hanging leather bag and a fan of palm leaf
  x.fillStyle = '#6a4a2c'; x.fillRect(X(40), -520, 240, 8);
  for (let k = 0; k < 4; k++) { const jx = X(70) + k * 56, jh = 36 + (k % 2) * 12; x.fillStyle = K.shade('#a8683e', (k % 3) * 0.06 - 0.1); x.beginPath(); x.ellipse(jx, -520 - jh * 0.45, 18, jh * 0.5, 0, 0, K.TAU); x.fill(); x.fillRect(jx - 7, -520 - jh - 6, 14, 10); }
  x.fillStyle = '#7a5a3a'; x.beginPath(); x.ellipse(X(640), -300, 34, 46, 0, 0, K.TAU); x.fill(); x.strokeStyle = '#4a3020'; x.lineWidth = 3; x.beginPath(); x.moveTo(X(640), -346); x.lineTo(X(640), -390); x.stroke();
  x.fillStyle = '#c8a060'; x.beginPath(); x.moveTo(X(-620), -330); x.lineTo(X(-660), -420); x.quadraticCurveTo(X(-620), -450, X(-580), -420); x.closePath(); x.fill(); x.strokeStyle = '#8a6a3a'; x.lineWidth = 4; x.beginPath(); x.moveTo(X(-620), -330); x.lineTo(X(-620), -290); x.stroke();
  // cut the door and the window out
  x.globalCompositeOperation = 'destination-out'; x.fillStyle = '#000';
  x.fillRect(dx - RM.DW / 2, -RM.DH, RM.DW, RM.DH + 7);
  x.fillRect(wx - RM.WW / 2, RM.WY, RM.WW, RM.WH);
  x.globalCompositeOperation = 'source-over';
  // the window lattice (over the hole)
  x.strokeStyle = '#6a4a2c'; x.lineWidth = 6; for (let k = -1; k <= 1; k++) { x.beginPath(); x.moveTo(wx + k * 30, RM.WY); x.lineTo(wx + k * 30, RM.WY + RM.WH); x.stroke(); } x.beginPath(); x.moveTo(wx - RM.WW / 2, RM.WY + RM.WH / 2); x.lineTo(wx + RM.WW / 2, RM.WY + RM.WH / 2); x.stroke();
  return { c, X0: RM.x0 - pad, Y0: FB - h, w: w + 2 * pad, h: h + 6 };
}
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H); [LO, LOX] = K.mk(W / 2, H / 2); [LB, LBX] = K.mk(W, H);
  A.clouds = paintClouds();
  A.win = []; A.winN = [];
  A.town = paintTown(11, 1, true, A.win);
  A.townN = paintTown(23, 1.5, false, A.winN);
  A.grove = paintGrove(31);
  A.sand = paintClay('#cdb08a');
  A.earth = paintClay('#c4a47c', 331);
  A.floor = paintClay('#8a6446', 361);
  A.lane = paintLane();
  A.court = paintCourt();
  A.palm = paintPalm();
  A.room = paintRoom();
}

// ------------------------------------------------------------------ sky, village, lights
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
function winLit(k, t) { const on = 38.6 + K.rnd(k, 51) * 4.5; return K.rnd(k, 53) < 0.62 ? K.sstep(on, on + 0.4, t) : 0; }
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
// place a man (sets sx, sy, s without drawing) so that others can reach for him
function place(cam, a) { const [x, y, z] = K.proj(cam, a.X, a.Y, 1); a.sx = x; a.sy = y; a.s = MH * z * (a.sc || 1); return a; }
function layer(list) { list.sort((p, q) => p.Y - q.Y); for (const it of list) it.f(); }
function finish(ctx, t, P) {
  if (P.gradeA > 0.005) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.gradeA; ctx.fillStyle = P.grade; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  K.motes(ctx, t, { n: 14, y0: 500, y1: 1750, col: '#fff0d8', a: 0.14 * (1 - P.cn * 0.6), r: [1.2, 2.6], rise: 5, seed: 81 });
}
// a flight of birds (dark silhouettes) crossing between t0 and t0 + dur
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
// a small bird on the ground / a wall (side view); flap 0 = folded
function bird(ctx, x, y, s, flap, f = 1, col = '#e8e6e2') {
  ctx.save(); ctx.translate(x, y); ctx.scale(f, 1);
  ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, 0, 9 * s, 4.5 * s, -0.1, 0, K.TAU); ctx.fill();
  ctx.beginPath(); ctx.arc(8 * s, -3 * s, 3.2 * s, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.shade(col, -0.25);
  ctx.beginPath(); ctx.moveTo(-2 * s, -1 * s); ctx.quadraticCurveTo(-6 * s, -14 * s * flap, -14 * s, -16 * s * flap); ctx.quadraticCurveTo(-8 * s, -4 * s, 3 * s, 0); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-8 * s, 0); ctx.lineTo(-15 * s, -2 * s); ctx.lineTo(-15 * s, 2 * s); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// the clay lamp: body, spout, flame and its light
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
// a clay water jug held by its handle at (x, y): s = its height in px, ang = tilt (positive: the mouth tips forward, +x)
function jug(ctx, x, y, s, ang = 0, f = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(f, 1); ctx.rotate(ang);
  const c = '#a8683e', d = K.shade(c, -0.25);
  // the handle loop from the grip to the body
  ctx.strokeStyle = d; ctx.lineWidth = 0.07 * s; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0.02 * s, -0.02 * s); ctx.quadraticCurveTo(0.02 * s, 0.3 * s, 0.2 * s, 0.36 * s); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0.02 * s, -0.02 * s); ctx.quadraticCurveTo(0.1 * s, -0.1 * s, 0.24 * s, -0.04 * s); ctx.stroke();
  // body, neck, lip
  const g = ctx.createLinearGradient(0.1 * s, 0, 0.62 * s, 0); g.addColorStop(0, K.shade(c, 0.12)); g.addColorStop(1, d);
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0.38 * s, 0.5 * s, 0.24 * s, 0.3 * s, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(0.28 * s, 0.24 * s); ctx.lineTo(0.3 * s, -0.04 * s); ctx.lineTo(0.48 * s, -0.04 * s); ctx.lineTo(0.5 * s, 0.24 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.shade(c, 0.1); ctx.beginPath(); ctx.ellipse(0.4 * s, -0.05 * s, 0.11 * s, 0.035 * s, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#5a3a22'; ctx.beginPath(); ctx.ellipse(0.4 * s, -0.05 * s, 0.075 * s, 0.02 * s, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.rgba('#f0d8b0', 0.35); ctx.lineWidth = 0.015 * s; ctx.beginPath(); ctx.ellipse(0.38 * s, 0.42 * s, 0.22 * s, 0.05 * s, 0, 0, Math.PI); ctx.stroke();
  ctx.restore();
}
// the jug's mouth in screen space (same params as jug)
function jugMouth(x, y, s, ang, f = 1) { const lx = 0.5 * s, ly = -0.05 * s, c = Math.cos(ang), sn = Math.sin(ang); return [x + f * (lx * c - ly * sn), y + lx * sn + ly * c]; }
// a clay cup (bowl) with water: rim centre (x, y), r = rim radius
function cup(ctx, x, y, r, fill = 0) {
  const c = '#9a5a34';
  ctx.fillStyle = K.shade(c, -0.15); ctx.beginPath(); ctx.ellipse(x, y + r * 0.84, r * 0.4, r * 0.1, 0, 0, K.TAU); ctx.fill();
  const g = ctx.createLinearGradient(x - r, 0, x + r, 0); g.addColorStop(0, K.shade(c, 0.15)); g.addColorStop(1, K.shade(c, -0.25));
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - r, y); ctx.bezierCurveTo(x - r, y + r * 0.7, x - r * 0.45, y + r * 0.86, x, y + r * 0.86); ctx.bezierCurveTo(x + r * 0.45, y + r * 0.86, x + r, y + r * 0.7, x + r, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#4a2a18'; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.26, 0, 0, K.TAU); ctx.fill();
  if (fill > 0.02) { ctx.fillStyle = K.mix('#5a7a8a', '#9ac4d4', 0.5); ctx.beginPath(); ctx.ellipse(x, y + r * 0.3 * (1 - fill), r * (0.6 + 0.36 * fill), r * 0.2 * (0.6 + 0.4 * fill), 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = K.rgba('#ffffff', 0.4); ctx.beginPath(); ctx.ellipse(x - r * 0.2, y + r * 0.3 * (1 - fill) - r * 0.04, r * 0.25, r * 0.04, 0, 0, K.TAU); ctx.fill(); }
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

// ------------------------------------------------------------------ the village from above (no figure)
function townWide(ctx, t, v) {
  const cam = cl(v.x, v.z, v.sy), P = todAt(v.tod ?? t);
  sky(ctx, cam, t, P);
  if (v.moon) K.moon(ctx, v.moon[0], v.moon[1], 30, 1, { phase: 0.28, side: 1 });
  if (v.birds) birds(ctx, t, v.birds[0], v.birds[1], 7, v.birds[2], -1, '#2a2030', 1.1);
  lit(ctx, P, (c) => {
    townLayer(c, cam, A.town, -1700, -100, 0.42);
    K.drawLayer(c, cam, { variants: [A.grove], p: 0.7, x0: -2200, y0: FB + 140 - A.grove.height }, 0);
    townLayer(c, cam, A.townN, -2500, -720, 0.9);
  });
  winLights(ctx, cam, A.win, -1700, -100, 0.42, t, P, A.town);
  winLights(ctx, cam, A.winN, -2500, -720, 0.9, t, P, A.townN);
  finish(ctx, t, P);
}

// ------------------------------------------------------------------ the lane (world X 0 = the family's door)
// pigeons resting on the wall top; they hop and preen
function wallBirds(ctx, cam, t, off = 1e9) {
  const spots = [[-900, -385, 1], [-850, -385, -1], [-300, -565, 1], [-240, -565, 1], [300, -305, -1]];
  spots.forEach(([X, Yw, f], k) => {
    const [x, y, z] = K.proj(cam, X, FB + Yw - 6, 1), u = t - off - k * 0.12;
    if (u > 0) { const a = u * 1.3 + k; bird(ctx, x + u * 260 * z * (k % 2 ? 1 : -0.6), y - u * 300 * z - Math.sin(a) * 20 * z, 1.5 * z, Math.sin(t * 14 + k * 2), f, '#cfcac4'); return; }
    const peck = Math.max(0, Math.sin(t * 2.2 + k * 1.9)) ** 8;
    ctx.save(); ctx.translate(x + Math.sin(t * 0.5 + k) * 4 * z, y); ctx.rotate(0.3 * peck * f); bird(ctx, 0, 0, 1.5 * z, 0.08, f, k % 2 ? '#cfcac4' : '#9a9aa4'); ctx.restore();
  });
}
function laneSet(ctx, cam, t, a, o = {}) {
  const P = todAt(t);
  sky(ctx, cam, t, P);
  if (o.moon) { const [mx, my] = K.proj(cam, 520, -900, 0.2); K.moon(ctx, mx, my, 28, 1, { phase: 0.28, side: 1 }); }
  lit(ctx, P, (c) => {
    townLayer(c, cam, A.town, -1400, 120, 0.45);
    ground(c, cam, A.sand);
    sprite(c, cam, A.lane);
  });
  winLights(ctx, cam, A.win, -1400, 120, 0.45, t, P, A.town);
  // the father's window above the door
  const wl = o.window ?? 0;
  if (wl > 0.01) {
    const [x, y, z] = K.proj(cam, -26, FB + LN.WY, 1), fl = 0.9 + 0.08 * Math.sin(t * 6.3);
    ctx.save(); ctx.globalAlpha = wl * fl; ctx.fillStyle = '#ffc874'; ctx.fillRect(x, y, 52 * z, 66 * z); ctx.restore();
    ctx.strokeStyle = '#3a2618'; ctx.lineWidth = 3 * z; for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(x + k * 13 * z, y); ctx.lineTo(x + k * 13 * z, y + 66 * z); ctx.stroke(); }
    K.glow(ctx, x + 26 * z, y + 33 * z, 150 * z, '#ffa850', 0.4 * wl * fl);
  }
  if (o.doorOpen > 0.01) { const [x, y, z] = K.proj(cam, -66, FB - 228, 1); ctx.fillStyle = K.rgba('#120a06', 0.92 * o.doorOpen); ctx.fillRect(x, y, 132 * z * o.doorOpen, 228 * z); }
  if (o.birds !== false) wallBirds(ctx, cam, t, o.birdsOff ?? 1e9);
  if (a) { drawMan(ctx, cam, a, lightOf(P), P); if (a.jug && a.sx) { const h = handScr(a, 1); jug(ctx, h[0] - 4 * cam.z, h[1] - 2 * cam.z, 0.2 * a.s, 0.05 * Math.sin(t * 6), a.facing); } }
  finish(ctx, t, P);
}
// the son walks home along the lane with the jug and a bundle of bread on his back, and goes in at the blue door
const S5T = { t0: 17.2, X0: -760, v: 168, tIn: 21.75 };
function stateHome(t) {
  const a = { who: 'Sn', look: SN_BUNDLE, X: S5T.X0, Y: GY + 10, facing: 1, sc: 1, jug: true };
  const d = Math.max(0, Math.min(t, S5T.tIn) - S5T.t0) * S5T.v;
  a.X = S5T.X0 + d;
  const w = K.walkPose(d / MH, { lean: 0.05 }); w.hands = [w.hands[0], [0.1, -0.47 + 0.01 * Math.sin(d / 40)]];
  a.pose = w;
  if (t > S5T.tIn) {
    // he turns to the door, it opens, he goes in
    const u = io(t, S5T.tIn + 0.15, S5T.tIn + 1.0);
    a.X = K.lerp(a.X, 0, u); a.Y = K.lerp(GY + 10, FB + 8, u); a.sc = K.lerp(1, 0.95, u);
    const w2 = K.walkPose((d + 120 * u) / MH, { lean: 0.04 }); w2.hands = [w2.hands[0], [0.1, -0.47]]; a.pose = w2;
    a.alpha = 1 - K.sstep(0.55, 1, u);
  }
  return a;
}

// ------------------------------------------------------------------ the courtyard (world X 0 = between the door and the bench)
const BN = { X0: 120, X1: 700, YF: FB + 66, H: 62 };
function bench(ctx, cam, t) {
  const p = (X, Y, hh = 0) => { const [x, y, z] = K.proj(cam, X, Y, 1); return [x, y - hh * z]; }, z = cam.z;
  const a = p(BN.X0, BN.YF, BN.H), b = p(BN.X1, BN.YF, BN.H), c = p(BN.X1, BN.YF), d = p(BN.X0, BN.YF), a2 = p(BN.X0, FB, BN.H), b2 = p(BN.X1, FB, BN.H);
  ctx.save(); ctx.globalAlpha = 0.3; ctx.drawImage(K.glowSprite('#000000'), d[0] - 20 * z, d[1] - 10 * z, c[0] - d[0] + 40 * z, 22 * z); ctx.restore();
  ctx.fillStyle = K.shade(MUD, 0.08); poly(ctx, [a2, b2, b, a]); ctx.fill();
  ctx.fillStyle = K.shade(MUD, -0.12); poly(ctx, [a, b, c, d]); ctx.fill();
  ctx.fillStyle = K.rgba('#ffffff', 0.18); ctx.fillRect(a[0], a[1], b[0] - a[0], 3 * z);
  // the rug over the top, its fringe hanging down the front
  const r0 = p(BN.X0 + 30, BN.YF - 4, BN.H), r1 = p(BN.X1 - 30, BN.YF - 4, BN.H), r2 = p(BN.X0 + 30, FB + 6, BN.H), r3 = p(BN.X1 - 30, FB + 6, BN.H);
  ctx.fillStyle = '#8a2e28'; poly(ctx, [r2, r3, r1, r0]); ctx.fill();
  ctx.fillStyle = '#8a2e28'; ctx.fillRect(r0[0], r0[1], r1[0] - r0[0], 26 * z);
  ctx.fillStyle = '#d8b46a'; ctx.fillRect(r0[0], r0[1] + 6 * z, r1[0] - r0[0], 3 * z); ctx.fillRect(r0[0], r0[1] + 18 * z, r1[0] - r0[0], 3 * z);
  ctx.fillStyle = '#c84a38'; for (let u = r0[0] + 14 * z; u < r1[0] - 10 * z; u += 34 * z) poly(ctx, [[u, r0[1] + 10 * z], [u + 7 * z, r0[1] + 14 * z], [u, r0[1] + 18 * z], [u - 7 * z, r0[1] + 14 * z]]), ctx.fill();
  // cushions against the wall
  for (let k = 0; k < 3; k++) { const q = p(BN.X0 + 90 + k * 190, FB + 10, BN.H); ctx.fillStyle = k % 2 ? '#6a3a5a' : '#2f5a6a'; ctx.beginPath(); ctx.roundRect(q[0] - 70 * z, q[1] - 64 * z, 140 * z, 64 * z, 18 * z); ctx.fill(); ctx.fillStyle = K.rgba('#d8b46a', 0.8); ctx.fillRect(q[0] - 62 * z, q[1] - 36 * z, 124 * z, 3 * z); }
}
// the big porous water jar on its wooden stand; drops fall into the bowl below
function waterJar(ctx, cam, t, X, Y) {
  const [x, y, z] = K.proj(cam, X, Y, 1);
  ctx.save(); ctx.globalAlpha = 0.3; ctx.drawImage(K.glowSprite('#000000'), x - 70 * z, y - 10 * z, 140 * z, 22 * z); ctx.restore();
  ctx.strokeStyle = '#6a4a2c'; ctx.lineWidth = 9 * z; ctx.lineCap = 'round';
  for (const [a, b] of [[-56, -30], [56, 30], [0, 0]]) { ctx.beginPath(); ctx.moveTo(x + a * z, y); ctx.lineTo(x + b * z, y - 170 * z); ctx.stroke(); }
  ctx.fillStyle = '#6a4a2c'; ctx.fillRect(x - 60 * z, y - 176 * z, 120 * z, 10 * z);
  // the bowl under the jar
  ctx.fillStyle = '#8a5230'; ctx.beginPath(); ctx.ellipse(x, y - 34 * z, 38 * z, 10 * z, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#6a9ab0'; ctx.beginPath(); ctx.ellipse(x, y - 36 * z, 30 * z, 6 * z, 0, 0, K.TAU); ctx.fill();
  const rp = (t * 0.9) % 1; ctx.strokeStyle = K.rgba('#ffffff', 0.5 * (1 - rp)); ctx.lineWidth = 1.4 * z; ctx.beginPath(); ctx.ellipse(x, y - 36 * z, 6 * z + 22 * z * rp, 1.5 * z + 4 * z * rp, 0, 0, K.TAU); ctx.stroke();
  // the jar (wet patch darker at the bottom)
  const g = ctx.createLinearGradient(x - 70 * z, 0, x + 70 * z, 0); g.addColorStop(0, '#c89a6a'); g.addColorStop(1, '#8a5a36');
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y - 250 * z, 70 * z, 96 * z, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.rgba('#5a3418', 0.3); ctx.beginPath(); ctx.ellipse(x, y - 196 * z, 46 * z, 30 * z, 0, 0, Math.PI); ctx.fill();
  ctx.fillStyle = '#a87650'; ctx.fillRect(x - 28 * z, y - 362 * z, 56 * z, 22 * z);
  ctx.fillStyle = '#c8a07a'; ctx.beginPath(); ctx.ellipse(x, y - 362 * z, 34 * z, 8 * z, 0, 0, K.TAU); ctx.fill();
  // the cup on the lid
  cup(ctx, x + 4 * z, y - 382 * z, 16 * z, 0);
  // drops
  for (let k = 0; k < 2; k++) { const ph = (t * 1.1 + k * 0.5) % 1; ctx.fillStyle = K.rgba('#dff0ff', 0.85 * (1 - ph * 0.3)); ctx.beginPath(); ctx.ellipse(x + 2 * z, K.lerp(y - 156 * z, y - 40 * z, ph * ph), 2.6 * z, 3.6 * z, 0, 0, K.TAU); ctx.fill(); }
}
function palmTree(ctx, cam, t, X, Y, sc) {
  const c = A.palm, [x, y, z] = K.proj(cam, X, Y, 1), w = c.width * sc * z, h = c.height * sc * z;
  if (x + w < -40 || x - w > W + 40) return;
  ctx.save(); ctx.globalAlpha = 0.28; ctx.drawImage(K.glowSprite('#000000'), x - 50 * z, y - 10 * z, 100 * z, 20 * z); ctx.restore();
  ctx.save(); ctx.translate(x, y); ctx.rotate(0.008 * Math.sin(t * 0.8)); ctx.drawImage(c, -w / 2, -h, w, h); ctx.restore();
}
// the shadow of the palm's fronds swaying on the wall (a soft dark pattern)
function frondShadow(ctx, cam, t, X, P) {
  if (P.sh < 0.1) return;
  const [x, y, z] = K.proj(cam, X, FB - 250, 1);
  ctx.save(); ctx.globalAlpha = 0.14 * Math.min(1, P.sh); ctx.fillStyle = '#2a1a10';
  for (let k = 0; k < 9; k++) {
    const a = -1.3 + k * 0.33 + 0.05 * Math.sin(t * 0.9 + k), L = (200 + (k % 3) * 50) * z;
    ctx.save(); ctx.translate(x + P.dir * -60 * z, y); ctx.rotate(a); ctx.beginPath(); ctx.ellipse(L * 0.5, 0, L * 0.5, 16 * z, 0, 0, K.TAU); ctx.fill(); ctx.restore();
  }
  ctx.restore();
}
function sandals(ctx, cam, X, Y) {
  const [x, y, z] = K.proj(cam, X, Y, 1);
  for (const [dx, r] of [[-12, 0.12], [12, -0.1]]) { ctx.fillStyle = '#5a3a24'; ctx.beginPath(); ctx.ellipse(x + dx * z, y, 9 * z, 22 * z, r, 0, K.TAU); ctx.fill(); ctx.strokeStyle = '#8a5a34'; ctx.lineWidth = 3 * z; ctx.beginPath(); ctx.moveTo(x + dx * z - 7 * z, y - 6 * z); ctx.lineTo(x + dx * z + 7 * z, y - 9 * z); ctx.stroke(); }
}
function staffLean(ctx, cam, X) {
  const [x0, y0, z] = K.proj(cam, X, FB + 6, 1), [x1, y1] = K.proj(cam, X + 34, FB - 330, 1);
  ctx.strokeStyle = '#7a5a3a'; ctx.lineWidth = 7 * z; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
  ctx.strokeStyle = K.rgba('#ffe0b0', 0.3); ctx.lineWidth = 2 * z; ctx.beginPath(); ctx.moveTo(x0 - 2 * z, y0); ctx.lineTo(x1 - 2 * z, y1); ctx.stroke();
}
// sparrows hopping and pecking on the courtyard floor
function sparrows(ctx, cam, t) {
  for (let k = 0; k < 4; k++) {
    const hop = Math.floor(t * 0.8 + k * 0.37), ph = t * 0.8 + k * 0.37 - hop, X = -160 + k * 90 + 30 * Math.sin(hop * 1.7 + k), jump = ph < 0.15 ? Math.sin(Math.PI * ph / 0.15) : 0;
    const [x, y, z] = K.proj(cam, X, GY + 90 + k * 18, 1), peck = ph > 0.3 ? Math.max(0, Math.sin(ph * 14)) ** 6 : 0;
    ctx.save(); ctx.translate(x, y - 6 * z - jump * 16 * z); ctx.rotate(0.4 * peck); bird(ctx, 0, 0, 1.1 * z, jump * 0.6, (hop + k) % 2 ? 1 : -1, '#8a6a4a'); ctx.restore();
  }
}
function courtSet(ctx, cam, t, o = {}) {
  const P = todAt(o.tod ?? t);
  sky(ctx, cam, t, P);
  if (o.birdsHome) birds(ctx, t, o.birdsHome[0], o.birdsHome[1], 6, o.birdsHome[2], -1, '#2a2030', 1.0);
  lit(ctx, P, (c) => {
    townLayer(c, cam, A.town, -1900, 360, 0.5);
    ground(c, cam, A.earth);
    sprite(c, cam, A.court);
  });
  const L = lightOf(P);
  // the room's door open (a dark doorway) while the two come out
  if (o.doorOpen > 0.01) { const [x, y, z] = K.proj(cam, CT.DOOR - 75, FB - 300, 1); ctx.fillStyle = K.rgba('#140c08', 0.92 * o.doorOpen); ctx.fillRect(x, y, 150 * z * o.doorOpen, 300 * z); }
  const list = [];
  list.push({ Y: FB + 66, f: () => bench(ctx, cam, t) });
  list.push({ Y: FB + 40, f: () => waterJar(ctx, cam, t, -800, FB + 40) });
  if (o.sandals !== false) list.push({ Y: FB + 14, f: () => sandals(ctx, cam, CT.DOOR - 40, FB + 16) });
  if (o.staff !== false) list.push({ Y: FB + 6, f: () => staffLean(ctx, cam, CT.DOOR + 100) });
  list.push({ Y: FB + 150, f: () => palmTree(ctx, cam, t, 860, FB + 150, 1.0) });
  if (o.sparrows) list.push({ Y: GY + 80, f: () => sparrows(ctx, cam, t) });
  for (const it of o.items || []) list.push(it(ctx, cam, L, P));
  layer(list);
  finish(ctx, t, P);
}
// the walk out (32.8-36.4): the son holds his father's arm; slow steps; the father leans on his staff
const WK = { t0: 32.8, X0: -330, v: 74 };
function walkPair(t) {
  const d = Math.max(0, t - WK.t0) * WK.v;
  const Fa = { who: 'Fa', look: FA_STAFF, X: WK.X0 + d, Y: GY - 8, facing: 1, sc: 0.95 };
  Fa.pose = K.walkPose(d / (MH * 0.95), { stride: 0.36, lean: 0.14, staff: true, swing: 0.15, lift: 0.035 });
  Fa.pose.headTilt += 0.08 + 0.03 * Math.sin(t * 0.7);
  const Sn = { who: 'Sn', look: LK.Sn, X: WK.X0 + d - 74, Y: GY + 40, facing: 1, sc: 1 };
  Sn.pose = K.walkPose(d / MH, { stride: 0.36, lean: 0.03, swing: 0.2, lift: 0.04 });
  Sn.pose.headTilt = -0.06 + 0.06 * Math.sin(t * 0.6);   // he looks at his father
  return [Fa, Sn];
}
function walkItems(t) {
  return [(ctx, cam, L) => {
    const [Fa, Sn] = walkPair(t);
    return { Y: Fa.Y, f: () => {
      drawMan(ctx, cam, Fa, L, todAt(t));
      // the son's far hand under his father's near elbow, his near hand on his father's forearm
      place(cam, Sn);
      const el = [Fa.sx + 0.045 * Fa.s, Fa.sy - 0.63 * Fa.s], fa = [Fa.sx + 0.11 * Fa.s, Fa.sy - 0.56 * Fa.s];
      Sn.pose.hands = [toLocal(Sn, el), toLocal(Sn, fa)];
      drawMan(ctx, cam, Sn, L, todAt(t));
    } };
  }];
}
// sitting together on the bench (36.4-39.4): the father talks with his hand, the son listens, offers him a date
function benchItems(t) {
  return [(ctx, cam, L) => ({ Y: BN.YF + 1, f: () => {
    const seat = 0.17;
    const Fa = { who: 'Fa', look: LK.Fa, X: 250, Y: BN.YF - 24, facing: 1, sc: 0.95 };
    const talk = Math.max(0, Math.sin((t - 36.4) * 1.9)), up = pulse(t, 36.6, 37.0, 37.9, 38.4) * talk;
    Fa.pose = K.sitPose({ seat, lean: 0.12, headTilt: 0.06 + 0.05 * Math.sin(t * 1.3), hands: [[0.16, -0.17 - seat], mixP([0.19, -0.16 - seat], [0.24, -0.36 - seat], up)] });
    const Sn = { who: 'Sn', look: LK.Sn, X: 500, Y: BN.YF - 16, facing: -1, sc: 1 };
    const offer = pulse(t, 38.0, 38.5, 38.9, 39.3);
    Sn.pose = K.sitPose({ seat, lean: 0.08 + 0.06 * offer, headTilt: 0.12 + 0.05 * Math.sin(t * 2.1 + 1), hands: [[0.17, -0.17 - seat], mixP([0.19, -0.16 - seat], [0.3, -0.3 - seat], offer)] });
    const P = todAt(t), Ld = lightOf(P);
    drawMan(ctx, cam, Fa, Ld, null);
    // the plate of dates between them on the bench
    const [px, py, z] = K.proj(cam, 375, BN.YF - 30, 1); dates(ctx, px, py - BN.H * z, 34 * z, 8);
    drawMan(ctx, cam, Sn, Ld, null);
    if (offer > 0.05) { const h = handScr(Sn, 1); ctx.fillStyle = '#6a2e14'; ctx.beginPath(); ctx.ellipse(h[0] - 6 * z, h[1] - 6 * z, 7 * z, 4.5 * z, 0.4, 0, K.TAU); ctx.fill(); }
  } })];
}

// ------------------------------------------------------------------ the father's room (world X 0 = the middle of the floor)
const MT = { X0: 0, X1: 560, Y0: FB, Y1: FB + 70, H: 26 };
const ROOM_DAY = { dir: 1, rim: '#ffe6c0', rimA: 0.45, key: '#fff0d8', keyA: 0.16, amb: '#6a5040', ambA: 0.12, shadow: '#1a1210', tex: 0.12 };
function mattress(ctx, cam, blanket = 1) {
  const p = (X, Y, hh = 0) => { const [x, y, z] = K.proj(cam, X, Y, 1); return [x, y - hh * z]; }, z = cam.z;
  const a = p(MT.X0, MT.Y1, MT.H), b = p(MT.X1, MT.Y1, MT.H), c = p(MT.X1, MT.Y1), d = p(MT.X0, MT.Y1), a2 = p(MT.X0 + 6, MT.Y0, MT.H), b2 = p(MT.X1 - 6, MT.Y0, MT.H);
  ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), d[0] - 20 * z, d[1] - 10 * z, c[0] - d[0] + 40 * z, 22 * z); ctx.restore();
  ctx.fillStyle = '#b4523e'; poly(ctx, [a2, b2, b, a]); ctx.fill();
  ctx.fillStyle = '#8a3a2e'; ctx.beginPath(); ctx.roundRect(d[0], a[1], c[0] - d[0], d[1] - a[1], 6 * z); ctx.fill();
  ctx.fillStyle = '#e8c070'; for (const f of [0.3, 0.7]) ctx.fillRect(d[0], a[1] + (d[1] - a[1]) * f, c[0] - d[0], 2.5 * z);
  // the long cushion against the wall
  const q0 = p(MT.X0 + 10, MT.Y0 + 14, MT.H), q1 = p(MT.X1 - 10, MT.Y0 + 14, MT.H);
  ctx.fillStyle = '#5a2a3a'; ctx.beginPath(); ctx.roundRect(q0[0], q0[1] - 74 * z, q1[0] - q0[0], 74 * z, 24 * z); ctx.fill();
  ctx.fillStyle = K.rgba('#e8c070', 0.8); ctx.fillRect(q0[0] + 10 * z, q0[1] - 44 * z, q1[0] - q0[0] - 20 * z, 3 * z);
  // the folded blanket at its end
  if (blanket > 0.02) { const e = p(MT.X1 - 70, MT.Y0 + 40, MT.H); ctx.save(); ctx.globalAlpha = blanket; ctx.fillStyle = '#6a4a7a'; ctx.beginPath(); ctx.roundRect(e[0] - 56 * z, e[1] - 34 * z, 112 * z, 34 * z, 8 * z); ctx.fill(); ctx.fillStyle = '#d8b46a'; ctx.fillRect(e[0] - 56 * z, e[1] - 22 * z, 112 * z, 3 * z); ctx.fillRect(e[0] - 56 * z, e[1] - 12 * z, 112 * z, 3 * z); ctx.restore(); }
}
function rug(ctx, cam) {
  const p = (X, Y) => K.proj(cam, X, Y, 1), z = cam.z;
  const a = p(-360, FB + 84), b = p(600, FB + 84), c = p(640, GY + 120), d = p(-400, GY + 120);
  ctx.fillStyle = '#7a2a26'; poly(ctx, [a, b, c, d]); ctx.fill();
  ctx.strokeStyle = '#d8b46a'; ctx.lineWidth = 3 * z; poly(ctx, [[a[0] + 14 * z, a[1] + 6 * z], [b[0] - 14 * z, b[1] + 6 * z], [c[0] - 18 * z, c[1] - 8 * z], [d[0] + 18 * z, d[1] - 8 * z]]); ctx.stroke();
  ctx.fillStyle = '#a8483a'; for (let k = 0; k < 9; k++) { const u = k / 8, x = K.lerp((a[0] + d[0]) / 2 + 60 * z, (b[0] + c[0]) / 2 - 60 * z, u), y = (a[1] + d[1]) / 2; poly(ctx, [[x, y - 12 * z], [x + 16 * z, y], [x, y + 12 * z], [x - 16 * z, y]]); ctx.fill(); }
}
// what is seen through the door and the window: the courtyard by day / the night sky
function roomOpenings(ctx, cam, t, night, doorOpen) {
  const z = cam.z;
  const [wx, wy] = K.proj(cam, RM.WIN - RM.WW / 2, FB + RM.WY, 1), ww = RM.WW * z, wh = RM.WH * z;
  const g = ctx.createLinearGradient(0, wy, 0, wy + wh);
  if (night) { g.addColorStop(0, '#0b1030'); g.addColorStop(1, '#25295e'); } else { g.addColorStop(0, '#9ccbea'); g.addColorStop(1, '#f2ead2'); }
  ctx.fillStyle = g; ctx.fillRect(wx - 2, wy - 2, ww + 4, wh + 4);
  if (night) { ctx.fillStyle = '#fff6dd'; for (let k = 0; k < 5; k++) { ctx.globalAlpha = 0.5 + 0.5 * Math.sin(t * 2 + k * 2); ctx.beginPath(); ctx.arc(wx + ww * (0.15 + K.rnd(k, 7) * 0.7), wy + wh * (0.1 + K.rnd(k, 8) * 0.6), 1.6 * z, 0, K.TAU); ctx.fill(); } ctx.globalAlpha = 1; }
  else { ctx.fillStyle = '#56704a'; ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip(); ctx.translate(wx + ww * 0.8, wy + wh * 0.1); ctx.rotate(0.05 * Math.sin(t * 0.9)); for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.ellipse(-k * 14 * z, k * 10 * z, 60 * z, 7 * z, 0.5 + k * 0.1, 0, K.TAU); ctx.fill(); } ctx.restore(); }
  // the door: the bright courtyard behind it, the leaf swinging in (hinged on its left)
  const [dx, dy] = K.proj(cam, RM.DOOR - RM.DW / 2, FB - RM.DH, 1), dw = RM.DW * z, dh = RM.DH * z;
  const dg = ctx.createLinearGradient(0, dy, 0, dy + dh); dg.addColorStop(0, night ? '#1a1e44' : '#f6e8c8'); dg.addColorStop(1, night ? '#2a2440' : '#d8b88a');
  ctx.fillStyle = dg; ctx.fillRect(dx - 1, dy - 1, dw + 2, dh + 2);
  if (!night) { ctx.fillStyle = K.rgba('#7a5e40', 0.6); ctx.fillRect(dx + dw * 0.62, dy, dw * 0.08, dh); }
  const lw = dw * (1 - 0.86 * doorOpen);
  ctx.fillStyle = K.shade('#7a4a2c', -0.25 * doorOpen); ctx.fillRect(dx, dy, lw, dh);
  ctx.strokeStyle = K.rgba('#000000', 0.3); ctx.lineWidth = 2 * z; for (const f of [0.2, 0.5, 0.8]) { ctx.beginPath(); ctx.moveTo(dx, dy + dh * f); ctx.lineTo(dx + lw, dy + dh * f); ctx.stroke(); }
  ctx.fillStyle = '#c8a050'; for (let r = 0; r < 6; r++) { ctx.beginPath(); ctx.arc(dx + lw * 0.5, dy + dh * (0.1 + r * 0.16), 2.4 * z, 0, K.TAU); ctx.fill(); }
}
function roomSet(ctx, cam, t, o = {}) {
  const night = !!o.night, z = cam.z;
  // the ceiling above the wall
  ctx.fillStyle = night ? '#120c10' : '#3a2618'; ctx.fillRect(0, 0, W, H);
  roomOpenings(ctx, cam, t, night, o.doorOpen || 0);
  LBX.setTransform(1, 0, 0, 1, 0, 0); LBX.globalAlpha = 1; LBX.globalCompositeOperation = 'source-over'; LBX.filter = 'none'; LBX.clearRect(0, 0, W, H);
  sprite(LBX, cam, A.room); ground(LBX, cam, A.floor);
  rug(LBX, cam); mattress(LBX, cam, o.blanketFold ?? 1);
  LBX.globalCompositeOperation = 'source-atop';
  if (night) { LBX.globalAlpha = 0.66; LBX.fillStyle = '#0e1030'; LBX.fillRect(0, 0, W, H); }
  else { LBX.globalAlpha = 0.1; LBX.fillStyle = '#6a4030'; LBX.fillRect(0, 0, W, H); }
  LBX.globalCompositeOperation = 'source-over'; LBX.globalAlpha = 1;
  ctx.drawImage(LB, 0, 0);
  const fl = 0.9 + 0.06 * Math.sin(t * 7.3) + 0.04 * Math.sin(t * 13.1 + 1);
  const [nx, ny] = K.proj(cam, RM.NICHE, FB - 302, 1);
  if (night) {
    // the lamp in its niche lights the room warmly
    K.glow(ctx, nx + 20 * z, ny - 40 * z, 900 * z, '#ffa050', 0.42 * fl, 'lighter', 0.8);
    K.glow(ctx, nx + 260 * z, ny + 280 * z, 700 * z, '#ff9a48', 0.18 * fl, 'lighter', 0.6);
    lamp(ctx, nx - 8 * z, ny, z, t, 1, 0.8);
  } else {
    lamp(ctx, nx - 8 * z, ny, z, t, 0);
    // the daylight from the window: a soft warm patch on the wall and the floor (no rays)
    const [wx, wy] = K.proj(cam, RM.WIN, FB + RM.WY + RM.WH / 2, 1);
    K.glow(ctx, wx - 60 * z, wy + 360 * z, 520 * z, '#ffe6b8', 0.16, 'lighter', 0.55);
    if ((o.doorOpen || 0) > 0.02) { const [dx, dy] = K.proj(cam, RM.DOOR + 40, FB + 40, 1); K.glow(ctx, dx, dy, 360 * z, '#fff0d0', 0.22 * o.doorOpen, 'lighter', 0.35); }
  }
  const L = night ? { dir: -1, rim: '#ffbe6a', rimA: 0.62 * fl, key: '#ffd8a0', keyA: 0.2, amb: '#2a2048', ambA: 0.26, shadow: '#140c18', tex: 0.12 } : ROOM_DAY;
  const list = [];
  for (const it of o.items || []) list.push(it(ctx, cam, L));
  layer(list);
  if (night) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = 0.18; ctx.fillStyle = '#4a3a6a'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  K.motes(ctx, t, { n: 12, y0: 500, y1: 1700, col: '#fff0d8', a: night ? 0.08 : 0.14, r: [1.2, 2.6], rise: 4, seed: 83 });
}
// the father on his mattress (seat = its height)
const FSEAT = MT.H / MH, FA_X = 200, FA_Y = FB + 44;
// S6 (22.8-26.6): the door opens, the son comes in and kneels before his father
const IN = { open: 23.0, t0: 23.35, X0: RM.DOOR, X1: -30, v: 158 };
function stateEnter(t) {
  const a = { who: 'Sn', look: SN_BUNDLE, X: IN.X0, Y: FB + 6, facing: 1, sc: 0.97 };
  const tArr = IN.t0 + (IN.X1 - IN.X0) / IN.v;
  const d = Math.max(0, Math.min(t, tArr) - IN.t0) * IN.v;
  a.X = IN.X0 + d; a.Y = K.lerp(FB + 6, GY + 14, io(t, IN.t0, IN.t0 + 1.4)); a.sc = K.lerp(0.97, 1, io(t, IN.t0, IN.t0 + 1.4));
  a.alpha = io(t, IN.t0 - 0.05, IN.t0 + 0.35);
  if (t < tArr) { const w = K.walkPose(d / MH, { lean: 0.05 }); w.hands = [w.hands[0], [0.1, -0.47]]; a.pose = w; a.jug = 'hand'; return a; }
  // he kneels (cross-fade) and sets the jug down beside him
  a.kneel = io(t, tArr + 0.1, tArr + 0.5);
  const set = io(t, tArr + 0.55, tArr + 0.95);
  a.standPose = K.standPose({ lean: 0.2, hands: [REST[0], [0.14, -0.42]], headTilt: 0.1 });
  a.pose = K.kneelPose({ lean: 0.08 + 0.12 * pulse(t, tArr + 0.5, tArr + 0.75, tArr + 0.9, tArr + 1.2), hands: [[0.11, -0.2], mixP([0.16, -0.26], [0.3, -0.06], pulse(t, tArr + 0.5, tArr + 0.8, tArr + 0.95, tArr + 1.3))], headTilt: 0.14 + breathe(t) });
  a.jug = set < 0.5 ? 'hand' : 'floor';
  return a;
}
function father(t, o = {}) {
  const a = { who: 'Fa', look: LK.Fa, X: FA_X, Y: FA_Y, facing: -1, sc: 0.95 };
  const look = io(t, 23.6, 24.3);   // he lifts his head towards the door
  const greet = pulse(t, 24.9, 25.4, 25.9, 26.4);
  a.pose = K.sitPose({ seat: FSEAT, lean: 0.16 - 0.06 * look, headTilt: 0.22 - 0.2 * look + breathe(t, 1), hands: [[0.16, -0.17 - FSEAT], mixP([0.19, -0.16 - FSEAT], [0.24, -0.4 - FSEAT], greet)] });
  return a;
}
function enterItems(t) {
  return [(ctx, cam, L) => ({ Y: FA_Y, f: () => drawMan(ctx, cam, father(t), L, null) }),
    (ctx, cam, L) => { const a = stateEnter(t); return { Y: a.Y, f: () => {
      if (a.kneel != null && a.kneel < 1) { drawMan(ctx, cam, { ...a, pose: a.standPose, alpha: 1 - a.kneel }, L, null); drawMan(ctx, cam, { ...a, alpha: a.kneel }, L, null); }
      else drawMan(ctx, cam, a, L, null);
      const z = cam.z;
      if (a.jug === 'hand' && a.sx && (a.alpha ?? 1) > 0.3) { const h = handScr(a, 1); jug(ctx, h[0] - 4 * z, h[1] - 2 * z, 0.2 * a.s, 0); }
      if (a.jug === 'floor') { const [x, y] = K.proj(cam, a.X + 110, a.Y + 6, 1); jug(ctx, x - 0.06 * a.s, y - 0.2 * a.s, 0.2 * a.s, 0); }
    } }; }];
}
// S7b (29.6-32.8): the father drinks; the son hands him bread from the cloth spread before them
function mealItems(t) {
  return [(ctx, cam, L) => ({ Y: FA_Y, f: () => {
    const a = { who: 'Fa', look: LK.Fa, X: FA_X - 20, Y: FA_Y, facing: -1, sc: 0.95 };
    const drink = pulse(t, 29.8, 30.5, 31.1, 31.7), take = pulse(t, 31.9, 32.3, 32.9, 33.3);
    const lap = [[0.16, -0.2 - FSEAT], [0.18, -0.2 - FSEAT]], mouth = [[0.1, -0.47 - FSEAT], [0.12, -0.46 - FSEAT]];
    a.pose = K.sitPose({ seat: FSEAT, lean: 0.12 - 0.08 * drink, headTilt: 0.12 - 0.22 * drink + breathe(t, 1), hands: [mixP(lap[0], mouth[0], drink), mixP(mixP(lap[1], mouth[1], drink), [0.27, -0.33 - FSEAT], take)] });
    drawMan(ctx, cam, a, L, null);
    const h0 = handScr(a, 0), h1 = handScr(a, 1), z = cam.z;
    const cx = take > 0.05 ? h0[0] : (h0[0] + h1[0]) / 2, cy = (take > 0.05 ? h0[1] : (h0[1] + h1[1]) / 2) - 8 * z;
    cup(ctx, cx - 4 * z, cy, 17 * z * (1 + 0.0 * drink), 0.6 * (1 - 0.6 * drink));
    if (t > 32.55) bread(ctx, h1[0] - 4 * z, h1[1] - 4 * z, 20 * z, -0.3);
  } }), (ctx, cam, L) => ({ Y: GY + 14, f: () => {
    const a = { who: 'Sn', look: LK.Sn, X: -40, Y: GY + 14, facing: 1, sc: 1 };
    const give = pulse(t, 31.8, 32.3, 32.6, 33.1), z = cam.z;
    a.pose = K.kneelPose({ lean: 0.1 + 0.14 * give, hands: [[0.11, -0.2], mixP([0.18, -0.12], [0.33, -0.36], give)], headTilt: 0.14 + 0.04 * Math.sin(t * 1.7) });
    // the cloth with bread and dates on the floor before him, the jug beside it
    const [cx, cy] = K.proj(cam, 110, GY + 8, 1);
    ctx.fillStyle = '#e8dcc0'; ctx.beginPath(); ctx.ellipse(cx, cy, 72 * z, 14 * z, 0, 0, K.TAU); ctx.fill();
    ctx.strokeStyle = '#b8a070'; ctx.lineWidth = 2 * z; ctx.beginPath(); ctx.ellipse(cx, cy, 64 * z, 11 * z, 0, 0, K.TAU); ctx.stroke();
    bread(ctx, cx - 26 * z, cy - 3 * z, 22 * z, 0.1); if (t < 32.0) bread(ctx, cx - 8 * z, cy - 8 * z, 20 * z, -0.2); dates(ctx, cx + 38 * z, cy - 3 * z, 22 * z, 6);
    const [jx, jy] = K.proj(cam, -170, GY + 24, 1); jug(ctx, jx, jy - 0.2 * MH * z, 0.2 * MH * z, 0);
    drawMan(ctx, cam, a, L, null);
    if (t >= 32.0 && t <= 32.55) { const h = handScr(a, 1); bread(ctx, h[0] + 6 * z, h[1] - 4 * z, 20 * z, -0.3); }
  } })];
}
// S9 (39.4-43.6): night: the son spreads the blanket over his father's legs and sits by him, holding his hand
function nightItems(t) {
  return [(ctx, cam, L) => ({ Y: FA_Y, f: () => {
    const a = { who: 'Fa', look: LK.Fa, X: FA_X - 30, Y: FA_Y, facing: -1, sc: 0.95 };
    const hold = io(t, 41.1, 41.7);
    a.pose = K.sitPose({ seat: FSEAT, lean: -0.04, headTilt: 0.1 + 0.08 * hold + breathe(t, 2), hands: [[0.13, -0.24 - FSEAT], mixP([0.17, -0.22 - FSEAT], [0.32, -0.3 - FSEAT], hold)] });
    drawMan(ctx, cam, a, L, null);
    // the blanket: unfolds from the son's hands over the father's legs
    const u = io(t, 39.9, 41.0), z = cam.z, s = a.s, P = (q) => [a.sx + a.facing * q[0] * s, a.sy + q[1] * s];
    if (u > 0.02) {
      const g0 = -FSEAT, top = [P([-0.06, g0 - 0.2]), P([0.3, g0 - 0.12])], bot = [P([-0.08, g0 + 0.005]), P([0.34, g0 + 0.005])];
      const k = u;
      const tl = mixP([top[1][0] + 0.12 * s * a.facing, top[1][1] - 0.18 * s], top[0], k), bl = mixP([bot[1][0] + 0.12 * s * a.facing, bot[1][1] - 0.12 * s], bot[0], k);
      ctx.fillStyle = '#6a4a7a'; ctx.beginPath(); ctx.moveTo(tl[0], tl[1]); ctx.quadraticCurveTo((tl[0] + top[1][0]) / 2, Math.min(tl[1], top[1][1]) - 10 * z, top[1][0], top[1][1]);
      ctx.lineTo(bot[1][0], bot[1][1]); ctx.lineTo(bl[0], bl[1]); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#d8b46a'; ctx.lineWidth = 3 * z; for (const f of [0.3, 0.6]) { ctx.beginPath(); ctx.moveTo(K.lerp(tl[0], bl[0], f), K.lerp(tl[1], bl[1], f)); ctx.lineTo(K.lerp(top[1][0], bot[1][0], f), K.lerp(top[1][1], bot[1][1], f)); ctx.stroke(); }
    }
  } }), (ctx, cam, L) => ({ Y: GY + 12, f: () => {
    const a = { who: 'Sn', look: LK.Sn, X: 0, Y: GY + 12, facing: 1, sc: 1 };
    const spread = pulse(t, 39.6, 40.0, 40.8, 41.2), hold = io(t, 41.1, 41.7);
    a.pose = K.kneelPose({ lean: 0.1 + 0.16 * spread + 0.06 * hold, headTilt: 0.12 + 0.05 * Math.sin(t * 1.4), hands: [mixP([0.11, -0.2], [0.3, -0.3], spread), mixP(mixP([0.13, -0.19], [0.34, -0.28], spread), [0.3, -0.32], hold)] });
    drawMan(ctx, cam, a, L, null);
    // the folded blanket in his hands before he spreads it
    if (t < 39.95) { const h0 = handScr(a, 0), h1 = handScr(a, 1), z = cam.z; ctx.fillStyle = '#6a4a7a'; ctx.beginPath(); ctx.roundRect(Math.min(h0[0], h1[0]) - 10 * z, Math.min(h0[1], h1[1]) - 30 * z, Math.abs(h1[0] - h0[0]) + 70 * z, 34 * z, 8 * z); ctx.fill(); ctx.fillStyle = '#d8b46a'; ctx.fillRect(Math.min(h0[0], h1[0]) - 10 * z, Math.min(h0[1], h1[1]) - 18 * z, Math.abs(h1[0] - h0[0]) + 70 * z, 3 * z); }
  } })];
}

// ------------------------------------------------------------------ close: the cup in the father's old hands; the son pours and steadies it
// (no head in the frame)
function sideHand(ctx, x, y, sc, ang, skin, dark, cup = 1, old = false) {
  const col = dark ? K.shade(skin, -0.18) : skin, line = K.shade(skin, -0.45);
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(sc, Math.abs(sc));
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  for (let k = 3; k >= 0; k--) {
    const y0 = 0.025 + k * 0.024, L = [0.4, 0.44, 0.42, 0.34][k], tip = [0.44 + L, y0 - 0.1 * cup - 0.02 * k];
    const path = () => { ctx.beginPath(); ctx.moveTo(0.42, y0); ctx.quadraticCurveTo(0.44 + L * 0.62, y0 + 0.02, tip[0], tip[1]); };
    ctx.strokeStyle = line; ctx.lineWidth = 0.078; path(); ctx.stroke();
    ctx.strokeStyle = K.shade(col, 0.05 - k * 0.04); ctx.lineWidth = 0.062; path(); ctx.stroke();
    if (old) { ctx.strokeStyle = K.rgba(line, 0.45); ctx.lineWidth = 0.006; ctx.beginPath(); ctx.arc(0.44 + L * 0.5, y0 + 0.012, 0.018, -1.4, 1.4); ctx.stroke(); }
    ctx.fillStyle = K.rgba('#f6dcc8', 0.45); ctx.beginPath(); ctx.ellipse(tip[0] - 0.02, tip[1] + 0.012, 0.022, 0.016, -0.5, 0, K.TAU); ctx.fill();
  }
  ctx.fillStyle = col; ctx.strokeStyle = line; ctx.lineWidth = 0.011;
  ctx.beginPath(); ctx.moveTo(0, -0.075); ctx.quadraticCurveTo(0.22, -0.11, 0.47, -0.05); ctx.lineTo(0.49, 0.11); ctx.quadraticCurveTo(0.22, 0.15, 0, 0.095); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = K.rgba(K.shade(skin, 0.2), 0.85); ctx.beginPath(); ctx.ellipse(0.28, -0.045, 0.19, 0.036 * cup + 0.006, -0.06, 0, K.TAU); ctx.fill();
  if (old) { ctx.strokeStyle = K.rgba(K.shade(skin, -0.35), 0.5); ctx.lineWidth = 0.008; for (const [a, b] of [[0.06, 0.02], [0.12, 0.06], [0.2, 0.03]]) { ctx.beginPath(); ctx.moveTo(a, b); ctx.quadraticCurveTo(a + 0.08, b + 0.03, a + 0.18, b + 0.01); ctx.stroke(); } }
  ctx.strokeStyle = line; ctx.lineWidth = 0.088; ctx.beginPath(); ctx.moveTo(0.08, -0.07); ctx.quadraticCurveTo(0.28, -0.17, 0.47, -0.15); ctx.stroke();
  ctx.strokeStyle = K.shade(col, 0.08); ctx.lineWidth = 0.07; ctx.beginPath(); ctx.moveTo(0.08, -0.07); ctx.quadraticCurveTo(0.28, -0.17, 0.47, -0.15); ctx.stroke();
  ctx.restore();
}
// a sleeve: a slightly curved tube from a (off-screen) to b, rounded at b, with a fold line and an optional lit edge
function tube(ctx, a, b, w0, w1, col, bow = 0.06, edge = null) {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, th = Math.atan2(ny, nx);
  const mx = (a[0] + b[0]) / 2 + nx * L * bow, my = (a[1] + b[1]) / 2 + ny * L * bow, wm = (w0 + w1) / 2;
  ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(a[0] + nx * w0, a[1] + ny * w0); ctx.quadraticCurveTo(mx + nx * wm, my + ny * wm, b[0] + nx * w1, b[1] + ny * w1);
  ctx.arc(b[0], b[1], w1, th, th + Math.PI, true);
  ctx.quadraticCurveTo(mx - nx * wm, my - ny * wm, a[0] - nx * w0, a[1] - ny * w0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba(K.shade(col, -0.4), 0.45); ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(a[0] + nx * w0 * 0.2, a[1] + ny * w0 * 0.2); ctx.quadraticCurveTo(mx - nx * wm * 0.1, my - ny * wm * 0.1, b[0] - nx * w1 * 0.3 - dx / L * w1 * 0.6, b[1] - ny * w1 * 0.3 - dy / L * w1 * 0.6); ctx.stroke();
  if (edge) { ctx.strokeStyle = edge; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(a[0] + nx * w0, a[1] + ny * w0); ctx.quadraticCurveTo(mx + nx * wm, my + ny * wm, b[0] + nx * w1, b[1] + ny * w1); ctx.stroke(); }
}
function handsClose(ctx, t) {
  const u0 = 26.6;
  // the room behind, softened
  LOX.setTransform(1, 0, 0, 1, 0, 0); LOX.globalAlpha = 1; LOX.globalCompositeOperation = 'source-over'; LOX.filter = 'none';
  LOX.save(); LOX.scale(0.5, 0.5); roomSet(LOX, cl(120, 2.3, 2050), t, {}); LOX.restore();
  ctx.save(); ctx.filter = 'blur(16px)'; ctx.drawImage(LO, -40, -40, W + 80, H + 80); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = 0.25; ctx.fillStyle = '#5a3a2a'; ctx.fillRect(0, 0, W, H); ctx.restore();
  const zoom = 1.22 + 0.04 * io(t, 26.6, 29.6);
  ctx.save(); ctx.translate(600, 1020); ctx.scale(zoom, zoom); ctx.translate(-600, -1020);
  const lift = io(t, 29.0, 29.7) * 60, bob = 4 * Math.sin(t * 2.3) - lift, tr = 1.5 * Math.sin(t * 17) + 1 * Math.sin(t * 23);
  const cx = 560 + tr, cy = 1070 + bob, r = 100;
  const fill = K.clamp((t - 26.95) / 1.25) * 0.85;
  const fSk = LK.Fa.skin, cloak = LK.Fa.robe2, robe = LK.Fa.robe;
  // the father's arms from the lower right: the brown cloak's wide sleeves over the cream robe; old hands cupped under the cup
  tube(ctx, [1330, 1450 + bob], [1010 + tr, 1210 + bob], 130, 104, K.shade(cloak, -0.22));
  tube(ctx, [1080, 1270 + bob], [880 + tr, 1124 + bob], 74, 58, K.shade(robe, -0.2));
  sideHand(ctx, 884 + tr, 1118 + bob, -360, -0.05, fSk, true, 1, true);
  // the son's hand comes in from the left under his father's hands (28.6-29.3)
  const sup = io(t, 28.6, 29.3);
  if (sup > 0.01) {
    const sx = K.lerp(-320, 250, sup), sy = 1252 + bob;
    tube(ctx, [sx - 520, sy + 300], [sx, sy], 110, 70, LK.Sn.robe, -0.05, K.rgba('#8ac4b8', 0.35));
    sideHand(ctx, sx - 4, sy - 6, 390, -0.12, LK.Sn.skin, false, 0.6);
  }
  cup(ctx, cx, cy, r, fill);
  tube(ctx, [1350, 1620 + bob], [1040 + tr, 1316 + bob], 142, 112, cloak, 0.05, K.rgba('#ffd8a0', 0.35));
  tube(ctx, [1100, 1370 + bob], [902 + tr, 1196 + bob], 80, 62, robe, 0.04);
  sideHand(ctx, 906 + tr, 1190 + bob, -410, -0.12, fSk, false, 1, true);
  // the son's hand with the jug from the upper left: it tips, pours, rights itself and goes (26.6-29.0)
  const tip = io(t, u0 + 0.05, u0 + 0.45) * (1 - io(t, 28.1, 28.5)), away = io(t, 28.4, 29.0);
  const gx = K.lerp(470, -300, away), gy = K.lerp(600, 360, away), js = 430, ang = K.lerp(0.3, 1.7, tip);
  tube(ctx, [gx - 560, gy - 480], [gx - 20, gy + 10], 120, 78, LK.Sn.robe, 0.05, K.rgba('#8ac4b8', 0.35));
  jug(ctx, gx, gy, js, ang);
  ctx.fillStyle = K.shade(LK.Sn.skin, -0.45); ctx.beginPath(); ctx.ellipse(gx - 4, gy + 22, 54, 44, 0.4, 0, K.TAU); ctx.fill();
  ctx.fillStyle = LK.Sn.skin; ctx.beginPath(); ctx.ellipse(gx - 4, gy + 22, 48, 38, 0.4, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.rgba(K.shade(LK.Sn.skin, -0.4), 0.6); ctx.lineWidth = 3; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(gx + 14 + k * 4, gy - 4 + k * 18); ctx.lineTo(gx + 36 + k * 2, gy + 2 + k * 18); ctx.stroke(); }
  // the stream of water from the mouth into the cup
  const flow = io(t, u0 + 0.3, u0 + 0.5) * (1 - io(t, 28.0, 28.25));
  if (flow > 0.02) {
    const m = jugMouth(gx, gy, js, ang), ex = cx - 10, ey = cy + 6;
    ctx.save(); ctx.lineCap = 'round';
    ctx.strokeStyle = K.rgba('#cfe8f6', 0.85 * flow); ctx.lineWidth = 14 * flow;
    ctx.beginPath(); ctx.moveTo(m[0], m[1]); ctx.quadraticCurveTo(m[0] + 50, (m[1] + ey) / 2 - 20, ex, ey); ctx.stroke();
    ctx.strokeStyle = K.rgba('#ffffff', 0.7 * flow); ctx.lineWidth = 4 * flow;
    ctx.beginPath(); ctx.moveTo(m[0], m[1]); ctx.quadraticCurveTo(m[0] + 48, (m[1] + ey) / 2 - 22, ex - 3, ey); ctx.stroke();
    for (let k = 0; k < 6; k++) { const ph = (t * 3 + k / 6) % 1; ctx.fillStyle = K.rgba('#ffffff', 0.8 * (1 - ph) * flow); ctx.beginPath(); ctx.arc(ex + Math.cos(k * 2.1) * 26 * ph, ey - 10 * Math.sin(Math.PI * ph) - 4, 3, 0, K.TAU); ctx.fill(); }
    ctx.restore();
  }
  ctx.restore();
  K.motes(ctx, t, { n: 14, y0: 300, y1: 1500, col: '#ffe8c0', a: 0.16, r: [1.2, 2.6], rise: 4, seed: 73 });
}

// ------------------------------------------------------------------ the shots
const LABEL_KEYS = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6'];
// cover: the son walks his old father out into the golden courtyard, holding his arm
function S0(ctx, t) { const tt = 34.3 + 0.3 * t; courtSet(ctx, cl(-240 + 8 * t, 1.92, 1800), tt, { tod: 34.6, doorOpen: 0, sandals: false, staff: false, items: walkItems(tt) }); }
// the village among its palms at dawn
function S1(ctx, t) { const u = io(t, 0.6, 8.4); townWide(ctx, t, { x: K.lerp(-220, 40, u), z: K.lerp(0.72, 0.84, u), sy: K.lerp(1500, 1580, u), birds: [1.4, 5.6, 560] }); }
// «رغم أنف،» an empty lane at sunrise, the closed blue door
function S2(ctx, t) { const u = io(t, 8.0, 11.5); laneSet(ctx, cl(K.lerp(-360, -120, u), K.lerp(1.12, 1.2, u), 1640), t, null, {}); }
// «ثم رغم أنف،» the empty courtyard: the water jar, the bench, the palm
function S3(ctx, t) { const u = io(t, 10.7, 14.5); courtSet(ctx, cl(K.lerp(160, -300, u), K.lerp(0.9, 0.96, u), 1660), t, { sparrows: true }); }
// «ثم رغم أنف» close: the closed door of the old man's room, his sandals and his staff
function S4(ctx, t) { const u = io(t, 13.7, 17.6); courtSet(ctx, cl(K.lerp(-330, -370, u), K.lerp(2.0, 2.3, u), K.lerp(1560, 1590, u)), t, {}); }
// «قيل: من؟ يا رسول الله» the son walks home with water and bread, and goes in
function S5(ctx, t) {
  const a = stateHome(t);
  laneSet(ctx, cl(kf(t, [[17.2, -660], [21.7, -60], [22.8, -20]]), kf(t, [[17.2, 1.55], [22.8, 1.6]]), 1500), t, a, { doorOpen: pulse(t, 21.6, 21.85, 22.6, 22.9), birdsOff: 18.9 });
}
// the room: the door opens, the son comes in and kneels before his father
function S6(ctx, t) { roomSet(ctx, cl(kf(t, [[22.6, -220], [25.0, -100], [26.8, -60]]), kf(t, [[22.6, 1.2], [26.8, 1.32]]), 1480), t, { doorOpen: pulse(t, IN.open, IN.open + 0.45, 25.4, 26.0), items: enterItems(t) }); }
// close: the water poured into the cup in his father's hands
function S7a(ctx, t) { handsClose(ctx, t); }
// medium: the father drinks; the son gives him bread
function S7b(ctx, t) { roomSet(ctx, cl(kf(t, [[29.4, 60], [33.0, 90]]), kf(t, [[29.4, 1.95], [33.0, 2.1]]), 1520), t, { items: mealItems(t) }); }
// the courtyard: the son walks his father out, holding his arm
function S8a(ctx, t) { courtSet(ctx, cl(kf(t, [[32.6, -360], [36.6, -110]]), kf(t, [[32.6, 1.5], [36.6, 1.55]]), 1520), t, { doorOpen: 1 - io(t, 34.6, 35.4), sandals: false, staff: false, items: walkItems(t) }); }
// they sit together on the bench under the palm; the light goes golden, then red
function S8b(ctx, t) { courtSet(ctx, cl(kf(t, [[36.2, 400], [39.6, 370]]), kf(t, [[36.2, 1.62], [39.6, 1.72]]), 1500), t, { sandals: false, staff: false, items: benchItems(t), birdsHome: [36.8, 3.4, 300] }); }
// the room at night: the blanket, the son by his father, holding his hand (no caption over it)
function S9(ctx, t) { roomSet(ctx, cl(kf(t, [[39.2, 60], [43.8, 100]]), kf(t, [[39.2, 1.85], [43.8, 2.0]]), 1520), t, { night: true, blanketFold: 1 - io(t, 39.3, 39.5), items: nightItems(t) }); }
// «فلم يدخل الجنة» the house at night, its window lit, no one in the frame; the camera rises
function S10a(ctx, t) { const u = io(t, 43.2, 48.6); laneSet(ctx, cl(K.lerp(-30, -60, u), K.lerp(1.25, 0.98, u), K.lerp(1640, 1960, u)), t, null, { window: 1, birds: false }); }
// the village under the stars
function S10b(ctx, t) { const u = io(t, 47.6, 62.7); townWide(ctx, t, { x: K.lerp(-60, 120, u), z: K.lerp(0.82, 0.74, u), sy: K.lerp(1600, 1520, u) }); }
const SHOTS = [[0, S0, 0], [1.0, S1, 0.8], [8.4, S2, 0.5], [11.1, S3, 0.45], [14.1, S4, 0.45], [17.2, S5, 0.5], [22.8, S6, 0.5], [26.6, S7a, 0.5],
  [29.6, S7b, 0.5], [32.8, S8a, 0.6], [36.4, S8b, 0.6], [39.4, S9, 0.7], [43.6, S10a, 0.8], [48.0, S10b, 1.0]];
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
  style: 'story_parents_old_age', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 980 }, hookBias: 0.04,
  endRegion: { top: 220, bottom: 1240 }, endBias: 0.2,
  scrim: 0.42, vignette: 0.45, grain: 0.045,
};
