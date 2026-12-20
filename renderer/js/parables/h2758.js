// h2758 «مَنْ حَجَّ لِلهِ فَلَمْ يَرْفُثْ وَلَمْ يَفْسُقْ رَجَعَ كَيَوْمِ وَلَدَتْهُ أُمُّهُ» (Abu Hurayrah; al-Bukhari & Muslim) : STORY EPISODE for
// a SAYING (everyday situations, no named people, no claimed historical event). Built only from the hadith and its
// HadeethEnc explanation: «مَنْ حَجَّ لله تعالى ولم يرفث، والرَّفَث الجماع ومقدماته …، ويطلق أيضًا على القول الفاحش، ولم يفسق، بفعل
// المعاصي والسيئات، ومن الفسوق فعل محظورات الإحرام، رَجع من حَجِّهِ مغفورًا له». One pilgrim's Hajj, from his door and back:
//   0 cover   the open plain in the golden afternoon: the pilgrim in white ihram, his hands raised in supplication, the white
//             crowd and the tents behind him (the title)
//   1 hook    dawn over his village: the camera comes down; his door opens on the dark house (a lamp inside), he steps out with
//             his saffron bag and his staff and closes the door (his family is never shown)
//   2 the caravan sets out across the desert from the edge of the village; he walks beside the camels
//   3 «مَنْ حَجَّ لِلهِ» the long road: the caravan small in the wide desert, the day running into sunset and night (time-lapse)
//   4 the stopping place at dawn (acacias, other travellers already in white): a white cloth sweeps the screen and he stands
//     in ihram (bare head, the two white cloths); he settles the cloth on his shoulder and walks on
//   5 «فَلَمْ يَرْفُثْ» the road thick with pilgrims in white: a man hurrying past knocks his staff out of his hand; he does not
//     answer harshly: an open, calm palm, a hand on his chest; the other picks the staff up and gives it back; they walk on
//     together («القول الفاحش»: no foul word)
//   6 «وَلَمْ يَفْسُقْ» the tents at dusk, lamps lit: at his tent he opens his bag and finds a small flask of perfume; he looks at
//     it, touches the white cloth of his ihram, and puts it back closed («ومن الفسوق فعل محظورات الإحرام»: perfume is one of them)
//   7 the open plain at noon running to sunset: the white crowd, the tents, a granite hill; he stands, his hands raised
//   8 «رَجَعَ كَيَوْمِ وَلَدَتْهُ أُمُّهُ» sunrise, his village again: he walks home; a neighbour comes out and takes his hands; his
//     door opens on a warm light and he goes in (the words «كيوم ولدته أمه» stay words only: no mother, no baby)
//   9 the camera rises over the roofs into the morning (pages, source, brand).
// The Kaaba and the Black Stone are never drawn (no shot is in Makkah's Sanctuary). Faceless adult men only; no women, no
// children. Nothing for Allah (no light or sign from the sky at «لله»); never the Prophet ﷺ in any form. Nothing of the
// unseen: forgiveness is never pictured. The pilgrim = teal robe, sand cloak, white turban, black beard, saffron bag and a
// staff; in ihram: the two white cloths, bare dark hair, the same saffron bag and staff. No text here: every string comes
// from render_data.
const W = 1080, H = 1920;
let K, D, BUF, BUFX;
const ANCH = {}, A = {}, F = {};

// ------------------------------------------------------------------ characters
const SKIN_H = '#c49a74', BEARD_H = '#1e150f', BAG = '#d08a2a', STAFF = '#6e4a2c', CAMEL_COL = '#c69a6c';
const LK = {
  H0: { skin: SKIN_H, beard: BEARD_H, robe: '#2f6f7e', robe2: '#d9b26a', cloak: true, wrap: '#fbf6ea', wrapStyle: 'turban', trousers: '#24474f', bundle: BAG },
  H1: { skin: SKIN_H, beard: BEARD_H, robe: '#f7f4ec', robe2: '#ebe5d6', cloak: true, rolled: true, wrap: BEARD_H, wrapStyle: 'cap', trousers: '#e6e0d2', bundle: BAG },
  J: { skin: '#8e6244', beard: '#241a12', robe: '#f4f0e6', robe2: '#e8e2d4', cloak: true, rolled: true, wrap: '#16100a', wrapStyle: 'cap', trousers: '#e2dccc', bundle: '#6e4c30' },
  C: { skin: '#a87a58', beard: '#9a948a', robe: '#f2eee4', robe2: '#e6e0d2', cloak: true, rolled: true, wrap: '#8a847a', wrapStyle: 'cap', trousers: '#e0dacc' },
  N: { skin: '#b88a66', beard: '#9a9288', robe: '#8a5a3a', robe2: '#e2d4b4', cloak: true, wrap: '#fbf8f0', wrapStyle: 'turban', trousers: '#5a3a26' },
};
// travellers (everyday clothes) and pilgrims (ihram) for the crowds
const TRAV = [
  { skin: '#b88a66', beard: '#3a2a20', robe: '#8e6a4a', wrap: '#ece4d2', wrapStyle: 'turban', trousers: '#4e3a2a' },
  { skin: '#a87c5a', beard: '#5a524a', robe: '#5c6c80', robe2: '#c8b48a', cloak: true, wrap: '#e4dccb', wrapStyle: 'ghutra', trousers: '#3a4250' },
  { skin: '#c49a76', beard: '#2a1e16', robe: '#a2603e', wrap: '#efe8d8', wrapStyle: 'turban', trousers: '#5a3a26', bundle: '#7a5a3a' },
];
const PILG = [];
for (const [skin, hair, beard] of [['#c49a76', '#1e150f', '#1e150f'], ['#a87c5a', '#2a2018', '#2a2018'], ['#8e6244', '#16100a', '#241a12'], ['#bd9070', '#7a746a', '#9a948a'],
  ['#d0a684', '#3a2a1e', '#3a2a1e'], ['#6e4a32', '#120c08', '#1a120c'], ['#b88a66', '#5a4a3a', '#6a5a4a'], ['#c09272', '#22180f', '#22180f']])
  PILG.push({ skin, beard, robe: '#f5f1e8', robe2: '#e9e3d5', cloak: true, rolled: true, wrap: hair, wrapStyle: 'cap', trousers: '#e4ded0' });

// ------------------------------------------------------------------ time of day
const BASE = { top: '#4a7cc0', mid: '#8fb4da', low: '#ead6b6', hor: '#f6d8a8', sunA: 1, sunX: 0.5, sunH: 500, moonA: 0, stars: 0,
  sand: '#dcbc8a', sandD: '#c49e6c', rock: '#8a6a5a', rockD: '#54403a', rockL: '#c09a7a', mud: '#c99c6c', mudD: '#9a7050',
  grade: '#ffe8c8', gradeA: 0.12, rim: '#ffdcaa', rimA: 0.6, key: '#fff0d2', keyA: 0.2, glowC: '#ffd090', glowA: 0.1,
  dust: 0.2, haze: '#f0d8b4', hazeA: 0.3, lamp: 0, dir: 1, night: 0, cloudA: 0.6 };
const T = (o) => ({ ...BASE, ...o });
const TOD = {
  dawn: T({ top: '#3e4f8a', mid: '#9a8fb0', low: '#f0b894', hor: '#ffcf9a', sunA: 0.85, sunX: 0.16, sunH: 70, stars: 0.18, moonA: 0.45, grade: '#ffd8bc',
    gradeA: 0.2, rim: '#ffc896', rimA: 0.75, key: '#ffe0c0', dir: -1, glowC: '#ffb27a', glowA: 0.16, haze: '#f2c4a4', night: 0.1, lamp: 0.8, mud: '#c69070', mudD: '#946454' }),
  morning: T({ top: '#4a80c4', mid: '#94b8dc', low: '#efdcbc', hor: '#f8deb0', sunX: 0.2, sunH: 520, dir: -1, gradeA: 0.1, glowA: 0.08 }),
  noon: T({ top: '#3d76bc', mid: '#8ab6de', low: '#efe2c8', hor: '#f7e6c2', sunX: 0.62, sunH: 1000, sunA: 0.85, dir: 0.3, gradeA: 0.06, rimA: 0.45, keyA: 0.26, glowA: 0.05, hazeA: 0.36 }),
  golden: T({ top: '#4a66a0', mid: '#b6a694', low: '#f4c48c', hor: '#ffbc74', sunX: 0.86, sunH: 330, dir: 1, grade: '#ffd2a0', gradeA: 0.24, rim: '#ffc27a', rimA: 0.82,
    key: '#ffd49c', glowC: '#ffb468', glowA: 0.16, dust: 0.3, sand: '#e2b680', sandD: '#c49464', rock: '#946a54', rockL: '#d8a27a' }),
  sunset: T({ top: '#2e3a70', mid: '#8a6a8a', low: '#f09a70', hor: '#ffae6a', sunX: 0.88, sunH: 60, sunA: 0.8, dir: 1, grade: '#eaa088', gradeA: 0.34, rim: '#ff9e60', rimA: 0.72,
    key: '#ffb880', keyA: 0.16, glowC: '#ff9a58', glowA: 0.18, night: 0.3, sand: '#cf9a70', sandD: '#a8745a', hazeA: 0.36, haze: '#d8a090', lamp: 0.6, rock: '#7a5250', rockD: '#4a3038' }),
  dusk: T({ top: '#1e2550', mid: '#4c4878', low: '#b8788a', hor: '#e0907a', sunA: 0, stars: 0.45, moonA: 0.6, grade: '#9a98c8', gradeA: 0.38, rim: '#ffb070', rimA: 0.5, key: '#ffc890',
    keyA: 0.1, dir: 1, glowA: 0, night: 0.75, sand: '#9a8090', sandD: '#6a5670', rock: '#4a4058', rockD: '#2a2438', rockL: '#7a6a80', hazeA: 0.25, haze: '#6a6a92', dust: 0.06, lamp: 1 }),
  night: T({ top: '#0a1030', mid: '#1c2458', low: '#34406e', hor: '#4a4c78', sunA: 0, stars: 1, moonA: 1, grade: '#7a88c8', gradeA: 0.48, rim: '#9fb0ff', rimA: 0.45, key: '#c8d4ff',
    keyA: 0.06, dir: -1, glowA: 0, night: 1, sand: '#5a5a78', sandD: '#3a3a58', rock: '#2a2a42', rockD: '#181828', rockL: '#4a4a6a', hazeA: 0.18, haze: '#3a4070', dust: 0, lamp: 1 }),
};
const TODK = [[0, TOD.golden], [0.99, TOD.golden], [1.0, TOD.dawn], [5.6, TOD.dawn], [7.6, TOD.morning], [10.4, TOD.noon], [12.6, TOD.golden], [13.6, TOD.sunset],
  [14.8, TOD.dusk], [15.7, TOD.night], [16.0, TOD.dawn], [18.8, TOD.morning], [28.59, TOD.morning], [28.6, TOD.sunset], [30.6, TOD.dusk], [33.8, TOD.night],
  [34.99, TOD.night], [35.0, TOD.noon], [37.0, TOD.noon], [39.4, TOD.golden], [41.5, TOD.sunset], [41.59, TOD.sunset], [41.6, TOD.dawn], [44.5, TOD.dawn],
  [52, TOD.morning], [70, TOD.morning]];
