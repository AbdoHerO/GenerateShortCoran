// h7191 «لو يعلم المار بين يدي المصلي ماذا عليه لكان أن يقف أربعين خيرا له من أن يمر بين يديه» : STORY EPISODE
// (a narrated frame story, then the teaching it carries).
// The hadith: Busr ibn Sa'id: Zayd ibn Khalid al-Juhani sent him to Abu Juhaym to ask him what he had heard from the
// Messenger of Allah ﷺ about the one who passes in front of a man who prays; Abu Juhaym said: the Messenger of Allah ﷺ
// said: «لو يعلم المار بين يدي المصلي ماذا عليه لكان أن يقف أربعين خيرا له من أن يمر بين يديه»; Abu an-Nadr said: I do
// not know whether he said forty days, months or years.
// HadeethEnc: a warning against passing in front of one who prays (obligatory or voluntary); if the one who does it knew
// the sin, he would choose to STAND forty rather than pass; the benefits: the prohibition of passing between the one who
// prays and his sutrah; the one who prays should take a sutrah (here: a palm-trunk column of the mosque);
// «المرور أن يمر بين يديه معترضا» (passing = crossing across in front of him).
// The film, in the hadith's order (the rest is neutral staging: places, light, walking, waiting):
//   0 cover   the mosque: a man prays (seen from behind) towards a palm-trunk column; another man stands still at the edge
//             of his prayer mat, hands folded, waiting (the title over it)
//   1 (the narrator line, read by the narrator) morning, Zayd's door: Zayd, sitting on the mud bench, sends Busr: he
//     points the way; Busr, a hand on his chest, sets out
//   2 Busr walks through the lanes of the town (tracking)
//   3 Abu Juhaym's door, under a palm-frond shade: Busr arrives and greets him; he sits with him and asks (open palm)
//   4 Abu Juhaym answers (a raised finger, then an open hand); close on Busr listening. The Prophet ﷺ is never shown:
//     his words are only the captions (top centre) while the picture shows their teaching:
//   5 «لو يعلم المار بين يدي المصلي» the mosque: a man prays towards a column; a man comes walking across the hall
//   6 «ماذا عليه» close on his feet at the edge of the mat: he stops before stepping across
//   7 «لكان أن يقف أربعين» he steps back, folds his hands and stands; the man who prays bows
//   8 «خيرا له من أن يمر بين يديه» wide: the prayer goes on (prostration); he waits
//   9 «قال أبو النضر: لا أدري» close on his still feet while the sun dapples drift over the floor (time passes; no count)
//  10 «قال: أربعين يوما أو شهرا أو سنة؟» the prayer ends (the greeting to the right, then the left); only then he walks on
//  11 golden light: the hall, the man sitting after his prayer; the hadith pages, the source, the brand.
// Nothing shows a count of forty. Faceless adult men only: Zayd = cream robe, dark-blue cloak, white turban, grey beard;
// Busr = mustard robe, white cap, black beard; Abu Juhaym = sand robe, brown cloak, white head-cloth, white beard; the man
// who prays = white robe and turban (seen from behind); the passer-by = maroon robe, beige head-cloth, brown beard.
// Nothing for Allah, nothing of the unseen. No text here: every string comes from render_data.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX, LO, LOX;
const ANCH = {}, A = {};

const LK = {
  Z: { skin: '#c49a78', beard: '#c9c2b8', robe: '#e6dcc6', robe2: '#2f4470', cloak: true, wrap: '#fbf8f0', wrapStyle: 'turban', trousers: '#4a4a52' },
  B: { skin: '#b88a64', beard: '#231a14', robe: '#c08a3e', wrap: '#efe7d6', wrapStyle: 'cap', trousers: '#5a4630' },
  J: { skin: '#c09070', beard: '#eeebe4', robe: '#d8cbb0', robe2: '#6a4a30', cloak: true, wrap: '#f3ecde', wrapStyle: 'ghutra', trousers: '#6b5a48' },
  R: { skin: '#b4835e', beard: '#4a3324', robe: '#8c3a32', wrap: '#e2d2b0', wrapStyle: 'ghutra', trousers: '#4e3428' },
  P: { skin: '#c49a78', beard: '#2a1d15', robe: '#efeae0', wrap: '#fbf8f2', wrapStyle: 'turban' },
};
const PASS = [
  { skin: '#c09272', beard: '#3a2c22', robe: '#a8937a', wrap: '#e8e0d0', wrapStyle: 'turban', trousers: '#5a4a3c' },
  { skin: '#b88a66', beard: '#2c241e', robe: '#7f8b78', wrap: '#ddd6c6', wrapStyle: 'ghutra', trousers: '#4a4a40', bundle: '#6e5a44' },
];

// ------------------------------------------------------------------ time of day
const BASEP = { top: '#4b7cba', mid: '#8db2d6', low: '#e7d8bf', hor: '#f7d9aa', sunA: 1, sunX: 0.5, sunH: 300, cw: 0.2, cloudA: 0.7,
  grade: '#ffe9cc', gradeA: 0.12, rim: '#ffd9a2', rimA: 0.6, key: '#fff0d2', keyA: 0.18, dir: -1, hazeC: '#f3dcb8', hazeA: 0.3,
  dust: 0.2, shadowA: 0.42, glowC: '#ffe0a8', glowA: 0.1, shadowL: 1 };
const T = (o) => ({ ...BASEP, ...o });
const TOD = {
  morning: T({ top: '#4676b6', mid: '#8bb0d4', low: '#ecd6b6', hor: '#f8d8a6', sunX: 0.2, sunH: 520, cw: 0.25, grade: '#ffeed8', gradeA: 0.12,
    rim: '#ffe2b8', rimA: 0.6, key: '#fff0d2', keyA: 0.2, dir: -1, dust: 0.22, glowA: 0.07, shadowL: 1.0 }),
  noon: T({ top: '#3f72b8', mid: '#86b0d8', low: '#e9dcc4', hor: '#f4e0b8', sunX: 0.8, sunH: 760, sunA: 0.85, cw: 0.15, grade: '#fff2e0', gradeA: 0.08,
    rim: '#fff0d0', rimA: 0.45, key: '#fff6e0', keyA: 0.22, dir: -0.3, dust: 0.18, glowA: 0.05, shadowL: 0.55 }),
  after: T({ top: '#4a74b0', mid: '#93b4d2', low: '#efd8b4', hor: '#f6d6a4', sunX: 0.84, sunH: 620, cw: 0.35, grade: '#ffe8cc', gradeA: 0.14,
    rim: '#ffdcae', rimA: 0.62, key: '#fff0d2', keyA: 0.2, dir: 1, dust: 0.28, glowA: 0.07, shadowL: 0.95 }),
  golden: T({ top: '#3f5a96', mid: '#a88a98', low: '#f2b07a', hor: '#ffd08a', sunX: 0.86, sunH: 280, cw: 0.9, grade: '#ffc890', gradeA: 0.26,
    rim: '#ffc27a', rimA: 0.9, key: '#ffd8a8', keyA: 0.2, dir: 1, hazeC: '#f0b080', hazeA: 0.32, dust: 0.42, glowC: '#ffb868', glowA: 0.17, shadowL: 1.6 }),
  dusk: T({ top: '#2c3a6e', mid: '#7a6a8e', low: '#e09a78', hor: '#f6b884', sunX: 0.9, sunH: 60, cw: 1, cloudA: 0.75, grade: '#e8a888', gradeA: 0.3,
    rim: '#ffb070', rimA: 0.8, key: '#ffc89a', keyA: 0.14, dir: 1, hazeC: '#d89880', hazeA: 0.36, dust: 0.3, glowC: '#ff9c60', glowA: 0.18, shadowL: 1.9 }),
};
function todAt(t) {
  return K.palAt(t, [[5, TOD.morning], [25.0, TOD.morning], [26.6, TOD.after], [44, TOD.after], [56, TOD.golden], [73, TOD.golden]]);
}

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const REST = [[-0.02, -0.5], [0.02, -0.49]];
const breathe = (t, ph = 0) => 0.006 * Math.sin(t * 1.9 + ph);
function turn(t, a, from, to, d = 0.3) {
  if (t <= a) return from; if (t >= a + d) return to;
  const u = (t - a) / d, f = K.lerp(from, to, (1 - Math.cos(Math.PI * u)) / 2);
  return Math.sign(f || to) * Math.max(0.14, Math.abs(f));
}
const cm = (X, z, hy) => ({ x: X, y: 0, z, hy, cx: W / 2 });
const cl = (X, z, sy, Y = GY) => cm(X, z, sy - Y * z);
// shade 0..1: under the palm-frond roof (soft key, warm bounce from the sunny court)
function light(P, o = {}) {
  const sh = o.shade ?? 0;
  return { dir: o.dir ?? P.dir, rim: P.rim, rimA: (o.rimA ?? P.rimA) * (1 - 0.55 * sh), key: P.key, keyA: P.keyA * (1 - 0.6 * sh),
    amb: sh > 0 ? '#3a2616' : '#ffe8c4', ambA: sh > 0 ? 0.16 * sh : 0.04, shadow: '#24182a', tex: 0.12 };
}
function bodyPt(a, p) {
  const P = a.pose, hip = P.hip, lean = P.lean || 0, f = a.facing, s = MH * (a.sc || 1);
  const q = [p[0] + hip[0], p[1] + hip[1] + 0.5], dx = q[0] - hip[0], dy = q[1] - hip[1], c = Math.cos(lean), sn = Math.sin(lean);
  const r = [hip[0] + dx * c - dy * sn, hip[1] + dx * sn + dy * c];
  return [a.X + f * r[0] * s, a.Y + r[1] * s];
}
function toLocal(a, X, Y) { const s = MH * (a.sc || 1), f = Math.sign(a.facing) || 1; return [((X - a.X) / s) * f, (Y - a.Y) / s]; }
function handScr(a, i) { const h = a.pose._hands?.[i] || a.pose.hands[i]; return [a.sx + a.facing * h[0] * a.s, a.sy + h[1] * a.s]; }
const scrOf = (cam, p) => K.proj(cam, p[0], p[1], 1);
function castShadow(ctx, sx, sy, s, P, al = 1) {
  const L = P.shadowL;
  if (L <= 0.05) return;
  ctx.save(); ctx.globalAlpha = 0.2 * Math.min(1, L) * al;
  ctx.translate(sx, sy); ctx.transform(1, 0, -P.dir * L * 0.9, 0.12, 0, 0);
  ctx.drawImage(K.glowSprite('#1a0e06'), -s * 0.16, -s * 1.0, s * 0.32, s * 1.0);
  ctx.restore();
}
function man(ctx, cam, a, P, o = {}) {
  const [x, y, z] = K.proj(cam, a.X, a.Y, 1), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  a.sx = x; a.sy = y; a.s = s;
  if (x < -s || x > W + s || al <= 0.01) return a;
  if (!o.noShadow) castShadow(ctx, x, y, s, P, al * (1 - 0.8 * (o.shade ?? 0)));
  K.figure(ctx, x, y, s, a.facing, a.pose, a.look, light(P, o), { shadowA: P.shadowA * al, alpha: al });
  return a;
}
// blend two standing poses (a stop, a step back, folding the hands)
function lerpPose(p, q, u) {
  if (u <= 0) return p; if (u >= 1) return q;
  const L = (a, b) => a.map((v, i) => K.lerp(v, b[i], u));
  return { ...q, hip: L(p.hip, q.hip), lean: K.lerp(p.lean || 0, q.lean || 0, u), feet: p.feet.map((f, i) => L(f, q.feet[i])),
    hands: p.hands.map((h, i) => L(h, q.hands[i])), headTilt: K.lerp(p.headTilt || 0, q.headTilt || 0, u), sway: K.lerp(p.sway || 0, q.sway || 0, u) };
}

