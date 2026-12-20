// h3715 «رُبَّ أَشْعَثَ مَدْفُوعٍ بِالْأَبْوَابِ لَوْ أَقْسَمَ عَلَى اللهِ لَأَبَرَّهُ» (Abu Hurayrah; Muslim) : STORY EPISODE for a SAYING
// (an everyday situation, no named person, no claimed historical event). Built only from the hadith and its HadeethEnc
// explanation: a man «مُتَلَبِّد الشَّعَر مُغْبَرَّه، لا يَدهنه ولا يُكثر غسله، لا قدْر له عند الناس فهم يدفعونه عن أبوابهم، ويطردونه
// عنهم احتقارًا له»; and its lessons: «الله لا ينظر إلى صورة العبد ولكن ينظر إلى القلوب والأعمال»، «التواضع لله والتذلل له سبب في
// إجابة الدعاء». A hill town of stepped lanes, late afternoon to night:
//   0 cover   at a fine carved door: the householder waves the dusty man away from his threshold
//   1 hook + narrator line: the hill town in the low sun (houses climbing a stepped lane, the valley below, birds going home);
//     the camera cranes down to the street where a dusty, barefoot man walks in
//   2 travelling: he walks slowly and starts up the steps; dust at his feet
//   3 «رب أشعث» close: matted, dusty hair stirring in the wind, a patched robe; he wipes his brow and looks up the lane
//   4 «مدفوع بالأبواب» the first door: he greets, knocks; the door opens; the householder looks him over, waves him off with
//     the back of his hand and shuts the door; he bows his head, a hand on his chest, and goes on (no anger, no argument)
//   5 the second door: two men on the bench by a doorway; he greets them; one lifts his palm and waves him on, the other turns
//     away; he nods and walks on
//   6 the third: a gatekeeper bars a courtyard gate with his palm, shakes his head, points back down the lane, goes in and
//     closes the gate; he stands, a hand on his chest
//   7 dusk deepens: he climbs the path above the last houses to the open hilltop
//   8 he reaches a rock, brushes the dust from his robe and sits
//   9 «لو أقسم على الله لأبره» he raises his hands, humble; the camera pulls back. NOTHING answers on screen: no light, no sky
//     effect, no sign; the oath stays words in the caption (the night simply falls as it has all along)
//  10 wide, rising: the lit town below, the small man on the dark hill; the hadith pages, the source, the brand.
// The three captions build up one under the other (top centre). Faceless adult men only; no women, no children; no violence
// (nobody touches him: a raised palm, a turned shoulder, a closed door). Nothing for Allah; the Prophet ﷺ is never shown and no
// figure stands for him. No text here: every string comes from render_data.
const MH = 360, GY = 300, W = 1080, H = 1920, PS = 1.4;
let K, D, BUF, BUFX, LO, LOX;
const ANCH = {}, A = {};

const LK = {
  // the dishevelled man: sun-darkened skin, matted dark hair, unkempt beard, a faded, patched, dusty robe, barefoot
  A: { skin: '#9c6e4e', beard: '#33281e', robe: '#8a7a60', wrap: '#3a2e22', wrapStyle: 'cap', trousers: '#5a4c3c' },
  // the householder at the carved door: teal robe, cream cloak, white turban, grey beard
  H1: { skin: '#c49a78', beard: '#a39c92', robe: '#2a5a5e', robe2: '#ece2cc', cloak: true, wrap: '#fbf6ea', wrapStyle: 'turban', trousers: '#2a3a3a' },
  // the two men on the bench
  H2: { skin: '#c09272', beard: '#3a2c22', robe: '#7a3a30', wrap: '#efe8da', wrapStyle: 'turban', trousers: '#4a3430' },
  H3: { skin: '#b88a66', beard: '#6e6860', robe: '#4a5a8a', wrap: '#e2d8c2', wrapStyle: 'ghutra', trousers: '#3a4050' },
  // the gatekeeper
  G: { skin: '#b4865f', beard: '#1e1612', robe: '#a8804e', robe2: '#5e4630', cloak: true, wrap: '#ece2cc', wrapStyle: 'turban', trousers: '#4a3a2a' },
};

// ------------------------------------------------------------------ time of day (late afternoon → sunset → dusk → night)
const BASEP = { top: '#4b7cba', mid: '#8db2d6', low: '#e7d8bf', hor: '#f7d9aa', sunA: 1, sunX: 0.5, sunH: 300, cw: 0.2, cloudA: 0.7,
  grade: '#ffe9cc', gradeA: 0.12, rim: '#ffd9a2', rimA: 0.6, key: '#fff0d2', keyA: 0.18, dir: -1, hazeC: '#f3dcb8', hazeA: 0.3,
  dust: 0.2, shadowA: 0.42, glowC: '#ffe0a8', glowA: 0.1, shadowL: 1, night: 0 };
const T = (o) => ({ ...BASEP, ...o });
const TOD = {
  golden: T({ top: '#4a6aa0', mid: '#b4a894', low: '#f0c896', hor: '#ffc27c', sunX: 0.14, sunH: 360, cw: 0.45, grade: '#ffd8aa', gradeA: 0.22,
    rim: '#ffc47c', rimA: 0.8, key: '#ffd49c', keyA: 0.24, dir: -1, dust: 0.3, glowC: '#ffbe70', glowA: 0.14, shadowL: 1.35 }),
  sunset: T({ top: '#3a4878', mid: '#a47a84', low: '#f2a878', hor: '#ff9e5c', sunX: 0.1, sunH: 110, sunA: 0.85, cw: 0.7, cloudA: 0.85, grade: '#f2b088', gradeA: 0.3,
    rim: '#ff9a58', rimA: 0.8, key: '#ffb47a', keyA: 0.2, dir: -1, hazeC: '#e8a88a', hazeA: 0.34, dust: 0.22, glowC: '#ff9450', glowA: 0.16, shadowL: 1.6, night: 0.1 }),
  dusk: T({ top: '#262f5c', mid: '#6e5a7e', low: '#c8847a', hor: '#e8946a', sunA: 0, cw: 0.75, cloudA: 0.7, grade: '#c89ab0', gradeA: 0.38,
    rim: '#ff9e6a', rimA: 0.5, key: '#ffb88a', keyA: 0.12, dir: -1, hazeC: '#a88a9c', hazeA: 0.32, dust: 0.08, glowC: '#ff8a5a', glowA: 0.08,
    shadowL: 0.4, shadowA: 0.32, night: 0.45 }),
  night: T({ top: '#0f1634', mid: '#2a2f5a', low: '#5c4a6e', hor: '#86607a', sunA: 0, cw: 0.8, cloudA: 0.35, grade: '#7c88bc', gradeA: 0.46,
    rim: '#ffb070', rimA: 0.35, key: '#ffc890', keyA: 0.08, dir: -1, hazeC: '#4e5078', hazeA: 0.3, dust: 0.04, glowA: 0, shadowL: 0.1,
    shadowA: 0.26, night: 1 }),
};
function todAt(t) {
  // the night is complete before the last caption: during «لو أقسم على الله لأبره» the sky does not change at all
  return K.palAt(t, [[0, TOD.golden], [12, TOD.golden], [22, TOD.sunset], [31, TOD.dusk], [39.5, TOD.night], [61, TOD.night]]);
}
// windows are lit one after another from sunset on (each its own moment)
const winOn = (t, i) => { const a = 23 + ((i * 7 + 3) % 13) * 1.05; return io(t, a, a + 0.8); };

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const REST = [[-0.02, -0.5], [0.02, -0.49]];
const CHEST = [0.065, -0.66];
const breathe = (t, ph = 0) => 0.006 * Math.sin(t * 1.9 + ph);
function turn(t, a, from, to, d = 0.3) {
  if (t <= a) return from; if (t >= a + d) return to;
  const u = (t - a) / d, f = K.lerp(from, to, (1 - Math.cos(Math.PI * u)) / 2);
  return Math.sign(f || to) * Math.max(0.14, Math.abs(f));
}
const cm = (X, z, hy) => ({ x: X, y: 0, z, hy, cx: W / 2 });
const cl = (X, z, sy, Y = GY) => cm(X, z, sy - Y * z);
function light(P, o = {}) {
  const sh = o.shade ?? 0;
  return { dir: o.dir ?? P.dir, rim: P.rim, rimA: (o.rimA ?? P.rimA) * (1 - 0.55 * sh), key: P.key, keyA: P.keyA * (1 - 0.6 * sh),
    amb: sh > 0 ? '#3a2616' : (P.night > 0.3 ? '#2a3058' : '#ffe8c4'), ambA: sh > 0 ? 0.16 * sh : (P.night > 0.3 ? 0.1 * P.night : 0.04), shadow: '#24182a', tex: 0.12 };
}
function bodyPt(a, p) {
  const P = a.pose, hip = P.hip, lean = P.lean || 0, f = a.facing, s = MH * (a.sc || 1);
  const q = [p[0] + hip[0], p[1] + hip[1] + 0.5], dx = q[0] - hip[0], dy = q[1] - hip[1], c = Math.cos(lean), sn = Math.sin(lean);
  const r = [hip[0] + dx * c - dy * sn, hip[1] + dx * sn + dy * c];
  return [a.X + f * r[0] * s, a.Y + r[1] * s];
}
function handScr(a, i) { const h = a.pose._hands?.[i] || a.pose.hands[i]; return [a.sx + a.facing * h[0] * a.s, a.sy + h[1] * a.s]; }
const locScr = (a, p) => [a.sx + a.facing * p[0] * a.s, a.sy + p[1] * a.s];
const scrOf = (cam, p) => K.proj(cam, p[0], p[1], 1);
function castShadow(ctx, sx, sy, s, P, al = 1) {
  const L = P.shadowL;
  if (L <= 0.05) return;
  ctx.save(); ctx.globalAlpha = 0.2 * Math.min(1, L) * al;
  ctx.translate(sx, sy); ctx.transform(1, 0, -P.dir * L * 0.9, 0.12, 0, 0);
  ctx.drawImage(K.glowSprite('#1a0e06'), -s * 0.16, -s * 1.0, s * 0.32, s * 1.0);
  ctx.restore();
}
function man(ctx, cam, a, P, o = {}) {
  const [x, y, z] = K.proj(cam, a.X, a.Y, 1), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  a.sx = x; a.sy = y; a.s = s;
  if (x < -s || x > W + s || al <= 0.01) return a;
  const L = o.L || light(P, o);
  if (!o.noShadow && P && a.pose.mode === 'stand') castShadow(ctx, x, y, s, P, al * (1 - 0.8 * (o.shade ?? 0)));
  K.figure(ctx, x, y, s, a.facing, a.pose, a.look, L, { shadowA: (P ? P.shadowA : 0.4) * al, alpha: al });
  if (a.patch) patches(ctx, cam, a);
  return a;
}
// the weaver's robe: sewn patches placed on the body so they follow the pose
function patches(ctx, cam, a) {
  if ((a.alpha ?? 1) < 0.5) return;
  const spots = a.pose.mode === 'stand' ? [[0.03, -0.32, 0.07, 0.06, '#5e5040'], [-0.045, -0.66, 0.05, 0.055, '#9a8a6e'], [0.01, -0.13, 0.06, 0.05, '#9a8a6e']]
    : [[-0.02, -0.4, 0.05, 0.05, '#9a8a6e'], [0.03, -0.55, 0.045, 0.045, '#5e5040']];
  for (const [px, py, w, h, c] of spots) {
    const p = scrOf(cam, bodyPt(a, [px, py])), s = a.s;
    ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate((a.pose.lean || 0) * a.facing);
    ctx.fillStyle = c; ctx.beginPath(); ctx.roundRect(-w * s / 2, -h * s / 2, w * s, h * s, s * 0.006); ctx.fill();
    ctx.strokeStyle = K.rgba('#2e2418', 0.55); ctx.lineWidth = Math.max(1, s * 0.0032); ctx.setLineDash([s * 0.008, s * 0.006]);
    ctx.strokeRect(-w * s / 2 + s * 0.004, -h * s / 2 + s * 0.004, w * s - s * 0.008, h * s - s * 0.008);
    ctx.restore();
  }
}
const walk = (a, dist, lean = 0.05) => { a.pose = K.walkPose(dist / MH, { lean, stride: 0.5 }); return a; };


