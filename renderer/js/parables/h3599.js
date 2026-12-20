// h3599 «اليد العليا خير من اليد السفلى، فاليد العليا: هي المنفقة، والسفلى: هي السائلة» (Abdullah ibn Umar; al-Bukhari, Muslim):
// STORY EPISODE for a SAYING (everyday situations, no named people, no claimed historical event). The Prophet ﷺ said it on the
// minbar while mentioning charity, refraining from asking and asking: NOTHING of that place is drawn (no minbar, no pulpit, no
// mosque, nobody facing a front). Built only from the hadith and its HadeethEnc explanation («اليد العليا المنفقة المعطية خير وأحب
// إلى الله من اليد السفلى السائلة»; hints: «فضل البذل والإنفاق في وجوه الخير وذم السؤال»، «الحث على الاستعفاف عن المسألة والاستغناء
// عن الناس»): one day of a woodcutter in an oasis town who earns by his own hands, asks no one, and gives from what he earned.
//   0  cover: at the town gate he stands and lets coins fall from his hand, palm down, into the raised cupped hands of the man who
//      sits by the wall (the giving hand above, the asking hand below); the title over the sky
//   1  hook + narrator line: dawn over the desert; the oasis town far away, its wall and gate among the palms (NO figure)
//   2  «وذكر الصدقة،» the lane inside the gate at dawn: the woodcutter (axe on his shoulder, rope across his chest) walks past
//      the man sitting quietly on his mat by the wall and goes out through the gate
//   3  «والتعفف، والمسألة:» the wadi: dead wood by an acacia; he swings the axe, chips fly, the pile of sticks grows
//   4  close: his two hands pull the rope tight round the bundle of sticks
//   5  travelling: he carries the bundle on his back towards the town, the sun high
//   6  the market: he sets the bundle down by the baker's clay oven; the baker pays him; he looks at the coins in his palm
//   7  «اليد العليا خير من اليد السفلى،» back at the gate: he walks straight to the man by the wall, who raises his cupped hands;
//      he gives; the man lays a hand on his chest
//   8  «فاليد العليا: هي المنفقة،» close: the giving hand above, palm down, the coins falling; «والسفلى: هي السائلة» the camera
//      tilts down to the cupped hand below as the coins land
//   9  golden hour: he walks home along the lane with his axe and goes in at his door; the town at dusk under the hadith page.
// Never the Prophet ﷺ in any form; nothing for Allah; no glow, halo or rays on anyone. The man who asks is drawn with dignity
// (seated on his mat, never mocked). Faceless adult men only; no women, no children. No text here: every string comes from
// render_data.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX, LO, LOX;
const A = {};

// ------------------------------------------------------------------ characters (distinct, consistent looks)
const LK = {
  // the woodcutter: sienna robe, sleeves rolled, cream head-cloth, black beard
  W: { skin: '#b07e58', beard: '#1c140e', robe: '#a0522d', wrap: '#ece2cc', wrapStyle: 'turban', trousers: '#4a3020', rolled: true },
  // the man who asks: grey-blue robe, cream cloak, white head-cloth, grey-brown beard
  Q: { skin: '#c09a7a', beard: '#7a6a5a', robe: '#7e8c9c', robe2: '#d8ccb2', cloak: true, wrap: '#f4eee2', wrapStyle: 'ghutra', trousers: '#4a4e56' },
  // the baker: white robe, apron, cap
  B: { skin: '#c49a76', beard: '#3a2a20', robe: '#ece4d2', apron: '#a8804a', wrap: '#f6f2ea', wrapStyle: 'cap', trousers: '#6a5a44', rolled: true },
  P1: { skin: '#b4865f', beard: '#2a1f18', robe: '#5a6e8a', wrap: '#ece4d0', wrapStyle: 'cap', trousers: '#3a3a40', bundle: '#8a6a4a' },
  P2: { skin: '#c09272', beard: '#4a3a2c', robe: '#6a7a4a', wrap: '#f2ece0', wrapStyle: 'turban', trousers: '#3e4430' },
};
const AXE = '#7a5634', IRON = '#6e737c', ROPE = '#c8a66a', STICK = '#8a6a48';

// ------------------------------------------------------------------ time of day
const BASEP = { top: '#4a7cbc', mid: '#94b8da', low: '#efdcc0', hor: '#f8dcb0', cloudA: 0.7, cw: 0.15,
  grade: '#fff0dc', gradeA: 0.1, rim: '#ffe2b0', rimA: 0.6, key: '#fff2d8', keyA: 0.18, dir: 1, hazeC: '#eadcc4', hazeA: 0.3,
  dust: 0.22, shadowA: 0.42, glowC: '#ffe0a8', glowA: 0.08, shadowL: 1.1, star: 0, win: 0, night: 0 };
