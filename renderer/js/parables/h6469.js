// h6469 «بينما رجل يمشي بطريق وجد غصن شوك على الطريق فأخره، فشكر الله له فغفر له» : a STORY EPISODE (painted landscape).
// A short film of the hadith, shot by shot, in the hadith's order (the explanation: the thorny branch lay on the road
// «يؤذي المسلمين», harming the people; he moved it away from the path «فأخَّره وعزله عن الطريق»):
//   S1 wide      morning in a Hijaz valley; a road runs past an acacia; a thorny branch lies across it; a man with a basket
//                comes along the road (cover + title).
//   S2 medium    the basket man steps over the branch; the thorns catch the hem of his robe; he turns, unhooks it, goes on.
//   S3 wide-med  a driver leads a laden camel; the camel stops dead at the thorns; the rope pulls tight; he leads it round
//                through the rough ground beside the road.
//   S4 tracking  OUR MAN (blue robe, white turban, sand cloak) walks the road   -> «بينما رجل يمشي بطريق»
//   S5 close     his feet stop at the branch; the camera tilts up: he looks at it, looks back up the road, looks down
//                                                                              -> «وجد غصن شوك على الطريق»
//   S6 medium    he kneels, wraps his hand in his cloak, takes the stem, drags the branch off the road and lays it by the
//                rocks of the roadside; he brushes his hands                    -> «فأخره»
//   S7 wide      the road is clear; travellers pass freely; he walks on; the camera cranes up -> «فشكر الله له فغفر له»
//                (text only: nothing in the picture stands for Allah; the light stays the same morning light), then
//                the hadith page, the source and the brand over the calm road.
// People: faceless adult men only. No injury: the thorns only catch a hem and stop a camel. Text: none here (the core
// draws the title, the four verbatim labels cut from the hadith, the page, the source and the brand).
const MH = 380, GY = 330;                      // man height and the road's centre line (world px at zoom 1)
let K, D, SKY, FAR, MID, NEAR, FG, TREE, BUF, BUFX, CAMC, CAMX;
const ANCH = {};                               // label anchors computed by the shot being drawn
const LIGHT = { dir: -1, rim: '#ffd9a2', rimA: 0.62, key: '#fff0d2', keyA: 0.2, amb: '#ffe8c4', ambA: 0.05, shadow: '#2a1a24' };
const LK = {
  hero: { skin: '#c49a74', beard: '#33241a', robe: '#2f5f88', robe2: '#e0cfa6', cloak: true, wrap: '#f6f1e6', wrapStyle: 'turban', trousers: '#283846' },
  basket: { skin: '#b98a64', beard: '#857a70', robe: '#b46f3c', wrap: '#eadbbd', wrapStyle: 'cap', rolled: true, trousers: '#6a4a30' },
  driver: { skin: '#a87a56', beard: '#1e1612', robe: '#6c4838', wrap: '#e2d6c2', wrapStyle: 'ghutra', trousers: '#3e2a20' },
  trav1: { skin: '#c29672', beard: '#4a3a2c', robe: '#8d9c78', wrap: '#efe7d6', wrapStyle: 'turban', staff: '#6e4b2e' },
  trav2: { skin: '#b48460', beard: '#2c2018', robe: '#d3c4a2', robe2: '#7a5a3e', cloak: true, wrap: '#c9b48e', wrapStyle: 'ghutra', bundle: '#8c6b49' },
};

// ------------------------------------------------------------------ the branch (procedural, pseudo-3D)
// geometry in world px: a = along the stem from the cut end (0) to the tip (BL), d = sideways on the ground (+ = towards the
// camera), h = height above the ground. Drawn each frame between two world points (base, tip), so it can be lifted/dragged.
const BL = 400;
const BR = { segs: [], thorns: [], leaves: [], flowers: [] };
function buildBranch() {
  const R = (i, k) => K.rnd(i, 900 + k);
  const stem = [];
  for (let i = 0; i <= 16; i++) { const a = (i / 16) * BL; stem.push([a, 6 * Math.sin(i * 0.9) + (R(i, 1) - 0.5) * 8, 16 + 8 * Math.sin(i * 0.7) * (1 - i / 16)]); }
  BR.segs.push({ pts: stem, w0: 13, w1: 3, col: '#4a3528', depth: 0, main: true });
  const sub = (pts0, n, i0, lenR, spread, wid, lvl) => {
    for (let j = 0; j < n; j++) {
      const id = i0 + j * 13 + lvl * 101, u = 0.1 + 0.85 * ((j + 0.3 + R(id, 2) * 0.5) / n);
      const k = Math.min(pts0.length - 2, Math.floor(u * (pts0.length - 1))), p = pts0[k], q = pts0[k + 1];
      const da = q[0] - p[0], dd = q[1] - p[1], ang0 = Math.atan2(dd, da);
      const side = j % 2 ? 1 : -1, ang = ang0 + side * (0.45 + R(id, 3) * 0.6), L = lenR * (0.6 + 0.6 * R(id, 4)) * (1 - u * 0.45);
      const rise = (R(id, 5) - 0.25) * L * 0.55;
      const pts = [];
      for (let m = 0; m <= 6; m++) { const v = m / 6, bend = Math.sin(v * 2.2) * side * 0.25; pts.push([p[0] + Math.cos(ang + bend) * L * v, p[1] + Math.sin(ang + bend) * L * v * 1.6, p[2] + rise * v + 4 * Math.sin(v * 3)]); }
      BR.segs.push({ pts, w0: wid * (1 - u * 0.4), w1: 1.3, col: lvl ? '#5e4636' : '#513c2e', depth: pts[6][1] });
      if (lvl < 1) sub(pts, 3, id, L * 0.5, spread, wid * 0.5, lvl + 1);
      // leaf clusters along the twig and at its end, a few yellow flower puffs
      for (const m of [3, 6]) if (m === 6 || R(id, 6 + m) > 0.5) BR.leaves.push([pts[m][0], pts[m][1], pts[m][2], 4 + R(id, 7 + m) * 3, id * 7 + m]);
      if (R(id, 9) > 0.78) BR.flowers.push([pts[6][0] + 4, pts[6][1], pts[6][2] + 5, id]);
    }
  };
  sub(stem, 11, 0, 150, 1, 5.5, 0);
  // paired thorns all along every segment (white spines with a dark base)
  for (const s of BR.segs) {
    let acc = 0;
    for (let i = 1; i < s.pts.length; i++) {
      const p = s.pts[i - 1], q = s.pts[i], L = Math.hypot(q[0] - p[0], q[1] - p[1] * 0.6, q[2] - p[2]);
      acc += L;
      const n = Math.floor(acc / (s.main ? 26 : 15)); acc -= n * (s.main ? 26 : 15);
      for (let k = 0; k < n; k++) {
        const id = BR.thorns.length, u = Math.min(0.95, (k + 0.2 + 0.6 * K.rnd(id, 953)) / Math.max(1, n));
        const len = (s.main ? 7 : 8) + K.rnd(id, 950) * 5;
        BR.thorns.push([s, i, u, len, 1, id], [s, i, u, len * (0.8 + 0.3 * K.rnd(id, 951)), -1, id]);
      }
    }
  }
  BR.segs.sort((a, b) => a.depth - b.depth);
}
// st: {b:[X,Y,h], tp:[X,Y,h]} world base/tip (h = height above ground); z = cam zoom; alpha
function drawBranch(ctx, cam, st, a = 1) {
  const [bx, by, z] = K.proj(cam, st.b[0], st.b[1] - st.b[2], 1), [tx, ty] = K.proj(cam, st.tp[0], st.tp[1] - st.tp[2], 1);
  if (Math.max(bx, tx) < -300 || Math.min(bx, tx) > K.W + 300) return;
  const ax = (tx - bx) / BL, ay = (ty - by) / BL;   // screen per along-unit
  const P = (p) => [bx + ax * p[0] + p[1] * 0.3 * z, by + ay * p[0] + p[1] * 0.55 * z - p[2] * z];
  ctx.save(); ctx.globalAlpha = a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  // contact shadow on the ground (only the part that lies on it)
  const gb = K.proj(cam, st.b[0], st.b[1], 1), gt = K.proj(cam, st.tp[0], st.tp[1], 1);
  for (let i = 0; i <= 6; i++) {
    const u = i / 6, lift = K.lerp(st.b[2], st.tp[2], u);
    const sa = 0.34 * Math.max(0, 1 - lift / 160);
    if (sa > 0.01) ctx.drawImage(K.glowSprite('#1a1008'), K.lerp(gb[0], gt[0], u) - 70 * z + 26 * z, K.lerp(gb[1], gt[1], u) - 14 * z, 140 * z, 34 * z);
  }
  // stems and twigs
  for (const s of BR.segs) {
    const pts = (s.sp = s.pts.map(P));
    for (let i = 1; i < pts.length; i++) {
      const u = i / (pts.length - 1), w = Math.max(0.9, K.lerp(s.w0, s.w1, u) * z);
      ctx.strokeStyle = s.depth < -8 ? K.shade(s.col, -0.18) : s.col; ctx.lineWidth = w;
      ctx.beginPath(); ctx.moveTo(pts[i - 1][0], pts[i - 1][1]); ctx.lineTo(pts[i][0], pts[i][1]); ctx.stroke();
    }
    // bark highlight on the lit (left/top) side
    if (s.w0 > 4) {
      ctx.strokeStyle = 'rgba(255,226,180,0.35)'; ctx.lineWidth = Math.max(0.6, s.w0 * 0.25 * z);
      ctx.beginPath(); pts.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1] - s.w0 * 0.25 * z) : ctx.moveTo(q[0], q[1] - s.w0 * 0.25 * z))); ctx.stroke();
    }
  }
  // the cut end of the stem (pale wood)
  const c0 = P(BR.segs.find((s) => s.main).pts[0]);
  ctx.fillStyle = '#d9c29a'; ctx.beginPath(); ctx.ellipse(c0[0], c0[1], 5 * z, 6 * z, 0.4, 0, K.TAU); ctx.fill();
  // thorns: slender pale spines in pairs, angled towards the twig's tip
  ctx.lineWidth = Math.max(0.7, 1.2 * z); ctx.strokeStyle = 'rgba(232,220,196,0.85)';
  ctx.beginPath();
  for (const [s, i, u, len, sg, id] of BR.thorns) {
    const a = s.sp[i - 1], b = s.sp[i], q = [K.lerp(a[0], b[0], u), K.lerp(a[1], b[1], u)];
    const ang = Math.atan2(b[1] - a[1], b[0] - a[0]) + sg * (1.0 + 0.3 * K.rnd(id, 952));
    ctx.moveTo(q[0], q[1]); ctx.lineTo(q[0] + Math.cos(ang) * len * z, q[1] + Math.sin(ang) * len * z);
  }
  ctx.stroke();
  // leaf clusters (tiny feathery leaves) and yellow puffs
  for (const [la, ld, lh, r, id] of BR.leaves) {
    const q = P([la, ld, lh]);
    for (let k = 0; k < 7; k++) {
      const an = K.rnd(id, 960 + k) * K.TAU, rr = r * z * (0.5 + 0.8 * K.rnd(id, 970 + k));
      ctx.fillStyle = k % 3 === 0 ? '#8a8f4c' : k % 3 === 1 ? '#69713c' : '#a8995a';
      ctx.beginPath(); ctx.ellipse(q[0] + Math.cos(an) * rr, q[1] + Math.sin(an) * rr * 0.7, 4.2 * z, 1.9 * z, an, 0, K.TAU); ctx.fill();
    }
  }
  for (const [fa, fd, fh, id] of BR.flowers) { const q = P([fa, fd, fh]); ctx.fillStyle = '#f0c444'; ctx.beginPath(); ctx.arc(q[0], q[1], 3.6 * z, 0, K.TAU); ctx.fill(); }
  ctx.restore();
}
// a point on the branch (for the hem caught on a thorn)
function branchPoint(cam, st, p) {
  const [bx, by, z] = K.proj(cam, st.b[0], st.b[1] - st.b[2], 1), [tx, ty] = K.proj(cam, st.tp[0], st.tp[1] - st.tp[2], 1);
  return [bx + ((tx - bx) / BL) * p[0] + p[1] * 0.3 * z, by + ((ty - by) / BL) * p[0] + p[1] * 0.55 * z - p[2] * z];
}

