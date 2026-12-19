// h2979 «أمسك عليك بعض مالك فهو خير لك» (Ka'b ibn Malik, al-Bukhari & Muslim) : STORY EPISODE (a narrated event, told by Ka'b).
// The hadith: «قلتُ: يا رسولَ الله، إن مِن تَوبتي أن أَنْخَلِعَ مِنْ مالي؛ صدقةً إلى الله وإلى رسولِه، فقال رسولُ الله ﷺ: "أمسِكْ عليك بعضَ
// مالِكَ؛ فهو خيرٌ لكَ"». HadeethEnc: Ka'b was one of the three who stayed behind (no expedition, no battle is shown); when the
// Prophet ﷺ came back «هجرهم، وأمر أصحابه بهجرهم، ومازالوا مهجورين، حتى نزلت توبتهم ... فرضي الرسول والصحابة»; from his joy
// «أراد أن يتصدق بكل ماله»; he was told to keep some; «وقد أنفق بعض ماله ... وأبقى بعضه، ليقوم بمصالحه ونفقاته الواجبة من مؤونة نفسه،
// ومؤونة من يعول»; «أنخلع من مالي: يعني أخرجه كله صدقة».
// The film, in that order (only those events; the rest is neutral staging: places, light, walking, time passing):
//   0 cover   the mosque shade: Ka'b kneels, two money pouches held to his chest, the other pouches left on the cloth before him
//   1 (hook)  morning lane: Ka'b walks alone; two men come the other way and pass him by without turning (the boycott);
//             he stops and looks after them
//   2 «عن كعب بن مالك …» his room, time-lapse: he sits alone while the days and the nights go by (window light, the lamp)
//   3 a morning: the two men come quickly to his door; he steps out; a hand on his shoulder; his hand on his chest
//     (the end of the boycott: «فرضي الرسول والصحابة»; nothing of the unseen is shown, no light from the sky)
//   4 his room: he opens his chest; from above: his hands take out every pouch and tie them all in one cloth
//   5 the lane, then the mosque: he carries the bundle in his arms
//   6 «قلت: يا رسول الله،» he kneels in the shade and sets it down; from above: he unties it, the pouches lie open
//   7 «إن من توبتي أن أنخلع من مالي؛» his hand on his chest; both hands held out over all of it
//   8 «صدقة إلى الله وإلى رسوله،» from above: he pushes the whole cloth forward; the gold
//   9 «فقال رسول الله ﷺ :» he lifts his head and listens, still
//  10 «أمسك عليك بعض مالك؛» from above: his hands draw two pouches back to himself; the rest stays on the cloth
//  11 «فهو خير لك".» he holds the two to his chest and bows his head
//  12 golden light: he walks out across the court with what he kept (the rest stays given); home along the lane to his
//     door (his household is only implied by the door); the hadith pages, the source, the brand.
// The Prophet ﷺ is NEVER shown in any form: his words are captions only; Ka'b faces the right edge of a tight frame, nobody and
// nothing (no seat, no shadow, no hand) stands for the one he speaks to. Faceless adult men only: Ka'b = indigo robe, sand
// cloak, white turban, black beard; the two men = cream robe + brown cloak + head-cloth, grey beard / ochre robe, turban.
// Nothing for Allah. No text here: every string comes from render_data.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX, LO, LOX;
const ANCH = {}, A = {};

const LK = {
  K: { skin: '#c39673', beard: '#2a1e16', robe: '#35507c', robe2: '#dccba6', cloak: true, wrap: '#f8f3e8', wrapStyle: 'turban', trousers: '#3a4458' },
  A: { skin: '#bd9070', beard: '#857a70', robe: '#e7dcc6', robe2: '#7a5a3e', cloak: true, wrap: '#f3ecde', wrapStyle: 'ghutra', trousers: '#6b5a48' },
  B: { skin: '#b4835e', beard: '#231912', robe: '#a0784a', wrap: '#ebe2cc', wrapStyle: 'turban', trousers: '#5a4232' },
};
const GOLD = '#f0bf4a', GOLDL = '#fff0b0', GOLDD = '#a87a22';
const CLOTH = '#dcc8a0', CLOTHB = '#8a3a2c';            // the bundle cloth: undyed linen, a madder-red border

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
  return K.palAt(t, [[0, TOD.morning], [21, TOD.morning], [26, TOD.noon], [38, TOD.after], [49, TOD.golden], [58, TOD.golden], [66, TOD.dusk]]);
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
// the lane: a row of mud-brick houses; Yazid's door (open, dark inside) at world X = 0, a mud bench beside it
const LANE = { x0: -1900, w: 3800 };
const DOOR = { X: 0, w: 132, h: 250 };
function paintHouses() {
  const { w } = LANE, pad = 20, top = 90, Hmax = 470;
  const [c, x] = K.mk((w + 2 * pad) * PS, (Hmax + top + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, (Hmax + top) * PS);
  const houses = [[0, 520, 420, '#d2b48e'], [520, 560, 460, '#c9a982'], [1080, 520, 400, '#d8bc96'], [1600, 620, 445, '#cfb08a'],
    [2220, 520, 410, '#d4b690'], [2740, 560, 455, '#c8a880'], [3300, 500, 420, '#d6b994']];
  for (const [hx, hw, hh, col] of houses) {
    x.save(); x.translate(hx, 0);
    const g = x.createLinearGradient(0, -hh, 0, 0); g.addColorStop(0, K.shade(col, 0.07)); g.addColorStop(1, K.shade(col, -0.1));
    x.fillStyle = g; x.fillRect(0, -hh, hw, hh + 4);
    x.save(); x.beginPath(); x.rect(0, -hh, hw, hh + 4); x.clip(); wallTex(x, hw, hh, col, 80 + hx % 97); bricks(x, hw, hh, col, hx); x.restore();
    // flat roof: a parapet with palm-trunk beam ends (the roof of trunks and fronds) and a wooden rain spout
    x.fillStyle = K.shade(col, 0.08); x.fillRect(-4, -hh - 16, hw + 8, 18);
    x.fillStyle = K.rgba('#2a1a10', 0.22); x.fillRect(-4, -hh + 2, hw + 8, 5);
    for (let u = 26; u < hw - 20; u += 58) { x.fillStyle = '#6a4a30'; x.beginPath(); x.arc(u, -hh + 26, 7, 0, K.TAU); x.fill(); x.fillStyle = K.rgba('#2a1a10', 0.35); x.beginPath(); x.arc(u + 1.5, -hh + 27.5, 4, 0, K.TAU); x.fill(); }
    x.fillStyle = '#5e4028'; x.fillRect(hw * 0.78, -hh + 14, 46, 9);
    x.strokeStyle = K.rgba('#6a4a30', 0.18); x.lineWidth = 6; x.beginPath(); x.moveTo(hw * 0.78 + 46, -hh + 24); x.lineTo(hw * 0.78 + 52, -hh + 120); x.stroke();
    // a small high window with a wooden shutter
    const wx = hw * 0.3, wy = -hh * 0.7;
    x.fillStyle = '#3a2618'; x.fillRect(wx, wy, 44, 52); x.fillStyle = '#7a5434'; x.fillRect(wx - 26, wy, 24, 52);
    x.strokeStyle = K.rgba('#2a1a10', 0.5); x.lineWidth = 2; x.strokeRect(wx - 26, wy, 24, 52);
    x.restore();
    // the side wall between houses: a thin shadow
    x.fillStyle = K.rgba('#2a1a10', 0.12); x.fillRect(hx + hw - 10, -hh, 10, hh);
  }
  // doors: Yazid's at world X 0 (the open leaf inside the dark doorway), other houses closed
  const door = (cx, open, col) => {
    const dw = DOOR.w, dh = DOOR.h;
    x.fillStyle = K.shade('#d8bc96', 0.1); x.fillRect(cx - dw / 2 - 14, -dh - 18, dw + 28, dh + 18);
    x.fillStyle = '#5a3a22'; x.fillRect(cx - dw / 2 - 18, -dh - 26, dw + 36, 14);   // palm-wood lintel
    if (open) {
      const g = x.createLinearGradient(0, -dh, 0, 0); g.addColorStop(0, '#1e140e'); g.addColorStop(1, '#3a2818');
      x.fillStyle = g; x.fillRect(cx - dw / 2, -dh, dw, dh);
      x.fillStyle = col; x.beginPath(); x.moveTo(cx - dw / 2, 0); x.lineTo(cx - dw / 2, -dh); x.lineTo(cx - dw / 2 + 30, -dh + 10); x.lineTo(cx - dw / 2 + 30, -6); x.closePath(); x.fill();
      x.fillStyle = K.rgba('#ffcc88', 0.08); x.fillRect(cx - dw / 2 + 30, -dh * 0.5, dw - 30, dh * 0.5);
    } else {
      x.fillStyle = col; x.fillRect(cx - dw / 2, -dh, dw, dh);
      x.strokeStyle = K.rgba('#2a1a10', 0.45); x.lineWidth = 2;
      for (let k = 1; k < 5; k++) { x.beginPath(); x.moveTo(cx - dw / 2 + (dw * k) / 5, -dh); x.lineTo(cx - dw / 2 + (dw * k) / 5, 0); x.stroke(); }
      for (const yy of [-dh * 0.25, -dh * 0.75]) { x.fillStyle = '#3a2a1c'; x.fillRect(cx - dw / 2, yy, dw, 6); }
      x.fillStyle = '#2a1c12'; x.beginPath(); x.arc(cx + dw * 0.3, -dh * 0.5, 4, 0, K.TAU); x.fill();
    }
    x.fillStyle = K.rgba('#2a1a10', 0.35); x.fillRect(cx - dw / 2 - 6, -4, dw + 12, 6);
  };
  door(-LANE.x0 + DOOR.X, true, '#6e4a2c');
  door(-LANE.x0 - 1150, false, '#7a5634'); door(-LANE.x0 + 1260, false, '#6a4a30'); door(-LANE.x0 + 2420 - 1900, false, '#7e5a36');
  // the mud bench (mastaba) beside the door
  const bx = -LANE.x0 + 140;
  x.fillStyle = '#c4a47e'; x.fillRect(bx, -58, 260, 58);
  x.fillStyle = K.shade('#c4a47e', 0.14); x.fillRect(bx - 4, -64, 268, 10);
  x.fillStyle = K.rgba('#2a1a10', 0.2); x.fillRect(bx, -6, 260, 6);
  return { c, X0: LANE.x0 - pad, Y0: FB - Hmax - top, w: w + 2 * pad, h: Hmax + top + 6 };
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
// the mosque's back wall (mud brick), long; the frond roof and the palm-trunk columns are drawn per frame
const MW = { x0: -2200, w: 4800, h: 520, cy: 300 };     // h under the roof, cy: the lower court wall
const ROOF = { X0: -60, H: 430, T: 120 };               // the roof covers X > X0; H: height of its lower edge; T: thickness
function paintMosqueWall() {
  const { w, h } = MW, pad = 20, top = 40;
  const [c, x] = K.mk((w + 2 * pad) * PS, (h + top + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, (h + top) * PS);
  const col = '#cdb08a', cut = -MW.x0 + ROOF.X0 - 40;
  x.save(); x.beginPath(); x.rect(0, -MW.cy, cut, MW.cy + 4); x.rect(cut, -h, w - cut, h + 4); x.clip();
  const g = x.createLinearGradient(0, -h, 0, 0); g.addColorStop(0, K.shade(col, 0.05)); g.addColorStop(1, K.shade(col, -0.1));
  x.fillStyle = g; x.fillRect(0, -h, w, h + 4);
  wallTex(x, w, h, col, 131); bricks(x, w, h, col, 7);
  x.restore();
  // the court wall's top (rounded mud cap)
  x.fillStyle = K.shade(col, 0.1); x.beginPath(); x.roundRect(-4, -MW.cy - 12, cut + 8, 16, 8); x.fill();
  x.fillStyle = K.rgba('#2a1a10', 0.18); x.fillRect(-4, -MW.cy + 4, cut + 8, 5);
  // a wide gap in the court wall (the way in) at world X -1500
  const gx = -MW.x0 - 1500;
  x.save(); x.globalCompositeOperation = 'destination-out'; x.fillRect(gx - 120, -MW.cy - 20, 240, MW.cy + 30); x.restore();
  x.fillStyle = K.shade(col, -0.2); x.fillRect(gx - 128, -MW.cy - 12, 10, MW.cy + 12); x.fillRect(gx + 118, -MW.cy - 12, 10, MW.cy + 12);
  return { c, X0: MW.x0 - pad, Y0: FB - h - top, w: w + 2 * pad, h: h + top + 6 };
}
// the room: a plastered back wall with a high window and a shelf, a palm-fibre mat on the floor
function paintRoom() {
  const w = 1900, h = 1300, col = '#c9a87e';
  const [c, x] = K.mk(w, h);
  x.setTransform(1, 0, 0, 1, 0, h);
  const g = x.createLinearGradient(0, -h, 0, 0); g.addColorStop(0, K.shade(col, -0.25)); g.addColorStop(0.6, K.shade(col, -0.05)); g.addColorStop(1, K.shade(col, -0.18));
  x.fillStyle = g; x.fillRect(0, -h, w, h);
  wallTex(x, w, h, col, 151, 200);
  // ceiling beams (palm trunks) at the top
  x.fillStyle = '#4a3220'; x.fillRect(0, -h, w, 60);
  for (let u = 30; u < w; u += 110) { x.fillStyle = '#6a4a30'; x.beginPath(); x.ellipse(u, -h + 60, 26, 14, 0, 0, Math.PI); x.fill(); }
  // the high window (world X 300..400): sky light
  const wx = 1100, wy = -760;
  x.fillStyle = '#2a1c12'; x.fillRect(wx - 6, wy - 6, 112, 132);
  const sg = x.createLinearGradient(0, wy, 0, wy + 120); sg.addColorStop(0, '#bfe0f6'); sg.addColorStop(1, '#fff1d0');
  x.fillStyle = sg; x.fillRect(wx, wy, 100, 120);
  x.strokeStyle = '#3a2818'; x.lineWidth = 5; x.beginPath(); x.moveTo(wx + 50, wy); x.lineTo(wx + 50, wy + 120); x.moveTo(wx, wy + 60); x.lineTo(wx + 100, wy + 60); x.stroke();
  // a shelf with jars and a folded cloth (world X -420..-120), a peg with a water skin, a niche
  for (const [sx0, sy0] of [[560, -560], [300, -380]]) {
    x.fillStyle = '#5e4028'; x.fillRect(sx0, sy0, 300, 14); x.fillStyle = K.rgba('#2a1a10', 0.25); x.fillRect(sx0, sy0 + 14, 300, 8);
  }
  x.fillStyle = '#9a6a44'; x.beginPath(); x.ellipse(620, -588, 26, 30, 0, 0, K.TAU); x.fill(); x.fillRect(610, -628, 20, 16);
  x.fillStyle = '#b07a50'; x.beginPath(); x.ellipse(690, -584, 20, 24, 0, 0, K.TAU); x.fill();
  x.fillStyle = '#7a8a6a'; x.fillRect(740, -580, 90, 20); x.fillStyle = '#6a7a5a'; x.fillRect(740, -568, 90, 8);
  x.fillStyle = '#c08a5a'; x.beginPath(); x.ellipse(360, -404, 22, 26, 0, 0, K.TAU); x.fill(); x.fillStyle = '#8a5a3a'; x.beginPath(); x.ellipse(420, -400, 30, 22, 0, 0, K.TAU); x.fill();
  x.fillStyle = '#3a2818'; x.beginPath(); x.arc(1560, -560, 7, 0, K.TAU); x.fill();
  x.fillStyle = '#6a4428'; x.beginPath(); x.moveTo(1552, -556); x.quadraticCurveTo(1510, -500, 1520, -440); x.quadraticCurveTo(1560, -410, 1600, -440); x.quadraticCurveTo(1610, -500, 1568, -556); x.closePath(); x.fill();
  x.fillStyle = K.shade(col, -0.35); x.beginPath(); x.moveTo(1700, -380); x.lineTo(1700, -470); x.arc(1740, -470, 40, Math.PI, 0); x.lineTo(1780, -380); x.closePath(); x.fill();
  const fg = x.createLinearGradient(0, -90, 0, 0); fg.addColorStop(0, K.rgba('#2a1a10', 0)); fg.addColorStop(1, K.rgba('#2a1a10', 0.35));
  x.fillStyle = fg; x.fillRect(0, -90, w, 90);
  return c;
}
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H); [LO, LOX] = K.mk(W / 2, H / 2);
  A.clouds = paintClouds();
  paintFar();
  A.houses = paintHouses();
  A.lane = paintGround(301, false);
  A.court = paintGround(337, true);
  A.mwall = paintMosqueWall();
  A.room = paintRoom();
  A.matTop = paintMatTop();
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

// ------------------------------------------------------------------ props
// the leather pouch (centre x, y; s = body height px): open 0..1 shows the gold inside; tied: the cord wound round its neck
function pouch(ctx, x, y, s, { open = 0, rot = 0, tilt = 0, glint = 0, t = 0 } = {}) {
  const w = 0.075 * s, h = 0.085 * s;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot + tilt);
  ctx.fillStyle = K.rgba('#000000', 0.16); ctx.beginPath(); ctx.ellipse(w * 0.1, h * 0.12, w * 0.62, h * 0.55, 0, 0, K.TAU); ctx.fill();
  const g = ctx.createLinearGradient(-w, -h, w, h); g.addColorStop(0, '#a5764a'); g.addColorStop(0.55, '#7e5432'); g.addColorStop(1, '#55371f');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(-w * 0.22 - open * w * 0.2, -h * 0.42);
  ctx.quadraticCurveTo(-w * 0.75, -h * 0.1, -w * 0.58, h * 0.32); ctx.quadraticCurveTo(0, h * 0.72, w * 0.58, h * 0.32);
  ctx.quadraticCurveTo(w * 0.75, -h * 0.1, w * 0.22 + open * w * 0.2, -h * 0.42); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.rgba('#ffe6c0', 0.2); ctx.beginPath(); ctx.ellipse(-w * 0.25, h * 0.05, w * 0.14, h * 0.22, 0.3, 0, K.TAU); ctx.fill();
  if (open > 0.05) {
    ctx.fillStyle = '#3a2414'; ctx.beginPath(); ctx.ellipse(0, -h * 0.42, (w * 0.22 + open * w * 0.2), h * 0.1 * open + 1, 0, 0, K.TAU); ctx.fill();
    for (let k = 0; k < 5; k++) { ctx.fillStyle = k % 2 ? GOLD : K.shade(GOLD, 0.15); ctx.beginPath(); ctx.ellipse((k - 2) * w * 0.09 * open, -h * 0.43 - (k % 2) * h * 0.03, w * 0.08, w * 0.04, 0, 0, K.TAU); ctx.fill(); }
    if (glint > 0) sparkle(ctx, w * 0.05, -h * 0.47, w * 0.6, glint * (0.6 + 0.4 * Math.sin(t * 9)));
  } else {
    ctx.strokeStyle = '#3e2614'; ctx.lineWidth = Math.max(1, s * 0.006);
    ctx.beginPath(); ctx.moveTo(-w * 0.24, -h * 0.3); ctx.quadraticCurveTo(0, -h * 0.22, w * 0.24, -h * 0.3); ctx.stroke();
    ctx.fillStyle = '#6e4a2c'; ctx.beginPath(); ctx.ellipse(0, -h * 0.47, w * 0.2, h * 0.08, 0, 0, K.TAU); ctx.fill();
  }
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
// one gold dinar (face tilted towards the camera)
function coin(ctx, x, y, r, tilt = 0.55, sh = 0) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = GOLDD; ctx.beginPath(); ctx.ellipse(0, r * 0.12, r, r * tilt, 0, 0, K.TAU); ctx.fill();
  const g = ctx.createLinearGradient(-r, -r, r, r); g.addColorStop(0, GOLDL); g.addColorStop(0.45, GOLD); g.addColorStop(1, K.shade(GOLD, -0.2));
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, r, r * tilt, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.rgba(GOLDD, 0.7); ctx.lineWidth = Math.max(0.8, r * 0.1); ctx.beginPath(); ctx.ellipse(0, 0, r * 0.72, r * 0.72 * tilt, 0, 0, K.TAU); ctx.stroke();
  if (sh > 0) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = sh; ctx.fillStyle = '#fff2c0'; ctx.beginPath(); ctx.ellipse(-r * 0.3, -r * 0.18 * tilt, r * 0.35, r * 0.12, -0.3, 0, K.TAU); ctx.fill(); }
  ctx.restore();
}

