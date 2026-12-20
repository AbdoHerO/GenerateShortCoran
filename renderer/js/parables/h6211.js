// h6211 «لأن أقول: سبحان الله، والحمد لله، ولا إله إلا الله، والله أكبر، أحب إلي مما طلعت عليه الشمس» : STYLE "landscape".
// The picture comes from the hadith's own words. The words are the Prophet's ﷺ own statement, so no single man stands
// for the speaker: on a hilltop at dawn a small group of ordinary believers sit in remembrance (ذكر الله, the
// explanation), while the four phrases appear one after another as verbatim labels. Then the sun rises (طَلَعَتْ
// الشَّمْسُ) and its light sweeps over a wide painted world, far to near: the mountains, the sea and its boats, a
// coastal town, fields and a river, a caravan, flocks, palm groves: «مِمَّا طَلَعَتْ عَلَيْهِ الشَّمْسُ» = the world and
// what is in it (the explanation: خير من الدنيا وما فيها). The camera pulls back until the group is small before it.
// Nothing for Allah, nothing for the Prophet ﷺ, nothing of the unseen. Text: none here (labels come from the data).
const MH = 280;
const GROUP = [[-470, 8, 0], [-392, -4, 1], [-305, 10, 2], [-218, -2, 3], [-140, 6, 4]];   // X, dY, look
const LOOKS = [
  { skin: '#c49a74', beard: '#3a2a20', robe: '#e9e3d6', wrap: '#f3eee3', wrapStyle: 'ghutra' },
  { skin: '#b88a64', beard: '#2c2019', robe: '#9fb0bf', wrap: '#ece6da', wrapStyle: 'turban' },
  { skin: '#c8a07c', beard: '#5a4a40', robe: '#d9c7a2', robe2: '#5d4a38', cloak: true, wrap: '#f1ebdf', wrapStyle: 'turban' },
  { skin: '#a97d5a', beard: '#241a14', robe: '#efe9dc', wrap: '#e2d6bf', wrapStyle: 'ghutra' },
  { skin: '#c29672', beard: '#3d2d22', robe: '#b7a98e', wrap: '#f4efe5', wrapStyle: 'cap' },
];
let K, D, SKYV, FARM, SEA, FARL, FIELDS, SLOPE, HILL, FG, SCR, SCRX, LAMPS = [], BOATS, CAMELS, SHEEP, BIRDS;

// ------------------------------------------------------------------ the hill (world Y at p = 1)
const hillY = (X) => 300 + 8 * Math.sin(X / 95) + 5 * Math.sin(X / 37 + 1) + (X > -60 ? Math.pow((X + 60) / 440, 2) * 520 : 0) + (X < -900 ? -Math.pow((-900 - X) / 600, 2) * 120 : 0);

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
const shadowOf = (c, a = 0.62) => K.tint(c, '#2a3266', a);
function palm(x, bx, by, h, lean, col, i) {
  const tx = bx + lean * h, ty = by - h;
  x.strokeStyle = K.shade(col, -0.15); x.lineWidth = Math.max(2, h * 0.06); x.lineCap = 'round';
  x.beginPath(); x.moveTo(bx, by); x.quadraticCurveTo(bx + lean * h * 0.2, by - h * 0.6, tx, ty); x.stroke();
  x.fillStyle = col;
  for (let k = 0; k < 9; k++) {
    const a = -Math.PI / 2 + (k / 8 - 0.5) * 3.3, L = h * (0.42 + (k % 3) * 0.1 + K.rnd(i * 9 + k, 305) * 0.1);
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.5 + L * 0.35;
    x.beginPath(); x.moveTo(tx, ty); x.quadraticCurveTo(tx + Math.cos(a) * L * 0.6, ty + Math.sin(a) * L * 0.6 - h * 0.07, ex, ey);
    x.quadraticCurveTo(tx + Math.cos(a) * L * 0.55, ty + Math.sin(a) * L * 0.5 + h * 0.03, tx, ty); x.fill();
  }
}
function house(x, hx, by, w, h, lit, i, dome) {
  x.fillStyle = K.shade(lit, -0.28); x.fillRect(hx + w, by - h + 3, w * 0.28, h - 3);        // side
  x.fillStyle = K.shade(lit, (K.rnd(i, 610) - 0.5) * 0.12); x.fillRect(hx, by - h, w, h);   // front
  x.fillStyle = K.shade(lit, 0.08); x.fillRect(hx - 1, by - h - 2, w + 2, 3);                 // parapet
  if (dome) { x.fillStyle = K.shade(lit, 0.05); x.beginPath(); x.arc(hx + w / 2, by - h, w * 0.32, Math.PI, 0); x.fill(); }
  x.fillStyle = K.shade(lit, -0.5);
  for (let k = 0; k < Math.max(1, Math.floor(w / 14)); k++) x.fillRect(hx + 4 + k * 13, by - h * 0.62, 3, 5);
}