function wallTex(x, w, h, col, seed, dens = 240) {
  for (let i = 0; i < (w * h) / dens; i++) {
    const cx = K.rnd(i, seed) * w, cy = -K.rnd(i, seed + 1) * h;
    K.dab(x, cx, cy, 18 + K.rnd(i, seed + 2) * 60, 3 + K.rnd(i, seed + 3) * 7, (K.rnd(i, seed + 4) - 0.5) * 0.25, K.shade(col, (K.rnd(i, seed + 5) - 0.5) * 0.14), 0.28, i + seed * 1000, 3);
  }
}
function ashlar(x, w, y0, y1, col, seed) {
  x.strokeStyle = K.rgba(K.shade(col, -0.4), 0.14); x.lineWidth = 1.5;
  for (let r = 0, y = y0; y > y1; r++, y -= 34) {
    x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke();
    for (let u = (r % 2) * 40 + K.rnd(r, seed) * 30; u < w; u += 80 + K.rnd(r * 7 + Math.floor(u), seed) * 16) { x.beginPath(); x.moveTo(u, y); x.lineTo(u, y - 34); x.stroke(); }
  }
}
function paintClouds() {
  const base = K.paintSky({ w: 2160, h: 900, seed: 41, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.2, y1: 0.8, cover: 0.34, col: '#c9cfdc', lit: '#ffffff', litBottom: 0.75, sx: 700, sy: 70, flat: false } });
  return [base, K.tint(base, '#ff9c70', 0.6, { lift: '#ff8a70', liftA: 0.14 })];
}

function grade(ctx, P) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.gradeA; ctx.fillStyle = P.grade; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function finish(ctx, cam, t, P, lamps) {
  grade(ctx, P);
  for (const L of lamps) K.glow(ctx, L[0], L[1], L[2], '#ffb45a', L[3], 'lighter');
  if (P.glowA > 0) K.glow(ctx, P.sunX * W, cam.hy - 40 * cam.z - P.sunH * 0.6, 1300, P.glowC, P.glowA, 'lighter', 0.55);
  if (P.dust > 0.02) K.motes(ctx, t, { n: 26, y0: 500, y1: 1700, col: '#ffe8bf', a: P.dust, r: [1.2, 3], rise: 8, seed: 97 });
}
function soft(dst, q, fn) {
  LOX.setTransform(1, 0, 0, 1, 0, 0); LOX.globalAlpha = 1; LOX.globalCompositeOperation = 'source-over'; LOX.clearRect(0, 0, LO.width, LO.height);
  LOX.setTransform(q, 0, 0, q, 0, 0); fn(LOX); LOX.setTransform(1, 0, 0, 1, 0, 0);
  dst.save(); dst.imageSmoothingEnabled = true; dst.imageSmoothingQuality = 'high';
  dst.drawImage(LO, 0, 0, W * q, H * q, 0, 0, W, H); dst.restore();
}

// 2-D keyframes [[t, [x, y]], ...]
const kp = (t, k) => [kf(t, k.map(([tt, p]) => [tt, p[0]])), kf(t, k.map(([tt, p]) => [tt, p[1]]))];

// ------------------------------------------------------------------ the stepped lane (world X → ground Y)
// flights of 8 steps (run 48, rise 22) between landings; a rough path up to the hilltop
const SEG = [[-1e5, 0, 300, 300, 'f'], [0, 384, 300, 124, 's'], [384, 904, 124, 124, 'f'], [904, 1288, 124, -52, 's'], [1288, 1808, -52, -52, 'f'],
  [1808, 2192, -52, -228, 's'], [2192, 2712, -228, -228, 'f'], [2712, 3300, -228, -400, 'h'], [3300, 1e5, -400, -400, 'f']];
const NST = 8, RISE = 22, RUN = 48, BAND = 38;
const segOf = (X) => SEG.find((s) => X < s[1]) || SEG[SEG.length - 1];
function gy(X) {
  const s = segOf(X);
  if (s[4] === 'f') return s[2];
  if (s[4] === 's') return s[2] - (Math.min(NST - 1, Math.floor((X - s[0]) / RUN)) + 1) * RISE;
  const u = (X - s[0]) / (s[1] - s[0]); return s[2] + (s[3] - s[2]) * (0.5 - 0.5 * Math.cos(Math.PI * u));
}
// where a walker's feet are (smooth over the steps)
function gyS(X) { const s = segOf(X); if (s[4] === 's') return s[2] + (s[3] - s[2]) * K.clamp((X - s[0]) / (s[1] - s[0])); return gy(X); }
function lanePts(Xa, Xb) {
  const pts = [[Xa, gy(Xa)]];
  for (const s of SEG) {
    if (s[1] < Xa || s[0] > Xb) continue;
    if (s[4] === 's') for (let i = 0; i < NST; i++) { const x = s[0] + i * RUN; if (x > Xa && x < Xb) { pts.push([x, s[2] - i * RISE]); pts.push([x, s[2] - (i + 1) * RISE]); } }
    if (s[4] === 'h') for (let k = 0; k <= 24; k++) { const x = s[0] + (s[1] - s[0]) * k / 24; if (x > Xa && x < Xb) pts.push([x, gy(x)]); }
    if (s[1] > Xa && s[1] < Xb && s[4] !== 'h') pts.push([s[1], s[3]]);
  }
  pts.push([Xb, gy(Xb)]);
  return pts;
}
// the camera that keeps the distant valley steady while we climb (sky, far hills), and a half-way one for the upper town
const camFar = (cam, f = 1) => ({ ...cam, hy: cam.hy + (cam.sy0 - cam.hy) * f });
const clY = (X, z, sy, Y) => ({ ...cl(X, z, sy, Y), sy0: sy - GY * z });

