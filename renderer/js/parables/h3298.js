// h3298 «عجبا لأمر المؤمن، إن أمره كله خير…» (Suhayb; Muslim) : STORY EPISODE for a SAYING (everyday situations, no named
// people, no claimed historical event). Built only from the hadith and its HadeethEnc explanation: «إن أصابته سرّاءُ شكرَ
// اللهَ عليها… وإن أصابته ضراءُ صبرَ واحتسب الأجر على الله… فهو في أجر على كل حال» (+ benefits: «الشكر عند السراء، والصبر
// على الضراء من خصال المؤمنين»، «الإيمان بقضاء الله وقدره يجعل المؤمن في رضا كامل على كل أحواله»).
// One day of a farmer on his mountain terraces (pomegranate orchard), from dawn to dusk:
//   0   cover: under his laden tree, before four full baskets, his hand on his chest in thanks (the title over it);
//   1   dawn over the valley and the terraced slopes; he comes out of his stone house with an empty basket (narrator line);
//   2   he walks along the terrace path by the water runnel; a neighbour passes and they raise their hands   «عجبا لأمر المؤمن…»
//   3   he picks pomegranates into his basket; later the fourth full basket joins the row      «وليس ذاك لأحد إلا للمؤمن»
//   4   a good harvest: he holds one fruit, sets it back, raises his palms, then his hand on his chest
//                                                                                «إن أصابته سراء شكر، فكان خيرا له»
//   5   afternoon: a strong wind sweeps the terraces (clouds, leaves flying); he walks on, holding his head-cloth;
//   6   his lower trees: the wind has thrown their fruit on the ground (a calm loss: nobody is hurt, nothing is shown
//       falling); he stops, his hand on his chest, his head lowered: he is patient     «وإن أصابته ضراء صبر، فكان خيرا له»
//   7   he kneels and calmly gathers what he can into his basket; then he sits up, calm, as the wind drops
//   8   sunset: he walks home with his basket;
//   9   dusk at his door, the day's baskets by him; the camera pulls back over the valley (hadith page, source).
// Adult men only, faceless. The farmer = olive robe, white head-cloth, black beard, sleeves rolled; the neighbour = grey
// robe, cream cloak, white turban, white beard, a staff. Nothing for Allah (the thanks and the patience are his own
// gestures; nothing comes from the sky), never the Prophet ﷺ, nothing of the unseen (no reward drawn). No text here:
// every string comes from render_data.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920, PS = 1.5;
const EDGE = GY + 116, CHY = GY + 54, CHW = 18;
let K, D, BUF, BUFX;
const ANCH = {}, A = {}, VWIN = [];

const LK = {
  M: { skin: '#b88a64', beard: '#2a1d14', robe: '#5f6f3c', wrap: '#f1e9d8', wrapStyle: 'ghutra', trousers: '#3b3628', rolled: true },
  N: { skin: '#c49a76', beard: '#e2dcd0', robe: '#8a8478', robe2: '#d8cdb6', cloak: true, wrap: '#f4efe4', wrapStyle: 'turban', trousers: '#4a4238', staff: '#6a4a2c' },
};
const RED = '#b0302a', REDL = '#e2604c', REDD = '#6e1a16';

// ------------------------------------------------------------------ time of day
const BASEP = { top: '#3f72b6', mid: '#8fb4da', low: '#e6dcc4', hor: '#f6e2b8', sunA: 1, sunX: 0.8, sunH: 420, cloudA: 0.7, c0: 1, c1: 0, c2: 0,
  grade: '#fff0d8', gradeA: 0.1, rim: '#ffe2b0', rimA: 0.6, key: '#fff2d8', keyA: 0.18, dir: 1, hazeC: '#e8e0cc', hazeA: 0.3, dust: 0.22,
  shadowA: 0.42, glowC: '#ffe0a8', glowA: 0.08, shadowL: 1.1, mist: 0.1, star: 0, win: 0, leafL: '#8cae4c', leafD: '#3c5a26' };
const T = (o) => ({ ...BASEP, ...o });
const TOD = {
  dawn: T({ top: '#2c3868', mid: '#7a6c9a', low: '#dc9e8e', hor: '#ffcc9c', sunA: 0, sunX: 0.78, sunH: -20, cloudA: 0.55, c0: 0, c1: 1, grade: '#dca8a8', gradeA: 0.28,
    rim: '#ffb894', rimA: 0.5, key: '#ffd2b4', keyA: 0.08, hazeC: '#c4a2b8', hazeA: 0.55, dust: 0.06, shadowA: 0.24, glowC: '#ffae80', glowA: 0.16, shadowL: 0.5, mist: 1, star: 0.3, win: 0.85,
    leafL: '#7c8a5c', leafD: '#34402e' }),
  sunrise: T({ top: '#40568e', mid: '#b29cae', low: '#ffc490', hor: '#ffe0aa', sunA: 1, sunX: 0.78, sunH: 110, cloudA: 0.6, c0: 0.2, c1: 0.8, grade: '#ffcfa0', gradeA: 0.2,
    rim: '#ffbe80', rimA: 0.85, key: '#ffe0b8', keyA: 0.16, hazeC: '#f0c6aa', hazeA: 0.45, dust: 0.3, shadowA: 0.36, glowC: '#ffbe70', glowA: 0.2, shadowL: 1.7, mist: 0.6, win: 0.2,
    leafL: '#a8b05a', leafD: '#40562a' }),
  morning: T({}),
  wind: T({ top: '#4c5a6c', mid: '#7c8898', low: '#aeb0aa', hor: '#c8c2b0', sunA: 0, sunH: 380, cloudA: 1, c0: 0.25, c1: 0, c2: 1, grade: '#c4cad2', gradeA: 0.24,
    rim: '#dfe4ea', rimA: 0.22, key: '#e8ecf0', keyA: 0.08, hazeC: '#a8aca8', hazeA: 0.5, dust: 0.4, shadowA: 0.22, glowC: '#d8dce0', glowA: 0, shadowL: 0.15, mist: 0.15,
    leafL: '#7e9050', leafD: '#33462a' }),
  golden: T({ top: '#465c9a', mid: '#bc98a6', low: '#ffb884', hor: '#ffd49a', sunA: 1, sunX: 0.16, sunH: 150, cloudA: 0.75, c0: 0, c1: 1, grade: '#ffcf9c', gradeA: 0.2,
    rim: '#ffb46c', rimA: 0.92, key: '#ffd6a8', keyA: 0.18, hazeC: '#f2b890', hazeA: 0.45, dust: 0.35, shadowA: 0.36, glowC: '#ffb060', glowA: 0.24, shadowL: 1.8, dir: -1, mist: 0.25, win: 0.15,
    leafL: '#b4ae52', leafD: '#44502a' }),
  dusk: T({ top: '#1c2450', mid: '#55487a', low: '#c27488', hor: '#ee9c7e', sunA: 0, sunX: 0.16, sunH: -40, cloudA: 0.5, c0: 0, c1: 1, grade: '#b09ab8', gradeA: 0.32,
    rim: '#ff9e86', rimA: 0.45, key: '#ffc0a0', keyA: 0.08, hazeC: '#806884', hazeA: 0.5, dust: 0.06, shadowA: 0.22, glowC: '#ff9a70', glowA: 0.14, shadowL: 0.5, dir: -1, mist: 0.75, star: 0.6, win: 1,
    leafL: '#6a6a58', leafD: '#2a2e2a' }),
};
function todAt(t) {
  return K.palAt(t, [[5.4, TOD.dawn], [9.4, TOD.dawn], [14.6, TOD.sunrise], [20, TOD.morning], [28.8, TOD.morning], [31.4, TOD.wind], [42.6, TOD.wind],
    [47.4, TOD.golden], [51.0, TOD.golden], [57, TOD.dusk], [64, TOD.dusk]]);
}
// the wind: a breeze, then the strong afternoon wind (29–42 s), then calm
const windAt = (t) => 0.1 + 0.9 * pulse(t, 29.0, 30.8, 38.6, 42.4);

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const REST = [[-0.02, -0.5], [0.02, -0.49]], CHEST = [0.07, -0.66], HIP = [0.05, -0.47];
const breathe = (t, ph = 0) => 0.006 * Math.sin(t * 1.9 + ph);
const cm = (X, z, hy) => ({ x: X, y: 0, z, hy, cx: W / 2 });
function camA(ctx, X, z, sy, Y = GY) { const c = cm(X, z, sy - Y * z); c.ctx = ctx; return c; }
function light(P) { return { dir: P.dir, rim: P.rim, rimA: P.rimA, key: P.key, keyA: P.keyA, amb: '#2a2436', ambA: 0.06 + 0.12 * P.star, shadow: '#24182a', tex: 0.12 }; }
function toLocal(a, X, Y) { const s = MH * (a.sc || 1), f = Math.sign(a.facing) || 1; return [((X - a.X) / s) * f, (Y - a.Y) / s]; }
function handScr(a, i) { const h = a.pose._hands?.[i] || a.pose.hands[i]; return [a.sx + a.facing * h[0] * a.s, a.sy + h[1] * a.s]; }
function castShadow(ctx, sx, sy, s, P, al = 1) {
  const L = P.shadowL;
  if (L <= 0.05) return;
  ctx.save(); ctx.globalAlpha = 0.2 * Math.min(1, L) * al;
  ctx.translate(sx, sy); ctx.transform(1, 0, -P.dir * L * 0.9, 0.12, 0, 0);
  ctx.drawImage(K.glowSprite('#1a0e06'), -s * 0.16, -s * 1.0, s * 0.32, s * 1.0);
  ctx.restore();
}
function man(ctx, cam, a, P) {
  const [x, y, z] = K.proj(cam, a.X, a.Y, 1), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  a.sx = x; a.sy = y; a.s = s;
  if (x < -s || x > W + s || al <= 0.01) return a;
  castShadow(ctx, x, y, s, P, al);
  K.figure(ctx, x, y, s, a.facing, a.pose, a.look, light(P), { shadowA: P.shadowA * al, alpha: al });
  return a;
}
const walk = (a, dist, lean = 0.05) => { a.pose = K.walkPose(dist / MH, { lean }); return a; };
const actorItem = (cam, P, a) => ({ Y: a.Y, f: () => { man(cam.ctx, cam, a, P); if (a.draw && (a.alpha ?? 1) > 0.01) a.draw(cam.ctx, cam, a); } });