// where the branch is at time t: across the road, then (S6) lifted by its cut end, dragged off the road and laid down
const B0 = { b: [120, GY + 42, 26], tp: [-170, GY - 36, 10] };
const LBR = Math.hypot(B0.b[0] - B0.tp[0], (B0.b[1] - B0.tp[1]) * 2.4);
function branchAt(t) {
  if (t < GRAB) return B0;
  const base = heroHandBase(t);
  // the tip follows the cut end at a fixed length on the ground (dragged): integrate from the grab
  let T = [B0.tp[0], B0.tp[1]];
  const n = Math.ceil((Math.min(t, 40.2) - GRAB) * 40);
  for (let i = 1; i <= n; i++) {
    const tt = GRAB + (i / n) * (Math.min(t, 40.2) - GRAB), bb = heroHandBase(tt);
    const dx = T[0] - bb[0], dy = (T[1] - bb[1]) * 2.4, dist = Math.hypot(dx, dy);
    if (dist > LBR) { T = [bb[0] + (dx / dist) * LBR, bb[1] + ((dy / dist) * LBR) / 2.4]; }
  }
  return { b: base, tp: [T[0], T[1], 8] };
}

// ------------------------------------------------------------------ painting (init)
function paint() {
  SKY = [K.paintSky({ w: 2160, h: 1500, seed: 11, paint: 1, dabs: 1.0,
    stops: [[0, '#3f6fab'], [0.3, '#6e98c8'], [0.58, '#a9c0d6'], [0.8, '#e9d6b4'], [1, '#f4dcb2']],
    clouds: { y0: 0.1, y1: 0.62, cover: 0.45, col: '#93a9c8', lit: '#fff0d4', litBottom: 0.75, sx: 620, sy: 80 } })];
  const far = K.paintRidge({ w: 2400, h: 560, seed: 61, top: 250, amp: 150, cells: 7, oct: 5, stops: [[0, '#a9a8c4'], [0.35, '#9a98b8'], [1, '#8c8aa8']], paint: 0.8, rim: { col: '#ffe6cc', a: 0.42, w: 2 } });
  FAR = { variants: [far.c], p: 0.12, x0: -1200, y0: -340, tile: true };
  const mid = K.paintRidge({ w: 2400, h: 620, seed: 73, top: 130, amp: 62, cells: 6, oct: 4, stops: [[0, '#d2a97a'], [0.3, '#bc9064'], [1, '#966a4a']], paint: 1, rim: { col: '#ffe9c2', a: 0.45, w: 2 }, decoTop: (x, ry) => midDeco(x, ry) });
  MID = { variants: [mid.c], p: 0.4, x0: -1200, y0: -120, tile: true };
  const near = K.paintRidge({ w: 2400, h: 1300, seed: 85, top: 60, amp: 10, cells: 6, stops: [[0, '#e3c28c'], [0.08, '#d6b17c'], [0.4, '#b98f60'], [1, '#86634a']], paint: 1, dabs: 1.1, rim: { col: '#fff0cc', a: 0.5, w: 2.5 }, deco: (x, ry) => roadDeco(x, ry) });
  NEAR = { variants: [near.c], p: 1, x0: -1200, y0: GY - 250, tile: true };
  const fg = paintFG();
  FG = { variants: [fg], p: 1.45, x0: -1200, y0: GY + 460, tile: true };
  TREE = paintAcacia();
}
function acaciaSmall(x, bx, by, h, col) {
  x.strokeStyle = K.shade(col, -0.25); x.lineWidth = Math.max(1.5, h * 0.06); x.lineCap = 'round';
  x.beginPath(); x.moveTo(bx, by); x.quadraticCurveTo(bx + h * 0.1, by - h * 0.5, bx - h * 0.05, by - h * 0.8); x.stroke();
  x.beginPath(); x.moveTo(bx + h * 0.04, by - h * 0.45); x.quadraticCurveTo(bx + h * 0.3, by - h * 0.7, bx + h * 0.35, by - h * 0.85); x.stroke();
  x.fillStyle = col;
  for (let k = 0; k < 9; k++) { const u = k / 8; x.beginPath(); x.ellipse(bx + (u - 0.45) * h * 1.3, by - h * (0.88 + 0.06 * Math.sin(u * 6)), h * 0.24, h * 0.09, 0, 0, K.TAU); x.fill(); }
}
function midDeco(x, ry) {
  for (let i = 0; i < 26; i++) {
    const px = K.rnd(i, 300) * 2400, h = 26 + K.rnd(i, 301) * 34, col = K.shade('#7f7a48', (K.rnd(i, 302) - 0.5) * 0.2);
    for (const ox of [0, 2400, -2400]) acaciaSmall(x, px + ox, ry(px) + 10 + K.rnd(i, 303) * 40, h, col);
  }
  for (let i = 0; i < 60; i++) {
    const px = K.rnd(i, 310) * 2400, py = ry(px) + 20 + K.rnd(i, 311) * 200, r = 4 + K.rnd(i, 312) * 10;
    x.fillStyle = K.shade('#8a6448', (K.rnd(i, 313) - 0.5) * 0.3); x.beginPath(); x.ellipse(px, py, r * 1.5, r, 0, Math.PI, 0); x.fill();
  }
}
// the near ground: the road (worn lighter band at canvas y 205..295 = world GY-45..GY+45), stones, tufts, roadside rocks
function roadDeco(x, ry) {
  const y0 = 205, y1 = 295;
  const g = x.createLinearGradient(0, y0 - 26, 0, y1 + 26);
  g.addColorStop(0, 'rgba(244,222,178,0)'); g.addColorStop(0.2, 'rgba(244,222,178,0.9)'); g.addColorStop(0.8, 'rgba(238,212,164,0.9)'); g.addColorStop(1, 'rgba(238,212,164,0)');
  x.fillStyle = g; x.fillRect(0, y0 - 26, 2400, y1 - y0 + 52);
  for (let i = 0; i < 700; i++) {
    const cx = K.rnd(i, 400) * 2400, cy = y0 - 5 + K.rnd(i, 401) * (y1 - y0 + 10);
    K.dab(x, cx, cy, 40 + K.rnd(i, 402) * 150, 2 + K.rnd(i, 403) * 5, (K.rnd(i, 404) - 0.5) * 0.03, K.shade('#efd6a8', (K.rnd(i, 405) - 0.5) * 0.12), 0.35, i);
  }
  // worn tracks along the road and old hoof/foot prints
  x.strokeStyle = 'rgba(150,112,72,0.16)'; x.lineWidth = 3;
  for (const ty of [232, 266]) { x.beginPath(); for (let xx = 0; xx <= 2400; xx += 20) x.lineTo(xx, ty + 3 * Math.sin(xx / 170)); x.stroke(); }
  for (let i = 0; i < 160; i++) { const cx = K.rnd(i, 420) * 2400, cy = 225 + K.rnd(i, 421) * 50; x.fillStyle = 'rgba(140,100,64,0.16)'; x.beginPath(); x.ellipse(cx, cy, 7, 2.5, 0, 0, K.TAU); x.fill(); }
  // edge stones
  for (let i = 0; i < 260; i++) {
    const side = i % 2, cx = K.rnd(i, 430) * 2400, cy = side ? y1 + 6 + K.rnd(i, 431) * 22 : y0 - 6 - K.rnd(i, 431) * 18, r = 3 + K.rnd(i, 432) * 6 * (side ? 1.3 : 0.8);
    stone(x, cx, cy, r, i);
  }
  // scattered stones and dry tufts off the road
  for (let i = 0; i < 220; i++) {
    const cx = K.rnd(i, 440) * 2400, cy = 70 + Math.pow(K.rnd(i, 441), 0.8) * 1200, r = 3 + K.rnd(i, 442) * 9 * (0.6 + cy / 700);
    if (cy > y0 - 30 && cy < y1 + 30) continue;
    stone(x, cx, cy, r, i + 500);
  }
  x.lineCap = 'round';
  for (let i = 0; i < 150; i++) {
    const cx = K.rnd(i, 450) * 2400, cy = 70 + K.rnd(i, 451) * 1100, s = 0.6 + cy / 600;
    if (cy > y0 - 34 && cy < y1 + 34) continue;
    tuft(x, cx, cy, s, i);
  }
  // the roadside rocks where the branch will be laid (world X 360..620 -> canvas 1560..1820, world GY+150..GY+200)
  for (const [cx, cy, r] of [[1600, 440, 34], [1660, 468, 46], [1745, 452, 30], [1820, 476, 40], [1540, 462, 22]]) stone(x, cx, cy, r, cx);
  for (const [cx, cy] of [[1580, 430], [1700, 432], [1790, 440]]) tuft(x, cx, cy, 1.4, cx);
}
function stone(x, cx, cy, r, i) {
  x.fillStyle = 'rgba(60,40,26,0.25)'; x.beginPath(); x.ellipse(cx + r * 0.3, cy + r * 0.35, r * 1.7, r * 0.55, 0, 0, K.TAU); x.fill();
  x.fillStyle = K.shade('#8f7356', (K.rnd(i, 460) - 0.5) * 0.3); x.beginPath(); x.ellipse(cx, cy, r * 1.5, r * 0.85, 0, Math.PI * 1.02, Math.PI * 1.98 + 0.3); x.lineTo(cx + r * 1.4, cy + r * 0.3); x.quadraticCurveTo(cx, cy + r * 0.55, cx - r * 1.45, cy + r * 0.25); x.closePath(); x.fill();
  x.fillStyle = 'rgba(255,236,200,0.38)'; x.beginPath(); x.ellipse(cx - r * 0.45, cy - r * 0.38, r * 0.75, r * 0.28, -0.1, 0, K.TAU); x.fill();
}
function tuft(x, cx, cy, s, i) {
  x.strokeStyle = K.shade('#9a8a52', (K.rnd(i, 470) - 0.5) * 0.3); x.lineWidth = 2 * s;
  for (let b = 0; b < 7; b++) { const a = -Math.PI / 2 + (b / 6 - 0.5) * 1.3, L = (10 + (b % 3) * 7) * s; x.beginPath(); x.moveTo(cx, cy); x.quadraticCurveTo(cx + Math.cos(a) * L * 0.4, cy + Math.sin(a) * L * 0.7, cx + Math.cos(a) * L, cy + Math.sin(a) * L); x.stroke(); }
}
function paintFG() {
  const [c, x] = K.mk(2400, 460);
  x.filter = 'blur(6px)';
  for (let i = 0; i < 56; i++) {
    const cx = K.rnd(i, 500) * 2400, cy = 140 + K.rnd(i, 501) * 260, s = 0.8 + K.rnd(i, 502) * 1.3;
    if (K.rnd(i, 503) < 0.4) { x.fillStyle = K.shade('#5a4030', (K.rnd(i, 504) - 0.5) * 0.3); x.beginPath(); x.ellipse(cx, cy + 50, 80 * s, 42 * s, 0, Math.PI, 0); x.fill(); continue; }
    x.strokeStyle = K.shade('#6a5a34', (K.rnd(i, 505) - 0.5) * 0.3); x.lineWidth = 7 * s; x.lineCap = 'round';
    for (let b = 0; b < 9; b++) { const a = -Math.PI / 2 + (b / 8 - 0.5) * 1.4, L = (60 + (b % 3) * 30) * s; x.beginPath(); x.moveTo(cx, cy + 60); x.quadraticCurveTo(cx + Math.cos(a) * L * 0.4, cy + 60 + Math.sin(a) * L * 0.7, cx + Math.cos(a) * L, cy + 60 + Math.sin(a) * L); x.stroke(); }
  }
  x.filter = 'none';
  return c;
}
// the big umbrella-thorn acacia beside the road (far side): twisted trunk, flat canopy of tiny leaves
const TREE_X = 360, TREE_Y = GY - 66;
function paintAcacia() {
  const w = 860, h = 640, bx = 430, by = 620;
  const [c, x] = K.mk(w, h);
  x.lineCap = 'round'; x.lineJoin = 'round';
  const limb = (pts, w0, w1, col) => {
    for (let i = 1; i < pts.length; i++) { x.strokeStyle = col; x.lineWidth = K.lerp(w0, w1, i / (pts.length - 1)); x.beginPath(); x.moveTo(pts[i - 1][0], pts[i - 1][1]); x.lineTo(pts[i][0], pts[i][1]); x.stroke(); }
  };
  const bez = (p0, p1, p2, p3, n = 10) => [...Array(n + 1).keys()].map((i) => { const u = i / n, v = 1 - u; return [v * v * v * p0[0] + 3 * v * v * u * p1[0] + 3 * v * u * u * p2[0] + u * u * u * p3[0], v * v * v * p0[1] + 3 * v * v * u * p1[1] + 3 * v * u * u * p2[1] + u * u * u * p3[1]]; });
  // canopy underside shadow mass first
  const canopy = (dy, col, a, n, sz) => {
    for (let i = 0; i < n; i++) {
      const u = K.rnd(i, 600 + dy), v = K.rnd(i, 601 + dy), cx = 70 + u * 720, edge = 1 - Math.abs(u - 0.5) * 2;
      const cy = 150 + dy - Math.sqrt(Math.max(0, edge)) * 50 + v * 46 * (0.4 + edge * 0.6);
      K.dab(x, cx, cy, sz[0] + K.rnd(i, 602 + dy) * sz[1], 6 + K.rnd(i, 603 + dy) * 8, (K.rnd(i, 604) - 0.5) * 0.15, K.shade(col, (K.rnd(i, 605) - 0.5) * 0.16), a, i + dy * 7);
    }
  };
  // limbs (behind the canopy front)
  const bark = '#5b4636', barkL = '#7a604a';
  limb(bez([bx, by], [bx - 10, by - 120], [bx + 30, by - 200], [bx - 20, by - 280]), 34, 20, bark);
  limb(bez([bx - 18, by - 270], [bx - 90, by - 330], [bx - 200, by - 360], [bx - 300, by - 420]), 18, 6, bark);
  limb(bez([bx - 14, by - 280], [bx + 60, by - 340], [bx + 170, by - 380], [bx + 290, by - 430]), 17, 6, bark);
  limb(bez([bx - 20, by - 280], [bx - 20, by - 360], [bx + 10, by - 420], [bx - 10, by - 470]), 14, 5, bark);
  limb(bez([bx - 120, by - 350], [bx - 140, by - 400], [bx - 120, by - 440], [bx - 150, by - 470]), 8, 3, bark);
  limb(bez([bx + 150, by - 370], [bx + 130, by - 410], [bx + 160, by - 440], [bx + 140, by - 470]), 8, 3, bark);
  limb(bez([bx + 4, by - 10], [bx + 8, by - 120], [bx + 34, by - 190], [bx + 4, by - 270]), 10, 6, barkL);
  canopy(0, '#56602e', 0.55, 520, [40, 70]);
  canopy(-14, '#6e7a3a', 0.5, 520, [36, 60]);
  canopy(-30, '#8a9446', 0.45, 420, [30, 50]);
  canopy(-44, '#b0b05a', 0.38, 220, [20, 40]);
  // a lit rim on the canopy top (sun from the left)
  for (let i = 0; i < 160; i++) { const u = K.rnd(i, 640), cx = 90 + u * 400; K.dab(x, cx, 96 + (1 - Math.sqrt(Math.max(0, 1 - Math.abs(u - 0.45) * 2))) * 40 + K.rnd(i, 641) * 14, 24 + K.rnd(i, 642) * 30, 4, 0, '#e6d88a', 0.35, i); }
  x.save(); x.globalCompositeOperation = 'source-atop'; x.globalAlpha = 0.15; x.drawImage(K.TEX.brush, 0, 0, w, h); x.restore();
  return { c, x0: TREE_X - bx, y0: TREE_Y - by };
}

