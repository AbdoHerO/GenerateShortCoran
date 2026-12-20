// h65627 «تَابِعُوا بَيْنَ الحَجِّ وَالعُمْرَةِ، فَإِنَّهُمَا يَنْفِيَانِ الفَقْرَ وَالذُّنُوبَ كَمَا يَنْفِي الكِيرُ خَبَثَ الحَدِيدِ، وَالذَّهَبِ، وَالفِضَّةِ،
// وَلَيْسَ لِلْحَجَّةِ الْمَبْرُورَةِ ثَوَابٌ إِلاَّ الجَنَّةُ» (Ibn Mas'ud; at-Tirmidhi 810, an-Nasa'i 2631, Ahmad 3669) : STORY EPISODE for a
// SAYING (everyday situations, no named people, no claimed historical event). Built only from the hadith and its
// HadeethEnc explanation: «حث ... على المقاربة بين أداء نسك الحج ونسك العمرة وعدم الانقطاع عن أدائهما مع الاستطاعة ... كما أن نفخ
// النار يكون سببًا في إزالة وسَخ الحديد وما يخالطه من معادن ليست منه». The picture of the text itself: the bellows (الكير)
// driving the dross out of iron, gold and silver; and a man who goes on Hajj, comes home, and goes again for 'Umrah.
// One smith, his helper and the goldsmith next door:
//   0  cover   the open plain, golden afternoon: the smith in ihram (indigo bag, staff) among pilgrims in white, tents
//   1  hook    the smiths' lane at dawn; the camera comes down to the forge: the helper works the bellows, the coals flare,
//              the smith hammers the iron on the anvil (the narrator line)
//   2  he lays the hammer down, takes his apron off and hangs it on the peg; the helper brings his bag and his staff;
//              a hand on the helper's shoulder; he walks off up the lane, the helper raises his hand
//   3  «تابعوا بين الحج والعمرة،» the road: pilgrims in ihram walking, the day running into dusk (time-lapse), the camp ahead
//   4  the tents at dusk: a companion pours him water; he drinks, a hand on his chest. The open plain: hands raised
//   5  «فإنهما ينفيان الفقر والذنوب» he comes home up the lane; the helper comes out and takes his hands. A white cloth sweeps
//              the screen: he is on the road again, in ihram, for 'Umrah, with a few companions at dawn
//   6  «كما ينفي الكير خبث الحديد،» close: the bellows blow, the coals flare, the dark iron heats; the black dross cracks and
//              falls away; on the anvil each blow knocks the black scale off: the iron comes out clean
//   7  «والذهب، والفضة،» the goldsmith: a crucible in the coals, the small bellows; the gold melts, the dark scum is skimmed
//              off; the silver is poured into the mould; the two clean bars side by side, the dross apart on the bench
//   8  «وليس للحجة المبرورة ثواب إلا الجنة» NEUTRAL calm shot: blue evening in the lane, the forge shut (no glow), the smith
//              and his helper sitting on the bench, the folded white cloth beside him, doves on the ground. «الجنة» is TEXT
//              ONLY: no light from the sky, no gold, no fire, nothing of the unseen. The camera rises over the roofs (pages).
// The Kaaba and the Black Stone are never drawn (no shot is in the Sanctuary). The Prophet ﷺ is never shown or implied: his
// words are captions at the top attached to no one; no sun disc, no rays, no glowing point in the sky in this film.
// Nothing for Allah. Forgiveness and the reward are never pictured. Faceless adult men only; no women, no children.
// The smith = rust-brown robe, cream turban, black beard, leather apron at work; in ihram the two white cloths, bare dark
// hair, the same indigo bag and staff. The helper = olive robe, cap, short brown beard. The goldsmith = ivory robe, blue
// cloak, white turban, grey beard. No text here: every string comes from render_data.
const W = 1080, H = 1920;
let K, D, BUF, BUFX;
const ANCH = {}, A = {};

// ------------------------------------------------------------------ characters
const SKIN_S = '#a8764f', BEARD_S = '#17100b', BAG = '#34467a', STAFF = '#6e4a2c';
const LK = {
  S0: { skin: SKIN_S, beard: BEARD_S, robe: '#8a4f2e', wrap: '#ecdfc4', wrapStyle: 'turban', rolled: true, apron: '#4a3222', trousers: '#4a3020' },
  S2: { skin: SKIN_S, beard: BEARD_S, robe: '#8a4f2e', robe2: '#cdb07c', cloak: true, wrap: '#ecdfc4', wrapStyle: 'turban', trousers: '#4a3020', bundle: BAG },
  S1: { skin: SKIN_S, beard: BEARD_S, robe: '#f7f4ec', robe2: '#ebe5d6', cloak: true, rolled: true, wrap: BEARD_S, wrapStyle: 'cap', trousers: '#e6e0d2', bundle: BAG },
  H: { skin: '#c49a74', beard: '#5a3e2c', robe: '#5e7046', wrap: '#ddd3bc', wrapStyle: 'cap', rolled: true, trousers: '#3a4430', apron: '#6a4a2e' },
  G: { skin: '#bf9070', beard: '#a09a90', robe: '#ece4d2', robe2: '#2f4a7a', cloak: true, wrap: '#ffffff', wrapStyle: 'turban', trousers: '#4a4a52' },
  C: { skin: '#a87a58', beard: '#9a948a', robe: '#f2eee4', robe2: '#e6e0d2', cloak: true, rolled: true, wrap: '#8a847a', wrapStyle: 'cap', trousers: '#e0dacc' },
};
LK.S0b = { ...LK.S0, apron: null };
LK.S0bag = { ...LK.S0b, bundle: BAG };
const PILG = [];
for (const [skin, hair, beard] of [['#c49a76', '#1e150f', '#1e150f'], ['#a87c5a', '#2a2018', '#2a2018'], ['#8e6244', '#16100a', '#241a12'], ['#bd9070', '#7a746a', '#9a948a'],
  ['#d0a684', '#3a2a1e', '#3a2a1e'], ['#6e4a32', '#120c08', '#1a120c'], ['#b88a66', '#5a4a3a', '#6a5a4a'], ['#c09272', '#22180f', '#22180f']])
  PILG.push({ skin, beard, robe: '#f5f1e8', robe2: '#e9e3d5', cloak: true, rolled: true, wrap: hair, wrapStyle: 'cap', trousers: '#e4ded0' });

// ------------------------------------------------------------------ time of day (no sun disc anywhere in this film)
const BASE = { top: '#4a7cc0', mid: '#8fb4da', low: '#ead6b6', hor: '#f6d8a8', sunX: 0.5, sunH: 500, stars: 0,
  sand: '#dcbc8a', sandD: '#c49e6c', rock: '#8a6a5a', rockD: '#54403a', rockL: '#c09a7a',
  grade: '#ffe8c8', gradeA: 0.12, rim: '#ffdcaa', rimA: 0.6, key: '#fff0d2', keyA: 0.2, glowC: '#ffd090', glowA: 0.06,
  dust: 0.2, haze: '#f0d8b4', hazeA: 0.3, lamp: 0, dir: 1, night: 0, cloudA: 0.6 };
const T = (o) => ({ ...BASE, ...o });
const TOD = {
  dawn: T({ top: '#3e4f8a', mid: '#9a8fb0', low: '#f0b894', hor: '#ffcf9a', sunX: 0.16, sunH: 70, grade: '#ffd8bc', gradeA: 0.2, rim: '#ffc896', rimA: 0.7,
    key: '#ffe0c0', dir: -1, glowC: '#ffb27a', glowA: 0.05, haze: '#f2c4a4', night: 0.1, lamp: 0.8 }),
  morning: T({ top: '#4a80c4', mid: '#94b8dc', low: '#efdcbc', hor: '#f8deb0', sunX: 0.2, sunH: 520, dir: -1, gradeA: 0.1, glowA: 0.05 }),
  noon: T({ top: '#3d76bc', mid: '#8ab6de', low: '#efe2c8', hor: '#f7e6c2', sunX: 0.62, sunH: 1000, dir: 0.3, gradeA: 0.06, rimA: 0.45, keyA: 0.26, glowA: 0.03, hazeA: 0.36 }),
  golden: T({ top: '#4a66a0', mid: '#b6a694', low: '#f4c48c', hor: '#ffbc74', sunX: 0.86, sunH: 330, dir: 1, grade: '#ffd2a0', gradeA: 0.24, rim: '#ffc27a', rimA: 0.82,
    key: '#ffd49c', glowC: '#ffb468', glowA: 0.06, dust: 0.3, sand: '#e2b680', sandD: '#c49464', rock: '#946a54', rockL: '#d8a27a' }),
  sunset: T({ top: '#2e3a70', mid: '#8a6a8a', low: '#f09a70', hor: '#ffae6a', sunX: 0.88, sunH: 60, dir: 1, grade: '#eaa088', gradeA: 0.34, rim: '#ff9e60', rimA: 0.72,
    key: '#ffb880', keyA: 0.16, glowC: '#ff9a58', glowA: 0.06, night: 0.3, sand: '#cf9a70', sandD: '#a8745a', hazeA: 0.36, haze: '#d8a090', lamp: 0.6, rock: '#7a5250', rockD: '#4a3038' }),
  dusk: T({ top: '#1e2550', mid: '#4c4878', low: '#b8788a', hor: '#e0907a', stars: 0.15, grade: '#9a98c8', gradeA: 0.38, rim: '#ffb070', rimA: 0.5, key: '#ffc890',
    keyA: 0.1, dir: 1, glowA: 0, night: 0.75, sand: '#9a8090', sandD: '#6a5670', rock: '#4a4058', rockD: '#2a2438', rockL: '#7a6a80', hazeA: 0.25, haze: '#6a6a92', dust: 0.06, lamp: 1 }),
  // the calm blue evening of the last shot: no lamp, no star, no glow, cool light
  blue: T({ top: '#24315e', mid: '#46557f', low: '#7d7f9e', hor: '#a3949e', stars: 0, grade: '#8f9cc8', gradeA: 0.32, rim: '#b9c0e0', rimA: 0.32, key: '#d8dcf0',
    keyA: 0.08, dir: -1, glowA: 0, night: 0.55, sand: '#8e8a98', sandD: '#6a6878', rock: '#4a4a62', rockD: '#2e2e44', rockL: '#7a7a92', hazeA: 0.22, haze: '#6a7096', dust: 0, lamp: 0, cloudA: 0.35 }),
};
const TODK = [[0, TOD.golden], [0.99, TOD.golden], [1.0, TOD.dawn], [5.0, TOD.dawn], [7.4, TOD.morning], [11.39, TOD.morning], [11.4, TOD.morning], [13.2, TOD.noon],
  [15.0, TOD.golden], [16.4, TOD.sunset], [17.6, TOD.dusk], [21.59, TOD.dusk], [21.6, TOD.noon], [22.6, TOD.noon], [24.79, TOD.golden], [24.8, TOD.morning],
  [27.99, TOD.morning], [28.0, TOD.dawn], [31.2, TOD.dawn], [31.21, TOD.morning], [43.19, TOD.morning], [43.2, TOD.blue], [70, TOD.blue]];
const todAt = (t) => K.palAt(t, TODK);
const lightOf = (P, o = {}) => ({ dir: o.dir ?? P.dir, rim: o.rim || P.rim, rimA: (o.rimA ?? P.rimA) * (o.shade ? 0.4 : 1), key: o.key || P.key, keyA: (o.keyA ?? P.keyA) * (o.shade ? 0.4 : 1),
  amb: o.shade ? '#3a2a40' : (P.night > 0.4 ? '#2a3058' : '#ffe8c4'), ambA: o.shade ? 0.22 : (P.night > 0.4 ? 0.14 * P.night : 0.04), shadow: '#24182a', tex: 0.12 });
const fireL = (P, fk) => lightOf(P, { dir: -1, rim: '#ff9a48', rimA: 0.45 + 0.35 * fk, key: '#ffb070', keyA: 0.12 + 0.12 * fk });

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const breathe = (t, ph = 0) => 0.006 * Math.sin(t * 1.9 + ph);
const REST = [[-0.02, -0.5], [0.02, -0.49]];
const CHEST = [0.065, -0.66], DUA = [[0.15, -0.79], [0.19, -0.78]];
const flick = (t) => 0.82 + 0.1 * Math.sin(t * 13.1) + 0.06 * Math.sin(t * 7.3 + 1) + 0.04 * Math.sin(t * 23.7 + 2);
function poly(x, pts) { x.beginPath(); pts.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); x.closePath(); }
function ell(x, cx, cy, rx, ry, rot = 0) { x.beginPath(); x.ellipse(cx, cy, Math.max(0.01, rx), Math.max(0.01, ry), rot, 0, K.TAU); }
// bellows pumping (period, offset): open 1 = boards apart; power = the breath (peaks while the boards close)
const pumpOpen = (t, P, O) => { if (t < O) return 0.85; const q = ((t - O) / P) % 1; return q < 0.55 ? 1 - K.ease.inOutSine(q / 0.55) : K.ease.inOutSine((q - 0.55) / 0.45); };
const pumpPow = (t, P, O) => { if (t < O) return 0.3; const q = ((t - O) / P) % 1; return 0.35 + 0.65 * Math.exp(-(((q - 0.4) / 0.18) ** 2)); };

