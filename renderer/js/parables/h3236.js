// h3236 «أقرب ما يكون الرب من العبد في جوف الليل الآخر…» : STYLE "night_house" (r06), the night passing.
// The picture follows the hadith and its explanation (the last third of the night; «فإن استطعت أن تكون ممن يذكر الله في
// تلك الساعة فكن»: be among those who pray and remember Him at that hour):
//   a sleeping village on a hillside; the full moon crosses the sky from east to west and the stars wheel (a
//   time-lapse of the night) while a man sleeps in his house;
//   when the moon is low in the west, in the last part of the night («جَوْفِ اللَّيْلِ الآخِرِ», cut from the hadith), he
//   wakes, sits up, lights his lamp, stands in prayer, bows, and then kneels remembering Allah, counting on his
//   fingers («يَذْكُرُ اللَّهَ فِي تِلْكَ السَّاعَةِ»).
// The moon is only the night's clock: no light comes down on him, nothing in the sky stands for Allah or His nearness.
// No text here: the core draws the title, the two verbatim labels, the hadith page, the source and the brand.
const MH = 380, GY = 300, HW = 880, HH = 680, PS = 2;
const BED = { X0: -410, X1: -40, h: 46 };                 // the bed (world X span, mattress top above the floor)
const SL = { X: -228 };                                    // the sleeper's hip (world X): head on the pillow at the left
const PR = { X: 128 };                                     // where he prays (ground point), facing right
const LAMP = { X: -6, h: 50 };                             // the oil lamp on a stool, behind him when he prays
// wake: he sits up; swap: the lamp catches (a bloom of warm light) and he is up on the rug; cut: to him kneeling
const T = { wake: [9.2, 10.4], lamp: [10.95, 11.4], swap: 11.15, ruku: [13.3, 13.9, 14.3, 14.8], cut: 15.3 };
const MOON = { t0: 1.2, t1: 12.2 };                        // moonrise (left, east) -> moonset (right, west)
let K, D, SKY, HILLS, VILLAGE, PLAIN, PALMS, FG, HOUSE, HOUSED, A, SHC, SHX;
const LOOK = { skin: '#c49872', beard: '#33261e', robe: '#e9e0ca', wrap: '#f3ecdc', wrapStyle: 'turban' };

