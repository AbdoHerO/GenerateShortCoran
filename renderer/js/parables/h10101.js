// h10101 «المسلم من سلم المسلمون من لسانه ويده، والمهاجر من هجر ما نهى الله عنه» (Abdullah ibn Amr; al-Bukhari 10, Muslim 40) :
// STORY EPISODE for a SAYING (everyday situations, no named people, no claimed historical event). Built only from the
// hadith and its HadeethEnc explanation: the complete Muslim is «مَن سَلِم المسلمون من لسانه فلا يَسُبُّهم، ولا يَلعنُهم، ولا
// يغتابهم، ولا يسعى بينهم بأيِّ نوع من أنواع الأذى بلسانه، وسلِموا مِن يده فلا يَعتدي عليهم، ولا يأخذ أموالَهم بغير حق»; «والمهاجر
// من ترك ما حرَّم الله تعالى» (the emigrant here is the one who leaves what is forbidden: no journey is shown). One day of
// one man in his lane and its market, morning to dusk:
//   0 cover   in the market he gives a lost purse back to an old man with a staff (the title over it)
//   1 hook + narrator line: morning; the camera comes down over the lane; he steps out of his door, closes it, greets his
//            neighbour (a hand on the chest)
//   2 a porter with three baskets on his head trips on a stone and falls to his knees; the fruit rolls; two idle men on a
//            bench laugh at him and point
//   3 «المسلم من سلم المسلمون من لسانه» (a caption attached to no one): they call him over to laugh too; he raises his
//            palm, will not; he turns away, picks up the basket that rolled to his feet and hands it back to the porter
//   4 the market: the old man pays for dates and tucks his purse back loosely; as he walks on it slips into the dust
//   5 «ويده،» he finds it, picks it up, looks around; hurries after the old man, touches his shoulder and gives it back;
//            the old man pats his empty sash, takes it, a hand on his chest, a hand on his shoulder
//   6 time passes (time-lapse to the afternoon); he sits with men under a shady tree
//   7 «والمهاجر من هجر ما نهى الله عنه».» one of them leans in, a hand at his mouth, and points at a man walking by (speaking
//            ill of him); he stops, rises and leaves the gathering
//   8 the afternoon lane: he walks on and greets a man coming the other way (a hand on the chest)
//   9 golden hour to dusk: home along the lane; the porter greets him; in at his door; the window lights; the hadith page.
// Faceless adult men only; no women, no children. Never the Prophet ﷺ in any form: his words are captions at the top
// centre, attached to no one, over neutral eye-level shots (no sun disc, no rays). Nothing for Allah (the word exists only
// in the verbatim caption). No violence (a stumble, nobody is hurt). No text here: every string comes from render_data.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX, LO, LOX;
const A = {};

// ------------------------------------------------------------------ characters
const LK = {
  // the man of the story: deep teal robe, cream cloak, white turban, black beard
  M: { skin: '#c49a76', beard: '#1a120c', robe: '#2f6a5a', robe2: '#e6d8b8', cloak: true, wrap: '#f8f4ea', wrapStyle: 'turban', trousers: '#28403a' },
  N1: { skin: '#b08460', beard: '#8a8378', robe: '#8a6e4e', wrap: '#efe8da', wrapStyle: 'cap', trousers: '#5a4c3c' },
  // the porter: rust robe, sleeves rolled, cap
  P: { skin: '#a87a58', beard: '#3a2a1e', robe: '#9a5a3a', wrap: '#e2d8c2', wrapStyle: 'cap', trousers: '#4a3428', rolled: true },
  // the two idle men on the bench
  J1: { skin: '#b88a66', beard: '#2a1e16', robe: '#7a3a5a', wrap: '#e8e0d0', wrapStyle: 'ghutra', trousers: '#44383a' },
  J2: { skin: '#c09272', beard: '#5a4a3a', robe: '#c0963a', wrap: '#efe8da', wrapStyle: 'turban', trousers: '#5a4a3a' },
  // the old man: grey-blue robe, cream cloak, white beard, staff
  O: { skin: '#b08460', beard: '#e6e0d4', robe: '#7e8a96', robe2: '#d8ccb4', cloak: true, wrap: '#fbf8f0', wrapStyle: 'turban', trousers: '#4a4e56', staff: '#6a4a2c' },
  S: { skin: '#b4865f', beard: '#2a1e16', robe: '#5e7a4a', wrap: '#ece4d0', wrapStyle: 'cap', trousers: '#3a3a30', rolled: true },
  G1: { skin: '#a87a58', beard: '#241a14', robe: '#4a3a6a', wrap: '#ddd6c6', wrapStyle: 'ghutra', trousers: '#3a3440' },
  G2: { skin: '#bd9070', beard: '#5a4a3a', robe: '#a0623a', wrap: '#efe6d2', wrapStyle: 'turban', trousers: '#4a3428' },
  G3: { skin: '#b4865f', beard: '#9a948a', robe: '#4e6c7e', wrap: '#efe8da', wrapStyle: 'cap', trousers: '#3a3e44' },
  R: { skin: '#c09272', beard: '#3a2c22', robe: '#b4a07a', wrap: '#f4efe4', wrapStyle: 'turban', trousers: '#5a4a3a', bundle: '#8a6a4a' },
  // the man in the side doorway: dark robe and cloak, dark head-cloth
  X: { skin: '#a87a58', beard: '#1a1410', robe: '#3a3430', robe2: '#5a4a3a', cloak: true, wrap: '#4a4038', wrapStyle: 'ghutra', trousers: '#2a2420' },
  W1: { skin: '#b4865f', beard: '#3a2a1e', robe: '#5a6e8a', wrap: '#ece4d0', wrapStyle: 'cap', trousers: '#3a3a40', bundle: '#8a6a4a' },
  W2: { skin: '#c09272', beard: '#2c241e', robe: '#9a5a3a', wrap: '#f2ece0', wrapStyle: 'turban', trousers: '#4a3428' },
};
const MS = 1.04;

// ------------------------------------------------------------------ time of day (morning → afternoon → golden → dusk)
const BASEP = { top: '#4a7cbc', mid: '#94b8da', low: '#efdcc0', hor: '#f8dcb0', cloudA: 0.7, cw: 0.15,
  grade: '#fff0dc', gradeA: 0.1, rim: '#ffe2b0', rimA: 0.6, key: '#fff2d8', keyA: 0.18, dir: -1, hazeC: '#eadcc4', hazeA: 0.3,
  dust: 0.22, shadowA: 0.42, glowC: '#ffe0a8', glowA: 0.08, shadowL: 1.1, star: 0, win: 0, night: 0 };
