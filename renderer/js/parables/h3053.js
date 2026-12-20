// h3053 «إن الدنيا حلوة خضرة، وإن الله مستخلفكم فيها، فينظر كيف تعملون، فاتقوا الدنيا واتقوا النساء» (Abu Sa'id al-Khudri;
// Muslim 2742) : STORY EPISODE for a SAYING (everyday situations, no named people, no claimed historical event). Built only
// from the hadith and its HadeethEnc explanation and word notes:
//   «الدنيا حُلوةٌ في المذاق، خَضِرَةٌ في المَرْأَى» · «خَضِرَة: غضة ناعمة طرية. فالدنيا تُشبِه في الميل إليها الفاكهة الحلوة الطرية
//   في مذاقها، الخضرة في لونها» · «جعل بعضَنا يَخلُف بعضًا في هذه الحياة الدنيا، لينظر كيف نعمل، أفنقوم بطاعته، أم نعصيه؟» ·
//   «احذروا أنْ يَخدَعَكم متاعُ الدنيا وزينتُها، فتحملكم على ترك ما أمركم الله به» (+ the lesson: «الحثُّ على مُلازمة التقوى،
//   وعدم الانشغال بظواهر الدنيا وزينتها»).
// One green valley, one day, from morning to night:
//   0  cover: under the vine arbour the old man hands the key of his vineyard to the young man (the title over it)
//   1  hook + narrator line: the camera comes down from the sky over a lush green valley: fields, orchards, the river, the
//      village (NO figure while the narrator line names the Prophet ﷺ)
//   2  «إن الدنيا حلوة خضرة،»  close in the arbour: grapes glisten in the sun; the old man reaches up, picks a ripe bunch and
//      holds it in his palm (the fruit image of the word notes)
//   3  «وإن الله مستخلفكم فيها،»  the young man comes; they greet; the old man gives him the key; a hand on his shoulder; the
//      old man walks slowly away along the path (one succeeding another); the young man looks at the key
//   4  «فينظر كيف تعملون،»  the young man lifts the sluice board: the water runs along the channel to the trees; time-lapse:
//      he picks the grapes into baskets
//   5  noon, the village market by the mosque: he sells a bunch; coins drop into his palm; the little heap of coins glints
//   6  «فاتقوا الدنيا»  men walk to the mosque; one beckons; he looks up from the coins, puts them away, covers his fruit and
//      goes with them (the world does not keep him from what he was commanded)
//   7  the mosque courtyard: the row bows and prostrates; no one stands in front of the row
//   8  «واتقوا النساء،» «فإن أول فتنة بني إسرائيل كانت في النساء».»  TEXT ONLY over figure-free shots: the vines at sunset, then
//      the valley at dusk (no woman is drawn or implied, nothing for the Children of Israel); the hadith page over the night.
// Faceless adult men only (no women, no children). Nothing for Allah: «مستخلفكم» and «فينظر» exist only as the verbatim
// captions (no light, eye, hand or sign from the sky). The Prophet ﷺ is never shown; the captions are not attached to any
// figure. No text here: every string comes from render_data.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX;
const ANCH = {}, A = {}, RIV = [], VWIN = [];

// ------------------------------------------------------------------ characters (distinct, consistent looks)
const LK = {
  // the young man (the successor): cream robe, madder-red cloak, white turban, black beard
  A: { skin: '#c09272', beard: '#241a14', robe: '#ece0c6', robe2: '#9a3c2c', cloak: true, wrap: '#fbf6ea', wrapStyle: 'turban', trousers: '#5a4a3a' },
  // the old man: slate-blue robe, brown cloak, white head-cloth, white beard
  O: { skin: '#b88a68', beard: '#eee8dc', robe: '#5d6e88', robe2: '#6a4e34', cloak: true, wrap: '#f2ede0', wrapStyle: 'ghutra', trousers: '#4a4238' },
  B1: { skin: '#b4865f', beard: '#5a4030', robe: '#3e6a8a', wrap: '#ece4d0', wrapStyle: 'cap', trousers: '#3a3a40' },
  P1: { skin: '#bd9070', beard: '#3a2c22', robe: '#6e7a52', wrap: '#f2ece0', wrapStyle: 'turban', trousers: '#44483a' },
  P2: { skin: '#b88a66', beard: '#8e877c', robe: '#7a5a6e', wrap: '#ddd6c6', wrapStyle: 'ghutra', trousers: '#4a4a40' },
  P3: { skin: '#a87a58', beard: '#2a1e16', robe: '#a08a62', wrap: '#e2d8c2', wrapStyle: 'cap', trousers: '#5a4a3a' },
  S1: { skin: '#b4865f', beard: '#2a1e16', robe: '#8a5a3a', wrap: '#efe6d2', wrapStyle: 'turban', trousers: '#4a3428' },
};
const PURP = ['#5a2a62', '#b07ab8', '#2a1030'], GRN = ['#9cae44', '#eef2a8', '#56621c'];
const GOLD = '#f0bf4a', GOLDL = '#fff0b0', GOLDD = '#a87a22';

// ------------------------------------------------------------------ time of day
const BASEP = { top: '#3c74c0', mid: '#86b6e0', low: '#e2e8d6', hor: '#f4ecd0', sunA: 1, sunX: 0.78, sunH: 520, cloudA: 0.75, cw: 0.15,
  grade: '#fff4e0', gradeA: 0.08, rim: '#ffe6b8', rimA: 0.55, key: '#fff4dc', keyA: 0.18, dir: 1, hazeC: '#e4ead8', hazeA: 0.26, dust: 0.18,
  shadowA: 0.42, glowC: '#ffe6b0', glowA: 0.08, shadowL: 1.0, star: 0, win: 0, leafL: '#9cc456', leafD: '#3f6a2a', night: 0 };
const T = (o) => ({ ...BASEP, ...o });
const TOD = {
  morning: T({ top: '#4a78bc', mid: '#9cc0de', low: '#f0e4c8', hor: '#ffe2b0', sunX: 0.82, sunH: 300, cw: 0.3, grade: '#ffeccc', gradeA: 0.12,
    rim: '#ffd8a0', rimA: 0.7, glowC: '#ffd08a', glowA: 0.14, shadowL: 1.4, dust: 0.24, leafL: '#a8c85a', leafD: '#3e6428' }),
  day: T({}),
  noon: T({ sunX: 0.56, sunH: 760, sunA: 0.85, cw: 0.08, gradeA: 0.06, rimA: 0.45, keyA: 0.24, dir: 0.4, shadowL: 0.5, glowA: 0.05 }),
  golden: T({ top: '#4a68a6', mid: '#c0a890', low: '#ffcc90', hor: '#ffc47e', sunX: 0.2, sunH: 260, cw: 0.55, grade: '#ffd4a0', gradeA: 0.22,
    rim: '#ffbe74', rimA: 0.85, key: '#ffd6a4', keyA: 0.22, dir: -1, hazeC: '#f2c49a', hazeA: 0.36, dust: 0.3, glowC: '#ffb868', glowA: 0.2,
    shadowL: 1.6, leafL: '#b4b850', leafD: '#46542a' }),
  sunset: T({ top: '#35457e', mid: '#a67a8e', low: '#ffa478', hor: '#ffb070', sunX: 0.3, sunH: 70, sunA: 0.95, cw: 0.85, cloudA: 0.8,
    grade: '#f0a888', gradeA: 0.28, rim: '#ff9e64', rimA: 0.85, key: '#ffb888', keyA: 0.16, dir: -1, hazeC: '#d8a090', hazeA: 0.4, dust: 0.14,
    glowC: '#ff9a58', glowA: 0.26, shadowL: 1.0, win: 0.3, leafL: '#8e9048', leafD: '#34402a' }),
  dusk: T({ top: '#1c2450', mid: '#55487a', low: '#c27488', hor: '#ee9c7e', sunA: 0, sunX: 0.3, sunH: -40, cw: 0.9, cloudA: 0.5,
    grade: '#a898c0', gradeA: 0.36, rim: '#ff9e86', rimA: 0.4, key: '#ffc0a0', keyA: 0.08, hazeC: '#806884', hazeA: 0.45, dust: 0.04,
    glowC: '#ff9a70', glowA: 0.12, shadowL: 0.3, star: 0.55, win: 1, leafL: '#5e6a52', leafD: '#262e28', night: 0.6 }),
  night: T({ top: '#0e1430', mid: '#262c58', low: '#4a3e68', hor: '#7a5a74', sunA: 0, sunX: 0.3, sunH: -60, cw: 0.9, cloudA: 0.35,
    grade: '#7c84b8', gradeA: 0.5, rim: '#c8b0a0', rimA: 0.25, key: '#c0c8f0', keyA: 0.06, hazeC: '#4a4a70', hazeA: 0.4, dust: 0, glowA: 0,
    shadowL: 0.1, star: 1, win: 1, leafL: '#3e4a48', leafD: '#1a2024', night: 1 }),
};
function todAt(t) {
  return K.palAt(t, [[0, TOD.morning], [14, TOD.morning], [24.6, TOD.day], [31.4, TOD.noon], [42, TOD.noon], [43, TOD.golden], [47.8, TOD.golden],
    [49.5, TOD.sunset], [53, TOD.sunset], [60, TOD.dusk], [70, TOD.night]]);
}

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const REST = [[-0.02, -0.5], [0.02, -0.49]], CHEST = [0.07, -0.66], WAIST = [0.07, -0.46];
const breathe = (t, ph = 0) => 0.006 * Math.sin(t * 1.9 + ph);
function turn(t, a, from, to, d = 0.3) {
  if (t <= a) return from; if (t >= a + d) return to;
  const u = (t - a) / d, f = K.lerp(from, to, (1 - Math.cos(Math.PI * u)) / 2);
  return Math.sign(f || to) * Math.max(0.14, Math.abs(f));
}
const cm = (X, z, hy) => ({ x: X, y: 0, z, hy, cx: W / 2 });
function camA(ctx, X, z, sy, Y = GY) { const c = cm(X, z, sy - Y * z); c.ctx = ctx; return c; }
function light(P, o = {}) {
  return { dir: P.dir, rim: P.rim, rimA: P.rimA * (o.dim ? 0.4 : 1), key: P.key, keyA: P.keyA * (o.dim ? 0.5 : 1), amb: P.night > 0.3 ? '#2a3058' : '#2a2436',
    ambA: 0.05 + 0.12 * P.night + (o.dim ? 0.1 : 0), shadow: '#24182a', tex: 0.12 };
}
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
  if (a.pose.mode === 'stand' && !a.inside) castShadow(ctx, x, y, s, P, al);
  K.figure(ctx, x, y, s, a.facing, a.pose, a.look, light(P, { dim: a.inside }), { shadowA: P.shadowA * al, alpha: al });
  return a;
}
const walk = (a, dist, lean = 0.05) => { a.pose = K.walkPose(dist / (MH * (a.sc || 1)), { lean }); return a; };
const actorItem = (cam, P, a) => ({ Y: a.Y, f: () => { man(cam.ctx, cam, a, P); if (a.draw && (a.alpha ?? 1) > 0.01) { cam.ctx.save(); cam.ctx.globalAlpha = a.alpha ?? 1; a.draw(cam.ctx, cam, a); cam.ctx.restore(); } } });

// ------------------------------------------------------------------ sprites: grapes and vine leaves
const BER = [];
(function () {
  const rows = [5, 5, 4, 4, 3, 3, 2, 1];
  let k = 0;
  rows.forEach((n, r) => { for (let i = 0; i < n; i++, k++) BER.push([(i - (n - 1) / 2) * 1.55 + (((k * 37) % 7) - 3) * 0.07 + (r % 2) * 0.2, r * 1.32 + (((k * 53) % 5) - 2) * 0.08]); });
})();
function bunchSprite(cols) {
  const [c, x] = K.mk(150, 210), R = 11, cx = 75, top = 26;
  x.strokeStyle = '#6a4a2a'; x.lineWidth = 3.5; x.lineCap = 'round';
  x.beginPath(); x.moveTo(cx - 4, 2); x.quadraticCurveTo(cx + 6, 12, cx, top + 4); x.stroke();
  const order = BER.map((p, i) => [p, i]).sort((a, b) => a[0][1] - b[0][1]);
  for (const [p, i] of order) {
    const bx = cx + p[0] * R, by = top + R + p[1] * R, r = R * (0.92 + 0.12 * (((i * 29) % 5) / 4));
    const g = x.createRadialGradient(bx - r * 0.35, by - r * 0.4, r * 0.1, bx, by, r * 1.05);
    g.addColorStop(0, cols[1]); g.addColorStop(0.5, cols[0]); g.addColorStop(1, cols[2]);
    x.fillStyle = g; x.beginPath(); x.arc(bx, by, r, 0, K.TAU); x.fill();
    x.fillStyle = 'rgba(255,255,255,0.55)'; x.beginPath(); x.ellipse(bx - r * 0.38, by - r * 0.42, r * 0.22, r * 0.14, -0.6, 0, K.TAU); x.fill();
  }
  // the bloom on the skins
  x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(220,210,240,0.08)'; x.fillRect(0, 0, 150, 210);
  return c;
}
function leafSprite(col, vein) {
  const [c, x] = K.mk(170, 170), cx = 85, cy = 92, R = 70;
  x.beginPath();
  for (let i = 0; i <= 120; i++) {
    const a = -Math.PI / 2 + (i / 120) * K.TAU, lob = 1 - 0.28 * Math.pow(Math.abs(Math.cos(2.5 * (a + Math.PI / 2))), 0.6);
    const notch = 1 - 0.55 * Math.exp(-(((a - Math.PI / 2) / 0.22) ** 2));
    const r = R * lob * notch * (1 + 0.04 * Math.sin(i * 1.7));
    const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r * 0.92;
    i ? x.lineTo(px, py) : x.moveTo(px, py);
  }
  x.closePath();
  const g = x.createLinearGradient(0, cy - R, 0, cy + R); g.addColorStop(0, K.shade(col, 0.18)); g.addColorStop(1, K.shade(col, -0.15));
  x.fillStyle = g; x.fill();
  x.strokeStyle = vein; x.lineWidth = 2.2; x.lineCap = 'round';
  for (const a of [-Math.PI / 2, -Math.PI / 2 - 1.15, -Math.PI / 2 + 1.15, Math.PI / 2 - 2.2, Math.PI / 2 + 2.2]) {
    x.beginPath(); x.moveTo(cx, cy + R * 0.35); x.lineTo(cx + Math.cos(a) * R * 0.78, cy + Math.sin(a) * R * 0.72); x.stroke();
  }
  return c;
}

