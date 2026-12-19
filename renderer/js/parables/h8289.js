// h8289 «الرَّاحِمُونَ يَرْحَمُهمُ الرَّحمنُ، ارحَمُوا أهلَ الأرضِ يَرْحْمْكُم مَن في السّماء» : STORY EPISODE (a SAYING).
// HadeethEnc explanation: «أمر صلى الله عليه وسلم برحمة جميع من في الأرض من إنسان أو حيوان أو طير أو غيره من أنواع الخلق».
// The film is one day in a village with one recurring man (green robe, brown cloak, cream turban, dark beard) who shows mercy
// to the people of the earth: to birds, to an old man, to a worker and his pack animal, to thirsty sheep (no named person,
// no historical claim, no added drama beyond the help itself):
//   dawn       he opens his door; sparrows on his roof; he scatters grain from his pouch; they come down and eat
//                                                                                 -> «الرَّاحِمُونَ»
//   morning    he walks on through the waking lane (a calm shot)                    -> «يَرْحَمُهمُ الرَّحمنُ»
//              an old man, bent under a bundle of firewood, sets it down and cannot lift it again; the man runs to him,
//              takes the bundle on his own back and walks him home, a hand on his shoulder -> «ارحَمُوا أهلَ الأرضِ»
//   noon       a worker's donkey, overloaded with sacks, stops in the heat; the man takes one sack on his own shoulder,
//              the worker another; the lightened donkey walks on
//   afternoon  sheep stand by an empty trough in a shaded pen; he draws water from the well with a bucket and fills the
//              trough; they drink. (A generic village trough: NOT the different hadith of the man and the dog at the well.)
//   twilight   he walks home; the sparrows come back to his roof; he sits by his door   -> «يَرْحْمْكُم مَن في السّماء»
// Nothing for Allah: «الرحمن» and «من في السماء» exist only in the verbatim captions; the sun is down during the last
// caption, and no light, ray, hand or voice comes from the sky. Never the Prophet ﷺ. Faceless adult men only (no women, no
// children: the old man's house stays shut). No text here: every string comes from render_data.
const MH = 360, GY = 300, BASE = 236, W = 1080, H = 1920, PS = 2;
let K, D, BUF, BUFX, LO, LOX, DKC, DKX;
const ANCH = {}, A = {}, SPR = [], WINS = [], MID = [], FARP = [], CLOUD = [];

const LK = {
  R: { skin: '#c39270', beard: '#2a1c14', robe: '#4f7a58', robe2: '#7a5236', cloak: true, wrap: '#f3ead6', wrapStyle: 'turban', trousers: '#4a4436' },
  O: { skin: '#b88a6a', beard: '#ece8e0', robe: '#8c7c6a', wrap: '#e6dece', wrapStyle: 'ghutra', trousers: '#5a5048', staff: '#6a4a2e' },
  Wk: { skin: '#a8784f', beard: '#3a2c22', robe: '#b0956e', wrap: '#ddd2b8', wrapStyle: 'cap', trousers: '#5a4a3c', rolled: true },
};

// ------------------------------------------------------------------ time of day (h5365 palette keys)
const TOD = {
  dawn: { top: '#2c3a72', mid: '#6a6c9e', low: '#d89a8e', hor: '#f6c092', far: '#6e6c90', mid1: '#7c6c7c', hazeC: '#e0a890', hazeA: 0.4, ground: '#d0aa86', groundD: '#8c6a54',
    grade: '#e8c4b8', gradeA: 0.28, sunX: 0.12, sunY: 60, sunA: 0.9, star: 0.15, win: 0.25, dir: -1, rim: '#ffc090', rimA: 0.6, gold: 0.6, night: 0.25, shadowL: 1.5, dust: 0.05 },
  morning: { top: '#5a83b8', mid: '#9dbcd4', low: '#e9dcc0', hor: '#f3d0a0', far: '#9ea7ba', mid1: '#b59d86', hazeC: '#f0d6b4', hazeA: 0.34, ground: '#d8b88f', groundD: '#9e7d5c',
    grade: '#fff2e0', gradeA: 0.12, sunX: 0.1, sunY: 420, sunA: 1, star: 0, win: 0, dir: -1, rim: '#ffdcaa', rimA: 0.55, gold: 0.2, night: 0, shadowL: 0.9, dust: 0.2 },
  noon: { top: '#4674b2', mid: '#86afd6', low: '#d3e4ec', hor: '#e6dcc4', far: '#a4a8b4', mid1: '#b49c84', hazeC: '#e4dccc', hazeA: 0.18, ground: '#dcbf98', groundD: '#a48463',
    grade: '#fff8ec', gradeA: 0.06, sunX: 0.55, sunY: 1250, sunA: 0, star: 0, win: 0, dir: -1, rim: '#fff0d0', rimA: 0.4, gold: 0, night: 0, shadowL: 0.35, dust: 0.12 },
  after: { top: '#5980b2', mid: '#a3bacb', low: '#eed4a6', hor: '#f2c084', far: '#a39aa8', mid1: '#b0947a', hazeC: '#f0c890', hazeA: 0.5, ground: '#d4ad80', groundD: '#9a7553',
    grade: '#ffe0b8', gradeA: 0.16, sunX: 0.88, sunY: 520, sunA: 1, star: 0, win: 0, dir: 1, rim: '#ffc98a', rimA: 0.65, gold: 0.5, night: 0, shadowL: 1.0, dust: 0.5 },
  golden: { top: '#5a7bac', mid: '#a7b4c2', low: '#f0cc98', hor: '#f4b978', far: '#a3949e', mid1: '#ad8f75', hazeC: '#f2c288', hazeA: 0.55, ground: '#d2a97c', groundD: '#977150',
    grade: '#ffd9ac', gradeA: 0.22, sunX: 0.86, sunY: 330, sunA: 1, star: 0, win: 0, dir: 1, rim: '#ffc080', rimA: 0.75, gold: 0.65, night: 0, shadowL: 1.3, dust: 0.55 },
  twilight: { top: '#26306a', mid: '#5c5490', low: '#d8869a', hor: '#f2a478', far: '#5a5078', mid1: '#5e5070', hazeC: '#c88a90', hazeA: 0.42, ground: '#c8a084', groundD: '#7e5e4e',
    grade: '#d8a8b0', gradeA: 0.3, sunX: 0.84, sunY: -80, sunA: 0, star: 0.15, win: 0.55, dir: 1, rim: '#ffa878', rimA: 0.5, gold: 0.7, night: 0.35, shadowL: 0.2, dust: 0 },
  dusk: { top: '#141c44', mid: '#363c70', low: '#8a6488', hor: '#c88078', far: '#3c3a62', mid1: '#3e3a5a', hazeC: '#6a5a7a', hazeA: 0.35, ground: '#b4927c', groundD: '#6a5048',
    grade: '#7a78a8', gradeA: 0.42, sunX: 0.84, sunY: -200, sunA: 0, star: 0.7, win: 0.85, dir: 1, rim: '#ff9e70', rimA: 0.35, gold: 0.3, night: 0.8, shadowL: 0, dust: 0 },
};
function todAt(t) {
  if (t < 23.6) return K.palAt(t, [[5.2, TOD.dawn], [9.0, TOD.dawn], [16.0, TOD.morning]]);
  if (t < 35.8) return K.palAt(t, [[23.6, TOD.morning], [35.8, K.palAt(0.5, [[0, TOD.morning], [1, TOD.noon]])]]);
  if (t < 44.6) return TOD.noon;
  if (t < 53.2) return K.palAt(t, [[44.6, TOD.after], [53.2, TOD.golden]]);
  return K.palAt(t, [[53.2, TOD.twilight], [58.0, TOD.twilight], [64.0, TOD.dusk]]);
}

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const REST = [[-0.02, -0.5], [0.02, -0.49]];
const breathe = (t, ph = 0) => 0.006 * Math.sin(t * 1.9 + ph);
function turn(t, a, from, to, d = 0.28) {
  if (t <= a) return from; if (t >= a + d) return to;
  const u = (t - a) / d, f = K.lerp(from, to, (1 - Math.cos(Math.PI * u)) / 2);
  return Math.sign(f || to) * Math.max(0.14, Math.abs(f));
}
const cm = (X, z, hy) => ({ x: X, y: 0, z, hy, cx: W / 2, hz: hy - 40 * z });
const cl = (X, z, sy, Y = GY) => cm(X, z, sy - Y * z);
const light = (P) => ({ dir: P.dir, rim: P.rim, rimA: P.rimA, key: '#fff1da', keyA: 0.14 * (1 - P.night), amb: '#2a2048', ambA: 0.25 * P.night, shadow: '#24182a', tex: 0.12 });
function bodyPt(a, p) {
  const P = a.pose, hip = P.hip, lean = P.lean || 0, f = a.facing, s = MH * (a.sc || 1);
  const q = [p[0] + hip[0], p[1] + hip[1] + 0.5], dx = q[0] - hip[0], dy = q[1] - hip[1], c = Math.cos(lean), sn = Math.sin(lean);
  const r = [hip[0] + dx * c - dy * sn, hip[1] + dx * sn + dy * c];
  return [a.X + f * r[0] * s, a.Y + r[1] * s];
}
function toLocal(a, X, Y) { const s = MH * (a.sc || 1), f = Math.sign(a.facing) || 1; return [((X - a.X) / s) * f, (Y - a.Y) / s]; }
function handScr(a, i) { const h = a.pose._hands?.[i] || a.pose.hands[i]; return [a.sx + a.facing * h[0] * a.s, a.sy + h[1] * a.s]; }
const P2 = (cam, X, Y) => K.proj(cam, X, Y, 1);

// ------------------------------------------------------------------ the village (world X; facades stand on BASE)
const FACS = [
  { x0: -2320, w: 400, h: 480, col: '#d2b08a', par: 'round', seed: 28, wins: [[110, -360, 'square'], [290, -360, 'square']], door: { x: 150, w: 100, h: 190, k: 'wood', col: '#7a5236' } },
  { x0: -1920, w: 400, h: 520, col: '#cfa985', par: 'crenel', seed: 29, wins: [[200, -400, 'lattice', 170, 130], [80, -200, 'slit']], door: { x: 270, w: 96, h: 184, k: 'wood', col: '#6d4a30' } },
  { x0: -1520, w: 460, h: 430, col: '#d6b48e', par: 'crenel', seed: 30, kind: 'homeR', wins: [[92, -320, 'arch', 0, 0, '#3f6e7a'], [368, -320, 'arch', 0, 0, '#3f6e7a']], door: { x: 178, w: 104, h: 212, k: 'anim', col: '#3f6e7a' } },
  { x0: -1060, w: 400, h: 520, col: '#cfa77c', par: 'flat', seed: 31, wins: [[200, -420, 'lattice', 150, 110], [80, -200, 'slit'], [320, -200, 'slit']], door: { x: 150, w: 96, h: 186, k: 'wood', col: '#6d4a30' } },
  { x0: -660, w: 220, h: 250, col: '#cba882', par: 'round', seed: 32, kind: 'wall' },
  { x0: -440, w: 420, h: 480, col: '#d2b08a', par: 'round', seed: 33, wins: [[110, -360, 'square'], [310, -360, 'square']], door: { x: 160, w: 96, h: 186, k: 'wood', col: '#865c3a' } },
  { x0: -20, w: 420, h: 420, col: '#dcc4a0', par: 'flat', seed: 34, kind: 'homeO', plant: true, wins: [[90, -320, 'arch', 0, 0, '#2f6194'], [330, -320, 'arch', 0, 0, '#2f6194']], door: { x: 160, w: 100, h: 202, k: 'anim', col: '#2f6194' } },
  { x0: 400, w: 380, h: 500, col: '#d6b590', par: 'crenel', seed: 35, wins: [[90, -380, 'tri'], [290, -380, 'tri'], [190, -240, 'arch']], door: { x: 60, w: 96, h: 180, k: 'wood', col: '#7a5236' } },
  { x0: 780, w: 300, h: 330, col: '#c9a37c', par: 'hut', seed: 36, kind: 'hut', wins: [[220, -220, 'slit']], door: { x: 70, w: 90, h: 170, k: 'wood', col: '#6a4a30' } },
];
const HOME_R = FACS[2], HOME_O = FACS[6];
const RDOOR = { x: HOME_R.x0 + HOME_R.door.x, w: HOME_R.door.w, h: HOME_R.door.h, col: HOME_R.door.col };
const ODOOR = { x: HOME_O.x0 + HOME_O.door.x, w: HOME_O.door.w, h: HOME_O.door.h, col: HOME_O.door.col };
const RDX = RDOOR.x + RDOOR.w / 2, ODX = ODOOR.x + ODOOR.w / 2;
const BENCH = { x0: RDOOR.x - 190, x1: RDOOR.x - 30, h: 0.13 * MH };
const WELLX = 1960, TROUGH = { x0: 2140, x1: 2440, Y: GY - 24, h: 0.2 * MH }, PEN = { x0: 2080, x1: 2760, Y: GY - 170 };

