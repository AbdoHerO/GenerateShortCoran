// h5351 «ليس الشديد بالصرعة، إنما الشديد الذي يملك نفسه عند الغضب» (Abu Hurayrah; al-Bukhari 6114, Muslim 2609) :
// STORY EPISODE for a SAYING (everyday situations, no named people, no claimed historical event). Built only from the
// hadith and its HadeethEnc explanation: «القوةَ الحقيقيةَ ليست قوةَ الجَسَد، أو الذي يَصْرَعُ غيرَه من الأقوياء، وإنما القويُّ
// الشديدُ هو الذي جاهَدَ نفسَه وقَهَرَها حينما يَشتدُّ به الغضبُ». One afternoon of one strong man in an oasis town:
//   0 cover   the friendly wrestling on the soft sand of the square: the strong man in brick red grips his opponent
//   1 hook + narrator line: late afternoon; the camera cranes down over the square (palms over a mud wall, houses, market);
//            men walk in and stand in a ring around a patch of soft sand; the strong man stretches, a man in olive steps in
//   2 bout one (sport only: grips, pushing, a fall on soft sand): he lays the man in olive on his back in the sand
//            (a puff of sand), then gives him his hand and pulls him up
//   3 the ring of men claps; the man in olive brushes the sand off and pats his shoulder; a man in indigo steps in
//   4 bout two: a long push; he lifts and lays the man in indigo on the sand; the men cheer, one raises his arm
//            «ليس الشديد بالصرعة،» (a caption attached to no one); he helps the man up
//   5 golden hour, the market at the edge of the square: he buys a big clay jar from the potter
//   6 a man in a hurry with a load of firewood on his shoulder brushes past him: the end of the load knocks the jar out
//            of his hands; it breaks at his feet
//   7 the man turns on him and blames him (pointing, waving); the strong man's shoulders rise, he steps forward
//   8 close on his hand: it clenches into a fist and trembles ... then slowly opens
//            «إنما الشديد الذي يملك نفسه عند الغضب».» he breathes out, steps back, sits down on the bench, answers calmly (a
//            hand on his chest, the other hand open); the man lowers his arm, puts his hand on his chest and goes his way
//   9 he kneels and gathers the shards into a cloth
//  10 dusk: he walks home across the empty square past the sand where he wrestled; the hadith page, the source, the brand.
// No blows, no injury, no anger in the matches: everyone gets up. Faceless adult men only; no women, no children. Never
// the Prophet ﷺ in any form: his words are captions at the top centre, attached to no one, over neutral eye-level shots
// (no sun disc, no rays). Nothing for Allah, nothing of the unseen (the explanation's mention of the devil is not drawn).
// No text here: every string comes from render_data.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX, LO, LOX;
const A = {};

// ------------------------------------------------------------------ characters
const LK = {
  // the strong man: brick-red robe, saffron turban, black beard, sleeves rolled
  C: { skin: '#b98860', beard: '#1a120c', robe: '#8e3a2a', wrap: '#e6b44c', wrapStyle: 'turban', trousers: '#3a2420', rolled: true },
  // first opponent: olive robe, white cap, brown beard
  O1: { skin: '#c49a76', beard: '#5a4030', robe: '#6c7440', wrap: '#f2ece0', wrapStyle: 'cap', trousers: '#3c3e2c', rolled: true },
  // second opponent: indigo robe, white head-cloth, black beard
  O2: { skin: '#a87a58', beard: '#2a1e16', robe: '#3a4c78', wrap: '#efe8da', wrapStyle: 'ghutra', trousers: '#2a3248', rolled: true },
  // the man in a hurry: mustard robe, brown cloak, cream head-cloth, grey beard
  HM: { skin: '#b4865f', beard: '#7a6a5a', robe: '#b08a3a', robe2: '#6a4a2e', cloak: true, wrap: '#e8e0d0', wrapStyle: 'ghutra', trousers: '#4a3a2a' },
  // the potter
  PT: { skin: '#b08460', beard: '#b4ada2', robe: '#7a6a52', wrap: '#e2d8c2', wrapStyle: 'cap', trousers: '#5a4c3c', rolled: true },
  S1: { skin: '#c09272', beard: '#3a2c22', robe: '#5e7a4a', wrap: '#f4efe4', wrapStyle: 'turban', trousers: '#44483a' },
  S2: { skin: '#b88a66', beard: '#8a8378', robe: '#d6c8ac', wrap: '#fbf8f0', wrapStyle: 'turban', trousers: '#6a5a48' },
  S3: { skin: '#a87a58', beard: '#241a14', robe: '#6a5a7e', wrap: '#ddd6c6', wrapStyle: 'cap', trousers: '#4a4a40' },
  S4: { skin: '#bd9070', beard: '#5a4a3a', robe: '#a0623a', wrap: '#efe6d2', wrapStyle: 'ghutra', trousers: '#4a3428' },
  S5: { skin: '#b4865f', beard: '#2a1e16', robe: '#4e6c7e', wrap: '#efe8da', wrapStyle: 'turban', trousers: '#3a3e44' },
  S6: { skin: '#c09272', beard: '#9a948a', robe: '#8a4a5a', robe2: '#e0d4bc', cloak: true, wrap: '#f4efe4', wrapStyle: 'ghutra', trousers: '#44383a' },
  S7: { skin: '#b88a66', beard: '#2c241e', robe: '#c08a3a', wrap: '#ddd6c6', wrapStyle: 'cap', trousers: '#5a4a3a' },
  S8: { skin: '#a87a58', beard: '#6a5a4a', robe: '#7e8a96', wrap: '#efe8da', wrapStyle: 'turban', trousers: '#3a3e44' },
  M1: { skin: '#b4865f', beard: '#3a2a1e', robe: '#5a6e8a', wrap: '#ece4d0', wrapStyle: 'cap', trousers: '#3a3a40', bundle: '#8a6a4a' },
  M2: { skin: '#c09272', beard: '#2c241e', robe: '#9a5a3a', wrap: '#f2ece0', wrapStyle: 'turban', trousers: '#4a3428' },
};
const CS = 1.1, O2S = 1.06;

// ------------------------------------------------------------------ time of day (afternoon → golden → sunset → dusk)
const BASEP = { top: '#4a7ab8', mid: '#92b6d8', low: '#ecd9b8', hor: '#f6d6a4', cloudA: 0.7, cw: 0.2,
  grade: '#ffe8c8', gradeA: 0.12, rim: '#ffd49a', rimA: 0.65, key: '#fff0d4', keyA: 0.18, dir: -1, hazeC: '#f0d8b4', hazeA: 0.32,
  dust: 0.25, shadowA: 0.42, glowC: '#ffd9a0', glowA: 0.1, shadowL: 1.2, star: 0, win: 0, night: 0 };
