// h6272 «من قال حين يسمع المؤذن: أشهد أن لا إله إلا الله وحده لا شريك له، وأن محمدا عبده ورسوله، رضيت بالله ربا، وبمحمد رسولا،
// وبالإسلام دينا، غفر له ذنبه» (Sa‘d ibn Abi Waqqas; Muslim): STORY EPISODE for a SAYING (everyday situations, no named people,
// no claimed historical event). Built only from the hadith and its HadeethEnc explanation («مَن قال حين يَسمعُ المؤذنَ …»;
// benefit «ترديد هذا الدعاء عند سماع النداء من مُكَفِّرات الذنوب»): a hill town at midday; the call to prayer is heard; men in
// three places pause their work, lay a hand on the chest and say the words (the words are the captions only), then walk to
// the mosque.
//   0  cover: the cloth shop: the merchant and his customer face each other across the counter, each with a hand on his
//      chest; the square minaret stands over the roofs behind them (the title over the sky)
//   1  hook + narrator line: the green valley and the stone town on its hill at noon (NO figure while the narrator speaks)
//   2  the empty square before the mosque, pigeons, the water trough; the camera rises along the square minaret; at the
//      first phrase of the call soft sound arcs go out from its gallery and the pigeons fly off (the muezzin is not shown)
//   3  «من قال حين يسمع المؤذن» the shop: the merchant draws cloth from the bolt for his customer; the call reaches them;
//      his hands stop, both lift their heads (the minaret is in the frame)
//   4  «أشهد أن لا إله إلا الله وحده لا شريك له،» close: his hand leaves the cloth and rests on his chest; then the two men,
//      facing each other, hands on their chests
//   5  «وأن محمدا عبده ورسوله،» a terraced field across the valley: a farmer hoes; he stops, plants the hoe, straightens, hand on
//      his chest; the town and its minaret far behind him
//   6  «رضيت بالله ربا» a lane: an old man leads his donkey loaded with firewood; he stops, hand on his chest
//   7  «وبمحمد رسولا،» the farmer, closer, hand on his chest, the valley behind
//   8  «وبالإسلام دينا،» the shop: the merchant folds the cloth and lays it on the shelf; the two turn towards the lane
//   9  «غفر له ذنبه» the square: the men come from both sides; at the door they leave their sandals and go in
//  10  the mosque and its minaret at noon, the pigeons come back; the hadith page, the source, the brand.
// Never the Prophet ﷺ in any form (his name in the words is text only); nothing for Allah; no glow or light on anyone; men
// who answer face each other or their own work, never an empty frame edge. Faceless adult men only; no women, no children.
// No text here: every string comes from render_data.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX, LO, LOX;
const A = {}, TOPC = [W / 2, 420];

// ------------------------------------------------------------------ the men (distinct, consistent looks)
const LK = {
  Me: { skin: '#b98a64', beard: '#1c1410', robe: '#7c3036', wrap: '#f8f3e8', wrapStyle: 'turban', trousers: '#3a2224' },                      // the cloth merchant
  Cu: { skin: '#c69c7a', beard: '#8e857a', robe: '#e4d8be', robe2: '#4e6688', cloak: true, wrap: '#f4eee0', wrapStyle: 'ghutra', trousers: '#6a5e4c' }, // his customer
  Fa: { skin: '#a87650', beard: '#3a2a1e', robe: '#5a88ae', wrap: '#efe6d0', wrapStyle: 'cap', trousers: '#34485a', rolled: true },          // the farmer
  Ol: { skin: '#b4886a', beard: '#f2eee6', robe: '#3e5e48', wrap: '#f6f2e8', wrapStyle: 'turban', trousers: '#4a4a3a', staff: '#7a5a3a' },    // the old man
  Pa: { skin: '#bd9070', beard: '#4a3a2a', robe: '#a07a52', wrap: '#ece2cc', wrapStyle: 'cap', trousers: '#5a4430' },                          // a passer-by
};

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const REST = [[-0.02, -0.5], [0.02, -0.49]], CHEST = [0.068, -0.655];
const breathe = (t, ph = 0) => 0.006 * Math.sin(t * 1.9 + ph);
const cm = (X, z, hy) => ({ x: X, y: 0, z, hy, cx: W / 2 });
const cl = (X, z, sy, Y = GY) => cm(X, z, sy - Y * z);
function grade(ctx, col, a) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function handScr(a, i) { const h = a.pose._hands?.[i] || a.pose.hands[i]; return [a.sx + a.facing * h[0] * a.s, a.sy + h[1] * a.s]; }
function lerpPose(p, q, u) {
  if (u <= 0) return p; if (u >= 1) return q;
  const L = (a, b) => a.map((v, i) => K.lerp(v, b[i], u));
  return { ...q, hip: L(p.hip, q.hip), lean: K.lerp(p.lean || 0, q.lean || 0, u), feet: p.feet.map((f, i) => L(f, q.feet[i])),
    hands: p.hands.map((h, i) => L(h, q.hands[i])), headTilt: K.lerp(p.headTilt || 0, q.headTilt || 0, u), sway: K.lerp(p.sway || 0, q.sway || 0, u) };
}
// midday: the sun high on the left, short shadows
const LIGHT = { dir: -0.7, rim: '#fff6dc', rimA: 0.5, key: '#fff8e8', keyA: 0.2, amb: '#d8e6ff', ambA: 0.05, shadow: '#262230', tex: 0.12 };
const STONE = '#e0cfab', STONED = '#b8a17a', SHUT = '#3f7a78';

// ------------------------------------------------------------------ the call: one phrase every 2.4 s (soft sound arcs from the gallery)
const PUL = []; for (let k = 0; k < 10; k++) PUL.push(9.9 + 2.4 * k);
const CALL_END = 32.0;
const SIDES = [[-0.75, 0.75], [Math.PI - 0.75, Math.PI + 0.75]];
// thin sound arcs on both sides of (x, y) (never a full circle, never a glow): r0 start radius, sp speed px/s
function rings(ctx, x, y, t, { sp = 520, life = 2.4, a = 0.42, w = 4, col = '#ffffff', r0 = 24, from = -1, until = CALL_END } = {}) {
  ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round';
  for (const p of PUL) {
    if (p < from || p > until) continue;
    const age = t - p;
    if (age < 0 || age > life) continue;
    const u = age / life, r = r0 + sp * age;
    ctx.globalAlpha = a * Math.pow(1 - u, 1.5) * K.sstep(0, 0.1, u); ctx.lineWidth = w * (1 - 0.5 * u);
    for (const [a0, a1] of SIDES) { ctx.beginPath(); ctx.arc(x, y, r, a0, a1); ctx.stroke(); }
  }
  ctx.restore();
}

