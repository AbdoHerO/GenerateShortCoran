// h4233 «مثل ما بعثني الله به من الهدى والعلم كمثل الغيث الكثير أصاب أرضا» : STYLE "landscape" (painted, like r09).
// The picture is the hadith's own image: abundant rain (الغيث الكثير) falls on one plain made of three kinds of land,
// shown side by side in a cut-away (the ground's top and its section, as in the reference):
//   1. نَقِيَّةٌ قَبِلَتِ المَاءَ فَأَنْبَتَتِ الكَلَأَ وَالعُشْبَ الكَثِيرَ: good soil; the water soaks down into it (wet front,
//      drops sinking, roots), then abundant herbage and grass grow on it, fresh and dry (the explanation: رطبًا ويابسًا);
//   2. أَجَادِبُ أَمْسَكَتِ المَاءَ ... فَشَرِبُوا وَسَقَوْا وَزَرَعُوا: hard ground with a hollow that fills and holds the water;
//      people benefit: a man kneels and drinks, a shepherd waters his sheep (the explanation: مواشيهم), the water is led
//      by a small channel to a field behind, where a man sows and the shoots come up (زروعهم). The hard ground itself
//      grows nothing;
//   3. قِيعَانٌ لاَ تُمْسِكُ مَاءً وَلاَ تُنْبِتُ كَلَأً: a smooth flat pan; the rain bounces and runs off, it soon dries,
//      nothing grows.
// The storm clears into a golden evening and the camera pulls back over the three lands for the hadith.
// Nothing for the Prophet ﷺ (no figure stands for him or for the rain's sender). Text: none here.
const MH = 300, GY = 300, ST = 70, SEC = 940, LW = 760;
const LC = [-760, 0, 760];                         // centres of the three lands (world X)
const XB = 90, BT = 220, BB = 150, BD = 125;       // the hollow in land 2: centre, half top / bottom width, depth
const FIELD = { x0: -360, x1: -60, y0: 150, y1: 212, p: 0.7 };   // the field behind land 2 (layer p = 0.7)
let K, D, SKYV, FAR, MID, BACK, LANDS, GRASS, HERBS, FLOWERS, ROOTS, CLOUDS;
const LK = {
  drink: { skin: '#c49a74', beard: '#3a2a20', robe: '#b9c3c9', wrap: '#efe9dc', wrapStyle: 'ghutra' },
  shep: { skin: '#b88a64', beard: '#2c2019', robe: '#8a6a4c', robe2: '#5b4634', cloak: true, wrap: '#e3d8c2', wrapStyle: 'turban', staff: '#6b4a2e' },
  farm: { skin: '#c09370', beard: '#40302a', robe: '#cdbb94', wrap: '#ece3cf', wrapStyle: 'turban', rolled: true },
};

// ------------------------------------------------------------------ time
const rainAt = (t) => K.sstep(2.0, 3.4, t) * (1 - 0.35 * K.sstep(11.4, 12.6, t)) * (1 - K.sstep(16.9, 18.2, t));
const clearAt = (t) => K.sstep(16.4, 20.2, t);
const levelAt = (t) => K.ease.inOutSine(K.prog(t, 2.8, 10.6));        // water in the hollow (0 .. 1)
const wet3At = (t) => K.sstep(2.4, 3.6, t) * (1 - K.sstep(17.2, 18.6, t)); // sheen on the flat pan

// ------------------------------------------------------------------ painting (setup)
function painted(x, path, stops, y0, y1, seed, n = 60, vary = 0.18, len = [20, 70], w = null) {
  const g = x.createLinearGradient(0, y0, 0, y1);
  for (const [u, col] of stops) g.addColorStop(u, col);
  x.save(); path(); x.fillStyle = g; x.fill(); x.clip();
  const W = w || x.canvas.width;
  for (let i = 0; i < n; i++) {
    const r1 = K.rnd(i, seed), r2 = K.rnd(i, seed + 1), cy = y0 + r2 * (y1 - y0);
    K.dab(x, r1 * W, cy, len[0] + K.rnd(i, seed + 2) * (len[1] - len[0]), 3 + K.rnd(i, seed + 3) * 7, (K.rnd(i, seed + 4) - 0.5) * 0.12,
      K.shade(K.stopsAt(stops, r2), (K.rnd(i, seed + 5) - 0.5) * vary), 0.35, i + seed);
  }
  x.restore();
}
const storm = (c, a = 0.5) => K.tint(c, '#46506a', a);

