// h3701 «ما يصيب المسلم من نصب ولا وصب ولا هم ولا حزن ولا أذى ولا غم، حتى الشوكة يشاكها، إلا كفر الله بها من خطاياه» (Abu Sa'id
// al-Khudri and Abu Hurayrah; agreed upon) : STORY EPISODE for a SAYING (everyday situations, no named person, no claimed
// historical event). Built only from the hadith's words and its HadeethEnc explanation and benefits: «ما يُصاب به المسلمُ مِن
// أمراضٍ وهمومٍ وأحزانٍ وكروبٍ ومصائبَ وشدائدَ… -حتى لو كانت شوكة تُصيبه فَتُؤْلِمُه-، يكونُ ذلك كفارةً لذنوبه»، words: «نصب: التعب»،
// «وصب: المرض»; benefit: «ينبغي للمسلم أن يَحْتَسِبَ… ويَصبر على كل صغيرة وكبيرة». So each hardship is borne calmly (a breath,
// a hand on the chest, and he goes on); no suffering is shown, no blood, nothing of sins, of their forgiving or of the unseen.
// Two days of one farmer (olive robe, cream head-cloth, black beard), in the hadith's order:
//   0  cover: on a flat rock by the path he takes a thorn out of his foot (the title over it);
//   1  morning: his house at the edge of the village, he comes out with his hoe and goes to his field (narrator line);
//   2  noon, the field under the sun: he hoes; he stops, leans on the hoe, wipes his brow, breathes, his hand on his
//      chest, and goes back to work                                                       «ما يصيب المسلم من نصب»
//   3  night, his room: he lies with a fever, shivering, pulls up the blanket, his hand on his brow; then on his chest;
//      the lamp burns low, the window turns to dawn                                         «ولا وصب»
//   4  dawn at his door: he sits on the bench, his head in his hand; he looks out at the field, lowers his head; his
//      hand on his chest; he stands and sets out                                            «ولا هم ولا حزن»
//   5  the path through the thorn scrub: a dust wind rises against him; he draws his head-cloth over his face and walks
//      on into it; the wind falls                                                            «ولا أذى ولا غم»
//   6  the clear afternoon: he steps on a thorn, stops, sits on a flat rock and draws it out of his foot (close shot on
//      the hands), throws it away, his hand on his chest, and walks on                       «حتى الشوكة يشاكها»
//   7  sunset: he walks home past his field (the camera draws back; the hadith page, the source, the brand)
//                                                                                          «إلا كفر الله بها من خطاياه»
// One adult man, faceless. Nothing for Allah (no light or sign from the sky: the sunset is only the end of the day),
// never the Prophet ﷺ, nothing of the unseen, no violence. No text here: every string comes from render_data.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920, PS = 1.5, HZ = -60;
let K, D, BUF, BUFX;
const A = {};

const LK = {
  M: { skin: '#b4865f', beard: '#2a2018', robe: '#5e7a4a', wrap: '#efe6d2', wrapStyle: 'ghutra', trousers: '#4a3a2c', rolled: true },
};
const LKS = { ...LK.M, rolled: false };

// ------------------------------------------------------------------ time of day (outside)
const BASEP = { top: '#4a78b4', mid: '#98b8d6', low: '#f0dcbc', hor: '#f8dcae', sunX: 0.2, sunY: 520, sunA: 1, glowC: '#ffe0a8', cloudA: 0.6,
  hill: '#b8a890', far: '#a89a84', ground: '#d2b88e', groundD: '#a88a62', grade: '#fff0dc', gA: 0.1, rim: '#ffe2b0', rimA: 0.6, key: '#fff0d8', keyA: 0.18,
  dir: -1, shadowL: 1.2, shadowA: 0.4, dust: 0.2, storm: 0, heat: 0, hazeA: 0.3 };
const T = (o) => ({ ...BASEP, ...o });
const TOD = {
  morn: T({}),
  noon: T({ top: '#3466b0', mid: '#86b2dc', low: '#eae6d6', hor: '#f6eedc', sunX: 0.62, sunY: 1150, glowC: '#fff4d8', cloudA: 0.35, hill: '#c4b8a4', far: '#b8ac98',
    ground: '#dcc49a', groundD: '#b8966a', grade: '#fff6e4', gA: 0.06, rim: '#fff6e0', rimA: 0.45, keyA: 0.26, dir: 1, shadowL: 0.3, shadowA: 0.5, dust: 0.1, heat: 1 }),
  dawn: T({ top: '#3e4c86', mid: '#9a94b4', low: '#f0c4a4', hor: '#ffd0a0', sunX: 0.1, sunY: 120, sunA: 0.8, glowC: '#ffb88a', cloudA: 0.5, hill: '#8a7e94', far: '#7a7088',
    ground: '#b8a088', groundD: '#8a7462', grade: '#d8c8d8', gA: 0.2, rim: '#ffc8a0', rimA: 0.55, key: '#ffd8c0', keyA: 0.1, dir: -1, shadowL: 1.8, shadowA: 0.3, dust: 0.08, hazeA: 0.45 }),
  dust: T({ top: '#9a8270', mid: '#c4a07a', low: '#dcb88c', hor: '#e4c094', sunX: 0.7, sunY: 760, sunA: 0.25, glowC: '#ffd8a0', cloudA: 0, hill: '#c8a880', far: '#c4a47c',
    ground: '#caa87c', groundD: '#a8865e', grade: '#e8c08c', gA: 0.28, rim: '#ffe0b0', rimA: 0.3, key: '#ffe8c8', keyA: 0.08, dir: 1, shadowL: 0.2, shadowA: 0.25, dust: 0, storm: 1, hazeA: 0.6 }),
  aft: T({ top: '#4a74b0', mid: '#a8bcd4', low: '#f4d8b0', hor: '#ffd8a4', sunX: 0.85, sunY: 560, glowC: '#ffd090', cloudA: 0.55, hill: '#b8a088', far: '#a89078',
    ground: '#d6b688', groundD: '#ac8a5e', grade: '#ffe6c4', gA: 0.14, rim: '#ffd8a0', rimA: 0.75, key: '#ffecd0', keyA: 0.2, dir: 1, shadowL: 1.5, dust: 0.25 }),
  dusk: T({ top: '#3a3a78', mid: '#b07a8a', low: '#ffa870', hor: '#ffc070', sunX: 0.18, sunY: 90, sunA: 0.9, glowC: '#ff9a50', cloudA: 0.6, hill: '#7a5a6a', far: '#6a4e5e',
    ground: '#c09070', groundD: '#8a6450', grade: '#ffc0a0', gA: 0.26, rim: '#ffb070', rimA: 0.9, key: '#ffc8a0', keyA: 0.16, dir: -1, shadowL: 2.0, shadowA: 0.32, dust: 0.3, hazeA: 0.4 }),
};