// ------------------------------------------------------------------ SET 1: the lane (Yazid's door at X 0)
function laneSet(ctx, cam, t, P, actors, o = {}) {
  sky(ctx, cam, t, P);
  far(ctx, cam, P);
  const list = [];
  list.push({ Y: FB - 2, f: () => facadeSprite(ctx, cam, A.houses) });
  if (o.doorGlow) list.push({ Y: FB - 1, f: () => { const [dx, dy, z] = K.proj(cam, DOOR.X + 15, FB - DOOR.h * 0.45, 1); K.glow(ctx, dx, dy, 150 * z, '#ffb460', 0.45 * o.doorGlow, 'lighter', 1.5); } });
  for (const [X, h, ph] of [[-760, 640, 0], [520, 600, 1.3], [1480, 660, 2.1], [-1500, 620, 3]]) list.push({ Y: FB - 3, f: () => palm(ctx, cam, t, X, FB - 30, h, P, ph) });
  ground(ctx, cam, A.lane, FB - 4, P.grade, 0);
  const out = {};
  for (const a of actors) list.push({ Y: a.Y, f: () => { man(ctx, cam, a, P); out[a.who] = a; if (a.draw) a.draw(ctx, cam, a); } });
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  finish(ctx, cam, t, P);
  for (const f of o.flyAt || []) flyingDoves(ctx, cam, t, f, 6, o.flyY || 620);
  return out;
}
// Ma'n carries the pouch at his chest (near hand)
const HOLD = [0.12, -0.6];

