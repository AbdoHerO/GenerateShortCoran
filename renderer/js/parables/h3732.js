// h3732 «عليك بكثرة السجود لله، فإنك لا تسجد لله سجدة، إلا رفعك الله بها درجة، وحط عنك بها خطيئة» : STYLE "journey" (r05).
// The picture is the hadith's own words: a man prays at night at the foot of a terraced hill. Each time he prostrates
// (سجدة) he is raised one step (درجة, the hadith's word) while still in prostration: the next terrace edge lights up
// and he is on it when he sits up; with each prostration a few dark specks drop away from him and fade below
// (وحط عنك بها خطيئة), kept abstract and soft. The night turns to the first light of dawn (no sun, nothing in the sky
// stands for anything: stars, moon, dawn only). Text: none here (the core draws the title, the two verbatim labels,
// the hadith pages, the source and the brand).
const MH = 330, GY = 300, SW = 400, SH = 150, RS = 46, NSTEP = 16;   // man height; first terrace; step width / height / riser slope
let K, D, CYC = { period: 1.8, offset: 5.3, end: 14.2 }, NC = 5, C0 = 4.8;

const SKY = [
  [0.0, { top: '#0b1334', mid: '#1c2a60', low: '#3a4682', hor: '#6e6496', far: '#2a2e62', mid2: '#1b2048', rock: '#3a3354', rockD: '#1d1930', rockT: '#5a4c6e', fg: '#0b0a14', star: 0.9, dawn: 0, moon: 1 }],
  [6.0, { top: '#070d28', mid: '#121f4e', low: '#22336a', hor: '#3a4478', far: '#1c2452', mid2: '#13193c', rock: '#302b48', rockD: '#17142a', rockT: '#4c4262', fg: '#08070f', star: 1, dawn: 0, moon: 1 }],
  [11.0, { top: '#0a1232', mid: '#1c2862', low: '#3d4580', hor: '#7a6894', far: '#28296a', mid2: '#1b1c46', rock: '#382f50', rockD: '#1a152c', rockT: '#5a4a6a', fg: '#0a0914', star: 0.75, dawn: 0.3, moon: 0.8 }],
  [16.0, { top: '#18245c', mid: '#3e4a90', low: '#9a7fa6', hor: '#eab29a', far: '#504f8a', mid2: '#383868', rock: '#4c3c5e', rockD: '#241a34', rockT: '#7a6080', fg: '#120e1c', star: 0.2, dawn: 0.8, moon: 0.4 }],
  [28.0, { top: '#22336f', mid: '#5662a6', low: '#c2a0b8', hor: '#f8cfac', far: '#6c66a0', mid2: '#4a4678', rock: '#5a4766', rockD: '#2c2038', rockT: '#8c708c', fg: '#16101e', star: 0, dawn: 1, moon: 0 }],
];
const LOOK = { skin: '#c69872', beard: '#33251c', robe: '#ece3cf', robe2: '#4d6a73', wrap: '#f4efe2', wrapStyle: 'turban', cloak: false, trousers: '#5b4a3a' };

function setup(k, d) {
  K = k; D = d;
  const sw = K.sfx('swell');
  if (sw) { CYC = { period: sw.period, offset: sw.offset, end: sw.end }; C0 = sw.offset - 0.5; NC = Math.floor((sw.end - C0) / sw.period + 1e-6); }
}

// ------------------------------------------------------------------ the prayer: cycles of prostration
// cycle k starts at C0 + k*P: down 0.45 s, prostration (raised one step during it, offset .. +0.6 s), up 0.45 s, sit
const stepTop = (j) => GY - j * SH;
function cycleAt(t) {
  const P = CYC.period, k = Math.floor((t - C0) / P);
  if (t < C0) return { k: -1, w: 0 };
  if (k >= NC) return { k: NC, w: 0 };
  return { k, w: t - C0 - k * P };
}
function manAt(t) {
  const P = CYC.period, c = cycleAt(t);
  let step = Math.max(0, Math.min(NC, c.k)), g = 0, u = 0;   // during cycle k he prostrates on step k, then sits on step k+1
  if (c.k >= 0 && c.k < NC) {
    const w = c.w;
    u = w < 0.45 ? K.ease.inOutSine(w / 0.45) : w < 1.2 ? 1 : w < 1.65 ? 1 - K.ease.inOutSine((w - 1.2) / 0.45) : 0;
    g = K.prog(w, 0.5, 1.1);                       // the lift to the next step, while he is in prostration
  }
  const X = step * SW + 0.4 * SW, Y = stepTop(step);
  return { X, Y, u, g, step, lifting: g > 0 && g < 1, c };
}
// his sujud: from sitting on the heels (u = 0) to forehead, palms, knees and toes on the ground (u = 1)
function sujudPose(u) {
  const e = K.ease.inOutSine(u);
  return { mode: 'prostrate', u: e, hip: [K.lerp(-0.07, -0.1, e), K.lerp(-0.25, -0.33, e)], lean: K.lerp(0.04, 2.02, e), feet: [],
    hands: [[K.lerp(0.11, 0.2, e), K.lerp(-0.2, -0.014, e)], [K.lerp(0.13, 0.23, e), K.lerp(-0.19, -0.014, e)]], headTilt: K.lerp(0.1, -0.2, e), sway: 0, bend: [1, 1] };
}

