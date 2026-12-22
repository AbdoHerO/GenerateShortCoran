// «سينما ثنائية ونصف الأبعاد» — Cinematic 2.5D multiplane style sample for the podcast reels.
// LOOK: painted multiplane planes under a slow dolly; warm forge #ff7a22 / ember #b3321a against dusk teal #24525f and
// deep blue #152638; window light #ffdcaa; rims #ffab55 (fire) and #a8d4dc (window); office grey #7b848c with screen
// cyan #8fe0ff; captions Tajawal 800 cream #fff3df, current word #ffc46a on a soft plate; title Aref Ruqaa 700;
// grain 7 % overlay, vignette 46 % at the corners. Text rule: this file types no sentence; it draws the render_data
// words, title, series, credit and handle exactly as given.
import { W, H, TAU, clamp, lerp, seg, ease, hash, n1, rgba, mixc, cv, blob, planeM, proj, setM, rrect } from './cine_cinematic_25d_paint.js';
import { forgeLayers, extLayers, officeLayers, FG, EX, OF, WALL_Z, OUT_Z, MID_Z, HEARTH_Z } from './cine_cinematic_25d_sets.js';
import { drawSmith, drawAnvil, drawHammer, drawTongs, drawWalker, drawOfficeMan, drawDoor, drawApronHung, drawClock, drawLaptop, drawPhone, drawDesk } from './cine_cinematic_25d_figs.js';

const R = (window.R = { ready: false, fontsOk: {}, warnings: [], init, renderAt });
let D, ctx, LF, LE, LO, figC, figX, heroC, heroX, tmpC, tmpX, bufC, bufX, lightC, lightX, light2C, light2X, vign, grains = [], brandC, coverPlate, groups = [], logo, TAU_T = null;
const ARF = '"Aref Ruqaa"', TAJ = '"Tajawal"', MON = '"Montserrat"';
const CAP_Y = 1510;

// ================================================================ init
async function init(data) {
  D = data;
  const c = document.getElementById('c');
  ctx = c.getContext('2d');
  const words = D.words.map((w) => w.w).join(' ');
  const specs = [
    [`800 84px ${TAJ}`, words], [`700 40px ${TAJ}`, D.series], [`500 34px ${TAJ}`, D.credit],
    [`700 150px ${ARF}`, D.title], [`500 26px ${MON}`, D.handle],
  ];
  await Promise.all(specs.map(([f, s]) => document.fonts.load(f, s)));
  for (const [f] of specs) R.fontsOk[f] = document.fonts.check(f, specs.find((s) => s[0] === f)[1]);
  logo = new Image();
  logo.src = 'brand/without_riyaa_logo_round.png';
  await logo.decode();
  figC = cv(W, H); figX = figC.getContext('2d');
  heroC = cv(W, H); heroX = heroC.getContext('2d');
  tmpC = cv(W, H); tmpX = tmpC.getContext('2d');
  bufC = cv(W, H); bufX = bufC.getContext('2d');
  lightC = cv(W / 2, H / 2); lightX = lightC.getContext('2d');
  light2C = cv(W / 2, H / 2); light2X = light2C.getContext('2d');
  LF = forgeLayers(); for (const k of ['out', 'mid', 'wall', 'hearth', 'floor', 'shafts', 'haze', 'fg']) LF[k].build();
  LE = extLayers(); for (const k of ['sky', 'mosque', 'far', 'alley2', 'alley1', 'ground', 'fg']) LE[k].build();
  LO = officeLayers(); for (const k of ['out', 'wall', 'fg']) LO[k].build();
  buildPost();
  buildCaptions();
  buildParticleClock();
  R.ready = true;
}

function buildPost() {
  vign = cv(W, H);
  const v = vign.getContext('2d');
  v.save();
  v.translate(W / 2, H * 0.47);
  v.scale(1, 1.55);
  const g = v.createRadialGradient(0, 0, 200, 0, 0, 760);
  g.addColorStop(0, 'rgba(6,4,3,0)');
  g.addColorStop(0.55, 'rgba(6,4,3,0.12)');
  g.addColorStop(1, 'rgba(6,4,3,0.62)');
  v.fillStyle = g;
  v.fillRect(-W, -H, 2 * W, 2 * H);
  v.restore();
  for (let k = 0; k < 6; k++) {
    const s = 360, gc = cv(s, s), gx = gc.getContext('2d'), img = gx.createImageData(s, s), d = img.data;
    for (let i = 0; i < s * s; i++) {
      const r = (hash(i, k, 91) + hash(i, k, 92) + hash(i, k, 93)) / 3;
      const vv = Math.round(clamp(128 + (r - 0.5) * 300, 0, 255));
      d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = vv;
      d[i * 4 + 3] = 255;
    }
    gx.putImageData(img, 0, 0);
    grains.push(gc);
  }
  // brand pill
  brandC = cv(280, 66);
  const b = brandC.getContext('2d');
  b.fillStyle = 'rgba(14,10,8,0.42)';
  rrect(b, 2, 2, 276, 62, 31);
  b.fill();
  b.strokeStyle = 'rgba(255,214,160,0.32)';
  b.lineWidth = 1.5;
  b.stroke();
  b.save();
  b.beginPath();
  b.arc(34, 33, 23, 0, TAU);
  b.clip();
  b.drawImage(logo, 11, 10, 46, 46);
  b.restore();
  b.font = `500 25px ${MON}`;
  b.fillStyle = '#f4ead9';
  b.textBaseline = 'middle';
  b.textAlign = 'left';
  b.fillText(D.handle, 66, 34);
  // cover plate (soft radial dark behind the title block)
  coverPlate = cv(W, 700);
  const cp = coverPlate.getContext('2d');
  cp.save();
  cp.translate(W / 2, 350);
  cp.scale(1.6, 0.62);
  const pg = cp.createRadialGradient(0, 0, 40, 0, 0, 420);
  pg.addColorStop(0, 'rgba(10,6,4,0.72)');
  pg.addColorStop(0.6, 'rgba(10,6,4,0.45)');
  pg.addColorStop(1, 'rgba(10,6,4,0)');
  cp.fillStyle = pg;
  cp.fillRect(-W, -500, 2 * W, 1000);
  cp.restore();
}

// ---------------------------------------------------------------- captions: 2–5 word phrases, break at full stops
function buildCaptions() {
  const ws = D.words;
  // phrase plan: break after a full stop; a one-word sentence joins its neighbour; long sentences split at 3–5 words
  const HINT = [[0, 4], [5, 7], [8, 10], [11, 12], [13, 17], [18, 21], [22, 23], [24, 26], [27, 29], [30, 32], [33, 35], [36, 38]];
  let plan = HINT;
  const ok = HINT[HINT.length - 1][1] === ws.length - 1 && HINT.every(([a, b], i) => b - a + 1 >= 2 && b - a + 1 <= 5 && (i === 0 || HINT[i - 1][1] + 1 === a));
  if (!ok) {
    plan = [];
    let a = 0;
    for (let i = 0; i < ws.length; i++) {
      const n = i - a + 1, stop = /[.!؟?]$/.test(ws[i].w);
      if ((stop && n >= 2) || n === 5 || i === ws.length - 1) { plan.push([a, i]); a = i + 1; }
    }
  }
  const m = ctx;
  groups = plan.map(([a, b], gi) => {
    const list = ws.slice(a, b + 1);
    let size = 84;
    m.font = `800 ${size}px ${TAJ}`;
    m.direction = 'rtl';
    const gap = () => size * 0.28;
    let widths = list.map((w) => m.measureText(w.w).width);
    let total = widths.reduce((s, v) => s + v, 0) + gap() * (list.length - 1);
    if (total > 840) {
      size = Math.max(56, Math.floor((size * 840) / total));
      m.font = `800 ${size}px ${TAJ}`;
      widths = list.map((w) => m.measureText(w.w).width);
      total = widths.reduce((s, v) => s + v, 0) + gap() * (list.length - 1);
    }
    let xr = W / 2 + total / 2;
    const pos = list.map((w, i) => { const r = xr; xr -= widths[i] + gap(); return r; });
    const plate = cv(total + 160, size * 1.6 + 80);
    const p = plate.getContext('2d');
    p.filter = 'blur(14px)';
    p.fillStyle = 'rgba(10,7,6,0.58)';
    rrect(p, 40, 40, total + 80, size * 1.6, size * 0.5);
    p.fill();
    return { words: list, widths, pos, size, total, plate, t0: list[0].s - 0.05, t1: 0 };
  });
  for (let i = 0; i < groups.length; i++) {
    const g = groups[i], last = g.words[g.words.length - 1];
    g.t1 = i + 1 < groups.length ? Math.min(groups[i + 1].t0 - 0.02, last.e + 0.85) : D.duration - 0.1;
  }
  for (const g of groups) if (g.total > 864) R.warnings.push('caption too wide: ' + g.words.map((w) => w.w).join(' '));
}

