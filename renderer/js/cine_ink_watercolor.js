// «حبر وألوان مائية» — a living storybook in ink and watercolour (cinematic podcast-reel style sample).
// window.R = { ready, fontsOk, warnings, renderAt(t) }; renderAt is a pure function of t (seeded noise only).
// Every shot is an illustration plate (y 168-1412) on a handmade page; the camera moves inside the plate;
// the guest's words are written below it. Faces are never drawn: a head is an empty loop with one skin wash.
import {
  W, H, clamp, lerp, inv, ss, E, spring, key, hash1, n1, rgba, mixc, mkCanvas, spline, rot,
  ellipsePts, ik2, stroke, drawStrokes, ink, wash, drawWash, drawWashes, wetFill, glow, blobPts, polyPath,
  makePaper, pageTurn, DESK,
} from './cine_ink_watercolor_lib.js';

// ---------------- LOOK (numbers) ----------------
const C = {
  ink: '#3a2314', inkU: '#6b4529', inkCool: '#1f2633', inkSlate: '#3d4757', inkFire: '#a3301c',
  umber: '#8a5a36', umberD: '#6b4529', wall: '#a87850', wood: '#7a4e2e', sienna: '#c9a06a', raw: '#b08a5c',
  indigo: '#2f4470', indigoL: '#6f86ae', dusk: '#4a4560', verm: '#d4432a', orange: '#e8873a', gold: '#e0a63c', goldL: '#f0cf7a',
  grey: '#8e9aa3', slate: '#5e6e7e', slateL: '#a9bccb', steel: '#3d4a63', skin: '#c08a5a', cloth: '#e6d3a8', shirt: '#7f9bbd', cyan: '#9cc3d8',
  red: '#b8361f', title: '#2a170c',
};
const FONT = '"Aref Ruqaa"';
const PLATE_CY = 790; // the illustration plate's centre on the page
const CAP_BASE = 1512, CAP_FS = 92;

const R = (window.R = { ready: false, fontsOk: {}, warnings: [], renderAt });
let D, PAPERS, cv, cx, pgA, pgB, LOGO, GROUPS, TAU;
const WORLD = {};