// ------------------------------------------------------------------ quadruped (the camel)
function camel(ctx, x, y, s, facing, st, light = LIGHT) {
  const cw = Math.ceil(s * 2.6), ch = Math.ceil(s * 1.75), ox = cw * 0.5, oy = ch - s * 0.06;
  if (!CAMC || CAMC.width < cw || CAMC.height < ch) [CAMC, CAMX] = K.mk(Math.max(cw, CAMC?.width || 0), Math.max(ch, CAMC?.height || 0));
  const c = CAMX;
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.clearRect(0, 0, CAMC.width, CAMC.height);
  c.setTransform(s, 0, 0, s, ox, oy); c.lineCap = 'round'; c.lineJoin = 'round';
  const col = '#c99d66', dark = '#9c754a', ph = st.ph || 0, amp = st.amp ?? 1;
  const leg = (hx, q, far, front) => {
    q = ((q % 1) + 1) % 1;
    const A = 0.15 * amp, Hh = 0.09 * amp;
    let fx, fy;
    if (q < 0.55) { fx = K.lerp(A, -A, q / 0.55); fy = 0; } else { const u = (q - 0.55) / 0.45; fx = K.lerp(-A, A, K.ease.inOutSine(u)); fy = -Hh * Math.sin(Math.PI * u); }
    const hip = [hx, -0.8], foot = [hx + fx + (st.brace && front ? -0.06 : 0), fy];
    const [knee] = K.ik(hip, [foot[0], foot[1] - 0.05], 0.42, 0.4, front ? -1 : 1);
    const cl = far ? dark : col;
    const thigh = (a, b, w0, w1) => { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d; c.beginPath(); c.moveTo(a[0] + nx * w0, a[1] + ny * w0); c.lineTo(b[0] + nx * w1, b[1] + ny * w1); c.lineTo(b[0] - nx * w1, b[1] - ny * w1); c.lineTo(a[0] - nx * w0, a[1] - ny * w0); c.closePath(); c.fill(); };
    c.fillStyle = cl; thigh([hip[0], hip[1] - 0.06], knee, front ? 0.07 : 0.085, 0.03);
    c.strokeStyle = cl; c.lineWidth = 0.042; c.beginPath(); c.moveTo(knee[0], knee[1]); c.lineTo(foot[0], foot[1] - 0.04); c.stroke();
    c.fillStyle = K.shade(cl, -0.1); c.beginPath(); c.ellipse(knee[0], knee[1], 0.034, 0.03, 0, 0, K.TAU); c.fill();
    c.fillStyle = K.shade(cl, -0.25); c.beginPath(); c.ellipse(foot[0] + 0.015, foot[1] - 0.02, 0.06, 0.024, 0, 0, K.TAU); c.fill();
  };
  // far legs
  leg(0.28, ph + 0.5, true, true); leg(-0.32, ph + 0.5, true, false);
  // tail
  const tw = (st.tail ?? 0) + 0.12 * Math.sin((st.tt ?? 0) * 2.3);
  c.strokeStyle = dark; c.lineWidth = 0.022; c.beginPath(); c.moveTo(-0.47, -0.95); c.quadraticCurveTo(-0.55, -0.85 + tw * 0.1, -0.53 + tw * 0.15, -0.68); c.stroke();
  c.fillStyle = '#5a4430'; c.beginPath(); c.ellipse(-0.53 + tw * 0.15, -0.66, 0.025, 0.05, 0, 0, K.TAU); c.fill();
  // body with the hump
  const bob = 0.012 * Math.sin(ph * K.TAU * 2) * amp;
  c.save(); c.translate(0, bob);
  c.fillStyle = col; c.beginPath();
  c.moveTo(-0.47, -0.96); c.quadraticCurveTo(-0.4, -1.08, -0.28, -1.12); c.bezierCurveTo(-0.18, -1.36, 0.08, -1.36, 0.17, -1.1);
  c.quadraticCurveTo(0.27, -1.03, 0.36, -1.0); c.quadraticCurveTo(0.46, -0.94, 0.42, -0.78);
  c.bezierCurveTo(0.3, -0.64, -0.26, -0.64, -0.42, -0.76); c.quadraticCurveTo(-0.53, -0.84, -0.47, -0.96); c.closePath(); c.fill();
  // belly shade
  const bg = c.createLinearGradient(0, -1.0, 0, -0.66); bg.addColorStop(0, 'rgba(60,30,10,0)'); bg.addColorStop(1, 'rgba(60,30,10,0.35)');
  c.fillStyle = bg; c.fill();
  // load: striped blanket over the hump, a rolled bundle on top, a sack on the near side
  c.save(); c.beginPath(); c.moveTo(-0.33, -1.1); c.bezierCurveTo(-0.2, -1.38, 0.08, -1.38, 0.18, -1.08); c.lineTo(0.16, -0.86); c.lineTo(-0.31, -0.88); c.closePath(); c.clip();
  const stripes = ['#9a3a32', '#e6d6b0', '#2f3c6a', '#e6d6b0', '#9a3a32', '#c98b3a'];
  for (let k = 0; k < 12; k++) { c.fillStyle = stripes[k % 6]; c.fillRect(-0.36 + k * 0.05, -1.4, 0.05, 0.6); }
  c.fillStyle = 'rgba(0,0,0,0.18)'; c.fillRect(-0.4, -0.95, 0.6, 0.1);
  c.restore();
  c.fillStyle = '#7a5a3a'; c.beginPath(); c.roundRect(-0.2, -1.44, 0.32, 0.1, 0.05); c.fill();
  c.strokeStyle = '#4a3422'; c.lineWidth = 0.008; for (const bx2 of [-0.12, 0.04]) { c.beginPath(); c.moveTo(bx2, -1.44); c.lineTo(bx2, -1.34); c.stroke(); }
  c.fillStyle = '#b8975e'; c.beginPath(); c.ellipse(-0.07, -0.86, 0.17, 0.135, 0.05, 0, K.TAU); c.fill();
  c.strokeStyle = 'rgba(70,45,20,0.55)'; c.lineWidth = 0.009;
  c.beginPath(); c.moveTo(-0.2, -0.95); c.quadraticCurveTo(-0.07, -0.9, 0.08, -0.95); c.stroke();
  c.beginPath(); c.moveTo(-0.22, -0.82); c.quadraticCurveTo(-0.07, -0.76, 0.08, -0.82); c.stroke();
  c.strokeStyle = '#5e4128'; c.lineWidth = 0.012; c.beginPath(); c.moveTo(-0.07, -1.32); c.lineTo(-0.07, -0.99); c.stroke();
  // neck (thick at the base, curving down then up) and head; st.neck > 0 pulls the head back and up (balking)
  const nk = st.neck || 0, hd = st.head || 0;
  const base = [0.36, -0.93];
  const R = (p) => { const dx = p[0] - base[0], dy = p[1] - base[1], cs = Math.cos(-nk), sn = Math.sin(-nk); return [base[0] + dx * cs - dy * sn, base[1] + dx * sn + dy * cs]; };
  const p1 = R([0.62, -0.8]), p2 = R([0.7, -1.12]), p3 = R([0.74 - nk * 0.05, -1.26]);
  const N = 12, pts = [], wid = [];
  for (let i = 0; i <= N; i++) { const u = i / N, v = 1 - u; pts.push([v * v * v * base[0] + 3 * v * v * u * p1[0] + 3 * v * u * u * p2[0] + u * u * u * p3[0], v * v * v * base[1] + 3 * v * v * u * p1[1] + 3 * v * u * u * p2[1] + u * u * u * p3[1]]); wid.push(K.lerp(0.1, 0.045, Math.pow(u, 0.7))); }
  const Lf = [], Rt = [];
  for (let i = 0; i <= N; i++) { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(N, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1; Lf.push([pts[i][0] - (dy / d) * wid[i], pts[i][1] + (dx / d) * wid[i]]); Rt.push([pts[i][0] + (dy / d) * wid[i], pts[i][1] - (dx / d) * wid[i]]); }
  c.fillStyle = col; c.beginPath(); Lf.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); for (let i = N; i >= 0; i--) c.lineTo(Rt[i][0], Rt[i][1]); c.closePath(); c.fill();
  // head
  const ha = -0.18 + hd - nk * 0.6, e = pts[N];
  c.save(); c.translate(e[0], e[1]); c.rotate(ha);
  c.fillStyle = col; c.beginPath(); c.ellipse(0.09, 0.0, 0.13, 0.06, 0, 0, K.TAU); c.fill();
  c.beginPath(); c.ellipse(0.19, 0.022, 0.05, 0.042, 0.3, 0, K.TAU); c.fill();
  c.fillStyle = dark; c.beginPath(); c.ellipse(-0.01, -0.06, 0.018, 0.03, -0.5, 0, K.TAU); c.fill();
  // halter
  c.strokeStyle = '#3a2618'; c.lineWidth = 0.012; c.beginPath(); c.ellipse(0.15, 0.01, 0.012, 0.06, 0.2, 0, K.TAU); c.stroke();
  c.beginPath(); c.moveTo(0.02, -0.05); c.lineTo(0.03, 0.05); c.stroke();
  c.restore();
  const ring = [e[0] + Math.cos(ha) * 0.15 - Math.sin(ha) * 0.06, e[1] + Math.sin(ha) * 0.15 + Math.cos(ha) * 0.06];
  c.restore();
  // near legs
  leg(0.3, ph, false, true); leg(-0.3, ph, false, false);
  c.setTransform(1, 0, 0, 1, 0, 0);
  // shading: light from the side, darker underneath, brush texture
  c.save(); c.globalCompositeOperation = 'source-atop';
  const lx = (light.dir ?? -1) * facing, gx = c.createLinearGradient(ox - lx * s * 0.55, 0, ox + lx * s * 0.55, 0);
  gx.addColorStop(0, 'rgba(30,16,20,0.32)'); gx.addColorStop(0.5, 'rgba(30,16,20,0.05)'); gx.addColorStop(1, K.rgba(light.key || '#fff0d2', 0.16));
  c.fillStyle = gx; c.fillRect(0, 0, cw, ch);
  c.globalAlpha = 0.14; c.drawImage(K.TEX.brush, 0, 0, 512, 512, 0, 0, s * 1.6, s * 1.6);
  c.restore();
  // contact shadow + composite
  ctx.save(); ctx.globalAlpha = 0.4; ctx.drawImage(K.glowSprite('#000000'), x - s * 0.62, y - s * 0.04, s * 1.24, s * 0.08); ctx.restore();
  ctx.save(); ctx.translate(x, y); ctx.scale(facing, 1); ctx.drawImage(CAMC, 0, 0, cw, ch, -ox, -oy, cw, ch); ctx.restore();
  return [x + facing * ring[0] * s, y + (ring[1] + bob) * s];
}

