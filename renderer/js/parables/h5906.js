// h5906 «بينما نحن في سفر مع النبي ﷺ إذ جاء رجل على راحلة له، فجعل يصرف بصره يمينا وشمالا …» (Abu Sa'id al-Khudri,
// Muslim) : STORY EPISODE (a narrated event, a short film), shot by shot in the hadith's order. HadeethEnc: «كانوا في سفر …
// فجاء رجل على ناقة ينظر يمينا وشمالا ليجد شيئا يدفع به حاجته»; the Prophet ﷺ said: whoever has «زيادة في المركوب» should
// give it to whoever has none, whoever has «زيادة في الطعام» likewise; «حتى ظننا أنه لا حق لأحدنا فيما هو زائد عن حاجته».
//   0 cover: a man on his she-camel (cream camel, red tassels) beside the tail of a caravan, looking about
//   1 the travellers: a caravan along a dune crest, then tracking beside it: riders on their camels, a man walking on foot,
//     a spare camel led on a rope                                     -> narrator line, «بينما نحن في سفر مع النبي ﷺ»
//   2 a rider comes over the sand at a trot and draws level with the tail of the caravan   -> «إذ جاء رجل على راحلة له»
//   3 close: he turns in his saddle to one side, then the other, his hand shading his eyes  -> «فجعل يصرف بصره يمينا وشمالا»
//   4 wide, from above: the caravan walking on through the desert                          -> «فقال رسول الله ﷺ»
//   5 the words, each over what it names: the spare camel with its empty saddle            -> «من كان معه فضل ظهر»
//     the man who walks on foot among the riders                                           -> «فليعد به على من لا ظهر له»
//     a camel's full saddlebags: dates at the opening, a full water skin                    -> «ومن كان له فضل من زاد»
//     the walker's bag, flat and empty, swinging at his side                                -> «فليعد به على من لا زاد له»
//   6 travelling along the caravan's goods: camels, saddles, bags, water skins, bundles     -> «فذكر من أصناف المال ما ذكر»
//   7 the riders: one looks back at his spare camel, another looks down at his full bags, heads bowed
//                                                                                -> «حتى رأينا أنه لا حق لأحد منا في فضل»
//   8 sunset: the caravan walks on along the crest and out of the frame; the hadith pages, the source, the brand.
// Nothing is staged beyond the hadith and its explanation: no gift is handed over on screen (the hadith tells the words
// and what the companions understood, not a handing over). The Prophet ﷺ is never shown in any form: the head of the
// caravan is always outside the frame, no rider leads or is set apart, no figure, shadow, seat or place stands for him;
// his words and the narration are captions at the top of the frame. Nothing for Allah. Faceless adult men only.
// No text here: every string comes from render_data.
const MH = 360, GY = 300, W = 1080, H = 1920;
let K, D, BUF, BUFX, CAMC, CAMX;
const A = {};

// ------------------------------------------------------------------ the travellers (distinct, consistent looks)
const LK = {
  R1: { skin: '#b98a62', beard: '#2a1e16', robe: '#7a6a4e', wrap: '#efe6d2', wrapStyle: 'ghutra', trousers: '#4a3e30' },
  R2: { skin: '#c09070', beard: '#1e1612', robe: '#3f5a82', wrap: '#f4efe4', wrapStyle: 'turban', trousers: '#2e3a4c' },
  R3: { skin: '#a87a56', beard: '#3a2a1e', robe: '#8a5a3a', wrap: '#e8dcc0', wrapStyle: 'turban', trousers: '#4a3426' },
  R4: { skin: '#c49a78', beard: '#5a4a3a', robe: '#5e6e4a', wrap: '#f2ece0', wrapStyle: 'ghutra', trousers: '#3e4436' },
  Wk: { skin: '#b0805a', beard: '#4a3a2c', robe: '#a8936e', wrap: '#d8cbb0', wrapStyle: 'cap', trousers: '#5a4a3a', staff: '#6a4a2e' },
  N: { skin: '#b48a66', beard: '#2c241e', robe: '#6a4a3a', robe2: '#3a2e26', cloak: true, wrap: '#d8c8a8', wrapStyle: 'ghutra', trousers: '#3a3028' },
};
// the caravan (moving left at V px/s): offsets behind the head of the caravan, which is never in the frame
const V = 110, CX0 = 1400, X0 = (t) => CX0 - V * t;
const CAR = [
  { k: 'c0', off: 0, Y: GY, col: '#c49564', rider: 'R2' },
  { k: 'c1', off: 380, Y: GY - 6, col: '#b48a5a', rider: 'R3', bags: 'full' },
  { k: 'c2', off: 760, Y: GY, col: '#c99d66', rider: 'R1', bags: 'full' },
  { k: 'sp', off: 1110, Y: GY - 4, col: '#a97c52', rider: null, tied: 'c2' },
  { k: 'c3', off: 1480, Y: GY, col: '#d2ab7c', rider: 'R4', bags: 'full', skin: true },
];
const WK = { off: 590, Y: GY + 45 };                         // the man on foot
const NY = GY + 95, NCOL = '#e2c69c';                       // the newcomer's lane (nearer) and his she-camel
const N_OFF = (t) => K.keys(t, [[16.0, 2700], [19.6, 2050]], K.ease.outCubic);
const N_DIST = (t) => V * (t - 16.0) + 2700 - N_OFF(t);      // the distance his camel has walked (for its gait)

// ------------------------------------------------------------------ time of day
const BASEP = { top: '#4b7cba', mid: '#8db2d6', low: '#e7d8bf', hor: '#f7d9aa', sunA: 1, sunX: 0.5, sunH: 300, cw: 0.2,
  cloudA: 0.7, grade: '#ffe9cc', gradeA: 0.12, rim: '#ffd9a2', rimA: 0.6, key: '#fff0d2', keyA: 0.18, dir: -1, hazeC: '#f3dcb8', hazeA: 0.3,
  dust: 0.2, shadowA: 0.42, glowC: '#ffe0a8', glowA: 0.1 };