// ------------------------------------------------------------------ helpers (as in the other story episodes)
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const REST = [[-0.02, -0.5], [0.02, -0.49]], CHEST = [0.07, -0.66];
const breathe = (t, ph = 0) => 0.006 * Math.sin(t * 1.9 + ph);
const cm = (X, z, hy) => ({ x: X, y: 0, z, hy, cx: W / 2 });
function camA(ctx, X, z, sy, Y = GY) { const c = cm(X, z, sy - Y * z); c.ctx = ctx; return c; }
function light(P) { return { dir: P.dir, rim: P.rim, rimA: P.rimA, key: P.key, keyA: P.keyA, amb: '#3a2a20', ambA: 0.04 + 0.1 * P.storm, shadow: '#24182a', tex: 0.12 }; }
function toLocal(a, X, Y) { const s = MH * (a.sc || 1), f = Math.sign(a.facing) || 1; return [((X - a.X) / s) * f, (Y - a.Y) / s]; }
function man(ctx, cam, a, L, P) {
  const [x, y, z] = K.proj(cam, a.X, a.Y, 1), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  a.sx = x; a.sy = y; a.s = s;
  if (x < -s || x > W + s || al <= 0.01) return a;
  const sl = P ? P.shadowL : 0.8;
  if (sl > 0.05) {
    ctx.save(); ctx.globalAlpha = 0.2 * Math.min(1, sl) * al; ctx.translate(x, y); ctx.transform(1, 0, -L.dir * sl * 0.9, 0.12, 0, 0);
    ctx.drawImage(K.glowSprite('#1a0e06'), -s * 0.16, -s, s * 0.32, s); ctx.restore();
  }
  if (a.pose2) {
    K.figure(ctx, x, y, s, a.facing, a.pose, a.look, L, { shadowA: 0.38 * al * (1 - a.mix), alpha: al * (1 - a.mix) });
    K.figure(ctx, x, y, s, a.facing, a.pose2, a.look, L, { shadowA: 0.38 * al * a.mix, alpha: al * a.mix });
    a.pose = a.mix > 0.5 ? a.pose2 : a.pose;
  } else K.figure(ctx, x, y, s, a.facing, a.pose, a.look, L, { shadowA: (P ? P.shadowA : 0.38) * al, alpha: al });
  if (a.extra) a.extra(ctx, x, y, s);
  return a;
}
const walk = (a, dist, lean = 0.05, stride = 0.62) => { a.pose = K.walkPose(dist / MH, { lean, stride }); return a; };
function poseMix(p, q, u) { return u <= 0 ? { pose: p } : u >= 1 ? { pose: q } : { pose: p, pose2: q, mix: K.smooth(u) }; }
function grade(ctx, col, a) { if (a <= 0.005) return; ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function spriteAt(ctx, cam, S) { const [sx, sy, z] = K.proj(cam, S.X0, S.Y0, 1); if (sx < W && sx + S.w * z > 0) ctx.drawImage(S.c, sx, sy, S.w * z, S.h * z); }
function sprite(X0, X1, Hmax, fn, pad = 30) {
  const w = X1 - X0, [c, x] = K.mk((w + 2 * pad) * PS, (Hmax + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, Hmax * PS);
  fn(x, w);
  return { c, X0: X0 - pad, Y0: FB - Hmax, w: w + 2 * pad, h: Hmax + 6 };
}
function wallTex(x, u0, w, h, col, seed, dens = 240) {
  for (let i = 0; i < (w * h) / dens; i++) {
    const cx = u0 + K.rnd(i, seed) * w, cy = -K.rnd(i, seed + 1) * h;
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
function plankDoor(x, cx, w, h, col) {
  const r = w / 2, path = (p) => { x.beginPath(); x.rect(cx - r - p, -h - p, w + 2 * p, h + p); x.closePath(); };
  path(14); x.fillStyle = '#e8d6b2'; x.fill(); path(6); x.fillStyle = '#4a2e1a'; x.fill(); path(0); x.fillStyle = col; x.fill();
  x.save(); path(0); x.clip();
  x.strokeStyle = K.rgba('#1a0e06', 0.35); x.lineWidth = 2.5; for (let u = cx - r + w / 5; u < cx + r - 2; u += w / 5) { x.beginPath(); x.moveTo(u, -h - 4); x.lineTo(u, 0); x.stroke(); }
  x.fillStyle = K.rgba('#1a0e06', 0.3); x.fillRect(cx - r, -h * 0.72, w, 8); x.fillRect(cx - r, -h * 0.28, w, 8);
  x.restore();
  x.fillStyle = '#c8a050'; x.beginPath(); x.arc(cx + r * 0.55, -h * 0.48, 5, 0, K.TAU); x.fill();
}
function paintFloor(col, seed) {
  const Wc = 2400, Hc = 900, [c, x] = K.mk(Wc, Hc);
  const g = x.createLinearGradient(0, 0, 0, Hc); g.addColorStop(0, K.shade(col, -0.06)); g.addColorStop(0.35, col); g.addColorStop(1, K.shade(col, -0.12));
  x.fillStyle = g; x.fillRect(0, 0, Wc, Hc);
  for (let i = 0; i < 900; i++) {
    const cx = K.rnd(i, seed) * Wc, cy = Math.pow(K.rnd(i, seed + 1), 0.9) * Hc, L = (20 + K.rnd(i, seed + 2) * 70) * (0.6 + cy / 600);
    for (const ox of [-Wc, 0, Wc]) K.dab(x, cx + ox, cy, L, 3 + cy / 250, 0, K.shade(col, (K.rnd(i, seed + 3) - 0.5) * 0.2), 0.25, i + 6000, 3);
  }
  const sh = x.createLinearGradient(0, 0, 0, 60); sh.addColorStop(0, K.rgba('#2a1608', 0.4)); sh.addColorStop(1, K.rgba('#2a1608', 0));
  x.fillStyle = sh; x.fillRect(0, 0, Wc, 60);
  return c;
}

// ------------------------------------------------------------------ the farmer's house at the village edge (painted once)
const HS = { X0: -1740, X1: -1040, h: 340 }, DOOR = { X: -1330, w: 120, h: 230 }, BENCH = { x0: -1250, x1: -1070, h: 46 };
function paintHouse() {
  return sprite(HS.X0, HS.X1 + 60, 460, (x) => {
    const X = (v) => v - HS.X0, w = HS.X1 - HS.X0, col = '#dcc39a';
    x.fillStyle = col; x.fillRect(0, -HS.h, w, HS.h + 6); wallTex(x, 0, w, HS.h, col, 801);
    const g = x.createLinearGradient(0, -70, 0, 0); g.addColorStop(0, 'rgba(40,26,14,0)'); g.addColorStop(1, 'rgba(40,26,14,0.3)'); x.fillStyle = g; x.fillRect(0, -70, w, 76);
    x.fillStyle = K.shade(col, 0.1); x.fillRect(-4, -HS.h - 12, w + 8, 14);
    for (let u = 8; u < w - 18; u += 26) { x.fillStyle = K.shade(col, 0.05); x.beginPath(); x.moveTo(u, -HS.h - 12); x.lineTo(u + 9, -HS.h - 30); x.lineTo(u + 18, -HS.h - 12); x.closePath(); x.fill(); }
    for (let u = 40; u < w - 30; u += 130) { x.fillStyle = '#6a4428'; x.fillRect(u, -HS.h + 16, 32, 12); }
    x.fillStyle = 'rgba(40,26,14,0.16)'; x.fillRect(w - 14, -HS.h, 14, HS.h);
    plankDoor(x, X(DOOR.X), DOOR.w, DOOR.h, '#6a4a30');
    // a small grille window
    const wx = X(-1560); x.fillStyle = '#6a4428'; x.fillRect(wx - 52, -270, 104, 84); x.fillStyle = '#2a1c12'; x.fillRect(wx - 44, -262, 88, 68);
    x.strokeStyle = '#8a6a40'; x.lineWidth = 3; for (let k = 1; k < 5; k++) { x.beginPath(); x.moveTo(wx - 44 + k * 17.6, -262); x.lineTo(wx - 44 + k * 17.6, -194); x.stroke(); }
    // the bench of packed earth by the door; the water jar; the palm-rib shade over the door on two poles
    x.fillStyle = '#c4a47c'; x.fillRect(X(BENCH.x0), -BENCH.h, BENCH.x1 - BENCH.x0, BENCH.h); x.fillStyle = '#d8bc94'; x.fillRect(X(BENCH.x0) - 4, -BENCH.h - 8, BENCH.x1 - BENCH.x0 + 8, 10);
    x.fillStyle = '#9a5634'; x.beginPath(); x.ellipse(X(-1470), -40, 30, 38, 0, 0, K.TAU); x.fill(); x.fillRect(X(-1470) - 12, -96, 24, 20);
    for (const px of [-1440, -1040]) { x.fillStyle = '#6a4428'; x.fillRect(X(px) - 5, -300, 10, 300); }
    x.fillStyle = '#9a8a5a'; x.beginPath(); x.moveTo(X(-1460), -300); x.lineTo(X(-1020), -300); x.lineTo(X(-1010), -282); x.lineTo(X(-1470), -282); x.closePath(); x.fill();
    x.strokeStyle = '#7a6a40'; x.lineWidth = 2; for (let u = X(-1460); u < X(-1020); u += 9) { x.beginPath(); x.moveTo(u, -300); x.lineTo(u + 4, -282); x.stroke(); }
  });
}
// the room inside, at night (painted once; the window is cut out: the sky behind it changes)
const RM = { X0: -1200, X1: 1100, h: 1060 }, RWN = { X: 60, top: -660, sill: -440, w: 170 }, NICHE = { X: -200, Y: -406 };
const BED = { x0: -340, x1: 130, Y: GY - 30, top: GY - 116 };
const HX = BED.x0 + 92, HY = BED.top - 0.055 * MH;
function paintRoom() {
  return sprite(RM.X0, RM.X1, RM.h, (x, w) => {
    const X = (v) => v - RM.X0, col = '#cfa884';
    x.fillStyle = col; x.fillRect(0, -RM.h, w, RM.h + 6); wallTex(x, 0, w, RM.h, col, 401, 220);
    x.fillStyle = '#a8805c'; x.fillRect(0, -200, w, 206); wallTex(x, 0, w, 200, '#a8805c', 409, 160);
    x.fillStyle = K.rgba('#5a3a24', 0.4); x.fillRect(0, -204, w, 5);
    const cg = x.createLinearGradient(0, -RM.h, 0, -880); cg.addColorStop(0, '#1e140e'); cg.addColorStop(1, '#3a2618');
    x.fillStyle = cg; x.fillRect(0, -RM.h, w, RM.h - 880);
    x.fillStyle = '#3e2a1c'; x.fillRect(0, -930, w, 50);
    for (let u = 30; u < w; u += 140) { x.fillStyle = '#5a3c26'; x.beginPath(); x.roundRect(u, -884, 46, 28, 6); x.fill(); x.fillStyle = K.rgba('#000000', 0.2); x.fillRect(u + 4, -856, 40, 10); }
    const { X: wx, top: wt, sill: ws, w: ww } = RWN, r = ww / 2, cx = X(wx);
    const arch = (pad) => { x.beginPath(); x.moveTo(cx - r - pad, ws + pad); x.lineTo(cx - r - pad, wt + r); x.arc(cx, wt + r, r + pad, Math.PI, 0); x.lineTo(cx + r + pad, ws + pad); x.closePath(); };
    arch(20); x.fillStyle = '#e2c49c'; x.fill(); arch(9); x.fillStyle = '#5a3a24'; x.fill();
    x.globalCompositeOperation = 'destination-out'; arch(0); x.fill(); x.globalCompositeOperation = 'source-over';
    x.strokeStyle = '#5a3a24'; x.lineWidth = 6; x.beginPath(); x.moveTo(cx, wt + 6); x.lineTo(cx, ws); x.moveTo(cx - r, ws - 110); x.lineTo(cx + r, ws - 110); x.stroke();
    for (const s of [-1, 1]) { x.fillStyle = '#6e4a2e'; x.beginPath(); x.roundRect(cx + s * (r + 22) - (s < 0 ? 54 : 0), wt + 50, 54, ws - wt - 50, 4); x.fill(); }
    x.fillStyle = '#7a5236'; x.fillRect(cx - r - 34, ws + 8, ww + 68, 16);
    // the lamp niche over the bed's head; a peg with his head-cloth; a shelf with a jug and a bowl
    x.fillStyle = '#e0bc94'; x.beginPath(); x.roundRect(X(NICHE.X) - 64, -560, 128, 170, [64, 64, 6, 6]); x.fill();
    x.fillStyle = '#2a1a10'; x.beginPath(); x.roundRect(X(NICHE.X) - 50, -546, 100, 150, [50, 50, 2, 2]); x.fill();
    x.fillStyle = '#5a3a24'; x.fillRect(X(NICHE.X) - 70, -394, 140, 10);
    x.fillStyle = '#5a3a24'; x.fillRect(X(-560), -560, 14, 10);
    x.fillStyle = '#efe6d2'; x.beginPath(); x.moveTo(X(-576), -552); x.lineTo(X(-526), -552); x.lineTo(X(-520), -420); x.lineTo(X(-582), -420); x.closePath(); x.fill();
    woodRect(x, X(-860), -500, 240, 18, '#7a5232', 3);
    x.fillStyle = '#9a5634'; x.beginPath(); x.ellipse(X(-800), -536, 26, 34, 0, 0, K.TAU); x.fill(); x.fillRect(X(-800) - 10, -580, 20, 16);
    x.fillStyle = '#b07a4a'; x.beginPath(); x.ellipse(X(-700), -510, 40, 12, 0, 0, K.TAU); x.fill();
    // his hoe leaning in the corner by the door
    x.save(); x.translate(X(-980), 0); x.rotate(0.1); x.fillStyle = '#8a6440'; x.fillRect(-6, -300, 12, 300); x.fillStyle = '#7a7a78'; x.beginPath(); x.moveTo(-6, -300); x.lineTo(40, -310); x.lineTo(40, -262); x.lineTo(-6, -276); x.closePath(); x.fill(); x.restore();
    plankDoor(x, X(-760), 150, 300, '#6a4428');
  });
}
// an acacia (thorn tree / bush): a short trunk, branches spreading out flat, small leaves and pale thorns
function paintAcacia(seed, wd, ht) {
  const [c, x] = K.mk(wd * PS, ht * PS); x.setTransform(PS, 0, 0, PS, 0, 0);
  const bx = wd / 2, by = ht - 4;
  const branch = (x0, y0, ang, len, wdt, d) => {
    const x1 = x0 + Math.cos(ang) * len, y1 = y0 + Math.sin(ang) * len;
    x.strokeStyle = '#4a3424'; x.lineWidth = wdt; x.lineCap = 'round';
    x.beginPath(); x.moveTo(x0, y0); x.quadraticCurveTo((x0 + x1) / 2 + 8 * Math.sin(seed + d), (y0 + y1) / 2, x1, y1); x.stroke();
    // thorns along the branch
    x.strokeStyle = '#efe2c4'; x.lineWidth = 1.4;
    for (let k = 1; k < 5; k++) { const u = k / 5, px = K.lerp(x0, x1, u), py = K.lerp(y0, y1, u), s = (k % 2 ? 1 : -1); x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(ang + s * 1.2) * 9, py + Math.sin(ang + s * 1.2) * 9); x.stroke(); }
    if (d < 3) for (let k = 0; k < 2; k++) branch(x1, y1, ang + (k ? 0.5 : -0.5) + (K.rnd(d * 7 + k, seed) - 0.5) * 0.4, len * 0.68, wdt * 0.62, d + 1);
    else for (let k = 0; k < 4; k++) { x.fillStyle = K.shade('#5a6e3a', (K.rnd(k + d * 11 + Math.floor(x1), seed) - 0.5) * 0.3); x.beginPath(); x.ellipse(x1 + (k - 1.5) * 9, y1 - 4 - (k % 2) * 5, 13, 7, 0, 0, K.TAU); x.fill(); }
  };
  branch(bx, by, -Math.PI / 2, ht * 0.32, 12, 0);
  branch(bx, by - ht * 0.2, -Math.PI / 2 - 0.7, ht * 0.26, 8, 1);
  branch(bx, by - ht * 0.2, -Math.PI / 2 + 0.7, ht * 0.26, 8, 1);
  return { c, w: wd, h: ht };
}
const BUSHES = [[1760, FB - 20, 0, 1.0], [2160, GY + 130, 1, 0.9], [2520, FB - 4, 0, 1.15], [3040, GY - 50, 1, 0.85], [3320, GY + 150, 0, 1.0], [3660, FB + 10, 1, 1.1], [1340, FB - 30, 1, 0.75]];
const ROCK = { X: 2880, top: 0.2 * MH };
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H);
  A.house = paintHouse(); A.room = paintRoom(); A.floor = paintFloor('#8a6a4c', 611);
  A.bush = [paintAcacia(11, 520, 360), paintAcacia(23, 440, 300)];
  A.clouds = K.paintSky({ w: 2160, h: 900, seed: 77, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.2, y1: 0.8, cover: 0.3, col: '#c9cfdc', lit: '#ffffff', litBottom: 0.75, sx: 700, sy: 70, flat: false } });
}