// ------------------------------------------------------------------ camera
function camAt(t) {
  const cam = K.makeCam(), m = manAt(t);
  // follow the man smoothly (a little behind his lift)
  const lift = K.ease.inOutSine(K.prog(m.g, 0.1, 1));
  const fx = m.X + lift * SW, fy = m.Y - lift * SH;
  cam.z = K.keys(t, [[0, 0.66], [1.0, 0.66], [4.6, 0.84], [6.0, 1.08], [13.8, 1.08], [16.0, 0.52], [28, 0.48]]);
  const off = K.keys(t, [[0, -300], [4.6, -150], [6.0, -30], [13.8, -30], [16.0, -440], [28, -480]]);
  cam.x = fx - off;
  cam.y = fy - GY;
  cam.hy = K.keys(t, [[0, 1110], [4.6, 1080], [6.0, 960], [13.8, 960], [16.0, 1260], [28, 1290]]);
  return cam;
}

// ------------------------------------------------------------------ sky
function sky(ctx, t, P, cam) {
  const g = ctx.createLinearGradient(0, 0, 0, K.H);
  g.addColorStop(0, P.top); g.addColorStop(0.42, P.mid); g.addColorStop(0.72, P.low); g.addColorStop(0.92, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, K.W, K.H);
  // the first light, low on the left (behind him: he faces the steps, never the light)
  K.glow(ctx, 60, 1500, 1300, '#f3a982', 0.5 * P.dawn, 'lighter', 0.45);
  K.stars(ctx, t, { n: 210, y0: 30, y1: 1400, a: P.star, seed: 23, ox: -t * 4 });
  K.moon(ctx, 170 - t * 1.5, 905 + t * 2, 30, P.moon, { phase: 0.35, side: -1, darkCol: K.mix(P.top, P.mid, 0.5) });
}