const T_ = (o) => ({ ...BASEP, ...o });
const TOD = {
  dawn: T_({ top: '#31427a', mid: '#8682aa', low: '#eeac8c', hor: '#ffcf9c', cloudA: 0.75, cw: 0.85, grade: '#ffd4bc', gradeA: 0.18, rim: '#ffbe8a', rimA: 0.8,
    key: '#ffd6b0', keyA: 0.14, dir: 1, hazeC: '#e6bfae', hazeA: 0.42, dust: 0.12, glowC: '#ffae6c', glowA: 0.24, shadowL: 1.9, shadowA: 0.34 }),
  morning: T_({ dir: 1, glowA: 0.1 }),
  after: T_({ top: '#4676b6', mid: '#8bb0d4', low: '#ecd6b6', hor: '#f8d8a6', cw: 0.3, grade: '#ffe8cc', gradeA: 0.12, rim: '#ffd49a', rimA: 0.62, dir: -1, glowA: 0.1, shadowL: 0.8 }),
  golden: T_({ top: '#465c9a', mid: '#bc98a6', low: '#ffb884', hor: '#ffd49a', cloudA: 0.75, cw: 0.8, grade: '#ffcf9c', gradeA: 0.2, rim: '#ffb46c', rimA: 0.92,
    key: '#ffd6a8', hazeC: '#f2b890', hazeA: 0.45, dust: 0.35, shadowA: 0.36, glowC: '#ffb060', glowA: 0.24, shadowL: 1.8, dir: -1 }),
  sunset: T_({ top: '#2e3a6e', mid: '#8a6a86', low: '#f09a7a', hor: '#ffa868', cloudA: 0.8, cw: 0.95, grade: '#e6a68a', gradeA: 0.3, rim: '#ff9e64', rimA: 0.7,
    key: '#ffb880', keyA: 0.14, hazeC: '#d6a890', hazeA: 0.4, dust: 0.12, shadowA: 0.3, glowC: '#ff9a58', glowA: 0.22, shadowL: 0.9, dir: -1, win: 0.5, night: 0.3 }),
  dusk: T_({ top: '#151d3e', mid: '#3c3c6c', low: '#8c627a', hor: '#c27c6a', cloudA: 0.45, cw: 0.9, grade: '#8a94c4', gradeA: 0.42, rim: '#ffb070', rimA: 0.4,
    key: '#ffc890', keyA: 0.08, hazeC: '#6c6c92', hazeA: 0.35, dust: 0.02, shadowA: 0.24, glowA: 0.06, shadowL: 0.2, dir: -1, star: 0.8, win: 1, night: 1 }),
};
function todAt(t) { return K.palAt(t, [[0, TOD.dawn], [12.0, TOD.dawn], [16.0, TOD.morning], [27.0, TOD.morning], [31.0, TOD.after], [48.5, TOD.after], [51.5, TOD.golden], [55.5, TOD.sunset], [60.0, TOD.dusk]]); }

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
function cam(X, z, sy, Yref = GY) { return { x: X, y: 0, z, hy: sy - Yref * z, cx: W / 2 }; }
function toLocal(a, X, Y) { const s = MH * (a.sc || 1), f = Math.sign(a.facing) || 1; return [((X - a.X) / s) * f, (Y - a.Y) / s]; }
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
function light(P) {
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
// a man: a.pre draws behind the figure (a load on the back), a.draw after it (tools, coins)
function man(ctx, cm, a, P) {
  const [x, y, z] = K.proj(cm, a.X, a.Y, 1), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  a.sx = x; a.sy = y; a.s = s;
  if (x < -s * 1.3 || x > W + s * 1.3 || al <= 0.01) return a;
  if (a.pose.mode === 'stand') castShadow(ctx, x, y, s, P, al);
  if (a.pre) { ctx.save(); ctx.globalAlpha = al; a.pre(ctx, a); ctx.restore(); }
  K.figure(ctx, x, y, s, a.facing, a.pose, a.look, light(P), { shadowA: P.shadowA * al, alpha: al });
  if (a.draw) { ctx.save(); ctx.globalAlpha = al; a.draw(ctx, a); ctx.restore(); }
  return a;
}
function handScr(a, i) { const h = a.pose._hands?.[i] || a.pose.hands[i]; return [a.sx + a.facing * h[0] * a.s, a.sy + h[1] * a.s]; }
const L2S = (a, p) => [a.sx + a.facing * p[0] * a.s, a.sy + p[1] * a.s];
const actorItem = (ctx, cm, P, a) => ({ Y: a.Y, f: () => man(ctx, cm, a, P) });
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
// palms and roofs behind the lane (inside the town)
const OW = 3000, OH = 720;
function paintOasis() {
  const [c, x] = K.mk(OW, OH), base = 640;
  for (let i = 0; i < 70; i++) {
    const u = K.rnd(i, 41) * OW, hh = 160 + K.rnd(i, 42) * 120;
    for (const ox of [0, OW, -OW]) palmShape(x, u + ox, base - 120 - K.rnd(i, 43) * 80, hh, (K.rnd(i, 44) - 0.5) * 40, K.shade('#4e6a3a', (K.rnd(i, 45) - 0.5) * 0.25), '#6a5a44');
  }
  for (let i = 0; i < 60; i++) {
    const u = K.rnd(i, 61) * OW, hh = 200 + K.rnd(i, 62) * 140;
    for (const ox of [0, OW, -OW]) palmShape(x, u + ox, base + 40, hh, (K.rnd(i, 63) - 0.5) * 50, K.shade('#55743e', (K.rnd(i, 64) - 0.5) * 0.25), '#76644a');
  }
  const g = x.createLinearGradient(0, 300, 0, OH); g.addColorStop(0, 'rgba(240,220,190,0)'); g.addColorStop(1, 'rgba(240,220,190,0.25)');
  x.globalCompositeOperation = 'source-atop'; x.fillStyle = g; x.fillRect(0, 0, OW, OH);
  A.oasis = { variants: [c], p: 0.3, x0: -1500, y0: 170 - OH, tile: true };
}
// the town seen from the desert: palms, houses, the wall with its gate tower (a far layer)
const TW = { w: 2600, h: 620, gate: 1300 };
function paintTown() {
  const { w, h } = TW, [c, x] = K.mk(w, h), base = h - 10;
  for (let i = 0; i < 70; i++) { const u = 80 + K.rnd(i, 141) * (w - 160), hh = 170 + K.rnd(i, 142) * 140; palmShape(x, u, base - 150 - K.rnd(i, 143) * 60, hh, (K.rnd(i, 144) - 0.5) * 40, K.shade('#506c3c', (K.rnd(i, 145) - 0.5) * 0.25), '#6a5a44'); }
  for (let i = 0; i < 40; i++) {
    const u = 160 + K.rnd(i, 151) * (w - 320), bw = 50 + K.rnd(i, 152) * 60, bh = 40 + K.rnd(i, 153) * 50, col = ['#d6b48a', '#c8a47a', '#e0c49a', '#bf9a70'][i % 4];
    x.fillStyle = col; x.fillRect(u, base - 150 - bh, bw, bh + 10); x.fillStyle = K.shade(col, -0.2); x.fillRect(u + bw - 10, base - 150 - bh, 10, bh + 10);
  }
  // the wall
  const wy = base - 165, col = '#c69e72';
  x.fillStyle = col; x.fillRect(160, wy, w - 320, 165);
  for (let u = 160; u < w - 170; u += 34) { x.fillStyle = K.shade(col, 0.06); x.fillRect(u, wy - 16, 20, 18); }
  for (let k = 0; k < 140; k++) K.dab(x, 160 + K.rnd(k, 161) * (w - 320), wy + K.rnd(k, 162) * 165, 20 + K.rnd(k, 163) * 50, 3 + K.rnd(k, 164) * 5, 0, K.shade(col, (K.rnd(k, 165) - 0.5) * 0.16), 0.3, k + 900, 3);
  // the gate tower
  const gx = TW.gate;
  x.fillStyle = K.shade(col, 0.04); x.fillRect(gx - 90, wy - 70, 180, 235);
  for (let u = gx - 90; u < gx + 90; u += 34) { x.fillStyle = K.shade(col, 0.1); x.fillRect(u, wy - 86, 20, 18); }
  x.fillStyle = '#3a2818'; x.beginPath(); x.moveTo(gx - 44, base); x.lineTo(gx - 44, base - 80); x.quadraticCurveTo(gx - 44, base - 120, gx, base - 128); x.quadraticCurveTo(gx + 44, base - 120, gx + 44, base - 80); x.lineTo(gx + 44, base); x.closePath(); x.fill();
  for (const s of [-1, 1]) { x.fillStyle = K.shade(col, -0.12); x.fillRect(gx + s * 140 - 30, wy - 30, 60, 195); x.fillStyle = K.shade(col, 0.08); for (let u = 0; u < 3; u++) x.fillRect(gx + s * 140 - 30 + u * 22, wy - 44, 14, 16); }
  x.fillStyle = 'rgba(20,12,6,0.16)'; x.fillRect(160, base - 8, w - 320, 8);
  A.town = { variants: [c], p: 0.2, x0: 140 - TW.gate, y0: 156 - h };
}
function houseBlock(x, x0, bw, bh, col, i, door, win = true) {
  x.fillStyle = col; x.fillRect(x0, -bh, bw, bh);
  for (let k = 0; k < (bw * bh) / 240; k++) K.dab(x, x0 + K.rnd(k + i * 991, 83) * bw, -K.rnd(k + i * 991, 84) * bh, 16 + K.rnd(k, 85) * 50, 3 + K.rnd(k, 86) * 6, (K.rnd(k, 87) - 0.5) * 0.3, K.shade(col, (K.rnd(k + i, 88) - 0.5) * 0.16), 0.3, k + i * 3000, 3);
  x.fillStyle = K.shade(col, 0.1); x.fillRect(x0 - 4, -bh - 12, bw + 8, 14);
  x.fillStyle = '#5a3e26'; for (let u = x0 + 14; u < x0 + bw - 8; u += 34) x.fillRect(u, -bh + 8, 10, 8);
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
function paintEarth(c0 = '#d8bc8e', c1 = '#b4966a', seed = 91) {
  const Hc = 560, [c, x] = K.mk(GW, Hc);
  const g = x.createLinearGradient(0, 0, 0, Hc); g.addColorStop(0, c0); g.addColorStop(1, c1);
  x.fillStyle = g; x.fillRect(0, 0, GW, Hc);
  for (let i = 0; i < 1000; i++) {
    const cx = K.rnd(i, seed) * GW, cy = Math.pow(K.rnd(i, seed + 1), 0.9) * Hc, L = (20 + K.rnd(i, seed + 2) * 70) * (0.6 + cy / 400);
    for (const ox of [-GW, 0, GW]) K.dab(x, cx + ox, cy, L, 3 + cy / 140, 0, K.shade(K.mix(c0, c1, 0.4), (K.rnd(i, seed + 3) - 0.5) * 0.24), 0.25, i + 6100, 3);
  }
  for (let i = 0; i < 300; i++) { const cx = K.rnd(i, seed + 4) * GW, cy = K.rnd(i, seed + 5) * Hc, r = (1.5 + K.rnd(i, seed + 6) * 3) * (0.6 + cy / 300); x.fillStyle = K.rgba('#5a4026', 0.2); x.beginPath(); x.ellipse(cx, cy, r * 1.3, r * 0.6, 0, 0, K.TAU); x.fill(); x.fillStyle = K.shade(K.mix(c0, c1, 0.5), (K.rnd(i, seed + 7) - 0.5) * 0.3); x.beginPath(); x.ellipse(cx, cy - r * 0.2, r * 1.1, r * 0.55, 0, 0, K.TAU); x.fill(); }
  for (let i = 0; i < 60; i++) { const cx = K.rnd(i, seed + 8) * GW, cy = 6 + K.rnd(i, seed + 9) * 30, n = 4; x.strokeStyle = K.shade('#9a8a4a', (K.rnd(i, seed + 10) - 0.5) * 0.3); x.lineWidth = 2; for (let k = 0; k < n; k++) { const a = (k / (n - 1) - 0.5) * 1.2; for (const ox of [-GW, 0, GW]) { x.beginPath(); x.moveTo(cx + ox, cy); x.lineTo(cx + ox + Math.sin(a) * 14, cy - 14 * Math.cos(a)); x.stroke(); } } }
  return c;
}
// an acacia (flat umbrella crown) painted once
function paintAcacia(seed, dead = false) {
  const [c, x] = K.mk(900, 700); x.translate(450, 700);
  x.strokeStyle = dead ? '#8a7a6a' : '#5a4434'; x.lineCap = 'round';
  const br = (x0, y0, a, L, wd, d) => {
    const x1 = x0 + Math.cos(a) * L, y1 = y0 + Math.sin(a) * L;
    x.lineWidth = wd; x.beginPath(); x.moveTo(x0, y0); x.quadraticCurveTo((x0 + x1) / 2 + 14 * Math.sin(a * 3 + seed), (y0 + y1) / 2, x1, y1); x.stroke();
    if (d > 0) { br(x1, y1, a - 0.55 + K.rnd(d * 7 + L, seed) * 0.3, L * 0.72, wd * 0.62, d - 1); br(x1, y1, a + 0.5 + K.rnd(d * 9 + L, seed + 1) * 0.3, L * 0.7, wd * 0.6, d - 1); }
  };
  br(0, 0, -Math.PI / 2 + 0.12, 230, 30, 3);
  if (!dead) {
    for (let i = 0; i < 260; i++) {
      const u = K.rnd(i, seed + 2), cx = (u - 0.5) * 760, cy = -470 - K.rnd(i, seed + 3) * 90 + Math.pow(Math.abs(u - 0.5) * 2, 2) * 70;
      x.fillStyle = K.shade(K.rnd(i, seed + 4) > 0.5 ? '#6e7e4a' : '#5a6a3c', (K.rnd(i, seed + 5) - 0.5) * 0.3);
      x.beginPath(); x.ellipse(cx, cy, 34 + K.rnd(i, seed + 6) * 30, 10 + K.rnd(i, seed + 7) * 8, 0, 0, K.TAU); x.fill();
    }
    for (let i = 0; i < 60; i++) { const u = K.rnd(i, seed + 8), cx = (u - 0.5) * 700; x.fillStyle = K.rgba('#e8f0c8', 0.3); x.beginPath(); x.ellipse(cx, -540 - K.rnd(i, seed + 9) * 30, 22, 5, 0, 0, K.TAU); x.fill(); }
  }
  return c;
}
// the lane inside the town (X -2400 .. 1800): his house, the market, the baker's oven, the wall and the gate
const RW = { X0: -2400, X1: 1800, top: 760 };
const HOUSE = { x0: -1420, x1: -1160, door: -1290, win: -1210 };
const GATE = { X: 1080, w: 176, spring: -196, top: -290, tower: [960, 1200], wall0: 700 };
const WINS = [];
function paintRow() {
  const pad = 20, w = RW.X1 - RW.X0, top = RW.top;
  const [c, x] = K.mk((w + 2 * pad) * PS, (top + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, top * PS);
  const L = (X) => X - RW.X0;
  for (let i = 0; i < 20; i++) palmShape(x, 100 + i * 215 + K.rnd(i, 71) * 90, -160, 380 + K.rnd(i, 72) * 140, (K.rnd(i, 73) - 0.5) * 70, K.shade('#55783c', (K.rnd(i, 74) - 0.5) * 0.2), '#7a6448');
  let X = RW.X0, i = 0;
  const gaps = [[HOUSE.x0 - 6, HOUSE.x1 + 6]];
  while (X < GATE.wall0 - 40) {
    const g = gaps.find(([a, b]) => X >= a && X < b);
    if (g) { X = g[1]; continue; }
    let bw = Math.min(160 + K.rnd(i, 81) * 140, GATE.wall0 - X); const bh = 200 + K.rnd(i, 82) * 130;
    for (const [a] of gaps) if (X < a && X + bw > a) bw = a - X;
    if (bw >= 60) {
      const door = bw > 130 && K.rnd(i, 90) < 0.6 ? L(X) + bw * (0.25 + 0.5 * K.rnd(i, 89)) : null;
      houseBlock(x, L(X), bw, bh, ['#d8b88c', '#cba47c', '#e0c49c', '#c49c72'][i % 4], i, door);
      if (bh > 230) WINS.push([X + bw * 0.66 + 17, FB - bh + 70, K.rnd(i, 91)]);
    }
    X += Math.max(bw, 20) + 6; i++;
  }
  // his house
  houseBlock(x, L(HOUSE.x0), HOUSE.x1 - HOUSE.x0, 260, '#d4b088', 55, L(HOUSE.door), false);
  x.fillStyle = '#3a2618'; x.fillRect(L(HOUSE.win) - 17, -226, 34, 40);
  x.strokeStyle = '#7a5434'; x.lineWidth = 3; for (const q of [-6, 6]) { x.beginPath(); x.moveTo(L(HOUSE.win) + q, -226); x.lineTo(L(HOUSE.win) + q, -186); x.stroke(); }
  // the town wall: crenellated, with the gate tower; the arch is left open (the outside is drawn per frame behind it)
  const wc = '#c69e72', w0 = L(GATE.wall0), w1 = L(RW.X1), wh = 340;
  x.fillStyle = wc; x.fillRect(w0, -wh, w1 - w0, wh);
  x.save(); x.beginPath(); x.rect(w0, -wh, w1 - w0, wh); x.clip();
  for (let k = 0; k < ((w1 - w0) * wh) / 200; k++) K.dab(x, w0 + K.rnd(k, 171) * (w1 - w0), -K.rnd(k, 172) * wh, 18 + K.rnd(k, 173) * 60, 3 + K.rnd(k, 174) * 6, (K.rnd(k, 175) - 0.5) * 0.2, K.shade(wc, (K.rnd(k, 176) - 0.5) * 0.16), 0.3, k + 7000, 3);
  x.strokeStyle = K.rgba('#5a3e26', 0.12); x.lineWidth = 2; for (let y = -44; y > -wh; y -= 44) { x.beginPath(); x.moveTo(w0, y); x.lineTo(w1, y); x.stroke(); }
  x.restore();
  for (let u = w0; u < w1 - 10; u += 56) { x.fillStyle = K.shade(wc, 0.07); x.fillRect(u + 6, -wh - 30, 34, 32); x.fillStyle = K.rgba('#000000', 0.1); x.fillRect(u + 32, -wh - 30, 8, 32); }
  const t0 = L(GATE.tower[0]), t1 = L(GATE.tower[1]), th = 450;
  x.fillStyle = K.shade(wc, 0.04); x.fillRect(t0, -th, t1 - t0, th);
  x.save(); x.beginPath(); x.rect(t0, -th, t1 - t0, th); x.clip();
  for (let k = 0; k < 260; k++) K.dab(x, t0 + K.rnd(k, 181) * (t1 - t0), -K.rnd(k, 182) * th, 18 + K.rnd(k, 183) * 50, 3 + K.rnd(k, 184) * 6, 0, K.shade(wc, (K.rnd(k, 185) - 0.5) * 0.14 + 0.04), 0.3, k + 8000, 3);
  x.restore();
  for (let u = t0; u < t1 - 10; u += 48) { x.fillStyle = K.shade(wc, 0.12); x.fillRect(u + 4, -th - 34, 30, 36); }
  x.fillStyle = K.rgba('#000000', 0.12); x.fillRect(t1 - 16, -th, 16, th);
  // small arrow slits in the tower
  for (const dx of [-70, 70]) { x.fillStyle = '#3a2618'; x.fillRect(L(GATE.X) + dx - 6, -th + 70, 12, 46); }
  // the arch: a frame of darker brick, the open leaves of the gate folded back against the wall
  const gx = L(GATE.X), hw = GATE.w / 2;
  const arch = (k) => { x.beginPath(); x.moveTo(gx - hw - k, 0); x.lineTo(gx - hw - k, GATE.spring); x.quadraticCurveTo(gx - hw - k, GATE.top - k * 0.6 + 20, gx, GATE.top - k); x.quadraticCurveTo(gx + hw + k, GATE.top - k * 0.6 + 20, gx + hw + k, GATE.spring); x.lineTo(gx + hw + k, 0); x.closePath(); };
  arch(22); x.fillStyle = K.shade(wc, -0.16); x.fill();
  for (const s of [-1, 1]) {
    x.fillStyle = '#6a4a2c'; x.beginPath(); x.moveTo(gx + s * (hw + 22), 0); x.lineTo(gx + s * (hw + 22), GATE.spring + 10); x.lineTo(gx + s * (hw + 92), GATE.spring + 30); x.lineTo(gx + s * (hw + 92), 0); x.closePath(); x.fill();
    x.fillStyle = '#3a2618'; for (let r = 0; r < 4; r++) for (let q = 0; q < 2; q++) { x.beginPath(); x.arc(gx + s * (hw + 40 + q * 32), -30 - r * 44, 3.5, 0, K.TAU); x.fill(); }
    x.strokeStyle = K.rgba('#2a1a0e', 0.5); x.lineWidth = 2; x.beginPath(); x.moveTo(gx + s * (hw + 57), -4); x.lineTo(gx + s * (hw + 57), GATE.spring + 22); x.stroke();
  }
  x.globalCompositeOperation = 'destination-out'; arch(0); x.fill(); x.globalCompositeOperation = 'source-over';
  return { c, X0: RW.X0 - pad, Y0: FB - top, w: w + 2 * pad, h: top + 6 };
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
  ctx.drawImage(R.c, (Xa - R.X0) * PS, 0, (Xb - Xa) * PS, R.c.height, sx + (Xa - R.X0) * z, sy, (Xb - Xa) * z, R.h * z);
}
function ground(ctx, cm, c = A.earth, y0 = FB - 4, fill = '#b4966a') {
  K.drawLayer(ctx, cm, { variants: [c], p: 1, x0: -1200, y0, tile: true }, 0);
  const gb = K.proj(cm, 0, y0 + 556, 1)[1];
  if (gb < H) { ctx.fillStyle = fill; ctx.fillRect(0, gb, W, H - gb); }
}
function wallShade(ctx, cm) {
  const yb = K.proj(cm, 0, FB, 1)[1];
  const ao = ctx.createLinearGradient(0, yb - 4, 0, yb + 34 * cm.z); ao.addColorStop(0, K.rgba('#2a1608', 0.3)); ao.addColorStop(1, K.rgba('#2a1608', 0));
  ctx.fillStyle = ao; ctx.fillRect(0, yb - 4, W, 38 * cm.z + 4);
}
// what is seen through the gate's arch: the desert outside under the sky of the hour
function archView(ctx, cm, t, P) {
  const [x0, y0, z] = K.proj(cm, GATE.X - GATE.w / 2 - 4, FB, 1), [x1] = K.proj(cm, GATE.X + GATE.w / 2 + 4, FB, 1), yt = y0 + (GATE.top - 10) * z;
  if (x1 < -20 || x0 > W + 20) return;
  const yh = y0 - 96 * z;
  const g = ctx.createLinearGradient(0, yt, 0, yh); g.addColorStop(0, P.mid); g.addColorStop(0.7, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(x0, yt, x1 - x0, yh - yt + 1);
  const s = ctx.createLinearGradient(0, yh, 0, y0); s.addColorStop(0, K.mix('#e8cc9a', P.hazeC, 0.4)); s.addColorStop(1, K.mix('#d2b07c', P.grade, 0.15));
  ctx.fillStyle = s; ctx.fillRect(x0, yh, x1 - x0, y0 - yh + 2);
  // a far dune line and two small acacias
  ctx.fillStyle = K.mix('#c8a476', P.hazeC, 0.4); ctx.beginPath(); ctx.moveTo(x0, yh + 2); for (let k = 0; k <= 10; k++) ctx.lineTo(K.lerp(x0, x1, k / 10), yh - (8 + 10 * Math.sin(k * 1.3)) * z); ctx.lineTo(x1, yh + 4); ctx.closePath(); ctx.fill();
  for (const [u, sc] of [[0.25, 1], [0.72, 0.7]]) { const ax = K.lerp(x0, x1, u), ay = yh + 6 * z; ctx.save(); ctx.globalAlpha = 0.65; ctx.drawImage(A.acacia[0], ax - 45 * sc * z, ay - 70 * sc * z, 90 * sc * z, 70 * sc * z); ctx.restore(); }
  // the bright opening gives a soft warm spill on the ground in front of it
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.12; ctx.drawImage(K.glowSprite(P.hor), x0 - 60 * z, y0 - 30 * z, x1 - x0 + 120 * z, 120 * z); ctx.restore();
}
function windows(ctx, cm, P) {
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
// his door (opened 0..1) and his window light at dusk
function houseLights(ctx, cm, t, P) {
  const z = cm.z, dOpen = pulse(t, 52.9, 53.3, 54.4, 54.8);
  const [dx, dy] = K.proj(cm, HOUSE.door, FB, 1);
  if (dx > -100 && dx < W + 100 && dOpen > 0.01) {
    ctx.fillStyle = '#24160c'; ctx.beginPath(); ctx.roundRect(dx - 26 * z, dy - 150 * z, 52 * z, 150 * z, [5 * z, 5 * z, 0, 0]); ctx.fill();
    ctx.fillStyle = K.rgba('#ffb860', (0.15 + 0.3 * P.night) * dOpen); ctx.fillRect(dx - 24 * z, dy - 148 * z, 48 * z, 148 * z);
    ctx.fillStyle = '#7a5434'; const lw = 24 * z * (1 - 0.85 * dOpen);
    ctx.fillRect(dx - 26 * z, dy - 150 * z, lw, 150 * z); ctx.fillRect(dx + 26 * z - lw, dy - 150 * z, lw, 150 * z);
  }
  const winOn = 0.9 * io(t, 55.0, 56.0);
  if (winOn > 0.01) {
    const [wx, wy] = K.proj(cm, HOUSE.win, FB - 206, 1);
    ctx.fillStyle = K.rgba('#ffc878', 0.9 * winOn); ctx.fillRect(wx - 15 * z, wy - 18 * z, 30 * z, 36 * z);
    K.glow(ctx, wx, wy, 90 * z, '#ffb860', 0.5 * winOn);
  }
}
// market stalls (striped awnings that stir)
const STALLS = [{ X: -980, c1: '#a83a32', goods: 'dates' }, { X: 120, c1: '#2f5e8a', goods: 'cloth' }, { X: -1900, c1: '#c08a2a', goods: 'fruit' }];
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
  if (S.goods === 'fruit') for (let k = 0; k < 9; k++) { const fx = x + (k - 4) * 20 * z, fy = y - 102 * z - (k % 2) * 10 * z, r = 11 * z; ctx.fillStyle = '#b2302a'; ctx.beginPath(); ctx.arc(fx, fy, r, 0, K.TAU); ctx.fill(); ctx.fillStyle = '#d8584a'; ctx.beginPath(); ctx.arc(fx - r * 0.3, fy - r * 0.3, r * 0.45, 0, K.TAU); ctx.fill(); }
  const top = y - hp, fr = y - hp + 50 * z + flap;
  ctx.save(); ctx.beginPath(); ctx.moveTo(x - w * 0.6, top - 20 * z); ctx.lineTo(x + w * 0.6, top - 20 * z); ctx.lineTo(x + w * 0.66, fr);
  for (let k = 8; k >= 0; k--) { const xx = x - w * 0.66 + (w * 1.32 * k) / 8; ctx.quadraticCurveTo(xx + w * 0.08, fr + 16 * z, xx, fr); }
  ctx.closePath(); ctx.fillStyle = K.mix(S.c1, '#2a2040', P.night * 0.6); ctx.fill(); ctx.clip();
  ctx.fillStyle = K.mix('#f2e8d2', '#4a4860', P.night * 0.6); for (let k = 0; k < 7; k++) { const xx = x - w * 0.66 + k * w * 0.2; ctx.beginPath(); ctx.moveTo(xx, top - 30 * z); ctx.lineTo(xx + w * 0.09, top - 30 * z); ctx.lineTo(xx + w * 0.1, fr + 20 * z); ctx.lineTo(xx + w * 0.01, fr + 20 * z); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = K.rgba('#000000', 0.15); ctx.fillRect(x - w, fr - 6 * z, w * 2, 30 * z);
  ctx.restore();
}
// the baker's clay oven (tannur): a squat dome with a mouth, the fire inside, heat and a thin smoke; round loaves on a tray
const TAN = { X: -660, Y: FB + 36 };
function tannur(ctx, cm, t, P) {
  const [x, y, z] = K.proj(cm, TAN.X, TAN.Y, 1);
  if (x < -300 * z || x > W + 300 * z) return;
  const r = 105 * z, h = 150 * z;
  ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), x - r * 1.4, y - 14 * z, r * 2.8, 28 * z); ctx.restore();
  const g = ctx.createLinearGradient(x - r, 0, x + r, 0); g.addColorStop(0, '#c88a5a'); g.addColorStop(0.6, '#b0764a'); g.addColorStop(1, '#8a5a36');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - r, y); ctx.quadraticCurveTo(x - r * 1.02, y - h * 0.9, x - r * 0.35, y - h); ctx.lineTo(x + r * 0.35, y - h); ctx.quadraticCurveTo(x + r * 1.02, y - h * 0.9, x + r, y); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#5a3a20', 0.35); ctx.lineWidth = 2 * z; for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(x - r * (1 - 0.02 * k), y - h * 0.22 * k); ctx.lineTo(x + r * (1 - 0.02 * k), y - h * 0.22 * k); ctx.stroke(); }
  // the mouth with the fire
  const fl = 0.75 + 0.25 * Math.sin(t * 9) * Math.sin(t * 5.3 + 1);
  ctx.fillStyle = '#2a140a'; ctx.beginPath(); ctx.ellipse(x + r * 0.15, y - h * 0.3, r * 0.34, r * 0.26, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.rgba('#ff8a3a', 0.85 * fl); ctx.beginPath(); ctx.ellipse(x + r * 0.15, y - h * 0.24, r * 0.24, r * 0.15, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.rgba('#ffd070', 0.8 * fl); ctx.beginPath(); ctx.ellipse(x + r * 0.15, y - h * 0.22, r * 0.12, r * 0.07, 0, 0, K.TAU); ctx.fill();
  K.glow(ctx, x + r * 0.15, y - h * 0.26, r * 0.9, '#ff9a48', 0.28 * fl);
  // the top opening and the smoke
  ctx.fillStyle = '#3a2214'; ctx.beginPath(); ctx.ellipse(x, y - h, r * 0.35, r * 0.1, 0, 0, K.TAU); ctx.fill();
  K.emit(t, { rate: 2.2, life: 3.2, seed: 41 }, (k, age, u, rj) => K.puff(ctx, x + (rj(1) - 0.5) * 20 * z + u * 60 * z, y - h - u * 260 * z, (20 + 60 * u) * z, '#d8d0c8', 0.22 * (1 - u) * Math.min(1, age * 3), k));
  // the tray of round loaves on a low stand
  const bx = x - r * 1.55, by = y - 50 * z;
  ctx.fillStyle = '#6a4a2c'; ctx.fillRect(bx - 60 * z, by, 120 * z, 10 * z); ctx.fillRect(bx - 50 * z, by + 10 * z, 8 * z, 40 * z); ctx.fillRect(bx + 42 * z, by + 10 * z, 8 * z, 40 * z);
  for (let k = 0; k < 4; k++) { ctx.fillStyle = K.shade('#d8a860', (k % 2) * 0.08); ctx.beginPath(); ctx.ellipse(bx - 36 * z + k * 24 * z, by - 6 * z - (k % 2) * 6 * z, 22 * z, 8 * z, 0, 0, K.TAU); ctx.fill(); ctx.fillStyle = K.rgba('#8a5a2a', 0.5); ctx.beginPath(); ctx.ellipse(bx - 36 * z + k * 24 * z, by - 8 * z - (k % 2) * 6 * z, 8 * z, 3 * z, 0, 0, K.TAU); ctx.fill(); }
}
// the man's reed mat by the wall
const ASK = { X: 820, Y: FB + 46 };
function askMat(ctx, cm, P) {
  const [m0, my, z] = K.proj(cm, ASK.X - 120, ASK.Y + 6, 1), [m1] = K.proj(cm, ASK.X + 90, ASK.Y + 6, 1);
  if (m1 < -50 || m0 > W + 50) return;
  ctx.fillStyle = K.mix('#b89a62', '#3a3a4a', P.night * 0.7); ctx.beginPath(); ctx.moveTo(m0, my - 14 * z); ctx.lineTo(m1, my - 14 * z); ctx.lineTo(m1 + 10 * z, my + 12 * z); ctx.lineTo(m0 - 10 * z, my + 12 * z); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#6a4a24', 0.35); ctx.lineWidth = Math.max(1, 1.5 * z);
  for (let k = 1; k < 5; k++) { const yy = my - 14 * z + k * 5.2 * z; ctx.beginPath(); ctx.moveTo(m0 - 2 * k * z, yy); ctx.lineTo(m1 + 2 * k * z, yy); ctx.stroke(); }
}

// ------------------------------------------------------------------ props
// a small silver coin (screen px), tilted by `tilt` (0 = seen flat .. 1 = edge-on)
function coin(ctx, x, y, r, tilt = 0.5, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  const ry = r * Math.max(0.18, 1 - tilt);
  ctx.fillStyle = '#8a8478'; ctx.beginPath(); ctx.ellipse(0, r * 0.08, r, ry, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#d8d2c4'; ctx.beginPath(); ctx.ellipse(0, 0, r, ry, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = '#a49c8c'; ctx.lineWidth = Math.max(1, r * 0.12); ctx.beginPath(); ctx.ellipse(0, 0, r * 0.7, ry * 0.7, 0, 0, K.TAU); ctx.stroke();
  ctx.fillStyle = K.rgba('#ffffff', 0.6); ctx.beginPath(); ctx.ellipse(-r * 0.35, -ry * 0.35, r * 0.25, ry * 0.18, -0.4, 0, K.TAU); ctx.fill();
  ctx.restore();
}
// the axe: handle from p0 (grip end) along angle ang, length L (screen px); the iron head at the far end
function axe(ctx, x, y, ang, L, wd, f = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.lineCap = 'round';
  ctx.strokeStyle = AXE; ctx.lineWidth = wd; ctx.beginPath(); ctx.moveTo(-L * 0.08, 0); ctx.lineTo(L, 0); ctx.stroke();
  ctx.strokeStyle = K.shade(AXE, 0.25); ctx.lineWidth = wd * 0.3; ctx.beginPath(); ctx.moveTo(-L * 0.05, -wd * 0.2); ctx.lineTo(L * 0.95, -wd * 0.2); ctx.stroke();
  // head: a blade on one side (f), a short poll on the other
  ctx.fillStyle = IRON; ctx.beginPath();
  ctx.moveTo(L * 0.9, -f * wd * 0.7); ctx.lineTo(L * 0.86, -f * wd * 3.6); ctx.quadraticCurveTo(L * 0.98, -f * wd * 4.4, L * 1.1, -f * wd * 3.9); ctx.lineTo(L * 1.05, -f * wd * 0.7); ctx.lineTo(L * 1.06, f * wd * 1.2); ctx.lineTo(L * 0.9, f * wd * 1.2); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#c8ccd2'; ctx.lineWidth = wd * 0.35; ctx.beginPath(); ctx.moveTo(L * 0.87, -f * wd * 3.7); ctx.quadraticCurveTo(L * 0.98, -f * wd * 4.3, L * 1.09, -f * wd * 3.85); ctx.stroke();
  ctx.restore();
}
// a bundle of sticks (local frame: length along +x from -len/2 to len/2, thickness th), tied with rope bands
function sticks(ctx, len, th, seed, ties = [-0.25, 0.25]) {
  for (let k = 0; k < 11; k++) {
    const oy = (k / 10 - 0.5) * th * 0.9, l = len * (0.86 + 0.14 * K.rnd(k, seed)), ox = (K.rnd(k, seed + 1) - 0.5) * len * 0.08, a = (K.rnd(k, seed + 2) - 0.5) * 0.05;
    ctx.save(); ctx.translate(ox, oy); ctx.rotate(a);
    ctx.strokeStyle = K.shade(STICK, (K.rnd(k, seed + 3) - 0.5) * 0.3); ctx.lineWidth = th * 0.16; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-l / 2, 0); ctx.quadraticCurveTo(0, th * 0.04 * Math.sin(k), l / 2, 0); ctx.stroke();
    ctx.fillStyle = K.shade('#c8a070', -0.05); ctx.beginPath(); ctx.ellipse(l / 2, 0, th * 0.05, th * 0.075, 0, 0, K.TAU); ctx.fill();
    ctx.restore();
  }
  for (const u of ties) {
    ctx.strokeStyle = K.shade(ROPE, -0.25); ctx.lineWidth = th * 0.09; ctx.beginPath(); ctx.moveTo(u * len - th * 0.03, -th * 0.5); ctx.quadraticCurveTo(u * len + th * 0.05, 0, u * len - th * 0.03, th * 0.5); ctx.stroke();
    ctx.strokeStyle = ROPE; ctx.lineWidth = th * 0.05; ctx.beginPath(); ctx.moveTo(u * len - th * 0.03, -th * 0.5); ctx.quadraticCurveTo(u * len + th * 0.05, 0, u * len - th * 0.03, th * 0.5); ctx.stroke();
  }
}

// ------------------------------------------------------------------ the woodcutter (one timeline over all the shots)
const STOP2 = 640, STOP7 = 610, CHOP = { X: 0, P: 1.15, T0: 15.45 }, LOG_X = 0.64 * MH;
const BAK = { X: -440, Y: GY - 18 }, W6 = -260, HAND6 = [(-440 + -260) / 2, GY - 0.6 * MH];
// chop phase -> lift (1 = axe raised overhead, 0 = blade in the log)
function chopU(t) {
  const ph = ((((t - CHOP.T0) / CHOP.P) % 1) + 1) % 1;
  return ph < 0.58 ? io(ph, 0, 0.58) : ph < 0.7 ? 1 - K.ease.inCubic(K.prog(ph, 0.58, 0.7)) : 0;
}
const strikesBy = (t) => t < CHOP.T0 + 0.7 * CHOP.P ? 0 : Math.floor((t - CHOP.T0 - 0.7 * CHOP.P) / CHOP.P) + 1;
function axeOnShoulder(ctx, a) {
  const g = handScr(a, 1), s = a.s, f = a.facing;
  axe(ctx, g[0], g[1], f > 0 ? -Math.PI + 1.05 : -1.05, 0.42 * s, 0.016 * s, f > 0 ? -1 : 1);
}
function ropeAcross(ctx, a) {
  const s = a.s, p = L2S(a, [0.055, -0.5]), q = L2S(a, [-0.03, -0.81]);
  ctx.strokeStyle = K.shade(ROPE, -0.1); ctx.lineWidth = 0.022 * s; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.quadraticCurveTo((p[0] + q[0]) / 2 + a.facing * 0.02 * s, (p[1] + q[1]) / 2, q[0], q[1]); ctx.stroke();
  ctx.strokeStyle = ROPE; ctx.lineWidth = 0.008 * s; ctx.setLineDash([0.012 * s, 0.01 * s]);
  ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.quadraticCurveTo((p[0] + q[0]) / 2 + a.facing * 0.02 * s, (p[1] + q[1]) / 2, q[0], q[1]); ctx.stroke(); ctx.setLineDash([]);
}
// the bundle of sticks on his back (behind the figure), the axe handle tucked into it
function backLoad(ctx, a) {
  const s = a.s, f = a.facing, d = a.loadU || 0, c = L2S(a, mixP([-0.17, -0.74], [-0.44, -0.07], d));
  ctx.save(); ctx.translate(c[0], c[1]); ctx.scale(f, 1); ctx.rotate(-1.15 * (1 - d));
  sticks(ctx, 0.78 * s, 0.2 * s, 7);
  ctx.restore();
}
function strap(ctx, a) {
  const s = a.s, h = handScr(a, 1), q = L2S(a, [-0.02, -0.82]);
  ctx.strokeStyle = ROPE; ctx.lineWidth = 0.014 * s; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(h[0], h[1]); ctx.stroke();
}
// seg: which shot asks ('dawn' | 'chop' | 'carry' | 'market' | 'give' | 'home'), so that a dissolve between two sets never
// shows him twice or makes him jump
function segOf(t) { return t < 15.4 ? 'dawn' : t < 21.2 ? 'chop' : t < 29.0 ? 'carry' : t < 33.8 ? 'market' : t < 45 ? 'give' : 'home'; }
function stateW(t, seg = segOf(t)) {
  const a = { who: 'W', X: 0, Y: GY + 12, facing: 1, look: LK.W, sc: 1.0 };
  const head = breathe(t);
  if (t < 7.0) { a.alpha = 0; a.pose = stand(0, REST, 0); return a; }
  if (seg === 'dawn') {
    // dawn, the lane: he walks past the man sitting by the wall and goes out through the gate with his axe and rope
    a.draw = (c, m) => { ropeAcross(c, m); axeOnShoulder(c, m); };
    const ONSH = [0.1, -0.66];
    const k = track(t, [[7.0, 100], [13.6, 1000]]); a.X = k.X;
    if (t < 13.6) { a.pose = walkP(k.dist); a.pose.hands[1] = mixP(ONSH, [0.11, -0.64], 0.5 + 0.5 * Math.sin(t * 6)); return a; }
    const u = K.prog(t, 13.6, 14.9);
    a.X = K.lerp(1000, GATE.X - 10, u); a.Y = K.lerp(GY + 12, FB + 14, u); a.sc = K.lerp(1, 0.9, u); a.alpha = 1 - K.sstep(0.45, 1, u);
    a.pose = walkP(k.dist + 90 * u); a.pose.hands[1] = ONSH; return a;
  }
  if (seg === 'chop') {
    // the wadi: he chops the dead wood
    a.X = CHOP.X; a.Y = GY + 10;
    const u = chopU(t), hn = mixP([0.31, -0.37], [0.0, -1.03], u), hf = mixP([0.24, -0.4], [-0.03, -1.0], u);
    a.pose = stand(K.lerp(0.3, -0.07, u), [hf, hn], K.lerp(0.22, -0.02, u), [[-0.08, 0, 0], [0.12, 0, 0]]);
    a.draw = (c, m) => {
      const g = handScr(m, 1), lg = L2S(m, [LOG_X, -0.06]);
      const angS = Math.atan2(lg[1] - g[1], lg[0] - g[0]), angR = m.facing > 0 ? -2.25 : -Math.PI + 2.25;
      let d = angR - angS; while (d > Math.PI) d -= K.TAU; while (d < -Math.PI) d += K.TAU;
      axe(c, g[0], g[1], angS + d * u, 0.46 * m.s, 0.017 * m.s, 1);
      ropeAcross(c, m);
    };
    return a;
  }
  if (seg === 'carry') {
    // carrying the bundle on his back towards the town
    const k = track(t, [[24.5, 560], [29.4, -240]]); a.X = k.X; a.facing = -1; a.Y = GY + 10;
    a.pose = walkP(k.dist, 1, 0.1, 0.56); a.pose.hands[1] = [0.07, -0.72 + 0.01 * Math.sin(t * 8)];
    a.pre = backLoad; a.draw = strap; return a;
  }
  if (seg === 'market') {
    // the market: he sets the bundle down by the oven; the baker pays him; he looks at the coins in his palm
    a.facing = -1;
    const k = track(t, [[28.7, 60], [30.5, W6], [33.1, W6], [34.6, W6 + 260]]); a.X = k.X;
    if (t < 30.5) { a.pose = walkP(k.dist, 1, 0.1, 0.56); a.pose.hands[1] = [0.07, -0.72]; a.pre = backLoad; a.draw = strap; return a; }
    if (t < 31.2) {
      const d = io(t, 30.55, 31.1);
      a.loadU = d; a.pre = backLoad;
      a.pose = stand(0.06 + 0.2 * pulse(t, 30.55, 30.85, 30.95, 31.2), [mixP(REST[0], [-0.12, -0.3], d), mixP([0.07, -0.72], [-0.1, -0.26], d)], head + 0.1 * d);
      return a;
    }
    a.ground = true;
    if (t < 33.1) {
      const reach = pulse(t, 31.25, 31.55, 31.75, 32.05), look = io(t, 32.0, 32.3) * (1 - io(t, 32.75, 33.0));
      const recv = toLocal(a, HAND6[0], HAND6[1] + 6);
      a.pose = stand(0.04 + 0.08 * reach + 0.05 * look, [REST[0], mixP(mixP(REST[1], recv, reach), [0.2, -0.56], look)], head + 0.05 * reach + 0.2 * look);
      a.coins = t > 31.6 ? (t < 33.0 ? 3 : 0) : 0;
      a.draw = (c, m) => { if (m.coins) { const h = handScr(m, 1); for (let i = 0; i < 3; i++) coin(c, h[0] + (i - 1) * 0.018 * m.s, h[1] - 0.012 * m.s - (i % 2) * 0.008 * m.s, 0.016 * m.s, 0.6); } };
      return a;
    }
    a.facing = turn(t, 33.1, -1, 1, 0.3);
    a.pose = t < 33.4 ? stand(0.02, REST, head) : walkP(k.dist); return a;
  }
  if (seg === 'give') {
    // back at the gate: to the man by the wall; he gives
    a.facing = 1;
    const k = track(t, [[33.8, 190], [36.4, STOP7]]); a.X = k.X;
    if (t < 36.4) { a.pose = walkP(k.dist); a.pose.hands[0] = mixP(a.pose.hands[0], [0.1, -0.5], 0.7); a.fist = true; }
    else {
      const give = io(t, 36.45, 37.0) * (1 - io(t, 38.7, 39.15)), nod = pulse(t, 39.4, 39.6, 39.85, 40.1);
      const tgt = toLocal(a, ASK.X - 0.28 * MH, ASK.Y - 0.66 * MH);
      a.pose = stand(0.03 + 0.1 * give, [mixP(REST[0], [0.06, -0.5], give), mixP([0.1, -0.5], tgt, give)], head + 0.14 * give + 0.08 * nod);
      a.release = K.prog(t, 37.15, 38.3);
    }
    a.draw = (c, m) => {
      if (t < 37.15) { const h = handScr(m, 1); for (let i = 0; i < 3; i++) coin(c, h[0] + (i - 1) * 0.012 * m.s, h[1] + 0.004 * m.s, 0.014 * m.s, 0.7); }
      else dropCoins(c, m, t);
    };
    return a;
  }
  if (seg !== 'home') { a.alpha = 0; a.pose = stand(0, REST, 0); return a; }
  // golden hour: home along the lane; in at his door
  a.facing = -1; a.Y = GY + 10;
  a.draw = (c, m) => { ropeAcross(c, m); axeOnShoulder(c, m); };
  const k = track(t, [[49.0, -560], [52.9, HOUSE.door + 34]]); a.X = k.X;
  if (t < 52.9) { a.pose = walkP(k.dist); a.pose.hands[1] = [0.1, -0.66]; return a; }
  if (t < 53.5) { a.pose = stand(0.02, [mixP(REST[0], [0.26, -0.62], pulse(t, 52.9, 53.1, 53.25, 53.45)), [0.1, -0.66]], 0.02); return a; }
  const u = K.prog(t, 53.5, 54.3);
  a.X = K.lerp(HOUSE.door + 34, HOUSE.door, u); a.Y = K.lerp(GY + 10, FB + 16, u); a.alpha = 1 - io(t, 53.9, 54.3);
  a.pose = walkP(70 * u); a.pose.hands[1] = [0.1, -0.66];
  return a;
}
// the coins leaving his hand and falling into the cupped hands below (screen space, between his hand and the man's)
function dropCoins(ctx, a, t) {
  const h = handScr(a, 1), q = A.askHands;
  if (!q) return;
  for (let i = 0; i < 3; i++) {
    const u = K.prog(t, 37.15 + i * 0.3, 37.55 + i * 0.3), r = 0.014 * a.s;
    if (u <= 0) { coin(ctx, h[0] + (i - 1) * 0.012 * a.s, h[1] + 0.004 * a.s, r, 0.7); continue; }
    const x = K.lerp(h[0], q[0] + (i - 1) * 0.012 * a.s, u), y = K.lerp(h[1], q[1] - 0.01 * a.s, u * u);
    if (t < 40.6) coin(ctx, x, y, r, 0.4 + 0.4 * Math.sin(u * 7 + i), u * 3);
  }
}
// the man by the wall (seated, facing the lane towards the market)
function stateQ(t) {
  const a = { who: 'Q', X: ASK.X, Y: ASK.Y, facing: -1, look: LK.Q, sc: 0.98 };
  let hf = [0.15, -0.19], hn = [0.17, -0.18], lean = 0.06, head = breathe(t, 1.5);
  if (t > 33 && t < 42) {
    // he raises his cupped hands; receives; brings them to his lap; a hand on his chest (thanks)
    const ask = io(t, 35.4, 35.9) * (1 - io(t, 38.5, 38.9)), ch = pulse(t, 39.0, 39.3, 40.0, 40.4);
    hn = mixP(hn, [0.31, -0.46], ask); hf = mixP(hf, [0.28, -0.45], ask);
    hn = mixP(hn, [0.075, -0.29], ch); lean += 0.07 * ask + 0.06 * ch; head += -0.05 * ask + 0.06 * ch;
    a.cupped = ask;
  }
  a.pose = K.sitPose({ lean, hands: [hf, hn], headTilt: head });
  a.draw = (c, m) => {
    if (m.cupped > 0.5) A.askHands = mixP(handScr(m, 0), handScr(m, 1), 0.5);
    else A.askHands = mixP(handScr(m, 0), handScr(m, 1), 0.5);
    if (t > 37.5 && t < 39.2) { const p = A.askHands; for (let i = 0; i < Math.min(3, Math.floor((t - 37.5) / 0.3) + 1); i++) coin(c, p[0] + (i - 1) * 0.012 * m.s, p[1] - 0.012 * m.s, 0.014 * m.s, 0.75); }
  };
  return a;
}
// the baker
function stateB(t) {
  if (t < 28.0 || t > 35.5) return null;
  const a = { who: 'B', X: BAK.X, Y: BAK.Y, facing: 1, look: LK.B, sc: 1.0 };
  const head = breathe(t, 3);
  if (t < 30.4) {
    // he slaps the round loaves onto the oven's hot wall (his back to the lane)
    a.facing = -1;
    const sl = Math.max(0, Math.sin((t - 28.0) * 3.2));
    a.pose = stand(0.12 + 0.1 * sl, [[0.16, -0.52], mixP([0.2, -0.55], [0.36, -0.62], sl)], head + 0.06 * sl);
    return a;
  }
  a.facing = turn(t, 30.4, -1, 1, 0.3);
  const pay = pulse(t, 31.05, 31.35, 31.65, 31.95);
  a.pose = stand(0.03 + 0.1 * pay, [REST[0], mixP([0.08, -0.5], toLocal(a, HAND6[0], HAND6[1] - 6), pay)], head + 0.05 * pay);
  a.draw = (c, m) => { if (t > 30.8 && t < 31.6) { const h = handScr(m, 1); for (let i = 0; i < 3; i++) coin(c, h[0] + (i - 1) * 0.016 * m.s, h[1] - 0.01 * m.s, 0.016 * m.s, 0.6); } };
  return a;
}
// passers-by in the lane
function passers(t) {
  const out = [];
  for (const [lk, t0, t1, X0, v, Y, sc] of [['P1', 28.6, 35.0, -1150, 110, FB + 34, 0.88], ['P2', 48.6, 56.0, -2000, 80, FB + 30, 0.86]]) {
    if (t < t0 || t > t1) continue;
    const d = Math.abs(v) * (t - t0), a = { who: lk, X: X0 + Math.sign(v) * d, Y, facing: Math.sign(v), look: LK[lk], sc };
    a.pose = walkP(d, sc); out.push(a);
  }
  return out;
}

// ------------------------------------------------------------------ the lane at time t
function laneSet(ctx, t, cm, P, o = {}) {
  sky(ctx, cm, t, P);
  K.drawLayer(ctx, cm, A.far1, 0); K.drawLayer(ctx, cm, A.far2, 0);
  K.haze(ctx, cm.hy - 120 * cm.z, 160, P.hazeC, P.hazeA);
  K.drawLayer(ctx, cm, A.oasis, 0);
  archView(ctx, cm, t, P);
  drawRow(ctx, cm);
  windows(ctx, cm, P);
  houseLights(ctx, cm, t, P);
  ground(ctx, cm);
  wallShade(ctx, cm);
  const items = [];
  STALLS.forEach((S, i) => items.push({ Y: FB + 26, f: () => stall(ctx, cm, S, t, i, P) }));
  items.push({ Y: TAN.Y, f: () => tannur(ctx, cm, t, P) });
  items.push({ Y: ASK.Y - 10, f: () => askMat(ctx, cm, P) });
  const Wm = stateW(t, o.seg);
  if (Wm.ground) items.push({ Y: GY + 4, f: () => { const [x, y, z] = K.proj(cm, W6 + 0.44 * MH, GY + 4, 1); ctx.save(); ctx.translate(x, y - 0.05 * MH * z); sticks(ctx, 0.78 * MH * z, 0.2 * MH * z, 7); ctx.restore(); } });
  if (!o.noW) items.push(actorItem(ctx, cm, P, Wm));
  items.push(actorItem(ctx, cm, P, stateQ(t)));
  const B = stateB(t); if (B) items.push(actorItem(ctx, cm, P, B));
  for (const a of passers(t)) items.push(actorItem(ctx, cm, P, a));
  items.sort((p, q) => p.Y - q.Y);
  for (const it of items) it.f();
  finish(ctx, cm, t, P);
}

// ------------------------------------------------------------------ the wadi (outside the town): dead wood among acacias
function desertGround(ctx, cm, P) {
  K.drawLayer(ctx, cm, { variants: [A.desert], p: 1, x0: -1200, y0: 150, tile: true }, 0);
  const gb = K.proj(cm, 0, 150 + 556, 1)[1];
  if (gb < H) { ctx.fillStyle = '#a88a5e'; ctx.fillRect(0, gb, W, H - gb); }
}
const TREES = [[-1500, 168, 0.8, 0], [-420, 186, 1.0, 1], [380, 172, 0.85, 0], [1250, 200, 1.1, 1], [-2300, 180, 0.9, 1], [2100, 190, 0.9, 0]];
const ROCKS = [[-700, GY + 60, 46], [250, GY - 40, 30], [-1100, GY - 30, 38], [900, GY + 80, 56], [-260, GY + 120, 24], [1600, GY - 10, 40], [-1900, GY + 70, 50]];
function rock(ctx, cm, X, Y, r0, P) {
  const [x, y, z] = K.proj(cm, X, Y, 1), r = r0 * z;
  if (x < -150 || x > W + 150) return;
  ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), x - r * 1.5, y - r * 0.25, r * 3, r * 0.5); ctx.restore();
  const g = ctx.createLinearGradient(x - r, y - r, x + r, y); g.addColorStop(0, K.mix('#b8a084', P.grade, 0.1)); g.addColorStop(1, '#7a6650');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - r * 1.2, y); ctx.quadraticCurveTo(x - r * 1.1, y - r * 0.8, x - r * 0.2, y - r * 0.95); ctx.quadraticCurveTo(x + r * 0.9, y - r * 0.9, x + r * 1.15, y); ctx.closePath(); ctx.fill();
}
function tree(ctx, cm, X, Y, sc, i, t, dead = false) {
  const c = dead ? A.acaciaDead : A.acacia[i % 2], [x, y, z] = K.proj(cm, X, Y, 1), w = c.width * sc * z * 0.55, h = c.height * sc * z * 0.55;
  if (x + w < -40 || x - w > W + 40) return;
  ctx.save(); ctx.globalAlpha = 0.28; ctx.drawImage(K.glowSprite('#1a0e06'), x - w * 0.45, y - 16 * z, w * 0.9, 40 * z); ctx.restore();
  ctx.save(); ctx.translate(x, y); ctx.rotate(0.005 * Math.sin(t * 0.8 + i)); ctx.drawImage(c, -w / 2, -h, w, h); ctx.restore();
}
// the fallen dead trunk he cuts, the chips at each blow, the pile of cut sticks behind him
function logAndPile(ctx, cm, t, items) {
  const n = Math.min(6, 2 + strikesBy(t));
  items.push({ Y: GY - 6, f: () => {
    const [x, y, z] = K.proj(cm, CHOP.X - 150, GY - 6, 1);
    for (let k = 0; k < n; k++) { ctx.save(); ctx.translate(x + (k % 3) * 22 * z, y - 10 * z - Math.floor(k / 3) * 14 * z - (k % 2) * 6 * z); ctx.rotate(-0.06 + 0.04 * (k % 3)); sticks(ctx, 170 * z, 26 * z, 30 + k, []); ctx.restore(); }
  } });
  items.push({ Y: GY + 14, f: () => {
    const [x0, y, z] = K.proj(cm, CHOP.X + LOG_X - 40, GY + 14, 1), [x1] = K.proj(cm, CHOP.X + LOG_X + 300, GY + 14, 1), th = 30 * z;
    ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), x0 - 20 * z, y - 10 * z, x1 - x0 + 40 * z, 20 * z); ctx.restore();
    ctx.strokeStyle = '#8a7a66'; ctx.lineWidth = th; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y - th * 0.5); ctx.lineTo(x1, y - th * 0.6); ctx.stroke();
    ctx.strokeStyle = '#a8987e'; ctx.lineWidth = th * 0.3; ctx.beginPath(); ctx.moveTo(x0 + 6 * z, y - th * 0.78); ctx.lineTo(x1, y - th * 0.85); ctx.stroke();
    ctx.lineWidth = th * 0.3; ctx.strokeStyle = '#8a7a66'; for (const [u, a, L] of [[0.55, -0.9, 90], [0.8, -0.6, 70], [0.35, -1.3, 60]]) { const bx = K.lerp(x0, x1, u), by = y - th * 0.6; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + Math.cos(a) * L * z, by + Math.sin(a) * L * z); ctx.stroke(); }
    // the notch where the blade bites, the chips
    ctx.fillStyle = '#d8c09a'; ctx.beginPath(); ctx.ellipse(x0 + 34 * z, y - th * 0.55, 7 * z, th * 0.42, 0, 0, K.TAU); ctx.fill();
    if (t > 15 && t < 21.6) for (let s = Math.max(0, strikesBy(t) - 1); s <= strikesBy(t); s++) {
      const ts = CHOP.T0 + 0.7 * CHOP.P + (s - 1) * CHOP.P, age = t - ts;
      if (s < 1 || age < 0 || age > 0.6) continue;
      for (let k = 0; k < 9; k++) { const ang = -Math.PI / 2 + (K.rnd(k + s * 13, 71) - 0.4) * 2.0, v = (120 + K.rnd(k, 72) * 200) * z; ctx.fillStyle = K.rgba(k % 2 ? '#e8d2a8' : '#c8a878', 1 - age / 0.6); ctx.save(); ctx.translate(x0 + 34 * z + Math.cos(ang) * v * age, y - th * 0.6 + Math.sin(ang) * v * age + 500 * z * age * age); ctx.rotate(age * 12 + k); ctx.fillRect(-5 * z, -2 * z, 10 * z, 4 * z); ctx.restore(); }
      K.puff(ctx, x0 + 34 * z, y - th * 0.4, (14 + 60 * age) * z, '#e8d8b8', 0.35 * (1 - age / 0.6), s);
    }
  } });
}
function wadiSet(ctx, t, cm, P, o = {}) {
  sky(ctx, cm, t, P);
  K.drawLayer(ctx, cm, A.far1, 0); K.drawLayer(ctx, cm, A.far2, 0);
  K.haze(ctx, cm.hy - 150 * cm.z, 140, P.hazeC, P.hazeA * 0.8);
  { const y0 = K.proj(cm, 0, 80, 0.09)[1], y1 = K.proj(cm, 0, 160, 1)[1], g = ctx.createLinearGradient(0, y0, 0, y1);
    g.addColorStop(0, K.mix('#c8a77c', P.hazeC, 0.45)); g.addColorStop(1, K.mix('#c4a274', P.hazeC, 0.2));
    ctx.fillStyle = g; ctx.fillRect(0, y0, W, y1 - y0); }
  K.drawLayer(ctx, cm, A.town, 0);
  K.haze(ctx, K.proj(cm, 0, 150, 1)[1] - 6, 40, P.hazeC, P.hazeA * 0.5);
  desertGround(ctx, cm, P);
  const items = [];
  for (const [X, Y, sc, i] of TREES) items.push({ Y, f: () => tree(ctx, cm, X, Y, sc, i, t) });
  items.push({ Y: GY - 60, f: () => tree(ctx, cm, CHOP.X + 360, GY - 60, 0.9, 0, t, true) });
  for (const [X, Y, r] of ROCKS) items.push({ Y, f: () => rock(ctx, cm, X, Y, r, P) });
  if (o.chop) logAndPile(ctx, cm, t, items);
  if (o.who) { const a = stateW(t, o.who); if (a) items.push(actorItem(ctx, cm, P, a)); }
  items.sort((p, q) => p.Y - q.Y);
  for (const it of items) it.f();
  finish(ctx, cm, t, P);
  if (o.birds) birds(ctx, t, o.birds[0], o.birds[1], 6, o.birds[2], -1, 0.9);
}

