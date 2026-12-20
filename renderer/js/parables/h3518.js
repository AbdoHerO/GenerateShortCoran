// h3518 Mu'adh ibn Jabal: «أن رسول ... أخذ بيده، وقال: يا معاذ، والله إني لأحبك، فقال: أوصيك يا معاذ لا تدعن في دبر كل صلاة تقول: اللهم
// أعني على ذكرك وشكرك وحسن عبادتك» (Abu Dawud, an-Nasa'i, Ahmad): STORY EPISODE. Built only from the hadith and its HadeethEnc
// explanation («لا تدعن أن تقول آخر كل صلاة»; hint: «استحباب هذا الدعاء في دبر كل صلاة مفروضة ونافلة»).
// No event is added: nobody is shown being taught.
// THE PROPHET ﷺ IS NEVER SHOWN IN ANY FORM: no figure, hand, silhouette, shadow, empty place or position stands for him. His act
// («أخذ بيده») and his words are captions only, over NEUTRAL eye-level shots with nobody in them (a grove, palm fronds, a water jar
// by a wall); Mu'adh is never shown with an addressee and never with another hand near his.
//   0  cover: Mu'adh kneels on his mat in the palm-trunk mosque after the prayer, the noon light in patches on the floor; the title
//      over the roof
//   1  hook + narrator line: Madinah in the morning: the mountain, the black lava fields, the palm groves, the houses (NO figure)
//   2  a lane between mud walls: Mu'adh (cream robe, indigo cloak, white turban, short black beard) walks along it
//   3  «أخذ بيده،» the palm grove: water runs in a channel between the trunks (nobody)
//   4  «يا معاذ، والله إني لأحبك» close: date clusters and fronds stirring over a mud wall (nobody)
//   5  «أوصيك يا معاذ» close: the clay water jar by the mosque wall, drops falling into the basin; «لا تدعن في دبر كل صلاة تقول:»
//      the camera draws back along the wall to the open doorway of the mosque (nobody)
//   6  «اللهم أعني على ذكرك» inside: the prayer is over, men get up and go out by the door; Mu'adh stays kneeling on his mat;
//      «وشكرك» closer; «وحسن عبادتك» closer still, his hands resting on his knees
//   7  time-lapse in the empty mosque: the light turns from noon to the afternoon, sunset, night and dawn; after each prayer the men
//      go out and Mu'adh is there again, kneeling in his place
//   8  dawn: Mu'adh steps out of the mosque doorway alone and walks away along the wall in the first light; the camera draws back
//      over the wall and the palms under the hadith page.
// Nothing for Allah: no light from the sky onto anyone, no rays, no glow, halo or sparkle around a head (the light is only patches on
// the floor through the palm-frond roof). Men who leave walk towards the door; nobody faces an empty edge as if listening. Faceless
// adult men only; no women, no children. No text here: every string comes from render_data.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX, LO, LOX;
const A = {};

// ------------------------------------------------------------------ characters
const LK = {
  // Mu'adh: cream robe, indigo cloak, white turban, short black beard (one look in every shot)
  M: { skin: '#c49a74', beard: '#161010', robe: '#efe9dc', robe2: '#35597a', cloak: true, wrap: '#faf6ee', wrapStyle: 'turban', trousers: '#8a8272' },
  // men going out after the prayer
  G1: { skin: '#a87a58', beard: '#241a14', robe: '#6a7a5a', wrap: '#ece4d0', wrapStyle: 'cap', trousers: '#3a3e30' },
  G2: { skin: '#c09272', beard: '#6a5a4a', robe: '#8a5a44', wrap: '#f2ece0', wrapStyle: 'turban', trousers: '#4a3428' },
  G3: { skin: '#b4865f', beard: '#2a1f18', robe: '#5a6e8a', robe2: '#d8ccb4', cloak: true, wrap: '#efe8da', wrapStyle: 'ghutra', trousers: '#3a3a40' },
};

// ------------------------------------------------------------------ time of day (exteriors + the hall)
const BASEP = { top: '#4a7cbc', mid: '#94b8da', low: '#efdcc0', hor: '#f8dcb0', cloudA: 0.7, cw: 0.15,
  grade: '#fff0dc', gradeA: 0.1, rim: '#ffe2b0', rimA: 0.6, key: '#fff2d8', keyA: 0.18, dir: 1, hazeC: '#eadcc4', hazeA: 0.3,
  dust: 0.2, shadowA: 0.42, glowC: '#ffe0a8', glowA: 0.08, shadowL: 1.1, star: 0, win: 0, night: 0,
  sunA: 0.0, shift: 0, patchC: '#fff0c8', inC: '#8a7058', inA: 0.32, doorC: '#f6dcb0', doorA: 1, moon: 0 };
