// «خيال الظل» (shadow play) cine style for the podcast reels: the guest's voice over a backlit cloth on which jointed
// cut-leather puppets and cut-paper sets play, filmed by a moving camera. renderAt(t) is a pure function of t.
// Text rule: this file types no sentence. It draws the transcript words (captions) and the strings given in
// render_data (title, series, credit, handle) exactly as given.
import { clamp, lerp, inv, E, noise1, hash, rrect, star, dot } from './cine_shadow_play_lib.js';
import { W, H, A, buildAssets, drawForge, drawExterior, drawOffice, drawTheatre, drawClothFx, drawBand, DOOR_MAP, STRIKES } from './cine_shadow_play_sets.js';

const R = (window.R = { ready: false, fontsOk: {}, warnings: [], renderAt, init });
let D, cv, ctx, layer, sweep, coverCard, logo, groups = [];
// the stage window: the cloth is seen in screen y 0..STAGE_B, the carved stage front below it holds the captions
const STAGE_B = 1400, STAGE_CY = 700, CAP_Y = 1492, CAP_MAX_W = 760, CAP_FONT = 'Tajawal';
const T = { exterior: 13.6, office: 14.78, final: 19.6, sweepEnd: 19.92 };
const Z_THROUGH = 6.0;

async function init(data) {
  D = data;
  cv = document.getElementById('c'); ctx = cv.getContext('2d', { alpha: false });
  const words = D.words.map((w) => w.w).join(' ');
  const specs = [
    [`800 70px ${CAP_FONT}`, words], [`700 44px ${CAP_FONT}`, D.series], [`500 36px ${CAP_FONT}`, D.credit],
    ['700 150px "Aref Ruqaa"', D.title], ['600 25px Montserrat', D.handle],
  ];
  await Promise.all(specs.map(([f, s]) => document.fonts.load(f, s)));
  for (const [f] of specs) R.fontsOk[f] = document.fonts.check(f, specs.find((x) => x[0] === f)[1]);
  logo = new Image(); logo.src = 'brand/without_riyaa_logo_round.png'; await logo.decode();
  layer = document.createElement('canvas'); layer.width = W / 2; layer.height = H / 2;
  sweep = document.createElement('canvas'); sweep.width = W; sweep.height = H;
  buildAssets();
  buildCover();
  groups = buildGroups(D.words);
  R.ready = true;
}

// ---------------------------------------------------------------- camera (world = the cloth, 1080 x 1270, the booth below)
const K = (keys) => (t) => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) { const [t0, a] = keys[i - 1], [t1, b, e = E.io2] = keys[i]; const u = e((t - t0) / (t1 - t0)); return a.map((v, k) => lerp(v, b[k], u)); }
  return keys[keys.length - 1][1];
};
const forgeCam = K([[3.7, [540, 640, 1.5]], [5.1, [545, 600, 1.58]], [6.3, [580, 560, 1.7]], [7.6, [520, 520, 1.95]], [9.4, [515, 505, 2.12], E.io1],
  [10.7, [545, 720, 1.3]], [12.2, [640, 687, 1.2]], [13.25, [708, 680, 1.45]]]);