// ------------------------------------------------------------------ the valley below
function valley(ctx, cam, t, P) {
  K.profile(ctx, cam, 0.08, (x) => -20 - 140 * K.fbm1(x / 1000, 5, 3) - 40 * K.fbm1(x / 300, 6, 2), [[0, P.far], [0.1, K.mix(P.far, P.mid2, 0.6)]], { step: 10, rim: K.mix(P.far, '#f6c9a0', 0.6), rimW: 2, rimA: 0.5 * P.dawn });
  K.profile(ctx, cam, 0.22, (x) => 120 - 90 * K.fbm1(x / 700, 8, 3), [[0, P.mid2], [0.25, K.mix(P.mid2, P.rockD, 0.6)]], { step: 10, rim: K.mix(P.mid2, '#c8b6e0', 0.3), rimW: 2, rimA: 0.3 });
  village(ctx, cam, t, P);
  K.haze(ctx, K.proj(cam, 0, 260, 0.4)[1], 110, P.hor, 0.18);
  // the valley floor (left of the terraced hill), palms
  K.profile(ctx, cam, 0.55, (x) => 260 + 20 * K.fbm1(x / 500, 9, 2), [[0, K.mix(P.mid2, P.rock, 0.5)], [0.2, P.rockD]], { step: 10, rim: K.mix(P.rock, '#e6c8a8', 0.2), rimW: 2, rimA: 0.3 });
  for (let i = 0; i < 7; i++) {
    const X = -1500 + i * 230 + K.rr(i, 5, -60, 60), [bx, by, z] = K.proj(cam, X, 270, 0.55);
    if (bx < -200 || bx > K.W + 200) continue;
    palm(ctx, bx, by, K.rr(i, 6, 150, 230) * z, K.rr(i, 7, -0.15, 0.15), K.mix('#120f20', P.far, 0.25 * P.dawn), z);
  }
}
function village(ctx, cam, t, P) {
  const lit = 1 - 0.7 * P.dawn;
  for (let i = 0; i < 16; i++) {
    const X = -1900 + i * 60 + K.rr(i, 31, -14, 14), h = K.rr(i, 32, 30, 70), w = K.rr(i, 33, 40, 70);
    const [x0, y0, z] = K.proj(cam, X, 150 - h, 0.22);
    if (x0 < -100 || x0 > K.W + 100) continue;
    ctx.fillStyle = K.mix('#1b1a38', P.mid2, 0.3); ctx.fillRect(x0, y0, w * z, h * z + 4);
    if (K.rnd(i, 34) < 0.7) {
      const a = lit * (0.7 + 0.3 * Math.sin(t * 1.3 + i));
      ctx.fillStyle = K.mix('#1b1a38', '#ffc879', a); ctx.fillRect(x0 + w * z * 0.35, y0 + h * z * 0.35, 6 * z + 2, 8 * z + 2);
      K.glow(ctx, x0 + w * z * 0.4, y0 + h * z * 0.4, 24 * z + 6, '#ffb45c', 0.6 * a);
    }
  }
}
function palm(ctx, bx, by, h, lean, col, z) {
  const tx = bx + lean * h, ty = by - h;
  ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 7 * z;
  ctx.beginPath(); ctx.moveTo(bx, by); ctx.quadraticCurveTo(bx + lean * h * 0.2, by - h * 0.6, tx, ty); ctx.stroke();
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI / 2 + (i / 8 - 0.5) * 3.4, L = (58 + (i % 3) * 12) * z;
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.55 + L * 0.35;
    ctx.beginPath(); ctx.moveTo(tx, ty); ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.6, ty + Math.sin(a) * L * 0.6 - 8 * z, ex, ey);
    ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.55, ty + Math.sin(a) * L * 0.5 + 3 * z, tx, ty); ctx.fill();
  }
}

