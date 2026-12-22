// «خيال الظل» sets: the theatre (cloth, carved frame, booth front), the forge, the golden exterior seen through the
// door, the cold modern office, their lights, particles and the puppets' acting. Pure functions of t.
// Rules held here: people are faceless; nobody prays, bows or raises hands for the takbir; the call to prayer is
// light only (rings from a distant minaret); the hammer strikes only the iron; the mosque is seen from outside.
import { TAU, clamp, lerp, inv, E, spring, hash, noise1, rng, track, crPath, poly, limb, dot, almond, star, rosette, diamond, arch, rrect, glow, ring } from './cine_shadow_play_lib.js';
import { solve, drawPuppet, hammerFace, rodLines, buildPuppets, headCircle, BONES, HAMMER, LOOKS } from './cine_shadow_play_puppets.js';

export const W = 1080, H = 1920;
export const FLOOR = 1185, CLOTH = { x0: 0, y0: 0, x1: 1080, y1: 1270 };
const P2 = () => new Path2D();

// ---------------------------------------------------------------- LOOK (numbers decided up front)
export const LOOK = {
  warm: { stops: ['#FFD08A', '#F4A651', '#B9622A', '#5B2511', '#2B0F07'], at: [0, 0.3, 0.62, 0.88, 1], c: [540, 600], r: 1180, spill: '255,170,90' },
  gold: { stops: ['#FFE6A8', '#FFBE66', '#E08638', '#8A3A16', '#3A1508'], at: [0, 0.32, 0.64, 0.9, 1], c: [720, 760], r: 1300, spill: '255,190,110' },
  cold: { stops: ['#E3ECF2', '#AFC0CF', '#66798C', '#2A3644', '#121922'], at: [0, 0.3, 0.62, 0.88, 1], c: [520, 560], r: 1180, spill: '170,195,220' },
};
const INK = '#2A1209', INK_C = '#1A1F24';

