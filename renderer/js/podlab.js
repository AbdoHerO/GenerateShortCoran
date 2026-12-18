// Podcast reels, animation-style lab (docs/podcast_reels/ANIMATION_STYLES.md).
// One short story played by two faceless puppets, drawn in five looks: parchment, flat, night, painterly, doodle.
// renderAt(t) is a pure function of t (no clock, no Math.random).
// Story (excerpt of clip c28 «أنت تختار من يبقى»): an old acquaintance gets in touch. You answer him coldly and the
// bond fades (he turns and walks away, the plant between you wilts); you answer warmly and it comes back to life (he
// walks back, you shake hands, the plant flowers). The decision is yours.
// Text: the only words drawn are the transcript words in render_data.words (captions). No other sentence is typed.
import { TAU, clamp, lerp, prog, ease, hash, rgba, mixHex, env } from './util.js';
import { drawPuppet, actorAt, nearHand, POSE, idlePose, blendPose, keyed, roundRect } from './puppet.js';

const W = 1080, H = 1920;
let D, cv, ctx, S, TEX = {};
const R = (window.R = { ready: false, fontsOk: {}, warnings: [], init, renderAt, get duration() { return D?.duration; } });

// ---------------------------------------------------------------- story timeline (seconds in the excerpt)
const COLD = [[0, 0], [7.2, 0], [8.0, 1], [10.8, 1], [11.5, 0]];
const WARM = [[0, 0], [11.3, 0], [12.4, 1], [30, 1]];
const PLANT = [[0, 0.72], [8.6, 0.72], [10.4, 0.06], [13.8, 0.06], [16.6, 1]];
const CAM = { z: [[0, 1.14], [2.4, 1.0], [7.6, 1.0], [8.6, 1.07], [10.6, 1.07], [11.6, 1.0], [17.4, 1.0], [19.2, 0.94]],
  fx: [[0, 700], [2.4, 540], [7.6, 540], [8.6, 620], [10.6, 560], [11.6, 540], [30, 540]] };
const A_X = 790, SHAKE_A = 690, B0 = 260, B_BACK = 40;
function tracks(s) {
  const sp = POSE.shake, base = { ...idlePose(0), ...sp };
  const reach = nearHand(base).x * s;
  const shakeB = SHAKE_A - 2 * reach + 6;
  return {
    A: { seed: 0, x: [[0, 1010], [1.8, A_X], [14.4, A_X], [15.3, SHAKE_A]], dir: [[0, -1]],
      gest: [[1.5, 3.3, 'phone'], [3.3, 5.3, 'think'], [5.4, 7.3, 'chest'], [7.5, 10.3, 'phone'], [12.0, 13.7, 'wave_big'], [13.8, 15.2, 'open'], [15.35, 17.7, 'shake']],
      prop: [[1.2, 3.35, 'phone'], [7.4, 10.35, 'phone']] },
    B: { seed: 2.1, x: [[0, B0], [9.9, B0], [11.3, -60], [11.55, B_BACK], [13.35, B_BACK], [15.3, shakeB]], dir: [[0, 1], [9.55, -1], [11.55, -1], [13.0, 1]],
      alpha: [[0, 0], [1.9, 0], [2.8, 1], [9.95, 1], [11.25, 0], [11.6, 0], [12.3, 1]],
      gest: [[8.9, 11.2, 'sad'], [14.5, 15.25, 'open'], [15.35, 17.7, 'shake']] },
  };
}
// UI moments
const NOTIFY = [1.0, 3.2], CHOICE = [3.6, 5.3], REPLY_COLD = [8.3, 10.4], REPLY_WARM = [12.2, 14.2], REWIND = [10.85, 11.75];
const KEYWORDS = ['تقرر', 'ببرد', 'بتفاعل', 'العلاقة', 'القرار', 'قرارك'];