// ------------------------------------------------------------------ painting (setup)
function paintClouds() {
  const base = K.paintSky({ w: 2160, h: 900, seed: 91, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.2, y1: 0.85, cover: 0.34, col: '#c9d2e0', lit: '#ffffff', litBottom: 0.75, sx: 640, sy: 70, flat: false } });
  return [base, K.tint(base, '#ff9c70', 0.6, { lift: '#ff8a70', liftA: 0.14 })];
}
function paintFar() {
  const r1 = K.paintRidge({ w: 2600, h: 600, seed: 43, top: 250, amp: 160, cells: 3, oct: 4, stops: [[0, '#93a4c0'], [0.5, '#8495b2'], [1, '#7889a4']], paint: 0.4, rim: { col: '#fff2e2', a: 0.3, w: 2 } });
  A.far1 = { variants: [r1.c], p: 0.03, x0: -1300, y0: -640, tile: true };
  const r2 = K.paintRidge({ w: 2800, h: 620, seed: 49, top: 230, amp: 110, cells: 4, oct: 4, stops: [[0, '#7e9a8e'], [0.4, '#6e8c74'], [1, '#5f7e5c']], paint: 0.6, rim: { col: '#fff0d8', a: 0.22, w: 2 } });
  A.far2 = { variants: [r2.c], p: 0.08, x0: -1400, y0: -470, tile: true };
}
// the lush valley: hill bands of fields and orchards, the river, the village with its minaret (tiles in x)
const VW = 3000, VH = 980, VY0 = -300, VP = 0.25;
const per = (u, n, ph = 0) => Math.sin((u / VW) * K.TAU * n + ph);
function paintValley() {
  const [c, x] = K.mk(VW, VH);
  const FIELDS = ['#a8ca62', '#80b04a', '#c8cc72', '#b8d474', '#5f8e3a', '#d4c47c', '#94c25a', '#6e9e42'];
  const bands = [
    { y: (u) => 170 + 70 * (K.fbm1((u / VW) * 5, 61, 3, 5) - 0.5) * 2, g: ['#8aa870', '#6f9058'], n: 120 },
    { y: (u) => 330 + 46 * (K.fbm1((u / VW) * 6, 67, 3, 6) - 0.5) * 2, g: ['#8eb65c', '#6e9a46'], n: 150 },
    { y: (u) => 500 + 40 * (K.fbm1((u / VW) * 7, 71, 3, 7) - 0.5) * 2, g: ['#96bc52', '#76a03e'], n: 160 },
    { y: (u) => 720 + 30 * (K.fbm1((u / VW) * 8, 73, 3, 8) - 0.5) * 2, g: ['#9cc44e', '#7aa63a'], n: 150 },
  ];
  const riverY = (u) => 640 + 30 * per(u, 2) + 14 * per(u, 5, 1);
  bands.forEach((B, bi) => {
    x.beginPath(); x.moveTo(0, VH); for (let u = 0; u <= VW; u += 6) x.lineTo(u, B.y(u)); x.lineTo(VW, VH); x.closePath();
    const g = x.createLinearGradient(0, B.y(0) - 60, 0, VH); g.addColorStop(0, B.g[0]); g.addColorStop(1, B.g[1]);
    x.fillStyle = g; x.fill();
    x.save(); x.clip();
    const k = 1 + bi * 0.35;
    for (let i = 0; i < B.n; i++) {
      const u = K.rnd(i, 100 + bi) * VW, yy = B.y(u) + 8 + K.rnd(i, 110 + bi) * (150 + bi * 30), w = (60 + K.rnd(i, 120 + bi) * 150) * k, h = (10 + K.rnd(i, 130 + bi) * 14) * k;
      x.fillStyle = K.rgba(FIELDS[Math.floor(K.rnd(i, 140 + bi) * FIELDS.length)], 0.6);
      for (const ox of [0, VW, -VW]) { x.save(); x.translate(u + ox, yy); x.transform(1, 0, -0.35 + 0.7 * K.rnd(i, 150 + bi), 1, 0, 0); x.beginPath(); x.roundRect(-w / 2, -h / 2, w, h, h * 0.4); x.fill(); x.restore(); }
    }
    // rows of orchard trees and hedges
    for (let i = 0; i < 320; i++) {
      const u = K.rnd(i, 160 + bi) * VW, yy = B.y(u) + 4 + K.rnd(i, 170 + bi) * (140 + bi * 30), r = (2.5 + K.rnd(i, 180 + bi) * 5) * k;
      for (const ox of [0, VW, -VW]) {
        x.fillStyle = K.shade('#3e6a2c', (K.rnd(i, 190 + bi) - 0.5) * 0.3); x.beginPath(); x.arc(u + ox, yy, r, 0, K.TAU); x.fill();
        x.fillStyle = K.rgba('#d8eca0', 0.28); x.beginPath(); x.arc(u + ox - r * 0.3, yy - r * 0.35, r * 0.5, 0, K.TAU); x.fill();
      }
    }
    // small palms
    for (let i = 0; i < 26 + bi * 8; i++) {
      const u = K.rnd(i, 200 + bi) * VW, yb = B.y(u) + 20 + K.rnd(i, 210 + bi) * 90, hh = (22 + K.rnd(i, 220 + bi) * 18) * k;
      for (const ox of [0, VW, -VW]) {
        x.strokeStyle = '#6a5a40'; x.lineWidth = 1.6 * k; x.beginPath(); x.moveTo(u + ox, yb); x.quadraticCurveTo(u + ox + 3, yb - hh * 0.5, u + ox + 1, yb - hh); x.stroke();
        x.fillStyle = '#4e6e34'; for (let f = 0; f < 6; f++) { const a = -Math.PI / 2 + (f / 5 - 0.5) * 3.2; x.beginPath(); x.ellipse(u + ox + 1 + Math.cos(a) * hh * 0.28, yb - hh + Math.sin(a) * hh * 0.14 + hh * 0.06, hh * 0.3, hh * 0.07, a, 0, K.TAU); x.fill(); }
      }
    }
    x.restore();
    x.strokeStyle = K.rgba('#fff6dc', 0.25); x.lineWidth = 2; x.beginPath(); for (let u = 0; u <= VW; u += 6) x.lineTo(u, B.y(u) + 1); x.stroke();
    if (bi === 1) paintVillage(x, B.y);
    if (bi === 2) {
      // the river winding over the valley floor
      const wd = (u) => 16 + 5 * per(u, 3, 2);
      x.beginPath(); for (let u = 0; u <= VW; u += 6) x.lineTo(u, riverY(u) - wd(u) / 2); for (let u = VW; u >= 0; u -= 6) x.lineTo(u, riverY(u) + wd(u) / 2); x.closePath();
      const rg = x.createLinearGradient(0, 600, 0, 690); rg.addColorStop(0, '#9cc8dc'); rg.addColorStop(1, '#5e96b4');
      x.fillStyle = rg; x.fill();
      x.strokeStyle = K.rgba('#3e6a3a', 0.5); x.lineWidth = 3; x.beginPath(); for (let u = 0; u <= VW; u += 6) x.lineTo(u, riverY(u) + wd(u) / 2 + 1); x.stroke();
      x.strokeStyle = K.rgba('#eaf6ff', 0.5); x.lineWidth = 1.5; x.beginPath(); for (let u = 0; u <= VW; u += 6) x.lineTo(u, riverY(u) - wd(u) / 2 + 2); x.stroke();
      for (let u = 10; u < VW; u += 34) RIV.push([u, riverY(u) + (K.rnd(u, 7) - 0.5) * 8, K.rnd(u, 8)]);
      // reeds and trees along the banks
      for (let i = 0; i < 220; i++) {
        const u = K.rnd(i, 230) * VW, side = K.rnd(i, 231) > 0.5 ? 1 : -1, yy = riverY(u) + side * (wd(u) / 2 + 3 + K.rnd(i, 232) * 6), r = 3 + K.rnd(i, 233) * 5;
        for (const ox of [0, VW, -VW]) { x.fillStyle = K.shade('#3a6a30', (K.rnd(i, 234) - 0.5) * 0.3); x.beginPath(); x.arc(u + ox, yy - r * 0.6, r, 0, K.TAU); x.fill(); }
      }
    }
  });
  const bg = x.createLinearGradient(0, 760, 0, VH); bg.addColorStop(0, 'rgba(40,60,30,0)'); bg.addColorStop(1, 'rgba(40,60,30,0.4)');
  x.fillStyle = bg; x.fillRect(0, 760, VW, VH - 760);
  A.valley = { variants: [c], p: VP, x0: -1500, y0: VY0, tile: true };
}
function paintVillage(x, yOf) {
  const houses = [];
  for (let i = 0; i < 46; i++) {
    const u = 2250 + (K.rnd(i, 81) - 0.5) * 620 * (0.4 + K.rnd(i, 82)), dy = 10 + K.rnd(i, 83) * 110;
    houses.push({ u, y: yOf(u) + dy, w: 24 + K.rnd(i, 84) * 36, h: 18 + K.rnd(i, 85) * 24, col: ['#eee2c8', '#e0caa4', '#f2e8d4', '#d6bc96'][i % 4], i });
  }
  houses.sort((p, q) => p.y - q.y);
  for (const hs of houses) {
    const { u, y, w, h, col, i } = hs;
    x.fillStyle = K.shade(col, -0.22); x.fillRect(u + w * 0.5, y - h, w * 0.25, h + 2);
    x.fillStyle = col; x.fillRect(u - w * 0.5, y - h, w, h + 2);
    x.fillStyle = K.shade(col, 0.12); x.fillRect(u - w * 0.5 - 1, y - h - 3, w + 2, 4);
    for (let k = 0; k < Math.floor(w / 15); k++) {
      const wx = u - w * 0.5 + 6 + k * 14, wy = y - h * 0.55;
      x.fillStyle = '#4a3a2c'; x.fillRect(wx, wy, 4, 6);
      if (K.rnd(i * 5 + k, 86) < 0.6) VWIN.push([wx + 2, wy + 3, K.rnd(i * 5 + k, 87)]);
    }
  }
  const mu = 2270, my = yOf(mu) + 60;
  x.fillStyle = '#f2ead8'; x.fillRect(mu - 7, my - 120, 14, 122); x.fillRect(mu - 11, my - 92, 22, 5); x.fillRect(mu - 5, my - 138, 10, 18);
  x.beginPath(); x.moveTo(mu - 7, my - 138); x.quadraticCurveTo(mu, my - 160, mu + 7, my - 138); x.fill();
  x.fillStyle = '#ebe2cc'; x.fillRect(mu + 14, my - 40, 70, 42); x.beginPath(); x.ellipse(mu + 49, my - 40, 26, 24, 0, Math.PI, 0); x.fill();
  VWIN.push([mu, my - 105, 0.9]);
}
// the grove behind the vineyard: round fruit trees and tall date palms (tiles)
function palmShape(x, px, base, hh, lean, col, trunk) {
  x.strokeStyle = trunk; x.lineWidth = hh * 0.035; x.lineCap = 'round';
  x.beginPath(); x.moveTo(px, base); x.quadraticCurveTo(px + lean * 0.4, base - hh * 0.55, px + lean, base - hh); x.stroke();
  x.strokeStyle = K.rgba('#000000', 0.18); x.lineWidth = hh * 0.008;
  for (let k = 1; k < 14; k++) { const u = k / 14, yy = base - hh * u, xx = px + lean * (0.4 * 2 * u * (1 - u) + u * u); x.beginPath(); x.moveTo(xx - hh * 0.018, yy); x.lineTo(xx + hh * 0.018, yy - hh * 0.01); x.stroke(); }
  const tx = px + lean, ty = base - hh;
  x.fillStyle = col;
  for (let f = 0; f < 11; f++) {
    const a = -Math.PI / 2 + (f / 10 - 0.5) * 3.7, L = hh * (0.3 + 0.06 * (f % 3));
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.6 + L * 0.35;
    x.beginPath(); x.moveTo(tx, ty); x.quadraticCurveTo(tx + Math.cos(a) * L * 0.6, ty + Math.sin(a) * L * 0.6 - L * 0.16, ex, ey);
    x.quadraticCurveTo(tx + Math.cos(a) * L * 0.5, ty + Math.sin(a) * L * 0.5 + L * 0.04, tx, ty + 4); x.fill();
  }
}
function paintGrove() {
  const [c, x] = K.mk(2600, 560), base = 540;
  for (let i = 0; i < 26; i++) {
    const u = K.rnd(i, 301) * 2600, r = 50 + K.rnd(i, 302) * 50, yy = base - 30 - K.rnd(i, 303) * 40;
    for (const ox of [0, 2600, -2600]) {
      x.fillStyle = '#5a4a36'; x.fillRect(u + ox - 6, yy - 10, 12, base - yy + 10);
      for (let k = 0; k < 9; k++) { const a = K.rnd(i * 9 + k, 304) * K.TAU, d = K.rnd(i * 9 + k, 305) * r * 0.7; x.fillStyle = K.shade('#4f7a36', (K.rnd(i * 9 + k, 306) - 0.5) * 0.3); x.beginPath(); x.arc(u + ox + Math.cos(a) * d, yy - r * 0.8 + Math.sin(a) * d * 0.7, r * 0.55, 0, K.TAU); x.fill(); }
      x.fillStyle = K.rgba('#d4ec9a', 0.2); x.beginPath(); x.arc(u + ox - r * 0.25, yy - r * 1.05, r * 0.4, 0, K.TAU); x.fill();
    }
  }
  for (let i = 0; i < 14; i++) {
    const u = K.rnd(i, 311) * 2600, hh = 330 + K.rnd(i, 312) * 160, ln = (K.rnd(i, 313) - 0.5) * 60;
    for (const ox of [0, 2600, -2600]) palmShape(x, u + ox, base, hh, ln, K.shade('#4a6e34', (K.rnd(i, 314) - 0.5) * 0.2), '#7a6448');
  }
  const g = x.createLinearGradient(0, 0, 0, 560); g.addColorStop(0, 'rgba(200,220,200,0)'); g.addColorStop(1, 'rgba(200,220,200,0.18)');
  x.globalCompositeOperation = 'source-atop'; x.fillStyle = g; x.fillRect(0, 0, 2600, 560);
  A.grove = { variants: [c], p: 0.55, x0: -1300, y0: 150 - 560, tile: true };
}
// the vineyard ground: lush grass with flowers, the trodden path (tiles)
const GW = 2400, GY0 = FB - 70;
function paintGrass() {
  const Hc = 560, [c, x] = K.mk(GW, Hc);
  const g = x.createLinearGradient(0, 0, 0, Hc); g.addColorStop(0, '#6f9a44'); g.addColorStop(0.3, '#7ea84a'); g.addColorStop(1, '#5e8a38');
  x.fillStyle = g; x.fillRect(0, 0, GW, Hc);
  for (let i = 0; i < 1100; i++) {
    const cx = K.rnd(i, 11) * GW, cy = Math.pow(K.rnd(i, 12), 0.9) * Hc, L = (20 + K.rnd(i, 13) * 70) * (0.6 + cy / 400);
    for (const ox of [-GW, 0, GW]) K.dab(x, cx + ox, cy, L, 3 + cy / 140, 0, K.shade('#78a446', (K.rnd(i, 14) - 0.5) * 0.3), 0.25, i + 3100, 3);
  }
  // the path
  const py = GY - GY0;
  const pg = x.createLinearGradient(0, py - 30, 0, py + 30); pg.addColorStop(0, 'rgba(214,190,140,0)'); pg.addColorStop(0.25, 'rgba(214,190,140,0.85)'); pg.addColorStop(0.75, 'rgba(200,176,128,0.85)'); pg.addColorStop(1, 'rgba(200,176,128,0)');
  x.fillStyle = pg; x.fillRect(0, py - 30, GW, 60);
  for (let i = 0; i < 300; i++) { const cx = K.rnd(i, 15) * GW, cy = py - 22 + K.rnd(i, 16) * 44; for (const ox of [-GW, 0, GW]) K.dab(x, cx + ox, cy, 20 + K.rnd(i, 17) * 40, 3, 0, K.shade('#c8ac78', (K.rnd(i, 18) - 0.5) * 0.2), 0.3, i + 5100, 3); }
  // grass blades and flowers
  for (let i = 0; i < 900; i++) {
    const cx = K.rnd(i, 19) * GW, cy = 4 + K.rnd(i, 20) * (Hc - 10);
    if (Math.abs(cy - py) < 26) continue;
    const n = 3 + Math.floor(K.rnd(i, 21) * 4), hg = (8 + K.rnd(i, 22) * 14) * (0.6 + cy / 300);
    x.strokeStyle = K.shade('#5e8e34', (K.rnd(i, 23) - 0.5) * 0.35); x.lineWidth = 1.8;
    for (let k = 0; k < n; k++) { const a = (k / (n - 1) - 0.5) * 1.2; for (const ox of [-GW, 0, GW]) { x.beginPath(); x.moveTo(cx + ox, cy); x.quadraticCurveTo(cx + ox + Math.sin(a) * hg * 0.4, cy - hg * 0.6, cx + ox + Math.sin(a) * hg, cy - hg * Math.cos(a)); x.stroke(); } }
    if (K.rnd(i, 24) < 0.22) { const fc = ['#fff6e0', '#ffe27a', '#f4a8c0', '#d8c4ff'][Math.floor(K.rnd(i, 25) * 4)], r = 2 + cy / 160; for (const ox of [-GW, 0, GW]) { x.fillStyle = fc; x.beginPath(); x.arc(cx + ox, cy - hg, r, 0, K.TAU); x.fill(); } }
  }
  return c;
}
// foreground: tall grass and flowers at the bottom edge (transparent, tiles)
function paintFore() {
  const Hc = 240, [c, x] = K.mk(GW, Hc);
  for (let i = 0; i < 420; i++) {
    const cx = K.rnd(i, 41) * GW, cy = 120 + K.rnd(i, 42) * 120, hg = 40 + K.rnd(i, 43) * 80, n = 4 + Math.floor(K.rnd(i, 44) * 4);
    x.strokeStyle = K.shade('#4e7a2c', (K.rnd(i, 45) - 0.5) * 0.3); x.lineWidth = 3.5;
    for (let k = 0; k < n; k++) { const a = (k / (n - 1) - 0.5) * 1.0; for (const ox of [-GW, 0, GW]) { x.beginPath(); x.moveTo(cx + ox, cy + 30); x.quadraticCurveTo(cx + ox + Math.sin(a) * hg * 0.4, cy - hg * 0.5, cx + ox + Math.sin(a) * hg, cy - hg * Math.cos(a)); x.stroke(); } }
    if (K.rnd(i, 46) < 0.3) { const fc = ['#fff6e0', '#ffd860', '#f49ab8'][Math.floor(K.rnd(i, 47) * 3)]; for (const ox of [-GW, 0, GW]) { x.fillStyle = fc; for (let p = 0; p < 5; p++) { const a = p / 5 * K.TAU; x.beginPath(); x.arc(cx + ox + Math.cos(a) * 5, cy - hg * 0.8 + Math.sin(a) * 5, 4, 0, K.TAU); x.fill(); } x.fillStyle = '#c88a20'; x.beginPath(); x.arc(cx + ox, cy - hg * 0.8, 3, 0, K.TAU); x.fill(); } }
  }
  return c;
}
// the vine arbour over the path: posts, beams, a canopy of vine leaves; bunches drawn per frame
const ARB = { x0: -760, x1: 380, posts: [-760, -470, -180, 110, 380], yB: FB + 14, yF: GY + 58, h0: 410, h1: 560 };
const CW = ARB.x1 - ARB.x0 + 260, CX0 = ARB.x0 - 130, CTOP = 620, CH = 260;
function paintCanopy() {
  const [c, x] = K.mk(CW * PS, CH * PS);
  x.scale(PS, PS);
  const yOf = (h) => CTOP - h;
  x.fillStyle = '#6a4a2c';
  for (const hh of [436, 476]) { x.fillRect(0, yOf(hh) - 5, CW, 10); }
  const L = [A.leafD, A.leafM, A.leafL];
  const bottom = (u) => ARB.h0 + 6 + 16 * Math.abs(Math.sin(((u + CX0 - ARB.x0) / 290) * Math.PI));
  for (let pass = 0; pass < 3; pass++) {
    for (let i = 0; i < 520; i++) {
      const u = 40 + K.rnd(i, 401 + pass) * (CW - 80), b = bottom(u), h = b + Math.pow(K.rnd(i, 411 + pass), 0.8) * (ARB.h1 - b + 30 - pass * 20);
      const s = (26 + K.rnd(i, 421 + pass) * 26) / 170;
      x.save(); x.translate(u, yOf(h)); x.rotate((K.rnd(i, 431 + pass) - 0.5) * 1.6); x.globalAlpha = 0.95;
      x.drawImage(L[pass], -85 * s, -92 * s, 170 * s, 170 * s); x.restore();
    }
  }
  // tendrils hanging below
  x.strokeStyle = '#7a8a3a'; x.lineWidth = 1.6;
  for (let i = 0; i < 40; i++) { const u = K.rnd(i, 441) * CW, b = yOf(bottom(u)); x.beginPath(); x.moveTo(u, b - 4); x.bezierCurveTo(u + 8, b + 10, u - 8, b + 18, u + 4, b + 26); x.stroke(); }
  return c;
}
// bunches: world X, hang height (top of the bunch above the path), size, colour
const BUN = [];
function growBunches() {
  for (let i = 0; i < 26; i++) {
    const X = ARB.x0 + 40 + (i + 0.5) * ((ARB.x1 - ARB.x0 - 80) / 26) + (K.rnd(i, 451) - 0.5) * 26;
    if ([-322, 236, 262, 298].some((q) => Math.abs(q - X) < 22)) continue;
    BUN.push({ X, h: ARB.h0 + 2 + K.rnd(i, 452) * 18, s: 0.8 + K.rnd(i, 453) * 0.4, col: K.rnd(i, 454) < 0.78 ? 0 : 1, ph: K.rnd(i, 455) * 6, i });
  }
  // the bunch the old man picks (S2) and the three the young man picks (S4b)
  BUN.push({ X: -322, h: 408, s: 1.05, col: 0, ph: 1.3, i: 90, pick: 11.95 });
  for (const [X, tp] of [[236, 28.95], [262, 29.75], [298, 30.55]]) BUN.push({ X, h: 410, s: 0.95, col: 0, ph: X, i: 91, pick: tp });
}
// fruit trees (oranges) behind the path
const TREES = [{ X: -1300, s: 0.95, seed: 1 }, { X: 760, s: 1.0, seed: 2 }, { X: 1180, s: 1.08, seed: 3 }, { X: 1620, s: 0.96, seed: 4 }, { X: 2060, s: 1.04, seed: 5 }];
function growTree(T) {
  T.Y = FB + 6; T.blobs = []; T.fruit = [];
  for (let i = 0; i < 40; i++) {
    const a = K.rnd(i, T.seed * 11) * K.TAU, r = Math.sqrt(K.rnd(i, T.seed * 11 + 1)), dx = Math.cos(a) * 190 * r, dy = Math.sin(a) * 140 * r * 0.9;
    T.blobs.push({ dx, dy, r: 44 + K.rnd(i, T.seed * 11 + 2) * 38, f: 0.5 + 0.8 * (0.5 - dy / 280), lit: K.clamp(0.5 - dy / 280 + (K.rnd(i, T.seed * 11 + 3) - 0.5) * 0.4) });
  }
  T.blobs.sort((p, q) => p.lit - q.lit);
  for (let i = 0; i < 30; i++) {
    const a = K.rnd(i, T.seed * 13) * K.TAU, r = 0.4 + 0.55 * K.rnd(i, T.seed * 13 + 1), dy = Math.sin(a) * 140 * r;
    if (dy < -80) continue;
    T.fruit.push({ dx: Math.cos(a) * 190 * r, dy, r: 10 + 3 * K.rnd(i, T.seed * 13 + 2) });
  }
}
// the market street (X 2860..4760): mud-brick houses, the mosque with its minaret, palms behind (one sprite)
const MK = { X0: 2860, X1: 4760, top: 700 }, MOSQ = { X: 4150, w: 380, h: 300, minX: 3922, minH: 610, door: 4110 };
function paintMarket() {
  const pad = 20, w = MK.X1 - MK.X0, top = MK.top;
  const [c, x] = K.mk((w + 2 * pad) * PS, (top + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, top * PS);
  const L = (X) => X - MK.X0;
  // palms behind the roofs
  for (let i = 0; i < 9; i++) palmShape(x, 60 + i * 215 + K.rnd(i, 501) * 80, -150, 360 + K.rnd(i, 502) * 120, (K.rnd(i, 503) - 0.5) * 60, '#55783c', '#7a6448');
  // houses
  let X = MK.X0 - 10, i = 0;
  while (X < MK.X1) {
    let bw = 150 + K.rnd(i, 511) * 120; const bh = 200 + K.rnd(i, 512) * 150, col = ['#dcbc8e', '#d0ae82', '#e4caa2', '#c8a678'][i % 4];
    if (X + bw > MOSQ.minX - 30 && X < MOSQ.X + MOSQ.w / 2 + 10) {
      if (X < MOSQ.minX - 90) bw = MOSQ.minX - X; else { X = MOSQ.X + MOSQ.w / 2 + 16; i++; continue; }
    }
    const x0 = L(X);
    x.fillStyle = col; x.fillRect(x0, -bh, bw, bh);
    for (let k = 0; k < (bw * bh) / 260; k++) K.dab(x, x0 + K.rnd(k + i * 999, 513) * bw, -K.rnd(k + i * 999, 514) * bh, 16 + K.rnd(k, 515) * 50, 3 + K.rnd(k, 516) * 6, (K.rnd(k, 517) - 0.5) * 0.3, K.shade(col, (K.rnd(k + i, 518) - 0.5) * 0.16), 0.3, k + i * 3000, 3);
    x.fillStyle = K.shade(col, 0.1); x.fillRect(x0 - 4, -bh - 12, bw + 8, 14);
    x.fillStyle = '#5a3e26'; for (let u = x0 + 14; u < x0 + bw - 8; u += 34) x.fillRect(u, -bh + 8, 10, 8);
    // door and windows
    const dx = x0 + bw * (0.25 + 0.5 * K.rnd(i, 519));
    x.fillStyle = '#3a2618'; x.beginPath(); x.roundRect(dx - 28, -150, 56, 150, [26, 26, 0, 0]); x.fill();
    x.fillStyle = '#7a5434'; x.fillRect(dx - 24, -142, 22, 142); x.fillRect(dx + 2, -142, 22, 142);
    if (bh > 250) { x.fillStyle = '#3a2618'; x.fillRect(x0 + bw * 0.62, -bh + 50, 36, 44); x.strokeStyle = '#8a6440'; x.lineWidth = 3; for (let q = 1; q < 4; q++) { x.beginPath(); x.moveTo(x0 + bw * 0.62 + q * 9, -bh + 50); x.lineTo(x0 + bw * 0.62 + q * 9, -bh + 94); x.stroke(); } }
    x.fillStyle = 'rgba(20,12,6,0.18)'; x.fillRect(x0 + bw - 18, -bh, 18, bh);
    X += bw + 6; i++;
  }
  // the mosque: a cubic prayer hall with crenellations, a dome, the arched door; the minaret
  const mx = L(MOSQ.X), mw = MOSQ.w, mh = MOSQ.h, mc = '#efe4cc';
  x.fillStyle = mc; x.fillRect(mx - mw / 2, -mh, mw, mh);
  for (let k = 0; k < 300; k++) K.dab(x, mx - mw / 2 + K.rnd(k, 521) * mw, -K.rnd(k, 522) * mh, 20 + K.rnd(k, 523) * 50, 3 + K.rnd(k, 524) * 5, 0, K.shade(mc, (K.rnd(k, 525) - 0.5) * 0.12), 0.3, k + 7000, 3);
  for (let u = mx - mw / 2; u < mx + mw / 2 - 8; u += 30) { x.fillStyle = K.shade(mc, 0.06); x.beginPath(); x.moveTo(u, -mh); x.lineTo(u, -mh - 18); x.quadraticCurveTo(u + 9, -mh - 28, u + 18, -mh - 18); x.lineTo(u + 18, -mh); x.closePath(); x.fill(); }
  x.fillStyle = '#d8c8a8'; x.fillRect(mx - 80, -mh - 30, 160, 32);
  const dg = x.createLinearGradient(mx - 90, 0, mx + 90, 0); dg.addColorStop(0, '#d6e2d0'); dg.addColorStop(0.45, '#f6f2e6'); dg.addColorStop(1, '#b8c8b4');
  x.fillStyle = dg; x.beginPath(); x.ellipse(mx, -mh - 30, 90, 96, 0, Math.PI, 0); x.fill();
  x.fillStyle = '#c8a850'; x.fillRect(mx - 3, -mh - 150, 6, 26); x.beginPath(); x.arc(mx, -mh - 152, 7, 0, K.TAU); x.fill();
  // arched door (open: the dim hall inside) with a tiled frame; two windows
  const dxx = L(MOSQ.door);
  x.fillStyle = '#2e7a8a'; x.beginPath(); x.roundRect(dxx - 62, -206, 124, 206, [62, 62, 0, 0]); x.fill();
  x.fillStyle = '#e8d8a8'; x.beginPath(); x.roundRect(dxx - 52, -196, 104, 196, [52, 52, 0, 0]); x.fill();
  const ig = x.createLinearGradient(0, -190, 0, 0); ig.addColorStop(0, '#24160e'); ig.addColorStop(1, '#4a2e1c');
  x.fillStyle = ig; x.beginPath(); x.roundRect(dxx - 44, -188, 88, 188, [44, 44, 0, 0]); x.fill();
  x.fillStyle = '#8a2e2a'; x.fillRect(dxx - 44, -14, 88, 14);
  for (const wx of [mx - 130, mx + 120]) { x.fillStyle = '#2e7a8a'; x.beginPath(); x.roundRect(wx - 22, -200, 44, 80, [22, 22, 0, 0]); x.fill(); x.fillStyle = '#2a1c14'; x.beginPath(); x.roundRect(wx - 15, -193, 30, 70, [15, 15, 0, 0]); x.fill(); }
  // the minaret
  const nx = L(MOSQ.minX), nh = MOSQ.minH;
  x.fillStyle = mc; x.fillRect(nx - 34, -nh, 68, nh);
  x.fillStyle = 'rgba(20,12,6,0.14)'; x.fillRect(nx + 14, -nh, 20, nh);
  x.fillStyle = '#d8c8a8'; x.fillRect(nx - 46, -nh + 150, 92, 16); x.fillRect(nx - 40, -nh + 150 - 60, 6, 60); x.fillRect(nx + 34, -nh + 150 - 60, 6, 60); x.fillRect(nx - 46, -nh + 84, 92, 10);
  for (const yy of [-nh + 230, -nh + 360]) { x.fillStyle = '#2a1c14'; x.beginPath(); x.roundRect(nx - 9, yy, 18, 40, [9, 9, 0, 0]); x.fill(); }
  x.fillStyle = mc; x.fillRect(nx - 24, -nh - 70, 48, 72);
  x.fillStyle = dg; x.beginPath(); x.ellipse(nx, -nh - 70, 28, 34, 0, Math.PI, 0); x.fill();
  x.fillStyle = '#c8a850'; x.fillRect(nx - 2, -nh - 128, 4, 26);
  return { c, X0: MK.X0 - pad, Y0: FB - top, w: w + 2 * pad, h: top + 6 };
}
function paintEarth() {
  const Hc = 560, [c, x] = K.mk(GW, Hc);
  const g = x.createLinearGradient(0, 0, 0, Hc); g.addColorStop(0, '#cdb48a'); g.addColorStop(1, '#a88e64');
  x.fillStyle = g; x.fillRect(0, 0, GW, Hc);
  for (let i = 0; i < 900; i++) {
    const cx = K.rnd(i, 61) * GW, cy = Math.pow(K.rnd(i, 62), 0.9) * Hc, L = (20 + K.rnd(i, 63) * 70) * (0.6 + cy / 400);
    for (const ox of [-GW, 0, GW]) K.dab(x, cx + ox, cy, L, 3 + cy / 140, 0, K.shade('#c0a67c', (K.rnd(i, 64) - 0.5) * 0.24), 0.25, i + 6100, 3);
  }
  for (let i = 0; i < 260; i++) { const cx = K.rnd(i, 65) * GW, cy = K.rnd(i, 66) * Hc, r = (1.5 + K.rnd(i, 67) * 3) * (0.6 + cy / 300); x.fillStyle = K.rgba('#5a4026', 0.2); x.beginPath(); x.ellipse(cx, cy, r * 1.3, r * 0.6, 0, 0, K.TAU); x.fill(); }
  return c;
}
// the mosque courtyard: the arcade (pointed arches, dim hall, lamps), the qibla wall with its niche at the right end
const CRT = { X0: -760, X1: 1060, top: 640, mih: 620 };
function archPath(x, xm, y0, w, e, ys) {
  const R = w / 2 + e;
  x.beginPath(); x.moveTo(xm - w / 2, y0); x.lineTo(xm - w / 2, y0 - ys);
  x.arc(xm + e, y0 - ys, R, Math.PI, 2 * Math.PI - Math.acos(-e / R), false);
  x.arc(xm - e, y0 - ys, R, 2 * Math.PI - Math.acos(e / R), 2 * Math.PI, false);
  x.lineTo(xm + w / 2, y0); x.closePath();
}
function paintCourt() {
  const pad = 20, w = CRT.X1 - CRT.X0, top = CRT.top, col = '#eadcbc';
  const [c, x] = K.mk((w + 2 * pad) * PS, (top + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, top * PS);
  const L = (X) => X - CRT.X0;
  x.fillStyle = col; x.fillRect(0, -440, w, 440);
  for (let k = 0; k < 700; k++) K.dab(x, K.rnd(k, 601) * w, -K.rnd(k, 602) * 440, 20 + K.rnd(k, 603) * 60, 3 + K.rnd(k, 604) * 6, 0, K.shade(col, (K.rnd(k, 605) - 0.5) * 0.12), 0.3, k + 8000, 3);
  x.fillStyle = K.shade(col, 0.08); x.fillRect(-4, -456, w + 8, 18); x.fillStyle = 'rgba(40,24,10,0.2)'; x.fillRect(-4, -440, w + 8, 5);
  for (let u = 4; u < w; u += 40) { x.fillStyle = K.shade(col, 0.04); x.beginPath(); x.moveTo(u, -456); x.lineTo(u, -476); x.quadraticCurveTo(u + 12, -488, u + 24, -476); x.lineTo(u + 24, -456); x.closePath(); x.fill(); }
  // tile band
  for (let u = 0; u < w; u += 28) { x.fillStyle = (u / 28) % 2 ? '#2e7a8a' : '#e8d8a8'; x.fillRect(u, -410, 28, 14); }
  for (let k = 0; k < 7; k++) {
    const xm = L(-640 + k * 230);
    if (xm > L(CRT.mih) - 170) break;
    archPath(x, xm, 0, 170, 34, 190);
    const dg = x.createLinearGradient(0, -330, 0, 0); dg.addColorStop(0, '#1e140e'); dg.addColorStop(1, '#3e2a1c');
    x.fillStyle = dg; x.fill();
    x.save(); archPath(x, xm, 0, 170, 34, 190); x.clip();
    x.fillStyle = '#7a2a26'; x.fillRect(xm - 100, -18, 200, 18); x.fillStyle = 'rgba(232,200,122,0.5)'; x.fillRect(xm - 100, -14, 200, 3);
    x.restore();
    x.strokeStyle = '#c8a878'; x.lineWidth = 8; archPath(x, xm, 0, 170, 34, 190); x.stroke();
  }
  // the qibla wall: a deeper section with the prayer niche (no one stands before it)
  const qx = L(CRT.mih);
  x.fillStyle = K.shade(col, -0.06); x.fillRect(qx - 150, -440, 230, 440);
  x.fillStyle = '#2e7a8a'; x.beginPath(); x.roundRect(qx - 86, -300, 172, 300, [86, 86, 0, 0]); x.fill();
  x.fillStyle = '#e8d8a8'; x.beginPath(); x.roundRect(qx - 74, -288, 148, 288, [74, 74, 0, 0]); x.fill();
  const ng = x.createLinearGradient(qx - 60, 0, qx + 60, 0); ng.addColorStop(0, '#b89a70'); ng.addColorStop(0.5, '#e4d0a8'); ng.addColorStop(1, '#a88a60');
  x.fillStyle = ng; x.beginPath(); x.roundRect(qx - 60, -270, 120, 270, [60, 60, 0, 0]); x.fill();
  for (let k = 0; k < 6; k++) { x.strokeStyle = K.rgba('#8a6a40', 0.5); x.lineWidth = 2; x.beginPath(); x.moveTo(qx - 60 + k * 24, -200); x.lineTo(qx - 60 + k * 24, 0); x.stroke(); }
  return { c, X0: CRT.X0 - pad, Y0: FB - top, w: w + 2 * pad, h: top + 6 };
}
function paintFlags() {
  const Hc = 560, [c, x] = K.mk(GW, Hc);
  const g = x.createLinearGradient(0, 0, 0, Hc); g.addColorStop(0, '#d6c4a0'); g.addColorStop(1, '#b8a27c');
  x.fillStyle = g; x.fillRect(0, 0, GW, Hc);
  x.strokeStyle = K.rgba('#6a5034', 0.26);
  for (let r = 0, y = 14; y < Hc; r++) {
    const hgt = 24 + r * 8;
    x.lineWidth = 1.2 + r * 0.2; x.beginPath(); x.moveTo(0, y); x.lineTo(GW, y); x.stroke();
    const step = 110 + r * 26;
    for (let u = (r % 2) * step * 0.5; u < GW; u += step) { x.beginPath(); x.moveTo(u, y); x.lineTo(u + (u - 1200) * 0.05, y + hgt); x.stroke(); }
    y += hgt;
  }
  // the long prayer mat along the row
  x.fillStyle = '#8a2e2a'; x.fillRect(0, FB - GY0 + 10, GW, 92);
  x.fillStyle = 'rgba(232,200,122,0.6)'; x.fillRect(0, FB - GY0 + 16, GW, 4); x.fillRect(0, FB - GY0 + 94, GW, 4);
  for (let u = 0; u < GW; u += 60) { x.fillStyle = 'rgba(232,200,122,0.35)'; x.fillRect(u, FB - GY0 + 30, 3, 60); }
  return c;
}
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H);
  A.bun = [bunchSprite(PURP), bunchSprite(GRN)];
  A.leafD = leafSprite('#3e6a2a', 'rgba(20,40,10,0.35)'); A.leafM = leafSprite('#5e8e36', 'rgba(30,60,20,0.35)'); A.leafL = leafSprite('#86b44a', 'rgba(60,90,30,0.4)');
  A.clouds = paintClouds();
  paintFar(); paintValley(); paintGrove();
  A.grass = paintGrass(); A.fore = paintFore(); A.canopy = paintCanopy(); growBunches();
  for (const Tr of TREES) growTree(Tr);
  A.market = paintMarket(); A.earth = paintEarth();
  A.court = paintCourt(); A.flags = paintFlags();
}