// cy is the world point at the stage window's centre (screen y 700); the cloth always fills the window when zoomed in
function clampCam(c) {
  if (c.z >= 1) c.cx = clamp(c.cx, 540 / c.z, 1080 - 540 / c.z);
  if (c.z >= STAGE_B / 1270) c.cy = clamp(c.cy, STAGE_CY / c.z, 1270 - STAGE_CY / c.z);
  return c;
}
function camAt(t, set) {
  let c;
  if (set === 'forge') {
    if (t < 3.7) { const u = E.io2(inv(1.0, 3.7, t)); c = { cx: lerp(540, 520, u), cy: lerp(635, 640, u), z: lerp(1.11, 1.2, u) }; }
    else if (t < 13.25) { const [cx, cy, z] = forgeCam(t); c = { cx, cy, z }; }
    else {
      // through the open door: the doorway grows until its golden world fills the frame
      const u = inv(13.25, T.exterior, t), e = E.in3(u);
      c = { cx: lerp(708, DOOR_MAP.cx, E.io2(u)), cy: lerp(680, DOOR_MAP.cy, E.io2(u)), z: Math.exp(lerp(Math.log(1.45), Math.log(Z_THROUGH), e)) };
    }
  } else if (set === 'exterior') {
    const z0 = Z_THROUGH * DOOR_MAP.s, u = E.out3(inv(T.exterior, 14.3, t)), v = E.io1(inv(14.3, T.office, t));
    c = { cx: lerp(DOOR_MAP.ex, 612, u), cy: lerp(DOOR_MAP.ey, 660, u), z: lerp(z0, 1.2, u) + 0.04 * v };
  } else if (set === 'office') {
    if (t < 17.78) { const u = E.io2(inv(T.office, 17.78, t)); c = { cx: lerp(540, 560, u), cy: lerp(635, 640, u), z: lerp(1.11, 1.22, u) }; }
    else { const u = E.io1(inv(17.78, T.final, t)); c = { cx: lerp(450, 455, u), cy: lerp(560, 552, u), z: lerp(1.8, 1.9, u) }; }
  } else {
    const v = inv(T.sweepEnd, D.duration, t), u = E.io1(v);
    c = { cx: lerp(665, 540, E.io1(Math.min(1, v * 1.4))), cy: lerp(690, 642, u), z: lerp(1.3, 0.95, u) };
  }
  clampCam(c);
  // contact shake at each blow
  c.sx = 0; c.sy = 0;
  if (set === 'forge') for (const s of STRIKES) { const k = t - s; if (k >= 0 && k < 0.3) { const a = 7 * Math.exp(-k / 0.05); c.sy += a * Math.sin(k * 95); c.sx += a * 0.4 * Math.sin(k * 71 + 1); } }
  return c;
}

// ---------------------------------------------------------------- light: oil-lamp flicker, the lamp change, the takbir swell
const bell = (t, c, w) => Math.exp(-Math.pow((t - c) / w, 2));
function flicker(t) {
  const damp = 1 - 0.72 * inv(5.3, 5.8, t) * (1 - inv(9.3, 9.9, t));
  return (0.032 * noise1(t * 5.3, 11) + 0.018 * noise1(t * 13.7, 12)) * damp;
}
function lampLevel(t, set) {
  let L = 1;
  if (set === 'forge') L += 0.12 * bell(t, 5.9, 0.55);
  if (set === 'exterior' && t >= 14.48) { const u = inv(14.48, T.office - 0.02, t); L = lerp(1, 0.03, E.in2(u)) * (0.82 + 0.18 * Math.sin(t * 87)); }
  if (set === 'office' && t < 15.14) {
    const k = t - T.office;
    L = k < 0.05 ? 0.05 : k < 0.09 ? 0.5 : k < 0.15 ? 0.1 : k < 0.2 ? 0.78 : k < 0.25 ? 0.35 : lerp(0.82, 1, inv(0.25, 0.36, k));
  }
  if (set !== 'office') L *= 1 + flicker(t);
  return L;
}

