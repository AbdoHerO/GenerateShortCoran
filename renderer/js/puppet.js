// Faceless 2D puppet: a jointed character (hips, knees, shoulders, elbows, torso lean, head tilt) drawn in profile
// or three-quarter view, with poses blended by weight, a procedural walk cycle, sitting/kneeling and timed gestures.
// FACELESS ALWAYS: the head is a plain shape under a ghutra, a cap or a hijab. This file never draws eyes, a mouth,
// a nose or eyebrows, in any skin.
// Angles are radians. Limbs: 0 = hanging straight down, positive = swung forward (toward the facing side).
// Elbows and knees: positive = bent (elbow bends forward and up, knee bends backward).
import { TAU, clamp, lerp } from './util.js';

// ---------------------------------------------------------------- skeleton (unit scale: about 290 px tall)
export const BONE = { thigh: 62, shin: 60, hipY: 124, torso: 104, upper: 46, fore: 44, headR: 25, neck: 10 };

const JOINTS = ['lean', 'head', 'nod', 'aNear', 'eNear', 'aFar', 'eFar', 'tNear', 'kNear', 'tFar', 'kFar', 'bob', 'shrug'];
export const POSE = {
  stand: { lean: 0.0, head: 0, nod: 0, aNear: 0.08, eNear: 0.12, aFar: -0.06, eFar: 0.1, tNear: 0.04, kNear: 0.02, tFar: -0.04, kFar: 0.02, bob: 0, shrug: 0 },
  // gestures (arms and head; legs keep the base pose)
  phone: { aNear: 0.55, eNear: 1.95, head: 0.22, nod: 0.08 },
  think: { aNear: 0.35, eNear: 2.55, aFar: 0.12, eFar: 1.35, head: -0.12, nod: -0.04 },
  chest: { aNear: 0.25, eNear: 2.05, head: 0.1, lean: 0.03 },
  wave_small: { aNear: 0.35, eNear: 1.55, head: 0.05 },
  wave_big: { aNear: 2.75, eNear: 0.35, head: -0.12, lean: -0.04 },
  shake: { aNear: 1.2, eNear: 0.3, head: 0.02, lean: 0.03 },
  sad: { head: 0.42, nod: 0.12, lean: 0.07, aNear: 0.02, aFar: 0.0, shrug: -0.6 },
  open: { aNear: 0.9, eNear: 0.75, aFar: 0.55, eFar: 0.6, head: -0.08 },
  point: { aNear: 1.45, eNear: 0.08, head: -0.05 },
  talk: { aNear: 0.55, eNear: 1.05, aFar: 0.2, eFar: 0.5, head: -0.03 },
  nod: { head: 0.06 },
  shake_head: { head: 0 },
  head_in_hands: { aNear: 0.6, eNear: 2.45, aFar: 0.55, eFar: 2.45, head: 0.42, nod: 0.16, lean: 0.12 },
  shrug: { aNear: 0.35, eNear: 1.35, aFar: 0.3, eFar: 1.35, shrug: 1.2, head: -0.1 },
  celebrate: { aNear: 2.8, eNear: 0.2, aFar: 2.6, eFar: 0.3, head: -0.18, lean: -0.05 },
  cross_arms: { aNear: 0.18, eNear: 1.95, aFar: 0.22, eFar: 1.95, head: -0.06, lean: -0.02 },
  carry: { aNear: 0.55, eNear: 1.15, aFar: 0.55, eFar: 1.15, lean: -0.03 },
  give: { aNear: 1.15, eNear: 0.3, lean: 0.05, head: 0.05 },
  reach: { aNear: 1.0, eNear: 0.5, lean: 0.07, head: 0.05 },
  read: { aNear: 0.45, eNear: 1.6, aFar: 0.45, eFar: 1.6, head: 0.32, nod: 0.1 },
  drink: { aNear: 0.4, eNear: 2.6, head: -0.16 },
  type: { aNear: 0.5, eNear: 1.75, aFar: 0.5, eFar: 1.75, head: 0.32, nod: 0.1 },
  clap: { aNear: 0.85, eNear: 1.1, aFar: 0.85, eFar: 1.1, head: -0.05 },
  push: { aNear: 1.45, eNear: 0.05, aFar: 1.4, eFar: 0.1, lean: 0.2 },
  pull: { aNear: 1.3, eNear: 0.4, aFar: 1.25, eFar: 0.45, lean: -0.16 },
  hands_up: { aNear: 2.9, eNear: 0.1, aFar: 2.85, eFar: 0.15, head: -0.2 },
  beckon: { aNear: 1.0, eNear: 1.4, head: 0.02 },
  stop: { aNear: 1.45, eNear: 0.55, head: -0.02, lean: -0.03 },
  // true stories (2026-12-24)
  hug: { aNear: 1.42, eNear: 0.62, aFar: 1.28, eFar: 0.8, lean: 0.11, head: 0.2, nod: 0.06 },
  pat: { aNear: 1.12, eNear: 0.5, lean: 0.05, head: 0.08 },
  hold_hand: { aNear: 0.62, eNear: 0.06, head: 0.14 },
  help_up: { aNear: 0.8, eNear: 0.08, aFar: 0.72, eFar: 0.12, lean: 0.3, head: 0.12 },
  cradle: { aNear: 0.42, eNear: 1.78, aFar: 0.5, eFar: 1.7, head: 0.3, nod: 0.08 },
  eat: { aNear: 0.5, eNear: 1.75, head: 0.16, nod: 0.05 },
  pour: { aNear: 0.95, eNear: 0.95, aFar: 0.5, eFar: 1.1, lean: 0.05, head: 0.16 },
  knock: { aNear: 1.15, eNear: 0.95, lean: 0.04 },
  drive: { aNear: 0.98, eNear: 0.72, aFar: 0.94, eFar: 0.68 },
  write: { aNear: 0.5, eNear: 1.32, aFar: 0.42, eFar: 1.4, head: 0.36, nod: 0.1, lean: 0.06 },
  work: { aNear: 0.95, eNear: 0.4, aFar: 0.8, eFar: 0.5, lean: 0.3, head: 0.12 },
  wipe_tears: { aNear: 0.42, eNear: 2.5, head: 0.34, nod: 0.12, lean: 0.04 },
  startle: { aNear: 0.5, eNear: 2.15, aFar: 0.46, eFar: 2.1, lean: -0.1, head: -0.12, shrug: 0.8 },
  call_out: { aNear: 0.78, eNear: 2.25, aFar: 0.7, eFar: 2.3, head: -0.12, lean: 0.04 },
  listen: { aNear: 0.1, eNear: 0.35, aFar: 0.1, eFar: 0.4, lean: 0.09, head: 0.16 },
  look_up: { head: -0.36, lean: -0.05 },
  doze: { aNear: 0.2, eNear: 1.6, aFar: 0.24, eFar: 1.6, head: 0.5, nod: 0.2, lean: 0.05 },
};
// oscillations layered on top of a gesture: [joint, amplitude, speed rad/s]
const WIGGLE = {
  wave_small: [['eNear', 0.22, 9]], wave_big: [['eNear', 0.42, 11], ['aNear', 0.08, 11]], shake: [['aNear', 0.09, 13]],
  talk: [['eNear', 0.28, 6.5], ['aNear', 0.1, 4.3], ['aFar', 0.08, 3.7], ['head', 0.04, 5.1]],
  nod: [['nod', 0.16, 7], ['head', 0.05, 7]], shake_head: [['head', 0.12, 9]],
  celebrate: [['aNear', 0.15, 10], ['aFar', 0.15, 10.5]], clap: [['aNear', 0.14, 14], ['aFar', -0.14, 14]],
  type: [['eNear', 0.08, 18], ['eFar', 0.08, 17]], beckon: [['eNear', 0.45, 7]], head_in_hands: [['head', 0.03, 2]],
  shrug: [['shrug', 0.25, 4]],
  pat: [['aNear', 0.09, 7]], hold_hand: [['aNear', 0.06, 3.2]], cradle: [['lean', 0.03, 1.7], ['head', 0.03, 1.7]], eat: [['eNear', 0.6, 2.4], ['nod', 0.05, 2.4]],
  knock: [['eNear', 0.24, 15]], drive: [['aNear', 0.05, 1.7], ['aFar', -0.05, 1.7]], write: [['aNear', 0.05, 8], ['eNear', 0.06, 11]], work: [['aNear', 0.36, 3.6], ['aFar', 0.36, 3.6], ['lean', 0.08, 3.6]],
  wipe_tears: [['eNear', 0.1, 4.5], ['shrug', 0.35, 5]], doze: [['nod', 0.05, 1.3]],
};
// gestures that hold a two-hand prop between the hands
export const TWO_HANDS = new Set(['carry', 'read', 'type', 'cradle']);