// world time: runs normally, slows almost to a stop while the hammer hangs in the air, then resumes
function buildTau() {
  const dt = 1 / 600, n = Math.ceil(24 / dt) + 2, arr = new Float32Array(n);
  let acc = 0;
  for (let i = 0; i < n; i++) { arr[i] = acc; const t = i * dt; acc += (1 - 0.95 * ss(4.95, 5.3, t) * (1 - ss(9.4, 9.95, t))) * dt; }
  return (t) => { const x = clamp(t, 0, 24) / dt, i = Math.floor(x); return lerp(arr[i], arr[Math.min(n - 1, i + 1)], x - i); };
}
function setCam(ctx, c) { const s = c[2]; ctx.setTransform(s, 0, 0, s, W / 2 - c[0] * s, PLATE_CY - c[1] * s); }
const L = (list, ctrl, o) => { list.push(stroke(ctrl, o)); };
const WS = (list, o) => { list.push(wash(o)); };
const lerp2 = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
function fillPoly(ctx, pts, style) { ctx.fillStyle = style; ctx.beginPath(); polyPath(ctx, pts); ctx.fill(); }
// soft annulus of light (radial gradient: smooth on video)
function ringBand(ctx, x, y, r, w, col, a) {
  if (a <= 0.003 || r <= 1) return;
  const r0 = Math.max(0, r - w), g = ctx.createRadialGradient(x, y, r0, x, y, r + w * 0.35);
  g.addColorStop(0, rgba(col, 0)); g.addColorStop(0.72, rgba(col, a)); g.addColorStop(1, rgba(col, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r + w * 0.35, 0, 7); ctx.fill();
}

// ======================================================================================
// THE FORGE
// ======================================================================================
const WIN_IN = [[490, 584], [490, 410], [505, 362], [540, 330], [580, 318], [620, 330], [655, 362], [670, 410], [670, 584]];
const PEG = [296, 650];
const BEL_HINGE = [1000, 1126];
const BEL_TOP = [[700, 1205], [740, 1166], [820, 1142], [900, 1133], [960, 1130], [1000, 1122]];
const BEL_BOT = [[700, 1215], [760, 1240], [850, 1240], [930, 1222], [980, 1184], [1000, 1132]];
function buildForge() {
  const s = [], w = [];
  // anvil
  L(s, [[518, 906], [560, 903], [620, 902], [700, 905]], { w: 8, t0: 0.0 });
  L(s, [[700, 905], [735, 908], [768, 915], [781, 920], [760, 925], [728, 928], [702, 933]], { w: 6, t0: 0.08 });
  L(s, [[518, 906], [510, 912], [512, 924], [528, 932], [566, 936]], { w: 6, t0: 0.05 });
  L(s, [[566, 936], [610, 938], [650, 936], [702, 933]], { w: 4, col: C.inkU, t0: 0.12 });
  L(s, [[572, 937], [580, 958], [576, 978], [560, 992]], { w: 5, t0: 0.14 });
  L(s, [[648, 936], [640, 958], [645, 978], [662, 992]], { w: 5, t0: 0.16 });
  L(s, [[546, 994], [600, 999], [678, 994]], { w: 6, t0: 0.2 });
  L(s, [[548, 996], [542, 1040], [536, 1080]], { w: 5, t0: 0.24 });
  L(s, [[668, 996], [674, 1040], [682, 1082]], { w: 5, t0: 0.26 });
  L(s, [[560, 1018], [598, 1022]], { w: 2.4, col: C.inkU, t0: 0.32 });
  L(s, [[615, 1046], [660, 1043]], { w: 2.4, col: C.inkU, t0: 0.34 });
  // floor and the near floor (stones, a quench tub, horseshoes, the bellows)
  L(s, [[40, 1082], [200, 1079], [420, 1083], [640, 1081], [860, 1078], [1040, 1082]], { w: 3.2, col: C.inkU, a: 0.7, t0: 0.05, dur: 0.5 });
  for (let i = 0; i < 12; i++) { const x = 60 + i * 84 + hash1(i, 3) * 40, y = 1110 + hash1(i, 4) * 150; L(s, [[x, y], [x + 18 + hash1(i, 5) * 26, y + 3]], { w: 2.2, col: C.inkU, a: 0.55, t0: 0.3 + i * 0.03 }); }
  L(s, ellipsePts(190, 1150, 104, 22, 40), { w: 5, t0: 0.3 });
  L(s, ellipsePts(190, 1152, 88, 16, 36), { w: 2.4, col: C.inkU, t0: 0.36 });
  L(s, [[86, 1152], [94, 1210], [104, 1262]], { w: 5, t0: 0.34 });
  L(s, [[294, 1152], [286, 1210], [276, 1262]], { w: 5, t0: 0.36 });
  L(s, ellipsePts(190, 1262, 86, 16, 30, 0.1, Math.PI - 0.1), { w: 4, t0: 0.4 });
  L(s, ellipsePts(190, 1196, 100, 18, 30, 0.15, Math.PI - 0.15), { w: 3, col: C.inkU, t0: 0.44 });
  L(s, ellipsePts(190, 1236, 94, 17, 30, 0.15, Math.PI - 0.15), { w: 3, col: C.inkU, t0: 0.46 });
  for (const [x, i] of [[136, 0], [176, 1], [216, 2], [252, 3]]) L(s, [[x, 1172 + (i % 2) * 4], [x - 2 + (x - 190) * 0.06, 1258]], { w: 1.8, col: C.inkU, a: 0.6, t0: 0.5 + i * 0.02 });
  L(s, ellipsePts(430, 1160, 16, 11, 16, -0.3, Math.PI + 0.3), { w: 4, t0: 0.5 });
  L(s, ellipsePts(478, 1186, 15, 10, 16, 2.6, 2.6 + Math.PI * 1.2), { w: 4, t0: 0.52 });
  L(s, BEL_BOT, { w: 5, t0: 0.4 });
  L(s, [[700, 1205], [650, 1190]], { w: 4, t0: 0.5 });
  L(s, [[700, 1215], [652, 1232]], { w: 4, t0: 0.52 });
  L(s, [[1000, 1122], [1042, 1100]], { w: 4, t0: 0.5 });
  L(s, [[1000, 1134], [1044, 1110]], { w: 4, t0: 0.52 });
  // hearth and hood
  L(s, [[772, 702], [790, 600], [818, 470], [846, 330], [858, 200]], { w: 6, t0: 0.22 });
  L(s, [[1046, 702], [1020, 590], [990, 460], [966, 330], [958, 200]], { w: 6, t0: 0.26 });
  L(s, [[752, 704], [850, 698], [950, 699], [1050, 705]], { w: 8, t0: 0.3 });
  L(s, [[756, 717], [1048, 717]], { w: 3, col: C.inkU, t0: 0.36 });
  L(s, [[772, 880], [770, 980], [768, 1080]], { w: 6, t0: 0.3 });
  L(s, [[772, 880], [860, 876], [960, 877], [1048, 882]], { w: 7, t0: 0.34 });
  for (const [y, t0] of [[930, 0.4], [985, 0.44], [1035, 0.48]]) L(s, [[772, y], [900, y - 2], [1046, y + 1]], { w: 3, col: C.inkU, t0 });
  for (const [x, y0, y1] of [[840, 882, 928], [930, 880, 928], [1000, 882, 928], [800, 932, 984], [880, 931, 984], [965, 931, 984], [845, 986, 1035], [925, 985, 1035], [1005, 986, 1035]])
    L(s, [[x, y0], [x + 2, y1]], { w: 2.5, col: C.inkU, t0: 0.46 + hash1(x, 2) * 0.15 });
  L(s, [[790, 718], [795, 800], [792, 878]], { w: 3, col: C.inkU, t0: 0.42 });
  L(s, [[1030, 718], [1028, 800], [1032, 878]], { w: 3, col: C.inkU, t0: 0.44 });
  for (let i = 0; i < 8; i++) { const x = 805 + i * 28; L(s, [[x, 879], [x + 6, 867], [x + 18, 865], [x + 24, 879]], { w: 3, a: 0.8, t0: 0.4 + i * 0.02 }); }
  // window with the distant minaret
  L(s, [[470, 594], [470, 470], [472, 404], [490, 350], [530, 314], [580, 298], [630, 314], [670, 350], [688, 404], [690, 470], [690, 594]], { w: 7, t0: 0.36, dur: 0.5 });
  L(s, WIN_IN, { w: 3.5, col: C.inkU, t0: 0.44, dur: 0.45 });
  L(s, [[452, 594], [580, 590], [708, 595]], { w: 8, t0: 0.5 });
  L(s, [[460, 610], [700, 610]], { w: 3, col: C.inkU, t0: 0.54 });
  const mi = { w: 2.6, col: C.inkU, a: 0.9 };
  L(s, [[602, 586], [604, 520], [606, 456]], { ...mi, t0: 0.6 });
  L(s, [[622, 586], [620, 520], [618, 456]], { ...mi, t0: 0.62 });
  L(s, [[594, 456], [612, 450], [630, 456]], { ...mi, t0: 0.66 });
  L(s, [[607, 450], [608, 422]], { ...mi, w: 2.2, t0: 0.7 });
  L(s, [[617, 450], [616, 422]], { ...mi, w: 2.2, t0: 0.7 });
  L(s, [[602, 423], [612, 396], [622, 423]], { ...mi, t0: 0.72 });
  L(s, [[492, 568], [520, 564], [528, 554], [548, 554], [556, 564], [598, 566]], { w: 2.2, col: C.inkU, t0: 0.66 });
  L(s, [[632, 568], [638, 550], [652, 542], [666, 550], [670, 568]], { w: 2.2, col: C.inkU, t0: 0.7 });
  // door frame
  L(s, [[46, 586], [140, 579], [248, 586]], { w: 9, t0: 0.42 });
  L(s, [[60, 601], [236, 601]], { w: 3, col: C.inkU, t0: 0.5 });
  L(s, [[62, 600], [60, 840], [62, 1080]], { w: 5, t0: 0.46 });
  L(s, [[234, 600], [232, 840], [236, 1080]], { w: 6, t0: 0.48 });
  // peg and tools
  L(s, [[282, 653], [308, 646]], { w: 6, t0: 0.6 });
  L(s, [[700, 316], [772, 313]], { w: 4, col: C.inkU, t0: 0.55 });
  L(s, [[716, 322], [722, 420], [728, 520], [731, 562]], { w: 3, t0: 0.6 });
  L(s, [[727, 322], [724, 420], [721, 520], [716, 562]], { w: 3, t0: 0.62 });
  L(s, ellipsePts(752, 392, 15, 20, 18, 0.15, Math.PI - 0.15), { w: 4, t0: 0.66 });
  for (const [p, t0] of [[[[120, 300], [152, 296]], 0.7], [[[330, 258], [362, 262]], 0.72], [[[262, 520], [292, 525]], 0.74], [[[140, 460], [160, 470]], 0.78], [[[300, 380], [330, 378]], 0.8], [[[700, 660], [740, 664]], 0.8]])
    L(s, p, { w: 2.2, col: C.inkU, a: 0.55, t0 });

  // washes
  WS(w, { poly: [[40, 232], [300, 196], [700, 202], [1040, 214], [1050, 700], [1046, 1068], [40, 1068], [32, 640]], holes: [WIN_IN], col: C.wall, a: 0.25, edge: 30, origin: [420, 520], seed: 3, t0: 0.35, dur: 1.2, rim: 0.3 });
  WS(w, { poly: [[772, 700], [818, 470], [858, 196], [958, 196], [990, 460], [1046, 700]], col: C.umberD, a: 0.42, edge: 8, origin: [905, 700], seed: 7, t0: 0.4, dur: 1.0, grad: [[905, 690], [905, 240]] });
  WS(w, { poly: [[772, 700], [818, 470], [858, 196], [958, 196], [990, 460], [1046, 700]], col: C.umberD, a: 0.18, edge: 8, origin: [905, 300], seed: 8, t0: 0.5, dur: 0.9 });
  WS(w, { poly: [[768, 878], [1050, 878], [1050, 1082], [766, 1082]], col: C.umber, a: 0.36, edge: 8, origin: [900, 880], seed: 9, t0: 0.45, dur: 1.0 });
  WS(w, { poly: [[790, 716], [1030, 716], [1032, 878], [792, 878]], col: '#3b2414', a: 0.5, edge: 6, origin: [910, 870], seed: 10, t0: 0.4, dur: 0.8, grad: [[910, 720], [910, 900]] });
  WS(w, { poly: [[515, 903], [700, 902], [782, 919], [703, 935], [650, 937], [642, 960], [662, 993], [548, 993], [578, 960], [566, 937], [512, 925]], col: C.steel, a: 0.52, edge: 4, origin: [600, 905], seed: 11, t0: 0.2, dur: 0.8, rim: 0.9 });
  WS(w, { poly: [[546, 994], [670, 994], [684, 1082], [534, 1082]], col: C.wood, a: 0.45, edge: 4, origin: [610, 994], seed: 12, t0: 0.3, dur: 0.8 });
  WS(w, { poly: [[30, 1052], [1050, 1052], [1050, 1300], [800, 1330], [500, 1310], [200, 1340], [30, 1310]], col: C.umber, a: 0.24, edge: 34, origin: [500, 1080], seed: 13, t0: 0.3, dur: 1.1, grad: [[540, 1100], [540, 1340]] });
  WS(w, { blobs: [[470, 1088, 300, 26]], col: C.indigo, a: 0.24, edge: 12, seed: 14, t0: 0.5, dur: 0.9 });
  WS(w, { poly: [[492, 520], [492, 410], [506, 362], [540, 331], [580, 319], [620, 331], [654, 362], [668, 410], [668, 520]], col: C.indigo, a: 0.5, edge: 4, origin: [580, 320], seed: 15, t0: 0.6, dur: 0.8, soft: 1.5, grad: [[580, 380], [580, 530]], rim: 0.3 });
  WS(w, { poly: [[492, 430], [668, 430], [668, 584], [492, 584]], col: C.gold, a: 0.55, edge: 4, origin: [560, 580], seed: 16, t0: 0.7, dur: 0.8, soft: 1.5, grad: [[560, 584], [560, 430]], rim: 0.2 });
  WS(w, { poly: [[492, 586], [492, 562], [530, 554], [560, 560], [630, 562], [650, 539], [670, 554], [670, 586]], col: C.dusk, a: 0.4, edge: 2, seed: 17, t0: 0.8, dur: 0.6, soft: 1.2 });
  WS(w, { poly: [[601, 588], [605, 456], [594, 456], [612, 448], [630, 456], [619, 456], [617, 422], [612, 396], [607, 422]], col: C.dusk, a: 0.55, edge: 1.5, seed: 18, t0: 0.85, dur: 0.5, soft: 1, S: 1 });
  WS(w, { poly: [[470, 594], [470, 404], [490, 350], [530, 314], [580, 298], [630, 314], [670, 350], [688, 404], [690, 594], [708, 596], [452, 596]], holes: [WIN_IN], col: C.wood, a: 0.42, edge: 3, seed: 19, t0: 0.6, dur: 0.8 });
  WS(w, { poly: [[46, 584], [248, 584], [248, 602], [46, 602]], col: C.wood, a: 0.45, edge: 3, seed: 20, t0: 0.6, dur: 0.6 });
  WS(w, { blobs: [[190, 1205, 100, 60]], col: C.wood, a: 0.42, edge: 4, seed: 24, t0: 0.4, dur: 0.7 });
  WS(w, { blobs: [[190, 1152, 88, 16]], col: C.indigo, a: 0.5, edge: 3, seed: 25, t0: 0.5, dur: 0.6 });
  WS(w, { poly: [...BEL_TOP, ...BEL_BOT.slice().reverse()], col: C.wood, a: 0.48, edge: 3, origin: [1000, 1126], seed: 26, t0: 0.45, dur: 0.7 });
  const cover = wash({ blobs: [[540, 1300, 520, 140]], col: C.raw, a: 0.2, edge: 40, seed: 23 });
  return { s, w, cover };
}

// ---------- the blacksmith ----------
// fist targets in local coordinates (feet at 0,0, facing +x, y down); swings travel on arcs around the shoulder
const UP = { fist: [-45, -610], phi: -2.25 }, CONTACT = { fist: [60, -306], phi: 0.45 };
const RAISED = { fist: [-35, -655], phi: -2.02 }, LOWERED = { fist: [45, -222], phi: 1.5 };
const ANT = { fist: [36, -292], phi: 0.6 };
const HANDLE = 197, L1 = 128, L2 = 122;
function hammerGeom(fx, fy, phi) {
  const vx = Math.cos(phi), vy = Math.sin(phi), ux = -vy, uy = vx, hx = fx + vx * HANDLE, hy = fy + vy * HANDLE;
  const quad = [[hx + ux * 36 - vx * 19, hy + uy * 36 - vy * 19], [hx + ux * 36 + vx * 19, hy + uy * 36 + vy * 19], [hx - ux * 36 + vx * 19, hy - uy * 36 + vy * 19], [hx - ux * 36 - vx * 19, hy - uy * 36 - vy * 19]];
  return { hx, hy, quad, end: [fx + vx * (HANDLE - 19), fy + vy * (HANDLE - 19)] };
}
function drawHammer(ctx, T, fx, fy, phi, bf, r = 1) {
  const g = hammerGeom(fx, fy, phi), q = g.quad.map(([x, y]) => T(x, y));
  ink(ctx, [T(fx - Math.cos(phi) * 14, fy - Math.sin(phi) * 14), T(g.end[0], g.end[1])], { w: 10, minw: 0.8, press: 0.2, seed: 41, ta: 0.05, tb: 0.05 }, r, bf);
  wetFill(ctx, q, C.steel, 0.8 * ss(0, 0.6, r), 31, { edge: 1.5, rim: 0.7 });
  ink(ctx, [...q, q[0]], { w: 5, minw: 0.7, press: 0.3, seed: 42, raw: true }, r, bf);
}
// a limb as a washed, tapered capsule with calligraphic side lines (sleeve, forearm)
function limb(ctx, a, b, w0, w1, col, al, inkA, seed, r, bf) {
  const dx = b[0] - a[0], dy = b[1] - a[1], Ln = Math.hypot(dx, dy) || 1, ux = dx / Ln, uy = dy / Ln, nx = -uy, ny = ux;
  const poly = [
    [a[0] - ux * w0 * 0.35 + nx * w0 * 0.3, a[1] - uy * w0 * 0.35 + ny * w0 * 0.3], [a[0] + nx * w0 / 2, a[1] + ny * w0 / 2], [b[0] + nx * w1 / 2, b[1] + ny * w1 / 2],
    [b[0] + ux * w1 * 0.4, b[1] + uy * w1 * 0.4], [b[0] - nx * w1 / 2, b[1] - ny * w1 / 2], [a[0] - nx * w0 / 2, a[1] - ny * w0 / 2], [a[0] - ux * w0 * 0.35 - nx * w0 * 0.3, a[1] - uy * w0 * 0.35 - ny * w0 * 0.3]];
  wetFill(ctx, poly, col, al * ss(0.1, 0.7, r), seed, { edge: 2, rim: 0.5 });
  ink(ctx, [[a[0] + nx * w0 / 2, a[1] + ny * w0 / 2], [lerp(a[0], b[0], 0.5) + nx * (w0 + w1) / 4.3, lerp(a[1], b[1], 0.5) + ny * (w0 + w1) / 4.3], [b[0] + nx * w1 / 2, b[1] + ny * w1 / 2]], { w: 5.5, minw: 0.3, ta: 0.1, tb: 0.25, seed: seed + 1, a: inkA }, r, bf);
  ink(ctx, [[a[0] - nx * w0 / 2.2, a[1] - ny * w0 / 2.2], [b[0] - nx * w1 / 2, b[1] - ny * w1 / 2]], { w: 3.2, minw: 0.3, seed: seed + 2, a: inkA * 0.8 }, r, bf);
}
function solveArm(sh, fist) {
  const ang = Math.atan2(fist[1] - sh[1], fist[0] - sh[0]);
  const up = ik2(sh[0], sh[1], fist[0], fist[1], L1, L2, -1), dn = ik2(sh[0], sh[1], fist[0], fist[1], L1, L2, 1);
  // raised arm: the elbow goes back, behind the head (the face stays clear); low arm: the elbow drops
  const wb = ss(-1.05, -0.4, ang);
  let ex = lerp(up.ex, dn.ex, wb), ey = lerp(up.ey, dn.ey, wb);
  const el = Math.hypot(ex - sh[0], ey - sh[1]) || 1;
  ex = sh[0] + ((ex - sh[0]) / el) * L1; ey = sh[1] + ((ey - sh[1]) / el) * L1;
  return { ex, ey, wx: dn.wx, wy: dn.wy };
}
// a swing from pose A to pose B along an arc around the shoulder (ext: extra reach mid-swing)
function swing(sh, A, B, u, ext = 0, pu = u) {
  const pa = [A.fist[0] - sh[0], A.fist[1] - sh[1]], pb = [B.fist[0] - sh[0], B.fist[1] - sh[1]];
  const aa = Math.atan2(pa[1], pa[0]), ab = Math.atan2(pb[1], pb[0]);
  const da = ab - aa; // angles stay in (-pi, pi]: the hammer always travels through the front, never behind his back
  const ra = Math.hypot(pa[0], pa[1]), rb = Math.hypot(pb[0], pb[1]);
  const a = aa + da * u, r = Math.min(L1 + L2 - 2, lerp(ra, rb, u) + ext * Math.sin(Math.PI * clamp(u)));
  return { fist: [sh[0] + Math.cos(a) * r, sh[1] + Math.sin(a) * r], phi: lerp(A.phi, B.phi, pu) };
}
function smith(ctx, P, o) {
  const { bf, rv = 99, fire = 0, silh = 0 } = o;
  const f = P.face, sc = P.s;
  const T = (x, y) => [P.x + f * sc * x, P.y + sc * y];
  const Tp = (arr) => arr.map(([x, y]) => T(x, y));
  const R0 = (a, b) => ss(a, b, rv);
  const wk = P.walk || { ph: 0, amt: 0 };
  const sw = Math.sin(wk.ph * Math.PI * 2) * wk.amt, bob = -Math.abs(sw) * 5;
  const hip = [0, -300 + P.crouch * 0.6 + bob];
  const sp = rot(0, -168, P.lean);
  const sh = [hip[0] + sp[0], hip[1] + sp[1] + P.crouch * 0.4];
  const nk = rot(4, -26, P.lean - P.head * 0.3);
  const neck = [sh[0] + nk[0], sh[1] + nk[1]];
  const hd = rot(10, -46, P.lean - P.head * 0.7);
  const head = [neck[0] + hd[0], neck[1] + hd[1]];
  const hs = sw * 7;
  const skin = mixc(C.skin, C.umberD, silh), robe = mixc(C.indigoL, C.umberD, silh * 0.9), apronC = mixc(C.wood, '#3b2414', silh * 0.8);
  const robeA = lerp(0.44, 0.74, silh);
  const shN = [sh[0] + 6, sh[1] + 6], shF = [sh[0] - 8, sh[1] + 4];
  const arm = P.arm ? swing(shN, P.arm.A, P.arm.B, P.arm.u, P.arm.ext || 0) : { fist: P.fist, phi: P.phi };
  if (P.arm && P.arm.phi != null) arm.phi = P.arm.phi;
  // far arm (tongs), behind the body
  {
    const la = solveArm(shF, P.lfist);
    const a1 = T(shF[0], shF[1]), e1 = T(la.ex, la.ey), w1 = T(la.wx, la.wy);
    limb(ctx, a1, e1, 38 * sc, 28 * sc, robe, robeA * 0.85, 0.7, 51, R0(0.3, 0.6), bf);
    limb(ctx, e1, w1, 22 * sc, 17 * sc, skin, 0.34, 0.7, 54, R0(0.35, 0.65), bf);
    if (P.tongs) {
      const tip = P.tongsTip;
      ink(ctx, [w1, tip], { w: 3.4, minw: 0.7, seed: 57 }, R0(0.4, 0.7), bf);
      ink(ctx, [[w1[0] + 3, w1[1] + 6], [tip[0] + 2, tip[1] + 6]], { w: 3, minw: 0.7, seed: 58 }, R0(0.42, 0.72), bf);
    }
    wetFill(ctx, ellipsePts(w1[0], w1[1], 13 * sc, 11 * sc, 14), skin, 0.4 * R0(0.4, 0.8), 59, { edge: 1.2, rim: 0.4 });
    ink(ctx, ellipsePts(w1[0], w1[1], 13 * sc, 11 * sc, 16, 0.5, 0.5 + Math.PI * 2.05), { w: 4, minw: 0.5, seed: 60, a: 0.75 }, R0(0.45, 0.7), bf);
  }
  // robe
  const back = [[neck[0] - 18, neck[1] + 6], [sh[0] - 40, sh[1] + 28], [hip[0] - 46, hip[1] + 6], [-52 + hs, -120], [-60 + hs, -20]];
  const front = [[sh[0] + 30, sh[1] + 10], [sh[0] + 40, sh[1] + 64], [hip[0] + 44, hip[1] - 30], [52 + hs, -130], [64 + hs, -20]];
  const hem = [[-60 + hs, -20], [2 + hs, -11], [64 + hs, -20]];
  const robePts = Tp([...spline(back, 12), ...spline(hem, 12).slice(1), ...spline(front, 12).reverse(), [neck[0] + 8, neck[1] + 4]]);
  wetFill(ctx, robePts, robe, robeA * R0(0.35, 0.9), 61, { edge: 5 });
  if (fire > 0) {
    const fr = spline(front, 10), inner = fr.map(([x, y]) => [x - 20, y]).reverse();
    wetFill(ctx, Tp([...fr, ...inner]), C.orange, 0.36 * fire * R0(0.5, 1), 62, { edge: 3, rim: 0 });
  }
  const fA = 34 + 24 * sw, fB = -26 - 24 * sw, liftA = Math.max(0, -sw) * 7, liftB = Math.max(0, sw) * 7;
  ink(ctx, Tp([[fA - 8, -4 - liftA], [fA + 14, -2 - liftA], [fA + 38, 0 - liftA]]), { w: 8, minw: 0.4, seed: 63 }, R0(0.4, 0.6), bf);
  ink(ctx, Tp([[fB - 24, -4 - liftB], [fB, -2 - liftB], [fB + 16, 0 - liftB]]), { w: 7, minw: 0.4, seed: 64, a: 0.8 }, R0(0.42, 0.62), bf);
  // apron (on the body, or hung on the peg)
  const apBody = Tp([[sh[0] + 20, sh[1] + 24], [sh[0] + 44, sh[1] + 32], [hip[0] + 52, hip[1] - 8], [62 + hs * 0.5, -104], [14 + hs * 0.5, -98], [hip[0] + 12, hip[1] + 4]]);
  const apPeg = [[PEG[0] - 12, PEG[1] + 2], [PEG[0] + 12, PEG[1] + 2], [PEG[0] + 36, PEG[1] + 52], [PEG[0] + 44, PEG[1] + 212], [PEG[0] - 30, PEG[1] + 216], [PEG[0] - 20, PEG[1] + 52]];
  const ap = apBody.map((p, i) => lerp2(p, apPeg[i], P.apronHung));
  wetFill(ctx, ap, apronC, 0.6 * R0(0.45, 0.95), 65, { edge: 2.5, rim: 0.7 });
  ink(ctx, [...ap, ap[0]], { w: 3, minw: 0.5, seed: 66, a: 0.85 }, R0(0.45, 0.8), bf);
  if (P.apronHung < 0.5) ink(ctx, [T(neck[0] - 10, neck[1] + 4), ap[0]], { w: 2.6, seed: 67 }, R0(0.5, 0.8), bf);
  else ink(ctx, [ap[0], [PEG[0], PEG[1] - 14], ap[1]], { w: 2.6, seed: 67 }, 1, bf);
  ink(ctx, Tp(back), { w: 9, minw: 0.2, ta: 0.1, tb: 0.35, press: 0.5, seed: 68 }, R0(0.12, 0.42), bf);
  ink(ctx, Tp(front), { w: 7, minw: 0.25, ta: 0.15, tb: 0.3, press: 0.5, seed: 69 }, R0(0.16, 0.46), bf);
  ink(ctx, Tp(hem), { w: 4, minw: 0.3, seed: 70, a: 0.85 }, R0(0.3, 0.5), bf);
  // head: an empty outline with one plain skin wash; the turban is a wash cap on top (no line crosses the face)
  const tilt = (P.lean - P.head * 0.7) * f;
  const hc = T(head[0], head[1]), rx = 31 * sc, ry = 38 * sc;
  wetFill(ctx, ellipsePts(hc[0], hc[1], rx, ry, 40, 0, Math.PI * 2, tilt), skin, 0.36 * R0(0.3, 0.8), 71, { edge: 1.2, rim: 0 });
  ink(ctx, ellipsePts(hc[0], hc[1], rx, ry, 44, 1.9, 1.9 + Math.PI * 2.08, tilt), { w: 6, minw: 0.3, ta: 0.08, tb: 0.15, seed: 72 }, R0(0.1, 0.35), bf);
  const up = rot(0, -ry * 0.62, tilt), cc = [hc[0] + up[0] - f * 3 * sc, hc[1] + up[1]];
  const capTop = ellipsePts(cc[0], cc[1], rx * 1.16, ry * 0.62, 30, Math.PI, Math.PI * 2, tilt);
  const capBot = ellipsePts(cc[0], cc[1], rx * 1.12, ry * 0.16, 16, 0, Math.PI, tilt);
  wetFill(ctx, [...capTop, ...capBot], mixc(C.cloth, C.umberD, silh), 0.62 * R0(0.3, 0.8), 73, { edge: 1, rim: 0 });
  ink(ctx, capTop, { w: 4.5, minw: 0.3, seed: 74 }, R0(0.2, 0.45), bf);
  const tail = rot(-f * rx * 1.05, -ry * 0.1, tilt);
  ink(ctx, [[cc[0] + tail[0], cc[1] + tail[1]], [cc[0] + tail[0] - f * 10 * sc, cc[1] + tail[1] + 22 * sc], [cc[0] + tail[0] - f * 6 * sc, cc[1] + tail[1] + 40 * sc]], { w: 5, minw: 0.2, seed: 75, a: 0.8 }, R0(0.25, 0.5), bf);
  // near arm, hand and hammer
  const a = solveArm(shN, arm.fist);
  const s1 = T(shN[0], shN[1]), e1 = T(a.ex, a.ey), w1 = T(a.wx, a.wy);
  limb(ctx, s1, e1, 46 * sc, 32 * sc, robe, robeA, 0.9, 76, R0(0.2, 0.5), bf);
  if (P.hold > 0.5) drawHammer(ctx, T, a.wx, a.wy, arm.phi, bf, R0(0.25, 0.6));
  limb(ctx, e1, w1, 26 * sc, 19 * sc, skin, 0.36, 0.9, 79, R0(0.25, 0.55), bf);
  wetFill(ctx, ellipsePts(w1[0], w1[1], 16 * sc, 14 * sc, 14), skin, 0.45 * R0(0.4, 0.8), 82, { edge: 1.2, rim: 0.4 });
  ink(ctx, ellipsePts(w1[0], w1[1], 16 * sc, 14 * sc, 18, 0.4, 0.4 + Math.PI * 2.05), { w: 5, minw: 0.5, seed: 83 }, R0(0.35, 0.6), bf);
}

// ---------- the forge's moving parts ----------
function flames(ctx, tau, level, bf) {
  if (level <= 0.01) return;
  const tq = Math.floor(tau * 12) / 12;
  for (let layer = 0; layer < 3; layer++) {
    for (let i = 0; i < 6; i++) {
      const scl = [1, 0.64, 0.36][layer];
      const x = 840 + i * 31 + (hash1(i, 1) - 0.5) * 12;
      const h = (110 + 100 * hash1(i, 3)) * level * scl * (0.72 + 0.5 * n1(tq * 3.1 + i * 1.7, 41));
      const bw = (48 + 28 * hash1(i, 5)) * (0.55 + 0.45 * scl);
      const swy = (n1(tq * 2.2 + i * 3.3, 43) - 0.5) * 40 * level;
      const pts = spline([[x - bw / 2, 879], [x - bw * 0.3 + swy * 0.2, 879 - h * 0.42], [x + swy * 0.72, 879 - h * 0.82], [x + swy, 879 - h], [x + swy * 0.55 + bw * 0.12, 879 - h * 0.62], [x + bw * 0.34, 879 - h * 0.28], [x + bw / 2, 879]], 7);
      wetFill(ctx, pts, [C.verm, C.orange, C.goldL][layer], [0.58, 0.6, 0.6][layer] * Math.min(1, level * 1.4), 300 + i + layer * 10, { edge: 2, rim: layer ? 0 : 0.6 });
      if (layer === 0 && i % 2 === 0) ink(ctx, pts.slice(1, -1), { w: 2.6, minw: 0.2, col: C.inkFire, a: 0.7, seed: 320 + i, raw: true }, 1, bf);
    }
  }
}
function embers(ctx, tau, level, x0, y0, spread, n = 26, rise = 480) {
  if (level <= 0.01) return;
  for (let k = 0; k < n; k++) {
    const P = 2.4 + hash1(k, 6) * 1.4, ph = ((((tau + hash1(k, 7) * P) % P) + P) % P) / P;
    const x = x0 + (hash1(k, 8) - 0.5) * spread + (n1(tau * 0.6 + k * 1.3, 9) - 0.5) * 80 * ph;
    const y = y0 - ph * rise * (0.6 + 0.6 * hash1(k, 10));
    const a = Math.sin(Math.PI * ph) * level, r = 1.6 + hash1(k, 11) * 2.4;
    ctx.fillStyle = rgba(k % 3 ? C.orange : C.verm, 0.85 * a);
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  }
}
const CONTACTS = [1.72, 2.22, 2.72, 3.22, 3.72];
function strikeSparks(ctx, tau) {
  for (let j = 0; j < CONTACTS.length; j++) {
    const age0 = tau - CONTACTS[j];
    if (age0 < 0 || age0 > 1.3) continue;
    for (let i = 0; i < 20; i++) {
      const life = 0.4 + hash1(i, j * 7 + 1) * 0.8;
      if (age0 > life) continue;
      const vx = (hash1(i, j * 7 + 2) - 0.3) * 950, vy = -(240 + hash1(i, j * 7 + 3) * 640), g = 1500;
      const p = (a) => [610 + vx * a, 886 + vy * a + 0.5 * g * a * a];
      const [x1, y1] = p(age0), [x2, y2] = p(Math.max(0, age0 - 0.035));
      const fade = 1 - age0 / life;
      ctx.strokeStyle = rgba(i % 3 ? C.orange : C.verm, 0.95 * fade); ctx.lineWidth = 2 + 2.6 * fade; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x1, y1); ctx.stroke();
    }
  }
}
function hangingSparks(ctx, tau, amt, region, n = 16, seed = 0, drop = 0) {
  if (amt <= 0.01) return;
  const [rx, ry, rw, rh] = region;
  for (let k = 0; k < n; k++) {
    const x = rx + hash1(k, 20 + seed) * rw + (n1(tau * 0.8 + k, 21 + seed) - 0.5) * 14;
    const y = ry + hash1(k, 22 + seed) * rh + (n1(tau * 0.8 + k, 23 + seed) - 0.5) * 10 + drop * (300 + 300 * hash1(k, 26));
    const ang = -1.2 + hash1(k, 24 + seed) * 2.4, len = 6 + hash1(k, 25 + seed) * 12;
    const tw = 0.65 + 0.35 * n1(tau * 3 + k * 2, 27);
    ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(ctx, x, y, 14, '#ffe2a0', 0.5 * amt * tw); ctx.restore();
    ctx.strokeStyle = rgba(k % 3 ? C.orange : C.verm, 0.92 * amt * tw); ctx.lineWidth = 2.6 + hash1(k, 28) * 2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len); ctx.stroke();
  }
}
function lightShaft(ctx, g, tau) {
  if (g <= 0.01) return;
  const q = [[492, 360], [672, 380], [520, 1084], [150, 1084]];
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.filter = 'blur(16px)';
  fillPoly(ctx, q, rgba('#fff1c4', 0.34 * g));
  ctx.filter = 'none';
  ctx.globalCompositeOperation = 'multiply';
  wetFill(ctx, q, C.goldL, 0.22 * g, 501, { edge: 10, rim: 0 });
  ctx.restore();
  for (let k = 0; k < 24; k++) {
    const u = hash1(k, 40), v = (hash1(k, 41) + tau * 0.03 * (0.5 + hash1(k, 42))) % 1;
    const yv = lerp(400, 1060, v), xl = lerp(492, 150, (yv - 360) / 724), xr = lerp(672, 520, (yv - 380) / 704);
    const x = lerp(xl, xr, u) + (n1(tau * 0.4 + k, 43) - 0.5) * 20;
    ctx.fillStyle = rgba(C.gold, 0.75 * g * Math.sin(Math.PI * v));
    ctx.beginPath(); ctx.arc(x, yv, 1.5 + hash1(k, 44) * 1.7, 0, 7); ctx.fill();
  }
}
function door(ctx, theta, light, bf, rv) {
  const xf = 64 + 168 * Math.cos(theta), grow = Math.sin(theta);
  if (light > 0) {
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    fillPoly(ctx, [[xf, 603], [233, 603], [233, 1080], [xf, 1080]], rgba('#fff3d2', 0.94 * light));
    ctx.filter = 'blur(22px)';
    fillPoly(ctx, [[64, 1080], [236, 1080], [720, 1160], [260, 1180]], rgba('#ffe9b8', 0.55 * light));
    fillPoly(ctx, [[xf, 610], [236, 610], [300, 1070], [xf, 1070]], rgba('#ffeec8', 0.3 * light));
    ctx.restore();
    wetFill(ctx, [[64, 1082], [236, 1082], [700, 1150], [270, 1170]], C.goldL, 0.25 * light, 502, { edge: 8, rim: 0 });
    wetFill(ctx, [[146, 1000], [150, 770], [155, 748], [160, 770], [164, 1000]], C.gold, 0.4 * light, 503, { edge: 1, rim: 0.3 });
  }
  const top = 603 - 26 * grow, bot = 1078 + 14 * grow;
  const panel = [[64, 603], [xf, top], [xf, bot], [64, 1078]];
  wetFill(ctx, panel, C.wood, 0.5 * ss(0.6, 1.3, rv), 504, { edge: 2, rim: 0.6 });
  const pl = (u) => [[lerp(64, xf, u), lerp(603, top, u)], [lerp(64, xf, u), lerp(1078, bot, u)]];
  for (const [i, u] of [[0, 0.27], [1, 0.53], [2, 0.8]]) ink(ctx, pl(u), { w: 3, col: C.inkU, a: 0.85, seed: 510 + i }, ss(0.5 + i * 0.05, 0.9, rv), bf);
  for (const [i, v] of [[0, 0.2], [1, 0.75]]) ink(ctx, [[64, lerp(603, 1078, v)], [xf, lerp(top, bot, v)]], { w: 4, seed: 515 + i }, ss(0.6, 0.95, rv), bf);
  ink(ctx, [[66, lerp(603, 1078, 0.75)], [xf - 4, lerp(top, bot, 0.2)]], { w: 3.5, seed: 517 }, ss(0.65, 1, rv), bf);
  ink(ctx, panel.concat([panel[0]]), { w: 4.5, seed: 518, raw: true }, ss(0.5, 0.9, rv), bf);
  ink(ctx, ellipsePts(lerp(64, xf, 0.9), 840, 9 * Math.max(0.3, Math.cos(theta)), 9, 12), { w: 2.6, seed: 519 }, ss(0.7, 1, rv), bf);
}
function bellows(ctx, tau, bf, rv) {
  const a = 0.035 * Math.sin(tau * 2.3);
  const top = BEL_TOP.map(([x, y]) => { const r2 = rot(x - BEL_HINGE[0], y - BEL_HINGE[1], a); return [BEL_HINGE[0] + r2[0], BEL_HINGE[1] + r2[1]]; });
  wetFill(ctx, [top[0], ...BEL_BOT.slice(0, 3), top[3]], C.umberD, 0.35 * ss(0.5, 1, rv), 530, { edge: 2, rim: 0 });
  ink(ctx, top, { w: 5, seed: 531 }, ss(0.4, 0.7, rv), bf);
  for (let i = 1; i < 5; i++) { const p = top[i], q = BEL_BOT[i]; ink(ctx, [p, [lerp(p[0], q[0], 0.5) + 8, lerp(p[1], q[1], 0.5)], q], { w: 2, col: C.inkU, a: 0.7, seed: 532 + i }, ss(0.5, 0.8, rv), bf); }
}
// the takbir: rings of sound and light (soft bands with broken calligraphic arcs)
function rings(ctx, t, births, x0, y0, maxR, k = 1, seed = 0) {
  for (let j = 0; j < births.length; j++) {
    const a = t - births[j];
    if (a < 0 || a > 2.4) continue;
    const u = a / 2.4, r = 26 + maxR * E.out3(u), al = Math.pow(1 - u, 1.2) * k, wdt = 40 + 90 * u;
    ringBand(ctx, x0, y0, r, wdt, C.gold, 0.36 * al);
    ctx.save(); ctx.globalCompositeOperation = 'screen'; ringBand(ctx, x0, y0, r - wdt * 0.25, wdt * 0.6, '#fff0c4', 0.32 * al); ctx.restore();
    const off = hash1(j, 70 + seed) * 6.28;
    for (let s2 = 0; s2 < 3; s2++) {
      const a0 = off + s2 * 2.09, a1 = a0 + 1.35 + 0.3 * hash1(s2, j + 3);
      const pts = []; for (let i = 0; i <= 24; i++) { const th = lerp(a0, a1, i / 24); pts.push([x0 + Math.cos(th) * r, y0 + Math.sin(th) * r]); }
      ink(ctx, pts, { w: 4.5 * (1 - u * 0.5), minw: 0.15, ta: 0.3, tb: 0.4, col: '#a8701e', a: 0.8 * al, seed: 700 + j * 3 + s2, raw: true }, 1, Math.floor(t * 12));
    }
  }
}