// ---------------------------------------------------------------- the world pass
function layerDraw(c, blurPx, alpha, fn) {
  const lc = layer.getContext('2d');
  lc.setTransform(1, 0, 0, 1, 0, 0); lc.globalCompositeOperation = 'source-over'; lc.globalAlpha = 1; lc.filter = 'none';
  lc.fillStyle = '#fff'; lc.fillRect(0, 0, layer.width, layer.height);
  const m = c.getTransform();
  lc.setTransform(m.a / 2, m.b / 2, m.c / 2, m.d / 2, m.e / 2, m.f / 2);
  fn(lc);
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'multiply'; c.globalAlpha = clamp(alpha);
  c.filter = `blur(${Math.max(0.1, blurPx).toFixed(1)}px)`; c.drawImage(layer, 0, 0, W, H); c.restore();
}
const LOOK_OF = { forge: 'warm', final: 'warm', exterior: 'gold', office: 'cold' };
function drawWorld(c, set, t) {
  const cam = camAt(t, set), z = cam.z;
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.filter = 'none';
  c.fillStyle = '#0D0603'; c.fillRect(0, 0, W, H);
  c.setTransform(z, 0, 0, z, 540 - cam.cx * z + cam.sx, STAGE_CY - cam.cy * z + cam.sy);
  const x0 = cam.cx - 540 / z, x1 = cam.cx + 540 / z, y0 = cam.cy - STAGE_CY / z, y1 = cam.cy + (STAGE_B - STAGE_CY) / z;
  const view = { z, rect: [Math.max(0, x0), Math.max(0, y0), Math.min(1080, x1), Math.min(1270, y1)], flick: set === 'office' ? 0 : flicker(t), layer: layerDraw };
  const level = lampLevel(t, set);
  c.save(); c.beginPath(); c.rect(0, 0, 1080, 1270); c.clip();
  if (set === 'forge' || set === 'final') drawForge(c, t, view);
  else if (set === 'exterior') drawExterior(c, t, view);
  else drawOffice(c, t, view);
  c.globalAlpha = 1; c.filter = 'none';
  drawClothFx(c);
  c.restore();
  drawTheatre(c, LOOK_OF[set], Math.min(1.2, level));
  // the lamp: dims, swells, flickers (whole picture, below the titles)
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.filter = 'none';
  c.__band = { top: Math.min(STAGE_B, (1270 - cam.cy) * z + STAGE_CY + cam.sy), look: LOOK_OF[set], level };
  if (level < 1) { c.globalCompositeOperation = 'source-over'; c.fillStyle = `rgba(6,3,1,${clamp(1 - level)})`; c.fillRect(0, 0, W, H); }
  else if (level > 1) { c.globalCompositeOperation = 'screen'; c.fillStyle = `rgba(255,196,120,${clamp((level - 1) * 0.9)})`; c.fillRect(0, 0, W, H); }
  c.globalCompositeOperation = 'source-over';
}
function sceneAt(t) {
  if (t < T.exterior) return 'forge';
  if (t < T.office) return 'exterior';
  if (t < T.final) return 'office';
  return 'final';
}