// ------------------------------------------------------------------ SET 2: his room (the chest; the days and nights go by)
const CHEST = { X: 140, Y: GY - 6, w: 210, h: 118 };
const LAMP = { X: -150, Y: FB - 562 };                  // a small clay oil lamp on the upper shelf (lit at night)
// daylight through the high window over one day (hour 0..24): the beam's strength, its spot on the floor, its colour; night
function roomLight(hour) {
  const h = ((hour % 24) + 24) % 24;
  const day = K.clamp(Math.sin(Math.PI * (h - 6) / 12)), lowSun = 1 - K.sstep(0.15, 0.7, day);
  const fx = K.lerp(380, -560, K.clamp((h - 6) / 12));
  const night = 1 - K.sstep(5.2, 6.8, h) * (1 - K.sstep(17.4, 19.0, h));
  return { a: day, fx, col: K.mix('#ffe8b8', '#ffa860', lowSun), night, lamp: K.sstep(0.3, 0.75, night) };
}
function roomSet(ctx, cam, t, P, actors, o = {}) {
  const L = roomLight(o.hour ?? 9.5);
  const [wx, wy, z] = K.proj(cam, -950, FB - 1300 + 4, 1);
  ctx.drawImage(A.room, wx, wy, 1900 * z, 1300 * z);
  // floor: beaten earth + a palm-fibre mat
  const yb = K.proj(cam, 0, FB, 1)[1];
  const fg = ctx.createLinearGradient(0, yb, 0, H); fg.addColorStop(0, '#9a7a56'); fg.addColorStop(1, '#6a5038');
  ctx.fillStyle = fg; ctx.fillRect(0, yb, W, H - yb);
  {
    const [m0x, m0y] = K.proj(cam, -560, GY - 40, 1), [m1x, m1y] = K.proj(cam, 560, GY + 120, 1);
    ctx.fillStyle = '#b8955e'; ctx.beginPath(); ctx.moveTo(m0x + 30 * z, m0y); ctx.lineTo(m1x + 30 * z, m0y); ctx.lineTo(m1x, m1y); ctx.lineTo(m0x, m1y); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = K.rgba('#7a5a34', 0.5); ctx.lineWidth = Math.max(1, 2 * z);
    for (let k = 1; k < 9; k++) { const yy = K.lerp(m0y, m1y, k / 9); ctx.beginPath(); ctx.moveTo(m0x + 30 * z * (1 - k / 9), yy); ctx.lineTo(m1x + 30 * z * (1 - k / 9), yy); ctx.stroke(); }
    ctx.strokeStyle = '#8a3a2a'; ctx.lineWidth = Math.max(1, 5 * z); ctx.strokeRect(m0x + 10 * z, m0y + 8 * z, m1x - m0x, m1y - m0y - 16 * z);
  }
  const ao = ctx.createLinearGradient(0, yb - 4, 0, yb + 40 * z); ao.addColorStop(0, K.rgba('#1a0e06', 0.5)); ao.addColorStop(1, K.rgba('#1a0e06', 0));
  ctx.fillStyle = ao; ctx.fillRect(0, yb - 4, W, 44 * z + 4);
  // the window beam on the floor and through the dusty air (it moves with the sun, it fades at night)
  const [bx, by] = K.proj(cam, 200, FB - 700, 1), [fx, fy] = K.proj(cam, L.fx, GY + 60, 1);
  if (L.a > 0.01) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const bg = ctx.createLinearGradient(bx, by, fx, fy); bg.addColorStop(0, K.rgba(L.col, 0.24 * L.a)); bg.addColorStop(1, K.rgba(L.col, 0.06 * L.a));
    ctx.fillStyle = bg; ctx.beginPath(); ctx.moveTo(bx - 40 * z, by); ctx.lineTo(bx + 40 * z, by); ctx.lineTo(fx + 120 * z, fy); ctx.lineTo(fx - 110 * z, fy); ctx.closePath(); ctx.fill();
    ctx.restore();
    K.glow(ctx, fx, fy - 10 * z, 170 * z, L.col, 0.24 * L.a, 'lighter', 0.35);
  }
  const list = [{ Y: CHEST.Y, f: () => chest(ctx, cam, o.lid ?? 0) }];
  const out = {};
  for (const a of actors) list.push({ Y: a.Y, f: () => { man(ctx, cam, a, P, { dir: 1, rimA: 0.75 * (0.35 + 0.65 * L.a), noShadow: true }); out[a.who] = a; if (a.draw) a.draw(ctx, cam, a); } });
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  if (L.a > 0.05) K.motes(ctx, t, { n: 30, x0: Math.min(bx, fx) - 80 * z, x1: Math.max(bx, fx) + 120 * z, y0: by, y1: fy, col: '#fff0c8', a: 0.5 * L.a, r: [1, 2.6], rise: 6, seed: 41 });
  grade(ctx, P);
  // night: the room sinks into a blue dark; the small oil lamp on the shelf burns
  if (L.night > 0.01) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = 0.66 * L.night; ctx.fillStyle = '#262c58'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  oilLamp(ctx, cam, t, L.lamp);
  return out;
}
function oilLamp(ctx, cam, t, on) {
  const [x, y, z] = K.proj(cam, LAMP.X, LAMP.Y, 1), s = z;
  if (x < -200 || x > W + 200) return;
  ctx.save();
  ctx.fillStyle = '#8a5a3a'; ctx.beginPath(); ctx.ellipse(x, y - 9 * s, 24 * s, 9 * s, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#6a4228'; ctx.beginPath(); ctx.moveTo(x + 14 * s, y - 13 * s); ctx.lineTo(x + 34 * s, y - 15 * s); ctx.lineTo(x + 30 * s, y - 8 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#3a2416'; ctx.beginPath(); ctx.ellipse(x - 2 * s, y - 15 * s, 7 * s, 3 * s, 0, 0, K.TAU); ctx.fill();
  if (on > 0.01) {
    const fl = 1 + 0.12 * Math.sin(t * 17) + 0.08 * Math.sin(t * 29 + 1), fx = x + 33 * s, fy = y - 17 * s;
    K.glow(ctx, fx, fy - 6 * s, 520 * s, '#ffb45a', 0.26 * on * fl, 'lighter', 0.8);
    K.glow(ctx, fx, fy - 6 * s, 90 * s, '#ffd890', 0.5 * on * fl);
    ctx.globalAlpha = on; ctx.fillStyle = '#ffe9a8';
    ctx.beginPath(); ctx.moveTo(fx - 5 * s, fy); ctx.quadraticCurveTo(fx - 4 * s, fy - 12 * s * fl, fx + Math.sin(t * 7) * 2 * s, fy - 22 * s * fl); ctx.quadraticCurveTo(fx + 5 * s, fy - 10 * s, fx + 5 * s, fy); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}
function chest(ctx, cam, ang) {
  const { X, Y, w, h } = CHEST, [x0, y0, z] = K.proj(cam, X - w / 2, Y, 1), W2 = w * z, H2 = h * z;
  ctx.save(); ctx.globalAlpha = 0.45; ctx.drawImage(K.glowSprite('#000000'), x0 - 20 * z, y0 - 14 * z, W2 + 40 * z, 28 * z); ctx.restore();
  const g = ctx.createLinearGradient(x0, 0, x0 + W2, 0); g.addColorStop(0, '#7a5232'); g.addColorStop(1, '#5a3a22');
  ctx.fillStyle = '#3e2818'; ctx.fillRect(x0 + 8 * z, y0 - 12 * z, 22 * z, 12 * z); ctx.fillRect(x0 + W2 - 30 * z, y0 - 12 * z, 22 * z, 12 * z);
  ctx.fillStyle = g; ctx.fillRect(x0, y0 - H2, W2, H2 - 10 * z);
  ctx.strokeStyle = K.rgba('#2a1a10', 0.45); ctx.lineWidth = Math.max(1, 2 * z);
  for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(x0, y0 - H2 + (k * (H2 - 10 * z)) / 4); ctx.lineTo(x0 + W2, y0 - H2 + (k * (H2 - 10 * z)) / 4); ctx.stroke(); }
  ctx.fillStyle = '#4a4440'; for (const u of [0.18, 0.78]) ctx.fillRect(x0 + W2 * u, y0 - H2, 12 * z, H2 - 10 * z);
  ctx.fillStyle = K.rgba('#ffe0b0', 0.12); ctx.fillRect(x0, y0 - H2, W2, 6 * z);
  const c = Math.cos(ang), sn = Math.sin(ang), oy = 36 * z, yF = y0 - H2, yB = yF - oy;
  ctx.fillStyle = '#1e120a'; ctx.fillRect(x0 + 3 * z, yB, W2 - 6 * z, oy);
  ctx.fillStyle = K.rgba('#8a5a3a', 0.6); ctx.fillRect(x0 + 10 * z, yB + oy * 0.55, W2 * 0.5, oy * 0.3);
  const yL = yB + oy * c - 2.5 * oy * sn, open = yL < yB;
  ctx.fillStyle = open ? '#4e321e' : '#8a6038';
  ctx.beginPath(); ctx.moveTo(x0 - 3 * z, yB); ctx.lineTo(x0 + W2 + 3 * z, yB); ctx.lineTo(x0 + W2 + 3 * z, yL); ctx.lineTo(x0 - 3 * z, yL); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#2a1a10', 0.4); ctx.lineWidth = Math.max(1, 1.5 * z);
  for (let k = 1; k < 3; k++) { const yy = K.lerp(yB, yL, k / 3); ctx.beginPath(); ctx.moveTo(x0, yy); ctx.lineTo(x0 + W2, yy); ctx.stroke(); }
  ctx.fillStyle = '#4a4440'; for (const u of [0.18, 0.78]) ctx.fillRect(x0 + W2 * u, Math.min(yB, yL), 12 * z, Math.abs(yL - yB));
  ctx.fillStyle = '#6a4428'; ctx.fillRect(x0 - 3 * z, yL - (open ? 10 * z : 0), W2 + 6 * z, 10 * z);
  ctx.fillStyle = '#c8a050'; ctx.fillRect(x0 + W2 / 2 - 8 * z, open ? yL - 22 * z : yF - 4 * z, 16 * z, 18 * z);
  // inside the open chest: the tops of the money pouches
  if (open) for (let k = 0; k < 4; k++) { ctx.fillStyle = k % 2 ? '#8a5c36' : '#a06c40'; ctx.beginPath(); ctx.ellipse(x0 + W2 * (0.22 + 0.18 * k), yB + oy * 0.5, 16 * z, 9 * z, 0, Math.PI, 0); ctx.fill(); }
}

// ------------------------------------------------------------------ SET 3: the mosque (palm-frond roof on palm trunks)
const COLS = { back: [-20, 260, 1000, 1280, 1560], front: [80, 1080, 1620], YB: FB + 26, YF: GY + 190 };
const GUARD = { X: 640, Y: GY - 16 };             // the man of the mosque sits in the shade, facing the court (left)
function mosqueSet(ctx, cam, t, P, actors, o = {}) {
  sky(ctx, cam, t, P);
  far(ctx, cam, P);
  const list = [];
  list.push({ Y: FB - 2, f: () => facadeSprite(ctx, cam, A.mwall) });
  for (const [X, h, ph] of [[-1150, 620, 0], [-1900, 680, 1.1], [-700, 560, 2.4]]) list.push({ Y: FB - 30, f: () => palm(ctx, cam, t, X, FB - 40, h, P, ph) });
  ground(ctx, cam, A.court, FB - 4, P.grade, 0);
  // shade under the roof: on the floor and the back wall (soft edge on the court side)
  const roofEdge = K.proj(cam, ROOF.X0, 0, 1)[0];
  const shadeA = 0.42;
  list.push({ Y: FB - 1.5, f: () => shadeBox(ctx, cam, roofEdge, shadeA, P) });
  list.push({ Y: FB - 1.2, f: () => { mat(ctx, cam, FB + 60, FB + 128); mat(ctx, cam, GY - 30, GY + 60); } });
  list.push({ Y: FB + 50, f: () => jar(ctx, cam, 1290, FB + 50, P) });
  for (const X of COLS.back) list.push({ Y: COLS.YB, f: () => trunk(ctx, cam, X, COLS.YB, P, 0.75, o.lift || 0) });
  const out = {};
  for (const p of o.props || []) list.push(p);
  doves(ctx, cam, t, list, -1350, 5, GY + 60);
  for (const a of actors) {
    const sh = K.clamp((a.X - ROOF.X0 + 60) / 160);
    list.push({ Y: a.Y, f: () => {
      const blur = o.dof && !(o.sharp || []).includes(a.who);
      if (blur) soft(ctx, 0.4, (c) => man(c, cam, a, P, { shade: sh })); else man(ctx, cam, a, P, { shade: sh });
      out[a.who] = a; if (a.draw) a.draw(ctx, cam, a);
    } });
  }
  for (const X of COLS.front) list.push({ Y: COLS.YF, f: () => trunk(ctx, cam, X, COLS.YF, P, 1, o.lift || 0) });
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  dapples(ctx, cam, t, P, roofEdge);
  roof(ctx, cam, t, P, !!o.inside, o.lift || 0);
  finish(ctx, cam, t, P);
  for (const f of o.flyAt || []) flyingDoves(ctx, cam, t, f, 7, 640);
  return out;
}
// a long reed mat (hasir) on the floor under the roof, between depths Y0..Y1
function mat(ctx, cam, Y0, Y1) {
  const z = cam.z, [xa, ya] = K.proj(cam, ROOF.X0 + 90, Y0, 1), [xb, yb] = K.proj(cam, 1800, Y1, 1);
  if (xa > W) return;
  ctx.save(); ctx.globalAlpha = 0.85;
  ctx.fillStyle = '#9a7a46'; ctx.fillRect(xa, ya, xb - xa, yb - ya);
  ctx.strokeStyle = K.rgba('#6a4e2a', 0.45); ctx.lineWidth = Math.max(1, 1.4 * z);
  for (let k = 1; k < 7; k++) { const yy = K.lerp(ya, yb, k / 7); ctx.beginPath(); ctx.moveTo(xa, yy); ctx.lineTo(xb, yy); ctx.stroke(); }
  ctx.strokeStyle = K.rgba('#5a3a20', 0.6); ctx.lineWidth = Math.max(1, 3 * z); ctx.strokeRect(xa + 3 * z, ya + 2 * z, xb - xa - 6 * z, yb - ya - 4 * z);
  ctx.restore();
}
// a big clay water jar on a wooden stand, by the back wall
function jar(ctx, cam, X, Y, P) {
  const [x, y, z] = K.proj(cam, X, Y, 1), r = 46 * z;
  if (x < -100 || x > W + 100) return;
  ctx.save(); ctx.globalAlpha = 0.4; ctx.drawImage(K.glowSprite('#000000'), x - r * 1.4, y - r * 0.2, r * 2.8, r * 0.4); ctx.restore();
  ctx.strokeStyle = '#4a3220'; ctx.lineWidth = 6 * z; ctx.beginPath(); ctx.moveTo(x - r * 0.8, y); ctx.lineTo(x - r * 0.5, y - r * 1.1); ctx.moveTo(x + r * 0.8, y); ctx.lineTo(x + r * 0.5, y - r * 1.1); ctx.stroke();
  const g = ctx.createLinearGradient(x - r, 0, x + r, 0); g.addColorStop(0, '#8a5a38'); g.addColorStop(0.4, '#b27a4e'); g.addColorStop(1, '#6a4028');
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y - r * 1.7, r, r * 1.05, 0, 0, K.TAU); ctx.fill();
  ctx.fillRect(x - r * 0.36, y - r * 2.95, r * 0.72, r * 0.4);
  ctx.fillStyle = '#5a3a24'; ctx.beginPath(); ctx.ellipse(x, y - r * 2.95, r * 0.42, r * 0.1, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.rgba('#3a2010', 0.5); ctx.beginPath(); ctx.ellipse(x - r * 0.2, y - r * 0.9, r * 0.5, r * 0.12, 0, 0, K.TAU); ctx.fill();
}
function shadeBox(ctx, cam, x0, a, P) {
  const yTop = K.proj(cam, 0, FB, 1)[1] - (ROOF.H + 30) * cam.z;
  const g = ctx.createLinearGradient(x0 - 50 * cam.z, 0, x0 + 90 * cam.z, 0);
  g.addColorStop(0, 'rgba(40,24,12,0)'); g.addColorStop(1, `rgba(40,24,12,${a})`);
  ctx.save(); ctx.fillStyle = g; ctx.fillRect(x0 - 50 * cam.z, yTop, W - x0 + 60 * cam.z + 4000, H - yTop); ctx.restore();
}
// a palm-trunk column from the ground (depth Y) up into the roof
function trunk(ctx, cam, X, Y, P, k = 1, lift = 0) {
  const [x, y, z] = K.proj(cam, X, Y, 1), top = K.proj(cam, 0, GY, 1)[1] - (ROOF.H + 60 + lift) * cam.z;
  const w = 30 * z * (0.8 + 0.2 * k);
  if (x < -w * 2 || x > W + w * 2) return;
  const g = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0);
  const lit = X < ROOF.X0 + 40 ? 1 : 0.4;
  g.addColorStop(0, K.shade('#6a4a30', -0.25)); g.addColorStop(0.35 + 0.3 * (P.dir > 0 ? 1 : 0), K.shade('#8a6442', 0.06 * lit)); g.addColorStop(1, K.shade('#5a3e28', -0.2));
  ctx.fillStyle = g; ctx.fillRect(x - w / 2, top, w, y - top);
  ctx.strokeStyle = K.rgba('#2a1a10', 0.35); ctx.lineWidth = Math.max(1, 2.2 * z);
  for (let yy = y - 14 * z; yy > top; yy -= 22 * z) { ctx.beginPath(); ctx.moveTo(x - w / 2, yy); ctx.lineTo(x + w / 2, yy - 6 * z); ctx.stroke(); }
  ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), x - w * 1.4, y - 8 * z, w * 2.8, 16 * z); ctx.restore();
}
// the roof of palm fronds over beams: a dark band with a hanging fringe; light shows through its gaps
function roof(ctx, cam, t, P, inside = false, lift = 0) {
  const z = cam.z, x0 = K.proj(cam, ROOF.X0, 0, 1)[0] - 30 * z, yb = K.proj(cam, 0, GY, 1)[1] - (ROOF.H + lift) * z, yt = yb - ROOF.T * z;
  if (x0 > W) return;
  ctx.save();
  if (inside) {
    // seen from under it: the underside fills the top of the frame (beams across, fronds, specks of sky)
    const ug = ctx.createLinearGradient(0, 0, 0, yt); ug.addColorStop(0, '#24170e'); ug.addColorStop(1, '#3a2716');
    ctx.fillStyle = ug; ctx.fillRect(x0, -10, W - x0 + 10, yt + 12);
    for (let k = 0; k < 5; k++) { const y = yt - (k + 0.6) * 90 * z * (1 + k * 0.25); if (y < -40) break; ctx.fillStyle = K.rgba('#5e4228', 0.35); ctx.fillRect(x0, y - 7 * z, W - x0 + 10, 14 * z); ctx.fillStyle = K.rgba('#000000', 0.18); ctx.fillRect(x0, y + 6 * z, W - x0 + 10, 3 * z); }
  } else {
    ctx.fillStyle = '#8a7048'; ctx.fillRect(x0, yt - 22 * z, W - x0 + 10, 24 * z);
  }
  // beams (palm trunks laid across), seen end-on as a row of round ends along the front
  const bg = ctx.createLinearGradient(0, yt, 0, yb); bg.addColorStop(0, '#5a3e26'); bg.addColorStop(1, '#2e1e12');
  ctx.fillStyle = bg; ctx.fillRect(x0, yt, W - x0 + 10, yb - yt);
  for (let X = ROOF.X0; ; X += 70) {
    const x = K.proj(cam, X, 0, 1)[0]; if (x > W + 40) break;
    ctx.fillStyle = '#7a5434'; ctx.beginPath(); ctx.ellipse(x, yt + 30 * z, 15 * z, 15 * z, 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = K.rgba('#2a1a10', 0.45); ctx.beginPath(); ctx.ellipse(x + 3 * z, yt + 33 * z, 8 * z, 8 * z, 0, 0, K.TAU); ctx.fill();
  }
  // fronds hanging from the edge (a jagged fringe that stirs a little)
  ctx.fillStyle = '#5a4a2a';
  ctx.beginPath(); ctx.moveTo(x0, yb - 30 * z);
  for (let X = ROOF.X0 - 40, i = 0; ; X += 14, i++) {
    const x = K.proj(cam, X, 0, 1)[0]; if (x > W + 30) { ctx.lineTo(x, yb - 30 * z); break; }
    const L = (18 + 26 * K.rnd(i, 5)) * z, sw = Math.sin(t * 1.3 + i * 0.7) * 3 * z;
    ctx.lineTo(x + sw, yb + L); ctx.lineTo(x + 7 * z, yb - 4 * z);
  }
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.rgba('#ffe4b0', 0.16); ctx.fillRect(x0, yt, W - x0 + 10, 4 * z);
  // tiny gaps of sky light in the fronds
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 40; i++) {
    const X = ROOF.X0 + 40 + K.rnd(i, 61) * 1700, x = K.proj(cam, X, 0, 1)[0]; if (x < x0 || x > W) continue;
    const y = inside ? K.lerp(Math.max(-10, yt - 900 * z), yt, K.rnd(i, 62)) : K.lerp(yt - 18 * z, yb - 8 * z, K.rnd(i, 62)), r = (2 + 4 * K.rnd(i, 63)) * z;
    ctx.fillStyle = K.rgba('#fff0c8', 0.25 + 0.2 * Math.sin(t * 0.7 + i)); ctx.beginPath(); ctx.ellipse(x, y, r * 1.8, r, 0, 0, K.TAU); ctx.fill();
  }
  ctx.restore();
}
// sun dapples on the floor in the shade and soft shafts through the dusty air
function dapples(ctx, cam, t, P, roofEdge) {
  const z = cam.z, slope = P.dir > 0 ? -0.35 : 0.35;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 16; i++) {
    const X = ROOF.X0 + 120 + K.rnd(i, 71) * 1600 + 20 * Math.sin(t * 0.2 + i), Y = FB + 40 + K.rnd(i, 72) * 360;
    const [x, y] = K.proj(cam, X, Y, 1); if (x < roofEdge + 30 * z || x > W + 100) continue;
    const r = (16 + 22 * K.rnd(i, 73)) * z, a = 0.16 + 0.08 * Math.sin(t * 0.9 + i * 1.7);
    ctx.globalAlpha = Math.min(1, a * 3); ctx.drawImage(K.glowSprite('#ffe2a8'), x - r * 1.6, y - r * 0.45, r * 3.2, r * 0.9); ctx.globalAlpha = 1;
    if (i % 3 === 0) {
      const yt = K.proj(cam, 0, GY, 1)[1] - ROOF.H * z, sx = x + slope * (y - yt);
      const g = ctx.createLinearGradient(0, yt, 0, y); g.addColorStop(0, `rgba(255,232,180,${0.1 * a / 0.2})`); g.addColorStop(1, 'rgba(255,232,180,0.0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(sx - r * 0.4, yt); ctx.lineTo(sx + r * 0.4, yt); ctx.lineTo(x + r, y); ctx.lineTo(x - r, y); ctx.closePath(); ctx.fill();
    }
  }
  ctx.restore();
}