// ------------------------------------------------------------------ painting (setup)
function paintStone() {
  const [c, x] = K.mk(480, 360);
  x.fillStyle = '#b8a07e'; x.fillRect(0, 0, 480, 360);
  for (let r = 0; r < 9; r++) {
    const y = r * 40;
    for (let u = (r % 2) * 40 - 40; u < 480; u += 80) {
      const col = K.shade('#b8a07e', (K.rnd(r * 13 + u, 5) - 0.5) * 0.16);
      x.fillStyle = col; x.fillRect(u + 2, y + 2, 76, 36);
      x.fillStyle = K.rgba('#fff4dc', 0.14); x.fillRect(u + 2, y + 2, 76, 4);
      x.fillStyle = K.rgba('#3a2818', 0.14); x.fillRect(u + 2, y + 34, 76, 4);
    }
  }
  for (let i = 0; i < 900; i++) { x.fillStyle = K.rgba(K.rnd(i, 3) > 0.5 ? '#5a4026' : '#fff0d0', 0.08); x.fillRect(K.rnd(i, 1) * 480, K.rnd(i, 2) * 360, 2 + K.rnd(i, 4) * 3, 2); }
  return c;
}
function paintFar() {
  const r1 = K.paintRidge({ w: 2600, h: 420, seed: 17, top: 220, amp: 90, cells: 3, oct: 3, stops: [[0, '#8a7c90'], [1, '#6e6478']], paint: 0.5, rim: { col: '#ffe0c0', a: 0.3, w: 2 } });
  A.ridge = { variants: [r1.c], p: 0.05, x0: -1300, y0: -230, tile: true };
  const r2 = K.paintRidge({ w: 2600, h: 420, seed: 31, top: 300, amp: 60, cells: 4, oct: 3, stops: [[0, '#8e7e70'], [1, '#6e604e']], paint: 0.5, rim: { col: '#ffd8a8', a: 0.25, w: 2 } });
  // fields and orchards on the valley floor
  const x = r2.c.getContext('2d');
  for (let i = 0; i < 70; i++) { const px = K.rnd(i, 61) * 2600, py = 330 + K.rnd(i, 62) * 80; x.fillStyle = K.rgba(K.rnd(i, 63) > 0.5 ? '#6e7a4a' : '#8a8a5a', 0.6); x.beginPath(); x.ellipse(px, py, 30 + K.rnd(i, 64) * 50, 7, 0, 0, K.TAU); x.fill(); }
  A.valley = { variants: [r2.c], p: 0.14, x0: -1300, y0: -160, tile: true };
}
// the upper town on the next hill (far, hazy; two variants: windows dark / windows lit)
function paintUpper() {
  const w = 3000, h = 720;
  const [c0, x] = K.mk(w, h);
  const hill = (u) => 580 - 300 * Math.pow(Math.sin(Math.PI * K.clamp(u / w)), 1.3) + 24 * K.fbm1(u * 0.005, 5);
  x.fillStyle = K.mix('#b49a7a', '#cdb69a', 0.5); x.beginPath(); x.moveTo(0, h); for (let u = 0; u <= w; u += 20) x.lineTo(u, hill(u)); x.lineTo(w, h); x.closePath(); x.fill();
  const wins = [];
  for (let i = 0; i < 110; i++) {
    const u = 200 + K.rnd(i, 71) * 2600, bw = 36 + K.rnd(i, 72) * 54, bh = 26 + K.rnd(i, 73) * 40, base = hill(u) + 16 + K.rnd(i, 74) * 130;
    x.fillStyle = K.mix(K.shade('#e2d2b6', (K.rnd(i, 75) - 0.5) * 0.14), '#d8c4a8', 0.3); x.fillRect(u, base - bh, bw, bh + 40);
    x.fillStyle = K.rgba('#5a4026', 0.14); x.fillRect(u + bw - 7, base - bh, 7, bh + 40);
    const wx = u + 8 + K.rnd(i, 76) * (bw - 20), wy = base - bh * 0.6; x.fillStyle = '#5a4a3e'; x.fillRect(wx, wy, 7, 9); wins.push([wx, wy]);
  }
  for (let i = 0; i < 12; i++) { const u = 300 + K.rnd(i, 81) * 2400, b2 = hill(u) + 24; x.fillStyle = K.mix('#5e6a46', '#a8a088', 0.35); x.beginPath(); x.ellipse(u, b2 - 34, 8, 36, 0, 0, K.TAU); x.fill(); }
  const [c1, y] = K.mk(w, h); y.drawImage(c0, 0, 0);
  for (const [wx, wy] of wins) { y.fillStyle = '#ffd890'; y.fillRect(wx, wy, 7, 9); y.fillStyle = K.rgba('#ffc060', 0.3); y.beginPath(); y.arc(wx + 3.5, wy + 4.5, 11, 0, K.TAU); y.fill(); }
  A.upper = { variants: [c0, c1], p: 0.18, x0: -1500, y0: -1020, tile: false };
}
// a house on the lane (local 0,0 = its left end at its base line); windows are returned in world coordinates for the lights
function paintHouse(o) {
  const pad = 10, top = o.h + (o.trees ? 360 : 50), bot = o.found, w = o.x1 - o.x0, col = o.col;
  const [c, x] = K.mk((w + 2 * pad) * PS, (top + bot) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, top * PS);
  x.fillStyle = '#a89070'; x.fillRect(0, -4, w, bot + 4);
  ashlar2(x, w, bot, '#a89070');
  const g = x.createLinearGradient(0, -o.h, 0, 0); g.addColorStop(0, K.shade(col, 0.06)); g.addColorStop(1, K.shade(col, -0.08));
  x.fillStyle = g; x.fillRect(0, -o.h, w, o.h + 2);
  x.save(); x.beginPath(); x.rect(0, -o.h, w, o.h); x.clip(); wallTex(x, w, o.h, col, o.seed, 300); x.restore();
  x.fillStyle = K.shade(col, 0.1); x.fillRect(-4, -o.h - 14, w + 8, 16); x.fillStyle = K.rgba('#2a1a10', 0.2); x.fillRect(-4, -o.h + 2, w + 8, 4);
  for (let u = 8; u < w - 20; u += 46) { x.fillStyle = K.shade(col, 0.08); x.beginPath(); x.roundRect(u, -o.h - 34, 26, 22, [10, 10, 0, 0]); x.fill(); }
  for (const s of o.splits || []) { x.fillStyle = K.rgba('#2a1a10', 0.14); x.fillRect(s - o.x0, -o.h, 8, o.h); }
  for (const b of o.beams || []) { x.fillStyle = '#5e4028'; x.beginPath(); x.arc(b - o.x0, -o.h + 24, 6, 0, K.TAU); x.fill(); }
  const wins = [];
  for (const [wxw, up, ww, wh, kind] of o.wins || []) {
    const wx = wxw - o.x0, wy = -up;
    if (kind === 'mash') {
      x.fillStyle = '#6e4a2c'; x.fillRect(wx - ww / 2 - 8, wy - wh - 10, ww + 16, wh + 20);
      x.fillStyle = '#2a1c14'; x.fillRect(wx - ww / 2, wy - wh, ww, wh);
      x.strokeStyle = '#8a6a44'; x.lineWidth = 2; for (let k = 1; k < 6; k++) { x.beginPath(); x.moveTo(wx - ww / 2, wy - wh + k * wh / 6); x.lineTo(wx + ww / 2, wy - wh + k * wh / 6); x.stroke(); x.beginPath(); x.moveTo(wx - ww / 2 + k * ww / 6, wy - wh); x.lineTo(wx - ww / 2 + k * ww / 6, wy); x.stroke(); }
      x.fillStyle = '#5a3c24'; x.fillRect(wx - ww / 2 - 12, wy + 10, ww + 24, 8);
    } else {
      x.fillStyle = K.shade(col, 0.12); x.beginPath(); x.roundRect(wx - ww / 2 - 6, wy - wh - 6, ww + 12, wh + 10, [ww / 2 + 6, ww / 2 + 6, 2, 2]); x.fill();
      x.fillStyle = '#2a1c14'; x.beginPath(); x.roundRect(wx - ww / 2, wy - wh, ww, wh, [ww / 2, ww / 2, 0, 0]); x.fill();
      x.fillStyle = o.shut || '#3e6a72'; x.fillRect(wx - ww / 2 - 14, wy - wh * 0.8, 12, wh * 0.8); x.fillRect(wx + ww / 2 + 2, wy - wh * 0.8, 12, wh * 0.8);
    }
    wins.push([o.x0 + wx - ww / 2, o.base + wy - wh, ww, wh, kind === 'mash' ? 0.6 : 1]);
  }
  if (o.door) {
    const { x: dxw, w: dw, h: dh } = o.door, dx = dxw - o.x0;
    x.fillStyle = K.shade(col, 0.14); x.beginPath(); x.roundRect(dx - dw / 2 - 16, -dh - 22, dw + 32, dh + 22, [dw / 2 + 16, dw / 2 + 16, 0, 0]); x.fill();
    x.strokeStyle = K.shade(col, -0.2); x.lineWidth = 3; x.stroke();
    x.fillStyle = K.rgba('#2a1a10', 0.3); x.fillRect(dx - dw / 2 - 18, -4, dw + 36, 4);
    if (o.door.paint) { x.fillStyle = o.door.col; x.beginPath(); x.roundRect(dx - dw / 2, -dh, dw, dh, [dw / 2, dw / 2, 0, 0]); x.fill(); x.strokeStyle = K.rgba('#1a1210', 0.4); x.lineWidth = 2; for (let k = 1; k < 4; k++) { x.beginPath(); x.moveTo(dx - dw / 2 + k * dw / 4, -dh + 20); x.lineTo(dx - dw / 2 + k * dw / 4, 0); x.stroke(); } x.fillStyle = '#c8a050'; x.beginPath(); x.arc(dx + dw * 0.3, -dh * 0.45, 4, 0, K.TAU); x.fill(); }
  }
  if (o.bench) { const [b0, b1] = o.bench.map((v) => v - o.x0); x.fillStyle = K.shade(col, -0.06); x.fillRect(b0, -46, b1 - b0, 46); x.fillStyle = K.shade(col, 0.12); x.fillRect(b0 - 4, -52, b1 - b0 + 8, 10); x.fillStyle = K.rgba('#2a1a10', 0.2); x.fillRect(b0, -42, b1 - b0, 4); }
  if (o.gate) {
    const { x: gxw, w: gw, h: gh } = o.gate, gx = gxw - o.x0;
    x.fillStyle = K.shade(col, 0.1); x.beginPath(); x.roundRect(gx - gw / 2 - 26, -gh - 40, gw + 52, gh + 40, [gw / 2 + 26, gw / 2 + 26, 0, 0]); x.fill();
    for (let k = 0; k < 11; k++) { const a0 = Math.PI + k * Math.PI / 11, a1 = a0 + Math.PI / 11; x.fillStyle = k % 2 ? '#c8a47a' : '#eedcb8'; x.beginPath(); x.arc(gx, -gh + gw / 2, gw / 2 + 22, a0, a1); x.arc(gx, -gh + gw / 2, gw / 2, a1, a0, true); x.closePath(); x.fill(); }
  }
  if (o.trees) for (const [tx, th, kind] of o.trees) {
    const px = tx - o.x0;
    if (kind === 'palm') { x.strokeStyle = '#7a5a3c'; x.lineWidth = 12; x.beginPath(); x.moveTo(px, -o.h); x.quadraticCurveTo(px + 14, -o.h - th * 0.5, px + 8, -o.h - th); x.stroke(); palmCrown(x, px + 8, -o.h - th, 90, 0, '#5a6e3e'); }
    else { x.fillStyle = '#6a5a3e'; x.fillRect(px - 6, -o.h - th * 0.5, 12, th * 0.5); for (let k = 0; k < 9; k++) { x.fillStyle = K.mix('#6e7a52', '#8a9268', K.rnd(k, 91)); x.beginPath(); x.ellipse(px + (K.rnd(k, 92) - 0.5) * 120, -o.h - th * 0.55 - K.rnd(k, 93) * th * 0.45, 46, 34, 0, 0, K.TAU); x.fill(); } }
  }
  if (o.vine) { const vx = o.vine - o.x0; x.strokeStyle = '#5a4630'; x.lineWidth = 4; x.beginPath(); x.moveTo(vx, 0); x.quadraticCurveTo(vx + 20, -o.h * 0.5, vx - 10, -o.h * 0.9); x.stroke(); for (let k = 0; k < 40; k++) { x.fillStyle = K.mix('#4e6a34', '#7a8e48', K.rnd(k, 51)); x.beginPath(); x.ellipse(vx - 60 + K.rnd(k, 52) * 140, -o.h * (0.55 + K.rnd(k, 53) * 0.42), 13, 9, K.rnd(k, 54), 0, K.TAU); x.fill(); } }
  return { c, X0: o.x0 - pad, Y0: o.base - top, w: w + 2 * pad, h: top + bot, wins };
}
function ashlar2(x, w, h, col) {
  for (let r = 0, y = 0; y < h; r++, y += 34) for (let u = (r % 2) * 36 - 36; u < w; u += 72) {
    x.fillStyle = K.shade(col, (K.rnd(r * 31 + u, 9) - 0.5) * 0.14); x.fillRect(u + 2, y + 2, 68, 30);
    x.fillStyle = K.rgba('#fff4dc', 0.12); x.fillRect(u + 2, y + 2, 68, 3);
  }
}
function palmCrown(ctx, x, y, L, sway, col) {
  ctx.fillStyle = col;
  for (let k = 0; k < 9; k++) {
    const a = -Math.PI / 2 + (k / 8 - 0.5) * 3.6 + sway * 0.05, Lk = L * (0.8 + 0.25 * (k % 3) / 2);
    const ex = x + Math.cos(a) * Lk, ey = y + Math.sin(a) * Lk * 0.55 + Lk * 0.3;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + Math.cos(a) * Lk * 0.6, y + Math.sin(a) * Lk * 0.6 - Lk * 0.15, ex, ey);
    ctx.quadraticCurveTo(x + Math.cos(a) * Lk * 0.5, y + Math.sin(a) * Lk * 0.5 + Lk * 0.03, x, y + 4); ctx.fill();
  }
}
// the hill above the town: earth, stones and dry grass, an old ruined wall along the top
function paintHill() {
  const x0 = 2600, w = 1900, pad = 10, top = 520, bot = 700;
  const [c, x] = K.mk((w + 2 * pad) * PS, (top + bot) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, top * PS);       // local y 0 = world Y -400 - 34
  const yAt = (u) => gy(x0 + u) - 34 - (-434);
  x.fillStyle = '#9a8262'; x.beginPath(); x.moveTo(0, bot); for (let u = 0; u <= w; u += 10) x.lineTo(u, Math.min(bot, yAt(u)) - 60 - 30 * K.fbm1(u * 0.01, 4)); x.lineTo(w, bot); x.closePath(); x.fill();
  for (let i = 0; i < 260; i++) { const u = K.rnd(i, 21) * w, v = yAt(u) - 40 + K.rnd(i, 22) * 300; x.fillStyle = K.rgba(K.rnd(i, 23) > 0.5 ? '#6a5640' : '#c4ae88', 0.35); x.beginPath(); x.ellipse(u, v, 6 + K.rnd(i, 24) * 14, 3 + K.rnd(i, 25) * 5, 0, 0, K.TAU); x.fill(); }
  // the ruined wall on the hilltop
  const wl = 3240 - x0;
  x.fillStyle = '#b8a27e'; x.beginPath(); x.moveTo(wl, 0);
  for (let u = wl; u <= w; u += 40) x.lineTo(u, -70 - 40 * K.fbm1(u * 0.013, 7) - (K.rnd(u, 3) > 0.8 ? 26 : 0));
  x.lineTo(w, 0); x.closePath(); x.fill();
  x.save(); x.clip(); ashlar2(x, w, 0, '#b8a27e'); x.restore();
  x.strokeStyle = K.rgba('#5a4026', 0.2); x.lineWidth = 1.5; for (let y = -10; y > -110; y -= 26) { x.beginPath(); x.moveTo(wl, y); x.lineTo(w, y); x.stroke(); }
  for (let i = 0; i < 60; i++) { const u = K.rnd(i, 31) * w; x.strokeStyle = K.mix('#8a8a4a', '#b4a866', K.rnd(i, 32)); x.lineWidth = 2; for (let k = 0; k < 4; k++) { x.beginPath(); x.moveTo(u, yAt(u) - 58); x.lineTo(u + (k - 1.5) * 5, yAt(u) - 72 - K.rnd(i + k, 33) * 16); x.stroke(); } }
  return { c, X0: x0 - pad, Y0: -434 - top, w: w + 2 * pad, h: top + bot, wins: [] };
}
function paintClouds2() {
  const base = K.paintSky({ w: 2160, h: 900, seed: 59, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.25, y1: 0.85, cover: 0.3, col: '#c9cfdc', lit: '#ffffff', litBottom: 0.75, sx: 760, sy: 60, flat: false } });
  return [base, K.tint(base, '#ff9070', 0.62, { lift: '#ff8a70', liftA: 0.16 })];
}

