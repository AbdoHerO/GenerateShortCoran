// «خيال الظل» jointed cut-leather puppets: generic, faceless men in profile (a plain head with no eye hole, no nose,
// no mouth). Translucent coloured panels are filled with 'multiply' over the lit cloth; the punched holes are
// sub-paths filled 'evenodd', so the lamp shines through them. Joints are grommets (a dark ring with a pin hole).
// The rig works in puppet space: origin at the hip, +x forward, -y up, scale 1 (about 760 px tall).
import { TAU, clamp, crPath, poly, limb, dot, almond, star, rosette, rrect } from './cine_shadow_play_lib.js';

export const BONES = { thigh: 180, shin: 170, upper: 150, fore: 136, ankle: 24, shoulder: [6, -226], neck: [10, -238] };
export const HAMMER = { L: 150, half: 38, thick: 20 }; // grip to head centre, half the head's length, half its thickness

const P2 = () => new Path2D();
const HEAD = { cx: 8, cy: -72, rx: 40, ry: 48 };
function headPath() { const p = P2(); p.ellipse(HEAD.cx, HEAD.cy, HEAD.rx, HEAD.ry, 0, 0, TAU); return p; }
// the neck: its top edge follows the chin curve (no seam inside the face); its sides are stroked separately
function neckPath() {
  const p = P2(), top = [];
  for (let x = 16; x >= -12; x -= 4) top.push([x, HEAD.cy + HEAD.ry * Math.sqrt(1 - ((x - HEAD.cx) / HEAD.rx) ** 2) - 0.5]);
  p.moveTo(-14, 8); p.lineTo(16, 6); top.forEach(([x, y]) => p.lineTo(x, y)); p.closePath();
  return p;
}
const NECK_SIDES = (() => { const p = P2(); p.moveTo(-14, 8); p.lineTo(-12, -33); p.moveTo(16, 6); p.lineTo(16, -28); return p; })();

function ik(ax, ay, tx, ty, l1, l2, bend) {
  let dx = tx - ax, dy = ty - ay, d = Math.hypot(dx, dy);
  if (d < 1e-6) { dx = 0; dy = 1; d = 1; }
  const dd = clamp(d, Math.abs(l1 - l2) + 0.5, l1 + l2 - 0.5);
  const base = Math.atan2(dy, dx);
  const a = base + bend * Math.acos(clamp((l1 * l1 + dd * dd - l2 * l2) / (2 * l1 * dd), -1, 1));
  return { j: [ax + Math.cos(a) * l1, ay + Math.sin(a) * l1], e: [ax + (dx / d) * dd, ay + (dy / d) * dd] };
}
const rot = (v, a) => [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)];
const segAng = (a, b) => Math.atan2(-(b[0] - a[0]), b[1] - a[1]); // rotation that lays a part's +y axis from a to b