// particle clock: the sparks, embers, dust and flames slow nearly to a stop while the hammer hangs in the air
function speed(t) {
  return 1 - 0.9 * ease.io2(seg(t, 5.2, 5.75)) + 0.9 * ease.io2(seg(t, 9.35, 10.2));
}
function buildParticleClock() {
  const n = Math.ceil(D.duration * 240) + 2;
  TAU_T = new Float32Array(n);
  let acc = 0;
  for (let i = 1; i < n; i++) { acc += speed((i - 0.5) / 240) / 240; TAU_T[i] = acc; }
}
const ptime = (t) => { const f = clamp(t * 240, 0, TAU_T.length - 1.001), i = Math.floor(f); return lerp(TAU_T[i], TAU_T[i + 1], f - i); };

// ================================================================ world state (pure functions of t)
const STRIKES = [1.15, 1.85, 2.55, 3.25];
const P_HIGH = { hand: [112, -962], ang: -2.36, lean: -0.04, dy: 0, tilt: 0.12, lift: 10 };
const P_OVER = { hand: [100, -988], ang: -2.56, lean: -0.075, dy: -5, tilt: -0.05, lift: 15 };
const P_MID = { hand: [100, -760], ang: -1.75, lean: 0.0, dy: 0, tilt: 0.16, lift: 4 };
const P_HIT = { hand: [122, -505], ang: 0.7, lean: 0.13, dy: 8, tilt: 0.24, lift: 0 };
const P_ANT = { hand: [104, -488], ang: 0.88, lean: 0.18, dy: 18, tilt: 0.28, lift: 0 };
const P_LOW = { hand: [150, -730], ang: -0.5, lean: 0.06, dy: 4, tilt: 0.22, lift: 4 };
const P_PLACE = { hand: [252, -452], ang: 1.85, lean: 0.22, dy: 12, tilt: 0.34, lift: 0 };
const lp = (a, b, u) => ({ hand: [lerp(a.hand[0], b.hand[0], u), lerp(a.hand[1], b.hand[1], u)], ang: lerp(a.ang, b.ang, u), lean: lerp(a.lean, b.lean, u), dy: lerp(a.dy, b.dy, u), tilt: lerp(a.tilt, b.tilt, u), lift: lerp(a.lift, b.lift, u) });
function smithBase(t) {
  if (t < 1.0) return P_HIGH;
  if (t < 1.15) return lp(P_HIGH, P_HIT, ease.i3(seg(t, 1.0, 1.15)));
  if (t < 3.25) {
    const k = Math.floor((t - 1.15) / 0.7), u = t - (1.15 + 0.7 * k);
    if (u < 0.26) return lp(P_HIT, P_MID, ease.o3(u / 0.26));
    if (u < 0.34) return P_MID;
    return lp(P_MID, P_HIT, ease.i3((u - 0.34) / 0.36));
  }
  if (t < 3.85) return P_HIT;
  if (t < 4.22) return lp(P_HIT, P_ANT, ease.io2(seg(t, 3.85, 4.22)));
  if (t < 4.6) return lp(P_ANT, P_OVER, ease.o3(seg(t, 4.22, 4.6)));
  if (t < 4.95) return lp(P_OVER, P_HIGH, ease.io2(seg(t, 4.6, 4.95)));
  if (t < 10.55) return P_HIGH;
  if (t < 11.15) return lp(P_HIGH, P_LOW, ease.io2(seg(t, 10.55, 11.15)));
  if (t < 11.8) return lp(P_LOW, P_PLACE, ease.o3(seg(t, 11.15, 11.8)));
  return P_PLACE;
}
function smithPose(t) {
  const b = smithBase(t), ahead = smithBase(t + 0.07), behind = smithBase(Math.max(0, t - 0.06));
  const P = { ...b, hand: [...b.hand], tilt: ahead.tilt, lean: behind.lean, dy: behind.dy };
  P.lean += 0.006 * Math.sin(t * 1.9);
  P.lift += 2.5 * Math.sin(t * 1.9 + 0.5);
  // the call is heard: the head turns up toward the window first, the torso follows
  const lis = ease.o3(seg(t, 5.15, 5.6)) * (1 - ease.io2(seg(t, 10.3, 10.9)));
  const lis2 = ease.o3(seg(t, 5.28, 5.85)) * (1 - ease.io2(seg(t, 10.4, 11.0)));
  P.tilt -= 0.36 * lis;
  P.lean -= 0.035 * lis2;
  // the held hammer: a faint tremble; at «تنزل.» it dips a little and is held back up
  if (t > 4.95 && t < 10.55) P.ang += 0.008 * Math.sin(t * 9.3) * ease.io2(seg(t, 4.95, 5.6));
  const dip = Math.sin(Math.PI * seg(t, 8.72, 9.32));
  P.ang += 0.1 * dip;
  P.hand[0] += 8 * dip;
  P.hand[1] += 16 * dip;
  // released: the hammer rests beside the anvil, he straightens, hands at rest
  if (t >= 11.85) {
    const r = ease.io2(seg(t, 11.85, 12.4));
    P.ang = null;
    P.relax = true;
    P.hand = [lerp(P_PLACE.hand[0], 60, r), lerp(P_PLACE.hand[1], -470, r)];
    P.lean = lerp(P_PLACE.lean, 0.015, r) + 0.006 * Math.sin(t * 1.9);
    P.dy = lerp(P_PLACE.dy, 0, r);
    P.tilt = lerp(P_PLACE.tilt, 0.16, r);
  }
  const fr = ease.io2(seg(t, 11.95, 12.45));
  P.farHand = [lerp(150, -4, fr), lerp(-503, -468, fr)];
  P.tongs = fr < 0.02 ? [262, -377] : null;
  P.apron = t < 12.7;
  return P;
}
const fireLevel = (t) => (t < 19.6 ? lerp(1, 0.2, ease.o2(seg(t, 11.95, 12.65))) : 0.34);
const heatAt = (t) => (t < 19.6 ? lerp(1, 0.42, ease.o2(seg(t, 9.6, 12.6))) : 0.16);
const doorAt = (t) => (t < 19.6 ? 1.2 * ease.o3(seg(t, 13.14, 13.5)) : 1.2);
const apronSwing = (t) => (t < 12.9 ? 0.05 : 0.22 * Math.exp(-3.2 * (t - 12.9)) * Math.cos(9.5 * (t - 12.9)));