// ------------------------------------------------------------------ sky, far, set pieces
function sky(ctx, cam, t, P) {
  const cf = camFar(cam), hz = cf.hy - 40 * cf.z, g = ctx.createLinearGradient(0, hz - 1500, 0, hz + 30);
  g.addColorStop(0, P.top); g.addColorStop(0.45, P.mid); g.addColorStop(0.82, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  if (P.night > 0.15) K.stars(ctx, t, { n: 170, y0: 0, y1: Math.max(10, hz - 500), a: K.clamp((P.night - 0.15) * 1.15), seed: 11 });
  if (P.sunA > 0.01) { const sx = P.sunX * W - cam.x * 0.02, sy = hz - P.sunH; K.glow(ctx, sx, sy, 560, P.glowC, 0.32 * P.sunA); K.sun(ctx, sx, sy, 32, P.sunA, { col: '#fff0d0', halo: P.glowC }); }
  const y = hz - 1500, drift = -(t * 7 + cam.x * 0.03);
  for (const [i, a] of [[0, 1 - P.cw], [1, P.cw]]) {
    if (a * P.cloudA < 0.01) continue;
    ctx.save(); ctx.globalAlpha = a * P.cloudA;
    const c = A.clouds[i], cw = c.width;
    for (let x = ((drift % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(c, x, y, cw, c.height);
    ctx.restore();
  }
  K.drawLayer(ctx, cf, A.ridge, 0);
  K.haze(ctx, cf.hy - 10 * cf.z, 120, P.hazeC, P.hazeA);
  K.drawLayer(ctx, cf, A.valley, 0);
  K.haze(ctx, cf.hy + 60 * cf.z, 90, P.hazeC, P.hazeA * 0.8);
  const cm2 = camFar(cam, 0.75), lit = K.clamp((P.night - 0.1) * 1.6);
  K.drawLayer(ctx, cm2, A.upper, { a: 0, b: 1, u: lit });
  K.haze(ctx, cm2.hy - 520, 220, P.hazeC, P.hazeA * 0.7);
}
function sprite(ctx, cam, S) {
  const [sx, sy, z] = K.proj(cam, S.X0, S.Y0, 1), w = S.w * z, h = S.h * z;
  if (sx > W || sx + w < 0 || sy > H || sy + h < 0) return false;
  ctx.drawImage(S.c, sx, sy, w, h); return true;
}
function windows(ctx, cam, t, S, base, glows) {
  S.wins.forEach(([X, Y, w, h, k], i) => {
    const lit = winOn(t, i + base) * k;
    if (lit < 0.01) return;
    const [x, y, z] = K.proj(cam, X, Y, 1);
    ctx.save(); ctx.globalAlpha = lit; ctx.fillStyle = '#ffcf7a'; ctx.beginPath(); ctx.roundRect(x, y, w * z, h * z, [w * z / 2, w * z / 2, 0, 0]); ctx.fill(); ctx.restore();
    glows.push([x + w * z / 2, y + h * z / 2, 90 * z, 0.32 * lit]);
  });
}
function lane(ctx, cam, P) {
  const Xa = cam.x - (W / 2 + 60) / cam.z, Xb = cam.x + (W / 2 + 60) / cam.z, L = lanePts(Xa, Xb);
  const F = L.map(([X, Y]) => K.proj(cam, X, Y, 1)), Bk = L.map(([X, Y]) => K.proj(cam, X, Y - BAND, 1));
  // the terrace wall below the walking line (masonry)
  ctx.save();
  ctx.beginPath(); F.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.lineTo(W + 80, H + 20); ctx.lineTo(-80, H + 20); ctx.closePath();
  const pat = ctx.createPattern(A.stone, 'repeat'); pat.setTransform(new DOMMatrix([cam.z * 0.8, 0, 0, cam.z * 0.8, (cam.cx - cam.x * cam.z) % (480 * cam.z * 0.8), cam.hy]));
  ctx.fillStyle = pat; ctx.fill();
  ctx.clip();
  const top = Math.min(...F.map((p) => p[1])), g = ctx.createLinearGradient(0, top, 0, H); g.addColorStop(0, K.rgba('#2a1a10', 0.05)); g.addColorStop(1, K.rgba('#2a1a10', 0.45));
  ctx.fillStyle = g; ctx.fillRect(0, top, W, H - top);
  ctx.restore();
  // the walking surface (treads and landings) between the house line and the front edge
  ctx.beginPath(); Bk.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); for (let i = F.length - 1; i >= 0; i--) ctx.lineTo(F[i][0], F[i][1]); ctx.closePath();
  ctx.fillStyle = '#d6c4a2'; ctx.fill();
  ctx.save(); ctx.clip();
  for (let i = 0; i < L.length - 1; i++) { if (L[i][1] !== L[i + 1][1]) continue; const a = F[i], b = F[i + 1]; ctx.fillStyle = K.rgba('#fff4dc', 0.16); ctx.fillRect(a[0], a[1] - 5 * cam.z, b[0] - a[0], 5 * cam.z); }
  ctx.restore();
  ctx.strokeStyle = K.rgba('#3a2818', 0.35); ctx.lineWidth = Math.max(1, 3 * cam.z); ctx.beginPath(); Bk.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke();
  ctx.strokeStyle = K.rgba('#f4e6c8', 0.55); ctx.lineWidth = Math.max(1, 2.5 * cam.z); ctx.beginPath(); F.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke();
}
// a door that opens inward (hinge on the right jamb): X centre, base Y, w, h; open 0..1; returns nothing
function doorLeaf(ctx, cam, X, Yb, w, h, open, col, glows, lampA = 0.5) {
  const [x0, yb, z] = K.proj(cam, X - w / 2, Yb, 1), ww = w * z, hh = h * z;
  if (x0 > W + 50 || x0 + ww < -50) return;
  const path = () => { ctx.beginPath(); ctx.roundRect(x0, yb - hh, ww, hh, [ww / 2, ww / 2, 0, 0]); };
  ctx.save(); path(); ctx.clip();
  const g = ctx.createLinearGradient(0, yb - hh, 0, yb); g.addColorStop(0, '#120c0a'); g.addColorStop(1, '#2a1c14'); ctx.fillStyle = g; ctx.fillRect(x0, yb - hh, ww, hh);
  if (open > 0.01) { K.glow(ctx, x0 + ww * 0.4, yb - hh * 0.45, hh * 0.8, '#ffb060', lampA * open, 'lighter'); }
  const lw = ww * (1 - 0.84 * open), lx = x0 + ww - lw;
  const lg = ctx.createLinearGradient(lx, 0, lx + lw, 0); lg.addColorStop(0, K.shade(col, -0.25 * open)); lg.addColorStop(1, K.shade(col, -0.1 - 0.3 * open));
  ctx.fillStyle = lg; ctx.fillRect(lx, yb - hh - 2, lw, hh + 2);
  ctx.strokeStyle = K.rgba('#120c0a', 0.35); ctx.lineWidth = Math.max(1, 2 * z);
  for (let k = 1; k < 4; k++) { const xx = lx + lw * k / 4; ctx.beginPath(); ctx.moveTo(xx, yb - hh); ctx.lineTo(xx, yb); ctx.stroke(); }
  for (const v of [0.3, 0.72]) { ctx.fillStyle = K.rgba('#120c0a', 0.25); ctx.fillRect(lx, yb - hh * v, lw, 5 * z); for (let k = 0; k < 5; k++) { ctx.fillStyle = '#c8a050'; ctx.beginPath(); ctx.arc(lx + lw * (k + 0.5) / 5, yb - hh * v + 2.5 * z, 2.4 * z, 0, K.TAU); ctx.fill(); } }
  if (open < 0.5) { ctx.strokeStyle = '#c8a050'; ctx.lineWidth = Math.max(1, 2.4 * z); ctx.beginPath(); ctx.arc(lx + lw * 0.2, yb - hh * 0.5, 7 * z, 0, K.TAU); ctx.stroke(); }
  ctx.restore();
}
// the courtyard gate: two leaves (open 1 → folded back, 0 → shut)
function gateLeaves(ctx, cam, X, Yb, w, h, open, glows) {
  const [x0, yb, z] = K.proj(cam, X - w / 2, Yb, 1), ww = w * z, hh = h * z;
  if (x0 > W + 50 || x0 + ww < -50) return;
  ctx.save(); ctx.beginPath(); ctx.roundRect(x0, yb - hh, ww, hh, [ww / 2, ww / 2, 0, 0]); ctx.clip();
  const g = ctx.createLinearGradient(0, yb - hh, 0, yb); g.addColorStop(0, '#16100c'); g.addColorStop(1, '#30221a'); ctx.fillStyle = g; ctx.fillRect(x0, yb - hh, ww, hh);
  K.glow(ctx, x0 + ww * 0.5, yb - hh * 0.4, hh * 0.7, '#ffb060', 0.3 * open, 'lighter');
  const lw = ww / 2 * (1 - 0.8 * open);
  for (const s of [0, 1]) {
    const lx = s ? x0 + ww - lw : x0;
    ctx.fillStyle = K.shade('#7a5434', -0.2 * open); ctx.fillRect(lx, yb - hh - 2, lw, hh + 2);
    ctx.strokeStyle = K.rgba('#120c0a', 0.35); ctx.lineWidth = Math.max(1, 2 * z);
    for (let k = 1; k < 3; k++) { const xx = lx + lw * k / 3; ctx.beginPath(); ctx.moveTo(xx, yb - hh); ctx.lineTo(xx, yb); ctx.stroke(); }
    for (const v of [0.25, 0.7]) { ctx.fillStyle = '#3a2a1c'; ctx.fillRect(lx, yb - hh * v, lw, 6 * z); }
  }
  ctx.restore();
}
function lantern(ctx, x, y, s, lit, t, glows) {
  ctx.save(); ctx.fillStyle = '#3a2a1a'; ctx.fillRect(x - s * 0.3, y - s * 0.04, s * 0.32, s * 0.05);
  const sw = Math.sin(t * 1.2 + x * 0.01) * s * 0.02;
  ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = Math.max(1, s * 0.03); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + sw, y + s * 0.2); ctx.stroke();
  const ly = y + s * 0.2;
  ctx.fillStyle = '#6a4a22'; ctx.beginPath(); ctx.moveTo(x - s * 0.1 + sw, ly); ctx.lineTo(x + s * 0.1 + sw, ly); ctx.lineTo(x + s * 0.17 + sw, ly + s * 0.1); ctx.lineTo(x - s * 0.17 + sw, ly + s * 0.1); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.mix('#4a3a2a', '#ffd88a', lit); ctx.beginPath(); ctx.roundRect(x - s * 0.14 + sw, ly + s * 0.1, s * 0.28, s * 0.34, s * 0.05); ctx.fill();
  ctx.fillStyle = '#6a4a22'; ctx.beginPath(); ctx.moveTo(x - s * 0.17 + sw, ly + s * 0.44); ctx.lineTo(x + s * 0.17 + sw, ly + s * 0.44); ctx.lineTo(x + sw, ly + s * 0.56); ctx.closePath(); ctx.fill();
  ctx.restore();
  if (lit > 0.01) glows.push([x + sw, ly + s * 0.27, s * 3.4, 0.55 * lit * (0.92 + 0.08 * Math.sin(t * 7 + x))]);
}
// an old olive tree on the hilltop (its leaves stir in the evening wind)
function olive(ctx, cam, t, X, Y, P) {
  const [x, y, z] = K.proj(cam, X, Y, 1);
  if (x < -400 * z || x > W + 400 * z) return;
  ctx.save();
  ctx.fillStyle = '#5a4a36'; ctx.beginPath(); ctx.moveTo(x - 22 * z, y); ctx.quadraticCurveTo(x - 6 * z, y - 120 * z, x - 40 * z, y - 230 * z); ctx.lineTo(x - 18 * z, y - 236 * z); ctx.quadraticCurveTo(x + 10 * z, y - 140 * z, x + 30 * z, y - 210 * z); ctx.lineTo(x + 44 * z, y - 200 * z); ctx.quadraticCurveTo(x + 20 * z, y - 100 * z, x + 24 * z, y); ctx.closePath(); ctx.fill();
  for (let k = 0; k < 16; k++) {
    const sw = Math.sin(t * 1.1 + k) * 4 * z;
    ctx.fillStyle = K.mix('#6a7656', '#98a07a', K.rnd(k, 41) * 0.8);
    ctx.beginPath(); ctx.ellipse(x + (K.rnd(k, 42) - 0.5) * 230 * z + sw, y - 230 * z - K.rnd(k, 43) * 110 * z, 52 * z, 34 * z, 0, 0, K.TAU); ctx.fill();
  }
  ctx.restore();
}
function rock(ctx, cam, X, Y) {
  const [x, y, z] = K.proj(cam, X, Y, 1);
  ctx.save(); ctx.globalAlpha = 0.4; ctx.drawImage(K.glowSprite('#000000'), x - 70 * z, y - 10 * z, 140 * z, 22 * z); ctx.restore();
  const g = ctx.createLinearGradient(x - 50 * z, y - 50 * z, x + 50 * z, y); g.addColorStop(0, '#b4a080'); g.addColorStop(1, '#7a6a52');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - 56 * z, y); ctx.quadraticCurveTo(x - 60 * z, y - 36 * z, x - 30 * z, y - 46 * z); ctx.quadraticCurveTo(x + 10 * z, y - 54 * z, x + 44 * z, y - 42 * z); ctx.quadraticCurveTo(x + 62 * z, y - 20 * z, x + 54 * z, y); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#3a2a1a', 0.25); ctx.lineWidth = Math.max(1, 2 * z); ctx.beginPath(); ctx.moveTo(x - 20 * z, y - 44 * z); ctx.quadraticCurveTo(x - 10 * z, y - 24 * z, x - 18 * z, y - 6 * z); ctx.stroke();
}
function birds(ctx, cam, t, t0, n = 9, y0 = 900, dir = 1) {
  if (t < t0 || t > t0 + 10) return;
  for (let i = 0; i < n; i++) {
    const u = (t - t0 - i * 0.1) / 10; if (u < 0) continue;
    const x = dir > 0 ? K.lerp(-120, W + 160, u) - i * 30 : K.lerp(W + 120, -160, u) + i * 30, y = y0 - 180 * u - 40 * Math.sin(u * 4 + i) + (i % 3) * 30;
    const f = Math.sin(t * 9 + i * 1.7), w = 13 + (i % 2) * 4;
    ctx.save(); ctx.strokeStyle = 'rgba(40,34,46,0.7)'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - w, y - f * 7); ctx.quadraticCurveTo(x - w * 0.4, y - 4 - f * 4, x, y); ctx.quadraticCurveTo(x + w * 0.4, y - 4 - f * 4, x + w, y - f * 7); ctx.stroke(); ctx.restore();
  }
}