// ------------------------------------------------------------------ sky, layers, finish
function sky(ctx, cam, t, P) {
  const hz = cam.hy - 40 * cam.z, g = ctx.createLinearGradient(0, hz - 1500, 0, hz + 30);
  g.addColorStop(0, P.top); g.addColorStop(0.45, P.mid); g.addColorStop(0.82, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  if (P.star > 0.02) K.stars(ctx, t, { n: 180, y0: 0, y1: Math.max(10, hz - 500), a: P.star, seed: 17 });
  const sx = P.sunX * W - cam.x * 0.02, sy = hz - P.sunH - 300;
  if (P.sunA > 0.01) { K.glow(ctx, sx, sy, 560, P.glowC, 0.3 * P.sunA); K.sun(ctx, sx, sy, 30, P.sunA, { col: '#fff3d6', halo: P.glowC }); }
  const y = hz - 1550, drift = -(t * 9 + cam.x * 0.03);
  for (const [i, a] of [[0, 1 - P.cw], [1, P.cw]]) {
    if (a * P.cloudA < 0.01) continue;
    ctx.save(); ctx.globalAlpha = Math.min(1, a) * P.cloudA;
    const c = A.clouds[i], cw = c.width;
    for (let x = ((drift % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(c, x, y, cw, c.height);
    ctx.restore();
  }
}
function distance(ctx, cam, t, P) {
  K.drawLayer(ctx, cam, A.far1, 0);
  K.haze(ctx, cam.hy - 160 * cam.z, 160, P.hazeC, P.hazeA);
  K.drawLayer(ctx, cam, A.far2, 0);
  K.haze(ctx, cam.hy - 60 * cam.z, 120, P.hazeC, P.hazeA * 0.8);
  K.drawLayer(ctx, cam, A.valley, 0);
  const zp = 1 + (cam.z - 1) * VP;
  // sun glints on the river; at dusk the windows of the village light up
  for (const [u, v, k] of RIV) for (const ox of [0, VW, -VW, 2 * VW]) {
    const x = cam.cx + (A.valley.x0 + u + ox - cam.x * VP) * zp, y = cam.hy + (VY0 + v) * zp;
    if (x < -20 || x > W + 20) continue;
    const a = Math.max(0, Math.sin(t * (1.3 + 1.7 * k) + k * 20)) ** 3 * (0.55 - 0.3 * P.night);
    if (a > 0.02) { ctx.fillStyle = K.rgba('#ffffff', a); ctx.fillRect(x - 6 * zp, y - 1 * zp, 12 * zp, 2 * zp); }
  }
  if (P.win > 0.05) for (const [u, v, k] of VWIN) {
    if (k > P.win * 0.95 + 0.05) continue;
    for (const ox of [0, VW, -VW, 2 * VW]) {
      const x = cam.cx + (A.valley.x0 + u + ox - cam.x * VP) * zp, y = cam.hy + (VY0 + v) * zp;
      if (x < -20 || x > W + 20) continue;
      const fl = 0.8 + 0.2 * Math.sin(t * (2 + 3 * k) + k * 9);
      ctx.fillStyle = K.rgba('#ffd08a', 0.9 * P.win * fl); ctx.fillRect(x - 2 * zp, y - 3 * zp, 4 * zp, 6 * zp);
      K.glow(ctx, x, y, 16 * zp, '#ffb860', 0.5 * P.win * fl);
    }
  }
  K.haze(ctx, cam.hy + 40 * cam.z, 260 * zp, P.hazeC, P.hazeA * 0.4);
}
function grade(ctx, P) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.gradeA; ctx.fillStyle = P.grade; ctx.fillRect(0, 0, W, H); ctx.restore(); }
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
// two white butterflies over the vineyard (screen space, near the given point)
function butterflies(ctx, t, cx, cy, a = 1) {
  for (let i = 0; i < 2; i++) {
    const x = cx + 180 * Math.sin(t * 0.37 + i * 2.5) + 60 * Math.sin(t * 1.3 + i), y = cy + 90 * Math.sin(t * 0.53 + i * 1.7) + 30 * Math.cos(t * 2.1 + i);
    const f = Math.abs(Math.sin(t * 14 + i * 2)), s = 9;
    ctx.save(); ctx.globalAlpha = 0.9 * a; ctx.fillStyle = i ? '#fff8e0' : '#fff2a8'; ctx.translate(x, y);
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sd * s * 0.55 * f, -2, s * 0.6 * f + 1, s * 0.75, sd * 0.3, 0, K.TAU); ctx.fill(); }
    ctx.restore();
  }
}
function finish(ctx, cam, t, P, o = {}) {
  grade(ctx, P);
  const hz = cam.hy - 40 * cam.z;
  if (P.glowA > 0) K.glow(ctx, P.sunX * W, hz - P.sunH - 300, 1300, P.glowC, P.glowA, 'lighter', 0.55);
  if (o.rays > 0.01 && P.sunA > 0.05) K.rays(ctx, P.sunX * W - cam.x * 0.02, hz - P.sunH - 300, 1900, '#ffe0a8', 0.13 * o.rays * P.sunA, t, { n: 9, spread: 0.9, dir: Math.PI * (P.sunX > 0.5 ? 0.72 : 0.28), width: 0.06, seed: 7 });
  if (P.dust > 0.02) K.motes(ctx, t, { n: 26, y0: 500, y1: 1700, col: '#fff0c4', a: P.dust, r: [1.2, 3], rise: 8, seed: 93 });
}

// ------------------------------------------------------------------ props
function drawBunch(ctx, x, y, sc, col = 0, rot = 0, a = 1) {
  const s = A.bun[col];
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); ctx.drawImage(s, -75 * sc, -4 * sc, 150 * sc, 210 * sc); ctx.restore();
}
// world units: a bunch is ~ 7 units per sprite berry radius (11 px)
const BK = 0.34;
function arbourBack(ctx, cam, t, P, o = {}) {
  const z = cam.z;
  // back posts
  for (const X of ARB.posts) {
    const [x, yb] = K.proj(cam, X, ARB.yB, 1), [, yt] = K.proj(cam, X, GY - ARB.h0 - 20, 1);
    if (x < -60 || x > W + 60) continue;
    ctx.fillStyle = '#5a3e26'; ctx.fillRect(x - 7 * z, yt, 14 * z, yb - yt);
    ctx.fillStyle = 'rgba(255,230,190,0.18)'; ctx.fillRect(x - 7 * z, yt, 4 * z, yb - yt);
  }
  // the leafy canopy (a light sway)
  const [cx, cy] = K.proj(cam, CX0 + 3 * Math.sin(t * 0.9), GY - CTOP, 1);
  if (cx < W && cx + CW * z > 0) ctx.drawImage(A.canopy, cx, cy, CW * z, CH * z);
  // the bunches
  for (const B of BUN) {
    if (B.pick && t >= B.pick) continue;
    const sw = Math.sin(t * 1.4 + B.ph) * 0.04, [x, y] = K.proj(cam, B.X, GY - B.h, 1);
    if (x < -80 || x > W + 80) continue;
    drawBunch(ctx, x, y, B.s * BK * z, B.col, sw);
    if (o.glint) { const g = Math.max(0, Math.sin(t * 2.2 + B.ph * 3)) ** 8; if (g > 0.05) sparkle(ctx, x + (B.X % 7) * z, y + 30 * BK * B.s * z, 9 * z, g * o.glint); }
  }
  // leaves hanging in front of the bunches (sway)
  for (let i = 0; i < 30; i++) {
    const X = ARB.x0 + 20 + (i + 0.3) * ((ARB.x1 - ARB.x0) / 30), h = ARB.h0 + 14 + 10 * K.rnd(i, 471), s = (30 + 16 * K.rnd(i, 472)) * z / 170;
    const [x, y] = K.proj(cam, X + 4 * Math.sin(t * 1.1 + i), GY - h, 1);
    if (x < -60 || x > W + 60) continue;
    ctx.save(); ctx.translate(x, y); ctx.rotate(0.3 * Math.sin(t * 0.9 + i * 1.3) + (K.rnd(i, 473) - 0.5)); ctx.drawImage(i % 3 ? A.leafM : A.leafL, -85 * s, -40 * s, 170 * s, 170 * s); ctx.restore();
  }
}
function arbourFront(ctx, cam) {
  const z = cam.z;
  for (const X of ARB.posts) {
    const [x, yb] = K.proj(cam, X, ARB.yF, 1), [, yt] = K.proj(cam, X, GY - ARB.h0 - 20, 1);
    if (x < -60 || x > W + 60) continue;
    ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), x - 30 * z, yb - 8 * z, 60 * z, 16 * z); ctx.restore();
    const g = ctx.createLinearGradient(x - 9 * z, 0, x + 9 * z, 0); g.addColorStop(0, '#7a5434'); g.addColorStop(0.5, '#5e4028'); g.addColorStop(1, '#3e2a1a');
    ctx.fillStyle = g; ctx.fillRect(x - 9 * z, yt, 18 * z, yb - yt);
    // a vine stem twisting up the post
    ctx.strokeStyle = '#6a5032'; ctx.lineWidth = 4 * z; ctx.beginPath();
    for (let k = 0; k <= 20; k++) { const u = k / 20, yy = K.lerp(yb, yt, u), xx = x + Math.sin(u * 14) * 10 * z; k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }
    ctx.stroke();
  }
}
function tree(ctx, cam, t, T, P) {
  const [x, y, z] = K.proj(cam, T.X, T.Y, 1), s = T.s * z;
  if (x < -320 * s || x > W + 320 * s) return;
  const sway = (Math.sin(t * 1.3 + T.seed) * 0.6 + Math.sin(t * 3.1 + T.seed * 2) * 0.4) * 4;
  const [cx, cy] = K.proj(cam, T.X + sway * 0.6, T.Y - 320 * T.s, 1);
  ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#1e1408'), x - 200 * s, y - 14 * s, 400 * s, 30 * s); ctx.restore();
  ctx.lineCap = 'round';
  for (const [ox, bx, by, lw] of [[-8, -70, -40, 22], [6, 60, -30, 20], [0, -10, -90, 18]]) {
    ctx.strokeStyle = '#6a5646'; ctx.lineWidth = lw * s;
    ctx.beginPath(); ctx.moveTo(x + ox * s, y); ctx.bezierCurveTo(x + ox * s - 20 * s, y - 90 * s, cx + bx * 0.3 * s, cy + 140 * s, cx + bx * s, cy + by * s); ctx.stroke();
  }
  for (const b of T.blobs) {
    const bx = cx + (b.dx + sway * b.f * 0.5) * s, by = cy + b.dy * s, lit = K.clamp(b.lit + 0.25 * P.dir * (b.dx / 190));
    ctx.fillStyle = K.mix(P.leafD, P.leafL, lit); ctx.beginPath(); ctx.ellipse(bx, by, b.r * s, b.r * 0.82 * s, 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = K.rgba(K.mix(P.leafL, '#fff6d8', 0.3), 0.3 * lit); ctx.beginPath(); ctx.ellipse(bx + b.r * 0.3 * s * P.dir, by - b.r * 0.32 * s, b.r * 0.45 * s, b.r * 0.3 * s, 0, 0, K.TAU); ctx.fill();
  }
  for (const f of T.fruit) {
    const fx = cx + (f.dx + sway * 0.6) * s, fy = cy + f.dy * s, r = f.r * s;
    const g = ctx.createRadialGradient(fx - r * 0.35, fy - r * 0.35, r * 0.1, fx, fy, r * 1.05); g.addColorStop(0, '#ffd27a'); g.addColorStop(0.55, '#f0962a'); g.addColorStop(1, '#b45a14');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(fx, fy, r, 0, K.TAU); ctx.fill();
  }
}
function palm(ctx, cam, t, X, Y, hh, ln) {
  const [x, y, z] = K.proj(cam, X, Y, 1);
  if (x < -400 * z || x > W + 400 * z) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(z, z);
  palmShape(ctx, 0, 0, hh, ln + 6 * Math.sin(t * 0.8 + X), '#4e7436', '#7a6448');
  ctx.restore();
}
// the water channel in front of the path; the sluice board; the water runs downstream once the board is lifted
const CHY = GY + 64, CHW = 20, SLX = 640, SLH = 170, FLOW0 = 25.45;
const flowX = (t) => (t < FLOW0 ? SLX : SLX + 300 * (t - FLOW0));
function channel(ctx, cam, t, P) {
  const z = cam.z, [, y0] = K.proj(cam, 0, CHY, 1), [, y1] = K.proj(cam, 0, CHY + CHW, 1);
  const [xa] = K.proj(cam, -1500, 0, 1), [xb] = K.proj(cam, 2600, 0, 1), L = Math.max(-10, xa), R = Math.min(W + 10, xb);
  if (y0 > H + 40 || R < L) return;
  ctx.fillStyle = '#9a8a6a'; ctx.fillRect(L, y0 - 7 * z, R - L, 7 * z);
  ctx.fillStyle = '#6a5438'; ctx.fillRect(L, y0, R - L, y1 - y0);
  const [xf] = K.proj(cam, flowX(t), 0, 1), WR = Math.min(R, xf);
  if (WR > L) {
    const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, K.mix(P.hor, '#7aa6c0', 0.45)); g.addColorStop(1, K.mix(P.mid, '#3e6a84', 0.55));
    ctx.fillStyle = g; ctx.fillRect(L, y0, WR - L, y1 - y0);
    // the water front: a little foam
    if (t > FLOW0 && xf < R) { ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.beginPath(); ctx.ellipse(xf, (y0 + y1) / 2, 7 * z, (y1 - y0) * 0.45, 0, 0, K.TAU); ctx.fill(); }
    ctx.save(); ctx.beginPath(); ctx.rect(L, y0, WR - L, y1 - y0); ctx.clip(); ctx.globalCompositeOperation = 'lighter';
    const sp = t > FLOW0 ? 70 : 6;
    for (let i = 0; i < 90; i++) {
      const X = ((K.rnd(i, 21) * 4100 + t * sp) % 4100) - 1500, yy = K.lerp(y0 + 2 * z, y1 - 2 * z, K.rnd(i, 22));
      const x = K.proj(cam, X, 0, 1)[0]; if (x < -40 || x > W + 40) continue;
      ctx.fillStyle = K.rgba('#fff4dc', Math.max(0, 0.22 + 0.2 * Math.sin(t * 2.3 + i * 1.7))); ctx.fillRect(x, yy, (10 + 24 * K.rnd(i, 23)) * z, Math.max(1, 1.5 * z));
    }
    ctx.restore();
  }
  ctx.fillStyle = '#8a7a5a'; ctx.fillRect(L, y1, R - L, 7 * z);
  // the sluice: two stone posts and the wooden board (raised from 25.1 s)
  const [sx] = K.proj(cam, SLX, 0, 1);
  if (sx > -80 && sx < W + 80) {
    const lift = 30 * io(t, 25.1, 25.6) * z;
    ctx.fillStyle = '#a89878'; ctx.fillRect(sx - 22 * z, y0 - 40 * z, 10 * z, y1 - y0 + 46 * z); ctx.fillRect(sx + 12 * z, y0 - 40 * z, 10 * z, y1 - y0 + 46 * z);
    ctx.fillStyle = '#7a5434'; ctx.fillRect(sx - 12 * z, y0 - 30 * z - lift, 24 * z, y1 - y0 + 28 * z);
    ctx.fillStyle = '#5a3c24'; ctx.fillRect(sx - 4 * z, y0 - (30 + SLH) * z - lift, 8 * z, SLH * z); ctx.fillRect(sx - 18 * z, y0 - (34 + SLH) * z - lift, 36 * z, 9 * z);
    ctx.strokeStyle = 'rgba(30,18,8,0.4)'; ctx.lineWidth = Math.max(1, 1.5 * z);
    for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(sx - 12 * z, y0 - 30 * z - lift + k * (y1 - y0 + 28 * z) / 4); ctx.lineTo(sx + 12 * z, y0 - 30 * z - lift + k * (y1 - y0 + 28 * z) / 4); ctx.stroke(); }
    if (t > FLOW0 && t < FLOW0 + 3) { const a = 1 - K.prog(t, FLOW0 + 1, FLOW0 + 3); for (let k = 0; k < 8; k++) { ctx.fillStyle = K.rgba('#ffffff', 0.5 * a); ctx.beginPath(); ctx.arc(sx + 14 * z + K.rnd(k + Math.floor(t * 12), 31) * 24 * z, y0 + (y1 - y0) * K.rnd(k + Math.floor(t * 12), 32), 2.5 * z, 0, K.TAU); ctx.fill(); } }
  }
}
function basketG(ctx, x, y, r, fill = 0) {
  ctx.save(); ctx.translate(x, y);
  ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), -r * 1.2, -r * 0.12, r * 2.4, r * 0.26); ctx.globalAlpha = 1;
  const n = Math.round(1 + 5 * fill);
  if (fill > 0.02) for (let i = 0; i < n; i++) {
    const xx = (i - (n - 1) / 2) * r * 0.36, yy = -r * 1.0 - (i % 2) * r * 0.16 * fill - r * 0.18 * fill;
    drawBunch(ctx, xx, yy - r * 0.2, r * 0.0062, 0, (i - (n - 1) / 2) * 0.5 + 1.4);
  }
  const g = ctx.createLinearGradient(-r, 0, r, 0); g.addColorStop(0, '#c9a35e'); g.addColorStop(0.5, '#b08a48'); g.addColorStop(1, '#86662e');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-r, -r * 0.95); ctx.lineTo(r, -r * 0.95); ctx.lineTo(r * 0.72, 0); ctx.lineTo(-r * 0.72, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#6a4e22', 0.6); ctx.lineWidth = Math.max(1, r * 0.04);
  for (let k = 1; k < 5; k++) { const yy = -r * 0.95 * (k / 5), w = K.lerp(0.72, 1, k / 5) * r; ctx.beginPath(); ctx.moveTo(-w, yy); ctx.lineTo(w, yy); ctx.stroke(); }
  for (let k = -3; k <= 3; k++) { ctx.beginPath(); ctx.moveTo(k * r * 0.24, -r * 0.95); ctx.lineTo(k * r * 0.17, 0); ctx.stroke(); }
  ctx.fillStyle = '#9a7838'; ctx.beginPath(); ctx.ellipse(0, -r * 0.95, r, r * 0.09, 0, 0, K.TAU); ctx.fill();
  ctx.restore();
}
function sparkle(ctx, x, y, r, a) {
  if (a <= 0.01) return;
  K.glow(ctx, x, y, r * 1.4, GOLDL, a * 0.6);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = Math.min(1, a); ctx.fillStyle = '#fff6d8';
  ctx.beginPath(); ctx.moveTo(x, y - r); ctx.lineTo(x + r * 0.12, y); ctx.lineTo(x, y + r); ctx.lineTo(x - r * 0.12, y); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - r * 0.7, y); ctx.lineTo(x, y + r * 0.1); ctx.lineTo(x + r * 0.7, y); ctx.lineTo(x, y - r * 0.1); ctx.closePath(); ctx.fill();
  ctx.restore();
}
function coin(ctx, x, y, r, tilt = 0.55, sh = 0) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = GOLDD; ctx.beginPath(); ctx.ellipse(0, r * 0.12, r, r * tilt, 0, 0, K.TAU); ctx.fill();
  const g = ctx.createLinearGradient(-r, -r, r, r); g.addColorStop(0, GOLDL); g.addColorStop(0.45, GOLD); g.addColorStop(1, K.shade(GOLD, -0.2));
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, r, r * tilt, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.rgba(GOLDD, 0.7); ctx.lineWidth = Math.max(0.8, r * 0.1); ctx.beginPath(); ctx.ellipse(0, 0, r * 0.72, r * 0.72 * tilt, 0, 0, K.TAU); ctx.stroke();
  if (sh > 0) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = sh; ctx.fillStyle = '#fff2c0'; ctx.beginPath(); ctx.ellipse(-r * 0.3, -r * 0.18 * tilt, r * 0.35, r * 0.12, -0.3, 0, K.TAU); ctx.fill(); }
  ctx.restore();
}
function coinHeap(ctx, p, r, n, t) { for (let k = 0; k < n; k++) coin(ctx, p[0] + ((k % 4) - 1.5) * r * 1.3, p[1] - Math.floor(k / 4) * r * 0.5 - (k % 2) * r * 0.25, r, 0.5, 0.35 + 0.3 * Math.sin(t * 5 + k)); }
function purse(ctx, x, y, s, rot = 0, col = '#8a6440') {
  const w = 0.05 * s, h = 0.06 * s;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  const g = ctx.createLinearGradient(-w, -h, w, h); g.addColorStop(0, K.shade(col, 0.15)); g.addColorStop(1, K.shade(col, -0.3));
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-w * 0.3, -h * 0.45); ctx.quadraticCurveTo(-w * 0.8, -h * 0.1, -w * 0.6, h * 0.32); ctx.quadraticCurveTo(0, h * 0.7, w * 0.6, h * 0.32); ctx.quadraticCurveTo(w * 0.8, -h * 0.1, w * 0.3, -h * 0.45); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.shade(col, -0.4); ctx.beginPath(); ctx.ellipse(0, -h * 0.45, w * 0.32, h * 0.08, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = '#3e2614'; ctx.lineWidth = Math.max(1, s * 0.004); ctx.beginPath(); ctx.moveTo(-w * 0.3, -h * 0.3); ctx.quadraticCurveTo(0, -h * 0.2, w * 0.3, -h * 0.3); ctx.stroke();
  ctx.restore();
}
// the iron key of the vineyard (x, y = the middle of its shaft; L = length px)
function ironKey(ctx, x, y, L, rot = 0, sh = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = L * 0.14; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(-L * 0.42, L * 0.02, L * 0.13, 0, K.TAU); ctx.moveTo(-L * 0.29, L * 0.02); ctx.lineTo(L * 0.5, L * 0.02); ctx.stroke();
  ctx.strokeStyle = '#4a4038'; ctx.lineWidth = L * 0.09;
  ctx.beginPath(); ctx.arc(-L * 0.42, 0, L * 0.13, 0, K.TAU); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-L * 0.29, 0); ctx.lineTo(L * 0.5, 0); ctx.stroke();
  ctx.fillStyle = '#4a4038'; ctx.fillRect(L * 0.32, 0, L * 0.07, L * 0.16); ctx.fillRect(L * 0.43, 0, L * 0.07, L * 0.12);
  ctx.strokeStyle = 'rgba(255,236,200,0.75)'; ctx.lineWidth = L * 0.03;
  ctx.beginPath(); ctx.arc(-L * 0.42, 0, L * 0.13, Math.PI * 1.1, Math.PI * 1.7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-L * 0.25, -L * 0.025); ctx.lineTo(L * 0.45, -L * 0.025); ctx.stroke();
  ctx.restore();
  if (sh > 0.01) sparkle(ctx, x + Math.cos(rot) * L * 0.1, y + Math.sin(rot) * L * 0.1, L * 0.35, sh);
}