export function blendPose(base, over, w) {
  if (!over || w <= 0) return base;
  const o = { ...base };
  for (const k of JOINTS) if (over[k] !== undefined) o[k] = lerp(base[k], over[k], clamp(w));
  return o;
}

// walk cycle: phase in radians; amount 0..1 fades it in and out; run = bigger strides
export function walkPose(base, phase, amount = 1, run = 0) {
  const s = Math.sin(phase), c = Math.cos(phase), k = 1 + run * 0.45;
  const w = {
    tNear: 0.42 * k * s, kNear: 0.1 + 0.62 * k * Math.max(0, -c) * (s > -0.2 ? 1 : 0.6),
    tFar: -0.42 * k * s, kFar: 0.1 + 0.62 * k * Math.max(0, c) * (s < 0.2 ? 1 : 0.6),
    aNear: -0.34 * k * s, eNear: 0.32 + run * 0.9, aFar: 0.34 * k * s, eFar: 0.32 + run * 0.9,
    lean: 0.05 + run * 0.12, bob: Math.abs(c) * (5 + run * 5), head: 0.02,
  };
  const o = { ...base };
  for (const k2 of Object.keys(w)) o[k2] = lerp(base[k2], w[k2], amount);
  return o;
}

export function idlePose(t, seed = 0) {
  const b = { ...POSE.stand };
  b.bob = Math.sin(t * 1.9 + seed) * 1.6;            // breathing
  b.lean += Math.sin(t * 0.7 + seed * 2) * 0.012;     // weight shift
  b.head += Math.sin(t * 0.9 + seed * 3) * 0.03;
  b.aNear += Math.sin(t * 1.9 + seed) * 0.015;
  b.aFar -= Math.sin(t * 1.9 + seed) * 0.015;
  return b;
}

