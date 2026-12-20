// h5368 «لَا يَدْخُلُ الْجَنَّةَ قَتَّاتٌ» (Hudhayfah; al-Bukhari 6056, Muslim 105) : STORY EPISODE for a SAYING (everyday situations,
// no named people, no claimed historical event). Built only from the hadith and its HadeethEnc explanation and benefits:
// «النَّمَّامَ الذي ينقل الكلام بين الناس بقصد الإفساد بينهم» · «النهي عن النميمة؛ لما فيها من الإفساد والضرر بين الأفراد والجماعات».
// One day in a palm village, around the well:
//   0  cover   at a doorway the man in plum leans to another man's ear, his hand beside his face (a whisper); the man in
//              ochre stands stiff (the title over it)
//   1  hook    morning: the camera comes down the palms to a shade of palm fronds: two friends (blue, ochre) sit on a mat,
//              share a plate of dates and a jug of water, laugh together; the well-keeper draws water; the man in plum
//              leans on a pole of the shade, watching (the narrator line)
//   2  at the well the man in blue talks with the old well-keeper (open hands, a shrug); behind the shade pole the man in
//              plum leans in, his hand cupped at his head: he listens. The keeper nods, a hand on his chest, and goes back
//              to his rope; the man in plum hurries off
//   3  the ochre man's doorway: he sorts dates into a sack; the man in plum arrives, glances round, whispers behind his
//              hand, points back towards the well; the ochre man stops, steps back, folds his arms, stares that way
//   4  the blue man's doorway: he sweeps his step; the man in plum whispers to him too and points the other way; the blue
//              man steps back, a dismissive flick of the hand, and turns his back (the talk carried from one to the other)
//   5  the square: the two friends walk towards each other, stop, and pass without a greeting, heads down; the man in plum
//              watches from the shade, arms folded; the keeper stops his rope and looks
//   6  «لا يدخل الجنة قتات»  NEUTRAL close object shot: the mat under the shade, the plate of dates left untouched, the two
//              cups, the frond shadows moving; a dove comes down and pecks at a date. No figure. «الجنة» is TEXT ONLY: no light
//              from the sky, no glow, nothing of the unseen
//   7  golden hour at the well: the ochre man comes for water; the keeper fills his jar; the ochre man points towards the
//              blue man's house, an open palm (asking); the keeper raises a calm palm, shakes his head, a hand on his chest:
//              what he heard stays with him. The ochre man lowers his hand and goes
//   8  dusk (no lamp): each friend sits alone at his own door, head down: the blue man, then the ochre man
//              (the hadith page, the source, the brand).
// No violence, no shouting faces: anger and coldness are only postures (a step back, folded arms, a turned back). The
// Prophet ﷺ is never shown or implied: his words are a caption at the top attached to no one, over a neutral shot with no
// sun, no rays, no light from the sky. Nothing for Allah. Faceless adult men only; no women, no children. The talebearer =
// plum robe, dark cloak, dark cap, black beard; the friend A = blue robe, white turban, brown beard; the friend B = ochre
// robe, cream head-cloth, black beard; the keeper = white robe, sage cloak, white turban, white beard. No text here: every
// string comes from render_data.
const W = 1080, H = 1920;
let K, D, BUF, BUFX;
const ANCH = {}, A = {};

// ------------------------------------------------------------------ characters
const STAFF = '#6e4a2c', JAR = '#b8784a';
const LK = {
  A: { skin: '#c49a74', beard: '#5a4030', robe: '#3e6a94', wrap: '#f4efe2', wrapStyle: 'turban', trousers: '#2a3a50' },
  B: { skin: '#a8764f', beard: '#1a120c', robe: '#c29a3e', wrap: '#efe6d2', wrapStyle: 'ghutra', trousers: '#5a4a28' },
  T: { skin: '#b48a66', beard: '#241a14', robe: '#6a3458', robe2: '#2e2232', cloak: true, wrap: '#2e282c', wrapStyle: 'cap', trousers: '#3a2434' },
  K: { skin: '#bf9070', beard: '#ece8e0', robe: '#efe9dc', robe2: '#5e6e5a', cloak: true, wrap: '#ffffff', wrapStyle: 'turban', trousers: '#4a4a40', rolled: true },
};

// ------------------------------------------------------------------ time of day (no sun disc anywhere in this film)
const BASE = { top: '#4a7cc0', mid: '#8fb4da', low: '#ead6b6', hor: '#f6d8a8', sunX: 0.5, sunH: 500, stars: 0,
  sand: '#dcbc8a', sandD: '#c49e6c', rock: '#8a6a5a', rockD: '#54403a', rockL: '#c09a7a',
  grade: '#ffe8c8', gradeA: 0.12, rim: '#ffdcaa', rimA: 0.6, key: '#fff0d2', keyA: 0.2, glowC: '#ffd090', glowA: 0.04,
  dust: 0.16, haze: '#f0d8b4', hazeA: 0.3, lamp: 0, dir: 1, night: 0, cloudA: 0.6 };
const T_ = (o) => ({ ...BASE, ...o });
const TOD = {
  morning: T_({ top: '#4a80c4', mid: '#94b8dc', low: '#efdcbc', hor: '#f8deb0', sunX: 0.2, sunH: 520, dir: -1, gradeA: 0.1 }),
  noon: T_({ top: '#3d76bc', mid: '#8ab6de', low: '#efe2c8', hor: '#f7e6c2', sunX: 0.62, sunH: 1000, dir: 0.3, gradeA: 0.06, rimA: 0.45, keyA: 0.26, hazeA: 0.36 }),
  after: T_({ top: '#4472b2', mid: '#93b0d0', low: '#eed8b8', hor: '#f4d4a4', sunX: 0.75, sunH: 620, dir: 1, gradeA: 0.12, rimA: 0.55, glowA: 0.03 }),
  golden: T_({ top: '#4a66a0', mid: '#b6a694', low: '#f4c48c', hor: '#ffbc74', sunX: 0.86, sunH: 330, dir: 1, grade: '#ffd2a0', gradeA: 0.24, rim: '#ffc27a', rimA: 0.82,
    key: '#ffd49c', glowC: '#ffb468', glowA: 0.08, dust: 0.26, sand: '#e2b680', sandD: '#c49464' }),
  dusk: T_({ top: '#24315e', mid: '#4a5682', low: '#8a809c', hor: '#b49a9a', stars: 0, grade: '#8f9cc8', gradeA: 0.32, rim: '#c8b8d0', rimA: 0.32, key: '#d8dcf0',
    keyA: 0.08, dir: 1, glowA: 0, night: 0.55, sand: '#8e8a98', sandD: '#6a6878', hazeA: 0.22, haze: '#6a7096', dust: 0, cloudA: 0.35 }),
};
const TODK = [[0, TOD.morning], [7.6, TOD.morning], [13.6, TOD.noon], [19.6, TOD.noon], [25.0, TOD.after], [38.39, TOD.after], [38.4, TOD.golden], [45.39, TOD.golden],
  [45.4, TOD.golden], [48.0, TOD.dusk], [70, TOD.dusk]];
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
const CHEST = [0.065, -0.66], FOLD = [[0.1, -0.63], [0.12, -0.61]], WHISPER = [0.12, -0.88], EAR = [0.0, -0.93], POINT = [0.38, -0.72], OPENP = [0.28, -0.58];
function poly(x, pts) { x.beginPath(); pts.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); x.closePath(); }
function ell(x, cx, cy, rx, ry, rot = 0) { x.beginPath(); x.ellipse(cx, cy, Math.max(0.01, rx), Math.max(0.01, ry), rot, 0, K.TAU); }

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

