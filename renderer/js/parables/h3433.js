// h3433 «إذا عطس أحدكم فليقل: الحمد لله، وليقل له أخوه أو صاحبه: يرحمك الله، فإذا قال له: يرحمك الله، فليقل: يهديكم الله
// ويصلح بالكم» (Abu Hurayrah; al-Bukhari) : STORY EPISODE for a SAYING (an everyday situation, no named people, no claimed
// historical event). Built only from the hadith and its HadeethEnc explanation: «المسلم إذا عطس فعليه أن يحمد الله تعالى …
// ثم يجب على من يسمعه أن يشمته، بأن يقول له: يرحمك الله، ويرد عليه العاطس بقوله: يهديكم الله ويصلح بالكم، فحصل بالعطاس
// منفعةٌ عائدة على العاطس وعلى السامع» (+ benefit: «المكافأة على الجميل بالجميل مما يدعم الحب والإخاء»).
// One working day in a carpenters' workshop on a town lane:
//   0  cover: inside the workshop, the two carpenters face each other: A, his hand on his chest; B answers with his
//      open hand (the title over it);
//   1  the lane in the morning: the workshop's wide open front, planks leaning outside; the camera comes to the opening;
//   2  inside: A planes a plank at his bench (shavings curl and fall), B saws a beam on the trestles (sawdust falls);
//   3  A stops: he sneezes (his head and shoulders jerk forward)                      «إذا عطس أحدكم فليقل:»
//   4  close: he straightens, his hand on his chest                                    «الحمد لله،»
//   5  B stops his saw mid-stroke and turns to him                                    «وليقل له أخوه أو صاحبه:»
//   6  B, his open hand towards A                                                     «يرحمك الله،»
//   7  the two of them, facing each other                                             «فإذا قال له: يرحمك الله، فليقل:»
//   8  A answers with his open hand; B, his hand on his chest                         «يهديكم الله ويصلح بالكم»
//   9  B comes over to the bench, runs his hand along the planed plank; A's hand on his shoulder; back to work
//  10  the work goes on side by side as the light moves; the camera draws back out onto the lane (the hadith page,
//      the source, the brand).
// Adult men only, faceless. A = blue robe, leather apron, white turban, black beard; B = rust robe, cream head-cloth,
// brown beard. No sneeze is voiced or written: the words are only the hadith captions. Nothing for Allah, never the
// Prophet ﷺ, nothing of the unseen. No text here: every string comes from render_data.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX;
const ANCH = {}, A = {};

const LK = {
  A: { skin: '#c49a78', beard: '#1e1612', robe: '#3f5f86', wrap: '#f4efe4', wrapStyle: 'turban', trousers: '#2e3a4c', apron: '#7a4e2c', rolled: true },
  B: { skin: '#b4865f', beard: '#5a4636', robe: '#9a5632', wrap: '#ece2cc', wrapStyle: 'ghutra', trousers: '#4a3428', rolled: true },
};
const PASS = [
  { skin: '#c09272', beard: '#3a2c22', robe: '#8a8a7a', wrap: '#e8e0d0', wrapStyle: 'turban', trousers: '#5a4a3c' },
  { skin: '#c49a78', beard: '#d8d0c4', robe: '#c8b89a', robe2: '#6a5a44', cloak: true, wrap: '#f2ede2', wrapStyle: 'ghutra', trousers: '#5a4a3c' },
  { skin: '#b88a66', beard: '#2c241e', robe: '#5f7a78', wrap: '#ddd6c6', wrapStyle: 'cap', trousers: '#4a4a40' },
];