function paintLayers() {
  const sky = (stops, cl, seed) => K.paintSky({ w: 2160, h: 1500, stops, seed, paint: 1, dabs: 1.1, clouds: cl });
  SKYV = [
    sky([[0, '#3d5d92'], [0.32, '#6f90bf'], [0.6, '#bcbcc4'], [0.8, '#f0cf9c'], [1, '#f8dcaa']],
      { y0: 0.1, y1: 0.74, cover: 0.55, col: '#8090b4', lit: '#fde3bb', litBottom: 0.85, sx: 560, sy: 90 }, 7),
    sky([[0, '#20252f'], [0.3, '#353d4b'], [0.58, '#525a66'], [0.82, '#8a8580'], [1, '#c6a27c']],
      { y0: 0.04, y1: 0.8, cover: 0.86, col: '#262c37', lit: '#6f7684', litBottom: 0.45, sx: 480, sy: 70 }, 9),
  ];
  const far = K.paintRidge({ w: 2400, h: 420, seed: 23, top: 150, amp: 80, cells: 5, stops: [[0, '#97a0bf'], [0.4, '#8189ab'], [1, '#6f7697']], paint: 0.8, rim: { col: '#f4dcc0', a: 0.3, w: 2 } });
  FAR = { variants: [far.c, storm(far.c, 0.6)], p: 0.12, x0: -1200, y0: -185, tile: true };
  const mid = K.paintRidge({ w: 2400, h: 520, seed: 35, top: 120, amp: 16, cells: 8, stops: [[0, '#9aa46c'], [0.25, '#7f8a55'], [1, '#5c6840']], paint: 1,
    rim: { col: '#f2e2b4', a: 0.35, w: 2 }, decoTop: (x, ry) => trees(x, ry) });
  MID = { variants: [mid.c, storm(mid.c, 0.55)], p: 0.4, x0: -1200, y0: -95, tile: true };
  const back = paintBack();
  BACK = { variants: [back, storm(back, 0.55)], p: FIELD.p, x0: -1600, y0: 100 };
  LANDS = [paintLand1(), paintLand2(), paintLand3()].map((l) => ({ variants: [l.c, storm(l.c, 0.42)], p: 1, x0: l.x0, y0: GY - ST }));
}
// acacias and a few low bushes on the far plain
function trees(x, ry) {
  for (let i = 0; i < 16; i++) {
    const px = K.rnd(i, 300) * 2400, base = ry(px) + 4, h = 30 + K.rnd(i, 301) * 26, w = 50 + K.rnd(i, 302) * 40;
    for (const ox of [0, 2400, -2400]) {
      const bx = px + ox;
      x.strokeStyle = '#4b4632'; x.lineWidth = 3; x.beginPath(); x.moveTo(bx, base); x.lineTo(bx + 3, base - h); x.stroke();
      x.beginPath(); x.moveTo(bx + 2, base - h * 0.55); x.lineTo(bx - w * 0.2, base - h); x.moveTo(bx + 2, base - h * 0.6); x.lineTo(bx + w * 0.25, base - h + 2); x.stroke();
      for (let k = 0; k < 5; k++) {
        x.fillStyle = K.shade('#55603a', (K.rnd(i * 5 + k, 303) - 0.5) * 0.25);
        x.beginPath(); x.ellipse(bx + 3 + (k / 4 - 0.5) * w * 0.8, base - h - 2 + (k % 2) * 3, w * 0.2, 6 + (k % 3), 0, 0, K.TAU); x.fill();
      }
      x.fillStyle = 'rgba(255,240,200,0.16)'; x.beginPath(); x.ellipse(bx, base - h - 5, w / 2.8, 3, 0, 0, K.TAU); x.fill();
    }
  }
  for (let i = 0; i < 60; i++) {
    const px = K.rnd(i, 320) * 2400, base = ry(px) + 6 + K.rnd(i, 321) * 30;
    x.fillStyle = K.shade('#5e6a3e', (K.rnd(i, 322) - 0.5) * 0.25);
    x.beginPath(); x.ellipse(px, base, 10 + K.rnd(i, 323) * 14, 5 + K.rnd(i, 324) * 4, 0, Math.PI, 0); x.fill();
  }
}
// the plain just behind the three lands, with the tilled field behind land 2
function paintBack() {
  const w = 3200, h = 260, [c, x] = K.mk(w, h);
  const top = (xx) => 22 + 6 * Math.sin(xx / 210) + 4 * Math.sin(xx / 77 + 1);
  painted(x, () => { x.beginPath(); x.moveTo(0, h); for (let xx = 0; xx <= w; xx += 8) x.lineTo(xx, top(xx)); x.lineTo(w, h); x.closePath(); },
    [[0, '#a3a46a'], [0.3, '#8f9259'], [1, '#6c6f43']], 10, h, 900, 900, 0.22, [20, 90], w);
  x.strokeStyle = 'rgba(245,230,190,0.35)'; x.lineWidth = 2; x.beginPath(); for (let xx = 0; xx <= w; xx += 8) x.lineTo(xx, top(xx) + 1); x.stroke();
  // the tilled field (dark furrows) behind land 2
  const fx0 = FIELD.x0 + 1600, fx1 = FIELD.x1 + 1600, fy0 = FIELD.y0 - 100, fy1 = FIELD.y1 - 100;
  // soft-edged tilled earth (dabs, no outline), with a few wavy furrows fading at both ends
  for (let i = 0; i < 260; i++) {
    const u = K.rnd(i, 940), v = K.rnd(i, 941), cx = K.lerp(fx0, fx1, u), cy = K.lerp(fy0, fy1, v);
    const edge = Math.min(u, 1 - u, v * 2, (1 - v) * 2);
    K.dab(x, cx, cy, 30 + K.rnd(i, 942) * 40, 4 + K.rnd(i, 943) * 4, (K.rnd(i, 944) - 0.5) * 0.1, K.shade('#7d6447', (K.rnd(i, 945) - 0.5) * 0.25), 0.6 * K.clamp(edge * 5), i);
  }
  x.lineCap = 'round';
  for (let r = 0; r < 5; r++) {
    const y = K.lerp(fy0 + 7, fy1 - 6, r / 4);
    for (let k = 0; k < 40; k++) {
      const u0 = k / 40, u1 = (k + 1) / 40, a = 0.4 * Math.sin(Math.PI * u0);
      x.strokeStyle = `rgba(80,58,38,${a})`; x.lineWidth = 2.4;
      x.beginPath(); x.moveTo(K.lerp(fx0, fx1, u0), y + 1.5 * Math.sin(u0 * 9 + r)); x.lineTo(K.lerp(fx0, fx1, u1), y + 1.5 * Math.sin(u1 * 9 + r)); x.stroke();
    }
  }
  // tufts on the plain
  x.lineCap = 'round';
  for (let i = 0; i < 260; i++) {
    const cx = K.rnd(i, 930) * w, cy = 30 + K.rnd(i, 931) * (h - 40);
    if (cx > fx0 - 30 && cx < fx1 + 30 && cy > fy0 - 6 && cy < fy1 + 6) continue;
    x.strokeStyle = K.shade('#6f7a40', (K.rnd(i, 932) - 0.5) * 0.3); x.lineWidth = 1.6;
    for (let b = 0; b < 5; b++) { const a = -Math.PI / 2 + (b / 4 - 0.5) * 1.1, L = 6 + (b % 3) * 4; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(a) * L, cy + Math.sin(a) * L); x.stroke(); }
  }
  return c;
}
// shared: strip (top of the ground, canvas y 0..ST) and section (ST..ST+SEC) of one land
function landCanvas(x0, w, strip, section, seed) {
  const h = ST + SEC, [c, x] = K.mk(w, h);
  painted(x, () => { x.beginPath(); x.rect(0, ST, w, SEC); }, section, ST, ST + SEC, seed, 1400, 0.22, [24, 110]);
  painted(x, () => { x.beginPath(); x.rect(0, 0, w, ST + 1); }, strip, 0, ST, seed + 50, 520, 0.2, [16, 70]);
  return { c, x, x0, w, h };
}
function frontRim(x, w, col, a = 0.7) {
  x.strokeStyle = K.rgba(col, a); x.lineWidth = 3; x.beginPath(); x.moveTo(0, ST + 1); x.lineTo(w, ST + 1); x.stroke();
  x.strokeStyle = 'rgba(0,0,0,0.25)'; x.lineWidth = 6; x.beginPath(); x.moveTo(0, ST + 6); x.lineTo(w, ST + 6); x.stroke();
}
function strata(x, w, n, y0, y1, col, a, seed, amp = 10) {
  for (let k = 0; k < n; k++) {
    const yy = K.lerp(y0, y1, (k + 0.5 + (K.rnd(k, seed) - 0.5) * 0.5) / n);
    x.strokeStyle = K.rgba(col, a * (0.6 + 0.4 * K.rnd(k, seed + 1))); x.lineWidth = 2 + K.rnd(k, seed + 2) * 3;
    x.beginPath();
    for (let xx = 0; xx <= w; xx += 10) x.lineTo(xx, yy + amp * (K.fbm1(xx / 160, seed + k, 3) - 0.5) * 2);
    x.stroke();
  }
}
function pebbles(x, w, n, y0, y1, col, seed, r = [3, 10]) {
  for (let i = 0; i < n; i++) {
    const cx = K.rnd(i, seed) * w, cy = y0 + K.rnd(i, seed + 1) * (y1 - y0), rr = r[0] + K.rnd(i, seed + 2) * (r[1] - r[0]);
    x.fillStyle = K.shade(col, (K.rnd(i, seed + 3) - 0.5) * 0.35); x.beginPath(); x.ellipse(cx, cy, rr * 1.4, rr, K.rnd(i, seed + 4) * 3, 0, K.TAU); x.fill();
    x.fillStyle = 'rgba(255,240,215,0.25)'; x.beginPath(); x.ellipse(cx - rr * 0.3, cy - rr * 0.35, rr * 0.6, rr * 0.3, 0, 0, K.TAU); x.fill();
  }
}
// 1. the good land: deep dark loam
function paintLand1() {
  const L = landCanvas(-1360, 980, [[0, '#6a5038'], [1, '#4c3525']], [[0, '#3c2a1c'], [0.08, '#4d3523'], [0.35, '#6b4b32'], [0.7, '#7a5a3d'], [0.9, '#4a3628'], [1, '#2a211b']], 1100);
  const { x, w } = L;
  strata(x, w, 5, ST + 40, ST + 700, '#2e2016', 0.35, 1150, 14);
  pebbles(x, w, 90, ST + 60, ST + 820, '#8d7a64', 1170);
  for (let i = 0; i < 160; i++) { const cx = K.rnd(i, 1180) * w, cy = 6 + K.rnd(i, 1181) * (ST - 10); x.fillStyle = K.shade('#3e2b1d', (K.rnd(i, 1182) - 0.5) * 0.3); x.beginPath(); x.ellipse(cx, cy, 5 + K.rnd(i, 1183) * 9, 2 + K.rnd(i, 1184) * 3, 0, 0, K.TAU); x.fill(); }
  // seam towards land 2 (right edge)
  x.fillStyle = 'rgba(20,14,10,0.5)'; x.fillRect(w - 6, ST, 6, SEC);
  frontRim(x, w, '#b08c62');
  return L;
}
// 2. the hard land with a hollow (أجادب): compact clay over rock
function paintLand2() {
  const L = landCanvas(-380, 760, [[0, '#8e8170'], [1, '#6e6356']], [[0, '#7a6e60'], [0.12, '#6c6256'], [0.4, '#5e5850'], [0.75, '#4c4742'], [1, '#2a211b']], 1300);
  const { x, w } = L;
  strata(x, w, 9, ST + 30, ST + 760, '#2d2a27', 0.45, 1350, 6);
  strata(x, w, 6, ST + 50, ST + 700, '#a39684', 0.25, 1360, 5);
  pebbles(x, w, 40, 6, ST - 4, '#7b7062', 1370, [3, 8]);
  const bx = XB - L.x0;
  // the hollow: dark opening on the top, its cut in the section
  const og = x.createLinearGradient(0, 8, 0, ST);
  og.addColorStop(0, '#3a342e'); og.addColorStop(1, '#4a423a');
  x.fillStyle = og; x.beginPath(); x.roundRect(bx - BT, 10, BT * 2, ST - 10 + 2, [40, 40, 0, 0]); x.fill();
  x.strokeStyle = 'rgba(230,215,190,0.35)'; x.lineWidth = 3; x.beginPath(); x.roundRect(bx - BT, 10, BT * 2, ST - 8, [40, 40, 0, 0]); x.stroke();
  const tg = x.createLinearGradient(0, ST, 0, ST + BD);
  tg.addColorStop(0, '#2f2a26'); tg.addColorStop(1, '#3d3732');
  x.fillStyle = tg; x.beginPath(); x.moveTo(bx - BT, ST); x.lineTo(bx + BT, ST); x.lineTo(bx + BB, ST + BD); x.lineTo(bx - BB, ST + BD); x.closePath(); x.fill();
  x.strokeStyle = 'rgba(200,185,160,0.5)'; x.lineWidth = 3; x.beginPath(); x.moveTo(bx - BT, ST); x.lineTo(bx - BB, ST + BD); x.lineTo(bx + BB, ST + BD); x.lineTo(bx + BT, ST); x.stroke();
  x.fillStyle = 'rgba(20,14,10,0.5)'; x.fillRect(w - 6, ST, 6, SEC);
  frontRim(x, w, '#c9b89c');
  return L;
}
// 3. the smooth flat pan (قيعان): pale, packed, cracked when dry
function paintLand3() {
  const L = landCanvas(380, 980, [[0, '#dcd2bb'], [1, '#cbbfa3']], [[0, '#cbbd9c'], [0.15, '#bcae8f'], [0.5, '#a89a7d'], [0.85, '#7d705d'], [1, '#2a211b']], 1500);
  const { x, w } = L;
  for (let k = 0; k < 7; k++) { const y0 = ST + 30 + k * 85 + K.rnd(k, 1540) * 30; x.fillStyle = `rgba(${k % 2 ? '255,248,230' : '120,105,80'},0.1)`; x.fillRect(0, y0, w, 26 + K.rnd(k, 1541) * 30); }
  strata(x, w, 14, ST + 14, ST + 700, '#8a7c62', 0.45, 1550, 2.5);
  strata(x, w, 9, ST + 20, ST + 640, '#ece2cb', 0.35, 1560, 2);
  // cracks on the pan (polygons)
  x.strokeStyle = 'rgba(120,100,75,0.35)'; x.lineWidth = 1.4;
  for (let i = 0; i < 120; i++) {
    const cx = K.rnd(i, 1570) * w, cy = 6 + K.rnd(i, 1571) * (ST - 10), r = 18 + K.rnd(i, 1572) * 26;
    x.beginPath();
    for (let k = 0; k <= 6; k++) { const a = (k / 6) * K.TAU + K.rnd(i, 1573) * 2; const px = cx + Math.cos(a) * r * (0.8 + 0.3 * K.rnd(i * 7 + k, 1574)), py = cy + Math.sin(a) * r * 0.28; k ? x.lineTo(px, py) : x.moveTo(px, py); }
    x.stroke();
  }
  x.fillStyle = 'rgba(255,250,235,0.18)'; x.fillRect(0, 0, w, 10);
  frontRim(x, w, '#f2ead6', 0.8);
  return L;
}