// ---------------------------------------------------------------- part shapes
function smithParts() {
  const thigh = crPath(P2(), [[-34, -14], [-6, -30], [30, -22], [42, 40], [36, 120], [26, 178], [0, 196], [-26, 182], [-38, 110], [-42, 30]]);
  dot(thigh, 0, 52, 4.6); dot(thigh, 2, 102, 4.6); dot(thigh, 2, 150, 4);
  almond(thigh, -17, 78, 18, 4, Math.PI / 2); almond(thigh, 18, 126, 18, 4, Math.PI / 2); almond(thigh, -16, 128, 14, 3.5, Math.PI / 2);
  const shin = limb(P2(), 170, 50, 34);
  dot(shin, 0, 42, 3.6); dot(shin, 0, 80, 3.6); dot(shin, 0, 116, 3.2);
  const cuff = rrect(P2(), -22, 138, 44, 30, 9);
  for (let x = -12; x <= 12; x += 12) dot(cuff, x, 153, 2.6);
  const foot = crPath(P2(), [[-20, -10], [14, -12], [44, -2], [72, 8], [96, 0, 1], [88, 16], [60, 26], [-12, 26], [-26, 14]]);
  dot(foot, 30, 12, 2.6); dot(foot, 46, 14, 2.6);
  const torso = crPath(P2(), [[-10, -250], [16, -240], [38, -214], [50, -168], [48, -110], [40, -52], [42, -18, 1], [-44, -14, 1], [-48, -110], [-46, -190], [-32, -236]]);
  rosette(torso, 2, -170, 24);
  for (let y = -130; y <= -70; y += 15) dot(torso, 2, y, 3.2);
  almond(torso, -26, -122, 22, 5, Math.PI / 2); almond(torso, -26, -72, 22, 5, Math.PI / 2);
  const skirt = crPath(P2(), [[-44, -26, 1], [42, -30, 1], [48, 10], [58, 64], [66, 112, 1], [20, 118], [-24, 116], [-62, 110, 1], [-54, 52], [-46, 0]]);
  for (let x = -44; x <= 52; x += 14) dot(skirt, x, 98, 3.4);
  for (let x = -38; x <= 46; x += 14) dot(skirt, x + 7, 80, 2.2);
  almond(skirt, -28, 40, 22, 5, Math.PI / 2); almond(skirt, 26, 36, 22, 5, Math.PI / 2);
  const sash = crPath(P2(), [[-48, -38], [0, -43], [48, -40], [50, -6], [0, -3], [-48, -2]]);
  for (let x = -36; x <= 36; x += 12) dot(sash, x, -21, 2.8);
  const apron = crPath(P2(), [[0, -214], [40, -210], [54, -150], [60, -60], [66, 60], [72, 190, 1], [24, 198], [-18, 192, 1], [-22, 80], [-18, -20], [-8, -120]]);
  star(apron, 24, 46, 22, 10, 8, Math.PI / 8); dot(apron, 24, 46, 3.5);
  rosette(apron, 22, -132, 15);
  for (const [x, y] of [[46, -96], [52, -46], [56, 4], [60, 100], [63, 150], [-6, -60], [-10, 10], [-12, 110]]) dot(apron, x, y, 3);
  for (let x = -6; x <= 62; x += 14) dot(apron, x, 180, 3);
  const neck = neckPath();
  const head = headPath();
  // the turban sits on the crown: its lower edge stays above the face
  const turban = crPath(P2(), [[-46, -100], [-44, -130], [-22, -156], [10, -164], [40, -152], [56, -126], [52, -106], [26, -110], [0, -112], [-26, -108]]);
  const tail = crPath(P2(), [[-46, -110], [-66, -96], [-72, -66], [-62, -54], [-52, -82]]);
  const upper = limb(P2(), 150, 46, 36);
  dot(upper, 0, 42, 3.6); dot(upper, 0, 76, 3.6);
  const roll = rrect(P2(), -21, 106, 42, 24, 9);
  for (let x = -10; x <= 10; x += 10) dot(roll, x, 118, 2.4);
  const fore = limb(P2(), 136, 34, 26);
  return { thigh, shin, cuff, foot, torso, skirt, sash, apron, neck, head, turban, tail, upper, roll, fore, ...hands() };
}
function modernParts() {
  const thigh = crPath(P2(), [[-30, -12], [0, -24], [28, -14], [30, 80], [24, 176], [0, 190], [-24, 176], [-30, 80]]);
  for (let y = 30; y <= 150; y += 24) dot(thigh, 16, y, 2);
  const shin = limb(P2(), 170, 44, 34);
  for (let y = 26; y <= 146; y += 24) dot(shin, 12, y, 2);
  const cuff = null;
  const foot = crPath(P2(), [[-20, -8], [20, -10], [60, 0], [84, 10], [88, 24, 1], [-18, 25, 1], [-26, 12]]);
  const torso = crPath(P2(), [[-8, -250], [18, -240], [40, -212], [48, -166], [46, -110], [40, -50], [42, 0], [42, 16, 1], [-42, 18, 1], [-44, -40], [-46, -120], [-44, -196], [-30, -236]]);
  for (let y = -205; y <= -25; y += 30) dot(torso, 32, y, 2.4);
  for (const [x, y] of [[2, -176], [18, -176], [2, -160], [18, -160]]) poly(torso, [[x - 3, y - 3], [x + 3, y - 3], [x + 3, y + 3], [x - 3, y + 3]]);
  for (let y = -200; y <= -40; y += 32) for (let x = -34; x <= -10; x += 12) dot(torso, x, y, 1.6);
  const sash = rrect(P2(), -44, 0, 88, 15, 3); poly(sash, [[22, 3], [32, 3], [32, 12], [22, 12]]);
  const apron = null;
  const neck = neckPath();
  const collar = crPath(P2(), [[-10, -6], [20, 2], [26, 18], [2, 10], [-14, 10]]);
  const head = headPath();
  // short hair on the crown and the back of the head only (behind the head's back edge, above the face)
  const turban = crPath(P2(), [[-44, -84], [-46, -114], [-28, -134], [4, -140], [34, -132], [50, -112], [42, -110], [12, -116], [-16, -112], [-31, -98]]);
  const tail = null;
  const upper = limb(P2(), 150, 44, 36);
  for (let y = 30; y <= 120; y += 30) dot(upper, -8, y, 1.8);
  const roll = null;
  const fore = limb(P2(), 136, 36, 30);
  const sleeve = rrect(P2(), -17, 112, 34, 22, 5);
  return { thigh, shin, cuff, foot, torso, sash, apron, neck, collar, head, turban, tail, upper, roll, fore, sleeve, ...hands() };
}
function hands() {
  return {
    fist: crPath(P2(), [[-15, -4], [12, -6], [20, 10], [18, 30], [4, 40], [-12, 36], [-20, 18]]),
    open: crPath(P2(), [[-14, -4], [12, -6], [17, 16], [14, 44], [2, 54], [-10, 48], [-17, 22]]),
    point: crPath(P2(), [[-15, -4], [12, -6], [19, 12], [14, 28], [8, 34], [8, 72], [3, 78], [-3, 73], [-4, 40], [-14, 34], [-19, 16]]),
  };
}
function hammerPath() {
  const handle = rrect(P2(), -24, -6, HAMMER.L - 10, 12, 5);
  dot(handle, 20, 0, 2.2); dot(handle, 44, 0, 2.2);
  const head = rrect(P2(), HAMMER.L - HAMMER.thick, -HAMMER.half, HAMMER.thick * 2, HAMMER.half * 2, 5);
  dot(head, HAMMER.L, -18, 3); dot(head, HAMMER.L, 0, 3); dot(head, HAMMER.L, 18, 3);
  const band = rrect(P2(), HAMMER.L - 36, -8, 12, 16, 3);
  return { handle, head, band };
}
const grommet = (() => { const p = P2(); dot(p, 0, 0, 7.5); dot(p, 0, 0, 2.6); return p; })();