// ------------------------------------------------------------------ side-view props: the cloth bundle, the cloth spread on the mat
function bundleSide(ctx, x, y, s, rot = 0) {
  const w = 0.2 * s, h = 0.13 * s;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = CLOTH; ctx.beginPath(); ctx.moveTo(-w * 0.5, 0);
  ctx.bezierCurveTo(-w * 0.64, -h * 0.7, -w * 0.26, -h * 1.02, 0, -h * 0.9); ctx.bezierCurveTo(w * 0.26, -h * 1.02, w * 0.64, -h * 0.7, w * 0.5, 0);
  ctx.quadraticCurveTo(0, h * 0.1, -w * 0.5, 0); ctx.closePath(); ctx.fill();
  const g = ctx.createLinearGradient(-w * 0.5, 0, w * 0.5, 0); g.addColorStop(0, 'rgba(255,240,210,0.25)'); g.addColorStop(0.5, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(60,36,18,0.35)');
  ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = CLOTHB; ctx.lineWidth = Math.max(1, 0.012 * s);
  ctx.beginPath(); ctx.moveTo(-w * 0.47, -h * 0.14); ctx.quadraticCurveTo(0, -h * 0.02, w * 0.47, -h * 0.14); ctx.stroke();
  ctx.strokeStyle = K.rgba('#7a5a3a', 0.5); ctx.lineWidth = Math.max(1, 0.006 * s);
  for (const u of [-0.32, 0.0, 0.3]) { ctx.beginPath(); ctx.moveTo(u * w, -h * 0.12); ctx.quadraticCurveTo(u * w * 0.6, -h * 0.6, 0, -h * 0.9); ctx.stroke(); }
  ctx.fillStyle = K.shade(CLOTH, -0.12); ctx.beginPath(); ctx.ellipse(0, -h * 0.95, w * 0.11, h * 0.12, 0, 0, K.TAU); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-w * 0.05, -h * 1.0); ctx.lineTo(-w * 0.2, -h * 1.22); ctx.lineTo(-w * 0.12, -h * 0.9); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(w * 0.05, -h * 1.0); ctx.lineTo(w * 0.22, -h * 1.18); ctx.lineTo(w * 0.12, -h * 0.9); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// the cloth spread on the mat in front of him, with the pouches still on it (keep: which of the five; open: the opened one)
const SIDEP = [0.08, 0.22, 0.37, 0.15, 0.3], PS2 = 1.5;    // side-view pouches: drawn 1.5x (a full money bag, the size of a hand)
function clothSide(ctx, cam, X, Y, keep, t, bundle = false) {
  const [x0, y0, z] = K.proj(cam, X, Y, 1), s = MH * z, w = 0.52 * s, d = 0.034 * s;
  if (x0 > W + 60 || x0 + w < -60) return;
  ctx.save(); ctx.globalAlpha = 0.32; ctx.drawImage(K.glowSprite('#000000'), x0 - 0.05 * s, y0 - d * 1.6, w + 0.1 * s, d * 3.2); ctx.restore();
  if (bundle) { bundleSide(ctx, x0 + 0.2 * s, y0 + d * 0.2, s); return; }
  ctx.fillStyle = CLOTH; ctx.beginPath(); ctx.moveTo(x0 + 0.04 * s, y0 - d); ctx.lineTo(x0 + w + 0.04 * s, y0 - d); ctx.lineTo(x0 + w, y0 + d * 0.5); ctx.lineTo(x0, y0 + d * 0.5); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = CLOTHB; ctx.lineWidth = Math.max(1, 0.007 * s); ctx.stroke();
  ctx.fillStyle = K.rgba('#ffffff', 0.12); ctx.fillRect(x0 + 0.05 * s, y0 - d * 0.9, w * 0.9, d * 0.3);
  const order = [1, 4, 0, 2, 3];                       // far ones first
  for (const k of order) {
    if (!keep.includes(k)) continue;
    const far = k === 1 || k === 4 || k === 0 ? 1 : 0;
    pouch(ctx, x0 + SIDEP[k] * s + 0.05 * s, y0 - 0.066 * s - far * 0.016 * s, s * PS2, { open: k === 2 ? 1 : 0, glint: k === 2 ? 0.7 : 0, t });
  }
}

// ------------------------------------------------------------------ inserts seen from above (his hands, the cloth, the pouches)
// a top camera {x, y, z, r}: the frame centre looks at world (x, y); everything is drawn in world px under that transform
function withTop(ctx, c, fn) { ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(c.r || 0); ctx.scale(c.z, c.z); ctx.translate(-c.x, -c.y); fn(ctx); ctx.restore(); }
function paintMatTop() {
  const w = 1800, h = 2600, [c, x] = K.mk(w, h);
  x.fillStyle = '#b8955e'; x.fillRect(0, 0, w, h);
  for (let r = 0; r < h / 11; r++) {
    const y = r * 11;
    x.fillStyle = K.shade('#b8955e', (K.rnd(r, 501) - 0.5) * 0.16); x.fillRect(0, y + 1, w, 9);
    x.fillStyle = K.rgba('#5a3e20', 0.3); x.fillRect(0, y, w, 1.6);
    x.fillStyle = K.rgba('#fff0c8', 0.12); x.fillRect(0, y + 2.5, w, 1.6);
  }
  for (let u = 40; u < w; u += 130) {
    x.fillStyle = K.rgba('#4a321a', 0.38); x.fillRect(u, 0, 5, h);
    for (let y = 0; y < h; y += 22) { x.fillStyle = K.rgba('#3a2410', 0.3); x.fillRect(u - 3, y, 11, 3); }
  }
  for (let i = 0; i < 520; i++) K.dab(x, K.rnd(i, 502) * w, K.rnd(i, 503) * h, 40 + K.rnd(i, 504) * 120, 6 + K.rnd(i, 505) * 14, 0, K.shade('#b8955e', (K.rnd(i, 506) - 0.5) * 0.22), 0.22, i + 5000, 3);
  return c;
}
function coinTop(ctx, x, y, r, sh) {
  const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r);
  g.addColorStop(0, GOLDL); g.addColorStop(0.5, GOLD); g.addColorStop(1, GOLDD);
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.rgba(GOLDD, 0.8); ctx.lineWidth = r * 0.12; ctx.beginPath(); ctx.arc(x, y, r * 0.68, 0, K.TAU); ctx.stroke();
  if (sh > 0.6) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = Math.min(1, (sh - 0.6) * 2.2); ctx.fillStyle = '#fff6d0'; ctx.beginPath(); ctx.arc(x - r * 0.3, y - r * 0.3, r * 0.32, 0, K.TAU); ctx.fill(); ctx.restore(); }
}
// a leather money pouch from above (r: radius): the tied neck, or (open) its mouth full of gold
function pouchTop(ctx, x, y, r, { open = 0, glint = 0, t = 0, rot = 0, lift = 0 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.globalAlpha = 0.5 - 0.18 * lift; ctx.drawImage(K.glowSprite('#1a0e06'), -r * 1.2 + r * (0.2 + 0.55 * lift), -r * 1.1 + r * (0.25 + 0.55 * lift), r * 2.5, r * 2.3); ctx.globalAlpha = 1;
  const k = 1 + 0.1 * lift; ctx.scale(k, k);
  const g = ctx.createRadialGradient(-r * 0.35, -r * 0.4, r * 0.1, 0, 0, r * 1.05);
  g.addColorStop(0, '#bd8e5a'); g.addColorStop(0.55, '#8a5e38'); g.addColorStop(1, '#4e321c');
  ctx.fillStyle = g; ctx.beginPath();
  for (let i = 0; i <= 20; i++) { const a = (i / 20) * K.TAU, q = r * (0.94 + 0.07 * Math.sin(a * 3 + 1.3) + 0.04 * Math.sin(a * 5)); i ? ctx.lineTo(Math.cos(a) * q, Math.sin(a) * q) : ctx.moveTo(Math.cos(a) * q, Math.sin(a) * q); }
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#3a2414', 0.45); ctx.lineWidth = r * 0.05; ctx.lineCap = 'round';
  for (let i = 0; i < 7; i++) { const a = (i / 7) * K.TAU + 0.3; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * 0.34, Math.sin(a) * r * 0.34); ctx.quadraticCurveTo(Math.cos(a + 0.2) * r * 0.6, Math.sin(a + 0.2) * r * 0.6, Math.cos(a + 0.1) * r * 0.84, Math.sin(a + 0.1) * r * 0.84); ctx.stroke(); }
  if (open > 0.02) {
    const mr = r * (0.3 + 0.3 * open);
    ctx.fillStyle = '#24160c'; ctx.beginPath(); ctx.ellipse(0, -r * 0.04, mr, mr * 0.88, 0, 0, K.TAU); ctx.fill();
    for (let i = 0; i < 9; i++) { const a = i * 2.4, d = mr * 0.58 * Math.sqrt((i + 0.5) / 9); coinTop(ctx, Math.cos(a) * d, -r * 0.04 + Math.sin(a) * d * 0.88, mr * 0.33 * open, 0.4 + 0.6 * Math.max(0, Math.sin(t * 4.2 + i * 1.7))); }
    ctx.strokeStyle = '#3e2614'; ctx.lineWidth = r * 0.08; ctx.beginPath(); ctx.ellipse(0, -r * 0.04, mr, mr * 0.88, 0, 0, K.TAU); ctx.stroke();
    if (glint > 0) sparkle(ctx, mr * 0.25, -r * 0.22, r * 0.8, glint * (0.6 + 0.4 * Math.sin(t * 8)));
  } else {
    ctx.fillStyle = '#6e4a2c'; ctx.beginPath(); ctx.arc(0, -r * 0.04, r * 0.27, 0, K.TAU); ctx.fill();
    ctx.fillStyle = K.rgba('#ffe6c0', 0.25); ctx.beginPath(); ctx.arc(-r * 0.08, -r * 0.12, r * 0.11, 0, K.TAU); ctx.fill();
    ctx.strokeStyle = '#2e1c0e'; ctx.lineWidth = r * 0.07; ctx.beginPath(); ctx.arc(0, -r * 0.04, r * 0.31, 0, K.TAU); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(r * 0.22, r * 0.17); ctx.quadraticCurveTo(r * 0.52, r * 0.32, r * 0.44, r * 0.64); ctx.stroke();
  }
  ctx.fillStyle = K.rgba('#fff0d8', 0.18); ctx.beginPath(); ctx.ellipse(-r * 0.45, -r * 0.5, r * 0.22, r * 0.12, -0.6, 0, K.TAU); ctx.fill();
  ctx.restore();
}
// the cloth from above: g = 0 spread; 0..0.5 the four corners fold in to the middle; 0.5..1 tied into a round bundle.
// under(ctx) draws what lies on the cloth (in the cloth's own frame); drop 0..1 lifts it (it falls onto the mat)
function clothTop(ctx, x, y, s, { g = 0, rot = 0, drop = 0 } = {}, under = null) {
  const h = s / 2, f = K.clamp(g * 2), b = K.clamp(g * 2 - 1), sc = (1 - 0.3 * b) * (1 + 0.14 * drop);
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.globalAlpha = 0.42 * (1 - 0.4 * drop); const so = s * (0.03 + 0.12 * drop), ss = s * sc * (b > 0 ? 0.85 : 1.08);
  ctx.drawImage(K.glowSprite('#1a0e06'), -ss / 2 + so, -ss / 2 + so * 1.2, ss, ss); ctx.globalAlpha = 1;
  ctx.scale(sc, sc);
  if (b <= 0) {
    // the spread cloth with its corners cut by the fold lines
    const C = [[-1, -1], [1, -1], [1, 1], [-1, 1]], poly = [];
    for (const [sx, sy] of C) {
      const p1 = [sx * h, sy * (h - h * f)], p2 = [sx * (h - h * f), sy * h];
      if (sx * sy > 0) poly.push(p1, p2); else poly.push(p2, p1);
    }
    const path = () => { ctx.beginPath(); poly.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
    path(); ctx.fillStyle = CLOTH; ctx.fill();
    ctx.save(); path(); ctx.clip();
    ctx.strokeStyle = CLOTHB; ctx.lineWidth = s * 0.03; ctx.strokeRect(-h + s * 0.045, -h + s * 0.045, s - s * 0.09, s - s * 0.09);
    ctx.strokeStyle = K.rgba(CLOTHB, 0.6); ctx.lineWidth = s * 0.008; ctx.strokeRect(-h + s * 0.085, -h + s * 0.085, s - s * 0.17, s - s * 0.17);
    ctx.strokeStyle = K.rgba('#8a7050', 0.22); ctx.lineWidth = s * 0.006;
    for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.moveTo(-h + K.rnd(k, 91) * s, -h); ctx.quadraticCurveTo(K.rnd(k, 92) * s - h, 0, -h + K.rnd(k, 93) * s, h); ctx.stroke(); }
    ctx.restore();
    if (under) under(ctx);
    // the folded corners (their underside, slightly darker), their hem towards the middle
    for (const [sx, sy] of C) {
      if (f <= 0.001) break;
      const p1 = [sx * h, sy * (h - h * f)], p2 = [sx * (h - h * f), sy * h], tip = [sx * h * (1 - f), sy * h * (1 - f)];
      ctx.fillStyle = K.shade(CLOTH, -0.07); ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(tip[0], tip[1]); ctx.lineTo(p2[0], p2[1]); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = CLOTHB; ctx.lineWidth = s * 0.026; ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(tip[0], tip[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke();
      ctx.strokeStyle = K.rgba('#5a3e20', 0.3); ctx.lineWidth = s * 0.006; ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke();
    }
  } else {
    // the bundle: the folded square puffs up into a round knotted bundle
    const R = h * K.lerp(0.72, 0.62, b), bul = 0.25 + 0.3 * b;
    const V = [[0, -R], [R, 0], [0, R], [-R, 0]];
    ctx.fillStyle = CLOTH; ctx.beginPath(); ctx.moveTo(V[0][0], V[0][1]);
    for (let k = 0; k < 4; k++) { const p = V[k], q = V[(k + 1) % 4], m = [(p[0] + q[0]) / 2 * (1 + bul), (p[1] + q[1]) / 2 * (1 + bul)]; ctx.quadraticCurveTo(m[0], m[1], q[0], q[1]); }
    ctx.closePath(); ctx.fill();
    const rg = ctx.createRadialGradient(-R * 0.3, -R * 0.35, R * 0.1, 0, 0, R * 1.2); rg.addColorStop(0, 'rgba(255,246,224,0.35)'); rg.addColorStop(1, 'rgba(70,44,22,0.35)');
    ctx.fillStyle = rg; ctx.fill();
    ctx.strokeStyle = CLOTHB; ctx.lineWidth = s * 0.024;
    for (const p of V) { ctx.beginPath(); ctx.moveTo(p[0] * 0.95, p[1] * 0.95); ctx.quadraticCurveTo(p[0] * 0.4 + p[1] * 0.12, p[1] * 0.4 - p[0] * 0.12, 0, 0); ctx.stroke(); }
    // the knot
    const kr = s * 0.07 * (0.4 + 0.6 * b);
    ctx.fillStyle = K.shade(CLOTH, -0.1); ctx.beginPath(); ctx.arc(0, 0, kr, 0, K.TAU); ctx.fill();
    for (const a of [-0.8, 0.9]) { ctx.beginPath(); ctx.moveTo(Math.cos(a) * kr * 0.6, Math.sin(a) * kr * 0.6); ctx.lineTo(Math.cos(a - 0.35) * kr * 2.4, Math.sin(a - 0.35) * kr * 2.4); ctx.lineTo(Math.cos(a + 0.35) * kr * 2.2, Math.sin(a + 0.35) * kr * 2.2); ctx.closePath(); ctx.fill(); }
    ctx.strokeStyle = CLOTHB; ctx.lineWidth = s * 0.012; ctx.beginPath(); ctx.arc(0, 0, kr * 0.8, 0, K.TAU); ctx.stroke();
  }
  ctx.restore();
}
// a forearm and hand from above: the wrist at (x, y), the fingers along ang; the sleeve runs back out of the frame.
// side: the thumb's side (-1 up, +1 down); grip 0 flat .. 1 closed round something
function handTop(ctx, x, y, ang, s, { grip = 0, side = 1, look = LK.K } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  ctx.globalAlpha = 0.34; ctx.drawImage(K.glowSprite('#1a0e06'), -s * 3.8 + s * 0.3, -s * 0.62 + s * 0.34, s * 4.9, s * 1.24); ctx.globalAlpha = 1;
  const sl = look.robe;
  const sg = ctx.createLinearGradient(0, -s * 0.46, 0, s * 0.46); sg.addColorStop(0, K.shade(sl, 0.14)); sg.addColorStop(0.55, sl); sg.addColorStop(1, K.shade(sl, -0.3));
  ctx.fillStyle = sg; ctx.beginPath(); ctx.moveTo(-s * 0.16, -s * 0.31); ctx.lineTo(-s * 4.4, -s * 0.47); ctx.lineTo(-s * 4.4, s * 0.47); ctx.lineTo(-s * 0.16, s * 0.31); ctx.quadraticCurveTo(-s * 0.08, 0, -s * 0.16, -s * 0.31); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#1a1420', 0.25); ctx.lineWidth = s * 0.03;
  for (const u of [-1.4, -2.6]) { ctx.beginPath(); ctx.moveTo(s * u, -s * 0.36); ctx.quadraticCurveTo(s * (u - 0.2), 0, s * (u - 0.05), s * 0.38); ctx.stroke(); }
  ctx.fillStyle = K.shade(sl, 0.22); ctx.fillRect(-s * 0.34, -s * 0.33, s * 0.12, s * 0.66);
  // the hand
  const sk = look.skin, skD = K.shade(sk, -0.2);
  ctx.fillStyle = K.shade(sk, -0.1); ctx.fillRect(-s * 0.2, -s * 0.2, s * 0.24, s * 0.4);
  const L = s * 0.4 * (1 - 0.55 * grip);
  ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    const oy = (-0.17 + i * 0.113) * s, len = L * (i === 0 || i === 3 ? 0.86 : 1) * (i === 3 ? 0.9 : 1);
    ctx.strokeStyle = skD; ctx.lineWidth = s * 0.125; ctx.beginPath(); ctx.moveTo(s * 0.36, oy); ctx.lineTo(s * 0.36 + len, oy * (1 - 0.3 * grip)); ctx.stroke();
    ctx.strokeStyle = sk; ctx.lineWidth = s * 0.1; ctx.beginPath(); ctx.moveTo(s * 0.36, oy); ctx.lineTo(s * 0.36 + len, oy * (1 - 0.3 * grip)); ctx.stroke();
  }
  ctx.fillStyle = sk; ctx.beginPath(); ctx.roundRect(0, -s * 0.24, s * 0.48, s * 0.48, s * 0.17); ctx.fill();
  ctx.strokeStyle = K.rgba('#5a3a26', 0.35); ctx.lineWidth = s * 0.02;
  for (let i = 0; i < 3; i++) { const oy = (-0.115 + i * 0.113) * s; ctx.beginPath(); ctx.moveTo(s * 0.4, oy); ctx.lineTo(s * 0.46, oy); ctx.stroke(); }
  // thumb
  const ta = side * (0.75 - 0.35 * grip);
  ctx.strokeStyle = skD; ctx.lineWidth = s * 0.14; ctx.beginPath(); ctx.moveTo(s * 0.12, side * s * 0.16); ctx.lineTo(s * 0.12 + Math.cos(ta) * s * 0.3, side * s * 0.16 + Math.sin(ta) * s * 0.3); ctx.stroke();
  ctx.strokeStyle = sk; ctx.lineWidth = s * 0.11; ctx.beginPath(); ctx.moveTo(s * 0.12, side * s * 0.16); ctx.lineTo(s * 0.12 + Math.cos(ta) * s * 0.3, side * s * 0.16 + Math.sin(ta) * s * 0.3); ctx.stroke();
  ctx.fillStyle = K.rgba('#fff0e0', 0.16); ctx.beginPath(); ctx.ellipse(s * 0.22, -side * s * 0.1, s * 0.16, s * 0.07, 0, 0, K.TAU); ctx.fill();
  ctx.restore();
}
// the open chest from above: plank walls, iron bands, the dark inside; its lid stands up along the far edge
function chestTop(ctx, x, y, w, h) {
  ctx.save(); ctx.globalAlpha = 0.5; ctx.drawImage(K.glowSprite('#000000'), x - w * 0.62 + 20, y - h * 0.62 + 26, w * 1.24, h * 1.3); ctx.restore();
  ctx.fillStyle = '#4e321e'; ctx.fillRect(x - w / 2 - 8, y - h / 2 - 54, w + 16, 46);
  ctx.fillStyle = K.rgba('#ffe0b0', 0.2); ctx.fillRect(x - w / 2 - 8, y - h / 2 - 54, w + 16, 6);
  const g = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0); g.addColorStop(0, '#8a603a'); g.addColorStop(1, '#5e3e24');
  ctx.fillStyle = g; ctx.fillRect(x - w / 2, y - h / 2, w, h);
  const t0 = w * 0.08;
  const ig = ctx.createLinearGradient(0, y - h / 2, 0, y + h / 2); ig.addColorStop(0, '#120a06'); ig.addColorStop(1, '#2a1a0e');
  ctx.fillStyle = ig; ctx.fillRect(x - w / 2 + t0, y - h / 2 + t0, w - 2 * t0, h - 2 * t0);
  ctx.fillStyle = '#4a4440';
  for (const u of [0.2, 0.8]) { ctx.fillRect(x - w / 2 + w * u - 8, y - h / 2, 16, t0); ctx.fillRect(x - w / 2 + w * u - 8, y + h / 2 - t0, 16, t0); }
  ctx.strokeStyle = K.rgba('#2a1a10', 0.5); ctx.lineWidth = 2;
  for (let k = 1; k < 3; k++) { ctx.beginPath(); ctx.moveTo(x - w / 2 + 4, y - h / 2 + (k * t0) / 3); ctx.lineTo(x + w / 2 - 4, y - h / 2 + (k * t0) / 3); ctx.stroke(); }
  ctx.fillStyle = '#c8a050'; ctx.fillRect(x - 18, y + h / 2 - t0 - 4, 36, t0 + 10);
}
function track(t, ks) {
  if (t <= ks[0][0]) return ks[0].slice(1);
  for (let i = 1; i < ks.length; i++) if (t <= ks[i][0]) {
    const a = ks[i - 1], b = ks[i], u = K.ease.inOutSine(K.clamp((t - a[0]) / Math.max(1e-6, b[0] - a[0])));
    return a.slice(1).map((v, j) => K.lerp(v, b[j + 1], u));
  }
  return ks[ks.length - 1].slice(1);
}
// palm targets -> wrist keys: [t, palmX, palmY, grip] seen from the shoulder (sh) -> [t, wristX, wristY, ang, grip]
const HS = 128;
function reach(seq, sh) { return seq.map(([t, x, y, g]) => { const a = Math.atan2(y - sh[1], x - sh[0]); return [t, x - Math.cos(a) * 0.36 * HS, y - Math.sin(a) * 0.36 * HS, a, g]; }); }
const palmOf = (h) => [h[0] + Math.cos(h[2]) * 0.36 * HS, h[1] + Math.sin(h[2]) * 0.36 * HS];
function drawHands(ctx, hn, hf) { handTop(ctx, hf[0], hf[1], hf[2], HS, { grip: hf[3], side: 1 }); handTop(ctx, hn[0], hn[1], hn[2], HS, { grip: hn[3], side: -1 }); }
const PR = 62;                                                  // pouch radius in the inserts
const REL5 = [[-125, -105], [35, -125], [165, -35], [-75, 95], [100, 105]];
// the floor of an insert: the reed mat; room: the window light falls across it; mosque: the dappled shade of the roof
function topFloor(ctx, c, t, kind) {
  withTop(ctx, c, (x) => {
    x.drawImage(A.matTop, 0, 0);
    if (kind === 'room') { x.fillStyle = '#8a6a48'; x.fillRect(-200, -200, 520, 3000); x.fillStyle = '#8a3a2a'; x.fillRect(320, -200, 22, 3000); x.fillStyle = K.rgba('#2a1a10', 0.3); x.fillRect(342, -200, 8, 3000); }
  });
  if (kind === 'room') {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createLinearGradient(1080, 300, 200, 1700); g.addColorStop(0, 'rgba(255,226,170,0.0)'); g.addColorStop(0.3, 'rgba(255,226,170,0.16)'); g.addColorStop(0.7, 'rgba(255,214,150,0.12)'); g.addColorStop(1, 'rgba(255,214,150,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(760, 0); ctx.lineTo(1080, 0); ctx.lineTo(1080, 300); ctx.lineTo(420, 1920); ctx.lineTo(60, 1920); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(150,120,96,0.35)'; ctx.fillRect(0, 0, W, H); ctx.restore();
  } else {
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(176,146,118,0.5)'; ctx.fillRect(0, 0, W, H); ctx.restore();
  }
}
function topDapples(ctx, c, t) {
  withTop(ctx, c, (x) => {
    x.save(); x.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 16; i++) {
      const X = 300 + K.rnd(i, 171) * 1300 + 26 * Math.sin(t * 0.22 + i), Y = 400 + K.rnd(i, 172) * 1800 + 18 * Math.cos(t * 0.17 + i * 2), r = 40 + 50 * K.rnd(i, 173);
      x.globalAlpha = 0.22 + 0.1 * Math.sin(t * 0.8 + i * 1.7); x.drawImage(K.glowSprite('#ffe2a8'), X - r, Y - r * 0.7, r * 2, r * 1.4);
    }
    x.restore();
  });
}
function topFinish(ctx, t, warm = '#ffe9cc') {
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = 0.12; ctx.fillStyle = warm; ctx.fillRect(0, 0, W, H); ctx.restore();
  K.motes(ctx, t, { n: 26, y0: 200, y1: 1800, col: '#fff0c8', a: 0.3, r: [1.2, 3], rise: 5, seed: 57 });
}

