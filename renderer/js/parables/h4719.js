// h4719 «لكَ ما نويتَ يا يزيدُ، ولك ما أخذتَ يا معن» : STORY EPISODE (a narrated event, told by Ma'n himself).
// The hadith: «كان أبي يزيدُ أَخْرجَ دَنَانِيرَ يتصدقُ بها، فوضعها عند رجلٍ في المسجدِ، فجِئْتُ فأخذتُها فأَتَيْتُهُ بها، فقال: واللهِ،
// ما إيَّاكَ أردتُ، فخَاصَمْتُهُ إلى رسولِ اللهِ صلى الله عليه وسلم فقال: «لكَ ما نويتَ يا يزيدُ، ولك ما أخذتَ يا معنُ»».
// HadeethEnc: Yazid put the money with a man in the mosque to give it to the poor; his son Ma'n came and took it «من الرجل
// المأذون له في التصدق بها بإذنه لا بطريق الاعتداء» (from the man, with his permission: so the man HANDS it to him), «أتيت أبي
// بالدنانير المذكورة», the father said he did not intend him; they went to the Prophet ﷺ for judgement; «وابنك محتاج» /
// «وقد كان ابنه من المستحقين لهذه الصدقة» (so Ma'n wears a plain, patched robe).
// The film, in the hadith's order (only the hadith's events; the rest is neutral staging: places, light, walking):
//   0 cover   the lane at Yazid's door, afternoon: Ma'n holds out the open pouch of gold dinars to his father
//   1 «عن معن بن يزيد …» morning over the town (mud-brick houses, palms, no domes or minarets: the early Madinah)
//   2 «كان أبي يزيد أخرج دنانير يتصدق بها» inside his room: he opens his wooden chest, takes out a leather pouch, pours the
//     dinars into his palm (close shot on the gold), pours them back and ties the pouch
//   3 «فوضعها عند رجل في المسجد» the early mosque (a roof of palm fronds on palm trunks, a sandy court): he gives the pouch to
//     the man sitting in the shade, who keeps it; he leaves
//   4 «فجئت فأخذتها» time has passed (the light has moved): Ma'n comes; the man holds the pouch out to him; he takes it
//   5 «فأتيته بها» the lane: Ma'n walks to his father's door; Yazid steps out
//   6 «فقال: والله، ما إياك أردت» Ma'n shows the dinars; Yazid raises his palm and shakes his head; Ma'n points to the mosque
//   7 «فخاصمته إلى رسول الله ﷺ فقال:» the two walk side by side along the lane, then into the mosque (tracking)
//   8 «لك ما نويت يا يزيد» close on Yazid in the dappled shade: a hand on his chest, the head bowed
//   9 «ولك ما أخذت يا معن» close on Ma'n: he draws the pouch to his chest
//  10 golden light: the two walk out together across the court; doves fly; the hadith pages, the source, the brand.
// The Prophet ﷺ is NEVER shown in any form: his words are only the captions (top centre) while the camera stays tight on
// Yazid and on Ma'n; no figure, hand, shadow, seat or empty place stands for him; nobody else is in those shots.
// Faceless adult men only: Yazid = green robe, cream cloak, white turban, white beard; Ma'n = patched terracotta robe, cap,
// black beard; the man of the mosque = off-white robe, brown cloak, head-cloth, grey beard. Nothing for Allah.
// No text here: every string comes from render_data.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX, LO, LOX;
const ANCH = {}, A = {};

