// h5932 «من نزل منزلا ثم قال: أعوذ بكلمات الله التامات من شر ما خلق، لم يضره شيء حتى يرتحل من منزله ذلك» : a STORY EPISODE.
// The Prophet ﷺ taught it for anyone who stops at a place, «سواء كان في سفر أو نزهة» (HadeethEnc); the film shows one
// halt of a journey, in the hadith's order: he alights, then says the words, then nothing harms him until he moves on.
//   S1   sunset (cover): a caravan (three men, three laden camels) crosses a dune crest against the low sun.
//   S2   tracking beside them; the leader (cream robe, brown cloak, white head-cloth) points ahead; the camera finds the
//        halt: an acacia and a rocky outcrop.
//   S3   they arrive; the camels kneel one after another                       -> «من نزل منزلا»
//   S4   dusk: a bundle is lifted off a camel and set down, a rug unrolled, the low tent raised, a small fire lit.
//   S5   night: the leader steps to the edge of the firelight, facing the dark desert   -> «ثم قال»
//        he says the words (calm, still)                                              -> «أعوذ بكلمات الله التامات من شر ما خلق»
//   S6   the night passes (time-lapse): the stars wheel, the moon crosses, the fire sinks to embers, the men sleep, the
//        camels rest and chew, the wind moves the sand. Nothing threatening is shown, nothing of the unseen
//                                                                              -> «لم يضره شيء»
//   S7   dawn: they load the camels, the tent comes down, the camels rise, the caravan moves on -> «حتى يرتحل من منزله ذلك»
//        wide: the empty halt behind them, the camera rises to the morning sky for the hadith page, the source and brand.
// Faceless adult men only. Nothing for Allah, never the Prophet ﷺ (the narrator, a woman, is never shown: only her words
// are read). No text here: the core draws every string from render_data.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920;
let K, D, BUF, BUFX, CAMC, CAMX;
const ANCH = {}, A = {};

const LK = {
  lead: { skin: '#b98a62', beard: '#2a1e16', robe: '#e8dfca', robe2: '#6e4a30', cloak: true, wrap: '#f4efe4', wrapStyle: 'ghutra', trousers: '#5a4a3a' },
  t2: { skin: '#a87a56', beard: '#1e1612', robe: '#3f5a82', wrap: '#efe8d8', wrapStyle: 'turban', trousers: '#2e3a4c' },
  t3: { skin: '#c09070', beard: '#a19890', robe: '#b8874c', wrap: '#e4d6bc', wrapStyle: 'turban', trousers: '#5a4630', rolled: true },
};
const CAMCOL = ['#c99d66', '#b48a5a', '#d2a974'];

// ------------------------------------------------------------------ time of day
const BASEP = { top: '#4b7cba', mid: '#8db2d6', low: '#e7d8bf', hor: '#f7d9aa', sunA: 1, sunX: 0.5, sunH: 300, moonA: 0, starA: 0, cw: 0.2, cn: 0,
  cloudA: 0.7, grade: '#ffe9cc', gradeA: 0.12, rim: '#ffd9a2', rimA: 0.6, key: '#fff0d2', keyA: 0.18, dir: -1, hazeC: '#f3dcb8', hazeA: 0.3,
  dust: 0.2, shadowA: 0.42, glowC: '#ffe0a8', glowA: 0.1, fireA: 0 };