// ------------------------------------------------------------------ painting (init)
function setup(k, d) {
  K = k; D = d;
  SKY = [K.paintSky({ w: 2160, h: 1600, stops: [[0, '#080a24'], [0.4, '#141842'], [0.75, '#2a2a5a'], [1, '#3c3664']], seed: 31, paint: 1, dabs: 1.2, jitter: 0.12, vary: 0.14,
    clouds: { y0: 0.18, y1: 0.76, cover: 0.36, col: '#232450', lit: '#55548a', litBottom: 0.6, sx: 520, sy: 80, alpha: 0.7 } })];
  const hills = K.paintRidge({ w: 2400, h: 340, seed: 65, top: 130, amp: 50, cells: 5, stops: [[0, '#24224a'], [1, '#18163a']], paint: 0.8, rim: { col: '#8a86c4', a: 0.3, w: 2 } });
  HILLS = { variants: [hills.c], p: 0.18, x0: -1200, y0: -170, tile: true };
  const vil = K.paintRidge({ w: 2600, h: 520, seed: 77, top: 150, amp: 70, cells: 4, stops: [[0, '#2e2848'], [1, '#1e1a32']], paint: 0.9, rim: { col: '#9a92c8', a: 0.3, w: 2 },
    decoTop: (x, ry) => village(x, ry) });
  VILLAGE = { variants: [vil.c], p: 0.48, x0: -1300, y0: -200, tile: true };
  const plain = K.paintRidge({ w: 2600, h: 1400, seed: 79, top: 36, amp: 7, cells: 7, paint: 1, dabs: 1.1, vary: 0.18,
    stops: [[0, '#443650'], [0.05, '#382c44'], [0.3, '#2a2034'], [1, '#140f1a']], rim: { col: '#9d8fc2', a: 0.3, w: 2 }, deco: (x) => ground(x) });
  PLAIN = { variants: [plain.c], p: 1, x0: -1300, y0: -24, tile: true };
  PALMS = { variants: [paintPalms()], p: 1, x0: -1300, y0: GY - 860 };
  FG = { variants: [paintFG()], p: 1.35, x0: -1300, y0: GY + 300, tile: true };
  paintRoom();
  [SHC, SHX] = K.mk(K.W, K.H);
}
// flat-roofed houses along the hill, all their windows dark: the village sleeps
function village(x, ry) {
  for (let i = 0; i < 26; i++) {
    const cx = 60 + i * 98 + K.rnd(i, 600) * 40, w = 56 + K.rnd(i, 601) * 50, h = 40 + K.rnd(i, 602) * 46, base = ry(cx + w / 2) + 14 + K.rnd(i, 603) * 10;
    if (K.rnd(i, 604) < 0.22) continue;
    for (const ox of [0, 2600, -2600]) {
      const X0 = cx + ox;
      x.fillStyle = K.shade('#3a3258', (K.rnd(i, 605) - 0.5) * 0.15); x.fillRect(X0, base - h, w, h);
      x.fillStyle = K.shade('#2a2442', 0); x.fillRect(X0 + w, base - h + 4, 10, h - 4);
      x.fillStyle = '#4a4270'; x.fillRect(X0 - 2, base - h - 4, w + 4, 5);
      x.fillStyle = '#16122a';
      for (let k = 0; k < 1 + (i % 2); k++) { const wx = X0 + 10 + k * (w - 28) * 0.8, wy = base - h * 0.62; x.beginPath(); x.roundRect(wx, wy, 9, 14, [4, 4, 0, 0]); x.fill(); }
      if (i % 5 === 0) { x.fillStyle = '#3a3258'; x.beginPath(); x.arc(X0 + w * 0.5, base - h, w * 0.22, Math.PI, 0); x.fill(); }
    }
  }
}
function ground(x) {
  for (let i = 0; i < 150; i++) {
    const cx = K.rnd(i, 410) * 2600, cy = 40 + Math.pow(K.rnd(i, 411), 0.7) * 1200, r = 3 + K.rnd(i, 412) * 8 * (0.5 + cy / 700);
    x.fillStyle = K.shade('#221a28', (K.rnd(i, 413) - 0.5) * 0.3); x.beginPath(); x.ellipse(cx, cy, r * 1.6, r * 0.8, 0, 0, K.TAU); x.fill();
    x.fillStyle = 'rgba(190,180,230,0.15)'; x.beginPath(); x.ellipse(cx - r * 0.3, cy - r * 0.35, r * 0.8, r * 0.28, 0, 0, K.TAU); x.fill();
  }
  x.lineCap = 'round';
  for (let i = 0; i < 160; i++) {
    const cx = K.rnd(i, 420) * 2600, cy = 30 + K.rnd(i, 421) * 1100, s = 0.6 + cy / 600;
    if (Math.abs(cx - 1300) < 520 && cy < 420) continue;
    x.strokeStyle = K.shade('#3a3638', (K.rnd(i, 422) - 0.5) * 0.3); x.lineWidth = 2 * s;
    for (let b = 0; b < 6; b++) { const a = -Math.PI / 2 + (b / 5 - 0.5) * 1.2, L = (9 + (b % 3) * 6) * s; x.beginPath(); x.moveTo(cx, cy); x.quadraticCurveTo(cx + Math.cos(a) * L * 0.4, cy + Math.sin(a) * L * 0.7, cx + Math.cos(a) * L, cy + Math.sin(a) * L); x.stroke(); }
  }
}
function palm(x, bx, by, h, lean, col, i) {
  const tx = bx + lean * h, ty = by - h;
  x.strokeStyle = col; x.lineCap = 'round';
  for (let s = 0; s < 14; s++) {
    const u0 = s / 14, u1 = (s + 1) / 14, p = (u) => [bx + lean * h * u * u, by - h * u];
    const [ax, ay] = p(u0), [cx, cy] = p(u1);
    x.lineWidth = 17 - 7 * u0; x.beginPath(); x.moveTo(ax, ay); x.lineTo(cx, cy); x.stroke();
  }
  x.fillStyle = col;
  for (let k = 0; k < 11; k++) {
    const a = -Math.PI / 2 + (k / 10 - 0.5) * 3.6 + (K.rnd(i * 11 + k, 5) - 0.5) * 0.2, L = 120 + (k % 3) * 26 + K.rnd(i * 11 + k, 6) * 30;
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.5 + L * 0.42;
    x.beginPath(); x.moveTo(tx, ty); x.quadraticCurveTo(tx + Math.cos(a) * L * 0.6, ty + Math.sin(a) * L * 0.6 - 18, ex, ey);
    x.quadraticCurveTo(tx + Math.cos(a) * L * 0.55, ty + Math.sin(a) * L * 0.5 + 6, tx, ty); x.fill();
  }
}
function paintPalms() {
  const [c, x] = K.mk(2600, 900);
  palm(x, 1300 + 660, 860, 540, 0.12, '#17132a', 1);
  palm(x, 1300 - 700, 866, 470, -0.12, '#1b1730', 2);
  x.fillStyle = '#211a2c'; x.beginPath(); x.roundRect(1300 - 1000, 806, 380, 64, 12); x.fill();
  x.fillStyle = 'rgba(160,150,210,0.14)'; x.fillRect(1300 - 994, 808, 368, 4);
  for (let i = 0; i < 8; i++) { x.fillStyle = K.shade('#18142a', (K.rnd(i, 30) - 0.5) * 0.2); x.beginPath(); x.ellipse(1300 + (K.rnd(i, 31) - 0.5) * 2300, 862, 40 + K.rnd(i, 32) * 50, 26 + K.rnd(i, 33) * 22, 0, Math.PI, 0); x.fill(); }
  return c;
}
function paintFG() {
  const [c, x] = K.mk(2600, 600);
  x.filter = 'blur(6px)';
  for (let i = 0; i < 44; i++) {
    const cx = K.rnd(i, 500) * 2600, cy = 160 + K.rnd(i, 501) * 360, s = 0.8 + K.rnd(i, 502) * 1.3;
    if (K.rnd(i, 503) < 0.4) { x.fillStyle = K.shade('#110c16', (K.rnd(i, 504) - 0.5) * 0.3); x.beginPath(); x.ellipse(cx, cy + 40, 80 * s, 40 * s, 0, Math.PI, 0); x.fill(); continue; }
    x.strokeStyle = K.shade('#15101b', (K.rnd(i, 505) - 0.5) * 0.3); x.lineWidth = 7 * s; x.lineCap = 'round';
    for (let b = 0; b < 9; b++) { const a = -Math.PI / 2 + (b / 8 - 0.5) * 1.4, L = (70 + (b % 3) * 30) * s; x.beginPath(); x.moveTo(cx, cy + 60); x.quadraticCurveTo(cx + Math.cos(a) * L * 0.4, cy + 60 + Math.sin(a) * L * 0.7, cx + Math.cos(a) * L, cy + 60 + Math.sin(a) * L); x.stroke(); }
  }
  x.filter = 'none';
  return c;
}
// the room: the toolkit's cut-away house painted at 2x, a long bed on the left (pillow at the left end), a prayer rug
// on the right, a shelf with a jug, a floor platform
function paintRoom() {
  const w = HW * PS, h = HH * PS;
  const H0 = K.paintHouse({ w, h, wall: '#6a3e3e', wallD: '#382231', wood: '#a26038', roof: '#47292d', rug: '#3a2420', win: '#2c3170', seed: 47 });
  const x = H0.c.getContext('2d'), a = H0.anchors, fy = a.floorY, s = PS;
  const X = (wx) => (wx + HW / 2) * s;
  x.fillStyle = '#4a2a22'; x.fillRect(a.inner[0], fy - 9 * s, a.inner[2] - a.inner[0], 11 * s);   // covers the default rug strip
  x.fillStyle = '#5a3428'; x.fillRect(a.inner[0], fy - 3 * s, a.inner[2] - a.inner[0], 5 * s);
  // prayer rug
  const r0 = X(PR.X - 0.3 * MH), r1 = X(PR.X + 0.62 * MH), rh = 6 * s;
  x.fillStyle = '#2e5a4a'; x.fillRect(r0, fy - rh, r1 - r0, rh);
  x.fillStyle = '#d8b46a'; x.fillRect(r0, fy - rh, r1 - r0, 1.6 * s); x.fillRect(r0, fy - 1.8 * s, r1 - r0, 1.4 * s);
  x.fillStyle = '#8a2e2a'; for (let k = 0; k < 15; k++) { const cx = r0 + 14 * s + k * ((r1 - r0 - 28 * s) / 14); x.beginPath(); x.moveTo(cx, fy - rh + 1.8 * s); x.lineTo(cx + 3 * s, fy - rh / 2); x.lineTo(cx, fy - 2 * s); x.lineTo(cx - 3 * s, fy - rh / 2); x.closePath(); x.fill(); }
  x.strokeStyle = '#e6d6b0'; x.lineWidth = 1.2 * s; for (const ex of [r0, r1]) for (let k = 0; k < 5; k++) { const yy = fy - rh + 0.8 * s + k * 1.2 * s; x.beginPath(); x.moveTo(ex, yy); x.lineTo(ex + (ex === r0 ? -5 : 5) * s, yy + 0.4 * s); x.stroke(); }
  // the bed: frame, legs, mattress, a pillow at the left end (the blanket is drawn live, over him)
  const b0 = X(BED.X0), b1 = X(BED.X1), bt = fy - (BED.h - 12) * s;
  x.fillStyle = '#6a3d24'; for (const lx of [b0 + 6 * s, b1 - 14 * s]) x.fillRect(lx, bt, 8 * s, fy - bt);
  x.fillStyle = '#8a5230'; x.fillRect(b0, bt, b1 - b0, 9 * s); x.fillStyle = '#5a321e'; x.fillRect(b0, bt + 9 * s, b1 - b0, 3 * s);
  x.fillStyle = '#7a4628'; x.fillRect(b0 - 4 * s, bt - 40 * s, 10 * s, fy - bt + 40 * s);                 // headboard post
  x.fillStyle = '#e2d8c2'; x.beginPath(); x.roundRect(b0 + 2 * s, bt - 13 * s, b1 - b0 - 4 * s, 14 * s, 5 * s); x.fill();
  x.fillStyle = '#efe7d4'; x.beginPath(); x.ellipse(b0 + 34 * s, bt - 18 * s, 30 * s, 10 * s, 0.05, 0, K.TAU); x.fill();
  x.strokeStyle = 'rgba(0,0,0,0.12)'; x.lineWidth = 1.5 * s; x.beginPath(); x.ellipse(b0 + 34 * s, bt - 18 * s, 30 * s, 10 * s, 0.05, 0.2, 2.6); x.stroke();
  // a shelf on the wall at the right: a clay jug and a bowl
  const s0 = X(278), s1 = X(388), sy = fy - 300 * s;
  x.fillStyle = '#7a4a2c'; x.fillRect(s0, sy, s1 - s0, 6 * s); x.fillStyle = '#4e2e1c'; x.fillRect(s0 + 8 * s, sy + 6 * s, 5 * s, 14 * s); x.fillRect(s1 - 13 * s, sy + 6 * s, 5 * s, 14 * s);
  x.fillStyle = '#9a5a36'; x.beginPath(); x.ellipse(s0 + 30 * s, sy - 20 * s, 15 * s, 20 * s, 0, 0, K.TAU); x.fill(); x.fillRect(s0 + 25 * s, sy - 48 * s, 10 * s, 12 * s);
  x.strokeStyle = '#9a5a36'; x.lineWidth = 3 * s; x.beginPath(); x.arc(s0 + 46 * s, sy - 26 * s, 9 * s, -1.4, 1.4); x.stroke();
  x.fillStyle = '#b07a46'; x.beginPath(); x.ellipse(s0 + 82 * s, sy - 7 * s, 18 * s, 8 * s, 0, 0, Math.PI); x.fill();
  const [wx, wy, ww, wh] = a.win; x.fillStyle = '#8a5230'; x.fillRect(wx - 14 * s, wy + wh + 3 * s, ww + 28 * s, 6 * s);
  // the floor platform
  x.fillStyle = '#382220'; x.fillRect(a.inner[0] - 10 * s, fy + 2 * s, a.inner[2] - a.inner[0] + 20 * s, h - fy - 2 * s);
  x.fillStyle = '#58382c'; x.fillRect(a.inner[0] - 10 * s, fy + 2 * s, a.inner[2] - a.inner[0] + 20 * s, 2 * s);
  for (let i = 0; i < 60; i++) K.dab(x, a.inner[0] + K.rnd(i, 960) * (a.inner[2] - a.inner[0]), fy + 6 * s + K.rnd(i, 961) * (h - fy - 10 * s), 20 + K.rnd(i, 962) * 50, 3 + K.rnd(i, 963) * 4, 0, K.shade('#382220', (K.rnd(i, 964) - 0.5) * 0.3), 0.4, i);
  HOUSE = H0.c;
  HOUSED = K.tint(H0.c, '#1c2052', 0.62);        // the same room before the lamp: moonlit dark
  A = { x0: -HW / 2, y0: GY - fy / s, floorY: fy / s, inner: a.inner.map((v) => v / s), win: [wx / s, wy / s, ww / s, wh / s] };
}