// ------------------------------------------------------------------ sets
function orchardSet(ctx, cam, t, P, items, o = {}) {
  sky(ctx, cam, t, P);
  distance(ctx, cam, t, P);
  K.drawLayer(ctx, cam, A.grove, 0);
  K.drawLayer(ctx, cam, { variants: [A.grass], p: 1, x0: -1200, y0: GY0, tile: true }, 0);
  const gb = K.proj(cam, 0, GY0 + 559, 1)[1];
  if (gb < H) { ctx.fillStyle = '#5e8a38'; ctx.fillRect(0, gb, W, H - gb); }
  const list = [...items];
  for (const [X, hh, ln] of [[-1080, 560, 30], [-920, 500, -24], [520, 620, 20], [980, 540, -30], [1420, 600, 26], [2300, 580, -20]]) list.push({ Y: FB - 30, f: () => palm(ctx, cam, t, X, FB - 30, hh, ln) });
  for (const Tr of TREES) list.push({ Y: Tr.Y, f: () => tree(ctx, cam, t, Tr, P) });
  list.push({ Y: ARB.yB, f: () => arbourBack(ctx, cam, t, P, o) });
  list.push({ Y: ARB.yF, f: () => arbourFront(ctx, cam) });
  list.push({ Y: CHY, f: () => channel(ctx, cam, t, P) });
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  K.drawLayer(ctx, cam, { variants: [A.fore], p: 1, x0: -1200, y0: GY + 120, tile: true }, 0);
  if (o.fly) butterflies(ctx, t, o.fly[0], o.fly[1], P.night > 0.3 ? 0 : 1);
  finish(ctx, cam, t, P, o);
  if (o.birds) birds(ctx, t, o.birds[0], o.birds[1], o.birds[2], o.birds[3], o.birds[4], o.birds[5] ?? 1);
}
// the market: his stall (a low platform with baskets of grapes under a striped awning) and two neighbours' stalls
const STALL = { X: 3500, x0: 3390, x1: 3610, Yp: 268, hp: 92, Ys: 248 };
function awning(ctx, cam, t, x0, x1, Yf, hgt, c1, c2) {
  const z = cam.z, [a] = K.proj(cam, x0, Yf, 1), [b] = K.proj(cam, x1, Yf, 1), [, yb] = K.proj(cam, 0, Yf, 1), [, yt] = K.proj(cam, 0, Yf - hgt, 1);
  if (b < -40 || a > W + 40) return;
  ctx.fillStyle = '#5a3e26'; ctx.fillRect(a - 5 * z, yt, 10 * z, yb - yt); ctx.fillRect(b - 5 * z, yt, 10 * z, yb - yt);
  const sag = 10 * z + 3 * z * Math.sin(t * 1.6 + x0), n = 8;
  for (let k = 0; k < n; k++) {
    const u0 = a + (b - a) * k / n, u1 = a + (b - a) * (k + 1) / n;
    ctx.fillStyle = k % 2 ? c1 : c2;
    ctx.beginPath(); ctx.moveTo(u0, yt - 30 * z); ctx.lineTo(u1, yt - 30 * z); ctx.lineTo(u1, yt + sag * Math.sin(Math.PI * (k + 1) / n)); ctx.lineTo(u0, yt + sag * Math.sin(Math.PI * k / n)); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(a, yt - 30 * z, b - a, 6 * z);
  for (let k = 0; k < 2 * n; k++) { const u = a + (b - a) * (k + 0.5) / (2 * n); ctx.fillStyle = k % 2 ? c1 : c2; ctx.beginPath(); ctx.moveTo(u - (b - a) / (4 * n), yt + sag * 0.9); ctx.lineTo(u + (b - a) / (4 * n), yt + sag * 0.9); ctx.lineTo(u, yt + sag * 0.9 + 12 * z); ctx.closePath(); ctx.fill(); }
}
function platform(ctx, cam, x0, x1, Y, hp, top) {
  const z = cam.z, [a, yb] = K.proj(cam, x0, Y, 1), [b] = K.proj(cam, x1, Y, 1), yt = yb - hp * z;
  if (b < -40 || a > W + 40) return yt;
  ctx.save(); ctx.globalAlpha = 0.4; ctx.drawImage(K.glowSprite('#000000'), a - 20 * z, yb - 12 * z, b - a + 40 * z, 24 * z); ctx.restore();
  ctx.fillStyle = '#8a6440'; ctx.fillRect(a, yt, b - a, yb - yt);
  ctx.strokeStyle = 'rgba(40,24,10,0.35)'; ctx.lineWidth = Math.max(1, 2 * z); for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(a, K.lerp(yt, yb, k / 4)); ctx.lineTo(b, K.lerp(yt, yb, k / 4)); ctx.stroke(); }
  ctx.fillStyle = top || '#a8804e'; ctx.fillRect(a - 6 * z, yt - 6 * z, b - a + 12 * z, 9 * z);
  return yt;
}
function stallGoods(ctx, cam, t, kind, x0, x1, yt) {
  const z = cam.z, [a] = K.proj(cam, x0, 0, 1), [b] = K.proj(cam, x1, 0, 1);
  if (b < -40 || a > W + 40) return;
  if (kind === 'jars') for (let k = 0; k < 5; k++) { const x = K.lerp(a, b, (k + 0.5) / 5), h = (52 + (k % 2) * 14) * z; ctx.fillStyle = ['#a8643a', '#c08050', '#8a5232'][k % 3]; ctx.beginPath(); ctx.ellipse(x, yt - h * 0.5, 15 * z, h * 0.5, 0, 0, K.TAU); ctx.fill(); ctx.fillRect(x - 6 * z, yt - h - 6 * z, 12 * z, 10 * z); }
  if (kind === 'cloth') for (let k = 0; k < 6; k++) { const x = K.lerp(a, b, (k + 0.5) / 6); for (let q = 0; q < 3; q++) { ctx.fillStyle = ['#b04a3a', '#2f6fa8', '#d8b860', '#5e7a4a', '#8a4a7a', '#e0d4b8'][(k + q * 2) % 6]; ctx.fillRect(x - 14 * z, yt - (q + 1) * 10 * z, 28 * z, 9 * z); } }
}
function marketSet(ctx, cam, t, P, items, o = {}) {
  sky(ctx, cam, t, P);
  K.drawLayer(ctx, cam, A.far1, 0); K.haze(ctx, cam.hy - 160 * cam.z, 160, P.hazeC, P.hazeA);
  K.drawLayer(ctx, cam, A.far2, 0); K.haze(ctx, cam.hy - 60 * cam.z, 120, P.hazeC, P.hazeA * 0.8);
  const S = A.market, [sx, sy, z] = K.proj(cam, S.X0, S.Y0, 1);
  if (sx < W && sx + S.w * z > 0) ctx.drawImage(S.c, sx, sy, S.w * z, S.h * z);
  K.drawLayer(ctx, cam, { variants: [A.earth], p: 1, x0: -1200, y0: FB - 4, tile: true }, 0);
  const yb = K.proj(cam, 0, FB - 4, 1)[1], ao = ctx.createLinearGradient(0, yb - 4, 0, yb + 40 * cam.z); ao.addColorStop(0, K.rgba('#2a1608', 0.4)); ao.addColorStop(1, K.rgba('#2a1608', 0));
  ctx.fillStyle = ao; ctx.fillRect(0, yb - 4, W, 44 * cam.z + 4);
  const list = [...items];
  list.push({ Y: STALL.Yp - 30, f: () => { awning(ctx, cam, t, STALL.x0 - 20, STALL.x1 + 20, STALL.Yp - 30, 440, '#3e7a4a', '#efe6cc'); awning(ctx, cam, t, 3000, 3240, STALL.Yp - 30, 420, '#a84a3a', '#efe6cc'); } });
  list.push({ Y: STALL.Yp, f: () => {
    const yt = platform(ctx, cam, STALL.x0, STALL.x1, STALL.Yp, STALL.hp);
    const z = cam.z;
    for (let k = 0; k < 4; k++) { const [x] = K.proj(cam, STALL.x0 + 30 + k * 54, 0, 1); basketG(ctx, x, yt - 2 * z, 26 * z, 1); }
    // the coins of the morning on the edge of the platform (until he puts them away)
    const n = coinsOn(t);
    if (n > 0) { const [x] = K.proj(cam, STALL.x1 - 26, 0, 1); coinHeap(ctx, [x, yt - 4 * z], 6 * z, n, t); }
    // the cloth he draws over his fruit
    const cv = io(t, 38.55, 39.1);
    if (cv > 0.01) { const [a] = K.proj(cam, STALL.x0 + 2, 0, 1), [b] = K.proj(cam, STALL.x1 - 50, 0, 1); ctx.fillStyle = '#d8ccb0'; ctx.beginPath(); ctx.moveTo(b, yt - 2 * z); ctx.lineTo(b, yt - 60 * z); ctx.quadraticCurveTo(K.lerp(b, a, cv * 0.5), yt - 72 * z, K.lerp(b, a, cv), yt - 52 * z); ctx.lineTo(K.lerp(b, a, cv), yt - 2 * z); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(60,40,20,0.3)'; ctx.lineWidth = 2 * z; ctx.stroke(); }
    const yt2 = platform(ctx, cam, 3020, 3220, STALL.Yp, 80); stallGoods(ctx, cam, t, 'jars', 3020, 3220, yt2);
  } });
  list.push({ Y: GY + 150, f: () => marketFront(ctx, cam) });
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  finish(ctx, cam, t, P, o);
}
// sacks, jars and a crate along the near edge of the street
function marketFront(ctx, cam) {
  const z = cam.z;
  for (const [X, kind, c] of [[3110, 'sack', '#c8b088'], [3170, 'sack', '#b89a70'], [3290, 'jar', '#a8643a'], [3700, 'crate', '#8a6440'], [3760, 'sack', '#c8b088'], [3930, 'jar', '#c08050'], [4230, 'sack', '#b89a70']]) {
    const [x, y] = K.proj(cam, X, GY + 150, 1);
    if (x < -120 || x > W + 120) continue;
    ctx.save(); ctx.globalAlpha = 0.4; ctx.drawImage(K.glowSprite('#000000'), x - 50 * z, y - 8 * z, 100 * z, 16 * z); ctx.restore();
    if (kind === 'sack') { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x - 34 * z, y); ctx.quadraticCurveTo(x - 46 * z, y - 40 * z, x - 30 * z, y - 76 * z); ctx.lineTo(x + 30 * z, y - 76 * z); ctx.quadraticCurveTo(x + 46 * z, y - 40 * z, x + 34 * z, y); ctx.closePath(); ctx.fill(); ctx.fillStyle = K.shade(c, -0.22); ctx.beginPath(); ctx.ellipse(x, y - 76 * z, 28 * z, 9 * z, 0, 0, K.TAU); ctx.fill(); ctx.fillStyle = K.shade(c, 0.2); ctx.beginPath(); ctx.ellipse(x, y - 78 * z, 22 * z, 6 * z, 0, 0, K.TAU); ctx.fill(); }
    if (kind === 'jar') { ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(x, y - 44 * z, 32 * z, 44 * z, 0, 0, K.TAU); ctx.fill(); ctx.fillRect(x - 13 * z, y - 104 * z, 26 * z, 20 * z); ctx.fillStyle = 'rgba(255,255,255,0.16)'; ctx.beginPath(); ctx.ellipse(x - 12 * z, y - 50 * z, 7 * z, 22 * z, 0, 0, K.TAU); ctx.fill(); }
    if (kind === 'crate') { ctx.fillStyle = c; ctx.fillRect(x - 44 * z, y - 60 * z, 88 * z, 60 * z); ctx.strokeStyle = 'rgba(40,24,10,0.4)'; ctx.lineWidth = 3 * z; ctx.strokeRect(x - 44 * z, y - 60 * z, 88 * z, 60 * z); ctx.beginPath(); ctx.moveTo(x - 44 * z, y - 30 * z); ctx.lineTo(x + 44 * z, y - 30 * z); ctx.stroke(); for (let k = 0; k < 4; k++) { ctx.fillStyle = ['#e8a030', '#c8d050', '#e06030', '#f0c040'][k]; ctx.beginPath(); ctx.arc(x - 30 * z + k * 20 * z, y - 66 * z, 9 * z, 0, K.TAU); ctx.fill(); } }
  }
}
function courtSet(ctx, cam, t, P, items, o = {}) {
  sky(ctx, cam, t, P);
  K.drawLayer(ctx, cam, A.far1, 0); K.haze(ctx, cam.hy - 160 * cam.z, 160, P.hazeC, P.hazeA);
  const S = A.court, [sx, sy, z] = K.proj(cam, S.X0, S.Y0, 1);
  ctx.drawImage(S.c, sx, sy, S.w * z, S.h * z);
  // lamps in the arches
  for (let k = 0; k < 6; k++) {
    const X = -640 + k * 230; if (X > CRT.mih - 170) break;
    const [x, y] = K.proj(cam, X, FB - 250, 1), fl = 0.85 + 0.15 * Math.sin(t * 6 + k);
    ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 2 * z; ctx.beginPath(); ctx.moveTo(x, y - 60 * z); ctx.lineTo(x, y); ctx.stroke();
    ctx.fillStyle = '#c8a050'; ctx.beginPath(); ctx.moveTo(x - 12 * z, y); ctx.lineTo(x + 12 * z, y); ctx.lineTo(x + 8 * z, y + 22 * z); ctx.lineTo(x - 8 * z, y + 22 * z); ctx.closePath(); ctx.fill();
    K.glow(ctx, x, y + 12 * z, 70 * z, '#ffc070', 0.5 * fl);
  }
  K.drawLayer(ctx, cam, { variants: [A.flags], p: 1, x0: -1200, y0: GY0, tile: true }, 0);
  const yb = K.proj(cam, 0, FB - 4, 1)[1], ao = ctx.createLinearGradient(0, yb - 4, 0, yb + 40 * cam.z); ao.addColorStop(0, K.rgba('#2a1608', 0.35)); ao.addColorStop(1, K.rgba('#2a1608', 0));
  ctx.fillStyle = ao; ctx.fillRect(0, yb - 4, W, 44 * cam.z + 4);
  const list = [...items];
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  finish(ctx, cam, t, P, o);
}