// ------------------------------------------------------------------ painting (setup)
function wallTex(x, w, h, col, seed, dens = 240) {
  for (let i = 0; i < (w * h) / dens; i++) {
    const cx = K.rnd(i, seed) * w, cy = -K.rnd(i, seed + 1) * h;
    K.dab(x, cx, cy, 18 + K.rnd(i, seed + 2) * 60, 3 + K.rnd(i, seed + 3) * 7, (K.rnd(i, seed + 4) - 0.5) * 0.25, K.shade(col, (K.rnd(i, seed + 5) - 0.5) * 0.16), 0.3, i + seed * 1000, 3);
  }
  const gg = x.createLinearGradient(0, -70, 0, 0); gg.addColorStop(0, K.rgba('#3a2414', 0)); gg.addColorStop(1, K.rgba('#3a2414', 0.3));
  x.fillStyle = gg; x.fillRect(-4, -70, w + 8, 74);
  for (let s = 0; s < w / 34; s++) {
    const sx = K.rr(s, seed + 10, 6, w - 6), L = K.rr(s, seed + 11, 30, 120);
    const sg = x.createLinearGradient(0, -h + 20, 0, -h + 20 + L); sg.addColorStop(0, K.rgba('#5a3e28', 0.14)); sg.addColorStop(1, K.rgba('#5a3e28', 0));
    x.fillStyle = sg; x.fillRect(sx, -h + 20, K.rr(s, seed + 12, 3, 8), L);
  }
}
// mud-brick courses (the early buildings were of «لبن»): faint staggered joints
function bricks(x, w, h, col, seed) {
  x.strokeStyle = K.rgba(K.shade(col, -0.35), 0.16); x.lineWidth = 1.6;
  for (let r = 0, y = -12; y > -h + 8; r++, y -= 26) {
    x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke();
    for (let u = (r % 2) * 30 + K.rnd(r, seed) * 20; u < w; u += 60 + K.rnd(r * 7 + u, seed) * 10) { x.beginPath(); x.moveTo(u, y); x.lineTo(u, y - 26); x.stroke(); }
  }
}
function paintClouds() {
  const base = K.paintSky({ w: 2160, h: 900, seed: 71, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.2, y1: 0.8, cover: 0.32, col: '#c9cfdc', lit: '#ffffff', litBottom: 0.75, sx: 700, sy: 70, flat: false } });
  return [base, K.tint(base, '#ff9c70', 0.6, { lift: '#ff8a70', liftA: 0.14 })];
}
// far: the hills beyond the town (a long dark ridge) and the low town roofs with palm crowns, in haze
function paintFar() {
  const ridge = K.paintRidge({ w: 2600, h: 520, seed: 23, top: 250, amp: 120, cells: 3, oct: 3, stops: [[0, '#9a8a8e'], [0.6, '#8a7c80'], [1, '#7a6e72']], paint: 0.6, rim: { col: '#ffe8cc', a: 0.3, w: 2 } });
  A.ridge = { variants: [ridge.c], p: 0.08, x0: -1300, y0: -420, tile: true };
  const [c, x] = K.mk(2600, 360);
  for (let i = 0; i < 46; i++) {
    const bx = K.rnd(i, 31) * 2600, bw = 70 + K.rnd(i, 32) * 120, bh = 40 + K.rnd(i, 33) * 70, base = 330 - K.rnd(i, 34) * 30;
    x.fillStyle = K.shade('#c9a884', (K.rnd(i, 35) - 0.5) * 0.12); x.fillRect(bx, base - bh, bw, bh + 40);
    x.fillStyle = K.rgba('#6a4a30', 0.35); x.fillRect(bx + bw * 0.3, base - bh * 0.6, 7, 10);
    x.fillStyle = K.rgba('#ffffff', 0.12); x.fillRect(bx, base - bh, bw, 4);
  }
  for (let i = 0; i < 26; i++) { const px = K.rnd(i, 41) * 2600, py = 250 - K.rnd(i, 42) * 80; x.strokeStyle = '#7a6a50'; x.lineWidth = 5; x.beginPath(); x.moveTo(px, 360); x.quadraticCurveTo(px + 8, (py + 360) / 2, px + 4, py); x.stroke(); palmCrown(x, px + 4, py, 46 + K.rnd(i, 43) * 20, 0, '#7f8a5a'); }
  A.town = { variants: [c], p: 0.3, x0: -1300, y0: -300, tile: true };
}
function palmCrown(ctx, x, y, L, sway, col) {
  ctx.fillStyle = col;
  for (let k = 0; k < 9; k++) {
    const a = -Math.PI / 2 + (k / 8 - 0.5) * 3.6 + sway * 0.05, Lk = L * (0.8 + 0.25 * (k % 3) / 2);
    const ex = x + Math.cos(a) * Lk, ey = y + Math.sin(a) * Lk * 0.55 + Lk * 0.3;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + Math.cos(a) * Lk * 0.6, y + Math.sin(a) * Lk * 0.6 - Lk * 0.15, ex, ey);
    ctx.quadraticCurveTo(x + Math.cos(a) * Lk * 0.5, y + Math.sin(a) * Lk * 0.5 + Lk * 0.03, x, y + 4); ctx.fill();
  }
}
// a lane: a row of mud-brick houses (world X -1900..1900 at the facade base FB); doors: open / closed / curtain
const LANE = { x0: -1900, w: 3800 };
const DOOR = { w: 132, h: 250 };
function paintHouses(cfg) {
  const { w } = LANE, pad = 20, top = 90, Hmax = 470;
  const [c, x] = K.mk((w + 2 * pad) * PS, (Hmax + top + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, (Hmax + top) * PS);
  for (const [hx, hw, hh, col] of cfg.houses) {
    x.save(); x.translate(hx, 0);
    const g = x.createLinearGradient(0, -hh, 0, 0); g.addColorStop(0, K.shade(col, 0.07)); g.addColorStop(1, K.shade(col, -0.1));
    x.fillStyle = g; x.fillRect(0, -hh, hw, hh + 4);
    x.save(); x.beginPath(); x.rect(0, -hh, hw, hh + 4); x.clip(); wallTex(x, hw, hh, col, cfg.seed + hx % 97); bricks(x, hw, hh, col, hx + cfg.seed); x.restore();
    x.fillStyle = K.shade(col, 0.08); x.fillRect(-4, -hh - 16, hw + 8, 18);
    x.fillStyle = K.rgba('#2a1a10', 0.22); x.fillRect(-4, -hh + 2, hw + 8, 5);
    for (let u = 26; u < hw - 20; u += 58) { x.fillStyle = '#6a4a30'; x.beginPath(); x.arc(u, -hh + 26, 7, 0, K.TAU); x.fill(); x.fillStyle = K.rgba('#2a1a10', 0.35); x.beginPath(); x.arc(u + 1.5, -hh + 27.5, 4, 0, K.TAU); x.fill(); }
    x.fillStyle = '#5e4028'; x.fillRect(hw * 0.78, -hh + 14, 46, 9);
    x.strokeStyle = K.rgba('#6a4a30', 0.18); x.lineWidth = 6; x.beginPath(); x.moveTo(hw * 0.78 + 46, -hh + 24); x.lineTo(hw * 0.78 + 52, -hh + 120); x.stroke();
    const wx = hw * (cfg.winU ?? 0.3), wy = -hh * 0.7;
    x.fillStyle = '#3a2618'; x.fillRect(wx, wy, 44, 52); x.fillStyle = cfg.shutter || '#7a5434'; x.fillRect(wx - 26, wy, 24, 52);
    x.strokeStyle = K.rgba('#2a1a10', 0.5); x.lineWidth = 2; x.strokeRect(wx - 26, wy, 24, 52);
    x.restore();
    x.fillStyle = K.rgba('#2a1a10', 0.12); x.fillRect(hx + hw - 10, -hh, 10, hh);
  }
  const door = (cx, kind, col) => {
    const dw = DOOR.w, dh = DOOR.h;
    x.fillStyle = K.shade(cfg.frame || '#d8bc96', 0.1); x.fillRect(cx - dw / 2 - 14, -dh - 18, dw + 28, dh + 18);
    x.fillStyle = '#5a3a22'; x.fillRect(cx - dw / 2 - 18, -dh - 26, dw + 36, 14);
    if (kind === 'open' || kind === 'curtain') {
      const g = x.createLinearGradient(0, -dh, 0, 0); g.addColorStop(0, '#1e140e'); g.addColorStop(1, '#3a2818');
      x.fillStyle = g; x.fillRect(cx - dw / 2, -dh, dw, dh);
      if (kind === 'open') {
        x.fillStyle = col; x.beginPath(); x.moveTo(cx - dw / 2, 0); x.lineTo(cx - dw / 2, -dh); x.lineTo(cx - dw / 2 + 30, -dh + 10); x.lineTo(cx - dw / 2 + 30, -6); x.closePath(); x.fill();
        x.fillStyle = K.rgba('#ffcc88', 0.08); x.fillRect(cx - dw / 2 + 30, -dh * 0.5, dw - 30, dh * 0.5);
      } else {
        // a woven curtain on a rod, drawn aside to the left and tied
        x.fillStyle = '#4a3220'; x.fillRect(cx - dw / 2 - 4, -dh - 4, dw + 8, 6);
        x.fillStyle = col; x.beginPath(); x.moveTo(cx - dw / 2, -dh); x.lineTo(cx + dw * 0.22, -dh);
        x.quadraticCurveTo(cx - dw * 0.05, -dh * 0.5, cx - dw * 0.22, -dh * 0.42); x.quadraticCurveTo(cx - dw * 0.3, -dh * 0.2, cx - dw * 0.2, 0);
        x.lineTo(cx - dw / 2, 0); x.closePath(); x.fill();
        x.strokeStyle = K.rgba('#000000', 0.18); x.lineWidth = 3;
        for (const u of [0.15, 0.32, 0.5]) { x.beginPath(); x.moveTo(cx - dw / 2 + dw * u * 0.9, -dh); x.quadraticCurveTo(cx - dw * 0.3 + dw * u * 0.2, -dh * 0.45, cx - dw / 2 + dw * u * 0.5, 0); x.stroke(); }
        x.fillStyle = K.shade(col, 0.25); for (let k = 0; k < 6; k++) x.fillRect(cx - dw / 2, -dh + 30 + k * 36, dw * 0.38, 5);
        x.fillStyle = '#c8a050'; x.fillRect(cx - dw * 0.27, -dh * 0.44, 18, 7);
      }
    } else {
      x.fillStyle = col; x.fillRect(cx - dw / 2, -dh, dw, dh);
      x.strokeStyle = K.rgba('#2a1a10', 0.45); x.lineWidth = 2;
      for (let k = 1; k < 5; k++) { x.beginPath(); x.moveTo(cx - dw / 2 + (dw * k) / 5, -dh); x.lineTo(cx - dw / 2 + (dw * k) / 5, 0); x.stroke(); }
      for (const yy of [-dh * 0.25, -dh * 0.75]) { x.fillStyle = '#3a2a1c'; x.fillRect(cx - dw / 2, yy, dw, 6); }
      x.fillStyle = '#2a1c12'; x.beginPath(); x.arc(cx + dw * 0.3, -dh * 0.5, 4, 0, K.TAU); x.fill();
    }
    x.fillStyle = K.rgba('#2a1a10', 0.35); x.fillRect(cx - dw / 2 - 6, -4, dw + 12, 6);
  };
  for (const d of cfg.doors) door(-LANE.x0 + d.X, d.kind, d.col);
  if (cfg.bench != null) {
    const bx = -LANE.x0 + cfg.bench;
    x.fillStyle = '#c4a47e'; x.fillRect(bx, -58, 260, 58);
    x.fillStyle = K.shade('#c4a47e', 0.14); x.fillRect(bx - 4, -64, 268, 10);
    x.fillStyle = K.rgba('#2a1a10', 0.2); x.fillRect(bx, -6, 260, 6);
  }
  for (const [px, ph] of cfg.pots || []) {
    // clay pots against the wall
    const bx = -LANE.x0 + px;
    x.fillStyle = K.rgba('#000000', 0.18); x.beginPath(); x.ellipse(bx + 6, -2, 34, 8, 0, 0, K.TAU); x.fill();
    const g = x.createLinearGradient(bx - 30, 0, bx + 30, 0); g.addColorStop(0, '#8a5236'); g.addColorStop(0.4, '#b7744a'); g.addColorStop(1, '#6a3c26');
    x.fillStyle = g; x.beginPath(); x.ellipse(bx, -ph * 0.45, 30, ph * 0.47, 0, 0, K.TAU); x.fill();
    x.fillRect(bx - 12, -ph * 0.98, 24, 14);
    x.fillStyle = '#4a2a18'; x.beginPath(); x.ellipse(bx, -ph * 0.98, 13, 4, 0, 0, K.TAU); x.fill();
  }
  return { c, X0: LANE.x0 - pad, Y0: FB - Hmax - top, w: w + 2 * pad, h: Hmax + top + 6 };
}
const HOUSES1 = [[0, 520, 420, '#d2b48e'], [520, 560, 460, '#c9a982'], [1080, 520, 400, '#d8bc96'], [1600, 620, 445, '#cfb08a'],
  [2220, 520, 410, '#d4b690'], [2740, 560, 455, '#c8a880'], [3300, 500, 420, '#d6b994']];
const HOUSES2 = [[0, 600, 400, '#d9b08c'], [600, 480, 450, '#e0bc98'], [1080, 640, 420, '#d4a882'], [1720, 520, 470, '#ddb894'],
  [2240, 600, 400, '#d6ad86'], [2840, 520, 440, '#e2c09c'], [3360, 440, 410, '#d8b28e']];
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H); [LO, LOX] = K.mk(W / 2, H / 2);
  A.clouds = paintClouds();
  paintFar();
  A.houses1 = paintHouses({ houses: HOUSES1, seed: 80, doors: [{ X: 0, kind: 'open', col: '#6e4a2c' }, { X: -1150, kind: 'closed', col: '#7a5634' }, { X: 1260, kind: 'closed', col: '#6a4a30' }, { X: 520, kind: 'curtain', col: '#8a6a4a' }], bench: 140, pots: [[-260, 92]] });
  A.houses2 = paintHouses({ houses: HOUSES2, seed: 211, frame: '#e4c6a0', shutter: '#5e7a6a', winU: 0.62, doors: [{ X: 0, kind: 'curtain', col: '#6f7f5c' }, { X: -1240, kind: 'closed', col: '#5e6e62' }, { X: 1040, kind: 'closed', col: '#7a5a3a' }, { X: -620, kind: 'open', col: '#6a4a30' }], bench: null, pots: [[-190, 110], [-118, 84]] });
  A.lane = paintGround(301, false);
}

