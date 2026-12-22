// «سينما ثنائية ونصف الأبعاد»: faceless painted figures (shaded robes, folds, readable silhouettes) and per-frame props.
// Faceless by construction: heads are smooth shaded volumes with a head-wrap or hair; no eyes, brows, nose or mouth
// is ever drawn. Rim light is added by the caller on the figure's own canvas (see rimPass in the main file).
import { TAU, clamp, lerp, rgba, mixc, blob, smoothPath, poly, rrect, n1 } from './cine_cinematic_25d_paint.js';

const rot = (v, a) => [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)];
const add = (a, b) => [a[0] + b[0], a[1] + b[1]];

export function ik(S, T, l1, l2, bend = 1) {
  const dx = T[0] - S[0], dy = T[1] - S[1], d0 = Math.hypot(dx, dy) || 1;
  const d = clamp(d0, Math.abs(l1 - l2) + 1, l1 + l2 - 0.5);
  const a = Math.atan2(dy, dx), c = clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1), off = Math.acos(c);
  const ang = a + bend * off;
  const E = [S[0] + l1 * Math.cos(ang), S[1] + l1 * Math.sin(ang)];
  const Tt = [S[0] + (dx / d0) * d, S[1] + (dy / d0) * d];
  return { E, T: Tt };
}

// palette x light -> horizontal shading gradient over [x0, x1] (left = side lit by the key light unless flipped)
export function shade(x, x0, x1, pal, Lt, y = 0) {
  const flip = Lt.flip;
  const warmLit = mixc(pal.sh, mixc(pal.lit, Lt.warm, 0.3), Lt.warmA);
  const mid = mixc(pal.sh, pal.base, 0.45 + 0.4 * Lt.warmA);
  const cool = mixc(pal.sh, mixc(pal.base, Lt.cool, 0.55), Lt.coolA);
  const deep = mixc(pal.sh, Lt.amb, 0.25);
  const g = x.createLinearGradient(flip ? x1 : x0, y, flip ? x0 : x1, y);
  g.addColorStop(0, warmLit);
  g.addColorStop(0.3, mid);
  g.addColorStop(0.64, deep);
  g.addColorStop(1, cool);
  return g;
}
function capsule(x, p0, p1, r0, r1) {
  const dx = p1[0] - p0[0], dy = p1[1] - p0[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, a = Math.atan2(dy, dx);
  const p = new Path2D();
  p.moveTo(p0[0] + nx * r0, p0[1] + ny * r0);
  p.lineTo(p1[0] + nx * r1, p1[1] + ny * r1);
  p.arc(p1[0], p1[1], r1, a + Math.PI / 2, a - Math.PI / 2, true);
  p.lineTo(p0[0] - nx * r0, p0[1] - ny * r0);
  p.arc(p0[0], p0[1], r0, a - Math.PI / 2, a + Math.PI / 2, true);
  p.closePath();
  return p;
}
function fillShaded(x, path, bx0, bx1, pal, Lt) {
  x.fillStyle = shade(x, bx0, bx1, pal, Lt);
  x.fill(path);
}
function folds(x, path, lines, col, a, w) {
  x.save();
  x.clip(path);
  x.strokeStyle = rgba(col, a);
  x.lineWidth = w;
  x.lineCap = 'round';
  for (const l of lines) {
    x.beginPath();
    x.moveTo(l[0][0], l[0][1]);
    if (l.length === 3) x.quadraticCurveTo(l[1][0], l[1][1], l[2][0], l[2][1]);
    else x.bezierCurveTo(l[1][0], l[1][1], l[2][0], l[2][1], l[3][0], l[3][1]);
    x.stroke();
  }
  x.restore();
}

export const PAL = {
  robe: { lit: '#d2bb98', base: '#8f7b60', sh: '#2e2824' },
  robeFar: { lit: '#a8926f', base: '#6e5c48', sh: '#221d1a' },
  apron: { lit: '#a8643a', base: '#6e3d22', sh: '#1f120b' },
  skin: { lit: '#d09068', base: '#8c5a3c', sh: '#2e1b12' },
  wrap: { lit: '#f6ead2', base: '#cdbf9f', sh: '#4a443c' },
  sash: { lit: '#9a4a34', base: '#5a2a1e', sh: '#1e0e0a' },
  shirt: { lit: '#d4dde6', base: '#8794a2', sh: '#262d35' },
  hair: { lit: '#4a4644', base: '#1e1c1c', sh: '#0c0b0b' },
  iron: { lit: '#8a7a70', base: '#3a3634', sh: '#121010' },
  wood: { lit: '#a8784e', base: '#5e3e26', sh: '#1a110b' },
};

// a cloth sleeve along shoulder -> elbow -> wrist: narrows to the wrist, folds at the elbow, no joint circles.
// w = [shoulder, elbow, wrist] half widths. Shaded across its width from the side facing the key light.
export function sleeve(x, S, E, Tp, w, pal, Lt, o = {}) {
  const nrm = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1; return [-dy / L, dx / L]; };
  const n0 = nrm(S, E), n2 = nrm(E, Tp);
  let nE = [n0[0] + n2[0], n0[1] + n2[1]];
  const nl = Math.hypot(nE[0], nE[1]) || 1;
  nE = [nE[0] / nl, nE[1] / nl];
  const mE = Math.min(1.5, 1 / Math.max(0.5, n0[0] * nE[0] + n0[1] * nE[1]));
  const P = (p, n, k) => [p[0] + n[0] * k, p[1] + n[1] * k];
  const d0 = [E[0] - S[0], E[1] - S[1]], d0l = Math.hypot(d0[0], d0[1]) || 1;
  const L0 = P(S, n0, w[0]), L1 = P(E, nE, w[1] * mE), L2 = P(Tp, n2, w[2]);
  const R2 = P(Tp, n2, -w[2]), R1 = P(E, nE, -w[1] * mE), R0 = P(S, n0, -w[0]);
  const cap = [S[0] - (d0[0] / d0l) * w[0] * 1.25, S[1] - (d0[1] / d0l) * w[0] * 1.25];
  const p = new Path2D();
  p.moveTo(L0[0], L0[1]);
  p.quadraticCurveTo(L1[0], L1[1], L2[0], L2[1]);
  p.lineTo(R2[0], R2[1]);
  p.quadraticCurveTo(R1[0], R1[1], R0[0], R0[1]);
  p.quadraticCurveTo(cap[0], cap[1], L0[0], L0[1]);
  p.closePath();
  // shade across the arm: the side whose normal faces the key light (from the left, a little low) is lit
  const ax = [Tp[0] - S[0], Tp[1] - S[1]], al = Math.hypot(ax[0], ax[1]) || 1, nn = [-ax[1] / al, ax[0] / al];
  const key = Lt.flip ? [1, 0.1] : [-1, 0.15];
  const sg = nn[0] * key[0] + nn[1] * key[1] >= 0 ? 1 : -1;
  const m = [(S[0] + E[0] + Tp[0]) / 3, (S[1] + E[1] + Tp[1]) / 3], ww = w[0] * 1.1;
  const g = x.createLinearGradient(m[0] + nn[0] * sg * ww, m[1] + nn[1] * sg * ww, m[0] - nn[0] * sg * ww, m[1] - nn[1] * sg * ww);
  g.addColorStop(0, mixc(pal.sh, mixc(pal.lit, Lt.warm, 0.3), Lt.warmA));
  g.addColorStop(0.32, mixc(pal.sh, pal.base, 0.45 + 0.4 * Lt.warmA));
  g.addColorStop(0.68, mixc(pal.sh, Lt.amb, 0.25));
  g.addColorStop(1, mixc(pal.sh, mixc(pal.base, Lt.cool, 0.55), Lt.coolA));
  x.fillStyle = g;
  x.fill(p);
  // folds: drapery along the upper arm, bunching on the inside of the elbow, a cuff at the wrist
  x.save();
  x.clip(p);
  x.lineCap = 'round';
  x.strokeStyle = rgba(o.fold ?? '#1a1410', 0.3);
  x.lineWidth = 4;
  const lerp2 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  for (const k of [-0.35, 0.3]) {
    const a0 = P(lerp2(S, E, 0.15), n0, w[0] * k), a1 = P(lerp2(S, E, 0.85), n0, w[1] * k * 0.6);
    x.beginPath();
    x.moveTo(a0[0], a0[1]);
    x.quadraticCurveTo((a0[0] + a1[0]) / 2 + n0[0] * 6, (a0[1] + a1[1]) / 2 + n0[1] * 6, a1[0], a1[1]);
    x.stroke();
  }
  const cross = n0[0] * n2[1] - n0[1] * n2[0];
  const inner = cross >= 0 ? -1 : 1;
  for (let i = 0; i < 3; i++) {
    const c = P(lerp2(E, i < 2 ? S : Tp, 0.08 + i * 0.07), nE, inner * w[1] * 0.75);
    const c2 = P(lerp2(E, i < 2 ? S : Tp, 0.08 + i * 0.07), nE, inner * w[1] * 0.05);
    x.lineWidth = 3.5;
    x.beginPath();
    x.moveTo(c[0], c[1]);
    x.quadraticCurveTo((c[0] + c2[0]) / 2 + (E[0] - c[0]) * 0.15, (c[1] + c2[1]) / 2 + (E[1] - c[1]) * 0.15, c2[0], c2[1]);
    x.stroke();
  }
  const cu0 = lerp2(Tp, E, 0.14);
  x.strokeStyle = rgba(pal.sh, 0.55);
  x.lineWidth = 5;
  x.beginPath();
  x.moveTo(...P(cu0, n2, w[2] * 1.15));
  x.lineTo(...P(cu0, n2, -w[2] * 1.15));
  x.stroke();
  x.restore();
  return p;
}

