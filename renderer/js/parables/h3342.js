// h3342 «قال الله تبارك وتعالى: أنا أغنى الشركاء عن الشرك، من عمل عملا أشرك فيه معي غيري تركته وشركه» (Abu Hurayrah; Muslim; hadith
// qudsi): STORY EPISODE for a SAYING (everyday men, no names, no claimed historical event). Built only from the hadith and its
// HadeethEnc explanation («إذا عَمِل عملًا من الطاعات وجَعَلَه لله ولغير الله … فيجبُ إخلاصُ العمل لله تعالى»): one day in a souk lane.
// In the morning a man gives a coin to a poor man sitting by the wall, but he looks round to the people at the potter's stall
// before he gives, lifts the coin high for them to see, and turns to them afterwards; at dusk another man gives to the same poor
// man quietly, bending down to him, and walks on to the mosque without turning to anyone.
//   0  cover: the lane at mid-morning: the man in the plum robe holds the coin high over the poor man's bowl (the title above)
//   1  hook + narrator line: the walled town in its valley of palms in the morning light (NO figure)
//   2  «قال الله تبارك وتعالى:» the souk lane wakes: a man sweeps, a porter passes, the potter sets out his pots (eye level)
//   3  «أنا أغنى الشركاء عن الشرك،» the potter and his customer bargaining face to face; the camera drifts to the poor man by the wall
//   4  the man in the plum robe walks up the lane; pigeons scatter before him; he sees the poor man and stops
//   5  «من عمل عملا» he turns to look at the people at the stall, turns back, takes a coin from his purse and lifts it high
//   6  close: the raised hand lets the coin fall into the wooden bowl
//   7  «أشرك فيه معي غيري» he turns to the people at the stall again and stands there, chin up; they go on with their bargaining;
//      he walks off
//   8  «تركته وشركه» time passes over the empty end of the lane (no figure): the shadows of the awnings swing round, the sky warms
//   9  dusk: the shops are shut, a lamp burns in the niche; a man in a cream robe and green cloak comes up the lane, sees the
//      poor man and crouches down to him
//  10  close: he lays a coin in the poor man's open hand and closes the fingers over it with his own hand
//  11  he rises and walks on to the souk gate and the mosque beyond it, without turning round; the hadith page, the source, the brand.
// Nothing for Allah: His words are caption text only, over eye-level street shots; no light from the sky, no rays, no glow on
// anyone, no judgement, nothing of the unseen. Never the Prophet ﷺ. Nobody is mocked. Faceless adult men only. No text here: every
// string comes from render_data.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX, LO, LOX, LB, LBX;
const A = {}, TOPC = [W / 2, 420];

// ------------------------------------------------------------------ the men (distinct, consistent looks)
const LK = {
  Gv: { skin: '#b98a64', beard: '#1a120c', robe: '#6a2c58', robe2: '#2e2a40', cloak: true, wrap: '#fbf7ee', wrapStyle: 'turban', trousers: '#3a2234' },   // gives to be seen
  Qt: { skin: '#c49a76', beard: '#5a3e26', robe: '#ece4d0', robe2: '#56704a', cloak: true, wrap: '#f4eee0', wrapStyle: 'ghutra', trousers: '#7a6e5a' }, // gives quietly
  Po: { skin: '#a87a58', beard: '#d8d2c6', robe: '#8a7c64', wrap: '#cdbf9e', wrapStyle: 'cap', trousers: '#5a5040' },                                // the poor man
  St: { skin: '#b07e5a', beard: '#3a2a1e', robe: '#b8743a', wrap: '#ece2cc', wrapStyle: 'cap', trousers: '#5a4430', apron: '#dccca6', rolled: true },  // the potter
  Cs: { skin: '#c8a080', beard: '#2a201a', robe: '#3e7486', wrap: '#f2ecde', wrapStyle: 'ghutra', trousers: '#3a4a50' },                             // his customer
  P1: { skin: '#a8764e', beard: '#2e2218', robe: '#8e8a5a', wrap: '#e6dcc4', wrapStyle: 'cap', trousers: '#4a4a3a', bundle: '#b08850' },              // a porter
  P2: { skin: '#bd9070', beard: '#6a5a4a', robe: '#c9b48a', wrap: '#f0e8d8', wrapStyle: 'turban', trousers: '#6a5a40', rolled: true },                // a sweeper
};

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const REST = [[-0.02, -0.5], [0.02, -0.49]];
const breathe = (t, ph = 0) => 0.006 * Math.sin(t * 1.9 + ph);
const cm = (X, z, hy) => ({ x: X, y: 0, z, hy, cx: W / 2 });
const cl = (X, z, sy, Y = GY) => cm(X, z, sy - Y * z);
function handScr(a, i) { const h = a.pose._hands?.[i] || a.pose.hands[i]; return [a.sx + a.facing * h[0] * a.s, a.sy + h[1] * a.s]; }
function lerpPose(p, q, u) {
  if (u <= 0) return p; if (u >= 1) return q;
  const L = (a, b) => a.map((v, i) => K.lerp(v, b[i], u));
  return { ...q, hip: L(p.hip, q.hip), lean: K.lerp(p.lean || 0, q.lean || 0, u), feet: p.feet.map((f, i) => L(f, q.feet[i])),
    hands: p.hands.map((h, i) => L(h, q.hands[i])), headTilt: K.lerp(p.headTilt || 0, q.headTilt || 0, u), sway: K.lerp(p.sway || 0, q.sway || 0, u) };
}
function poly(x, pts) { x.beginPath(); pts.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); x.closePath(); }

// ------------------------------------------------------------------ the time of day
const P0 = { top: '#3f78c0', mid: '#86b4e0', low: '#d0e4f0', hor: '#eeeedc', glow: '#ffb060', glowA: 0, star: 0, tint: '#141a3c', tintA: 0, lampA: 0,
  rim: '#fff2d6', rimA: 0.5, key: '#fff6e6', keyA: 0.2, amb: '#d8e0ff', ambA: 0.04, dir: -1, sh: 0.5, cw: 0, cn: 0, cloudA: 0.85, grade: '#fff2dc', gradeA: 0.06, sunX: -0.7, sunA: 1 };
const T_ = (o) => ({ ...P0, ...o });
const TOD = {
  morning: T_({}),
  noon: T_({ top: '#2f6cb6', mid: '#6fa6da', low: '#bcdaee', hor: '#dcecf4', dir: -0.3, sh: 0.22, sunX: 0, rimA: 0.4 }),
  golden: T_({ top: '#3a5aa0', mid: '#ae9eb4', low: '#ffc890', hor: '#ffd8a0', glow: '#ffb060', glowA: 0.4, tint: '#8a5a3a', tintA: 0.08, rim: '#ffb46c', rimA: 0.85, cw: 0.9, dir: 1, grade: '#ffd0a0', gradeA: 0.14, sh: 0.8, sunX: 0.9 }),
  sunset: T_({ top: '#34468a', mid: '#9a7aa0', low: '#f0a07a', hor: '#ffc890', glow: '#ff9a58', glowA: 0.5, tint: '#5a3a5a', tintA: 0.16, lampA: 0.3, rim: '#ffb070', rimA: 0.75, dir: 1, cw: 1, cloudA: 0.75, grade: '#ffd0b0', gradeA: 0.12, sh: 1.0, sunX: 1.2, sunA: 0.6 }),
  dusk: T_({ top: '#1e285a', mid: '#54487a', low: '#b8767e', hor: '#ec9c74', glow: '#ff8a50', glowA: 0.36, star: 0.25, tint: '#2a2450', tintA: 0.36, lampA: 0.9, rim: '#ffb070', rimA: 0.35, amb: '#2a2a58', ambA: 0.18, dir: 1, cw: 0.6, cn: 0.4, cloudA: 0.6, gradeA: 0.08, sh: 0, sunA: 0 }),
  blue: T_({ top: '#111842', mid: '#262e62', low: '#4e4676', hor: '#7c5672', glow: '#b06a5e', glowA: 0.16, star: 0.7, tint: '#161c44', tintA: 0.5, lampA: 1, rimA: 0.28, amb: '#1e2450', ambA: 0.3, dir: 1, cw: 0.15, cn: 0.85, cloudA: 0.45, gradeA: 0.05, sh: 0, sunA: 0 }),
};
const TODK = [[0, TOD.morning], [40.4, TOD.morning], [41.8, TOD.noon], [43.2, TOD.golden], [44.6, TOD.sunset], [46.2, TOD.dusk], [53, TOD.dusk], [64, TOD.blue], [80, TOD.blue]];
const todAt = (t) => K.palAt(t, TODK);
function lightOf(P) { return { dir: P.dir, rim: P.rim, rimA: P.rimA, key: P.key, keyA: P.keyA, amb: P.amb, ambA: P.ambA, shadow: '#1a1426', tex: 0.12 }; }