// ---------------------------------------------------------------- styles
const AR_UI = '"Tajawal"', AR_BIG = '"Lalezar"', AR_BOOK = '"Scheherazade New"', AR_RUQ = '"Aref Ruqaa"';
const STYLES = {
  parchment: {
    gy: 1430, s: 2.0,
    A: { robe: '#f4eee2', robeShade: '#d9cfbd', limb: '#e9e0cf', limbShade: '#cfc4b0', hand: '#6e4b33', head: '#6e4b33', ghutra: '#fbf8f1', agal: '#2b2422', shoe: '#5d4433', line: '#3a2d27', lw: 3, shadow: 'rgba(80,50,30,0.18)', phone: '#3a2d27', screen: '#f6d58a' },
    B: { robe: '#8fa287', robeShade: '#728468', limb: '#e9e0cf', limbShade: '#cfc4b0', hand: '#7a5338', head: '#7a5338', ghutra: '#efe6d4', agal: '#2b2422', shoe: '#5d4433', line: '#3a2d27', lw: 3, shadow: 'rgba(80,50,30,0.18)' },
    ui: { bubble: '#fffaf0', bubbleLine: '#7a2b2b', ink: '#2a211d', hi: '#f2c24b', cold: '#7fa3c4', warm: '#e0913c', plant: '#6f8f4e', flower: '#c8553d' },
  },
  flat: {
    gy: 1440, s: 2.05,
    A: { robe: '#2f7f86', robeShade: '#25666c', robeShade2: 'rgba(0,0,0,0.12)', limb: '#3a3a44', limbShade: '#2b2b33', hand: '#8a5a3c', head: '#8a5a3c', cap: '#f3efe6', sash: '#e0893a', shoe: '#3b2c28', shadow: 'rgba(90,40,10,0.22)', phone: '#22313a', screen: '#ffd27a' },
    B: { robe: '#c4672f', robeShade: '#a3542a', robeShade2: 'rgba(0,0,0,0.12)', limb: '#3a3a44', limbShade: '#2b2b33', hand: '#7b4f35', head: '#7b4f35', cap: '#f3efe6', sash: '#2f7f86', shoe: '#3b2c28', shadow: 'rgba(90,40,10,0.22)' },
    ui: { bubble: '#ffffff', bubbleLine: '#1f5a45', ink: '#1f5a45', hi: '#e0893a', cold: '#5f9fc4', warm: '#f0a23a', plant: '#3f8a4f', flower: '#e0563d' },
  },
  night: {
    gy: 1440, s: 2.0,
    A: { robe: '#0d1322', robeShade: '#0a0f1b', limb: '#0d1322', limbShade: '#0a0f1b', hand: '#0d1322', head: '#0d1322', ghutra: '#111a2c', shoe: '#070a12', shadow: 'rgba(0,0,0,0.35)', phone: '#05070c', screen: '#bfe3ff' },
    B: { robe: '#0d1322', robeShade: '#0a0f1b', limb: '#0d1322', limbShade: '#0a0f1b', hand: '#0d1322', head: '#0d1322', ghutra: '#111a2c', shoe: '#070a12', shadow: 'rgba(0,0,0,0.35)' },
    ui: { bubble: 'rgba(14,22,40,0.72)', bubbleLine: '#d9b56a', ink: '#f3ead6', hi: '#e8c17a', cold: '#9cc4ff', warm: '#ffc26b', plant: '#5c7d6a', flower: '#ffb36b' },
  },
  painterly: {
    gy: 1330, s: 1.7,
    A: { robe: '#e8c45e', robeShade: '#c9a548', limb: '#6a5446', limbShade: '#56443a', hand: '#b98361', head: '#b98361', ghutra: '#f3ecdf', agal: '#3a3030', shoe: '#4b3a30', shadow: 'rgba(30,20,10,0.22)', phone: '#2c2c33', screen: '#fff0b8' },
    B: { robe: '#e6e1d6', robeShade: '#c9c3b6', limb: '#38507a', limbShade: '#2d4266', hand: '#a87656', head: '#a87656', ghutra: '#c0463a', agal: '#2a2424', shoe: '#4b3a30', shadow: 'rgba(30,20,10,0.22)' },
    ui: { bubble: 'rgba(255,250,240,0.9)', bubbleLine: 'rgba(0,0,0,0)', ink: '#fffaf0', hi: '#ffd98a', cold: '#a9c7e8', warm: '#ffc070', plant: '#6f9a55', flower: '#f07a5a' },
  },
  doodle: {
    gy: 1400, s: 2.0,
    A: { robe: '#ffffff', robeShade: '#e9e9e9', limb: '#ffffff', limbShade: '#e6e6e6', hand: '#ffffff', head: '#ffffff', cap: '#ffffff', shoe: '#ffffff', line: '#1b1b1b', lw: 4.2, phone: '#1b1b1b', screen: '#ffe066' },
    B: { robe: '#fff3c4', robeShade: '#f1e2a8', limb: '#ffffff', limbShade: '#e6e6e6', hand: '#ffffff', head: '#ffffff', cap: '#fff3c4', shoe: '#ffffff', line: '#1b1b1b', lw: 4.2 },
    ui: { bubble: '#ffffff', bubbleLine: '#1b1b1b', ink: '#1b1b1b', hi: '#ffd43b', cold: '#74c0fc', warm: '#ffa94d', plant: '#51cf66', flower: '#ff6b6b' },
  },
};

// ---------------------------------------------------------------- init
async function init(data) {
  D = data;
  if (D.kind !== 'podlab') throw new Error('podlab.html renders render_data of kind "podlab" only');
  S = STYLES[D.style];
  if (!S) throw new Error('unknown style ' + D.style);
  cv = document.getElementById('c'); ctx = cv.getContext('2d');
  const probe = D.words.map((w) => w.w).join(' ') || 'x';
  const specs = [[`700 60px ${AR_UI}`, probe], [`800 60px ${AR_UI}`, probe], [`60px ${AR_BIG}`, probe], [`60px ${AR_BOOK}`, probe], [`700 60px ${AR_RUQ}`, probe]];
  await Promise.all(specs.map(([f, s]) => document.fonts.load(f, s)));
  for (const [f] of specs) R.fontsOk[f] = document.fonts.check(f);
  if (D.style === 'doodle') S.A.jitter = S.B.jitter = boil;
  S.T = tracks(S.s);
  S.phrases = phrases(D.words.filter((w) => w.s >= 0.4));
  buildTextures();
  R.ready = true;
}

// hand-drawn line boil: every point moves a little, re-drawn 8 times a second
function boil(x, y, i, t) {
  const f = Math.floor(t * 8);
  return [x + (hash(i * 7919 + f * 31) - 0.5) * 2.6, y + (hash(i * 104729 + f * 17 + 5) - 0.5) * 2.6];
}

// caption phrases: break on a pause or after 3 words
function phrases(ws) {
  const out = [];
  let cur = [];
  for (let i = 0; i < ws.length; i++) {
    const w = ws[i];
    if (cur.length && (cur.length >= 3 || w.s - cur[cur.length - 1].e > 0.32)) { out.push(cur); cur = []; }
    cur.push(w);
  }
  if (cur.length) out.push(cur);
  return out.map((p, i) => ({ words: p, t0: p[0].s - 0.12, t1: i + 1 < out.length ? out[i + 1][0].s - 0.12 : D.duration + 1 }));
}

// ---------------------------------------------------------------- frame
function renderAt(t) {
  t = clamp(t, 0, D.duration);
  const cold = keyed(COLD, t), warm = keyed(WARM, t);
  const st = { t, cold, warm, plant: keyed(PLANT, t) };
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, W, H);
  BG[D.style](t, st);
  // world layer under the camera
  const z = keyed(CAM.z, t, ease.inOutSine), fx = keyed(CAM.fx, t, ease.inOutSine), fy = S.gy - 150 * S.s;
  ctx.save();
  ctx.translate(540, fy); ctx.scale(z, z); ctx.translate(-fx, -fy);
  MID[D.style]?.(t, st);
  drawPlant(510, S.gy, st);
  const a = actorAt(S.T.A, t), b = actorAt(S.T.B, t);
  if (D.style === 'night') a.screenGlow = 0.6 + 0.4 * Math.sin(t * 3) ** 2;
  for (const [who, p] of [['B', b], ['A', a]]) {
    if ((p.alpha ?? 1) <= 0.01) continue;
    drawActor({ ...p, y: S.gy, s: S.s }, gradeSkin(S[who], st), t, RIM[who]);
  }
  drawUiBubbles(t, a, st);
  ctx.restore();
  FX[D.style]?.(t, st);
  drawRewind(t);
  CAPTION[D.style](t);
  FRAME[D.style]?.(t);
  ctx.restore();
}