// a simple mitten hand (no finger marks). grip: wraps across the direction `dir` (a handle); else relaxed along the arm
export function mitten(x, E, Tp, Lt, o = {}) {
  const a = o.dir ?? Math.atan2(Tp[1] - E[1], Tp[0] - E[0]);
  const s = o.s ?? 1;
  x.save();
  x.translate(Tp[0], Tp[1]);
  x.rotate(a);
  const p = new Path2D();
  if (o.grip) {
    // a fist around the handle: rounded block across the handle, thumb wrapped over
    p.moveTo(-16 * s, -20 * s);
    p.bezierCurveTo(10 * s, -26 * s, 26 * s, -16 * s, 26 * s, 0);
    p.bezierCurveTo(26 * s, 18 * s, 8 * s, 24 * s, -14 * s, 20 * s);
    p.bezierCurveTo(-24 * s, 12 * s, -24 * s, -12 * s, -16 * s, -20 * s);
  } else {
    p.moveTo(-4 * s, -15 * s);
    p.bezierCurveTo(22 * s, -18 * s, 40 * s, -10 * s, 42 * s, 2 * s);
    p.bezierCurveTo(40 * s, 14 * s, 20 * s, 17 * s, -4 * s, 14 * s);
    p.closePath();
  }
  p.closePath();
  x.fillStyle = shade(x, -24 * s, 30 * s, PAL.skin, Lt);
  x.fill(p);
  if (o.grip) {
    const th = new Path2D();
    th.ellipse(6 * s, -16 * s, 13 * s, 7 * s, 0.15, 0, TAU);
    x.fillStyle = shade(x, -8 * s, 20 * s, PAL.skin, { ...Lt, warmA: Lt.warmA * 1.1 });
    x.fill(th);
  }
  x.restore();
}