// ------------------------------------------------------------------ painting (setup)
function paintClouds() {
  const base = K.paintSky({ w: 2160, h: 900, seed: 83, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.18, y1: 0.85, cover: 0.36, col: '#c9cfdc', lit: '#ffffff', litBottom: 0.75, sx: 640, sy: 70, flat: false } });
  const storm = K.paintSky({ w: 2160, h: 900, seed: 87, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.05, y1: 0.95, cover: 0.62, col: '#5e6674', lit: '#9aa2ae', litBottom: 0.35, sx: 520, sy: 90, flat: false, dens: 1.3 } });
  return [base, K.tint(base, '#ff9c70', 0.6, { lift: '#ff8a70', liftA: 0.14 }), storm];
}
function paintFar() {
  const r1 = K.paintRidge({ w: 2600, h: 600, seed: 41, top: 250, amp: 170, cells: 3, oct: 4, stops: [[0, '#97a2bc'], [0.5, '#8794b0'], [1, '#7a88a2']], paint: 0.4, rim: { col: '#fff2e2', a: 0.3, w: 2 },
    deco: (x, ry) => { for (let i = 0; i < 70; i++) { const u = K.rnd(i, 3) * 2600, y = ry(u); K.dab(x, u, y + 30 + K.rnd(i, 4) * 120, 60 + K.rnd(i, 5) * 160, 4, -0.5 + K.rnd(i, 6), 'rgba(250,246,240,1)', 0.18, i, 3); } } });
  A.far1 = { variants: [r1.c], p: 0.03, x0: -1300, y0: -640, tile: true };
  const r2 = K.paintRidge({ w: 2800, h: 620, seed: 47, top: 230, amp: 120, cells: 4, oct: 4, stops: [[0, '#7e8c90'], [0.4, '#6e7e78'], [1, '#62725c']], paint: 0.6, rim: { col: '#ffe8cc', a: 0.22, w: 2 } });
  A.far2 = { variants: [r2.c], p: 0.08, x0: -1400, y0: -470, tile: true };
}
// the far side of the valley: a terraced slope (fields stepping down, stone walls, trees), a village with a minaret
const VW = 3000, VH = 1000, VY0 = -300, VP = 0.25;
function vTop(u) { return 180 + 70 * (K.fbm1((u / VW) * 5, 61, 3, 5) - 0.5) * 2 - 120 * Math.exp(-(((u - 1500) / 520) ** 2)); }
function vRow(j, u) { return vTop(u) + 18 + j * (15 + j * 0.85) + 5 * Math.sin(u / 160 + j * 1.7); }
function paintValley() {
  const [c, x] = K.mk(VW, VH);
  x.beginPath(); x.moveTo(0, VH); for (let u = 0; u <= VW; u += 6) x.lineTo(u, vTop(u)); x.lineTo(VW, VH); x.closePath();
  const g = x.createLinearGradient(0, 60, 0, VH); g.addColorStop(0, '#8a9a76'); g.addColorStop(0.5, '#6e8a58'); g.addColorStop(1, '#55703e');
  x.fillStyle = g; x.fill();
  x.save(); x.clip();
  const FIELD = ['#8ea65a', '#b4aa6a', '#7a9450', '#a6b062', '#c2b27a'];
  for (let j = 0; j < 40; j++) {
    const gap = 15 + j * 0.85;
    x.strokeStyle = K.rgba(FIELD[(j * 7) % 5], 0.42); x.lineWidth = gap * 0.8;
    x.beginPath(); for (let u = 0; u <= VW; u += 8) x.lineTo(u, vRow(j, u) + gap * 0.5); x.stroke();
    x.strokeStyle = K.rgba('#3e4a2c', 0.5); x.lineWidth = 2.6;
    x.beginPath(); for (let u = 0; u <= VW; u += 8) x.lineTo(u, vRow(j, u)); x.stroke();
    x.strokeStyle = K.rgba('#e6dcbc', 0.32); x.lineWidth = 1.6;
    x.beginPath(); for (let u = 0; u <= VW; u += 8) x.lineTo(u, vRow(j, u) + 2.6); x.stroke();
  }
  // zigzag paths
  x.strokeStyle = K.rgba('#e2d6b4', 0.4); x.lineWidth = 2;
  for (const u0 of [700, 2300]) { x.beginPath(); for (let j = 0; j < 26; j++) { const u = u0 + (j % 2 ? 60 : -60); x.lineTo(u, vRow(j, u)); } x.stroke(); }
  // trees along the terraces
  for (let i = 0; i < 1100; i++) {
    const u = K.rnd(i, 71) * VW, j = Math.floor(K.rnd(i, 72) * 34), y = vRow(j, u) - 3, r = 4 + K.rnd(i, 73) * 7 * (1 + j / 40);
    for (const ox of [0, VW, -VW]) {
      x.fillStyle = K.shade('#3e5a2c', (K.rnd(i, 74) - 0.5) * 0.25); x.beginPath(); x.arc(u + ox, y, r, 0, K.TAU); x.fill();
      x.fillStyle = K.rgba('#c8d890', 0.25); x.beginPath(); x.arc(u + ox - r * 0.3, y - r * 0.3, r * 0.5, 0, K.TAU); x.fill();
    }
  }
  // the village on the slope
  const houses = [];
  for (let i = 0; i < 60; i++) {
    const u = 1500 + (K.rnd(i, 81) - 0.5) * 760 * (0.4 + K.rnd(i, 82)), j = 1 + Math.floor(K.rnd(i, 83) * 13);
    houses.push({ u, j, y: vRow(j, u), w: 26 + K.rnd(i, 84) * 40, h: 20 + K.rnd(i, 85) * 26, col: ['#e2d2b2', '#d4bc94', '#eadfc8', '#c8ae88'][i % 4], i });
  }
  houses.sort((p, q) => p.y - q.y);
  for (const hs of houses) {
    const { u, y, w, h, col, i } = hs;
    x.fillStyle = K.shade(col, -0.25); x.fillRect(u + w * 0.5, y - h, w * 0.25, h + 2);
    x.fillStyle = col; x.fillRect(u - w * 0.5, y - h, w, h + 2);
    x.fillStyle = K.shade(col, 0.15); x.fillRect(u - w * 0.5 - 1, y - h - 3, w + 2, 4);
    for (let k = 0; k < Math.floor(w / 16); k++) {
      const wx = u - w * 0.5 + 6 + k * 15, wy = y - h * 0.55;
      x.fillStyle = '#4a3a2c'; x.fillRect(wx, wy, 4, 6);
      if (K.rnd(i * 5 + k, 86) < 0.55) VWIN.push([wx + 2, wy + 3, K.rnd(i * 5 + k, 87)]);
    }
  }
  // the minaret and the dome of the village mosque
  const mu = 1520, my = vRow(5, mu);
  x.fillStyle = '#efe6d2'; x.fillRect(mu - 7, my - 120, 14, 122); x.fillRect(mu - 11, my - 92, 22, 5); x.fillRect(mu - 5, my - 138, 10, 18);
  x.beginPath(); x.moveTo(mu - 7, my - 138); x.quadraticCurveTo(mu, my - 160, mu + 7, my - 138); x.fill();
  x.fillStyle = '#e6dcc4'; x.fillRect(mu + 14, my - 40, 70, 42); x.beginPath(); x.ellipse(mu + 49, my - 40, 26, 24, 0, Math.PI, 0); x.fill();
  VWIN.push([mu, my - 105, 0.9]);
  // the valley floor in shade
  const bg = x.createLinearGradient(0, 700, 0, VH); bg.addColorStop(0, 'rgba(40,56,36,0)'); bg.addColorStop(1, 'rgba(40,56,36,0.55)');
  x.fillStyle = bg; x.fillRect(0, 700, VW, 300);
  x.restore();
  A.valley = { variants: [c], p: VP, x0: -1500, y0: VY0, tile: true };
}
// his terrace: packed earth with grass along the back edge, a trodden path (tileable)
const GW = 2400, GY0 = FB - 46;
function paintGround() {
  const Hc = 460, [c, x] = K.mk(GW, Hc);
  const g = x.createLinearGradient(0, 0, 0, Hc); g.addColorStop(0, '#a89a64'); g.addColorStop(0.2, '#b49c70'); g.addColorStop(1, '#94784e');
  x.fillStyle = g; x.fillRect(0, 0, GW, Hc);
  for (let i = 0; i < 900; i++) {
    const cx = K.rnd(i, 11) * GW, cy = Math.pow(K.rnd(i, 12), 0.9) * Hc, L = (20 + K.rnd(i, 13) * 70) * (0.6 + cy / 400);
    for (const ox of [-GW, 0, GW]) K.dab(x, cx + ox, cy, L, 3 + cy / 140, 0, K.shade('#ab9268', (K.rnd(i, 14) - 0.5) * 0.24), 0.25, i + 3100, 3);
  }
  // the trodden path (lighter) where he walks
  x.fillStyle = 'rgba(236,214,170,0.16)'; x.fillRect(0, GY - GY0 - 22, GW, 44);
  // grass along the back edge and tufts
  for (let i = 0; i < 520; i++) {
    const cx = K.rnd(i, 15) * GW, back = i < 320, cy = back ? 2 + K.rnd(i, 16) * 26 : 40 + K.rnd(i, 16) * (Hc - 60), n = 4 + Math.floor(K.rnd(i, 17) * 5), hg = (back ? 16 : 8) + K.rnd(i, 18) * 16;
    x.strokeStyle = K.shade(back ? '#6e8a3c' : '#7e8a48', (K.rnd(i, 19) - 0.5) * 0.3); x.lineWidth = 2;
    for (let k = 0; k < n; k++) { const a = (k / (n - 1) - 0.5) * 1.2; for (const ox of [-GW, 0, GW]) { x.beginPath(); x.moveTo(cx + ox, cy); x.quadraticCurveTo(cx + ox + Math.sin(a) * hg * 0.4, cy - hg * 0.6, cx + ox + Math.sin(a) * hg, cy - hg * Math.cos(a)); x.stroke(); } }
  }
  for (let i = 0; i < 240; i++) {
    const cx = K.rnd(i, 21) * GW, cy = 30 + K.rnd(i, 22) * (Hc - 40), r = (1.5 + K.rnd(i, 23) * 3) * (0.6 + cy / 300);
    x.fillStyle = K.rgba('#4a3420', 0.22); x.beginPath(); x.ellipse(cx + r * 0.3, cy + r * 0.3, r * 1.3, r * 0.6, 0, 0, K.TAU); x.fill();
    x.fillStyle = K.shade('#a89070', (K.rnd(i, 24) - 0.5) * 0.4); x.beginPath(); x.ellipse(cx, cy, r * 1.2, r * 0.7, 0, 0, K.TAU); x.fill();
  }
  return c;
}
// dry-stone retaining wall: the front edge of his terrace drops to the lower terrace (tileable)
function stones(x, w, h, seed, col = '#a49580') {
  for (let y = 4, r = 0; y < h; r++) {
    const hh = 26 + K.rnd(r, seed) * 18;
    for (let u = -K.rnd(r, seed + 1) * 60; u < w; ) {
      const ww = 44 + K.rnd(r * 31 + Math.floor(u), seed + 2) * 60;
      x.fillStyle = K.shade(col, (K.rnd(r * 17 + Math.floor(u), seed + 3) - 0.5) * 0.24);
      x.beginPath(); x.roundRect(u + 2, y + 2, ww - 4, hh - 4, 8); x.fill();
      x.fillStyle = K.rgba('#fff6e6', 0.14); x.fillRect(u + 6, y + 3, ww - 12, 4);
      x.fillStyle = K.rgba('#20160c', 0.16); x.fillRect(u + 4, y + hh - 7, ww - 8, 4);
      u += ww;
    }
    y += hh;
  }
}
function paintWall() {
  const Hc = 760, [c, x] = K.mk(GW, Hc);
  x.fillStyle = '#4a3e30'; x.fillRect(0, 0, GW, Hc);
  stones(x, GW, Hc, 31);
  const sh = x.createLinearGradient(0, 0, 0, Hc); sh.addColorStop(0, 'rgba(20,14,8,0)'); sh.addColorStop(0.6, 'rgba(20,14,8,0.25)'); sh.addColorStop(1, 'rgba(20,14,8,0.55)');
  x.fillStyle = sh; x.fillRect(0, 0, GW, Hc);
  // the capstones and the grass hanging over the edge
  x.fillStyle = '#b6a68a'; x.fillRect(0, 0, GW, 12);
  for (let i = 0; i < 260; i++) {
    const cx = K.rnd(i, 35) * GW, hg = 14 + K.rnd(i, 36) * 30;
    x.strokeStyle = K.shade('#6a8438', (K.rnd(i, 37) - 0.5) * 0.3); x.lineWidth = 2.4;
    for (const ox of [-GW, 0, GW]) { x.beginPath(); x.moveTo(cx + ox, 2); x.quadraticCurveTo(cx + ox + 6, hg * 0.4, cx + ox + 3, hg); x.stroke(); }
  }
  for (let i = 0; i < 40; i++) { const cx = K.rnd(i, 38) * GW, cy = 60 + K.rnd(i, 39) * 500; for (const ox of [-GW, 0, GW]) K.dab(x, cx + ox, cy, 30 + 40 * K.rnd(i, 40), 8, 0, '#5e7034', 0.35, i + 900, 3); }
  return c;
}
// his house: a stone house built against the upper terrace wall; a bench by the door; the door leaf is drawn per frame
const HOUSE = { X0: -1500, X1: -380, HX0: -1040, HX1: -540, DOOR: -700, DW: 110, DH: 222, WINX: -604, BENCH: [-950, -780] };
function paintHouse() {
  const pad = 20, top = 70, Hmax = 340, w = HOUSE.X1 - HOUSE.X0, X0 = HOUSE.X0;
  const [c, x] = K.mk((w + 2 * pad) * PS, (Hmax + top + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, (Hmax + top) * PS);
  // the upper terrace wall behind, bushes and a fig tree on top
  const tw = 196;
  x.save(); x.beginPath(); x.rect(0, -tw, w, tw); x.clip(); x.translate(0, -tw); stones(x, w, tw + 10, 51, '#9a8c76'); x.restore();
  x.fillStyle = 'rgba(20,14,8,0.25)'; x.fillRect(0, -30, w, 30);
  for (let i = 0; i < 160; i++) { const u = K.rnd(i, 52) * w, r = 14 + K.rnd(i, 53) * 26; x.fillStyle = K.shade('#4e6a32', (K.rnd(i, 54) - 0.5) * 0.3); x.beginPath(); x.arc(u, -tw - r * 0.3 + K.rnd(i, 55) * 10, r, 0, K.TAU); x.fill(); }
  // the house
  const hx = HOUSE.HX0 - X0, hw = HOUSE.HX1 - HOUSE.HX0, hh = 320, col = '#cdb894';
  x.fillStyle = col; x.fillRect(hx, -hh, hw, hh + 4);
  x.save(); x.beginPath(); x.rect(hx, -hh, hw, hh + 4); x.clip(); x.translate(hx, -hh); stones(x, hw, hh + 10, 61, '#c8b28c'); x.restore();
  x.fillStyle = 'rgba(30,20,10,0.18)'; x.fillRect(hx + hw - 40, -hh, 40, hh);
  x.fillStyle = '#d8c6a2'; x.fillRect(hx - 6, -hh - 18, hw + 12, 20);
  for (let u = hx + 30; u < hx + hw - 20; u += 90) { x.fillStyle = '#6a5034'; x.fillRect(u, -hh + 4, 22, 9); }
  // doorway (dark; the wooden leaf is drawn per frame) under a wooden lintel
  const dx = HOUSE.DOOR - X0, dw = HOUSE.DW, dh = HOUSE.DH;
  x.fillStyle = '#d6c4a0'; x.fillRect(dx - dw / 2 - 14, -dh - 14, dw + 28, dh + 14);
  const dg = x.createLinearGradient(0, -dh, 0, 0); dg.addColorStop(0, '#1c120c'); dg.addColorStop(1, '#3a2818');
  x.fillStyle = dg; x.fillRect(dx - dw / 2, -dh, dw, dh);
  x.fillStyle = '#5a3a22'; x.fillRect(dx - dw / 2 - 22, -dh - 26, dw + 44, 14);
  // window with green shutters (lit per frame), a small high window
  const wx = HOUSE.WINX - X0;
  x.fillStyle = '#2a1c12'; x.fillRect(wx - 26, -200, 52, 64);
  x.fillStyle = '#4e7a6a'; x.fillRect(wx - 52, -200, 22, 64); x.fillRect(wx + 30, -200, 22, 64);
  x.fillStyle = '#5a3a22'; x.fillRect(wx - 34, -210, 68, 10); x.fillRect(wx - 34, -136, 68, 8);
  x.fillStyle = '#2a1c12'; x.fillRect(hx + 70, -250, 26, 34);
  // a vine on the wall, a water jar, the stone bench
  x.strokeStyle = '#6a5a3a'; x.lineWidth = 5; x.beginPath(); x.moveTo(hx + 20, 0); x.bezierCurveTo(hx + 10, -120, hx + 60, -200, hx + 40, -300); x.stroke();
  for (let i = 0; i < 60; i++) { const u = K.rnd(i, 62), px = hx + 20 + Math.sin(u * 6) * 30 + 20 * u, py = -u * 300; x.fillStyle = K.shade('#5a7a34', (K.rnd(i, 63) - 0.5) * 0.3); x.beginPath(); x.ellipse(px, py, 14, 10, u * 3, 0, K.TAU); x.fill(); }
  const [b0, b1] = HOUSE.BENCH.map((v) => v - X0);
  x.fillStyle = '#a89878'; x.fillRect(b0, -44, b1 - b0, 44); x.fillStyle = '#c4b494'; x.fillRect(b0 - 4, -50, b1 - b0 + 8, 10);
  x.fillStyle = 'rgba(30,20,10,0.25)'; x.fillRect(b0, -8, b1 - b0, 8);
  const jx = HOUSE.HX1 - X0 + 40;
  x.fillStyle = '#a8603a'; x.beginPath(); x.ellipse(jx, -40, 26, 38, 0, 0, K.TAU); x.fill(); x.fillRect(jx - 10, -92, 20, 18);
  x.fillStyle = 'rgba(255,255,255,0.14)'; x.beginPath(); x.ellipse(jx - 9, -48, 6, 16, 0, 0, K.TAU); x.fill();
  return { c, X0: X0 - pad, Y0: FB - Hmax - top, w: w + 2 * pad, h: Hmax + top + 6 };
}
// the pomegranate trees: twisted trunks, a round crown of leaf clusters, red fruit (world X, ground Y)
const TREES = [
  { X: -260, Y: FB + 8, s: 0.9, seed: 1 }, { X: 250, Y: FB + 14, s: 1.0, seed: 2 }, { X: 800, Y: FB + 4, s: 1.05, seed: 3, pick: true },
  { X: 1300, Y: FB + 12, s: 0.96, seed: 4 }, { X: 1880, Y: FB + 4, s: 1.05, seed: 5, fall: true }, { X: 2420, Y: FB + 10, s: 0.92, seed: 6 },
];
const CR = { h: 330, rx: 205, ry: 150 };
function growTree(T) {
  T.blobs = []; T.fruit = [];
  for (let i = 0; i < 40; i++) {
    const a = K.rnd(i, T.seed * 11) * K.TAU, r = Math.sqrt(K.rnd(i, T.seed * 11 + 1));
    const dx = Math.cos(a) * CR.rx * r, dy = Math.sin(a) * CR.ry * r * 0.9;
    T.blobs.push({ dx, dy, r: 46 + K.rnd(i, T.seed * 11 + 2) * 40, f: 0.5 + 0.8 * (0.5 - dy / CR.ry / 2), lit: K.clamp(0.5 - dy / CR.ry * 0.5 + (K.rnd(i, T.seed * 11 + 3) - 0.5) * 0.4) });
  }
  T.blobs.sort((p, q) => p.lit - q.lit);
  for (let i = 0; i < 26; i++) {
    const a = K.rnd(i, T.seed * 13) * K.TAU, r = 0.45 + 0.5 * K.rnd(i, T.seed * 13 + 1), dy = Math.sin(a) * CR.ry * r;
    if (dy < -CR.ry * 0.55) continue;
    T.fruit.push({ dx: Math.cos(a) * CR.rx * r, dy, r: 12 + 4 * K.rnd(i, T.seed * 13 + 2), rot: K.rnd(i, T.seed * 13 + 3) - 0.5, keep: i % 6 === 0 });
  }
}
function fruitShape(ctx, x, y, r, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  const g = ctx.createRadialGradient(-r * 0.35, -r * 0.35, r * 0.1, 0, 0, r * 1.05); g.addColorStop(0, REDL); g.addColorStop(0.55, RED); g.addColorStop(1, REDD);
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, K.TAU); ctx.fill();
  ctx.fillStyle = REDD; ctx.beginPath(); ctx.moveTo(-r * 0.3, -r * 0.82); ctx.lineTo(-r * 0.22, -r * 1.28); ctx.lineTo(0, -r * 1.0); ctx.lineTo(r * 0.22, -r * 1.28); ctx.lineTo(r * 0.3, -r * 0.82); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,236,220,0.45)'; ctx.beginPath(); ctx.ellipse(-r * 0.38, -r * 0.36, r * 0.22, r * 0.14, -0.7, 0, K.TAU); ctx.fill();
  ctx.restore();
}
function crownCentre(T, t) {
  const w = windAt(t), sway = (Math.sin(t * 1.3 + T.seed) * 0.6 + Math.sin(t * 3.3 + T.seed * 2) * 0.4) * (3 + 26 * w) - 18 * w;
  return { X: T.X + sway * 0.6, Y: T.Y - CR.h * T.s, sway };
}
// pick: the morning fruit he picks (removed); fall: after the wind only a few fruit stay on the afternoon tree
function tree(ctx, cam, t, T, P, o = {}) {
  const [x, y, z] = K.proj(cam, T.X, T.Y, 1), s = T.s * z;
  if (x < -320 * s || x > W + 320 * s) return;
  const C = crownCentre(T, t), [cx, cy] = K.proj(cam, C.X, C.Y, 1);
  ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#1e1408'), x - 200 * s, y - 14 * s, 400 * s, 30 * s); ctx.restore();
  ctx.lineCap = 'round';
  for (const [ox, bx, by, lw] of [[-8, -70, -40, 22], [6, 60, -30, 20], [0, -10, -90, 18], [12, 110, 10, 12]]) {
    ctx.strokeStyle = '#6a5646'; ctx.lineWidth = lw * s;
    ctx.beginPath(); ctx.moveTo(x + ox * s, y); ctx.bezierCurveTo(x + ox * s - 20 * s, y - 90 * s, cx + bx * 0.3 * s, cy + 140 * s, cx + bx * s, cy + by * s); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255,240,220,0.18)'; ctx.lineWidth = 5 * s; ctx.beginPath(); ctx.moveTo(x - 14 * s, y - 4 * s); ctx.bezierCurveTo(x - 34 * s, y - 90 * s, cx - 30 * s, cy + 140 * s, cx - 70 * s, cy - 40 * s); ctx.stroke();
  const lightSide = P.dir;
  for (const b of T.blobs) {
    const bx = cx + (b.dx + C.sway * b.f * 0.5) * s, by = cy + b.dy * s, lit = K.clamp(b.lit + 0.25 * lightSide * (b.dx / CR.rx));
    ctx.fillStyle = K.mix(P.leafD, P.leafL, lit); ctx.beginPath(); ctx.ellipse(bx, by, b.r * s, b.r * 0.82 * s, 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = K.rgba(K.mix(P.leafL, '#fff6d8', 0.3), 0.3 * lit); ctx.beginPath(); ctx.ellipse(bx - b.r * 0.3 * s * lightSide * -1, by - b.r * 0.32 * s, b.r * 0.45 * s, b.r * 0.3 * s, 0, 0, K.TAU); ctx.fill();
  }
  const fallen = T.fall && t > 33.8;
  for (const f of T.fruit) {
    if (fallen && !f.keep) continue;
    if (T.pick && o.picked && f.dx < -40 && f.dy > 0 && f.r > 14.5) continue;
    fruitShape(ctx, cx + (f.dx + C.sway * 0.6) * s, cy + f.dy * s, f.r * s, f.rot);
  }
  if (T.pick) for (const p of PICKS) if (t < p.c + 0.5) fruitShape(ctx, ...K.proj(cam, p.X + C.sway * 0.4, p.Y, 1).slice(0, 2), 14 * s, 0.2);
}
function basketP(ctx, x, y, r, fill = 0) {
  ctx.save(); ctx.translate(x, y);
  ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), -r * 1.2, -r * 0.12, r * 2.4, r * 0.26); ctx.globalAlpha = 1;
  if (fill > 0.02) for (let i = 0; i < Math.round(3 + 11 * fill); i++) {
    const u = K.rnd(i, 91), xx = (K.rnd(i, 92) - 0.5) * 1.5 * r, yy = -r * 0.92 - Math.sqrt(Math.max(0, 1 - (xx / r) ** 2)) * r * 0.42 * fill * (0.3 + 0.7 * u);
    fruitShape(ctx, xx, yy, r * 0.25, K.rnd(i, 93) - 0.5);
  }
  const g = ctx.createLinearGradient(-r, 0, r, 0); g.addColorStop(0, '#c9a35e'); g.addColorStop(0.5, '#b08a48'); g.addColorStop(1, '#86662e');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-r, -r * 0.95); ctx.lineTo(r, -r * 0.95); ctx.lineTo(r * 0.72, 0); ctx.lineTo(-r * 0.72, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#6a4e22', 0.6); ctx.lineWidth = Math.max(1, r * 0.04);
  for (let k = 1; k < 5; k++) { const yy = -r * 0.95 * (k / 5), w = K.lerp(0.72, 1, k / 5) * r; ctx.beginPath(); ctx.moveTo(-w, yy); ctx.lineTo(w, yy); ctx.stroke(); }
  for (let k = -3; k <= 3; k++) { ctx.beginPath(); ctx.moveTo(k * r * 0.24, -r * 0.95); ctx.lineTo(k * r * 0.17, 0); ctx.stroke(); }
  ctx.fillStyle = '#9a7838'; ctx.beginPath(); ctx.ellipse(0, -r * 0.95, r, r * 0.09, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = '#8a6a30'; ctx.lineWidth = Math.max(1.5, r * 0.07);
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(sd * r * 0.92, -r * 0.8, r * 0.16, -Math.PI / 2 - sd * 1.2, Math.PI / 2 + sd * 0.2); ctx.stroke(); }
  ctx.restore();
}
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H);
  A.clouds = paintClouds();
  paintFar(); paintValley();
  A.ground = paintGround(); A.wall = paintWall(); A.house = paintHouse();
  for (const Tr of TREES) growTree(Tr);
}