// ================================================================ shots: set, camera, focus (blur level per plane)
function shotAt(t) {
  const F0 = { rx: 540, ry: 960, cz: 0 };
  if (t < 3.7) {
    // cover key image, continuing as one shot into the wide forge (the first strike breaks the title)
    const K0 = { cx: 520 - 6 * t, cy: 1000, k: 0.93 };
    const u = seg(t, 1.0, 3.7), K1 = { cx: lerp(470, 515, u), cy: 985, k: 1.0 + 0.03 * u };
    const b = ease.io2(seg(t, 0.85, 2.0));
    let cx = lerp(K0.cx, K1.cx, b), cy = lerp(K0.cy, K1.cy, b);
    const k = lerp(K0.k, K1.k, b);
    for (const ts of STRIKES) if (t >= ts) { const a = t - ts; cy += 5 * Math.exp(-a * 26) * Math.sin(a * 95); cx += 2 * Math.exp(-a * 26) * Math.sin(a * 70); }
    return { id: t < 1 ? 'C0' : 'A1', set: 'forge', cam: { ...F0, cx, cy, k, cz: 0.04 * u }, foc: { out: 0.9, mid: 0.9, wall: 0.25, hearth: 0.15, floor: 0.25, fg: 0.5, hero: 0 } };
  }
  if (t < 6.4) {
    // medium low angle: anticipation and the raise, then the call: rack focus hammer -> minaret
    const u = seg(t, 3.7, 6.4), r = ease.io2(seg(t, 5.3, 6.05));
    return { id: 'A2', set: 'forge', cam: { ...F0, cx: lerp(560, 548, u), cy: lerp(800, 785, u), k: lerp(1.4, 1.5, ease.io2(u)), cz: 0.03 * u },
      foc: { out: lerp(1.6, 0, r), mid: lerp(1.6, 0.4, r), wall: lerp(0.9, 0.5, r), hearth: 1, floor: 1, fg: 1, hero: 10 * r } };
  }
  if (t < 9.5) {
    // the frozen moment: a slow push-in on the raised hammer; then a whip tilt down to the iron
    const u = ease.io2(seg(t, 6.4, 9.5)), w = ease.i3(seg(t, 9.36, 9.5));
    return { id: 'A3', set: 'forge', cam: { ...F0, cx: lerp(600, 614, u), cy: lerp(665, 618, u) + 300 * w, k: lerp(1.62, 1.88, u), cz: 0.07 * u },
      foc: { out: lerp(0.9, 1.4, ease.io2(seg(t, 6.4, 7.2))), mid: 1.4, wall: 0.9, hearth: 1, floor: 1, fg: 1, hero: 0 }, blurV: 70 * w };
  }
  if (t < 12.7) {
    // insert: the iron cooling on the anvil under the hammer that does not fall; pull back as it is set down beside
    const a = 1 - ease.o3(seg(t, 9.5, 9.68)), pb = ease.io2(seg(t, 10.85, 11.75)), dr = seg(t, 9.5, 12.7);
    const cx = lerp(lerp(752, 738, dr), lerp(622, 612, dr), pb), cy = lerp(1052, 942, pb) - 160 * a, k = lerp(2.55, 1.32, pb);
    return { id: t < 11.2 ? 'A4' : 'A5', set: 'forge', cam: { ...F0, cx, cy, k, cz: 0.02 * dr },
      foc: { out: 2, mid: 2, wall: lerp(1, 0.6, pb), hearth: lerp(1, 0.6, pb), floor: lerp(1, 0.3, pb), fg: 1, hero: 0 }, blurV: 55 * a };
  }
  if (t < 13.6) {
    // by the door: the apron is hung on its peg, the door opens onto the light, the camera goes into the light
    const u = seg(t, 12.7, 13.6), z = ease.i3(seg(t, 13.22, 13.6));
    return { id: 'A6', set: 'forge', cam: { ...F0, cx: lerp(lerp(1222, 1246, u), 1356, z), cy: lerp(lerp(898, 890, u), 1040, z), k: lerp(lerp(1.42, 1.48, u), 2.6, z), cz: 0 },
      foc: { out: lerp(1.2, 0.6, z), mid: lerp(1, 0.4, z), wall: 0.2, hearth: 1, floor: 0.4, fg: 1, hero: 0 } };
  }
  if (t < 14.6) {
    // outside: the alley at golden hour, he walks toward the mosque; whip pan out to today
    const u = seg(t, 13.6, 14.6), w = ease.i3(seg(t, 14.36, 14.6));
    return { id: 'A7', set: 'ext', cam: { rx: 540, ry: 960, cx: 540 + 18 * u + 760 * w, cy: lerp(975, 955, u), k: 1.0, cz: lerp(0, 0.3, ease.o2(u)) }, blurH: 120 * w };
  }
  if (t < 19.65) {
    const arrive = 1 - ease.o3(seg(t, 14.6, 14.86));
    if (t < 17.75) {
      const u = seg(t, 14.6, 17.75);
      return { id: 'B1', set: 'office', cam: { rx: 540, ry: 960, cx: lerp(505, 555, u) - 420 * arrive, cy: 960, k: 1.0, cz: 0.05 * u }, foc: { out: 0.6, wall: 0.7 }, blurH: 110 * arrive };
    }
    const u = seg(t, 17.75, 19.65);
    return { id: 'B2', set: 'office', cam: { rx: 540, ry: 960, cx: lerp(600, 596, u), cy: lerp(790, 780, u), k: lerp(1.55, 1.63, u), cz: 0.03 * u }, foc: { out: 1, wall: 0.25 }, dip: t > 19.55 ? 0.42 : 0 };
  }
  // back to the forge: the resting hammer is the hero, lit by the window shaft; he walks away beyond the doorway
  const u = seg(t, 19.65, 21.8), po = ease.io2(seg(t, 21.8, 22.62));
  // (re-staged for this shot: the anvil stands in front of the open doorway; heroDX moves the hero plane)
  return { id: 'D1', set: 'forge', cam: { ...F0, cx: lerp(1200, 1192, u) + 4 * po, cy: lerp(906, 900, u) + 16 * po, k: lerp(1.58, 1.63, u) - 0.16 * po, cz: -0.02 * po },
    foc: { out: 0.8, mid: 0.7, wall: 0.5, hearth: 0.5, floor: 0.4, fg: 0.6, hero: 0 }, heroDX: 487, midDX: 627, outDX: 2204 };
}

// ================================================================ drawing helpers
function rimPass(src, r, rims) {
  const x0 = clamp(Math.floor(r.x0), 0, W), y0 = clamp(Math.floor(r.y0), 0, H), x1 = clamp(Math.ceil(r.x1), 0, W), y1 = clamp(Math.ceil(r.y1), 0, H);
  const w = x1 - x0, h = y1 - y0;
  if (w < 4 || h < 4) return;
  const s = src.getContext('2d');
  s.setTransform(1, 0, 0, 1, 0, 0);
  for (const rm of rims) {
    if (rm.a <= 0.01) continue;
    tmpX.setTransform(1, 0, 0, 1, 0, 0);
    tmpX.globalCompositeOperation = 'source-over';
    tmpX.clearRect(0, 0, w + 4, h + 4);
    tmpX.drawImage(src, x0, y0, w, h, 0, 0, w, h);
    tmpX.globalCompositeOperation = 'source-in';
    tmpX.fillStyle = rm.col;
    tmpX.fillRect(0, 0, w, h);
    tmpX.globalCompositeOperation = 'destination-out';
    tmpX.drawImage(src, x0, y0, w, h, rm.dx, rm.dy, w, h);
    tmpX.globalCompositeOperation = 'source-over';
    s.globalCompositeOperation = 'source-atop';
    s.globalAlpha = rm.a;
    s.filter = `blur(${rm.blur ?? 1.5}px)`;
    s.drawImage(tmpC, 0, 0, w, h, x0, y0, w, h);
    s.filter = 'none';
    s.globalAlpha = 1;
    s.globalCompositeOperation = 'source-over';
  }
}
function figBox(m, o, sc, l = -230, r = 280, top = -1180, bot = 30) {
  return { x0: m.s * (o[0] + l * sc) + m.tx, x1: m.s * (o[0] + r * sc) + m.tx, y0: m.s * (o[1] + top * sc) + m.ty, y1: m.s * (o[1] + bot * sc) + m.ty };
}
function beginFig(m, o, sc) {
  figX.setTransform(1, 0, 0, 1, 0, 0);
  figX.clearRect(0, 0, W, H);
  figX.setTransform(m.s * sc, 0, 0, m.s * sc, m.s * o[0] + m.tx, m.s * o[1] + m.ty);
}
function backlit(fx) {
  fx.setTransform(1, 0, 0, 1, 0, 0);
  fx.globalCompositeOperation = 'source-atop';
  fx.fillStyle = 'rgba(46,38,64,0.5)';
  fx.fillRect(0, 0, W, H);
  fx.globalCompositeOperation = 'source-over';
}
function lightBegin() {
  lightX.setTransform(1, 0, 0, 1, 0, 0);
  lightX.clearRect(0, 0, W / 2, H / 2);
  lightX.setTransform(0.5, 0, 0, 0.5, 0, 0);
  lightX.globalCompositeOperation = 'source-over';
  return lightX;
}
function lightFlush(x, blur = 9) {
  light2X.setTransform(1, 0, 0, 1, 0, 0);
  light2X.clearRect(0, 0, W / 2, H / 2);
  light2X.filter = `blur(${blur}px)`;
  light2X.drawImage(lightC, 0, 0);
  light2X.filter = 'none';
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.globalCompositeOperation = 'screen';
  x.drawImage(light2C, 0, 0, W, H);
  x.globalCompositeOperation = 'source-over';
}
function flick(tau) { return 0.88 + 0.12 * n1(tau * 7.3, 3) + 0.05 * Math.sin(tau * 23); }