// ------------------------------------------------------------------ the village square (house wall at depth DV, painted 100 px/m from X = LX0)
const DV = 13, LX0 = -14;
const ADOOR = -6.6, BDOOR = 7.3;                          // the two friends' doors
const WX = 1.0, WD = 8.0;                                 // the well
const SH = { x0: -5.0, x1: -2.0, df: 7.6, db: 9.6, up: 2.3 };  // the shade of palm fronds
const PLATE = [-3.55, 8.45];
function paintVillage() {
  const w = 2800, h = 700, base = h;
  const [c, x] = K.mk(w, h);
  const PX = (X) => (X - LX0) * 100;
  const B = [[-14, -9.6, 3.5], [-9.6, -4.4, 4.0], [-4.4, -0.6, 3.3], [-0.6, 3.6, 4.4], [3.6, 9.6, 3.8], [9.6, 14, 3.4]];
  B.forEach(([X0, X1, hh], i) => {
    const x0 = PX(X0), bw = PX(X1) - x0, top = base - hh * 100;
    const col = K.shade('#d2a676', (K.rnd(i, 15) - 0.5) * 0.14);
    x.fillStyle = col; x.fillRect(x0, top, bw + 2, hh * 100);
    wallDabs(x, x0, top, bw, hh * 100, col, 170 + i);
    x.fillStyle = K.shade(col, -0.18); x.fillRect(x0, top, bw, 16);
    for (let px = x0 + 10; px < x0 + bw - 20; px += 46) { x.fillStyle = col; x.fillRect(px, top - 16, 26, 16); }
    x.fillStyle = '#6a4a30'; x.fillRect(x0 + bw * 0.3, top + 22, 34, 8);
    x.fillStyle = K.rgba('#3a2a1a', 0.18); x.fillRect(x0, base - 30, bw, 30);
    for (const wx of [0.22, 0.72]) {
      const cx = x0 + bw * wx, cy = top + hh * 100 * 0.36;
      x.fillStyle = '#3a2618'; x.fillRect(cx - 18, cy - 24, 36, 40);
      x.strokeStyle = '#8a6440'; x.lineWidth = 3; for (let k = -1; k <= 1; k++) { x.beginPath(); x.moveTo(cx + k * 10, cy - 24); x.lineTo(cx + k * 10, cy + 16); x.stroke(); }
    }
  });
  // doors: the two friends' doors (open on a dark room), others shut; a step before each friend's door
  for (const [dX, open] of [[ADOOR, true], [BDOOR, true], [-11.2, false], [1.4, false], [11.6, false]]) {
    const cx = PX(dX);
    x.fillStyle = '#4a3020'; x.fillRect(cx - 64, base - 216, 128, 216);
    x.fillStyle = '#e8d8b8'; x.fillRect(cx - 70, base - 228, 140, 14);
    if (open) {
      const g = x.createLinearGradient(0, base - 200, 0, base); g.addColorStop(0, '#1a120c'); g.addColorStop(1, '#2e2016');
      x.fillStyle = g; x.fillRect(cx - 52, base - 202, 104, 202);
      x.fillStyle = '#6a4228'; x.fillRect(cx - 52, base - 202, 22, 202);
      x.fillStyle = '#b89a72'; x.fillRect(cx - 80, base - 16, 160, 16);
    } else {
      x.fillStyle = '#6a4228'; x.fillRect(cx - 52, base - 202, 104, 202);
      x.strokeStyle = K.rgba('#2a1a10', 0.5); x.lineWidth = 3; for (let k = 1; k < 4; k++) { x.beginPath(); x.moveTo(cx - 52 + k * 26, base - 202); x.lineTo(cx - 52 + k * 26, base); x.stroke(); }
    }
  }
  // a vine over the blue man's door, two water jars by the ochre man's door
  for (let i = 0; i < 90; i++) { const px = PX(ADOOR) - 120 + K.rnd(i, 401) * 240, py = base - 250 - K.rnd(i, 402) * 70; x.fillStyle = K.shade('#5a7a3a', (K.rnd(i, 403) - 0.5) * 0.3); ell(x, px, py, 14 + K.rnd(i, 404) * 10, 8 + K.rnd(i, 405) * 6, K.rnd(i, 406)); x.fill(); }
  for (const dx of [110, 160]) { const cx = PX(BDOOR) + dx; x.fillStyle = JAR; ell(x, cx, base - 40, 22, 34); x.fill(); x.fillRect(cx - 9, base - 84, 18, 14); x.fillStyle = 'rgba(0,0,0,0.15)'; ell(x, cx + 6, base - 36, 12, 26); x.fill(); }
  x.save(); x.globalCompositeOperation = 'source-atop'; x.globalAlpha = 0.12; for (let xx = 0; xx < w; xx += 512) x.drawImage(K.TEX.brush, xx, 0, 512, 512); x.restore();
  return { day: c, dusk: K.tint(c, '#4a5888', 0.5) };
}
// a palm in the square, its crown swaying
function palm(ctx, v, X, Dd, hgt, t, ph, P) {
  const q = P3(v, X, Dd), k = q[2]; if (q[0] < -4 * k || q[0] > W + 4 * k) return;
  const sw = Math.sin(t * 0.8 + ph) * 0.05, top = [q[0] + (0.25 + sw) * k, q[1] - hgt * k];
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = K.mix('#6a5038', '#4a4458', P.night); ctx.lineWidth = Math.max(2, 0.22 * k);
  ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.quadraticCurveTo(q[0] + 0.05 * k, q[1] - hgt * 0.5 * k, top[0], top[1]); ctx.stroke();
  ctx.strokeStyle = K.rgba('#2a1a10', 0.3); ctx.lineWidth = Math.max(1, 0.03 * k);
  for (let i = 1; i < 14; i++) { const u = i / 14, xx = K.lerp(q[0], top[0], u * u), yy = K.lerp(q[1], top[1], u); ctx.beginPath(); ctx.moveTo(xx - 0.1 * k, yy); ctx.lineTo(xx + 0.1 * k, yy - 0.05 * k); ctx.stroke(); }
  const col = K.mix('#5a6e3a', '#3a4a50', P.night);
  for (let i = 0; i < 12; i++) {
    const a = -Math.PI / 2 + (i / 11 - 0.5) * 3.9 + Math.sin(t * 1.1 + ph + i) * 0.05, L = (1.5 + 0.4 * ((i * 7) % 3) / 2) * k;
    const ex = top[0] + Math.cos(a) * L, ey = top[1] + Math.sin(a) * L * 0.55 + L * 0.35;
    ctx.fillStyle = K.shade(col, ((i * 5) % 3 - 1) * 0.06);
    ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.quadraticCurveTo(top[0] + Math.cos(a) * L * 0.6, top[1] + Math.sin(a) * L * 0.6 - L * 0.18, ex, ey);
    ctx.quadraticCurveTo(top[0] + Math.cos(a) * L * 0.5, top[1] + Math.sin(a) * L * 0.5 + L * 0.04, top[0], top[1] + 0.06 * k); ctx.fill();
  }
  ctx.fillStyle = '#7a4a2a'; for (let i = 0; i < 5; i++) { ell(ctx, top[0] - 0.12 * k + i * 0.06 * k, top[1] + 0.14 * k, 0.05 * k, 0.07 * k); ctx.fill(); }
  ctx.restore();
}
// the well: a stone ring, two posts, a crossbar with a pulley, the rope; `bucket` 0 (down the well) .. 1 (on the rim)
function well(ctx, v, t, P, bucket = 0, rope = 0) {
  const q = P3(v, WX, WD), k = q[2];
  ctx.save(); ctx.translate(q[0], q[1]); ctx.scale(k, k);
  const g = ctx.createLinearGradient(-0.75, 0, 0.75, 0); g.addColorStop(0, '#8a7a6a'); g.addColorStop(0.5, '#b8a690'); g.addColorStop(1, '#7a6a5a');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-0.75, -0.72); ctx.lineTo(-0.75, 0); ctx.quadraticCurveTo(0, 0.14, 0.75, 0); ctx.lineTo(0.75, -0.72); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(60,44,30,0.35)'; ctx.lineWidth = 0.012;
  for (let r = 0; r < 4; r++) for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.roundRect(-0.74 + i * 0.25 + (r % 2) * 0.12, -0.7 + r * 0.17, 0.23, 0.15, 0.03); ctx.stroke(); }
  ctx.fillStyle = '#c8b8a0'; ell(ctx, 0, -0.72, 0.75, 0.16); ctx.fill();
  ctx.fillStyle = '#1e1812'; ell(ctx, 0, -0.71, 0.6, 0.11); ctx.fill();
  ctx.strokeStyle = '#5a3e26'; ctx.lineCap = 'round'; ctx.lineWidth = 0.08;
  ctx.beginPath(); ctx.moveTo(-0.62, -0.7); ctx.lineTo(-0.62, -2.0); ctx.moveTo(0.62, -0.7); ctx.lineTo(0.62, -2.0); ctx.stroke();
  ctx.lineWidth = 0.07; ctx.beginPath(); ctx.moveTo(-0.72, -1.98); ctx.lineTo(0.72, -1.98); ctx.stroke();
  ctx.fillStyle = '#3a2a1a'; ell(ctx, 0, -1.9, 0.09, 0.09, rope); ctx.fill(); ctx.strokeStyle = '#a08060'; ctx.lineWidth = 0.02; ctx.beginPath(); ctx.moveTo(0, -1.98); ctx.lineTo(0.07 * Math.cos(rope * 6), -1.9 + 0.07 * Math.sin(rope * 6)); ctx.stroke();
  const by = K.lerp(-0.6, -0.98, bucket);
  ctx.strokeStyle = '#8a6a44'; ctx.lineWidth = 0.018; ctx.beginPath(); ctx.moveTo(-0.08, -1.84); ctx.lineTo(-0.08, by - 0.2); ctx.stroke();
  if (bucket > 0.02) { ctx.fillStyle = '#6a4a30'; poly(ctx, [[-0.22, by - 0.2], [0.06, by - 0.2], [0.03, by], [-0.19, by]]); ctx.fill(); ctx.fillStyle = '#4a3020'; ell(ctx, -0.08, by - 0.2, 0.14, 0.03); ctx.fill(); }
  ctx.restore();
  return { rope: [q[0] + 0.1 * k, q[1] - 1.75 * k], bucket: [q[0] - 0.08 * k, q[1] + (by - 0.1) * k], k };
}
// the shade: four poles, a roof of palm fronds; the mat, the plate of dates, two cups and the jug under it
function shadeBack(ctx, v, t, P) {
  for (const X of [SH.x0, SH.x1]) { const a = P3(v, X, SH.db, 0), b = P3(v, X, SH.db, SH.up); ctx.strokeStyle = '#6a5038'; ctx.lineWidth = Math.max(2, 0.09 * a[2]); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  const m = [P3(v, SH.x0 + 0.25, SH.df + 0.3), P3(v, SH.x1 - 0.25, SH.df + 0.3), P3(v, SH.x1 - 0.25, SH.db - 0.3), P3(v, SH.x0 + 0.25, SH.db - 0.3)];
  ctx.fillStyle = K.mix('#c8a868', '#8a8494', P.night); poly(ctx, m); ctx.fill();
  ctx.strokeStyle = K.rgba('#7a5a30', 0.35); ctx.lineWidth = 1.2;
  for (let i = 1; i < 12; i++) { const u = i / 12, a = [K.lerp(m[0][0], m[1][0], u), K.lerp(m[0][1], m[1][1], u)], b = [K.lerp(m[3][0], m[2][0], u), K.lerp(m[3][1], m[2][1], u)]; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  ctx.strokeStyle = K.rgba('#8a3a2a', 0.5); ctx.lineWidth = Math.max(1.5, 0.03 * m[0][2] / 1); ctx.beginPath(); ctx.moveTo(K.lerp(m[0][0], m[3][0], 0.15), K.lerp(m[0][1], m[3][1], 0.15)); ctx.lineTo(K.lerp(m[1][0], m[2][0], 0.15), K.lerp(m[1][1], m[2][1], 0.15)); ctx.stroke();
  // the dappled shade of the fronds moving on the mat
  ctx.save(); poly(ctx, m); ctx.clip();
  for (let i = 0; i < 26; i++) { const X = K.lerp(SH.x0, SH.x1, K.rnd(i, 501)) + 0.12 * Math.sin(t * 0.9 + i), Dd = K.lerp(SH.df, SH.db, K.rnd(i, 502)), q = P3(v, X, Dd); ctx.fillStyle = 'rgba(40,24,10,0.13)'; ell(ctx, q[0], q[1], 0.25 * q[2], 0.06 * q[2], 0.2); ctx.fill(); }
  ctx.restore();
}
function plateAndCups(ctx, v, t, P, o = {}) {
  const q = P3(v, PLATE[0], PLATE[1]), k = q[2];
  if (!o.inHand) {
    ctx.fillStyle = '#8a6a44'; ell(ctx, q[0], q[1], 0.22 * k, 0.06 * k); ctx.fill(); ctx.fillStyle = '#a8865a'; ell(ctx, q[0], q[1] - 0.01 * k, 0.18 * k, 0.045 * k); ctx.fill();
    for (let i = 0; i < 11; i++) { if (o.eaten && i === 3) continue; ctx.fillStyle = K.shade('#6a3418', (K.rnd(i, 511) - 0.5) * 0.3); ell(ctx, q[0] + (K.rnd(i, 512) - 0.5) * 0.26 * k, q[1] - 0.025 * k - K.rnd(i, 513) * 0.03 * k, 0.03 * k, 0.017 * k, K.rnd(i, 514)); ctx.fill(); }
  }
  for (const [dx, dd, tip] of [[-0.38, 0.1, 0], [0.34, 0.05, o.tipped ? 1 : 0]]) {
    const c = P3(v, PLATE[0] + dx, PLATE[1] + dd), kk = c[2];
    ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate(tip * 1.3);
    ctx.fillStyle = '#9a6a44'; poly(ctx, [[-0.04 * kk, -0.07 * kk], [0.04 * kk, -0.07 * kk], [0.03 * kk, 0], [-0.03 * kk, 0]]); ctx.fill(); ctx.fillStyle = '#5a3a22'; ell(ctx, 0, -0.07 * kk, 0.04 * kk, 0.01 * kk); ctx.fill();
    ctx.restore();
  }
  if (!o.jugInHand) { const j = P3(v, PLATE[0] + 0.05, PLATE[1] + 0.32), kj = j[2]; ctx.fillStyle = JAR; ell(ctx, j[0], j[1] - 0.09 * kj, 0.07 * kj, 0.09 * kj); ctx.fill(); ctx.fillRect(j[0] - 0.025 * kj, j[1] - 0.22 * kj, 0.05 * kj, 0.05 * kj); }
}
function shadeFront(ctx, v, t, P) {
  for (const X of [SH.x0, SH.x1]) { const a = P3(v, X, SH.df, 0), b = P3(v, X, SH.df, SH.up); ctx.strokeStyle = '#6a5038'; ctx.lineWidth = Math.max(2, 0.09 * a[2]); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  const r = [P3(v, SH.x0 - 0.2, SH.df - 0.15, SH.up), P3(v, SH.x1 + 0.2, SH.df - 0.15, SH.up), P3(v, SH.x1 + 0.2, SH.db + 0.15, SH.up), P3(v, SH.x0 - 0.2, SH.db + 0.15, SH.up)];
  ctx.fillStyle = K.mix('#7a6a40', '#4a4a58', P.night); poly(ctx, r); ctx.fill();
  ctx.strokeStyle = K.rgba('#3a3018', 0.4); ctx.lineWidth = 1.5;
  for (let i = 1; i < 16; i++) { const u = i / 16; ctx.beginPath(); ctx.moveTo(K.lerp(r[0][0], r[1][0], u), K.lerp(r[0][1], r[1][1], u)); ctx.lineTo(K.lerp(r[3][0], r[2][0], u), K.lerp(r[3][1], r[2][1], u)); ctx.stroke(); }
  // the frond fringe hanging from the front edge, stirring in the wind
  ctx.strokeStyle = K.mix('#8a7a48', '#4a4a58', P.night); ctx.lineCap = 'round'; ctx.lineWidth = Math.max(1.5, 0.025 * r[0][2]);
  for (let i = 0; i <= 30; i++) { const u = i / 30, x0 = K.lerp(r[0][0], r[1][0], u), y0 = K.lerp(r[0][1], r[1][1], u), L = (0.18 + 0.1 * K.rnd(i, 521)) * r[0][2], sw = Math.sin(t * 2 + i * 0.7) * 0.06 * r[0][2];
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(x0 + sw * 0.5, y0 + L * 0.5, x0 + sw, y0 + L); ctx.stroke(); }
}
function villageSet(ctx, v, t, P, objs, o = {}) {
  sky(ctx, v, t, P);
  backdrop(ctx, v, A.hills, 260, 10, -130, P, { tile: true });
  K.haze(ctx, v.hz - 20, 70, P.haze, P.hazeA * 0.8);
  backdrop(ctx, v, A.palms, DV + 6, 100, -14, P);
  ground(ctx, v, P, { col: K.mix('#d8b688', '#8e8a98', P.night * 1.8), colD: K.mix('#b8946a', '#6a6878', P.night * 1.8) });
  backdrop(ctx, v, P.night > 0.2 ? A.villD : A.vill, DV, 100, LX0, P, { sink: 0 });
  const list = objs.slice();
  for (const [X, Dd, hh, ph] of [[4.6, 11.0, 6.2, 0], [-9.2, 11.4, 6.8, 1.7], [10.8, 11.2, 5.6, 3.1], [-12.5, 10.6, 6.0, 4.2]]) if (Dd > v.camD + 1.5) list.push({ D: Dd, f: () => palm(ctx, v, X, Dd, hh, t, ph, P) });
  if (o.shade !== false) {
    list.push({ D: SH.db, f: () => shadeBack(ctx, v, t, P) });
    if (o.plate !== false) list.push({ D: PLATE[1] - 0.12, f: () => plateAndCups(ctx, v, t, P, o.plateO || {}) });
    list.push({ D: SH.df - 0.01, f: () => shadeFront(ctx, v, t, P) });
  }
  if (o.well !== false) list.push({ D: WD, f: () => well(ctx, v, t, P, o.bucket ?? 0, o.rope ?? 0) });
  sortDraw(list);
  finish(ctx, v, t, P, []);
}
// drawn props held by a figure
function jarAt(ctx, p, k, rot = 0) { ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(rot); ctx.fillStyle = JAR; ell(ctx, 0, 0, 0.12 * k, 0.16 * k); ctx.fill(); ctx.fillRect(-0.045 * k, -0.24 * k, 0.09 * k, 0.09 * k); ctx.fillStyle = 'rgba(0,0,0,0.15)'; ell(ctx, 0.04 * k, 0.02 * k, 0.06 * k, 0.12 * k); ctx.fill(); ctx.restore(); }
function broomAt(ctx, h, k, ang) {
  const e = [h[0] + Math.sin(ang) * 0.75 * k, h[1] + Math.cos(ang) * 0.75 * k];
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#7a5a34'; ctx.lineWidth = Math.max(1.5, 0.03 * k); ctx.beginPath(); ctx.moveTo(h[0] - Math.sin(ang) * 0.2 * k, h[1] - Math.cos(ang) * 0.2 * k); ctx.lineTo(e[0], e[1]); ctx.stroke();
  ctx.strokeStyle = '#a8905a'; ctx.lineWidth = Math.max(1, 0.012 * k);
  for (let i = -4; i <= 4; i++) { ctx.beginPath(); ctx.moveTo(e[0], e[1]); ctx.lineTo(e[0] + Math.sin(ang) * 0.25 * k + i * 0.035 * k, e[1] + Math.cos(ang) * 0.22 * k); ctx.stroke(); }
  ctx.restore();
}
// whisper / listen / point helpers on a pose's near hand (local units)
const nearHand = (base, wh, pt, ear = 0) => mixP(mixP(mixP(base, WHISPER, wh), POINT, pt), EAR, ear);

// ------------------------------------------------------------------ setup
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H);
  [A.clouds, A.cloudsN] = paintClouds();
  const vl = paintVillage(); A.vill = vl.day; A.villD = vl.dusk;
  A.palms = paintPalms();
  A.hills = paintRocky(23, 2600, 420, 160, 110, '#a88a7a', '#d8b89a', '#7a6058');
  A.stones = []; for (let i = 0; i < 140; i++) A.stones.push([(K.rnd(i, 71) - 0.5) * 80, 2 + K.rnd(i, 72) * 88, 0.05 + Math.pow(K.rnd(i, 73), 3) * 0.3, K.rnd(i, 74) - 0.5]);
}

// ------------------------------------------------------------------ shots
const CAP = [W / 2, 440];
const SEAT = 0;
// the keeper pulling the rope, hand over hand (phase ph), or a given pose
function keeperPull(t, ph = 0, amp = 1) {
  const s = Math.sin(t * 5.2 + ph), c = Math.cos(t * 5.2 + ph);
  return K.standPose({ lean: 0.08, hands: [[0.24 + 0.02 * c * amp, -0.86 + 0.14 * s * amp], [0.26 - 0.02 * c * amp, -0.72 - 0.14 * s * amp]], headTilt: 0.08 + breathe(t) });
}
// 0 cover: at the ochre man's door the man in plum whispers at his ear
function doorB(ctx, v, t, P, B, Tm, extra = []) {
  const objs = [...extra];
  if (B) objs.push({ D: B.D, f: () => { man(ctx, v, B, P); if (B.post) B.post(B); } });
  if (Tm) objs.push({ D: Tm.D, f: () => man(ctx, v, Tm, P) });
  villageSet(ctx, v, t, P, objs, { shade: false });
}
function S0(ctx, t) {
  const P = todAt(1.0), v = view({ F: 1000, hz: 1000, hc: 1.5, camX: 6.75 + 0.03 * t, camD: DV - 4.0 + 0.04 * t });
  const B = { X: 7.25, D: DV - 0.8, facing: -1, look: LK.B, pose: K.standPose({ lean: -0.04, hands: REST, headTilt: 0.06 + breathe(t) }) };
  const Tm = { X: 6.55, D: DV - 0.95, facing: 1, look: LK.T, pose: K.standPose({ lean: 0.2, hands: [[0.05, -0.52], WHISPER], headTilt: 0.12 + breathe(t, 2) }) };
  doorB(ctx, v, t, P, B, Tm);
}
// 1 hook: the camera comes down the palms to the shade: two friends share dates and water and laugh; the keeper at the well;
//   the man in plum leans on the shade's back pole, watching
function S1(ctx, t) {
  const P = todAt(t), u = K.ease.inOutSine(K.prog(t, 1.0, 4.6));
  const v = view({ F: 1000, hz: K.lerp(1460, 1110, u), hc: K.lerp(4.6, 1.25, u), camX: K.lerp(-0.6, -2.95, u) + 0.12 * K.prog(t, 4.6, 7.8), camD: K.lerp(-1.5, 5.0, u) + 0.2 * K.prog(t, 4.6, 7.8) });
  const offer = pulse(t, 1.5, 1.9, 2.5, 2.9), take = pulse(t, 2.0, 2.35, 2.45, 2.75), eat = pulse(t, 2.7, 2.95, 3.0, 3.25);
  const pour = pulse(t, 3.2, 3.5, 3.9, 4.2), laugh = pulse(t, 4.3, 4.6, 5.3, 5.6), thank = pulse(t, 5.9, 6.2, 6.9, 7.2);
  const shake = laugh * 0.035 * Math.sin(t * 15);
  const Am = { X: -4.0, D: 8.55, facing: 1, look: LK.A };
  let af = mixP([0.17, -0.17], [0.3, -0.27], offer), an = mixP([0.19, -0.16], [0.32, -0.26], offer); an = mixP(an, [0.3, -0.3], pour); an = mixP(an, [0.07, -0.3], thank);
  Am.pose = K.sitPose({ lean: -0.08 * laugh, hands: [af, an], headTilt: 0.1 - 0.12 * laugh + shake + breathe(t) });
  const Bm = { X: -3.05, D: 8.55, facing: -1, look: LK.B };
  let bn = mixP([0.19, -0.16], [0.3, -0.24], take); bn = mixP(bn, [0.13, -0.5], eat); bn = mixP(bn, [0.32, -0.36], pour);
  Bm.pose = K.sitPose({ lean: -0.08 * laugh, hands: [[0.17, -0.17], bn], headTilt: 0.1 - 0.12 * laugh - shake + 0.05 * thank + breathe(t, 1) });
  const Tm = { X: -1.75, D: 9.75, facing: -1, look: LK.T, pose: K.standPose({ lean: -0.05, hands: FOLD, headTilt: 0.06 + breathe(t, 3) }) };
  const Km = { X: 1.85, D: 7.75, facing: -1, look: LK.K, pose: keeperPull(t) };
  const objs = [
    { D: Am.D, f: () => { man(ctx, v, Am, P); if (offer > 0.05) { const a = handOf(Am, 0), b = handOf(Am, 1), k = Am.s / 1.75, c = mixP(a, b, 0.5); ctx.fillStyle = '#8a6a44'; ell(ctx, c[0], c[1], 0.2 * k, 0.05 * k); ctx.fill(); for (let i = 0; i < 8; i++) { ctx.fillStyle = '#6a3418'; ell(ctx, c[0] + (K.rnd(i, 512) - 0.5) * 0.24 * k, c[1] - 0.025 * k, 0.03 * k, 0.017 * k); ctx.fill(); } }
      if (pour > 0.05) { const h = handOf(Am, 1), k = Am.s / 1.75; ctx.fillStyle = '#9a6a44'; poly(ctx, [[h[0] - 0.04 * k, h[1] - 0.08 * k], [h[0] + 0.04 * k, h[1] - 0.08 * k], [h[0] + 0.03 * k, h[1]], [h[0] - 0.03 * k, h[1]]]); ctx.fill(); } } },
    { D: Bm.D, f: () => { man(ctx, v, Bm, P); const k = Bm.s / 1.75, h = handOf(Bm, 1);
      if (pour > 0.05) { ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(Bm.facing * -0.9 * pour); ctx.fillStyle = JAR; ell(ctx, 0, 0, 0.07 * k, 0.09 * k); ctx.fill(); ctx.fillRect(-0.025 * k, -0.13 * k, 0.05 * k, 0.05 * k); ctx.restore();
        if (pour > 0.7) { const ah = handOf(Am, 1); ctx.strokeStyle = 'rgba(216,232,240,0.75)'; ctx.lineWidth = Math.max(1, 0.012 * k); ctx.beginPath(); ctx.moveTo(h[0] - 0.08 * k, h[1] - 0.06 * k); ctx.quadraticCurveTo(ah[0] + 0.02 * k, h[1], ah[0], ah[1] - 0.08 * k); ctx.stroke(); } }
      if (take > 0.5 || eat > 0.05) { ctx.fillStyle = '#6a3418'; ell(ctx, h[0], h[1] - 0.02 * k, 0.03 * k, 0.017 * k); ctx.fill(); } } },
    { D: Tm.D, f: () => man(ctx, v, Tm, P) },
    { D: Km.D, f: () => man(ctx, v, Km, P) },
  ];
  villageSet(ctx, v, t, P, objs, { plateO: { inHand: offer > 0.05, jugInHand: pour > 0.05, eaten: t > 2.4 }, bucket: 0.5 + 0.5 * Math.sin(t * 0.7), rope: t * 1.3 });
  flock(ctx, t, 1.4, 520, 1, 6);
}
// 2 at the well: the blue man talks with the keeper; the man in plum listens behind the shade pole, then hurries off
function S2(ctx, t) {
  const P = todAt(t), v = view({ F: 1000, hz: 1030, hc: 1.5, camX: kf(t, [[7.6, -0.4], [9.4, 0.2], [13.6, 0.5]]), camD: kf(t, [[7.6, 3.2], [9.4, 3.9], [13.6, 4.2]]) });
  const Am = { D: 7.25, facing: 1, look: LK.A };
  if (t < 9.0) { const u = io(t, 7.6, 9.0); Am.X = K.lerp(-2.4, 0.1, u); Am.pose = walkP(Am.X + 3); }
  else if (t < 11.6) {
    Am.X = 0.1;
    const o1 = pulse(t, 9.1, 9.4, 9.7, 10.0), sh = pulse(t, 10.0, 10.25, 10.45, 10.7), nd = pulse(t, 10.8, 11.0, 11.1, 11.3);
    Am.pose = K.standPose({ hands: [mixP(REST[0], [0.2, -0.56], sh), mixP(mixP(REST[1], OPENP, o1), [0.26, -0.56], sh)], headTilt: 0.04 + 0.06 * nd - 0.03 * sh + breathe(t) });
  } else { Am.facing = -1; Am.X = 0.1 - (t - 11.6) * 1.05; Am.pose = walkP((t - 11.6) * 1.05); }
  const Km = { X: 1.95, D: 7.6, facing: -1, look: LK.K };
  if (t < 9.0) Km.pose = keeperPull(t);
  else if (t < 11.8) {
    const nd = pulse(t, 9.5, 9.7, 9.8, 10.0) + pulse(t, 10.3, 10.5, 10.6, 10.8), ch = pulse(t, 10.9, 11.15, 11.5, 11.8);
    Km.pose = K.standPose({ hands: [REST[0], mixP(REST[1], CHEST, ch)], headTilt: 0.05 + 0.08 * nd + 0.04 * ch + breathe(t, 2) });
  } else Km.pose = keeperPull(t, 0, io(t, 11.8, 12.3));
  const Tm = { X: -0.95, D: 8.75, facing: 1, look: LK.T };
  if (t < 12.3) {
    const ear = io(t, 9.1, 9.5) * (1 - io(t, 11.5, 11.8)), lean = 0.04 + 0.16 * ear;
    Tm.facing = t > 11.85 && t < 12.15 ? -1 : 1;
    Tm.pose = K.standPose({ lean, hands: [mixP(FOLD[0], REST[0], ear), mixP(FOLD[1], EAR, ear)], headTilt: 0.08 + 0.06 * ear + breathe(t, 3) });
  } else { const d = (t - 12.3) * 1.6; Tm.X = -0.95 + d; Tm.D = 8.75 + 0.3 * io(t, 12.3, 13.6); Tm.pose = walkP(d, { lean: 0.12, stride: 0.85 }); }
  const objs = [{ D: Am.D, f: () => man(ctx, v, Am, P) }, { D: Km.D, f: () => man(ctx, v, Km, P) }, { D: Tm.D, f: () => man(ctx, v, Tm, P) }];
  villageSet(ctx, v, t, P, objs, { plateO: { eaten: true }, bucket: t < 9.0 ? io(t, 7.6, 9.0) : t < 11.8 ? 1 : 1 - io(t, 11.8, 13.0), rope: t < 9 ? t * 1.6 : t > 11.8 ? -t * 1.6 : 0 });
}
// 3 the ochre man's doorway: the whisper; he stops, steps back, folds his arms
function S3(ctx, t) {
  const P = todAt(t), v = view({ F: 1000, hz: 1010, hc: 1.5, camX: kf(t, [[13.6, 5.9], [15.4, 6.55], [19.6, 6.7]]), camD: kf(t, [[13.6, DV - 5.2], [15.4, DV - 4.6], [19.6, DV - 4.4]]) });
  const B = { X: 7.3, D: DV - 0.85, facing: -1, look: LK.B };
  const work = 1 - io(t, 15.1, 15.5), back = io(t, 17.0, 17.5), fold = io(t, 17.3, 17.8), stare = io(t, 17.9, 18.4);
  const wv = Math.sin(t * 4.0);
  B.X = 7.3 + 0.28 * back;
  B.pose = K.standPose({ lean: 0.32 * work - 0.05 * back, hands: [mixP(mixP(REST[0], [0.28 + 0.04 * wv, -0.32], work), FOLD[0], fold), mixP(mixP(REST[1], [0.32 - 0.04 * wv, -0.3], work), FOLD[1], fold)],
    headTilt: 0.12 * work + 0.1 * pulse(t, 15.4, 15.7, 16.6, 17.0) - 0.05 * stare + breathe(t) });
  const Tm = { X: 6.5, D: DV - 1.0, facing: 1, look: LK.T };
  if (t < 14.9) { const d = (t - 13.6) * 1.5; Tm.X = 6.5 - (14.9 - t) * 1.5; Tm.pose = walkP(d, { lean: 0.12, stride: 0.85 }); }
  else if (t < 18.4) {
    Tm.facing = (t > 14.95 && t < 15.25) || (t > 16.4 && t < 17.2) ? -1 : 1;
    const wh = pulse(t, 15.3, 15.55, 16.2, 16.4), pt = pulse(t, 16.45, 16.65, 17.0, 17.2), nod = pulse(t, 17.4, 17.6, 17.7, 17.9);
    Tm.pose = K.standPose({ lean: 0.22 * wh + 0.05 * pt, hands: [mixP(REST[0], [0.05, -0.52], wh), nearHand(REST[1], wh, pt)], headTilt: 0.1 + 0.06 * wh + 0.08 * nod + breathe(t, 2) });
  } else { const d = (t - 18.4) * 1.3; Tm.facing = -1; Tm.X = 6.5 - d; Tm.pose = walkP(d, { lean: 0.08 }); }
  const sack = { D: DV - 0.7, f: () => { const q = P3(v, 7.95, DV - 0.7), k = q[2]; ctx.fillStyle = '#c8b088'; poly(ctx, [[q[0] - 0.2 * k, q[1]], [q[0] + 0.2 * k, q[1]], [q[0] + 0.17 * k, q[1] - 0.55 * k], [q[0] - 0.17 * k, q[1] - 0.55 * k]]); ctx.fill(); ctx.fillStyle = '#6a3418'; ell(ctx, q[0], q[1] - 0.55 * k, 0.17 * k, 0.05 * k); ctx.fill();
    const b = P3(v, 6.85, DV - 0.55), kb = b[2]; ctx.fillStyle = '#a8864a'; poly(ctx, [[b[0] - 0.22 * kb, b[1] - 0.25 * kb], [b[0] + 0.22 * kb, b[1] - 0.25 * kb], [b[0] + 0.16 * kb, b[1]], [b[0] - 0.16 * kb, b[1]]]); ctx.fill();
    for (let i = 0; i < 9; i++) { ctx.fillStyle = '#6a3418'; ell(ctx, b[0] + (K.rnd(i, 531) - 0.5) * 0.36 * kb, b[1] - 0.26 * kb - K.rnd(i, 532) * 0.04 * kb, 0.03 * kb, 0.018 * kb); ctx.fill(); } } };
  doorB(ctx, v, t, P, B, Tm, [sack]);
}
// 4 the blue man's doorway: he sweeps; the whisper the other way; a dismissive flick, he turns his back
function S4(ctx, t) {
  const P = todAt(t), v = view({ F: 1000, hz: 1010, hc: 1.5, camX: kf(t, [[19.6, -5.6], [21.3, -6.15], [25.0, -6.3]]), camD: kf(t, [[19.6, DV - 5.2], [21.3, DV - 4.6], [25.0, DV - 4.4]]) });
  const Am = { X: -6.85, D: DV - 0.85, facing: 1, look: LK.A };
  const sweep = 1 - io(t, 21.0, 21.4), sw = Math.sin(t * 6.3), back = io(t, 23.0, 23.4), flick = pulse(t, 23.15, 23.3, 23.45, 23.7);
  Am.X = -6.85 - 0.22 * back; Am.facing = t > 23.75 ? -1 : 1;
  Am.pose = K.standPose({ lean: 0.3 * sweep - 0.04 * back, hands: [mixP([0.06, -0.62], [0.12, -0.6], 1 - sweep), mixP(mixP([0.2 + 0.05 * sw, -0.4], [0.1, -0.5], 1 - sweep), [0.34, -0.36], flick)],
    headTilt: 0.14 * sweep + 0.08 * pulse(t, 21.4, 21.7, 22.4, 22.8) + breathe(t) });
  Am.broomAng = K.lerp(0.25 + 0.15 * sw, 0.05, 1 - sweep);
  const Tm = { X: -5.95, D: DV - 1.0, facing: -1, look: LK.T };
  if (t < 20.9) { Tm.X = -5.95 + (20.9 - t) * 1.5; Tm.pose = walkP((t - 19.6) * 1.5, { lean: 0.12, stride: 0.85 }); }
  else if (t < 24.0) {
    Tm.facing = (t > 20.95 && t < 21.2) || (t > 22.5 && t < 23.1) ? 1 : -1;
    const wh = pulse(t, 21.3, 21.55, 22.2, 22.45), pt = pulse(t, 22.55, 22.75, 22.95, 23.1);
    Tm.pose = K.standPose({ lean: 0.22 * wh, hands: [mixP(REST[0], [0.05, -0.52], wh), nearHand(REST[1], wh, pt)], headTilt: 0.1 + 0.06 * wh + 0.06 * pulse(t, 23.3, 23.5, 23.6, 23.8) + breathe(t, 2) });
  } else { const d = (t - 24.0) * 1.3; Tm.facing = 1; Tm.X = -5.95 + d; Tm.pose = walkP(d, { lean: 0.08 }); }
  const objs = [
    { D: Am.D, f: () => { man(ctx, v, Am, P); const k = Am.s / 1.75; broomAt(ctx, handOf(Am, sweep > 0.5 ? 1 : 0), k, Am.facing * Am.broomAng); } },
    { D: Tm.D, f: () => man(ctx, v, Tm, P) },
  ];
  villageSet(ctx, v, t, P, objs, { shade: false });
}
// 5 the square: the two friends meet and pass without a greeting; the man in plum watches; the keeper stops his rope
function S5(ctx, t) {
  const P = todAt(t), v = view({ F: 1000, hz: 1040, hc: 1.6, camX: kf(t, [[25.0, -0.4], [28.0, -0.75], [31.4, -0.6]]), camD: kf(t, [[25.0, 1.7], [28.0, 2.4], [31.4, 2.6]]) });
  const Am = { D: 6.3, facing: 1, look: LK.A }, Bm = { D: 6.9, facing: -1, look: LK.B };
  if (t < 27.4) { Am.X = -1.7 - (27.4 - t) * 1.05; Am.pose = walkP(t * 1.05); }
  else if (t < 28.3) { Am.X = -1.7; Am.pose = K.standPose({ hands: REST, headTilt: 0.02 - 0.05 * pulse(t, 27.4, 27.6, 27.9, 28.2) + breathe(t) }); }
  else { const d = (t - 28.3) * 1.0; Am.X = -1.7 + d; Am.pose = walkP(28.3 + d, { lean: 0.08 }); Am.pose.headTilt = 0.16; }
  if (t < 27.4) { Bm.X = -0.5 + (27.4 - t) * 1.0; Bm.pose = walkP(t * 1.0); }
  else if (t < 28.8) { Bm.X = -0.5; Bm.facing = t > 27.85 && t < 28.5 ? 1 : -1; Bm.pose = K.standPose({ hands: t > 27.85 ? FOLD : REST, headTilt: 0.04 - 0.05 * pulse(t, 27.4, 27.6, 27.8, 27.9) + breathe(t, 1) }); }
  else { const d = (t - 28.8) * 0.95; Bm.X = -0.5 - d; Bm.pose = walkP(28.8 + d, { lean: 0.08 }); Bm.pose.headTilt = 0.16; }
  const Tm = { X: -2.3, D: 8.95, facing: 1, look: LK.T, pose: K.standPose({ hands: FOLD, headTilt: 0.02 - 0.04 * io(t, 27.6, 28.2) + breathe(t, 3) }) };
  const stop = io(t, 27.0, 27.6);
  const Km = { X: 2.2, D: 7.75, facing: -1, look: LK.K, pose: t < 27.0 ? keeperPull(t) : K.standPose({ hands: [[0.2, -0.72], [0.22, -0.7]], headTilt: 0.06 - 0.04 * stop + breathe(t, 2) }) };
  const objs = [{ D: Am.D, f: () => man(ctx, v, Am, P) }, { D: Bm.D, f: () => man(ctx, v, Bm, P) }, { D: Tm.D, f: () => man(ctx, v, Tm, P) }, { D: Km.D, f: () => man(ctx, v, Km, P) }];
  villageSet(ctx, v, t, P, objs, { plateO: { eaten: true }, bucket: t < 27 ? 0.3 + 0.3 * Math.sin(t) : 0.55, rope: t < 27 ? t * 1.6 : 0 });
}
// 6 NEUTRAL: the mat under the shade, the plate of dates left, the two cups; the frond shadows; a dove comes down
function S6(ctx, t) {
  const P = todAt(t), v = view({ F: 1000, hz: 990, hc: 0.85, camX: kf(t, [[31.4, -3.25], [38.4, -3.45]]), camD: kf(t, [[31.4, 5.85], [38.4, 6.2]]) });
  const objs = [{ D: PLATE[1] - 0.3, f: () => {
    // the dove glides down (32.3-32.9), walks, pecks at a date, and flies off (37.0)
    let X, Dd = PLATE[1] - 0.05, y = 0, f = -1, s = 1;
    if (t < 32.9) { const u = io(t, 32.2, 32.9); X = K.lerp(-2.4, -3.2, u); y = K.lerp(1.6, 0, K.ease.outCubic(u)); }
    else if (t < 37.0) X = -3.2 - 0.2 * io(t, 33.2, 34.0);
    else { const u = K.prog(t, 37.0, 37.8); X = -3.4 - 1.2 * u; y = 1.8 * u * u; f = -1; }
    if (t > 32.2) { const q = P3(v, X, Dd, y), k = q[2]; if (y > 0.02) { const fl = Math.sin(t * 22); ctx.save(); ctx.fillStyle = '#8e8ea4'; ctx.translate(q[0], q[1]); ctx.scale(f, 1); ell(ctx, 0, -0.1 * k, 0.12 * k, 0.06 * k); ctx.fill(); ctx.fillStyle = '#7a7a92'; poly(ctx, [[-0.02 * k, -0.12 * k], [0.08 * k, -0.12 * k], [0.02 * k, (-0.12 - 0.18 * fl) * k]]); ctx.fill(); ctx.restore(); }
      else dove(ctx, q[0], q[1], 0.3 * k, f, t, 0.4); }
  } }];
  villageSet(ctx, v, t, P, objs, { plateO: { eaten: true, tipped: true }, bucket: 0, rope: 0 });
}
// 7 golden hour at the well: the ochre man fills his jar; asks with an open palm; the keeper declines, a hand on his chest
function S7(ctx, t) {
  const P = todAt(t), v = view({ F: 1000, hz: 1020, hc: 1.45, camX: kf(t, [[38.4, 0.3], [40.2, 0.9], [45.4, 0.95]]), camD: kf(t, [[38.4, 3.5], [40.2, 4.1], [45.4, 4.3]]) });
  const Km = { X: 1.8, D: 7.55, facing: -1, look: LK.K };
  const pull = t > 38.9 && t < 40.0, pourK = pulse(t, 40.1, 40.35, 40.8, 41.1), calm = pulse(t, 42.05, 42.3, 42.65, 42.9), ch = pulse(t, 42.85, 43.15, 43.9, 44.3), shake = pulse(t, 42.05, 42.25, 42.75, 42.95) * 0.05 * Math.sin(t * 16);
  if (pull) Km.pose = keeperPull(t);
  else Km.pose = K.standPose({ lean: 0.1 * pourK, hands: [mixP(REST[0], [0.3, -0.62], pourK), mixP(mixP(mixP(REST[1], [0.32, -0.64], pourK), [0.27, -0.74], calm), CHEST, ch)], headTilt: 0.06 + 0.06 * pourK + shake + 0.05 * ch + breathe(t, 2) });
  const Bm = { D: 7.4, facing: 1, look: LK.B };
  const hold = io(t, 39.6, 40.0) * (1 - io(t, 40.95, 41.2)), ask = pulse(t, 41.25, 41.5, 41.75, 41.95), palmU = pulse(t, 41.95, 42.15, 42.7, 42.95), nod = pulse(t, 43.4, 43.6, 43.7, 43.9), chB = pulse(t, 43.6, 43.85, 44.0, 44.25), lift = io(t, 44.0, 44.4);
  if (t < 39.6) { Bm.X = 0.25 - (39.6 - t) * 1.05; Bm.pose = walkP(t * 1.05); Bm.pose.hands[1] = [0.03, -0.86]; Bm.carry = true; }
  else if (t < 44.4) {
    Bm.X = 0.25;
    let hn = mixP(mixP([0.03, -0.86], [0.26, -0.47], hold), REST[1], io(t, 40.95, 41.2)); hn = mixP(hn, POINT, ask); hn = mixP(hn, OPENP, palmU); hn = mixP(hn, CHEST, chB); hn = mixP(hn, [0.03, -0.86], lift);
    Bm.facing = t > 41.2 && t < 41.98 ? -1 : 1;
    Bm.pose = K.standPose({ hands: [mixP(REST[0], [0.24, -0.48], hold), hn], headTilt: 0.05 + 0.08 * nod + breathe(t, 1) });
    Bm.carry = t < 39.75 || lift > 0.5; Bm.hold = hold > 0.5 && !Bm.carry;
  } else { const d = (t - 44.4) * 1.05; Bm.facing = -1; Bm.X = 0.25 - d; Bm.pose = walkP(d); Bm.pose.hands[1] = [0.03, -0.86]; Bm.carry = true; }
  const objs = [
    { D: Km.D, f: () => { man(ctx, v, Km, P); if (pourK > 0.05) { const a = handOf(Km, 0), b = handOf(Km, 1), c = mixP(a, b, 0.5), k = Km.s / 1.75; ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate(Km.facing * 0.8 * pourK); ctx.fillStyle = '#6a4a30'; poly(ctx, [[-0.12 * k, -0.18 * k], [0.12 * k, -0.18 * k], [0.09 * k, 0], [-0.09 * k, 0]]); ctx.fill(); ctx.restore(); } } },
    { D: Bm.D, f: () => {
      man(ctx, v, Bm, P); const k = Bm.s / 1.75;
      if (Bm.carry) { const h = handOf(Bm, 1); jarAt(ctx, [h[0] - Bm.facing * 0.04 * k, h[1] + 0.02 * k], k, -0.3 * Bm.facing); }
      else if (Bm.hold) { const a = handOf(Bm, 0), b = handOf(Bm, 1); jarAt(ctx, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 0.06 * k], k); if (pourK > 0.6) { const kh = mixP(handOf(Km, 0), handOf(Km, 1), 0.5); ctx.strokeStyle = 'rgba(216,232,240,0.8)'; ctx.lineWidth = Math.max(1.5, 0.02 * k); ctx.beginPath(); ctx.moveTo(kh[0] - 0.12 * k, kh[1] - 0.14 * k); ctx.quadraticCurveTo((a[0] + b[0]) / 2, kh[1] - 0.12 * k, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 0.16 * k); ctx.stroke(); } }
      else { const q = P3(v, 0.25 + 0.42, Bm.D - 0.05); jarAt(ctx, [q[0], q[1] - 0.16 * q[2]], q[2]); }
    } },
  ];
  villageSet(ctx, v, t, P, objs, { plateO: { eaten: true, tipped: true }, bucket: pull ? io(t, 38.9, 40.0) : t < 38.9 ? 0 : t < 41.1 ? 1 : 0, rope: pull ? t * 1.6 : 0 });
}
// 8 dusk, no lamp: each friend sits alone at his own door, his head down (the blue man, then the ochre man)
function aloneAt(ctx, t, X, look, facing, camX0, camX1, t0, t1) {
  const P = todAt(t), u = K.prog(t, t0, t1);
  const v = view({ F: 1000, hz: 1150, hc: 1.3, camX: K.lerp(camX0, camX1, u), camD: K.lerp(DV - 4.6, DV - 3.9, K.ease.inOutSine(u)) });
  const sl = 0.25 / 1.75, sigh = pulse(t, t0 + 1.6, t0 + 2.2, t0 + 2.8, t0 + 3.4);
  const M = { X, D: DV - 0.55, facing, look, pose: K.sitPose({ seat: sl, lean: 0.06 * sigh, hands: [[0.16, -0.2 - sl], mixP([0.18, -0.19 - sl], [0.1, -0.36 - sl], sigh)], headTilt: 0.24 + 0.05 * sigh + breathe(t) }) };
  // the doorstep: its top behind him, its front face before him (he sits on it)
  const col = K.mix('#a8987e', '#6e687c', P.night * 1.6);
  const top = { D: DV - 0.02, f: () => { poly(ctx, [P3(v, X - 0.65, DV - 0.02, 0.25), P3(v, X + 0.65, DV - 0.02, 0.25), P3(v, X + 0.65, DV - 0.85, 0.25), P3(v, X - 0.65, DV - 0.85, 0.25)]); ctx.fillStyle = K.shade(col, 0.12); ctx.fill(); } };
  const front = { D: DV - 0.86, f: () => { const a = P3(v, X - 0.65, DV - 0.85, 0.25), b = P3(v, X + 0.65, DV - 0.85, 0); ctx.fillStyle = col; ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); } };
  villageSet(ctx, v, t, P, [top, front, { D: M.D, f: () => man(ctx, v, M, P) }], { shade: false, well: false });
  flock(ctx, t, t0 + 1.0, 700, facing, 5, 'rgba(40,44,70,0.55)');
}
function S8(ctx, t) { aloneAt(ctx, t, ADOOR + 0.15, LK.A, 1, ADOOR + 1.0, ADOOR + 0.55, 45.4, 50.6); }
function S9(ctx, t) { aloneAt(ctx, t, BDOOR - 0.15, LK.B, -1, BDOOR - 1.0, BDOOR - 0.5, 50.6, 57.9); }
const SHOTS = [[0, S0, 0], [1.0, S1, 0.8], [7.6, S2, 0.6], [13.6, S3, 0.5], [19.6, S4, 0.5], [25.0, S5, 0.6], [31.4, S6, 0.8], [38.4, S7, 0.8], [45.4, S8, 0.8], [50.6, S9, 0.8]];
function draw(ctx, t) {
  for (const k in ANCH) delete ANCH[k];
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][0]) i--;
  const nb = SHOTS[i + 1], pb = SHOTS[i];
  if (nb && nb[2] > 0 && t > nb[0] - nb[2] / 2) blend(ctx, t, pb[1], nb[1], K.prog(t, nb[0] - nb[2] / 2, nb[0] + nb[2] / 2));
  else if (i > 0 && pb[2] > 0 && t < pb[0] + pb[2] / 2) blend(ctx, t, SHOTS[i - 1][1], pb[1], K.prog(t, pb[0] - pb[2] / 2, pb[0] + pb[2] / 2));
  else pb[1](ctx, t);
  ANCH.c1 = CAP;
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
  style: 'story_talebearer', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 200, bottom: 820 }, hookBias: 0.0,
  endRegion: { top: 240, bottom: 1180 }, endBias: 0.25,
  scrim: 0.42, vignette: 0.45, grain: 0.045,
};