// ------------------------------------------------------------------ the man
const wakeU = (t) => K.ease.inOutSine(K.prog(t, T.wake[0], T.wake[1]));
const lampOn = (t) => K.ease.inOutSine(K.prog(t, T.lamp[0], T.lamp[1]));
// asleep on his back (a standing figure turned on its side) -> sits up in the bed (the torso bends 90 degrees)
function sleeperPose(t) {
  const u = wakeU(t), br = 0.012 * Math.sin(t * 1.1) * (1 - u);
  return { ...K.standPose({ hands: [[K.lerp(-0.01, 0.1, u), K.lerp(-0.47, -0.4, u)], [K.lerp(0.03, 0.13, u), K.lerp(-0.46, -0.39, u)]], headTilt: K.lerp(0.12, 0.08, u) }), lean: Math.PI / 2 * u + br, feet: [[-0.01, 0, 0], [0.03, 0, 0]] };
}
function prayerPose(t) {
  const d = K.ease.inOutSine(K.prog(t, T.ruku[0], T.ruku[1])) * (1 - K.ease.inOutSine(K.prog(t, T.ruku[2], T.ruku[3])));
  return K.standPose({ lean: 1.38 * d, headTilt: 0.14 * (1 - d) + 0.1 * d, hands: [[K.lerp(0.07, 0.13, d), K.lerp(-0.62, -0.43, d)], [K.lerp(0.09, 0.15, d), K.lerp(-0.6, -0.43, d)]], feet: [[-0.04, 0, 0], [0.05, 0, 0]] });
}
// kneeling in remembrance; the right hand counts on its fingers (a small beat)
function dhikrPose(t) {
  const beat = Math.max(0, Math.sin((t - T.cut - 0.3) * 5.2)) ** 3;
  return K.kneelPose({ lean: 0.07, headTilt: 0.18 + 0.015 * Math.sin(t * 0.8), hands: [[0.12, -0.21], [0.155, -0.235 - 0.012 * beat]] });
}