// sandy ground (tileable): the lane and the mosque court; pebbles strewn in the mosque
function paintGround(seed, pebbles) {
  const [c, x] = K.mk(2400, 1500);
  const g = x.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, '#d8bf98'); g.addColorStop(0.3, '#cfb58c'); g.addColorStop(1, '#a88c66');
  x.fillStyle = g; x.fillRect(0, 0, 2400, 1500);
  for (let i = 0; i < 900; i++) {
    const cx = K.rnd(i, seed) * 2400, cy = Math.pow(K.rnd(i, seed + 1), 0.9) * 1500, L = (20 + K.rnd(i, seed + 2) * 70) * (0.6 + cy / 900);
    const col = K.shade('#c8ad84', (K.rnd(i, seed + 3) - 0.5) * 0.2);
    for (const ox of [-2400, 0, 2400]) K.dab(x, cx + ox, cy, L, 3 + cy / 300, 0, col, 0.25, i + seed * 99, 3);
  }
  const n = pebbles ? 1400 : 240;
  for (let i = 0; i < n; i++) {
    const cx = K.rnd(i, seed + 5) * 2400, cy = 10 + Math.pow(K.rnd(i, seed + 6), 0.8) * 1480, r = (1.2 + K.rnd(i, seed + 7) * (pebbles ? 3.2 : 2.4)) * (0.6 + cy / 900);
    x.fillStyle = K.rgba('#5a4026', 0.22); x.beginPath(); x.ellipse(cx + r * 0.3, cy + r * 0.3, r * 1.3, r * 0.6, 0, 0, K.TAU); x.fill();
    x.fillStyle = K.shade(pebbles ? '#b49a7a' : '#a88a66', (K.rnd(i, seed + 8) - 0.5) * 0.4); x.beginPath(); x.ellipse(cx, cy, r * 1.2, r * 0.7, 0, 0, K.TAU); x.fill();
    x.fillStyle = K.rgba('#fff4dc', 0.3); x.beginPath(); x.ellipse(cx - r * 0.3, cy - r * 0.25, r * 0.5, r * 0.22, 0, 0, K.TAU); x.fill();
  }
  if (!pebbles) {
    // trodden lane and footprints
    x.fillStyle = 'rgba(110,76,44,0.08)'; x.fillRect(0, 40, 2400, 260);
    for (let i = 0; i < 140; i++) { const cx = K.rnd(i, seed + 9) * 2400, cy = 60 + K.rnd(i, seed + 10) * 220; x.fillStyle = 'rgba(96,62,36,0.16)'; x.beginPath(); x.ellipse(cx, cy, 8, 3, 0, 0, K.TAU); x.fill(); }
  }
  return c;
}

// ------------------------------------------------------------------ sky, grade, finish
function sky(ctx, cam, t, P) {
  const hz = cam.hy - 40 * cam.z, g = ctx.createLinearGradient(0, hz - 1500, 0, hz + 30);
  g.addColorStop(0, P.top); g.addColorStop(0.45, P.mid); g.addColorStop(0.82, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, Math.max(0, Math.min(H, hz + 260)));
  if (P.sunA > 0.01) { const sx = P.sunX * W - cam.x * 0.02, sy = hz - P.sunH; K.glow(ctx, sx, sy, 520, P.glowC, 0.3 * P.sunA); K.sun(ctx, sx, sy, 30, P.sunA, { col: '#fff3d6', halo: P.glowC }); }
  const y = hz - 1450, drift = -(t * 8 + cam.x * 0.03);
  for (const [i, a] of [[0, 1 - P.cw], [1, P.cw]]) {
    if (a * P.cloudA < 0.01) continue;
    ctx.save(); ctx.globalAlpha = a * P.cloudA;
    const c = A.clouds[i], cw = c.width;
    for (let x = ((drift % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(c, x, y, cw, c.height);
    ctx.restore();
  }
}
function far(ctx, cam, P) {
  K.drawLayer(ctx, cam, A.ridge, 0);
  K.haze(ctx, cam.hy - 60 * cam.z, 110, P.hazeC, P.hazeA);
  K.drawLayer(ctx, cam, A.town, 0);
  K.haze(ctx, cam.hy - 10 * cam.z, 70, P.hazeC, P.hazeA * 0.7);
}
function grade(ctx, P) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.gradeA; ctx.fillStyle = P.grade; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function finish(ctx, cam, t, P, o = {}) {
  grade(ctx, P);
  if (P.glowA > 0 && !o.indoor) K.glow(ctx, P.sunX * W, cam.hy - 40 * cam.z - P.sunH * 0.6, 1300, P.glowC, P.glowA, 'lighter', 0.55);
  if (P.dust > 0.02) K.motes(ctx, t, { n: 26, y0: 500, y1: 1700, col: '#ffe8bf', a: P.dust * (o.indoor ? 1.4 : 1), r: [1.2, 3], rise: 8, seed: 93 });
}
function soft(dst, q, fn) {
  LOX.setTransform(1, 0, 0, 1, 0, 0); LOX.globalAlpha = 1; LOX.globalCompositeOperation = 'source-over'; LOX.clearRect(0, 0, LO.width, LO.height);
  LOX.setTransform(q, 0, 0, q, 0, 0); fn(LOX); LOX.setTransform(1, 0, 0, 1, 0, 0);
  dst.save(); dst.imageSmoothingEnabled = true; dst.imageSmoothingQuality = 'high';
  dst.drawImage(LO, 0, 0, W * q, H * q, 0, 0, W, H); dst.restore();
}
function facadeSprite(ctx, cam, S) {
  const [sx, sy, z] = K.proj(cam, S.X0, S.Y0, 1), w = S.w * z, h = S.h * z;
  if (sx > W || sx + w < 0) return;
  ctx.drawImage(S.c, sx, sy, w, h);
}
function ground(ctx, cam, C, Y0, tintC, tintA) {
  K.drawLayer(ctx, cam, { variants: [C], p: 1, x0: -1200, y0: Y0, tile: true }, 0);
  const yb = K.proj(cam, 0, Y0, 1)[1];
  if (tintA > 0) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = tintA; ctx.fillStyle = tintC; ctx.fillRect(0, yb, W, H - yb); ctx.restore(); }
  const ao = ctx.createLinearGradient(0, yb - 4, 0, yb + 44 * cam.z); ao.addColorStop(0, K.rgba('#2a1608', 0.4)); ao.addColorStop(1, K.rgba('#2a1608', 0));
  ctx.fillStyle = ao; ctx.fillRect(0, yb - 4, W, 48 * cam.z + 4);
}
// a date palm (world X, ground Y): trunk + swaying crown; h = height in world units
function palm(ctx, cam, t, X, Y, h, P, ph = 0) {
  const [px, py, z] = K.proj(cam, X, Y, 1), hh = h * z;
  if (px < -400 * z || px > W + 400 * z) return;
  const sway = Math.sin(t * 0.8 + ph) * 0.5 + Math.sin(t * 1.9 + ph) * 0.2;
  const leaf = K.mix('#4f6a3a', P.hazeC, 0.08), leafD = K.shade(leaf, -0.25);
  const tx = px + 18 * z + sway * 6 * z, ty = py - hh;
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = '#7a5a3c'; ctx.lineWidth = 24 * z;
  ctx.beginPath(); ctx.moveTo(px, py); ctx.quadraticCurveTo(px + 30 * z, py - hh * 0.5, tx, ty); ctx.stroke();
  ctx.strokeStyle = K.rgba('#000000', 0.22); ctx.lineWidth = 3 * z;
  for (let k = 1; k < 14; k++) { const u = k / 14, cx = K.lerp(px, tx, u) + Math.sin(u * Math.PI) * 18 * z, cy = K.lerp(py, ty, u); ctx.beginPath(); ctx.moveTo(cx - 11 * z, cy); ctx.lineTo(cx + 11 * z, cy - 5 * z); ctx.stroke(); }
  for (let k = 0; k < 11; k++) {
    const a = -Math.PI / 2 + (k / 10 - 0.5) * 3.6 + sway * 0.05 * (k % 2 ? 1 : -1), L = (160 + 40 * (k % 3)) * z;
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.55 + L * 0.32;
    ctx.fillStyle = k % 2 ? leaf : leafD;
    ctx.beginPath(); ctx.moveTo(tx, ty);
    ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.6, ty + Math.sin(a) * L * 0.6 - L * 0.16, ex, ey);
    ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.5, ty + Math.sin(a) * L * 0.5 + L * 0.03, tx, ty + 4 * z); ctx.fill();
  }
  ctx.fillStyle = '#a0582a';
  for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.arc(tx + (k - 2) * 9 * z, ty + 22 * z + (k % 2) * 8 * z, 7 * z, 0, K.TAU); ctx.fill(); }
  ctx.restore();
}
function flyingDoves(ctx, cam, t, t0, n = 7, y0 = 560) {
  if (t < t0 || t > t0 + 9) return;
  for (let i = 0; i < n; i++) {
    const u = (t - t0 - i * 0.12) / 9; if (u < 0) continue;
    const x = K.lerp(W + 140, -160, u) - i * 36, y = cam.hy - y0 * cam.z - 240 * u - 50 * Math.sin(u * 5 + i) + (i % 3) * 34;
    const f = Math.sin(t * 9 + i * 1.7), w = 15 + (i % 2) * 4;
    ctx.save(); ctx.strokeStyle = 'rgba(70,62,72,0.75)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - w, y - f * 8); ctx.quadraticCurveTo(x - w * 0.4, y - 4 - f * 4, x, y); ctx.quadraticCurveTo(x + w * 0.4, y - 4 - f * 4, x + w, y - f * 8); ctx.stroke(); ctx.restore();
  }
}
// doves pecking on the court (world X range)
function doves(ctx, cam, t, list, X0, n, Yb) {
  for (let i = 0; i < n; i++) {
    const Xi = X0 + i * 95 + 40 * K.rnd(i, 7), Y = Yb + 70 * K.rnd(i, 8);
    list.push({ Y, f: () => {
      const hop = Math.max(0, Math.sin(t * 0.9 + i * 2.1)) ** 16, X = Xi + 30 * Math.sin(t * 0.23 + i);
      const [x, y, z] = K.proj(cam, X, Y, 1), s = 26 * z, f = Math.sin(t * 0.23 + i) > 0 ? 1 : -1;
      if (x < -60 || x > W + 60) return;
      const peck = Math.max(0, Math.sin(t * 3.1 + i * 1.3)) ** 4;
      ctx.save(); ctx.translate(x, y - hop * 10 * z); ctx.scale(f, 1);
      ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), -s * 0.7, hop * 10 * z - s * 0.12, s * 1.4, s * 0.24); ctx.globalAlpha = 1;
      ctx.fillStyle = '#8c8a94'; ctx.beginPath(); ctx.ellipse(0, -s * 0.45, s * 0.55, s * 0.32, -0.15, 0, K.TAU); ctx.fill();
      ctx.fillStyle = '#6a6874'; ctx.beginPath(); ctx.moveTo(-s * 0.45, -s * 0.5); ctx.lineTo(-s * 0.95, -s * 0.42); ctx.lineTo(-s * 0.5, -s * 0.32); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#a4a2ae'; ctx.beginPath(); ctx.ellipse(-s * 0.05, -s * 0.52, s * 0.34, s * 0.16, -0.2, 0, K.TAU); ctx.fill();
      ctx.fillStyle = '#7a7884'; ctx.beginPath(); ctx.arc(s * 0.48, -s * 0.72 + peck * s * 0.42, s * 0.17, 0, K.TAU); ctx.fill();
      ctx.strokeStyle = '#b07050'; ctx.lineWidth = Math.max(1, s * 0.06); ctx.beginPath(); ctx.moveTo(-s * 0.05, -s * 0.18); ctx.lineTo(-s * 0.05, 0); ctx.moveTo(s * 0.12, -s * 0.18); ctx.lineTo(s * 0.14, 0); ctx.stroke();
      ctx.restore();
    } });
  }
}