// ------------------------------------------------------------------ sky, set, finish
function sky(ctx, cam, t, P) {
  const hz = cam.hy - 40 * cam.z, g = ctx.createLinearGradient(0, hz - 1500, 0, hz + 30);
  g.addColorStop(0, P.top); g.addColorStop(0.45, P.mid); g.addColorStop(0.82, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, Math.max(0, Math.min(H, hz + 400)));
  if (P.star > 0.02) K.stars(ctx, t, { n: 180, y0: 0, y1: hz - 500, a: P.star, seed: 17 });
  const sx = P.sunX * W - cam.x * 0.02, sy = hz - P.sunH - 300;
  if (P.sunA > 0.01) { K.glow(ctx, sx, sy, 560, P.glowC, 0.3 * P.sunA); K.sun(ctx, sx, sy, 30, P.sunA, { col: '#fff3d6', halo: P.glowC }); }
  const y = hz - 1550, drift = -(t * (8 + 40 * windAt(t)) + cam.x * 0.03);
  for (const [i, a] of [[0, P.c0], [1, P.c1], [2, P.c2]]) {
    if (a * P.cloudA < 0.01) continue;
    ctx.save(); ctx.globalAlpha = Math.min(1, a) * P.cloudA;
    const c = A.clouds[i], cw = c.width;
    for (let x = ((drift % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(c, x, y, cw, c.height);
    ctx.restore();
  }
}
function valleyLights(ctx, cam, t, P) {
  if (P.win < 0.05) return;
  const zp = 1 + (cam.z - 1) * VP;
  for (const [u, v, k] of VWIN) {
    if (k > P.win * 0.95 + 0.05) continue;
    for (const ox of [0, VW, -VW, 2 * VW]) {
      const x = cam.cx + (A.valley.x0 + u + ox - cam.x * VP) * zp, y = cam.hy + (VY0 + v) * zp;
      if (x < -20 || x > W + 20) continue;
      const fl = 0.8 + 0.2 * Math.sin(t * (2 + 3 * k) + k * 9);
      ctx.fillStyle = K.rgba('#ffd08a', 0.9 * P.win * fl); ctx.fillRect(x - 2 * zp, y - 3 * zp, 4 * zp, 6 * zp);
      K.glow(ctx, x, y, 16 * zp, '#ffb860', 0.5 * P.win * fl);
    }
  }
}
function mist(ctx, cam, t, P) {
  if (P.mist < 0.02) return;
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  const zp = 1 + (cam.z - 1) * VP;
  for (let i = 0; i < 6; i++) {
    const y = cam.hy + (VY0 + 600 + i * 50) * zp, x = ((t * (6 + i * 2) + i * 400 - cam.x * (0.25 + i * 0.05)) % 2400 + 2400) % 2400 - 700;
    ctx.globalAlpha = P.mist * (0.32 - i * 0.03);
    ctx.drawImage(K.glowSprite('#f2e2e6'), x, y - 60, 1800, 130);
    ctx.drawImage(K.glowSprite('#f2e2e6'), x - 2100, y - 50, 1800, 120);
  }
  ctx.restore();
}
function channel(ctx, cam, t, P) {
  const [, y0] = K.proj(cam, 0, CHY, 1), [, y1] = K.proj(cam, 0, CHY + CHW, 1), z = cam.z;
  const [xa] = K.proj(cam, -420, 0, 1), [xb] = K.proj(cam, 2700, 0, 1), L = Math.max(-10, xa), R = Math.min(W + 10, xb);
  if (y0 > H || R < L) return;
  ctx.fillStyle = '#9a8a70'; ctx.fillRect(L, y0 - 7 * z, R - L, 7 * z);
  const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.mix(P.hor, '#6a8aa0', 0.4)); g.addColorStop(1, K.mix(P.mid, '#3e5e74', 0.5));
  ctx.fillStyle = g; ctx.fillRect(L, y0, R - L, y1 - y0);
  ctx.save(); ctx.beginPath(); ctx.rect(L, y0, R - L, y1 - y0); ctx.clip(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 60; i++) {
    const X = ((K.rnd(i, 21) * 3000 + t * 46) % 3000) - 400, yy = K.lerp(y0 + 2 * z, y1 - 2 * z, K.rnd(i, 22));
    const x = K.proj(cam, X, 0, 1)[0]; if (x < -40 || x > W + 40) continue;
    ctx.fillStyle = K.rgba('#fff4dc', Math.max(0, 0.25 + 0.2 * Math.sin(t * 2.3 + i * 1.7))); ctx.fillRect(x, yy, (10 + 24 * K.rnd(i, 23)) * z, Math.max(1, 1.5 * z));
  }
  ctx.restore();
  ctx.fillStyle = '#8a7a60'; ctx.fillRect(L, y1, R - L, 7 * z);
}
function fallenFruit(ctx, cam, t, P, gathered) {
  if (t < 33.8) return;
  const z = cam.z;
  // scattered leaves under the tree
  for (let i = 0; i < 40; i++) {
    const [x, y] = K.proj(cam, 1640 + K.rnd(i, 41) * 520, FB + 20 + K.rnd(i, 42) * 90, 1);
    ctx.fillStyle = K.rgba(i % 3 ? '#5e7a34' : '#a89040', 0.85); ctx.beginPath(); ctx.ellipse(x, y, 9 * z, 3.5 * z, K.rnd(i, 43) * 3, 0, K.TAU); ctx.fill();
  }
  FALLEN.forEach((f, i) => {
    if (i < gathered) return;
    const [x, y, zz] = K.proj(cam, f.X, f.Y, 1);
    ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), x - 16 * zz, y - 3 * zz, 32 * zz, 7 * zz); ctx.restore();
    fruitShape(ctx, x, y - 12 * zz, 13 * zz, f.rot);
  });
}
function farmSet(ctx, cam, t, P, items, o = {}) {
  sky(ctx, cam, t, P);
  K.drawLayer(ctx, cam, A.far1, 0);
  K.haze(ctx, cam.hy - 160 * cam.z, 160, P.hazeC, P.hazeA);
  K.drawLayer(ctx, cam, A.far2, 0);
  K.haze(ctx, cam.hy - 60 * cam.z, 120, P.hazeC, P.hazeA * 0.8);
  K.drawLayer(ctx, cam, A.valley, 0);
  K.haze(ctx, cam.hy + 40 * cam.z, 260 * (1 + (cam.z - 1) * VP), P.hazeC, P.hazeA * 0.45);
  valleyLights(ctx, cam, t, P);
  mist(ctx, cam, t, P);
  K.drawLayer(ctx, cam, { variants: [A.ground], p: 1, x0: -1200, y0: GY0, tile: true }, 0);
  const list = [...items];
  list.push({ Y: CHY, f: () => channel(ctx, cam, t, P) });
  list.push({ Y: FB - 2, f: () => { const S = A.house, [sx, sy, z] = K.proj(cam, S.X0, S.Y0, 1); if (sx < W && sx + S.w * z > 0) ctx.drawImage(S.c, sx, sy, S.w * z, S.h * z); } });
  list.push({ Y: FB - 1, f: () => { doorLeaf(ctx, cam, o.door ?? 0); houseLights(ctx, cam, t, P, o.door ?? 0); } });
  for (const Tr of TREES) list.push({ Y: Tr.Y, f: () => tree(ctx, cam, t, Tr, P, { picked: o.picked }) });
  list.push({ Y: FB + 22, f: () => fallenFruit(ctx, cam, t, P, o.gathered || 0) });
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  K.drawLayer(ctx, cam, { variants: [A.wall], p: 1, x0: -1200, y0: EDGE, tile: true }, 0);
  finish(ctx, cam, t, P, o);
}
function doorLeaf(ctx, cam, open) {
  const [x0, yb, z] = K.proj(cam, HOUSE.DOOR - HOUSE.DW / 2, FB, 1), dw = HOUSE.DW * z, dh = HOUSE.DH * z;
  if (x0 > W || x0 + dw < 0) return;
  const w = dw * (1 - 0.82 * open);
  ctx.fillStyle = K.shade('#6e4c2e', -0.2 * open); ctx.fillRect(x0 + (dw - w), yb - dh, w, dh);
  ctx.strokeStyle = K.rgba('#2a1a10', 0.45); ctx.lineWidth = Math.max(1, 2 * z);
  for (let k = 1; k < 5; k++) { const xx = x0 + (dw - w) + (w * k) / 5; ctx.beginPath(); ctx.moveTo(xx, yb - dh); ctx.lineTo(xx, yb); ctx.stroke(); }
  for (const yy of [0.25, 0.75]) { ctx.fillStyle = '#3a2a1c'; ctx.fillRect(x0 + (dw - w), yb - dh * yy, w, 5 * z); }
  ctx.fillStyle = '#c8a050'; ctx.beginPath(); ctx.arc(x0 + (dw - w) + w * 0.18, yb - dh * 0.5, 4 * z, 0, K.TAU); ctx.fill();
}
function houseLights(ctx, cam, t, P, open) {
  if (P.win < 0.05) return;
  const fl = 0.88 + 0.12 * Math.sin(t * 5.3) * Math.sin(t * 2.1);
  const [wx, wy, z] = K.proj(cam, HOUSE.WINX, FB - 168, 1);
  if (wx < -200 || wx > W + 200) return;
  ctx.save(); ctx.globalAlpha = 0.8 * P.win * fl; ctx.fillStyle = '#ffc878'; ctx.fillRect(wx - 22 * z, wy - 28 * z, 44 * z, 56 * z); ctx.restore();
  K.glow(ctx, wx, wy, 120 * z, '#ffb25a', 0.5 * P.win * fl);
  if (open > 0.05) { const [dx, dy] = K.proj(cam, HOUSE.DOOR, FB - 90, 1); K.glow(ctx, dx, dy, 150 * z, '#ffb860', 0.4 * P.win * open * fl); }
}
function grade(ctx, P) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.gradeA; ctx.fillStyle = P.grade; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function leaves(ctx, t, w) {
  if (w < 0.3) return;
  const a = K.clamp((w - 0.3) / 0.5);
  for (let i = 0; i < 44; i++) {
    const sp = 0.35 + 0.4 * K.rnd(i, 51), u = (t * sp + K.rnd(i, 52)) % 1;
    const x = W + 120 - u * (W + 300), y = 260 + 1500 * K.rnd(i, 53) + 90 * Math.sin(t * 2.2 + i) + u * 160 * (K.rnd(i, 54) - 0.3);
    ctx.save(); ctx.translate(x, y); ctx.rotate(t * (3 + 4 * K.rnd(i, 55)) + i); ctx.globalAlpha = 0.85 * a;
    ctx.fillStyle = i % 3 ? '#6e8a3c' : '#c0a040'; ctx.beginPath(); ctx.ellipse(0, 0, 9 + 6 * K.rnd(i, 56), 4, 0, 0, K.TAU); ctx.fill(); ctx.restore();
  }
}
function finish(ctx, cam, t, P, o = {}) {
  grade(ctx, P);
  const hz = cam.hy - 40 * cam.z;
  if (P.glowA > 0) K.glow(ctx, P.sunX * W, hz - P.sunH - 300, 1300, P.glowC, P.glowA, 'lighter', 0.55);
  if (o.rays > 0.01) K.rays(ctx, P.sunX * W, hz - P.sunH - 300, 1900, '#ffd49a', 0.16 * o.rays, t, { n: 9, spread: 0.9, dir: Math.PI * (P.dir > 0 ? 0.72 : 0.28), width: 0.06, seed: 7 });
  if (P.dust > 0.02) K.motes(ctx, t, { n: 26, y0: 500, y1: 1700, col: '#ffe8bf', a: P.dust, r: [1.2, 3], rise: 8, seed: 93 });
  leaves(ctx, t, windAt(t));
}