// ------------------------------------------------------------------ camera
const FOCI = {
  wide: { f: [0, GY], s: 1500, z: 0.62 },
  wide2: { f: [-20, GY], s: 1500, z: 0.7 },
  bed: { f: [SL.X + 60, GY - 70], s: 1330, z: 1.5 },
  rug: { f: [PR.X - 40, GY - 130], s: 1320, z: 1.6 },
  rug2: { f: [PR.X - 10, GY - 110], s: 1340, z: 1.85 },
  kneel: { f: [PR.X + 10, GY - 100], s: 1380, z: 2.15 },
  kneel2: { f: [PR.X + 26, GY - 96], s: 1390, z: 2.4 },
  end: { f: [0, GY], s: 1620, z: 0.66 },
  end2: { f: [-10, GY], s: 1630, z: 0.7 },
};
// one cut (T.cut): from the standing prayer to him kneeling, closer
const CAMA = [[0, 'wide'], [1, 'wide'], [8.2, 'wide2'], [10.9, 'bed'], [12.6, 'rug'], [T.cut, 'rug2']];
const CAMB = [[T.cut, 'kneel'], [19.2, 'kneel2'], [21.2, 'end'], [27, 'end2']];
function camAt(t) {
  const CAMK = t < T.cut ? CAMA : CAMB;
  let i = 0; while (i < CAMK.length - 2 && t > CAMK[i + 1][0]) i++;
  const [ta, na] = CAMK[i], [tb, nb] = CAMK[i + 1], u = K.ease.inOutSine(K.clamp((t - ta) / (tb - ta))), P = FOCI[na], Q = FOCI[nb];
  const z = Math.exp(K.lerp(Math.log(P.z), Math.log(Q.z), u)), fx = K.lerp(P.f[0], Q.f[0], u), fy = K.lerp(P.f[1], Q.f[1], u), sy = K.lerp(P.s, Q.s, u);
  const cam = K.makeCam(); cam.z = z; cam.x = fx; cam.hy = sy - fy * z;
  return cam;
}
// the time-lapse: fast sky until the moon has set, then the slow last hours
const lapse = (t) => (t < 11 ? t * 22 : 242 + (t - 11) * 3);