// night style: the puppet is drawn on its own layer so the rim light touches only the figure
const RIM = { A: { col: 'rgba(255,196,120,0.9)', side: 1 }, B: { col: 'rgba(150,190,255,0.75)', side: -1 } };
let LAYER = null;
function drawActor(p, skin, t, rim) {
  if (D.style !== 'night') { drawPuppet(ctx, p, skin, t); return; }
  LAYER ??= new OffscreenCanvas(W, H);
  const L = LAYER.getContext('2d');
  L.setTransform(1, 0, 0, 1, 0, 0); L.clearRect(0, 0, W, H);
  L.setTransform(ctx.getTransform());
  drawPuppet(L, { ...p, alpha: 1 }, skin, t);
  // the lantern is on the right of the frame: light the edge that faces it (side +1 = right in screen space)
  L.globalCompositeOperation = 'source-atop';
  const s = p.s, x0 = p.x + rim.side * 46 * s, x1 = p.x + rim.side * 4 * s;
  const g = L.createLinearGradient(x0, 0, x1, 0);
  g.addColorStop(0, rim.col); g.addColorStop(1, 'rgba(0,0,0,0)');
  L.fillStyle = g; L.fillRect(p.x - 120 * s, p.y - 340 * s, 240 * s, 360 * s);
  L.globalCompositeOperation = 'source-over';
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = p.alpha ?? 1; ctx.drawImage(LAYER, 0, 0); ctx.restore();
}

// colour grade on the puppets: cold = desaturated blue, warm = golden
function gradeSkin(sk, st) {
  if (D.style === 'night' || D.style === 'doodle') return sk;
  const o = { ...sk };
  for (const k of ['robe', 'robeShade', 'limb', 'limbShade', 'ghutra', 'hijab']) {
    if (typeof o[k] === 'string' && o[k][0] === '#') o[k] = mixHex(mixHex(o[k], '#8fa3b8', st.cold * 0.35), '#ffcf8a', st.warm * 0.08);
  }
  return o;
}

// ---------------------------------------------------------------- shared props
function drawPlant(x, gy, st) {
  const h = st.plant, U = S.ui, t = st.t;
  const sway = Math.sin(t * 1.6) * 0.04 * h;
  const dead = 1 - h;
  const stemCol = mixHex(U.plant, '#8a7350', dead);
  ctx.save();
  ctx.translate(x, gy); ctx.scale(S.s / 1.3, S.s / 1.3);
  // pot
  ctx.fillStyle = D.style === 'night' ? '#0d1322' : D.style === 'doodle' ? '#ffffff' : '#a8643d';
  ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(30, 0); ctx.lineTo(38, -46); ctx.lineTo(-38, -46); ctx.closePath(); ctx.fill();
  if (D.style === 'doodle' || D.style === 'parchment') { ctx.strokeStyle = D.style === 'doodle' ? '#1b1b1b' : '#3a2d27'; ctx.lineWidth = 3.5; ctx.stroke(); }
  // stem: tall when alive, bent when dead
  const L = 60 + 110 * h, bend = 1.25 * dead + sway;
  ctx.strokeStyle = stemCol; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -46);
  const tipX = Math.sin(bend) * L, tipY = -46 - Math.cos(bend) * L;
  ctx.quadraticCurveTo(0, -46 - L * 0.6, tipX, tipY); ctx.stroke();
  // leaves droop as it dies
  for (let i = 0; i < 4; i++) {
    const u = 0.3 + i * 0.17, lx = lerp(0, tipX, u * u), ly = lerp(-46, tipY, u);
    const side = i % 2 ? 1 : -1, ang = side * (0.9 - 0.3 * h) + dead * 1.3 * side + sway;
    ctx.save(); ctx.translate(lx, ly); ctx.rotate(ang);
    ctx.fillStyle = mixHex(U.plant, '#9b8355', dead);
    ctx.beginPath(); ctx.ellipse(side * 16, 0, 18 * (0.5 + 0.5 * h), 7, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
  // flower opens only when fully alive
  const fl = prog(h, 0.82, 1);
  if (fl > 0) {
    ctx.save(); ctx.translate(tipX, tipY);
    for (let i = 0; i < 6; i++) {
      ctx.rotate(TAU / 6);
      ctx.fillStyle = U.flower;
      ctx.beginPath(); ctx.ellipse(0, -13 * fl, 7 * fl, 12 * fl, 0, 0, TAU); ctx.fill();
    }
    ctx.fillStyle = '#ffd34d'; ctx.beginPath(); ctx.arc(0, 0, 7 * fl, 0, TAU); ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

function bubble(x, y, w, h, a, fill, line, tailDir = 1) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = fill; roundRect(ctx, x - w / 2, y - h, w, h, h / 2.4); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x + tailDir * 10, y - 2); ctx.lineTo(x + tailDir * 26, y + 18); ctx.lineTo(x + tailDir * 30, y - 2); ctx.closePath(); ctx.fill();
  if (line && line !== 'rgba(0,0,0,0)') { ctx.strokeStyle = line; ctx.lineWidth = 3; roundRect(ctx, x - w / 2, y - h, w, h, h / 2.4); ctx.stroke(); }
  ctx.restore();
}
function dots(x, y, n, col, t, r = 6) {
  for (let i = 0; i < n; i++) {
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(x + (i - (n - 1) / 2) * r * 3, y - Math.max(0, Math.sin(t * 6 - i * 0.9)) * 5, r, 0, TAU); ctx.fill();
  }
}
function snowflake(x, y, r, col, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.strokeStyle = col; ctx.lineWidth = r * 0.18; ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) { ctx.rotate(TAU / 6); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -r); ctx.moveTo(0, -r * 0.55); ctx.lineTo(r * 0.25, -r * 0.8); ctx.moveTo(0, -r * 0.55); ctx.lineTo(-r * 0.25, -r * 0.8); ctx.stroke(); }
  ctx.restore();
}
function sun(x, y, r, col, t) {
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineWidth = r * 0.16; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(0, 0, r * 0.5, 0, TAU); ctx.fill();
  ctx.rotate(t * 0.8);
  for (let i = 0; i < 8; i++) { ctx.rotate(TAU / 8); ctx.beginPath(); ctx.moveTo(0, -r * 0.7); ctx.lineTo(0, -r); ctx.stroke(); }
  ctx.restore();
}
function heart(x, y, r, col) {
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(0, r * 0.35); ctx.bezierCurveTo(r, -r * 0.3, r * 0.5, -r, 0, -r * 0.45); ctx.bezierCurveTo(-r * 0.5, -r, -r, -r * 0.3, 0, r * 0.35); ctx.fill(); ctx.restore();
}

