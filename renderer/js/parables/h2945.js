// h2945 «إن الله عز وجل ينهاكم أن تحلفوا بآبائكم» ('Umar ibn al-Khattab; al-Bukhari 6647, Muslim 1646) : STORY EPISODE.
// The hadith: «قال رسول الله ﷺ: «إن الله عز وجل ينهاكم أن تحلفوا بآبائكم»، قال عمر: فوالله ما حلفت بها منذ سمعت رسول الله ﷺ نهى
// عنها ذاكرًا ولا آثرًا». HadeethEnc: «فمَن أراد الحلف فلا يحلف إلا بالله» · «ثم ذكر عُمَرُ … أنَّه لم يحلِفْ بها منذُ سَمِعَ رسولَ الله ﷺ
// ينهى عن ذلك، لا مُتعمِّدًا ولا ناقِلًا عن غيرِه حَلِفَه بغيرِ الله» (ذاكرًا: عامدًا · آثرًا: حاكيًا عن غيري أنه حلف بها) · lesson:
// «فَضِيلةُ عُمَر بِسُرْعَةِ امْتِثَالِه وَحُسْنِ فَهْمِهِ وتَوَرُّعِه». This narration tells no riding party and no oath scene: the film
// stages only what it tells - the ruling as words, then 'Umar telling men that he has never sworn by them since (neutral
// staging: the town, the time of day, the walk, the shade where men sit, time passing). Shots:
//   0  cover: under a palm-frond shade 'Umar (tall; brown robe, cream cloak, white head-cloth, black beard), sitting with
//      three men, his hand on his chest (the title over it)
//   1  hook + narrator line: dawn over an oasis town (palm groves, mud-brick houses, a rocky mountain): NO figure while the
//      narrator line names 'Umar and the Messenger of Allah ﷺ
//   2  «إن الله عز وجل ينهاكم أن تحلفوا بآبائكم»  the empty lane at sunrise (doves, light): the words are a caption at the top,
//      attached to no figure; no one stands for the speaker
//   3  morning: 'Umar walks up the lane, greets a man drawing water at the well; doves fly up; he comes to the shade where
//      three men sit; they greet him
//   4  «قال عمر: فوالله ما حلفت بها»  sitting with them: his hand on his chest, then his hand sweeps: never (his speech caption
//      above him)
//   5  «منذ سمعت رسول الله ﷺ نهى عنها»  closer: he goes on; the men lean in and nod
//   6  «ذاكرا» his hand taps his own chest (not of himself) · «ولا آثرا.» his hand goes outward, then waves: nor from others
//   7  the men lay their hands on their chests; 'Umar nods
//   8  golden hour: 'Umar walks on down the palm lane, time passes, the sun goes down; the hadith page.
// The Prophet ﷺ is never shown in any form: no figure, hand, shadow, seat or place stands for him; his words are only the
// caption of shot 2 over an empty lane, and 'Umar's words are captions above 'Umar. Nothing for Allah (no light or sign from
// the sky at «إن الله» or «فوالله»). Faceless adult men only (no women, no children). No text here: every string comes
// from render_data.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX;
const ANCH = {}, A = {};

// ------------------------------------------------------------------ characters
const LK = {
  // 'Umar: tall; brown robe, cream wool cloak, white head-cloth, black beard
  U: { skin: '#b88660', beard: '#1e1610', robe: '#6e4a32', robe2: '#e4d8be', cloak: true, wrap: '#f2ead8', wrapStyle: 'ghutra', trousers: '#4a3a2c' },
  L1: { skin: '#b4865f', beard: '#3a2a1e', robe: '#3e5e7e', wrap: '#ece4d0', wrapStyle: 'cap', trousers: '#3a3a40' },
  L2: { skin: '#c09272', beard: '#9a948a', robe: '#76784a', wrap: '#f4efe4', wrapStyle: 'turban', trousers: '#44483a' },
  L3: { skin: '#a87a58', beard: '#241a14', robe: '#a0623a', wrap: '#efe6d2', wrapStyle: 'turban', trousers: '#4a3428' },
  WM: { skin: '#b88a66', beard: '#5a4a3a', robe: '#4e6c7e', wrap: '#ddd6c6', wrapStyle: 'cap', trousers: '#3a3e44', rolled: true },
};
const US = 1.08;   // 'Umar is tall

// ------------------------------------------------------------------ time of day
const BASEP = { top: '#3f72b6', mid: '#8fb4da', low: '#ecdcc0', hor: '#f6e2b8', sunA: 1, sunX: 0.2, sunH: 420, cloudA: 0.7, cw: 0.15,
  grade: '#fff0d8', gradeA: 0.1, rim: '#ffe2b0', rimA: 0.6, key: '#fff2d8', keyA: 0.18, dir: -1, hazeC: '#eadcc4', hazeA: 0.3, dust: 0.2,
  shadowA: 0.42, glowC: '#ffe0a8', glowA: 0.08, shadowL: 1.1, star: 0, win: 0, night: 0, mist: 0, palmL: '#5e8442', palmD: '#2f4a26' };