// ------------------------------------------------------------------ the terraced hill (the steps)
const FLOOR_Y = GY + 120;
// the outline of the terraced hill: floor, then for each terrace a sloped riser and a flat tread
function outline() {
  const o = [[-3000, FLOOR_Y], [-RS - 30, FLOOR_Y]];
  for (let j = 0; j <= NSTEP; j++) { o.push([j * SW - RS, j ? stepTop(j - 1) : FLOOR_Y]); o.push([j * SW, stepTop(j)]); o.push([(j + 1) * SW - RS, stepTop(j)]); }
  o.push([(NSTEP + 1) * SW + 3000, stepTop(NSTEP)]);
  return o;
}
let OUT = null;
function hillPath(ctx, cam) {
  OUT = OUT || outline();
  const pts = OUT.map(([X, Y]) => K.proj(cam, X, Y, 1));
  ctx.beginPath(); ctx.moveTo(pts[0][0], K.H + 10);
  for (const p of pts) ctx.lineTo(p[0], Math.min(p[1], K.H + 10));
  ctx.lineTo(pts[pts.length - 1][0], K.H + 10); ctx.closePath();
  return pts;
}
function staircase(ctx, cam, t, P, m) {
  const z = cam.z;
  const pts = hillPath(ctx, cam);
  const g = ctx.createLinearGradient(0, Math.max(-400, pts[pts.length - 1][1]), 0, K.H);
  g.addColorStop(0, K.mix(P.rock, P.rockT, 0.45)); g.addColorStop(0.5, P.rock); g.addColorStop(1, K.mix(P.rockD, '#000000', 0.1));
  ctx.fillStyle = g; ctx.fill();
  ctx.save(); ctx.clip();
  // stone strata running through the whole hill
  for (let k = -20; k < 60; k++) {
    const Y = GY + 160 - k * 52, [, yy] = K.proj(cam, 0, Y, 1);
    if (yy < -20 || yy > K.H + 20) continue;
    ctx.strokeStyle = K.rgba(k % 2 ? '#000000' : P.rockT, k % 2 ? 0.14 : 0.1); ctx.lineWidth = (k % 2 ? 2.2 : 1.4) * z;
    ctx.beginPath();
    for (let q = 0; q <= 24; q++) { const sx = (q / 24) * (K.W + 40) - 20; const y2 = yy + (6 * Math.sin(sx * 0.008 + k * 1.3) + 3 * Math.sin(sx * 0.023 + k)) * z; q ? ctx.lineTo(sx, y2) : ctx.moveTo(sx, y2); }
    ctx.stroke();
  }
  // light from the left on each riser face, shade under each tread, cracks
  for (let j = 0; j <= NSTEP; j++) {
    const [ax, ay] = K.proj(cam, j * SW - RS, j ? stepTop(j - 1) : FLOOR_Y, 1), [bx, by] = K.proj(cam, j * SW, stepTop(j), 1), cx = bx + (SW - RS) * z;
    if (cx < -60 || ax > K.W + 60 || ay < -60 || by > K.H + 60) continue;
    const lg = ctx.createLinearGradient(ax, 0, ax + 140 * z, 0);
    lg.addColorStop(0, K.rgba(P.rockT, 0.75)); lg.addColorStop(1, K.rgba(P.rockT, 0));
    ctx.fillStyle = lg; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.lineTo(bx + 140 * z, by); ctx.lineTo(ax + 140 * z, ay); ctx.closePath(); ctx.fill();
    const sg = ctx.createLinearGradient(0, by, 0, by + 70 * z);
    sg.addColorStop(0, K.rgba('#000000', 0.22)); sg.addColorStop(1, K.rgba('#000000', 0));
    ctx.fillStyle = sg; ctx.fillRect(bx, by, cx - bx + RS * z, 70 * z);
    ctx.strokeStyle = K.rgba('#000000', 0.2); ctx.lineWidth = 1.6 * z;
    for (let k = 0; k < 2; k++) {
      const x = bx + K.rr(j * 7 + k, 51, 0.2, 0.85) * SW * z, y = by + K.rr(j * 7 + k, 52, 30, 110) * z;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + K.rr(j * 7 + k, 53, -16, 16) * z, y + K.rr(j * 7 + k, 54, 24, 50) * z);
      ctx.lineTo(x + K.rr(j * 7 + k, 57, -24, 24) * z, y + K.rr(j * 7 + k, 58, 60, 100) * z); ctx.stroke();
    }
  }
  // the upper terraces fade into the night haze (more steps above, out of reach of the eye)
  const [hx] = K.proj(cam, (NC + 1.5) * SW, 0, 1), [hx2] = K.proj(cam, (NC + 5) * SW, 0, 1);
  const hg = ctx.createLinearGradient(hx, 0, hx2, 0);
  hg.addColorStop(0, K.rgba(P.mid2, 0)); hg.addColorStop(1, K.rgba(P.mid2, 0.75));
  ctx.fillStyle = hg; ctx.fillRect(hx, -10, K.W + 40, K.H + 20);
  ctx.restore();
  // the treads: a pale top face, small stones, a dry tuft here and there
  for (let j = 0; j <= NSTEP; j++) {
    const [x0, y0] = K.proj(cam, j * SW, stepTop(j), 1), w = (SW - RS) * z;
    if (x0 + w < -50 || x0 > K.W + 50 || y0 > K.H + 50 || y0 < -60) continue;
    const fog = K.clamp((j - NC - 1.5) / 3.5) * 0.75;
    const tread = 16 * z, tg = ctx.createLinearGradient(0, y0 - 2, 0, y0 + tread);
    tg.addColorStop(0, K.mix(K.mix(P.rockT, '#ffe6c0', 0.12 * P.dawn), P.mid2, fog)); tg.addColorStop(1, K.rgba(P.rock, 0));
    ctx.fillStyle = tg; ctx.fillRect(x0, y0 - 1, w, tread);
    if (fog > 0.5) continue;
    for (let k = 0; k < 4; k++) {
      const sx = x0 + K.rr(j * 9 + k, 55, 0.08, 0.92) * w, r = K.rr(j * 9 + k, 56, 3, 7) * z;
      ctx.fillStyle = K.mix(P.rockD, '#000000', 0.2); ctx.beginPath(); ctx.ellipse(sx, y0 + 1, r * 1.6, r * 0.8, 0, Math.PI, 0); ctx.fill();
    }
    if (j % 3 === 2) {
      const tx = x0 + w * 0.88, ty = y0 + 1;
      ctx.strokeStyle = K.mix(P.rockD, '#000000', 0.3); ctx.lineWidth = 3 * z; ctx.lineCap = 'round';
      for (let b2 = 0; b2 < 6; b2++) { const a = -Math.PI / 2 + (b2 / 5 - 0.5) * 1.3, L = (26 + (b2 % 3) * 9) * z; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx + Math.cos(a) * L, ty + Math.sin(a) * L); ctx.stroke(); }
    }
  }
}
// the glowing line along the steps: lit up to the step he is on, a faint line beyond (more steps above)
function stepLine(ctx, cam, t, P, m) {
  const reached = m.step + K.ease.inOutSine(K.prog(m.g, 0.45, 1));
  const lit = [], dim = [];
  OUT = OUT || outline();
  const path = [[-420, FLOOR_Y]].concat(OUT.slice(2, OUT.length - 1));
  // path index 1 + 3j is the riser bottom of terrace j, 2 + 3j its top, 3 + 3j the end of its tread
  const litTo = 3 + 3 * reached;                 // (fractional) index up to which the line is lit
  for (let i = 0; i < path.length; i++) {
    const p = K.proj(cam, path[i][0], path[i][1] - 2, 1).slice(0, 2);
    if (i <= Math.floor(litTo)) lit.push(p);
    if (i >= Math.floor(litTo)) dim.push(p);
  }
  const f = litTo - Math.floor(litTo), i0 = Math.floor(litTo);
  if (f > 0 && i0 + 1 < path.length) {
    const a = K.proj(cam, path[i0][0], path[i0][1] - 2, 1), b = K.proj(cam, path[i0 + 1][0], path[i0 + 1][1] - 2, 1);
    const mid = [K.lerp(a[0], b[0], f), K.lerp(a[1], b[1], f)];
    lit.push(mid); dim[0] = mid;
  }
  K.glowLine(ctx, dim.slice(0, 3 * (NC + 3 - Math.floor(reached))), { col: '#c9a86a', core: '#e0d0b0', width: 2 * Math.max(0.6, cam.z), glowA: 0.22, coreA: 0.3 });
  K.glowLine(ctx, lit, { col: '#ffbe5c', width: 3.6 * Math.max(0.6, cam.z), glowA: 1, coreA: 0.95, t, pulse: { speed: 300, n: 2, r: 30 * cam.z + 10, a: 0.5 } });
  // the step he has just been raised to flares softly
  for (let k = 0; k < NC; k++) {
    const ta = C0 + k * CYC.period + 1.1, fl = Math.exp(-Math.max(0, t - ta) * 1.4) * K.prog(t, ta - 0.4, ta);
    if (fl <= 0.01) continue;
    const [x, y, z] = K.proj(cam, (k + 1) * SW, stepTop(k + 1), 1);
    K.glow(ctx, x + SW * z * 0.42, y, 300 * z, '#ffcf7a', 0.45 * fl, 'lighter', 0.45);
  }
}