// ------------------------------------------------------------------ the blacksmith, 3/4 side view facing right
// P: { dy, lean, tilt, lift, hand:[x,y], ang (hammer in hand, or null), farHand:[x,y], tongs:[x,y]|null, apron,
//      walk: phase|null, relax }  — local units, feet at the origin, figure ~900 tall.
export function drawSmith(x, P, Lt) {
  const dy = P.dy || 0, lean = P.lean || 0, tilt = P.tilt || 0;
  const hip = [P.hipX || 0, -470 + dy];
  const T = (p, k = 1) => add(hip, rot(p, lean * k));
  const ph = P.walk ?? null;
  const sw = ph == null ? 0 : Math.sin(ph);
  // ---- tongs and far arm (behind the body)
  const Sf = T([-30, -250]);
  const far = ik(Sf, P.farHand, 172, 166, 1);
  if (P.tongs) drawTongs(x, far.T, P.tongs, Lt, true);
  const farLt = { ...Lt, warmA: Lt.warmA * 0.55, coolA: Lt.coolA * 0.5 };
  sleeve(x, Sf, far.E, far.T, [34, 27, 21], PAL.robeFar, farLt);
  mitten(x, far.E, far.T, farLt, { grip: !!P.tongs, dir: P.tongs ? Math.atan2(P.tongs[1] - far.T[1], P.tongs[0] - far.T[0]) + Math.PI / 2 : undefined, s: 0.95 });
  // ---- feet
  const fF = ph == null ? [74, -9] : [40 + sw * 55, -9 - Math.max(0, -Math.cos(ph)) * 10];
  const fB = ph == null ? [-34, -9] : [-10 - sw * 55, -9 - Math.max(0, Math.cos(ph)) * 10];
  x.fillStyle = '#2a211b';
  for (const f of [fB, fF]) {
    x.fillRect(f[0] - 30, -58, 32, 50);
    x.beginPath();
    x.ellipse(f[0] + 8, f[1], 44, 12, 0, 0, TAU);
    x.fill();
  }
  // ---- robe skirt (A-line with weight; swings when walking)
  const hemF = 106 + sw * 22, hemB = -118 + sw * 18;
  const wF = T([60, 4], 0.6), wB = T([-66, 4], 0.6);
  const skirt = smoothPath([wF, [wF[0] + 18, -330], [84 + sw * 16, -230], [hemF, -48], [hemF - 10, -34], [0, -28], [hemB + 8, -32], [hemB, -46], [-100 + sw * 10, -220], [-82, -360], wB]);
  fillShaded(x, skirt, -120, 120, PAL.robe, Lt);
  x.save();
  x.clip(skirt);
  const vg = x.createLinearGradient(0, -470, 0, -20);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(10,6,4,0.35)');
  x.fillStyle = vg;
  x.fillRect(-140, -480, 280, 480);
  x.restore();
  folds(x, skirt, [
    [[12, -440], [32, -260], [26, -50]],
    [[-34, -430], [-56, -250], [-70, -50]],
    [[46, -330], [78, -180], [80, -50]],
    [[-70, -380], [-90, -220], [-98, -60]],
  ], '#1a1410', 0.26, 9);
  folds(x, skirt, [[[-70, -420], [-92, -260], [-104, -70]]], Lt.warm, 0.2 * Lt.warmA, 6);
  // ---- torso with broad shoulders
  const torso = smoothPath([T([60, 6]), T([72, -90]), T([76, -186]), T([64, -248]), T([40, -284]), T([18, -300]), T([-10, -304]), T([-40, -290]), T([-66, -262]), T([-76, -190]), T([-70, -80]), T([-66, 6])]);
  fillShaded(x, torso, hip[0] - 80, hip[0] + 80, PAL.robe, Lt);
  folds(x, torso, [
    [T([-34, -250]), T([-14, -160]), T([-24, -30])],
    [T([24, -240]), T([46, -150]), T([36, -20])],
  ], '#1a1410', 0.22, 7);
  // sash
  const sash = poly([T([-68, 12]), T([62, 12]), T([64, -24]), T([-70, -26])]);
  fillShaded(x, sash, hip[0] - 70, hip[0] + 70, PAL.sash, Lt);
  // apron (wide, covering the front of the body)
  if (P.apron) {
    const ap = smoothPath([T([14, -256]), T([66, -248]), T([76, -186]), T([72, -90]), T([62, 4]), [hip[0] + 92, -320 + dy * 0.5], [hip[0] + 104, -258], [hip[0] - 14, -250], [hip[0] - 24, -320], T([-22, 4]), T([-16, -90]), T([0, -200])]);
    fillShaded(x, ap, hip[0] - 30, hip[0] + 105, PAL.apron, Lt);
    folds(x, ap, [[T([34, -230]), T([44, -120]), [hip[0] + 56, -280]], [T([8, -150]), T([16, -40]), [hip[0] + 18, -270]]], '#120a06', 0.3, 6);
    folds(x, ap, [[T([58, -240]), T([68, -150]), T([64, -40])]], '#ffd0a0', 0.12 * Lt.coolA + 0.05, 4);
    x.strokeStyle = mixc(PAL.apron.sh, PAL.apron.base, 0.4);
    x.lineWidth = 6;
    const s0 = T([16, -254]), s1 = T([-4, -298]);
    x.beginPath();
    x.moveTo(s0[0], s0[1]);
    x.lineTo(s1[0], s1[1]);
    x.stroke();
    const tb = T([-68, -8]);
    x.beginPath();
    x.moveTo(tb[0], tb[1]);
    x.quadraticCurveTo(tb[0] - 16, tb[1] + 30, tb[0] - 10, tb[1] + 62);
    x.moveTo(tb[0], tb[1]);
    x.quadraticCurveTo(tb[0] - 4, tb[1] + 34, tb[0] + 4, tb[1] + 56);
    x.stroke();
  }
  // ---- neck and head: one plain, evenly shaded shape (faceless), with the head-wrap
  const nb = T([8, -294]);
  const hc = add(nb, rot([12, -70], lean + tilt));
  const ha = lean + tilt;
  const neck = capsule(x, nb, add(hc, rot([-6, 34], ha)), 24, 23);
  fillShaded(x, neck, nb[0] - 26, nb[0] + 26, PAL.skin, Lt);
  x.save();
  x.translate(hc[0], hc[1]);
  x.rotate(ha);
  const head = new Path2D();
  head.ellipse(4, 0, 50, 62, 0.12, 0, TAU);
  x.fillStyle = shade(x, -50, 54, PAL.skin, { ...Lt, coolA: Lt.coolA * 0.6 });
  x.fill(head);
  x.scale(1.12, 1.12);
  const wrap = new Path2D();
  wrap.moveTo(38, -16);
  wrap.bezierCurveTo(44, -62, 2, -86, -30, -72);
  wrap.bezierCurveTo(-58, -60, -66, -18, -50, 22);
  wrap.quadraticCurveTo(-36, 30, -26, 8);
  wrap.bezierCurveTo(-18, -26, 6, -36, 38, -16);
  wrap.closePath();
  x.fillStyle = shade(x, -66, 46, PAL.wrap, Lt);
  x.fill(wrap);
  folds(x, wrap, [[[34, -30], [0, -66], [-50, -40]], [[30, -20], [-6, -50], [-52, -14]], [[26, -44], [-10, -76], [-40, -60]]], '#3a342c', 0.3, 4);
  const tail = smoothPath([[-46, 6], [-30, 14], [-38, 70 + sw * 4], [-58, 84 + sw * 6], [-60, 40]]);
  x.fillStyle = shade(x, -62, -28, PAL.wrap, Lt);
  x.fill(tail);
  x.restore();
  // ---- near arm (sleeve to the wrist) and the hammer
  const Sn = T([30, -252]);
  Sn[1] -= P.lift || 0;
  const near = ik(Sn, P.hand, 172, 168, 1);
  if (P.ang != null) drawHammer(x, near.T, P.ang, Lt);
  sleeve(x, Sn, near.E, near.T, [38, 29, 22], PAL.robe, Lt);
  mitten(x, near.E, near.T, Lt, P.ang != null ? { grip: true, dir: P.ang + Math.PI / 2 } : {});
  return {};
}
const lerpP = (a, b, t, off = 0) => [lerp(a[0], b[0], t) + off, lerp(a[1], b[1], t) - off];