function drawFire(x, cam, tau, F) {
  const m = planeM(cam, HEARTH_Z);
  setM(x, m);
  const [fx, fy] = FG.fire;
  x.globalCompositeOperation = 'lighter';
  blob(x, fx, fy - 14, 140, 24, '#ff5a1a', 0.75 * F);
  for (let i = 0; i < 10; i++) {
    const a = 0.4 + 0.6 * n1(tau * 3 + i * 7, 50 + i);
    blob(x, fx + (hash(i, 61) - 0.5) * 210, fy - 16 + (hash(i, 62) - 0.5) * 16, 26 + hash(i, 63) * 26, 8, '#ffb24a', 0.55 * a * F);
  }
  // two layers of tongues: wide orange outer flames, narrow bright inner ones; tips lick and curl
  for (const [layer, nT, wMul, hMul, c0, c1, aMul] of [[0, 8, 1.35, 1.0, '255,170,70', '255,70,20', 0.5], [1, 7, 0.7, 0.72, '255,246,200', '255,170,60', 0.75]]) {
    for (let i = 0; i < nT; i++) {
      const sd = 70 + i + layer * 20;
      const h = (55 + 175 * n1(tau * (2.1 + layer * 0.6) + i * 3.1, sd)) * F * hMul * (0.6 + 0.4 * hash(i, 71 + layer));
      if (h < 8) continue;
      const bx = fx + (i - (nT - 1) / 2) * (layer ? 26 : 30) + 6 * Math.sin(tau * 2.6 + i * 1.3);
      const sw = 34 * (n1(tau * 3.1 + i * 1.7, 80 + sd) - 0.5) * 2, w = (16 + hash(i, 72 + layer) * 14) * wMul;
      const curl = 18 * Math.sin(tau * 4.2 + i * 2.3);
      const g = x.createLinearGradient(0, fy - 14, 0, fy - h);
      g.addColorStop(0, `rgba(${c0},${aMul * F})`);
      g.addColorStop(0.45, `rgba(${c1},${aMul * 0.7 * F})`);
      g.addColorStop(1, `rgba(${c1},0)`);
      x.fillStyle = g;
      x.beginPath();
      x.moveTo(bx - w, fy - 12);
      x.bezierCurveTo(bx - w * 1.1, fy - h * 0.35, bx + sw * 0.3 - w * 0.6 + curl * 0.3, fy - h * 0.62, bx + sw + curl, fy - h);
      x.bezierCurveTo(bx + sw * 0.5 + w * 0.2, fy - h * 0.6, bx + w * 1.1, fy - h * 0.3, bx + w, fy - 12);
      x.closePath();
      x.fill();
    }
  }
  // glowing coal lumps in the bed
  for (let i = 0; i < 16; i++) {
    const cx2 = fx + (hash(i, 91) - 0.5) * 220, cy2 = fy - 14 + (hash(i, 92) - 0.5) * 18;
    blob(x, cx2, cy2, 14 + hash(i, 93) * 12, 7, '#ffcf60', (0.35 + 0.4 * n1(tau * 2 + i, 95)) * F);
  }
  blob(x, fx, fy - 60, 420, 330, '#ff7a22', 0.2 * F);
  x.globalCompositeOperation = 'source-over';
}

function embers(x, cam, tau, F) {
  const m = planeM(cam, 1.22);
  setM(x, m);
  x.globalCompositeOperation = 'lighter';
  const P = 0.05, base = Math.floor(tau / P), [fx, fy] = FG.fire;
  for (let j = 0; j < 80; j++) {
    const idx = base - j, age = tau - idx * P, h1 = hash(idx, 1), h2 = hash(idx, 2), h3 = hash(idx, 3);
    const life = 1.8 + h1 * 2.2;
    if (age < 0 || age > life || h3 > 0.25 + 0.75 * F) continue;
    const room = h2 < 0.5;
    const vx = room ? 25 + h3 * 120 : (h3 - 0.5) * 50, vy = room ? 35 + h1 * 80 : 120 + h2 * 140;
    const px = fx + (h3 - 0.5) * 170 + vx * age + 22 * Math.sin(age * 2.1 + idx), py = fy - 30 - vy * age + 10 * Math.sin(age * 3 + idx * 2);
    const a = (1 - age / life) * Math.min(1, age / 0.15);
    x.strokeStyle = `rgba(255,${150 + Math.round(60 * (1 - age / life))},70,${0.9 * a})`;
    x.lineWidth = 2.6 + h1 * 2;
    x.beginPath();
    x.moveTo(px, py);
    x.lineTo(px - vx * 0.035 - 2, py + vy * 0.035 + 2);
    x.stroke();
    if (h1 > 0.6) blob(x, px, py, 9, 9, '#ff9a3a', 0.35 * a);
  }
  x.globalCompositeOperation = 'source-over';
}

function beamI(u, v) {
  let best = 0;
  for (const b of LF.beams) {
    const dx = u - b.s[0], dy = v - b.s[1], along = dx * b.d[0] + dy * b.d[1];
    if (along < 0 || along > b.len) continue;
    const across = Math.abs(dx * -b.d[1] + dy * b.d[0]), half = b.w0 * (1 + 1.6 * (along / b.len));
    const i = clamp(1 - across / half, 0, 1) * (1 - along / b.len) * b.a;
    if (i > best) best = i;
  }
  return best;
}
function dust(x, cam, tau, A) {
  const m = planeM(cam, 1.2);
  setM(x, m);
  x.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 220; i++) {
    let u = -260 + hash(i, 11) * 1150 + 10 * tau * (hash(i, 13) - 0.35) + 16 * Math.sin(tau * 0.37 + i);
    let v = 420 + hash(i, 12) * 980 + 8 * Math.sin(tau * 0.31 + i * 1.3) - tau * 3 * hash(i, 14);
    u = -260 + ((((u + 260) % 1150) + 1150) % 1150);
    v = 420 + ((((v - 420) % 980) + 980) % 980);
    const I = beamI(u, v);
    if (I < 0.04) continue;
    const a = I * (0.55 + 0.45 * Math.sin(tau * 1.3 + i * 2.1)) * A;
    x.fillStyle = `rgba(255,232,196,${clamp(a, 0, 1)})`;
    x.beginPath();
    x.arc(u, v, 1.4 + hash(i, 15) * 2.4, 0, TAU);
    x.fill();
  }
  x.globalCompositeOperation = 'source-over';
}

function strikeFX(x, cam, t) {
  const m = planeM(cam, 1);
  setM(x, m);
  x.globalCompositeOperation = 'lighter';
  const o = [FG.smith[0] + 265, FG.smith[1] - 384];
  for (const ts of STRIKES) {
    const age = t - ts;
    if (age < 0 || age > 0.95) continue;
    if (age < 0.12) blob(x, o[0], o[1], 110, 70, '#fff0c0', 0.9 * (1 - age / 0.12));
    for (let i = 0; i < 44; i++) {
      const h1 = hash(i, ts * 100, 1), h2 = hash(i, ts * 100, 2), h3 = hash(i, ts * 100, 3);
      const life = 0.3 + h3 * 0.6;
      if (age > life) continue;
      const ang = -Math.PI / 2 + (h1 - 0.5) * 2.9, sp = 380 + h2 * 900;
      const P = (a) => [o[0] + Math.cos(ang) * sp * a * (1 - 0.5 * a), o[1] + Math.sin(ang) * sp * a * (1 - 0.5 * a) + 900 * a * a];
      const p1 = P(age), p0 = P(Math.max(0, age - 0.03)), k = age / life;
      x.strokeStyle = `rgba(255,${Math.round(240 - 110 * k)},${Math.round(170 - 140 * k)},${1 - k})`;
      x.lineWidth = 3.2 - 1.6 * k;
      x.beginPath();
      x.moveTo(p0[0], p0[1]);
      x.lineTo(p1[0], p1[1]);
      x.stroke();
    }
  }
  x.globalCompositeOperation = 'source-over';
}

function lightSmith(F, fl) {
  return { warm: '#ff9446', warmA: clamp(0.12 + 0.88 * F * fl, 0, 1), cool: '#a8d4dc', coolA: 0.55, amb: '#1a2a30' };
}