export function gestureOver(name, t) {
  const g = POSE[name];
  if (!g) return null;
  const o = { ...g };
  for (const [k, amp, sp] of WIGGLE[name] || []) o[k] = (o[k] ?? POSE.stand[k] ?? 0) + Math.sin(t * sp) * amp;
  return o;
}

// sitting (on a seat of height seatH, unit px) and kneeling replace the legs and lower the hips
export function seatLegs(p, sit, kneel, seatH = 60) {
  const o = { ...p };
  if (sit > 0) {
    const floor = seatH < 30;
    o.tNear = lerp(o.tNear, 1.5, sit); o.tFar = lerp(o.tFar, 1.38, sit);
    o.kNear = lerp(o.kNear, floor ? 2.75 : 1.5, sit); o.kFar = lerp(o.kFar, floor ? 2.7 : 1.42, sit);
    o.drop = lerp(0, BONE.hipY - (floor ? 14 : seatH + 4), sit);
    o.bob *= 1 - sit * 0.7;
  }
  if (kneel > 0) {
    o.tNear = lerp(o.tNear, 0.15, kneel); o.tFar = lerp(o.tFar, -0.05, kneel);
    o.kNear = lerp(o.kNear, 1.62, kneel); o.kFar = lerp(o.kFar, 1.6, kneel);
    o.drop = Math.max(o.drop || 0, lerp(0, BONE.hipY - 70, kneel));
  }
  return o;
}

// forward kinematics of the hands relative to the feet point, facing right, scale 1
export function hands(p) {
  const hipY = -BONE.hipY - (p.bob || 0) + (p.drop || 0);
  const sh = rot(0, -BONE.torso, p.lean);
  const res = {};
  for (const [nm, a, e, dx, dy] of [['near', p.aNear, p.eNear, 4, 0], ['far', p.aFar, p.eFar, -4, 2]]) {
    const sx = sh.x + dx, sy = hipY + sh.y + 8 + dy - (p.shrug || 0) * 4;
    const el = rot(0, BONE.upper, -a), ha = rot(0, BONE.fore, -(a + e));
    res[nm] = { x: sx + el.x + ha.x, y: sy + el.y + ha.y };
  }
  return res;
}
export const nearHand = (p) => hands(p).near;
function rot(x, y, a) { const c = Math.cos(a), s = Math.sin(a); return { x: x * c - y * s, y: x * s + y * c }; }