const T_ = (o) => ({ ...BASEP, ...o });
const TOD = {
  morning: T_({ sunA: 0.5, shift: 120, dir: 1 }),
  noon: T_({ top: '#3f72b4', mid: '#88b0d8', low: '#ecdcc4', hor: '#f6e0b8', cw: 0.1, gradeA: 0.08, rimA: 0.5, shadowL: 0.5, dir: -1, sunA: 0.95, shift: 0, patchC: '#fff4d4', inA: 0.3 }),
  asr: T_({ top: '#4676b6', mid: '#8bb0d4', low: '#ecd6b6', hor: '#f8d8a6', cw: 0.3, grade: '#ffe8cc', gradeA: 0.13, rim: '#ffd49a', rimA: 0.65, dir: -1, glowA: 0.12, shadowL: 1.3,
    sunA: 0.8, shift: -180, patchC: '#ffe2a8', inA: 0.34 }),
  sunset: T_({ top: '#2e3a6e', mid: '#8a6a86', low: '#f09a7a', hor: '#ffa868', cloudA: 0.8, cw: 0.95, grade: '#e6a68a', gradeA: 0.3, rim: '#ff9e64', rimA: 0.7,
    key: '#ffb880', keyA: 0.14, hazeC: '#d6a890', dust: 0.1, shadowA: 0.3, glowC: '#ff9a58', glowA: 0.22, shadowL: 0.9, dir: -1, win: 0.5, night: 0.3,
    sunA: 0.25, shift: -420, patchC: '#ffb070', inC: '#7a5a50', inA: 0.42, doorC: '#ffb27a' }),
  night: T_({ top: '#0e1430', mid: '#1e2650', low: '#3a3c66', hor: '#4a4a70', cloudA: 0.3, cw: 0.9, grade: '#6a78b0', gradeA: 0.5, rim: '#9aa8e0', rimA: 0.35,
    key: '#a8b4e0', keyA: 0.06, hazeC: '#3a3c60', hazeA: 0.3, dust: 0, shadowA: 0.2, glowA: 0, shadowL: 0.2, dir: 1, star: 1, win: 1, night: 1,
    sunA: 0.0, shift: 200, inC: '#3a3e64', inA: 0.6, doorC: '#4a5280', moon: 0.45, patchC: '#c8d4ff' }),
  dawn: T_({ top: '#31427a', mid: '#8682aa', low: '#eeac8c', hor: '#ffcf9c', cloudA: 0.75, cw: 0.85, grade: '#ffd4bc', gradeA: 0.18, rim: '#ffbe8a', rimA: 0.8,
    key: '#ffd6b0', keyA: 0.14, dir: 1, hazeC: '#e6bfae', hazeA: 0.42, dust: 0.1, glowC: '#ffae6c', glowA: 0.2, shadowL: 1.8, shadowA: 0.34,
    sunA: 0.1, shift: 380, patchC: '#ffc8a0', inC: '#6a5a6a', inA: 0.48, doorC: '#f2b896' }),
};
function todAt(t) {
  return K.palAt(t, [[0, TOD.morning], [20.0, TOD.morning], [24.4, TOD.noon], [35.6, TOD.noon], [37.0, TOD.asr], [38.6, TOD.sunset], [40.0, TOD.night],
    [42.6, TOD.night], [43.6, TOD.dawn], [47.5, TOD.dawn], [54.0, TOD.morning]]);
}

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k) => K.keys(t, k, K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const REST = [[-0.02, -0.5], [0.02, -0.49]];
const breathe = (t, ph = 0) => 0.006 * Math.sin(t * 1.9 + ph);
function cam(X, z, sy, Yref = GY) { return { x: X, y: 0, z, hy: sy - Yref * z, cx: W / 2 }; }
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
function light(P, inside = false) {
  if (inside) return { dir: -1, rim: K.mix(P.doorC, '#ffffff', 0.2), rimA: 0.55 * P.doorA, key: P.doorC, keyA: 0.12, amb: P.night > 0.3 ? '#2a3058' : '#2a2436', ambA: 0.08 + 0.12 * P.night, shadow: '#1e1620', tex: 0.12 };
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
// a man (a.pose2 + a.mixU cross-fade two poses: kneeling <-> standing)
function man(ctx, cm, a, P, inside = false) {
  const [x, y, z] = K.proj(cm, a.X, a.Y, 1), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  a.sx = x; a.sy = y; a.s = s;
  if (x < -s * 1.3 || x > W + s * 1.3 || al <= 0.01) return a;
  const L = light(P, inside), u = a.pose2 ? K.clamp(a.mixU ?? 0) : 0;
  if (!inside && a.pose.mode === 'stand' && u < 0.5) castShadow(ctx, x, y, s, P, al * (1 - u));
  if (u > 0.001 && u < 0.999) {
    K.figure(ctx, x, y, s, a.facing, a.pose, a.look, L, { shadowA: P.shadowA * al * (1 - u), alpha: al * (1 - u) });
    K.figure(ctx, x, y, s, a.facing, a.pose2, a.look, L, { shadowA: P.shadowA * al * u, alpha: al * u });
    a.pose = a.pose2;
  } else {
    if (u >= 0.999) a.pose = a.pose2;
    K.figure(ctx, x, y, s, a.facing, a.pose, a.look, L, { shadowA: (inside ? 0.5 : P.shadowA) * al, alpha: al });
  }
  if (a.draw) { ctx.save(); ctx.globalAlpha = al; a.draw(ctx, a); ctx.restore(); }
  return a;
}
const walkP = (dist, sc = 1, lean = 0.05) => K.walkPose(dist / (MH * sc), { lean });
const stand = (lean, hands, head) => K.standPose({ lean, hands, headTilt: head });

// ------------------------------------------------------------------ painted backdrops (setup)
function paintClouds() {
  const base = K.paintSky({ w: 2160, h: 900, seed: 81, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.2, y1: 0.85, cover: 0.3, col: '#c9cfdc', lit: '#ffffff', litBottom: 0.75, sx: 640, sy: 70, flat: false } });
  return [base, K.tint(base, '#ff9c70', 0.6, { lift: '#ff8a70', liftA: 0.14 })];
}
// the mountain to the north (a long reddish ridge) and the black lava fields
function paintFar() {
  const mt = K.paintRidge({ w: 2600, h: 700, seed: 93, paint: 0.7, stops: [[0, '#a8705a'], [0.5, '#8e5e4a'], [1, '#76503e']], rim: { col: '#ffd8c0', a: 0.35, w: 2 },
    ridge: (x) => 330 - 230 * Math.exp(-(((x / 2600 - 0.5) / 0.22) ** 2)) - 40 * Math.exp(-(((x / 2600 - 0.36) / 0.06) ** 2)) + 18 * Math.sin(x / 70) * K.fbm1(x / 300, 5) });
  A.far1 = { variants: [mt.c], p: 0.04, x0: -1300, y0: -700, tile: true };
  const hr = K.paintRidge({ w: 2800, h: 420, seed: 97, top: 150, amp: 40, cells: 7, oct: 4, paint: 0.8, stops: [[0, '#4a4246'], [0.5, '#3a3438'], [1, '#2e2a2e']], rim: { col: '#b8a8a0', a: 0.3, w: 2 },
    deco: (x, ry) => { for (let i = 0; i < 260; i++) { const cx = K.rnd(i, 98) * 2800, cy = ry(cx) + 10 + K.rnd(i, 99) * 300, r = 6 + K.rnd(i, 100) * 16; x.fillStyle = K.shade('#3a3438', (K.rnd(i, 101) - 0.5) * 0.3); x.beginPath(); x.ellipse(cx, cy, r * 1.4, r * 0.7, 0, 0, K.TAU); x.fill(); } } });
  A.far2 = { variants: [hr.c], p: 0.1, x0: -1400, y0: -330, tile: true };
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
const OW = 3000, OH = 720;
function paintOasis(withHouses) {
  const [c, x] = K.mk(OW, OH), base = 640;
  for (let i = 0; i < 70; i++) {
    const u = K.rnd(i, 41) * OW, hh = 160 + K.rnd(i, 42) * 120;
    for (const ox of [0, OW, -OW]) palmShape(x, u + ox, base - 120 - K.rnd(i, 43) * 80, hh, (K.rnd(i, 44) - 0.5) * 40, K.shade('#4e6a3a', (K.rnd(i, 45) - 0.5) * 0.25), '#6a5a44');
  }
  if (withHouses) for (let i = 0; i < 90; i++) {
    const cl = Math.floor(K.rnd(i, 51) * 6), u = (cl + 0.5) * (OW / 6) + (K.rnd(i, 52) - 0.5) * 380;
    const y = base - 60 - K.rnd(i, 53) * 120, w = 30 + K.rnd(i, 54) * 50, h = 22 + K.rnd(i, 55) * 30, col = ['#d6b48a', '#c8a47a', '#e0c49a', '#bf9a70'][i % 4];
    for (const ox of [0, OW, -OW]) { const X = u + ox; x.fillStyle = K.shade(col, -0.22); x.fillRect(X + w * 0.5, y - h, w * 0.22, h + 3); x.fillStyle = col; x.fillRect(X - w * 0.5, y - h, w, h + 3); x.fillStyle = K.shade(col, 0.12); x.fillRect(X - w * 0.5 - 1, y - h - 3, w + 2, 4); }
  }
  for (let i = 0; i < 60; i++) {
    const u = K.rnd(i, 61) * OW, hh = 200 + K.rnd(i, 62) * 140;
    for (const ox of [0, OW, -OW]) palmShape(x, u + ox, base + 40, hh, (K.rnd(i, 63) - 0.5) * 50, K.shade('#55743e', (K.rnd(i, 64) - 0.5) * 0.25), '#76644a');
  }
  const g = x.createLinearGradient(0, 300, 0, OH); g.addColorStop(0, 'rgba(240,220,190,0)'); g.addColorStop(1, 'rgba(240,220,190,0.25)');
  x.globalCompositeOperation = 'source-atop'; x.fillStyle = g; x.fillRect(0, 0, OW, OH);
  return { variants: [c], p: 0.3, x0: -1500, y0: 170 - OH, tile: true };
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
  return c;
}
// the lane (X -2400 .. 2400): houses along it, palms behind
const RW = { X0: -2400, X1: 2400, top: 760 };
function paintRow() {
  const pad = 20, w = RW.X1 - RW.X0, top = RW.top;
  const [c, x] = K.mk((w + 2 * pad) * PS, (top + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, top * PS);
  const L = (X) => X - RW.X0;
  for (let i = 0; i < 24; i++) palmShape(x, 100 + i * 215 + K.rnd(i, 171) * 90, -160, 380 + K.rnd(i, 172) * 140, (K.rnd(i, 173) - 0.5) * 70, K.shade('#55783c', (K.rnd(i, 174) - 0.5) * 0.2), '#7a6448');
  let X = RW.X0, i = 0;
  while (X < RW.X1 - 40) {
    const bw = Math.min(160 + K.rnd(i, 181) * 160, RW.X1 - X), bh = 190 + K.rnd(i, 182) * 120;
    if (bw >= 60) houseBlock(x, L(X), bw, bh, ['#d8b88c', '#cba47c', '#e0c49c', '#c49c72'][i % 4], i + 100, bw > 140 && K.rnd(i, 190) < 0.6 ? L(X) + bw * (0.3 + 0.4 * K.rnd(i, 189)) : null);
    X += Math.max(bw, 20) + (K.rnd(i, 191) < 0.25 ? 70 : 6); i++;
  }
  return { c, X0: RW.X0 - pad, Y0: FB - top, w: w + 2 * pad, h: top + 6 };
}
// the hall of the mosque: the back wall of plastered mud brick with the doorway (left open: the courtyard is drawn behind it)
const HALL = { X0: -1800, X1: 1800, h: 470, door: -900, dw: 190, dh: 300, wins: [-1350, -420, 520, 1380], wy: 370, ww: 64, wh: 70 };
function paintHall() {
  const pad = 10, w = HALL.X1 - HALL.X0, h = HALL.h;
  const [c, x] = K.mk((w + 2 * pad) * PS, (h + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, h * PS);
  const L = (X) => X - HALL.X0, col = '#c8a478';
  const g = x.createLinearGradient(0, -h, 0, 0); g.addColorStop(0, K.shade(col, -0.42)); g.addColorStop(0.35, K.shade(col, -0.12)); g.addColorStop(0.75, col); g.addColorStop(1, K.shade(col, -0.08));
  x.fillStyle = g; x.fillRect(0, -h, w, h);
  for (let k = 0; k < (w * h) / 220; k++) K.dab(x, K.rnd(k, 211) * w, -K.rnd(k, 212) * h, 18 + K.rnd(k, 213) * 60, 3 + K.rnd(k, 214) * 6, (K.rnd(k, 215) - 0.5) * 0.2, K.shade(col, (K.rnd(k, 216) - 0.5) * 0.18), 0.3, k + 9000, 3);
  x.strokeStyle = K.rgba('#5a3e26', 0.1); x.lineWidth = 2; for (let y = -40; y > -h; y -= 40) { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); }
  // a low plinth along the foot of the wall
  x.fillStyle = K.shade(col, -0.14); x.fillRect(0, -26, w, 26);
  // palm-trunk pilasters set in the wall
  for (let X = HALL.X0 + 150; X < HALL.X1; X += 460) {
    if (Math.abs(X - HALL.door) < 200) continue;
    x.drawImage(A.trunk, L(X) - 22, -h, 44, h);
    x.fillStyle = K.rgba('#1a0e06', 0.25); x.fillRect(L(X) + 22, -h, 14, h);
  }
  // the small high windows with wooden lattices (cut out: the sky of the hour shows behind)
  for (const X of HALL.wins) {
    x.fillStyle = '#5a3e26'; x.fillRect(L(X) - HALL.ww / 2 - 8, -HALL.wy - HALL.wh - 8, HALL.ww + 16, HALL.wh + 16);
    x.globalCompositeOperation = 'destination-out'; x.fillRect(L(X) - HALL.ww / 2, -HALL.wy - HALL.wh, HALL.ww, HALL.wh); x.globalCompositeOperation = 'source-over';
    x.strokeStyle = '#6a4a2c'; x.lineWidth = 4;
    for (let k = -HALL.ww / 2 + 12; k < HALL.ww / 2; k += 13) { x.beginPath(); x.moveTo(L(X) + k, -HALL.wy - HALL.wh); x.lineTo(L(X) + k, -HALL.wy); x.stroke(); }
    for (let k = 12; k < HALL.wh; k += 14) { x.beginPath(); x.moveTo(L(X) - HALL.ww / 2, -HALL.wy - k); x.lineTo(L(X) + HALL.ww / 2, -HALL.wy - k); x.stroke(); }
  }
  // the doorway: a palm-trunk lintel over it
  const dx = L(HALL.door);
  x.fillStyle = '#6a4a2c'; x.fillRect(dx - HALL.dw / 2 - 30, -HALL.dh - 26, HALL.dw + 60, 24);
  x.strokeStyle = K.rgba('#2a1a0e', 0.4); x.lineWidth = 2; for (let u = dx - HALL.dw / 2 - 26; u < dx + HALL.dw / 2 + 28; u += 14) { x.beginPath(); x.moveTo(u, -HALL.dh - 26); x.lineTo(u + 6, -HALL.dh - 2); x.stroke(); }
  x.globalCompositeOperation = 'destination-out'; x.fillRect(dx - HALL.dw / 2, -HALL.dh, HALL.dw, HALL.dh + 2); x.globalCompositeOperation = 'source-over';
  return { c, X0: HALL.X0 - pad, Y0: FB - h, w: w + 2 * pad, h: h + 6 };
}
// the palm-frond roof (seen from below): a tileable band of fronds with a few gaps where the sky shows
const ROOF = { w: 1600, h: 900 };
const GAPS = [];
function paintRoof() {
  const { w, h } = ROOF, [c, x] = K.mk(w, h);
  x.fillStyle = '#4a3a2a'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) {
    const cx = K.rnd(i, 221) * w, cy = K.rnd(i, 222) * h, L = 60 + K.rnd(i, 223) * 140, a = (K.rnd(i, 224) - 0.5) * 0.9 + (i % 2 ? 0.5 : -0.5);
    for (const ox of [-w, 0, w]) K.dab(x, cx + ox, cy, L, 4 + K.rnd(i, 225) * 6, a, K.shade(K.rnd(i, 226) > 0.5 ? '#6a5436' : '#5a4a2e', (K.rnd(i, 227) - 0.5) * 0.4), 0.6, i + 12000, 3);
  }
  // cross beams
  for (let k = 0; k < 6; k++) { const yy = 120 + k * 150; x.fillStyle = '#3a2818'; x.fillRect(0, yy, w, 18); x.fillStyle = K.rgba('#8a6a44', 0.5); x.fillRect(0, yy, w, 4); }
  // the gaps (cut out: the sky behind shows through)
  x.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 9; i++) {
    const gx = (i + 0.3 + 0.4 * K.rnd(i, 231)) * (w / 9), gy = 160 + K.rnd(i, 232) * (h - 260), r = 8 + K.rnd(i, 233) * 12;
    GAPS.push(gx);
    for (const ox of [-w, 0, w]) { x.beginPath(); x.ellipse(gx + ox, gy, r * 1.8, r, (K.rnd(i, 234) - 0.5), 0, K.TAU); x.fill(); }
  }
  x.globalCompositeOperation = 'source-over';
  return c;
}
// a palm trunk (column), painted once: 70 x 1400 (bark rings)
function paintTrunk() {
  const [c, x] = K.mk(70, 1400);
  const g = x.createLinearGradient(0, 0, 70, 0); g.addColorStop(0, '#8a6a4a'); g.addColorStop(0.45, '#7a5a3c'); g.addColorStop(1, '#4e3826');
  x.fillStyle = g; x.fillRect(4, 0, 62, 1400);
  for (let y = 6; y < 1400; y += 16 + (y % 5)) { x.strokeStyle = K.rgba('#2a1a0e', 0.35); x.lineWidth = 3; x.beginPath(); x.moveTo(4, y); x.quadraticCurveTo(35, y + 8, 66, y + 2); x.stroke(); x.strokeStyle = K.rgba('#c8a070', 0.25); x.lineWidth = 2; x.beginPath(); x.moveTo(6, y + 4); x.quadraticCurveTo(35, y + 12, 64, y + 6); x.stroke(); }
  return c;
}
// the mosque from outside: its plain mud wall with the doorway (open) and the water jar on its stand
const OUT = { X0: -1500, X1: 1500, h: 460, door: 0, dw: 190, dh: 300, jar: -300 };
function paintOutWall() {
  const pad = 10, w = OUT.X1 - OUT.X0, h = OUT.h;
  const [c, x] = K.mk((w + 2 * pad) * PS, (h + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, h * PS);
  const L = (X) => X - OUT.X0, col = '#d4b086';
  x.fillStyle = col; x.fillRect(0, -h, w, h);
  for (let k = 0; k < (w * h) / 200; k++) K.dab(x, K.rnd(k, 241) * w, -K.rnd(k, 242) * h, 18 + K.rnd(k, 243) * 60, 3 + K.rnd(k, 244) * 6, (K.rnd(k, 245) - 0.5) * 0.2, K.shade(col, (K.rnd(k, 246) - 0.5) * 0.16), 0.3, k + 13000, 3);
  x.strokeStyle = K.rgba('#5a3e26', 0.12); x.lineWidth = 2; for (let y = -38; y > -h; y -= 38) { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); }
  x.fillStyle = K.shade(col, 0.1); x.fillRect(-4, -h - 12, w + 8, 14);
  // fronds of the roof showing over the wall
  for (let i = 0; i < 160; i++) { const cx = K.rnd(i, 247) * w; K.dab(x, cx, -h - 14 - K.rnd(i, 248) * 16, 50 + K.rnd(i, 249) * 70, 6, (K.rnd(i, 250) - 0.5) * 0.6, K.shade('#6a6a3a', (K.rnd(i, 251) - 0.5) * 0.3), 0.8, i + 14000, 3); }
  const dx = L(OUT.door);
  x.fillStyle = '#6a4a2c'; x.fillRect(dx - OUT.dw / 2 - 30, -OUT.dh - 26, OUT.dw + 60, 24);
  x.fillStyle = K.shade(col, -0.12); x.fillRect(0, -22, w, 22);
  x.globalCompositeOperation = 'destination-out'; x.fillRect(dx - OUT.dw / 2, -OUT.dh, OUT.dw, OUT.dh + 2); x.globalCompositeOperation = 'source-over';
  return { c, X0: OUT.X0 - pad, Y0: FB - h, w: w + 2 * pad, h: h + 6 };
}
// ------------------------------------------------------------------ per-frame pieces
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
function sprite(ctx, cm, S) {
  const z = cm.z, [sx, sy] = K.proj(cm, S.X0, S.Y0, 1);
  const Xa = Math.max(S.X0, cm.x - cm.cx / z - 20), Xb = Math.min(S.X0 + S.w, cm.x + (W - cm.cx) / z + 20);
  if (Xb <= Xa) return;
  ctx.drawImage(S.c, (Xa - S.X0) * PS, 0, (Xb - Xa) * PS, S.c.height, sx + (Xa - S.X0) * z, sy, (Xb - Xa) * z, S.h * z);
}
function ground(ctx, cm, c = A.earth, y0 = FB - 4, fill = '#b4966a') {
  K.drawLayer(ctx, cm, { variants: [c], p: 1, x0: -1200, y0, tile: true }, 0);
  const gb = K.proj(cm, 0, y0 + 556, 1)[1];
  if (gb < H) { ctx.fillStyle = fill; ctx.fillRect(0, gb, W, H - gb); }
}
function wallShade(ctx, cm, a = 0.3) {
  const yb = K.proj(cm, 0, FB, 1)[1];
  const ao = ctx.createLinearGradient(0, yb - 4, 0, yb + 34 * cm.z); ao.addColorStop(0, K.rgba('#2a1608', a)); ao.addColorStop(1, K.rgba('#2a1608', 0));
  ctx.fillStyle = ao; ctx.fillRect(0, yb - 4, W, 38 * cm.z + 4);
}
function finish(ctx, cm, t, P) {
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.gradeA; ctx.fillStyle = P.grade; ctx.fillRect(0, 0, W, H); ctx.restore();
  if (P.glowA > 0) K.glow(ctx, P.dir > 0 ? W + 260 : -260, cm.hy - 260, 1500, P.glowC, P.glowA, 'lighter', 0.6);
  if (P.dust > 0.02) K.motes(ctx, t, { n: 24, y0: 500, y1: 1700, col: '#ffe8bf', a: P.dust, r: [1.2, 3], rise: 8, seed: 97 });
}
function bird(ctx, x, y, s, flap, f = 1, col = '#e8e6e2') {
  ctx.save(); ctx.translate(x, y); ctx.scale(f, 1);
  ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, 0, 9 * s, 4.5 * s, -0.1, 0, K.TAU); ctx.fill();
  ctx.beginPath(); ctx.arc(8 * s, -3 * s, 3.2 * s, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.shade(col, -0.25);
  ctx.beginPath(); ctx.moveTo(-2 * s, -1 * s); ctx.quadraticCurveTo(-6 * s, -14 * s * flap, -14 * s, -16 * s * flap); ctx.quadraticCurveTo(-8 * s, -4 * s, 3 * s, 0); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-8 * s, 0); ctx.lineTo(-15 * s, -2 * s); ctx.lineTo(-15 * s, 2 * s); ctx.closePath(); ctx.fill();
  ctx.restore();
}
function flock(ctx, t, t0, dur, n, y0, dir = -1, sc = 1) {
  if (t < t0 || t > t0 + dur) return;
  for (let i = 0; i < n; i++) {
    const u = (t - t0 - i * 0.14) / dur; if (u < 0) continue;
    const x = dir < 0 ? K.lerp(W + 140, -160, u) - i * 34 * sc : K.lerp(-140, W + 160, u) + i * 34 * sc, y = y0 - 200 * u - 40 * Math.sin(u * 5 + i) + (i % 3) * 30 * sc;
    const f = Math.sin(t * 9 + i * 1.7), w = (13 + (i % 2) * 4) * sc;
    ctx.save(); ctx.strokeStyle = 'rgba(50,46,58,0.75)'; ctx.lineWidth = 2.6 * sc; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - w, y - f * 7 * sc); ctx.quadraticCurveTo(x - w * 0.4, y - 4 - f * 4 * sc, x, y); ctx.quadraticCurveTo(x + w * 0.4, y - 4 - f * 4 * sc, x + w, y - f * 7 * sc); ctx.stroke(); ctx.restore();
  }
}