// ------------------------------------------------------------------ helpers (as in the other story episodes)
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const REST = [[-0.02, -0.5], [0.02, -0.49]], CHEST = [0.07, -0.66], OPEN = [0.23, -0.76];
const breathe = (t, ph = 0) => 0.006 * Math.sin(t * 1.9 + ph);
function turn(t, a, from, to, d = 0.35) {
  if (t <= a) return from; if (t >= a + d) return to;
  const u = (t - a) / d, f = K.lerp(from, to, (1 - Math.cos(Math.PI * u)) / 2);
  return Math.sign(f || to) * Math.max(0.14, Math.abs(f));
}
const cm = (X, z, hy) => ({ x: X, y: 0, z, hy, cx: W / 2 });
function camA(ctx, X, z, sy, Y = GY) { const c = cm(X, z, sy - Y * z); c.ctx = ctx; return c; }
const LIN = { dir: -1, rim: '#ffe2b0', rimA: 0.55, key: '#fff0d8', keyA: 0.14, amb: '#3a2616', ambA: 0.08, shadow: '#24182a', tex: 0.12 };
const LOUT = { dir: 1, rim: '#ffdcae', rimA: 0.62, key: '#fff0d2', keyA: 0.2, amb: '#ffe8c4', ambA: 0.04, shadow: '#24182a', tex: 0.12 };
function toLocal(a, X, Y) { const s = MH * (a.sc || 1), f = Math.sign(a.facing) || 1; return [((X - a.X) / s) * f, (Y - a.Y) / s]; }
function man(ctx, cam, a, L) {
  const [x, y, z] = K.proj(cam, a.X, a.Y, 1), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  a.sx = x; a.sy = y; a.s = s;
  if (x < -s || x > W + s || al <= 0.01) return a;
  ctx.save(); ctx.globalAlpha = 0.18 * al; ctx.translate(x, y); ctx.transform(1, 0, -L.dir * 0.8, 0.12, 0, 0);
  ctx.drawImage(K.glowSprite('#1a0e06'), -s * 0.16, -s, s * 0.32, s); ctx.restore();
  K.figure(ctx, x, y, s, a.facing, a.pose, a.look, L, { shadowA: 0.36 * al, alpha: al });
  return a;
}
// the screen point above a man's head (dialogue captions sit there)
function headTop(a) {
  if (!a.s) return null;
  const hc = a.pose._hc || [0.02, -0.91], f = Math.sign(a.facing) || 1;
  return [a.sx + f * hc[0] * a.s, K.clamp(a.sy + hc[1] * a.s - 0.1 * a.s - 34, 330, 1500)];
}
const walk = (a, dist, lean = 0.05) => { a.pose = K.walkPose(dist / MH, { lean }); return a; };
function grade(ctx, col, a) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function spriteAt(ctx, cam, S) { const [sx, sy, z] = K.proj(cam, S.X0, S.Y0, 1); if (sx < W && sx + S.w * z > 0) ctx.drawImage(S.c, sx, sy, S.w * z, S.h * z); }
function sprite(X0, X1, Hmax, fn, pad = 30) {
  const w = X1 - X0, [c, x] = K.mk((w + 2 * pad) * PS, (Hmax + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, Hmax * PS);
  fn(x, w);
  return { c, X0: X0 - pad, Y0: FB - Hmax, w: w + 2 * pad, h: Hmax + 6 };
}
function wallTex(x, w, h, col, seed, dens = 240, y0 = 0) {
  for (let i = 0; i < (w * h) / dens; i++) {
    const cx = K.rnd(i, seed) * w, cy = y0 - K.rnd(i, seed + 1) * h;
    K.dab(x, cx, cy, 18 + K.rnd(i, seed + 2) * 60, 3 + K.rnd(i, seed + 3) * 7, (K.rnd(i, seed + 4) - 0.5) * 0.25, K.shade(col, (K.rnd(i, seed + 5) - 0.5) * 0.14), 0.3, i + seed * 1000, 3);
  }
}
function woodRect(x, x0, y0, w, h, col, seed, vert = false) {
  x.fillStyle = col; x.fillRect(x0, y0, w, h);
  x.strokeStyle = K.rgba('#2a1608', 0.22); x.lineWidth = 1.2;
  const n = Math.max(2, Math.floor((vert ? w : h) / 7));
  for (let k = 1; k < n; k++) {
    x.beginPath();
    if (vert) { const u = x0 + (k / n) * w + (K.rnd(k, seed) - 0.5) * 2; x.moveTo(u, y0); x.bezierCurveTo(u + 2, y0 + h * 0.3, u - 2, y0 + h * 0.7, u + 1, y0 + h); }
    else { const v = y0 + (k / n) * h + (K.rnd(k, seed) - 0.5) * 2; x.moveTo(x0, v); x.bezierCurveTo(x0 + w * 0.3, v + 2, x0 + w * 0.7, v - 2, x0 + w, v + 1); }
    x.stroke();
  }
  x.fillStyle = K.rgba('#fff2dc', 0.18); if (vert) x.fillRect(x0, y0, 3, h); else x.fillRect(x0, y0, w, 3);
}

// ------------------------------------------------------------------ painting (setup)
// the workshop's back wall: plaster between wooden posts, the door to the lane, a high window, the tool rack,
// shelves, boards leaning against the wall
const WALL = { X0: -1500, X1: 1700, h: 1320 }, DOOR = { a: -1090, b: -830, h: 560 }, WIN = { X: -300, y0: -930, y1: -700 };
function paintWall() {
  return sprite(WALL.X0, WALL.X1, WALL.h, (x, w) => {
    const X = (v) => v - WALL.X0, col = '#dcc6a0';
    x.fillStyle = col; x.fillRect(0, -WALL.h, w, WALL.h + 6);
    wallTex(x, w, 1080, col, 501, 230);
    // dado (lime-washed mud) and its line
    x.fillStyle = '#b89a72'; x.fillRect(0, -80, w, 86); wallTex(x, w, 80, '#b89a72', 507, 160);
    x.fillStyle = K.rgba('#5a3e24', 0.25); x.fillRect(0, -84, w, 4);
    // the door to the lane: bright outside (a sunlit wall across the lane, the ground), the door leaf open inward
    const da = X(DOOR.a), db = X(DOOR.b);
    const og = x.createLinearGradient(0, -DOOR.h, 0, 0); og.addColorStop(0, '#fbe8c4'); og.addColorStop(0.75, '#f4d6a4'); og.addColorStop(1, '#e8c48e');
    x.fillStyle = og; x.fillRect(da, -DOOR.h, db - da, DOOR.h);
    x.fillStyle = '#e2c494'; x.fillRect(da, -110, db - da, 110);
    x.fillStyle = K.rgba('#c8a070', 0.5); for (let k = 0; k < 6; k++) x.fillRect(da + 10 + k * 42, -420 + (k % 2) * 30, 30, 18);
    x.fillStyle = '#7a5434'; x.beginPath(); x.moveTo(db, -DOOR.h + 6); x.lineTo(db + 70, -DOOR.h + 40); x.lineTo(db + 70, -24); x.lineTo(db, 0); x.closePath(); x.fill();
    x.strokeStyle = K.rgba('#2a1608', 0.35); x.lineWidth = 2; for (let k = 1; k < 4; k++) { x.beginPath(); x.moveTo(db + k * 17, -DOOR.h + 6 + k * 8); x.lineTo(db + k * 17, -6 - k * 5); x.stroke(); }
    woodRect(x, da - 26, -DOOR.h - 30, db - da + 52, 30, '#5e3c22', 11);
    woodRect(x, da - 26, -DOOR.h, 26, DOOR.h, '#6a4428', 12, true); woodRect(x, db, -DOOR.h, 22, DOOR.h, '#6a4428', 13, true);
    // wooden posts, the lintel beam, the dark ceiling with joist ends
    for (const P of [-1290, -640, 470, 1240]) { woodRect(x, X(P) - 25, -1080, 50, 1080, '#6a4428', P, true); x.fillStyle = K.rgba('#1a0e06', 0.18); x.fillRect(X(P) + 25, -1080, 10, 1080); }
    x.fillStyle = '#3a2616'; x.fillRect(0, -WALL.h, w, WALL.h - 1080);
    woodRect(x, 0, -1100, w, 34, '#5a3a22', 21);
    for (let u = 30; u < w; u += 160) { x.fillStyle = '#4a2e1a'; x.fillRect(u, -1180, 60, 66); x.fillStyle = K.rgba('#c8a070', 0.25); x.fillRect(u + 6, -1174, 48, 6); }
    // the high window (lattice; the light comes in through it)
    const wx = X(WIN.X);
    x.fillStyle = '#4a2e1a'; x.beginPath(); x.roundRect(wx - 72, WIN.y0 - 12, 144, WIN.y1 - WIN.y0 + 24, [70, 70, 4, 4]); x.fill();
    x.save(); x.beginPath(); x.roundRect(wx - 60, WIN.y0, 120, WIN.y1 - WIN.y0, [60, 60, 2, 2]); x.clip();
    x.fillStyle = '#fff3d2'; x.fillRect(wx - 62, WIN.y0, 124, WIN.y1 - WIN.y0);
    x.strokeStyle = '#6a4a30'; x.lineWidth = 4; for (let u = -200; u < 200; u += 22) { x.beginPath(); x.moveTo(wx + u, WIN.y0); x.lineTo(wx + u + 230, WIN.y1); x.stroke(); x.beginPath(); x.moveTo(wx + u + 230, WIN.y0); x.lineTo(wx + u, WIN.y1); x.stroke(); }
    x.restore();
    // the tool rack: a board with pegs: a frame saw, a mallet, chisels, a try square, a bow drill
    const r0 = X(30), r1 = X(640);
    woodRect(x, r0, -660, r1 - r0, 26, '#7a5232', 31);
    for (let u = r0 + 40; u < r1; u += 70) { x.fillStyle = '#4a2e1a'; x.beginPath(); x.arc(u, -640, 5, 0, K.TAU); x.fill(); }
    const fs = r0 + 60;          // frame saw
    x.fillStyle = '#8a5e36'; x.fillRect(fs, -636, 12, 200); x.fillRect(fs + 190, -636, 12, 200); x.fillRect(fs + 6, -546, 190, 10);
    x.strokeStyle = '#c8c8c4'; x.lineWidth = 4; x.beginPath(); x.moveTo(fs + 6, -446); x.lineTo(fs + 196, -446); x.stroke();
    x.strokeStyle = '#d8c8a0'; x.lineWidth = 3; x.beginPath(); for (let k = 0; k <= 12; k++) x.lineTo(fs + 6 + k * 15.8, -630 + (k % 2) * 6); x.stroke();
    const ml = r0 + 290;          // mallet
    x.fillStyle = '#9a6a3e'; x.fillRect(ml - 6, -636, 12, 150); x.fillStyle = '#7a4e2c'; x.beginPath(); x.roundRect(ml - 30, -500, 60, 44, 6); x.fill();
    for (let k = 0; k < 3; k++) { const cx = r0 + 370 + k * 32; x.fillStyle = '#a06e40'; x.beginPath(); x.roundRect(cx - 7, -634, 14, 60, 4); x.fill(); x.fillStyle = '#b8bcc0'; x.fillRect(cx - 4 + k * 0.5, -574, 8 - k * 2, 56 + k * 10); }
    const sq = r0 + 480;          // try square
    x.fillStyle = '#8a5e36'; x.fillRect(sq, -634, 14, 110); x.fillStyle = '#c0c4c4'; x.fillRect(sq, -538, 90, 9);
    const bd = r0 + 560;          // bow drill
    x.strokeStyle = '#7a5232'; x.lineWidth = 8; x.beginPath(); x.arc(bd, -470, 110, -Math.PI * 0.62, -Math.PI * 0.38); x.stroke();
    x.strokeStyle = '#e8dcc0'; x.lineWidth = 2; x.beginPath(); x.moveTo(bd - 41, -571); x.lineTo(bd + 41, -571); x.stroke();
    // shelves: short boards, a box, a bowl, a glue pot, a coil of rope
    for (const sy of [-560, -380]) {
      woodRect(x, X(760), sy, 470, 20, '#7a5232', sy);
      x.fillStyle = K.rgba('#1a0e06', 0.2); x.fillRect(X(760), sy + 20, 470, 8);
      for (const bx of [X(770), X(1210)]) { x.fillStyle = '#5a3a22'; x.beginPath(); x.moveTo(bx, sy + 20); x.lineTo(bx + 10, sy + 20); x.lineTo(bx + 4, sy + 60); x.closePath(); x.fill(); }
    }
    for (let k = 0; k < 5; k++) woodRect(x, X(780), -572 - k * 13, 190 - k * 8, 12, ['#c89a64', '#b88a56', '#d4a872'][k % 3], 40 + k);
    x.fillStyle = '#8a5a34'; x.fillRect(X(1000), -630, 80, 70); x.fillStyle = '#6a4224'; x.fillRect(X(1000), -630, 80, 10);
    x.fillStyle = '#a05a38'; x.beginPath(); x.ellipse(X(1140), -596, 34, 30, 0, 0, K.TAU); x.fill(); x.fillStyle = '#6a3a24'; x.fillRect(X(1124), -632, 32, 10);
    x.fillStyle = '#b07a4a'; x.beginPath(); x.ellipse(X(850), -398, 60, 14, 0, 0, K.TAU); x.fill(); x.beginPath(); x.ellipse(X(850), -410, 56, 12, 0, 0, K.TAU); x.fill();
    x.strokeStyle = '#c8a86c'; x.lineWidth = 6; for (let k = 0; k < 4; k++) { x.beginPath(); x.ellipse(X(1040), -412, 50 - k * 8, 22 - k * 3, 0, 0, K.TAU); x.stroke(); }
    // boards leaning against the wall at the right
    for (let k = 0; k < 6; k++) {
      const bx = X(1300 + k * 34), lean = 0.12 + 0.02 * k;
      x.save(); x.translate(bx, 0); x.rotate(lean);
      woodRect(x, -16, -980 + k * 26, 30, 980 - k * 26, ['#c89a64', '#b88a56', '#d4a872', '#a87a48'][k % 4], 60 + k, true);
      x.restore();
    }
    // pegs left of the window: finished pieces hanging (a stool, ladles, a bowl), a coil of cord; a lattice panel leaning
    woodRect(x, X(-470), -640, 400, 22, '#7a5232', 91);
    for (let u = X(-450); u < X(-80); u += 60) { x.fillStyle = '#4a2e1a'; x.beginPath(); x.arc(u, -628, 5, 0, K.TAU); x.fill(); }
    x.save(); x.translate(X(-420), -618); x.fillStyle = '#a8784a'; x.fillRect(-46, 60, 92, 14); x.fillStyle = '#8a5e36';
    x.save(); x.rotate(0.12); x.fillRect(-40, 70, 9, 110); x.restore(); x.save(); x.rotate(-0.12); x.fillRect(31, 70, 9, 110); x.restore();
    x.strokeStyle = '#6a4428'; x.lineWidth = 3; x.beginPath(); x.moveTo(0, 0); x.lineTo(-30, 62); x.moveTo(0, 0); x.lineTo(30, 62); x.stroke(); x.restore();
    for (let k = 0; k < 3; k++) { const lx = X(-300) + k * 34; x.fillStyle = '#b88a56'; x.beginPath(); x.roundRect(lx - 5, -626, 10, 120, 4); x.fill(); x.beginPath(); x.ellipse(lx, -496, 17, 24, 0, 0, K.TAU); x.fill(); x.fillStyle = K.rgba('#5a3a22', 0.45); x.beginPath(); x.ellipse(lx, -492, 11, 16, 0, 0, K.TAU); x.fill(); }
    x.fillStyle = '#a8703e'; x.beginPath(); x.ellipse(X(-150), -560, 54, 40, 0, 0, K.TAU); x.fill(); x.fillStyle = '#7a4e2c'; x.beginPath(); x.ellipse(X(-150), -566, 44, 28, 0, 0, K.TAU); x.fill();
    x.strokeStyle = '#d8c090'; x.lineWidth = 5; for (let k = 0; k < 4; k++) { x.beginPath(); x.ellipse(X(-40), -560, 30 - k * 6, 46 - k * 6, 0, 0, K.TAU); x.stroke(); }
    x.save(); x.translate(X(-560), 0); x.rotate(0.1); x.fillStyle = '#7a5232'; x.fillRect(-90, -520, 180, 520); x.save(); x.beginPath(); x.rect(-76, -506, 152, 492); x.clip();
    x.fillStyle = '#e8d6b0'; x.fillRect(-80, -510, 160, 500); x.strokeStyle = '#8a5e36'; x.lineWidth = 7;
    for (let u = -300; u < 300; u += 30) { x.beginPath(); x.moveTo(u, -510); x.lineTo(u + 500, -10); x.stroke(); x.beginPath(); x.moveTo(u + 500, -510); x.lineTo(u, -10); x.stroke(); }
    x.restore(); x.restore();
    // a stack of logs at the far left
    for (let k = 0; k < 7; k++) { const lx = X(-1450) + (k % 4) * 70 + (k >= 4 ? 35 : 0), ly = k >= 4 ? -100 : -38; x.fillStyle = '#8a5e36'; x.beginPath(); x.arc(lx, ly, 36, 0, K.TAU); x.fill(); x.fillStyle = '#d4a872'; x.beginPath(); x.arc(lx, ly, 28, 0, K.TAU); x.fill(); x.strokeStyle = K.rgba('#7a4e2c', 0.5); x.lineWidth = 2; for (let q = 1; q < 4; q++) { x.beginPath(); x.arc(lx, ly, q * 7, 0, K.TAU); x.stroke(); } }
  });
}
// the floor: packed earth, shavings and sawdust (tileable)
function paintFloor() {
  const Wc = 2400, Hc = 900, [c, x] = K.mk(Wc, Hc);
  const g = x.createLinearGradient(0, 0, 0, Hc); g.addColorStop(0, '#a88a66'); g.addColorStop(0.35, '#b79874'); g.addColorStop(1, '#9e8060');
  x.fillStyle = g; x.fillRect(0, 0, Wc, Hc);
  for (let i = 0; i < 1100; i++) {
    const cx = K.rnd(i, 601) * Wc, cy = Math.pow(K.rnd(i, 602), 0.9) * Hc, L = (20 + K.rnd(i, 603) * 70) * (0.6 + cy / 600);
    for (const ox of [-Wc, 0, Wc]) K.dab(x, cx + ox, cy, L, 3 + cy / 250, 0, K.shade('#b09070', (K.rnd(i, 604) - 0.5) * 0.2), 0.25, i + 6000, 3);
  }
  for (let i = 0; i < 420; i++) {
    const cx = K.rnd(i, 611) * Wc, cy = 8 + Math.pow(K.rnd(i, 612), 0.8) * (Hc - 16), r = (4 + K.rnd(i, 613) * 8) * (0.6 + cy / 500);
    x.strokeStyle = K.rgba(K.rnd(i, 614) < 0.5 ? '#ecd4a2' : '#d8b880', 0.75); x.lineWidth = 1.5 + cy / 400;
    for (const ox of [-Wc, 0, Wc]) { x.beginPath(); x.arc(cx + ox, cy, r, K.rnd(i, 615) * 6, K.rnd(i, 615) * 6 + 4.2); x.stroke(); }
  }
  const sh = x.createLinearGradient(0, 0, 0, 60); sh.addColorStop(0, K.rgba('#2a1608', 0.4)); sh.addColorStop(1, K.rgba('#2a1608', 0));
  x.fillStyle = sh; x.fillRect(0, 0, Wc, 60);
  return c;
}
// outside: the lane: the workshop's open front between two houses
const FAC = { X0: -1400, X1: 1400, h: 980 }, OPN = { a: -320, b: 320, h: 470 };
function paintFacade() {
  return sprite(FAC.X0, FAC.X1, FAC.h, (x, w) => {
    const X = (v) => v - FAC.X0;
    // left house (plaster, a blue door, a window with a wooden grille)
    x.fillStyle = '#e6d2ae'; x.fillRect(X(-1400), -700, 960, 706); wallTex(x, 960, 700, '#e6d2ae', 701, 220);
    x.save(); x.translate(X(-1400), 0); x.fillStyle = '#3f5e7a'; x.fillRect(300, -300, 130, 300); x.fillStyle = '#2a1c12'; x.fillRect(300, -306, 130, 8);
    x.fillStyle = '#7a5232'; x.fillRect(600, -560, 200, 110); x.fillStyle = '#3a2416'; x.fillRect(612, -548, 176, 86);
    x.strokeStyle = '#8a6a40'; x.lineWidth = 4; for (let k = 1; k < 7; k++) { x.beginPath(); x.moveTo(612 + k * 25, -548); x.lineTo(612 + k * 25, -462); x.stroke(); }
    for (let u = 0; u < 960; u += 90) { x.fillStyle = '#5a3a22'; x.fillRect(u + 20, -716, 26, 22); }
    x.restore();
    // the workshop front: stone, a big lintel over the wide opening, a cloth awning (drawn per frame)
    x.fillStyle = '#cfb48a'; x.fillRect(X(-440), -800, 880, 806);
    x.save(); x.beginPath(); x.rect(X(-440), -800, 880, 806); x.clip();
    for (let y = 0, r = 0; y > -800; r++) { const hh = 30 + K.rnd(r, 9) * 12; for (let u = X(-440) - K.rnd(r, 8) * 60; u < X(440); ) { const ww = 60 + K.rnd(r * 13 + Math.floor(u), 7) * 50; x.fillStyle = K.shade('#cfb48a', (K.rnd(r * 17 + Math.floor(u), 6) - 0.5) * 0.16); x.beginPath(); x.roundRect(u + 1.5, y - hh + 1.5, ww - 3, hh - 3, 5); x.fill(); u += ww; } y -= hh; }
    x.restore();
    x.clearRect(X(OPN.a), -OPN.h, OPN.b - OPN.a, OPN.h + 6);
    woodRect(x, X(OPN.a) - 40, -OPN.h - 44, OPN.b - OPN.a + 80, 44, '#5e3c22', 71);
    woodRect(x, X(OPN.a) - 34, -OPN.h, 34, OPN.h, '#6a4428', 72, true); woodRect(x, X(OPN.b), -OPN.h, 34, OPN.h, '#6a4428', 73, true);
    for (let u = X(-440); u < X(440); u += 70) { x.fillStyle = '#5a3a22'; x.fillRect(u + 14, -818, 24, 22); }
    // right house (stone, a closed wooden door, a shuttered window)
    x.fillStyle = '#d8bd94'; x.fillRect(X(440), -760, 960, 766); wallTex(x, 960, 760, '#d8bd94', 711, 220, 0);
    x.save(); x.translate(X(440), 0);
    x.fillStyle = '#6a4428'; x.beginPath(); x.moveTo(520, 0); x.lineTo(520, -250); x.arc(590, -250, 70, Math.PI, 0); x.lineTo(660, 0); x.closePath(); x.fill();
    x.strokeStyle = K.rgba('#2a1608', 0.35); x.lineWidth = 3; for (let k = 1; k < 5; k++) { x.beginPath(); x.moveTo(520 + k * 28, -2); x.lineTo(520 + k * 28, -300); x.stroke(); }
    x.fillStyle = '#4f6e5a'; x.fillRect(200, -560, 70, 120); x.fillRect(280, -560, 70, 120);
    x.restore();
    // things outside the workshop: boards leaning, a chair frame, a cart wheel
    for (let k = 0; k < 4; k++) { x.save(); x.translate(X(350) + k * 24, 0); x.rotate(-0.16 - 0.02 * k); woodRect(x, -14, -560 + k * 20, 26, 560 - k * 20, ['#c89a64', '#b88a56', '#d4a872'][k % 3], 80 + k, true); x.restore(); }
    x.save(); x.translate(X(-400), 0); x.fillStyle = '#9a6a3e';
    x.fillRect(-60, -170, 10, 170); x.fillRect(20, -170, 10, 170); x.fillRect(-60, -300, 10, 140); x.fillRect(-60, -170, 90, 10); x.fillRect(-60, -110, 90, 8); x.fillRect(-60, -290, 10, 10);
    for (let k = 0; k < 4; k++) x.fillRect(-58, -290 + k * 30, 8, 4);
    x.restore();
    x.save(); x.translate(X(-560), -110); x.strokeStyle = '#7a5232'; x.lineWidth = 12; x.beginPath(); x.arc(0, 0, 100, 0, K.TAU); x.stroke(); x.lineWidth = 7; for (let k = 0; k < 6; k++) { x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.cos(k * 1.047) * 96, Math.sin(k * 1.047) * 96); x.stroke(); } x.fillStyle = '#5a3a22'; x.beginPath(); x.arc(0, 0, 18, 0, K.TAU); x.fill(); x.restore();
  });
}
function paintLane() {
  const [c, x] = K.mk(2400, 1500);
  const g = x.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, '#d8bf98'); g.addColorStop(0.3, '#cfb58c'); g.addColorStop(1, '#a88c66');
  x.fillStyle = g; x.fillRect(0, 0, 2400, 1500);
  for (let i = 0; i < 900; i++) {
    const cx = K.rnd(i, 301) * 2400, cy = Math.pow(K.rnd(i, 302), 0.9) * 1500, L = (20 + K.rnd(i, 303) * 70) * (0.6 + cy / 900);
    for (const ox of [-2400, 0, 2400]) K.dab(x, cx + ox, cy, L, 3 + cy / 300, 0, K.shade('#c8ad84', (K.rnd(i, 304) - 0.5) * 0.2), 0.25, i + 3000, 3);
  }
  for (let i = 0; i < 260; i++) {
    const cx = K.rnd(i, 305) * 2400, cy = 10 + Math.pow(K.rnd(i, 306), 0.8) * 1480, r = (1.2 + K.rnd(i, 307) * 2.4) * (0.6 + cy / 900);
    x.fillStyle = K.rgba('#5a4026', 0.22); x.beginPath(); x.ellipse(cx + r * 0.3, cy + r * 0.3, r * 1.3, r * 0.6, 0, 0, K.TAU); x.fill();
    x.fillStyle = K.shade('#a88a66', (K.rnd(i, 308) - 0.5) * 0.4); x.beginPath(); x.ellipse(cx, cy, r * 1.2, r * 0.7, 0, 0, K.TAU); x.fill();
  }
  const sh = x.createLinearGradient(0, 0, 0, 50); sh.addColorStop(0, K.rgba('#2a1608', 0.35)); sh.addColorStop(1, K.rgba('#2a1608', 0));
  x.fillStyle = sh; x.fillRect(0, 0, 2400, 50);
  return c;
}
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H);
  A.wall = paintWall(); A.floor = paintFloor(); A.facade = paintFacade(); A.lane = paintLane();
  A.clouds = K.paintSky({ w: 2160, h: 900, seed: 77, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.2, y1: 0.8, cover: 0.3, col: '#c9cfdc', lit: '#ffffff', litBottom: 0.75, sx: 700, sy: 70, flat: false } });
}