const todAt = (t) => K.palAt(t, TODK);
const lightOf = (P, o = {}) => ({ dir: o.dir ?? P.dir, rim: P.rim, rimA: P.rimA * (o.shade ? 0.4 : 1), key: P.key, keyA: P.keyA * (o.shade ? 0.4 : 1),
  amb: o.shade ? '#3a2a40' : (P.night > 0.4 ? '#2a3058' : '#ffe8c4'), ambA: o.shade ? 0.22 : (P.night > 0.4 ? 0.14 * P.night : 0.04), shadow: '#24182a', tex: 0.12 });

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const breathe = (t, ph = 0) => 0.006 * Math.sin(t * 1.9 + ph);
const REST = [[-0.02, -0.5], [0.02, -0.49]];
const CHEST = [0.065, -0.66], OPEN = [0.24, -0.6], DUA = [[0.15, -0.79], [0.19, -0.78]];

// ------------------------------------------------------------------ perspective camera (metres: X lateral, D depth, up)
const view = (o) => ({ F: 1000, hz: 900, hc: 1.7, cx: W / 2, camX: 0, camD: 0, ...o });
function P3(v, X, Dd, up = 0) { const d = Math.max(0.25, Dd - v.camD), k = v.F / d; return [v.cx + (X - v.camX) * k, v.hz + (v.hc - up) * k, k]; }
function sky(ctx, v, t, P) {
  const hz = v.hz, g = ctx.createLinearGradient(0, hz - 1400, 0, hz + 10);
  g.addColorStop(0, P.top); g.addColorStop(0.5, P.mid); g.addColorStop(0.85, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, Math.max(0, Math.min(H, hz + 6)));
  if (P.stars > 0.02) K.stars(ctx, t, { n: 160, y0: 0, y1: Math.max(20, hz - 250), a: P.stars, seed: 11 });
  if (P.moonA > 0.02) K.moon(ctx, W * 0.78 - v.camX * 2, hz - 900, 34, P.moonA, { phase: 0.28, side: -1 });
  if (P.sunA > 0.01) { const sx = P.sunX * W - v.camX * 3, sy = hz - 30 - P.sunH; K.glow(ctx, sx, sy, 560, P.glowC, 0.3 * P.sunA); K.sun(ctx, sx, sy, 30, P.sunA, { col: '#fff3d6', halo: P.glowC }); }
  const c = A.clouds, cw = c.width, drift = -(t * 10 + v.camX * 40);
  if (P.cloudA * (1 - P.night) > 0.02) {
    ctx.save(); ctx.globalAlpha = P.cloudA * (1 - P.night * 0.8);
    for (let x = ((drift % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(P.night > 0.2 ? A.cloudsN : c, x, hz - 1350, cw, c.height);
    ctx.restore();
  }
}
// a painted backdrop (canvas c painted at `ppm` px per metre, its base on the ground at depth Dd, left edge at world X0)
function backdrop(ctx, v, c, Dd, ppm, X0, P, o = {}) {
  const [x0, yb, k] = P3(v, X0, Dd, 0), s = k / ppm, w = c.width * s, h = c.height * s;
  const sink = (o.sink ?? 0.02) * h;
  if (o.tile) { let x = x0 - Math.ceil(x0 / w) * w; for (; x < W; x += w) ctx.drawImage(c, x, yb - h + sink, w + 1, h); }
  else if (x0 < W && x0 + w > 0) ctx.drawImage(c, x0, yb - h + sink, w, h);
  if (o.tint) { ctx.save(); ctx.globalAlpha = o.tint; ctx.globalCompositeOperation = 'source-atop'; ctx.restore(); }
}
function ground(ctx, v, P, o = {}) {
  const hz = v.hz, col = o.col || P.sand, colD = o.colD || P.sandD;
  const g = ctx.createLinearGradient(0, hz, 0, H); g.addColorStop(0, K.mix(colD, P.haze, 0.45)); g.addColorStop(0.25, colD); g.addColorStop(1, col);
  ctx.fillStyle = g; ctx.fillRect(0, hz, W, H - hz);
  // ripples / ruts (lines of equal depth, a little wavy) and stones
  ctx.save(); ctx.strokeStyle = K.rgba(K.shade(colD, -0.3), 0.18);
  for (let i = 0; i < 26; i++) {
    const Dd = v.camD + 1.6 * Math.pow(1.17, i), q = P3(v, 0, Dd); if (q[1] > H + 10 || q[1] < hz + 1) continue;
    ctx.lineWidth = Math.max(0.6, 0.02 * q[2]); ctx.beginPath();
    for (let sx = -20; sx <= W + 20; sx += 30) { const X = v.camX + (sx - v.cx) / q[2]; const yy = q[1] + Math.sin(X * 0.9 + i * 1.7) * 0.05 * q[2]; sx < 0 ? ctx.moveTo(sx, yy) : ctx.lineTo(sx, yy); }
    ctx.stroke();
  }
  ctx.restore();
  for (const s of A.stones) {
    if (o.noStones) break;
    const sD = s[1] + Math.round((v.camD + 40 - s[1]) / 90) * 90; if (sD < v.camD + 1) continue;
    const q = P3(v, s[0] + Math.round((v.camX - s[0]) / 80) * 80, sD);
    const r = s[2] * q[2]; if (q[0] < -r || q[0] > W + r || q[1] < hz || r < 0.6) continue;
    ctx.fillStyle = K.shade(P.rockD, s[3] * 0.2); ctx.beginPath(); ctx.ellipse(q[0], q[1] - r * 0.25, r, r * 0.45, 0, Math.PI, 0); ctx.fill();
    ctx.fillStyle = K.rgba(P.rockL, 0.35); ctx.beginPath(); ctx.ellipse(q[0] + r * 0.25 * P.dir, q[1] - r * 0.38, r * 0.4, r * 0.15, 0, 0, K.TAU); ctx.fill();
  }
  if (o.road) { // a pale trodden road running into the distance (lateral band)
    ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = K.shade(col, 0.12);
    poly(ctx, [P3(v, v.camX - 60, o.road[0]), P3(v, v.camX + 60, o.road[0]), P3(v, v.camX + 60, o.road[1]), P3(v, v.camX - 60, o.road[1])]); ctx.fill(); ctx.restore();
  }
}
function finish(ctx, v, t, P, glows = []) {
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.gradeA; ctx.fillStyle = P.grade; ctx.fillRect(0, 0, W, H); ctx.restore();
  for (const L of glows) K.glow(ctx, L[0], L[1], L[2], L[4] || '#ffb45a', L[3], 'lighter');
  if (P.glowA > 0) K.glow(ctx, P.sunX * W, v.hz - 80 - P.sunH * 0.5, 1300, P.glowC, P.glowA, 'lighter', 0.55);
  if (P.dust > 0.02) K.motes(ctx, t, { n: 24, y0: 500, y1: 1700, col: '#ffe8bf', a: P.dust, r: [1.2, 3], rise: 8, seed: 97 });
}
// figures in perspective: a = {X, D, facing, pose, look, alpha}
function man(ctx, v, a, P, o = {}) {
  const q = P3(v, a.X, a.D), s = 1.75 * q[2] * (a.sc || 1);
  a.sx = q[0]; a.sy = q[1]; a.s = s;
  if (q[0] < -s || q[0] > W + s || (a.alpha ?? 1) <= 0.01 || a.D < v.camD + 0.3) return a;
  K.figure(ctx, q[0], q[1], s, a.facing, a.pose, a.look, o.L || lightOf(P, o), { shadowA: (P.night > 0.5 ? 0.25 : 0.42) * (a.alpha ?? 1), alpha: a.alpha ?? 1 });
  return a;
}
const handOf = (a, i) => { const h = a.pose._hands?.[i] || a.pose.hands[i]; return [a.sx + a.facing * h[0] * a.s, a.sy + h[1] * a.s]; };
function staffLine(ctx, base, top, k, P) {
  ctx.save(); ctx.strokeStyle = STAFF; ctx.lineCap = 'round'; ctx.lineWidth = Math.max(2, 0.035 * k);
  ctx.beginPath(); ctx.moveTo(base[0], base[1]); ctx.lineTo(top[0], top[1]); ctx.stroke();
  ctx.strokeStyle = K.rgba(P.rim, 0.45); ctx.lineWidth = Math.max(1, 0.01 * k); ctx.beginPath(); ctx.moveTo(base[0] + 0.01 * k, base[1]); ctx.lineTo(top[0] + 0.01 * k, top[1]); ctx.stroke();
  ctx.restore();
}
const walkP = (dist, o = {}) => K.walkPose(dist / 1.75, { lean: 0.05, stride: 0.75, ...o });

// ------------------------------------------------------------------ the camel rig (copied from h3716: walking and kneeling camels)
const BODY = [[0.3, -0.43], [0.37, -0.54], [0.39, -0.65], [0.32, -0.77], [0.2, -0.86], [0.08, -0.97], [-0.03, -1.02], [-0.15, -0.98], [-0.25, -0.89],
  [-0.35, -0.81], [-0.43, -0.73], [-0.46, -0.62], [-0.43, -0.5], [-0.33, -0.43], [-0.2, -0.39], [-0.04, -0.375], [0.12, -0.385], [0.24, -0.42]];
const ROOT = { fn: [0.24, -0.47], ff: [0.21, -0.47], hn: [-0.29, -0.47], hf: [-0.32, -0.47] };
const LEG = { f: [0.235, 0.235], h: [0.245, 0.24] };
const FOLD = { x: 0.36, y: -0.047 };
const KNEEL_FOOT = { fn: [0.215, -0.015], ff: [0.185, -0.015], hn: [-0.13, -0.015], hf: [-0.16, -0.015] };
const rot = (p, a) => [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)];
function bodyT(P) {
  const SF = [0.24, -0.47 + 0.36 * P.kF + (P.bob || 0)], SR = [-0.3, -0.47 + 0.39 * P.kR + (P.bob || 0)];
  const a = Math.atan2(SF[1] - SR[1], SF[0] - SR[0]), M = [(SF[0] + SR[0]) / 2, (SF[1] + SR[1]) / 2];
  return (p) => { const q = rot([p[0] + 0.03, p[1] + 0.47], a); return [M[0] + q[0], M[1] + q[1]]; };
}
function standFeet() { return { fn: [0.24, 0], ff: [0.21, 0], hn: [-0.29, 0], hf: [-0.32, 0] }; }
const CSTEP = 0.36 / 0.62;           // world distance (camel units) per pacing cycle
function walkFeet(ph) {
  const Ls = 0.36, beta = 0.62, lift = 0.07;
  const foot = (q, nx) => {
    q = ((q % 1) + 1) % 1;
    if (q < beta) return [nx + K.lerp(Ls / 2, -Ls / 2, q / beta), 0];
    const u = (q - beta) / (1 - beta);
    return [nx + K.lerp(-Ls / 2, Ls / 2, K.ease.inOutSine(u)), -lift * Math.sin(Math.PI * u)];
  };
  return { fn: foot(ph, 0.24), hn: foot(ph + 0.03, -0.29), ff: foot(ph + 0.5, 0.21), hf: foot(ph + 0.53, -0.32) };
}
function legPts(Tf, P, key) {
  const front = key[0] === 'f', r = Tf(ROOT[key]), f = P.feet[key];
  const [j] = K.ik(r, [f[0], f[1]], LEG[key[0]][0], LEG[key[0]][1], front ? -1 : 1);
  return [r, j, f];
}
function catmull(pts, closed, n = 6) {
  const out = [], N = pts.length, get = (i) => (closed ? pts[((i % N) + N) % N] : pts[Math.max(0, Math.min(N - 1, i))]);
  const segs = closed ? N : N - 1;
  for (let i = 0; i < segs; i++) {
    const p0 = get(i - 1), p1 = get(i), p2 = get(i + 1), p3 = get(i + 2);
    for (let k = 0; k < n; k++) {
      const u = k / n, u2 = u * u, u3 = u2 * u;
      out.push([0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * u + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * u2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * u3),
        0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * u + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * u2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * u3)]);
    }
  }
  if (!closed) out.push(pts[N - 1]);
  return out;
}
function poly(x, pts) { x.beginPath(); pts.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); x.closePath(); }
function tube(x, pts, ws) {
  const S = catmull(pts, false, 8), L = [], R = [];
  for (let i = 0; i < S.length; i++) {
    const u = (i / (S.length - 1)) * (pts.length - 1), k = Math.min(pts.length - 2, Math.floor(u)), w = K.lerp(ws[k], ws[k + 1], u - k);
    const a = S[Math.max(0, i - 1)], b = S[Math.min(S.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1;
    L.push([S[i][0] - (dy / d) * w, S[i][1] + (dx / d) * w]); R.push([S[i][0] + (dy / d) * w, S[i][1] - (dx / d) * w]);
  }
  poly(x, L.concat(R.reverse())); x.fill();
  for (const [p, w] of [[S[0], ws[0]], [S[S.length - 1], ws[ws.length - 1]]]) { x.beginPath(); x.arc(p[0], p[1], w, 0, K.TAU); x.fill(); }
}
function drawLeg(x, pts, key, col) {
  const front = key[0] === 'f';
  x.fillStyle = col;
  tube(x, pts, front ? [0.062, 0.034, 0.026] : [0.075, 0.036, 0.026]);
  x.beginPath(); x.arc(pts[1][0], pts[1][1], front ? 0.038 : 0.036, 0, K.TAU); x.fill();
  const f = pts[2];
  x.beginPath(); x.ellipse(f[0] + 0.018, f[1] - 0.012, 0.05, 0.02, 0, 0, K.TAU); x.fill();
}
// returns local points: {head (muzzle), neck (rope rest), seat (on the hump), rump}
function camelShape(x, P, col) {
  const Tf = bodyT(P), dark = K.shade(col, -0.3), far = K.shade(col, -0.2);
  const legs = { hf: legPts(Tf, P, 'hf'), ff: legPts(Tf, P, 'ff'), hn: legPts(Tf, P, 'hn'), fn: legPts(Tf, P, 'fn') };
  drawLeg(x, legs.hf, 'hf', dark); drawLeg(x, legs.ff, 'ff', far);
  const tb = Tf([-0.425, -0.7]), sw = P.tail || 0;
  x.strokeStyle = K.shade(col, -0.12); x.lineWidth = 0.022; x.lineCap = 'round';
  x.beginPath(); x.moveTo(tb[0], tb[1]); x.quadraticCurveTo(tb[0] - 0.05, tb[1] + 0.08, tb[0] - 0.03 + sw, tb[1] + 0.21); x.stroke();
  x.fillStyle = K.shade(col, -0.35); x.beginPath(); x.ellipse(tb[0] - 0.03 + sw, tb[1] + 0.22, 0.016, 0.035, 0.1, 0, K.TAU); x.fill();
  x.fillStyle = col; poly(x, catmull(BODY.map(Tf), true, 6)); x.fill();
  // a lighter belly and a soft shading of the hump
  const bg = x.createLinearGradient(0, -1.05, 0, -0.35); bg.addColorStop(0, K.rgba('#fff4dc', 0.14)); bg.addColorStop(0.6, K.rgba('#000000', 0)); bg.addColorStop(1, K.rgba('#3a2010', 0.18));
  x.fillStyle = bg; poly(x, catmull(BODY.map(Tf), true, 6)); x.fill();
  const B0 = Tf([0.37, -0.6]), n = P.neck || [0, 0], kn = P.kF ?? 0;
  const H0 = [B0[0] + 0.31 + n[0], B0[1] - 0.3 - 0.1 * kn + n[1]];
  const C1 = [B0[0] + 0.12 + n[0] * 0.3, B0[1] + 0.035 + n[1] * 0.2], C2 = [B0[0] + 0.25 + n[0] * 0.7, B0[1] - 0.06 + n[1] * 0.6];
  x.fillStyle = col; tube(x, [Tf([0.22, -0.68]), B0, C1, C2, H0], [0.15, 0.115, 0.08, 0.06, 0.05]);
  const ha = P.head || 0.12;
  x.save(); x.translate(H0[0], H0[1]); x.rotate(ha); x.scale(1.32, 1.32);
  x.fillStyle = col;
  poly(x, catmull([[-0.045, -0.02], [0.0, -0.046], [0.07, -0.04], [0.15, -0.022], [0.188, 0.0], [0.19, 0.022], [0.17, 0.038], [0.14, 0.05], [0.09, 0.046], [0.02, 0.05], [-0.04, 0.03]], true, 5)); x.fill();
  x.fillStyle = K.shade(col, -0.18);
  x.beginPath(); x.ellipse(-0.035, -0.036, 0.022, 0.012, -0.5, 0, K.TAU); x.fill();
  x.strokeStyle = K.rgba('#000000', 0.18); x.lineWidth = 0.006;
  x.beginPath(); x.moveTo(0.185, 0.024); x.quadraticCurveTo(0.16, 0.03, 0.13, 0.03); x.stroke();
  // the halter: a cord round the muzzle and behind the ears
  x.strokeStyle = '#5a3a24'; x.lineWidth = 0.012;
  x.beginPath(); x.ellipse(0.11, 0.012, 0.012, 0.042, 0.15, 0, K.TAU); x.stroke();
  x.beginPath(); x.moveTo(0.11, -0.03); x.lineTo(0.0, -0.04); x.stroke();
  x.restore();
  const muzzle = [H0[0] + Math.cos(ha) * 0.15 - Math.sin(ha) * 0.05, H0[1] + Math.sin(ha) * 0.15 + Math.cos(ha) * 0.05];
  drawLeg(x, legs.hn, 'hn', K.shade(col, -0.04));
  const fold = K.clamp((kn - 0.6) / 0.4);
  if (fold > 0) {
    x.save(); x.globalAlpha = fold; x.fillStyle = K.shade(col, 0.04);
    x.beginPath(); x.roundRect(0.16, FOLD.y - 0.047, 0.32, 0.094, 0.047); x.fill();
    x.fillStyle = K.shade(col, -0.1); x.beginPath(); x.ellipse(0.455, FOLD.y + 0.005, 0.03, 0.036, 0, 0, K.TAU); x.fill();
    x.restore();
    if (fold < 1) { x.save(); x.globalAlpha = 1 - fold; drawLeg(x, legs.fn, 'fn', K.shade(col, 0.02)); x.restore(); }
  } else drawLeg(x, legs.fn, 'fn', K.shade(col, 0.02));
  x.strokeStyle = K.rgba('#000000', 0.12); x.lineWidth = 0.008;
  const h1 = Tf([-0.2, -0.62]), h2 = Tf([-0.26, -0.5]), h3 = Tf([-0.33, -0.56]);
  x.beginPath(); x.moveTo(h1[0], h1[1]); x.quadraticCurveTo(h3[0], h3[1], h2[0], h2[1]); x.stroke();
  return { muzzle, neck: Tf([0.36, -0.7]), seat: Tf([-0.07, -1.0]), rump: Tf([-0.4, -0.72]), shoulder: Tf([0.2, -0.75]), tilt: Math.atan2((-0.47 + 0.36 * P.kF) - (-0.47 + 0.39 * P.kR), 0.54) };
}
function camel(ctx, sx, sy, s, facing, P, Lt, alpha = 1, col = CAMEL_COL) {
  if (s < 2 || alpha <= 0.004) return null;
  const cw = Math.ceil(s * 1.55), ch = Math.ceil(s * 1.25), ox = Math.ceil(s * 0.55), oy = Math.ceil(s * 1.13);
  if (F.a.width < cw + 2 || F.a.height < ch + 2) { [F.a, F.ax] = K.mk(Math.max(cw + 2, F.a.width), Math.max(ch + 2, F.a.height)); [F.b, F.bx] = K.mk(F.a.width, F.a.height); }
  const x = F.ax;
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.clearRect(0, 0, F.a.width, F.a.height);
  x.save(); x.beginPath(); x.rect(0, 0, cw, oy + 0.004 * s); x.clip();
  x.setTransform(s, 0, 0, s, ox, oy);
  const pts = camelShape(x, P, col);
  x.restore();
  x.setTransform(1, 0, 0, 1, 0, 0);
  const lx = (Lt.dir ?? -1) * facing, sg = Math.sign(lx) || 1;
  x.save(); x.globalCompositeOperation = 'source-atop';
  const g = x.createLinearGradient(ox - sg * s * 0.6, 0, ox + sg * s * 0.6, 0);
  g.addColorStop(0, K.rgba('#120c1c', 0.3)); g.addColorStop(0.5, K.rgba('#120c1c', 0.06)); g.addColorStop(1, K.rgba(Lt.key || '#ffd1a0', Lt.keyA ?? 0.14));
  x.fillStyle = g; x.fillRect(0, 0, cw, ch);
  const v = x.createLinearGradient(0, oy - s * 0.5, 0, oy); v.addColorStop(0, K.rgba('#120c1c', 0)); v.addColorStop(1, K.rgba('#120c1c', 0.26));
  x.fillStyle = v; x.fillRect(0, 0, cw, ch);
  x.globalAlpha = 0.12; x.drawImage(K.TEX.brush, 0, 0, 512, 512, 0, 0, s * 1.5, s * 1.5); x.globalAlpha = 1;
  x.restore();
  if (Lt.rimA > 0.01) {
    const b = F.bx, rw = Math.max(1.5, s * 0.011);
    b.setTransform(1, 0, 0, 1, 0, 0); b.globalCompositeOperation = 'source-over'; b.globalAlpha = 1; b.clearRect(0, 0, F.b.width, F.b.height);
    b.drawImage(F.a, 0, 0); b.globalCompositeOperation = 'destination-out'; b.drawImage(F.a, -Math.sign(lx || 1) * rw, rw * 0.5);
    b.globalCompositeOperation = 'source-in'; b.fillStyle = Lt.rim; b.fillRect(0, 0, cw, ch);
    x.save(); x.globalCompositeOperation = 'source-atop'; x.globalAlpha = Math.min(1, Lt.rimA); x.drawImage(F.b, 0, 0); x.restore();
  }
  ctx.save(); ctx.globalAlpha = alpha;
  ctx.drawImage(K.glowSprite('#000000'), sx - s * 0.5, sy - s * 0.03, s * 1.15, s * 0.07);
  ctx.translate(sx, sy); ctx.scale(facing, 1); ctx.drawImage(F.a, 0, 0, cw, ch, -ox, -oy, cw, ch);
  ctx.restore();
  const S = (p) => [sx + facing * p[0] * s, sy + p[1] * s];
  return { muzzle: S(pts.muzzle), neck: S(pts.neck), seat: S(pts.seat), rump: S(pts.rump), shoulder: S(pts.shoulder), tilt: pts.tilt };
}
function rope(ctx, a, b, sag, z, col = '#4a3020') {
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, 2.4 * z); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo((a[0] + b[0]) / 2, Math.max(a[1], b[1]) + sag, b[0], b[1]); ctx.stroke(); ctx.restore();
}
// 2-D keyframes [[t, [x, y]], ...]
const kp = (t, k) => [kf(t, k.map(([tt, p]) => [tt, p[0]])), kf(t, k.map(([tt, p]) => [tt, p[1]]))];
// a kneeling camel, alive (chewing, the head turning now and then)
function kneelCamel(t, ph = 0) {
  const feet = {}; for (const k in KNEEL_FOOT) feet[k] = [...KNEEL_FOOT[k]];
  const nod = Math.sin(t * 0.6 + ph), look = Math.max(0, Math.sin(t * 0.21 + ph)) ** 6;
  return { kF: 1, kR: 1, feet, bob: 0, tail: 0.02 * Math.sin(t * 0.9 + ph),
    neck: [0.015 * nod - 0.05 * look, 0.012 * Math.sin(t * 2.2 + ph) + 0.01 * nod], head: 0.08 + 0.05 * nod - 0.1 * look };
}



// a walking camel pose at world distance x (metres): the feet in step with the ground
function camelWalk(x, t, ph0 = 0, amp = 1) {
  const ph = x / (CSTEP * 1.95) + ph0;
  const wf = walkFeet(ph), st = standFeet(), feet = {};
  for (const k of ['fn', 'ff', 'hn', 'hf']) feet[k] = [K.lerp(st[k][0], wf[k][0], amp), K.lerp(st[k][1], wf[k][1], amp)];
  const nod = Math.sin(t * 0.7 + ph0);
  return { kF: 0, kR: 0, feet, bob: amp * 0.012 * Math.sin(ph * K.TAU * 2), tail: 0.02 * Math.sin(t * 1.1 + ph0),
    neck: [0.012 * nod + 0.02 * amp * Math.sin(ph * K.TAU * 2), 0.01 * nod], head: 0.1 + 0.05 * nod };
}
function camelLoad(ctx, C, s, kind = 0) {
  if (!C) return;
  const [x, y] = C.seat;
  ctx.save();
  ctx.fillStyle = '#7a3a2a'; ctx.beginPath(); ctx.ellipse(x, y + s * 0.04, s * 0.2, s * 0.07, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#e0c080'; ctx.fillRect(x - s * 0.19, y + s * 0.03, s * 0.38, s * 0.015);
  const cols = [['#cbb894', '#a8865a'], ['#8a5a3a', '#cbb894'], ['#d8c8a4', '#6a5a7a']][kind % 3];
  for (const [dx, dy, ci] of [[-0.13, 0.1, 0], [0.13, 0.1, 1], [0, -0.03, 0]]) {
    ctx.fillStyle = cols[ci]; ctx.beginPath(); ctx.roundRect(x + dx * s - s * 0.09, y + dy * s - s * 0.08, s * 0.18, s * 0.14, s * 0.035); ctx.fill();
    ctx.strokeStyle = '#5a3a22'; ctx.lineWidth = Math.max(1, s * 0.006); ctx.beginPath(); ctx.moveTo(x + dx * s, y + dy * s - s * 0.08); ctx.lineTo(x + dx * s, y + dy * s + s * 0.06); ctx.stroke();
  }
  ctx.restore();
}
function camelAt(ctx, v, X, Dd, facing, pose, P, kind = 0, alpha = 1) {
  const q = P3(v, X, Dd), s = 1.95 * q[2];
  if (q[0] < -s * 1.2 || q[0] > W + s * 1.2 || Dd < v.camD + 0.5) return null;
  const r = camel(ctx, q[0], q[1], s, facing, pose, lightOf(P), alpha);
  camelLoad(ctx, r, s, kind);
  return r;
}

// ------------------------------------------------------------------ objects
function tent(ctx, v, X, Dd, P, w = 4.2, o = {}) {
  const q = P3(v, X, Dd), s = q[2] / 60, c = A.tent;
  if (q[0] + c.width * s * 0.6 < 0 || q[0] - c.width * s * 0.6 > W || Dd < v.camD + 0.6) return;
  const sc = (w / 4.2) * s;
  ctx.drawImage(c, q[0] - (c.width / 2) * sc, q[1] - c.height * sc + 6 * sc, c.width * sc, c.height * sc);
  if (P.night > 0.3) { ctx.save(); ctx.globalAlpha = 0.55 * P.night; ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = '#5a5a90'; ctx.drawImage(A.tentN, q[0] - (c.width / 2) * sc, q[1] - c.height * sc + 6 * sc, c.width * sc, c.height * sc); ctx.restore(); }
  // the lamp at its door: drawn now, in depth order (a nearer tent hides it)
  if (o.glows && P.lamp > 0.05 && q[2] < 160) K.glow(ctx, q[0] + 0.9 * q[2] * (w / 4.2), q[1] - 1.1 * q[2], Math.min(1.6 * q[2], 150), '#ffb45a', 0.42 * P.lamp * (0.92 + 0.08 * Math.sin(Dd * 3 + X)), 'lighter');
}
function acacia(ctx, v, X, Dd, sc = 1, flip = 1) {
  const q = P3(v, X, Dd), s = (q[2] / 60) * sc, c = A.acacia;
  if (q[0] + c.width * s < 0 || q[0] - c.width * s > W || Dd < v.camD + 0.6) return;
  ctx.save(); ctx.translate(q[0], q[1]); ctx.scale(flip, 1); ctx.drawImage(c, -(c.width / 2) * s, -c.height * s + 4 * s, c.width * s, c.height * s); ctx.restore();
}
// a small brass lantern hanging by the tent door (lit at dusk)
function lantern(ctx, v, X, Dd, up, t, P, glows) {
  const q = P3(v, X, Dd, up), k = q[2], s = 0.32 * k, sw = Math.sin(t * 1.4) * s * 0.04, lit = P.lamp;
  ctx.save(); ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = Math.max(1, s * 0.04); ctx.beginPath(); ctx.moveTo(q[0], q[1] - s * 0.5); ctx.lineTo(q[0] + sw, q[1]); ctx.stroke();
  ctx.fillStyle = '#7a5a2a'; ctx.beginPath(); ctx.moveTo(q[0] - s * 0.14 + sw, q[1]); ctx.lineTo(q[0] + s * 0.14 + sw, q[1]); ctx.lineTo(q[0] + s * 0.2 + sw, q[1] + s * 0.12); ctx.lineTo(q[0] - s * 0.2 + sw, q[1] + s * 0.12); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.mix('#5a4a3a', '#ffd88a', lit); ctx.beginPath(); ctx.roundRect(q[0] - s * 0.16 + sw, q[1] + s * 0.12, s * 0.32, s * 0.38, s * 0.06); ctx.fill();
  ctx.fillStyle = '#7a5a2a'; ctx.beginPath(); ctx.moveTo(q[0] - s * 0.2 + sw, q[1] + s * 0.5); ctx.lineTo(q[0] + s * 0.2 + sw, q[1] + s * 0.5); ctx.lineTo(q[0] + sw, q[1] + s * 0.64); ctx.closePath(); ctx.fill();
  ctx.restore();
  if (lit > 0.02) K.glow(ctx, q[0] + sw, q[1] + s * 0.3, Math.min(2.2 * s, 260), '#ffb45a', 0.55 * lit * (0.93 + 0.07 * Math.sin(t * 7)), 'lighter');
}
// the pilgrim's saffron bag on the ground (open u 0..1) and the small flask of perfume
function bagOnGround(ctx, x, y, s, open) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = BAG; ctx.beginPath(); ctx.moveTo(-s * 0.1, 0); ctx.quadraticCurveTo(-s * 0.13, -s * 0.12, -s * 0.07, -s * 0.15); ctx.lineTo(s * 0.07, -s * 0.15);
  ctx.quadraticCurveTo(s * 0.13, -s * 0.12, s * 0.1, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.rgba('#000000', 0.15); ctx.fillRect(-s * 0.1, -s * 0.03, s * 0.2, s * 0.03);
  // the flap: closed over the mouth, or folded back
  ctx.fillStyle = K.shade(BAG, -0.22);
  ctx.save(); ctx.translate(0, -s * 0.15); ctx.scale(1, K.lerp(1, -0.7, open));
  ctx.beginPath(); ctx.moveTo(-s * 0.075, 0); ctx.lineTo(s * 0.075, 0); ctx.lineTo(s * 0.05, s * 0.07); ctx.lineTo(-s * 0.05, s * 0.07); ctx.closePath(); ctx.fill(); ctx.restore();
  if (open > 0.4) { ctx.fillStyle = K.rgba('#2a1a10', 0.6 * open); ctx.beginPath(); ctx.ellipse(0, -s * 0.15, s * 0.06, s * 0.012, 0, 0, K.TAU); ctx.fill(); }
  ctx.strokeStyle = K.shade(BAG, -0.4); ctx.lineWidth = Math.max(1, s * 0.006); ctx.beginPath(); ctx.moveTo(-s * 0.07, -s * 0.15); ctx.quadraticCurveTo(0, -s * 0.24, s * 0.07, -s * 0.15); ctx.stroke();
  ctx.restore();
}
function flask(ctx, x, y, s, rot = 0, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = K.rgba('#f6e8c8', 0.55); ctx.beginPath(); ctx.ellipse(0, 0, s * 0.022, s * 0.03, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#d89a3a'; ctx.beginPath(); ctx.ellipse(0, s * 0.006, s * 0.018, s * 0.022, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.rgba('#f6e8c8', 0.7); ctx.fillRect(-s * 0.007, -s * 0.05, s * 0.014, s * 0.024);
  ctx.fillStyle = '#5a3a22'; ctx.fillRect(-s * 0.009, -s * 0.058, s * 0.018, s * 0.012);
  ctx.fillStyle = K.rgba('#ffffff', 0.6); ctx.beginPath(); ctx.ellipse(-s * 0.008, -s * 0.006, s * 0.004, s * 0.01, 0, 0, K.TAU); ctx.fill();
  ctx.restore();
  K.glow(ctx, x, y, s * 0.06, '#ffd890', 0.18 * a);
}
function flock(ctx, t, t0, y0, dir = 1, n = 7, col = 'rgba(70,60,70,0.7)') {
  if (t < t0 || t > t0 + 8) return;
  for (let i = 0; i < n; i++) {
    const u = (t - t0 - i * 0.1) / 8; if (u < 0) continue;
    const x = dir > 0 ? -80 + u * (W + 200) + K.rnd(i, 3) * 140 : W + 80 - u * (W + 200) - K.rnd(i, 3) * 140, y = y0 + K.rnd(i, 4) * 160 - u * 160;
    const fl = Math.sin(t * 13 + i * 1.7), s = 12 + K.rnd(i, 5) * 6;
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - s, y - fl * s * 0.6); ctx.quadraticCurveTo(x - s * 0.4, y - s * 0.3, x, y); ctx.quadraticCurveTo(x + s * 0.4, y - s * 0.3, x + s, y - fl * s * 0.6); ctx.stroke(); ctx.restore();
  }
}

// ------------------------------------------------------------------ the village (houses at depth DV, his door at X = HDX)
const DV = 10, HDX = 1.2, NDX = -4.2, DOOR_W = 1.05, DOOR_H = 2.0;
// a door in the facade: open 0..1 (swings inside); warm 0..1 (the lamp light inside)
function door(ctx, v, X, P, open, warm, glows) {
  const a = P3(v, X - DOOR_W / 2, DV, 0), b = P3(v, X + DOOR_W / 2, DV, DOOR_H), k = a[2];
  const x0 = a[0], x1 = b[0], y0 = b[1], y1 = a[1];
  ctx.fillStyle = K.mix('#1a120e', '#ffcf86', 0.75 * warm); ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  if (warm > 0.02) {
    const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.rgba('#fff0c8', 0.4 * warm)); g.addColorStop(1, K.rgba('#ffb860', 0.2 * warm));
    ctx.fillStyle = g; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
    glows.push([(x0 + x1) / 2, (y0 + y1) / 2, 1.6 * k, 0.5 * warm, '#ffc070']);
    // the light falls out on the ground
    ctx.save(); ctx.globalAlpha = 0.35 * warm; ctx.fillStyle = '#ffd08a';
    poly(ctx, [[x0, y1], [x1, y1], P3(v, X + DOOR_W * 0.9, DV - 2.2), P3(v, X - DOOR_W * 0.9, DV - 2.2)]); ctx.fill(); ctx.restore();
  }
  // the door leaf, hinged on the left, swinging inwards
  const wl = (x1 - x0) * Math.cos(open * 1.35);
  ctx.fillStyle = '#6a4228'; ctx.fillRect(x0, y0, wl, y1 - y0);
  ctx.strokeStyle = K.rgba('#2a1a10', 0.5); ctx.lineWidth = Math.max(1, 0.03 * k);
  for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(x0 + (wl * i) / 4, y0); ctx.lineTo(x0 + (wl * i) / 4, y1); ctx.stroke(); }
  ctx.fillStyle = '#c8a04a'; if (wl > 6) { ctx.beginPath(); ctx.arc(x0 + wl * 0.85, (y0 + y1) / 2, Math.max(1.5, 0.04 * k), 0, K.TAU); ctx.fill(); }
}
function village(ctx, v, t, P, actors, o = {}) {
  sky(ctx, v, t, P);
  backdrop(ctx, v, A.hills, 260, 10, -130, P, { tile: true });
  K.haze(ctx, v.hz - 20, 70, P.haze, P.hazeA * 0.8);
  backdrop(ctx, v, A.palms, DV + 4, 100, -12, P);
  ground(ctx, v, P, { col: '#d6b486', colD: '#b8946a', noStones: false });
  const glows = [];
  backdrop(ctx, v, P.night > 0.05 || P.sunH < 200 ? A.housesD : A.houses, DV, 100, -10, P, { sink: 0 });
  // window lamps at dawn
  if (P.lamp > 0.05) for (const [wx, wy] of A.windows) { const q = P3(v, wx, DV, wy); glows.push([q[0], q[1], 0.9 * q[2], 0.25 * P.lamp]); }
  door(ctx, v, HDX, P, o.door ?? 0, o.warm ?? 0, glows);
  door(ctx, v, NDX, P, o.ndoor ?? 0, 0.2 * (o.ndoor ?? 0), glows);
  const list = actors.map((a) => ({ D: a.D, f: () => { man(ctx, v, a, P); if (a.draw) a.draw(ctx, v, a, P); } }));
  if (o.objs) list.push(...o.objs);
  list.sort((p, q) => q.D - p.D);
  for (const it of list) it.f();
  finish(ctx, v, t, P, glows);
}