// ------------------------------------------------------------------ the man and the specks
function drawMan(ctx, cam, t, P, m) {
  let pose;
  if (m.c.k < 0 || m.c.k >= NC || m.u <= 0.001) {
    const br = 0.004 * Math.sin(t * 1.9);
    pose = K.kneelPose({ lean: 0.04, headTilt: 0.1, hands: [[0.12, -0.21 + br], [0.14, -0.2 + br]] });
  } else pose = sujudPose(m.u);
  const light = { flat: true, dir: -1, rim: K.mix('#ffc27a', '#ffd9a8', P.dawn), rimA: 0.75, key: '#ffe0b0', keyA: 0.12, amb: '#1a1c48', ambA: 0.3 * (1 - 0.6 * P.dawn) };
  // raised one step while in prostration: a soft bloom of the step's light, and he is on the next step
  const x = K.sstep(0.44, 0.62, m.g), bloom = Math.pow(Math.sin(Math.PI * K.clamp(m.g)), 1.5);
  const at = (dx, dy) => K.proj(cam, m.X + dx, m.Y + dy, 1);
  const [ax, ay, z] = at(0, 0), [bx, by] = at(SW, -SH);
  K.glow(ctx, ax + 40 * z, ay, 260 * z, '#ffcf8a', 0.16 + 0.1 * m.u, 'lighter', 0.5);
  if (bloom > 0.01) {
    K.glow(ctx, (ax + bx) / 2 + 40 * z, (ay + by) / 2 - 40 * z, 400 * z, '#ffd89a', 0.3 * bloom, 'lighter', 0.7);
    K.glow(ctx, ax + 50 * z, ay - 50 * z, 260 * z, '#fff0c8', 0.45 * bloom, 'lighter', 0.6);
    K.glow(ctx, bx + 50 * z, by - 50 * z, 260 * z, '#fff0c8', 0.45 * bloom, 'lighter', 0.6);
  }
  if (x < 1) K.figure(ctx, ax, ay, MH * z, 1, pose, LOOK, light, { shadowA: 0.5 * (1 - x), alpha: 1 - x });
  if (x > 0) K.figure(ctx, bx, by, MH * z, 1, pose, LOOK, light, { shadowA: 0.5 * x, alpha: x });
}
// a few dark specks drop away from him in each prostration and fade below: soft, abstract
function specks(ctx, cam, t, P) {
  for (let k = 0; k < NC; k++) {
    const t0 = C0 + k * CYC.period + 0.5;
    if (t < t0 || t > t0 + 2.6) continue;
    const start = manAt(t0 + 0.02);
    for (let i = 0; i < 16; i++) {
      const born = t0 + K.rnd(k * 31 + i, 61) * 0.55, age = t - born;
      if (age < 0 || age > 1.9) continue;
      const u = age / 1.9, r = (j) => K.rnd(k * 31 + i, 62 + j);
      const X0 = start.X + K.lerp(-0.12, 0.28, r(0)) * MH, Y0 = start.Y - K.lerp(0.12, 0.34, r(1)) * MH;
      const X = X0 - (40 + 90 * r(2)) * age, Y = Y0 + (30 * age + 260 * age * age) * (0.6 + 0.5 * r(3));
      const [sx, sy, z] = K.proj(cam, X, Y, 1), s = (2.6 + 3.6 * r(4)) * z * (1 - 0.45 * u) + 1;
      const a = Math.sin(Math.PI * Math.min(1, u * 1.4)) * (1 - u) * 0.95;
      ctx.fillStyle = K.rgba('#120d1a', a); ctx.beginPath(); ctx.arc(sx, sy, s, 0, K.TAU); ctx.fill();
    }
  }
}

