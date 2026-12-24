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
// ================================================================ the objects of the true stories
// (renderer/js/cine/catalog.json, water_jar .. microphone). Units and origin as above: a standing man is 290 high, y = 0 is the
// floor line, vehicles, animals and boats look to the right. Big closed colour fields with a light and a shadow side: they also
// have to work as cut leather (parchment skin = outlined) and as a standing card (flat skin = nothing half transparent).
import { hex2rgb } from './util.js';
const OBJ = { red: '#b8432e', teal: '#2a817c', gold: '#dd9d38', blue: '#42599a', cream: '#f2e5ca', white: '#f6f1e6', clay: '#bb6a3f', straw: '#cfa05a', iron: '#5f5b68', steel: '#a5abb4', bark: '#84583a', leaf: '#5f9148', dark: '#33282b', skin: '#c18e69', glass: '#b9d8e2', water: '#6facc8', camel: '#c99659', stone: '#a89a86' };
// a colour of the list (or a hex), lighter k > 0 or darker k < 0
// (the outlined paper skin is dyed by a third with leather brown afterwards: its colours are given the strength that survives this)
const DYE = [47, 25, 11];
const ob = (c, k = 0) => { let h = OBJ[c] || c; h = k > 0 ? light(h, k) : k < 0 ? shade(h, -k) : h; if (P.silhouette) return mixHex(h, '#0a0f20', 0.78); if (!P.grain) return h; const a = hex2rgb(h), f = Math.min(1, 215 / a[0]), u = a.map((v, i) => (v * f - DYE[i]) / 0.66), pale = clamp((u[1] / 255 - 1) / 0.08); u[2] = Math.min(u[2], 255) - 36 * pale; return '#' + u.map((v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0')).join(''); };
// a smooth path through points; a third value 1 makes a corner
const bend = (pts, closed = true) => () => {
  const n = pts.length, at = (i) => (closed ? pts[(i + n) % n] : pts[clamp(i, 0, n - 1)]); C.moveTo(pts[0][0], pts[0][1]);
  for (let i = 0; i < (closed ? n : n - 1); i++) { const a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2), k = 1 / 6; C.bezierCurveTo(...(b[2] ? [b[0], b[1]] : [b[0] + (c[0] - a[0]) * k, b[1] + (c[1] - a[1]) * k]), ...(c[2] ? [c[0], c[1]] : [c[0] - (d[0] - b[0]) * k, c[1] - (d[1] - b[1]) * k]), c[0], c[1]); }
  if (closed) C.closePath();
};
const line = (...pts) => () => { C.moveTo(...pts[0]); for (const q of pts.slice(1)) C.lineTo(...q); };
const paint = (build, col) => { C.fillStyle = col; C.beginPath(); build(); C.fill(); };
const dim = (build, a = 0.2) => paint(build, `rgba(30,12,22,${a})`), lit = (build, a = 0.3) => paint(build, `rgba(255,243,212,${P.silhouette ? a * 0.25 : a})`);
const within = (build, draw) => { C.save(); C.beginPath(); build(); C.clip(); draw(); C.restore(); };
const put = (x, y, r, draw, sx = 1, sy = sx) => { C.save(); C.translate(x, y); if (r) C.rotate(r); if (sx !== 1 || sy !== 1) C.scale(sx, sy); draw(); C.restore(); };
const disc = (x, y, rx, ry = rx, rot = 0) => () => { C.moveTo(x + rx * Math.cos(rot), y + rx * Math.sin(rot)); C.ellipse(x, y, rx, ry, rot, 0, TAU); };
const box = (x, y, w, h, r = 0) => () => (r ? C.roundRect(x, y, w, h, r) : C.rect(x, y, w, h));
// a round bar (with an outline in the outlined skins)
const tube = (build, col, w, seed = 1) => { if (P.line) stroke(build, P.line, w + P.lw * 1.7, seed); stroke(build, col, w, seed); };
// several closed shapes as one piece: the outline runs only around the outside
const fuse = (list, col, seed = 1) => { if (P.line) for (const b of list) stroke(b, P.line, P.lw * 1.7, seed); for (const b of list) paint(b, col); };
// a limb: a capsule with two radii
const taper = (x0, y0, r0, x1, y1, r1) => () => { const a = Math.atan2(y1 - y0, x1 - x0); C.moveTo(x0 + r0 * Math.cos(a + Math.PI / 2), y0 + r0 * Math.sin(a + Math.PI / 2)); C.arc(x0, y0, r0, a + Math.PI / 2, a + Math.PI * 1.5); C.arc(x1, y1, r1, a - Math.PI / 2, a + Math.PI / 2); C.closePath(); };
// the knee between a hip and a foot (side = which way it bends)
const kneeOf = (hx, hy, fx, fy, L1, L2, side) => { const dx = fx - hx, dy = fy - hy, d = clamp(Math.hypot(dx, dy), Math.abs(L1 - L2) + 0.5, L1 + L2 - 0.5), a = Math.atan2(dy, dx), b = Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1)); return [hx + Math.cos(a + side * b) * L1, hy + Math.sin(a + side * b) * L1]; };
// the small holes of a leather figure (only in the outlined paper skin)
const pierce = (list) => { if (P.grain) for (const [x, y, r = 3] of list) paint(disc(x, y, r), '#fff1d2'); };
const aura = (x, y, r, col, a) => { if (!P.flatShade && !P.grain) glow(x, y, r, col, a); };   // (a leather figure gets its light from the backend)
const step = (a, b, x) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const thin = (col, a = 0.55) => (P.line ? rgba(P.line, 0.7) : rgba(ob(col), a));
const fl = (c) => (P.silhouette ? c : ob(c));   // fire keeps its colours at night
// three wisps of steam that rise and bend
const steam = (x, y, h, gap, a = 0.5) => { for (let i = 0; i < 3; i++) { const u = (T * 0.28 + i * 0.37) % 1, k = Math.sin(u * Math.PI); if (k * a < 0.06 || (P.flatShade && k < 0.5)) continue; const L = [], R = []; for (let j = 0; j <= 14; j++) { const v = j / 14, X = x + (i - 1) * gap + Math.sin(T * 1.6 + i * 2 + v * 5) * gap * 0.32 * (0.3 + v), Y = y - (u * 0.62 + v * 0.55) * h, w = 3.6 * Math.sin(Math.PI * Math.min(1, v * 0.9 + 0.08)); L.push([X - w, Y]); R.unshift([X + w, Y]); } paint(line(...L, ...R), rgba('#fff8ea', P.flatShade ? 0.9 : a * k)); } };
// one flame: a tongue on (x, y), h high, w wide, leaning by s
const tongue = (x, y, h, w, s) => () => { C.moveTo(x - w * 0.46, y); C.bezierCurveTo(x - w * 0.98, y - h * 0.36, x - w * 0.06 + s * 0.2, y - h * 0.56, x + s, y - h); C.bezierCurveTo(x + w * 0.16 + s * 0.8, y - h * 0.7, x + w * 0.98, y - h * 0.38, x + w * 0.46, y); C.quadraticCurveTo(x, y + w * 0.24, x - w * 0.46, y); C.closePath(); };
// a car wheel standing on the floor line
// A prop that is moved gets its step or its turn inside `state`: st = n + 2 + state / 2.001, n = the 24th parts of one cycle (see K.st in cine/core.js); st < 2 = it stands still.
export const gait = (st) => { if (!(st >= 2)) return { u: 0, on: false, state: st }; const n = Math.floor(st + 1e-6); return { u: ((n - 2) % 24) / 24, on: true, state: clamp((st - n) * 2.001) }; };
// one foot at phase p of its cycle: [how far before or behind its place, how high (0..1)]. `len` = the way of one cycle; on the ground the foot goes back exactly as fast as the body goes on. p = 0: under the body
const footAt = (p, len, on, duty = 0.6) => { if (!on) return [0, 0]; const q = (p + duty / 2) % 1, h = duty * len / 2; if (q < duty) return [h - q * len, 0]; const v = (q - duty) / (1 - duty), e = v * v * (3 - 2 * v); return [lerp(-h, h, e), Math.sin(v * Math.PI)]; };
const wheelAt = (x, r, seed, u = 0) => { circ(x, -r, r, ob('dark', -0.15), seed); lit(() => { C.arc(x, -r, r * 0.93, Math.PI * 1.05, Math.PI * 1.7); C.arc(x, -r, r * 0.8, Math.PI * 1.7, Math.PI * 1.05, true); C.closePath(); }, 0.16); circ(x, -r, r * 0.6, ob('steel'), seed + 1); dim(() => { C.arc(x, -r, r * 0.6, -0.4, Math.PI * 0.75); C.closePath(); }, 0.22); circ(x, -r, r * 0.2, ob('iron'), 0); for (let i = 0; i < 6; i++) { const a = (i / 6 + u) * TAU; paint(disc(x + Math.cos(a) * r * 0.4, -r + Math.sin(a) * r * 0.4, r * (i ? 0.07 : 0.1)), i ? ob('iron') : ob('gold')); } { const a = (u + 0.5) * TAU, c = Math.cos(a), s = Math.sin(a); stroke(line([x + c * r * 0.28, -r + s * r * 0.28], [x + c * r * 0.56, -r + s * r * 0.56]), ob('iron'), r * 0.09, 0); } };   // one gold bolt and one slot show the turn
const archAt = (x, r) => paint(() => { C.arc(x, -r, r * 1.2, Math.PI, TAU); C.closePath(); }, ob('dark', -0.35));
// a pane of glass with the light sliding over it
const pane = (build, x0, x1, y0, y1, seed) => { shape(build, ob('glass'), seed); within(build, () => { dim(box(x0, y0 + (y1 - y0) * 0.62, x1 - x0, (y1 - y0) * 0.4), 0.13); const w = (x1 - x0) * 0.24, x = x0 + (x1 - x0) * 0.3; lit(() => { C.moveTo(x, y0); C.lineTo(x + w, y0); C.lineTo(x + w - (y1 - y0) * 0.5, y1); C.lineTo(x - (y1 - y0) * 0.5, y1); C.closePath(); }, 0.5); }); };
const headlight = (x, y, st, r = 13, seed = 1) => { const k = clamp(st); if (k > 0.02 && !P.flatShade && !P.grain) { const g = C.createLinearGradient(x, 0, x + 150, 0); g.addColorStop(0, rgba('#ffe2a0', 0.26 * k)); g.addColorStop(1, rgba('#ffe2a0', 0)); paint(() => { C.moveTo(x, y - r * 0.8); C.lineTo(x + 150, y - 34); C.lineTo(x + 150, y + 62); C.lineTo(x, y + r * 0.8); C.closePath(); }, g); } ell(x, y, r * 0.62, r, mixHex(ob('cream'), '#fff0b0', k), seed); aura(x, y, 60, '#ffe2a0', 0.55 * k); };
// a log from a to b; the cut end is at b
const logAt = (x0, y0, x1, y1, r, seed, col = ob('bark')) => { const a = Math.atan2(y1 - y0, x1 - x0), nx = Math.sin(a), ny = -Math.cos(a), b = taper(x0, y0, r * 0.94, x1, y1, r); shape(b, col, seed); within(b, () => { dim(() => { C.moveTo(x0 - nx * r * 0.2, y0 - ny * r * 0.2); C.lineTo(x1 - nx * r * 0.2, y1 - ny * r * 0.2); C.lineTo(x1 - nx * r * 2, y1 - ny * r * 2); C.lineTo(x0 - nx * r * 2, y0 - ny * r * 2); C.closePath(); }, 0.24); for (let i = 0; i < 3; i++) { const u = 0.12 + 0.3 * i + 0.1 * hash(seed + i), o = (hash(seed * 3 + i) - 0.4) * r; stroke(line([lerp(x0, x1, u) + nx * o, lerp(y0, y1, u) + ny * o], [lerp(x0, x1, u + 0.2) + nx * o, lerp(y0, y1, u + 0.2) + ny * o]), ob('bark', -0.4), 2, 0); } });
  ell(x1, y1, r * 0.56, r * 0.98, ob('straw', 0.25), seed + 1, a); stroke(disc(x1, y1, r * 0.3, r * 0.56, a), ob('bark', 0.1), 1.6, 0); paint(disc(x1, y1, r * 0.1, r * 0.18, a), ob('bark')); };
const scallops = (cx, cy, rx, ry, n, k = 1.3, a0 = 0) => () => { for (let i = 0; i <= n; i++) { const a = a0 + i / n * TAU, m = a - TAU / n / 2; if (!i) C.moveTo(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry); else C.quadraticCurveTo(cx + Math.cos(m) * rx * k, cy + Math.sin(m) * ry * k, cx + Math.cos(a) * rx, cy + Math.sin(a) * ry); } C.closePath(); };
const eye = (x, y, r) => { paint(disc(x, y, r), P.silhouette ? '#e8d9b8' : '#1d1416'); };
// a small woven or painted border: diamonds along a straight line
const diamonds = (x0, y0, x1, y1, n, w, h, col) => { for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, x = lerp(x0, x1, u), y = lerp(y0, y1, u); paint(() => { C.moveTo(x - w, y); C.lineTo(x, y - h); C.lineTo(x + w, y); C.lineTo(x, y + h); C.closePath(); }, col); } };

// the clay jar: outline, whole picture, and the pieces it breaks into [piece, place where it comes to rest x, y, turn, hop]
const JAR = [[-20, 0, 1], [20, 0, 1], [37, -24], [44, -50], [35, -73], [17, -86], [15, -95], [23, -108, 1], [-23, -108, 1], [-15, -95], [-17, -86], [-35, -73], [-44, -50], [-37, -24]];
const jarOut = bend(JAR);
const SHARDS = [
  [[[-60, 8], [60, 8], [60, -22], [34, -36], [18, -23], [2, -40], [-14, -28], [-32, -44], [-60, -28]], 42, -18, -0.16, 6],
  [[[-60, -118], [60, -118], [60, -84], [24, -79], [4, -88], [-16, -78], [-60, -86]], 150, -35, 1.72, 26],
  [[[-60, -86], [-16, -78], [-22, -60], [-32, -44], [-60, -28]], -30, -15, 1.36, 30],
  [[[-16, -78], [4, -88], [6, -62], [-22, -60]], 96, -8, 1.3, 46],
  [[[-22, -60], [6, -62], [2, -40], [-14, -28], [-32, -44]], 2, -9, 2.7, 40],
  [[[4, -88], [24, -79], [27, -56], [18, -23], [2, -40], [6, -62]], 196, -9, 1.4, 30],
  [[[24, -79], [60, -84], [60, -22], [34, -36], [18, -23], [27, -56]], 104, -22, 0.5, 18]];
function jarPicture() {
  for (const s of [-1, 1]) tube(() => { C.moveTo(s * 15, -97); C.bezierCurveTo(s * 50, -108, s * 53, -78, s * 34, -70); }, ob('clay', s < 0 ? 0.08 : -0.16), 8, 3003 + s);
  shape(jarOut, ob('clay'), 3001);
  within(jarOut, () => {
    paint(box(-60, -83, 120, 9), ob('cream')); paint(box(-60, -33, 120, 7), ob('cream', -0.1)); paint(box(-60, -74, 120, 3), ob('red', -0.2));
    for (let i = 0; i < 7; i++) { const x = -48 + i * 16; paint(line([x - 7, -44], [x + 7, -44], [x, -62]), ob('cream')); paint(line([x + 2.5, -62], [x + 13.5, -62], [x + 8, -50]), ob('red', -0.12)); }   // teeth, not a zigzag: a broken piece must never look like a letter
    paint(box(-60, -43, 120, 2.6), ob('red', -0.2));
    dim(bend([[12, -112], [40, -112], [62, -60], [44, 10], [10, 10], [26, -30], [26, -66], [10, -86]]), 0.24); lit(bend([[-30, -66], [-22, -72], [-24, -50], [-26, -26], [-34, -44]]), 0.34);
  });
  ell(0, -107, 23, 5.5, ob('clay', 0.22), 3006); paint(disc(0, -106.6, 17, 3.4), ob('dark', -0.2)); pierce([[-27, -29.5, 2.2], [-9, -29.5, 2.2], [9, -29.5, 2.2], [27, -29.5, 2.2]]);
}
const puddle = (x, w, seed) => { const pts = []; for (let i = 0; i < 14; i++) { const a = i / 14 * TAU, k = 0.8 + 0.34 * hash(seed + i); pts.push([x + Math.cos(a) * w * k, 1 + Math.sin(a) * Math.min(11, w * 0.16) * k]); } soft(pts, ob('water'), seed); within(bend(pts), () => { lit(disc(x - w * 0.3, -3, w * 0.42, 3), 0.55); const u = (T * 0.5) % 1; stroke(disc(x + w * 0.25, 1, w * 0.12 + w * 0.36 * u, 1.5 + 5 * u), rgba('#ffffff', 0.55 * (1 - u)), 2, 0); }); };
const soft = (pts, fill, seed) => shape(bend(pts), fill, seed);