function paintLayers() {
  const sky = (stops, cl, seed) => K.paintSky({ w: 2160, h: 1500, stops, seed, paint: 1, dabs: 1.1, clouds: cl });
  SKYV = [
    sky([[0, '#0a1132'], [0.42, '#1c2a60'], [0.74, '#3b4886'], [0.9, '#76689c'], [1, '#c38a8c']],
      { y0: 0.25, y1: 0.8, cover: 0.38, col: '#1d2552', lit: '#6a5a8a', litBottom: 0.6, sx: 600, sy: 80, alpha: 0.8 }, 5),
    sky([[0, '#1a2864'], [0.4, '#45559c'], [0.7, '#b07aa2'], [0.87, '#f0a48a'], [1, '#ffd2a0']],
      { y0: 0.25, y1: 0.8, cover: 0.42, col: '#5a4f8a', lit: '#ffb48e', litBottom: 0.85, sx: 600, sy: 80 }, 5),
    sky([[0, '#3a62a6'], [0.4, '#7ea0d0'], [0.7, '#e6cdb0'], [0.87, '#ffd79e'], [1, '#fff0cc']],
      { y0: 0.25, y1: 0.8, cover: 0.4, col: '#a9b2cc', lit: '#fff0cf', litBottom: 0.9, sx: 600, sy: 80 }, 5),
  ];
  const fm = K.paintRidge({ w: 2600, h: 420, seed: 61, top: 150, amp: 95, cells: 6, stops: [[0, '#a99ab4'], [0.4, '#8f86a8'], [1, '#78759a']], paint: 0.8, rim: { col: '#ffd6b0', a: 0.5, w: 2.5 } });
  FARM = { variants: [fm.c, shadowOf(fm.c, 0.66)], p: 0.08, x0: -1300, y0: -200, tile: true };
  const sea = paintSea();
  SEA = { variants: [sea, shadowOf(sea, 0.6)], p: 0.18, x0: -1000, y0: -40 };
  const fl = paintFarLand();
  FARL = { variants: [fl, shadowOf(fl, 0.6)], p: 0.3, x0: -1400, y0: 40 };
  const fd = paintFields();
  FIELDS = { variants: [fd, shadowOf(fd, 0.6)], p: 0.5, x0: -1600, y0: 110 };
  const sl = paintSlope();
  SLOPE = { variants: [sl, shadowOf(sl, 0.62)], p: 0.75, x0: -1800, y0: 400 };
  const hl = paintHill();
  HILL = { variants: [hl, shadowOf(hl, 0.62)], p: 1, x0: -1700, y0: 240 };
  const fg = paintFG();
  FG = { variants: [fg, shadowOf(fg, 0.7)], p: 1.4, x0: -1600, y0: 640, tile: true };
}
// the sea at the horizon on the right, a coastal town with domes and minarets on its shore
function paintSea() {
  const w = 3000, h = 200, [c, x] = K.mk(w, h), Y0 = 40;     // canvas y = Y + 40
  painted(x, () => { x.beginPath(); x.rect(0, Y0, w, h - Y0); }, [[0, '#7d93b8'], [0.4, '#6a84ad'], [1, '#56719c']], Y0, h, 3100, 700, 0.12, [30, 140]);
  x.fillStyle = 'rgba(255,240,220,0.25)'; x.fillRect(0, Y0, w, 2);
  // coastal land (left) with low hills behind the town
  const coast = (cy) => 960 + (cy - Y0) * 2.6;
  const top = (cx) => cx < 520 ? Y0 - 26 - 18 * Math.sin(cx / 160) - 10 * Math.sin(cx / 61) : Y0 - 6 + 4 * Math.sin(cx / 50);
  painted(x, () => { x.beginPath(); x.moveTo(0, h); for (let cx = 0; cx <= coast(Y0); cx += 6) x.lineTo(cx, Math.min(top(cx), Y0 + (cx > 900 ? (cx - 900) * 0.05 : 0))); x.lineTo(coast(h), h); x.closePath(); },
    [[0, '#9a9a70'], [0.5, '#8a8a60'], [1, '#76784f']], Y0 - 50, h, 3120, 300, 0.2, [20, 70]);
  x.strokeStyle = 'rgba(255,236,200,0.5)'; x.lineWidth = 2; x.beginPath(); for (let cy = Y0 + 2; cy < h; cy += 4) x.lineTo(coast(cy), cy); x.stroke();
  // the town: houses in rows down to the shore, a domed mosque with minarets
  const lit = '#eadcc0';
  for (let r = 0; r < 4; r++) {
    for (let i = 0; i < 16; i++) {
      const k = r * 16 + i, hx = 620 + i * 21 + K.rr(k, 620, -6, 6) + r * 9, by = Y0 - 2 + r * 9, hw = K.rr(k, 621, 14, 26), hh = K.rr(k, 622, 10, 22);
      if (hx + hw > coast(by) - 6) continue;
      house(x, hx, by, hw, hh, lit, k, K.rnd(k, 623) < 0.12);
      if (K.rnd(k, 624) < 0.6) LAMPS.push({ X: hx + hw * 0.4 - 1000, Y: by - hh * 0.55 - 40, a: 0.6 + 0.4 * K.rnd(k, 625) });
    }
  }
  // the mosque: dome and two minarets
  const mx = 760, my = Y0 - 4;
  x.fillStyle = K.shade(lit, 0.06); x.fillRect(mx - 30, my - 26, 60, 26);
  x.beginPath(); x.arc(mx, my - 26, 20, Math.PI, 0); x.fill();
  for (const ox of [-38, 38]) { x.fillRect(mx + ox - 4, my - 70, 8, 70); x.fillRect(mx + ox - 6, my - 52, 12, 4); x.beginPath(); x.moveTo(mx + ox - 4, my - 70); x.lineTo(mx + ox, my - 82); x.lineTo(mx + ox + 4, my - 70); x.fill(); }
  LAMPS.push({ X: mx - 1000, Y: my - 54 - 40, a: 1 }, { X: mx - 38 - 1000, Y: my - 56 - 40, a: 0.9 }, { X: mx + 38 - 1000, Y: my - 56 - 40, a: 0.9 });
  // palms along the shore
  for (let i = 0; i < 12; i++) palm(x, 560 + i * 34 + K.rr(i, 630, -8, 8), Y0 + 6 + (i % 3) * 4, K.rr(i, 631, 18, 30), K.rr(i, 632, -0.2, 0.2), '#56603a', i);
  x.save(); x.globalCompositeOperation = 'source-atop'; x.globalAlpha = 0.12; x.drawImage(K.TEX.brush, 0, 0, w, h * 3); x.restore();
  return c;
}
function paintFarLand() {
  const w = 3400, h = 300;     // canvas y = Y - 40
  const ridge = (cx) => { const X = cx - 1400; return X > 120 ? 22 + 6 * Math.sin(cx / 90) : 12 + 10 * K.fbm1(cx / 300, 71, 3); };
  const r = K.paintRidge({ w, h, seed: 71, ridge, stops: [[0, '#a3a46c'], [0.3, '#8e9460'], [1, '#6d7448']], paint: 1, rim: { col: '#ffe2b0', a: 0.45, w: 2 },
    deco: (x, ry) => {
      for (let i = 0; i < 150; i++) {
        const cx = K.rnd(i, 700) * w, cy = ry(cx) + 8 + K.rnd(i, 701) * 80;
        x.fillStyle = K.shade(['#c9b866', '#8fa04c', '#a8a05a', '#7d8f44'][i % 4], (K.rnd(i, 702) - 0.5) * 0.2);
        x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + 60 + K.rnd(i, 703) * 80, cy + 2); x.lineTo(cx + 70 + K.rnd(i, 703) * 80, cy + 12); x.lineTo(cx + 8, cy + 10); x.closePath(); x.fill();
      }
    },
    decoTop: (x, ry) => {
      for (let i = 0; i < 70; i++) { const cx = K.rnd(i, 710) * w; palm(x, cx, ry(cx) + 6, K.rr(i, 711, 16, 30), K.rr(i, 712, -0.2, 0.2), K.shade('#55603a', (K.rnd(i, 713) - 0.5) * 0.2), i + 50); }
    } });
  return r.c;
}
// patchwork fields, orchards, a river and a road (the caravan walks on it)
const ROAD_Y = (X) => 300 + 18 * Math.sin(X / 260);
function paintFields() {
  const w = 3600, h = 900;     // canvas x = X + 1600, y = Y - 110
  const ridge = (cx) => 12 + 8 * Math.sin(cx / 210) + 5 * Math.sin(cx / 83);
  const r = K.paintRidge({ w, h, seed: 81, ridge, stops: [[0, '#a2a868'], [0.3, '#8c9656'], [1, '#5e6a3c']], paint: 1, rim: { col: '#ffe6b8', a: 0.4, w: 2 },
    deco: (x) => {
      const PAL = ['#d6b862', '#bfa04e', '#93a44c', '#73923f', '#a7804f', '#c8c26e', '#86a050'];
      let y = 18;
      for (let row = 0; y < h; row++) {
        const rh = 16 + row * 9;
        let cx = -K.rnd(row, 800) * 200;
        while (cx < w) {
          const fw = (90 + K.rnd(row * 50 + cx, 801) * 200) * (1 + row * 0.18), col = PAL[Math.floor(K.rnd(row * 50 + cx, 802) * PAL.length)];
          const skew = (cx - w / 2) * 0.02;
          x.fillStyle = K.shade(col, (K.rnd(row * 50 + cx, 803) - 0.5) * 0.12);
          x.beginPath(); x.moveTo(cx, y); x.lineTo(cx + fw, y); x.lineTo(cx + fw + skew, y + rh); x.lineTo(cx + skew, y + rh); x.closePath(); x.fill();
          // furrow lines / crop texture
          x.strokeStyle = K.rgba(K.shade(col, -0.25), 0.35); x.lineWidth = 1.2;
          for (let k = 1; k < 4; k++) { x.beginPath(); x.moveTo(cx + skew * (k / 4), y + (rh * k) / 4); x.lineTo(cx + fw + skew * (k / 4), y + (rh * k) / 4); x.stroke(); }
          // hedge / tree line on some borders
          if (K.rnd(row * 50 + cx, 804) < 0.45) {
            x.fillStyle = '#4e5e32';
            for (let k = 0; k < fw; k += 7 + row) { x.beginPath(); x.arc(cx + k, y + 1, 2.5 + row * 0.6, 0, K.TAU); x.fill(); }
          }
          // a small orchard
          if (K.rnd(row * 50 + cx, 805) < 0.12) {
            for (let a = 0; a < 4; a++) for (let b = 0; b < Math.floor(fw / (14 + row * 2)); b++) {
              const tx = cx + 8 + b * (14 + row * 2) + skew * (a / 4), ty = y + 4 + a * (rh / 4);
              x.fillStyle = '#3f5a2c'; x.beginPath(); x.arc(tx, ty, 3 + row * 0.8, 0, K.TAU); x.fill();
              x.fillStyle = 'rgba(255,240,190,0.25)'; x.beginPath(); x.arc(tx - 1, ty - 1, 1.5 + row * 0.3, 0, K.TAU); x.fill();
            }
          }
          cx += fw + 4;
        }
        y += rh + 3;
      }
      // the river, winding from the far coast towards the viewer
      const rv = (u) => [1950 + 260 * Math.sin(u * 4.2) - u * 600, 8 + u * (h - 8)];
      x.lineCap = 'round'; x.lineJoin = 'round';
      for (const [wd, col] of [[1, '#6f7c4e'], [0.78, '#94b4c6'], [0.35, '#c9dbe2']]) {
        x.strokeStyle = col;
        for (let k = 0; k < 60; k++) { const u0 = k / 60, u1 = (k + 1) / 60, [ax, ay] = rv(u0), [bx, by] = rv(u1); x.lineWidth = (8 + u0 * 70) * wd; x.beginPath(); x.moveTo(ax, ay); x.lineTo(bx, by); x.stroke(); }
      }
      // the road (light dirt band)
      x.strokeStyle = '#cdb78c'; x.lineWidth = 12;
      x.beginPath(); for (let cx = 0; cx <= w; cx += 10) x.lineTo(cx, ROAD_Y(cx - 1600) - 110); x.stroke();
      x.strokeStyle = 'rgba(120,95,60,0.35)'; x.lineWidth = 2;
      x.beginPath(); for (let cx = 0; cx <= w; cx += 10) x.lineTo(cx, ROAD_Y(cx - 1600) - 110 + 5); x.stroke();
    } });
  return r.c;
}
// the near valley floor: palm groves, a village, a meadow (the flock grazes there)
function paintSlope() {
  const w = 3600, h = 1400;    // canvas x = X + 1800, y = Y - 400
  const ridge = (cx) => 170 + 16 * K.fbm1(cx / 260, 91, 3);
  const r = K.paintRidge({ w, h, seed: 91, ridge, stops: [[0, '#8f9a56'], [0.12, '#7a8748'], [0.4, '#5c6a38'], [1, '#2e3420']], paint: 1, rim: { col: '#ffe6b8', a: 0.45, w: 2.5 },
    deco: (x, ry) => {
      // meadow (lighter) where the sheep graze
      for (let i = 0; i < 90; i++) K.dab(x, 2200 + K.rnd(i, 900) * 700, 210 + K.rnd(i, 901) * 120, 60 + K.rnd(i, 902) * 120, 6 + K.rnd(i, 903) * 8, 0, K.shade('#9fae5e', (K.rnd(i, 904) - 0.5) * 0.15), 0.5, i);
      // orchards and tree clumps over the valley floor
      for (let i = 0; i < 70; i++) {
        const cx = K.rnd(i, 940) * w, cy = ry(cx) + 60 + Math.pow(K.rnd(i, 941), 0.9) * 700, s = 0.7 + (cy - 170) / 420;
        if (cx > 2150 && cx < 2950 && cy < 360) continue;
        for (let k = 0; k < 5; k++) {
          const tx = cx + (K.rnd(i * 5 + k, 942) - 0.5) * 90 * s, ty = cy + (K.rnd(i * 5 + k, 943) - 0.5) * 24 * s, r = (10 + K.rnd(i * 5 + k, 944) * 10) * s;
          x.fillStyle = 'rgba(20,24,10,0.3)'; x.beginPath(); x.ellipse(tx + r * 0.4, ty + r * 0.8, r * 1.1, r * 0.35, 0, 0, K.TAU); x.fill();
          x.fillStyle = K.shade('#4e6232', (K.rnd(i * 5 + k, 945) - 0.5) * 0.3); x.beginPath(); x.arc(tx, ty, r, 0, K.TAU); x.fill();
          x.fillStyle = 'rgba(255,240,190,0.2)'; x.beginPath(); x.arc(tx - r * 0.3, ty - r * 0.35, r * 0.5, 0, K.TAU); x.fill();
        }
      }
      for (let i = 0; i < 500; i++) {
        const cx = K.rnd(i, 910) * w, cy = ry(cx) + 20 + Math.pow(K.rnd(i, 911), 0.8) * 900, s = 0.6 + cy / 500;
        x.strokeStyle = K.shade('#55632e', (K.rnd(i, 912) - 0.5) * 0.3); x.lineWidth = 1.6 * s; x.lineCap = 'round';
        for (let b = 0; b < 5; b++) { const a = -Math.PI / 2 + (b / 4 - 0.5) * 1.2, L = (6 + (b % 3) * 4) * s; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(a) * L, cy + Math.sin(a) * L); x.stroke(); }
      }
    },
    decoTop: (x, ry) => {
      // palm groves
      for (let g = 0; g < 7; g++) {
        const gx = 300 + g * 470 + K.rr(g, 920, -80, 80);
        for (let i = 0; i < 9; i++) { const cx = gx + K.rr(g * 9 + i, 921, -110, 110); palm(x, cx, ry(cx) + 10 + K.rnd(g * 9 + i, 922) * 26, K.rr(g * 9 + i, 923, 60, 110), K.rr(g * 9 + i, 924, -0.2, 0.2), K.shade('#4c5833', (K.rnd(g * 9 + i, 925) - 0.5) * 0.2), g * 9 + i); }
      }
      // a village of flat-roofed houses
      for (let i = 0; i < 9; i++) { const hx = 1550 + i * 44 + K.rr(i, 930, -10, 10); house(x, hx, ry(hx) + 22 + (i % 3) * 8, K.rr(i, 931, 30, 46), K.rr(i, 932, 24, 40), '#e2d2b2', i + 300, false); }
    } });
  return r.c;
}
function paintHill() {
  const w = 2400, h = 1700;    // canvas x = X + 1700, y = Y - 240
  const ridge = (cx) => hillY(cx - 1700) - 240;
  const r = K.paintRidge({ w, h, seed: 101, ridge, stops: [[0, '#b0a268'], [0.06, '#9a8e5c'], [0.3, '#76704c'], [1, '#3a372a']], paint: 1, dabs: 1.2, rim: { col: '#ffe0b0', a: 0.6, w: 3 },
    deco: (x, ry) => {
      for (let i = 0; i < 40; i++) {
        const cx = K.rnd(i, 1010) * w, cy = ry(cx) + 30 + K.rnd(i, 1011) * 520, rr = 5 + K.rnd(i, 1012) * 14;
        x.fillStyle = K.shade('#5f5a46', (K.rnd(i, 1013) - 0.5) * 0.25); x.beginPath(); x.ellipse(cx, cy, rr * 2, rr * 0.8, (K.rnd(i, 1014) - 0.5) * 0.3, 0, K.TAU); x.fill();
        x.fillStyle = 'rgba(255,236,200,0.16)'; x.beginPath(); x.ellipse(cx - rr * 0.4, cy - rr * 0.35, rr * 1.1, rr * 0.25, 0, 0, K.TAU); x.fill();
      }
      x.lineCap = 'round';
      for (let i = 0; i < 360; i++) {
        const cx = K.rnd(i, 1020) * w, cy = ry(cx) + 4 + Math.pow(K.rnd(i, 1021), 1.4) * 700, s = 0.8 + (cy - ry(cx)) / 300;
        x.strokeStyle = K.shade('#7f7d44', (K.rnd(i, 1022) - 0.5) * 0.3); x.lineWidth = 2 * s;
        for (let b = 0; b < 6; b++) { const a = -Math.PI / 2 + (b / 5 - 0.5) * 1.2, L = (9 + (b % 3) * 6) * s; x.beginPath(); x.moveTo(cx, cy); x.quadraticCurveTo(cx + Math.cos(a) * L * 0.4, cy + Math.sin(a) * L * 0.7, cx + Math.cos(a) * L, cy + Math.sin(a) * L); x.stroke(); }
      }
    } });
  return r.c;
}
function paintFG() {
  const [c, x] = K.mk(2400, 500);
  x.filter = 'blur(5px)'; x.lineCap = 'round';
  for (let i = 0; i < 50; i++) {
    const cx = K.rnd(i, 1100) * 2400, cy = 140 + K.rnd(i, 1101) * 300, s = 0.8 + K.rnd(i, 1102) * 1.2;
    if (K.rnd(i, 1103) < 0.3) { x.fillStyle = K.shade('#3e3a2a', (K.rnd(i, 1104) - 0.5) * 0.3); x.beginPath(); x.ellipse(cx, cy + 40, 70 * s, 34 * s, 0, Math.PI, 0); x.fill(); continue; }
    x.strokeStyle = K.shade('#4e5030', (K.rnd(i, 1105) - 0.5) * 0.3); x.lineWidth = 6 * s;
    for (let b = 0; b < 9; b++) { const a = -Math.PI / 2 + (b / 8 - 0.5) * 1.4, L = (60 + (b % 3) * 30) * s; x.beginPath(); x.moveTo(cx, cy + 60); x.quadraticCurveTo(cx + Math.cos(a) * L * 0.4, cy + 60 + Math.sin(a) * L * 0.7, cx + Math.cos(a) * L, cy + 60 + Math.sin(a) * L); x.stroke(); }
  }
  x.filter = 'none';
  return c;
}