// ------------------------------------------------------------------ SET 3: the mosque, seen from behind the man who prays
// True perspective: depth V (0 = the man who prays; the camera stands at V = -800, 760 high, in the open court). He prays in the sunny court,
// facing the roofed hall; his sutrah is the hall's front palm-trunk column right ahead of him (X 0, V 310); his woven mat
// runs from his heels to that column. The passer-by crosses the court along V = 150 (between him and his column).
const MQ = { CAMV: -800, CAMH: 760, ROOFV: 288, ROOFH: 860, ROOFT: 74, COLV: 310, RV: 175, BACKV: 2100, MATW: 62, MATV: [-34, 298] };
function camM(x, z, ySc) { return { x, z, cx: W / 2, hor: ySc - MQ.CAMH * z }; }          // ySc: screen y of the man's feet
const sOf = (cam, V) => (cam.z * -MQ.CAMV) / (V - MQ.CAMV);
function pm(cam, X, V, h = 0) { const s = sOf(cam, V); return [cam.cx + (X - cam.x) * s, cam.hor + (MQ.CAMH - h) * s, s]; }
function quad(ctx, cam, pts) { ctx.beginPath(); pts.forEach(([X, V, h], i) => { const [x, y] = pm(cam, X, V, h || 0); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }); ctx.closePath(); }
// late afternoon sun from behind-left: shadows fall ahead and to the right; they turn and lengthen as time passes (most
// visibly in the close shot of the waiting feet)
const shadowL = (t) => 0.95 + 0.12 * K.prog(t, 26, 42) + 0.22 * io(t, 42.2, 46.2) + 0.1 * K.prog(t, 46.2, 73);
const shadowA = (t) => 0.5 + 0.1 * K.prog(t, 26, 42) + 0.32 * io(t, 42.2, 46.2) + 0.08 * K.prog(t, 46.2, 73);
function skyM(ctx, cam, t, P) {
  const yF = pm(cam, 0, MQ.ROOFV, MQ.ROOFH + MQ.ROOFT)[1] + 6;
  if (yF <= 0) return;
  const g = ctx.createLinearGradient(0, yF - 1500, 0, yF);
  g.addColorStop(0, P.top); g.addColorStop(0.5, P.mid); g.addColorStop(0.85, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, yF);
  const drift = -(t * 7 + cam.x * 0.05), y = yF - 1100;
  for (const [i, a] of [[0, 1 - P.cw], [1, P.cw]]) {
    if (a * P.cloudA < 0.01) continue;
    ctx.save(); ctx.globalAlpha = a * P.cloudA * 0.9;
    const c = A.clouds[i], cw = c.width;
    for (let x = ((drift % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(c, x, y, cw, c.height);
    ctx.restore();
  }
  K.glow(ctx, -60 - cam.x * 0.05, yF - 900, 900, P.glowC, 0.32, 'lighter', 0.8);
  // the palm crowns over the roof (gardens beyond), swaying
  for (const [X, ph, L] of [[-1500, 0, 1.0], [-700, 1.7, 0.85], [900, 2.6, 0.95], [1700, 0.9, 1.1]]) {
    const [px, py, s] = pm(cam, X, 3200, 1500);
    ctx.save(); ctx.globalAlpha = 0.9;
    ctx.strokeStyle = K.mix('#6e5a44', P.hazeC, 0.35); ctx.lineWidth = 16 * s; ctx.beginPath(); ctx.moveTo(px, yF + 30); ctx.quadraticCurveTo(px + 20 * s, (py + yF) / 2, px + 8 * s, py); ctx.stroke();
    palmCrown(ctx, px + 8 * s, py, 190 * s * L, Math.sin(t * 0.8 + ph) * 2, K.mix('#58704a', P.hazeC, 0.3));
    ctx.restore();
  }
}
// the roofed hall: its underside, the back wall, the rows of palm trunks, the floor in the shade, sun specks
function hallM(ctx, cam, t, P) {
  const [, yU] = pm(cam, 0, MQ.ROOFV, MQ.ROOFH), [, yWt] = pm(cam, 0, MQ.BACKV, MQ.ROOFH), [, yWb] = pm(cam, 0, MQ.BACKV, 0), [, yFl] = pm(cam, 0, MQ.ROOFV, 0);
  // underside (fronds over beams), receding to the back wall
  const ug = ctx.createLinearGradient(0, yU, 0, yWt); ug.addColorStop(0, '#2c1d12'); ug.addColorStop(1, '#4a3420');
  ctx.fillStyle = ug; ctx.fillRect(0, yU - 2, W, yWt - yU + 4);
  for (let V = MQ.ROOFV + 140; V < MQ.BACKV; V += 210) {
    const [, y, s] = pm(cam, 0, V, MQ.ROOFH);
    ctx.fillStyle = K.rgba('#6a4a2e', 0.55); ctx.fillRect(0, y - 9 * s, W, 18 * s);
    ctx.fillStyle = K.rgba('#000000', 0.25); ctx.fillRect(0, y + 9 * s, W, 4 * s);
  }
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 46; i++) {
    const X = K.rr(i, 51, -1800, 2200), V = K.rr(i, 52, MQ.ROOFV + 60, MQ.BACKV - 60), [x, y, s] = pm(cam, X, V, MQ.ROOFH);
    if (x < -20 || x > W + 20) continue;
    ctx.fillStyle = K.rgba('#ffe6b0', 0.3 + 0.2 * Math.sin(t * 0.8 + i)); ctx.beginPath(); ctx.ellipse(x, y, 5 * s, 2.4 * s, 0, 0, K.TAU); ctx.fill();
  }
  ctx.restore();
  // back wall (mud brick, in the shade) with two small high openings of light
  const wg = ctx.createLinearGradient(0, yWt, 0, yWb); wg.addColorStop(0, '#6e5440'); wg.addColorStop(1, '#8a6c50');
  ctx.fillStyle = wg; ctx.fillRect(0, yWt, W, yWb - yWt + 1);
  {
    const s = sOf(cam, MQ.BACKV);
    ctx.strokeStyle = K.rgba('#3a2818', 0.18); ctx.lineWidth = Math.max(1, 1.4 * s);
    for (let h = 30; h < MQ.ROOFH; h += 40) { const y = yWb - h * s; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    for (const X of [-900, 260, 1400]) {
      const [x, y] = pm(cam, X, MQ.BACKV, 620);
      ctx.fillStyle = '#fff0cc'; ctx.fillRect(x - 22 * s, y, 44 * s, 70 * s);
      K.glow(ctx, x, y + 35 * s, 90 * s, '#ffe2a8', 0.35, 'lighter');
    }
  }
  // hall floor in the shade
  const fg = ctx.createLinearGradient(0, yWb, 0, yFl); fg.addColorStop(0, '#7a6048'); fg.addColorStop(1, '#a08262');
  ctx.fillStyle = fg; ctx.fillRect(0, yWb, W, yFl - yWb + 1);
  // reed mats in rows on the hall floor
  for (const [X0, X1] of [[-1500, -700], [-560, 520], [660, 1600]]) {
    for (const [V0, V1] of [[640, 1060], [1240, 1660]]) {
      quad(ctx, cam, [[X0, V0], [X1, V0], [X1, V1], [X0, V1]]); ctx.fillStyle = K.rgba('#8a7048', 0.75); ctx.fill();
      ctx.strokeStyle = K.rgba('#4e3a22', 0.35); ctx.lineWidth = 1.2; ctx.stroke();
    }
  }
  // sun specks on the hall floor and soft shafts slanting down through the dusty air
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 22; i++) {
    const X = K.rr(i, 61, -1500, 1900) + 18 * Math.sin(t * 0.2 + i), V = K.rr(i, 62, 420, 2000), [x, y, s] = pm(cam, X, V, 0);
    if (x < -60 || x > W + 60) continue;
    const r = (26 + 30 * K.rnd(i, 63)) * s, a = 0.22 + 0.08 * Math.sin(t * 0.9 + i * 1.7);
    ctx.globalAlpha = a; ctx.drawImage(K.glowSprite('#ffdca0'), x - r * 1.6, y - r * 0.45, r * 3.2, r * 0.9);
    if (i % 3 === 0) {
      const [xt, yt] = pm(cam, X - 330, V, MQ.ROOFH), gg = ctx.createLinearGradient(0, yt, 0, y);
      gg.addColorStop(0, 'rgba(255,226,170,0.16)'); gg.addColorStop(1, 'rgba(255,226,170,0)');
      ctx.globalAlpha = 1; ctx.fillStyle = gg; ctx.beginPath(); ctx.moveTo(xt - r * 0.3, yt); ctx.lineTo(xt + r * 0.3, yt); ctx.lineTo(x + r, y); ctx.lineTo(x - r, y); ctx.closePath(); ctx.fill();
    }
  }
  ctx.restore();
  // the inner rows of palm trunks (far to near)
  for (const V of [1500, 900]) for (let k = -4; k <= 4; k++) trunkM(ctx, cam, (k + (V === 900 ? 0.5 : 0)) * 600, V, P, 0.5);
}
// a palm-trunk column at (X, V) from the floor up to the roof; lit = 1 in the sun
function trunkM(ctx, cam, X, V, P, lit = 1) {
  const [x, y, s] = pm(cam, X, V, 0), top = pm(cam, X, V, MQ.ROOFH)[1], w = 40 * s;
  if (x < -w * 2 || x > W + w * 2) return;
  const g = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0);
  g.addColorStop(0, K.shade('#7a5a3c', 0.12 * lit)); g.addColorStop(0.45, K.shade('#6a4a30', 0.04 * lit)); g.addColorStop(1, K.shade('#4a3220', -0.15));
  ctx.fillStyle = g; ctx.fillRect(x - w / 2, top, w, y - top);
  ctx.strokeStyle = K.rgba('#2a1a10', 0.35); ctx.lineWidth = Math.max(1, 2.4 * s);
  for (let yy = y - 16 * s; yy > top; yy -= 26 * s) { ctx.beginPath(); ctx.moveTo(x - w / 2, yy); ctx.lineTo(x + w / 2, yy - 7 * s); ctx.stroke(); }
  if (lit > 0.8) { ctx.fillStyle = K.rgba(P.rim, 0.35); ctx.fillRect(x - w / 2, top, 4 * s, y - top); }
  ctx.save(); ctx.globalAlpha = 0.4; ctx.drawImage(K.glowSprite('#000000'), x - w * 1.5, y - 8 * s, w * 3, 16 * s); ctx.restore();
}
// the roof's front edge over the front columns: beam ends, a fringe of fronds that stirs
function fasciaM(ctx, cam, t, P) {
  const [, yb, s] = pm(cam, 0, MQ.ROOFV, MQ.ROOFH), yt = yb - MQ.ROOFT * s;
  const bg = ctx.createLinearGradient(0, yt, 0, yb); bg.addColorStop(0, '#8a6a44'); bg.addColorStop(1, '#4a321e');
  ctx.fillStyle = bg; ctx.fillRect(0, yt, W, yb - yt);
  ctx.fillStyle = K.rgba(P.rim, 0.35); ctx.fillRect(0, yt, W, 4 * s);
  for (let X = -2400; X < 2800; X += 80) {
    const [x] = pm(cam, X, MQ.ROOFV, 0); if (x < -30 || x > W + 30) continue;
    ctx.fillStyle = '#7a5434'; ctx.beginPath(); ctx.arc(x, yt + 34 * s, 15 * s, 0, K.TAU); ctx.fill();
    ctx.fillStyle = K.rgba('#2a1a10', 0.45); ctx.beginPath(); ctx.arc(x + 3 * s, yt + 37 * s, 8 * s, 0, K.TAU); ctx.fill();
  }
  ctx.fillStyle = '#5a4a2a'; ctx.beginPath(); ctx.moveTo(0, yb - 20 * s);
  for (let i = 0, X = -2400; X < 2800; X += 16, i++) {
    const [x] = pm(cam, X, MQ.ROOFV, 0); if (x < -40) continue; if (x > W + 40) break;
    const L = (16 + 26 * K.rnd(i, 5)) * s, sw = Math.sin(t * 1.3 + i * 0.7) * 3 * s;
    ctx.lineTo(x + sw, yb + L); ctx.lineTo(x + 8 * s, yb - 2 * s);
  }
  ctx.lineTo(W + 40, yb - 20 * s); ctx.closePath(); ctx.fill();
}
// the sunny court: sand and pebbles from the camera to the hall
function courtM(ctx, cam, t, P) {
  const [, yFl] = pm(cam, 0, MQ.ROOFV, 0);
  const g = ctx.createLinearGradient(0, yFl, 0, H); g.addColorStop(0, '#e0c69c'); g.addColorStop(0.4, '#d6ba8e'); g.addColorStop(1, '#bfa078');
  ctx.fillStyle = g; ctx.fillRect(0, yFl, W, H - yFl);
  ctx.fillStyle = K.rgba('#3a2414', 0.28); ctx.fillRect(0, yFl, W, 5);
  // pebbles, laid in world space (projected)
  const vMin = -400, vMax = MQ.ROOFV - 6;
  for (let i = 0; i < 1300; i++) {
    const X = K.rr(i, 71, -1400, 1700), V = K.lerp(vMin, vMax, Math.pow(K.rnd(i, 72), 0.85));
    const [x, y, s] = pm(cam, X, V, 0);
    if (x < -10 || x > W + 10 || y > H + 10) continue;
    const r = (2.2 + 4 * K.rnd(i, 73)) * s, fy = MQ.CAMH / (V - MQ.CAMV);
    ctx.fillStyle = K.rgba('#5a4026', 0.2); ctx.beginPath(); ctx.ellipse(x + r * 0.4, y + r * 0.2 * fy, r * 1.25, r * 0.7 * fy + 0.4, 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = K.shade('#b89c78', (K.rnd(i, 74) - 0.5) * 0.45); ctx.beginPath(); ctx.ellipse(x, y, r * 1.1, r * 0.75 * fy + 0.4, 0, 0, K.TAU); ctx.fill();
  }
  ctx.save(); ctx.globalAlpha = 0.12; ctx.globalCompositeOperation = 'multiply';
  ctx.drawImage(K.TEX.brush, 0, 0, 512, 512, 0, yFl, W, H - yFl); ctx.restore();
}
// his woven mat (khumra) from his heels to his column: its edges are the line the passer-by must not cross
function matM(ctx, cam, t) {
  const [V0, V1] = MQ.MATV, w = MQ.MATW;
  quad(ctx, cam, [[-w, V0], [w, V0], [w, V1], [-w, V1]]); ctx.fillStyle = '#b8935a'; ctx.fill();
  ctx.save(); ctx.clip();
  ctx.strokeStyle = K.rgba('#7a5a30', 0.55); ctx.lineWidth = 1.3;
  for (let V = V0 + 9; V < V1; V += 11) { const [xa, ya] = pm(cam, -w, V), [xb, yb] = pm(cam, w, V); ctx.beginPath(); ctx.moveTo(xa, ya); ctx.lineTo(xb, yb); ctx.stroke(); }
  for (const sd of [-1, 1]) {
    quad(ctx, cam, [[sd * (w - 4), V0], [sd * (w - 15), V0], [sd * (w - 15), V1], [sd * (w - 4), V1]]); ctx.fillStyle = '#7e3a26'; ctx.fill();
    quad(ctx, cam, [[sd * (w - 20), V0], [sd * (w - 24), V0], [sd * (w - 24), V1], [sd * (w - 20), V1]]); ctx.fillStyle = '#4e5a3a'; ctx.fill();
  }
  quad(ctx, cam, [[-w, V1 - 14], [w, V1 - 14], [w, V1 - 4], [-w, V1 - 4]]); ctx.fillStyle = '#7e3a26'; ctx.fill();
  ctx.restore();
  quad(ctx, cam, [[-w, V0], [w, V0], [w, V1], [-w, V1]]); ctx.strokeStyle = K.rgba('#4a2e18', 0.6); ctx.lineWidth = 1.6; ctx.stroke();
}
// a cast shadow on the sand: from the feet (X, V) towards the far right, length k * height
function shadowM(ctx, cam, X, V, hgt, wid, t, a = 0.26) {
  const L = shadowL(t) * hgt, an = shadowA(t), dx = Math.sin(an) * L, dv = Math.cos(an) * L;
  const p0 = pm(cam, X - wid, V), p1 = pm(cam, X + wid, V), p2 = pm(cam, X + dx + wid * 0.6, V + dv), p3 = pm(cam, X + dx - wid * 0.6, V + dv);
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#3a2410';
  ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.quadraticCurveTo(p2[0], p2[1] + 4, (p2[0] + p3[0]) / 2, (p2[1] + p3[1]) / 2 - 2);
  ctx.quadraticCurveTo(p3[0], p3[1] + 4, p0[0], p0[1]); ctx.fill(); ctx.restore();
}
// doves pecking on the court
function dovesM(ctx, cam, t, list) {
  for (let i = 0; i < 5; i++) {
    const Xi = -760 + i * 110 + 40 * K.rnd(i, 7), V = -120 + 160 * K.rnd(i, 8);
    list.push({ V, f: () => {
      const hop = Math.max(0, Math.sin(t * 0.9 + i * 2.1)) ** 16, X = Xi + 30 * Math.sin(t * 0.23 + i);
      const [x, y, z] = pm(cam, X, V, 0), s = 26 * z, f = Math.cos(t * 0.23 + i) > 0 ? 1 : -1;
      if (x < -60 || x > W + 60) return;
      const peck = Math.max(0, Math.sin(t * 3.1 + i * 1.3)) ** 4;
      ctx.save(); ctx.translate(x, y - hop * 10 * z); ctx.scale(f, 1);
      ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), -s * 0.7, hop * 10 * z - s * 0.12, s * 1.4, s * 0.24); ctx.globalAlpha = 1;
      ctx.fillStyle = '#8c8a94'; ctx.beginPath(); ctx.ellipse(0, -s * 0.45, s * 0.55, s * 0.32, -0.15, 0, K.TAU); ctx.fill();
      ctx.fillStyle = '#6a6874'; ctx.beginPath(); ctx.moveTo(-s * 0.45, -s * 0.5); ctx.lineTo(-s * 0.95, -s * 0.42); ctx.lineTo(-s * 0.5, -s * 0.32); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#a4a2ae'; ctx.beginPath(); ctx.ellipse(-s * 0.05, -s * 0.52, s * 0.34, s * 0.16, -0.2, 0, K.TAU); ctx.fill();
      ctx.fillStyle = '#7a7884'; ctx.beginPath(); ctx.arc(s * 0.48, -s * 0.72 + peck * s * 0.42, s * 0.17, 0, K.TAU); ctx.fill();
      ctx.strokeStyle = '#b07050'; ctx.lineWidth = Math.max(1, s * 0.06); ctx.beginPath(); ctx.moveTo(-s * 0.05, -s * 0.18); ctx.lineTo(-s * 0.05, 0); ctx.moveTo(s * 0.12, -s * 0.18); ctx.lineTo(s * 0.14, 0); ctx.stroke();
      ctx.restore();
    } });
  }
}