// ------------------------------------------------------------------ the actors
const walk = (a, dist, lean = 0.05) => { a.pose = K.walkPose(dist / MH, { lean }); return a; };
const HOLDB = [[0.1, -0.56], [0.14, -0.58]];                // both hands round the bundle at his chest (standing)
const HOLDK = [[0.13, -0.33], [0.17, -0.35]];               // the same, kneeling (his chest is lower)
const drawBundle = (ctx, cam, a) => { const h = handScr(a, 1); bundleSide(ctx, h[0] + a.facing * a.s * 0.01, h[1] + a.s * 0.07, a.s); };
// 1: Ka'b walks alone along the lane (right to left); the two men come the other way and pass behind him without turning
function kaabS1(t) {
  const a = { who: 'K', X: 0, Y: GY + 12, facing: -1, look: LK.K, sc: 1 };
  const X0 = 700, v = 92, ts = 3.3;
  if (t < ts) { a.X = X0 - (t - 1.0) * v; walk(a, (t - 1.0) * v, 0.07); a.pose.headTilt = 0.12; return a; }
  a.X = X0 - (ts - 1.0) * v;
  a.facing = turn(t, 3.8, -1, 1, 0.35);
  const half = pulse(t, 4.0, 4.35, 4.8, 5.2), low = io(t, 4.9, 5.5);
  a.pose = K.standPose({ hands: [REST[0], mixP(REST[1], [0.16, -0.66], half)], headTilt: 0.06 - 0.04 * half + 0.17 * low + breathe(t) });
  return a;
}
function passer(t, who, X0, Y, ph) {
  const a = { who, X: X0 + (t - 1.0) * 148, Y, facing: 1, look: LK[who], sc: Y < GY ? 0.96 : 1 };
  walk(a, (t - 1.0) * 148 + ph * MH, 0.05); a.pose.headTilt = -0.02;
  return a;
}
// 2: his room, the days and nights going by: he sits alone, his head low
const hourAt = (t) => 9 + 48 * K.ease.inOutSine(K.prog(t, 6.1, 10.7));
function kaabLapse(t) {
  const a = { who: 'K', X: -215, Y: GY + 8, facing: 1, look: LK.K, sc: 1 };
  const hr = hourAt(t), h = ((hr % 24) + 24) % 24, night = 1 - K.sstep(5.2, 6.8, h) * (1 - K.sstep(17.4, 19.0, h));
  a.pose = K.sitPose({ lean: 0.1 + 0.08 * night + 0.03 * Math.sin(hr * 0.9), hands: [[0.17, -0.17], mixP([0.19, -0.16], [0.13, -0.27], night)], headTilt: 0.27 + 0.08 * night + 0.04 * Math.sin(hr * 1.3) + breathe(t) });
  return a;
}
// 3: a morning: the two men come quickly to his door; he steps out; a hand on his shoulder; his hand on his chest
function kaabDoor(t) {
  const a = { who: 'K', X: -60, Y: GY + 6, facing: -1, look: LK.K, sc: 1 };
  if (t < 11.3) { a.alpha = 0; a.pose = K.standPose({}); return a; }
  if (t < 12.2) { const u = io(t, 11.3, 12.2); a.X = K.lerp(DOOR.X, -60, u); a.Y = K.lerp(FB + 4, GY + 6, u); a.sc = K.lerp(0.9, 1, u); a.alpha = K.clamp(u * 3); return walk(a, (t - 11.3) * 100, 0.04); }
  const lift = io(t, 12.3, 12.8), chest = io(t, 13.4, 13.9), bow = io(t, 13.55, 14.3);
  a.pose = K.standPose({ lean: 0.02 + 0.05 * bow, hands: [mixP(REST[0], [0.05, -0.6], chest * 0.5), mixP(REST[1], [0.07, -0.67], chest)], headTilt: K.lerp(0.2, 0.0, lift) + 0.15 * bow + breathe(t) });
  return a;
}
function compDoor(t, who) {
  const isA = who === 'A', XS = isA ? -172 : -292, Y = isA ? GY + 10 : GY - 30, tA = isA ? 12.75 : 13.0, v = 175;
  const a = { who, X: XS, Y, facing: 1, look: LK[who], sc: isA ? 1 : 0.96 };
  if (t < tA) { a.X = XS - (tA - t) * v; return walk(a, (t - 9.0) * v, 0.08); }
  if (isA) {
    const r = io(t, 12.95, 13.4) * (1 - io(t, 14.5, 14.9));
    a.pose = K.standPose({ lean: 0.04 * r, hands: [REST[0], mixP(REST[1], [0.31, -0.79], r)], headTilt: 0.06 * r + breathe(t, 1) });
  } else {
    const nod = 0.05 * Math.sin((t - 13.5) * 5.5) * pulse(t, 13.5, 13.7, 14.6, 14.9);
    a.pose = K.standPose({ hands: [REST[0], mixP(REST[1], [0.07, -0.64], io(t, 13.6, 14.1))], headTilt: 0.04 + nod + breathe(t, 2) });
  }
  return a;
}
// 4a: he kneels at his chest, lifts the lid and reaches in
const lidAt = (t) => 1.75 * io(t, 15.45, 16.0);
function kaabChest(t) {
  const a = { who: 'K', X: -30, Y: GY + 6, facing: 1, look: LK.K, sc: 1 };
  const lid = pulse(t, 15.2, 15.45, 15.8, 16.0), rc = io(t, 16.15, 16.6);
  let hn = [0.13, -0.24], hf = [0.1, -0.22];
  hn = mixP(hn, [0.34, -0.44], lid); hn = mixP(hn, [0.36, -0.38], rc); hf = mixP(hf, [0.3, -0.4], rc * 0.8);
  a.pose = K.kneelPose({ lean: 0.06 + 0.16 * Math.max(lid, rc), hands: [hf, hn], headTilt: 0.1 + 0.06 * rc + breathe(t) });
  return a;
}
// 5: he carries the bundle in his arms (lane: from his door to the right; then into the mosque)
function kaabCarry(t, X0, t0, v) {
  const a = { who: 'K', X: X0 + (t - t0) * v, Y: GY + 8, facing: 1, look: LK.K, sc: 1 };
  walk(a, (t - t0) * v, 0.08); a.pose.hands = HOLDB.map((p) => p.slice()); a.draw = drawBundle;
  return a;
}
// 6-11: he kneels in the shade facing the right edge of the frame (nobody is shown there)
const VX = 720;
const clothX = (t) => VX + 92 + 26 * io(t, 32.9, 33.6);
const KEEP5 = [0, 1, 2, 3, 4], KEEP3 = [1, 2, 4];
function kaabMosque(t) {
  const a = { who: 'K', X: VX, Y: GY + 2, facing: 1, look: LK.K, sc: 1 };
  const lap = [[0.11, -0.2], [0.13, -0.19]];
  if (t < 24.8) {
    const down = io(t, 24.15, 24.75);
    a.pose = K.kneelPose({ lean: 0.04 + 0.22 * down, hands: [mixP(HOLDK[0], [0.21, -0.2], down), mixP(HOLDK[1], [0.25, -0.21], down)], headTilt: 0.04 + 0.1 * down + breathe(t) });
    a.draw = drawBundle; return a;
  }
  if (t < 32.0) {
    const chest = io(t, 27.6, 28.3) * (1 - io(t, 29.2, 29.6)), give = io(t, 29.4, 30.2) * (1 - io(t, 31.3, 31.9));
    let hn = mixP(lap[1], [0.08, -0.43], chest), hf = lap[0];
    hn = mixP(hn, [0.34, -0.33], give); hf = mixP(hf, [0.32, -0.31], give);
    a.pose = K.kneelPose({ lean: 0.04 + 0.12 * give, hands: [hf, hn], headTilt: 0.05 + 0.12 * chest + 0.06 * give + breathe(t) });
    return a;
  }
  if (t < 45.0) {
    const up = io(t, 36.7, 37.5);
    a.pose = K.kneelPose({ lean: 0.05 - 0.03 * up, hands: lap, headTilt: K.lerp(0.16, -0.03, up) + breathe(t) });
    return a;
  }
  const raise = io(t, 45.15, 45.8), bow = io(t, 46.2, 47.0);
  const hn = mixP([0.17, -0.22], [0.12, -0.38], raise), hf = mixP(lap[0], [0.09, -0.4], io(t, 45.5, 46.0));
  a.pose = K.kneelPose({ lean: 0.04 + 0.06 * bow, hands: [hf, hn], headTilt: 0.02 + 0.18 * bow + breathe(t) });
  a.draw = (ctx, cam, k) => { const h = handScr(k, 1); pouch(ctx, h[0] + k.s * 0.016, h[1] + k.s * 0.03, k.s * PS2, {}); pouch(ctx, h[0] + k.s * 0.042, h[1] + k.s * 0.066, k.s * PS2, { rot: 0.3 }); };
  return a;
}
// 12: he stands with the two pouches, turns and walks out across the court (the rest stays on the cloth in the shade)
const HOLD2 = [0.12, -0.6];
const draw2 = (ctx, cam, k) => { const h = handScr(k, 1); pouch(ctx, h[0] + k.facing * k.s * 0.012, h[1] + k.s * 0.03, k.s * PS2, {}); pouch(ctx, h[0] + k.facing * k.s * 0.038, h[1] + k.s * 0.066, k.s * PS2, { rot: 0.3 * k.facing }); };
function kaabOut(t) {
  const a = { who: 'K', X: VX - 20, Y: GY + 2, facing: 1, look: LK.K, sc: 1 };
  a.facing = turn(t, 49.1, 1, -1, 0.35);
  if (t < 49.55) { a.pose = K.standPose({ hands: [[0.08, -0.58], HOLD2], headTilt: 0.06 + breathe(t) }); a.draw = draw2; return a; }
  const d = (t - 49.55) * 112; a.X = VX - 20 - d;
  walk(a, d, 0.05); a.pose.hands[1] = HOLD2.slice(); a.draw = draw2;
  return a;
}
// 12b: the lane at the golden hour: he comes home to his door and goes in
function kaabHome(t) {
  const a = { who: 'K', X: 0, Y: GY + 6, facing: -1, look: LK.K, sc: 1 };
  const tA = 60.7;
  if (t < tA) { a.X = 60 + (tA - t) * 112; walk(a, (t - 56.0) * 112, 0.05); a.pose.hands[1] = HOLD2.slice(); a.draw = draw2; return a; }
  const u = io(t, tA, tA + 1.0);
  a.X = K.lerp(60, DOOR.X + 6, u); a.Y = K.lerp(GY + 6, FB + 4, u); a.sc = K.lerp(1, 0.9, u); a.alpha = 1 - K.sstep(0.55, 1, u);
  walk(a, (t - 56.0) * 112, 0.04); a.pose.hands[1] = HOLD2.slice(); a.draw = draw2;
  return a;
}