// ------------------------------------------------------------------ Mu'adh
// seg: the shot asking ('lane' | 'hall' | 'lapse' | 'out')
function stateM(t, seg) {
  const a = { who: 'M', X: 0, Y: GY + 10, facing: 1, look: LK.M, sc: 1.0 };
  const head = breathe(t);
  if (seg === 'lane') {
    const k = track(t, [[5.6, -620], [10.0, 40]]); a.X = k.X;
    a.pose = walkP(k.dist); return a;
  }
  if (seg === 'hall') {
    // kneeling on his mat after the prayer, his hands on his knees, his head a little bowed; very still (a slow breath)
    a.pose = K.kneelPose({ lean: 0.06 + 0.01 * Math.sin(t * 0.9), headTilt: 0.16 + head + 0.03 * pulse(t, 29.3, 29.7, 30.6, 31.0) + 0.03 * pulse(t, 31.9, 32.3, 33.6, 34.0) });
    return a;
  }
  if (seg === 'lapse') {
    // after each prayer of the day he is there again, kneeling in his place (fast-forward: he fades in and out)
    let al = 0;
    for (const [a0, a1] of LAPSE_P) al = Math.max(al, io(t, a0, a0 + 0.35) * (1 - io(t, a1 - 0.35, a1)));
    a.alpha = al;
    a.pose = K.kneelPose({ lean: 0.06, headTilt: 0.16 + head });
    return a;
  }
  // dawn: he steps out of the mosque doorway alone and walks away along the wall
  const T0 = 44.9, V = 112;
  if (t < T0) { a.alpha = 0; a.pose = stand(0, REST, 0); return a; }
  if (t < T0 + 1.2) {
    const u = K.prog(t, T0, T0 + 1.2);
    a.X = OUT.door + 20 * u; a.Y = K.lerp(FB + 12, GY + 10, u); a.sc = K.lerp(0.92, 1, u); a.alpha = K.sstep(0, 0.45, u);
    a.pose = walkP(80 * u); return a;
  }
  const d = V * (t - T0 - 1.2);
  a.X = OUT.door + 20 + d; a.pose = walkP(80 + d);
  return a;
}
// the men who go out after the prayer: [look, t0 (rises), X0, Y, kneeling first?]
const LEAVE = [['G1', 24.4, -190, GY - 50], ['G2', 25.1, -420, GY + 80], ['G3', 25.8, -640, GY - 20]];
function leavers(t) {
  const out = [];
  for (const [lk, t0, X0, Y] of LEAVE) {
    if (t > t0 + 9) continue;
    const a = { who: lk, X: X0, Y, facing: -1, look: LK[lk], sc: 0.96 }, v = 150;
    const d = Math.max(0, t - t0) * v, X = X0 - d;
    a.X = Math.max(X, HALL.door + 40);
    a.pose = walkP(d, 0.96);
    if (X < HALL.door + 40) { const u = K.prog(HALL.door + 40 - X, 0, 120); a.Y = K.lerp(Y, FB + 12, u); a.sc = 0.96 - 0.06 * u; a.alpha = 1 - K.sstep(0.4, 1, u); }
    out.push(a);
  }
  return out;
}
// the time-lapse: after each prayer (afternoon, sunset, night, dawn) the men go out quickly; Mu'adh stays kneeling a while
const LAPSE_P = [[36.0, 37.6], [38.5, 40.0], [40.9, 42.3], [43.0, 44.6]];
function lapseMen(t) {
  const out = [];
  LAPSE_P.forEach(([a0], i) => {
    for (let k = 0; k < 3; k++) {
      const t0 = a0 - 0.1 + k * 0.18, X0 = [-160, -380, -600][(k + i) % 3], Y = [GY - 50, GY + 80, GY - 20][k], v = 420;
      const d = (t - t0) * v; if (d < 0 || d > X0 - HALL.door + 160) continue;
      const a = { who: 'L' + i + k, X: Math.max(X0 - d, HALL.door + 40), Y, facing: -1, look: LK[['G1', 'G2', 'G3'][(k + i) % 3]], sc: 0.96 };
      a.pose = walkP(d, 0.96, 0.08);
      const over = X0 - d < HALL.door + 40 ? K.prog(HALL.door + 40 - (X0 - d), 0, 160) : 0;
      a.alpha = Math.min(K.clamp(d / 120), 1 - over) * 0.85; a.Y = K.lerp(Y, FB + 12, over);
      out.push(a);
    }
  });
  return out;
}