// ------------------------------------------------------------------ painting (setup) — the facade painter of the town episodes
function wallPath(x, f, wob) {
  const w = f.w, h = f.h;
  x.beginPath(); x.moveTo(-2, 4); x.lineTo(-1, -h * 0.5);
  if (f.par === 'hut') { for (let u = 0; u <= w; u += 8) x.lineTo(u, -h + 6 * Math.sin(u / 37 + f.seed) + 4 * (K.rnd(u, f.seed) - 0.5)); }
  else { x.lineTo(2, -h + 2); for (let u = 2; u <= w - 2; u += 12) x.lineTo(u, -h + wob * (K.rnd(u, f.seed) - 0.5)); x.lineTo(w - 2, -h + 2); }
  x.lineTo(w + 1, -h * 0.5); x.lineTo(w + 2, 4); x.closePath();
}
function paintFacade(f) {
  const pad = 40, top = 90, w = f.w, h = f.h;
  const [c, x] = K.mk((w + 2 * pad) * PS, (h + top + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, (h + top) * PS);
  const col = f.col, S = f.seed;
  const g = x.createLinearGradient(0, -h, 0, 0);
  g.addColorStop(0, K.shade(col, 0.08)); g.addColorStop(0.7, col); g.addColorStop(1, K.shade(col, -0.16));
  wallPath(x, f, 3); x.fillStyle = g; x.fill();
  x.save(); wallPath(x, f, 3); x.clip();
  for (let i = 0; i < (w * h) / 260; i++) {
    const cx = K.rnd(i, S) * w, cy = -K.rnd(i, S + 1) * h;
    K.dab(x, cx, cy, 18 + K.rnd(i, S + 2) * 60, 3 + K.rnd(i, S + 3) * 7, (K.rnd(i, S + 4) - 0.5) * 0.25, K.shade(col, (K.rnd(i, S + 5) - 0.5) * 0.18), 0.32, i + S * 1000, 3);
  }
  const nPatch = f.kind === 'hut' ? 6 : f.kind === 'wall' ? 3 : 2;
  for (let p = 0; p < nPatch; p++) {
    const px = K.rr(p, S + 6, 20, w - 80), py = -K.rr(p, S + 7, 30, h - 60), pw = K.rr(p, S + 8, 40, 90), ph = K.rr(p, S + 9, 24, 50);
    x.save(); x.beginPath(); x.ellipse(px + pw / 2, py, pw / 2, ph / 2, 0, 0, K.TAU); x.clip();
    x.fillStyle = K.shade(col, -0.12); x.fillRect(px, py - ph, pw, ph * 2);
    x.strokeStyle = K.rgba(K.shade(col, -0.4), 0.55); x.lineWidth = 1.4;
    for (let r = 0; r < 5; r++) {
      const yy = py - ph / 2 + r * 11; x.beginPath(); x.moveTo(px, yy); x.lineTo(px + pw, yy); x.stroke();
      for (let b = 0; b < 5; b++) { const xx = px + ((b + (r % 2) * 0.5) * pw) / 4; x.beginPath(); x.moveTo(xx, yy); x.lineTo(xx, yy + 11); x.stroke(); }
    }
    x.restore();
  }
  const gg = x.createLinearGradient(0, -60, 0, 0); gg.addColorStop(0, K.rgba('#3a2414', 0)); gg.addColorStop(1, K.rgba('#3a2414', 0.32));
  x.fillStyle = gg; x.fillRect(-4, -60, w + 8, 64);
  for (let s = 0; s < w / 30; s++) {
    const sx = K.rr(s, S + 10, 6, w - 6), L = K.rr(s, S + 11, 30, 120);
    const sg = x.createLinearGradient(0, -h + 20, 0, -h + 20 + L); sg.addColorStop(0, K.rgba('#5a3e28', 0.16)); sg.addColorStop(1, K.rgba('#5a3e28', 0));
    x.fillStyle = sg; x.fillRect(sx, -h + 20, K.rr(s, S + 12, 3, 9), L);
  }
  const eg = x.createLinearGradient(0, 0, w, 0);
  eg.addColorStop(0, K.rgba('#fff4dc', 0.16)); eg.addColorStop(0.08, K.rgba('#fff4dc', 0)); eg.addColorStop(0.9, K.rgba('#2a1a10', 0)); eg.addColorStop(1, K.rgba('#2a1a10', 0.22));
  x.fillStyle = eg; x.fillRect(-4, -h - 10, w + 8, h + 14);
  x.restore();
  x.fillStyle = K.shade(col, 0.05);
  if (f.par === 'crenel') {
    x.fillRect(-4, -h - 8, w + 8, 12);
    for (let u = 6; u < w - 10; u += 26) { x.beginPath(); x.moveTo(u, -h - 7); x.lineTo(u + 9, -h - 26); x.lineTo(u + 18, -h - 7); x.closePath(); x.fill(); }
    x.fillStyle = K.rgba('#2a1a10', 0.2); x.fillRect(-4, -h + 4, w + 8, 5);
  } else if (f.par === 'flat') {
    x.fillRect(-6, -h - 10, w + 12, 14); x.fillStyle = K.rgba('#2a1a10', 0.22); x.fillRect(-6, -h + 4, w + 12, 5);
  } else if (f.par === 'round') {
    x.beginPath(); x.moveTo(-3, -h + 4);
    for (let u = 0; u <= w; u += 4) x.lineTo(u, -h - 6 - 5 * Math.abs(Math.sin((u / w) * Math.PI * Math.round(w / 70))));
    x.lineTo(w + 3, -h + 4); x.closePath(); x.fill();
  } else if (f.par === 'hut') {
    for (let u = -10; u < w + 12; u += 5) {
      const L = 16 + 14 * K.rnd(u, S + 20), yb = -h + 4 * Math.sin(u / 37 + S);
      x.strokeStyle = K.shade('#8a6a42', (K.rnd(u, S + 21) - 0.5) * 0.3); x.lineWidth = 3;
      x.beginPath(); x.moveTo(u, yb - 16); x.quadraticCurveTo(u + 3, yb - 4, u + (K.rnd(u, S + 22) - 0.5) * 6, yb + L - 10); x.stroke();
    }
  }
  if (f.par !== 'hut' && f.kind !== 'wall') {
    for (let u = 22; u < w - 16; u += 40) {
      x.fillStyle = K.rgba('#2a1a10', 0.25); x.fillRect(u + 2, -h + 30, 11, 10);
      x.fillStyle = '#6e4c30'; x.beginPath(); x.roundRect(u, -h + 26, 11, 9, 3); x.fill();
    }
  }
  for (const wd of f.wins || []) paintWindow(x, f, wd);
  const dr = f.door;
  if (dr) {
    const { x: dx, w: dw, h: dh } = dr, r = dw / 2;
    const arch = () => { x.beginPath(); x.moveTo(dx, 0); x.lineTo(dx, -dh + r); x.arc(dx + r, -dh + r, r, Math.PI, 0); x.lineTo(dx + dw, 0); x.closePath(); };
    x.save(); x.translate(dx + r, -dh / 2); x.scale(1.14, 1.06); x.translate(-(dx + r), dh / 2);
    arch(); x.fillStyle = K.shade(col, 0.12); x.fill(); x.restore();
    arch(); x.fillStyle = '#24170f'; x.fill();
    if (dr.k === 'wood') {
      x.save(); arch(); x.clip();
      x.fillStyle = dr.col; x.fillRect(dx, -dh - 4, dw, dh + 4);
      x.strokeStyle = K.rgba('#000000', 0.25); x.lineWidth = 1.6;
      for (let u = dx + dw / 5; u < dx + dw; u += dw / 5) { x.beginPath(); x.moveTo(u, -dh); x.lineTo(u, 0); x.stroke(); }
      x.fillStyle = K.rgba('#1a120c', 0.6);
      for (const yy of [-dh * 0.7, -dh * 0.4, -dh * 0.12]) for (let u = dx + 10; u < dx + dw - 6; u += 14) { x.beginPath(); x.arc(u, yy, 1.8, 0, K.TAU); x.fill(); }
      const sh = x.createLinearGradient(dx, 0, dx + dw, 0); sh.addColorStop(0, K.rgba('#000000', 0.28)); sh.addColorStop(0.3, K.rgba('#000000', 0)); sh.addColorStop(1, K.rgba('#000000', 0.12));
      x.fillStyle = sh; x.fillRect(dx, -dh, dw, dh);
      x.restore();
      x.fillStyle = '#3a2a1c'; x.beginPath(); x.arc(dx + dw * 0.78, -dh * 0.45, 3.2, 0, K.TAU); x.fill();
    } else {
      const ig = x.createLinearGradient(0, -dh, 0, 0); ig.addColorStop(0, '#1c120c'); ig.addColorStop(1, '#3a2618');
      x.save(); arch(); x.clip(); x.fillStyle = ig; x.fillRect(dx, -dh, dw, dh); x.restore();
    }
    x.fillStyle = K.shade(col, -0.22); x.beginPath(); x.roundRect(dx - 8, -6, dw + 16, 8, 3); x.fill();
  }
  if (f.plant) {
    const px = f.door.x + f.door.w + 34;
    x.fillStyle = '#a65a36'; x.beginPath(); x.moveTo(px - 16, -34); x.lineTo(px + 16, -34); x.lineTo(px + 11, 0); x.lineTo(px - 11, 0); x.closePath(); x.fill();
    for (let l = 0; l < 9; l++) { const a = -Math.PI / 2 + (l / 8 - 0.5) * 2.2; x.strokeStyle = l % 2 ? '#4f7a3c' : '#3d6a30'; x.lineWidth = 5; x.lineCap = 'round'; x.beginPath(); x.moveTo(px, -36); x.quadraticCurveTo(px + Math.cos(a) * 20, -36 + Math.sin(a) * 34, px + Math.cos(a) * 34, -36 + Math.sin(a) * 40); x.stroke(); }
  }
  return { c, f, X0: f.x0 - pad, Y0: BASE - h - top, w: w + 2 * pad, h: h + top + 6 };
}
function paintWindow(x, f, wd) {
  const [cx, cy, kind, ww = 0, wh = 0, shutter = '#6e4a2c'] = wd;
  const dark = '#22160e';
  let rect;
  if (kind === 'tri') {
    x.fillStyle = dark;
    for (let k = -1; k <= 1; k++) { x.beginPath(); x.moveTo(cx + k * 22 - 7, cy + 8); x.lineTo(cx + k * 22, cy - 8); x.lineTo(cx + k * 22 + 7, cy + 8); x.closePath(); x.fill(); }
    rect = [cx - 30, cy - 10, 60, 20];
  } else if (kind === 'slit') {
    x.fillStyle = dark; x.beginPath(); x.roundRect(cx - 6, cy - 22, 12, 44, [6, 6, 1, 1]); x.fill();
    rect = [cx - 6, cy - 22, 12, 44];
  } else if (kind === 'square') {
    x.fillStyle = K.shade(f.col, 0.1); x.fillRect(cx - 30, cy - 30, 60, 60);
    x.fillStyle = dark; x.fillRect(cx - 24, cy - 24, 48, 48);
    x.strokeStyle = '#5a3c24'; x.lineWidth = 3; for (let k = -1; k <= 1; k++) { x.beginPath(); x.moveTo(cx + k * 12, cy - 24); x.lineTo(cx + k * 12, cy + 24); x.stroke(); }
    x.fillStyle = '#6a4a30'; x.fillRect(cx - 30, cy + 24, 60, 6);
    rect = [cx - 24, cy - 24, 48, 48];
  } else if (kind === 'arch') {
    const w2 = 26, h2 = 62;
    x.fillStyle = K.shade(f.col, 0.1); x.beginPath(); x.roundRect(cx - w2 - 6, cy - h2 / 2 - 6, 2 * w2 + 12, h2 + 12, [w2 + 6, w2 + 6, 2, 2]); x.fill();
    x.fillStyle = dark; x.beginPath(); x.roundRect(cx - w2, cy - h2 / 2, 2 * w2, h2, [w2, w2, 1, 1]); x.fill();
    x.fillStyle = shutter;
    x.beginPath(); x.roundRect(cx - w2 - 16, cy - h2 / 2 + 10, 14, h2 - 10, 2); x.fill();
    x.beginPath(); x.roundRect(cx + w2 + 2, cy - h2 / 2 + 10, 14, h2 - 10, 2); x.fill();
    x.strokeStyle = K.rgba('#000000', 0.25); x.lineWidth = 1.2;
    for (const sx of [cx - w2 - 9, cx + w2 + 9]) for (let k = 0; k < 6; k++) { x.beginPath(); x.moveTo(sx - 5, cy - h2 / 2 + 16 + k * 8); x.lineTo(sx + 5, cy - h2 / 2 + 16 + k * 8); x.stroke(); }
    rect = [cx - w2, cy - h2 / 2, 2 * w2, h2];
  } else if (kind === 'lattice') {
    const bw = ww, bh = wh, x0 = cx - bw / 2, y0 = cy - bh / 2;
    x.fillStyle = K.rgba('#2a1a10', 0.25); x.fillRect(x0 + 6, y0 + 8, bw, bh + 6);
    x.fillStyle = '#6a4428'; x.fillRect(x0 - 6, y0 - 12, bw + 12, 12);
    x.fillStyle = '#7a5232'; x.fillRect(x0, y0, bw, bh);
    x.fillStyle = '#3a2416'; x.fillRect(x0 + 8, y0 + 8, bw - 16, bh - 22);
    x.save(); x.beginPath(); x.rect(x0 + 8, y0 + 8, bw - 16, bh - 22); x.clip();
    x.strokeStyle = '#8a6040'; x.lineWidth = 2.2;
    for (let u = -bh; u < bw + bh; u += 11) { x.beginPath(); x.moveTo(x0 + u, y0); x.lineTo(x0 + u + bh, y0 + bh); x.stroke(); x.beginPath(); x.moveTo(x0 + u + bh, y0); x.lineTo(x0 + u, y0 + bh); x.stroke(); }
    x.restore();
    x.fillStyle = '#6a4428'; x.fillRect(x0 - 4, y0 + bh - 14, bw + 8, 14);
    for (const bx of [x0 + 10, x0 + bw - 22]) { x.beginPath(); x.moveTo(bx, y0 + bh); x.lineTo(bx + 12, y0 + bh); x.lineTo(bx + 6, y0 + bh + 22); x.closePath(); x.fill(); }
    rect = [x0 + 8, y0 + 8, bw - 16, bh - 22];
  }
  if (rect) WINS.push({ X: f.x0 + rect[0] + rect[2] / 2, Y: BASE + rect[1] + rect[3] / 2, w: rect[2], h: rect[3], lit: K.rnd(WINS.length, 77) < 0.6, k: K.rnd(WINS.length, 78), kind, house: f.kind });
}

function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H); [LO, LOX] = K.mk(W / 2, H / 2);
  for (const f of FACS) SPR.push(paintFacade(f));
  let X = -3800, i = 0;
  while (X < 4400) {
    const r = K.rnd(i, 3);
    let type = r < 0.5 ? 'house' : r < 0.85 ? 'palm' : 'house2';
    if (i === 13) type = 'minaret';
    if (i === 8 || i === 24) type = 'dome';
    const w = type === 'palm' ? 60 : type === 'minaret' ? 230 : K.rr(i, 4, 140, 260);
    MID.push({ X, w, h: type === 'palm' ? K.rr(i, 5, 260, 380) : type === 'minaret' ? 150 : K.rr(i, 5, 120, 300), type, k: K.rr(i, 6, -0.07, 0.07), i });
    X += (type === 'palm' ? K.rr(i, 7, 50, 140) : w * K.rr(i, 8, 0.75, 1.05));
    i++;
  }
  for (const [lit, sh] of [['#fffaf2', '#c3cddd'], ['#ffdcb0', '#c08a96'], ['#334070', '#151c3c']]) {
    const [c, x] = K.mk(2400, 820);
    for (let i = 0; i < 15; i++) {
      const cx = K.rnd(i, 411) * 2400, cy = 140 + Math.pow(K.rnd(i, 412), 0.8) * 600, L = 260 + K.rnd(i, 413) * 520, T = 26 + K.rnd(i, 414) * 40 * (cy / 820 + 0.4);
      for (let k = 0; k < 60; k++) {
        const u = K.rnd(i * 97 + k, 405) - 0.5, v = K.rnd(i * 97 + k, 406), dx = u * L, bump = Math.cos(u * Math.PI) * T;
        const yy = cy - v * bump, col = K.mix(sh, lit, Math.pow(v, 0.7));
        for (const ox of [0, 2400, -2400]) K.dab(x, cx + dx + ox, yy, 50 + K.rnd(i * 97 + k, 407) * 140 * Math.cos(u * 2.6), 6 + 14 * K.rnd(i * 97 + k, 408), (K.rnd(i * 97 + k, 409) - 0.5) * 0.06, col, 0.35, i * 1000 + k, 4);
      }
    }
    CLOUD.push(c);
  }
  for (let j = 0; j < 64; j++) FARP.push({ X: -3800 + j * 150 + K.rr(j, 9, -40, 40), h: K.rr(j, 10, 70, 140), i: j });
}