export const LOOKS = {
  smith: { parts: null, edge: '#240E06', a: 0.93, c: { tunic: '#C2341E', legs: '#1F7A6E', skin: '#E6A55A', hat: '#F2DCA4', stripe: '#A8301A', sash: '#EAA826', apron: '#4A230F', shoe: '#331708', cuff: '#EAA826' } },
  modern: { parts: null, edge: '#161B20', a: 0.92, c: { tunic: '#8C99A6', legs: '#3E4752', skin: '#BFA88E', hat: '#2E3238', stripe: '#2E3238', sash: '#22272D', apron: '#000', shoe: '#1E2328', cuff: '#6E7B88' } },
};
let HAM = null;
export function buildPuppets() {
  LOOKS.smith.parts = smithParts();
  LOOKS.modern.parts = modernParts();
  HAM = hammerPath();
}

// P: { look, x, y (hip, world), sx (+1 faces right, -1 left), s (scale), lean, head, feet: [[x, y, ang], [x, y, ang]]
//      (world ankle points: back foot first), back / front: { p: [x, y] world wrist, mode, bend, dir (world angle) },
//      apron: 'worn' | null, hammer: { a (world angle grip->head) } | null, a (opacity 0..1) }
export function solve(P) {
  const k = P.sx * P.s;
  const toL = (w) => [(w[0] - P.x) / k, (w[1] - P.y) / P.s];
  const toW = (l) => [P.x + l[0] * k, P.y + l[1] * P.s];
  const lean = P.lean || 0;
  const sh = rot(BONES.shoulder, lean), nk = rot(BONES.neck, lean);
  const legs = P.feet.map((f) => { const a = toL(f); const r = ik(0, 0, a[0], a[1], BONES.thigh, BONES.shin, -1); return { knee: r.j, ankle: r.e, fa: f[2] || 0 }; });
  const arm = (h) => {
    const w = toL(h.p);
    const r = ik(sh[0], sh[1], w[0], w[1], BONES.upper, BONES.fore, h.bend ?? 1);
    const fdx = r.e[0] - r.j[0], fdy = r.e[1] - r.j[1], fl = Math.hypot(fdx, fdy) || 1;
    let hd = [fdx / fl, fdy / fl];
    if (h.dir != null) hd = [Math.cos(h.dir) * P.sx, Math.sin(h.dir)];
    const grip = [r.e[0] + hd[0] * 18, r.e[1] + hd[1] * 18];
    return { elbow: r.j, wrist: r.e, hd, grip, gripW: toW(grip), mode: h.mode || 'fist' };
  };
  const back = arm(P.back), front = arm(P.front);
  return { sh, nk, legs, back, front, toW, toL, shW: toW(sh), nkW: toW(nk), backW: toW(rot([-24, -196], lean)) };
}