// ================================================================ the forge
function drawForge(x, t, sh) {
  const cam = sh.cam, f = sh.foc, tau = ptime(t), F = fireLevel(t), fl = flick(tau), th = doorAt(t);
  const Fl = F * fl;
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.fillStyle = '#0d0a09';
  x.fillRect(0, 0, W, H);
  LF.out.draw(x, sh.outDX ? { ...cam, cx: cam.cx + sh.outDX } : cam, f.out);
  // takbir: the minaret lantern lights up (sound and light only)
  const lamp = ease.o3(seg(t, 5.06, 5.3)) * (1 - 0.6 * ease.io2(seg(t, 7.2, 9.0)));
  if (lamp > 0.01 && t < 10) {
    const mo = planeM(cam, OUT_Z);
    setM(x, mo);
    x.globalCompositeOperation = 'lighter';
    blob(x, LF.out.lantern[0], LF.out.lantern[1], 26, 26, '#fff2cc', 0.95 * lamp, 0, 0.5);
    blob(x, LF.out.lantern[0], LF.out.lantern[1], 120, 120, '#ffc070', 0.5 * lamp);
    x.globalCompositeOperation = 'source-over';
  }
  const camMid = sh.midDX ? { ...cam, cx: cam.cx + sh.midDX } : cam;
  LF.mid.draw(x, camMid, f.mid);
  // D1: far down the alley, he walks on toward the mosque (seen from behind, small)
  if (sh.id === 'D1') {
    const mm = planeM(camMid, MID_Z), u = seg(t, 19.65, 22.62);
    figX.setTransform(1, 0, 0, 1, 0, 0);
    figX.clearRect(0, 0, W, H);
    const o = [lerp(966, 971, u), lerp(1052, 1036, u)], sc = lerp(0.185, 0.165, u);
    figX.setTransform(mm.s * sc, 0, 0, mm.s * sc, mm.s * o[0] + mm.tx, mm.s * o[1] + mm.ty);
    drawWalker(figX, t * 5.6, { warm: '#ffcf8a', warmA: 0.15, cool: '#8a86a8', coolA: 0.3, amb: '#2a2838' });
    backlit(figX);
    rimPass(figC, figBox(mm, o, sc, -200, 200, -950, 20), [{ dx: 3, dy: 0, col: '#ffd890', a: 0.9 }, { dx: -3, dy: 0, col: '#ffd890', a: 0.9 }, { dx: 0, dy: 3, col: '#ffe8b0', a: 0.8 }]);
    x.setTransform(1, 0, 0, 1, 0, 0);
    x.filter = 'blur(1px)';
    x.drawImage(figC, 0, 0);
    x.filter = 'none';
  }
  // wall; the floor plane is drawn after it with a feathered top edge over the wall base
  LF.wall.draw(x, cam, f.wall, [['dark', 1], ['lit', Fl]]);
  const mw = planeM(cam, WALL_Z);
  setM(x, mw);
  // door leaf, light leaking through its gaps while closed
  const eye = [(W / 2 - mw.tx) / mw.s, (H * 0.47 - mw.ty) / mw.s];
  const dl = drawDoor(x, FG.door, th, eye, 0.3 + 0.7 * th);
  if (th < 0.06) {
    x.globalCompositeOperation = 'lighter';
    x.fillStyle = 'rgba(255,190,110,0.85)';
    x.fillRect(FG.door.x0 - 2, FG.door.y0, 4, FG.door.y1 - FG.door.y0);
    x.fillRect(FG.door.x0, FG.door.y1 - 3, FG.door.x1 - FG.door.x0, 4);
    blob(x, FG.door.x0, (FG.door.y0 + FG.door.y1) / 2, 30, 300, '#ffb060', 0.35);
    x.globalCompositeOperation = 'source-over';
  }
  if (t >= 12.7) drawApronHung(x, FG.peg, 0.62, apronSwing(t), { warm: '#ff9446', warmA: 0.15 + 0.4 * Fl, cool: '#ffc27a', coolA: 0.25 + 0.4 * th, amb: '#1a2a30' });
  LF.floor.draw(x, cam, f.floor, [['dark', 1], ['lit', Fl]]);
  LF.hearth.draw(x, cam, f.hearth, [['dark', 1], ['lit', Fl]]);
  drawFire(x, cam, tau, F);
  // A6: he hangs the apron and opens the door (figure standing just in front of the wall)
  if (sh.id === 'A6') drawSmithAtDoor(x, t, cam, th, dl);
  // haze drifting under the beams
  LF.haze.draw(x, { ...cam, cx: cam.cx - tau * 7 }, 0, null, 0.55, 'screen');
  // light shafts (screen) and dust motes in them
  const sA = sh.id === 'D1' ? 0 : 1;
  LF.shafts.draw(x, cam, 0, null, 0.42 * sA, 'screen');
  dust(x, cam, tau, 0.95 * sA);
  // door light: spill on the floor and rays into the room
  if (th > 0.02) doorLight(x, cam, th, t);
  embers(x, cam, tau, F);
  // ---- hero plane: stump, anvil, iron, hammer, the smith (rim lit), rendered together for depth of field
  heroX.setTransform(1, 0, 0, 1, 0, 0);
  heroX.clearRect(0, 0, W, H);
  const mh = planeM(cam, 1), o = [FG.smith[0] + (sh.heroDX || 0), FG.smith[1]];
  heroX.setTransform(mh.s, 0, 0, mh.s, mh.s * o[0] + mh.tx, mh.s * o[1] + mh.ty);
  // contact shadows
  blob(heroX, 300, 2, 230, 22, '#000000', 0.55);
  if (sh.id !== 'A6' && sh.id !== 'D1') blob(heroX, 10, 0, 150, 18, '#000000', 0.55);
  const Lt = lightSmith(F, fl);
  const LtA = sh.id === 'D1' ? { warm: '#ffe4b0', warmA: 1, cool: '#ffb070', coolA: 0.7, amb: '#1a2a30' } : Lt;
  drawAnvil(heroX, LtA, heatAt(t), t);
  const P = smithPose(t);
  if (P.ang == null) {
    drawHammer(heroX, P_PLACE.hand, P_PLACE.ang, LtA);
    if (!P.tongs) drawTongs(heroX, [150, -372], [262, -377], LtA, false);
  }
  if (t < 12.7) {
    beginFig(mh, o, 1);
    drawSmith(figX, P, Lt);
    rimPass(figC, figBox(mh, o, 1), [
      { dx: 7 * mh.s, dy: 0, col: '#ffb060', a: clamp(0.25 + 0.75 * Fl, 0, 1), blur: 2 },
      { dx: -5 * mh.s, dy: 4 * mh.s, col: '#cfe6ea', a: 0.55, blur: 1.5 },
    ]);
    heroX.setTransform(1, 0, 0, 1, 0, 0);
    heroX.drawImage(figC, 0, 0);
  }
  // hot iron glow
  const ht = heatAt(t);
  heroX.setTransform(mh.s, 0, 0, mh.s, mh.s * o[0] + mh.tx, mh.s * o[1] + mh.ty);
  heroX.globalCompositeOperation = 'lighter';
  blob(heroX, 304, -378, 170, 80, '#ff7a26', 0.55 * ht * ht);
  blob(heroX, 304, -378, 80, 22, '#ffd080', 0.5 * ht * ht);
  heroX.globalCompositeOperation = 'source-over';
  x.setTransform(1, 0, 0, 1, 0, 0);
  if (f.hero > 0.4) x.filter = `blur(${f.hero.toFixed(1)}px)`;
  x.drawImage(heroC, 0, 0);
  x.filter = 'none';
  strikeFX(x, cam, t);
  if (sh.id === 'D1') {
    heroShaft(x, cam, t, sh.heroDX);
    // the hero: a warm key pooled on the hammer head and handle, with a bright edge on the steel
    setM(x, mh);
    x.transform(1, 0, 0, 1, o[0], o[1]);
    x.globalCompositeOperation = 'lighter';
    blob(x, 214, -330, 120, 150, '#ffb868', 0.22, -0.3);
    blob(x, 200, -270, 70, 40, '#ffd9a0', 0.3);
    x.globalCompositeOperation = 'source-over';
    const hd = [P_PLACE.hand[0] + Math.cos(P_PLACE.ang) * 190, P_PLACE.hand[1] + Math.sin(P_PLACE.ang) * 190];
    x.strokeStyle = 'rgba(255,236,200,0.85)';
    x.lineWidth = 3;
    x.beginPath();
    x.moveTo(hd[0] - 30, hd[1] - 19);
    x.lineTo(hd[0] + 22, hd[1] - 21);
    x.stroke();
    x.strokeStyle = 'rgba(255,214,150,0.7)';
    x.lineWidth = 2.5;
    const dd = [Math.cos(P_PLACE.ang), Math.sin(P_PLACE.ang)], nn = [-dd[1], dd[0]];
    x.beginPath();
    x.moveTo(P_PLACE.hand[0] + nn[0] * 6 - dd[0] * 18, P_PLACE.hand[1] + nn[1] * 6 - dd[1] * 18);
    x.lineTo(hd[0] + nn[0] * 6 - dd[0] * 44, hd[1] + nn[1] * 6 - dd[1] * 44);
    x.stroke();
  }
  LF.fg.draw(x, cam, f.fg);
  // fire bloom over everything
  const mfire = planeM(cam, HEARTH_Z), [bx, by] = proj(mfire, FG.fire[0], FG.fire[1] - 40);
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.globalCompositeOperation = 'lighter';
  blob(x, bx, by, 520 * mfire.s, 420 * mfire.s, '#ff7a22', 0.13 * Fl);
  x.globalCompositeOperation = 'source-over';
  if (t > 5.0 && t < 8.6) takbirFX(x, t, cam);
  if (sh.id === 'D1') {
    x.setTransform(1, 0, 0, 1, 0, 0);
    const g = x.createRadialGradient(560, 1100, 250, 560, 1050, 1150);
    g.addColorStop(0, 'rgba(8,5,4,0)');
    g.addColorStop(1, 'rgba(8,5,4,0.66)');
    x.fillStyle = g;
    x.fillRect(0, 0, W, H);
  }
}