// ------------------------------------------------------------------ the dusty man's hair, dust and bare feet
const HIP0 = [0, -0.5];
function headOf(a) {
  const P = a.pose, lean = P.lean || 0, hip = P.hip;
  const R = (p) => { const q = [p[0] + hip[0] - HIP0[0], p[1] + hip[1] - HIP0[1]], dx = q[0] - hip[0], dy = q[1] - hip[1], c = Math.cos(lean), s = Math.sin(lean); return [hip[0] + dx * c - dy * s, hip[1] + dx * s + dy * c]; };
  const nb = R([0.004, -0.832]), nk = lean + (P.neck || 0);
  return { c: [nb[0] + Math.sin(nk) * 0.075 + 0.012, nb[1] - Math.cos(nk) * 0.078], tilt: (P.headTilt || 0) + lean * 0.4 };
}
// matted, dusty hair: a lumpy mass over the crown and the back of the head, a few stiff locks stirring in the wind
// (the face side stays bare: nothing is ever drawn on the face)
function hair(ctx, a, t, wind = 1) {
  const hd = headOf(a), s = a.s;
  ctx.save(); ctx.translate(a.sx, a.sy); ctx.scale(a.facing * s, s); ctx.translate(hd.c[0], hd.c[1]); ctx.rotate(hd.tilt);
  const N = 12, out = [];
  for (let k = 0; k <= N; k++) {
    const an = -0.25 - k * (3.55 / N), r = 1.06 + 0.16 * K.rnd(k, 15) + 0.03 * wind * Math.sin(t * 2.4 + k);
    out.push([-0.004 + 0.054 * r * Math.cos(an), -0.012 + 0.062 * r * Math.sin(an)]);
  }
  ctx.fillStyle = '#33281f';
  ctx.beginPath(); ctx.moveTo(out[0][0], out[0][1]);
  for (let k = 1; k <= N; k++) { const p = out[k - 1], q = out[k], m = [(p[0] + q[0]) / 2 * 1.12, (p[1] + q[1]) / 2 * 1.12]; ctx.quadraticCurveTo(m[0], m[1], q[0], q[1]); }
  for (let k = 10; k >= 0; k--) { const an = -0.25 - 3.55 * k / 10; ctx.lineTo(0.045 * Math.cos(an), 0.056 * Math.sin(an) - 0.004); }
  ctx.closePath(); ctx.fill();
  // stiff locks at the back and the crown
  for (let i = 0; i < 6; i++) {
    const an = -1.1 - i * 0.42, bx = -0.004 + 0.06 * Math.cos(an), by = -0.012 + 0.068 * Math.sin(an);
    const dir = an + 0.5 + 0.2 * wind * Math.sin(t * 2.6 + i * 1.7), L = 0.02 + 0.01 * K.rnd(i, 17);
    ctx.strokeStyle = i % 2 ? '#4a3c2e' : '#2a2018'; ctx.lineWidth = 0.007; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.quadraticCurveTo(bx + Math.cos(dir) * L * 0.6, by + Math.sin(dir) * L * 0.6 - 0.004, bx + Math.cos(dir + 0.4) * L, by + Math.sin(dir + 0.4) * L); ctx.stroke();
  }
  // dust caught in it
  for (let i = 0; i < 12; i++) { const an = -0.5 - K.rnd(i, 8) * 3.0, r = 0.7 + K.rnd(i, 9) * 0.35; ctx.fillStyle = K.rgba('#c8b490', 0.5); ctx.beginPath(); ctx.arc(-0.004 + 0.055 * r * Math.cos(an), -0.012 + 0.064 * r * Math.sin(an), 0.0035, 0, K.TAU); ctx.fill(); }
  ctx.restore();
}
function dust(ctx, cam, a) {
  if (a.pose.mode !== 'stand') return;
  for (const [px, py, r] of [[0.02, -0.25, 0.03], [-0.03, -0.12, 0.035], [0.04, -0.08, 0.025], [0.0, -0.42, 0.02]]) {
    const p = scrOf(cam, bodyPt(a, [px, py])), s = a.s;
    ctx.fillStyle = K.rgba('#d8c8a6', 0.22); ctx.beginPath(); ctx.ellipse(p[0], p[1], r * s, r * s * 0.6, 0.3, 0, K.TAU); ctx.fill();
  }
}
// little clouds of dust from his bare feet on the steps
function footDust(ctx, a, t, walking) {
  if (!walking || a.pose.mode !== 'stand') return;
  for (const f of a.pose.feet) {
    if (f[1] < -0.01) continue;
    const p = [a.sx + a.facing * f[0] * a.s, a.sy];
    for (let k = 0; k < 3; k++) { const ph = (t * 1.7 + k * 0.33 + f[0] * 3) % 1; ctx.fillStyle = K.rgba('#d8c4a0', 0.16 * (1 - ph)); ctx.beginPath(); ctx.ellipse(p[0] - a.facing * ph * 0.08 * a.s, p[1] - ph * 0.04 * a.s, (0.02 + ph * 0.04) * a.s, (0.01 + ph * 0.02) * a.s, 0, 0, K.TAU); ctx.fill(); }
  }
}