function drawUiBubbles(t, a, st) {
  const U = S.ui, s = S.s, hy = S.gy - 318 * s;
  const ax = a.x - 10;
  // UI bubbles are drawn at 1.5x of their base size, around the head of A
  ctx.save(); ctx.translate(ax, hy); ctx.scale(1.5, 1.5); ctx.translate(-ax, -hy);
  // incoming message
  const n = env(t, NOTIFY[0], NOTIFY[1], 0.25, 0.3, ease.outBack);
  if (n > 0) {
    const y = hy - 20 + (1 - n) * 30;
    bubble(ax - 30, y, 150 * n, 84 * n, n, U.bubble, U.bubbleLine, 1);
    dots(ax - 30, y - 42 * n, 3, U.bubbleLine === 'rgba(0,0,0,0)' ? '#7d6b5a' : U.bubbleLine, t, 7 * n);
    // buzz lines by the phone
    const bz = Math.sin(t * 40) > 0 ? 1 : 0;
    ctx.strokeStyle = U.hi; ctx.lineWidth = 4;
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(ax - 30 + sd * 8, S.gy - 190 * s, 18 + bz * 4, sd > 0 ? -0.6 : Math.PI - 0.6, sd > 0 ? 0.6 : Math.PI + 0.6); ctx.stroke(); }
  }
  // the choice: cold or warm
  const c = env(t, CHOICE[0], CHOICE[1], 0.3, 0.3, ease.outBack);
  if (c > 0) {
    const y = hy - 50, bob = Math.sin(t * 3) * 8;
    ctx.save(); ctx.globalAlpha *= c;
    ctx.fillStyle = U.bubble; ctx.beginPath(); ctx.arc(ax - 120, y + bob, 52 * c, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(ax + 60, y - bob, 52 * c, 0, TAU); ctx.fill();
    snowflake(ax - 120, y + bob, 32 * c, U.cold, t * 0.6);
    sun(ax + 60, y - bob, 34 * c, U.warm, t);
    ctx.restore();
  }
  // cold reply: a small grey bubble
  const r1 = env(t, REPLY_COLD[0], REPLY_COLD[1], 0.25, 0.4);
  if (r1 > 0) { bubble(ax - 70, hy - 10, 96, 60, r1, mixHex('#d5d9de', '#c0c6cc', 0.5), U.bubbleLine, 1); dots(ax - 70, hy - 40, 1, '#8a929b', 0, 6); }
  // warm reply: a big bubble with a heart, then sparkles
  const r2 = env(t, REPLY_WARM[0], REPLY_WARM[1], 0.3, 0.4, ease.outBack);
  if (r2 > 0) {
    bubble(ax - 80, hy - 10, 180 * r2, 100 * r2, r2, U.bubble, U.bubbleLine, 1);
    heart(ax - 80, hy - 52 * r2, 28 * r2 * (1 + 0.08 * Math.sin(t * 8)), U.flower);
  }
  ctx.restore();
  // handshake glow
  const hs = env(t, 15.6, 18.6, 0.4, 0.6);
  if (hs > 0) {
    const mx = (SHAKE_A + keyed(S.T.B.x, t)) / 2, my = S.gy - 175 * S.s;
    const g = ctx.createRadialGradient(mx, my, 0, mx, my, 160);
    g.addColorStop(0, rgba('#ffe3a3', 0.55 * hs)); g.addColorStop(1, rgba('#ffe3a3', 0));
    ctx.fillStyle = g; ctx.fillRect(mx - 160, my - 160, 320, 320);
    for (let i = 0; i < 9; i++) {
      const u = ((t * 0.5 + hash(i * 13)) % 1), ang = hash(i * 7) * TAU;
      const rr = 40 + u * 120;
      ctx.fillStyle = rgba('#fff1c4', (1 - u) * hs);
      ctx.beginPath(); ctx.arc(mx + Math.cos(ang) * rr, my + Math.sin(ang) * rr * 0.7 - u * 40, 4 * (1 - u) + 1.5, 0, TAU); ctx.fill();
    }
  }
}

// falling snow when cold, rising warm motes when warm (screen space)
function weather(t, st, snowCol, warmCol, n = 60) {
  if (st.cold > 0.01) {
    for (let i = 0; i < n; i++) {
      const sp = 60 + hash(i * 3) * 90, x0 = hash(i * 5) * W;
      const y = ((hash(i * 11) * H + t * sp) % (H + 40)) - 20, x = x0 + Math.sin(t * 1.3 + i) * 20;
      ctx.fillStyle = rgba(snowCol, 0.75 * st.cold); ctx.beginPath(); ctx.arc(x, y, 2 + hash(i * 17) * 4, 0, TAU); ctx.fill();
    }
  }
  if (st.warm > 0.01) {
    for (let i = 0; i < n * 0.6; i++) {
      const sp = 30 + hash(i * 23) * 50, x = hash(i * 29) * W + Math.sin(t + i) * 14;
      const y = H - ((hash(i * 31) * H + t * sp) % (H + 40));
      ctx.fillStyle = rgba(warmCol, 0.55 * st.warm * (0.5 + 0.5 * Math.sin(t * 2 + i)));
      ctx.beginPath(); ctx.arc(x, y, 2 + hash(i * 37) * 3, 0, TAU); ctx.fill();
    }
  }
}
function gradeOverlay(st, coldCol, coldA, warmCol, warmA, mode = 'soft-light') {
  ctx.save();
  ctx.globalCompositeOperation = mode;
  if (st.cold > 0) { ctx.fillStyle = rgba(coldCol, coldA * st.cold); ctx.fillRect(0, 0, W, H); }
  if (st.warm > 0) { ctx.fillStyle = rgba(warmCol, warmA * st.warm); ctx.fillRect(0, 0, W, H); }
  ctx.restore();
}
// rewind between the two answers: a quick reverse wipe
function drawRewind(t) {
  const u = prog(t, REWIND[0], REWIND[1]);
  if (u <= 0 || u >= 1) return;
  const a = Math.sin(u * Math.PI);
  ctx.save();
  ctx.fillStyle = rgba(D.style === 'night' ? '#0b1020' : '#fff8e8', 0.85 * a);
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = rgba(D.style === 'night' ? '#e8c17a' : '#7a2b2b', 0.9 * a); ctx.lineWidth = 10; ctx.lineCap = 'round';
  const cx = 540, cy = 860;
  ctx.beginPath(); ctx.arc(cx, cy, 70, -Math.PI * 0.2 - u * 6, Math.PI * 1.3 - u * 6); ctx.stroke();
  for (const dx of [-26, 14]) { ctx.beginPath(); ctx.moveTo(cx + dx + 20, cy - 26); ctx.lineTo(cx + dx - 10, cy); ctx.lineTo(cx + dx + 20, cy + 26); ctx.stroke(); }
  ctx.restore();
}