const T = (o) => ({ ...BASEP, ...o });
const TOD = {
  sunset: T({ top: '#3a4580', mid: '#b47a86', low: '#f29a5e', hor: '#ffc46e', sunA: 1, sunX: 0.52, sunH: 110, cw: 1, cloudA: 0.75, grade: '#ffad72', gradeA: 0.34,
    rim: '#ffbe72', rimA: 0.95, key: '#ffcf90', keyA: 0.12, dir: 1, hazeC: '#f3a070', hazeA: 0.38, dust: 0.45, shadowA: 0.35, glowC: '#ffb060', glowA: 0.22 }),
  golden: T({ top: '#3f5a96', mid: '#a88a98', low: '#f2b07a', hor: '#ffd08a', sunA: 1, sunX: 0.9, sunH: 260, cw: 0.9, grade: '#ffc890', gradeA: 0.26,
    rim: '#ffc27a', rimA: 0.8, key: '#ffd8a8', keyA: 0.2, dir: 1, hazeC: '#f0b080', hazeA: 0.32, dust: 0.4, glowC: '#ffb868', glowA: 0.16 }),
  dusk: T({ top: '#18204a', mid: '#4a4478', low: '#a8607a', hor: '#e8875e', sunA: 0, sunX: 0.85, sunH: -60, starA: 0.35, cw: 0.8, cn: 0.4, cloudA: 0.55, grade: '#8a74b0', gradeA: 0.46,
    rim: '#ffa868', rimA: 0.5, key: '#ffcf9c', keyA: 0.08, dir: 1, hazeC: '#7a5a80', hazeA: 0.25, dust: 0.1, shadowA: 0.28, glowA: 0, fireA: 0.6 }),
  night: T({ top: '#050a1e', mid: '#0f1a3e', low: '#1e2a52', hor: '#33406a', sunA: 0, sunH: -300, moonA: 0.95, starA: 1, cw: 0, cn: 1, cloudA: 0.3, grade: '#40508e', gradeA: 0.74,
    rim: '#ffa860', rimA: 0.55, key: '#ffbe80', keyA: 0.06, dir: 1, hazeC: '#2a3462', hazeA: 0.2, dust: 0.03, shadowA: 0.2, glowA: 0, fireA: 1 }),
  predawn: T({ top: '#0d1736', mid: '#2a3462', low: '#6a5a84', hor: '#c08a86', sunA: 0, sunH: -100, moonA: 0.5, starA: 0.6, cw: 0.4, cn: 0.7, cloudA: 0.45, grade: '#6a6aa6', gradeA: 0.6,
    rim: '#c8c4ff', rimA: 0.3, key: '#dcd4ff', keyA: 0.06, dir: -1, hazeC: '#6a5a84', hazeA: 0.22, dust: 0.05, shadowA: 0.22, glowA: 0, fireA: 0.3 }),
  dawn: T({ top: '#2c4278', mid: '#7a7ea8', low: '#e3a68e', hor: '#ffcf98', sunA: 0.9, sunX: 0.12, sunH: 30, starA: 0.15, moonA: 0.2, cw: 1, cn: 0.1, cloudA: 0.8, grade: '#e8bcb8', gradeA: 0.34,
    rim: '#ffcfa0', rimA: 0.6, key: '#ffe0c8', keyA: 0.12, dir: -1, hazeC: '#e0a898', hazeA: 0.32, dust: 0.15, shadowA: 0.3, glowC: '#ffc89a', glowA: 0.14 }),
  morning: T({ top: '#4676b6', mid: '#8bb0d4', low: '#ecd6b6', hor: '#f8d8a6', sunA: 1, sunX: 0.88, sunH: 190, cw: 0.3, grade: '#ffe6c6', gradeA: 0.14,
    rim: '#ffd9a2', rimA: 0.62, key: '#fff0d2', keyA: 0.2, dir: 1, hazeC: '#f3dcb8', dust: 0.3, glowC: '#ffe0a8', glowA: 0.08 }),
};

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
function pathAt(t, k) {
  if (t <= k[0][0]) return { X: k[0][1], Y: k[0][2], dist: 0, moving: false };
  let dist = 0;
  for (let i = 0; i < k.length - 1; i++) {
    const [ta, xa, ya] = k[i], [tb, xb, yb] = k[i + 1], L = Math.hypot(xb - xa, (yb - ya) * 1.6);
    if (t <= tb) { const u = (t - ta) / Math.max(1e-6, tb - ta); return { X: K.lerp(xa, xb, u), Y: K.lerp(ya, yb, u), dist: dist + L * u, moving: L > 1, dir: Math.sign(xb - xa) || 1 }; }
    dist += L;
  }
  const e = k[k.length - 1];
  return { X: e[1], Y: e[2], dist, moving: false };
}
const dS = (Y) => 1 + (Y - GY) * 0.0009;
const light = (P, o = {}) => ({ dir: o.dir ?? P.dir, rim: o.rim ?? P.rim, rimA: o.rimA ?? P.rimA, key: P.key, keyA: P.keyA, amb: '#ffe8c4', ambA: 0.04, shadow: '#24182a' });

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
  const base = K.paintSky({ w: 2160, h: 900, seed: 31, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.15, y1: 0.8, cover: 0.36, col: '#c9cfdc', lit: '#ffffff', litBottom: 0.75, sx: 700, sy: 70, flat: false } });
  return [base, K.tint(base, '#ff9c70', 0.6, { lift: '#ff8a70', liftA: 0.14 }), K.tint(base, '#303c6a', 0.76)];
}
function paintDunes() {
  const far = K.paintRidge({ w: 2400, h: 640, seed: 41, top: 330, amp: 120, cells: 4, oct: 2, stops: [[0, '#d6a070'], [0.5, '#c48e60'], [1, '#b07e56']], paint: 0.7, rim: { col: '#ffe2b8', a: 0.5, w: 2 } });
  A.far = { variants: [far.c], p: 0.12, x0: -1200, y0: -470, tile: true };
  const mid = K.paintRidge({ w: 2400, h: 600, seed: 57, top: 210, amp: 80, cells: 5, oct: 2, stops: [[0, '#e2ae7a'], [0.3, '#d29e6c'], [1, '#bc8a5e']], paint: 0.8, rim: { col: '#fff0cc', a: 0.55, w: 2.5 },
    deco: (x, ry) => { x.strokeStyle = 'rgba(150,100,60,0.18)'; x.lineWidth = 2; for (let i = 0; i < 70; i++) { const cx = K.rnd(i, 70) * 2400, cy = ry(cx) + 30 + K.rnd(i, 71) * 300; x.beginPath(); x.moveTo(cx - 60, cy); x.quadraticCurveTo(cx, cy - 6, cx + 60, cy + 2); x.stroke(); } } });
  A.mid = { variants: [mid.c], p: 0.4, x0: -1200, y0: -230, tile: true };
  const y0 = -40;
  const near = K.paintRidge({ w: 2400, h: 1500, seed: 85, top: 40, amp: 5, cells: 6, stops: [[0, '#e0b583'], [0.12, '#d8ab78'], [0.5, '#c4935f'], [1, '#a37a50']], paint: 1, dabs: 0.9,
    rim: { col: '#fff0cc', a: 0.3, w: 2 }, deco: (x) => {
      // wind ripples in the sand
      x.lineCap = 'round';
      for (let i = 0; i < 520; i++) {
        const cx = K.rnd(i, 400) * 2400, cy = 30 + Math.pow(K.rnd(i, 401), 0.85) * 1460, L = (30 + K.rnd(i, 402) * 90) * (0.6 + cy / 900);
        x.strokeStyle = 'rgba(140,92,52,0.16)'; x.lineWidth = 1.4 + cy / 700;
        x.beginPath(); x.moveTo(cx - L, cy); x.quadraticCurveTo(cx, cy - L * 0.06, cx + L, cy + L * 0.02); x.stroke();
        x.strokeStyle = 'rgba(255,236,200,0.18)'; x.beginPath(); x.moveTo(cx - L, cy - 3); x.quadraticCurveTo(cx, cy - 3 - L * 0.06, cx + L, cy - 3 + L * 0.02); x.stroke();
      }
      for (let i = 0; i < 60; i++) stone(x, K.rnd(i, 440) * 2400, 30 + K.rnd(i, 441) * 1400, 2 + K.rnd(i, 442) * 5, i + 500);
      for (let i = 0; i < 40; i++) shrub(x, K.rnd(i, 450) * 2400, 40 + K.rnd(i, 451) * 1300, 0.7 + K.rnd(i, 452), i);
    } });
  A.ground = { variants: [near.c], p: 1, x0: -1200, y0, tile: true };
  const [c, x] = K.mk(2400, 420);
  x.filter = 'blur(6px)';
  for (let i = 0; i < 26; i++) {
    const cx = K.rnd(i, 500) * 2400, cy = 160 + K.rnd(i, 501) * 220, s = 0.8 + K.rnd(i, 502) * 1.3;
    if (K.rnd(i, 503) < 0.5) { x.fillStyle = K.shade('#8a6040', (K.rnd(i, 504) - 0.5) * 0.3); x.beginPath(); x.ellipse(cx, cy + 50, 90 * s, 36 * s, 0, Math.PI, 0); x.fill(); continue; }
    x.strokeStyle = K.shade('#6a5a34', (K.rnd(i, 505) - 0.5) * 0.3); x.lineWidth = 6 * s; x.lineCap = 'round';
    for (let b = 0; b < 9; b++) { const a = -Math.PI / 2 + (b / 8 - 0.5) * 1.6, L = (50 + (b % 3) * 26) * s; x.beginPath(); x.moveTo(cx, cy + 60); x.quadraticCurveTo(cx + Math.cos(a) * L * 0.4, cy + 60 + Math.sin(a) * L * 0.7, cx + Math.cos(a) * L, cy + 60 + Math.sin(a) * L); x.stroke(); }
  }
  x.filter = 'none';
  A.fg = { variants: [c], p: 1.4, x0: -1200, y0: GY + 440, tile: true };
}
// the umbrella acacia of the halt
function paintAcacia() {
  const w = 900, h = 680, bx = 450, by = 660;
  const [c, x] = K.mk(w, h);
  x.lineCap = 'round'; x.lineJoin = 'round';
  const limb = (pts, w0, w1, col) => { for (let i = 1; i < pts.length; i++) { x.strokeStyle = col; x.lineWidth = K.lerp(w0, w1, i / (pts.length - 1)); x.beginPath(); x.moveTo(pts[i - 1][0], pts[i - 1][1]); x.lineTo(pts[i][0], pts[i][1]); x.stroke(); } };
  const bez = (p0, p1, p2, p3, n = 10) => [...Array(n + 1).keys()].map((i) => { const u = i / n, v = 1 - u; return [v * v * v * p0[0] + 3 * v * v * u * p1[0] + 3 * v * u * u * p2[0] + u * u * u * p3[0], v * v * v * p0[1] + 3 * v * v * u * p1[1] + 3 * v * u * u * p2[1] + u * u * u * p3[1]]; });
  const canopy = (dy, col, a, n, sz) => {
    for (let i = 0; i < n; i++) {
      const u = K.rnd(i, 600 + dy), v = K.rnd(i, 601 + dy), cx = 70 + u * 760, edge = 1 - Math.abs(u - 0.5) * 2;
      const cy = 160 + dy - Math.sqrt(Math.max(0, edge)) * 50 + v * 46 * (0.4 + edge * 0.6);
      K.dab(x, cx, cy, sz[0] + K.rnd(i, 602 + dy) * sz[1], 6 + K.rnd(i, 603 + dy) * 8, (K.rnd(i, 604) - 0.5) * 0.15, K.shade(col, (K.rnd(i, 605) - 0.5) * 0.16), a, i + dy * 7);
    }
  };
  const bark = '#56402e';
  limb(bez([bx, by], [bx - 14, by - 130], [bx + 30, by - 210], [bx - 20, by - 290]), 36, 20, bark);
  limb(bez([bx - 18, by - 280], [bx - 90, by - 340], [bx - 210, by - 370], [bx - 320, by - 430]), 18, 6, bark);
  limb(bez([bx - 14, by - 290], [bx + 60, by - 350], [bx + 180, by - 390], [bx + 300, by - 440]), 17, 6, bark);
  limb(bez([bx - 20, by - 290], [bx - 20, by - 370], [bx + 10, by - 430], [bx - 10, by - 480]), 14, 5, bark);
  canopy(0, '#56602e', 0.55, 520, [40, 70]); canopy(-14, '#6e7a3a', 0.5, 520, [36, 60]); canopy(-30, '#8a9446', 0.45, 420, [30, 50]); canopy(-44, '#aaa858', 0.36, 220, [20, 40]);
  x.save(); x.globalCompositeOperation = 'source-atop'; x.globalAlpha = 0.15; x.drawImage(K.TEX.brush, 0, 0, w, h); x.restore();
  return { c, bx, by };
}
// a rocky outcrop (boulders) for the back of the halt
function paintRocks() {
  const w = 820, h = 440;
  const [c, x] = K.mk(w, h);
  const B = [[180, 420, 170, 150], [380, 430, 220, 250], [600, 425, 190, 170], [300, 430, 120, 110], [720, 430, 110, 90], [500, 432, 130, 100], [90, 432, 90, 70]];
  B.forEach(([cx, by, rw, rh], i) => {
    const g = x.createLinearGradient(cx - rw, by - rh * 2, cx + rw, by);
    g.addColorStop(0, '#c49a72'); g.addColorStop(0.5, '#9a7454'); g.addColorStop(1, '#5e4634');
    x.fillStyle = g; x.beginPath(); x.moveTo(cx - rw, by);
    x.bezierCurveTo(cx - rw * 1.05, by - rh * 1.2, cx - rw * 0.4, by - rh * 2.05, cx + rw * 0.1, by - rh * 1.95);
    x.bezierCurveTo(cx + rw * 0.7, by - rh * 1.85, cx + rw * 1.05, by - rh * 0.9, cx + rw, by); x.closePath(); x.fill();
    x.save(); x.clip();
    for (let k = 0; k < 40; k++) K.dab(x, cx + (K.rnd(k + i * 50, 1) - 0.5) * rw * 2, by - K.rnd(k + i * 50, 2) * rh * 2, 20 + K.rnd(k, 3) * 50, 3 + K.rnd(k, 4) * 6, (K.rnd(k, 5) - 0.5) * 0.6, K.shade('#8a6a4c', (K.rnd(k + i, 6) - 0.5) * 0.3), 0.35, k + i * 99);
    x.strokeStyle = 'rgba(50,34,22,0.4)'; x.lineWidth = 2;
    for (let k = 0; k < 3; k++) { let px = cx + (K.rnd(k + i * 9, 7) - 0.5) * rw, py = by - rh * 1.8; x.beginPath(); x.moveTo(px, py); for (let j = 0; j < 4; j++) { px += (K.rnd(k * 5 + j + i, 8) - 0.5) * 30; py += rh * 0.4; x.lineTo(px, py); } x.stroke(); }
    x.restore();
    x.strokeStyle = 'rgba(255,230,190,0.45)'; x.lineWidth = 3; x.beginPath(); x.moveTo(cx - rw * 0.95, by - rh * 1.1); x.bezierCurveTo(cx - rw * 0.6, by - rh * 1.9, cx - rw * 0.2, by - rh * 2.02, cx + rw * 0.2, by - rh * 1.94); x.stroke();
  });
  for (let i = 0; i < 6; i++) shrub(x, 60 + K.rnd(i, 90) * 700, 425 + K.rnd(i, 91) * 10, 1.4, i);
  return { c, w, h };
}

function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H);
  A.clouds = paintClouds();
  paintDunes();
  A.acacia = paintAcacia();
  A.rocks = paintRocks();
}

