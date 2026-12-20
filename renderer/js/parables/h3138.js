// h3138 «بادروا بالأعمال فتنا كقطع الليل المظلم» : STYLE "journey" (r05).
// The picture comes from the hadith's own words and HadeethEnc's explanation (hasten to good deeds before trials come
// that make them hard, trials dark like patches of the night; good deeds save from them). At dusk a man hurries along
// a glowing road towards the last light in the west. Behind him, from the east, patches of the dark night roll slowly
// over the land (كقطع الليل المظلم): soft rounded dark masses, nothing frightening. On the way he stops and prays (a good
// deed done before the dark arrives), then hurries on and reaches a lit place, a small mosque with warm windows, as the
// night settles; the lamps keep shining. No violence, no faces, nothing for the unseen. Text: none here (the core
// draws the title, the two verbatim labels, the hadith pages, the source and the brand).
const MH = 360;
let K, D, WALKS = [], V = 0, X0 = 300, PRAY = { a: 6.0, b: 9.2 }, DOOR = 0, HOUSES = [], PIECES = [], TUFTS = [];

// time of day: dusk -> late dusk -> night (the west keeps a faint glow until the end)
const SKY = [
  [0.0, { top: '#1d2a66', mid: '#5a5d9e', low: '#c8879a', hor: '#f2b08e', far: '#6b62a0', mid2: '#46406e', near: '#2a2140', road: '#5a4762', fg: '#140e1c', lineA: 0.75, starA: 0.1, warm: 1, town: 0.45 }],
  [7.0, { top: '#152056', mid: '#3d468a', low: '#9a7398', hor: '#e2a088', far: '#4e4c88', mid2: '#363460', near: '#221b38', road: '#4a3d58', fg: '#100c18', lineA: 0.95, starA: 0.35, warm: 0.75, town: 0.75 }],
  [14.0, { top: '#0b1236', mid: '#1f2a62', low: '#4c4a80', hor: '#9a7090', far: '#2c2c62', mid2: '#1e1d44', near: '#161230', road: '#332c48', fg: '#0a0812', lineA: 1, starA: 0.8, warm: 0.4, town: 1 }],
  [27.0, { top: '#070d28', mid: '#142050', low: '#2c3468', hor: '#5a4c78', far: '#1e2250', mid2: '#14163a', near: '#100e26', road: '#2a2640', fg: '#07060e', lineA: 1, starA: 1, warm: 0.22, town: 1 }],
];
const LOOK = { skin: '#c89a76', beard: '#2e2119', robe: '#ddd2bb', robe2: '#3e5a64', wrap: '#f0e9da', wrapStyle: 'ghutra', cloak: true, trousers: '#5b4a3a' };

function G(X) { return 330 + 14 * Math.sin(X / 700) + 7 * Math.sin(X / 260 + 1); }

function setup(k, d) {
  K = k; D = d;
  WALKS = (D.sfx || []).filter((e) => e.type === 'steps').map((e) => ({ a: e.start, b: e.end, period: e.period }));
  V = (0.31 * MH) / (WALKS[0]?.period || 0.42);
  if (WALKS.length > 1) PRAY = { a: WALKS[0].b, b: WALKS[1].a };
  DOOR = manX(99);
  // the village around the lit place (the mosque's door is where he stops)
  for (let i = 0; i < 12; i++) {
    const w = K.rr(i, 1, 160, 260), h = K.rr(i, 2, 150, 260);
    HOUSES.push({ x: DOOR - 650 - i * 170 - K.rr(i, 3, 0, 60), w, h, y: K.rr(i, 4, -40, 10), win: 1 + Math.floor(K.rnd(i, 5) * 2), side: K.rr(i, 6, 22, 36) });
  }
  HOUSES.sort((a, b) => a.y - b.y);
  // the patches of the night: rounded dark masses, behind the moving front (offsets to the east = right)
  for (let i = 0; i < 22; i++) {
    PIECES.push({ off: i * 150 + K.rr(i, 11, -60, 60) - 80, y: [0.08, 0.62, 0.3, 0.86, 0.46][i % 5] + K.rr(i, 12, -0.06, 0.06), s: K.rr(i, 13, 0.7, 1.3), seed: i, sp: K.rr(i, 14, -10, 10) });
  }
  patchSprites();
  for (let i = 0; i < 90; i++) TUFTS.push({ x: -i * 170 + K.rr(i, 20, -50, 50) + 600, s: K.rr(i, 21, 0.6, 1.4), rock: K.rnd(i, 22) < 0.3 });
}