// ---------------------------------------------------------------- captions (the transcript words, one phrase at a time)
function curPhrase(t) { return S.phrases.find((p) => t >= p.t0 && t < p.t1); }
const isKey = (w) => KEYWORDS.some((k) => w.replace(/[^\u0600-\u06FF]/g, '').includes(k));
function measureWords(words, font) {
  ctx.font = font;
  const sp = ctx.measureText(' ').width;
  const ws = words.map((w) => ({ ...w, wd: ctx.measureText(w.w).width }));
  return { ws, sp, total: ws.reduce((a, b) => a + b.wd, 0) + sp * (ws.length - 1) };
}
// draw right-to-left word by word; style(w, x, y, i) paints each word
function lineRTL(words, font, cx, y, paint) {
  const m = measureWords(words, font);
  let x = cx + m.total / 2;
  m.ws.forEach((w, i) => { paint(w, x - w.wd, y, i, m); x -= w.wd + m.sp; });
  return m.total;
}
const CAPTION = {
  parchment(t) {
    const p = curPhrase(t); if (!p) return;
    const a = env(t, p.t0, p.t1 + 0.12, 0.18, 0.12);
    ctx.save(); ctx.globalAlpha = a; ctx.textBaseline = 'alphabetic';
    const font = `700 66px ${AR_UI}`;
    lineRTL(p.words, font, 540, 410, (w, x, y) => {
      const on = t >= w.s - 0.05;
      if (isKey(w.w) && on) { const u = ease.outCubic(prog(t, w.s - 0.05, w.s + 0.3)); ctx.fillStyle = rgba(S.ui.hi, 0.75); ctx.fillRect(x - 6, y - 50, (w.wd + 12) * u, 62); }
      ctx.font = font; ctx.fillStyle = on ? S.ui.ink : rgba(S.ui.ink, 0.28); ctx.fillText(w.w, x, y);
    });
    ctx.restore();
  },
  flat(t) {
    const p = curPhrase(t); if (!p) return;
    ctx.save(); ctx.textBaseline = 'alphabetic';
    const font = `86px ${AR_BIG}`;
    lineRTL(p.words, font, 540, 430, (w, x, y) => {
      const u = prog(t, w.s - 0.12, w.s + 0.18);
      if (u <= 0) return;
      const sc = ease.outBack(u);
      ctx.save(); ctx.translate(x + w.wd / 2, y - 30); ctx.scale(sc, sc); ctx.translate(-(x + w.wd / 2), -(y - 30));
      ctx.font = font; ctx.fillStyle = isKey(w.w) ? S.ui.hi : S.ui.ink; ctx.fillText(w.w, x, y);
      ctx.restore();
    });
    ctx.restore();
  },
  night(t) {
    const p = curPhrase(t); if (!p) return;
    const a = env(t, p.t0, p.t1 + 0.1, 0.25, 0.15);
    const font = `700 58px ${AR_UI}`;
    const m = measureWords(p.words, font);
    ctx.save(); ctx.globalAlpha = a;
    const w = Math.max(360, m.total + 90), x = 540 - w / 2, y = 300;
    ctx.fillStyle = 'rgba(12,18,34,0.55)'; roundRect(ctx, x, y, w, 120, 26); ctx.fill();
    ctx.strokeStyle = 'rgba(232,193,122,0.55)'; ctx.lineWidth = 2; roundRect(ctx, x, y, w, 120, 26); ctx.stroke();
    lineRTL(p.words, font, 540, y + 80, (wd, xx, yy) => {
      const on = t >= wd.s - 0.05;
      ctx.font = font; ctx.fillStyle = isKey(wd.w) && on ? S.ui.hi : on ? S.ui.ink : 'rgba(243,234,214,0.3)';
      if (isKey(wd.w) && on) { ctx.shadowColor = S.ui.hi; ctx.shadowBlur = 18; }
      ctx.fillText(wd.w, xx, yy); ctx.shadowBlur = 0;
    });
    ctx.restore();
  },
  painterly(t) {
    const p = curPhrase(t); if (!p) return;
    const a = env(t, p.t0, p.t1 + 0.2, 0.35, 0.2);
    const font = `66px ${AR_BOOK}`;
    ctx.save(); ctx.textBaseline = 'alphabetic';
    ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 14;
    lineRTL(p.words, font, 540, 470, (w, x, y) => {
      const u = prog(t, w.s - 0.2, w.s + 0.25);
      ctx.globalAlpha = a * (0.25 + 0.75 * u);
      ctx.font = font; ctx.fillStyle = isKey(w.w) && u > 0.5 ? S.ui.hi : S.ui.ink; ctx.fillText(w.w, x, y - (1 - u) * 8);
    });
    ctx.restore();
  },
  doodle(t) {
    const p = curPhrase(t); if (!p) return;
    const a = env(t, p.t0, p.t1 + 0.1, 0.15, 0.1);
    const font = `800 58px ${AR_UI}`;
    const m = measureWords(p.words, font);
    ctx.save(); ctx.globalAlpha = a;
    const w = Math.max(420, m.total + 100), x = 540 - w / 2, y = 1430;
    ctx.fillStyle = '#ffffff'; roundRect(ctx, x, y, w, 132, 22); ctx.fill();
    ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = 4; roundRect(ctx, x + (hash(Math.floor(t * 8)) - 0.5) * 2, y, w, 132, 22); ctx.stroke();
    lineRTL(p.words, font, 540, y + 88, (wd, xx, yy) => {
      const on = t >= wd.s - 0.05;
      ctx.font = font; ctx.fillStyle = on ? (isKey(wd.w) ? '#e8590c' : '#1b1b1b') : '#bdbdbd'; ctx.fillText(wd.w, xx, yy);
    });
    ctx.restore();
  },
};

