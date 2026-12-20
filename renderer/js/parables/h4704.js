// h4704 «كن في الدنيا كأنك غريب أو عابر سبيل» : STYLE "journey" (flat-vector night, like reference r05).
// The picture comes from the hadith's own words: a lone traveller (faceless man, staff, small bundle) walks a glowing
// road; evening falls, he passes a town's lit windows without stopping (a stranger), walks on under the stars (a
// wayfarer), and the dawn rises on the road ahead (Ibn 'Umar: «إذا أمسيت فلا تنتظر الصباح، وإذا أصبحت فلا تنتظر المساء»).
// Text: none here. The core draws the title, the two verbatim labels (cut from the hadith by parable_prepare.py) over
// the traveller, the hadith pages, the source and the brand.
const MH = 400;                   // the man's height in world px (zoom 1)
let K, D, WALK, V, X0 = 400, TOWN = [], TOWN_X = 0, PALMS = [], TUFTS = [];

// time-lapse palettes: late dusk -> night -> pre-dawn -> sunrise (all colours keyed on t)
const SKY = [
  [0.0, { top: '#111b40', mid: '#34437c', low: '#7b6896', hor: '#d39884', far: '#4b4a78', mid2: '#2c2d55', near: '#221c35', road: '#4a3b58', fg: '#120e1e', lineA: 0.75, starA: 0.25, moonA: 0.85, warmR: 0.75, sunA: 0, town: 0.35 }],
  [4.5, { top: '#0a1230', mid: '#1a2b5c', low: '#2f3f74', hor: '#4c4f80', far: '#232c58', mid2: '#171f44', near: '#121530', road: '#2e2c4a', fg: '#0a0a16', lineA: 1.0, starA: 0.85, moonA: 1, warmR: 0.1, sunA: 0, town: 1 }],
  [8.5, { top: '#060c24', mid: '#0f1d46', low: '#1d2f63', hor: '#2d3e72', far: '#1a2350', mid2: '#11183a', near: '#0c1028', road: '#262742', fg: '#07070f', lineA: 1.0, starA: 1, moonA: 1, warmR: 0, sunA: 0, town: 1 }],
  [11.2, { top: '#0b1334', mid: '#20295c', low: '#4e4a84', hor: '#8f7098', far: '#2f2f62', mid2: '#1c1d45', near: '#141530', road: '#302c4c', fg: '#0b0a16', lineA: 0.95, starA: 0.7, moonA: 0.8, warmR: 0, sunA: 0, town: 0.8 }],
  [14.0, { top: '#1c2563', mid: '#5b5c9c', low: '#c8879a', hor: '#f2b08e', far: '#6b62a0', mid2: '#46406e', near: '#2a2140', road: '#5a4762', fg: '#140e1c', lineA: 0.7, starA: 0.15, moonA: 0.3, warmR: 0, sunA: 0.6, town: 0.3 }],
  [17.0, { top: '#28377b', mid: '#7a78b2', low: '#e8a69a', hor: '#fbd1a0', far: '#8577ae', mid2: '#5d4c7c', near: '#3a2a48', road: '#7a5c6a', fg: '#1a1222', lineA: 0.55, starA: 0, moonA: 0, warmR: 0, sunA: 1, town: 0.15 }],
  [27.0, { top: '#2c3c84', mid: '#8180b8', low: '#efb2a2', hor: '#fddcae', far: '#8c7fb3', mid2: '#64527f', near: '#3f2e4b', road: '#82626e', fg: '#1c1424', lineA: 0.5, starA: 0, moonA: 0, warmR: 0, sunA: 1, town: 0.1 }],
];
// the traveller's light: rim colour/side and the ambient tint follow the time of day
const LIGHT = [
  [0.0, { rim: '#f4b98c', rimA: 0.75, dir: 1, amb: '#1c2148', ambA: 0.22, key: '#ffd9b0', keyA: 0.12 }],
  [5.0, { rim: '#ffc070', rimA: 0.85, dir: -0.4, amb: '#141a40', ambA: 0.34, key: '#ffcf8a', keyA: 0.12 }],
  [9.2, { rim: '#a8b8ff', rimA: 0.6, dir: -1, amb: '#111845', ambA: 0.42, key: '#c8d4ff', keyA: 0.08 }],
  [12.5, { rim: '#ffc9a0', rimA: 0.75, dir: -1, amb: '#2a2350', ambA: 0.3, key: '#ffd9b0', keyA: 0.1 }],
  [16.5, { rim: '#ffd59e', rimA: 0.95, dir: -1, amb: '#3a2a52', ambA: 0.18, key: '#ffe2b8', keyA: 0.16 }],
];
const LOOK = { skin: '#c89a76', beard: '#3b2a20', robe: '#d8ccb2', robe2: '#5b4231', wrap: '#ece4d2', wrapStyle: 'ghutra', cloak: true, bundle: '#8c6b49', staff: '#6e4b2e', trousers: '#5b4a3a' };