export function drawHammer(x, hand, ang, Lt) {
  const L = 190, d = [Math.cos(ang), Math.sin(ang)], e = [hand[0] - d[0] * 22, hand[1] - d[1] * 22];
  const hd = [hand[0] + d[0] * L, hand[1] + d[1] * L];
  x.save();
  const hp = capsule(x, e, hd, 7.5, 6.5);
  x.fillStyle = shade(x, Math.min(e[0], hd[0]) - 8, Math.max(e[0], hd[0]) + 8, PAL.wood, Lt);
  x.fill(hp);
  x.translate(hd[0], hd[1]);
  x.rotate(ang);
  // forged head: long axis across the handle, a flared striking face on one end and a cross peen on the other
  const p = new Path2D();
  p.moveTo(-17, -34);
  p.lineTo(17, -34);
  p.lineTo(20, -40);
  p.lineTo(20, -18);
  p.lineTo(15, -14);
  p.lineTo(15, 20);
  p.lineTo(9, 38);
  p.lineTo(-9, 38);
  p.lineTo(-15, 20);
  p.lineTo(-15, -14);
  p.lineTo(-20, -18);
  p.lineTo(-20, -40);
  p.closePath();
  x.fillStyle = shade(x, -22, 22, PAL.iron, Lt);
  x.fill(p);
  x.fillStyle = rgba(mixc('#ffffff', Lt.cool, 0.4), 0.3 * Lt.coolA + 0.12);
  x.fillRect(-20, -41, 40, 4);
  x.fillStyle = rgba(Lt.warm, 0.6 * Lt.warmA);
  x.fillRect(Lt.flip ? 13 : -20, -38, 5, 56);
  x.restore();
}
function rrectP(p, X, Y, w, h, r) {
  p.moveTo(X + r, Y);
  p.arcTo(X + w, Y, X + w, Y + h, r);
  p.arcTo(X + w, Y + h, X, Y + h, r);
  p.arcTo(X, Y + h, X, Y, r);
  p.arcTo(X, Y, X + w, Y, r);
  p.closePath();
}

export function drawTongs(x, hand, jaw, Lt, held) {
  const dx = jaw[0] - hand[0], dy = jaw[1] - hand[1], L = Math.hypot(dx, dy) || 1, n = [-dy / L, dx / L];
  const piv = [hand[0] + dx * 0.8, hand[1] + dy * 0.8];
  x.strokeStyle = mixc(PAL.iron.sh, PAL.iron.base, 0.6);
  x.lineCap = 'round';
  x.lineWidth = 7;
  x.beginPath();
  x.moveTo(hand[0] + n[0] * 6, hand[1] + n[1] * 6);
  x.lineTo(piv[0], piv[1]);
  x.lineTo(jaw[0] - n[0] * 7, jaw[1] - n[1] * 7);
  x.moveTo(hand[0] - n[0] * 6, hand[1] - n[1] * 6);
  x.lineTo(piv[0], piv[1]);
  x.lineTo(jaw[0] + n[0] * 7, jaw[1] + n[1] * 7);
  x.stroke();
  x.strokeStyle = rgba(Lt.warm, 0.5 * Lt.warmA);
  x.lineWidth = 2;
  x.beginPath();
  x.moveTo(hand[0], hand[1] - 5);
  x.lineTo(piv[0], piv[1] - 5);
  x.stroke();
  x.fillStyle = '#1a1716';
  x.beginPath();
  x.arc(piv[0], piv[1], 6, 0, TAU);
  x.fill();
}