// ------------------------------------------------------------------ the man who prays, seen from behind
// key shapes in body units (height 1, origin on the ground between the feet, y up negative); blended over time
const BK = {
  stand: { shY: -0.8, shW: 0.106, wY: -0.5, wW: 0.086, hemY: -0.03, hemW: 0.112, top: 0.034, headY: -0.905, headF: 1, el: [0.13, -0.63], hd: [0.035, -0.62], soles: 0 },
  ruku: { shY: -0.565, shW: 0.128, wY: -0.47, wW: 0.084, hemY: -0.03, hemW: 0.106, top: 0.03, headY: -0.6, headF: 0, el: [0.15, -0.47], hd: [0.118, -0.29], soles: 0 },
  kneel: { shY: -0.56, shW: 0.108, wY: -0.3, wW: 0.12, hemY: -0.012, hemW: 0.152, top: 0.034, headY: -0.665, headF: 1, el: [0.132, -0.385], hd: [0.11, -0.2], soles: 1 },
  sujud: { shY: -0.29, shW: 0.13, wY: -0.27, wW: 0.136, hemY: -0.012, hemW: 0.154, top: 0.08, headY: -0.2, headF: 0, el: [0.165, -0.13], hd: [0.165, -0.03], soles: 1 },
};
function mixS(a, b, u) {
  if (u <= 0) return a; if (u >= 1) return b;
  const o = {}; for (const k in a) o[k] = Array.isArray(a[k]) ? a[k].map((v, i) => K.lerp(v, b[k][i], u)) : K.lerp(a[k], b[k], u); return o;
}
// the prayer: standing (hands folded) .. the bow 35.0 .. up .. down to the knees and prostration twice .. sitting from 42.9;
// the closing greeting: the head to the right (47.6) then to the left (48.95)
function prayAt(t) {
  let S;
  if (t < 37.9) S = mixS(BK.stand, BK.ruku, pulse(t, 35.0, 35.8, 36.8, 37.5));
  else if (t < 42.9) S = mixS(mixS(BK.stand, BK.kneel, io(t, 37.9, 38.45)), BK.sujud, pulse(t, 38.35, 38.95, 39.85, 40.4) + pulse(t, 40.85, 41.45, 42.35, 42.9));
  else S = BK.kneel;
  const turn = pulse(t, 47.6, 48.1, 48.5, 48.9) - pulse(t, 48.95, 49.45, 49.85, 50.25);
  const b = 0.003 * Math.sin(t * 1.6);
  return { ...S, shY: S.shY + b, headY: S.headY + b, turn };
}
function backHead(ctx, S, look, turn) {
  const hy = S.headY, hx = 0.009 * turn;
  ctx.fillStyle = K.shade(look.skin, -0.18); ctx.fillRect(hx - 0.021, hy + 0.028, 0.042, 0.05);
  ctx.fillStyle = look.skin; ctx.beginPath(); ctx.ellipse(hx, hy, 0.046, 0.06, 0, 0, K.TAU); ctx.fill();
  if (Math.abs(turn) > 0.04) {
    const sd = Math.sign(turn);
    ctx.save(); ctx.globalAlpha = Math.min(1, Math.abs(turn) * 1.4);
    ctx.fillStyle = look.beard; ctx.beginPath(); ctx.ellipse(hx + sd * 0.037, hy + 0.028, 0.017, 0.032, sd * 0.35, 0, K.TAU); ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = look.wrap; ctx.beginPath(); ctx.ellipse(hx - 0.005 * turn, hy - 0.016, 0.056, 0.05, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.rgba('#000000', 0.13); ctx.lineWidth = 0.005;
  for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.ellipse(hx - 0.005 * turn, hy - 0.008 - k * 0.016, 0.05, 0.02, 0, 0.12 * Math.PI, 0.88 * Math.PI); ctx.stroke(); }
  // the tail of the turban down his back
  ctx.fillStyle = K.shade(look.wrap, -0.06);
  ctx.beginPath(); ctx.moveTo(hx - 0.013, hy + 0.024); ctx.quadraticCurveTo(hx - 0.02 - turn * 0.012, hy + 0.1, hx - 0.013 - turn * 0.016, hy + 0.165);
  ctx.lineTo(hx + 0.014 - turn * 0.016, hy + 0.165); ctx.quadraticCurveTo(hx + 0.006, hy + 0.09, hx + 0.012, hy + 0.024); ctx.closePath(); ctx.fill();
}
function drawBack(ctx, x, y, s, S, look, P) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const robe = look.robe, robeD = K.shade(robe, -0.28), robeL = K.shade(robe, 0.1);
  ctx.save(); ctx.globalAlpha = 0.45; ctx.drawImage(K.glowSprite('#000000'), -S.hemW * 1.7, -0.04, S.hemW * 3.4, 0.08); ctx.restore();
  // arms behind the body: the elbows show at the sides
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const sd of [-1, 1]) {
    ctx.strokeStyle = sd < 0 ? K.shade(robe, -0.06) : K.shade(robe, -0.3); ctx.lineWidth = 0.05;
    ctx.beginPath(); ctx.moveTo(sd * (S.shW - 0.02), S.shY + 0.035); ctx.lineTo(sd * S.el[0], S.el[1]); ctx.lineTo(sd * S.hd[0], S.hd[1]); ctx.stroke();
  }
  // heels under the hem (standing)
  if (S.soles < 1) {
    ctx.globalAlpha = 1 - S.soles;
    for (const sd of [-1, 1]) { ctx.fillStyle = K.shade(look.skin, -0.1); ctx.beginPath(); ctx.ellipse(sd * 0.04, -0.014, 0.019, 0.013, 0, 0, K.TAU); ctx.fill(); ctx.fillStyle = '#2a1d16'; ctx.fillRect(sd * 0.04 - 0.02, -0.006, 0.04, 0.006); }
    ctx.globalAlpha = 1;
  }
  if (S.headF < 0.5) backHead(ctx, S, look, S.turn || 0);
  const g = ctx.createLinearGradient(-S.hemW, 0, S.hemW, 0);
  g.addColorStop(0, robeL); g.addColorStop(0.45, robe); g.addColorStop(1, robeD);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-S.hemW, S.hemY);
  ctx.quadraticCurveTo(-S.wW - 0.014, (S.hemY + S.wY) / 2, -S.wW, S.wY);
  ctx.quadraticCurveTo(-S.shW - 0.006, (S.wY + S.shY) / 2, -S.shW, S.shY);
  ctx.bezierCurveTo(-S.shW * 0.6, S.shY - S.top, S.shW * 0.6, S.shY - S.top, S.shW, S.shY);
  ctx.quadraticCurveTo(S.shW + 0.006, (S.wY + S.shY) / 2, S.wW, S.wY);
  ctx.quadraticCurveTo(S.wW + 0.014, (S.hemY + S.wY) / 2, S.hemW, S.hemY);
  ctx.quadraticCurveTo(0, S.hemY + 0.016, -S.hemW, S.hemY);
  ctx.closePath(); ctx.fill();
  ctx.save(); ctx.clip();
  // folds and the back seam; the lit left edge (the sun from the left)
  ctx.strokeStyle = K.rgba(robeD, 0.45); ctx.lineWidth = 0.006;
  for (const u of [-0.045, 0.05]) { ctx.beginPath(); ctx.moveTo(u * 0.6, S.wY + 0.02); ctx.quadraticCurveTo(u, (S.wY + S.hemY) / 2, u * 1.25, S.hemY); ctx.stroke(); }
  ctx.strokeStyle = K.rgba(robeD, 0.25); ctx.beginPath(); ctx.moveTo(0, S.shY - S.top * 0.7); ctx.lineTo(0.004, S.wY); ctx.stroke();
  ctx.fillStyle = K.rgba(P.rim, 0.45); ctx.fillRect(-S.hemW - 0.02, S.shY - 0.1, 0.028, 1.2);
  const v = ctx.createLinearGradient(0, S.hemY - 0.2, 0, S.hemY); v.addColorStop(0, 'rgba(30,18,10,0)'); v.addColorStop(1, 'rgba(30,18,10,0.22)');
  ctx.fillStyle = v; ctx.fillRect(-0.3, S.hemY - 0.2, 0.6, 0.22);
  ctx.globalAlpha = 0.12; ctx.drawImage(K.TEX.brush, 0, 0, 512, 512, -0.3, -1, 0.6, 1); ctx.globalAlpha = 1;
  ctx.restore();
  // the soles of his feet (kneeling, prostrating)
  if (S.soles > 0) {
    ctx.globalAlpha = S.soles;
    for (const sd of [-1, 1]) {
      ctx.fillStyle = K.shade(look.skin, 0.12); ctx.beginPath(); ctx.ellipse(sd * 0.047, -0.03, 0.019, 0.036, sd * 0.12, 0, K.TAU); ctx.fill();
      ctx.strokeStyle = K.rgba('#3a2418', 0.5); ctx.lineWidth = 0.004; ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  if (S.headF >= 0.5) backHead(ctx, S, look, S.turn || 0);
  ctx.restore();
}
// the passer-by (a profile figure) in the mosque's perspective
function manM(ctx, cam, a, P) {
  const [x, y, s] = pm(cam, a.X, a.V, 0), sp = MH * s;
  a.sx = x; a.sy = y; a.s = sp;
  if (x < -sp || x > W + sp) return a;
  K.figure(ctx, x, y, sp, a.facing, a.pose, a.look, { dir: -1, rim: P.rim, rimA: P.rimA, key: P.key, keyA: P.keyA, amb: '#ffe8c4', ambA: 0.04, shadow: '#24182a', tex: 0.12 }, { shadowA: 0.4 });
  return a;
}
function mosqueSet(ctx, cam, t, P, o = {}) {
  skyM(ctx, cam, t, P);
  hallM(ctx, cam, t, P);
  courtM(ctx, cam, t, P);
  matM(ctx, cam, t);
  for (let k = -4; k <= 4; k++) trunkM(ctx, cam, k * 600, MQ.COLV, P, 1);
  fasciaM(ctx, cam, t, P);
  const R = passer(t), S = prayAt(t);
  shadowM(ctx, cam, R.X, R.V, 330, 22, t, 0.22);
  shadowM(ctx, cam, 0, 0, S.headF > 0.5 ? -S.headY * 360 : 200, 40, t, 0.26);
  const list = [];
  dovesM(ctx, cam, t, list);
  list.push({ V: R.V, f: () => manM(ctx, cam, R, P) });
  list.push({ V: 0, f: () => { const [x, y, s] = pm(cam, 0, 0, 0); if (o.softP) soft(ctx, 0.3, (c) => drawBack(c, x, y, MH * s, S, LK.P, P)); else drawBack(ctx, x, y, MH * s, S, LK.P, P); } });
  list.sort((p, q) => q.V - p.V);
  for (const it of list) it.f();
  grade(ctx, P);
  K.motes(ctx, t, { n: 30, y0: 300, y1: 1700, col: '#ffe8bf', a: P.dust * 1.2, r: [1.2, 3], rise: 8, seed: 93 });
  return { R };
}
// the passer-by: walks in from the right along V 150; at 31.4 he stops before the mat, his foot in the air; he steps back,
// stands, folds his hands (33.4) and waits; after the greeting he lowers his hands (50.3) and only then walks on (50.8)
const RSTOP = 118, RBACK = 190, RSPD = 128, TSTOP = 31.4, TGO = 50.8;
const FOLD = [[0.055, -0.63], [0.075, -0.62]];
function passer(t) {
  const a = { who: 'R', X: RSTOP, V: MQ.RV, facing: -1, look: LK.R };
  const dStop = 2.394;                                              // body heights walked when he stops (RX0 = RSTOP + 862)
  if (t < TSTOP) { a.X = RSTOP + (TSTOP - t) * RSPD; a.pose = K.walkPose(dStop - (TSTOP - t) * RSPD / MH, { lean: 0.05 }); return a; }
  const stopP = K.walkPose(dStop, { lean: 0.05 });
  if (t < 31.85) { a.pose = { ...stopP, lean: 0.05 - 0.07 * io(t, 31.4, 31.75), headTilt: 0.12 * io(t, 31.4, 31.7) }; return a; }
  if (t < 32.6) {
    const u = io(t, 31.85, 32.6), d = dStop - 0.2 * u;
    a.X = RSTOP + 72 * u;
    a.pose = lerpPose({ ...K.walkPose(d, { lean: -0.02 }), headTilt: 0.12 }, K.standPose({ hands: REST, headTilt: 0.1 }), io(t, 32.2, 32.6));
    return a;
  }
  a.X = RBACK;
  if (t < TGO) {
    const fold = io(t, 33.4, 33.9) * (1 - io(t, 50.2, 50.6));
    const hands = [mixP(REST[0], FOLD[0], fold), mixP(REST[1], FOLD[1], fold)];
    a.pose = K.standPose({ lean: 0.02 * fold, hands, headTilt: 0.1 + 0.05 * fold + breathe(t) - 0.08 * io(t, 49.9, 50.4) });
    return a;
  }
  const d = (t - TGO) * RSPD;
  a.X = RBACK - d;
  a.pose = lerpPose(K.standPose({ hands: REST, headTilt: 0.02 }), K.walkPose(d / MH, { lean: 0.05 }), io(t, TGO, TGO + 0.3));
  return a;
}

// ------------------------------------------------------------------ SET 1-2: the lanes (Zayd's door; Abu Juhaym's door)
const PALMS1 = [[-760, 640, 0], [520, 600, 1.3], [1480, 660, 2.1], [-1500, 620, 3]];
const PALMS2 = [[-430, 660, 0.6], [780, 620, 1.9], [1650, 640, 2.7], [-1320, 600, 3.4]];
function laneSet(ctx, cam, t, P, houses, actors, o = {}) {
  sky(ctx, cam, t, P);
  far(ctx, cam, P);
  const list = [];
  list.push({ Y: FB - 2, f: () => facadeSprite(ctx, cam, houses) });
  for (const [X, h, ph] of o.palms || []) list.push({ Y: FB - 3, f: () => palm(ctx, cam, t, X, FB - 30, h, P, ph) });
  ground(ctx, cam, A.lane, FB - 4, P.grade, 0);
  if (o.awning) awningBack(ctx, cam, t, P, list);
  const out = {};
  for (const a of actors) list.push({ Y: a.Y, f: () => {
    if (o.dof && !(o.sharp || []).includes(a.who)) soft(ctx, 0.4, (c) => man(c, cam, a, P, { shade: a.shade || 0 }));
    else man(ctx, cam, a, P, { shade: a.shade || 0 });
    out[a.who] = a; if (a.draw) a.draw(ctx, cam, a);
  } });
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  if (o.awning) awningTop(ctx, cam, t, P);
  finish(ctx, cam, t, P);
  return out;
}
// Abu Juhaym's palm-frond shade (arish) in front of his door: two poles, a frond canopy, a reed mat in its shade
const AWN = { X0: -80, X1: 540, H: 318, Yf: GY + 6 };
function awningBack(ctx, cam, t, P, list) {
  list.push({ Y: FB - 1, f: () => {
    const z = cam.z, [x0, yw] = K.proj(cam, AWN.X0 + 30, FB, 1), [x1] = K.proj(cam, AWN.X1 - 10, FB, 1), [, yf] = K.proj(cam, 0, AWN.Yf + 26, 1);
    const g = ctx.createLinearGradient(0, yw - AWN.H * z, 0, yf);
    g.addColorStop(0, 'rgba(36,22,12,0.42)'); g.addColorStop(1, 'rgba(36,22,12,0.3)');
    ctx.fillStyle = g; ctx.fillRect(x0, yw - AWN.H * z, x1 - x0, yf - yw + AWN.H * z);
    // sun specks through the fronds on the wall and the ground
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 16; i++) {
      const X = K.rr(i, 81, AWN.X0 + 60, AWN.X1 - 40) + 10 * Math.sin(t * 0.3 + i), onWall = i % 2 === 0;
      const [x, y] = onWall ? K.proj(cam, X, FB - K.rr(i, 82, 40, 280), 1) : K.proj(cam, X, K.rr(i, 83, FB + 8, AWN.Yf + 20), 1);
      const r = (10 + 12 * K.rnd(i, 84)) * z;
      ctx.globalAlpha = 0.5 + 0.2 * Math.sin(t * 0.9 + i); ctx.drawImage(K.glowSprite('#ffe0a8'), x - r, y - r * (onWall ? 0.8 : 0.35), 2 * r, r * (onWall ? 1.6 : 0.7));
    }
    ctx.restore();
  } });
  list.push({ Y: FB + 4, f: () => matLane(ctx, cam, 0, 470, FB + 16, GY + 20) });
  for (const X of [AWN.X0 + 26, AWN.X1 - 26]) list.push({ Y: AWN.Yf, f: () => pole(ctx, cam, X, AWN.Yf, AWN.H + 10, P) });
}
function matLane(ctx, cam, X0, X1, Y0, Y1) {
  const [xa, ya] = K.proj(cam, X0, Y0, 1), [xb, yb] = K.proj(cam, X1, Y1, 1), z = cam.z;
  ctx.fillStyle = '#a8884e'; ctx.fillRect(xa, ya, xb - xa, yb - ya);
  ctx.strokeStyle = K.rgba('#6a4e2a', 0.45); ctx.lineWidth = Math.max(1, 1.4 * z);
  for (let k = 1; k < 7; k++) { const yy = K.lerp(ya, yb, k / 7); ctx.beginPath(); ctx.moveTo(xa, yy); ctx.lineTo(xb, yy); ctx.stroke(); }
  ctx.strokeStyle = '#7e3a26'; ctx.lineWidth = Math.max(1, 4 * z); ctx.strokeRect(xa + 4 * z, ya + 2 * z, xb - xa - 8 * z, yb - ya - 4 * z);
}
function pole(ctx, cam, X, Y, h, P) {
  const [x, y, z] = K.proj(cam, X, Y, 1), w = 16 * z;
  if (x < -40 || x > W + 40) return;
  const g = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0); g.addColorStop(0, '#8a6a48'); g.addColorStop(1, '#4e3620');
  ctx.fillStyle = g; ctx.fillRect(x - w / 2, y - h * z, w, h * z);
  ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), x - w * 2, y - 6 * z, w * 4, 12 * z); ctx.restore();
}
function awningTop(ctx, cam, t, P) {
  const z = cam.z, [x0, yF] = K.proj(cam, AWN.X0, AWN.Yf, 1), [x1] = K.proj(cam, AWN.X1, AWN.Yf, 1), [, yB] = K.proj(cam, 0, FB, 1);
  const yf = yF - AWN.H * z, yb = yB - (AWN.H + 26) * z;
  if (x1 < 0 || x0 > W) return;
  // the underside of the canopy (seen from below) and its front edge
  const g = ctx.createLinearGradient(0, yb, 0, yf); g.addColorStop(0, '#3a2a16'); g.addColorStop(1, '#5e4a2a');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x0 + 20 * z, yb); ctx.lineTo(x1 - 10 * z, yb); ctx.lineTo(x1, yf); ctx.lineTo(x0, yf); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#2a1a0c', 0.5); ctx.lineWidth = Math.max(1, 3 * z);
  for (let k = 1; k < 9; k++) { const u = k / 9; ctx.beginPath(); ctx.moveTo(K.lerp(x0 + 20 * z, x1 - 10 * z, u), yb); ctx.lineTo(K.lerp(x0, x1, u), yf); ctx.stroke(); }
  ctx.fillStyle = '#6e5a34'; ctx.fillRect(x0 - 6 * z, yf - 12 * z, x1 - x0 + 12 * z, 16 * z);
  ctx.fillStyle = K.rgba(P.rim, 0.4); ctx.fillRect(x0 - 6 * z, yf - 12 * z, x1 - x0 + 12 * z, 3 * z);
  ctx.fillStyle = '#5a4a28'; ctx.beginPath(); ctx.moveTo(x0 - 6 * z, yf);
  for (let i = 0, x = x0 - 6 * z; x < x1 + 6 * z; x += 9 * z, i++) { const L = (12 + 20 * K.rnd(i, 9)) * z, sw = Math.sin(t * 1.4 + i * 0.8) * 2.5 * z; ctx.lineTo(x + sw, yf + L); ctx.lineTo(x + 5 * z, yf + 2 * z); }
  ctx.lineTo(x1 + 6 * z, yf); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 22; i++) { const x = K.lerp(x0, x1, K.rnd(i, 91)), y = K.lerp(yb, yf, K.rnd(i, 92)); ctx.fillStyle = K.rgba('#fff0c8', 0.25 + 0.2 * Math.sin(t * 0.7 + i)); ctx.beginPath(); ctx.ellipse(x, y, 4 * z, 2 * z, 0, 0, K.TAU); ctx.fill(); }
  ctx.restore();
}