// the ground under the road (world Y, Y = 0 at the horizon): gentle swells, then a long climb to a crest at the end
const CREST = -5650;
function G(X) {
  const climb = 400 * K.smooth(K.clamp((X - -2500) / (CREST - -2500)));
  const after = X < CREST ? 90 * K.smooth(K.clamp((CREST - X) / 900)) : 0;
  return 322 + 16 * Math.sin(X / 640) + 8 * Math.sin(X / 270 + 1) - climb + after;
}
const manX = (t) => X0 - V * t;

function setup(k, d) {
  K = k; D = d;
  WALK = K.sfx('steps') || { period: 0.575, offset: 0 };
  // one step every WALK.period seconds: speed = step length / period (stride 0.62 body heights = 2 steps)
  V = (0.31 * MH) / WALK.period;
  // the town is passed while the label «غريب» shows: its centre is level with the man at t = 6.9 s
  const p = 0.86, tC = 6.4;
  TOWN_X = 120 * p + p * (manX(tC) - 120);
  const n = 15;
  for (let i = 0; i < n; i++) {
    const w = K.rr(i, 1, 120, 230), h = K.rr(i, 2, 110, 230) * (i % 4 === 2 ? 1.35 : 1);
    TOWN.push({ x: TOWN_X - 560 + i * 126 + K.rr(i, 3, -20, 20), w, h, y: K.rr(i, 4, -8, 22), win: 1 + Math.floor(K.rnd(i, 5) * 3), side: K.rr(i, 6, 22, 40) });
  }
  TOWN.sort((a, b) => a.y - b.y);
  for (let i = 0; i < 5; i++) PALMS.push({ x: TOWN_X - 520 + i * 400 + K.rr(i, 9, -60, 60), h: K.rr(i, 10, 240, 330), lean: K.rr(i, 11, -0.15, 0.15) });
  for (let i = 0; i < 90; i++) TUFTS.push({ x: i * 150 + K.rr(i, 20, -40, 40), s: K.rr(i, 21, 0.6, 1.4), rock: K.rnd(i, 22) < 0.3 });
}

function camAt(t) {
  const cam = K.makeCam();
  cam.z = K.keys(t, [[0, 0.76], [1.0, 0.76], [4.2, 0.98], [9, 1.04], [12.6, 1.0], [16.2, 0.5], [27, 0.46]]);
  const off = K.keys(t, [[12.6, 120], [16.2, 420]]);
  cam.x = manX(t) - off;
  cam.y = K.keys(t, [[0, 0], [1, 0]]) + (G(manX(t)) - 322);
  cam.hy = K.keys(t, [[0, 1170], [4.2, 1160], [12.6, 1160], [16.2, 1300], [27, 1320]]);
  return cam;
}

function sky(ctx, t, P) {
  const g = ctx.createLinearGradient(0, 0, 0, 1500);
  g.addColorStop(0, P.top); g.addColorStop(0.45, P.mid); g.addColorStop(0.8, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, K.W, K.H);
  // the last warm light of the evening behind him (right), the dawn ahead (left)
  K.glow(ctx, 1080, 1250, 900, '#f0a070', 0.45 * P.warmR, 'lighter', 0.45);
  K.stars(ctx, t, { n: 190, y0: 30, y1: 1250, a: P.starA, seed: 11, ox: -t * 3 });
  // a shooting star once, in the middle of the night
  const sp = K.prog(t, 9.9, 10.7);
  if (sp > 0 && sp < 1) {
    const x = K.lerp(880, 520, sp), y = K.lerp(260, 430, sp), a = Math.sin(Math.PI * sp);
    const lg = ctx.createLinearGradient(x, y, x + 150, y - 70);
    lg.addColorStop(0, `rgba(255,248,230,${0.9 * a})`); lg.addColorStop(1, 'rgba(255,248,230,0)');
    ctx.strokeStyle = lg; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 150, y - 70); ctx.stroke();
  }
  K.moon(ctx, 230 - t * 2, 470 + t * 4, 34, P.moonA * K.prog(t, 3.8, 5.2), { phase: 0.5, side: -1, darkCol: K.mix(P.top, P.mid, 0.5) });
}

