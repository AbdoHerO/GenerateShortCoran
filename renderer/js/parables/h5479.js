// h5479 «الدعاء لا يرد بين الأذان والإقامة» : STYLE "night_house" (r06), a village mosque at the end of the night.
// The picture is the hadith's own: the time BETWEEN the call to prayer and the iqama.
//   the adhan: the muezzin stands on the minaret's balcony, his hands raised to his ears (no voice is heard: the reel
//   has ambience only); then he goes in;
//   between: inside the lit prayer hall a man sits facing the mihrab with his hands raised in du'a, while the sky in
//   the arched windows turns from night to dawn (a time-lapse: the stars fade, the horizon pales, the lanterns weaken)
//   and a second man comes in and prays; label «بَيْنَ الأَذَانِ وَالإِقَامَةِ» (cut from the hadith);
//   the iqama: the man rises and both stand side by side in the row.
// Nothing is written on the walls (plain arches and a plain mihrab niche), no Kaaba, nothing for the unseen. No text
// here: the core draws the title, the label, the hadith page, the source and the brand.
const MH = 360, GY = 300, PS = 2;
const HALL = { x0: -300, w: 1000, h: 720, floor: 700 };          // the hall canvas (world units), its floor line
const MIN = { X: -470, w: 240, h: 1330, balc: 300 };             // minaret: centre X, canvas size, balcony floor (canvas y)
const BALC_Y = GY - (MIN.h - 10 - MIN.balc);                     // world Y of the balcony floor
const A = { X: 316 }, B = { X0: -400, X1: 262 };                 // the man in du'a; the man who comes in (to stand beside him)
// rise: the iqama, a cut to a wider shot where he now stands in the row
const T = { adhan: [3.4, 4.0, 7.0, 7.5], gone: [7.5, 8.1], dua: [8.0, 8.8], walk: [9.1, 12.3], rise: 14.6 };
let K, D, SKYN, SKYD, HILLS, PLAIN, PALMS, FG, HALLV, MINV, WINS = [], MIHRAB, LANTS = [];
const LOOK = {
  a: { skin: '#c39672', beard: '#2c211b', robe: '#ede4cf', wrap: '#f4eee0', wrapStyle: 'cap' },
  b: { skin: '#b98c68', beard: '#3a2a20', robe: '#c9b89a', wrap: '#ece6d8', wrapStyle: 'turban' },
  m: { skin: '#c49a76', beard: '#4a3a30', robe: '#e7ddc8', wrap: '#f2ecde', wrapStyle: 'turban' },
};
// the time-lapse: night before the adhan -> true dawn -> the bright blue before the iqama
const SKYP = [
  [0, { dawn: 0, star: 1, lamp: 1, top: '#0a0d2c', win0: '#0c1034', win1: '#22265a' }],
  [4.5, { dawn: 0.06, star: 0.95, lamp: 1, top: '#0b0e2e', win0: '#0d1236', win1: '#2c2e66' }],
  [9.5, { dawn: 0.32, star: 0.75, lamp: 0.95, top: '#10163e', win0: '#141c4c', win1: '#5c5a92' }],
  [14.5, { dawn: 0.72, star: 0.32, lamp: 0.82, top: '#182460', win0: '#1e2a66', win1: '#c4a4ae' }],
  [24, { dawn: 0.86, star: 0.16, lamp: 0.75, top: '#1c2a66', win0: '#24326c', win1: '#d8b6b2' }],
];