// grass and herbage of land 1, roots in its section, puffs of storm cloud
function setupPlants() {
  GRASS = []; HERBS = []; FLOWERS = []; ROOTS = [];
  const X0 = -1340, X1 = -392;
  const GCOL = ['#5f8a3a', '#6e9a40', '#4f7a34', '#83a64a', '#9aa556', '#c2a95c'];
  for (let i = 0; i < 1100; i++) {
    const X = K.lerp(X0, X1, K.rnd(i, 2000)), Y = GY - ST + 6 + K.rnd(i, 2001) * (ST - 4);
    const spread = K.clamp((X - X1) / (X0 - X1));   // growth starts near land 2 side? no: from the middle of the land outwards
    const mid = Math.abs(X - LC[0]) / 520;
    GRASS.push({ X, Y, h: 34 + K.rnd(i, 2002) * 62 * (0.7 + 0.5 * (Y - GY + ST) / ST), lean: (K.rnd(i, 2003) - 0.5) * 0.5,
      c: K.rnd(i, 2004) < 0.1 ? 5 : Math.floor(K.rnd(i, 2005) * 5), t0: 5.5 + 1.9 * mid + 0.7 * K.rnd(i, 2006) + 0 * spread, ph: K.rnd(i, 2007) * 6 });
  }
  GRASS.sort((a, b) => a.Y - b.Y);
  for (let i = 0; i < 150; i++) {
    const X = K.lerp(X0 + 20, X1 - 20, K.rnd(i, 2100)), Y = GY - ST + 10 + K.rnd(i, 2101) * (ST - 8), mid = Math.abs(X - LC[0]) / 520;
    HERBS.push({ X, Y, s: 0.7 + K.rnd(i, 2102) * 0.8, c: Math.floor(K.rnd(i, 2103) * 4), t0: 6.2 + 1.9 * mid + 0.8 * K.rnd(i, 2104), n: 4 + Math.floor(K.rnd(i, 2105) * 3), ph: K.rnd(i, 2106) * 6 });
  }
  HERBS.sort((a, b) => a.Y - b.Y);
  for (let i = 0; i < 110; i++) {
    const X = K.lerp(X0 + 20, X1 - 20, K.rnd(i, 2200)), Y = GY - ST + 8 + K.rnd(i, 2201) * (ST - 6), mid = Math.abs(X - LC[0]) / 520;
    FLOWERS.push({ X, Y, h: 40 + K.rnd(i, 2202) * 40, c: ['#f4efe0', '#f3d26a', '#d9b3e0', '#f4efe0'][Math.floor(K.rnd(i, 2203) * 4)], t0: 8.0 + 1.6 * mid + 0.8 * K.rnd(i, 2204) });
  }
  for (let i = 0; i < 30; i++) {
    const X = K.lerp(X0 + 30, X1 - 30, (i + K.rnd(i, 2300)) / 30), depth = 140 + K.rnd(i, 2301) * 260, pts = [[X, GY + 2]];
    let x = X, y = GY + 2;
    const n = 26;
    for (let k = 1; k <= n; k++) { y += depth / n; x += (K.vn1(k * 0.35, 2302 + i) - 0.5) * 16; pts.push([x, y]); }
    const br = [];
    for (let b = 0; b < 3; b++) {
      const at = 5 + Math.floor(K.rnd(i * 3 + b, 2303) * 14), dir = K.rnd(i * 3 + b, 2304) < 0.5 ? -1 : 1, bp = [pts[at]];
      let bx = pts[at][0], by = pts[at][1];
      for (let k = 1; k <= 8; k++) { bx += dir * (7 + K.rnd(k, 2305 + i) * 5); by += 6 + K.rnd(k, 2306 + b) * 6; bp.push([bx, by]); }
      br.push({ at: at / n, pts: bp });
    }
    ROOTS.push({ pts, br, t0: 5.6 + 1.4 * Math.abs(X - LC[0]) / 520 + K.rnd(i, 2307) * 0.5 });
  }
  CLOUDS = [];
  for (let i = 0; i < 34; i++) CLOUDS.push({ x: K.rnd(i, 2400) * 1500 - 200, y: 60 + Math.pow(K.rnd(i, 2401), 1.4) * 520, r: 160 + K.rnd(i, 2402) * 200, v: 6 + K.rnd(i, 2403) * 10, c: K.rnd(i, 2404) });
}