function forgeState(t, seg) {
  const st = { seg, bf: Math.floor(t * 12), tau: TAU(t), clock: 99, fire: 1, heat: 1, theta: 0, light: 0, gold: 0.15, hang: 0, drop: 0, ringK: 0, silh: 0 };
  const P = { x: 380, y: 1080, s: 1, face: 1, lean: 0.04, crouch: 0, head: 0, fist: UP.fist, phi: UP.phi, arm: null, lfist: [52, -232], tongs: 1, tongsTip: [566, 893], apronHung: 0, hold: 1, walk: null };
  if (seg === 'cover') {
    Object.assign(P, { fist: RAISED.fist, phi: RAISED.phi, head: 0.18, lean: -0.03 });
    Object.assign(st, { gold: 0.45, hang: 1, cam: [520, 760, 1.07] });
  } else if (seg === 'A') {
    st.clock = t - 1.0;
    let bump = 0;
    for (const c of CONTACTS) bump += Math.exp(-Math.pow((t - c) / 0.07, 2));
    let arm = { A: UP, B: UP, u: 0 };
    for (let i = 0; i < CONTACTS.length; i++) {
      const c = CONTACTS[i], nx = CONTACTS[i + 1];
      if (t >= c - 0.2 && t < c) arm = { A: UP, B: CONTACT, u: E.in2(inv(c - 0.2, c, t)), ext: 46 };
      else if (t >= c && (nx ? t < nx - 0.2 : true)) arm = nx ? { A: CONTACT, B: UP, u: E.out3(inv(c, c + 0.26, t)), ext: 40 } : { A: CONTACT, B: CONTACT, u: 0 };
    }
    if (t >= 3.86) arm = { A: CONTACT, B: ANT, u: E.inOut2(inv(3.86, 4.24, t)) };
    let crouch = 8 * bump + 12 * ss(3.86, 4.2, t), lean = 0.04 + 0.05 * bump + 0.05 * ss(3.86, 4.2, t);
    if (t >= 4.24) {
      arm = { A: ANT, B: RAISED, u: spring(t - 4.24, 0.55, 11), ext: 30 };
      crouch = lerp(12, 0, E.out3(inv(4.24, 4.6, t))); lean = lerp(0.09, -0.03, E.out3(inv(4.24, 4.7, t)));
    }
    const head = 0.18 * E.out3(inv(4.16, 4.5, t)) - 0.08 * ss(3.86, 4.16, t) * (1 - ss(4.16, 4.3, t)) - 0.05 * bump;
    Object.assign(P, { arm, crouch, lean, head, lfist: [52, -232 + 3 * bump] });
    st.cam = t < 3.6 ? [520, 760 - 8 * (t - 1), 1.18 + 0.01 * (t - 1)]
      : [key(t, [[3.6, 520], [4.45, 460, E.inOut2]]), key(t, [[3.6, 739], [4.45, 660, E.inOut2], [5.1, 652, E.lin]]), key(t, [[3.6, 1.206], [4.45, 1.33, E.inOut2], [5.1, 1.36, E.lin]])];
  } else if (seg === 'D') {
    Object.assign(P, { fist: RAISED.fist, phi: RAISED.phi, head: 0.18, lean: -0.03 });
    if (t > 9.45) {
      // lowered gently on his own side: the hammer stays upright, then its head turns down away from the anvil
      const u = E.inOut2(inv(9.45, 10.55, t));
      const phi = u < 0.6 ? lerp(RAISED.phi, -1.57, E.inOut2(u / 0.6)) : lerp(-1.57, LOWERED.phi - Math.PI * 2, E.inOut2((u - 0.6) / 0.4));
      P.arm = { A: RAISED, B: LOWERED, u, ext: -34, phi };
      P.head = key(t, [[9.45, 0.18], [10.2, 0.0]]);
      P.lean = key(t, [[9.45, -0.03], [10.25, 0.07], [10.75, 0.02]]);
    }
    if (t > 10.55) { P.arm = null; P.hold = 0; P.fist = key(t, [[10.55, LOWERED.fist], [10.75, [18, -215], E.out3]]); P.phi = LOWERED.phi; }
    if (t > 10.6) { P.tongs = 0; P.lfist = key(t, [[10.6, [52, -232]], [10.8, [16, -222], E.out3]]); }
    if (t > 10.78) P.face = key(t, [[10.78, 1], [10.94, -1, E.inOut2]]);
    if (t > 10.94) {
      P.fist = key(t, [[10.94, [18, -215]], [11.2, [62, -400], E.inOut2], [11.45, [86, -428], E.out3], [11.7, [20, -220], E.inOut2]]);
      P.apronHung = ss(11.2, 11.45, t);
      P.head = key(t, [[10.94, 0], [11.3, 0.12], [11.8, 0.02]]);
    }
    if (t > 11.65) {
      const u = inv(11.65, 12.15, t), u2 = inv(12.45, 12.8, t);
      P.x = lerp(lerp(380, 262, E.inOut2(u)), 172, E.inOut2(u2));
      P.walk = { ph: (t - 11.65) * 2.4, amt: Math.sin(Math.PI * u) * 0.9 + Math.sin(Math.PI * u2) * 0.9 };
    }
    if (t > 11.9) P.lfist = key(t, [[11.9, [16, -222]], [12.08, [40, -246], E.inOut2], [12.4, [10, -230], E.inOut2]]);
    st.theta = key(t, [[12.06, 0], [12.5, 1.43, E.out3]]);
    st.light = ss(12.08, 12.4, t);
    st.silh = 0.85 * ss(12.3, 12.7, t);
    st.fire = key(t, [[10.6, 1], [12.2, 0.22]]);
    st.heat = key(t, [[10.5, 1], [12.3, 0.08]]);
    st.gold = key(t, [[6.6, 1.0], [8.2, 0.62], [10.6, 0.5], [12.2, 0.25]]);
    st.hang = 1 - ss(9.5, 10.2, t); st.drop = ss(9.5, 10.3, t);
    st.ringK = 1 - ss(7.4, 8.4, t);
    st.cam = [
      key(t, [[6.6, 470], [9.4, 465, E.inOut2], [10.7, 520, E.inOut2], [11.6, 470, E.inOut2], [12.5, 320, E.inOut2]]),
      key(t, [[6.6, 660], [9.4, 640, E.inOut2], [10.7, 760, E.inOut2], [11.6, 760, E.inOut2], [12.5, 800, E.inOut2]]),
      key(t, [[6.6, 1.33], [9.4, 1.42, E.inOut2], [10.7, 1.15, E.inOut2], [11.6, 1.15, E.inOut2], [12.5, 1.25, E.inOut2]]),
    ];
    const zoom = E.in3(inv(12.52, 13.02, t));
    if (zoom > 0) { const m = E.out3(inv(12.52, 12.85, t)); st.cam = [lerp(st.cam[0], 150, m), lerp(st.cam[1], 840, m), lerp(st.cam[2], 8, zoom)]; }
  } else if (seg === 'G') {
    Object.assign(P, { x: 392, fist: LOWERED.fist, phi: LOWERED.phi, hold: 1, tongs: 0, apronHung: 1, head: 0.13, lean: -0.02, crouch: Math.sin(t * 2.1) * 1.4 });
    Object.assign(st, { fire: 0.32, heat: 0, theta: 1.43, light: 1, gold: 0.35 + 0.85 * ss(19.9, 21.0, t) });
    st.cam = [key(t, [[20.1, 480], [22.62, 525, E.inOut2]]), key(t, [[20.1, 760], [22.62, 745, E.inOut2]]), key(t, [[20.1, 1.25], [22.62, 1.12, E.inOut2]])];
  }
  st.pose = P;
  return st;
}
function drawForge(ctx, t, seg) {
  const F = WORLD.forge, st = forgeState(t, seg), { bf, tau, clock } = st;
  setCam(ctx, st.cam);
  ctx.globalCompositeOperation = 'multiply';
  if (seg === 'cover') drawWash(ctx, F.cover, 1);
  drawWashes(ctx, F.w, clock);
  const rv = ss(0.3, 1.3, clock);
  glow(ctx, 120, 300, 460, C.dusk, 0.2 * rv); glow(ctx, 1000, 260, 380, C.dusk, 0.18 * rv); glow(ctx, 80, 1000, 300, C.dusk, 0.14 * rv);
  glow(ctx, 900, 820, 600, C.orange, 0.22 * st.fire * rv);
  drawStrokes(ctx, F.s, clock, bf);
  door(ctx, st.theta, st.light, bf, clock);
  bellows(ctx, tau, bf, clock);
  wetFill(ctx, ellipsePts(214, 1150, 30, 6, 12), C.orange, 0.4 * st.fire * ss(0.6, 1, clock), 540, { edge: 2, rim: 0 });
  const fl = st.fire * ss(0.3, 0.8, clock) * (0.88 + 0.12 * n1(tau * 5, 77));
  flames(ctx, tau, fl, bf);
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  glow(ctx, 912, 835, 160 * (0.5 + 0.5 * fl), '#fff2c2', 0.8 * fl);
  for (let i = 0; i < 8; i++) glow(ctx, 812 + i * 28, 870, 16, '#ffcf80', 0.6 * fl);
  ctx.restore();
  const heat = st.heat * ss(0.2, 0.6, clock);
  wetFill(ctx, [[560, 889], [668, 887], [670, 899], [560, 900]], mixc(C.steel, C.verm, heat), 0.75, 81, { edge: 1, rim: 0.6 });
  if (heat > 0.02) {
    glow(ctx, 614, 893, 100, C.verm, 0.3 * heat, 44);
    ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(ctx, 614, 893, 54, '#ffe9a8', 0.75 * heat, 10); ctx.restore();
  }
  ink(ctx, [[558, 888], [668, 886], [671, 899], [558, 901], [558, 888]], { w: 2.6, seed: 84, raw: true }, ss(0.15, 0.4, clock), bf);
  if (!st.pose.tongs) { ink(ctx, [[600, 902], [690, 897]], { w: 3.2, seed: 85 }, 1, bf); ink(ctx, [[602, 906], [692, 903]], { w: 3, seed: 86 }, 1, bf); }
  if (!st.pose.hold) drawHammer(ctx, (x, y) => [380 + x, 1080 + y], LOWERED.fist[0], LOWERED.fist[1], LOWERED.phi, bf, 1);
  smith(ctx, st.pose, { bf, rv: clock, fire: st.fire * 0.9, silh: st.silh });
  embers(ctx, tau, st.fire * ss(0.5, 1, clock), 912, 830, 170, 22, 460);
  embers(ctx, tau * 0.8, st.heat * 0.7 * ss(0.5, 1, clock), 614, 880, 90, 8, 300);
  strikeSparks(ctx, tau);
  hangingSparks(ctx, tau, st.hang, [250, 330, 560, 560], 20, 0, st.drop);
  lightShaft(ctx, st.gold * ss(0.7, 1.5, clock), tau);
  if (seg === 'D') rings(ctx, t, [6.55, 6.85, 7.15], 580, 450, 1300, 0.6 * st.ringK, 3);
}