// ------------------------------------------------------------------ the desert sets
function desert(ctx, v, t, P, objs, o = {}) {
  sky(ctx, v, t, P);
  backdrop(ctx, v, A.mount, 420, 4, -375, P, { tile: true });
  K.haze(ctx, v.hz - 30, 90, P.haze, P.hazeA);
  if (o.hills) backdrop(ctx, v, A.rocky, o.hills[0], o.hills[1], -130, P, { tile: true });
  if (o.dunes !== false) backdrop(ctx, v, A.dunes, o.dunesD ?? 60, (o.dunesD ?? 60) * 0.5, -60, P, { tile: true });
  K.haze(ctx, v.hz + 10, 50, P.haze, P.hazeA * 0.6);
  ground(ctx, v, P, { road: o.road });
  const glows = [];
  const list = objs.map((x) => (typeof x === 'function' ? { D: 0, f: x } : x));
  for (const it of list) if (it.glows) it.glows = glows;
  list.sort((p, q) => q.D - p.D);
  for (const it of list) it.f(glows);
  finish(ctx, v, t, P, glows);
}
let ctx_ = null;   // the context of the shot being drawn (set by each shot before building its objects)

// ------------------------------------------------------------------ the pilgrim and the others, shot by shot
// hook: he steps out of his door at dawn, closes it, walks off to the right
function heroDepart(t) {
  const a = { X: HDX, D: DV - 0.05, facing: 1, look: LK.H0, alpha: 1 };
  if (t < 3.9) { a.alpha = 0; return a; }
  if (t < 4.6) { const u = io(t, 3.9, 4.6); a.X = HDX + 0.15 * u; a.D = DV - 0.05 - 0.6 * u; a.pose = walkP(0.6 * u, { stride: 0.5 }); a.alpha = K.clamp((t - 3.9) / 0.25); return a; }
  if (t < 5.3) { a.X = HDX + 0.15; a.D = DV - 0.65; a.facing = -1; const r = pulse(t, 4.6, 4.85, 5.0, 5.3);
    a.pose = K.standPose({ hands: [REST[0], mixP(REST[1], [0.25, -0.55], r)], lean: 0.05 * r }); return a; }
  const d = (t - 5.3) * 1.15; a.X = HDX + 0.15 + d; a.D = DV - 0.65; a.pose = walkP(d); return a;
}
const staffOf = (a, v, P) => (ctx) => {
  if (!a.pose || (a.alpha ?? 1) < 0.05) return;
  const h = handOf(a, 1), k = a.s / 1.75, ang = 0.12 + 0.04 * Math.sin((a.pose.ph || 0) * K.TAU);
  staffLine(ctx, [h[0] + a.facing * 0.25 * k, a.sy - 2], [h[0] - a.facing * Math.sin(ang) * 0.2 * k, h[1] - 0.35 * k], k, P);
};
// the caravan leaves (morning): camels walking right, travellers beside them, the pilgrim nearest
const CARV = 1.05;   // m/s
function caravan(t, v, P, t0, Dc = 12, x0 = -7, n = 4, gapX = 4.2) {
  const out = [];
  for (let i = 0; i < n; i++) {
    const X = x0 - i * gapX + (t - t0) * CARV;
    out.push({ D: Dc, f: () => {
      const r = camelAt(ctx_, v, X, Dc, 1, camelWalk(X, t, i * 0.37), P, i);
      if (r && i > 0) { const prev = out[i - 1].r; if (prev) rope(ctx_, r.muzzle, prev.rump, 20 * (P3(v, X, Dc)[2] / 100), P3(v, X, Dc)[2] / 100); }
      out[i].r = r;
    } });
  }
  return out;
}