// ------------------------------------------------------------------ people helpers
// path keyframes [[t, X, Y], ...] (linear) -> {X, Y, dist (walked world px), moving}
function pathAt(t, kf) {
  if (t <= kf[0][0]) return { X: kf[0][1], Y: kf[0][2], dist: 0, moving: false };
  let dist = 0;
  for (let i = 0; i < kf.length - 1; i++) {
    const [ta, xa, ya] = kf[i], [tb, xb, yb] = kf[i + 1], L = Math.hypot(xb - xa, (yb - ya) * 1.6);
    if (t <= tb) { const u = (t - ta) / Math.max(1e-6, tb - ta); return { X: K.lerp(xa, xb, u), Y: K.lerp(ya, yb, u), dist: dist + L * u, moving: L > 1 }; }
    dist += L;
  }
  const e = kf[kf.length - 1];
  return { X: e[1], Y: e[2], dist, moving: false };
}
// depth scale: a little smaller further from the camera (Y < GY), bigger nearer
const dS = (Y) => 1 + (Y - GY) * 0.0009;
function person(ctx, cam, X, Y, facing, pose, look, opts = {}) {
  const [x, y, z] = K.proj(cam, X, Y, 1), s = MH * z * dS(Y);
  K.figure(ctx, x, y, s, facing, pose, look, opts.light || LIGHT, { shadowA: 0.42, ...opts });
  return { x, y, s, top: y - s * 1.02, hand: (i) => [x + facing * pose.hands[i][0] * s, y + pose.hands[i][1] * s] };
}
// a basket carried in the hand (handle up), filled with dates
function basket(ctx, hx, hy, s) {
  const w = 0.2 * s, h = 0.13 * s, top = hy + 0.06 * s;
  ctx.save();
  ctx.strokeStyle = '#7a5530'; ctx.lineWidth = 0.012 * s; ctx.beginPath(); ctx.moveTo(hx - w * 0.42, top + 2); ctx.quadraticCurveTo(hx, hy - 0.05 * s, hx + w * 0.42, top + 2); ctx.stroke();
  for (let k = 0; k < 9; k++) { ctx.fillStyle = k % 2 ? '#5a2a1c' : '#7a3a22'; ctx.beginPath(); ctx.ellipse(hx - w * 0.38 + k * w * 0.095, top - 0.008 * s + (k % 3) * 0.004 * s, 0.018 * s, 0.012 * s, 0, 0, K.TAU); ctx.fill(); }
  ctx.fillStyle = '#b98a4e'; ctx.beginPath(); ctx.moveTo(hx - w / 2, top); ctx.lineTo(hx + w / 2, top); ctx.lineTo(hx + w * 0.4, top + h); ctx.lineTo(hx - w * 0.4, top + h); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(90,58,26,0.6)'; ctx.lineWidth = 0.006 * s;
  for (let k = 1; k < 4; k++) { const yy = top + (h * k) / 4; ctx.beginPath(); ctx.moveTo(hx - w * (0.5 - 0.1 * k / 4), yy); ctx.lineTo(hx + w * (0.5 - 0.1 * k / 4), yy); ctx.stroke(); }
  for (let k = 1; k < 6; k++) { const xx = hx - w / 2 + (w * k) / 6; ctx.beginPath(); ctx.moveTo(xx, top); ctx.lineTo(hx + (xx - hx) * 0.8, top + h); ctx.stroke(); }
  ctx.restore();
}
function rope(ctx, a, b, sag, z) {
  ctx.save(); ctx.strokeStyle = '#4a3420'; ctx.lineWidth = Math.max(1, 2.4 * z); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + sag, b[0], b[1]); ctx.stroke(); ctx.restore();
}