// ------------------------------------------------------------------ the frame story's actors
const walk = (a, dist, lean = 0.05) => { a.pose = K.walkPose(dist / MH, { lean }); return a; };
const CHEST = [0.07, -0.66];
// Zayd on the mud bench by his door: he speaks, then points the way (the narrator: «أرسله إلى أبي جهيم»)
const ZX = 270, ZY = FB + 6, SEAT = 0.161;
function zayd(t) {
  const a = { who: 'Z', X: ZX, Y: ZY, facing: 1, look: LK.Z, sc: 1 };
  const knee = [[0.17, -0.17 - SEAT], [0.19, -0.16 - SEAT]];
  const talk = pulse(t, 4.6, 5.1, 6.2, 6.5), point = pulse(t, 6.4, 6.9, 7.8, 8.3), wob = 0.03 * Math.sin(t * 3.4);
  let hn = mixP(knee[1], [0.29, -0.46 + wob], talk);
  hn = mixP(hn, [0.45, -0.68], point);
  const hf = mixP(knee[0], [0.2, -0.3], talk * 0.4);
  a.pose = K.sitPose({ seat: SEAT, lean: 0.03 + 0.05 * point, hands: [hf, hn], headTilt: 0.05 - 0.06 * point + breathe(t) + 0.02 * Math.sin(t * 2.3) * talk });
  return a;
}
// Busr before him: listens, a hand on his chest, turns and sets out (to the right)
function busrZ(t) {
  const a = { who: 'B', X: 600, Y: GY + 14, facing: -1, look: LK.B, sc: 1 };
  if (t < 8.45) {
    const chest = pulse(t, 7.55, 7.9, 8.1, 8.4), nod = pulse(t, 7.7, 7.88, 7.98, 8.18);
    a.pose = K.standPose({ hands: [REST[0], mixP(REST[1], CHEST, chest)], headTilt: 0.06 + 0.12 * nod + breathe(t, 1) - 0.05 * pulse(t, 6.5, 6.9, 7.4, 7.7) });
    return a;
  }
  a.facing = turn(t, 8.45, -1, 1, 0.3);
  if (t < 8.75) { a.pose = K.standPose({ hands: REST }); return a; }
  a.X = 600 + (t - 8.75) * 135; return walk(a, (t - 8.75) * 135, 0.05);
}
// the walk through the town (another stretch of the lanes)
function busrWalk(t) { const a = { who: 'B', X: -1640 + (t - 9.0) * 135, Y: GY + 10, facing: 1, look: LK.B, sc: 1 }; return walk(a, (t - 8.75) * 135, 0.05); }
function passersS2(t) {
  const p1 = { who: 'p1', X: -820 - (t - 9.0) * 100, Y: FB + 10, facing: -1, look: PASS[0], sc: 0.9 };
  const p2 = { who: 'p2', X: -2260 + (t - 9.0) * 90, Y: FB + 4, facing: 1, look: PASS[1], sc: 0.88 };
  walk(p1, (t - 9.0) * 100); walk(p2, (t - 9.0) * 90);
  return [p1, p2];
}
// Abu Juhaym sits in his shade; welcomes Busr; answers: a raised finger, then an open hand
const JX = 300, JY = FB + 56, BX = 128;
function juhaym(t) {
  const a = { who: 'J', X: JX, Y: JY, facing: -1, look: LK.J, sc: 1, shade: 0.55 };
  const lap = [[0.17, -0.17], [0.19, -0.16]];
  const welcome = pulse(t, 13.3, 13.8, 14.4, 14.9), finger = pulse(t, 18.1, 18.6, 19.4, 19.8);
  const talk = io(t, 19.7, 20.2) * (1 - io(t, 24.8, 25.6)), wob = Math.sin((t - 19.8) * 3.1) * 0.04;
  const listen = pulse(t, 15.0, 15.5, 17.3, 17.8);
  let hn = mixP(lap[1], [0.3, -0.55], welcome);
  hn = mixP(hn, [0.21, -0.71], finger);
  hn = mixP(hn, [0.31, -0.43 + wob], talk);
  const hf = mixP(lap[0], [0.21, -0.3], talk * 0.5);
  const look = io(t, 12.5, 13.1);
  a.pose = K.sitPose({ lean: 0.03 + 0.05 * Math.max(talk, finger) + 0.03 * listen, hands: [hf, hn],
    headTilt: K.lerp(0.13, 0.03, look) + 0.05 * listen + 0.03 * finger + breathe(t) + 0.025 * Math.sin(t * 2.2) * talk });
  a.draw = (ctx, cam, j) => {
    if (finger < 0.25) return;
    const h = handScr(j, 1), L = j.s * 0.045 * finger;
    ctx.save(); ctx.strokeStyle = j.look.skin; ctx.lineCap = 'round'; ctx.lineWidth = Math.max(2, j.s * 0.013);
    ctx.beginPath(); ctx.moveTo(h[0], h[1] - j.s * 0.01); ctx.lineTo(h[0] - j.facing * j.s * 0.004, h[1] - j.s * 0.01 - L); ctx.stroke(); ctx.restore();
  };
  return a;
}
// Busr arrives (from the left), greets him; then sits with him and asks, then listens
function busrJ(t) {
  const a = { who: 'B', X: 60, Y: GY + 8, facing: 1, look: LK.B, sc: 1 };
  if (t < 14.07) { a.X = K.lerp(-250, 60, K.prog(t, 12.0, 14.07)); return walk(a, a.X + 250, 0.05); }
  const chest = pulse(t, 14.1, 14.45, 14.7, 15.0), nod = pulse(t, 14.25, 14.45, 14.55, 14.75);
  a.pose = K.standPose({ hands: [REST[0], mixP(REST[1], CHEST, chest)], headTilt: 0.04 + 0.12 * nod + breathe(t, 1) });
  return a;
}
function busrSit(t) {
  const a = { who: 'B', X: BX, Y: JY + 2, facing: 1, look: LK.B, sc: 1, shade: 0.45 };
  const thighs = [[0.11, -0.2], [0.13, -0.19]];
  const ask = pulse(t, 15.1, 15.6, 17.1, 17.6), wob = 0.025 * Math.sin((t - 15.1) * 3.6) * ask;
  const nod = pulse(t, 20.9, 21.1, 21.2, 21.45) + pulse(t, 23.3, 23.5, 23.6, 23.85) + pulse(t, 24.9, 25.1, 25.2, 25.45);
  const hn = mixP(thighs[1], [0.3, -0.43 + wob], ask), hf = mixP(thighs[0], [0.18, -0.3], ask * 0.4);
  const lean = 0.05 + 0.06 * ask + 0.05 * io(t, 18.0, 18.8);
  a.pose = K.kneelPose({ lean, hands: [hf, hn], headTilt: -0.02 + 0.04 * ask + 0.1 * nod + breathe(t, 1) });
  return a;
}