// ------------------------------------------------------------------ close-ups: big hands
// a man's hand, large. Local frame: wrist at (0,0), the hand points along +x (length ~1 = wrist to fingertip), +y = his thumb side
// flipped by `side`. mode 'back' (back of the hand seen from above, fingers spread by `open`), 'palm' (palm up, cupped by `cup`),
// 'grip' (a fist round a rope that runs across it)
function bigHand(ctx, x, y, s, rot, mode, skin, o = {}) {
  const side = o.side ?? 1, line = K.shade(skin, -0.42), lit = K.shade(skin, 0.12), dark = K.shade(skin, -0.12), palmC = K.mix(skin, '#f2c8b0', 0.35);
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s * side);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const op = o.open ?? 0, cup = o.cup ?? 0;
  const fy = [-0.14, -0.045, 0.05, 0.14], fl = [0.36, 0.42, 0.4, 0.32];
  const finger = (f) => {
    if (mode === 'grip') {
      const y0 = fy[f] * 0.95;
      ctx.fillStyle = line; ctx.beginPath(); ctx.ellipse(0.56, y0, 0.1, 0.052, 0, 0, K.TAU); ctx.fill();
      ctx.fillStyle = f % 2 ? skin : lit; ctx.beginPath(); ctx.ellipse(0.555, y0, 0.088, 0.042, 0, 0, K.TAU); ctx.fill();
      ctx.strokeStyle = K.rgba(line, 0.5); ctx.lineWidth = 0.008; ctx.beginPath(); ctx.arc(0.53, y0, 0.03, -1.2, 1.2); ctx.stroke();
      return;
    }
    const a = (f - 1.5) * (0.05 + 0.15 * op), L = fl[f] * (mode === 'palm' ? 1 - 0.3 * cup : 1 - 0.12 * (1 - op));
    const x0 = 0.46, y0 = fy[f] * 0.95, mx = x0 + Math.cos(a) * L * 0.55, my = y0 + Math.sin(a) * L * 0.55 + (mode === 'palm' ? -0.0 : 0);
    const ex = x0 + Math.cos(a) * L, ey = y0 + Math.sin(a) * L;
    ctx.strokeStyle = line; ctx.lineWidth = 0.112; ctx.beginPath(); ctx.moveTo(x0 - 0.04, y0); ctx.quadraticCurveTo(mx, my, ex, ey); ctx.stroke();
    ctx.strokeStyle = mode === 'palm' ? K.shade(palmC, -0.04 * f) : K.shade(skin, 0.06 - f * 0.03); ctx.lineWidth = 0.094; ctx.beginPath(); ctx.moveTo(x0 - 0.04, y0); ctx.quadraticCurveTo(mx, my, ex, ey); ctx.stroke();
    if (mode === 'back') {
      ctx.fillStyle = K.rgba('#f6e2d0', 0.55); ctx.beginPath(); ctx.ellipse(ex - Math.cos(a) * 0.035, ey - Math.sin(a) * 0.035, 0.024, 0.017, a, 0, K.TAU); ctx.fill();
      ctx.strokeStyle = K.rgba(line, 0.45); ctx.lineWidth = 0.006; ctx.beginPath(); ctx.arc(x0 + Math.cos(a) * L * 0.45, y0 + Math.sin(a) * L * 0.45, 0.022, a - 1.3, a + 1.3); ctx.stroke();
    } else {
      // finger creases across the palm side; the cupped tips catch the light
      ctx.strokeStyle = K.rgba(line, 0.35); ctx.lineWidth = 0.006;
      for (const u of [0.35, 0.68]) { const cx = x0 + Math.cos(a) * L * u, cy = y0 + Math.sin(a) * L * u; ctx.beginPath(); ctx.moveTo(cx - Math.sin(a) * 0.03, cy + Math.cos(a) * 0.03); ctx.lineTo(cx + Math.sin(a) * 0.03, cy - Math.cos(a) * 0.03); ctx.stroke(); }
      if (cup > 0.2) { ctx.fillStyle = K.rgba(lit, 0.8); ctx.beginPath(); ctx.ellipse(ex, ey, 0.03, 0.036, 0, 0, K.TAU); ctx.fill(); }
    }
  };
  // thumb (on the +y side)
  const thumb = () => {
    const tx0 = 0.12, ty0 = 0.15, a = mode === 'grip' ? -0.2 : 0.55 - 0.35 * op, L = mode === 'grip' ? 0.3 : 0.32;
    const ex = tx0 + Math.cos(a) * L, ey = ty0 + Math.sin(a) * L;
    ctx.strokeStyle = line; ctx.lineWidth = 0.11; ctx.beginPath(); ctx.moveTo(tx0, ty0); ctx.quadraticCurveTo(tx0 + Math.cos(a) * L * 0.5, ty0 + Math.sin(a) * L * 0.5 + 0.03, ex, ey); ctx.stroke();
    ctx.strokeStyle = mode === 'palm' ? palmC : dark; ctx.lineWidth = 0.09; ctx.beginPath(); ctx.moveTo(tx0, ty0); ctx.quadraticCurveTo(tx0 + Math.cos(a) * L * 0.5, ty0 + Math.sin(a) * L * 0.5 + 0.03, ex, ey); ctx.stroke();
    if (mode === 'back' || mode === 'grip') { ctx.fillStyle = K.rgba('#f6e2d0', 0.5); ctx.beginPath(); ctx.ellipse(ex - Math.cos(a) * 0.03, ey - Math.sin(a) * 0.03, 0.026, 0.018, a, 0, K.TAU); ctx.fill(); }
  };
  if (mode === 'palm') thumb();
  for (let f = 3; f >= 0; f--) if (mode !== 'grip') finger(f);
  // the palm / back of the hand
  const g = ctx.createLinearGradient(0, -0.2, 0, 0.2);
  if (mode === 'palm') { g.addColorStop(0, K.shade(palmC, 0.08)); g.addColorStop(1, K.shade(palmC, -0.1)); } else { g.addColorStop(0, lit); g.addColorStop(1, dark); }
  ctx.fillStyle = g; ctx.strokeStyle = line; ctx.lineWidth = 0.012;
  ctx.beginPath(); ctx.moveTo(-0.02, -0.14); ctx.quadraticCurveTo(0.22, -0.21, 0.47, -0.19); ctx.quadraticCurveTo(0.53, 0, 0.47, 0.19); ctx.quadraticCurveTo(0.22, 0.22, -0.02, 0.15); ctx.quadraticCurveTo(-0.05, 0, -0.02, -0.14); ctx.closePath(); ctx.fill(); ctx.stroke();
  if (mode === 'palm') {
    // the hollow of the cupped palm and its lines
    const hg = ctx.createRadialGradient(0.26, 0.0, 0.01, 0.26, 0.0, 0.2); hg.addColorStop(0, K.rgba(K.shade(palmC, -0.22), 0.5 * cup + 0.15)); hg.addColorStop(1, K.rgba(K.shade(palmC, -0.22), 0));
    ctx.fillStyle = hg; ctx.beginPath(); ctx.ellipse(0.26, 0, 0.22, 0.18, 0, 0, K.TAU); ctx.fill();
    ctx.strokeStyle = K.rgba(line, 0.38); ctx.lineWidth = 0.008;
    ctx.beginPath(); ctx.moveTo(0.42, -0.12); ctx.quadraticCurveTo(0.28, -0.04, 0.12, -0.1); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0.44, -0.02); ctx.quadraticCurveTo(0.3, 0.04, 0.16, 0.0); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0.2, 0.15); ctx.quadraticCurveTo(0.1, 0.04, 0.1, -0.08); ctx.stroke();
  } else {
    ctx.strokeStyle = K.rgba(line, 0.3); ctx.lineWidth = 0.008;
    for (const yy of [-0.12, -0.04, 0.05, 0.13]) { ctx.beginPath(); ctx.moveTo(0.1, yy * 0.7); ctx.lineTo(0.42, yy); ctx.stroke(); }
    ctx.fillStyle = K.rgba(line, 0.25); for (const yy of [-0.14, -0.045, 0.05, 0.14]) { ctx.beginPath(); ctx.ellipse(0.46, yy, 0.022, 0.016, 0, 0, K.TAU); ctx.fill(); }
  }
  if (mode === 'grip') for (let f = 0; f < 4; f++) finger(f);
  if (mode !== 'palm') thumb();
  ctx.restore();
}
// the forearm from the wrist (x, y) back along angle `ang` to beyond the frame; a rolled sleeve (cuff) or a full sleeve
function forearm(ctx, x, y, s, ang, skin, sleeve, rolled = true) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  const line = K.shade(skin, -0.42);
  if (rolled) {
    ctx.fillStyle = skin; ctx.strokeStyle = line; ctx.lineWidth = 0.012;
    ctx.beginPath(); ctx.moveTo(0.02, -0.13); ctx.quadraticCurveTo(-0.6, -0.2, -1.1, -0.2); ctx.lineTo(-1.1, 0.2); ctx.quadraticCurveTo(-0.6, 0.2, 0.02, 0.13); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = K.rgba(K.shade(skin, -0.2), 0.4); ctx.beginPath(); ctx.moveTo(-1.1, 0.06); ctx.quadraticCurveTo(-0.5, 0.12, 0.02, 0.08); ctx.lineTo(0.02, 0.13); ctx.quadraticCurveTo(-0.6, 0.2, -1.1, 0.2); ctx.closePath(); ctx.fill();
    // the rolled sleeve
    ctx.fillStyle = sleeve; ctx.beginPath(); ctx.roundRect(-1.4, -0.27, 0.42, 0.54, 0.1); ctx.fill();
    ctx.fillStyle = K.shade(sleeve, 0.15); ctx.beginPath(); ctx.roundRect(-1.02, -0.26, 0.1, 0.52, 0.05); ctx.fill();
    ctx.fillStyle = sleeve; ctx.fillRect(-2.6, -0.3, 1.3, 0.6);
  } else {
    ctx.fillStyle = K.shade(skin, -0.1); ctx.fillRect(-0.12, -0.12, 0.16, 0.24);
    ctx.fillStyle = sleeve; ctx.beginPath(); ctx.moveTo(-0.08, -0.2); ctx.quadraticCurveTo(-1.2, -0.3, -2.6, -0.34); ctx.lineTo(-2.6, 0.34); ctx.quadraticCurveTo(-1.2, 0.3, -0.08, 0.2); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = K.shade(sleeve, -0.3); ctx.lineWidth = 0.03; ctx.beginPath(); ctx.moveTo(-0.1, -0.2); ctx.lineTo(-0.1, 0.2); ctx.stroke();
    ctx.strokeStyle = K.rgba(K.shade(sleeve, -0.35), 0.5); ctx.lineWidth = 0.02; for (const yy of [-0.1, 0.08]) { ctx.beginPath(); ctx.moveTo(-0.3, yy); ctx.quadraticCurveTo(-1.0, yy * 1.3, -1.8, yy * 1.2); ctx.stroke(); }
  }
  ctx.restore();
}
function arm(ctx, x, y, s, rot, mode, look, o = {}) {
  forearm(ctx, x, y, s, rot, look.skin, look.robe, o.rolled ?? !!look.rolled);
  bigHand(ctx, x, y, s, rot, mode, look.skin, o);
}
// a blurred view of a set behind a close-up
function blurBack(ctx, t, f, blur = 16) {
  LOX.setTransform(1, 0, 0, 1, 0, 0); LOX.globalAlpha = 1; LOX.globalCompositeOperation = 'source-over'; LOX.filter = 'none';
  LOX.save(); LOX.scale(0.5, 0.5); f(LOX); LOX.restore();
  ctx.save(); ctx.filter = `blur(${blur}px)`; ctx.drawImage(LO, -40, -40, W + 80, H + 80); ctx.restore();
}
// close: his two hands pull the rope tight round the bundle of sticks (the wadi, blurred, behind)
function tieClose(ctx, t) {
  const P = todAt(t);
  blurBack(ctx, t, (c) => wadiSet(c, t, cam(-80, 1.2, 1700), P));
  const u = K.prog(t, 21.0, 24.6), bob = 4 * Math.sin(t * 2.1);
  ctx.save(); ctx.translate(W / 2, 1120 + bob); ctx.scale(1 + 0.05 * u, 1 + 0.05 * u); ctx.translate(-W / 2, -1120);
  ctx.save(); ctx.globalAlpha = 0.38; ctx.drawImage(K.glowSprite('#1a0e06'), 20, 1250, 1040, 130); ctx.restore();
  // the bundle lying across the frame
  const BY = 1170, BT = 240;
  ctx.save(); ctx.translate(W / 2, BY); ctx.rotate(-0.04); sticks(ctx, 1180, BT, 11, [-0.36, 0.36]); ctx.restore();
  // each pull (2.4 a second) draws the rope ends apart and up: the band round the bundle bites in
  const ph = Math.max(0, Math.sin((t - 21.3) * 2.6)), pull = t < 24.4 ? ph : 0, tight = K.clamp((t - 21.2) / 3.0);
  const kx = W / 2, ky = BY - BT * 0.5 + 6 * tight;
  // the band round the bundle (front side)
  for (const [lw, col] of [[30, K.shade(ROPE, -0.3)], [20, ROPE]]) { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(kx, ky); ctx.quadraticCurveTo(kx + 26 - 14 * tight, BY, kx - 4, BY + BT * 0.5); ctx.stroke(); }
  const fl = [kx - 250 - 50 * pull, ky - 210 - 30 * pull], fr = [kx + 250 + 50 * pull, ky - 200 - 30 * pull];
  for (const [ex, ey] of [fl, fr]) for (const [lw, col] of [[24, K.shade(ROPE, -0.3)], [14, ROPE]]) {
    ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(kx, ky); ctx.quadraticCurveTo((kx + ex) / 2, Math.max(ky, ey) + 30 * (1 - pull), ex, ey); ctx.stroke();
  }
  ctx.fillStyle = K.shade(ROPE, -0.22); ctx.beginPath(); ctx.ellipse(kx, ky, 36 - 6 * tight, 26 - 4 * tight, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.shade(ROPE, -0.45); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(kx - 24, ky - 6); ctx.quadraticCurveTo(kx, ky + 10, kx + 22, ky - 8); ctx.stroke();
  // his forearms come up from the bottom corners; fists round the rope ends
  arm(ctx, fl[0] - 60, fl[1] + 70, 290, -0.86 - 0.08 * pull, 'grip', LK.W, { side: 1 });
  arm(ctx, fr[0] + 60, fr[1] + 70, 290, -2.28 + 0.08 * pull, 'grip', LK.W, { side: -1 });
  // dust shaken off the sticks with each pull
  K.emit(t, { rate: 6, life: 0.9, t0: 21.2, t1: 24.6, seed: 61 }, (k, age, v, rj) => { ctx.fillStyle = K.rgba('#e8d4a8', 0.6 * (1 - v)); ctx.beginPath(); ctx.arc(kx + (rj(1) - 0.5) * 900, BY - 60 + rj(2) * 120 - 60 * v, 3 + rj(3) * 4, 0, K.TAU); ctx.fill(); });
  ctx.restore();
  K.motes(ctx, t, { n: 18, y0: 300, y1: 1600, col: '#ffe8bf', a: 0.25, r: [1.5, 3.5], rise: 10, seed: 33 });
}
// close: the giving hand above, palm down, the coins falling; the camera tilts down to the cupped hand below as they land
function handsClose(ctx, t) {
  const P = todAt(t);
  blurBack(ctx, t, (c) => laneSet(c, 38.6 + (t - 41) * 0.3, cam(ASK.X - 60, 2.6, 1500), P, { noW: true }), 18);
  // a soft darkening so the hands read
  const vg = ctx.createRadialGradient(W / 2, H * 0.5, 200, W / 2, H * 0.5, 1100); vg.addColorStop(0, 'rgba(20,12,8,0)'); vg.addColorStop(1, 'rgba(20,12,8,0.35)');
  ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  const tilt = io(t, 44.7, 45.9), drift = 6 * Math.sin(t * 1.3);
  ctx.save(); ctx.translate(0, -230 * tilt + drift);
  const zoom = 1 + 0.05 * K.prog(t, 40.8, 49.0); ctx.translate(W / 2, 1000); ctx.scale(zoom, zoom); ctx.translate(-W / 2, -1000);
  // the lower hand: palm up, cupped, from the lower right (grey-blue sleeve)
  const LA = -2.72, LS = 330, rise = 34 * io(t, 41.4, 42.4) + 12 * pulse(t, 45.4, 45.7, 45.9, 46.3);
  const lw = [652, 1352 - rise];
  arm(ctx, lw[0], lw[1], LS, LA, 'palm', LK.Q, { side: 1, cup: 0.65 + 0.25 * io(t, 46.4, 47.2), rolled: false });
  const palm = [lw[0] + Math.cos(LA) * 0.27 * LS, lw[1] + Math.sin(LA) * 0.27 * LS];
  // the upper hand: palm down, from the upper left (sienna rolled sleeve); the fingers open to let the coins go
  const UA = 0.36 + 0.05 * io(t, 42.1, 42.9), US = 330, uw = [300 + 8 * io(t, 41.0, 42.0), 690 + 12 * Math.sin(t * 1.1)];
  const open = io(t, 42.1, 42.9);
  arm(ctx, uw[0], uw[1], US, UA, 'back', LK.W, { side: -1, open, rolled: true });
  const tip = [uw[0] + Math.cos(UA) * 0.72 * US, uw[1] + Math.sin(UA) * 0.72 * US];
  // the coins: three held under the fingers, let go one after another; they fall and settle in the palm below
  for (let i = 0; i < 3; i++) {
    const t0 = 42.5 + i * 0.8, u = K.prog(t, t0, t0 + 0.65), sx = tip[0] - 50 + i * 34, sy = tip[1] + 30 + (i % 2) * 8;
    const ex = palm[0] + (i - 1) * 44, ey = palm[1] - 26 - (i % 2) * 12;
    let x = sx, y = sy, tl = 0.55;
    if (u > 0) { x = K.lerp(sx, ex, u); y = K.lerp(sy, ey, u * u); tl = u < 1 ? 0.3 + 0.5 * Math.abs(Math.sin(u * 6 + i)) : 0.74; }
    if (u >= 1) y -= 14 * Math.sin(Math.PI * K.prog(t, t0 + 0.65, t0 + 0.9));
    if (u <= 0 && open < 0.2) continue;
    coin(ctx, x, y, 32, tl, u > 0 && u < 1 ? u * 4 : 0);
  }
  ctx.restore();
  K.motes(ctx, t, { n: 14, y0: 300, y1: 1600, col: '#ffe8bf', a: 0.22, r: [1.5, 3.5], rise: 8, seed: 35 });
}

// ------------------------------------------------------------------ finishing touches
function finish(ctx, cm, t, P) {
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.gradeA; ctx.fillStyle = P.grade; ctx.fillRect(0, 0, W, H); ctx.restore();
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

// ------------------------------------------------------------------ setup
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H); [LO, LOX] = K.mk(W / 2, H / 2);
  A.clouds = paintClouds(); paintFar(); paintOasis(); paintTown();
  A.row = paintRow(); A.earth = paintEarth();
  A.desert = paintEarth('#c8a878', '#a08458', 301);
  A.acacia = [paintAcacia(401), paintAcacia(433)]; A.acaciaDead = paintAcacia(457, true);
}