// ---------------------------------------------------------------- textures (built once)
function buildTextures() {
  // paper grain
  const g = new OffscreenCanvas(W, H), x = g.getContext('2d');
  for (let i = 0; i < 26000; i++) {
    const px = hash(i * 3) * W, py = hash(i * 7 + 1) * H, v = hash(i * 11 + 2);
    x.fillStyle = v > 0.5 ? `rgba(255,255,255,${0.05 + v * 0.05})` : `rgba(90,60,30,${0.03 + v * 0.05})`;
    x.fillRect(px, py, 1 + hash(i) * 2, 1 + hash(i + 9) * 2);
  }
  TEX.grain = g;
  // painted sky strokes (painterly)
  const p = new OffscreenCanvas(W, H), y = p.getContext('2d');
  for (let i = 0; i < 520; i++) {
    const px = hash(i * 13) * W, py = hash(i * 17 + 3) * 1100, l = 60 + hash(i * 19) * 160;
    y.strokeStyle = `rgba(255,255,255,${0.012 + hash(i * 23) * 0.03})`; y.lineWidth = 18 + hash(i * 29) * 30; y.lineCap = 'round';
    y.beginPath(); y.moveTo(px, py); y.quadraticCurveTo(px + l / 2, py - 6 + hash(i) * 12, px + l, py + (hash(i * 31) - 0.5) * 10); y.stroke();
  }
  TEX.strokes = p;
}