// ------------------------------------------------------------------ the man: walk, stop and pray, walk on, arrive
function manX(t) {
  let X = X0;
  for (const w of WALKS) { if (t >= w.b) X -= V * (w.b - w.a); else { if (t > w.a) X -= V * (t - w.a); break; } }
  return X;
}
// distance walked in the current walk (the step phase restarts with each walk: heel strikes fall on the footfalls of the sound)
function walkDist(t) { for (const w of WALKS) if (t > w.a && t < w.b) return (V * (t - w.a)) / MH; return 0; }
function walking(t) { return WALKS.some((w) => t > w.a && t < w.b); }
// his prayer: stand (hands on the chest), go down to the knees, prostrate, sit up, rise
function prayerPose(t) {
  const a = PRAY.a, w = t - a;
  const kneel = (k, hands, lean = 0.04) => ({ mode: 'kneel', hip: [K.lerp(0, -0.07, k), K.lerp(-0.5, -0.25, k)], lean, feet: [], hands, headTilt: 0.08, sway: 0, bend: [1, 1] });
  const chest = [[0.07, -0.66], [0.09, -0.64]], thighs = [[0.12, -0.21], [0.14, -0.2]];
  const lerpH = (A, B, u) => A.map((p, i) => [K.lerp(p[0], B[i][0], u), K.lerp(p[1], B[i][1], u)]);
  if (w < 0.25) return K.standPose({ lean: 0.02 });
  if (w < 0.75) { const u = K.ease.inOutSine(K.prog(w, 0.25, 0.6)); return K.standPose({ hands: lerpH([[-0.02, -0.5], [0.02, -0.49]], chest, u), headTilt: 0.06 * u }); }
  if (w < 1.2) { const u = K.ease.inOutSine(K.prog(w, 0.75, 1.2)); return kneel(u, lerpH(chest, thighs, u)); }
  if (w < 2.55) {
    const u = w < 1.6 ? K.ease.inOutSine(K.prog(w, 1.2, 1.6)) : w < 2.15 ? 1 : 1 - K.ease.inOutSine(K.prog(w, 2.15, 2.55));
    return sujudPose(u);
  }
  const u = 1 - K.ease.inOutSine(K.prog(w, 2.6, 3.05));
  if (u > 0.02) return kneel(u, thighs);
  return K.standPose({ lean: 0.04 });
}
function sujudPose(u) {
  const e = K.ease.inOutSine(u);
  return { mode: 'prostrate', u: e, hip: [K.lerp(-0.07, -0.1, e), K.lerp(-0.25, -0.33, e)], lean: K.lerp(0.04, 2.02, e), feet: [],
    hands: [[K.lerp(0.12, 0.2, e), K.lerp(-0.21, -0.014, e)], [K.lerp(0.14, 0.23, e), K.lerp(-0.2, -0.014, e)]], headTilt: K.lerp(0.08, -0.2, e), sway: 0, bend: [1, 1] };
}
function manPose(t) {
  if (walking(t)) return K.walkPose(walkDist(t), { stride: 0.62, lean: 0.12, swing: 0.42 });
  if (t >= PRAY.a && t < PRAY.b) return prayerPose(t);
  if (t >= (WALKS[WALKS.length - 1]?.b ?? 15)) {
    // at the lit door: he stands in the light, at rest
    return K.standPose({ lean: 0.0, headTilt: 0.03 * Math.sin(t * 0.8), hands: [[-0.02, -0.5], [0.02, -0.49]] });
  }
  return K.standPose({ lean: 0.04 });
}

// ------------------------------------------------------------------ the darkness: where its front is (world X)
function frontX(t) {
  // it gains on him while he walks and prays, then stops at the edge of the lit place
  const d = K.keys(t, [[0, 1500], [6.0, 1100], [9.2, 760], [11.5, 540], [13.6, 430], [15.0, 330]], K.ease.linear);
  return t < 15 ? manX(t) + d : DOOR + 330 - 40 * K.ease.inOutSine(K.prog(t, 15, 27));
}