// ---------------------------------------------------------------- assets built once
export const A = {};
export function buildAssets() {
  buildPuppets();
  const R = rng(7);
  // cloth: soft blotches, a few vertical folds and the hem shading (multiplied over the lit screen)
  {
    const c = (A.cloth = document.createElement('canvas')); c.width = 540; c.height = 635;
    const g = c.getContext('2d');
    g.fillStyle = '#fff'; g.fillRect(0, 0, 540, 635);
    for (let i = 0; i < 70; i++) {
      const x = R() * 540, y = R() * 635, r = 30 + R() * 120, a = 0.02 + R() * 0.04;
      const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(120,90,60,${a})`); gr.addColorStop(1, 'rgba(120,90,60,0)');
      g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2);
    }
    for (let i = 0; i < 6; i++) {
      const x = 40 + R() * 460, w = 14 + R() * 30;
      const gr = g.createLinearGradient(x - w, 0, x + w, 0);
      gr.addColorStop(0, 'rgba(90,60,40,0)'); gr.addColorStop(0.5, `rgba(90,60,40,${0.05 + R() * 0.04})`); gr.addColorStop(1, 'rgba(90,60,40,0)');
      g.fillStyle = gr; g.fillRect(x - w, 0, w * 2, 635);
    }
    const edge = (x0, y0, x1, y1, w, h) => { const gr = g.createLinearGradient(x0, y0, x1, y1); gr.addColorStop(0, 'rgba(40,20,10,0.55)'); gr.addColorStop(1, 'rgba(40,20,10,0)'); g.fillStyle = gr; g.fillRect(...w, ...h); };
    edge(0, 0, 34, 0, [0, 0], [34, 635]); edge(540, 0, 506, 0, [506, 0], [34, 635]);
    edge(0, 635, 0, 600, [0, 600], [540, 35]); edge(0, 0, 0, 30, [0, 0], [540, 30]);
    g.strokeStyle = 'rgba(70,40,20,0.35)'; g.lineWidth = 1; g.setLineDash([3, 4]);
    g.strokeRect(9, 9, 522, 617);
  }
  // weave: threads at 3 px with per-thread brightness (multiplied, very low contrast)
  {
    const c = document.createElement('canvas'); c.width = 96; c.height = 96;
    const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 96, 96);
    for (let i = 0; i < 32; i++) {
      g.fillStyle = `rgba(80,60,40,${0.05 + R() * 0.07})`; g.fillRect(0, i * 3, 96, 1.4);
      g.fillStyle = `rgba(80,60,40,${0.04 + R() * 0.07})`; g.fillRect(i * 3, 0, 1.3, 96);
    }
    for (let i = 0; i < 9; i++) { g.fillStyle = `rgba(80,60,40,${0.05 + R() * 0.06})`; g.fillRect(0, Math.floor(R() * 32) * 3, 96, 2.4); }
    A.weave = c;
  }
  // grain tiles (overlay)
  A.grain = [];
  for (let k = 0; k < 4; k++) {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const g = c.getContext('2d'), im = g.createImageData(256, 256);
    for (let i = 0; i < 256 * 256; i++) { const v = 128 + (hash(i, 31 + k) + hash(i, 77 + k) - 1) * 150; im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v; im.data[i * 4 + 3] = 255; }
    g.putImageData(im, 0, 0); A.grain.push(c);
  }
  // soft sprite for smoke and motes
  {
    const c = (A.soft = document.createElement('canvas')); c.width = c.height = 128;
    const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.4, 'rgba(255,255,255,0.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    const d = (A.dark = document.createElement('canvas')); d.width = d.height = 128;
    const h = d.getContext('2d'), gd = h.createRadialGradient(64, 64, 0, 64, 64, 64);
    gd.addColorStop(0, 'rgba(120,90,70,1)'); gd.addColorStop(0.5, 'rgba(120,90,70,0.45)'); gd.addColorStop(1, 'rgba(120,90,70,0)');
    h.fillStyle = gd; h.fillRect(0, 0, 128, 128);
  }
  buildTheatre();
  buildForge();
  buildExterior();
  buildOffice();
  buildChoreo();
}

// ---------------------------------------------------------------- the theatre: carved frame, valance, booth front
const TH = { x: -320, y: -360, w: 1720, h: 2640 };
function buildTheatre() {
  const c = (A.theatre = document.createElement('canvas')); c.width = TH.w; c.height = TH.h;
  const g = c.getContext('2d');
  g.translate(-TH.x, -TH.y);
  g.fillStyle = '#170C06'; g.fillRect(TH.x, TH.y, TH.w, TH.h);
  const relief = (path, wl = 3) => {
    g.save(); g.translate(-1.5, -1.5); g.strokeStyle = 'rgba(120,72,38,0.55)'; g.lineWidth = wl; g.stroke(path); g.restore();
    g.save(); g.translate(1.5, 1.5); g.strokeStyle = 'rgba(0,0,0,0.65)'; g.lineWidth = wl; g.stroke(path); g.restore();
    g.strokeStyle = 'rgba(60,34,18,1)'; g.lineWidth = wl; g.stroke(path);
  };
  // lattice of 8-point stars (relief) over a region
  const lattice = (x0, y0, x1, y1, s) => {
    const p = P2();
    for (let y = y0 + s / 2; y < y1; y += s) for (let x = x0 + s / 2; x < x1; x += s) {
      star(p, x, y, s * 0.36, s * 0.2, 8, Math.PI / 8);
      p.moveTo(x + s * 0.36, y); p.lineTo(x + s * 0.64, y); p.moveTo(x, y + s * 0.36); p.lineTo(x, y + s * 0.64);
    }
    g.save(); g.beginPath(); g.rect(x0, y0, x1 - x0, y1 - y0); g.clip(); relief(p, 2.6); g.restore();
  };
  // side posts
  for (const [x0, x1] of [[-320, -14], [1094, 1400]]) {
    const p = P2(); p.rect(x0 + 24, -300, x1 - x0 - 48, 2500); relief(p, 4);
    lattice(x0 + 40, -280, x1 - 40, 2180, 74);
    const rope = P2();
    const rx = x0 < 0 ? x1 - 6 : x0 + 6;
    for (let y = -340; y < 1300; y += 18) { rope.moveTo(rx - 8, y); rope.lineTo(rx + 8, y + 12); }
    relief(rope, 3);
  }
  // top beam: blind arcade
  { const p = P2(); for (let x = -300; x < 1400; x += 110) arch(p, x + 12, x + 98, -20, -150, -230); relief(p, 3.5); const q = P2(); q.rect(-320, -14, 1720, 10); relief(q, 3); }
  // booth front: rail, two lattice panels, a medallion between
  { const q = P2(); q.rect(-320, 1272, 1720, 34); relief(q, 4); const q2 = P2(); q2.moveTo(-320, 1318); q2.lineTo(1400, 1318); relief(q2, 3); }
  for (const [x0, x1] of [[30, 520], [560, 1050]]) { const p = P2(); rrect(p, x0, 1350, x1 - x0, 860, 10); relief(p, 4); lattice(x0 + 16, 1366, x1 - 16, 2194, 82); }
  // cloth opening (transparent) with the valance hanging over its top
  // the stage front (drawn fixed below the screen, the captions sit on it)
  {
    const b = (A.band = document.createElement('canvas')); b.width = 1080; b.height = 940;
    const h = b.getContext('2d');
    h.drawImage(c, TH.x, -(1272 - TH.y));
  }
  g.clearRect(0, 0, 1080, 1270);
  const val = P2();
  val.moveTo(-10, -10); val.lineTo(1090, -10); val.lineTo(1090, 52);
  for (let x = 1080; x > -10; x -= 54) val.arc(x - 27, 52, 27, 0, Math.PI, false);
  val.closePath();
  for (let x = 27; x < 1080; x += 54) { dot(val, x, 62, 5); star(val, x, 26, 11, 5, 8, Math.PI / 8); }
  g.fillStyle = '#1B0E07'; g.fill(val, 'evenodd');
  g.strokeStyle = 'rgba(120,72,38,0.5)'; g.lineWidth = 2; g.stroke(val);
}

export function drawTheatre(ctx, look, level) {
  ctx.save(); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
  ctx.drawImage(A.theatre, TH.x, TH.y);
  // spill from the lit cloth onto the wood
  ctx.globalCompositeOperation = 'screen';
  const L = LOOK[look];
  ctx.save(); ctx.translate(540, 1280); ctx.scale(1.25, 0.6); glow(ctx, 0, 0, 760, L.spill, 0.42 * level); ctx.restore();
  ctx.save(); ctx.translate(-20, 640); ctx.scale(0.35, 1.3); glow(ctx, 0, 0, 700, L.spill, 0.22 * level); ctx.restore();
  ctx.save(); ctx.translate(1100, 640); ctx.scale(0.35, 1.3); glow(ctx, 0, 0, 700, L.spill, 0.22 * level); ctx.restore();
  ctx.restore();
}
export function drawBand(ctx, top, look, level) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; ctx.filter = 'none';
  ctx.drawImage(A.band, 0, Math.round(top));
  const g = ctx.createLinearGradient(0, top - 26, 0, top + 6); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.5)');
  ctx.fillStyle = g; ctx.fillRect(0, top - 26, W, 32);
  ctx.globalCompositeOperation = 'screen';
  ctx.save(); ctx.translate(540, top); ctx.scale(1.3, 0.55); glow(ctx, 0, 0, 760, LOOK[look].spill, 0.4 * clamp(level)); ctx.restore();
  if (level < 1) { ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = `rgba(6,3,1,${clamp((1 - level) * 0.9)})`; ctx.fillRect(0, top, W, H - top); }
  ctx.restore();
}
export function drawBaseLight(ctx, look, x0, y0, x1, y1, flick = 0) {
  const L = LOOK[look];
  ctx.save(); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
  ctx.translate(L.c[0] + flick * 7, L.c[1] + flick * 4); ctx.scale(1, 1.12);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, L.r * (1 + flick * 0.02));
  L.stops.forEach((s, i) => g.addColorStop(L.at[i], s));
  ctx.fillStyle = g;
  ctx.fillRect(x0 - L.c[0] - 20, (y0 - L.c[1]) / 1.12 - 20, x1 - x0 + 40, (y1 - y0) / 1.12 + 40);
  ctx.restore();
}
export function drawClothFx(ctx) {
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = 1;
  ctx.drawImage(A.cloth, 0, 0, 1080, 1270);
  const pat = ctx.createPattern(A.weave, 'repeat');
  ctx.fillStyle = pat; ctx.globalAlpha = 0.45; ctx.fillRect(0, 0, 1080, 1270);
  ctx.restore();
}

// ---------------------------------------------------------------- particle time: everything airborne hangs during the takbir
const WARP = [[0, 1], [5.15, 1], [5.75, 0.022], [9.3, 0.022], [10.3, 1], [99, 1]];
export function warpAt(t) {
  for (let i = 1; i < WARP.length; i++) if (t < WARP[i][0]) { const [ta, sa] = WARP[i - 1], [tb, sb] = WARP[i]; return lerp(sa, sb, (t - ta) / (tb - ta)); }
  return 1;
}
export function tau(t) {
  let acc = 0;
  for (let i = 1; i < WARP.length; i++) {
    const [ta, sa] = WARP[i - 1], [tb, sb] = WARP[i];
    if (t <= ta) break;
    const te = Math.min(t, tb), u = (te - ta) / (tb - ta);
    acc += (te - ta) * (sa + (sa + (sb - sa) * u)) / 2;
    if (t <= tb) break;
  }
  return acc;
}

// ---------------------------------------------------------------- FORGE
const WIN = { x0: 480, x1: 680, yb: 450, ys: 290, ya: 190 };
const DOOR = { x0: 800, x1: 1020, yb: FLOOR + 4, ys: 560, ya: 420, hinge: 1020 };
export const DOOR_MAP = { cx: 910, cy: 860, ex: 700, ey: 640, s: 0.253 };
const HORN = [770, 910];
const MINARET_F = [590, 304];
const BAR = { x0: 515, x1: 752, y: 907, h: 12 };
const IRON_TOP = BAR.y - BAR.h / 2;
const F = {};
function buildForge() {
  const wall = P2(); wall.rect(-40, 0, 1160, FLOOR + 4);
  arch(wall, WIN.x0, WIN.x1, WIN.yb, WIN.ys, WIN.ya);
  arch(wall, DOOR.x0, DOOR.x1, DOOR.yb, DOOR.ys, DOOR.ya);
  for (const [x, y] of [[862, 382], [910, 366], [958, 382]]) dot(wall, x, y, 13);
  for (let x = 330; x <= 770; x += 48) star(wall, x, 1096, 11, 5, 8, Math.PI / 8);
  for (let x = 354; x <= 750; x += 48) dot(wall, x, 1096, 3);
  F.wall = wall;
  F.qam = [[862, 382, '#2E8C6A'], [910, 366, '#B8402A'], [958, 382, '#2E5C9A']];
  const hood = P2();
  poly(hood, [[118, 60], [232, 60], [244, 380], [340, 520], [326, FLOOR + 4], [-40, FLOOR + 4], [-40, 520], [106, 380]]);
  arch(hood, 52, 252, 1078, 962, 888);
  for (let x = -10; x <= 300; x += 34) arch(hood, x, x + 16, 556, 540, 530);
  star(hood, 175, 200, 16, 7, 8, Math.PI / 8); dot(hood, 175, 200, 3);
  rosette(hood, 175, 300, 18);
  F.hood = hood;
  const bricks = P2();
  for (let y = 600; y < FLOOR; y += 46) { bricks.moveTo(-40, y); bricks.lineTo(330, y); }
  for (let y = 600, r = 0; y < FLOOR; y += 46, r++) for (let x = -40 + (r % 2) * 40; x < 330; x += 80) { bricks.moveTo(x, y); bricks.lineTo(x, y + 46); }
  for (let y = 100; y < 380; y += 40) { bricks.moveTo(122, y); bricks.lineTo(236, y); }
  F.bricks = bricks;
  const rack = P2();
  rrect(rack, 248, 318, 96, 12, 5);
  F.rack = rack;
  const tools = P2();
  // tongs: two jaws from a pivot
  poly(tools, [[262, 330], [270, 330], [276, 520], [268, 520]]); poly(tools, [[272, 330], [280, 330], [268, 520], [260, 520]]);
  poly(tools, [[298, 330], [306, 330], [306, 470], [298, 470]]); rrect(tools, 282, 466, 40, 26, 5);
  poly(tools, [[328, 330], [336, 330], [334, 540], [328, 540]]);
  F.tools = tools;
  const grille = P2();
  rrect(grille, WIN.x0 - 10, WIN.yb - 2, WIN.x1 - WIN.x0 + 20, 14, 4);
  poly(grille, [[545, WIN.ys - 2], [551, WIN.ys - 2], [551, WIN.yb], [545, WIN.yb]]);
  poly(grille, [[611, WIN.ys - 2], [617, WIN.ys - 2], [617, WIN.yb], [611, WIN.yb]]);
  rrect(grille, WIN.x0, WIN.ys - 6, WIN.x1 - WIN.x0, 10, 3);
  F.grille = grille;
  const tracery = P2(); dot(tracery, 580, 246, 24); dot(tracery, 580, 246, 19); for (let i = 0; i < 8; i++) { const a = (i * TAU) / 8; poly(tracery, [[580 + Math.cos(a - 0.06) * 19, 246 + Math.sin(a - 0.06) * 19], [580 + Math.cos(a) * 6, 246 + Math.sin(a) * 6], [580 + Math.cos(a + 0.06) * 19, 246 + Math.sin(a + 0.06) * 19]]); } F.tracery = tracery;
  const minaret = P2();
  poly(minaret, [[578, 470], [579, 312], [566, 312], [570, 296], [610, 296], [614, 312], [601, 312], [602, 470]]);
  poly(minaret, [[583, 298], [584, 258], [596, 258], [597, 298]]);
  poly(minaret, [[581, 258], [590, 227], [599, 258]]);
  dot(minaret, 590, 220, 4.5);
  const dome = P2(); dome.moveTo(452, 470); dome.lineTo(452, 420); dome.bezierCurveTo(454, 378, 488, 360, 506, 348); dome.bezierCurveTo(524, 360, 558, 378, 560, 420); dome.lineTo(560, 470); dome.closePath();
  minaret.addPath(dome);
  F.minaret = minaret;
  F.anvil = crPath(P2(), [[572, 915, 1], [728, 915], [800, 921, 1], [790, 932], [738, 946], [712, 950], [694, 985], [716, 1000], [716, 1014, 1], [584, 1014, 1], [584, 1000], [606, 985], [590, 952], [572, 946, 1]]);
  star(F.anvil, 650, 968, 8, 3.6, 8, 0);
  const stump = crPath(P2(), [[598, 1012, 1], [702, 1012, 1], [710, 1100], [704, FLOOR + 6, 1], [596, FLOOR + 6, 1], [590, 1100]]);
  almond(stump, 625, 1062, 26, 4, Math.PI / 2 + 0.1); almond(stump, 674, 1128, 30, 4, Math.PI / 2 - 0.1); almond(stump, 636, 1160, 18, 3, Math.PI / 2);
  F.stump = stump;
  const door = arch(P2(), DOOR.x0, DOOR.x1, DOOR.yb, DOOR.ys, DOOR.ya);
  star(door, 910, 720, 36, 16, 8, Math.PI / 8); dot(door, 910, 720, 6);
  for (let y = 610; y <= 1140; y += 42) { dot(door, 838, y, 4); dot(door, 982, y, 4); }
  for (let x = 868; x <= 952; x += 28) diamond(door, x, 900, 8, 12);
  for (const y of [520, 1010]) for (let x = 868; x <= 954; x += 43) dot(door, x, y, 6);
  F.door = door;
  const fl = P2();
  fl.moveTo(-60, 1300); fl.lineTo(-60, FLOOR);
  for (let x = -60; x < 1140; x += 40) fl.quadraticCurveTo(x + 20, FLOOR - 16, x + 40, FLOOR);
  fl.lineTo(1140, 1300); fl.closePath();
  for (let x = -40; x < 1140; x += 40) dot(fl, x, FLOOR - 1, 3);
  for (let x = -20; x < 1140; x += 40) diamond(fl, x, FLOOR + 40, 7, 10);
  F.floor = fl;
  // flames: a few tongues per layer; their tips boil at 12 fps
}

function flame(ctx, cx, base, w, h, ph, rgb, a) {
  const p = new Path2D();
  const sway = noise1(ph * 1.3, 5) * w * 0.35;
  p.moveTo(cx - w / 2, base);
  p.bezierCurveTo(cx - w * 0.55, base - h * 0.45, cx - w * 0.1 + sway * 0.5, base - h * 0.7, cx + sway, base - h);
  p.bezierCurveTo(cx + w * 0.15 + sway * 0.5, base - h * 0.62, cx + w * 0.58, base - h * 0.42, cx + w / 2, base);
  p.closePath();
  ctx.fillStyle = `rgb(${rgb})`; ctx.globalAlpha = a; ctx.fill(p);
}
function drawFire(ctx, t, tt, fire) {
  const boil = Math.floor(tt * 12) / 12;
  ctx.save();
  ctx.beginPath(); arch(ctx, 52, 252, 1078, 962, 888); ctx.clip();
  ctx.globalCompositeOperation = 'multiply';
  const layers = [['200,60,20', 0.85, 1.0], ['235,120,30', 0.8, 0.78], ['255,200,90', 0.7, 0.52]];
  layers.forEach(([rgb, a, hs], li) => {
    for (let i = 0; i < 6; i++) {
      const x = 68 + i * 34 + noise1(boil * 3 + i, li * 9) * 6;
      const h = (60 + 70 * (0.5 + 0.5 * noise1(boil * 2.2 + i * 1.7, 20 + li))) * hs * (0.45 + 0.55 * fire);
      flame(ctx, x, 1076, 40, h, boil * 2 + i * 0.7 + li, rgb, a);
    }
  });
  // coals
  ctx.globalAlpha = 0.95; ctx.fillStyle = '#2A1209';
  for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.ellipse(64 + i * 22, 1074 - (i % 2) * 5, 13, 8, 0, 0, TAU); ctx.fill(); }
  ctx.globalCompositeOperation = 'lighter';
  glow(ctx, 150, 1050, 120, '255,120,40', 0.5 * fire * (0.85 + 0.15 * noise1(tt * 9, 3)));
  ctx.restore();
}

// ---------------------------------------------------------------- CHOREOGRAPHY: the blacksmith
const SM = 0.92;
const ANK = FLOOR - BONES.ankle * SM;
const HIPY = FLOOR - (BONES.ankle + 342) * SM;
export const STRIKES = [1.4, 2.15, 2.9];
const STEP = 116;
const deg = (d) => (d * Math.PI) / 180;
const C = {};
function buildChoreo() {
  // front-arm keys: [angle from the shoulder (deg), reach, hammer angle (deg), lean, crouch]
  const APEX = [-50, 178, -115, -0.03, 0], CONT = [66, 230, 24, 0.14, 6], REB = [58, 205, -14, 0.08, 4];
  const ANTI = [74, 150, 128, 0.15, 24], HIGH = [-52, 232, 262, -0.05, -3];
  const LOW1 = [55, 190, 266, 0.04, 50];
  const keys = [[0, APEX]];
  for (const c of STRIKES) {
    keys.push([c - 0.17, APEX], [c, CONT, E.in3]);
    if (c !== STRIKES[2]) keys.push([c + 0.12, REB, E.out2], [c + 0.5, APEX, E.out3]);
  }
  keys.push([3.55, CONT], [4.15, ANTI, E.io2], [4.64, HIGH, E.outBackSoft], [9.45, HIGH]);
  // where the hammer will rest: search the reach so that the head lies on the floor beside the stump
  const PLACE_LEAN = 0.1, PLACE_CROUCH = 128, PLACE_X = 490;
  let best = null;
  for (let r = 160; r <= 262; r += 1) for (let a = 84; a <= 118; a += 0.5) {
    const P = smithBase(PLACE_X, PLACE_LEAN, PLACE_CROUCH);
    const sh = P.shoulder;
    const ang = deg(78);
    P.front = { p: [sh[0] + Math.cos(ang) * r, sh[1] + Math.sin(ang) * r] }; P.back = { p: [BAR.x0 + 4, BAR.y - 2] };
    const J = solve(P);
    const low = hammerLow(J.front.gripW, deg(a), SM);
    const err = Math.abs(low - FLOOR) + Math.abs(a - 97) * 0.05 + Math.abs(J.front.gripW[0] - 610) * 0.08;
    if (!best || err < best.err) best = { err, r, a, grip: J.front.gripW, wrist: P.front.p };
  }
  C.place = best;
  keys.push([10.05, LOW1, E.io2]);
  C.arm = track(keys);
  C.low1 = LOW1; C.placeKey = [78, best.r, best.a, PLACE_LEAN, PLACE_CROUCH];
  C.rest = { g: best.grip, a: deg(best.a) }; C.placeWrist = best.wrist;
  // contact points (for sparks) and the hammer head at the moment scale flies off it
  C.contacts = STRIKES.map((c) => smith(c).face);
  C.scaleAt = 4.46; C.scaleP = smith(4.46).head;
}
function smithBase(x, lean, crouch) {
  const y = HIPY + crouch;
  const shoulder = [x + (Math.cos(lean) * BONES.shoulder[0] - Math.sin(lean) * BONES.shoulder[1]) * SM, y + (Math.sin(lean) * BONES.shoulder[0] + Math.cos(lean) * BONES.shoulder[1]) * SM];
  return { look: 'smith', x, y, sx: 1, s: SM, lean, head: 0, feet: [[x - STEP / 2, ANK, 0], [x + STEP / 2, ANK, 0]], shoulder, apron: 'worn', a: 1 };
}
function hammerLow(g, a, s) {
  let low = -1e9;
  for (const [hx, hy] of [[HAMMER.L - HAMMER.thick, -HAMMER.half], [HAMMER.L + HAMMER.thick, -HAMMER.half], [HAMMER.L - HAMMER.thick, HAMMER.half], [HAMMER.L + HAMMER.thick, HAMMER.half]]) {
    low = Math.max(low, g[1] + (Math.sin(a) * hx + Math.cos(a) * hy) * s);
  }
  return low;
}
const polarP = (sh, angDeg, r) => [sh[0] + Math.cos(deg(angDeg)) * r, sh[1] + Math.sin(deg(angDeg)) * r];

function walk(t, t0, t1, x0, x1, steps) {
  const u = E.io1(inv(t0, t1, t)), x = lerp(x0, x1, u), S = (x1 - x0) / steps, d = x - x0;
  const feet = [0.5, 0].map((o) => {
    const ph = d / (2 * S) + o, n = Math.floor(ph + 1e-9), f = ph - n;
    const X = x0 + (n - o) * 2 * S + S / 2;
    if (f < 0.5) return [X, 0];
    const w = E.io2((f - 0.5) / 0.5);
    return [X + w * 2 * S, Math.sin(Math.PI * w)];
  });
  const fr = d / S - Math.floor(d / S);
  return { x, feet, bob: Math.sin(Math.PI * fr), phase: d / S, active: t > t0 && t < t1 };
}

// the blacksmith's pose at time t (world space). Also returns the hammer head and face points.
export function smith(t) {
  let x = 440, lean = 0, crouch = 0, head = 0, feet = null, apron = 'worn', a = 1, depth = 0;
  let front = null, back = null, hammer = null;
  const breath = Math.sin(t * 2.2) * 0.008 * (1 - inv(9.2, 9.45, t) * (1 - inv(11.3, 11.6, t)));
  // for the set-down the front foot steps back a little (and forward again before he walks off)
  const back1 = E.io2(inv(9.5, 9.8, t)) - E.io2(inv(11.55, 11.85, t)), lift1 = Math.sin(Math.PI * inv(9.5, 9.8, t)) + Math.sin(Math.PI * inv(11.55, 11.85, t));
  const STAND = [[440 - STEP / 2, ANK, 0], [440 + STEP / 2 - 34 * back1, ANK - 18 * lift1, -0.15 * lift1]];
  if (t < 10.9) {
    let ang, r, ha, ln, cr;
    if (t < 10.05 || !C.placeKey) [ang, r, ha, ln, cr] = C.arm ? C.arm(t) : [-50, 178, -115, 0, 0];
    else {
      // lowering: the hammer turns head-down first, at chest and hip height toward his own body (away from the
      // iron, below the face), then the hand takes it down beside the stump
      const u = inv(10.05, 10.66, t), e = E.in2(u), eh = E.out2(u), A0 = C.low1, A1 = C.placeKey;
      [ang, r, ln, cr] = [lerp(A0[0], A1[0], e), lerp(A0[1], A1[1], e), lerp(A0[3], A1[3], e), lerp(A0[4], A1[4], e)];
      ha = lerp(A0[2], A1[2], eh);
    }
    lean = ln + breath; crouch = cr + (t < 1.25 ? Math.sin(t * 3.1) * 1.5 : 0);
    if (t > 9.45) x = lerp(440, 490, E.io2(inv(9.45, 10.66, t)));
    head = -lean * 0.35 - 0.05 * E.io2(inv(4.3, 4.8, t)) * (1 - E.io2(inv(9.4, 9.9, t)));
    feet = STAND;
    const P0 = smithBase(x, lean, crouch);
    front = { p: polarP(P0.shoulder, ang, r) };
    hammer = { a: deg(ha) };
    back = { p: [BAR.x0 + 4, BAR.y - 2], mode: 'fist' };
  } else if (t < 19.5) {
    // stand up; untie and take the apron off with both hands at the waist and chest; drape it on the horn; open the door; leave
    const up = E.io2(inv(10.9, 11.4, t));
    lean = lerp(0.1, 0, up) + breath; crouch = lerp(128, 0, up);
    x = lerp(490, 440, up);
    const w1 = walk(t, 11.92, 12.3, 440, 672, 2), w2 = walk(t, 12.56, 12.9, 672, 788, 1), w3 = walk(t, 12.92, 13.36, 788, 904, 1);
    let W = null;
    if (t >= 11.92) { W = t < 12.43 ? w1 : t < 12.91 ? w2 : w3; x = W.x; }
    const drape = Math.sin(Math.PI * inv(12.26, 12.56, t));
    lean += 0.12 * drape; crouch += 22 * drape;
    const P0 = smithBase(x, lean, crouch);
    if (W) { feet = W.feet.map(([fx, lift]) => [fx, ANK - lift * 26, -0.18 * lift]); crouch -= W.bob * 7; lean += 0.05; }
    const sh = P0.shoulder;
    const swing = W && W.active ? Math.sin(Math.PI * W.phase) * 16 : 0;
    const relaxF = polarP(sh, 84 - swing, 236), relaxB = polarP(sh, 96 + swing, 236);
    const tieF = [x + 34, HIPY - 10], tieB = [x - 22, HIPY - 18], chestF = [x + 82, HIPY - 84], chestB = [x + 62, HIPY - 72];
    let fp, bp;
    if (t < 11.4) { fp = mixP(C.placeWrist, relaxF, E.io2(inv(10.9, 11.4, t))); bp = mixP([BAR.x0 + 4, BAR.y - 2], relaxB, E.io2(inv(10.9, 11.4, t))); }
    else if (t < 11.62) { const u = E.io2(inv(11.4, 11.62, t)); fp = mixP(relaxF, tieF, u); bp = mixP(relaxB, tieB, u); }
    else if (t < 11.9) { const u = E.io2(inv(11.62, 11.9, t)); fp = mixP(tieF, chestF, u); bp = mixP(tieB, chestB, u); }
    else if (t < 12.28) { fp = [x + 82, HIPY - 84 + crouch * 0.5]; bp = mixP(chestB, relaxB, E.io2(inv(11.9, 12.1, t))); }
    else if (t < 12.44) { fp = mixP([x + 82, HIPY - 84], HORN, E.io2(inv(12.28, 12.42, t))); bp = relaxB; }
    else if (t < 12.6) { fp = mixP(HORN, doorHandle(t), E.io2(inv(12.44, 12.6, t))); bp = relaxB; }
    else if (t < 12.74) { fp = doorHandle(t); bp = relaxB; }
    else { fp = mixP(doorHandle(12.74), relaxF, E.io2(inv(12.74, 12.98, t))); bp = relaxB; }
    if (t < 11.92) feet = STAND;
    const holding = t > 11.5 && t < 12.44, onDoor = t > 12.52 && t < 12.74;
    front = { p: fp, mode: holding || onDoor ? 'fist' : 'open' };
    back = { p: bp, mode: t < 11.0 || (t > 11.5 && t < 11.95) ? 'fist' : 'open' };
    if (t >= 11.62) apron = t < 12.43 ? 'hand' : 'horn';
    depth = E.io2(inv(12.96, 13.38, t));
    a = 1 - E.in2(inv(13.04, 13.42, t));
    if (t > 13.44) a = 0;
  } else {
    // the final image: standing in the open doorway, facing the mosque, calm
    x = 902; apron = 'horn';
    const lift = spring(t - 20.0, 0.8, 7);
    lean = -0.02 + breath; head = -0.07 * lift + Math.sin(t * 1.3) * 0.006;
    const P0 = smithBase(x, lean, 0);
    front = { p: polarP(P0.shoulder, 86, 238), mode: 'open' };
    back = { p: polarP(P0.shoulder, 94, 238), mode: 'open' };
  }
  const P = smithBase(x, lean, crouch);
  P.head = head; P.apron = apron === 'worn' ? 'worn' : null; P.a = a; P.depth = depth;
  if (feet) P.feet = feet;
  P.front = front; P.back = back; P.hammer = hammer;
  const J = solve(P);
  let face = null, headP = null;
  if (hammer) {
    // the hammer never sinks into the iron: lift its angle so the face just touches the work
    const g = J.front.gripW;
    let fc = hammerFace(g, hammer.a, SM);
    if (t < 3.6 && fc[1] > IRON_TOP && fc[0] > BAR.x0 && fc[0] < BAR.x1 + 30) {
      const Rr = Math.hypot(HAMMER.L, HAMMER.half) * SM, phi = Math.atan2(HAMMER.half, HAMMER.L);
      const sn = clamp((IRON_TOP - g[1]) / Rr, -1, 1);
      hammer.a = Math.asin(sn) - phi;
      fc = hammerFace(g, hammer.a, SM);
    }
    face = fc;
    headP = [g[0] + Math.cos(hammer.a) * HAMMER.L * SM, g[1] + Math.sin(hammer.a) * HAMMER.L * SM];
  }
  return { P, J, face, head: headP, apron, t };
}
const mixP = (p, q, u) => [lerp(p[0], q[0], u), lerp(p[1], q[1], u)];
export function doorOpen(t) {
  if (t < 12.56) return 1;
  return clamp(1 - 0.9 * spring(t - 12.56, 0.5, 12), 0.04, 1);
}
function doorHandle(t) { const s = doorOpen(t); return [DOOR.hinge - (DOOR.hinge - 816) * s, 846]; }
export const fireLevel = (t) => (t < 11 ? 1 : lerp(1, 0.26, E.io2(inv(11, 12.7, t))));
const heat = (t) => (t < 9.6 ? 1 : lerp(1, 0.3, E.out2(inv(9.6, 14, t))));

// the apron when it is off the body: in the hand, then swinging on the peg
function apronXf(t, S) {
  if (S.apron === 'hand') {
    const g = S.J.toW(S.J.front.wrist);
    const held = { x: g[0] - 6, y: g[1] - 6, a: 0.06 * Math.sin(t * 8) * inv(11.9, 12.1, t), sy: 1 };
    const u = E.io2(inv(11.62, 11.9, t));
    const worn = { x: S.P.x + 24 * SM, y: HIPY - 214 * SM, a: 0, sy: 1 };
    return { x: lerp(worn.x, held.x, u), y: lerp(worn.y, held.y, u), a: lerp(worn.a, held.a, u), sy: 1 };
  }
  const k = t - 12.43;
  return { x: HORN[0], y: HORN[1] + 4, a: 0.12 * Math.exp(-k * 3) * Math.cos(k * 9), sy: lerp(1, 0.55, E.out3(clamp(k / 0.18))) };
}

// ---------------------------------------------------------------- particles
function sparks(ctx, tp, z, warpSpeed) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  const burst = (c, P, n, seed, spread, dirBase, vmin, vmax, lmin, lmax, wscale) => {
    const age0 = tp - tau(c);
    if (age0 < 0 || age0 > lmax + 0.1) return;
    for (let i = 0; i < n; i++) {
      const life = lmin + (lmax - lmin) * hash(i, seed + 1);
      const age = age0; if (age > life) continue;
      const ang = dirBase + (hash(i, seed + 2) - 0.5) * spread, sp = vmin + (vmax - vmin) * hash(i, seed + 3);
      const vx = Math.cos(ang) * sp, vy = Math.sin(ang) * sp, g = 1500, drag = Math.exp(-age * 1.2);
      const x = P[0] + vx * age * drag, y = P[1] + vy * age * drag + 0.5 * g * age * age;
      const cvx = vx * drag, cvy = vy * drag + g * age;
      const k = 1 - age / life, len = 0.026 * Math.max(0.12, warpSpeed);
      ctx.strokeStyle = `rgba(255,${Math.round(200 + 55 * k)},${Math.round(120 + 110 * k)},${0.9 * k + 0.1})`;
      ctx.lineWidth = (1.6 + 2.4 * k) * wscale;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - cvx * len, y - cvy * len); ctx.stroke();
      if (warpSpeed < 0.6) glow(ctx, x, y, 9 * wscale, '255,190,90', 0.5 * k * (1 - warpSpeed));
    }
  };
  STRIKES.forEach((c, i) => burst(c, C.contacts[i], 30, 100 + i * 10, 2.5, -Math.PI / 2 + 0.25, 380, 980, 0.3, 0.85, 1));
  burst(C.scaleAt, C.scaleP, 16, 300, 1.6, -Math.PI / 2 - 0.5, 260, 620, 0.9, 1.5, 0.9);
  ctx.restore();
}
function flashes(ctx, t) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  STRIKES.forEach((c, i) => { const k = t - c; if (k >= 0 && k < 0.16) glow(ctx, C.contacts[i][0], C.contacts[i][1], 150 * (1 - k * 2), '255,220,150', 0.9 * (1 - k / 0.16)); });
  ctx.restore();
}
function embers(ctx, tp, fire, z, area) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 34; i++) {
    const P = 2.4 + 1.8 * hash(i, 41), age = (tp + P * hash(i, 42)) % P, k = age / P;
    const x = 70 + 180 * hash(i, 43) + Math.sin(age * 2.1 + i) * 26 + age * 36 * (hash(i, 44) - 0.2);
    const y = 1050 - age * (110 + 70 * hash(i, 45));
    const al = Math.sin(Math.PI * k) * fire * (0.55 + 0.45 * hash(i, 46));
    if (y < area[1] - 20 || al < 0.02) continue;
    ctx.fillStyle = `rgba(255,${150 + Math.round(70 * (1 - k))},60,${al})`;
    ctx.beginPath(); ctx.arc(x, y, 2.2 + 1.6 * hash(i, 47), 0, TAU); ctx.fill();
  }
  // embers floating in the room (they hang in the air during the takbir)
  for (let i = 0; i < 26; i++) {
    const P = 5 + 4 * hash(i, 51), age = (tp + P * hash(i, 52)) % P, k = age / P;
    const x = 300 + 560 * hash(i, 53) + Math.sin(age * 0.9 + i * 2) * 40;
    const y = 1000 - 620 * hash(i, 54) - age * 26;
    const al = Math.sin(Math.PI * k) * (0.35 + 0.65 * fire) * 0.85;
    ctx.fillStyle = `rgba(255,${170 + Math.round(60 * hash(i, 55))},80,${al})`;
    ctx.beginPath(); ctx.arc(x, y, 1.6 + 1.8 * hash(i, 56), 0, TAU); ctx.fill();
    glow(ctx, x, y, 10, '255,150,60', al * 0.35);
  }
  ctx.restore();
}
function smoke(ctx, tp, fire, list) {
  ctx.save(); ctx.globalCompositeOperation = 'multiply';
  for (const [x0, y0, n, rise, seed, a0] of list) {
    for (let i = 0; i < n; i++) {
      const P = 3.6 + 1.2 * hash(i, seed), age = (tp + P * hash(i, seed + 1)) % P, k = age / P;
      const x = x0 + Math.sin(age * 1.1 + i * 1.7) * 30 + age * 12, y = y0 - age * rise;
      const r = 40 + 150 * k;
      ctx.globalAlpha = a0 * Math.sin(Math.PI * k) * (0.4 + 0.6 * fire);
      ctx.drawImage(A.dark, x - r, y - r, r * 2, r * 2);
    }
  }
  ctx.restore();
}
function motes(ctx, tp, area, rgb, n, seed, a0, z) {
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  const [x0, y0, x1, y1] = area;
  for (let i = 0; i < n; i++) {
    const x = x0 + (x1 - x0) * ((hash(i, seed) + tp * 0.006 * (hash(i, seed + 1) - 0.4) + noise1(tp * 0.15 + i, seed + 2) * 0.03 + 10) % 1);
    const y = y0 + (y1 - y0) * ((hash(i, seed + 3) - tp * 0.01 * (0.3 + hash(i, seed + 4)) + 10) % 1);
    const r = (1.4 + 2.2 * hash(i, seed + 5)) / Math.max(0.6, z) * 1.3;
    const al = a0 * (0.4 + 0.6 * (0.5 + 0.5 * Math.sin(tp * (0.8 + hash(i, seed + 6)) + i)));
    ctx.globalAlpha = al; ctx.drawImage(A.soft, x - r * 2, y - r * 2, r * 4, r * 4);
  }
  ctx.restore();
}
function rods(ctx, S, rgb = INK) {
  const lines = rodLines(S.J, S.P, 1300);
  const hc = headCircle(S.P, S.J);
  ctx.save();
  ctx.beginPath(); ctx.rect(-2000, -2000, 6000, 6000); ctx.moveTo(hc.c[0] + hc.r, hc.c[1]); ctx.arc(hc.c[0], hc.c[1], hc.r, 0, TAU); ctx.clip('evenodd');
  ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = 0.5 * (S.P.a ?? 1); ctx.strokeStyle = rgb; ctx.lineCap = 'round';
  ctx.lineWidth = 3.4 * S.P.s;
  for (const [a, b] of lines) { ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  ctx.globalAlpha = 0.8 * (S.P.a ?? 1); ctx.lineWidth = 2;
  for (const [a] of lines) { ctx.beginPath(); ctx.arc(a[0], a[1], 5 * S.P.s, 0, TAU); ctx.stroke(); }
  ctx.restore();
}

// light rings from a minaret: the call to prayer shown as light only
export function rings(ctx, t, cx, cy, list, rgb, speed = 640) {
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  for (const [t0, A0] of list) {
    const k = t - t0; if (k <= 0) continue;
    const r = k * speed; if (r > 2300) continue;
    const a = A0 * Math.max(0, 1 - r / 2300) * clamp(k / 0.12);
    ring(ctx, cx, cy, r, 30 + r * 0.04, rgb, a);
  }
  ctx.restore();
}
export const TAKBIR_RINGS = [[5.16, 0.62], [5.46, 0.55], [5.78, 0.55], [6.08, 0.62], [6.9, 0.3], [8.15, 0.28], [9.4, 0.26]];
const FINAL_RINGS = [[19.9, 0.16], [20.9, 0.16], [21.9, 0.16]];

function panel(ctx, path, color, a, edge = INK, lw = 2.4) {
  ctx.globalAlpha = a; ctx.fillStyle = color; ctx.fill(path, 'evenodd');
  if (edge) { ctx.globalAlpha = Math.min(1, a + 0.05); ctx.strokeStyle = edge; ctx.lineWidth = lw; ctx.stroke(path); }
}

// ---------------------------------------------------------------- FORGE draw
export function drawForge(ctx, t, view) {
  const { z, rect } = view, tp = tau(t), fire = fireLevel(t), hot = heat(t), open = doorOpen(t);
  const S = smith(t);
  drawBaseLight(ctx, 'warm', rect[0], rect[1], rect[2], rect[3], view.flick);
  // the window: dusk sky and the distant minaret (drifted back from the screen: soft)
  ctx.save();
  ctx.beginPath(); arch(ctx, WIN.x0, WIN.x1, WIN.yb, WIN.ys, WIN.ya); ctx.clip();
  ctx.globalCompositeOperation = 'screen'; glow(ctx, 590, 330, 260, '255,214,140', 0.55);
  const call = clamp((t - 5.1) / 0.3) * (1 - clamp((t - 7.5) / 2)) + (t > 19.6 ? 0.3 : 0);
  if (call > 0) glow(ctx, MINARET_F[0], MINARET_F[1], 160, '255,230,170', 0.6 * call);
  ctx.globalCompositeOperation = 'multiply'; ctx.filter = `blur(${(2.6 * z).toFixed(1)}px)`;
  panel(ctx, F.minaret, '#7A4426', 0.52, null);
  ctx.filter = 'none';
  ctx.restore();
  // the doorway: the golden world outside (also glimpsed through the door's punched star)
  ctx.save();
  ctx.beginPath(); arch(ctx, DOOR.x0, DOOR.x1, DOOR.yb, DOOR.ys, DOOR.ya); ctx.clip();
  ctx.transform(DOOR_MAP.s, 0, 0, DOOR_MAP.s, DOOR_MAP.cx - DOOR_MAP.ex * DOOR_MAP.s, DOOR_MAP.cy - DOOR_MAP.ey * DOOR_MAP.s);
  if (open < 0.995) drawExterior(ctx, t, { z: z * DOOR_MAP.s, rect: [-700, -1300, 1900, 2100], inDoor: true, flick: 0 });
  else { ctx.globalCompositeOperation = 'screen'; glow(ctx, 0, 0, 0, '0,0,0', 0); ctx.fillStyle = 'rgba(255,200,120,0.55)'; ctx.fillRect(-1000, -2000, 4000, 6000); }
  ctx.restore();
  ctx.globalCompositeOperation = 'multiply';
  panel(ctx, F.wall, '#C28E58', 0.33, null);
  // qamariya glass
  for (const [x, y, c] of F.qam) { ctx.globalAlpha = 0.6; ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, 13, 0, TAU); ctx.fill(); ctx.globalAlpha = 0.9; ctx.strokeStyle = INK; ctx.lineWidth = 3.5; ctx.stroke(); }
  panel(ctx, F.hood, '#6B3A20', 0.86);
  ctx.globalAlpha = 0.35; ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke(F.bricks);
  drawFire(ctx, t, tp, fire);
  ctx.globalCompositeOperation = 'multiply';
  panel(ctx, F.rack, '#3A1C0E', 0.9); panel(ctx, F.tools, '#2A1209', 0.88);
  panel(ctx, F.grille, '#2A1209', 0.9); panel(ctx, F.tracery, '#2A1209', 0.85);
  // the door, swinging on its right-hand hinge
  ctx.save(); ctx.translate(DOOR.hinge, 0); ctx.scale(open, 1); ctx.translate(-DOOR.hinge, 0);
  panel(ctx, F.door, '#4A2614', 0.9, INK, 2.4 / Math.max(0.2, open));
  ctx.restore();
  // light from the open door
  if (open < 0.98) {
    const L = (1 - open) / 0.96;
    ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.filter = `blur(${(16 * z).toFixed(1)}px)`;
    const g = ctx.createLinearGradient(DOOR.x1, 0, 420, 0); g.addColorStop(0, `rgba(255,205,120,${0.42 * L})`); g.addColorStop(1, 'rgba(255,205,120,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(DOOR.x0 + 10, DOOR.ya + 40); ctx.lineTo(DOOR.x1, DOOR.ya + 60); ctx.lineTo(DOOR.x1, FLOOR); ctx.lineTo(380, FLOOR + 30); ctx.lineTo(560, 760); ctx.closePath(); ctx.fill();
    ctx.filter = 'none'; glow(ctx, 910, 900, 360, '255,200,120', 0.3 * L);
    ctx.restore();
    motes(ctx, tp, [560, 520, 1000, FLOOR], '255,220,160', 26, 900, 0.55 * L, z);
  }
  ctx.globalCompositeOperation = 'multiply';
  panel(ctx, F.stump, '#4A2614', 0.88);
  ctx.globalAlpha = 0.85; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(593, 1044); ctx.lineTo(707, 1044); ctx.moveTo(596, 1152); ctx.lineTo(705, 1152); ctx.stroke();
  panel(ctx, F.anvil, '#24100A', 0.94);
  // the work: a bar whose far end is red hot
  {
    const g = ctx.createLinearGradient(BAR.x0, 0, BAR.x1, 0);
    g.addColorStop(0, '#2B1B12'); g.addColorStop(0.32, '#3A1E12'); g.addColorStop(0.5, mixHot(hot * 0.6)); g.addColorStop(1, mixHot(hot));
    ctx.globalAlpha = 0.95; ctx.fillStyle = g; ctx.beginPath(); rrect(ctx, BAR.x0, BAR.y - BAR.h / 2, BAR.x1 - BAR.x0, BAR.h, 5); ctx.fill();
    ctx.globalCompositeOperation = 'lighter';
    glow(ctx, 700, BAR.y, 130, '255,120,40', 0.5 * hot * (0.9 + 0.1 * noise1(t * 7, 9)));
    ctx.globalAlpha = 0.8 * hot; ctx.fillStyle = 'rgb(255,170,70)'; ctx.fillRect(630, BAR.y - 3, BAR.x1 - 640, 5);
    ctx.globalAlpha = 1;
  }
  ctx.globalCompositeOperation = 'multiply';
  // the hammer once it is set down (head on the floor, handle against the stump)
  if (t >= 10.9) drawHammerAt(ctx, C.rest.g, C.rest.a);
  drawLantern(ctx, t, z);
  panel(ctx, F.floor, '#3A1C0E', 0.88);
  // the blacksmith (pulled back from the screen as he leaves: larger, softer, fainter)
  if (S.P.a > 0.01) {
    if (S.P.depth > 0.02) {
      const k = 1 + 0.42 * S.P.depth, cx = S.P.x, cy = S.P.y - 60;
      view.layer(ctx, 22 * S.P.depth * z, S.P.a, (c) => { c.translate(cx, cy); c.scale(k, k); c.translate(-cx, -cy); drawPuppet(c, { ...S.P, a: 1 }, S.J); });
    }
    else { rods(ctx, S); drawPuppet(ctx, S.P, S.J); }
  }
  if (S.apron !== 'worn') drawApron(ctx, apronXf(t, S));
  // fire light, sparks, embers, smoke
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  glow(ctx, 160, 1000, 460, '255,120,40', 0.18 * fire * (0.85 + 0.15 * noise1(tp * 6, 4)));
  ctx.restore();
  flashes(ctx, t);
  sparks(ctx, tp, z, warpAt(t));
  embers(ctx, tp, fire, z, view.rect);
  smoke(ctx, tp, fire, [[150, 880, 6, 70, 600, 0.12], [178, 120, 5, 50, 640, 0.08]]);
  rings(ctx, t, MINARET_F[0], MINARET_F[1], t < 19 ? TAKBIR_RINGS : FINAL_RINGS, '255,214,140');
  motes(ctx, tp, [0, 100, 1080, 1180], '255,220,170', 50, 700, 0.32, z);
}
// a hanging lantern held far from the cloth, near the lamp: its shadow is large and soft (depth)
function drawLantern(ctx, t, z) {
  const sway = 0.045 * Math.sin(t * 1.15) + 0.012 * Math.sin(t * 2.7 + 1);
  ctx.save(); ctx.translate(752, 40); ctx.rotate(sway); ctx.scale(1.25, 1.25);
  ctx.filter = `blur(${(7 * z).toFixed(1)}px)`; ctx.globalCompositeOperation = 'multiply';
  ctx.globalAlpha = 0.55; ctx.strokeStyle = '#3A1C0E'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 70); ctx.stroke();
  const body = new Path2D();
  body.moveTo(-14, 70); body.quadraticCurveTo(-30, 80, -30, 96); body.lineTo(-44, 112); body.lineTo(-38, 196); body.lineTo(-18, 222); body.lineTo(-6, 248); body.lineTo(6, 248); body.lineTo(18, 222); body.lineTo(38, 196); body.lineTo(44, 112); body.lineTo(30, 96); body.quadraticCurveTo(30, 80, 14, 70); body.closePath();
  ctx.globalAlpha = 0.55; ctx.fillStyle = '#3A1C0E'; ctx.fill(body);
  ctx.globalAlpha = 0.5;
  for (const [x0, x1, c] of [[-34, -14, '#C2341E'], [-8, 8, '#E8B04A'], [14, 34, '#1F7A6E']]) { ctx.fillStyle = c; ctx.fillRect(x0, 118, x1 - x0, 70); }
  ctx.filter = 'none'; ctx.restore();
}
function mixHot(k) { return `rgb(${Math.round(60 + 195 * k)},${Math.round(30 + 120 * k * k)},${Math.round(18 + 30 * k)})`; }
function drawHammerAt(ctx, g, a) {
  const P = new Path2D(), Hd = new Path2D();
  rrect(P, -24, -6, HAMMER.L - 10, 12, 5); rrect(Hd, HAMMER.L - HAMMER.thick, -HAMMER.half, HAMMER.thick * 2, HAMMER.half * 2, 5);
  dot(Hd, HAMMER.L, -18, 3); dot(Hd, HAMMER.L, 0, 3); dot(Hd, HAMMER.L, 18, 3);
  ctx.save(); ctx.translate(g[0], g[1]); ctx.rotate(a); ctx.scale(SM, SM);
  panel(ctx, P, '#8A5A30', 0.86); panel(ctx, Hd, '#2B1B12', 0.93);
  ctx.restore();
}
function drawApron(ctx, xf) {
  const Q = LOOKS.smith.parts;
  ctx.save(); ctx.translate(xf.x, xf.y); ctx.rotate(xf.a); ctx.scale(SM, SM * xf.sy); ctx.translate(-24, 214);
  panel(ctx, Q.apron, '#4A230F', 0.92);
  ctx.globalAlpha = 0.9; ctx.strokeStyle = '#4A230F'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(2, -212); ctx.quadraticCurveTo(20, -236, 38, -208); ctx.stroke();
  ctx.restore();
}

// ---------------------------------------------------------------- EXTERIOR (golden hour, the mosque seen from outside)
const X = {};
const MINARET_X = [955, 392];
function buildExterior() {
  const m = P2();
  // hall with stepped crenellations
  const top = [[600, 906]];
  for (let x = 600; x < 1010; x += 30) top.push([x, 906, 1], [x, 890, 1], [x + 16, 890, 1], [x + 16, 906, 1]);
  top.push([1010, 906, 1], [1010, FLOOR + 4, 1], [600, FLOOR + 4, 1]);
  poly(m, top);
  for (const x of [624, 700, 776]) arch(m, x, x + 32, 1092, 1016, 990);
  arch(m, 852, 912, FLOOR + 4, 1104, 1066);
  for (let x = 616; x < 1000; x += 22) dot(m, x, 934, 3.4);
  for (const x of [640, 716, 792]) dot(m, x + 0, 1130, 7);
  // drum and dome
  const d = P2();
  rrect(d, 680, 836, 180, 72, 6);
  for (let x = 696; x < 850; x += 26) arch(d, x, x + 12, 896, 864, 852);
  const dm = crPath(P2(), [[668, 838, 1], [666, 792], [700, 720], [748, 662], [770, 630, 1], [792, 662], [840, 720], [874, 792], [872, 838, 1]]);
  for (let x = 700; x <= 840; x += 28) dot(dm, x, 812, 3.2);
  const sp = P2(); poly(sp, [[767, 632], [767, 608], [773, 608], [773, 632]]); dot(sp, 770, 600, 7);
  // minaret
  const mn = P2();
  poly(mn, [[930, FLOOR + 4], [936, 404], [920, 404], [926, 386], [984, 386], [990, 404], [974, 404], [980, FLOOR + 4]]);
  for (const y of [560, 700, 840, 990]) arch(mn, 949, 961, y + 30, y + 8, y);
  for (let x = 936; x <= 974; x += 9.5) dot(mn, x, 418, 2.6);
  const mu = P2();
  poly(mu, [[941, 386], [942, 310], [968, 310], [969, 386]]);
  poly(mu, [[934, 310], [976, 310], [972, 298], [938, 298]]);
  dot(mu, 955, 350, 4);
  const mt = P2(); poly(mt, [[942, 298], [955, 246], [968, 298]]); dot(mt, 955, 238, 6);
  X.mosque = [m, d, dm, sp, mn, mu, mt];
  X.crescents = [[770, 584, 11], [955, 222, 9]];
  // palms
  X.palms = [palm(150, 640, 0.06, 11), palm(296, 470, -0.08, 23), palm(1060, 420, -0.05, 31)];
  const gr = P2(); gr.moveTo(-800, 2200); gr.lineTo(-800, FLOOR + 6);
  for (let x = -800; x < 1900; x += 90) gr.quadraticCurveTo(x + 45, FLOOR - 6 - 10 * Math.sin(x * 0.01), x + 90, FLOOR + 2 + 4 * Math.sin(x * 0.02));
  gr.lineTo(1900, 2200); gr.closePath();
  for (let x = -60; x < 1140; x += 64) almond(gr, x, FLOOR + 36, 26, 4, 0);
  X.ground = gr;
  const dunes = P2(); dunes.moveTo(-800, 1300); dunes.lineTo(-800, 1080);
  for (let x = -800; x < 1900; x += 220) dunes.quadraticCurveTo(x + 110, 1030 + 30 * Math.sin(x), x + 220, 1090);
  dunes.lineTo(1900, 1300); dunes.closePath();
  X.dunes = dunes;
}
function palm(x, h, lean, seed) {
  const trunk = P2(), R = rng(seed);
  const tx = x + lean * h;
  trunk.moveTo(x - 12, FLOOR + 4); trunk.quadraticCurveTo(x + lean * h * 0.3 - 10, FLOOR - h * 0.5, tx - 6, FLOOR - h);
  trunk.lineTo(tx + 6, FLOOR - h); trunk.quadraticCurveTo(x + lean * h * 0.3 + 10, FLOOR - h * 0.5, x + 12, FLOOR + 4); trunk.closePath();
  for (let k = 1; k < 9; k++) { const u = k / 9; almond(trunk, lerp(x, tx, u * u), FLOOR - h * u, 10, 2.2, 0.3); }
  const fronds = [];
  for (let i = 0; i < 9; i++) fronds.push({ a: -Math.PI / 2 + (i - 4) * 0.42 + (R() - 0.5) * 0.15, len: 150 + R() * 70, seed: i });
  return { trunk, top: [tx, FLOOR - h], fronds };
}
function drawPalm(ctx, pm, t, a = 0.86) {
  panel(ctx, pm.trunk, '#3A1C0E', a);
  for (const f of pm.fronds) {
    const ang = f.a + noise1(t * 0.6 + f.seed, 77) * 0.05;
    const p = P2();
    const c = Math.cos(ang), s = Math.sin(ang), L = f.len;
    const droop = (u) => [pm.top[0] + c * L * u, pm.top[1] + s * L * u + 70 * u * u];
    const N = 10, up = [], dn = [];
    for (let k = 0; k <= N; k++) {
      const u = k / N, [px, py] = droop(u), w = Math.sin(Math.PI * Math.min(1, u * 1.15)) * 18 + 2;
      up.push([px - s * w, py + c * w]); dn.push([px + s * w * 0.7, py - c * w * 0.7]);
    }
    poly(p, [...up, ...dn.reverse()]);
    for (let k = 2; k < N; k += 2) { const [px, py] = droop(k / N); dot(p, px, py, 2.2); }
    panel(ctx, p, '#3A1C0E', a);
  }
}
export function drawExterior(ctx, t, view) {
  const { z, rect } = view;
  drawBaseLight(ctx, 'gold', rect[0], rect[1], rect[2], rect[3], view.flick || 0);
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  glow(ctx, 790, 960, 520, '255,236,190', 0.6); glow(ctx, 790, 960, 160, '255,250,225', 0.65);
  ctx.restore();
  ctx.globalCompositeOperation = 'multiply';
  ctx.save(); ctx.filter = `blur(${(5 * z).toFixed(1)}px)`; panel(ctx, X.dunes, '#B06A34', 0.35, null); ctx.restore();
  ctx.globalCompositeOperation = 'multiply';
  for (const part of X.mosque) panel(ctx, part, '#3A1C0E', 0.9);
  ctx.globalAlpha = 0.9; ctx.strokeStyle = '#3A1C0E'; ctx.lineWidth = 4;
  for (const [x, y, r] of X.crescents) { ctx.beginPath(); ctx.arc(x, y, r, Math.PI * 0.15, Math.PI * 1.85); ctx.stroke(); }
  for (const pm of X.palms) drawPalm(ctx, pm, t);
  panel(ctx, X.ground, '#4A2410', 0.86);
  // birds
  ctx.globalAlpha = 0.8; ctx.strokeStyle = '#3A1C0E'; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = 4.5;
  for (let i = 0; i < 4; i++) {
    const bx = -80 + ((t - 12) * (70 + 18 * i) + 260 * i) % 1300, by = 300 + 52 * i + Math.sin(t * 1.3 + i) * 10, f = Math.sin(t * 11 + i * 1.9) * 0.55;
    ctx.beginPath(); ctx.moveTo(bx - 18, by - 10 * f - 2); ctx.quadraticCurveTo(bx - 8, by - 6, bx, by); ctx.quadraticCurveTo(bx + 8, by - 6, bx + 18, by - 10 * f - 2); ctx.stroke();
  }
  // the blacksmith walking toward the mosque (only once he has stepped out)
  if (t > 13.3 && t < 15) {
    const w = walk(t, 13.4, 14.75, 330, 570, 3), s = 0.58;
    const P = { look: 'smith', x: w.x, y: FLOOR - (BONES.ankle + 342) * s - w.bob * 4, sx: 1, s, lean: 0.06, head: -0.02, apron: null, a: 1,
      feet: w.feet.map(([fx, l]) => [fx, FLOOR - BONES.ankle * s - l * 16, -0.18 * l]) };
    const sh = [P.x + 10 * s, P.y - 226 * s];
    const sw = Math.sin(Math.PI * w.phase) * 18;
    P.front = { p: polarP(sh, 84 - sw, 236 * s), mode: 'open' }; P.back = { p: polarP(sh, 96 + sw, 236 * s), mode: 'open' };
    const J = solve(P);
    const S = { P, J };
    if (!view.inDoor) rods(ctx, S);
    drawPuppet(ctx, P, J);
  }
  const ringsList = [[13.9, 0.22], [14.5, 0.2], [15.1, 0.18], [19.9, 0.18], [20.9, 0.18], [21.9, 0.18]];
  rings(ctx, t, MINARET_X[0], MINARET_X[1], ringsList, '255,224,160', 520);
  if (!view.inDoor) motes(ctx, t, [0, 100, 1080, 1180], '255,230,170', 40, 800, 0.4, z);
}

// ---------------------------------------------------------------- OFFICE (today, cold light, grey paper)
const O = {};
const MAN = { x: 690, y: 905, s: 0.92 };
const MINARET_O = [975, 346];
function buildOffice() {
  const wall = P2(); wall.rect(-40, 0, 1160, FLOOR + 4); wall.rect(760, 170, 280, 450);
  O.wall = wall;
  const city = P2(), R = rng(99);
  for (let x = 750; x < 1050;) {
    const w = 34 + R() * 40, h = 120 + R() * 240, y = 630 - h;
    if (x > 950 && x < 1000) { x = 1002; continue; }
    city.rect(x, y, w, h + 10);
    for (let yy = y + 14; yy < 620; yy += 22) for (let xx = x + 8; xx < x + w - 8; xx += 13) if (R() > 0.35) city.rect(xx, yy, 5, 8);
    x += w + 4 + R() * 10;
  }
  const mn = P2(); poly(mn, [[968, 640], [969, 352], [961, 352], [964, 340], [986, 340], [989, 352], [981, 352], [982, 640]]);
  poly(mn, [[970, 340], [975, 300], [980, 340]]);
  const dm = P2(); dm.moveTo(1000, 640); dm.lineTo(1000, 560); dm.bezierCurveTo(1002, 528, 1020, 516, 1032, 508); dm.bezierCurveTo(1044, 516, 1060, 528, 1062, 560); dm.lineTo(1062, 640); dm.closePath();
  O.city = city; O.minaret = mn; O.mdome = dm;
  const blinds = P2();
  for (let k = 0; k < 9; k++) rrect(blinds, 762, 180 + k * 50, 276, 17, 3);
  blinds.rect(898, 172, 4, 448);
  O.blinds = blinds;
  const frame = P2(); frame.rect(748, 158, 304, 474); frame.rect(762, 172, 276, 446); O.frame = frame;
  const clock = P2(); dot(clock, 330, 360, 72); dot(clock, 330, 360, 61);
  O.clockRim = clock;
  const face = P2(); dot(face, 330, 360, 61);
  for (let i = 0; i < 12; i++) { const a = (i * TAU) / 12, r0 = i % 3 ? 50 : 44; const p = [330 + Math.cos(a) * r0, 360 + Math.sin(a) * r0], q = [330 + Math.cos(a) * 56, 360 + Math.sin(a) * 56]; const nx = -Math.sin(a) * (i % 3 ? 2 : 3.5), ny = Math.cos(a) * (i % 3 ? 2 : 3.5); poly(face, [[p[0] + nx, p[1] + ny], [q[0] + nx, q[1] + ny], [q[0] - nx, q[1] - ny], [p[0] - nx, p[1] - ny]]); }
  O.clockFace = face;
  const desk = P2(); rrect(desk, 110, 815, 452, 22, 4); desk.rect(120, 837, 132, FLOOR - 837 + 4); desk.rect(530, 837, 18, FLOOR - 837 + 4);
  for (const y of [880, 980, 1080]) desk.rect(134, y, 104, 5);
  for (const y of [858, 958, 1058]) desk.rect(170, y, 32, 8);
  O.desk = desk;
  const lap = P2(); rrect(lap, 296, 803, 208, 12, 4);
  poly(lap, [[312, 805], [496, 805], [522, 616], [336, 600]]);
  poly(lap, [[326, 794], [484, 794], [506, 630], [348, 616]]);
  O.laptop = lap; O.screen = [[326, 794], [484, 794], [506, 630], [348, 616]];
  const papers = P2(); for (let k = 0; k < 5; k++) rrect(papers, 140 + k * 2 - (k % 2) * 4, 806 - k * 5, 92, 4, 1); O.papers = papers;
  const mug = P2(); rrect(mug, 234, 766, 36, 48, 6); dot(mug, 230, 788, 13); dot(mug, 230, 788, 8); O.mug = mug;
  const phone = P2(); rrect(phone, 522, 736, 32, 66, 6); rrect(phone, 526, 742, 24, 52, 3); poly(phone, [[532, 802], [544, 802], [552, 815], [524, 815]]); O.phone = phone;
  const chair = P2();
  rrect(chair, 596, 904, 208, 20, 8);
  crPath(chair, [[776, 905, 1], [772, 760], [786, 650], [806, 640], [814, 700], [806, 905, 1]]);
  chair.rect(690, 924, 16, 150); rrect(chair, 590, 1072, 220, 14, 6);
  for (const x of [604, 698, 796]) dot(chair, x, FLOOR - 16, 15);
  O.chair = chair;
  const fl = P2(); fl.rect(-60, FLOOR, 1200, 120); for (let x = 0; x < 1100; x += 120) fl.rect(x, FLOOR + 44, 60, 3); O.floor = fl;
  const base = P2(); base.rect(-40, 1136, 1160, 18); O.skirt = base;
}
// the modern man: seated, facing left toward the laptop, his back to the window
export function man(t) {
  const s = MAN.s;
  let lean = 0.2, head = 0.12;
  const pulse = (t0, w = 0.16) => Math.exp(-Math.pow((t - t0 - 0.06) / w, 2));
  const taps = (seed, rate) => Math.max(0, Math.sin(t * rate + seed)) * 7;
  let front = { p: [452, 796 - taps(0, 23)], mode: 'open', dir: Math.PI * 0.94 };
  let back = { p: [488, 794 - taps(1.7, 19)], mode: 'open', dir: Math.PI * 0.94 };
  // «طب طب طب»: the near hand pats the air above the phone (wait, wait, wait)
  const patW = inv(14.6, 14.82, t) * (1 - inv(15.86, 16.06, t));
  if (patW > 0) {
    const dip = pulse(14.72) + pulse(15.28) + pulse(15.7);
    const pat = [545, 740 + dip * 16];
    front = { p: mixP(front.p, pat, E.io2(patW)), mode: 'open', dir: Math.PI * (patW > 0.5 ? 1.0 : 0.94) };
    head += 0.1 * patW;
  }
  // «كمل كمل كمل»: three hard keystrokes and nods
  const kml = [15.9, 16.48, 17.16].reduce((a, c) => a + pulse(c, 0.1), 0);
  head += kml * 0.1; lean += kml * 0.03;
  front.p = [front.p[0], front.p[1] + kml * 10]; back.p = [back.p[0], back.p[1] + kml * 10];
  // «مرة دي بس . ده مرة واحدة»: one finger up, just this once
  const one = inv(17.72, 17.98, t) * (1 - inv(19.3, 19.55, t));
  if (one > 0) {
    const shake = (pulse(18.22, 0.07) + pulse(18.36, 0.07) + pulse(18.72, 0.1) * 1.4 + pulse(19.28, 0.08) + pulse(19.48, 0.08)) * 10;
    const up = [528, 748 - shake * 0.6 - inv(18.6, 18.8, t) * 12 * (1 - inv(19.6, 19.8, t))];
    front = { p: mixP(front.p, up, E.outBackSoft(clamp(one))), mode: one > 0.4 ? 'point' : 'open', dir: -Math.PI / 2 + 0.08, bend: 1 };
    head -= 0.06 * one; lean -= 0.06 * one;
  }
  const P = { look: 'modern', x: MAN.x, y: MAN.y, sx: -1, s, lean, head, apron: null, a: 1,
    feet: [[548, FLOOR - BONES.ankle * s, 0], [518, FLOOR - BONES.ankle * s, 0]], front, back };
  return { P, J: solve(P) };
}
export function drawOffice(ctx, t, view) {
  const { z, rect } = view;
  drawBaseLight(ctx, 'cold', rect[0], rect[1], rect[2], rect[3], 0);
  // view through the window: the city (drifted back: soft) and a small far minaret among the towers
  ctx.save(); ctx.beginPath(); ctx.rect(762, 172, 276, 446); ctx.clip();
  ctx.globalCompositeOperation = 'screen'; glow(ctx, 900, 420, 330, '215,228,240', 0.45);
  ctx.globalCompositeOperation = 'multiply'; ctx.filter = `blur(${(2.4 * z).toFixed(1)}px)`;
  panel(ctx, O.city, '#6A7684', 0.55, null); panel(ctx, O.minaret, '#6A7684', 0.5, null); panel(ctx, O.mdome, '#6A7684', 0.5, null);
  ctx.filter = 'none';
  ctx.restore();
  ctx.globalCompositeOperation = 'multiply';
  panel(ctx, O.wall, '#8C98A6', 0.36, null);
  panel(ctx, O.skirt, '#4A5562', 0.6, null);
  panel(ctx, O.blinds, '#3A434D', 0.82, INK_C, 1.6);
  panel(ctx, O.frame, '#2E353D', 0.92, INK_C, 1.6);
  // the clock: the minutes run away while he keeps going
  panel(ctx, O.clockFace, '#C9D3DC', 0.45, null);
  panel(ctx, O.clockRim, '#2E353D', 0.92, INK_C, 1.6);
  {
    const mins = 20 + 26 * E.io2(inv(17.8, 19.6, t)), hrs = 12 + mins / 60;
    const hand = (ang, len, w) => { ctx.save(); ctx.translate(330, 360); ctx.rotate(ang); ctx.globalAlpha = 0.92; ctx.fillStyle = '#1E2328'; ctx.beginPath(); rrect(ctx, -w / 2, -len, w, len + 10, w / 2); ctx.fill(); ctx.restore(); };
    hand(((hrs % 12) / 12) * TAU, 32, 8); hand((mins / 60) * TAU, 50, 5);
    const sec = Math.floor(t * 1) + (1 - Math.exp(-(t % 1) * 30)) * 0; hand(((sec * 6 + 120) * Math.PI) / 180, 54, 2);
    ctx.globalAlpha = 1; ctx.fillStyle = '#1E2328'; ctx.beginPath(); ctx.arc(330, 360, 6, 0, TAU); ctx.fill();
  }
  panel(ctx, O.desk, '#4E5863', 0.9, INK_C);
  panel(ctx, O.papers, '#9AA6B2', 0.8, INK_C, 1.4);
  panel(ctx, O.mug, '#5E6A76', 0.9, INK_C);
  smoke(ctx, t, 1, [[252, 760, 4, 34, 1200, 0.12]]);
  ctx.globalCompositeOperation = 'multiply';
  panel(ctx, O.chair, '#3A434D', 0.9, INK_C);
  panel(ctx, O.laptop, '#2E353D', 0.93, INK_C);
  // the screen: cold light and lines of work scrolling up
  ctx.save(); ctx.beginPath(); poly(ctx, O.screen); ctx.clip();
  ctx.globalCompositeOperation = 'screen'; glow(ctx, 416, 706, 150, '235,245,255', 0.85);
  ctx.globalCompositeOperation = 'multiply';
  const scroll = t * 26 + [15.9, 16.48, 17.16].reduce((a, c) => a + clamp((t - c) * 6) * 18, 0);
  for (let k = -2; k < 12; k++) {
    const y = 630 + ((k * 17 - scroll) % 204 + 204) % 204, w = 40 + 90 * hash(k + Math.floor((k * 17 - scroll) / 204) * 13, 5);
    ctx.globalAlpha = 0.55; ctx.fillStyle = '#56636F'; ctx.fillRect(352 + (y - 616) * -0.12 + 6, y, w, 6);
  }
  ctx.restore();
  // the phone lights up at the hour
  const ringOn = inv(14.8, 14.95, t) * (1 - inv(16.0, 16.4, t));
  ctx.globalCompositeOperation = 'multiply';
  panel(ctx, O.phone, '#2E353D', 0.93, INK_C);
  if (ringOn > 0) {
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    const beat = 0.75 + 0.25 * Math.sin(t * 9);
    glow(ctx, 538, 768, 70, '255,226,170', 0.75 * ringOn * beat);
    ctx.beginPath(); ctx.rect(526, 742, 24, 52); ctx.fillStyle = `rgba(255,232,190,${0.7 * ringOn})`; ctx.fill();
    ctx.restore();
    rings(ctx, t, 538, 768, [[14.85, 0.3 * ringOn], [15.25, 0.26 * ringOn], [15.65, 0.22 * ringOn]], '255,226,170', 300);
  }
  panel(ctx, O.floor, '#2E363F', 0.9, null);
  const M = man(t);
  rods(ctx, M, INK_C);
  drawPuppet(ctx, M.P, M.J);
  // the call still comes from the far minaret, faint, unanswered
  rings(ctx, t, MINARET_O[0], MINARET_O[1], [[14.95, 0.1], [15.7, 0.09], [16.45, 0.08]], '255,220,160', 420);
  ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(ctx, 470, 700, 330, '205,225,245', 0.16); ctx.restore();
  motes(ctx, t, [0, 100, 1080, 1180], '210,225,240', 22, 1300, 0.2, z);
}