// ---------------------------------------------------------------- drawing
// skin: { robe, robeShade, robeShade2, limb, limbShade, hand, head, ghutra, agal, cap, hijab, hijabShade, sash, shoe,
//         line, lw, shadow, jitter, cane, phone, screen }
// p: pose + { x, y, s, dir (1 = facing right, -1 = left), flipK (turn squash), alpha, drop, kind }
// drawHeld(ctx, handsLocal) is called inside the puppet's frame to draw a prop in its hand(s).
export function drawPuppet(ctx, p, skin, t = 0, drawHeld = null) {
  const s = p.s ?? 1, k = p.flipK ?? p.dir ?? 1;
  ctx.save();
  ctx.globalAlpha *= p.alpha ?? 1;
  ctx.translate(p.x, p.y);
  ctx.scale(s * k, s);
  const J = skin.jitter ? (x, y, i) => skin.jitter(x, y, i, t) : (x, y) => [x, y];
  const drop = p.drop || 0;
  const hipY = -BONE.hipY - (p.bob || 0) + drop;
  const line = skin.line, lw = (skin.lw || 0) / s;
  const woman = !!skin.hijab;

  if (skin.shadow) {
    ctx.fillStyle = skin.shadow;
    ctx.beginPath(); ctx.ellipse(drop > 30 ? 14 : 0, 2, 46, 7, 0, 0, TAU); ctx.fill();
  }
  // legs (far first)
  const leg = (th, kn, near) => {
    const hx = near ? 6 : -6;
    const kx = hx + Math.sin(th) * BONE.thigh, ky = hipY + Math.cos(th) * BONE.thigh;
    const sa = th - kn;
    const ax = kx + Math.sin(sa) * BONE.shin, ay = ky + Math.cos(sa) * BONE.shin;
    limb(ctx, J, [[hx, hipY], [kx, ky], [ax, ay]], near ? skin.limb : skin.limbShade, 15, line, lw, 1);
    ctx.fillStyle = skin.shoe || skin.limbShade;
    ctx.beginPath(); ctx.ellipse(...J(ax + 9, ay + 4, near ? 61 : 62), 14, 6.5, 0, 0, TAU); ctx.fill();
    if (line) { ctx.strokeStyle = line; ctx.lineWidth = lw; ctx.stroke(); }
    return { x: ax, y: ay, kx, ky };
  };
  const fa = leg(p.tFar, p.kFar, false);
  const lean = p.lean, sh = rot(0, -BONE.torso, lean);
  const shY = hipY + sh.y + 8, shX = sh.x;
  const H = hands(p);
  const arm = (a, e, near) => {
    const sx = shX + (near ? 4 : -4), sy = shY + (near ? 0 : 2) - (p.shrug || 0) * 4;
    const el = rot(0, BONE.upper, -a);
    const ex = sx + el.x, ey = sy + el.y, hx = near ? H.near.x : H.far.x, hy = near ? H.near.y : H.far.y;
    limb(ctx, J, [[sx, sy], [ex, ey], [hx, hy]], near ? skin.robe : skin.robeShade, 16, line, lw, near ? 3 : 2);
    ctx.fillStyle = skin.hand;
    ctx.beginPath(); ctx.arc(...J(hx, hy, near ? 40 : 41), 7.5, 0, TAU); ctx.fill();
    if (line) { ctx.strokeStyle = line; ctx.lineWidth = lw; ctx.stroke(); }
  };
  // the elder's cane, held in the far hand, behind the body
  if (skin.cane) {
    ctx.strokeStyle = skin.cane; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(...J(H.far.x, H.far.y, 70)); ctx.lineTo(...J(H.far.x + 18, 0, 71)); ctx.stroke();
  }
  arm(p.aFar, p.eFar, false);
  const na = leg(p.tNear, p.kNear, true);
  // robe (thobe or abaya): standing shape and sitting shape, blended by how seated the body is
  const sitK = clamp(drop / 50);
  const hemPad = woman ? 6 : 20;
  const hemY = Math.min(fa.y, na.y) - hemPad;
  const hx0 = Math.min(fa.x, na.x) - 16, hx1 = Math.max(fa.x, na.x) + 16;
  const kneeX = Math.max(fa.kx, na.kx), kneeY = Math.min(fa.ky, na.ky);
  const stand = [[shX - 22, shY + 2], [shX - 26 + (hx0 - shX) * 0.25, (shY + hemY) / 2], [hx0, hemY], [(hx0 + hx1) / 2, hemY + 5], [hx1, hemY], [shX + 24 + (hx1 - shX) * 0.25, (shY + hemY) / 2], [shX + 20, shY + 2]];
  const seat = [[shX - 22, shY + 2], [-26, hipY + 6], [-22, hipY + 22], [kneeX * 0.5, hipY + 24], [kneeX + 14, kneeY + (woman ? 58 : 44)], [kneeX + 16, kneeY - 10], [shX + 20, shY + 2]];
  const R = stand.map((q, i) => [lerp(q[0], seat[i][0], sitK), lerp(q[1], seat[i][1], sitK)]);
  ctx.fillStyle = skin.robe;
  ctx.beginPath();
  ctx.moveTo(...J(R[0][0], R[0][1], 1));
  ctx.quadraticCurveTo(...J(R[1][0], R[1][1], 2), ...J(R[2][0], R[2][1], 3));
  ctx.quadraticCurveTo(...J(R[3][0], R[3][1], 4), ...J(R[4][0], R[4][1], 5));
  ctx.quadraticCurveTo(...J(R[5][0], R[5][1], 6), ...J(R[6][0], R[6][1], 7));
  ctx.quadraticCurveTo(...J(shX, shY - 8, 8), ...J(R[0][0], R[0][1], 1));
  ctx.closePath(); ctx.fill();
  if (skin.robeShade2) {
    ctx.save(); ctx.clip();
    ctx.fillStyle = skin.robeShade2;
    ctx.fillRect(Math.min(hx0, shX - 34), shY - 10, 18, 400);
    ctx.restore();
  }
  if (line) { ctx.strokeStyle = line; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.stroke(); }
  if (skin.sash) {
    ctx.strokeStyle = skin.sash; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(...J(shX - 14, shY + 6, 9)); ctx.lineTo(...J(shX + 12 + (hx1 - shX) * 0.1 * (1 - sitK), shY + 70, 10)); ctx.stroke();
  }
  // head: a faceless shape, then the head cover
  const hc = rot(0, -(BONE.neck + BONE.headR), lean + p.head);
  const hx = shX + hc.x + 2, hy = shY + hc.y + (p.nod || 0) * 10;
  ctx.save();
  ctx.translate(hx, hy); ctx.rotate(p.head * 0.6);
  if (woman) {
    // hijab: covers the head and falls over the shoulders; only a plain oval shows at the front
    ctx.fillStyle = skin.hijab;
    ctx.beginPath(); ctx.ellipse(...J(-1, 1, 30), BONE.headR + 6, BONE.headR + 7, 0, 0, TAU); ctx.fill();
    if (line) { ctx.strokeStyle = line; ctx.lineWidth = lw; ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(...J(-BONE.headR - 6, 2, 31)); ctx.quadraticCurveTo(...J(-34, 40, 32), ...J(-22, 56, 33));
    ctx.lineTo(...J(24, 50, 34)); ctx.quadraticCurveTo(...J(30, 28, 35), ...J(BONE.headR + 4, 8, 36)); ctx.closePath(); ctx.fill();
    if (line) { ctx.stroke(); }
    ctx.fillStyle = skin.head;
    ctx.beginPath(); ctx.ellipse(...J(10, 3, 37), BONE.headR - 11, BONE.headR - 7, 0.1, 0, TAU); ctx.fill();
  } else {
    ctx.fillStyle = skin.head;
    ctx.beginPath(); ctx.ellipse(...J(3, 2, 11), BONE.headR - 2, BONE.headR, 0, 0, TAU); ctx.fill();
    if (line) { ctx.strokeStyle = line; ctx.lineWidth = lw; ctx.stroke(); }
    if (skin.ghutra) {
      ctx.fillStyle = skin.ghutra;
      ctx.beginPath();
      ctx.moveTo(...J(18, -12, 12));
      ctx.quadraticCurveTo(...J(6, -34, 13), ...J(-16, -24, 14));
      ctx.quadraticCurveTo(...J(-34, 4, 15), ...J(-30, 44, 16));
      ctx.lineTo(...J(-10, 40, 17));
      ctx.quadraticCurveTo(...J(-12, 10, 18), ...J(4, -6, 19));
      ctx.quadraticCurveTo(...J(14, -8, 20), ...J(18, -12, 12));
      ctx.closePath(); ctx.fill();
      if (line) { ctx.strokeStyle = line; ctx.lineWidth = lw; ctx.stroke(); }
      if (skin.agal) {
        ctx.strokeStyle = skin.agal; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.ellipse(...J(-2, -18, 21), 20, 6, -0.25, 0, TAU); ctx.stroke();
      }
    } else if (skin.cap) {
      ctx.fillStyle = skin.cap;
      ctx.beginPath(); ctx.ellipse(1, -10, BONE.headR - 1, 14, 0, Math.PI, TAU); ctx.fill();
      if (line) { ctx.strokeStyle = line; ctx.lineWidth = lw; ctx.stroke(); }
    }
  }
  ctx.restore();
  arm(p.aNear, p.eNear, true);
  if (drawHeld) drawHeld(ctx, H, p);
  ctx.restore();
}

function limb(ctx, J, pts, col, w, line, lw, seed) {
  const P = pts.map(([x, y], i) => J(x, y, seed * 10 + i + 50));
  if (line) {
    ctx.strokeStyle = line; ctx.lineWidth = w + lw * 2; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(...P[0]); for (const q of P.slice(1)) ctx.lineTo(...q); ctx.stroke();
  }
  ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(...P[0]); for (const q of P.slice(1)) ctx.lineTo(...q); ctx.stroke();
}
export function roundRect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }

// ---------------------------------------------------------------- keyframes
const smooth = (u) => u * u * (3 - 2 * u);
export function keyed(keys, t, e = smooth) {
  if (!keys || !keys.length) return 0;
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [t1, v1] = keys[i], [t0, v0] = keys[i - 1];
    if (t <= t1) return lerp(v0, v1, e(clamp((t - t0) / Math.max(1e-6, t1 - t0))));
  }
  return keys[keys.length - 1][1];
}
export const linear = (u) => u;

// ---------------------------------------------------------------- the lab's simple actor timeline (podlab.js)
// track: { x: [[t, x], ...], dir: [[t, dir], ...], gest: [[t0, t1, name], ...], alpha: [[t, a], ...], prop, seed }
export function actorAt(track, t) {
  const x = keyed(track.x, t, smooth);
  const xPrev = keyed(track.x, t - 1 / 30, smooth);
  const speed = Math.abs(x - xPrev) * 30;
  let dir = track.dir[0][1], flipK = dir;
  for (let i = 1; i < track.dir.length; i++) {
    const [tk, d] = track.dir[i];
    if (t >= tk) { const u = clamp((t - tk) / 0.24); dir = d; flipK = lerp(-d, d, smooth(u)); }
  }
  const walking = clamp(speed / 60);
  const phase = distance(track.x, t) / 34;
  let pose = idlePose(t, track.seed || 0);
  pose = walkPose(pose, phase, walking);
  for (const [t0, t1, name] of track.gest || []) {
    const w = Math.min(clamp((t - t0) / 0.35), clamp((t1 - t) / 0.35));
    if (w > 0) pose = blendPose(pose, gestureOver(name, t), smooth(w));
  }
  const alpha = track.alpha ? keyed(track.alpha, t, smooth) : 1;
  const prop = (track.prop || []).find(([t0, t1]) => t >= t0 && t < t1)?.[2];
  return { ...pose, x, dir, flipK, alpha, prop, walking };
}
export function distance(keys, t, e = smooth) {
  let d = 0, prev = keyed(keys, 0, e);
  const n = Math.ceil(Math.max(0, t) * 30);
  for (let i = 1; i <= n; i++) { const v = keyed(keys, Math.min(t, i / 30), e); d += Math.abs(v - prev); prev = v; }
  return d;
}
