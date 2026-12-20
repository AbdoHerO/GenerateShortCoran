// h3591 «الصلوات الخمس، والجمعة إلى الجمعة، ورمضان إلى رمضان، مكفرات ما بينهن إذا اجتنب الكبائر» : STYLE "landscape"
// (painted, after reference r09: one fixed view of a plain, the sky turning through the times of prayer).
// The picture is the hadith's own words, read with its explanation (الصلوات الخمس المفروضة في اليوم والليلة، وصلاة
// الجمعة كل أسبوع، وصوم شهر رمضان كل عام):
//   الصَّلَوَاتُ الْخَمْسُ: one day turns through its five prayer times (dawn, noon, afternoon, sunset, night); at each
//     one an ordinary faceless man leaves his house and walks to the mosque; five small marks fill, one per prayer
//     (the number is the hadith's «الخمس»);
//   الْجُمُعَةُ إِلَى الْجُمُعَةِ: at noon on Friday the men of the village go to the mosque together; the days of the
//     week pass over the plain (ما بينهن), and on the next Friday they go again;
//   رَمَضَانُ إِلَى رَمَضَانَ: the new crescent over the mosque at sunset, the man goes to the night prayer; then the year
//     passes (the moon waxes and wanes, the field beside the house grows, ripens, is cut and sprouts again), and the
//     crescent of the next Ramadan rises over the mosque.
// Nothing of the sins or their expiation is drawn (no symbol is invented); nothing for the Prophet ﷺ. Text: none here.
const MH = 135, GY = 260, SH = 1.4, SM = 1.3;                 // man height; house and mosque painting scales
const HOUSE = { door: -150, doorL: 200 }, MOSQUE = { door: 150, doorL: 80 };   // world X of the doors, local x in the paintings
const FIELD = { x0: -640, x1: -450 };
let K, D, SKYV, FAR, MID, GROUND, HOUSEL, MOSQUEL, WALKS, CROWD = [], STALKS = [];
const MAN = { skin: '#c49a74', beard: '#3a2a20', robe: '#f1ede3', wrap: '#f6f2ea', wrapStyle: 'ghutra' };
const LOOKS = [
  { skin: '#b88a64', beard: '#2c2019', robe: '#e9e3d6', wrap: '#ece6da', wrapStyle: 'turban' },
  { skin: '#c8a07c', beard: '#5a4a40', robe: '#d9cdb2', wrap: '#f1ebdf', wrapStyle: 'ghutra' },
  { skin: '#a97d5a', beard: '#241a14', robe: '#f3efe6', wrap: '#e2d6bf', wrapStyle: 'cap' },
  { skin: '#c29672', beard: '#3d2d22', robe: '#c9d2d8', wrap: '#f4efe5', wrapStyle: 'turban' },
  { skin: '#b5865e', beard: '#2a1f18', robe: '#ece4d0', robe2: '#6a5440', cloak: true, wrap: '#efe8da', wrapStyle: 'ghutra' },
];

// ------------------------------------------------------------------ the clock: screen time -> hour of the story
// (absolute hours; the sky uses hm = hour mod 24). Prayer walks come from render_data.sfx "steps" (sound in sync).
const HOURS = [[0, 4.85], [1.4, 4.9], [4.3, 5.25], [4.8, 12.5], [6.3, 12.8], [6.8, 15.5], [8.3, 15.8], [8.8, 18.3], [10.3, 18.5],
  [10.8, 19.85], [12.3, 20.1], [12.8, 36.6], [14.4, 36.9], [16.8, 180.9], [18.1, 181.2], [18.7, 186.35], [20.1, 187.1],
  [21.6, 187.6], [21.95, 186.45], [23.2, 186.9], [28, 187.5]];
function hourAt(t) {
  const k = HOURS;
  if (t <= k[0][0]) return k[0][1];
  for (let i = 0; i < k.length - 1; i++) if (t <= k[i + 1][0]) {
    const u = K.prog(t, k[i][0], k[i + 1][0]), big = Math.abs(k[i + 1][1] - k[i][1]) > 20;
    return K.lerp(k[i][1], k[i + 1][1], big ? u : K.ease.inOutSine(u));
  }
  return k[k.length - 1][1];
}
const hmOf = (h) => ((h % 24) + 24) % 24;
const WEEK = [14.4, 16.8], YEAR = [20.1, 21.6];
const lapseAt = (t) => Math.min(K.sstep(WEEK[0] - 0.2, WEEK[0] + 0.3, t), 1 - K.sstep(WEEK[1] - 0.3, WEEK[1] + 0.2, t));
const nightOf = (hm) => (hm >= 12 ? K.sstep(17.9, 19.6, hm) : 1 - K.sstep(4.7, 6.2, hm));

