// h5658 «إنما مثل صاحب القرآن كمثل صاحب الإبل المعقلة، إن عاهد عليها أمسكها، وإن أطلقها ذهبت» : STYLE "journey" (r05).
// The picture is the hadith's own image, as HadeethEnc explains it: camels hobbled with the rope that ties the camel's
// knee (الإبل المعقلة بالحبل الذي يشد به ركبة البعير). A night camp in the desert: a tent, a fire, three camels kneeling,
// each folded foreleg tied with a glowing hobble. The owner walks along them and tends each one (عاهد عليها): his hand
// on the camel, its hobble glows brighter; the night passes (the stars turn) and they stay (أمسكها). Then the hobbles
// are released (أطلقها): the glowing loops fall slack to the sand, the camels rise and walk off into the dark (ذهبت).
// At dawn only the dropped ropes remain by the camp; the camels are far away on the ridge.
// The Quran is not drawn. Text: none here (the core draws the title, the three verbatim labels, the hadith, the source).
const MH = 280, CH = 300, GY = 300;             // man height, camel hump height (standing), ground line (world px)
const LANE = { man: 52, camel: 6, back: -18, fire: -30, tent: -110 };
const FIRE_X = -430, TENT_X = -760;
let K, D, WALKS = [], V = 0, MAN_X0 = -340, STOPS = [], CAMELS = [], RELEASE_T = 13.3, ROPE = [];
const F = {};                                    // offscreen canvases for the camel rig

// ------------------------------------------------------------------ palettes (time-lapse: night -> deep night -> dawn)
const SKY = [
  [0.0, { top: '#0c1434', mid: '#1f2b62', low: '#3d4682', hor: '#77679a', far: '#2c2f63', mid2: '#1d2149', sand: '#3a3050', sandD: '#1c1730', fg: '#0d0b18', star: 0.85, dawn: 0 }],
  [6.0, { top: '#070d29', mid: '#12204e', low: '#22336a', hor: '#3c4578', far: '#1d2452', mid2: '#141a3c', sand: '#2f2944', sandD: '#15122a', fg: '#08070f', star: 1, dawn: 0 }],
  [15.0, { top: '#060b24', mid: '#101c48', low: '#1e2f62', hor: '#334072', far: '#1a2150', mid2: '#121838', sand: '#2b2640', sandD: '#131026', fg: '#07060e', star: 1, dawn: 0 }],
  [20.0, { top: '#0c1438', mid: '#24306a', low: '#4b4a84', hor: '#93759c', far: '#30316a', mid2: '#201f48', sand: '#3a3050', sandD: '#1a152c', fg: '#0b0a14', star: 0.55, dawn: 0.45 }],
  [27.0, { top: '#1a2662', mid: '#4d559a', low: '#b88a9e', hor: '#f2b592', far: '#5e5894', mid2: '#3f3a6c', sand: '#5a4562', sandD: '#2a1e38', fg: '#130e1c', star: 0.12, dawn: 1 }],
];
const LOOK = { skin: '#c89a76', beard: '#3b2a20', robe: '#d8ccb2', robe2: '#5b3f2f', wrap: '#ece4d2', wrapStyle: 'ghutra', cloak: true, trousers: '#5b4a3a' };
const CAMEL_COL = '#a27a56';

// ------------------------------------------------------------------ setup
function setup(k, d) {
  K = k; D = d;
  // the man's walks are the "steps" events of the sound (gain >= 1): the picture and the footfalls stay in sync
  WALKS = (D.sfx || []).filter((e) => e.type === 'steps' && e.gain >= 1).map((e) => ({ a: e.start, b: e.end, period: e.period }));
  V = WALKS.length ? (0.31 * MH) / WALKS[0].period : 170;
  let x = MAN_X0;
  for (const w of WALKS) { x += V * (w.b - w.a); STOPS.push({ X: x, a: w.b }); }
  // a camel kneels just in front of each stop; the man stands behind it with his hand on its back
  const lanes = [LANE.camel, LANE.back, LANE.camel];
  CAMELS = STOPS.map((s, i) => ({
    X: s.X + 0.03 * CH, Y: GY + lanes[i % 3], i,
    tend: s.a + 0.35,                                     // his hand reaches the camel: its hobble glows up
    leave: s.a + 0.45, next: WALKS[i + 1] ? WALKS[i + 1].a : RELEASE_T,
    rel: RELEASE_T + 0.25 + (STOPS.length - 1 - i) * 0.3, // the hobbles fall slack, from the last camel to the first
    rise: 14.0 + (STOPS.length - 1 - i) * 0.45,           // the camels rise (rear first), then walk away into the dark
  }));
  for (const c of CAMELS) { c.walk = c.rise + 1.05; ROPE.push(kneeJoint(c)); }
  [F.a, F.ax] = K.mk(900, 900); [F.b, F.bx] = K.mk(900, 900);
}