// ------------------------------------------------------------------ the hall (inside the mosque)
const COLS = [[-1150, GY - 90], [-480, GY - 90], [300, GY - 90], [1000, GY - 90], [-780, GY + 210], [640, GY + 230], [1500, GY + 210], [-1650, GY + 220]];
const MATS = [[-360, 380, GY + 14], [-1100, -560, GY - 40], [420, 1300, GY - 50], [-700, -100, GY + 120], [300, 1000, GY + 110]];
function hallSet(ctx, t, cm, P, o = {}) {
  const z = cm.z;
  // the sky behind the roof's gaps, and the courtyard seen through the doorway
  const roofY = K.proj(cm, 0, FB - HALL.h, 1)[1];
  ctx.fillStyle = K.mix(P.mid, '#ffffff', 0.15); ctx.fillRect(0, 0, W, roofY + 4);
  if (P.star > 0.02) K.stars(ctx, t, { n: 60, y0: 0, y1: roofY, a: P.star, seed: 29 });
  const [dx0, dy0] = K.proj(cm, HALL.door - HALL.dw / 2 - 2, FB, 1), [dx1] = K.proj(cm, HALL.door + HALL.dw / 2 + 2, FB, 1);
  if (dx1 > 0 && dx0 < W) {
    const top = dy0 - (HALL.dh + 2) * z;
    const g = ctx.createLinearGradient(0, top, 0, dy0); g.addColorStop(0, K.mix(P.hor, P.doorC, 0.5)); g.addColorStop(0.55, K.mix('#e8cc9c', P.doorC, 0.5)); g.addColorStop(1, K.mix('#d8b888', P.doorC, 0.3));
    ctx.fillStyle = g; ctx.fillRect(dx0, top, dx1 - dx0, dy0 - top + 2);
    // a palm trunk and the far courtyard wall in the doorway
    ctx.fillStyle = K.mix('#c8a478', P.doorC, 0.4); ctx.fillRect(dx0, dy0 - 150 * z, dx1 - dx0, 150 * z);
    ctx.fillStyle = K.mix('#7a5a3c', P.doorC, 0.25); ctx.fillRect(K.lerp(dx0, dx1, 0.66), top, 16 * z, dy0 - top);
  }
  // the sky of the hour behind the high windows
  for (const X of HALL.wins) { const [wx, wy] = K.proj(cm, X - HALL.ww / 2 - 2, FB - HALL.wy - HALL.wh - 2, 1), [wx1, wy1] = K.proj(cm, X + HALL.ww / 2 + 2, FB - HALL.wy + 2, 1); ctx.fillStyle = K.mix(P.hor, P.doorC, 0.4); ctx.fillRect(wx, wy, wx1 - wx, wy1 - wy); }
  // the back wall
  sprite(ctx, cm, A.hall);
  for (const X of HALL.wins) { const [wx, wy, zz] = K.proj(cm, X, FB - HALL.wy + 40, 1); if (wx > -200 && wx < W + 200) K.glow(ctx, wx, wy + 60 * zz, 150 * zz, P.doorC, 0.1 * P.doorA, 'lighter', 1.2); }
  // the roof (palm fronds on beams), drawn from the top of the wall upwards, scrolling with the camera
  {
    const R = A.roof, rw = R.width * z * 0.8, rh = R.height * z * 0.8, ox = -((cm.x * z * 0.8) % rw + rw) % rw;
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, roofY); ctx.clip();
    for (let x = ox - rw; x < W; x += rw) ctx.drawImage(R, x, roofY - rh, rw, rh);
    ctx.fillStyle = '#2e2218'; ctx.fillRect(0, roofY - 30 * z, W, 30 * z);
    ctx.restore();
    // the wall's top beam
    ctx.fillStyle = '#4a3422'; ctx.fillRect(0, roofY - 6 * z, W, 22 * z);
  }
  // the floor
  ground(ctx, cm, A.floor, FB - 4, '#9a7e58');
  wallShade(ctx, cm, 0.4);
  // light through the gaps: patches on the floor (never on anyone)
  if (P.sunA > 0.02 || P.moon > 0.02) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const rw = ROOF.w * 0.8;
    for (let k = -3; k < 6; k++) for (const [j, gx] of GAPS.entries()) {
      const X = k * rw + gx * 0.8 + P.shift, Y = FB + 40 + ((j * 97) % 230), [x, y, zz] = K.proj(cm, X, Y, 1);
      if (x < -200 || x > W + 200) continue;
      const a = (P.sunA + P.moon) * (0.5 + 0.5 * ((j * 31) % 7) / 6), r = (50 + ((j * 13) % 5) * 10) * zz;
      ctx.globalAlpha = Math.min(1, a * 0.9); ctx.drawImage(K.glowSprite(P.sunA > 0.02 ? P.patchC : '#b8c8ff'), x - r * 1.5, y - r * 0.32, r * 3.0, r * 0.64); ctx.globalAlpha = Math.min(1, a * 0.5); ctx.drawImage(K.glowSprite('#ffffff'), x - r * 0.7, y - r * 0.15, r * 1.4, r * 0.3);
    }
    ctx.restore();
  }
  // the mats on the floor, then the columns' shadows over them, swinging and lengthening with the hour
  for (const [x0, x1, Y] of MATS) mat(ctx, cm, x0, x1, Y, P);
  if (P.sunA > 0.05) {
    ctx.save(); ctx.fillStyle = '#1e140c';
    for (const [X, Y] of COLS) {
      const L = P.shift * 1.3, [a0, y0, zz] = K.proj(cm, X - 26, Y, 1), [a1] = K.proj(cm, X + 26, Y, 1), [b0, y1] = K.proj(cm, X - 26 + L, Y + 26, 1), [b1] = K.proj(cm, X + 26 + L, Y + 26, 1);
      if (Math.max(a1, b1) < -50 || Math.min(a0, b0) > W + 50) continue;
      ctx.globalAlpha = 0.34 * Math.min(1, P.sunA * 1.3);
      ctx.beginPath(); ctx.moveTo(a0, y0); ctx.lineTo(a1, y0); ctx.lineTo(b1 + 10 * zz, y1); ctx.lineTo(b0 - 10 * zz, y1); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }
  const items = [];
  for (const [X, Y] of COLS) items.push({ Y, f: () => column(ctx, cm, X, Y, P) });
  if (o.muadh !== false) { const M = stateM(t, o.seg || 'hall'); items.push({ Y: M.Y, f: () => man(ctx, cm, M, P, true) }); }
  if (o.leave) for (const a of leavers(t)) items.push({ Y: a.Y, f: () => man(ctx, cm, a, P, true) });
  if (o.lapse) for (const a of lapseMen(t)) items.push({ Y: a.Y, f: () => man(ctx, cm, a, P, true) });
  items.sort((p, q) => p.Y - q.Y);
  for (const it of items) it.f();
  { const yb = K.proj(cm, 0, GY + 120, 1)[1], g = ctx.createLinearGradient(0, yb, 0, H); g.addColorStop(0, 'rgba(30,20,12,0)'); g.addColorStop(1, 'rgba(30,20,12,0.4)'); ctx.fillStyle = g; ctx.fillRect(0, yb, W, H - yb); }
  // the hall is in shade: a darker grade except near the doorway
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.inA; ctx.fillStyle = P.inC; ctx.fillRect(0, 0, W, H); ctx.restore();
  if (dx1 > -300 && dx0 < W + 300) K.glow(ctx, (dx0 + dx1) / 2, dy0 - 120 * z, 520 * z, P.doorC, 0.16 * P.doorA, 'lighter', 0.9);
  K.motes(ctx, t, { n: 30, y0: roofY, y1: 1700, col: P.sunA > 0.1 ? '#fff0c8' : '#c8d0ff', a: 0.12 + 0.2 * P.sunA, r: [1.2, 2.8], rise: 5, seed: 55 });
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.gradeA * 0.6; ctx.fillStyle = P.grade; ctx.fillRect(0, 0, W, H); ctx.restore();
}
function column(ctx, cm, X, Y, P) {
  const [x, y, z] = K.proj(cm, X, Y, 1), w = 54 * z, top = K.proj(cm, 0, FB - HALL.h - 400, 1)[1];
  if (x < -w * 2 || x > W + w * 2) return;
  ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), x - w * 1.3, y - 8 * z, w * 2.6, 16 * z); ctx.restore();
  ctx.drawImage(A.trunk, x - w / 2, top, w, y - top);
  ctx.fillStyle = K.rgba('#000000', 0.18); ctx.fillRect(x + w * 0.15, top, w * 0.35, y - top);
}
function mat(ctx, cm, x0w, x1w, Y, P) {
  const [m0, my, z] = K.proj(cm, x0w, Y, 1), [m1] = K.proj(cm, x1w, Y, 1);
  if (m1 < -50 || m0 > W + 50) return;
  ctx.fillStyle = K.mix('#b89a62', '#3a3a4a', P.night * 0.7); ctx.beginPath(); ctx.moveTo(m0, my - 20 * z); ctx.lineTo(m1, my - 20 * z); ctx.lineTo(m1 + 14 * z, my + 18 * z); ctx.lineTo(m0 - 14 * z, my + 18 * z); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#6a4a24', 0.35); ctx.lineWidth = Math.max(1, 1.4 * z);
  for (let k = 1; k < 6; k++) { const yy = my - 20 * z + k * 6.3 * z; ctx.beginPath(); ctx.moveTo(m0 - 2.3 * k * z, yy); ctx.lineTo(m1 + 2.3 * k * z, yy); ctx.stroke(); }
}