// stump, anvil and the iron bar (smith-local coordinates). heat 0..1
export function drawAnvil(x, Lt, heat, t) {
  // stump: a thick log with bark, flared roots and growth rings on top
  const st = smoothPath([[148, -252], [452, -252], [458, -160], [470, -60], [500, -4], [100, -4], [130, -60], [142, -160]]);
  fillShaded(x, st, 110, 490, PAL.wood, Lt);
  x.save();
  x.clip(st);
  x.lineCap = 'round';
  for (let i = 0; i < 46; i++) {
    const bx = 120 + ((i * 37) % 360), by0 = -240 + ((i * 53) % 120), len = 50 + ((i * 29) % 90);
    x.strokeStyle = i % 3 ? 'rgba(14,9,6,0.42)' : 'rgba(255,190,130,0.08)';
    x.lineWidth = i % 3 ? 4 : 2;
    x.beginPath();
    x.moveTo(bx, by0);
    x.quadraticCurveTo(bx + ((i * 13) % 11) - 5, by0 + len / 2, bx + ((i * 7) % 9) - 4, by0 + len);
    x.stroke();
  }
  const vg = x.createLinearGradient(0, -252, 0, 0);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(8,5,3,0.45)');
  x.fillStyle = vg;
  x.fillRect(90, -260, 420, 260);
  x.restore();
  x.fillStyle = mixc('#7a5636', Lt.warm, 0.2 * Lt.warmA);
  x.beginPath();
  x.ellipse(300, -252, 152, 17, 0, 0, TAU);
  x.fill();
  x.strokeStyle = 'rgba(40,24,14,0.45)';
  x.lineWidth = 2;
  for (const r of [0.3, 0.55, 0.8]) {
    x.beginPath();
    x.ellipse(306, -252, 152 * r, 17 * r, 0, 0, TAU);
    x.stroke();
  }
  // anvil body
  const an = new Path2D();
  an.moveTo(240, -254);
  an.lineTo(380, -254);
  an.lineTo(360, -292);
  an.lineTo(345, -300);
  an.quadraticCurveTo(342, -322, 360, -330);
  an.lineTo(420, -332);
  an.quadraticCurveTo(470, -336, 505, -352);
  an.quadraticCurveTo(470, -362, 420, -368);
  an.lineTo(190, -368);
  an.lineTo(190, -334);
  an.lineTo(262, -330);
  an.quadraticCurveTo(280, -322, 276, -300);
  an.lineTo(260, -292);
  an.closePath();
  fillShaded(x, an, 190, 505, PAL.iron, Lt);
  // top face highlights: cool window light, warm fire rim on the left edge
  x.fillStyle = rgba(mixc('#d8e8ec', Lt.cool, 0.5), 0.25 + 0.35 * Lt.coolA);
  x.fillRect(192, -368, 228, 4);
  x.fillStyle = rgba(Lt.warm, 0.55 * Lt.warmA);
  x.fillRect(190, -366, 4, 32);
  // hot iron bar
  if (heat != null) {
    const hc = mixc('#3a1e18', heat > 0.5 ? mixc('#ff6a1a', '#ffb040', (heat - 0.5) * 2) : mixc('#6a2416', '#ff6a1a', heat * 2), Math.min(1, heat * 1.6));
    x.lineCap = 'round';
    x.lineWidth = 15;
    x.strokeStyle = hc;
    x.beginPath();
    x.moveTo(236, -377);
    x.lineTo(372, -375);
    x.stroke();
    x.lineWidth = 6;
    x.strokeStyle = rgba('#fff0b0', clamp((heat - 0.45) * 1.6, 0, 1));
    x.beginPath();
    x.moveTo(250, -380);
    x.lineTo(355, -378);
    x.stroke();
  }
}

// back view, standing/walking away (the blacksmith going to the mosque): robe, wrap, arms swinging
export function drawWalker(x, ph, Lt) {
  const s = Math.sin(ph), c = Math.cos(ph);
  const bob = -Math.abs(s) * 8;
  // feet (heels alternately)
  x.fillStyle = '#1e1714';
  x.beginPath();
  x.ellipse(-26, -6 - Math.max(0, s) * 14, 20, 9, 0, 0, TAU);
  x.ellipse(26, -6 - Math.max(0, -s) * 14, 20, 9, 0, 0, TAU);
  x.fill();
  const sway = s * 6;
  const body = smoothPath([[-150 + sway, -720 + bob], [-60, -790 + bob], [60, -790 + bob], [150 + sway, -720 + bob], [120, -470 + bob], [118 + s * 10, -60], [70, -36], [0, -44 - Math.abs(s) * 6], [-70, -36], [-118 + s * 10, -60], [-120, -470 + bob]]);
  fillShaded(x, body, -150, 150, PAL.robe, Lt);
  folds(x, body, [[[-40, -700], [-50, -400], [-60 + s * 8, -60]], [[40, -700], [50, -400], [60 + s * 8, -60]], [[0, -620], [4, -360], [0, -60]]], '#151010', 0.3, 9);
  // arms in sleeves hanging, swinging opposite to the legs
  for (const side of [-1, 1]) {
    const S = [side * 118 + sway, -712 + bob], E = [side * 140 + sway + side * s * 6, -560 + bob], H = [side * 146 + sway + s * side * 14, -420 + bob - Math.abs(s) * 4];
    sleeve(x, S, E, H, [36, 30, 26], PAL.robe, Lt);
  }
  // head from behind, fully wrapped
  const hc = [sway * 0.6, -850 + bob];
  const head = new Path2D();
  head.ellipse(hc[0], hc[1], 50, 60, 0, 0, TAU);
  x.fillStyle = shade(x, hc[0] - 50, hc[0] + 50, PAL.skin, Lt);
  x.fill(head);
  const wrap = new Path2D();
  wrap.ellipse(hc[0], hc[1] - 12, 56, 52, 0, 0, TAU);
  x.fillStyle = shade(x, hc[0] - 56, hc[0] + 56, PAL.wrap, Lt);
  x.fill(wrap);
  folds(x, wrap, [[[hc[0] - 50, hc[1] - 20], [hc[0], hc[1] - 60], [hc[0] + 50, hc[1] - 18]], [[hc[0] - 52, hc[1]], [hc[0], hc[1] - 34], [hc[0] + 52, hc[1] + 2]]], '#3a342c', 0.28, 5);
}