// ---------------------------------------------------------------- renderAt
function renderAt(t) {
  t = clamp(t, 0, D.duration);
  const set = sceneAt(t);
  if (t >= T.final && t < T.sweepEnd) {
    // a dark cloth swept across the screen, right to left: today's office gives way to the forge again
    const sc = sweep.getContext('2d');
    drawWorld(sc, 'final', t);
    drawWorld(ctx, 'office', t);
    const bx = lerp(W + 260, -260, E.io2(inv(T.final, T.sweepEnd, t)));
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.rect(bx, 0, W - bx + 2, H); ctx.clip(); ctx.drawImage(sweep, 0, 0); ctx.restore();
    drawSweepBand(bx);
  } else {
    drawWorld(ctx, set, t);
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  // the takbir: a warm wave of light washes over the frame into the held moment
  const flood = 0.5 * bell(t, 6.28, 0.18) + 0.07 * bell(t, 6.0, 0.6);
  if (flood > 0.003) { ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = `rgba(255,214,140,${flood})`; ctx.fillRect(0, 0, W, H); }
  // the doorway's light blooms as the camera passes through it
  const bloom = 0.5 * bell(t, T.exterior, 0.09);
  if (bloom > 0.003) { ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = `rgba(255,222,150,${bloom})`; ctx.fillRect(0, 0, W, H); }
  const B = ctx.__band; drawBand(ctx, B.top, B.look, B.level);
  grain(t);
  ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; ctx.filter = 'none';
  if (t < 1.12) drawCover(t);
  drawCaptions(t);
  drawBrand(t);
}
function drawSweepBand(bx) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.beginPath(); ctx.rect(0, 0, W, STAGE_B); ctx.clip();
  const w = 300, g = ctx.createLinearGradient(bx - w, 0, bx + w, 0);
  g.addColorStop(0, 'rgba(14,7,3,0)'); g.addColorStop(0.3, 'rgba(14,7,3,0.85)'); g.addColorStop(0.5, 'rgba(14,7,3,0.97)'); g.addColorStop(0.7, 'rgba(14,7,3,0.85)'); g.addColorStop(1, 'rgba(14,7,3,0)');
  ctx.fillStyle = g; ctx.fillRect(bx - w, 0, w * 2, H);
  ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 4; i++) {
    const x = bx - 120 + i * 80, gg = ctx.createLinearGradient(x - 14, 0, x + 14, 0);
    gg.addColorStop(0, 'rgba(120,70,40,0)'); gg.addColorStop(0.5, 'rgba(120,70,40,0.22)'); gg.addColorStop(1, 'rgba(120,70,40,0)');
    ctx.fillStyle = gg; ctx.fillRect(x - 14, 0, 28, H);
  }
  ctx.restore();
}
function grain(t) {
  const f = Math.round(t * D.fps), tile = A.grain[f % 4];
  const ox = Math.floor(hash(f, 3) * 256), oy = Math.floor(hash(f, 4) * 256);
  ctx.save(); ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = 0.075;
  ctx.translate(-ox, -oy); ctx.fillStyle = ctx.createPattern(tile, 'repeat'); ctx.fillRect(0, 0, W + 256, H + 256);
  ctx.restore();
}

// ---------------------------------------------------------------- cover: the title card on the booth front
function cartouche(g, w, h, r) {
  g.beginPath();
  g.moveTo(r, 0); g.lineTo(w - r, 0); g.quadraticCurveTo(w - r * 0.35, h * 0.12, w, h / 2); g.quadraticCurveTo(w - r * 0.35, h * 0.88, w - r, h);
  g.lineTo(r, h); g.quadraticCurveTo(r * 0.35, h * 0.88, 0, h / 2); g.quadraticCurveTo(r * 0.35, h * 0.12, r, 0); g.closePath();
}
function buildCover() {
  const c = (coverCard = document.createElement('canvas')); c.width = 1000; c.height = 470;
  const g = c.getContext('2d');
  g.translate(10, 10);
  cartouche(g, 980, 450, 70); g.fillStyle = 'rgba(20,10,5,0.93)'; g.fill();
  g.save(); g.translate(16, 16); cartouche(g, 948, 418, 60); g.strokeStyle = 'rgba(226,166,74,0.85)'; g.lineWidth = 2.5; g.stroke(); g.restore();
  g.save(); g.translate(26, 26); cartouche(g, 928, 398, 54); g.strokeStyle = 'rgba(226,166,74,0.35)'; g.lineWidth = 1.5; g.stroke(); g.restore();
  g.fillStyle = 'rgba(226,166,74,0.55)';
  for (let x = 110; x <= 870; x += 26) { g.beginPath(); g.arc(x, 42, 2.6, 0, Math.PI * 2); g.arc(x, 408, 2.6, 0, Math.PI * 2); g.fill(); }
  for (const x of [62, 918]) {
    const p = new Path2D(); star(p, x, 225, 26, 12, 8, Math.PI / 8); dot(p, x, 225, 5);
    g.strokeStyle = 'rgba(226,166,74,0.8)'; g.lineWidth = 2; g.stroke(p);
  }
  g.textAlign = 'center'; g.direction = 'rtl'; g.textBaseline = 'alphabetic';
  g.font = `700 44px ${CAP_FONT}`; g.fillStyle = '#F2B347'; g.fillText(D.series, 490, 104);
  g.font = '700 150px "Aref Ruqaa"'; g.shadowColor = 'rgba(255,160,70,0.55)'; g.shadowBlur = 26; g.fillStyle = '#FFF0D6';
  const tw = g.measureText(D.title).width;
  if (tw > 820) R.warnings.push(`cover title too wide (${tw.toFixed(0)} px)`);
  g.fillText(D.title, 490, 268); g.shadowBlur = 0;
  g.strokeStyle = 'rgba(226,166,74,0.7)'; g.lineWidth = 2;
  g.beginPath(); g.moveTo(300, 318); g.lineTo(460, 318); g.moveTo(520, 318); g.lineTo(680, 318); g.stroke();
  g.fillStyle = 'rgba(226,166,74,0.9)'; g.beginPath(); g.moveTo(490, 306); g.lineTo(502, 318); g.lineTo(490, 330); g.lineTo(478, 318); g.closePath(); g.fill();
  g.font = `500 36px ${CAP_FONT}`; g.fillStyle = '#E8D2AE'; g.fillText(D.credit, 490, 386);
  const cw = g.measureText(D.credit).width; if (cw > 800) R.warnings.push('cover credit too wide');
}
function drawCover(t) {
  // the title card is pulled back from the screen: it grows, softens and is gone as the story starts
  const u = inv(0.8, 1.1, t), k = 1 + 0.3 * E.out2(u), a = 1 - E.in2(u);
  if (a <= 0.005) return;
  ctx.save(); ctx.globalAlpha = a; if (u > 0) ctx.filter = `blur(${(18 * E.out2(u)).toFixed(1)}px)`;
  ctx.translate(540, 1600); ctx.scale(k, k); ctx.drawImage(coverCard, -500, -235); ctx.restore();
}