// ------------------------------------------------------------------ the work: the bench and the plane, the trestles and the saw
const BENCH = { X0: -110, X1: 270, Y: GY - 24 }, BTOP = BENCH.Y - 0.47 * MH, PTOP = BTOP - 13;
const TR = { X0: 430, X1: 800, Y: GY - 8, legs: [530, 720] }, BMT = TR.Y - 0.47 * MH, BMB = BMT + 34, CUT = 470;
const AX = -150, BX = 380;
const PLP = 1.3, PLANE_ON = [[0.0, 11.2], [40.4, 99]];
const SAWP = 0.9, SAW_ON = [[0.0, 17.85], [41.7, 99]];
function cycle(t, spans, P) { for (const [a, b] of spans) if (t >= a && t < b) return { on: true, ph: ((t - a) / P) % 1, n: Math.floor((t - a) / P), a }; return { on: false, ph: 0, n: 0 }; }
// the plane: forward stroke (shaving), then lifted back
function planeAt(t) {
  const c = cycle(t, PLANE_ON, PLP);
  if (!c.on) return { x: -66, lift: 0, push: 0, c };
  if (c.ph < 0.62) { const u = K.ease.inOutSine(c.ph / 0.62); return { x: K.lerp(-66, 6, u), lift: 0, push: u, c }; }
  const u = K.ease.inOutSine((c.ph - 0.62) / 0.38); return { x: K.lerp(6, -66, u), lift: 7 * Math.sin(Math.PI * u), push: 1 - u, c };
}
// the saw: one stroke forward and back per period, along the blade
const SDIR = [Math.cos(0.64), Math.sin(0.64)];
function sawHand(t) {
  const c = cycle(t, SAW_ON, SAWP), u = c.on ? Math.sin(c.ph * K.TAU) : (t < 30 ? 0.6 : 0.2);
  return { X: BX + 0.13 * MH + SDIR[0] * 26 * u, Y: GY + 12 - 0.62 * MH + SDIR[1] * 26 * u, u, on: c.on };
}
const kerf = (t) => 4 + 20 * K.clamp(Math.min(t, 17.85) / 18) + 10 * K.clamp((t - 41.7) / 12);