// ------------------------------------------------------------------ camera
function camAt(t) {
  const cam = K.makeCam(), X = manX(t);
  cam.z = K.keys(t, [[0, 0.72], [1.0, 0.72], [4.4, 0.92], [8.8, 0.98], [9.8, 0.8], [11.2, 0.76], [12.8, 0.62], [14.6, 0.74], [15.6, 0.56], [27, 0.5]]);
  const off = K.keys(t, [[0, -60], [4.4, -110], [8.8, -110], [9.8, -200], [11.2, -200], [12.8, 30], [14.6, -60], [15.6, -120], [27, -140]]);
  cam.x = X - off;
  cam.y = G(X) - 330;
  cam.hy = K.keys(t, [[0, 1170], [4.4, 1160], [12.6, 1150], [14.6, 1200], [15.6, 1300], [27, 1320]]);
  return cam;
}

function sky(ctx, t, P, cam) {
  const g = ctx.createLinearGradient(0, 0, 0, cam.hy + 120);
  g.addColorStop(0, P.top); g.addColorStop(0.45, P.mid); g.addColorStop(0.8, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, K.W, K.H);
  // the last light in the west, ahead of him (left); no sun: it has set
  K.glow(ctx, 0, cam.hy + 60, 1100, '#f7a878', 0.55 * P.warm, 'lighter', 0.42);
  K.stars(ctx, t, { n: 190, y0: 30, y1: cam.hy - 60, a: P.starA, seed: 13, ox: -t * 2 });
  K.moon(ctx, 160, 520, 26, K.clamp(P.starA * 1.2 - 0.2), { phase: 0.2, side: -1, darkCol: K.mix(P.top, P.mid, 0.5) });
}
function landscape(ctx, cam, t, P) {
  K.profile(ctx, cam, 0.1, (x) => -10 - 120 * K.fbm1(x / 900, 3, 3) - 40 * K.fbm1(x / 260, 4, 2), [[0, P.far], [0.12, K.mix(P.far, P.mid2, 0.6)]], { step: 10, rim: K.mix(P.far, '#f6c9a0', 0.5), rimW: 2, rimA: 0.45 * P.warm });
  K.profile(ctx, cam, 0.32, (x) => 150 - 60 * K.fbm1(x / 520, 7, 3), [[0, P.mid2], [0.25, K.mix(P.mid2, P.near, 0.6)]], { step: 10 });
  K.haze(ctx, cam.hy + 150 * cam.z, 90, P.hor, 0.18);
  village(ctx, cam, t, P);
  K.profile(ctx, cam, 1, (x) => G(x) - 14, P.road, { step: 6, rim: K.mix(P.road, '#ffe0b0', 0.35), rimW: 3, rimA: 0.55 });
  K.profile(ctx, cam, 1, (x) => G(x) + 18, [[0, K.mix(P.near, P.road, 0.35)], [0.06, P.near], [1, K.mix(P.near, '#000000', 0.45)]], { step: 6 });
  for (const [dy, a] of [[95, 0.18], [230, 0.16], [420, 0.14]]) K.profile(ctx, cam, 1, (x) => G(x) + dy + 25 * K.fbm1(x / 400, 40 + dy, 3), K.mix(P.near, '#000000', a), { step: 12, rim: K.mix(P.near, P.road, 0.5), rimW: 2, rimA: 0.35 });
}
// the village and the lit place (a small mosque: dome, lit arched windows, an open lit door)
function village(ctx, cam, t, P) {
  const p = 0.9, base = 300;
  const [gx, gy, gz] = K.proj(cam, DOOR - 500, base - 120, p);
  K.glow(ctx, gx, gy, 900 * gz, '#ffae5c', 0.24 * P.town, 'lighter', 0.55);
  const wall = K.mix('#3c3a62', '#c8a888', 0.25 * P.warm), side = K.mix('#24223f', '#7a6070', 0.25 * P.warm);
  for (const h of HOUSES) {
    const [x0, y0, z] = K.proj(cam, h.x, base + h.y - h.h, p), w = h.w * z, hh = h.h * z, sd = h.side * z;
    if (x0 > K.W + 60 || x0 + w + sd < -60) continue;
    ctx.fillStyle = side; ctx.beginPath(); ctx.moveTo(x0 + w, y0); ctx.lineTo(x0 + w + sd, y0 - sd * 0.4); ctx.lineTo(x0 + w + sd, y0 + hh - sd * 0.4); ctx.lineTo(x0 + w, y0 + hh); ctx.closePath(); ctx.fill();
    ctx.fillStyle = K.mix(wall, '#000000', 0.22); ctx.fillRect(x0, y0, w, hh);
    ctx.fillStyle = K.mix(wall, '#000000', 0.08); ctx.fillRect(x0 - 3 * z, y0 - 9 * z, w + 6 * z, 10 * z);
    for (let k = 0; k < h.win; k++) {
      const wx = x0 + w * ((k + 0.5) / h.win) - 9 * z, wy = y0 + hh * 0.32, ww = 18 * z, wh = 28 * z, on = P.town * (0.8 + 0.2 * Math.sin(t * 1.3 + h.x * 0.01 + k));
      ctx.fillStyle = K.mix('#1a1630', '#ffc879', on); ctx.beginPath(); ctx.roundRect(wx, wy, ww, wh, [ww / 2, ww / 2, 1, 1]); ctx.fill();
      K.glow(ctx, wx + ww / 2, wy + wh / 2, 60 * z, '#ffb45c', 0.55 * on);
    }
  }
  // the mosque (its door on the road, just ahead of where he stops)
  const S = 1.6, M = { x: DOOR - 120 - 150 * S, w: 300 * S, h: 200 * S };
  const [mx, my, z0] = K.proj(cam, M.x, base + 22 - M.h, 1), z = z0 * S, w = M.w * z0, h = M.h * z0;
  if (mx < K.W + 300 && mx + w > -300) {
    const mw = K.mix('#4a4670', '#e0c8a8', 0.3 * P.warm);
    // minaret
    ctx.fillStyle = K.mix(mw, '#000000', 0.1); ctx.fillRect(mx - 46 * z, my - 150 * z, 40 * z, h + 150 * z);
    ctx.beginPath(); ctx.moveTo(mx - 52 * z, my - 150 * z); ctx.lineTo(mx - 26 * z, my - 200 * z); ctx.lineTo(mx, my - 150 * z); ctx.closePath(); ctx.fill();
    ctx.fillStyle = K.mix('#1a1630', '#ffc879', P.town); ctx.beginPath(); ctx.roundRect(mx - 34 * z, my - 120 * z, 16 * z, 26 * z, [8 * z, 8 * z, 0, 0]); ctx.fill();
    K.glow(ctx, mx - 26 * z, my - 108 * z, 70 * z, '#ffb45c', 0.6 * P.town);
    // dome + body
    ctx.fillStyle = mw; ctx.beginPath(); ctx.arc(mx + w * 0.5, my, w * 0.3, Math.PI, 0); ctx.fill();
    ctx.fillRect(mx, my, w, h);
    ctx.fillStyle = K.mix(mw, '#ffffff', 0.08); ctx.fillRect(mx - 4 * z, my - 6 * z, w + 8 * z, 10 * z);
    // lit arched windows and the open door (warm light spilling onto the road)
    for (const fx of [0.13, 0.3, 0.86]) {
      const wx = mx + w * fx - 13 * z, wy = my + h * 0.24, on = P.town * (0.9 + 0.1 * Math.sin(t * 1.7 + fx * 9));
      ctx.fillStyle = K.mix('#1a1630', '#ffd08a', on); ctx.beginPath(); ctx.roundRect(wx, wy, 26 * z, 44 * z, [13 * z, 13 * z, 1, 1]); ctx.fill();
      K.glow(ctx, wx + 13 * z, wy + 22 * z, 110 * z, '#ffb45c', 0.6 * on);
    }
    const dx = mx + w * 0.55 - 30 * z, dy = my + h - 92 * z, on = P.town;
    ctx.fillStyle = K.mix('#1a1630', '#ffe2a8', on); ctx.beginPath(); ctx.roundRect(dx, dy, 60 * z, 92 * z, [30 * z, 30 * z, 0, 0]); ctx.fill();
    K.glow(ctx, dx + 30 * z, dy + 50 * z, 260 * z, '#ffc06a', 0.55 * on);
    K.glow(ctx, dx + 30 * z, my + h + 20 * z, 420 * z, '#ffb45c', 0.35 * on, 'lighter', 0.3);
  }
}