const T = (o) => ({ ...BASEP, ...o });
const TOD = {
  golden: T({ top: '#3f5a96', mid: '#a88a98', low: '#f2b07a', hor: '#ffd08a', sunA: 1, sunX: 0.9, sunH: 260, cw: 0.9, grade: '#ffc890', gradeA: 0.24,
    rim: '#ffc27a', rimA: 0.8, key: '#ffd8a8', keyA: 0.2, dir: 1, hazeC: '#f0b080', hazeA: 0.32, dust: 0.4, glowC: '#ffb868', glowA: 0.16 }),
  sunset: T({ top: '#3a4580', mid: '#b47a86', low: '#f29a5e', hor: '#ffc46e', sunA: 1, sunX: 0.62, sunH: 110, cw: 1, cloudA: 0.75, grade: '#ffad72', gradeA: 0.34,
    rim: '#ffbe72', rimA: 0.95, key: '#ffcf90', keyA: 0.12, dir: 1, hazeC: '#f3a070', hazeA: 0.38, dust: 0.45, shadowA: 0.35, glowC: '#ffb060', glowA: 0.22 }),
};

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
const dS = (Y) => 1 + (Y - GY) * 0.0009;
const light = (P, o = {}) => ({ dir: o.dir ?? P.dir, rim: o.rim ?? P.rim, rimA: o.rimA ?? P.rimA, key: P.key, keyA: P.keyA, amb: '#ffe8c4', ambA: 0.04, shadow: '#24182a' });
function turn(t, a, from, to, d = 0.3) {
  if (t <= a) return from; if (t >= a + d) return to;
  const u = (t - a) / d, f = K.lerp(from, to, (1 - Math.cos(Math.PI * u)) / 2);
  return Math.sign(f || to) * Math.max(0.14, Math.abs(f));
}

// ------------------------------------------------------------------ painting (setup)
function stone(x, cx, cy, r, i) {
  x.fillStyle = 'rgba(60,40,26,0.25)'; x.beginPath(); x.ellipse(cx + r * 0.3, cy + r * 0.35, r * 1.7, r * 0.55, 0, 0, K.TAU); x.fill();
  x.fillStyle = K.shade('#8f7356', (K.rnd(i, 460) - 0.5) * 0.3); x.beginPath(); x.ellipse(cx, cy, r * 1.5, r * 0.85, 0, Math.PI * 1.02, Math.PI * 1.98 + 0.3); x.lineTo(cx + r * 1.4, cy + r * 0.3); x.quadraticCurveTo(cx, cy + r * 0.55, cx - r * 1.45, cy + r * 0.25); x.closePath(); x.fill();
  x.fillStyle = 'rgba(255,236,200,0.38)'; x.beginPath(); x.ellipse(cx - r * 0.45, cy - r * 0.38, r * 0.75, r * 0.28, -0.1, 0, K.TAU); x.fill();
}
function shrub(x, cx, cy, s, i) {
  x.strokeStyle = K.shade('#7a6a44', (K.rnd(i, 470) - 0.5) * 0.3); x.lineWidth = 2 * s; x.lineCap = 'round';
  for (let b = 0; b < 9; b++) { const a = -Math.PI / 2 + (b / 8 - 0.5) * 1.6, L = (14 + (b % 3) * 9) * s; x.beginPath(); x.moveTo(cx, cy); x.quadraticCurveTo(cx + Math.cos(a) * L * 0.5, cy + Math.sin(a) * L * 0.6, cx + Math.cos(a) * L, cy + Math.sin(a) * L); x.stroke(); }
}
function paintClouds() {
  const base = K.paintSky({ w: 2160, h: 900, seed: 37, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.15, y1: 0.8, cover: 0.34, col: '#c9cfdc', lit: '#ffffff', litBottom: 0.75, sx: 700, sy: 70, flat: false } });
  return [base, K.tint(base, '#ff9c70', 0.6, { lift: '#ff8a70', liftA: 0.14 })];
}
function paintDunes() {
  const far = K.paintRidge({ w: 2400, h: 640, seed: 43, top: 330, amp: 120, cells: 4, oct: 2, stops: [[0, '#d6a070'], [0.5, '#c48e60'], [1, '#b07e56']], paint: 0.7, rim: { col: '#ffe2b8', a: 0.5, w: 2 } });
  A.far = { variants: [far.c], p: 0.12, x0: -1200, y0: -470, tile: true };
  const mid = K.paintRidge({ w: 2400, h: 600, seed: 59, top: 210, amp: 80, cells: 5, oct: 2, stops: [[0, '#e2ae7a'], [0.3, '#d29e6c'], [1, '#bc8a5e']], paint: 0.8, rim: { col: '#fff0cc', a: 0.55, w: 2.5 },
    deco: (x, ry) => { x.strokeStyle = 'rgba(150,100,60,0.18)'; x.lineWidth = 2; for (let i = 0; i < 70; i++) { const cx = K.rnd(i, 72) * 2400, cy = ry(cx) + 30 + K.rnd(i, 73) * 300; x.beginPath(); x.moveTo(cx - 60, cy); x.quadraticCurveTo(cx, cy - 6, cx + 60, cy + 2); x.stroke(); } } });
  A.mid = { variants: [mid.c], p: 0.4, x0: -1200, y0: -230, tile: true };
  const near = K.paintRidge({ w: 2400, h: 1500, seed: 87, top: 40, amp: 5, cells: 6, stops: [[0, '#e0b583'], [0.12, '#d8ab78'], [0.5, '#c4935f'], [1, '#a37a50']], paint: 1, dabs: 0.9,
    rim: { col: '#fff0cc', a: 0.3, w: 2 }, deco: (x) => {
      x.lineCap = 'round';
      for (let i = 0; i < 520; i++) {
        const cx = K.rnd(i, 410) * 2400, cy = 30 + Math.pow(K.rnd(i, 411), 0.85) * 1460, L = (30 + K.rnd(i, 412) * 90) * (0.6 + cy / 900);
        x.strokeStyle = 'rgba(140,92,52,0.16)'; x.lineWidth = 1.4 + cy / 700;
        x.beginPath(); x.moveTo(cx - L, cy); x.quadraticCurveTo(cx, cy - L * 0.06, cx + L, cy + L * 0.02); x.stroke();
        x.strokeStyle = 'rgba(255,236,200,0.18)'; x.beginPath(); x.moveTo(cx - L, cy - 3); x.quadraticCurveTo(cx, cy - 3 - L * 0.06, cx + L, cy - 3 + L * 0.02); x.stroke();
      }
      for (let i = 0; i < 60; i++) stone(x, K.rnd(i, 445) * 2400, 30 + K.rnd(i, 446) * 1400, 2 + K.rnd(i, 447) * 5, i + 500);
      for (let i = 0; i < 40; i++) shrub(x, K.rnd(i, 455) * 2400, 40 + K.rnd(i, 456) * 1300, 0.7 + K.rnd(i, 457), i);
    } });
  A.ground = { variants: [near.c], p: 1, x0: -1200, y0: -40, tile: true };
  const [c, x] = K.mk(2400, 420);
  x.filter = 'blur(6px)';
  for (let i = 0; i < 26; i++) {
    const cx = K.rnd(i, 510) * 2400, cy = 160 + K.rnd(i, 511) * 220, s = 0.8 + K.rnd(i, 512) * 1.3;
    if (K.rnd(i, 513) < 0.5) { x.fillStyle = K.shade('#8a6040', (K.rnd(i, 514) - 0.5) * 0.3); x.beginPath(); x.ellipse(cx, cy + 50, 90 * s, 36 * s, 0, Math.PI, 0); x.fill(); continue; }
    x.strokeStyle = K.shade('#6a5a34', (K.rnd(i, 515) - 0.5) * 0.3); x.lineWidth = 6 * s; x.lineCap = 'round';
    for (let b = 0; b < 9; b++) { const a = -Math.PI / 2 + (b / 8 - 0.5) * 1.6, L = (50 + (b % 3) * 26) * s; x.beginPath(); x.moveTo(cx, cy + 60); x.quadraticCurveTo(cx + Math.cos(a) * L * 0.4, cy + 60 + Math.sin(a) * L * 0.7, cx + Math.cos(a) * L, cy + 60 + Math.sin(a) * L); x.stroke(); }
  }
  x.filter = 'none';
  A.fg = { variants: [c], p: 1.4, x0: -1200, y0: GY + 440, tile: true };
}
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H);
  A.clouds = paintClouds();
  paintDunes();
}