// ------------------------------------------------------------------ shots
const SH = {
  cover: (t) => cam(ASK.X - 140, 2.25 + 0.02 * t, 1590),
  pano: (t) => cam(kf(t, [[1.0, 700], [7.6, 220]]), kf(t, [[1.0, 0.62], [7.6, 0.8]]), kf(t, [[1.0, 1500], [7.6, 1640]])),
  dawn: (t) => cam(kf(t, [[7.0, 480], [10.2, 640], [13.6, 860], [15.6, 930]]), kf(t, [[7.0, 1.5], [10.4, 1.72], [13.6, 1.65], [15.6, 1.55]]), 1480),
  chop: (t) => cam(kf(t, [[15.0, 150], [21.4, 120]]), kf(t, [[15.0, 1.55], [21.4, 1.85]]), 1460),
  carry: (t) => { const a = stateW(t, 'carry'); return cam(a.X - 150, kf(t, [[24.4, 1.75], [29.4, 1.55]]), 1480); },
  market: (t) => cam(kf(t, [[28.8, -180], [31.4, -390], [34.6, -330]]), kf(t, [[28.8, 1.6], [31.4, 2.0], [32.6, 2.15], [34.6, 1.9]]), 1450),
  give: (t) => cam(kf(t, [[33.6, 420], [36.4, ASK.X - 160], [41.4, ASK.X - 140]]), kf(t, [[33.6, 1.55], [36.4, 1.85], [38.0, 2.15], [41.4, 2.2]]), kf(t, [[33.6, 1470], [38.0, 1500]])),
  home: (t) => cam(kf(t, [[48.8, -700], [53.0, -1180], [56.0, -1230], [68.5, -1050]]), kf(t, [[48.8, 1.6], [54.5, 1.45], [68.5, 0.85]]), kf(t, [[48.8, 1460], [54.5, 1460], [68.5, 1640]])),
};
const lane = (k, o = {}) => (ctx, t) => laneSet(ctx, t, SH[k](t), todAt(t), { seg: k, ...o });
const SHOTS = [
  [0, (ctx, t) => { const tr = 37.75 + 0.1 * t; laneSet(ctx, tr, SH.cover(t), todAt(tr), { seg: 'give' }); }, 0],
  [1.0, (ctx, t) => wadiSet(ctx, t, SH.pano(t), todAt(t), { birds: [2.2, 7, 760] }), 0.8],
  [7.2, lane('dawn'), 0.7],
  [15.4, (ctx, t) => wadiSet(ctx, t, SH.chop(t), todAt(t), { chop: true, who: 'chop' }), 0.6],
  [21.2, tieClose, 0.5],
  [24.9, (ctx, t) => wadiSet(ctx, t, SH.carry(t), todAt(t), { who: 'carry' }), 0.5],
  [29.0, lane('market'), 0.6],
  [33.8, lane('give'), 0.6],
  [41.2, handsClose, 0.6],
  [49.0, lane('home'), 0.8],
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

// ------------------------------------------------------------------ captions: top centre, attached to no figure
const TOPC = [W / 2, 420];
function labelAt(key) { return ['c1', 'c2', 'c3', 'c4', 'c5'].includes(key) ? TOPC : null; }

export default {
  style: 'story_upper_hand', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 900 }, hookBias: 0.08,
  endRegion: { top: 240, bottom: 1180 }, endBias: 0.25,
  scrim: 0.36, vignette: 0.48, grain: 0.045,
};
