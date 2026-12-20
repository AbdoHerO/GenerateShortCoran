// h3561 «كان رجل لا أعلم رجلا أبعد من المسجد منه، وكان لا تخطئه صلاة» : a STORY EPISODE (flat-vector, Madinah).
// A short film of Ubayy ibn Ka'b's report, shot by shot in its order:
//   S1  wide, before dawn: the mosque (a simple mud-brick wall, palm-trunk beams and a palm-frond roof, a lamp in the
//       doorway: no dome, no minaret), then a long swooping pan across the palm groves and black lava fields to one small
//       house at the far edge, its window lit                              -> «كان رجل لا أعلم رجلا أبعد من المسجد منه»
//   S2  darkness: his door opens, he steps out, the door closes; he walks the dark path under the stars
//                                                                           -> «وكان لا تخطئه صلاة»
//   S3  the midday heat: the same path in a blinding sun, heat shimmer, he shades his eyes; close on his feet on the
//       scorching ground
//   S4  time-lapse at the mosque door: dawn, noon, sunset: each time he arrives and goes in (with other worshippers)
//   S5  afternoon outside the mosque: a man comes up to him; a donkey is tethered by the wall; the man points to it
//                                                                           -> «لو اشتريت حمارا تركبه في الظلماء، وفي الرمضاء»
//   S6  his answer: hand on his chest, a gentle shake of the head          -> «ما يسرني أن منزلي إلى جنب المسجد»
//       he points to the far road home; close on his feet: the footprints of the way there and of the way back
//                                                                           -> «إني أريد أن يكتب لي ممشاي ... ورجوعي إذا رجعت إلى أهلي»
//   S7  dusk: he walks home along his two rows of footprints; his door opens on a warm light and closes behind him
//       (his family is never shown: only the lit doorway). The Prophet's reply (peace be upon him) is TEXT ONLY, at the
//       top of the frame, attached to no one: he is never shown in any form. Then the hadith pages over the house at night.
// Rules: faceless adult men only; no woman, no child; nothing for Allah; nothing of the unseen (the footprints are only
// prints in the sand). Text: none here (the core draws the title, the six verbatim labels, the pages, source, brand).
const MH = 380, GY = 330, DOOR_M = 120, HOUSE = 5200, DOOR_H = HOUSE + 70;
let K, D, BUF, BUFX, DKC, DKX;
const ANCH = {};
const LK = {
  hero: { skin: '#c59a72', beard: '#231912', robe: '#2d6e69', robe2: '#d9c9a3', wrap: '#f4efe3', wrapStyle: 'turban', trousers: '#22403c' },
  adv: { skin: '#b88a66', beard: '#8b847c', robe: '#cdb68c', robe2: '#7a3c30', cloak: true, wrap: '#e8e0cf', wrapStyle: 'ghutra', trousers: '#5a4636' },
  w1: { skin: '#bf9470', beard: '#3a2a20', robe: '#8e7d62', wrap: '#ece4d2', wrapStyle: 'turban' },
  w2: { skin: '#a98060', beard: '#5a524a', robe: '#5c6c80', wrap: '#e4dccb', wrapStyle: 'ghutra' },
  w3: { skin: '#c49a76', beard: '#2a1e16', robe: '#a2603e', wrap: '#efe8d8', wrapStyle: 'cap' },
};

// ------------------------------------------------------------------ palettes (flat-vector, keyed by time of day)
const L0 = { dir: -0.5, rim: '#9fb0ff', rimA: 0.5, key: '#c8d4ff', keyA: 0.06, amb: '#141a45', ambA: 0.45, flat: true, shadow: '#0a0c1c' };
const PAL = {
  night: { top: '#081029', mid: '#14245a', low: '#22356e', hor: '#34477c', far: '#1c244f', mid2: '#121a3c', ground: '#1b1c32', groundD: '#0d0d1c', path: '#2c2b46', rock: '#0b0b16', palm: '#0b0e1e', palmRim: '#6a7ab8', mud: '#3c3a58', mudD: '#2a2842', thatch: '#26243a', star: 1, moon: 0.9, sun: 0, sunX: 540, sunY: 900, lamp: 1, light: L0 },
  deep: { top: '#03061a', mid: '#0a1236', low: '#131d48', hor: '#1c2857', far: '#10163a', mid2: '#0a0f28', ground: '#121222', groundD: '#07070f', path: '#201f34', rock: '#06060c', palm: '#05070f', palmRim: '#4c5a96', mud: '#2a2840', mudD: '#1c1a30', thatch: '#1a1828', star: 1, moon: 0, sun: 0, sunX: 540, sunY: 900, lamp: 1, light: { ...L0, rim: '#8094ee', rimA: 0.55, ambA: 0.55 } },
  dawn: { top: '#26336e', mid: '#5c5c9c', low: '#c98a9c', hor: '#f4b890', far: '#6a5f94', mid2: '#3e3a66', ground: '#6e5262', groundD: '#3e2c40', path: '#957078', rock: '#2a2030', palm: '#2a2036', palmRim: '#ffb890', mud: '#b88470', mudD: '#7c5666', thatch: '#6a4c4c', star: 0.25, moon: 0, sun: 0.5, sunX: 900, sunY: 40, lamp: 0.8, light: { dir: 1, rim: '#ffbf98', rimA: 0.6, key: '#ffd9c0', keyA: 0.12, amb: '#3a2a5a', ambA: 0.3, flat: true, shadow: '#1a1028' } },
  noon: { top: '#79aee0', mid: '#a9cbe8', low: '#e9e7da', hor: '#fbf5e6', far: '#c9b9a6', mid2: '#7e8752', ground: '#e8cd98', groundD: '#c9a46e', path: '#f6e3b8', rock: '#3c322a', palm: '#4b5a2c', palmRim: '#fff4d0', mud: '#e0bd8c', mudD: '#b48c60', thatch: '#9a8458', star: 0, moon: 0, sun: 1, sunX: 560, sunY: 1150, lamp: 0, light: { dir: -0.15, rim: '#fffbe8', rimA: 0.55, key: '#fff8e4', keyA: 0.28, amb: '#fff4dc', ambA: 0.06, flat: true, shadow: '#5a3a24' } },
  aft: { top: '#5a8ac4', mid: '#98b8d6', low: '#ecd6b0', hor: '#f8dcae', far: '#ae9fa4', mid2: '#6c7246', ground: '#d6af78', groundD: '#a8804e', path: '#e8c896', rock: '#3a2c24', palm: '#46502c', palmRim: '#ffe0a8', mud: '#d6a874', mudD: '#a07650', thatch: '#8a6e48', star: 0, moon: 0, sun: 0.8, sunX: 980, sunY: 420, lamp: 0.2, light: { dir: 1, rim: '#ffd9a0', rimA: 0.65, key: '#fff0d2', keyA: 0.2, amb: '#ffe6c0', ambA: 0.06, flat: true, shadow: '#3a2418' } },
  sunset: { top: '#2e3b7c', mid: '#7868a4', low: '#ee9e70', hor: '#ffc68a', far: '#86688a', mid2: '#4a3a52', ground: '#a8705a', groundD: '#6a4438', path: '#c88e6c', rock: '#2a1a20', palm: '#2c1c28', palmRim: '#ffb070', mud: '#c4845e', mudD: '#8a5248', thatch: '#6a4434', star: 0, moon: 0, sun: 0.9, sunX: 980, sunY: 120, lamp: 0.7, light: { dir: 1, rim: '#ffb070', rimA: 0.75, key: '#ffd0a0', keyA: 0.16, amb: '#4a2a4a', ambA: 0.22, flat: true, shadow: '#2a1420' } },
  dusk: { top: '#1a2152', mid: '#3e3f7c', low: '#a8708c', hor: '#e8a088', far: '#3e3a66', mid2: '#261f40', ground: '#4c3c52', groundD: '#241a2e', path: '#6e5868', rock: '#15101c', palm: '#140f1e', palmRim: '#ff9e80', mud: '#7c5c6a', mudD: '#503a52', thatch: '#3e2c3e', star: 0.35, moon: 0, sun: 0.25, sunX: 1000, sunY: 30, lamp: 1, light: { dir: 1, rim: '#ffaa88', rimA: 0.6, key: '#ffcaa8', keyA: 0.1, amb: '#2a2450', ambA: 0.32, flat: true, shadow: '#140c20' } },
};
// palettes are mixed key by key (colours, numbers and the nested figure light; flags are kept)
function mixPal(A, B, u) {
  const o = {};
  for (const k in A) {
    const a = A[k], b = B[k] ?? a;
    o[k] = typeof a === 'number' ? K.lerp(a, b, u) : typeof a === 'string' && a[0] === '#' ? K.mix(a, b, u) : a && typeof a === 'object' ? mixPal(a, b, u) : a;
  }
  return o;
}
function pal(t, kf) {
  if (t <= kf[0][0]) return PAL[kf[0][1]];
  for (let i = 0; i < kf.length - 1; i++) if (t <= kf[i + 1][0]) return mixPal(PAL[kf[i][1]], PAL[kf[i + 1][1]], K.ease.inOutSine(K.prog(t, kf[i][0], kf[i + 1][0])));
  return PAL[kf[kf.length - 1][1]];
}