// ------------------------------------------------------------------ painting (init)
function setup(k, d) {
  K = k; D = d;
  const sky = (stops, cl) => K.paintSky({ w: 2160, h: 1600, stops, seed: 29, paint: 1, dabs: 1.1, jitter: 0.1, vary: 0.12, clouds: cl });
  SKYN = sky([[0, '#090c2a'], [0.4, '#171b46'], [0.78, '#2c2d60'], [1, '#3e3a6e']], { y0: 0.2, y1: 0.78, cover: 0.38, col: '#22244c', lit: '#4a4a7c', litBottom: 0.5, sx: 560, sy: 80, alpha: 0.7 });
  SKYD = sky([[0, '#141d4a'], [0.42, '#283672'], [0.76, '#6e6ea4'], [1, '#e6b8a8']], { y0: 0.25, y1: 0.8, cover: 0.3, col: '#343a72', lit: '#cfa0a4', litBottom: 0.8, sx: 560, sy: 80, alpha: 0.55 });
  const hills = K.paintRidge({ w: 2400, h: 320, seed: 63, top: 130, amp: 40, cells: 5, stops: [[0, '#4a4878'], [1, '#2e2c54']], paint: 0.8, rim: { col: '#d8c8e6', a: 0.3, w: 2 } });
  HILLS = { variants: [K.tint(hills.c, '#1a1a40', 0.55), hills.c], p: 0.2, x0: -1200, y0: -160, tile: true };
  const plain = K.paintRidge({ w: 2800, h: 1500, seed: 73, top: 34, amp: 6, cells: 7, paint: 1, dabs: 1.1, vary: 0.16,
    stops: [[0, '#8a7480'], [0.05, '#76606e'], [0.3, '#5a4656'], [1, '#2e2230']], rim: { col: '#f0d8d0', a: 0.3, w: 2 }, deco: (x) => ground(x) });
  PLAIN = { variants: [K.tint(plain.c, '#1c1838', 0.62), K.tint(plain.c, '#6a6090', 0.22)], p: 1, x0: -1400, y0: -24, tile: true };
  const palms = paintPalms();
  PALMS = { variants: [K.tint(palms, '#14102a', 0.5), palms], p: 1, x0: -1400, y0: GY - 860 };
  const fg = paintFG();
  FG = { variants: [fg, K.tint(fg, '#c0a8c8', 0.0, { lift: '#6a5a78', liftA: 0.18 })], p: 1.35, x0: -1400, y0: GY + 320, tile: true };
  const hall = paintHall(), mina = paintMinaret();
  HALLV = [K.tint(hall, '#2a2c5c', 0.42), K.tint(hall, '#8a8ab8', 0.16)];
  MINV = [K.tint(mina, '#22244e', 0.5), K.tint(mina, '#9a94c0', 0.18)];
}
function ground(x) {
  for (let i = 0; i < 160; i++) {
    const cx = K.rnd(i, 410) * 2800, cy = 40 + Math.pow(K.rnd(i, 411), 0.7) * 1300, r = 3 + K.rnd(i, 412) * 8 * (0.5 + cy / 700);
    x.fillStyle = K.shade('#3e2e3c', (K.rnd(i, 413) - 0.5) * 0.3); x.beginPath(); x.ellipse(cx, cy, r * 1.6, r * 0.8, 0, 0, K.TAU); x.fill();
    x.fillStyle = 'rgba(255,235,225,0.18)'; x.beginPath(); x.ellipse(cx - r * 0.3, cy - r * 0.35, r * 0.8, r * 0.28, 0, 0, K.TAU); x.fill();
  }
  // a paved courtyard in front of the mosque (flat stones)
  for (let i = 0; i < 260; i++) {
    const cx = 1400 - 760 + K.rnd(i, 430) * 1700, cy = 290 + K.rnd(i, 431) * 80;
    x.fillStyle = K.shade('#9a8490', (K.rnd(i, 432) - 0.5) * 0.25); x.globalAlpha = 0.5; x.beginPath(); x.roundRect(cx, cy, 40 + K.rnd(i, 433) * 50, 7 + K.rnd(i, 434) * 5, 3); x.fill();
  }
  x.globalAlpha = 1; x.lineCap = 'round';
  for (let i = 0; i < 150; i++) {
    const cx = K.rnd(i, 420) * 2800, cy = 30 + K.rnd(i, 421) * 1200, s = 0.6 + cy / 600;
    if (cy > 250 && cy < 400 && Math.abs(cx - 1400) < 900) continue;
    x.strokeStyle = K.shade('#5a5040', (K.rnd(i, 422) - 0.5) * 0.3); x.lineWidth = 2 * s;
    for (let b = 0; b < 6; b++) { const a = -Math.PI / 2 + (b / 5 - 0.5) * 1.2, L = (9 + (b % 3) * 6) * s; x.beginPath(); x.moveTo(cx, cy); x.quadraticCurveTo(cx + Math.cos(a) * L * 0.4, cy + Math.sin(a) * L * 0.7, cx + Math.cos(a) * L, cy + Math.sin(a) * L); x.stroke(); }
  }
}
function palm(x, bx, by, h, lean, col, i) {
  const tx = bx + lean * h, ty = by - h;
  x.strokeStyle = col; x.lineCap = 'round';
  for (let s = 0; s < 14; s++) {
    const u0 = s / 14, u1 = (s + 1) / 14, p = (u) => [bx + lean * h * u * u, by - h * u];
    const [ax, ay] = p(u0), [cx, cy] = p(u1);
    x.lineWidth = 17 - 7 * u0; x.beginPath(); x.moveTo(ax, ay); x.lineTo(cx, cy); x.stroke();
  }
  x.fillStyle = col;
  for (let k = 0; k < 11; k++) {
    const a = -Math.PI / 2 + (k / 10 - 0.5) * 3.6 + (K.rnd(i * 11 + k, 5) - 0.5) * 0.2, L = 120 + (k % 3) * 26 + K.rnd(i * 11 + k, 6) * 30;
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.5 + L * 0.42;
    x.beginPath(); x.moveTo(tx, ty); x.quadraticCurveTo(tx + Math.cos(a) * L * 0.6, ty + Math.sin(a) * L * 0.6 - 18, ex, ey);
    x.quadraticCurveTo(tx + Math.cos(a) * L * 0.55, ty + Math.sin(a) * L * 0.5 + 6, tx, ty); x.fill();
  }
}
function paintPalms() {
  const [c, x] = K.mk(2800, 900);
  palm(x, 1400 + 820, 860, 560, 0.12, '#2c2440', 1);
  palm(x, 1400 + 930, 870, 420, -0.1, '#32294a', 2);
  palm(x, 1400 - 820, 860, 470, -0.14, '#2c2440', 3);
  // low courtyard wall with a gateway, left of the minaret
  x.fillStyle = '#6a5a66'; x.fillRect(1400 - 1180, 790, 520, 80); x.fillStyle = '#7e6c78'; x.fillRect(1400 - 1180, 784, 520, 10);
  x.fillStyle = '#3a2e3e'; x.beginPath(); x.roundRect(1400 - 960, 806, 70, 64, [35, 35, 0, 0]); x.fill();
  for (let i = 0; i < 8; i++) { x.fillStyle = K.shade('#2a2238', (K.rnd(i, 30) - 0.5) * 0.2); x.beginPath(); x.ellipse(1400 + (K.rnd(i, 31) - 0.5) * 2600, 862, 40 + K.rnd(i, 32) * 50, 24 + K.rnd(i, 33) * 22, 0, Math.PI, 0); x.fill(); }
  return c;
}
function paintFG() {
  const [c, x] = K.mk(2800, 600);
  x.filter = 'blur(6px)';
  for (let i = 0; i < 44; i++) {
    const cx = K.rnd(i, 500) * 2800, cy = 160 + K.rnd(i, 501) * 360, s = 0.8 + K.rnd(i, 502) * 1.3;
    if (K.rnd(i, 503) < 0.4) { x.fillStyle = K.shade('#1a1220', (K.rnd(i, 504) - 0.5) * 0.3); x.beginPath(); x.ellipse(cx, cy + 40, 80 * s, 40 * s, 0, Math.PI, 0); x.fill(); continue; }
    x.strokeStyle = K.shade('#1e1826', (K.rnd(i, 505) - 0.5) * 0.3); x.lineWidth = 7 * s; x.lineCap = 'round';
    for (let b = 0; b < 9; b++) { const a = -Math.PI / 2 + (b / 8 - 0.5) * 1.4, L = (70 + (b % 3) * 30) * s; x.beginPath(); x.moveTo(cx, cy + 60); x.quadraticCurveTo(cx + Math.cos(a) * L * 0.4, cy + 60 + Math.sin(a) * L * 0.7, cx + Math.cos(a) * L, cy + 60 + Math.sin(a) * L); x.stroke(); }
  }
  x.filter = 'none';
  return c;
}
// painted surface helper: fill a path with a vertical gradient + brush dabs (painterly)
function painted(x, path, stops, y0, y1, seed, n, vary = 0.16, len = [20, 70], x0 = 0, x1 = null) {
  const g = x.createLinearGradient(0, y0, 0, y1);
  for (const [u, col] of stops) g.addColorStop(u, col);
  x.save(); path(); x.fillStyle = g; x.fill(); x.clip();
  const W1 = x1 ?? x.canvas.width;
  for (let i = 0; i < n; i++) {
    const r2 = K.rnd(i, seed + 1), cy = y0 + r2 * (y1 - y0);
    K.dab(x, x0 + K.rnd(i, seed) * (W1 - x0), cy, len[0] + K.rnd(i, seed + 2) * (len[1] - len[0]), 3 + K.rnd(i, seed + 3) * 6, (K.rnd(i, seed + 4) - 0.5) * 0.2,
      K.shade(K.stopsAt(stops, r2), (K.rnd(i, seed + 5) - 0.5) * vary), 0.35, i + seed);
  }
  x.restore();
}
// pointed arch path (window, niche): centre x, bottom y, width, height (the arch is ~ the top half-width tall)
function archPath(x, cx, by, w, h) {
  const r = w / 2, sh = h - r * 1.15;
  x.beginPath(); x.moveTo(cx - r, by); x.lineTo(cx - r, by - sh);
  x.quadraticCurveTo(cx - r, by - sh - r * 0.9, cx, by - h); x.quadraticCurveTo(cx + r, by - sh - r * 0.9, cx + r, by - sh);
  x.lineTo(cx + r, by); x.closePath();
}
// the prayer hall, cut away: back wall with three arched windows and the mihrab, beams, carpet, flat roof, a small dome
function paintHall() {
  const s = PS, w = HALL.w * s, h = HALL.h * s, F = HALL.floor * s, ceil = (HALL.floor - 470) * s;
  const [c, x] = K.mk(w, h);
  const wall0 = 40 * s, wall1 = w - 40 * s;
  // back wall (lime plaster, warm)
  painted(x, () => { x.beginPath(); x.rect(wall0, ceil, wall1 - wall0, F - ceil); }, [[0, '#6e5048'], [0.5, '#8a6656'], [1, '#9a7460']], ceil, F, 900, 700, 0.18, [30, 110]);
  // dado band along the bottom of the wall + a thin geometric border (no writing)
  x.fillStyle = '#5a3c34'; x.fillRect(wall0, F - 90 * s, wall1 - wall0, 90 * s);
  x.fillStyle = '#c49a66'; x.fillRect(wall0, F - 94 * s, wall1 - wall0, 4 * s);
  x.fillStyle = '#3e5a6a'; for (let k = 0; k < 46; k++) { const cx = wall0 + 12 * s + k * 20 * s; x.beginPath(); x.moveTo(cx, F - 86 * s); x.lineTo(cx + 6 * s, F - 80 * s); x.lineTo(cx, F - 74 * s); x.lineTo(cx - 6 * s, F - 80 * s); x.closePath(); x.fill(); }
  // three arched windows (their sky is drawn live) + the mihrab niche
  WINS = [];
  for (const cxw of [210, 400, 590]) {
    const cx = cxw * s, by = (HALL.floor - 150) * s, ww = 92 * s, wh = 190 * s;
    x.fillStyle = '#4a3028'; archPath(x, cx, by + 8 * s, ww + 18 * s, wh + 16 * s); x.fill();
    x.fillStyle = '#c49a66'; archPath(x, cx, by + 4 * s, ww + 8 * s, wh + 7 * s); x.fill();
    x.save(); x.globalCompositeOperation = 'destination-out'; archPath(x, cx, by, ww, wh); x.fill(); x.restore();
    x.fillStyle = '#6a4632'; x.fillRect(cx - ww / 2 - 14 * s, by, ww + 28 * s, 8 * s);
    WINS.push({ cx: cxw, by: HALL.floor - 150, w: 92, h: 190 });
  }
  const mx = 860 * s, mby = F - 2 * s, mw = 118 * s, mh = 270 * s;
  x.fillStyle = '#c49a66'; archPath(x, mx, mby, mw + 26 * s, mh + 22 * s); x.fill();
  x.fillStyle = '#3e5a6a'; archPath(x, mx, mby, mw + 14 * s, mh + 12 * s); x.fill();
  const ng = x.createLinearGradient(mx - mw / 2, 0, mx + mw / 2, 0); ng.addColorStop(0, '#3a2620'); ng.addColorStop(0.5, '#5a3c30'); ng.addColorStop(1, '#2e1e1a');
  x.fillStyle = ng; archPath(x, mx, mby, mw, mh); x.fill();
  x.strokeStyle = 'rgba(255,220,170,0.25)'; x.lineWidth = 2 * s; archPath(x, mx, mby, mw - 18 * s, mh - 16 * s); x.stroke();
  MIHRAB = { X: 860, top: HALL.floor - 270 };
  // a small wooden minbar beside the mihrab (steps going up to the right... towards the wall)
  x.fillStyle = '#6e4226';
  for (let k = 0; k < 5; k++) x.fillRect((700 + k * 18) * s, F - (30 + k * 24) * s, (64 - k * 4) * s, (30 + k * 24) * s);
  x.fillStyle = '#8a5432'; x.beginPath(); x.moveTo(690 * s, F); x.lineTo(690 * s, F - 28 * s); x.lineTo(790 * s, F - 150 * s); x.lineTo(800 * s, F - 150 * s); x.lineTo(800 * s, F); x.closePath(); x.fill();
  x.strokeStyle = '#b07a4a'; x.lineWidth = 3 * s; x.beginPath(); x.moveTo(690 * s, F - 60 * s); x.lineTo(800 * s, F - 190 * s); x.stroke();
  // ceiling: beam ends and the roof slab, parapet with stepped crenellations, the dome over the mihrab bay
  painted(x, () => { x.beginPath(); x.rect(0, ceil - 40 * s, w, 40 * s); }, [[0, '#b4927a'], [1, '#8a6a58']], ceil - 40 * s, ceil, 910, 90, 0.16, [30, 80]);
  x.fillStyle = '#5a3a26'; x.fillRect(wall0, ceil, wall1 - wall0, 14 * s);
  for (let k = 0; k < 18; k++) { const bx = wall0 + 18 * s + k * 50 * s; x.fillStyle = '#6e4630'; x.fillRect(bx, ceil + 12 * s, 18 * s, 14 * s); x.fillStyle = '#4a2e20'; x.fillRect(bx, ceil + 24 * s, 18 * s, 3 * s); }
  const ptop = ceil - 40 * s;
  x.fillStyle = '#a88a74'; x.fillRect(0, ptop - 18 * s, w, 18 * s);
  for (let k = 0; k < 25; k++) { const bx = 6 * s + k * 40 * s; x.fillStyle = '#a88a74'; x.fillRect(bx, ptop - 34 * s, 22 * s, 18 * s); x.fillRect(bx + 6 * s, ptop - 42 * s, 10 * s, 10 * s); }
  // dome (drum + dome + small finial: a plain knob, no sign)
  const dx = 800 * s, dr = 104 * s, dbase = ptop - 18 * s;
  painted(x, () => { x.beginPath(); x.rect(dx - dr * 0.92, dbase - 46 * s, dr * 1.84, 46 * s); }, [[0, '#b8987e'], [1, '#9a7c66']], dbase - 46 * s, dbase, 920, 40);
  for (let k = 0; k < 7; k++) { x.fillStyle = '#5a3e34'; archPath(x, dx - dr * 0.72 + k * dr * 0.24, dbase - 10 * s, 10 * s, 26 * s); x.fill(); }
  painted(x, () => { x.beginPath(); x.moveTo(dx - dr, dbase - 46 * s); x.bezierCurveTo(dx - dr, dbase - 46 * s - dr * 1.2, dx - dr * 0.12, dbase - 46 * s - dr * 1.25, dx, dbase - 46 * s - dr * 1.42); x.bezierCurveTo(dx + dr * 0.12, dbase - 46 * s - dr * 1.25, dx + dr, dbase - 46 * s - dr * 1.2, dx + dr, dbase - 46 * s); x.closePath(); },
    [[0, '#c4a68c'], [1, '#9c7e68']], dbase - 46 * s - dr * 1.42, dbase - 46 * s, 930, 120, 0.14);
  x.fillStyle = '#c49a66'; x.beginPath(); x.arc(dx, dbase - 46 * s - dr * 1.42 - 8 * s, 8 * s, 0, K.TAU); x.fill(); x.fillRect(dx - 2 * s, dbase - 46 * s - dr * 1.42 - 26 * s, 4 * s, 20 * s);
  // posts at both cut edges, the floor platform, the carpet (red, gold row lines)
  painted(x, () => { x.beginPath(); x.rect(0, ceil - 40 * s, wall0, F - ceil + 40 * s); }, [[0, '#b4927a'], [1, '#8a6a58']], ceil, F, 940, 60);
  painted(x, () => { x.beginPath(); x.rect(wall1, ceil - 40 * s, w - wall1, F - ceil + 40 * s); }, [[0, '#b4927a'], [1, '#8a6a58']], ceil, F, 950, 60);
  painted(x, () => { x.beginPath(); x.rect(0, F, w, h - F); }, [[0, '#8a6c5a'], [1, '#5a4438']], F, h, 960, 80);
  x.fillStyle = '#8a2a2a'; x.fillRect(wall0, F - 8 * s, wall1 - wall0, 8 * s);
  x.fillStyle = '#d8b070'; x.fillRect(wall0, F - 8 * s, wall1 - wall0, 1.5 * s);
  for (let k = 0; k < 9; k++) { x.fillStyle = '#d8b070'; x.fillRect(wall0 + 30 * s + k * 100 * s, F - 7 * s, 2 * s, 6 * s); }
  // texture over all
  x.save(); x.globalCompositeOperation = 'source-atop'; x.globalAlpha = 0.12; x.drawImage(K.TEX.brush, 0, 0, w, h); x.restore();
  LANTS = [[250, ceil / s + 60], [470, ceil / s + 70], [680, ceil / s + 60]];
  return c;
}
// the minaret: square shaft with small arched openings, a balcony on corbels with a railing, an upper stage, a cap
function paintMinaret() {
  const s = PS, w = MIN.w * s, h = MIN.h * s, cx = w / 2, base = h - 10 * s, bal = MIN.balc * s;
  const [c, x] = K.mk(w, h);
  const sw = 120 * s, uw = 86 * s;
  painted(x, () => { x.beginPath(); x.moveTo(cx - sw / 2 - 8 * s, base); x.lineTo(cx - sw / 2, bal + 34 * s); x.lineTo(cx + sw / 2, bal + 34 * s); x.lineTo(cx + sw / 2 + 8 * s, base); x.closePath(); },
    [[0, '#c0a28a'], [0.6, '#a88a74'], [1, '#8a6e5e']], bal, base, 1000, 300, 0.14, [20, 60]);
  // a shaded side to give volume
  const sg = x.createLinearGradient(cx - sw / 2, 0, cx + sw / 2, 0); sg.addColorStop(0, 'rgba(30,20,30,0)'); sg.addColorStop(0.62, 'rgba(30,20,30,0)'); sg.addColorStop(0.63, 'rgba(30,20,30,0.22)'); sg.addColorStop(1, 'rgba(30,20,30,0.3)');
  x.save(); x.globalCompositeOperation = 'source-atop'; x.fillStyle = sg; x.fillRect(0, 0, w, base); x.restore();
  for (const yy of [0.34, 0.56, 0.78]) { x.fillStyle = '#3a2a2e'; archPath(x, cx - 6 * s, bal + (base - bal) * yy, 22 * s, 52 * s); x.fill(); }
  x.fillStyle = '#9a7c66'; for (const yy of [0.25, 0.47, 0.69, 0.9]) x.fillRect(cx - sw / 2 - 2 * s, bal + (base - bal) * yy, sw + 4 * s, 6 * s);
  // the door at the foot (where the muezzin goes in and out of the stair)
  x.fillStyle = '#2e2028'; archPath(x, cx - 6 * s, base, 46 * s, 96 * s); x.fill();
  // corbels + balcony floor
  for (let k = 0; k < 6; k++) { x.fillStyle = '#9a7c66'; x.beginPath(); const kx = cx - 84 * s + k * 32 * s; x.moveTo(kx, bal + 14 * s); x.lineTo(kx + 20 * s, bal + 14 * s); x.lineTo(kx + 14 * s, bal + 40 * s); x.lineTo(kx + 6 * s, bal + 40 * s); x.closePath(); x.fill(); }
  x.fillStyle = '#b89a82'; x.fillRect(cx - 100 * s, bal, 200 * s, 16 * s);
  // upper stage (behind the man on the balcony) with an arched opening, then the cap
  painted(x, () => { x.beginPath(); x.rect(cx - uw / 2, bal - 190 * s, uw, 190 * s); }, [[0, '#c6a890'], [1, '#a88a74']], bal - 190 * s, bal, 1010, 120);
  x.fillStyle = '#3a2a2e'; archPath(x, cx, bal - 70 * s, 34 * s, 80 * s); x.fill();
  x.fillStyle = '#9a7c66'; x.fillRect(cx - uw / 2 - 8 * s, bal - 200 * s, uw + 16 * s, 12 * s);
  painted(x, () => { x.beginPath(); x.moveTo(cx - uw / 2 - 4 * s, bal - 200 * s); x.quadraticCurveTo(cx - uw / 2, bal - 290 * s, cx, bal - 330 * s); x.quadraticCurveTo(cx + uw / 2, bal - 290 * s, cx + uw / 2 + 4 * s, bal - 200 * s); x.closePath(); },
    [[0, '#c8aa92'], [1, '#a2846e']], bal - 330 * s, bal - 200 * s, 1020, 60);
  x.fillStyle = '#c49a66'; x.beginPath(); x.arc(cx, bal - 340 * s, 7 * s, 0, K.TAU); x.fill(); x.fillRect(cx - 2 * s, bal - 362 * s, 4 * s, 18 * s);
  x.save(); x.globalCompositeOperation = 'source-atop'; x.globalAlpha = 0.12; x.drawImage(K.TEX.brush, 0, 0, w, h); x.restore();
  return c;
}
// the balcony railing (drawn in front of the muezzin)
function railing(ctx, cam, v) {
  const [x0, y0, z] = K.proj(cam, MIN.X - 100, BALC_Y - 0.3 * MH * MZ, 1), wdt = 200 * z, ht = 0.3 * MH * MZ * z;
  ctx.fillStyle = K.mix('#5a4c5e', '#a2867a', v); ctx.fillRect(x0, y0 + ht - 6 * z, wdt, 6 * z);
  ctx.fillStyle = K.mix('#6e5c6e', '#b89a86', v); ctx.fillRect(x0, y0, wdt, 8 * z);
  for (let k = 0; k <= 10; k++) ctx.fillRect(x0 + k * (wdt - 6 * z) / 10, y0, 6 * z, ht);
}