// ------------------------------------------------------------------ the inserts (keys in insert-world px)
const SHN = [80, 1980], SHF = [60, 1060];                    // where his near (right) and far (left) shoulders would be
// 4b: from above, in the room: his hands take every pouch out of the chest and lay it on the cloth, then tie the cloth
const CHT = { x: 1000, y: 740, w: 560, h: 400 }, CHS = [[880, 650], [1040, 640], [1150, 720], [930, 830], [1090, 840]];
const CL4 = { x: 830, y: 1480, s: 560 };
const PICK4 = [17.2, 17.7, 18.2, 18.7, 19.2];
const R4N = [470, 1760, 0], R4F = [460, 1180, 0];
function keys4(hand) {
  const R = hand ? R4N : R4F, mine = PICK4.map((a, i) => i).filter((i) => (i % 2 === 0) === !!hand), ks = [[17.0, ...R]];
  mine.forEach((i, n) => {
    const a = PICK4[i], c = CHS[i], d = [CL4.x + REL5[i][0], CL4.y + REL5[i][1]];
    if (n > 0) ks.push([a - 0.24, ...R]);
    ks.push([a, c[0], c[1], 0.15], [a + 0.06, c[0], c[1], 0.85], [a + 0.4, d[0], d[1], 0.85], [a + 0.47, d[0], d[1], 0.1]);
    if (n < mine.length - 1) ks.push([a + 0.7, ...R]);
  });
  const cx = CL4.x, cy = CL4.y, hh = CL4.s / 2, sy = hand ? 1 : -1;
  ks.push([19.78, cx - hh + 40, cy + sy * (hh - 40), 0.4], [19.86, cx - hh + 50, cy + sy * (hh - 50), 0.85], [20.36, cx - 50, cy + sy * 40, 0.9], [20.5, cx - 50, cy + sy * 40, 0.9]);
  return reach(ks, hand ? SHN : SHF);
}
let K4N, K4F;
function insertRoom(ctx, t) {
  const c = { x: K.lerp(880, 860, io(t, 17.0, 20.4)), y: K.lerp(1180, 1240, io(t, 17.0, 20.4)), z: K.lerp(0.98, 1.1, io(t, 17.0, 20.4)), r: K.lerp(0.035, -0.015, io(t, 17.0, 20.4)) };
  if (!K4N) { K4N = keys4(1); K4F = keys4(0); }
  const hn = track(t, K4N), hf = track(t, K4F);
  const g = io(t, 19.86, 20.36);
  topFloor(ctx, c, t, 'room');
  withTop(ctx, c, (x) => {
    chestTop(x, CHT.x, CHT.y, CHT.w, CHT.h);
    const carried = [];
    PICK4.forEach((a, i) => { if (t < a + 0.05) pouchTop(x, CHS[i][0], CHS[i][1], PR, { rot: i * 1.3 }); else if (t < a + 0.43) carried.push(i); });
    clothTop(x, CL4.x, CL4.y, CL4.s, { g }, (u) => PICK4.forEach((a, i) => { if (t >= a + 0.43) pouchTop(u, REL5[i][0], REL5[i][1], PR, { rot: i * 1.3, t }); }));
    for (const i of carried) { const p = palmOf(i % 2 === 0 ? hn : hf); pouchTop(x, p[0], p[1], PR, { rot: i * 1.3, lift: 1 }); }
    drawHands(x, hn, hf);
  });
  topFinish(ctx, t);
}
// 6b: from above, in the mosque shade: the bundle comes down on the mat; he unties it; the pouches; one opened
const CLM = { x: 880, y: 1300, s: 580 };
const RMN = [430, 1660, 0], RMF = [420, 1000, 0], OFFN = [120, 1820, 0], OFFF = [110, 900, 0];
let K6N, K6F, K8N, K8F, K10N, K10F;
function mk6() {
  const { x, y, s } = CLM, h = s / 2;
  K6N = reach([[24.8, ...OFFN], [25.05, x - 40, y + 40, 0.3], [25.15, x - 30, y + 30, 0.9], [25.35, x - 50, y + 45, 0.8], [25.7, x - h * 0.5, y + h * 0.5, 0.7], [26.15, x - h + 30, y + h - 30, 0.4],
    [26.22, x + REL5[2][0] - 20, y + REL5[2][1] + 30, 0.2], [26.5, x + REL5[2][0] - 30, y + REL5[2][1] + 40, 0.5], [26.95, ...RMN]], SHN);
  K6F = reach([[24.8, ...OFFF], [25.05, x - 40, y - 40, 0.3], [25.15, x - 30, y - 30, 0.9], [25.35, x - 50, y - 45, 0.8], [25.7, x - h * 0.5, y - h * 0.5, 0.7], [26.15, x - h + 30, y - h + 30, 0.4], [26.7, ...RMF]], SHF);
  K8N = reach([[32.0, ...RMN], [32.5, x - h + 70, y + 120, 0.2], [32.9, x - h + 60, y + 120, 0.5], [33.6, x - h + 60 + 90, y + 110, 0.5], [34.2, x - h + 40, y + 140, 0.1], [34.9, ...OFFN]], SHN);
  K8F = reach([[32.0, ...RMF], [32.5, x - h + 70, y - 110, 0.2], [32.9, x - h + 60, y - 110, 0.5], [33.6, x - h + 60 + 90, y - 100, 0.5], [34.2, x - h + 40, y - 130, 0.1], [34.9, ...OFFF]], SHF);
  const dx = 90, p3 = [x + dx + REL5[3][0], y + REL5[3][1]], p0 = [x + dx + REL5[0][0], y + REL5[0][1]];
  K10N = reach([[41.4, ...OFFN], [41.7, ...RMN], [42.1, p3[0], p3[1], 0.2], [42.16, p3[0], p3[1], 0.85], [42.55, TAKE[1][0], TAKE[1][1], 0.85], [44.9, TAKE[1][0] - 10, TAKE[1][1] + 6, 0.85]], SHN);
  K10F = reach([[41.4, ...OFFF], [42.2, ...RMF], [42.6, p0[0], p0[1], 0.2], [42.66, p0[0], p0[1], 0.85], [43.55, TAKE[0][0], TAKE[0][1], 0.85], [44.9, TAKE[0][0] - 10, TAKE[0][1] - 6, 0.85]], SHF);
}
const TAKE = [[520, 1190], [540, 1470]];                       // where the two pouches he keeps end up, by his knees
function insertUntie(ctx, t) {
  if (!K6N) mk6();
  const c = { x: K.lerp(860, 880, io(t, 24.8, 27.2)), y: K.lerp(1280, 1320, io(t, 24.8, 27.2)), z: K.lerp(1.0, 1.1, io(t, 24.8, 27.2)), r: K.lerp(-0.03, 0.01, io(t, 24.8, 27.2)) };
  const hn = track(t, K6N), hf = track(t, K6F);
  const g = 1 - 0.5 * io(t, 25.35, 25.7) - 0.5 * io(t, 25.7, 26.15), drop = 1 - Math.pow(K.prog(t, 24.8, 24.95), 2);
  const op = io(t, 26.25, 26.55);
  topFloor(ctx, c, t, 'mosque');
  withTop(ctx, c, (x) => {
    clothTop(x, CLM.x, CLM.y, CLM.s, { g, drop }, (u) => REL5.forEach((p, i) => pouchTop(u, p[0], p[1], PR, { rot: i * 1.3, open: i === 2 ? op : 0, glint: i === 2 ? op : 0, t })));
    drawHands(x, hn, hf);
  });
  topDapples(ctx, c, t);
  topFinish(ctx, t);
}
// 8: closer: he pushes the whole cloth forward (all of it); the gold
function insertGive(ctx, t) {
  if (!K6N) mk6();
  const c = { x: K.lerp(900, 960, io(t, 32.0, 36.2)), y: K.lerp(1290, 1250, io(t, 32.0, 36.2)), z: K.lerp(1.3, 1.45, io(t, 32.0, 36.2)), r: K.lerp(0.02, -0.02, io(t, 32.0, 36.2)) };
  const hn = track(t, K8N), hf = track(t, K8F), dx = 90 * io(t, 32.9, 33.6);
  topFloor(ctx, c, t, 'mosque');
  withTop(ctx, c, (x) => {
    clothTop(x, CLM.x + dx, CLM.y - 0.12 * dx, CLM.s, {}, (u) => REL5.forEach((p, i) => pouchTop(u, p[0], p[1], PR, { rot: i * 1.3, open: i === 2 ? 1 : 0, glint: i === 2 ? 1 : 0, t })));
    drawHands(x, hn, hf);
  });
  topDapples(ctx, c, t);
  topFinish(ctx, t);
}
// 10: he draws two pouches back to himself; the other three stay on the cloth
function insertKeep(ctx, t) {
  if (!K6N) mk6();
  const c = { x: K.lerp(880, 820, io(t, 41.4, 45.0)), y: K.lerp(1300, 1330, io(t, 41.4, 45.0)), z: K.lerp(1.2, 1.04, io(t, 43.6, 45.0)), r: K.lerp(-0.02, 0.02, io(t, 41.4, 45.0)) };
  const hn = track(t, K10N), hf = track(t, K10F), dx = 90;
  topFloor(ctx, c, t, 'mosque');
  withTop(ctx, c, (x) => {
    clothTop(x, CLM.x + dx, CLM.y - 0.12 * dx, CLM.s, {}, (u) => REL5.forEach((p, i) => {
      if ((i === 3 && t >= 42.16) || (i === 0 && t >= 42.66)) return;
      pouchTop(u, p[0], p[1], PR, { rot: i * 1.3, open: i === 2 ? 1 : 0, glint: i === 2 ? 0.8 : 0, t });
    }));
    if (t >= 42.16) { const p = palmOf(hn); pouchTop(x, p[0], p[1], PR, { rot: 3 * 1.3, lift: t < 42.55 ? 1 : 0.2 }); }
    if (t >= 42.66) { const p = palmOf(hf); pouchTop(x, p[0], p[1], PR, { rot: 0, lift: t < 43.55 ? 1 : 0.2 }); }
    drawHands(x, hn, hf);
  });
  topDapples(ctx, c, t);
  topFinish(ctx, t);
}