// ------------------------------------------------------------------ sky, far land, the street
function sky(ctx, t, P, cam) {
  const hz = cam.hz;
  const g = ctx.createLinearGradient(0, Math.min(0, hz - 1500), 0, hz);
  g.addColorStop(0, P.top); g.addColorStop(0.5, P.mid); g.addColorStop(0.86, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, Math.max(0, hz + 2));
  ctx.fillStyle = P.hor; ctx.fillRect(0, hz, W, H - hz);
  if (P.star > 0.01) K.stars(ctx, t, { n: 200, y0: 0, y1: hz - 60, a: P.star, seed: 37, ox: -cam.x * 0.02 });
  if (P.sunA > 0.01) {
    const sx = P.sunX * W - cam.x * 0.02, sy = hz - P.sunY;
    K.sun(ctx, sx, sy, 34, P.sunA * K.clamp((hz + 30 - sy) / 120), { col: '#fff4d8', halo: K.mix('#ffd9a0', '#ff9a5a', P.gold) });
  }
  const w = 2400, h = 820, sc = 1 + (cam.z - 1) * 0.04, y = hz - 230 - h * sc, off = -(((t * 9 + cam.x * 0.04) % w) + w) % w;
  const wn = P.night, wg = P.gold * (1 - wn);
  ctx.save();
  for (const [c, a] of [[CLOUD[0], 0.85 * (1 - wn) * (1 - wg * 0.6)], [CLOUD[1], 0.85 * wg], [CLOUD[2], 0.7 * wn]]) {
    if (a <= 0.01) continue;
    ctx.globalAlpha = a;
    for (let x = off; x < W; x += w * sc) ctx.drawImage(c, x, y, w * sc + 1, h * sc);
  }
  ctx.restore();
}
function palm(ctx, x, y, h, sway, col, trunkCol) {
  ctx.save(); ctx.strokeStyle = trunkCol || col; ctx.lineCap = 'round';
  ctx.lineWidth = Math.max(1.5, h * 0.045);
  const tx = x + sway * h * 0.12, ty = y - h;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + sway * h * 0.02, y - h * 0.5, tx, ty); ctx.stroke();
  ctx.fillStyle = col;
  for (let k = 0; k < 8; k++) {
    const a = -Math.PI / 2 + (k / 7 - 0.5) * 3.4 + sway * 0.08, L = h * (0.34 + 0.06 * (k % 3));
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.6 + L * 0.25;
    ctx.beginPath(); ctx.moveTo(tx, ty);
    ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.6, ty + Math.sin(a) * L * 0.6 - L * 0.12, ex, ey);
    ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.5, ty + Math.sin(a) * L * 0.5 + L * 0.02, tx, ty + 2); ctx.fill();
  }
  ctx.restore();
}
function far(ctx, cam, P) {
  const hz = cam.hz, zp = 1 + (cam.z - 1) * 0.08;
  ctx.fillStyle = P.far; ctx.beginPath(); ctx.moveTo(0, hz + 4);
  for (let sx = 0; sx <= W + 10; sx += 10) { const X = (sx - cam.cx) / zp + cam.x * 0.08; ctx.lineTo(sx, hz - (40 + 90 * K.fbm1(X / 700, 5, 3) + 40 * K.fbm1(X / 210, 6, 2)) * zp); }
  ctx.lineTo(W, hz + 4); ctx.closePath(); ctx.fill();
  K.haze(ctx, hz - 10, 70, P.hazeC, P.hazeA);
  const zp2 = 1 + (cam.z - 1) * 0.22;
  const col = K.mix(P.far, P.mid1, 0.5);
  for (const p of FARP) {
    const sx = cam.cx + (p.X - cam.x * 0.22) * zp2; if (sx < -60 || sx > W + 60) continue;
    palm(ctx, sx, hz + 6, p.h * zp2, 0.6 * Math.sin(p.i), col);
  }
}
function midTown(ctx, cam, t, P) {
  const p = 0.5, zp = 1 + (cam.z - 1) * p, base = cam.hz + 30 * zp;
  for (const m of MID) {
    const sx = cam.cx + (m.X - cam.x * p) * zp, w = m.w * zp;
    if (sx + w < -80 || sx > W + 80) continue;
    const col = K.shade(P.mid1, m.k), h = m.h * zp;
    ctx.fillStyle = col;
    if (m.type === 'palm') { palm(ctx, sx, base, h, 0.5 * Math.sin(t * 0.7 + m.i), K.shade(K.mix(P.mid1, '#4a5a3a', 0.25 * (1 - P.night)), m.k), col); continue; }
    ctx.fillRect(sx, base - h, w, h + 4);
    if (m.type === 'minaret') {
      const cxm = sx + w / 2, b0 = base - h, mh = 300 * zp, w0 = 40 * zp, w1 = 30 * zp, lc = K.shade(col, 0.07);
      ctx.fillStyle = lc; ctx.beginPath(); ctx.moveTo(cxm - w0 / 2, b0); ctx.lineTo(cxm - w1 / 2, b0 - mh); ctx.lineTo(cxm + w1 / 2, b0 - mh); ctx.lineTo(cxm + w0 / 2, b0); ctx.closePath(); ctx.fill();
      ctx.fillRect(cxm - w1 / 2 - 12 * zp, b0 - mh - 8 * zp, w1 + 24 * zp, 9 * zp);
      ctx.fillRect(cxm - w1 * 0.38, b0 - mh - 70 * zp, w1 * 0.76, 62 * zp);
      ctx.beginPath(); ctx.moveTo(cxm - w1 * 0.45, b0 - mh - 70 * zp); ctx.quadraticCurveTo(cxm - w1 * 0.4, b0 - mh - 100 * zp, cxm, b0 - mh - 112 * zp); ctx.quadraticCurveTo(cxm + w1 * 0.4, b0 - mh - 100 * zp, cxm + w1 * 0.45, b0 - mh - 70 * zp); ctx.closePath(); ctx.fill();
      ctx.fillStyle = col;
    }
    if (m.type === 'dome') { ctx.beginPath(); ctx.ellipse(sx + w / 2, base - h, w * 0.32, w * 0.3, 0, Math.PI, 0); ctx.fill(); }
    for (let u = 4 * zp; u < w - 8 * zp; u += 18 * zp) { ctx.beginPath(); ctx.moveTo(sx + u, base - h); ctx.lineTo(sx + u + 6 * zp, base - h - 12 * zp); ctx.lineTo(sx + u + 12 * zp, base - h); ctx.fill(); }
    const nw = Math.max(1, Math.floor(w / (60 * zp)));
    for (let k = 0; k < nw; k++) {
      const wx = sx + (k + 0.5) * (w / nw), wy = base - h * 0.62, lit = K.rnd(m.i * 7 + k, 91) < 0.5;
      ctx.fillStyle = K.mix(K.shade(col, -0.25), '#ffc070', lit ? P.win : 0); ctx.fillRect(wx - 4 * zp, wy - 8 * zp, 8 * zp, 14 * zp);
      if (lit && P.win > 0.05) K.glow(ctx, wx, wy, 22 * zp, '#ffb860', 0.35 * P.win);
    }
  }
  K.haze(ctx, base - 30 * zp, 90 * zp, P.hazeC, P.hazeA * 0.8);
}
// the date palms of the grove beyond the village (behind the well and the pen)
const GROVE = [[1080, 520], [1300, 600], [1520, 540], [1760, 640], [2010, 560], [2280, 620], [2540, 580], [2800, 640], [3050, 560], [960, 470]];
function grove(ctx, cam, t, P) {
  // fields between the gardens and the horizon (furrows)
  {
    const [fx0, fy1] = P2(cam, 960, BASE), [fx1] = P2(cam, 3600, BASE), fy0 = cam.hz;
    if (fx1 > 0 && fx0 < W && fy1 > fy0) {
      const g = ctx.createLinearGradient(0, fy0, 0, fy1); g.addColorStop(0, K.mix('#a9a27a', P.hazeC, 0.55)); g.addColorStop(1, K.mix('#b49a6c', P.hazeC, 0.2 + 0.4 * P.night));
      ctx.fillStyle = g; ctx.fillRect(Math.max(-10, fx0), fy0, Math.min(W + 10, fx1) - Math.max(-10, fx0), fy1 - fy0);
      ctx.strokeStyle = K.rgba('#6a5a3a', 0.16); ctx.lineWidth = 2;
      for (let k = 1; k < 9; k++) { const yy = fy0 + (fy1 - fy0) * Math.pow(k / 9, 1.6); ctx.beginPath(); ctx.moveTo(Math.max(0, fx0), yy); ctx.lineTo(Math.min(W, fx1), yy); ctx.stroke(); }
    }
  }
  const p = 0.85, zp = 1 + (cam.z - 1) * p, base = cam.hy + (BASE - 20) * zp;
  for (const [X, h] of GROVE) {
    const sx = cam.cx + (X - cam.x * p) * zp; if (sx < -300 || sx > W + 300) continue;
    palm(ctx, sx, base, h * zp, 0.5 * Math.sin(t * 0.8 + X), K.mix('#4e6a3a', P.hazeC, 0.25 + 0.4 * P.night), K.mix('#6a5038', P.hazeC, 0.25 + 0.4 * P.night));
  }
  // a low mud wall around the gardens
  const [x0, y0] = P2(cam, 980, BASE + 2), [x1] = P2(cam, 3400, BASE);
  if (x1 > 0 && x0 < W) { ctx.fillStyle = K.mix('#b48e66', P.hazeC, 0.12 + 0.4 * P.night); ctx.fillRect(Math.max(-10, x0), y0 - 70 * cam.z, Math.min(W + 10, x1) - Math.max(-10, x0), 70 * cam.z); }
}
function ground(ctx, cam, t, P) {
  const yb = P2(cam, 0, BASE)[1];
  const g = ctx.createLinearGradient(0, yb, 0, H);
  g.addColorStop(0, K.shade(P.ground, 0.04)); g.addColorStop(0.35, P.ground); g.addColorStop(1, P.groundD);
  ctx.fillStyle = g; ctx.fillRect(0, yb - 2, W, H - yb + 2);
  const z = cam.z, Xa = cam.x - cam.cx / z - 100, Xb = cam.x + (W - cam.cx) / z + 100;
  for (let i = Math.floor(Xa / 34); i < Xb / 34; i++) {
    const X = i * 34 + K.rr(i, 55, 0, 30), Y = BASE + 24 + Math.pow(K.rnd(i, 56), 1.3) * 520;
    const [px, py] = P2(cam, X, Y), r = (2 + 5 * K.rnd(i, 57)) * z;
    if (py > H + 10) continue;
    ctx.fillStyle = K.rgba(K.rnd(i, 58) < 0.5 ? '#6a4a30' : '#f4e2c4', 0.3 + 0.2 * K.rnd(i, 59));
    ctx.beginPath(); ctx.ellipse(px, py, r * 1.6, r * 0.7, 0, 0, K.TAU); ctx.fill();
  }
  for (const [Y, a] of [[BASE + 110, 0.12], [BASE + 150, 0.08]]) {
    ctx.strokeStyle = K.rgba('#6a4a30', a); ctx.lineWidth = 6 * z; ctx.beginPath();
    for (let sx = -20; sx <= W + 20; sx += 20) { const X = (sx - cam.cx) / z + cam.x; const yy = P2(cam, X, Y + 6 * Math.sin(X / 300))[1]; sx === -20 ? ctx.moveTo(sx, yy) : ctx.lineTo(sx, yy); }
    ctx.stroke();
  }
  const ao = ctx.createLinearGradient(0, yb - 4, 0, yb + 34 * z); ao.addColorStop(0, K.rgba('#2a1608', 0.4)); ao.addColorStop(1, K.rgba('#2a1608', 0));
  ctx.fillStyle = ao; ctx.fillRect(0, yb - 4, W, 38 * z + 4);
}
function facades(ctx, cam) {
  ctx.imageSmoothingQuality = 'high';
  for (const s of SPR) {
    const [sx, sy, z] = P2(cam, s.X0, s.Y0), w = s.w * z, h = s.h * z;
    if (sx > W || sx + w < 0) continue;
    ctx.drawImage(s.c, sx, sy, w, h);
  }
}
// a house door that opens inward (the leaf narrows towards its hinge); a lamp glows inside in the evening
function doorLeaf(ctx, cam, Dd, open, lamp = 0) {
  const [dx0, dy0, z] = P2(cam, Dd.x, BASE - Dd.h), [dx1, dy1] = P2(cam, Dd.x + Dd.w, BASE);
  if (dx1 < -50 || dx0 > W + 50) return;
  const w = (dx1 - dx0) * (1 - 0.82 * open), r = (dx1 - dx0) / 2;
  ctx.save(); ctx.beginPath(); ctx.moveTo(dx0, dy1); ctx.lineTo(dx0, dy0 + r); ctx.arc(dx0 + r, dy0 + r, r, Math.PI, 0); ctx.lineTo(dx1, dy1); ctx.closePath(); ctx.clip();
  if (open > 0.01) { const g = ctx.createRadialGradient(dx0 + r, dy1 - r, 10, dx0 + r, dy1 - r, r * 3); g.addColorStop(0, K.mix('#6a4428', '#ffb860', lamp)); g.addColorStop(1, K.mix('#22150d', '#7a4a24', lamp)); ctx.fillStyle = g; ctx.fillRect(dx0, dy0, dx1 - dx0, dy1 - dy0); }
  ctx.fillStyle = Dd.col; ctx.fillRect(dx0, dy0, w, dy1 - dy0);
  ctx.fillStyle = K.rgba('#000000', 0.12 + 0.3 * open); ctx.fillRect(dx0, dy0, w, dy1 - dy0);
  ctx.strokeStyle = K.rgba('#10202a', 0.5); ctx.lineWidth = 2 * z;
  for (let k = 1; k < 4; k++) { const u = dx0 + (w * k) / 4; ctx.beginPath(); ctx.moveTo(u, dy0); ctx.lineTo(u, dy1); ctx.stroke(); }
  ctx.fillStyle = '#d8c08a'; for (const yy of [0.3, 0.55, 0.8]) for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.arc(dx0 + w * (0.15 + k * 0.23), dy0 + (dy1 - dy0) * yy, 2.2 * z, 0, K.TAU); ctx.fill(); }
  ctx.restore();
  if (lamp > 0.02 && open > 0.05) K.glow(ctx, (dx0 + dx1) / 2, dy1 - (dy1 - dy0) * 0.35, (dx1 - dx0) * 1.6, '#ffb45a', 0.5 * lamp * open);
}
function bench(ctx, cam) {
  const [x0, yTop, z] = P2(cam, BENCH.x0, GY - 12 - BENCH.h), [x1, yBot] = P2(cam, BENCH.x1, GY - 6);
  if (x1 < -50 || x0 > W + 50) return;
  const [, yBack] = P2(cam, 0, BASE + 4);
  ctx.fillStyle = '#b8936a'; ctx.beginPath(); ctx.moveTo(x0 + 10 * z, yBack); ctx.lineTo(x1 - 10 * z, yBack); ctx.lineTo(x1, yTop); ctx.lineTo(x0, yTop); ctx.closePath(); ctx.fill();
  const g = ctx.createLinearGradient(0, yTop, 0, yBot); g.addColorStop(0, '#c9a57c'); g.addColorStop(1, '#9c7852');
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(x0, yTop, x1 - x0, yBot - yTop, 4 * z); ctx.fill();
  ctx.fillStyle = '#dcbb92'; ctx.fillRect(x0, yTop - 3 * z, x1 - x0, 6 * z);
  ctx.fillStyle = '#8e3a2e'; ctx.fillRect(x0 + 20 * z, yTop - 5 * z, (x1 - x0) - 40 * z, 7 * z);
}
// a palm in the lane (between the wall and the next house)
function lanePalm(ctx, cam, t, P, X, Y, hh = 640) {
  const [px, py, z] = P2(cam, X, Y), h = hh * z;
  if (px < -500 || px > W + 500) return;
  const sway = Math.sin(t * 0.8 + X) * 0.5 + Math.sin(t * 1.9) * 0.2;
  const trunk = K.mix('#7a5a3c', '#22202e', P.night), leaf = K.mix('#4f6a3a', '#141c26', P.night), leafD = K.shade(leaf, -0.25);
  const tx = px + 18 * z + sway * 6 * z, ty = py - h;
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = trunk; ctx.lineWidth = 26 * z;
  ctx.beginPath(); ctx.moveTo(px, py); ctx.quadraticCurveTo(px + 30 * z, py - h * 0.5, tx, ty); ctx.stroke();
  ctx.strokeStyle = K.rgba('#000000', 0.22); ctx.lineWidth = 3 * z;
  for (let k = 1; k < 14; k++) { const u = k / 14, cx = K.lerp(px, tx, u) + Math.sin(u * Math.PI) * 18 * z, cy = K.lerp(py, ty, u); ctx.beginPath(); ctx.moveTo(cx - 12 * z, cy); ctx.lineTo(cx + 12 * z, cy - 5 * z); ctx.stroke(); }
  for (let k = 0; k < 11; k++) {
    const a = -Math.PI / 2 + (k / 10 - 0.5) * 3.6 + sway * 0.05 * (k % 2 ? 1 : -1), L = (170 + 40 * (k % 3)) * z;
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.55 + L * 0.32;
    ctx.fillStyle = k % 2 ? leaf : leafD;
    ctx.beginPath(); ctx.moveTo(tx, ty);
    ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.6, ty + Math.sin(a) * L * 0.6 - L * 0.16, ex, ey);
    ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.5, ty + Math.sin(a) * L * 0.5 + L * 0.03, tx, ty + 4 * z); ctx.fill();
  }
  ctx.restore();
}
function windows(ctx, cam, t, P) {
  if (P.win <= 0.02) return;
  for (const w of WINS) {
    const home = w.house === 'homeR';
    if (!w.lit && !home) continue;
    const [wx, wy, z] = P2(cam, w.X, w.Y); if (wx < -100 || wx > W + 100) continue;
    const fl = 0.85 + 0.15 * Math.sin(t * (2 + 3 * w.k) + w.k * 9), on = P.win * (home ? K.sstep(57.5, 59.0, t) : K.sstep(w.k * 0.6, w.k * 0.6 + 0.3, P.win + 0.25));
    if (on <= 0.01) continue;
    const rw = w.w * z * 0.8, rh = w.h * z * 0.8;
    ctx.save(); ctx.globalAlpha = 0.78 * on * fl; ctx.fillStyle = '#ffc878'; ctx.fillRect(wx - rw / 2, wy - rh / 2, rw, rh); ctx.restore();
    K.glow(ctx, wx, wy, 90 * z, '#ffb25a', 0.42 * on * fl);
  }
}
function grade(ctx, P) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.gradeA; ctx.fillStyle = P.grade; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function soft(dst, q, fn) {
  LOX.setTransform(1, 0, 0, 1, 0, 0); LOX.globalAlpha = 1; LOX.globalCompositeOperation = 'source-over'; LOX.clearRect(0, 0, LO.width, LO.height);
  LOX.setTransform(q, 0, 0, q, 0, 0); fn(LOX); LOX.setTransform(1, 0, 0, 1, 0, 0);
  dst.save(); dst.imageSmoothingEnabled = true; dst.imageSmoothingQuality = 'high';
  dst.drawImage(LO, 0, 0, W * q, H * q, 0, 0, W, H); dst.restore();
}
function castShadow(ctx, sx, sy, s, P, al = 1) {
  const L = P.shadowL;
  if (L <= 0.05) return;
  ctx.save(); ctx.globalAlpha = 0.2 * Math.min(1, L) * al;
  ctx.translate(sx, sy); ctx.transform(1, 0, -P.dir * L * 0.9, 0.12, 0, 0);
  ctx.drawImage(K.glowSprite('#1a0e06'), -s * 0.16, -s * 1.0, s * 0.32, s * 1.0);
  ctx.restore();
}
function man(ctx, cam, a, P) {
  const [x, y, z] = P2(cam, a.X, a.Y), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  a.sx = x; a.sy = y; a.s = s;
  if (x < -s || x > W + s || al <= 0.01) return a;
  castShadow(ctx, x, y, s, P, al);
  K.figure(ctx, x, y, s, a.facing, a.pose, a.look, light(P), { shadowA: 0.42 * al, alpha: al });
  return a;
}