// ------------------------------------------------------------------ people
const BW = { period: 0.53, offset: 9.1 };
const MZ = 0.74;                                                  // the muezzin is far up: drawn smaller
const bSpeed = () => (0.31 * MH) / BW.period;
function bX(t) { return Math.min(B.X1, B.X0 + bSpeed() * Math.max(0, t - T.walk[0])); }
const bArrive = () => T.walk[0] + (B.X1 - B.X0) / bSpeed();
function drawPeople(ctx, cam, t, P, inside) {
  const lampL = { dir: 1, rim: '#ffc46a', rimA: 0.6 * P.lamp + 0.15, key: '#ffdca0', keyA: 0.2, amb: K.mix('#1c1a40', '#8a86b2', P.dawn), ambA: 0.18 };
  // B walks in from the courtyard and stands in prayer just beside (behind, in depth) A; then the row
  if (t >= T.walk[0] - 0.01) {
    const X = bX(t), arr = bArrive(), walking = t < arr;
    const [x, y, z] = K.proj(cam, X, GY - 12, 1);
    let pose;
    if (walking) pose = K.walkPose((X - B.X0) / MH, { lean: 0.03 });
    else {
      const u = K.ease.inOutSine(K.prog(t, arr, arr + 0.6));
      const st = K.standPose({ hands: [[0.07, -0.62], [0.09, -0.6]], headTilt: 0.12 });
      const wp = K.walkPose((B.X1 - B.X0) / MH, { lean: 0.03 });
      pose = { ...st, feet: st.feet.map((f, i) => f.map((v, j) => K.lerp(wp.feet[i][j], v, u))), hands: st.hands.map((h, i) => h.map((v, j) => K.lerp(wp.hands[i][j], v, u))), lean: K.lerp(0.03, 0, u), headTilt: K.lerp(0, 0.12, u) };
    }
    K.figure(ctx, x, y, MH * z * 0.96, 1, pose, LOOK.b, { ...lampL, ambA: 0.3 }, { shadowA: 0.3 });
  }
  // A: kneeling, hands down while the adhan is called; then hands raised in du'a; at the iqama he stands up
  const [ax, ay, az] = K.proj(cam, A.X, GY, 1);
  const up = K.ease.inOutSine(K.prog(t, T.dua[0], T.dua[1]));
  const kneel = K.kneelPose({ lean: 0.04 + 0.03 * up, headTilt: 0.14 + 0.06 * up + 0.015 * Math.sin(t * 0.9),
    hands: [[K.lerp(0.11, 0.17, up), K.lerp(-0.2, -0.5, up)], [K.lerp(0.13, 0.2, up), K.lerp(-0.19, -0.52, up) + 0.006 * Math.sin(t * 1.4) * up]] });
  const stand = K.standPose({ hands: [[0.07, -0.62], [0.09, -0.6]], headTilt: 0.12 });
  K.figure(ctx, ax, ay, MH * az, 1, t < T.rise ? kneel : stand, LOOK.a, lampL, { shadowA: 0.4 });
}
function muezzin(ctx, cam, t, P) {
  const a = 1 - K.ease.inOutSine(K.prog(t, T.gone[0], T.gone[1]));
  if (a <= 0.01) return;
  const [x, y, z] = K.proj(cam, MIN.X + 22, BALC_Y, 1);
  const r = K.ease.inOutSine(K.prog(t, T.adhan[0], T.adhan[1])) * (1 - K.ease.inOutSine(K.prog(t, T.adhan[2], T.adhan[3])));
  // hands raised to the ears for the call (the far hand too)
  const pose = K.standPose({ lean: 0.015 * Math.sin(t * 0.9) * r, hands: [[K.lerp(-0.02, 0.035, r), K.lerp(-0.5, -0.88, r)], [K.lerp(0.02, 0.055, r), K.lerp(-0.49, -0.87, r)]], headTilt: -0.06 * r - 0.04 * r * Math.sin(t * 0.7) });
  K.figure(ctx, x, y, MH * MZ * z, 1, pose, LOOK.m, { dir: -1, rim: K.mix('#9aa4e0', '#ffd8b8', P.dawn), rimA: 0.7, key: '#e8e0ff', keyA: 0.15, amb: '#1a1a40', ambA: 0.3 * (1 - P.dawn) + 0.08 }, { shadowA: 0.25, alpha: a });
}