function setup(k, d) {
  K = k; D = d;
  paintLayers();
  setupPlants();
}

// ------------------------------------------------------------------ camera
function camAt(t) {
  const cam = K.makeCam();
  cam.x = K.keys(t, [[0, 0], [1.0, 0], [4.3, -60], [5.8, LC[0] + 10], [9.6, LC[0] + 50], [10.8, XB - 40], [14.3, XB - 10], [15.4, LC[2] + 10], [18.3, LC[2] + 50], [21.0, 0], [28, -20]]);
  cam.z = K.keys(t, [[0, 0.445], [1.0, 0.445], [4.3, 0.5], [5.8, 1.08], [9.6, 1.18], [10.8, 1.04], [14.3, 1.12], [15.4, 1.2], [18.3, 1.26], [21.0, 0.45], [28, 0.43]]);
  cam.hy = K.keys(t, [[0, 1215], [4.3, 1195], [5.8, 860], [9.6, 700], [10.8, 880], [14.3, 860], [15.4, 990], [18.3, 980], [21.0, 1215], [28, 1225]]);
  return cam;
}

// ------------------------------------------------------------------ frame
function draw(ctx, t) {
  const cam = camAt(t), clr = clearAt(t), rain = rainAt(t);
  const v = { a: 1, b: 0, u: clr };
  // sky, storm clouds, the clearing sun
  K.drawSky(ctx, SKYV, v, { drift: t * 9 + cam.x * 0.03, y: cam.hy + 30 - 1500, h: 1500 });
  const sunX = 170 - cam.x * 0.03, sunY = cam.hy - 250 + 60 * (1 - clr);
  if (clr > 0.01) {
    K.glow(ctx, sunX, sunY, 700, '#ffc98a', 0.2 * clr);
    K.sun(ctx, sunX, sunY, 34, 0.8 * clr, { col: '#fff1cf', halo: '#ffbf7a' });
  }
  stormClouds(ctx, t, cam, 1 - clr);
  veils(ctx, t, cam, rain);
  K.drawLayer(ctx, cam, FAR, v);
  K.haze(ctx, cam.hy - 10, 80, K.mix('#9aa0ac', '#f3d9b4', clr), 0.4);
  K.drawLayer(ctx, cam, MID, v);
  K.haze(ctx, cam.hy + 50 * cam.z, 70, K.mix('#8e949c', '#f0dcb6', clr), 0.28);
  K.drawLayer(ctx, cam, BACK, v);
  field(ctx, cam, t, clr);
  for (const L of LANDS) K.drawLayer(ctx, cam, L, v);
  const [, secBot] = K.proj(cam, 0, GY + SEC - 2, 1);
  if (secBot < K.H) { ctx.fillStyle = K.mix('#1f1915', '#2a211b', clr); ctx.fillRect(0, secBot, K.W, K.H - secBot + 2); }
  land1(ctx, cam, t, clr);
  land2(ctx, cam, t, clr, rain);
  land3(ctx, cam, t, clr, rain);
  // evening light across the lands once the sky clears
  if (clr > 0.01) {
    K.rays(ctx, sunX, sunY, 1700, '#ffe1a8', 0.045 * clr, t, { n: 9, spread: 0.5, dir: Math.PI * 0.08, width: 0.04, seed: 13 });
    K.glow(ctx, sunX + 260, cam.hy + 150, 1100, '#ffcf8a', 0.13 * clr, 'lighter', 0.25);
  }
  splashes(ctx, cam, t);
  rainStreaks(ctx, cam, t, rain);
  K.motes(ctx, t, { n: 36, y0: 500, y1: 1600, col: '#ffe6b8', a: 0.4 * clr, r: [1.2, 3], rise: 9, seed: 77 });
}

function stormClouds(ctx, t, cam, a) {
  if (a <= 0.01) return;
  for (let i = 0; i < CLOUDS.length; i++) {
    const c = CLOUDS[i], span = 1500;
    const x = ((c.x + t * c.v - cam.x * 0.05) % span + span) % span - 210, y = cam.hy - 1180 + c.y;
    K.puff(ctx, x, y, c.r, K.mix('#232832', '#3e4552', c.c), 0.55 * a, i, c.c * 6);
    if (c.c > 0.6) K.puff(ctx, x + 30, y + c.r * 0.35, c.r * 0.7, '#5c6270', 0.25 * a, i + 1, c.c * 3);
  }
}
// distant rain curtains under the clouds
function veils(ctx, t, cam, a) {
  if (a <= 0.01) return;
  ctx.save();
  for (let i = 0; i < 7; i++) {
    const x = ((i * 260 + t * 14 - cam.x * 0.1) % 1820 + 1820) % 1820 - 370, w = 120 + K.rnd(i, 2500) * 160, top = cam.hy - 560, bot = cam.hy + 20;
    const g = ctx.createLinearGradient(0, top, 0, bot);
    g.addColorStop(0, 'rgba(120,128,140,0)'); g.addColorStop(0.3, `rgba(120,128,140,${0.22 * a})`); g.addColorStop(1, `rgba(140,146,156,${0.12 * a})`);
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x + w, top); ctx.lineTo(x + w - 60, bot); ctx.lineTo(x - 60, bot); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}
const lightAt = (clr) => ({ dir: K.lerp(0.3, -1, clr), rim: K.mix('#b9c4d8', '#ffd690', clr), rimA: K.lerp(0.35, 0.6, clr), key: K.mix('#dfe6f2', '#fff0d0', clr), keyA: K.lerp(0.08, 0.2, clr),
  amb: K.mix('#2a3246', '#ffe0b0', clr), ambA: K.lerp(0.3, 0.05, clr) });