// ------------------------------------------------------------------ the shots
const TOPC = [W / 2, 420];                          // the captions (the Prophet's ﷺ words, then the narrator): top centre
function camMV(x, z, V, ySc) { return { x, z, cx: W / 2, hor: ySc - MQ.CAMH * sOf({ z }, V) }; }
// cover: the mosque; he prays (from behind); the passer-by stands at the edge of the mat and waits
function S0(ctx, t) {
  const ts = 34.0 + 0.05 * t;
  mosqueSet(ctx, camM(150 + 3 * t, 1.6 + 0.008 * t, 1740), ts, todAt(ts));
}
// morning: Zayd's door; he sends Busr
function S1(ctx, t) {
  const cam = cl(kf(t, [[5.0, 330], [9.2, 352]]), kf(t, [[5.0, 1.42], [9.2, 1.52]]), 1770);
  laneSet(ctx, cam, t, todAt(t), A.houses1, [zayd(t), busrZ(t)], { palms: PALMS1 });
}
// the walk through the town (tracking), passers-by, palms passing in front
function S2(ctx, t) {
  const b = busrWalk(t), cam = cl(b.X + 70 + 30 * K.prog(t, 9.0, 12.4), 1.08, 1720), P = todAt(t);
  laneSet(ctx, cam, t, P, A.houses1, [b, ...passersS2(t)], { palms: PALMS1 });
  for (const X of [-1500, -900]) soft(ctx, 0.3, (c) => palm(c, { ...cam, x: cam.x * 1.7 + 1100 }, t, X, GY + 520, 1250, P, X * 0.01));
}
// Abu Juhaym's door: Busr arrives and greets him
function S3a(ctx, t) {
  const cam = cl(kf(t, [[12.0, 90], [14.8, 150]]), kf(t, [[12.0, 1.18], [14.8, 1.28]]), 1740);
  laneSet(ctx, cam, t, todAt(t), A.houses2, [juhaym(t), busrJ(t)], { palms: PALMS2, awning: true });
}
// closer: he sits with him and asks (open palm)
function S3b(ctx, t) {
  const cam = cl(kf(t, [[14.8, 212], [17.8, 222]]), kf(t, [[14.8, 2.0], [17.8, 2.12]]), 1660, JY);
  laneSet(ctx, cam, t, todAt(t), A.houses2, [juhaym(t), busrSit(t)], { palms: PALMS2, awning: true });
}
// Abu Juhaym answers (over Busr's shoulder)
function S4a(ctx, t) {
  const cam = cl(kf(t, [[17.8, 262], [21.8, 272]]), kf(t, [[17.8, 2.45], [21.8, 2.6]]), 1640, JY);
  laneSet(ctx, cam, t, todAt(t), A.houses2, [juhaym(t), busrSit(t)], { palms: PALMS2, awning: true, dof: true, sharp: ['J'] });
}
// close on Busr listening
function S4b(ctx, t) {
  const cam = cl(kf(t, [[21.8, 150], [25.8, 140]]), kf(t, [[21.8, 2.8], [25.8, 3.05]]), 1680, JY);
  laneSet(ctx, cam, t, todAt(t), A.houses2, [juhaym(t), busrSit(t)], { palms: PALMS2, awning: true, dof: true, sharp: ['B'] });
}
// the mosque: he prays towards his column; the passer-by comes across the court
function S5(ctx, t) { mosqueSet(ctx, camM(kf(t, [[25.2, 280], [30.6, 200]]), kf(t, [[25.2, 1.12], [30.6, 1.26]]), kf(t, [[25.2, 1560], [30.6, 1600]])), t, todAt(t)); }
// close: at the edge of the mat he stops, his foot in the air (the one who prays: blurred in the foreground)
function S6(ctx, t) {
  const cam = camMV(kf(t, [[30.6, 150], [33.2, 135]]), kf(t, [[30.6, 3.2], [33.2, 3.35]]), MQ.RV, 1730);
  mosqueFocus(ctx, cam, t, 'R');
}
// medium: he steps back, folds his hands and stands; the one who prays bows
function S7(ctx, t) { mosqueFocus(ctx, camMV(kf(t, [[33.2, 120], [37.0, 130]]), kf(t, [[33.2, 1.95], [37.0, 2.05]]), 0, 2010), t, null); }
// wide and high: the prayer goes on (prostration); he waits
function S8(ctx, t) { mosqueSet(ctx, camM(kf(t, [[36.8, 220], [42.2, 180]]), kf(t, [[36.8, 1.02], [42.2, 1.08]]), 1520), t, todAt(t)); }
// close on his still feet; the shadows turn on the sand (time passes)
function S9(ctx, t) { mosqueFocus(ctx, camMV(kf(t, [[42.2, 168], [46.2, 176]]), kf(t, [[42.2, 6.6], [46.2, 6.85]]), MQ.RV, 1760), t, 'R'); }
// medium: the closing greeting to the right, to the left; then he walks on
function S10(ctx, t) { mosqueSet(ctx, camMV(kf(t, [[45.9, 150], [51.4, 110]]), kf(t, [[45.9, 1.7], [51.4, 1.62]]), 0, 1900), t, todAt(t)); }
// golden light: the court, the man sitting after his prayer
function S11(ctx, t) {
  const u = io(t, 51.0, 66), v = K.prog(t, 66, 73);
  mosqueSet(ctx, camM(K.lerp(120, 40, u), K.lerp(1.45, 0.95, u) - 0.03 * v, K.lerp(1760, 1480, u)), t, todAt(t));
}
// the passer-by sharp, the one who prays soft in the foreground (or nothing soft)
function mosqueFocus(ctx, cam, t, sharp) {
  if (!sharp) return mosqueSet(ctx, cam, t, todAt(t));
  return mosqueSet(ctx, cam, t, todAt(t), { softP: true });
}
const SHOTS = [[0, S0, 0], [5.0, S1, 0.9], [9.2, S2, 0.5], [12.0, S3a, 0.6], [14.8, S3b, 0], [17.8, S4a, 0], [21.8, S4b, 0], [25.8, S5, 1.2],
  [30.6, S6, 0], [33.2, S7, 0], [37.0, S8, 0.5], [42.2, S9, 0], [46.2, S10, 0.5], [51.4, S11, 0.8]];