// ------------------------------------------------------------------ the modern man, seated, seen over his shoulder
// G: { rh:[x,y] right hand target, finger:0..1 (index raised), lh:[x,y], headTilt, lean } local: seat origin
export function drawOfficeMan(x, G, Lt) {
  const lean = G.lean || 0;
  const sh = (p) => rot(p, lean);
  const dimLt = { ...Lt, warmA: Lt.warmA * 0.5, coolA: Lt.coolA * 0.6 };
  // left arm (mostly hidden behind the torso)
  const SL = sh([-140, -548]);
  const l = ik(SL, G.lh, 178, 168, -1);
  sleeve(x, SL, l.E, l.T, [40, 32, 24], PAL.shirt, dimLt, { fold: '#1c2228' });
  mitten(x, l.E, l.T, dimLt, { s: 0.95 });
  // torso from behind: broad shoulders, a shirt with a centre pleat and shoulder-blade folds
  const torso = smoothPath([sh([-182, -520]), sh([-132, -588]), sh([-50, -610]), sh([50, -610]), sh([132, -588]), sh([186, -515]), sh([170, -330]), [140, -60], [-140, -60], sh([-168, -330])]);
  fillShaded(x, torso, -190, 190, PAL.shirt, Lt);
  folds(x, torso, [[sh([-100, -520]), sh([-70, -360]), [-80, -80]], [sh([96, -520]), sh([70, -360]), [80, -80]], [sh([0, -585]), sh([6, -400]), [0, -90]], [sh([-150, -440]), sh([-20, -400]), sh([150, -440])]], '#1c2228', 0.25, 8);
  // collar
  const col = smoothPath([sh([-52, -606]), sh([0, -622]), sh([52, -606]), sh([46, -580]), sh([0, -592]), sh([-46, -580])]);
  fillShaded(x, col, -56, 56, PAL.shirt, { ...Lt, warmA: Lt.warmA * 1.2 });
  // office chair back over the lower back, and the seat
  const chair = new Path2D();
  rrectPath(chair, -196, -360, 392, 330, 70);
  const cg = x.createLinearGradient(-196, 0, 196, 0);
  cg.addColorStop(0, '#2a3036');
  cg.addColorStop(0.5, '#1a1e22');
  cg.addColorStop(1, mixc('#22282e', Lt.cool, 0.25));
  x.fillStyle = cg;
  x.fill(chair);
  x.save();
  x.clip(chair);
  x.strokeStyle = 'rgba(120,140,155,0.12)';
  x.lineWidth = 2;
  for (let i = -200; i < 200; i += 14) { x.beginPath(); x.moveTo(i, -360); x.lineTo(i + 60, -30); x.stroke(); x.beginPath(); x.moveTo(i, -30); x.lineTo(i + 60, -360); x.stroke(); }
  x.restore();
  x.strokeStyle = '#3a434b';
  x.lineWidth = 9;
  x.stroke(chair);
  x.fillStyle = '#15181b';
  x.fillRect(-26, -32, 52, 70);
  x.fillStyle = '#20252a';
  x.beginPath();
  x.ellipse(0, 50, 230, 34, 0, 0, TAU);
  x.fill();
  // neck + head from behind: short hair covers the whole back of the head (faceless from every side)
  const nk = sh([0, -604]);
  const hc = add(nk, rot([0, -96], lean + (G.headTilt || 0)));
  const neck = capsule(x, nk, add(hc, [0, 40]), 36, 34);
  fillShaded(x, neck, nk[0] - 36, nk[0] + 36, PAL.skin, Lt);
  x.save();
  x.translate(hc[0], hc[1]);
  x.rotate(lean + (G.headTilt || 0));
  const head = new Path2D();
  head.ellipse(0, 0, 68, 84, 0, 0, TAU);
  x.fillStyle = shade(x, -68, 68, PAL.skin, Lt);
  x.fill(head);
  const hair = new Path2D();
  hair.moveTo(-70, 20);
  hair.bezierCurveTo(-78, -70, -34, -98, 0, -98);
  hair.bezierCurveTo(34, -98, 78, -70, 70, 20);
  hair.quadraticCurveTo(62, 56, 40, 66);
  hair.quadraticCurveTo(0, 74, -40, 66);
  hair.quadraticCurveTo(-62, 56, -70, 20);
  hair.closePath();
  x.fillStyle = shade(x, -74, 74, PAL.hair, Lt);
  x.fill(hair);
  folds(x, hair, [[[-44, -66], [-14, -20], [-34, 40]], [[34, -66], [12, -10], [34, 40]]], '#000000', 0.25, 4);
  x.restore();
  // right arm in its shirt sleeve (gestures)
  const SR = sh([150, -548]);
  const r = ik(SR, G.rh, 178, 168, 1);
  sleeve(x, SR, r.E, r.T, [42, 33, 25], PAL.shirt, Lt, { fold: '#1c2228' });
  // hand: mitten, or index finger raised ("just one more")
  const fg = G.finger || 0;
  x.save();
  x.translate(r.T[0], r.T[1]);
  const a = Math.atan2(r.T[1] - r.E[1], r.T[0] - r.E[0]);
  x.rotate(lerp(a, -Math.PI / 2 + 0.12, fg));
  const hp = new Path2D();
  hp.moveTo(-6, -17);
  hp.bezierCurveTo(16, -22, 30, -12, 30, 2);
  hp.bezierCurveTo(30, 16, 12, 20, -6, 16);
  hp.closePath();
  x.fillStyle = shade(x, -24, 30, PAL.skin, Lt);
  x.fill(hp);
  if (fg > 0.05) {
    const fl = 44 * fg;
    const fp = capsule(x, [22, -6], [22 + fl, -8], 8.5, 7.5);
    x.fillStyle = shade(x, 14, 30 + fl, PAL.skin, Lt);
    x.fill(fp);
  }
  x.restore();
}
function rrectPath(p, X, Y, w, h, r) {
  p.moveTo(X + r, Y);
  p.arcTo(X + w, Y, X + w, Y + h, r);
  p.arcTo(X + w, Y + h, X, Y + h, r);
  p.arcTo(X, Y + h, X, Y, r);
  p.arcTo(X, Y, X + w, Y, r);
  p.closePath();
}