const T = (o) => ({ ...BASEP, ...o });
const TOD = {
  dawn: T({ top: '#2c3868', mid: '#7a6c9a', low: '#dc9e8e', hor: '#ffcc9c', sunA: 0, sunH: -20, cloudA: 0.55, cw: 0.9, grade: '#dca8a8', gradeA: 0.28,
    rim: '#ffb894', rimA: 0.5, key: '#ffd2b4', keyA: 0.08, hazeC: '#c4a2b8', hazeA: 0.5, dust: 0.06, shadowA: 0.24, glowC: '#ffae80', glowA: 0.16,
    shadowL: 0.4, star: 0.35, win: 0.7, mist: 1, palmL: '#4e5e48', palmD: '#283028' }),
  sunrise: T({ top: '#40568e', mid: '#b29cae', low: '#ffc490', hor: '#ffe0aa', sunH: 110, cloudA: 0.6, cw: 0.75, grade: '#ffcfa0', gradeA: 0.2,
    rim: '#ffbe80', rimA: 0.85, key: '#ffe0b8', keyA: 0.16, hazeC: '#f0c6aa', hazeA: 0.42, dust: 0.3, shadowA: 0.36, glowC: '#ffbe70', glowA: 0.2,
    shadowL: 1.7, mist: 0.5, win: 0.15, palmL: '#7e8a4c', palmD: '#38482a' }),
  morning: T({}),
  golden: T({ top: '#465c9a', mid: '#bc98a6', low: '#ffb884', hor: '#ffd49a', sunX: 0.82, sunH: 150, cloudA: 0.75, cw: 0.8, grade: '#ffcf9c', gradeA: 0.2,
    rim: '#ffb46c', rimA: 0.92, key: '#ffd6a8', keyA: 0.18, hazeC: '#f2b890', hazeA: 0.45, dust: 0.35, shadowA: 0.36, glowC: '#ffb060', glowA: 0.24,
    shadowL: 1.8, dir: 1, mist: 0.2, palmL: '#8a8a48', palmD: '#3e4626' }),
  sunset: T({ top: '#2e3a6e', mid: '#8a6a86', low: '#f09a7a', hor: '#ffa868', sunX: 0.84, sunH: 30, sunA: 0.8, cloudA: 0.8, cw: 0.95, grade: '#e6a68a', gradeA: 0.32,
    rim: '#ff9e64', rimA: 0.7, key: '#ffb880', keyA: 0.14, hazeC: '#d6a890', hazeA: 0.4, dust: 0.12, shadowA: 0.3, glowC: '#ff9a58', glowA: 0.22,
    shadowL: 0.9, dir: 1, win: 0.5, mist: 0.3, palmL: '#6a6248', palmD: '#2e2e26', night: 0.3 }),
  dusk: T({ top: '#151d3e', mid: '#3c3c6c', low: '#8c627a', hor: '#c27c6a', sunA: 0, sunX: 0.84, sunH: -40, cloudA: 0.45, cw: 0.9, grade: '#8a94c4', gradeA: 0.42,
    rim: '#ffb070', rimA: 0.4, key: '#ffc890', keyA: 0.08, hazeC: '#6c6c92', hazeA: 0.35, dust: 0.02, shadowA: 0.24, glowA: 0.06, shadowL: 0.2,
    dir: 1, star: 0.8, win: 1, mist: 0.4, palmL: '#3e4644', palmD: '#1c2024', night: 1 }),
};
function todAt(t) {
  return K.palAt(t, [[0, TOD.dawn], [6, TOD.dawn], [12, TOD.sunrise], [17.5, TOD.morning], [48.5, TOD.morning], [49.2, TOD.golden], [54, TOD.golden],
    [59, TOD.sunset], [62.8, TOD.dusk]]);
}

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const REST = [[-0.02, -0.5], [0.02, -0.49]], CHEST = [0.07, -0.66], CHS = [0.05, -0.29], KNEE = [[0.17, -0.17], [0.19, -0.16]];
const breathe = (t, ph = 0) => 0.006 * Math.sin(t * 1.9 + ph);
const cm = (X, z, hy) => ({ x: X, y: 0, z, hy, cx: W / 2 });
function camA(ctx, X, z, sy, Y = GY) { const c = cm(X, z, sy - Y * z); c.ctx = ctx; return c; }
function light(P, o = {}) {
  const sh = o.shade || 0;
  return { dir: P.dir, rim: P.rim, rimA: P.rimA * (1 - 0.6 * sh), key: P.key, keyA: P.keyA * (1 - 0.5 * sh), amb: sh > 0 ? '#3a2616' : (P.night > 0.3 ? '#2a3058' : '#2a2436'),
    ambA: sh > 0 ? 0.12 * sh : 0.05 + 0.12 * P.night, shadow: '#24182a', tex: 0.12 };
}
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
  if (a.pose.mode === 'stand' && !a.shade) castShadow(ctx, x, y, s, P, al);
  K.figure(ctx, x, y, s, a.facing, a.pose, a.look, light(P, { shade: a.shade }), { shadowA: P.shadowA * al, alpha: al });
  return a;
}
const walk = (a, dist, lean = 0.05) => { a.pose = K.walkPose(dist / (MH * (a.sc || 1)), { lean }); return a; };
const actorItem = (cam, P, a) => ({ Y: a.Y, f: () => { man(cam.ctx, cam, a, P); if (a.draw && (a.alpha ?? 1) > 0.01) a.draw(cam.ctx, cam, a); } });

