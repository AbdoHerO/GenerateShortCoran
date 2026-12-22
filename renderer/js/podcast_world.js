// Podcast reels: the world (style palettes, sets, props, character looks). Pure drawing functions of (t, state).
// Faceless rule: nothing here draws a face. Pictures inside frames, mirrors and screens are abstract shapes or a
// faceless silhouette. No religious depiction; no text (all text is drawn by podcast.js from the transcript).
import { TAU, clamp, lerp, hash, rgba, mixHex } from './util.js';

export const W = 1080, H = 1920;

// ---------------------------------------------------------------- styles
export const STYLES = {
  parchment: {
    gy: 1440, s: 1.95, line: '#3a2d27', lw: 3, grain: true, frame: true,
    sky: ['#f3e6cc', '#ecd9b6'], sun: '#f6c65b', cloud: '#fffaf0',
    wall: '#e6cfa6', wallShade: '#d8bb8c', trim: '#7a2b2b', floor: '#d9c39d', floorLine: 'rgba(122,90,58,0.25)',
    wood: '#a8643d', woodShade: '#7d4a2e', metal: '#9a8f80', fabric: ['#8fa287', '#c98c3a', '#b5654a', '#6f87a0'], glass: '#cfe3ea',
    plant: '#6f8f4e', leaf: '#86a45e', flower: '#c8553d', earth: '#c9a77c', water: '#9cc3d5', lamp: '#ffcf6b',
    ink: '#2a211d', accent: '#7a2b2b', hi: '#f2c24b', bubble: '#fffaf0', bubbleLine: '#7a2b2b', shadow: 'rgba(80,50,30,0.18)',
  },
  flat: {
    gy: 1450, s: 2.0, line: null, lw: 0, flatShade: true,
    sky: ['#f8e6cf', '#f6dcc0'], sun: '#ffb84d', cloud: '#ffffff',
    wall: '#f1d7b8', wallShade: '#e5c29c', trim: '#2d6a4f', floor: '#c8774b', floorLine: 'rgba(45,106,79,0.5)',
    wood: '#b8693d', woodShade: '#8f4f2c', metal: '#7d8c96', fabric: ['#2f7f86', '#e0893a', '#c4672f', '#5f6fa8'], glass: '#bfe3ef',
    plant: '#3f8a4f', leaf: '#5aa865', flower: '#e0563d', earth: '#d9a66f', water: '#6cc0d9', lamp: '#ffd27a',
    ink: '#1f5a45', accent: '#e0893a', hi: '#e0893a', bubble: '#ffffff', bubbleLine: '#1f5a45', shadow: 'rgba(90,40,10,0.22)',
  },
  night: {
    gy: 1450, s: 1.95, line: null, lw: 0, silhouette: true,
    sky: ['#070c1c', '#3a3268'], sun: '#f3ead6', cloud: '#2b2f52',
    wall: '#141a2e', wallShade: '#0e1324', trim: '#d9b56a', floor: '#0b0f1c', floorLine: 'rgba(217,181,106,0.12)',
    wood: '#1a1e30', woodShade: '#11141f', metal: '#22283b', fabric: ['#1c2338', '#232a42', '#1a2133', '#262c47'], glass: '#3a4a78',
    plant: '#3d5a4c', leaf: '#4d7060', flower: '#ffb36b', earth: '#15192a', water: '#1d2a55', lamp: '#ffc477',
    ink: '#f3ead6', accent: '#e8c17a', hi: '#e8c17a', bubble: 'rgba(14,22,40,0.8)', bubbleLine: '#d9b56a', shadow: 'rgba(0,0,0,0.35)',
  },
  painterly: {
    gy: 1360, s: 1.75, line: null, lw: 0, painted: true,
    sky: ['#5b5d8c', '#f0b088'], sun: '#ffe1a0', cloud: '#fff3e6',
    wall: '#d9b99b', wallShade: '#b99878', trim: '#8a5a3c', floor: '#6f9a55', floorLine: 'rgba(0,0,0,0.08)',
    wood: '#8a5a3c', woodShade: '#6a432c', metal: '#8d8f99', fabric: ['#c98f5a', '#6f8fb0', '#b9675a', '#7f9a6a'], glass: '#d6e6ee',
    plant: '#6f9a55', leaf: '#8ab66a', flower: '#f07a5a', earth: '#5a4636', water: '#7fb2cf', lamp: '#ffcf7a',
    ink: '#fffaf0', accent: '#ffd98a', hi: '#ffd98a', bubble: 'rgba(255,250,240,0.92)', bubbleLine: 'rgba(0,0,0,0)', shadow: 'rgba(30,20,10,0.22)',
  },
  doodle: {
    gy: 1400, s: 1.95, line: '#1b1b1b', lw: 4.2, boil: true,
    sky: ['#d7ecf7', '#e9f4fa'], sun: '#ffd43b', cloud: '#ffffff',
    wall: '#fff7dc', wallShade: '#f3e7c0', trim: '#ffd43b', floor: '#fdf3e3', floorLine: '#1b1b1b',
    wood: '#ffd8a8', woodShade: '#f4c48a', metal: '#e9ecef', fabric: ['#ffc9c9', '#c5f6fa', '#d3f9d8', '#e5dbff'], glass: '#e7f5ff',
    plant: '#51cf66', leaf: '#8ce99a', flower: '#ff6b6b', earth: '#ffe8cc', water: '#a5d8ff', lamp: '#ffe066',
    ink: '#1b1b1b', accent: '#e8590c', hi: '#ffd43b', bubble: '#ffffff', bubbleLine: '#1b1b1b', shadow: null,
  },
};

// character looks per style: robe colours etc. (kind -> look 1..4)
export function skinFor(style, kind, look = 1) {
  const P = STYLES[style], i = (Math.max(1, look | 0) - 1) % 4;
  const base = { line: P.line, lw: P.lw, shadow: P.shadow };
  if (P.silhouette) {
    const sil = { robe: '#151c33', robeShade: '#10162a', limb: '#151c33', limbShade: '#10162a', hand: '#151c33', head: '#151c33', shoe: '#0a0e1a', shadow: 'rgba(0,0,0,0.35)' };
    if (kind === 'woman' || kind === 'elder_woman' || kind === 'girl') return { ...sil, hijab: '#0f1628' };
    if (kind === 'boy') return { ...sil, cap: '#111a2c' };
    return { ...sil, ghutra: '#111a2c', cane: kind === 'elder' ? '#0d1322' : null };
  }
  const D = style === 'doodle';
  const skinTone = D ? '#ffffff' : ['#6e4b33', '#8a5a3c', '#b98361', '#7b4f35'][i];
  const limb = D ? '#ffffff' : '#e9e0cf', limbShade = D ? '#e6e6e6' : '#cfc4b0', shoe = D ? '#ffffff' : '#5d4433';
  if (kind === 'woman' || kind === 'elder_woman') {
    const abaya = D ? ['#e5dbff', '#d0ebff', '#fff3bf', '#ffd8e5'][i] : ['#22252e', '#3a2f3f', '#2a3448', '#4a3a30'][i];
    const hijab = D ? abaya : mixHex(abaya, '#ffffff', kind === 'elder_woman' ? 0.25 : 0.08);
    return { ...base, robe: abaya, robeShade: mixHex(abaya, '#000000', 0.15), limb: abaya, limbShade: mixHex(abaya, '#000000', 0.2), hand: skinTone, head: skinTone, hijab, shoe: D ? '#ffffff' : '#2b2422' };
  }
  if (kind === 'girl') {
    const dress = D ? '#ffc9c9' : ['#b5654a', '#6f87a0', '#8fa287', '#c98c3a'][i];
    return { ...base, robe: dress, robeShade: mixHex(dress, '#000000', 0.15), limb, limbShade, hand: skinTone, head: skinTone, hijab: D ? '#ffffff' : '#f1e6d6', shoe };
  }
  if (kind === 'boy') {
    const shirt = D ? '#c5f6fa' : P.fabric[i];
    return { ...base, robe: shirt, robeShade: mixHex(shirt, '#000000', 0.15), robeShade2: P.flatShade ? 'rgba(0,0,0,0.12)' : null, limb, limbShade, hand: skinTone, head: skinTone, cap: D ? '#ffffff' : '#f3efe6', shoe };
  }
  // man and elder
  const robes = style === 'flat' ? ['#2f7f86', '#c4672f', '#5f6fa8', '#f1ece0'] : D ? ['#ffffff', '#fff3c4', '#e7f5ff', '#ebfbee'] : ['#f4eee2', '#8fa287', '#c9b79a', '#8d9bb0'];
  const robe = kind === 'elder' ? (D ? '#ffffff' : '#efe8da') : robes[i];
  const head = style === 'flat' && kind !== 'elder' ? { cap: '#f3efe6', sash: ['#e0893a', '#2f7f86', '#f0c04a', '#c4672f'][i] }
    : D ? { cap: '#ffffff' }
      : { ghutra: i === 2 ? '#c0463a' : '#fbf8f1', agal: '#2b2422' };
  return { ...base, robe, robeShade: mixHex(robe, '#000000', 0.13), robeShade2: P.flatShade ? 'rgba(0,0,0,0.12)' : null, limb, limbShade, hand: skinTone, head: skinTone, shoe, ...head, cane: kind === 'elder' ? (D ? '#1b1b1b' : '#6b4a2e') : null };
}
export const kindScale = (kind) => (kind === 'boy' || kind === 'girl' ? 0.64 : kind === 'elder' || kind === 'elder_woman' ? 0.96 : 1);