// ------------------------------------------------------------------ the man (back lane)
function manAt(t) {
  let X = MAN_X0, walking = null, last = null;
  for (const w of WALKS) {
    if (t >= w.b) { X += V * (w.b - w.a); last = w; continue; }
    if (t > w.a) { X += V * (t - w.a); walking = { dist: (V * (t - w.a)) / MH }; }
    break;
  }
  return { X, walking, last };
}
function drawMan(ctx, cam, t, P) {
  const m = manAt(t), [sx, sy, z] = K.proj(cam, m.X, GY + LANE.man, 1);
  let pose, facing = 1;
  if (m.walking) pose = K.walkPose(m.walking.dist, { stride: 0.62, lean: 0.05 });
  else if (t < (WALKS[0]?.a ?? 5)) {
    // by the fire, warming his hands (facing the fire, on his left)
    facing = -1;
    const br = 0.006 * Math.sin(t * 2.1);
    pose = K.standPose({ lean: 0.06, hands: [[0.17, -0.56 + br], [0.2, -0.54 + br]], headTilt: 0.05 });
  } else {
    // at a camel: his near hand rests on its back (tending it); after the release he lets it fall and watches them go
    const c = CAMELS.findIndex((cc) => t >= cc.tend - 0.35 && t < cc.next);
    const reach = c >= 0 ? K.ease.inOutSine(K.prog(t, CAMELS[c].tend - 0.35, CAMELS[c].tend)) * (1 - K.ease.inOutSine(K.prog(t, CAMELS[c].next - 0.3, CAMELS[c].next))) : 0;
    const lift = K.ease.inOutSine(K.prog(t, RELEASE_T - 0.1, RELEASE_T + 0.35)) * (1 - K.ease.inOutSine(K.prog(t, RELEASE_T + 0.5, RELEASE_T + 1.0)));
    const hand = [K.lerp(0.03, 0.2, reach) + 0.04 * lift, K.lerp(-0.5, -0.6, reach) - 0.14 * lift];
    pose = K.standPose({ lean: 0.02 + 0.05 * reach, hands: [[-0.02, -0.5], hand], headTilt: 0.06 * reach + 0.004 * Math.sin(t * 1.7) });
  }
  const fireNear = Math.exp(-(((m.X - FIRE_X) / 520) ** 2));
  K.figure(ctx, sx, sy, MH * z, facing, pose, LOOK, {
    flat: true, dir: m.X > FIRE_X ? -1 : 1, rim: K.mix('#a9b6ff', '#ffb766', 0.35 + 0.65 * fireNear), rimA: 0.55 + 0.35 * fireNear,
    key: '#ffd1a0', keyA: 0.12 * fireNear, amb: '#151a44', ambA: 0.34 - 0.12 * fireNear + 0.0 * P.dawn,
  }, { shadowA: 0.45 });
}

// ------------------------------------------------------------------ the camel rig (unit = CH, x forward, y up < 0)
const BODY = [[0.31, -0.45], [0.37, -0.54], [0.38, -0.64], [0.31, -0.75], [0.2, -0.83], [0.1, -0.94], [-0.01, -1.0], [-0.12, -0.97], [-0.22, -0.88],
  [-0.33, -0.8], [-0.41, -0.73], [-0.44, -0.63], [-0.41, -0.53], [-0.32, -0.465], [-0.12, -0.45], [0.1, -0.455], [0.24, -0.44]];