function drawSmithAtDoor(x, t, cam, th, dl) {
  const Z = 1.5, m = planeM(cam, Z), mw = planeM(cam, WALL_Z), sc = 1 / Z;
  const step = 60 * ease.io2(seg(t, 13.3, 13.6));
  const o = [752 + step, 900 + 500 / Z];
  const toLocal = (wp) => { const [X, Y] = proj(mw, wp[0], wp[1]); return [((X - m.tx) / m.s - o[0]) / sc, ((Y - m.ty) / m.s - o[1]) / sc]; };
  const peg = toLocal([FG.peg[0], FG.peg[1] + 14]), ring = toLocal(dl.ring), rest = [70, -462];
  let hand;
  if (t < 12.9) hand = peg;
  else if (t < 13.06) hand = [lerp(peg[0], rest[0], ease.io2(seg(t, 12.9, 13.06))), lerp(peg[1], rest[1], ease.io2(seg(t, 12.9, 13.06)))];
  else if (t < 13.16) hand = [lerp(rest[0], ring[0], ease.o3(seg(t, 13.06, 13.16))), lerp(rest[1], ring[1], ease.o3(seg(t, 13.06, 13.16)))];
  else if (t < 13.3) hand = ring;
  else hand = [lerp(ring[0], rest[0], ease.io2(seg(t, 13.3, 13.46))), lerp(ring[1], rest[1], ease.io2(seg(t, 13.3, 13.46)))];
  const pull = ease.sine(seg(t, 13.14, 13.45));
  const P = { hand, ang: null, relax: true, lean: 0.03 - 0.07 * pull + 0.006 * Math.sin(t * 1.9), tilt: 0.02, lift: t < 12.9 ? 8 : 0, dy: 0, farHand: [-6, -468], tongs: null, apron: false, walk: t > 13.3 ? (t - 13.3) * 6 : null };
  beginFig(m, o, sc);
  const out = 0.25 + 0.75 * th / 1.2;
  drawSmith(figX, P, { warm: '#ff9446', warmA: 0.3, cool: '#ffc27a', coolA: 0.3 + 0.5 * out, amb: '#1a2a30' });
  rimPass(figC, figBox(m, o, sc), [{ dx: -6 * m.s * sc, dy: 2, col: '#ffd08a', a: clamp(out, 0, 1), blur: 2 }, { dx: 5 * m.s * sc, dy: 0, col: '#ff9a50', a: 0.35, blur: 2 }]);
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.drawImage(figC, 0, 0);
}

function doorLight(x0, cam, th, t) {
  const mw = planeM(cam, WALL_Z), D0 = FG.door, k = clamp(th / 1.2, 0, 1);
  const [ax, ay] = proj(mw, D0.x0, D0.y1), [bx2, by2] = proj(mw, D0.x1, D0.y1), [tx, ty] = proj(mw, (D0.x0 + D0.x1) / 2, D0.y0);
  const x = lightBegin();
  // spill on the floor, reaching toward the camera and to the left (sun beyond the door, to the right)
  const len = 560 * mw.s;
  const g = x.createLinearGradient(0, ay, 0, ay + len);
  g.addColorStop(0, `rgba(255,206,140,${0.55 * k})`);
  g.addColorStop(1, 'rgba(255,190,120,0)');
  x.fillStyle = g;
  x.beginPath();
  x.moveTo(ax, ay);
  x.lineTo(bx2, by2);
  x.lineTo(bx2 - 160 * mw.s, ay + len);
  x.lineTo(ax - 520 * mw.s, ay + len);
  x.closePath();
  x.fill();
  // rays from the doorway
  for (let i = 0; i < 4; i++) {
    const u0 = 0.15 + i * 0.22, sx = lerp(ax, bx2, u0), sy = lerp(ty, ay, 0.15 + 0.2 * hash(i, 5));
    const gg = x.createLinearGradient(sx, sy, sx - 700 * mw.s, sy + 760 * mw.s);
    gg.addColorStop(0, `rgba(255,214,150,${(0.16 + 0.05 * Math.sin(t * 1.3 + i)) * k})`);
    gg.addColorStop(1, 'rgba(255,200,140,0)');
    x.fillStyle = gg;
    x.beginPath();
    x.moveTo(sx - 30 * mw.s, sy);
    x.lineTo(sx + 30 * mw.s, sy);
    x.lineTo(sx - 600 * mw.s, sy + 820 * mw.s);
    x.lineTo(sx - 860 * mw.s, sy + 760 * mw.s);
    x.closePath();
    x.fill();
  }
  blob(x, (ax + bx2) / 2, (ty + ay) / 2, (bx2 - ax) * 0.9, (ay - ty) * 0.7, '#ffcf8a', (t > 19.6 ? 0.16 : 0.35) * k);
  lightFlush(x0, 8);
}

// final shot: a shaft from the window lands on the resting hammer (the hero), with a warm pool on the stump
function heroShaft(x, cam, t, dx0 = 0) {
  const mw = planeM(cam, WALL_Z), mh = planeM(cam, 1);
  const [wx, wy] = proj(mw, FG.win.cx + 40, FG.win.cy + 60);
  const hp = [FG.smith[0] + dx0 + 205, FG.smith[1] - 300];
  const [hx, hy] = proj(mh, hp[0], hp[1]);
  const dx = hx - wx, dy = hy - wy, L = Math.hypot(dx, dy), n = [-dy / L, dx / L];
  const ex = wx + dx * 1.25, ey = wy + dy * 1.25, w0 = 60 * mw.s, w1 = 170 * mh.s;
  const breathe = 0.92 + 0.08 * Math.sin(t * 1.4);
  const x0 = x;
  x = lightBegin();
  for (const [k, a] of [[1.05, 0.13], [0.66, 0.22], [0.36, 0.3]]) {
    const g = x.createLinearGradient(wx, wy, ex, ey);
    g.addColorStop(0, `rgba(255,226,170,${a * breathe})`);
    g.addColorStop(0.75, `rgba(255,214,150,${a * 0.8 * breathe})`);
    g.addColorStop(1, 'rgba(255,200,140,0)');
    x.fillStyle = g;
    x.beginPath();
    x.moveTo(wx + n[0] * w0 * k, wy + n[1] * w0 * k);
    x.lineTo(ex + n[0] * w1 * k, ey + n[1] * w1 * k);
    x.lineTo(ex - n[0] * w1 * k, ey - n[1] * w1 * k);
    x.lineTo(wx - n[0] * w0 * k, wy - n[1] * w0 * k);
    x.closePath();
    x.fill();
  }
  blob(x, hx, hy + 30 * mh.s, 230 * mh.s, 80 * mh.s, '#ffd79a', 0.6 * breathe);
  lightFlush(x0, 6);
  x = x0;
  x.setTransform(1, 0, 0, 1, 0, 0);
  // dust motes turning slowly in this beam
  x.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 70; i++) {
    const u = (hash(i, 31) + t * 0.012 * (0.5 + hash(i, 32))) % 1, v = (hash(i, 33) - 0.5) * 2;
    const px = wx + dx * u * 1.15 + n[0] * v * lerp(w0, w1, u) * 0.8 + 6 * Math.sin(t * 0.7 + i), py = wy + dy * u * 1.15 + n[1] * v * lerp(w0, w1, u) * 0.8;
    x.fillStyle = `rgba(255,236,200,${0.5 * (1 - Math.abs(v)) * (0.6 + 0.4 * Math.sin(t * 1.5 + i))})`;
    x.beginPath();
    x.arc(px, py, 1.5 + 2 * hash(i, 34), 0, TAU);
    x.fill();
  }
  x.globalCompositeOperation = 'source-over';
}