// ------------------------------------------------------------------ sky and land
function starTrails(ctx, cam, t, a, t0, rate) {
  if (a <= 0.01) return;
  const px = W * 0.66 - cam.x * 0.01, py = cam.hy - 1350;
  const sweep = Math.max(0, (t - t0) * rate);
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 260; i++) {
    const r = 40 + Math.pow(K.rnd(i, 801), 0.8) * 1900, th = K.rnd(i, 802) * K.TAU;
    const x0 = px + Math.cos(th) * r, y0 = py + Math.sin(th) * r;
    if (y0 > cam.hy - 30 || x0 < -200 || x0 > W + 200) continue;
    const br = (0.35 + 0.65 * K.rnd(i, 803)) * a, s = 0.8 + Math.pow(K.rnd(i, 804), 3) * 2.2;
    if (sweep > 0.002) {
      ctx.strokeStyle = K.rgba('#e8eeff', br * 0.5); ctx.lineWidth = s * 0.9;
      ctx.beginPath(); ctx.arc(px, py, r, th, th + sweep); ctx.stroke();
    }
    const hx = px + Math.cos(th + sweep) * r, hy = py + Math.sin(th + sweep) * r;
    if (hy > cam.hy - 20) continue;
    ctx.globalAlpha = br * (0.6 + 0.4 * Math.sin(t * (1 + K.rnd(i, 805) * 2) + i)); ctx.fillStyle = '#fff8ea';
    ctx.beginPath(); ctx.arc(hx, hy, s, 0, K.TAU); ctx.fill(); ctx.globalAlpha = 1;
  }
  ctx.restore();
}
function sky(ctx, cam, t, P, o = {}) {
  const hy = cam.hy, g = ctx.createLinearGradient(0, hy - 1500, 0, hy + 30);
  g.addColorStop(0, P.top); g.addColorStop(0.45, P.mid); g.addColorStop(0.82, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, Math.max(0, Math.min(H, hy + 200)));
  if (o.trails) starTrails(ctx, cam, t, P.starA, o.trails[0], o.trails[1]);
  else K.stars(ctx, t, { a: P.starA, y0: 0, y1: Math.max(300, hy - 200), seed: 5, ox: -cam.x * 0.02, n: 220 });
  if (P.moonA > 0.01) { const m = o.moon ? o.moon(t) : [W * 0.78 - cam.x * 0.01, hy - 1150]; K.moon(ctx, m[0], m[1], 34, P.moonA, { phase: 0.72, side: 1 }); }
  if (P.sunA > 0.01) { const sx = P.sunX * W - cam.x * 0.02, sy = hy - P.sunH; K.glow(ctx, sx, sy, 520, P.glowC, 0.3 * P.sunA); K.sun(ctx, sx, sy, o.bigSun ? 70 : 30, P.sunA, { col: '#fff3d6', halo: P.glowC }); }
  const ca = P.cloudA, wd = (1 - P.cw) * (1 - P.cn), ww = P.cw * (1 - P.cn), wn = P.cn;
  const y = hy - 1450, drift = -(t * (o.cloudSpeed ?? 8) + cam.x * 0.03);
  for (const [i, a] of [[0, wd], [1, ww], [2, wn]]) {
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
function grade(ctx, P) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.gradeA; ctx.fillStyle = P.grade; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function finish(ctx, cam, t, P, o) {
  grade(ctx, P);
  for (const [x, y, r, a, col] of o.lights || []) K.glow(ctx, x, y, r, col || '#ffa04a', a);
  if (P.glowA > 0) K.glow(ctx, P.sunX * W, cam.hy - P.sunH * 0.6, 1300, P.glowC, P.glowA, 'lighter', 0.55);
  if (P.dust > 0.02) K.motes(ctx, t, { n: 26, y0: 500, y1: 1700, col: '#ffe8bf', a: P.dust, r: [1.2, 3], rise: 8, seed: 93 });
}
// wind-blown sand along the ground (streaks)
function sandDrift(ctx, cam, t, a) {
  if (a <= 0.01) return;
  ctx.save(); ctx.lineCap = 'round';
  K.emit(t, { rate: 9, life: 2.2, seed: 61 }, (k, age, u, r) => {
    const Y = GY - 80 + r(0) * 500, [x0, y0, z] = K.proj(cam, 0, Y, 1);
    const x = (r(1) * 1.6 - 0.3) * W - age * 520 * z, y = y0 - 6 * z * Math.sin(age * 3 + k);
    ctx.strokeStyle = K.rgba('#f0dcc0', a * 0.35 * Math.sin(Math.PI * u)); ctx.lineWidth = 1.6 * z;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 50 * z, y + 2 * z); ctx.stroke();
  });
  ctx.restore();
}

// ------------------------------------------------------------------ the camel (walks, kneels front-then-hind, rises hind-then-front, chews)
// st: {ph, amp, kf, kh (0 standing .. 1 couched, front / hind), neck, head, chew (time), load (0..1), col, tail}
function camel(ctx, x, y, s, facing, st, P) {
  const cw = Math.ceil(s * 2.7), ch = Math.ceil(s * 1.9), ox = cw * 0.5, oy = ch - s * 0.08;
  if (!CAMC || CAMC.width < cw || CAMC.height < ch) [CAMC, CAMX] = K.mk(Math.max(cw, CAMC?.width || 0), Math.max(ch, CAMC?.height || 0));
  const c = CAMX;
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.clearRect(0, 0, CAMC.width, CAMC.height);
  c.setTransform(s, 0, 0, s, ox, oy); c.lineCap = 'round'; c.lineJoin = 'round';
  const col = st.col || '#c99d66', dark = K.shade(col, -0.25), ph = st.ph || 0, amp = st.amp ?? 1;
  const DY = 0.6, fk = K.ease.inOutSine(K.clamp(st.kf || 0)), hk = K.ease.inOutSine(K.clamp(st.kh || 0)), dyF = DY * fk, dyH = DY * hk;
  const leg = (hx, q, far, front) => {
    q = ((q % 1) + 1) % 1;
    const k = front ? fk : hk, A2 = 0.15 * amp * (1 - k), Hh = 0.09 * amp * (1 - k);
    let fx, fy;
    if (q < 0.55) { fx = K.lerp(A2, -A2, q / 0.55); fy = 0; } else { const u = (q - 0.55) / 0.45; fx = K.lerp(-A2, A2, K.ease.inOutSine(u)); fy = -Hh * Math.sin(Math.PI * u); }
    const hipY = -0.8 + (front ? dyF : dyH);
    const fold = front ? [hx - 0.2, 0] : [hx + 0.2, 0];
    const foot = [K.lerp(hx + fx, fold[0], k), K.lerp(fy, 0, k)];
    const [knee] = K.ik([hx, hipY], [foot[0], foot[1] - 0.05], 0.42, 0.4, front ? -1 : 1);
    const cl = far ? dark : col;
    const thigh = (a, b, w0, w1) => { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d; c.beginPath(); c.moveTo(a[0] + nx * w0, a[1] + ny * w0); c.lineTo(b[0] + nx * w1, b[1] + ny * w1); c.lineTo(b[0] - nx * w1, b[1] - ny * w1); c.lineTo(a[0] - nx * w0, a[1] - ny * w0); c.closePath(); c.fill(); };
    c.fillStyle = cl; thigh([hx, hipY - 0.06], knee, front ? 0.07 : 0.085, 0.03);
    c.strokeStyle = cl; c.lineWidth = 0.042; c.beginPath(); c.moveTo(knee[0], knee[1]); c.lineTo(foot[0], foot[1] - 0.04); c.stroke();
    c.fillStyle = K.shade(cl, -0.1); c.beginPath(); c.ellipse(knee[0], knee[1], 0.036, 0.032, 0, 0, K.TAU); c.fill();
    c.fillStyle = K.shade(cl, -0.25); c.beginPath(); c.ellipse(foot[0] + 0.015, foot[1] - 0.02, 0.06, 0.024, 0, 0, K.TAU); c.fill();
  };
  leg(0.28, ph + 0.5, true, true); leg(-0.32, ph + 0.5, true, false);
  // the body (sheared down at the front / back as it kneels)
  c.save(); c.transform(1, (dyF - dyH) / 0.6, 0, 1, 0, (dyF + dyH) / 2);
  const bob = 0.012 * Math.sin(ph * K.TAU * 2) * amp * (1 - Math.max(fk, hk));
  c.translate(0, bob);
  const tw = (st.tail ?? 0) + 0.12 * Math.sin((st.chew ?? 0) * 1.7);
  c.strokeStyle = dark; c.lineWidth = 0.022; c.beginPath(); c.moveTo(-0.47, -0.95); c.quadraticCurveTo(-0.55, -0.85 + tw * 0.1, -0.53 + tw * 0.15, -0.68); c.stroke();
  c.fillStyle = '#5a4430'; c.beginPath(); c.ellipse(-0.53 + tw * 0.15, -0.66, 0.025, 0.05, 0, 0, K.TAU); c.fill();
  c.fillStyle = col; c.beginPath();
  c.moveTo(-0.47, -0.96); c.quadraticCurveTo(-0.4, -1.08, -0.28, -1.12); c.bezierCurveTo(-0.18, -1.36, 0.08, -1.36, 0.17, -1.1);
  c.quadraticCurveTo(0.27, -1.03, 0.36, -1.0); c.quadraticCurveTo(0.46, -0.94, 0.42, -0.78);
  c.bezierCurveTo(0.3, -0.64, -0.26, -0.64, -0.42, -0.76); c.quadraticCurveTo(-0.53, -0.84, -0.47, -0.96); c.closePath(); c.fill();
  const bg = c.createLinearGradient(0, -1.0, 0, -0.66); bg.addColorStop(0, 'rgba(60,30,10,0)'); bg.addColorStop(1, 'rgba(60,30,10,0.35)'); c.fillStyle = bg; c.fill();
  // saddle blanket (stays on), and the load (sacks and a rolled bundle) while st.load > 0
  c.save(); c.beginPath(); c.moveTo(-0.33, -1.1); c.bezierCurveTo(-0.2, -1.38, 0.08, -1.38, 0.18, -1.08); c.lineTo(0.16, -0.86); c.lineTo(-0.31, -0.88); c.closePath(); c.clip();
  const stripes = st.stripes || ['#8a3a30', '#e6d6b0', '#2f3c6a', '#e6d6b0', '#8a3a30', '#c98b3a'];
  for (let k = 0; k < 12; k++) { c.fillStyle = stripes[k % 6]; c.fillRect(-0.36 + k * 0.05, -1.4, 0.05, 0.6); }
  c.fillStyle = 'rgba(0,0,0,0.18)'; c.fillRect(-0.4, -0.95, 0.6, 0.1);
  c.restore();
  const ld = st.load ?? 1;
  if (ld > 0.01) {
    c.save(); c.globalAlpha = ld;
    c.fillStyle = '#6e5236'; c.beginPath(); c.roundRect(-0.22, -1.46, 0.36, 0.12, 0.06); c.fill();
    c.strokeStyle = '#3e2c1c'; c.lineWidth = 0.008; for (const bx2 of [-0.13, 0.05]) { c.beginPath(); c.moveTo(bx2, -1.46); c.lineTo(bx2, -1.34); c.stroke(); }
    c.fillStyle = '#b8975e'; c.beginPath(); c.ellipse(-0.07, -0.86, 0.18, 0.14, 0.05, 0, K.TAU); c.fill();
    c.strokeStyle = 'rgba(70,45,20,0.55)'; c.lineWidth = 0.009;
    c.beginPath(); c.moveTo(-0.21, -0.95); c.quadraticCurveTo(-0.07, -0.9, 0.09, -0.95); c.stroke();
    c.beginPath(); c.moveTo(-0.23, -0.82); c.quadraticCurveTo(-0.07, -0.76, 0.09, -0.82); c.stroke();
    c.strokeStyle = '#5e4128'; c.lineWidth = 0.012; c.beginPath(); c.moveTo(-0.07, -1.33); c.lineTo(-0.07, -0.99); c.stroke();
    c.restore();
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
  c.restore();
  const ring = [e[0] + Math.cos(ha) * 0.15 - Math.sin(ha) * 0.06, e[1] + Math.sin(ha) * 0.15 + Math.cos(ha) * 0.06];
  const back = [-0.42, -0.95];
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
  const shY = (px) => K.lerp(dyH, dyF, (px + 0.3) / 0.6);
  const toScr = (p, sheared) => [x + facing * p[0] * s, y + (p[1] + (sheared ? shY(p[0]) : 0)) * s];
  return { ring: toScr(ring, true), back: toScr(back, true), top: toScr([-0.07, -1.46], true), side: toScr([-0.07, -0.86], true), s };
}

// ------------------------------------------------------------------ camp objects
function sack(ctx, x, y, s, col = '#b8975e', rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, -0.07 * s, 0.13 * s, 0.075 * s, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(70,45,20,0.5)'; ctx.lineWidth = 0.008 * s; ctx.beginPath(); ctx.moveTo(-0.1 * s, -0.09 * s); ctx.quadraticCurveTo(0, -0.05 * s, 0.1 * s, -0.09 * s); ctx.stroke();
  ctx.fillStyle = K.shade(col, -0.3); ctx.beginPath(); ctx.ellipse(0.12 * s, -0.1 * s, 0.025 * s, 0.018 * s, 0.5, 0, K.TAU); ctx.fill();
  ctx.restore();
}
// the low black tent of goat hair: raise 0 (folded on the ground) .. 1 (up on its poles)
function tent(ctx, cam, X0, Yb, w, h, u, P, o) {
  const q = (X, Y) => K.proj(cam, X, Y, 1), z = cam.z;
  const hh = h * (0.12 + 0.88 * K.ease.inOutSine(K.clamp(u)));
  const poles = [X0 + w * 0.08, X0 + w * 0.5, X0 + w * 0.92];
  const top = poles.map((X, i) => q(X, Yb - hh * (i === 1 ? 1 : 0.86)));
  const gL = q(X0 - w * 0.12, Yb), gR = q(X0 + w * 1.12, Yb);
  // back cloth (the inside seen through the open front)
  ctx.save();
  ctx.fillStyle = '#1a1412'; ctx.beginPath(); ctx.moveTo(gL[0], gL[1]); top.forEach((p, i) => { if (i === 0) ctx.lineTo(p[0], p[1]); else { const a = top[i - 1]; ctx.quadraticCurveTo((a[0] + p[0]) / 2, (a[1] + p[1]) / 2 + 14 * z, p[0], p[1]); } }); ctx.lineTo(gR[0], gR[1]); ctx.closePath(); ctx.fill();
  // poles
  ctx.strokeStyle = '#6a4a30'; ctx.lineWidth = 5 * z; for (const p of top) { ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0], q(0, Yb)[1]); ctx.stroke(); }
  // the front valance: the roof cloth seen from the front, with woven stripes
  const vh = hh * 0.36;
  ctx.fillStyle = '#2e2420'; ctx.beginPath();
  top.forEach((p, i) => { if (i === 0) ctx.moveTo(p[0] - w * 0.02 * z, p[1]); else { const a = top[i - 1]; ctx.quadraticCurveTo((a[0] + p[0]) / 2, (a[1] + p[1]) / 2 + 14 * z, p[0], p[1]); } });
  ctx.lineTo(top[2][0] + w * 0.04 * z, top[2][1] + vh * z * 0.9);
  for (let i = 2; i >= 0; i--) { const p = top[i]; ctx.lineTo(p[0], p[1] + vh * z); if (i > 0) { const a = top[i - 1]; ctx.quadraticCurveTo((a[0] + p[0]) / 2, (a[1] + p[1]) / 2 + vh * z + 20 * z, a[0], a[1] + vh * z); } }
  ctx.lineTo(top[0][0] - w * 0.04 * z, top[0][1] + vh * z * 0.9); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.clip();
  for (let k = 1; k < 6; k++) { ctx.strokeStyle = k % 2 ? 'rgba(120,96,70,0.35)' : 'rgba(10,8,6,0.3)'; ctx.lineWidth = 3 * z; ctx.beginPath(); ctx.moveTo(top[0][0] - 40 * z, top[0][1] + (vh * z * k) / 6); ctx.lineTo(top[2][0] + 40 * z, top[2][1] + (vh * z * k) / 6); ctx.stroke(); }
  ctx.restore();
  // side flaps down to the ground and the guy ropes
  ctx.fillStyle = '#241c18';
  ctx.beginPath(); ctx.moveTo(top[0][0], top[0][1]); ctx.lineTo(gL[0], gL[1]); ctx.lineTo(gL[0] + 30 * z, gL[1]); ctx.lineTo(top[0][0] + 4 * z, top[0][1] + vh * z); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(top[2][0], top[2][1]); ctx.lineTo(gR[0], gR[1]); ctx.lineTo(gR[0] - 30 * z, gR[1]); ctx.lineTo(top[2][0] - 4 * z, top[2][1] + vh * z); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(200,180,150,0.5)'; ctx.lineWidth = 1.5 * z;
  for (const [p, g] of [[top[0], q(X0 - w * 0.32, Yb + 30)], [top[2], q(X0 + w * 1.32, Yb + 30)], [top[1], q(X0 + w * 0.5, Yb - 140)]]) { if (g[1] < p[1]) continue; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(g[0], g[1]); ctx.stroke(); }
  ctx.restore();
  return { x0: gL[0], x1: gR[0], y: q(0, Yb)[1], top: top[1] };
}
// a rug on the ground (unrolls from X0 towards +X: u 0..1)
function rug(ctx, cam, X0, Y, Lw, u, col = '#7a2c28') {
  if (u <= 0.01) return;
  const L = Lw * K.clamp(u), q = (X, Yy) => K.proj(cam, X, Yy, 1), z = cam.z;
  const a = q(X0, Y - 34), b = q(X0 + L, Y - 34), c = q(X0 + L + 10, Y + 34), d = q(X0 - 10, Y + 34);
  ctx.save(); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); ctx.closePath(); ctx.fill();
  ctx.clip(); ctx.fillStyle = '#c98b3a'; for (let k = 0; k < 14; k++) { const p = q(X0 + 20 + k * 30, Y); ctx.fillRect(p[0], p[1] - 3 * z, 12 * z, 6 * z); }
  ctx.strokeStyle = '#e6d6b0'; ctx.lineWidth = 2 * z; ctx.beginPath(); ctx.moveTo(K.lerp(a[0], d[0], 0.2), K.lerp(a[1], d[1], 0.2)); ctx.lineTo(K.lerp(b[0], c[0], 0.2), K.lerp(b[1], c[1], 0.2)); ctx.moveTo(K.lerp(a[0], d[0], 0.8), K.lerp(a[1], d[1], 0.8)); ctx.lineTo(K.lerp(b[0], c[0], 0.8), K.lerp(b[1], c[1], 0.8)); ctx.stroke();
  ctx.restore();
  if (u < 0.99) { const e = q(X0 + L + 4, Y); ctx.fillStyle = K.shade(col, -0.2); ctx.beginPath(); ctx.ellipse(e[0], e[1] - 10 * z, 14 * z, 36 * z, 0.15, 0, K.TAU); ctx.fill(); }
}
// the fire: crossed sticks, flames (intensity I 0 embers .. 1 full), sparks
function fire(ctx, cam, X, Y, I, t, o) {
  const [x, y, z] = K.proj(cam, X, Y, 1), s = z;
  ctx.save(); ctx.lineCap = 'round';
  for (const [a, l] of [[-0.35, 70], [0.4, 66], [-0.1, 60], [0.15, 74]]) { ctx.strokeStyle = '#3a2618'; ctx.lineWidth = 9 * s; ctx.beginPath(); ctx.moveTo(x - Math.cos(a) * l * s * 0.6, y - 4 * s + Math.sin(a) * 6 * s); ctx.lineTo(x + Math.cos(a) * l * s * 0.6, y - 10 * s - Math.sin(a) * 6 * s); ctx.stroke(); }
  for (let i = 0; i < 5; i++) { ctx.fillStyle = K.rgba('#ff6a20', 0.5 + 0.4 * Math.sin(t * 3 + i * 1.7)); ctx.beginPath(); ctx.arc(x + (i - 2) * 11 * s, y - 8 * s, 4 * s, 0, K.TAU); ctx.fill(); }
  // stones ring
  for (let i = 0; i < 9; i++) { const a = Math.PI * (i / 8), px = x - Math.cos(a) * 70 * s, py = y + 4 * s - Math.sin(a) * 4 * s + (i % 2) * 3 * s; ctx.fillStyle = K.shade('#6e5a4a', (K.rnd(i, 3) - 0.5) * 0.3); ctx.beginPath(); ctx.ellipse(px, py, 13 * s, 8 * s, 0, 0, K.TAU); ctx.fill(); }
  ctx.restore();
  if (I > 0.02) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const fl = (k) => 0.75 + 0.25 * Math.sin(t * (7 + k) + k * 2.1) * Math.sin(t * (3.3 + k * 0.7) + k);
    for (let k = 0; k < 5; k++) {
      const hgt = (60 + 40 * K.rnd(k, 9)) * I * fl(k) * s, wd = (18 + 6 * K.rnd(k, 10)) * s * (0.6 + 0.4 * I), ox = (k - 2) * 12 * s + Math.sin(t * 5 + k) * 3 * s;
      const g = ctx.createLinearGradient(0, y - 10 * s, 0, y - 10 * s - hgt);
      g.addColorStop(0, K.rgba('#ffd27a', 0.9)); g.addColorStop(0.45, K.rgba('#ff8a2a', 0.75)); g.addColorStop(1, K.rgba('#c83a10', 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x + ox - wd, y - 8 * s);
      ctx.quadraticCurveTo(x + ox - wd * 0.9, y - 10 * s - hgt * 0.5, x + ox + Math.sin(t * 6 + k) * 6 * s, y - 10 * s - hgt);
      ctx.quadraticCurveTo(x + ox + wd * 0.9, y - 10 * s - hgt * 0.5, x + ox + wd, y - 8 * s); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
    K.emit(t, { rate: 6 * I, life: 1.6, seed: 71 }, (k, age, u, r) => {
      const px = x + (r(0) - 0.5) * 40 * s + Math.sin(age * 4 + k) * 10 * s, py = y - 30 * s - age * 120 * s;
      ctx.fillStyle = K.rgba('#ffc060', (1 - u) * 0.9 * I); ctx.beginPath(); ctx.arc(px, py, 2 * s, 0, K.TAU); ctx.fill();
    });
  }
  o.lights.push([x, y - 30 * s, (260 + 380 * I) * s * (0.95 + 0.05 * Math.sin(t * 9)), 0.35 + 0.45 * I, '#ff9a40']);
  o.fire = [x, y];
}
// a man asleep, wrapped in his cloak (faceless: the head is wrapped in its cloth); breathing
function sleeper(ctx, cam, X, Y, look, t, facing = 1, a = 1) {
  const [x, y, z] = K.proj(cam, X, Y, 1), s = MH * z * dS(Y), br = 0.007 * Math.sin(t * 1.7 + X);
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(facing, 1);
  ctx.drawImage(K.glowSprite('#000000'), -0.6 * s, -0.05 * s, 1.25 * s, 0.1 * s);
  // the sack under his head
  ctx.fillStyle = '#9c7d52'; ctx.beginPath(); ctx.ellipse(0.47 * s, -0.045 * s, 0.11 * s, 0.05 * s, 0, 0, K.TAU); ctx.fill();
  // feet sticking out of the cloak
  ctx.fillStyle = K.shade(look.skin, -0.15); ctx.beginPath(); ctx.ellipse(-0.53 * s, -0.035 * s, 0.035 * s, 0.025 * s, -0.4, 0, K.TAU); ctx.fill();
  // the body under the cloak: shoulder, waist, hip and knees as soft bumps (lying on his side, knees a little bent)
  const cl = look.robe2 || K.shade(look.robe, -0.12);
  ctx.fillStyle = cl; ctx.beginPath(); ctx.moveTo(-0.52 * s, 0);
  ctx.bezierCurveTo(-0.55 * s, -0.08 * s, -0.45 * s, -0.12 * s, -0.36 * s, -(0.1 + br * 0.3) * s);     // shins
  ctx.bezierCurveTo(-0.28 * s, -0.16 * s, -0.16 * s, -0.17 * s, -0.08 * s, -(0.15 + br * 0.5) * s);  // knees, thigh
  ctx.bezierCurveTo(0.0, -0.22 * s, 0.1 * s, -(0.21 + br) * s, 0.2 * s, -(0.17 + br) * s);           // hip
  ctx.bezierCurveTo(0.27 * s, -(0.22 + br) * s, 0.36 * s, -(0.22 + br) * s, 0.4 * s, -0.14 * s);      // shoulder
  ctx.lineTo(0.4 * s, 0); ctx.closePath(); ctx.fill();
  // folds and a lit edge from the fire / the sky
  ctx.strokeStyle = 'rgba(0,0,0,0.22)'; ctx.lineWidth = 0.008 * s;
  for (const [a0, a1] of [[-0.3, 0.05], [0.0, 0.3], [-0.45, -0.2]]) { ctx.beginPath(); ctx.moveTo(a0 * s, -0.03 * s); ctx.quadraticCurveTo((a0 + a1) / 2 * s, -0.12 * s, a1 * s, -0.05 * s); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(255,190,120,0.35)'; ctx.lineWidth = 0.01 * s; ctx.beginPath(); ctx.moveTo(-0.08 * s, -0.16 * s); ctx.bezierCurveTo(0.0, -0.22 * s, 0.1 * s, -0.21 * s, 0.2 * s, -0.17 * s); ctx.stroke();
  // the head (seen from behind the ear): head-cloth over it, the beard line towards the far side; no face
  ctx.fillStyle = look.skin; ctx.beginPath(); ctx.ellipse(0.47 * s, -0.115 * s, 0.05 * s, 0.062 * s, 1.35, 0, K.TAU); ctx.fill();
  ctx.fillStyle = look.beard; ctx.beginPath(); ctx.ellipse(0.5 * s, -0.08 * s, 0.045 * s, 0.022 * s, 0.25, 0, K.TAU); ctx.fill();
  ctx.fillStyle = look.wrap; ctx.beginPath(); ctx.ellipse(0.445 * s, -0.135 * s, 0.062 * s, 0.05 * s, 0.4, Math.PI * 0.85, Math.PI * 2.15); ctx.fill();
  ctx.beginPath(); ctx.moveTo(0.4 * s, -0.12 * s); ctx.quadraticCurveTo(0.36 * s, -0.06 * s, 0.33 * s, -0.02 * s); ctx.lineTo(0.38 * s, -0.02 * s); ctx.quadraticCurveTo(0.41 * s, -0.08 * s, 0.43 * s, -0.11 * s); ctx.closePath(); ctx.fill();
  ctx.restore();
}
function man(ctx, cam, X, Y, facing, pose, look, P, opts = {}) {
  const [x, y, z] = K.proj(cam, X, Y, 1), s = MH * z * dS(Y) * (opts.sc || 1);
  K.figure(ctx, x, y, s, facing, pose, look, light(P, opts.light || {}), { shadowA: P.shadowA, ...opts });
  return { x, y, s, top: y - s * 1.02, hand: (i) => [x + facing * pose.hands[i][0] * s, y + pose.hands[i][1] * s] };
}
function rope(ctx, a, b, sag, z) {
  ctx.save(); ctx.strokeStyle = '#3a2818'; ctx.lineWidth = Math.max(1, 2.2 * z); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + sag, b[0], b[1]); ctx.stroke(); ctx.restore();
}
const CS = MH * 0.95;    // camel scale (world px)
function drawCamel(ctx, cam, X, Y, facing, st, P) {
  const [x, y, z] = K.proj(cam, X, Y, 1);
  return camel(ctx, x, y, CS * z * dS(Y), facing, st, P);
}

// ------------------------------------------------------------------ the caravan on the move (S1, S2): moving left
const CAR = [   // offsets from the leader: [kind, dX, Y, look/colour index]
  ['lead', 0, GY + 20], ['camel', 330, GY - 10, 0], ['camel', 680, GY - 30, 1], ['t2', 600, GY + 50], ['camel', 1030, GY - 10, 2], ['t3', 1300, GY + 20],
];
function caravan(ctx, cam, t, P, X0, v, list, o = {}) {
  const dist = v * t;
  const out = {};
  for (const [kind, dx, Y0, ci] of CAR) {
    const X = X0 + dx, Y = o.yOf ? o.yOf(X) : Y0, sc = o.yOf ? 1 : dS(Y0);
    if (kind === 'camel') {
      list.push({ Y: Y0 - 5, f: () => { const [x, y, z] = K.proj(cam, X, Y, 1); out['c' + ci] = camel(ctx, x, y, CS * z * sc, -1, { ph: (dist + dx * 0.37) / 300, amp: 1, col: CAMCOL[ci], chew: t, load: 1 }, P); } });
    } else {
      const look = LK[kind];
      list.push({ Y: Y0, f: () => {
        const pose = K.walkPose((dist + dx * 0.53) / MH, { stride: 0.62, lean: 0.05 });
        if (kind === 'lead') { pose.hands[1] = [-0.16, -0.5]; if (o.point) { const pt = o.point(t); pose.hands[0] = [K.lerp(pose.hands[0][0], 0.3, pt), K.lerp(pose.hands[0][1], -0.75, pt)]; } }
        const [x, y, z] = K.proj(cam, X, Y, 1), s = MH * z * sc;
        K.figure(ctx, x, y, s, -1, pose, look, light(P), { shadowA: P.shadowA });
        out[kind] = { x, y, s, top: y - s * 1.02, hand: [x - pose.hands[1][0] * s, y + pose.hands[1][1] * s] };
      } });
    }
  }
  // ropes: the leader's hand -> first camel; each camel's back -> the next camel's halter
  list.push({ Y: GY + 900, f: () => {
    const z = cam.z;
    if (out.lead && out.c0) rope(ctx, out.lead.hand, out.c0.ring, 26 * z, z);
    if (out.c0 && out.c1) rope(ctx, out.c0.back, out.c1.ring, 40 * z, z);
    if (out.c1 && out.c2) rope(ctx, out.c1.back, out.c2.ring, 40 * z, z);
  } });
  return out;
}
const sorted = (list) => list.sort((a, b) => a.Y - b.Y).forEach((a) => a.f());

// ------------------------------------------------------------------ shots
const cam0 = () => K.makeCam();
const O = () => ({ lights: [] });
// S1 sunset: the caravan on a dune crest across the low sun (cover)
const crest = (X) => -70 - 26 * Math.sin(X / 640) - 14 * Math.sin(X / 260 + 1);
function S1(ctx, t) {
  const cam = cam0(), P = TOD.sunset, o = O();
  cam.z = kf(t, [[0, 0.74], [1, 0.74], [8.6, 0.8]]); cam.x = kf(t, [[0, 1000], [1, 1000], [8.6, 760]]); cam.hy = kf(t, [[0, 1440], [1, 1440], [8.6, 1400]]);
  sky(ctx, cam, t, P, { bigSun: true, cloudSpeed: 5 });
  K.drawLayer(ctx, cam, A.far, 0);
  K.haze(ctx, cam.hy - 40, 110, P.hazeC, P.hazeA);
  // the near dune with its crest; the caravan walks along the crest line
  K.profile(ctx, cam, 1, (X) => crest(X), [[0, '#c98a58'], [0.25, '#a86a44'], [1, '#6e4630']], { rim: '#ffd08a', rimW: 3, rimA: 0.9 });
  duneTexture(ctx, cam, t);
  const list = [];
  const X0 = 450 - 150 * t;
  const out = caravan(ctx, cam, t, P, X0, 150, list, { yOf: crest });
  sorted(list);
  if (out.lead) ANCH.alight = [out.lead.x, out.lead.top - 60];
  sandDrift(ctx, cam, t, 0.6);
  // a dark dune close to the camera, sliding by (depth)
  K.profile(ctx, cam, 1.5, (X) => 520 + 60 * Math.sin(X / 380) + 30 * Math.sin(X / 150 + 2), [[0, '#5a3626'], [1, '#2e1c16']], { rim: '#ffb070', rimW: 2.5, rimA: 0.55 });
  finish(ctx, cam, t, P, o);
}
// wind ripples and soft shading on the dune under the crest (backlit: dark with warm ripple edges)
function duneTexture(ctx, cam, t) {
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 90; i++) {
    const X = cam.x - 900 + K.rnd(i, 901) * 1800 / cam.z, Yw = 20 + Math.pow(K.rnd(i, 902), 0.7) * 700;
    const [x, y, z] = K.proj(cam, X, Yw, 1), L = (40 + K.rnd(i, 903) * 120) * z * (0.6 + Yw / 600);
    if (y > H + 20) continue;
    ctx.strokeStyle = K.rgba('#ffc27a', 0.26 + 0.16 * K.rnd(i, 904)); ctx.lineWidth = 2.4 * z;
    ctx.beginPath(); ctx.moveTo(x - L, y); ctx.quadraticCurveTo(x, y - L * 0.07, x + L, y + L * 0.03); ctx.stroke();
    ctx.strokeStyle = 'rgba(40,20,12,0.22)'; ctx.beginPath(); ctx.moveTo(x - L, y + 4 * z); ctx.quadraticCurveTo(x, y + 4 * z - L * 0.07, x + L, y + 4 * z + L * 0.03); ctx.stroke();
  }
  // long shadows of the low sun across the dune
  const g = ctx.createLinearGradient(0, cam.hy - 60, 0, H); g.addColorStop(0, 'rgba(30,14,10,0)'); g.addColorStop(1, 'rgba(30,14,10,0.35)');
  ctx.fillStyle = g; ctx.fillRect(0, cam.hy - 60, W, H);
  ctx.restore();
}
// S2 tracking beside the caravan; the leader points ahead; the camera finds the halt
const S2X0 = (t) => 2900 - 160 * (t - 8.4);
function camp(ctx, cam, t, P, o, list) {
  // the halt: acacia, outcrop
  const [ax, ay, az] = K.proj(cam, -120, FB - 40, 1);
  ctx.save(); ctx.globalAlpha = 0.3; ctx.drawImage(K.glowSprite('#2a1a10'), ax - 380 * az, ay - 30 * az, 760 * az, 70 * az); ctx.restore();
  ctx.save(); ctx.translate(ax, ay); ctx.transform(1, 0, 0.012 * Math.sin(t * 0.9), 1, 0, 0); ctx.drawImage(A.acacia.c, -A.acacia.bx * az, -A.acacia.by * az, A.acacia.c.width * az, A.acacia.c.height * az); ctx.restore();
  const [rx, ry, rz] = K.proj(cam, 1150, FB - 30, 1);
  ctx.drawImage(A.rocks.c, rx, ry - A.rocks.h * rz * 0.98, A.rocks.w * rz, A.rocks.h * rz);
}
function S2(ctx, t) {
  const cam = cam0(), P = K.palAt(t, [[8.4, TOD.sunset], [14.2, TOD.golden]]), o = O();
  const X0 = S2X0(t);
  cam.z = kf(t, [[8.4, 1.05], [12.4, 1.05], [14.2, 0.7]]);
  cam.x = kf(t, [[8.4, X0 + 260], [12.2, S2X0(12.2) + 200], [14.2, 400]]);
  cam.hy = kf(t, [[8.4, 1080], [12.4, 1080], [14.2, 1250]]);
  sky(ctx, cam, t, P);
  land(ctx, cam, t, P);
  camp(ctx, cam, t, P, o);
  const list = [];
  const out = caravan(ctx, cam, t, P, X0, 160, list, { point: (tt) => pulse(tt, 11.2, 11.6, 12.6, 13.0) });
  sorted(list);
  sandDrift(ctx, cam, t, 0.4);
  K.drawLayer(ctx, cam, A.fg, 0);
  finish(ctx, cam, t, P, o);
}
// the halt: positions where they stop
const STOP = { lead: [470, GY + 30], c0: [820, GY - 30], c1: [1100, GY - 60], t2: [1040, GY + 40], c2: [1380, GY - 20], t3: [1620, GY + 30] };
const ARR = {   // arrival paths (S3)
  lead: [[14.2, 860, GY + 30], [16.4, 470, GY + 30]],
  c0: [[14.2, 1190, GY - 30], [16.4, 820, GY - 30]],
  c1: [[14.2, 1540, GY - 60], [16.9, 1100, GY - 60]],
  t2: [[14.2, 1460, GY + 40], [16.9, 1040, GY + 40]],
  c2: [[14.2, 1880, GY - 20], [17.4, 1380, GY - 20]],
  t3: [[14.2, 2160, GY + 30], [17.4, 1620, GY + 30]],
};
const KNEEL = { c0: [16.6, 17.3, 17.2, 18.0], c1: [17.2, 17.9, 17.8, 18.6], c2: [17.8, 18.5, 18.4, 19.2] };   // front down, then hind down
const RISE = { c0: [52.6, 53.3, 53.2, 53.9], c1: [53.3, 54.0, 53.9, 54.6], c2: [54.0, 54.7, 54.6, 55.3] };   // hind up, then front up
const LOADS = { c0: [21.0, 50.6], c1: [27.0, 51.4], c2: [27.0, 51.8] };   // [unloaded at, loaded again at]
function camelState(k, t) {
  const ci = +k[1];
  let kfv = 0, khv = 0;
  const kn = KNEEL[k], ri = RISE[k];
  if (t >= kn[0]) { kfv = io(t, kn[0], kn[1]); khv = io(t, kn[2], kn[3]); }
  if (t >= ri[0]) { khv = 1 - io(t, ri[0], ri[1]); kfv = 1 - io(t, ri[2], ri[3]); }
  const ld = LOADS[k], load = t < ld[0] ? 1 : t < ld[1] ? 0 : 1;
  return { kf: kfv, kh: khv, col: CAMCOL[ci], chew: t + ci * 1.3, load, neck: 0.1 * (kfv > 0.3 && kfv < 0.95 ? 1 : 0), amp: 1 };
}
// everyone's place at time t in the camp shots (S3 .. S7b)
function campActors(ctx, cam, t, P, o, list, opt = {}) {
  const out = {};
  // camels
  for (const k of ['c0', 'c1', 'c2']) {
    const st = camelState(k, t);
    let X = STOP[k][0], Y = STOP[k][1], moving = false, dist = 0;
    if (t < ARR[k][1][0]) { const p = pathAt(t, ARR[k]); X = p.X; Y = p.Y; moving = p.moving; dist = p.dist; }
    if (t > DEP.start) { const p = pathAt(t, DEP[k]); X = p.X; Y = p.Y; moving = p.moving; dist = p.dist; }
    st.ph = (dist + 300 * +k[1]) / 300; st.amp = moving ? 1 : 0.06;
    list.push({ Y: Y - 5, f: () => { out[k] = drawCamel(ctx, cam, X, Y, -1, st, P); } });
  }
  // the men
  for (const who of ['lead', 't2', 't3']) {
    const s = manState(who, t);
    if (!s) continue;
    list.push({ Y: s.Y, f: () => {
      if (s.sleep) { sleeper(ctx, cam, s.X, s.Y, LK[who], t, s.facing, s.alpha ?? 1); out[who] = { ...K.proj(cam, s.X, s.Y, 1) }; return; }
      const f = man(ctx, cam, s.X, s.Y, s.facing, s.pose, LK[who], P, { light: s.light || {} });
      out[who] = f;
      if (s.carry) { const h = f.hand(1); sack(ctx, h[0], h[1] + 0.1 * f.s, f.s * 0.9, s.carry); }
    } });
  }
  // the lead rope from the leader's hand to the first camel's halter (arriving, and leaving at dawn)
  const lead = t < ARR.lead[1][0] + 1.2 || t > DEP.start - 1.0;
  if (lead) list.push({ Y: GY + 900, f: () => { if (out.lead?.hand && out.c0) { const h = out.lead.hand(1); rope(ctx, h, out.c0.ring, (t > DEP.start || t < ARR.lead[1][0] ? 24 : 60) * cam.z, cam.z); } } });
  return out;
}
// ---------------------------------------------- who does what (positions, poses)
const DEP = { start: 54.6,
  lead: [[54.6, 470, GY + 30], [58.6, 470 - 4 * 150, GY + 30]],
  c0: [[54.6, 820, GY - 30], [58.6, 820 - 600, GY - 30]],
  c1: [[54.6, 1100, GY - 60], [58.6, 500, GY - 60]],
  t2: [[54.6, 900, GY + 10], [58.6, 300, GY + 10]],
  c2: [[54.6, 1380, GY - 20], [58.6, 780, GY - 20]],
  t3: [[54.6, 1620, GY + 30], [58.6, 1020, GY + 30]],
};
const FIREP = [300, GY + 90], WORDS = [160, GY + 110];
function manState(who, t) {
  const walk = (k, stride = 0.62) => { const p = pathAt(t, k); return { X: p.X, Y: p.Y, facing: p.dir ?? -1, pose: p.moving ? K.walkPose(p.dist / MH, { stride, lean: 0.05 }) : K.standPose({}), moving: p.moving }; };
  if (t > DEP.start) { const s = walk(DEP[who]); s.facing = -1; if (who === 'lead') s.pose.hands[1] = [-0.16, -0.5]; return s; }
  if (t < ARR[who][1][0]) { const s = walk(ARR[who]); s.facing = -1; if (who === 'lead') s.pose.hands[1] = [-0.16, -0.5]; return s; }
  if (who === 'lead') {
    // 16.4 stops by the first camel, raises his hand to its neck (the camels kneel) ...
    if (t < 19.0) { const p = K.standPose({ lean: 0.02 }); const u = pulse(t, 16.3, 16.6, 17.4, 17.8); p.hands = [[K.lerp(0.02, 0.26, u), K.lerp(-0.5, -0.86, u)], [-0.16, -0.5]]; return { X: STOP.lead[0], Y: STOP.lead[1], facing: 1, pose: p }; }
    // ... walks to the fire place, kneels and lights the fire (24.6 .. 28.4)
    if (t < 24.6) return { X: STOP.lead[0], Y: STOP.lead[1], facing: 1, pose: K.standPose({ hands: [[0.12, -0.6], [0.1, -0.58]] }) };
    if (t < 25.4) { const s = walk([[24.6, STOP.lead[0], STOP.lead[1]], [25.4, FIREP[0] + 60, FIREP[1] - 30]]); s.facing = -1; return s; }
    if (t < 29.8) {
      const strike = t > 25.8 && t < 26.8 ? Math.sin((t - 25.8) * 18) * 0.03 : 0, blow = pulse(t, 26.9, 27.2, 27.8, 28.1);
      const p = K.kneelPose({ lean: 0.35 + 0.25 * blow, headTilt: 0.25 }); p.hands = [[0.3 + strike, -0.18], [0.32 - strike, -0.17]];
      const up = io(t, 29.0, 29.6);
      if (up > 0.5) return { X: FIREP[0] + 60, Y: FIREP[1] - 30, facing: -1, pose: K.standPose({ lean: 0.1 * (1 - up) }) };
      return { X: FIREP[0] + 60, Y: FIREP[1] - 30, facing: -1, pose: p };
    }
    // 29.8 steps away from the fire to the edge of the light, facing the dark desert (left); says the words
    if (t < 30.9) { const s = walk([[29.8, FIREP[0] + 60, FIREP[1] - 30], [30.9, WORDS[0], WORDS[1]]], 0.55); s.facing = -1; return s; }
    if (t < 38.6) {
      const lift = io(t, 33.4, 34.4);
      const p = K.standPose({ lean: 0.03, headTilt: K.lerp(0.18, -0.02, lift) });
      p.hands = [[0.09, -0.58], [0.11, -0.57]];
      return { X: WORDS[0], Y: WORDS[1], facing: -1, pose: p, light: { dir: 1, rim: '#ffa850', rimA: 0.9 } };
    }
    // night: asleep by the fire; dawn: up
    if (t < 49.6) return { X: 500, Y: GY + 50, facing: 1, sleep: true };
    return { X: STOP.lead[0], Y: STOP.lead[1], facing: t > 53.0 ? -1 : 1, pose: K.standPose({ hands: [[0.12, -0.6], [t > 53.0 ? -0.16 : 0.2, -0.5]] }) };
  }
  if (who === 't2') {
    // unloads the first camel (20.8 .. 24.2): lifts a sack off its back and sets it down by the tent
    if (t < 20.8) return { X: STOP.t2[0], Y: STOP.t2[1], facing: -1, pose: K.standPose({}) };
    if (t < 21.2) { const s = walk([[20.8, STOP.t2[0], STOP.t2[1]], [21.2, 880, GY + 10]]); s.facing = -1; return s; }
    if (t < 22.0) { const u = io(t, 21.2, 21.6); const p = K.standPose({ lean: -0.05 * u }); p.hands = [[0.08, K.lerp(-0.6, -0.98, u)], [0.1, K.lerp(-0.6, -0.97, u)]]; if (t > 21.6) { const d = io(t, 21.6, 22.0); p.hands = [[0.12, K.lerp(-0.98, -0.66, d)], [0.14, K.lerp(-0.97, -0.65, d)]]; } return { X: 880, Y: GY + 10, facing: -1, pose: p, carry: t > 21.6 ? '#b8975e' : null }; }
    if (t < 23.4) { const s = walk([[22.0, 880, GY + 10], [23.4, 640, GY - 20]]); s.facing = -1; s.pose.hands = [[0.12, -0.66], [0.14, -0.65]]; s.carry = '#b8975e'; return s; }
    if (t < 24.2) { const d = io(t, 23.4, 23.9); const p = K.standPose({ lean: 0.45 * pulse(t, 23.4, 23.8, 23.95, 24.2) }); p.hands = [[0.2, K.lerp(-0.66, -0.3, d)], [0.22, K.lerp(-0.65, -0.29, d)]]; return { X: 640, Y: GY - 20, facing: -1, pose: p, carry: t < 23.9 ? '#b8975e' : null }; }
    // the tent (24.8 .. 26.8): raises the right pole
    if (t < 31.2) { const up = io(t, 25.0, 26.6); const p = K.standPose({ lean: 0.04 }); p.hands = [[0.14, K.lerp(-0.6, -0.95, up)], [0.16, K.lerp(-0.6, -0.92, up)]]; if (t > 27.0) p.hands = [[0.05, -0.5], [0.08, -0.5]]; return { X: 170, Y: FB + 40, facing: -1, pose: p }; }
    if (t < 38.6) return { X: FIREP[0] + 170, Y: FIREP[1] - 10, facing: -1, pose: K.sitPose({ hands: [[0.17, -0.17], [0.19, -0.16]] }) };
    if (t < 49.6) return { X: 40, Y: GY - 6, facing: 1, sleep: true };
    // dawn: loads the camels
    const lift = pulse(t, 49.8, 50.2, 50.4, 50.7);
    const p = K.standPose({ lean: -0.04 * lift }); p.hands = [[0.1, K.lerp(-0.62, -1.0, lift)], [0.12, K.lerp(-0.6, -0.98, lift)]];
    return { X: 900, Y: GY + 10, facing: -1, pose: p, carry: t < 50.45 ? '#b8975e' : null };
  }
  if (who === 't3') {
    // unrolls the rug in front of the tent (21.0 .. 23.6), raises the left pole (25 .. 26.6)
    if (t < 20.6) return { X: STOP.t3[0], Y: STOP.t3[1], facing: -1, pose: K.standPose({}) };
    if (t < 24.6) { const k2 = K.kneelPose({ lean: 0.5, headTilt: 0.2 }); k2.hands = [[0.34, -0.12], [0.36, -0.11]]; const X = -120 + 340 * io(t, 21.0, 23.6); return { X: X - 60, Y: GY - 10, facing: 1, pose: k2 }; }
    if (t < 31.2) { const up = io(t, 25.0, 26.6); const p = K.standPose({ lean: 0.04 }); p.hands = [[0.14, K.lerp(-0.6, -0.95, up)], [0.16, K.lerp(-0.6, -0.92, up)]]; if (t > 27.0) p.hands = [[0.05, -0.5], [0.08, -0.5]]; return { X: -270, Y: FB + 40, facing: 1, pose: p }; }
    if (t < 38.6) return { X: FIREP[0] + 290, Y: FIREP[1] + 10, facing: -1, pose: K.sitPose({ hands: [[0.17, -0.17], [0.19, -0.16]] }) };
    if (t < 49.6) return { X: -200, Y: GY - 10, facing: 1, sleep: true };
    return { X: STOP.t3[0], Y: STOP.t3[1], facing: -1, pose: K.standPose({ hands: [[0.12, -0.7], [0.14, -0.69]] }) };
  }
}
// the camp drawing shared by S3 .. S7: halt, tent, rug, fire, sacks, camels, men
function campShot(ctx, t, camK, P, opts = {}) {
  const cam = cam0(), o = O();
  cam.z = kf(t, camK.z); cam.x = kf(t, camK.x); cam.hy = kf(t, camK.hy);
  sky(ctx, cam, t, P, opts.sky || {});
  land(ctx, cam, t, P);
  camp(ctx, cam, t, P, o);
  const list = [];
  // the tent (raised 25.0 .. 26.6, lowered at dawn 50.6 .. 51.8), the rug, the sacks set down, the fire
  const tu = t < 24.8 ? -1 : io(t, 25.0, 26.6) * (1 - io(t, 50.6, 51.8));
  if (t > 20.0 && t < 54.6 + 1) list.push({ Y: FB + 20, f: () => { if (tu < 0) { tent(ctx, cam, -260, FB + 30, 520, 270, 0, P, o); } else tent(ctx, cam, -260, FB + 30, 520, 270, tu, P, o); } });
  if (t > 21.0 && t < 52.0) list.push({ Y: GY - 40, f: () => rug(ctx, cam, -180, GY - 10, 380, io(t, 21.0, 23.6)) });
  if (t > 23.9 && t < 50.4) list.push({ Y: GY - 22, f: () => { const [x, y, z] = K.proj(cam, 640 + 60, GY - 20, 1); sack(ctx, x, y, MH * z * 0.9); } });
  if (t > 27.0 && t < 51.4) list.push({ Y: GY - 12, f: () => { for (const [X, Y, c] of [[560, GY - 4, '#a8875a'], [600, GY + 16, '#9c7a50']]) { const [x, y, z] = K.proj(cam, X, Y, 1); sack(ctx, x, y, MH * z * 0.9, c); } } });
  const fI = t < 26.2 ? 0 : t < 28.6 ? io(t, 26.2, 28.4) : t < 38.6 ? 1 : t < 49.0 ? K.lerp(1, 0.08, io(t, 38.8, 46.0)) : 0;
  if (t > 25.4 && t < 54.6 + 2) list.push({ Y: FIREP[1], f: () => fire(ctx, cam, FIREP[0], FIREP[1], fI, t, o) });
  const out = campActors(ctx, cam, t, P, o, list);
  sorted(list);
  opts.after?.(out, cam, o);
  if (opts.drift) sandDrift(ctx, cam, t, opts.drift);
  K.drawLayer(ctx, cam, A.fg, 0);
  finish(ctx, cam, t, P, o);
  return { cam, out };
}
function S3(ctx, t) {        // arrival; the camels kneel
  campShot(ctx, t, { z: [[14.2, 0.7], [20.8, 0.78]], x: [[14.2, 420], [17.0, 700], [20.8, 760]], hy: [[14.2, 1250], [20.8, 1220]] }, K.palAt(t, [[14.2, TOD.golden], [20.8, TOD.sunset]]),
    { after: (out) => { if (out.lead) ANCH.alight = [out.lead.x, out.lead.top - 60]; }, drift: 0.3 });
}
function S4a(ctx, t) {       // dusk: unloading; the rug
  campShot(ctx, t, { z: [[20.8, 1.25], [24.8, 1.3]], x: [[20.8, 820], [22.4, 760], [24.8, 620]], hy: [[20.8, 1050], [24.8, 1040]] }, K.palAt(t, [[20.8, TOD.sunset], [24.8, TOD.dusk]]));
}
function S4b(ctx, t) {       // the tent goes up, the fire is lit; night falls
  campShot(ctx, t, { z: [[24.8, 0.86], [29.6, 0.95]], x: [[24.8, 200], [29.6, 260]], hy: [[24.8, 1180], [29.6, 1150]] }, K.palAt(t, [[24.8, TOD.dusk], [29.6, TOD.night]]));
}
function S5a(ctx, t) {       // he steps to the edge of the light
  campShot(ctx, t, { z: [[29.6, 1.25], [31.8, 1.3]], x: [[29.6, 300], [31.8, 210]], hy: [[29.6, 1040], [31.8, 1030]] }, TOD.night,
    { after: (out) => { if (out.lead) ANCH.says = [out.lead.x - 40, out.lead.top - 60]; } });
}
function S5b(ctx, t) {       // the words
  campShot(ctx, t, { z: [[31.8, 1.75], [38.6, 1.95]], x: [[31.8, 180], [38.6, 150]], hy: [[31.8, 930], [38.6, 900]] }, TOD.night,
    { after: (out) => { if (out.lead) ANCH.words = [Math.max(330, out.lead.x - 120), out.lead.top - 70]; } });
}
function S6a(ctx, t) {       // the night passes (time-lapse)
  const moon = (tt) => { const u = K.prog(tt, 38.6, 46.0); return [K.lerp(W * 0.92, W * 0.1, u), 520 - 260 * Math.sin(Math.PI * u)]; };
  campShot(ctx, t, { z: [[38.6, 0.74], [45.4, 0.78]], x: [[38.6, 520], [45.4, 500]], hy: [[38.6, 1290], [45.4, 1280]] }, K.palAt(t, [[38.6, TOD.night], [44.0, TOD.night], [45.4, TOD.night]]),
    { sky: { trails: [38.6, 0.09], moon }, drift: 0.25, after: () => { ANCH.safe = [W / 2, 640]; } });
}
function S6b(ctx, t) {       // close: embers, the sleeping leader breathing, a camel chewing; the first light
  campShot(ctx, t, { z: [[45.4, 1.55], [49.6, 1.68]], x: [[45.4, 560], [49.6, 590]], hy: [[45.4, 980], [49.6, 960]] }, K.palAt(t, [[45.4, TOD.night], [47.6, TOD.night], [49.6, TOD.predawn]]),
    { sky: { trails: [38.6, 0.09] } });
}
function S7a(ctx, t) {       // dawn: loading, the tent comes down
  campShot(ctx, t, { z: [[49.6, 1.05], [52.4, 1.0]], x: [[49.6, 720], [52.4, 640]], hy: [[49.6, 1120], [52.4, 1130]] }, K.palAt(t, [[49.6, TOD.predawn], [52.4, TOD.dawn]]));
}
function S7b(ctx, t) {       // the camels rise; they move on
  campShot(ctx, t, { z: [[52.4, 0.82], [57.0, 0.8]], x: [[52.4, 760], [57.0, 520]], hy: [[52.4, 1200], [57.0, 1210]] }, K.palAt(t, [[52.4, TOD.dawn], [57.0, TOD.morning]]),
    { after: (out) => { if (out.lead) ANCH.leaves = [Math.max(300, out.lead.x), out.lead.top - 60]; }, drift: 0.25 });
}
function S7c(ctx, t) {       // wide: they go on over the dunes; the empty halt; the camera rises to the morning sky
  const cam = cam0(), P = K.palAt(t, [[57.0, TOD.morning], [68.5, TOD.morning]]), o = O();
  cam.z = kf(t, [[57.0, 0.62], [68.5, 0.56]]); cam.x = kf(t, [[57.0, 420], [68.5, 300]]); cam.hy = kf(t, [[57.0, 1290], [62.0, 1340], [68.5, 1360]]);
  sky(ctx, cam, t, P);
  land(ctx, cam, t, P);
  camp(ctx, cam, t, P, o);
  // the cold fire ring and the marks of the camp
  const [fx, fy, fz] = K.proj(cam, FIREP[0], FIREP[1], 1);
  ctx.save(); ctx.globalAlpha = 0.5; ctx.drawImage(K.glowSprite('#2a1a10'), fx - 70 * fz, fy - 14 * fz, 140 * fz, 30 * fz); ctx.restore();
  for (let i = 0; i < 9; i++) { const a = Math.PI * (i / 8); ctx.fillStyle = '#6e5a4a'; ctx.beginPath(); ctx.ellipse(fx - Math.cos(a) * 70 * fz, fy + 4 * fz - Math.sin(a) * 4 * fz, 13 * fz, 8 * fz, 0, 0, K.TAU); ctx.fill(); }
  const list = [];
  const X0 = 470 - 150 * (t - 54.6);
  for (const [kind, dx, Y0, ci] of CAR) {
    const X = X0 + dx * 0.85;
    list.push({ Y: Y0, f: () => {
      const [x, y, z] = K.proj(cam, X, Y0, 1);
      if (kind === 'camel') camel(ctx, x, y, CS * z * dS(Y0), -1, { ph: (150 * t + dx * 0.37) / 300, amp: 1, col: CAMCOL[ci], chew: t, load: 1 }, P);
      else K.figure(ctx, x, y, MH * z * dS(Y0), -1, K.walkPose((150 * t + dx * 0.53) / MH, { stride: 0.62, lean: 0.05 }), LK[kind], light(P), { shadowA: P.shadowA });
    } });
  }
  sorted(list);
  sandDrift(ctx, cam, t, 0.3);
  K.drawLayer(ctx, cam, A.fg, 0);
  finish(ctx, cam, t, P, o);
}