// ---------------------------------------------- land 1: soaking, roots, herbage
function land1(ctx, cam, t, clr) {
  const [lx0] = K.proj(cam, -1360, 0, 1), [lx1] = K.proj(cam, -386, 0, 1);
  if (lx1 < -50 || lx0 > K.W + 50) return;
  const z = cam.z, [, gy] = K.proj(cam, 0, GY, 1);
  // the water soaks down: a dark wet front sinking into the section
  const d = 600 * K.ease.inOutSine(K.prog(t, 3.0, 11.0));
  if (d > 2) {
    ctx.save(); ctx.beginPath(); ctx.rect(lx0, gy + 4 * z, lx1 - lx0, (SEC - 10) * z); ctx.clip();
    const g = ctx.createLinearGradient(0, gy, 0, gy + d * z);
    g.addColorStop(0, 'rgba(14,16,30,0.42)'); g.addColorStop(0.8, 'rgba(14,16,30,0.3)'); g.addColorStop(1, 'rgba(14,16,30,0)');
    ctx.fillStyle = g; ctx.fillRect(lx0, gy, lx1 - lx0, d * z);
    // a soft glistening edge where the water reaches
    const eg = ctx.createLinearGradient(0, gy + (d - 40) * z, 0, gy + d * z);
    eg.addColorStop(0, 'rgba(150,190,220,0)'); eg.addColorStop(0.8, `rgba(150,190,220,${0.16 * (1 - K.prog(t, 11, 14))})`); eg.addColorStop(1, 'rgba(150,190,220,0)');
    ctx.fillStyle = eg; ctx.fillRect(lx0, gy + (d - 40) * z, lx1 - lx0, 40 * z);
    // drops sinking into the soil
    K.emit(t, { rate: 26, life: 3.4, t0: 2.6, t1: 13.5, seed: 2600 }, (k, age, u, r) => {
      const X = K.lerp(-1340, -400, r(1)), Y = GY + 6 + age * (70 + 60 * r(2));
      if (Y - GY > d) return;
      const [sx, sy] = K.proj(cam, X + Math.sin(age * 3 + k) * 4, Y, 1), a = 0.55 * Math.sin(Math.PI * u);
      ctx.fillStyle = `rgba(190,225,255,${a})`; ctx.beginPath(); ctx.ellipse(sx, sy, 2.6 * z, 4 * z, 0, 0, K.TAU); ctx.fill();
      K.glow(ctx, sx, sy, 12 * z, '#bfe0ff', a * 0.35);
    });
    ctx.restore();
  }
  // roots grow down into the wet soil
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const R of ROOTS) {
    const f = K.ease.outCubic(K.prog(t, R.t0, R.t0 + 3.6));
    if (f <= 0) continue;
    const n = Math.max(2, Math.floor(f * (R.pts.length - 1)) + 1);
    ctx.strokeStyle = K.rgba('#e6d3a4', 0.6); ctx.lineWidth = 2.6 * z;
    ctx.beginPath(); for (let i = 0; i < n; i++) { const [sx, sy] = K.proj(cam, R.pts[i][0], R.pts[i][1], 1); i ? ctx.lineTo(sx, sy) : ctx.moveTo(sx, sy); } ctx.stroke();
    ctx.lineWidth = 1.5 * z; ctx.strokeStyle = K.rgba('#e6d3a4', 0.45);
    for (const b of R.br) {
      const bf = K.clamp((f - b.at) / (1 - b.at)) ;
      if (bf <= 0) continue;
      const m = Math.max(2, Math.floor(bf * (b.pts.length - 1)) + 1);
      ctx.beginPath(); for (let i = 0; i < m; i++) { const [sx, sy] = K.proj(cam, b.pts[i][0], b.pts[i][1], 1); i ? ctx.lineTo(sx, sy) : ctx.moveTo(sx, sy); } ctx.stroke();
    }
  }
  ctx.restore();
  // herbage and grass, fresh and dry (growing as the water soaks in)
  const GCOL = ['#5f8a3a', '#6e9a40', '#4f7a34', '#83a64a', '#7f9a46', '#c9ad62'];
  const lit = 0.12 + 0.18 * clr, wind = (X) => Math.sin(t * 1.6 + X * 0.012) * 0.06 + Math.sin(t * 0.7 + X * 0.004) * 0.05;
  ctx.save(); ctx.lineCap = 'round';
  for (let c = 0; c < GCOL.length; c++) {
    ctx.strokeStyle = K.mix(K.mix(GCOL[c], '#3a4656', 0.25 * (1 - clr)), '#ffe9b0', lit * 0.3);
    ctx.lineWidth = 3.2 * z;
    ctx.beginPath();
    for (const g of GRASS) {
      if (g.c !== c) continue;
      const gr = K.ease.outCubic(K.prog(t, g.t0, g.t0 + 1.9));
      if (gr <= 0.02) continue;
      const [sx, sy] = K.proj(cam, g.X, g.Y, 1);
      if (sx < -60 || sx > K.W + 60) continue;
      const h = g.h * gr * z, bend = (g.lean + wind(g.X)) * h;
      ctx.moveTo(sx, sy); ctx.quadraticCurveTo(sx + bend * 0.2, sy - h * 0.6, sx + bend, sy - h);
    }
    ctx.stroke();
  }
  // broad-leaved herbs
  const HCOL = ['#4d7a33', '#5f8f3c', '#6f9d45', '#3f6a2e'];
  for (let c = 0; c < HCOL.length; c++) {
    ctx.fillStyle = K.mix(HCOL[c], '#3a4656', 0.25 * (1 - clr));
    ctx.beginPath();
    for (const hb of HERBS) {
      if (hb.c !== c) continue;
      const gr = K.ease.outBack(K.prog(t, hb.t0, hb.t0 + 1.6));
      if (gr <= 0.02) continue;
      const [sx, sy] = K.proj(cam, hb.X, hb.Y, 1);
      if (sx < -80 || sx > K.W + 80) continue;
      for (let l = 0; l < hb.n; l++) {
        const a = -Math.PI / 2 + (l / (hb.n - 1) - 0.5) * 2.2 + wind(hb.X) * 2, L = (26 + (l % 2) * 10) * hb.s * gr * z, wd = L * 0.32;
        const ex = sx + Math.cos(a) * L, ey = sy + Math.sin(a) * L, nx = -Math.sin(a) * wd, ny = Math.cos(a) * wd;
        ctx.moveTo(sx, sy); ctx.quadraticCurveTo((sx + ex) / 2 + nx, (sy + ey) / 2 + ny, ex, ey); ctx.quadraticCurveTo((sx + ex) / 2 - nx, (sy + ey) / 2 - ny, sx, sy);
      }
    }
    ctx.fill();
  }
  // small flowers
  for (const f of FLOWERS) {
    const gr = K.ease.outBack(K.prog(t, f.t0, f.t0 + 1.0));
    if (gr <= 0.02) continue;
    const [sx, sy] = K.proj(cam, f.X, f.Y, 1);
    if (sx < -30 || sx > K.W + 30) continue;
    const tx = sx + wind(f.X) * f.h * z, ty = sy - f.h * z * Math.min(1, gr);
    ctx.strokeStyle = '#5a8236'; ctx.lineWidth = 1.6 * z; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(tx, ty); ctx.stroke();
    ctx.fillStyle = f.c; ctx.beginPath(); ctx.arc(tx, ty, 4.2 * z * gr, 0, K.TAU); ctx.fill();
  }
  ctx.restore();
}