// ------------------------------------------------------------------ painting (setup)
const LIME = '#e4d2ac', WASH = '#eee5d2', OCHRE = '#d9b585', WOOD = '#6e4a2e', SHUT = '#2f6c84', TERRA = '#b8643a';
function wallTex(x, w, h, col, seed, dens = 240) {
  for (let i = 0; i < (w * h) / dens; i++) {
    const cx = K.rnd(i, seed) * w, cy = -K.rnd(i, seed + 1) * h;
    K.dab(x, cx, cy, 18 + K.rnd(i, seed + 2) * 60, 3 + K.rnd(i, seed + 3) * 7, (K.rnd(i, seed + 4) - 0.5) * 0.25, K.shade(col, (K.rnd(i, seed + 5) - 0.5) * 0.14), 0.3, i + seed * 1000, 3);
  }
}
function roundArch(x, a, b, spring) { x.moveTo(a, spring); x.arc((a + b) / 2, spring, (b - a) / 2, Math.PI, 0); }
// a horseshoe arch opening: the circle continues a little below the springing line
function horseshoe(x, a, b, base, spring) {
  const r = (b - a) / 2 * 1.1, cx = (a + b) / 2, k = Math.asin((b - a) / 2 / r);
  x.moveTo(a, base); x.lineTo(a, spring); x.arc(cx, spring - r * Math.cos(k), r, Math.PI / 2 + k, Math.PI / 2 - k + K.TAU, false); x.lineTo(b, base); x.closePath();
}
function doorArch(x, cx, w, hh, col) {
  x.fillStyle = K.shade(LIME, -0.12); x.beginPath(); x.moveTo(cx - w / 2 - 14, 0); x.lineTo(cx - w / 2 - 14, -hh); roundArch(x, cx - w / 2 - 14, cx + w / 2 + 14, -hh); x.lineTo(cx + w / 2 + 14, 0); x.closePath(); x.fill();
  x.fillStyle = col; x.beginPath(); x.moveTo(cx - w / 2, 0); x.lineTo(cx - w / 2, -hh); roundArch(x, cx - w / 2, cx + w / 2, -hh); x.lineTo(cx + w / 2, 0); x.closePath(); x.fill();
  x.strokeStyle = K.rgba('#000000', 0.25); x.lineWidth = 3; x.beginPath(); x.moveTo(cx, 0); x.lineTo(cx, -hh - w / 2); x.stroke();
  x.fillStyle = '#c8a050'; for (let r = 0; r < 4; r++) for (const s of [-1, 1]) { x.beginPath(); x.arc(cx + s * w * 0.25, -30 - r * hh * 0.28, 3.5, 0, K.TAU); x.fill(); }
}
function smallWin(x, cx, cy, w, h) {
  x.fillStyle = '#2a2420'; x.beginPath(); x.roundRect(cx - w / 2, cy, w, h, [w / 2, w / 2, 2, 2]); x.fill();
  x.fillStyle = SHUT; x.fillRect(cx - w / 2 - w * 0.55, cy + 6, w * 0.52, h - 6); x.fillRect(cx + w / 2 + 3, cy + 6, w * 0.52, h - 6);
  x.strokeStyle = K.rgba('#000000', 0.22); x.lineWidth = 2;
  for (let k = 0; k < 7; k++) { const y = cy + 12 + k * (h - 14) / 7; x.beginPath(); x.moveTo(cx - w / 2 - w * 0.55, y); x.lineTo(cx - w / 2 - 3, y); x.moveTo(cx + w / 2 + 3, y); x.lineTo(cx + w / 2 + 3 + w * 0.52, y); x.stroke(); }
}
// a wooden lattice bay window (mashrabiya) on an upper storey
function mashrabiya(x, cx, by, w, h) {
  x.fillStyle = K.shade(WOOD, -0.1); x.fillRect(cx - w / 2 - 10, by - 10, w + 20, 14);
  for (let k = 0; k < 3; k++) { x.fillStyle = WOOD; x.beginPath(); x.moveTo(cx - w / 2 + 10 + k * (w - 20) / 2, by + 4); x.lineTo(cx - w / 2 + 22 + k * (w - 20) / 2, by + 34); x.lineTo(cx - w / 2 + 34 + k * (w - 20) / 2, by + 4); x.closePath(); x.fill(); }
  x.fillStyle = '#8a6040'; x.fillRect(cx - w / 2, by - h, w, h - 8);
  x.save(); x.beginPath(); x.rect(cx - w / 2 + 8, by - h + 10, w - 16, h - 26); x.clip();
  x.fillStyle = '#2e2018'; x.fillRect(cx - w / 2, by - h, w, h);
  x.strokeStyle = '#a2744a'; x.lineWidth = 3;
  for (let u = -h; u < w + h; u += 14) { x.beginPath(); x.moveTo(cx - w / 2 + u, by - h); x.lineTo(cx - w / 2 + u - h, by); x.stroke(); x.beginPath(); x.moveTo(cx - w / 2 + u - h, by - h); x.lineTo(cx - w / 2 + u, by); x.stroke(); }
  x.restore();
  x.fillStyle = K.shade(WOOD, 0.1); x.fillRect(cx - w / 2 - 8, by - h - 12, w + 16, 14);
}
function pot(x, cx, by, s, kind, col) {
  const dk = K.shade(col, -0.28), lt = K.shade(col, 0.18);
  x.fillStyle = col; x.beginPath();
  if (kind === 0) { x.ellipse(cx, by - s * 0.42, s * 0.42, s * 0.4, 0, 0, K.TAU); x.fill(); x.fillRect(cx - s * 0.16, by - s * 0.98, s * 0.32, s * 0.24); x.fillStyle = dk; x.fillRect(cx - s * 0.22, by - s * 1.0, s * 0.44, s * 0.07); }
  else if (kind === 1) { x.moveTo(cx - s * 0.12, by - s * 1.25); x.quadraticCurveTo(cx - s * 0.5, by - s * 0.85, cx - s * 0.12, by); x.lineTo(cx + s * 0.12, by); x.quadraticCurveTo(cx + s * 0.5, by - s * 0.85, cx + s * 0.12, by - s * 1.25); x.closePath(); x.fill(); x.fillStyle = dk; x.fillRect(cx - s * 0.17, by - s * 1.3, s * 0.34, s * 0.07); x.strokeStyle = dk; x.lineWidth = s * 0.05; x.beginPath(); x.arc(cx - s * 0.26, by - s * 1.05, s * 0.12, 1.2, 4.6); x.stroke(); }
  else { x.ellipse(cx, by - s * 0.2, s * 0.5, s * 0.22, 0, 0, Math.PI); x.fill(); x.fillStyle = dk; x.beginPath(); x.ellipse(cx, by - s * 0.2, s * 0.5, s * 0.07, 0, 0, K.TAU); x.fill(); }
  x.fillStyle = K.rgba(lt, 0.6); x.beginPath(); x.ellipse(cx - s * 0.16, by - s * (kind === 1 ? 0.7 : 0.5), s * 0.06, s * 0.16, 0.2, 0, K.TAU); x.fill();
  x.strokeStyle = K.rgba('#f2e2c0', 0.5); x.lineWidth = s * 0.03; x.beginPath(); x.moveTo(cx - s * 0.3, by - s * (kind === 1 ? 0.62 : 0.45)); x.lineTo(cx + s * 0.3, by - s * (kind === 1 ? 0.62 : 0.45)); x.stroke();
}
// an arched shop recess: dark inside, shelves of goods ('pots' or 'spice' jars and cloth)
function shopRecess(x, cx, w, hh, kind, seed) {
  const top = -hh;
  x.fillStyle = K.shade(LIME, -0.1); x.beginPath(); x.moveTo(cx - w / 2 - 18, 0); x.lineTo(cx - w / 2 - 18, top + w / 2); roundArch(x, cx - w / 2 - 18, cx + w / 2 + 18, top + w / 2); x.lineTo(cx + w / 2 + 18, 0); x.closePath(); x.fill();
  const clip = () => { x.beginPath(); x.moveTo(cx - w / 2, 0); x.lineTo(cx - w / 2, top + w / 2); roundArch(x, cx - w / 2, cx + w / 2, top + w / 2); x.lineTo(cx + w / 2, 0); x.closePath(); };
  const g = x.createLinearGradient(0, top, 0, 0); g.addColorStop(0, '#2a1e16'); g.addColorStop(1, '#5a4430');
  x.fillStyle = g; clip(); x.fill();
  x.save(); clip(); x.clip();
  for (let r = 0; r < 3; r++) {
    const sy = -60 - r * 80;
    x.fillStyle = '#6a4a2c'; x.fillRect(cx - w / 2 + 14, sy, w - 28, 7);
    for (let k = 0; k < 8; k++) {
      const bx = cx - w / 2 + 36 + k * ((w - 60) / 7.4), q = K.rnd(r * 9 + k, seed);
      if (kind === 'pots') pot(x, bx, sy, 34 + q * 18, Math.floor(q * 3), K.shade(TERRA, (K.rnd(r * 9 + k, seed + 1) - 0.5) * 0.3));
      else if (k % 3 === 2) { const col = ['#c9553a', '#2f5e8a', '#e2c47a', '#3a7a5a'][(r + k) % 4]; x.fillStyle = col; x.beginPath(); x.ellipse(bx, sy - 22, 18, 21, 0, 0, K.TAU); x.fill(); x.strokeStyle = K.rgba('#000000', 0.25); x.lineWidth = 2; x.beginPath(); x.ellipse(bx, sy - 22, 9, 11, 0, 0, K.TAU); x.stroke(); }
      else { const col = ['#d8a040', '#a8402a', '#7a8a3a', '#c8783a', '#e8d070'][(r * 3 + k) % 5]; x.fillStyle = '#e8e0d0'; x.beginPath(); x.roundRect(bx - 13, sy - 44, 26, 44, 5); x.fill(); x.fillStyle = col; x.fillRect(bx - 11, sy - 30, 22, 28); x.fillStyle = '#8a6040'; x.fillRect(bx - 9, sy - 50, 18, 8); }
    }
  }
  const sg = x.createLinearGradient(0, top, 0, 0); sg.addColorStop(0, K.rgba('#1a120c', 0.55)); sg.addColorStop(1, K.rgba('#1a120c', 0.25));
  x.fillStyle = sg; x.fillRect(cx - w / 2, top - 20, w, -top + 20);
  x.restore();
}
function paintClouds(col, lit, seed) {
  return K.paintSky({ w: 2160, h: 900, seed, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.2, y1: 0.8, cover: 0.32, col, lit, litBottom: 0.4, sx: 620, sy: 80, flat: false } });
}
// the town on its rise: flat roofs, parapets, domes, a round minaret, palms (a distant layer)
const FT = { w: 3400, h: 1000, MIN: 2150, GAL: -600 };
function townY(u) { const v = u / FT.w; return -(140 + 260 * Math.exp(-(((v - 0.58) / 0.32) ** 2)) + 18 * Math.sin(v * 11)); }
function palmSil(x, bx, by, h, lean, col, i) {
  x.strokeStyle = col; x.lineCap = 'round'; x.lineWidth = h * 0.045;
  const tx = bx + lean * h, ty = by - h;
  x.beginPath(); x.moveTo(bx, by); x.quadraticCurveTo(bx + lean * h * 0.2, by - h * 0.6, tx, ty); x.stroke();
  x.fillStyle = col;
  for (let k = 0; k < 9; k++) {
    const a = -Math.PI / 2 + (k / 8 - 0.5) * 3.6 + (K.rnd(i * 13 + k, 77) - 0.5) * 0.3, L = h * (0.34 + K.rnd(i * 13 + k, 78) * 0.12);
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.7 + L * 0.25;
    x.beginPath(); x.moveTo(tx, ty); x.quadraticCurveTo((tx + ex) / 2 + Math.sin(a) * 8, (ty + ey) / 2 - L * 0.25, ex, ey);
    x.quadraticCurveTo((tx + ex) / 2, (ty + ey) / 2 - L * 0.12, tx, ty + 4); x.fill();
  }
}
function roundMinaret(x, cx, base, mw, mh, col) {
  const top = base - mh;
  const g = x.createLinearGradient(cx - mw / 2, 0, cx + mw / 2, 0); g.addColorStop(0, K.shade(col, 0.1)); g.addColorStop(0.55, col); g.addColorStop(1, K.shade(col, -0.18));
  x.fillStyle = g; x.beginPath(); x.moveTo(cx - mw / 2, base); x.lineTo(cx - mw * 0.42, top); x.lineTo(cx + mw * 0.42, top); x.lineTo(cx + mw / 2, base); x.closePath(); x.fill();
  x.fillStyle = K.rgba('#5a4430', 0.5); for (const f of [0.25, 0.55]) { x.beginPath(); x.roundRect(cx - mw * 0.08, top + mh * f, mw * 0.16, mh * 0.08, [mw * 0.08, mw * 0.08, 1, 1]); x.fill(); }
  // the gallery: a ring on brackets and a railing
  x.fillStyle = K.shade(col, -0.08); x.fillRect(cx - mw * 0.72, top - mw * 0.06, mw * 1.44, mw * 0.12);
  for (let k = 0; k < 5; k++) { x.fillStyle = K.shade(col, -0.2); x.beginPath(); x.moveTo(cx - mw * 0.6 + k * mw * 0.3, top + mw * 0.06); x.lineTo(cx - mw * 0.5 + k * mw * 0.3, top + mw * 0.22); x.lineTo(cx - mw * 0.4 + k * mw * 0.3, top + mw * 0.06); x.closePath(); x.fill(); }
  x.strokeStyle = K.shade(col, -0.1); x.lineWidth = Math.max(1.5, mw * 0.04);
  x.beginPath(); x.moveTo(cx - mw * 0.7, top - mw * 0.06); x.lineTo(cx - mw * 0.7, top - mw * 0.3); x.lineTo(cx + mw * 0.7, top - mw * 0.3); x.lineTo(cx + mw * 0.7, top - mw * 0.06); x.stroke();
  for (let u = -0.55; u < 0.6; u += 0.18) { x.beginPath(); x.moveTo(cx + u * mw, top - mw * 0.06); x.lineTo(cx + u * mw, top - mw * 0.3); x.stroke(); }
  // the upper shaft, the cap and the finial
  const lw = mw * 0.56, lh = mw * 1.0, lt = top - mw * 0.06 - lh;
  x.fillStyle = col; x.fillRect(cx - lw / 2, lt, lw, lh);
  x.fillStyle = K.shade(col, -0.16); x.fillRect(cx + lw / 2 - lw * 0.24, lt, lw * 0.24, lh);
  x.fillStyle = '#3a2e24'; x.beginPath(); x.roundRect(cx - lw * 0.16, lt + lh * 0.22, lw * 0.32, lh * 0.5, [lw * 0.16, lw * 0.16, 1, 1]); x.fill();
  x.fillStyle = '#3f7a6a'; x.beginPath(); x.moveTo(cx - lw / 2 - 3, lt); x.quadraticCurveTo(cx - lw * 0.45, lt - lw * 0.9, cx, lt - lw * 1.1); x.quadraticCurveTo(cx + lw * 0.45, lt - lw * 0.9, cx + lw / 2 + 3, lt); x.closePath(); x.fill();
  x.strokeStyle = '#b08a40'; x.lineWidth = Math.max(1.2, mw * 0.04); x.beginPath(); x.moveTo(cx, lt - lw * 1.1); x.lineTo(cx, lt - lw * 1.7); x.stroke();
  x.fillStyle = '#b08a40'; x.beginPath(); x.arc(cx, lt - lw * 1.35, mw * 0.05, 0, K.TAU); x.fill();
  return top - mw * 0.3;
}
function paintTown(withWall = true) {
  const { w, h } = FT, [c, x] = K.mk(w, h);
  x.setTransform(1, 0, 0, 1, 0, h);
  const hz = '#dfe6e8';
  // the rise under the town
  x.fillStyle = K.mix('#c8b088', hz, 0.25); x.beginPath(); x.moveTo(0, 0); for (let u = 0; u <= w; u += 16) x.lineTo(u, townY(u)); x.lineTo(w, 0); x.closePath(); x.fill();
  const HS = [];
  for (let i = 0; i < 230; i++) {
    const hx = 180 + K.rnd(i, 501) * 3000, top = townY(hx), dep = Math.pow(K.rnd(i, 502), 0.8);
    const by = top + 30 + dep * 200;
    if (by > -40 || Math.abs(hx - FT.MIN) < 120) continue;
    HS.push({ hx, by, bw: 60 + K.rnd(i, 503) * 90, bh: 40 + K.rnd(i, 504) * 60, i });
  }
  HS.sort((a, b) => a.by - b.by);
  for (const { hx, by, bw, bh, i } of HS) {
    const base = K.rnd(i, 505) < 0.5 ? WASH : K.rnd(i, 505) < 0.8 ? LIME : OCHRE, col = K.mix(K.shade(base, (K.rnd(i, 506) - 0.5) * 0.12), hz, 0.25);
    if (K.rnd(i, 509) < 0.16) palmSil(x, hx - 16, by - bh * 0.3, 150 + K.rnd(i, 510) * 70, (K.rnd(i, 511) - 0.5) * 0.3, K.mix('#4e6a3a', hz, 0.3), i);
    x.fillStyle = col; x.fillRect(hx, by - bh, bw, bh);
    x.fillStyle = K.shade(col, -0.16); x.fillRect(hx + bw - 13, by - bh, 13, bh);
    x.fillStyle = K.shade(col, 0.08); x.fillRect(hx - 2, by - bh - 6, bw + 4, 7);
    if (K.rnd(i, 512) < 0.12) { x.fillStyle = K.shade(col, 0.06); x.beginPath(); x.ellipse(hx + bw / 2, by - bh, bw * 0.3, bw * 0.28, 0, Math.PI, 0); x.fill(); }
    for (let k = 0; k < 3; k++) if (K.rnd(i * 5 + k, 507) > 0.45) { x.fillStyle = K.mix('#3a2e24', hz, 0.3); x.beginPath(); x.roundRect(hx + 12 + k * (bw - 34) / 2.4, by - bh + 16 + (k % 2) * 10, 10, 16, [5, 5, 0, 0]); x.fill(); }
  }
  // the mosque: its hall and dome, the round minaret
  const mb = townY(FT.MIN) + 130, hc = K.mix(WASH, hz, 0.2);
  x.fillStyle = hc; x.fillRect(FT.MIN - 60, mb - 110, 300, 110);
  x.fillStyle = K.shade(hc, 0.05); x.beginPath(); x.ellipse(FT.MIN + 110, mb - 110, 70, 64, 0, Math.PI, 0); x.fill();
  x.fillStyle = K.mix('#3f7a6a', hz, 0.2); x.fillRect(FT.MIN + 106, mb - 196, 8, 22);
  FT.GAL = roundMinaret(x, FT.MIN, mb - 90, 56, 420, K.mix(WASH, hz, 0.15));
  // the town wall along the bottom with its gate
  const ww = K.mix(OCHRE, hz, 0.18);
  if (withWall) {
  x.fillStyle = ww; x.fillRect(0, -120, w, 120);
  for (let u = 0; u < w; u += 40) { x.beginPath(); x.moveTo(u + 4, -120); x.lineTo(u + 4, -140); x.lineTo(u + 20, -150); x.lineTo(u + 36, -140); x.lineTo(u + 36, -120); x.closePath(); x.fill(); }
  for (const tx of [300, 1100, 1900, 2700]) { x.fillStyle = K.shade(ww, 0.04); x.fillRect(tx - 50, -200, 100, 200); x.fillStyle = K.shade(ww, -0.15); x.fillRect(tx + 30, -200, 20, 200); }
  x.fillStyle = K.mix('#3a2a1c', hz, 0.3); x.beginPath(); x.moveTo(1460, 0); x.lineTo(1460, -70); x.arc(1500, -70, 40, Math.PI, 0); x.lineTo(1540, 0); x.closePath(); x.fill();
  }
  if (withWall) { const hg = x.createLinearGradient(0, -260, 0, 0); hg.addColorStop(0, K.rgba(hz, 0)); hg.addColorStop(1, K.rgba(hz, 0.4)); x.fillStyle = hg; x.fillRect(0, -260, w, 260); }
  return c;
}
function paintPalm(seed) {
  const [c, x] = K.mk(520, 900);
  x.translate(260, 900);
  const lean = (K.rnd(1, seed) - 0.5) * 0.25, h = 760, tx = lean * h, ty = -h;
  x.strokeStyle = '#7a6448'; x.lineWidth = 34; x.lineCap = 'round';
  x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(lean * h * 0.2, -h * 0.6, tx, ty); x.stroke();
  x.strokeStyle = K.rgba('#3a2a1c', 0.35); x.lineWidth = 3;
  for (let k = 1; k < 26; k++) { const u = k / 26, px = lean * h * 0.2 * 2 * u * (1 - u) + tx * u * u, py = -h * 0.6 * 2 * u * (1 - u) + ty * u * u; x.beginPath(); x.moveTo(px - 15, py + 4); x.lineTo(px + 15, py - 4); x.stroke(); }
  for (let k = 0; k < 14; k++) {
    const a = -Math.PI / 2 + (k / 13 - 0.5) * 3.9 + (K.rnd(k, seed + 2) - 0.5) * 0.25, L = 250 + K.rnd(k, seed + 3) * 90;
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.6 + L * 0.35;
    const col = K.shade('#4e7a3a', (K.rnd(k, seed + 4) - 0.5) * 0.3);
    x.strokeStyle = K.shade(col, -0.2); x.lineWidth = 5; x.beginPath(); x.moveTo(tx, ty); x.quadraticCurveTo((tx + ex) / 2, (ty + ey) / 2 - L * 0.3, ex, ey); x.stroke();
    x.strokeStyle = col; x.lineWidth = 2.5;
    for (let j = 1; j < 16; j++) {
      const u = j / 16, px = (1 - u) * (1 - u) * tx + 2 * u * (1 - u) * ((tx + ex) / 2) + u * u * ex, py = (1 - u) * (1 - u) * ty + 2 * u * (1 - u) * ((ty + ey) / 2 - L * 0.3) + u * u * ey;
      const ll = 46 * (1 - u * 0.6);
      for (const s of [-1, 1]) { x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a + s * 1.1 + 0.6) * ll, py + Math.sin(a + s * 1.1 + 0.6) * ll * 0.8 + ll * 0.4); x.stroke(); }
    }
  }
  x.fillStyle = '#a8542a'; for (let k = 0; k < 7; k++) { x.beginPath(); x.arc(tx + (k - 3) * 9, ty + 24 + (k % 2) * 8, 7, 0, K.TAU); x.fill(); }
  return c;
}
function paintGround() {
  const [c, x] = K.mk(2400, 1500);
  const g = x.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, '#d8c69e'); g.addColorStop(0.3, '#ccb88e'); g.addColorStop(1, '#ae9a72');
  x.fillStyle = g; x.fillRect(0, 0, 2400, 1500);
  for (let i = 0; i < 1100; i++) { const cx = K.rnd(i, 811) * 2400, cy = Math.pow(K.rnd(i, 812), 0.9) * 1500; for (const ox of [-2400, 0, 2400]) K.dab(x, cx + ox, cy, (16 + K.rnd(i, 813) * 60) * (0.6 + cy / 900), 3 + cy / 300, 0, K.shade('#c8b48a', (K.rnd(i, 814) - 0.5) * 0.2), 0.3, i + 5000, 3); }
  // cobbles set in the packed earth (bigger towards the viewer)
  for (let i = 0; i < 700; i++) {
    const cy = Math.pow(K.rnd(i, 821), 0.8) * 1500, cx = K.rnd(i, 822) * 2400, s = (6 + K.rnd(i, 823) * 10) * (0.5 + cy / 500);
    x.fillStyle = K.shade('#b8a47e', (K.rnd(i, 824) - 0.5) * 0.25); x.beginPath(); x.ellipse(cx, cy, s, s * 0.55, 0, 0, K.TAU); x.fill();
    x.fillStyle = K.rgba('#fff4dc', 0.25); x.beginPath(); x.ellipse(cx - s * 0.2, cy - s * 0.18, s * 0.5, s * 0.2, 0, 0, K.TAU); x.fill();
  }
  const sh = x.createLinearGradient(0, 0, 0, 60); sh.addColorStop(0, K.rgba('#2a1a0e', 0.3)); sh.addColorStop(1, K.rgba('#2a1a0e', 0));
  x.fillStyle = sh; x.fillRect(0, 0, 2400, 60);
  return c;
}
// the souk lane: house fronts, the potter's shop, the plain wall with the lamp niche, the spice shop, the souk gate (an open arch)
const LN = { x0: -1700, w: 3400, h: 860, GX: 1290, GW: 300, GH: 440, NX: 270, NY: -420 };
const SEGS = [
  { a: -1700, b: -1180, hh: 580, col: WASH, k: 0 },
  { a: -1180, b: -420, hh: 650, col: OCHRE, k: 1 },
  { a: -420, b: 330, hh: 520, col: LIME, k: 2 },
  { a: 330, b: 980, hh: 610, col: WASH, k: 3 },
  { a: 980, b: 1700, hh: 840, col: LIME, k: 4 },
];
function paintLane() {
  const { w, h } = LN, pad = 10, U = (X) => X - LN.x0;
  const [c, x] = K.mk((w + 2 * pad) * PS, (h + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, h * PS);
  for (const s of SEGS) {
    const u0 = U(s.a), sw = s.b - s.a, col = s.col;
    x.fillStyle = col; x.fillRect(u0, -s.hh, sw, s.hh + 6);
    x.save(); x.beginPath(); x.rect(u0, -s.hh, sw, s.hh + 6); x.clip(); x.translate(u0, 0); wallTex(x, sw, s.hh, col, 300 + s.k * 7, 230); x.restore();
    x.fillStyle = K.shade(col, 0.07); x.fillRect(u0 - 4, -s.hh - 12, sw + 8, 14);
    x.fillStyle = K.rgba('#000000', 0.08); x.fillRect(u0 + sw - 12, -s.hh, 12, s.hh);
    // a dado of darker plaster along the foot of the wall
    x.fillStyle = K.rgba(K.shade(col, -0.3), 0.22); x.fillRect(u0, -70, sw, 70);
  }
  // house A: a door, a window, a bay window
  doorArch(x, U(-1450), 120, 190, SHUT); smallWin(x, U(-1290), -330, 52, 84); mashrabiya(x, U(-1460), -380, 150, 120);
  // the potter's shop (pots on the shelves) and a bay window above it
  shopRecess(x, U(-570), 380, 300, 'pots', 41); mashrabiya(x, U(-870), -420, 170, 130); smallWin(x, U(-330), -500, 46, 76);
  // the plain wall: the lamp niche above the poor man's place, a high window; a bougainvillea on the corner
  x.fillStyle = K.shade(LIME, -0.08); x.beginPath(); x.roundRect(U(LN.NX) - 38, LN.NY - 70, 76, 94, [38, 38, 2, 2]); x.fill();
  x.fillStyle = '#3a2a1e'; x.beginPath(); x.roundRect(U(LN.NX) - 28, LN.NY - 60, 56, 80, [28, 28, 2, 2]); x.fill();
  x.fillStyle = K.shade(LIME, 0.08); x.fillRect(U(LN.NX) - 44, LN.NY + 20, 88, 9);
  smallWin(x, U(-60), -430, 46, 70);
  x.strokeStyle = '#6a4a30'; x.lineWidth = 6; x.lineCap = 'round';
  x.beginPath(); x.moveTo(U(-400), 0); x.quadraticCurveTo(U(-430), -200, U(-380), -420); x.quadraticCurveTo(U(-340), -500, U(-250), -520); x.stroke();
  for (let i = 0; i < 150; i++) {
    const u = K.rnd(i, 371), bx = U(-400) + Math.sin(u * 7) * 30 + K.rnd(i, 372) * 160 * u, by = -60 - u * 460 - K.rnd(i, 377) * 40, r = 9 + K.rnd(i, 373) * 10;
    x.fillStyle = K.rnd(i, 376) < 0.55 ? K.shade('#c83a7a', (K.rnd(i, 374) - 0.5) * 0.3) : K.shade('#4e7a3a', (K.rnd(i, 374) - 0.5) * 0.3);
    x.beginPath(); x.ellipse(bx, by, r, r * 0.8, K.rnd(i, 375) * 3, 0, K.TAU); x.fill();
  }
  // the spice and cloth shop, a window and a bay window
  shopRecess(x, U(650), 380, 300, 'spice', 61); mashrabiya(x, U(500), -430, 150, 120); smallWin(x, U(860), -470, 46, 76);
  // the souk gate: a tall block with a horseshoe arch cut through it (the far town shows through), striped voussoirs
  const gx = U(LN.GX), gw = LN.GW, spring = -LN.GH + gw * 0.55;
  x.save(); x.beginPath(); horseshoe(x, gx - gw / 2 - 40, gx + gw / 2 + 40, 0, spring); x.clip();
  for (let k = 0; k < 15; k++) { const a0 = Math.PI + k * (Math.PI / 15) - 0.3, a1 = a0 + Math.PI / 15; x.fillStyle = k % 2 ? TERRA : WASH; x.beginPath(); x.moveTo(gx, spring); x.arc(gx, spring - 10, gw, a0, a1); x.closePath(); x.fill(); }
  x.fillStyle = K.shade(LIME, -0.08); x.fillRect(gx - gw / 2 - 40, spring + 20, 40, -spring); x.fillRect(gx + gw / 2, spring + 20, 40, -spring);
  x.restore();
  x.strokeStyle = SHUT; x.lineWidth = 8; x.strokeRect(gx - gw / 2 - 70, -LN.GH - 70, gw + 140, LN.GH + 70);
  x.save(); x.globalCompositeOperation = 'destination-out'; x.beginPath(); horseshoe(x, gx - gw / 2, gx + gw / 2, 2, spring); x.fill(); x.restore();
  x.fillStyle = K.shade(LIME, 0.06); for (let u = U(980); u < U(1700); u += 44) { x.beginPath(); x.moveTo(u + 4, -840); x.lineTo(u + 4, -862); x.lineTo(u + 22, -874); x.lineTo(u + 40, -862); x.lineTo(u + 40, -840); x.closePath(); x.fill(); }
  // the stone strip along the foot of all the walls
  x.fillStyle = K.shade(LIME, -0.16); x.fillRect(0, -18, w, 18);
  x.save(); x.globalCompositeOperation = 'destination-out'; x.beginPath(); horseshoe(x, gx - gw / 2, gx + gw / 2, 2, spring); x.fill(); x.restore();
  return { c, X0: LN.x0 - pad, Y0: FB - h, w: w + 2 * pad, h: h + 6 };
}
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H); [LO, LOX] = K.mk(W / 2, H / 2); [LB, LBX] = K.mk(W, H);
  A.clouds = { day: paintClouds('#d6e2ee', '#ffffff', 63), warm: paintClouds('#c88a8a', '#ffd2a0', 64), night: paintClouds('#3a3a66', '#6a5a80', 65) };
  A.town = paintTown();
  { const tw = paintTown(false), [c, x] = K.mk(tw.width * 0.6, tw.height * 0.6); x.drawImage(tw, 0, 0, c.width, c.height); A.townS = c; }
  A.palm = [paintPalm(901), paintPalm(931)];
  A.ground = paintGround();
  A.lane = paintLane();
}