function draw(ctx, t) {
  for (const k in ANCH) delete ANCH[k];
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][0]) i--;
  const nb = SHOTS[i + 1], pb = SHOTS[i];
  if (nb && nb[2] > 0 && t > nb[0] - nb[2] / 2) dissolve(ctx, t, pb[1], nb[1], K.prog(t, nb[0] - nb[2] / 2, nb[0] + nb[2] / 2));
  else if (i > 0 && pb[2] > 0 && t < pb[0] + pb[2] / 2) dissolve(ctx, t, SHOTS[i - 1][1], pb[1], K.prog(t, pb[0] - pb[2] / 2, pb[0] + pb[2] / 2));
  else pb[1](ctx, t);
  // the words lead from Abu Juhaym's answer to their teaching: a warm light carries the dissolve
  const gl = Math.sin(Math.PI * K.prog(t, 25.2, 26.4));
  if (gl > 0) { K.glow(ctx, W / 2, 900, 1100, '#ffe2b0', 0.42 * gl, 'lighter', 1); ctx.save(); ctx.globalAlpha = 0.18 * gl; ctx.fillStyle = '#fff3dc'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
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
  style: 'story_mosque', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 860 }, hookBias: 0.06,
  endRegion: { top: 220, bottom: 1130 }, endBias: 0.2,
  scrim: 0.38, vignette: 0.45, grain: 0.045,
};