// ------------------------------------------------------------------ setup: painting
function paintClouds() {
  const base = K.paintSky({ w: 2160, h: 900, seed: 41, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.2, y1: 0.8, cover: 0.3, col: '#c9cfdc', lit: '#ffffff', litBottom: 0.75, sx: 700, sy: 70, flat: false } });
  return [base, K.tint(base, '#5a6090', 0.7)];
}
function wallDabs(x, x0, y0, w, h, col, seed, dens = 260) {
  for (let i = 0; i < (w * h) / dens; i++) K.dab(x, x0 + K.rnd(i, seed) * w, y0 + K.rnd(i, seed + 1) * h, 16 + K.rnd(i, seed + 2) * 54, 3 + K.rnd(i, seed + 3) * 6, (K.rnd(i, seed + 4) - 0.5) * 0.2, K.shade(col, (K.rnd(i, seed + 5) - 0.5) * 0.16), 0.26, i + seed * 1000, 3);
}
// the row of mud-brick houses (100 px per metre, X from -10 m): returns [day, dawn] canvases and the window list
function paintHouses() {
  const w = 2000, h = 700, base = h, out = [], wins = [];
  for (const [mud, mudD, shadeK] of [['#cfa272', '#9a7050', 0], ['#b8866a', '#80584a', 0.12]]) {
    const [c, x] = K.mk(w, h);
    let X = 0, i = 0;
    while (X < w) {
      const hw = 360 + K.rnd(i, 3) * 160, hh = 300 + K.rnd(i, 4) * 150;
      const col = K.shade(mud, (K.rnd(i, 5) - 0.5) * 0.12);
      x.fillStyle = col; x.fillRect(X, base - hh, hw + 2, hh);
      wallDabs(x, X, base - hh, hw, hh, col, 70 + i);
      // parapet, rain spouts, a band of shade under the roof
      x.fillStyle = K.shade(col, -0.18); x.fillRect(X, base - hh, hw, 16);
      for (let px = X + 10; px < X + hw - 20; px += 46) { x.fillStyle = col; x.fillRect(px, base - hh - 16, 26, 16); }
      x.fillStyle = '#6a4a30'; x.fillRect(X + hw * 0.2, base - hh + 22, 34, 8);
      // small windows (shuttered)
      for (const wx of [0.25, 0.7]) {
        const cx = X + hw * wx, cy = base - hh * 0.62;
        x.fillStyle = '#3a2618'; x.fillRect(cx - 18, cy - 24, 36, 40);
        x.strokeStyle = '#8a6440'; x.lineWidth = 3; for (let k = -1; k <= 1; k++) { x.beginPath(); x.moveTo(cx + k * 10, cy - 24); x.lineTo(cx + k * 10, cy + 16); x.stroke(); }
        if (shadeK === 0) wins.push([(cx - 0) / 100 - 10, (base - cy) / 100]);
      }
      // the wall foot
      x.fillStyle = K.rgba('#3a2a1a', 0.18); x.fillRect(X, base - 30, hw, 30);
      X += hw; i++;
    }
    // door frames (his door and his neighbour's; other doors painted shut)
    for (const dx of [HDX, NDX, 6.4, -8.2]) {
      const cx = (dx + 10) * 100;
      x.fillStyle = '#4a3020'; x.fillRect(cx - DOOR_W * 50 - 12, base - DOOR_H * 100 - 14, DOOR_W * 100 + 24, DOOR_H * 100 + 14);
      x.fillStyle = '#e8d8b8'; x.fillRect(cx - DOOR_W * 50 - 18, base - DOOR_H * 100 - 26, DOOR_W * 100 + 36, 14);
      if (dx !== HDX && dx !== NDX) { x.fillStyle = '#6a4228'; x.fillRect(cx - DOOR_W * 50, base - DOOR_H * 100, DOOR_W * 100, DOOR_H * 100); }
    }
    if (shadeK) { x.globalCompositeOperation = 'source-atop'; x.fillStyle = K.rgba('#5a4a70', 0.18); x.fillRect(0, 0, w, h); x.globalCompositeOperation = 'source-over'; }
    out.push(c);
  }
  return { day: out[0], dawn: out[1], wins };
}
function palmCrown(x, cx, cy, L, col) {
  x.fillStyle = col;
  for (let k = 0; k < 11; k++) {
    const a = -Math.PI / 2 + (k / 10 - 0.5) * 3.8, Lk = L * (0.75 + 0.3 * ((k * 7) % 3) / 2);
    const ex = cx + Math.cos(a) * Lk, ey = cy + Math.sin(a) * Lk * 0.55 + Lk * 0.35;
    x.beginPath(); x.moveTo(cx, cy); x.quadraticCurveTo(cx + Math.cos(a) * Lk * 0.6, cy + Math.sin(a) * Lk * 0.6 - Lk * 0.18, ex, ey);
    x.quadraticCurveTo(cx + Math.cos(a) * Lk * 0.5, cy + Math.sin(a) * Lk * 0.5 + Lk * 0.04, cx, cy + 5); x.fill();
  }
}
function paintPalms() {
  const w = 2400, h = 1200, [c, x] = K.mk(w, h);
  for (let i = 0; i < 16; i++) {
    const px = 80 + K.rnd(i, 21) * (w - 160), ph = 650 + K.rnd(i, 22) * 450, lean = (K.rnd(i, 23) - 0.5) * 80;
    x.strokeStyle = '#6a5038'; x.lineWidth = 16; x.lineCap = 'round';
    x.beginPath(); x.moveTo(px, h); x.quadraticCurveTo(px + lean * 0.3, h - ph * 0.5, px + lean, h - ph); x.stroke();
    x.strokeStyle = K.rgba('#3a2a1a', 0.35); x.lineWidth = 3;
    for (let yy = 30; yy < ph; yy += 26) { const u = yy / ph, xx = px + lean * u * u; x.beginPath(); x.moveTo(xx - 8, h - yy); x.lineTo(xx + 8, h - yy - 6); x.stroke(); }
    palmCrown(x, px + lean, h - ph, 150 + K.rnd(i, 24) * 60, K.shade('#5a6e3a', (K.rnd(i, 25) - 0.5) * 0.2));
  }
  return c;
}
function paintRocky(seed, w, h, top, amp, col, colL, colD) {
  const r = K.paintRidge({ w, h, seed, top, amp, cells: 5, oct: 4, stops: [[0, colL], [0.35, col], [1, colD]], paint: 0.8, vary: 0.2,
    rim: { col: '#ffe8cc', a: 0.25, w: 2 },
    deco: (x, ridgeY) => {
      // granite boulders and cracks
      for (let i = 0; i < 160; i++) {
        const bx = K.rnd(i, seed + 5) * w, by = ridgeY(bx) + 20 + K.rnd(i, seed + 6) * (h - ridgeY(bx)), r2 = 8 + K.rnd(i, seed + 7) * 30;
        x.fillStyle = K.rgba(colD, 0.35); x.beginPath(); x.ellipse(bx + 3, by + 3, r2, r2 * 0.7, 0, 0, K.TAU); x.fill();
        x.fillStyle = K.shade(col, (K.rnd(i, seed + 8) - 0.3) * 0.25); x.beginPath(); x.ellipse(bx, by, r2, r2 * 0.7, 0, 0, K.TAU); x.fill();
        x.fillStyle = K.rgba(colL, 0.4); x.beginPath(); x.ellipse(bx - r2 * 0.3, by - r2 * 0.3, r2 * 0.45, r2 * 0.25, 0, 0, K.TAU); x.fill();
      }
    } });
  return r.c;
}
function paintTent(night) {
  const [c, x] = K.mk(300, 260), base = 252;
  const body = night ? '#c8c4d8' : '#f6f2e8', side = night ? '#9a98b4' : '#d8d0bf';
  // guy ropes
  x.strokeStyle = '#8a7a60'; x.lineWidth = 2;
  for (const [a, b] of [[[150, 30], [8, base]], [[150, 30], [292, base]]]) { x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke(); }
  // body: a peaked canvas tent with curved sides
  x.fillStyle = side; x.beginPath(); x.moveTo(30, base); x.quadraticCurveTo(70, 110, 150, 34); x.quadraticCurveTo(230, 110, 270, base); x.closePath(); x.fill();
  x.fillStyle = body; x.beginPath(); x.moveTo(52, base); x.quadraticCurveTo(84, 118, 150, 40); x.quadraticCurveTo(216, 118, 248, base); x.closePath(); x.fill();
  // seams, the door
  x.strokeStyle = K.rgba('#8a7a60', 0.35); x.lineWidth = 2;
  for (const u of [-0.5, 0.5]) { x.beginPath(); x.moveTo(150, 40); x.quadraticCurveTo(150 + u * 40, 140, 150 + u * 70, base); x.stroke(); }
  x.fillStyle = '#4a3a30'; x.beginPath(); x.moveTo(122, base); x.quadraticCurveTo(140, 170, 150, 150); x.quadraticCurveTo(160, 170, 178, base); x.closePath(); x.fill();
  x.fillStyle = '#8a6a44'; x.fillRect(147, 18, 6, 26);
  return c;
}
function paintAcacia() {
  const [c, x] = K.mk(420, 300), base = 296;
  x.strokeStyle = '#4a3428'; x.lineCap = 'round';
  x.lineWidth = 14; x.beginPath(); x.moveTo(210, base); x.quadraticCurveTo(200, 210, 170, 140); x.stroke();
  x.lineWidth = 9; x.beginPath(); x.moveTo(205, 220); x.quadraticCurveTo(240, 170, 280, 130); x.stroke();
  x.lineWidth = 6; x.beginPath(); x.moveTo(185, 175); x.quadraticCurveTo(140, 150, 110, 130); x.stroke();
  for (let i = 0; i < 70; i++) {
    const cx = 60 + K.rnd(i, 31) * 300, cy = 110 + (K.rnd(i, 32) - 0.5) * 50 - Math.sin(((cx - 60) / 300) * Math.PI) * 30;
    x.fillStyle = K.shade('#6e7a3a', (K.rnd(i, 33) - 0.5) * 0.3); x.beginPath(); x.ellipse(cx, cy, 30 + K.rnd(i, 34) * 30, 12 + K.rnd(i, 35) * 8, 0, 0, K.TAU); x.fill();
  }
  return c;
}
// the far crowd: rows of tiny figures in white (a billboard; 30 px per metre)
function paintCrowd(seed, w = 3600, rows = 5) {
  const h = 190, [c, x] = K.mk(w, h);
  for (let r = 0; r < rows; r++) {
    const y = 40 + r * 24, sz = 0.55 + r * 0.12;
    for (let i = 0; i < w / (10 + r * 2); i++) {
      const px = K.rnd(i * 13 + r, seed) * w, hh = 50 * sz * (0.9 + 0.2 * K.rnd(i, seed + r + 3));
      const skin = ['#c49a76', '#8e6244', '#a87c5a', '#6e4a32'][Math.floor(K.rnd(i, seed + 9) * 4)];
      x.fillStyle = K.shade('#f4f0e6', -0.05 - (rows - r) * 0.03); x.beginPath(); x.roundRect(px - hh * 0.12, y + 40 * sz - hh * 0.85, hh * 0.24, hh * 0.85, hh * 0.08); x.fill();
      x.fillStyle = skin; x.beginPath(); x.arc(px, y + 40 * sz - hh * 0.92, hh * 0.07, 0, K.TAU); x.fill();
      if (K.rnd(i, seed + 4) > 0.7) { x.fillStyle = skin; x.beginPath(); x.arc(px + hh * 0.1, y + 40 * sz - hh * 0.8, hh * 0.04, 0, K.TAU); x.fill(); }
    }
  }
  return c;
}
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H);
  [F.a, F.ax] = K.mk(900, 800); [F.b, F.bx] = K.mk(900, 800);
  [A.clouds, A.cloudsN] = paintClouds();
  const hs = paintHouses(); A.houses = hs.day; A.housesD = hs.dawn; A.windows = hs.wins;
  A.palms = paintPalms();
  A.hills = paintRocky(23, 2600, 420, 160, 110, '#a88a7a', '#d8b89a', '#7a6058');
  A.mount = paintRocky(31, 3000, 520, 200, 160, '#8e7486', '#c2a6a8', '#5e4a5a');
  A.rocky = paintRocky(47, 2600, 420, 120, 130, '#86624e', '#c69a76', '#4e382e');
  A.dunes = K.paintRidge({ w: 2600, h: 300, seed: 53, top: 120, amp: 70, cells: 3, oct: 3, stops: [[0, '#e8c896'], [0.5, '#d8b07a'], [1, '#c49a6a']], paint: 0.6, rim: { col: '#fff0d0', a: 0.35, w: 2 } }).c;
  A.tent = paintTent(false); A.tentN = paintTent(true);
  A.acacia = paintAcacia();
  A.crowd1 = paintCrowd(61); A.crowd2 = paintCrowd(67);
  A.stones = []; for (let i = 0; i < 140; i++) A.stones.push([(K.rnd(i, 71) - 0.5) * 80, 2 + K.rnd(i, 72) * 88, 0.05 + Math.pow(K.rnd(i, 73), 3) * 0.35, K.rnd(i, 74) - 0.5]);
}