function stateA(t) {
  const a = { X: AX, Y: GY, facing: 1, look: LK.A, sc: 1 };
  const pl = planeAt(t);
  const tote = toLocal(a, pl.x - 22, PTOP - 30 - pl.lift), knob = toLocal(a, pl.x + 30, PTOP - 24 - pl.lift);
  const feet = [[-0.07, 0, 0], [0.08, 0, 0]];
  if (t < 11.25 || t >= 40.3) {
    // planing (the body follows the stroke)
    a.X = AX + 12 * pl.push;
    const t2 = toLocal(a, pl.x - 22, PTOP - 30 - pl.lift), k2 = toLocal(a, pl.x + 30, PTOP - 24 - pl.lift);
    a.pose = K.standPose({ lean: 0.08 + 0.1 * pl.push, hands: [k2, t2], headTilt: 0.12 + breathe(t), feet });
    return a;
  }
  // the sneeze (11.7) and after: the hands leave the plane
  const pre = pulse(t, 11.3, 11.62, 11.66, 11.72), jerk = pulse(t, 11.66, 11.76, 11.95, 12.4);
  const up = io(t, 12.4, 13.2);            // he straightens
  const chest = io(t, 14.75, 15.15) * (1 - io(t, 24.0, 24.5));
  const lift = io(t, 14.7, 15.0) * 0.6;
  const open = pulse(t, 29.2, 29.6, 31.9, 32.4);
  const face = pulse(t, 11.5, 11.68, 12.1, 12.5);
  let hn = mixP(tote, REST[1], Math.max(io(t, 11.45, 11.7), up));
  hn = mixP(hn, [0.1, -0.84], face); hn = mixP(hn, CHEST, chest); hn = mixP(hn, OPEN, open);
  let hf = mixP(knob, REST[0], Math.max(io(t, 11.6, 11.9), up));
  const nod = pulse(t, 30.4, 30.6, 30.8, 31.1) + pulse(t, 16.0, 16.2, 16.4, 16.7) * 0.7;
  let lean = K.lerp(0.18, 0.02, up) - 0.05 * pre + 0.16 * jerk + 0.03 * chest + 0.04 * nod;
  let tilt = 0.12 * (1 - up) - 0.2 * pre + 0.42 * jerk - 0.1 * lift * (1 - io(t, 17.5, 18.5)) + 0.08 * nod + breathe(t);
  a.pose = K.standPose({ lean, hands: [hf, hn], headTilt: tilt, feet });
  // S9: he steps to B by the bench and puts his hand on his shoulder
  if (t >= 35.8) {
    const st = io(t, 35.8, 36.5), bk = io(t, 39.3, 40.2);
    a.X = K.lerp(K.lerp(AX, -70, st), AX, bk);
    if (st > 0 && st < 1) { a.pose = walk(a, (t - 35.8) * 115, 0.05).pose; return a; }
    if (bk > 0 && bk < 1) { a.pose = walk(a, -(t - 39.3) * 90, 0.03).pose; return a; }
    const sh = toLocal(a, 66 - 0.05 * MH, GY + 12 - 0.79 * MH);
    const on = io(t, 37.0, 37.4) * (1 - io(t, 38.4, 38.8)), nd = pulse(t, 37.6, 37.8, 38.0, 38.3);
    a.pose = K.standPose({ lean: 0.03 + 0.04 * nd, hands: [REST[0], mixP(REST[1], sh, on)], headTilt: 0.06 + 0.08 * nd + breathe(t), feet });
  }
  return a;
}
function stateB(t) {
  const a = { X: BX, Y: GY + 12, facing: 1, look: LK.B, sc: 1 };
  const sh = sawHand(t), hand = toLocal(a, sh.X, sh.Y), hold = toLocal(a, 458, BMT - 4);
  if (t < 17.85 || t >= 41.4) {
    a.pose = K.standPose({ lean: 0.12 + 0.03 * sh.u, hands: [hold, hand], headTilt: 0.16 + breathe(t, 1), feet: [[-0.08, 0, 0], [0.07, 0, 0]] });
    if (t >= 41.4) a.pose.hands[1] = mixP(REST[1], hand, io(t, 41.4, 41.7));
    return a;
  }
  // he stops mid-stroke, lets go of the saw and turns to A
  a.facing = turn(t, 18.35, 1, -1, 0.45);
  const rel = io(t, 18.0, 18.35), straight = io(t, 18.0, 18.6);
  const open = pulse(t, 21.6, 22.0, 23.5, 23.9), nod = pulse(t, 22.3, 22.5, 22.7, 23.0);
  const chest = pulse(t, 32.5, 32.9, 33.9, 34.2), nod2 = pulse(t, 32.9, 33.1, 33.3, 33.6);
  let hn = mixP(hand, REST[1], rel); hn = mixP(hn, OPEN, open); hn = mixP(hn, CHEST, chest);
  const hf = mixP(hold, REST[0], rel);
  a.pose = K.standPose({ lean: K.lerp(0.12, 0.03, straight) + 0.04 * (nod + nod2), hands: [hf, hn], headTilt: K.lerp(0.16, 0.04, straight) + 0.1 * (nod + nod2) + breathe(t, 1) });
  // S9: he walks over to the bench, runs his hand along the plank, then goes back to his trestles
  if (t >= 34.0) {
    const go = K.clamp((t - 34.0) / 2.6), back = K.clamp((t - 38.8) / 2.6);
    if (t < 36.6) { a.facing = -1; a.X = K.lerp(BX, 66, go); return walk(a, (t - 34.0) * 121, 0.05); }
    if (t < 38.7) {
      a.facing = -1; a.X = 66;
      const run = toLocal(a, K.lerp(40, -40, io(t, 36.8, 38.0)), PTOP - 6), on = io(t, 36.7, 37.0) * (1 - io(t, 37.9, 38.2));
      a.pose = K.standPose({ lean: 0.04 + 0.08 * on, hands: [REST[0], mixP(REST[1], run, on)], headTilt: 0.14 * on + 0.05 + breathe(t, 2) });
      return a;
    }
    a.facing = turn(t, 38.6, -1, 1, 0.35);
    if (t < 41.4) { a.X = K.lerp(66, BX, back); return walk(a, (t - 38.8) * 121, 0.05); }
  }
  return a;
}