// ------------------------------------------------------------------ props and animals
// a sparrow (s = its length in px): perched / pecking / flying
function sparrow(ctx, x, y, s, f, mode, ph) {
  ctx.save(); ctx.translate(x, y); ctx.scale(f, 1);
  if (mode === 'fly') {
    const flap = Math.sin(ph * K.TAU * 6);
    ctx.fillStyle = '#7a5a40'; ctx.beginPath(); ctx.ellipse(0, 0, s * 0.42, s * 0.16, -0.1, 0, K.TAU); ctx.fill();
    ctx.fillStyle = '#5a4030'; ctx.beginPath(); ctx.moveTo(-s * 0.35, 0); ctx.lineTo(-s * 0.68, -s * 0.06); ctx.lineTo(-s * 0.66, s * 0.08); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#4a3426'; ctx.beginPath(); ctx.arc(s * 0.38, -s * 0.06, s * 0.15, 0, K.TAU); ctx.fill();
    ctx.fillStyle = '#8a6a4a';
    for (const side of [1, -1]) { ctx.beginPath(); ctx.moveTo(-s * 0.05, -s * 0.05); ctx.quadraticCurveTo(-s * 0.1, -s * (0.1 + 0.55 * flap * side), -s * 0.32, -s * (0.05 + 0.6 * flap * side)); ctx.lineTo(s * 0.12, -s * 0.04); ctx.closePath(); ctx.fill(); }
    ctx.restore(); return;
  }
  const peck = mode === 'peck' ? Math.max(0, Math.sin(ph * K.TAU * 1.6)) ** 3 : 0, look = mode === 'perch' ? 0.15 * Math.sin(ph * 2.3) : 0;
  ctx.globalAlpha = 0.3; ctx.drawImage(K.glowSprite('#000000'), -s * 0.45, -s * 0.06, s * 0.9, s * 0.14); ctx.globalAlpha = 1;
  ctx.strokeStyle = '#8a5a3a'; ctx.lineWidth = Math.max(1, s * 0.05); ctx.beginPath(); ctx.moveTo(-s * 0.02, -s * 0.18); ctx.lineTo(-s * 0.04, 0); ctx.moveTo(s * 0.08, -s * 0.18); ctx.lineTo(s * 0.1, 0); ctx.stroke();
  ctx.fillStyle = '#5a4030'; ctx.beginPath(); ctx.moveTo(-s * 0.32, -s * 0.34); ctx.lineTo(-s * 0.66, -s * 0.46); ctx.lineTo(-s * 0.62, -s * 0.3); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#8a6a4a'; ctx.beginPath(); ctx.ellipse(0, -s * 0.34, s * 0.36, s * 0.2, -0.15, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#e4d4bc'; ctx.beginPath(); ctx.ellipse(s * 0.06, -s * 0.26, s * 0.22, s * 0.1, -0.1, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#6a4a34'; ctx.beginPath(); ctx.ellipse(-s * 0.08, -s * 0.38, s * 0.24, s * 0.11, -0.25, 0, K.TAU); ctx.fill();
  const hx = s * 0.3 + peck * s * 0.1, hy = -s * 0.46 + peck * s * 0.36;
  ctx.fillStyle = '#7a5a40'; ctx.beginPath(); ctx.arc(hx, hy, s * 0.14, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#4a3426'; ctx.beginPath(); ctx.arc(hx - s * 0.02, hy - s * 0.06, s * 0.1, Math.PI, K.TAU); ctx.fill();
  ctx.fillStyle = '#d8b070'; ctx.beginPath(); ctx.moveTo(hx + s * 0.12, hy - s * 0.02 + look * s * 0.2); ctx.lineTo(hx + s * 0.24, hy + s * 0.02 + look * s * 0.2); ctx.lineTo(hx + s * 0.12, hy + s * 0.05); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// the sparrows' day: on the roof at dawn, down to the grain, pecking; back to the roof at twilight
const NB = 8;
const ROOF_Y = BASE - HOME_R.h - 10;
function birdAt(i, t) {
  const perch = [HOME_R.x0 + 40 + i * 52, ROOF_Y], g = [RDX + 120 + i * 34 + 30 * K.rnd(i, 4), GY + 30 + 70 * K.rnd(i, 5)];
  const t0 = 12.95 + i * 0.11, t1 = t0 + 0.75;
  if (t < t0) {
    const hop = Math.max(0, Math.sin(t * 1.3 + i * 2.2)) ** 18;
    return { X: perch[0] + 12 * Math.sin(t * 0.4 + i), Y: perch[1], depth: BASE + 1, mode: 'perch', f: Math.sin(t * 0.37 + i * 1.7) > 0 ? 1 : -1, lift: hop * 14, ph: t + i };
  }
  if (t < t1) {
    const u = K.prog(t, t0, t1), e = K.ease.inOutSine(u);
    return { X: K.lerp(perch[0], g[0], e), Y: K.lerp(perch[1], g[1], u * u), depth: K.lerp(BASE + 1, g[1], u), mode: 'fly', f: 1, lift: 60 * Math.sin(Math.PI * u), ph: t * 1.3 + i };
  }
  // twilight: as he comes home along the lane they flutter up from the ground to his roof, one after another
  const tr0 = 54.3 + i * 0.17 + 0.15 * K.rnd(i, 6), tr1 = tr0 + 0.95 + 0.4 * K.rnd(i, 7);
  const wander = (tt) => 22 * Math.sin(tt * 0.31 + i * 1.3);
  if (t < tr0) {
    const hop = Math.max(0, Math.sin(t * 1.1 + i * 2.7)) ** 14;
    return { X: g[0] + wander(t), Y: g[1], depth: g[1], mode: 'peck', f: Math.cos(t * 0.31 + i * 1.3) > 0 ? 1 : -1, lift: hop * 10, ph: t + i * 0.4 };
  }
  if (t < tr1) {
    const u = K.prog(t, tr0, tr1), e = K.ease.inOutSine(u), from = [g[0] + wander(tr0), g[1]];
    const X = K.lerp(from[0], perch[0], e), Y = K.lerp(from[1], perch[1], Math.sqrt(u));
    return { X, Y, depth: K.lerp(g[1], BASE + 1, u), mode: 'fly', f: perch[0] < from[0] ? -1 : 1, lift: (90 + 40 * K.rnd(i, 8)) * Math.sin(Math.PI * u), ph: t * 1.3 + i };
  }
  const hop = Math.max(0, Math.sin(t * 1.3 + i * 2.2)) ** 18;
  return { X: perch[0] + 8 * Math.sin(t * 0.4 + i), Y: perch[1], depth: BASE + 1, mode: 'perch', f: Math.sin(t * 0.37 + i * 1.7) > 0 ? 1 : -1, lift: hop * 12, ph: t + i };
}
function birds(ctx, cam, t, list) {
  for (let i = 0; i < NB; i++) {
    const b = birdAt(i, t);
    list.push({ Y: b.depth, f: () => { const [x, y, z] = P2(cam, b.X, b.Y); if (x < -60 || x > W + 60) return; sparrow(ctx, x, y - b.lift * z, (b.mode === 'fly' ? 48 : 40) * z, b.f, b.mode, b.ph); } });
  }
}
// the grain he throws: two handfuls; each grain flies on an arc to its place, then lies there (and is eaten)
function grainOf(k, R0) {
  const throwT = k < 22 ? 12.55 : 13.95, X0 = R0[0], Y0 = R0[1];
  const gx = RDX + 110 + K.rnd(k, 41) * 330, gy = GY + 20 + K.rnd(k, 42) * 90;
  return { t0: throwT + K.rnd(k, 43) * 0.12, dur: 0.45 + K.rnd(k, 44) * 0.3, from: [X0, Y0], to: [gx, gy] };
}
function grains(ctx, cam, t, R0) {
  if (t < 12.5 || t > 40) return;
  ctx.save(); ctx.fillStyle = '#e8cf8a';
  for (let k = 0; k < 44; k++) {
    const g = grainOf(k, R0);
    if (t < g.t0) continue;
    const u = K.prog(t, g.t0, g.t0 + g.dur), X = K.lerp(g.from[0], g.to[0], u), Y = K.lerp(g.from[1], g.to[1], u) - Math.sin(Math.PI * u) * 70;
    const eaten = K.sstep(15.0 + K.rnd(k, 45) * 6, 16.0 + K.rnd(k, 45) * 6, t);
    if (eaten >= 1) continue;
    const [x, y, z] = P2(cam, X, Y);
    ctx.globalAlpha = 1 - eaten; ctx.fillStyle = '#6a4a22'; ctx.beginPath(); ctx.ellipse(x + 0.8 * z, y + 0.8 * z, 4.4 * z, 2.8 * z, 0.4, 0, K.TAU); ctx.fill();
    ctx.fillStyle = '#f2dc96'; ctx.beginPath(); ctx.ellipse(x, y, 4.2 * z, 2.6 * z, 0.4, 0, K.TAU); ctx.fill();
  }
  ctx.restore();
}
// the old man's bundle of firewood (centre x, y; L = length px; rot)
function firewood(ctx, x, y, L, rot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.lineCap = 'round';
  for (let k = 0; k < 9; k++) {
    const oy = (k / 8 - 0.5) * L * 0.24, l = L * (0.82 + 0.18 * K.rnd(k, 61)), ox = (K.rnd(k, 62) - 0.5) * L * 0.1;
    ctx.strokeStyle = K.shade('#7a5434', (K.rnd(k, 63) - 0.5) * 0.4); ctx.lineWidth = L * (0.05 + 0.025 * K.rnd(k, 64));
    ctx.beginPath(); ctx.moveTo(-l / 2 + ox, oy); ctx.lineTo(l / 2 + ox, oy + (K.rnd(k, 65) - 0.5) * L * 0.04); ctx.stroke();
    ctx.strokeStyle = K.rgba('#f0d8b0', 0.35); ctx.lineWidth = L * 0.012; ctx.beginPath(); ctx.moveTo(-l / 2 + ox, oy - L * 0.012); ctx.lineTo(l / 2 + ox, oy - L * 0.012); ctx.stroke();
    ctx.fillStyle = '#c8a070'; ctx.beginPath(); ctx.arc(l / 2 + ox, oy, L * 0.025, 0, K.TAU); ctx.fill();
  }
  ctx.strokeStyle = '#3a2a18'; ctx.lineWidth = L * 0.03;
  for (const u of [-0.22, 0.22]) { ctx.beginPath(); ctx.moveTo(u * L, -L * 0.15); ctx.lineTo(u * L + L * 0.02, L * 0.15); ctx.stroke(); }
  ctx.restore();
}
// a grain sack (centre x, y; s = body height px; rot)
function sackP(ctx, x, y, s, rot = 0, col = '#c8a874') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  const rx = 0.13 * s, ry = 0.09 * s;
  const g = ctx.createLinearGradient(0, -ry, 0, ry); g.addColorStop(0, K.shade(col, 0.12)); g.addColorStop(1, K.shade(col, -0.2));
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = K.rgba('#5a4020', 0.45); ctx.lineWidth = Math.max(1, s * 0.006);
  ctx.beginPath(); ctx.moveTo(-rx * 0.6, -ry * 0.3); ctx.quadraticCurveTo(0, -ry * 0.1, rx * 0.6, -ry * 0.35); ctx.stroke();
  ctx.fillStyle = K.shade(col, -0.25); ctx.beginPath(); ctx.ellipse(rx * 0.92, -ry * 0.2, rx * 0.14, ry * 0.3, 0.3, 0, K.TAU); ctx.fill();
  ctx.restore();
}
// the donkey (walks; braces its legs when overloaded; lifts its head when lightened); returns anchor points
function donkey(ctx, x, y, s, facing, t, st, P) {
  const cw = Math.ceil(s * 1.7), ch = Math.ceil(s * 1.25), ox = cw * 0.5, oy = ch - s * 0.05;
  if (!DKC || DKC.width < cw || DKC.height < ch) [DKC, DKX] = K.mk(Math.max(cw, DKC?.width || 0), Math.max(ch, DKC?.height || 0));
  const c = DKX;
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.clearRect(0, 0, DKC.width, DKC.height);
  c.setTransform(s, 0, 0, s, ox, oy); c.lineCap = 'round'; c.lineJoin = 'round';
  const col = '#8e8a86', dark = '#6a6662', light2 = '#cfc8bc', ph = st.ph || 0, amp = st.amp || 0, brace = st.brace || 0, sag = st.sag || 0;
  const leg = (hx, q, far) => {
    const cl = far ? dark : col, sw = Math.sin(q * K.TAU) * 0.07 * amp, lift = Math.max(0, Math.cos(q * K.TAU)) * 0.04 * amp;
    const fx = hx + sw + brace * (hx > 0 ? 0.05 : -0.05);
    c.strokeStyle = cl; c.lineWidth = 0.055; c.beginPath(); c.moveTo(hx, -0.44 + sag * 0.03); c.lineTo((hx + fx) / 2 + 0.01, -0.22 - lift); c.stroke();
    c.lineWidth = 0.04; c.beginPath(); c.moveTo((hx + fx) / 2 + 0.01, -0.22 - lift); c.lineTo(fx, -0.03 - lift); c.stroke();
    c.fillStyle = '#2a2622'; c.beginPath(); c.roundRect(fx - 0.025, -0.045 - lift, 0.05, 0.045, 0.01); c.fill();
  };
  leg(0.22, ph + 0.5, true); leg(-0.2, ph, true);
  const sw = Math.sin(t * 2.4) * 0.12 + Math.sin(t * 5.1) * 0.04;
  c.strokeStyle = dark; c.lineWidth = 0.02; c.beginPath(); c.moveTo(-0.33, -0.58); c.quadraticCurveTo(-0.4 + sw * 0.3, -0.45, -0.38 + sw, -0.3); c.stroke();
  c.fillStyle = '#3a3430'; c.beginPath(); c.ellipse(-0.38 + sw, -0.28, 0.02, 0.05, sw, 0, K.TAU); c.fill();
  const bob = 0.01 * Math.sin(ph * K.TAU * 2) * amp;
  c.fillStyle = col; c.beginPath(); c.ellipse(-0.02, -0.55 + bob + sag * 0.025, 0.34, 0.15, 0, 0, K.TAU); c.fill();
  c.fillStyle = light2; c.beginPath(); c.ellipse(-0.02, -0.46 + bob + sag * 0.025, 0.26, 0.06, 0, 0, K.TAU); c.fill();
  const dip = st.dip ?? 0, hx = 0.44 + dip * 0.05, hy = -0.78 + dip * 0.3 + bob;
  c.fillStyle = col; c.beginPath(); c.moveTo(0.2, -0.66 + bob); c.quadraticCurveTo(0.34, -0.8 + dip * 0.15, hx - 0.02, hy - 0.04); c.lineTo(hx + 0.04, hy + 0.06); c.quadraticCurveTo(0.34, -0.56 + dip * 0.1, 0.24, -0.46 + bob); c.closePath(); c.fill();
  c.strokeStyle = '#4a4440'; c.lineWidth = 0.025; c.beginPath(); c.moveTo(0.2, -0.69 + bob); c.quadraticCurveTo(0.32, -0.82 + dip * 0.15, hx - 0.04, hy - 0.06); c.stroke();
  c.save(); c.translate(hx, hy); c.rotate(0.55 + dip * 0.6);
  c.fillStyle = col; c.beginPath(); c.ellipse(0.06, 0.02, 0.1, 0.055, 0, 0, K.TAU); c.fill();
  c.fillStyle = light2; c.beginPath(); c.ellipse(0.14, 0.035, 0.045, 0.04, 0, 0, K.TAU); c.fill();
  const tw = Math.max(0, Math.sin(t * 1.7)) ** 12 * 0.5, earsDown = st.ears ?? 0;
  c.fillStyle = col; c.beginPath(); c.ellipse(-0.04, -0.07, 0.022, 0.08, -0.5 - tw - earsDown, 0, K.TAU); c.fill();
  c.fillStyle = dark; c.beginPath(); c.ellipse(-0.01, -0.075, 0.02, 0.075, -0.25 - earsDown, 0, K.TAU); c.fill();
  c.strokeStyle = '#4a2e1c'; c.lineWidth = 0.012; c.beginPath(); c.ellipse(0.1, 0.02, 0.012, 0.055, 0, 0, K.TAU); c.stroke();
  c.restore();
  leg(0.24, ph, false); leg(-0.18, ph + 0.5, false);
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.save(); c.globalCompositeOperation = 'source-atop';
  const lx = (P.dir ?? 1) * facing, gx = c.createLinearGradient(ox - lx * s * 0.4, 0, ox + lx * s * 0.4, 0);
  gx.addColorStop(0, 'rgba(30,16,20,0.3)'); gx.addColorStop(0.5, 'rgba(30,16,20,0.04)'); gx.addColorStop(1, 'rgba(255,240,210,0.18)');
  c.fillStyle = gx; c.fillRect(0, 0, cw, ch);
  c.restore();
  ctx.save(); ctx.globalAlpha = 0.4; ctx.drawImage(K.glowSprite('#000000'), x - s * 0.42, y - s * 0.035, s * 0.84, s * 0.07); ctx.restore();
  ctx.save(); ctx.translate(x, y); ctx.scale(facing, 1); ctx.drawImage(DKC, 0, 0, cw, ch, -ox, -oy, cw, ch); ctx.restore();
  const a = 0.55 + dip * 0.6, rx = hx + Math.cos(a) * 0.1 - Math.sin(a) * 0.05, ry = hy + Math.sin(a) * 0.1 + Math.cos(a) * 0.05;
  return { ring: [x + facing * rx * s, y + ry * s], neck: [x + facing * 0.3 * s, y + (-0.7 + bob) * s], back: [x, y + (-0.7 + bob + sag * 0.025) * s] };
}
// a sheep (from the parable reels; s ~ 1 = 66 px tall): drink 0..1 lowers the head to the trough
function sheep(ctx, x, y, s, facing, t, i, drink, bob, walk) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * facing, s);
  const wool = '#ebe2d0', woolD = '#bfb39c', dark = '#3a302a';
  K.glow(ctx, 0, 0, 46, '#000000', 0.35, 'source-over', 0.12);
  ctx.strokeStyle = dark; ctx.lineWidth = 5; ctx.lineCap = 'round';
  const lg = (lx, ph) => { const sw = walk ? Math.sin(walk * 3 + ph) * 6 : 0; ctx.beginPath(); ctx.moveTo(lx, -26); ctx.lineTo(lx + sw, -2); ctx.stroke(); };
  lg(-22, 0); lg(-12, 2); lg(16, 1); lg(26, 3);
  const tail = Math.sin(t * 7 + i) * 3 * (drink > 0.9 ? 1 : 0.2);
  ctx.fillStyle = woolD; ctx.beginPath(); ctx.ellipse(-40 + tail * 0.3, -40, 6, 9, 0.3 + tail * 0.05, 0, K.TAU); ctx.fill();
  ctx.fillStyle = woolD; ctx.beginPath(); ctx.ellipse(0, -40, 40, 22, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = wool;
  for (let k = 0; k < 9; k++) { const a = (k / 9) * K.TAU; ctx.beginPath(); ctx.arc(Math.cos(a) * 26, -44 + Math.sin(a) * 12, 12, 0, K.TAU); ctx.fill(); }
  ctx.beginPath(); ctx.ellipse(0, -44, 34, 18, 0, 0, K.TAU); ctx.fill();
  const ang = K.lerp(-0.25, 0.95, drink) + 0.12 * bob;
  ctx.save(); ctx.translate(32, -46); ctx.rotate(ang);
  ctx.fillStyle = dark; ctx.beginPath(); ctx.ellipse(16, 0, 16, 9, 0.1, 0, K.TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(4, -8, 7, 3.5, -0.6, 0, K.TAU); ctx.fill();
  ctx.restore();
  ctx.restore();
}
// the well: a stone ring, two posts, a cross-bar and a pulley; the bucket hangs on the rope (h = height of the bucket above the
// ground in body units; it disappears into the well below the rim)
const WELL = { rx: 105, h: 0.3, post: 1.22, pul: 1.1 };
function wellBack(ctx, cam, P, bucketH, bucketOn) {
  const [cx, gy, z] = P2(cam, WELLX, GY - 40), r = WELL.rx * z, hh = WELL.h * MH * z, top = gy - hh;
  if (cx < -300 || cx > W + 300) return;
  // posts, cross-bar, pulley
  ctx.fillStyle = '#6a4a2e';
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.roundRect(cx + sx * (r + 8 * z) - 9 * z, gy - WELL.post * MH * z, 18 * z, WELL.post * MH * z - hh * 0.4, 4 * z); ctx.fill(); }
  ctx.fillRect(cx - r - 26 * z, gy - WELL.post * MH * z, 2 * r + 52 * z, 16 * z);
  const py = gy - WELL.pul * MH * z;
  ctx.fillStyle = '#4a3220'; ctx.beginPath(); ctx.arc(cx, py, 22 * z, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#8a6440'; ctx.beginPath(); ctx.arc(cx, py, 14 * z, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#3a2618'; ctx.beginPath(); ctx.arc(cx, py, 4 * z, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = '#4a3220'; ctx.lineWidth = 4 * z; ctx.beginPath(); ctx.moveTo(cx, gy - WELL.post * MH * z + 14 * z); ctx.lineTo(cx, py); ctx.stroke();
  // the opening of the well (dark water far below)
  ctx.fillStyle = '#1a1410'; ctx.beginPath(); ctx.ellipse(cx, top, r * 0.92, r * 0.26, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.rgba('#3a5a6a', 0.5); ctx.beginPath(); ctx.ellipse(cx, top + 4 * z, r * 0.5, r * 0.1, 0, 0, K.TAU); ctx.fill();
  // the rope down to the bucket and the bucket
  const by = gy - bucketH * MH * z;
  ctx.strokeStyle = '#8a7050'; ctx.lineWidth = 2.4 * z; ctx.beginPath(); ctx.moveTo(cx - 14 * z, py); ctx.lineTo(cx - 14 * z, by - 30 * z); ctx.stroke();
  if (bucketOn && bucketH > WELL.h - 0.12) { ctx.save(); if (bucketH < WELL.h + 0.1) { ctx.beginPath(); ctx.rect(0, 0, W, top + 2); ctx.clip(); } bucket(ctx, cx - 14 * z, by, MH * z, 0, 0); ctx.restore(); }
  return { pulley: [cx + 14 * z, py], top };
}
function wellFront(ctx, cam, P) {
  const [cx, gy, z] = P2(cam, WELLX, GY - 40), r = WELL.rx * z, hh = WELL.h * MH * z, top = gy - hh;
  if (cx < -300 || cx > W + 300) return;
  const g = ctx.createLinearGradient(cx - r, 0, cx + r, 0); g.addColorStop(0, '#9a8060'); g.addColorStop(0.5, '#c4a682'); g.addColorStop(1, '#8a7050');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(cx - r, top); ctx.lineTo(cx - r, gy); ctx.ellipse(cx, gy, r, r * 0.26, 0, Math.PI, 0, true); ctx.lineTo(cx + r, top); ctx.ellipse(cx, top, r, r * 0.26, 0, 0, Math.PI); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#5a4030', 0.5); ctx.lineWidth = 1.6 * z;
  for (let k = 1; k < 4; k++) { const yy = top + (hh * k) / 4; ctx.beginPath(); ctx.ellipse(cx, yy, r, r * 0.26, 0, 0.15, Math.PI - 0.15); ctx.stroke(); for (let j = 0; j < 6; j++) { const a = 0.3 + ((j + (k % 2) * 0.5) / 6) * (Math.PI - 0.6), xx = cx + Math.cos(a) * r; ctx.beginPath(); ctx.moveTo(xx, yy - hh / 4 + Math.sin(a) * r * 0.26); ctx.lineTo(xx, yy + Math.sin(a) * r * 0.26); ctx.stroke(); } }
  ctx.strokeStyle = '#d8bc98'; ctx.lineWidth = 6 * z; ctx.beginPath(); ctx.ellipse(cx, top, r, r * 0.26, 0, 0, K.TAU); ctx.stroke();
}
// a wooden bucket (top centre x, y; s = body height px; tilt; water 0..1)
function bucket(ctx, x, y, s, tilt = 0, water = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt);
  const w0 = 0.085 * s, w1 = 0.065 * s, h = 0.1 * s;
  ctx.strokeStyle = '#4a3220'; ctx.lineWidth = Math.max(1, s * 0.006); ctx.beginPath(); ctx.arc(0, 0, w0 * 0.9, Math.PI, 0); ctx.stroke();
  ctx.fillStyle = '#8a5e36'; ctx.beginPath(); ctx.moveTo(-w0, 0); ctx.lineTo(-w1, h); ctx.lineTo(w1, h); ctx.lineTo(w0, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#4a3220'; ctx.fillRect(-w0 * 0.98, h * 0.2, w0 * 1.96, h * 0.08); ctx.fillRect(-w1 * 1.04, h * 0.75, w1 * 2.08, h * 0.08);
  if (water > 0.01) { ctx.fillStyle = '#4f86a0'; ctx.beginPath(); ctx.ellipse(0, h * 0.04, w0 * 0.92, w0 * 0.2, 0, 0, K.TAU); ctx.fill(); }
  ctx.restore();
}
// the stone trough (level 0..1) and the shaded pen behind it
function trough(ctx, cam, t, level) {
  const [x0, yb, z] = P2(cam, TROUGH.x0, TROUGH.Y + 26), [x1] = P2(cam, TROUGH.x1, TROUGH.Y + 26), h = TROUGH.h * z, d = 22 * z;
  if (x1 < -50 || x0 > W + 50) return;
  ctx.fillStyle = '#8a7458'; ctx.beginPath(); ctx.moveTo(x0, yb - h); ctx.lineTo(x0 + d, yb - h - d); ctx.lineTo(x1 + d, yb - h - d); ctx.lineTo(x1, yb - h); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#3a2e24'; ctx.beginPath(); ctx.moveTo(x0 + 8 * z, yb - h - 2 * z); ctx.lineTo(x0 + d + 4 * z, yb - h - d + 6 * z); ctx.lineTo(x1 + d - 4 * z, yb - h - d + 6 * z); ctx.lineTo(x1 - 8 * z, yb - h - 2 * z); ctx.closePath(); ctx.fill();
  if (level > 0.01) {
    const yl = (yb - h - 2 * z) - level * 0 , wob = 1.5 * z * Math.sin(t * 5);
    ctx.fillStyle = K.rgba('#5a96b0', 0.35 + 0.55 * level); ctx.beginPath(); ctx.moveTo(x0 + 8 * z, yl + wob); ctx.lineTo(x0 + d + 4 * z, yl - d + 8 * z); ctx.lineTo(x1 + d - 4 * z, yl - d + 8 * z - wob); ctx.lineTo(x1 - 8 * z, yl); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = K.rgba('#e8f6ff', 0.5 * level); ctx.lineWidth = 1.5 * z;
    for (let k = 0; k < 4; k++) { const u = ((t * 0.4 + k * 0.27) % 1), xx = K.lerp(x0 + d, x1, u); ctx.beginPath(); ctx.ellipse(xx, yl - d * 0.5, 14 * z * (0.5 + u), 3 * z, 0, 0, K.TAU); ctx.stroke(); }
  }
  const g = ctx.createLinearGradient(0, yb - h, 0, yb); g.addColorStop(0, '#b49a78'); g.addColorStop(1, '#7a6448');
  ctx.fillStyle = g; ctx.fillRect(x0, yb - h, x1 - x0, h);
  ctx.strokeStyle = K.rgba('#4a3828', 0.4); ctx.lineWidth = 1.4 * z; for (let k = 1; k < 5; k++) { const xx = K.lerp(x0, x1, k / 5); ctx.beginPath(); ctx.moveTo(xx, yb - h); ctx.lineTo(xx, yb); ctx.stroke(); }
  ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), x0 - 20 * z, yb - 8 * z, x1 - x0 + 40 * z, 16 * z); ctx.globalAlpha = 1;
}
function pen(ctx, cam, t, P) {
  const [x0, yb, z] = P2(cam, PEN.x0, PEN.Y), [x1] = P2(cam, PEN.x1, PEN.Y);
  if (x1 < -100 || x0 > W + 100) return;
  const top = yb - 1.25 * MH * z;
  // the shade it casts on the ground
  const [, yf] = P2(cam, 0, GY + 40);
  ctx.fillStyle = K.rgba('#2a1608', 0.18 * (1 - P.night)); ctx.beginPath(); ctx.moveTo(x0, yb); ctx.lineTo(x1, yb); ctx.lineTo(x1 - 60 * z, yf); ctx.lineTo(x0 - 60 * z, yf); ctx.closePath(); ctx.fill();
  // a low fence of sticks
  ctx.strokeStyle = '#7a5a3a'; ctx.lineWidth = 4 * z; ctx.lineCap = 'round';
  for (let X = PEN.x0; X <= PEN.x1; X += 26) { const [x] = P2(cam, X, PEN.Y); ctx.beginPath(); ctx.moveTo(x, yb); ctx.lineTo(x + 2 * z, yb - (60 + 14 * K.rnd(X, 3)) * z); ctx.stroke(); }
  ctx.lineWidth = 5 * z; ctx.beginPath(); ctx.moveTo(x0, yb - 44 * z); ctx.lineTo(x1, yb - 44 * z); ctx.stroke();
  // poles and the roof of palm fronds
  ctx.strokeStyle = '#5a4028'; ctx.lineWidth = 12 * z;
  for (const X of [PEN.x0 + 20, (PEN.x0 + PEN.x1) / 2, PEN.x1 - 20]) { const [x] = P2(cam, X, PEN.Y); ctx.beginPath(); ctx.moveTo(x, yb); ctx.lineTo(x, top + 10 * z); ctx.stroke(); }
  ctx.fillStyle = '#7a6a3e'; ctx.fillRect(x0 - 30 * z, top - 10 * z, x1 - x0 + 60 * z, 26 * z);
  for (let k = 0; k < 70; k++) {
    const u = K.rnd(k, 91), xx = K.lerp(x0 - 30 * z, x1 + 30 * z, u), sway = Math.sin(t * 1.2 + k) * 3 * z, L = (40 + 40 * K.rnd(k, 92)) * z;
    ctx.strokeStyle = K.shade('#7a6a3e', (K.rnd(k, 93) - 0.5) * 0.4); ctx.lineWidth = 3 * z;
    ctx.beginPath(); ctx.moveTo(xx, top + 10 * z); ctx.quadraticCurveTo(xx + sway, top + L * 0.6, xx + sway * 2 + (K.rnd(k, 94) - 0.5) * 10 * z, top + 10 * z + L); ctx.stroke();
  }
}