function setup(k, d) {
  K = k; D = d;
  [SCR, SCRX] = K.mk(K.W, K.H);
  paintLayers();
  BOATS = [0, 1, 2, 3].map((i) => ({ X: 240 + i * 310 + K.rr(i, 1200, -60, 60), Y: 10 + i * 7 + K.rr(i, 1201, 0, 8), s: K.rr(i, 1202, 0.8, 1.2), v: K.rr(i, 1203, 4, 9) }));
  CAMELS = [0, 1, 2, 3, 4].map((i) => ({ off: -i * 62 - (i > 0 ? 40 : 0), ph: i * 0.7 }));
  SHEEP = [...Array(26)].map((_, i) => ({ X: 420 + K.rnd(i, 1300) * 520, Y: 610 + K.rnd(i, 1301) * 90, ph: K.rnd(i, 1302) * 6, v: K.rr(i, 1303, -3, 3) }));
  BIRDS = [...Array(7)].map((_, i) => ({ t0: 15.5 + i * 0.35 + K.rnd(i, 1400) * 0.6, y: 380 + K.rnd(i, 1401) * 160, s: K.rr(i, 1402, 0.7, 1.2) }));
}

// ------------------------------------------------------------------ time & camera
const SUN_X = 420;
const sunRise = (t) => K.ease.outCubic(K.prog(t, 12.3, 27.6));
function camAt(t) {
  const cam = K.makeCam();
  cam.x = K.keys(t, [[0, 330], [1.0, 330], [4.4, 150], [6.0, -305], [12.8, -290], [17.2, 440], [27.6, 560]]);
  cam.z = K.keys(t, [[0, 0.6], [1.0, 0.6], [4.4, 0.7], [6.0, 1.26], [12.8, 1.36], [17.2, 0.54], [27.6, 0.52]]);
  cam.hy = K.keys(t, [[0, 1090], [4.4, 1080], [6.0, 900], [12.8, 880], [17.2, 1140], [27.6, 1150]]);
  return cam;
}
// light sweeps over each layer, far to near (0 = before the sun, 1 = in its light)
const SWEEP = { farm: [12.6, 14.2], sea: [13.2, 15.0], farl: [13.8, 15.6], fields: [14.4, 16.4], slope: [15.0, 17.0], hill: [15.6, 17.6], fg: [16.0, 18.0] };
const sw = (t, k) => K.ease.inOutSine(K.prog(t, SWEEP[k][0], SWEEP[k][1]));
const LIGHT = [
  [0, { dir: 1, rim: '#c8a8c8', rimA: 0.35, key: '#c8c8ff', keyA: 0.05, amb: '#141a48', ambA: 0.42 }],
  [9, { dir: 1, rim: '#f0b0a0', rimA: 0.5, key: '#ffd0c0', keyA: 0.08, amb: '#2a2558', ambA: 0.3 }],
  [16.5, { dir: 1, rim: '#ffd28a', rimA: 0.9, key: '#ffe6c0', keyA: 0.22, amb: '#ffe0b0', ambA: 0.05 }],
];