// ------------------------------------------------------------------ painting
function painted(x, path, stops, y0, y1, seed, n = 60, vary = 0.18, len = [20, 70]) {
  const g = x.createLinearGradient(0, y0, 0, y1);
  for (const [u, col] of stops) g.addColorStop(u, col);
  x.save(); path(); x.fillStyle = g; x.fill(); x.clip();
  for (let i = 0; i < n; i++) {
    const r1 = K.rnd(i, seed), r2 = K.rnd(i, seed + 1), cy = y0 + r2 * (y1 - y0);
    K.dab(x, r1 * x.canvas.width, cy, len[0] + K.rnd(i, seed + 2) * (len[1] - len[0]), 3 + K.rnd(i, seed + 3) * 6, (K.rnd(i, seed + 4) - 0.5) * 0.1,
      K.shade(K.stopsAt(stops, r2), (K.rnd(i, seed + 5) - 0.5) * vary), 0.35, i + seed);
  }
  x.restore();
}
const three = (c) => [c, K.tint(c, '#8a5a7a', 0.42, { lift: '#ff9a6a', liftA: 0.06 }), K.tint(c, '#1c2450', 0.7)];
function palm(x, bx, by, h, lean, col, i) {
  const tx = bx + lean * h, ty = by - h;
  x.strokeStyle = K.shade(col, -0.15); x.lineWidth = Math.max(2, h * 0.055); x.lineCap = 'round';
  x.beginPath(); x.moveTo(bx, by); x.quadraticCurveTo(bx + lean * h * 0.2, by - h * 0.6, tx, ty); x.stroke();
  x.fillStyle = col;
  for (let k = 0; k < 9; k++) {
    const a = -Math.PI / 2 + (k / 8 - 0.5) * 3.3, L = h * (0.4 + (k % 3) * 0.1 + K.rnd(i * 9 + k, 305) * 0.1);
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.5 + L * 0.35;
    x.beginPath(); x.moveTo(tx, ty); x.quadraticCurveTo(tx + Math.cos(a) * L * 0.6, ty + Math.sin(a) * L * 0.6 - h * 0.07, ex, ey);
    x.quadraticCurveTo(tx + Math.cos(a) * L * 0.55, ty + Math.sin(a) * L * 0.5 + h * 0.03, tx, ty); x.fill();
  }
}
function paintLayers() {
  const sky = (stops, cl, seed) => K.paintSky({ w: 2160, h: 1500, stops, seed, paint: 1, dabs: 1.1, clouds: cl });
  const CL = (col, lit, cover = 0.45, litBottom = 0.7, alpha = 1) => ({ y0: 0.12, y1: 0.72, cover, col, lit, litBottom, sx: 560, sy: 85, alpha });
  SKYV = [
    sky([[0, '#080d2c'], [0.45, '#141d4a'], [0.8, '#263064'], [1, '#3a4272']], CL('#1a2148', '#3a4274', 0.35, 0.5, 0.7), 11),     // night
    sky([[0, '#141d4c'], [0.4, '#36427e'], [0.72, '#8a6e9c'], [0.9, '#e09a8a'], [1, '#f6c39a']], CL('#3a3a72', '#e8a0a0', 0.4, 0.8), 11),  // fajr
    sky([[0, '#2a64b0'], [0.4, '#5f98d6'], [0.75, '#a9cbe8'], [1, '#e4eef2']], CL('#c9d8ea', '#ffffff', 0.45, 0.6), 11),        // noon
    sky([[0, '#36629f'], [0.38, '#7d9fca'], [0.7, '#e2d0ae'], [0.9, '#f4d49e'], [1, '#f8dcaa']], CL('#a8b0c8', '#fde6bd', 0.5, 0.85), 11), // asr
    sky([[0, '#22285e'], [0.36, '#5a4c8a'], [0.66, '#c0708a'], [0.86, '#f39a72'], [1, '#ffc488']], CL('#4a3d6b', '#ff9e78', 0.5, 0.9), 11), // maghrib
  ];
  const far = K.paintRidge({ w: 2400, h: 380, seed: 121, top: 160, amp: 42, cells: 5, stops: [[0, '#a3a8c0'], [0.4, '#8f95b2'], [1, '#7c82a0']], paint: 0.8, rim: { col: '#f6e2c8', a: 0.3, w: 2 } });
  FAR = { variants: three(far.c), p: 0.14, x0: -1200, y0: -170, tile: true };
  const mid = K.paintRidge({ w: 2400, h: 460, seed: 133, top: 110, amp: 10, cells: 8, stops: [[0, '#99a66a'], [0.3, '#82905a'], [1, '#5f6c42']], paint: 1,
    rim: { col: '#f4e6bc', a: 0.35, w: 2 }, decoTop: (x, ry) => {
      for (let i = 0; i < 26; i++) { const px = K.rnd(i, 1310) * 2400; for (const ox of [0, 2400, -2400]) palm(x, px + ox, ry(px) + 8, K.rr(i, 1311, 40, 70), K.rr(i, 1312, -0.2, 0.2), K.shade('#4f5a3a', (K.rnd(i, 1313) - 0.5) * 0.2), i); }
      for (let i = 0; i < 6; i++) { const wx = 150 + i * 400 + K.rnd(i, 1320) * 100, ww = 80 + K.rnd(i, 1321) * 90, wh = 18 + K.rnd(i, 1322) * 18, b = ry(wx) + 10; x.fillStyle = '#cdb898'; x.fillRect(wx, b - wh, ww, wh); x.fillStyle = '#ab9878'; x.fillRect(wx + ww * 0.7, b - wh, ww * 0.3, wh); }
    } });
  MID = { variants: three(mid.c), p: 0.42, x0: -1200, y0: -80, tile: true };
  GROUND = { variants: three(paintGround()), p: 1, x0: -1300, y0: GY - 110 };
  const hs = paintHouse(), ms = paintMosque();
  HOUSEL = { variants: three(hs.c), p: 1, x0: HOUSE.door - HOUSE.doorL * SH, y0: GY - 62 - hs.c.height, a: hs.a };
  MOSQUEL = { variants: three(ms.c), p: 1, x0: MOSQUE.door - MOSQUE.doorL * SM, y0: GY - 62 - ms.c.height, a: ms.a };
  MOSQUE.minaret = MOSQUEL.x0 + ms.a.mx;
}
// the near ground: a strip of plain with the path, then the cut of the earth (as in the reference)
function paintGround() {
  const w = 2600, h = 1000, top = 20, edge = 110;   // canvas y = Y - (GY - 110)
  const [c, x] = K.mk(w, h);
  painted(x, () => { x.beginPath(); x.rect(0, top, w, edge - top + 1); }, [[0, '#9fa86a'], [0.5, '#8a9658'], [1, '#76824a']], top, edge, 1400, 600, 0.2, [20, 90]);
  // the path from the house to the mosque (and on along the plain)
  painted(x, () => { x.beginPath(); x.moveTo(0, 62); x.bezierCurveTo(800, 58, 1800, 66, w, 60); x.lineTo(w, 86); x.bezierCurveTo(1800, 92, 800, 84, 0, 88); x.closePath(); },
    [[0, '#d4c29a'], [1, '#bfa97e']], 58, 92, 1410, 260, 0.15, [20, 60]);
  x.lineCap = 'round';
  for (let i = 0; i < 260; i++) {
    const cx = K.rnd(i, 1420) * w, cy = top + 6 + K.rnd(i, 1421) * (edge - top - 8);
    if (cy > 54 && cy < 94) continue;
    x.strokeStyle = K.shade('#6a7a3e', (K.rnd(i, 1422) - 0.5) * 0.3); x.lineWidth = 1.8;
    for (let b = 0; b < 5; b++) { const a = -Math.PI / 2 + (b / 4 - 0.5) * 1.1, L = 7 + (b % 3) * 4; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(a) * L, cy + Math.sin(a) * L); x.stroke(); }
  }
  // the cut: soil layers
  painted(x, () => { x.beginPath(); x.rect(0, edge, w, h - edge); }, [[0, '#5e4632'], [0.1, '#6a4f38'], [0.5, '#4e3a2a'], [1, '#231a14']], edge, h, 1430, 1300, 0.2, [30, 120]);
  for (let k = 0; k < 6; k++) {
    const yy = edge + 40 + k * 110 + K.rnd(k, 1440) * 30;
    x.strokeStyle = `rgba(30,20,14,${0.3 + 0.1 * K.rnd(k, 1441)})`; x.lineWidth = 3;
    x.beginPath(); for (let xx = 0; xx <= w; xx += 10) x.lineTo(xx, yy + 10 * (K.fbm1(xx / 180, 1450 + k, 3) - 0.5) * 2); x.stroke();
  }
  for (let i = 0; i < 80; i++) { const cx = K.rnd(i, 1460) * w, cy = edge + 30 + K.rnd(i, 1461) * 700, r = 3 + K.rnd(i, 1462) * 8; x.fillStyle = K.shade('#7a6650', (K.rnd(i, 1463) - 0.5) * 0.3); x.beginPath(); x.ellipse(cx, cy, r * 1.4, r, 0, 0, K.TAU); x.fill(); }
  x.strokeStyle = 'rgba(240,225,190,0.55)'; x.lineWidth = 3; x.beginPath(); x.moveTo(0, edge + 1); x.lineTo(w, edge + 1); x.stroke();
  x.strokeStyle = 'rgba(0,0,0,0.3)'; x.lineWidth = 6; x.beginPath(); x.moveTo(0, edge + 6); x.lineTo(w, edge + 6); x.stroke();
  return c;
}
// the man's house: flat roof, parapet, wooden door, one window
function paintHouse() {
  const w = 300, h = 250, [c, x] = K.mk(w * SH, h * SH), bx = 30, bw = 230, bt = 70, gy = h - 4;
  x.scale(SH, SH);
  painted(x, () => { x.beginPath(); x.rect(bx, bt, bw, gy - bt); }, [[0, '#e3d3b4'], [1, '#cdb994']], bt, gy, 1500, 160, 0.12, [16, 50]);
  x.fillStyle = '#b8a37e'; x.fillRect(bx + bw, bt + 8, 26, gy - bt - 8);                       // side
  x.fillStyle = '#efe2c6'; x.fillRect(bx - 4, bt - 10, bw + 8, 12);                              // parapet
  x.fillStyle = '#d9c7a4'; for (let k = 0; k < 7; k++) x.fillRect(bx + 4 + k * 33, bt - 20, 16, 10);
  x.fillStyle = '#7a5434'; for (let k = 0; k < 5; k++) x.fillRect(bx + 20 + k * 46, bt + 6, 6, 8); // beam ends
  const door = [HOUSE.doorL, gy];
  x.fillStyle = '#6a4428'; x.beginPath(); x.roundRect(door[0] - 28, gy - 112, 56, 112, [28, 28, 0, 0]); x.fill();
  x.strokeStyle = '#4a2e1a'; x.lineWidth = 3; x.stroke();
  x.fillStyle = '#c9a04a'; x.beginPath(); x.arc(door[0] + 15, gy - 56, 3, 0, K.TAU); x.fill();
  const win = [bx + 62, bt + 64];
  x.fillStyle = '#3a2c22'; x.beginPath(); x.roundRect(win[0] - 22, win[1] - 26, 44, 52, [22, 22, 2, 2]); x.fill();
  x.strokeStyle = '#7a5434'; x.lineWidth = 3; x.beginPath(); x.moveTo(win[0], win[1] - 26); x.lineTo(win[0], win[1] + 26); x.moveTo(win[0] - 22, win[1]); x.lineTo(win[0] + 22, win[1]); x.stroke();
  x.save(); x.globalCompositeOperation = 'source-atop'; x.globalAlpha = 0.14; x.drawImage(K.TEX.brush, 0, 0, w, h); x.restore();
  const S = (p) => [p[0] * SH, p[1] * SH];
  return { c, a: { door: S(door), win: S(win) } };
}
// the mosque: prayer hall with arched door and windows, a dome, a minaret with a balcony
function paintMosque() {
  const w = 440, h = 460, [c, x] = K.mk(w * SM, h * SM), gy = h - 4, cx = 150;   // cx = local x of the dome
  x.scale(SM, SM);
  const hall = [cx - 150, cx + 140], ht = gy - 170, mx = 320;
  // minaret
  painted(x, () => { x.beginPath(); x.rect(mx - 20, gy - 350, 40, 350); }, [[0, '#f0e4cc'], [1, '#d8c6a2']], gy - 350, gy, 1600, 80, 0.12, [10, 30]);
  x.fillStyle = '#c4b08c'; x.fillRect(mx + 8, gy - 350, 12, 350);
  x.fillStyle = '#e8dac0'; x.fillRect(mx - 30, gy - 282, 60, 10); x.fillRect(mx - 26, gy - 272, 52, 6);
  for (let k = 0; k < 5; k++) { x.fillStyle = '#9a8460'; x.fillRect(mx - 24 + k * 12, gy - 300, 4, 18); }
  x.fillStyle = '#f2e8d4'; x.fillRect(mx - 16, gy - 380, 32, 32);
  x.fillStyle = '#e2d2b2'; x.beginPath(); x.arc(mx, gy - 380, 18, Math.PI, 0); x.fill();
  x.strokeStyle = '#b89a5a'; x.lineWidth = 3; x.beginPath(); x.moveTo(mx, gy - 398); x.lineTo(mx, gy - 414); x.stroke();
  // hall
  painted(x, () => { x.beginPath(); x.rect(hall[0], ht, hall[1] - hall[0], gy - ht); }, [[0, '#f1e6cf'], [1, '#dccaa6']], ht, gy, 1610, 220, 0.1, [16, 50]);
  x.fillStyle = '#c8b48f'; x.fillRect(hall[1], ht + 10, 24, gy - ht - 10);
  x.fillStyle = '#f6eddb'; x.fillRect(hall[0] - 6, ht - 12, hall[1] - hall[0] + 12, 14);
  for (let k = 0; k < 12; k++) { x.fillStyle = '#e4d4b4'; x.beginPath(); x.moveTo(hall[0] + 6 + k * 24, ht - 12); x.lineTo(hall[0] + 14 + k * 24, ht - 24); x.lineTo(hall[0] + 22 + k * 24, ht - 12); x.fill(); }
  // dome on a drum
  x.fillStyle = '#e6d6b6'; x.fillRect(cx - 62, ht - 40, 124, 30);
  const dg = x.createLinearGradient(cx - 80, 0, cx + 80, 0); dg.addColorStop(0, '#d9e2dc'); dg.addColorStop(0.55, '#b9cbc4'); dg.addColorStop(1, '#8fa59e');
  x.fillStyle = dg; x.beginPath(); x.moveTo(cx - 76, ht - 38); x.bezierCurveTo(cx - 80, ht - 120, cx - 20, ht - 150, cx, ht - 160); x.bezierCurveTo(cx + 20, ht - 150, cx + 80, ht - 120, cx + 76, ht - 38); x.closePath(); x.fill();
  x.strokeStyle = '#b89a5a'; x.lineWidth = 3; x.beginPath(); x.moveTo(cx, ht - 160); x.lineTo(cx, ht - 182); x.stroke();
  // door and windows (anchors for the lamps)
  const door = [MOSQUE.doorL, gy];
  x.fillStyle = '#2e2a28'; x.beginPath(); x.roundRect(door[0] - 30, gy - 112, 60, 112, [30, 30, 0, 0]); x.fill();
  x.strokeStyle = '#b89a5a'; x.lineWidth = 4; x.beginPath(); x.roundRect(door[0] - 36, gy - 118, 72, 118, [36, 36, 0, 0]); x.stroke();
  const wins = [];
  for (const wx of [hall[0] + 40, cx + 30, cx + 90]) {
    if (Math.abs(wx - door[0]) < 50) continue;
    x.fillStyle = '#3a3230'; x.beginPath(); x.roundRect(wx - 15, ht + 46, 30, 56, [15, 15, 1, 1]); x.fill();
    x.strokeStyle = '#c9b07a'; x.lineWidth = 2; x.stroke();
    wins.push([wx, ht + 74]);
  }
  x.save(); x.globalCompositeOperation = 'source-atop'; x.globalAlpha = 0.12; x.drawImage(K.TEX.brush, 0, 0, w, h); x.restore();
  const S = (p) => [p[0] * SM, p[1] * SM];
  return { c, a: { door: S(door), wins: wins.map(S), balcony: S([mx, gy - 288]), top: S([mx, gy - 366]), mx: mx * SM } };
}