// ------------------------------------------------------------------ actors
// picks (S3): the fruit he reaches (world X, world Y = on screen inside the crown of the morning tree)
const MX3 = 640;
const PICKS = [{ c: 16.4, X: 734, Y: -46 }, { c: 17.8, X: 716, Y: -28 }, { c: 19.2, X: 748, Y: -16 }];
const BK = [{ X: 735, Y: GY + 12 }, { X: 812, Y: GY + 2 }, { X: 888, Y: GY + 14 }, { X: 962, Y: GY + 4 }];
const BR = 0.1 * MH;
function mPick(t) {
  const a = { X: MX3, Y: GY, facing: 1, look: LK.M, sc: 1 };
  let hn = REST[1], hf = REST[0], lean = 0, head = 0;
  for (const p of PICKS) {
    const up = pulse(t, p.c, p.c + 0.45, p.c + 0.7, p.c + 1.0), dn = pulse(t, p.c + 0.7, p.c + 0.95, p.c + 1.05, p.c + 1.3);
    const shake = 0.012 * Math.sin((t - p.c) * 40) * pulse(t, p.c + 0.42, p.c + 0.48, p.c + 0.62, p.c + 0.7);
    const tg = toLocal(a, p.X, p.Y);
    hn = mixP(hn, [tg[0] + shake, tg[1]], up); hn = mixP(hn, [0.28, -0.24], dn);
    hf = mixP(hf, [tg[0] - 0.06, tg[1] + 0.06], up * 0.7);
    lean += 0.34 * dn; head += -0.16 * up + 0.14 * dn;
  }
  a.pose = K.standPose({ lean, hands: [hf, hn], headTilt: head + breathe(t) });
  a.draw = (ctx, cam, m) => { for (const p of PICKS) if (t > p.c + 0.5 && t < p.c + 1.05) { const h = handScr(m, 1); fruitShape(ctx, h[0], h[1] - 4 * cam.z, 14 * cam.z, 0.2); } };
  return a;
}
const bFill = (t) => 0.2 + 0.26 * PICKS.filter((p) => t > p.c + 1.05).length;
// S3b: later, he brings the fourth full basket and sets it down at the head of the row
function mBring(t) {
  const a = { X: 460, Y: GY, facing: 1, look: LK.M, sc: 1 };
  const hold = [[0.24, -0.42], [0.28, -0.4]];
  if (t < 21.73) { a.X = 460 + (t - 20.4) * 135; walk(a, (t - 20.4) * 135, 0.07); a.pose.hands = hold; }
  else { a.X = 640; const d = io(t, 21.73, 21.95); a.pose = K.standPose({ lean: 0.34 * d, hands: [mixP(hold[0], [0.24, -0.22], d), mixP(hold[1], [0.3, -0.2], d)], headTilt: 0.12 * d }); }
  a.draw = (ctx, cam, m) => { if (t < 21.92) { const h = handScr(m, 1); basketP(ctx, h[0] - 6 * cam.z, h[1] + BR * cam.z * 0.6, BR * cam.z, 1); } };
  return a;
}
// S4: the good harvest: one fruit in his hand, set back; palms raised (thanks); his hand on his chest
function mThanks(t) {
  const a = { X: 640, Y: GY, facing: 1, look: LK.M, sc: 1 };
  const up = io(t, 22.0, 22.4);
  let lean = K.lerp(0.34, 0.02, up), head = K.lerp(0.12, 0.02, up) + breathe(t);
  let hn = mixP([0.3, -0.2], REST[1], up), hf = mixP([0.24, -0.22], REST[0], up);
  const take = pulse(t, 22.5, 22.9, 23.0, 23.4), hold = pulse(t, 23.0, 23.4, 23.95, 24.25), put = pulse(t, 23.95, 24.2, 24.3, 24.6);
  hn = mixP(hn, [0.3, -0.24], take); hn = mixP(hn, [0.21, -0.66], hold); hn = mixP(hn, [0.3, -0.25], put);
  lean += 0.36 * take + 0.32 * put; head += 0.12 * take + 0.16 * hold + 0.1 * put;
  head += -0.12 * pulse(t, 24.4, 24.8, 24.9, 25.2);
  const palms = pulse(t, 25.0, 25.45, 26.6, 26.95), chest = io(t, 27.0, 27.35) * (1 - io(t, 28.6, 29.0));
  hn = mixP(hn, [0.26, -0.68], palms); hf = mixP(hf, [0.14, -0.7], palms);
  hn = mixP(hn, CHEST, chest);
  head += 0.07 * palms + 0.1 * chest + 0.05 * pulse(t, 27.6, 27.85, 27.95, 28.3);
  lean += 0.02 * palms + 0.04 * chest;
  a.pose = K.standPose({ lean, hands: [hf, hn], headTilt: head });
  a.draw = (ctx, cam, m) => { if (t > 22.85 && t < 24.25) { const h = handScr(m, 1); fruitShape(ctx, h[0] + 4 * cam.z, h[1] - 6 * cam.z, 14 * cam.z, Math.sin(t * 2) * 0.3); } };
  return a;
}
// S2: the path (and the neighbour)
const xWalk = (t) => HOUSE.DOOR + 40 + (t - 8.3) * 135;
function mWalk(t) {
  const a = { X: HOUSE.DOOR, Y: FB + 6, facing: 1, look: LK.M, sc: 0.92, alpha: 0 };
  const carry = (ctx, cam, m) => { const h = handScr(m, 1); basketP(ctx, h[0] + 4 * cam.z, h[1] + BR * cam.z * 0.98, BR * cam.z, 0); };
  if (t < 7.7) { a.pose = K.standPose({}); return a; }
  if (t < 8.3) {
    const u = io(t, 7.7, 8.3); a.X = K.lerp(HOUSE.DOOR, HOUSE.DOOR + 40, u); a.Y = K.lerp(FB + 6, GY, u); a.sc = K.lerp(0.92, 1, u); a.alpha = K.clamp((t - 7.7) / 0.3);
    walk(a, (t - 7.7) * 70); a.pose.hands[1] = HIP; a.draw = carry; return a;
  }
  a.X = xWalk(t); a.Y = GY; a.sc = 1; a.alpha = 1;
  walk(a, (t - 8.3) * 135);
  const greet = pulse(t, 12.7, 13.0, 13.7, 14.0);
  a.pose.hands[1] = HIP;
  if (greet > 0) a.pose.hands[0] = mixP(a.pose.hands[0], [0.12, -0.98], greet);
  a.draw = carry;
  return a;
}
function nWalk(t) {
  const a = { X: 560 - (t - 10.4) * 92, Y: GY - 32, facing: -1, look: LK.N, sc: 0.96 };
  walk(a, (t - 10.4) * 92, 0.06);
  const greet = pulse(t, 12.8, 13.1, 13.8, 14.1);
  a.pose.hands[1] = mixP([0.15, -0.53], [0.12, -0.98], greet);
  return a;
}
// S5: the wind: he walks on, his hand on his head-cloth, leaning into the wind
function mWind(t) {
  const a = { X: 900 + (t - 28.8) * 135, Y: GY, facing: 1, look: LK.M, sc: 1 };
  walk(a, (t - 28.8) * 135, 0.11);
  a.pose.hands[0] = [0.06, -0.9]; a.pose.hands[1] = HIP;
  a.draw = (ctx, cam, m) => { const h = handScr(m, 1); basketP(ctx, h[0] + 4 * cam.z, h[1] + BR * cam.z * 0.98, BR * cam.z, 0); };
  return a;
}
// S6: the fallen fruit: he stops; the basket set down; his hand on his chest, his head lowered
const BX6 = 1792;
function mLoss(t) {
  const a = { X: 1550, Y: GY, facing: 1, look: LK.M, sc: 1 };
  if (t < 35.1) {
    a.X = 1550 + (t - 34.0) * 135; walk(a, Math.max(0, t - 34.0) * 135, 0.06); a.pose.hands[1] = HIP;
    a.draw = (ctx, cam, m) => { const h = handScr(m, 1); basketP(ctx, h[0] + 4 * cam.z, h[1] + BR * cam.z * 0.98, BR * cam.z, 0); };
    return a;
  }
  a.X = 1698;
  const set = pulse(t, 35.25, 35.55, 35.6, 35.95), look = io(t, 35.6, 36.0), chest = io(t, 36.0, 36.3) * (1 - io(t, 38.25, 38.55));
  const bend = io(t, 38.4, 38.8);
  let hn = mixP(HIP, [0.26, -0.2], set); hn = mixP(hn, REST[1], io(t, 35.6, 35.9)); hn = mixP(hn, CHEST, chest);
  const head = 0.2 * look + 0.06 * chest + 0.015 * Math.sin((t - 36) * 1.6) * chest + breathe(t) + 0.1 * bend;
  a.pose = K.standPose({ lean: 0.34 * set + 0.03 * look + 0.012 * Math.sin((t - 36) * 1.6) * chest + 0.3 * bend, hands: [mixP(REST[0], [0.2, -0.3], bend), mixP(hn, [0.24, -0.3], bend)], headTilt: head });
  a.draw = (ctx, cam, m) => { if (t < 35.55) { const h = handScr(m, 1); basketP(ctx, h[0] + 4 * cam.z, h[1] + BR * cam.z * 0.98, BR * cam.z, 0); } };
  return a;
}
// S7: kneeling, he gathers the fruit into his basket, calmly; then he sits up and looks out over the valley
const GATHER = [39.2, 40.6, 42.0, 43.4];
const FALLEN = [
  { X: 1846, Y: GY + 24, rot: 0.3 }, { X: 1872, Y: GY + 10, rot: -0.4 }, { X: 1832, Y: GY + 34, rot: 0.1 }, { X: 1890, Y: GY + 28, rot: 0.6 },
  { X: 1940, Y: GY + 6, rot: -0.2 }, { X: 1986, Y: GY + 30, rot: 0.4 }, { X: 1916, Y: FB + 34, rot: -0.5 }, { X: 2030, Y: FB + 40, rot: 0.2 },
  { X: 1960, Y: FB + 26, rot: 0.7 }, { X: 2070, Y: GY + 14, rot: -0.3 }, { X: 1790, Y: FB + 30, rot: 0.5 }, { X: 1760, Y: GY + 40, rot: -0.1 },
  { X: 2010, Y: GY + 44, rot: 0.3 }, { X: 1866, Y: FB + 22, rot: -0.6 },
];
const gathered = (t) => GATHER.filter((c) => t > c + 0.4).length;
function mGather(t) {
  const a = { X: 1712, Y: GY + 2, facing: 1, look: LK.M, sc: 1 };
  let hn = [0.13, -0.19], hf = [0.11, -0.2], lean = 0.12, head = 0.16;
  for (const c of GATHER) {
    const reach = pulse(t, c, c + 0.4, c + 0.45, c + 0.85), back = pulse(t, c + 0.45, c + 0.8, c + 0.85, c + 1.1);
    hn = mixP(hn, [0.42, -0.04], reach); hn = mixP(hn, [0.24, -0.14], back);
    hf = mixP(hf, [0.3, -0.06], reach * 0.6);
    lean += 0.3 * reach + 0.12 * back; head += 0.06 * reach;
  }
  const up = io(t, 44.4, 45.2);
  hn = mixP(hn, [0.16, -0.21], up); hf = mixP(hf, [0.14, -0.22], up);
  lean = K.lerp(lean, 0.0, up); head = K.lerp(head, -0.07, up);
  a.pose = K.kneelPose({ lean, hands: [hf, hn], headTilt: head + breathe(t) });
  a.draw = (ctx, cam, m) => { for (const c of GATHER) if (t > c + 0.4 && t < c + 0.88) { const h = handScr(m, 1); fruitShape(ctx, h[0] + 4 * cam.z, h[1] - 6 * cam.z, 13 * cam.z, 0.3); } };
  return a;
}
// S8: home at sunset, the basket in his hand
function mHome(t) {
  const a = { X: 300, Y: GY, facing: -1, look: LK.M, sc: 1 };
  if (t > 47.2) { a.X = 300 - (t - 47.2) * 135; walk(a, (t - 47.2) * 135, 0.05); a.pose.hands[1] = HIP; } else a.pose = K.standPose({ hands: [REST[0], HIP], headTilt: breathe(t) });
  a.draw = (ctx, cam, m) => { const h = handScr(m, 1); basketP(ctx, h[0] - 4 * cam.z, h[1] + BR * cam.z * 0.98, BR * cam.z, 0.9); };
  return a;
}
// S9: dusk, sitting on the bench by his door; the day's baskets beside him
function mBench(t) {
  const a = { X: -862, Y: FB + 12, facing: 1, look: LK.M, sc: 1 };
  const nod = pulse(t, 55.0, 55.4, 55.6, 56.1);
  a.pose = K.sitPose({ seat: 0.12, lean: 0.03 + 0.04 * nod, hands: [[0.15, -0.31], [0.17, -0.3]], headTilt: -0.04 + 0.08 * nod + breathe(t) });
  return a;
}