// world point of the hammer's striking face for grip g and world angle a (s = puppet scale)
export function hammerFace(g, a, s) {
  return [g[0] + Math.cos(a) * HAMMER.L * s - Math.sin(a) * HAMMER.half * s, g[1] + Math.sin(a) * HAMMER.L * s + Math.cos(a) * HAMMER.half * s];
}

export function drawPuppet(ctx, P, J) {
  const look = LOOKS[P.look], C = look.c, Q = look.parts, A = P.a ?? 1;
  ctx.save();
  ctx.translate(P.x, P.y); ctx.scale(P.sx * P.s, P.s);
  ctx.globalCompositeOperation = 'multiply';
  ctx.lineJoin = 'round';
  const fill = (path, color, a = look.a) => {
    if (!path) return;
    ctx.globalAlpha = a * A; ctx.fillStyle = color; ctx.fill(path, 'evenodd');
    ctx.globalAlpha = 0.92 * A; ctx.strokeStyle = look.edge; ctx.lineWidth = 3; ctx.stroke(path);
  };
  const seg = (a, b, fn) => { ctx.save(); ctx.translate(a[0], a[1]); ctx.rotate(segAng(a, b)); fn(); ctx.restore(); };
  const pin = (p) => { ctx.save(); ctx.translate(p[0], p[1]); ctx.globalAlpha = 0.95 * A; ctx.fillStyle = look.edge; ctx.fill(grommet, 'evenodd'); ctx.restore(); };
  const arm = (h, isFront) => {
    seg(J.sh, h.elbow, () => { fill(Q.upper, C.tunic); fill(Q.roll, C.cuff); });
    seg(h.elbow, h.wrist, () => { fill(Q.fore, P.look === 'modern' ? C.tunic : C.skin); fill(Q.sleeve, C.cuff); });
    if (isFront && P.hammer) {
      const la = P.sx > 0 ? P.hammer.a : Math.PI - P.hammer.a;
      ctx.save(); ctx.translate(h.grip[0], h.grip[1]); ctx.rotate(la);
      fill(HAM.handle, '#8A5A30', 0.86); fill(HAM.band, '#2A1A12', 0.9); fill(HAM.head, '#2B1B12', 0.93);
      ctx.restore();
    }
    ctx.save(); ctx.translate(h.wrist[0], h.wrist[1]); ctx.rotate(Math.atan2(-h.hd[0], h.hd[1]));
    fill(Q[h.mode] || Q.fist, C.skin); ctx.restore();
    pin(h.elbow);
  };
  const leg = (L) => {
    seg([0, 0], L.knee, () => fill(Q.thigh, C.legs));
    seg(L.knee, L.ankle, () => { fill(Q.shin, C.legs); fill(Q.cuff, C.cuff); });
    ctx.save(); ctx.translate(L.ankle[0], L.ankle[1]); ctx.rotate(L.fa); fill(Q.foot, C.shoe); ctx.restore();
    pin(L.knee);
  };
  arm(J.back, false);
  leg(J.legs[0]);
  leg(J.legs[1]);
  if (Q.skirt) { ctx.save(); ctx.rotate((P.lean || 0) * 0.3); fill(Q.skirt, C.tunic); ctx.restore(); }
  ctx.save(); ctx.rotate(P.lean || 0);
  fill(Q.torso, C.tunic); fill(Q.sash, C.sash);
  if (P.apron === 'worn' && Q.apron) {
    fill(Q.apron, C.apron, 0.9);
    ctx.globalAlpha = 0.9 * A; ctx.strokeStyle = C.apron; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(2, -212); ctx.lineTo(-4, -246); ctx.moveTo(38, -208); ctx.lineTo(16, -250); ctx.moveTo(-18, -22); ctx.lineTo(-44, -30); ctx.stroke();
  }
  ctx.restore();
  ctx.save(); ctx.translate(J.nk[0], J.nk[1]); ctx.rotate((P.lean || 0) + (P.head || 0));
  ctx.globalAlpha = look.a * A; ctx.fillStyle = C.skin; ctx.fill(Q.neck);
  ctx.globalAlpha = 0.92 * A; ctx.strokeStyle = look.edge; ctx.lineWidth = 3; ctx.stroke(NECK_SIDES);
  fill(Q.collar, C.tunic);
  fill(Q.tail, C.hat); fill(Q.head, C.skin); fill(Q.turban, C.hat, P.look === 'modern' ? 0.92 : 0.8);
  if (P.look === 'smith') {
    ctx.globalAlpha = 0.75 * A; ctx.strokeStyle = C.stripe; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath();
    for (let k = 0; k < 3; k++) { ctx.moveTo(-40, -118 - 11 * k); ctx.quadraticCurveTo(6, -132 - 12 * k, 50, -118 - 11 * k); }
    ctx.stroke();
  }
  ctx.restore();
  arm(J.front, true);
  pin(J.sh);
  ctx.restore();
}

// rods: the thin control sticks rising from below the cloth (drawn in world space, soft: they sit off the screen)
export function rodLines(J, P, bottom) {
  const pts = [J.backW, J.front.gripW ? J.toW(J.front.wrist) : null];
  const tilt = [-0.1, 0.24];
  return pts.filter(Boolean).map((p, i) => [p, [p[0] + Math.tan(tilt[i] * P.sx) * (bottom - p[1]), bottom]]);
}

// world centre and radius of the head (rods are kept off it so nothing ever crosses the face)
export function headCircle(P, J) {
  const a = (P.lean || 0) + (P.head || 0);
  const lx = J.nk[0] + Math.cos(a) * HEAD.cx - Math.sin(a) * HEAD.cy, ly = J.nk[1] + Math.sin(a) * HEAD.cx + Math.cos(a) * HEAD.cy;
  return { c: J.toW([lx, ly]), r: (HEAD.ry + 16) * P.s };
}