// the call to prayer as sound and light: rings of warm light from the minaret, an anamorphic streak, a warm wash
function takbirFX(x, t, cam) {
  const mo = planeM(cam, OUT_Z), [lx, ly] = proj(mo, LF.out.lantern[0], LF.out.lantern[1]);
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.globalCompositeOperation = 'screen';
  for (const t0 of [5.12, 5.66, 6.2]) {
    const u = (t - t0) / 1.9;
    if (u < 0 || u > 1) continue;
    const r = 30 + ease.o2(u) * 2100, wd = 140 + u * 560, a = 0.4 * Math.pow(1 - u, 1.3);
    const g = x.createRadialGradient(lx, ly, Math.max(0, r - wd), lx, ly, r + wd * 0.35);
    g.addColorStop(0, 'rgba(255,200,130,0)');
    g.addColorStop(0.5, `rgba(255,206,140,${a * 0.45})`);
    g.addColorStop(0.82, `rgba(255,236,196,${a})`);
    g.addColorStop(1, 'rgba(255,236,196,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, W, H);
  }
  // anamorphic flare through the lantern light
  const fa = ease.o3(seg(t, 5.1, 5.45)) * (1 - ease.io2(seg(t, 6.6, 8.4))) * (0.9 + 0.1 * Math.sin(t * 6));
  if (fa > 0.01) {
    x.save();
    x.translate(lx, ly);
    x.scale(1, 0.012);
    let g = x.createRadialGradient(0, 0, 0, 0, 0, 980);
    g.addColorStop(0, `rgba(255,244,214,${0.9 * fa})`);
    g.addColorStop(0.3, `rgba(255,214,160,${0.35 * fa})`);
    g.addColorStop(1, 'rgba(255,200,140,0)');
    x.fillStyle = g;
    x.fillRect(-980, -980, 1960, 1960);
    x.restore();
    x.save();
    x.translate(lx, ly);
    x.scale(1, 0.06);
    g = x.createRadialGradient(0, 0, 0, 0, 0, 700);
    g.addColorStop(0, `rgba(150,214,226,${0.22 * fa})`);
    g.addColorStop(1, 'rgba(150,214,226,0)');
    x.fillStyle = g;
    x.fillRect(-700, -700, 1400, 1400);
    x.restore();
    // ghosts along the line through the frame centre
    for (const [kk, rr, col] of [[1.35, 34, '255,210,150'], [1.8, 60, '160,220,230'], [2.3, 22, '255,226,180']]) {
      const gx = lerp(lx, W / 2, kk), gy = lerp(ly, H * 0.5, kk);
      const gg = x.createRadialGradient(gx, gy, 0, gx, gy, rr);
      gg.addColorStop(0, `rgba(${col},0)`);
      gg.addColorStop(0.75, `rgba(${col},${0.1 * fa})`);
      gg.addColorStop(1, `rgba(${col},0)`);
      x.fillStyle = gg;
      x.fillRect(gx - rr, gy - rr, 2 * rr, 2 * rr);
    }
  }
  // warm wash; it peaks on the cut into the frozen shot
  const wash = 0.08 * ease.o2(seg(t, 5.15, 5.8)) * (1 - seg(t, 7.0, 8.6)) + 0.3 * Math.exp(-Math.pow((t - 6.4) / 0.11, 2));
  if (wash > 0.005) {
    x.fillStyle = `rgba(255,196,128,${wash})`;
    x.fillRect(0, 0, W, H);
  }
  x.globalCompositeOperation = 'source-over';
}

// ================================================================ the alley at golden hour
function drawExt(x, t, sh) {
  const cam = sh.cam;
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.fillStyle = '#4a3a40';
  x.fillRect(0, 0, W, H);
  LE.sky.draw(x, cam, 0);
  birds(x, cam, t);
  LE.mosque.draw(x, cam, 0);
  LE.far.draw(x, cam, 0.3);
  LE.ground.draw(x, cam, 0);
  LE.alley2.draw(x, cam, 0.4);
  // the walker, from behind, toward the mosque; long shadow toward us
  const u = seg(t, 13.6, 14.6), Z = lerp(2.55, 3.15, u), m = planeM(cam, Z);
  const o = [lerp(560, 548, u), EX.vp[1] + EX.G / Z], sc = 1 / Z;
  setM(x, m);
  x.save();
  x.translate(o[0], o[1]);
  x.scale(sc, sc);
  x.globalCompositeOperation = 'multiply';
  x.fillStyle = 'rgba(40,30,50,0.55)';
  x.beginPath();
  x.moveTo(-50, 0);
  x.lineTo(50, 0);
  x.lineTo(-260, 760);
  x.lineTo(-470, 720);
  x.closePath();
  x.fill();
  x.restore();
  x.globalCompositeOperation = 'source-over';
  beginFig(m, o, sc);
  drawWalker(figX, (t - 13.6) * 6.2 + 0.6, { warm: '#ffcf8a', warmA: 0.15, cool: '#8a86a8', coolA: 0.35, amb: '#2a2838' });
  backlit(figX);
  rimPass(figC, figBox(m, o, sc, -220, 220, -960, 20), [
    { dx: 5, dy: 0, col: '#ffd890', a: 0.95, blur: 1.5 }, { dx: -5, dy: 0, col: '#ffd890', a: 0.95, blur: 1.5 }, { dx: 0, dy: 5, col: '#fff0c0', a: 0.9, blur: 1.5 },
  ]);
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.drawImage(figC, 0, 0);
  LE.alley1.draw(x, cam, 0.5);
  // golden dust in the air
  const ms = planeM(cam, 3);
  setM(x, ms);
  x.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 90; i++) {
    const px = 100 + hash(i, 1) * 900 + 14 * Math.sin(t * 0.5 + i), py = 300 + hash(i, 2) * 900 - t * 6 * hash(i, 3);
    x.fillStyle = `rgba(255,220,160,${0.25 + 0.35 * hash(i, 4)})`;
    x.beginPath();
    x.arc(px, py, 1.2 + 2 * hash(i, 5), 0, TAU);
    x.fill();
  }
  x.globalCompositeOperation = 'source-over';
  LE.fg.draw(x, cam, 0);
  // sun bloom
  const msk = planeM(cam, 30), [sx, sy] = proj(msk, EX.sun[0], EX.sun[1]);
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.globalCompositeOperation = 'screen';
  blob(x, sx, sy, 700, 520, '#ffc77e', 0.28);
  x.globalCompositeOperation = 'source-over';
}
function birds(x, cam, t) {
  const m = planeM(cam, 20);
  setM(x, m);
  x.strokeStyle = 'rgba(40,30,40,0.75)';
  x.lineWidth = 3;
  for (let i = 0; i < 4; i++) {
    const bx = 120 + i * 70 + (t - 13.6) * (90 + 20 * i), by = 420 + i * 26 + 10 * Math.sin(t * 2 + i), f = Math.sin(t * 11 + i * 1.7) * 9;
    x.beginPath();
    x.moveTo(bx - 14, by - f);
    x.quadraticCurveTo(bx - 6, by - 4, bx, by);
    x.quadraticCurveTo(bx + 6, by - 4, bx + 14, by - f);
    x.stroke();
  }
}

// ================================================================ the office, today, the same hour
function manPose(t) {
  const O = [300, 1500];
  const L = (p) => [p[0] - O[0], p[1] - O[1]];
  const typeR = [650 + 6 * Math.sin(t * 21), 1040 - 7 * Math.max(0, Math.sin(t * (t > 15.9 ? 26 : 17)))];
  const typeL = [505 + 5 * Math.sin(t * 19 + 1), 1036 - 6 * Math.max(0, Math.sin(t * (t > 15.9 ? 24 : 15) + 1.3))];
  let rh = typeR;
  // «طب طب طب»: waves the phone off with three small pats
  const pat = [742, 1098];
  const toPat = ease.o3(seg(t, 14.64, 14.84)) * (1 - ease.io2(seg(t, 15.92, 16.15)));
  let pd = 0;
  for (const p of [14.74, 15.3, 15.72]) { const a = t - p; if (a > -0.06 && a < 0.22) pd += Math.sin(clamp((a + 0.06) / 0.28, 0, 1) * Math.PI) * 26; }
  rh = [lerp(typeR[0], pat[0], toPat), lerp(typeR[1], pat[1] + pd, toPat)];
  // «مرة دي بس» / «ده مرة واحدة»: one finger raised, "just one more"
  const up = ease.back(seg(t, 17.74, 18.02), 1.6) * (1 - ease.io2(seg(t, 19.2, 19.5)));
  const shake = Math.sin(clamp((t - 18.72) / 0.5, 0, 1) * Math.PI * 3) * 10 * (t > 18.72 && t < 19.22 ? 1 : 0);
  const fingerPos = [532 + shake, 792 - Math.abs(shake) * 0.3];
  rh = [lerp(rh[0], fingerPos[0], clamp(up, 0, 1.2)), lerp(rh[1], fingerPos[1], clamp(up, 0, 1.2))];
  const head = 0.08 * ease.o3(seg(t, 14.72, 14.95)) * (1 - ease.io2(seg(t, 15.9, 16.3))) + 0.04 * clamp(up, 0, 1);
  return { O, G: { rh: L(rh), lh: L(typeL), finger: clamp(up, 0, 1), lean: 0.05 + 0.01 * Math.sin(t * 1.7), headTilt: head } };
}
function drawOffice(x, t, sh) {
  const cam = sh.cam, f = sh.foc;
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.fillStyle = '#2c3238';
  x.fillRect(0, 0, W, H);
  LO.out.draw(x, cam, f.out);
  LO.wall.draw(x, cam, f.wall);
  const mw = planeM(cam, 2.1);
  setM(x, mw);
  drawClock(x, OF.clock, OF.clockR, t);
  // cold screen light washing the wall behind the laptop
  x.globalCompositeOperation = 'lighter';
  blob(x, 700, 900, 520, 300, '#4a8ab8', 0.16);
  x.globalCompositeOperation = 'source-over';
  const m = planeM(cam, 1);
  setM(x, m);
  const on = ease.o3(seg(t, 14.7, 14.76)) * (1 - 0.6 * ease.io2(seg(t, 15.9, 16.6)));
  drawDesk(x, { screen: 1 });
  drawLaptop(x, t, 1);
  drawPhone(x, t, on, t > 14.72 && t < 15.95 ? 1 : 0);
  const { O, G } = manPose(t);
  beginFig(m, O, 1);
  drawOfficeMan(figX, G, { warm: '#c4d2dc', warmA: 0.32, cool: '#8fe0ff', coolA: 0.5, amb: '#141a20' });
  rimPass(figC, figBox(m, O, 1, -230, 600, -820, 20), [
    { dx: -5 * m.s, dy: 5 * m.s, col: '#9fe4ff', a: 0.85, blur: 2 },
    { dx: 5 * m.s, dy: 5 * m.s, col: '#9ab8c4', a: 0.5, blur: 2 },
  ]);
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.drawImage(figC, 0, 0);
  LO.fg.draw(x, cam, 0);
  // cool, slightly desaturated grade for today
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.globalCompositeOperation = 'saturation';
  x.fillStyle = 'rgba(128,128,128,0.28)';
  x.fillRect(0, 0, W, H);
  x.globalCompositeOperation = 'soft-light';
  x.fillStyle = 'rgba(70,110,150,0.35)';
  x.fillRect(0, 0, W, H);
  x.globalCompositeOperation = 'source-over';
}