// ======================================================================================
// THE WINDOW: the call to prayer is sound and light only
// ======================================================================================
const WIN2_IN = [[244, 1000], [244, 700], [246, 566], [272, 466], [328, 384], [410, 324], [480, 296], [540, 284], [600, 296], [670, 324], [752, 384], [808, 466], [834, 566], [836, 700], [836, 1000]];
const WIN2_OUT = [[210, 1010], [210, 700], [212, 560], [240, 450], [300, 360], [390, 295], [470, 262], [540, 248], [610, 262], [690, 295], [780, 360], [840, 450], [868, 560], [870, 700], [870, 1010]];
const MIN2 = [600, 452];
function cityLine() {
  const pts = [[244, 958]];
  const dome = (cx0, r, base) => { for (let i = 0; i <= 10; i++) { const a = Math.PI + (Math.PI * i) / 10; pts.push([cx0 + Math.cos(a) * r, base + Math.sin(a) * r * 0.9]); } };
  pts.push([290, 958], [290, 944], [328, 944]); dome(352, 22, 944); pts.push([376, 944], [376, 960], [420, 960], [420, 930], [452, 930]);
  dome(486, 34, 936); pts.push([520, 936], [520, 952], [566, 952]); dome(660, 46, 948); pts.push([706, 948], [706, 962], [748, 962], [748, 940], [792, 940], [792, 958], [836, 958]);
  return pts;
}
function buildWindow() {
  const s = [];
  L(s, WIN2_OUT, { w: 9, t0: 0, dur: 0.5 });
  L(s, WIN2_IN, { w: 4, col: C.inkU, t0: 0.08, dur: 0.5 });
  L(s, [[180, 1012], [540, 1006], [900, 1013]], { w: 10, t0: 0.15, dur: 0.3 });
  L(s, [[190, 1036], [890, 1036]], { w: 4, col: C.inkU, t0: 0.2 });
  const city = cityLine();
  L(s, city, { w: 2.6, col: C.inkU, a: 0.85, t0: 0.2, dur: 0.45, step: 3 });
  const m = { w: 3.4, t0: 0.25, col: C.ink };
  L(s, [[578, 1000], [580, 760], [582, 566]], { ...m });
  L(s, [[622, 1000], [620, 760], [618, 566]], { ...m, t0: 0.27 });
  L(s, [[560, 566], [600, 556], [640, 566]], { ...m, w: 4, t0: 0.32 });
  L(s, [[566, 580], [634, 580]], { ...m, w: 2.6, t0: 0.34 });
  L(s, [[586, 556], [588, 462]], { ...m, w: 3, t0: 0.36 });
  L(s, [[614, 556], [612, 462]], { ...m, w: 3, t0: 0.36 });
  L(s, [[570, 462], [600, 452], [630, 462]], { ...m, w: 3.6, t0: 0.38 });
  L(s, [[576, 474], [624, 474]], { ...m, w: 2.4, t0: 0.4 });
  L(s, [[590, 452], [591, 410]], { ...m, w: 2.8, t0: 0.4 });
  L(s, [[610, 452], [609, 410]], { ...m, w: 2.8, t0: 0.4 });
  L(s, [[584, 412], [600, 352], [616, 412]], { ...m, w: 3.2, t0: 0.42 });
  L(s, [[600, 352], [600, 326]], { ...m, w: 2.2, t0: 0.46 });
  for (const [p, t0] of [[[[80, 300], [120, 296]], 0.4], [[[930, 360], [970, 366]], 0.42], [[[120, 760], [150, 770]], 0.44], [[[940, 840], [980, 834]], 0.46], [[[120, 1160], [170, 1164]], 0.48], [[[880, 1200], [930, 1196]], 0.5]])
    L(s, p, { w: 2.4, col: C.inkU, a: 0.55, t0 });
  const sky = [], rest = [];
  WS(sky, { poly: [[244, 1000], ...WIN2_IN.slice(1, -1), [836, 1000]], col: C.indigo, a: 0.55, edge: 5, origin: [540, 290], seed: 105, t0: 0.05, dur: 0.7, S: 0.6, grad: [[540, 330], [540, 760]], rim: 0.25 });
  WS(sky, { poly: [[244, 560], [836, 560], [836, 1000], [244, 1000]], col: C.gold, a: 0.6, edge: 5, origin: [400, 900], seed: 106, t0: 0.12, dur: 0.7, S: 0.6, grad: [[540, 990], [540, 600]], rim: 0.1 });
  WS(sky, { blobs: [[440, 930, 300, 80]], col: C.verm, a: 0.16, edge: 20, seed: 108, t0: 0.25, dur: 0.6, rim: 0 });
  WS(rest, { poly: [[30, 200], [1050, 200], [1050, 1320], [30, 1320]], holes: [WIN2_IN], col: '#7a5236', a: 0.42, edge: 40, origin: [100, 300], seed: 101, t0: 0.08, dur: 0.8, rim: 0.35, grad: [[540, 1100], [540, 1330]] });
  WS(rest, { poly: [...WIN2_OUT, [900, 1014], [180, 1014]], holes: [WIN2_IN], col: C.umberD, a: 0.5, edge: 4, seed: 104, t0: 0.1, dur: 0.6 });
  WS(rest, { poly: [...city, [836, 1000], [244, 1000]], col: C.dusk, a: 0.5, edge: 2, origin: [540, 1000], seed: 109, t0: 0.3, dur: 0.6, S: 0.7, grad: [[540, 1000], [540, 900]], rim: 0.4 });
  WS(rest, { poly: [[578, 1000], [582, 566], [560, 566], [600, 556], [640, 566], [618, 566], [612, 462], [630, 462], [600, 452], [570, 462], [588, 462], [590, 412], [600, 352], [610, 412], [612, 462], [618, 566], [622, 1000]], col: C.dusk, a: 0.62, edge: 1.5, seed: 110, t0: 0.32, dur: 0.5, S: 0.8 });
  WS(rest, { poly: [[579, 1000], [582, 566], [588, 462], [591, 412], [598, 360], [597, 412], [596, 462], [594, 566], [592, 1000]], col: C.gold, a: 0.6, edge: 1, seed: 111, t0: 0.4, dur: 0.5, S: 0.8, rim: 0 });
  return { s, sky, rest };
}
function drawWindow(ctx, t) {
  const Wd = WORLD.window, clock = t - 5.1, bf = Math.floor(t * 12), tau = TAU(t);
  const u = E.inOut2(inv(5.1, 7.2, t));
  const bgCam = [lerp(540, 570, u), lerp(720, 700, u), lerp(1.12, 1.19, u)];
  setCam(ctx, bgCam);
  ctx.globalCompositeOperation = 'multiply';
  drawWashes(ctx, Wd.sky, clock);
  ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(ctx, 420, 915, 190, '#fff4d6', 0.75 * ss(0.1, 0.6, clock)); ctx.restore();
  drawWashes(ctx, Wd.rest, clock);
  glow(ctx, 110, 280, 420, C.dusk, 0.2 * ss(0.1, 0.8, clock)); glow(ctx, 980, 280, 400, C.dusk, 0.2 * ss(0.1, 0.8, clock));
  drawStrokes(ctx, Wd.s, clock, bf);
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  const pulse = ss(5.4, 5.7, t) * (0.5 + 0.5 * Math.max(...[5.45, 5.85, 6.14, 6.46, 6.75].map((b) => Math.exp(-Math.pow((t - b - 0.12) / 0.22, 2)))));
  glow(ctx, MIN2[0], MIN2[1], 200, '#fff0c0', 0.65 * pulse);
  ctx.restore();
  rings(ctx, t, [5.45, 5.85, 6.14, 6.46, 6.75], MIN2[0], MIN2[1], 1150, 1, 0);
  // foreground, out of focus: the raised fist and hammer at the top left, the anvil and the waiting iron below
  const fgCam = [lerp(540, 590, u), lerp(720, 690, u), lerp(1.14, 1.27, u)];
  setCam(ctx, fgCam);
  const rv = clock * 1.6 + 0.3;
  ctx.filter = 'blur(4px)';
  const fist = [255, 610], arm0 = [-60, 930];
  const vx = Math.cos(-1.88), vy = Math.sin(-1.88), ux = -vy, uy = vx, hx = fist[0] + vx * 330, hy = fist[1] + vy * 330;
  const quad = [[hx + ux * 74 - vx * 38, hy + uy * 74 - vy * 38], [hx + ux * 74 + vx * 38, hy + uy * 74 + vy * 38], [hx - ux * 74 + vx * 38, hy - uy * 74 + vy * 38], [hx - ux * 74 - vx * 38, hy - uy * 74 - vy * 38]];
  wetFill(ctx, [[arm0[0] - 60, arm0[1]], [fist[0] - 34, fist[1] - 10], [fist[0] + 26, fist[1] + 26], [arm0[0] + 70, arm0[1] + 60]], C.indigoL, 0.6 * ss(0.1, 0.6, rv), 121, { edge: 3 });
  wetFill(ctx, quad, C.steel, 0.82 * ss(0.1, 0.5, rv), 122, { edge: 2 });
  ink(ctx, [...quad, quad[0]], { w: 9, raw: true, seed: 123 }, ss(0.05, 0.4, rv), bf);
  ink(ctx, [fist, [fist[0] + vx * 292, fist[1] + vy * 292]], { w: 20, minw: 0.85, press: 0.2, seed: 124 }, ss(0, 0.35, rv), bf);
  ink(ctx, [[arm0[0] + 60, arm0[1] + 50], [fist[0] + 22, fist[1] + 24]], { w: 10, minw: 0.4, seed: 125 }, ss(0, 0.3, rv), bf);
  ink(ctx, [[arm0[0] - 50, arm0[1] - 6], [fist[0] - 30, fist[1] - 8]], { w: 8, minw: 0.4, seed: 126 }, ss(0, 0.3, rv), bf);
  wetFill(ctx, ellipsePts(fist[0], fist[1], 38, 33, 18), C.skin, 0.55 * ss(0.1, 0.5, rv), 127, { edge: 2 });
  ink(ctx, ellipsePts(fist[0], fist[1], 37, 32, 22, 0.4, 0.4 + Math.PI * 2.1), { w: 8, minw: 0.4, seed: 128 }, ss(0.05, 0.35, rv), bf);
  const anv = [[230, 1132], [700, 1122], [880, 1146], [700, 1172], [640, 1180], [668, 1320], [310, 1320], [330, 1180], [226, 1156]];
  wetFill(ctx, anv, C.steel, 0.7 * ss(0.1, 0.5, rv), 129, { edge: 2 });
  ink(ctx, [[230, 1132], [700, 1122], [880, 1146], [700, 1172], [330, 1180], [226, 1156], [230, 1132]], { w: 9, seed: 130 }, ss(0, 0.4, rv), bf);
  wetFill(ctx, [[400, 1108], [640, 1102], [644, 1124], [400, 1130]], C.verm, 0.9, 131, { edge: 1.5 });
  ctx.filter = 'none';
  ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(ctx, 520, 1116, 170, '#ffdc9a', 0.7, 46); ctx.restore();
  hangingSparks(ctx, tau, ss(0.2, 0.6, rv), [180, 380, 720, 700], 24, 7);
}