const LK = {
  Y: { skin: '#c49a78', beard: '#eeeae2', robe: '#3e6e5c', robe2: '#e6d9bc', cloak: true, wrap: '#fbf8f0', wrapStyle: 'turban', trousers: '#4e5a50' },
  M: { skin: '#b4835e', beard: '#231912', robe: '#a65f38', wrap: '#d9ccb2', wrapStyle: 'cap', trousers: '#5a4232' },
  G: { skin: '#bd9070', beard: '#6e6258', robe: '#e7dcc6', robe2: '#6a4c36', cloak: true, wrap: '#f3ecde', wrapStyle: 'ghutra', trousers: '#6b5a48' },
};
const GOLD = '#f0bf4a', GOLDL = '#fff0b0', GOLDD = '#a87a22';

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
  return K.palAt(t, [[5, TOD.morning], [17, TOD.morning], [22.4, TOD.noon], [26.4, TOD.after], [33.6, TOD.after], [41, TOD.golden], [52, TOD.golden], [64, TOD.dusk]]);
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
  if (a.who === 'M') patches(ctx, cam, a);
  return a;
}
// Ma'n's plain robe: two sewn patches (HadeethEnc: «وابنك محتاج»), placed on the body so they follow the pose
function patches(ctx, cam, a) {
  if (a.pose.mode !== 'stand') return;
  for (const [px, py, w, h, c] of [[0.035, -0.3, 0.07, 0.06, '#8c5232'], [-0.045, -0.66, 0.05, 0.055, '#b8784c']]) {
    const p = scrOf(cam, bodyPt(a, [px, py])), s = a.s;
    ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate((a.pose.lean || 0) * a.facing);
    ctx.fillStyle = c; ctx.beginPath(); ctx.roundRect(-w * s / 2, -h * s / 2, w * s, h * s, s * 0.006); ctx.fill();
    ctx.strokeStyle = K.rgba('#3a2416', 0.55); ctx.lineWidth = Math.max(1, s * 0.0032); ctx.setLineDash([s * 0.008, s * 0.006]);
    ctx.strokeRect(-w * s / 2 + s * 0.004, -h * s / 2 + s * 0.004, w * s - s * 0.008, h * s - s * 0.008);
    ctx.restore();
  }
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

// ------------------------------------------------------------------ SET 2: the room (Yazid kneels at his chest)
const CHEST = { X: 140, Y: GY - 6, w: 210, h: 118 };
function roomSet(ctx, cam, t, P, o = {}) {
  // back wall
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
  // the window beam on the floor and through the dusty air
  const [bx, by] = K.proj(cam, 225, FB - 700, 1), [fx, fy] = K.proj(cam, -120, GY + 60, 1);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const bg = ctx.createLinearGradient(bx, by, fx, fy); bg.addColorStop(0, 'rgba(255,236,190,0.22)'); bg.addColorStop(1, 'rgba(255,220,160,0.05)');
  ctx.fillStyle = bg; ctx.beginPath(); ctx.moveTo(bx - 40 * z, by); ctx.lineTo(bx + 40 * z, by); ctx.lineTo(fx + 120 * z, fy); ctx.lineTo(fx - 110 * z, fy); ctx.closePath(); ctx.fill();
  ctx.restore();
  K.glow(ctx, fx, fy - 10 * z, 170 * z, '#ffdca0', 0.22, 'lighter', 0.35);
  const Y = yazidRoom(t);
  const list = [{ Y: CHEST.Y, f: () => chest(ctx, cam, t, P) }, { Y: Y.Y, f: () => { man(ctx, cam, Y, P, { dir: 1, rimA: 0.75, noShadow: true }); roomHands(ctx, cam, t, Y); } }];
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  K.motes(ctx, t, { n: 30, x0: Math.min(bx, fx) - 80 * z, x1: Math.max(bx, fx) + 120 * z, y0: by, y1: fy, col: '#fff0c8', a: 0.5, r: [1, 2.6], rise: 6, seed: 41 });
  grade(ctx, P);
  return { Y };
}
function lidAng(t) { return 1.75 * io(t, 10.85, 11.5) * (1 - io(t, 16.0, 16.5)); }
function chest(ctx, cam, t, P) {
  const { X, Y, w, h } = CHEST, [x0, y0, z] = K.proj(cam, X - w / 2, Y, 1), W2 = w * z, H2 = h * z;
  ctx.save(); ctx.globalAlpha = 0.45; ctx.drawImage(K.glowSprite('#000000'), x0 - 20 * z, y0 - 14 * z, W2 + 40 * z, 28 * z); ctx.restore();
  // the side of the chest (seen in profile): planks, two iron bands, short feet
  const g = ctx.createLinearGradient(x0, 0, x0 + W2, 0); g.addColorStop(0, '#7a5232'); g.addColorStop(1, '#5a3a22');
  ctx.fillStyle = '#3e2818'; ctx.fillRect(x0 + 8 * z, y0 - 12 * z, 22 * z, 12 * z); ctx.fillRect(x0 + W2 - 30 * z, y0 - 12 * z, 22 * z, 12 * z);
  ctx.fillStyle = g; ctx.fillRect(x0, y0 - H2, W2, H2 - 10 * z);
  ctx.strokeStyle = K.rgba('#2a1a10', 0.45); ctx.lineWidth = Math.max(1, 2 * z);
  for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.moveTo(x0, y0 - H2 + (k * (H2 - 10 * z)) / 4); ctx.lineTo(x0 + W2, y0 - H2 + (k * (H2 - 10 * z)) / 4); ctx.stroke(); }
  ctx.fillStyle = '#4a4440'; for (const u of [0.18, 0.78]) ctx.fillRect(x0 + W2 * u, y0 - H2, 12 * z, H2 - 10 * z);
  ctx.fillStyle = K.rgba('#ffe0b0', 0.12); ctx.fillRect(x0, y0 - H2, W2, 6 * z);
  // the top seen from a little above: the dark inside when open; the lid hinged at the back edge rises up
  const ang = lidAng(t), c = Math.cos(ang), sn = Math.sin(ang), oy = 36 * z, yF = y0 - H2, yB = yF - oy;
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
}
// Yazid in his room: kneels facing the chest; opens it, takes the pouch, opens it, pours the dinars into his palm, back, ties it
function yazidRoom(t) {
  const a = { who: 'Y', X: -30, Y: GY + 6, facing: 1, look: LK.Y, sc: 1 };
  const lid = pulse(t, 10.6, 10.85, 11.3, 11.55);                // a hand to the lid
  const reach = pulse(t, 11.6, 12.0, 12.2, 12.6);                 // into the chest, the pouch comes out
  const untie = pulse(t, 12.6, 12.85, 13.0, 13.2);
  const pour = io(t, 13.25, 13.6) * (1 - io(t, 15.35, 15.7));      // the far palm open under the tilted pouch
  const tie = pulse(t, 15.85, 16.05, 16.3, 16.5);
  let hn = [0.13, -0.24], hf = [0.1, -0.22];
  hn = mixP(hn, [0.34, -0.44], lid);
  hn = mixP(hn, [0.36, -0.38], reach);
  const chestH = [0.22, -0.48];
  if (t > 12.4) hn = mixP(hn, chestH, io(t, 12.4, 12.7));
  hf = mixP(hf, [0.24, -0.47], untie + tie);
  hn = mixP(hn, [0.27, -0.52], pour);
  hf = mixP(hf, [0.3, -0.38], pour);
  let lean = 0.06 + 0.16 * Math.max(lid, reach) + 0.05 * pour, head = 0.1 + 0.12 * pour + 0.06 * reach + breathe(t);
  a.pose = K.kneelPose({ lean, hands: [hf, hn], headTilt: head });
  return a;
}
// what the hands hold in the room: the pouch, the coins
function roomHands(ctx, cam, t, a) {
  const s = a.s, hn = handScr(a, 1), hf = handScr(a, 0);
  if (t < 11.9) return;
  const pour = io(t, 13.25, 13.6) * (1 - io(t, 15.35, 15.7));
  const open = io(t, 12.75, 13.1) * (1 - io(t, 15.8, 16.1));
  const tied = t > 16.1;
  pouch(ctx, hn[0] + s * 0.015, hn[1] + s * 0.03, s, { open: tied ? 0 : open, tilt: 1.2 * pour, glint: open, t });
  // the dinars in the far palm: they fall in one by one, then slide back
  const nIn = Math.floor(K.clamp((t - 13.45) / 0.18, 0, 6)), back = io(t, 15.35, 15.7);
  for (let k = 0; k < 6; k++) {
    if (k >= nIn) {
      // a falling coin between the pouch mouth and the palm
      const tk = 13.45 + k * 0.18; if (t < tk - 0.18 || t > tk) continue;
      const u = K.prog(t, tk - 0.18, tk), p = mixP([hn[0] + s * 0.04, hn[1] - s * 0.01], [hf[0], hf[1] - s * 0.02], u);
      coin(ctx, p[0], p[1] - Math.sin(Math.PI * u) * s * 0.02, s * 0.016, 0.6, 0.8);
      continue;
    }
    if (back > 0.99) continue;
    const px = hf[0] + (k % 3 - 1) * s * 0.023 + (k >= 3 ? s * 0.011 : 0), py = hf[1] - s * 0.019 - Math.floor(k / 3) * s * 0.013;
    const p = mixP([px, py], [hn[0] + s * 0.04, hn[1] - s * 0.01], back);
    coin(ctx, p[0], p[1], s * 0.019, 0.62, 0.5 + 0.5 * Math.sin(t * 6 + k));
  }
  if (nIn > 0 && back < 0.9) sparkle(ctx, hf[0] + s * 0.01, hf[1] - s * 0.03, s * 0.035, 0.7 * (0.5 + 0.5 * Math.sin(t * 7.3)));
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

// ------------------------------------------------------------------ the actors (by set and time)
const walk = (a, dist, lean = 0.05) => { a.pose = K.walkPose(dist / MH, { lean }); return a; };
// the man of the mosque: sits in the shade facing the court; takes the pouch from Yazid (19.6–20.2) and keeps it in his lap;
// holds it out to Ma'n (23.6–24.2), who takes it
function guardSt(t) {
  const a = { who: 'G', X: GUARD.X, Y: GUARD.Y, facing: -1, look: LK.G, sc: 1 };
  const lap = [[0.16, -0.17], [0.2, -0.18]];
  const take = pulse(t, 19.45, 19.8, 20.15, 20.5), give = io(t, 23.55, 24.0) * (1 - io(t, 24.3, 24.7)), look = io(t, 17.6, 18.2);
  const nod = 0.04 * Math.sin(t * 1.4);
  let hn = mixP(lap[1], [0.36, -0.52], take); hn = mixP(hn, [0.38, -0.48], give);
  const hf = mixP(lap[0], [0.3, -0.42], Math.max(take, give) * 0.6);
  a.pose = K.sitPose({ lean: 0.04 + 0.12 * Math.max(take, give), hands: [hf, hn], headTilt: K.lerp(0.12, -0.02, look) + nod });
  a.draw = (ctx, cam, g) => {
    const has = (t >= 20.0 && t < 24.35);
    if (has) { const h = handScr(g, 1); pouch(ctx, h[0] - g.s * 0.01, h[1] + g.s * 0.025, g.s, {}); }
  };
  return a;
}
// Yazid comes in from the court (left), bends and gives the pouch, turns and goes back out
function yazidMosque(t) {
  const a = { who: 'Y', X: -620, Y: GY + 12, facing: 1, look: LK.Y, sc: 1 };
  const XS = GUARD.X - 205;
  const carry = (ctx, cam, y) => { const h = handScr(y, 1); pouch(ctx, h[0] + y.s * 0.01, h[1] + y.s * 0.03, y.s, {}); };
  if (t < 19.0) { a.X = K.lerp(-620, XS, io(t, 16.6, 19.0) * 0.15 + K.prog(t, 16.6, 19.0) * 0.85); walk(a, a.X + 620); a.pose.hands[1] = HOLD; a.draw = carry; return a; }
  if (t < 20.9) {
    a.X = XS;
    const bend = pulse(t, 19.1, 19.45, 20.2, 20.5), give = pulse(t, 19.15, 19.5, 19.9, 20.25), chest = pulse(t, 20.3, 20.55, 20.7, 20.9);
    let hn = mixP(HOLD, [0.42, -0.5], give); hn = mixP(hn, [0.08, -0.66], chest);
    a.pose = K.standPose({ lean: 0.03 + 0.2 * bend, hands: [REST[0], hn], headTilt: 0.12 * bend + breathe(t) });
    a.facing = 1;
    a.draw = (ctx, cam, y) => { if (t < 19.95) { const h = handScr(y, 1); pouch(ctx, h[0] + y.s * 0.01, h[1] + y.s * 0.03, y.s, {}); } };
    return a;
  }
  a.facing = turn(t, 20.9, 1, -1, 0.3); a.X = XS - Math.max(0, t - 21.05) * 150;
  if (t < 21.05) { a.pose = K.standPose({ hands: REST, headTilt: breathe(t) }); return a; }
  return walk(a, (t - 21.05) * 150);
}
// Ma'n comes in (left); the man holds the pouch out to him; he takes it and goes
function maanMosque(t) {
  const a = { who: 'M', X: -640, Y: GY + 14, facing: 1, look: LK.M, sc: 1 };
  const XS = GUARD.X - 210;
  if (t < 23.9) { a.X = K.lerp(-640, XS, K.prog(t, 22.2, 23.9)); return walk(a, a.X + 640, 0.06); }
  if (t < 25.0) {
    a.X = XS;
    const take = pulse(t, 23.95, 24.25, 24.45, 24.8), look = io(t, 24.55, 24.9);
    const hn = mixP(mixP(REST[1], [0.42, -0.5], take), HOLD, io(t, 24.45, 24.8));
    a.pose = K.standPose({ lean: 0.03 + 0.14 * take, hands: [REST[0], hn], headTilt: 0.1 * take + 0.1 * look + breathe(t) });
    a.draw = (ctx, cam, m) => { if (t >= 24.35) { const h = handScr(m, 1); pouch(ctx, h[0] + m.s * 0.01, h[1] + m.s * 0.03, m.s, {}); } };
    return a;
  }
  a.facing = turn(t, 25.0, 1, -1, 0.3); a.X = XS - Math.max(0, t - 25.15) * 165;
  a.draw = (ctx, cam, m) => { const h = handScr(m, 1); pouch(ctx, h[0] + m.s * 0.01, h[1] + m.s * 0.03, m.s, {}); };
  if (t < 25.15) { a.pose = K.standPose({ hands: [REST[0], HOLD], headTilt: breathe(t) }); return a; }
  walk(a, (t - 25.15) * 165, 0.06); a.pose.hands[1] = HOLD; return a;
}
// the lane: Ma'n walks to his father's door (from the right); Yazid steps out of the doorway; the dinars; the refusal
const MDOOR = 270, YSTAND = 80;                                 // where Ma'n stops, right of the door
function maanLane(t) {
  const a = { who: 'M', X: MDOOR, Y: GY + 10, facing: -1, look: LK.M, sc: 1 };
  const drawP = (o = {}) => (ctx, cam, m) => { const h = handScr(m, 1); pouch(ctx, h[0] - m.facing * m.s * 0.005, h[1] + m.s * 0.03, m.s, o); };
  if (t < 28.6) { a.X = K.lerp(880, MDOOR, K.prog(t, 26.4, 28.6)); walk(a, 880 - a.X, 0.06); a.pose.hands[1] = HOLD; a.draw = drawP(); return a; }
  if (t < 33.6) {
    const show = io(t, 29.0, 29.5) * (1 - io(t, 32.2, 32.6)), point = pulse(t, 32.55, 32.9, 33.2, 33.5), look = pulse(t, 30.3, 30.6, 31.6, 32.0);
    let hn = mixP(HOLD, [0.34, -0.6], show);
    hn = mixP(hn, HOLD, point);
    const hf = mixP(REST[0], [0.3, -0.62], show * 0.8);
    a.facing = turn(t, 32.5, -1, 1, 0.3);
    const hf2 = mixP(hf, [0.34, -0.86], point);
    a.pose = K.standPose({ lean: 0.03 + 0.04 * show, hands: [hf2, hn], headTilt: 0.06 * show - 0.08 * look + breathe(t, 1) });
    a.draw = drawP({ open: io(t, 29.0, 29.5) * (1 - io(t, 32.0, 32.4)), glint: io(t, 29.2, 29.6) * (1 - io(t, 32, 32.4)), t });
    return a;
  }
  a.X = MDOOR; a.pose = K.standPose({ hands: [REST[0], HOLD] }); a.draw = drawP(); return a;
}
function yazidLane(t) {
  const a = { who: 'Y', X: YSTAND, Y: GY + 4, facing: 1, look: LK.Y, sc: 1 };
  if (t < 27.8) { a.alpha = 0; a.pose = K.standPose({}); return a; }
  if (t < 28.8) {
    const u = io(t, 27.8, 28.8);
    a.X = K.lerp(DOOR.X, YSTAND, u); a.Y = K.lerp(FB + 4, GY + 4, u); a.sc = K.lerp(0.9, 1, u); a.alpha = K.clamp(u * 3);
    return walk(a, (t - 27.8) * 120, 0.04);
  }
  const refuse = io(t, 29.85, 30.25) * (1 - io(t, 31.7, 32.1)), shake = 0.12 * Math.sin((t - 30.2) * 2 * Math.PI * 1.6) * pulse(t, 30.2, 30.4, 31.4, 31.7);
  const chest = pulse(t, 31.8, 32.1, 32.6, 32.9);
  let hn = mixP(REST[1], [0.16, -0.9], refuse); hn = mixP(hn, [0.07, -0.66], chest);
  a.facing = 1 + shake;
  if (t > 33.25) a.facing = 1;
  a.X = YSTAND - 22 * refuse;
  a.pose = K.standPose({ lean: -0.07 * refuse, hands: [mixP(REST[0], [0.05, -0.62], chest * 0.5), hn], headTilt: 0.05 * refuse + breathe(t, 2) });
  return a;
}
// both walk to the mosque (lane: right; then into the mosque from the left)
function bothLane(t) {
  const Y = { who: 'Y', X: 0, Y: GY + 2, facing: 1, look: LK.Y, sc: 1 }, M = { who: 'M', X: 0, Y: GY + 26, facing: 1, look: LK.M, sc: 1 };
  const d = (t - 33.6) * 118;
  Y.X = YSTAND + 20 + d; M.X = Y.X + 120;
  walk(Y, d, 0.04); walk(M, d + 0.3 * MH, 0.05); M.pose.hands[1] = HOLD;
  M.draw = (ctx, cam, m) => { const h = handScr(m, 1); pouch(ctx, h[0] + m.s * 0.01, h[1] + m.s * 0.03, m.s, {}); };
  return [Y, M];
}
function bothMosque(t) {
  const Y = { who: 'Y', X: 0, Y: GY + 2, facing: 1, look: LK.Y, sc: 1 }, M = { who: 'M', X: 0, Y: GY + 30, facing: 1, look: LK.M, sc: 1 };
  const d = (t - 37.6) * 118;
  Y.X = -330 + d; M.X = Y.X - 70;
  walk(Y, d, 0.04); walk(M, d + 0.3 * MH, 0.05); M.pose.hands[1] = HOLD;
  M.draw = (ctx, cam, m) => { const h = handScr(m, 1); pouch(ctx, h[0] + m.s * 0.01, h[1] + m.s * 0.03, m.s, {}); };
  return [Y, M];
}
// the verdict (they stand under the roof, facing right): Yazid, a hand on his chest; Ma'n, the pouch drawn to his chest
const VX = 720;
function yazidVerdict(t) {
  const a = { who: 'Y', X: VX, Y: GY + 2, facing: 1, look: LK.Y, sc: 1 };
  const chest = io(t, 41.5, 42.1), bow = io(t, 41.7, 42.4) * (1 - io(t, 43.3, 43.9) * 0.5);
  a.pose = K.standPose({ lean: 0.02 + 0.04 * bow, hands: [mixP(REST[0], [0.05, -0.6], chest * 0.5), mixP(REST[1], [0.07, -0.67], chest)], headTilt: 0.03 + 0.13 * bow + breathe(t) });
  return a;
}
function maanVerdict(t) {
  const a = { who: 'M', X: VX - 130, Y: GY + 30, facing: 1, look: LK.M, sc: 1 };
  const draw = io(t, 44.7, 45.4), bow = io(t, 45.0, 45.7);
  const hn = mixP(HOLD, [0.08, -0.66], draw), hf = mixP([0.1, -0.58], [0.06, -0.62], draw);
  a.pose = K.standPose({ lean: 0.03 + 0.04 * bow, hands: [hf, hn], headTilt: 0.06 + 0.1 * bow + breathe(t, 1) });
  a.draw = (ctx, cam, m) => { const h = handScr(m, 1); pouch(ctx, h[0] + m.s * 0.005, h[1] + m.s * 0.025, m.s, { rot: -0.1 * draw }); };
  return a;
}
// the end: they turn and walk out together across the court, to the left (home)
function bothOut(t) {
  const Y = yazidVerdict(Math.min(t, 47.6)), M = maanVerdict(Math.min(t, 47.6));
  if (t < 47.8) return [Y, M];
  Y.facing = turn(t, 47.8, 1, -1, 0.35); M.facing = turn(t, 47.95, 1, -1, 0.35);
  const d = Math.max(0, t - 48.3) * 112, dm = Math.max(0, t - 48.4) * 112;
  Y.X = VX - d; M.X = VX - 130 - dm + 60 * io(t, 48.3, 49.3); M.Y = GY + 30 - 46 * io(t, 48.3, 49.6);
  if (t > 48.3) walk(Y, d, 0.04); else Y.pose = K.standPose({ hands: REST });
  if (t > 48.4) { walk(M, dm + 0.3 * MH, 0.05); M.pose.hands[1] = HOLD; }
  return [Y, M];
}

// ------------------------------------------------------------------ the shots
const anchorAbove = (a, dy = 30) => (a && a.s ? [a.sx, Math.max(330, a.sy - a.s * 1.06 - dy)] : null);
const TOPC = [W / 2, 400];                          // narration and the Prophet's ﷺ words: top centre
// cover: the lane at the door, afternoon; Ma'n holds out the open pouch of dinars to his father
function S0(ctx, t) {
  const ts = 29.62 + 0.04 * t;
  const cam = cl(168 + 4 * t, 1.9 + 0.012 * t, 1880);
  laneSet(ctx, cam, ts, todAt(ts), [yazidLane(ts), maanLane(ts)]);
}
// morning over the town: the lane, the roofs, the palms (the narrator's line); the camera cranes down to the door
function S1(ctx, t) {
  const u = K.prog(t, 5.0, 10.9);
  const cam = cl(K.lerp(-420, 20, io(t, 5.0, 10.9)), K.lerp(0.7, 0.92, u), K.lerp(1800, 1640, io(t, 5.0, 10.9)));
  const P = todAt(t);
  laneSet(ctx, cam, t, P, [], { flyAt: [5.6], flyY: 760 });
  soft(ctx, 0.3, (c) => palm(c, cam, t, cam.x - 470 / cam.z, GY + 520, 1250, P, 0.7));
  ANCH.nar = TOPC;
}
// the room: he opens his chest, takes out the pouch, pours the dinars into his palm
function S2a(ctx, t) {
  const cam = cl(kf(t, [[10.6, 70], [14.4, 90]]), kf(t, [[10.6, 1.62], [14.4, 1.86]]), kf(t, [[10.6, 1740], [14.4, 1760]]));
  roomSet(ctx, cam, t, todAt(t));
  ANCH.give = [W / 2, 420];
}
// close: the gold in his palm; he pours it back and ties the pouch
function S2b(ctx, t) {
  const cam = cl(kf(t, [[14.4, 52], [16.6, 60]]), kf(t, [[14.4, 3.2], [16.6, 3.4]]), kf(t, [[14.4, 1680], [16.6, 1700]]));
  roomSet(ctx, cam, t, todAt(t));
  ANCH.give = [W / 2, 420];
}
// the mosque, late morning: he comes in across the court to the man sitting in the shade
function S3a(ctx, t) {
  const cam = cl(kf(t, [[16.6, 60], [19.4, 300]]), kf(t, [[16.6, 1.0], [19.4, 1.22]]), kf(t, [[16.6, 1660], [19.4, 1690]]));
  mosqueSet(ctx, cam, t, todAt(t), [guardSt(t), yazidMosque(t)]);
  ANCH.put = [W / 2, 430];
}
// close: the pouch passes from his hand into the man's hand
function S3b(ctx, t) {
  const cam = cl(kf(t, [[19.4, 520], [20.8, 532]]), kf(t, [[19.4, 2.5], [20.8, 2.66]]), kf(t, [[19.4, 1560], [20.8, 1580]]));
  mosqueSet(ctx, cam, t, todAt(t), [guardSt(t), yazidMosque(t)], { inside: true });
  ANCH.put = [W / 2, 430];
}
// medium: he turns and goes; the man keeps the pouch in his lap
function S3c(ctx, t) {
  const cam = cl(kf(t, [[20.8, 420], [22.4, 300]]), kf(t, [[20.8, 1.4], [22.4, 1.3]]), 1720);
  mosqueSet(ctx, cam, t, todAt(t), [guardSt(t), yazidMosque(t)]);
  ANCH.put = [W / 2, 430];
}
// later (the light has moved): Ma'n comes across the court
function S4a(ctx, t) {
  const cam = cl(kf(t, [[22.4, 140], [23.9, 330]]), kf(t, [[22.4, 1.12], [23.9, 1.26]]), kf(t, [[22.4, 1670], [23.9, 1690]]));
  mosqueSet(ctx, cam, t, todAt(t), [guardSt(t), maanMosque(t)]);
  ANCH.took = [W / 2, 430];
}
// close: the man holds the pouch out to him; he takes it
function S4b(ctx, t) {
  const cam = cl(kf(t, [[23.9, 516], [25.0, 526]]), kf(t, [[23.9, 2.5], [25.0, 2.64]]), kf(t, [[23.9, 1560], [25.0, 1575]]));
  mosqueSet(ctx, cam, t, todAt(t), [guardSt(t), maanMosque(t)], { inside: true });
  ANCH.took = [W / 2, 430];
}
// medium: he goes off with it
function S4c(ctx, t) {
  const cam = cl(kf(t, [[25.0, 400], [26.4, 260]]), kf(t, [[25.0, 1.4], [26.4, 1.3]]), 1720);
  mosqueSet(ctx, cam, t, todAt(t), [guardSt(t), maanMosque(t)]);
  ANCH.took = [W / 2, 430];
}
// the lane: Ma'n walks to his father's door; Yazid steps out
function S5(ctx, t) {
  const cam = cl(kf(t, [[26.4, 600], [28.6, 260], [29.0, 230]]), kf(t, [[26.4, 1.12], [29.0, 1.3]]), kf(t, [[26.4, 1690], [29.0, 1720]]));
  laneSet(ctx, cam, t, todAt(t), [yazidLane(t), maanLane(t)]);
  ANCH.brought = [W / 2, 430];
}
// two-shot: the open pouch; «by Allah, it was not you whom I intended»; Ma'n points to the mosque
function S6(ctx, t) {
  const cam = cl(kf(t, [[29.0, 170], [33.6, 180]]), kf(t, [[29.0, 1.86], [33.6, 2.02]]), kf(t, [[29.0, 1870], [33.6, 1880]]));
  const out = laneSet(ctx, cam, t, todAt(t), [yazidLane(t), maanLane(t)]);
  ANCH.oath = anchorAbove(out.Y, 36);
}
// travelling: the two walk along the lane towards the mosque
function S7a(ctx, t) {
  const d = (t - 33.6) * 118;
  const cam = cl(160 + d + kf(t, [[33.6, 60], [37.6, 140]]), kf(t, [[33.6, 1.22], [37.6, 1.1]]), 1720);
  laneSet(ctx, cam, t, todAt(t), bothLane(t));
  ANCH.case = TOPC;
}
// they come into the mosque, past the palm trunks (tracking)
function S7b(ctx, t) {
  const d = (t - 37.6) * 118;
  const cam = cl(-330 + d + 150, kf(t, [[37.6, 1.05], [41.0, 1.2]]), 1700);
  mosqueSet(ctx, cam, t, todAt(t), bothMosque(t));
  ANCH.case = TOPC;
}
// close: Yazid in the dappled shade (his words are the caption above: the speaker is never shown)
function S8(ctx, t) {
  const cam = cl(kf(t, [[41.0, VX + 6], [44.0, VX + 12]]), kf(t, [[41.0, 3.3], [44.0, 3.45]]), kf(t, [[41.0, 1990], [44.0, 2010]]));
  mosqueSet(ctx, cam, t, todAt(t), [yazidVerdict(t), maanVerdict(t)], { dof: true, sharp: ['Y'], inside: true, lift: 60 });
  ANCH.yazid = TOPC;
}
// close: Ma'n draws the pouch to his chest
function S9(ctx, t) {
  const cam = cl(kf(t, [[44.0, VX - 124], [47.6, VX - 118]]), kf(t, [[44.0, 3.4], [47.6, 3.56]]), kf(t, [[44.0, 2000], [47.6, 2040]]), GY + 30);
  mosqueSet(ctx, cam, t, todAt(t), [yazidVerdict(t), maanVerdict(t)], { dof: true, sharp: ['M'], inside: true, lift: 60 });
  ANCH.man = TOPC;
}
// golden light: the two walk out together across the court; doves fly; the hadith pages come over it
function S10(ctx, t) {
  const u = io(t, 47.6, 58), v = K.prog(t, 58, 68);
  const cam = cl(K.lerp(560, 60, u) - 30 * v, K.lerp(1.3, 0.8, u) - 0.04 * v, K.lerp(1740, 1760, u));
  mosqueSet(ctx, cam, t, todAt(t), bothOut(t), { flyAt: [49.2, 57.5] });
}
const SHOTS = [[0, S0, 0], [5.0, S1, 0.9], [10.6, S2a, 0.5], [14.4, S2b, 0], [16.6, S3a, 0.6], [19.4, S3b, 0], [20.8, S3c, 0], [22.4, S4a, 0.9], [23.9, S4b, 0], [25.0, S4c, 0], [26.4, S5, 0.5], [29.0, S6, 0],
  [33.6, S7a, 0.4], [37.6, S7b, 0.5], [41.0, S8, 0], [44.0, S9, 0], [47.6, S10, 0.6]];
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