// ------------------------------------------------------------------ scenery
let GROVE = [], PALMS = [], ROCKS = [], FRONT = [];
function buildScenery() {
  for (let i = 0; i < 120; i++) GROVE.push({ X: -1600 + i * 70 + K.rr(i, 1, -25, 25), h: K.rr(i, 2, 150, 260), lean: K.rr(i, 3, -0.12, 0.12), i });
  // palms along the path (behind it) and a few in front of it; none in front of the doors
  for (let i = 0; i < 60; i++) {
    const X = -900 + i * 120 + K.rr(i, 11, -40, 40);
    if (Math.abs(X - DOOR_M) < 520 || Math.abs(X - HOUSE) < 260) continue;
    if (K.rnd(i, 12) < 0.45) PALMS.push({ X, Y: GY - 70 - K.rr(i, 13, 0, 60), h: K.rr(i, 14, 1.25, 1.75) * MH, lean: K.rr(i, 15, -0.1, 0.1), i });
  }
  for (let i = 0; i < 26; i++) {
    const X = -700 + i * 260 + K.rr(i, 21, -60, 60);
    if (Math.abs(X - DOOR_M) < 400 || Math.abs(X - HOUSE) < 300) continue;
    FRONT.push({ X, h: K.rr(i, 22, 0.55, 0.85) * MH, lean: K.rr(i, 23, -0.08, 0.08), i: i + 100 });
  }
  // black lava stones (the harra) scattered off the path
  for (let i = 0; i < 420; i++) {
    const X = -1400 + K.rnd(i, 31) * 8400, Y = GY + (K.rnd(i, 32) < 0.5 ? -K.rr(i, 33, 26, 90) : K.rr(i, 34, 30, 260));
    ROCKS.push({ X, Y, r: K.rr(i, 35, 4, 16) * (Y > GY ? 1 + (Y - GY) / 160 : 1), i });
  }
}
function palm(ctx, x, y, h, lean, P, t, i, o = {}) {
  const col = o.col || P.palm, sw = Math.sin(t * 0.8 + i * 1.7) * 0.025;
  const tx = x + lean * h + sw * h * 0.15, ty = y - h, w0 = h * 0.04, w1 = h * 0.026;
  ctx.fillStyle = col;
  ctx.beginPath(); ctx.moveTo(x - w0, y); ctx.quadraticCurveTo(x + lean * h * 0.35 - w0, y - h * 0.5, tx - w1, ty); ctx.lineTo(tx + w1, ty); ctx.quadraticCurveTo(x + lean * h * 0.35 + w0, y - h * 0.5, x + w0, y); ctx.closePath(); ctx.fill();
  if (o.rings !== false && h > 120) {
    ctx.strokeStyle = K.rgba(K.shade(col, 0.18), 0.55); ctx.lineWidth = Math.max(1, h * 0.004);
    for (let k = 1; k < 14; k++) { const u = k / 14, cx = K.lerp(x, tx, u) + lean * h * 0.35 * Math.sin(Math.PI * u) * 0.5, cy = K.lerp(y, ty, u), ww = K.lerp(w0, w1, u); ctx.beginPath(); ctx.moveTo(cx - ww, cy); ctx.lineTo(cx + ww, cy - h * 0.006); ctx.stroke(); }
  }
  // fronds: arched leaves with a lighter rib; the tips sway
  for (let k = 0; k < 12; k++) {
    const side = k < 6 ? -1 : 1, kk = k % 6, a = side * (0.35 + kk * 0.38) + (K.rnd(i * 12 + k, 41) - 0.5) * 0.2;
    const L = h * (0.36 + 0.1 * K.rnd(i * 12 + k, 42)), up = Math.cos(a), ex = tx + Math.sin(a) * L, ey = ty - up * L * 0.35 + L * 0.42 * (Math.abs(Math.sin(a)) ** 1.2) + Math.sin(t * 1.3 + k + i) * h * 0.008;
    const cx = tx + Math.sin(a) * L * 0.5, cy = ty - L * (0.22 + 0.18 * up), wd = h * 0.03;
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.quadraticCurveTo(cx, cy - wd, ex, ey); ctx.quadraticCurveTo(cx, cy + wd, tx, ty); ctx.fill();
    // leaflets (little ticks under the rib)
    ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, h * 0.006);
    ctx.beginPath();
    for (let m = 2; m < 9; m++) { const u = m / 9, v = 1 - u, px = v * v * tx + 2 * v * u * cx + u * u * ex, py = v * v * ty + 2 * v * u * cy + u * u * ey; ctx.moveTo(px, py); ctx.lineTo(px + side * h * 0.012, py + h * 0.035 * (1 - u * 0.5)); }
    ctx.stroke();
    if ((o.rimA ?? 0) > 0) { ctx.strokeStyle = K.rgba(P.palmRim, o.rimA); ctx.lineWidth = Math.max(1, h * 0.005); ctx.beginPath(); ctx.moveTo(tx, ty); ctx.quadraticCurveTo(cx, cy - wd, ex, ey); ctx.stroke(); }
  }
  if (o.dates) { ctx.fillStyle = o.dates; for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(tx + s * h * 0.03, ty + h * 0.045, h * 0.025, h * 0.04, s * 0.3, 0, K.TAU); ctx.fill(); } }
}
function sky(ctx, cam, t, P) {
  const g = ctx.createLinearGradient(0, 0, 0, cam.hy + 60);
  g.addColorStop(0, P.top); g.addColorStop(0.45, P.mid); g.addColorStop(0.82, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, K.W, K.H);
  K.stars(ctx, t, { n: 200, y0: 20, y1: cam.hy - 60, a: P.star, seed: 17, ox: -cam.x * 0.02 });
  if (P.moon > 0.01) K.moon(ctx, 230 - cam.x * 0.01, cam.hy - 820, 30, P.moon, { phase: 0.22, side: 1, darkCol: K.mix(P.top, P.mid, 0.4) });
  if (P.sun > 0.01) {
    const sx = P.sunX - cam.x * 0.008, sy = cam.hy - P.sunY;
    K.glow(ctx, sx, sy, 520 + 300 * (P.sunY > 800 ? 1 : 0), '#fff2d0', 0.16 * P.sun);
    K.sun(ctx, sx, sy, 30, P.sun, { col: '#fff8e8', halo: P.sunY > 800 ? '#fff4d8' : '#ffc890' });
  }
}
const G = (X) => GY - 40 + 8 * Math.sin(X / 470) + 5 * Math.sin(X / 190 + 1);
function land(ctx, cam, t, P) {
  K.profile(ctx, cam, 0.08, (x) => -30 - 150 * K.fbm1(x / 1100, 5, 3) - 50 * K.fbm1(x / 330, 6, 2), P.far, { step: 10 });
  K.haze(ctx, cam.hy - 20, 70, P.hor, 0.25);
  // the groves on the plain
  K.profile(ctx, cam, 0.3, (x) => 70 + 10 * Math.sin(x / 300), P.mid2, { step: 12 });
  const zp = 1 + (cam.z - 1) * 0.3;
  for (const p of GROVE) {
    const [x, y] = K.proj(cam, p.X, 74, 0.3);
    if (x < -150 || x > K.W + 150) continue;
    palm(ctx, x, y, p.h * zp, p.lean, P, t, p.i, { col: K.mix(P.mid2, P.far, 0.25), rings: false });
  }
  K.haze(ctx, cam.hy + 70 * zp, 50, P.hor, 0.15);
  // ground, path, ground in front of the path
  K.profile(ctx, cam, 1, G, [[0, P.ground], [1, P.groundD]], { step: 8 });
  K.profile(ctx, cam, 1, (X) => GY - 16 + 3 * Math.sin(X / 230), P.path, { step: 8, rim: K.mix(P.path, '#ffffff', 0.2), rimW: 2, rimA: 0.35 });
  K.profile(ctx, cam, 1, (X) => GY + 20 + 4 * Math.sin(X / 260 + 2), [[0, K.mix(P.path, P.ground, 0.6)], [0.05, P.ground], [1, P.groundD]], { step: 8 });
}
function rocks(ctx, cam, P, front) {
  for (const r of ROCKS) {
    if ((r.Y > GY) !== front) continue;
    const [x, y, z] = K.proj(cam, r.X, r.Y, 1), rr = r.r * z;
    if (x < -60 || x > K.W + 60 || y > K.H + 40) continue;
    ctx.fillStyle = P.rock; ctx.beginPath();
    ctx.moveTo(x - rr * 1.5, y); ctx.quadraticCurveTo(x - rr * 1.3, y - rr * 1.1, x - rr * 0.2, y - rr * 1.15); ctx.quadraticCurveTo(x + rr * 1.2, y - rr * 1.0, x + rr * 1.5, y); ctx.closePath(); ctx.fill();
    ctx.fillStyle = K.rgba(K.mix(P.rock, '#ffffff', 0.35), 0.5); ctx.beginPath(); ctx.ellipse(x - rr * 0.5, y - rr * 0.8, rr * 0.5, rr * 0.18, -0.2, 0, K.TAU); ctx.fill();
  }
}
// the mosque: a long mud-brick wall, palm-trunk beam ends and a fringe of palm fronds on the roof, an open doorway
const MOS = { x0: -1100, x1: 440 };
function mosque(ctx, cam, t, P) {
  const x0 = MOS.x0, x1 = MOS.x1, top = GY - 40 - 1.18 * MH, base = GY - 40;
  const [ax, ay, z] = K.proj(cam, x0, top, 1), [bx, by] = K.proj(cam, x1, base, 1);
  if (bx < -50 || ax > K.W + 50) return;
  // palms of the courtyard behind
  for (const [X, h, l] of [[-900, 2.0, -0.05], [-520, 2.3, 0.04], [-180, 2.1, 0.06], [260, 2.0, 0.08]]) { const [px, py] = K.proj(cam, X, top + 60, 1); palm(ctx, px, py, h * MH * z * 0.6, l, P, t, X, { rimA: P.lamp * 0.25 }); }
  ctx.fillStyle = P.mud; ctx.fillRect(ax, ay, bx - ax, by - ay);
  // brick courses and plaster patches
  ctx.save(); ctx.beginPath(); ctx.rect(ax, ay, bx - ax, by - ay); ctx.clip();
  ctx.strokeStyle = K.rgba(P.mudD, 0.45); ctx.lineWidth = Math.max(1, 1.6 * z);
  for (let k = 1; k < 12; k++) { const yy = ay + ((by - ay) * k) / 12; ctx.beginPath(); ctx.moveTo(ax, yy); ctx.lineTo(bx, yy + Math.sin(k) * 2 * z); ctx.stroke(); }
  for (let k = 0; k < 40; k++) { const px = ax + K.rnd(k, 51) * (bx - ax), py = ay + K.rnd(k, 52) * (by - ay); ctx.fillStyle = K.rgba(K.rnd(k, 53) > 0.5 ? P.mudD : K.mix(P.mud, '#ffffff', 0.25), 0.25); ctx.beginPath(); ctx.ellipse(px, py, (20 + K.rnd(k, 54) * 50) * z, (6 + K.rnd(k, 55) * 10) * z, 0, 0, K.TAU); ctx.fill(); }
  const sh = ctx.createLinearGradient(0, ay, 0, by); sh.addColorStop(0, K.rgba(P.mudD, 0.0)); sh.addColorStop(1, K.rgba(P.mudD, 0.45)); ctx.fillStyle = sh; ctx.fillRect(ax, ay, bx - ax, by - ay);
  ctx.restore();
  // roof: beam ends and the palm-frond fringe
  ctx.fillStyle = P.thatch; ctx.beginPath(); ctx.moveTo(ax - 14 * z, ay + 4 * z);
  for (let X = x0 - 14; X <= x1 + 14; X += 18) { const [px] = K.proj(cam, X, 0, 1); ctx.lineTo(px, ay - (6 + 6 * K.rnd(X, 56)) * z); ctx.lineTo(px + 9 * z, ay + (2 + 9 * K.rnd(X, 57)) * z); }
  ctx.lineTo(bx + 14 * z, ay + 4 * z); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.shade(P.thatch, -0.3);
  for (let X = x0 + 30; X < x1; X += 70) { const [px] = K.proj(cam, X, 0, 1); ctx.beginPath(); ctx.ellipse(px, ay + 14 * z, 6 * z, 6 * z, 0, 0, K.TAU); ctx.fill(); }
  // the doorway: lamp light inside, the two wooden leaves open
  const [dx0, dy0] = K.proj(cam, DOOR_M - 42, base - 0.95 * MH, 1), [dx1, dy1] = K.proj(cam, DOOR_M + 42, base, 1);
  const inner = ctx.createLinearGradient(0, dy0, 0, dy1); inner.addColorStop(0, K.mix('#1a1020', '#c07a3a', P.lamp * 0.8)); inner.addColorStop(1, K.mix('#120a14', '#ffcf80', P.lamp * 0.9));
  ctx.fillStyle = inner; ctx.fillRect(dx0, dy0, dx1 - dx0, dy1 - dy0);
  // palm-trunk pillars seen through the door
  ctx.fillStyle = K.rgba('#3a2418', 0.5 + 0.3 * (1 - P.lamp)); ctx.fillRect(dx0 + (dx1 - dx0) * 0.62, dy0, 9 * z, dy1 - dy0);
  ctx.fillStyle = K.shade(P.mudD, -0.25); ctx.fillRect(dx0 - 6 * z, dy0 - 8 * z, dx1 - dx0 + 12 * z, 8 * z);
  ctx.fillStyle = K.mix('#4a3020', P.mudD, 0.3); ctx.fillRect(dx0 - 18 * z, dy0, 14 * z, dy1 - dy0); ctx.fillRect(dx1 + 4 * z, dy0, 14 * z, dy1 - dy0);
  // the portico in front of the wall: palm-trunk pillars carrying a flat roof of palm fronds and beams
  const rTop = GY - 40 - 1.34 * MH, rBot = rTop + 0.13 * MH, cBase = GY - 22;
  const [rx0, ry0] = K.proj(cam, x0 - 30, rTop, 1), [rx1, ry1] = K.proj(cam, x1 + 30, rBot, 1);
  ctx.fillStyle = K.rgba(P.mudD, 0.35); ctx.fillRect(rx0, ry1, rx1 - rx0, 26 * z);   // the shade under the roof
  const lamps = [];
  for (let X = x0 + 40; X <= x1; X += 110) {
    if (Math.abs(X - DOOR_M) < 70) continue;
    const [cx, cy0] = K.proj(cam, X, rBot, 1), [, cy1] = K.proj(cam, X, cBase, 1), w = 11 * z;
    ctx.fillStyle = K.shade(P.thatch, -0.15); ctx.beginPath(); ctx.moveTo(cx - w, cy1); ctx.lineTo(cx - w * 0.85, cy0); ctx.lineTo(cx + w * 0.85, cy0); ctx.lineTo(cx + w, cy1); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = K.rgba(K.shade(P.thatch, 0.25), 0.6); ctx.lineWidth = Math.max(1, 1.3 * z);
    for (let k = 1; k < 10; k++) { const yy = K.lerp(cy0, cy1, k / 10); ctx.beginPath(); ctx.moveTo(cx - w, yy); ctx.lineTo(cx + w, yy - 2 * z); ctx.stroke(); }
    ctx.fillStyle = K.rgba(K.mix(P.thatch, '#ffffff', 0.25), 0.35); ctx.fillRect(cx - w * 0.85, cy0, w * 0.45, cy1 - cy0);
    if (((X - x0) / 110) % 2 > 0.5) lamps.push([cx + 55 * z, cy0 + 40 * z]);
  }
  ctx.fillStyle = P.thatch; ctx.fillRect(rx0, ry0, rx1 - rx0, ry1 - ry0);
  ctx.fillStyle = K.shade(P.thatch, 0.15);
  ctx.beginPath(); ctx.moveTo(rx0, ry0 + 2 * z);
  for (let X = x0 - 30; X <= x1 + 30; X += 16) { const [px] = K.proj(cam, X, 0, 1); ctx.lineTo(px, ry0 - (5 + 7 * K.rnd(X, 58)) * z); ctx.lineTo(px + 8 * z, ry0 + 3 * z); }
  ctx.lineTo(rx1, ry0 + 2 * z); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.shade(P.thatch, -0.35);
  for (let X = x0 - 10; X < x1 + 20; X += 55) { const [px] = K.proj(cam, X, 0, 1); ctx.beginPath(); ctx.ellipse(px, (ry0 + ry1) / 2, 6 * z, 6 * z, 0, 0, K.TAU); ctx.fill(); }
  ctx.strokeStyle = K.rgba(K.shade(P.thatch, -0.4), 0.6); ctx.lineWidth = 1.5 * z; ctx.beginPath(); ctx.moveTo(rx0, ry1); ctx.lineTo(rx1, ry1); ctx.stroke();
  for (const [lx, ly] of lamps) {
    ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = Math.max(1, 1.2 * z); ctx.beginPath(); ctx.moveTo(lx, ly - 40 * z); ctx.lineTo(lx, ly - 8 * z); ctx.stroke();
    ctx.fillStyle = K.mix('#3a2a1a', '#ffd890', P.lamp); ctx.beginPath(); ctx.ellipse(lx, ly, 6 * z, 8 * z, 0, 0, K.TAU); ctx.fill();
  }
  return { door: [(dx0 + dx1) / 2, (dy0 + dy1) / 2], dw: dx1 - dx0, z, lamps };
}
function mosqueLight(ctx, M, P, t) {
  if (!M || P.lamp <= 0.01) return;
  const fl = 0.9 + 0.06 * Math.sin(t * 7.3) + 0.04 * Math.sin(t * 13.1);
  K.glow(ctx, M.door[0], M.door[1] + M.dw * 0.6, M.dw * 3.2, '#ffb860', 0.35 * P.lamp * fl, 'lighter', 0.7);
  K.glow(ctx, M.door[0], M.door[1], M.dw * 1.2, '#ffe0a0', 0.25 * P.lamp * fl);
  for (const [i, [lx, ly]] of M.lamps.entries()) { const f2 = 0.85 + 0.15 * Math.sin(t * 5 + i * 2.1); K.glow(ctx, lx, ly, 70 * M.z, '#ffc070', 0.45 * P.lamp * f2); K.glow(ctx, lx, ly + 60 * M.z, 160 * M.z, '#ffb060', 0.12 * P.lamp * f2, 'lighter', 0.6); }
}
// his house: small mud-brick house, flat roof with a parapet, a wooden door (opens), a small high window, a palm
function doorOpenAt(t) { return Math.max(K.ease.inOutSine(K.prog(t, 9.8, 10.4)) * (1 - K.ease.inOutSine(K.prog(t, 11.0, 11.4))), K.ease.inOutSine(K.prog(t, 55.8, 56.4)) * (1 - K.ease.inOutSine(K.prog(t, 57.1, 57.6)))); }
function house(ctx, cam, t, P) {
  const x0 = HOUSE - 190, x1 = HOUSE + 180, top = GY - 30 - 1.0 * MH, base = GY - 24;
  const [ax, ay, z] = K.proj(cam, x0, top, 1), [bx, by] = K.proj(cam, x1, base, 1);
  if (bx < -300 || ax > K.W + 300) return null;
  { const [px, py] = K.proj(cam, HOUSE + 300, base - 10, 1); palm(ctx, px, py, 1.85 * MH * z, 0.08, P, t, 77, { rimA: P.lamp * 0.3 }); }
  // courtyard wall to the right
  const [cx1, cy0] = K.proj(cam, HOUSE + 520, base - 0.42 * MH, 1);
  ctx.fillStyle = K.shade(P.mud, -0.08); ctx.fillRect(bx, cy0, cx1 - bx, by - cy0);
  ctx.fillStyle = P.mud; ctx.fillRect(ax, ay, bx - ax, by - ay);
  ctx.save(); ctx.beginPath(); ctx.rect(ax, ay, bx - ax, by - ay); ctx.clip();
  ctx.strokeStyle = K.rgba(P.mudD, 0.4); ctx.lineWidth = Math.max(1, 1.5 * z);
  for (let k = 1; k < 9; k++) { const yy = ay + ((by - ay) * k) / 9; ctx.beginPath(); ctx.moveTo(ax, yy); ctx.lineTo(bx, yy + Math.sin(k * 2) * 2 * z); ctx.stroke(); }
  const sh = ctx.createLinearGradient(0, ay, 0, by); sh.addColorStop(0, K.rgba(P.mudD, 0)); sh.addColorStop(1, K.rgba(P.mudD, 0.5)); ctx.fillStyle = sh; ctx.fillRect(ax, ay, bx - ax, by - ay);
  ctx.restore();
  // parapet + beam ends
  ctx.fillStyle = K.shade(P.mud, 0.06); ctx.fillRect(ax - 6 * z, ay - 16 * z, bx - ax + 12 * z, 18 * z);
  ctx.fillStyle = K.shade(P.thatch, -0.3);
  for (let X = x0 + 30; X < x1; X += 60) { const [px] = K.proj(cam, X, 0, 1); ctx.beginPath(); ctx.ellipse(px, ay + 10 * z, 5 * z, 5 * z, 0, 0, K.TAU); ctx.fill(); }
  // window (lit at night)
  const [wx0, wy0] = K.proj(cam, HOUSE - 120, top + 70, 1), [wx1, wy1] = K.proj(cam, HOUSE - 70, top + 120, 1);
  ctx.fillStyle = K.mix('#1a1222', '#ffc46c', P.lamp * 0.9); ctx.fillRect(wx0, wy0, wx1 - wx0, wy1 - wy0);
  ctx.strokeStyle = K.shade(P.mudD, -0.3); ctx.lineWidth = 3 * z; ctx.strokeRect(wx0, wy0, wx1 - wx0, wy1 - wy0);
  ctx.beginPath(); ctx.moveTo((wx0 + wx1) / 2, wy0); ctx.lineTo((wx0 + wx1) / 2, wy1); ctx.stroke();
  // door: the opening shows the warm light inside when the leaf swings open (hinged on its left side)
  const [dx0, dy0] = K.proj(cam, DOOR_H - 36, base - 0.8 * MH, 1), [dx1, dy1] = K.proj(cam, DOOR_H + 36, base, 1);
  const op = doorOpenAt(t), dw = dx1 - dx0;
  ctx.fillStyle = K.mix('#140c12', '#ffc878', 0.9); ctx.fillRect(dx0, dy0, dw, dy1 - dy0);
  const leafW = dw * Math.cos(op * 1.35);
  ctx.fillStyle = K.mix('#5a3a24', P.mudD, 0.35); ctx.fillRect(dx0, dy0, Math.max(2 * z, leafW), dy1 - dy0);
  ctx.strokeStyle = K.rgba('#000000', 0.3); ctx.lineWidth = 1.5 * z;
  for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(dx0 + (leafW * k) / 4, dy0); ctx.lineTo(dx0 + (leafW * k) / 4, dy1); ctx.stroke(); }
  if (op > 0.02) {
    // the leaf seen open towards us (a thin panel to the left)
    ctx.fillStyle = K.mix('#6a4428', P.mudD, 0.3); ctx.fillRect(dx0 - dw * Math.sin(op * 1.35) * 0.55, dy0, dw * Math.sin(op * 1.35) * 0.55, dy1 - dy0);
  }
  ctx.strokeStyle = K.shade(P.mudD, -0.35); ctx.lineWidth = 4 * z; ctx.strokeRect(dx0, dy0, dw, dy1 - dy0);
  // a water jar by the door
  const [jx, jy] = K.proj(cam, DOOR_H + 80, base + 4, 1);
  ctx.fillStyle = K.mix('#9a5a38', P.mudD, 0.3); ctx.beginPath(); ctx.ellipse(jx, jy - 26 * z, 18 * z, 24 * z, 0, 0, K.TAU); ctx.fill(); ctx.fillRect(jx - 7 * z, jy - 58 * z, 14 * z, 12 * z);
  return { win: [(wx0 + wx1) / 2, (wy0 + wy1) / 2], ww: wx1 - wx0, door: [(dx0 + dx1) / 2, (dy0 + dy1) / 2], dw, op, roof: [(ax + bx) / 2, ay - 20 * z], z };
}
function houseLight(ctx, Hh, P, t) {
  if (!Hh) return;
  const fl = 0.9 + 0.07 * Math.sin(t * 6.1) + 0.03 * Math.sin(t * 15.3);
  if (P.lamp > 0.01) { K.glow(ctx, Hh.win[0], Hh.win[1], Hh.ww * 4, '#ffb050', 0.4 * P.lamp * fl); K.glow(ctx, Hh.win[0], Hh.win[1], Hh.ww * 1.4, '#ffe6a8', 0.4 * P.lamp * fl); }
  if (Hh.op > 0.02) {
    K.glow(ctx, Hh.door[0], Hh.door[1] + Hh.dw * 0.8, Hh.dw * 4, '#ffb860', 0.5 * Hh.op * fl, 'lighter', 0.6);
    // the light spilling on the ground in front of the door
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.3 * Hh.op;
    const g = ctx.createLinearGradient(0, Hh.door[1] + Hh.dw * 0.9, 0, Hh.door[1] + Hh.dw * 3.2); g.addColorStop(0, '#ffb860'); g.addColorStop(1, 'rgba(255,184,96,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(Hh.door[0] - Hh.dw * 0.5, Hh.door[1] + Hh.dw * 1.05); ctx.lineTo(Hh.door[0] + Hh.dw * 0.5, Hh.door[1] + Hh.dw * 1.05); ctx.lineTo(Hh.door[0] + Hh.dw * 1.6, Hh.door[1] + Hh.dw * 3.2); ctx.lineTo(Hh.door[0] - Hh.dw * 1.6, Hh.door[1] + Hh.dw * 3.2); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
}
function palmsAlong(ctx, cam, t, P, front) {
  if (!front) {
    for (const p of PALMS) { const [x, y, z] = K.proj(cam, p.X, p.Y, 1); if (x < -400 || x > K.W + 400) continue; palm(ctx, x, y, p.h * z, p.lean, P, t, p.i, { rimA: 0.35 * (P.lamp > 0.5 ? 1 : 0.4) }); }
  } else {
    for (const p of FRONT) {
      const [x, y, z] = K.proj(cam, p.X, GY + 300, 1.3);
      if (x < -500 || x > K.W + 500) continue;
      palm(ctx, x, y, p.h * z, p.lean, P, t, p.i, { col: K.shade(P.palm, -0.35) });
    }
  }
}
function world(ctx, cam, t, P, actors, o = {}) {
  sky(ctx, cam, t, P);
  land(ctx, cam, t, P);
  rocks(ctx, cam, P, false);
  const M = mosque(ctx, cam, t, P), Hh = house(ctx, cam, t, P);
  palmsAlong(ctx, cam, t, P, false);
  mosqueLight(ctx, M, P, t);
  houseLight(ctx, Hh, P, t);
  if (o.prints) o.prints();
  rocks(ctx, cam, P, true);
  actors.sort((a, b) => a.Y - b.Y).forEach((a) => a.f(M, Hh));
  if (o.heat) heat(ctx, cam, t, o.heat);
  if (o.front !== false) palmsAlong(ctx, cam, t, P, true);
  return { M, Hh };
}
// heat shimmer: rows of the picture wobble sideways (the canvas is redrawn onto itself), with a pale glare
function heat(ctx, cam, t, a) {
  const y0 = Math.max(0, cam.hy - 160), y1 = Math.min(K.H, cam.hy + 420 * cam.z);
  for (let y = y0; y < y1; y += 3) {
    const f = Math.sin(Math.PI * (y - y0) / (y1 - y0)), dx = a * 2.6 * f * Math.sin(y * 0.035 + t * 7) * (0.6 + 0.4 * Math.sin(y * 0.011 - t * 2.3));
    ctx.drawImage(ctx.canvas, 0, y, K.W, 3, dx, y, K.W, 3);
  }
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.08 * a;
  const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(255,250,230,0)'); g.addColorStop(0.5, 'rgba(255,250,230,1)'); g.addColorStop(1, 'rgba(255,250,230,0)');
  ctx.fillStyle = g; ctx.fillRect(0, y0, K.W, y1 - y0); ctx.restore();
}

// ------------------------------------------------------------------ the donkey
function donkey(ctx, x, y, s, facing, t, light) {
  const cw = Math.ceil(s * 1.7), ch = Math.ceil(s * 1.25), ox = cw * 0.5, oy = ch - s * 0.05;
  if (!DKC || DKC.width < cw || DKC.height < ch) [DKC, DKX] = K.mk(Math.max(cw, DKC?.width || 0), Math.max(ch, DKC?.height || 0));
  const c = DKX;
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.clearRect(0, 0, DKC.width, DKC.height);
  c.setTransform(s, 0, 0, s, ox, oy); c.lineCap = 'round'; c.lineJoin = 'round';
  const col = '#8e8a86', dark = '#6a6662', light2 = '#cfc8bc';
  const leg = (hx, far, lift = 0) => {
    const cl = far ? dark : col;
    c.strokeStyle = cl; c.lineWidth = 0.055; c.beginPath(); c.moveTo(hx, -0.44); c.lineTo(hx + 0.01, -0.22 - lift); c.stroke();
    c.lineWidth = 0.04; c.beginPath(); c.moveTo(hx + 0.01, -0.22 - lift); c.lineTo(hx, -0.03 - lift); c.stroke();
    c.fillStyle = '#2a2622'; c.beginPath(); c.roundRect(hx - 0.025, -0.045 - lift, 0.05, 0.045, 0.01); c.fill();
  };
  const stamp = Math.max(0, Math.sin(t * 2.1 + 1)) ** 30 * 0.05;
  leg(0.22, true); leg(-0.2, true, stamp);
  // tail swish
  const sw = Math.sin(t * 2.4) * 0.12 + Math.sin(t * 5.1) * 0.04;
  c.strokeStyle = dark; c.lineWidth = 0.02; c.beginPath(); c.moveTo(-0.33, -0.58); c.quadraticCurveTo(-0.4 + sw * 0.3, -0.45, -0.38 + sw, -0.3); c.stroke();
  c.fillStyle = '#3a3430'; c.beginPath(); c.ellipse(-0.38 + sw, -0.28, 0.02, 0.05, sw, 0, K.TAU); c.fill();
  // body
  c.fillStyle = col; c.beginPath(); c.ellipse(-0.02, -0.55, 0.34, 0.15, 0, 0, K.TAU); c.fill();
  c.fillStyle = light2; c.beginPath(); c.ellipse(-0.02, -0.46, 0.26, 0.06, 0, 0, K.TAU); c.fill();
  // neck + head (the head dips now and then to sniff the ground)
  const dip = K.ease.inOutSine(Math.max(0, Math.sin(t * 0.55 - 0.6)) ** 6), hx = 0.44 + dip * 0.05, hy = -0.78 + dip * 0.3;
  c.fillStyle = col; c.beginPath(); c.moveTo(0.2, -0.66); c.quadraticCurveTo(0.34, -0.8 + dip * 0.15, hx - 0.02, hy - 0.04); c.lineTo(hx + 0.04, hy + 0.06); c.quadraticCurveTo(0.34, -0.56 + dip * 0.1, 0.24, -0.46); c.closePath(); c.fill();
  // mane
  c.strokeStyle = '#4a4440'; c.lineWidth = 0.025; c.beginPath(); c.moveTo(0.2, -0.69); c.quadraticCurveTo(0.32, -0.82 + dip * 0.15, hx - 0.04, hy - 0.06); c.stroke();
  c.save(); c.translate(hx, hy); c.rotate(0.55 + dip * 0.6);
  c.fillStyle = col; c.beginPath(); c.ellipse(0.06, 0.02, 0.1, 0.055, 0, 0, K.TAU); c.fill();
  c.fillStyle = light2; c.beginPath(); c.ellipse(0.14, 0.035, 0.045, 0.04, 0, 0, K.TAU); c.fill();
  // ears (one twitches)
  const tw = Math.max(0, Math.sin(t * 1.7)) ** 12 * 0.5;
  c.fillStyle = col; c.beginPath(); c.ellipse(-0.04, -0.07, 0.022, 0.08, -0.5 - tw, 0, K.TAU); c.fill();
  c.fillStyle = dark; c.beginPath(); c.ellipse(-0.01, -0.075, 0.02, 0.075, -0.25, 0, K.TAU); c.fill();
  // halter
  c.strokeStyle = '#4a2e1c'; c.lineWidth = 0.012; c.beginPath(); c.ellipse(0.1, 0.02, 0.012, 0.055, 0, 0, K.TAU); c.stroke();
  c.restore();
  leg(0.24, false); leg(-0.18, false);
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.save(); c.globalCompositeOperation = 'source-atop';
  const lx = (light.dir ?? 1) * facing, gx = c.createLinearGradient(ox - lx * s * 0.4, 0, ox + lx * s * 0.4, 0);
  gx.addColorStop(0, 'rgba(30,16,20,0.3)'); gx.addColorStop(0.5, 'rgba(30,16,20,0.04)'); gx.addColorStop(1, K.rgba(light.key || '#fff0d2', 0.18));
  c.fillStyle = gx; c.fillRect(0, 0, cw, ch);
  if ((light.ambA ?? 0) > 0) { c.globalAlpha = light.ambA; c.fillStyle = light.amb; c.fillRect(0, 0, cw, ch); }
  c.restore();
  ctx.save(); ctx.globalAlpha = 0.4; ctx.drawImage(K.glowSprite('#000000'), x - s * 0.42, y - s * 0.035, s * 0.84, s * 0.07); ctx.restore();
  ctx.save(); ctx.translate(x, y); ctx.scale(facing, 1); ctx.drawImage(DKC, 0, 0, cw, ch, -ox, -oy, cw, ch); ctx.restore();
  // the halter ring (screen) for the tether rope
  const a = 0.55 + dip * 0.6, rx = hx + Math.cos(a) * 0.1 - Math.sin(a) * 0.05, ry = hy + Math.sin(a) * 0.1 + Math.cos(a) * 0.05;
  return [x + facing * rx * s, y + ry * s];
}

// ------------------------------------------------------------------ people helpers
function pathAt(t, kf) {
  if (t <= kf[0][0]) return { X: kf[0][1], Y: kf[0][2], dist: 0, moving: false };
  let dist = 0;
  for (let i = 0; i < kf.length - 1; i++) {
    const [ta, xa, ya] = kf[i], [tb, xb, yb] = kf[i + 1], L = Math.hypot(xb - xa, (yb - ya) * 1.6);
    if (t <= tb) { const u = (t - ta) / Math.max(1e-6, tb - ta); return { X: K.lerp(xa, xb, u), Y: K.lerp(ya, yb, u), dist: dist + L * u, moving: L > 1, dir: Math.sign(xb - xa) }; }
    dist += L;
  }
  const e = kf[kf.length - 1];
  return { X: e[1], Y: e[2], dist, moving: false };
}
function person(ctx, cam, X, Y, facing, pose, look, light, o = {}) {
  const [x, y, z] = K.proj(cam, X, Y, 1), s = MH * z;
  K.figure(ctx, x, y, s, facing, pose, look, light, { shadowA: o.shadowA ?? 0.4, alpha: o.alpha ?? 1 });
  return { x, y, s, top: y - s * 1.02, hand: (i) => [x + facing * pose.hands[i][0] * s, y + pose.hands[i][1] * s] };
}
const walk = (d, o = {}) => K.walkPose(d / MH, { stride: 0.62, lean: 0.05, ...o });
// footprints in the sand: each print is a small dent with a lit rim (no glow: only prints)
function print(ctx, cam, X, Y, dir, P, a = 1) {
  const [x, y, z] = K.proj(cam, X, Y, 1);
  if (x < -30 || x > K.W + 30 || a <= 0.01) return;
  ctx.save(); ctx.globalAlpha = a;
  ctx.fillStyle = K.rgba(K.shade(P.path, -0.5), 0.85); ctx.beginPath(); ctx.ellipse(x, y, 15 * z, 4.6 * z, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.rgba(K.shade(P.path, -0.25), 0.6); ctx.beginPath(); ctx.ellipse(x + dir * 8 * z, y - 0.5 * z, 5 * z, 3 * z, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.rgba(K.mix(P.path, '#ffffff', 0.45), 0.55); ctx.lineWidth = 1.4 * z; ctx.beginPath(); ctx.ellipse(x, y + 1 * z, 13 * z, 4 * z, 0, 0.1, Math.PI - 0.1); ctx.stroke();
  ctx.restore();
}
const STEP = 0.31 * MH;
// the row of prints left on the way to the mosque (from the house to the mosque) and the row of the way back
function rowThere(ctx, cam, P, xMin = 380, xMax = HOUSE - 60, a = 1) {
  for (let k = 0; ; k++) { const X = xMax - k * STEP * 0.5; if (X < xMin) break; print(ctx, cam, X, GY - 8 + (k % 2 ? 5 : -5), -1, P, a); }
}
function rowBack(ctx, cam, P, xFrom, xTo, a = 1) {
  for (let k = 0; ; k++) { const X = xFrom + k * STEP * 0.5; if (X > xTo) break; print(ctx, cam, X, GY + 12 + (k % 2 ? 5 : -5), 1, P, a); }
}

// ------------------------------------------------------------------ shots
const cam0 = () => K.makeCam();
function S1(ctx, t) {            // before dawn: the mosque, then the long swoop to his far house
  const cam = cam0(), P = PAL.night;
  cam.x = K.keys(t, [[0, 60], [4.4, 60], [8.3, HOUSE + 20], [9.6, HOUSE + 40]], K.ease.inOutSine);
  cam.z = K.keys(t, [[0, 0.62], [4.4, 0.62], [6.3, 0.32], [8.3, 0.72], [9.6, 0.8]], K.ease.inOutSine);
  cam.hy = K.keys(t, [[0, 1270], [4.4, 1270], [6.3, 1350], [8.3, 1200], [9.6, 1180]], K.ease.inOutSine);
  const { Hh } = world(ctx, cam, t, P, [], { front: t < 4 });
  if (Hh) ANCH.far = [Hh.roof[0], Hh.roof[1] - 50];
}
const NIGHT = [[9.6, DOOR_H, GY - 26], [10.05, DOOR_H, GY - 26], [10.8, DOOR_H - 20, GY], [11.6, DOOR_H - 40, GY], [17.4, DOOR_H - 40 - 196 * 5.8, GY]];
function S2(ctx, t) {            // darkness: out of his door, the walk under the stars
  const cam = cam0(), p = pathAt(t, NIGHT), P = t < 13.4 ? PAL.night : PAL.deep;
  if (t < 13.4) {
    cam.z = 1.45; cam.x = K.keys(t, [[9.6, DOOR_H + 40], [11.4, DOOR_H + 20], [13.4, DOOR_H - 240]], K.ease.inOutSine); cam.hy = 900;
  } else { cam.z = 1.3; cam.x = p.X - 130; cam.hy = 940 + 8 * Math.sin(t * 0.7); }
  const alpha = K.ease.inOutSine(K.prog(t, 10.0, 10.45));
  const actors = [{ Y: p.Y, f: () => {
    const pose = p.moving ? walk(p.dist) : K.standPose({ headTilt: 0.05 });
    const fig = person(ctx, cam, p.X, p.Y, -1, pose, LK.hero, { ...P.light, rim: t < 11.4 ? '#ffc27a' : P.light.rim, rimA: t < 11.4 ? 0.8 : P.light.rimA }, { alpha });
    ANCH.never = [fig.x, fig.top - 40];
  } }];
  world(ctx, cam, t, P, actors);
}
const NOON = (t) => 2800 - 190 * (t - 17.4);
function S3(ctx, t) {            // the midday heat
  const cam = cam0(), P = PAL.noon, X = NOON(t);
  const close = t >= 21.4;
  if (!close) { cam.z = 1.32; cam.x = X - 120; cam.hy = 930; }
  else { cam.z = 5.0; cam.x = X - 30; cam.hy = -170 + 8 * Math.sin(t * 2); }
  const shade = K.ease.inOutSine(K.prog(t, 19.0, 19.5));
  const actors = [{ Y: GY, f: () => {
    const pose = walk(190 * (t - 17.4));
    if (shade > 0) pose.hands[1] = [K.lerp(pose.hands[1][0], 0.1, shade), K.lerp(pose.hands[1][1], -0.93, shade)];
    pose.headTilt = 0.06;
    const fig = person(ctx, cam, X, GY, -1, pose, LK.hero, P.light, { shadowA: 0.6 });
    if (!close) ANCH.never = [fig.x, fig.top - 40];
  } }];
  // dust kicked up at each step on the hot ground (close shot)
  world(ctx, cam, t, P, actors, { heat: close ? 1.4 : 1 });
  if (close) {
    K.emit(t, { rate: 1 / 0.62, life: 0.9, t0: 17.4, seed: 401 }, (k, age, u, r) => {
      const tk = 17.4 + k * 0.62, Xf = NOON(tk) - STEP * 0.3;
      const [x, y, z] = K.proj(cam, Xf, GY, 1);
      K.puff(ctx, x + age * 30 * z, y - age * 40 * z, (14 + age * 40) * z, '#f2dcb0', 0.35 * (1 - u), k, r(1) * 6);
    });
  }
}
// time-lapse at the mosque door: dawn, noon, sunset
const BEATS = [[24.0, 'dawn', LK.w1], [25.7, 'noon', LK.w2], [27.5, 'sunset', LK.w3]];
function S4(ctx, t) {
  let b = BEATS[0];
  for (const bb of BEATS) if (t >= bb[0] - 0.01) b = bb;
  const t0 = b[0], P = PAL[b[1]], cam = cam0();
  cam.z = 1.12; cam.x = DOOR_M + 120 - (t - t0) * 20; cam.hy = 1000;
  const hp = pathAt(t, [[t0, DOOR_M + 420, GY - 8], [t0 + 1.45, DOOR_M + 30, GY - 8], [t0 + 1.8, DOOR_M, GY - 28]]);
  const wp = pathAt(t, [[t0 - 0.6, DOOR_M + 300, GY - 12], [t0 + 0.6, DOOR_M + 20, GY - 12], [t0 + 0.9, DOOR_M, GY - 30]]);
  const inA = (p) => 1 - K.ease.inOutSine(K.clamp((DOOR_M + 40 - p.X) / 40 + (p.Y < GY - 20 ? 0.5 : 0)));
  const actors = [
    { Y: wp.Y, f: () => person(ctx, cam, wp.X, wp.Y, -1, walk(wp.dist + 40), b[2], P.light, { alpha: inA(wp) }) },
    { Y: hp.Y + 1, f: () => person(ctx, cam, hp.X, hp.Y, -1, walk(hp.dist), LK.hero, P.light, { alpha: inA(hp) }) },
  ];
  world(ctx, cam, t, P, actors, { front: false });
}
// S5/S6 the conversation outside the mosque (afternoon)
const HERO5 = [[29.4, DOOR_M, GY - 28], [29.9, DOOR_M + 40, GY - 6], [30.8, DOOR_M + 200, GY - 6]];
const ADV5 = [[29.4, DOOR_M + 760, GY - 2], [31.0, DOOR_M + 400, GY - 2]];
const DONKEY_X = DOOR_M - 330, PEG_X = DOOR_M - 190;
function talkActors(ctx, cam, t, P, close) {
  const ph = pathAt(t, HERO5), pa = pathAt(t, ADV5);
  const heroFacing = 1;
  return [
    { Y: GY - 40, f: () => {   // the donkey, tethered to a peg by the wall
      const [x, y, z] = K.proj(cam, DONKEY_X, GY - 40, 1), ring = donkey(ctx, x, y, MH * z, 1, t, P.light);
      const [px, py] = K.proj(cam, PEG_X, GY - 40, 1);
      ctx.fillStyle = '#4a3020'; ctx.fillRect(px - 3 * z, py - 26 * z, 6 * z, 26 * z);
      ctx.save(); ctx.strokeStyle = '#4a3420'; ctx.lineWidth = Math.max(1, 2.2 * z); ctx.beginPath(); ctx.moveTo(px, py - 22 * z); ctx.quadraticCurveTo((px + ring[0]) / 2, Math.max(py, ring[1]) + 10 * z, ring[0], ring[1]); ctx.stroke(); ctx.restore();
    } },
    { Y: pa.Y, f: () => {
      let pose;
      if (pa.moving) pose = walk(pa.dist);
      else {
        const point = K.ease.inOutSine(K.prog(t, 31.5, 31.9)) * (1 - K.ease.inOutSine(K.prog(t, 32.9, 33.3)));
        const open = K.ease.inOutSine(K.prog(t, 33.4, 33.8)) * (1 - K.ease.inOutSine(K.prog(t, 35.2, 35.7)));
        pose = K.standPose({ lean: 0.03 + 0.04 * open, headTilt: -0.04 * point });
        pose.hands[1] = [K.lerp(K.lerp(0.02, 0.36, point), 0.26, open), K.lerp(K.lerp(-0.49, -0.72, point), -0.58, open)];
      }
      const fig = person(ctx, cam, pa.X, pa.Y, pa.moving ? -1 : -1, pose, LK.adv, P.light);
      ANCH.donkey = [fig.x + 40, fig.top - 36];
    } },
    { Y: ph.Y + 1, f: () => {
      let pose;
      if (ph.moving) pose = walk(ph.dist);
      else {
        const chest = K.ease.inOutSine(K.prog(t, 37.2, 37.6)) * (1 - K.ease.inOutSine(K.prog(t, 40.6, 41.1)));
        const shake = t > 37.7 && t < 39.2 ? 0.07 * Math.sin((t - 37.7) * 13) * (1 - K.prog(t, 37.7, 39.2)) : 0;
        const point = K.ease.inOutSine(K.prog(t, 41.7, 42.2));
        pose = K.standPose({ headTilt: shake + (t < 37 ? 0.03 * Math.sin(t * 1.3) : 0), lean: -0.02 + 0.02 * Math.sin(t * 0.9) });
        if (chest > 0) pose.hands[1] = [K.lerp(0.02, 0.09, chest), K.lerp(-0.49, -0.7, chest)];
        // an open hand sweeping low along the road (his walk), never raised to the sky
        const sweep = K.ease.inOutSine(K.prog(t, 42.2, 43.4));
        if (point > 0) pose.hands[1] = [K.lerp(0.04, K.lerp(0.16, 0.3, sweep), point), K.lerp(-0.49, K.lerp(-0.58, -0.52, sweep), point)];
      }
      const alpha = K.ease.inOutSine(K.prog(t, 29.45, 29.85));
      const fig = person(ctx, cam, ph.X, ph.Y, heroFacing, pose, LK.hero, P.light, { alpha });
      ANCH.notlike = [fig.x, fig.top - 36]; ANCH.steps = [fig.x, fig.top - 36];
    } },
  ];
}
function S5(ctx, t) {
  const cam = cam0(), P = PAL.aft;
  cam.z = K.keys(t, [[29.4, 1.12], [37, 1.2]], K.ease.linear); cam.x = K.keys(t, [[29.4, DOOR_M + 60], [31, DOOR_M + 110], [37, DOOR_M + 120]], K.ease.inOutSine); cam.hy = 990;
  world(ctx, cam, t, P, talkActors(ctx, cam, t, P, false));
}
function S6(ctx, t) {
  const cam = cam0(), P = PAL.aft;
  cam.z = K.keys(t, [[37, 1.9], [43.6, 2.02]], K.ease.linear); cam.x = K.keys(t, [[37, DOOR_M + 270], [41.4, DOOR_M + 280], [43.6, DOOR_M + 330]], K.ease.inOutSine); cam.hy = 790;
  world(ctx, cam, t, P, talkActors(ctx, cam, t, P, true));
}
// close on his feet: the way there (walking left) then the way back (walking right) beside the first prints
function S6b(ctx, t) {
  const back = t >= 45.5, P = back ? pal(t, [[45.5, 'aft'], [47.4, 'sunset']]) : PAL.aft, cam = cam0();
  const X = back ? 2000 + 196 * (t - 45.5) : 2400 - 196 * (t - 43.6);
  cam.z = 4.6; cam.x = X + (back ? -40 : 40); cam.hy = -150;
  const actors = [{ Y: GY, f: () => person(ctx, cam, back ? X : X, back ? GY + 12 : GY - 8, back ? 1 : -1, walk(196 * (t - (back ? 45.5 : 43.6))), LK.hero, P.light) }];
  world(ctx, cam, t, P, actors, { prints: () => {
    if (back) { rowThere(ctx, cam, P, 0, 4000); rowBack(ctx, cam, P, 1700, X - STEP * 0.35); }
    else rowThere(ctx, cam, P, X + STEP * 0.35, 4000);
  } });
  ANCH.steps = [K.W / 2, 560];
}
// dusk: the walk home along the two rows of prints; the door opens, he goes in, the night deepens
const HOME = [[47.4, HOUSE - 1760, GY + 12], [56.3, DOOR_H - 70, GY + 12], [56.7, DOOR_H, GY - 6], [57.2, DOOR_H, GY - 26]];
function S7(ctx, t) {
  const cam = cam0(), P = pal(t, [[47.4, 'sunset'], [52, 'dusk'], [60, 'night'], [68, 'deep']]);
  const p = pathAt(t, HOME);
  cam.z = K.keys(t, [[47.4, 1.15], [50.5, 1.0], [55, 0.66], [74.4, 0.6]], K.ease.inOutSine);
  cam.x = K.keys(t, [[47.4, HOUSE - 1700], [50.5, HOUSE - 1150], [55, HOUSE - 420], [74.4, HOUSE - 380]], K.ease.inOutSine);
  cam.hy = K.keys(t, [[47.4, 860], [50.5, 960], [55, 1270], [74.4, 1300]], K.ease.inOutSine);
  const alpha = 1 - K.ease.inOutSine(K.prog(t, 56.75, 57.2));
  const actors = [{ Y: p.Y, f: () => { if (alpha > 0.01) person(ctx, cam, p.X, p.Y, 1, p.moving ? walk(p.dist) : K.standPose(), LK.hero, { ...P.light, rim: t > 55.9 ? '#ffc27a' : P.light.rim, rimA: t > 55.9 ? 0.85 : P.light.rimA }, { alpha }); } }];
  world(ctx, cam, t, P, actors, { prints: () => { rowThere(ctx, cam, P, -2000, HOUSE - 60, 0.9); rowBack(ctx, cam, P, -2000, Math.min(p.X - STEP * 0.35, DOOR_H - 90), 0.9); } });
  ANCH.reply = [K.W / 2, 600];
}

const SHOTS = [[0, S1, 0], [9.6, S2, 0], [17.4, S3, 0], [24.0, S4, 0], [29.4, S5, 0], [37.0, S6, 0], [43.6, S6b, 0], [47.4, S7, 0]];
// cuts are designed: a short dip to black between the night and the day (time passing), and soft cross-fades
const DIPS = [[13.4, 0.35], [17.4, 0.5], [21.4, 0.25], [24.0, 0.4], [25.7, 0.3], [27.5, 0.3], [29.4, 0.4], [45.5, 0.4], [47.4, 0.45]];
function draw(ctx, t) {
  for (const k in ANCH) delete ANCH[k];
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][0]) i--;
  SHOTS[i][1](ctx, t);
  for (const [tb, d] of DIPS) {
    const a = 1 - Math.min(1, Math.abs(t - tb) / d);
    if (a > 0) { ctx.save(); ctx.globalAlpha = K.ease.inOutSine(a) * 0.92; ctx.fillStyle = '#05040a'; ctx.fillRect(0, 0, K.W, K.H); ctx.restore(); }
  }
}
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(K.W, K.H);
  buildScenery();
}
function labelAt(key) { return ANCH[key] || null; }

// ------------------------------------------------------------------ time map (pipeline/vo_retime.py)
// The voice-over needs more time on some lines: the shots play slower between those caption starts.
// Pairs [new time, old time]; the shots keep their old times, the captions and sounds (scene json) use the new ones.
const __TW = [[0.000, 0.000], [4.750, 4.750], [8.028, 7.000], [75.428, 74.400]];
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
  style: 'journey', setup, draw: __twDraw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 250, bottom: 860 }, hookBias: 0.1,
  endRegion: { top: 220, bottom: 1170 }, endBias: 0.2,
  scrim: 0.36, vignette: 0.5, grain: 0.05,
};