// ------------------------------------------------------------------ the sky and the generic stage
function sky(ctx, cam, t, P, o = {}) {
  const hz = cam.hy - 30 * cam.z, g = ctx.createLinearGradient(0, hz - 1800, 0, hz);
  g.addColorStop(0, P.top); g.addColorStop(0.45, P.mid); g.addColorStop(0.82, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // the glow of the horizon after sunset (a band, never a sun disk or rays)
  K.haze(ctx, hz - 40, 300, P.glow, P.glowA * 0.6);
  K.stars(ctx, t, { n: 200, y0: 0, y1: Math.max(200, hz - 300), a: P.star, seed: 17, ox: -t * 1.5 });
  const drift = -((o.cloudT ?? t) * 9 + cam.x * 0.03);
  for (const [c, a] of [[A.clouds.day, (1 - P.cw) * (1 - P.cn)], [A.clouds.warm, P.cw * (1 - P.cn)], [A.clouds.night, P.cn]]) {
    if (a * P.cloudA < 0.01) continue;
    const cw = c.width;
    ctx.save(); ctx.globalAlpha = a * P.cloudA; for (let x = ((drift % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(c, x, hz - 1550, cw, c.height); ctx.restore();
  }
}
// set pieces drawn into the layer buffer and tinted towards the evening colour
function lit(ctx, P, fn) {
  LBX.setTransform(1, 0, 0, 1, 0, 0); LBX.globalAlpha = 1; LBX.globalCompositeOperation = 'source-over'; LBX.filter = 'none'; LBX.clearRect(0, 0, W, H);
  fn(LBX);
  const a = Math.min(0.85, P.tintA);
  if (a > 0.005) { LBX.globalCompositeOperation = 'source-atop'; LBX.globalAlpha = a; LBX.fillStyle = P.tint; LBX.fillRect(0, 0, W, H); LBX.globalCompositeOperation = 'source-over'; LBX.globalAlpha = 1; }
  ctx.drawImage(LB, 0, 0);
}
function sprite(ctx, cam, S) { const [x0, y0, z] = K.proj(cam, S.X0, S.Y0, 1); ctx.drawImage(S.c, x0, y0, S.w * z, S.h * z); }
function ground(ctx, cam) { K.drawLayer(ctx, cam, { variants: [A.ground], p: 1, x0: -1200, y0: FB - 4, tile: true }, 0); }
function townLayer(ctx, cam, fx, lift, p, small = false) { const c = small ? A.townS : A.town; K.drawLayer(ctx, cam, { variants: [c], p, x0: fx, y0: FB - lift - c.height, tile: small }, 0); }
function castShadow(ctx, sx, sy, s, P, al = 1) {
  if (P.sh <= 0.05 || P.sunA <= 0.05) return;
  ctx.save(); ctx.globalAlpha = 0.17 * al * Math.min(1, P.sh * 2) * P.sunA; ctx.translate(sx, sy); ctx.transform(1, 0, -P.dir * P.sh * 0.8, 0.09, 0, 0);
  ctx.drawImage(K.glowSprite('#1a0e06'), -s * 0.17, -s, s * 0.34, s); ctx.restore();
}
function drawMan(ctx, cam, a, P) {
  const [x, y, z] = K.proj(cam, a.X, a.Y, 1), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  a.sx = x; a.sy = y; a.s = s;
  if (x < -s || x > W + s || al <= 0.01) return a;
  if (a.pose.mode === 'stand') castShadow(ctx, x, y, s, P, al);
  K.figure(ctx, x, y, s, a.facing, a.pose, a.look, lightOf(P), { shadowA: 0.36 * al, alpha: al });
  return a;
}
function layer(list) { list.sort((p, q) => p.Y - q.Y); for (const it of list) it.f(); }
function finish(ctx, t, P) {
  if (P.gradeA > 0.005) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.gradeA; ctx.fillStyle = P.grade; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  K.motes(ctx, t, { n: 14, y0: 500, y1: 1750, col: '#fff0d8', a: 0.14 * (1 - P.cn * 0.7), r: [1.2, 2.6], rise: 5, seed: 81 });
}
// a pigeon (side view)
function bird(ctx, x, y, s, flap, f = 1, col = '#e8e6e2') {
  ctx.save(); ctx.translate(x, y); ctx.scale(f, 1);
  ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, 0, 9 * s, 4.5 * s, -0.1, 0, K.TAU); ctx.fill();
  ctx.beginPath(); ctx.arc(8 * s, -3 * s, 3.2 * s, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.shade(col, -0.25);
  ctx.beginPath(); ctx.moveTo(-2 * s, -1 * s); ctx.quadraticCurveTo(-6 * s, -14 * s * flap, -14 * s, -16 * s * flap); ctx.quadraticCurveTo(-8 * s, -4 * s, 3 * s, 0); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-8 * s, 0); ctx.lineTo(-15 * s, -2 * s); ctx.lineTo(-15 * s, 2 * s); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// pigeons pecking on the ground; each flies up when the walker passes (fly = [time, X of the walker] or null)
const PIG = [[-760, GY + 60], [-700, GY + 80], [-640, GY + 52], [-420, GY + 72], [-360, GY + 58], [320, GY + 66], [420, GY + 80]];
function pigeons(ctx, cam, t, flyBy) {
  for (const [k, [X, Y]] of PIG.entries()) {
    let tf = 1e9;
    if (flyBy) tf = flyBy(X);
    const u = t - tf;
    const [x0, y0, z] = K.proj(cam, X + 8 * Math.sin(t * 0.4 + k), Y, 1);
    if (u > 0) {
      const dir = k % 2 ? 1 : -1, x = x0 + dir * u * 260 * z + Math.sin(u * 3 + k) * 20 * z, y = y0 - 8 * z - u * 320 * z - u * u * 60 * z;
      if (y > -60) bird(ctx, x, y, 1.4 * z, Math.sin(t * 16 + k * 2), dir, k % 3 ? '#cfcac4' : '#9a9aa4');
      continue;
    }
    const peck = Math.max(0, Math.sin(t * 3 + k * 1.7)) ** 6;
    ctx.save(); ctx.translate(x0, y0 - 6 * z); ctx.rotate(0.35 * peck); bird(ctx, 0, 0, 1.4 * z, 0.1, k % 2 ? 1 : -1, k % 3 ? '#cfcac4' : '#9a9aa4'); ctx.restore();
  }
}
// a clay lamp in a niche (screen), burning when P.lampA > 0
function lamp(ctx, x, y, z, t, on) {
  ctx.fillStyle = '#9a6234'; ctx.beginPath(); ctx.ellipse(x, y - 6 * z, 18 * z, 8 * z, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#7a4a26'; ctx.beginPath(); ctx.ellipse(x, y - 1 * z, 14 * z, 4 * z, 0, 0, Math.PI); ctx.fill();
  ctx.fillStyle = '#9a6234'; poly(ctx, [[x + 10 * z, y - 9 * z], [x + 24 * z, y - 13 * z], [x + 22 * z, y - 7 * z]]); ctx.fill();
  if (on <= 0.01) return;
  const fl = 0.9 + 0.06 * Math.sin(t * 7.3) + 0.04 * Math.sin(t * 13.1 + 1);
  const fh = (16 + 3 * Math.sin(t * 9)) * z * on, fx = x + 23 * z, fy = y - 13 * z, sw = Math.sin(t * 3.1) * 2 * z;
  K.glow(ctx, fx, fy - fh * 0.4, 110 * z, '#ffa850', 0.34 * fl * on);
  ctx.fillStyle = '#ffd98a'; ctx.beginPath(); ctx.moveTo(fx - 4.5 * z, fy); ctx.quadraticCurveTo(fx - 4 * z, fy - fh * 0.6, fx + sw, fy - fh); ctx.quadraticCurveTo(fx + 4.5 * z, fy - fh * 0.6, fx + 4.5 * z, fy); ctx.closePath(); ctx.fill();
  K.glow(ctx, fx, fy - fh * 0.4, 44 * z, '#fff0c0', 0.75 * fl * on);
}

// ------------------------------------------------------------------ the lane's moving parts
// an awning of striped cloth on poles over a shop front: back edge on the wall at height `top`, front edge `dep` lower
// (closer to the viewer); roll 0 open .. 1 rolled up against the wall; its shadow falls on the wall with the sun (P.sunX)
function awning(ctx, cam, t, X0, X1, top, dep, cA, cB, roll, P, seed) {
  const p = (X, Y) => K.proj(cam, X, Y, 1), z = cam.z;
  const d = dep * (1 - roll), [bx0, by] = p(X0, FB - top), [bx1] = p(X1, FB - top), [fx0, fy] = p(X0 - 26 * (1 - roll), FB - top + d), [fx1] = p(X1 + 26 * (1 - roll), FB - top + d);
  // shadow on the wall
  if (P.sunA > 0.05 && roll < 0.95) {
    const sx = P.sunX * 110 * z, sh = (80 + 120 * Math.abs(P.sunX) + 60 * P.sh) * z * (1 - roll);
    ctx.save(); ctx.globalAlpha = 0.2 * P.sunA; ctx.fillStyle = '#2a1a10';
    poly(ctx, [[bx0, by], [bx1, by], [bx1 + sx, by + sh], [bx0 + sx, by + sh]]); ctx.fill(); ctx.restore();
  }
  // poles
  if (roll < 0.9) {
    const [, gy] = p(0, FB + 54);
    ctx.strokeStyle = WOOD; ctx.lineWidth = 7 * z; ctx.lineCap = 'round';
    for (const fx of [fx0 + 8 * z, fx1 - 8 * z]) { ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx + (fx > (bx0 + bx1) / 2 ? 6 : -6) * z, gy); ctx.stroke(); }
  }
  // the cloth in stripes, a scalloped front edge that stirs in the air
  const n = 9, sway = 3 * z * Math.sin(t * 1.6 + seed);
  for (let k = 0; k < n; k++) {
    const u0 = k / n, u1 = (k + 1) / n;
    ctx.fillStyle = k % 2 ? cA : cB;
    poly(ctx, [[K.lerp(bx0, bx1, u0), by], [K.lerp(bx0, bx1, u1), by], [K.lerp(fx0, fx1, u1), fy + sway], [K.lerp(fx0, fx1, u0), fy + sway]]); ctx.fill();
  }
  ctx.fillStyle = K.rgba('#000000', 0.12); poly(ctx, [[bx0, by], [bx1, by], [bx1, by + 10 * z], [bx0, by + 10 * z]]); ctx.fill();
  if (roll < 0.95) {
    const sc = 14 * z;
    for (let k = 0; k < Math.ceil((fx1 - fx0) / (sc * 2)); k++) {
      const cx = fx0 + sc + k * sc * 2, ph = Math.sin(t * 2.3 + k * 0.7 + seed) * 2 * z;
      ctx.fillStyle = Math.floor((cx - fx0) / ((fx1 - fx0) / n)) % 2 ? cA : cB;
      ctx.beginPath(); ctx.arc(cx, fy + sway + ph, sc, 0, Math.PI); ctx.fill();
    }
  } else {
    ctx.fillStyle = cA; ctx.beginPath(); ctx.roundRect(bx0, by - 6 * z, bx1 - bx0, 22 * z, 11 * z); ctx.fill();
    ctx.fillStyle = cB; for (let k = 0; k < 9; k += 2) ctx.fillRect(K.lerp(bx0, bx1, k / 9), by - 6 * z, (bx1 - bx0) / 9, 22 * z);
    ctx.fillStyle = K.rgba('#000000', 0.15); ctx.fillRect(bx0, by + 8 * z, bx1 - bx0, 4 * z);
  }
}
// wooden shutters drawn over a shop recess (closed at night): u 0 open .. 1 closed
function shutters(ctx, cam, cx, w, hh, u) {
  if (u <= 0.01) return;
  const p = (X, Y) => K.proj(cam, X, Y, 1), z = cam.z;
  const [x0, y0] = p(cx - w / 2, FB), [x1] = p(cx + w / 2, FB), [, yt] = p(0, FB - hh + w / 2);
  ctx.save();
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0, yt); ctx.arc((x0 + x1) / 2, yt, (x1 - x0) / 2, Math.PI, 0); ctx.lineTo(x1, y0); ctx.closePath(); ctx.clip();
  const ww = (x1 - x0) / 2 * u;
  for (const [a, b] of [[x0, x0 + ww], [x1 - ww, x1]]) {
    ctx.fillStyle = '#7a5434'; ctx.fillRect(a, yt - (x1 - x0), b - a, y0 - yt + (x1 - x0));
    ctx.strokeStyle = K.rgba('#000000', 0.25); ctx.lineWidth = 2 * z;
    for (let k = 0; k < 6; k++) { const xx = a + (b - a) * k / 6; ctx.beginPath(); ctx.moveTo(xx, yt - (x1 - x0)); ctx.lineTo(xx, y0); ctx.stroke(); }
    ctx.fillStyle = '#4a3220'; ctx.fillRect(a, y0 - (y0 - yt) * 0.45, b - a, 8 * z); ctx.fillRect(a, y0 - (y0 - yt) * 0.85, b - a, 8 * z);
  }
  ctx.restore();
}
// the potter's stall table with its pots (the potter may hold one up: held = index or -1)
const TB = { X0: -660, X1: -480, Y: FB + 40, top: 118 };
const POTS = [[-640, 0, 0.95], [-605, 1, 1.0], [-568, 0, 0.85], [-535, 2, 0.95], [-505, 1, 0.9]];
function stall(ctx, cam, t, held, empty) {
  const p = (X, Y) => K.proj(cam, X, Y, 1), z = cam.z;
  const [x0, y0] = p(TB.X0, TB.Y), [x1] = p(TB.X1, TB.Y), top = y0 - TB.top * z;
  ctx.save(); ctx.globalAlpha = 0.3; ctx.drawImage(K.glowSprite('#000000'), x0 - 20 * z, y0 - 10 * z, x1 - x0 + 40 * z, 20 * z); ctx.restore();
  const g = ctx.createLinearGradient(0, top, 0, y0); g.addColorStop(0, '#9a7448'); g.addColorStop(1, '#6a4a2c');
  ctx.fillStyle = g; ctx.fillRect(x0, top + 10 * z, x1 - x0, y0 - top - 10 * z);
  ctx.fillStyle = '#b08a5a'; ctx.fillRect(x0 - 8 * z, top, x1 - x0 + 16 * z, 12 * z);
  if (empty) { ctx.fillStyle = '#8a7a5a'; ctx.beginPath(); ctx.moveTo(x0 - 6 * z, top); ctx.quadraticCurveTo((x0 + x1) / 2, top - 30 * z, x1 + 6 * z, top); ctx.lineTo(x1 + 10 * z, top + 40 * z); ctx.lineTo(x0 - 10 * z, top + 40 * z); ctx.closePath(); ctx.fill(); return; }
  POTS.forEach(([X, k, s], i) => { if (i === held) return; const [px] = p(X, 0); pot(ctx, px, top, 56 * s * z, k, K.shade(TERRA, (i % 3 - 1) * 0.1)); });
}
// spice baskets in front of the spice shop
function spices(ctx, cam, closed) {
  const z = cam.z, cols = ['#c8783a', '#a8402a', '#e2b040', '#7a8a3a', '#b05a30'];
  for (let k = 0; k < 5; k++) {
    const [x, y] = K.proj(cam, 520 + k * 62, FB + 54 + (k % 2) * 10, 1);
    ctx.fillStyle = '#a07848'; ctx.beginPath(); ctx.moveTo(x - 26 * z, y - 40 * z); ctx.lineTo(x + 26 * z, y - 40 * z); ctx.lineTo(x + 22 * z, y); ctx.lineTo(x - 22 * z, y); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = K.rgba('#5a3a1e', 0.5); ctx.lineWidth = 2 * z; for (let j = 1; j < 4; j++) { ctx.beginPath(); ctx.moveTo(x - 25 * z, y - 40 * z + j * 10 * z); ctx.lineTo(x + 25 * z, y - 40 * z + j * 10 * z); ctx.stroke(); }
    if (closed) { ctx.fillStyle = '#d8c8a4'; ctx.beginPath(); ctx.ellipse(x, y - 40 * z, 27 * z, 8 * z, 0, 0, K.TAU); ctx.fill(); continue; }
    ctx.fillStyle = cols[k]; ctx.beginPath(); ctx.moveTo(x - 26 * z, y - 40 * z); ctx.quadraticCurveTo(x, y - 82 * z, x + 26 * z, y - 40 * z); ctx.closePath(); ctx.fill();
    ctx.fillStyle = K.rgba('#fff2d8', 0.25); ctx.beginPath(); ctx.ellipse(x - 7 * z, y - 56 * z, 6 * z, 10 * z, -0.4, 0, K.TAU); ctx.fill();
  }
}
// the poor man's straw mat and his wooden bowl (coins: how many lie in it)
const PO = { X: 50, Y: FB + 30 }, BOWL = { X: -88, Y: FB + 54 };
function mat(ctx, cam) {
  const [x0, y] = K.proj(cam, -60, PO.Y + 6, 1), [x1] = K.proj(cam, 140, PO.Y + 6, 1), z = cam.z;
  ctx.fillStyle = '#c8a868'; ctx.beginPath(); ctx.roundRect(x0, y - 9 * z, x1 - x0, 16 * z, 4 * z); ctx.fill();
  ctx.strokeStyle = K.rgba('#7a5a30', 0.5); ctx.lineWidth = 2 * z; for (let u = x0 + 8 * z; u < x1; u += 12 * z) { ctx.beginPath(); ctx.moveTo(u, y - 8 * z); ctx.lineTo(u - 4 * z, y + 6 * z); ctx.stroke(); }
}
function bowl(ctx, cam, coins, t) {
  const [x, y, z] = K.proj(cam, BOWL.X, BOWL.Y, 1);
  ctx.save(); ctx.globalAlpha = 0.3; ctx.drawImage(K.glowSprite('#000000'), x - 40 * z, y - 6 * z, 80 * z, 14 * z); ctx.restore();
  ctx.fillStyle = '#7a5232'; ctx.beginPath(); ctx.moveTo(x - 34 * z, y - 24 * z); ctx.quadraticCurveTo(x - 30 * z, y, x, y); ctx.quadraticCurveTo(x + 30 * z, y, x + 34 * z, y - 24 * z); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#4a3020'; ctx.beginPath(); ctx.ellipse(x, y - 24 * z, 34 * z, 8 * z, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = '#9a6a42'; ctx.lineWidth = 2.5 * z; ctx.beginPath(); ctx.ellipse(x, y - 24 * z, 34 * z, 8 * z, 0, 0, K.TAU); ctx.stroke();
  for (let k = 0; k < coins; k++) { ctx.fillStyle = '#e8c060'; ctx.beginPath(); ctx.ellipse(x - 6 * z + k * 12 * z, y - 25 * z, 6 * z, 2.6 * z, 0, 0, K.TAU); ctx.fill(); }
}
// the purse at the belt of the man in plum
function purse(ctx, a, open) {
  if (!a.sx || (a.alpha ?? 1) < 0.05) return;
  const s = a.s, f = a.facing, x = a.sx + f * 0.075 * s, y = a.sy - 0.47 * s;
  ctx.save(); ctx.translate(x, y); ctx.scale(f, 1);
  ctx.strokeStyle = '#3a2416'; ctx.lineWidth = 0.006 * s; ctx.beginPath(); ctx.moveTo(-0.01 * s, -0.05 * s); ctx.lineTo(0, -0.025 * s); ctx.stroke();
  ctx.fillStyle = '#8a5a30'; ctx.beginPath(); ctx.moveTo(-0.02 * s, -0.025 * s); ctx.quadraticCurveTo(-0.04 * s, 0.03 * s, 0, 0.035 * s); ctx.quadraticCurveTo(0.04 * s, 0.03 * s, 0.02 * s, -0.025 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#c8a050'; ctx.fillRect(-0.022 * s, -0.03 * s, 0.044 * s, 0.008 * s * (1 + open));
  ctx.restore();
}
function coinAt(ctx, x, y, r, t) {
  const sq = 0.55 + 0.45 * Math.abs(Math.cos(t * 5));
  ctx.fillStyle = '#b8902e'; ctx.beginPath(); ctx.ellipse(x, y, r * sq, r, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#f0cc68'; ctx.beginPath(); ctx.ellipse(x - r * 0.08, y - r * 0.08, r * 0.8 * sq, r * 0.8, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = K.rgba('#fff6d8', 0.8); ctx.beginPath(); ctx.ellipse(x - r * 0.3 * sq, y - r * 0.35, r * 0.2 * sq, r * 0.12, -0.6, 0, K.TAU); ctx.fill();
}

// ------------------------------------------------------------------ the people of the lane (states by time)
const T_STOP = 24.25, T_LOOK = 24.9, T_BACK = 26.0, T_POUCH = 26.2, T_UP = 26.9, T_DROP = 31.6, T_TURN2 = 33.6, T_LEAVE = 37.6;
const HIGH = [0.25, -0.96];
// the man in the plum robe (morning)
function stateGv(t) {
  const a = { who: 'Gv', look: LK.Gv, X: -190, Y: GY + 14, facing: 1, sc: 1.02, coin: false, open: 0 };
  if (t < 18.3 || t > 41) { a.off = true; return a; }
  const v = 150, X0 = -190 - v * (T_STOP - 18.4);
  if (t < T_STOP + 0.4) {
    const d = v * (Math.min(t, T_STOP) - 18.4); a.X = X0 + d;
    const w = K.walkPose(d / MH, { lean: 0.05 });
    a.pose = lerpPose(w, K.standPose({ headTilt: 0.04 }), io(t, T_STOP, T_STOP + 0.4));
    if (t < T_STOP) a.pose = w;
    return a;
  }
  let hn = REST[1], hf = REST[0], tilt = 0.04, lean = 0;
  // he turns to look at the people at the stall, then back to the poor man
  if (t >= T_LOOK && t < T_BACK) { a.facing = -1; tilt = K.lerp(0.04, -0.05, io(t, T_LOOK, T_LOOK + 0.4)); }
  if (t >= T_BACK && t < T_TURN2) {
    const pouch = io(t, T_POUCH, T_POUCH + 0.45), up = io(t, T_UP, T_UP + 0.9), down = io(t, 31.9, 32.7);
    hn = mixP(mixP(mixP(REST[1], [0.07, -0.5], pouch), HIGH, up), REST[1], down);
    hf = mixP(REST[0], [0.05, -0.52], up * (1 - down));
    tilt = K.lerp(0.06, -0.1, up) * (1 - down) + 0.08 * down; lean = -0.02 * up;
    a.coin = t > T_POUCH + 0.4 && t < T_DROP; a.open = pulse(t, T_POUCH, T_POUCH + 0.2, T_POUCH + 0.5, T_POUCH + 0.7);
  }
  // he turns to the people again and stands there, chin up, hands at his belt
  if (t >= T_TURN2) {
    a.facing = -1; const k = io(t, T_TURN2, T_TURN2 + 0.6);
    hn = mixP(REST[1], [0.09, -0.56], k); hf = mixP(REST[0], [0.05, -0.57], k); tilt = K.lerp(0.04, -0.1, k); lean = -0.035 * k;
  }
  a.pose = K.standPose({ lean, hands: [hf, hn], headTilt: tilt + breathe(t, 0.6) });
  if (t >= T_LEAVE) { const d = (t - T_LEAVE) * 140; a.X = -190 - d; a.Y = K.lerp(GY + 14, GY + 30, io(t, T_LEAVE, T_LEAVE + 1)); a.pose = lerpPose(a.pose, K.walkPose(d / MH, { lean: 0.05 }), io(t, T_LEAVE, T_LEAVE + 0.3)); }
  return a;
}
// the poor man: sits on his mat by the wall; looks up to the givers; at dusk holds out his hand
function statePo(t) {
  const a = { who: 'Po', look: LK.Po, X: PO.X, Y: PO.Y, facing: -1, sc: 0.98 };
  let tilt = 0.2, hn = [0.17, -0.17], hf = [0.19, -0.16], lean = 0.08;
  if (t < 45) {
    const up = pulse(t, 26.7, 27.3, 32.2, 32.9);
    tilt = K.lerp(0.2, -0.08, up); lean = K.lerp(0.08, 0.0, up);
    tilt = K.lerp(tilt, 0.24, io(t, 32.3, 33.0) * (1 - io(t, 36.4, 37.2)));   // he looks down at the coin in the bowl
  } else {
    const up = io(t, 49.6, 50.3), reach = io(t, 51.2, 51.9), back = io(t, 55.2, 56.2);
    tilt = K.lerp(0.2, -0.06, up); lean = K.lerp(0.08, 0.02, up);
    hn = mixP(mixP([0.17, -0.17], [0.27, -0.27], reach), [0.11, -0.36], back);
    tilt = K.lerp(tilt, 0.12, back);
  }
  a.pose = K.sitPose({ lean, hands: [hf, hn], headTilt: tilt + breathe(t, 2.2) * 0.6 });
  return a;
}
// the potter and his customer bargaining (face to face across the table); gone by the evening
function stateSt(t) {
  const a = { who: 'St', look: LK.St, X: -720, Y: FB + 10, facing: 1, sc: 1 };
  const show = pulse(t, 13.4, 14.2, 16.6, 17.4) + pulse(t, 34.6, 35.3, 37.0, 37.6);
  const arrange = t < 12.4 ? Math.max(0, Math.sin(t * 2.2)) : 0;
  a.held = show > 0.2 ? 1 : -1;
  const hn = mixP(mixP([0.26, -0.42], [0.3, -0.5 - 0.06 * arrange], arrange), [0.3, -0.62], show), hf = mixP([0.22, -0.44], [0.27, -0.58], show);
  a.pose = K.standPose({ lean: 0.06 - 0.04 * show, hands: [hf, hn], headTilt: 0.1 - 0.06 * show + breathe(t, 1) });
  a.show = show;
  return a;
}
function stateCs(t) {
  const a = { who: 'Cs', look: LK.Cs, X: -420, Y: GY - 6, facing: -1, sc: 1 };
  if (t < 11.4) { const d = (t - 8.2) * 130; a.X = -420 + Math.max(0, 420 - d); a.pose = K.walkPose(d / MH, { lean: 0.05 }); if (t < 8.2) a.X = 1e4; return a; }
  // he weighs the price: a hand to the chin, an open palm, a shake of the head (now and then)
  const g1 = pulse(t, 14.6, 15.0, 16.0, 16.4) + pulse(t, 35.4, 35.8, 36.6, 37.0), g2 = pulse(t, 16.6, 17.0, 17.8, 18.2) + pulse(t, 25.0, 25.4, 26.2, 26.6);
  const hn = mixP(mixP(REST[1], [0.09, -0.8], g1), [0.3, -0.58], g2);
  a.pose = K.standPose({ hands: [REST[0], hn], headTilt: 0.06 + 0.04 * Math.sin(t * 2.4) * g2 + breathe(t, 3) });
  return a;
}
// passers-by in the morning: a porter with a load on his back; a man sweeping in front of the spice shop
function stateP1(t) {
  const a = { who: 'P1', look: LK.P1, Y: FB + 26, facing: 1, sc: 0.96 };
  const d = (t - 4.0) * 120; a.X = -1300 + d; a.pose = K.walkPose(d / MH, { lean: 0.09 });
  return a;
}
function stateP2(t) {
  const a = { who: 'P2', look: LK.P2, X: 420, Y: FB + 40, facing: -1, sc: 0.98 };
  const ph = Math.sin(t * 3.4), hn = [0.22 + 0.12 * ph, -0.3], hf = [0.12 + 0.1 * ph, -0.52];
  a.pose = K.standPose({ lean: 0.22, hands: [hf, hn], headTilt: 0.3 });
  a.broom = ph;
  return a;
}
function broom(ctx, a) {
  if (!a.sx) return;
  const h = handScr(a, 1), s = a.s, f = a.facing, ph = a.broom;
  const bx = h[0] + f * (0.12 + 0.1 * ph) * s, by = a.sy - 0.01 * s;
  ctx.strokeStyle = '#8a6a40'; ctx.lineWidth = 0.012 * s; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(h[0] - f * 0.12 * s, h[1] - 0.2 * s); ctx.lineTo(bx, by - 0.06 * s); ctx.stroke();
  ctx.strokeStyle = '#c8a860'; ctx.lineWidth = 0.004 * s;
  for (let k = -4; k <= 4; k++) { ctx.beginPath(); ctx.moveTo(bx, by - 0.07 * s); ctx.lineTo(bx + k * 0.012 * s + f * 0.02 * s, by); ctx.stroke(); }
  // a little dust where the broom passes
  ctx.fillStyle = K.rgba('#e8d8b0', 0.3); for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(bx + f * (k + 1) * 0.03 * s, by - (k * 0.02 + 0.01) * s, (0.015 + k * 0.006) * s, 0, K.TAU); ctx.fill(); }
}
// the man in the cream robe and green cloak (dusk)
const Q_X0 = -760, Q_V = 140, Q_STOP = -150, Q_T0 = 46.4, Q_TS = Q_T0 + (Q_STOP - Q_X0) / Q_V;
function stateQt(t) {
  const a = { who: 'Qt', look: LK.Qt, X: Q_STOP, Y: GY + 6, facing: 1, sc: 1.02 };
  if (t < Q_T0) { a.off = true; return a; }
  if (t < 56.0) {
    const d = Q_V * (Math.min(t, Q_TS) - Q_T0); a.X = Q_X0 + d;
    const w = K.walkPose(d / MH, { lean: 0.05 });
    if (t < Q_TS) { a.pose = w; return a; }
    // he slows, then crouches down to the poor man's height, his near hand held out low
    const st = K.standPose({ headTilt: 0.1 }), c = io(t, Q_TS + 0.5, Q_TS + 1.3), reach = io(t, 51.4, 52.2);
    const crouch = { ...K.standPose({ lean: 0.3, headTilt: 0.18, hands: [[0.16, -0.24], mixP([0.18, -0.24], [0.33, -0.27], reach)] }), hip: [-0.04, -0.3], feet: [[-0.13, 0, 0], [0.15, 0, 0]] };
    a.pose = lerpPose(lerpPose(w, st, io(t, Q_TS, Q_TS + 0.4)), crouch, c);
    a.crouch = c;
    return a;
  }
  // risen, he walks on up the lane to the gate (in front of the poor man), without turning round
  const d = Math.max(0, t - 56.9) * 118;
  a.X = Q_STOP + d; a.Y = K.lerp(GY + 6, GY + 46, io(t, 56.9, 58.2));
  a.pose = lerpPose(K.standPose({ headTilt: 0.06 }), K.walkPose(d / MH, { lean: 0.05 }), io(t, 56.9, 57.3));
  // into the gate's arch
  if (a.X > LN.GX - 150) { const u = io(a.X, LN.GX - 150, LN.GX - 20); a.Y = K.lerp(a.Y, FB + 6, u); a.sc = K.lerp(1.02, 0.9, u); a.alpha = 1 - K.sstep(0.5, 1, u); }
  return a;
}

// the lane (world X 0 = the poor man's place)
function laneSet(ctx, cam, t, o = {}) {
  const P = o.P || todAt(t);
  sky(ctx, cam, t, P, { cloudT: o.cloudT });
  const shut = o.shut ?? (t > 44 ? io(t, 44.2, 45.6) : 0), roll = o.roll ?? (t > 44 ? io(t, 44.0, 45.4) : 0);
  const Gv = stateGv(t), Po = statePo(t), St = stateSt(t), Cs = stateCs(t), Qt = stateQt(t);
  lit(ctx, P, (c) => {
    townLayer(c, cam, -602, 650, 0.45, true);
    { const [, y0] = K.proj(cam, 0, FB - 650, 0.45), [, y1] = K.proj(cam, 0, FB, 1); c.fillStyle = K.mix('#c8b088', '#dfe6e8', 0.25); c.fillRect(0, y0 - 2, W, Math.max(0, y1 - y0 + 2)); }
    sprite(c, cam, A.lane);
    shutters(c, cam, -570, 380, 300, shut); shutters(c, cam, 650, 380, 300, shut);
    ground(c, cam);
    const list = [];
    list.push({ Y: FB + 54, f: () => { awning(c, cam, t, -790, -350, 336, 96, '#e8dcc0', '#b8483a', roll, P, 1); awning(c, cam, t, 430, 870, 336, 96, '#e8dcc0', '#2f6c84', roll, P, 2); } });
    if (!o.noPeople) {
      if (t < 44) {
        list.push({ Y: St.Y, f: () => { drawMan(c, cam, St, P); if (St.held >= 0 && St.sx) { const h = handScr(St, 1); pot(c, h[0] + 6 * cam.z, h[1] + 10 * cam.z, 60 * cam.z, 1, TERRA); } } });
        list.push({ Y: Cs.Y, f: () => drawMan(c, cam, Cs, P) });
        if (t > 3.8 && t < 22) { const P1 = stateP1(t); list.push({ Y: P1.Y, f: () => drawMan(c, cam, P1, P) }); }
        if (t < 18.4) { const P2 = stateP2(t); list.push({ Y: P2.Y, f: () => { drawMan(c, cam, P2, P); broom(c, P2); } }); }
      }
      list.push({ Y: PO.Y - 1, f: () => mat(c, cam) });
      list.push({ Y: PO.Y, f: () => drawMan(c, cam, Po, P) });
      if (!Gv.off) list.push({ Y: Gv.Y, f: () => { drawMan(c, cam, Gv, P); purse(c, Gv, Gv.open); if (Gv.coin && Gv.sx) { const h = handScr(Gv, 1); coinAt(c, h[0] + Gv.facing * 6 * cam.z, h[1] - 10 * cam.z, 8 * cam.z, t); } } });
      if (!Qt.off) list.push({ Y: Qt.Y, f: () => drawMan(c, cam, Qt, P) });
    }
    list.push({ Y: TB.Y, f: () => stall(c, cam, t, St.held >= 0 && t < 44 ? 1 : -1, t > 44.5) });
    list.push({ Y: FB + 56, f: () => spices(c, cam, t > 44.6) });
    list.push({ Y: BOWL.Y, f: () => bowl(c, cam, t > T_DROP + 0.2 ? 1 : 0, t) });
    layer(list);
  });
  // the lamps (their light is not darkened by the evening tint)
  const [nx, ny, z] = K.proj(cam, LN.NX, FB + LN.NY + 18, 1);
  lamp(ctx, nx, ny, z * 1.1, t, P.lampA);
  const [gx, gy] = K.proj(cam, LN.GX, FB - LN.GH - 90, 1);
  if (P.lampA > 0.01) { ctx.strokeStyle = '#3a2a1c'; ctx.lineWidth = 3 * z; ctx.beginPath(); ctx.moveTo(gx, gy - 70 * z); ctx.lineTo(gx, gy - 20 * z); ctx.stroke(); }
  lamp(ctx, gx, gy, z * 1.1, t + 1.3, P.lampA);
  if (!o.noBirds) pigeons(ctx, cam, t, o.fly);
  finish(ctx, t, P);
}

// ------------------------------------------------------------------ the panorama (no figure): the walled town among its palms
function pano(ctx, t, v) {
  const cam = cl(v.x, v.z, v.sy), P = TOD.morning;
  sky(ctx, cam, t, P);
  // far mountains, the town, the palm groves and fields in front
  K.profile(ctx, cam, 0.12, (X) => FB - 700 - 160 * K.fbm1(X / 700, 11, 4) - 60 * Math.sin(X / 900), [[0, '#a8b4c4'], [1, '#c8ccd0']]);
  townLayer(ctx, cam, -1900, -60, 0.5);
  const zp = 1 + (cam.z - 1) * 0.85;
  for (let k = 0; k < 5; k++) {
    const Yk = FB + 60 + k * 90, col = k % 2 ? '#8aa05a' : '#b8a874';
    const pts = K.profile(ctx, cam, 0.85, (X) => Yk - 14 * Math.sin(X / 300 + k * 1.3), [[0, K.shade(col, 0.05)], [1, K.shade(col, -0.2)]], { rim: '#d8c89a', rimW: 4 * zp, rimA: 0.8 });
    for (let i = 0; i < 12; i++) {
      const X = -1500 + i * 280 + K.rnd(i, 600 + k) * 160, [x, y] = K.proj(cam, X, Yk - 14 * Math.sin(X / 300 + k * 1.3) + 6, 0.85), s = (0.2 + k * 0.07) * zp;
      if (x < -200 || x > W + 200 || K.rnd(i, 640 + k) < 0.3) continue;
      const c = A.palm[(i + k) % 2], sway = 0.012 * Math.sin(t * 0.8 + i + k);
      ctx.save(); ctx.translate(x, y); ctx.rotate(sway); ctx.drawImage(c, -c.width * s / 2, -c.height * s, c.width * s, c.height * s); ctx.restore();
    }
    void pts;
  }
  // a flight of birds over the town
  ctx.save(); ctx.strokeStyle = '#3a3448'; ctx.lineCap = 'round'; ctx.lineWidth = 2.4;
  for (let k = 0; k < 6; k++) {
    const u = (t - 1.2) / 5.5, x = K.lerp(-80, W + 80, u) - k * 40 - (k % 2) * 18, y = 760 + (k % 3) * 20 + Math.sin(u * 6 + k) * 8, fl = Math.sin(t * 11 + k * 1.7);
    ctx.beginPath(); ctx.moveTo(x - 11, y - fl * 6); ctx.quadraticCurveTo(x - 4, y - 3, x, y); ctx.quadraticCurveTo(x + 4, y - 3, x + 11, y - fl * 6); ctx.stroke();
  }
  ctx.restore();
  finish(ctx, t, P);
}

// ------------------------------------------------------------------ big hands for the close shots (screen space)
// wrist at (x, y); the hand points along angle `ang`; s = palm length (px); curl 0 straight .. 1 curled; flip -1 mirrors the
// thumb side; palm true shows the inside of the hand (lighter, with creases)
function bigHand(ctx, x, y, s, ang, curl, skin, { flip = 1, palm = false, thumb = 0.4 } = {}) {
  const line = K.shade(skin, -0.45), lite = K.shade(skin, palm ? 0.14 : 0.06);
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s * flip);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const fing = [[-0.27, 0.58], [-0.09, 0.66], [0.09, 0.62], [0.26, 0.5]];
  const fpts = (fy, L, k) => {
    const a1 = curl * 0.9 + k * 0.05 * (1 - curl), a2 = a1 + curl * 1.3, b = [0.95, fy];
    const j = [b[0] + Math.cos(a1) * L * 0.55, b[1] + Math.sin(a1) * L * 0.55], e = [j[0] + Math.cos(a2) * L * 0.45, j[1] + Math.sin(a2) * L * 0.45];
    return [b, j, e];
  };
  const strokeF = (pts, w, col) => { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); ctx.quadraticCurveTo(pts[1][0], pts[1][1], (pts[1][0] + pts[2][0]) / 2, (pts[1][1] + pts[2][1]) / 2); ctx.lineTo(pts[2][0], pts[2][1]); ctx.stroke(); };
  // the far fingers first (outline then fill), the palm, the thumb on top
  fing.forEach(([fy, L], k) => strokeF(fpts(fy, L, k), 0.25, line));
  fing.forEach(([fy, L], k) => strokeF(fpts(fy, L, k), 0.2, K.shade(skin, 0.04 - k * 0.03)));
  fing.forEach(([fy, L], k) => { const e = fpts(fy, L, k)[2]; ctx.fillStyle = K.rgba(palm ? '#f6dccc' : '#f2e0d0', 0.45); ctx.beginPath(); ctx.ellipse(e[0], e[1], 0.06, 0.045, 0, 0, K.TAU); ctx.fill(); });
  ctx.fillStyle = line; ctx.beginPath(); ctx.roundRect(-0.04, -0.46, 1.04, 0.92, 0.3); ctx.fill();
  const g = ctx.createLinearGradient(0, -0.42, 0, 0.42); g.addColorStop(0, lite); g.addColorStop(1, K.shade(skin, -0.1));
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(0, -0.42, 0.98, 0.84, 0.27); ctx.fill();
  if (palm) { ctx.strokeStyle = K.rgba(line, 0.4); ctx.lineWidth = 0.022; ctx.beginPath(); ctx.moveTo(0.2, -0.3); ctx.quadraticCurveTo(0.5, 0.0, 0.85, -0.12); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0.3, 0.3); ctx.quadraticCurveTo(0.6, 0.12, 0.9, 0.2); ctx.stroke(); }
  else { ctx.strokeStyle = K.rgba(line, 0.3); ctx.lineWidth = 0.02; for (const fy of [-0.24, -0.08, 0.08, 0.24]) { ctx.beginPath(); ctx.moveTo(0.3, fy * 0.8); ctx.lineTo(0.85, fy); ctx.stroke(); } }
  // the thumb (from the lower palm, curling in towards the fingertips)
  const ta = -0.9 + thumb * 0.9, t1 = [0.25, -0.38], t2 = [t1[0] + Math.cos(ta) * 0.4, t1[1] + Math.sin(ta) * 0.4], t3 = [t2[0] + Math.cos(ta + 0.5 + curl * 0.4) * 0.32, t2[1] + Math.sin(ta + 0.5 + curl * 0.4) * 0.32];
  strokeF([t1, t2, t3], 0.27, line); strokeF([t1, t2, t3], 0.21, K.shade(skin, 0.08));
  ctx.restore();
  return (u, v) => { const c = Math.cos(ang), sn = Math.sin(ang); return [x + (u * c - v * flip * sn) * s, y + (u * sn + v * flip * c) * s]; };
}
// a sleeve from the wrist (x, y) back along angle ang + PI, off the frame; cuff band near the wrist
function sleeve(ctx, x, y, s, ang, col, cuff, cloak) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  if (cloak) { ctx.fillStyle = cloak; ctx.beginPath(); ctx.moveTo(-0.3, -0.75); ctx.lineTo(-6, -1.5); ctx.lineTo(-6, 1.6); ctx.lineTo(-0.4, 0.95); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0.05, -0.55); ctx.lineTo(-6, -0.95); ctx.lineTo(-6, 0.95); ctx.lineTo(0.05, 0.55); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.rgba('#ffffff', 0.12); ctx.beginPath(); ctx.moveTo(0.05, -0.55); ctx.lineTo(-6, -0.95); ctx.lineTo(-6, -0.7); ctx.lineTo(0.05, -0.38); ctx.closePath(); ctx.fill();
  if (cuff) { ctx.fillStyle = cuff; ctx.beginPath(); ctx.roundRect(-0.2, -0.5, 0.26, 1.0, 0.08); ctx.fill(); }
  ctx.strokeStyle = K.rgba('#000000', 0.2); ctx.lineWidth = 0.05; ctx.beginPath(); ctx.moveTo(-1.6, -0.3); ctx.quadraticCurveTo(-2.6, 0.1, -3.6, -0.2); ctx.stroke();
  ctx.restore();
}
// blurred background for a close shot: the lane drawn at half size, then blurred
function closeBg(ctx, t, cam, o = {}) {
  LOX.setTransform(1, 0, 0, 1, 0, 0); LOX.globalAlpha = 1; LOX.globalCompositeOperation = 'source-over'; LOX.filter = 'none';
  LOX.save(); LOX.scale(0.5, 0.5); laneSet(LOX, cam, t, { ...o, noBirds: true }); LOX.restore();
  ctx.save(); ctx.filter = 'blur(14px)'; ctx.drawImage(LO, -40, -40, W + 80, H + 80); ctx.restore();
}
// close: the raised hand lets the coin fall into the bowl
function coinClose(ctx, t) {
  closeBg(ctx, t, cl(-60, 2.4, 1980), { noPeople: true });
  const P = todAt(t), skin = LK.Gv.skin;
  // the bowl (big, at the bottom), the earth around it
  const bx = 520, by = 1420, bw = 250;
  // the poor man's knee and robe at the right edge, the hem on the earth
  ctx.fillStyle = K.shade(LK.Po.robe, -0.1); ctx.beginPath(); ctx.moveTo(W + 40, 1240); ctx.quadraticCurveTo(900, 1260, 860, 1420); ctx.quadraticCurveTo(840, 1600, 900, 1720); ctx.lineTo(W + 40, 1760); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#000000', 0.18); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(1000, 1280); ctx.quadraticCurveTo(930, 1420, 960, 1640); ctx.stroke();
  ctx.fillStyle = K.shade(LK.Po.skin, -0.1); ctx.beginPath(); ctx.ellipse(905, 1715, 60, 26, -0.2, 0, K.TAU); ctx.fill();
  ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), bx - bw * 1.2, by + 70, bw * 2.4, 90); ctx.restore();
  const g = ctx.createLinearGradient(0, by - 60, 0, by + 120); g.addColorStop(0, '#8a5c38'); g.addColorStop(1, '#5a3a22');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(bx - bw, by); ctx.quadraticCurveTo(bx - bw * 0.9, by + 130, bx, by + 130); ctx.quadraticCurveTo(bx + bw * 0.9, by + 130, bx + bw, by); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#3a2414', 0.35); ctx.lineWidth = 3; for (let k = 1; k < 4; k++) { ctx.beginPath(); ctx.ellipse(bx, by + k * 26, bw * (1 - k * 0.12), 20, 0, 0.1, Math.PI - 0.1); ctx.stroke(); }
  ctx.fillStyle = '#3e2818'; ctx.beginPath(); ctx.ellipse(bx, by, bw, 58, 0, 0, K.TAU); ctx.fill();
  ctx.strokeStyle = '#a8784c'; ctx.lineWidth = 12; ctx.beginPath(); ctx.ellipse(bx, by, bw, 58, 0, 0, K.TAU); ctx.stroke();
  // the hand, high, holding the coin between thumb and fingers; it opens and the coin falls
  const open = io(t, T_DROP - 0.25, T_DROP + 0.05), dip = pulse(t, 30.4, 31.0, 31.2, 31.5), hx = 250 + 20 * Math.sin(t * 0.8), hy = 560 + 30 * dip + 6 * Math.sin(t * 1.3);
  sleeve(ctx, hx, hy, 230, 0.62, LK.Gv.robe, '#efe6d8', LK.Gv.robe2);
  const at = bigHand(ctx, hx, hy, 230, 0.62, K.lerp(0.62, 0.12, open), skin, { thumb: K.lerp(0.9, 0.3, open) });
  const tip = at(1.38, -0.08);
  const fall = t - T_DROP;
  if (fall < 0) coinAt(ctx, tip[0], tip[1], 40, t);
  else {
    const land = 0.62, u = Math.min(fall, land), x = K.lerp(tip[0], bx + 30, u / land), y = tip[1] + (by - 10 - tip[1]) * (u / land) ** 2;
    if (fall < land) coinAt(ctx, x, y, 34, t * 2);
    else {
      const bounce = Math.max(0, Math.sin((fall - land) * 14)) * Math.exp(-(fall - land) * 7) * 26;
      ctx.fillStyle = '#b8902e'; ctx.beginPath(); ctx.ellipse(bx + 30, by - 10 - bounce, 34, 12, 0, 0, K.TAU); ctx.fill();
      ctx.fillStyle = '#f0cc68'; ctx.beginPath(); ctx.ellipse(bx + 28, by - 13 - bounce, 28, 9, 0, 0, K.TAU); ctx.fill();
    }
  }
  finish(ctx, t, P);
}
// close (dusk): he lays the coin in the poor man's open hand and closes the fingers over it with his own
function handClose(ctx, t) {
  closeBg(ctx, t, cl(-20, 2.3, 2250), { noPeople: true });
  const P = todAt(t), u = t - 53.0;
  // warm light of the lamp in the niche from the upper right (a lamp in the scene, nothing more)
  K.glow(ctx, 980, 300, 700, '#ffb060', 0.22, 'lighter', 1);
  // the poor man's hand from the lower right, palm up, held out
  const close = io(u, 2.0, 2.8), px = 900 - 30 * io(u, 0, 0.8), py = 1330 + 10 * Math.sin(t * 1.1);
  sleeve(ctx, px, py, 195, Math.PI + 0.3, LK.Po.robe, null, null);
  const at = bigHand(ctx, px, py, 195, Math.PI + 0.3, K.lerp(0.06, 0.8, close), LK.Po.skin, { flip: 1, palm: true, thumb: K.lerp(0.05, 0.7, close) });
  const cup = at(0.6, 0.05);
  // his hand from the upper left comes down, lays the coin in the palm, then rests over the closing fingers
  const down = io(u, 0.2, 1.3), rest = io(u, 1.9, 2.8), away = io(u, 3.3, 3.9);
  const qx = K.lerp(140, cup[0] - 300, down) + 50 * rest - 240 * away, qy = K.lerp(640, cup[1] - 190, down) + 80 * rest - 300 * away;
  sleeve(ctx, qx, qy, 185, 0.52 + 0.2 * rest, LK.Qt.robe, '#f6f0e4', LK.Qt.robe2);
  const at2 = bigHand(ctx, qx, qy, 185, 0.52 + 0.2 * rest, K.lerp(0.55, 0.3, rest), LK.Qt.skin, { thumb: K.lerp(0.85, 0.5, down) });
  const tip = at2(1.36, -0.08);
  if (u < 1.35) coinAt(ctx, tip[0], tip[1], 36, 0.3);
  else if (close < 0.6) { ctx.fillStyle = '#b8902e'; ctx.beginPath(); ctx.ellipse(cup[0], cup[1], 36, 13, -0.3, 0, K.TAU); ctx.fill(); ctx.fillStyle = '#f0cc68'; ctx.beginPath(); ctx.ellipse(cup[0] - 2, cup[1] - 3, 30, 10, -0.3, 0, K.TAU); ctx.fill(); }
  finish(ctx, t, P);
}