// ------------------------------------------------------------------ the workshop (interior), drawn per frame
function bench(ctx, cam, t) {
  const z = cam.z, P = (X, Y) => K.proj(cam, X, Y, 1);
  const [x0, y0] = P(BENCH.X0, BTOP), [x1] = P(BENCH.X1, BTOP), [, yg] = P(0, BENCH.Y);
  const th = 30 * z;
  // legs, stretcher, the top (front face) with its grain
  for (const lx of [BENCH.X0 + 26, BENCH.X1 - 46]) { const [px] = P(lx, 0); ctx.fillStyle = '#6a4428'; ctx.fillRect(px, y0 + th, 22 * z, yg - y0 - th); ctx.fillStyle = K.rgba('#1a0e06', 0.25); ctx.fillRect(px + 15 * z, y0 + th, 7 * z, yg - y0 - th); }
  ctx.fillStyle = '#5e3c22'; ctx.fillRect(x0 + 30 * z, yg - 70 * z, x1 - x0 - 60 * z, 14 * z);
  ctx.fillStyle = '#8a5e36'; ctx.fillRect(x0, y0, x1 - x0, th);
  ctx.fillStyle = '#a8784a'; ctx.fillRect(x0, y0 - 6 * z, x1 - x0, 7 * z);
  ctx.strokeStyle = K.rgba('#2a1608', 0.25); ctx.lineWidth = Math.max(1, z);
  for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(x0, y0 + k * th / 4); ctx.lineTo(x1, y0 + k * th / 4 + 1); ctx.stroke(); }
  ctx.fillStyle = K.rgba('#000000', 0.25); ctx.fillRect(x0, y0 + th, x1 - x0, 5 * z);
  // the plank on the bench, lighter where it is already planed
  const [p0, py] = P(-96, PTOP), [p1] = P(258, PTOP), ph = 13 * z;
  ctx.fillStyle = '#c89a64'; ctx.fillRect(p0, py, p1 - p0, ph);
  const done = K.clamp((t - 6) / 5) * 0.6 + K.clamp((t - 40.4) / 8) * 0.4;
  ctx.fillStyle = K.rgba('#f2d8a8', 0.75); ctx.fillRect(p0, py, (p1 - p0) * (0.25 + 0.7 * done), 3.5 * z);
  ctx.strokeStyle = K.rgba('#7a4e2c', 0.3); ctx.beginPath(); ctx.moveTo(p0, py + ph * 0.6); ctx.lineTo(p1, py + ph * 0.55); ctx.stroke();
  // the plane on the plank (with a curl of shaving at its mouth while it pushes)
  const pl = planeAt(t), [qx, qy] = P(pl.x, PTOP - pl.lift);
  ctx.fillStyle = '#9a6a3e'; ctx.beginPath(); ctx.roundRect(qx - 34 * z, qy - 22 * z, 68 * z, 22 * z, 4 * z); ctx.fill();
  ctx.fillStyle = '#7a4e2c'; ctx.beginPath(); ctx.roundRect(qx - 30 * z, qy - 40 * z, 16 * z, 20 * z, 5 * z); ctx.fill();
  ctx.beginPath(); ctx.arc(qx + 26 * z, qy - 25 * z, 7 * z, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#b8bcc0'; ctx.fillRect(qx + 2 * z, qy - 30 * z, 5 * z, 10 * z);
  if (pl.c.on && pl.c.ph < 0.62) {
    const g = pl.c.ph / 0.62, r = (3 + 10 * g) * z;
    ctx.strokeStyle = '#f0d8a6'; ctx.lineWidth = 3 * z; ctx.beginPath(); ctx.arc(qx + 8 * z, qy - 24 * z - r, r, Math.PI * 0.5, Math.PI * 0.5 + 5.2 * g + 0.6); ctx.stroke();
  }
  // the shavings fall off the plank after each stroke
  for (let k = 0; k < 3; k++) {
    const pc = cycle(t - k * PLP, PLANE_ON, PLP); if (!pc.on) continue;
    const u = (pc.ph - 0.62) / 0.38; if (u < 0 || u > 1) continue;
    const sx = 6 + 20 * K.rnd(pc.n, 3) + 60 * u, sy = PTOP - 30 + u * u * (BENCH.Y + 40 - PTOP), [fx, fy] = P(sx, sy);
    ctx.save(); ctx.translate(fx, fy); ctx.rotate(u * 5 + pc.n); ctx.strokeStyle = K.rgba('#f0d8a6', 1 - K.sstep(0.8, 1, u)); ctx.lineWidth = 2.5 * z; ctx.beginPath(); for (let q = 0; q <= 12; q++) { const an = q * 0.42, rr = (4 + q * 0.8) * z; ctx.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); } ctx.stroke(); ctx.restore();
  }
}
function trestle(ctx, cam, t) {
  const z = cam.z, P = (X, Y) => K.proj(cam, X, Y, 1), [, yg] = P(0, TR.Y), [bx0, bt] = P(TR.X0, BMT), [bx1, bb] = P(TR.X1, BMB);
  for (const lx of TR.legs) {
    const [px] = P(lx, 0);
    ctx.strokeStyle = '#6a4428'; ctx.lineWidth = 16 * z; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(px - 40 * z, yg); ctx.lineTo(px, bb); ctx.lineTo(px + 40 * z, yg); ctx.stroke();
    ctx.fillStyle = '#5a3a22'; ctx.fillRect(px - 50 * z, bb, 100 * z, 14 * z);
  }
  ctx.fillStyle = '#b88a56'; ctx.fillRect(bx0, bt, bx1 - bx0, bb - bt);
  ctx.fillStyle = K.rgba('#f2d8a8', 0.4); ctx.fillRect(bx0, bt, bx1 - bx0, 4 * z);
  ctx.fillStyle = '#d4a872'; ctx.beginPath(); ctx.ellipse(bx0 + 3 * z, (bt + bb) / 2, 6 * z, (bb - bt) / 2, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.rgba('#6a4224', 0.35); ctx.lineWidth = Math.max(1, z); for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(bx0, bt + k * (bb - bt) / 4); ctx.lineTo(bx1, bt + k * (bb - bt) / 4 + 2); ctx.stroke(); }
  // the kerf, deepening
  const [kx] = P(CUT, 0), kd = kerf(t) * z;
  ctx.strokeStyle = '#3a2414'; ctx.lineWidth = 2.5 * z; ctx.beginPath(); ctx.moveTo(kx, bt); ctx.lineTo(kx + kd * 0.5, bt + kd); ctx.stroke();
  // sawdust: falling under the cut while he saws, and its little heap
  const sc = cycle(t, SAW_ON, SAWP);
  const [hx, hy] = P(CUT + 10, TR.Y + 6), heap = (6 + 10 * K.clamp((Math.min(t, 17.85) - 6) / 12) + 6 * K.clamp((t - 41.7) / 10)) * z;
  ctx.fillStyle = '#e2c290'; ctx.beginPath(); ctx.ellipse(hx, hy, heap * 3, heap, 0, Math.PI, 0); ctx.fill();
  if (sc.on) for (let i = 0; i < 14; i++) {
    const u = ((t * 1.1 + K.rnd(i, 81)) % 1), X = CUT + 4 + (K.rnd(i, 82) - 0.3) * 18 + u * 8, Y = BMB + u * (TR.Y - BMB);
    const [px, py] = P(X, Y); ctx.fillStyle = K.rgba('#f0d8a6', 0.85 * (1 - u * 0.5)); ctx.fillRect(px, py, 3 * z, 3 * z);
  }
}
function saw(ctx, cam, t) {
  const z = cam.z, sh = sawHand(t), [hx, hy] = K.proj(cam, sh.X, sh.Y, 1), [, bt] = K.proj(cam, 0, BMT, 1);
  const d = SDIR, n = [-d[1], d[0]], L = 150 * z;
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, bt); ctx.clip();
  const p = (a, b) => [hx + d[0] * a * z + n[0] * b * z, hy + d[1] * a * z + n[1] * b * z];
  const q = [p(14, -12), p(150, -4), p(150, 8), p(14, 14)];
  ctx.fillStyle = '#b8bcc2'; ctx.beginPath(); ctx.moveTo(...q[0]); for (const v of q.slice(1)) ctx.lineTo(...v); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#ffffff', 0.6); ctx.lineWidth = 1.5 * z; ctx.beginPath(); ctx.moveTo(...p(18, -8)); ctx.lineTo(...p(148, -1)); ctx.stroke();
  ctx.restore();
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(Math.atan2(d[1], d[0]));
  ctx.fillStyle = '#7a4e2c'; ctx.beginPath(); ctx.roundRect(-10 * z, -16 * z, 30 * z, 32 * z, 8 * z); ctx.fill();
  ctx.fillStyle = '#4a2e1a'; ctx.beginPath(); ctx.ellipse(4 * z, 0, 6 * z, 9 * z, 0, 0, K.TAU); ctx.fill();
  ctx.restore();
  return L;
}
// light from the high window: shafts across the room onto the floor (they move slowly as the day goes on)
function shafts(ctx, cam, t, a = 1) {
  const z = cam.z, drift = K.lerp(0, 260, K.clamp((t - 6) / 46));
  const [wx, wy] = K.proj(cam, WIN.X, FB + WIN.y0 + 110, 1), [fx, fy] = K.proj(cam, WIN.X + 520 + drift, GY + 60, 1);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createLinearGradient(wx, wy, fx, fy); g.addColorStop(0, `rgba(255,232,180,${0.11 * a})`); g.addColorStop(1, `rgba(255,220,160,${0.035 * a})`);
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(wx - 50 * z, wy); ctx.lineTo(wx + 50 * z, wy); ctx.lineTo(fx + 120 * z, fy); ctx.lineTo(fx - 90 * z, fy); ctx.closePath(); ctx.fill();
  ctx.globalAlpha = 0.7 * a; ctx.drawImage(K.glowSprite('#ffe2a8'), fx - 200 * z, fy - 40 * z, 400 * z, 80 * z);
  ctx.restore();
  // the door's daylight on the floor
  const [dx, dy] = K.proj(cam, (DOOR.a + DOOR.b) / 2, GY + 30, 1);
  K.glow(ctx, dx, dy, 300 * z, '#ffe0a8', 0.2 * a, 'lighter', 0.3);
}
function interior(ctx, cam, t, o = {}) {
  ctx.fillStyle = '#3a2616'; ctx.fillRect(0, 0, W, H);
  spriteAt(ctx, cam, A.wall);
  const [, fy] = K.proj(cam, 0, FB, 1);
  ctx.fillStyle = '#9e8060'; ctx.fillRect(0, fy, W, H - fy);
  K.drawLayer(ctx, cam, { variants: [A.floor], p: 1, x0: -1200, y0: FB, tile: true }, 0);
  const a = o.A || stateA(t), b = o.B || stateB(t);
  const list = [{ Y: BENCH.Y, f: () => bench(ctx, cam, t) }, { Y: TR.Y, f: () => trestle(ctx, cam, t) },
    { Y: a.Y, f: () => man(ctx, cam, a, LIN) }, { Y: b.Y, f: () => man(ctx, cam, b, LIN) }, { Y: b.Y + 0.5, f: () => saw(ctx, cam, t) }];
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  shafts(ctx, cam, t);
  K.motes(ctx, t, { n: 46, y0: 300, y1: 1750, col: '#fff0c8', a: 0.34, r: [1.1, 2.8], rise: 4, seed: 33 });
  grade(ctx, '#ffe6c8', 0.12);
  return { a, b };
}