function setup(k, d) {
  K = k; D = d;
  paintLayers();
  WALKS = (D.sfx || []).filter((e) => e.type === 'steps').map((e) => ({ t0: e.start, t1: e.end, period: e.period }));
  // Friday: the men of the village walk to the mosque at noon (both Fridays), from both sides
  for (const [t0, t1] of [[12.9, 14.3], [16.9, 18.0]]) {
    for (let i = 0; i < 7; i++) {
      const left = i % 2 === 0, from = left ? -70 + (i >> 1) * 45 : 330 + (i >> 1) * 45;
      CROWD.push({ t0: t0 + 0.08 * i, t1: t1 - 0.05 * (6 - i), from, to: MOSQUE.door + (left ? -10 : 10), y: GY - 22 - (i % 3) * 12, look: LOOKS[i % 5] });
    }
  }
  // Ramadan nights: two men from the right walk with him to the night prayer
  for (const [t0, t1] of [[18.9, 20.0], [21.9, 23.0]]) for (let i = 0; i < 2; i++) CROWD.push({ t0: t0 + 0.1 * i, t1: t1 + 0.15 + 0.1 * i, from: 330 + i * 60, to: MOSQUE.door + 12, y: GY - 32 - i * 10, look: LOOKS[(i + 2) % 5] });
  for (let i = 0; i < 160; i++) STALKS.push({ X: K.lerp(FIELD.x0, FIELD.x1, (i % 32) / 31) + K.rr(i, 1700, -3, 3), Y: GY - 92 + Math.floor(i / 32) * 15 + K.rr(i, 1701, -2, 2), h: K.rr(i, 1702, 0.8, 1.15), ph: K.rnd(i, 1703) * 6 });
}