// ------------------------------------------------------------------ time-lapse (no figure): the far end of the lane through the day
function lapse(ctx, t) {
  const u = io(t, 40.2, 46.4), cam = cl(K.lerp(620, 760, u), K.lerp(0.98, 0.94, u), K.lerp(1760, 1740, u));
  laneSet(ctx, cam, t, { noPeople: true, cloudT: 40 + (t - 40) * 9, fly: (X) => 41.2 + (X + 800) / 900 });
}

// ------------------------------------------------------------------ the shots
const LABEL_KEYS = ['c1', 'c2', 'c3', 'c4', 'c5'];
const FLY_GV = (X) => { return X < -190 ? T_STOP - (-190 - X + 60) / 150 : 1e9; };
// cover: the man in plum holds the coin high over the poor man's bowl (morning)
function S0(ctx, t) { laneSet(ctx, cl(-190 + 6 * t, 1.5, 1790), 29.0 + 0.3 * t, { fly: FLY_GV }); }
// the walled town among its palms
function S1(ctx, t) { const u = io(t, 0.6, 5.8); pano(ctx, t, { x: K.lerp(-120, 140, u), z: K.lerp(0.6, 0.66, u), sy: K.lerp(1520, 1480, u) }); }
// the souk lane wakes (wide, the camera travels along it)
function S2(ctx, t) { const u = io(t, 5.0, 12.8); laneSet(ctx, cl(K.lerp(-700, 120, u), K.lerp(0.92, 0.98, u), 1760), t, { fly: FLY_GV }); }
// the potter and his customer; the camera drifts to the poor man by the wall
function S3(ctx, t) { laneSet(ctx, cl(kf(t, [[12.6, -560], [15.4, -520], [18.6, -60]]), kf(t, [[12.6, 1.55], [18.6, 1.4]]), 1780), t, { fly: FLY_GV }); }
// the man in plum walks up the lane (the camera follows him), stops by the poor man
function S4(ctx, t) { laneSet(ctx, cl(kf(t, [[18.2, -860], [24.6, -280]]), kf(t, [[18.2, 1.22], [24.6, 1.36]]), 1780), t, { fly: FLY_GV }); }
// he looks round at the stall, takes a coin, lifts it high
function S5(ctx, t) { laneSet(ctx, cl(kf(t, [[24.4, -250], [30.4, -170]]), kf(t, [[24.4, 1.42], [30.4, 1.6]]), 1790), t, { fly: FLY_GV }); }
// close: the coin falls into the bowl
function S6(ctx, t) { coinClose(ctx, t); }
// he turns to the people and waits, chin up; then walks off
function S7(ctx, t) { laneSet(ctx, cl(kf(t, [[33.2, -330], [37.6, -350], [40.4, -470]]), kf(t, [[33.2, 1.32], [40.4, 1.4]]), 1780), t, { fly: FLY_GV }); }
// time passes over the far end of the lane
function S8(ctx, t) { lapse(ctx, t); }
// dusk: the man in cream and green comes up the lane and crouches down to the poor man
function S9(ctx, t) { laneSet(ctx, cl(kf(t, [[46.2, -560], [50.8, -170], [53.2, -110]]), kf(t, [[46.2, 1.12], [50.8, 1.3], [53.2, 1.5]]), 1770), t); }
// close: the coin laid in the open hand
function S10(ctx, t) { handClose(ctx, t); }
// he walks on to the gate; the camera pulls back up the lane
function S11(ctx, t) {
  const u = io(t, 56.4, 70);
  laneSet(ctx, cl(K.lerp(-40, 1150, u), K.lerp(1.3, 0.86, u), K.lerp(1770, 1700, u)), t);
}
const SHOTS = [[0, S0, 0], [1.0, S1, 0.8], [5.4, S2, 0.8], [12.6, S3, 0.6], [18.4, S4, 0.6], [24.5, S5, 0.4], [30.3, S6, 0.5], [33.4, S7, 0.5],
  [40.2, S8, 0.7], [46.4, S9, 0.9], [53.0, S10, 0.5], [56.5, S11, 0.6]];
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
  style: 'story_sincere_giver', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 960 }, hookBias: 0.04,
  endRegion: { top: 220, bottom: 1180 }, endBias: 0.2,
  scrim: 0.4, vignette: 0.42, grain: 0.045,
};