// ------------------------------------------------------------------ props in other planes
// the door leaf (wall plane), hinged on the right jamb; th = open angle (rad); eye: perspective centre
export function drawDoor(x, D, th, eye, light) {
  const g = 1 + 0.42 * Math.sin(th);
  const hx = D.x1, wd = D.x1 - D.x0;
  const fx = hx - wd * Math.cos(th);
  const fxP = eye[0] + (fx - eye[0]) * g;
  const fyT = eye[1] - (eye[1] - D.y0) * g, fyB = eye[1] + (D.y1 - eye[1]) * g;
  const quad = [[fxP, fyT], [hx, D.y0], [hx, D.y1], [fxP, fyB]];
  const p = poly(quad);
  const k = Math.cos(th);
  const gr = x.createLinearGradient(fxP, 0, hx, 0);
  gr.addColorStop(0, mixc('#2a1a10', '#6a4428', 0.6 * k + 0.2 * light));
  gr.addColorStop(1, mixc('#1a110a', '#4a3020', 0.5 * k));
  x.fillStyle = gr;
  x.fill(p);
  x.save();
  x.clip(p);
  x.strokeStyle = 'rgba(12,8,5,0.55)';
  x.lineWidth = 4;
  for (let i = 1; i < 6; i++) {
    const u = i / 6;
    x.beginPath();
    x.moveTo(lerp(fxP, hx, u), lerp(fyT, D.y0, u));
    x.lineTo(lerp(fxP, hx, u), lerp(fyB, D.y1, u));
    x.stroke();
  }
  // iron straps
  x.strokeStyle = 'rgba(20,18,16,0.9)';
  x.lineWidth = 16;
  for (const v of [0.18, 0.78]) {
    x.beginPath();
    x.moveTo(fxP, lerp(fyT, fyB, v));
    x.lineTo(hx, lerp(D.y0, D.y1, v));
    x.stroke();
  }
  x.restore();
  // ring handle near the free edge
  const rx = lerp(fxP, hx, 0.12), ry = lerp(lerp(fyT, fyB, 0.52), lerp(D.y0, D.y1, 0.52), 0.12);
  x.strokeStyle = '#1a1614';
  x.lineWidth = 5;
  x.beginPath();
  x.arc(rx, ry, 13 * g, 0, TAU);
  x.stroke();
  return { ring: [rx, ry], free: fxP };
}

// leather apron hanging from the peg (wall plane units; s = scale), swinging by angle a
export function drawApronHung(x, peg, s, a, Lt) {
  x.save();
  x.translate(peg[0], peg[1] + 6);
  x.rotate(a);
  x.scale(s, s);
  const ap = smoothPath([[-8, 0], [8, 0], [40, 40], [52, 160], [56, 330], [-56, 330], [-52, 160], [-40, 40]]);
  x.fillStyle = shade(x, -56, 56, PAL.apron, Lt);
  x.fill(ap);
  folds(x, ap, [[[-10, 40], [-20, 180], [-24, 320]], [[16, 50], [26, 190], [30, 320]]], '#120a06', 0.35, 7);
  x.strokeStyle = mixc(PAL.apron.sh, PAL.apron.base, 0.4);
  x.lineWidth = 6;
  x.beginPath();
  x.moveTo(-40, 120);
  x.quadraticCurveTo(-70, 170, -64, 240);
  x.moveTo(40, 120);
  x.quadraticCurveTo(72, 170, 66, 236);
  x.stroke();
  x.restore();
}

// ---- office props (hero-ish plane)
export function drawClock(x, c, r, t) {
  x.fillStyle = '#1e2226';
  x.beginPath();
  x.arc(c[0], c[1], r + 8, 0, TAU);
  x.fill();
  const g = x.createRadialGradient(c[0] - r * 0.3, c[1] - r * 0.3, 2, c[0], c[1], r);
  g.addColorStop(0, '#f4f6f6');
  g.addColorStop(1, '#bcc4c8');
  x.fillStyle = g;
  x.beginPath();
  x.arc(c[0], c[1], r, 0, TAU);
  x.fill();
  x.strokeStyle = '#2a2e32';
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * TAU, big = i % 5 === 0;
    x.lineWidth = big ? 4 : 1.5;
    x.beginPath();
    x.moveTo(c[0] + Math.cos(a) * r * (big ? 0.78 : 0.86), c[1] + Math.sin(a) * r * (big ? 0.78 : 0.86));
    x.lineTo(c[0] + Math.cos(a) * r * 0.93, c[1] + Math.sin(a) * r * 0.93);
    x.stroke();
  }
  // hands: about 5:58 (the time of the sunset prayer), the seconds tick with a small overshoot
  const sec = 41 + t, si = Math.floor(sec), sf = sec - si;
  const tick = si + clamp(sf / 0.12, 0, 1) + Math.sin(clamp(sf / 0.12, 0, 1) * Math.PI) * 0.12;
  const min = 58 + sec / 60, hr = 5 + min / 60;
  const hand = (frac, len, w, col) => {
    const a = frac * TAU - Math.PI / 2;
    x.strokeStyle = col;
    x.lineWidth = w;
    x.lineCap = 'round';
    x.beginPath();
    x.moveTo(c[0] - Math.cos(a) * len * 0.15, c[1] - Math.sin(a) * len * 0.15);
    x.lineTo(c[0] + Math.cos(a) * len, c[1] + Math.sin(a) * len);
    x.stroke();
  };
  hand(hr / 12, r * 0.5, 7, '#1c1f22');
  hand(min / 60, r * 0.74, 5, '#1c1f22');
  hand(tick / 60, r * 0.82, 2, '#c8463a');
  x.fillStyle = '#1c1f22';
  x.beginPath();
  x.arc(c[0], c[1], 5, 0, TAU);
  x.fill();
  // glass reflection
  x.fillStyle = 'rgba(255,255,255,0.18)';
  x.beginPath();
  x.ellipse(c[0] - r * 0.3, c[1] - r * 0.4, r * 0.5, r * 0.18, -0.6, 0, TAU);
  x.fill();
}