// draw the layer in shadow, then its sunlit version through a soft light front moving from right to left
function swept(ctx, cam0, L, u, camOv = null) {
  const cam = camOv || cam0;
  if (u <= 0.002) { K.drawLayer(ctx, cam, L, 1); return; }
  if (u >= 0.998) { K.drawLayer(ctx, cam, L, 0); return; }
  K.drawLayer(ctx, cam, L, 1);
  SCRX.setTransform(1, 0, 0, 1, 0, 0); SCRX.globalCompositeOperation = 'source-over'; SCRX.globalAlpha = 1;
  SCRX.clearRect(0, 0, K.W, K.H);
  K.drawLayer(SCRX, cam, L, 0);
  const fx = K.lerp(K.W + 420, -420, u), g = SCRX.createLinearGradient(fx - 380, 0, fx + 380, 0);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)');
  SCRX.globalCompositeOperation = 'destination-in'; SCRX.fillStyle = g; SCRX.fillRect(0, 0, K.W, K.H);
  SCRX.globalCompositeOperation = 'source-over';
  ctx.drawImage(SCR, 0, 0);
  // a warm edge where the light arrives
  K.glow(ctx, fx + 140, cam.hy + 200, 520, '#ffcf8a', 0.06 * Math.sin(Math.PI * u), 'lighter', 0.5);
}