// ------------------------------------------------------------------ the landscape, drawn per frame
function silPalm(ctx, x, y, h, sway, col) {
  ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = Math.max(1.5, h * 0.045);
  const tx = x + sway * h * 0.12, ty = y - h;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + sway * h * 0.02, y - h * 0.5, tx, ty); ctx.stroke();
  for (let k = 0; k < 9; k++) {
    const a = -Math.PI / 2 + (k / 8 - 0.5) * 3.5 + sway * 0.08, L = h * (0.34 + 0.06 * (k % 3));
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.6 + L * 0.28;
    ctx.beginPath(); ctx.moveTo(tx, ty); ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.6, ty + Math.sin(a) * L * 0.6 - L * 0.12, ex, ey);
    ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.5, ty + Math.sin(a) * L * 0.5 + L * 0.02, tx, ty + 2); ctx.fill();
  }
  ctx.restore();
}
function palm(ctx, cam, t, X, Y, h, ph, P) {
  const [px, py, z] = K.proj(cam, X, Y, 1), hh = h * z;
  if (px < -400 * z || px > W + 400 * z) return;
  const sway = Math.sin(t * 0.8 + ph) * 0.5 + Math.sin(t * 1.9 + ph) * 0.2 - 2.2 * P.storm;
  const leaf = '#55703e', leafD = K.shade(leaf, -0.25), tx = px + 18 * z + sway * 6 * z, ty = py - hh;
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#7a5a3c'; ctx.lineWidth = 24 * z;
  ctx.beginPath(); ctx.moveTo(px, py); ctx.quadraticCurveTo(px + 30 * z, py - hh * 0.5, tx, ty); ctx.stroke();
  for (let k = 0; k < 11; k++) {
    const a = -Math.PI / 2 + (k / 10 - 0.5) * 3.6 + sway * 0.05 * (k % 2 ? 1 : -1), L = (160 + 40 * (k % 3)) * z;
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.55 + L * 0.32;
    ctx.fillStyle = k % 2 ? leaf : leafD; ctx.beginPath(); ctx.moveTo(tx, ty);
    ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.6, ty + Math.sin(a) * L * 0.6 - L * 0.16, ex, ey);
    ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.5, ty + Math.sin(a) * L * 0.5 + L * 0.03, tx, ty + 4 * z); ctx.fill();
  }
  ctx.restore();
}
function bushAt(ctx, cam, t, [X, Y, v, sc], P) {
  const B = A.bush[v], [px, py, z] = K.proj(cam, X, Y, 1), w = B.w * sc * z, h = B.h * sc * z;
  if (px + w / 2 < -20 || px - w / 2 > W + 20) return;
  const sk = -0.22 * P.storm * (0.8 + 0.2 * Math.sin(t * 7 + X)) + 0.02 * Math.sin(t * 1.3 + X);
  ctx.save(); ctx.translate(px, py); ctx.transform(1, 0, sk, 1, 0, 0);
  ctx.fillStyle = K.rgba('#2a1a10', 0.18); ctx.beginPath(); ctx.ellipse(0, 0, w * 0.3, 8 * z, 0, 0, K.TAU); ctx.fill();
  ctx.drawImage(B.c, -w / 2, -h, w, h); ctx.restore();
}
function rock(ctx, cam, X, Y, w, h, col) {
  const [x0, y0, z] = K.proj(cam, X - w / 2, Y, 1), ww = w * z, hh = h * z;
  if (x0 > W || x0 + ww < 0) return;
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(x0 - 4 * z, y0 - hh * 0.8, x0 + ww * 0.18, y0 - hh); ctx.lineTo(x0 + ww * 0.82, y0 - hh * 1.02);
  ctx.quadraticCurveTo(x0 + ww + 6 * z, y0 - hh * 0.7, x0 + ww, y0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.rgba('#fff4e0', 0.25); ctx.fillRect(x0 + ww * 0.2, y0 - hh, ww * 0.6, 4 * z);
  ctx.fillStyle = K.rgba('#2a1a10', 0.2); ctx.fillRect(x0, y0 - hh * 0.25, ww, hh * 0.25);
}
function landscape(ctx, cam, t, P, items, o = {}) {
  const z = cam.z, hz = cam.hy + HZ * z;
  const g = ctx.createLinearGradient(0, Math.min(0, hz - 1500), 0, hz);
  g.addColorStop(0, P.top); g.addColorStop(0.55, P.mid); g.addColorStop(0.88, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, hz + 2);
  const sx = P.sunX * W - cam.x * 0.02, sy = hz - P.sunY;
  if (P.sunA > 0.01) { K.glow(ctx, sx, sy, 560, P.glowC, 0.32 * P.sunA); K.sun(ctx, sx, sy, 30, P.sunA, { col: '#fff3d6', halo: P.glowC }); }
  const c = A.clouds, cw = c.width, drift = -(t * (8 + 60 * P.storm) + cam.x * 0.03);
  if (P.cloudA > 0.02) { ctx.save(); ctx.globalAlpha = P.cloudA; for (let x = ((drift % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(c, x, hz - 1400, cw, c.height); ctx.restore(); }
  // far hills, the far village and palm groves on the horizon (parallax)
  const zp = 1 + (z - 1) * 0.12;
  ctx.fillStyle = P.hill; ctx.beginPath(); ctx.moveTo(0, hz + 4);
  for (let px = 0; px <= W + 12; px += 12) { const X = (px - cam.cx) / zp + cam.x * 0.12; ctx.lineTo(px, hz - (36 + 130 * K.fbm1(X / 900, 5, 3)) * zp); }
  ctx.lineTo(W, hz + 4); ctx.closePath(); ctx.fill();
  const zf = 1 + (z - 1) * 0.3;
  for (let i = 0; i < 40; i++) {
    const X = -4000 + i * 200 + K.rr(i, 3, -40, 40), px = cam.cx + (X - cam.x * 0.3) * zf, base = hz + 6 * zf;
    if (px < -200 || px > W + 200) continue;
    if (X < -800 || (X > 200 && X < 1200)) { const w = K.rr(i, 4, 60, 120) * zf, h = K.rr(i, 5, 30, 70) * zf; ctx.fillStyle = P.far; ctx.fillRect(px, base - h, w, h + 2); }
    if (K.rnd(i, 6) < 0.55) silPalm(ctx, px + 30 * zf, base, K.rr(i, 7, 90, 150) * zf, 0.3 * Math.sin(t * 0.6 + i) - P.storm, P.far);
  }
  K.haze(ctx, hz - 20, 100 * zf, P.low, P.hazeA);
  // the ground
  const gg = ctx.createLinearGradient(0, hz, 0, H); gg.addColorStop(0, K.shade(P.ground, 0.05)); gg.addColorStop(1, P.groundD);
  ctx.fillStyle = gg; ctx.fillRect(0, hz, W, H - hz);
  field(ctx, cam, t, P);
  // the path through the scrub (beyond the field)
  const [pa] = K.proj(cam, 1350, 0, 1);
  if (pa < W) { const [, y0] = K.proj(cam, 0, GY - 40, 1), [, y1] = K.proj(cam, 0, GY + 40, 1); ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = K.shade(P.ground, 0.2); ctx.fillRect(Math.max(0, pa), y0, W, y1 - y0); ctx.restore(); }
  for (let i = 0; i < 70; i++) {
    const X = -2000 + i * 90 + K.rr(i, 61, 0, 60), Y = FB - 20 + Math.pow(K.rnd(i, 62), 1.2) * 420, [px, py] = K.proj(cam, X, Y, 1), r = (3 + 5 * K.rnd(i, 63)) * z;
    if (px < -20 || px > W + 20 || (X > -950 && X < 1300 && Y < GY + 240)) continue;
    ctx.fillStyle = K.rgba(K.rnd(i, 64) < 0.5 ? K.shade(P.ground, -0.3) : K.shade(P.ground, 0.25), 0.5); ctx.beginPath(); ctx.ellipse(px, py, r * 1.6, r * 0.7, 0, 0, K.TAU); ctx.fill();
  }
  const L = light(P), list = [];
  list.push({ Y: FB - 3, f: () => { spriteAt(ctx, cam, A.house); doorOpen(ctx, cam, o.door ?? 0); } });
  for (const [X, h, ph] of [[-960, 640, 0], [-260, 600, 1.4], [520, 660, 2.2], [1220, 580, 0.7]]) list.push({ Y: FB - 8, f: () => palm(ctx, cam, t, X, FB - 8, h, ph, P) });
  for (const b of BUSHES) list.push({ Y: b[1], f: () => bushAt(ctx, cam, t, b, P) });
  for (const [X, Y, w, h] of [[1580, GY + 80, 70, 30], [2300, FB + 10, 90, 40], [3180, GY + 60, 60, 26], [3480, FB + 4, 110, 46]]) list.push({ Y, f: () => rock(ctx, cam, X, Y, w, h, '#a89074') });
  list.push({ Y: GY - 12, f: () => rock(ctx, cam, ROCK.X + 40, GY + 4, 230, ROCK.top + 4, '#a08a70') });
  if (o.hoe) list.push({ Y: FB + 2, f: () => hoeAgainstWall(ctx, cam) });
  for (const it of items) list.push(it.f ? it : { Y: it.Y, f: () => man(ctx, cam, it, L, P) });
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  finish(ctx, cam, t, P);
}
// the field: young green rows, then the soil he is turning over, then rough ground; a small water channel behind
function field(ctx, cam, t, P) {
  const z = cam.z, X0 = -950, X1 = 1300, [a] = K.proj(cam, X0, 0, 1), [b] = K.proj(cam, X1, 0, 1);
  if (b < 0 || a > W) return;
  const [, cy] = K.proj(cam, 0, FB - 34, 1);
  ctx.fillStyle = K.mix(P.mid, P.hor, 0.4); ctx.fillRect(a, cy, b - a, 7 * z);
  ctx.fillStyle = K.rgba('#ffffff', 0.25); for (let k = 0; k < 14; k++) { const xx = K.lerp(a, b, ((k * 0.0713 + t * 0.02) % 1)); ctx.fillRect(xx, cy + 2 * z, 30 * z, 2 * z); }
  const [split] = K.proj(cam, -150, 0, 1), [split2] = K.proj(cam, 330, 0, 1);
  { const [, ty0] = K.proj(cam, 0, FB - 20, 1), [, ty1] = K.proj(cam, 0, GY + 230, 1), hg = ctx.createLinearGradient(split - 80 * z, 0, split2 + 80 * z, 0), dc = K.shade(P.groundD, -0.18);
    hg.addColorStop(0, K.rgba(dc, 0)); hg.addColorStop(0.15, K.rgba(dc, 0.42)); hg.addColorStop(0.85, K.rgba(dc, 0.42)); hg.addColorStop(1, K.rgba(dc, 0));
    ctx.fillStyle = hg; ctx.fillRect(split - 80 * z, ty0, split2 - split + 160 * z, ty1 - ty0);
    for (let i = 0; i < 60; i++) { const X = -150 + K.rnd(i, 81) * 480, Y = FB - 16 + Math.pow(K.rnd(i, 82), 1.2) * 240, [px, py] = K.proj(cam, X, Y, 1), r = (2 + 4 * K.rnd(i, 83)) * z * (0.6 + (Y - FB) / 300); ctx.fillStyle = K.rgba(K.shade(P.groundD, -0.35), 0.5); ctx.beginPath(); ctx.ellipse(px, py, r * 1.5, r * 0.8, 0, 0, K.TAU); ctx.fill(); } }
  for (let r = 0; r < 16; r++) {
    const Y = FB - 20 + Math.pow(r / 15, 1.25) * 250, [, y] = K.proj(cam, 0, Y, 1), th = (2 + r * 0.35) * z;
    ctx.fillStyle = K.rgba('#3a2414', 0.28); ctx.fillRect(a, y, b - a, th);
    ctx.fillStyle = K.rgba('#fff0d8', 0.16); ctx.fillRect(a, y - th, b - a, th * 0.7);
    for (let X = X0 + 20 + (r % 2) * 30; X < -170; X += 60) {
      const [px] = K.proj(cam, X, 0, 1); if (px < -20 || px > W + 20) continue;
      const h = (8 + r * 1.3) * z, sw = Math.sin(t * 1.4 + X * 0.05 + r) * 2 * z;
      ctx.strokeStyle = K.shade('#5e8a3a', (K.rnd(r * 100 + X, 3) - 0.5) * 0.3); ctx.lineWidth = (1.6 + r * 0.12) * z;
      ctx.beginPath(); ctx.moveTo(px - h * 0.6 + sw, y - h); ctx.quadraticCurveTo(px, y - h * 0.3, px, y); ctx.quadraticCurveTo(px, y - h * 0.3, px + h * 0.6 + sw, y - h); ctx.stroke();
    }
  }
}
function doorOpen(ctx, cam, u) {
  if (u <= 0.01) return;
  const z = cam.z, [x0, y0] = K.proj(cam, DOOR.X - DOOR.w / 2, FB - DOOR.h, 1), [x1, y1] = K.proj(cam, DOOR.X + DOOR.w / 2, FB, 1);
  ctx.fillStyle = '#24170f'; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  ctx.fillStyle = '#6a4a30'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + (x1 - x0) * (1 - 0.75 * u), y0 + 12 * z * u); ctx.lineTo(x0 + (x1 - x0) * (1 - 0.75 * u), y1 - 6 * z * u); ctx.lineTo(x0, y1); ctx.closePath(); ctx.fill();
}
function hoeAgainstWall(ctx, cam) {
  const [bx, by, z] = K.proj(cam, -1405, FB - 2, 1);
  ctx.save(); ctx.translate(bx, by); ctx.rotate(-0.14); ctx.fillStyle = '#8a6440'; ctx.fillRect(-4 * z, -270 * z, 8 * z, 270 * z);
  ctx.fillStyle = '#7a7a78'; ctx.beginPath(); ctx.moveTo(-4 * z, -270 * z); ctx.lineTo(36 * z, -280 * z); ctx.lineTo(36 * z, -236 * z); ctx.lineTo(-4 * z, -248 * z); ctx.closePath(); ctx.fill(); ctx.restore();
}
function finish(ctx, cam, t, P) {
  grade(ctx, P.grade, P.gA);
  if (P.heat > 0.02) {   // the noon heat trembling over the ground
    const hz = cam.hy + HZ * cam.z;
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let k = 0; k < 6; k++) { const y = hz - 30 + k * 22 + 6 * Math.sin(t * 3 + k); ctx.fillStyle = K.rgba('#fff4dc', 0.05 * P.heat); ctx.beginPath(); ctx.moveTo(0, y); for (let x = 0; x <= W; x += 40) ctx.lineTo(x, y + 4 * Math.sin(x * 0.03 + t * 4 + k)); ctx.lineTo(W, y + 10); ctx.lineTo(0, y + 10); ctx.closePath(); ctx.fill(); }
    ctx.restore();
  }
  if (P.storm > 0.02) {  // the dust wind: a brown veil, streaks of sand blowing towards the left, grains
    ctx.save(); ctx.globalAlpha = 0.33 * P.storm; ctx.fillStyle = '#c89a68'; ctx.fillRect(0, 0, W, H); ctx.restore();
    ctx.save(); ctx.globalCompositeOperation = 'source-over';
    for (let i = 0; i < 90; i++) {
      const sp = 900 + 700 * K.rnd(i, 71), y = 300 + K.rnd(i, 72) * 1600, len = 60 + 160 * K.rnd(i, 73), x = W + 200 - ((K.rnd(i, 74) * (W + 600) + t * sp) % (W + 600));
      ctx.strokeStyle = K.rgba(i % 3 ? '#e8c89a' : '#a87a4a', (0.25 + 0.3 * K.rnd(i, 75)) * P.storm); ctx.lineWidth = 1.5 + 2 * K.rnd(i, 76);
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len, y - len * 0.08); ctx.stroke();
    }
    for (let k = 0; k < 4; k++) { const x = W - ((t * (300 + k * 80) + k * 420) % (W + 1400)) + 400; ctx.globalAlpha = 0.25 * P.storm; ctx.drawImage(K.glowSprite('#d8b080'), x - 700, 900 + k * 220, 1400, 420); }
    ctx.restore();
  }
  if (P.dust > 0.02) K.motes(ctx, t, { n: 24, y0: 500, y1: 1700, col: '#ffe8bf', a: P.dust, r: [1.2, 3], rise: 8, seed: 93 });
}

// ------------------------------------------------------------------ the hoe
// near hand = grip on the handle; the far hand higher up the handle; the blade at the far end
const HOE = { L: 0.78 };
function hoeLine(grip, blade) { const d = [blade[0] - grip[0], blade[1] - grip[1]], n = Math.hypot(...d); return { grip, blade, far: [grip[0] - (d[0] / n) * 0.16, grip[1] - (d[1] / n) * 0.16], top: [grip[0] - (d[0] / n) * (HOE.L - n), grip[1] - (d[1] / n) * (HOE.L - n)] }; }
function drawHoe(ctx, x, y, s, f, hl, side = 1) {
  const P = (p) => [x + f * p[0] * s, y + p[1] * s];
  const [tx, ty] = P(hl.top), [bx, by] = P(hl.blade);
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#8a6440'; ctx.lineWidth = 0.02 * s; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(bx, by); ctx.stroke();
  // the iron blade, square to the handle, turned towards the man (an adze-like field hoe)
  const dl = [hl.blade[0] - hl.top[0], hl.blade[1] - hl.top[1]], n0 = Math.hypot(...dl), d = [dl[0] / n0, dl[1] / n0], nl = [-d[1] * side, d[0] * side];
  const D = [f * d[0], d[1]], N = [f * nl[0], nl[1]], q = (u, v) => [bx + D[0] * u * s + N[0] * v * s, by + D[1] * u * s + N[1] * v * s];
  const pts = [q(-0.035, -0.012), q(0.012, -0.012), q(0.022, 0.12), q(-0.045, 0.12)];
  ctx.fillStyle = '#6f6f6c'; ctx.beginPath(); ctx.moveTo(...pts[0]); for (const p of pts.slice(1)) ctx.lineTo(...p); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#ffffff', 0.35); ctx.lineWidth = 0.008 * s; ctx.beginPath(); ctx.moveTo(...q(0.02, 0.115)); ctx.lineTo(...q(-0.043, 0.115)); ctx.stroke();
  ctx.fillStyle = '#5a5a58'; ctx.beginPath(); ctx.arc(bx, by, 0.016 * s, 0, K.TAU); ctx.fill();
  ctx.restore();
}
// the hoeing stroke: lift (blade up behind the head), strike (blade into the soil in front), pull back
const HP = 1.7;
function hoeAt(ph) {
  const LIFT = { g: [0.12, -0.86], b: [-0.02, -1.22] }, STRIKE = { g: [0.24, -0.42], b: [0.56, -0.02] }, PULL = { g: [0.2, -0.46], b: [0.44, -0.02] };
  let g, b, lean;
  if (ph < 0.45) { const u = K.ease.inOutSine(ph / 0.45); g = mixP(PULL.g, LIFT.g, u); b = mixP(PULL.b, LIFT.b, u); lean = K.lerp(0.22, 0.02, u); }
  else if (ph < 0.58) { const u = K.ease.inCubic((ph - 0.45) / 0.13); g = mixP(LIFT.g, STRIKE.g, u); b = mixP(LIFT.b, STRIKE.b, u); lean = K.lerp(0.02, 0.26, u); }
  else { const u = K.ease.inOutSine((ph - 0.58) / 0.42); g = mixP(STRIKE.g, PULL.g, u); b = mixP(STRIKE.b, PULL.b, u); lean = K.lerp(0.26, 0.22, u); }
  return { hl: hoeLine(g, b), lean };
}
// the farmer's states through the film
const XW = 140;
function farmer(t) {
  const a = { X: XW, Y: GY + 20, facing: 1, look: LK.M, sc: 1 };
  // S1: out of his door with the hoe on his shoulder, to the field
  if (t < 10.6) {
    a.X = DOOR.X; a.Y = GY;
    if (t < 5.9) { a.alpha = 0; a.pose = K.standPose({}); return a; }
    if (t < 6.7) { const u = io(t, 5.9, 6.7); a.alpha = K.clamp((t - 5.9) / 0.3); a.Y = K.lerp(FB + 8, GY, u); a.sc = K.lerp(0.93, 1, u); walk(a, (t - 5.9) * 90, 0.04); }
    else { a.X = DOOR.X + 115 * (t - 6.7); walk(a, 72 + (t - 6.7) * 115, 0.05); }
    const carry = hoeLine([0.14, -0.7], [-0.45, -1.1]);
    a.pose.hands[1] = carry.grip; a.extra = (ctx, x, y, s) => drawHoe(ctx, x, y, s, a.facing, carry, -1);
    return a;
  }
  // S2: noon in the field: hoeing; the rest; back to work
  if (t < 21.2) {
    const work = t < 15.6 || t > 19.9, ph = (((t - 10.6) % HP) + HP) % HP / HP;
    if (work) {
      const w = t > 19.9 ? io(t, 19.9, 20.3) : 1, h = hoeAt(t > 19.9 ? ((t - 19.9 + 0.45 * HP) % HP) / HP : ph);
      const restHl = hoeLine([0.16, -0.62], [0.3, -0.02]);
      const hl = w < 1 ? hoeLine(mixP(restHl.grip, h.hl.grip, w), mixP(restHl.blade, h.hl.blade, w)) : h.hl;
      a.pose = K.standPose({ lean: K.lerp(0.04, h.lean, w), hands: [hl.far, hl.grip], headTilt: 0.14 + breathe(t), feet: [[-0.09, 0, 0], [0.1, 0, 0]] });
      a.extra = (ctx, x, y, s) => drawHoe(ctx, x, y, s, a.facing, hl);
      return a;
    }
    // he stops: the blade down, both hands on the top of the handle; wipes his brow; breathes; hand on chest
    const stop = io(t, 15.6, 16.0), hl = hoeLine([0.16, -0.62], [0.3, -0.02]);
    const wipe = pulse(t, 16.4, 16.75, 17.4, 17.8), brow = [0.1, -0.9 + 0.02 * Math.sin((t - 16.75) * 9) * pulse(t, 16.75, 16.8, 17.3, 17.4)];
    const heave = pulse(t, 17.7, 18.0, 18.6, 18.9) * (0.5 + 0.5 * Math.sin((t - 17.7) * 6)), chest = pulse(t, 18.9, 19.25, 19.6, 19.9);
    const nod = pulse(t, 19.2, 19.35, 19.5, 19.7);
    let hn = mixP(hl.grip, brow, wipe); hn = mixP(hn, CHEST, chest);
    a.pose = K.standPose({ lean: K.lerp(0.2, 0.03, stop) + 0.04 * heave + 0.04 * nod, hands: [mixP(hl.far, [0.15, -0.66], stop), hn], headTilt: 0.14 - 0.18 * wipe + 0.1 * heave + 0.1 * nod + breathe(t) * 2, feet: [[-0.09, 0, 0], [0.1, 0, 0]] });
    a.extra = (ctx, x, y, s) => drawHoe(ctx, x, y, s, a.facing, hl);
    return a;
  }
  // S4: dawn, on the bench by his door: his head in his hand; he looks at the field; hand on chest; he stands and goes
  if (t < 44.6 && t >= 29.0) {
    if (t < 37.0) {
      a.X = -1170; a.Y = FB + 24; const seat = (BENCH.h + 32) / MH;
      const head = io(t, 28.0, 28.6) * (1 - io(t, 32.9, 33.3)), look = pulse(t, 33.2, 33.6, 34.0, 34.4), low = io(t, 34.3, 34.6), chest = pulse(t, 34.6, 34.95, 35.3, 35.6);
      let hn = mixP([0.19, -0.16 - seat], [0.07, -0.72 - seat * 0.5], head); hn = mixP(hn, [0.07, -0.3 - seat], chest);
      const si = K.sitPose({ seat, lean: 0.1 + 0.1 * head + 0.05 * low - 0.06 * look, hands: [[0.17, -0.17 - seat], hn], headTilt: 0.1 + 0.18 * head - 0.12 * look + 0.14 * low * (1 - chest * 0.5) + breathe(t) });
      if (t < 35.7) { a.pose = si; return a; }
      const st = K.standPose({ lean: 0.04, headTilt: 0.06 }), u = io(t, 35.7, 36.2);
      if (t < 36.2) return { ...a, ...poseMix(si, st, u), Y: K.lerp(FB + 24, GY - 10, u) };
      a.Y = GY - 10; a.X = -1170 + 115 * (t - 36.2); return walk(a, (t - 36.2) * 115, 0.05);
    }
    // S5: the path in the dust wind
    a.Y = GY; a.X = 1650 + 92 * (t - 37.0) - 22 * K.clamp(t - 39.0, 0, 4);
    const storm = pulse(t, 37.6, 38.6, 43.2, 44.0);
    walk(a, 92 * (t - 37.0), 0.05 + 0.13 * storm, 0.62 - 0.14 * storm);
    a.pose.hands[1] = mixP(a.pose.hands[1], [0.1, -0.86], io(t, 38.4, 38.9) * (1 - io(t, 43.4, 43.9)));
    a.pose.headTilt += 0.12 * storm;
    const veil = io(t, 38.5, 38.9) * (1 - io(t, 43.4, 43.8));
    if (veil > 0.01) a.extra = (ctx, x, y, s) => faceCloth(ctx, x, y, s, a, veil);
    return a;
  }
  // S6: the thorn
  if (t >= 44.6 && t < 57.0) {
    a.Y = GY - 4;
    const XS = 2400, v = 110, tStop = 47.2, Xs = XS + v * (tStop - 44.6);
    if (t < tStop) { a.X = XS + v * (t - 44.6); return walk(a, v * (t - 44.6), 0.05); }
    if (t < 47.9) {   // he stops short, the foot lifted; he looks down at it
      a.X = Xs; const up = pulse(t, 47.2, 47.35, 47.6, 47.85), look = io(t, 47.3, 47.6);
      a.pose = K.standPose({ lean: 0.06 + 0.08 * look, hands: [[-0.04, -0.52], [0.06, -0.5]], headTilt: 0.1 + 0.25 * look, feet: [[-0.05, 0, 0], [0.07 - 0.03 * up, -0.11 * up, 0.35 * up]] });
      return a;
    }
    const XR = ROCK.X - 20;
    if (t < 48.8) { a.X = Xs + (XR - Xs) * K.clamp((t - 47.9) / 0.9); walk(a, (t - 47.9) * 100, 0.08, 0.36); a.pose.headTilt += 0.15; return a; }
    a.X = XR; a.Y = GY - 4;
    const seat = ROCK.top / MH, SF = [0.215, -seat - 0.01];
    const si = (hold, pull, chestU) => {
      let hn = mixP([0.19, -0.16 - seat], [SF[0] + 0.02, SF[1] - 0.02], hold); hn = mixP(hn, [SF[0] + 0.12, SF[1] - 0.14], pull); hn = mixP(hn, [0.07, -0.3 - seat], chestU);
      const hf = mixP([0.17, -0.17 - seat], [SF[0] - 0.02, SF[1] - 0.01], hold * (1 - chestU));
      return K.sitPose({ seat, lean: 0.12 + 0.18 * hold * (1 - chestU), hands: [hf, hn], headTilt: 0.12 + 0.24 * hold * (1 - chestU) + breathe(t) });
    };
    const hold = io(t, 49.3, 49.8) * (1 - io(t, 53.4, 53.9)), pull = pulse(t, 50.7, 51.4, 52.0, 52.4), chest = pulse(t, 54.0, 54.4, 54.9, 55.2);
    const sp = si(hold, pull, chest);
    if (t < 49.3) { const u = io(t, 48.8, 49.3); return { ...a, ...poseMix(K.standPose({ lean: 0.08, headTilt: 0.2 }), sp, u), thorn: true }; }
    if (t < 55.3) { a.pose = sp; a.extra = (ctx, x, y, s) => thorn(ctx, x, y, s, a, t, SF); return a; }
    const st = K.standPose({ lean: 0.04, headTilt: 0.06 }), u = io(t, 55.3, 55.8);
    if (t < 55.8) return { ...a, ...poseMix(sp, st, u) };
    a.X = XR + 110 * (t - 55.8); return walk(a, (t - 55.8) * 110, 0.05);
  }
  // S7: sunset: home past the field
  if (t >= 57.0) {
    a.Y = GY + 10; a.facing = -1; a.X = 980 - 92 * (t - 57.0);
    walk(a, 92 * (t - 57.0), 0.05);
    const chest = pulse(t, 58.2, 58.7, 60.4, 60.9); a.pose.hands[1] = mixP(a.pose.hands[1], CHEST, chest);
    return a;
  }
  a.alpha = 0; a.pose = K.standPose({}); return a;
}
// the head-cloth drawn across the lower face against the dust (nothing is drawn on the face)
function faceCloth(ctx, x, y, s, a, u) {
  const f = Math.sign(a.facing), hc = a.pose._hc; if (!hc) return;
  const cx = x + f * hc[0] * s, cy = y + hc[1] * s;
  ctx.save(); ctx.globalAlpha = u; ctx.fillStyle = LK.M.wrap;
  ctx.beginPath(); ctx.moveTo(cx - f * 0.05 * s, cy - 0.01 * s); ctx.quadraticCurveTo(cx + f * 0.02 * s, cy - 0.02 * s, cx + f * 0.062 * s, cy + 0.005 * s);
  ctx.quadraticCurveTo(cx + f * 0.06 * s, cy + 0.06 * s, cx + f * 0.02 * s, cy + 0.075 * s); ctx.quadraticCurveTo(cx - f * 0.04 * s, cy + 0.07 * s, cx - f * 0.06 * s, cy + 0.04 * s); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#000000', 0.14); ctx.lineWidth = 0.005 * s; ctx.beginPath(); ctx.moveTo(cx - f * 0.04 * s, cy + 0.03 * s); ctx.quadraticCurveTo(cx + f * 0.02 * s, cy + 0.02 * s, cx + f * 0.055 * s, cy + 0.035 * s); ctx.stroke();
  // the loose end flaps behind him in the wind
  const fl = Math.sin(performanceSafe(a, x) + 0) * 0.01;
  ctx.fillStyle = LK.M.wrap; ctx.beginPath(); ctx.moveTo(cx - f * 0.05 * s, cy + 0.0 * s); ctx.quadraticCurveTo(cx - f * 0.12 * s, cy + (0.02 + fl) * s, cx - f * 0.17 * s, cy + (0.05 + fl) * s); ctx.lineTo(cx - f * 0.05 * s, cy + 0.06 * s); ctx.closePath(); ctx.fill();
  ctx.restore();
}
function performanceSafe(a, x) { return (a.X || 0) * 0.05 + x * 0.001; }
// the thorn: a small pale spike in his foot; his fingers draw it out, it falls away
function thorn(ctx, x, y, s, a, t, SF) {
  const f = Math.sign(a.facing), H = a.pose._hands; if (!H) return;
  const foot = [x + f * (SF[0] + 0.035) * s, y + (SF[1] + 0.008) * s], hn = [x + f * H[1][0] * s, y + H[1][1] * s];
  const out = io(t, 50.9, 51.3), gone = io(t, 52.0, 52.15);
  let p0 = foot; if (out > 0) p0 = mixP(foot, [hn[0] + f * 0.01 * s, hn[1]], out);
  if (gone > 0) { const u = K.clamp((t - 52.0) / 0.6); p0 = [hn[0] + f * (0.01 + 0.25 * u) * s, hn[1] - 0.12 * s * u + 0.5 * s * u * u]; if (u >= 1) return; }
  const len = 0.03 * s, ang = out > 0 || gone > 0 ? -0.9 + 6 * gone : 0.6;
  ctx.save(); ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = Math.max(1.5, 0.006 * s); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p0[0] + f * Math.cos(ang) * len, p0[1] + Math.sin(ang) * len); ctx.stroke();
  ctx.strokeStyle = K.rgba('#f4e8cc', 0.8); ctx.lineWidth = Math.max(0.8, 0.0025 * s); ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p0[0] + f * Math.cos(ang) * len * 0.8, p0[1] + Math.sin(ang) * len * 0.8); ctx.stroke();
  ctx.restore();
}