// ------------------------------------------------------------------ frame
function draw(ctx, t) {
  const cam = camAt(t), L = lampOn(t);
  ctx.fillStyle = '#080a24'; ctx.fillRect(0, 0, K.W, Math.max(0, cam.hy + 40 - 1600));
  K.drawSky(ctx, SKY, 0, { drift: lapse(t) * 1.2 + cam.x * 0.03, y: cam.hy + 30 - 1600, h: 1600 });
  K.stars(ctx, t, { n: 200, y0: 20, y1: cam.hy - 30, a: 0.95, seed: 43, ox: -lapse(t) * 0.8 });
  // the full moon crossing the sky (the night's clock), east (left) to west (right)
  const mu = K.prog(t, MOON.t0, MOON.t1);
  if (mu > 0 && mu < 1) {
    const mx = K.lerp(40, 1040, mu) - cam.x * 0.03, my = cam.hy - 60 - Math.sin(Math.PI * mu) * 600;
    const a = K.clamp(Math.sin(Math.PI * mu) * 4);
    K.moon(ctx, mx, my, 40, a, { phase: 1, glowCol: '#b8c4ff' });
  }
  K.drawLayer(ctx, cam, HILLS);
  K.haze(ctx, cam.hy - 10, 70, '#3a3666', 0.3);
  K.drawLayer(ctx, cam, VILLAGE);
  K.haze(ctx, cam.hy + 40 * cam.z, 60, '#2e2a52', 0.25);
  K.drawLayer(ctx, cam, PLAIN);
  K.drawLayer(ctx, cam, PALMS);
  room(ctx, cam, t, L);
  K.drawLayer(ctx, cam, FG);
  // the lamp catches: a bloom of warm light fills the eye for a moment (and covers his getting up)
  const bl = Math.exp(-(((t - T.swap) / 0.2) ** 2));
  if (bl > 0.01) {
    const [lx, ly] = K.proj(cam, LAMP.X + 21, GY - LAMP.h - 18, 1);
    K.glow(ctx, lx, ly, 1500, '#ffc07a', 0.9 * bl);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.42 * bl; ctx.fillStyle = '#c87a3a'; ctx.fillRect(0, 0, K.W, K.H); ctx.restore();
  }
}