const ROOT = { fn: [0.24, -0.47], ff: [0.21, -0.47], hn: [-0.29, -0.47], hf: [-0.32, -0.47] };
const LEG = { f: [0.235, 0.235], h: [0.245, 0.24] };
const FOLD = { x: 0.36, y: -0.047 };          // the folded foreleg (kneeling): where the hobble is tied
const KNEEL_FOOT = { fn: [0.215, -0.015], ff: [0.185, -0.015], hn: [-0.13, -0.015], hf: [-0.16, -0.015] };
const rot = (p, a) => [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)];
function bodyT(P) {
  // P.kF / P.kR: 0 standing .. 1 kneeling (front / rear); the body hangs between the shoulder and the hip
  const SF = [0.24, -0.47 + 0.36 * P.kF + (P.bob || 0)], SR = [-0.3, -0.47 + 0.39 * P.kR + (P.bob || 0)];
  const a = Math.atan2(SF[1] - SR[1], SF[0] - SR[0]), M = [(SF[0] + SR[0]) / 2, (SF[1] + SR[1]) / 2];
  return (p) => { const q = rot([p[0] + 0.03, p[1] + 0.47], a); return [M[0] + q[0], M[1] + q[1]]; };
}
function standFeet() { return { fn: [0.24, 0], ff: [0.21, 0], hn: [-0.29, 0], hf: [-0.32, 0] }; }
// pacing walk: the two legs of one side move together (ph 0..1 per cycle)
function walkFeet(ph) {
  const Ls = 0.36, beta = 0.62, lift = 0.07;
  const foot = (q, nx) => {
    q = ((q % 1) + 1) % 1;
    if (q < beta) return [nx + K.lerp(Ls / 2, -Ls / 2, q / beta), 0];
    const u = (q - beta) / (1 - beta);
    return [nx + K.lerp(-Ls / 2, Ls / 2, K.ease.inOutSine(u)), -lift * Math.sin(Math.PI * u)];
  };
  return { fn: foot(ph, 0.24), hn: foot(ph + 0.03, -0.29), ff: foot(ph + 0.5, 0.21), hf: foot(ph + 0.53, -0.32) };
}
function legPts(T, P, key) {
  const front = key[0] === 'f', r = T(ROOT[key]), f = P.feet[key];
  const [j] = K.ik(r, [f[0], f[1]], LEG[key[0]][0], LEG[key[0]][1], front ? -1 : 1);
  return [r, j, f];
}
function catmull(pts, closed, n = 6) {
  const out = [], N = pts.length, get = (i) => (closed ? pts[((i % N) + N) % N] : pts[Math.max(0, Math.min(N - 1, i))]);
  const segs = closed ? N : N - 1;
  for (let i = 0; i < segs; i++) {
    const p0 = get(i - 1), p1 = get(i), p2 = get(i + 1), p3 = get(i + 2);
    for (let k = 0; k < n; k++) {
      const u = k / n, u2 = u * u, u3 = u2 * u;
      out.push([0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * u + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * u2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * u3),
        0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * u + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * u2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * u3)]);
    }
  }
  if (!closed) out.push(pts[N - 1]);
  return out;
}
function poly(x, pts) { x.beginPath(); pts.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); x.closePath(); }
// a smooth tapered tube through pts (half-widths ws, one per point)
function tube(x, pts, ws) {
  const S = catmull(pts, false, 8), L = [], R = [];
  for (let i = 0; i < S.length; i++) {
    const u = (i / (S.length - 1)) * (pts.length - 1), k = Math.min(pts.length - 2, Math.floor(u)), w = K.lerp(ws[k], ws[k + 1], u - k);
    const a = S[Math.max(0, i - 1)], b = S[Math.min(S.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1;
    L.push([S[i][0] - (dy / d) * w, S[i][1] + (dx / d) * w]); R.push([S[i][0] + (dy / d) * w, S[i][1] - (dx / d) * w]);
  }
  poly(x, L.concat(R.reverse())); x.fill();
  for (const [p, w] of [[S[0], ws[0]], [S[S.length - 1], ws[ws.length - 1]]]) { x.beginPath(); x.arc(p[0], p[1], w, 0, K.TAU); x.fill(); }
}
function drawLeg(x, pts, key, col) {
  const front = key[0] === 'f';
  x.fillStyle = col;
  tube(x, pts, front ? [0.062, 0.034, 0.026] : [0.075, 0.036, 0.026]);
  // the knee callus and the broad soft foot pad
  x.beginPath(); x.arc(pts[1][0], pts[1][1], front ? 0.038 : 0.036, 0, K.TAU); x.fill();
  const f = pts[2];
  x.beginPath(); x.ellipse(f[0] + 0.018, f[1] - 0.012, 0.045, 0.019, 0, 0, K.TAU); x.fill();
}
// draw the camel (local units) into x; returns the near front knee (local) for the hobble
function camelShape(x, P, col) {
  const T = bodyT(P), dark = K.shade(col, -0.3), far = K.shade(col, -0.2);
  const legs = { hf: legPts(T, P, 'hf'), ff: legPts(T, P, 'ff'), hn: legPts(T, P, 'hn'), fn: legPts(T, P, 'fn') };
  drawLeg(x, legs.hf, 'hf', dark); drawLeg(x, legs.ff, 'ff', far);
  // tail
  const tb = T([-0.425, -0.7]), sw = P.tail || 0;
  x.strokeStyle = K.shade(col, -0.12); x.lineWidth = 0.022; x.lineCap = 'round';
  x.beginPath(); x.moveTo(tb[0], tb[1]); x.quadraticCurveTo(tb[0] - 0.05, tb[1] + 0.08, tb[0] - 0.03 + sw, tb[1] + 0.21); x.stroke();
  x.fillStyle = K.shade(col, -0.35); x.beginPath(); x.ellipse(tb[0] - 0.03 + sw, tb[1] + 0.22, 0.016, 0.035, 0.1, 0, K.TAU); x.fill();
  // body
  x.fillStyle = col; poly(x, catmull(BODY.map(T), true, 6)); x.fill();
  // neck + head (thick at the chest, thin at the head; the head is held level whatever the body does)
  const B0 = T([0.37, -0.6]), n = P.neck || [0, 0], kn = P.kF ?? 0;
  const H0 = [B0[0] + 0.31 + n[0], B0[1] - 0.3 - 0.1 * kn + n[1]];
  const C1 = [B0[0] + 0.12 + n[0] * 0.3, B0[1] + 0.035 + n[1] * 0.2], C2 = [B0[0] + 0.25 + n[0] * 0.7, B0[1] - 0.06 + n[1] * 0.6];
  x.fillStyle = col; tube(x, [T([0.22, -0.68]), B0, C1, C2, H0], [0.15, 0.115, 0.08, 0.06, 0.05]);
  x.save(); x.translate(H0[0], H0[1]); x.rotate(P.head || 0.12); x.scale(1.32, 1.32);
  x.fillStyle = col;
  poly(x, catmull([[-0.045, -0.02], [0.0, -0.046], [0.07, -0.04], [0.15, -0.022], [0.188, 0.0], [0.19, 0.022], [0.17, 0.038], [0.14, 0.05], [0.09, 0.046], [0.02, 0.05], [-0.04, 0.03]], true, 5)); x.fill();
  x.fillStyle = K.shade(col, -0.18);
  x.beginPath(); x.ellipse(-0.035, -0.036, 0.022, 0.012, -0.5, 0, K.TAU); x.fill();
  // the drooping lip line (no eye: the style keeps every face plain)
  x.strokeStyle = K.rgba('#000000', 0.18); x.lineWidth = 0.006;
  x.beginPath(); x.moveTo(0.185, 0.024); x.quadraticCurveTo(0.16, 0.03, 0.13, 0.03); x.stroke();
  x.restore();
  // near legs over the belly; while it kneels, the near foreleg lies folded in front of the chest (the hobbled leg)
  drawLeg(x, legs.hn, 'hn', K.shade(col, -0.04));
  const fold = K.clamp((kn - 0.6) / 0.4);
  if (fold > 0) {
    x.save(); x.globalAlpha = fold; x.fillStyle = K.shade(col, 0.04);
    x.beginPath(); x.roundRect(0.16, FOLD.y - 0.047, 0.32, 0.094, 0.047); x.fill();
    x.fillStyle = K.shade(col, -0.1); x.beginPath(); x.ellipse(0.455, FOLD.y + 0.005, 0.03, 0.036, 0, 0, K.TAU); x.fill();
    x.restore();
    if (fold < 1) { x.save(); x.globalAlpha = 1 - fold; drawLeg(x, legs.fn, 'fn', K.shade(col, 0.02)); x.restore(); }
  } else drawLeg(x, legs.fn, 'fn', K.shade(col, 0.02));
  // a soft fold of the hump and the thigh
  x.strokeStyle = K.rgba('#000000', 0.12); x.lineWidth = 0.008;
  const h1 = T([-0.2, -0.62]), h2 = T([-0.26, -0.5]), h3 = T([-0.33, -0.56]);
  x.beginPath(); x.moveTo(h1[0], h1[1]); x.quadraticCurveTo(h3[0], h3[1], h2[0], h2[1]); x.stroke();
  return legs.fn[1];
}
// draw a camel at screen (sx, sy) (ground point), s = CH in px, light: {dir, rim, rimA, amb, ambA, key, keyA}
function camel(ctx, sx, sy, s, facing, P, light, alpha = 1, col = CAMEL_COL) {
  if (s < 2 || alpha <= 0.004) return null;
  const cw = Math.ceil(s * 1.55), ch = Math.ceil(s * 1.25), ox = Math.ceil(s * 0.55), oy = Math.ceil(s * 1.13);
  const x = F.ax;
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.clearRect(0, 0, cw + 2, ch + 2);
  x.save(); x.beginPath(); x.rect(0, 0, cw, oy + 0.004 * s); x.clip();
  x.setTransform(s, 0, 0, s, ox, oy);
  const knee = camelShape(x, P, col);
  x.restore();
  x.setTransform(1, 0, 0, 1, 0, 0);
  // light: lit side towards the light, ground occlusion, night ambience, rim
  const lx = (light.dir ?? -1) * facing;
  x.save(); x.globalCompositeOperation = 'source-atop';
  const g = x.createLinearGradient(ox - lx * s * 0.5, 0, ox + lx * s * 0.5, 0);
  g.addColorStop(0, K.rgba('#120c1c', 0.32)); g.addColorStop(0.5, K.rgba('#120c1c', 0.08)); g.addColorStop(1, K.rgba(light.key || '#ffd1a0', light.keyA ?? 0.1));
  x.fillStyle = g; x.fillRect(0, 0, cw, ch);
  const v = x.createLinearGradient(0, oy - s * 0.5, 0, oy); v.addColorStop(0, K.rgba('#120c1c', 0)); v.addColorStop(1, K.rgba('#120c1c', 0.28));
  x.fillStyle = v; x.fillRect(0, 0, cw, ch);
  if (light.ambA > 0) { x.globalAlpha = light.ambA; x.fillStyle = light.amb; x.fillRect(0, 0, cw, ch); x.globalAlpha = 1; }
  x.restore();
  if (light.rimA > 0.01) {
    const b = F.bx, rw = Math.max(1.5, s * 0.011);
    b.setTransform(1, 0, 0, 1, 0, 0); b.globalCompositeOperation = 'source-over'; b.globalAlpha = 1; b.clearRect(0, 0, cw + 2, ch + 2);
    b.drawImage(F.a, 0, 0); b.globalCompositeOperation = 'destination-out'; b.drawImage(F.a, -Math.sign(lx || 1) * rw, rw * 0.5);
    b.globalCompositeOperation = 'source-in'; b.fillStyle = light.rim; b.fillRect(0, 0, cw, ch);
    x.save(); x.globalCompositeOperation = 'source-atop'; x.globalAlpha = Math.min(1, light.rimA); x.drawImage(F.b, 0, 0); x.restore();
  }
  ctx.save(); ctx.globalAlpha = alpha;
  ctx.drawImage(K.glowSprite('#000000'), sx - s * 0.5, sy - s * 0.03, s * 1.15, s * 0.07);
  ctx.translate(sx, sy); ctx.scale(facing, 1); ctx.drawImage(F.a, 0, 0, cw, ch, -ox, -oy, cw, ch);
  ctx.restore();
  return [sx + facing * knee[0] * s, sy + knee[1] * s];
}
// the knee of the kneeling camel (world): where its hobble is tied
function kneeJoint(c) {
  return { X: c.X + FOLD.x * CH, Y: c.Y + FOLD.y * CH };
}
// the camel's pose and place at time t
function camelState(c, t) {
  const chew = Math.sin(t * 2.3 + c.i * 2) * 0.008, nod = Math.sin(t * 0.7 + c.i * 1.3);
  if (t < c.rise) return { X: c.X, Y: c.Y, P: { kF: 1, kR: 1, feet: KNEEL_FOOT, neck: [0.012 * nod, 0.01 * nod + chew], head: 0.1 + 0.05 * nod, tail: 0.01 * Math.sin(t * 1.1 + c.i) }, d: 0 };
  if (t < c.walk) {
    // camels rise rear first: the hind legs straighten, the body tips forward, then the forelegs
    const u = K.prog(t, c.rise, c.walk), kR = 1 - K.ease.inOutSine(K.prog(u, 0, 0.55)), kF = 1 - K.ease.inOutSine(K.prog(u, 0.42, 1));
    const st = standFeet(), lerpF = (a, b, w) => [K.lerp(a[0], b[0], w), K.lerp(a[1], b[1], w)];
    const feet = { fn: lerpF(KNEEL_FOOT.fn, st.fn, 1 - kF), ff: lerpF(KNEEL_FOOT.ff, st.ff, 1 - kF), hn: lerpF(KNEEL_FOOT.hn, st.hn, 1 - kR), hf: lerpF(KNEEL_FOOT.hf, st.hf, 1 - kR) };
    return { X: c.X, Y: c.Y, P: { kF, kR, feet, neck: [0.05 * Math.sin(Math.PI * u), 0.04 * Math.sin(Math.PI * u)], head: 0.12 }, d: 0 };
  }
  // walking away: right and into the dark (smaller, higher, fading)
  const w = t - c.walk, Tc = 1.1, ph = w / Tc, dist = (0.36 / (0.62 * Tc)) * w * CH;
  const du = K.clamp(dist / 430);
  return {
    X: c.X + dist, Y: c.Y - 150 * K.ease.outCubic(du), d: du,
    P: { kF: 0, kR: 0, bob: 0.008 * Math.cos(ph * K.TAU * 2), feet: walkFeet(ph), neck: [0.02 * Math.sin(ph * K.TAU * 2), 0.012 * Math.cos(ph * K.TAU * 2)], head: 0.14, tail: 0.02 * Math.sin(ph * K.TAU) },
  };
}
function drawCamel(ctx, cam, t, c, P) {
  const S = camelState(c, t), p = K.lerp(1, 0.42, S.d), [sx, sy, z] = K.proj(cam, S.X, S.Y, p);
  const sf = K.lerp(1, 0.42, K.ease.outCubic(S.d)), fade = 1 - K.sstep(0.55, 1, S.d);
  const fireNear = Math.exp(-(((S.X - FIRE_X) / 900) ** 2));
  const light = { dir: -1, rim: K.mix('#9fb0ff', '#ffb766', fireNear), rimA: 0.5 + 0.35 * fireNear, key: '#ffcf9a', keyA: 0.1 * fireNear, amb: '#151a44', ambA: 0.36 + 0.35 * S.d };
  return camel(ctx, sx, sy, CH * z * sf, 1, S.P, light, fade, K.mix(CAMEL_COL, '#3a3050', 0.5 * S.d));
}

// ------------------------------------------------------------------ the hobbles (glowing ropes)
function drawRope(ctx, cam, t, c, i) {
  const R = ROPE[i], [jx, jy, z] = K.proj(cam, R.X, R.Y, 1), [, gy] = K.proj(cam, R.X, c.Y - 3, 1);
  const s = CH * z, rel = K.ease.inOutCubic(K.prog(t, c.rel, c.rel + 0.75));
  // tied: two turns of rope around the folded foreleg + the knot's free end; released: one slack line on the sand
  const tiedPts = [];
  for (const w of [-0.032, 0.03]) {
    for (let k = 0; k <= 14; k++) {
      const a = -Math.PI / 2 + (k / 14) * K.TAU, ex = Math.cos(a) * 0.024 * s, ey = Math.sin(a) * 0.056 * s;
      tiedPts.push([jx + w * s + ex * Math.cos(0.18) - ey * Math.sin(0.18), jy + ex * Math.sin(0.18) + ey * Math.cos(0.18)]);
    }
  }
  tiedPts.push([jx + 0.05 * s, jy - 0.05 * s], [jx + 0.09 * s, jy - 0.035 * s], [jx + 0.12 * s, gy - 3 * z]);
  const N = tiedPts.length - 1, pts = tiedPts.map((q, k) => {
    const u = k / N, slack = [jx + (u - 0.4) * 0.42 * s, gy - 3 * z + Math.sin(u * 11 + i) * 2.5 * z];
    const fall = Math.sin(Math.PI * rel) * (1 - u) * 0.05 * s;
    return [K.lerp(q[0], slack[0], rel), K.lerp(q[1], slack[1], rel) - fall];
  });
  // brightness: tied 0.6; tended: a bright pulse then 0.85; released: dull
  const tend = Math.exp(-Math.max(0, t - c.tend) * 1.6) * K.prog(t, c.tend - 0.15, c.tend);
  const tended = K.prog(t, c.tend, c.tend + 0.8);
  let a = (0.6 + 0.25 * tended + 0.9 * tend) * (1 - 0.82 * rel);
  a *= 0.92 + 0.08 * Math.sin(t * 3 + i * 2);
  const col = K.mix('#ffc35e', '#8a7a8a', rel);
  K.glowLine(ctx, pts, { col, core: K.mix('#fff3cf', '#a89a9a', rel), width: Math.max(2, 4.2 * z), glowA: a, coreA: Math.min(1, 0.5 + a * 0.6) });
  if (tend > 0.02) K.glow(ctx, jx, jy, 90 * z * (1 + tend), '#ffcf7a', 0.55 * tend);
  // a light pulse runs once around the loop when it is tended
  const pu = K.prog(t, c.tend - 0.1, c.tend + 0.9);
  if (pu > 0 && pu < 1) {
    const [px, py] = pts[Math.min(N, Math.floor(pu * N))];
    K.glow(ctx, px, py, 26 * z + 8, '#fff0c0', 0.8 * Math.sin(Math.PI * pu));
  }
}

// ------------------------------------------------------------------ sky (the stars turn: the night passes)
function skyTurn(t) {
  // slow, then fast while the camels stay held (the night passes), then slow again
  return 0.004 * t + 0.42 * K.ease.inOutSine(K.prog(t, 9.2, 13.4)) + 0.08 * K.ease.inOutSine(K.prog(t, 13.4, 27));
}
function skyTurnSpeed(t) { return (skyTurn(t + 0.05) - skyTurn(t - 0.05)) / 0.1; }
const POLE = [-120, -300];
function sky(ctx, t, P, cam) {
  const g = ctx.createLinearGradient(0, 0, 0, cam.hy + 80);
  g.addColorStop(0, P.top); g.addColorStop(0.45, P.mid); g.addColorStop(0.8, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, K.W, K.H);
  // dawn glow on the right (east), where the camels went
  K.glow(ctx, 900, cam.hy + 40, 1100, '#f5a77e', 0.5 * P.dawn, 'lighter', 0.4);
  const th = skyTurn(t), sp = skyTurnSpeed(t), trail = K.clamp((sp - 0.02) * 1.6);
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 230; i++) {
    const r = 380 + Math.pow(K.rnd(i, 11), 0.8) * 1900, a0 = -0.4 + K.rnd(i, 12) * 2.2, a = a0 + th;
    const x = POLE[0] + Math.cos(a) * r, y = POLE[1] + Math.sin(a) * r;
    if (x < -20 || x > K.W + 20 || y < -20 || y > cam.hy - 30) continue;
    const s = 0.7 + Math.pow(K.rnd(i, 13), 3) * 2.4, tw = 0.6 + 0.4 * Math.sin(t * (0.8 + K.rnd(i, 14) * 2) + i);
    const al = P.star * tw * (0.35 + 0.65 * K.rnd(i, 15)) * (1 - 0.7 * K.clamp((y - 600) / (cam.hy - 600)));
    if (al < 0.02) continue;
    if (trail > 0.02) {
      ctx.strokeStyle = `rgba(255,246,226,${al * 0.55 * trail})`; ctx.lineWidth = s * 1.1;
      ctx.beginPath(); ctx.arc(POLE[0], POLE[1], r, a - 0.05 * trail, a); ctx.stroke();
    }
    ctx.fillStyle = `rgba(255,246,226,${al})`; ctx.beginPath(); ctx.arc(x, y, s, 0, K.TAU); ctx.fill();
    if (s > 2.4) K.glow(ctx, x, y, s * 5, '#fff6e2', al * 0.45);
  }
  ctx.restore();
  // the Milky Way: a soft band of faint stars across the sky, turning with it
  const mw = P.star * 0.9;
  if (mw > 0.02) {
    ctx.save();
    for (let i = 0; i < 26; i++) {
      const u = i / 25, r = 900 + u * 1300, a = 0.35 + th + 0.18 * Math.sin(u * 5), x = POLE[0] + Math.cos(a) * r, y = POLE[1] + Math.sin(a) * r;
      if (y > cam.hy + 100) continue;
      K.glow(ctx, x, y, 170 + 60 * K.rnd(i, 41), '#8c8fd0', 0.08 * mw, 'lighter', 0.55);
    }
    ctx.fillStyle = '#fff6e2';
    for (let i = 0; i < 420; i++) {
      const u = K.rnd(i, 42), r = 900 + u * 1300, a = 0.35 + th + 0.18 * Math.sin(u * 5) + (K.rnd(i, 43) - 0.5) * 0.11 * (1 + K.rnd(i, 44));
      const x = POLE[0] + Math.cos(a) * r, y = POLE[1] + Math.sin(a) * r;
      if (x < 0 || x > K.W || y < 0 || y > cam.hy - 40) continue;
      ctx.globalAlpha = mw * (0.15 + 0.4 * K.rnd(i, 45)) * (0.7 + 0.3 * Math.sin(t * 2 + i));
      ctx.fillRect(x, y, 1.6, 1.6);
    }
    ctx.restore();
  }
  // the crescent moon turns with the sky
  const ma = 1.074 + th, mx = POLE[0] + Math.cos(ma) * 1342, my = POLE[1] + Math.sin(ma) * 1342;
  K.moon(ctx, mx, my, 30, (1 - P.dawn * 0.6) * K.clamp((cam.hy - 60 - my) / 160), { phase: 0.3, side: -1, darkCol: K.mix(P.top, P.mid, 0.5) });
}

// ------------------------------------------------------------------ the camp: tent, fire
function tent(ctx, cam, t, P) {
  const W2 = 360, H2 = 150, Y = GY + LANE.tent;
  const pt = (u, v) => K.proj(cam, TENT_X + u * W2, Y - v * H2, 1);
  const [, , z] = pt(0, 0);
  // guy ropes and pegs
  ctx.strokeStyle = K.rgba('#c9b48e', 0.28); ctx.lineWidth = 1.4 * z;
  for (const [u, v, gu] of [[-0.5, 0.86, -0.78], [0.5, 0.86, 0.8], [-0.17, 1, -0.4], [0.17, 1, 0.42]]) {
    const a = pt(u, v), b = pt(gu, 0);
    ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
  }
  // the goat-hair cloth: a long low roof held by poles, the front open on the lit inside
  const roof = [[-0.52, 0.3], [-0.5, 0.86], [-0.34, 0.8], [-0.17, 1.0], [0, 0.9], [0.17, 1.0], [0.34, 0.8], [0.5, 0.86], [0.52, 0.3], [0.48, 0]];
  ctx.fillStyle = K.mix('#1c1520', P.sand, 0.15);
  ctx.beginPath(); ctx.moveTo(...pt(-0.48, 0).slice(0, 2)); for (const [u, v] of roof) ctx.lineTo(...pt(u, v).slice(0, 2)); ctx.closePath(); ctx.fill();
  // the lit opening
  const flick = 0.85 + 0.1 * Math.sin(t * 6.1) + 0.05 * Math.sin(t * 11.3);
  const o0 = pt(-0.3, 0), o1 = pt(0.22, 0.62);
  const og = ctx.createLinearGradient(0, o1[1], 0, o0[1]); og.addColorStop(0, '#5a3020'); og.addColorStop(1, '#e09a4e');
  ctx.fillStyle = og; ctx.globalAlpha = flick;
  ctx.beginPath(); ctx.moveTo(o0[0], o0[1]); ctx.lineTo(o0[0] + 8 * z, o1[1] + 10 * z); ctx.quadraticCurveTo((o0[0] + o1[0]) / 2, o1[1] - 6 * z, o1[0] - 8 * z, o1[1] + 10 * z); ctx.lineTo(o1[0], o0[1]); ctx.closePath(); ctx.fill();
  ctx.globalAlpha = 1;
  K.glow(ctx, (o0[0] + o1[0]) / 2, o0[1] - 30 * z, 150 * z, '#ffb45c', 0.5 * flick);
  // woven stripes and the poles
  ctx.strokeStyle = K.rgba('#000000', 0.25); ctx.lineWidth = 2 * z;
  for (const v of [0.45, 0.62]) { const a = pt(-0.5, v), b = pt(-0.3, v), c2 = pt(0.22, v), d = pt(0.5, v); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.moveTo(c2[0], c2[1]); ctx.lineTo(d[0], d[1]); ctx.stroke(); }
  ctx.strokeStyle = K.rgba('#d7b98a', 0.35); ctx.lineWidth = 2.2 * z;
  ctx.beginPath(); const r1 = pt(-0.5, 0.86), r2 = pt(-0.17, 1.0), r3 = pt(0.17, 1.0), r4 = pt(0.5, 0.86);
  ctx.moveTo(r1[0], r1[1]); ctx.lineTo(r2[0], r2[1]); ctx.lineTo(r3[0], r3[1]); ctx.lineTo(r4[0], r4[1]); ctx.stroke();
}
function fire(ctx, cam, t, P) {
  const [fx, fy, z] = K.proj(cam, FIRE_X, GY + LANE.fire, 1);
  const k = 1 - 0.55 * K.prog(t, 17, 26);              // it burns low towards dawn
  K.glow(ctx, fx, fy, 900 * z, '#ff9a4a', 0.2 * k, 'lighter', 0.32);
  K.glow(ctx, fx, fy - 40 * z, 420 * z, '#ffb25c', 0.32 * k);
  // stones and logs
  for (let i = 0; i < 7; i++) {
    const a = Math.PI * (i / 6), sx2 = fx + Math.cos(a) * 46 * z, sy2 = fy + 4 * z - Math.sin(a) * 6 * z;
    ctx.fillStyle = K.mix('#2a2230', '#6a4a3a', 0.5); ctx.beginPath(); ctx.ellipse(sx2, sy2, 11 * z, 7 * z, 0, 0, K.TAU); ctx.fill();
  }
  ctx.strokeStyle = '#3a2418'; ctx.lineCap = 'round'; ctx.lineWidth = 9 * z;
  ctx.beginPath(); ctx.moveTo(fx - 30 * z, fy); ctx.lineTo(fx + 22 * z, fy - 12 * z); ctx.moveTo(fx + 30 * z, fy); ctx.lineTo(fx - 20 * z, fy - 13 * z); ctx.stroke();
  // flames (a few tongues, flickering)
  const tongues = 5;
  for (let i = 0; i < tongues; i++) {
    const ox = (i - (tongues - 1) / 2) * 11 * z, h = (52 + 30 * K.fbm1(t * 2.6 + i * 3.1, 40 + i, 3)) * z * k * (i === 2 ? 1.25 : 0.85), sw = Math.sin(t * 5 + i * 1.7) * 6 * z;
    for (const [col, ws, hs] of [['#ff7a2e', 1, 1], ['#ffb347', 0.66, 0.78], ['#fff0b8', 0.33, 0.5]]) {
      const w = 15 * z * ws, hh = h * hs, bx = fx + ox, by = fy - 8 * z;
      ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(bx - w, by);
      ctx.quadraticCurveTo(bx - w * 1.1, by - hh * 0.5, bx + sw, by - hh); ctx.quadraticCurveTo(bx + w * 1.1, by - hh * 0.5, bx + w, by); ctx.closePath(); ctx.fill();
    }
  }
  // sparks and a thin smoke
  K.emit(t, { rate: 7, life: 1.6, seed: 77 }, (i, age, u, r) => {
    const x = fx + (r(0) - 0.5) * 40 * z + Math.sin(age * 4 + i) * 10 * z, y = fy - 40 * z - age * (90 + 60 * r(1)) * z;
    K.glow(ctx, x, y, 7 * z, '#ffc06a', 0.8 * (1 - u) * k);
  });
  K.emit(t, { rate: 2.2, life: 4, seed: 91 }, (i, age, u, r) => {
    K.puff(ctx, fx + (r(0) - 0.5) * 30 * z + age * 14 * z, fy - 90 * z - age * 60 * z, (30 + 60 * u) * z, '#8d86a6', 0.07 * Math.sin(Math.PI * u) * k, i, r(1) * 6);
  });
}

// ------------------------------------------------------------------ terrain
const G = (X) => GY + 6 * Math.sin(X / 520) + 4 * Math.sin(X / 210 + 1);
const farY = (x) => -12 - 110 * K.fbm1(x / 900, 3, 3) - 30 * K.fbm1(x / 260, 4, 2);
function terrain(ctx, cam, t, P) {
  K.profile(ctx, cam, 0.1, farY, [[0, P.far], [0.12, K.mix(P.far, P.mid2, 0.6)]], { step: 10, rim: K.mix(P.far, '#f6c9a0', 0.5 * P.dawn), rimW: 2, rimA: 0.5 * P.dawn });
  farCamels(ctx, cam, t, P);
  // long dunes
  K.profile(ctx, cam, 0.3, (x) => 110 - 70 * K.fbm1(x / 700, 7, 3), [[0, P.mid2], [0.3, K.mix(P.mid2, P.sandD, 0.6)]], { step: 10, rim: K.mix(P.mid2, '#c8b6e0', 0.3), rimW: 2, rimA: 0.35 });
  K.haze(ctx, cam.hy + 120 * cam.z, 90, P.hor, 0.16);
  K.profile(ctx, cam, 0.62, (x) => 210 - 46 * K.smooth(K.clamp((x - 300) / 900)) * (0.6 + 0.4 * K.fbm1(x / 400, 9, 2)), [[0, K.mix(P.mid2, P.sand, 0.5)], [0.3, P.sandD]], { step: 10, rim: K.mix(P.sand, '#e6c8a8', 0.25), rimW: 2, rimA: 0.3 });
}
function ground(ctx, cam, t, P) {
  K.profile(ctx, cam, 1, (x) => G(x) - 70, [[0, P.sand], [0.05, K.mix(P.sand, P.sandD, 0.5)], [1, K.mix(P.sandD, '#000000', 0.4)]], { step: 6, rim: K.mix(P.sand, '#f0d4b0', 0.3), rimW: 2.5, rimA: 0.45 });
  // ripples in the sand
  for (const [dy, a] of [[60, 0.12], [170, 0.1], [330, 0.1]]) K.profile(ctx, cam, 1, (x) => G(x) + dy + 18 * K.fbm1(x / 380, 50 + dy, 3), K.mix(P.sandD, '#000000', a), { step: 12, rim: K.mix(P.sandD, P.sand, 0.6), rimW: 1.6, rimA: 0.3 });
  // the warm pool of the fire on the sand
  const [fx, fy, z] = K.proj(cam, FIRE_X, GY + LANE.fire, 1);
  K.glow(ctx, fx, fy, 820 * z, '#ff9a4a', 0.16 * (1 - 0.5 * K.prog(t, 17, 26)), 'lighter', 0.22);
}
function foreground(ctx, cam, P) {
  const p = 1.45;
  for (let i = -8; i < 40; i++) {
    const [sx, sy, z] = K.proj(cam, i * 230 + K.rr(i, 21, -60, 60) - 1200, 560 + K.rr(i, 22, 0, 60), p);
    if (sx < -140 || sx > K.W + 140 || sy > K.H + 80) continue;
    ctx.fillStyle = P.fg; ctx.strokeStyle = P.fg;
    const s = K.rr(i, 23, 0.6, 1.3);
    if (K.rnd(i, 24) < 0.3) { ctx.beginPath(); ctx.ellipse(sx, sy, 50 * s * z, 24 * s * z, 0, Math.PI, 0); ctx.fill(); continue; }
    ctx.lineWidth = 4 * z; ctx.lineCap = 'round';
    for (let b = 0; b < 7; b++) {
      const a = -Math.PI / 2 + (b / 6 - 0.5) * 1.4, L = (55 + (b % 3) * 22) * s * z;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(sx + Math.cos(a) * L * 0.4, sy + Math.sin(a) * L * 0.6, sx + Math.cos(a) * L, sy + Math.sin(a) * L); ctx.stroke();
    }
  }
}
// at dawn: the camels are far away, tiny on the ridge
function farCamels(ctx, cam, t, P) {
  const a = K.prog(t, 18.6, 21);
  if (a <= 0) return;
  for (let i = 0; i < CAMELS.length; i++) {
    const X = 200 + i * 58 + (t - 18) * 6, [sx, sy, z] = K.proj(cam, X, farY(X) + 2, 0.1);
    const ph = t / 1.25 + i * 0.37;
    camel(ctx, sx, sy, 34 * z, 1, { kF: 0, kR: 0, feet: walkFeet(ph), neck: [0, 0], head: 0.14 }, { dir: 1, rimA: 0, amb: '#000000', ambA: 0 }, a * 0.9, K.mix('#2a2340', P.far, 0.2));
  }
}

// ------------------------------------------------------------------ camera
function camAt(t) {
  const cam = K.makeCam();
  cam.z = K.keys(t, [[0, 0.56], [1.0, 0.56], [4.4, 0.62], [5.6, 0.9], [8.5, 0.96], [12.6, 0.98], [13.8, 0.96], [16.2, 0.7], [18.4, 0.5], [27, 0.47]]);
  cam.x = K.keys(t, [[0, 60], [1.0, 60], [4.4, 30], [5.6, 110], [8.5, 250], [12.6, 450], [13.8, 470], [16.2, 760], [18.4, 360], [27, 400]]);
  cam.hy = K.keys(t, [[0, 1250], [4.4, 1250], [5.6, 1230], [13.8, 1230], [16.2, 1250], [18.4, 1360], [27, 1370]]);
  return cam;
}

function draw(ctx, t) {
  const P = K.palAt(t, SKY), cam = camAt(t);
  sky(ctx, t, P, cam);
  terrain(ctx, cam, t, P);
  ground(ctx, cam, t, P);
  tent(ctx, cam, t, P);
  // depth order: camels going away (far), the camels, their hobbles, the fire, the man (front lane)
  const order = CAMELS.map((c) => ({ c, d: camelState(c, t).d })).sort((a, b) => b.d - a.d || a.c.Y - b.c.Y);
  for (const o of order) drawCamel(ctx, cam, t, o.c, P);
  CAMELS.forEach((c, i) => drawRope(ctx, cam, t, c, i));
  fire(ctx, cam, t, P);
  drawMan(ctx, cam, t, P);
  K.motes(ctx, t, { n: 30, y0: 700, y1: 1700, col: '#ffe2b8', a: 0.4 * P.dawn, r: [1.2, 3], rise: 10, seed: 51 });
  foreground(ctx, cam, P);
}

function labelAt(key, t) {
  const cam = camAt(t);
  if (key === 'camels') { const c = CAMELS[1] || CAMELS[0], [x, y, z] = K.proj(cam, c.X, c.Y, 1); return [x, y - 0.95 * CH * z - 40]; }
  if (key === 'hold') { const m = manAt(t), [x, y, z] = K.proj(cam, m.X, GY + LANE.man, 1); return [x + 20, y - MH * z - 50]; }
  if (key === 'gone') {
    const c = CAMELS[CAMELS.length - 1], S = camelState(c, t), p = K.lerp(1, 0.42, S.d), [x, y, z] = K.proj(cam, S.X, S.Y, p);
    return [x, y - 1.15 * CH * z * K.lerp(1, 0.42, K.ease.outCubic(S.d)) - 40];
  }
  return null;
}

// ------------------------------------------------------------------ time map (pipeline/vo_retime.py)
// The voice-over needs more time on some lines: the shots play slower between those caption starts.
// Pairs [new time, old time]; the shots keep their old times, the captions and sounds (scene json) use the new ones.
const __TW = [[0.000, 0.000], [1.050, 1.050], [7.486, 5.000], [29.486, 27.000]];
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
  style: 'journey', setup, draw: __twDraw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 250, bottom: 860 }, hookBias: 0.1,
  endRegion: { top: 240, bottom: 1150 }, endBias: 0.2,
  scrim: 0.32, vignette: 0.5, grain: 0.05,
};