const T_ = (o) => ({ ...BASEP, ...o });
const TOD = {
  morning: T_({}),
  after: T_({ top: '#4676b6', mid: '#8bb0d4', low: '#ecd6b6', hor: '#f8d8a6', cw: 0.3, grade: '#ffe8cc', gradeA: 0.13, rim: '#ffd49a', rimA: 0.65, dir: 1, glowA: 0.12, shadowL: 1.3 }),
  golden: T_({ top: '#465c9a', mid: '#bc98a6', low: '#ffb884', hor: '#ffd49a', cloudA: 0.75, cw: 0.8, grade: '#ffcf9c', gradeA: 0.2, rim: '#ffb46c', rimA: 0.92,
    key: '#ffd6a8', hazeC: '#f2b890', hazeA: 0.45, dust: 0.35, shadowA: 0.36, glowC: '#ffb060', glowA: 0.24, shadowL: 1.8, dir: 1 }),
  sunset: T_({ top: '#2e3a6e', mid: '#8a6a86', low: '#f09a7a', hor: '#ffa868', cloudA: 0.8, cw: 0.95, grade: '#e6a68a', gradeA: 0.32, rim: '#ff9e64', rimA: 0.7,
    key: '#ffb880', keyA: 0.14, hazeC: '#d6a890', hazeA: 0.4, dust: 0.12, shadowA: 0.3, glowC: '#ff9a58', glowA: 0.22, shadowL: 0.9, dir: 1, win: 0.5, night: 0.3 }),
  dusk: T_({ top: '#151d3e', mid: '#3c3c6c', low: '#8c627a', hor: '#c27c6a', cloudA: 0.45, cw: 0.9, grade: '#8a94c4', gradeA: 0.42, rim: '#ffb070', rimA: 0.4,
    key: '#ffc890', keyA: 0.08, hazeC: '#6c6c92', hazeA: 0.35, dust: 0.02, shadowA: 0.24, glowA: 0.06, shadowL: 0.2, dir: 1, star: 0.8, win: 1, night: 1 }),
};
function todAt(t) { return K.palAt(t, [[0, TOD.morning], [34.1, TOD.morning], [37.0, TOD.after], [46.4, TOD.after], [51.5, TOD.golden], [55.5, TOD.sunset], [60.0, TOD.dusk]]); }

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
function ground(ctx, cm, P) {
  K.drawLayer(ctx, cm, { variants: [A.earth], p: 1, x0: -1200, y0: FB - 4, tile: true }, 0);
  const gb = K.proj(cm, 0, FB + 552, 1)[1];
  if (gb < H) { ctx.fillStyle = '#b4966a'; ctx.fillRect(0, gb, W, H - gb); }
  const yb = K.proj(cm, 0, FB, 1)[1];
  const ao = ctx.createLinearGradient(0, yb - 4, 0, yb + 34 * cm.z); ao.addColorStop(0, K.rgba('#2a1608', 0.3)); ao.addColorStop(1, K.rgba('#2a1608', 0));
  ctx.fillStyle = ao; ctx.fillRect(0, yb - 4, W, 38 * cm.z + 4);
}
// ------------------------------------------------------------------ the lane (X -2600 .. 2400): his house, the bench, the market, the
// side doorway, the shady tree
const RW = { X0: -2600, X1: 2400, top: 760 };
const HOUSE = { x0: -1660, x1: -1360, door: -1500, win: -1420 };
const ALLEY = { X: 560, w: 120 };
const WINS = [];
function paintRow() {
  const pad = 20, w = RW.X1 - RW.X0, top = RW.top;
  const [c, x] = K.mk((w + 2 * pad) * PS, (top + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, top * PS);
  const L = (X) => X - RW.X0;
  for (let i = 0; i < 24; i++) palmShape(x, 100 + i * 215 + K.rnd(i, 71) * 90, -160, 380 + K.rnd(i, 72) * 140, (K.rnd(i, 73) - 0.5) * 70, K.shade('#55783c', (K.rnd(i, 74) - 0.5) * 0.2), '#7a6448');
  let X = RW.X0, i = 0;
  const gaps = [[HOUSE.x0 - 6, HOUSE.x1 + 6], [ALLEY.X - ALLEY.w / 2 - 40, ALLEY.X + ALLEY.w / 2 + 40]];
  while (X < RW.X1 - 40) {
    const g = gaps.find(([a, b]) => X >= a && X < b);
    if (g) { X = g[1]; continue; }
    let bw = Math.min(160 + K.rnd(i, 81) * 140, RW.X1 - X); const bh = 200 + K.rnd(i, 82) * 130;
    for (const [a] of gaps) if (X < a && X + bw > a) bw = a - X;
    if (bw >= 60) {
      const door = bw > 130 && K.rnd(i, 90) < 0.7 ? L(X) + bw * (0.25 + 0.5 * K.rnd(i, 89)) : null;
      houseBlock(x, L(X), bw, bh, ['#d8b88c', '#cba47c', '#e0c49c', '#c49c72'][i % 4], i, door);
      if (bh > 230) WINS.push([X + bw * 0.66 + 17, FB - bh + 70, K.rnd(i, 91)]);
    }
    X += Math.max(bw, 20) + 6; i++;
  }
  // his house: a plain door (opened by the overlay), a small window
  houseBlock(x, L(HOUSE.x0), HOUSE.x1 - HOUSE.x0, 270, '#d4b088', 55, L(HOUSE.door), false);
  x.fillStyle = '#3a2618'; x.fillRect(L(HOUSE.win) - 17, -236, 34, 40);
  x.strokeStyle = '#7a5434'; x.lineWidth = 3; for (const q of [-6, 6]) { x.beginPath(); x.moveTo(L(HOUSE.win) + q, -236); x.lineTo(L(HOUSE.win) + q, -196); x.stroke(); }
  // the side passage: two wall ends and a deep shadowed arch between them
  const a0 = L(ALLEY.X - ALLEY.w / 2 - 40), a1 = L(ALLEY.X + ALLEY.w / 2 + 40), aw = ALLEY.w;
  houseBlock(x, a0, 40, 300, '#c8a47a', 77, null, false); houseBlock(x, a1 - 40, 40, 290, '#d0ac80', 78, null, false);
  x.fillStyle = '#cba47c'; x.fillRect(a0 + 40, -300, a1 - a0 - 80, 300 - 200);
  x.fillStyle = '#1c120c'; x.beginPath(); x.moveTo(L(ALLEY.X) - aw / 2, 0); x.lineTo(L(ALLEY.X) - aw / 2, -150); x.quadraticCurveTo(L(ALLEY.X) - aw / 2, -205, L(ALLEY.X), -212); x.quadraticCurveTo(L(ALLEY.X) + aw / 2, -205, L(ALLEY.X) + aw / 2, -150); x.lineTo(L(ALLEY.X) + aw / 2, 0); x.closePath(); x.fill();
  const g = x.createLinearGradient(0, -212, 0, 0); g.addColorStop(0, 'rgba(60,40,24,0.2)'); g.addColorStop(1, 'rgba(90,60,34,0.45)'); x.fillStyle = g; x.fill();
  return { c, X0: RW.X0 - pad, Y0: FB - top, w: w + 2 * pad, h: top + 6 };
}
// his door (opened 0..1) and his window light
function houseLights(ctx, cm, t, P) {
  const z = cm.z, dOpen = Math.max(pulse(t, 2.5, 2.9, 3.8, 4.2), pulse(t, 55.2, 55.5, 56.4, 56.8));
  const [dx, dy] = K.proj(cm, HOUSE.door, FB, 1);
  if (dx > -100 && dx < W + 100 && dOpen > 0.01) {
    ctx.fillStyle = '#24160c'; ctx.beginPath(); ctx.roundRect(dx - 26 * z, dy - 150 * z, 52 * z, 150 * z, [5 * z, 5 * z, 0, 0]); ctx.fill();
    ctx.fillStyle = K.rgba('#ffb860', (0.15 + 0.3 * P.night) * dOpen); ctx.fillRect(dx - 24 * z, dy - 148 * z, 48 * z, 148 * z);
    ctx.fillStyle = '#7a5434'; const lw = 24 * z * (1 - 0.85 * dOpen);
    ctx.fillRect(dx - 26 * z, dy - 150 * z, lw, 150 * z); ctx.fillRect(dx + 26 * z - lw, dy - 150 * z, lw, 150 * z);
  }
  const winOn = Math.max(0.9 * io(t, 57.0, 58.0), 0);
  if (winOn > 0.01) {
    const [wx, wy] = K.proj(cm, HOUSE.win, FB - 216, 1);
    ctx.fillStyle = K.rgba('#ffc878', 0.9 * winOn); ctx.fillRect(wx - 15 * z, wy - 18 * z, 30 * z, 36 * z);
    K.glow(ctx, wx, wy, 90 * z, '#ffb860', 0.5 * winOn);
  }
}
// market stalls (striped awnings that stir)
const STALLS = [{ X: -250, c1: '#a83a32', goods: 'dates' }, { X: 220, c1: '#2f5e8a', goods: 'cloth' }, { X: -2050, c1: '#c08a2a', goods: 'fruit' }];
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
  if (S.goods === 'fruit') for (let k = 0; k < 9; k++) pomegranate(ctx, x + (k - 4) * 20 * z, y - 102 * z - (k % 2) * 10 * z, 11 * z);
  const top = y - hp, fr = y - hp + 50 * z + flap;
  ctx.save(); ctx.beginPath(); ctx.moveTo(x - w * 0.6, top - 20 * z); ctx.lineTo(x + w * 0.6, top - 20 * z); ctx.lineTo(x + w * 0.66, fr);
  for (let k = 8; k >= 0; k--) { const xx = x - w * 0.66 + (w * 1.32 * k) / 8; ctx.quadraticCurveTo(xx + w * 0.08, fr + 16 * z, xx, fr); }
  ctx.closePath(); ctx.fillStyle = K.mix(S.c1, '#2a2040', P.night * 0.6); ctx.fill(); ctx.clip();
  ctx.fillStyle = K.mix('#f2e8d2', '#4a4860', P.night * 0.6); for (let k = 0; k < 7; k++) { const xx = x - w * 0.66 + k * w * 0.2; ctx.beginPath(); ctx.moveTo(xx, top - 30 * z); ctx.lineTo(xx + w * 0.09, top - 30 * z); ctx.lineTo(xx + w * 0.1, fr + 20 * z); ctx.lineTo(xx + w * 0.01, fr + 20 * z); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = K.rgba('#000000', 0.15); ctx.fillRect(x - w, fr - 6 * z, w * 2, 30 * z);
  ctx.restore();
}
const BENCH = { x0: -1240, x1: -980, Y: GY - 22 };
function bench(ctx, cm) {
  const [x0, y, z] = K.proj(cm, BENCH.x0, BENCH.Y, 1), [x1] = K.proj(cm, BENCH.x1, BENCH.Y, 1), hh = 0.13 * MH * z;
  if (x1 < -50 || x0 > W + 50) return;
  ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), x0 - 20 * z, y - 10 * z, x1 - x0 + 40 * z, 22 * z); ctx.restore();
  ctx.fillStyle = '#c8b090'; ctx.fillRect(x0, y - hh, x1 - x0, hh);
  ctx.fillStyle = '#e0ccaa'; ctx.fillRect(x0 - 6 * z, y - hh - 8 * z, x1 - x0 + 12 * z, 10 * z);
  ctx.strokeStyle = K.rgba('#5a4026', 0.3); ctx.lineWidth = Math.max(1, 1.4 * z); for (let k = 1; k < 4; k++) { const xx = K.lerp(x0, x1, k / 4); ctx.beginPath(); ctx.moveTo(xx, y - hh); ctx.lineTo(xx, y); ctx.stroke(); }
}
const STONE = { X: -790, Y: GY + 10 };
function stone(ctx, cm) {
  const [x, y, z] = K.proj(cm, STONE.X, STONE.Y, 1), r = 22 * z;
  if (x < -100 || x > W + 100) return;
  ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), x - r * 1.4, y - r * 0.25, r * 2.8, r * 0.5); ctx.restore();
  const g = ctx.createLinearGradient(x - r, y - r, x + r, y); g.addColorStop(0, '#b8a084'); g.addColorStop(1, '#7a6650');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - r * 1.1, y); ctx.quadraticCurveTo(x - r, y - r * 0.9, x - r * 0.1, y - r * 0.95); ctx.quadraticCurveTo(x + r, y - r * 0.8, x + r * 1.05, y); ctx.closePath(); ctx.fill();
}
// the shady tree (a sidr) and the reed mat under it
const TREE = { X: 1250, Y: FB + 4 };
function tree(ctx, cm, t, P) {
  const [x, y, z] = K.proj(cm, TREE.X, TREE.Y, 1);
  if (x < -500 * z || x > W + 500 * z) return;
  const sw = 5 * z * Math.sin(t * 0.7) + 3 * z * Math.sin(t * 1.7);
  ctx.save(); ctx.globalAlpha = 0.3; ctx.drawImage(K.glowSprite('#1a0e06'), x - 320 * z, y - 30 * z, 640 * z, 70 * z); ctx.restore();
  ctx.strokeStyle = K.mix('#5a4434', '#1a1a24', P.night); ctx.lineCap = 'round';
  ctx.lineWidth = 34 * z; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x - 20 * z, y - 120 * z, x + 6 * z, y - 230 * z); ctx.stroke();
  for (const [dx, dy, lw] of [[-150, -330, 14], [160, -340, 14], [-60, -400, 11], [80, -420, 11], [-250, -300, 8], [260, -310, 8]]) { ctx.lineWidth = lw * z; ctx.beginPath(); ctx.moveTo(x + 6 * z, y - 230 * z); ctx.quadraticCurveTo(x + dx * 0.4 * z, y + dy * 0.75 * z, x + dx * z + sw, y + dy * z); ctx.stroke(); }
  const leaf = K.mix('#5e7a3a', '#141c26', P.night);
  for (let k = 0; k < 90; k++) {
    const u = K.rnd(k, 751), v = K.rnd(k, 752), cx = x + (u - 0.5) * 680 * z + sw * (0.5 + v), cy = y - (300 + 170 * v - Math.abs(u - 0.5) * 140) * z;
    ctx.fillStyle = K.shade(leaf, (K.rnd(k, 753) - 0.5) * 0.3); ctx.beginPath(); ctx.ellipse(cx, cy, (40 + K.rnd(k, 754) * 34) * z, (22 + K.rnd(k, 755) * 14) * z, 0, 0, K.TAU); ctx.fill();
  }
}
const MAT = { x0: 1010, x1: 1490, Y: GY - 2 };
function mat(ctx, cm, P) {
  const [m0, my, z] = K.proj(cm, MAT.x0, MAT.Y, 1), [m1] = K.proj(cm, MAT.x1, MAT.Y, 1);
  if (m1 < -50 || m0 > W + 50) return;
  ctx.fillStyle = K.mix('#b89a62', '#3a3a4a', P.night * 0.7); ctx.beginPath(); ctx.moveTo(m0, my - 30 * z); ctx.lineTo(m1, my - 30 * z); ctx.lineTo(m1 + 18 * z, my + 22 * z); ctx.lineTo(m0 - 18 * z, my + 22 * z); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#6a4a24', 0.35); ctx.lineWidth = Math.max(1, 1.5 * z);
  for (let k = 1; k < 8; k++) { const yy = my - 30 * z + k * 6.5 * z; ctx.beginPath(); ctx.moveTo(m0 - 2.3 * k * z, yy); ctx.lineTo(m1 + 2.3 * k * z, yy); ctx.stroke(); }
  ctx.fillStyle = K.rgba('#7a3a2a', 0.45); ctx.fillRect(m0 - 18 * z, my + 16 * z, m1 - m0 + 36 * z, 5 * z);
}