// ------------------------------------------------------------------ sky and land
function sky(ctx, cam, t, P, o = {}) {
  const hy = cam.hy, g = ctx.createLinearGradient(0, hy - 1500, 0, hy + 30);
  g.addColorStop(0, P.top); g.addColorStop(0.45, P.mid); g.addColorStop(0.82, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, Math.max(0, Math.min(H, hy + 200)));
  if (P.sunA > 0.01) { const sx = P.sunX * W - cam.x * 0.01, sy = hy - P.sunH; K.glow(ctx, sx, sy, 520, P.glowC, 0.3 * P.sunA); K.sun(ctx, sx, sy, o.bigSun ? 64 : 30, P.sunA, { col: '#fff3d6', halo: P.glowC }); }
  const ca = P.cloudA, y = hy - 1450, drift = -(t * 7 + cam.x * 0.03);
  for (const [i, a] of [[0, 1 - P.cw], [1, P.cw]]) {
    if (a * ca < 0.01) continue;
    ctx.save(); ctx.globalAlpha = a * ca;
    const c = A.clouds[i], cw = c.width;
    for (let x = ((drift % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(c, x, y, cw, c.height);
    ctx.restore();
  }
}
function land(ctx, cam, t, P) {
  K.drawLayer(ctx, cam, A.far, 0);
  K.haze(ctx, cam.hy - 50, 100, P.hazeC, P.hazeA);
  K.drawLayer(ctx, cam, A.mid, 0);
  K.haze(ctx, cam.hy + 20, 60, P.hazeC, P.hazeA * 0.6);
  K.drawLayer(ctx, cam, A.ground, 0);
}
function finish(ctx, cam, t, P) {
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.gradeA; ctx.fillStyle = P.grade; ctx.fillRect(0, 0, W, H); ctx.restore();
  if (P.glowA > 0) K.glow(ctx, P.sunX * W, cam.hy - P.sunH * 0.6, 1300, P.glowC, P.glowA, 'lighter', 0.55);
  if (P.dust > 0.02) K.motes(ctx, t, { n: 26, y0: 500, y1: 1700, col: '#ffe8bf', a: P.dust, r: [1.2, 3], rise: 8, seed: 93 });
}
function sandDrift(ctx, cam, t, a) {
  if (a <= 0.01) return;
  ctx.save(); ctx.lineCap = 'round';
  K.emit(t, { rate: 9, life: 2.2, seed: 63 }, (k, age, u, r) => {
    const Y = GY - 80 + r(0) * 500, [, y0, z] = K.proj(cam, 0, Y, 1);
    const x = (r(1) * 1.6 - 0.3) * W - age * 520 * z, y = y0 - 6 * z * Math.sin(age * 3 + k);
    ctx.strokeStyle = K.rgba('#f0dcc0', a * 0.35 * Math.sin(Math.PI * u)); ctx.lineWidth = 1.6 * z;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 50 * z, y + 2 * z); ctx.stroke();
  });
  ctx.restore();
}
// the dune crest of the wide shots (the caravan walks along it against the sky)
const crest = (X) => -70 - 26 * Math.sin(X / 640) - 14 * Math.sin(X / 260 + 1);
function duneTexture(ctx, cam) {
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 90; i++) {
    const X = cam.x - 900 + K.rnd(i, 911) * 1800 / cam.z, Yw = 20 + Math.pow(K.rnd(i, 912), 0.7) * 700;
    const [x, y, z] = K.proj(cam, X, Yw, 1), L = (40 + K.rnd(i, 913) * 120) * z * (0.6 + Yw / 600);
    if (y > H + 20) continue;
    ctx.strokeStyle = K.rgba('#ffc27a', 0.26 + 0.16 * K.rnd(i, 914)); ctx.lineWidth = 2.4 * z;
    ctx.beginPath(); ctx.moveTo(x - L, y); ctx.quadraticCurveTo(x, y - L * 0.07, x + L, y + L * 0.03); ctx.stroke();
    ctx.strokeStyle = 'rgba(40,20,12,0.22)'; ctx.beginPath(); ctx.moveTo(x - L, y + 4 * z); ctx.quadraticCurveTo(x, y + 4 * z - L * 0.07, x + L, y + 4 * z + L * 0.03); ctx.stroke();
  }
  const g = ctx.createLinearGradient(0, cam.hy - 60, 0, H); g.addColorStop(0, 'rgba(30,14,10,0)'); g.addColorStop(1, 'rgba(30,14,10,0.35)');
  ctx.fillStyle = g; ctx.fillRect(0, cam.hy - 60, W, H);
  ctx.restore();
}

// ------------------------------------------------------------------ the camel (after h5932's rig): walks, chews; here with a
// riding saddle, saddlebags (full or none), a water skin, and red tassels on the newcomer's she-camel
// st: {ph, amp, neck, head, chew, col, bags ('full'|null), skin, tassels, bob}
function camel(ctx, x, y, s, facing, st, P) {
  const cw = Math.ceil(s * 2.7), ch = Math.ceil(s * 1.9), ox = cw * 0.5, oy = ch - s * 0.08;
  if (!CAMC || CAMC.width < cw || CAMC.height < ch) [CAMC, CAMX] = K.mk(Math.max(cw, CAMC?.width || 0), Math.max(ch, CAMC?.height || 0));
  const c = CAMX;
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.clearRect(0, 0, CAMC.width, CAMC.height);
  c.setTransform(s, 0, 0, s, ox, oy); c.lineCap = 'round'; c.lineJoin = 'round';
  const col = st.col || '#c99d66', dark = K.shade(col, -0.25), ph = st.ph || 0, amp = st.amp ?? 1;
  const leg = (hx, q, far, front) => {
    q = ((q % 1) + 1) % 1;
    const A2 = 0.15 * amp, Hh = 0.09 * amp;
    let fx, fy;
    if (q < 0.55) { fx = K.lerp(A2, -A2, q / 0.55); fy = 0; } else { const u = (q - 0.55) / 0.45; fx = K.lerp(-A2, A2, K.ease.inOutSine(u)); fy = -Hh * Math.sin(Math.PI * u); }
    const hipY = -0.8, foot = [hx + fx, fy];
    const [knee] = K.ik([hx, hipY], [foot[0], foot[1] - 0.05], 0.42, 0.4, front ? -1 : 1);
    const cl = far ? dark : col;
    const thigh = (a, b, w0, w1) => { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d; c.beginPath(); c.moveTo(a[0] + nx * w0, a[1] + ny * w0); c.lineTo(b[0] + nx * w1, b[1] + ny * w1); c.lineTo(b[0] - nx * w1, b[1] - ny * w1); c.lineTo(a[0] - nx * w0, a[1] - ny * w0); c.closePath(); c.fill(); };
    c.fillStyle = cl; thigh([hx, hipY - 0.06], knee, front ? 0.07 : 0.085, 0.03);
    c.strokeStyle = cl; c.lineWidth = 0.042; c.beginPath(); c.moveTo(knee[0], knee[1]); c.lineTo(foot[0], foot[1] - 0.04); c.stroke();
    c.fillStyle = K.shade(cl, -0.1); c.beginPath(); c.ellipse(knee[0], knee[1], 0.036, 0.032, 0, 0, K.TAU); c.fill();
    c.fillStyle = K.shade(cl, -0.25); c.beginPath(); c.ellipse(foot[0] + 0.015, foot[1] - 0.02, 0.06, 0.024, 0, 0, K.TAU); c.fill();
  };
  leg(0.28, ph + 0.5, true, true); leg(-0.32, ph + 0.5, true, false);
  c.save();
  const bob = 0.012 * Math.sin(ph * K.TAU * 2) * amp;
  c.translate(0, bob);
  const tw = 0.12 * Math.sin((st.chew ?? 0) * 1.7);
  c.strokeStyle = dark; c.lineWidth = 0.022; c.beginPath(); c.moveTo(-0.47, -0.95); c.quadraticCurveTo(-0.55, -0.85 + tw * 0.1, -0.53 + tw * 0.15, -0.68); c.stroke();
  c.fillStyle = '#5a4430'; c.beginPath(); c.ellipse(-0.53 + tw * 0.15, -0.66, 0.025, 0.05, 0, 0, K.TAU); c.fill();
  // the water skin hanging at the back (behind the body edge)
  if (st.skin) {
    const sl = 0.012 * Math.sin(ph * K.TAU * 2 + 1) * amp;
    c.save(); c.translate(-0.36, -0.94); c.rotate(0.25 + sl * 6);
    c.fillStyle = '#5a3a24'; c.beginPath(); c.ellipse(0, 0.09, 0.075, 0.1, 0, 0, K.TAU); c.fill();
    c.fillStyle = '#6e4a2e'; c.beginPath(); c.ellipse(-0.015, 0.07, 0.045, 0.06, 0, 0, K.TAU); c.fill();
    c.strokeStyle = '#3a2416'; c.lineWidth = 0.01; c.beginPath(); c.moveTo(0.02, 0.0); c.lineTo(0.06, -0.05); c.stroke();
    c.restore();
  }
  c.fillStyle = col; c.beginPath();
  c.moveTo(-0.47, -0.96); c.quadraticCurveTo(-0.4, -1.08, -0.28, -1.12); c.bezierCurveTo(-0.18, -1.36, 0.08, -1.36, 0.17, -1.1);
  c.quadraticCurveTo(0.27, -1.03, 0.36, -1.0); c.quadraticCurveTo(0.46, -0.94, 0.42, -0.78);
  c.bezierCurveTo(0.3, -0.64, -0.26, -0.64, -0.42, -0.76); c.quadraticCurveTo(-0.53, -0.84, -0.47, -0.96); c.closePath(); c.fill();
  const bg = c.createLinearGradient(0, -1.0, 0, -0.66); bg.addColorStop(0, 'rgba(60,30,10,0)'); bg.addColorStop(1, 'rgba(60,30,10,0.35)'); c.fillStyle = bg; c.fill();
  // saddle blanket over the hump
  c.save(); c.beginPath(); c.moveTo(-0.33, -1.1); c.bezierCurveTo(-0.2, -1.38, 0.08, -1.38, 0.18, -1.08); c.lineTo(0.16, -0.9); c.lineTo(-0.31, -0.92); c.closePath(); c.clip();
  const stripes = st.stripes || ['#8a3a30', '#e6d6b0', '#2f3c6a', '#e6d6b0', '#8a3a30', '#c98b3a'];
  for (let k = 0; k < 12; k++) { c.fillStyle = stripes[k % 6]; c.fillRect(-0.36 + k * 0.05, -1.4, 0.05, 0.6); }
  c.fillStyle = 'rgba(0,0,0,0.18)'; c.fillRect(-0.4, -0.98, 0.6, 0.1);
  c.restore();
  // fringe of the blanket
  c.strokeStyle = '#e6d6b0'; c.lineWidth = 0.008;
  for (let u = -0.3; u < 0.16; u += 0.025) { c.beginPath(); c.moveTo(u, -0.905); c.lineTo(u + 0.004, -0.875 + 0.006 * Math.sin(u * 40 + ph * 6)); c.stroke(); }
  // the riding saddle on the hump: two wooden pommels and a sheepskin
  c.strokeStyle = '#5a3a22'; c.lineWidth = 0.024;
  c.beginPath(); c.moveTo(0.12, -1.22); c.lineTo(0.15, -1.39); c.stroke();
  c.beginPath(); c.moveTo(-0.25, -1.22); c.lineTo(-0.28, -1.38); c.stroke();
  c.fillStyle = '#7a5232'; c.beginPath(); c.arc(0.15, -1.4, 0.018, 0, K.TAU); c.fill(); c.beginPath(); c.arc(-0.28, -1.39, 0.018, 0, K.TAU); c.fill();
  const pad = st.pad || '#6e2a22';
  c.fillStyle = pad; c.beginPath(); c.moveTo(-0.27, -1.25); c.bezierCurveTo(-0.22, -1.4, 0.08, -1.42, 0.14, -1.26); c.lineTo(0.12, -1.2); c.bezierCurveTo(0.02, -1.3, -0.16, -1.3, -0.25, -1.19); c.closePath(); c.fill();
  c.strokeStyle = K.shade(pad, 0.35); c.lineWidth = 0.01; c.beginPath(); c.moveTo(-0.24, -1.27); c.bezierCurveTo(-0.18, -1.37, 0.05, -1.39, 0.11, -1.27); c.stroke();
  c.strokeStyle = '#e6d6b0'; c.lineWidth = 0.007;
  for (let u = -0.24; u < 0.12; u += 0.022) { const yy = -1.24 + 0.05 * Math.abs(u + 0.06) * 2; c.beginPath(); c.moveTo(u, yy); c.lineTo(u + 0.003, yy + 0.03 + 0.005 * Math.sin(u * 50 + ph * 6)); c.stroke(); }
  // saddlebags: full (round, a few dates at the opening) - the travellers' provision
  if (st.bags === 'full') {
    c.fillStyle = '#9c6a3c'; c.beginPath(); c.ellipse(-0.12, -0.8, 0.13, 0.12, 0.05, 0, K.TAU); c.fill();
    c.fillStyle = '#b07a46'; c.beginPath(); c.ellipse(0.07, -0.79, 0.1, 0.1, -0.05, 0, K.TAU); c.fill();
    c.strokeStyle = 'rgba(60,34,16,0.6)'; c.lineWidth = 0.008;
    for (const [bx, r] of [[-0.12, 0.13], [0.07, 0.1]]) { c.beginPath(); c.moveTo(bx - r * 0.8, -0.86); c.quadraticCurveTo(bx, -0.82, bx + r * 0.8, -0.86); c.stroke(); c.beginPath(); c.moveTo(bx - r * 0.85, -0.76); c.quadraticCurveTo(bx, -0.72, bx + r * 0.85, -0.76); c.stroke(); }
    c.fillStyle = '#4a1e0e';
    for (let k = 0; k < 6; k++) { c.beginPath(); c.ellipse(-0.2 + k * 0.032, -0.9 + (k % 2) * 0.01, 0.02, 0.013, 0.4, 0, K.TAU); c.fill(); }
    c.fillStyle = '#7a3418'; for (let k = 0; k < 4; k++) { c.beginPath(); c.ellipse(-0.19 + k * 0.035, -0.918, 0.016, 0.01, 0.3, 0, K.TAU); c.fill(); }
    c.fillStyle = 'rgba(255,220,170,0.4)'; for (let k = 0; k < 4; k++) { c.beginPath(); c.ellipse(-0.195 + k * 0.035, -0.922, 0.006, 0.003, 0.3, 0, K.TAU); c.fill(); }
    c.strokeStyle = '#3e2c1c'; c.lineWidth = 0.012; c.beginPath(); c.moveTo(-0.24, -0.92); c.lineTo(0.16, -0.92); c.stroke();
  }
  // neck and head; chewing moves the lower jaw
  const nk = st.neck || 0, hd = st.head || 0, base = [0.36, -0.93];
  const R = (p) => { const dx = p[0] - base[0], dy = p[1] - base[1], cs = Math.cos(-nk), sn = Math.sin(-nk); return [base[0] + dx * cs - dy * sn, base[1] + dx * sn + dy * cs]; };
  const p1 = R([0.62, -0.8]), p2 = R([0.7, -1.12]), p3 = R([0.74 - nk * 0.05, -1.26]);
  const N = 12, pts = [], wid = [];
  for (let i = 0; i <= N; i++) { const u = i / N, v = 1 - u; pts.push([v * v * v * base[0] + 3 * v * v * u * p1[0] + 3 * v * u * u * p2[0] + u * u * u * p3[0], v * v * v * base[1] + 3 * v * v * u * p1[1] + 3 * v * u * u * p2[1] + u * u * u * p3[1]]); wid.push(K.lerp(0.1, 0.045, Math.pow(u, 0.7))); }
  const Lf = [], Rt = [];
  for (let i = 0; i <= N; i++) { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(N, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1; Lf.push([pts[i][0] - (dy / d) * wid[i], pts[i][1] + (dx / d) * wid[i]]); Rt.push([pts[i][0] + (dy / d) * wid[i], pts[i][1] - (dx / d) * wid[i]]); }
  c.fillStyle = col; c.beginPath(); Lf.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); for (let i = N; i >= 0; i--) c.lineTo(Rt[i][0], Rt[i][1]); c.closePath(); c.fill();
  const ha = -0.18 + hd - nk * 0.6, e = pts[N], jaw = st.chew != null ? 0.012 * Math.max(0, Math.sin(st.chew * 5.5)) : 0;
  c.save(); c.translate(e[0], e[1]); c.rotate(ha);
  c.fillStyle = col; c.beginPath(); c.ellipse(0.09, 0.0, 0.13, 0.06, 0, 0, K.TAU); c.fill();
  c.beginPath(); c.ellipse(0.19, 0.022 + jaw, 0.05, 0.042, 0.3, 0, K.TAU); c.fill();
  c.fillStyle = dark; c.beginPath(); c.ellipse(-0.01, -0.06, 0.018, 0.03, -0.5, 0, K.TAU); c.fill();
  c.strokeStyle = '#3a2618'; c.lineWidth = 0.012; c.beginPath(); c.ellipse(0.15, 0.01, 0.012, 0.06, 0.2, 0, K.TAU); c.stroke();
  c.beginPath(); c.moveTo(0.02, -0.05); c.lineTo(0.03, 0.05); c.stroke();
  if (st.tassels) {     // red wool tassels on the halter (the newcomer's she-camel)
    for (const [tx, ty] of [[0.05, 0.05], [0.12, 0.06], [-0.01, 0.0]]) {
      c.strokeStyle = '#b8322a'; c.lineWidth = 0.014; c.beginPath(); c.moveTo(tx, ty); c.lineTo(tx - 0.01 + 0.012 * Math.sin(ph * 9 + tx * 30), ty + 0.07); c.stroke();
      c.fillStyle = '#d8443a'; c.beginPath(); c.arc(tx - 0.01 + 0.012 * Math.sin(ph * 9 + tx * 30), ty + 0.075, 0.016, 0, K.TAU); c.fill();
    }
  }
  c.restore();
  const ring = [e[0] + Math.cos(ha) * 0.15 - Math.sin(ha) * 0.06, e[1] + Math.sin(ha) * 0.15 + Math.cos(ha) * 0.06];
  c.restore();
  leg(0.3, ph, false, true); leg(-0.3, ph, false, false);
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.save(); c.globalCompositeOperation = 'source-atop';
  const L = light(P), lx = (L.dir ?? -1) * facing, gx = c.createLinearGradient(ox - lx * s * 0.55, 0, ox + lx * s * 0.55, 0);
  gx.addColorStop(0, 'rgba(30,16,20,0.34)'); gx.addColorStop(0.5, 'rgba(30,16,20,0.05)'); gx.addColorStop(1, K.rgba(L.key || '#fff0d2', 0.16));
  c.fillStyle = gx; c.fillRect(0, 0, cw, ch);
  c.globalAlpha = 0.14; c.drawImage(K.TEX.brush, 0, 0, 512, 512, 0, 0, s * 1.6, s * 1.6);
  c.restore();
  ctx.save(); ctx.globalAlpha = 0.4 * (st.alpha ?? 1); ctx.drawImage(K.glowSprite('#000000'), x - s * 0.66, y - s * 0.045, s * 1.32, s * 0.09); ctx.restore();
  ctx.save(); ctx.globalAlpha = st.alpha ?? 1; ctx.translate(x, y); ctx.scale(facing, 1); ctx.drawImage(CAMC, 0, 0, cw, ch, -ox, -oy, cw, ch); ctx.restore();
  const toScr = (p, b = true) => [x + facing * p[0] * s, y + (p[1] + (b ? bob : 0)) * s];
  return { ring: toScr(ring), back: toScr([-0.42, -0.95]), seat: toScr([-0.06, -1.335]), bags: toScr([-0.04, -0.82]), s };
}
function rope(ctx, a, b, sag, z, col = '#3a2818') {
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, 2.2 * z); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + sag, b[0], b[1]); ctx.stroke(); ctx.restore();
}
const CS = MH * 0.95;    // camel scale (world px)