// ------------------------------------------------------------------ outside: the lane, the grove, the mosque wall
function outsideSet(ctx, t, cm, P, o = {}) {
  sky(ctx, cm, t, P);
  K.drawLayer(ctx, cm, A.far1, 0); K.drawLayer(ctx, cm, A.far2, 0);
  K.haze(ctx, cm.hy - 120 * cm.z, 160, P.hazeC, P.hazeA);
  K.drawLayer(ctx, cm, o.houses ? A.oasisH : A.oasis, 0);
  if (o.row) sprite(ctx, cm, A.row);
  if (o.mosque) { mosqueDoorView(ctx, cm, t, P); sprite(ctx, cm, A.outWall); }
  ground(ctx, cm, o.grove ? A.grass : A.earth, FB - 4, o.grove ? '#8a8656' : '#b4966a');
  if (o.row || o.mosque) wallShade(ctx, cm);
  const items = [];
  if (o.grove) grove(ctx, cm, t, P, items);
  if (o.mosque) { items.push({ Y: FB + 30, f: () => jar(ctx, cm, t, P) }); sparrows(ctx, cm, t, items); }
  if (o.muadh) { const M = stateM(t, o.muadh === true ? 'lane' : o.muadh); items.push({ Y: M.Y, f: () => man(ctx, cm, M, P) }); }
  if (o.doves) items.push({ Y: FB - 1, f: () => doves(ctx, cm, t, o.doves) });
  items.sort((p, q) => p.Y - q.Y);
  for (const it of items) it.f();
  finish(ctx, cm, t, P);
}
// doves on the wall tops of the lane; at `off` they take wing
function doves(ctx, cm, t, off) {
  for (let k = 0; k < 4; k++) {
    const X = 260 + k * 46 + (k % 2) * 20, [x0, y0, z] = K.proj(cm, X, FB - 262, 1);
    const u = t - off - k * 0.12;
    let x = x0, y = y0, flap = 0.1, f = k % 2 ? 1 : -1;
    if (u > 0) { x = x0 + u * (160 + 30 * k) * z; y = y0 - u * (110 + 20 * k) * z - Math.sin(u * 3 + k) * 20 * z; flap = Math.sin(t * 14 + k * 2); f = 1; }
    else { y += -3 * z * Math.max(0, Math.sin(t * 3 + k * 1.7)) ** 6; }
    if (y < -50 || x > W + 50) continue;
    bird(ctx, x, y - 6 * z, 1.25 * z, flap, f, k % 3 ? '#d8d4ce' : '#9a9aa4');
  }
}
// the grove: big trunks, a water channel running across, fallen fronds
const TRUNKS = [[-760, GY + 250, 1.35], [-330, GY + 300, 1.5], [640, GY + 240, 1.3], [1150, GY + 280, 1.45], [-1350, GY + 260, 1.4], [-430, GY - 20, 1.0], [210, GY - 40, 0.95], [860, GY - 30, 1.0], [-1000, GY - 40, 0.95]];
function grove(ctx, cm, t, P, items) {
  // the channel (world Y GY+60 .. GY+110), the water running to the left
  items.push({ Y: GY + 60, f: () => {
    const [, ya, z] = K.proj(cm, 0, GY + 60, 1), [, yb] = K.proj(cm, 0, GY + 112, 1);
    ctx.fillStyle = '#6a5a3a'; ctx.fillRect(0, ya - 8 * z, W, yb - ya + 16 * z);
    const g = ctx.createLinearGradient(0, ya, 0, yb); g.addColorStop(0, K.mix('#7aa8b8', P.mid, 0.3)); g.addColorStop(1, K.mix('#4a7a84', P.mid, 0.2));
    ctx.fillStyle = g; ctx.fillRect(0, ya, W, yb - ya);
    ctx.strokeStyle = K.rgba('#ffffff', 0.45); ctx.lineWidth = 2 * z; ctx.lineCap = 'round';
    for (let k = 0; k < 26; k++) {
      const yy = K.lerp(ya + 6 * z, yb - 6 * z, ((k * 37) % 11) / 10), len = (30 + ((k * 17) % 5) * 14) * z, sp = 90 * z;
      const xx = ((((k * 211) % 1300) - t * sp - cm.x * z) % 1300 + 1300) % 1300 - 110;
      ctx.globalAlpha = 0.4 + 0.3 * Math.sin(t * 3 + k); ctx.beginPath(); ctx.moveTo(xx, yy); ctx.quadraticCurveTo(xx + len / 2, yy - 2 * z, xx + len, yy); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = K.rgba('#2a1e10', 0.25); ctx.fillRect(0, yb, W, 8 * z);
  } });
  for (const [X, Y, sc] of TRUNKS) items.push({ Y, f: () => {
    const [x, y, z] = K.proj(cm, X, Y, 1), w = 70 * z * sc;
    if (x < -w * 2 || x > W + w * 2) return;
    ctx.save(); ctx.globalAlpha = 0.3; ctx.drawImage(K.glowSprite('#000000'), x - w * 1.5, y - 10 * z, w * 3, 20 * z); ctx.restore();
    ctx.drawImage(A.trunk, x - w / 2, y - 1400 * z * sc * 0.8, w, 1400 * z * sc * 0.8);
    // dappled light on the trunk
    ctx.fillStyle = K.rgba('#fff2c8', 0.12 + 0.06 * Math.sin(t * 1.3 + X)); ctx.fillRect(x - w / 2, y - 900 * z * sc, w * 0.4, 900 * z * sc);
  } });
  // fronds overhead (the crowns cut by the frame top), stirring
  items.push({ Y: GY + 400, f: () => {
    for (let k = 0; k < 7; k++) {
      const [x] = K.proj(cm, -1400 + k * 430, 0, 1), sw = 0.05 * Math.sin(t * 0.9 + k);
      ctx.save(); ctx.translate(x, -60); ctx.rotate(sw);
      for (let f = 0; f < 9; f++) { const a = 0.25 + (f / 8) * 2.6, L = 420 + (f % 3) * 60; ctx.fillStyle = f % 2 ? '#4e6a36' : '#5e7a40'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(Math.cos(a) * L * 0.6, Math.sin(a) * L * 0.5 - 40, Math.cos(a) * L, Math.sin(a) * L * 0.7 + 60); ctx.quadraticCurveTo(Math.cos(a) * L * 0.5, Math.sin(a) * L * 0.45, 0, 12); ctx.fill(); }
      ctx.restore();
    }
  } });
}
// the water jar on its wooden stand by the wall: drops sweat through the clay and fall into the basin below
function jar(ctx, cm, t, P) {
  const [x, y, z] = K.proj(cm, OUT.jar, FB + 30, 1);
  if (x < -300 * z || x > W + 300 * z) return;
  ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), x - 110 * z, y - 10 * z, 220 * z, 22 * z); ctx.restore();
  // the stand
  ctx.strokeStyle = '#6a4a2c'; ctx.lineWidth = 9 * z; ctx.lineCap = 'round';
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x + s * 70 * z, y); ctx.lineTo(x + s * 46 * z, y - 190 * z); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(x - 60 * z, y - 120 * z); ctx.lineTo(x + 60 * z, y - 120 * z); ctx.stroke();
  // the basin catching the drops
  ctx.fillStyle = '#9a6a44'; ctx.beginPath(); ctx.ellipse(x, y - 14 * z, 52 * z, 16 * z, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.mix('#6a9aa8', P.mid, 0.3); ctx.beginPath(); ctx.ellipse(x, y - 22 * z, 42 * z, 10 * z, 0, 0, K.TAU); ctx.fill();
  for (let k = 0; k < 2; k++) { const ph = (t * 0.7 + k / 2) % 1; ctx.strokeStyle = K.rgba('#ffffff', 0.5 * (1 - ph)); ctx.lineWidth = 1.5 * z; ctx.beginPath(); ctx.ellipse(x + 4 * z, y - 22 * z, (6 + 30 * ph) * z, (2 + 6 * ph) * z, 0, 0, K.TAU); ctx.stroke(); }
  // the jar
  const jy = y - 200 * z, g = ctx.createLinearGradient(x - 80 * z, 0, x + 80 * z, 0); g.addColorStop(0, '#c88a5a'); g.addColorStop(0.55, '#b0764a'); g.addColorStop(1, '#7a4e30');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - 30 * z, jy - 70 * z); ctx.quadraticCurveTo(x - 92 * z, jy - 40 * z, x - 78 * z, jy + 40 * z); ctx.quadraticCurveTo(x - 50 * z, jy + 110 * z, x, jy + 118 * z); ctx.quadraticCurveTo(x + 50 * z, jy + 110 * z, x + 78 * z, jy + 40 * z); ctx.quadraticCurveTo(x + 92 * z, jy - 40 * z, x + 30 * z, jy - 70 * z); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e8e0cc'; ctx.beginPath(); ctx.ellipse(x, jy - 72 * z, 38 * z, 12 * z, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.rgba('#5a3a20', 0.35); ctx.lineWidth = 2 * z; for (const yy of [-20, 10, 40]) { ctx.beginPath(); ctx.ellipse(x, jy + yy * z, 82 * z, 10 * z, 0, 0.15, Math.PI - 0.15); ctx.stroke(); }
  // the wooden cup hanging from the stand
  const cx = x + 66 * z, cy = jy - 10 * z + 3 * z * Math.sin(t * 1.2);
  ctx.strokeStyle = '#8a6440'; ctx.lineWidth = 2 * z; ctx.beginPath(); ctx.moveTo(x + 50 * z, y - 120 * z - 70 * z); ctx.lineTo(cx, cy - 14 * z); ctx.stroke();
  ctx.fillStyle = '#8a6440'; ctx.beginPath(); ctx.moveTo(cx - 16 * z, cy - 14 * z); ctx.lineTo(cx + 16 * z, cy - 14 * z); ctx.quadraticCurveTo(cx + 14 * z, cy + 14 * z, cx, cy + 14 * z); ctx.quadraticCurveTo(cx - 14 * z, cy + 14 * z, cx - 16 * z, cy - 14 * z); ctx.fill();
  // the drops: they gather on the jar's belly and fall into the basin
  for (let k = 0; k < 3; k++) {
    const ph = ((t + k * 0.47) / 1.4) % 1, sx = x + (k - 1) * 14 * z;
    const yy = ph < 0.55 ? jy + 116 * z : K.lerp(jy + 116 * z, y - 24 * z, ((ph - 0.55) / 0.45) ** 2);
    const r = (ph < 0.55 ? 2 + 3 * (ph / 0.55) : 4) * z;
    ctx.fillStyle = K.rgba('#e8f4ff', 0.85); ctx.beginPath(); ctx.ellipse(sx, yy, r * 0.8, r, 0, 0, K.TAU); ctx.fill();
  }
}
// what is seen through the mosque's doorway from outside: the shade inside, a trunk column, light patches on the floor
function mosqueDoorView(ctx, cm, t, P) {
  const [x0, y0, z] = K.proj(cm, OUT.door - OUT.dw / 2 - 2, FB, 1), [x1] = K.proj(cm, OUT.door + OUT.dw / 2 + 2, FB, 1), top = y0 - (OUT.dh + 4) * z;
  if (x1 < 0 || x0 > W) return;
  const g = ctx.createLinearGradient(0, top, 0, y0); g.addColorStop(0, '#2a2018'); g.addColorStop(0.7, '#4a3a2a'); g.addColorStop(1, '#6a5438');
  ctx.fillStyle = g; ctx.fillRect(x0, top, x1 - x0, y0 - top + 2);
  ctx.fillStyle = '#5a4430'; ctx.fillRect(K.lerp(x0, x1, 0.3), top, 18 * z, y0 - top);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (const [u, v] of [[0.6, 0.9], [0.2, 0.78], [0.82, 0.7]]) { ctx.globalAlpha = 0.5; ctx.drawImage(K.glowSprite('#fff0c8'), K.lerp(x0, x1, u) - 30 * z, K.lerp(top, y0, v) - 6 * z, 60 * z, 14 * z); }
  ctx.restore();
}
function sparrows(ctx, cm, t, items) {
  items.push({ Y: FB - 2, f: () => {
    for (let k = 0; k < 3; k++) {
      const X = -560 + k * 70 + 30 * Math.sin(t * 0.4 + k), [x, y, z] = K.proj(cm, X, FB - OUT.h - 14, 1), hop = 6 * z * Math.max(0, Math.sin(t * 2.6 + k * 2)) ** 4;
      bird(ctx, x, y - hop, 0.8 * z, 0.1, Math.sin(t * 0.4 + k) > 0 ? 1 : -1, '#8a7a6a');
    }
  } });
}