// ======================================================================================
// OUTSIDE: the mosque at golden hour, seen from the path (nobody is shown praying)
// ======================================================================================
function buildOutside() {
  const s = [], w = [];
  const dome = [[420, 600], [424, 540], [450, 480], [500, 438], [530, 425], [540, 423], [550, 425], [580, 438], [630, 480], [656, 540], [660, 600]];
  const sh = { sharp: true };
  L(s, [[300, 900], [300, 640]], { ...sh, w: 5, t0: 0.05 });
  L(s, [[760, 900], [760, 640]], { ...sh, w: 5, t0: 0.07 });
  L(s, [[290, 640], [770, 640]], { ...sh, w: 5, t0: 0.1 });
  L(s, [[296, 627], [764, 627]], { ...sh, w: 3, col: C.inkU, t0: 0.14 });
  L(s, [[420, 640], [420, 600]], { w: 4, t0: 0.16 });
  L(s, [[640, 640], [640, 600]], { w: 4, t0: 0.16 });
  L(s, [[410, 600], [650, 600]], { ...sh, w: 4, t0: 0.18 });
  L(s, dome, { w: 6, t0: 0.2, dur: 0.45 });
  L(s, [[540, 423], [540, 394]], { w: 3, t0: 0.5 });
  L(s, ellipsePts(540, 389, 6, 6, 10), { w: 2.4, t0: 0.55 });
  L(s, [[490, 900], [490, 800], [500, 770], [540, 742], [580, 770], [590, 800], [590, 900]], { w: 5, t0: 0.22 });
  L(s, [[470, 900], [470, 720], [610, 720], [610, 900]], { ...sh, w: 3, col: C.inkU, t0: 0.28 });
  for (const [x, t0] of [[350, 0.3], [410, 0.32], [670, 0.34], [720, 0.36]]) L(s, [[x - 14, 822], [x - 14, 792], [x, 776], [x + 14, 792], [x + 14, 822]], { w: 3, t0 });
  L(s, [[832, 905], [836, 620], [838, 450]], { w: 5, t0: 0.12 });
  L(s, [[880, 905], [876, 620], [874, 450]], { w: 5, t0: 0.14 });
  L(s, [[818, 450], [856, 442], [894, 450]], { w: 5, t0: 0.3 });
  L(s, [[822, 466], [890, 466]], { w: 3, t0: 0.32 });
  L(s, [[840, 442], [842, 360]], { w: 4, t0: 0.34 });
  L(s, [[872, 442], [870, 360]], { w: 4, t0: 0.34 });
  L(s, [[834, 362], [856, 300], [878, 362]], { w: 5, t0: 0.38 });
  L(s, [[856, 300], [856, 272]], { w: 3, t0: 0.44 });
  L(s, [[40, 940], [40, 722], [250, 712], [262, 940]], { ...sh, w: 4, col: C.inkU, t0: 0.2 });
  L(s, [[110, 940], [110, 860], [150, 860], [150, 940]], { ...sh, w: 3, col: C.inkU, t0: 0.3 });
  L(s, [[900, 950], [900, 762], [1046, 755]], { ...sh, w: 4, col: C.inkU, t0: 0.24 });
  L(s, [[170, 950], [176, 820], [188, 700], [206, 600], [216, 560]], { w: 10, t0: 0.25, dur: 0.4 });
  for (let i = 0; i < 7; i++) L(s, [[172 + i * 6, 920 - i * 52], [186 + i * 6, 912 - i * 52]], { w: 2.4, col: C.inkU, t0: 0.4 + i * 0.02 });
  const fronds = [[[216, 560], [160, 538], [108, 562]], [[216, 560], [172, 504], [128, 492]], [[216, 560], [222, 500], [200, 454]], [[216, 560], [262, 508], [302, 500]], [[216, 560], [282, 552], [322, 588]], [[216, 560], [250, 600], [262, 642]], [[216, 560], [178, 600], [158, 642]]];
  fronds.forEach((f, i) => L(s, f, { w: 7, minw: 0.15, ta: 0.05, tb: 0.6, t0: 0.4 + i * 0.03 }));
  L(s, [[300, 1440], [430, 1100], [505, 902]], { w: 3.4, col: C.inkU, t0: 0.15, dur: 0.45 });
  L(s, [[790, 1440], [650, 1100], [575, 902]], { w: 3.4, col: C.inkU, t0: 0.17, dur: 0.45 });
  L(s, [[30, 905], [300, 900]], { w: 3, col: C.inkU, a: 0.7, t0: 0.2 });
  L(s, [[760, 902], [1050, 905]], { w: 3, col: C.inkU, a: 0.7, t0: 0.22 });
  for (let i = 0; i < 10; i++) {
    const side = i % 2 ? 1 : -1, v = 0.1 + (i >> 1) * 0.2, y = lerp(940, 1400, v), x = 540 + side * lerp(60, 330, v) + side * 30;
    L(s, ellipsePts(x, y, lerp(8, 26, v), lerp(4, 11, v), 14, Math.PI, Math.PI * 2), { w: 2.6, col: C.inkU, a: 0.8, t0: 0.35 + i * 0.02 });
    L(s, [[x + side * 30, y - 2], [x + side * 34, y - 18 * v - 6]], { w: 2, col: C.inkU, a: 0.7, t0: 0.4 + i * 0.02 });
  }
  WS(w, { poly: [[30, 180], [1050, 180], [1050, 840], [30, 840]], holes: [ellipsePts(720, 560, 50, 50, 40).slice(0, -1)], col: C.gold, a: 0.42, edge: 36, origin: [720, 560], seed: 201, t0: 0.0, dur: 0.9, rim: 0.3 });
  WS(w, { poly: [[30, 180], [1050, 180], [1050, 520], [30, 520]], col: C.indigoL, a: 0.3, edge: 30, seed: 202, t0: 0.1, dur: 0.8, grad: [[540, 190], [540, 520]], rim: 0 });
  WS(w, { blobs: [[720, 660, 440, 150]], col: C.verm, a: 0.14, edge: 30, seed: 203, t0: 0.2, dur: 0.8, rim: 0 });
  WS(w, { poly: [[300, 640], [760, 640], [760, 900], [300, 900]], col: C.sienna, a: 0.4, edge: 3, origin: [700, 640], seed: 205, t0: 0.2, dur: 0.7 });
  WS(w, { poly: [[300, 640], [440, 640], [440, 900], [300, 900]], col: C.indigoL, a: 0.28, edge: 3, seed: 206, t0: 0.35, dur: 0.6 });
  WS(w, { poly: [...dome, [410, 600], [410, 640], [650, 640], [650, 600]], col: C.gold, a: 0.52, edge: 3, origin: [600, 450], seed: 207, t0: 0.3, dur: 0.6 });
  WS(w, { poly: dome.slice(0, 6).concat([[540, 600]]), col: C.indigoL, a: 0.3, edge: 3, seed: 208, t0: 0.45, dur: 0.5 });
  WS(w, { poly: [[490, 900], [490, 800], [500, 770], [540, 742], [580, 770], [590, 800], [590, 900]], col: C.indigo, a: 0.5, edge: 2, seed: 209, t0: 0.4, dur: 0.5 });
  WS(w, { poly: [[832, 905], [838, 450], [834, 362], [856, 300], [878, 362], [874, 450], [880, 905]], col: C.sienna, a: 0.44, edge: 2, seed: 210, t0: 0.3, dur: 0.6, S: 0.7 });
  WS(w, { poly: [[832, 905], [838, 450], [834, 362], [856, 300], [852, 450], [848, 905]], col: C.indigoL, a: 0.3, edge: 2, seed: 211, t0: 0.4, dur: 0.5, S: 0.7 });
  WS(w, { poly: [[40, 940], [40, 722], [250, 712], [262, 940]], col: C.umber, a: 0.3, edge: 5, seed: 212, t0: 0.3, dur: 0.7 });
  WS(w, { poly: [[900, 950], [900, 762], [1046, 755], [1046, 950]], col: C.umber, a: 0.28, edge: 5, seed: 213, t0: 0.32, dur: 0.7 });
  WS(w, { blobs: [[160, 540, 70, 34], [230, 510, 70, 40], [290, 560, 60, 40], [210, 610, 60, 40]], col: C.indigo, a: 0.32, edge: 12, seed: 214, t0: 0.5, dur: 0.6 });
  WS(w, { poly: [[166, 950], [176, 820], [190, 700], [210, 600], [222, 560], [212, 600], [198, 700], [188, 820], [182, 950]], col: C.umberD, a: 0.45, edge: 2, seed: 215, t0: 0.4, dur: 0.5, S: 0.8 });
  WS(w, { poly: [[30, 900], [1050, 900], [1050, 1440], [30, 1440]], col: C.raw, a: 0.3, edge: 34, origin: [540, 1100], seed: 216, t0: 0.08, dur: 0.9 });
  WS(w, { poly: [[300, 1440], [430, 1100], [505, 902], [575, 902], [650, 1100], [790, 1440]], col: C.gold, a: 0.4, edge: 6, origin: [540, 1300], seed: 217, t0: 0.12, dur: 0.8 });
  WS(w, { blobs: [[540, 950, 300, 34]], col: C.indigoL, a: 0.24, edge: 14, seed: 218, t0: 0.4, dur: 0.6, rim: 0 });
  return { s, w };
}
function walkerBack(ctx, x, y, sc, ph, bf, rv) {
  const sw = Math.sin(ph * Math.PI * 2), bob = -Math.abs(sw) * 4;
  const T = (px, py) => [x + px * sc, y + (py + bob) * sc];
  const Tp = (a) => a.map(([px, py]) => T(px, py));
  const R0 = (a, b) => ss(a, b, rv);
  wetFill(ctx, Tp([[-36, -470], [36, -470], [56, -250], [64, -24], [-64, -24], [-56, -250]]), C.indigoL, 0.48 * R0(0.1, 0.5), 401, { edge: 3 });
  ink(ctx, Tp([[-32, -468], [-50, -360], [-58, -200], [-64, -24]]), { w: 7 * sc + 2, minw: 0.3, seed: 402 }, R0(0, 0.3), bf);
  ink(ctx, Tp([[32, -468], [50, -360], [58, -200], [64, -24]]), { w: 7 * sc + 2, minw: 0.3, seed: 403 }, R0(0.02, 0.32), bf);
  ink(ctx, Tp([[-64, -24], [0, -18], [64, -24]]), { w: 4 * sc + 1.5, seed: 404 }, R0(0.1, 0.35), bf);
  for (const [i, s2] of [[0, 1], [1, -1]]) { const fx = s2 * 22, lift = Math.max(0, s2 * sw) * 10; ink(ctx, Tp([[fx - 10, -8 - lift], [fx + 10, -6 - lift]]), { w: 6 * sc + 2, seed: 405 + i }, R0(0.1, 0.3), bf); }
  for (const [i, s2] of [[0, 1], [1, -1]]) {
    const swg = s2 * sw * 10;
    const a = T(s2 * 40, -456), e = T(s2 * 54 + swg * 0.3, -360), h = T(s2 * 52 + swg, -270);
    limb(ctx, a, e, 34 * sc, 26 * sc, C.indigoL, 0.46, 0.85, 407 + i * 4, R0(0.05, 0.35), bf);
    limb(ctx, e, h, 22 * sc, 17 * sc, C.skin, 0.34, 0.85, 420 + i * 4, R0(0.1, 0.4), bf);
  }
  const hc = T(0, -512), rx = 28 * sc, ry = 34 * sc;
  wetFill(ctx, ellipsePts(hc[0], hc[1], rx, ry, 30), C.skin, 0.36 * R0(0.1, 0.5), 409, { edge: 1.2, rim: 0 });
  ink(ctx, ellipsePts(hc[0], hc[1], rx, ry, 34, 1.2, 1.2 + Math.PI * 2.08), { w: 5 * sc + 1.5, minw: 0.3, seed: 411 }, R0(0, 0.25), bf);
  const cTop = ellipsePts(hc[0], hc[1] - ry * 0.55, rx * 1.15, ry * 0.65, 24, Math.PI, Math.PI * 2), cBot = ellipsePts(hc[0], hc[1] - ry * 0.55, rx * 1.1, ry * 0.2, 12, 0, Math.PI);
  wetFill(ctx, [...cTop, ...cBot], C.cloth, 0.65 * R0(0.1, 0.5), 410, { edge: 1, rim: 0 });
  ink(ctx, cTop, { w: 4 * sc + 1.2, seed: 412 }, R0(0.05, 0.3), bf);
}
function drawOutside(ctx, t) {
  const O = WORLD.outside, clock = t - 13.0, bf = Math.floor(t * 12);
  const u = E.inOut2(inv(12.9, 15.0, t));
  setCam(ctx, [540, lerp(815, 800, u), lerp(1.0, 1.04, u)]);
  ctx.globalCompositeOperation = 'multiply';
  drawWashes(ctx, O.w, clock);
  ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(ctx, 720, 560, 260, '#fff3cf', 0.6 + 0.08 * Math.sin(t * 2)); ctx.restore();
  drawStrokes(ctx, O.s, clock, bf);
  for (let k = 0; k < 4; k++) {
    const bx = 1000 - ((t - 12.9) * (90 + 30 * k) + k * 140), by = 300 + k * 46 + Math.sin(t * 2 + k) * 8, flap = Math.sin(t * 11 + k * 2) * 7;
    if (bx < 60 || bx > 1030) continue;
    ink(ctx, [[bx - 16, by - flap], [bx - 6, by - 2], [bx, by + 2]], { w: 3, minw: 0.3, seed: 450 + k }, ss(0.3, 0.6, clock), bf);
    ink(ctx, [[bx, by + 2], [bx + 6, by - 2], [bx + 16, by - flap]], { w: 3, minw: 0.3, seed: 460 + k }, ss(0.3, 0.6, clock), bf);
  }
  const wu = E.out2(inv(12.95, 14.95, t)), wy = lerp(1372, 985, wu), wsc = lerp(0.74, 0.3, wu);
  wetFill(ctx, [[540 - 28 * wsc, wy], [540 + 28 * wsc, wy], [566, wy + 320 * wsc], [514, wy + 320 * wsc]], C.indigo, 0.3 * ss(0.2, 0.6, clock), 470, { edge: 4, rim: 0 });
  walkerBack(ctx, 540, wy, wsc, (t - 12.95) * 1.6, bf, clock * 2);
}