// ---------------------------------------------- land 2: the hollow holds the water; people drink, water, sow
function land2(ctx, cam, t, clr, rain) {
  const [lx0] = K.proj(cam, -380, 0, 1), [lx1] = K.proj(cam, 380, 0, 1);
  if (lx1 < -50 || lx0 > K.W + 50) return;
  const z = cam.z, lev = levelAt(t);
  // water in the section (front of the hollow)
  if (lev > 0.005) {
    const yb = GY + BD, yw = GY + BD - lev * BD;
    const xl = K.lerp(XB - BB, XB - BT, (BD - (yw - GY)) / BD), xr = K.lerp(XB + BB, XB + BT, (BD - (yw - GY)) / BD);
    const P = [[xl, yw], [xr, yw], [XB + BB, yb], [XB - BB, yb]].map(([X, Y]) => K.proj(cam, X, Y, 1));
    const g = ctx.createLinearGradient(0, P[0][1], 0, P[2][1]);
    g.addColorStop(0, K.rgba(K.mix('#3a6a80', '#4c879c', clr), 0.9)); g.addColorStop(1, K.rgba('#1d3d50', 0.95));
    ctx.fillStyle = g; ctx.beginPath(); P.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fill();
    // light in the water
    ctx.save(); ctx.clip();
    for (let k = 0; k < 6; k++) {
      const u = ((t * 0.06 + k / 6) % 1), x = K.lerp(P[3][0], P[2][0], u), y = K.lerp(P[0][1], P[2][1], 0.35 + 0.1 * Math.sin(t + k));
      K.glow(ctx, x, y, 70 * z, '#9fd0e0', 0.08);
    }
    ctx.restore();
    ctx.strokeStyle = K.rgba('#d8ecf2', 0.55); ctx.lineWidth = 2 * z;
    ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]); for (let k = 1; k <= 20; k++) { const u = k / 20; ctx.lineTo(K.lerp(P[0][0], P[1][0], u), P[0][1] + Math.sin(u * 22 + t * 6) * 1.5 * z * (0.3 + rain)); } ctx.stroke();
  }
  // the pool seen from above (appears as the hollow fills)
  const top = K.sstep(0.25, 1.0, lev);
  if (top > 0.01) {
    const [ax, ay] = K.proj(cam, XB - BT + 6, GY - ST + 13, 1), [bx, by] = K.proj(cam, XB + BT - 6, GY + 1, 1);
    ctx.save(); ctx.globalAlpha = top;
    const g = ctx.createLinearGradient(0, ay, 0, by);
    g.addColorStop(0, K.mix('#8995a0', '#d8d2bf', clr)); g.addColorStop(0.35, K.mix('#5f7886', '#8eb0bc', clr)); g.addColorStop(1, K.mix('#3a6276', '#4c879c', clr));
    ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(ax, ay, bx - ax, by - ay, [36 * z, 36 * z, 0, 0]); ctx.fill();
    ctx.clip();
    // sky reflection and ripples from the rain
    ctx.fillStyle = `rgba(255,240,210,${0.18 * clr + 0.06})`; ctx.fillRect(ax, ay + (by - ay) * 0.15, bx - ax, (by - ay) * 0.12);
    K.emit(t, { rate: 22, life: 0.9, t0: 2.5, seed: 2700 }, (k, age, u, r) => {
      if (r(3) > rainAt(t - age) + 0.04) return;
      const x = K.lerp(ax, bx, r(1)), y = K.lerp(ay, by, 0.2 + 0.75 * r(2)), rr = (4 + 26 * u) * z * (0.5 + (y - ay) / (by - ay));
      ctx.strokeStyle = `rgba(230,245,250,${0.6 * (1 - u)})`; ctx.lineWidth = 1.5 * z; ctx.beginPath(); ctx.ellipse(x, y, rr, rr * 0.3, 0, 0, K.TAU); ctx.stroke();
    });
    ctx.restore();
  }
  // the channel to the field behind (water runs along it from 12.4 s)
  channel(ctx, cam, t, clr);
  // people and sheep
  sheepGroup(ctx, cam, t, clr);
  drinker(ctx, cam, t, lightAt(clr));
}
function chanPt(u) { return [K.lerp(XB - BT + 26, -170, u), K.lerp(GY - ST + 14, 204, u), K.lerp(1, FIELD.p, u)]; }
function channel(ctx, cam, t, clr) {
  const pts = [];
  for (let i = 0; i <= 24; i++) { const u = i / 24, [X, Y, p] = chanPt(u); const [sx, sy, zp] = K.proj(cam, X + Math.sin(u * 5) * 18, Y, p); pts.push([sx, sy, zp]); }
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = K.rgba('#3a2d22', 0.75);
  for (let i = 1; i < pts.length; i++) { ctx.lineWidth = 11 * pts[i][2]; ctx.beginPath(); ctx.moveTo(pts[i - 1][0], pts[i - 1][1]); ctx.lineTo(pts[i][0], pts[i][1]); ctx.stroke(); }
  const flow = K.ease.inOutSine(K.prog(t, 12.6, 14.2));
  if (flow > 0) {
    const n = Math.max(1, Math.round(flow * 24));
    ctx.strokeStyle = K.mix('#5f9fb6', '#8cc6d8', clr);
    for (let i = 1; i <= n; i++) { ctx.lineWidth = 6 * pts[i][2]; ctx.beginPath(); ctx.moveTo(pts[i - 1][0], pts[i - 1][1]); ctx.lineTo(pts[i][0], pts[i][1]); ctx.stroke(); }
    for (let k = 0; k < 4; k++) {
      const u = ((t * 0.5 + k / 4) % 1) * (n / 24), j = Math.min(23, Math.floor(u * 24)), f = u * 24 - j;
      const x = K.lerp(pts[j][0], pts[j + 1][0], f), y = K.lerp(pts[j][1], pts[j + 1][1], f);
      K.glow(ctx, x, y, 14 * pts[j][2], '#e8f8ff', 0.5);
    }
  }
  ctx.restore();
}
// the shoots come up in the field once the water reaches it; a man sows along the rows
function field(ctx, cam, t, clr) {
  const p = FIELD.p, [fx] = K.proj(cam, (FIELD.x0 + FIELD.x1) / 2, 0, p);
  if (fx < -400 || fx > K.W + 400) return;
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = K.mix('#5e8c3a', '#6fa044', clr); ctx.lineWidth = 2.4 * cam.z;
  ctx.beginPath();
  for (let r = 0; r < 6; r++) {
    const Y = K.lerp(FIELD.y0 + 5, FIELD.y1 - 4, r / 5);
    for (let i = 0; i < 26; i++) {
      const X = K.lerp(FIELD.x0 + 20, FIELD.x1 - 6, i / 25) + (r % 2) * 5;
      const g = K.ease.outCubic(K.prog(t, 13.6 + (1 - i / 25) * 1.4 + r * 0.12, 15.4 + (1 - i / 25) * 1.4 + r * 0.12));
      if (g <= 0.02) continue;
      const [sx, sy, zp] = K.proj(cam, X, Y - 3, p), h = (10 + 4 * K.rnd(i * 7 + r, 2800)) * g * zp;
      ctx.moveTo(sx - 3 * zp, sy); ctx.quadraticCurveTo(sx - 4 * zp, sy - h * 0.6, sx - 6 * zp, sy - h);
      ctx.moveTo(sx + 2 * zp, sy); ctx.quadraticCurveTo(sx + 3 * zp, sy - h * 0.6, sx + 6 * zp, sy - h * 0.9);
    }
  }
  ctx.stroke();
  ctx.restore();
  // the sower, small in the distance: walks in, then goes slowly along the row casting seed with his near hand
  if (t < 11.6) return;
  const inU = K.ease.inOutSine(K.prog(t, 11.7, 13.4)), X = K.lerp(-640, -340, inU) + 9 * Math.max(0, t - 13.4);
  const [sx, sy, zp] = K.proj(cam, X, 192, p), sowing = K.sstep(13.2, 13.8, t);
  const pose = K.walkPose((X + 640) / (MH * 0.62), { stride: K.lerp(0.62, 0.3, sowing), lean: K.lerp(0.05, 0.22, sowing), swing: K.lerp(0.32, 0.12, sowing) });
  if (sowing > 0) { const sw = Math.sin(t * 2.6); pose.hands = [pose.hands[0], [K.lerp(pose.hands[1][0], 0.2 + 0.08 * sw, sowing), K.lerp(pose.hands[1][1], -0.45 - 0.1 * sw, sowing)]]; }
  K.figure(ctx, sx, sy, MH * 0.62 * zp, 1, pose, LK.farm, { ...lightAt(clr), rimA: 0.4 }, { shadowA: 0.25 });
}
// sheep drinking at the left rim, their shepherd behind them
function sheepGroup(ctx, cam, t, clr) {
  if (t < 10.4) return;
  const L = lightAt(clr), come = K.ease.inOutSine(K.prog(t, 10.5, 12.3)), off = (1 - come) * 330;
  const HX = -330 - off;
  const [hx, hy, hz] = K.proj(cam, HX, GY - 44, 1);
  const pose = come < 1 ? K.walkPose((330 - off) / MH, { staff: true, lean: 0.04 }) : K.standPose({ hands: [[-0.02, -0.5], [0.15, -0.53]] });
  K.figure(ctx, hx, hy, MH * hz, 1, pose, LK.shep, L, { shadowA: 0.3 });
  const SH = [[-178, GY - 52, 0.9], [-205, GY - 28, 1.0], [-168, GY - 12, 1.05]];
  SH.forEach(([X, Y, s], i) => {
    const lag = K.ease.inOutSine(K.prog(t, 10.5 + i * 0.12, 12.1 + i * 0.12)), o = (1 - lag) * (360 + i * 40);
    const [x, y, zz] = K.proj(cam, X - o, Y, 1);
    const drink = K.sstep(0.9, 1, lag), bob = drink * (0.5 + 0.5 * Math.sin(t * 3.1 + i * 2));
    sheep(ctx, x, y, zz * s, 1, t, i, clr, drink, bob, lag < 1 ? (360 - o) / 40 : 0);
  });
}