// a far town on the horizon (tiny lights), the near town he walks past (lit windows), palms
function farLights(ctx, cam, t, P) {
  const p = 0.1;
  for (let i = 0; i < 26; i++) {
    const X = -900 + i * 46 + K.rr(i, 31, -15, 15), Y = -4 + K.rr(i, 32, -6, 3);
    const [sx, sy] = K.proj(cam, X, Y, p);
    if (sx < -20 || sx > K.W + 20) continue;
    const a = P.starA * (0.6 + 0.4 * Math.sin(t * 2 + i));
    K.glow(ctx, sx, sy, 9, '#ffcc7a', a * 0.8);
  }
}
function town(ctx, cam, t, P) {
  const p = 0.86, base = 292;
  const lit = K.mix('#3c3a62', '#d8b48e', P.warmR * 0.5 + P.sunA * 0.25), shadeC = K.mix('#24223f', '#8a6d78', P.sunA * 0.4);
  // warm glow over the town at night
  const [gx, gy, gz] = K.proj(cam, TOWN_X, base - 120, p);
  K.glow(ctx, gx, gy, 760 * gz, '#ffae5c', 0.22 * P.town, 'lighter', 0.55);
  for (const pm of PALMS) palm(ctx, cam, pm, p, base, P);
  for (const h of TOWN) {
    const [x0, y0, z] = K.proj(cam, h.x, base + h.y - h.h, p);
    const w = h.w * z, hh = h.h * z, sd = h.side * z;
    if (x0 > K.W + 50 || x0 + w + sd < -50) continue;
    // side face (darker) + front face + parapet
    ctx.fillStyle = shadeC; ctx.beginPath(); ctx.moveTo(x0 + w, y0); ctx.lineTo(x0 + w + sd, y0 - sd * 0.4); ctx.lineTo(x0 + w + sd, y0 + hh - sd * 0.4); ctx.lineTo(x0 + w, y0 + hh); ctx.closePath(); ctx.fill();
    ctx.fillStyle = K.mix(lit, '#000000', 0.25); ctx.fillRect(x0, y0, w, hh);
    ctx.fillStyle = K.mix(lit, '#000000', 0.1); ctx.fillRect(x0 - 3 * z, y0 - 9 * z, w + 6 * z, 10 * z);
    // windows: arched, warm at night
    for (let k = 0; k < h.win; k++) {
      const wx = x0 + w * ((k + 0.5) / h.win) - 9 * z, wy = y0 + hh * 0.3, ww = 18 * z, wh = 28 * z;
      const on = P.town * (0.75 + 0.25 * Math.sin(t * 1.3 + h.x * 0.01 + k));
      ctx.fillStyle = K.mix('#1a1630', '#ffc879', on);
      ctx.beginPath(); ctx.roundRect(wx, wy, ww, wh, [ww / 2, ww / 2, 1, 1]); ctx.fill();
      K.glow(ctx, wx + ww / 2, wy + wh / 2, 55 * z, '#ffb45c', 0.55 * on);
    }
    // a door
    ctx.fillStyle = K.mix('#0d0b18', '#3a2614', P.town * 0.6);
    ctx.beginPath(); ctx.roundRect(x0 + w * 0.62, y0 + hh - 44 * z, 22 * z, 44 * z, [11 * z, 11 * z, 0, 0]); ctx.fill();
  }
}
function palm(ctx, cam, pm, p, base, P) {
  const [bx, by, z] = K.proj(cam, pm.x, base + 20, p);
  if (bx < -200 || bx > K.W + 200) return;
  const h = pm.h * z, tx = bx + pm.lean * h, ty = by - h;
  ctx.strokeStyle = K.mix('#15122a', '#4a3a4a', P.sunA * 0.5); ctx.lineCap = 'round';
  ctx.lineWidth = 9 * z; ctx.beginPath(); ctx.moveTo(bx, by); ctx.quadraticCurveTo(bx + pm.lean * h * 0.2, by - h * 0.6, tx, ty); ctx.stroke();
  ctx.fillStyle = ctx.strokeStyle;
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI / 2 + (i / 8 - 0.5) * 3.4, L = (70 + (i % 3) * 14) * z;
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.55 + L * 0.35;
    ctx.beginPath(); ctx.moveTo(tx, ty); ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.6, ty + Math.sin(a) * L * 0.6 - 10 * z, ex, ey);
    ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.55, ty + Math.sin(a) * L * 0.5 + 4 * z, tx, ty); ctx.fill();
  }
}