// ------------------------------------------------------------------ the patches of the dark night
function darkness(ctx, cam, t, P) {
  const Xf = frontX(t), [fx, , z] = K.proj(cam, Xf, 0, 0.9);
  // the land and sky behind the front sink into night
  const g = ctx.createLinearGradient(fx - 420 * z, 0, fx + 900 * z, 0);
  g.addColorStop(0, 'rgba(5,6,22,0)'); g.addColorStop(0.4, 'rgba(5,6,22,0.4)'); g.addColorStop(1, 'rgba(5,6,22,0.72)');
  ctx.fillStyle = g; ctx.fillRect(Math.max(0, fx - 420 * z), 0, K.W, K.H);
  // the patches themselves: soft, rounded, slow
  for (const pc of PIECES) {
    const X = Xf + pc.off + pc.sp * t, [sx, , zz] = K.proj(cam, X, 0, 0.9);
    const r = (130 + 90 * pc.s) * zz;
    if (sx + r * 2 < -50 || sx - r * 2 > K.W + 50) continue;
    const sy = K.lerp(60, cam.hy + 40 * zz, pc.y) + Math.sin(t * 0.4 + pc.seed) * 10;
    const a = K.clamp((sx - fx + 160 * zz) / (300 * zz)) * 0.9;
    if (a <= 0.01) continue;
    blob(ctx, sx, sy, r, pc.seed, t, a, P);
  }
}
// one patch of night: a few soft dark puffs, slowly breathing (no hard edge, nothing that looks like a creature)
// one patch of night: a flat rounded dark mass with a soft edge (pre-painted), slowly drifting and breathing
const SPR = [];
function patchSprites() {
  for (let v = 0; v < 5; v++) {
    const [c, x] = K.mk(640, 300);
    x.filter = 'blur(9px)';
    x.fillStyle = '#ffffff';
    x.beginPath();
    for (let k = 0; k < 7; k++) {
      const u = k / 6, cx = 175 + u * 290 + K.rr(v * 10 + k, 101, -20, 20), rr = 62 * (0.7 + 0.5 * Math.sin(Math.PI * u)) * K.rr(v * 10 + k, 102, 0.85, 1.15);
      const cy = 175 - rr * 0.3 + K.rr(v * 10 + k, 103, -12, 12);
      x.moveTo(cx + rr * 1.25, cy); x.ellipse(cx, cy, rr * 1.25, rr * 0.8, 0, 0, K.TAU);
    }
    x.fill();
    x.filter = 'none';
    SPR.push(c);
  }
}
const TINTS = new Map();
function patchSprite(v, col) {
  const key = v + col;
  let c = TINTS.get(key);
  if (!c) { const [cc, x] = K.mk(640, 300); x.drawImage(SPR[v], 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, 640, 300); TINTS.set(key, (c = cc)); }
  return c;
}
function blob(ctx, x, y, r, seed, t, a, P) {
  const v = seed % SPR.length, w = r * 3.0, h = w * (300 / 640), br = 1 + 0.03 * Math.sin(t * 0.5 + seed);
  ctx.save(); ctx.globalAlpha = a;
  ctx.drawImage(patchSprite(v, '#080b26'), x - (w * br) / 2, y - (h * br) / 2, w * br, h * br);
  // a faint cool edge on top where the last light of the west still touches it
  ctx.globalAlpha = a * 0.25 * P.warm; ctx.drawImage(patchSprite(v, '#6a6aa8'), x - (w * br) / 2 - 3, y - (h * br) / 2 - 4, w * br, h * br * 0.6);
  ctx.globalAlpha = a; ctx.drawImage(patchSprite(v, '#080b26'), x - (w * br) / 2, y - (h * br) / 2 + 2, w * br, h * br);
  ctx.restore();
}