// ------------------------------------------------------------------ the people
// O, the old man: S2 he picks a bunch; S3 he gives the key, a hand on the young man's shoulder, and walks away along the path
function oldMan(t) {
  const a = { who: 'O', X: -400, Y: GY, facing: 1, look: LK.O, sc: 1 };
  if (t < 14.8) {
    const tg = toLocal(a, -322, GY - 386);
    const up = io(t, 10.8, 11.6) * (1 - io(t, 12.05, 12.55)), shake = 0.012 * Math.sin((t - 11.6) * 40) * pulse(t, 11.6, 11.7, 11.9, 12.0);
    const hold = io(t, 12.05, 12.55) * (1 - io(t, 13.9, 14.3)), put = pulse(t, 13.9, 14.25, 14.4, 14.75);
    let hn = mixP(REST[1], [tg[0] + shake, tg[1]], up), hf = mixP(REST[0], [tg[0] - 0.05, tg[1] + 0.1], up * 0.6);
    hn = mixP(hn, [0.2, -0.6], hold); hf = mixP(hf, [0.15, -0.58], hold);
    hn = mixP(hn, [0.3, -0.2], put);
    const look = io(t, 9.8, 10.6) * (1 - io(t, 12.2, 12.6));
    const head = -0.2 * look - 0.1 * up + 0.14 * hold + 0.04 * Math.sin(t * 1.3) * hold + 0.14 * put - 0.08 * pulse(t, 14.4, 14.6, 14.7, 14.8);
    a.pose = K.standPose({ lean: 0.05 + 0.35 * put, hands: [hf, hn], headTilt: head + breathe(t) });
    a.draw = (ctx, cam, m) => {
      if (t >= 11.95 && t < 14.4) { const h = handScr(m, 1); drawBunch(ctx, h[0] - 8 * cam.z, h[1] - 18 * cam.z, 1.05 * BK * cam.z, 0, -0.15 + 0.1 * Math.sin(t * 1.4)); if (t > 12.6 && t < 13.9) sparkle(ctx, h[0] + 4 * cam.z, h[1] + 6 * cam.z, 14 * cam.z, 0.7 * Math.max(0, Math.sin((t - 12.6) * 2.4))); }
    };
    return a;
  }
  a.X = -70; a.facing = -1;
  if (t < 19.2) {
    const greet = pulse(t, 16.6, 16.9, 17.0, 17.25);
    const belt = pulse(t, 17.1, 17.4, 17.45, 17.65), out = io(t, 17.6, 18.05) * (1 - io(t, 18.3, 18.6));
    const tg = toLocal(a, -165, GY - 196);
    let hf = mixP(REST[0], CHEST, greet); hf = mixP(hf, WAIST, belt); hf = mixP(hf, tg, out);
    const look = turn(t, 15.3, 0, 1, 0.4);
    a.pose = K.standPose({ lean: 0.06 + 0.05 * out, hands: [hf, REST[1]], headTilt: 0.1 * greet + 0.04 * out + breathe(t) - 0.04 * look });
    a.draw = (ctx, cam, m) => {
      if (t >= 17.3 && t < 18.3) { const h = handScr(m, 0); ironKey(ctx, h[0] - 4 * cam.z, h[1], 84 * cam.z, -0.2, 0.5 * pulse(t, 17.7, 17.9, 18.0, 18.2)); }
    };
    return a;
  }
  if (t < 21.3) {
    // he steps closer and lays his hand on the young man's shoulder
    const u = io(t, 19.2, 19.7);
    a.X = K.lerp(-70, -150, u);
    if (t < 19.7) { walk(a, (t - 19.2) * 160, 0.06); return a; }
    const sh = io(t, 19.7, 20.0) * (1 - io(t, 20.9, 21.2));
    const tg = toLocal(a, -240, GY - 0.8 * MH);
    const hf = mixP(REST[0], tg, sh);
    a.pose = K.standPose({ lean: 0.06 + 0.04 * sh, hands: [hf, REST[1]], headTilt: 0.06 * sh + 0.05 * pulse(t, 20.2, 20.4, 20.5, 20.8) + breathe(t) });
    return a;
  }
  // he turns and walks slowly away along the path (no light effect: nothing of the unseen is suggested)
  a.facing = turn(t, 21.3, -1, 1, 0.35);
  const d = Math.max(0, t - 21.6) * 150;
  a.X = -150 + d; a.Y = K.lerp(GY, FB + 30, K.clamp(d / 560)); a.sc = K.lerp(1, 0.86, K.clamp(d / 560));
  if (t < 21.6) a.pose = K.standPose({ hands: REST, headTilt: 0.04 });
  else walk(a, d, 0.08);
  return a;
}
// A, the young man
function young(t) {
  const a = { who: 'A', X: -260, Y: GY, facing: 1, look: LK.A, sc: 1 };
  if (t < 24.6) {
    if (t < 16.6) { a.X = -540 + (t - 14.8) * 155.5; walk(a, (t - 14.8) * 155.5, 0.05); return a; }
    const greet = pulse(t, 16.6, 16.9, 17.0, 17.25);
    const take = io(t, 17.85, 18.3) * (1 - io(t, 18.4, 18.8)), chest = io(t, 18.4, 18.8) * (1 - io(t, 22.4, 22.8));
    const tg = toLocal(a, -165, GY - 194);
    let hn = mixP(REST[1], CHEST, greet), hf = REST[0];
    hn = mixP(hn, [tg[0], tg[1] + 0.01], take); hf = mixP(hf, [tg[0] - 0.04, tg[1] + 0.03], take);
    hn = mixP(hn, [0.12, -0.64], chest); hf = mixP(hf, [0.1, -0.62], chest);
    // after the old man leaves he looks at the key in his open hands, then at the vines
    const look = io(t, 22.4, 22.8) * (1 - io(t, 23.5, 23.9));
    hn = mixP(hn, [0.22, -0.5], look); hf = mixP(hf, [0.18, -0.5], look);
    const follow = io(t, 21.6, 22.4) * (1 - io(t, 22.4, 22.6));
    const head = 0.1 * greet + 0.14 * pulse(t, 18.5, 18.8, 19.0, 19.3) + 0.08 * pulse(t, 20.1, 20.35, 20.5, 20.8) + 0.2 * look - 0.16 * io(t, 23.6, 24.1) - 0.04 * follow;
    a.pose = K.standPose({ lean: 0.03 + 0.04 * take + 0.04 * look, hands: [hf, hn], headTilt: head + breathe(t, 1) });
    a.draw = (ctx, cam, m) => {
      if (t >= 18.3) { const h = handScr(m, 1), f = handScr(m, 0); ironKey(ctx, (h[0] + f[0]) / 2, (h[1] + f[1]) / 2 - 2 * cam.z, 84 * cam.z, -0.15 + 0.2 * look, 0.6 * pulse(t, 22.6, 22.9, 23.1, 23.4)); }
    };
    return a;
  }
  if (t < 28.4) {
    // the sluice: he bends, lifts the board, straightens and follows the running water
    a.X = SLX - 80; a.Y = CHY - 8;
    if (t < 26.3) {
      const grab = io(t, 24.8, 25.1) * (1 - io(t, 25.65, 26.0)), lift = io(t, 25.1, 25.6);
      const tg = toLocal(a, SLX - 4, CHY - 30 - SLH - 30 * lift);
      const hn = mixP(REST[1], tg, grab), hf = mixP(REST[0], [tg[0] - 0.03, tg[1] + 0.05], grab);
      a.pose = K.standPose({ lean: 0.16 * grab - 0.04 * lift, hands: [hf, hn], headTilt: 0.2 + 0.06 * grab - 0.06 * io(t, 26.0, 26.3) + breathe(t) });
      return a;
    }
    const d = (t - 26.3) * 135; a.X = SLX - 80 + d; walk(a, d, 0.05);
    a.pose.headTilt += 0.12;
    return a;
  }
  if (t < 31.4) {
    // time-lapse: three bunches into the baskets
    a.X = 196;
    let hn = REST[1], hf = REST[0], lean = 0, head = 0;
    for (const [X, tp] of [[236, 28.95], [262, 29.75], [298, 30.55]]) {
      const c = tp - 0.35, tg = toLocal(a, X, GY - 386);
      const up = pulse(t, c, c + 0.3, c + 0.4, c + 0.6), dn = pulse(t, c + 0.4, c + 0.6, c + 0.65, c + 0.8);
      hn = mixP(hn, tg, up); hn = mixP(hn, [0.34, -0.22], dn); hf = mixP(hf, [tg[0] - 0.06, tg[1] + 0.08], up * 0.6);
      lean += 0.3 * dn; head += -0.16 * up + 0.12 * dn;
    }
    a.pose = K.standPose({ lean, hands: [hf, hn], headTilt: head + breathe(t) });
    a.draw = (ctx, cam, m) => { for (const [, tp] of [[236, 28.95], [262, 29.75], [298, 30.55]]) if (t > tp && t < tp + 0.42) { const h = handScr(m, 1); drawBunch(ctx, h[0] - 6 * cam.z, h[1] - 16 * cam.z, 0.95 * BK * cam.z, 0, 0.2); } };
    return a;
  }
  if (t < 43.0) return seller(t);
  return a;
}
// the market: he sells, the coins; men walk to the mosque; he puts the coins away, covers the fruit and goes with them
const coinsOn = (t) => (t < 37.95 ? 5 + (t >= 34.95 ? 3 : 0) : 0);
function seller(t) {
  const a = { who: 'A', X: STALL.X + 20, Y: STALL.Ys, facing: -1, look: LK.A, sc: 0.97 };
  if (t < 39.2) {
    let hn = REST[1], hf = REST[0], lean = 0, head = 0;
    // a bunch handed over the platform (33.0 - 33.85)
    const lift = pulse(t, 32.9, 33.2, 33.25, 33.45), give = pulse(t, 33.4, 33.65, 33.85, 34.05);
    hn = mixP(hn, toLocal(a, STALL.x0 + 84, STALL.Yp - 104), lift); hn = mixP(hn, toLocal(a, STALL.X - 104, GY - 250), give);
    // his palm held out for the coins (34.2 - 34.8), then onto the heap
    const palm = pulse(t, 34.15, 34.35, 34.75, 34.95);
    hn = mixP(hn, toLocal(a, STALL.X - 96, GY - 236), palm); hn = mixP(hn, toLocal(a, STALL.x1 - 26, STALL.Yp - 100), pulse(t, 34.75, 34.95, 35.05, 35.25));
    // the coins: his fingers over the heap; he looks down at them
    const count = pulse(t, 35.6, 35.9, 36.9, 37.3);
    hn = mixP(hn, toLocal(a, STALL.x1 - 30, STALL.Yp - 104 + 4 * Math.sin(t * 7)), count);
    // he looks up at the man who beckons, nods; the coins into his purse; the cloth over the fruit
    const scoop = pulse(t, 37.75, 37.95, 38.0, 38.15), purseB = pulse(t, 38.0, 38.15, 38.35, 38.5);
    hn = mixP(hn, toLocal(a, STALL.x1 - 26, STALL.Yp - 100), scoop); hn = mixP(hn, WAIST, purseB);
    const cover = io(t, 38.5, 38.6) * (1 - io(t, 39.05, 39.2)), cx = K.lerp(STALL.x1 - 50, STALL.x0 + 2, io(t, 38.55, 39.1));
    hn = mixP(hn, toLocal(a, cx, STALL.Yp - 150), cover); hf = mixP(hf, toLocal(a, cx + 20, STALL.Yp - 148), cover);
    lean = 0.08 * lift + 0.06 * give + 0.05 * palm + 0.14 * count + 0.1 * scoop + 0.14 * cover;
    head = 0.08 * pulse(t, 32.6, 32.8, 32.9, 33.1) + 0.12 * lift + 0.2 * count + 0.14 * cover - 0.1 * pulse(t, 37.3, 37.5, 37.6, 37.75) + 0.1 * pulse(t, 37.55, 37.65, 37.7, 37.8) + 0.06 * palm;
    a.pose = K.standPose({ lean, hands: [hf, hn], headTilt: head + breathe(t, 2) });
    a.draw = (ctx, cam, m) => {
      const h = handScr(m, 1), z = cam.z;
      if (t >= 33.2 && t < 33.85) drawBunch(ctx, h[0] - 4 * z, h[1] - 14 * z, 0.95 * BK * z, 0, 0.1);
      if (t >= 34.55 && t < 34.95) coinHeap(ctx, [h[0], h[1] - 3 * z], 6 * z, 3, t);
      if (t >= 35.9 && t < 37.0) { const g = Math.max(0, Math.sin((t - 35.9) * 5.5)); sparkle(ctx, h[0] + 6 * z, h[1] + 8 * z, 16 * z, 0.8 * g); }
      if (t >= 38.0) { const p = handScr(m, 0); purse(ctx, m.sx + m.facing * 0.07 * m.s, m.sy - 0.46 * m.s, m.s * 0.85, 0.1); }
    };
    return a;
  }
  // he comes out from behind the platform and walks with the men to the mosque
  a.facing = turn(t, 39.2, -1, 1, 0.3);
  if (t < 39.5) { a.pose = K.standPose({ hands: REST, headTilt: 0.03 }); }
  else {
    const d = (t - 39.5) * 150;
    const f = K.clamp((d - 140) / 160);
    a.X = STALL.X + 20 + d; a.Y = K.lerp(STALL.Ys, GY + 24, f); a.sc = K.lerp(0.97, 1, f);
    walk(a, d, 0.05);
  }
  a.draw = (ctx, cam, m) => purse(ctx, m.sx + m.facing * 0.07 * m.s, m.sy - 0.46 * m.s, m.s * 0.85, 0.1);
  return a;
}
function buyer(t) {
  const a = { who: 'B1', X: 3320, Y: GY + 8, facing: 1, look: LK.B1, sc: 1 };
  if (t < 32.6) { a.X = 3320 - (32.6 - t) * 140; walk(a, a.X + 4000, 0.05); a.alpha = K.clamp((t - 31.2) / 0.4); }
  else if (t < 35.3) {
    let hn = REST[1], hf = [0.16, -0.42];
    const point = pulse(t, 32.6, 32.85, 33.0, 33.2), take = pulse(t, 33.45, 33.7, 33.85, 34.0), pay = pulse(t, 34.15, 34.35, 34.6, 34.8), chest = pulse(t, 34.85, 35.0, 35.1, 35.3);
    hn = mixP(hn, [0.36, -0.62], point); hn = mixP(hn, toLocal(a, STALL.X - 104, GY - 244), take); hn = mixP(hn, toLocal(a, STALL.X - 96, GY - 262), pay); hn = mixP(hn, CHEST, chest);
    a.pose = K.standPose({ lean: 0.04 * take + 0.05 * pay, hands: [hf, hn], headTilt: 0.06 + 0.1 * chest + breathe(t) });
  } else {
    a.facing = turn(t, 35.3, 1, -1, 0.3);
    if (t < 35.6) a.pose = K.standPose({ hands: [[0.16, -0.42], REST[1]] });
    else { a.X = 3320 - (t - 35.6) * 130; walk(a, (t - 35.6) * 130, 0.05); a.pose.hands[0] = [0.16, -0.42]; }
  }
  a.draw = (ctx, cam, m) => {
    const f = handScr(m, 0), z = cam.z;
    basketG(ctx, f[0] + 4 * z * m.facing, f[1] + 34 * z, 20 * z, t > 34.0 ? 0.25 : 0);
    if (t >= 33.85 && t < 34.0) { const h = handScr(m, 1); drawBunch(ctx, h[0], h[1] - 12 * z, 0.95 * BK * z, 0, 0.1); }
    if (t >= 34.15 && t < 34.6) { const h = handScr(m, 1); coinHeap(ctx, [h[0], h[1] - 3 * z], 6 * z, 3, t); }
    for (const ta of [34.6, 34.66, 34.72]) if (t >= ta && t < ta + 0.12) { const h = handScr(m, 1), u = (t - ta) / 0.12; coin(ctx, h[0] + 8 * z, K.lerp(h[1], h[1] + 18 * z, u * u), 6 * z, 0.5, 0.6); }
  };
  return a;
}
// men walking to the mosque; P1 stops at the stall and beckons with his hand
function goers(t) {
  return [['P1', 3150, GY + 44, 0], ['P2', 3020, GY + 30, 0.35], ['P3', 2900, GY + 52, 0.7]].map(([lk, X0, Y, dl]) => {
    const a = { who: lk, X: X0, Y, facing: 1, look: LK[lk], sc: 1, alpha: K.clamp((t - 36.2) / 0.4) };
    if (lk === 'P1') {
      const t1 = 37.0, t2 = 37.85, x1 = X0 + (t1 - 36.2) * 125;
      if (t < t1) { a.X = X0 + (t - 36.2) * 125; walk(a, Math.max(0, t - 36.2) * 125, 0.05); }
      else if (t < t2) {
        a.X = x1; a.facing = 1;
        const bk = pulse(t, 37.05, 37.25, 37.6, 37.8);
        a.pose = K.standPose({ hands: [REST[0], mixP(REST[1], [0.3, -0.62 + 0.03 * Math.sin(t * 9)], bk)], headTilt: -0.04 * bk + breathe(t) });
      } else { a.X = x1 + (t - t2) * 125; walk(a, (t - t2) * 125 + 80, 0.05); }
      return a;
    }
    const d = Math.max(0, t - 36.2 - dl) * 120;
    a.X = X0 + d; walk(a, d, 0.05);
    return a;
  });
}
// the row in the courtyard (no one stands in front of it): bowing, standing, prostration; he is the nearest
function prayPose(t, fold, ruku) {
  const chest = [[0.08, -0.62], [0.1, -0.63]], knees = [[0.1, -0.3], [0.12, -0.31]];
  let hf = mixP(REST[0], chest[0], fold), hn = mixP(REST[1], chest[1], fold);
  hf = mixP(hf, knees[0], ruku); hn = mixP(hn, knees[1], ruku);
  return K.standPose({ lean: 1.2 * ruku, hands: [hf, hn], headTilt: 0.12 * ruku + breathe(t) });
}
const ROWP = [{ lk: 'P2', X: 352, Y: FB + 18, sc: 0.86 }, { lk: 'P1', X: 312, Y: FB + 46, sc: 0.91 }, { lk: 'P3', X: 272, Y: FB + 74, sc: 0.96 }, { lk: 'A', X: 232, Y: FB + 102, sc: 1.0 }];
function row(t) {
  return ROWP.map((r, i) => {
    // (in the prayer the cloak is left off: the rig's cloak does not follow a deep bow)
    const a = { who: r.lk, X: r.X, Y: r.Y, sc: r.sc, facing: 1, look: { ...LK[r.lk], cloak: false }, inside: false };
    const dl = i * 0.04;
    const ruku = io(t, 43.5 + dl, 43.95 + dl) * (1 - io(t, 44.8 + dl, 45.25 + dl)), fold = 1 - io(t, 44.8 + dl, 45.2 + dl);
    if (t >= 45.7 + dl) { const p = K.prostratePose(K.lerp(0.4, 1, io(t, 45.7 + dl, 46.3 + dl))); p.neck = 0.25; a.pose = p; }
    else a.pose = prayPose(t + i, fold, ruku);
    return a;
  });
}