// ---------------------------------------------------------------- drawing helpers
let C, P, T = 0;
export function begin(ctx, style, t) { C = ctx; P = STYLES[style]; T = t; }
const boilXY = (seed) => P.boil ? [(hash(seed * 7 + Math.floor(T * 8)) - 0.5) * 2.4, (hash(seed * 11 + Math.floor(T * 8)) - 0.5) * 2.4] : [0, 0];
// fill a path, then outline it (with boil for doodle)
function shape(build, fill, seed = 1, outline = true) {
  C.beginPath(); build(); if (fill) { C.fillStyle = fill; C.fill(); }
  if (outline && P.line) {
    const [dx, dy] = boilXY(seed);
    C.save(); C.translate(dx, dy); C.strokeStyle = P.line; C.lineWidth = P.lw * 0.8; C.lineJoin = 'round'; C.beginPath(); build(); C.stroke(); C.restore();
  }
}
const rect = (x, y, w, h, fill, seed, r = 0) => shape(() => (r ? C.roundRect(x, y, w, h, r) : C.rect(x, y, w, h)), fill, seed);
const circ = (x, y, r, fill, seed) => shape(() => C.arc(x, y, r, 0, TAU), fill, seed);
const ell = (x, y, rx, ry, fill, seed, rot = 0) => shape(() => C.ellipse(x, y, rx, ry, rot, 0, TAU), fill, seed);
function poly(pts, fill, seed) { shape(() => { C.moveTo(...pts[0]); for (const q of pts.slice(1)) C.lineTo(...q); C.closePath(); }, fill, seed); }
function stroke(build, col, w, seed = 1) {
  const [dx, dy] = boilXY(seed);
  C.save(); C.translate(dx, dy); C.strokeStyle = col; C.lineWidth = w; C.lineCap = 'round'; C.lineJoin = 'round'; C.beginPath(); build(); C.stroke(); C.restore();
}
function glow(x, y, r, col, a) {
  if (a <= 0) return;
  const g = C.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, rgba(col, a)); g.addColorStop(1, rgba(col, 0));
  C.fillStyle = g; C.fillRect(x - r, y - r, 2 * r, 2 * r);
}
const shade = (c, k) => (c[0] === '#' ? mixHex(c, '#000000', k) : c);
const light = (c, k) => (c[0] === '#' ? mixHex(c, '#ffffff', k) : c);
export function cloud(x, y, s, col, a = 1, seed = 1) {
  C.save(); C.globalAlpha *= a;
  shape(() => {
    C.moveTo(x, y + 34 * s);
    C.arc(x, y, 34 * s, Math.PI * 0.5, Math.PI * 1.5); C.arc(x + 40 * s, y - 26 * s, 38 * s, Math.PI, TAU);
    C.arc(x + 88 * s, y - 8 * s, 30 * s, Math.PI * 1.3, Math.PI * 0.5); C.closePath();
  }, col, seed);
  C.restore();
}

// ---------------------------------------------------------------- sky and ground (shared by outdoor sets)
export function sky(mood) {
  const g = C.createLinearGradient(0, 0, 0, P.gy);
  g.addColorStop(0, P.sky[0]); g.addColorStop(1, P.sky[1]);
  C.fillStyle = g; C.fillRect(-600, -400, W + 1200, P.gy + 400);
  if (P.silhouette) {
    for (let i = 0; i < 160; i++) {
      const x = hash(i * 3) * (W + 800) - 400, y = hash(i * 5) * 1100 - 200, tw = 0.4 + 0.6 * Math.abs(Math.sin(T * (0.5 + hash(i) * 2) + i));
      C.fillStyle = `rgba(255,255,255,${0.5 * tw})`; C.fillRect(x, y, 2, 2);
    }
    glow(170, 720, 200, '#fff0d2', 0.3); circ(170, 720, 42, '#f3ead6', 0);   // low and left: never behind the captions
    return;
  }
  // sun and drifting clouds
  // the top of the frame (y < 560) stays clear for the series name and the captions
  glow(820, 650, 200, P.sun, 0.5); circ(820, 650, 50, P.sun, 2);
  for (let i = 0; i < 4; i++) cloud(((i * 420 + T * (9 + i * 2)) % 1900) - 500, 600 + (i % 2) * 70, 0.75 + (i % 2) * 0.25, P.cloud, 0.85, 30 + i);
}
function ground(col = P.floor, tiles = true) {
  if (col) { C.fillStyle = col; C.fillRect(-600, P.gy, W + 1200, H - P.gy + 600); }
  if (P.line) stroke(() => { C.moveTo(-600, P.gy); C.lineTo(W + 600, P.gy); }, P.line, P.lw, 3);
  if (!tiles) return;
  if (P.boil) {
    const cols = ['#f7d6e0', '#cdeac0', '#ffe8a3', '#c5dcf7', '#e2d4f7'];
    for (let r = 0; r < 18; r++) for (let c = -6; c < 18; c++) {
      const x = c * 96 + (r % 2) * 48, y = P.gy + r * 30;
      C.fillStyle = cols[((r * 3 + c) % 5 + 5) % 5];
      C.beginPath(); C.moveTo(x, y + 15); C.lineTo(x + 48, y); C.lineTo(x + 96, y + 15); C.lineTo(x + 48, y + 30); C.fill();
    }
    return;
  }
  C.strokeStyle = P.floorLine; C.lineWidth = 2;
  for (let r = 0; r < 10; r++) for (let c = -6; c < 16; c++) C.strokeRect(c * 110 + (r % 2) * 55, P.gy + r * 52, 110, 52);
}
function windowAt(x, y, w, h, seed, night = false) {
  rect(x, y, w, h, P.trim === '#ffd43b' ? '#ffffff' : light(P.wallShade, 0.3), seed);
  const g = C.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, P.silhouette ? '#1d2350' : night ? '#2a3360' : P.sky[0]); g.addColorStop(1, P.silhouette ? '#3a2a4a' : P.sky[1]);
  C.fillStyle = g; C.fillRect(x + 10, y + 10, w - 20, h - 20);
  if (P.silhouette) { glow(x + w / 2, y + h / 2, w, P.lamp, 0.18); }
  stroke(() => { C.moveTo(x + w / 2, y + 10); C.lineTo(x + w / 2, y + h - 10); C.moveTo(x + 10, y + h / 2); C.lineTo(x + w - 10, y + h / 2); }, P.line || shade(P.wallShade, 0.3), P.line ? P.lw * 0.7 : 6, seed + 1);
}
function interiorWalls() {
  const g = C.createLinearGradient(0, 0, 0, P.gy);
  g.addColorStop(0, light(P.wall, 0.08)); g.addColorStop(1, P.wall);
  C.fillStyle = g; C.fillRect(-600, -400, W + 1200, P.gy + 400);
  C.fillStyle = P.wallShade; C.fillRect(-600, P.gy - 90, W + 1200, 90);           // skirting band
  if (P.line) stroke(() => { C.moveTo(-600, P.gy - 90); C.lineTo(W + 600, P.gy - 90); }, P.line, P.lw * 0.6, 5);
}
function lantern(x, y, t, i) {
  const ly = y + Math.sin(t * 1.5 + i) * 3;
  stroke(() => { C.moveTo(x, y - 60); C.lineTo(x, ly); }, P.line || '#7a5a3a', 2, 40 + i);
  glow(x, ly + 18, 70, P.lamp, P.silhouette ? 0.6 : 0.45);
  rect(x - 10, ly, 20, 30, P.silhouette ? P.lamp : '#c98c3a', 41 + i, 6);
}
function palm(x, y, s, seed) {
  stroke(() => { C.moveTo(x, y); C.quadraticCurveTo(x + 14 * s, y - 120 * s, x + 6 * s, y - 230 * s); }, P.silhouette ? '#0b0f1c' : P.woodShade, 14 * s, seed);
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.48 + Math.sin(T * 1.1 + i + seed) * 0.05;
    C.save(); C.translate(x + 6 * s, y - 230 * s); C.rotate(a);
    ell(55 * s, 0, 58 * s, 12 * s, P.silhouette ? '#0b0f1c' : P.plant, seed + i, 0.25);
    C.restore();
  }
}
function tree(x, y, s, leaves = 1, seed = 1) {
  rect(x - 12 * s, y - 170 * s, 24 * s, 170 * s, P.silhouette ? '#0b0f1c' : P.woodShade, seed);
  if (leaves <= 0.02) {
    stroke(() => { C.moveTo(x, y - 140 * s); C.lineTo(x - 50 * s, y - 230 * s); C.moveTo(x, y - 160 * s); C.lineTo(x + 46 * s, y - 240 * s); }, P.silhouette ? '#0b0f1c' : P.woodShade, 8 * s, seed + 1);
    return;
  }
  const sw = Math.sin(T * 1.3 + seed) * 4;
  for (const [dx, dy, r] of [[-40, -230, 70], [40, -240, 72], [0, -290, 80], [-10, -200, 60]]) circ(x + (dx + sw) * s, y + dy * s, r * s * (0.4 + 0.6 * leaves), P.silhouette ? '#0d1626' : mixHex(P.leaf, P.plant, hash(dx + seed)), seed + dx);
}
function building(x, w, h, col, seed, windows = true) {
  rect(x, P.gy - h, w, h, col, seed);
  if (!windows) return;
  for (let r = 0; r < Math.floor((h - 60) / 90); r++) for (let c = 0; c < Math.floor((w - 30) / 60); c++) {
    const lit = P.silhouette ? hash(seed * 31 + r * 7 + c) > 0.45 : false;
    C.fillStyle = lit ? rgba(P.lamp, 0.8) : P.silhouette ? '#0a0e1a' : shade(col, 0.18);
    C.fillRect(x + 22 + c * 60, P.gy - h + 30 + r * 90, 30, 44);
  }
}
function skyline(base, hmax, col, seed, sp) {
  let x = -500 - ((T * sp) % 80);
  C.fillStyle = col;
  while (x < W + 500) {
    const w = 60 + hash(seed * 100 + Math.floor(x)) * 90, h = 80 + hash(seed * 200 + Math.floor(x) + 1) * hmax;
    C.fillRect(x, base - h, w, h);
    if (P.silhouette) for (let k = 0; k < 6; k++) if (hash(x * 3 + k + seed) > 0.6) { C.fillStyle = rgba(P.lamp, 0.55); C.fillRect(x + 10 + (k % 3) * 18, base - h + 20 + Math.floor(k / 3) * 30, 8, 10); C.fillStyle = col; }
    x += w + 6;
  }
}