// ------------------------------------------------------------------ props
function pomegranate(ctx, x, y, r) {
  ctx.fillStyle = '#b2302a'; ctx.beginPath(); ctx.arc(x, y, r, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#d8584a'; ctx.beginPath(); ctx.arc(x - r * 0.3, y - r * 0.3, r * 0.45, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#7a1e1a'; ctx.beginPath(); ctx.moveTo(x - r * 0.25, y - r * 0.85); ctx.lineTo(x, y - r * 1.25); ctx.lineTo(x + r * 0.25, y - r * 0.85); ctx.closePath(); ctx.fill();
}
// a woven basket (x, y = the middle of its base; w = width px); full = pomegranates heaped in it; rot about the base
function basket(ctx, x, y, w, full = 1, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  const h = w * 0.5;
  if (full > 0) for (let k = 0; k < Math.round(7 * full); k++) pomegranate(ctx, (k / 6 - 0.5) * w * 0.7, -h - w * 0.04 - (k % 2) * w * 0.07, w * 0.11);
  const g = ctx.createLinearGradient(0, -h, 0, 0); g.addColorStop(0, '#c99a58'); g.addColorStop(1, '#8a6232');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-w / 2, -h); ctx.lineTo(w / 2, -h); ctx.lineTo(w * 0.38, 0); ctx.lineTo(-w * 0.38, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#5a3a1a', 0.5); ctx.lineWidth = Math.max(1, w * 0.02);
  for (let k = 1; k < 4; k++) { const yy = -h + (k * h) / 4; ctx.beginPath(); ctx.moveTo(-w * (0.5 - 0.03 * k), yy); ctx.lineTo(w * (0.5 - 0.03 * k), yy); ctx.stroke(); }
  ctx.fillStyle = '#d8b070'; ctx.fillRect(-w / 2, -h - w * 0.03, w, w * 0.05);
  ctx.restore();
}
// a small leather purse with a drawstring
function purse(ctx, x, y, r, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = '#6a4224'; ctx.beginPath(); ctx.moveTo(-r * 0.35, -r * 0.7); ctx.quadraticCurveTo(-r * 1.1, -r * 0.2, -r * 0.8, r * 0.6); ctx.quadraticCurveTo(0, r * 1.05, r * 0.8, r * 0.6); ctx.quadraticCurveTo(r * 1.1, -r * 0.2, r * 0.35, -r * 0.7); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#8a5a32'; ctx.beginPath(); ctx.ellipse(-r * 0.25, r * 0.05, r * 0.3, r * 0.45, 0.3, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#4a2c16'; ctx.beginPath(); ctx.moveTo(-r * 0.45, -r * 0.95); ctx.lineTo(r * 0.45, -r * 0.95); ctx.lineTo(r * 0.3, -r * 0.65); ctx.lineTo(-r * 0.3, -r * 0.65); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#d8b46e'; ctx.lineWidth = Math.max(1, r * 0.1); ctx.beginPath(); ctx.moveTo(-r * 0.35, -r * 0.7); ctx.quadraticCurveTo(0, -r * 0.55, r * 0.35, -r * 0.7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(r * 0.3, -r * 0.68); ctx.quadraticCurveTo(r * 0.6, -r * 0.4, r * 0.5, -r * 0.1); ctx.stroke();
  ctx.restore();
}
function clothBundle(ctx, x, y, r, col = '#8a3a3a') {
  ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.75, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.shade(col, -0.25); ctx.beginPath(); ctx.moveTo(x - r * 0.3, y - r * 0.6); ctx.lineTo(x + r * 0.1, y - r * 1.1); ctx.lineTo(x + r * 0.35, y - r * 0.55); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.shade(col, 0.3); ctx.lineWidth = Math.max(1, r * 0.08); ctx.beginPath(); ctx.moveTo(x - r * 0.8, y - r * 0.1); ctx.quadraticCurveTo(x, y + r * 0.2, x + r * 0.8, y - r * 0.15); ctx.stroke();
}

// ------------------------------------------------------------------ the people
// M: the man of the story
function stateM(t) {
  const a = { who: 'M', X: HOUSE.door, Y: GY + 8, facing: 1, look: LK.M, sc: MS };
  let hands = [REST[0], REST[1]], lean = 0.02, head = breathe(t);
  if (t < 9.6) {
    // out of his door in the morning; he closes it; walks down the lane; greets his neighbour
    if (t < 3.0) { a.alpha = 0; a.pose = stand(0, REST, 0); return a; }
    if (t < 3.6) { const u = K.prog(t, 3.0, 3.6); a.Y = K.lerp(FB + 16, GY + 8, u); a.X = HOUSE.door + 20 * u; a.alpha = K.clamp((t - 3.0) / 0.25); a.pose = walkP(80 * u, MS); return a; }
    if (t < 4.3) { a.X = HOUSE.door + 20; a.facing = turn(t, 3.6, 1, -1, 0.25); const cl = pulse(t, 3.75, 3.95, 4.05, 4.25); a.pose = stand(0.03, [REST[0], mixP(REST[1], [0.24, -0.6], cl)], 0.04); return a; }
  }
  const k = track(t, [[4.3, HOUSE.door + 20], [6.0, HOUSE.door + 20 + 204], [7.8, HOUSE.door + 224], [10.8, M_STOP]]);
  if (t < 10.8) {
    a.X = k.X;
    if (t >= 6.0 && t < 7.8) {
      // the neighbour: a hand on the chest
      const ch = pulse(t, 6.2, 6.5, 7.1, 7.4);
      a.pose = stand(0.02 + 0.04 * ch, [REST[0], mixP(REST[1], CHEST, ch)], head + 0.06 * ch); return a;
    }
    a.pose = walkP(k.dist, MS); return a;
  }
  a.X = M_STOP;
  if (t < 16.0) {
    // he stops: the porter has fallen; the two men on the bench laugh and call him to laugh too; he will not
    const startle = pulse(t, 10.8, 11.0, 11.6, 12.0), look = pulse(t, 12.6, 12.9, 13.3, 13.6);
    hands[1] = mixP(REST[1], [0.16, -0.58], startle);
    a.facing = t < 13.7 ? 1 : turn(t, 13.7, 1, -1, 0.3);
    const no = pulse(t, 14.3, 14.6, 15.4, 15.8);
    if (t > 13.7) hands[1] = mixP(REST[1], [0.22, -0.7], no);
    lean += -0.04 * startle - 0.04 * no; head += 0.08 * startle - 0.06 * look + 0.05 * pulse(t, 15.0, 15.2, 15.6, 15.9);
    a.pose = stand(lean, hands, head); return a;
  }
  if (t < 19.6) {
    // he turns away from them, picks up the basket that rolled to his feet and gives it back to the porter
    a.facing = turn(t, 16.0, -1, 1, 0.3);
    if (t < 16.5) { a.pose = stand(0.02, REST, head); return a; }
    if (t < 17.1) { const b = pulse(t, 16.5, 16.75, 16.85, 17.1); a.pose = stand(0.5 * b, [REST[0], mixP(REST[1], toLocal(a, BASKET_ROLL_X, GY - 10), b)], 0.15 * b); a.carry = t > 16.8; return a; }
    a.carry = t < 18.2;
    if (t < 17.5) { a.pose = stand(0.03, [[0.14, -0.5], [0.2, -0.5]], head + 0.05); return a; }
    const give = io(t, 17.5, 17.85) * (1 - io(t, 18.2, 18.5));
    a.pose = stand(0.16 * give + 0.02, [mixP([0.14, -0.5], [0.2, -0.42], give), mixP([0.2, -0.5], [0.24, -0.42], give)], head + 0.12 * give);
    if (t > 18.5) { const ch = pulse(t, 18.7, 18.9, 19.2, 19.4); a.pose = stand(0.02, [REST[0], mixP(REST[1], CHEST, ch)], head + 0.05 * ch); }
    return a;
  }
  if (t < 23.5) { a.alpha = 0; a.pose = stand(0, REST, 0); return a; }
  if (t < 26.7) {
    // in the market: he sees a purse in the dust, picks it up, looks around for its owner
    const k3 = track(t, [[23.5, -640], [24.85, M_FIND]]); a.X = k3.X;
    if (k3.moving) { a.pose = walkP(k3.dist, MS); return a; }
    const b = pulse(t, 25.0, 25.25, 25.3, 25.55);
    hands[1] = mixP(REST[1], toLocal(a, PURSE_X, GY + 6), b);
    if (t > 25.4) hands[1] = mixP(toLocal(a, PURSE_X, GY - 20), [0.22, -0.6], io(t, 25.4, 25.7));
    a.facing = t < 25.8 ? 1 : turn(t, 25.8, 1, -1, 0.25);
    if (t > 26.25) a.facing = turn(t, 26.25, -1, 1, 0.25);
    a.purse = t > 25.32;
    a.pose = stand(0.45 * b + 0.02, hands, head + 0.22 * pulse(t, 24.7, 24.9, 25.4, 25.6) + 0.15 * b); return a;
  }
  if (t < 34.1) {
    // he hurries after the old man, touches his shoulder and gives the purse back
    a.purse = t < 30.8;
    const k4 = track(t, [[26.7, M_FIND], [M_CATCH_T, M_CATCH]]); a.X = k4.X;
    if (k4.moving) { a.pose = walkP(k4.dist, MS, 0.1, 0.72); a.pose.hands[1] = [0.22, -0.6]; return a; }
    const tap = pulse(t, 28.7, 28.9, 29.0, 29.2), hold = io(t, 29.4, 29.7) * (1 - io(t, 30.85, 31.2));
    hands[1] = mixP([0.22, -0.6], toLocal(a, stateO(t).X - 0.04 * MH, GY - 0.8 * MH * 0.98), tap);
    if (t > 29.2) hands[1] = mixP([0.2, -0.55], toLocal(a, HANDOVER[0], HANDOVER[1]), hold);
    const ch = pulse(t, 31.4, 31.7, 32.2, 32.5) + pulse(t, 33.0, 33.25, 33.55, 33.8);
    if (t > 31.2) hands[1] = mixP(REST[1], CHEST, Math.min(1, ch));
    a.pose = stand(0.03 + 0.08 * tap + 0.06 * hold, hands, head + 0.05 * hold + 0.05 * ch); return a;
  }
  if (t < 37.9) {
    // time passes: he walks on through the market to the shady tree
    const k5 = track(t, [[34.1, M_CATCH], [34.4, M_CATCH], [37.0, 975], [37.9, 1075]]); a.X = k5.X;
    a.facing = t < 34.4 ? turn(t, 34.1, 1, 1, 0.2) : 1;
    a.pose = k5.moving ? walkP(k5.dist, MS) : stand(0.02, REST, head); return a;
  }
  if (t < 43.3) {
    // he sits with the men in the shade; one of them starts to speak ill of a man walking by; he will not stay
    a.X = 1075; a.Y = GY + 8;
    const ch = pulse(t, 38.5, 38.7, 39.3, 39.6), nod = 0.05 * pulse(t, 39.8, 39.95, 40.05, 40.2);
    const no = pulse(t, 41.3, 41.6, 42.0, 42.2);
    const sp = K.sitPose({ lean: 0.05 - 0.05 * no, hands: [[0.15, -0.19], mixP(mixP([0.17, -0.18], [0.07, -0.37], ch), [0.27, -0.38], no)], headTilt: 0.04 + nod + breathe(t) + 0.1 * pulse(t, 41.0, 41.2, 42.0, 42.2) });
    if (t < 38.4) { a.pose = stand(0.02, REST, head); a.pose2 = sp; a.mixU = io(t, 37.95, 38.35); return a; }
    if (t < 42.2) { a.pose = sp; return a; }
    // he rises, brushes his robe, turns his back on the talk and goes
    a.pose = sp; a.pose2 = stand(0.03, [mixP(REST[0], [0.1, -0.42], pulse(t, 42.7, 42.85, 43.0, 43.2)), mixP(REST[1], [0.12, -0.46 + 0.02 * Math.sin(t * 30)], pulse(t, 42.7, 42.85, 43.0, 43.2))], 0.05); a.mixU = io(t, 42.2, 42.55);
    return a;
  }
  if (t < 52.0) {
    a.Y = GY + 8;
    a.facing = turn(t, 43.3, 1, -1, 0.3);
    if (t < 43.6) { a.X = 1075; a.pose = stand(0.03, REST, head); return a; }
    const k6 = track(t, [[43.6, 1075], [48.3, 558], [49.3, 558], [52.0, 261]]); a.X = k6.X;
    if (k6.moving) { a.pose = walkP(k6.dist, MS); return a; }
    // a man coming the other way: they greet each other, a hand on the chest
    const ch = pulse(t, 48.4, 48.6, 48.95, 49.15);
    a.pose = stand(0.02 + 0.04 * ch, [REST[0], mixP(REST[1], CHEST, ch)], head + 0.06 * ch); return a;
  }
  // golden hour to dusk: home along the lane; he greets the porter; in at his door
  a.facing = -1; a.Y = GY + 8;
  const k8 = track(t, [[52.0, -1150], [55.2, HOUSE.door + 30]]); a.X = k8.X;
  if (t < 55.2) {
    a.pose = walkP(k8.dist, MS);
    const ch = pulse(t, 53.1, 53.3, 53.7, 53.9); a.pose.hands[1] = mixP(a.pose.hands[1], CHEST, ch);
    return a;
  }
  if (t < 55.6) { a.X = HOUSE.door + 30; a.pose = stand(0.02, [REST[0], mixP(REST[1], [0.24, -0.6], pulse(t, 55.2, 55.35, 55.45, 55.6))], 0.02); return a; }
  const u = K.prog(t, 55.6, 56.3);
  a.X = K.lerp(HOUSE.door + 30, HOUSE.door, u); a.Y = K.lerp(GY + 8, FB + 16, u); a.alpha = 1 - io(t, 55.9, 56.3);
  a.pose = walkP(70 * u, MS);
  return a;
}
const M_STOP = -965, BASKET_ROLL_X = M_STOP + 60, M_FIND = -472, PURSE_X = -367;
// the old man walks on slowly; the strong pace of the young man catches him up
const O_X0 = -420, O_V = 70, M_V = 190;
const M_CATCH_T = (O_X0 + O_V * (0 - 22.0) - M_FIND + M_V * 26.7 - 150) / (M_V - O_V);
const M_CATCH = M_FIND + M_V * (M_CATCH_T - 26.7);
const O_STOP = O_X0 + O_V * (29.0 - 22.0);
const HANDOVER = [(M_CATCH + 0.3 * MH * MS + O_STOP - 0.18 * MH * 0.98) / 2, GY - 0.58 * MH];
// the porter
function stateP(t) {
  const a = { who: 'P', X: -500, Y: GY + 14, facing: -1, look: LK.P, sc: 1.0 };
  let hands = [[0.08, -1.08], [0.12, -1.1]], head = breathe(t, 2);
  if (t < 7.6) return null;
  if (t < 10.6) {
    // he carries three baskets stacked on his head
    const k = track(t, [[7.6, STONE.X + 30 + 110 * 3.0], [10.6, STONE.X + 30]]); a.X = k.X;
    a.pose = walkP(k.dist, 1.0, 0.04, 0.55); a.pose.hands = hands; a.stack = 3; return a;
  }
  a.X = STONE.X + 30 - 40 * io(t, 10.6, 10.9);
  if (t < 19.6) {
    // his foot catches the stone: he stumbles and falls to his knees; the baskets tumble, the fruit rolls
    const trip = io(t, 10.6, 10.85);
    const kp = K.kneelPose({ lean: 0.35, hands: [[0.3, -0.04], [0.34, -0.03]], headTilt: 0.2 });
    if (t < 11.1) { a.pose = stand(0.5 * trip, [mixP([0.08, -1.08], [0.3, -0.55], trip), mixP([0.12, -1.1], [0.36, -0.5], trip)], 0.1 * trip, [[-0.1, 0, 0], [0.18, 0, 0]]); a.pose2 = kp; a.mixU = io(t, 10.85, 11.1); return a; }
    // on his knees he gathers the fruit back into a basket; he takes the basket the man hands him
    const reach = Math.max(0, Math.sin((t - 11.4) * 3.4)) * (t > 11.4 && t < 17.4 ? 1 : 0), take = io(t, 17.8, 18.1) * (1 - io(t, 18.5, 18.8));
    const ch = pulse(t, 18.7, 18.9, 19.2, 19.4);
    a.pose = K.kneelPose({ lean: 0.2 + 0.15 * reach, hands: [mixP([0.2, -0.16], [0.36, -0.03], reach * 0.6), mixP(mixP([0.22, -0.16], [0.38, -0.02], reach), [0.16, -0.42], take)], headTilt: 0.18 - 0.1 * take });
    if (ch > 0) a.pose.hands[1] = mixP(a.pose.hands[1], [0.06, -0.48], ch);
    return a;
  }
  // at dusk he passes the man again with his baskets re-stacked, and greets him
  if (t < 52.0 || t > 56.0) return null;
  const k = track(t, [[52.0, -1650], [56.0, -1650 + 110 * 4.0]]); a.X = k.X; a.Y = GY - 26; a.facing = 1;
  a.pose = walkP(k.dist, 1.0, 0.04, 0.55); a.pose.hands = hands; a.stack = 3;
  const ch = pulse(t, 53.1, 53.3, 53.7, 53.9); a.pose.hands[0] = mixP(hands[0], [0.06, -0.6], ch);
  return a;
}
// the baskets and the fruit after the fall (world positions)
const BASKETS = [{ x1: STONE.X - 110, rot1: 0.0 }, { x1: BASKET_ROLL_X, rot1: 1.4, roll: true }, { x1: STONE.X - 230, rot1: -0.3 }];
const FRUIT = [];
for (let i = 0; i < 11; i++) { const x1 = STONE.X - 60 - ((i * 47) % 23) * 13; FRUIT.push({ x1, y1: GY + 6 + ((i * 31) % 7) * 6, d: 0.6 + ((i * 13) % 9) / 10, back: x1 > -900 ? 12.0 + i * 0.6 : 99 }); }
function fallen(ctx, cm, t, list) {
  if (t < 10.65 || t > 19.6) return;
  const [, , z] = K.proj(cm, 0, GY, 1);
  for (const [i, b] of BASKETS.entries()) {
    const u = K.prog(t, 10.65, 11.1 + 0.08 * i), x0 = STONE.X + 30, y0 = GY + 14 - 1.18 * MH;
    const land = b.roll ? b.x1 + 60 : b.x1;
    let X = K.lerp(x0 - 20 * i, land, K.ease.outCubic(u)), Y = K.lerp(y0 - 30 * i, GY + 8, u * u), rot = b.rot1 * u;
    if (b.roll && t > 11.1 + 0.08 * i) { const r = K.ease.outCubic(K.prog(t, 11.2, 12.0)); X = K.lerp(land, b.x1, r); rot = b.rot1; }
    if (i === 1 && t > 16.8) continue;          // he picked it up
    list.push({ Y: GY + 8 + i, f: () => { const [x, y] = K.proj(cm, X, Y, 1); basket(ctx, x, y, 0.26 * MH * z, i === 1 ? 0 : 0.4, rot); } });
  }
  for (const [i, f] of FRUIT.entries()) {
    if (t > f.back) continue;
    const u = K.prog(t, 10.7, 11.3 + 0.3 * f.d), X = K.lerp(STONE.X, f.x1, K.ease.outCubic(u)), hop = Math.sin(Math.PI * Math.min(1, u * 1.4)) * 90 * (1 - u);
    list.push({ Y: f.y1, f: () => { const [x, y] = K.proj(cm, X, f.y1 - hop, 1); pomegranate(ctx, x, y - 9 * z, 9 * z); } });
  }
}
// the two men on the bench who laugh at him
function stateJ(t, who) {
  const j1 = who === 'J1', a = { who, X: j1 ? -1170 : -1065, Y: BENCH.Y + 2, facing: 1, look: LK[who], sc: 1.0 };
  if (t > 20) return null;
  const laugh = io(t, 10.85, 11.1) * (1 - io(t, 15.0, 15.6)), rock = laugh * Math.sin((t - 10.9) * Math.PI * 2 * (j1 ? 2.1 : 2.6));
  let hn = [0.17, -0.3], hf = [0.15, -0.29];
  if (j1) {
    const point = pulse(t, 11.0, 11.3, 13.2, 13.5), beck = pulse(t, 13.6, 13.85, 14.9, 15.2), w = Math.sin((t - 13.6) * 9);
    hn = mixP(hn, [0.34, -0.62], point); hn = mixP(hn, [0.22 + 0.06 * w, -0.66 - 0.04 * w], beck);
    hn = mixP(hn, [0.17, -0.3], io(t, 15.2, 15.6));
  } else {
    const slap = laugh * Math.max(0, Math.sin((t - 11.2) * Math.PI * 2 * 1.4));
    hn = mixP(hn, [0.2, -0.42], slap); hf = mixP(hf, [0.08, -0.66], pulse(t, 11.3, 11.5, 12.8, 13.1));
  }
  const look = j1 ? 0 : -0.05 * io(t, 15.0, 15.6);
  a.pose = K.sitPose({ seat: 0.13, lean: 0.06 + 0.1 * rock - 0.06 * laugh, hands: [hf, hn], headTilt: 0.02 - 0.08 * laugh + 0.04 * rock + look + breathe(t, j1 ? 1 : 2) });
  return a;
}
// the neighbour in the morning
function stateN(t) {
  if (t < 3.5 || t > 9.6) return null;
  const a = { who: 'N1', X: 0, Y: GY - 10, facing: -1, look: LK.N1, sc: 0.98 };
  const k = track(t, [[3.5, HOUSE.door + 224 + 0.62 * MH + 300], [6.0, HOUSE.door + 224 + 0.62 * MH], [7.6, HOUSE.door + 224 + 0.62 * MH], [9.6, HOUSE.door + 224 + 0.62 * MH - 260]]); a.X = k.X;
  if (t < 6.0 || t > 7.6) { a.pose = walkP(k.dist, 0.98); return a; }
  const ch = pulse(t, 6.1, 6.4, 7.0, 7.3);
  a.pose = stand(0.03 + 0.04 * ch, [REST[0], mixP(REST[1], CHEST, ch)], 0.06 * ch); return a;
}
// the date seller behind his stall
function stateS(t) {
  if (t < 19.0 || t > 37) return null;
  const a = { who: 'S', X: -205, Y: FB + 14, facing: -1, look: LK.S, sc: 0.98 };
  const coin = pulse(t, 20.3, 20.5, 20.65, 20.8), give = pulse(t, 21.15, 21.4, 21.55, 21.8);
  a.pose = stand(0.04 + 0.06 * Math.max(coin, give), [REST[0], mixP(mixP(REST[1], [0.32, -0.6], coin), [0.34, -0.62], give)], breathe(t, 5) + 0.05 * coin);
  a.bag = give > 0.05 && t < 21.6;
  return a;
}
// the old man with his staff: buys dates, the purse slips from his sash; the young man brings it back to him
function stateO(t) {
  const a = { who: 'O', X: O_X0, Y: GY + 6, facing: 1, look: LK.O, sc: 0.98 };
  if (t < 19.0 || t > 37.5) return null;
  let hf = REST[0], head = breathe(t, 3);
  const hn = [0.15, -0.53];
  if (t < 22.0) {
    // he takes the purse from his sash, pays, tucks it back loosely, takes his dates
    const take = pulse(t, 19.8, 20.0, 20.1, 20.25), pay = pulse(t, 20.25, 20.45, 20.6, 20.8), back = pulse(t, 20.8, 21.0, 21.05, 21.15), recv = io(t, 21.3, 21.55);
    hf = mixP(hf, [0.06, -0.47], take); hf = mixP(hf, [0.3, -0.6], pay); hf = mixP(hf, [0.06, -0.47], back); hf = mixP(hf, [0.3, -0.62], recv * (1 - io(t, 21.6, 21.9)));
    if (t > 21.6) hf = mixP([0.3, -0.62], [0.12, -0.5], io(t, 21.6, 21.9));
    a.purseHand = (t > 20.0 && t < 21.05);
    a.purseWaist = !a.purseHand;
    a.bag = t > 21.55;
    a.pose = stand(0.04 + 0.06 * Math.max(pay, recv), [hf, hn], head + 0.05 * pay); return a;
  }
  if (t < 29.0) {
    // he walks on slowly, leaning on his staff (the purse falls at 22.6)
    const k = track(t, [[22.0, O_X0], [29.0, O_STOP]]); a.X = k.X;
    a.pose = K.walkPose(k.dist / (MH * 0.98), { lean: 0.08, stride: 0.42, staff: true }); a.pose.hands[0] = [0.12, -0.5];
    a.bag = true; a.purseWaist = t < 22.6;
    return a;
  }
  a.X = O_STOP;
  if (t < 34.0) {
    // a touch on his shoulder: he turns; the purse is held out to him; he pats his sash, takes it, thanks him
    a.facing = turn(t, 29.1, 1, -1, 0.3); a.bag = true;
    const pat = pulse(t, 29.6, 29.8, 30.1, 30.3), patx = 0.02 * Math.sin(t * 24), take = io(t, 30.4, 30.8);
    hf = mixP(REST[0], [0.07 + patx, -0.47], pat); hf = mixP(hf, toLocal(a, HANDOVER[0], HANDOVER[1]), take * (1 - io(t, 31.0, 31.4)));
    if (t > 31.0) hf = mixP(toLocal(a, HANDOVER[0], HANDOVER[1]), [0.08, -0.62], io(t, 31.0, 31.4));
    const sh = pulse(t, 32.2, 32.45, 32.8, 33.0), ch = pulse(t, 33.1, 33.3, 33.6, 33.8);
    hf = mixP(hf, toLocal(a, M_CATCH + 0.02 * MH, GY - 0.8 * MH * MS), sh); hf = mixP(hf, [0.07, -0.64], ch);
    a.purseHand = t > 30.8 && t < 32.1;
    a.pose = stand(0.04 + 0.1 * pat + 0.06 * sh + 0.05 * ch, [hf, hn], head + 0.15 * pat + 0.05 * ch); return a;
  }
  // he goes on his way
  const k = track(t, [[34.0, O_STOP], [37.5, O_STOP - 70 * 3.5]]); a.X = k.X; a.facing = turn(t, 34.0, -1, -1, 0.2);
  a.pose = K.walkPose(k.dist / (MH * 0.98), { lean: 0.08, stride: 0.42, staff: true }); a.pose.hands[0] = [0.12, -0.5]; a.bag = true;
  return a;
}
// the purse lying in the dust (world)
function purseGround(ctx, cm, t) {
  if (t < 22.6 || t > 25.32) return;
  const X0 = O_X0 + O_V * 0.6 + 0.06 * MH * 0.98, Y0 = GY + 6 - 0.47 * MH * 0.98, u = K.prog(t, 22.6, 22.92);
  const X = K.lerp(X0, PURSE_X, u), Y = K.lerp(Y0, GY + 8, u * u) - (t > 22.92 ? 14 * Math.sin(Math.PI * K.prog(t, 22.92, 23.1)) : 0);
  const [x, y, z] = K.proj(cm, X, Y, 1);
  if (u >= 1) { ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), x - 22 * z, y - 4 * z, 44 * z, 10 * z); ctx.restore(); }
  purse(ctx, x, y - 13 * z, 15 * z, 1.4 * u);
  if (t > 22.92 && t < 23.4) K.puff(ctx, x, y - 4 * z, (12 + 30 * K.prog(t, 22.92, 23.4)) * z, '#ecd8b0', 0.45 * (1 - K.prog(t, 22.92, 23.4)), 1, 1);
}
// the men under the tree
const GATH = [
  { who: 'G1', X: 1400, Y: GY + 4, facing: -1, sc: 1.0 },
  { who: 'G2', X: 1300, Y: GY - 34, facing: -1, sc: 0.95 },
  { who: 'G3', X: 1170, Y: GY - 38, facing: 1, sc: 0.95 },
];
function stateG(t, g, i) {
  if (t < 34.0 || t > 52) return null;
  const a = { who: g.who, X: g.X, Y: g.Y, facing: g.facing, look: LK[g.who], sc: g.sc };
  let hf = [0.15, -0.19], hn = [0.17, -0.18], lean = 0.05, head = breathe(t, i + 4);
  // easy talk: open-hand gestures
  const talk = pulse(t, 38.6 + 0.4 * i, 38.9 + 0.4 * i, 39.6 + 0.3 * i, 39.9 + 0.3 * i);
  hn = mixP(hn, [0.3, -0.34 + 0.03 * Math.sin(t * 6 + i)], talk);
  if (g.who === 'G1') {
    // when the man has gone, he leans in, a hand at his mouth, and jerks his thumb over his shoulder after him
    const bb = pulse(t, 40.5, 40.8, 42.2, 42.6), jerk = 0.03 * Math.max(0, Math.sin((t - 40.8) * 7));
    hn = mixP(hn, [0.075, -0.5], bb); hf = mixP(hf, [-0.11 - jerk, -0.44], bb);
    lean += 0.18 * bb; head += 0.1 * bb - 0.1 * pulse(t, 42.6, 42.9, 43.6, 44.0);
  }
  // the passer-by greets them: they answer with a hand on the chest
  const gr = pulse(t, 38.7 + 0.1 * i, 38.9 + 0.1 * i, 39.3, 39.6);
  if (g.who !== 'G1' || t < 40) hn = mixP(hn, [0.07, -0.37], gr * (i === 0 ? 1 : 0.9));
  if (g.who === 'G2') { const li = pulse(t, 40.8, 41.1, 42.2, 42.6); lean += 0.16 * li; head += 0.08 * li; }
  if (g.who === 'G3') { const lg = pulse(t, 41.2, 41.4, 42.1, 42.4); lean += 0.06 * lg * Math.sin(t * 16) + 0.1 * pulse(t, 40.9, 41.2, 42.2, 42.5); hn = mixP(hn, [0.2, -0.33], lg); }
  a.pose = K.sitPose({ lean, hands: [hf, hn], headTilt: head });
  return a;
}
// the man walking past the gathering (the one they speak about)
function stateR(t) {
  // he greets the men in passing (a hand on his chest) and walks on out of sight; only then do they talk about him
  if (t < 36.8 || t > 42.4) return null;
  const k = track(t, [[36.8, 760], [42.4, 760 + 165 * 5.6]]);
  const a = { who: 'R', X: k.X, Y: FB + 12, facing: 1, look: LK.R, sc: 0.9 };
  if (t > 38.6 && t < 39.6) { a.pose = walkP(k.dist, 0.92); a.pose.hands[1] = mixP(a.pose.hands[1], CHEST, pulse(t, 38.6, 38.8, 39.3, 39.6)); return a; }
  a.pose = walkP(k.dist, 0.92); return a;
}
// the man in the side doorway
function crowd(t) {
  // market people (in the time-lapse they hurry past)
  const out = [];
  if (t > 19.0 && t < 23.4) { const k = track(t, [[19.0, 300], [23.4, -700]]); const a = { who: 'W1', X: k.X, Y: FB + 40, facing: -1, look: LK.W1, sc: 0.9 }; a.pose = walkP(k.dist, 0.9); out.push(a); }
  if (t > 46.4 && t < 52.0) {
    const k = track(t, [[46.4, 230], [48.3, 400], [49.3, 400], [52.0, 700]]); const a = { who: 'W2', X: k.X, Y: GY - 4, facing: 1, look: LK.W2, sc: 1.0 };
    const ch = pulse(t, 48.45, 48.65, 49.0, 49.2);
    if (k.moving) a.pose = walkP(k.dist, 1.0); else a.pose = stand(0.02 + 0.04 * ch, [REST[0], mixP(REST[1], CHEST, ch)], 0.06 * ch);
    out.push(a);
  }
  if (t > 34.1 && t < 37.0) for (const [i, lk, X0, v, Y] of [[0, 'W1', -500, 420, FB + 44], [1, 'W2', 1300, -460, FB + 36], [2, 'N1', 200, 380, FB + 52], [3, 'S', 1500, -400, FB + 30]]) {
    const a = { who: lk + i, X: X0 + v * (t - 34.1), Y, facing: Math.sign(v), look: LK[lk], sc: 0.9 }; a.pose = walkP(Math.abs(v * (t - 34.1)), 0.9); out.push(a);
  }
  return out;
}