// ------------------------------------------------------------------ shots
const STACK = { c1: [W / 2, 400], c2: [W / 2, 530], c3: [W / 2, 652], c4: [W / 2, 774] };

// 0 cover: the plain, golden afternoon: he stands with his hands raised; the white crowd, the tents behind
function arafat(ctx, v, t, P, o = {}) {
  ctx_ = ctx;
  const objs = [];
  objs.push({ D: 40, f: () => backdrop(ctx, v, A.crowd2, 40, 30, -60, P, { sink: 0.05 }) });
  objs.push({ D: 28, f: () => backdrop(ctx, v, A.crowd1, 28, 30, -60, P, { sink: 0.05 }) });
  for (let i = 0; i < 14; i++) { const X = -26 + i * 4.2 + (i % 2) * 1.3, Dd = 20 + (i % 3) * 3.5; objs.push({ D: Dd, glows: true, f: (gl) => tent(ctx, v, X, Dd, P, 4.4, { glows: gl }) }); }
  // the people standing near him (some with their hands raised), alive
  for (let i = 0; i < 18; i++) {
    const X = -9 + (i * 1.37) % 18 + (K.rnd(i, 5) - 0.5) * 0.6, Dd = 6.5 + (i * 2.9) % 11, look = PILG[i % PILG.length];
    if (Math.abs(X - o.heroX) < 1.0 && Math.abs(Dd - o.heroD) < 1.6) continue;
    const raise = K.rnd(i, 7) > 0.45 ? 1 : 0, ph = i * 1.3;
    objs.push({ D: Dd, f: () => man(ctx, v, { X, D: Dd, facing: K.rnd(i, 8) > 0.5 ? 1 : -1, look, pose: raise ? K.standPose({ hands: DUA, headTilt: 0.12 + breathe(t, ph) + 0.03 * Math.sin(t * 0.4 + ph) }) : K.standPose({ hands: REST, headTilt: 0.06 + breathe(t, ph) }) }, P) });
  }
  if (o.hero) objs.push(o.hero);
  desert(ctx, v, t, P, objs, { hills: [140, 12], dunes: false });
}
const heroArafat = (t, v, P, raise = 1) => {
  const a = { X: 0.6, D: 4.2, facing: 1, look: LK.H1, pose: K.standPose({ hands: [mixP(REST[0], DUA[0], raise), mixP(REST[1], DUA[1], raise)], headTilt: 0.12 * raise + breathe(t) + 0.02 * Math.sin(t * 0.5) }) };
  return { D: a.D, f: () => { man(ctx_, v, a, P); } };
};
function S0(ctx, t) {
  const ts = 39.0 + 0.2 * t, P = todAt(ts), v = view({ F: 1000, hz: 1040, hc: 1.5, camX: 0.25 + 0.03 * t, camD: 1.75 + 0.05 * t });
  ctx_ = ctx; arafat(ctx, v, ts, P, { hero: heroArafat(ts, v, P), heroX: 0.6, heroD: 4.2 });
}
// 1 dawn over the village; the camera comes down; the door opens, he steps out, closes it, goes
function S1(ctx, t) {
  const u = K.ease.inOutSine(K.prog(t, 1.0, 4.0));
  const v = view({ F: 1000, hz: K.lerp(1700, 1020, u), hc: K.lerp(6, 1.6, u), camX: K.lerp(0.4, 1.6, K.ease.inOutSine(K.prog(t, 1.0, 6.2))), camD: K.lerp(-2, 3.2, u) });
  ctx_ = ctx; const P = todAt(t), a = heroDepart(t);
  a.draw = (c, vv, aa, PP) => staffOf(aa, vv, PP)(c);
  village(ctx, v, t, P, [a], { door: pulse(t, 3.3, 3.8, 5.0, 5.35), warm: 0.35 * pulse(t, 3.3, 3.8, 5.0, 5.35) });
  flock(ctx, t, 1.4, 520, 1, 6);
}
// 2 the caravan sets out from the edge of the village; he walks beside the camels
function S2(ctx, t) {
  ctx_ = ctx; const P = todAt(t);
  const v = view({ F: 1000, hz: 1010, hc: 1.65, camX: kf(t, [[6.2, -1.0], [10.4, 3.0]]), camD: kf(t, [[6.2, -0.6], [10.4, 0.4]]) });
  const objs = caravan(t, v, P, 6.2, 9.0, 0.6, 4, 4.4);
  const hx = -0.6 + (t - 6.2) * CARV, hero = { X: hx, D: 5.6, facing: 1, look: LK.H0, pose: walkP(hx + 10) };
  hero.draw = (c, vv, aa, PP) => staffOf(aa, vv, PP)(c);
  objs.push({ D: hero.D, f: () => { man(ctx, v, hero, P); hero.draw(ctx, v, hero, P); } });
  for (const [i, X0, Dd] of [[0, 2.6, 7.4], [1, -4.6, 7.7], [2, -9.5, 8.0]]) {
    const a = { X: X0 + (t - 6.2) * CARV, D: Dd, facing: 1, look: TRAV[i] };
    a.pose = walkP(a.X + 20 + i);
    objs.push({ D: Dd, f: () => man(ctx, v, a, P) });
  }
  // the village behind, at the left: the last houses and palms
  objs.push({ D: 60, f: () => { backdrop(ctx, v, A.palms, 64, 100, -34, P); backdrop(ctx, v, A.houses, 60, 100, -32, P, { sink: 0 }); } });
  desert(ctx, v, t, P, objs, { dunesD: 90 });
}
// 3 the long road: the caravan small in the wide desert; the day runs into sunset and night
function S3(ctx, t) {
  ctx_ = ctx; const P = todAt(t), u = K.prog(t, 10.4, 16.0);
  const v = view({ F: 1000, hz: 1180, hc: 2.4, camX: K.lerp(-6, 10, u), camD: -6 });
  const objs = caravan(t, v, P, 10.4, 26, 6, 5, 4.4);
  for (const [i, X0] of [[0, 3.8], [1, -1.0], [2, -5.6]]) {
    const a = { X: X0 + (t - 10.4) * CARV, D: 24.4, facing: 1, look: i === 0 ? LK.H0 : TRAV[i] }; a.pose = walkP(a.X + 30 + i);
    objs.push({ D: 24.4, f: () => man(ctx, v, a, P) });
  }
  desert(ctx, v, t, P, objs, { dunesD: 70 });
}
// 4 the stopping place at dawn; a white cloth sweeps the screen; he stands in ihram; he settles the cloth and walks on
const WIPE = [17.3, 18.3];
function S4(ctx, t) {
  ctx_ = ctx; const P = todAt(t);
  const v = view({ F: 1000, hz: 1000, hc: 1.65, camX: kf(t, [[16.0, 0.4], [20.8, 1.3]]), camD: kf(t, [[16.0, 0.6], [20.8, 1.2]]) });
  const ihram = t >= (WIPE[0] + WIPE[1]) / 2;
  const objs = [];
  objs.push({ D: 16, f: () => acacia(ctx, v, -5.5, 16, 1.2) }, { D: 22, f: () => acacia(ctx, v, 7.5, 22, 1.4, -1) }, { D: 12, f: () => acacia(ctx, v, 5.2, 12, 0.9) });
  // two camels kneeling, other travellers already in white
  objs.push({ D: 11, f: () => { const q = P3(v, -3.8, 11); camelLoad(ctx, camel(ctx, q[0], q[1], 1.95 * q[2], 1, kneelCamel(t, 0.4), lightOf(P)), 1.95 * q[2], 0); } });
  objs.push({ D: 13.5, f: () => { const q = P3(v, 3.2, 13.5); camelLoad(ctx, camel(ctx, q[0], q[1], 1.95 * q[2], -1, kneelCamel(t, 2.1), lightOf(P)), 1.95 * q[2], 2); } });
  for (const [i, X, Dd, f] of [[0, -1.8, 8.6, 1], [3, 2.4, 9.4, -1], [5, -5.0, 9.0, 1], [6, 4.6, 7.6, -1]]) {
    const a = { X, D: Dd, facing: f, look: PILG[i], pose: K.standPose({ hands: REST, headTilt: 0.05 + breathe(t, i) }) };
    if (t > 19.6) { const d = (t - 19.6) * 1.0; a.X = X + d; a.facing = 1; a.pose = walkP(d + i); }
    objs.push({ D: Dd, f: () => man(ctx, v, a, P) });
  }
  const hero = { X: 0.6, D: 4.6, facing: 1, look: ihram ? LK.H1 : LK.H0 };
  if (t < 19.6) {
    const set = pulse(t, 18.5, 18.9, 19.1, 19.5);
    hero.pose = K.standPose({ hands: [REST[0], mixP(REST[1], [0.0, -0.78], set)], headTilt: 0.05 + 0.08 * set + breathe(t) });
  } else { const d = (t - 19.6) * 1.0; hero.X = 0.6 + d; hero.pose = walkP(d); }
  hero.draw = (c, vv, aa, PP) => staffOf(aa, vv, PP)(c);
  objs.push({ D: hero.D, f: () => { man(ctx, v, hero, P); hero.draw(ctx, v, hero, P); } });
  desert(ctx, v, t, P, objs, { hills: [120, 12], dunes: false });
  // the white cloth sweeping across the screen (right to left)
  const u = K.prog(t, WIPE[0], WIPE[1]);
  if (u > 0 && u < 1) {
    const e = K.ease.inOutSine(u), x0 = K.lerp(W + 200, -1500, e);
    ctx.save();
    const g = ctx.createLinearGradient(x0, 0, x0 + 1300, 0); g.addColorStop(0, '#ffffff'); g.addColorStop(0.5, '#f4f0e6'); g.addColorStop(1, '#e6e0d2');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x0 + 120, -40);
    for (let y = -40; y <= H + 40; y += 80) ctx.lineTo(x0 + 60 * Math.sin(y * 0.006 + t * 6), y);
    ctx.lineTo(x0 + 1300 + 80 * Math.sin(t * 5), H + 40);
    for (let y = H + 40; y >= -40; y -= 80) ctx.lineTo(x0 + 1300 + 90 * Math.sin(y * 0.005 + t * 5 + 1), y);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = K.rgba('#b8b0a0', 0.4); ctx.lineWidth = 6;
    for (let k = 1; k < 6; k++) { ctx.beginPath(); for (let y = -40; y <= H + 40; y += 60) { const xx = x0 + k * 210 + 50 * Math.sin(y * 0.006 + t * 6 + k); y < 0 ? ctx.moveTo(xx, y) : ctx.lineTo(xx, y); } ctx.stroke(); }
    ctx.restore();
  }
}
// 5 the road thick with pilgrims: a man hurrying past knocks his staff out of his hand; the calm palm, the hand on the chest;
//   the staff given back; on together
const BUMP = 22.6;
function roadHero(t) {
  const a = { D: 5.0, facing: 1, look: LK.H1 };
  const xAt = (tt) => tt < BUMP ? (tt - 20.8) * 1.05 : tt < 26.6 ? (BUMP - 20.8) * 1.05 + 0.25 * io(tt, BUMP, BUMP + 0.4) : (BUMP - 20.8) * 1.05 + 0.25 + (tt - 26.6) * 1.0;
  a.X = xAt(t);
  if (t < BUMP || t >= 26.6) { a.pose = walkP(a.X + 5); a.staff = true; }
  else {
    const stag = pulse(t, BUMP, BUMP + 0.2, BUMP + 0.3, BUMP + 0.8);
    const calm = pulse(t, 23.7, 24.1, 24.7, 25.0), chest = pulse(t, 24.6, 24.9, 25.6, 25.9), take = io(t, 25.9, 26.2);
    let hn = mixP(REST[1], OPEN, calm); hn = mixP(hn, CHEST, chest); hn = mixP(hn, [0.22, -0.52], pulse(t, 25.8, 26.0, 26.3, 26.5));
    a.pose = K.standPose({ lean: -0.12 * stag, hands: [REST[0], hn], headTilt: 0.06 - 0.06 * stag + 0.05 * chest + breathe(t) });
    a.staff = take > 0.5;
  }
  return a;
}
function roadJ(t) {
  const a = { D: 4.55, facing: 1, look: LK.J };
  const hx0 = (BUMP - 20.8) * 1.05;
  if (t < BUMP + 0.35) { a.X = hx0 + 0.3 + (t - BUMP) * 1.9; a.pose = walkP(a.X + 10, { lean: 0.12, stride: 0.85 }); return a; }
  const xs = hx0 + 0.3 + 0.35 * 1.9;
  if (t < 26.6) {
    a.X = xs + 0.4 * io(t, BUMP + 0.35, BUMP + 0.8);
    a.facing = t > 23.25 ? -1 : 1;
    const sorry = pulse(t, 23.4, 23.7, 24.2, 24.5), bend = pulse(t, 24.7, 25.1, 25.3, 25.6), give = pulse(t, 25.6, 25.9, 26.1, 26.4);
    let hf = mixP(REST[0], [0.18, -0.62], sorry), hn = mixP(REST[1], [0.22, -0.6], sorry);
    hn = mixP(hn, [0.3, -0.1], bend); hn = mixP(hn, [0.3, -0.55], give); hn = mixP(hn, CHEST, pulse(t, 26.2, 26.4, 26.5, 26.6));
    a.pose = K.standPose({ lean: 0.55 * bend + 0.05 * sorry, hands: [hf, hn], headTilt: 0.1 + 0.1 * sorry + breathe(t, 2) });
    a.staffHand = bend > 0.6 ? 'rise' : give > 0.05 ? 'give' : null; a.give = give;
    return a;
  }
  a.X = xs + 0.4 + (t - 26.6) * 1.0; a.pose = walkP(a.X + 10); return a;
}
function S5(ctx, t) {
  ctx_ = ctx; const P = todAt(t);
  const hero = roadHero(t), J = roadJ(t);
  const v = view({ F: 1000, hz: 1000, hc: 1.5, camX: hero.X + kf(t, [[20.8, 0.9], [22.4, 0.5], [23.6, 0.72], [26.6, 0.6], [28.6, 0.9]]), camD: kf(t, [[20.8, -0.8], [22.6, 0.4], [23.7, 1.45], [26.3, 1.7], [28.6, 0.1]]) });
  const objs = [];
  // the stream of pilgrims walking right (deeper and nearer rows), some with bundles
  for (let i = 0; i < 26; i++) {
    const row = i % 3, Dd = [8.2, 10.6, 13.5][row] + (K.rnd(i, 3) - 0.5) * 0.8, sp = 0.95 + K.rnd(i, 4) * 0.2;
    const span = 34, X = ((((i * 3.7 + (t - 20.8) * sp - v.camX + 17) % span) + span) % span) + v.camX - 17;
    const look = PILG[(i * 3) % PILG.length];
    objs.push({ D: Dd, f: () => man(ctx, v, { X, D: Dd, facing: 1, look: i % 4 === 0 ? { ...look, bundle: '#8a6a4a' } : look, pose: walkP(X + i * 0.5) }, P) });
  }
  // the near row passing in front, soft
  for (let i = 0; i < 3; i++) {
    const X = (((i * 4.3 + (t - 20.8) * 1.15 - v.camX + 7) % 14) + 14) % 14 + v.camX - 7;
    const al = 0.95 * (1 - pulse(t, 21.8, 22.2, 26.6, 27.2));      // they keep clear of the moment of the bump and the pardon
    objs.push({ D: 2.6, f: () => man(ctx, v, { X, D: 2.6, facing: 1, look: PILG[(i * 5 + 1) % PILG.length], pose: walkP(X + i), alpha: al }, P, { shade: 1 }) });
  }
  objs.push({ D: hero.D, f: () => { man(ctx, v, hero, P); if (hero.staff) staffOf(hero, v, P)(ctx); } });
  objs.push({ D: J.D, f: () => {
    man(ctx, v, J, P);
    // the staff: falling, lying on the ground, picked up and held out
    const q = P3(v, hero.X + 0.55, hero.D + 0.15), k = q[2];
    if (t >= BUMP && t < 25.9) {
      if (J.staffHand === 'rise') { const h = handOf(J, 1); staffLine(ctx, [h[0] - 0.3 * k * J.facing, h[1] + 0.15 * k], [h[0] + 0.5 * k * J.facing * -1, h[1] - 0.05 * k], k, P); }
      else if (J.staffHand === 'give') { const h = handOf(J, 1); staffLine(ctx, [h[0], h[1] + 0.55 * k], [h[0] - 0.05 * k, h[1] - 0.8 * k], k, P); }
      else {
        const fall = K.ease.inCubic(K.clamp((t - BUMP) / 0.55)), ang = fall * 1.45;
        const base = [q[0] + 0.15 * k, q[1]], L = 1.45 * k;
        staffLine(ctx, base, [base[0] + Math.sin(ang) * L, base[1] - Math.cos(ang) * L], k, P);
      }
    } else if (t >= 25.9 && t < 26.25 && J.give > 0.05) { const h = handOf(J, 1); staffLine(ctx, [h[0], h[1] + 0.55 * k], [h[0] - 0.05 * k, h[1] - 0.8 * k], k, P); }
  } });
  desert(ctx, v, t, P, objs, { hills: [55, 30], dunes: false, road: [4.0, 16] });
}
// 6 the tents at dusk: at his tent he opens his bag, finds the flask of perfume, touches his ihram, puts it back closed
const TX = 0.2, TD = 6.8;
function tentScene(ctx, v, t, P, close = false) {
  ctx_ = ctx;
  const objs = [];
  for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) {
    const X = -16 + i * 4.6 + (r % 2) * 2.3, Dd = 11 + r * 5;
    if (Math.abs(X - TX) < 3 && r === 0) continue;
    objs.push({ D: Dd, glows: true, f: (gl) => tent(ctx, v, X, Dd, P, 4.2, { glows: gl }) });
  }
  objs.push({ D: TD + 1.2, glows: true, f: (gl) => { tent(ctx, v, TX + 0.4, TD + 1.2, P, 4.6, {}); lantern(ctx, v, TX + 1.55, TD + 1.0, 1.55, t, P, gl); } });
  // the companion sits by the next tent, a cup in his hands
  objs.push({ D: TD + 0.6, f: () => man(ctx, v, { X: TX + 2.6, D: TD + 0.6, facing: -1, look: LK.C, pose: K.sitPose({ hands: [[0.17, -0.25], [0.19, -0.24]], headTilt: 0.12 + breathe(t, 3) }) }, P) });
  // the pilgrim, sitting cross-legged at his tent door, the bag before him
  const hero = { X: TX, D: TD, facing: 1, look: { ...LK.H1, bundle: null } };
  const reach = pulse(t, 29.2, 29.7, 30.3, 30.7), lift = io(t, 30.6, 31.3) * (1 - io(t, 33.4, 34.0)), touch = pulse(t, 32.3, 32.7, 33.0, 33.4), down = pulse(t, 33.6, 34.0, 34.3, 34.7);
  let hn = mixP([0.19, -0.16], [0.36, -0.08], reach); hn = mixP(hn, [0.22, -0.34], lift); hn = mixP(hn, [0.2, -0.26], touch); hn = mixP(hn, [0.36, -0.08], down);
  // the far hand goes to the white cloth on his chest (his ihram) while the flask waits in the other
  const hfar = mixP(mixP([0.17, -0.17], [0.3, -0.1], Math.min(1, reach * 0.8 + down * 0.8)), [0.07, -0.35], touch);
  hero.pose = K.sitPose({ hands: [hfar, hn], headTilt: 0.14 + 0.12 * lift + 0.1 * touch + breathe(t) });
  objs.push({ D: TD, f: () => {
    man(ctx, v, hero, P);
    const q = P3(v, TX, TD), s = 1.75 * q[2];
    bagOnGround(ctx, q[0] + 0.42 * s, q[1], s, io(t, 29.4, 29.9) * (1 - io(t, 34.2, 34.7)));
    const h = handOf(hero, 1), inHand = t > 30.5 && t < 34.25;
    if (inHand) flask(ctx, h[0] + 0.012 * s, h[1] - 0.03 * s, s * 1.5, -0.1 + 0.1 * touch);
  } });
  desert(ctx, v, t, P, objs, { hills: [60, 30], dunes: false });
}
function S6(ctx, t) {
  const P = todAt(t), v = view({ F: 1000, hz: 1040, hc: 1.4, camX: kf(t, [[28.6, -0.6], [31.6, 0.1]]), camD: kf(t, [[28.6, 0.3], [31.6, 1.6]]) });
  tentScene(ctx, v, t, P);
}
function S6b(ctx, t) {
  const P = todAt(t), v = view({ F: 1000, hz: 1180, hc: 0.75, camX: kf(t, [[31.6, 0.62], [35.0, 0.58]]), camD: kf(t, [[31.6, 4.75], [35.0, 4.9]]) });
  tentScene(ctx, v, t, P, true);
}
// 7 the open plain, noon to sunset: crane down over the white crowd to him, his hands raised
function S7(ctx, t) {
  const P = todAt(t), u = K.ease.inOutSine(K.prog(t, 35.0, 38.6));
  const v = view({ F: 1000, hz: K.lerp(1500, 1000, u), hc: K.lerp(9, 1.6, u), camX: K.lerp(-3, 0.3, u), camD: K.lerp(-6, 0.8, u) + 0.15 * K.prog(t, 38.6, 41.6) });
  ctx_ = ctx; arafat(ctx, v, t, P, { hero: heroArafat(t, v, P, io(t, 37.2, 38.0)), heroX: 0.6, heroD: 4.2 });
}
// 8 sunrise, his village: he walks home; his neighbour comes out and takes his hands; his door opens on a warm light
function heroReturn(t) {
  const a = { D: DV - 0.65, facing: -1, look: LK.H0 };
  const x0 = HDX + 7.6, meet = NDX + 2.6;
  if (t < 44.4) { a.X = Math.max(meet + 0.45, x0 - (t - 41.6) * 1.1); a.pose = walkP(x0 - a.X); }
  else if (t < 46.0) { a.X = meet + 0.45; const sh = pulse(t, 44.5, 44.9, 45.4, 45.8), ch = pulse(t, 45.3, 45.6, 45.9, 46.0);
    a.pose = K.standPose({ hands: [mixP(REST[0], [0.2, -0.56], sh), mixP(mixP(REST[1], [0.22, -0.55], sh), CHEST, ch)], headTilt: 0.06 + 0.04 * sh }); }
  else if (t < 48.2) { a.facing = 1; a.X = Math.min(HDX - 0.1, meet + 0.45 + (t - 46.0) * 1.05); a.pose = walkP(a.X - meet); }
  else { a.facing = 1; const u = io(t, 48.2, 49.1); a.D = DV - 0.65 + 0.7 * u; a.X = HDX - 0.1 + 0.15 * u; a.pose = walkP(2.3 + 0.7 * u, { stride: 0.5 }); a.alpha = 1 - io(t, 48.6, 49.3); }
  return a;
}
function neighbour(t) {
  const a = { D: DV - 0.6, facing: 1, look: LK.N, X: NDX };
  if (t < 43.3) { a.alpha = 0; a.pose = K.standPose(); return a; }
  if (t < 44.3) { const u = io(t, 43.3, 44.3); a.X = NDX + 2.6 * u - 0.45 * u; a.D = DV - 0.1 - 0.5 * u; a.pose = walkP(2.2 * u, { stride: 0.55 }); a.alpha = K.clamp((t - 43.3) / 0.25); return a; }
  const sh = pulse(t, 44.5, 44.9, 45.4, 45.8), sho = pulse(t, 45.4, 45.7, 46.3, 46.7);
  a.X = NDX + 2.15; a.pose = K.standPose({ hands: [mixP(REST[0], [0.2, -0.56], sh), mixP(mixP(REST[1], [0.22, -0.55], sh), [0.28, -0.78], sho)], headTilt: 0.05 + breathe(t, 4) });
  return a;
}
function S8(ctx, t) {
  ctx_ = ctx; const P = todAt(t), hero = heroReturn(t), nb = neighbour(t);
  const v = view({ F: 1000, hz: 1000, hc: 1.6, camX: kf(t, [[41.6, 4.6], [44.4, -0.6], [46.0, -0.5], [48.4, 0.6], [49.6, 0.9]]), camD: kf(t, [[41.6, 2.4], [44.4, 3.6], [47.4, 3.4], [49.6, 3.0]]) });
  hero.draw = (c, vv, aa, PP) => staffOf(aa, vv, PP)(c);
  village(ctx, v, t, P, [hero, nb], { door: io(t, 46.8, 47.6), warm: io(t, 46.8, 47.8), ndoor: pulse(t, 43.0, 43.4, 44.6, 45.2) });
  flock(ctx, t, 42.0, 560, -1, 6);
}
// 9 the camera rises over the roofs into the morning
function S9(ctx, t) {
  ctx_ = ctx; const P = todAt(t), u = K.ease.inOutSine(K.prog(t, 49.6, 64.9));
  const v = view({ F: 1000, hz: K.lerp(1000, 1650, u), hc: K.lerp(1.6, 9, u), camX: K.lerp(0.9, 0.0, u), camD: K.lerp(3.0, -6, u) });
  village(ctx, v, t, P, [], { door: 1, warm: 1 - 0.5 * u });
  flock(ctx, t, 53.0, 600, 1, 7);
}
const SHOTS = [[0, S0, 0], [1.0, S1, 0.8], [6.2, S2, 0.6], [10.4, S3, 0.6], [16.0, S4, 0.5], [20.8, S5, 0.5], [28.6, S6, 0.5], [31.6, S6b, 0],
  [35.0, S7, 0.6], [41.6, S8, 0.6], [49.6, S9, 0]];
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
  BUFX.setTransform(1, 0, 0, 1, 0, 0); BUFX.globalAlpha = 1; BUFX.globalCompositeOperation = 'source-over'; BUFX.filter = 'none';
  BUFX.clearRect(0, 0, W, H);
  Bf(BUFX, t);
  ctx_ = ctx;
  ctx.save(); ctx.globalAlpha = K.ease.inOutSine(u); ctx.drawImage(BUF, 0, 0); ctx.restore();
}
function labelAt(key) { return ANCH[key] || null; }

export default {
  style: 'story_hajj', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 190, bottom: 960 }, hookBias: 0.0,
  endRegion: { top: 220, bottom: 1180 }, endBias: 0.2,
  scrim: 0.42, vignette: 0.45, grain: 0.045,
};