// people carry these: how the drawing sits on the hand [x, y, size]; the drawing itself is the one of PROPS
const GRIP = { baby: [0, 24, 1.75, -0.3], bread: [0, 6, 1.25], dates: [0, 8, 1.15], basket: [0, 112, 1.1], envelope: [0, 22, 1], photo: [0, 20, 1], scroll: [0, 40, 1.05], flowers: [0, 30, 1.2, 0.12], cloak: [0, 14, 1.3], ring: [0, 6, 1], purse: [0, 12, 1], honey: [0, 14, 1.1], medicine: [0, 8, 1], tray: [0, 10, 1.15], oil_lamp: [0, 8, 1.1], water_jar: [0, 50, 1.45], firewood: [0, 30, 1.5], shovel: [0, 120, 1.9, 0.1], crutches: [0, 128, 1.9] };
for (const [k, [x, y, s, r = 0]] of Object.entries(GRIP)) { HAND_PROPS.add(k); HAND[k] = (st) => put(0, 0, r, () => { C.scale(s, s); C.translate(x, y); PROPS[k](st, true); }); }

Object.assign(PROPS, {
  // whole -> leans over its foot (0.35) -> hits the floor (0.5) -> pieces and a puddle
  water_jar(st) {
    const s = clamp(st), a = 1.5 * Math.min(1, s / 0.5) ** 2, wet = step(0.3, 1, s);
    const fall = () => { let m = 0; for (const [x, y] of JAR) m = Math.max(m, (x - 20) * Math.sin(a) + y * Math.cos(a)); C.translate(20, -m); C.rotate(a); C.translate(-20, 0); return m; };
    if (wet > 0.01) puddle(lerp(122, 92, step(0.42, 0.9, s)), 44 * step(0.28, 0.46, s) + 88 * step(0.46, 1, s), 3010);
    if (s > 0.2 && s < 0.5) { const k = step(0.2, 0.34, s), x = 20 + 104 * Math.sin(a), y = -104 * Math.cos(a) - 6; tube(() => { C.moveTo(x, y); C.quadraticCurveTo(x + 20 * Math.sin(a), y - 20 * Math.cos(a) + 4, x + 25, 0); }, ob('water'), 14 * k, 3011); }
    if (s < 0.5) { C.save(); fall(); jarPicture(); C.restore(); return; }
    const u = (s - 0.5) / 0.42, e = 1 - (1 - clamp(u)) ** 2, M = 44 - 20; // the jar lies on its belly when it breaks
    if (u < 0.6) for (let i = 0; i < 9; i++) { const v = clamp(u / 0.6), g = -2.7 + i * 0.27, d = 26 + 60 * hash(i + 31); paint(disc(92 + Math.cos(g) * d * v * 1.5, -6 + Math.sin(g) * d * v * 1.5 + 60 * v * v, 5 * (1 - v * 0.6), 7 * (1 - v * 0.6)), ob('water', 0.15)); }
    for (const i of [1, 5, 2, 3, 0, 6, 4]) { const [cell, X, Y, R, hop] = SHARDS[i], n = cell.length, cx = cell.reduce((m, q) => m + clamp(q[0], -44, 44), 0) / n, cy = cell.reduce((m, q) => m + clamp(q[1], -108, 0), 0) / n, x0 = 20 + (cx - 20) * Math.cos(1.5) - cy * Math.sin(1.5), y0 = (cx - 20) * Math.sin(1.5) + cy * Math.cos(1.5) - M;
      put(lerp(x0, X, e), lerp(y0, Y, e) - hop * Math.sin(Math.PI * clamp(u)), lerp(1.5, R, e), () => { C.translate(-cx, -cy); const edge = line(...cell, cell[0]); within(edge, () => { jarPicture(); if (i === 0) { dim(box(-60, -60, 120, 26), 0.0); } within(jarOut, () => { stroke(edge, ob('clay', 0.34), 7, 0); stroke(edge, P.line || ob('clay', -0.45), 2.6, 0); }); }); }); }
  },
  boat(st) {
    const k = clamp(st), sheer = (d) => () => { C.moveTo(-208, -86 + d); C.quadraticCurveTo(20, -62 + d * 1.06, 226, -128 + d); };
    const hull = () => { C.moveTo(-208, -86); C.quadraticCurveTo(20, -62, 226, -128); C.bezierCurveTo(208, -70, 176, -18, 126, 2); C.lineTo(-138, 2); C.bezierCurveTo(-178, -8, -200, -42, -208, -86); C.closePath(); };
    put(0, -20 + 3 * k * Math.sin(T * 1.7 + 1), 0.05 * k * Math.sin(T * 1.7) + 0.006 * Math.sin(T * 1.1), () => { C.translate(0, 20);
      shape(() => { C.moveTo(-208, -86); C.quadraticCurveTo(0, -112, 226, -128); C.quadraticCurveTo(20, -62, -208, -86); C.closePath(); }, ob('bark', -0.42), 3021);
      for (const [x, y] of [[-112, -88], [36, -96]]) poly([[x, y], [x + 34, y - 3], [x + 46, y + 14], [x + 8, y + 15]], ob('straw', 0.1), 3022);
      tube(line([150, -146], [-20, -88]), ob('straw', -0.25), 7, 3024);
      shape(hull, ob('bark', 0.12), 3025);
      within(hull, () => { dim(() => { C.moveTo(-220, -30); C.quadraticCurveTo(20, -6, 230, -60); C.lineTo(230, 10); C.lineTo(-220, 10); C.closePath(); }, 0.26);
        paint(() => { sheer(0)(); C.lineTo(236, -106); C.quadraticCurveTo(20, -42, -216, -66); C.closePath(); }, ob('teal')); for (const d of [21, 42, 62]) stroke(sheer(d), ob('bark', -0.45), d === 21 ? 3.5 : 2.6, 0);
        stroke(sheer(3), ob('cream'), 5, 0); lit(() => { sheer(24)(); C.lineTo(226, -92); C.quadraticCurveTo(20, -28, -208, -50); C.closePath(); }, 0.16); });
      const D = []; for (let i = 1; i < 12; i++) { const u = i / 12; D.push([lerp(lerp(-208, 20, u), lerp(20, 226, u), u), lerp(lerp(-86, -62, u), lerp(-62, -128, u), u) + 13]); } for (const [x, y] of D) paint(disc(x, y, 3.2), ob('gold')); pierce(D.map(([x, y]) => [x, y, 3]));
      tube(line([225, -126], [231, -146]), ob('bark', -0.2), 11, 3026); tube(line([-207, -84], [-212, -100]), ob('bark', -0.2), 11, 3027);
      tube(bend([[222, -118], [236, -92], [232, -70], [216, -66], [214, -84]], false), ob('straw'), 4.5, 3028);
      // the oar rests in its lock; it dips a little with the swell
      put(30, -87, 0.03 * Math.sin(T * 1.7 + 0.6) * (0.4 + k), () => { tube(line([100, -46], [-138, 64]), ob('straw', 0.12), 8, 3029); put(-160, 74, -0.434, () => { shape(() => C.roundRect(-34, -11, 62, 22, [11, 6, 6, 11]), ob('red'), 3030); lit(box(-28, -7, 50, 5, 2), 0.3); }); tube(line([82, -38], [104, -48]), ob('dark', 0.1), 10, 3031); });
      circ(30, -84, 7, ob('iron'), 3032);
    });
    const crest = (o, a, y) => () => { for (let i = 0; i <= 26; i++) { const x = -250 + i * 19.5, e = Math.sqrt(Math.max(0, 1 - (x / 252) ** 2)); i ? C.lineTo(x, y * e + a * e * Math.sin(x / 26 + T * 2.1 + o)) : C.moveTo(x, 4); } };
    shape(() => { crest(0, 4, -10)(); C.quadraticCurveTo(0, 26, -250, 4); C.closePath(); }, ob('water'), 3033);
    stroke(crest(0.5, 3, -4), rgba('#ffffff', 0.7), 3, 0); stroke(() => { C.moveTo(-150, 9); C.quadraticCurveTo(-100, 5 + 2 * Math.sin(T * 2), -50, 9); C.moveTo(30, 11); C.quadraticCurveTo(90, 7 - 2 * Math.sin(T * 2), 150, 9); }, rgba('#ffffff', 0.6), 3, 0);
  },
  bus(q) {
    const { u, state: st } = gait(q);
    const body = () => { C.moveTo(-302, -44); C.lineTo(-306, -232); C.quadraticCurveTo(-306, -262, -278, -262); C.lineTo(216, -262); C.quadraticCurveTo(250, -262, 262, -238); C.lineTo(290, -154); C.quadraticCurveTo(308, -142, 308, -112); C.lineTo(308, -44); C.closePath(); };
    // luggage under a rope on the roof rack
    shape(bend([[-226, -272], [-218, -300], [-180, -306], [-142, -298], [-138, -272]]), ob('red'), 3041); rect(-128, -304, 78, 34, ob('bark', 0.1), 3042, 6); paint(box(-108, -304, 8, 34), ob('gold')); paint(box(-78, -304, 8, 34), ob('gold')); shape(box(-40, -294, 96, 24, 12), ob('gold'), 3043); circ(46, -282, 11, ob('gold', 0.3), 3044); stroke(disc(46, -282, 5), ob('bark'), 2, 0);
    dim(box(-226, -284, 90, 14), 0.2); stroke(bend([[-232, -274], [-184, -309], [-128, -302], [-52, -308], [-4, -298], [70, -272]], false), thin('cream', 0.9), 3, 0);
    for (const x of [-240, -140, -40, 72]) rect(x - 3, -276, 6, 16, ob('iron'), 3045); rect(-250, -278, 332, 7, ob('iron'), 3046, 3);
    shape(body, ob('cream'), 3047);
    within(body, () => { paint(box(-320, -140, 640, 110), ob('teal')); paint(box(-320, -149, 640, 11), ob('gold')); paint(box(-320, -133, 640, 4), ob('cream')); dim(box(-320, -78, 640, 40), 0.22); lit(box(-320, -262, 640, 9), 0.5); dim(box(-320, -262, 26, 220), 0.12); });
    [-290, -194, -98].forEach((x, i) => { const w = box(x, -242, 88, 82, 9); pane(w, x, x + 88, -242, -160, 3050 + i); within(w, () => { for (const s of [14, 52]) paint(box(x + s, -192, 26, 40, 8), ob('blue', -0.1)); paint(() => { C.moveTo(x, -243); C.lineTo(x + 88, -243); C.lineTo(x + 88, -230); for (let j = 4; j > 0; j--) C.quadraticCurveTo(x + j * 22 - 11, -214, x + (j - 1) * 22, -230); C.closePath(); }, ob('red')); }); if (P.line) stroke(w, P.line, P.lw * 0.8, 0); });
    const door = box(4, -244, 78, 188, 8); shape(door, ob('teal', 0.14), 3054); for (const y of [-234, -146]) pane(box(14, y, 58, 76, 6), 14, 72, y, y + 76, 3055); stroke(line([43, -240], [43, -58]), thin('teal', 0.8), 3, 0); rect(74, -140, 5, 26, ob('gold'), 0, 2);
    const w1 = box(96, -242, 76, 82, 9); pane(w1, 96, 172, -242, -160, 3056); const w2 = () => { C.moveTo(186, -242); C.lineTo(232, -242); C.quadraticCurveTo(244, -242, 249, -230); C.lineTo(272, -160); C.lineTo(186, -160); C.closePath(); }; pane(w2, 186, 272, -242, -160, 3057); within(w2, () => { stroke(() => C.arc(232, -152, 20, 3.4, 5.6), ob('dark'), 5, 0); });
    tube(line([262, -214], [286, -206]), ob('iron'), 4, 3058); rect(281, -212, 11, 32, ob('iron'), 3059, 4);
    for (const x of [-196, 192]) { archAt(x, 45); wheelAt(x, 45, 3060, u); }
    rect(262, -62, 54, 16, ob('steel'), 3063, 6); rect(-314, -62, 40, 16, ob('steel'), 3064, 6); rect(-308, -126, 10, 30, ob('red', 0.1), 3065, 4); headlight(301, -102, st, 15, 3066);
    pierce([-270, -100, -60, -20, 104, 130, 156].map((x) => [x, -108, 4]).concat([-270, -100, -60, -20, 104, 130].map((x) => [x + 14, -92, 2.6])));
  },
  pickup(q) {
    const { u, state: st } = gait(q);
    const body = () => { C.moveTo(-236, -46); C.lineTo(-238, -126); C.lineTo(-12, -126); C.lineTo(-2, -194); C.quadraticCurveTo(0, -208, 16, -208); C.lineTo(82, -208); C.quadraticCurveTo(98, -208, 106, -194); C.lineTo(140, -132); C.lineTo(212, -122); C.quadraticCurveTo(238, -118, 240, -96); C.lineTo(240, -46); C.closePath(); };
    shape(body, ob('#ead9b6'), 3071);
    within(body, () => { paint(() => { C.moveTo(-250, -104); C.lineTo(250, -104); C.lineTo(250, -92); C.lineTo(-250, -92); C.closePath(); }, ob('red')); paint(box(-250, -88, 500, 5), ob('gold')); dim(box(-250, -74, 500, 40), 0.24); lit(box(-240, -126, 224, 7), 0.5); lit(() => { C.moveTo(130, -134); C.lineTo(236, -120); C.lineTo(236, -112); C.lineTo(130, -124); C.closePath(); }, 0.5); });
    rect(-244, -133, 234, 10, ob('iron'), 3072, 4); for (const x of [-190, -128, -66]) stroke(line([x, -118], [x, -110]), thin('bark', 0.6), 3, 0);
    pane(line([14, -196], [48, -196], [48, -134], [4, -134], [14, -196]), 4, 48, -196, -134, 3073); const w = () => { C.moveTo(58, -196); C.lineTo(82, -196); C.quadraticCurveTo(90, -196, 95, -188); C.lineTo(124, -134); C.lineTo(58, -134); C.closePath(); }; pane(w, 58, 124, -196, -134, 3074); within(w, () => stroke(() => C.arc(108, -126, 17, 3.3, 5.4), ob('dark'), 4.5, 0));
    stroke(line([53, -200], [53, -56]), thin('bark', 0.7), 3, 0); stroke(line([-12, -124], [-12, -56]), thin('bark', 0.7), 3, 0); stroke(line([134, -128], [128, -98]), thin('bark', 0.5), 2.5, 0); for (const x of [22, 66]) rect(x, -122, 18, 6, ob('iron'), 0, 3);
    tube(line([122, -140], [134, -148]), ob('iron'), 4, 3075); rect(128, -162, 9, 22, ob('iron'), 3076, 3);
    for (const x of [-142, 146]) { archAt(x, 41); wheelAt(x, 41, 3077, u); }
    rect(196, -64, 52, 15, ob('steel'), 3080, 5); rect(-246, -62, 34, 13, ob('steel'), 3081, 5); rect(-241, -116, 9, 26, ob('red'), 3082, 3); headlight(235, -98, st, 13, 3083);
    pierce([-214, -186, -92, -64, -36].map((x) => [x, -68, 3.4]).concat([[30, -68, 3.4], [76, -68, 3.4]]));
  },
  ambulance(q) {
    const { u, state: st } = gait(q);
    const body = () => { C.moveTo(-278, -44); C.lineTo(-280, -250); C.quadraticCurveTo(-280, -270, -260, -270); C.lineTo(92, -270); C.quadraticCurveTo(116, -270, 130, -252); C.lineTo(202, -158); C.lineTo(252, -146); C.quadraticCurveTo(280, -140, 280, -112); C.lineTo(280, -44); C.closePath(); }, k = clamp(st);
    shape(body, ob('white'), 3091);
    within(body, () => { paint(() => { C.moveTo(-290, -148); C.lineTo(290, -148); C.lineTo(290, -118); C.lineTo(-290, -118); C.closePath(); }, ob('red', 0.06)); dim(box(-290, -88, 580, 50), 0.2); dim(box(-290, -270, 30, 230), 0.1); lit(box(-280, -270, 380, 10), 0.8); });
    const g1 = box(-236, -240, 128, 66, 8); pane(g1, -236, -108, -240, -174, 3092); stroke(line([-172, -240], [-172, -174]), thin('iron', 0.7), 4, 0);
    const cab = () => { C.moveTo(98, -244); C.lineTo(112, -244); C.quadraticCurveTo(120, -244, 126, -236); C.lineTo(184, -160); C.lineTo(98, -160); C.closePath(); }; pane(cab, 98, 184, -244, -160, 3093); within(cab, () => stroke(() => C.arc(160, -152, 19, 3.3, 5.5), ob('dark'), 5, 0));
    stroke(box(-78, -246, 146, 180, 8), thin('iron', 0.45), 3, 0); pane(box(-60, -234, 110, 58, 7), -60, 50, -234, -176, 3094); rect(40, -112, 22, 7, ob('iron'), 0, 3); stroke(line([88, -250], [88, -62]), thin('iron', 0.45), 3, 0); rect(100, -112, 20, 7, ob('iron'), 0, 3);
    tube(line([180, -172], [194, -182]), ob('iron'), 4, 3095); rect(188, -196, 10, 26, ob('iron'), 3096, 4);
    for (const x of [-180, 182]) { archAt(x, 44); wheelAt(x, 44, 3097, u); }
    rect(230, -62, 58, 16, ob('steel'), 3100, 6); rect(-286, -62, 40, 16, ob('steel'), 3101, 6); rect(-284, -134, 10, 34, ob('gold'), 3102, 3); headlight(273, -106, 0.35 * k, 14, 3103);
    // two blue lamps, one after the other
    rect(-6, -277, 92, 9, ob('iron'), 3104, 3); const f = [0, 1].map((i) => k * clamp(Math.sin(T * 10.5 + i * Math.PI) * 2.2)); [[4, 0], [44, 1]].forEach(([x, i]) => { shape(() => C.roundRect(x, -293, 32, 17, [9, 9, 2, 2]), mixHex(ob('#2f62c4'), '#b9e4ff', f[i]), 3105 + i); lit(box(x + 5, -290, 8, 9, 3), 0.4); aura(x + 16, -286, 130, '#4f9dff', 0.85 * f[i]); });
    pierce([-250, -120, -96].map((x) => [x, -74, 3.6]).concat([[-40, -74, 3.6], [-10, -74, 3.6], [20, -74, 3.6], [108, -74, 3.6]]));
  },
  plane(st) {
    if (!P.line && !P.flatShade) for (const [x, y] of [[-176, -62], [-182, -48]]) { const g = C.createLinearGradient(x - 160, 0, x, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(255,255,255,0.45)'); paint(() => { C.moveTo(x, y - 1); C.lineTo(x - 160, y + 7); C.lineTo(x - 160, y + 19); C.lineTo(x, y + 3); C.closePath(); }, g); }
    put(0, -70 + 1.6 * Math.sin(T * 1.3), -0.07, () => {
      poly([[34, -16], [-34, -62], [-54, -62], [-18, -14]], ob('steel', -0.12), 3111); const tail = line([-118, -16], [-166, -78], [-190, -78], [-174, -10], [-118, -16]); shape(tail, ob('red'), 3112); within(tail, () => paint(line([-200, -50], [-120, -50], [-120, -40], [-200, -40]), ob('gold')));
      const f = bend([[178, 6], [150, -10], [110, -20], [-100, -20], [-184, -12, 1], [-186, -4, 1], [-110, 14], [110, 22], [156, 18]]); shape(f, ob('white'), 3113); within(f, () => { paint(box(-200, 7, 400, 30), ob('teal')); dim(box(-200, 13, 400, 20), 0.18); });
      for (let i = 0; i < 15; i++) paint(box(-104 + i * 15, -9, 7, 9, 3), P.silhouette ? '#e8c17a' : ob('blue', -0.2)); shape(line([140, -13], [158, -6], [150, 1], [134, -2], [140, -13]), ob('glass', -0.2), 3114);
      poly([[-146, -6], [-196, 14], [-178, 16], [-116, 2]], ob('steel'), 3115);
      shape(box(-14, 21, 54, 19, 9), ob('teal', -0.15), 3116); ell(39, 30.5, 4, 9, ob('dark'), 0); poly([[48, 10], [-60, 62], [-84, 62], [-28, 8]], ob('steel', 0.2), 3117); dim(line([48, 10], [-60, 62], [-66, 62], [30, 10]), 0.18); pierce([[-40, 48, 3], [-24, 38, 3], [-6, 28, 3]]);
    });
  },
  bicycle(q) {
    const { u } = gait(q), cr = u * TAU, R = 55, A = [-84, -R], F = [86, -R], B = [-8, -52], S = [-32, -120], H = [54, -130], col = ob('red');
    const wheel = ([x, y], i) => { stroke(disc(x, y, R - 3), P.line || ob('dark'), 7, 3121 + i); stroke(disc(x, y, R - 8), ob('steel', 0.3), 2.4, 0); for (let j = 0; j < 14; j++) { const a = Math.floor(j / 2) / 7 * TAU + cr + 0.1, b = a + (j % 2 ? 0.17 : -0.17), h = a + (j % 2 ? -0.7 : 0.7); stroke(line([x + Math.cos(h) * 5, y + Math.sin(h) * 5], [x + Math.cos(b) * (R - 9), y + Math.sin(b) * (R - 9)]), P.line ? rgba(P.line, 0.6) : ob('steel'), 1.7, 0); } put(x, y, cr + 0.55, () => rect(28, -3.5, 13, 7, ob('gold'), 0, 3)); circ(x, y, 6, ob('iron'), 3123); };
    wheel(A, 0); wheel(F, 1); for (const [x, y, a, b] of [[...A, 3.35, 5.7], [...F, 3.7, 5.5]]) tube(() => C.arc(x, y, R + 5, a, b), ob('teal'), 5.5, 3124);
    tube(line(A, [-34, -112]), col, 5, 3125); tube(line(A, B), col, 5.5, 3126); tube(line(B, [56, -112]), col, 7.5, 3127); tube(line(S, [54, -124]), col, 7, 3128); tube(line(B, [-36, -136]), col, 7, 3129); tube(bend([[50, -140], [57, -108], [66, -88], F], false), col, 6.5, 3130);
    lit(line([-30, -122], [50, -126], [50, -124], [-30, -120]), 0.45);
    tube(line([-118, -122], [-44, -122]), ob('iron'), 5, 3131); tube(line([-104, -120], A), ob('iron'), 3, 3132);
    shape(bend([[-66, -142], [-56, -150], [-32, -147], [-8, -146], [-10, -140], [-34, -136], [-54, -133]]), ob('bark', -0.25), 3133);
    tube(bend([[50, -138], [48, -158], [62, -166], [50, -170], [24, -164]], false), ob('steel'), 5, 3134); tube(line([34, -167], [18, -162]), ob('dark'), 8, 3135); tube(line([52, -142], [66, -146]), ob('iron'), 4, 3140); circ(67, -146, 9, ob('gold'), 3136); lit(disc(69, -148, 4), 0.6);
    circ(...B, 15, ob('gold'), 3137); paint(disc(...B, 7), ob('dark')); { const a = cr + 1.03, c = Math.cos(a) * 23.3, s = Math.sin(a) * 23.3; tube(line([B[0] - c, B[1] - s], [B[0] + c, B[1] + s]), ob('iron'), 4.5, 3138); for (const k of [1, -1]) rect(B[0] + k * c - 10, B[1] + k * s - 3, 20, 6, ob('dark'), 0, 2); } stroke(line([B[0], B[1] - 14], [A[0], A[1] - 6]), thin('iron', 0.9), 2.2, 0); stroke(line([B[0], B[1] + 14], [A[0], A[1] + 6]), thin('iron', 0.9), 2.2, 0);
  },
  fire(st) {
    const k = clamp(st), f = (i, v = 1) => 0.84 + 0.1 * Math.sin(T * 7.3 * v + i * 2.1) + 0.07 * Math.sin(T * 12.7 * v + i * 4.7), sw = (i, a) => a * (Math.sin(T * 3.1 + i * 1.7) + 0.5 * Math.sin(T * 6.7 + i));
    aura(0, -56, 210, '#ff9b40', 0.62 * k * f(9));
    for (const [x, r] of [[-60, 13], [-34, 11], [-8, 12], [20, 11], [46, 13]]) ell(x, -13, r + 3, r - 2, ob('stone', -0.25), 3141 + x);
    logAt(-66, -8, 34, -34, 10, 3144, ob('bark', -0.12)); logAt(68, -8, -36, -36, 10, 3147, ob('bark'));
    const row = (list, h, w, col, y, seed) => { if (k > 0.03) fuse(list.map(([x, q, i]) => tongue(x * (0.5 + 0.5 * k), y, h * q * k * f(i), w * (0.55 + 0.45 * k) * (0.7 + 0.3 * q), sw(i, 9 * q * k))), col, seed); };
    row([[-46, 0.5, 0], [-24, 0.78, 1], [2, 1.02, 2], [28, 0.74, 3], [48, 0.46, 4]], 118, 40, fl('#d9482a'), -16, 3150);
    row([[-32, 0.62, 5], [-10, 0.9, 6], [14, 1, 7], [34, 0.56, 8]], 86, 32, fl('#f28a2c'), -15, 3151); row([[-18, 0.72, 9], [4, 1, 10], [22, 0.62, 11]], 58, 25, fl('#ffd056'), -14, 3152); row([[-4, 0.8, 12], [10, 0.7, 13]], 32, 17, fl('#fff3bf'), -13, 3153);
    logAt(-58, -6, 58, -12, 11, 3154, ob('bark', 0.06)); for (const [x, y] of [[-30, -10], [-8, -13], [18, -13]]) paint(disc(x, y, 7, 2.6), mixHex(ob('dark'), '#ff8b3a', (0.25 + 0.75 * k) * f(x)));
    for (const [x, r] of [[-74, 14], [-48, 12], [-20, 11], [10, 12], [40, 12], [70, 14]]) { ell(x, -7, r + 3, r - 3, ob('stone', 0.05 * hash(x)), 3157 + x); lit(disc(x - 3, -11, r * 0.7, r * 0.24), 0.35); }
    if (k > 0.1) for (let i = 0; i < 8; i++) { const u = (T * (0.5 + 0.3 * hash(i)) + hash(i + 9)) % 1; if (u < (P.flatShade ? 0.75 : 1)) paint(disc(-30 + 66 * hash(i + 3) + 13 * Math.sin(T * 2 + i * 2 + u * 5), -50 - u * 130 * k, 3.2 * (1 - u * 0.7)), rgba('#ffc45e', P.flatShade ? 1 : 1 - u)); }
    else steam(0, -30, 80, 14, 0.3);
  },
  // it goes down on its fore knees first, then the hind legs fold
  camel(q) {
    const { u, on: moved, state: st } = gait(q), on = moved && st < 0.05, near = footAt(u, 161, on), away = footAt(u + 0.5, 161, on), sway = on ? Math.sin(u * 2 * TAU) : 0, bob = on ? 3.5 * (1 - Math.cos(u * 2 * TAU)) : 0;
    const s = clamp(st), df = 172 * step(0, 0.68, s), db = 172 * step(0.3, 1, s), rot = Math.atan2(df - db, 250), my = (df + db) / 2 + bob, c0 = ob('camel'), far = ob('#96683f'), F = step(0, 0.7, s), K = step(0.3, 1, s), nod = Math.sin(T * 1.1) * 0.02 + sway * 0.13;
    const hip = (x, y) => { const X = x * Math.cos(rot) - (y + 230) * Math.sin(rot), Y = x * Math.sin(rot) + (y + 230) * Math.cos(rot) - 230 + my; return [X, Y]; };
    // the knee; when it would go through the floor it lies on it, and the shank lies flat behind it
    const joint = (h, ft, L1, L2, side) => { const n = kneeOf(...h, ...ft, L1, L2, side); if (n[1] > -14) { n[1] = -14; n[0] = h[0] - side * Math.sqrt(Math.max(0, L1 * L1 - (h[1] + 14) ** 2)); ft[0] = n[0] + side * L2 * 0.98; } return n; };
    const fore = (x, col, o, seed, f) => { const h = hip(x, -214), ft = [lerp(x + 2, x - 34, F) + o + f[0], -7 - 20 * f[1]], n = joint(h, ft, lerp(100, 80, F), lerp(104, 90, F), -1); fuse([taper(...h, 25, ...n, 14), taper(...n, 14, ft[0], ft[1] - 6, 9), disc(ft[0] + 5, ft[1], 17, 8)], col, seed); pierce([[...h, 3.6]]); };
    const hind = (x, col, o, seed, f) => { const h = hip(x, -222), ft = [lerp(x - 14, x + 62, K) + o + f[0], -7 - 17 * f[1]], n = joint(h, ft, lerp(106, 66, K), lerp(106, 92, K), 1); fuse([taper(h[0] + 6, h[1], lerp(38, 34, K), ...n, 14), taper(...n, 14, ft[0], ft[1] - 6, 9), disc(ft[0] + 5, ft[1], 17, 8)], col, seed); pierce([[h[0] + 6, h[1], 3.6]]); };
    fore(96, far, on ? 8 : 22, 3161, away); hind(-142, far, on ? 8 : 26, 3162, away);
    put(0, -230 + my, rot, () => { C.translate(0, 230);
      const ts = 0.12 * Math.sin(T * 1.9) + 0.75 * K; put(-196, -272, ts, () => { tube(bend([[0, 0], [-16, 30], [-12, 76]], false), ob('camel', -0.14), 8, 3163); shape(bend([[-18, 70], [-6, 70], [-3, 94], [-12, 108], [-22, 92]]), ob('bark', -0.35), 3164); });
      const n = nod * 60, body = bend([[-206, -258], [-190, -300], [-150, -326], [-104, -344], [-62, -396], [-22, -422], [20, -396], [58, -342], [100, -318], [142, -300], [176, -302], [202, -336], [218, -398 + n * 0.5], [232, -446 + n], [252, -468 + n], [280, -458 + n], [312, -436 + n], [324, -416 + n], [316, -398 + n], [288, -396 + n], [264, -388 + n], [256, -350 + n * 0.5], [246, -284], [214, -236], [166, -206], [120, -182], [40, -184], [-60, -196], [-132, -196], [-186, -210]]);
      shape(body, c0, 3165);
      within(body, () => { dim(bend([[-230, -230], [-150, -216], [-60, -222], [40, -212], [120, -212], [180, -236], [226, -290], [244, -360], [270, -372], [262, -250], [170, -150], [-230, -160]]), 0.2); lit(bend([[-196, -296], [-104, -340], [-60, -392], [-22, -416], [16, -392], [2, -372], [-24, -392], [-52, -368], [-96, -322], [-180, -280]]), 0.3); lit(bend([[206, -340], [224, -410], [236, -446], [246, -440], [232, -396], [218, -336]]), 0.28); dim(bend([[284, -420], [320, -424], [330, -396], [280, -390]]), 0.18); });
      // the woven cloth over the hump, with tassels
      const cloth = bend([[-96, -350, 1], [-62, -398], [-22, -425], [20, -398], [56, -346, 1], [66, -252, 1], [-16, -238], [-104, -256, 1]]); shape(cloth, ob('red'), 3166);
      within(cloth, () => { paint(line([-120, -276], [80, -270], [80, -256], [-120, -262]), ob('gold')); stroke(bend([[-96, -350], [-62, -398], [-22, -425], [20, -398], [56, -346]], false), ob('gold'), 16, 0); paint(line([-120, -322], [80, -318], [80, -290], [-120, -294]), ob('teal')); diamonds(-98, -308, 62, -304, 7, 9, 10, ob('cream')); dim(line([20, -440], [90, -440], [90, -230], [34, -230]), 0.18); });
      for (let i = 0; i < 9; i++) { const x = -96 + i * 19.5; put(x, -254 + 7 * Math.sin((i + 0.5) / 9 * Math.PI) * 1.6, 0.1 * Math.sin(T * 1.9 + i * 0.6), () => { poly([[-5, 0], [5, 0], [7, 22], [-7, 22]], ob(i % 2 ? 'gold' : 'teal'), 0); }); }
      pierce([-86, -62, -38, -14, 10, 34, 56].map((x) => [x, -282, 3]));
      // the head: ear, halter, eye; it chews
      put(250, -462 + n, -0.5 + 0.12 * Math.sin(T * 2.3), () => shape(bend([[-6, 2], [-12, -16], [-4, -28], [6, -12], [6, 2]]), ob('camel', -0.12), 3167));
      stroke(bend([[288, -452 + n], [292, -424 + n], [286, -396 + n]], false), ob('red'), 5.5, 0); stroke(line([292, -426 + n], [252, -438 + n]), ob('red'), 5, 0); stroke(bend([[288, -398 + n], [262, -330 + n], [222, -280]], false), ob('red'), 3.6, 0); eye(270, -443 + n, 4); stroke(bend([[322, -410 + n], [308, -406 + n + Math.sin(T * 5) * 1.6], [294, -408 + n]], false), ob('bark', -0.45), 2.6, 0);
    });
    hind(-164, c0, 0, 3168, near); fore(116, c0, 0, 3169, near);
  },
  sheep(q) {
    const { u, on } = gait(q), bob = on ? 1.6 * (1 - Math.cos(u * 2 * TAU)) : 0, ph = (p) => footAt(p, 51, on), face = '#5b463c', leg = (x, c, o, [f, l]) => fuse([taper(x, -36, 7.5, x + o + f, -8 - 9 * l, 5), box(x + o + f - 6, -9 - 9 * l, 13, 9, 3)], c, 3171);
    leg(-34, ob(face, -0.3), 3, ph(u)); leg(32, ob(face, -0.3), 3, ph(u + 0.5)); const b = 1 + 0.012 * Math.sin(T * 1.9);
    put(-62, -72, 0.12 * Math.sin(T * 3.1), () => shape(scallops(-4, 6, 9, 13, 6, 1.35), ob('cream', -0.12), 3172));
    leg(-18, ob(face), 0, ph(u + 0.5)); leg(20, ob(face), 0, ph(u)); C.save(); C.translate(0, bob);
    put(0, -40, 0, () => { C.translate(0, 40); const f = scallops(-6, -66, 56, 32, 13, 1.3, 0.2); shape(f, ob('cream'), 3173); within(f, () => { dim(() => { C.rect(-90, -110, 180, 100); C.ellipse(-14, -78, 58, 34, 0, 0, TAU, true); }, 0.13); }); for (const [x, y, a] of [[-38, -78, 0.4], [-14, -86, 0.1], [14, -78, 0.6], [-26, -58, 0.2], [4, -60, 0.5], [30, -64, 0.1], [-46, -60, 0.6]]) stroke(() => C.arc(x, y, 7, a, a + 3.6), P.line ? rgba(P.line, 0.6) : ob('straw', 0.12), 2.8, 0); }, 1, b);
    put(50, -82, 0.05 * Math.sin(T * 1.3) + (on ? 0.07 * Math.sin(u * 2 * TAU) : 0), () => {
      const h = bend([[-10, -8], [2, -20], [18, -14], [28, 6], [27, 17], [16, 19], [0, 12], [-10, 4]]); shape(h, ob(face), 3174); within(h, () => lit(bend([[0, -18], [16, -12], [26, 6], [20, 4], [8, -8]]), 0.2));
      put(-4, -8, 0.5 + 0.16 * Math.max(0, Math.sin(T * 2.7)), () => ell(-9, 2, 11, 5, ob(face, -0.15), 3175)); shape(scallops(0, -16, 12, 9, 7, 1.4), ob('cream', 0.15), 3176); eye(13, -3, 2.6); if (!P.line) lit(disc(12.4, -3.8, 0.9), 0.9); paint(disc(26, 10, 2.4, 1.8), ob('dark'));
    });
    pierce([[-30, -66, 2.4], [-8, -72, 2.4], [16, -66, 2.4]]); C.restore();
  },
  cow(q) {
    const { u, on } = gait(q), ph = (p) => footAt(p, 102, on), br = '#8c4f30', leg = (x, y, c, w, seed, o, [f, l]) => { const k = x + o + f * 0.5 + 9 * l, a = x + o + f, d = -15 * l; fuse([taper(x, y, w, k, -58 + d * 0.4, 9), taper(k, -58 + d * 0.4, 9, a - 1, -12 + d, 7.5), box(a - 11, -14 + d, 21, 14, 4)], c, seed); paint(box(a - 11, -13 + d, 21, 13, 4), ob('dark')); };
    leg(-128, -110, ob('cream', -0.24), 22, 3181, 14, ph(u)); leg(74, -110, ob('cream', -0.24), 17, 3182, 10, ph(u + 0.5));
    put(-166, -196, 0.1 * Math.sin(T * 1.7), () => { tube(bend([[0, 0], [-16, 34], [-12, 96]], false), ob('cream', -0.12), 7, 3183); shape(bend([[-18, 88], [-6, 88], [-2, 116], [-12, 134], [-22, 114]]), ob('dark', 0.1), 3184); });
    const n = 2.5 * Math.sin(T * 1.2) + (on ? 6 * Math.sin(u * 2 * TAU) : 0), body = bend([[-170, -188], [-140, -208], [-60, -204], [30, -206], [78, -216], [112, -212 + n], [122, -188 + n], [118, -150], [100, -112], [64, -92], [-20, -86], [-96, -92], [-150, -108], [-172, -146]]);
    shape(body, ob('cream'), 3185);
    within(body, () => { paint(bend([[-190, -220], [-120, -222], [-104, -180], [-128, -150], [-176, -142]]), ob(br)); paint(bend([[-60, -216], [10, -218], [26, -186], [2, -150], [-44, -152], [-70, -184]]), ob(br)); paint(bend([[70, -224], [140, -226], [140, -130], [104, -138], [84, -170]]), ob(br)); paint(bend([[-90, -100], [-50, -116], [-20, -84], [-90, -78]]), ob(br)); stroke(bend([[76, -226], [84, -178], [106, -128]], false), ob('teal'), 10, 0); stroke(bend([[76, -226], [84, -178], [106, -128]], false), ob('gold'), 2.4, 0); dim(bend([[-200, -122], [-96, -118], [-20, -112], [70, -118], [130, -160], [140, -70], [-200, -70]]), 0.2); lit(bend([[-160, -200], [-60, -200], [30, -202], [80, -212], [80, -204], [30, -194], [-60, -190], [-150, -192]]), 0.4); });
    leg(-148, -118, ob('cream'), 26, 3186, 0, ph(u + 0.5)); leg(92, -116, ob('cream'), 19, 3187, 0, ph(u));
    put(126, -196 + n, 0.04 * Math.sin(T * 1.2), () => {
      shape(bend([[12, -20], [22, -36], [42, -48, 1], [38, -32], [26, -20]]), ob('straw', 0.3), 3188); shape(bend([[-8, -18], [-6, -38], [12, -58, 1], [10, -38], [8, -22]]), ob('straw', 0.6), 3189);
      const h = bend([[-16, -14], [2, -28], [26, -22], [44, 4], [66, 30], [64, 50], [44, 54], [20, 38], [-4, 24]]); shape(h, ob(br), 3190); within(h, () => { paint(bend([[12, -30], [30, -26], [54, 10], [70, 30], [44, 30], [22, 0]]), ob('cream')); dim(bend([[-20, 6], [10, 24], [40, 46], [30, 64], [-20, 40]]), 0.2); }); shape(bend([[50, 28], [68, 28], [70, 46], [52, 56], [42, 44]]), ob('#d9a18a'), 3191); paint(disc(63, 38, 3, 2.2), ob('dark')); eye(22, -4, 3.6);
      put(-8, -12, 0.35 + 0.22 * Math.max(0, Math.sin(T * 2.1)), () => shape(bend([[2, -6], [-20, -12], [-34, 0], [-18, 9], [2, 7]]), ob(br, -0.12), 3192));
    });
    put(103, -130, 0.14 * Math.sin(T * 2.4), () => { poly([[-9, 0], [9, 0], [13, 22], [-13, 22]], ob('gold'), 3193); circ(0, 24, 4, ob('iron'), 0); }); pierce([[-28, -180, 3.4], [-8, -168, 3.4], [-142, -186, 3.4], [-124, -174, 3.4]]);
  },
  cat(q) {
    const { u, on } = gait(q), c0 = ob('#d28a45'), dk = ob('#a55f2b');
    const head = (x, y) => put(x, y, 0.06 * Math.sin(T * 1.1), () => {
      poly([[-15, -8], [-17, -29], [-1, -16]], c0, 3207); poly([[17, -8], [20, -28], [4, -16]], c0, 3208); poly([[-12, -13], [-13, -23], [-5, -16]], ob('#e8b39a'), 0); poly([[14, -13], [16, -22], [8, -16]], ob('#e8b39a'), 0); ell(1, -2, 20, 17, c0, 3209);
      within(disc(1, -2, 20, 17), () => { paint(disc(6, 11, 12, 9), ob('cream')); for (const x of [-4, 2, 8]) stroke(line([x, -20], [x + 0.6, -11]), dk, 3, 0); }); eye(-4, -2, 2.5); eye(10, -2, 2.5); poly([[1.5, 4], [6.5, 4], [4, 7]], ob('#c9705f'), 0); for (const s of [-1, 1]) for (const y of [5, 9]) stroke(line([4 + s * 9, y], [4 + s * 25, y - 3 + (y - 5) * 1.4]), P.line ? rgba(P.line, 0.55) : rgba('#ffffff', 0.7), 1.3, 0);
    });
    if (on) {
      const ph = (p) => footAt(p, 43, on), bob = 1.2 * (1 - Math.cos(u * 2 * TAU)), leg = (x, y, c, w, seed, [f, l]) => { const k = x + f * 0.45 + 4 * l, a = x + f, d = -6 * l; fuse([taper(x, y, w, k, -17 + d * 0.5, 4.6), taper(k, -17 + d * 0.5, 4.6, a, -5 + d, 4), disc(a + 3, -3.6 + d, 7, 3.6)], c, seed); };
      leg(-30, -34, ob('#d28a45', -0.24), 8, 3211, ph(u)); leg(20, -34, ob('#d28a45', -0.24), 6.5, 3212, ph(u + 0.5));
      C.save(); C.translate(0, bob); const w = Math.sin(T * 2.4), tail = [[-38, -44], [-54, -54], [-58 + 2 * w, -76], [-50 + 5 * w, -96]]; tube(bend(tail, false), c0, 8.5, 3213); tube(line([-54 + 3.5 * w, -86], tail[3]), ob('cream'), 8.5, 0);
      const b = bend([[-46, -38], [-38, -52], [-14, -53], [12, -56], [30, -54], [36, -40], [28, -27], [6, -25], [-20, -25], [-40, -26]]); shape(b, c0, 3214); within(b, () => { dim(box(-60, -32, 110, 12), 0.18); paint(bend([[26, -58], [44, -50], [36, -26], [24, -30]]), ob('cream')); for (const x of [-32, -20, -8, 4]) stroke(bend([[x, -58], [x + 4, -48], [x + 2, -40]], false), dk, 4, 0); }); C.restore();
      leg(-36, -36, c0, 9, 3215, ph(u + 0.5)); leg(26, -34, c0, 7, 3216, ph(u)); head(40, -64 + bob); return;
    }
    tube(bend([[-20, -8], [-46, -8], [-58, -26], [-50 + 5 * Math.sin(T * 1.8), -48], [-60 + 9 * Math.sin(T * 1.8 + 0.6), -62]], false), c0, 10, 3201); tube(line([-57 + 7.5 * Math.sin(T * 1.8 + 0.4), -56], [-60 + 9 * Math.sin(T * 1.8 + 0.6), -62]), ob('cream'), 10, 0);
    const b = bend([[-30, -4], [-34, -22], [-22, -44], [-4, -60], [14, -58], [22, -40], [24, -18], [28, -2], [16, 0], [-22, 0]]); shape(b, c0, 3202); within(b, () => { paint(bend([[14, -60], [30, -50], [28, -16], [16, -20], [10, -40]]), ob('cream')); for (const [x, y] of [[-34, -26], [-28, -38], [-18, -50]]) stroke(bend([[x - 4, y], [x + 8, y + 3], [x + 16, y + 10]], false), dk, 4.5, 0); dim(box(-40, -10, 80, 12), 0.16); });
    tube(line([15, -26], [16, -5]), c0, 9, 3203); ell(19, -4, 9, 4.5, ob('cream'), 3204); shape(bend([[-28, 0], [-24, -18], [-8, -20], [2, -6], [4, 0]]), c0, 3205); ell(4, -3.6, 9, 4, ob('cream'), 3206);
    head(8, -64);
  },
  puppies(st) {
    const br = 1 + 0.045 * Math.sin(T * 1.5), b2 = 1 + 0.045 * Math.sin(T * 1.5 + 1.8);
    ell(0, -52, 74, 15, ob('bark', -0.4), 3211); shape(bend([[-70, -50], [-56, -74], [-10, -68], [34, -76], [66, -62], [72, -48], [0, -36]]), ob('cream'), 3212);
    const pup = (x, y, col, ear, s, dir, seed, head) => put(x, y, 0, () => {
      if (!head) { put(0, 14, 0, () => shape(bend([[-56, 14], [-54, -14], [-30, -36], [2, -32], [18, -4], [16, 14]]), col, seed), 1, s); put(-50, 0, 0, () => tube(bend([[0, 0], [-10, -8], [-8, -18 + 1.4 * Math.sin(T * 3)]], false), col, 7, seed + 1)); return; }
      const h = bend([[-16, -14], [2, -21], [20, -14], [36, 0], [37, 10], [22, 15], [0, 15], [-15, 7]]); shape(h, col, seed + 2); within(h, () => { paint(bend([[14, 2], [30, -6], [42, 4], [40, 16], [18, 16]]), ob('white')); }); paint(disc(35, 1, 4.2, 3.4), ob('dark')); stroke(() => C.arc(15, -3, 3.4, 0.5, 2.6), ob('dark'), 2.2, 0);
      shape(bend([[-10, -14], [4, -14], [6, 4], [-2, 19], [-13, 10], [-15, -4]]), ear, seed + 3);
    }, dir, 1);
    const two = (h) => { pup(-24, -62 + (h ? 1.2 * Math.sin(T * 1.5) : 0), ob('#a9693c'), ob('#7c4727'), br, 1, 3213, h); pup(34, -58 + (h ? 1.2 * Math.sin(T * 1.5 + 1.8) : 0), ob('#e4c795'), ob('#b98d55'), b2, 1, 3218, h); }; two(false);
    const bk = bend([[-78, -46, 1], [78, -46, 1], [72, -14], [58, 0, 1], [-58, 0, 1], [-72, -14]]); shape(bk, ob('straw'), 3223); within(bk, () => weave(-80, -46, 160, 46, 4, 21)); tube(line([-78, -46], [78, -46]), ob('straw', 0.18), 11, 3224); for (let i = 0; i < 15; i++) stroke(line([-74 + i * 10.6, -42], [-68 + i * 10.6, -50]), thin('bark', 0.8), 2.2, 0); two(true);
  },
  // a wrapped child: white cloth and a plain round head, no features
  baby(st) {
    const b = 1 + 0.018 * Math.sin(T * 1.8), hx = 37, hy = -29; put(0, 0, 0, () => {
      circ(hx, hy, 21, ob('skin', 0.14), 3231); within(disc(hx, hy, 21), () => dim(disc(hx - 4, hy + 20, 27, 9), 0.13));
      const cap = () => { C.arc(hx, hy, 23, -1.75, 1.0); C.quadraticCurveTo(hx + 17, hy - 2, hx - 4.1, hy - 22.6); C.closePath(); }; circ(hx + 23, hy - 10, 6, ob('blue', 0.45), 3232); shape(cap, ob('white', 0.1), 3233); within(cap, () => { stroke(bend([[hx - 6, hy - 25], [hx + 11, hy - 2], [hx + 13, hy + 22]], false), ob('blue', 0.45), 8, 0); dim(disc(hx + 14, hy + 22, 20, 12), 0.12); }); if (P.line) stroke(cap, P.line, P.lw * 0.8, 0);
      const w = bend([[-62, -14], [-54, -26], [-24, -38], [4, -47], [19, -48, 1], [14, -32], [18, -15], [33, -6], [24, 0], [-22, 0], [-52, -2]]); shape(w, ob('white'), 3234);
      within(w, () => { dim(bend([[-66, -7], [-20, -13], [16, -12], [44, -14], [44, 6], [-66, 6]]), 0.13); });
      const f = P.line ? rgba(P.line, 0.6) : ob('steel', 0.05); stroke(bend([[12, -44], [3, -26], [16, -5]], false), f, 2.8, 0); stroke(bend([[4, -20], [-14, -24], [-50, -19]], false), f, 2.4, 0); stroke(bend([[6, -36], [-14, -34], [-40, -26]], false), f, 2, 0); stroke(bend([[8, -10], [-14, -13], [-50, -9]], false), f, 2.2, 0);
      stroke(bend([[-31, -36], [-26, -19], [-33, -1]], false), ob('blue', 0.45), 5.5, 0);
    }, 1, b);
  },
  cradle(st) {
    put(0, -150, 0.15 * clamp(st) * Math.sin(T * 2.3), () => { C.translate(0, 150); const w = ob('bark', 0.12);
      shape(bend([[-74, -84], [-66, -112], [-38, -118], [-12, -106], [20, -102], [60, -104], [74, -88]]), ob('white'), 3241); shape(bend([[-30, -84], [-22, -108], [24, -112], [62, -108], [76, -84]]), ob('teal', 0.12), 3242);
      for (const s of [-1, 1]) tube(line([s * 48, -32], [s * 54, -16]), ob('bark', -0.25), 9, 3243);
      const p = () => { C.moveTo(-92, -128); C.quadraticCurveTo(-70, -136, -64, -112); C.quadraticCurveTo(-30, -90, 66, -96); C.quadraticCurveTo(70, -112, 88, -110); C.lineTo(68, -30); C.lineTo(-70, -30); C.closePath(); }; shape(p, w, 3244);
      within(p, () => { dim(box(-100, -50, 200, 24), 0.22); lit(line([-92, -128], [-84, -130], [-64, -34], [-72, -34]), 0.3); });
      const hole = P.grain ? '#fff1d2' : ob('bark', -0.45); for (let i = 0; i < 5; i++) { const x = -44 + i * 22; paint(() => { C.moveTo(x, -80); C.quadraticCurveTo(x + 9, -62, x, -46); C.quadraticCurveTo(x - 9, -62, x, -80); }, hole); }
      stroke(line([-68, -40], [66, -40]), ob('gold'), 4, 0); shape(() => { for (let i = 0; i <= 5; i++) { const x = -24 + i * 16; i ? C.quadraticCurveTo(x - 8, -66, x, -88) : C.moveTo(x, -88); } C.lineTo(56, -99); C.lineTo(-24, -98); C.closePath(); }, ob('teal'), 3245);
      tube(() => C.arc(0, -154, 150, Math.PI / 2 - 0.56, Math.PI / 2 + 0.56), ob('bark', -0.12), 11, 3246); for (const [x, y] of [[-86, -134], [84, -116]]) circ(x, y, 7, ob('gold'), 3247);
    });
  },
  wheelchair(q) {
    const { u } = gait(q), W0 = [-14, -53], R = 53; stroke(disc(W0[0] + 10, W0[1] - 2, R - 4), ob('iron', -0.25), 6, 0);
    tube(bend([[-74, -162], [-54, -160], [-48, -140], [-46, -54]], false), ob('steel'), 7, 3251); tube(line([-74, -162], [-60, -162]), ob('dark'), 10, 3252); tube(line([-46, -54], [50, -54]), ob('steel'), 7, 3253); tube(bend([[-46, -96], [28, -96], [44, -88], [46, -56]], false), ob('steel'), 6, 3254); tube(bend([[46, -56], [58, -36], [70, -14], [92, -12]], false), ob('steel'), 6, 3255); tube(line([-46, -34], [54, -38]), ob('steel', -0.2), 5, 3256);
    shape(bend([[-52, -152], [-42, -154], [-34, -112], [-32, -64], [-46, -60]]), ob('teal'), 3257); rect(-44, -68, 98, 14, ob('teal', 0.08), 3258, 6); rect(-40, -105, 66, 11, ob('dark', 0.05), 3259, 5); rect(64, -16, 40, 8, ob('iron'), 3260, 3);
    circ(62, -16, 16, ob('dark'), 3261); circ(62, -16, 8, ob('steel'), 3262); paint(disc(62 + Math.cos(u * 3 * TAU) * 4.4, -16 + Math.sin(u * 3 * TAU) * 4.4, 1.9), ob('iron')); tube(line([56, -46], [62, -18]), ob('steel'), 5, 3263);
    stroke(disc(...W0, R - 4), P.line || ob('dark'), 8, 3264); stroke(disc(...W0, R - 11), ob('steel', 0.25), 3, 0); for (let j = 0; j < 14; j++) { const a = Math.floor(j / 2) / 7 * TAU + u * TAU + 0.2, b = a + (j % 2 ? 0.17 : -0.17), h = a + (j % 2 ? -0.7 : 0.7); stroke(line([W0[0] + Math.cos(h) * 7, W0[1] + Math.sin(h) * 7], [W0[0] + Math.cos(b) * 41, W0[1] + Math.sin(b) * 41]), P.line ? rgba(P.line, 0.6) : ob('steel'), 2, 0); } put(...W0, u * TAU + 0.65, () => rect(24, -3.2, 12, 6.4, ob('gold'), 0, 3)); circ(...W0, 9, ob('steel'), 3265); paint(disc(...W0, 3.6), ob('iron')); pierce([[-22, -61, 2.6], [0, -61, 2.6], [22, -61, 2.6]]);
  },
  crutches(st, inHand) {
    const one = (seed, d = 0) => { for (const s of [-1, 1]) tube(bend([[s * 15, -206], [s * 14, -140], [s * 5, -96], [s * 4, -72]], false), ob('straw', (s < 0 ? 0.1 : -0.12) - d), 7, seed + s); tube(line([0, -84], [0, -10]), ob('straw', -d), 9, seed + 2); lit(line([-3, -84], [-0.5, -84], [-0.5, -14], [-3, -14]), 0.4); shape(bend([[-24, -206, 1], [-22, -218], [0, -214], [22, -218], [24, -206, 1], [0, -200]]), ob('red', -d), seed + 3); tube(line([-14, -132], [14, -132]), ob('dark'), 9, seed + 4); rect(-7, -13, 14, 13, ob('dark'), seed + 5, 4); for (const y of [-160, -104]) for (const s of [-1, 1]) paint(disc(s * (y < -140 ? 14.4 : 7), y, 2), ob('iron')); };
    if (inHand) { put(5, -7, 0.035, () => one(3271, 0.4)); put(-2, 0, 0, () => one(3278)); return; }
    put(42, 0, -0.15, () => one(3271)); put(-4, 0, -0.1, () => one(3278));
  },
  medicine(st) {
    rect(0, -50, 62, 50, ob('white'), 3291, 2); poly([[0, -50], [10, -58], [70, -58], [62, -50]], ob('white', -0.08), 3292); poly([[62, -50], [70, -58], [70, -8], [62, 0]], ob('steel', 0.1), 3293); paint(box(0, -40, 62, 9), ob('teal')); paint(box(0, -28, 62, 4), ob('gold')); circ(47, -13, 7, ob('teal'), 0); lit(disc(45, -15, 2.6), 0.5);
    const b = bend([[-60, 0, 1], [-64, -8], [-64, -50], [-54, -62], [-52, -70, 1], [-26, -70, 1], [-24, -62], [-14, -50], [-14, -8], [-18, 0, 1]]); shape(b, ob('#b5642a'), 3294); within(b, () => { dim(box(-28, -72, 20, 74), 0.24); lit(box(-59, -56, 5, 48, 2), 0.45); }); rect(-64, -46, 50, 32, ob('cream'), 3295, 2); paint(box(-64, -40, 50, 6), ob('red')); rect(-55, -84, 32, 15, ob('white'), 3296, 3); for (let i = 0; i < 5; i++) stroke(line([-50 + i * 6, -81], [-50 + i * 6, -72]), thin('steel', 0.9), 1.8, 0);
    put(4, -2, -0.06, () => { poly([[-18, -14], [42, -14], [52, 2], [-10, 2]], ob('steel', 0.25), 3297); for (let i = 0; i < 8; i++) { const r = i > 3; paint(disc(-6 + (i % 4) * 13 + (r ? 5 : 0), r ? -2.4 : -9.4, 4.6, 2.7), ob(i === 5 ? 'steel' : 'red', i === 5 ? -0.2 : 0.12)); } });
  },
  honey(st) {
    const j = bend([[-20, 0, 1], [-27, -8], [-29, -26], [-22, -42], [-20, -50, 1], [20, -50, 1], [22, -42], [29, -26], [27, -8], [20, 0, 1]]); tube(line([2, -34], [27, -88]), ob('bark', 0.15), 5.5, 3301); circ(28, -90, 4.5, ob('bark'), 3302);
    shape(j, ob('#e29a2b'), 3303); within(j, () => { dim(bend([[8, -52], [32, -52], [36, 4], [2, 4], [18, -14], [18, -34]]), 0.2); lit(box(-21, -38, 5, 26, 2.5), 0.6); for (const [x, y] of [[-6, -26], [7, -26], [0.5, -14.5]]) { const h = () => { for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + Math.PI / 6; i ? C.lineTo(x + Math.cos(a) * 6.4, y + Math.sin(a) * 6.4) : C.moveTo(x + Math.cos(a) * 6.4, y + Math.sin(a) * 6.4); } C.closePath(); }; paint(h, P.grain ? '#fff1d2' : ob('#ffd070')); stroke(h, ob('#a8621a'), 1.8, 0); } });
    ell(0, -50, 21, 5, ob('#f0b34a'), 3304); put(4, -42, 0.45, () => { for (let i = 0; i < 3; i++) ell(0, -6 - i * 6, 9 - i, 3.6, ob('bark', 0.28), 3305 + i); });
    shape(() => { C.moveTo(-18, -51); C.quadraticCurveTo(-4, -46, 4, -47); C.lineTo(3, -40); C.quadraticCurveTo(0, -32, -3, -40); C.quadraticCurveTo(-5, -44, -8, -41); C.lineTo(-9, -30 + 1.5 * Math.sin(T * 1.2)); C.quadraticCurveTo(-13, -23 + 1.5 * Math.sin(T * 1.2), -16, -31); C.closePath(); }, ob('#f3b23c'), 3308);
  },
  tray(st) {
    ell(0, -9, 60, 8, ob('bark', -0.3), 3311); ell(0, -16, 86, 15, ob('gold', -0.1), 3312); ell(0, -19, 79, 12, ob('gold', 0.28), 3313);
    const r = bend([[-68, -20], [-52, -36], [-26, -50], [2, -57], [30, -50], [54, -36], [68, -20], [30, -13], [-30, -13]]); shape(r, ob('#f3d58c'), 3314); within(r, () => { dim(bend([[16, -60], [70, -40], [74, -10], [-60, -8], [20, -20]]), 0.12); for (let i = 0; i < 46; i++) { const x = -64 + 128 * hash(i + 5), y = -54 + 40 * hash(i + 77), a = hash(i + 200) * 3; stroke(line([x, y], [x + Math.cos(a) * 5, y + Math.sin(a) * 3]), ob(['#fff3cf', '#e79a3a', '#fbe6ad'][i % 3]), 2.2, 0); } });
    for (const [x, y, s, a, i] of [[-30, -44, 0.95, -0.3, 0], [28, -43, 0.9, 0.35, 1], [-2, -56, 1.1, 0.05, 2], [2, -32, 0.85, 0.1, 3]]) put(x, y, a, () => { const m = bend([[-19, 2], [-12, -11], [5, -13], [19, -5], [18, 6], [2, 10], [-12, 9]]); shape(m, ob('#8e4526'), 3315 + i); within(m, () => { lit(bend([[-12, -6], [2, -11], [10, -7], [-2, -3]]), 0.35); dim(bend([[-20, 4], [20, 2], [20, 14], [-20, 14]]), 0.25); }); if (i !== 3) tube(line([18, 0], [28, 3]), ob('cream'), 5.5, 3319); }, s);
    for (const [x, y] of [[-48, -30], [-14, -40], [16, -28], [46, -30], [-24, -22], [36, -20]]) put(x, y, x * 0.05, () => { ell(0, 0, 6, 2.8, ob('leaf'), 0); ell(5, -3, 5, 2.4, ob('leaf', 0.2), 0, -0.6); }); steam(0, -62, 84, 24, 0.55);
    pierce([-66, -44, -22, 0, 22, 44, 66].map((x) => [x, -7.5 + (x / 66) ** 2 * -4, 2.2]));
  },
  bread(st) {
    [[1, -5, 30], [-2, -12, 29], [2, -19, 30], [-1, -26, 29]].forEach(([x, y, r], i) => { shape(() => { C.ellipse(x, y, r, 6.4, 0, 0, Math.PI); C.ellipse(x, y - 3.6, r, 6.4, 0, Math.PI, TAU); C.closePath(); }, ob('#d9a35c', -0.08 + i * 0.03), 3321 + i); if (i === 3) { const t = disc(x, y - 3.6, r - 2, 5.4); paint(t, ob('#edc484')); within(t, () => { for (const [a, b, q] of [[-15, -28, 5], [4, -31, 4.4], [14, -27, 5], [-3, -26, 3.6], [-22, -30, 3]]) paint(disc(a, b, q, q * 0.42), ob('#a8642e')); }); } });
    for (const [x, y] of [[-18, -8], [10, -15], [-8, -22], [18, -4]]) paint(disc(x, y, 4, 1.7), ob('#a8642e'));
  },
  dates(st) {
    for (const [x, y, a] of [[-24, -36, 0.4], [22, -36, -0.4], [-9, -39, -0.3], [9, -39, 0.4], [-17, -46, -0.5], [15, -47, 0.3], [-1, -49, 0.1], [6, -56, -0.4], [-8, -55, 0.5]]) { ell(x, y, 12, 6.6, ob(x % 2 ? '#6a3216' : '#7f3f1b'), 3331 + x, a); lit(disc(x - 2, y - 2.6, 6, 1.6, a), 0.4); }
    const b = bend([[-39, -34, 1], [39, -34, 1], [32, -14], [15, -5, 1], [17, 0, 1], [-17, 0, 1], [-15, -5, 1], [-32, -14]]); shape(b, ob('teal'), 3341); within(b, () => { paint(box(-42, -30, 84, 4), ob('cream')); diamonds(-36, -19, 36, -19, 7, 4.6, 5, ob('cream')); dim(bend([[10, -36], [44, -36], [40, 2], [4, 2], [22, -14]]), 0.2); }); ell(0, -34, 39, 5, ob('teal', 0.2), 3342); for (const [x, a] of [[-22, 0.3], [-2, -0.2], [19, 0.2]]) { ell(x, -37, 12.5, 6.4, ob('#8a4620'), 3343 + x, a); lit(disc(x - 2, -39.4, 6, 1.6, a), 0.45); }
  },
  basket(st) {
    const k = clamp(st); tube(() => { C.moveTo(-48, -52); C.bezierCurveTo(-48, -132, 48, -132, 48, -52); }, ob('straw', -0.2), 8, 3351); ell(0, -52, 52, 9, ob('bark', -0.45), 3352);
    if (k > 0.02) within(box(-52, -160, 104, 110), () => { C.translate(0, 34 * (1 - k)); [[-30, -56, 15, 'red', 0.05], [2, -54, 16, 'gold', 0.12], [32, -56, 14, 'leaf', 0.18], [-14, -70, 15, 'leaf', 0.05], [17, -72, 15.5, 'red', 0.12]].forEach(([x, y, r, c, l], i) => { circ(x, y, r, ob(c, l), 3353 + i); within(disc(x, y, r), () => { dim(disc(x + r * 0.7, y + r * 0.7, r), 0.18); lit(disc(x - r * 0.35, y - r * 0.4, r * 0.3), 0.55); }); stroke(line([x, y - r + 2], [x + 3, y - r - 5]), ob('bark', -0.3), 2.8, 0); if (i % 2 === 0) ell(x + 8, y - r - 3, 6, 2.6, ob('leaf'), 0, -0.3); }); for (let i = 0; i < 9; i++) circ(31 + (i % 3) * 7 + (i > 5 ? -3 : 0), -70 + Math.floor(i / 3) * 7, 5.2, ob('#6b4a8c', 0.1 * (i % 2)), 3360 + i); });
    const b = bend([[-53, -52, 1], [53, -52, 1], [47, -20], [38, 0, 1], [-38, 0, 1], [-47, -20]]); shape(b, ob('straw'), 3370); within(b, () => { weave(-54, -52, 108, 52, 5, 17); dim(bend([[20, -56], [60, -56], [50, 4], [10, 4], [30, -20]]), 0.18); }); tube(line([-52, -52], [52, -52]), ob('straw', 0.18), 9, 3371); for (let i = 0; i < 12; i++) stroke(line([-49 + i * 9, -49], [-44 + i * 9, -55]), thin('bark', 0.8), 2, 0);
  },
  envelope(st) {
    const k = clamp(st), f = step(0, 0.5, k), up = 46 * step(0.42, 1, k), ap = lerp(-30, -110, f), pap = ob('#ead9b2');
    rect(-54, -70, 108, 70, ob('#ead9b2', -0.22), 3381, 2); const flap = () => { C.moveTo(-54, -70); C.lineTo(0, ap); C.lineTo(54, -70); C.closePath(); }; if (f > 0.5) shape(flap, ob('#ead9b2', -0.1), 3382);
    if (up > 0.5) { rect(-45, -66 - up, 90, 66, ob('white'), 3383, 2); for (let i = 0; i < 4; i++) stroke(scribble(-35, -56 - up + i * 11, i === 3 ? 38 : 70, i), thin('blue', 0.7), 2.6, 0); }
    poly([[-54, -70], [-2, -32], [-54, 0]], pap, 3384); poly([[54, -70], [2, -32], [54, 0]], ob('#ead9b2', -0.06), 3385); poly([[-54, 0], [0, -40], [54, 0]], ob('#ead9b2', 0.22), 3386);
    if (f <= 0.5) { shape(flap, ob('#ead9b2', 0.3 - 0.3 * f), 3387); circ(0, lerp(-34, -52, f), 9.5, ob('red'), 3388); stroke(disc(0, lerp(-34, -52, f), 5.4), ob('red', 0.3), 2, 0); }
  },
  photo(st) {
    put(0, 0, -0.05, () => { rect(-50, -80, 100, 80, ob('#f5ecd6'), 3391, 2); const v = box(-42, -72, 84, 62); shape(v, ob('#d9b98a'), 3392); within(v, () => { paint(box(-42, -72, 84, 40), ob('#ead2a4')); circ(-24, -58, 6, ob('#f8ebc8'), 0); paint(bend([[-60, -30], [-20, -42], [20, -34], [60, -40], [60, 0], [-60, 0]]), ob('#a98152')); paint(bend([[-60, -20], [0, -28], [60, -22], [60, 0], [-60, 0]]), ob('#8a653e'));
      rect(-20, -44, 38, 26, ob('#efdcb4'), 3393); poly([[-26, -43], [-1, -61], [24, -43]], ob('#8d4c31'), 3394); paint(box(-4, -33, 9, 15), ob('#6c452c')); paint(box(-15, -36, 7, 7), ob('#6c452c')); paint(box(9, -36, 6, 7), ob('#6c452c')); tube(line([32, -20], [32, -42]), ob('#6c452c'), 4, 3395); shape(scallops(32, -48, 9, 11, 7, 1.3), ob('#7a7440'), 3396); });
      poly([[34, -80], [50, -80], [50, -64]], ob('#d8c59c'), 3397); });
  },
  scroll(st) {
    const o = step(0, 1, st), L = 132 * o, pap = ob('#ecd9aa'), roll = (y, r, seed) => { for (const s of [-1, 1]) { tube(line([s * 52, y], [s * 63, y]), ob('bark'), 8, seed); circ(s * 66, y, 6, ob('gold'), seed + 1); } const b = box(-54, y - r, 108, r * 2, r * 0.6); shape(b, ob('#ecd9aa', -0.05), seed + 2); within(b, () => { dim(box(-60, y + r * 0.1, 120, r), 0.22); lit(box(-60, y - r * 0.75, 120, r * 0.4), 0.5); }); for (const s of [-1, 1]) stroke(() => C.ellipse(s * 50, y, 2.6, r * 0.6, 0, 0, TAU), thin('bark', 0.7), 1.8, 0); };
    if (o > 0.02) { const w = 1.6 * Math.sin(T * 1.4), sh = bend([[-48, -10, 1], [-47 + w, -10 - L * 0.35], [-49 - w, -10 - L * 0.7], [-48, -12 - L, 1], [48, -12 - L, 1], [49 - w, -10 - L * 0.7], [47 + w, -10 - L * 0.35], [48, -10, 1]]); shape(sh, pap, 3401); within(sh, () => { dim(box(-50, -12 - L, 100, 14), 0.16); dim(box(-50, -26, 100, 16), 0.12); for (let i = 0; i < 9; i++) stroke(scribble(-35, -L + 12 + i * 12.5, i % 4 === 3 ? 44 : 70, i + 4), thin('bark', 0.75), 2.8, 0); stroke(line([-42, -L - 12], [-42, 0]), ob('red', 0.1), 2, 0); stroke(line([42, -L - 12], [42, 0]), ob('red', 0.1), 2, 0); }); }
    roll(-13, 12 - 3 * o, 3402); if (o > 0.02) roll(-13 - L, 12 - 3 * o, 3406); const rb = 1 - step(0, 0.12, st); if (rb > 0.02) { C.globalAlpha *= rb; paint(box(-7, -26, 14, 26, 3), ob('red')); if (P.line) stroke(box(-7, -26, 14, 26, 3), P.line, 2, 0); for (const s of [-1, 1]) shape(bend([[0, -26], [s * 14, -36], [s * 20, -26], [s * 10, -22]]), ob('red', 0.12), 3410); }
  },
  flowers(st) {
    const sway = 0.03 * Math.sin(T * 1.4); put(0, 0, sway, () => {
      const F = [[-34, -92, 0], [34, -94, 1], [0, -84, 2], [-19, -113, 3], [19, -115, 0], [0, -101, 4], [0, -128, 1]]; for (const [x, y] of F) stroke(bend([[0, -40], [x * 0.6, (y - 40) / 2], [x, y]], false), P.line || ob('leaf', -0.2), 4, 0);
      for (const [x, y, a] of [[-46, -76, 2.6], [46, -76, 0.5], [-42, -112, 3.8], [42, -114, -0.7], [-8, -140, -1.8], [14, -142, -1.2]]) put(x, y, a, () => { const l = bend([[-14, 0, 1], [0, -8], [20, 0, 1], [0, 8]]); shape(l, ob('leaf', a > 2 ? 0 : 0.12), 3421 + x); stroke(line([-12, 0], [16, 0]), thin('leaf', 0.4), 1.8, 0); });
      const cone = line([-41, -78], [-22, -86], [0, -74], [22, -86], [41, -78], [9, 0], [-9, 0], [-41, -78]);
      for (const [x, y, c] of F) put(x, y, x * 0.01, () => { const col = ob(['red', 'gold', 'white', '#d97b86', 'blue'][c], c === 4 ? 0.2 : 0.05), sd = 3430 + x + c; if (c === 2 || c === 4) { for (let i = 0; i < 8; i++) put(0, 0, i / 8 * TAU, () => ell(0, -11, 5, 9, col, sd + i)); circ(0, 0, 6.4, ob('gold'), sd + 9); } else { shape(scallops(0, 0, 14, 13, 6, 1.42, x), col, sd); stroke(() => C.arc(0, 0, 9, 0.4, 3.4), thin('red', 0.5), 2.4, 0); stroke(() => C.arc(1, 1, 4.6, 2.6, 6.4), thin('red', 0.5), 2.4, 0); lit(disc(-5, -6, 4.6, 3), 0.35); } });
      shape(cone, ob('cream'), 3440); within(cone, () => { dim(line([10, -90], [50, -90], [50, 4], [0, 4]), 0.18); for (const x of [-26, -13, 13, 26]) stroke(line([x, -86], [x * 0.24, 0]), thin('straw', 0.6), 2, 0); }); shape(bend([[-19, -34], [0, -30], [19, -34], [16, -22], [0, -19], [-16, -22]]), ob('red'), 3441); for (const s of [-1, 1]) { shape(bend([[0, -27], [s * 18, -40], [s * 27, -28], [s * 14, -20]]), ob('red', 0.12), 3442); tube(line([s * 2, -24], [s * 9, -4]), ob('red'), 4, 3443); } circ(0, -27, 5, ob('red', -0.12), 3444);
    });
  },
  cloak(st) {
    const cl = ob('#4a3230'), g = ob('gold');
    const slab = (x, y, w, h, c, seed) => { const b = bend([[x, y + h * 0.5], [x + 5, y + 2], [x + w * 0.5, y], [x + w - 5, y + 2], [x + w, y + h * 0.5], [x + w - 5, y + h - 1], [x + w * 0.5, y + h], [x + 5, y + h - 1]]); shape(b, c, seed); return b; };
    let b = slab(-64, -17, 128, 17, ob('#4a3230', -0.2), 3451); within(b, () => stroke(line([-70, -4.5], [70, -4.5]), g, 3, 0)); b = slab(-62, -31, 124, 17, cl, 3452); within(b, () => { stroke(line([-70, -18.5], [70, -18.5]), g, 3, 0); dim(box(-70, -20, 140, 8), 0.2); });
    const t = bend([[-61, -36], [-52, -47], [-10, -51], [40, -50], [60, -42], [60, -32], [30, -28], [-30, -28], [-58, -30]]); shape(t, ob('#4a3230', 0.1), 3453); within(t, () => { lit(bend([[-54, -44], [0, -50], [50, -46], [0, -44]]), 0.14); stroke(bend([[-70, -31], [-20, -31.5], [30, -31], [70, -35]], false), g, 3.4, 0);
      paint(bend([[-26, -54], [-12, -54], [14, -28], [2, -26]]), g); paint(bend([[34, -54], [22, -54], [2, -28], [14, -26]]), g); stroke(line([-17, -52], [7, -28]), ob('gold', -0.4), 1.6, 0); stroke(line([27, -52], [9, -28]), ob('gold', -0.4), 1.6, 0); paint(line([-10, -56], [22, -56], [6, -36], [-10, -56]), ob('white')); });
    for (const [x, r] of [[2, 0.1], [14, -0.12]]) put(x, -30, r + 0.05 * Math.sin(T * 1.6 + x), () => { stroke(line([0, 0], [0, 15]), g, 2.6, 0); shape(bend([[-4, 14], [4, 14], [5, 27], [-5, 27]]), g, 3454); }); pierce([[-44, -39, 2.2], [-34, -40, 2.2], [40, -39, 2.2], [50, -38, 2.2]]);
  },
  ring(st) {
    const lid = bend([[-32, -34, 1], [-29, -68], [-20, -76], [20, -76], [29, -68], [32, -34, 1]]); shape(lid, ob('blue', -0.15), 3461); within(lid, () => { paint(bend([[-26, -34, 1], [-23, -64], [-16, -70], [16, -70], [23, -64], [26, -34, 1]]), ob('white')); dim(bend([[8, -34, 1], [12, -56], [8, -72, 1], [30, -72, 1], [30, -34, 1]]), 0.12); });
    const b = box(-34, -34, 68, 34, 5); ell(0, -34, 31, 7, ob('white'), 3462); paint(disc(0, -34, 9, 2.4), ob('steel', -0.2)); stroke(() => C.arc(0, -42, 13, 0, TAU), P.line || ob('gold', -0.35), 8.4, 3463); stroke(() => C.arc(0, -42, 13, 0, TAU), ob('gold', 0.08), 5.2, 3463); stroke(() => C.arc(0, -42, 13, 2.6, 3.8), ob('#fff0b8'), 2, 0); { const gem = line([-8, -69], [8, -69], [13, -62], [0, -48], [-13, -62], [-8, -69]); shape(gem, ob('#6fcbe4'), 3464); within(gem, () => { lit(line([-13, -62], [-8, -69], [8, -69], [13, -62]), 0.6); lit(line([-4, -62], [4, -62], [0, -48]), 0.4); }); }
    shape(() => { C.moveTo(-34, -33); C.quadraticCurveTo(0, -23, 34, -33); C.lineTo(33, -5); C.quadraticCurveTo(33, 0, 28, 0); C.lineTo(-28, 0); C.quadraticCurveTo(-33, 0, -33, -5); C.closePath(); }, ob('blue'), 3465); within(b, () => { dim(box(10, -34, 30, 36), 0.18); lit(box(-29, -24, 5, 18, 2), 0.3); stroke(bend([[-34, -29], [0, -19.5], [34, -29]], false), ob('gold'), 2.6, 0); }); circ(0, -13, 4, ob('gold'), 3466);
    const q = Math.max(0, Math.sin(T * 2.2)) ** 6; if (q > 0.05) put(9, -68, T * 0.3, () => paint(() => { for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, r = i % 2 ? 2 : 11 * q; i ? C.lineTo(Math.cos(a) * r, Math.sin(a) * r) : C.moveTo(r, 0); } C.closePath(); }, '#fffbe8'));
  },
  purse(st, inHand) {
    const o = step(0, 0.6, st), n = lerp(8, 26, o), c0 = ob('red', -0.05), coin = (x, y, r, sq, seed) => { ell(x, y + 1.8, r, r * sq, ob('gold', -0.35), seed); ell(x, y, r, r * sq, ob('gold', 0.12), seed + 1); stroke(disc(x, y, r * 0.62, r * sq * 0.62), ob('gold', -0.25), 1.6, 0); lit(disc(x - r * 0.3, y - r * sq * 0.35, r * 0.24, r * sq * 0.2), 0.7); };
    if (o > 0.05) { ell(0, -60, n + 4, 6.5 * o, ob('dark'), 3471); for (let i = 0; i < 7; i++) coin((i - 3) * n * 0.27, -61 - 9 * o * Math.cos((i - 3) * 0.42) + (1 - o) * 14, 8.5, 0.72, 3472); }
    else shape(bend([[-9, -56], [-20, -76], [-10, -73], [-4, -80], [3, -73], [11, -79], [19, -74], [9, -56]]), ob('red', 0.1), 3474);
    const b = bend([[-n - 1, -60, 1], [n + 1, -60, 1], [n * 0.6 + 12, -48], [35, -24], [30, -5], [16, 0], [-16, 0], [-30, -5], [-35, -24], [-n * 0.6 - 12, -48]]); shape(b, c0, 3475); within(b, () => { dim(bend([[10, -62], [44, -50], [44, 4], [0, 4], [20, -20]]), 0.22); lit(bend([[-24, -36], [-16, -42], [-18, -18], [-26, -16]]), 0.25); diamonds(-30, -20, 30, -20, 5, 5, 6, ob('gold')); for (const x of [-n * 0.6, -n * 0.1, n * 0.5]) stroke(bend([[x, -60], [x * 1.3, -46], [x * 1.7, -38]], false), thin('dark', 0.45), 2, 0); });
    const ty = lerp(-54, -50, o), tw = lerp(10, n * 0.8 + 6, o); tube(bend([[-tw, ty], [0, ty + 4], [tw, ty]], false), ob('gold'), 4.4, 3476); tube(bend([[tw - 2, ty + 1], [tw + 8, ty + 14], [tw + 4 + 1.5 * Math.sin(T * 1.7), ty + 26]], false), ob('gold'), 3, 3477);
    const s = inHand ? 0 : step(0.45, 1, st); if (s > 0.02) [[42, -4, 9], [57, -3, 8.5], [48, -10, 8.5], [-44, -4, 9], [66, -8, 7]].forEach(([x, y, r], i) => { if (s > i * 0.18) coin(lerp(x * 0.6, x, clamp(s * 1.6 - i * 0.2)), y, r, 0.42, 3480 + i); });
  },
  oil_lamp(st) {
    const k = clamp(st), f = 0.88 + 0.08 * Math.sin(T * 8) + 0.06 * Math.sin(T * 13.3); aura(60, -62, 130, '#ffb75a', 0.7 * k * f); tube(() => C.arc(-43, -28, 12, 0.9, 5.6), ob('clay', -0.1), 8, 3491);
    const b = bend([[-42, -22], [-30, -38], [-8, -44], [16, -40], [40, -38], [58, -44, 1], [63, -36, 1], [48, -20], [22, -8], [16, 0, 1], [-22, 0, 1], [-26, -8]]); shape(b, ob('clay'), 3492); within(b, () => { dim(bend([[-44, -16], [0, -18], [50, -26], [60, -10], [30, 6], [-40, 6]]), 0.24); lit(bend([[-32, -34], [-8, -41], [14, -38], [-6, -35]]), 0.34); for (let i = 0; i < 7; i++) paint(disc(-28 + i * 9, -22 - Math.sin(i / 6 * Math.PI) * 1.5, 2.3), P.grain ? '#fff1d2' : ob('cream')); stroke(line([-40, -14], [40, -15]), ob('cream', -0.1), 2, 0); }); ell(-6, -43, 15, 4.4, ob('clay', 0.24), 3493); paint(disc(-6, -43, 9, 2.4), ob('dark')); stroke(line([54, -40], [60, -46]), ob('dark'), 4, 0);
    if (k > 0.03) { const s = 2.4 * Math.sin(T * 4.3), h = 38 * k * f; shape(tongue(60, -45, h, 19 * (0.6 + 0.4 * k), s), fl('#f0892c'), 3494); paint(tongue(60, -45.5, h * 0.66, 12, s * 0.7), fl('#ffd865')); paint(tongue(60, -46, h * 0.36, 6.5, s * 0.4), '#fff6cf'); }
  },
  well(st) {
    const sw = 0.05 * Math.sin(T * 1.2); for (const s of [-1, 1]) { tube(line([s * 82, -120], [s * 80, -276]), ob('bark', s < 0 ? 0.08 : -0.14), 14, 3501 + s); }
    ell(0, -146, 102, 19, ob('stone', 0.16), 3503); ell(0, -145, 80, 12, ob('dark', -0.3), 3504); paint(disc(0, -140, 62, 6), ob('water', -0.35)); stroke(line([7, -262], [7, -140]), ob('straw', -0.15), 4.5, 0);
    const wall = () => { C.moveTo(-102, -146); C.quadraticCurveTo(-98, -70, -106, 0); C.quadraticCurveTo(0, 12, 106, 0); C.quadraticCurveTo(98, -70, 102, -146); C.ellipse(0, -146, 102, 19, 0, 0, Math.PI); C.closePath(); }; shape(wall, ob('stone', -0.45), 3505);
    within(wall, () => { for (let r = 0; r < 6; r++) { const y0 = -148 + r * 25; let x = -122 + 17 * (r % 2) - 10 * hash(r + 60); for (let i = 0; x < 112; i++) { const w = 30 + 20 * hash(r * 17 + i), m = x + w / 2, y = y0 + 18 * Math.sqrt(Math.max(0, 1 - (m / 106) ** 2)), c = hash(r * 31 + i * 7); shape(box(x + 1.5, y + 1.5, w - 3, 22, 7), ob(c > 0.75 ? '#b98f66' : 'stone', (c - 0.4) * 0.45), 0); lit(box(x + 6, y + 4, w - 14, 4, 2), 0.22); x += w; } } dim(() => { C.moveTo(34, -160); C.quadraticCurveTo(70, -70, 40, 20); C.lineTo(120, 20); C.lineTo(120, -160); C.closePath(); }, 0.22); dim(box(-120, -20, 240, 34), 0.16); }); if (P.line) stroke(wall, P.line, P.lw * 0.9, 0);
    logAt(-104, -276, 104, -278, 9, 3510, ob('bark')); circ(0, -262, 17, ob('straw'), 3512); circ(0, -262, 11, ob('bark', -0.2), 3513); circ(0, -262, 4, ob('iron'), 0); tube(line([0, -278], [0, -262]), ob('iron'), 5, 3514); stroke(line([-88, -240], [-60, -274]), P.line || ob('bark', -0.2), 7, 0); stroke(line([88, -240], [60, -274]), P.line || ob('bark', -0.3), 7, 0);
    put(-16, -262, sw, () => { stroke(line([0, 0], [0, 34]), ob('straw', -0.1), 4.5, 0); stroke(bend([[-18, 58], [0, 32], [18, 58]], false), P.line || ob('iron'), 3.6, 0); const b = line([-21, 56], [21, 56], [16, 94], [-16, 94], [-21, 56]); shape(b, ob('bark', 0.18), 3515); within(b, () => { for (const x of [-8, 6]) stroke(line([x, 56], [x * 0.8, 94]), ob('bark', -0.35), 2, 0); for (const y of [63, 83]) paint(box(-24, y, 48, 5), ob('iron')); dim(box(6, 54, 20, 44), 0.2); }); ell(0, 56, 21, 4.6, ob('water'), 3516); });
  },
  tent(st) {
    const cl = ob('#3b2d2c'), w = (i, a = 3) => a * Math.sin(T * 1.3 + i * 0.9);
    for (const s of [-1, 1]) { for (const [x, y, e] of [[190, -326, 368], [282, -218, 376]]) stroke(line([s * x, y], [s * e, -4]), P.line || ob('straw', -0.1), 3.4, 0); tube(line([s * 364, -16], [s * 372, 2]), ob('bark'), 7, 3521); }
    const roof = bend([[-340, 0, 1], [-318, -96], [-292, -204, 1], [-236, -276], [-190, -336, 1], [-100, -344], [0, -398, 1], [100, -344], [190, -336, 1], [236, -276], [292, -204, 1], [318, -96], [340, 0, 1]]); shape(roof, cl, 3522);
    // inside: a woven curtain, a carpet, cushions
    const inn = () => { C.moveTo(-268, 0); C.lineTo(-258, -196); C.quadraticCurveTo(0, -218, 258, -196); C.lineTo(268, 0); C.closePath(); }; shape(inn, ob('#6b3a2c'), 3523);
    within(inn, () => { paint(box(-290, -230, 580, 60), ob('#4b2a24')); for (let i = 0; i < 9; i++) { const x = -270 + i * 60; paint(box(x, -220, 60, 190), ob(['#8f3a2c', '#7a3128', '#96462f'][i % 3])); paint(box(x, -220, 9, 190), ob('cream', -0.12)); paint(box(x + 12, -220, 4, 190), ob('dark')); } paint(box(-290, -150, 580, 44), ob('#53241f')); diamonds(-270, -128, 270, -128, 15, 14, 16, ob('gold', -0.05)); diamonds(-270, -128, 270, -128, 15, 6, 7, ob('teal')); if (!P.flatShade) { const g = C.createLinearGradient(0, -215, 0, 0); g.addColorStop(0, 'rgba(20,6,10,0.62)'); g.addColorStop(0.55, 'rgba(20,6,10,0.12)'); g.addColorStop(1, 'rgba(20,6,10,0)'); paint(box(-290, -230, 580, 230), g); } else dim(box(-290, -230, 580, 54), 0.35);
      paint(box(-290, -34, 580, 40), ob('#5a3a2a')); });
    const rug = line([-214, -34], [214, -34], [252, 0], [-252, 0], [-214, -34]); shape(rug, ob('red'), 3524); within(rug, () => { stroke(line([-206, -29], [206, -29], [236, -5], [-236, -5], [-206, -29]), ob('gold'), 3.6, 0); diamonds(-190, -17, 190, -17, 11, 13, 7.5, ob('cream')); diamonds(-190, -17, 190, -17, 11, 6, 3.6, ob('teal')); });
    for (const [x, c, s] of [[-196, 'teal', 1], [-140, 'gold', 0.92], [196, 'gold', 1], [140, 'teal', 0.92]]) put(x, -24, 0, () => { const b = bend([[-32, 0], [-34, -30], [-26, -40], [26, -40], [34, -30], [32, 0]]); shape(b, ob(c, -0.05), 3525 + x); within(b, () => { stroke(line([-40, -20], [40, -20]), ob('cream'), 4, 0); dim(box(-40, -14, 80, 20), 0.18); }); }, s);
    for (const x of [-128, 128]) tube(line([x, 0], [x * 1.04, -206]), ob('bark', 0.15), 9, 3530);
    // the roof cloth hangs in front with a fringe
    const val = () => { C.moveTo(-292, -204); C.quadraticCurveTo(-236, -266, -190, -336); C.quadraticCurveTo(-100, -340, 0, -398); C.quadraticCurveTo(100, -340, 190, -336); C.quadraticCurveTo(236, -266, 292, -204); for (let i = 0; i < 12; i++) { const x = 292 - (i + 1) * 48.7; C.quadraticCurveTo(x + 24, -172 + w(i), x, i === 11 ? -204 : -198); } C.closePath(); }; shape(val, ob('#43332f'), 3531);
    within(val, () => { for (const [x, x1] of [[-190, -150], [-95, -78], [0, 0], [95, 78], [190, 150]]) stroke(line([x, -400], [x1 * 1.6, -180]), ob('#5e4a40'), 5, 0); paint(() => { C.moveTo(-310, -226); C.quadraticCurveTo(0, -252, 310, -226); C.lineTo(310, -212); C.quadraticCurveTo(0, -238, -310, -212); C.closePath(); }, ob('cream', -0.08)); lit(bend([[-190, -334], [-100, -342], [0, -396], [-60, -340], [-170, -310], [-250, -240]]), 0.12); dim(line([20, -400], [310, -330], [310, -190], [150, -190]), 0.16); });
    for (const [x, y] of [[-190, -336], [0, -398], [190, -336]]) { tube(line([x, y + 8], [x, y - 10]), ob('bark', 0.1), 9, 3532); } pierce([-240, -200, -160, -120, -80, -40, 0, 40, 80, 120, 160, 200, 240].map((x) => [x, -262 - 14 * (1 - Math.abs(x) / 240), 4]));
  },
  palm(st) {
    const X = (u) => 16 * Math.sin(u * 2.2), sw = 0.022 * Math.sin(T * 1.1);
    const trunk = bend([[-30, 0, 1], [-20, -30], [X(0.4) - 18, -160], [X(1) - 14, -384, 1], [X(1) + 14, -384, 1], [X(0.4) + 18, -160], [22, -30], [32, 0, 1]]);
    const frond = (a, L, col, i) => { const c = Math.cos(a), s = Math.sin(a), bx = X(1), by = -388, D = (u) => [bx + c * L * u, by + s * L * u + 118 * u * u * (0.55 + 0.45 * Math.abs(c))], up = [], dn = []; for (let j = 0; j <= 12; j++) { const u = j / 12, [x, y] = D(u), [x2, y2] = D(u + 0.02), t = Math.atan2(y2 - y, x2 - x), w = 30 * Math.sin(Math.PI * (0.12 + 0.86 * u)) ** 0.7; const e = [x + Math.cos(t) * 16, y + Math.sin(t) * 16]; up.push([x + Math.sin(t) * 5, y - Math.cos(t) * 5], [e[0] + Math.sin(t) * w, e[1] - Math.cos(t) * w]); dn.push([x - Math.sin(t) * 5, y + Math.cos(t) * 5], [e[0] - Math.sin(t) * w, e[1] + Math.cos(t) * w]); }
      const q = line(...up.slice(0, -1), D(1.06), ...dn.slice(0, -1).reverse()); shape(() => { q(); C.closePath(); }, col, 3541 + i); stroke(() => { for (let j = 0; j <= 10; j++) { const [x, y] = D(j / 10); j ? C.lineTo(x, y) : C.moveTo(x, y); } }, P.line ? rgba(P.line, 0.7) : ob('leaf', 0.35), 3, 0); };
    const A = [[-2.86, 176, -0.24], [-0.28, 176, -0.24], [-2.05, 172, -0.2], [-1.1, 172, -0.2], [-1.58, 150, -0.12], [-2.5, 196, 0], [-0.64, 196, 0], [-3.2, 150, 0.1], [0.06, 150, 0.1], [-1.84, 190, 0.14], [-1.3, 190, 0.14]]; A.slice(0, 5).forEach(([a, L, k], i) => frond(a + sw * (1 + (i % 3) * 0.5), L, ob('leaf', k), i));
    shape(trunk, ob('bark', 0.04), 3555); within(trunk, () => { for (let r = 0; r < 17; r++) { const u = r / 17, y = -14 - u * 372, w = lerp(24, 15, u), x = X(u); for (const s of [-1, 1]) { paint(() => { C.moveTo(x + s * w * 1.3, y - 14); C.lineTo(x + s * 1, y - 2); C.lineTo(x + s * w * 1.3, y + 5); C.closePath(); }, ob('bark', s < 0 ? 0.22 : 0.02)); } stroke(line([x - w * 1.3, y + 3], [x, y - 5], [x + w * 1.3, y + 3]), ob('bark', -0.42), 3, 0); } dim(bend([[6, 4], [40, 4], [34, -160], [40, -390], [20, -390], [16, -160]]), 0.2); });
    for (const [x, y, s] of [[-34, -336, 1], [40, -330, 1], [4, -318, 0.9]]) put(X(1) + x * 0.4, -384, sw * 3, () => { stroke(bend([[0, 0], [x * 0.5, 14], [x * 0.7, 384 + y]], false), P.line || ob('gold', -0.15), 5, 0); put(x * 0.7, 384 + y, 0, () => { for (let i = 0; i < 13; i++) { const r = Math.floor(i / 3); ell(-9 + (i % 3) * 9 + (r % 2 ? 4 : 0), 2 + r * 10, 6.4, 8.2, ob(['#c8702a', '#a94f20', '#dd9138'][i % 3]), 3556 + i); } }, s); });
    A.slice(5).forEach(([a, L, k], i) => frond(a + sw * (1.4 + (i % 2) * 0.5), L, ob('leaf', k), i + 6)); circ(X(1), -390, 13, ob('leaf', -0.25), 3570);
    for (const [x, a] of [[-26, -2.5], [26, -0.6], [-12, -2.0], [14, -1.1]]) put(x, -2, a, () => shape(bend([[0, -4, 1], [30, -9], [58, 0, 1], [30, 7], [0, 4, 1]]), ob('leaf', -0.08), 3571 + x));
  },
  shovel(st, inHand) {
    if (!inHand) { shape(bend([[-46, 0, 1], [-28, -9], [-4, -15], [22, -9], [44, 0, 1]]), ob('#c9a06a'), 3581); }
    put(0, inHand ? 0 : -6, inHand ? 0 : 0.1, () => { tube(line([0, -56], [0, -206]), ob('straw'), 9, 3582); lit(line([-3.4, -60], [-1, -60], [-1, -204], [-3.4, -204]), 0.45); tube(bend([[0, -204], [-15, -216], [-13, -231], [13, -231], [15, -216], [0, -204]], false), ob('iron'), 7, 3583); tube(line([-12, -231], [12, -231]), ob('bark'), 9, 3584);
      const b = bend([[-23, -62, 1], [23, -62, 1], [25, -34], [14, -10], [0, 4, 1], [-14, -10], [-25, -34]]); shape(b, ob('steel'), 3585); within(b, () => { dim(line([0, -70], [30, -70], [30, 10], [0, 10]), 0.24); lit(bend([[-17, -54], [-10, -56], [-9, -24], [-15, -28]]), 0.5); }); tube(line([-22, -62], [22, -62]), ob('steel', -0.25), 6, 3586); shape(line([-7, -82], [7, -82], [9, -44], [0, -34], [-9, -44], [-7, -82]), ob('iron', 0.12), 3587); for (const y of [-74, -62]) paint(disc(0, y, 2.2), ob('steel', 0.3)); });
    if (!inHand) { const f = bend([[-52, 2, 1], [-30, -6], [-2, -4], [26, -8], [50, 2, 1]]); shape(f, ob('#dcb67e'), 3588); }
  },
  crate(st) {
    const k = clamp(st); poly([[-70, -86], [-58, -100], [82, -100], [70, -86]], ob('dark', -0.1), 3591); poly([[70, -86], [82, -100], [82, -14], [70, 0]], ob('bark', -0.2), 3592); rect(-70, -86, 140, 86, ob('dark', 0.05), 3593);
    if (k > 0.02) { C.save(); C.beginPath(); C.rect(-90, -200, 200, 112); C.clip(); C.translate(0, 58 * (1 - k)); tube(line([-44, -84], [-30, -142]), ob('red'), 25, 3594); ell(-29.6, -144, 12, 6, ob('red', 0.3), 3595, 0.24); stroke(disc(-29.6, -144, 6, 3, 0.24), ob('red', -0.3), 2, 0); tube(line([-12, -84], [-10, -132]), ob('gold'), 22, 3596); ell(-10, -134, 11, 5, ob('gold', 0.35), 3597); stroke(disc(-10, -134, 5, 2.4), ob('gold', -0.35), 2, 0);
      shape(bend([[6, -80], [8, -108], [18, -118], [16, -130, 1], [38, -130, 1], [36, -118], [48, -106], [48, -80]]), ob('clay'), 3598); stroke(line([8, -100], [47, -100]), ob('cream'), 4, 0); rect(50, -112, 24, 40, ob('teal'), 3599, 3); paint(box(50, -104, 24, 5), ob('cream')); C.restore(); }
    for (const [y, l] of [[-86, 0.24], [-57, 0.12], [-28, 0.04]]) { const b = box(-72, y, 144, 25, 2); shape(b, ob('straw', l - 0.1), 3601 - y); within(b, () => { dim(box(-72, y + 17, 144, 10), 0.16); stroke(line([-58 - y * 0.2, y + 9], [-6, y + 7]), ob('bark', 0.1), 2, 0); stroke(line([14, y + 14], [56 + y * 0.1, y + 12]), ob('bark', 0.1), 2, 0); }); }
    for (const x of [-72, 58]) { rect(x, -90, 14, 90, ob('bark', 0.14), 3605 + x, 2); for (const y of [-74, -45, -16]) paint(disc(x + 7, y, 2.6), P.grain ? '#fff1d2' : ob('iron')); }
  },
  firewood(st) {
    const L = [[-70, 62, -12, 12, 0], [-78, 70, -13, 11, 1], [-64, 76, -34, 11, 2], [-74, 58, -33, 12, 3], [-68, 66, -54, 11, 4]];
    logAt(-74, -14, 60, -12, 12, 3621, ob('bark', -0.16)); logAt(-62, -36, 74, -34, 12, 3624, ob('bark', -0.06)); logAt(-70, -58, 58, -58, 11, 3627, ob('bark', 0.1)); logAt(-78, -24, 80, -22, 12, 3630, ob('bark', 0.14)); logAt(-68, -47, 68, -48, 11, 3633, ob('bark', 0.02)); logAt(-72, -8, 74, -9, 9, 3636, ob('bark', 0.05));
    tube(line([-20, -56], [-46, -74]), ob('bark', 0.05), 6, 3639); for (const x of [-36, 34]) { tube(bend([[x, 0], [x - 7, -34], [x + 1, -69]], false), ob('straw', 0.2), 7, 3640 + x); stroke(bend([[x, 0], [x - 7, -34], [x + 1, -69]], false), ob('straw', -0.35), 1.6, 0); } tube(bend([[34, -44], [50, -52], [48, -38], [30, -42], [44, -28]], false), ob('straw', 0.2), 4.5, 3645);
  },
  monitor(st) {
    const k = clamp(st), v = box(-56, -182, 92, 74, 6); aura(-6, -146, 130, '#5dffb0', 0.2 * (0.5 + 0.5 * k)); for (const s of [-1, 0, 1]) { tube(line([0, -18], [s * 40, -10]), ob('iron'), 7, 3651 + s); circ(s * 42, -6, 6, ob('dark'), 3654 + s); } tube(line([0, -16], [0, -104]), ob('steel'), 9, 3657); lit(line([-3, -100], [-1, -100], [-1, -20], [-3, -20]), 0.5); rect(-20, -66, 40, 12, ob('steel', -0.15), 3658, 3);
    tube(bend([[58, -120], [78, -96], [66, -58], [50, -48], [44, -70]], false), ob('blue', 0.1), 4, 3659); rect(-68, -194, 136, 98, ob('cream', -0.04), 3660, 11); dim(box(-68, -112, 136, 16, 8), 0.16); shape(v, P.silhouette ? '#04120c' : '#10241f', 3661);
    within(v, () => { for (let i = 1; i < 5; i++) stroke(line([-56 + i * 18.4, -182], [-56 + i * 18.4, -108]), 'rgba(120,200,160,0.13)', 1.2, 0); for (let i = 1; i < 4; i++) stroke(line([-56, -182 + i * 18.5], [36, -182 + i * 18.5]), 'rgba(120,200,160,0.13)', 1.2, 0);
      // the green line: written from the left, wiped just ahead of the pen
      const per = 0.42, pen = (T * 0.36) % 1, beat = (u) => { const w = (((u % per) + per) % per) / per, g = (c, s) => Math.exp(-(((w - c) / s) ** 2)); return k * (3 * g(0.2, 0.05) - 5 * g(0.36, 0.018) + 25 * g(0.42, 0.022) - 8 * g(0.48, 0.02) + 6 * g(0.7, 0.06)); }; const n = Math.floor(T * 0.36);
      for (const [a, b] of [[0, pen], [pen + 0.09, 1]]) if (b - a > 0.01) for (const [w, c, al] of [[7, '#38ff9a', P.flatShade ? 0 : 0.22], [3.2, '#7dffb8', 1]]) if (al) stroke(() => { const N = Math.ceil((b - a) * 110); for (let j = 0; j <= N; j++) { const u = a + (b - a) * j / N, X = -56 + u * 92, Y = -152 - beat(u + (a === 0 ? n : n - 1)); j ? C.lineTo(X, Y) : C.moveTo(X, Y); } }, rgba(c, al), w, 0); paint(disc(-56 + pen * 92, -152 - beat(pen + n), 3), '#e8fff2');
      stroke(() => { for (let j = 0; j <= 46; j++) { const X = -56 + j * 2, Y = -120 - 5 * (0.15 + 0.85 * k) * Math.sin(j * 0.42 - T * 2.6); j ? C.lineTo(X, Y) : C.moveTo(X, Y); } }, '#59c6e8', 2.4, 0); }); if (P.line) stroke(v, P.line, P.lw * 0.8, 0);
    for (const [y, c] of [[-172, 'red'], [-154, 'gold'], [-136, 'teal']]) circ(52, y, 6, ob(c, 0.05), 3665 - y); circ(52, -116, 7, ob('iron'), 3670); tube(bend([[-34, -194], [-32, -204], [32, -204], [34, -194]], false), ob('iron'), 6, 3671);
  },
  stretcher(q) {
    const { u } = gait(q);
    for (const x of [-118, 118]) { circ(x, -12, 12, ob('dark'), 3681 + x); circ(x, -12, 6, ob('steel'), 0); paint(disc(x + Math.cos(u * TAU) * 3.4, -12 + Math.sin(u * TAU) * 3.4, 1.7), ob('iron')); tube(line([x, -24], [x, -34]), ob('iron'), 7, 3682 + x); } tube(line([-128, -34], [128, -34]), ob('steel', -0.12), 8, 3685); tube(line([-92, -34], [66, -66]), ob('steel'), 8, 3686); tube(line([92, -34], [-66, -66]), ob('steel', -0.1), 8, 3687); circ(0, -51, 5, ob('iron'), 3688);
    for (const [x, h] of [[-162, 134], [162, 120]]) { tube(bend([[x, -62], [x * 1.01, -h + 14], [x * 0.985, -h]], false), ob('steel'), 8, 3689 + x); rect(x - 7, -h + 2, 14, h - 74, ob('teal', -0.05), 3690 + x, 5); } rect(-162, -74, 324, 12, ob('steel', 0.1), 3693, 4);
    const m = box(-156, -91, 312, 19, 8); shape(m, ob('white'), 3694); within(m, () => dim(box(-160, -80, 320, 10), 0.14)); shape(bend([[-150, -90], [-148, -106], [-120, -112], [-88, -106], [-84, -90]]), ob('white', 0.3), 3695); stroke(bend([[-136, -100], [-118, -104], [-100, -99]], false), thin('steel', 0.7), 2, 0);
    const b = () => { C.moveTo(40, -94); C.lineTo(146, -94); C.quadraticCurveTo(156, -94, 156, -84); C.lineTo(154, -58); for (let i = 0; i < 4; i++) C.quadraticCurveTo(154 - i * 29 - 14, -50, 154 - (i + 1) * 29, -58); C.closePath(); }; shape(b, ob('teal'), 3696); within(b, () => { paint(box(30, -96, 130, 9), ob('cream')); dim(box(30, -70, 130, 20), 0.18); for (const x of [68, 98, 128]) stroke(line([x, -86], [x - 2, -56]), thin('teal', 0.6), 2, 0); });
    tube(() => { C.moveTo(-62, -76); C.lineTo(-62, -112); C.quadraticCurveTo(-62, -120, -54, -120); C.lineTo(20, -120); C.quadraticCurveTo(28, -120, 28, -112); C.lineTo(28, -76); }, ob('steel', 0.12), 6, 3698); tube(line([-62, -98], [28, -98]), ob('steel', 0.12), 5, 3699);
  },
  microphone(st) {
    ell(0, -8, 52, 11, ob('iron', -0.2), 3701); ell(0, -13, 50, 10, ob('iron'), 3702); lit(disc(-14, -16, 24, 3.6), 0.22); tube(line([0, -14], [0, -66]), ob('steel'), 9, 3703); lit(line([-3, -62], [-1, -62], [-1, -20], [-3, -20]), 0.5); rect(-10, -48, 20, 13, ob('iron'), 3704, 4);
    tube(() => C.arc(0, -114, 48, 0.18, Math.PI - 0.18), ob('iron'), 8, 3705); for (const s of [-1, 1]) { tube(line([s * 47, -106], [s * 47, -140]), ob('iron'), 8, 3706 + s); circ(s * 47, -122, 7, ob('gold'), 3708 + s); stroke(line([s * 44, -138], [s * 26, -128], [s * 44, -118], [s * 26, -108], [s * 40, -100]), P.line || ob('red'), 2.6, 0); }
    rect(-25, -122, 50, 44, ob('iron', 0.08), 3710, [4, 4, 14, 14]); dim(box(4, -120, 21, 40, 8), 0.24); lit(box(-20, -116, 5, 28, 2), 0.3);
    const g = () => C.roundRect(-29, -178, 58, 60, [27, 27, 5, 5]); shape(g, ob('steel', 0.12), 3711); within(g, () => { for (let i = -6; i < 9; i++) { stroke(line([-40 + i * 9, -180], [10 + i * 9, -116]), ob('steel', -0.4), 1.7, 0); stroke(line([40 - i * 9, -180], [-10 - i * 9, -116]), ob('steel', -0.4), 1.7, 0); } lit(bend([[-24, -160], [-12, -172], [-10, -130], [-22, -126]]), 0.4); dim(bend([[8, -180], [32, -170], [32, -114], [10, -114], [18, -146]]), 0.26); }); if (P.line) stroke(g, P.line, P.lw * 0.8, 0); rect(-31, -126, 62, 9, ob('gold'), 3712, 3); circ(0, -98, 5, ob('red', 0.12 + 0.12 * Math.sin(T * 2)), 3713);
  },
});
// woven straw: short bricks, light and dark in turn
function weave(x, y, w, h, rows, bw) { const rh = h / rows; for (let r = 0; r < rows; r++) for (let i = -1; i < w / bw + 1; i++) { const b = box(x + i * bw + (r % 2 ? bw / 2 : 0) + 0.5, y + r * rh + 0.8, bw - 1, rh - 1.6, rh * 0.46); paint(b, ob('straw', r % 2 ? 0.14 : -0.02)); lit(box(x + i * bw + (r % 2 ? bw / 2 : 0) + 4, y + r * rh + 2, bw - 8, rh * 0.24, 1.4), 0.3); stroke(b, thin('bark', 0.6), 1.5, 0); } }
// a line that looks written and is not: waves, no letters
function scribble(x, y, w, seed) { return () => { const n = Math.round(w / 5); for (let i = 0; i <= n; i++) { const u = i / n, Y = y + Math.sin(i * 1.9 + seed * 2.3) * 2.6 * (0.4 + 0.6 * hash(seed * 13 + (i >> 1))); i ? C.lineTo(x + w * u, Y) : C.moveTo(x, Y); } }; }
// measured over every state: how far each object reaches from its floor point, and from the hand that holds it ([left, top, right, bottom]).
// A backend that paints on a canvas of its own reads its size here. A man is 290 high in the floor table and 580 in the hand table.
export const OBJECT_BOX = { water_jar: [-60, -127, 231, 20], boat: [-258, -165, 264, 21], bus: [-322, -320, 451, 7], pickup: [-254, -218, 385, 7], ambulance: [-294, -422, 414, 7], plane: [-343, -146, 185, 6], bicycle: [-154, -183, 147, 6], fire: [-211, -269, 210, 154], camel: [-294, -499, 378, 9], sheep: [-84, -118, 86, 8], cow: [-206, -270, 204, 8], cat: [-81, -111, 75, 8], puppies: [-97, -97, 91, 7], baby: [-70, -63, 73, 7], cradle: [-112, -164, 110, 10], wheelchair: [-88, -178, 111, 7], crutches: [-57, -229, 55, 7], medicine: [-73, -94, 77, 7], honey: [-37, -104, 39, 7], tray: [-94, -165, 93, 6], bread: [-39, -46, 39, 8], dates: [-47, -73, 46, 7], basket: [-65, -127, 64, 7], envelope: [-62, -122, 61, 7], photo: [-61, -92, 56, 9], scroll: [-80, -164, 79, 6], flowers: [-71, -170, 72, 7], cloak: [-73, -61, 72, 7], ring: [-42, -87, 41, 7], purse: [-61, -90, 74, 9], oil_lamp: [-73, -197, 192, 70], well: [-120, -297, 120, 13], tent: [-385, -423, 384, 13], palm: [-174, -521, 200, 8], shovel: [-60, -252, 57, 9], crate: [-80, -165, 89, 7], firewood: [-97, -88, 99, 11], monitor: [-133, -275, 120, 7], stretcher: [-177, -149, 176, 7], microphone: [-62, -188, 61, 10] };
export const OBJECT_HAND_BOX = { baby: [-108, -80, 111, 71], bread: [-47, -47, 47, 16], dates: [-53, -74, 52, 16], basket: [-71, -16, 70, 130], envelope: [-62, -100, 61, 29], photo: [-61, -72, 56, 29], scroll: [-83, -129, 82, 48], flowers: [-78, -166, 93, 44], cloak: [-93, -59, 92, 25], ring: [-42, -81, 41, 13], purse: [-61, -78, 74, 21], honey: [-40, -98, 43, 22], medicine: [-73, -86, 77, 15], tray: [-107, -177, 106, 17], oil_lamp: [-80, -207, 211, 86], water_jar: [-84, -108, 332, 99], firewood: [-142, -83, 145, 59], shovel: [-72, -234, 68, 242], crutches: [-73, -183, 83, 257] };
// ================================================================ end of the objects of the true stories
export const PROP_KINDS = Object.keys(PROPS);
export const SET_KINDS = Object.keys(SETS);
export { glow, rect as _rect, circ as _circ, stroke as _stroke, shape as _shape, poly as _poly };