// ---------------------------------------------------------------- captions: word by word, right to left, one phrase at a time
function buildGroups(words) {
  const out = [];
  // phrase breaks for this excerpt: at the full stops and at the speaker's sense units
  const breaksBefore = D.id === 'f09_sample' ? new Set([3, 5, 8, 11, 13, 14, 18, 22, 24, 27, 30, 33, 36]) : null;
  let cur = [];
  const flush = () => { if (cur.length) out.push(cur); cur = []; };
  words.forEach((w, i) => {
    if (cur.length) {
      const prev = words[i - 1];
      const brk = breaksBefore ? breaksBefore.has(i)
        : /[.؟?!]$/.test(prev.w) || w.s - prev.e >= 0.35 || cur.length >= 4 || (i > 1 && prev.w === words[i - 2].w && w.w !== prev.w);
      if (brk) flush();
    }
    cur.push({ ...w, i });
  });
  flush();
  const g = document.createElement('canvas').getContext('2d');
  g.direction = 'rtl';
  const measure = (ws, size) => {
    g.font = `800 ${size}px ${CAP_FONT}`;
    const widths = ws.map((w) => g.measureText(w.w).width), space = g.measureText(' ').width * 1.15;
    return { widths, space, total: widths.reduce((a, b) => a + b, 0) + space * (ws.length - 1) };
  };
  // one size for every phrase: the largest that fits the widest phrase
  let size = 72;
  while (size > 46 && out.some((ws) => measure(ws, size).total > CAP_MAX_W)) size -= 2;
  return out.map((ws, gi) => {
    const { widths, space, total } = measure(ws, size);
    if (total > CAP_MAX_W) R.warnings.push(`caption group ${gi} does not fit (${total.toFixed(0)} px)`);
    let x = 540 + total / 2;
    const items = ws.map((w, k) => { const it = { ...w, xr: x, width: widths[k] }; x -= widths[k] + space; return it; });
    const next = out[gi + 1], last = ws[ws.length - 1];
    const t1 = next ? Math.max(last.e + 0.02, Math.min(next[0].s - 0.02, last.e + 0.9)) : D.duration - 0.18;
    return { items, size, total, t0: ws[0].s - 0.1, t1 };
  }).map((g, gi, all) => (gi ? { ...g, t0: Math.max(g.t0, all[gi - 1].t1) } : g));
}
function plate(x, y, w, h) {
  const p = new Path2D(), r = h / 2;
  p.moveTo(x + r, y); p.lineTo(x + w - r, y); p.quadraticCurveTo(x + w - r * 0.2, y, x + w + 10, y + h / 2); p.quadraticCurveTo(x + w - r * 0.2, y + h, x + w - r, y + h);
  p.lineTo(x + r, y + h); p.quadraticCurveTo(x + r * 0.2, y + h, x - 10, y + h / 2); p.quadraticCurveTo(x + r * 0.2, y, x + r, y); p.closePath();
  return p;
}
function drawCaptions(t) {
  if (t < D.cover) return;
  const G = groups.find((g) => t >= g.t0 && t < g.t1);
  if (!G) return;
  const a = E.out3(clamp((t - G.t0) / 0.1)) * clamp((G.t1 - t) / 0.12);
  if (a <= 0.004) return;
  const h = G.size * 1.5 + 14, w = G.total + 96, x = 540 - w / 2, y = CAP_Y - h / 2;
  ctx.save();
  ctx.globalAlpha = a;
  const p = plate(x, y, w, h);
  ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 6;
  ctx.fillStyle = 'rgba(20,10,5,0.8)'; ctx.fill(p); ctx.shadowColor = 'transparent';
  ctx.save(); ctx.translate(540, CAP_Y); ctx.scale((w - 18) / w, (h - 14) / h); ctx.translate(-540, -CAP_Y);
  ctx.strokeStyle = 'rgba(226,166,74,0.6)'; ctx.lineWidth = 1.6; ctx.stroke(p); ctx.restore();
  ctx.fillStyle = 'rgba(226,166,74,0.75)';
  for (const sx of [x - 2, x + w + 2]) { ctx.beginPath(); ctx.moveTo(sx, CAP_Y - 7); ctx.lineTo(sx + 7, CAP_Y); ctx.lineTo(sx, CAP_Y + 7); ctx.lineTo(sx - 7, CAP_Y); ctx.closePath(); ctx.fill(); }
  ctx.font = `800 ${G.size}px ${CAP_FONT}`; ctx.direction = 'rtl'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
  for (const it of G.items) {
    const ra = clamp((t - it.s + 0.05) / 0.13);
    if (ra <= 0) continue;
    const speaking = t >= it.s - 0.05 && t < it.e + 0.04;
    ctx.globalAlpha = a * ra;
    ctx.filter = ra < 1 ? `blur(${(6 * (1 - ra)).toFixed(1)}px)` : 'none';
    ctx.fillStyle = speaking ? '#FFB547' : '#FFF0D8';
    ctx.fillText(it.w, it.xr, CAP_Y + G.size * 0.06);
  }
  ctx.restore();
}
function drawBrand(t) {
  const a = E.out2(inv(0.82, 1.0, t));
  if (a <= 0.004) return;
  ctx.save(); ctx.globalAlpha = a;
  ctx.font = '600 25px Montserrat'; ctx.direction = 'ltr';
  const tw = ctx.measureText(D.handle).width, w = 14 + 50 + 12 + tw + 22, x = 540 - w / 2, y = 46, h = 64;
  const p = new Path2D(); rrect(p, x, y, w, h, 32);
  ctx.fillStyle = 'rgba(20,10,5,0.62)'; ctx.fill(p);
  ctx.strokeStyle = 'rgba(226,166,74,0.55)'; ctx.lineWidth = 1.5; ctx.stroke(p);
  ctx.drawImage(logo, x + 9, y + 7, 50, 50);
  ctx.fillStyle = '#F3E3C6'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(D.handle, x + 14 + 50 + 10, y + h / 2 + 1);
  ctx.restore();
}