// ------------------------------------------------------------------ the road, the man
function roadLine(ctx, cam, t, P, X) {
  const ahead = [], behind = [], x0s = -40, x1s = K.W + 40, zp = cam.z;
  const Xl = (x0s - cam.cx) / zp + cam.x, Xr = (x1s - cam.cx) / zp + cam.x;
  const stop = Math.max(Xl, DOOR + 60);
  for (let x = X; x >= stop; x -= 14) ahead.push(K.proj(cam, x, G(x), 1).slice(0, 2));
  for (let x = X; x <= Xr; x += 14) behind.push(K.proj(cam, x, G(x), 1).slice(0, 2));
  K.glowLine(ctx, behind, { col: '#ffbe5c', width: 2.6 * Math.max(0.6, cam.z), glowA: 0.4 * P.lineA, coreA: 0.4 * P.lineA });
  if (ahead.length > 1) K.glowLine(ctx, ahead, { col: '#ffbe5c', width: 3.4 * Math.max(0.6, cam.z), glowA: P.lineA, coreA: 0.95 * P.lineA, t, pulse: { speed: 320, n: 3, r: 34 * cam.z + 10, a: 0.55 * P.lineA } });
}
function footprints(ctx, cam, t) {
  for (const w of WALKS) {
    const n = Math.floor((Math.min(t, w.b) - w.a) / w.period);
    for (let k = Math.max(0, n - 10); k <= n; k++) {
      const tk = w.a + k * w.period, age = t - tk;
      if (age < 0.25 || tk > w.b) continue;
      const Xf = manX(tk) - 0.31 * MH * 0.6 + (k % 2 ? 6 : -6), [sx, sy, z] = K.proj(cam, Xf, G(Xf) + 2 + (k % 2 ? 5 : -3), 1);
      const a = 0.5 * Math.max(0, 1 - age / 4);
      if (a <= 0.01) continue;
      ctx.fillStyle = K.rgba('#0a0814', a); ctx.beginPath(); ctx.ellipse(sx, sy, 13 * z, 3.2 * z, 0, 0, K.TAU); ctx.fill();
    }
  }
}
function drawMan(ctx, cam, t, P) {
  const X = manX(t), [mx, my, mz] = K.proj(cam, X, G(X), 1);
  const near = Math.exp(-(((X - DOOR) / 500) ** 2)) * P.town;
  const light = { flat: true, dir: -1, rim: K.mix('#f4b98c', '#ffc070', near), rimA: 0.8 + 0.2 * near, key: '#ffd9b0', keyA: 0.12 + 0.1 * near, amb: '#1a1c48', ambA: 0.18 + 0.2 * (1 - P.warm) - 0.1 * near };
  K.glow(ctx, mx, my - MH * mz * 0.45, MH * mz * 0.9, '#ffd8a0', 0.06 + 0.1 * near);
  K.figure(ctx, mx, my, MH * mz, -1, manPose(t), LOOK, light, { shadowA: 0.5 });
}
function foreground(ctx, cam, P) {
  const p = 1.45;
  for (const tf of TUFTS) {
    const [sx, sy, z] = K.proj(cam, tf.x, 560 + (Math.abs(tf.x) % 7) * 6, p);
    if (sx < -120 || sx > K.W + 120 || sy > K.H + 60) continue;
    ctx.fillStyle = P.fg; ctx.strokeStyle = P.fg;
    if (tf.rock) { ctx.beginPath(); ctx.ellipse(sx, sy, 50 * tf.s * z, 26 * tf.s * z, 0, Math.PI, 0); ctx.fill(); continue; }
    ctx.lineWidth = 4 * z; ctx.lineCap = 'round';
    for (let b = 0; b < 7; b++) {
      const a = -Math.PI / 2 + (b / 6 - 0.5) * 1.3, L = (60 + (b % 3) * 25) * tf.s * z;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(sx + Math.cos(a) * L * 0.4, sy + Math.sin(a) * L * 0.6, sx + Math.cos(a) * L, sy + Math.sin(a) * L); ctx.stroke();
    }
  }
}