// ======================================================================================
// TODAY: the office at the same hour (grey, cool light)
// ======================================================================================
const OF_SCREEN = [[490, 534], [786, 540], [780, 782], [496, 784]];
const OF_WIN = [[86, 236], [384, 236], [384, 590], [86, 590]];
const PHONE = [[646, 852], [726, 849], [732, 873], [652, 877]];
function buildOffice() {
  const s = [], w = [];
  const k = { col: C.inkCool, sharp: true, boil: 0.5 };
  L(s, [[60, 808], [1046, 800]], { ...k, w: 4, t0: 0.0, dur: 0.35 });
  L(s, [[60, 890], [1046, 880]], { ...k, w: 6, t0: 0.04, dur: 0.35 });
  L(s, [[1000, 882], [1004, 1180]], { ...k, w: 5, t0: 0.12 });
  L(s, [[600, 888], [600, 1080], [1000, 1078]], { ...k, w: 3.5, t0: 0.14 });
  L(s, [[620, 960], [980, 958]], { ...k, w: 2.4, col: C.inkSlate, t0: 0.2 });
  L(s, [[468, 512], [808, 520], [800, 800], [476, 802], [468, 512]], { ...k, w: 5, t0: 0.05, dur: 0.4 });
  L(s, [...OF_SCREEN, OF_SCREEN[0]], { ...k, w: 2.5, t0: 0.12, dur: 0.35 });
  L(s, [[452, 802], [824, 800], [850, 842], [428, 846], [452, 802]], { ...k, w: 4, t0: 0.1, dur: 0.35 });
  for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { const x = 470 + i * 38 + r * 6, y = 812 + r * 10; L(s, [[x, y], [x + 22, y]], { ...k, col: C.inkSlate, w: 2, a: 0.7, t0: 0.25 + (r * 9 + i) * 0.006 }); }
  // an office window with blinds and the towers outside
  L(s, [[70, 222], [400, 222], [400, 604], [70, 604], [70, 222]], { ...k, w: 7, t0: 0.15, dur: 0.4, boil: 0.35 });
  L(s, [[86, 236], [384, 236], [384, 590], [86, 590], [86, 236]], { ...k, col: C.inkSlate, w: 2.5, t0: 0.2, dur: 0.4, boil: 0.35 });
  L(s, [[235, 222], [235, 604]], { ...k, w: 5, t0: 0.25, boil: 0.35 });
  L(s, [[56, 612], [414, 612]], { ...k, w: 6, t0: 0.28, boil: 0.35 });
  for (let i = 0; i < 7; i++) L(s, [[88, 246 + i * 15], [382, 246 + i * 15]], { ...k, col: C.inkSlate, w: 2.2, a: 0.75, t0: 0.3 + i * 0.02, boil: 0.3 });
  L(s, [[150, 236], [150, 346]], { ...k, col: C.inkSlate, w: 1.5, a: 0.7, t0: 0.4 });
  for (const [x0, y0, x1, i] of [[100, 420, 160, 0], [176, 360, 222, 1], [250, 450, 320, 2], [334, 390, 380, 3]]) {
    L(s, [[x0, 590], [x0, y0], [x1, y0], [x1, 590]], { ...k, col: C.inkSlate, w: 2.4, a: 0.8, t0: 0.32 + i * 0.03, boil: 0.35 });
    for (let r = 0; r < 4; r++) L(s, [[x0 + 8, y0 + 22 + r * 34], [x1 - 8, y0 + 22 + r * 34]], { ...k, col: C.slate, w: 1.6, a: 0.6, t0: 0.4 + i * 0.02, boil: 0.3 });
  }
  L(s, ellipsePts(880, 330, 80, 80, 48), { col: C.inkCool, w: 6, t0: 0.2, dur: 0.4, boil: 0.6 });
  L(s, ellipsePts(880, 330, 70, 70, 44), { col: C.inkSlate, w: 2, t0: 0.26, dur: 0.35, boil: 0.5 });
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, r0 = i % 3 ? 58 : 52; L(s, [[880 + Math.cos(a) * r0, 330 + Math.sin(a) * r0], [880 + Math.cos(a) * 66, 330 + Math.sin(a) * 66]], { ...k, w: i % 3 ? 2.4 : 4, minw: 0.8, t0: 0.3 + i * 0.01 }); }
  L(s, [[376, 742], [378, 800], [422, 800], [424, 742]], { col: C.inkCool, w: 3.5, t0: 0.2 });
  L(s, ellipsePts(400, 742, 24, 7, 20), { col: C.inkCool, w: 2.6, t0: 0.24 });
  L(s, [[424, 756], [440, 762], [438, 784], [423, 788]], { col: C.inkCool, w: 3, t0: 0.28 });
  // the chair, the floor, a bin
  L(s, [[170, 905], [440, 905]], { col: C.inkCool, w: 7, t0: 0.12 });
  L(s, [[176, 905], [170, 1000], [176, 1100]], { col: C.inkCool, w: 6, t0: 0.16 });
  L(s, [[434, 905], [442, 1000], [436, 1100]], { col: C.inkCool, w: 6, t0: 0.18 });
  L(s, [[150, 1110], [300, 1124], [470, 1110]], { col: C.inkCool, w: 7, t0: 0.2 });
  L(s, [[300, 1128], [300, 1250]], { ...k, w: 8, t0: 0.24 });
  for (const [x, y, i] of [[170, 1290, 0], [300, 1310, 1], [440, 1288, 2]]) {
    L(s, [[300, 1256], [x, y]], { col: C.inkCool, w: 6, t0: 0.26 + i * 0.02 });
    L(s, ellipsePts(x, y + 10, 12, 10, 14), { col: C.inkCool, w: 4, t0: 0.3 + i * 0.02 });
  }
  L(s, [[40, 1180], [1050, 1176]], { ...k, col: C.inkSlate, w: 2.6, a: 0.6, t0: 0.2 });
  L(s, [[860, 1200], [870, 1330], [980, 1330], [992, 1200]], { ...k, w: 4, t0: 0.3 });
  L(s, ellipsePts(926, 1200, 66, 12, 30), { col: C.inkCool, w: 3, t0: 0.34 });
  for (const [x, y, i] of [[900, 1192, 0], [940, 1186, 1], [968, 1196, 2]]) L(s, ellipsePts(x, y, 16, 12, 12, 0, 6.6), { col: C.inkSlate, w: 2.4, t0: 0.4 + i * 0.03 });
  WS(w, { poly: [[30, 190], [1050, 190], [1050, 1190], [30, 1190]], holes: [OF_WIN], col: C.grey, a: 0.3, edge: 40, origin: [540, 400], seed: 301, t0: 0.1, dur: 1.0, rim: 0.4 });
  WS(w, { poly: [[30, 1176], [1050, 1176], [1050, 1420], [30, 1420]], col: C.slate, a: 0.22, edge: 30, origin: [540, 1200], seed: 302, t0: 0.2, dur: 0.9, grad: [[540, 1190], [540, 1430]] });
  WS(w, { poly: OF_WIN, col: C.slateL, a: 0.32, edge: 2, origin: [235, 300], seed: 304, t0: 0.2, dur: 0.6, S: 0.7 });
  WS(w, { poly: [[100, 590], [100, 420], [160, 420], [160, 590]], col: C.slate, a: 0.3, edge: 1.5, seed: 305, t0: 0.35, dur: 0.5, S: 0.7 });
  WS(w, { poly: [[176, 590], [176, 360], [222, 360], [222, 590]], col: C.slate, a: 0.38, edge: 1.5, seed: 306, t0: 0.37, dur: 0.5, S: 0.7 });
  WS(w, { poly: [[250, 590], [250, 450], [320, 450], [320, 590]], col: C.slate, a: 0.26, edge: 1.5, seed: 307, t0: 0.39, dur: 0.5, S: 0.7 });
  WS(w, { poly: [[334, 590], [334, 390], [380, 390], [380, 590]], col: C.slate, a: 0.34, edge: 1.5, seed: 308, t0: 0.41, dur: 0.5, S: 0.7 });
  WS(w, { poly: [[60, 808], [1046, 800], [1046, 882], [60, 892]], col: C.slate, a: 0.3, edge: 4, origin: [540, 840], seed: 309, t0: 0.1, dur: 0.8 });
  WS(w, { poly: [[600, 888], [1000, 884], [1000, 1078], [600, 1080]], col: C.slate, a: 0.3, edge: 3, seed: 316, t0: 0.2, dur: 0.7 });
  WS(w, { poly: [[468, 512], [808, 520], [800, 800], [476, 802]], holes: [OF_SCREEN], col: C.inkSlate, a: 0.52, edge: 1.5, seed: 310, t0: 0.15, dur: 0.5, S: 0.7 });
  WS(w, { poly: OF_SCREEN, col: C.cyan, a: 0.3, edge: 1.5, origin: [638, 660], seed: 311, t0: 0.2, dur: 0.6, S: 0.7 });
  WS(w, { poly: [[452, 802], [824, 800], [850, 842], [428, 846]], col: C.slate, a: 0.4, edge: 2, seed: 312, t0: 0.18, dur: 0.5 });
  WS(w, { blobs: [[880, 330, 74, 74]], col: '#c8d2d9', a: 0.3, edge: 3, seed: 313, t0: 0.3, dur: 0.5 });
  WS(w, { poly: [[170, 905], [440, 905], [436, 1100], [176, 1100]], col: C.inkSlate, a: 0.45, edge: 3, seed: 314, t0: 0.2, dur: 0.6 });
  WS(w, { poly: [[376, 742], [424, 742], [422, 800], [378, 800]], col: C.slateL, a: 0.35, edge: 2, seed: 315, t0: 0.3, dur: 0.4 });
  WS(w, { poly: [[860, 1200], [870, 1330], [980, 1330], [992, 1200]], col: C.slate, a: 0.32, edge: 3, seed: 317, t0: 0.35, dur: 0.5 });
  return { s, w };
}
function officeTime(t) { return 12.47 + (t - 14.6) * 0.004; }
function clockHands(ctx, cx0, cy0, R0, hrs, bf, k = 1, rv = 99, ghosts = 0, ghostStep = 0) {
  const ma = (hrs % 1) * Math.PI * 2 - Math.PI / 2, ha = ((hrs % 12) / 12) * Math.PI * 2 - Math.PI / 2;
  for (let g = ghosts; g >= 1; g--) {
    const a = ma - g * ghostStep;
    ink(ctx, [[cx0, cy0], [cx0 + Math.cos(a) * R0 * 0.82, cy0 + Math.sin(a) * R0 * 0.82]], { w: 10 * k, minw: 0.3, col: C.inkSlate, a: 0.28 / g, seed: 340 + g }, 1, bf);
  }
  ink(ctx, [[cx0 - Math.cos(ha) * R0 * 0.08, cy0 - Math.sin(ha) * R0 * 0.08], [cx0 + Math.cos(ha) * R0 * 0.52, cy0 + Math.sin(ha) * R0 * 0.52]], { w: 13 * k, minw: 0.35, ta: 0.05, tb: 0.5, col: C.inkCool, seed: 350 }, ss(0.3, 0.6, rv), bf);
  ink(ctx, [[cx0 - Math.cos(ma) * R0 * 0.1, cy0 - Math.sin(ma) * R0 * 0.1], [cx0 + Math.cos(ma) * R0 * 0.82, cy0 + Math.sin(ma) * R0 * 0.82]], { w: 9 * k, minw: 0.3, ta: 0.05, tb: 0.55, col: C.inkCool, seed: 351 }, ss(0.35, 0.65, rv), bf);
  ctx.fillStyle = rgba(C.inkCool, 0.9); ctx.beginPath(); ctx.arc(cx0, cy0, 5 * k, 0, 7); ctx.fill();
}
function phone(ctx, q, lit, t, bf) {
  wetFill(ctx, q, C.inkSlate, 0.7, 360, { edge: 1, rim: 0.6 });
  ink(ctx, [...q, q[0]], { w: 3, col: C.inkCool, raw: true, seed: 361 }, 1, bf);
  if (lit > 0) {
    const cxp = (q[0][0] + q[2][0]) / 2, cyp = (q[0][1] + q[2][1]) / 2, sx = (q[1][0] - q[0][0]) / 2;
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    fillPoly(ctx, q.map(([x, y]) => [lerp(x, cxp, 0.14), lerp(y, cyp, 0.2)]), rgba('#e8f6ff', 0.95 * lit));
    glow(ctx, cxp, cyp, sx * 3, '#cfeaff', 0.5 * lit, sx * 1.3);
    ctx.restore();
    const buzz = lit * (0.5 + 0.5 * Math.sin(t * 40));
    for (const [i, s2] of [[0, -1], [1, 1]]) {
      const x0 = cxp + s2 * (sx + 14);
      ink(ctx, [[x0, cyp - 13], [x0 + s2 * 9, cyp], [x0, cyp + 13]], { w: 2.6, col: C.inkSlate, a: 0.85 * buzz, seed: 362 + i }, 1, bf);
      ink(ctx, [[x0 + s2 * 12, cyp - 19], [x0 + s2 * 23, cyp], [x0 + s2 * 12, cyp + 19]], { w: 2.2, col: C.inkSlate, a: 0.55 * buzz, seed: 364 + i }, 1, bf);
    }
  }
}
function officeMan(ctx, t, bf, rv) {
  const R0 = (a, b) => ss(a, b, rv);
  const head = [300, 640];
  const turn = key(t, [[17.8, 0], [18.3, 0.12], [19.6, 0.1]]);
  wetFill(ctx, [[160, 800], [180, 750], [230, 722], [285, 712], [316, 712], [370, 720], [420, 744], [446, 790], [452, 905], [156, 905]], C.shirt, 0.55 * R0(0.1, 0.6), 370, { edge: 3 });
  ink(ctx, [[285, 712], [230, 722], [180, 750], [160, 800], [150, 900]], { w: 9, minw: 0.3, col: C.inkCool, seed: 371 }, R0(0.05, 0.35), bf);
  ink(ctx, [[316, 712], [370, 720], [420, 744], [446, 790], [452, 900]], { w: 9, minw: 0.3, col: C.inkCool, seed: 372 }, R0(0.07, 0.37), bf);
  ink(ctx, [[300, 720], [304, 800], [300, 880]], { w: 2.6, col: C.inkSlate, a: 0.6, seed: 373 }, R0(0.2, 0.5), bf);
  const typ = (s0) => [Math.sin(t * 17 + s0) * 4, Math.abs(Math.sin(t * 13 + s0 * 2)) * -5];
  const tl = typ(0), lh = [480 + tl[0], 828 + tl[1]];
  const le = ik2(190, 760, lh[0], lh[1], 150, 180, -1);
  limb(ctx, [190, 760], [le.ex, le.ey], 46, 34, C.shirt, 0.55, 1, 374, R0(0.1, 0.4), bf);
  limb(ctx, [le.ex, le.ey], [le.wx, le.wy], 32, 24, C.shirt, 0.5, 1, 377, R0(0.15, 0.45), bf);
  const tr = typ(1.3);
  let rh = [640 + tr[0], 828 + tr[1]], mode = 'type';
  const pats = [14.72, 15.28, 15.7];
  if (t > 14.55 && t < 16.2) {
    const reach = ss(14.55, 14.7, t) * (1 - ss(15.9, 16.15, t));
    let dip = 0; for (const p of pats) dip += Math.exp(-Math.pow((t - p - 0.04) / 0.06, 2)) * 20;
    rh = lerp2(rh, [700, 800 + dip], reach); if (reach > 0.5) mode = 'pat';
  }
  if (t > 18.55) {
    const up = E.out3(inv(18.55, 18.85, t)), shake = Math.sin(t * 9) * 3 * ss(18.85, 19.0, t);
    rh = lerp2(rh, [452 + shake, 540], up); if (up > 0.6) mode = 'finger';
  }
  const re = ik2(420, 755, rh[0], rh[1], 150, 175, 1);
  limb(ctx, [420, 755], [re.ex, re.ey], 46, 34, C.shirt, 0.55, 1, 380, R0(0.12, 0.42), bf);
  limb(ctx, [re.ex, re.ey], [re.wx, re.wy], 32, 24, C.shirt, 0.5, 1, 383, R0(0.15, 0.45), bf);
  const hand = (x, y, m, seed) => {
    if (m === 'finger') {
      wetFill(ctx, ellipsePts(x, y - 4, 24, 21, 14), C.skin, 0.5, seed, { edge: 1.5, rim: 0.3 });
      ink(ctx, ellipsePts(x, y - 4, 24, 21, 18, 0.3, 0.3 + Math.PI * 2.05), { w: 6, minw: 0.5, col: C.inkCool, seed: seed + 1 }, 1, bf);
      wetFill(ctx, [[x - 16, y - 18], [x - 15, y - 86], [x + 1, y - 86], [x + 1, y - 18]], C.skin, 0.48, seed + 3, { edge: 1, rim: 0 });
      ink(ctx, [[x - 16, y - 20], [x - 16, y - 66], [x - 8, y - 88]], { w: 6, minw: 0.4, col: C.inkCool, seed: seed + 2 }, 1, bf);
      ink(ctx, [[x - 8, y - 88], [x + 1, y - 66], [x + 2, y - 24]], { w: 5, minw: 0.4, col: C.inkCool, seed: seed + 4 }, 1, bf);
      ink(ctx, [[x + 20, y - 8], [x + 30, y - 22], [x + 24, y - 34]], { w: 5, minw: 0.3, col: C.inkCool, seed: seed + 5 }, 1, bf);
    } else if (m === 'pat') {
      wetFill(ctx, ellipsePts(x, y, 28, 12, 14), C.skin, 0.45, seed, { edge: 1.5, rim: 0.3 });
      ink(ctx, [[x - 32, y + 2], [x - 6, y - 11], [x + 28, y - 6], [x + 36, y + 4]], { w: 6, minw: 0.4, col: C.inkCool, seed: seed + 1 }, 1, bf);
      ink(ctx, [[x - 26, y + 9], [x + 30, y + 10]], { w: 3, minw: 0.4, col: C.inkCool, seed: seed + 2 }, 1, bf);
    } else {
      wetFill(ctx, ellipsePts(x, y, 15, 10, 12), C.skin, 0.42 * R0(0.2, 0.6), seed, { edge: 1.5, rim: 0.3 });
      ink(ctx, ellipsePts(x, y, 15, 10, 14), { w: 4, minw: 0.6, col: C.inkCool, seed: seed + 1 }, R0(0.2, 0.5), bf);
    }
  };
  hand(le.wx, le.wy, 'type', 386);
  hand(re.wx, re.wy, mode, 390);
  wetFill(ctx, ellipsePts(head[0], head[1], 52, 62, 36, 0, Math.PI * 2, turn), C.skin, 0.3 * R0(0.05, 0.4), 395, { edge: 1.5, rim: 0 });
  wetFill(ctx, ellipsePts(head[0], head[1] - 8, 54, 58, 30, Math.PI * 0.92, Math.PI * 2.08, turn).concat([[head[0] + 40, head[1] + 30], [head[0] - 40, head[1] + 30]]), C.inkSlate, 0.55 * R0(0.1, 0.5), 396, { edge: 2, rim: 0 });
  ink(ctx, ellipsePts(head[0], head[1], 52, 62, 44, 1.8, 1.8 + Math.PI * 2.1, turn), { w: 7, minw: 0.3, col: C.inkCool, seed: 397 }, R0(0, 0.3), bf);
  ink(ctx, [[286, 700], [288, 724]], { w: 4, col: C.inkCool, seed: 398 }, R0(0.1, 0.3), bf);
  ink(ctx, [[316, 700], [314, 724]], { w: 4, col: C.inkCool, seed: 399 }, R0(0.1, 0.3), bf);
}
function drawOffice(ctx, t, shot) {
  const O = WORLD.office, clock = t - 14.45, bf = Math.floor(t * 12);
  let cam;
  if (shot === 'F3') { const u = E.out3(inv(17.78, 18.4, t)); cam = [lerp(460, 450, u), lerp(690, 672, u), lerp(1.55, 1.6, u) + 0.02 * (t - 17.78)]; }
  else { const u = E.inOut2(inv(14.45, 16.45, t)); cam = [lerp(540, 532, u), lerp(770, 760, u), lerp(1.13, 1.16, u)]; }
  setCam(ctx, cam);
  ctx.globalCompositeOperation = 'multiply';
  drawWashes(ctx, O.w, clock);
  ctx.save(); ctx.globalCompositeOperation = 'screen'; glow(ctx, 638, 662, 340, '#d8ecf6', 0.4 * ss(0.2, 0.7, clock)); ctx.restore();
  ctx.save(); ctx.beginPath(); polyPath(ctx, OF_SCREEN); ctx.clip();
  const scroll = (t - 14.45) * 60 + Math.max(0, t - 15.9) * 70;
  for (let r = -1; r < 11; r++) {
    const idx = Math.floor(scroll / 26) + r, y = 560 + r * 26 - (scroll % 26);
    const n = 2 + Math.floor(hash1(idx, 1) * 3);
    let x = 512;
    for (let i = 0; i < n; i++) { const len = 30 + hash1(idx * 7 + i, 2) * 70; ink(ctx, [[x, y], [x + len, y]], { w: 4, minw: 0.7, col: C.inkSlate, a: 0.7, seed: 900 + ((idx * 7 + i) & 1023), boil: 0.4 }, ss(0.3, 0.6, clock), bf); x += len + 14; }
  }
  const sa = t * 5.5;
  ink(ctx, ellipsePts(744, 576, 16, 16, 24, sa, sa + 4.6), { w: 4, minw: 0.3, col: C.inkCool, seed: 920 }, ss(0.4, 0.6, clock), bf);
  ctx.restore();
  drawStrokes(ctx, O.s, clock, bf);
  clockHands(ctx, 880, 330, 70, officeTime(t), bf, 0.6, clock);
  const adds = [15.95, 16.5, 17.2];
  let n = 3; for (const a of adds) if (t > a) n++;
  for (let i = 0; i < n; i++) {
    const drop = i >= 3 ? 1 - E.out3(inv(adds[i - 3], adds[i - 3] + 0.22, t)) : 0;
    const y = 796 - i * 7 - drop * 60, x = 852 + hash1(i, 3) * 10 - 6;
    const q = [[x, y], [x + 110, y - 5], [x + 124, y + 6], [x + 14, y + 11]];
    wetFill(ctx, q, '#e6ecef', 0.5, 930 + i, { edge: 1, rim: 0.5 });
    ink(ctx, [...q, q[0]], { w: 2.2, col: C.inkSlate, raw: true, seed: 940 + i }, ss(0.3, 0.6, clock), bf);
  }
  for (let k = 0; k < 2; k++) {
    const ph = (t * 0.7 + k * 0.5) % 1, y0 = 730 - ph * 70;
    ink(ctx, [[392 + k * 14, y0], [386 + k * 14 + Math.sin(t * 3 + k) * 6, y0 - 22], [396 + k * 14, y0 - 44]], { w: 2.4, minw: 0.2, col: C.slate, a: 0.55 * Math.sin(Math.PI * ph), seed: 960 + k }, ss(0.4, 0.7, clock), bf);
  }
  const lit = Math.max(ss(14.62, 14.7, t) * (1 - ss(16.0, 16.3, t)), ss(17.9, 18.05, t));
  phone(ctx, PHONE, lit * ss(0.1, 0.3, clock), t, bf);
  officeMan(ctx, t, bf, clock);
}
function buildClock() {
  const s = [], w = [];
  const k = { col: C.inkCool };
  L(s, ellipsePts(540, 650, 300, 300, 80), { ...k, w: 12, t0: 0.0, dur: 0.45, boil: 0.7 });
  L(s, ellipsePts(540, 650, 272, 272, 76), { col: C.inkSlate, w: 4, t0: 0.08, dur: 0.4, boil: 0.6 });
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2, major = i % 5 === 0, r0 = major ? 214 : 240;
    L(s, [[540 + Math.cos(a) * r0, 650 + Math.sin(a) * r0], [540 + Math.cos(a) * 258, 650 + Math.sin(a) * 258]], { ...k, w: major ? 9 : 2.6, minw: 0.7, t0: 0.15 + i * 0.004, dur: 0.12, boil: 0.6 });
  }
  L(s, [[40, 1120], [1050, 1116]], { col: C.inkCool, w: 6, t0: 0.2, sharp: true, boil: 0.5 });
  L(s, [[40, 1146], [1050, 1142]], { col: C.inkSlate, w: 2.4, t0: 0.26, sharp: true, boil: 0.5 });
  WS(w, { poly: [[30, 190], [1050, 190], [1050, 1124], [30, 1124]], col: C.grey, a: 0.32, edge: 40, origin: [540, 650], seed: 501, t0: 0.0, dur: 0.8, rim: 0.4 });
  WS(w, { blobs: [[540, 650, 300, 300]], holes: [ellipsePts(540, 650, 272, 272, 64).slice(0, -1)], col: C.inkSlate, a: 0.45, edge: 2.5, seed: 503, t0: 0.05, dur: 0.5 });
  WS(w, { blobs: [[540, 650, 272, 272]], col: '#c8d2d9', a: 0.28, edge: 2.5, origin: [470, 560], seed: 504, t0: 0.1, dur: 0.6 });
  WS(w, { blobs: [[560, 990, 260, 30]], col: C.slate, a: 0.25, edge: 12, seed: 505, t0: 0.3, dur: 0.6, rim: 0 });
  WS(w, { poly: [[30, 1118], [1050, 1114], [1050, 1420], [30, 1420]], col: C.slate, a: 0.32, edge: 26, origin: [540, 1130], seed: 506, t0: 0.15, dur: 0.7, grad: [[540, 1150], [540, 1430]] });
  return { s, w };
}
function drawClock(ctx, t) {
  const K = WORLD.clock, clock = t - 16.45, bf = Math.floor(t * 12);
  setCam(ctx, [540, 800 - 8 * clock, 1.05 + 0.025 * clock]);
  ctx.globalCompositeOperation = 'multiply';
  drawWashes(ctx, K.w, clock);
  glow(ctx, 1000, 1000, 380, C.indigo, 0.14 * ss(0.2, 0.8, clock));
  drawStrokes(ctx, K.s, clock, bf);
  const d = Math.max(0, t - 16.45);
  clockHands(ctx, 540, 650, 272, officeTime(16.45) + d * 0.35 + d * d * 0.22, bf, 1.5, clock, 3, 0.16 + 0.1 * d);
  const sa = d * 7 - Math.PI / 2;
  ink(ctx, [[540 - Math.cos(sa) * 40, 650 - Math.sin(sa) * 40], [540 + Math.cos(sa) * 250, 650 + Math.sin(sa) * 250]], { w: 3.4, minw: 0.6, col: C.slate, seed: 520 }, ss(0.35, 0.6, clock), bf);
  const lit = ss(16.9, 17.0, t) * (0.75 + 0.25 * Math.sin(t * 6));
  phone(ctx, [[480, 1170], [600, 1166], [610, 1204], [490, 1208]], lit * ss(0.3, 0.5, clock), t, bf);
}