// ------------------------------------------------------------------ drawing one view of the lane at time t
let t_now = 0;
function renderSet(ctx, t, cm, P, o = {}) {
  sky(ctx, cm, o.lapse ? 34.1 + (t - 34.1) * o.lapse : t, P);
  K.drawLayer(ctx, cm, A.far1, 0); K.drawLayer(ctx, cm, A.far2, 0);
  K.haze(ctx, cm.hy - 120 * cm.z, 160, P.hazeC, P.hazeA);
  K.drawLayer(ctx, cm, A.oasis, 0);
  drawRow(ctx, cm);
  windows(ctx, cm, t, P);
  houseLights(ctx, cm, t, P);
  ground(ctx, cm, P);
  const items = [];
  STALLS.forEach((S, i) => items.push({ Y: FB + 26, f: () => stall(ctx, cm, S, t, i, P) }));
  items.push({ Y: BENCH.Y, f: () => bench(ctx, cm) });
  items.push({ Y: STONE.Y, f: () => stone(ctx, cm) });
  items.push({ Y: TREE.Y, f: () => tree(ctx, cm, t, P) });
  items.push({ Y: MAT.Y - 30, f: () => mat(ctx, cm, P) });
  items.push({ Y: GY + 7, f: () => purseGround(ctx, cm, t) });
  fallen(ctx, cm, t, items);
  const M = stateM(t); M.draw = drawM; items.push(actorItem(ctx, cm, P, M));
  for (const f of [stateP, stateN, stateS, stateO, stateR]) { const a = f(t); if (a) { a.draw = drawProps; items.push(actorItem(ctx, cm, P, a)); } }
  for (const w of ['J1', 'J2']) { const a = stateJ(t, w); if (a) items.push(actorItem(ctx, cm, P, a)); }
  for (const a of crowd(t)) items.push(actorItem(ctx, cm, P, a));
  GATH.forEach((g, i) => { const a = stateG(t, g, i); if (a) items.push(actorItem(ctx, cm, P, a)); });
  items.sort((p, q) => p.Y - q.Y);
  for (const it of items) it.f();
  finish(ctx, cm, t, P, o);
}
function drawM(ctx, cm, a) {
  if (a.carry) { const p = mixP(handScr(a, 0), handScr(a, 1), 0.5); basket(ctx, p[0], p[1] + 0.1 * a.s, 0.24 * a.s, 0, 0); }
  if (a.purse) { const p = handScr(a, 1); purse(ctx, p[0] + a.facing * 0.01 * a.s, p[1] + 0.035 * a.s, 0.042 * a.s, 0); }
}
function drawProps(ctx, cm, a) {
  if (a.stack) { const p = mixP(handScr(a, 0), handScr(a, 1), 0.5); for (let k = 0; k < a.stack; k++) basket(ctx, a.sx + a.facing * 0.03 * a.s, a.sy - 1.0 * a.s - k * 0.11 * a.s, 0.24 * a.s, k === a.stack - 1 ? 1 : 0); void p; }
  if (a.purseWaist) { const s = a.s; purse(ctx, a.sx + a.facing * 0.07 * s, a.sy - 0.45 * s, 0.04 * s, 0.2 * a.facing); }
  if (a.purseHand) { const p = handScr(a, 0); purse(ctx, p[0], p[1] + 0.03 * a.s, 0.042 * a.s, 0); }
  if (a.bag && a.who === 'O') { const p = handScr(a, 0); clothBundle(ctx, p[0], p[1] + 0.05 * a.s, 0.05 * a.s, '#e2d6b8'); }
  if (a.bag && a.who === 'S') { const p = handScr(a, 1); clothBundle(ctx, p[0], p[1] + 0.05 * a.s, 0.05 * a.s, '#e2d6b8'); }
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
  cover: (t) => cam(HANDOVER[0] + 10, 1.95 + 0.03 * t, 1720),
  hook: (t) => cam(kf(t, [[1.0, -1520], [5.0, -1420], [9.6, -1230]]), kf(t, [[1.0, 0.9], [9.6, 1.4]]), kf(t, [[1.0, 1880], [9.6, 1450]])),
  trip: (t) => cam(kf(t, [[9.6, -960], [13.6, -900]]), kf(t, [[9.6, 1.45], [13.6, 1.6]]), 1440),
  decline: (t) => cam(kf(t, [[13.6, -1050], [16.0, -1035]]), kf(t, [[13.6, 2.1], [16.0, 2.2]]), 1430),
  help: (t) => cam(kf(t, [[16.0, -900], [19.6, -880]]), kf(t, [[16.0, 2.05], [19.6, 2.15]]), 1430),
  buy: (t) => cam(kf(t, [[19.6, -320], [22.4, -300]]), kf(t, [[19.6, 2.35], [21.2, 2.5], [22.4, 2.3]]), 1430),
  drop: (t) => cam(PURSE_X + 20 - 240 / 4.4, kf(t, [[22.4, 4.3], [23.5, 4.5]]), 1430),
  find: (t) => cam(kf(t, [[23.5, -560], [25.0, -430], [26.7, -400]]), kf(t, [[23.5, 2.0], [26.7, 2.15]]), 1430),
  chase: (t) => { const m = stateM(t); return cam(m.X + 160, kf(t, [[26.7, 1.75], [28.7, 1.85]]), 1440); },
  give: (t) => cam(kf(t, [[28.7, HANDOVER[0] - 30], [34.1, HANDOVER[0]]]), kf(t, [[28.7, 2.05], [30.2, 2.2], [31.0, 2.5], [32.0, 2.5], [33.0, 2.3], [34.1, 2.25]]), kf(t, [[28.7, 1430], [30.2, 1430], [31.0, 1400], [32.0, 1400], [33.0, 1430]])),
  lapse: (t) => cam(kf(t, [[34.1, 100], [37.0, 900]]), kf(t, [[34.1, 1.15], [37.0, 1.25]]), 1470),
  gather: (t) => cam(kf(t, [[37.0, 1150], [40.0, 1230], [42.2, 1250], [43.6, 1180], [46.4, 1000]]), kf(t, [[37.0, 1.7], [41.5, 1.95], [43.0, 1.9], [46.4, 1.7]]), 1440),
  walk: (t) => cam(kf(t, [[46.4, 720], [48.8, 480], [52.0, 260]]), kf(t, [[46.4, 1.85], [48.8, 2.0], [52.0, 1.9]]), 1430),
  home: (t) => cam(kf(t, [[52.0, -1220], [55.6, -1430], [69.6, -1460]]), kf(t, [[52.0, 1.55], [56.5, 1.35], [69.6, 0.9]]), kf(t, [[52.0, 1440], [56.5, 1440], [69.6, 1560]])),
};
const shot = (k, o, extra) => (ctx, t) => { t_now = t; renderSet(ctx, t, SH[k](t), todAt(t), o); if (extra) extra(ctx, t); };
const SHOTS = [
  [0, (ctx, t) => { const tr = 30.72 + 0.06 * t; t_now = tr; renderSet(ctx, tr, SH.cover(t), todAt(tr)); }, 0],
  [1.0, shot('hook'), 0.8],
  [9.6, shot('trip'), 0.5],
  [13.6, shot('decline'), 0],
  [16.0, shot('help'), 0],
  [19.6, shot('buy'), 0.6],
  [22.4, shot('drop'), 0],
  [23.5, shot('find'), 0],
  [26.7, shot('chase'), 0],
  [28.7, shot('give'), 0],
  [34.1, shot('lapse', { lapse: 6 }), 0.5],
  [37.0, shot('gather'), 0],
  [46.4, shot('walk'), 0],
  [52.0, shot('home', {}, (ctx, t) => birds(ctx, t, 58, 8, 7, 560, 1)), 0.7],
];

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
  if (P.glowA > 0) K.glow(ctx, P.dir > 0 ? W + 260 : -260, cm.hy - 260, 1500, P.glowC, P.glowA, 'lighter', 0.6);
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
// no figure; the three parts build up one under the other
const STACK = { c1: [W / 2, 392], c2: [W / 2, 514], c3: [W / 2, 636] };
function labelAt(key) { return STACK[key] || null; }

export default {
  style: 'story_lane', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 220, bottom: 880 }, hookBias: 0.1,
  endRegion: { top: 240, bottom: 1180 }, endBias: 0.25,
  scrim: 0.36, vignette: 0.5, grain: 0.045,
};