// ------------------------------------------------------------------ who does what
// a rider's pose (seated on the saddle, always in profile): hands resting on the lap and the front pommel
const RLAP = [[0.16, -0.17], [0.19, -0.2]], CHEST = [0.075, -0.36], BROW = [0.09, -0.545];
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
function riderPose(t, who, ph) {
  const sway = 0.02 * Math.sin(ph * K.TAU * 2 + 0.6);
  let lean = 0.04 + sway, head = 0.03 * Math.sin(t * 0.7 + who.length);
  let hands = [RLAP[0], RLAP[1]];
  if (who === 'R1') {
    // shot 7: his hand goes to his chest, his head bows (he thinks it over), then rests again
    const u = pulse(t, 46.9, 47.6, 50.6, 51.4);
    hands = [RLAP[0], mixP(RLAP[1], CHEST, u)]; head += 0.16 * u; lean += 0.05 * u;
  }
  if (who === 'R4') {
    // shot 7: he looks down at his full saddlebags, then bows his head
    const u = pulse(t, 47.4, 48.2, 50.6, 51.4);
    head += 0.24 * u; lean += 0.08 * u;
  }
  return { facing: -1, pose: K.sitPose({ seat: 0, lean, hands, headTilt: head }) };
}
// the newcomer: rides in at a trot; then, a hand shading his eyes, he looks about: he turns towards one side (his figure
// narrows, never mirrored), back, then towards the other, peering ahead and behind
function newcomerPose(t) {
  let facing = -1, lean = 0.06, head = 0.0, hands = [RLAP[0], RLAP[1]];
  if (t >= 16 && t < 19.6) lean = 0.1 + 0.03 * Math.sin(t * 13);
  if (t >= 19.7 && t < 24.0) {
    const shade = pulse(t, 19.8, 20.2, 23.4, 23.8);
    const side1 = pulse(t, 20.5, 20.9, 21.4, 21.8), side2 = pulse(t, 22.2, 22.6, 23.0, 23.4);
    facing = -1 + 0.6 * side1 + 0.55 * side2;
    head = -0.05 * shade + 0.04 * side1 - 0.09 * side2;
    lean = 0.06 + 0.06 * pulse(t, 19.9, 20.3, 20.5, 20.8) - 0.07 * side2;
    hands = [RLAP[0], mixP(RLAP[1], BROW, shade)];
  }
  return { facing, pose: K.sitPose({ seat: 0, lean, hands, headTilt: head }) };
}
// draw the caravan (and the newcomer) in a shot: entries are sorted back to front; o.crest puts everyone on the crest
function travellers(ctx, cam, t, P, o = {}) {
  const x0 = X0(t), list = [], out = {};
  const yOf = (X, Y) => (o.crest ? crest(X) + (Y - GY) * 0.3 : Y);
  for (const e of CAR) {
    const X = x0 + e.off, Y = yOf(X, e.Y), ph = (V * t + e.off * 0.37) / 300;
    list.push({ Y: e.Y, f: () => {
      const [x, y, z] = K.proj(cam, X, Y, 1), sc = o.crest ? 1 : dS(e.Y);
      if (x < -500 || x > W + 500) return;
      const st = { ph, amp: 1, col: e.col, chew: t + e.off * 0.01, bags: e.bags, skin: e.skin, neck: 0.04 * Math.sin(ph * K.TAU) };
      const cm = camel(ctx, x, y, CS * z * sc, -1, st, P);
      out[e.k] = cm;
      if (e.rider) {
        const rp = riderPose(t, e.rider, ph), s = MH * z * sc * 1.06;
        K.figure(ctx, cm.seat[0], cm.seat[1], s, rp.facing, rp.pose, LK[e.rider], light(P), { shadow: false });
        out[e.k + 'R'] = { x: cm.seat[0], y: cm.seat[1], s };
      }
    } });
  }
  // the man on foot, his staff, and his small bag hanging flat and empty at his side
  if (!o.noWalker) {
    const X = x0 + WK.off, Y = yOf(X, WK.Y), dist = V * t;
    list.push({ Y: WK.Y, f: () => {
      const [x, y, z] = K.proj(cam, X, Y, 1), s = MH * z * (o.crest ? 1 : dS(WK.Y));
      if (x < -400 || x > W + 400) return;
      const pose = K.walkPose(dist / MH + 0.3, { stride: 0.62, lean: 0.06, staff: true });
      K.figure(ctx, x, y, s, -1, pose, LK.Wk, light(P), { shadowA: P.shadowA });
      emptyBag(ctx, x, y, s, pose, t);
      out.wk = { x, y, s };
    } });
  }
  if (!o.noNewcomer && t >= 16.0) {
    const off = N_OFF(t), X = x0 + off, Y = yOf(X, NY), dist = N_DIST(t), trot = t < 19.6 ? 1 : 0;
    list.push({ Y: NY, f: () => {
      const [x, y, z] = K.proj(cam, X, Y, 1), sc = o.crest ? 1 : dS(NY);
      if (x < -500 || x > W + 500) return;
      const cm = camel(ctx, x, y, CS * z * sc, -1, { ph: dist / (trot ? 230 : 300), amp: trot ? 1.25 : 1, col: NCOL, chew: t, tassels: true, neck: trot ? 0.1 : 0.03, stripes: ['#3a4a6a', '#e6d6b0', '#8a3a30', '#e6d6b0', '#3a4a6a', '#d0a040'] }, P);
      const np = newcomerPose(t), s = MH * z * sc * 1.06;
      K.figure(ctx, cm.seat[0], cm.seat[1], s, np.facing, np.pose, LK.N, light(P), { shadow: false });
      out.n = { x: cm.seat[0], y: cm.seat[1], s };
    } });
  }
  // the lead rope of the spare camel, from the back of the camel before it
  list.push({ Y: GY + 1, f: () => { if (out.c2 && out.sp) rope(ctx, out.c2.back, out.sp.ring, 34 * cam.z, cam.z); } });
  list.sort((a, b) => a.Y - b.Y).forEach((a) => a.f());
  return out;
}
// the walker's small cloth bag on a strap: it hangs flat (nothing in it) and swings with his steps
function emptyBag(ctx, x, y, s, pose, t) {
  const sw = 0.18 * Math.sin((pose.ph || 0) * K.TAU) + 0.05;
  const hx = x + 0.035 * s, hy = y - 0.5 * s;
  ctx.save();
  ctx.strokeStyle = '#4a3624'; ctx.lineWidth = Math.max(1, 0.008 * s);
  ctx.beginPath(); ctx.moveTo(x - 0.03 * s, y - 0.8 * s); ctx.lineTo(hx, hy); ctx.stroke();
  ctx.translate(hx, hy); ctx.rotate(sw);
  ctx.fillStyle = '#9a8460'; ctx.beginPath();
  ctx.moveTo(-0.048 * s, 0); ctx.lineTo(0.048 * s, 0); ctx.quadraticCurveTo(0.056 * s, 0.12 * s, 0.04 * s, 0.18 * s);
  ctx.quadraticCurveTo(0.0, 0.196 * s, -0.04 * s, 0.18 * s); ctx.quadraticCurveTo(-0.056 * s, 0.12 * s, -0.048 * s, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(60,40,20,0.18)'; ctx.beginPath(); ctx.moveTo(-0.01 * s, 0.01 * s); ctx.quadraticCurveTo(0.02 * s, 0.1 * s, -0.005 * s, 0.18 * s); ctx.lineTo(-0.03 * s, 0.175 * s); ctx.quadraticCurveTo(-0.01 * s, 0.1 * s, -0.03 * s, 0.01 * s); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(60,40,20,0.5)'; ctx.lineWidth = Math.max(1, 0.004 * s);
  for (const v of [0.045, 0.09, 0.135]) { ctx.beginPath(); ctx.moveTo(-0.04 * s, v * s); ctx.quadraticCurveTo(0, (v + 0.016) * s, 0.04 * s, (v - 0.006) * s); ctx.stroke(); }
  ctx.fillStyle = '#7e6a4a'; ctx.fillRect(-0.05 * s, -0.008 * s, 0.1 * s, 0.018 * s);
  ctx.restore();
}

// ------------------------------------------------------------------ shots
const cam0 = () => K.makeCam();
function travelShot(ctx, t, ck, P, o = {}) {
  const cam = cam0();
  cam.z = kf(t, ck.z); cam.x = ck.track ? X0(t) + kf(t, ck.x) : kf(t, ck.x); cam.hy = kf(t, ck.hy);
  sky(ctx, cam, t, P, o.sky || {});
  if (o.crest) {
    K.drawLayer(ctx, cam, A.far, 0);
    K.haze(ctx, cam.hy - 40, 110, P.hazeC, P.hazeA);
    K.profile(ctx, cam, 1, (X) => crest(X), o.crestFill || [[0, '#d69a64'], [0.25, '#b47a4c'], [1, '#7a5034']], { rim: '#ffd08a', rimW: 3, rimA: 0.9 });
    duneTexture(ctx, cam);
  } else land(ctx, cam, t, P);
  const out = travellers(ctx, cam, t, P, o);
  sandDrift(ctx, cam, t, o.drift ?? 0.35);
  if (o.crest) K.profile(ctx, cam, 1.5, (X) => 520 + 60 * Math.sin(X / 380) + 30 * Math.sin(X / 150 + 2), [[0, '#6a4230'], [1, '#33201a']], { rim: '#ffb070', rimW: 2.5, rimA: 0.55 });
  else if (!o.noFg) K.drawLayer(ctx, cam, A.fg, 0);
  finish(ctx, cam, t, P);
  return { cam, out };
}
const SHOTS = [
  // 0 cover: the newcomer beside the tail of the caravan, looking about (a held moment of shot 3)
  [0, (ctx, t) => { const st = 21.95 + 0.04 * t; travelShot(ctx, st, { track: true, x: [[0, 1880]], z: [[0, 1.22]], hy: [[0, 1310]] }, TOD.golden); }, 0.8],
  // 1a the caravan along the dune crest (wide)
  [5.0, (ctx, t) => travelShot(ctx, t, { track: true, x: [[5, 1250], [10.1, 1330]], z: [[5, 0.74], [10.1, 0.78]], hy: [[5, 1440], [10.1, 1420]] }, TOD.golden, { crest: true, sky: { bigSun: true } }), 0],
  // 1b tracking beside the caravan
  [10.1, (ctx, t) => travelShot(ctx, t, { track: true, x: [[10.1, 1080], [16.0, 960]], z: [[10.1, 1.1], [16.0, 1.18]], hy: [[10.1, 1160], [16.0, 1140]] }, TOD.golden), 0],
  // 2 the newcomer comes at a trot and draws level with the tail of the caravan
  [16.0, (ctx, t) => travelShot(ctx, t, { track: true, x: [[16.0, 1450], [19.6, 1700]], z: [[16.0, 0.86], [19.6, 0.94]], hy: [[16.0, 1300], [19.6, 1280]] }, TOD.golden, { drift: 0.5 }), 0],
  // 3 close: he turns in his saddle, his hand shading his eyes
  [19.6, (ctx, t) => travelShot(ctx, t, { track: true, x: [[19.6, 2000], [23.9, 2020]], z: [[19.6, 1.55], [23.9, 1.65]], hy: [[19.6, 1185], [23.9, 1165]] }, TOD.golden), 0.6],
  // 4 wide, from above: the caravan walks on
  [23.9, (ctx, t) => travelShot(ctx, t, { track: true, x: [[23.9, 1300], [28.5, 1260]], z: [[23.9, 0.72], [28.5, 0.66]], hy: [[23.9, 1240], [28.5, 1330]] }, TOD.golden), 0],
  // 5a the spare camel, its empty saddle
  [28.5, (ctx, t) => travelShot(ctx, t, { track: true, x: [[28.5, 1060], [31.6, 1090]], z: [[28.5, 2.0], [31.6, 2.1]], hy: [[28.5, 1190], [31.6, 1180]] }, TOD.golden, { noFg: true }), 0],
  // 5b the man on foot among the riders
  [31.6, (ctx, t) => travelShot(ctx, t, { track: true, x: [[31.6, 610], [35.3, 620]], z: [[31.6, 2.3], [35.3, 1.85]], hy: [[31.6, 1020], [35.3, 1090]] }, TOD.golden, { noFg: true }), 0],
  // 6a full saddlebags and a water skin
  [35.3, (ctx, t) => travelShot(ctx, t, { track: true, x: [[35.3, 1560], [38.5, 1545]], z: [[35.3, 2.4], [38.5, 2.5]], hy: [[35.3, 1120], [38.5, 1115]] }, TOD.golden, { noFg: true }), 0],
  // 6b the walker's bag, flat and empty
  [38.5, (ctx, t) => travelShot(ctx, t, { track: true, x: [[38.5, 606], [42.2, 608]], z: [[38.5, 3.3], [42.2, 3.45]], hy: [[38.5, 830], [42.2, 820]] }, TOD.golden, { noFg: true }), 0],
  // 7 travelling along the caravan's goods
  [42.2, (ctx, t) => travelShot(ctx, t, { track: true, x: [[42.2, 1700], [46.1, 900]], z: [[42.2, 1.5], [46.1, 1.45]], hy: [[42.2, 1130], [46.1, 1140]] }, TOD.golden), 0],
  // 8 the riders: thinking it over
  [46.1, (ctx, t) => travelShot(ctx, t, { track: true, x: [[46.1, 1130], [51.6, 1110]], z: [[46.1, 1.2], [51.6, 1.26]], hy: [[46.1, 1335], [51.6, 1325]] }, TOD.golden, { noNewcomer: true }), 1.0],
  // 9 sunset: the caravan walks on along the crest and out of the frame (fixed camera; the pages come over the sky)
  [51.6, (ctx, t) => travelShot(ctx, t, { x: [[51.6, X0(51.6) + 1300], [68, X0(51.6) + 1180]], z: [[51.6, 0.74], [68, 0.7]], hy: [[51.6, 1460], [60, 1540], [68, 1560]] }, K.palAt(t, [[51.6, TOD.golden], [56, TOD.sunset], [68, TOD.sunset]]), { crest: true, noNewcomer: true, sky: { bigSun: true } }), 0],
];
function draw(ctx, t) {
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][0]) i--;
  const nb = SHOTS[i + 1], pb = SHOTS[i], prevD = i > 0 ? SHOTS[i - 1][2] : 0;
  if (nb && pb[2] > 0 && t > nb[0] - pb[2] / 2) return dissolve(ctx, t, pb[1], nb[1], K.prog(t, nb[0] - pb[2] / 2, nb[0] + pb[2] / 2));
  if (i > 0 && prevD > 0 && t < pb[0] + prevD / 2) return dissolve(ctx, t, SHOTS[i - 1][1], pb[1], K.prog(t, pb[0] - prevD / 2, pb[0] + prevD / 2));
  pb[1](ctx, t);
}
function dissolve(ctx, t, Af, Bf, u) {
  Af(ctx, t);
  BUFX.setTransform(1, 0, 0, 1, 0, 0); BUFX.globalAlpha = 1; BUFX.globalCompositeOperation = 'source-over';
  BUFX.clearRect(0, 0, W, H);
  Bf(BUFX, t);
  ctx.save(); ctx.globalAlpha = K.ease.inOutSine(u); ctx.drawImage(BUF, 0, 0); ctx.restore();
}
// every caption here is the narration or the Prophet's ﷺ words: at the top of the frame, no speaker drawn
function labelAt() { return [540, 440]; }

export default {
  style: 'landscape', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 210, bottom: 830 }, hookBias: 0.05,
  endRegion: { top: 210, bottom: 1080 }, endBias: 0.15,
  scrim: 0.36, vignette: 0.45, grain: 0.045,
};