// ------------------------------------------------------------------ camera
const FOCI = {
  wide: { f: [40, GY], s: 1530, z: 0.56 },
  minaret: { f: [MIN.X + 30, BALC_Y - 0.35 * MH], s: 860, z: 1.2 },
  minaret2: { f: [MIN.X + 20, BALC_Y - 0.4 * MH], s: 880, z: 1.38 },
  hall: { f: [A.X - 60, GY - 150], s: 1250, z: 1.42 },
  hall2: { f: [A.X - 40, GY - 140], s: 1250, z: 1.6 },
  mid: { f: [A.X - 80, GY - 60], s: 1380, z: 0.98 },
  end: { f: [60, GY], s: 1640, z: 0.6 },
  end2: { f: [90, GY], s: 1650, z: 0.64 },
};
const CAMA = [[0, 'wide'], [1.0, 'wide'], [4.4, 'minaret'], [6.9, 'minaret2'], [9.4, 'hall'], [T.rise, 'hall2']];
const CAMB = [[T.rise, 'mid'], [16.6, 'end'], [24, 'end2']];
function camAt(t) {
  const CAMK = t < T.rise ? CAMA : CAMB;
  let i = 0; while (i < CAMK.length - 2 && t > CAMK[i + 1][0]) i++;
  const [ta, na] = CAMK[i], [tb, nb] = CAMK[i + 1], u = K.ease.inOutSine(K.clamp((t - ta) / (tb - ta))), A0 = FOCI[na], B0 = FOCI[nb];
  const z = Math.exp(K.lerp(Math.log(A0.z), Math.log(B0.z), u)), fx = K.lerp(A0.f[0], B0.f[0], u), fy = K.lerp(A0.f[1], B0.f[1], u), sy = K.lerp(A0.s, B0.s, u);
  const cam = K.makeCam(); cam.z = z; cam.x = fx; cam.hy = sy - fy * z;
  return cam;
}