function draw(ctx, t) {
  const P = K.palAt(t, SKY), L = K.palAt(t, LIGHT), cam = camAt(t), X = manX(t);
  sky(ctx, t, P);
  // far mountains, far town lights, mid hills
  K.profile(ctx, cam, 0.1, (x) => -10 - 120 * K.fbm1(x / 900, 3, 3) - 40 * K.fbm1(x / 260, 4, 2), [[0, P.far], [0.12, K.mix(P.far, P.mid2, 0.6)]], { step: 10 });
  farLights(ctx, cam, t, P);
  // the sun rises behind the crest of the road ahead
  const [cx, cy] = K.proj(cam, CREST + 40, G(CREST) - 20, 1);
  const rise = K.ease.outCubic(K.prog(t, 13.2, 19));
  if (P.sunA > 0.01) {
    K.rays(ctx, cx, cy - 60 * rise, 1300, '#ffd9a6', 0.06 * P.sunA, t, { n: 11, spread: 1.9, dir: -Math.PI / 2 - 0.1, width: 0.05 });
    K.sun(ctx, cx, cy + 70 - 150 * rise, 42, P.sunA * 0.9);
  }
  K.profile(ctx, cam, 0.32, (x) => 150 - 60 * K.fbm1(x / 520, 7, 3), [[0, P.mid2], [0.25, K.mix(P.mid2, P.near, 0.6)]], { step: 10 });
  K.haze(ctx, cam.hy + 150 * cam.z, 90, P.hor, 0.18);
  town(ctx, cam, t, P);
  // the near ground (character plane) with strata, the road and its glowing line
  K.profile(ctx, cam, 1, (x) => G(x) - 14, P.road, { step: 6, rim: K.mix(P.road, '#ffe0b0', 0.35), rimW: 3, rimA: 0.55 });
  K.profile(ctx, cam, 1, (x) => G(x) + 18, [[0, K.mix(P.near, P.road, 0.35)], [0.06, P.near], [1, K.mix(P.near, '#000000', 0.45)]], { step: 6 });
  for (const [dy, a] of [[95, 0.18], [230, 0.16], [420, 0.14]]) K.profile(ctx, cam, 1, (x) => G(x) + dy + 25 * K.fbm1(x / 400, 40 + dy, 3), K.mix(P.near, '#000000', a), { step: 12, rim: K.mix(P.near, P.road, 0.5), rimW: 2, rimA: 0.35 });
  stones(ctx, cam, P);
  footprints(ctx, cam, t, P);
  roadLine(ctx, cam, t, P, X);
  // the traveller
  const [mx, my, mz] = K.proj(cam, X, G(X), 1);
  const dist = (V * t) / MH;
  const pose = K.walkPose(dist, { stride: 0.62, staff: true, lean: 0.06 });
  // warm light from the town windows while he passes them
  const near = Math.exp(-(((mx - K.proj(cam, TOWN_X, 0, 0.86)[0]) / 520) ** 2)) * P.town;
  const light = { ...L, flat: true, rim: K.mix(L.rim, '#ffc070', near * 0.7), rimA: Math.min(1, L.rimA + near * 0.25) };
  K.glow(ctx, mx, my - MH * mz * 0.45, MH * mz * 0.9, '#ffd8a0', 0.06 + 0.06 * P.sunA);
  K.figure(ctx, mx, my, MH * mz, -1, pose, LOOK, light, { shadowA: 0.5 });
  // dust in the warm morning light
  K.motes(ctx, t, { n: 46, y0: 700, y1: 1700, col: '#ffe2b8', a: 0.5 * P.sunA, r: [1.2, 3.2], rise: 10, seed: 51 });
  // foreground grass and stones (fast parallax)
  foreground(ctx, cam, P);
}