const SHOTS = [[0, S1, 0.8], [8.4, S2, 0], [14.2, S3, 0], [20.8, S4a, 0.6], [24.8, S4b, 0.6], [29.6, S5a, 0], [31.8, S5b, 0.8], [38.6, S6a, 0], [45.4, S6b, 0.7],
  [49.6, S7a, 0], [52.4, S7b, 0.9], [57.0, S7c, 0]];
function draw(ctx, t) {
  for (const k in ANCH) delete ANCH[k];
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][0]) i--;
  const nb = SHOTS[i + 1], pb = SHOTS[i], prevD = i > 0 ? SHOTS[i - 1][2] : 0;
  if (nb && pb[2] > 0 && t > nb[0] - pb[2] / 2) return dissolve(ctx, t, pb[1], nb[1], K.prog(t, nb[0] - pb[2] / 2, nb[0] + pb[2] / 2));
  if (i > 0 && prevD > 0 && t < pb[0] + prevD / 2) return dissolve(ctx, t, SHOTS[i - 1][1], pb[1], K.prog(t, pb[0] - prevD / 2, pb[0] + prevD / 2));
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
  style: 'landscape', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 960 }, hookBias: 0.05,
  endRegion: { top: 210, bottom: 1060 }, endBias: 0.15,
  scrim: 0.36, vignette: 0.45, grain: 0.045,
};