// ------------------------------------------------------------------ outside (the lane)
function palm(ctx, cam, t, X, Y, h, ph = 0) {
  const [px, py, z] = K.proj(cam, X, Y, 1), hh = h * z;
  if (px < -400 * z || px > W + 400 * z) return;
  const sway = Math.sin(t * 0.8 + ph) * 0.5 + Math.sin(t * 1.9 + ph) * 0.2;
  const leaf = '#55703e', leafD = K.shade(leaf, -0.25);
  const tx = px + 18 * z + sway * 6 * z, ty = py - hh;
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = '#7a5a3c'; ctx.lineWidth = 24 * z;
  ctx.beginPath(); ctx.moveTo(px, py); ctx.quadraticCurveTo(px + 30 * z, py - hh * 0.5, tx, ty); ctx.stroke();
  for (let k = 0; k < 11; k++) {
    const a = -Math.PI / 2 + (k / 10 - 0.5) * 3.6 + sway * 0.05 * (k % 2 ? 1 : -1), L = (160 + 40 * (k % 3)) * z;
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.55 + L * 0.32;
    ctx.fillStyle = k % 2 ? leaf : leafD;
    ctx.beginPath(); ctx.moveTo(tx, ty);
    ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.6, ty + Math.sin(a) * L * 0.6 - L * 0.16, ex, ey);
    ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.5, ty + Math.sin(a) * L * 0.5 + L * 0.03, tx, ty + 4 * z); ctx.fill();
  }
  ctx.restore();
}
function awning(ctx, cam, t) {
  const [x0, y0, z] = K.proj(cam, OPN.a - 60, FB - OPN.h - 50, 1), [x1] = K.proj(cam, OPN.b + 60, 0, 1);
  const drop = 80 * z, fl = 6 * z * Math.sin(t * 1.5);
  ctx.beginPath(); ctx.moveTo(x0, y0 - 20 * z); ctx.lineTo(x1, y0 - 20 * z); ctx.lineTo(x1 + 10 * z, y0 + drop + fl);
  const n = 8; for (let k = n; k >= 0; k--) { const xx = K.lerp(x0 - 10 * z, x1 + 10 * z, k / n); ctx.quadraticCurveTo(xx + (x1 - x0) / n / 2, y0 + drop + fl + 14 * z, xx, y0 + drop + fl * (k % 2 ? 0.6 : 1)); }
  ctx.closePath(); ctx.fillStyle = '#2f5d6a'; ctx.fill();
  ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(240,228,204,0.85)';
  for (let k = 0; k < 12; k += 2) ctx.fillRect(K.lerp(x0, x1, k / 12), y0 - 40 * z, (x1 - x0) / 12, drop + 60 * z);
  ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(x0 - 20 * z, y0 + drop * 0.6, x1 - x0 + 40 * z, drop);
  ctx.restore();
}
const TODX = { morn: { top: '#4a78b4', mid: '#98b8d6', low: '#f0dcbc', hor: '#f8dcae', sunY: 760, glow: '#ffe0a8', grade: '#fff0dc', gA: 0.1 },
  aft: { top: '#5a76a8', mid: '#c0b8c0', low: '#f6c890', hor: '#ffc684', sunY: 420, glow: '#ffc070', grade: '#ffd8a8', gA: 0.2 } };