function foreground(ctx, cam, P) {
  const p = 1.35;
  for (let i = -6; i < 24; i++) {
    const X = -1800 + i * 210 + K.rr(i, 21, -50, 50), [sx, sy, z] = K.proj(cam, X, FLOOR_Y + 160 + K.rr(i, 22, 0, 40), p);
    if (sx < -140 || sx > K.W + 140 || sy > K.H + 80 || X > -60) continue;
    ctx.strokeStyle = P.fg; ctx.lineWidth = 4 * z; ctx.lineCap = 'round';
    const s = K.rr(i, 23, 0.6, 1.3);
    for (let b = 0; b < 7; b++) {
      const a = -Math.PI / 2 + (b / 6 - 0.5) * 1.4, L = (55 + (b % 3) * 22) * s * z;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(sx + Math.cos(a) * L * 0.4, sy + Math.sin(a) * L * 0.6, sx + Math.cos(a) * L, sy + Math.sin(a) * L); ctx.stroke();
    }
  }
}

function draw(ctx, t) {
  const P = K.palAt(t, SKY), cam = camAt(t), m = manAt(t);
  sky(ctx, t, P, cam);
  valley(ctx, cam, t, P);
  staircase(ctx, cam, t, P, m);
  stepLine(ctx, cam, t, P, m);
  specks(ctx, cam, t, P);
  drawMan(ctx, cam, t, P, m);
  K.motes(ctx, t, { n: 36, y0: 500, y1: 1700, col: '#ffe2b8', a: 0.35 * P.dawn, r: [1.2, 3], rise: 9, seed: 52 });
  foreground(ctx, cam, P);
}

function labelAt(key, t) {
  const cam = camAt(t), m = manAt(t), [x, y, z] = K.proj(cam, m.X, m.Y, 1);
  const lift = K.sstep(0.44, 0.62, m.g), lx = x + lift * SW * z, ly = y - lift * SH * z;
  if (key === 'degree') return [lx + 190 * z, ly - 0.62 * MH * z];
  if (key === 'sin') return [lx - 200 * z, ly - 0.5 * MH * z];
  return null;
}

export default {
  style: 'journey', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 250, bottom: 880 }, hookBias: 0.08,
  endRegion: { top: 230, bottom: 1180 }, endBias: 0.15,
  scrim: 0.34, vignette: 0.5, grain: 0.05,
};