// ------------------------------------------------------------------ painting (setup)
function wallTex(x, w, h, col, seed, dens = 240) {
  for (let i = 0; i < (w * h) / dens; i++) {
    const cx = K.rnd(i, seed) * w, cy = -K.rnd(i, seed + 1) * h;
    K.dab(x, cx, cy, 18 + K.rnd(i, seed + 2) * 60, 3 + K.rnd(i, seed + 3) * 7, (K.rnd(i, seed + 4) - 0.5) * 0.25, K.shade(col, (K.rnd(i, seed + 5) - 0.5) * 0.14), 0.3, i + seed * 1000, 3);
  }
}
// ashlar courses: long blocks with offset joints
function ashlar(x, x0, w, h, col, seed, ch = 46) {
  x.strokeStyle = K.rgba(K.shade(col, -0.35), 0.16); x.lineWidth = 1.6;
  for (let r = 0, y = -ch; y > -h; y -= ch, r++) {
    x.beginPath(); x.moveTo(x0, y); x.lineTo(x0 + w, y); x.stroke();
    let u = x0 + K.rnd(r, seed) * 90;
    while (u < x0 + w) { x.beginPath(); x.moveTo(u, y); x.lineTo(u, y + ch); x.stroke(); u += 80 + K.rnd(r * 31 + Math.floor(u), seed + 1) * 90; }
  }
}
function pointedArch(x, a, b, spring, top) {
  x.moveTo(a, spring); x.quadraticCurveTo(a + (b - a) * 0.04, top + (spring - top) * 0.25, (a + b) / 2, top);
  x.quadraticCurveTo(b - (b - a) * 0.04, top + (spring - top) * 0.25, b, spring);
}
function roundArch(x, a, b, spring) { x.moveTo(a, spring); x.arc((a + b) / 2, spring, (b - a) / 2, Math.PI, 0); }
// a square minaret (Maghrebi tower): shaft with blind arches, a crenellated gallery, a small lantern with a dome and a finial.
// cx centre, base y, mw width, mh shaft height; returns the gallery floor y
function squareMinaret(x, cx, base, mw, mh, col, hz = null, k = 0) {
  const c = hz ? K.mix(col, hz, k) : col, top = base - mh;
  const g = x.createLinearGradient(cx - mw / 2, 0, cx + mw / 2, 0); g.addColorStop(0, K.shade(c, 0.1)); g.addColorStop(0.55, c); g.addColorStop(1, K.shade(c, -0.16));
  x.fillStyle = g; x.fillRect(cx - mw / 2, top, mw, mh + 2);
  const dk = hz ? K.mix('#8a7254', hz, k) : '#8a7254', win = hz ? K.mix('#2a2420', hz, k * 0.8) : '#2a2420', tile = hz ? K.mix('#3f7a78', hz, k) : '#3f7a78';
  // two tall blind arched panels with a lattice, one above the other; small windows
  for (const [y0, hh] of [[top + mh * 0.12, mh * 0.3], [top + mh * 0.5, mh * 0.3]]) {
    x.fillStyle = K.rgba(dk, 0.35); x.beginPath(); x.moveTo(cx - mw * 0.32, y0 + hh); x.lineTo(cx - mw * 0.32, y0 + mw * 0.3); pointedArch(x, cx - mw * 0.32, cx + mw * 0.32, y0 + mw * 0.3, y0); x.lineTo(cx + mw * 0.32, y0 + hh); x.closePath(); x.fill();
    x.strokeStyle = K.rgba(dk, 0.35); x.lineWidth = Math.max(1, mw * 0.025);
    for (let u = -0.3; u < 0.3; u += 0.12) { x.beginPath(); x.moveTo(cx + u * mw, y0 + mw * 0.35); x.lineTo(cx + (u + 0.12) * mw, y0 + hh); x.stroke(); }
    x.fillStyle = win; x.beginPath(); x.roundRect(cx - mw * 0.07, y0 + hh * 0.42, mw * 0.14, hh * 0.3, [mw * 0.07, mw * 0.07, 1, 1]); x.fill();
  }
  // a band of green tiles under the gallery
  x.fillStyle = tile; x.fillRect(cx - mw / 2, top + mh * 0.035, mw, mh * 0.03);
  // the gallery: a slightly wider platform with merlons
  x.fillStyle = K.shade(c, 0.08); x.fillRect(cx - mw / 2 - mw * 0.08, top - mw * 0.02, mw * 1.16, mw * 0.07);
  for (let u = cx - mw / 2 - mw * 0.06; u < cx + mw / 2 + mw * 0.06; u += mw * 0.2) {
    x.fillStyle = K.shade(c, -0.02); x.beginPath(); x.moveTo(u, top - mw * 0.02); x.lineTo(u, top - mw * 0.16); x.lineTo(u + mw * 0.06, top - mw * 0.22); x.lineTo(u + mw * 0.12, top - mw * 0.16); x.lineTo(u + mw * 0.12, top - mw * 0.02); x.closePath(); x.fill();
  }
  // the lantern
  const lw = mw * 0.46, lh = mw * 0.62, lt = top - mw * 0.02 - lh;
  x.fillStyle = c; x.fillRect(cx - lw / 2, lt, lw, lh);
  x.fillStyle = K.shade(c, -0.14); x.fillRect(cx + lw / 2 - lw * 0.22, lt, lw * 0.22, lh);
  x.fillStyle = win; x.beginPath(); x.roundRect(cx - lw * 0.18, lt + lh * 0.25, lw * 0.36, lh * 0.5, [lw * 0.18, lw * 0.18, 1, 1]); x.fill();
  x.fillStyle = tile; x.beginPath(); x.moveTo(cx - lw / 2 - 2, lt); x.quadraticCurveTo(cx - lw / 2, lt - lw * 0.6, cx, lt - lw * 0.68); x.quadraticCurveTo(cx + lw / 2, lt - lw * 0.6, cx + lw / 2 + 2, lt); x.closePath(); x.fill();
  x.strokeStyle = hz ? K.mix('#b08a40', hz, k) : '#b08a40'; x.lineWidth = Math.max(1.2, mw * 0.03); x.beginPath(); x.moveTo(cx, lt - lw * 0.68); x.lineTo(cx, lt - lw * 1.25); x.stroke();
  x.fillStyle = x.strokeStyle; for (const yy of [lt - lw * 0.86, lt - lw * 1.06]) { x.beginPath(); x.arc(cx, yy, mw * 0.045, 0, K.TAU); x.fill(); }
  return top - mw * 0.02;
}
function paintClouds() {
  return K.paintSky({ w: 2160, h: 900, seed: 63, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.18, y1: 0.82, cover: 0.34, col: '#d6e2ee', lit: '#ffffff', litBottom: 0.3, sx: 620, sy: 80, flat: false } });
}
// the town on its hill across the valley (a distant layer: mountains, the hill, terraces, stone houses, cypresses, the mosque)
const FAR = { w: 3200, h: 1250, MIN: 1960, GAL: -700 };
function hillY(x) { const u = x / FAR.w; return -(150 + 360 * Math.exp(-(((u - 0.6) / 0.3) ** 2)) + 26 * Math.sin(u * 13)); }
function cypress(x, cx, by, hh, col) {
  x.fillStyle = col; x.beginPath(); x.moveTo(cx, by - hh); x.quadraticCurveTo(cx + hh * 0.16, by - hh * 0.55, cx + hh * 0.08, by); x.lineTo(cx - hh * 0.08, by); x.quadraticCurveTo(cx - hh * 0.16, by - hh * 0.55, cx, by - hh); x.fill();
  x.fillStyle = K.rgba('#000000', 0.12); x.beginPath(); x.moveTo(cx, by - hh); x.quadraticCurveTo(cx + hh * 0.16, by - hh * 0.55, cx + hh * 0.08, by); x.lineTo(cx, by); x.closePath(); x.fill();
}
function paintFar(withMosque = true) {
  const { w, h } = FAR, [c, x] = K.mk(w, h);
  x.setTransform(1, 0, 0, 1, 0, h);
  const hz = '#d2e4f0';
  // far mountains
  x.fillStyle = K.mix('#7f98b2', hz, 0.5);
  x.beginPath(); x.moveTo(0, 0); for (let u = 0; u <= w; u += 20) x.lineTo(u, -620 - 190 * K.fbm1(u / 640, 11, 4) - 70 * Math.sin(u / 820)); x.lineTo(w, 0); x.closePath(); x.fill();
  x.fillStyle = K.mix('#8aa48a', hz, 0.45);
  x.beginPath(); x.moveTo(0, 0); for (let u = 0; u <= w; u += 20) x.lineTo(u, -430 - 120 * K.fbm1(u / 520, 17, 4)); x.lineTo(w, 0); x.closePath(); x.fill();
  // the hill and its terraces
  const hill = K.mix('#8ea064', hz, 0.22);
  x.fillStyle = hill; x.beginPath(); x.moveTo(0, 0); for (let u = 0; u <= w; u += 16) x.lineTo(u, hillY(u)); x.lineTo(w, 0); x.closePath(); x.fill();
  x.save(); x.clip();
  for (let k = 0; k < 16; k++) {
    const off = 40 + k * 34;
    x.strokeStyle = K.rgba(K.shade(hill, -0.3), 0.32); x.lineWidth = 3;
    x.beginPath(); for (let u = 0; u <= w; u += 24) { const y = Math.min(-8, hillY(u) + off + 8 * Math.sin(u / 170 + k)); u ? x.lineTo(u, y) : x.moveTo(u, y); } x.stroke();
    x.fillStyle = K.rgba(k % 3 ? '#a8b46c' : '#c8b47a', 0.16);
    x.beginPath(); for (let u = 0; u <= w; u += 24) { const y = Math.min(-8, hillY(u) + off + 8 * Math.sin(u / 170 + k)); u ? x.lineTo(u, y) : x.moveTo(u, y); } for (let u = w; u >= 0; u -= 24) x.lineTo(u, Math.min(-8, hillY(u) + off + 20 + 8 * Math.sin(u / 170 + k))); x.closePath(); x.fill();
  }
  x.restore();
  // houses climbing the hill (far ones first)
  const HS = [];
  for (let i = 0; i < 190; i++) {
    const hx = 260 + K.rnd(i, 501) * 2700, top = hillY(hx), dep = Math.pow(K.rnd(i, 502), 0.8);
    const by = top + 34 + dep * 230;
    if (by > -60 || (withMosque && Math.abs(hx - FAR.MIN) < 190)) continue;
    HS.push({ hx, by, bw: 56 + K.rnd(i, 503) * 84, bh: 44 + K.rnd(i, 504) * 62, i });
  }
  HS.sort((a, b) => a.by - b.by);
  for (const { hx, by, bw, bh, i } of HS) {
    const col = K.mix(K.shade(STONE, (K.rnd(i, 505) - 0.5) * 0.16), hz, 0.3);
    if (K.rnd(i, 509) < 0.18) cypress(x, hx - 14, by, 120 + K.rnd(i, 510) * 60, K.mix('#3e5a3a', hz, 0.3));
    x.fillStyle = col; x.fillRect(hx, by - bh, bw, bh);
    x.fillStyle = K.shade(col, -0.16); x.fillRect(hx + bw - 13, by - bh, 13, bh);
    x.fillStyle = K.shade(col, 0.1); x.fillRect(hx - 2, by - bh - 6, bw + 4, 7);
    for (let k = 0; k < 3; k++) if (K.rnd(i * 5 + k, 506) > 0.42) {
      const wx = hx + 12 + k * (bw - 34) / 2.4, wy = by - bh + 18 + (k % 2) * 10;
      x.fillStyle = K.rnd(i * 5 + k, 507) > 0.6 ? K.mix(SHUT, hz, 0.3) : K.mix('#3a2e24', hz, 0.3); x.beginPath(); x.roundRect(wx, wy, 11, 17, [5, 5, 0, 0]); x.fill();
    }
  }
  // the mosque: its hall with a small dome and the square minaret (at MIN)
  const mb = hillY(FAR.MIN) + 120;
  if (withMosque) {
  const hc = K.mix(STONE, hz, 0.22);
  x.fillStyle = hc; x.fillRect(FAR.MIN - 70, mb - 120, 320, 120);
  x.fillStyle = K.shade(hc, -0.15); x.fillRect(FAR.MIN + 236, mb - 120, 14, 120);
  x.fillStyle = K.shade(hc, 0.08); x.beginPath(); x.ellipse(FAR.MIN + 110, mb - 120, 62, 54, 0, Math.PI, 0); x.fill();
  for (let k = 0; k < 4; k++) { x.fillStyle = K.mix('#2a2420', hz, 0.25); x.beginPath(); x.roundRect(FAR.MIN - 30 + k * 72, mb - 84, 16, 34, [8, 8, 0, 0]); x.fill(); }
  FAR.GAL = squareMinaret(x, FAR.MIN, mb - 100, 66, 470, STONE, hz, 0.2);
  }
  // houses in front of the mosque's foot
  for (let i = 0; i < 9; i++) {
    const hx = FAR.MIN - 260 + i * 66 + K.rnd(i, 520) * 20, by = mb + 40 + K.rnd(i, 521) * 40, bw = 60 + K.rnd(i, 522) * 40, bh = 50 + K.rnd(i, 523) * 30;
    const col = K.mix(K.shade(STONE, (K.rnd(i, 524) - 0.5) * 0.16), hz, 0.3);
    x.fillStyle = col; x.fillRect(hx, by - bh, bw, bh); x.fillStyle = K.shade(col, -0.16); x.fillRect(hx + bw - 12, by - bh, 12, bh);
    x.fillStyle = K.shade(col, 0.1); x.fillRect(hx - 2, by - bh - 6, bw + 4, 7);
  }
  // haze at the bottom
  const hg = x.createLinearGradient(0, -240, 0, 0); hg.addColorStop(0, K.rgba(hz, 0)); hg.addColorStop(1, K.rgba(hz, 0.55));
  x.fillStyle = hg; x.fillRect(0, -240, w, 240);
  return c;
}
function paintPaving() {
  const [c, x] = K.mk(2400, 1500);
  const g = x.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, '#d2c09c'); g.addColorStop(0.3, '#c8b48e'); g.addColorStop(1, '#a8946e');
  x.fillStyle = g; x.fillRect(0, 0, 2400, 1500);
  // flagstones in courses that widen towards the viewer
  let y = 6;
  for (let r = 0; y < 1500; r++) {
    const hh = 14 + y * 0.09, sc = 0.6 + y / 700;
    let u = -K.rnd(r, 801) * 120;
    while (u < 2400) {
      const ww = (70 + K.rnd(r * 97 + Math.floor(u), 802) * 80) * sc;
      x.fillStyle = K.shade('#c8b48e', (K.rnd(r * 97 + Math.floor(u), 803) - 0.5) * 0.14 - y / 9000);
      x.beginPath(); x.roundRect(u + 2, y + 1.5, ww - 4, hh - 3, 3 * sc); x.fill();
      u += ww;
    }
    y += hh;
  }
  const sh = x.createLinearGradient(0, 0, 0, 50); sh.addColorStop(0, K.rgba('#2a1a0e', 0.32)); sh.addColorStop(1, K.rgba('#2a1a0e', 0));
  x.fillStyle = sh; x.fillRect(0, 0, 2400, 50);
  return c;
}
// the field: brown soil with rows of green shoots
function paintField() {
  const [c, x] = K.mk(2400, 1500);
  const g = x.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, '#8a6a46'); g.addColorStop(0.4, '#7a5a3a'); g.addColorStop(1, '#5e4228');
  x.fillStyle = g; x.fillRect(0, 0, 2400, 1500);
  for (let i = 0; i < 900; i++) { const cx = K.rnd(i, 811) * 2400, cy = Math.pow(K.rnd(i, 812), 0.9) * 1500; for (const ox of [-2400, 0, 2400]) K.dab(x, cx + ox, cy, (16 + K.rnd(i, 813) * 50) * (0.6 + cy / 900), 3 + cy / 300, 0, K.shade('#7a5a3a', (K.rnd(i, 814) - 0.5) * 0.25), 0.3, i + 5000, 3); }
  // furrows and the rows of shoots
  for (let r = 0, y = 30; y < 1500; r++, y += 26 + y * 0.12) {
    x.fillStyle = K.rgba('#3a2614', 0.3); x.fillRect(0, y + 6 + y * 0.02, 2400, 3 + y * 0.012);
    const sc = 0.5 + y / 500;
    for (let u = K.rnd(r, 815) * 30; u < 2400; u += (22 + K.rnd(r * 13 + Math.floor(u), 816) * 16) * sc) {
      const hh = (8 + K.rnd(r * 13 + Math.floor(u), 817) * 7) * sc;
      x.strokeStyle = K.shade('#6e9a3e', (K.rnd(r * 13 + Math.floor(u), 818) - 0.5) * 0.3); x.lineWidth = 2.2 * sc; x.lineCap = 'round';
      for (const a of [-0.5, 0, 0.45]) { x.beginPath(); x.moveTo(u, y); x.quadraticCurveTo(u + a * hh * 0.3, y - hh * 0.6, u + a * hh * 0.7, y - hh); x.stroke(); }
    }
  }
  return c;
}
// the cloth shop: an arcade wall, the shop's arch with shelves of cloth, a vine on a beam, a door, a window with shutters
const SH = { x0: -900, w: 1800, h: 470, wh: 430, cx: 860 };
function paintShop() {
  const { w, h, wh, cx } = SH, pad = 10;
  const [c, x] = K.mk((w + 2 * pad) * PS, (h + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, h * PS);
  x.fillStyle = STONE; x.fillRect(0, -wh, w, wh + 6);
  x.save(); x.beginPath(); x.rect(0, -wh, w, wh + 6); x.clip(); wallTex(x, w, wh, STONE, 331, 230); ashlar(x, 0, w, wh, STONE, 332); x.restore();
  x.fillStyle = K.shade(STONE, 0.08); x.fillRect(-4, -wh - 12, w + 8, 14);
  // the shop arch
  const ow = 440, oh = 330;
  const g = x.createLinearGradient(0, -oh, 0, 0); g.addColorStop(0, '#2a1e16'); g.addColorStop(1, '#5a4430');
  x.fillStyle = K.shade(STONE, -0.08); x.beginPath(); x.moveTo(cx - ow / 2 - 18, 0); x.lineTo(cx - ow / 2 - 18, -oh + ow / 2); roundArch(x, cx - ow / 2 - 18, cx + ow / 2 + 18, -oh + ow / 2); x.lineTo(cx + ow / 2 + 18, 0); x.closePath(); x.fill();
  x.fillStyle = g; x.beginPath(); x.moveTo(cx - ow / 2, 0); x.lineTo(cx - ow / 2, -oh + ow / 2); roundArch(x, cx - ow / 2, cx + ow / 2, -oh + ow / 2); x.lineTo(cx + ow / 2, 0); x.closePath(); x.fill();
  // shelves with bolts of cloth seen end-on, and lengths hanging
  const cs = ['#c9553a', '#2f5e8a', '#e2c47a', '#6a4a8a', '#f2ece0', '#3a7a5a', '#a83a4a', '#d8a050'];
  x.save(); x.beginPath(); x.moveTo(cx - ow / 2, 0); x.lineTo(cx - ow / 2, -oh + ow / 2); roundArch(x, cx - ow / 2, cx + ow / 2, -oh + ow / 2); x.lineTo(cx + ow / 2, 0); x.closePath(); x.clip();
  for (let r = 0; r < 3; r++) {
    const sy = -70 - r * 78;
    x.fillStyle = '#6a4a2c'; x.fillRect(cx - ow / 2 + 20, sy, ow - 40, 7);
    for (let k = 0; k < 9; k++) { const bx = cx - ow / 2 + 44 + k * 44, col = cs[(k + r * 3) % cs.length]; x.fillStyle = col; x.beginPath(); x.ellipse(bx, sy - 26, 20, 24, 0, 0, K.TAU); x.fill(); x.strokeStyle = K.rgba('#000000', 0.25); x.lineWidth = 2; x.beginPath(); x.ellipse(bx, sy - 26, 12, 15, 0, 0, K.TAU); x.stroke(); x.beginPath(); x.ellipse(bx, sy - 26, 4, 5, 0, 0, K.TAU); x.stroke(); }
  }
  // the shade inside the shop (the merchant reads against it)
  const sg = x.createLinearGradient(0, -oh, 0, 0); sg.addColorStop(0, K.rgba('#1a120c', 0.62)); sg.addColorStop(1, K.rgba('#1a120c', 0.35));
  x.fillStyle = sg; x.fillRect(cx - ow / 2, -oh - 20, ow, oh + 20);
  x.restore();
  x.fillStyle = '#6a4a2c'; x.fillRect(cx - ow / 2 - 30, -oh - 14, ow + 60, 14);
  for (let k = 0; k < 5; k++) { const hx = cx - ow / 2 - 70 - k * 36, col = cs[(k * 3 + 1) % cs.length]; x.fillStyle = col; x.beginPath(); x.moveTo(hx - 15, -oh + 30); x.lineTo(hx + 15, -oh + 30); x.lineTo(hx + 18, -oh + 220 - k * 14); x.lineTo(hx - 12, -oh + 226 - k * 14); x.closePath(); x.fill(); x.fillStyle = K.rgba('#000000', 0.14); x.fillRect(hx + 6, -oh + 30, 9, 190 - k * 14); }
  x.fillStyle = '#5a3e26'; x.fillRect(cx - ow / 2 - 250, -oh + 24, 210, 7);
  // the vine on a beam along the top of the shop front
  x.fillStyle = '#6a4a2c'; x.fillRect(cx - ow / 2 - 280, -oh - 60, ow + 560, 12);
  for (let i = 0; i < 90; i++) {
    const vx = cx - ow / 2 - 280 + K.rnd(i, 341) * (ow + 560), vy = -oh - 60 + (K.rnd(i, 342) - 0.3) * 50, r = 12 + K.rnd(i, 343) * 14;
    x.fillStyle = K.shade('#4e7a3a', (K.rnd(i, 344) - 0.5) * 0.3); x.beginPath(); x.ellipse(vx, vy, r, r * 0.8, K.rnd(i, 345) * 3, 0, K.TAU); x.fill();
  }
  for (let k = 0; k < 6; k++) { const vx = cx - ow / 2 - 240 + k * 170, vy = -oh - 40; x.fillStyle = '#5a3a5a'; for (let j = 0; j < 7; j++) { x.beginPath(); x.arc(vx + (j % 3 - 1) * 7, vy + Math.floor(j / 3) * 9, 5, 0, K.TAU); x.fill(); } }
  // a door on the left, a window with shutters and a pot of basil on the right
  const dx = cx - 640;
  x.fillStyle = K.shade(STONE, -0.1); x.beginPath(); x.moveTo(dx - 84, 0); x.lineTo(dx - 84, -230); roundArch(x, dx - 84, dx + 84, -230); x.lineTo(dx + 84, 0); x.closePath(); x.fill();
  x.fillStyle = SHUT; x.beginPath(); x.moveTo(dx - 70, 0); x.lineTo(dx - 70, -230); roundArch(x, dx - 70, dx + 70, -230); x.lineTo(dx + 70, 0); x.closePath(); x.fill();
  x.strokeStyle = K.rgba('#000000', 0.25); x.lineWidth = 3; x.beginPath(); x.moveTo(dx, 0); x.lineTo(dx, -296); x.stroke();
  for (const yy of [-60, -150, -230]) { x.beginPath(); x.moveTo(dx - 70, yy); x.lineTo(dx + 70, yy); x.stroke(); }
  x.fillStyle = '#c8a050'; x.beginPath(); x.arc(dx - 14, -120, 5, 0, K.TAU); x.arc(dx + 14, -120, 5, 0, K.TAU); x.fill();
  const wx = cx + 560;
  x.fillStyle = '#2a2420'; x.beginPath(); x.roundRect(wx - 46, -310, 92, 140, [46, 46, 2, 2]); x.fill();
  x.fillStyle = SHUT; x.fillRect(wx - 96, -300, 48, 130); x.fillRect(wx + 48, -300, 48, 130);
  x.strokeStyle = K.rgba('#000000', 0.22); x.lineWidth = 2; for (let k = 0; k < 9; k++) { x.beginPath(); x.moveTo(wx - 96, -292 + k * 14); x.lineTo(wx - 48, -292 + k * 14); x.moveTo(wx + 48, -292 + k * 14); x.lineTo(wx + 96, -292 + k * 14); x.stroke(); }
  x.fillStyle = K.shade(STONE, 0.1); x.fillRect(wx - 60, -172, 120, 10);
  x.fillStyle = '#a8683e'; x.beginPath(); x.moveTo(wx - 22, -172); x.lineTo(wx + 22, -172); x.lineTo(wx + 16, -140); x.lineTo(wx - 16, -140); x.closePath(); x.fill();
  for (let i = 0; i < 26; i++) { x.fillStyle = K.shade('#4e8a3a', (K.rnd(i, 351) - 0.5) * 0.3); x.beginPath(); x.ellipse(wx + (K.rnd(i, 352) - 0.5) * 50, -180 - K.rnd(i, 353) * 40, 7, 5, K.rnd(i, 354) * 3, 0, K.TAU); x.fill(); }
  x.fillStyle = K.shade(STONE, -0.14); x.fillRect(0, -22, w, 22);
  return { c, X0: SH.x0 - pad, Y0: FB - h, w: w + 2 * pad, h: h + 6 };
}
// the lane: two-storey stone houses, an arched passage, a vine, steps up to a door
const LN = { x0: -1200, w: 2400, h: 760, wh: 700 };
function paintLane() {
  const { w, h, wh } = LN, pad = 10;
  const [c, x] = K.mk((w + 2 * pad) * PS, (h + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, h * PS);
  // houses of different heights
  const segs = [[0, 520, 620], [520, 420, 700], [940, 560, 560], [1500, 380, 660], [1880, 520, 600]];
  for (const [s0, sw, sh] of segs) {
    const col = K.shade(STONE, (K.rnd(s0, 361) - 0.5) * 0.1);
    x.fillStyle = col; x.fillRect(s0, -sh, sw, sh + 6);
    x.save(); x.beginPath(); x.rect(s0, -sh, sw, sh + 6); x.clip(); wallTex(x, sw, sh, col, 362 + s0, 230); x.translate(s0, 0); ashlar(x, 0, sw, sh, col, 363 + s0); x.restore();
    x.fillStyle = K.shade(col, 0.08); x.fillRect(s0 - 4, -sh - 12, sw + 8, 14);
    x.fillStyle = K.rgba('#000000', 0.1); x.fillRect(s0 + sw - 10, -sh, 10, sh);
    // upper windows
    for (let k = 0; k < Math.floor(sw / 170); k++) {
      const wx = s0 + 70 + k * 170, wy = -sh + 90;
      x.fillStyle = '#2a2420'; x.beginPath(); x.roundRect(wx, wy, 54, 86, [27, 27, 2, 2]); x.fill();
      x.fillStyle = SHUT; x.fillRect(wx - 30, wy + 6, 28, 80); x.fillRect(wx + 56, wy + 6, 28, 80);
      x.fillStyle = K.shade(col, 0.1); x.fillRect(wx - 10, wy + 86, 74, 7);
    }
  }
  // the arched passage (sabat) in the middle house
  const ax = 520 + 210;
  x.fillStyle = '#4a3a2c'; x.beginPath(); x.moveTo(ax - 120, 0); x.lineTo(ax - 120, -250); roundArch(x, ax - 120, ax + 120, -250); x.lineTo(ax + 120, 0); x.closePath(); x.fill();
  const pg = x.createLinearGradient(0, -370, 0, 0); pg.addColorStop(0, '#5a4a3a'); pg.addColorStop(1, '#a89068');
  x.fillStyle = pg; x.beginPath(); x.moveTo(ax - 96, 0); x.lineTo(ax - 96, -250); roundArch(x, ax - 96, ax + 96, -250); x.lineTo(ax + 96, 0); x.closePath(); x.fill();
  x.fillStyle = K.rgba('#ffe8c0', 0.25); x.fillRect(ax - 60, -120, 120, 120);
  // doors with steps
  for (const dx of [260, 1180, 2120]) {
    x.fillStyle = K.shade(STONE, -0.12); x.beginPath(); x.moveTo(dx - 70, 0); x.lineTo(dx - 70, -200); roundArch(x, dx - 70, dx + 70, -200); x.lineTo(dx + 70, 0); x.closePath(); x.fill();
    x.fillStyle = dx === 1180 ? '#7a4a2c' : SHUT; x.beginPath(); x.moveTo(dx - 56, 0); x.lineTo(dx - 56, -200); roundArch(x, dx - 56, dx + 56, -200); x.lineTo(dx + 56, 0); x.closePath(); x.fill();
    x.strokeStyle = K.rgba('#000000', 0.25); x.lineWidth = 3; x.beginPath(); x.moveTo(dx, 0); x.lineTo(dx, -254); x.stroke();
    x.fillStyle = K.shade(STONE, 0.04); x.fillRect(dx - 90, -16, 180, 16); x.fillStyle = K.shade(STONE, -0.08); x.fillRect(dx - 90, -4, 180, 4);
  }
  // a vine climbing the house on the right
  for (let i = 0; i < 70; i++) {
    const u = K.rnd(i, 371), vx = 1600 + Math.sin(u * 9) * 40 + K.rnd(i, 372) * 120, vy = -40 - u * 560, r = 11 + K.rnd(i, 373) * 12;
    x.fillStyle = K.shade('#4e7a3a', (K.rnd(i, 374) - 0.5) * 0.3); x.beginPath(); x.ellipse(vx, vy, r, r * 0.8, K.rnd(i, 375) * 3, 0, K.TAU); x.fill();
  }
  x.fillStyle = K.shade(STONE, -0.14); x.fillRect(0, -20, w, 20);
  return { c, X0: LN.x0 - pad, Y0: FB - h, w: w + 2 * pad, h: h + 6 };
}
// the mosque: the stone front on the square, an arched door with its leaves open, windows, the square minaret (world X 380)
const MQ = { x0: -1100, w: 2200, h: 1520, wh: 520, MX: 380, MW: 150, MH: 1090 };
function paintMosque() {
  const { w, h, wh } = MQ, pad = 20;
  const [c, x] = K.mk((w + 2 * pad) * PS, (h + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, h * PS);
  const dx = -MQ.x0, mx = dx + MQ.MX;
  // the minaret behind the wall's right part
  MQ.GAL = squareMinaret(x, mx, -wh + 10, MQ.MW, MQ.MH - wh, STONE);
  x.fillStyle = STONE; x.fillRect(0, -wh, w, wh + 6);
  x.save(); x.beginPath(); x.rect(0, -wh, w, wh + 6); x.clip(); wallTex(x, w, wh, STONE, 391, 220); ashlar(x, 0, w, wh, STONE, 392, 50); x.restore();
  // crenellations and a green band
  for (let u = 0; u < w; u += 44) { x.fillStyle = K.shade(STONE, 0.06); x.beginPath(); x.moveTo(u + 4, -wh); x.lineTo(u + 4, -wh - 22); x.lineTo(u + 22, -wh - 34); x.lineTo(u + 40, -wh - 22); x.lineTo(u + 40, -wh); x.closePath(); x.fill(); }
  x.fillStyle = SHUT; x.fillRect(0, -wh + 36, w, 10);
  // the door (world X 0): horseshoe-pointed arch, tile frame, leaves open, the warm shade inside
  const dw = 200, dh = 340;
  x.fillStyle = '#c8b48e'; x.beginPath(); x.moveTo(dx - dw / 2 - 36, 0); x.lineTo(dx - dw / 2 - 36, -dh - 70); x.lineTo(dx + dw / 2 + 36, -dh - 70); x.lineTo(dx + dw / 2 + 36, 0); x.closePath(); x.fill();
  x.strokeStyle = SHUT; x.lineWidth = 6; x.strokeRect(dx - dw / 2 - 30, -dh - 64, dw + 60, dh + 64);
  const dg = x.createLinearGradient(0, -dh, 0, 0); dg.addColorStop(0, '#3a2a1c'); dg.addColorStop(1, '#7a5a3a');
  x.fillStyle = dg; x.beginPath(); x.moveTo(dx - dw / 2, 0); x.lineTo(dx - dw / 2, -dh * 0.66); pointedArch(x, dx - dw / 2, dx + dw / 2, -dh * 0.66, -dh); x.lineTo(dx + dw / 2, 0); x.closePath(); x.fill();
  x.fillStyle = K.rgba('#ffe2b0', 0.16); x.fillRect(dx - dw / 2 + 24, -dh * 0.5, dw - 48, dh * 0.5);
  x.fillStyle = '#8e2f2a'; x.fillRect(dx - dw / 2 + 8, -12, dw - 16, 12);
  for (const s of [-1, 1]) { x.fillStyle = '#2f6a5a'; x.fillRect(dx + s * (dw / 2 - 2) - (s > 0 ? 0 : 26), -dh * 0.66, 26, dh * 0.66); x.fillStyle = K.rgba('#000000', 0.2); for (let k = 0; k < 4; k++) x.fillRect(dx + s * (dw / 2 - 2) - (s > 0 ? 0 : 26) + 4, -dh * 0.62 + k * 52, 18, 3); }
  x.fillStyle = K.shade(STONE, 0.04); x.fillRect(dx - dw / 2 - 50, -18, dw + 100, 18);
  // windows with lattices
  for (const wx of [dx - 470, dx - 270, dx + 200]) {
    x.fillStyle = '#3a2a1c'; x.beginPath(); x.roundRect(wx - 36, -330, 72, 140, [36, 36, 2, 2]); x.fill();
    x.fillStyle = '#c8b088'; x.save(); x.beginPath(); x.roundRect(wx - 30, -324, 60, 128, [30, 30, 2, 2]); x.clip(); x.fillRect(wx - 40, -330, 80, 150);
    x.strokeStyle = '#6a4a30'; x.lineWidth = 3; for (let u = -90; u < 90; u += 13) { x.beginPath(); x.moveTo(wx + u, -330); x.lineTo(wx + u + 70, -190); x.stroke(); x.beginPath(); x.moveTo(wx + u + 70, -330); x.lineTo(wx + u, -190); x.stroke(); }
    x.restore();
  }
  // the minaret's foot continues down the wall (a slight projection)
  const g = x.createLinearGradient(mx - MQ.MW / 2, 0, mx + MQ.MW / 2, 0); g.addColorStop(0, K.shade(STONE, 0.06)); g.addColorStop(1, K.shade(STONE, -0.1));
  x.fillStyle = g; x.fillRect(mx - MQ.MW / 2, -wh, MQ.MW, wh);
  x.fillStyle = K.rgba('#000000', 0.08); x.fillRect(mx + MQ.MW / 2 - 12, -wh, 12, wh);
  x.fillStyle = K.shade(STONE, -0.14); x.fillRect(0, -24, w, 24);
  return { c, X0: MQ.x0 - pad, Y0: FB - h, w: w + 2 * pad, h: h + 6 };
}
// a near olive tree (painted once)
function paintOlive(seed) {
  const [c, x] = K.mk(700, 760);
  x.translate(350, 760);
  x.strokeStyle = '#6a5a48'; x.lineCap = 'round';
  const br = (x0, y0, a, L, wd, d) => {
    const x1 = x0 + Math.cos(a) * L, y1 = y0 + Math.sin(a) * L;
    x.lineWidth = wd; x.beginPath(); x.moveTo(x0, y0); x.quadraticCurveTo((x0 + x1) / 2 + 20 * Math.sin(a * 3), (y0 + y1) / 2, x1, y1); x.stroke();
    if (d > 0) { br(x1, y1, a - 0.5 + K.rnd(d * 7 + L, seed) * 0.3, L * 0.7, wd * 0.62, d - 1); br(x1, y1, a + 0.45 + K.rnd(d * 9 + L, seed + 1) * 0.3, L * 0.68, wd * 0.6, d - 1); }
  };
  br(0, 0, -Math.PI / 2 - 0.1, 220, 46, 3);
  for (let i = 0; i < 420; i++) {
    const a = K.rnd(i, seed + 2) * K.TAU, r = Math.sqrt(K.rnd(i, seed + 3)), cx = Math.cos(a) * r * 300, cy = -440 + Math.sin(a) * r * 210;
    x.fillStyle = K.shade(K.rnd(i, seed + 4) > 0.5 ? '#6e7e5a' : '#56664a', (K.rnd(i, seed + 5) - 0.5) * 0.3 - (cy + 440) / 900);
    x.beginPath(); x.ellipse(cx, cy, 16 + K.rnd(i, seed + 6) * 14, 6 + K.rnd(i, seed + 7) * 5, K.rnd(i, seed + 8) * 3, 0, K.TAU); x.fill();
  }
  for (let i = 0; i < 90; i++) { const a = K.rnd(i, seed + 9) * K.TAU, r = Math.sqrt(K.rnd(i, seed + 10)), cx = Math.cos(a) * r * 280 - 40, cy = -480 + Math.sin(a) * r * 180; x.fillStyle = K.rgba('#e8f0d0', 0.35); x.beginPath(); x.ellipse(cx, cy, 12, 4, K.rnd(i, seed + 11) * 3, 0, K.TAU); x.fill(); }
  return c;
}
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H); [LO, LOX] = K.mk(W / 2, H / 2);
  A.clouds = paintClouds();
  A.far = paintFar(true);
  A.farN = paintFar(false);
  { const [c, x] = K.mk(FAR.w * 0.55, FAR.h * 0.55); x.drawImage(A.far, 0, 0, c.width, c.height); A.farS = c; }
  A.paving = paintPaving();
  A.field = paintField();
  A.shop = paintShop();
  A.lane = paintLane();
  A.mosque = paintMosque();
  A.olive = [paintOlive(901), paintOlive(931)];
}

// ------------------------------------------------------------------ sky and the generic set
function sky(ctx, cam, t) {
  const hz = cam.hy - 40 * cam.z, g = ctx.createLinearGradient(0, hz - 1700, 0, hz + 30);
  g.addColorStop(0, '#2f6cb6'); g.addColorStop(0.5, '#6fa6da'); g.addColorStop(0.85, '#bcdaee'); g.addColorStop(1, '#dcecf4');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const c = A.clouds, cw = c.width, drift = -(t * 11 + cam.x * 0.03);
  ctx.save(); ctx.globalAlpha = 0.85; for (let x = ((drift % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(c, x, hz - 1550, cw, c.height); ctx.restore();
}
// the far town layer at world X fx, raised by `lift` above the near walls; p parallax; small: the far version across the valley
function far(ctx, cam, fx, lift, p = 0.5, small = false, plain = false) {
  const c = plain ? A.farN : small ? A.farS : A.far;
  K.drawLayer(ctx, cam, { variants: [c], p, x0: fx, y0: FB - lift - c.height, tile: plain }, 0);
}
function farPt(cam, fx, lift, p = 0.5, small = false) {
  const s = small ? 0.55 : 1;
  return K.proj(cam, fx + FAR.MIN * s, FB - lift + FAR.GAL * s, p);
}
function sprite(ctx, cam, S) { const [x0, y0, z] = K.proj(cam, S.X0, S.Y0, 1); ctx.drawImage(S.c, x0, y0, S.w * z, S.h * z); }
function ground(ctx, cam, c) { K.drawLayer(ctx, cam, { variants: [c], p: 1, x0: -1200, y0: FB - 4, tile: true }, 0); }
function castShadow(ctx, sx, sy, s, al = 1) {
  ctx.save(); ctx.globalAlpha = 0.16 * al; ctx.translate(sx, sy); ctx.transform(1, 0, 0.45, 0.08, 0, 0);
  ctx.drawImage(K.glowSprite('#1a0e06'), -s * 0.18, -s, s * 0.36, s); ctx.restore();
}
function drawMan(ctx, cam, a, L = LIGHT) {
  const [x, y, z] = K.proj(cam, a.X, a.Y, 1), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  a.sx = x; a.sy = y; a.s = s;
  if (x < -s || x > W + s || al <= 0.01) return a;
  if (!a.noShadow) castShadow(ctx, x, y, s, al);
  K.figure(ctx, x, y, s, a.facing, a.pose, a.look, L, { shadowA: 0.36 * al, alpha: al });
  return a;
}
function layer(list) { list.sort((p, q) => p.Y - q.Y); for (const it of list) it.f(); }
function finish(ctx, t) {
  grade(ctx, '#fff2dc', 0.08);
  K.motes(ctx, t, { n: 16, y0: 500, y1: 1750, col: '#fffbe8', a: 0.18, r: [1.2, 2.6], rise: 6, seed: 61 });
}
function olive(ctx, cam, X, Y, sc, i, t) {
  const c = A.olive[i % 2], [x, y, z] = K.proj(cam, X, Y, 1), w = c.width * sc * z, h = c.height * sc * z;
  if (x + w < -40 || x - w > W + 40) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(0.006 * Math.sin(t * 0.9 + i)); ctx.drawImage(c, -w / 2, -h, w, h); ctx.restore();
}

// the hand laid flat on the chest, drawn clearly over the figure's near hand (the back of the hand, fingers towards the heart)
function chestHand(ctx, a, k) {
  if (!a.sx || !(k > 0.05) || (a.alpha ?? 1) < 0.05) return;
  const h = handScr(a, 1), s = a.s, f = a.facing, skin = a.look.skin, line = K.shade(skin, -0.42);
  ctx.save(); ctx.globalAlpha = Math.min(1, k * 1.6) * (a.alpha ?? 1); ctx.translate(h[0] - f * 0.01 * s, h[1] - 0.004 * s); ctx.scale(f, 1); ctx.rotate(0.55);
  ctx.fillStyle = line; ctx.beginPath(); ctx.ellipse(-0.006 * s, 0, 0.05 * s, 0.029 * s, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = skin; ctx.beginPath(); ctx.ellipse(-0.006 * s, 0, 0.045 * s, 0.0245 * s, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.shade(skin, 0.12); ctx.beginPath(); ctx.ellipse(0.004 * s, -0.008 * s, 0.025 * s, 0.009 * s, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.rgba(line, 0.75); ctx.lineWidth = Math.max(1, 0.0045 * s); ctx.lineCap = 'round';
  for (const d of [-0.011, 0, 0.011]) { ctx.beginPath(); ctx.moveTo(-0.018 * s, d * s); ctx.lineTo(-0.046 * s, d * 1.15 * s); ctx.stroke(); }
  ctx.restore();
}
// ------------------------------------------------------------------ pigeons
function bird(ctx, x, y, s, flap, f = 1, col = '#e8e6e2') {
  ctx.save(); ctx.translate(x, y); ctx.scale(f, 1);
  ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, 0, 9 * s, 4.5 * s, -0.1, 0, K.TAU); ctx.fill();
  ctx.beginPath(); ctx.arc(8 * s, -3 * s, 3.2 * s, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.shade(col, -0.25);
  ctx.beginPath(); ctx.moveTo(-2 * s, -1 * s); ctx.quadraticCurveTo(-6 * s, -14 * s * flap, -14 * s, -16 * s * flap); ctx.quadraticCurveTo(-8 * s, -4 * s, 3 * s, 0); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-8 * s, 0); ctx.lineTo(-15 * s, -2 * s); ctx.lineTo(-15 * s, 2 * s); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// pigeons on the ground pecking (world positions)
const GROUND_P = [[-520, GY + 30], [-460, GY + 46], [-380, GY + 24], [230, GY + 40], [300, GY + 22], [-640, GY + 56]];
function peckers(ctx, cam, t, from = -1, until = 1e9) {
  for (const [k, [X, Y]] of GROUND_P.entries()) {
    if (t < from || t > until) continue;
    const [x, y, z] = K.proj(cam, X + 8 * Math.sin(t * 0.4 + k), Y, 1), peck = Math.max(0, Math.sin(t * 3 + k * 1.7)) ** 6;
    ctx.save(); ctx.translate(x, y - 6 * z); ctx.rotate(0.35 * peck); bird(ctx, 0, 0, 1.4 * z, 0.1, k % 2 ? 1 : -1, k % 3 ? '#cfcac4' : '#9a9aa4'); ctx.restore();
  }
}
// pigeons on the minaret gallery; at `off` they take off and circle away; at `back` they return
function galleryBirds(ctx, cam, t, off = 9.95, back = 1e9) {
  const [gx, gy, z] = K.proj(cam, MQ.MX, FB - MQ.h + (MQ.h + MQ.GAL) - MQ.MW * 0.22, 1);
  for (let k = 0; k < 5; k++) {
    const sx = gx + (k - 2) * 26 * z, sy = gy;
    let x = sx, y = sy, flap = 0.1, f = k % 2 ? 1 : -1;
    const u = t - off - k * 0.08;
    if (u > 0 && t < back) {
      const a = u * (0.9 + 0.1 * k) + k, R = (80 + 60 * u) * z;
      x = sx + Math.sin(a) * R * (k % 2 ? 1 : -1) + u * 40 * z * (k - 2); y = sy - u * 70 * z - Math.sin(a * 0.7) * 30 * z;
      flap = Math.sin(t * 14 + k * 2); f = Math.cos(a) * (k % 2 ? 1 : -1) > 0 ? 1 : -1;
    }
    if (y < -60) continue;
    bird(ctx, x, y, 1.1 * Math.max(0.5, z), flap, f);
  }
}
// pigeons wheeling around the minaret (far, small)
function wheeling(ctx, cam, t, n = 6, a0 = 0) {
  const [mx, my, z] = K.proj(cam, MQ.MX, FB - MQ.h + (MQ.h + MQ.GAL) - 80, 1);
  for (let k = 0; k < n; k++) {
    const a = t * 0.5 + k * 1.05 + a0, r = (230 + 40 * Math.sin(k * 2.1)) * z, x = mx + Math.cos(a) * r, y = my + Math.sin(a) * r * 0.3 - 40 * z;
    bird(ctx, x, y, 0.9 * Math.max(0.6, z), Math.sin(t * 12 + k * 2), Math.sin(a) > 0 ? -1 : 1);
  }
}

// ------------------------------------------------------------------ props
function trough(ctx, cam, t, X, Y) {
  const p = (x, y) => K.proj(cam, x, y, 1), z = cam.z, [x0, y0] = p(X - 110, Y), [x1] = p(X + 110, Y), top = y0 - 70 * z;
  ctx.save(); ctx.globalAlpha = 0.3; ctx.drawImage(K.glowSprite('#000000'), x0 - 20 * z, y0 - 10 * z, x1 - x0 + 40 * z, 20 * z); ctx.restore();
  // the wall spout behind
  const [sx, sy] = p(X, Y - 170);
  ctx.fillStyle = K.shade(STONE, -0.06); ctx.beginPath(); ctx.roundRect(sx - 60 * z, sy - 60 * z, 120 * z, 160 * z, [60 * z, 60 * z, 0, 0]); ctx.fill();
  ctx.fillStyle = SHUT; ctx.fillRect(sx - 44 * z, sy - 10 * z, 88 * z, 10 * z);
  ctx.fillStyle = '#9a8a6a'; ctx.fillRect(sx - 6 * z, sy + 30 * z, 12 * z, 22 * z);
  // the water falling from the spout
  ctx.strokeStyle = K.rgba('#e8f4ff', 0.8); ctx.lineWidth = 4 * z; ctx.beginPath(); ctx.moveTo(sx, sy + 52 * z); ctx.quadraticCurveTo(sx + 4 * z, (sy + top) / 2 + 30 * z, sx + 6 * z, top + 6 * z); ctx.stroke();
  for (let k = 0; k < 5; k++) { const ph = (t * 1.6 + k / 5) % 1; ctx.fillStyle = K.rgba('#ffffff', 0.8 * (1 - ph)); ctx.beginPath(); ctx.arc(sx + 4 * z + Math.sin(k * 3) * 4 * z, K.lerp(sy + 60 * z, top + 4 * z, ph), 2.2 * z, 0, K.TAU); ctx.fill(); }
  // the basin
  const g = ctx.createLinearGradient(0, top, 0, y0); g.addColorStop(0, '#d8c8a4'); g.addColorStop(1, '#a8946e');
  ctx.fillStyle = g; ctx.fillRect(x0, top, x1 - x0, y0 - top);
  ctx.fillStyle = '#6a9ab0'; ctx.fillRect(x0 + 8 * z, top + 2 * z, x1 - x0 - 16 * z, 8 * z);
  for (let k = 0; k < 3; k++) { const ph = (t * 0.8 + k / 3) % 1; ctx.strokeStyle = K.rgba('#ffffff', 0.5 * (1 - ph)); ctx.lineWidth = 1.5 * z; ctx.beginPath(); ctx.ellipse(sx + 6 * z, top + 6 * z, 10 * z + ph * 40 * z, 2 * z + ph * 3 * z, 0, 0, K.TAU); ctx.stroke(); }
  ctx.fillStyle = K.shade(STONE, 0.1); ctx.fillRect(x0 - 4 * z, top - 6 * z, x1 - x0 + 8 * z, 8 * z);
}
// sandals left at the mosque's threshold (one pair per man who has gone in)
function sandals(ctx, cam, n) {
  for (let k = 0; k < n; k++) {
    const [x, y, z] = K.proj(cam, -70 + k * 38 + (k % 2) * 6, FB + 14 + (k % 2) * 6, 1);
    ctx.fillStyle = k % 2 ? '#5a3a24' : '#7a4a2c';
    for (const d of [-7, 7]) { ctx.beginPath(); ctx.ellipse(x + d * z, y, 5.5 * z, 13 * z, 0.15, 0, K.TAU); ctx.fill(); }
  }
}

// ------------------------------------------------------------------ the shop (world X 0 = the counter's middle)
const CTR = { X0: -170, X1: 110, Y: GY - 28, top: 150 };
const HEAR_S = 11.0;
const CLOTH = '#2f4e8a', CLOTH2 = '#d8b45a';
// the merchant: draws cloth from the bolt (period 1.6 s) until he hears the call; holds it; lays it down; hand on chest;
// later (29.6) folds it and puts it on the shelf behind him, then comes round to go out with his customer
function stateMe(t) {
  const a = { who: 'Me', look: LK.Me, X: -90, Y: GY - 62, facing: 1, sc: 1 };
  const bolt = [0.27, -0.42], out = [0.47, -0.66];
  let hf = [0.22, -0.42], hn = bolt, tilt = 0.12, lean = 0.06, cloth = 0;
  if (t < HEAR_S) {
    const ph = ((t + 0.3) % 1.6) / 1.6, u = ph < 0.55 ? io(ph, 0, 0.55) : 1 - io(ph, 0.62, 1);
    hn = mixP(bolt, out, u); cloth = u;
  } else {
    const ph0 = ((HEAR_S + 0.3) % 1.6) / 1.6, u0 = ph0 < 0.55 ? io(ph0, 0, 0.55) : 1 - io(ph0, 0.62, 1);
    const held = mixP(bolt, out, u0);
    // he holds still and lifts his head (11.0-11.6), lays the cloth on the counter (13.9-14.6), hand to the chest (14.6-15.4)
    const lay = io(t, 13.9, 14.6), chest = io(t, 14.6, 15.4);
    hn = mixP(mixP(held, [0.36, -0.42], lay), CHEST, chest); cloth = u0 * (1 - lay);
    hf = mixP([0.22, -0.42], REST[0], io(t, 14.3, 15.0));
    tilt = K.lerp(0.12, -0.1, io(t, HEAR_S, HEAR_S + 0.6));
    tilt = K.lerp(tilt, 0.05, io(t, 15.0, 15.8));
    lean = K.lerp(0.06, 0.0, io(t, 14.4, 15.2));
    if (t >= 29.6) {
      // the hand comes down, he folds the cloth (29.7-30.6) and turns to the shelf to put it away (30.6-31.6)
      const dn = io(t, 29.6, 30.0), fold = io(t, 29.8, 30.7);
      hn = mixP(mixP(CHEST, [0.32, -0.44], dn), [0.2, -0.5], fold); hf = mixP(REST[0], [0.16, -0.48], fold);
      tilt = 0.12; lean = 0.05;
      a.folded = fold;
      if (t >= 30.7) { a.facing = -1; const up = io(t, 30.8, 31.4); hn = mixP([0.2, -0.5], [0.24, -0.78], pulse(t, 30.8, 31.2, 31.4, 31.9)); hf = mixP([0.16, -0.48], REST[0], up); a.toShelf = io(t, 31.0, 31.3); }
      if (t >= 31.9) { a.facing = 1; hn = REST[1]; hf = REST[0]; tilt = 0.02; }
    }
  }
  a.cloth = cloth;
  a.chestK = t < HEAR_S ? 0 : io(t, 14.6, 15.4) * (1 - io(t, 29.6, 30.0));
  a.pose = K.standPose({ lean, hands: [hf, hn], headTilt: tilt + breathe(t) });
  if (t >= 32.0) { const d = (t - 32.0) * 150; a.X = -90 + d; a.Y = K.lerp(GY - 62, GY + 30, io(t, 32.0, 33.2)); a.pose = K.walkPose(d / MH, { lean: 0.05 }); }
  return a;
}
// the customer: watches, lifts his head at the call, hand on chest (14.9), then waits and goes out with the merchant
function stateCu(t) {
  const a = { who: 'Cu', look: LK.Cu, X: 230, Y: GY + 14, facing: -1, sc: 1 };
  let hn = [0.12, -0.46], hf = REST[0], tilt = 0.1;
  if (t >= HEAR_S + 0.25) {
    tilt = K.lerp(0.1, -0.1, io(t, HEAR_S + 0.25, HEAR_S + 0.85));
    const chest = io(t, 14.9, 15.7);
    hn = mixP([0.12, -0.46], CHEST, chest); tilt = K.lerp(tilt, 0.05, io(t, 15.3, 16.1));
    if (t >= 29.8) { hn = mixP(CHEST, REST[1], io(t, 29.8, 30.3)); tilt = 0.08; }
  }
  a.chestK = io(t, 14.9, 15.7) * (1 - io(t, 29.8, 30.3));
  a.pose = K.standPose({ hands: [hf, hn], headTilt: tilt + breathe(t, 1.3) });
  if (t >= 32.3) { const d = (t - 32.3) * 150; a.X = 230 + d; a.facing = 1; a.pose = K.walkPose(d / MH, { lean: 0.05 }); }
  return a;
}
function shopSet(ctx, cam, t, o = {}) {
  sky(ctx, cam, t);
  const lift = o.lift ?? 20;
  far(ctx, cam, SF, lift);
  ground(ctx, cam, A.paving);
  const Me = stateMe(t), Cu = stateCu(t);
  const list = [{ Y: FB - 2, f: () => sprite(ctx, cam, A.shop) }];
  list.push({ Y: Me.Y, f: () => { drawMan(ctx, cam, Me); chestHand(ctx, Me, Me.chestK); clothBand(ctx, cam, t, Me); } });
  list.push({ Y: CTR.Y, f: () => counter(ctx, cam, t, Me) });
  list.push({ Y: Cu.Y, f: () => { drawMan(ctx, cam, Cu); chestHand(ctx, Cu, Cu.chestK); } });
  if (o.passer) { const P = passer(t, o.passer); list.push({ Y: P.Y, f: () => drawMan(ctx, cam, P) }); }
  layer(list);
  const fp = farPt(cam, SF, lift);
  if (o.rings !== false) rings(ctx, fp[0], fp[1], t, { sp: 300, a: 0.36, w: 3, r0: 18, from: o.from ?? -1 });
  finish(ctx, t);
}
const SF = -1650;   // the shop's far layer: the minaret over the roofs, right of the shop
function passer(t, [X0, t0, v]) {
  const a = { who: 'Pa', look: LK.Pa, Y: GY + 70, facing: Math.sign(v), sc: 1.03 };
  const d = Math.abs(v) * Math.max(0, t - t0); a.X = X0 + Math.sign(v) * d; a.pose = K.walkPose(d / MH, { lean: 0.05 });
  return a;
}
function counter(ctx, cam, t, Me) {
  const p = (X, Y) => K.proj(cam, X, Y, 1), z = cam.z;
  const [x0, y0] = p(CTR.X0, CTR.Y), [x1] = p(CTR.X1, CTR.Y), top = y0 - CTR.top * z;
  ctx.save(); ctx.globalAlpha = 0.3; ctx.drawImage(K.glowSprite('#000000'), x0 - 20 * z, y0 - 10 * z, x1 - x0 + 40 * z, 20 * z); ctx.restore();
  const g = ctx.createLinearGradient(0, top, 0, y0); g.addColorStop(0, '#9a7448'); g.addColorStop(1, '#6a4a2c');
  ctx.fillStyle = g; ctx.fillRect(x0, top + 10 * z, x1 - x0, y0 - top - 10 * z);
  ctx.fillStyle = '#b08a5a'; ctx.fillRect(x0 - 8 * z, top, x1 - x0 + 16 * z, 12 * z);
  ctx.strokeStyle = K.rgba('#3a2414', 0.4); ctx.lineWidth = 2 * z; for (let u = x0 + 30 * z; u < x1; u += 40 * z) { ctx.beginPath(); ctx.moveTo(u, top + 14 * z); ctx.lineTo(u, y0); ctx.stroke(); }
  // the bolt of cloth lying on the counter (end towards the customer), a second folded piece
  const [bx] = p(-20, 0), bw = 120 * z, bh = 30 * z;
  ctx.fillStyle = CLOTH; ctx.beginPath(); ctx.roundRect(bx - bw / 2, top - bh, bw, bh, bh / 2); ctx.fill();
  ctx.fillStyle = CLOTH2; ctx.fillRect(bx - bw / 2 + 10 * z, top - bh * 0.62, bw - 20 * z, 4 * z);
  ctx.fillStyle = K.shade(CLOTH, 0.15); ctx.beginPath(); ctx.ellipse(bx + bw / 2 - 2 * z, top - bh / 2, 8 * z, bh / 2, 0, 0, K.TAU); ctx.fill();
  const [fx] = p(-120, 0);
  if (!(Me.folded > 0.5)) { ctx.fillStyle = '#c9553a'; ctx.fillRect(fx - 36 * z, top - 16 * z, 72 * z, 16 * z); ctx.fillStyle = K.shade('#c9553a', -0.2); ctx.fillRect(fx - 36 * z, top - 5 * z, 72 * z, 5 * z); }
  // the length laid down (after he lays it, until he folds it away)
  const lay = io(t, 13.9, 14.6) * (1 - io(t, 29.8, 30.6));
  if (lay > 0.02) {
    ctx.save(); ctx.globalAlpha = Math.min(1, lay * 2); ctx.fillStyle = CLOTH;
    const [lx] = p(40, 0), lw = 120 * z * (1 - 0.5 * io(t, 29.8, 30.6));
    ctx.beginPath(); ctx.moveTo(bx + bw / 2, top - 4 * z); ctx.lineTo(lx + lw * 0.5, top - 6 * z); ctx.quadraticCurveTo(lx + lw * 0.6, top + 30 * z, lx + lw * 0.52, top + 60 * z); ctx.lineTo(lx + lw * 0.36, top + 58 * z); ctx.quadraticCurveTo(lx + lw * 0.42, top + 20 * z, lx + lw * 0.3, top); ctx.lineTo(bx + bw / 2, top); ctx.closePath(); ctx.fill();
    ctx.fillStyle = CLOTH2; ctx.fillRect(bx + bw / 2, top - 4 * z, lx + lw * 0.5 - bx - bw / 2, 3 * z);
    ctx.restore();
  }
}
// the length of cloth between the bolt and his near hand while he measures it out
function clothBand(ctx, cam, t, Me) {
  if (!(Me.cloth > 0.02) || !Me.sx) return;
  const z = cam.z, [bx, by] = K.proj(cam, -20 + 60, CTR.Y - CTR.top - 16, 1), h = handScr(Me, 1);
  ctx.save(); ctx.fillStyle = CLOTH; ctx.strokeStyle = CLOTH2; ctx.lineWidth = 3 * z;
  const mx = (bx + h[0]) / 2, my = Math.max(by, h[1]) + 30 * z * (1 - Me.cloth);
  ctx.beginPath(); ctx.moveTo(bx, by - 14 * z); ctx.quadraticCurveTo(mx, my - 14 * z, h[0], h[1] - 10 * z); ctx.lineTo(h[0] + 4 * z, h[1] + 14 * z); ctx.quadraticCurveTo(mx, my + 16 * z, bx, by + 10 * z); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(bx, by - 6 * z); ctx.quadraticCurveTo(mx, my - 4 * z, h[0], h[1] - 2 * z); ctx.stroke();
  ctx.restore();
}

// ------------------------------------------------------------------ close: the merchant's hand leaves the cloth and rests on his chest
// (no head in the frame: the chest from the collar down, his right hand laid on the left of his chest)
function chestClose(ctx, t, o) {
  LOX.setTransform(1, 0, 0, 1, 0, 0); LOX.globalAlpha = 1; LOX.globalCompositeOperation = 'source-over'; LOX.filter = 'none';
  LOX.save(); LOX.scale(0.5, 0.5); shopSet(LOX, cl(560, 1.7, 2350), t, { rings: false }); LOX.restore();
  ctx.save(); ctx.filter = 'blur(16px)'; ctx.drawImage(LO, -40, -40, W + 80, H + 80); ctx.restore();
  const robe = o.robe, skin = o.skin, line = K.shade(skin, -0.42), u = o.u, bob = 5 * Math.sin(t * 1.7), zoom = 1 + 0.025 * u;
  ctx.save(); ctx.translate(W / 2, H * 0.55); ctx.scale(zoom, zoom); ctx.translate(-W / 2, -H * 0.55 + bob);
  // the chest: shoulders across the top, the robe filling the frame
  const rg = ctx.createLinearGradient(0, 0, W, 0); rg.addColorStop(0, K.shade(robe, 0.2)); rg.addColorStop(0.5, robe); rg.addColorStop(1, K.shade(robe, -0.34));
  ctx.fillStyle = rg; ctx.beginPath(); ctx.moveTo(-60, H + 60); ctx.lineTo(-60, 330); ctx.bezierCurveTo(60, 270, 240, 236, 400, 228); ctx.lineTo(700, 228);
  ctx.bezierCurveTo(860, 236, 1020, 270, W + 60, 330); ctx.lineTo(W + 60, H + 60); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#fff2da', 0.3); ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(-60, 334); ctx.bezierCurveTo(60, 274, 240, 240, 400, 232); ctx.stroke();
  ctx.save(); ctx.globalAlpha = 0.1; ctx.globalCompositeOperation = 'source-atop'; ctx.drawImage(K.TEX.brush, 0, 200, 1080, 1080); ctx.drawImage(K.TEX.brush, 0, 1280, 1080, 1080); ctx.restore();
  // the collar: a round neckline with an inner white tunic, and the placket with gold thread
  ctx.fillStyle = '#f2ece0'; ctx.beginPath(); ctx.moveTo(420, 230); ctx.quadraticCurveTo(550, 360, 680, 230); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba(K.shade(robe, -0.45), 0.7); ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(410, 228); ctx.quadraticCurveTo(550, 372, 690, 228); ctx.stroke();
  ctx.strokeStyle = '#c9a24a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(550, 330); ctx.lineTo(556, 900); ctx.stroke();
  ctx.setLineDash([10, 12]); ctx.lineWidth = 3; for (const d of [-14, 14]) { ctx.beginPath(); ctx.moveTo(550 + d, 336); ctx.lineTo(556 + d, 880); ctx.stroke(); } ctx.setLineDash([]);
  // folds
  ctx.strokeStyle = K.rgba(K.shade(robe, -0.45), 0.45); ctx.lineWidth = 8; ctx.lineCap = 'round';
  for (const [x0, y0, x1, y1] of [[200, 640, 240, 1700], [900, 560, 960, 1500], [420, 1100, 460, 1880]]) { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2 + 30, (y0 + y1) / 2, x1, y1); ctx.stroke(); }
  // his left hand with the cloth goes down out of the frame (right, below)
  const cloth = 1 - io(u, 0, 0.9);
  if (cloth > 0.01) {
    const cy = K.lerp(1380, 2100, 1 - cloth);
    ctx.fillStyle = CLOTH; ctx.beginPath(); ctx.moveTo(800, cy); ctx.quadraticCurveTo(940, cy + 60, W + 40, cy + 20); ctx.lineTo(W + 40, cy + 170); ctx.quadraticCurveTo(940, cy + 210, 800, cy + 150); ctx.closePath(); ctx.fill();
    ctx.fillStyle = CLOTH2; ctx.fillRect(800, cy + 64, 300, 8);
    ctx.fillStyle = K.shade(skin, -0.08); ctx.beginPath(); ctx.ellipse(800, cy + 76, 72, 58, 0.3, 0, K.TAU); ctx.fill();
  }
  // his right hand rises from below-left and settles flat on the left of his chest, fingers towards his heart side
  const up = io(u, 0.2, 1.4), settle = pulse(u, 1.3, 1.5, 1.6, 2.0);
  const hx = K.lerp(330, 560, up), hy = K.lerp(H + 220, 900, up) + 10 * settle, ang = K.lerp(1.15, 0.1, up);
  // the forearm in its sleeve (darker, with a lit edge) and the white cuff of the undershirt
  const ex = hx - 360, ey = hy + 560;
  ctx.fillStyle = K.shade(robe, -0.2); ctx.beginPath();
  ctx.moveTo(hx - 70, hy - 70); ctx.quadraticCurveTo(hx - 220, hy + 60, ex - 140, ey); ctx.lineTo(ex + 130, ey + 90); ctx.quadraticCurveTo(hx - 90, hy + 170, hx - 40, hy + 80); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#fff2da', 0.28); ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(hx - 74, hy - 66); ctx.quadraticCurveTo(hx - 224, hy + 64, ex - 144, ey + 4); ctx.stroke();
  ctx.save(); ctx.translate(hx - 60, hy + 6); ctx.rotate(ang + 0.2); ctx.fillStyle = '#efe8da'; ctx.beginPath(); ctx.roundRect(-26, -80, 40, 160, 16); ctx.fill(); ctx.restore();
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(ang); ctx.scale(-640, 640);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const g = ctx.createLinearGradient(0, -0.15, 0, 0.15); g.addColorStop(0, K.shade(skin, 0.16)); g.addColorStop(1, K.shade(skin, -0.12));
  ctx.fillStyle = g; ctx.strokeStyle = line; ctx.lineWidth = 0.01;
  ctx.beginPath(); ctx.moveTo(0.06, -0.13); ctx.quadraticCurveTo(-0.1, -0.15, -0.2, -0.12); ctx.lineTo(-0.22, 0.12); ctx.quadraticCurveTo(-0.06, 0.15, 0.08, 0.12); ctx.quadraticCurveTo(0.14, 0.0, 0.06, -0.13); ctx.closePath(); ctx.fill(); ctx.stroke();
  for (let f = 0; f < 4; f++) {
    const y = -0.095 + f * 0.064, L = [0.27, 0.3, 0.28, 0.22][f];
    ctx.strokeStyle = line; ctx.lineWidth = 0.068; ctx.beginPath(); ctx.moveTo(-0.18, y); ctx.quadraticCurveTo(-0.18 - L * 0.6, y - 0.01, -0.18 - L, y + 0.03); ctx.stroke();
    ctx.strokeStyle = K.shade(skin, 0.06 - f * 0.03); ctx.lineWidth = 0.054; ctx.beginPath(); ctx.moveTo(-0.18, y); ctx.quadraticCurveTo(-0.18 - L * 0.6, y - 0.01, -0.18 - L, y + 0.03); ctx.stroke();
    ctx.strokeStyle = K.rgba(K.shade(skin, -0.4), 0.5); ctx.lineWidth = 0.006; ctx.beginPath(); ctx.arc(-0.18 - L * 0.45, y - 0.004, 0.02, -1.2, 1.2); ctx.stroke();
    ctx.fillStyle = K.rgba('#f6e2d0', 0.5); ctx.beginPath(); ctx.ellipse(-0.18 - L * 0.92, y + 0.022, 0.022, 0.014, 0.1, 0, K.TAU); ctx.fill();
  }
  ctx.strokeStyle = line; ctx.lineWidth = 0.08; ctx.beginPath(); ctx.moveTo(-0.02, -0.12); ctx.quadraticCurveTo(-0.12, -0.2, -0.24, -0.17); ctx.stroke();
  ctx.strokeStyle = K.shade(skin, 0.12); ctx.lineWidth = 0.064; ctx.beginPath(); ctx.moveTo(-0.02, -0.12); ctx.quadraticCurveTo(-0.12, -0.2, -0.24, -0.17); ctx.stroke();
  ctx.strokeStyle = K.rgba(K.shade(skin, -0.35), 0.35); ctx.lineWidth = 0.008;
  for (let f = 0; f < 4; f++) { const y = -0.095 + f * 0.064; ctx.beginPath(); ctx.moveTo(0.04, y * 0.8); ctx.lineTo(-0.16, y); ctx.stroke(); }
  ctx.restore();
  // the hand's soft shadow on the robe
  ctx.save(); ctx.globalAlpha = 0.25 * up; ctx.drawImage(K.glowSprite('#1a0a0a'), hx + 20, hy - 60, 360, 200); ctx.restore();
  ctx.restore();
  K.glow(ctx, -80, 600, 900, '#fff0d0', 0.14, 'lighter', 0.8);
}

// ------------------------------------------------------------------ the field across the valley (world X 0 = the farmer)
const HEAR_F = 20.25;
// the hoe: near-hand position and handle angle (local units, facing +x); blade = hand + dir * 0.55
function hoeAt(t) {
  const P = 1.35, ph = (((t - 18.2) / P) % 1 + 1) % 1;
  // lift slowly (0 -> 0.62), swing down fast (0.62 -> 0.8), rest on the ground (0.8 -> 1)
  const u = ph < 0.62 ? io(ph, 0, 0.62) : ph < 0.8 ? 1 - K.ease.inCubic(K.prog(ph, 0.62, 0.8)) : 0;
  return u;
}
function hoePose(u) {
  const hn = mixP([0.3, -0.42], [0.16, -0.78], u), ang = K.lerp(0.95, -1.9, u);
  const d = [Math.cos(ang), Math.sin(ang)], hf = [hn[0] - d[0] * 0.22, hn[1] - d[1] * 0.22];
  return { hn, hf, ang, d };
}
function stateFa(t) {
  const a = { who: 'Fa', look: LK.Fa, X: 0, Y: GY, facing: 1, sc: 1 };
  let hp, lean, tilt, chest = 0;
  if (t < HEAR_F) {
    const u = hoeAt(t); hp = hoePose(u); lean = 0.16 - 0.1 * u; tilt = 0.24 - 0.12 * u;
  } else {
    const u0 = hoeAt(HEAR_F), h0 = hoePose(u0);
    // he holds the hoe still, sets its blade on the ground and straightens (20.25-21.2), the handle upright in his far hand;
    // the near hand to his chest (21.3-22.0); head lifted towards the town
    const set = io(t, HEAR_F, HEAR_F + 0.6), up = io(t, 20.7, 21.4);
    const ang = K.lerp(h0.ang, -1.25, set), hnTool = mixP(h0.hn, [0.2, -0.58], set);
    const d = [Math.cos(ang), Math.sin(ang)];
    hp = { hn: hnTool, hf: mixP([hnTool[0] - d[0] * 0.22, hnTool[1] - d[1] * 0.22], [0.2, -0.62], up), ang, d };
    chest = io(t, 21.3, 22.0);
    lean = K.lerp(0.16 - 0.1 * u0, 0.0, up); tilt = K.lerp(0.24 - 0.12 * u0, -0.06, io(t, 20.8, 21.5));
  }
  a.hoe = hp; a.chest = chest;
  const hn = chest > 0 ? mixP(hp.hn, CHEST, chest) : hp.hn;
  a.pose = K.standPose({ lean, hands: [hp.hf, hn], headTilt: tilt + breathe(t, 2), feet: [[-0.07, 0, 0], [0.09, 0, 0]] });
  return a;
}
function drawHoe(ctx, a, z) {
  if (!a.sx) return;
  const hp = a.hoe, f = a.facing, s = a.s, P = (q) => [a.sx + f * q[0] * s, a.sy + q[1] * s];
  // when the near hand has gone to the chest, the far hand holds the upright handle
  const grip = a.chest > 0.3 ? a.pose._hands[0] : hp.hn, base = a.chest > 0.3 ? [grip[0] + 0.05, 0] : null;
  let top, blade;
  if (base) { const d = [base[0] - grip[0], base[1] - grip[1]], L = Math.hypot(d[0], d[1]); top = [grip[0] - d[0] / L * 0.28, grip[1] - d[1] / L * 0.28]; blade = base; }
  else { top = [hp.hn[0] - hp.d[0] * 0.3, hp.hn[1] - hp.d[1] * 0.3]; blade = [hp.hn[0] + hp.d[0] * 0.55, hp.hn[1] + hp.d[1] * 0.55]; }
  const [tx, ty] = P(top), [bx, by] = P(blade);
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = '#8a6a44'; ctx.lineWidth = 0.016 * s; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(bx, by); ctx.stroke();
  // the iron blade, at right angles to the handle
  const dx = bx - tx, dy = by - ty, L = Math.hypot(dx, dy) || 1, nx = -dy / L * f, ny = dx / L * f;
  const bdir = base ? [0, 1] : [(dx / L) * 0.3 + nx * 0.95, (dy / L) * 0.3 + ny * 0.95];
  ctx.fillStyle = '#7a7e86'; ctx.beginPath(); ctx.moveTo(bx - dx / L * 0.02 * s, by - dy / L * 0.02 * s);
  ctx.lineTo(bx + bdir[0] * 0.1 * s - dx / L * 0.035 * s, by + bdir[1] * 0.1 * s - dy / L * 0.035 * s); ctx.lineTo(bx + bdir[0] * 0.1 * s + dx / L * 0.02 * s, by + bdir[1] * 0.1 * s + dy / L * 0.02 * s); ctx.lineTo(bx + dx / L * 0.012 * s, by + dy / L * 0.012 * s); ctx.closePath(); ctx.fill();
  ctx.restore();
}
function fieldSet(ctx, cam, t, o = {}) {
  sky(ctx, cam, t);
  far(ctx, cam, FF, 180, 0.22, true);
  const [, hy0] = K.proj(cam, 0, 56, 0.22);
  K.haze(ctx, hy0 - 16, 90, '#dceaf2', 0.42);
  K.drawLayer(ctx, cam, { variants: [A.field], p: 1, x0: -1200, y0: 46, tile: true }, 0);
  // the field's far edge: a low dry-stone wall, then the drop to the valley
  const [, ey, ez] = K.proj(cam, 0, 46, 1);
  ctx.fillStyle = '#b4a684'; ctx.fillRect(0, ey - 12 * ez, W, 16 * ez);
  for (let i = 0; i < 40; i++) { const sx = ((K.rnd(i, 91) * 1400 - cam.x * cam.z * 0.6) % 1400 + 1400) % 1400 - 160, w = (26 + K.rnd(i, 92) * 30) * ez; ctx.fillStyle = K.shade('#b4a684', (K.rnd(i, 93) - 0.5) * 0.3); ctx.beginPath(); ctx.roundRect(sx, ey - 12 * ez + (i % 2) * 6 * ez, w, 8 * ez, 3 * ez); ctx.fill(); }
  const Fa = stateFa(t);
  const list = [];
  for (const [X, Y, sc, i] of [[-620, FB + 6, 0.95, 0], [700, FB + 10, 1.05, 1], [-1300, FB + 20, 1.0, 1], [1450, FB + 4, 0.9, 0]]) list.push({ Y, f: () => olive(ctx, cam, X, Y, sc, i, t) });
  list.push({ Y: Fa.Y, f: () => { drawMan(ctx, cam, Fa); drawHoe(ctx, Fa, cam.z); chestHand(ctx, Fa, Fa.chest); clods(ctx, cam, t, Fa); } });
  layer(list);
  const fp = farPt(cam, FF, 180, 0.22, true);
  if (o.rings !== false) rings(ctx, fp[0], fp[1], t, { sp: 160, a: 0.34, w: 2.5, r0: 10, life: 2.2 });
  finish(ctx, t);
}
const FF = -850;
// earth thrown up by the blade at each strike
function clods(ctx, cam, t, Fa) {
  if (t > HEAR_F + 0.3) return;
  const P = 1.35, ph = (((t - 18.2) / P) % 1 + 1) % 1;
  if (ph < 0.8 || ph > 0.98) return;
  const u = (ph - 0.8) / 0.18, [gx, gy] = K.proj(cam, Fa.X + 0.62 * MH, Fa.Y, 1), z = cam.z;
  for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (K.rnd(k, 71) - 0.5) * 2.2, v = 60 + K.rnd(k, 72) * 80; ctx.fillStyle = K.rgba('#5a3e24', 0.9 * (1 - u)); ctx.beginPath(); ctx.arc(gx + Math.cos(a) * v * u * z, gy + (Math.sin(a) * v * u + 160 * u * u) * z, (3 + K.rnd(k, 73) * 3) * z, 0, K.TAU); ctx.fill(); }
}

// ------------------------------------------------------------------ the lane (world X 0 = where the old man stops)
const HEAR_L = 23.75;
function stateOl(t) {
  const a = { who: 'Ol', look: LK.Ol, Y: GY + 18, facing: 1, sc: 0.98 }, v = 70, tStop = HEAR_L;
  const d = v * (Math.min(t, tStop) - 21.6);
  a.X = d - 150;
  if (t < tStop) { a.pose = K.walkPose(d / MH, { lean: 0.07, staff: true }); a.ph = d; return a; }
  const w = K.walkPose(d / MH, { lean: 0.07, staff: true }), chest = io(t, 24.2, 24.9);
  a.pose = lerpPose(w, K.standPose({ lean: 0.03, hands: [mixP([0.02, -0.5], REST[0], chest), mixP([0.15, -0.53], CHEST, chest)], headTilt: K.lerp(0.06, -0.12, io(t, 23.9, 24.5)) + breathe(t, 4) }), io(t, tStop, tStop + 0.45));
  a.look = chest > 0.4 ? { ...LK.Ol, staff: null } : LK.Ol;
  a.ph = d; a.staffLean = chest; a.chestK = chest;
  return a;
}
// the donkey (side view): body, neck and head, long ears, four legs that step, a tail, a load of firewood
function donkey(ctx, x, y, s, f, dist, walking, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(f * s, s);
  const col = '#8a7a6a', dk = K.shade(col, -0.25), lt = K.shade(col, 0.25);
  const ph = (dist / 90) % 1, bob = walking ? 2 * Math.sin(ph * K.TAU * 2) : 0;
  // legs: far pair darker
  const leg = (bx, k, far) => {
    const q = walking ? Math.sin((ph + k) * K.TAU) : 0, kx = bx + q * 14, lift = walking ? Math.max(0, Math.cos((ph + k) * K.TAU)) * 10 : 0;
    ctx.strokeStyle = far ? dk : col; ctx.lineWidth = 11; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(bx, -88 + bob); ctx.quadraticCurveTo(bx + q * 6, -48, kx, -6 - lift); ctx.stroke();
    ctx.fillStyle = '#2a2220'; ctx.fillRect(kx - 6, -8 - lift, 12, 8);
  };
  leg(-62, 0.5, true); leg(50, 0, true);
  // tail
  ctx.strokeStyle = dk; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-86, -118 + bob); ctx.quadraticCurveTo(-100, -90, -96 + 3 * Math.sin(t * 2.3), -64); ctx.stroke();
  ctx.fillStyle = '#3a302a'; ctx.beginPath(); ctx.ellipse(-96 + 3 * Math.sin(t * 2.3), -60, 5, 10, 0, 0, K.TAU); ctx.fill();
  // body
  ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(-8, -116 + bob, 88, 40, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = lt; ctx.beginPath(); ctx.ellipse(-8, -98 + bob, 70, 14, 0, 0, Math.PI); ctx.fill();
  // neck and head
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(52, -140 + bob); ctx.quadraticCurveTo(78, -188 + bob, 96, -196 + bob); ctx.lineTo(116, -170 + bob); ctx.quadraticCurveTo(92, -150 + bob, 76, -104 + bob); ctx.closePath(); ctx.fill();
  const nod = walking ? 3 * Math.sin(ph * K.TAU * 2) : 2 * Math.sin(t * 0.8);
  ctx.save(); ctx.translate(104, -186 + bob + nod);
  ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(14, 10, 32, 17, 0.55, 0, K.TAU); ctx.fill();
  ctx.fillStyle = lt; ctx.beginPath(); ctx.ellipse(32, 24, 12, 10, 0.5, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#2a2220'; ctx.beginPath(); ctx.arc(36, 26, 2.4, 0, K.TAU); ctx.fill();
  // ears (they flick)
  const fl = 0.12 * Math.sin(t * 1.3) + (walking ? 0 : 0.18 * Math.max(0, Math.sin(t * 4.1)) ** 8);
  for (const [ox, a0] of [[-6, -0.5], [2, -0.2]]) { ctx.save(); ctx.translate(ox, -4); ctx.rotate(a0 + fl); ctx.fillStyle = ox < 0 ? dk : col; ctx.beginPath(); ctx.ellipse(0, -24, 6, 24, 0, 0, K.TAU); ctx.fill(); ctx.fillStyle = '#c8a890'; ctx.beginPath(); ctx.ellipse(0, -24, 2.5, 16, 0, 0, K.TAU); ctx.fill(); ctx.restore(); }
  ctx.restore();
  // mane
  ctx.strokeStyle = '#3a302a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(60, -146 + bob); ctx.quadraticCurveTo(80, -184 + bob, 96, -194 + bob); ctx.stroke();
  // near legs
  leg(-44, 0, false); leg(66, 0.5, false);
  // the load: a blanket and a bundle of sticks tied across the back
  ctx.fillStyle = '#9a3a2a'; ctx.beginPath(); ctx.roundRect(-60, -160 + bob, 100, 44, 8); ctx.fill();
  ctx.fillStyle = '#d8b45a'; ctx.fillRect(-60, -126 + bob, 100, 5);
  for (let k = 0; k < 9; k++) { ctx.strokeStyle = K.shade('#8a6a44', (k % 3) * 0.08 - 0.08); ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(-96, -168 - k * 5 + bob); ctx.lineTo(70, -176 - k * 4 + bob); ctx.stroke(); }
  ctx.strokeStyle = '#c8a46a'; ctx.lineWidth = 3; for (const rx of [-40, 20]) { ctx.beginPath(); ctx.moveTo(rx, -214 + bob); ctx.lineTo(rx + 4, -118 + bob); ctx.stroke(); }
  ctx.restore();
}
function laneSet(ctx, cam, t) {
  sky(ctx, cam, t);
  far(ctx, cam, LF, -60, 0.55);
  ground(ctx, cam, A.paving);
  const Ol = stateOl(t);
  const list = [{ Y: FB - 2, f: () => sprite(ctx, cam, A.lane) }];
  list.push({ Y: Ol.Y - 6, f: () => {
    // the donkey walks beside him (behind, on the far side), its halter rope in his far hand
    const [dx, dy, z] = K.proj(cam, Ol.X - 250, Ol.Y - 12, 1), walking = t < HEAR_L + 0.2;
    donkey(ctx, dx, dy, 0.98 * z, 1, Ol.ph, walking, t);
    Ol.dk = [dx + 104 * 0.98 * z, dy - 160 * 0.98 * z];
    if (Ol.staffLean > 0.4) {
      // he moves the staff to his other hand (behind him) to lay the near one on his chest
      const [mx, my] = K.proj(cam, Ol.X, Ol.Y, 1), s = MH * z * Ol.sc, hf = Ol.pose.hands[0], hx = mx + hf[0] * s, hy = my + hf[1] * s;
      ctx.strokeStyle = LK.Ol.staff; ctx.lineWidth = 0.016 * s; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(hx + 0.05 * s, my); ctx.lineTo(hx - 0.02 * s, hy - 0.3 * s); ctx.stroke();
    }
  } });
  list.push({ Y: Ol.Y, f: () => {
    drawMan(ctx, cam, Ol); chestHand(ctx, Ol, Ol.chestK);
    if (Ol.dk && Ol.sx) { const h = handScr(Ol, 0); ctx.strokeStyle = '#c8a46a'; ctx.lineWidth = 2.5 * cam.z; ctx.beginPath(); ctx.moveTo(h[0], h[1]); ctx.quadraticCurveTo((h[0] + Ol.dk[0]) / 2, Math.max(h[1], Ol.dk[1]) + 30 * cam.z, Ol.dk[0], Ol.dk[1]); ctx.stroke(); }
  } });
  layer(list);
  const fp = farPt(cam, LF, -60, 0.55);
  rings(ctx, fp[0], fp[1], t, { sp: 320, a: 0.36, w: 3, r0: 16 });
  finish(ctx, t);
}
const LF = -1760;

// ------------------------------------------------------------------ the square and the mosque (world X 0 = the door)
// the men walking to the mosque (32.6-40.6); each leaves his sandals at the threshold and goes in
const ARR = [[LK.Me, -470, 32.3, GY + 26, 0], [LK.Cu, -580, 32.4, GY + 40, 1], [LK.Fa, 460, 32.4, GY + 20, 2], [LK.Ol, 580, 32.5, GY + 34, 3]];
function arrivals(t) {
  const out = [], v = 112; let inside = 0;
  for (const [look, X0, t0, Y, k] of ARR) {
    const dir = X0 < 0 ? 1 : -1, tDoor = t0 + (Math.abs(X0) - 40) / v + k * 0.35;
    const a = { who: `R${k}`, look: look === LK.Ol ? { ...LK.Ol, staff: LK.Ol.staff } : look, Y, facing: dir, sc: 1 };
    const d = Math.min(v * Math.max(0, t - t0), Math.abs(X0) - 40 - (k % 2) * 60);
    a.X = X0 + dir * d;
    a.pose = d < Math.abs(X0) - 40 - (k % 2) * 60 ? K.walkPose(d / MH, { lean: 0.05, staff: look === LK.Ol }) : K.standPose({ headTilt: 0.04 + breathe(t, k) });
    if (t > tDoor) {
      const u = io(t, tDoor, tDoor + 1.1);
      a.X = K.lerp(a.X, dir * 8, u); a.Y = K.lerp(Y, FB + 6, u); a.sc = K.lerp(1, 0.92, u); a.facing = dir;
      a.pose = K.walkPose((d + 60 * u) / MH, { lean: 0.04, staff: look === LK.Ol });
      a.alpha = 1 - K.sstep(0.55, 1, u); if (u > 0.5) inside++;
    }
    out.push(a);
  }
  out.inside = inside;
  return out;
}
function squareSet(ctx, cam, t, o = {}) {
  sky(ctx, cam, t);
  far(ctx, cam, -2400, 240, 0.4, false, true);
  ground(ctx, cam, A.paving);
  const list = [{ Y: FB - 2, f: () => sprite(ctx, cam, A.mosque) }];
  list.push({ Y: FB - 1, f: () => { const [dx, dy, z] = K.proj(cam, 0, FB - 110, 1); K.glow(ctx, dx, dy, 120 * z, '#ffd9a0', 0.12, 'lighter', 1.5); } });
  list.push({ Y: GY - 40, f: () => trough(ctx, cam, t, -560, GY - 40) });
  for (const [X, Y, sc, i] of [[-980, FB + 2, 0.85, 1], [900, FB + 4, 0.9, 0]]) list.push({ Y, f: () => olive(ctx, cam, X, Y, sc, i, t) });
  const men = o.men ? arrivals(t) : [];
  for (const a of men) list.push({ Y: a.Y, f: () => drawMan(ctx, cam, a) });
  if (o.men) list.push({ Y: FB + 13, f: () => sandals(ctx, cam, men.inside) });
  layer(list);
  peckers(ctx, cam, t, -1, o.peckUntil ?? 1e9);
  if (o.gallery) galleryBirds(ctx, cam, t, 9.95);
  else galleryBirds(ctx, cam, t, -100, 1e9);
  if (o.rings) { const [gx, gy] = K.proj(cam, MQ.MX, FB - MQ.h + (MQ.h + MQ.GAL) - MQ.MW * 0.3, 1); rings(ctx, gx, gy, t, { sp: 260 * cam.z, a: 0.42, w: 4, r0: MQ.MW * 0.7 * cam.z }); }
  if (o.wheel) wheeling(ctx, cam, t, 6, o.wheel);
  finish(ctx, t);
}

// ------------------------------------------------------------------ the panorama (no figure): the valley, the town on its hill
function pano(ctx, t, v) {
  const cam = cl(v.x, v.z, v.sy);
  sky(ctx, cam, t);
  far(ctx, cam, -1960, -60, 0.6);
  // terraces in front: bands of green and ochre with dry-stone edges, olive trees
  const zp = 1 + (cam.z - 1) * 0.85;
  for (let k = 0; k < 7; k++) {
    const Yk = FB + 40 + k * 70, col = k % 2 ? '#7e9a4c' : '#98a85a';
    K.profile(ctx, cam, 0.85, (X) => Yk - 26 * Math.sin(X / 260 + k * 1.3) - 14 * Math.sin(X / 90 + k), [[0, K.shade(col, 0.06)], [1, K.shade(col, -0.25)]], { rim: '#c8b890', rimW: 5 * zp, rimA: 0.9 });
    for (let i = 0; i < 9; i++) {
      const X = -1400 + i * 340 + K.rnd(i, 600 + k) * 200, [x, y] = K.proj(cam, X, Yk - 30 * Math.sin(X / 260 + k * 1.3) + 10, 0.85), s = (0.22 + k * 0.05) * zp;
      if (x < -200 || x > W + 200) continue;
      const c = A.olive[(i + k) % 2]; ctx.drawImage(c, x - c.width * s / 2, y - c.height * s, c.width * s, c.height * s);
    }
  }
  finish(ctx, t);
}

// ------------------------------------------------------------------ the shots
const LABEL_KEYS = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7'];
// cover: the shop: the two men face each other, hands on their chests; the minaret behind
function S0(ctx, t) { shopSet(ctx, cl(66 + 6 * t, 1.85, 1890), 17.6 + 0.4 * t, { lift: -230 }); }
// the valley and the town at noon
function S1(ctx, t) { const u = io(t, 0.6, 5.8); pano(ctx, t, { x: K.lerp(-260, 60, u), z: K.lerp(0.62, 0.7, u), sy: K.lerp(1500, 1420, u) }); }
// the square, then up the minaret; the call begins, the pigeons fly off
function S2(ctx, t) {
  const u = io(t, 5.0, 10.4);
  squareSet(ctx, cl(K.lerp(-220, 380, u), K.lerp(0.95, 1.7, u), K.lerp(1760, 3000, u)), t, { gallery: true, rings: true, peckUntil: 1e9 });
}
// the shop: measuring out the cloth; the call reaches them; they lift their heads
function S4(ctx, t) { shopSet(ctx, cl(kf(t, [[10.2, 120], [14.4, 70]]), kf(t, [[10.2, 1.4], [14.4, 1.6]]), 1800), t, { lift: -40 }); }
// close: his hand to his chest
function S5a(ctx, t) { chestClose(ctx, t, { robe: LK.Me.robe, skin: LK.Me.skin, u: t - 14.0 }); }
// the two men facing each other, hands on their chests
function S5b(ctx, t) { shopSet(ctx, cl(kf(t, [[16.2, 64], [19.8, 72]]), kf(t, [[16.2, 1.9], [19.8, 2.05]]), 1880), t, { lift: -250 }); }
// the field: the farmer hoes, stops, hand on chest
function S6(ctx, t) { fieldSet(ctx, cl(kf(t, [[19.0, 150], [23.4, 110]]), kf(t, [[19.0, 1.55], [23.4, 1.72]]), 1790), t); }
// the lane: the old man and his donkey stop; hand on chest
function S7(ctx, t) { laneSet(ctx, cl(kf(t, [[22.8, -190], [24.2, -120], [26.8, -100]]), kf(t, [[22.8, 1.45], [26.8, 1.62]]), 1800), t); }
// the farmer, closer
function S8(ctx, t) { fieldSet(ctx, cl(kf(t, [[26.0, 84], [29.8, 70]]), kf(t, [[26.0, 2.0], [29.8, 2.16]]), 1960), t); }
// the shop: the cloth folded away; they turn to go out
function S9(ctx, t) { shopSet(ctx, cl(kf(t, [[29.0, 50], [32.8, 180]]), kf(t, [[29.0, 1.6], [32.8, 1.42]]), 1810), t, { lift: -110 }); }
// the square: the men arrive and go in
function S10(ctx, t) { squareSet(ctx, cl(kf(t, [[32.2, -50], [41.2, 30]]), kf(t, [[32.2, 1.05], [41.2, 1.12]]), 1780), t, { men: true, peckUntil: 1e9 }); }
// the mosque at noon, pulling back; pigeons wheel back to the minaret
function S11(ctx, t) {
  const u = io(t, 40.2, 56.1);
  squareSet(ctx, cl(K.lerp(60, 160, u), K.lerp(0.98, 0.74, u), K.lerp(1760, 1880, u)), t, { men: true, wheel: 0.5 });
}
const SHOTS = [[0, S0, 0], [1.0, S1, 0.8], [5.2, S2, 0.8], [10.4, S4, 0.5], [14.1, S5a, 0.5], [16.4, S5b, 0.5], [19.3, S6, 0.6],
  [23.0, S7, 0.6], [26.2, S8, 0.5], [29.2, S9, 0.5], [32.4, S10, 0.7], [40.6, S11, 1.0]];
function draw(ctx, t) {
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][0]) i--;
  const nb = SHOTS[i + 1], pb = SHOTS[i];
  if (nb && nb[2] > 0 && t > nb[0] - nb[2] / 2) dissolve(ctx, t, pb[1], nb[1], K.prog(t, nb[0] - nb[2] / 2, nb[0] + nb[2] / 2));
  else if (i > 0 && pb[2] > 0 && t < pb[0] + pb[2] / 2) dissolve(ctx, t, SHOTS[i - 1][1], pb[1], K.prog(t, pb[0] - pb[2] / 2, pb[0] + pb[2] / 2));
  else pb[1](ctx, t);
}
function dissolve(ctx, t, Af, Bf, u) {
  Af(ctx, t);
  BUFX.setTransform(1, 0, 0, 1, 0, 0); BUFX.globalAlpha = 1; BUFX.globalCompositeOperation = 'source-over'; BUFX.filter = 'none';
  BUFX.clearRect(0, 0, W, H);
  Bf(BUFX, t);
  ctx.save(); ctx.globalAlpha = K.ease.inOutSine(u); ctx.drawImage(BUF, 0, 0); ctx.restore();
}
function labelAt(key) { return LABEL_KEYS.includes(key) ? TOPC : null; }

export default {
  style: 'story_answer_adhan', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 960 }, hookBias: 0.04,
  endRegion: { top: 220, bottom: 1180 }, endBias: 0.2,
  scrim: 0.4, vignette: 0.42, grain: 0.045,
};