// ------------------------------------------------------------------ shots
const TOPC = [W / 2, 430];
const basketItem = (cam, X, Y, fill) => ({ Y, f: () => { const [x, y, z] = K.proj(cam, X, Y, 1); if (x > -100 && x < W + 100) basketP(cam.ctx, x, y, BR * z, fill); } });
// cover: under the laden tree, before the four full baskets, his hand on his chest (a slowed moment of shot 4)
function S0(ctx, t) {
  const ts = 27.45 + 0.05 * t, cam = camA(ctx, 716 + 3 * t, 1.72 + 0.012 * t, 1840), P = todAt(ts);
  const items = BK.map((b) => basketItem(cam, b.X, b.Y, 1));
  items.push(actorItem(cam, P, mThanks(ts)));
  farmSet(ctx, cam, ts, P, items, { picked: 1, rays: 0.5 });
}
// dawn over the valley; the camera comes down to his house; he comes out with an empty basket
function S1(ctx, t) {
  const u = io(t, 5.4, 10.4), cam = camA(ctx, K.lerp(-120, -560, u), K.lerp(0.62, 1.08, u), K.lerp(1500, 1660, u)), P = todAt(t);
  farmSet(ctx, cam, t, P, [actorItem(cam, P, mWalk(t))], { door: io(t, 7.2, 7.8) * (1 - io(t, 8.6, 9.3)) });
}
// the terrace path by the runnel; the sun comes over the mountain; the neighbour passes, both raise a hand
function S2(ctx, t) {
  const m = mWalk(t), cam = camA(ctx, m.X + 90, kf(t, [[10.4, 1.28], [16, 1.34]]), 1700), P = todAt(t);
  farmSet(ctx, cam, t, P, [actorItem(cam, P, m), actorItem(cam, P, nWalk(t))], { rays: 0.8 * io(t, 12, 14) });
}
// the picking: three fruit into his basket
function S3(ctx, t) {
  const cam = camA(ctx, kf(t, [[16, 700], [20.4, 690]]), kf(t, [[16, 1.82], [20.4, 1.96]]), 1780), P = todAt(t);
  farmSet(ctx, cam, t, P, [actorItem(cam, P, mPick(t)), basketItem(cam, BK[0].X, BK[0].Y, bFill(t))], { rays: 0.5 });
}
// later: the fourth full basket joins the row
function S3b(ctx, t) {
  const cam = camA(ctx, kf(t, [[20.4, 760], [22, 770]]), 1.32, 1720), P = todAt(t);
  const items = BK.slice(1).map((b) => basketItem(cam, b.X, b.Y, 1));
  if (t > 21.92) items.push(basketItem(cam, BK[0].X, BK[0].Y, 1));
  items.push(actorItem(cam, P, mBring(t)));
  farmSet(ctx, cam, t, P, items, { picked: 1, rays: 0.4 });
}
// the good harvest: thanks
function S4(ctx, t) {
  const cam = camA(ctx, kf(t, [[22, 760], [28.8, 700]]), kf(t, [[22, 1.62], [28.8, 1.98]]), 1800), P = todAt(t);
  const items = BK.map((b) => basketItem(cam, b.X, b.Y, 1));
  items.push(actorItem(cam, P, mThanks(t)));
  farmSet(ctx, cam, t, P, items, { picked: 1, rays: 0.5 });
}
// the wind
function S5(ctx, t) {
  const cam = camA(ctx, kf(t, [[28.8, 1080], [33.8, 1280]]), kf(t, [[28.8, 1.04], [33.8, 0.96]]), 1640), P = todAt(t);
  farmSet(ctx, cam, t, P, [actorItem(cam, P, mWind(t))], { picked: 1 });
}
// the loss and the patience
function S6(ctx, t) {
  const cam = camA(ctx, kf(t, [[33.8, 1740], [38.8, 1772]]), kf(t, [[33.8, 1.5], [38.8, 1.72]]), 1770), P = todAt(t);
  const items = [actorItem(cam, P, mLoss(t))];
  if (t > 35.55) items.push(basketItem(cam, BX6, GY + 12, 0));
  farmSet(ctx, cam, t, P, items, { picked: 1 });
}
// he gathers; then he sits up (the wind has dropped; the evening comes)
function S7(ctx, t) {
  const cam = camA(ctx, kf(t, [[38.8, 1790], [44.2, 1800], [46.8, 1820]]), kf(t, [[38.8, 2.3], [44.2, 2.42], [46.8, 1.66]]), kf(t, [[38.8, 1700], [44.2, 1700], [46.8, 1760]]), GY), P = todAt(t);
  const g = gathered(t);
  const items = [actorItem(cam, P, mGather(t)), basketItem(cam, BX6, GY + 12, 0.08 + 0.2 * GATHER.filter((c) => t > c + 0.85).length)];
  farmSet(ctx, cam, t, P, items, { picked: 1, gathered: g });
}
// sunset: home
function S8(ctx, t) {
  const m = mHome(t), cam = camA(ctx, m.X - 110, kf(t, [[46.8, 1.28], [51.8, 1.22]]), 1720), P = todAt(t);
  farmSet(ctx, cam, t, P, [actorItem(cam, P, m)], { picked: 1, gathered: 4, rays: 0.7 });
}
// dusk at his door; pull back over the valley
function S9(ctx, t) {
  const u = io(t, 51.8, 63.5), cam = camA(ctx, K.lerp(-760, -420, u), K.lerp(1.55, 0.6, u), K.lerp(1760, 1580, u)), P = todAt(t);
  const items = [basketItem(cam, -636, FB + 18, 1), basketItem(cam, -592, FB + 24, 1), basketItem(cam, -770, FB + 26, 0.9), actorItem(cam, P, mBench(t))];
  farmSet(ctx, cam, t, P, items, { picked: 1, gathered: 4 });
}
const SHOTS = [[0, S0, 0], [5.4, S1, 0.9], [10.4, S2, 0.6], [16.0, S3, 0.5], [20.4, S3b, 0.5], [22.0, S4, 0.4], [28.8, S5, 0.7], [33.8, S6, 0.5], [38.8, S7, 0], [46.8, S8, 0.7], [51.8, S9, 0.9]];
function draw(ctx, t) {
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][0]) i--;
  const nb = SHOTS[i + 1], pb = SHOTS[i];
  if (nb && nb[2] > 0 && t > nb[0] - nb[2] / 2) dissolve(ctx, t, pb[1], nb[1], K.prog(t, nb[0] - nb[2] / 2, nb[0] + nb[2] / 2));
  else if (i > 0 && pb[2] > 0 && t < pb[0] + pb[2] / 2) dissolve(ctx, t, SHOTS[i - 1][1], pb[1], K.prog(t, pb[0] - pb[2] / 2, pb[0] + pb[2] / 2));
  else pb[1](ctx, t);
  for (const k of ['c1', 'c2', 'c3', 'c4']) ANCH[k] = TOPC;
}
function dissolve(ctx, t, Af, Bf, u) {
  Af(ctx, t);
  BUFX.setTransform(1, 0, 0, 1, 0, 0); BUFX.globalAlpha = 1; BUFX.globalCompositeOperation = 'source-over';
  BUFX.clearRect(0, 0, W, H);
  Bf(BUFX, t);
  ctx.save(); ctx.globalAlpha = K.ease.inOutSine(u); ctx.drawImage(BUF, 0, 0); ctx.restore();
}
function labelAt(key) { return ANCH[key] || null; }

export default {
  style: 'story_terraces', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 240, bottom: 860 }, hookBias: 0.1,
  endRegion: { top: 230, bottom: 1120 }, endBias: 0.22,
  scrim: 0.42, vignette: 0.45, grain: 0.045,
};