function outside(ctx, cam, t, men, P) {
  const hz = cam.hy - 40 * cam.z, g = ctx.createLinearGradient(0, hz - 1500, 0, hz + 30);
  g.addColorStop(0, P.top); g.addColorStop(0.45, P.mid); g.addColorStop(0.82, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const sx = 0.18 * W - cam.x * 0.02, sy = hz - P.sunY; K.glow(ctx, sx, sy, 520, P.glow, 0.3); K.sun(ctx, sx, sy, 30, 1, { col: '#fff3d6', halo: P.glow });
  const c = A.clouds, cw = c.width, drift = -(t * 8 + cam.x * 0.03);
  ctx.save(); ctx.globalAlpha = 0.7; for (let x = ((drift % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(c, x, hz - 1450, cw, c.height); ctx.restore();
  K.drawLayer(ctx, cam, { variants: [A.lane], p: 1, x0: -1200, y0: FB - 4, tile: true }, 0);
  // the workshop seen through its open front: the same room, small, a little darker than the lane
  const [ox0, oy0, z] = K.proj(cam, OPN.a, FB - OPN.h, 1), [ox1, oy1] = K.proj(cam, OPN.b, FB, 1);
  if (ox1 > 0 && ox0 < W) {
    ctx.save(); ctx.beginPath(); ctx.rect(ox0, oy0, ox1 - ox0, oy1 - oy0); ctx.clip();
    const f = 0.56, ic = cm(130, z * f, oy1 - (GY + 70) * z * f); ic.cx = (ox0 + ox1) / 2; ic.ctx = ctx;
    interior(ctx, ic, t);
    ctx.fillStyle = 'rgba(40,24,12,0.28)'; ctx.fillRect(ox0, oy0, ox1 - ox0, oy1 - oy0);
    const sh = ctx.createLinearGradient(0, oy0, 0, oy0 + 90 * z); sh.addColorStop(0, 'rgba(20,12,6,0.55)'); sh.addColorStop(1, 'rgba(20,12,6,0)');
    ctx.fillStyle = sh; ctx.fillRect(ox0, oy0, ox1 - ox0, 90 * z);
    ctx.restore();
  }
  const list = [];
  list.push({ Y: FB - 2, f: () => spriteAt(ctx, cam, A.facade) });
  list.push({ Y: FB - 1, f: () => awning(ctx, cam, t) });
  for (const [X, h, ph] of [[-1180, 640, 0], [1250, 600, 2.1]]) list.push({ Y: FB - 3, f: () => palm(ctx, cam, t, X, FB - 30, h, ph) });
  for (const a of men) list.push({ Y: a.Y, f: () => man(ctx, cam, a, LOUT) });
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  grade(ctx, P.grade, P.gA);
  K.motes(ctx, t, { n: 24, y0: 500, y1: 1700, col: '#ffe8bf', a: 0.25, r: [1.2, 3], rise: 8, seed: 93 });
}
function passers(t, t0) {
  return [[-900, 1, 95, GY + 30, 0], [1100, -1, 90, GY + 10, 1], [-300, 1, 80, GY + 60, 2]].map(([x0, dir, v, Y, lk], i) => {
    const a = { X: x0 + dir * v * (t - t0), Y, facing: dir, look: PASS[lk], sc: 1 };
    return walk(a, v * (t - t0) + i * 50, 0.05);
  });
}

// ------------------------------------------------------------------ the shots
const TOPC = [W / 2, 430];
let LAST = {};
function S0(ctx, t) {      // cover: the two of them face each other (A's hand on his chest, B's open hand)
  const ts = 22.7 + 0.04 * t;
  LAST = interior(ctx, camA(ctx, 116 + 3 * t, 1.6 + 0.01 * t, 1860), ts);
}
function S1(ctx, t) {      // the lane in the morning; the camera comes to the workshop's open front
  const u = io(t, 0.6, 6.4);
  outside(ctx, camA(ctx, K.lerp(-160, 10, u), K.lerp(0.62, 1.25, u), K.lerp(1700, 1820, u)), t, passers(t, 0), TODX.morn);
}
function S2(ctx, t) {      // inside: planing and sawing
  LAST = interior(ctx, camA(ctx, kf(t, [[5.6, 60], [10.6, 140]]), kf(t, [[5.6, 1.0], [10.6, 1.12]]), 1700), t);
}
function S3(ctx, t) {      // A sneezes
  LAST = interior(ctx, camA(ctx, kf(t, [[10.2, -40], [14.6, -70]]), kf(t, [[10.2, 1.85], [11.6, 1.95], [14.6, 2.05]]), 1800), t);
  ANCH.c1 = TOPC;
}
function S4(ctx, t) {      // close: his hand on his chest
  LAST = interior(ctx, camA(ctx, kf(t, [[14.2, -120], [17.8, -132]]), kf(t, [[14.2, 2.7], [17.8, 2.85]]), 2080), t);
  ANCH.c2 = headTop(LAST.a);
}
function S5(ctx, t) {      // B stops his saw and turns
  LAST = interior(ctx, camA(ctx, kf(t, [[17.4, 470], [21.4, 430]]), kf(t, [[17.4, 1.9], [21.4, 2.0]]), 1800), t);
  ANCH.c3 = TOPC;
}
function S6(ctx, t) {      // close on B: his open hand towards A
  LAST = interior(ctx, camA(ctx, kf(t, [[21.2, 330], [24.6, 318]]), kf(t, [[21.2, 2.55], [24.6, 2.7]]), 2050), t);
  ANCH.c4 = headTop(LAST.b);
}
function S7(ctx, t) {      // the two of them facing each other
  LAST = interior(ctx, camA(ctx, kf(t, [[24.2, 110], [29.0, 120]]), kf(t, [[24.2, 1.3], [29.0, 1.42]]), 1780), t);
  ANCH.c5 = TOPC;
}
function S8(ctx, t) {      // A answers; then B's hand on his chest
  LAST = interior(ctx, camA(ctx, kf(t, [[28.6, -40], [31.9, -30], [34.2, 120]]), kf(t, [[28.6, 2.05], [31.9, 2.05], [34.2, 1.55]]), kf(t, [[28.6, 1900], [31.9, 1900], [34.2, 1800]])), t);
  ANCH.c6 = headTop(LAST.a);
}
function S9(ctx, t) {      // B comes to the bench; A's hand on his shoulder; back to work
  LAST = interior(ctx, camA(ctx, kf(t, [[33.6, 140], [36.6, 10], [38.6, 0], [40.4, 110]]), kf(t, [[33.6, 1.55], [37.4, 1.7], [40.4, 1.35]]), 1790), t);
}
function S10(ctx, t) {     // the work goes on; the camera draws back
  const u = io(t, 39.8, 46.6);
  LAST = interior(ctx, camA(ctx, K.lerp(110, 60, u), K.lerp(1.35, 0.92, u), K.lerp(1790, 1640, u)), t);
}
function S11(ctx, t) {     // out onto the lane in the afternoon light
  const u = io(t, 46.0, 52.6);
  outside(ctx, camA(ctx, K.lerp(0, -40, u), K.lerp(1.3, 0.7, u), K.lerp(1820, 1690, u)), t, passers(t, 40), TODX.aft);
}
const SHOTS = [[0, S0, 0], [1.0, S1, 0.9], [5.8, S2, 0.8], [10.4, S3, 0.5], [14.4, S4, 0.4], [17.6, S5, 0.5], [21.4, S6, 0.4], [24.6, S7, 0.5],
  [29.0, S8, 0.5], [34.0, S9, 0.6], [40.0, S10, 0.6], [46.4, S11, 1.0]];
function draw(ctx, t) {
  for (const k in ANCH) delete ANCH[k];
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][0]) i--;
  const nb = SHOTS[i + 1], pb = SHOTS[i];
  if (nb && nb[2] > 0 && t > nb[0] - nb[2] / 2) return dissolve(ctx, t, pb[1], nb[1], K.prog(t, nb[0] - nb[2] / 2, nb[0] + nb[2] / 2));
  if (i > 0 && pb[2] > 0 && t < pb[0] + pb[2] / 2) return dissolve(ctx, t, SHOTS[i - 1][1], pb[1], K.prog(t, pb[0] - pb[2] / 2, pb[0] + pb[2] / 2));
  pb[1](ctx, t);
}
function dissolve(ctx, t, Af, Bf, u) {
  Af(ctx, t);
  const keep = { ...ANCH };
  BUFX.setTransform(1, 0, 0, 1, 0, 0); BUFX.globalAlpha = 1; BUFX.globalCompositeOperation = 'source-over';
  BUFX.clearRect(0, 0, W, H);
  Bf(BUFX, t);
  ctx.save(); ctx.globalAlpha = K.ease.inOutSine(u); ctx.drawImage(BUF, 0, 0); ctx.restore();
  if (u < 0.5) Object.assign(ANCH, keep);
}
function labelAt(key) { return ANCH[key] || null; }

export default {
  style: 'story_workshop', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 240, bottom: 860 }, hookBias: 0.08,
  endRegion: { top: 230, bottom: 1120 }, endBias: 0.2,
  scrim: 0.4, vignette: 0.45, grain: 0.045,
};