// ------------------------------------------------------------------ the room at night (fever), drawn per frame
function bed(ctx, cam) {
  const P = (X, Y) => K.proj(cam, X, Y, 1), z = cam.z;
  const [b0, bt] = P(BED.x0, BED.top), [b1] = P(BED.x1, BED.top), [, by] = P(0, BED.Y);
  ctx.fillStyle = '#5a3620'; for (const lx of [BED.x0 + 14, BED.x1 - 30]) { const [px] = P(lx, 0); ctx.fillRect(px, bt + 34 * z, 16 * z, by - bt - 34 * z); }
  ctx.fillStyle = '#7a4a2a'; ctx.fillRect(b0, bt + 26 * z, b1 - b0, 18 * z); ctx.fillStyle = '#5a3420'; ctx.fillRect(b0, bt + 44 * z, b1 - b0, 6 * z);
  ctx.fillStyle = '#7a4a2a'; ctx.fillRect(b0 - 8 * z, bt - 64 * z, 16 * z, by - bt + 64 * z);
  ctx.fillStyle = '#e8dcc4'; ctx.beginPath(); ctx.roundRect(b0 + 4 * z, bt, b1 - b0 - 8 * z, 28 * z, 9 * z); ctx.fill();
  ctx.strokeStyle = K.rgba('#9a8a70', 0.5); ctx.lineWidth = 2 * z; for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(b0 + 6 * z, bt + k * 7 * z); ctx.lineTo(b1 - 6 * z, bt + k * 7 * z); ctx.stroke(); }
  const [px, py] = P(BED.x0 + 70, BED.top - 8); ctx.fillStyle = '#f4ecda'; ctx.beginPath(); ctx.ellipse(px, py, 56 * z, 17 * z, 0.04, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.rgba('#000000', 0.25); ctx.fillRect(b0, by - 6 * z, b1 - b0, 8 * z);
}
function blanket(ctx, cam, x0, x1, base, hgt, col, stripe) {
  const pts = [];
  for (let i = 0; i <= 26; i++) { const v = i / 26, X = K.lerp(x0, x1, v), edge = K.smooth(K.clamp(v / 0.08)) * K.smooth(K.clamp((1 - v) / 0.05)); pts.push(K.proj(cam, X, base - hgt(v) * edge, 1)); }
  const [bxL, byL] = K.proj(cam, x0 - 4, BED.top + 28, 1), [bxR, byR] = K.proj(cam, x1 + 4, BED.top + 32, 1);
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(bxL, byL); pts.forEach((p) => ctx.lineTo(p[0], p[1])); ctx.lineTo(bxR, byR); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = stripe; ctx.lineWidth = 2.5 * cam.z;
  for (let k = 1; k <= 3; k++) { ctx.beginPath(); pts.forEach((p, i) => { const y = Math.min(p[1] + k * 8 * cam.z, byL); i ? ctx.lineTo(p[0], y) : ctx.moveTo(p[0], y); }); ctx.stroke(); }
}
// he lies with the fever: shivering, he pulls the blanket up to his chin, his hand on his brow, then on his chest
function sleeper(ctx, cam, t) {
  const P = (X, Y) => K.proj(cam, X, Y, 1), s = MH * cam.z, lk = LKS, M = (u, v) => [HX + u * MH, BED.top + v * MH];
  const shiver = pulse(t, 20.8, 21.2, 25.6, 26.6), tr = 0.0035 * shiver * Math.sin(t * 47) * MH;
  const pull = io(t, 21.8, 22.6), brow = pulse(t, 25.3, 25.9, 26.9, 27.4), chest = io(t, 27.3, 27.8), turnH = pulse(t, 23.4, 23.8, 24.6, 25.0);
  const x0 = HX + K.lerp(0.13, 0.045, pull) * MH, br = 0.004 * Math.sin(t * 1.3) * MH;
  const sh = M(0.12, -0.07);
  let el = M(0.29, -0.095), hand = M(0.44, -0.085);
  el = mixP(el, M(0.25, -0.1), pull); hand = mixP(hand, [x0 + 0.03 * MH, BED.top - 0.115 * MH], pull * (1 - chest));
  el = mixP(el, M(0.2, -0.2), brow); hand = mixP(hand, M(0.0, -0.16), brow);
  el = mixP(el, M(0.32, -0.1), chest * (1 - brow)); hand = mixP(hand, M(0.17, -0.125), chest * (1 - brow));
  const Ps = P(...sh), Pe = P(...el), Ph = P(...hand);
  ctx.lineCap = 'round'; ctx.strokeStyle = K.shade(lk.robe, -0.15); ctx.lineWidth = 0.07 * s;
  ctx.beginPath(); ctx.moveTo(...Ps); ctx.lineTo(...Pe); ctx.stroke();
  blanket(ctx, cam, x0, BED.x1 - 8, BED.top + 4, (v) => MH * 0.045 + br + tr + MH * (0.04 * Math.exp(-(((v - 0.2) / 0.17) ** 2)) + 0.032 * Math.exp(-(((v - 0.9) / 0.06) ** 2))), '#3f5e7a', '#6a8aa8');
  const [hx, hy] = P(HX, HY + tr * 0.5), tilt = -0.12 * turnH + 0.1 * brow + 0.04 * shiver * Math.sin(t * 31);
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(-Math.PI / 2 + tilt); ctx.scale(s, s);
  ctx.fillStyle = K.shade(lk.skin, -0.12); ctx.fillRect(-0.025, 0.03, 0.045, 0.06);
  ctx.fillStyle = lk.skin; ctx.beginPath(); ctx.ellipse(0, 0, 0.05, 0.064, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = lk.beard; ctx.beginPath(); ctx.moveTo(-0.022, 0.006); ctx.quadraticCurveTo(-0.01, 0.07, 0.03, 0.068); ctx.quadraticCurveTo(0.055, 0.06, 0.052, 0.028);
  ctx.quadraticCurveTo(0.045, 0.034, 0.03, 0.03); ctx.quadraticCurveTo(0.0, 0.03, -0.006, 0.0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e8dcc4'; ctx.beginPath(); ctx.ellipse(-0.004, -0.03, 0.052, 0.04, 0, Math.PI, K.TAU); ctx.fill();
  ctx.restore();
  // the forearm and the hand on top of the blanket
  ctx.lineCap = 'round'; ctx.strokeStyle = lk.robe; ctx.lineWidth = 0.068 * s;
  ctx.beginPath(); ctx.moveTo(...Pe); ctx.lineTo(...Ph); ctx.stroke();
  ctx.strokeStyle = K.rgba('#000000', 0.18); ctx.lineWidth = 0.01 * s; ctx.beginPath(); ctx.moveTo(Pe[0], Pe[1] + 0.02 * s); ctx.lineTo(Ph[0], Ph[1] + 0.02 * s); ctx.stroke();
  ctx.fillStyle = lk.skin; ctx.beginPath(); ctx.ellipse(Ph[0], Ph[1] + tr * cam.z * 0.5, 0.028 * s, 0.022 * s, Math.atan2(Ph[1] - Pe[1], Ph[0] - Pe[0]), 0, K.TAU); ctx.fill();
}
function roomSet(ctx, cam, t) {
  const z = cam.z, dawn = io(t, 27.4, 29.4), lamp = 1 - 0.55 * io(t, 26.4, 29.0);
  ctx.fillStyle = '#120c08'; ctx.fillRect(0, 0, W, H);
  // the sky through the window: night, then the first light
  const [wx0, wy0] = K.proj(cam, RWN.X - RWN.w / 2, FB + RWN.top, 1), [wx1, wy1] = K.proj(cam, RWN.X + RWN.w / 2, FB + RWN.sill, 1);
  const sg = ctx.createLinearGradient(0, wy0, 0, wy1); sg.addColorStop(0, K.mix('#0a1030', '#4a5a96', dawn)); sg.addColorStop(1, K.mix('#1e2654', '#f0b088', dawn));
  ctx.fillStyle = sg; ctx.fillRect(wx0, wy0, wx1 - wx0, wy1 - wy0);
  ctx.fillStyle = '#fff6e2'; for (let i = 0; i < 14; i++) { ctx.globalAlpha = (1 - dawn) * (0.5 + 0.5 * Math.sin(t * 2 + i * 1.7)); ctx.beginPath(); ctx.arc(K.lerp(wx0, wx1, K.rnd(i, 51)), K.lerp(wy0, wy1, K.rnd(i, 52) * 0.6), 1.6 * z, 0, K.TAU); ctx.fill(); }
  ctx.globalAlpha = 1; ctx.fillStyle = K.mix('#0a0c1c', '#6a5a6a', dawn); for (let i = 0; i < 6; i++) { const hx = K.lerp(wx0, wx1, i / 5) - 20 * z, hw = (40 + 20 * K.rnd(i, 53)) * z, hh = (30 + 40 * K.rnd(i, 54)) * z; ctx.fillRect(hx, wy1 - hh, hw, hh); }
  spriteAt(ctx, cam, A.room);
  const [, fy] = K.proj(cam, 0, FB, 1);
  ctx.fillStyle = '#5e4632'; ctx.fillRect(0, fy, W, H - fy);
  K.drawLayer(ctx, cam, { variants: [A.floor], p: 1, x0: -1200, y0: FB, tile: true }, 0);
  bed(ctx, cam); sleeper(ctx, cam, t);
  // a stool with a cup of water by the bed
  const [jx, jy] = K.proj(cam, BED.x0 - 70, GY + 4, 1);
  ctx.fillStyle = '#5a3820'; ctx.fillRect(jx - 50 * z, jy - 70 * z, 100 * z, 12 * z); ctx.fillRect(jx - 42 * z, jy - 58 * z, 10 * z, 58 * z); ctx.fillRect(jx + 32 * z, jy - 58 * z, 10 * z, 58 * z);
  ctx.fillStyle = '#d8c8a8'; ctx.beginPath(); ctx.moveTo(jx - 14 * z, jy - 100 * z); ctx.lineTo(jx + 14 * z, jy - 100 * z); ctx.lineTo(jx + 10 * z, jy - 70 * z); ctx.lineTo(jx - 10 * z, jy - 70 * z); ctx.closePath(); ctx.fill();
  // the night over the room; the lamp in its niche
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = K.lerp(0.62, 0.38, dawn); ctx.fillStyle = K.mix('#353b74', '#c4a2a2', dawn); ctx.fillRect(0, 0, W, H); ctx.restore();
  const [lx, ly] = K.proj(cam, NICHE.X, FB + NICHE.Y + 6, 1), fl = 0.9 + 0.06 * Math.sin(t * 9) + 0.04 * Math.sin(t * 15 + 1);
  ctx.fillStyle = '#a8643a'; ctx.beginPath(); ctx.ellipse(lx, ly, 26 * z, 10 * z, 0, 0, K.TAU); ctx.fill();
  ctx.beginPath(); ctx.moveTo(lx + 18 * z, ly - 4 * z); ctx.lineTo(lx + 36 * z, ly - 10 * z); ctx.lineTo(lx + 22 * z, ly + 4 * z); ctx.fill();
  ctx.fillStyle = '#fff0b8'; ctx.beginPath(); ctx.ellipse(lx + 34 * z, ly - 22 * z, 5 * z * lamp, 13 * z * fl * lamp, Math.sin(t * 7) * 0.1, 0, K.TAU); ctx.fill();
  K.glow(ctx, lx + 34 * z, ly - 22 * z, 900 * z, '#ffb460', 0.26 * lamp * fl); K.glow(ctx, lx + 34 * z, ly - 22 * z, 120 * z, '#fff0c0', 0.65 * lamp * fl);
  if (dawn > 0.02) { const [wx, wy] = K.proj(cam, RWN.X, FB + (RWN.top + RWN.sill) / 2, 1); K.glow(ctx, wx, wy, 320 * z, '#ffc890', 0.3 * dawn); }
  K.motes(ctx, t, { n: 20, y0: 300, y1: 1600, col: '#ffe8c0', a: 0.14, r: [1, 2.4], rise: 4, seed: 13 });
}

// ------------------------------------------------------------------ the shots
const todAt = (t) => K.palAt(t, [[0, TOD.morn], [10.6, TOD.morn], [10.61, TOD.noon], [21.2, TOD.noon], [29.0, TOD.dawn], [36.9, TOD.dawn], [37.1, TOD.aft], [37.8, TOD.dust], [43.0, TOD.dust], [44.6, TOD.aft], [56.6, TOD.aft], [57.2, TOD.dusk], [72, TOD.dusk]]);
function ext(ctx, cam, t, o = {}) { const P = todAt(t); landscape(ctx, cam, t, P, [farmer(t)], o); }
function S0(ctx, t) {      // cover: on the rock, the thorn drawn out of his foot (a slowed moment)
  const ts = 50.75 + 0.06 * t, P = TOD.aft;
  landscape(ctx, camA(ctx, ROCK.X + 40 - 2 * t, 2.05 + 0.012 * t, 1800), ts, P, [farmer(ts)]);
}
function S1(ctx, t) {      // morning: his house, the field; he goes out with his hoe
  const u = io(t, 4.6, 10.8);
  ext(ctx, camA(ctx, K.lerp(-1320, -900, u), K.lerp(0.74, 0.92, u), K.lerp(1640, 1700, u)), t, { door: io(t, 5.7, 6.0) });
}
function S2a(ctx, t) { ext(ctx, camA(ctx, kf(t, [[10.6, 330], [15.4, 280]]), kf(t, [[10.6, 0.98], [15.4, 1.12]]), 1720, GY + 20), t); }
function S2b(ctx, t) { ext(ctx, camA(ctx, kf(t, [[15.4, 200], [21.2, 214]]), kf(t, [[15.4, 1.8], [18.6, 1.95], [21.2, 1.9]]), 1830, GY + 20), t); }
function S3a(ctx, t) { roomSet(ctx, camA(ctx, kf(t, [[21.2, -120], [25.0, -150]]), kf(t, [[21.2, 1.66], [25.0, 1.8]]), 1720), t); }
function S3b(ctx, t) { roomSet(ctx, camA(ctx, kf(t, [[25.0, -205], [29.4, -185]]), kf(t, [[25.0, 2.45], [29.4, 2.6]]), 1660), t); }
function S4(ctx, t) {
  ext(ctx, camA(ctx, kf(t, [[29.0, -1150], [33.0, -1110], [35.6, -1080], [37.0, -980]]), kf(t, [[29.0, 1.5], [33.0, 1.68], [35.6, 1.6], [37.0, 1.45]]), 1760, FB + 24), t, { hoe: true });
}
function S5(ctx, t) {      // the dust wind on the path
  const xm = 1650 + 92 * (t - 37.0) - 22 * K.clamp(t - 39.0, 0, 4);
  ext(ctx, camA(ctx, xm + 60, kf(t, [[36.6, 1.25], [40.0, 1.4], [44.6, 1.32]]), 1740), t);
}
function S6a(ctx, t) { ext(ctx, camA(ctx, kf(t, [[44.2, 2560], [47.2, 2700], [49.6, 2820]]), kf(t, [[44.2, 1.3], [49.6, 1.5]]), 1760), t); }
function S6b(ctx, t) {     // close: the hands, the foot, the thorn
  const fx = ROCK.X - 20 + 0.24 * MH, fy = GY - 4 - ROCK.top - 0.06 * MH;
  const z = kf(t, [[49.6, 4.3], [54.0, 4.6]]);
  const cam = cm(fx + kf(t, [[49.6, -10], [54.0, 0]]), z, 1300 - fy * z); cam.ctx = ctx;
  ext(ctx, cam, t);
}
function S6c(ctx, t) { ext(ctx, camA(ctx, kf(t, [[54.0, 2900], [57.0, 3010]]), kf(t, [[54.0, 1.7], [57.0, 1.5]]), 1780), t); }
function S7(ctx, t) {      // sunset: home past the field; the camera draws back
  const u = io(t, 57.0, 71.0);
  ext(ctx, camA(ctx, K.lerp(900, 120, u), K.lerp(1.15, 0.62, u), K.lerp(1720, 1560, u), GY + 10), t);
}
const SHOTS = [[0, S0, 0], [5.0, S1, 0.9], [10.6, S2a, 0.8], [15.4, S2b, 0.5], [21.2, S3a, 0.8], [25.0, S3b, 0.5], [29.0, S4, 0.9], [37.0, S5, 0.6],
  [44.6, S6a, 0.6], [49.6, S6b, 0.4], [54.0, S6c, 0.4], [57.0, S7, 0.8]];
function draw(ctx, t) {
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][0]) i--;
  const nb = SHOTS[i + 1], pb = SHOTS[i];
  if (nb && nb[2] > 0 && t > nb[0] - nb[2] / 2) return dissolve(ctx, t, pb[1], nb[1], K.prog(t, nb[0] - nb[2] / 2, nb[0] + nb[2] / 2));
  if (i > 0 && pb[2] > 0 && t < pb[0] + pb[2] / 2) return dissolve(ctx, t, SHOTS[i - 1][1], pb[1], K.prog(t, pb[0] - pb[2] / 2, pb[0] + pb[2] / 2));
  pb[1](ctx, t);
}
function dissolve(ctx, t, Af, Bf, u) {
  Af(ctx, t);
  BUFX.setTransform(1, 0, 0, 1, 0, 0); BUFX.globalAlpha = 1; BUFX.globalCompositeOperation = 'source-over';
  BUFX.clearRect(0, 0, W, H);
  Bf(BUFX, t);
  ctx.save(); ctx.globalAlpha = K.ease.inOutSine(u); ctx.drawImage(BUF, 0, 0); ctx.restore();
}
// captions: the hadith's words, read by the narrator, at a fixed place near the top (never as anyone's speech)
const TOPC = [W / 2, 430];
function labelAt() { return TOPC; }

export default {
  style: 'story_patience', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 240, bottom: 900 }, hookBias: 0.06,
  endRegion: { top: 230, bottom: 1120 }, endBias: 0.2,
  scrim: 0.42, vignette: 0.45, grain: 0.045,
};