// ---------------------------------------------------------------- sets: each draws behind the cast, in world coords
export const SETS = {
  arcade(v) {
    sky();
    const top = P.gy - 760;
    rect(-600, top, W + 1200, 760, P.wall, 101);
    for (let i = -4; i < 9; i++) {
      const x = i * 210 + 40;
      shape(() => { C.moveTo(x, P.gy); C.lineTo(x, top + 250); C.arc(x + 75, top + 250, 75, Math.PI, TAU); C.lineTo(x + 150, P.gy); C.closePath(); }, P.wallShade, 110 + i);
      lantern(x + 75, top + 210, T, i);
    }
    ground();
  },
  street(v) {
    sky();
    skyline(P.gy - 380, 380, P.silhouette ? '#10162a' : light(P.wallShade, 0.25), 7, 0);
    const cols = P.silhouette ? ['#151b30', '#121829', '#18203a'] : [P.wall, P.wallShade, light(P.wood, 0.45)];
    for (let i = -3; i < 8; i++) building(i * 230 - 40, 210, 420 + hash(i + 50) * 300, cols[(i + 9) % 3], 200 + i);
    // awnings and shop doors
    for (let i = -3; i < 8; i++) {
      const x = i * 230 - 20;
      poly([[x, P.gy - 300], [x + 170, P.gy - 300], [x + 190, P.gy - 250], [x - 20, P.gy - 250]], P.fabric[(i + 8) % 4], 220 + i);
      rect(x + 50, P.gy - 220, 80, 220, P.silhouette ? '#0a0e1a' : shade(P.wood, 0.1), 240 + i);
    }
    // lamp posts
    for (let i = -2; i < 7; i++) {
      const x = i * 330 + 150;
      stroke(() => { C.moveTo(x, P.gy); C.lineTo(x, P.gy - 380); C.lineTo(x + 40, P.gy - 380); }, P.silhouette ? '#05070c' : '#4a4a52', 8, 260 + i);
      glow(x + 40, P.gy - 370, 90, P.lamp, P.silhouette ? 0.5 : 0.15);
      circ(x + 40, P.gy - 368, 12, P.lamp, 270 + i);
    }
    ground(P.silhouette ? '#0b0f1c' : shade(P.floor, 0.05));
  },
  home(v) {
    interiorWalls();
    windowAt(600, P.gy - 720, 280, 300, 301);
    // framed picture (abstract landscape), floor lamp, sofa
    rect(140, P.gy - 760, 220, 160, P.wood, 310);
    C.fillStyle = P.silhouette ? '#1d2350' : P.sky[1]; C.fillRect(156, P.gy - 744, 188, 128);
    poly([[156, P.gy - 616], [230, P.gy - 700], [290, P.gy - 640], [344, P.gy - 690], [344, P.gy - 616]], P.silhouette ? '#151b30' : P.plant, 311);
    SETPROP.sofa(260, P.gy, 1);
    stroke(() => { C.moveTo(960, P.gy); C.lineTo(960, P.gy - 420); }, P.line || '#4a4a52', 8, 320);
    poly([[910, P.gy - 420], [1010, P.gy - 420], [985, P.gy - 500], [935, P.gy - 500]], P.lamp, 321);
    glow(960, P.gy - 440, 200, P.lamp, P.silhouette ? 0.45 : 0.2);
    ground(P.boil ? null : light(P.wood, 0.35), false);
    if (P.boil) ground(); else { C.fillStyle = P.fabric[2]; C.globalAlpha = 0.85; C.fillRect(80, P.gy + 20, 920, 70); C.globalAlpha = 1; }
  },
  majlis(v) {
    interiorWalls();
    windowAt(420, P.gy - 760, 240, 260, 401);
    // geometric wall band
    for (let i = -4; i < 12; i++) poly([[i * 100, P.gy - 330], [i * 100 + 50, P.gy - 380], [i * 100 + 100, P.gy - 330], [i * 100 + 50, P.gy - 280]], i % 2 ? P.trim : light(P.trim, 0.4), 410 + i);
    ground(P.boil ? null : P.fabric[2], false);
    if (P.boil) ground();
    // floor cushions along the wall
    for (let i = -2; i < 8; i++) rect(i * 190 - 40, P.gy - 120, 180, 120, P.fabric[(i + 8) % 4], 420 + i, 26);
    for (let i = -2; i < 8; i++) rect(i * 190 - 30, P.gy - 40, 170, 40, shade(P.fabric[(i + 8) % 4], 0.12), 440 + i, 14);
  },
  office(v) {
    interiorWalls();
    windowAt(560, P.gy - 820, 420, 360, 501);
    skylineIn(570, P.gy - 810, 400, 340);
    // shelves with books
    rect(80, P.gy - 820, 300, 24, P.wood, 510); rect(80, P.gy - 660, 300, 24, P.wood, 511);
    for (let i = 0; i < 9; i++) rect(96 + i * 30, P.gy - 820 - 70 - (i % 3) * 8, 24, 70 + (i % 3) * 8, P.fabric[i % 4], 520 + i);
    for (let i = 0; i < 6; i++) rect(110 + i * 40, P.gy - 660 - 60, 30, 60, P.fabric[(i + 2) % 4], 530 + i);
    ground(P.boil ? null : light(P.metal, 0.4), false); if (P.boil) ground();
  },
  classroom(v) {
    interiorWalls();
    rect(160, P.gy - 860, 760, 360, P.trim, 601);
    rect(180, P.gy - 840, 720, 320, P.silhouette ? '#0f1a1a' : P.boil ? '#e6fcf5' : '#2f4f45', 602);
    windowAt(-260, P.gy - 760, 260, 300, 603);
    ground(P.boil ? null : light(P.wood, 0.3), false); if (P.boil) ground();
    for (let i = -1; i < 6; i++) { rect(i * 230 + 40, P.gy - 150, 160, 18, P.wood, 610 + i); rect(i * 230 + 60, P.gy - 132, 14, 132, P.woodShade, 620 + i); rect(i * 230 + 166, P.gy - 132, 14, 132, P.woodShade, 630 + i); }
  },
  desert(v) {
    sky();
    for (const [base, amp, col, sp, seed] of [[P.gy - 160, 70, light(P.earth, 0.25), 4, 1], [P.gy - 60, 60, P.earth, 8, 2]]) {
      shape(() => {
        C.moveTo(-600, P.gy + 10);
        for (let x = -600; x <= W + 600; x += 40) C.lineTo(x, base - Math.sin((x + T * sp) * 0.004 + seed) * amp - Math.sin(x * 0.011 + seed) * amp * 0.3);
        C.lineTo(W + 600, P.gy + 10); C.closePath();
      }, P.silhouette ? (seed === 1 ? '#121729' : '#0e1222') : col, 700 + seed);
    }
    palm(-120, P.gy - 40, 1.1, 710); palm(1060, P.gy - 20, 1.25, 720); palm(140, P.gy - 120, 0.7, 730);
    ground(P.silhouette ? '#0d1120' : P.earth, false);
  },
  garden(v) {
    sky();
    shape(() => { C.moveTo(-600, P.gy - 60); for (let x = -600; x <= W + 600; x += 40) C.lineTo(x, P.gy - 90 - Math.sin(x * 0.006 + 1) * 40); C.lineTo(W + 600, P.gy); C.lineTo(-600, P.gy); C.closePath(); }, P.silhouette ? '#0e1528' : light(P.plant, 0.25), 801);
    for (let i = -2; i < 7; i++) tree(i * 260 + 60, P.gy - 40, 1 + hash(i + 3) * 0.4, 1, 810 + i * 7);
    ground(P.silhouette ? '#0c1220' : P.plant, false);
    C.fillStyle = P.silhouette ? '#121a2c' : P.earth; C.fillRect(-600, P.gy + 30, W + 1200, 90);
    for (let i = 0; i < 40; i++) { const x = hash(i * 3) * (W + 800) - 400, y = P.gy + 140 + hash(i * 5) * 300; circ(x, y, 7, P.silhouette ? '#1d2438' : i % 3 ? P.flower : P.sun, 0); }
  },
  rooftop(v) {
    sky();
    skyline(P.gy - 120, 420, P.silhouette ? '#0e1426' : light(P.wallShade, 0.15), 11, 3);
    for (let i = 0; i < 240; i++) { const x = hash(i * 41) * (W + 1000) - 500, y = P.gy - 140 + hash(i * 43) * 50; C.fillStyle = rgba(P.lamp, 0.25 + 0.4 * hash(i * 47)); C.fillRect(x, y, 2, 2); }
    // water tank and string lights
    rect(820, P.gy - 300, 180, 200, P.metal, 901, 12); rect(850, P.gy - 100, 20, 100, P.woodShade, 902); rect(950, P.gy - 100, 20, 100, P.woodShade, 903);
    stroke(() => { C.moveTo(-200, P.gy - 520); C.quadraticCurveTo(300, P.gy - 420, 760, P.gy - 520); }, P.silhouette ? '#05070c' : '#5a5050', 3, 904);
    for (let i = 0; i < 14; i++) { const u = i / 13, x = lerp(-200, 760, u), y = P.gy - 520 + Math.sin(u * Math.PI) * 74 + 8; glow(x, y, 26, P.lamp, 0.5 + 0.3 * Math.sin(T * 3 + i)); circ(x, y, 6, P.lamp, 0); }
    rect(-600, P.gy - 50, W + 1200, 50, P.silhouette ? '#141b2e' : P.wallShade, 905);
    ground(P.silhouette ? '#0b0f1c' : shade(P.floor, 0.08), false);
  },
  road(v) {
    sky();
    shape(() => { C.moveTo(-600, P.gy - 40); for (let x = -600; x <= W + 600; x += 40) C.lineTo(x, P.gy - 70 - Math.sin(x * 0.005) * 30); C.lineTo(W + 600, P.gy); C.lineTo(-600, P.gy); C.closePath(); }, P.silhouette ? '#0e1426' : light(P.plant, 0.3), 1001);
    ground(P.silhouette ? '#0c1220' : P.plant, false);
    // the road narrows to the horizon; fork variant splits it
    const hz = P.gy - 60;
    const road = (x0, x1, xt) => poly([[x0, H + 200], [x1, H + 200], [xt + 14, hz], [xt - 14, hz]], P.silhouette ? '#151b2f' : P.earth, 1010 + xt);
    if (v.fork) { road(80, 520, 300); road(560, 1000, 780); } else road(220, 860, 540);
    const dash = (xb, xt) => { for (let i = 0; i < 9; i++) { const u0 = ((i / 9 + T * 0.04) % 1), u1 = u0 + 0.04; stroke(() => { C.moveTo(lerp(xb, xt, u0 ** 0.6), lerp(H, hz, u0 ** 0.6)); C.lineTo(lerp(xb, xt, u1 ** 0.6), lerp(H, hz, u1 ** 0.6)); }, P.silhouette ? '#3a4260' : '#fff7e0', 8 * (1 - u0), 1020 + i); } };
    if (v.fork) { dash(300, 300); dash(780, 780); } else dash(540, 540);
  },
  train(v) {
    // windows with landscape rushing past, seats
    interiorWalls();
    for (let i = -2; i < 5; i++) {
      const x = i * 340 + 60, y = P.gy - 860, w = 280, h = 300;
      rect(x, y, w, h, light(P.wallShade, 0.3), 1100 + i, 24);
      C.save(); C.beginPath(); C.roundRect(x + 14, y + 14, w - 28, h - 28, 18); C.clip();
      const g = C.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, P.sky[0]); g.addColorStop(1, P.sky[1]); C.fillStyle = g; C.fillRect(x, y, w, h);
      for (let k = 0; k < 6; k++) { const px = ((k * 170 - T * 420) % 1020 + 1020) % 1020 - 200 + x - 60; C.fillStyle = P.silhouette ? '#0e1426' : P.plant; C.beginPath(); C.arc(px, y + h - 40, 50 + (k % 3) * 20, Math.PI, TAU); C.fill(); }
      for (let k = 0; k < 4; k++) { const px = ((k * 260 - T * 900) % 1040 + 1040) % 1040 - 200 + x; C.fillStyle = P.silhouette ? '#05070c' : P.woodShade; C.fillRect(px, y + 60, 6, h); }
      C.restore();
    }
    for (let i = -2; i < 6; i++) rect(i * 300 + 20, P.gy - 260, 220, 260, P.fabric[(i + 8) % 4], 1120 + i, 30);
    ground(P.boil ? null : P.metal, false); if (P.boil) ground();
    stroke(() => { C.moveTo(-600, P.gy - 960); C.lineTo(W + 600, P.gy - 960); }, P.line || P.metal, 10, 1130);
  },
  hospital(v) {
    interiorWalls();
    windowAt(140, P.gy - 760, 260, 280, 1201);
    rect(680, P.gy - 900, 26, 640, P.metal, 1202); for (let i = 0; i < 5; i++) shape(() => { C.moveTo(706, P.gy - 880 + i * 2); C.quadraticCurveTo(760 + i * 30, P.gy - 600, 720 + i * 40, P.gy - 300); C.lineTo(706, P.gy - 300); C.closePath(); }, light(P.fabric[1], 0.35), 1210 + i);
    rect(880, P.gy - 640, 150, 110, P.silhouette ? '#05070c' : '#2b3138', 1220, 10);
    stroke(() => { C.moveTo(890, P.gy - 585); for (let i = 0; i < 14; i++) C.lineTo(890 + i * 10, P.gy - 585 - ((i + Math.floor(T * 6)) % 7 === 3 ? 34 : 0)); }, '#7ef0a0', 3, 1221);
    ground(P.boil ? null : light(P.metal, 0.55), false); if (P.boil) ground();
  },
  market(v) {
    sky();
    skyline(P.gy - 300, 260, P.silhouette ? '#10162a' : light(P.wallShade, 0.3), 13, 0);
    for (let i = -2; i < 6; i++) {
      const x = i * 300 - 40;
      rect(x + 10, P.gy - 300, 14, 300, P.woodShade, 1300 + i); rect(x + 236, P.gy - 300, 14, 300, P.woodShade, 1310 + i);
      for (let k = 0; k < 5; k++) poly([[x + k * 52, P.gy - 330], [x + k * 52 + 52, P.gy - 330], [x + k * 52 + 46, P.gy - 270], [x + k * 52 + 6, P.gy - 270]], k % 2 ? P.fabric[(i + 8) % 4] : light(P.fabric[(i + 8) % 4], 0.6), 1320 + i * 5 + k);
      rect(x, P.gy - 140, 260, 30, P.wood, 1340 + i);
      for (let k = 0; k < 7; k++) circ(x + 22 + k * 36, P.gy - 158, 15, [P.flower, P.sun, P.leaf][k % 3], 1350 + i * 7 + k);
      rect(x + 20, P.gy - 110, 220, 110, P.woodShade, 1360 + i);
    }
    ground(P.silhouette ? '#0b0f1c' : P.earth, false);
  },
  mountain(v) {
    sky();
    for (const [base, h, col, seed] of [[P.gy - 100, 700, light(P.metal, 0.35), 1], [P.gy, 520, P.metal, 2]]) {
      shape(() => { C.moveTo(-600, P.gy); let x = -600; while (x < W + 600) { const w = 260 + hash(x + seed) * 200; C.lineTo(x + w / 2, base - h * (0.5 + 0.5 * hash(x * 3 + seed))); C.lineTo(x + w, base - 40); x += w; } C.lineTo(W + 600, P.gy); C.closePath(); }, P.silhouette ? (seed === 1 ? '#111628' : '#0c1020') : col, 1400 + seed);
    }
    stroke(() => { C.moveTo(200, P.gy); C.quadraticCurveTo(500, P.gy - 300, 380, P.gy - 520); C.quadraticCurveTo(300, P.gy - 640, 520, P.gy - 760); }, P.silhouette ? '#1b2238' : light(P.earth, 0.3), 26, 1410);
    ground(P.silhouette ? '#0c1020' : shade(P.earth, 0.1), false);
  },
  // mosque, outside: courtyard, dome, minaret, arched door; no writing anywhere
  mosque_out(v) {
    sky();
    skyline(P.gy - 160, 220, P.silhouette ? '#10162a' : light(P.wallShade, 0.3), 17, 0);
    const wall = P.silhouette ? '#151b30' : light(P.wall, 0.12), dome = P.silhouette ? '#1a2138' : mixHex(P.wallShade, '#d9e2e6', 0.35);
    rect(60, P.gy - 520, 960, 520, wall, 1701);
    shape(() => { C.moveTo(330, P.gy - 520); C.quadraticCurveTo(330, P.gy - 790, 540, P.gy - 820); C.quadraticCurveTo(750, P.gy - 790, 750, P.gy - 520); C.closePath(); }, dome, 1702);
    stroke(() => { C.moveTo(540, P.gy - 820); C.lineTo(540, P.gy - 880); }, P.line || P.trim, 6, 1703);
    circ(540, P.gy - 890, 12, P.hi, 1704);
    for (const mx of [46, 1034]) {                                    // two minarets
      rect(mx - 34, P.gy - 900, 68, 900, wall, 1710 + mx); rect(mx - 46, P.gy - 760, 92, 22, P.wallShade, 1711 + mx, 6);
      shape(() => { C.moveTo(mx - 34, P.gy - 900); C.lineTo(mx, P.gy - 990); C.lineTo(mx + 34, P.gy - 900); C.closePath(); }, dome, 1712 + mx);
      if (P.silhouette) glow(mx, P.gy - 770, 60, P.lamp, 0.4);
    }
    for (let i = 0; i < 5; i++) { const x = 130 + i * 180; shape(() => { C.moveTo(x, P.gy - 140); C.lineTo(x, P.gy - 330); C.arc(x + 50, P.gy - 330, 50, Math.PI, TAU); C.lineTo(x + 100, P.gy - 140); C.closePath(); }, P.silhouette ? rgba(P.lamp, 0.5) : P.glass, 1720 + i); }
    shape(() => { C.moveTo(470, P.gy); C.lineTo(470, P.gy - 260); C.arc(540, P.gy - 260, 70, Math.PI, TAU); C.lineTo(610, P.gy); C.closePath(); }, P.silhouette ? rgba(P.lamp, 0.75) : P.woodShade, 1730);
    for (let i = -2; i < 6; i++) { const x = i * 250 + 100; if (x > 60 && x < 1020) continue; tree(x, P.gy - 20, 0.9, 1, 1740 + i * 5); }
    ground(P.silhouette ? '#0d1120' : light(P.earth, 0.3));
  },
  // mosque, inside: arches, carpet rows, a plain mihrab niche, hanging lamps; no writing, no figures of worship
  mosque_in(v) {
    interiorWalls();
    for (let i = -2; i < 8; i++) {
      const x = i * 200 + 40;
      shape(() => { C.moveTo(x, P.gy - 90); C.lineTo(x, P.gy - 620); C.arc(x + 80, P.gy - 620, 80, Math.PI, TAU); C.lineTo(x + 160, P.gy - 90); C.closePath(); }, light(P.wallShade, 0.08), 1801 + i);
      lantern(x + 80, P.gy - 700, T, i + 20);
    }
    shape(() => { C.moveTo(470, P.gy - 90); C.lineTo(470, P.gy - 470); C.arc(540, P.gy - 470, 70, Math.PI, TAU); C.lineTo(610, P.gy - 90); C.closePath(); }, P.silhouette ? '#1d2440' : shade(P.wallShade, 0.12), 1820);
    glow(540, P.gy - 380, 220, P.lamp, P.silhouette ? 0.35 : 0.18);
    for (let i = -4; i < 14; i++) poly([[i * 100, P.gy - 330], [i * 100 + 50, P.gy - 370], [i * 100 + 100, P.gy - 330], [i * 100 + 50, P.gy - 290]], i % 2 ? P.trim : light(P.trim, 0.5), 1830 + i);
    ground(P.boil ? null : mixHex(P.fabric[2], '#7a2b2b', 0.4), false);
    if (P.boil) ground();
    else for (let r = 0; r < 6; r++) { C.fillStyle = r % 2 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'; C.fillRect(-600, P.gy + r * 80, W + 1200, 80); }
  },
  abstract(v) {
    const g = C.createRadialGradient(540, P.gy - 500, 100, 540, P.gy - 500, 1300);
    g.addColorStop(0, light(P.sky[1], 0.2)); g.addColorStop(1, P.sky[0]);
    C.fillStyle = g; C.fillRect(-600, -400, W + 1200, H + 800);
    for (let i = 0; i < 9; i++) {
      const x = hash(i * 7) * W, y = 300 + hash(i * 11) * 900, r = 40 + hash(i * 13) * 90;
      C.save(); C.globalAlpha = 0.18; circ(x + Math.sin(T * 0.4 + i) * 30, y + Math.cos(T * 0.3 + i) * 20, r, i % 2 ? P.accent : P.hi, 1500 + i); C.restore();
    }
    C.fillStyle = rgba(P.silhouette ? '#000000' : '#ffffff', 0.25); C.fillRect(-600, P.gy, W + 1200, 900);
    if (P.line) stroke(() => { C.moveTo(-600, P.gy); C.lineTo(W + 600, P.gy); }, P.line, P.lw, 1510);
  },
};
function skylineIn(x, y, w, h) {
  C.save(); C.beginPath(); C.rect(x, y, w, h); C.clip();
  for (let i = 0; i < 8; i++) { const bw = 40 + hash(i * 5) * 40, bh = 80 + hash(i * 7) * 200; C.fillStyle = P.silhouette ? '#0e1426' : light(P.wallShade, 0.1); C.fillRect(x + i * 52, y + h - bh, bw, bh); }
  C.restore();
}
// furniture used inside sets
const SETPROP = {
  sofa(x, y, s) {
    rect(x - 200 * s, y - 230 * s, 400 * s, 120 * s, P.fabric[0], 1601, 30);
    rect(x - 230 * s, y - 130 * s, 460 * s, 80 * s, shade(P.fabric[0], 0.08), 1602, 20);
    rect(x - 250 * s, y - 180 * s, 50 * s, 150 * s, shade(P.fabric[0], 0.15), 1603, 18); rect(x + 200 * s, y - 180 * s, 50 * s, 150 * s, shade(P.fabric[0], 0.15), 1604, 18);
    rect(x - 220 * s, y - 50 * s, 20 * s, 50 * s, P.woodShade, 1605); rect(x + 200 * s, y - 50 * s, 20 * s, 50 * s, P.woodShade, 1606);
  },
};
// seats built into sets: x positions where a person can sit, with seat height (unit px, divide by puppet scale)
export const SEATS = { home: [[60, 60], [160, 60], [360, 60], [460, 60]], majlis: 'floor' };