// ------------------------------------------------------------------ frame
function draw(ctx, t) {
  const cam = camAt(t), v = K.variantAt(t, [[0, 0], [4, 0], [11, 1], [16.5, 2]]);
  K.drawSky(ctx, SKYV, v, { drift: t * 6 + cam.x * 0.03, y: cam.hy + 30 - 1500, h: 1500 });
  K.stars(ctx, t, { n: 160, y0: 20, y1: cam.hy - 250, a: 1 - K.sstep(4, 12, t), seed: 31, ox: -cam.x * 0.02 });
  // the dawn glow and the rising sun
  const zs = 1 + (cam.z - 1) * 0.1, sx = cam.cx + (SUN_X - cam.x * 0.1) * zs, rise = sunRise(t);
  const sy = cam.hy + 40 - 240 * rise, dawn = K.sstep(3, 12.5, t);
  K.glow(ctx, sx, cam.hy, 1300, '#ff9a6a', 0.22 * dawn, 'lighter', 0.42);
  K.glow(ctx, sx, cam.hy - 10, 520, '#ffd59a', 0.3 * dawn, 'lighter', 0.6);
  if (t > 12) {
    K.rays(ctx, sx, sy, 1300, '#ffe2b0', 0.03 * K.sstep(13, 15.5, t), t, { n: 9, spread: 2.4, dir: -Math.PI / 2, width: 0.03, seed: 41 });
    K.sun(ctx, sx, sy, 40, K.sstep(12.2, 12.8, t), { col: '#fff3d4', halo: '#ffc27a' });
  }
  swept(ctx, cam, FARM, sw(t, 'farm'));
  K.haze(ctx, cam.hy - 4, 50, K.mix('#7d6a9a', '#ffe0b8', K.sstep(12, 16, t)), 0.45);
  swept(ctx, cam, SEA, sw(t, 'sea'));
  seaLife(ctx, cam, t, sx);
  swept(ctx, cam, FARL, sw(t, 'farl'));
  K.haze(ctx, cam.hy + 60 * cam.z, 60, K.mix('#3d4278', '#ffe4c0', K.sstep(12, 16, t)), 0.25);
  swept(ctx, cam, FIELDS, sw(t, 'fields'));
  caravan(ctx, cam, t);
  swept(ctx, cam, SLOPE, sw(t, 'slope'));
  sheep(ctx, cam, t);
  swept(ctx, cam, HILL, sw(t, 'hill'));
  // the blue of the hour before dawn over the land, lifting as the light grows
  const night = 0.34 * (1 - K.sstep(2.5, 13, t));
  if (night > 0.004) { ctx.fillStyle = `rgba(10,14,44,${night})`; ctx.fillRect(0, cam.hy - 40, K.W, K.H); }
  group(ctx, cam, t);
  if (cam.z > 0.75) swept(ctx, cam, FG, sw(t, 'fg'), { ...cam, hy: cam.hy + (1.34 - cam.z) * 1500 });
  birds(ctx, cam, t);
  K.motes(ctx, t, { n: 34, y0: 600, y1: 1700, col: '#ffe6b8', a: 0.45 * K.sstep(15, 18, t), r: [1.2, 3], rise: 8, seed: 57 });
}

