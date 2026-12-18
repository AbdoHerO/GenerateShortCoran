// h5382 «أقرب ما يكون العبد من ربه وهو ساجد، فأكثروا الدعاء» : STYLE "night_house" (r06).
// The picture is the hadith's own: a man praying alone at night in his house. He sits back on his heels, then goes
// down into sujud: hands, knees, toes and forehead on the ground («وَهُوَ سَاجِدٌ»; the explanation: he puts the highest
// and noblest part of his body, his forehead, on the ground in humility). He stays there, long, still, breathing,
// while the camera slowly comes close to his forehead on the rug and the stars drift past the window: the long
// prostration of one who makes much du'a in it («فَأَكْثِرُوا الدُّعَاءَ»).
// Nearness is shown only by his posture, the stillness, the warm lamp light and the camera: nothing rises from him,
// nothing comes from the sky, nothing stands for Allah. No text here: the core draws the title, the two verbatim
// labels, the hadith page, the source and the brand.
const MH = 380, GY = 300, HW = 880, HH = 680, PS = 2;   // man height, floor line, house size (world), paint scale
const MAN = { X: -196, facing: 1 };                    // his ground point (under the hip when kneeling)
const LAMP = { X: -352, h: 52 };                        // the oil lamp on its little stool, behind him (never in front of one who prays)
const DOWN = [4.6, 6.2];                                // kneeling -> sujud
let K, D, SKY, HILLS, PLAIN, PALMS, FG, HOUSE, A, SHC, SHX;
const LOOK = { skin: '#c69a74', beard: '#2f231c', robe: '#efe6d2', wrap: '#f6f0e2', wrapStyle: 'cap' };

// ------------------------------------------------------------------ the sujud rig (kneeling -> prostration)
// key poses of the going-down: sitting back on the heels, bending, the hands reach the ground, the forehead down.
// The hands end level with the shoulders; armK foreshortens the arms (the elbows are lifted out, towards us).
const SJ = [
  { u: 0, hx: -0.07, hy: -0.25, lean: 0, neck: 0, tilt: 0.1, h: [[0.11, -0.2], [0.13, -0.19]], k: [1, 1] },
  { u: 0.45, hx: -0.01, hy: -0.29, lean: 1.05, neck: 0.25, tilt: 0.45, h: [[0.27, -0.07], [0.3, -0.07]], k: [0.86, 0.92] },
  { u: 0.75, hx: 0.05, hy: -0.275, lean: 1.65, neck: 0.6, tilt: 0.9, h: [[0.25, -0.03], [0.28, -0.03]], k: [0.62, 0.75] },
  { u: 1, hx: 0.08, hy: -0.25, lean: 1.95, neck: 0.85, tilt: 1.2, h: [[0.22, -0.03], [0.25, -0.03]], k: [0.45, 0.6] },
];
function sujud(u, breath = 0) {
  u = K.clamp(u);
  let i = 0; while (i < SJ.length - 2 && u > SJ[i + 1].u) i++;
  const P = SJ[i], Q = SJ[i + 1], w = K.ease.inOutSine(K.clamp((u - P.u) / (Q.u - P.u))), l = (a, b) => K.lerp(a, b, w);
  return { mode: 'prostrate', u: K.ease.inOutSine(u), hip: [l(P.hx, Q.hx), l(P.hy, Q.hy) + breath], lean: l(P.lean, Q.lean) - breath * 0.6, neck: l(P.neck, Q.neck),
    headTilt: l(P.tilt, Q.tilt), hands: [[l(P.h[0][0], Q.h[0][0]), l(P.h[0][1], Q.h[0][1])], [l(P.h[1][0], Q.h[1][0]), l(P.h[1][1], Q.h[1][1])]],
    armK: [l(P.k[0], Q.k[0]), l(P.k[1], Q.k[1])], feet: [], sway: 0, bend: u < 0.4 ? [1, 1] : [-1, -1] };
}
const downU = (t) => K.prog(t, DOWN[0], DOWN[1]);
// a slow breath once he is down (the back rises and falls a little)
const breathAt = (t) => -0.0045 * Math.sin((t - DOWN[1]) * 1.25) * K.sstep(DOWN[1], DOWN[1] + 1, t);
function poseAt(t) {
  const u = downU(t);
  if (u <= 0) return { ...sujud(0), hip: [-0.07, -0.25 + 0.003 * Math.sin(t * 1.3)], headTilt: 0.1 + 0.02 * Math.sin(t * 0.9) };
  return sujud(u, breathAt(t));
}