// ---------------------------------------------------------------- backgrounds
const BG = {
  parchment(t, st) {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, mixHex(mixHex('#f3e6cc', '#d9e2ea', st.cold * 0.6), '#fbe2b8', st.warm * 0.5)); g.addColorStop(1, '#ead8b6');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // sun and clouds
    const sy = 700 - st.warm * 60;
    const sg = ctx.createRadialGradient(780, sy, 10, 780, sy, 200);
    sg.addColorStop(0, rgba('#ffd57a', 0.9 - st.cold * 0.5)); sg.addColorStop(1, rgba('#ffd57a', 0));
    ctx.fillStyle = sg; ctx.fillRect(560, sy - 200, 440, 400);
    ctx.fillStyle = rgba('#f6c65b', 1 - st.cold * 0.5); ctx.beginPath(); ctx.arc(780, sy, 52, 0, TAU); ctx.fill();
    for (let i = 0; i < 5; i++) cloud(((i * 260 + t * 12) % 1400) - 160, 560 + (i % 3) * 70, 0.9 + (i % 2) * 0.3, '#fffaf0', 0.9);
  },
  flat(t, st) {
    ctx.fillStyle = mixHex(mixHex('#f8e6cf', '#dfe9ef', st.cold * 0.7), '#fde2bd', st.warm * 0.4); ctx.fillRect(0, 0, W, H);
    // city silhouette, two layers, slow parallax
    for (const [col, base, hmax, seed, sp] of [['#ecd2b3', 1130, 300, 3, 6], ['#e0bf98', 1200, 220, 7, 12]]) {
      ctx.fillStyle = mixHex(col, '#c9d6de', st.cold * 0.5);
      let x = -40 - ((t * sp) % 80);
      while (x < W + 80) {
        const w = 60 + hash(seed * 100 + Math.floor(x)) * 90, h = 80 + hash(seed * 200 + Math.floor(x) + 1) * hmax;
        ctx.fillRect(x, base - h, w, h);
        if (hash(Math.floor(x) * 3 + seed) > 0.7) { ctx.beginPath(); ctx.arc(x + w / 2, base - h, w / 2.6, Math.PI, TAU); ctx.fill(); }
        x += w + 6;
      }
    }
    ctx.fillStyle = mixHex('#c8774b', '#8fa3b0', st.cold * 0.5); ctx.fillRect(0, S.gy, W, H - S.gy);
    ctx.fillStyle = '#2d6a4f'; ctx.fillRect(0, S.gy, W, 8);
    ctx.fillStyle = 'rgba(45,106,79,0.55)';
    for (let i = 0; i < 12; i++) { const x = i * 92 + 30, y = S.gy + 70; ctx.beginPath(); ctx.moveTo(x, y - 8); ctx.lineTo(x + 8, y); ctx.lineTo(x, y + 8); ctx.lineTo(x - 8, y); ctx.fill(); }
  },
  night(t, st) {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#070c1c'); g.addColorStop(0.55, mixHex('#1d2350', '#3a2a4a', st.warm * 0.6)); g.addColorStop(1, '#0a0d18');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 140; i++) {
      const x = hash(i * 3) * W, y = hash(i * 5) * 1000, tw = 0.4 + 0.6 * Math.abs(Math.sin(t * (0.5 + hash(i) * 2) + i));
      ctx.fillStyle = `rgba(255,255,255,${0.5 * tw})`; ctx.fillRect(x, y, 2, 2);
    }
    // moon with halo
    const mg = ctx.createRadialGradient(270, 640, 20, 270, 640, 220);
    mg.addColorStop(0, 'rgba(255,240,210,0.35)'); mg.addColorStop(1, 'rgba(255,240,210,0)');
    ctx.fillStyle = mg; ctx.fillRect(50, 420, 440, 440);
    ctx.fillStyle = '#f3ead6'; ctx.beginPath(); ctx.arc(270, 640, 46, 0, TAU); ctx.fill();
    // distant city lights on the horizon
    for (let i = 0; i < 220; i++) {
      const x = hash(i * 41) * W, y = 1150 + hash(i * 43) * 40;
      ctx.fillStyle = `rgba(255,${190 + hash(i) * 50 | 0},120,${0.25 + 0.4 * hash(i * 47)})`; ctx.fillRect(x, y, 2, 2);
    }
    // rooftop the two stand on
    ctx.fillStyle = '#0b0f1c'; ctx.fillRect(0, S.gy, W, H - S.gy);
    ctx.fillStyle = '#141b2e'; ctx.fillRect(0, S.gy, W, 6);
    // a lantern on the right lights them (its glow follows the mood)
    const lx = 930, ly = S.gy - 300;
    const lg = ctx.createRadialGradient(lx, ly, 10, lx, ly, 520);
    lg.addColorStop(0, rgba('#ffc477', 0.38 + 0.25 * st.warm - 0.25 * st.cold)); lg.addColorStop(1, 'rgba(255,196,119,0)');
    ctx.fillStyle = lg; ctx.fillRect(lx - 520, ly - 520, 1040, 1040);
    ctx.strokeStyle = '#05070c'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(lx, S.gy); ctx.lineTo(lx, ly + 30); ctx.stroke();
    ctx.fillStyle = rgba('#ffd08a', 0.9 - 0.4 * st.cold); roundRect(ctx, lx - 18, ly - 10, 36, 44, 8); ctx.fill();
  },
  painterly(t, st) {
    // sky blends dusk -> grey night (cold) -> sunrise (warm)
    const top = mixHex(mixHex('#5b5d8c', '#3a4256', st.cold), '#f2a65a', st.warm * 0.55);
    const mid = mixHex(mixHex('#e7a27c', '#7d8aa0', st.cold), '#ffd28a', st.warm * 0.7);
    const g = ctx.createLinearGradient(0, 0, 0, S.gy);
    g.addColorStop(0, top); g.addColorStop(0.75, mid); g.addColorStop(1, mixHex('#f4c79a', '#aab4c2', st.cold));
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, S.gy);
    ctx.save(); ctx.translate(-((t * 6) % 200), 0); ctx.drawImage(TEX.strokes, 0, 0); ctx.drawImage(TEX.strokes, W, 0); ctx.restore();
    // far hills
    ctx.fillStyle = mixHex('#7d7a8f', '#5d6472', st.cold);
    ctx.beginPath(); ctx.moveTo(0, S.gy - 40);
    for (let x = 0; x <= W; x += 40) ctx.lineTo(x, S.gy - 60 - Math.sin(x * 0.006 + 1) * 40 - Math.sin(x * 0.017) * 14);
    ctx.lineTo(W, S.gy); ctx.lineTo(0, S.gy); ctx.fill();
    // meadow strip and a cut-away block of soil (the diorama look)
    ctx.fillStyle = mixHex('#6f9a55', '#5c6b5a', st.cold); ctx.fillRect(0, S.gy - 30, W, 34);
    const sg = ctx.createLinearGradient(0, S.gy, 0, H);
    sg.addColorStop(0, '#5a4636'); sg.addColorStop(1, '#2e241d');
    ctx.fillStyle = sg; ctx.fillRect(0, S.gy, W, H - S.gy);
    ctx.drawImage(TEX.grain, 0, 0);
    ctx.fillStyle = 'rgba(0,0,0,0.12)';
    for (let i = 0; i < 40; i++) { ctx.beginPath(); ctx.ellipse(hash(i * 3) * W, S.gy + 60 + hash(i * 5) * 600, 10 + hash(i) * 30, 4 + hash(i * 7) * 8, 0, 0, TAU); ctx.fill(); }
  },
  doodle(t, st) {
    ctx.fillStyle = mixHex(mixHex('#d7ecf7', '#e3e8ee', st.cold), '#ffeed6', st.warm * 0.5); ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 3; i++) cloud(((i * 400 + t * 15) % 1400) - 200, 600 + i * 50, 1.1, '#ffffff', 1, true, t);
    // colonnade
    const top = S.gy - 470;
    wob(() => { ctx.rect(0, top - 40, W, 34); }, '#fff7dc', t, 1);
    for (let i = 0; i < 9; i++) {
      const x = 30 + i * 128;
      wob(() => { ctx.rect(x, top - 6, 34, 470); }, i % 3 === 1 ? '#ffd43b' : '#fff7dc', t, i + 2);
    }
    // pastel diamond floor
    const cols = ['#f7d6e0', '#cdeac0', '#ffe8a3', '#c5dcf7', '#e2d4f7'];
    for (let r = 0; r < 18; r++) for (let c = 0; c < 13; c++) {
      const x = c * 96 + (r % 2) * 48 - 48, y = S.gy + r * 30;
      ctx.fillStyle = cols[(r * 3 + c) % cols.length];
      ctx.beginPath(); ctx.moveTo(x, y + 15); ctx.lineTo(x + 48, y); ctx.lineTo(x + 96, y + 15); ctx.lineTo(x + 48, y + 30); ctx.fill();
    }
    ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, S.gy); ctx.lineTo(W, S.gy); ctx.stroke();
    // progress squares (list format)
    for (let i = 0; i < 12; i++) {
      const on = i < Math.floor(t / D.duration * 12) + 1;
      ctx.fillStyle = on ? '#ffd43b' : '#ffffff';
      ctx.fillRect(300 + i * 40, 250, 30, 30); ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = 3; ctx.strokeRect(300 + i * 40, 250, 30, 30);
    }
  },
};
function wob(path, fill, t, seed) {
  ctx.save(); ctx.beginPath(); path(); ctx.fillStyle = fill; ctx.fill();
  ctx.translate((hash(seed * 7 + Math.floor(t * 8)) - 0.5) * 2.4, (hash(seed * 11 + Math.floor(t * 8)) - 0.5) * 2.4);
  ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = 3.5; ctx.beginPath(); path(); ctx.stroke(); ctx.restore();
}
function cloud(x, y, s, col, a, outline = false, t = 0) {
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col;
  ctx.beginPath();
  ctx.arc(x, y, 34 * s, Math.PI * 0.5, Math.PI * 1.5); ctx.arc(x + 40 * s, y - 26 * s, 38 * s, Math.PI, TAU);
  ctx.arc(x + 88 * s, y - 8 * s, 30 * s, Math.PI * 1.3, Math.PI * 0.5); ctx.closePath(); ctx.fill();
  if (outline) { ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = 3.5; ctx.translate((hash(Math.floor(t * 8)) - 0.5) * 2, 0); ctx.stroke(); }
  ctx.restore();
}