// ------------------------------------------------------------------ close: date clusters and fronds over a wall (nobody)
function crowns(ctx, t) {
  const P = todAt(t);
  LOX.setTransform(1, 0, 0, 1, 0, 0); LOX.globalAlpha = 1; LOX.globalCompositeOperation = 'source-over'; LOX.filter = 'none';
  LOX.save(); LOX.scale(0.5, 0.5); outsideSet(LOX, t, cam(300, 1.1, 2300), P, { row: true }); LOX.restore();
  ctx.save(); ctx.filter = 'blur(12px)'; ctx.drawImage(LO, -40, -40, W + 80, H + 80); ctx.restore();
  const u = K.prog(t, 12.0, 16.8), sway = 0.035 * Math.sin(t * 0.8) + 0.02 * Math.sin(t * 1.9);
  ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(1 + 0.05 * u, 1 + 0.05 * u); ctx.translate(-W / 2 - 30 * u, -H / 2);
  // the mud wall top across the bottom of the frame
  const wy = 1380;
  ctx.fillStyle = '#c8a478'; ctx.fillRect(-60, wy, W + 120, H - wy + 60);
  ctx.fillStyle = '#d8b88c'; ctx.fillRect(-60, wy - 26, W + 120, 30);
  ctx.fillStyle = 'rgba(40,24,10,0.35)'; ctx.fillRect(-60, wy + 4, W + 120, 26);
  for (let u = -40; u < W + 60; u += 120) { ctx.fillStyle = '#5a3e26'; ctx.fillRect(u, wy + 40, 30, 24); ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(u, wy + 64, 30, 10); }
  ctx.fillStyle = '#6a4a2c'; ctx.fillRect(560, wy + 4, 46, 16);
  for (let k = 0; k < 60; k++) K.dab(ctx, (k * 97) % 1200 - 60, wy + 40 + ((k * 53) % 480), 40 + (k % 5) * 20, 6, 0, K.shade('#c8a478', ((k % 7) - 3) * 0.03), 0.35, k + 500, 3);
  // the crown: fronds radiating from the heart (top right), stirring
  const cx = 860, cy = 260;
  for (let f = 0; f < 14; f++) {
    const a = 1.2 + (f / 13) * 2.6 + sway * (0.6 + 0.4 * Math.sin(f)), L = 640 + (f % 3) * 120;
    const ex = cx + Math.cos(a) * L, ey = cy + Math.sin(a) * L * 0.75;
    ctx.strokeStyle = '#5a6a3a'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.quadraticCurveTo(cx + Math.cos(a) * L * 0.55, cy + Math.sin(a) * L * 0.3 - 60, ex, ey); ctx.stroke();
    // leaflets along the rib
    for (let k = 2; k < 18; k++) {
      const s = k / 18, px = (1 - s) * (1 - s) * cx + 2 * (1 - s) * s * (cx + Math.cos(a) * L * 0.55) + s * s * ex, py = (1 - s) * (1 - s) * cy + 2 * (1 - s) * s * (cy + Math.sin(a) * L * 0.3 - 60) + s * s * ey;
      for (const sd of [-1, 1]) { const la = a + sd * 0.9 + 0.5, ll = 120 * (1 - 0.6 * s); ctx.strokeStyle = (k + f) % 2 ? '#5e7a40' : '#4e6a36'; ctx.lineWidth = 9 * (1 - 0.5 * s); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + Math.cos(la) * ll, py + Math.sin(la) * ll); ctx.stroke(); }
    }
  }
  // two clusters of dates hanging on their yellow stalks
  for (const [sx, sy, len, ph] of [[700, 330, 380, 0], [940, 360, 320, 1.7]]) {
    const sw = 14 * Math.sin(t * 0.9 + ph), ex = sx - 40 + sw, ey = sy + len;
    ctx.strokeStyle = '#d8a83a'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(sx - 30, sy + len * 0.4, ex, ey - 60); ctx.stroke();
    for (let k = 0; k < 110; k++) {
      const v = K.rnd(k, 61 + ph * 10), a = K.rnd(k, 62 + ph * 10) * K.TAU, r = Math.sqrt(K.rnd(k, 63 + ph * 10)) * (70 - 30 * v), dx = Math.cos(a) * r + sw * v, dy = v * 250 - 40 + Math.sin(a) * r * 0.35;
      ctx.fillStyle = K.shade(k % 3 ? '#c8502a' : '#e07a2a', ((k * 7) % 5 - 2) * 0.05); ctx.beginPath(); ctx.ellipse(ex + dx, ey - 60 + dy, 13, 18, a * 0.2, 0, K.TAU); ctx.fill();
      ctx.fillStyle = K.rgba('#ffffff', 0.25); ctx.beginPath(); ctx.ellipse(ex + dx - 4, ey - 66 + dy, 4, 6, 0, 0, K.TAU); ctx.fill();
    }
  }
  ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.gradeA; ctx.fillStyle = P.grade; ctx.fillRect(0, 0, W, H); ctx.restore();
  K.motes(ctx, t, { n: 16, y0: 300, y1: 1600, col: '#ffe8bf', a: 0.2, r: [1.5, 3], rise: 8, seed: 37 });
}