function sheep(ctx, x, y, s, facing, t, i, clr, drink, bob, walk) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * facing, s);
  const wool = K.mix('#cfc8bb', '#efe6d4', clr), woolD = K.mix('#9a948a', '#c9bda6', clr), dark = '#3a302a';
  K.glow(ctx, 0, 0, 46, '#000000', 0.35, 'source-over', 0.12);
  // legs
  ctx.strokeStyle = dark; ctx.lineWidth = 5; ctx.lineCap = 'round';
  const lg = (lx, ph) => { const sw = walk ? Math.sin(walk * 3 + ph) * 6 : 0; ctx.beginPath(); ctx.moveTo(lx, -26); ctx.lineTo(lx + sw, -2); ctx.stroke(); };
  lg(-22, 0); lg(-12, 2); lg(16, 1); lg(26, 3);
  // body (woolly)
  ctx.fillStyle = woolD; ctx.beginPath(); ctx.ellipse(0, -40, 40, 22, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = wool;
  for (let k = 0; k < 9; k++) { const a = (k / 9) * K.TAU; ctx.beginPath(); ctx.arc(Math.cos(a) * 26, -44 + Math.sin(a) * 12, 12, 0, K.TAU); ctx.fill(); }
  ctx.beginPath(); ctx.ellipse(0, -44, 34, 18, 0, 0, K.TAU); ctx.fill();
  // head: lowered to the water while drinking
  const ang = K.lerp(-0.25, 0.95, drink) + 0.12 * bob;
  ctx.save(); ctx.translate(32, -46); ctx.rotate(ang);
  ctx.fillStyle = dark; ctx.beginPath(); ctx.ellipse(16, 0, 16, 9, 0.1, 0, K.TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(4, -8, 7, 3.5, -0.6, 0, K.TAU); ctx.fill();
  ctx.restore();
  ctx.restore();
}
// a man kneels at the right rim and drinks with his cupped hand
function drinker(ctx, cam, t, L) {
  if (t < 10.4) return;
  const XK = XB + BT + 40, walkU = K.ease.inOutSine(K.prog(t, 10.5, 11.9)), X = XK + (1 - walkU) * 420;
  if (t < 12.15) {
    const [x, y, zz] = K.proj(cam, X, GY - 20, 1);
    const pose = walkU < 1 ? K.walkPose((420 * walkU) / MH, { lean: 0.05 }) : K.standPose({ lean: 0.04 });
    K.figure(ctx, x, y, MH * zz, -1, pose, LK.drink, L, { shadowA: 0.3, alpha: 1 - K.prog(t, 11.95, 12.15) });
    if (t < 11.95) return;
  }
  const [x, y, zz] = K.proj(cam, XK, GY - 20, 1);
  const P = 1.7, q = t < 12.4 ? -1 : ((t - 12.4) / P) % 1;
  // cycle: reach down to the water (0..0.35), bring it up to the mouth (0.35..0.7), rest (0.7..1)
  const down = q < 0 ? 0 : q < 0.35 ? K.ease.inOutSine(q / 0.35) : q < 0.7 ? 1 - K.ease.inOutSine((q - 0.35) / 0.35) : 0;
  const up = q < 0 ? 0 : q < 0.35 ? 0 : q < 0.7 ? K.ease.inOutSine((q - 0.35) / 0.35) : 1 - K.ease.inOutSine((q - 0.7) / 0.3);
  const lean = 0.18 + 0.5 * down - 0.05 * up;
  const reach = [0.36, 0.02], mouth = [0.1, -0.78], rest = [0.15, -0.22];
  let hand = [K.lerp(rest[0], reach[0], down), K.lerp(rest[1], reach[1], down)];
  if (up > 0) hand = [K.lerp(K.lerp(rest[0], reach[0], down), mouth[0], up), K.lerp(K.lerp(rest[1], reach[1], down), mouth[1], up)];
  const pose = K.kneelPose({ lean, hands: [[0.16, -0.2], hand], headTilt: 0.12 * down });
  K.figure(ctx, x, y, MH * zz, -1, pose, LK.drink, L, { shadowA: 0.3, alpha: K.prog(t, 11.95, 12.15) });
  // drops falling from his hand as he raises it
  if (up > 0.05 && up < 0.95) {
    const hx = x - (hand[0] * MH * zz), hy = y + hand[1] * MH * zz;
    for (let k = 0; k < 3; k++) { const f = ((t * 2.2 + k / 3) % 1); ctx.fillStyle = `rgba(200,235,250,${0.7 * (1 - f)})`; ctx.beginPath(); ctx.arc(hx + 4, hy + f * 60 * zz, 2.2 * zz, 0, K.TAU); ctx.fill(); }
  }
}

// ---------------------------------------------- land 3: the rain runs off the smooth pan, nothing stays, nothing grows
function land3(ctx, cam, t, clr, rain) {
  const [lx0] = K.proj(cam, 386, 0, 1), [lx1] = K.proj(cam, 1360, 0, 1);
  if (lx1 < -50 || lx0 > K.W + 50) return;
  const z = cam.z, w = wet3At(t), [, ty] = K.proj(cam, 0, GY - ST, 1), [, gy] = K.proj(cam, 0, GY, 1);
  if (w > 0.01) {
    ctx.save(); ctx.beginPath(); ctx.rect(lx0, ty, lx1 - lx0, gy - ty + 2); ctx.clip();
    ctx.fillStyle = `rgba(150,170,190,${0.22 * w})`; ctx.fillRect(lx0, ty, lx1 - lx0, gy - ty);
    // the water slides off: bright streaks running across the pan and over its edge
    ctx.lineCap = 'round';
    for (let i = 0; i < 120; i++) {
      const Y = GY - ST + 6 + K.rnd(i, 2900) * (ST - 6), sp = 300 + K.rnd(i, 2901) * 260, len = 70 + K.rnd(i, 2902) * 140;
      const X = 386 + (((K.rnd(i, 2903) * 1000 + t * sp) % 1000) + 1000) % 1000;
      const [sx, sy] = K.proj(cam, X, Y, 1), a = w * (0.35 + 0.45 * K.rnd(i, 2904));
      const g = ctx.createLinearGradient(sx - len * z, 0, sx, 0); g.addColorStop(0, 'rgba(235,245,250,0)'); g.addColorStop(1, `rgba(240,248,252,${a})`);
      ctx.strokeStyle = g; ctx.lineWidth = (2 + 1.6 * K.rnd(i, 2905)) * z; ctx.beginPath(); ctx.moveTo(sx - len * z, sy); ctx.quadraticCurveTo(sx - len * z * 0.5, sy + 2 * z * Math.sin(t * 3 + i), sx, sy); ctx.stroke();
    }
    ctx.restore();
    // the water spills over the front edge in thin runnels and is gone: nothing soaks in, nothing is held
    ctx.save(); ctx.beginPath(); ctx.rect(lx0, gy - 2, lx1 - lx0, 400 * z); ctx.clip();
    const g = ctx.createLinearGradient(0, gy, 0, gy + 40 * z); g.addColorStop(0, `rgba(210,228,240,${0.4 * w})`); g.addColorStop(1, 'rgba(210,228,240,0)');
    ctx.fillStyle = g; ctx.fillRect(lx0, gy, lx1 - lx0, 40 * z);
    ctx.lineCap = 'round';
    for (let i = 0; i < 26; i++) {
      const X = 400 + K.rnd(i, 2910) * 950, [sx] = K.proj(cam, X, 0, 1), L = (60 + K.rnd(i, 2911) * 120) * z;
      const ph = ((t * (0.9 + 0.5 * K.rnd(i, 2912)) + K.rnd(i, 2913)) % 1), a = w * 0.5;
      const lg = ctx.createLinearGradient(0, gy, 0, gy + L);
      lg.addColorStop(0, `rgba(225,238,248,${a})`); lg.addColorStop(1, 'rgba(225,238,248,0)');
      ctx.strokeStyle = lg; ctx.lineWidth = 2.2 * z; ctx.beginPath(); ctx.moveTo(sx, gy); ctx.lineTo(sx + 2 * z, gy + L); ctx.stroke();
      ctx.fillStyle = `rgba(230,242,250,${a * (1 - ph)})`; ctx.beginPath(); ctx.arc(sx + 2 * z, gy + L * 0.3 + ph * 260 * z, 2.6 * z, 0, K.TAU); ctx.fill();
    }
    ctx.restore();
  }
  // dry glare once the sun is out: the pan stays bare
  if (clr > 0.01) { ctx.fillStyle = `rgba(255,236,200,${0.1 * clr})`; ctx.fillRect(lx0, ty, lx1 - lx0, gy - ty); }
}

// ---------------------------------------------- rain
function splashes(ctx, cam, t) {
  const z = cam.z;
  ctx.save(); ctx.lineCap = 'round';
  K.emit(t, { rate: 240, life: 0.32, t0: 2.0, t1: 18.4, seed: 3000 }, (k, age, u, r) => {
    if (r(1) > rainAt(t - age)) return;
    const X = K.lerp(-1360, 1360, r(2)), Y = GY - ST + 4 + r(3) * (ST - 4);
    if (X > XB - BT && X < XB + BT && levelAt(t) > 0.3) return;            // the pool shows ripples instead
    if (X > -1360 && X < -380 && K.prog(t, 7, 9) > r(4)) return;           // fewer on the grown grass
    const [sx, sy] = K.proj(cam, X, Y, 1);
    if (sx < -20 || sx > K.W + 20) return;
    const pan = X > 380, rr = (2 + 9 * u) * z, a = 0.55 * (1 - u);
    ctx.strokeStyle = `rgba(225,235,245,${a})`; ctx.lineWidth = 1.4 * z;
    ctx.beginPath(); ctx.ellipse(sx, sy, rr, rr * 0.3, 0, 0, K.TAU); ctx.stroke();
    // droplets thrown up (higher on the hard pan: the water bounces off)
    const hgt = (pan ? 34 : 14) * z, vy = 4 * u * (1 - u) * hgt;
    ctx.fillStyle = `rgba(230,240,250,${a})`;
    ctx.beginPath(); ctx.arc(sx - 6 * z * u, sy - vy, 1.6 * z, 0, K.TAU); ctx.arc(sx + 7 * z * u, sy - vy * 0.8, 1.4 * z, 0, K.TAU); ctx.fill();
  });
  ctx.restore();
}
function rainStreaks(ctx, cam, t, a) {
  if (a <= 0.01) return;
  const [, gy] = K.proj(cam, 0, GY, 1);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, K.W, gy); ctx.clip(); ctx.lineCap = 'round';
  const layers = [[0.3, 300, 0.2, 1.1, 1300, 26], [0.7, 220, 0.28, 1.6, 1700, 44], [1.25, 110, 0.36, 2.4, 2300, 70]];
  layers.forEach(([p, n, al, lw, sp, len], li) => {
    const zp = 1 + (cam.z - 1) * p * 0.3, span = K.W + 300, hspan = K.H + 300;
    ctx.strokeStyle = `rgba(215,225,238,${al * a})`; ctx.lineWidth = lw;
    ctx.beginPath();
    for (let i = 0; i < n * Math.min(1, a + 0.2); i++) {
      const x0 = K.rnd(i, 3100 + li) * span - cam.x * p * 0.5, y = ((K.rnd(i, 3110 + li) * hspan + t * sp * (0.85 + 0.3 * K.rnd(i, 3120 + li))) % hspan) - 150;
      const x = ((x0 + y * 0.12) % span + span) % span - 150, L = len * zp;
      ctx.moveTo(x, y); ctx.lineTo(x - L * 0.12, y - L);
    }
    ctx.stroke();
  });
  ctx.restore();
}

// ------------------------------------------------------------------ labels
function labelAt(key, t) {
  const cam = camAt(t);
  if (key === 'naqiyya') { const [x, y] = K.proj(cam, LC[0] + 40, GY - ST - 150, 1); return [x, y]; }
  if (key === 'ajadib' || key === 'nas') { const [x, y] = K.proj(cam, XB, -70, 1); return [x, y]; }
  if (key === 'qiaan') { const [x, y] = K.proj(cam, LC[2] + 60, GY - ST - 110, 1); return [x, y]; }
  return null;
}

// ------------------------------------------------------------------ time map (pipeline/vo_retime.py)
// The voice-over needs more time on some lines: the shots play slower between those caption starts.
// Pairs [new time, old time]; the shots keep their old times, the captions and sounds (scene json) use the new ones.
const __TW = [[0.000, 0.000], [1.050, 1.050], [8.182, 5.300], [13.482, 10.600], [16.156, 12.700], [31.456, 28.000]];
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
  labelStyle: 'plain', labelHalo: 0.85,
  hookRegion: { top: 250, bottom: 900 }, hookBias: 0.05,
  endRegion: { top: 230, bottom: 1190 }, endBias: 0.2,
  scrim: 0.38, vignette: 0.45, grain: 0.05,
};