// mid-ground pieces inside the camera (they move with the world)
const MID = {
  parchment(t, st) {
    // arcade of arches with lanterns, stone floor
    const top = S.gy - 760;
    ctx.fillStyle = mixHex('#e6cfa6', '#d3d7d6', st.cold * 0.4); ctx.fillRect(-300, top, W + 600, 760);
    for (let i = -2; i < 8; i++) {
      const x = i * 210 + 40;
      ctx.fillStyle = mixHex('#d8bb8c', '#c3c8c8', st.cold * 0.4);
      ctx.beginPath(); ctx.moveTo(x, S.gy); ctx.lineTo(x, top + 250); ctx.arc(x + 75, top + 250, 75, Math.PI, TAU); ctx.lineTo(x + 150, S.gy); ctx.fill();
      ctx.strokeStyle = 'rgba(122,43,43,0.35)'; ctx.lineWidth = 3; ctx.stroke();
      // lantern
      const lx = x + 75, ly = top + 210 + Math.sin(t * 1.5 + i) * 3;
      ctx.strokeStyle = '#7a5a3a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(lx, top + 175); ctx.lineTo(lx, ly); ctx.stroke();
      const lg = ctx.createRadialGradient(lx, ly + 14, 2, lx, ly + 14, 60);
      lg.addColorStop(0, rgba('#ffcf6b', 0.55 + 0.35 * st.warm - 0.3 * st.cold)); lg.addColorStop(1, rgba('#ffcf6b', 0));
      ctx.fillStyle = lg; ctx.fillRect(lx - 60, ly - 46, 120, 120);
      ctx.fillStyle = '#c98c3a'; roundRect(ctx, lx - 9, ly, 18, 26, 5); ctx.fill();
    }
    ctx.fillStyle = '#d9c39d'; ctx.fillRect(-300, S.gy, W + 600, 800);
    ctx.strokeStyle = 'rgba(122,90,58,0.25)'; ctx.lineWidth = 2;
    for (let r = 0; r < 10; r++) for (let c = -2; c < 12; c++) ctx.strokeRect(c * 110 + (r % 2) * 55, S.gy + r * 50, 110, 50);
  },
};
const FX = {
  parchment(t, st) { weather(t, st, '#ffffff', '#ffcf6b', 40); ctx.globalAlpha = 0.6; ctx.drawImage(TEX.grain, 0, 0); ctx.globalAlpha = 1; },
  flat(t, st) { weather(t, st, '#ffffff', '#ffb84d', 36); },
  night(t, st) { weather(t, st, '#cfe2ff', '#ffc477', 70); gradeOverlay(st, '#5a8cff', 0.25, '#ff9a3c', 0.18); },
  painterly(t, st) {
    weather(t, st, '#e8f0ff', '#ffd27a', 50);
    // lanterns rising in the warm part
    if (st.warm > 0) for (let i = 0; i < 14; i++) {
      const u = ((t - 12) * 0.08 + hash(i * 5)) % 1, x = 80 + hash(i * 7) * 920 + Math.sin(t + i) * 10, y = S.gy - 200 - u * 1300;
      if (t < 12.2) continue;
      ctx.fillStyle = rgba('#ffcf7a', st.warm * (1 - u) * 0.9);
      roundRect(ctx, x - 9, y - 12, 18, 22, 5); ctx.fill();
      const g = ctx.createRadialGradient(x, y, 2, x, y, 40); g.addColorStop(0, rgba('#ffcf7a', 0.4 * st.warm * (1 - u))); g.addColorStop(1, rgba('#ffcf7a', 0));
      ctx.fillStyle = g; ctx.fillRect(x - 40, y - 40, 80, 80);
    }
    gradeOverlay(st, '#7a95c8', 0.3, '#ffb060', 0.2);
    // vignette
    const v = ctx.createRadialGradient(540, 900, 400, 540, 900, 1250);
    v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(20,10,0,0.45)');
    ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  },
  doodle(t, st) {
    if (st.cold > 0.05) for (let i = 0; i < 6; i++) snowflake(120 + i * 170, 760 + Math.sin(t * 2 + i) * 30, 22, rgba('#1c7ed6', st.cold), t + i);
    if (st.warm > 0.05) for (let i = 0; i < 5; i++) sun(150 + i * 200, 740 + Math.sin(t * 2 + i) * 30, 26 * st.warm, '#fd7e14', t + i);
  },
};
const FRAME = {
  parchment(t) {
    ctx.strokeStyle = '#7a2b2b'; ctx.lineWidth = 3;
    ctx.strokeRect(22, 22, W - 44, H - 44); ctx.lineWidth = 1.5; ctx.strokeRect(34, 34, W - 68, H - 68);
    for (const [x, y] of [[28, 28], [W - 28, 28], [28, H - 28], [W - 28, H - 28]]) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.3); ctx.fillStyle = '#7a2b2b';
      for (let i = 0; i < 8; i++) { ctx.rotate(TAU / 8); ctx.beginPath(); ctx.ellipse(0, -7, 3.5, 7, 0, 0, TAU); ctx.fill(); }
      ctx.restore();
    }
    ctx.fillStyle = '#7a2b2b'; ctx.font = `700 54px ${AR_RUQ}`; ctx.textAlign = 'center';
    ctx.globalAlpha = 0.95; ctx.fillText('علاقات', 540, 170); ctx.globalAlpha = 1; ctx.textAlign = 'start';
    ctx.strokeStyle = '#7a2b2b'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(440, 196); ctx.lineTo(640, 196); ctx.stroke();
  },
  flat(t) {
    // brand dots and a progress bar
    ctx.fillStyle = '#1f5a45'; ctx.fillRect(140, 1820, 800 * (t / D.duration), 8);
    ctx.fillStyle = 'rgba(31,90,69,0.2)'; ctx.fillRect(140, 1820, 800, 8);
  },
  night(t) {
    const v = ctx.createRadialGradient(540, 960, 500, 540, 960, 1200);
    v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.55)');
    ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  },
};