// ------------------------------------------------------------------ shots
const TOPC = [W / 2, 470];
const basketItem = (cam, X, Y, fill) => ({ Y, f: () => { const [x, y, z] = K.proj(cam, X, Y, 1); if (x > -100 && x < W + 100) basketG(cam.ctx, x, y, 0.09 * MH * z, fill); } });
// cover: under the arbour the key passes from the old man's hand to the young man's
function S0(ctx, t) {
  const ts = 18.02 + 0.12 * t, cam = camA(ctx, -168 + 4 * t, 1.62 + 0.01 * t, 1700), P = todAt(ts);
  orchardSet(ctx, cam, ts, P, [actorItem(cam, P, oldMan(ts)), actorItem(cam, P, young(ts)), basketItem(cam, -330, GY + 16, 0.3)], { rays: 0.6 });
}
// the camera comes down from the sky over the green valley to the vineyard (no figure)
function S1(ctx, t) {
  const u = io(t, 1.0, 9.8), cam = camA(ctx, K.lerp(260, -120, u), K.lerp(0.6, 0.9, u), K.lerp(2280, 1640, K.ease.inOutCubic(K.prog(t, 1.0, 9.8)))), P = todAt(t);
  orchardSet(ctx, cam, t, P, [basketItem(cam, -330, GY + 16, 0)], { rays: 0.8, birds: [1.6, 8, 7, 760, -1, 1] });
}
// «إن الدنيا حلوة خضرة»: the grapes; the old man picks a ripe bunch
function S2(ctx, t) {
  const cam = camA(ctx, kf(t, [[9.6, -440], [14.8, -350]]), kf(t, [[9.6, 2.12], [14.8, 2.3]]), 1720), P = todAt(t);
  orchardSet(ctx, cam, t, P, [actorItem(cam, P, oldMan(t)), basketItem(cam, -330, GY + 16, t > 14.4 ? 0.3 : 0)], { glint: 1, rays: 0.5, fly: [700, 1180] });
}
// «وإن الله مستخلفكم فيها»: the key; the hand on the shoulder; the old man walks away along the path
function S3(ctx, t) {
  const cam = camA(ctx, kf(t, [[14.8, -200], [21.2, -165], [24.6, -20]]), kf(t, [[14.8, 1.72], [21.2, 1.84], [24.6, 1.36]]), kf(t, [[14.8, 1560], [21.2, 1580], [24.6, 1600]])), P = todAt(t);
  orchardSet(ctx, cam, t, P, [actorItem(cam, P, oldMan(t)), actorItem(cam, P, young(t)), basketItem(cam, -330, GY + 16, 0.3)], { rays: 0.45, fly: [820, 1100] });
}
// «فينظر كيف تعملون»: the sluice, the water runs to the trees
function S4a(ctx, t) {
  const cam = camA(ctx, kf(t, [[24.6, 700], [26.4, 720], [28.4, 900]]), kf(t, [[24.6, 1.72], [28.4, 1.5]]), 1400), P = todAt(t);
  orchardSet(ctx, cam, t, P, [actorItem(cam, P, young(t))], { rays: 0.5 });
}
// time-lapse: the picking; the baskets fill
function S4b(ctx, t) {
  const cam = camA(ctx, kf(t, [[28.4, 250], [31.4, 270]]), kf(t, [[28.4, 1.62], [31.4, 1.7]]), 1500), P = todAt(t);
  const fills = [28.95, 29.75, 30.55].map((tp) => (t > tp + 0.42 ? 1 : 0));
  const items = [actorItem(cam, P, young(t)), basketItem(cam, 296, GY + 14, 0.35 + 0.65 * fills[0]), basketItem(cam, 350, GY + 22, 0.2 + 0.8 * fills[1]), basketItem(cam, 404, GY + 12, fills[2])];
  orchardSet(ctx, cam, t, P, items, { glint: 0.6, rays: 0.4 });
}
// the market: a sale; the coins
function S5a(ctx, t) {
  const cam = camA(ctx, kf(t, [[31.4, 3420], [36.4, 3450]]), kf(t, [[31.4, 1.7], [36.4, 1.86]]), 1540), P = todAt(t);
  marketSet(ctx, cam, t, P, [actorItem(cam, P, seller(t)), actorItem(cam, P, buyer(t))]);
}
// «فاتقوا الدنيا»: the men go to the mosque; he puts the coins away, covers his fruit and goes with them
function S5b(ctx, t) {
  const cam = camA(ctx, kf(t, [[36.4, 3540], [39.3, 3580], [43.0, 3980]]), kf(t, [[36.4, 1.42], [39.3, 1.46], [43.0, 1.22]]), kf(t, [[36.4, 1520], [43.0, 1500]])), P = todAt(t);
  const items = [actorItem(cam, P, seller(t)), ...goers(t).map((g) => actorItem(cam, P, g))];
  if (t < 36.4) items.push(actorItem(cam, P, buyer(t)));
  marketSet(ctx, cam, t, P, items);
}
// the courtyard: the row bows and prostrates
function S6(ctx, t) {
  const cam = camA(ctx, kf(t, [[43.0, 440], [47.8, 466]]), kf(t, [[43.0, 1.84], [47.8, 1.95]]), 1500), P = todAt(t);
  courtSet(ctx, cam, t, P, row(t).map((a) => actorItem(cam, P, a)), { rays: 0.7 });
}
// «واتقوا النساء»: the vines at sunset (no figure)
function S7a(ctx, t) {
  const cam = camA(ctx, kf(t, [[47.8, -40], [53.4, 60]]), kf(t, [[47.8, 2.25], [53.4, 2.1]]), kf(t, [[47.8, 1900], [53.4, 1860]])), P = todAt(t);
  orchardSet(ctx, cam, t, P, [], { glint: 0.5, rays: 0.9, birds: [48.6, 7, 6, 520, 1, 1.1] });
}
// «فإن أول فتنة بني إسرائيل كانت في النساء»: the valley at dusk, then night (no figure); the hadith page
function S7b(ctx, t) {
  const u = K.ease.outCubic(K.prog(t, 52.6, 71.8)), cam = camA(ctx, K.lerp(-60, 260, u), K.lerp(1.0, 0.62, u), K.lerp(1720, 1500, u)), P = todAt(t);
  orchardSet(ctx, cam, t, P, [basketItem(cam, -330, GY + 16, 0.3)], { birds: [53.5, 9, 8, 640, -1, 0.9] });
}
const SHOTS = [[0, S0, 0], [1.0, S1, 0.8], [10.0, S2, 0.8], [14.8, S3, 0.5], [24.6, S4a, 0.6], [28.4, S4b, 0.5], [31.4, S5a, 0.7], [36.4, S5b, 0.5],
  [43.0, S6, 0.7], [47.8, S7a, 0.8], [52.6, S7b, 1.2]];
function draw(ctx, t) {
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][0]) i--;
  const nb = SHOTS[i + 1], pb = SHOTS[i];
  if (nb && nb[2] > 0 && t > nb[0] - nb[2] / 2) dissolve(ctx, t, pb[1], nb[1], K.prog(t, nb[0] - nb[2] / 2, nb[0] + nb[2] / 2));
  else if (i > 0 && pb[2] > 0 && t < pb[0] + pb[2] / 2) dissolve(ctx, t, SHOTS[i - 1][1], pb[1], K.prog(t, pb[0] - pb[2] / 2, pb[0] + pb[2] / 2));
  else pb[1](ctx, t);
  for (const k of ['c1', 'c2', 'c3', 'c4', 'c5', 'c6']) ANCH[k] = TOPC;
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
  style: 'story_vineyard', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 860 }, hookBias: 0.1,
  endRegion: { top: 230, bottom: 1120 }, endBias: 0.22,
  scrim: 0.42, vignette: 0.45, grain: 0.045,
};