function draw(ctx, t) {
  const P = K.palAt(t, SKY), cam = camAt(t), X = manX(t);
  sky(ctx, t, P, cam);
  landscape(ctx, cam, t, P);
  footprints(ctx, cam, t);
  roadLine(ctx, cam, t, P, X);
  darkness(ctx, cam, t, P);
  drawMan(ctx, cam, t, P);
  K.motes(ctx, t, { n: 26, y0: 900, y1: 1700, col: '#ffd9a0', a: 0.25 * P.town, r: [1, 2.6], rise: 8, seed: 31 });
  foreground(ctx, cam, P);
}

function labelAt(key, t) {
  const cam = camAt(t), X = manX(t), [mx, my, mz] = K.proj(cam, X, G(X), 1);
  if (key === 'hasten') return [mx, my - MH * mz - 60];
  if (key === 'night') { const [fx] = K.proj(cam, frontX(t), 0, 0.9); return [Math.min(K.W - 200, fx + 260 * cam.z), cam.hy - 120]; }
  return null;
}

// ------------------------------------------------------------------ time map (pipeline/vo_retime.py)
// The voice-over needs more time on some lines: the shots play slower between those caption starts.
// Pairs [new time, old time]; the shots keep their old times, the captions and sounds (scene json) use the new ones.
const __TW = [[0.000, 0.000], [1.050, 1.050], [7.904, 5.000], [29.904, 27.000]];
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
  endRegion: { top: 240, bottom: 1170 }, endBias: 0.2,
  scrim: 0.32, vignette: 0.5, grain: 0.05,
};