// ================================================================ post: motion blur, dip, door bloom, vignette, grain
function smear(dx, dy) {
  const n = 8;
  bufX.setTransform(1, 0, 0, 1, 0, 0);
  bufX.globalCompositeOperation = 'copy';
  bufX.drawImage(ctx.canvas, 0, 0);
  bufX.globalCompositeOperation = 'source-over';
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1) - 0.5;
    ctx.globalAlpha = 1 / (i + 1);
    ctx.drawImage(bufC, u * dx, u * dy);
  }
  ctx.globalAlpha = 1;
}

function post(t, sh) {
  const x = ctx;
  x.setTransform(1, 0, 0, 1, 0, 0);
  if (sh.blurV > 1) smear(0, sh.blurV);
  if (sh.blurH > 1) smear(sh.blurH, 0);
  // into the light of the door, and out of it in the alley
  const bl = t < 13.6 ? ease.i2(seg(t, 13.26, 13.6)) : 1 - ease.o2(seg(t, 13.6, 13.98));
  if (t > 13.2 && t < 14.0 && bl > 0.003) {
    x.globalCompositeOperation = 'screen';
    blob(x, W / 2, H * 0.52, 900 * (0.5 + bl), 1100 * (0.5 + bl), '#ffe2b4', 0.9 * bl);
    x.fillStyle = `rgba(255,230,190,${0.85 * bl * bl})`;
    x.fillRect(0, 0, W, H);
    x.globalCompositeOperation = 'source-over';
  }
  if (sh.dip) {
    x.fillStyle = `rgba(0,0,0,${sh.dip})`;
    x.fillRect(0, 0, W, H);
  }
  x.drawImage(vign, 0, 0);
  const fi = Math.round(t * (D.fps || 30));
  const gc = grains[Math.floor(hash(fi, 7) * grains.length)];
  const ox = -Math.floor(hash(fi, 8) * 360), oy = -Math.floor(hash(fi, 9) * 360);
  x.globalCompositeOperation = 'overlay';
  x.globalAlpha = 0.085;
  for (let yy = oy; yy < H; yy += 720) for (let xx = ox; xx < W; xx += 720) x.drawImage(gc, xx, yy, 720, 720);
  x.globalAlpha = 1;
  x.globalCompositeOperation = 'source-over';
}

// ================================================================ text: cover title block, captions, brand pill
function drawCover(t) {
  if (t >= 1.0) return;
  const x = ctx, e = ease.i2(seg(t, 0.84, 1.0)), a = 1 - e;
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.globalAlpha = a;
  x.drawImage(coverPlate, 0, 1525 - 350);
  if (e > 0.01) x.filter = `blur(${(e * 10).toFixed(1)}px)`;
  x.direction = 'rtl';
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  // series line with two short gold rules
  x.font = `700 40px ${TAJ}`;
  x.fillStyle = '#f0b465';
  x.fillText(D.series, W / 2, 1412);
  const sw = x.measureText(D.series).width;
  x.fillStyle = 'rgba(240,180,101,0.8)';
  x.fillRect(W / 2 + sw / 2 + 22, 1412, 70, 2);
  x.fillRect(W / 2 - sw / 2 - 92, 1412, 70, 2);
  // title
  x.font = `700 150px ${ARF}`;
  x.shadowColor = 'rgba(255,140,50,0.55)';
  x.shadowBlur = 34;
  x.fillStyle = '#f8e9cc';
  x.fillText(D.title, W / 2, 1522);
  x.shadowBlur = 0;
  x.shadowColor = 'transparent';
  // credit
  x.font = `500 34px ${TAJ}`;
  x.fillStyle = 'rgba(236,224,206,0.92)';
  x.fillText(D.credit, W / 2, 1636);
  x.filter = 'none';
  x.globalAlpha = 1;
}

function drawCaptions(t) {
  const x = ctx;
  const g = groups.find((gg) => t >= gg.t0 && t < gg.t1);
  if (!g) return;
  const out = seg(t, g.t1 - 0.16, g.t1), ga = 1 - ease.i2(out);
  x.setTransform(1, 0, 0, 1, 0, 0);
  const pa = ease.o2(seg(t, g.t0, g.t0 + 0.14)) * ga;
  x.globalAlpha = pa;
  x.drawImage(g.plate, W / 2 - g.plate.width / 2, CAP_Y - g.plate.height / 2 + 4);
  x.font = `800 ${g.size}px ${TAJ}`;
  x.direction = 'rtl';
  x.textAlign = 'right';
  x.textBaseline = 'middle';
  for (let i = 0; i < g.words.length; i++) {
    const w = g.words[i], ap = ease.o2(seg(t, w.s - 0.04, w.s + 0.1));
    if (ap <= 0.003) continue;
    const hl = seg(t, w.s - 0.02, w.s + 0.06) * (1 - seg(t, w.e + 0.02, w.e + 0.16));
    const bl = (1 - ap) * 7 + out * 6;
    x.globalAlpha = ap * ga;
    x.filter = bl > 0.3 ? `blur(${bl.toFixed(1)}px)` : 'none';
    x.shadowColor = 'rgba(0,0,0,0.6)';
    x.shadowBlur = 14;
    x.shadowOffsetY = 3;
    x.fillStyle = mixc('#fff3df', '#ffc46a', hl);
    x.fillText(w.w, g.pos[i], CAP_Y);
  }
  x.shadowBlur = 0;
  x.shadowOffsetY = 0;
  x.shadowColor = 'transparent';
  x.filter = 'none';
  x.globalAlpha = 1;
}

function drawBrand(t) {
  if (t < 1.0) return;
  const x = ctx;
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.globalAlpha = 0.92 * ease.o2(seg(t, 1.0, 1.2));
  x.drawImage(brandC, W / 2 - brandC.width / 2, 45);
  x.globalAlpha = 1;
}

// ================================================================ frame
function renderAt(t) {
  t = clamp(t, 0, D.duration);
  const sh = shotAt(t);
  const x = ctx;
  // pure function of t: every per-frame canvas starts from a blank, default state
  for (const c of [ctx, figX, heroX, tmpX, bufX, lightX, light2X]) c.reset();
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.globalAlpha = 1;
  x.globalCompositeOperation = 'source-over';
  x.filter = 'none';
  x.clearRect(0, 0, W, H);
  if (sh.set === 'forge') drawForge(x, t, sh);
  else if (sh.set === 'ext') drawExt(x, t, sh);
  else drawOffice(x, t, sh);
  post(t, sh);
  drawCover(t);
  drawCaptions(t);
  drawBrand(t);
}