// ------------------------------------------------------------------ the world (sky, hills, road, tree)
function skyAndLand(ctx, cam, t) {
  const sh = Math.max(1500, cam.hy + 80);
  K.drawSky(ctx, SKY, 0, { drift: t * 7 + cam.x * 0.02, y: cam.hy + 40 - sh, h: sh });
  // the morning sun, low on the left; it climbs a little through the film
  const sx = 210 - cam.x * 0.01, sy = cam.hy - K.lerp(430, 560, t / 60) * Math.min(1.25, 0.75 + cam.z * 0.35);
  K.glow(ctx, sx, sy, 360, '#ffe1aa', 0.08);
  K.sun(ctx, sx, sy, 24, 0.5, { col: '#fff6df', halo: '#ffd9a0' });
  birds(ctx, cam, t);
  K.drawLayer(ctx, cam, FAR, 0);
  K.haze(ctx, cam.hy - 30, 80, '#f6dfbc', 0.32);
  K.drawLayer(ctx, cam, MID, 0);
  K.haze(ctx, cam.hy + 70 * cam.z, 60, '#f3dcb8', 0.2);
  K.drawLayer(ctx, cam, NEAR, 0);
  // warm morning light raking across the ground from the left
  K.glow(ctx, 120, cam.hy + 160 * cam.z, 1200, '#ffd59a', 0.12, 'lighter', 0.3);
  // crisp pebbles on the road (the painted ground goes soft in close shots)
  const zp = cam.z, Xl = (-40 - cam.cx) / zp + cam.x, Xr = (K.W + 40 - cam.cx) / zp + cam.x;
  if (zp > 1.3) {
    for (let i = Math.floor(Xl / 26); i <= Math.ceil(Xr / 26); i++) {
      if (K.rnd(i, 61) < 0.4) continue;
      const X = i * 26 + K.rr(i, 62, 0, 20), Y = GY + K.rr(i, 63, -70, 150), r = K.rr(i, 64, 1.5, 4.5);
      const [px, py, z] = K.proj(cam, X, Y, 1);
      ctx.fillStyle = 'rgba(70,48,30,0.35)'; ctx.beginPath(); ctx.ellipse(px + r * 0.4 * z, py + r * 0.4 * z, r * 1.6 * z, r * 0.6 * z, 0, 0, K.TAU); ctx.fill();
      ctx.fillStyle = K.shade('#9a7c5c', (K.rnd(i, 65) - 0.5) * 0.4); ctx.beginPath(); ctx.ellipse(px, py, r * 1.4 * z, r * 0.8 * z, 0, 0, K.TAU); ctx.fill();
      ctx.fillStyle = 'rgba(255,238,206,0.45)'; ctx.beginPath(); ctx.ellipse(px - r * 0.4 * z, py - r * 0.3 * z, r * 0.7 * z, r * 0.3 * z, 0, 0, K.TAU); ctx.fill();
    }
  }
  // the acacia and its shadow
  const [tx, ty, tz] = K.proj(cam, TREE_X + 120, TREE_Y + 30, 1);
  ctx.save(); ctx.globalAlpha = 0.32; ctx.drawImage(K.glowSprite('#3a2414'), tx - 380 * tz, ty - 40 * tz, 760 * tz, 80 * tz); ctx.restore();
  const [ax, ay, az] = K.proj(cam, TREE.x0, TREE.y0, 1);
  if (ax < K.W && ax + TREE.c.width * az > 0) {
    // the canopy breathes in the breeze (a slow skew of the top)
    ctx.save(); ctx.translate(ax + 430 * az, ay + 620 * az); ctx.transform(1, 0, 0.012 * Math.sin(t * 0.9), 1, 0, 0);
    ctx.drawImage(TREE.c, -430 * az, -620 * az, TREE.c.width * az, TREE.c.height * az); ctx.restore();
  }
}
function birds(ctx, cam, t) {
  // a small flock gliding across the morning sky (screen space, drifting with the camera a little)
  for (let k = 0; k < 5; k++) {
    const u = ((t * 0.018 + k * 0.012) % 1.4) - 0.2, x = K.W * (1.1 - u) - cam.x * 0.05 + k * 26, y = cam.hy - 700 - 40 * Math.sin(u * 4 + k) + k * 18;
    const f = Math.sin(t * 7 + k * 1.7), w = 13 + (k % 2) * 3;
    ctx.save(); ctx.strokeStyle = 'rgba(70,60,70,0.7)'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - w, y - f * 6); ctx.quadraticCurveTo(x - w * 0.4, y - 3 - f * 3, x, y); ctx.quadraticCurveTo(x + w * 0.4, y - 3 - f * 3, x + w, y - f * 6); ctx.stroke(); ctx.restore();
  }
}
function foreground(ctx, cam, t) {
  K.drawLayer(ctx, cam, FG, 0);
  K.motes(ctx, t, { n: 34, y0: 600, y1: 1700, col: '#ffe8bf', a: 0.35, r: [1.2, 3], rise: 8, seed: 91 });
}
// draw a list of actors sorted by depth (Y): [{Y, f: () => ...}]
const drawSorted = (list) => list.sort((a, b) => a.Y - b.Y).forEach((a) => a.f());
const branchActor = (ctx, cam, t) => { const st = branchAt(t); return { Y: Math.max(st.b[1], st.tp[1]) - 30, f: () => drawBranch(ctx, cam, st) }; };