// ------------------------------------------------------------------ perspective camera (metres: X lateral, D depth, up)
const view = (o) => ({ F: 1000, hz: 900, hc: 1.7, cx: W / 2, camX: 0, camD: 0, ...o });
function P3(v, X, Dd, up = 0) { const d = Math.max(0.25, Dd - v.camD), k = v.F / d; return [v.cx + (X - v.camX) * k, v.hz + (v.hc - up) * k, k]; }
function sky(ctx, v, t, P) {
  const hz = v.hz, g = ctx.createLinearGradient(0, hz - 1400, 0, hz + 10);
  g.addColorStop(0, P.top); g.addColorStop(0.5, P.mid); g.addColorStop(0.85, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, Math.max(0, Math.min(H, hz + 6)));
  if (P.stars > 0.02) K.stars(ctx, t, { n: 120, y0: 0, y1: Math.max(20, hz - 300), a: P.stars * 0.7, seed: 11 });
  const c = A.clouds, cw = c.width, drift = -(t * 10 + v.camX * 40);
  if (P.cloudA * (1 - P.night * 0.6) > 0.02) {
    ctx.save(); ctx.globalAlpha = P.cloudA * (1 - P.night * 0.6);
    for (let x = ((drift % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(P.night > 0.2 ? A.cloudsN : c, x, hz - 1350, cw, c.height);
    ctx.restore();
  }
}
function backdrop(ctx, v, c, Dd, ppm, X0, P, o = {}) {
  const [x0, yb, k] = P3(v, X0, Dd, 0), s = k / ppm, w = c.width * s, h = c.height * s;
  const sink = (o.sink ?? 0.02) * h;
  if (o.tile) { let x = x0 - Math.ceil(x0 / w) * w; for (; x < W; x += w) ctx.drawImage(c, x, yb - h + sink, w + 1, h); }
  else if (x0 < W && x0 + w > 0) ctx.drawImage(c, x0, yb - h + sink, w, h);
}
function ground(ctx, v, P, o = {}) {
  const hz = v.hz, col = o.col || P.sand, colD = o.colD || P.sandD;
  const g = ctx.createLinearGradient(0, hz, 0, H); g.addColorStop(0, K.mix(colD, P.haze, 0.45)); g.addColorStop(0.25, colD); g.addColorStop(1, col);
  ctx.fillStyle = g; ctx.fillRect(0, hz, W, H - hz);
  ctx.save(); ctx.strokeStyle = K.rgba(K.shade(colD, -0.3), 0.16);
  for (let i = 0; i < 26; i++) {
    const Dd = v.camD + 1.6 * Math.pow(1.17, i), q = P3(v, 0, Dd); if (q[1] > H + 10 || q[1] < hz + 1) continue;
    ctx.lineWidth = Math.max(0.6, 0.02 * q[2]); ctx.beginPath();
    for (let sx = -20; sx <= W + 20; sx += 30) { const X = v.camX + (sx - v.cx) / q[2]; const yy = q[1] + Math.sin(X * 0.9 + i * 1.7) * 0.05 * q[2]; sx < 0 ? ctx.moveTo(sx, yy) : ctx.lineTo(sx, yy); }
    ctx.stroke();
  }
  ctx.restore();
  if (!o.noStones) for (const s of A.stones) {
    const sD = s[1] + Math.round((v.camD + 40 - s[1]) / 90) * 90; if (sD < v.camD + 1) continue;
    const q = P3(v, s[0] + Math.round((v.camX - s[0]) / 80) * 80, sD);
    const r = s[2] * q[2]; if (q[0] < -r || q[0] > W + r || q[1] < hz || r < 0.6) continue;
    ctx.fillStyle = K.shade(P.rockD, s[3] * 0.2); ctx.beginPath(); ctx.ellipse(q[0], q[1] - r * 0.25, r, r * 0.45, 0, Math.PI, 0); ctx.fill();
    ctx.fillStyle = K.rgba(P.rockL, 0.35); ctx.beginPath(); ctx.ellipse(q[0] + r * 0.25 * P.dir, q[1] - r * 0.38, r * 0.4, r * 0.15, 0, 0, K.TAU); ctx.fill();
  }
  if (o.road) {
    ctx.save(); ctx.globalAlpha = 0.32; ctx.fillStyle = K.shade(col, 0.12);
    poly(ctx, [P3(v, v.camX - 60, o.road[0]), P3(v, v.camX + 60, o.road[0]), P3(v, v.camX + 60, o.road[1]), P3(v, v.camX - 60, o.road[1])]); ctx.fill(); ctx.restore();
  }
}
function finish(ctx, v, t, P, glows = []) {
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.gradeA; ctx.fillStyle = P.grade; ctx.fillRect(0, 0, W, H); ctx.restore();
  for (const L of glows) K.glow(ctx, L[0], L[1], L[2], L[4] || '#ffb45a', L[3], 'lighter');
  if (P.glowA > 0.005) K.glow(ctx, P.sunX * W, v.hz - 40, 1300, P.glowC, P.glowA, 'lighter', 0.4);
  if (P.dust > 0.02) K.motes(ctx, t, { n: 24, y0: 500, y1: 1700, col: '#ffe8bf', a: P.dust, r: [1.2, 3], rise: 8, seed: 97 });
}
// figures in perspective: a = {X, D, facing, pose, look, alpha}
function place(v, a) { const q = P3(v, a.X, a.D); a.sx = q[0]; a.sy = q[1]; a.s = 1.75 * q[2] * (a.sc || 1); return a; }
function man(ctx, v, a, P, o = {}) {
  place(v, a);
  if (a.sx < -a.s || a.sx > W + a.s || (a.alpha ?? 1) <= 0.01 || a.D < v.camD + 0.3) return a;
  K.figure(ctx, a.sx, a.sy, a.s, a.facing, a.pose, a.look, o.L || lightOf(P, o), { shadowA: (P.night > 0.5 ? 0.25 : 0.42) * (a.alpha ?? 1), alpha: a.alpha ?? 1 });
  return a;
}
const handOf = (a, i) => { const h = a.pose._hands?.[i] || a.pose.hands[i]; return [a.sx + a.facing * h[0] * a.s, a.sy + h[1] * a.s]; };
const toLocal = (a, p) => [((p[0] - a.sx) * a.facing) / a.s, (p[1] - a.sy) / a.s];
function staffLine(ctx, base, top, k, P) {
  ctx.save(); ctx.strokeStyle = STAFF; ctx.lineCap = 'round'; ctx.lineWidth = Math.max(2, 0.035 * k);
  ctx.beginPath(); ctx.moveTo(base[0], base[1]); ctx.lineTo(top[0], top[1]); ctx.stroke();
  ctx.strokeStyle = K.rgba(P.rim, 0.4); ctx.lineWidth = Math.max(1, 0.01 * k); ctx.beginPath(); ctx.moveTo(base[0] + 0.01 * k, base[1]); ctx.lineTo(top[0] + 0.01 * k, top[1]); ctx.stroke();
  ctx.restore();
}
const staffOf = (a, P) => (ctx) => {
  if (!a.pose || (a.alpha ?? 1) < 0.05) return;
  const h = handOf(a, 1), k = a.s / 1.75, ang = 0.12 + 0.04 * Math.sin((a.pose.ph || 0) * K.TAU);
  staffLine(ctx, [h[0] + a.facing * 0.25 * k, a.sy - 2], [h[0] - a.facing * Math.sin(ang) * 0.2 * k, h[1] - 0.35 * k], k, P);
};
const walkP = (dist, o = {}) => K.walkPose(dist / 1.75, { lean: 0.05, stride: 0.75, ...o });
const sortDraw = (list) => { list.sort((p, q) => q.D - p.D); for (const it of list) it.f(); };

// ------------------------------------------------------------------ the smiths' lane (wall at depth DV, painted 100 px/m from X = LX0)
const DV = 10, LX0 = -12;
const OPEN = { x0: -2.0, x1: 2.8, h: 2.7 }, GOLD = { x0: 3.8, x1: 6.8, h: 2.3 };
const FX = -1.0, FD = DV - 0.45, MOUTH = [0.36, -0.36];        // furnace (local metres: mouth on its right flank)
const BX = -0.47, BD = DV - 0.55, BUP = 0.3, BL = 0.92;        // bellows hinge (world) and board length
const AX = 1.45, AD = DV - 1.2;                                // anvil
const HX = 0.86, HD = DV - 0.62;                               // the helper kneeling at the bellows
const SX = 2.08, SD = DV - 1.3;                                // the smith at the anvil
const PEG = [2.98, DV, 1.5];
function furnace(ctx, v, t, pw, P) {
  const q = P3(v, FX, FD, 0), k = q[2];
  if (q[0] < -2 * k || q[0] > W + 2 * k) return null;
  const fk = flick(t) * (0.5 + 0.5 * pw);
  const ms = [q[0] + MOUTH[0] * k, q[1] + MOUTH[1] * k];
  K.glow(ctx, ms[0] + 0.2 * k, ms[1] - 0.3 * k, 3.2 * k, '#ff8a3a', 0.26 * fk);
  ctx.save(); ctx.translate(q[0], q[1]); ctx.scale(k, k);
  const g = ctx.createLinearGradient(-0.7, 0, 0.7, 0); g.addColorStop(0, '#5e3c2a'); g.addColorStop(0.6, '#9a6a48'); g.addColorStop(1, '#b07c56');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-0.66, 0); ctx.bezierCurveTo(-0.7, -0.8, -0.32, -1.1, 0, -1.12); ctx.bezierCurveTo(0.32, -1.1, 0.7, -0.8, 0.66, 0); ctx.closePath(); ctx.fill();
  const s = ctx.createRadialGradient(MOUTH[0], MOUTH[1] - 0.2, 0.05, MOUTH[0], MOUTH[1] - 0.2, 0.7); s.addColorStop(0, 'rgba(20,10,5,0.55)'); s.addColorStop(1, 'rgba(20,10,5,0)');
  ctx.fillStyle = s; ctx.fill();
  ctx.strokeStyle = 'rgba(40,20,10,0.35)'; ctx.lineWidth = 0.015;
  for (const [a, b, c2, d] of [[-0.4, -0.2, -0.3, -0.55], [0.1, -0.85, 0.22, -0.6], [-0.15, -0.95, -0.3, -0.75]]) { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c2, d); ctx.stroke(); }
  ctx.fillStyle = '#1c120c'; ell(ctx, 0, -1.1, 0.14, 0.035); ctx.fill();
  ctx.fillStyle = '#160904'; ell(ctx, MOUTH[0], MOUTH[1], 0.15, 0.18); ctx.fill();
  ctx.fillStyle = K.mix('#a8341a', '#ffcf6a', 0.25 + 0.6 * pw); ell(ctx, MOUTH[0], MOUTH[1] + 0.07, 0.12, 0.08); ctx.fill();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 3; i++) {
    const hh = 0.1 + 0.12 * pw + 0.03 * Math.sin(t * (9 + i * 3) + i), bx = MOUTH[0] + (i - 1) * 0.05;
    ctx.globalAlpha = 0.55; ctx.fillStyle = i % 2 ? '#ffb040' : '#ff7020';
    ctx.beginPath(); ctx.moveTo(bx - 0.04, MOUTH[1] + 0.08); ctx.quadraticCurveTo(bx - 0.045, MOUTH[1] - hh * 0.4, bx + Math.sin(t * 7 + i) * 0.02, MOUTH[1] - hh);
    ctx.quadraticCurveTo(bx + 0.045, MOUTH[1] - hh * 0.4, bx + 0.04, MOUTH[1] + 0.08); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  K.glow(ctx, ms[0], ms[1], 0.6 * k, '#ffb24a', 0.6 * fk);
  K.glow(ctx, ms[0], ms[1], 0.2 * k, '#fff0b0', 0.7 * fk);
  // smoke from the chimney
  const ch = [q[0], q[1] - 1.12 * k];
  K.emit(t, { rate: 1.6, life: 4.5, seed: 801 }, (n, age, u, r) => {
    const x = ch[0] + (age * (0.2 + 0.1 * r(1)) + 0.08 * Math.sin(age * 0.9 + r(2) * 6)) * k, y = ch[1] - age * (0.45 + 0.12 * r(3)) * k;
    K.puff(ctx, x, y, (0.12 + age * 0.12) * k, K.mix('#3e3430', '#6e625a', u), 0.35 * Math.min(1, age * 2) * (1 - u) ** 1.2, n, r(4) * 6);
  });
  return ms;
}
// the bellows (الكير): two boards hinged at the nozzle, leather pleats between; returns the screen point of the handle
function bellows(ctx, v, op) {
  const q = P3(v, BX, BD, BUP), k = q[2];
  const a0 = 0.08, a1 = a0 - K.lerp(0.05, 0.36, op);
  const b = [Math.cos(a0) * BL, Math.sin(a0) * BL], tp = [Math.cos(a1) * BL, Math.sin(a1) * BL];
  ctx.save(); ctx.translate(q[0], q[1]); ctx.scale(k, k);
  ctx.strokeStyle = '#3a3634'; ctx.lineCap = 'round'; ctx.lineWidth = 0.05; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-0.2, -0.05); ctx.stroke();
  ctx.fillStyle = '#5a3420'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(b[0], b[1]);
  for (let i = 0; i <= 6; i++) { const u = i / 6; ctx.lineTo(K.lerp(b[0], tp[0], u) + (i % 2 ? 0.05 : 0), K.lerp(b[1], tp[1], u)); }
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(30,15,8,0.5)'; ctx.lineWidth = 0.012;
  for (let i = 1; i < 4; i++) { const u = i / 4; ctx.beginPath(); ctx.moveTo(0.02, 0); ctx.lineTo(K.lerp(b[0], tp[0], u) * 0.98, K.lerp(b[1], tp[1], u)); ctx.stroke(); }
  ctx.strokeStyle = '#7a5434'; ctx.lineWidth = 0.045;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(b[0], b[1]); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(tp[0], tp[1]); ctx.stroke();
  ctx.strokeStyle = '#5a3a22'; ctx.lineWidth = 0.035;
  ctx.beginPath(); ctx.moveTo(tp[0] - 0.04, tp[1]); ctx.lineTo(tp[0] + 0.02, tp[1] - 0.12); ctx.stroke();
  ctx.restore();
  return [q[0] + (tp[0] + 0.01) * k, q[1] + (tp[1] - 0.1) * k];
}
// the anvil on its stump; returns the striking point (top face) on screen
function anvil(ctx, v, P) {
  const q = P3(v, AX, AD, 0), k = q[2];
  ctx.save(); ctx.translate(q[0], q[1]); ctx.scale(k, k);
  const g = ctx.createLinearGradient(-0.2, 0, 0.2, 0); g.addColorStop(0, '#5a3e2a'); g.addColorStop(1, '#8a6444');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-0.19, 0); ctx.lineTo(-0.17, -0.45); ctx.lineTo(0.17, -0.45); ctx.lineTo(0.19, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#c09a6a'; ell(ctx, 0, -0.45, 0.17, 0.03); ctx.fill();
  ctx.fillStyle = '#2e3236';
  ctx.beginPath(); ctx.moveTo(-0.08, -0.45); ctx.lineTo(-0.05, -0.58); ctx.lineTo(-0.2, -0.64); ctx.quadraticCurveTo(-0.33, -0.66, -0.38, -0.69); ctx.lineTo(-0.12, -0.72);
  ctx.lineTo(0.2, -0.72); ctx.lineTo(0.2, -0.62); ctx.lineTo(0.07, -0.58); ctx.lineTo(0.1, -0.45); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.rgba('#9aa4b0', 0.55); ctx.fillRect(-0.12, -0.725, 0.32, 0.018);
  ctx.restore();
  return [q[0] + 0.02 * k, q[1] - 0.72 * k, k];
}
// the smith hammering (hit at q = 0.75 of each period): pose + hammer + bar + sparks
const HAM = { P: 0.9, O: 1.4 };
function hammerPhase(t, O, Pd) { const q = (((t - O) / Pd) % 1 + 1) % 1; return q < 0.1 ? 0 : q < 0.62 ? K.ease.inOutSine((q - 0.1) / 0.52) : q < 0.75 ? 1 - K.ease.inCubic((q - 0.62) / 0.13) : 0; }
function smithAtAnvil(ctx, v, t, P, sp, o = {}) {
  const a = { X: SX, D: SD, facing: o.facing || -1, look: o.look || LK.S0 };
  place(v, a);
  const hitL = toLocal(a, [sp[0] + 0.12 * sp[2], sp[1] - 0.02 * sp[2]]);
  const up = o.up ?? hammerPhase(t, HAM.O, HAM.P);
  const near = mixP([hitL[0] + 0.05, hitL[1] - 0.05], [0.05, -1.02], up);
  const far = toLocal(a, [sp[0] - 0.15 * sp[2], sp[1] - 0.06 * sp[2]]);
  a.pose = K.standPose({ lean: 0.14 - 0.06 * up, hands: [o.far || far, o.near || near], headTilt: 0.16 + breathe(t) });
  if (o.handsOverride) a.pose.hands = o.handsOverride(a);
  man(ctx, v, a, P, { L: o.L });
  const k = a.s / 1.75;
  if (o.post) o.post(a, k);
  // tongs from the far hand to the bar, the bar on the anvil (its end glowing)
  if (o.bar !== false) {
    const hf = handOf(a, 0), tip = [sp[0] - 0.12 * k, sp[1] - 0.012 * k];
    ctx.save(); ctx.lineCap = 'round';
    ctx.strokeStyle = '#2a2624'; ctx.lineWidth = Math.max(1.5, 0.025 * k); ctx.beginPath(); ctx.moveTo(hf[0], hf[1]); ctx.lineTo(tip[0] + 0.05 * k, tip[1]); ctx.stroke();
    const bg = ctx.createLinearGradient(tip[0] + 0.06 * k, 0, tip[0] - 0.3 * k, 0); bg.addColorStop(0, '#4a3a34'); bg.addColorStop(0.5, '#e8641e'); bg.addColorStop(1, '#ffd27a');
    ctx.strokeStyle = bg; ctx.lineWidth = Math.max(2, 0.035 * k); ctx.beginPath(); ctx.moveTo(tip[0] + 0.06 * k, tip[1]); ctx.lineTo(tip[0] - 0.3 * k, tip[1] - 0.005 * k); ctx.stroke();
    ctx.restore();
    K.glow(ctx, tip[0] - 0.22 * k, tip[1], 0.22 * k, '#ff9a3a', 0.45);
  }
  // the hammer: the handle from the near hand, the head turned down at the strike
  if (o.hammer !== false) {
    const hn = handOf(a, 1), ang = K.lerp(Math.PI * 0.08, -Math.PI * 0.5, up);
    const dir = [-Math.cos(ang), Math.sin(ang)];          // facing left: the handle points forward (to the left)
    const head = [hn[0] + dir[0] * 0.3 * k, hn[1] + dir[1] * 0.3 * k];
    ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#6a4a2c'; ctx.lineWidth = Math.max(1.5, 0.028 * k);
    ctx.beginPath(); ctx.moveTo(hn[0] - dir[0] * 0.04 * k, hn[1] - dir[1] * 0.04 * k); ctx.lineTo(head[0], head[1]); ctx.stroke();
    ctx.translate(head[0], head[1]); ctx.rotate(Math.atan2(dir[1], dir[0]) + Math.PI / 2);
    ctx.fillStyle = '#34383c'; ctx.fillRect(-0.07 * k, -0.035 * k, 0.14 * k, 0.07 * k);
    ctx.restore();
  }
  // sparks at each hit
  if (o.sparks !== false) {
    for (let n = 0; n < 2; n++) {
      const hitT = HAM.O + (Math.floor((t - HAM.O) / HAM.P) - n + 0.75) * HAM.P, age = t - hitT;
      if (age < 0 || age > 0.7 || hitT < (o.from ?? 0) || hitT > (o.until ?? 1e9)) continue;
      for (let i = 0; i < 10; i++) {
        const r1 = K.rnd(i, Math.round(hitT * 100)), r2 = K.rnd(i, Math.round(hitT * 100) + 7);
        const vx = (r1 - 0.5) * 2.6 * k, vy = -(0.8 + r2 * 1.6) * k, x = sp[0] - 0.2 * k + vx * age, y = sp[1] + vy * age + 2.2 * k * age * age;
        const al = (1 - age / 0.7);
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(255,${Math.round(200 - 90 * age)},90,${al})`; ctx.lineWidth = Math.max(1, 0.012 * k); ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - vx * 0.03, y - (vy + 4.4 * k * age) * 0.03); ctx.stroke(); ctx.restore();
      }
      K.glow(ctx, sp[0] - 0.2 * k, sp[1], 0.3 * k, '#ffc870', 0.5 * Math.max(0, 1 - age / 0.25));
    }
  }
  return a;
}
// the helper at the bellows, kneeling, both hands on the handle
function helperAtBellows(ctx, v, t, P, handle, L) {
  const a = { X: HX, D: HD, facing: -1, look: LK.H };
  place(v, a);
  const hl = toLocal(a, handle);
  a.pose = K.kneelPose({ lean: 0.32, hands: [[hl[0] - 0.03, hl[1] + 0.01], hl], headTilt: 0.12 + breathe(t, 2) });
  man(ctx, v, a, P, { L });
  return a;
}
// the hammer and the bar laid on the anvil (the bar cooling from orange to grey)
function toolsOnAnvil(ctx, sp, heat = 1) {
  const k = sp[2];
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = K.mix('#3a3430', '#d8641e', heat); ctx.lineWidth = Math.max(2, 0.035 * k);
  ctx.beginPath(); ctx.moveTo(sp[0] - 0.42 * k, sp[1] - 0.012 * k); ctx.lineTo(sp[0] - 0.08 * k, sp[1] - 0.012 * k); ctx.stroke();
  ctx.strokeStyle = '#6a4a2c'; ctx.lineWidth = Math.max(1.5, 0.028 * k);
  ctx.beginPath(); ctx.moveTo(sp[0] + 0.02 * k, sp[1] - 0.02 * k); ctx.lineTo(sp[0] + 0.3 * k, sp[1] - 0.03 * k); ctx.stroke();
  ctx.fillStyle = '#34383c'; ctx.fillRect(sp[0] - 0.02 * k, sp[1] - 0.09 * k, 0.07 * k, 0.08 * k);
  ctx.restore();
  if (heat > 0.05) K.glow(ctx, sp[0] - 0.3 * k, sp[1], 0.2 * k, '#ff9a3a', 0.4 * heat);
}
function apronInHand(ctx, h, k) {
  ctx.save(); ctx.translate(h[0], h[1]);
  ctx.fillStyle = LK.S0.apron; ctx.beginPath(); ctx.moveTo(-0.08 * k, 0); ctx.lineTo(0.08 * k, 0); ctx.lineTo(0.14 * k, 0.58 * k); ctx.quadraticCurveTo(0, 0.62 * k, -0.14 * k, 0.58 * k); ctx.closePath(); ctx.fill();
  ctx.restore();
}
function apronHanging(ctx, v, P, sway = 0) {
  const q = P3(v, PEG[0], PEG[1] - 0.05, PEG[2]), k = q[2];
  ctx.save(); ctx.translate(q[0], q[1]); ctx.scale(k, k); ctx.rotate(sway);
  ctx.fillStyle = '#2a1c12'; ell(ctx, 0, 0, 0.025, 0.025); ctx.fill();
  ctx.fillStyle = LK.S0.apron; ctx.beginPath(); ctx.moveTo(-0.1, 0.02); ctx.lineTo(0.1, 0.02); ctx.lineTo(0.16, 0.62); ctx.quadraticCurveTo(0, 0.66, -0.16, 0.62); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 0.01; ctx.beginPath(); ctx.moveTo(0, 0.05); ctx.lineTo(0.01, 0.6); ctx.stroke();
  ctx.restore();
}
function foldedCloth(ctx, c0) {
  const k = c0[2];
  ctx.fillStyle = '#e8e4dc'; ctx.beginPath(); ctx.roundRect(c0[0] - 0.2 * k, c0[1] - 0.12 * k, 0.4 * k, 0.12 * k, 0.03 * k); ctx.fill();
  ctx.fillStyle = '#d4cec2'; ctx.fillRect(c0[0] - 0.2 * k, c0[1] - 0.06 * k, 0.4 * k, 0.012 * k);
}
function laneSet(ctx, v, t, P, objs, o = {}) {
  sky(ctx, v, t, P);
  backdrop(ctx, v, A.hills, 260, 10, -130, P, { tile: true });
  K.haze(ctx, v.hz - 20, 70, P.haze, P.hazeA * 0.8);
  backdrop(ctx, v, A.palms, DV + 6, 100, -14, P);
  ground(ctx, v, P, { col: o.blue ? '#9a92a2' : '#d6b486', colD: o.blue ? '#7a7488' : '#b8946a' });
  const glows = [];
  backdrop(ctx, v, o.blue ? A.laneB : P.night > 0.05 || P.sunH < 200 ? A.laneD : A.lane, DV, 100, LX0, P, { sink: 0 });
  if (P.lamp > 0.05 && !o.blue) for (const [wx, wy] of A.windows) { const q = P3(v, wx, DV, wy); glows.push([q[0], q[1], 0.8 * q[2], 0.22 * P.lamp]); }
  if (o.shut) shutters(ctx, v, P);
  sortDraw(objs.slice());
  finish(ctx, v, t, P, glows);
}
// the forge and the goldsmith's shop closed for the night (boards and a curtain), the last shot
function shutters(ctx, v, P) {
  const a = P3(v, OPEN.x0, DV, OPEN.h), b = P3(v, OPEN.x1, DV, 0);
  ctx.save(); ctx.fillStyle = '#5a4434'; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
  const n = 12;
  for (let i = 0; i < n; i++) { const x0 = K.lerp(a[0], b[0], i / n); ctx.fillStyle = K.shade('#5a4434', (K.rnd(i, 5) - 0.5) * 0.14); ctx.fillRect(x0 + 1, a[1], (b[0] - a[0]) / n - 2, b[1] - a[1]); }
  ctx.fillStyle = 'rgba(20,12,8,0.4)'; ctx.fillRect(a[0], a[1] + (b[1] - a[1]) * 0.3, b[0] - a[0], 0.06 * a[2]); ctx.fillRect(a[0], a[1] + (b[1] - a[1]) * 0.75, b[0] - a[0], 0.06 * a[2]);
  const c = P3(v, GOLD.x0, DV, GOLD.h), d = P3(v, GOLD.x1, DV, 0);
  ctx.fillStyle = '#3a4a6a'; ctx.fillRect(c[0], c[1], d[0] - c[0], d[1] - c[1]);
  ctx.strokeStyle = 'rgba(10,14,30,0.35)'; ctx.lineWidth = Math.max(1, 0.03 * c[2]);
  for (let i = 1; i < 9; i++) { const x = K.lerp(c[0], d[0], i / 9); ctx.beginPath(); ctx.moveTo(x, c[1]); ctx.quadraticCurveTo(x + 4, (c[1] + d[1]) / 2, x - 2, d[1]); ctx.stroke(); }
  ctx.restore();
}

// ------------------------------------------------------------------ desert sets
function desert(ctx, v, t, P, objs, o = {}) {
  sky(ctx, v, t, P);
  backdrop(ctx, v, A.mount, 420, 4, -375, P, { tile: true });
  K.haze(ctx, v.hz - 30, 90, P.haze, P.hazeA);
  if (o.hills) backdrop(ctx, v, o.black ? A.black : A.rocky, o.hills[0], o.hills[1], -130, P, { tile: true });
  if (o.dunes !== false) backdrop(ctx, v, A.dunes, o.dunesD ?? 60, (o.dunesD ?? 60) * 0.5, -60, P, { tile: true });
  K.haze(ctx, v.hz + 10, 50, P.haze, P.hazeA * 0.6);
  ground(ctx, v, P, { road: o.road });
  const glows = [];
  const list = objs.map((x) => (typeof x === 'function' ? { D: 0, f: x } : x));
  list.sort((p, q) => q.D - p.D);
  for (const it of list) it.f(glows);
  finish(ctx, v, t, P, glows);
}
function tent(ctx, v, X, Dd, P, w = 4.2, glows = null) {
  const q = P3(v, X, Dd), s = q[2] / 60, c = A.tent;
  if (q[0] + c.width * s * 0.6 < 0 || q[0] - c.width * s * 0.6 > W || Dd < v.camD + 0.6) return;
  const sc = (w / 4.2) * s;
  ctx.drawImage(c, q[0] - (c.width / 2) * sc, q[1] - c.height * sc + 6 * sc, c.width * sc, c.height * sc);
  if (P.night > 0.3) { ctx.save(); ctx.globalAlpha = 0.55 * P.night; ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(A.tentN, q[0] - (c.width / 2) * sc, q[1] - c.height * sc + 6 * sc, c.width * sc, c.height * sc); ctx.restore(); }
  if (glows && P.lamp > 0.05 && q[2] < 160) K.glow(ctx, q[0] + 0.9 * q[2] * (w / 4.2), q[1] - 1.1 * q[2], Math.min(1.6 * q[2], 150), '#ffb45a', 0.4 * P.lamp * (0.92 + 0.08 * Math.sin(Dd * 3 + X)), 'lighter');
}
function acacia(ctx, v, X, Dd, sc = 1, flip = 1) {
  const q = P3(v, X, Dd), s = (q[2] / 60) * sc, c = A.acacia;
  if (q[0] + c.width * s < 0 || q[0] - c.width * s > W || Dd < v.camD + 0.6) return;
  ctx.save(); ctx.translate(q[0], q[1]); ctx.scale(flip, 1); ctx.drawImage(c, -(c.width / 2) * s, -c.height * s + 4 * s, c.width * s, c.height * s); ctx.restore();
}
function lantern(ctx, v, X, Dd, up, t, P) {
  const q = P3(v, X, Dd, up), k = q[2], s = 0.32 * k, sw = Math.sin(t * 1.4) * s * 0.04, lit = P.lamp;
  ctx.save(); ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = Math.max(1, s * 0.04); ctx.beginPath(); ctx.moveTo(q[0], q[1] - s * 0.5); ctx.lineTo(q[0] + sw, q[1]); ctx.stroke();
  ctx.fillStyle = '#7a5a2a'; poly(ctx, [[q[0] - s * 0.14 + sw, q[1]], [q[0] + s * 0.14 + sw, q[1]], [q[0] + s * 0.2 + sw, q[1] + s * 0.12], [q[0] - s * 0.2 + sw, q[1] + s * 0.12]]); ctx.fill();
  ctx.fillStyle = K.mix('#5a4a3a', '#ffd88a', lit); ctx.beginPath(); ctx.roundRect(q[0] - s * 0.16 + sw, q[1] + s * 0.12, s * 0.32, s * 0.38, s * 0.06); ctx.fill();
  ctx.fillStyle = '#7a5a2a'; poly(ctx, [[q[0] - s * 0.2 + sw, q[1] + s * 0.5], [q[0] + s * 0.2 + sw, q[1] + s * 0.5], [q[0] + sw, q[1] + s * 0.64]]); ctx.fill();
  ctx.restore();
  if (lit > 0.02) K.glow(ctx, q[0] + sw, q[1] + s * 0.3, Math.min(2.2 * s, 260), '#ffb45a', 0.5 * lit * (0.93 + 0.07 * Math.sin(t * 7)), 'lighter');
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
// a dove on the ground, pecking now and then
function dove(ctx, x, y, s, facing, t, ph) {
  const peck = Math.max(0, Math.sin(t * 2.1 + ph)) ** 8, bob = Math.sin(t * 6 + ph) * 0.02;
  ctx.save(); ctx.translate(x, y); ctx.scale(facing * s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.18)'; ell(ctx, 0, 0, 0.5, 0.08); ctx.fill();
  ctx.strokeStyle = '#b05a5a'; ctx.lineWidth = 0.05; ctx.beginPath(); ctx.moveTo(-0.05, -0.2); ctx.lineTo(-0.08, 0); ctx.moveTo(0.08, -0.2); ctx.lineTo(0.1, 0); ctx.stroke();
  ctx.fillStyle = '#8e8ea4'; ell(ctx, 0, -0.32 + bob, 0.36, 0.2, -0.15); ctx.fill();
  ctx.fillStyle = '#6e6e86'; ctx.beginPath(); ctx.moveTo(-0.25, -0.34); ctx.lineTo(-0.62, -0.28); ctx.lineTo(-0.55, -0.4); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#7a7a92'; ell(ctx, -0.05, -0.36 + bob, 0.22, 0.12, -0.1); ctx.fill();
  const hx = 0.3 + 0.1 * peck, hy = -0.5 + 0.32 * peck;
  ctx.fillStyle = '#9a9ab0'; ell(ctx, hx, hy, 0.11, 0.1); ctx.fill();
  ctx.fillStyle = '#3a3030'; poly(ctx, [[hx + 0.09, hy], [hx + 0.19, hy + 0.03], [hx + 0.09, hy + 0.04]]); ctx.fill();
  ctx.restore();
}

// ------------------------------------------------------------------ setup: painting
function paintClouds() {
  const base = K.paintSky({ w: 2160, h: 900, seed: 43, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.2, y1: 0.8, cover: 0.3, col: '#c9cfdc', lit: '#ffffff', litBottom: 0.75, sx: 700, sy: 70, flat: false } });
  return [base, K.tint(base, '#5a6090', 0.7)];
}
function wallDabs(x, x0, y0, w, h, col, seed, dens = 260) {
  for (let i = 0; i < (w * h) / dens; i++) K.dab(x, x0 + K.rnd(i, seed) * w, y0 + K.rnd(i, seed + 1) * h, 16 + K.rnd(i, seed + 2) * 54, 3 + K.rnd(i, seed + 3) * 6, (K.rnd(i, seed + 4) - 0.5) * 0.2, K.shade(col, (K.rnd(i, seed + 5) - 0.5) * 0.16), 0.26, i + seed * 1000, 3);
}
function paintLane() {
  const w = 2400, h = 760, base = h, wins = [];
  const [c, x] = K.mk(w, h);
  const PX = (X) => (X - LX0) * 100;
  const B = [[-12, -8.4, 3.6], [-8.4, -5.2, 4.3], [-5.2, -2.4, 3.4], [-2.4, 3.3, 4.4, 'forge'], [3.3, 7.3, 3.9, 'gold'], [7.3, 9.9, 3.5], [9.9, 12, 4.1]];
  B.forEach(([X0, X1, hh, kind], i) => {
    const x0 = PX(X0), bw = PX(X1) - x0, top = base - hh * 100;
    const col = K.shade(kind === 'forge' ? '#b99470' : '#cfa272', (K.rnd(i, 5) - 0.5) * 0.12);
    x.fillStyle = col; x.fillRect(x0, top, bw + 2, hh * 100);
    wallDabs(x, x0, top, bw, hh * 100, col, 70 + i);
    x.fillStyle = K.shade(col, -0.18); x.fillRect(x0, top, bw, 16);
    for (let px = x0 + 10; px < x0 + bw - 20; px += 46) { x.fillStyle = col; x.fillRect(px, top - 16, 26, 16); }
    x.fillStyle = '#6a4a30'; x.fillRect(x0 + bw * 0.18, top + 22, 34, 8);
    x.fillStyle = K.rgba('#3a2a1a', 0.18); x.fillRect(x0, base - 30, bw, 30);
    if (!kind) {
      const dx = x0 + bw * 0.55;
      x.fillStyle = '#4a3020'; x.fillRect(dx - 62, base - 214, 124, 214);
      x.fillStyle = '#e8d8b8'; x.fillRect(dx - 68, base - 226, 136, 14);
      x.fillStyle = '#6a4228'; x.fillRect(dx - 50, base - 200, 100, 200);
      x.strokeStyle = K.rgba('#2a1a10', 0.5); x.lineWidth = 3; for (let k = 1; k < 4; k++) { x.beginPath(); x.moveTo(dx - 50 + k * 25, base - 200); x.lineTo(dx - 50 + k * 25, base); x.stroke(); }
      const wx = x0 + bw * 0.2, wy = top + hh * 100 * 0.38;
      x.fillStyle = '#3a2618'; x.fillRect(wx - 18, wy - 24, 36, 40);
      x.strokeStyle = '#8a6440'; x.lineWidth = 3; for (let k = -1; k <= 1; k++) { x.beginPath(); x.moveTo(wx + k * 10, wy - 24); x.lineTo(wx + k * 10, wy + 16); x.stroke(); }
      wins.push([wx / 100 + LX0, (base - wy) / 100]);
    }
  });
  // the forge: a wide opening on the dark workshop, the soot above it, a thatched lean-to
  {
    const x0 = PX(OPEN.x0), x1 = PX(OPEN.x1), top = base - OPEN.h * 100;
    const soot = x.createRadialGradient((x0 + x1) / 2 - 120, top, 20, (x0 + x1) / 2 - 120, top, 340); soot.addColorStop(0, 'rgba(30,20,14,0.6)'); soot.addColorStop(1, 'rgba(30,20,14,0)');
    x.fillStyle = soot; x.fillRect(x0 - 100, top - 300, x1 - x0 + 200, 320);
    const g = x.createLinearGradient(0, top, 0, base); g.addColorStop(0, '#120b07'); g.addColorStop(1, '#2e1e14');
    x.fillStyle = g; x.fillRect(x0, top, x1 - x0, base - top);
    x.strokeStyle = 'rgba(70,50,36,0.5)'; x.lineWidth = 2;
    for (let r = 0; r < 5; r++) for (let k = 0; k < 9; k++) { x.beginPath(); x.roundRect(x0 + 10 + k * 54 + (r % 2) * 27, top + 30 + r * 46, 50, 40, 8); x.stroke(); }
    // tools on the back wall (tongs, hammers), a coal heap at the back right
    x.strokeStyle = '#0c0806'; x.lineCap = 'round';
    for (let k = 0; k < 5; k++) {
      const tx = x0 + 260 + k * 34; x.lineWidth = 5; x.beginPath(); x.moveTo(tx, top + 40); x.lineTo(tx + (k % 2 ? 5 : -3), top + 130); x.stroke();
      x.fillStyle = '#0c0806'; if (k % 2) x.fillRect(tx - 10, top + 124, 26, 13); else { x.lineWidth = 4; x.beginPath(); x.moveTo(tx - 3, top + 130); x.lineTo(tx - 12, top + 152); x.moveTo(tx - 3, top + 130); x.lineTo(tx + 6, top + 154); x.stroke(); }
    }
    for (let i = 0; i < 30; i++) { x.fillStyle = K.shade('#1a1412', (K.rnd(i, 770) - 0.5) * 0.5); ell(x, x1 - 120 + K.rnd(i, 771) * 90, base - 8 - K.rnd(i, 772) * 30 * (1 - Math.abs(K.rnd(i, 771) - 0.5)), 10, 7); x.fill(); }
    x.fillStyle = '#4a3020'; x.fillRect(x0 - 14, top - 18, x1 - x0 + 28, 22);
    // the lean-to roof of palm fronds over the opening
    x.fillStyle = '#5a4630'; x.fillRect(x0 - 40, top - 64, x1 - x0 + 80, 30);
    for (let i = 0; i < 160; i++) { const px = x0 - 40 + K.rnd(i, 741) * (x1 - x0 + 80), py = top - 64 + K.rnd(i, 742) * 36; K.dab(x, px, py, 24 + K.rnd(i, 743) * 40, 3 + K.rnd(i, 744) * 3, 0.08 + (K.rnd(i, 745) - 0.5) * 0.5, K.shade('#7a6a40', (K.rnd(i, 746) - 0.5) * 0.3), 0.75, i); }
    x.fillStyle = 'rgba(20,12,6,0.35)'; x.fillRect(x0 - 40, top - 34, x1 - x0 + 80, 10);
    // the peg for the apron
    x.fillStyle = '#3a2618'; x.fillRect(PX(PEG[0]) - 4, base - PEG[2] * 100 - 4, 10, 8);
  }
  // the goldsmith's shop: an opening with a counter, small shelves of brass, a striped awning
  {
    const x0 = PX(GOLD.x0), x1 = PX(GOLD.x1), top = base - GOLD.h * 100;
    const g = x.createLinearGradient(0, top, 0, base); g.addColorStop(0, '#2a1c14'); g.addColorStop(1, '#3e2c20');
    x.fillStyle = g; x.fillRect(x0, top, x1 - x0, base - top);
    for (const sy of [top + 60, top + 118]) { x.fillStyle = '#6a4a30'; x.fillRect(x0 + 20, sy, x1 - x0 - 40, 7); for (let k = 0; k < 7; k++) { x.fillStyle = k % 2 ? '#c89a4a' : '#a87a3a'; ell(x, x0 + 50 + k * 38, sy - 14, 12, 14); x.fill(); } }
    x.fillStyle = '#7a5434'; x.fillRect(x0 - 6, base - 88, x1 - x0 + 12, 88);
    x.strokeStyle = 'rgba(40,24,12,0.5)'; x.lineWidth = 3; for (let k = 1; k < 8; k++) { x.beginPath(); x.moveTo(x0 + (k * (x1 - x0)) / 8, base - 88); x.lineTo(x0 + (k * (x1 - x0)) / 8, base); x.stroke(); }
    x.fillStyle = '#9a7048'; x.fillRect(x0 - 10, base - 94, x1 - x0 + 20, 10);
    for (let k = 0; k < 10; k++) { x.fillStyle = k % 2 ? '#e8e0cc' : '#3c5a8a'; x.beginPath(); x.moveTo(x0 - 20 + k * ((x1 - x0 + 40) / 10), top - 50); x.lineTo(x0 - 20 + (k + 1) * ((x1 - x0 + 40) / 10), top - 50); x.lineTo(x0 - 20 + (k + 1) * ((x1 - x0 + 40) / 10), top - 8); x.quadraticCurveTo(x0 - 20 + (k + 0.5) * ((x1 - x0 + 40) / 10), top + 4, x0 - 20 + k * ((x1 - x0 + 40) / 10), top - 8); x.closePath(); x.fill(); }
  }
  x.save(); x.globalCompositeOperation = 'source-atop'; x.globalAlpha = 0.12; for (let xx = 0; xx < w; xx += 512) x.drawImage(K.TEX.brush, xx, 0, 512, 512); x.restore();
  return { day: c, dawn: K.tint(c, '#8a7aa6', 0.28), blue: K.tint(c, '#4a5888', 0.55), wins };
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
  const w = 2800, h = 1200, [c, x] = K.mk(w, h);
  for (let i = 0; i < 14; i++) {
    const px = 80 + K.rnd(i, 21) * (w - 160), ph = 700 + K.rnd(i, 22) * 450, lean = (K.rnd(i, 23) - 0.5) * 80;
    x.strokeStyle = '#6a5038'; x.lineWidth = 16; x.lineCap = 'round';
    x.beginPath(); x.moveTo(px, h); x.quadraticCurveTo(px + lean * 0.3, h - ph * 0.5, px + lean, h - ph); x.stroke();
    x.strokeStyle = K.rgba('#3a2a1a', 0.35); x.lineWidth = 3;
    for (let yy = 30; yy < ph; yy += 26) { const u = yy / ph, xx = px + lean * u * u; x.beginPath(); x.moveTo(xx - 8, h - yy); x.lineTo(xx + 8, h - yy - 6); x.stroke(); }
    palmCrown(x, px + lean, h - ph, 150 + K.rnd(i, 24) * 60, K.shade('#5a6e3a', (K.rnd(i, 25) - 0.5) * 0.2));
  }
  return c;
}
function paintRocky(seed, w, h, top, amp, col, colL, colD) {
  return K.paintRidge({ w, h, seed, top, amp, cells: 5, oct: 4, stops: [[0, colL], [0.35, col], [1, colD]], paint: 0.8, vary: 0.2,
    rim: { col: '#ffe8cc', a: 0.22, w: 2 },
    deco: (x, ridgeY) => {
      for (let i = 0; i < 160; i++) {
        const bx = K.rnd(i, seed + 5) * w, by = ridgeY(bx) + 20 + K.rnd(i, seed + 6) * (h - ridgeY(bx)), r2 = 8 + K.rnd(i, seed + 7) * 30;
        x.fillStyle = K.rgba(colD, 0.35); ell(x, bx + 3, by + 3, r2, r2 * 0.7); x.fill();
        x.fillStyle = K.shade(col, (K.rnd(i, seed + 8) - 0.3) * 0.25); ell(x, bx, by, r2, r2 * 0.7); x.fill();
        x.fillStyle = K.rgba(colL, 0.4); ell(x, bx - r2 * 0.3, by - r2 * 0.3, r2 * 0.45, r2 * 0.25); x.fill();
      }
    } }).c;
}
function paintTent(night) {
  const [c, x] = K.mk(300, 260), base = 252;
  const body = night ? '#c8c4d8' : '#f6f2e8', side = night ? '#9a98b4' : '#d8d0bf';
  x.strokeStyle = '#8a7a60'; x.lineWidth = 2;
  for (const [a, b] of [[[150, 30], [8, base]], [[150, 30], [292, base]]]) { x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke(); }
  x.fillStyle = side; x.beginPath(); x.moveTo(30, base); x.quadraticCurveTo(70, 110, 150, 34); x.quadraticCurveTo(230, 110, 270, base); x.closePath(); x.fill();
  x.fillStyle = body; x.beginPath(); x.moveTo(52, base); x.quadraticCurveTo(84, 118, 150, 40); x.quadraticCurveTo(216, 118, 248, base); x.closePath(); x.fill();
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
    x.fillStyle = K.shade('#6e7a3a', (K.rnd(i, 33) - 0.5) * 0.3); ell(x, cx, cy, 30 + K.rnd(i, 34) * 30, 12 + K.rnd(i, 35) * 8); x.fill();
  }
  return c;
}
function paintCrowd(seed, w = 3600, rows = 5) {
  const h = 190, [c, x] = K.mk(w, h);
  for (let r = 0; r < rows; r++) {
    const y = 40 + r * 24, sz = 0.55 + r * 0.12;
    for (let i = 0; i < w / (10 + r * 2); i++) {
      const px = K.rnd(i * 13 + r, seed) * w, hh = 50 * sz * (0.9 + 0.2 * K.rnd(i, seed + r + 3));
      const skin = ['#c49a76', '#8e6244', '#a87c5a', '#6e4a32'][Math.floor(K.rnd(i, seed + 9) * 4)];
      x.fillStyle = K.shade('#f4f0e6', -0.05 - (rows - r) * 0.03); x.beginPath(); x.roundRect(px - hh * 0.12, y + 40 * sz - hh * 0.85, hh * 0.24, hh * 0.85, hh * 0.08); x.fill();
      x.fillStyle = skin; x.beginPath(); x.arc(px, y + 40 * sz - hh * 0.92, hh * 0.07, 0, K.TAU); x.fill();
    }
  }
  return c;
}
// the close-up backdrop of the forge: rough sooty stones lit from the fire
function paintCloseWall() {
  const [c, x] = K.mk(W, H);
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1c130e'); g.addColorStop(0.6, '#2c1f16'); g.addColorStop(1, '#1a120c');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  for (let r = 0; r < 16; r++) for (let k = 0; k < 6; k++) {
    const sx = -60 + k * 210 + (r % 2) * 105 + (K.rnd(r * 9 + k, 3) - 0.5) * 30, sy = r * 128;
    x.fillStyle = K.shade('#3e2e22', (K.rnd(r * 9 + k, 4) - 0.5) * 0.3); x.beginPath(); x.roundRect(sx + 6, sy + 6, 196, 114, 22); x.fill();
    x.fillStyle = 'rgba(255,220,180,0.05)'; x.beginPath(); x.roundRect(sx + 14, sy + 10, 170, 22, 10); x.fill();
  }
  K.brushOver(x, W, H, 0.18);
  return c;
}
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H);
  [A.clouds, A.cloudsN] = paintClouds();
  const ln = paintLane(); A.lane = ln.day; A.laneD = ln.dawn; A.laneB = ln.blue; A.windows = ln.wins;
  A.palms = paintPalms();
  A.hills = paintRocky(23, 2600, 420, 160, 110, '#a88a7a', '#d8b89a', '#7a6058');
  A.mount = paintRocky(31, 3000, 520, 200, 160, '#8e7486', '#c2a6a8', '#5e4a5a');
  A.rocky = paintRocky(47, 2600, 420, 120, 130, '#86624e', '#c69a76', '#4e382e');
  A.black = paintRocky(59, 2600, 420, 110, 120, '#4a4048', '#7a6a6e', '#2a2428');
  A.dunes = K.paintRidge({ w: 2600, h: 300, seed: 53, top: 120, amp: 70, cells: 3, oct: 3, stops: [[0, '#e8c896'], [0.5, '#d8b07a'], [1, '#c49a6a']], paint: 0.6, rim: { col: '#fff0d0', a: 0.35, w: 2 } }).c;
  A.tent = paintTent(false); A.tentN = paintTent(true);
  A.acacia = paintAcacia();
  A.crowd1 = paintCrowd(61); A.crowd2 = paintCrowd(67);
  A.closeWall = paintCloseWall();
  A.stones = []; for (let i = 0; i < 140; i++) A.stones.push([(K.rnd(i, 71) - 0.5) * 80, 2 + K.rnd(i, 72) * 88, 0.05 + Math.pow(K.rnd(i, 73), 3) * 0.35, K.rnd(i, 74) - 0.5]);
}

// ------------------------------------------------------------------ shots
const CAP = [W / 2, 440];

// the open plain with the white crowd and the tents (cover, shot 4b)
function plain(ctx, v, t, P, hero, o = {}) {
  const objs = [];
  objs.push({ D: 40, f: () => backdrop(ctx, v, A.crowd2, 40, 30, -60, P, { sink: 0.05 }) });
  objs.push({ D: 28, f: () => backdrop(ctx, v, A.crowd1, 28, 30, -60, P, { sink: 0.05 }) });
  for (let i = 0; i < 14; i++) { const X = -26 + i * 4.2 + (i % 2) * 1.3, Dd = 20 + (i % 3) * 3.5; objs.push({ D: Dd, f: (gl) => tent(ctx, v, X, Dd, P, 4.4, gl) }); }
  for (let i = 0; i < 18; i++) {
    const X = -9 + (i * 1.37) % 18 + (K.rnd(i, 5) - 0.5) * 0.6, Dd = 6.5 + (i * 2.9) % 11, look = PILG[i % PILG.length];
    if (Math.abs(X - hero.X) < 1.1 && Math.abs(Dd - hero.D) < 1.8) continue;
    const raise = o.raise && K.rnd(i, 7) > 0.45 ? 1 : 0, ph = i * 1.3, walk = o.walk && K.rnd(i, 9) > 0.4;
    const a = { X, D: Dd, facing: K.rnd(i, 8) > 0.5 ? 1 : -1, look };
    if (walk) { a.facing = 1; a.X = X + (t * 0.9) % 6 - 3; a.pose = walkP(a.X * 1.1 + i); }
    else a.pose = raise ? K.standPose({ hands: DUA, headTilt: 0.12 + breathe(t, ph) + 0.03 * Math.sin(t * 0.4 + ph) }) : K.standPose({ hands: REST, headTilt: 0.06 + breathe(t, ph) });
    objs.push({ D: Dd, f: () => man(ctx, v, a, P) });
  }
  objs.push({ D: hero.D, f: () => { man(ctx, v, hero, P); if (hero.staff) staffOf(hero, P)(ctx); } });
  desert(ctx, v, t, P, objs, { hills: [140, 12], dunes: false });
}
// 0 cover: the smith in ihram on the plain, walking slowly with his staff and bag, the crowd and the tents behind
function S0(ctx, t) {
  const ts = 40 + t * 0.6, P = todAt(t), v = view({ F: 1000, hz: 1040, hc: 1.5, camX: 0.4 + 0.05 * t, camD: 0.8 + 0.05 * t });
  const hero = { X: 0.5 + 0.1 * t, D: 4.0, facing: 1, look: LK.S1, staff: true, pose: walkP(4 + t * 0.35, { stride: 0.6 }) };
  plain(ctx, v, ts, P, hero, { walk: true });
}
// 1 hook: the smiths' lane at dawn; the camera comes down to the forge: bellows, coals, the hammer on the anvil
function forgeFront(ctx, v, t, P, o = {}) {
  const op = pumpOpen(t, 1.2, 1.0), pw = o.fire === false ? 0 : o.pump === false ? 0.32 : pumpPow(t, 1.2, 1.0);
  const fk = flick(t) * (0.5 + 0.5 * pw), FL = fireL(P, fk);
  const objs = [];
  if (o.fire !== false) objs.push({ D: FD, f: () => furnace(ctx, v, t, pw, P) });
  let handle = null;
  objs.push({ D: BD, f: () => { handle = bellows(ctx, v, o.pump === false ? 0.3 : op); } });
  if (o.helper !== false) objs.push({ D: HD, f: () => helperAtBellows(ctx, v, t, P, handle, FL) });
  let sp = null;
  objs.push({ D: AD, f: () => { sp = anvil(ctx, v, P); } });
  if (o.tools) objs.push({ D: AD - 0.01, f: () => toolsOnAnvil(ctx, sp, o.tools) });
  if (o.smith !== false) objs.push({ D: SD, f: () => smithAtAnvil(ctx, v, t, P, sp, { L: FL, ...(o.smithO || {}) }) });
  if (o.apron) objs.push({ D: DV - 0.05, f: () => apronHanging(ctx, v, P, 0.04 * Math.sin(t * 1.3)) });
  if (o.extra) objs.push(...o.extra);
  laneSet(ctx, v, t, P, objs, o);
}
function S1(ctx, t) {
  const u = K.ease.inOutSine(K.prog(t, 1.0, 4.4));
  const v = view({ F: 1000, hz: K.lerp(1500, 1060, u), hc: K.lerp(5, 1.5, u), camX: K.lerp(-1.5, 0.8, K.ease.inOutSine(K.prog(t, 1.0, 6.6))), camD: K.lerp(-3, DV - 5.1, u) });
  forgeFront(ctx, v, t, todAt(t));
  flock(ctx, t, 1.6, 560, 1, 6);
}
// 2 the farewell at the forge: the hammer laid down, the apron on the peg; the bag and the staff; a hand on the shoulder
function S2(ctx, t) {
  const P = todAt(t), v = view({ F: 1000, hz: 1000, hc: 1.45, camX: kf(t, [[6.6, 1.5], [10.0, 1.9], [11.4, 2.7]]), camD: kf(t, [[6.6, DV - 4.9], [9.6, DV - 4.4], [11.4, DV - 4.7]]) });
  const extra = [];
  // the smith: last blow, hammer down (7.1), apron off over the head (7.2-7.6), on the peg (7.6-8.1), turns to the helper
  const S = { X: SX, D: SD, facing: -1, look: t < 7.55 ? LK.S0 : t < 8.8 ? LK.S0b : LK.S0bag };
  const H = { X: 0.3, D: DV - 0.45, facing: 1, look: LK.H, alpha: 1 };
  // the helper: rises from the bellows (cut by the blend), goes in and comes out with the bag and the staff
  if (t < 7.9) { H.X = 0.35; H.D = DV - 0.3; H.alpha = 1 - io(t, 7.0, 7.4) + io(t, 7.5, 7.9); H.pose = K.standPose({ hands: [[0.16, -0.5], [0.2, -0.49]], headTilt: 0.05 }); H.bag = t > 7.45; }
  else if (t < 8.75) { const u = io(t, 7.9, 8.75); H.X = K.lerp(0.35, 1.28, u); H.D = K.lerp(DV - 0.3, SD + 0.02, u); H.pose = walkP(u * 1.1, { stride: 0.55 }); H.pose.hands = [[0.18, -0.52], [0.22, -0.51]]; H.bag = true; }
  else {
    H.X = 1.28; H.D = SD + 0.02;
    const give = pulse(t, 8.75, 9.0, 9.05, 9.3), staff = pulse(t, 9.25, 9.5, 9.6, 9.85), chest = pulse(t, 9.95, 10.2, 10.6, 10.9), wave = pulse(t, 10.6, 10.9, 11.2, 11.6);
    let hn = mixP([0.02, -0.49], [0.3, -0.58], give); hn = mixP(hn, [0.28, -0.62], staff); hn = mixP(hn, CHEST, chest); hn = mixP(hn, [0.2, -1.0], wave);
    H.pose = K.standPose({ hands: [mixP([-0.02, -0.5], [0.28, -0.58], give), hn], headTilt: 0.06 + 0.04 * chest + breathe(t, 2) });
    H.bag = t < 8.95; H.staff = t >= 8.95 && t < 9.55;
  }
  extra.push({ D: H.D, f: () => {
    man(ctx, v, H, P, { L: lightOf(P) });
    const k = H.s / 1.75;
    if (H.bag && (H.alpha ?? 1) > 0.2) { const a = handOf(H, 0), b = handOf(H, 1), c = mixP(a, b, 0.5); ctx.save(); ctx.globalAlpha = H.alpha ?? 1; ctx.fillStyle = BAG; ell(ctx, c[0], c[1] + 0.04 * k, 0.14 * k, 0.1 * k); ctx.fill(); ctx.strokeStyle = K.shade(BAG, -0.35); ctx.lineWidth = Math.max(1, 0.012 * k); ctx.beginPath(); ctx.moveTo(c[0] - 0.12 * k, c[1]); ctx.quadraticCurveTo(c[0], c[1] - 0.18 * k, c[0] + 0.12 * k, c[1]); ctx.stroke(); ctx.restore(); }
    if (H.staff) { const h = handOf(H, 1); staffLine(ctx, [h[0], h[1] + 0.6 * k], [h[0] + 0.02 * k, h[1] - 0.75 * k], k, P); }
  } });
  // the smith's choreography: the hammer rests on the bar, laid down (7.12); the apron over the head (7.15-7.55), carried
  // to the peg behind him (he turns: 7.55-8.15), then he turns back to the helper
  let smithO;
  if (t < 7.12) smithO = { up: 0, sparks: false, look: LK.S0 };
  else {
    const off = pulse(t, 7.15, 7.4, 7.5, 7.6), hang = pulse(t, 7.6, 7.85, 7.95, 8.15);
    smithO = { hammer: false, bar: false, sparks: false, look: t < 7.55 ? LK.S0 : LK.S0b, facing: t < 7.55 ? -1 : 1,
      handsOverride: (a) => {
        const peg = toLocal(a, P3(v, PEG[0], PEG[1], PEG[2]));
        const f = mixP(REST[0], [0.04, -0.95], off);
        let n = mixP(REST[1], [0.08, -0.96], off);
        if (t >= 7.55) n = mixP([0.16, -0.62], [peg[0] - 0.02, peg[1] + 0.03], hang);
        return [f, n];
      },
      post: (a, k) => { if (t >= 7.55 && t < 8.05) apronInHand(ctx, handOf(a, 1), k); } };
  }
  if (t >= 8.15) {
    // the smith faces the helper (to his left), takes the bag (8.8), the staff (9.5), a hand on his shoulder, then goes
    const take = pulse(t, 8.6, 8.85, 8.95, 9.2), stf = io(t, 9.3, 9.55), pat = pulse(t, 9.7, 9.95, 10.1, 10.35);
    if (t < 10.4) {
      S.pose = K.standPose({ hands: [mixP(mixP(REST[0], [0.3, -0.58], take), [0.32, -0.82], pat), mixP(mixP(REST[1], [0.3, -0.56], take), [0.26, -0.56], stf)], headTilt: 0.06 + breathe(t) });
      S.staff = t > 9.5;
      extra.push({ D: S.D, f: () => { man(ctx, v, S, P, { L: lightOf(P) }); if (S.staff) { const k = S.s / 1.75, h = handOf(S, 1); staffLine(ctx, [h[0] - 0.04 * k, S.sy - 2], [h[0] + 0.02 * k, h[1] - 0.5 * k], k, P); } } });
    } else {
      const d = (t - 10.4) * 1.05; S.facing = 1; S.X = SX + d; S.pose = walkP(d); S.staff = true;
      extra.push({ D: S.D, f: () => { man(ctx, v, S, P, { L: lightOf(P) }); staffOf(S, P)(ctx); } });
    }
  }
  forgeFront(ctx, v, t, P, { helper: false, smith: t < 8.15, smithO, apron: t >= 8.05, extra, pump: false, tools: t >= 7.12 ? 1 - io(t, 7.2, 11.4) * 0.7 : 0 });
}
// 3 the road: pilgrims in ihram walking, the day running into dusk; the camp ahead
function S3(ctx, t) {
  const P = todAt(t), sx = (t - 11.4) * 1.05;
  const v = view({ F: 1000, hz: 1090, hc: 1.6, camX: sx + 1.0, camD: 0 });
  const objs = [];
  const hero = { X: sx, D: 4.5, facing: 1, look: LK.S1, pose: walkP(sx + 3) };
  objs.push({ D: hero.D, f: () => { man(ctx, v, hero, P); staffOf(hero, P)(ctx); } });
  for (let i = 0; i < 22; i++) {
    const row = i % 4, Dd = [8.4, 11.5, 15, 20][row] + (K.rnd(i, 3) - 0.5) * 1.2, sp = 0.95 + K.rnd(i, 4) * 0.2;
    const span = 30, X = ((((i * 3.3 + (t - 11.4) * sp - v.camX + 15) % span) + span) % span) + v.camX - 15;
    const look = PILG[(i * 3) % PILG.length];
    objs.push({ D: Dd, f: () => man(ctx, v, { X, D: Dd, facing: 1, look: i % 3 === 0 ? { ...look, bundle: '#8a6a4a' } : look, pose: walkP(X + i * 0.5) }, P) });
  }
  for (const [X, Dd, sc, fl] of [[-4, 14, 1.1, 1], [5, 11, 0.9, -1], [11, 17, 1.3, 1], [16, 12, 1.0, -1], [-9, 20, 1.2, -1]]) objs.push({ D: Dd, f: () => acacia(ctx, v, X, Dd, sc, fl) });
  for (let i = 0; i < 12; i++) { const X = 14 + i * 4.4 + (i % 2) * 1.7, Dd = 26 + (i % 3) * 5; objs.push({ D: Dd, f: (gl) => tent(ctx, v, X, Dd, P, 4.4, gl) }); }
  desert(ctx, v, t, P, objs, { hills: [90, 12], dunesD: 70, road: [7.4, 30] });
  flock(ctx, t, 12.0, 520, 1, 5);
}
// 4a the tents at dusk: a companion pours him water; he drinks; a hand on his chest
function S4a(ctx, t) {
  const P = todAt(t), v = view({ F: 1000, hz: 1130, hc: 1.05, camX: kf(t, [[18.2, 0.55], [21.6, 0.95]]), camD: kf(t, [[18.2, 3.1], [21.6, 3.75]]) });
  const TXp = 0.2, TDp = 6.8, objs = [];
  for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) {
    const X = -16 + i * 4.6 + (r % 2) * 2.3, Dd = 11 + r * 5;
    if (Math.abs(X - TXp) < 3 && r === 0) continue;
    objs.push({ D: Dd, f: (gl) => tent(ctx, v, X, Dd, P, 4.2, gl) });
  }
  objs.push({ D: TDp + 1.3, f: () => { tent(ctx, v, TXp + 0.5, TDp + 1.3, P, 4.6);
    const p0 = P3(v, TXp + 2.45, TDp + 1.1, 0), p1 = P3(v, TXp + 2.45, TDp + 1.1, 2.0), p2 = P3(v, TXp + 2.32, TDp + 1.1, 2.0);
    ctx.save(); ctx.strokeStyle = '#5a4030'; ctx.lineCap = 'round'; ctx.lineWidth = Math.max(2, 0.05 * p0[2]); ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke(); ctx.restore();
    lantern(ctx, v, TXp + 2.32, TDp + 1.1, 1.98, t, P); } });
  const pour = pulse(t, 18.6, 18.9, 19.6, 19.9), drink = pulse(t, 19.95, 20.25, 20.55, 20.8), thank = pulse(t, 20.75, 21.0, 21.3, 21.55);
  const hero = { X: TXp, D: TDp, facing: 1, look: { ...LK.S1, bundle: null } };
  let hn = mixP([0.19, -0.16], [0.3, -0.3], pour); hn = mixP(hn, [0.13, -0.5], drink); hn = mixP(hn, [0.07, -0.3], thank);
  hero.pose = K.sitPose({ hands: [[0.17, -0.17], hn], headTilt: 0.12 - 0.25 * drink + 0.06 * thank + breathe(t) });
  const C = { X: TXp + 1.45, D: TDp + 0.15, facing: -1, look: LK.C };
  C.pose = K.sitPose({ hands: [[0.16, -0.18], mixP([0.19, -0.2], [0.32, -0.42], pour)], headTilt: 0.14 + 0.06 * thank + breathe(t, 3) });
  objs.push({ D: C.D, f: () => {
    man(ctx, v, C, P);
    const k = C.s / 1.75, h = handOf(C, 1), tilt = pour;
    ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(-C.facing * tilt * 0.9);
    ctx.fillStyle = '#9a6a44'; ell(ctx, 0, 0.02 * k, 0.07 * k, 0.09 * k); ctx.fill(); ctx.fillRect(-0.025 * k, -0.11 * k, 0.05 * k, 0.06 * k);
    ctx.restore();
  } });
  objs.push({ D: hero.D, f: () => {
    man(ctx, v, hero, P);
    const k = hero.s / 1.75, h = handOf(hero, 1);
    ctx.fillStyle = '#b08a5a'; ell(ctx, h[0] + 0.01 * k, h[1] - 0.02 * k, 0.04 * k, 0.035 * k); ctx.fill();
    if (pour > 0.6) { const ch = handOf(C, 1); ctx.save(); ctx.strokeStyle = K.rgba('#d8e8f0', 0.75); ctx.lineWidth = Math.max(1, 0.012 * k); ctx.beginPath(); ctx.moveTo(ch[0] - 0.08 * k, ch[1] - 0.06 * k); ctx.quadraticCurveTo(h[0] + 0.02 * k, ch[1], h[0] + 0.01 * k, h[1] - 0.04 * k); ctx.stroke(); ctx.restore(); }
  } });
  desert(ctx, v, t, P, objs, { hills: [60, 30], dunes: false });
}
// 4b the open plain: the crowd in white; he raises his hands
function S4b(ctx, t) {
  const P = todAt(t), u = K.ease.inOutSine(K.prog(t, 21.6, 22.9));
  const v = view({ F: 1000, hz: K.lerp(1500, 1020, u), hc: K.lerp(8, 1.6, u), camX: K.lerp(-2.5, 0.3, u), camD: K.lerp(-5, 0.6, u) + 0.15 * K.prog(t, 22.9, 24.8) });
  const r = io(t, 23.0, 23.7);
  const hero = { X: 0.6, D: 4.4, facing: 1, look: LK.S1, pose: K.standPose({ hands: [mixP(REST[0], DUA[0], r), mixP(REST[1], DUA[1], r)], headTilt: 0.12 * r + breathe(t) }) };
  plain(ctx, v, t, P, hero, { raise: true });
}
// 5a he comes home up the lane; the helper comes out and takes his hands
function S5a(ctx, t) {
  const P = todAt(t), v = view({ F: 1000, hz: 1010, hc: 1.5, camX: kf(t, [[24.8, 3.2], [26.3, 2.0], [28.0, 1.8]]), camD: kf(t, [[24.8, DV - 6.0], [26.3, DV - 4.8], [28.0, DV - 4.5]]) });
  const meet = 26.2;
  const S = { D: SD, facing: -1, look: LK.S2 };
  if (t < meet) { S.X = 2.7 + (meet - t) * 1.05; S.pose = walkP((meet - t) * 1.05 + 5); S.walk = true; }
  else { S.X = 2.7; const sh = pulse(t, 26.25, 26.5, 27.1, 27.35), ch = pulse(t, 27.2, 27.45, 27.75, 28.0);
    S.pose = K.standPose({ hands: [mixP(REST[0], [0.28, -0.56], sh), mixP(mixP(REST[1], [0.3, -0.55], sh), CHEST, ch)], headTilt: 0.06 + 0.04 * sh + breathe(t) }); }
  const Hm = { D: SD + 0.05, facing: 1, look: LK.H };
  if (t < 25.3) { Hm.X = 0.6; Hm.D = DV - 0.4; Hm.alpha = 0; Hm.pose = K.standPose(); }
  else if (t < meet) { const u = io(t, 25.3, meet); Hm.X = K.lerp(0.6, 1.95, u); Hm.D = K.lerp(DV - 0.4, SD + 0.05, u); Hm.pose = walkP(u * 1.5, { stride: 0.6 }); Hm.alpha = K.clamp((t - 25.3) / 0.3); }
  else { Hm.X = 1.95; const sh = pulse(t, 26.25, 26.5, 27.1, 27.35), sho = pulse(t, 27.15, 27.4, 27.8, 28.0);
    Hm.pose = K.standPose({ hands: [mixP(REST[0], [0.28, -0.56], sh), mixP(mixP(REST[1], [0.3, -0.55], sh), [0.34, -0.82], sho)], headTilt: 0.06 + breathe(t, 2) }); }
  const extra = [
    { D: S.D, f: () => { man(ctx, v, S, P); if (S.walk) staffOf(S, P)(ctx); else { const k = S.s / 1.75; staffLine(ctx, [S.sx - 0.32 * k, S.sy - 2], [S.sx - 0.4 * k, S.sy - 1.55 * k], k, P); } } },
    { D: Hm.D, f: () => man(ctx, v, Hm, P) },
  ];
  forgeFront(ctx, v, t, P, { helper: false, smith: false, apron: true, extra, pump: false, tools: 0.15 });
}
// 5b a white cloth sweeps the screen: he is on the road again, in ihram, for 'Umrah, a few companions, dawn
function S5b(ctx, t) {
  const P = todAt(t), sx = (t - 28.0) * 1.05;
  const v = view({ F: 1000, hz: 1050, hc: 1.55, camX: sx + 1.0, camD: kf(t, [[28.0, -0.4], [31.2, 0.4]]) });
  const objs = [];
  const hero = { X: sx, D: 5.4, facing: 1, look: LK.S1, pose: walkP(sx + 2) };
  objs.push({ D: hero.D, f: () => { man(ctx, v, hero, P); staffOf(hero, P)(ctx); } });
  for (const [i, dx, Dd] of [[1, 2.2, 7.4], [3, -2.0, 8.2], [5, 4.4, 9.6]]) {
    const a = { X: sx + dx, D: Dd, facing: 1, look: PILG[i] }; a.pose = walkP(a.X + i * 0.7);
    objs.push({ D: Dd, f: () => man(ctx, v, a, P) });
  }
  for (const [X, Dd, sc, fl] of [[-3, 12, 1.1, 1], [6, 15, 1.2, -1], [12, 10, 0.9, 1], [-8, 18, 1.3, -1]]) objs.push({ D: Dd, f: () => acacia(ctx, v, X, Dd, sc, fl) });
  desert(ctx, v, t, P, objs, { hills: [70, 14], black: true, dunes: false, road: [6.4, 30] });
}
function clothWipe(ctx, t, t0, t1) {
  const u = K.prog(t, t0, t1);
  if (u <= 0 || u >= 1) return;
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

// ------------------------------------------------------------------ close-ups (screen space)
// the bellows pumping in the close-ups
const PB = { P: 1.1, O: 31.2 };
// a bare forearm and hand (sleeve rolled up) from a shoulder point to a hand point (2-bone IK, elbow side `bend`)
function arm2(ctx, sh, hand, l1, l2, bend, sleeve, skin, w) {
  const [el, wr] = K.ik(sh, hand, l1, l2, bend);
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = sleeve; ctx.lineWidth = w * 1.25; ctx.beginPath(); ctx.moveTo(sh[0], sh[1]); ctx.lineTo(el[0], el[1]); ctx.stroke();
  ctx.strokeStyle = skin; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(el[0], el[1]); ctx.lineTo(wr[0], wr[1]); ctx.stroke();
  const fd = Math.hypot(wr[0] - el[0], wr[1] - el[1]) || 1, nx = -(wr[1] - el[1]) / fd, ny = (wr[0] - el[0]) / fd;
  ctx.strokeStyle = K.rgba('#3a2214', 0.28); ctx.lineWidth = w * 0.32; ctx.beginPath(); ctx.moveTo(el[0] + nx * w * 0.3, el[1] + ny * w * 0.3); ctx.lineTo(wr[0] + nx * w * 0.25, wr[1] + ny * w * 0.25); ctx.stroke();
  ctx.strokeStyle = K.shade(sleeve, 0.15); ctx.lineWidth = w * 0.5; ctx.beginPath(); ctx.moveTo(K.lerp(sh[0], el[0], 0.85), K.lerp(sh[1], el[1], 0.85)); ctx.lineTo(el[0], el[1]); ctx.stroke();
  const ha = Math.atan2(wr[1] - el[1], wr[0] - el[0]);
  ctx.fillStyle = skin; ell(ctx, wr[0] + Math.cos(ha) * w * 0.25, wr[1] + Math.sin(ha) * w * 0.25, w * 0.75, w * 0.56, ha); ctx.fill();
  ctx.fillStyle = K.shade(skin, -0.12); ell(ctx, wr[0] + Math.cos(ha) * w * 0.55 + nx * w * 0.35, wr[1] + Math.sin(ha) * w * 0.55 + ny * w * 0.35, w * 0.3, w * 0.18, ha + 0.6); ctx.fill();
  ctx.restore();
  return wr;
}
// coals in an elliptic bed, each glowing with the breath of the bellows
function coals(ctx, cx, cy, rx, ry, n, t, pw, seed) {
  for (let i = 0; i < n; i++) {
    const a = K.rnd(i, seed) * K.TAU, rr = Math.sqrt(K.rnd(i, seed + 1)), x = cx + Math.cos(a) * rx * rr, y = cy + Math.sin(a) * ry * rr * 0.6 + ry * 0.2;
    const heat = K.clamp(pw * (0.55 + 0.45 * K.vn1(t * 1.3 + i * 0.7, seed)) + 0.15 * (1 - rr));
    ctx.fillStyle = heat > 0.75 ? K.mix('#ff9a30', '#ffe6a0', (heat - 0.75) * 4) : heat > 0.35 ? K.mix('#a8301a', '#ff9a30', (heat - 0.35) / 0.4) : K.mix('#2a1210', '#a8301a', heat / 0.35);
    ell(ctx, x, y, 22 + K.rnd(i, seed + 2) * 18, 14 + K.rnd(i, seed + 3) * 10, K.rnd(i, seed + 4)); ctx.fill();
  }
}
function flames(ctx, cx, cy, wdt, hgt, t, pw, n = 6) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) {
    const hh = hgt * (0.45 + 0.55 * pw) * (0.7 + 0.3 * Math.sin(t * (8 + i * 2.3) + i)), bx = cx + (i / (n - 1) - 0.5) * wdt;
    ctx.globalAlpha = 0.45; ctx.fillStyle = i % 2 ? '#ffb040' : '#ff6a1a';
    ctx.beginPath(); ctx.moveTo(bx - wdt * 0.09, cy); ctx.quadraticCurveTo(bx - wdt * 0.1, cy - hh * 0.45, bx + Math.sin(t * 6 + i) * wdt * 0.05, cy - hh);
    ctx.quadraticCurveTo(bx + wdt * 0.1, cy - hh * 0.45, bx + wdt * 0.09, cy); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}
// dross patches along a bar: [u along the bar, size, seed]
const DROSS = [...Array(9).keys()].map((i) => [0.32 + i * 0.075, 0.6 + 0.4 * ((i * 37) % 10) / 10, i]);
// 6a the forge mouth: the bellows blow, the coals flare, the dark iron heats, the black dross falls away
function S6a(ctx, t) {
  const pw = pumpPow(t, PB.P, PB.O), op = pumpOpen(t, PB.P, PB.O), fk = flick(t) * (0.55 + 0.45 * pw);
  const z = 1 + 0.06 * K.prog(t, 31.2, 34.4);
  ctx.save(); ctx.translate(430, 1080); ctx.scale(z, z); ctx.translate(-430, -1080);
  ctx.drawImage(A.closeWall, 0, 0);
  K.glow(ctx, 430, 1040, 900, '#ff7a2a', 0.3 * fk);
  // the clay mouth of the furnace
  const cx = 430, cy = 1060;
  const g = ctx.createRadialGradient(cx - 60, cy - 120, 40, cx, cy, 340); g.addColorStop(0, '#b07a52'); g.addColorStop(0.7, '#8a5a3c'); g.addColorStop(1, '#5e3c28');
  ctx.fillStyle = g; ell(ctx, cx, cy, 330, 280); ctx.fill();
  ctx.strokeStyle = 'rgba(40,20,10,0.4)'; ctx.lineWidth = 4;
  for (const [a, b, c2, d] of [[150, 900, 200, 980], [640, 920, 700, 1010], [220, 1260, 300, 1300], [600, 1250, 690, 1210]]) { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c2, d); ctx.stroke(); }
  ctx.fillStyle = '#140804'; ell(ctx, cx, cy + 10, 230, 190); ctx.fill();
  ctx.save(); ell(ctx, cx, cy + 10, 230, 190); ctx.clip();
  const ig = ctx.createRadialGradient(cx, cy + 90, 20, cx, cy + 60, 260); ig.addColorStop(0, K.rgba('#ff8a2a', 0.75 * fk)); ig.addColorStop(1, 'rgba(60,10,0,0)');
  ctx.fillStyle = ig; ctx.fillRect(cx - 240, cy - 190, 480, 400);
  coals(ctx, cx, cy + 110, 210, 110, 46, t, pw, 900);
  flames(ctx, cx, cy + 120, 300, 230, t, pw, 7);
  ctx.restore();
  K.glow(ctx, cx, cy + 80, 280, '#ffb24a', 0.55 * fk);
  // the iron bar in the tongs, its end in the coals: dark and scaled, then red, orange, yellow; the dross cracks and drops
  const heat = K.ease.inOutSine(K.prog(t, 31.5, 33.9)), pull = io(t, 33.9, 34.6);
  const b0 = [235 - 120 * pull, 1350 + 70 * pull], b1 = [500 - 160 * pull, 1150 + 60 * pull];
  const tipC = heat < 0.5 ? K.mix('#3a3230', '#c8401a', heat * 2) : K.mix('#c8401a', '#ffd27a', (heat - 0.5) * 2);
  const bg = ctx.createLinearGradient(b0[0], b0[1], b1[0], b1[1]); bg.addColorStop(0, '#2e2a28'); bg.addColorStop(0.45, K.mix('#2e2a28', tipC, 0.55)); bg.addColorStop(1, tipC);
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = bg; ctx.lineWidth = 30; ctx.beginPath(); ctx.moveTo(b0[0], b0[1]); ctx.lineTo(b1[0], b1[1]); ctx.stroke(); ctx.restore();
  if (heat > 0.3) K.glow(ctx, b1[0] - 30, b1[1] + 20, 130, '#ffb050', 0.45 * heat);
  const ang = Math.atan2(b1[1] - b0[1], b1[0] - b0[0]);
  for (const [u, sz, i] of DROSS) {
    const tc = 32.0 + (1 - u) * 2.2 + 0.1 * i % 0.3, age = t - tc;
    const px = K.lerp(b0[0], b1[0], u), py = K.lerp(b0[1], b1[1], u);
    ctx.save(); ctx.translate(px, py); ctx.rotate(ang);
    if (age < 0) {
      ctx.fillStyle = '#161210'; ell(ctx, 0, -8, 18 * sz, 11 * sz, 0.2); ctx.fill();
      ctx.fillStyle = '#2a2420'; ell(ctx, 6, 7, 12 * sz, 8 * sz, -0.3); ctx.fill();
      if (age > -0.5) { ctx.strokeStyle = K.rgba('#ff8a3a', 0.8 * (1 + age / 0.5)); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-10 * sz, -8); ctx.lineTo(4 * sz, -2); ctx.lineTo(12 * sz, -10); ctx.stroke(); }
      ctx.restore();
    } else {
      ctx.restore();
      // the flake falls into the coals, turning, and is gone in a few sparks
      if (age < 1.2) {
        const fx = px + age * 40 * (K.rnd(i, 3) - 0.3), fy = py + 260 * age * age + 30 * age;
        ctx.save(); ctx.globalAlpha = 1 - age / 1.2; ctx.translate(fx, fy); ctx.rotate(age * 5 * (K.rnd(i, 4) - 0.5));
        ctx.fillStyle = '#141010'; ell(ctx, 0, 0, 16 * sz, 9 * sz); ctx.fill(); ctx.restore();
      }
    }
  }
  // sparks thrown up from the coals on every blow
  K.emit(t, { rate: (1 / PB.P) * 16, life: 1.3, t0: PB.O, t1: 34.2, seed: 921 }, (n, age, u, r) => {
    const q = (((PB.O + (n / 16) * PB.P) - PB.O) / PB.P) % 1; if (q > 0.55) return;
    const x = cx - 150 + r(1) * 300 + (r(2) - 0.5) * 160 * age, y = cy + 60 - (300 + r(3) * 380) * age + 260 * age * age;
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(255,${Math.round(200 - 90 * u)},90,${(1 - u) * 0.9})`; ell(ctx, x, y, 3.5, 3.5); ctx.fill(); ctx.restore();
  });
  // the bellows nozzle and boards on the right, the helper's hands pressing the handle
  const hin = [740, 1215], a0 = 0.14, a1 = a0 - K.lerp(0.12, 0.56, op), L = 370;
  const bb = [hin[0] + Math.cos(a0) * L, hin[1] + Math.sin(a0) * L], tb = [hin[0] + Math.cos(a1) * L, hin[1] + Math.sin(a1) * L];
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = '#2e2c2a'; ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(hin[0], hin[1]); ctx.lineTo(600, 1180); ctx.stroke();
  ctx.fillStyle = '#5a3420'; ctx.beginPath(); ctx.moveTo(hin[0], hin[1]); ctx.lineTo(bb[0], bb[1]);
  for (let i = 0; i <= 8; i++) { const u = i / 8; ctx.lineTo(K.lerp(bb[0], tb[0], u) + (i % 2 ? 26 : 0), K.lerp(bb[1], tb[1], u)); }
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(25,12,6,0.55)'; ctx.lineWidth = 4;
  for (let i = 1; i < 5; i++) { const u = i / 5; ctx.beginPath(); ctx.moveTo(hin[0] + 20, hin[1]); ctx.lineTo(K.lerp(bb[0], tb[0], u) - 10, K.lerp(bb[1], tb[1], u)); ctx.stroke(); }
  ctx.strokeStyle = '#7a5434'; ctx.lineWidth = 30; ctx.beginPath(); ctx.moveTo(hin[0], hin[1]); ctx.lineTo(bb[0], bb[1]); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(hin[0], hin[1]); ctx.lineTo(tb[0], tb[1]); ctx.stroke();
  ctx.restore();
  const hp = [K.lerp(hin[0], tb[0], 0.72), K.lerp(hin[1], tb[1], 0.72) - 16];
  arm2(ctx, [1250, 780], [hp[0] + 110, hp[1] + 6], 340, 300, 1, K.shade(LK.H.robe, -0.15), K.shade(LK.H.skin, -0.1), 60);
  arm2(ctx, [1230, 700], [hp[0], hp[1]], 340, 300, 1, LK.H.robe, LK.H.skin, 64);
  // the tongs (the smith's hands below the frame)
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#1e1c1a'; ctx.lineWidth = 14;
  ctx.beginPath(); ctx.moveTo(b0[0] - 260, b0[1] + 420); ctx.lineTo(b0[0] + 10, b0[1] - 8); ctx.moveTo(b0[0] - 230, b0[1] + 440); ctx.lineTo(b0[0] + 16, b0[1] + 10); ctx.stroke(); ctx.restore();
  ctx.restore();
  K.glow(ctx, 430, 1150, 520, '#ff8a3a', 0.12 * fk, 'lighter');
}
// 6b on the anvil: every blow knocks the black scale off; the iron comes out clean
const HB = { P: 0.85, O: 35.0, X: [640, 500, 360, 560] };
function S6b(ctx, t) {
  const z = 1.04 - 0.04 * K.prog(t, 34.4, 37.8);
  ctx.save(); ctx.translate(540, 1150); ctx.scale(z, z); ctx.translate(-540, -1150);
  ctx.drawImage(A.closeWall, 0, 0);
  ctx.fillStyle = 'rgba(10,6,4,0.35)'; ctx.fillRect(0, 0, W, H);
  K.glow(ctx, 60, 760, 700, '#ff7a2a', 0.22 * flick(t));
  // the stump and the anvil
  const top = 1185;
  const sg = ctx.createLinearGradient(260, 0, 820, 0); sg.addColorStop(0, '#4a3222'); sg.addColorStop(1, '#7a563a');
  ctx.fillStyle = sg; poly(ctx, [[300, 1420], [780, 1420], [830, H + 20], [250, H + 20]]); ctx.fill();
  ctx.fillStyle = '#a8805a'; ell(ctx, 540, 1420, 245, 34); ctx.fill();
  ctx.strokeStyle = 'rgba(60,36,20,0.6)'; ctx.lineWidth = 3; for (let r = 1; r < 5; r++) { ell(ctx, 540, 1420, 245 * r / 5, 34 * r / 5); ctx.stroke(); }
  ctx.fillStyle = '#262a2e';
  ctx.beginPath(); ctx.moveTo(420, 1420); ctx.lineTo(450, 1300); ctx.lineTo(300, 1262); ctx.quadraticCurveTo(160, 1240, 90, top + 6); ctx.lineTo(260, top);
  ctx.lineTo(900, top); ctx.lineTo(900, 1262); ctx.lineTo(700, 1300); ctx.lineTo(730, 1420); ctx.closePath(); ctx.fill();
  const ag = ctx.createLinearGradient(0, top, 0, top + 40); ag.addColorStop(0, '#8a96a2'); ag.addColorStop(1, 'rgba(60,66,72,0)');
  ctx.fillStyle = ag; ctx.fillRect(200, top, 700, 40);
  // the bar on the anvil, hot; the black scale on it, knocked off blow by blow
  const hits = [0, 1, 2, 3].map((i) => HB.O + i * HB.P);
  const cool = K.prog(t, 37.4, 37.8);
  const barC = K.mix('#ff8a2a', '#ffb24a', 0.3);
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = barC; ctx.lineWidth = 40; ctx.beginPath(); ctx.moveTo(40, top - 22); ctx.lineTo(780, top - 22); ctx.stroke();
  ctx.strokeStyle = K.rgba('#fff0b0', 0.7); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(120, top - 34); ctx.lineTo(760, top - 34); ctx.stroke();
  ctx.restore();
  K.glow(ctx, 420, top - 20, 420, '#ff9a3a', 0.35 * (1 - 0.4 * cool), 'lighter', 0.35);
  for (let i = 0; i < 14; i++) {
    const px = 150 + i * 45 + (K.rnd(i, 61) - 0.5) * 16, sz = 0.7 + K.rnd(i, 62) * 0.5;
    let k = -1; for (let j = 0; j < 4; j++) if (Math.abs(px - HB.X[j]) < 95 && k < 0) k = j;
    const off = k >= 0 ? hits[k] : 1e9;
    if (t < off) { ctx.fillStyle = '#151110'; ell(ctx, px, top - 26 + (i % 2) * 6, 22 * sz, 12 * sz, 0.1); ctx.fill(); ctx.fillStyle = '#2c2420'; ell(ctx, px + 8, top - 16, 12 * sz, 6 * sz); ctx.fill(); }
    else if (t - off < 1.3) {
      const age = t - off, dir = px < HB.X[k] ? -1 : 1, vx = dir * (160 + K.rnd(i, 63) * 260), vy = -(320 + K.rnd(i, 64) * 300);
      const fx = px + vx * age, fy = top - 26 + vy * age + 900 * age * age;
      if (fy < H) { ctx.save(); ctx.globalAlpha = 1 - age / 1.3; ctx.translate(fx, fy); ctx.rotate(age * 9 * dir); ctx.fillStyle = '#151110'; ell(ctx, 0, 0, 18 * sz, 9 * sz); ctx.fill(); ctx.restore(); }
    }
  }
  // flakes already knocked off lie on the anvil and the stump
  for (let i = 0; i < 10; i++) { const k = i % 4; if (t < hits[k] + 0.9) continue; ctx.fillStyle = '#18120e'; ell(ctx, 220 + K.rnd(i, 71) * 560, 1300 + K.rnd(i, 72) * 110 + (i % 2) * 140, 12, 6, K.rnd(i, 73)); ctx.fill(); }
  // sparks + flash at each blow
  for (let j = 0; j < 4; j++) {
    const age = t - hits[j]; if (age < 0 || age > 0.8) continue;
    K.glow(ctx, HB.X[j], top - 30, 260, '#ffd890', 0.7 * Math.max(0, 1 - age / 0.25));
    for (let i = 0; i < 18; i++) {
      const vx = (K.rnd(i, 80 + j) - 0.5) * 1400, vy = -(300 + K.rnd(i, 90 + j) * 700), x = HB.X[j] + vx * age, y = top - 30 + vy * age + 1400 * age * age;
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(255,${Math.round(210 - 100 * age)},90,${1 - age / 0.8})`; ctx.lineWidth = 4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - vx * 0.02, y - (vy + 2800 * age) * 0.02); ctx.stroke(); ctx.restore();
    }
  }
  // the tongs from the left (the smith's far hand below the frame)
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#1e1c1a'; ctx.lineWidth = 16;
  ctx.beginPath(); ctx.moveTo(-40, top + 260); ctx.lineTo(70, top - 28); ctx.moveTo(-20, top + 290); ctx.lineTo(80, top - 12); ctx.stroke(); ctx.restore();
  // the hammer and the smith's arm from the upper right
  let up;
  const q = ((t - HB.O) / HB.P);
  if (t < HB.O - 0.5) up = io(t, 34.4, HB.O - 0.5);
  else if (t < HB.O) up = 1 - K.ease.inCubic(K.prog(t, HB.O - 0.12, HB.O));
  else { const f = q - Math.floor(q); up = f < 0.08 ? 0 : f < 0.82 ? K.ease.inOutSine((f - 0.08) / 0.74) : 1 - K.ease.inCubic((f - 0.82) / 0.18); if (q > 3.05) up = 0.6 * io(t, HB.O + 3.05 * HB.P, HB.O + 3.6 * HB.P); }
  const jx = HB.X[Math.min(3, Math.max(0, Math.round(q)))] ?? HB.X[0];
  const hand = [K.lerp(jx + 250, 980, up), K.lerp(top - 120, 640, up)], hang = K.lerp(0.18, -1.15, up);
  const wr = arm2(ctx, [1250, 470], hand, 380, 340, -1, LK.S0.robe, LK.S0.skin, 74);
  const dir = [-Math.cos(hang), Math.sin(hang)], head = [wr[0] + dir[0] * 250, wr[1] + dir[1] * 250];
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#6a4a2c'; ctx.lineWidth = 24; ctx.beginPath(); ctx.moveTo(wr[0] + 20 * Math.cos(hang), wr[1] - 20 * Math.sin(hang)); ctx.lineTo(head[0], head[1]); ctx.stroke();
  ctx.translate(head[0], head[1]); ctx.rotate(Math.atan2(dir[1], dir[0]) + Math.PI / 2);
  ctx.fillStyle = '#30353a'; ctx.beginPath(); ctx.roundRect(-62, -40, 124, 80, 10); ctx.fill();
  ctx.fillStyle = 'rgba(160,170,180,0.4)'; ctx.fillRect(-62, -40, 124, 11);
  ctx.restore();
  ctx.restore();
}
// 7a the goldsmith: the crucible in the coals, the small bellows; the gold melts; the dark scum is skimmed off
function bench(ctx, warmA) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3a2a20'); g.addColorStop(0.55, '#4a3628'); g.addColorStop(0.56, '#6a4a30'); g.addColorStop(1, '#4a3220');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(30,18,10,0.35)'; ctx.lineWidth = 3;
  for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(0, 1075 + i * 95); ctx.lineTo(W, 1075 + i * 95 + 10); ctx.stroke(); }
  for (let i = 0; i < 4; i++) { ctx.fillStyle = 'rgba(255,230,190,0.04)'; ctx.fillRect(0, 300 + i * 190, W, 6); }
  // a shelf with the goldsmith's small tools (dark against the wall)
  ctx.fillStyle = '#2a1c14'; ctx.fillRect(80, 560, 920, 14);
  for (let k = 0; k < 6; k++) { const jx = 160 + k * 150; ctx.fillStyle = k % 2 ? '#8a6a3e' : '#a07a44'; ctx.beginPath(); ctx.moveTo(jx - 22, 560); ctx.quadraticCurveTo(jx - 40, 520, jx - 14, 500); ctx.lineTo(jx + 14, 500); ctx.quadraticCurveTo(jx + 40, 520, jx + 22, 560); ctx.closePath(); ctx.fill(); ctx.fillRect(jx - 10, 488, 20, 14); }
  K.glow(ctx, 540, 1150, 700, '#ff8a3a', warmA);
}
function crucibleAt(ctx, cx, cy, s, tilt = 0) {
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(tilt);
  const g = ctx.createLinearGradient(-90 * s, 0, 90 * s, 0); g.addColorStop(0, '#6a4a3a'); g.addColorStop(0.5, '#a8806a'); g.addColorStop(1, '#5a3a2c');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-95 * s, -70 * s); ctx.lineTo(95 * s, -70 * s); ctx.quadraticCurveTo(80 * s, 60 * s, 0, 80 * s); ctx.quadraticCurveTo(-80 * s, 60 * s, -95 * s, -70 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#4a3026'; ell(ctx, 0, -70 * s, 95 * s, 22 * s); ctx.fill();
  ctx.restore();
}
function S7a(ctx, t) {
  const pw = pumpPow(t, 0.9, 37.9), op = pumpOpen(t, 0.9, 37.9), fk = flick(t) * (0.5 + 0.5 * pw);
  const z = 1.45 + 0.08 * K.prog(t, 37.8, 40.8);
  ctx.save(); ctx.translate(540, 1180); ctx.scale(z, z); ctx.translate(-560, -1170);
  bench(ctx, 0.22 * fk);
  // the brazier (clay bowl) on the bench, the coals, the crucible sitting in them
  const bx = 560, by = 1250;
  ctx.fillStyle = '#7a4a32'; ctx.beginPath(); ctx.moveTo(bx - 260, by - 40); ctx.lineTo(bx + 260, by - 40); ctx.quadraticCurveTo(bx + 240, by + 150, bx, by + 170); ctx.quadraticCurveTo(bx - 240, by + 150, bx - 260, by - 40); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#5a3424'; ell(ctx, bx, by - 40, 260, 50); ctx.fill();
  ctx.save(); ell(ctx, bx, by - 40, 250, 46); ctx.clip(); coals(ctx, bx, by - 60, 240, 60, 36, t, pw, 940); ctx.restore();
  K.glow(ctx, bx, by - 50, 300, '#ff9a3a', 0.45 * fk);
  flames(ctx, bx - 150, by - 40, 90, 90, t, pw, 3); flames(ctx, bx + 150, by - 40, 90, 90, t + 1, pw, 3);
  const cx = bx, cy = by - 120;
  crucibleAt(ctx, cx, cy, 1.15);
  // inside the crucible: the lumps of gold slump and melt into a bright pool; dark specks gather into a scum at the rim
  const melt = io(t, 38.0, 38.9), gather = io(t, 38.5, 39.0), skim = io(t, 39.05, 39.7);
  ctx.save(); ell(ctx, cx, cy - 80, 104, 24); ctx.clip();
  ctx.fillStyle = K.mix('#7a5a20', '#ffcf4a', melt); ell(ctx, cx, cy - 76, 104, 26); ctx.fill();
  if (melt < 1) for (let i = 0; i < 7; i++) { ctx.fillStyle = K.mix('#a8801e', '#ffcf4a', melt); ell(ctx, cx - 70 + i * 23, cy - 86 + (i % 2) * 8 + melt * 10, 20 * (1 - melt * 0.6), 14 * (1 - melt)); ctx.fill(); }
  if (melt > 0.3) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rgba('#fff0b0', 0.45 * melt); ell(ctx, cx - 20 + 60 * Math.sin(t * 1.6), cy - 82, 40, 8); ctx.fill(); ctx.restore(); }
  for (let i = 0; i < 12; i++) {
    const sx0 = cx - 80 + K.rnd(i, 21) * 150, sy0 = cy - 86 + K.rnd(i, 22) * 18, sx1 = cx + 70 + K.rnd(i, 23) * 20, sy1 = cy - 80 + (K.rnd(i, 24) - 0.5) * 16;
    const px = K.lerp(K.lerp(sx0, sx1, gather), sx1 + 150, skim * (K.rnd(i, 25) > 0.15 ? 1 : 0.5)), py = K.lerp(sy0, sy1, gather) - skim * 40;
    if (px > cx + 120) continue;
    ctx.fillStyle = '#2a2018'; ell(ctx, px, py, 8 + K.rnd(i, 26) * 6, 4 + K.rnd(i, 27) * 3); ctx.fill();
  }
  ctx.restore();
  // the dross lifted out on the rod onto a small dish on the bench
  const dishX = 860, dishY = 1360;
  ctx.fillStyle = '#5a4a3a'; ell(ctx, dishX, dishY, 90, 22); ctx.fill(); ctx.fillStyle = '#3a2e24'; ell(ctx, dishX, dishY - 4, 70, 14); ctx.fill();
  if (t > 39.6) for (let i = 0; i < 8; i++) { ctx.fillStyle = '#211812'; ell(ctx, dishX - 40 + K.rnd(i, 31) * 80, dishY - 6 + (K.rnd(i, 32) - 0.5) * 8, 9, 5); ctx.fill(); }
  // the rod (the goldsmith's right hand, white sleeve, from the upper right)
  const rodIn = pulse(t, 38.9, 39.1, 39.6, 39.9);
  const tipP = [K.lerp(cx + 180, K.lerp(cx + 60, cx + 210, skim), rodIn), K.lerp(cy - 240, K.lerp(cy - 84, cy - 140, skim), rodIn)];
  {
    const hand = [tipP[0] + 150, tipP[1] - 260];
    ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#2e2c2a'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(hand[0], hand[1]); ctx.lineTo(tipP[0], tipP[1]); ctx.stroke(); ctx.restore();
    if (skim > 0.2 && skim < 1) { ctx.fillStyle = '#2a2018'; ell(ctx, tipP[0] + 6, tipP[1] - 4, 18, 8); ctx.fill(); }
    const sl = K.shade(LK.G.robe, -0.1);
    ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = LK.G.robe2; ctx.lineWidth = 90; ctx.beginPath(); ctx.moveTo(W + 120, hand[1] - 360); ctx.lineTo(hand[0] + 60, hand[1] - 40); ctx.stroke();
    ctx.strokeStyle = sl; ctx.lineWidth = 62; ctx.beginPath(); ctx.moveTo(hand[0] + 130, hand[1] - 90); ctx.lineTo(hand[0] + 24, hand[1] - 8); ctx.stroke(); ctx.restore();
    ctx.fillStyle = LK.G.skin; ell(ctx, hand[0], hand[1], 34, 26, 0.6); ctx.fill();
  }
  // the small hand bellows on the left, worked by his other hand
  const hin = [430, 1225], a0 = -0.05, a1 = a0 + K.lerp(0.05, 0.32, op), Lb = 260;
  const bb = [hin[0] - Math.cos(a0) * Lb, hin[1] - Math.sin(a0) * Lb], tb = [hin[0] - Math.cos(a1) * Lb, hin[1] - Math.sin(a1) * Lb];
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#2e2c2a'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(hin[0], hin[1]); ctx.lineTo(hin[0] + 70, hin[1] - 6); ctx.stroke();
  ctx.fillStyle = '#6a4228'; ctx.beginPath(); ctx.moveTo(hin[0], hin[1]); ctx.lineTo(bb[0], bb[1]); for (let i = 0; i <= 6; i++) { const u = i / 6; ctx.lineTo(K.lerp(bb[0], tb[0], u) - (i % 2 ? 14 : 0), K.lerp(bb[1], tb[1], u)); } ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8a6040'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(hin[0], hin[1]); ctx.lineTo(bb[0], bb[1]); ctx.moveTo(hin[0], hin[1]); ctx.lineTo(tb[0], tb[1]); ctx.stroke(); ctx.restore();
  const hp = [K.lerp(hin[0], tb[0], 0.75), K.lerp(hin[1], tb[1], 0.75) - 12];
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = LK.G.robe2; ctx.lineWidth = 86; ctx.beginPath(); ctx.moveTo(-120, hp[1] - 300); ctx.lineTo(hp[0] - 70, hp[1] - 40); ctx.stroke();
  ctx.strokeStyle = K.shade(LK.G.robe, -0.1); ctx.lineWidth = 60; ctx.beginPath(); ctx.moveTo(hp[0] - 120, hp[1] - 90); ctx.lineTo(hp[0] - 22, hp[1] - 6); ctx.stroke(); ctx.restore();
  ctx.fillStyle = LK.G.skin; ell(ctx, hp[0], hp[1], 34, 24, -0.5); ctx.fill();
  ctx.restore();
}
// 7b the silver poured into the mould; the two clean bars side by side, the dross apart
function ingot(ctx, x, y, w, h, col, hi, a = 1) {
  ctx.save(); ctx.globalAlpha = a;
  ctx.fillStyle = K.shade(col, -0.25); poly(ctx, [[x - w / 2, y], [x + w / 2, y], [x + w / 2 - 18, y - h], [x - w / 2 + 18, y - h]]); ctx.fill();
  ctx.fillStyle = col; poly(ctx, [[x - w / 2 + 18, y - h], [x + w / 2 - 18, y - h], [x + w / 2 - 34, y - h - 26], [x - w / 2 + 34, y - h - 26]]); ctx.fill();
  ctx.fillStyle = K.rgba(hi, 0.7); poly(ctx, [[x - w / 2 + 40, y - h - 4], [x - w / 2 + 120, y - h - 4], [x - w / 2 + 104, y - h - 22], [x - w / 2 + 50, y - h - 22]]); ctx.fill();
  ctx.restore();
}
function S7b(ctx, t) {
  const z = 1.3 + 0.05 * K.prog(t, 40.8, 43.2);
  ctx.save(); ctx.translate(540, 1240); ctx.scale(z, z); ctx.translate(-560, -1330);
  bench(ctx, 0.12);
  // the cloth with the gold bar already cast, and the dish of dross
  ctx.fillStyle = '#3a2a3a'; poly(ctx, [[600, 1340], [1010, 1330], [1040, 1470], [580, 1480]]); ctx.fill();
  ingot(ctx, 800, 1430, 260, 40, '#e8b83a', '#fff2b8');
  const sweep = K.prog(t, 42.0, 43.0);
  if (sweep > 0 && sweep < 1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rgba('#fff4c8', 0.5 * Math.sin(Math.PI * sweep)); ell(ctx, 690 + 220 * sweep, 1395, 26, 10); ctx.fill(); ctx.restore(); }
  ctx.fillStyle = '#5a4a3a'; ell(ctx, 900, 1600, 90, 22); ctx.fill(); ctx.fillStyle = '#3a2e24'; ell(ctx, 900, 1596, 70, 14); ctx.fill();
  for (let i = 0; i < 9; i++) { ctx.fillStyle = '#211812'; ell(ctx, 860 + K.rnd(i, 31) * 80, 1592 + (K.rnd(i, 32) - 0.5) * 8, 9, 5); ctx.fill(); }
  // the mould on the left, the silver poured in from the tilted crucible held in tongs
  const mx = 330, my = 1460;
  ctx.fillStyle = '#2a2e32'; poly(ctx, [[mx - 200, my], [mx + 200, my], [mx + 170, my - 70], [mx - 170, my - 70]]); ctx.fill();
  ctx.fillStyle = '#141618'; poly(ctx, [[mx - 130, my - 50], [mx + 130, my - 50], [mx + 110, my - 76], [mx - 110, my - 76]]); ctx.fill();
  const fill = io(t, 41.0, 41.9), cool = io(t, 41.9, 42.8);
  const lay = io(t, 42.4, 43.0);
  if (fill > 0 && lay < 1) { const c = K.mix('#fff4dc', '#dfe6ee', cool); ctx.save(); ctx.globalAlpha = 1 - lay; ctx.fillStyle = c; poly(ctx, [[mx - 130 * fill, my - 50], [mx + 130 * fill, my - 50], [mx + 110 * fill, my - 74], [mx - 110 * fill, my - 74]]); ctx.fill();
    if (cool < 1) K.glow(ctx, mx, my - 60, 200, '#ffe0b0', 0.4 * (1 - cool)); else { ctx.fillStyle = K.rgba('#ffffff', 0.7); poly(ctx, [[mx - 90, my - 70], [mx - 20, my - 70], [mx - 30, my - 74], [mx - 84, my - 74]]); ctx.fill(); } ctx.restore(); }
  const tilt = pulse(t, 40.8, 41.1, 41.8, 42.2), cr = [mx + 60 - 30 * tilt, my - 330 + 40 * tilt];
  crucibleAt(ctx, cr[0], cr[1], 0.8, -1.0 * tilt);
  if (tilt > 0.5 && t < 41.95) {
    const lip = [cr[0] - 80 * 0.8 * Math.cos(1.0 * tilt) + 10, cr[1] - 60 * 0.8 + 50 * tilt];
    ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#fff6e4'; ctx.lineWidth = 12 + 4 * Math.sin(t * 20); ctx.beginPath(); ctx.moveTo(lip[0], lip[1]); ctx.quadraticCurveTo(lip[0] - 10, (lip[1] + my - 70) / 2, mx - 10, my - 66); ctx.stroke(); ctx.restore();
    K.glow(ctx, mx - 10, my - 70, 140, '#fff0c8', 0.6);
  }
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#1e1c1a'; ctx.lineWidth = 14;
  ctx.beginPath(); ctx.moveTo(cr[0] + 70, cr[1] - 10); ctx.lineTo(cr[0] + 420, cr[1] - 360); ctx.moveTo(cr[0] + 76, cr[1] + 14); ctx.lineTo(cr[0] + 440, cr[1] - 330); ctx.stroke(); ctx.restore();
  // the silver bar, cast and cooled, laid beside the gold one
  if (lay > 0) ingot(ctx, K.lerp(330, 680, lay), K.lerp(1420, 1470, lay), 240, 38, '#dfe6ee', '#ffffff', lay);
  ctx.restore();
}
// 8 the calm blue evening: the forge shut, the two men on the bench, the folded white cloth, doves; then the camera rises
function S8(ctx, t) {
  const P = todAt(t), rise = K.ease.inOutSine(K.prog(t, 49.6, 62.0));
  const v = view({ F: 1000, hz: K.lerp(1020, 1180, rise), hc: K.lerp(1.35, 4.6, rise), camX: K.lerp(kf(t, [[43.2, 0.5], [49.6, 0.75]]), 0.8, rise), camD: K.lerp(kf(t, [[43.2, DV - 4.6], [49.6, DV - 3.9]]), DV - 14, rise) });
  const objs = [];
  const benchX0 = -0.6, benchX1 = 2.0, benchD = DV - 0.75, seat = 0.3;
  // the mud bench: its top behind the two men, its front face before them (they sit on it)
  const bB = benchD + 0.3, bF = benchD - 0.3;
  objs.push({ D: bB + 0.05, f: () => {
    const s0 = P3(v, benchX0 - 0.15, DV - 0.1, 0), s1 = P3(v, benchX0 - 0.05, DV - 0.1, 1.6); staffLine(ctx, s0, s1, s0[2], P);
    poly(ctx, [P3(v, benchX0, bB, seat), P3(v, benchX1, bB, seat), P3(v, benchX1, bF, seat), P3(v, benchX0, bF, seat)]); ctx.fillStyle = K.mix('#a89aa6', '#8a7c8a', 0.2); ctx.fill();
    if (t < 44.35 || t > 46.75) foldedCloth(ctx, P3(v, -0.3, benchD + 0.05, seat));
  } });
  objs.push({ D: bF - 0.01, f: () => {
    const a = P3(v, benchX0, bF, seat), b = P3(v, benchX1, bF, 0);
    ctx.fillStyle = K.mix('#8a7a86', '#6a5e6a', 0.3); ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    ctx.fillStyle = 'rgba(30,24,40,0.25)'; ctx.fillRect(a[0], a[1], b[0] - a[0], 0.03 * a[2]);
    const bg = P3(v, -0.75, bF - 0.25, 0); ctx.fillStyle = K.mix(BAG, '#2a3050', 0.3); ell(ctx, bg[0], bg[1] - 0.12 * bg[2], 0.14 * bg[2], 0.12 * bg[2]); ctx.fill();
  } });
  const S = { X: 0.3, D: benchD - 0.02, facing: 1, look: LK.S0b };
  const Hm = { X: 1.3, D: benchD - 0.02, facing: -1, look: { ...LK.H, apron: null } };
  const sl = seat / 1.75, reach = pulse(t, 43.9, 44.3, 44.35, 44.6), hold = io(t, 44.35, 44.9) * (1 - io(t, 46.2, 46.75)), down = pulse(t, 46.3, 46.6, 46.75, 47.0);
  const chest = pulse(t, 47.2, 47.6, 48.6, 49.0), look = pulse(t, 44.8, 45.3, 46.6, 47.0), nod = pulse(t, 47.4, 47.7, 47.9, 48.2);
  let sf = mixP([0.16, -0.18 - sl], [-0.14, -0.2 - sl], reach), sn = mixP([0.18, -0.17 - sl], [-0.12, -0.19 - sl], reach);
  sf = mixP(sf, [0.17, -0.26 - sl], hold); sn = mixP(sn, [0.23, -0.25 - sl], hold);
  sf = mixP(sf, [-0.12, -0.2 - sl], down); sn = mixP(sn, [-0.1, -0.19 - sl], down);
  sn = mixP(sn, [0.07, -0.29 - sl], chest);
  S.pose = K.sitPose({ seat: sl, lean: 0.06 * hold - 0.08 * reach, hands: [sf, sn], headTilt: 0.1 + 0.16 * hold + 0.05 * nod + breathe(t) });
  Hm.pose = K.sitPose({ seat: sl, hands: [[0.16, -0.18 - sl], mixP([0.18, -0.17 - sl], [0.07, -0.29 - sl], nod)], headTilt: 0.12 + 0.1 * look + 0.06 * nod + breathe(t, 2) });
  const L = lightOf(P);
  objs.push({ D: S.D, f: () => { man(ctx, v, S, P, { L }); if (t >= 44.35 && t <= 46.75) { const a = handOf(S, 0), b = handOf(S, 1); foldedCloth(ctx, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 0.05 * S.s / 1.75, S.s / 1.75]); } } },
    { D: Hm.D, f: () => man(ctx, v, Hm, P, { L }) });
  objs.push({ D: DV - 1.2, f: () => {
    for (const [i, X, Dd, f] of [[0, -1.8, DV - 2.0, 1], [1, 2.9, DV - 2.6, -1], [2, 3.6, DV - 1.6, -1]]) {
      const walk = Math.sin(t * 0.5 + i * 2) * 0.12, q = P3(v, X + walk, Dd); dove(ctx, q[0], q[1], 0.32 * q[2], f, t, i * 1.7);
    }
  } });
  laneSet(ctx, v, t, P, objs, { blue: true, shut: true });
  flock(ctx, t, 56.0, 640, -1, 6, 'rgba(40,44,70,0.6)');
}
const SHOTS = [[0, S0, 0], [1.0, S1, 0.8], [6.6, S2, 0.5], [11.4, S3, 0.6], [18.2, S4a, 0.6], [21.6, S4b, 0.6], [24.8, S5a, 0.6], [28.0, S5b, 0],
  [31.2, S6a, 0.5], [34.4, S6b, 0.3], [37.8, S7a, 0.5], [40.8, S7b, 0.4], [43.2, S8, 0.8]];
function draw(ctx, t) {
  for (const k in ANCH) delete ANCH[k];
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][0]) i--;
  const nb = SHOTS[i + 1], pb = SHOTS[i];
  if (nb && nb[2] > 0 && t > nb[0] - nb[2] / 2) blend(ctx, t, pb[1], nb[1], K.prog(t, nb[0] - nb[2] / 2, nb[0] + nb[2] / 2));
  else if (i > 0 && pb[2] > 0 && t < pb[0] + pb[2] / 2) blend(ctx, t, SHOTS[i - 1][1], pb[1], K.prog(t, pb[0] - pb[2] / 2, pb[0] + pb[2] / 2));
  else pb[1](ctx, t);
  clothWipe(ctx, t, 27.6, 28.4);
  for (const k of ['c1', 'c2', 'c3', 'c4', 'c5']) ANCH[k] = CAP;
}
function blend(ctx, t, Af, Bf, u) {
  Af(ctx, t);
  BUFX.setTransform(1, 0, 0, 1, 0, 0); BUFX.globalAlpha = 1; BUFX.globalCompositeOperation = 'source-over'; BUFX.filter = 'none';
  BUFX.clearRect(0, 0, W, H);
  Bf(BUFX, t);
  ctx.save(); ctx.globalAlpha = K.ease.inOutSine(u); ctx.drawImage(BUF, 0, 0); ctx.restore();
}
function labelAt(key) { return ANCH[key] || null; }

export default {
  style: 'story_forge_hajj', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 190, bottom: 960 }, hookBias: 0.0,
  endRegion: { top: 220, bottom: 1180 }, endBias: 0.2,
  scrim: 0.42, vignette: 0.45, grain: 0.045,
};