// ------------------------------------------------------------------ frame
function draw(ctx, t) {
  const cam = camAt(t), P = K.palAt(t, SKYP), v = { a: 0, b: 1, u: P.dawn };
  ctx.fillStyle = K.mix('#090c2a', '#141d4a', P.dawn); ctx.fillRect(0, 0, K.W, Math.max(0, cam.hy + 40 - 1600));   // above the painted sky: its top colour
  K.drawSky(ctx, [SKYN, SKYD], v, { drift: t * 4 + cam.x * 0.03, y: cam.hy + 30 - 1600, h: 1600 });
  // true dawn: the whiteness spreading along the horizon (east = left)
  K.glow(ctx, 160 - cam.x * 0.05, cam.hy + 20, 1300, K.mix('#8a86c8', '#ffe2c8', P.dawn), 0.12 + 0.4 * P.dawn, 'lighter', 0.32);
  K.stars(ctx, t, { n: 180, y0: 20, y1: cam.hy - 40, a: P.star, seed: 41, ox: -t * 1.2 });
  K.drawLayer(ctx, cam, HILLS, v);
  K.haze(ctx, cam.hy + 4, 70, K.mix('#3a3a6a', '#e8c8c0', P.dawn), 0.3 + 0.15 * P.dawn);
  K.drawLayer(ctx, cam, PLAIN, v);
  K.drawLayer(ctx, cam, PALMS, v);
  // minaret + muezzin + railing
  const [mx, my, mz] = K.proj(cam, MIN.X - MIN.w / 2, GY + 10 - MIN.h, 1);
  if (mx < K.W && mx + MIN.w * mz > 0) {
    drawV(ctx, MINV, v, mx, my, MIN.w * mz, MIN.h * mz);
    muezzin(ctx, cam, t, P);
    railing(ctx, cam, P.dawn);
  }
  hall(ctx, cam, t, P, v);
  K.drawLayer(ctx, cam, FG, v);
}
function drawV(ctx, V, v, x, y, w, h) {
  ctx.drawImage(V[0], x, y, w, h);
  if (v.u > 0.003) { ctx.save(); ctx.globalAlpha = v.u; ctx.drawImage(V[1], x, y, w, h); ctx.restore(); }
}
function hall(ctx, cam, t, P, v) {
  const [ox, oy, z] = K.proj(cam, HALL.x0, GY - HALL.floor, 1);
  const Wd = (X, Y) => [ox + X * z, oy + Y * z];          // hall canvas units -> screen
  // contact shadow
  const [gx, gy] = Wd(HALL.w / 2, HALL.floor + 16);
  ctx.save(); ctx.globalAlpha = 0.45; ctx.drawImage(K.glowSprite('#05030a'), gx - 600 * z, gy - 26 * z, 1200 * z, 52 * z); ctx.restore();
  // window skies (behind the painted wall: the arches were cut out of it)
  for (const wdw of WINS) {
    const [cx, by] = Wd(wdw.cx, wdw.by), ww = wdw.w * z, wh = wdw.h * z;
    ctx.save(); archPath(ctx, cx, by, ww, wh); ctx.clip();
    const g = ctx.createLinearGradient(0, by - wh, 0, by); g.addColorStop(0, P.win0); g.addColorStop(1, P.win1);
    ctx.fillStyle = g; ctx.fillRect(cx - ww, by - wh, ww * 2, wh);
    for (let i = 0; i < 7; i++) {
      const sx = cx + (K.rnd(i + wdw.cx, 81) - 0.5) * ww, sy = by - wh * (0.35 + 0.6 * K.rnd(i + wdw.cx, 82)), tw = 0.6 + 0.4 * Math.sin(t * 2 + i);
      ctx.globalAlpha = P.star * tw; ctx.fillStyle = '#fff4dc'; ctx.beginPath(); ctx.arc(sx, sy, (1 + K.rnd(i, 83)) * z, 0, K.TAU); ctx.fill();
    }
    ctx.globalAlpha = 1;
    // a palm frond silhouette across the middle window (outside)
    ctx.restore();
  }
  drawV(ctx, HALLV, v, ox, oy, HALL.w * z, HALL.h * z);
  // lantern light inside (warm, weakening a little as the daylight grows) + cool daylight from the windows
  const [i0x, i0y] = Wd(40, HALL.floor - 470), [i1x, i1y] = Wd(HALL.w - 40, HALL.floor);
  ctx.save(); ctx.beginPath(); ctx.rect(i0x, i0y, i1x - i0x, i1y - i0y); ctx.clip();
  for (const wdw of WINS) { const [cx, by] = Wd(wdw.cx, wdw.by); K.glow(ctx, cx, by + 60 * z, 260 * z, '#c8c8ff', 0.16 * P.dawn, 'lighter', 1.4); }
  const fl = (k) => 0.9 + 0.06 * Math.sin(t * 6.1 + k * 2) + 0.04 * Math.sin(t * 11.3 + k);
  LANTS.forEach(([lx, ly], k) => { const [px, py] = Wd(lx, ly + 40); K.glow(ctx, px, py + 60 * z, 420 * z, '#ffae58', 0.3 * P.lamp * fl(k)); });
  ctx.restore();
  // lanterns: chain, brass body, glass, flame
  LANTS.forEach(([lx, ly], k) => {
    const sw = Math.sin(t * 0.8 + k) * 0.02, [tx, ty] = Wd(lx, HALL.floor - 456), L = (ly - (HALL.floor - 456)) * z;
    const bx = tx + Math.sin(sw) * L, by = ty + Math.cos(sw) * L;
    ctx.strokeStyle = '#2e2420'; ctx.lineWidth = 2 * z; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(bx, by); ctx.stroke();
    ctx.fillStyle = '#8a6430'; ctx.beginPath(); ctx.moveTo(bx - 6 * z, by); ctx.lineTo(bx + 6 * z, by); ctx.lineTo(bx + 15 * z, by + 12 * z); ctx.lineTo(bx - 15 * z, by + 12 * z); ctx.closePath(); ctx.fill();
    ctx.fillStyle = K.mix('#ffcf7a', '#ffe8b8', 0.3); ctx.globalAlpha = 0.85; ctx.fillRect(bx - 12 * z, by + 12 * z, 24 * z, 30 * z); ctx.globalAlpha = 1;
    ctx.strokeStyle = '#6a4a22'; ctx.lineWidth = 2 * z; ctx.strokeRect(bx - 12 * z, by + 12 * z, 24 * z, 30 * z); ctx.beginPath(); ctx.moveTo(bx, by + 12 * z); ctx.lineTo(bx, by + 42 * z); ctx.stroke();
    ctx.fillStyle = '#8a6430'; ctx.beginPath(); ctx.moveTo(bx - 14 * z, by + 42 * z); ctx.lineTo(bx + 14 * z, by + 42 * z); ctx.lineTo(bx, by + 54 * z); ctx.closePath(); ctx.fill();
    K.glow(ctx, bx, by + 27 * z, 80 * z, '#ffc870', 0.55 * P.lamp * fl(k));
  });
  drawPeople(ctx, cam, t, P);
  // dust in the lantern light
  ctx.save(); ctx.beginPath(); ctx.rect(i0x, i0y, i1x - i0x, i1y - i0y); ctx.clip();
  K.motes(ctx, t, { n: 30, x0: i0x, y0: i0y, x1: i1x, y1: i1y, col: '#ffe2b0', a: 0.3, r: [0.8 * z, 2.2 * z], rise: 6 * z, seed: 57, sway: 14 * z });
  ctx.restore();
}

function labelAt(key, t) {
  if (key !== 'between') return null;
  // in the sky above the hall: the time it names is the sky's change from night to dawn
  const cam = camAt(t), [x, y] = K.proj(cam, A.X - 200, GY - 560, 1);
  return [x, Math.max(330, y)];
}

export default {
  style: 'night_house', setup, draw, labelAt,
  labelStyle: 'plain', labelHalo: 0.55,
  hookRegion: { top: 250, bottom: 820 }, hookBias: 0.1,
  endRegion: { top: 240, bottom: 1040 }, endBias: 0.3,
  scrim: 0.42, vignette: 0.55, grain: 0.05,
};