const T_ = (o) => ({ ...BASEP, ...o });
const TOD = {
  after: T_({}),
  golden: T_({ top: '#4a5e98', mid: '#b49aa8', low: '#ffbe88', hor: '#ffd39a', cw: 0.8, grade: '#ffcf9c', gradeA: 0.2, rim: '#ffb066', rimA: 0.9,
    key: '#ffd8aa', keyA: 0.18, hazeC: '#f4b88c', hazeA: 0.45, dust: 0.4, shadowA: 0.36, glowC: '#ffb466', glowA: 0.2, shadowL: 1.8 }),
  sunset: T_({ top: '#2f3b70', mid: '#8a6a88', low: '#f09c7c', hor: '#ffaa6c', cloudA: 0.8, cw: 0.95, grade: '#e8a88c', gradeA: 0.3, rim: '#ff9e62', rimA: 0.7,
    key: '#ffb880', keyA: 0.12, hazeC: '#d8a890', hazeA: 0.4, dust: 0.15, shadowA: 0.3, glowC: '#ff9a58', glowA: 0.2, shadowL: 1.0, win: 0.5, night: 0.3 }),
  dusk: T_({ top: '#151d3e', mid: '#3c3c6c', low: '#8c627a', hor: '#c27c6a', cloudA: 0.45, cw: 0.9, grade: '#8a94c4', gradeA: 0.42, rim: '#ffb070', rimA: 0.4,
    key: '#ffc890', keyA: 0.08, hazeC: '#6c6c92', hazeA: 0.35, dust: 0.02, shadowA: 0.24, glowA: 0.06, shadowL: 0.2, star: 0.8, win: 1, night: 1 }),
};
function todAt(t) { return K.palAt(t, [[0, TOD.after], [23.6, TOD.after], [26.5, TOD.golden], [46, TOD.golden], [52, TOD.sunset], [59, TOD.dusk]]); }

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k) => K.keys(t, k, K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const REST = [[-0.02, -0.5], [0.02, -0.49]], CHEST = [0.07, -0.66];
const breathe = (t, ph = 0) => 0.006 * Math.sin(t * 1.9 + ph);
function turn(t, a, from, to, d = 0.3) {
  if (t <= a) return from; if (t >= a + d) return to;
  const u = (t - a) / d, f = K.lerp(from, to, (1 - Math.cos(Math.PI * u)) / 2);
  return Math.sign(f || to) * Math.max(0.14, Math.abs(f));
}
// camera: world X at the screen centre, zoom z, world Y = Yref drawn at screen y = sy
function cam(X, z, sy, Yref = GY) { return { x: X, y: 0, z, hy: sy - Yref * z, cx: W / 2 }; }
function toLocal(a, X, Y) { const s = MH * (a.sc || 1), f = Math.sign(a.facing) || 1; return [((X - a.X) / s) * f, (Y - a.Y) / s]; }
// piecewise-linear walk: keys [[t, X], ...] -> {X, moving, dist}
function track(t, ks) {
  if (t <= ks[0][0]) return { X: ks[0][1], moving: false, dist: 0, dir: 0 };
  let dist = 0;
  for (let i = 0; i < ks.length - 1; i++) {
    const [ta, xa] = ks[i], [tb, xb] = ks[i + 1];
    if (t < tb) { const u = (t - ta) / (tb - ta), X = xa + (xb - xa) * u; return { X, moving: xb !== xa, dist: dist + Math.abs(X - xa), dir: Math.sign(xb - xa) }; }
    dist += Math.abs(xb - xa);
  }
  return { X: ks[ks.length - 1][1], moving: false, dist, dir: 0 };
}
function light(P, a = {}) {
  return { dir: P.dir, rim: P.rim, rimA: P.rimA, key: P.key, keyA: P.keyA, amb: P.night > 0.3 ? '#2a3058' : '#2a2436', ambA: 0.05 + 0.12 * P.night, shadow: '#24182a', tex: 0.12 };
}
function castShadow(ctx, sx, sy, s, P, al = 1, w = 0.16) {
  const L = P.shadowL;
  if (L <= 0.05) return;
  ctx.save(); ctx.globalAlpha = 0.2 * Math.min(1, L) * al;
  ctx.translate(sx, sy); ctx.transform(1, 0, -P.dir * L * 0.9, 0.12, 0, 0);
  ctx.drawImage(K.glowSprite('#1a0e06'), -s * w, -s * 1.0, s * w * 2, s * 1.0);
  ctx.restore();
}
// a man: a.rot rotates the whole figure about its ground point (a fall on the sand); a.pose2 + a.mixU cross-fade two poses
// (standing up, sitting down); props drawn by a.draw after the figure
function man(ctx, cm, a, P) {
  const [x, y, z] = K.proj(cm, a.X, a.Y, 1), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  a.sx = x; a.sy = y; a.s = s;
  if (x < -s * 1.3 || x > W + s * 1.3 || al <= 0.01) return a;
  const L = light(P, a);
  if (a.rot) {
    const r = a.rot, lift = (a.lift || 0) * s, k = Math.abs(Math.sin(r)), u2 = a.pose2 ? K.clamp(a.mixU ?? 0) : 0;
    if (u2 > 0.001) K.figure(ctx, x + (a.dx2 || 0) * s * a.facing, y, s, a.facing, a.pose2, a.look, L, { shadowA: P.shadowA * al * u2, alpha: al * u2 });
    if (u2 > 0.999) { a.pose = a.pose2; return a; }
    ctx.save(); ctx.globalAlpha = 0.38 * al * (1 - u2);
    ctx.drawImage(K.glowSprite('#1a0e06'), x + Math.sin(r) * 0.42 * s - s * (0.14 + 0.42 * k), y - 0.04 * s, s * (0.28 + 0.84 * k), 0.08 * s);
    ctx.restore();
    ctx.save(); ctx.translate(x, y - lift); ctx.rotate(r);
    K.figure(ctx, 0, 0, s, a.facing, a.pose, a.look, L, { shadow: false, alpha: al * (1 - u2) });
    ctx.restore();
    return a;
  }
  const u = a.pose2 ? K.clamp(a.mixU ?? 0) : 0;
  if (a.pose.mode === 'stand' && u < 0.5) castShadow(ctx, x, y, s, P, al * (1 - u));
  if (u > 0.001 && u < 0.999) {
    K.figure(ctx, x, y, s, a.facing, a.pose, a.look, L, { shadowA: P.shadowA * al * (1 - u), alpha: al * (1 - u) });
    K.figure(ctx, x, y - (a.dy2 || 0) * s, s, a.facing, a.pose2, a.look, L, { shadowA: P.shadowA * al * u, alpha: al * u });
    a.pose = a.pose2;
  } else {
    if (u >= 0.999) a.pose = a.pose2;
    K.figure(ctx, x, y, s, a.facing, a.pose, a.look, L, { shadowA: P.shadowA * al, alpha: al });
  }
  return a;
}
function handScr(a, i) { const h = a.pose._hands?.[i] || a.pose.hands[i]; return [a.sx + a.facing * h[0] * a.s, a.sy + h[1] * a.s]; }
const actorItem = (ctx, cm, P, a) => ({ Y: a.Y + (a.dY || 0), f: () => { man(ctx, cm, a, P); if (a.draw && (a.alpha ?? 1) > 0.01) a.draw(ctx, cm, a, P); } });
const walkP = (dist, sc = 1, lean = 0.05, stride) => K.walkPose(dist / (MH * sc), stride ? { lean, stride } : { lean });
const stand = (lean, hands, head, feet) => K.standPose({ lean, hands, headTilt: head, feet });

// ------------------------------------------------------------------ painted backdrops (setup)
function paintClouds() {
  const base = K.paintSky({ w: 2160, h: 900, seed: 71, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.2, y1: 0.85, cover: 0.3, col: '#c9cfdc', lit: '#ffffff', litBottom: 0.75, sx: 640, sy: 70, flat: false } });
  return [base, K.tint(base, '#ff9c70', 0.6, { lift: '#ff8a70', liftA: 0.14 })];
}
function paintFar() {
  const r1 = K.paintRidge({ w: 2600, h: 640, seed: 63, top: 300, amp: 140, cells: 3, oct: 5, stops: [[0, '#c09a80'], [0.5, '#a88270'], [1, '#90705e']], paint: 0.7, rim: { col: '#ffe8d0', a: 0.35, w: 2 } });
  A.far1 = { variants: [r1.c], p: 0.04, x0: -1300, y0: -660, tile: true };
  const r2 = K.paintRidge({ w: 2800, h: 560, seed: 69, top: 260, amp: 60, cells: 5, oct: 4, stops: [[0, '#cba682'], [0.4, '#b6926e'], [1, '#9e7e5e']], paint: 0.5, rim: { col: '#ffe8c8', a: 0.25, w: 2 } });
  A.far2 = { variants: [r2.c], p: 0.09, x0: -1400, y0: -440, tile: true };
}
function palmShape(x, px, base, hh, lean, col, trunk, sway = 0) {
  x.strokeStyle = trunk; x.lineWidth = hh * 0.035; x.lineCap = 'round';
  x.beginPath(); x.moveTo(px, base); x.quadraticCurveTo(px + lean * 0.4, base - hh * 0.55, px + lean, base - hh); x.stroke();
  x.strokeStyle = K.rgba('#000000', 0.18); x.lineWidth = hh * 0.008;
  for (let k = 1; k < 14; k++) { const u = k / 14, yy = base - hh * u, xx = px + lean * (0.4 * 2 * u * (1 - u) + u * u); x.beginPath(); x.moveTo(xx - hh * 0.018, yy); x.lineTo(xx + hh * 0.018, yy - hh * 0.01); x.stroke(); }
  const tx = px + lean, ty = base - hh;
  for (let f = 0; f < 11; f++) {
    const a = -Math.PI / 2 + (f / 10 - 0.5) * 3.7 + sway * (0.6 + 0.4 * Math.sin(f * 1.7)), L = hh * (0.3 + 0.06 * (f % 3));
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.6 + L * 0.35;
    x.fillStyle = f % 2 ? col : K.shade(col, -0.12);
    x.beginPath(); x.moveTo(tx, ty); x.quadraticCurveTo(tx + Math.cos(a) * L * 0.6, ty + Math.sin(a) * L * 0.6 - L * 0.16, ex, ey);
    x.quadraticCurveTo(tx + Math.cos(a) * L * 0.5, ty + Math.sin(a) * L * 0.5 + L * 0.04, tx, ty + 4); x.fill();
  }
  x.fillStyle = '#b86a2a'; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(tx + s * hh * 0.04, ty + hh * 0.05, hh * 0.025, hh * 0.04, 0, 0, K.TAU); x.fill(); }
}
const OW = 3000, OH = 720, OP = 0.3;
function paintOasis() {
  const [c, x] = K.mk(OW, OH), base = 640;
  for (let i = 0; i < 70; i++) {
    const u = K.rnd(i, 41) * OW, hh = 160 + K.rnd(i, 42) * 120;
    for (const ox of [0, OW, -OW]) palmShape(x, u + ox, base - 120 - K.rnd(i, 43) * 80, hh, (K.rnd(i, 44) - 0.5) * 40, K.shade('#4e6a3a', (K.rnd(i, 45) - 0.5) * 0.25), '#6a5a44');
  }
  for (let i = 0; i < 90; i++) {
    const cl = Math.floor(K.rnd(i, 51) * 6), u = (cl + 0.5) * (OW / 6) + (K.rnd(i, 52) - 0.5) * 380;
    const y = base - 60 - K.rnd(i, 53) * 120, w = 30 + K.rnd(i, 54) * 50, h = 22 + K.rnd(i, 55) * 30, col = ['#d6b48a', '#c8a47a', '#e0c49a', '#bf9a70'][i % 4];
    for (const ox of [0, OW, -OW]) {
      const X = u + ox;
      x.fillStyle = K.shade(col, -0.22); x.fillRect(X + w * 0.5, y - h, w * 0.22, h + 3);
      x.fillStyle = col; x.fillRect(X - w * 0.5, y - h, w, h + 3);
      x.fillStyle = K.shade(col, 0.12); x.fillRect(X - w * 0.5 - 1, y - h - 3, w + 2, 4);
    }
  }
  for (let i = 0; i < 60; i++) {
    const u = K.rnd(i, 61) * OW, hh = 200 + K.rnd(i, 62) * 140;
    for (const ox of [0, OW, -OW]) palmShape(x, u + ox, base + 40, hh, (K.rnd(i, 63) - 0.5) * 50, K.shade('#55743e', (K.rnd(i, 64) - 0.5) * 0.25), '#76644a');
  }
  const g = x.createLinearGradient(0, 300, 0, OH); g.addColorStop(0, 'rgba(240,220,190,0)'); g.addColorStop(1, 'rgba(240,220,190,0.25)');
  x.globalCompositeOperation = 'source-atop'; x.fillStyle = g; x.fillRect(0, 0, OW, OH);
  A.oasis = { variants: [c], p: OP, x0: -1500, y0: 170 - OH, tile: true };
}
function houseBlock(x, x0, bw, bh, col, i, door, win = true) {
  x.fillStyle = col; x.fillRect(x0, -bh, bw, bh);
  for (let k = 0; k < (bw * bh) / 240; k++) K.dab(x, x0 + K.rnd(k + i * 991, 83) * bw, -K.rnd(k + i * 991, 84) * bh, 16 + K.rnd(k, 85) * 50, 3 + K.rnd(k, 86) * 6, (K.rnd(k, 87) - 0.5) * 0.3, K.shade(col, (K.rnd(k + i, 88) - 0.5) * 0.16), 0.3, k + i * 3000, 3);
  x.fillStyle = K.shade(col, 0.1); x.fillRect(x0 - 4, -bh - 12, bw + 8, 14);
  x.fillStyle = '#5a3e26'; for (let u = x0 + 14; u < x0 + bw - 8; u += 34) x.fillRect(u, -bh + 8, 10, 8);
  // a wooden drain spout
  x.fillStyle = '#6a4a2c'; x.fillRect(x0 + bw * 0.2, -bh + 2, 26, 8);
  if (door != null) {
    const dx = door;
    x.fillStyle = '#3a2618'; x.beginPath(); x.roundRect(dx - 30, -156, 60, 156, [6, 6, 0, 0]); x.fill();
    x.fillStyle = '#7a5434'; x.fillRect(dx - 26, -150, 24, 150); x.fillRect(dx + 2, -150, 24, 150);
    x.fillStyle = '#5a3a22'; x.fillRect(dx - 40, -170, 80, 12);
  }
  if (win && bh > 230) { x.fillStyle = '#3a2618'; x.fillRect(x0 + bw * 0.66, -bh + 50, 34, 40); x.strokeStyle = '#7a5434'; x.lineWidth = 3; for (const q of [-6, 6]) { x.beginPath(); x.moveTo(x0 + bw * 0.66 + 17 + q, -bh + 50); x.lineTo(x0 + bw * 0.66 + 17 + q, -bh + 90); x.stroke(); } }
  x.fillStyle = 'rgba(20,12,6,0.18)'; x.fillRect(x0 + bw - 18, -bh, 18, bh);
}
const RW = { X0: -2800, X1: 2800, top: 760 };
const WALL = { x0: -760, x1: 760, h: 118 };
const WINS = [];
function paintRow() {
  const pad = 20, w = RW.X1 - RW.X0, top = RW.top;
  const [c, x] = K.mk((w + 2 * pad) * PS, (top + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, top * PS);
  const L = (X) => X - RW.X0;
  // palms behind the houses
  for (let i = 0; i < 26; i++) { const u = 100 + i * 215 + K.rnd(i, 71) * 90; if (u > L(WALL.x0) - 60 && u < L(WALL.x1) + 60) continue; palmShape(x, u, -160, 380 + K.rnd(i, 72) * 140, (K.rnd(i, 73) - 0.5) * 70, K.shade('#55783c', (K.rnd(i, 74) - 0.5) * 0.2), '#7a6448'); }
  const row = (X0, X1, seed) => {
    let X = X0, i = seed;
    while (X < X1 - 40) {
      const bw = Math.min(160 + K.rnd(i, 81) * 140, X1 - X), bh = 200 + K.rnd(i, 82) * 130;
      const door = bw > 130 && K.rnd(i, 90) < 0.75 ? L(X) + bw * (0.25 + 0.5 * K.rnd(i, 89)) : null;
      houseBlock(x, L(X), bw, bh, ['#d8b88c', '#cba47c', '#e0c49c', '#c49c72'][i % 4], i, door);
      if (bh > 230) WINS.push([X + bw * 0.66 + 17, FB - bh + 70, K.rnd(i, 91)]);
      X += bw + 6; i++;
    }
  };
  row(RW.X0, WALL.x0, 0);
  row(WALL.x1, RW.X1, 40);
  // the mud wall of the square (palms rise behind it)
  const col = '#cdaa80';
  x.fillStyle = col; x.fillRect(L(WALL.x0), -WALL.h, WALL.x1 - WALL.x0, WALL.h);
  for (let k = 0; k < ((WALL.x1 - WALL.x0) * WALL.h) / 200; k++) K.dab(x, L(WALL.x0) + K.rnd(k, 301) * (WALL.x1 - WALL.x0), -K.rnd(k, 302) * WALL.h, 14 + K.rnd(k, 303) * 40, 3 + K.rnd(k, 304) * 5, 0, K.shade(col, (K.rnd(k, 305) - 0.5) * 0.18), 0.3, k + 9000, 3);
  x.fillStyle = K.shade(col, 0.08); x.beginPath(); x.moveTo(L(WALL.x0), -WALL.h + 4);
  for (let u = L(WALL.x0); u <= L(WALL.x1); u += 4) x.lineTo(u, -WALL.h - 6 - 5 * Math.abs(Math.sin((u / 140) * Math.PI)));
  x.lineTo(L(WALL.x1), -WALL.h + 4); x.closePath(); x.fill();
  x.fillStyle = K.rgba('#2a1a10', 0.2); x.fillRect(L(WALL.x0), -WALL.h + 4, WALL.x1 - WALL.x0, 6);
  return { c, X0: RW.X0 - pad, Y0: FB - top, w: w + 2 * pad, h: top + 6 };
}
const GW = 2400;
function paintEarth() {
  const Hc = 560, [c, x] = K.mk(GW, Hc);
  const g = x.createLinearGradient(0, 0, 0, Hc); g.addColorStop(0, '#d8bc8e'); g.addColorStop(1, '#b4966a');
  x.fillStyle = g; x.fillRect(0, 0, GW, Hc);
  for (let i = 0; i < 1000; i++) {
    const cx = K.rnd(i, 91) * GW, cy = Math.pow(K.rnd(i, 92), 0.9) * Hc, L = (20 + K.rnd(i, 93) * 70) * (0.6 + cy / 400);
    for (const ox of [-GW, 0, GW]) K.dab(x, cx + ox, cy, L, 3 + cy / 140, 0, K.shade('#cbaf80', (K.rnd(i, 94) - 0.5) * 0.24), 0.25, i + 6100, 3);
  }
  for (let i = 0; i < 300; i++) { const cx = K.rnd(i, 95) * GW, cy = K.rnd(i, 96) * Hc, r = (1.5 + K.rnd(i, 97) * 3) * (0.6 + cy / 300); x.fillStyle = K.rgba('#5a4026', 0.2); x.beginPath(); x.ellipse(cx, cy, r * 1.3, r * 0.6, 0, 0, K.TAU); x.fill(); x.fillStyle = K.shade('#ccb088', (K.rnd(i, 98) - 0.5) * 0.3); x.beginPath(); x.ellipse(cx, cy - r * 0.2, r * 1.1, r * 0.55, 0, 0, K.TAU); x.fill(); }
  for (let i = 0; i < 60; i++) { const cx = K.rnd(i, 99) * GW, cy = 6 + K.rnd(i, 100) * 30, n = 4; x.strokeStyle = K.shade('#9a8a4a', (K.rnd(i, 101) - 0.5) * 0.3); x.lineWidth = 2; for (let k = 0; k < n; k++) { const a = (k / (n - 1) - 0.5) * 1.2; for (const ox of [-GW, 0, GW]) { x.beginPath(); x.moveTo(cx + ox, cy); x.lineTo(cx + ox + Math.sin(a) * 14, cy - 14 * Math.cos(a)); x.stroke(); } } }
  return c;
}

// ------------------------------------------------------------------ per-frame set pieces
function sky(ctx, cm, t, P) {
  const hz = cm.hy, g = ctx.createLinearGradient(0, hz - 1500, 0, hz + 30);
  g.addColorStop(0, P.top); g.addColorStop(0.45, P.mid); g.addColorStop(0.82, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  if (P.star > 0.02) K.stars(ctx, t, { n: 180, y0: 0, y1: Math.max(10, hz - 400), a: P.star, seed: 23 });
  const y = hz - 1550, drift = -(t * 9 + cm.x * 0.03);
  for (const [i, a] of [[0, 1 - P.cw], [1, P.cw]]) {
    if (a * P.cloudA < 0.01) continue;
    ctx.save(); ctx.globalAlpha = Math.min(1, a) * P.cloudA;
    const c = A.clouds[i], cw = c.width;
    for (let x = ((drift % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(c, x, y, cw, c.height);
    ctx.restore();
  }
}
function drawRow(ctx, cm) {
  const R = A.row, z = cm.z, [sx, sy] = K.proj(cm, R.X0, R.Y0, 1);
  const Xa = Math.max(R.X0, cm.x - cm.cx / z - 20), Xb = Math.min(R.X0 + R.w, cm.x + (W - cm.cx) / z + 20);
  if (Xb <= Xa) return;
  const s0 = (Xa - R.X0) * PS, sw = (Xb - Xa) * PS;
  ctx.drawImage(R.c, s0, 0, sw, R.c.height, sx + (Xa - R.X0) * z, sy, (Xb - Xa) * z, R.h * z);
}
// the tall palms behind the wall of the square (swaying)
const BPALMS = [{ X: -600, h: 560, l: -30, ph: 0.3 }, { X: -330, h: 610, l: 26, ph: 1.7 }, { X: -60, h: 540, l: -18, ph: 2.9 }, { X: 240, h: 600, l: 30, ph: 0.9 }, { X: 540, h: 570, l: -24, ph: 2.2 }];
function backPalms(ctx, cm, t, P) {
  const leaf = K.mix('#55743c', '#141c26', P.night), trunk = K.mix('#7a6448', '#22202e', P.night);
  for (const p of BPALMS) {
    const [x, y, z] = K.proj(cm, p.X, FB - 30, 1);
    if (x < -400 * z || x > W + 400 * z) continue;
    const sw = 0.05 * Math.sin(t * 0.8 + p.ph) + 0.03 * Math.sin(t * 1.9 + p.ph);
    ctx.save(); ctx.translate(x, y); ctx.scale(z, z); palmShape(ctx, 0, 0, p.h, p.l + sw * 40, leaf, trunk, sw); ctx.restore();
  }
}
function ground(ctx, cm, P) {
  K.drawLayer(ctx, cm, { variants: [A.earth], p: 1, x0: -1200, y0: FB - 4, tile: true }, 0);
  const gb = K.proj(cm, 0, FB + 552, 1)[1];
  if (gb < H) { ctx.fillStyle = '#b4966a'; ctx.fillRect(0, gb, W, H - gb); }
  const yb = K.proj(cm, 0, FB, 1)[1];
  const ao = ctx.createLinearGradient(0, yb - 4, 0, yb + 34 * cm.z); ao.addColorStop(0, K.rgba('#2a1608', 0.3)); ao.addColorStop(1, K.rgba('#2a1608', 0));
  ctx.fillStyle = ao; ctx.fillRect(0, yb - 4, W, 38 * cm.z + 4);
}
// the patch of soft sand where they wrestle: raked, then scuffed where the men fell
const RING = { X: 0, Y: GY + 14, rx: 480, ry: 66 };
function sandRing(ctx, cm, t, P) {
  const [x, y, z] = K.proj(cm, RING.X, RING.Y, 1);
  if (x + RING.rx * z < -50 || x - RING.rx * z > W + 50) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(1, RING.ry / RING.rx);
  const g = ctx.createRadialGradient(0, 0, RING.rx * z * 0.2, 0, 0, RING.rx * z);
  g.addColorStop(0, K.mix('#f0dfba', '#5a5068', P.night * 0.7)); g.addColorStop(0.8, K.rgba(K.mix('#ead6ac', '#5a5068', P.night * 0.7), 0.9)); g.addColorStop(1, K.rgba('#e6d0a4', 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, RING.rx * z, 0, K.TAU); ctx.fill();
  // raked rings
  ctx.strokeStyle = K.rgba('#b89a6a', 0.35); ctx.lineWidth = Math.max(1, 2 * z);
  for (let k = 1; k < 5; k++) { ctx.beginPath(); ctx.arc(0, 0, RING.rx * z * k * 0.19, 0, K.TAU); ctx.stroke(); }
  ctx.restore();
  // scuffs: footmarks and the hollows where the men fell
  for (const [X, Y, t0, r] of [[150, GY + 6, 12.4, 1], [170, GY + 8, 20.7, 1.2], [-60, GY + 2, 9.6, 0.6], [60, GY + 10, 17.0, 0.6]]) {
    if (t < t0) continue;
    const [sx, sy] = K.proj(cm, X, Y, 1);
    ctx.save(); ctx.globalAlpha = 0.28 * Math.min(1, (t - t0) * 2);
    ctx.drawImage(K.glowSprite('#8a6a40'), sx - 110 * z * r, sy - 12 * z * r, 220 * z * r, 24 * z * r); ctx.restore();
  }
}
// sand thrown up by a fall: soft puffs that spread and settle
function sandPuff(ctx, cm, X, Y, t0, t, k = 1) {
  const age = t - t0; if (age < 0 || age > 1.8) return;
  const [x, y, z] = K.proj(cm, X, Y, 1), u = age / 1.8;
  for (let i = 0; i < 9; i++) {
    const dir = (K.rnd(i, 501) - 0.5) * 2, r = (30 + 70 * K.ease.outCubic(u) + 20 * K.rnd(i, 502)) * z * k;
    const px = x + dir * (60 + 150 * K.ease.outCubic(u)) * z * k, py = y - (10 + 40 * K.rnd(i, 503)) * z * k * Math.sin(Math.PI * Math.min(1, u * 1.3));
    K.puff(ctx, px, py, r, '#ecd8b0', 0.55 * (1 - u) * (0.6 + 0.4 * K.rnd(i, 504)), i, i);
  }
}
// market stalls (striped awnings that stir) and the bench
const STALLS = [{ X: 820, c1: '#a83a32', goods: 'jars' }, { X: 1720, c1: '#2f5e8a', goods: 'cloth' }, { X: 2140, c1: '#c08a2a', goods: 'dates' }];
function stall(ctx, cm, S, t, i, P) {
  const [x, y, z] = K.proj(cm, S.X, FB + 26, 1);
  if (x < -260 * z || x > W + 260 * z) return;
  const w = 230 * z, hp = 280 * z, flap = 4 * z * Math.sin(t * 2.2 + i) + 2 * z * Math.sin(t * 5.1 + i);
  ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), x - w * 0.6, y - 14 * z, w * 1.2, 28 * z); ctx.restore();
  ctx.fillStyle = '#6a4a2c'; for (const s of [-1, 1]) ctx.fillRect(x + s * w / 2 - 5 * z, y - hp, 10 * z, hp);
  ctx.fillStyle = '#7a5838'; ctx.fillRect(x - w * 0.46, y - 92 * z, w * 0.92, 12 * z);
  ctx.fillStyle = '#5a4028'; for (const s of [-0.38, 0.38]) ctx.fillRect(x + s * w - 4 * z, y - 82 * z, 8 * z, 82 * z);
  if (S.goods === 'dates') for (let k = 0; k < 4; k++) { const cx = x + (k - 1.5) * 46 * z; ctx.fillStyle = '#c8a46a'; ctx.beginPath(); ctx.ellipse(cx, y - 96 * z, 22 * z, 9 * z, 0, 0, K.TAU); ctx.fill(); ctx.fillStyle = K.shade('#6a3a1e', (k % 2) * 0.1); ctx.beginPath(); ctx.ellipse(cx, y - 104 * z, 17 * z, 12 * z, 0, Math.PI, 0); ctx.fill(); }
  if (S.goods === 'cloth') for (let k = 0; k < 5; k++) { ctx.fillStyle = ['#b04a3a', '#e0d4b8', '#5e7a4a', '#d8b860', '#8a4a7a'][k]; ctx.beginPath(); ctx.roundRect(x + (k - 2) * 36 * z - 15 * z, y - 116 * z, 30 * z, 22 * z, 4 * z); ctx.fill(); }
  if (S.goods === 'jars') {
    // jars on the table (the one he buys leaves the table) and big jars on the ground
    const gone = t > 26.35 ? 1 : 0;
    for (let k = 0; k < 4; k++) { if (k === 1 && gone) continue; jar(ctx, x + (k - 1.5) * 46 * z, y - 92 * z, (46 + (k % 2) * 12) * z, 0, ['#a8643a', '#c08050', '#8a5232', '#b47048'][k]); }
    for (let k = 0; k < 3; k++) jar(ctx, x + (k - 1) * 70 * z + w * 0.62, y + 4 * z, (70 + (k % 2) * 16) * z, 0, ['#9a5a34', '#b06c40', '#8a5030'][k]);
  }
  const top = y - hp, fr = y - hp + 50 * z + flap;
  ctx.save(); ctx.beginPath(); ctx.moveTo(x - w * 0.6, top - 20 * z); ctx.lineTo(x + w * 0.6, top - 20 * z); ctx.lineTo(x + w * 0.66, fr);
  for (let k = 8; k >= 0; k--) { const xx = x - w * 0.66 + (w * 1.32 * k) / 8; ctx.quadraticCurveTo(xx + w * 0.08, fr + 16 * z, xx, fr); }
  ctx.closePath(); ctx.fillStyle = K.mix(S.c1, '#2a2040', P.night * 0.6); ctx.fill(); ctx.clip();
  ctx.fillStyle = K.mix('#f2e8d2', '#4a4860', P.night * 0.6); for (let k = 0; k < 7; k++) { const xx = x - w * 0.66 + k * w * 0.2; ctx.beginPath(); ctx.moveTo(xx, top - 30 * z); ctx.lineTo(xx + w * 0.09, top - 30 * z); ctx.lineTo(xx + w * 0.1, fr + 20 * z); ctx.lineTo(xx + w * 0.01, fr + 20 * z); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = K.rgba('#000000', 0.15); ctx.fillRect(x - w, fr - 6 * z, w * 2, 30 * z);
  ctx.restore();
}
// a clay jar: x, y = the middle of its base; h = its height in px; rot about the base
function jar(ctx, x, y, h, rot = 0, col = '#b0643a') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  const w = h * 0.36;
  const g = ctx.createLinearGradient(-w, 0, w, 0); g.addColorStop(0, K.shade(col, -0.25)); g.addColorStop(0.4, K.shade(col, 0.1)); g.addColorStop(1, K.shade(col, -0.3));
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(-w * 0.45, 0); ctx.bezierCurveTo(-w * 1.15, -h * 0.25, -w * 1.1, -h * 0.66, -w * 0.38, -h * 0.82);
  ctx.lineTo(-w * 0.32, -h * 0.94); ctx.lineTo(w * 0.32, -h * 0.94); ctx.lineTo(w * 0.38, -h * 0.82);
  ctx.bezierCurveTo(w * 1.1, -h * 0.66, w * 1.15, -h * 0.25, w * 0.45, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.shade(col, 0.05); ctx.beginPath(); ctx.ellipse(0, -h * 0.95, w * 0.42, h * 0.045, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.shade(col, -0.45); ctx.beginPath(); ctx.ellipse(0, -h * 0.955, w * 0.28, h * 0.025, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.rgba('#ffffff', 0.25); ctx.lineWidth = Math.max(1, h * 0.03); ctx.beginPath(); ctx.moveTo(-w * 0.6, -h * 0.65); ctx.quadraticCurveTo(-w * 0.85, -h * 0.4, -w * 0.55, -h * 0.18); ctx.stroke();
  ctx.strokeStyle = K.rgba('#3a1a0a', 0.3); ctx.lineWidth = Math.max(1, h * 0.018); ctx.beginPath(); ctx.moveTo(-w * 0.95, -h * 0.5); ctx.quadraticCurveTo(0, -h * 0.44, w * 0.95, -h * 0.5); ctx.stroke();
  ctx.restore();
}

// ------------------------------------------------------------------ the jar, the firewood, the shards
const T_HSTOP = 29.05;                // the man in a hurry stops short in front of him
const TURN0 = 29.12, TURND = 0.35;    // he turns round to go past: his long load swings ...
const T_K = 29.39;                    // ... and its back end knocks the jar out of the strong man's arms
const T_LAND = 29.77;                 // the jar hits the ground and breaks
const SHARDS = [];
for (let i = 0; i < 9; i++) SHARDS.push({ dx: (((i * 37) % 17) / 17 - 0.5) * 150, dy: (((i * 53) % 11) / 11) * 34 - 6, r: 0.6 + ((i * 29) % 7) / 10, rot: i * 1.3, sz: 12 + ((i * 41) % 9) * 2.4, gone: 45.9 + 0.55 * (i % 6) });
function jarFlight(t, cx) {
  // world position of the falling jar (base) and its rotation, from his hands to the ground
  const u = K.prog(t, T_K, T_LAND);
  const X0 = cx + 0.18 * MH * CS, Y0 = GY + 4 - 0.45 * MH * CS;
  return { X: X0 + 40 * u, Y: K.lerp(Y0, GY + 30, u * u), rot: -2.1 * u };
}
function shards(ctx, cm, t, X0) {
  if (t < T_LAND) return;
  const [x, y, z] = K.proj(cm, X0, GY + 30, 1), age = t - T_LAND;
  // the water soaks into the sand
  const wet = Math.min(1, age * 3);
  ctx.save(); ctx.globalAlpha = 0.45 * (1 - 0.4 * K.prog(age, 4, 14));
  ctx.fillStyle = '#7a5a3a'; ctx.beginPath(); ctx.ellipse(x + 10 * z, y + 4 * z, (40 + 110 * wet) * z, (8 + 22 * wet) * z, 0, 0, K.TAU); ctx.fill(); ctx.restore();
  for (const [i, s] of SHARDS.entries()) {
    if (t > s.gone) continue;
    const fly = K.ease.outCubic(Math.min(1, age * 3.5)), hop = Math.sin(Math.PI * Math.min(1, age * 3.5)) * 40 * s.r;
    const px = x + s.dx * fly * z, py = y + s.dy * fly * z - hop * z, r = s.sz * z;
    ctx.save(); ctx.translate(px, py); ctx.rotate(s.rot + age * 6 * (1 - fly));
    ctx.fillStyle = i % 3 ? '#a85e36' : '#8a4a2a';
    ctx.beginPath(); ctx.moveTo(-r, -r * 0.2); ctx.lineTo(-r * 0.2, -r * 0.8); ctx.lineTo(r * 0.9, -r * 0.3); ctx.lineTo(r * 0.5, r * 0.5); ctx.lineTo(-r * 0.6, r * 0.4); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#d08a5a'; ctx.fillRect(-r * 0.6, -r * 0.35, r * 1.1, r * 0.18);
    ctx.restore();
  }
  // a few drops jumping out at the impact
  if (age < 0.6) for (let i = 0; i < 12; i++) { const a = -Math.PI * (0.15 + 0.7 * K.rnd(i, 601)), v = (120 + 160 * K.rnd(i, 602)) * z; ctx.fillStyle = K.rgba('#d8eef4', 0.8 * (1 - age / 0.6)); ctx.beginPath(); ctx.arc(x + Math.cos(a) * v * age, y + Math.sin(a) * v * age + 500 * z * age * age, 4 * z, 0, K.TAU); ctx.fill(); }
}
// the firewood on the shoulder: front end ahead of his head, back end behind him at chest height
function firewood(ctx, a) {
  if (!a.wood) return;
  const s = a.s, f = a.facing, sh = [a.sx + f * (-0.01) * s, a.sy - 0.8 * s];
  const fr = [a.sx + f * 0.44 * s, a.sy - 1.0 * s], bk = [a.sx - f * 0.64 * s, a.sy - 0.6 * s];
  ctx.save(); ctx.lineCap = 'round';
  for (let k = 0; k < 7; k++) {
    const o = (k - 3) * 0.009 * s, jx = (K.rnd(k, 701) - 0.5) * 0.05 * s;
    ctx.strokeStyle = ['#7a5a3a', '#8a6a46', '#6a4a2e', '#9a7a52'][k % 4]; ctx.lineWidth = Math.max(2, 0.014 * s);
    ctx.beginPath(); ctx.moveTo(fr[0] + jx, fr[1] + o); ctx.lineTo(bk[0] - jx * 0.5, bk[1] + o); ctx.stroke();
  }
  ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = Math.max(1.5, 0.008 * s);
  for (const u of [0.3, 0.7]) { const p = mixP(fr, bk, u); ctx.beginPath(); ctx.moveTo(p[0], p[1] - 0.035 * s); ctx.lineTo(p[0], p[1] + 0.035 * s); ctx.stroke(); }
  ctx.restore();
  // his near hand holds the bundle at the shoulder
  void sh;
}

// ------------------------------------------------------------------ the people
// spectators: [who, X, Y, facing, sc, sit, enter-from X, arrive t]
const SPEC = [
  ['S1', -330, GY - 80, 1, 0.92, false, -1100, 3.6], ['S2', -150, GY - 84, 1, 0.92, false, -900, 4.6], ['S3', 170, GY - 84, -1, 0.92, false, 950, 4.2], ['S4', 350, GY - 80, -1, 0.92, false, 1150, 3.2],
  ['S5', -560, GY + 4, 1, 1.0, false, -1300, 2.8], ['S6', 600, GY + 2, -1, 1.0, false, 1400, 3.8],
  ['S7', -450, GY + 120, 1, 1.0, true, -1250, 4.0], ['S8', 660, GY + 124, -1, 1.0, true, 1350, 5.0],
];
const CHEER = [[12.45, 16.3], [20.75, 23.6]];
function spectator(t, sp, i) {
  const [who, X, Y, f, sc, sit, X0, ta] = sp;
  const a = { who, X, Y, facing: f, look: LK[who], sc };
  // arrival
  const t0 = ta - Math.abs(X - X0) / 150;
  if (t < ta) { const u = K.prog(t, t0, ta); a.X = K.lerp(X0, X, u); a.facing = Math.sign(X - X0); a.pose = walkP(Math.abs(a.X - X0), sc); return a; }
  // leaving after the second bout
  const tl = 23.8 + 0.08 * i;
  if (t > tl) {
    const dir = X < 0 ? -1 : 1, d = (t - tl) * 140;
    if (sit && t < tl + 0.4) { a.pose = K.sitPose({ hands: [[0.16, -0.17], [0.18, -0.16]] }); a.pose2 = stand(0, REST, 0); a.mixU = io(t, tl, tl + 0.35); return a; }
    a.X = X + dir * Math.max(0, d - (sit ? 56 : 0)); a.facing = dir; a.pose = walkP(Math.max(0, d), sc); a.alpha = 1 - io(t, tl + 0.3, tl + 1.1); return a;
  }
  let hands = [[-0.02, -0.5], [0.02, -0.49]], lean = 0.03, head = breathe(t, i);
  // they lean in during the bouts, cheer and clap after each fall
  const tense = pulse(t, 9.4, 10.2, 12.2, 12.6) + pulse(t, 17.2, 18.0, 20.5, 20.9);
  lean += 0.08 * tense;
  let ch = 0;
  for (const [c0, c1] of CHEER) ch = Math.max(ch, pulse(t, c0 + 0.05 * i, c0 + 0.3 + 0.05 * i, c1 - 0.5, c1));
  const clap = 0.5 + 0.5 * Math.sin((t + i * 0.13) * Math.PI * 2 * 2.2);
  if (i % 2 === 0) hands = [mixP(hands[0], [0.1, -1.1 + 0.03 * clap], ch), mixP(hands[1], [0.16, -1.12 - 0.03 * clap], ch)];
  else hands = [mixP(hands[0], [0.13 + 0.03 * clap, -0.7], ch), mixP(hands[1], [0.17 - 0.03 * clap, -0.71], ch)];
  head += -0.06 * ch + 0.02 * ch * Math.sin(t * 9 + i);
  if (sit) {
    a.pose = K.sitPose({ lean: 0.06 + 0.08 * tense, hands: ch > 0.01 ? [mixP([0.16, -0.17], [0.12, -0.45 + 0.03 * clap], ch), mixP([0.18, -0.16], [0.16, -0.46 - 0.03 * clap], ch)] : [[0.16, -0.17], [0.18, -0.16]], headTilt: head - 0.04 });
    if (t < ta + 0.4) { a.pose2 = a.pose; a.pose = stand(0, REST, 0); a.mixU = io(t, ta, ta + 0.35); }
    return a;
  }
  a.pose = stand(lean, hands, head, [[-0.05, 0, 0], [0.06, 0, 0]]);
  return a;
}
// the strong man and his two opponents
const GRIP_D = 0.4;           // hip distance when gripping (body heights)
function gripHands(a, b, j = 0, t = 0) {
  // a's hands on b's shoulder and upper arm (world points), with a little strain
  const sb = MH * (b.sc || 1), sh = [b.X + b.facing * -0.01 * sb, b.Y - 0.8 * sb], arm = [b.X + b.facing * 0.03 * sb, b.Y - 0.64 * sb];
  const jt = 0.006 * j * Math.sin(t * 31);
  const p1 = toLocal(a, sh[0], sh[1]), p2 = toLocal(a, arm[0], arm[1]);
  return [[p1[0] - 0.02, p1[1] + jt], [p2[0] - 0.03, p2[1] - jt]];
}
const WIDE = [[-0.12, 0, 0], [0.15, 0, 0]];
function bout(t, b) {
  // b = {t0 grip, t1 throw start, t2 land, X, d, push: f(t) centre offset}
  const s1 = MH * CS;
  const Xm = b.X + b.push(t);
  return { cX: Xm - GRIP_D * s1 * 0.5, oX: Xm + GRIP_D * s1 * 0.5 };
}
const B1 = { t0: 9.0, tg: 9.6, t1: 11.8, t2: 12.4, X: 0, push: (t) => 26 * Math.sin((t - 9.6) * 2.1) * io(t, 9.6, 10.0) * (1 - io(t, 11.5, 11.8)) + 50 * io(t, 11.8, 12.4) };
const B2 = { t0: 16.9, tg: 17.5, t1: 20.0, t2: 20.7, X: 10, push: (t) => (-60 * io(t, 17.8, 18.6) + 30 * Math.sin((t - 18.6) * 2.6) * io(t, 18.6, 19.0) + 60 * io(t, 19.2, 19.9)) * (1 - io(t, 19.9, 20.0)) + 30 + 55 * io(t, 20.0, 20.7) - 30 * (1 - io(t, 17.5, 17.8)) };
function stateC(t) {
  const a = { who: 'C', X: -40, Y: GY + 6, facing: 1, look: LK.C, sc: CS };
  let hands = [REST[0], REST[1]], lean = 0.02, head = breathe(t);
  if (t < 9.0) {
    // he stretches in the middle of the sand: arms up, rolls his shoulders, tightens a sleeve
    const up = pulse(t, 2.0, 2.6, 3.0, 3.6), roll = pulse(t, 4.0, 4.3, 4.9, 5.2), sl = pulse(t, 5.6, 5.9, 6.5, 6.8);
    hands = [mixP(REST[0], [0.02, -1.18], up), mixP(REST[1], [0.08, -1.2], up)];
    hands[1] = mixP(hands[1], [0.1 + 0.04 * Math.sin(t * 8), -0.75], roll);
    hands = [mixP(hands[0], [0.12, -0.6], sl), mixP(hands[1], [0.06 + 0.02 * Math.sin(t * 14), -0.58], sl)];
    lean += -0.06 * up + 0.04 * sl; head += -0.05 * up;
    if (t > 7.6) { const k = track(t, [[7.6, -40], [8.8, -30]]); a.X = k.X; }
    a.pose = stand(lean, hands, head, [[-0.06, 0, 0], [0.08, 0, 0]]);
    return a;
  }
  if (t < 16.9) {
    const s = boutState(t, B1, LK.O1, 1.0);
    if (s.c) return s.c;
    // after the first fall: he straightens, gives his hand, pulls him up; laughs with him
    a.X = bout(B1.t2, B1).cX;
    a.X += 70 * io(t, 12.55, 12.95);
    const give = io(t, 12.9, 13.2) * (1 - io(t, 13.95, 14.3));
    const bs = B1sit(t), handO = helpPoint(bs.sit ? bs.X : B1sit(13.1).X, MH, bs.sit ? bs.rise : 1);
    hands[1] = mixP(REST[1], toLocal(a, handO[0], handO[1]), give);
    lean += 0.5 * (1 - io(t, B1.t2, 12.9)) + 0.18 * give * (1 - (bs.sit ? bs.rise : 1));
    if (t > 14.8) {
      const pat = pulse(t, 15.6, 15.8, 16.3, 16.5);
      head += 0.03 * Math.sin(t * 11) * pat; hands[0] = mixP(REST[0], [0.05, -0.62], pat);
    }
    a.pose = stand(lean, hands, head, WIDE);
    return a;
  }
  if (t < 23.9) {
    const s = boutState(t, B2, LK.O2, O2S);
    if (s.c) return s.c;
    a.X = bout(B2.t2, B2).cX;
    lean += 0.5 * (1 - io(t, B2.t2, 21.2));
    // one of the men raises his arm (the winner); then he gives his hand to the man on the sand
    // he helps the man up at once; only when both stand does one of the ring raise his arm
    const raise = pulse(t, 22.5, 22.85, 23.15, 23.45);
    hands[0] = mixP(REST[0], [-0.04, -1.2], raise);
    a.X += 70 * io(t, 20.95, 21.35);
    const give = io(t, 21.2, 21.5) * (1 - io(t, 22.15, 22.5));
    const bs = B2sit(t), handO = helpPoint(bs.sit ? bs.X : B2sit(21.5).X, MH * O2S, bs.sit ? bs.rise : 1);
    hands[1] = mixP(REST[1], toLocal(a, handO[0], handO[1]), give);
    lean += 0.18 * give * (1 - (bs.sit ? bs.rise : 1));
    a.pose = stand(lean, hands, head, WIDE);
    return a;
  }
  if (t < 27.2) {
    // they walk off the sand together; then at the potter's stall he pays and receives the big jar
    if (t < 24.5) { a.X = bout(B2.t2, B2).cX + 70; const pat = pulse(t, 23.95, 24.15, 24.35, 24.5); a.pose = stand(0.02, [REST[0], mixP(REST[1], CHEST, pat)], head + 0.04 * pat); return a; }
    if (t < 25.8) { const k = track(t, [[24.5, bout(B2.t2, B2).cX + 70], [25.8, 330]]); a.X = k.X; a.pose = walkP(k.dist, CS); return a; }
    const k = track(t, [[25.8, 600], [26.15, 690]]); a.X = k.X; a.Y = GY + 4;
    if (t < 26.15) { a.pose = walkP(k.dist + 300, CS); return a; }
    const pay = pulse(t, 26.15, 26.35, 26.45, 26.6), take = io(t, 26.75, 27.0);
    hands[1] = mixP(REST[1], [0.3, -0.58], pay);
    if (t > 26.6) hands = [mixP(REST[0], [0.16, -0.6], take), mixP(REST[1], [0.2, -0.6], take)];
    a.jar = take > 0.6;
    a.pose = stand(0.03 + 0.05 * pay, hands, head + 0.05 * pay);
    return a;
  }
  if (t < T_HSTOP) {
    // he walks on along the market with the jar in his arms
    const k = track(t, [[27.2, 690], [T_HSTOP, CX_STOP]]); a.X = k.X; a.Y = GY + 4;
    a.pose = walkP(k.dist, CS, 0.02, 0.5); a.pose.hands = [[0.16, -0.6], [0.2, -0.6]]; a.jar = true;
    return a;
  }
  a.X = CX_STOP; a.Y = GY + 4; a.facing = 1;
  if (t < T_K) {
    // the man in a hurry stops short in front of him: he leans back a little, the jar in his arms
    const back = pulse(t, T_HSTOP, T_HSTOP + 0.15, T_K - 0.1, T_K);
    a.pose = stand(-0.05 * back, [[0.16, -0.6], [0.2, -0.6]], head - 0.03 * back); a.jar = true;
    return a;
  }
  if (t < 30.9) {
    // the jar is knocked out of his arms: his arms fly out; he looks down at the shards, then up at the man
    const sh = io(t, T_K, T_K + 0.18), dn = io(t, 29.8, 30.15) * (1 - io(t, 30.55, 30.85));
    hands = [mixP([0.16, -0.6], [0.24, -0.72], sh), mixP([0.2, -0.6], [0.32, -0.66], sh)];
    hands = [mixP(hands[0], [0.1, -0.52], io(t, 29.9, 30.4)), mixP(hands[1], [0.16, -0.54], io(t, 29.9, 30.4))];
    lean = -0.08 * sh * (1 - io(t, 29.7, 30.0)) + 0.14 * dn; head += 0.28 * dn;
    a.pose = stand(lean, hands, head);
    return a;
  }
  if (t < 36.8) {
    // anger rises: shoulders up, arms stiff, a step towards him; (the close-up shows his fist) then he breathes out
    const tense = io(t, 31.1, 31.9), step = io(t, 32.8, 33.3), rel = io(t, 35.7, 36.6);
    a.X = CX_STOP + 36 * step;
    hands = [mixP([0.1, -0.52], [-0.07, -0.47], tense), mixP([0.16, -0.54], [0.08, -0.47 + 0.006 * Math.sin(t * 40) * tense * (1 - rel)], tense)];
    hands = [mixP(hands[0], REST[0], rel), mixP(hands[1], REST[1], rel)];
    lean = K.lerp(-0.05 * tense + 0.07 * step, -0.02, rel); head += -0.03 * tense * (1 - rel);
    a.pose = stand(lean, hands, head, step > 0.01 ? [[-0.07, 0, 0], [0.1, 0, 0]] : undefined);
    return a;
  }
  if (t < 44.2) {
    const ex = pulse(t, 36.8, 37.3, 37.5, 37.9);
    if (t < 38.2) {
      // a long breath out; he steps back
      const k = track(t, [[37.6, CX_STOP + 36], [38.2, CX_STOP - 24]]); a.X = k.X;
      a.pose = k.moving ? walkP(-k.dist * 0.6, CS, -0.03, 0.4) : stand(-0.05 * ex, REST, head - 0.08 * ex + 0.1 * io(t, 37.3, 37.6));
      return a;
    }
    // he sits down on the ground and answers calmly: a hand on his chest, the other hand open
    a.X = CX_STOP - 24;
    const sitU = io(t, 38.2, 38.6), chest = io(t, 39.0, 39.4) * (1 - io(t, 41.1, 41.5)), open = pulse(t, 39.2, 39.6, 40.8, 41.2);
    const nod = 0.06 * pulse(t, 39.8, 39.95, 40.05, 40.2) + 0.06 * pulse(t, 40.4, 40.55, 40.65, 40.8);
    const look = io(t, 42.6, 43.2);
    const sp = K.sitPose({ lean: 0.05, hands: [mixP([0.15, -0.19], [0.3, -0.33], open), mixP([0.17, -0.18], [0.07, -0.37], chest)], headTilt: -0.06 + nod + breathe(t) + 0.08 * look });
    a.pose = stand(-0.02, REST, 0.08); a.pose2 = sp; a.mixU = sitU;
    return a;
  }
  if (t < 49.8) {
    // he moves to his knees by the shards and gathers them into his cloth
    a.X = K.lerp(CX_STOP - 24, CX_STOP + 10, io(t, 44.2, 44.6));
    const pick = (t - 45.0) % 0.6, reach = t > 45.0 && t < 48.4 ? Math.sin(Math.PI * Math.min(1, pick / 0.6)) : 0;
    const tie = pulse(t, 48.5, 48.7, 49.1, 49.3);
    const kp = K.kneelPose({ lean: 0.16 + 0.1 * reach, hands: [mixP([0.2, -0.16], [0.3, -0.04], reach * 0.4), mixP([0.22, -0.16], [0.36 + 0.06 * Math.sin(t * 3), -0.03], reach)], headTilt: 0.22 });
    if (tie > 0) kp.hands = [[0.22 + 0.02 * Math.sin(t * 20) * tie, -0.12], [0.26, -0.13]];
    a.pose = K.sitPose({ lean: 0.05, hands: [[0.15, -0.19], [0.17, -0.18]], headTilt: 0.02 }); a.pose2 = kp; a.mixU = io(t, 44.2, 44.6);
    a.cloth = true;
    return a;
  }
  // dusk: he stands with the tied cloth and walks home across the square
  if (t < 50.4) { a.X = CX_STOP + 10; a.pose = K.kneelPose({ lean: 0.1, hands: [[0.22, -0.12], [0.26, -0.13]], headTilt: 0.2 }); a.pose2 = stand(0.02, [REST[0], [0.08, -0.46]], 0.04); a.mixU = io(t, 49.85, 50.2); a.facing = turn(t, 50.1, 1, -1, 0.3); a.bundle = t > 50.0; return a; }
  a.facing = -1;
  const k = track(t, [[50.4, CX_STOP + 10], [62.6, CX_STOP + 10 - 150 * 12.2]]); a.X = k.X; a.Y = GY + 6;
  a.pose = walkP(k.dist, CS, 0.04); a.pose.hands[1] = [0.08, -0.46 + 0.01 * Math.sin(t * 9)]; a.bundle = true;
  return a;
}
const CX_STOP = 690 + 105 * (T_HSTOP - 27.2);
// the bout (both wrestlers), with the fall
function boutState(t, b, look, sc) {
  const c = { who: 'C', X: 0, Y: GY + 6, facing: 1, look: LK.C, sc: CS };
  if (t < b.t0 || t >= b.t2) return {};
  const { cX, oX } = bout(t, b);
  const o = { X: oX, Y: GY + 6, facing: -1, sc };
  c.X = cX;
  const grip = io(t, b.t0, b.tg), strain = t > b.tg && t < b.t1 ? 1 : 0;
  const hs = gripHands(c, o, strain, t);
  const throwU = io(t, b.t1, b.t2);
  c.pose = stand(0.22 * grip + 0.05 * Math.sin((t - b.tg) * 4.2) * strain + 0.28 * throwU,
    [mixP(REST[0], hs[0], grip * (1 - io(t, b.t1 + 0.25, b.t2))), mixP(REST[1], hs[1], grip * (1 - io(t, b.t1 + 0.3, b.t2)))], 0.06 * grip + breathe(t), WIDE);
  return { c };
}
function stateO(t, who) {
  const b = who === 'O1' ? B1 : B2, sc = who === 'O1' ? 1.0 : O2S, look = LK[who];
  const a = { who, X: 0, Y: GY + 6, facing: -1, look, sc };
  let hands = [REST[0], REST[1]], head = breathe(t, 2);
  if (t < b.t0) {
    // he waits at the edge of the ring, then steps in, rolling his sleeves
    if (who === 'O1') {
      const k = track(t, [[5.6, 420], [7.4, 160], [9.0, bout(b.t0, b).oX]]); a.X = k.X; a.Y = GY + 6;
      if (k.moving) { a.pose = walkP(k.dist, sc); a.facing = -1; return a; }
      a.pose = stand(0.02, [REST[0], mixP(REST[1], [0.06 + 0.02 * Math.sin(t * 14), -0.58], pulse(t, 7.5, 7.8, 8.4, 8.7))], head); return a;
    } else {
      if (t < 15.2) { a.X = 620; a.Y = GY + 40; a.pose = stand(0.02, REST, head); a.facing = -1; return a; }
      const k = track(t, [[15.2, 620], [16.9, bout(b.t0, b).oX]]); a.X = k.X; a.Y = K.lerp(GY + 40, GY + 6, K.prog(t, 15.2, 16.9));
      if (k.moving) { a.pose = walkP(k.dist, sc); a.pose.hands[1] = mixP(a.pose.hands[1], [0.06 + 0.02 * Math.sin(t * 14), -0.58], pulse(t, 15.6, 15.9, 16.4, 16.7)); return a; }
    }
    a.X = bout(b.t0, b).oX; a.pose = stand(0.02, REST, head); return a;
  }
  if (t < b.t1) {
    const { cX, oX } = bout(t, b);
    a.X = oX;
    const c = { X: cX, Y: GY + 6, facing: 1, sc: CS };
    const grip = io(t, b.t0, b.tg), strain = t > b.tg ? 1 : 0;
    const hs = gripHands(a, c, strain, t + 1.3);
    a.pose = stand(0.22 * grip + 0.05 * Math.sin((t - b.tg) * 4.2 + 2) * strain, [mixP(REST[0], hs[0], grip), mixP(REST[1], hs[1], grip)], 0.06 * grip + head, WIDE);
    return a;
  }
  if (t < b.t2) {
    // he loses his footing and goes down on his back in the soft sand
    a.X = bout(b.t1, b).oX + 24 * io(t, b.t1, b.t2);
    const u = K.prog(t, b.t1, b.t2), lift = who === 'O2' ? 0.05 * Math.sin(Math.PI * Math.min(1, u * 1.6)) : 0;
    a.rot = 1.35 * (u * u * (1.6 - 0.6 * u)); a.lift = lift + 0.04 * K.prog(u, 0.6, 1);
    a.pose = stand(0, [[0.1, -0.9], [0.18, -0.95]], -0.1, [[-0.08, 0, 0], [0.12, 0, 0]]);
    return a;
  }
  const s = who === 'O1' ? B1sit(t) : B2sit(t);
  a.X = s.X;
  if (s.sit) {
    // he sits up and takes the strong man's hand
    a.X = s.X; a.Y = GY + 6;
    const take = s.take;
    const hp = helpPoint(s.X, MH * sc, s.rise), hl = toLocal(a, hp[0], hp[1]);
    a.pose = K.sitPose({ lean: 0.05, hands: [[0.14, -0.2], mixP([0.18, -0.2], hl, take)], headTilt: 0.05 });
    if (s.back > 0.01) {
      // he has just touched the sand: propped on an elbow, knees bent, he sits himself up at once
      a.pose = K.sitPose({ lean: 0.05, hands: [mixP([0.14, -0.2], [-0.15, -0.05], s.back), [0.2, -0.24]], headTilt: 0.05 - 0.15 * s.back });
      a.rot = 0.95 * s.back; a.lift = 0.0; return a;
    }
    if (s.rise > 0) { const hp2 = toLocal({ ...a, Y: GY + 6 }, hp[0], hp[1]); a.pose2 = stand(0.04, [REST[0], hp2], 0.02); a.mixU = s.rise; a.rot = 0; }
    return a;
  }
  // up again: he brushes the sand off, pats the strong man's shoulder, laughs, and steps back to the ring
  a.X = s.X; a.facing = -1;
  const t3 = s.tUp;
  const brush = pulse(t, t3 + 0.1, t3 + 0.3, t3 + 0.9, t3 + 1.1), bx = 0.03 * Math.sin(t * 22);
  hands = [mixP(REST[0], [0.08 + bx, -0.42], brush), mixP(REST[1], [0.1 - bx, -0.46], brush)];
  const pat = pulse(t, t3 + 1.1, t3 + 1.3, t3 + 1.8, t3 + 2.0);
  const cS = { X: (who === 'O1' ? bout(B1.t2, B1).cX : bout(B2.t2, B2).cX) + 70, Y: GY + 6 };
  hands[1] = mixP(hands[1], toLocal(a, cS.X + 0.02 * MH, GY - 0.82 * MH * CS), pat);
  head += 0.03 * Math.sin(t * 11) * pulse(t, t3 + 1.3, t3 + 1.5, t3 + 2.2, t3 + 2.4) + 0.04 * brush;
  if (who === 'O1' && t > 16.2) {
    const k = track(t, [[16.2, s.X], [17.6, 470]]); a.X = k.X; a.Y = K.lerp(GY + 6, GY - 30, K.prog(t, 16.2, 17.6));
    if (k.moving) { a.facing = 1; a.pose = walkP(k.dist, sc); return a; }
    a.facing = -1; a.Y = GY - 30;
    // he joins the ring and cheers the second fall
    const ch = pulse(t, 20.8, 21.1, 22.9, 23.3);
    hands = [mixP(REST[0], [0.12, -1.1], ch), mixP(REST[1], [0.16, -1.12], ch)];
  }
  if (who === 'O1' && t > 24.2) {
    const k = track(t, [[24.2, 470], [27.4, 900]]); a.X = k.X; a.facing = 1; a.pose = walkP(k.dist, sc); a.alpha = 1 - io(t, 24.4, 25.3); return a;
  }
  if (who === 'O2' && t > 24.2) {
    // they walk off the sand together, his hand on the strong man's shoulder
    if (t > 25.8) { a.alpha = 0; a.pose = stand(0, REST, 0); return a; }
    const c = stateC(t), X1 = c.X - 80, k = track(t, [[24.2, s.X], [24.5, s.X], [24.9, X1]]);
    a.Y = GY - 8; a.facing = 1;
    if (t < 24.9) { a.X = K.lerp(s.X, X1, io(t, 24.5, 24.9)); a.facing = turn(t, 24.3, -1, 1, 0.3); a.pose = t > 24.5 ? walkP(k.dist, sc) : stand(0.02, hands, head); return a; }
    a.X = X1; a.pose = walkP(c.X * 1.0, sc);
    a.pose.hands[1] = toLocal(a, c.X - 0.02 * MH * CS, GY - 0.8 * MH * CS);
    return a;
  }
  a.pose = stand(0.02, hands, head);
  return a;
}
// where the two hands meet when he pulls the man up (world point); rise 0..1
function helpPoint(sitX, oS, rise) { return [sitX - 0.27 * oS, GY + 6 - (0.5 + 0.28 * rise) * oS]; }
function B1sit(t) {
  const X = bout(B1.t1, B1).oX + 24, tUp = 13.95;
  if (t < tUp) return { X: X + 0.34 * MH, sit: true, back: 1 - K.ease.outCubic(K.prog(t, B1.t2, B1.t2 + 0.6)), take: io(t, 13.1, 13.4), rise: io(t, 13.6, 13.95) };
  return { X: X + 0.34 * MH - 30 * io(t, tUp, tUp + 0.4), tUp };
}
function B2sit(t) {
  const X = bout(B2.t1, B2).oX + 24, tUp = 22.15;
  if (t < tUp) return { X: X + 0.34 * MH * O2S, sit: true, back: 1 - K.ease.outCubic(K.prog(t, B2.t2, B2.t2 + 0.6)), take: io(t, 21.4, 21.7), rise: io(t, 21.8, 22.15) };
  return { X: X + 0.34 * MH * O2S - 30 * io(t, tUp, tUp + 0.4), tUp };
}
// the man who raises the winner's arm (one of the ring)
function stateR(t) {
  const sp = SPEC[1];
  if (t < 22.0 || t > 24.6) return null;
  const cX = bout(B2.t2, B2).cX + 70;
  const a = { who: 'S2', X: sp[1], Y: sp[2], facing: 1, look: LK.S2, sc: 0.92 };
  const k = track(t, [[22.0, sp[1]], [22.45, cX - 0.3 * MH]]); a.X = k.X; a.Y = K.lerp(sp[2], GY + 2, K.prog(t, 22.0, 22.45));
  if (k.moving) { a.pose = walkP(k.dist, 0.92); return a; }
  const raise = pulse(t, 22.5, 22.85, 23.15, 23.45);
  a.pose = stand(0.02, [REST[0], mixP(REST[1], toLocal(a, cX - 0.06 * MH, GY - 1.12 * MH * CS), raise)], 0.03 * Math.sin(t * 9) * raise);
  if (t > 23.45) { const k2 = track(t, [[23.45, cX - 0.3 * MH], [24.6, sp[1] - 120]]); a.X = k2.X; a.Y = K.lerp(GY + 2, sp[2], K.prog(t, 23.45, 24.3)); a.facing = -1; a.pose = walkP(k2.dist, 0.92); a.alpha = 1 - io(t, 23.9, 24.6); }
  return a;
}
// the potter behind his table
function statePT(t) {
  const a = { who: 'PT', X: 850, Y: FB + 14, facing: -1, look: LK.PT, sc: 0.98 };
  const lift = io(t, 26.3, 26.55) * (1 - io(t, 26.8, 27.0)), take = pulse(t, 26.2, 26.35, 26.45, 26.6);
  let hands = [mixP(REST[0], [0.2, -0.58], lift), mixP(REST[1], [0.26, -0.6], lift)];
  hands[1] = mixP(hands[1], [0.3, -0.58], take);
  const watch = io(t, 29.2, 29.6) * (1 - io(t, 43.0, 44.0));
  a.pose = stand(0.04 + 0.05 * lift, hands, breathe(t, 3) + 0.05 * take - 0.03 * watch);
  a.jarHeld = lift > 0.05 && lift < 0.98 && t < 26.9;
  if (t > 50.5) { const pack = pulse(t, 51.0, 51.5, 52.5, 53.0) + pulse(t, 54.0, 54.5, 55.5, 56.0); a.pose = stand(0.2 * pack, [REST[0], mixP(REST[1], [0.3, -0.3], pack)], 0.1 * pack); }
  return a;
}
// the man in a hurry with the firewood
const HX = CX_STOP + 0.68 * MH;
const MIDX = (CX_STOP + 36 + HX + 10) / 2;   // between the two men during the argument
function stateHM(t) {
  const a = { who: 'HM', X: HX, Y: GY + 10, facing: -1, look: LK.HM, sc: 1.0, wood: true };
  if (t < 27.3 || t > 47.4) return null;
  let hands = [REST[0], [0.04, -0.82]], head = breathe(t, 4);
  if (t < T_HSTOP) {
    // he hurries along with a long load of firewood on his shoulder
    const k = track(t, [[27.3, HX + 300 * (T_HSTOP - 27.3)], [T_HSTOP, HX]]); a.X = k.X;
    a.pose = walkP(k.dist, 1.0, 0.1, 0.72); a.pose.hands[1] = [0.04, -0.82];
    return a;
  }
  if (t < 30.6) {
    // he stops short, turns to go round: the load swings; a step on, the crash; he turns back and puts the load down
    a.facing = turn(t, TURN0, -1, 1, TURND);
    if (t > 29.95) a.facing = turn(t, 29.95, 1, -1, 0.3);
    a.X = HX + 40 * io(t, 29.5, 29.85);
    const startle = pulse(t, T_HSTOP, T_HSTOP + 0.1, TURN0, TURN0 + 0.1), put = pulse(t, 30.25, 30.4, 30.45, 30.6);
    hands[1] = mixP(hands[1], [0.12, -0.25], put);
    a.wood = t < 30.42; a.pose = stand(-0.06 * startle + 0.03 + 0.4 * put, hands, head + 0.1 * put);
    return a;
  }
  a.X = HX + 40; a.wood = false;
  if (t < 42.6) {
    // he blames him: his hand points and jabs, the shoulders forward, a step closer; then he lowers his arm and puts
    // his hand on his chest
    const ang = io(t, 30.6, 30.9) * (1 - io(t, 39.0, 39.8));
    const jab = 0.03 * Math.max(0, Math.sin((t - 30.7) * Math.PI * 2 * 1.7)), wave = Math.sin((t - 31.2) * 5);
    hands[1] = mixP(REST[1], [0.34 + jab, -0.8 + 0.02 * wave], ang);
    hands[0] = mixP(REST[0], [0.1 + 0.04 * wave, -0.7 + 0.08 * Math.sin((t - 31) * 3.1)], ang * pulse(t, 31.5, 31.8, 34.5, 35.0));
    a.X = HX + 40 - 30 * io(t, 31.8, 32.3) * (1 - io(t, 39.4, 40.0));
    const sorry = pulse(t, 41.2, 41.6, 42.1, 42.45);
    hands[1] = mixP(hands[1], [0.08, -0.64], sorry);
    const lean = 0.12 * ang + 0.03 * wave * ang - 0.03 * io(t, 39.0, 39.8) + 0.06 * sorry;
    a.pose = stand(lean, hands, head - 0.05 * ang + 0.04 * Math.sin(t * 7) * ang + 0.08 * sorry, ang > 0.3 ? [[-0.06, 0, 0], [0.1, 0, 0]] : undefined);
    return a;
  }
  // he picks up his load and goes his way
  if (t < 43.0) { const up = pulse(t, 42.6, 42.75, 42.8, 43.0); a.pose = stand(0.4 * up, [REST[0], mixP(REST[1], [0.12, -0.25], up)], head + 0.1 * up); a.wood = t > 42.8; a.facing = turn(t, 42.85, -1, 1, 0.15); return a; }
  const k = track(t, [[43.0, HX + 40], [47.4, HX + 40 + 210 * 4.4]]); a.X = k.X; a.facing = 1; a.wood = true;
  a.pose = walkP(k.dist, 1.0, 0.06); a.pose.hands[1] = [0.04, -0.82];
  return a;
}
// his load lying on the ground while he argues
function woodDown(ctx, cm, t) {
  if (!(t >= 30.42 && t < 42.8)) return;
  const X = HX + 40, [x0, y0, z] = K.proj(cm, X + 30, GY + 22, 1), [x1, y1] = K.proj(cm, X + 0.95 * MH, GY + 18, 1);
  ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#1a0e06'), x0 - 10 * z, y0 - 8 * z, x1 - x0 + 20 * z, 18 * z); ctx.restore();
  ctx.lineCap = 'round';
  for (let k = 0; k < 7; k++) { const o = (k - 3) * 3.2 * z; ctx.strokeStyle = ['#7a5a3a', '#8a6a46', '#6a4a2e', '#9a7a52'][k % 4]; ctx.lineWidth = Math.max(2, 5 * z); ctx.beginPath(); ctx.moveTo(x0, y0 - 6 * z + o * 0.4 - (k % 2) * 4 * z); ctx.lineTo(x1, y1 - 6 * z + o * 0.4 - ((k + 1) % 2) * 4 * z); ctx.stroke(); }
  ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = Math.max(1.5, 3 * z);
  for (const u of [0.3, 0.7]) { const xx = K.lerp(x0, x1, u), yy = K.lerp(y0, y1, u) - 8 * z; ctx.beginPath(); ctx.moveTo(xx, yy - 12 * z); ctx.lineTo(xx, yy + 10 * z); ctx.stroke(); }
}
// market passers-by
function passers(t) {
  const out = [];
  if (t > 22.0 && t < 27.5) { const k = track(t, [[22.0, -900], [27.5, 0]]); const a = { who: 'M1', X: k.X, Y: FB + 36, facing: 1, look: LK.M1, sc: 0.9 }; a.pose = walkP(k.dist, 0.9); out.push(a); }
  if (t > 43.5 && t < 52) { const k = track(t, [[43.5, 1500], [52, 300]]); const a = { who: 'M2', X: k.X, Y: FB + 32, facing: -1, look: LK.M2, sc: 0.9 }; a.pose = walkP(k.dist, 0.9); out.push(a); }
  return out;
}

// ------------------------------------------------------------------ drawing one view of the town at time t
function renderSet(ctx, t, cm, P, o = {}) {
  sky(ctx, cm, t, P);
  K.drawLayer(ctx, cm, A.far1, 0); K.drawLayer(ctx, cm, A.far2, 0);
  K.haze(ctx, cm.hy - 120 * cm.z, 160, P.hazeC, P.hazeA);
  K.drawLayer(ctx, cm, A.oasis, 0);
  backPalms(ctx, cm, t, P);
  drawRow(ctx, cm);
  windows(ctx, cm, t, P);
  ground(ctx, cm, P);
  sandRing(ctx, cm, t, P);
  const items = [];
  STALLS.forEach((S, i) => items.push({ Y: FB + 26, f: () => stall(ctx, cm, S, t, i, P) }));
  items.push({ Y: GY + 20, f: () => woodDown(ctx, cm, t) });
  // people
  const C = stateC(t);
  C.draw = drawC;
  items.push(actorItem(ctx, cm, P, C));
  for (const w of ['O1', 'O2']) { const a = stateO(t, w); if (a) items.push(actorItem(ctx, cm, P, a)); }
  if (t < 27.5) SPEC.forEach((sp, i) => { if (i === 1 && t > 22.0) return; const a = spectator(t, sp, i); if (Math.abs(a.X) < 1600) items.push(actorItem(ctx, cm, P, a)); });
  const R = stateR(t); if (R) items.push(actorItem(ctx, cm, P, R));
  const pt = statePT(t); pt.draw = (c, m, a) => { if (a.jarHeld) { const p = mixP(handScr(a, 0), handScr(a, 1), 0.5); jar(c, p[0], p[1] + 0.12 * a.s, 0.24 * a.s, 0, '#c08050'); } };
  items.push(actorItem(ctx, cm, P, pt));
  const hm = stateHM(t); if (hm) { hm.draw = (c, m, a) => firewood(c, a); items.push(actorItem(ctx, cm, P, hm)); }
  for (const a of passers(t)) items.push(actorItem(ctx, cm, P, a));
  // the falling jar and the shards
  if (t >= T_K && t < T_LAND) items.push({ Y: GY + 20, f: () => { const j = jarFlight(t, CX_STOP), [x, y, z] = K.proj(cm, j.X, j.Y, 1); jar(ctx, x, y, 0.27 * MH * CS * z, j.rot); } });
  items.push({ Y: GY + 31, f: () => shards(ctx, cm, t, CX_STOP + 0.18 * MH * CS + 40) });
  items.sort((p, q) => p.Y - q.Y);
  for (const it of items) it.f();
  // sand kicked up at their feet while they push, and puffs at the falls
  for (const b of [B1, B2]) if (t > b.tg && t < b.t2) K.emit(t, { rate: 5, life: 0.9, t0: b.tg, t1: b.t2, seed: b === B1 ? 11 : 13 }, (k, age, u, r) => {
    const { cX, oX } = bout(b.tg + (k + 0.5) / 5, b), X = r(0) < 0.5 ? cX - 30 : oX + 30, [x, y, z] = K.proj(cm, X + (r(1) - 0.5) * 40 + (r(0) < 0.5 ? -1 : 1) * 60 * u, GY + 8, 1);
    K.puff(ctx, x, y - 14 * z * u, (14 + 34 * u) * z, '#ecd8b0', 0.4 * (1 - u), k, k);
  });
  sandPuff(ctx, cm, bout(B1.t1, B1).oX + 0.45 * MH, GY + 8, B1.t2 - 0.05, t, 1);
  sandPuff(ctx, cm, bout(B2.t1, B2).oX + 0.45 * MH * O2S, GY + 8, B2.t2 - 0.05, t, 1.25);
  finish(ctx, cm, t, P, o);
}
function drawC(ctx, cm, a, P) {
  if (a.jar) { const p = mixP(handScr(a, 0), handScr(a, 1), 0.5); jar(ctx, p[0] + a.facing * 0.02 * a.s, p[1] + 0.15 * a.s, 0.27 * a.s, 0); }
  if (a.cloth) {
    // the cloth spread on the ground beside him; the gathered shards make a small heap
    const [x, y, z] = K.proj(cm, a.X + 0.36 * MH * CS, GY + 26, 1), n = SHARDS.filter((s) => t_now > s.gone).length;
    ctx.fillStyle = '#e8dcc0'; ctx.beginPath(); ctx.ellipse(x, y, 60 * z, 14 * z, 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = '#a85e36'; for (let k = 0; k < n; k++) { ctx.beginPath(); ctx.ellipse(x + (k - n / 2) * 9 * z, y - 6 * z - (k % 2) * 5 * z, 10 * z, 6 * z, k, 0, K.TAU); ctx.fill(); }
  }
  if (a.bundle) { const p = handScr(a, 1); ctx.fillStyle = '#e8dcc0'; ctx.beginPath(); ctx.ellipse(p[0], p[1] + 0.05 * a.s, 0.05 * a.s, 0.045 * a.s, 0, 0, K.TAU); ctx.fill(); ctx.fillStyle = '#cbbd9e'; ctx.beginPath(); ctx.moveTo(p[0] - 0.02 * a.s, p[1]); ctx.lineTo(p[0] + 0.03 * a.s, p[1] - 0.03 * a.s); ctx.lineTo(p[0] + 0.02 * a.s, p[1] + 0.01 * a.s); ctx.closePath(); ctx.fill(); }
}
let t_now = 0;
function windows(ctx, cm, t, P) {
  if (P.win < 0.03) return;
  const z = cm.z;
  for (const [X, Y, r] of WINS) {
    const [x, y] = K.proj(cm, X, Y, 1); if (x < -50 || x > W + 50) continue;
    const on = K.clamp((P.win - r * 0.5) * 2);
    if (on <= 0.01) continue;
    ctx.fillStyle = K.rgba('#ffc878', 0.85 * on); ctx.fillRect(x - 15 * z, y - 18 * z, 30 * z, 36 * z);
    K.glow(ctx, x, y, 80 * z, '#ffb860', 0.4 * on);
  }
}
function finish(ctx, cm, t, P, o) {
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.gradeA; ctx.fillStyle = P.grade; ctx.fillRect(0, 0, W, H); ctx.restore();
  // warm light washing in from beyond the left edge (no sun disc, no rays)
  if (P.glowA > 0) K.glow(ctx, -260, cm.hy - 260, 1500, P.glowC, P.glowA, 'lighter', 0.6);
  if (P.dust > 0.02) K.motes(ctx, t, { n: 26, y0: 500, y1: 1700, col: '#ffe8bf', a: P.dust, r: [1.2, 3], rise: 8, seed: 97 });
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

// ------------------------------------------------------------------ the close-up of his hand: a fist that trembles, then opens
// drawn over the scene at the figure's own hand (rolled sleeve: bare forearm); c = 0 open .. 1 fist; f = facing
function bigHand(ctx, wx, wy, ang, s, c, f) {
  ctx.save(); ctx.translate(wx, wy); ctx.rotate(ang); ctx.scale(f, 1);
  const skin = LK.C.skin, dk = K.shade(skin, -0.3), md = K.shade(skin, -0.12), lt = K.shade(skin, 0.14);
  const L = 0.052 * s, W0 = 0.046 * s, W1 = 0.056 * s;       // back of the hand: wrist width, knuckle width
  // the back of the hand (wrist at 0,0, fingers pointing down +y)
  const g = ctx.createLinearGradient(-W1 / 2, 0, W1 / 2, 0); g.addColorStop(0, dk); g.addColorStop(0.45, skin); g.addColorStop(1, lt);
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(-W0 / 2, -0.012 * s); ctx.quadraticCurveTo(-W1 * 0.56, L * 0.55, -W1 / 2, L);
  ctx.lineTo(W1 / 2, L); ctx.quadraticCurveTo(W1 * 0.56, L * 0.55, W0 / 2, -0.012 * s); ctx.closePath(); ctx.fill();
  // tendons stand out as it clenches
  ctx.strokeStyle = K.rgba(dk, 0.15 + 0.5 * c); ctx.lineWidth = 0.0028 * s; ctx.lineCap = 'round';
  for (let k = 0; k < 4; k++) { const xx = (k - 1.5) * W1 * 0.25; ctx.beginPath(); ctx.moveTo(xx * 0.45, 0.006 * s); ctx.quadraticCurveTo(xx * 0.8, L * 0.6, xx, L * 0.97); ctx.stroke(); }
  // four fingers: long and loose when open; when clenched, short folded segments under the knuckles
  const fw = W1 / 8.6;
  for (let k = 0; k < 4; k++) {
    const xx = (k - 1.5) * W1 * 0.25, open = [0.92, 1.0, 0.96, 0.8][k] * 0.066 * s, len = K.lerp(open, 0.017 * s, c);
    const gx = ctx.createLinearGradient(xx - fw, 0, xx + fw, 0); gx.addColorStop(0, md); gx.addColorStop(0.5, k % 2 ? skin : K.shade(skin, 0.04)); gx.addColorStop(1, md);
    ctx.fillStyle = gx;
    ctx.beginPath(); ctx.moveTo(xx - fw, L - 0.006 * s); ctx.lineTo(xx - fw * (1 - 0.1 * c), L + len);
    ctx.quadraticCurveTo(xx, L + len + fw * K.lerp(1.3, 0.55, c), xx + fw * (1 - 0.1 * c), L + len); ctx.lineTo(xx + fw, L - 0.006 * s); ctx.closePath(); ctx.fill();
    // the gap between the fingers
    ctx.strokeStyle = K.rgba(dk, 0.75); ctx.lineWidth = 0.0024 * s;
    if (k < 3) { ctx.beginPath(); ctx.moveTo(xx + fw, L + 0.004 * s); ctx.lineTo(xx + fw, L + len * 0.96); ctx.stroke(); }
    // joint creases (open) / the curled tips tucked under (fist)
    ctx.strokeStyle = K.rgba(dk, 0.5); ctx.lineWidth = 0.002 * s;
    ctx.beginPath(); ctx.moveTo(xx - fw * 0.6, L + len * 0.42); ctx.lineTo(xx + fw * 0.6, L + len * 0.42); ctx.stroke();
    if (c > 0.15) { ctx.fillStyle = K.rgba(dk, 0.85 * c); ctx.beginPath(); ctx.ellipse(xx, L + len + fw * 0.35, fw * 0.95, fw * 0.55 * c, 0, 0, Math.PI); ctx.fill(); }
    // the knuckle bumps
    ctx.fillStyle = K.rgba(lt, 0.25 + 0.55 * c); ctx.beginPath(); ctx.ellipse(xx, L + 0.001 * s, fw * 0.75, fw * (0.4 + 0.25 * c), 0, 0, K.TAU); ctx.fill();
  }
  // the thumb: hanging along the front when open; folded across the front of the fingers in the fist
  const th0 = [W1 * 0.42, L * 0.15], thOpen = [W1 * 0.62, L + 0.034 * s], thFist = [-W1 * 0.05, L + 0.024 * s];
  const tip = mixP(thOpen, thFist, c), mid = mixP([W1 * 0.68, L * 0.72], [W1 * 0.66, L + 0.02 * s], c);
  if (c > 0.05) { ctx.strokeStyle = K.rgba(dk, 0.9 * c); ctx.lineWidth = 0.004 * s; ctx.beginPath(); ctx.moveTo(-W1 / 2, L * 0.4); ctx.quadraticCurveTo(-W1 * 0.6, L + 0.03 * s, -W1 * 0.2, L + 0.036 * s); ctx.lineTo(W1 * 0.3, L + 0.036 * s); ctx.stroke(); }
  ctx.strokeStyle = md; ctx.lineWidth = 0.025 * s;
  ctx.beginPath(); ctx.moveTo(th0[0], th0[1]); ctx.quadraticCurveTo(mid[0], mid[1], tip[0], tip[1]); ctx.stroke();
  ctx.strokeStyle = skin; ctx.lineWidth = 0.019 * s;
  ctx.beginPath(); ctx.moveTo(th0[0], th0[1]); ctx.quadraticCurveTo(mid[0], mid[1], tip[0], tip[1]); ctx.stroke();
  ctx.fillStyle = K.rgba(lt, 0.5); ctx.beginPath(); ctx.ellipse(tip[0] + 0.002 * s, tip[1] - 0.002 * s, 0.006 * s, 0.004 * s, 0.4, 0, K.TAU); ctx.fill();
  ctx.restore();
}
function fistShot(ctx, t) {
  const C = stateC(t);
  const cS = MH * CS, h = C.pose.hands[1];
  const hx = C.X + h[0] * cS, hy = C.Y + h[1] * cS;
  const z = kf(t, [[34.2, 7.8], [36.8, 8.4]]);
  const cm = cam(hx + 250 / z, z, 1080 + (GY - hy) * z);
  const P = { ...todAt(t), rimA: 0.25, shadowL: 0 };
  renderSet(ctx, t, cm, P);
  // his own hand, drawn large at the figure's wrist
  const [sx, sy] = K.proj(cm, C.X, C.Y, 1), s = MH * z * CS;
  const wr = [sx + C.facing * h[0] * s, sy + h[1] * s], sh = [sx + C.facing * 0.0 * s, sy - 0.8 * s];
  const ang = -Math.atan2(wr[0] - sh[0], wr[1] - sh[1]);
  const clench = io(t, 34.3, 34.7) * (1 - io(t, 35.7, 36.5)), trem = clench * (0.0025 * Math.sin(t * 47) + 0.002 * Math.sin(t * 31 + 1));
  // anger: the frame warms to red while the fist is clenched (a grade only)
  bigHand(ctx, wr[0] + trem * s, wr[1] + trem * 0.4 * s, ang, s, clench, C.facing);
  if (clench > 0.01) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = 0.22 * clench; ctx.fillStyle = '#ff9a8a'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
}

// ------------------------------------------------------------------ setup
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H); [LO, LOX] = K.mk(W / 4, H / 4);
  A.clouds = paintClouds(); paintFar(); paintOasis();
  A.row = paintRow(); A.earth = paintEarth();
}

// ------------------------------------------------------------------ shots
const SH = {
  cover: (t) => cam(95, 1.85 + 0.03 * t, 1700),
  arrive: (t) => cam(kf(t, [[1.0, -80], [8.8, 0]]), kf(t, [[1.0, 0.8], [8.8, 1.2]]), kf(t, [[1.0, 1880], [8.8, 1560]])),
  bout1: (t) => cam(kf(t, [[8.8, -10], [11.8, 20], [12.6, 170], [14.6, 190]]), kf(t, [[8.8, 1.75], [11.8, 1.9], [14.6, 1.95]]), 1450),
  cheer: (t) => cam(kf(t, [[14.6, 120], [16.6, 90]]), kf(t, [[14.6, 1.22], [16.6, 1.3]]), 1500),
  bout2: (t) => cam(kf(t, [[16.6, 30], [20.0, 60], [20.9, 170], [22.2, 160], [22.7, 95], [23.6, 115]]), kf(t, [[16.6, 2.0], [20.0, 2.2], [21.8, 2.05], [23.6, 2.0]]), 1460),
  after: (t) => cam(kf(t, [[23.6, 140], [24.6, 160], [25.8, 290]]), kf(t, [[23.6, 1.7], [25.8, 1.62]]), 1450),
  potter: (t) => cam(kf(t, [[25.8, 700], [27.6, 760]]), kf(t, [[25.8, 1.85], [27.6, 1.75]]), 1450),
  bump: (t) => cam(kf(t, [[27.6, 880], [29.55, CX_STOP + 130]]), kf(t, [[27.6, 1.5], [29.55, 1.62]]), 1460),
  smash: (t) => cam(kf(t, [[29.55, CX_STOP + 125], [30.9, CX_STOP + 115]]), kf(t, [[29.55, 2.35], [30.9, 2.45]]), 1400),
  anger: (t) => cam(kf(t, [[30.9, MIDX - 10], [34.2, MIDX]]), kf(t, [[30.9, 2.05], [34.2, 2.25]]), 1400),
  calm: (t) => cam(kf(t, [[36.8, MIDX - 10], [42.4, MIDX - 30]]), kf(t, [[36.8, 2.12], [42.4, 2.0]]), 1400),
  part: (t) => cam(kf(t, [[42.4, MIDX - 20], [46.0, CX_STOP + 60]]), kf(t, [[42.4, 1.75], [46.0, 1.9]]), 1400),
  gather: (t) => cam(kf(t, [[46.0, CX_STOP + 95], [49.8, CX_STOP + 85]]), kf(t, [[46.0, 2.5], [49.8, 2.6]]), 1380),
  dusk: (t) => { const c = stateC(Math.min(t, 56)); return cam(kf(t, [[49.8, CX_STOP + 80], [53.0, c.X], [62.6, c.X - 200]]), kf(t, [[49.8, 1.8], [54.0, 1.15], [62.6, 0.8]]), kf(t, [[49.8, 1380], [62.6, 1540]])); },
};
const shot = (k, extra) => (ctx, t) => { t_now = t; renderSet(ctx, t, SH[k](t), todAt(t)); if (extra) extra(ctx, t); };
const SHOTS = [
  [0, (ctx, t) => { const tr = 20.38 + 0.08 * t; t_now = tr; renderSet(ctx, tr, SH.cover(t), TOD.after); }, 0],
  [1.0, shot('arrive'), 0.8],
  [8.8, shot('bout1'), 0.5],
  [14.6, shot('cheer'), 0],
  [16.6, shot('bout2'), 0],
  [23.6, shot('after'), 0],
  [25.8, shot('potter'), 0],
  [27.6, shot('bump'), 0],
  [29.55, shot('smash'), 0],
  [30.9, shot('anger'), 0],
  [34.2, (ctx, t) => { t_now = t; fistShot(ctx, t); }, 0],
  [36.8, shot('calm'), 0.5],
  [42.4, shot('part'), 0],
  [46.0, shot('gather'), 0],
  [49.8, shot('dusk', (ctx, t) => birds(ctx, t, 53, 8, 7, 520, -1)), 0.3],
];
function draw(ctx, t) {
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][0]) i--;
  const nb = SHOTS[i + 1], pb = SHOTS[i];
  if (nb && nb[2] > 0 && t > nb[0] - nb[2] / 2) blend(ctx, t, pb[1], nb[1], K.prog(t, nb[0] - nb[2] / 2, nb[0] + nb[2] / 2));
  else if (i > 0 && pb[2] > 0 && t < pb[0] + pb[2] / 2) blend(ctx, t, SHOTS[i - 1][1], pb[1], K.prog(t, pb[0] - pb[2] / 2, pb[0] + pb[2] / 2));
  else pb[1](ctx, t);
}
function blend(ctx, t, Af, Bf, u) {
  Af(ctx, t);
  BUFX.setTransform(1, 0, 0, 1, 0, 0); BUFX.globalAlpha = 1; BUFX.globalCompositeOperation = 'source-over'; BUFX.filter = 'none';
  BUFX.fillStyle = '#000'; BUFX.fillRect(0, 0, W, H);
  Bf(BUFX, t);
  ctx.save(); ctx.globalAlpha = K.ease.inOutSine(u); ctx.drawImage(BUF, 0, 0); ctx.restore();
}

// ------------------------------------------------------------------ captions: the Prophet's words ﷺ, top centre, attached to
// no figure; the second part builds up under the first
const STACK = { c1: [W / 2, 392], c2: [W / 2, 514] };
function labelAt(key) { return STACK[key] || null; }

export default {
  style: 'story_wrestle', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 220, bottom: 880 }, hookBias: 0.1,
  endRegion: { top: 240, bottom: 1180 }, endBias: 0.25,
  scrim: 0.36, vignette: 0.5, grain: 0.045,
};