// ------------------------------------------------------------------ camera
function camAt(t) {
  const cam = K.makeCam();
  cam.x = K.keys(t, [[0, 0], [12.6, 20], [13.2, 30], [18.2, 40], [22.6, 20], [28, 0]]);
  cam.z = K.keys(t, [[0, 0.9], [12.6, 0.95], [13.2, 0.9], [18.2, 0.92], [22.6, 0.97], [28, 0.93]]);
  cam.hy = K.keys(t, [[0, 1250], [12.6, 1240], [13.2, 1255], [18.2, 1250], [22.6, 1240], [28, 1250]]);
  return cam;
}

// ------------------------------------------------------------------ frame
function draw(ctx, t) {
  const cam = camAt(t), h = hourAt(t), lapse = lapseAt(t), year = K.sstep(YEAR[0] - 0.2, YEAR[0] + 0.3, t) * (1 - K.sstep(YEAR[1] - 0.3, YEAR[1] + 0.1, t));
  // during the week the plain holds a steady afternoon look (no hard day/night flashing); the days show as the sun's
  // quick arc and a gentle, smooth dimming each night
  const hm = K.lerp(hmOf(h), 13.5, lapse), night = nightOf(hm);
  const dim = 0.2 * lapse * (0.5 - 0.5 * Math.cos((2 * Math.PI * (h - 13.5)) / 24));
  // sky by the hour (5 painted skies), held at night during the year
  const sv = K.variantAt(hm, [[0, 0], [4.2, 0], [5.0, 1], [6.4, 1], [9, 2], [14.2, 2], [15.4, 3], [16.9, 3], [18.25, 4], [19.0, 4], [19.9, 0], [24, 0]]);
  K.drawSky(ctx, SKYV, sv, { drift: t * 8 + h * 4, y: cam.hy + 30 - 1500, h: 1500 });
  K.stars(ctx, t, { n: 170, y0: 20, y1: cam.hy - 120, a: night * (1 - 0.6 * lapse), seed: 61, ox: year * (t - YEAR[0]) * -40 });
  sunAndMoon(ctx, cam, t, h, hm, lapse, year);
  const lv = K.variantAt(hm, [[0, 2], [4.6, 2], [5.8, 1], [7.4, 0], [16.6, 0], [18.3, 1], [19.6, 2], [24, 2]]);
  K.drawLayer(ctx, cam, FAR, lv);
  K.haze(ctx, cam.hy - 6, 60, K.mix('#f3dcb8', '#3a4070', night), 0.3);
  K.drawLayer(ctx, cam, MID, lv);
  K.drawLayer(ctx, cam, GROUND, lv);
  field(ctx, cam, t, lv, night);
  nearPalm(ctx, cam, t, -540, GY - 96, 330, 0.06, lv);
  nearPalm(ctx, cam, t, 6, GY - 150, 300, 0.04, lv);       // in the yard between the house and the mosque
  K.drawLayer(ctx, cam, HOUSEL, lv);
  K.drawLayer(ctx, cam, MOSQUEL, lv);
  lamps(ctx, cam, t, night);
  nearPalm(ctx, cam, t, 600, GY - 80, 360, -0.1, lv);
  people(ctx, cam, t, hm, night);
  if (dim > 0.004) { ctx.fillStyle = `rgba(20,28,70,${dim})`; ctx.fillRect(0, 0, K.W, K.H); }
  dots(ctx, t);
  if (night < 0.5) K.motes(ctx, t, { n: 24, y0: 700, y1: 1500, col: '#fff0c8', a: 0.3 * (1 - night) * (1 - lapse), r: [1.2, 2.6], rise: 8, seed: 71 });
}
function sunAndMoon(ctx, cam, t, h, hm, lapse, year) {
  // the sun's arc (rises on the left, sets on the right behind the mosque); during the week its track is a streak
  const sunAt = (hh) => { const m = hmOf(hh), u = (m - 6) / 12.2; return [K.lerp(-40, 1120, u), cam.hy + 40 - 920 * Math.sin(Math.PI * K.clamp(u)), u]; };
  const [sx, sy, su] = sunAt(h);
  if (su > -0.06 && su < 1.06) {
    const warm = 1 - Math.sin(Math.PI * K.clamp(su));
    K.glow(ctx, sx, sy, 640, K.mix('#ffe6b0', '#ff9a5a', warm), 0.2 * (1 - lapse * 0.5));
    if (lapse > 0.05) {
      for (let k = 1; k <= 8; k++) { const [px, py, pu] = sunAt(h - k * 1.2); if (pu > 0 && pu < 1) K.glow(ctx, px, py, 46, '#ffd890', 0.3 * lapse * (1 - k / 9)); }
    }
    K.sun(ctx, sx, sy, 38, 0.95, { col: K.mix('#fff6dc', '#ffd29a', warm), halo: K.mix('#ffe0a8', '#ff9a5a', warm) });
  }
  // dawn glow on the left before sunrise
  const dawn = hm < 12 ? K.sstep(4.4, 5.2, hm) * (1 - K.sstep(6.2, 7, hm)) : 0;
  K.glow(ctx, 120, cam.hy, 900, '#ffb08a', 0.25 * dawn, 'lighter', 0.45);
  // the moon: a half moon on the ordinary nights; the thin new crescent low in the west over the mosque in Ramadan;
  // during the year it waxes and wanes high in the sky
  const ram = t > 18.2;
  if (year > 0.01) {
    const q = ((t - YEAR[0]) / 0.45) % 1, phase = 0.08 + 0.92 * Math.sin(Math.PI * q), side = q < 0.5 ? 1 : -1;
    K.moon(ctx, 540, cam.hy - 820, 40, year, { phase: Math.min(0.999, phase), side, darkCol: '#141c44' });
  }
  if (ram) {
    const a = K.sstep(18.4, 18.9, t) * (1 - year) * (t < YEAR[1] ? 1 : K.sstep(YEAR[1] + 0.1, YEAR[1] + 0.5, t));
    const [mx, my] = K.proj(cam, MOSQUE.minaret - 20, -500, 1);
    if (a > 0.01) { K.glow(ctx, mx, my, 120, '#fff2c8', 0.25 * a); K.moon(ctx, mx, my, 26, a, { phase: 0.14, side: 1, darkCol: K.mix('#3a3a72', '#151c44', 0.5) }); }
  } else {
    const a = nightOf(hm) * (1 - lapse) * K.sstep(10.3, 10.9, t);
    if (a > 0.01) K.moon(ctx, 230, cam.hy - 860, 30, a, { phase: 0.55, side: -1, darkCol: '#141c44' });
  }
}
function nearPalm(ctx, cam, t, X, Y, h, lean, lv) {
  const [x, y, z] = K.proj(cam, X, Y, 1), H = h * z, sway = 0.03 * Math.sin(t * 1.1 + X);
  const col = K.mix(K.mix('#56633a', '#4a3e52', lv.a === 1 ? 1 - lv.u : lv.b === 1 ? lv.u : 0), '#1a2038', lv.a === 2 ? 1 - lv.u : lv.b === 2 ? lv.u : 0);
  const tx = x + (lean + sway) * H, ty = y - H;
  ctx.strokeStyle = K.shade(col, -0.15); ctx.lineWidth = 9 * z; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + lean * H * 0.2, y - H * 0.6, tx, ty); ctx.stroke();
  ctx.fillStyle = col;
  for (let k = 0; k < 10; k++) {
    const a = -Math.PI / 2 + (k / 9 - 0.5) * 3.4 + sway * 2, L = H * (0.34 + (k % 3) * 0.07);
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.5 + L * 0.35;
    ctx.beginPath(); ctx.moveTo(tx, ty); ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.6, ty + Math.sin(a) * L * 0.6 - 14 * z, ex, ey);
    ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.55, ty + Math.sin(a) * L * 0.5 + 6 * z, tx, ty); ctx.fill();
  }
}
// the field by the house: green through the days; in the year it ripens, is cut and sprouts again
function field(ctx, cam, t, lv, night) {
  const u = K.prog(t, YEAR[0], YEAR[1]);
  let hgt = 0.85, col = '#6f9a42', gold = 0;
  if (t >= YEAR[0]) {
    gold = K.sstep(0.05, 0.35, u) * (1 - K.sstep(0.5, 0.56, u));
    hgt = u < 0.5 ? 0.85 + 0.2 * K.sstep(0.05, 0.35, u) : u < 0.58 ? K.lerp(1.05, 0.12, K.sstep(0.5, 0.58, u)) : K.lerp(0.12, 0.7, K.sstep(0.62, 1, u));
    col = u < 0.58 ? K.mix('#6f9a42', '#d8b45a', gold) : K.mix('#b49a62', '#79a646', K.sstep(0.6, 0.85, u));
  }
  const c = K.mix(col, '#1c2848', 0.65 * night);
  ctx.save(); ctx.strokeStyle = c; ctx.lineCap = 'round';
  const wind = (i) => 0.08 * Math.sin(t * 1.5 + i * 0.3);
  for (const s of STALKS) {
    const [x, y, z] = K.proj(cam, s.X, s.Y, 1), H = 46 * s.h * hgt * z;
    if (x < -20 || x > K.W + 20) continue;
    ctx.lineWidth = 2.4 * z; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + wind(s.X) * H * 0.3, y - H * 0.6, x + wind(s.X) * H, y - H); ctx.stroke();
    if (gold > 0.3 && hgt > 0.8) { ctx.fillStyle = K.mix('#e8c870', '#1c2848', 0.65 * night); ctx.beginPath(); ctx.ellipse(x + wind(s.X) * H, y - H, 2.6 * z, 6 * z, wind(s.X), 0, K.TAU); ctx.fill(); }
  }
  ctx.restore();
}
// lamps in the mosque and the house window at night
function lamps(ctx, cam, t, night) {
  if (night <= 0.02) return;
  const L = (lay, p) => K.proj(cam, lay.x0 + p[0], lay.y0 + p[1], 1);
  const fl = 0.9 + 0.1 * Math.sin(t * 3.1);
  for (const w of MOSQUEL.a.wins) { const [x, y, z0] = L(MOSQUEL, w), z = z0 * SM; ctx.fillStyle = `rgba(255,205,120,${0.85 * night})`; ctx.beginPath(); ctx.roundRect(x - 13 * z, y - 26 * z, 26 * z, 52 * z, [13 * z, 13 * z, 1, 1]); ctx.fill(); K.glow(ctx, x, y, 90 * z, '#ffb45c', 0.5 * night * fl); }
  const [dx, dy, dz0] = L(MOSQUEL, [MOSQUEL.a.door[0], MOSQUEL.a.door[1] - 56 * SM]), dz = dz0 * SM;
  ctx.fillStyle = `rgba(255,196,110,${0.75 * night})`; ctx.beginPath(); ctx.roundRect(dx - 28 * dz, dy - 54 * dz, 56 * dz, 108 * dz, [28 * dz, 28 * dz, 0, 0]); ctx.fill();
  K.glow(ctx, dx, dy, 200 * dz, '#ffb45c', 0.45 * night * fl);
  const [bx, by, bz] = L(MOSQUEL, MOSQUEL.a.balcony); K.glow(ctx, bx, by, 60 * bz * SM, '#ffd08a', 0.7 * night * fl);
  const [hx, hy, hz0] = L(HOUSEL, HOUSEL.a.win), hz = hz0 * SH;
  ctx.fillStyle = `rgba(255,200,120,${0.8 * night})`; ctx.beginPath(); ctx.roundRect(hx - 20 * hz, hy - 24 * hz, 40 * hz, 48 * hz, [20 * hz, 20 * hz, 2, 2]); ctx.fill();
  K.glow(ctx, hx, hy, 80 * hz, '#ffb45c', 0.45 * night * fl);
}
// light on the men by the hour
function lightOf(hm, night) {
  const day = { dir: hm < 12.6 ? -1 : 1, rim: '#ffe2b0', rimA: 0.45, key: '#fff0d0', keyA: 0.18, amb: '#ffe0b0', ambA: 0.04 };
  const dusk = { dir: hm < 12 ? -1 : 1, rim: '#ffb08a', rimA: 0.7, key: '#ffd0b0', keyA: 0.12, amb: '#4a3060', ambA: 0.2 };
  const nite = { dir: 1, rim: '#ffc27a', rimA: 0.55, key: '#ffcf8a', keyA: 0.08, amb: '#141a48', ambA: 0.4 };
  const warm = hm < 12 ? 1 - K.sstep(6.2, 8, hm) : K.sstep(16.4, 18.2, hm);
  const a = night > 0.5 ? nite : warm > 0.5 ? dusk : day;
  return { ...a, ambA: K.lerp(day.ambA, nite.ambA, night) + 0.12 * warm * (1 - night) };
}
function walker(ctx, cam, t, w, light, look, fadeIn) {
  if (t < w.t0 - (fadeIn ? 0.3 : 0) || t > w.t1 + 0.3) return;
  const u = K.clamp((t - w.t0) / (w.t1 - w.t0)), X = K.lerp(w.from, w.to, u), facing = w.to > w.from ? 1 : -1;
  const a = Math.min(fadeIn ? K.prog(t, w.t0 - 0.3, w.t0) : K.prog(t, w.t0 - 0.25, w.t0 + 0.05), 1 - K.prog(t, w.t1, w.t1 + 0.3));
  const dist = Math.abs(X - w.from) / MH, moving = t > w.t0 && t < w.t1;
  const stride = (2 * (Math.abs(w.to - w.from) / (w.t1 - w.t0)) * (w.period || 0.36)) / MH;
  const pose = moving ? K.walkPose(dist, { stride, lean: 0.05, lift: 0.07 }) : K.standPose({ lean: 0.03 });
  const [x, y, z] = K.proj(cam, X, w.y, 1);
  K.figure(ctx, x, y, MH * z, facing, pose, look, light, { shadowA: 0.3 * a, alpha: a });
}
function people(ctx, cam, t, hm, night) {
  const light = lightOf(hm, night);
  // the village men (Fridays, Ramadan nights): farther ones first
  for (const c of [...CROWD].sort((a, b) => a.y - b.y)) walker(ctx, cam, t, c, light, c.look, false);
  // the man: from his door to the mosque's door at every walk
  for (const w of WALKS) walker(ctx, cam, t, { ...w, from: HOUSE.door, to: MOSQUE.door, y: GY - 26 }, light, MAN, true);
  // on the Fridays he walks with them
  for (const [t0, t1] of [[12.85, 14.35], [16.9, 18.05]]) walker(ctx, cam, t, { t0, t1, from: HOUSE.door, to: MOSQUE.door, y: GY - 26 }, light, MAN, true);
}
// five marks under «الصلوات الخمس»: one fills as he enters the mosque for each prayer
function dots(ctx, t) {
  const L = K.label('five');
  if (!L) return;
  const a = K.env(t, L.start, L.end, 0.45, 0.45);
  if (a <= 0.01) return;
  const pos = labelAt('five', t), y = pos[1] + 30, n = 5, gap = 34;
  for (let k = 0; k < n; k++) {
    const x = K.W / 2 + (k - (n - 1) / 2) * gap * -1, w = WALKS[k], on = w ? K.ease.outBack(K.prog(t, w.t1 + 0.05, w.t1 + 0.4)) : 0;
    ctx.save(); ctx.globalAlpha = a;
    ctx.strokeStyle = 'rgba(255,240,210,0.7)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 7, 0, K.TAU); ctx.stroke();
    if (on > 0) { ctx.fillStyle = '#f2cf86'; ctx.beginPath(); ctx.arc(x, y, 6.5 * Math.min(1.2, on), 0, K.TAU); ctx.fill(); K.glow(ctx, x, y, 26, '#ffd890', 0.5 * on); }
    ctx.restore();
  }
}