// ------------------------------------------------------------------ characters' timelines
// S2 the basket man: steps over the branch, hem caught 10.5 -> 11.95, unhooks it, walks on
const BASKET = [[0, 2225, GY + 6], [8.2, 271, GY + 6], [10.45, -260, GY + 6], [12.5, -260, GY + 6], [14.6, -756, GY + 6]];
function drawBasketMan(ctx, cam, t) {
  const p = pathAt(t, BASKET), caught = t >= 10.45 && t < 12.5;
  const turn = t >= 10.75 && t < 12.3, bend = K.ease.inOutSine(K.prog(t, 10.95, 11.3)) * (1 - K.ease.inOutSine(K.prog(t, 11.95, 12.25)));
  const jerk = Math.exp(-(((t - 10.5) / 0.12) ** 2));
  let pose;
  const high = Math.exp(-(((p.X + 40) / 170) ** 2));
  if (!caught) pose = K.walkPose(p.dist / MH, { stride: 0.62, lift: 0.055 + 0.08 * high, lean: 0.05 });
  else pose = K.standPose({ lean: -0.1 * jerk + 0.55 * bend, headTilt: 0.25 * bend + (turn ? 0.08 : 0) });
  const facing = turn ? 1 : -1;
  // the basket hangs from the far hand; the near hand unhooks the hem
  if (caught) {
    pose.hands[0] = [0.07, -0.5];
    if (turn) {
      // the near hand goes down to the thorn that holds the hem
      const th = hemThorn(cam, t), [fx, fy, fz] = K.proj(cam, p.X, p.Y, 1), s = MH * fz * dS(p.Y);
      const tgt = [(th[0] - fx) / s * facing, (th[1] - fy) / s];
      pose.hands[1] = [K.lerp(0.06, tgt[0], bend) + 0.012 * Math.sin(t * 22) * bend, K.lerp(-0.47, tgt[1], bend)];
    }
  } else pose.hands[0] = [0.06 + 0.02 * Math.sin(p.dist / MH * 5), -0.49];
  const fig = person(ctx, cam, p.X, p.Y, facing, pose, LK.basket);
  const hf = fig.hand(0);
  basket(ctx, hf[0], hf[1], fig.s);
  return fig;
}
// the thorn that holds the hem (screen point; it gives a little with each tug)
function hemThorn(cam, t) {
  const th = branchPoint(cam, branchAt(t), [300, 8, 14]), z = cam.z;
  const tug = t > 11.0 && t < 11.95 ? Math.max(0, Math.sin((t - 11.0) * 13)) * 5 * z : 0;
  return [th[0] - tug, th[1] - tug * 0.4];
}
// the hem of his robe stretched to the thorn: a narrow strip of cloth pulled taut (drawn over the branch)
function drawHem(ctx, cam, t) {
  if (t < 10.45 || t >= 11.95) return;
  const p = pathAt(t, BASKET), turn = t >= 10.75, th = hemThorn(cam, t);
  // the caught part of the hem: behind him while he walks away, in front of him once he has turned round
  const hemX = p.X + (turn ? 0.1 : 0.1) * MH, [h1x, h1y, z] = K.proj(cam, hemX, p.Y - 0.075 * MH, 1), [h2x, h2y] = K.proj(cam, hemX - 0.005 * MH, p.Y - 0.02 * MH, 1);
  const snap = K.prog(t, 11.85, 11.95), tx = K.lerp(th[0], h1x, snap), ty = K.lerp(th[1], h1y, snap);
  ctx.save(); ctx.fillStyle = K.shade(LK.basket.robe, -0.05);
  ctx.beginPath(); ctx.moveTo(h1x, h1y);
  ctx.quadraticCurveTo(K.lerp(h1x, tx, 0.55), K.lerp(h1y, ty, 0.55) + 3 * z, tx, ty);
  ctx.quadraticCurveTo(K.lerp(h2x, tx, 0.5), K.lerp(h2y, ty, 0.5) + 5 * z, h2x, h2y); ctx.closePath(); ctx.fill();
  // a fold along the pulled cloth
  ctx.strokeStyle = K.rgba(K.shade(LK.basket.robe, -0.35), 0.7); ctx.lineWidth = 1.4 * z;
  ctx.beginPath(); ctx.moveTo(K.lerp(h1x, h2x, 0.5), K.lerp(h1y, h2y, 0.5)); ctx.lineTo(tx, ty); ctx.stroke();
  ctx.restore();
}
// S3 the camel driver and the laden camel: the camel stops dead at the thorns; he leads it round through the rough ground
const DRIVER = [[14.6, 328, GY - 34], [16.95, -227, GY - 34], [18.3, -227, GY - 34], [21.0, -720, GY - 150]];
const CAMEL = [[14.6, 825, GY - 34], [16.95, 270, GY - 34], [17.25, 296, GY - 34], [18.5, 296, GY - 34], [19.6, 130, GY - 140], [21.0, -170, GY - 150]];
function drawCamelScene(ctx, cam, t, list) {
  const pc = pathAt(t, CAMEL), pd = pathAt(t, DRIVER);
  const balk = K.ease.outCubic(K.prog(t, 16.95, 17.25)) * (1 - K.ease.inOutSine(K.prog(t, 18.4, 19.0)));
  const shake = t > 17.5 && t < 18.4 ? 0.18 * Math.sin((t - 17.5) * 14) * Math.exp(-(t - 17.5) * 1.5) : 0;
  const back = t > 16.95 && t < 17.25;
  const ph = pc.dist / (0.62 * 236 * 2) * (back ? -1 : 1);
  const st = { ph: ph, amp: pc.moving ? 1 : 0.08, neck: 0.55 * balk, head: shake, tail: 0, tt: t, brace: balk > 0.3 };
  let ring = null;
  list.push({ Y: pc.Y, f: () => { const [x, y, z] = K.proj(cam, pc.X, pc.Y, 1); ring = camel(ctx, x, y, MH * z * dS(pc.Y), -1, st); } });
  // driver: walks ahead holding the lead rope behind him; jerked to a stop, turns, tugs twice, then leads round
  const turned = t >= 17.15 && t < 18.35;
  const tug = turned ? Math.max(0, Math.sin((t - 17.5) * Math.PI / 0.45)) * (t > 17.5 && t < 18.4 ? 1 : 0) : 0;
  list.push({ Y: pd.Y + 1, f: () => {
    let pose;
    if (pd.moving) pose = K.walkPose(pd.dist / MH, { stride: 0.62, lean: 0.05, lift: 0.055 + 0.09 * Math.exp(-(((pd.X + 120) / 110) ** 2)) * (pd.Y < GY - 20 ? 1 : 0) });
    else pose = K.standPose({ lean: turned ? -0.12 * tug - 0.03 : 0.02, headTilt: turned ? -0.05 : 0 });
    const facing = turned ? 1 : -1;
    pose.hands[0] = turned ? [0.2 - 0.04 * tug, -0.6] : [-0.14, -0.52];
    if (turned) pose.hands[1] = [0.18 - 0.04 * tug, -0.56];
    const fig = person(ctx, cam, pd.X, pd.Y, facing, pose, LK.driver);
    if (ring) {
      const h = fig.hand(0), taut = (t > 16.9 && t < 18.5) ? 0 : 1;
      rope(ctx, h, ring, (10 + 50 * taut) * cam.z, cam.z);
    }
  } });
}