// ------------------------------------------------------------------ the people's day
const RX0 = RDX + 30, RV = 115;
const O_STOP = -60, O_HOME = ODX + 2, BUNDLE_G = [O_STOP - 62, GY + 10];
const DK_STOP = 1220, WK_STOP = 1420, R_DK = 1120;
const R_WELL = 2080, BENCH_X = (BENCH.x0 + BENCH.x1) / 2;
function rX(t) {
  if (t < 18.4) return RX0;
  if (t < 27.7) return RX0 + RV * (t - 18.4);
  return RX0 + RV * 9.3;
}
// the man (green robe): every action of the day
function rSt(t) {
  const a = { who: 'R', X: RX0, Y: GY, facing: 1, look: LK.R, sc: 1, on: true };
  let lean = 0.02, head = breathe(t), hands = [REST[0], REST[1]];
  if (t < 6.3) { a.on = false; a.pose = K.standPose({}); return a; }
  if (t < 7.3) { const u = K.prog(t, 6.3, 7.3); a.X = K.lerp(RDX, RX0, u); a.Y = K.lerp(BASE + 12, GY, u); a.sc = K.lerp(0.93, 1, u); a.pose = K.walkPose(u * 0.9, { lean: 0.04 }); return a; }
  if (t < 18.4) {
    a.facing = t < 9.6 ? turn(t, 7.6, 1, -1) : turn(t, 9.65, -1, 1);
    const up = pulse(t, 7.9, 8.3, 9.3, 9.6);
    head += -0.22 * up;
    const pouch = [0.05, -0.53], cup = [0.2, -0.62];
    let hn = REST[1];
    hn = mixP(hn, pouch, io(t, 10.2, 10.7)); hn = mixP(hn, cup, io(t, 10.9, 11.4));
    // two handfuls thrown in wide sweeps
    for (const [w0, rel] of [[12.45, 12.72], [13.75, 14.02]]) {
      hn = mixP(hn, [0.04, -0.56], io(t, w0, w0 + 0.22)); hn = mixP(hn, [0.4, -0.7], io(t, rel - 0.05, rel + 0.25));
    }
    hn = mixP(hn, pouch, io(t, 13.1, 13.45) * (1 - io(t, 13.75, 13.8)));
    hn = mixP(hn, REST[1], io(t, 14.4, 14.9));
    hands[1] = hn;
    head += 0.14 * io(t, 14.2, 14.8); lean += 0.03 * io(t, 14.2, 14.8);
    a.pose = K.standPose({ lean, hands, headTilt: head }); return a;
  }
  if (t < 27.7) { a.X = rX(t); a.pose = K.walkPose((a.X - RX0) / MH, { lean: 0.05 }); return a; }
  if (t < 31.0) {
    a.X = rX(t);
    const sh = pulse(t, 28.0, 28.25, 28.3, 28.45), O = oSt(t), oSh = bodyPt(O, [0, -0.8]);
    hands[1] = mixP(hands[1], toLocal(a, oSh[0] - 6, oSh[1] + 6), sh);
    if (t >= 28.75 && t < 29.35) { a.pose = K.kneelPose({ lean: 0.18, hands: [[0.2, -0.2], [0.24, -0.19]], headTilt: 0.12 }); return a; }
    const bend = io(t, 28.4, 28.75) * (1 - io(t, 29.35, 29.75));
    hands = [mixP(hands[0], [0.2, -0.42], bend), mixP(hands[1], [0.24, -0.41], bend)];
    lean += 0.36 * bend;
    const strap = io(t, 29.75, 30.1);
    hands[0] = mixP(hands[0], [0.05, -0.72], strap);
    const sup = io(t, 30.4, 30.9);
    if (sup > 0) { const oS2 = bodyPt(O, [-0.02, -0.78]); hands[0] = mixP(hands[0], toLocal(a, oS2[0], oS2[1] + 8), sup); }
    a.pose = K.standPose({ lean, hands, headTilt: head + 0.1 * bend }); return a;
  }
  if (t < 35.8) {
    const O = oSt(t); a.X = O.X - K.lerp(130, 78, io(t, 31.0, 31.8)); a.Y = K.lerp(GY, GY + 34, io(t, 31.0, 31.5));
    const oSh = bodyPt(O, [-0.02, -0.78]), sup = 1 - io(t, 34.5, 34.7);
    if (t < 34.6) { a.pose = K.walkPose((a.X - rX(30)) / MH, { lean: 0.05, stride: 0.5 }); a.pose.hands[0] = mixP(a.pose.hands[0], toLocal(a, oSh[0], oSh[1] + 8), sup); return a; }
    const down = pulse(t, 34.7, 35.0, 35.1, 35.35);
    lean += 0.3 * down; head += 0.12 * down + 0.1 * io(t, 35.35, 35.6);
    a.pose = K.standPose({ lean, hands: [mixP(REST[0], [0.05, -0.72], 1 - io(t, 34.7, 35.0)), REST[1]], headTilt: head }); return a;
  }
  if (t < 39.6) { a.on = false; a.X = R_DK - 160; a.pose = K.standPose({}); return a; }
  a.Y = GY + 52;
  if (t < 41.0) { a.X = K.lerp(R_DK - 160, R_DK, (t - 39.6) / 1.4); a.pose = K.walkPose((a.X - R_DK) / MH, { lean: 0.06 }); return a; }
  if (t < 43.6) {
    a.X = R_DK;
    const reach = io(t, 41.2, 41.6) * (1 - io(t, 42.3, 42.5)), dk = dkSt(t), sp = dkSackW(dk, 'top');
    if (reach > 0) { const l = toLocal(a, sp[0], sp[1] + 0.06 * MH); hands = [mixP(hands[0], [l[0] - 0.05, l[1]], reach), mixP(hands[1], [l[0] + 0.03, l[1]], reach)]; }
    hands[0] = mixP(hands[0], [0.05, -0.72], io(t, 42.4, 42.6));
    const pat = pulse(t, 43.0, 43.15, 43.45, 43.6), osc = 0.02 * Math.sin(t * 18);
    if (pat > 0) { const nk = dkNeckW(dk); const l = toLocal(a, nk[0], nk[1]); hands[1] = mixP(hands[1], [l[0] + osc, l[1]], pat); }
    lean += 0.05 * reach;
    a.pose = K.standPose({ lean, hands, headTilt: head - 0.08 * reach }); return a;
  }
  if (t < 44.6) { a.X = R_DK + 60 * (t - 43.6); a.pose = K.walkPose((t - 43.6) * 60 / MH, { lean: 0.05 }); a.pose.hands[0] = [0.05, -0.72]; return a; }
  a.Y = GY + 34;
  if (t < 48.2) { a.X = K.lerp(1500, R_WELL, (t - 44.6) / 3.6); a.pose = K.walkPose((a.X - 1500) / MH, { lean: 0.05 }); return a; }
  if (t < 53.4) {
    a.X = R_WELL;
    a.facing = t < 51.0 ? turn(t, 48.2, 1, -1) : turn(t, 51.1, -1, 1);
    const rope = io(t, 48.4, 48.6) * (1 - io(t, 50.75, 50.95));
    const pull = t > 49.4 && t < 50.8 ? Math.sin((t - 49.4) * 2 * Math.PI * 1.5) : 0, slip = t < 49.4 ? 0.015 * Math.sin(t * 9) : 0;
    let hf = [0.24, -0.86 - 0.1 * pull + slip], hn = [0.28, -0.98 + 0.1 * pull - slip];
    hands = [mixP(REST[0], hf, rope), mixP(REST[1], hn, rope)];
    const grab = io(t, 50.8, 51.05);
    hands = [mixP(hands[0], [0.28, -0.55], grab), mixP(hands[1], [0.32, -0.56], grab)];
    const pour = pulse(t, 51.35, 51.7, 52.3, 52.6);
    hands = [mixP(hands[0], [0.26, -0.66], pour), mixP(hands[1], [0.36, -0.74], pour)];
    lean += 0.08 * pull * pull + 0.06 * pour; head += 0.08 * pour - 0.12 * rope * (t < 49.4 ? 0 : 1) * 0.4;
    a.pose = K.standPose({ lean, hands, headTilt: head }); return a;
  }
  if (t < 57.2) { a.Y = GY; a.facing = -1; a.X = K.lerp(-880, BENCH_X, (t - 53.4) / 3.8); a.pose = K.walkPose((-880 - a.X) / MH, { lean: 0.04 }); return a; }
  a.X = BENCH_X; a.Y = GY - 12;
  if (t < 57.75) {
    a.facing = turn(t, 57.2, -1, 1);
    a.pose = K.standPose({ lean: 0.22 * io(t, 57.3, 57.75), hands: [mixP(REST[0], [0.14, -0.45], io(t, 57.3, 57.7)), mixP(REST[1], [0.18, -0.44], io(t, 57.3, 57.7))] }); return a;
  }
  const look = pulse(t, 58.3, 58.8, 60.5, 61.2);
  a.pose = K.sitPose({ seat: BENCH.h / MH, lean: 0.03, hands: [[0.16, -0.17 - BENCH.h / MH], [0.18, -0.18 - BENCH.h / MH]], headTilt: -0.16 * look + 0.04 + breathe(t) });
  return a;
}
// the old man (grey robe, white beard, a staff), bent under his firewood
function oSt(t) {
  const a = { who: 'O', X: O_STOP, Y: GY - 6, facing: 1, look: LK.O, sc: 0.97, on: t > 21.5 && t < 36.2 };
  let lean = 0.14, head = 0.06 + breathe(t, 2), hands = [REST[0], [0.15, -0.53]];
  if (t < 24.8) { a.X = K.lerp(-228, O_STOP, K.prog(t, 22.0, 24.8)); a.pose = K.walkPose((a.X + 228) / MH, { lean: 0.22, staff: true, stride: 0.48 }); a.pose.headTilt += 0.06; return a; }
  if (t < 31.0) {
    const set = pulse(t, 24.8, 25.15, 25.35, 25.6), back = pulse(t, 25.6, 25.9, 26.2, 26.5), wipe = pulse(t, 26.4, 26.6, 26.75, 26.95);
    lean = 0.14 + 0.2 * set - 0.1 * back; head += -0.12 * back + 0.05 * wipe;
    hands[0] = mixP(hands[0], [-0.12, -0.5], back); hands[0] = mixP(hands[0], [0.1, -0.9], wipe);
    a.facing = t < 30.3 ? turn(t, 26.95, 1, -1) : turn(t, 30.35, -1, 1);
    const tryL = pulse(t, 27.05, 27.3, 27.4, 27.75);
    lean += 0.34 * tryL; hands[0] = mixP(hands[0], [0.22, -0.42], tryL); head += 0.1 * tryL;
    const nod = pulse(t, 28.05, 28.2, 28.3, 28.5);
    head += 0.08 * nod;
    a.pose = K.standPose({ lean, hands, headTilt: head }); return a;
  }
  if (t < 34.6) { a.X = K.lerp(O_STOP, O_HOME, K.prog(t, 31.0, 34.6)); a.pose = K.walkPose((a.X - O_STOP) / MH, { lean: 0.15, staff: true, stride: 0.48 }); return a; }
  a.X = O_HOME;
  a.facing = turn(t, 35.15, 1, -1);
  const thank = io(t, 35.4, 35.6);
  if (thank > 0) { const R = { X: O_HOME - 78, Y: GY + 34, facing: 1, sc: 1, pose: K.standPose({}) }, rs = bodyPt(R, [0, -0.8]); hands[0] = mixP(hands[0], toLocal(a, rs[0], rs[1] + 6), thank); }
  a.pose = K.standPose({ lean: 0.1 + 0.04 * thank, hands, headTilt: head + 0.05 * thank }); return a;
}
// where the firewood is (world centre + rotation)
function woodAt(t, R, O) {
  const onBack = (a) => { const p = bodyPt(a, [-0.14, -0.62]); return { p, rot: a.facing * (0.5 + (a.pose.lean || 0)), carrier: a.who }; };
  if (t < 24.85) return onBack(O);
  const g = { p: [BUNDLE_G[0], BUNDLE_G[1] - 0.04 * MH], rot: 0.04 };
  if (t < 25.5) { const b = onBack(O), u = io(t, 24.85, 25.5); return { p: mixP(b.p, g.p, u), rot: K.lerp(b.rot, g.rot, u) }; }
  if (t < 29.35) { const lift = 0.025 * MH * pulse(t, 27.15, 27.3, 27.32, 27.42); return { p: [g.p[0], g.p[1] - lift], rot: g.rot }; }
  if (t < 29.75) { const b = onBack(R), u = io(t, 29.35, 29.75); return { p: mixP(g.p, b.p, u), rot: K.lerp(g.rot, b.rot, u) }; }
  if (t < 34.75) return onBack(R);
  const g2 = { p: [O_HOME - 120, GY + 22 - 0.04 * MH], rot: -0.03 };
  if (t < 35.2) { const b = onBack(R), u = io(t, 34.75, 35.2); return { p: mixP(b.p, g2.p, u), rot: K.lerp(b.rot, g2.rot, u) }; }
  return g2;
}
// the donkey and the worker
const DKS = MH * 0.86;
const SACKS = { top: [-0.03, -0.93], backL: [-0.17, -0.8], backR: [0.08, -0.8], side: [-0.05, -0.64] };
function dkSt(t) {
  const st = { X: DK_STOP, Y: GY - 30, facing: 1, ph: 0, amp: 0, brace: 0, sag: 1, dip: 0.3, ears: 0 };
  if (t < 36.8) { st.X = K.lerp(DK_STOP - 100, DK_STOP, K.prog(t, 35.8, 36.8)); st.ph = st.X / (0.55 * DKS); st.amp = 1 - io(t, 36.5, 36.8); return st; }
  const light = io(t, 42.3, 43.2);
  st.brace = io(t, 36.8, 37.1) * (1 - light); st.dip = K.lerp(0.75, 0.05, light) - 0.3 * pulse(t, 37.4, 37.6, 38.0, 38.2); st.ears = 0.4 * (1 - light); st.sag = 1 - light;
  if (t > 43.6) { st.X = DK_STOP + 70 * (t - 43.6); st.ph = (st.X - DK_STOP) / (0.55 * DKS); st.amp = io(t, 43.6, 43.9); st.dip = 0.05; }
  return st;
}
function dkSackW(dk, k) { const [lx, ly] = SACKS[k]; return [dk.X + dk.facing * lx * DKS, dk.Y + (ly + (dk.sag || 0) * 0.025) * DKS]; }
function dkNeckW(dk) { return [dk.X + dk.facing * 0.32 * DKS, dk.Y - 0.7 * DKS]; }
function sacksOn(t) { return { top: t < 41.95, backL: true, backR: t < 42.8, side: true }; }
function wkSt(t) {
  const a = { who: 'Wk', X: WK_STOP, Y: GY - 10, facing: 1, look: LK.Wk, sc: 1, on: t > 35.4 && t < 45 };
  let lean = 0.04, head = breathe(t, 4), hands = [REST[0], [-0.14, -0.5]];
  if (t < 36.8) { a.X = K.lerp(WK_STOP - 100, WK_STOP, K.prog(t, 35.8, 36.8)); a.pose = K.walkPose(a.X / MH, { lean: 0.07 }); a.pose.hands[1] = [-0.14, -0.5]; return a; }
  if (t < 41.4) {
    a.facing = turn(t, 37.0, 1, -1, 0.32);
    const pat = pulse(t, 37.4, 37.6, 38.0, 38.2), wipe = pulse(t, 38.3, 38.55, 38.8, 39.05), hips = io(t, 39.1, 39.5);
    const dk = dkSt(t), ring = [dk.X + 0.5 * DKS, dk.Y - 0.6 * DKS];
    hands[1] = mixP([0.1, -0.5], toLocal(a, ring[0], ring[1]), pat);
    hands[0] = mixP(hands[0], [0.08, -0.9], wipe); hands[0] = mixP(hands[0], [-0.06, -0.5], hips); hands[1] = mixP(hands[1], [-0.04, -0.52], hips);
    lean += 0.04 * hips; head += 0.1 * hips - 0.08 * wipe;
    a.pose = K.standPose({ lean, hands, headTilt: head }); return a;
  }
  a.Y = GY - 52;
  if (t < 42.2) { a.facing = -1; a.X = K.lerp(WK_STOP, DK_STOP + 80, K.prog(t, 41.4, 42.2)); a.pose = K.walkPose((WK_STOP - a.X) / MH, { lean: 0.05 }); return a; }
  if (t < 43.6) {
    a.X = DK_STOP + 80; a.facing = t < 43.2 ? -1 : turn(t, 43.2, -1, 1);
    const reach = io(t, 42.4, 42.7) * (1 - io(t, 43.0, 43.15)), sp = dkSackW(dkSt(t), 'backR');
    if (reach > 0) { const l = toLocal(a, sp[0], sp[1] + 0.06 * MH); hands = [mixP(hands[0], [l[0] - 0.05, l[1]], reach), mixP(REST[1], [l[0] + 0.03, l[1]], reach)]; }
    else hands[1] = REST[1];
    hands[0] = mixP(hands[0], [0.05, -0.72], io(t, 43.0, 43.2));
    a.pose = K.standPose({ lean: lean + 0.05 * reach, hands, headTilt: head }); return a;
  }
  a.X = DK_STOP + 80 + 90 * (t - 43.6); a.pose = K.walkPose((t - 43.6) * 90 / MH, { lean: 0.06 }); a.pose.hands[0] = [0.05, -0.72]; return a;
}
// a sack carried on a shoulder (world)
function sackCarried(a) { return bodyPt(a, [-0.12, -0.74]); }
function sackOf(k, t, R, Wk, dk) {
  if (k === 'top') {
    if (t < 41.95) return { p: dkSackW(dk, 'top'), rot: 0 };
    if (t < 42.4) { const u = io(t, 41.95, 42.4), q = mixP(dkSackW(dk, 'top'), sackCarried(R), u); q[1] -= Math.sin(Math.PI * u) * 0.1 * MH; return { p: q, rot: 0.3 * u }; }
    return { p: sackCarried(R), rot: 0.35 };
  }
  if (k === 'backR') {
    if (t < 42.8) return { p: dkSackW(dk, 'backR'), rot: 0 };
    if (t < 43.15) { const u = io(t, 42.8, 43.15); return { p: mixP(dkSackW(dk, 'backR'), sackCarried(Wk), u), rot: -0.3 * u }; }
    return { p: sackCarried(Wk), rot: Wk.facing * 0.35 };
  }
  return { p: dkSackW(dk, k), rot: 0 };
}
// the sheep: thirsty by the empty trough, then drinking
const SHEEP = [[2196, GY - 38, 1], [2286, GY - 52, -1], [2372, GY - 34, 1], [2462, GY - 48, -1], [2590, GY - 28, -1]];
const LEVEL = (t) => io(t, 51.55, 52.4) * 0.85;
function sheepSt(i, t) {
  const [X, Y, f] = SHEEP[i], wet = LEVEL(t) > 0.2 ? io(t, 51.8 + i * 0.12, 52.2 + i * 0.12) : 0;
  const sniff = 0.45 + 0.3 * Math.sin(t * 0.9 + i * 2.1), drink = K.lerp(sniff, 1, wet);
  const shuffle = i === 4 ? K.prog(t, 51.7, 52.5) : 0;
  return { X: i === 4 ? K.lerp(X, 2430, K.ease.inOutSine(shuffle)) : X, Y, f, drink, bob: wet * (0.5 + 0.5 * Math.sin(t * 3.1 + i * 2)), walk: shuffle > 0 && shuffle < 1 ? t * 3 : 0 };
}
function bucketH(t) {
  if (t < 48.45) return 0.82;
  if (t < 49.4) return K.lerp(0.82, -0.6, io(t, 48.45, 49.4));
  if (t < 50.8) return K.lerp(-0.6, 0.62, K.prog(t, 49.4, 50.8));
  return 0.62;
}