// ------------------------------------------------------------------ painting (setup)
function paintClouds() {
  const base = K.paintSky({ w: 2160, h: 900, seed: 71, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.2, y1: 0.85, cover: 0.32, col: '#c9cfdc', lit: '#ffffff', litBottom: 0.75, sx: 640, sy: 70, flat: false } });
  return [base, K.tint(base, '#ff9c70', 0.6, { lift: '#ff8a70', liftA: 0.14 })];
}
function paintFar() {
  // a rocky mountain (reddish brown, ridged) and lower dark hills
  const r1 = K.paintRidge({ w: 2600, h: 640, seed: 29, top: 260, amp: 170, cells: 3, oct: 5, stops: [[0, '#b08a7c'], [0.5, '#9a7468'], [1, '#86645a']], paint: 0.7, rim: { col: '#ffe8d0', a: 0.35, w: 2 },
    deco: (x, ry) => { for (let i = 0; i < 220; i++) { const u = K.rnd(i, 31) * 2600, y = ry(u) + 10 + K.rnd(i, 32) * 300; x.strokeStyle = K.rgba(K.rnd(i, 33) > 0.5 ? '#6a4a40' : '#d8b0a0', 0.25); x.lineWidth = 2; x.beginPath(); x.moveTo(u, y); x.lineTo(u + 20 + K.rnd(i, 34) * 40, y + 30 + K.rnd(i, 35) * 60); x.stroke(); } } });
  A.far1 = { variants: [r1.c], p: 0.04, x0: -1300, y0: -660, tile: true };
  const r2 = K.paintRidge({ w: 2800, h: 560, seed: 37, top: 250, amp: 80, cells: 5, oct: 4, stops: [[0, '#8a7262'], [0.4, '#7a6656'], [1, '#6a5a4a']], paint: 0.5, rim: { col: '#ffe0c0', a: 0.2, w: 2 } });
  A.far2 = { variants: [r2.c], p: 0.09, x0: -1400, y0: -440, tile: true };
}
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
  // date clusters under the crown
  x.fillStyle = '#b86a2a'; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(tx + s * hh * 0.04, ty + hh * 0.05, hh * 0.025, hh * 0.04, 0, 0, K.TAU); x.fill(); }
}
// the oasis far behind the town: dense palm groves and clusters of flat roofs (tiles)
const OW = 3000, OH = 720, OP = 0.3;
const OWIN = [];
function paintOasis() {
  const [c, x] = K.mk(OW, OH), base = 640;
  for (let i = 0; i < 70; i++) {
    const u = K.rnd(i, 41) * OW, hh = 160 + K.rnd(i, 42) * 120;
    for (const ox of [0, OW, -OW]) palmShape(x, u + ox, base - 120 - K.rnd(i, 43) * 80, hh, (K.rnd(i, 44) - 0.5) * 40, K.shade('#4e6a3a', (K.rnd(i, 45) - 0.5) * 0.25), '#6a5a44');
  }
  const houses = [];
  for (let i = 0; i < 90; i++) {
    const cl = Math.floor(K.rnd(i, 51) * 6), u = (cl + 0.5) * (OW / 6) + (K.rnd(i, 52) - 0.5) * 380;
    houses.push({ u, y: base - 60 - K.rnd(i, 53) * 120, w: 30 + K.rnd(i, 54) * 50, h: 22 + K.rnd(i, 55) * 30, col: ['#d6b48a', '#c8a47a', '#e0c49a', '#bf9a70'][i % 4], i });
  }
  houses.sort((p, q) => p.y - q.y);
  for (const hs of houses) for (const ox of [0, OW, -OW]) {
    const { u, y, w, h, col, i } = hs, X = u + ox;
    x.fillStyle = K.shade(col, -0.22); x.fillRect(X + w * 0.5, y - h, w * 0.22, h + 3);
    x.fillStyle = col; x.fillRect(X - w * 0.5, y - h, w, h + 3);
    x.fillStyle = K.shade(col, 0.12); x.fillRect(X - w * 0.5 - 1, y - h - 3, w + 2, 4);
    x.fillStyle = '#4a3424'; x.fillRect(X - 3, y - h * 0.5, 5, 7);
    if (ox === 0 && K.rnd(i, 56) < 0.5) OWIN.push([u, y - h * 0.5 + 3, K.rnd(i, 57)]);
  }
  for (let i = 0; i < 60; i++) {
    const u = K.rnd(i, 61) * OW, hh = 200 + K.rnd(i, 62) * 140;
    for (const ox of [0, OW, -OW]) palmShape(x, u + ox, base + 40, hh, (K.rnd(i, 63) - 0.5) * 50, K.shade('#55743e', (K.rnd(i, 64) - 0.5) * 0.25), '#76644a');
  }
  const g = x.createLinearGradient(0, 300, 0, OH); g.addColorStop(0, 'rgba(240,220,190,0)'); g.addColorStop(1, 'rgba(240,220,190,0.25)');
  x.globalCompositeOperation = 'source-atop'; x.fillStyle = g; x.fillRect(0, 0, OW, OH);
  A.oasis = { variants: [c], p: OP, x0: -1500, y0: 170 - OH, tile: true };
}
// the lane's houses (X -2400 .. 1800): mud brick, palm-trunk beams, wooden doors, palm crowns behind; the plain wall behind
// the shade (X -340 .. 340); the well stands in front of the houses at X WELL.X
const RW = { X0: -2400, X1: 1800, top: 720 };
function paintRow() {
  const pad = 20, w = RW.X1 - RW.X0, top = RW.top;
  const [c, x] = K.mk((w + 2 * pad) * PS, (top + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, top * PS);
  const L = (X) => X - RW.X0;
  for (let i = 0; i < 20; i++) palmShape(x, 60 + i * 215 + K.rnd(i, 71) * 90, -170, 380 + K.rnd(i, 72) * 140, (K.rnd(i, 73) - 0.5) * 70, K.shade('#55783c', (K.rnd(i, 74) - 0.5) * 0.2), '#7a6448');
  let X = RW.X0 - 10, i = 0;
  while (X < RW.X1) {
    let bw = 160 + K.rnd(i, 81) * 130, bh = 200 + K.rnd(i, 82) * 130;
    const plain = X + bw > -360 && X < 360;
    if (plain) { bw = 360 - X; bh = 230; }
    const col = plain ? '#d2b08a' : ['#d8b88c', '#cba47c', '#e0c49c', '#c49c72'][i % 4], x0 = L(X);
    x.fillStyle = col; x.fillRect(x0, -bh, bw, bh);
    for (let k = 0; k < (bw * bh) / 240; k++) K.dab(x, x0 + K.rnd(k + i * 991, 83) * bw, -K.rnd(k + i * 991, 84) * bh, 16 + K.rnd(k, 85) * 50, 3 + K.rnd(k, 86) * 6, (K.rnd(k, 87) - 0.5) * 0.3, K.shade(col, (K.rnd(k + i, 88) - 0.5) * 0.16), 0.3, k + i * 3000, 3);
    x.fillStyle = K.shade(col, 0.1); x.fillRect(x0 - 4, -bh - 12, bw + 8, 14);
    x.fillStyle = '#5a3e26'; for (let u = x0 + 14; u < x0 + bw - 8; u += 34) x.fillRect(u, -bh + 8, 10, 8);
    if (plain) {
      x.fillStyle = '#3a2618'; x.fillRect(L(-200), -170, 40, 46); x.strokeStyle = '#8a6440'; x.lineWidth = 3; for (let q = 1; q < 4; q++) { x.beginPath(); x.moveTo(L(-200) + q * 10, -170); x.lineTo(L(-200) + q * 10, -124); x.stroke(); }
    } else {
      const dx = x0 + bw * (0.25 + 0.5 * K.rnd(i, 89));
      x.fillStyle = '#3a2618'; x.beginPath(); x.roundRect(dx - 30, -156, 60, 156, [6, 6, 0, 0]); x.fill();
      x.fillStyle = '#7a5434'; x.fillRect(dx - 26, -150, 24, 150); x.fillRect(dx + 2, -150, 24, 150);
      x.fillStyle = '#5a3a22'; x.fillRect(dx - 40, -170, 80, 12);
      if (bh > 250) { x.fillStyle = '#3a2618'; x.fillRect(x0 + bw * 0.66, -bh + 50, 34, 40); }
      x.fillStyle = 'rgba(20,12,6,0.18)'; x.fillRect(x0 + bw - 18, -bh, 18, bh);
    }
    X += bw + 6; i++;
  }
  return { c, X0: RW.X0 - pad, Y0: FB - top, w: w + 2 * pad, h: top + 6 };
}
const GW = 2400, GY0 = FB - 70;
function paintEarth() {
  const Hc = 560, [c, x] = K.mk(GW, Hc);
  const g = x.createLinearGradient(0, 0, 0, Hc); g.addColorStop(0, '#cfb48a'); g.addColorStop(1, '#a88c62');
  x.fillStyle = g; x.fillRect(0, 0, GW, Hc);
  for (let i = 0; i < 1000; i++) {
    const cx = K.rnd(i, 91) * GW, cy = Math.pow(K.rnd(i, 92), 0.9) * Hc, L = (20 + K.rnd(i, 93) * 70) * (0.6 + cy / 400);
    for (const ox of [-GW, 0, GW]) K.dab(x, cx + ox, cy, L, 3 + cy / 140, 0, K.shade('#c2a67a', (K.rnd(i, 94) - 0.5) * 0.24), 0.25, i + 6100, 3);
  }
  const py = GY - GY0;
  x.fillStyle = 'rgba(236,214,172,0.18)'; x.fillRect(0, py - 26, GW, 52);
  for (let i = 0; i < 300; i++) { const cx = K.rnd(i, 95) * GW, cy = K.rnd(i, 96) * Hc, r = (1.5 + K.rnd(i, 97) * 3) * (0.6 + cy / 300); x.fillStyle = K.rgba('#5a4026', 0.2); x.beginPath(); x.ellipse(cx, cy, r * 1.3, r * 0.6, 0, 0, K.TAU); x.fill(); x.fillStyle = K.shade('#c8ae84', (K.rnd(i, 98) - 0.5) * 0.3); x.beginPath(); x.ellipse(cx, cy - r * 0.2, r * 1.1, r * 0.55, 0, 0, K.TAU); x.fill(); }
  for (let i = 0; i < 90; i++) { const cx = K.rnd(i, 99) * GW, cy = 6 + K.rnd(i, 100) * 30, n = 4; x.strokeStyle = K.shade('#8a8a4a', (K.rnd(i, 101) - 0.5) * 0.3); x.lineWidth = 2; for (let k = 0; k < n; k++) { const a = (k / (n - 1) - 0.5) * 1.2; for (const ox of [-GW, 0, GW]) { x.beginPath(); x.moveTo(cx + ox, cy); x.lineTo(cx + ox + Math.sin(a) * 14, cy - 14 * Math.cos(a)); x.stroke(); } } }
  return c;
}
// the palm-frond roof of the shade (one band, painted once)
const SHD = { x0: -330, x1: 330, yB: FB + 10, yF: GY + 74, h0: 446, h1: 500 };
function paintFronds() {
  const w = SHD.x1 - SHD.x0 + 120, h = 120, [c, x] = K.mk(w * PS, h * PS);
  x.scale(PS, PS);
  x.fillStyle = '#6a4a2c'; x.fillRect(0, 70, w, 12); x.fillRect(0, 40, w, 10);
  for (let i = 0; i < 420; i++) {
    const u = K.rnd(i, 111) * w, v = 20 + K.rnd(i, 112) * 70, L = 50 + K.rnd(i, 113) * 70, a = (K.rnd(i, 114) - 0.5) * 0.5 + (K.rnd(i, 115) > 0.5 ? 0 : Math.PI);
    const col = K.shade(K.rnd(i, 116) > 0.35 ? '#b89a5e' : '#8a9a52', (K.rnd(i, 117) - 0.5) * 0.3);
    x.strokeStyle = col; x.lineWidth = 2.6; x.beginPath(); x.moveTo(u, v); x.lineTo(u + Math.cos(a) * L, v + Math.sin(a) * L * 0.25); x.stroke();
    for (let k = 1; k < 7; k++) { const px = u + Math.cos(a) * L * k / 7, py = v + Math.sin(a) * L * 0.25 * k / 7; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a + 0.9) * 10, py + 9); x.stroke(); }
  }
  // the fringe hanging over the edge
  for (let i = 0; i < 120; i++) { const u = K.rnd(i, 118) * w; x.strokeStyle = K.shade('#a88a50', (K.rnd(i, 119) - 0.5) * 0.3); x.lineWidth = 2; x.beginPath(); x.moveTo(u, 86); x.lineTo(u + (K.rnd(i, 120) - 0.5) * 10, 100 + K.rnd(i, 121) * 18); x.stroke(); }
  return c;
}
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H);
  A.clouds = paintClouds();
  paintFar(); paintOasis();
  A.row = paintRow(); A.earth = paintEarth(); A.fronds = paintFronds();
}