// the hero: S4 walk, S5 arrive + look, S6 kneel, take, drag, lay down, S7 walk on
const HERO_IN = [[27.6, 400, GY], [28.65, 175, GY]];
const GRAB = 34.85;
const DRAG = [[35.9, 175, GY], [37.4, 330, GY + 150], [39.1, 545, GY + 168]];
// pose of the hero during S6 (33.4 .. 42.2): returns {pose, X, Y, facing}
function heroS6(t) {
  const kneel = K.ease.inOutSine(K.prog(t, 33.3, 34.2)), rise = K.ease.inOutSine(K.prog(t, 35.2, 35.9));
  if (t < 35.9) {
    const reach = K.ease.inOutSine(K.prog(t, 34.1, 34.8));
    const k = kneel * (1 - rise);
    if (k > 0.5) {
      const p = K.kneelPose({ lean: 0.85 * reach * (1 - rise) + 0.25, headTilt: 0.2 });
      p.hands = [[K.lerp(0.18, 0.36, reach), K.lerp(-0.25, -0.12, reach)], [K.lerp(0.2, 0.38, reach), K.lerp(-0.24, -0.1, reach)]];
      return { pose: p, X: 175, Y: GY, facing: -1, kneel: true };
    }
    const p = K.standPose({ lean: 0.5 * k + 0.3 * rise * (1 - rise) * 4 * 0.2, headTilt: 0.25 });
    p.hands = [[0.18, K.lerp(-0.45, -0.3, k)], [0.2, K.lerp(-0.44, -0.3, k)]];
    if (rise > 0) { p.hands = [[0.24, -0.46], [0.26, -0.45]]; }
    return { pose: p, X: 175, Y: GY, facing: -1 };
  }
  if (t < 39.1) {
    const p = pathAt(t, DRAG), pose = K.walkPose(p.dist / MH, { stride: 0.5, lean: 0.12, swing: 0.1 });
    pose.hands = [[-0.12, -0.42], [-0.1, -0.41]];
    return { pose, X: p.X, Y: p.Y, facing: 1 };
  }
  const lay = K.ease.inOutSine(K.prog(t, 39.1, 39.8)) * (1 - K.ease.inOutSine(K.prog(t, 40.0, 40.5)));
  const brush = t > 40.4 && t < 41.2 ? Math.sin((t - 40.4) * 26) * 0.02 : 0;
  const look = t > 41.1;
  const p = K.standPose({ lean: 0.45 * lay, headTilt: look ? 0.05 : 0.15 });
  p.hands = t < 40.1 ? [[-0.12, K.lerp(-0.42, -0.2, lay)], [-0.1, K.lerp(-0.41, -0.19, lay)]] : [[0.16, -0.5 + brush], [0.18, -0.49 - brush]];
  if (t > 41.2) p.hands = [[0.0, -0.5], [0.03, -0.49]];
  return { pose: p, X: 545, Y: GY + 168, facing: look ? -1 : 1 };
}
// the cut end of the branch in the hero's hand (world X, Y, height) while he holds it
function heroHandBase(t) {
  const h = heroS6(Math.max(t, GRAB));
  const s = dS(h.Y), hand = h.pose.hands[1];
  const X = h.X + h.facing * hand[0] * MH * s, H = -hand[1] * MH * s;
  if (t >= 39.85) return [X, h.Y + 4, Math.max(14, H * (1 - K.prog(t, 39.85, 40.1)))];
  return [X, h.Y + 4, Math.max(14, H)];
}