// ------------------------------------------------------------------ painting (init)
function setup(k, d) {
  K = k; D = d;
  SKY = [K.paintSky({ w: 2160, h: 1500, stops: [[0, '#0b0d2a'], [0.35, '#1b1d45'], [0.72, '#33305a'], [1, '#4d3f66']], seed: 23, paint: 1, dabs: 1.2, jitter: 0.12, vary: 0.14,
    clouds: { y0: 0.12, y1: 0.74, cover: 0.42, col: '#29294e', lit: '#5d5684', litBottom: 0.6, sx: 520, sy: 80, alpha: 0.8 } })];
  const hills = K.paintRidge({ w: 2400, h: 320, seed: 61, top: 120, amp: 46, cells: 5, stops: [[0, '#2a2648'], [1, '#1c1a34']], paint: 0.8, rim: { col: '#8d86c0', a: 0.3, w: 2 } });
  HILLS = { variants: [hills.c], p: 0.22, x0: -1200, y0: -150, tile: true };
  const plain = K.paintRidge({ w: 2600, h: 1400, seed: 71, top: 34, amp: 6, cells: 7, paint: 1, dabs: 1.1, vary: 0.18,
    stops: [[0, '#4a3a52'], [0.05, '#3a2e44'], [0.3, '#2c2236'], [1, '#150f1c']], rim: { col: '#9d8fc2', a: 0.3, w: 2 }, deco: (x) => ground(x) });
  PLAIN = { variants: [plain.c], p: 1, x0: -1300, y0: -24, tile: true };
  PALMS = { variants: [paintPalms()], p: 1, x0: -1300, y0: GY - 860 };
  FG = { variants: [paintFG()], p: 1.35, x0: -1300, y0: GY + 300, tile: true };
  paintRoom();
  [SHC, SHX] = K.mk(K.W, K.H);
}
function ground(x) {
  // a trodden path to the door, stones, dry tufts
  for (let i = 0; i < 700; i++) {
    const cx = 1300 + (K.rnd(i, 400) - 0.5) * 900, cy = 300 + K.rnd(i, 401) * 120;
    K.dab(x, cx, cy, 40 + K.rnd(i, 402) * 120, 3 + K.rnd(i, 403) * 5, (K.rnd(i, 404) - 0.5) * 0.06, K.shade('#4b3c52', (K.rnd(i, 405) - 0.5) * 0.2), 0.3, i);
  }
  for (let i = 0; i < 150; i++) {
    const cx = K.rnd(i, 410) * 2600, cy = 40 + Math.pow(K.rnd(i, 411), 0.7) * 1200, r = 3 + K.rnd(i, 412) * 8 * (0.5 + cy / 700);
    x.fillStyle = K.shade('#231a29', (K.rnd(i, 413) - 0.5) * 0.3); x.beginPath(); x.ellipse(cx, cy, r * 1.6, r * 0.8, 0, 0, K.TAU); x.fill();
    x.fillStyle = 'rgba(190,180,230,0.16)'; x.beginPath(); x.ellipse(cx - r * 0.3, cy - r * 0.35, r * 0.8, r * 0.28, 0, 0, K.TAU); x.fill();
  }
  x.lineCap = 'round';
  for (let i = 0; i < 160; i++) {
    const cx = K.rnd(i, 420) * 2600, cy = 30 + K.rnd(i, 421) * 1100, s = 0.6 + cy / 600;
    if (Math.abs(cx - 1300) < 520 && cy < 420) continue;     // clear around the house
    x.strokeStyle = K.shade('#3e3a3a', (K.rnd(i, 422) - 0.5) * 0.3); x.lineWidth = 2 * s;
    for (let b = 0; b < 6; b++) { const a = -Math.PI / 2 + (b / 5 - 0.5) * 1.2, L = (9 + (b % 3) * 6) * s; x.beginPath(); x.moveTo(cx, cy); x.quadraticCurveTo(cx + Math.cos(a) * L * 0.4, cy + Math.sin(a) * L * 0.7, cx + Math.cos(a) * L, cy + Math.sin(a) * L); x.stroke(); }
  }
}
function palm(x, bx, by, h, lean, col, i) {
  const tx = bx + lean * h, ty = by - h;
  x.strokeStyle = col; x.lineCap = 'round';
  for (let s = 0; s < 14; s++) {   // ringed trunk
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
  palm(x, 1300 - 640, 860, 560, -0.12, '#18142a', 1);
  palm(x, 1300 - 760, 870, 430, 0.1, '#1d1830', 2);
  palm(x, 1300 + 640, 860, 500, 0.14, '#18142a', 3);
  // low earth wall on the right, a few bushes
  x.fillStyle = '#231c2e'; x.beginPath(); x.roundRect(1300 + 470, 800, 420, 70, 12); x.fill();
  x.fillStyle = 'rgba(160,150,210,0.14)'; x.fillRect(1300 + 476, 802, 408, 4);
  for (let i = 0; i < 9; i++) { x.fillStyle = K.shade('#1a1626', (K.rnd(i, 30) - 0.5) * 0.2); x.beginPath(); x.ellipse(1300 + (K.rnd(i, 31) - 0.5) * 2200, 860, 40 + K.rnd(i, 32) * 50, 26 + K.rnd(i, 33) * 22, 0, Math.PI, 0); x.fill(); }
  return c;
}
function paintFG() {
  const [c, x] = K.mk(2600, 600);
  x.filter = 'blur(6px)';
  for (let i = 0; i < 46; i++) {
    const cx = K.rnd(i, 500) * 2600, cy = 160 + K.rnd(i, 501) * 360, s = 0.8 + K.rnd(i, 502) * 1.3;
    if (K.rnd(i, 503) < 0.4) { x.fillStyle = K.shade('#120d17', (K.rnd(i, 504) - 0.5) * 0.3); x.beginPath(); x.ellipse(cx, cy + 40, 80 * s, 40 * s, 0, Math.PI, 0); x.fill(); continue; }
    x.strokeStyle = K.shade('#16111c', (K.rnd(i, 505) - 0.5) * 0.3); x.lineWidth = 7 * s; x.lineCap = 'round';
    for (let b = 0; b < 9; b++) { const a = -Math.PI / 2 + (b / 8 - 0.5) * 1.4, L = (70 + (b % 3) * 30) * s; x.beginPath(); x.moveTo(cx, cy + 60); x.quadraticCurveTo(cx + Math.cos(a) * L * 0.4, cy + 60 + Math.sin(a) * L * 0.7, cx + Math.cos(a) * L, cy + 60 + Math.sin(a) * L); x.stroke(); }
  }
  x.filter = 'none';
  return c;
}
// the room: the toolkit's cut-away house (painted at 2x for the close-up) + a prayer rug, a bed, a shelf with a jug
function paintRoom() {
  const w = HW * PS, h = HH * PS;
  const H0 = K.paintHouse({ w, h, wall: '#6e403e', wallD: '#3a2331', wood: '#a8643a', roof: '#4a2b2e', rug: '#6e2a28', win: '#2c3170', seed: 43 });
  const x = H0.c.getContext('2d'), a = H0.anchors, fy = a.floorY, s = PS;
  const X = (wx) => (wx + HW / 2) * s;     // world X -> canvas px
  // wooden floor boards along the floor line
  x.fillStyle = '#4a2a22'; x.fillRect(a.inner[0], fy - 3 * s, a.inner[2] - a.inner[0], 5 * s);
  // prayer rug: under his knees to beyond his forehead (fringe at both ends, a border, a simple lozenge band)
  const r0 = X(MAN.X - 0.27 * MH), r1 = X(MAN.X + 0.62 * MH), rh = 6 * s;
  x.fillStyle = '#7d2a2a'; x.fillRect(r0, fy - rh, r1 - r0, rh);
  x.fillStyle = '#c99a4e'; x.fillRect(r0, fy - rh, r1 - r0, 1.6 * s); x.fillRect(r0, fy - 1.8 * s, r1 - r0, 1.4 * s);
  x.fillStyle = '#2f3a6a'; for (let k = 0; k < 15; k++) { const cx = r0 + 14 * s + k * ((r1 - r0 - 28 * s) / 14); x.beginPath(); x.moveTo(cx, fy - rh + 1.8 * s); x.lineTo(cx + 3 * s, fy - rh / 2); x.lineTo(cx, fy - 2 * s); x.lineTo(cx - 3 * s, fy - rh / 2); x.closePath(); x.fill(); }
  x.strokeStyle = '#d8c39a'; x.lineWidth = 1.2 * s; for (const ex of [r0, r1]) for (let k = 0; k < 5; k++) { const yy = fy - rh + 0.8 * s + k * 1.2 * s; x.beginPath(); x.moveTo(ex, yy); x.lineTo(ex + (ex === r0 ? -5 : 5) * s, yy + 0.4 * s); x.stroke(); }
  // the bed on the right (wooden frame, mattress, blue blanket, pillow)
  const b0 = X(170), b1 = X(386), bt = fy - 50 * s;
  x.fillStyle = '#6a3d24'; for (const lx of [b0 + 4 * s, b1 - 12 * s]) x.fillRect(lx, bt, 8 * s, fy - bt);
  x.fillStyle = '#8a5230'; x.fillRect(b0, bt, b1 - b0, 9 * s); x.fillStyle = '#5a321e'; x.fillRect(b0, bt + 9 * s, b1 - b0, 3 * s);
  x.fillStyle = '#e6dcc6'; x.beginPath(); x.roundRect(b0 + 2 * s, bt - 16 * s, b1 - b0 - 4 * s, 17 * s, 6 * s); x.fill();
  x.fillStyle = '#2f5d86'; x.beginPath(); x.moveTo(b0 + 2 * s, bt - 12 * s); x.quadraticCurveTo(b0 + (b1 - b0) * 0.3, bt - 22 * s, b0 + (b1 - b0) * 0.72, bt - 16 * s);
  x.lineTo(b0 + (b1 - b0) * 0.74, bt + 6 * s); x.lineTo(b0 + 2 * s, bt + 6 * s); x.closePath(); x.fill();
  x.strokeStyle = '#4f86b0'; x.lineWidth = 2 * s; for (let k = 1; k < 4; k++) { const yy = bt - 12 * s + k * 4.5 * s; x.beginPath(); x.moveTo(b0 + 4 * s, yy); x.lineTo(b0 + (b1 - b0) * 0.73, yy - 1.5 * s); x.stroke(); }
  x.fillStyle = '#f0e8d6'; x.beginPath(); x.ellipse(b1 - 34 * s, bt - 18 * s, 28 * s, 10 * s, -0.08, 0, K.TAU); x.fill();
  // a shelf on the wall behind him: a clay jug and a bowl
  const s0 = X(-386), s1 = X(-276), sy = fy - 300 * s;
  x.fillStyle = '#7a4a2c'; x.fillRect(s0, sy, s1 - s0, 6 * s); x.fillStyle = '#4e2e1c'; x.fillRect(s0 + 8 * s, sy + 6 * s, 5 * s, 14 * s); x.fillRect(s1 - 13 * s, sy + 6 * s, 5 * s, 14 * s);
  x.fillStyle = '#9a5a36'; x.beginPath(); x.ellipse(s0 + 30 * s, sy - 20 * s, 15 * s, 20 * s, 0, 0, K.TAU); x.fill(); x.fillRect(s0 + 25 * s, sy - 48 * s, 10 * s, 12 * s);
  x.strokeStyle = '#9a5a36'; x.lineWidth = 3 * s; x.beginPath(); x.arc(s0 + 46 * s, sy - 26 * s, 9 * s, -1.4, 1.4); x.stroke();
  x.fillStyle = 'rgba(255,230,190,0.25)'; x.beginPath(); x.ellipse(s0 + 25 * s, sy - 26 * s, 4 * s, 9 * s, 0, 0, K.TAU); x.fill();
  x.fillStyle = '#b07a46'; x.beginPath(); x.ellipse(s0 + 82 * s, sy - 7 * s, 18 * s, 8 * s, 0, 0, Math.PI); x.fill();
  // window sill
  const [wx, wy, ww, wh] = a.win; x.fillStyle = '#8a5230'; x.fillRect(wx - 14 * s, wy + wh + 3 * s, ww + 28 * s, 6 * s);
  // the floor: a low earthen platform under the room, its edge catching a little moonlight
  x.fillStyle = '#3a2420'; x.fillRect(a.inner[0] - 10 * s, fy + 2 * s, a.inner[2] - a.inner[0] + 20 * s, h - fy - 2 * s);
  x.fillStyle = '#5a3a2e'; x.fillRect(a.inner[0] - 10 * s, fy + 2 * s, a.inner[2] - a.inner[0] + 20 * s, 2 * s);
  for (let i = 0; i < 60; i++) K.dab(x, a.inner[0] + K.rnd(i, 960) * (a.inner[2] - a.inner[0]), fy + 6 * s + K.rnd(i, 961) * (h - fy - 10 * s), 20 + K.rnd(i, 962) * 50, 3 + K.rnd(i, 963) * 4, 0, K.shade('#3a2420', (K.rnd(i, 964) - 0.5) * 0.3), 0.4, i);
  HOUSE = { c: H0.c, x0: -HW / 2, y0: GY - fy / s };
  A = { floorY: fy / s, inner: a.inner.map((v) => v / s), win: [wx / s, wy / s, ww / s, wh / s] };
}

// ------------------------------------------------------------------ camera
// one long, slow push-in from the house in the night to his forehead on the rug, then back out for the hadith page.
// focus: a world point and where it sits on the screen; the zoom is interpolated in log space (constant feel)
const HEAD = [MAN.X + 0.44 * MH, GY - 26], FOC = [MAN.X + 0.1 * MH, GY - 30];
function camAt(t) {
  const K3 = (kf) => K.keys(t, kf, K.ease.inOutSine);
  const z = Math.exp(K3([[0, Math.log(0.76)], [1.0, Math.log(0.76)], [15.4, Math.log(2.45)], [17.8, Math.log(0.8)], [23, Math.log(0.76)]]));
  const fx = K3([[0, 0], [1.0, 0], [15.4, FOC[0]], [17.8, -20], [23, -20]]), fy = K3([[0, GY], [1.0, GY], [15.4, FOC[1]], [17.8, GY], [23, GY]]);
  const sx = 540, sy = K3([[0, 1500], [1.0, 1500], [15.4, 1420], [17.8, 1600], [23, 1600]]);
  const cam = K.makeCam();
  cam.z = z; cam.x = fx - (sx - cam.cx) / z; cam.hy = sy - fy * z;
  return cam;
}

// ------------------------------------------------------------------ frame
function draw(ctx, t) {
  const cam = camAt(t), z = cam.z;
  K.drawSky(ctx, SKY, 0, { drift: t * 4 + cam.x * 0.03, y: cam.hy + 20 - 1500, h: 1500 });
  K.stars(ctx, t, { n: 170, y0: 20, y1: cam.hy - 40, a: 0.9, seed: 33, ox: -t * 1.5 });
  K.moon(ctx, 905 - cam.x * 0.04, cam.hy - 250, 32, 1, { phase: 0.2, side: -1, darkCol: '#1b1d42' });
  K.drawLayer(ctx, cam, HILLS);
  K.haze(ctx, cam.hy + 4, 60, '#4b3f6c', 0.35);
  K.drawLayer(ctx, cam, PLAIN);
  K.drawLayer(ctx, cam, PALMS);
  room(ctx, cam, t);
  K.drawLayer(ctx, cam, FG);
  // the night closes in around the lamp light as we come near
  const close = K.clamp((z - 0.8) / 1.2);
  if (close > 0) {
    const [hx, hy] = K.proj(cam, HEAD[0] - 60, HEAD[1] - 60, 1);
    const g = ctx.createRadialGradient(hx, hy, 260, hx, hy, 1250);
    g.addColorStop(0, 'rgba(8,5,16,0)'); g.addColorStop(1, `rgba(8,5,16,${0.55 * close})`);
    ctx.fillStyle = g; ctx.fillRect(0, 0, K.W, K.H);
  }
}

function room(ctx, cam, t) {
  const [ox, oy, z] = K.proj(cam, HOUSE.x0, HOUSE.y0, 1);
  const P = (X, Y) => K.proj(cam, X, Y, 1);
  // contact shadow of the house on the ground
  const [gx, gy] = P(0, GY + 14);
  ctx.save(); ctx.globalAlpha = 0.55; ctx.drawImage(K.glowSprite('#05030a'), gx - 560 * z, gy - 26 * z, 1120 * z, 52 * z); ctx.restore();
  ctx.drawImage(HOUSE.c, ox, oy, HW * z, HH * z);
  const fl = 0.9 + 0.05 * Math.sin(t * 7.3) + 0.03 * Math.sin(t * 13.1 + 1) + 0.02 * Math.sin(t * 21.7 + 2);
  const lampP = P(LAMP.X, GY - LAMP.h - 14);
  // the window: the night sky behind the house, its stars drifting slowly (the long night)
  const [wx, wy, ww, wh] = A.win, w0 = P(HOUSE.x0 + wx, HOUSE.y0 + wy);
  ctx.save(); ctx.beginPath(); ctx.roundRect(w0[0], w0[1], ww * z, wh * z, (ww * z) / 2); ctx.clip();
  const wg = ctx.createLinearGradient(0, w0[1], 0, w0[1] + wh * z); wg.addColorStop(0, '#0a0e30'); wg.addColorStop(1, '#2a2d66');
  ctx.fillStyle = wg; ctx.fillRect(w0[0], w0[1], ww * z, wh * z);
  for (let i = 0; i < 22; i++) {
    const u = ((K.rnd(i, 70) + t * 0.012) % 1), v = K.rnd(i, 71), r = (0.8 + 1.6 * Math.pow(K.rnd(i, 72), 3)) * z;
    const sx = w0[0] + (1.2 - 1.4 * u) * ww * z, sy = w0[1] + (0.08 + 0.84 * v) * wh * z + u * 10 * z;
    const tw = 0.55 + 0.45 * Math.sin(t * (1 + K.rnd(i, 73) * 2) + i);
    ctx.globalAlpha = tw * (0.5 + 0.5 * K.rnd(i, 74)); ctx.fillStyle = '#fff4dc'; ctx.beginPath(); ctx.arc(sx, sy, r, 0, K.TAU); ctx.fill();
  }
  ctx.restore();
  // warm lamp light on the back wall and the floor (behind him)
  const [ix0, iy0] = P(HOUSE.x0 + A.inner[0], HOUSE.y0 + A.inner[1]), [ix1, iy1] = P(HOUSE.x0 + A.inner[2], HOUSE.y0 + A.inner[3]);
  ctx.save(); ctx.beginPath(); ctx.rect(ix0, iy0, ix1 - ix0, iy1 - iy0); ctx.clip();
  K.glow(ctx, lampP[0] + 60 * z, lampP[1] - 60 * z, 640 * z, '#ffad5a', 0.38 * fl);
  // his shadow on the wall, thrown up and to the left by the lamp (soft, a little larger than him)
  const pose = poseAt(t), [mx, my] = P(MAN.X, GY);
  SHX.setTransform(1, 0, 0, 1, 0, 0); SHX.globalCompositeOperation = 'source-over'; SHX.clearRect(0, 0, K.W, K.H);
  K.figure(SHX, mx, my, MH * z, MAN.facing, pose, LOOK, {}, { shadow: false });
  SHX.globalCompositeOperation = 'source-in'; SHX.fillStyle = '#1a0c12'; SHX.fillRect(0, 0, K.W, K.H);
  ctx.globalAlpha = 0.24; ctx.filter = `blur(${Math.max(1.5, 3 * z).toFixed(1)}px)`;
  const sc = 1.28, ax = lampP[0], ay = lampP[1] + 10 * z;
  ctx.setTransform(sc, 0, 0, sc, ax - sc * ax + 10 * z, ay - sc * ay - 40 * z);
  ctx.drawImage(SHC, 0, 0);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = 'none'; ctx.globalAlpha = 1;
  ctx.restore();
  // the lamp stool and the clay oil lamp
  const st = P(LAMP.X, GY), sw = 34 * z, sh = LAMP.h * z;
  ctx.fillStyle = '#5c3520'; ctx.fillRect(st[0] - sw / 2 + 3 * z, st[1] - sh, 5 * z, sh); ctx.fillRect(st[0] + sw / 2 - 8 * z, st[1] - sh, 5 * z, sh);
  ctx.fillStyle = '#8a5230'; ctx.fillRect(st[0] - sw / 2, st[1] - sh - 6 * z, sw, 7 * z);
  const lp = [st[0], st[1] - sh - 6 * z];
  ctx.fillStyle = '#9a6234'; ctx.beginPath(); ctx.ellipse(lp[0], lp[1] - 6 * z, 17 * z, 7 * z, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#7a4a26'; ctx.beginPath(); ctx.moveTo(lp[0] + 10 * z, lp[1] - 9 * z); ctx.lineTo(lp[0] + 22 * z, lp[1] - 12 * z); ctx.lineTo(lp[0] + 20 * z, lp[1] - 7 * z); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#c08a50'; ctx.beginPath(); ctx.ellipse(lp[0], lp[1] - 10 * z, 10 * z, 3.5 * z, 0, 0, K.TAU); ctx.fill();
  const fh = (15 + 3 * Math.sin(t * 9) + 1.5 * Math.sin(t * 15 + 1)) * z, fx = lp[0] + 21 * z, fyy = lp[1] - 12 * z, sway = Math.sin(t * 3.1) * 2 * z;
  K.glow(ctx, fx, fyy - fh * 0.5, 150 * z, '#ffb060', 0.55 * fl);
  ctx.fillStyle = '#ffd98a'; ctx.beginPath(); ctx.moveTo(fx - 4.5 * z, fyy); ctx.quadraticCurveTo(fx - 4 * z, fyy - fh * 0.6, fx + sway, fyy - fh); ctx.quadraticCurveTo(fx + 4.5 * z, fyy - fh * 0.6, fx + 4.5 * z, fyy); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#fff6da'; ctx.beginPath(); ctx.ellipse(fx, fyy - fh * 0.28, 2 * z, 4.5 * z, 0, 0, K.TAU); ctx.fill();
  K.glow(ctx, fx, fyy - fh * 0.4, 46 * z, '#fff0c0', 0.75 * fl);
  // the man
  K.figure(ctx, mx, my, MH * z, MAN.facing, pose, LOOK,
    { dir: -1, rim: '#ffc46a', rimA: 0.85 * fl, rimW: 0.014, key: '#ffdca0', keyA: 0.32, amb: '#a0603a', ambA: 0.13, shadow: '#2a1420' }, { shadowA: 0.42 });
  // lamp light pooling on the rug and on him (additive, soft)
  K.glow(ctx, fx + 150 * z, st[1] - 30 * z, 380 * z, '#ffb867', 0.2 * fl, 'lighter', 0.45);
  // dust in the lamp light
  ctx.save(); ctx.beginPath(); ctx.rect(ix0, iy0, ix1 - ix0, iy1 - iy0); ctx.clip();
  for (let i = 0; i < 26; i++) {
    const u = (K.rnd(i, 90) + t * (0.01 + 0.012 * K.rnd(i, 91))) % 1, X = LAMP.X - 40 + K.rnd(i, 92) * 520 + Math.sin(t * 0.4 + i) * 14, Y = GY - 40 - u * 420;
    const [px, py] = P(X, Y), a = 0.35 * Math.sin(Math.PI * u) * (0.5 + 0.5 * Math.sin(t * 1.3 + i * 2));
    K.glow(ctx, px, py, 4 * z + 1, '#ffe0a8', a);
  }
  ctx.restore();
}

function labelAt(key, t) {
  const cam = camAt(t);
  if (key === 'sajid') { const [x, y] = K.proj(cam, MAN.X + 0.1 * MH, GY - 0.44 * MH, 1); return [x, y]; }
  if (key === 'dua') { const [x, y] = K.proj(cam, MAN.X + 0.16 * MH, GY - 0.5 * MH, 1); return [x, y]; }
  return null;
}

export default {
  style: 'night_house', setup, draw, labelAt,
  labelStyle: 'plain', labelHalo: 0.5,
  hookRegion: { top: 250, bottom: 860 }, hookBias: 0.12,
  endRegion: { top: 240, bottom: 1020 }, endBias: 0.3,
  scrim: 0.32, vignette: 0.55, grain: 0.05,
};