// ------------------------------------------------------------------ one frame of the village
function village(ctx, t, cam, o = {}) {
  const ts = o.story ?? t, P0 = todAt(o.tod ?? ts), P = o.noSun ? { ...P0, sunA: 0 } : P0;
  sky(ctx, t, P, cam);
  const q = o.dof || 0;
  const back = (c) => { far(c, cam, P); midTown(c, cam, t, P); grove(c, cam, t, P); ground(c, cam, t, P); facades(c, cam); };
  if (q) soft(ctx, q, back); else back(ctx);
  doorLeaf(ctx, cam, RDOOR, io(ts, 5.6, 6.3) * (1 - io(ts, 7.6, 8.3)) + io(ts, 59.0, 59.8) * 0.85, K.sstep(56, 59, ts));
  doorLeaf(ctx, cam, ODOOR, 0, 0);
  windows(ctx, cam, ts, P);
  const list = [], out = {};
  list.push({ Y: GY - 13, f: () => bench(ctx, cam) });
  list.push({ Y: BASE + 30, f: () => lanePalm(ctx, cam, t, P, -560, BASE + 30, 620) });
  list.push({ Y: BASE + 30, f: () => lanePalm(ctx, cam, t, P, 880, BASE + 30, 560) });
  list.push({ Y: PEN.Y, f: () => pen(ctx, cam, t, P) });
  list.push({ Y: TROUGH.Y, f: () => trough(ctx, cam, t, LEVEL(ts)) });
  // the well: back (posts, opening, bucket on its rope), then the front of the stone ring
  const bH = bucketH(ts), bOn = ts < 50.85;
  list.push({ Y: GY - 41, f: () => { out.well = wellBack(ctx, cam, P, bH, bOn); } });
  list.push({ Y: GY - 39, f: () => wellFront(ctx, cam, P) });
  birds(ctx, cam, ts, list);
  list.push({ Y: GY + 200, f: () => grains(ctx, cam, ts, out.R?.pose ? (() => { const h = out.R.pose._hands?.[1] || [0.4, -0.7]; return [out.R.X + h[0] * MH, out.R.Y + h[1] * MH]; })() : [RX0 + 0.4 * MH, GY - 0.7 * MH]) });
  const R = rSt(ts), O = oSt(ts), Wk = wkSt(ts), dk = dkSt(ts);
  for (let i = 0; i < SHEEP.length; i++) {
    const s = sheepSt(i, ts);
    list.push({ Y: s.Y, f: () => { const [x, y, z] = P2(cam, s.X, s.Y); if (x < -150 || x > W + 150) return; sheep(ctx, x, y, 1.35 * z, s.f, ts, i, s.drink, s.bob, s.walk); } });
  }
  if (ts > 35.4 && ts < 45) {
    list.push({ Y: dk.Y, f: () => {
      const [x, y, z] = P2(cam, dk.X, dk.Y), s = DKS * z;
      if (x < -s || x > W + s) return;
      const on = sacksOn(ts);
      if (on.backL) { const p = P2(cam, ...dkSackW(dk, 'backL')); sackP(ctx, p[0], p[1], MH * z, -0.1, '#b89a6a'); }
      out.dk = donkey(ctx, x, y, s, dk.facing, ts, dk, P);
      for (const k of ['side', 'backR', 'top']) if (on[k]) { const p = P2(cam, ...dkSackW(dk, k)); sackP(ctx, p[0], p[1], MH * z, k === 'side' ? 0.05 : 0.08 * Math.sin(ts * 3), k === 'top' ? '#d0b080' : '#c8a874'); }
      if (Wk.on && ts < 41.4) { const w = P2(cam, ...[Wk.X - 0.14 * MH, Wk.Y - 0.5 * MH]); const sag = 30 * z * (1 - dk.brace); ctx.save(); ctx.strokeStyle = '#3a2818'; ctx.lineWidth = 2.2 * z; ctx.beginPath(); ctx.moveTo(out.dk.ring[0], out.dk.ring[1]); ctx.quadraticCurveTo((out.dk.ring[0] + w[0]) / 2, (out.dk.ring[1] + w[1]) / 2 + sag, w[0], w[1]); ctx.stroke(); ctx.restore(); }
    } });
  }
  for (const a of [R, O, Wk]) {
    if (!a.on) continue;
    list.push({ Y: a.Y, f: () => {
      const wood = (ts > 21.5 && ts < 36.2) ? woodAt(ts, R, O) : null;
      if (wood && wood.carrier === a.who) { const p = P2(cam, ...wood.p); firewood(ctx, p[0], p[1], 0.5 * MH * p[2], wood.rot); }
      if (a.who === 'R' && ts > 41.95 && ts < 44.6) { const s = sackOf('top', ts, R, Wk, dk); if (ts >= 42.4) { const p = P2(cam, ...s.p); sackP(ctx, p[0], p[1], MH * p[2], s.rot, '#d0b080'); } }
      if (a.who === 'Wk' && ts > 43.15) { const s = sackOf('backR', ts, R, Wk, dk), p = P2(cam, ...s.p); sackP(ctx, p[0], p[1], MH * p[2], s.rot); }
      man(ctx, cam, a, P);
      out[a.who] = a;
      if (a.who === 'R') {
        if (ts < 18.4 && ts > 7.3) { const p = P2(cam, ...bodyPt(a, [0.06, -0.48])); ctx.fillStyle = '#7a5434'; ctx.beginPath(); ctx.ellipse(p[0], p[1], 0.03 * a.s, 0.04 * a.s, 0, 0, K.TAU); ctx.fill(); }
        if (ts > 41.95 && ts < 42.4) { const s = sackOf('top', ts, R, Wk, dk), p = P2(cam, ...s.p); sackP(ctx, p[0], p[1], MH * p[2], s.rot, '#d0b080'); }
        if (ts > 50.85 && ts < 53.4) {
          const h0 = handScr(a, 0), h1 = handScr(a, 1), mx = (h0[0] + h1[0]) / 2, my = (h0[1] + h1[1]) / 2;
          const tilt = 1.5 * pulse(ts, 51.35, 51.7, 52.3, 52.6), wat = 1 - io(ts, 51.5, 52.3);
          bucket(ctx, mx, my - 0.02 * a.s, a.s, tilt, wat);
          if (tilt > 0.6 && wat > 0.02) {
            // the water pouring from the lip into the trough
            const lx = mx + Math.cos(tilt) * 0.09 * a.s, ly = my - 0.02 * a.s + Math.sin(tilt) * 0.03 * a.s, [, ty] = P2(cam, 0, TROUGH.Y + 26 - TROUGH.h - 10);
            ctx.save(); ctx.strokeStyle = K.rgba('#7ab4cc', 0.75 * Math.min(1, wat * 3)); ctx.lineWidth = 0.03 * a.s; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(lx, ly); ctx.quadraticCurveTo(lx + 0.06 * a.s, ly + 0.05 * a.s, lx + 0.07 * a.s, ty); ctx.stroke();
            ctx.strokeStyle = K.rgba('#e8f8ff', 0.5); ctx.lineWidth = 0.008 * a.s; ctx.beginPath(); ctx.moveTo(lx, ly); ctx.quadraticCurveTo(lx + 0.06 * a.s, ly + 0.05 * a.s, lx + 0.07 * a.s, ty); ctx.stroke();
            ctx.restore();
            K.emit(ts, { rate: 30, life: 0.4, t0: 51.6, t1: 52.3, seed: 71 }, (k, age, u, r) => { ctx.fillStyle = K.rgba('#cfeaff', 0.7 * (1 - u)); ctx.beginPath(); ctx.arc(lx + 0.07 * a.s + (r(0) - 0.5) * 40 * u, ty - 40 * Math.sin(Math.PI * u) * r(1), 3, 0, K.TAU); ctx.fill(); });
          }
        }
      }
    } });
  }
  // the ground firewood (when nobody carries it) and the rope from the pulley to the hands at the well
  if (ts > 24.8 && ts < 36.2) { const w = woodAt(ts, R, O); if (!w.carrier) list.push({ Y: w.p[1] + 0.04 * MH, f: () => { const p = P2(cam, ...w.p); firewood(ctx, p[0], p[1], 0.5 * MH * p[2], w.rot); } }); }
  list.sort((p, q2) => p.Y - q2.Y);
  for (const it of list) it.f();
  if (out.well && out.R?.s && ts > 48.4 && ts < 50.95) { const h = handScr(out.R, 1); ctx.save(); ctx.strokeStyle = '#8a7050'; ctx.lineWidth = 2.4 * cam.z; ctx.beginPath(); ctx.moveTo(out.well.pulley[0], out.well.pulley[1]); ctx.lineTo(h[0], h[1]); ctx.stroke(); ctx.restore(); }
  grade(ctx, P);
  if (P.dust > 0.02) K.motes(ctx, t, { n: 30, y0: 500, y1: 1700, col: '#fff0d0', a: 0.35 * P.dust, r: [1.2, 3.2], rise: 6, seed: 23, sway: 60 });
  if (P.sunA > 0.05 && P.gold > 0.05) K.glow(ctx, P.sunX * W, cam.hz - P.sunY * 0.6, 900, '#ffcf96', 0.14 * P.gold * P.sunA, 'lighter', 0.8);
  if (o.heat) heatHaze(ctx, cam, t, o.heat);
  return out;
}
function heatHaze(ctx, cam, t, a) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let k = 0; k < 7; k++) { const y = cam.hz + 30 + k * 26, x = ((t * 40 + k * 170) % (W + 400)) - 200; K.glow(ctx, x, y, 220, '#fff4e0', 0.05 * a, 'lighter', 0.12); }
  ctx.restore();
}