// ------------------------------------------------------------------ the houses along the lane
const HOUSES = [
  { x0: -820, x1: -30, base: 266, h: 380, col: '#e2d4ba', found: 120, seed: 11, wins: [[-640, 230, 40, 56], [-260, 240, 40, 56], [-520, 110, 34, 46]],
    door: { x: -420, w: 100, h: 190, paint: true, col: '#3e6a72' }, beams: [-760, -690, -560, -300, -150] },
  { x0: -20, x1: 1010, base: 90, h: 400, col: '#dccab0', found: 300, seed: 23, wins: [[180, 300, 40, 56], [420, 250, 40, 58], [840, 300, 70, 80, 'mash'], [930, 150, 34, 46]],
    door: { x: 640, w: 116, h: 210 }, splits: [300], beams: [360, 440, 520, 760, 880] },
  { x0: 960, x1: 1880, base: -86, h: 380, col: '#e6d8c0', found: 270, seed: 37, wins: [[1130, 240, 40, 56], [1320, 250, 40, 56], [1780, 230, 40, 56]],
    door: { x: 1660, w: 104, h: 196, paint: true, col: '#4a6a3e' }, bench: [1410, 1590], vine: 1060, shut: '#5a7a4a' },
  { x0: 1840, x1: 2790, base: -262, h: 300, col: '#d8c6a8', found: 270, seed: 41, wins: [[2010, 190, 40, 54], [2720, 190, 40, 54]],
    gate: { x: 2460, w: 170, h: 240 }, trees: [[2200, 210, 'palm'], [2650, 170, 'tree']] },
];
const DOORA = { X: 640, Yb: 90, w: 116, h: 210 }, GATE = { X: 2460, Yb: -262, w: 170, h: 240 };
const doorOpen = (t) => io(t, 18.55, 19.2) * (1 - io(t, 20.95, 21.45));
const gateOpen = (t) => 1 - io(t, 32.0, 32.85);