// ======================================================================================
// PAGES, TRANSITIONS, CAPTIONS, BRAND
// ======================================================================================
function beginPage(ctx) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; ctx.filter = 'none';
  ctx.clearRect(0, 0, W, H); ctx.drawImage(PAPERS.paper, 0, 0);
}
function endPage(ctx) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
  ctx.globalCompositeOperation = 'source-over'; ctx.drawImage(PAPERS.plate, 0, 0);
  ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(PAPERS.tooth, 0, 0);
  ctx.globalCompositeOperation = 'destination-in'; ctx.drawImage(PAPERS.paper, 0, 0);
  ctx.globalCompositeOperation = 'source-over';
}
function coverTitle(ctx) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'source-over';
  ctx.save(); ctx.translate(540, 1360); ctx.scale(1, 0.42);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 520);
  g.addColorStop(0, 'rgba(244,234,214,0.88)'); g.addColorStop(0.6, 'rgba(244,234,214,0.62)'); g.addColorStop(1, 'rgba(244,234,214,0)');
  ctx.fillStyle = g; ctx.fillRect(-540, -520, 1080, 1040); ctx.restore();
  ctx.direction = 'rtl'; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.font = `400 60px ${FONT}`; ctx.fillStyle = C.red; ctx.fillText(D.series, 540, 1240);
  let fs = 180; ctx.font = `700 ${fs}px ${FONT}`;
  while (ctx.measureText(D.title).width > 880 && fs > 90) { fs -= 4; ctx.font = `700 ${fs}px ${FONT}`; }
  ctx.globalCompositeOperation = 'multiply';
  ctx.filter = 'blur(2.5px)'; ctx.fillStyle = 'rgba(58,35,20,0.35)'; ctx.fillText(D.title, 542, 1408);
  ctx.filter = 'none'; ctx.fillStyle = C.title; ctx.fillText(D.title, 540, 1404);
  ink(ctx, [[318, 1456], [430, 1448], [540, 1450], [650, 1447], [764, 1454]], { w: 7, minw: 0.12, ta: 0.3, tb: 0.4, col: C.red, a: 0.85, seed: 777, boil: 0 }, 1, 0);
  ctx.fillStyle = rgba(C.red, 0.9); ctx.beginPath(); ctx.moveTo(540, 1438); ctx.lineTo(550, 1450); ctx.lineTo(540, 1462); ctx.lineTo(530, 1450); ctx.closePath(); ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
  ctx.font = '500 42px Tajawal'; ctx.fillStyle = '#5a3a22'; ctx.fillText(D.credit, 540, 1530);
}
function renderPage(pg, id, t) {
  const ctx = pg.getContext('2d');
  beginPage(ctx);
  if (id === 'cover' || id === 'A' || id === 'D' || id === 'G') drawForge(ctx, t, id);
  else if (id === 'C') drawWindow(ctx, t);
  else if (id === 'E') drawOutside(ctx, t);
  else if (id === 'F1' || id === 'F3') drawOffice(ctx, t, id);
  else if (id === 'F2') drawClock(ctx, t);
  endPage(ctx);
  if (id === 'cover') coverTitle(ctx);
  if (id === 'E' && t < 13.6) {
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'source-atop';
    ctx.fillStyle = rgba('#fff3d2', 0.9 * (1 - E.out2(inv(13.0, 13.6, t)))); ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'source-over';
  }
  return pg;
}
function washReveal(ctx, outPg, inPg, cxy, R0, seed, rimCol, tintCol, tint, phase) {
  ctx.drawImage(outPg, 0, 0);
  const pts = blobPts(cxy[0], cxy[1], R0, seed, 0.16, 200, phase);
  ctx.save(); ctx.beginPath(); polyPath(ctx, pts); ctx.clip(); ctx.drawImage(inPg, 0, 0);
  if (tint > 0) { ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = rgba(tintCol, tint); ctx.fillRect(0, 0, W, H); }
  ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'multiply';
  ctx.strokeStyle = rgba(rimCol, 0.3); ctx.lineWidth = 34; ctx.filter = 'blur(10px)'; ctx.beginPath(); polyPath(ctx, pts); ctx.stroke();
  ctx.filter = 'none'; ctx.strokeStyle = rgba(rimCol, 0.65); ctx.lineWidth = 5; ctx.beginPath(); polyPath(ctx, pts); ctx.stroke();
  ctx.restore();
}
function fallingDrop(ctx, t) {
  const u = inv(14.3, 14.42, t), y = lerp(200, 700, E.in2(u));
  ctx.save(); ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = rgba(C.indigo, 0.95); ctx.beginPath(); ctx.ellipse(540, y, 13, 18 + 10 * u, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(C.indigo, 0.25); ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(540, y - 20); ctx.lineTo(540, y - 90 * u); ctx.stroke();
  ctx.restore();
}
function captionsAndBrand(ctx, t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; ctx.filter = 'none';
  const bf = Math.floor(t * 12);
  if (t >= 0.9) {
    const a = ss(0.9, 1.0, t);
    ctx.font = '600 25px Montserrat'; ctx.direction = 'ltr'; ctx.textAlign = 'left';
    const tw = ctx.measureText(D.handle).width, lw = 46, w0 = 14 + lw + 11 + tw + 20, h0 = 60, x0 = 540 - w0 / 2, y0 = 48;
    ctx.globalAlpha = a;
    ctx.fillStyle = 'rgba(247,239,224,0.95)'; ctx.beginPath(); ctx.roundRect(x0, y0, w0, h0, 30); ctx.fill();
    ctx.strokeStyle = 'rgba(58,35,20,0.55)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(x0 + (hash1(bf, 3) - 0.5) * 0.8, y0 + (hash1(bf, 4) - 0.5) * 0.8, w0, h0, 30); ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.arc(x0 + 14 + lw / 2, y0 + h0 / 2, lw / 2, 0, 7); ctx.clip(); ctx.drawImage(LOGO, x0 + 14, y0 + (h0 - lw) / 2, lw, lw); ctx.restore();
    ctx.fillStyle = C.ink; ctx.textBaseline = 'middle'; ctx.fillText(D.handle, x0 + 14 + lw + 11, y0 + h0 / 2 + 1);
    ctx.globalAlpha = 1; ctx.textBaseline = 'alphabetic';
  }
  const g = GROUPS.find((gr) => t >= gr.t0 && t < gr.t1);
  if (!g) return;
  const ga = Math.min(ss(g.t0, g.t0 + 0.12, t), 1 - ss(g.t1 - 0.16, g.t1, t));
  ctx.save(); ctx.globalAlpha = ga; ctx.translate(540, CAP_BASE - 30); ctx.scale(1, 0.3);
  const pr = g.w / 2 + 120, grd = ctx.createRadialGradient(0, 0, 0, 0, 0, pr);
  grd.addColorStop(0, 'rgba(244,235,216,0.85)'); grd.addColorStop(0.62, 'rgba(244,235,216,0.7)'); grd.addColorStop(1, 'rgba(244,235,216,0)');
  ctx.fillStyle = grd; ctx.fillRect(-pr, -pr, 2 * pr, 2 * pr); ctx.restore();
  ctx.font = `700 ${g.fs}px ${FONT}`; ctx.direction = 'rtl'; ctx.textAlign = 'right'; ctx.textBaseline = 'alphabetic';
  let cur = -1; for (let i = 0; i < g.words.length; i++) if (t >= g.words[i].s) cur = i;
  const exitBlur = ss(g.t1 - 0.16, g.t1, t) * 6;
  for (let i = 0; i < g.words.length; i++) {
    const wd = g.words[i];
    if (t < wd.s) continue;
    const e = ss(wd.s, wd.s + 0.15, t), hl = i === cur && t < wd.e + 0.25;
    ctx.globalAlpha = ga * e;
    const bl = (1 - e) * 5 + exitBlur;
    ctx.filter = bl > 0.2 ? `blur(${bl.toFixed(2)}px)` : 'none';
    ctx.fillStyle = hl ? C.red : mixc('#9c8466', C.title, e);
    ctx.fillText(wd.w, g.x[i], CAP_BASE);
  }
  ctx.filter = 'none'; ctx.globalAlpha = 1;
}
// phrases of 2-5 words: break at full stops, after a run of a repeated word, before a clause start, max 5
function buildGroups(words, fontSize) {
  const out = []; let cur = [];
  const sentenceEnd = (w) => /[.!?؟]$/.test(w);
  const clauseStart = (w) => (/^و/.test(w) && w.length >= 4) || ['لم', 'ما', 'لا', 'لن', 'مش'].includes(w) || /^ف(ا|ل)/.test(w);
  for (let i = 0; i < words.length; i++) {
    const w = words[i], nx = words[i + 1];
    cur.push(w);
    let brk = sentenceEnd(w.w) || cur.length >= 5 || !nx;
    if (!brk && nx) {
      if (cur.length >= 2 && cur.every((c) => c.w === cur[0].w) && nx.w !== cur[0].w) brk = true;
      if (cur.length >= 3 && clauseStart(nx.w)) brk = true;
      if (cur.length >= 4) { let k = i + 1, rest = 0; while (k < words.length) { rest++; if (sentenceEnd(words[k].w)) break; k++; } if (rest <= 4) brk = true; }
    }
    if (brk) { out.push(cur); cur = []; }
  }
  const ctx = mkCanvas(10, 10).getContext('2d');
  return out.map((ws, i) => {
    let fs = fontSize; ctx.font = `700 ${fs}px ${FONT}`;
    const width = () => { const sp = ctx.measureText(' ').width; return ws.reduce((a, w) => a + ctx.measureText(w.w).width, 0) + sp * (ws.length - 1); };
    while (width() > 850 && fs > 60) { fs -= 2; ctx.font = `700 ${fs}px ${FONT}`; }
    const sp = ctx.measureText(' ').width, tw = width();
    let x = 540 + tw / 2; const xs = [];
    for (const w of ws) { xs.push(x); x -= ctx.measureText(w.w).width + sp; }
    const next = out[i + 1];
    const t0 = Math.max(D.cover, ws[0].s - 0.06);
    const t1 = next ? Math.min(next[0].s - 0.04, ws[ws.length - 1].e + 1.4) : D.duration + 1;
    return { words: ws, x: xs, fs, w: tw, t0, t1, text: ws.map((w) => w.w).join(' ') };
  });
}

// ---------------- the shot list ----------------
function renderAt(t) {
  t = clamp(t, 0, D.duration);
  const ctx = cx;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; ctx.filter = 'none';
  ctx.fillStyle = DESK; ctx.fillRect(0, 0, W, H);
  if (t < 0.85) ctx.drawImage(renderPage(pgA, 'cover', t), 0, 0);
  else if (t < 1.45) pageTurn(ctx, renderPage(pgA, 'cover', t), renderPage(pgB, 'A', t), E.inOut2(inv(0.85, 1.45, t)));
  else if (t < 5.1) ctx.drawImage(renderPage(pgA, 'A', t), 0, 0);
  else if (t < 6.62) ctx.drawImage(renderPage(pgA, 'C', t), 0, 0);
  else if (t < 7.25) {
    const u = inv(6.62, 7.25, t);
    washReveal(ctx, renderPage(pgA, 'C', t), renderPage(pgB, 'D', t), [582, 494], 30 + 1700 * E.inOut2(u), 71, C.gold, C.goldL, 0.55 * (1 - u), u * 2);
  } else if (t < 13.0) ctx.drawImage(renderPage(pgA, 'D', t), 0, 0);
  else if (t < 14.3) ctx.drawImage(renderPage(pgA, 'E', t), 0, 0);
  else if (t < 15.02) {
    const outPg = renderPage(pgA, 'E', t);
    if (t < 14.42) { ctx.drawImage(outPg, 0, 0); fallingDrop(ctx, t); }
    else { const u = inv(14.42, 15.02, t); washReveal(ctx, outPg, renderPage(pgB, 'F1', t), [540, 700], 18 + 1500 * E.out3(u), 91, C.indigo, C.indigo, 0.7 * (1 - E.out2(u)), u * 3); }
  } else if (t < 16.45) ctx.drawImage(renderPage(pgA, 'F1', t), 0, 0);
  else if (t < 17.78) ctx.drawImage(renderPage(pgA, 'F2', t), 0, 0);
  else if (t < 19.55) ctx.drawImage(renderPage(pgA, 'F3', t), 0, 0);
  else if (t < 20.2) pageTurn(ctx, renderPage(pgA, 'F3', t), renderPage(pgB, 'G', t), E.inOut2(inv(19.55, 20.2, t)));
  else {
    const pg = renderPage(pgA, 'G', t), k = lerp(1, 0.93, E.inOut2(inv(20.4, 22.62, t))), q = (1 - k) / 0.07;
    ctx.save();
    ctx.shadowColor = 'rgba(10,6,3,0.55)'; ctx.shadowBlur = 40 * q; ctx.shadowOffsetY = 12 * q;
    ctx.setTransform(k, 0, 0, k, (W - W * k) / 2, (H - H * k) / 2 - 10 * q);
    ctx.drawImage(pg, 0, 0);
    ctx.restore();
  }
  const fr = Math.round(t * 30), gt = PAPERS.grains[fr % 3];
  ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.globalAlpha = 0.22;
  const pat = ctx.createPattern(gt, 'repeat'); pat.setTransform(new DOMMatrix([1, 0, 0, 1, Math.floor(hash1(fr, 1) * 256), Math.floor(hash1(fr, 2) * 256)]));
  ctx.fillStyle = pat; ctx.fillRect(0, 0, W, H); ctx.restore();
  captionsAndBrand(ctx, t);
}

async function init() {
  const q = new URLSearchParams(location.search);
  const dataPath = q.get('data');
  if (!dataPath) throw new Error('cine_ink_watercolor.html needs ?data=<render_data.json>');
  D = await (await fetch('/' + dataPath)).json();
  const specs = [[`700 80px ${FONT}`, D.title + ' ' + D.words.map((w) => w.w).join(' ')], [`400 60px ${FONT}`, D.series], ['500 42px Tajawal', D.credit], ['600 25px Montserrat', D.handle]];
  await Promise.all(specs.map(([f, s]) => document.fonts.load(f, s)));
  for (const [f, txt] of specs) R.fontsOk[f] = document.fonts.check(f, txt);
  LOGO = new Image(); LOGO.src = 'brand/without_riyaa_logo_round.png'; await LOGO.decode();
  cv = document.getElementById('c'); cx = cv.getContext('2d');
  pgA = mkCanvas(W, H); pgB = mkCanvas(W, H);
  TAU = buildTau();
  PAPERS = makePaper(5);
  WORLD.forge = buildForge();
  WORLD.window = buildWindow();
  WORLD.outside = buildOutside();
  WORLD.office = buildOffice();
  WORLD.clock = buildClock();
  GROUPS = buildGroups(D.words, CAP_FS);
  for (const g of GROUPS) { if (g.w > 864) R.warnings.push('caption too wide: ' + g.text); }
  R.groups = GROUPS.map((g) => g.text + ' @' + g.fs);
  renderAt(0);
  R.ready = true;
}
init().catch((e) => { console.error(e); R.warnings.push(String(e)); });