// glowing line along the road: bright ahead of the traveller (the road he is going to), dimmer behind him
function roadLine(ctx, cam, t, P, X) {
  const ahead = [], behind = [];
  const zp = cam.z, x0s = -40, x1s = K.W + 40;
  const Xa = Math.min(X, (x1s - cam.cx) / zp + cam.x), Xb = Math.max(CREST, (x0s - cam.cx) / zp + cam.x);
  for (let x = X; x >= Xb; x -= 14) ahead.push(K.proj(cam, x, G(x), 1).slice(0, 2));
  ahead.push(K.proj(cam, Xb, G(Xb), 1).slice(0, 2));
  for (let x = X; x <= Math.max(X, (x1s - cam.cx) / zp + cam.x); x += 14) behind.push(K.proj(cam, x, G(x), 1).slice(0, 2));
  K.glowLine(ctx, behind, { col: '#ffbe5c', width: 2.6 * Math.max(0.6, cam.z), glowA: 0.45 * P.lineA, coreA: 0.45 * P.lineA });
  K.glowLine(ctx, ahead, { col: '#ffbe5c', width: 3.4 * Math.max(0.6, cam.z), glowA: P.lineA, coreA: 0.95 * P.lineA, t, pulse: { speed: 260, n: 3, r: 34 * cam.z + 10, a: 0.55 * P.lineA } });
}
// footprints left on the road (fade over a few seconds)
function footprints(ctx, cam, t, P) {
  const per = WALK.period, n = Math.floor(t / per);
  for (let k = Math.max(0, n - 10); k <= n; k++) {
    const tk = WALK.offset + k * per, age = t - tk;
    if (age < 0.25) continue;
    // the planted foot is ahead of the hip by half a step at heel strike
    const Xf = manX(tk) - 0.31 * MH * 0.6 + (k % 2 ? 6 : -6);
    const [sx, sy, z] = K.proj(cam, Xf, G(Xf) + 2 + (k % 2 ? 5 : -3), 1);
    const a = 0.5 * Math.max(0, 1 - age / 5);
    if (a <= 0.01) continue;
    ctx.fillStyle = K.rgba('#0a0814', a); ctx.beginPath(); ctx.ellipse(sx, sy, 13 * z, 3.2 * z, 0, 0, K.TAU); ctx.fill();
  }
}
// small stones on the road and its edge
function stones(ctx, cam, P) {
  const zp = cam.z, Xl = (-40 - cam.cx) / zp + cam.x, Xr = (K.W + 40 - cam.cx) / zp + cam.x;
  for (let i = Math.floor(Xl / 60); i <= Math.ceil(Xr / 60); i++) {
    if (K.rnd(i, 61) < 0.55) continue;
    const X = i * 60 + K.rr(i, 62, 0, 50), dy = K.rr(i, 63, -10, 16), r = K.rr(i, 64, 2.5, 7);
    const [sx, sy, z] = K.proj(cam, X, G(X) + dy, 1);
    ctx.fillStyle = K.mix(P.road, '#000000', 0.35); ctx.beginPath(); ctx.ellipse(sx, sy, r * 1.5 * z, r * 0.8 * z, 0, 0, K.TAU); ctx.fill();
    ctx.fillStyle = K.mix(P.road, '#ffe6c0', 0.2); ctx.beginPath(); ctx.ellipse(sx - r * 0.3 * z, sy - r * 0.3 * z, r * 0.8 * z, r * 0.35 * z, 0, 0, K.TAU); ctx.fill();
  }
}
function foreground(ctx, cam, P) {
  const p = 1.45;
  for (const tf of TUFTS) {
    const [sx, sy, z] = K.proj(cam, tf.x - 2000, 520 + (tf.x % 7) * 6, p);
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

function labelAt(key, t) {
  const cam = camAt(t), X = manX(t), [mx, my, mz] = K.proj(cam, X, G(X), 1);
  return [mx, my - MH * mz - 46];
}

// ------------------------------------------------------------------ time map (pipeline/vo_retime.py)
// The voice-over needs more time on some lines: the shots play slower between those caption starts.
// Pairs [new time, old time]; the shots keep their old times, the captions and sounds (scene json) use the new ones.
const __TW = [[0.000, 0.000], [1.050, 1.050], [12.362, 5.200], [34.162, 27.000]];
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