// ------------------------------------------------------------------ shots
const cam0 = () => K.makeCam();
function S1(ctx, t) {      // wide establishing (cover)
  const cam = cam0();
  cam.z = K.keys(t, [[0, 0.46], [1.0, 0.46], [8.6, 0.74]], K.ease.inOutSine);
  cam.x = K.keys(t, [[0, 420], [1.0, 420], [8.6, 120]], K.ease.inOutSine);
  cam.hy = K.keys(t, [[0, 1330], [1.0, 1330], [8.6, 1120]], K.ease.inOutSine);
  skyAndLand(ctx, cam, t);
  const list = [branchActor(ctx, cam, t)];
  list.push({ Y: GY + 6, f: () => drawBasketMan(ctx, cam, t) });
  drawSorted(list);
  foreground(ctx, cam, t);
}
function S2(ctx, t) {      // the basket man's hem caught on the thorns
  const cam = cam0();
  cam.z = K.keys(t, [[8.2, 1.5], [10.4, 1.55], [10.9, 1.95], [12.1, 1.95], [12.8, 1.6], [14.6, 1.62]], K.ease.inOutSine);
  cam.x = K.keys(t, [[8.2, 90], [10.4, -110], [10.9, -170], [12.1, -180], [12.8, -150], [14.6, -260]], K.ease.inOutSine);
  cam.hy = K.keys(t, [[8.2, 900], [10.4, 900], [10.9, 760], [12.1, 760], [12.8, 900]], K.ease.inOutSine);
  skyAndLand(ctx, cam, t);
  drawSorted([branchActor(ctx, cam, t), { Y: GY + 6, f: () => drawBasketMan(ctx, cam, t) }, { Y: GY + 500, f: () => drawHem(ctx, cam, t) }]);
  foreground(ctx, cam, t);
}
function S3(ctx, t) {      // the camel balks
  const cam = cam0();
  cam.z = K.keys(t, [[14.6, 1.0], [21, 1.08]], K.ease.linear);
  cam.x = K.keys(t, [[14.6, 260], [17, 60], [21, -200]], K.ease.inOutSine);
  cam.hy = 1040;
  skyAndLand(ctx, cam, t);
  const list = [branchActor(ctx, cam, t)];
  drawCamelScene(ctx, cam, t, list);
  drawSorted(list);
  foreground(ctx, cam, t);
}
const HERO_WALK = (t) => 2500 - 214 * (t - 21.0);
function S4(ctx, t) {      // tracking the hero
  const X = HERO_WALK(t), cam = cam0();
  cam.z = 1.45; cam.x = X - 130; cam.hy = 900 + 10 * Math.sin(t * 0.8);
  skyAndLand(ctx, cam, t);
  const pose = K.walkPose((214 * (t - 21)) / MH, { stride: 0.62, lean: 0.05 });
  const fig = person(ctx, cam, X, GY, -1, pose, LK.hero);
  ANCH.walk = [fig.x, fig.top - 40];
  foreground(ctx, cam, t);
}
function S5(ctx, t) {      // close: the feet stop at the branch; tilt up; he looks, looks back, looks down
  const cam = cam0();
  cam.z = K.keys(t, [[27.6, 3.8], [29.2, 3.9], [30.7, 1.75], [33.4, 1.7]], K.ease.inOutSine);
  cam.x = K.keys(t, [[27.6, 135], [29.2, 140], [30.7, 120]], K.ease.inOutSine);
  cam.hy = K.keys(t, [[27.6, -40], [29.2, -50], [30.7, 990], [33.4, 1000]], K.ease.inOutSine);
  skyAndLand(ctx, cam, t);
  const p = pathAt(t, HERO_IN), back = t > 30.9 && t < 32.0;
  let pose;
  if (p.moving) pose = K.walkPose(p.dist / MH, { stride: 0.62, lean: 0.05 });
  else {
    const settle = K.ease.outCubic(K.prog(t, 28.65, 29.1));
    pose = K.standPose({ lean: 0.06 * settle + 0.12 * K.prog(t, 32.6, 33.4), headTilt: back ? -0.02 : 0.32 * settle });
    if (back) pose.hands = [[-0.03, -0.5], [0.0, -0.49]];
  }
  const list = [branchActor(ctx, cam, t)];
  let fig;
  list.push({ Y: GY, f: () => { fig = person(ctx, cam, p.X, p.Y, back ? 1 : -1, pose, LK.hero); } });
  drawSorted(list);
  const [bx, by] = K.proj(cam, 0, GY - 60, 1);
  ANCH.found = fig && cam.hy > 600 ? [fig.x - 120, fig.top - 30] : [K.W / 2, Math.min(by, 560)];
  foreground(ctx, cam, t);
}
function S6(ctx, t) {      // kneel, take the stem, drag it off the road, lay it down
  const cam = cam0();
  cam.z = K.keys(t, [[33.4, 1.6], [36, 1.5], [39.5, 1.35], [42.2, 1.3]], K.ease.inOutSine);
  cam.x = K.keys(t, [[33.4, 120], [36, 150], [39.5, 330], [42.2, 330]], K.ease.inOutSine);
  cam.hy = K.keys(t, [[33.4, 860], [36, 860], [39.5, 700], [42.2, 720]], K.ease.inOutSine);
  skyAndLand(ctx, cam, t);
  const h = heroS6(t), list = [branchActor(ctx, cam, t)];
  let fig;
  list.push({ Y: h.Y + (t < 35.9 ? 50 : 200), f: () => {
    fig = person(ctx, cam, h.X, h.Y, h.facing, h.pose, LK.hero);
    // the hand wrapped in the end of his cloak while he holds the thorny stem
    if (t > 34.6 && t < 40.1) { const q = fig.hand(1); ctx.fillStyle = LK.hero.robe2; ctx.beginPath(); ctx.ellipse(q[0], q[1], 0.034 * fig.s, 0.028 * fig.s, 0, 0, K.TAU); ctx.fill(); }
  } });
  drawSorted(list);
  if (fig) ANCH.aside = [fig.x, fig.top - 40];
  foreground(ctx, cam, t);
}
const HERO_ON = [[42.2, 545, GY + 168], [43.3, 615, GY + 8], [60.6, 615 - 190 * 17.3, GY + 8]];
const TRAV = [[42.2, 1900, GY - 20], [60.6, -1800, GY - 20]], TRAV2 = [[42.2, 2200, GY + 18], [60.6, -1300, GY + 18]];
function S7(ctx, t) {      // the road is clear: travellers pass freely, he walks on, the camera cranes up
  const cam = cam0();
  cam.z = K.keys(t, [[42.2, 1.25], [50, 0.66], [60.6, 0.58]], K.ease.inOutSine);
  cam.x = K.keys(t, [[42.2, 330], [50, -150], [60.6, -380]], K.ease.inOutSine);
  cam.hy = K.keys(t, [[42.2, 760], [50, 1300], [60.6, 1340]], K.ease.inOutSine);
  skyAndLand(ctx, cam, t);
  const ph = pathAt(t, HERO_ON), p1 = pathAt(t, TRAV), p2 = pathAt(t, TRAV2);
  const list = [branchActor(ctx, cam, t)];
  let fig;
  list.push({ Y: ph.Y, f: () => { fig = person(ctx, cam, ph.X, ph.Y, -1, K.walkPose(ph.dist / MH, { stride: 0.62, lean: 0.05 }), LK.hero); } });
  list.push({ Y: p1.Y, f: () => person(ctx, cam, p1.X, p1.Y, -1, K.walkPose(p1.dist / MH, { stride: 0.62, lean: 0.06, staff: true }), LK.trav1) });
  list.push({ Y: p2.Y, f: () => person(ctx, cam, p2.X, p2.Y, -1, K.walkPose(p2.dist / MH + 0.3, { stride: 0.62, lean: 0.05 }), LK.trav2) });
  drawSorted(list);
  if (fig) ANCH.thanked = [Math.max(fig.x, 300), Math.min(fig.top - 50, 1100)];
  foreground(ctx, cam, t);
}

// shot list; d = dissolve length into the next shot (0 = cut)
const SHOTS = [[0, S1, 0.5], [8.2, S2, 0], [14.6, S3, 0.6], [21.0, S4, 0], [27.6, S5, 0], [33.4, S6, 0], [42.2, S7, 0.9]];
function draw(ctx, t) {
  for (const k in ANCH) delete ANCH[k];
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][0]) i--;
  // dissolves: around a boundary b with length d, draw the previous shot then the next one fading in
  const nb = SHOTS[i + 1], pb = SHOTS[i];
  const prevD = i > 0 ? SHOTS[i - 1][2] : 0;
  if (nb && pb[2] > 0 && t > nb[0] - pb[2] / 2) return dissolve(ctx, t, pb[1], nb[1], K.prog(t, nb[0] - pb[2] / 2, nb[0] + pb[2] / 2));
  if (i > 0 && prevD > 0 && t < pb[0] + prevD / 2) return dissolve(ctx, t, SHOTS[i - 1][1], pb[1], K.prog(t, pb[0] - prevD / 2, pb[0] + prevD / 2));
  pb[1](ctx, t);
}
function dissolve(ctx, t, A, B, u) {
  A(ctx, t);
  const keep = { ...ANCH };
  BUFX.setTransform(1, 0, 0, 1, 0, 0); BUFX.globalAlpha = 1; BUFX.globalCompositeOperation = 'source-over';
  BUFX.clearRect(0, 0, K.W, K.H);
  B(BUFX, t);
  ctx.save(); ctx.globalAlpha = K.ease.inOutSine(u); ctx.drawImage(BUF, 0, 0); ctx.restore();
  if (u < 0.5) Object.assign(ANCH, keep);
}

function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(K.W, K.H);
  buildBranch();
  paint();
}
function labelAt(key) { return ANCH[key] || null; }

export default {
  style: 'landscape', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 250, bottom: 880 }, hookBias: 0.08,
  endRegion: { top: 230, bottom: 1150 }, endBias: 0.22,
  scrim: 0.34, vignette: 0.42, grain: 0.045,
};