// ------------------------------------------------------------------ the people
function manX(t) {
  if (t < 12.6) return -660 + 98 * (t - 1.0);
  if (t < 15.3) return 477;
  if (t < 16.0) return K.lerp(477, 500, K.prog(t, 15.3, 16.0));
  if (t < 22.25) return 500;
  if (t < 22.6) return 500 + 100 * (t - 22.25);
  if (t < 24.5) return 1180 + 100 * (t - 22.6);
  if (t < 27.0) return 1370;
  if (t < 28.4) return 1370 + 100 * (t - 27.0);
  if (t < 29.9) return 2100 + 100 * (t - 28.4);
  if (t < 33.3) return 2250;
  if (t < 33.6) return 2250 + 100 * (t - 33.3);
  if (t < 37.6) return 2640 + 95 * (t - 33.6);
  if (t < 38.86) return 3440 + 95 * (t - 37.6);
  return 3560;
}
const walkingAt = (t) => t < 12.6 || (t > 15.3 && t < 16.0) || (t > 22.25 && t < 24.5) || (t > 27.0 && t < 29.9) || (t > 33.3 && t < 38.86);
const CHS = [0.05, -0.4];                                   // the chest of a man sitting on a seat 0.12 high
function dusty(t) {
  const a = { who: 'A', X: manX(t), Y: 0, facing: 1, look: LK.A, sc: 1, patch: true, walking: walkingAt(t) };
  a.Y = gyS(a.X);
  if (t >= 40.0) {
    // on the rock above the town, facing the valley: the hands raised, humble
    a.X = 3594; a.Y = -400; a.facing = -1;
    const up = io(t, 40.3, 41.0) * (1 - io(t, 54.0, 54.8));
    const hn = mixP([0.15, -0.3], [0.18, -0.53], up), hf = mixP([0.12, -0.28], [0.13, -0.51], up);
    hn[1] += 0.004 * Math.sin(t * 1.3); hf[1] += 0.004 * Math.sin(t * 1.3 + 0.4);
    a.pose = K.sitPose({ seat: 0.12, lean: 0.05 + 0.03 * up, hands: [hf, hn], headTilt: 0.1 + 0.06 * up + breathe(t) });
    return a;
  }
  if (a.walking) {
    walk(a, a.X + 2000, 0.1);
    a.pose = K.walkPose((a.X + 2000) / MH, { lean: 0.1, stride: 0.42 });
    a.pose.headTilt += 0.08;
  } else if (t < 15.3) {
    const hn = kp(t, [[12.6, REST[1]], [13.0, REST[1]], [13.4, [0.06, -0.88]], [13.9, [0.11, -0.86]], [14.3, REST[1]]]);
    a.pose = K.standPose({ lean: 0.05, hands: [REST[0], hn], headTilt: 0.06 + 0.06 * pulse(t, 13.2, 13.5, 13.8, 14.1) - 0.16 * pulse(t, 14.3, 14.7, 15.0, 15.3) + breathe(t) });
  } else if (t < 22.25) {
    const hn = kp(t, [[16.0, REST[1]], [16.3, REST[1]], [16.6, CHEST], [17.0, CHEST], [17.35, [0.23, -0.72]], [18.45, [0.23, -0.72]], [18.7, REST[1]], [21.5, REST[1]], [21.85, CHEST], [22.25, CHEST]]);
    hn[0] -= 0.025 * Math.max(0, Math.sin((t - 17.8) * Math.PI / 0.28)) * pulse(t, 17.75, 17.8, 18.35, 18.4);
    const tilt = 0.06 + 0.1 * pulse(t, 16.5, 16.75, 16.95, 17.2) - 0.08 * pulse(t, 18.8, 19.1, 19.5, 19.8) + 0.14 * io(t, 20.1, 20.5) + 0.06 * pulse(t, 21.6, 21.85, 22.0, 22.25);
    a.pose = K.standPose({ lean: 0.05 + 0.04 * pulse(t, 17.2, 17.4, 18.4, 18.6) + 0.05 * pulse(t, 21.6, 21.85, 22.0, 22.25), hands: [REST[0], hn], headTilt: tilt + breathe(t) });
  } else if (t < 27.0) {
    const hn = kp(t, [[24.5, REST[1]], [24.55, REST[1]], [24.9, CHEST], [25.3, CHEST], [25.6, REST[1]]]);
    const tilt = 0.06 + 0.1 * pulse(t, 24.7, 24.9, 25.1, 25.3) + 0.12 * io(t, 25.6, 26.0) + 0.08 * pulse(t, 26.3, 26.45, 26.6, 26.8);
    a.pose = K.standPose({ lean: 0.05, hands: [REST[0], hn], headTilt: tilt + breathe(t) });
  } else if (t < 33.3) {
    const hn = kp(t, [[29.9, REST[1]], [32.3, REST[1]], [32.65, CHEST], [33.3, CHEST]]);
    const tilt = 0.04 + 0.14 * io(t, 30.8, 31.2) + 0.06 * pulse(t, 32.4, 32.7, 32.9, 33.2);
    a.pose = K.standPose({ lean: 0.05 + 0.04 * pulse(t, 32.4, 32.7, 32.9, 33.2), hands: [REST[0], hn], headTilt: tilt + breathe(t) });
  } else {
    // at the rock: he turns to the valley and brushes the dust from his robe
    a.facing = turn(t, 38.9, 1, -1, 0.3);
    const br = pulse(t, 39.2, 39.3, 39.85, 39.95), ph = Math.sin((t - 39.25) * Math.PI / 0.3);
    const hn = mixP(REST[1], [0.1, -0.48 + 0.12 * ph], br), hf = mixP(REST[0], [0.08, -0.46 - 0.1 * ph], br);
    a.pose = K.standPose({ lean: 0.06 + 0.08 * br, hands: [hf, hn], headTilt: 0.1 + 0.1 * br + breathe(t) });
  }
  return a;
}
function householder(t) {
  const a = { who: 'H1', X: 652, Y: DOORA.Yb - 2, facing: -1, look: LK.H1, sc: 1, alpha: io(t, 18.85, 19.25) * (1 - io(t, 20.7, 20.98)) };
  let hn = kp(t, [[19.0, REST[1]], [19.7, REST[1]], [19.95, [0.2, -0.62]], [20.6, [0.2, -0.62]], [20.85, REST[1]]]);
  hn[0] += 0.06 * (0.5 + 0.5 * Math.sin((t - 19.95) * 14)) * pulse(t, 19.95, 20.05, 20.5, 20.6);
  const tilt = 0.12 * pulse(t, 19.2, 19.4, 19.5, 19.7) - 0.06 * io(t, 19.6, 19.9);
  a.pose = K.standPose({ lean: -0.03, hands: [REST[0], hn], headTilt: tilt + breathe(t, 1) });
  return a;
}
function benchMen(t) {
  const h2 = { who: 'H2', X: 1462, Y: -84, facing: turn(t, 24.6, 1, -1, 0.3), look: LK.H2, sc: 1 };
  if (t > 26.4) h2.facing = turn(t, 26.4, -1, 1, 0.3);
  const chat = 1 - pulse(t, 24.4, 24.6, 26.6, 26.9);
  let hn = [0.2 + 0.03 * Math.sin(t * 2.3) * chat, -0.36 + 0.04 * Math.max(0, Math.sin(t * 1.4)) * chat];
  hn = mixP(hn, [0.24, -0.46], pulse(t, 24.9, 25.2, 25.5, 25.65));
  const fl = pulse(t, 25.6, 25.7, 26.1, 26.25);
  hn = mixP(hn, [0.25 + 0.06 * (0.5 + 0.5 * Math.sin((t - 25.6) * 13)), -0.42], fl);
  h2.pose = K.sitPose({ seat: 0.128, lean: 0.04, hands: [[0.14, -0.3], hn], headTilt: 0.02 - 0.05 * pulse(t, 24.9, 25.1, 26.0, 26.2) + breathe(t, 2) });
  const h3 = { who: 'H3', X: 1552, Y: -84, facing: turn(t, 24.95, -1, 1, 0.3), look: LK.H3, sc: 1 };
  if (t > 27.2) h3.facing = turn(t, 27.2, 1, -1, 0.3);
  const c3 = 1 - pulse(t, 24.6, 24.9, 27.0, 27.3);
  h3.pose = K.sitPose({ seat: 0.128, lean: 0.03, hands: [[0.13, -0.3], [0.18 + 0.025 * Math.sin(t * 1.9 + 1) * c3, -0.33 + 0.03 * Math.max(0, Math.sin(t * 1.1 + 2)) * c3]], headTilt: 0.05 - 0.06 * (1 - c3) + breathe(t, 3) });
  return [h2, h3];
}
function gatekeeper(t) {
  const a = { who: 'G', X: 2430, Y: GATE.Yb + 4, facing: -1, look: LK.G, sc: 1, alpha: 1 - io(t, 32.0, 32.35) };
  if (t > 29.9 && t < 31.6) a.X = K.lerp(2430, 2412, io(t, 29.9, 30.3));
  if (t >= 31.6) { a.facing = turn(t, 31.6, -1, 1, 0.25); a.X = 2412; }
  if (t >= 31.75) { a.X = K.lerp(2412, 2464, K.prog(t, 31.75, 32.35)); walk(a, (t - 31.75) * 170, 0.04); return a; }
  if (t > 29.9 && t < 30.3) { walk(a, (t - 29.9) * 50, 0.03); return a; }
  const hn = kp(t, [[30.2, REST[1]], [30.55, [0.22, -0.66]], [31.0, [0.22, -0.66]], [31.25, [0.28, -0.48]], [31.55, [0.28, -0.48]], [31.75, REST[1]]]);
  const shake = 0.05 * Math.sin((t - 30.8) * 18) * pulse(t, 30.75, 30.85, 31.3, 31.4);
  a.pose = K.standPose({ lean: 0.02 + 0.03 * pulse(t, 30.3, 30.6, 31.4, 31.6), hands: [REST[0], hn], headTilt: -0.04 + shake + 0.08 * pulse(t, 29.3, 29.6, 29.8, 30.0) + breathe(t, 2) });
  return a;
}