function room(ctx, cam, t, L) {
  const [ox, oy, z] = K.proj(cam, A.x0, A.y0, 1), P = (X, Y) => K.proj(cam, X, Y, 1);
  const [gx, gy] = P(0, GY + 14);
  ctx.save(); ctx.globalAlpha = 0.55; ctx.drawImage(K.glowSprite('#05030a'), gx - 560 * z, gy - 26 * z, 1120 * z, 52 * z); ctx.restore();
  ctx.drawImage(HOUSED, ox, oy, HW * z, HH * z);
  if (L > 0.003) { ctx.save(); ctx.globalAlpha = L; ctx.drawImage(HOUSE, ox, oy, HW * z, HH * z); ctx.restore(); }
  const fl = 0.9 + 0.05 * Math.sin(t * 7.3) + 0.03 * Math.sin(t * 13.1 + 1) + 0.02 * Math.sin(t * 21.7 + 2);
  // window: the night behind the house, stars wheeling with the time-lapse
  const [wx, wy, ww, wh] = A.win, w0 = P(A.x0 + wx, A.y0 + wy);
  ctx.save(); ctx.beginPath(); ctx.roundRect(w0[0], w0[1], ww * z, wh * z, (ww * z) / 2); ctx.clip();
  const wg = ctx.createLinearGradient(0, w0[1], 0, w0[1] + wh * z); wg.addColorStop(0, '#090c2c'); wg.addColorStop(1, '#262a62');
  ctx.fillStyle = wg; ctx.fillRect(w0[0], w0[1], ww * z, wh * z);
  for (let i = 0; i < 22; i++) {
    const u = ((K.rnd(i, 70) + lapse(t) * 0.0016) % 1), v = K.rnd(i, 71), r = (0.8 + 1.6 * Math.pow(K.rnd(i, 72), 3)) * z;
    const sx = w0[0] + (1.2 - 1.4 * u) * ww * z, sy = w0[1] + (0.08 + 0.84 * v) * wh * z + u * 10 * z;
    ctx.globalAlpha = (0.55 + 0.45 * Math.sin(t * (1 + K.rnd(i, 73) * 2) + i)) * (0.5 + 0.5 * K.rnd(i, 74)); ctx.fillStyle = '#fff4dc'; ctx.beginPath(); ctx.arc(sx, sy, r, 0, K.TAU); ctx.fill();
  }
  ctx.restore();
  // moonlight through the window onto the floor, faint, before the lamp
  const [ix0, iy0] = P(A.x0 + A.inner[0], A.y0 + A.inner[1]), [ix1, iy1] = P(A.x0 + A.inner[2], A.y0 + A.inner[3]);
  ctx.save(); ctx.beginPath(); ctx.rect(ix0, iy0, ix1 - ix0, iy1 - iy0); ctx.clip();
  K.glow(ctx, w0[0] + ww * z / 2, w0[1] + wh * z * 0.6, 200 * z, '#8a96e0', 0.1 * (1 - L), 'lighter', 1.3);
  const st = P(LAMP.X, GY), lampTop = [st[0], st[1] - (LAMP.h + 6) * z];
  K.glow(ctx, lampTop[0] + 40 * z, lampTop[1] - 60 * z, 680 * z, '#ffad5a', 0.4 * fl * L);
  // his shadow on the wall once the lamp burns (while he prays / remembers)
  const onRug = t >= T.swap ? 1 : 0;
  if (L > 0.01 && onRug > 0) {
    const [mx, my] = P(PR.X, GY);
    SHX.setTransform(1, 0, 0, 1, 0, 0); SHX.globalCompositeOperation = 'source-over'; SHX.clearRect(0, 0, K.W, K.H);
    drawPrayer(SHX, mx, my, z, t, null, true);
    SHX.globalCompositeOperation = 'source-in'; SHX.fillStyle = '#1a0c12'; SHX.fillRect(0, 0, K.W, K.H);
    ctx.globalAlpha = 0.24 * L; ctx.filter = `blur(${Math.max(1.5, 3 * z).toFixed(1)}px)`;
    const sc = 1.3, ax = lampTop[0], ay = lampTop[1] + 4 * z;
    ctx.setTransform(sc, 0, 0, sc, ax - sc * ax + 6 * z, ay - sc * ay - 30 * z);
    ctx.drawImage(SHC, 0, 0);
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = 'none'; ctx.globalAlpha = 1;
  }
  ctx.restore();
  // the lamp: stool, clay lamp; the flame catches at T.lamp
  const sw = 34 * z, sh = LAMP.h * z;
  ctx.fillStyle = K.mix('#2a1a20', '#5c3520', L); ctx.fillRect(st[0] - sw / 2 + 3 * z, st[1] - sh, 5 * z, sh); ctx.fillRect(st[0] + sw / 2 - 8 * z, st[1] - sh, 5 * z, sh);
  ctx.fillStyle = K.mix('#3a2428', '#8a5230', L); ctx.fillRect(st[0] - sw / 2, st[1] - sh - 6 * z, sw, 7 * z);
  const lp = [st[0], st[1] - sh - 6 * z];
  ctx.fillStyle = K.mix('#3e2a2a', '#9a6234', L); ctx.beginPath(); ctx.ellipse(lp[0], lp[1] - 6 * z, 17 * z, 7 * z, 0, 0, K.TAU); ctx.fill();
  ctx.beginPath(); ctx.moveTo(lp[0] + 10 * z, lp[1] - 9 * z); ctx.lineTo(lp[0] + 22 * z, lp[1] - 12 * z); ctx.lineTo(lp[0] + 20 * z, lp[1] - 7 * z); ctx.closePath(); ctx.fill();
  if (L > 0.01) {
    const fh = (15 + 3 * Math.sin(t * 9) + 1.5 * Math.sin(t * 15 + 1)) * z * L, fx = lp[0] + 21 * z, fyy = lp[1] - 12 * z, sway = Math.sin(t * 3.1) * 2 * z;
    K.glow(ctx, fx, fyy - fh * 0.5, 150 * z, '#ffb060', 0.55 * fl * L);
    ctx.fillStyle = '#ffd98a'; ctx.beginPath(); ctx.moveTo(fx - 4.5 * z, fyy); ctx.quadraticCurveTo(fx - 4 * z, fyy - fh * 0.6, fx + sway, fyy - fh); ctx.quadraticCurveTo(fx + 4.5 * z, fyy - fh * 0.6, fx + 4.5 * z, fyy); ctx.closePath(); ctx.fill();
    K.glow(ctx, fx, fyy - fh * 0.4, 46 * z, '#fff0c0', 0.75 * fl * L);
    // the spark of lighting it
    const sp = K.prog(t, T.lamp[0] - 0.1, T.lamp[0] + 0.5);
    if (sp > 0 && sp < 1) K.glow(ctx, fx, fyy - 6 * z, 60 * z, '#fff2c8', 0.9 * Math.sin(Math.PI * sp));
  }
  // the man: asleep -> sits up in the bed -> (lamp) -> stands in prayer on the rug -> kneels remembering Allah
  const light = {
    dir: -1, rim: K.mix('#8a9ae0', '#ffc46a', L), rimA: 0.55 + 0.3 * L * fl, rimW: 0.013, key: K.mix('#b8c4ff', '#ffdca0', L), keyA: 0.12 + 0.18 * L,
    amb: K.mix('#141a48', '#a0603a', L), ambA: K.lerp(0.42, 0.12, L), shadow: '#1a1028',
  };
  if (!onRug) sleeper(ctx, cam, t, light); else { emptyBed(ctx, cam, t); const [mx, my] = P(PR.X, GY); drawPrayer(ctx, mx, my, z, t, light, false); }
  K.glow(ctx, lampTop[0] + 160 * z, st[1] - 30 * z, 380 * z, '#ffb867', 0.18 * fl * L, 'lighter', 0.45);
}
function drawPrayer(ctx, mx, my, z, t, light, silhouette) {
  K.figure(ctx, mx, my, MH * z, 1, t < T.cut ? prayerPose(t) : dhikrPose(t), LOOK, light || {}, { shadow: !silhouette, shadowA: 0.4 });
}
// asleep on his back, head on the pillow; he sits up; the blanket lies over his legs and slides to his lap
const hipY = (u) => GY - BED.h - K.lerp(0.075, 0.1, u) * MH;
function blanket(ctx, cam, x0, x1, base, hgt, col, stripe) {
  const pts = [];
  for (let i = 0; i <= 26; i++) {
    const v = i / 26, X = K.lerp(x0, x1, v), edge = K.smooth(K.clamp(v / 0.08)) * K.smooth(K.clamp((1 - v) / 0.05));
    pts.push(K.proj(cam, X, base - hgt(v) * edge, 1));
  }
  const [bxL, byL] = K.proj(cam, x0 - 4, GY - BED.h + 10, 1), [bxR, byR] = K.proj(cam, x1 + 4, GY - BED.h + 14, 1);
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(bxL, byL); pts.forEach((p) => ctx.lineTo(p[0], p[1])); ctx.lineTo(bxR, byR); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = stripe; ctx.lineWidth = 2.5 * cam.z;
  for (let k = 1; k <= 3; k++) { ctx.beginPath(); pts.forEach((p, i) => { const y = Math.min(p[1] + k * 8 * cam.z, byL); i ? ctx.lineTo(p[0], y) : ctx.moveTo(p[0], y); }); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 2 * cam.z; ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke();
}
const blanketCol = (t) => [K.mix('#1e2c52', '#2f5d86', 0.3 + 0.7 * lampOn(t)), K.mix('#34467a', '#4f86b0', lampOn(t))];
function sleeper(ctx, cam, t, light) {
  const u = wakeU(t), s = MH * cam.z;
  const [hx, hy] = K.proj(cam, SL.X, hipY(u), 1);
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(-Math.PI / 2);
  K.figure(ctx, 0, 0.5 * s, s, 1, sleeperPose(t), LOOK, light, { shadow: false });
  ctx.restore();
  // the blanket: from his chest (asleep) / his waist (sitting up) to the foot of the bed, over the legs
  const [c0, c1] = blanketCol(t), x0 = K.lerp(SL.X - 0.3 * MH, SL.X - 0.02 * MH, u), x1 = BED.X1 - 6;
  blanket(ctx, cam, x0, x1, hipY(u) + 0.02 * MH, (v) => MH * (0.075 + 0.02 * Math.sin(Math.PI * v) + 0.025 * Math.exp(-(((v - 0.9) / 0.07) ** 2))), c0, c1);
}
// after he has risen: the blanket thrown back towards the foot of the bed
function emptyBed(ctx, cam, t) {
  const [c0, c1] = blanketCol(t);
  blanket(ctx, cam, BED.X1 - 0.62 * MH, BED.X1 - 6, GY - BED.h, (v) => MH * (0.03 + 0.05 * Math.sin(Math.PI * Math.min(1, v * 1.3)) ** 0.6), c0, c1);
}

function labelAt(key, t) {
  const cam = camAt(t);
  if (key === 'lastpart') { const [x, y] = K.proj(cam, SL.X + 40, GY - 0.95 * MH, 1); return [x, Math.max(380, y)]; }
  if (key === 'remember') { const [x, y] = K.proj(cam, PR.X + 30, GY - 0.92 * MH, 1); return [x, y]; }
  return null;
}

// ------------------------------------------------------------------ time map (pipeline/vo_retime.py)
// The voice-over needs more time on some lines: the shots play slower between those caption starts.
// Pairs [new time, old time]; the shots keep their old times, the captions and sounds (scene json) use the new ones.
const __TW = [[0.000, 0.000], [1.050, 1.050], [10.922, 8.400], [29.522, 27.000]];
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
  style: 'night_house', setup, draw: __twDraw, labelAt,
  labelStyle: 'plain', labelHalo: 0.5,
  hookRegion: { top: 250, bottom: 860 }, hookBias: 0.12,
  endRegion: { top: 240, bottom: 1060 }, endBias: 0.28,
  scrim: 0.34, vignette: 0.55, grain: 0.05,
};