// ------------------------------------------------------------------ the shots
const above = (a, dy = 34) => (a && a.s ? [a.sx, Math.max(330, a.sy - a.s * 1.06 - dy)] : null);
const midAbove = (a, b, dy = 34) => (a?.s && b?.s ? [(a.sx + b.sx) / 2, Math.max(330, Math.min(a.sy - a.s * 1.06, b.sy - b.s * 1.06) - dy)] : null);
// cover: afternoon; he pours the bucket into the trough, the sheep come to drink (the title above)
function S0(ctx, t) { const ts = 51.78 + 0.05 * t; village(ctx, t, cl(2240 + 4 * t, 1.42 + 0.01 * t, 1860, GY + 34), { story: ts }); }
// dawn: his door opens; sparrows on his roof (the narrator's line)
function S1(ctx, t) { village(ctx, t, cl(kf(t, [[5.2, -1230], [12.2, -1240]]), kf(t, [[5.2, 0.86], [12.2, 1.04]]), kf(t, [[5.2, 1700], [12.2, 1730]]))); }
// he scatters the grain; the birds come down   «الراحمون»
function S2(ctx, t) { const out = village(ctx, t, cl(kf(t, [[12.2, -1150], [15.6, -1120]]), kf(t, [[12.2, 1.35], [15.6, 1.45]]), kf(t, [[12.2, 1640], [15.6, 1650]]))); ANCH.merciful = above(out.R); }
// close, at the ground: the sparrows peck the grain around his feet
function S3(ctx, t) { village(ctx, t, cm(kf(t, [[15.6, -1060], [18.4, -1020]]), kf(t, [[15.6, 2.5], [18.4, 2.65]]), kf(t, [[15.6, 640], [18.4, 600]]))); ANCH.merciful = [W / 2, 420]; }
// morning: he walks on through the lane   «يرحمهم الرحمن»
function S4(ctx, t) { const out = village(ctx, t, cl(rX(t) + kf(t, [[18.4, 60], [23.6, 160]]), kf(t, [[18.4, 1.25], [23.6, 1.15]]), 1720), { noSun: true }); ANCH.mercy = above(out.R); }
// wide: the old man sets down his firewood and cannot lift it again; the man comes along the lane
function S5(ctx, t) { village(ctx, t, cl(kf(t, [[23.6, -260], [27.6, -150]]), kf(t, [[23.6, 0.86], [27.6, 1.0]]), kf(t, [[23.6, 1700], [27.6, 1720]]))); }
// two-shot: a hand on his shoulder; he kneels, takes the bundle on his own back   «ارحموا أهل الأرض»
function S6(ctx, t) { const out = village(ctx, t, cl(kf(t, [[27.6, -125], [31.0, -110]]), kf(t, [[27.6, 1.5], [31.0, 1.62]]), 1790)); ANCH.earth = midAbove(out.R, out.O); }
// they walk to the old man's door; he sets the wood down; a hand on his shoulder (thanks)
function S7(ctx, t) { const out = village(ctx, t, cl(kf(t, [[31.0, -120], [34.6, 120], [35.8, 140]]), kf(t, [[31.0, 1.25], [35.8, 1.4]]), 1770)); ANCH.earth = midAbove(out.R, out.O); }
// noon: the overloaded donkey stops in the heat; the worker strokes its head and wipes his brow
function S8(ctx, t) { village(ctx, t, cl(kf(t, [[35.8, 1250], [39.6, 1300]]), kf(t, [[35.8, 0.92], [39.6, 1.02]]), 1700), { heat: 1 }); }
// he takes a sack on his own shoulder, the worker another; the lightened donkey walks on
function S9(ctx, t) { village(ctx, t, cl(kf(t, [[39.6, 1200], [43.6, 1260], [44.6, 1320]]), kf(t, [[39.6, 1.3], [44.6, 1.4]]), 1790, GY + 20), { heat: 0.6 }); }
// afternoon: sheep by the empty trough in the shade; he comes to the well
function S10(ctx, t) { village(ctx, t, cl(kf(t, [[44.6, 2200], [47.6, 2150]]), kf(t, [[44.6, 0.76], [47.6, 0.84]]), 1660), { heat: 0.8 }); }
// he lowers the bucket and pulls it up
function S11a(ctx, t) { village(ctx, t, cl(kf(t, [[47.6, 2050], [51.0, 2040]]), kf(t, [[47.6, 1.3], [51.0, 1.42]]), 1800, GY + 34)); }
// he pours it into the trough; the sheep come
function S11b(ctx, t) { village(ctx, t, cl(kf(t, [[51.0, 2190], [52.4, 2220]]), kf(t, [[51.0, 1.5], [52.4, 1.58]]), 1830, GY + 34)); }
// close: they drink
function S11c(ctx, t) { village(ctx, t, cm(kf(t, [[52.4, 2380], [53.4, 2392]]), kf(t, [[52.4, 2.1], [53.4, 2.2]]), kf(t, [[52.4, 1010], [53.4, 990]]))); }
// twilight: he walks home; the sparrows come back to his roof; he sits by his door   «يرحمكم من في السماء»
function S12(ctx, t) { const cam = (tt) => cl(kf(tt, [[53.4, -1150], [57.2, -1330], [60.0, -1350]]), kf(tt, [[53.4, 1.0], [57.2, 1.15], [60.0, 1.2]]), 1740); const out = village(ctx, t, cam(t)); if (out.R?.s) { const roofY = P2(cam(t), 0, ROOF_Y)[1]; ANCH.heaven = [out.R.sx, Math.max(330, Math.min(out.R.sy - out.R.s * 1.06 - 40, roofY - 70))]; } }
// dusk: the house, the lamp, the man on his bench; the hadith page and the source
function S13(ctx, t) { const u = K.ease.inOutSine(K.prog(t, 60.0, 68.0)); village(ctx, t, cl(K.lerp(-1350, -1300, u), K.lerp(1.2, 0.86, u), K.lerp(1740, 1770, u))); }
const SHOTS = [[0, S0, 0], [5.2, S1, 0.8], [12.2, S2, 0], [15.6, S3, 0], [18.4, S4, 0.6], [23.6, S5, 0.6], [27.6, S6, 0], [31.0, S7, 0],
  [35.8, S8, 0.9], [39.6, S9, 0], [44.6, S10, 0.9], [47.6, S11a, 0], [51.0, S11b, 0], [52.4, S11c, 0], [53.4, S12, 1.0], [60.0, S13, 0]];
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
  style: 'story_village', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 240, bottom: 940 }, hookBias: 0.06,
  endRegion: { top: 220, bottom: 1130 }, endBias: 0.2,
  scrim: 0.36, vignette: 0.45, grain: 0.045,
};