// ------------------------------------------------------------------ sky, layers, finish
function sky(ctx, cam, t, P) {
  const hz = cam.hy - 40 * cam.z, g = ctx.createLinearGradient(0, hz - 1500, 0, hz + 30);
  g.addColorStop(0, P.top); g.addColorStop(0.45, P.mid); g.addColorStop(0.82, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  if (P.star > 0.02) K.stars(ctx, t, { n: 180, y0: 0, y1: Math.max(10, hz - 500), a: P.star, seed: 23 });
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
function mist(ctx, cam, t, P) {
  if (P.mist < 0.02) return;
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  const zp = 1 + (cam.z - 1) * OP;
  for (let i = 0; i < 5; i++) {
    const y = cam.hy + (60 + i * 40) * zp, x = ((t * (6 + i * 2) + i * 400 - cam.x * (0.3 + i * 0.05)) % 2400 + 2400) % 2400 - 700;
    ctx.globalAlpha = P.mist * (0.3 - i * 0.04);
    ctx.drawImage(K.glowSprite('#f2e2e6'), x, y - 60, 1800, 130);
    ctx.drawImage(K.glowSprite('#f2e2e6'), x - 2100, y - 50, 1800, 120);
  }
  ctx.restore();
}
function finish(ctx, cam, t, P, o = {}) {
  grade(ctx, P);
  const hz = cam.hy - 40 * cam.z;
  if (P.glowA > 0) K.glow(ctx, P.sunX * W, hz - P.sunH - 300, 1300, P.glowC, P.glowA, 'lighter', 0.55);
  if (o.rays > 0.01 && P.sunA > 0.05) K.rays(ctx, P.sunX * W - cam.x * 0.02, hz - P.sunH - 300, 1900, '#ffe0a8', 0.14 * o.rays * P.sunA, t, { n: 9, spread: 0.9, dir: Math.PI * (P.sunX > 0.5 ? 0.72 : 0.28), width: 0.06, seed: 7 });
  if (P.dust > 0.02) K.motes(ctx, t, { n: 26, y0: 500, y1: 1700, col: '#ffe8bf', a: P.dust, r: [1.2, 3], rise: 8, seed: 97 });
}

// ------------------------------------------------------------------ props
const WELL = { X: -1060, Y: FB + 22 };
function well(ctx, cam, t, pull) {
  const [x, y, z] = K.proj(cam, WELL.X, WELL.Y, 1);
  if (x < -200 * z || x > W + 200 * z) return;
  const r = 64 * z, h = 64 * z;
  ctx.save(); ctx.globalAlpha = 0.4; ctx.drawImage(K.glowSprite('#000000'), x - r * 1.3, y - 10 * z, r * 2.6, 24 * z); ctx.restore();
  ctx.fillStyle = '#6a4a30'; for (const s of [-1, 1]) ctx.fillRect(x + s * r * 0.85 - 6 * z, y - h - 180 * z, 12 * z, 180 * z);
  ctx.fillStyle = '#7a5838'; ctx.fillRect(x - r - 10 * z, y - h - 186 * z, 2 * r + 20 * z, 12 * z);
  const wr = 15 * z, wy = y - h - 168 * z;
  ctx.fillStyle = '#4a3624'; ctx.beginPath(); ctx.arc(x, wy, wr, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = '#8a6a4a'; ctx.lineWidth = Math.max(1, 2 * z); const ang = -pull * 0.08;
  for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(x + Math.cos(ang + k * 2.1) * wr, wy + Math.sin(ang + k * 2.1) * wr); ctx.lineTo(x - Math.cos(ang + k * 2.1) * wr, wy - Math.sin(ang + k * 2.1) * wr); ctx.stroke(); }
  const by = y - h + 8 * z - pull * z;
  ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = Math.max(1, 2 * z); ctx.beginPath(); ctx.moveTo(x + wr * 0.6, wy); ctx.lineTo(x + wr * 0.6, by); ctx.stroke();
  if (by < y - h + 2 * z) { ctx.fillStyle = '#6a4a2e'; ctx.beginPath(); ctx.moveTo(x + wr * 0.6 - 13 * z, by); ctx.lineTo(x + wr * 0.6 + 13 * z, by); ctx.lineTo(x + wr * 0.6 + 10 * z, by + 20 * z); ctx.lineTo(x + wr * 0.6 - 10 * z, by + 20 * z); ctx.closePath(); ctx.fill(); }
  const g = ctx.createLinearGradient(x - r, 0, x + r, 0); g.addColorStop(0, '#b49a78'); g.addColorStop(0.4, '#dcc4a0'); g.addColorStop(1, '#9a8060');
  ctx.fillStyle = g; ctx.fillRect(x - r, y - h, 2 * r, h);
  ctx.strokeStyle = K.rgba('#5a4026', 0.3); ctx.lineWidth = Math.max(1, 1.4 * z); for (let k = 1; k < 3; k++) { ctx.beginPath(); ctx.moveTo(x - r, y - h * k / 3); ctx.lineTo(x + r, y - h * k / 3); ctx.stroke(); }
  ctx.fillStyle = '#e8d4b0'; ctx.beginPath(); ctx.ellipse(x, y - h, r, r * 0.2, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#2a1e16'; ctx.beginPath(); ctx.ellipse(x, y - h, r * 0.78, r * 0.13, 0, 0, K.TAU); ctx.fill();
}
const PULL_P = 1.8, pullAt = (t) => 55 + 55 * Math.sin(t * K.TAU / (PULL_P * 4));
// the shade: palm-trunk posts, the frond roof, its shadow and the woven mat; dappled light through the fronds
function shadeBack(ctx, cam, t, P) {
  const z = cam.z;
  // the mat
  const [m0, my0] = K.proj(cam, SHD.x0 + 30, FB + 24, 1), [m1, my1] = K.proj(cam, SHD.x1 - 30, GY + 44, 1);
  if (m1 > -100 && m0 < W + 100) {
    ctx.fillStyle = '#c8a866'; ctx.beginPath(); ctx.moveTo(m0 + 20 * z, my0); ctx.lineTo(m1 + 20 * z, my0); ctx.lineTo(m1, my1); ctx.lineTo(m0, my1); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.clip(); ctx.strokeStyle = K.rgba('#8a6a3a', 0.45); ctx.lineWidth = Math.max(1, 1.6 * z);
    for (let k = 0; k < 30; k++) { const yy = K.lerp(my0, my1, k / 30); ctx.beginPath(); ctx.moveTo(m0 - 20 * z, yy); ctx.lineTo(m1 + 40 * z, yy); ctx.stroke(); }
    ctx.fillStyle = K.rgba('#7a3a2a', 0.5); ctx.fillRect(m0 - 20 * z, K.lerp(my0, my1, 0.1), m1 - m0 + 60 * z, 4 * z); ctx.fillRect(m0 - 20 * z, K.lerp(my0, my1, 0.9), m1 - m0 + 60 * z, 4 * z);
    ctx.restore();
  }
  // the shadow of the roof on the ground
  const [s0, sy0] = K.proj(cam, SHD.x0 + 60, FB + 6, 1), [s1, sy1] = K.proj(cam, SHD.x1 + 80, GY + 80, 1);
  ctx.save(); ctx.globalAlpha = 0.5 * Math.min(1, P.shadowL + 0.3);
  ctx.drawImage(K.glowSprite('#2a1808'), s0 - 80 * z, sy0 - 30 * z, s1 - s0 + 160 * z, sy1 - sy0 + 60 * z); ctx.restore();
  for (const X of [SHD.x0, 0, SHD.x1]) post(ctx, cam, X, SHD.yB);
}
function post(ctx, cam, X, Y) {
  const z = cam.z, [x, yb] = K.proj(cam, X, Y, 1), [, yt] = K.proj(cam, X, GY - SHD.h0 - 10, 1);
  if (x < -60 || x > W + 60) return;
  const g = ctx.createLinearGradient(x - 10 * z, 0, x + 10 * z, 0); g.addColorStop(0, '#8a6e50'); g.addColorStop(0.5, '#6e5640'); g.addColorStop(1, '#4a3a2a');
  ctx.fillStyle = g; ctx.fillRect(x - 10 * z, yt, 20 * z, yb - yt);
  ctx.strokeStyle = 'rgba(30,20,10,0.3)'; ctx.lineWidth = Math.max(1, 1.5 * z);
  for (let k = 1; k < 16; k++) { const yy = K.lerp(yb, yt, k / 16); ctx.beginPath(); ctx.moveTo(x - 10 * z, yy); ctx.lineTo(x + 10 * z, yy - 4 * z); ctx.stroke(); }
}
function shadeFront(ctx, cam, t, P) {
  for (const X of [SHD.x0, SHD.x1]) post(ctx, cam, X, SHD.yF);
  const z = cam.z, [x, y] = K.proj(cam, SHD.x0 - 60 + 2 * Math.sin(t * 0.8), GY - SHD.h1 - 20, 1);
  ctx.drawImage(A.fronds, x, y, (SHD.x1 - SHD.x0 + 120) * z, 120 * z);
}
function dapple(ctx, cam, t, P, a = 1) {
  if (P.sunA < 0.1 || a <= 0.01) return;
  for (let i = 0; i < 16; i++) {
    const X = SHD.x0 + 40 + K.rnd(i, 131) * (SHD.x1 - SHD.x0 - 80) + 10 * Math.sin(t * 0.5 + i), Y = FB + 30 + K.rnd(i, 132) * 110;
    const [x, y, z] = K.proj(cam, X, Y, 1), fl = 0.6 + 0.4 * Math.sin(t * 0.9 + i * 2.1);
    K.glow(ctx, x, y, 34 * z, '#fff0c8', 0.22 * fl * a, 'lighter', 0.4);
  }
}
// doves on the lane; they fly up when 'Umar comes near (t0 = when the first one goes)
function doves(ctx, cam, t, list, X0, n, Yb, t0) {
  for (let i = 0; i < n; i++) {
    const Xi = X0 + i * 70 + 30 * K.rnd(i, 7), Y = Yb + 60 * K.rnd(i, 8), go = t0 + i * 0.12;
    list.push({ Y, f: () => {
      let X = Xi + 20 * Math.sin(t * 0.23 + i), lift = 0;
      if (t > go) { const u = t - go; X += 240 * u; lift = 160 * u + 90 * u * u; }
      const [x, y0, z] = K.proj(cam, X, Y, 1), y = y0 - lift * z, s = 24 * z, f = t > go ? 1 : (Math.sin(t * 0.23 + i) > 0 ? 1 : -1);
      if (x < -60 || x > W + 60 || y < -60) return;
      ctx.save(); ctx.translate(x, y); ctx.scale(f, 1);
      if (t <= go) { ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), -s * 0.7, -s * 0.12, s * 1.4, s * 0.24); ctx.globalAlpha = 1; }
      ctx.fillStyle = '#8c8a94'; ctx.beginPath(); ctx.ellipse(0, -s * 0.45, s * 0.55, s * 0.32, -0.15, 0, K.TAU); ctx.fill();
      ctx.fillStyle = '#6a6874'; ctx.beginPath(); ctx.moveTo(-s * 0.45, -s * 0.5); ctx.lineTo(-s * 0.95, -s * 0.42); ctx.lineTo(-s * 0.5, -s * 0.32); ctx.closePath(); ctx.fill();
      const peck = t > go ? 0 : Math.max(0, Math.sin(t * 3.1 + i * 1.3)) ** 4;
      ctx.fillStyle = '#7a7884'; ctx.beginPath(); ctx.arc(s * 0.48, -s * 0.72 + peck * s * 0.42, s * 0.17, 0, K.TAU); ctx.fill();
      if (t > go) { const fl = Math.sin(t * 22 + i); ctx.fillStyle = '#a4a2ae'; ctx.beginPath(); ctx.moveTo(-s * 0.1, -s * 0.55); ctx.lineTo(-s * 0.3, -s * (0.55 + 0.6 * fl)); ctx.lineTo(s * 0.25, -s * 0.55); ctx.closePath(); ctx.fill(); }
      else { ctx.fillStyle = '#a4a2ae'; ctx.beginPath(); ctx.ellipse(-s * 0.05, -s * 0.52, s * 0.34, s * 0.16, -0.2, 0, K.TAU); ctx.fill(); }
      ctx.restore();
    } });
  }
}
// ------------------------------------------------------------------ the set
function townSet(ctx, cam, t, P, items, o = {}) {
  sky(ctx, cam, t, P);
  K.drawLayer(ctx, cam, A.far1, 0); K.haze(ctx, cam.hy - 180 * cam.z, 170, P.hazeC, P.hazeA);
  K.drawLayer(ctx, cam, A.far2, 0); K.haze(ctx, cam.hy - 80 * cam.z, 120, P.hazeC, P.hazeA * 0.8);
  K.drawLayer(ctx, cam, A.oasis, 0);
  if (P.win > 0.05) {
    const zp = 1 + (cam.z - 1) * OP;
    for (const [u, v, k] of OWIN) for (const ox of [0, OW, -OW]) {
      if (k > P.win) continue;
      const x = cam.cx + (A.oasis.x0 + u + ox - cam.x * OP) * zp, y = cam.hy + (A.oasis.y0 + v) * zp;
      if (x < -20 || x > W + 20) continue;
      ctx.fillStyle = K.rgba('#ffd08a', 0.85 * P.win); ctx.fillRect(x - 2 * zp, y - 3 * zp, 4 * zp, 6 * zp); K.glow(ctx, x, y, 14 * zp, '#ffb860', 0.4 * P.win);
    }
  }
  mist(ctx, cam, t, P);
  const S = A.row, [sx, sy, z] = K.proj(cam, S.X0, S.Y0, 1);
  if (sx < W && sx + S.w * z > 0) ctx.drawImage(S.c, sx, sy, S.w * z, S.h * z);
  K.drawLayer(ctx, cam, { variants: [A.earth], p: 1, x0: -1200, y0: FB - 4, tile: true }, 0);
  const gb = K.proj(cam, 0, FB + 555, 1)[1];
  if (gb < H) { ctx.fillStyle = '#a88c62'; ctx.fillRect(0, gb, W, H - gb); }
  const yb = K.proj(cam, 0, FB - 4, 1)[1], ao = ctx.createLinearGradient(0, yb - 4, 0, yb + 40 * cam.z); ao.addColorStop(0, K.rgba('#2a1608', 0.4)); ao.addColorStop(1, K.rgba('#2a1608', 0));
  ctx.fillStyle = ao; ctx.fillRect(0, yb - 4, W, 44 * cam.z + 4);
  const list = [...items];
  list.push({ Y: SHD.yB, f: () => shadeBack(ctx, cam, t, P) });
  list.push({ Y: WELL.Y, f: () => well(ctx, cam, t, o.pull ? pullAt(t) : 0) });
  if (o.doves) doves(ctx, cam, t, list, o.doves[0], o.doves[1], o.doves[2], o.doves[3]);
  list.push({ Y: SHD.yF, f: () => shadeFront(ctx, cam, t, P) });
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  dapple(ctx, cam, t, P, o.dapple ?? 1);
  finish(ctx, cam, t, P, o);
  if (o.birds) birds(ctx, t, o.birds[0], o.birds[1], o.birds[2], o.birds[3], o.birds[4], o.birds[5] ?? 1);
}

// ------------------------------------------------------------------ the people
// 'Umar. S3 he walks up the lane (greets the man at the well), stops before the shade, greets; S4-S7 he sits and speaks;
// S8 he walks on down the lane at golden hour
const USEAT = { X: -150, Y: GY + 4 };
function umar(t) {
  const a = { who: 'U', X: USEAT.X, Y: USEAT.Y, facing: 1, look: LK.U, sc: US };
  if (t < 24.4) {
    const x0 = -1500, x1 = -230, v = 175, t1 = 16.6 + (x1 - x0) / v;
    if (t < t1) {
      a.X = x0 + (t - 16.6) * v; a.Y = GY; walk(a, (t - 16.6) * v, 0.05);
      const g = pulse(t, 17.6, 17.85, 18.15, 18.4);
      if (g > 0) a.pose.hands[0] = mixP(a.pose.hands[0], [0.12, -0.98], g);
      return a;
    }
    a.X = x1; a.Y = GY;
    const chest = pulse(t, 23.3, 23.6, 24.0, 24.3);
    a.pose = K.standPose({ hands: [REST[0], mixP(REST[1], CHEST, chest)], headTilt: 0.12 * chest + breathe(t) });
    return a;
  }
  if (t < 49.0) {
    let hn = KNEE[1], hf = KNEE[0], head = 0.04, lean = 0.06;
    // «فوالله»: his hand on his chest; «ما حلفت بها»: the hand sweeps once, palm down (never)
    const chest = pulse(t, 24.95, 25.3, 26.5, 26.85), sweep = pulse(t, 26.9, 27.2, 28.1, 28.4);
    hn = mixP(hn, CHS, chest); hn = mixP(hn, [0.31 + 0.05 * Math.sin((t - 27.2) * 9), -0.31], sweep);
    // «منذ سمعت …»: his open hand explains; he nods
    const ex1 = pulse(t, 31.5, 31.9, 32.9, 33.3), ex2 = pulse(t, 34.2, 34.6, 35.6, 36.0);
    hn = mixP(hn, [0.3, -0.36], ex1); hn = mixP(hn, [0.27, -0.41 + 0.02 * Math.sin((t - 34.6) * 6)], ex2);
    // «ذاكرا»: his hand taps his own chest · «ولا آثرا»: the hand goes outward, then waves: no
    const tap = pulse(t, 38.5, 38.75, 40.0, 40.3), out = pulse(t, 41.1, 41.4, 43.3, 43.6), wave = pulse(t, 42.0, 42.2, 43.0, 43.2);
    hn = mixP(hn, [CHS[0], CHS[1] + 0.016 * Math.sin((t - 38.75) * 14)], tap);
    hn = mixP(hn, [0.35 + 0.06 * Math.sin((t - 42.2) * 10) * wave, -0.33], out);
    head += 0.08 * chest + 0.07 * pulse(t, 25.5, 25.7, 25.8, 26.0) + 0.06 * pulse(t, 28.5, 28.7, 28.8, 29.0) + 0.07 * pulse(t, 32.4, 32.6, 32.7, 32.9) + 0.07 * pulse(t, 36.2, 36.4, 36.5, 36.7)
      + 0.1 * tap + 0.05 * pulse(t, 43.6, 43.8, 43.9, 44.1) + 0.06 * pulse(t, 45.6, 45.9, 46.1, 46.4) - 0.03 * out;
    lean += 0.04 * ex1 + 0.04 * ex2 + 0.03 * out;
    a.pose = K.sitPose({ lean, hands: [hf, hn], headTilt: head + breathe(t) });
    a.shade = 1;
    return a;
  }
  // golden hour: he walks on down the lane
  a.Y = GY; a.X = 360 + (t - 49.0) * 120; walk(a, (t - 49.0) * 120, 0.05);
  return a;
}
const SEATS = [{ lk: 'L1', X: 2, Y: FB + 36, sc: 0.93, ph: 0 }, { lk: 'L2', X: 82, Y: GY - 6, sc: 0.98, ph: 1.7 }, { lk: 'L3', X: 166, Y: GY + 24, sc: 1.02, ph: 3.1 }];
function listeners(t) {
  return SEATS.map((S, i) => {
    const a = { who: S.lk, X: S.X, Y: S.Y, sc: S.sc, facing: -1, look: LK[S.lk], shade: 1 };
    let hn = KNEE[1], hf = KNEE[0];
    // they greet him as he comes (S3), lean in while he speaks, nod; at the end their hands on their chests (S7)
    const greet = pulse(t, 22.7 + i * 0.25, 23.0 + i * 0.25, 23.6 + i * 0.25, 23.9 + i * 0.25);
    const chest = pulse(t, 44.7 + i * 0.3, 45.0 + i * 0.3, 47.6, 48.0);
    hn = mixP(hn, [0.12, -0.62], greet); hn = mixP(hn, CHS, chest);
    const listen = io(t, 24.6, 25.4) * (1 - io(t, 48.0, 48.8));
    const nods = 0.07 * pulse(t, 29.0 + i * 0.4, 29.2 + i * 0.4, 29.3 + i * 0.4, 29.5 + i * 0.4) + 0.08 * pulse(t, 36.6 + i * 0.3, 36.8 + i * 0.3, 36.9 + i * 0.3, 37.1 + i * 0.3)
      + 0.07 * pulse(t, 43.9 + i * 0.25, 44.1 + i * 0.25, 44.2 + i * 0.25, 44.4 + i * 0.25) + 0.08 * chest;
    a.pose = K.sitPose({ lean: 0.04 + 0.08 * listen, hands: [hf, hn], headTilt: 0.03 + 0.04 * listen + nods + 0.03 * Math.sin(t * 0.7 + S.ph) * listen + breathe(t, S.ph) });
    return a;
  });
}
function wellMan(t) {
  const a = { who: 'WM', X: WELL.X - 104, Y: WELL.Y + 6, facing: 1, look: LK.WM, sc: 0.96 };
  const ph = t * K.TAU / PULL_P, greet = pulse(t, 17.55, 17.8, 18.2, 18.45);
  let hn = [0.24, -0.78 + 0.1 * Math.sin(ph + 1.6)], hf = [0.22, -0.78 - 0.1 * Math.sin(ph + 1.6)];
  hn = mixP(hn, [0.04, -0.98], greet);
  a.pose = K.standPose({ lean: -0.05 + 0.04 * Math.sin(ph) * (1 - greet), hands: [hf, hn], headTilt: -0.08 + 0.06 * greet + breathe(t) });
  a.draw = (ctx, cam, m) => {
    if (greet > 0.5) return;
    const [wx, wy, z] = K.proj(cam, WELL.X, WELL.Y, 1), top = [wx - 9 * z, wy - 64 * z - 168 * z], h = handScr(m, 1);
    ctx.save(); ctx.strokeStyle = '#4a3020'; ctx.lineWidth = Math.max(1, 2.4 * z); ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.quadraticCurveTo((top[0] + h[0]) / 2, Math.max(top[1], h[1]) + 4 * z, h[0], h[1]); ctx.stroke(); ctx.restore();
  };
  return a;
}

// ------------------------------------------------------------------ shots
const TOPC = [W / 2, 470];
const all = (t, cam, P) => [actorItem(cam, P, umar(t)), ...listeners(t).map((l) => actorItem(cam, P, l))];
// cover: under the shade 'Umar speaks, his hand on his chest; the three men listen
function S0(ctx, t) {
  const ts = 25.6 + 0.1 * t, cam = camA(ctx, -40 + 3 * t, 1.62, 1660), P = todAt(ts);
  townSet(ctx, cam, ts, P, all(ts, cam, P), { rays: 0.4 });
}
// dawn over the oasis town (no figure)
function S1(ctx, t) {
  const u = K.ease.inOutCubic(K.prog(t, 1.0, 10.6)), cam = camA(ctx, K.lerp(-300, -900, u), K.lerp(0.56, 0.86, u), K.lerp(2300, 1640, u)), P = todAt(t);
  townSet(ctx, cam, t, P, [], { birds: [2.0, 9, 7, 820, 1, 1], dapple: 0 });
}
// «إن الله عز وجل ينهاكم أن تحلفوا بآبائكم»: the empty lane at sunrise (no figure)
function S2(ctx, t) {
  const cam = camA(ctx, kf(t, [[10.2, -1560], [16.6, -1200]]), kf(t, [[10.2, 1.28], [16.6, 1.4]]), 1560), P = todAt(t);
  townSet(ctx, cam, t, P, [], { rays: 0.9, doves: [-1180, 5, GY + 40, 99], dapple: 0 });
}
// morning: 'Umar walks up the lane, greets the man at the well, the doves fly up; he comes to the shade
function S3(ctx, t) {
  // the camera follows him (he walks in from the left edge), then settles on the shade
  const u = umar(t), d = umar(Math.min(t, 23.86)).X + 220, cx = -110 - 160 * Math.log(1 + Math.exp(-(d + 110) / 160));
  const cam = camA(ctx, cx, kf(t, [[16.6, 1.5], [22.4, 1.5], [24.4, 1.62]]), 1560), P = todAt(t);
  townSet(ctx, cam, t, P, [actorItem(cam, P, u), ...listeners(t).map((l) => actorItem(cam, P, l)), actorItem(cam, P, wellMan(t))], { rays: 0.5, doves: [-880, 5, GY + 40, 19.2], pull: 1 });
}
// «قال عمر: فوالله ما حلفت بها»
// the cameras of the sitting shots (also used to place 'Umar's captions above him)
const CAMS = {
  S4: (t) => [kf(t, [[24.4, 4], [31.0, 14]]), kf(t, [[24.4, 2.16], [31.0, 2.26]]), 1570],
  S5: (t) => [kf(t, [[31.0, -96], [35.4, -80], [37.8, -30]]), kf(t, [[31.0, 2.45], [37.8, 2.55]]), 1700],
  S6: (t) => [kf(t, [[38.0, -128], [44.4, -118]]), kf(t, [[38.0, 3.15], [44.4, 3.3]]), 1880],
  S7: (t) => [kf(t, [[44.4, 26], [49.0, 16]]), kf(t, [[44.4, 2.0], [49.0, 1.86]]), 1570],
};
function S4(ctx, t) {
  const cam = camA(ctx, ...CAMS.S4(t)), P = todAt(t);
  townSet(ctx, cam, t, P, all(t, cam, P), { rays: 0.3 });
}
// «منذ سمعت رسول الله ﷺ نهى عنها»: closer; the men lean in and nod
function S5(ctx, t) {
  const cam = camA(ctx, ...CAMS.S5(t)), P = todAt(t);
  townSet(ctx, cam, t, P, all(t, cam, P), { rays: 0.2 });
}
// «ذاكرا» «ولا آثرا.»: close on 'Umar
function S6(ctx, t) {
  const cam = camA(ctx, ...CAMS.S6(t)), P = todAt(t);
  townSet(ctx, cam, t, P, all(t, cam, P), { rays: 0.15 });
}
// the men lay their hands on their chests
function S7(ctx, t) {
  const cam = camA(ctx, ...CAMS.S7(t)), P = todAt(t);
  townSet(ctx, cam, t, P, all(t, cam, P), { rays: 0.3 });
}
// golden hour: he walks on down the palm lane; time passes, the sun goes down; the hadith page
function S8(ctx, t) {
  const u = K.ease.inOutSine(K.prog(t, 49.0, 62.8)), cam = camA(ctx, K.lerp(560, 1260, u), K.lerp(1.5, 0.78, u), K.lerp(1580, 1520, u)), P = todAt(t);
  townSet(ctx, cam, t, P, [actorItem(cam, P, umar(t))], { rays: 0.8, birds: [52.0, 9, 7, 700, -1, 0.9] });
}
const SHOTS = [[0, S0, 0], [1.0, S1, 0.8], [10.2, S2, 0.8], [16.6, S3, 0.6], [24.4, S4, 0.5], [31.0, S5, 0.5], [38.0, S6, 0.5], [44.4, S7, 0.6], [49.0, S8, 0.9]];
function draw(ctx, t) {
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][0]) i--;
  const nb = SHOTS[i + 1], pb = SHOTS[i];
  let shot = pb;
  if (nb && nb[2] > 0 && t > nb[0] - nb[2] / 2) { dissolve(ctx, t, pb[1], nb[1], K.prog(t, nb[0] - nb[2] / 2, nb[0] + nb[2] / 2)); if (t > nb[0]) shot = nb; }
  else if (i > 0 && pb[2] > 0 && t < pb[0] + pb[2] / 2) dissolve(ctx, t, SHOTS[i - 1][1], pb[1], K.prog(t, pb[0] - pb[2] / 2, pb[0] + pb[2] / 2));
  else pb[1](ctx, t);
  ANCH.c1 = TOPC;
  // 'Umar's speech captions float above his head, from his seat on screen in the current shot
  const c = (CAMS[shot[1].name] || CAMS.S4)(t);
  const cam = camA(null, c[0], c[1], c[2]), [x, y, z] = K.proj(cam, USEAT.X, USEAT.Y, 1), s = MH * US * z;
  const at = [x + 0.05 * s, Math.max(430, y - 0.68 * s - 34)];
  for (const k of ['c2', 'c3', 'c4', 'c5']) ANCH[k] = at;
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
  style: 'story_oath', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 860 }, hookBias: 0.1,
  endRegion: { top: 230, bottom: 1120 }, endBias: 0.22,
  scrim: 0.42, vignette: 0.45, grain: 0.045,
};