// ------------------------------------------------------------------ the set: the hill town
function townSet(ctx, cam, t, P, o = {}) {
  sky(ctx, cam, t, P);
  const glows = [], items = [];
  items.push({ d: 0, f: () => sprite(ctx, cam, A.hill) });
  A.houses.forEach((S, i) => items.push({ d: 0.1 + i * 0.01, f: () => { if (sprite(ctx, cam, S)) windows(ctx, cam, t, S, i * 5, glows); } }));
  items.push({ d: 1, f: () => lane(ctx, cam, P) });
  items.push({ d: 2, f: () => {
    doorLeaf(ctx, cam, DOORA.X, DOORA.Yb, DOORA.w, DOORA.h, doorOpen(t), '#2e6a72', glows);
    if (t < 31.95) gateLeaves(ctx, cam, GATE.X, GATE.Yb, GATE.w, GATE.h, gateOpen(t), glows);
    const lit = io(t, 24.5, 26.0);
    for (const [X, Y] of [[745, DOORA.Yb - 196], [GATE.X, GATE.Yb - GATE.h - 52]]) { const [x, y, z] = K.proj(cam, X, Y, 1); if (x > -100 && x < W + 100) lantern(ctx, x, y, 70 * z, lit, t, glows); }
    olive(ctx, cam, t, 3880, -434, P);
  } });
  for (const a of [householder(t), ...benchMen(t), gatekeeper(t)]) items.push({ d: 3, f: () => man(ctx, cam, a, P) });
  if (t >= 31.95) items.push({ d: 3.5, f: () => gateLeaves(ctx, cam, GATE.X, GATE.Yb, GATE.w, GATE.h, gateOpen(t), glows) });
  items.push({ d: 3.9, f: () => rock(ctx, cam, 3600, -400) });
  const m = dusty(t);
  items.push({ d: 4, f: () => { man(ctx, cam, m, P); hair(ctx, m, t, 1); dust(ctx, cam, m); footDust(ctx, m, t, m.walking); } });
  items.sort((p, q) => p.d - q.d);
  for (const it of items) it.f();
  finish(ctx, camFar(cam), t, P, glows);
  for (const f of o.birds || []) birds(ctx, cam, t, f[0], 9, f[1], f[2]);
}

function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H); [LO, LOX] = K.mk(W / 2, H / 2);
  A.clouds = paintClouds2();
  paintFar(); paintUpper();
  A.stone = paintStone();
  A.houses = HOUSES.map(paintHouse);
  A.hill = paintHill();
}

// ------------------------------------------------------------------ the shots
const STACK = { k1: [W / 2, 380], k2: [W / 2, 530], k3: [W / 2, 680] };
// cover: at the carved door the householder waves him away from the threshold
function S0(ctx, t) { const ts = 19.95 + 0.15 * t; townSet(ctx, clY(588 + 3 * t, 2.0, 1960, 124), ts, todAt(ts)); }
// the hill town in the low sun; the camera cranes down to the street where he walks in
function S1(ctx, t) {
  townSet(ctx, clY(kf(t, [[1.0, 1700], [6.0, -330]]), kf(t, [[1.0, 0.5], [6.0, 0.86]]), kf(t, [[1.0, 1960], [6.0, 1720]]), GY), t, todAt(t), { birds: [[1.4, 760, 1]] });
}
// travelling: he walks and starts up the steps
function S2(ctx, t) { const X = manX(t); townSet(ctx, clY(X + 90, 1.32, 1760, gyS(X)), t, todAt(t)); }
// «رب أشعث» close on him: the matted hair in the wind; he wipes his brow and looks up the lane
function S3(ctx, t) { const X = Math.min(manX(t), 477); townSet(ctx, clY(X + 46, kf(t, [[10.4, 2.5], [15.2, 2.75]]), 2120, gyS(X)), t, todAt(t)); }
// «مدفوع بالأبواب» the first door
function S4(ctx, t) { townSet(ctx, clY(kf(t, [[15.2, 556], [22.6, 600]]), kf(t, [[15.2, 1.85], [22.6, 2.0]]), 1920, 124), t, todAt(t)); }
// the second door: the bench
function S5(ctx, t) { townSet(ctx, clY(kf(t, [[22.6, 1250], [24.6, 1430], [28.4, 1470]]), 1.75, 1900, -52), t, todAt(t)); }
// the third: the gate
function S6(ctx, t) { townSet(ctx, clY(kf(t, [[28.4, 2180], [30.0, 2330], [33.6, 2372]]), 1.8, 1900, -228), t, todAt(t)); }
// dusk: up the path to the hilltop
function S7(ctx, t) { const X = manX(t); townSet(ctx, clY(X + 130, 0.95, 1650, gyS(X)), t, todAt(t), { birds: [[33.8, 700, -1]] }); }
// the rock; he brushes off the dust
function S8(ctx, t) { townSet(ctx, clY(kf(t, [[37.6, 3500], [40.0, 3540]]), 1.8, 1820, -400), t, todAt(t)); }
// «لو أقسم على الله لأبره» his raised hands; the camera pulls back slowly
function S9(ctx, t) { townSet(ctx, clY(kf(t, [[40.0, 3566], [48.8, 3470]]), kf(t, [[40.0, 2.4], [48.8, 1.55]]), kf(t, [[40.0, 1860], [48.8, 1770]]), -400), t, todAt(t)); }
// wide, rising: the lit town below, the small man on the dark hill; the hadith pages
function S10(ctx, t) {
  const u = K.ease.outCubic(K.prog(t, 48.8, 61));
  townSet(ctx, clY(K.lerp(3470, 3200, u), K.lerp(1.55, 0.42, u), K.lerp(1770, 1560, u), -400), t, todAt(t));
}
const SHOTS = [[0, S0, 0], [1.0, S1, 0.8], [6.0, S2, 0.6], [10.4, S3, 0.5], [15.2, S4, 0.5], [22.6, S5, 0], [28.4, S6, 0], [33.6, S7, 0], [37.6, S8, 0],
  [40.0, S9, 0], [48.8, S10, 0.8]];
function draw(ctx, t) {
  for (const k in ANCH) delete ANCH[k];
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][0]) i--;
  const nb = SHOTS[i + 1], pb = SHOTS[i];
  if (nb && nb[2] > 0 && t > nb[0] - nb[2] / 2) blend(ctx, t, pb[1], nb[1], K.prog(t, nb[0] - nb[2] / 2, nb[0] + nb[2] / 2));
  else if (i > 0 && pb[2] > 0 && t < pb[0] + pb[2] / 2) blend(ctx, t, SHOTS[i - 1][1], pb[1], K.prog(t, pb[0] - pb[2] / 2, pb[0] + pb[2] / 2));
  else pb[1](ctx, t);
  Object.assign(ANCH, STACK);
}
function blend(ctx, t, Af, Bf, u) {
  Af(ctx, t);
  BUFX.setTransform(1, 0, 0, 1, 0, 0); BUFX.globalAlpha = 1; BUFX.globalCompositeOperation = 'source-over';
  BUFX.clearRect(0, 0, W, H);
  Bf(BUFX, t);
  ctx.save(); ctx.globalAlpha = K.ease.inOutSine(u); ctx.drawImage(BUF, 0, 0); ctx.restore();
}
function labelAt(key) { return ANCH[key] || null; }

export default {
  style: 'story_hilltown', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 200, bottom: 1120 }, hookBias: 0.0,
  endRegion: { top: 220, bottom: 1130 }, endBias: 0.2,
  scrim: 0.42, vignette: 0.45, grain: 0.045,
};