// ------------------------------------------------------------------ setup
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H); [LO, LOX] = K.mk(W / 2, H / 2);
  A.clouds = paintClouds(); paintFar();
  A.oasis = paintOasis(false); A.oasisH = paintOasis(true);
  A.row = paintRow(); A.earth = paintEarth(); A.grass = paintEarth('#b8a870', '#8a8656', 131); A.floor = paintEarth('#c8a87a', '#a8885e', 151);
  A.trunk = paintTrunk(); A.hall = paintHall(); A.roof = paintRoof(); A.outWall = paintOutWall();
}

// ------------------------------------------------------------------ shots
const SH = {
  cover: (t) => cam(-60, 2.45 + 0.03 * t, 1650),
  pano: (t) => cam(kf(t, [[1.0, -500], [7.0, -150]]), kf(t, [[1.0, 0.62], [7.0, 0.74]]), kf(t, [[1.0, 1480], [7.0, 1560]])),
  lane: (t) => { const m = stateM(t, 'lane'); return cam(m.X + 120, 1.5, 1470); },
  grove: (t) => cam(kf(t, [[8.6, -300], [12.6, 120]]), 1.25, 1420),
  wall: (t) => cam(kf(t, [[16.2, OUT.jar], [19.8, OUT.jar + 10], [23.6, OUT.door - 120], [25.0, OUT.door - 80]]), kf(t, [[16.2, 3.0], [19.8, 2.8], [23.6, 1.6], [25.0, 1.5]]), kf(t, [[16.2, 1700], [19.8, 1660], [23.6, 1500]])),
  hall: (t) => cam(kf(t, [[24.4, -300], [29.2, -140], [29.6, -40], [31.6, -20], [31.8, 30], [35.6, 40]]), kf(t, [[24.4, 1.55], [29.2, 1.68], [29.6, 2.3], [31.6, 2.45], [31.8, 3.2], [35.6, 3.45]]), kf(t, [[24.4, 1400], [29.2, 1410], [29.6, 1520], [31.6, 1530], [31.8, 1340], [35.6, 1330]])),
  lapse: (t) => cam(kf(t, [[35.0, -230], [44.6, -190]]), kf(t, [[35.0, 1.45], [44.6, 1.5]]), 1400),
  out: (t) => cam(40 + 112 * 0.92 * K.clamp((t - 46.1) / 6.4) * 6.4 + 14 * Math.max(0, t - 52.5), kf(t, [[44.0, 1.75], [52.5, 1.6], [65.6, 1.02]]), kf(t, [[44.0, 1490], [52.5, 1500], [65.6, 1640]])),
};
const SHOTS = [
  [0, (ctx, t) => { const tr = 29.8 + 0.2 * t; hallSet(ctx, tr, SH.cover(t), todAt(tr), { leave: true }); }, 0],
  [1.0, (ctx, t) => { outsideSet(ctx, t, SH.pano(t), todAt(t), { houses: true }); flock(ctx, t, 2.0, 6, 7, 760, -1, 0.9); }, 0.8],
  [5.8, (ctx, t) => outsideSet(ctx, t, SH.lane(t), todAt(t), { row: true, muadh: true, doves: 8.2 }), 0.7],
  [9.0, (ctx, t) => outsideSet(ctx, t, SH.grove(t), todAt(t), { grove: true }), 0.6],
  [12.2, crowns, 0.6],
  [16.4, (ctx, t) => outsideSet(ctx, t, SH.wall(t), todAt(t), { mosque: true }), 0.6],
  [24.8, (ctx, t) => hallSet(ctx, t, SH.hall(t), todAt(t), { leave: true }), 0.7],
  [35.2, (ctx, t) => hallSet(ctx, t, SH.lapse(t), todAt(t), { seg: 'lapse', lapse: true }), 0.6],
  [44.4, (ctx, t) => outsideSet(ctx, t, SH.out(t), todAt(t), { mosque: true, muadh: 'out' }), 0.8],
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
function labelAt(key) { return /^c[1-7]$/.test(key) ? TOPC : null; }

export default {
  style: 'story_muadh_dua', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 980 }, hookBias: 0.06,
  endRegion: { top: 240, bottom: 1180 }, endBias: 0.25,
  scrim: 0.4, vignette: 0.48, grain: 0.045,
};