// ------------------------------------------------------------------ labels
function labelAt(key, t) {
  const cam = camAt(t);
  return [K.W / 2, cam.hy - 470];
}

// ------------------------------------------------------------------ time map (pipeline/vo_retime.py)
// The voice-over needs more time on some lines: the shots play slower between those caption starts.
// Pairs [new time, old time]; the shots keep their old times, the captions and sounds (scene json) use the new ones.
const __TW = [[0.000, 0.000], [1.050, 1.050], [6.278, 4.600], [29.678, 28.000]];
let __TN = 0;
function __tw(t) {
  for (let i = 1; i < __TW.length; i++) if (t <= __TW[i][0]) {
    const [n0, o0] = __TW[i - 1], [n1, o1] = __TW[i];
    return n1 > n0 ? o0 + (t - n0) * (o1 - o0) / (n1 - n0) : o0;
  }
  return t - (__TW[__TW.length - 1][0] - __TW[__TW.length - 1][1]);
}
function __twDraw(ctx, t, K) { __TN = t; return draw(ctx, __tw(t), K); }

export default {
  style: 'landscape', setup, draw: __twDraw, labelAt,
  labelStyle: 'plain', labelHalo: 1.0,
  hookRegion: { top: 250, bottom: 880 }, hookBias: 0.05,
  endRegion: { top: 230, bottom: 980 }, endBias: 0.25,
  scrim: 0.36, vignette: 0.45, grain: 0.05,
};