// ---------------------------------------------------------------- props
// drawProp(kind, x, yUp, s, state, dir): yUp = height above the floor (world y = gy - yUp)
export function drawProp(kind, x, yUp, s, st, dir = 1) {
  const f = PROPS[kind];
  if (!f) return;
  C.save();
  C.translate(x, P.gy - yUp);
  C.scale(s * dir, s);
  f(st ?? 0);
  C.restore();
}
// hand props are drawn by the puppet at the hand point, in the puppet's frame (unit scale)
export function drawHandProp(ctx, kind, hx, hy, st) {
  const prevC = C; C = ctx;
  C.save(); C.translate(hx, hy); C.scale(0.5, 0.5);
  (HAND[kind] || ((s) => PROPS[kind]?.(s)))(st ?? 0);
  C.restore();
  C = prevC;
}
export const HAND_PROPS = new Set(['misbaha', 'phone', 'book', 'cup', 'money', 'gift', 'contract', 'key', 'ball', 'bag', 'balloon', 'lightbulb', 'heart', 'crown', 'glass', 'toolbox', 'dallah', 'laptop', 'sword', 'shield', 'stones', 'calendar', 'hourglass', 'trophy', 'magnet', 'puzzle', 'lock', 'chain']);
const HAND = {
  phone(st) { rect(-14, -46, 30, 52, '#1d2330', 1701, 6); C.fillStyle = rgba(P.silhouette ? '#bfe3ff' : '#9fd3ff', 0.4 + 0.6 * st); C.fillRect(-10, -42, 22, 40); if (st > 0.3) glow(0, -20, 70, '#bfe3ff', 0.25 * st); },
  balloon(st) { stroke(() => { C.moveTo(0, 0); C.quadraticCurveTo(20, -120, 0, -260); }, P.line || '#555', 3, 1702); PROPS.balloon(st, -260); },
};
const PROPS = {
  phone(st) { HAND.phone(st); },
  book(st) {
    if (st < 0.5) { rect(-50, -70, 100, 70, P.fabric[2], 1801, 6); rect(-44, -64, 88, 6, light(P.fabric[2], 0.5), 1802); return; }
    const o = (st - 0.5) * 2;
    poly([[0, -6], [-90 * o - 10, -16], [-96 * o - 10, -80], [0, -70]], '#fbf6ea', 1803); poly([[0, -6], [90 * o + 10, -16], [96 * o + 10, -80], [0, -70]], '#f4ecda', 1804);
    for (let i = 0; i < 4; i++) stroke(() => { C.moveTo(-14, -60 + i * 12); C.lineTo(-70 * o, -64 + i * 12); C.moveTo(14, -60 + i * 12); C.lineTo(70 * o, -64 + i * 12); }, 'rgba(0,0,0,0.12)', 3, 1805 + i);
    glow(0, -60, 160, '#fff3c4', 0.35 * o);
  },
  cup(st) { poly([[-22, -50], [22, -50], [16, 0], [-16, 0]], P.silhouette ? '#1c2338' : '#f4eee2', 1811); stroke(() => C.arc(26, -30, 12, -1.2, 1.2), P.line || '#c9b79a', 5, 1812); for (let i = 0; i < 3; i++) stroke(() => { C.moveTo(-10 + i * 10, -60); C.quadraticCurveTo(-4 + i * 10 + Math.sin(T * 3 + i) * 6, -80, -10 + i * 10, -100); }, rgba('#ffffff', 0.6), 3, 1813 + i); },
  dallah(st) { shape(() => { C.moveTo(-30, 0); C.lineTo(30, 0); C.quadraticCurveTo(40, -60, 18, -90); C.lineTo(26, -120); C.lineTo(-20, -120); C.lineTo(-14, -90); C.quadraticCurveTo(-40, -60, -30, 0); C.closePath(); }, P.silhouette ? '#2a2f45' : '#d4a94a', 1821); stroke(() => { C.moveTo(-20, -96); C.quadraticCurveTo(-70, -110, -72, -150); }, P.line || '#b38a32', 8, 1822); },
  plant(st) {
    const h = clamp(st), dead = 1 - h, sway = Math.sin(T * 1.6) * 0.04 * h;
    poly([[-30, 0], [30, 0], [38, -46], [-38, -46]], P.silhouette ? '#0d1322' : P.wood, 1831);
    const L = 60 + 110 * h, bend = 1.25 * dead + sway, tipX = Math.sin(bend) * L, tipY = -46 - Math.cos(bend) * L;
    stroke(() => { C.moveTo(0, -46); C.quadraticCurveTo(0, -46 - L * 0.6, tipX, tipY); }, mixHex(P.plant[0] === '#' ? P.plant : '#6f8f4e', '#8a7350', dead), 6, 1832);
    for (let i = 0; i < 4; i++) {
      const u = 0.3 + i * 0.17, lx = lerp(0, tipX, u * u), ly = lerp(-46, tipY, u), side = i % 2 ? 1 : -1;
      C.save(); C.translate(lx, ly); C.rotate(side * (0.9 - 0.3 * h) + dead * 1.3 * side + sway); ell(side * 16, 0, 18 * (0.5 + 0.5 * h), 7, mixHex(P.leaf, '#9b8355', dead), 1833 + i); C.restore();
    }
    const fl = clamp((h - 0.82) / 0.18);
    if (fl > 0) { C.save(); C.translate(tipX, tipY); for (let i = 0; i < 6; i++) { C.rotate(TAU / 6); ell(0, -13 * fl, 7 * fl, 12 * fl, P.flower, 0); } circ(0, 0, 7 * fl, '#ffd34d', 0); C.restore(); }
  },
  chair(st) { rect(-50, -66, 100, 14, P.wood, 1841, 4); rect(-46, -52, 10, 52, P.woodShade, 1842); rect(36, -52, 10, 52, P.woodShade, 1843); rect(-52, -170, 12, 116, P.woodShade, 1844); rect(-52, -170, 30, 60, P.wood, 1845, 6); },
  bench(st) { rect(-140, -64, 280, 16, P.wood, 1851, 4); rect(-140, -124, 280, 14, P.wood, 1852, 4); rect(-130, -50, 12, 50, P.woodShade, 1853); rect(118, -50, 12, 50, P.woodShade, 1854); },
  table(st) { rect(-110, -150, 220, 18, P.wood, 1861, 6); rect(-90, -132, 14, 132, P.woodShade, 1862); rect(76, -132, 14, 132, P.woodShade, 1863); },
  desk(st) { rect(-160, -150, 320, 22, P.wood, 1871, 6); rect(-150, -128, 110, 128, P.woodShade, 1872); rect(136, -128, 14, 128, P.woodShade, 1873); rect(-60, -260, 120, 90, P.silhouette ? '#05070c' : '#2b3138', 1874, 8); C.fillStyle = rgba('#9fd3ff', 0.7); C.fillRect(-52, -252, 104, 74); rect(-8, -170, 16, 20, '#555', 1875); },
  gift(st) { const o = clamp(st); rect(-50, -90, 100, 90, P.flower, 1881, 6); rect(-8, -90, 16, 90, P.hi, 1882); C.save(); C.translate(-56, -90); C.rotate(-1.2 * o); rect(0, -22, 112, 22, light(P.flower, 0.15), 1883, 6); C.restore(); if (o > 0.3) { glow(0, -110, 120, P.hi, 0.5 * o); } },
  suitcase(st) { rect(-70, -120, 140, 120, P.fabric[3], 1891, 12); stroke(() => { C.moveTo(-24, -120); C.lineTo(-24, -146); C.lineTo(24, -146); C.lineTo(24, -120); }, P.line || '#333', 8, 1892); },
  car(st) {
    shape(() => { C.moveTo(-200, -40); C.lineTo(-200, -100); C.lineTo(-120, -110); C.lineTo(-70, -170); C.lineTo(80, -170); C.lineTo(140, -110); C.lineTo(200, -100); C.lineTo(200, -40); C.closePath(); }, P.silhouette ? '#151b30' : P.fabric[1], 1901);
    poly([[-60, -160], [10, -160], [10, -115], [-104, -115]], P.glass, 1902); poly([[24, -160], [74, -160], [118, -115], [24, -115]], P.glass, 1903);
    for (const wx of [-120, 120]) { C.save(); C.translate(wx, -40); C.rotate(T * 8 * (st || 0)); circ(0, 0, 38, '#2b2b33', 1904); circ(0, 0, 14, '#9a9a9a', 1905); C.restore(); }
    glow(196, -80, 60, P.lamp, P.silhouette ? 0.6 : 0.2);
  },
  balloon(st, y0 = -200) {
    if (st <= 0.02) return;
    if (st > 1.55) { for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; stroke(() => { C.moveTo(Math.cos(a) * 40, y0 + Math.sin(a) * 40); C.lineTo(Math.cos(a) * 90, y0 + Math.sin(a) * 90); }, P.flower, 5, 1911 + i); } return; }
    const r = 30 + 70 * st;
    if (y0 === -200) stroke(() => { C.moveTo(0, 0); C.quadraticCurveTo(20, -100, 0, y0 + r); }, P.line || '#555', 3, 1921);
    ell(0, y0, r * 0.86, r, P.flower, 1922); ell(-r * 0.3, y0 - r * 0.35, r * 0.15, r * 0.25, rgba('#ffffff', 0.5), 0, -0.4);
  },
  scale(st) {
    const tilt = clamp(st, -1, 1) * 0.35;
    rect(-10, -300, 20, 300, P.metal, 1931); rect(-70, -14, 140, 14, P.metal, 1932, 4);
    C.save(); C.translate(0, -290); C.rotate(tilt);
    rect(-170, -8, 340, 16, P.metal, 1933, 6);
    for (const sx of [-160, 160]) { stroke(() => { C.moveTo(sx, 0); C.lineTo(sx - 50, 110); C.moveTo(sx, 0); C.lineTo(sx + 50, 110); }, P.line || P.metal, 3, 1934 + sx); C.save(); C.translate(sx, 110); C.rotate(-tilt); shape(() => { C.ellipse(0, 0, 70, 18, 0, 0, Math.PI); }, light(P.metal, 0.2), 1936 + sx); C.restore(); }
    C.restore();
  },
  gears(st) {
    const sp = st ?? 1;
    const gear = (x, y, r, n, a, col, seed) => { C.save(); C.translate(x, y); C.rotate(a); shape(() => { for (let i = 0; i < n * 2; i++) { const ang = i / (n * 2) * TAU, rr = i % 2 ? r : r * 0.82; C.lineTo(Math.cos(ang) * rr, Math.sin(ang) * rr); } C.closePath(); }, col, seed); circ(0, 0, r * 0.25, shade(col, 0.3), seed + 1); C.restore(); };
    const jam = sp < 0.05 ? Math.sin(T * 40) * 0.02 : 0;
    gear(-70, -140, 90, 12, T * sp + jam, P.hi, 1941); gear(78, -210, 64, 9, -T * sp * 1.4 + 0.2 - jam, P.accent, 1943);
  },
  sword(st) {
    const o = clamp(st);
    C.save(); C.rotate(-0.25);
    rect(-12, -200, 24, 200, P.woodShade, 1951, 8);
    rect(-6, -200 - 160 * o, 12, 190, '#d9dde3', 1952, 3);
    rect(-34, -208 - 160 * o, 68, 12, P.hi, 1953, 4); rect(-7, -250 - 160 * o, 14, 44, P.wood, 1954, 4);
    C.restore();
  },
  shield(st) { circ(0, -100, 90, P.metal, 1961); circ(0, -100, 64, light(P.metal, 0.25), 1962); circ(0, -100, 18, P.hi, 1963); },
  mirror(st) {
    rect(-90, -420, 180, 380, P.wood, 1971, 90); const g = C.createLinearGradient(-70, -400, 70, -60); g.addColorStop(0, '#e8f2f6'); g.addColorStop(1, '#b8ccd6');
    C.fillStyle = P.silhouette ? '#24305a' : g; C.beginPath(); C.roundRect(-70, -400, 140, 340, 70); C.fill();
    // faceless reflection silhouette (state 0..1 = how different it looks: grows taller)
    C.save(); C.beginPath(); C.roundRect(-70, -400, 140, 340, 70); C.clip(); C.globalAlpha = 0.45;
    const k = 1 + 0.35 * clamp(st); circ(0, -300 * k + 60, 26, '#6b7a86', 0); poly([[-40, -60], [40, -60], [30, -270 * k + 60], [-30, -270 * k + 60]], '#6b7a86', 0); C.restore();
    rect(-60, -40, 120, 40, P.woodShade, 1972);
  },
  crown(st) { poly([[-60, 0], [60, 0], [70, -70], [35, -35], [0, -90], [-35, -35], [-70, -70]], '#f2c24b', 1981); for (const cx of [-70, 0, 70]) circ(cx, cx ? -72 : -92, 9, P.flower, 1982 + cx); glow(0, -50, 120, '#ffe08a', 0.25); },
  cage(st) {
    const o = clamp(st);
    stroke(() => { C.arc(0, -220, 110, Math.PI, TAU); }, P.line || P.metal, 6, 1991);
    for (let i = 0; i < 9; i++) { const x = -110 + i * 27.5; if (o > 0.5 && i === 4) continue; stroke(() => { C.moveTo(x, -220 - Math.sqrt(Math.max(0, 110 * 110 - x * x))); C.lineTo(x, 0); }, P.line || P.metal, 4, 1992 + i); }
    rect(-120, -10, 240, 14, P.metal, 1999, 4);
    if (o > 0.5) { C.save(); C.translate(-14, 0); C.rotate(-1.2 * (o - 0.5) * 2); stroke(() => { C.moveTo(0, 0); C.lineTo(0, -170); }, P.line || P.metal, 4, 2000); C.restore(); }
  },
  pedestal(st) { const h = 80 + 200 * clamp(st, 0.2, 1.6); rect(-80, -h, 160, h, light(P.wallShade, 0.2), 2011, 6); rect(-96, -h - 14, 192, 18, P.wallShade, 2012, 6); },
  glass(st) { shape(() => { C.moveTo(-30, -120); C.lineTo(30, -120); C.lineTo(24, 0); C.lineTo(-24, 0); C.closePath(); }, rgba('#e8f4f8', 0.7), 2021); const f = clamp(st); C.fillStyle = rgba(P.water[0] === '#' ? P.water : '#7fb2cf', 0.85); C.beginPath(); C.moveTo(-24 - 6 * (1 - f), -120 * f); C.lineTo(24 + 6 * (1 - f), -120 * f); C.lineTo(24, 0); C.lineTo(-24, 0); C.fill(); },
  toolbox(st) { rect(-90, -80, 180, 80, P.flower, 2031, 8); stroke(() => { C.moveTo(-40, -80); C.lineTo(-40, -110); C.lineTo(40, -110); C.lineTo(40, -80); }, P.line || '#333', 8, 2032); C.save(); C.translate(40, -110); C.rotate(-0.6 + Math.sin(T * 2) * 0.05); rect(-6, -90, 12, 90, '#9aa0a6', 2033, 4); circ(0, -96, 18, '#9aa0a6', 2034); C.restore(); },
  device(st) {
    const b = clamp(st);
    rect(-110, -160, 220, 160, P.metal, 2041, 14); rect(-90, -140, 120, 100, P.silhouette ? '#05070c' : '#2b3138', 2042, 8); circ(70, -110, 18, P.hi, 2043); circ(70, -60, 12, P.accent, 2044);
    if (b > 0.1) for (let i = 0; i < 5; i++) { const u = ((T * 0.6 + i / 5) % 1); C.fillStyle = rgba('#8a8a8a', 0.45 * (1 - u) * b); C.beginPath(); C.arc(20 + Math.sin(i + T) * 20, -170 - u * 160, 20 + u * 30, 0, TAU); C.fill(); }
    if (b > 0.5 && Math.sin(T * 23) > 0.6) stroke(() => { C.moveTo(-40, -150); C.lineTo(-20, -190); C.lineTo(-34, -190); C.lineTo(-10, -230); }, '#ffd43b', 5, 2045);
  },
  trashbin(st) { poly([[-60, -150], [60, -150], [48, 0], [-48, 0]], P.metal, 2051); rect(-70, -166, 140, 18, shade(P.metal, 0.15), 2052, 6); for (let i = 0; i < 3; i++) stroke(() => { C.moveTo(-30 + i * 30, -130); C.lineTo(-24 + i * 24, -20); }, shade(P.metal, 0.25), 4, 2053 + i); },
  contract(st) { rect(-60, -160, 120, 160, '#fbf6ea', 2061, 4); for (let i = 0; i < 6; i++) stroke(() => { C.moveTo(-44, -140 + i * 18); C.lineTo(40 - (i % 2) * 20, -140 + i * 18); }, 'rgba(0,0,0,0.25)', 3, 2062 + i); stroke(() => { C.moveTo(-30, -26); C.bezierCurveTo(-10, -50, 0, -10, 14, -34); C.bezierCurveTo(24, -44, 30, -20, 44, -30); }, '#2a4b8a', 3, 2070); },
  money(st) { for (let i = 0; i < 4; i++) rect(-60 + i * 3, -30 - i * 10, 120, 30, '#7fb77e', 2081 + i, 4); circ(0, -55, 10, '#5e9a5d', 2086); },
  clock(st) { circ(0, -100, 90, '#fbf6ea', 2091); circ(0, -100, 90, null, 2092); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; stroke(() => { C.moveTo(Math.cos(a) * 70, -100 + Math.sin(a) * 70); C.lineTo(Math.cos(a) * 80, -100 + Math.sin(a) * 80); }, P.ink === '#fffaf0' ? '#333' : '#333', 4, 0); } const sp = st || 1; for (const [len, w, k] of [[60, 6, 1], [42, 8, 1 / 12]]) { const a = T * sp * k * 2 - Math.PI / 2; stroke(() => { C.moveTo(0, -100); C.lineTo(Math.cos(a) * len, -100 + Math.sin(a) * len); }, '#333', w, 0); } },
  hourglass(st) { const f = clamp(st); rect(-60, -200, 120, 14, P.wood, 2101, 4); rect(-60, -14, 120, 14, P.wood, 2102, 4); shape(() => { C.moveTo(-46, -186); C.lineTo(46, -186); C.lineTo(6, -100); C.lineTo(46, -14); C.lineTo(-46, -14); C.lineTo(-6, -100); C.closePath(); }, rgba('#e8f4f8', 0.6), 2103); C.fillStyle = '#e0b85a'; C.beginPath(); C.moveTo(-40 * (1 - f), -186 + 80 * f); C.lineTo(40 * (1 - f), -186 + 80 * f); C.lineTo(4, -104); C.lineTo(-4, -104); C.fill(); C.beginPath(); C.moveTo(-40 * f, -14 - 70 * f); C.lineTo(40 * f, -14 - 70 * f); C.lineTo(46, -14); C.lineTo(-46, -14); C.fill(); },
  heart(st) { const c = clamp(st), r = 70; C.save(); C.translate(0, -100); const b = 1 + 0.06 * Math.sin(T * 6); C.scale(b, b); for (const side of c > 0.5 ? [-1, 1] : [0]) { C.save(); C.translate(side * 14 * (c - 0.5) * 2, side * 6 * (c - 0.5)); C.rotate(side * 0.12 * (c - 0.5) * 2); shape(() => { C.moveTo(0, r * 0.35); C.bezierCurveTo(r, -r * 0.3, r * 0.5, -r, 0, -r * 0.45); C.bezierCurveTo(-r * 0.5, -r, -r, -r * 0.3, 0, r * 0.35); }, P.flower, 2111 + side); C.restore(); } if (c > 0.1 && c <= 0.5) stroke(() => { C.moveTo(0, -r * 0.45); C.lineTo(-10, -10); C.lineTo(10, 0); C.lineTo(0, r * 0.35); }, P.line || '#3a1f1f', 4, 2115); C.restore(); },
  signpost(st) { rect(-8, -300, 16, 300, P.woodShade, 2121); poly([[-10, -290], [110, -290], [140, -260], [110, -230], [-10, -230]], P.wood, 2122); poly([[10, -210], [-110, -210], [-140, -180], [-110, -150], [10, -150]], P.wood, 2123); },
  door(st) { const o = clamp(st); rect(-90, -320, 180, 320, P.woodShade, 2131); C.fillStyle = P.silhouette ? rgba(P.lamp, 0.6) : '#fff3c4'; C.fillRect(-80, -310, 160, 310); glow(0, -150, 200, P.lamp, 0.35 * o); C.save(); C.translate(-80, 0); C.scale(1 - 0.85 * o, 1); rect(0, -310, 160, 310, P.wood, 2132); circ(140, -150, 8, P.hi, 2133); C.restore(); },
  ladder(st) { for (const x of [-50, 50]) rect(x - 7, -420, 14, 420, P.wood, 2141 + x); for (let i = 0; i < 7; i++) rect(-50, -40 - i * 58, 100, 10, P.woodShade, 2150 + i); },
  rope(st) { /* drawn by podcast.js between two points */ },
  bull(st) {
    const run = Math.sin(T * 14) * 6;
    C.save(); C.translate(0, run * 0.3);
    shape(() => { C.ellipse(0, -130, 130, 70, 0, 0, TAU); }, P.silhouette ? '#05070c' : '#4a3328', 2161);
    shape(() => { C.ellipse(130, -150, 55, 45, 0.3, 0, TAU); }, P.silhouette ? '#05070c' : '#4a3328', 2162);
    stroke(() => { C.moveTo(150, -190); C.quadraticCurveTo(190, -230, 200, -190); C.moveTo(120, -190); C.quadraticCurveTo(110, -240, 150, -230); }, '#f1e6d0', 8, 2163);
    for (const [lx, ph] of [[-80, 0], [-50, Math.PI], [60, Math.PI / 2], [90, -Math.PI / 2]]) stroke(() => { C.moveTo(lx, -80); C.lineTo(lx + Math.sin(T * 14 + ph) * 22, 0); }, P.silhouette ? '#05070c' : '#3a2820', 16, 2164 + lx);
    for (let i = 0; i < 6; i++) { const u = (T * 1.5 + i / 6) % 1; C.fillStyle = rgba('#b8a07a', 0.5 * (1 - u)); C.beginPath(); C.arc(-160 - u * 200, -20 - u * 40, 10 + u * 30, 0, TAU); C.fill(); }
    C.restore();
  },
  bottle(st) { shape(() => { C.moveTo(-40, 0); C.lineTo(40, 0); C.lineTo(40, -120); C.quadraticCurveTo(40, -150, 14, -160); C.lineTo(14, -200); C.lineTo(-14, -200); C.lineTo(-14, -160); C.quadraticCurveTo(-40, -150, -40, -120); C.closePath(); }, '#3c2a4a', 2171); rect(-16, -220, 32, 22, P.woodShade, 2172, 4); for (let i = 0; i < 3; i++) { const u = (T * 0.5 + i / 3) % 1; C.fillStyle = rgba('#7a5a9a', 0.4 * (1 - u)); C.beginPath(); C.arc(Math.sin(T + i) * 10, -230 - u * 120, 10 + u * 20, 0, TAU); C.fill(); } },
  circles(st) {
    const n = 4, k = clamp(st || 1);
    for (let i = n; i >= 1; i--) circ(0, -260, 60 * i * k, rgba(i % 2 ? P.hi : P.accent, 0.18 + 0.05 * i), 2181 + i);
    for (let i = 1; i <= n; i++) for (let j = 0; j < i * 3; j++) { const a = j / (i * 3) * TAU + T * 0.2 / i; circ(Math.cos(a) * (60 * i - 30) * k, -260 + Math.sin(a) * (60 * i - 30) * k, 9, P.ink === '#fffaf0' ? '#fffaf0' : '#3a2d27', 0); }
    circ(0, -260, 16, P.accent, 2190);
  },
  bars(st) { for (let i = -6; i < 7; i++) rect(i * 110 + 540 - 20 - 540, -H, 26, H + 200, P.silhouette ? '#05070c' : shade(P.metal, 0.3), 2201 + i, 8); rect(-700, -P.gy + 160, 1400, 30, shade(P.metal, 0.35), 2220); },
  lightbulb(st) { const on = clamp(st); glow(0, -150, 200, '#ffe066', 0.6 * on); circ(0, -160, 60, on > 0.5 ? '#ffe066' : '#f1f3f5', 2231); rect(-28, -108, 56, 40, '#adb5bd', 2232, 6); },
  trophy(st) { shape(() => { C.moveTo(-60, -200); C.lineTo(60, -200); C.quadraticCurveTo(56, -110, 0, -100); C.quadraticCurveTo(-56, -110, -60, -200); }, '#f2c24b', 2241); rect(-10, -100, 20, 60, '#d9a93a', 2242); rect(-50, -40, 100, 40, P.woodShade, 2243, 6); glow(0, -160, 150, '#ffe08a', 0.3); },
  calendar(st) { rect(-90, -220, 180, 200, '#ffffff', 2251, 8); rect(-90, -220, 180, 50, P.flower, 2252, 8); const f = ((st || 0) % 1); if (f > 0) { C.save(); C.translate(0, -170); C.scale(1, 1 - f); rect(-90, 0, 180, 150, '#f8f9fa', 2253); C.restore(); } for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) rect(-70 + c * 38, -150 + r * 38, 24, 24, '#e9ecef', 0, 4); },
  ball(st) { const b = Math.abs(Math.sin(T * 4)) * 40 * (st || 0); circ(0, -40 - b, 40, P.flower, 2261); stroke(() => { C.arc(0, -40 - b, 40, 0.3, 2.6); }, '#ffffff', 6, 2262); },
  bag(st) { shape(() => { C.moveTo(-60, 0); C.quadraticCurveTo(-80, -100, -30, -140); C.lineTo(30, -140); C.quadraticCurveTo(80, -100, 60, 0); C.closePath(); }, '#b08a5a', 2271); stroke(() => { C.moveTo(-30, -140); C.lineTo(-10, -160); C.lineTo(10, -140); }, P.line || '#6b4a2e', 6, 2272); },
  stones(st) { for (let i = 0; i < 7; i++) ell(-80 + (i % 4) * 54 + (i > 3 ? 26 : 0), -30 - (i > 3 ? 44 : 0), 34, 26, mixHex('#7d7d86', '#5a5a62', hash(i)), 2281 + i, hash(i * 3)); },
  window(st) { windowAt(-120, -420, 240, 300, 2291); },
  frame(st) { rect(-110, -160, 220, 160, P.wood, 2301); C.fillStyle = P.silhouette ? '#1d2350' : P.sky[1]; C.fillRect(-94, -144, 188, 128); poly([[-94, -16], [-20, -100], [40, -40], [94, -90], [94, -16]], P.plant, 0); },
  lamp(st) { const on = clamp(st); stroke(() => { C.moveTo(0, 0); C.lineTo(0, -380); }, P.line || '#4a4a52', 8, 2311); poly([[-50, -380], [50, -380], [26, -460], [-26, -460]], on > 0.5 ? P.lamp : '#e9ecef', 2312); glow(0, -400, 240, P.lamp, 0.4 * on); },
  tv(st) { const on = clamp(st); rect(-150, -300, 300, 190, '#1b1b1f', 2321, 10); if (on > 0.1) { for (let i = 0; i < 4; i++) { C.fillStyle = rgba(['#74c0fc', '#ffd43b', '#ff8787', '#8ce99a'][i], 0.8 * on); C.fillRect(-134 + ((i * 70 + T * 40) % 268), -284 + i * 40, 60, 30); } glow(0, -200, 260, '#9fd3ff', 0.25 * on); } rect(-10, -110, 20, 60, '#555', 2322); rect(-80, -54, 160, 14, '#555', 2323, 6); },
  laptop(st) { const o = clamp(st); rect(-90, -16, 180, 16, '#adb5bd', 2331, 4); C.save(); C.translate(-80, -16); C.rotate(-Math.PI / 2 * o + 0.0); rect(0, -120, 160, 120, '#868e96', 2332, 6); if (o > 0.6) { C.fillStyle = rgba('#9fd3ff', 0.8); C.fillRect(10, -110, 140, 100); } C.restore(); },
  bed(st) { rect(-260, -120, 520, 60, P.wood, 2341, 8); rect(-250, -150, 500, 40, '#f8f9fa', 2342, 14); rect(-280, -240, 30, 240, P.woodShade, 2343, 6); rect(-240, -180, 140, 40, '#ffffff', 2344, 16); rect(-60, -150, 300, 40, light(P.fabric[1], 0.3), 2345, 14); },
  stairs(st) { for (let i = 0; i < 6; i++) rect(-200 + i * 70, -(i + 1) * 50, 420 - i * 70, 50, i % 2 ? P.wallShade : light(P.wallShade, 0.15), 2351 + i); },
  bridge(st) { shape(() => { C.moveTo(-300, 0); C.quadraticCurveTo(0, -180, 300, 0); C.lineTo(270, 0); C.quadraticCurveTo(0, -140, -270, 0); C.closePath(); }, P.wood, 2361); for (let i = -4; i <= 4; i++) { const x = i * 60, y = -Math.cos(i / 5 * Math.PI / 2) * 160; stroke(() => { C.moveTo(x, y); C.lineTo(x, y - 60); }, P.woodShade, 6, 2362 + i); } },
  thermometer(st) { const l = clamp(st); rect(-20, -320, 40, 300, '#ffffff', 2371, 20); circ(0, -30, 36, l > 0.5 ? '#ff6b6b' : '#74c0fc', 2372); C.fillStyle = l > 0.5 ? '#ff6b6b' : '#74c0fc'; C.fillRect(-10, -40 - 260 * l, 20, 260 * l); },
  battery(st) { const c = clamp(st); rect(-60, -220, 120, 200, '#ffffff', 2381, 14); rect(-24, -238, 48, 20, '#adb5bd', 2382, 4); C.fillStyle = c > 0.5 ? '#51cf66' : c > 0.2 ? '#fcc419' : '#ff6b6b'; C.fillRect(-46, -34 - 172 * c, 92, 172 * c); },
  magnet(st) { stroke(() => { C.arc(0, -120, 70, Math.PI, TAU); C.moveTo(-70, -120); C.lineTo(-70, -40); C.moveTo(70, -120); C.lineTo(70, -40); }, '#e03131', 40, 2391); rect(-90, -60, 40, 30, '#dee2e6', 2392); rect(50, -60, 40, 30, '#dee2e6', 2393); },
  puzzle(st) { const j = clamp(st), gap = 60 * (1 - j); for (const [dx, col, sd] of [[-1, P.hi, 2401], [1, P.accent, 2402]]) { C.save(); C.translate(dx * (60 + gap), -100); shape(() => { C.rect(-60, -60, 120, 120); }, col, sd); C.restore(); } circ(-gap + 0, -100, 20, P.hi, 2403); },
  key(st) { circ(-40, -60, 30, '#f2c24b', 2411); rect(-14, -66, 90, 14, '#f2c24b', 2412, 4); rect(50, -66, 12, 30, '#f2c24b', 2413); rect(66, -66, 12, 22, '#f2c24b', 2414); },
  lock(st) { const o = clamp(st); stroke(() => { C.arc(0, -150 - 30 * o, 46, Math.PI, TAU); C.moveTo(-46, -150 - 30 * o); C.lineTo(-46, -120); }, '#868e96', 16, 2421); rect(-70, -130, 140, 120, '#f2c24b', 2422, 14); circ(0, -80, 12, '#5c3d00', 2423); },
  chain(st) { for (let i = 0; i < 6; i++) stroke(() => C.ellipse(-150 + i * 60, -100 + Math.sin(T * 2 + i) * 6, 36, 20, i % 2 ? 0.3 : 0, 0, TAU), '#868e96', 10, 2440 + i); },
  seesaw(st) { const a = clamp(st, -1, 1) * 0.3; poly([[-40, 0], [40, 0], [0, -70]], P.woodShade, 2451); C.save(); C.translate(0, -70); C.rotate(a); rect(-300, -12, 600, 24, P.wood, 2452, 8); C.restore(); },
  tree(st) { tree(0, 0, 1.2, st ?? 1, 2461); },
  prayer_rug(st) { const o = clamp(st ?? 1); C.save(); C.scale(1, 0.32 + 0.68 * o);
    rect(-140, -26, 280, 26, P.silhouette ? '#3a2340' : '#8a2f3a', 2501, 6); rect(-126, -22, 252, 18, P.silhouette ? '#4a2c50' : '#a84050', 2502, 4);
    for (let i = 0; i < 9; i++) rect(-118 + i * 28, -18, 10, 10, P.hi, 0); C.restore(); },
  misbaha(st) { for (let i = 0; i < 20; i++) { const a = i / 20 * TAU; circ(Math.sin(a) * 11, 22 - Math.cos(a) * 17, 3.6, P.silhouette ? '#8a6440' : '#7a4a2a', 0); } rect(-2.5, 38, 5, 14, '#7a4a2a', 2510, 2); },
  lantern(st) { const on = clamp(st ?? 1); stroke(() => { C.moveTo(0, -260); C.lineTo(0, -200); }, P.line || '#7a5a3a', 3, 2520); glow(0, -150, 120, P.lamp, 0.5 * on);
    shape(() => { C.moveTo(-30, -200); C.lineTo(30, -200); C.lineTo(40, -130); C.lineTo(0, -100); C.lineTo(-40, -130); C.closePath(); }, on > 0.3 ? P.lamp : '#c9b79a', 2521); },
  book_stand(st) { stroke(() => { C.moveTo(-70, 0); C.lineTo(50, -110); C.moveTo(70, 0); C.lineTo(-50, -110); }, P.woodShade, 10, 2530);
    poly([[-90, -100], [0, -80], [0, -150], [-90, -170]], P.fabric[2], 2531); poly([[90, -100], [0, -80], [0, -150], [90, -170]], shade(P.fabric[2], 0.1), 2532); glow(0, -130, 120, '#fff3c4', 0.25 * clamp(st ?? 0)); },
  sun(st) { glow(0, -200, 180, P.sun, 0.6); circ(0, -200, 70, P.sun, 2471); C.save(); C.translate(0, -200); C.rotate(T * 0.4); for (let i = 0; i < 10; i++) { C.rotate(TAU / 10); stroke(() => { C.moveTo(0, -90); C.lineTo(0, -120); }, P.sun, 10, 2472 + i); } C.restore(); },
  moon(st) { glow(0, -200, 160, '#fff0d2', 0.4); circ(0, -200, 60, '#f3ead6', 2481); C.fillStyle = P.silhouette ? '#1d2350' : P.sky[0]; C.beginPath(); C.arc(26, -214, 52, 0, TAU); C.fill(); },
  cloud(st) { cloud(-80, -220, 1.3, P.silhouette ? '#2b2f52' : '#ffffff', 1, 2491); const r = clamp(st); if (r > 0) for (let i = 0; i < 12; i++) { const u = ((T * 1.5 + i / 12) % 1); stroke(() => { C.moveTo(-90 + (i % 6) * 34, -180 + u * 180); C.lineTo(-96 + (i % 6) * 34, -160 + u * 180); }, rgba('#74c0fc', r), 4, 0); } },
};
export const PROP_KINDS = Object.keys(PROPS);
export const SET_KINDS = Object.keys(SETS);
export { glow, rect as _rect, circ as _circ, stroke as _stroke, shape as _shape, poly as _poly };