function seaLife(ctx, cam, t, sunX) {
  const p = SEA.p, zp = 1 + (cam.z - 1) * p, lit = K.sstep(13.2, 15, t);
  // the sun's path glittering on the sea
  const [, seaTop] = K.proj(cam, 0, 0, p), [, seaBot] = K.proj(cam, 0, 60, p);
  if (lit > 0.01) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 70; i++) {
      const u = K.rnd(i, 1500), y = K.lerp(seaTop + 2, seaBot, Math.pow(u, 1.3)), spread = 14 + 90 * u;
      const x = sunX + (K.rnd(i, 1501) - 0.5) * 2 * spread * zp, tw = 0.5 + 0.5 * Math.sin(t * (3 + K.rnd(i, 1502) * 4) + i);
      ctx.fillStyle = `rgba(255,226,170,${0.55 * lit * tw})`; ctx.fillRect(x - (4 + 8 * u) * zp, y, (8 + 16 * u) * zp, 1.6 * zp);
    }
    ctx.restore();
  }
  // boats with sails
  for (const b of BOATS) {
    const X = b.X + b.v * t, [x, y, z] = K.proj(cam, X, b.Y, p);
    if (x < -40 || x > K.W + 40) continue;
    const s = b.s * z, hull = K.mix('#2a2a3e', '#5a3e2a', lit), sail = K.mix('#5d6488', '#fbeedb', lit);
    ctx.fillStyle = hull; ctx.beginPath(); ctx.moveTo(x - 14 * s, y - 4 * s); ctx.lineTo(x + 14 * s, y - 4 * s); ctx.lineTo(x + 9 * s, y); ctx.lineTo(x - 10 * s, y); ctx.closePath(); ctx.fill();
    ctx.fillStyle = sail; ctx.beginPath(); ctx.moveTo(x - 1 * s, y - 5 * s); ctx.lineTo(x - 1 * s, y - 30 * s); ctx.lineTo(x + 12 * s, y - 6 * s); ctx.closePath(); ctx.fill();
    ctx.fillStyle = K.rgba('#ffe2b0', 0.3 * lit); ctx.fillRect(x - 12 * s, y + 1, 24 * s, 1.2);
  }
  // town lamps before sunrise
  const la = 1 - K.sstep(10.5, 14.5, t);
  if (la > 0.01) for (const L of LAMPS) {
    const [x, y, z] = K.proj(cam, L.X, L.Y, p);
    if (x < -20 || x > K.W + 20) continue;
    const f = L.a * la * (0.8 + 0.2 * Math.sin(t * 2 + L.X));
    K.glow(ctx, x, y, 16 * z, '#ffbe6a', 0.9 * f);
    ctx.fillStyle = `rgba(255,226,160,${f})`; ctx.fillRect(x - 1.2 * z, y - 1.6 * z, 2.4 * z, 3.2 * z);
  }
}
// a caravan walking along the road through the fields
function caravan(ctx, cam, t) {
  const p = FIELDS.p, lit = sw(t, 'fields'), base = 240 + 14 * t;
  const body = K.mix('#4a3e4a', '#b88654', lit), dark = K.mix('#2c2634', '#6e4a2c', lit);
  for (const c of CAMELS) {
    const X = base + c.off, [x, y, z] = K.proj(cam, X, ROAD_Y(X) - 2, p);
    if (x < -60 || x > K.W + 60) continue;
    const s = 0.55 * z, ph = t * 3.2 + c.ph;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.strokeStyle = dark; ctx.lineWidth = 5; ctx.lineCap = 'round';
    for (const [lx, o] of [[-18, 0], [-10, Math.PI], [16, Math.PI * 0.5], [24, Math.PI * 1.5]]) { const swg = Math.sin(ph + o) * 7; ctx.beginPath(); ctx.moveTo(lx, -42); ctx.lineTo(lx + swg * 0.4, -22); ctx.lineTo(lx + swg, 0); ctx.stroke(); }
    ctx.fillStyle = body;
    ctx.beginPath(); ctx.ellipse(2, -50, 34, 15, 0, 0, K.TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(-2, -62, 16, 14, 0, Math.PI, 0); ctx.fill();          // hump
    ctx.strokeStyle = body; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(30, -54); ctx.quadraticCurveTo(46, -58, 44, -80); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(50, -82, 9, 5, 0.2, 0, K.TAU); ctx.fill();
    ctx.fillStyle = K.mix('#3a3050', '#8a3a2a', lit); ctx.fillRect(-14, -66, 26, 8);   // saddle cloth
    ctx.restore();
  }
  // the man leading them, on foot
  const X = base + 54, [x, y, z] = K.proj(cam, X, ROAD_Y(X), p);
  if (x > -40 && x < K.W + 40) K.figure(ctx, x, y, MH * 0.36 * z, 1, K.walkPose((14 * t) / (MH * 0.36), { staff: true }), { skin: '#b88a64', beard: '#2c2019', robe: '#c9b28a', wrap: '#ece3cf', wrapStyle: 'turban', staff: '#6b4a2e' },
    { ...K.palAt(t, LIGHT), flat: true }, { shadowA: 0.2 });
}
function sheep(ctx, cam, t) {
  const p = SLOPE.p, lit = sw(t, 'slope'), wool = K.mix('#5a5f7a', '#f1e8d6', lit), head = K.mix('#2a2a3a', '#3a2e28', lit);
  for (const s of SHEEP) {
    const X = s.X + s.v * t + 3 * Math.sin(t * 0.4 + s.ph), [x, y, z] = K.proj(cam, X, s.Y, p);
    if (x < -20 || x > K.W + 20) continue;
    const r = 7 * z, graze = Math.sin(t * 1.3 + s.ph) > 0.2 ? 1 : 0;
    ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.beginPath(); ctx.ellipse(x, y + 1, r * 1.4, r * 0.3, 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = wool; ctx.beginPath(); ctx.ellipse(x, y - r * 0.8, r * 1.3, r * 0.8, 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = head; ctx.beginPath(); ctx.ellipse(x + r * 1.3, y - r * (graze ? 0.3 : 1.1), r * 0.45, r * 0.32, 0, 0, K.TAU); ctx.fill();
  }
}
// the believers sitting in remembrance on the hilltop
function group(ctx, cam, t) {
  const L = K.palAt(t, LIGHT), lit = sw(t, 'hill');
  const light = { ...L, rimA: L.rimA * (0.6 + 0.4 * lit) };
  for (const [X, dY, li] of [...GROUP].sort((a, b) => a[1] - b[1])) {
    const Y = hillY(X) + 6 + dY, [x, y, z] = K.proj(cam, X, Y, 1);
    if (x < -200 || x > K.W + 200) continue;
    const ph = t * 0.9 + li * 1.7;
    // the near hand counts on the fingers for two of them; the others rest their hands on their knees
    const counting = li === 1 || li === 3;
    const hn = counting ? [0.2, -0.36 + 0.02 * Math.sin(t * 4.2 + li)] : [0.19, -0.16];
    const pose = K.sitPose({ lean: 0.04 + 0.02 * Math.sin(ph), headTilt: 0.05 + 0.04 * Math.sin(ph * 0.7), hands: [[0.17, -0.17], hn] });
    K.figure(ctx, x, y, MH * z, 1, pose, LOOKS[li], light, { shadowA: 0.35 });
  }
}
function birds(ctx, cam, t) {
  ctx.save(); ctx.strokeStyle = 'rgba(40,36,50,0.75)'; ctx.lineCap = 'round';
  for (const b of BIRDS) {
    const u = (t - b.t0) / 9;
    if (u < 0 || u > 1) continue;
    const x = K.lerp(-60, K.W + 60, u), y = cam.hy - b.y - 40 * Math.sin(u * 3), s = 9 * b.s, f = Math.sin(t * 11 + b.t0 * 7) * 0.6;
    ctx.lineWidth = 2.2 * b.s; ctx.beginPath(); ctx.moveTo(x - s, y - s * f); ctx.quadraticCurveTo(x - s * 0.4, y - s * 0.3, x, y); ctx.quadraticCurveTo(x + s * 0.4, y - s * 0.3, x + s, y - s * f); ctx.stroke();
  }
  ctx.restore();
}

// ------------------------------------------------------------------ labels
function labelAt(key, t) {
  const cam = camAt(t);
  if (key === 'sun') { const [x, y] = K.proj(cam, -60, -150, SEA.p); return [x, y]; }
  const [x, y, z] = K.proj(cam, -305, hillY(-305) - MH * 0.66, 1);
  return [x, y - 30];
}

// ------------------------------------------------------------------ time map (pipeline/vo_retime.py)
// The voice-over needs more time on some lines: the shots play slower between those caption starts.
// Pairs [new time, old time]; the shots keep their old times, the captions and sounds (scene json) use the new ones.
const __TW = [[0.000, 0.000], [1.050, 1.050], [6.511, 4.900], [29.211, 27.600]];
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
  labelStyle: 'plain', labelHalo: 0.8,
  hookRegion: { top: 250, bottom: 900 }, hookBias: 0.05,
  endRegion: { top: 200, bottom: 930 }, endBias: 0.2,
  scrim: 0.42, vignette: 0.45, grain: 0.05,
};