// ------------------------------------------------------------------ the shots
const TOPC = [W / 2, 400];
const above = (a, k = 0.78, dy = 40) => (a && a.s ? [a.sx + a.facing * a.s * 0.04, Math.max(340, a.sy - a.s * k - dy)] : TOPC);
const clothProp = (ctx, t, cam, keep, bundle = false) => ({ Y: GY + 14, f: () => clothSide(ctx, cam, clothX(t), GY + 14, keep, t, bundle) });
// cover: the mosque shade: Ka'b kneels, two pouches held to his chest; the rest lie on the cloth before him
function S0(ctx, t) {
  const ts = 46.9 + 0.05 * t;
  const cam = cl(VX + 118 + 4 * t, 2.12 + 0.012 * t, 1650);
  const P = todAt(ts);
  mosqueSet(ctx, cam, ts, P, [kaabMosque(ts)], { inside: true, lift: 60, props: [{ Y: GY + 14, f: () => clothSide(ctx, cam, clothX(ts), GY + 14, KEEP3, ts) }] });
}
// 1: the lane, morning: he walks alone; the two men pass him by
function S1(ctx, t) {
  const cam = cl(kf(t, [[1.0, 290], [5.9, 400]]), kf(t, [[1.0, 1.02], [5.9, 1.16]]), 1720);
  laneSet(ctx, cam, t, todAt(t), [kaabS1(t), passer(t, 'A', 60, GY - 12, 0), passer(t, 'B', -40, GY - 40, 0.31)]);
}
// 2: his room: the days and nights go by
function S2(ctx, t) {
  const cam = cl(kf(t, [[5.5, -70], [11.2, -40]]), kf(t, [[5.5, 1.58], [11.2, 1.7]]), 1770);
  roomSet(ctx, cam, t, TOD.morning, [kaabLapse(t)], { hour: hourAt(t) });
  ANCH.nar = TOPC;
}
// 3: the two men come to his door
function S3(ctx, t) {
  const cam = cl(kf(t, [[10.6, -190], [12.8, -110], [15.4, -120]]), kf(t, [[10.6, 1.62], [15.4, 1.88]]), 1830);
  laneSet(ctx, cam, t, todAt(t), [kaabDoor(t), compDoor(t, 'A'), compDoor(t, 'B')]);
}
// 4a: the chest
function S4a(ctx, t) {
  const cam = cl(kf(t, [[14.6, 60], [17.2, 84]]), kf(t, [[14.6, 1.6], [17.2, 1.8]]), kf(t, [[14.6, 1740], [17.2, 1760]]));
  roomSet(ctx, cam, t, TOD.morning, [kaabChest(t)], { hour: 9.6, lid: lidAt(t) });
}
function S4b(ctx, t) { insertRoom(ctx, t); }
// 5a: the lane: he carries everything he has towards the mosque
function S5a(ctx, t) {
  const k = kaabCarry(t, 90, 20.0, 150);
  const cam = cl(k.X + 60, kf(t, [[20.0, 1.28], [22.6, 1.18]]), 1730);
  laneSet(ctx, cam, t, todAt(t), [k]);
}
// 5b: into the mosque, under the frond roof
function S5b(ctx, t) {
  const k = kaabCarry(t, 220, 21.8, 170);
  const cam = cl(k.X + 90, kf(t, [[21.8, 1.5], [23.8, 1.66]]), 1760);
  mosqueSet(ctx, cam, t, todAt(t), [k], { inside: true, lift: 40 });
}
// 6a: he kneels in the shade, the bundle in his arms, and sets it down
function S6a(ctx, t) {
  const cam = cl(kf(t, [[23.0, VX + 66], [25.2, VX + 76]]), kf(t, [[23.0, 2.5], [25.2, 2.64]]), kf(t, [[23.0, 1640], [25.2, 1660]]));
  const out = mosqueSet(ctx, cam, t, todAt(t), [kaabMosque(t)], { dof: true, sharp: ['K'], inside: true, lift: 60 });
  ANCH.said = above(out.K);
}
function S6b(ctx, t) { insertUntie(ctx, t); ANCH.said = TOPC; }
// 7: his hand on his chest; both hands held out over all of it
function S7(ctx, t) {
  const cam = cl(kf(t, [[26.8, VX + 112], [32.4, VX + 122]]), kf(t, [[26.8, 2.2], [32.4, 2.34]]), kf(t, [[26.8, 1570], [32.4, 1580]]));
  const out = mosqueSet(ctx, cam, t, todAt(t), [kaabMosque(t)], { dof: true, sharp: ['K'], inside: true, lift: 60, props: [clothProp(ctx, t, cam, KEEP5)] });
  ANCH.tawba = above(out.K);
}
function S8(ctx, t) { insertGive(ctx, t); ANCH.sadaqa = TOPC; }
// 9: he lifts his head and listens
function S9(ctx, t) {
  const cam = cl(kf(t, [[35.8, VX + 70], [41.8, VX + 64]]), kf(t, [[35.8, 2.62], [41.8, 2.92]]), kf(t, [[35.8, 1620], [41.8, 1660]]));
  mosqueSet(ctx, cam, t, todAt(t), [kaabMosque(t)], { dof: true, sharp: ['K'], inside: true, lift: 60, props: [clothProp(ctx, t, cam, KEEP5)] });
  ANCH.fqal = TOPC;
}
function S10(ctx, t) { insertKeep(ctx, t); ANCH.amsik = TOPC; }
// 11: the two pouches held to his chest; his head bowed
function S11(ctx, t) {
  const cam = cl(kf(t, [[44.6, VX + 100], [49.0, VX + 108]]), kf(t, [[44.6, 2.4], [49.0, 2.54]]), kf(t, [[44.6, 1600], [49.0, 1615]]));
  mosqueSet(ctx, cam, t, todAt(t), [kaabMosque(t)], { dof: true, sharp: ['K'], inside: true, lift: 60, props: [clothProp(ctx, t, cam, KEEP3)] });
  ANCH.khayr = TOPC;
}
// 12a: golden light: he walks out across the court with what he kept; the rest stays given on the cloth in the shade
function S12a(ctx, t) {
  const u = io(t, 48.2, 57.0);
  const cam = cl(K.lerp(700, 330, u), K.lerp(1.5, 0.98, u), K.lerp(1800, 1740, u));
  mosqueSet(ctx, cam, t, todAt(t), [kaabOut(t)], { props: [clothProp(ctx, t, cam, KEEP3)], flyAt: [51.4] });
}
// 12b: the lane at the golden hour: home to his door
function S12b(ctx, t) {
  const u = io(t, 56.2, 66.0);
  const cam = cl(K.lerp(330, 150, u), K.lerp(1.1, 0.92, u), K.lerp(1760, 1730, u));
  laneSet(ctx, cam, t, todAt(t), [kaabHome(t)], { flyAt: [58.6], doorGlow: io(t, 58.0, 62.0) });
}
const SHOTS = [[0, S0, 0], [1.0, S1, 0.9], [5.9, S2, 0.7], [11.0, S3, 0.6], [15.0, S4a, 0.5], [17.0, S4b, 0.3], [20.4, S5a, 0.3], [22.2, S5b, 0.4],
  [23.4, S6a, 0.3], [24.8, S6b, 0], [27.2, S7, 0.3], [32.0, S8, 0.3], [36.2, S9, 0.3], [41.4, S10, 0.3], [45.0, S11, 0.3], [48.6, S12a, 0.8], [56.6, S12b, 0.9]];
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
  style: 'story_mosque', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 860 }, hookBias: 0.06,
  endRegion: { top: 220, bottom: 1130 }, endBias: 0.2,
  scrim: 0.38, vignette: 0.45, grain: 0.045,
};