// laptop seen from behind the man: screen with an abstract working UI (no text), a progress bar that loops
export function drawLaptop(x, t, glow) {
  const S = [[478, 742], [842, 726], [852, 1004], [470, 1012]];
  // lid back edge / bezel
  x.fillStyle = '#1b1f24';
  x.fill(poly([[S[0][0] - 12, S[0][1] - 12], [S[1][0] + 12, S[1][1] - 12], [S[2][0] + 12, S[2][1] + 6], [S[3][0] - 12, S[3][1] + 6]]));
  const scr = poly(S);
  const g = x.createLinearGradient(470, 740, 850, 1000);
  g.addColorStop(0, '#2a4a62');
  g.addColorStop(1, '#183044');
  x.fillStyle = g;
  x.fill(scr);
  x.save();
  x.clip(scr);
  // windows / panels
  x.fillStyle = 'rgba(200,230,255,0.10)';
  x.fillRect(490, 750, 110, 250);
  x.fillStyle = 'rgba(220,240,255,0.08)';
  x.fillRect(612, 750, 230, 40);
  // scrolling rows of blocks (text-like bars, never letters)
  const scroll = (t * 46) % 26;
  for (let i = 0; i < 12; i++) {
    const y = 800 + i * 26 - scroll;
    const w1 = 40 + 140 * n1(i + Math.floor((t * 46) / 26), 5);
    x.fillStyle = `rgba(170,220,255,${0.35 + 0.25 * n1(i, 9)})`;
    x.fillRect(624, y, w1, 9);
    x.fillStyle = 'rgba(255,200,140,0.35)';
    x.fillRect(630 + w1, y, 26 * n1(i, 3), 9);
  }
  for (let i = 0; i < 8; i++) {
    x.fillStyle = 'rgba(200,230,255,0.25)';
    x.fillRect(502, 770 + i * 28, 70, 8);
  }
  // progress bar loop (work never ends)
  const p = (t / 1.7) % 1;
  x.fillStyle = 'rgba(10,20,30,0.6)';
  x.fillRect(624, 966, 200, 12);
  x.fillStyle = '#8fe0ff';
  x.fillRect(624, 966, 200 * ease3(p), 12);
  x.restore();
  // screen glow
  x.save();
  x.globalCompositeOperation = 'lighter';
  blob(x, 660, 870, 300, 220, '#5ab4e8', 0.22 * glow);
  x.restore();
  // keyboard deck
  x.fillStyle = '#9aa4ae';
  x.fill(poly([[470, 1012], [852, 1004], [900, 1080], [420, 1090]]));
  x.fillStyle = '#5e6872';
  for (let r = 0; r < 4; r++) for (let k = 0; k < 13; k++) {
    const u = k / 13, v = r / 4;
    const X = lerp(lerp(480, 846, u), lerp(436, 890, u), v + 0.1), Y = lerp(1016, 1080, v + 0.08);
    x.fillRect(X, Y, 22, 9);
  }
}
const ease3 = (t) => 1 - Math.pow(1 - t, 3);

export function drawPhone(x, t, on, buzz) {
  const jx = buzz * Math.sin(t * 160) * 3, jy = buzz * Math.cos(t * 130) * 2;
  x.save();
  x.translate(960 + jx, 1150 + jy);
  x.rotate(-0.12);
  x.fillStyle = 'rgba(0,0,0,0.35)';
  x.beginPath();
  x.ellipse(6, 14, 70, 26, 0, 0, TAU);
  x.fill();
  x.fillStyle = '#16191c';
  rrect(x, -60, -30, 120, 58, 12);
  x.fill();
  if (on > 0.01) {
    x.fillStyle = `rgba(200,235,255,${0.85 * on})`;
    rrect(x, -54, -25, 108, 48, 8);
    x.fill();
    // a small dome-and-crescent glyph: "it is time" (no text)
    x.fillStyle = `rgba(30,60,90,${0.9 * on})`;
    x.beginPath();
    x.arc(0, 0, 11, Math.PI, 0);
    x.lineTo(11, 9);
    x.lineTo(-11, 9);
    x.closePath();
    x.fill();
    x.fillRect(-1.5, -18, 3, 7);
    x.restore();
    x.save();
    x.globalCompositeOperation = 'lighter';
    blob(x, 960, 1150, 160, 90, '#9fd8ff', 0.35 * on);
  }
  x.restore();
}

export function drawDesk(x, Lt) {
  const top = poly([[260, 990], [1500, 960], [1500, 1470], [420, 1250]]);
  const g = x.createLinearGradient(0, 990, 0, 1900);
  g.addColorStop(0, '#8a8f92');
  g.addColorStop(1, '#4c5256');
  x.fillStyle = g;
  x.fill(top);
  x.fillStyle = '#3a4046';
  x.fill(poly([[420, 1250], [1500, 1470], [1500, 1510], [420, 1282]]));
  x.save();
  x.clip(top);
  blob(x, 660, 1060, 420, 120, '#7ec4ec', 0.22 * Lt.screen);
  for (let i = 0; i < 6; i++) blob(x, 300 + i * 200, 1200 + (i % 2) * 200, 200, 40, '#a0a6aa', 0.15);
  x.restore();
  // mug and papers
  x.fillStyle = '#d8dcde';
  x.fill(poly([[760, 1150], [900, 1140], [930, 1210], [780, 1222]]));
  x.fillStyle = '#c8cccf';
  x.fill(poly([[790, 1130], [920, 1122], [948, 1186], [806, 1196]]));
  x.fillStyle = '#3e5262';
  x.fillRect(1040, 1020, 56, 66);
  x.fillStyle = '#26323c';
  x.beginPath();
  x.ellipse(1068, 1020, 28, 9, 0, 0, TAU);
  x.fill();
}
