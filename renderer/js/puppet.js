// Faceless 2D puppet: a jointed character (hips, knees, shoulders, elbows, torso lean, head tilt) drawn in profile
// or three-quarter view, with poses blended by weight, a procedural walk cycle and timed gestures.
// FACELESS ALWAYS: the head is a plain shape under a ghutra or a hijab. This file never draws eyes, a mouth, a nose
// or eyebrows, in any skin.
// Angles are radians. Limbs: 0 = hanging straight down, positive = swung forward (toward the facing side).
// Elbows and knees: positive = bent (elbow bends forward and up, knee bends backward).
import { TAU, clamp, lerp } from './util.js';

// ---------------------------------------------------------------- skeleton (unit scale: about 290 px tall)
export const BONE = { thigh: 62, shin: 60, hipY: 124, torso: 104, upper: 46, fore: 44, headR: 25, neck: 10 };

const JOINTS = ['lean', 'head', 'nod', 'aNear', 'eNear', 'aFar', 'eFar', 'tNear', 'kNear', 'tFar', 'kFar', 'bob', 'shrug'];
export const POSE = {
  stand: { lean: 0.0, head: 0, nod: 0, aNear: 0.08, eNear: 0.12, aFar: -0.06, eFar: 0.1, tNear: 0.04, kNear: 0.02, tFar: -0.04, kFar: 0.02, bob: 0, shrug: 0 },
  // gestures (arms and head only; legs keep the base pose)
  phone: { aNear: 0.55, eNear: 1.95, head: 0.22, nod: 0.08 },
  think: { aNear: 0.35, eNear: 2.55, aFar: 0.12, eFar: 1.35, head: -0.12, nod: -0.04 },
  chest: { aNear: 0.25, eNear: 2.05, head: 0.1, lean: 0.03 },
  wave_small: { aNear: 0.35, eNear: 1.55, head: 0.05 },
  wave_big: { aNear: 2.75, eNear: 0.35, head: -0.12, lean: -0.04 },
  shake: { aNear: 1.2, eNear: 0.3, head: 0.02, lean: 0.03 },
  sad: { head: 0.42, nod: 0.12, lean: 0.07, aNear: 0.02, aFar: 0.0, shrug: -0.6 },
  open: { aNear: 0.9, eNear: 0.75, aFar: 0.55, eFar: 0.6, head: -0.08 },
  point: { aNear: 1.45, eNear: 0.08, head: -0.05 },
};
// oscillations layered on top of a gesture (amplitude, speed in rad/s, joint)
const WIGGLE = { wave_small: [['eNear', 0.22, 9]], wave_big: [['eNear', 0.42, 11], ['aNear', 0.08, 11]], shake: [['aNear', 0.09, 13]] };

export function blendPose(base, over, w) {
  if (!over || w <= 0) return base;
  const o = { ...base };
  for (const k of JOINTS) if (over[k] !== undefined) o[k] = lerp(base[k], over[k], clamp(w));
  return o;
}

// walk cycle: phase in radians; amount 0..1 fades it in and out
export function walkPose(base, phase, amount = 1) {
  const s = Math.sin(phase), c = Math.cos(phase);
  const w = {
    tNear: 0.42 * s, kNear: 0.1 + 0.62 * Math.max(0, -c) * (s > -0.2 ? 1 : 0.6),
    tFar: -0.42 * s, kFar: 0.1 + 0.62 * Math.max(0, c) * (s < 0.2 ? 1 : 0.6),
    aNear: -0.34 * s, eNear: 0.32, aFar: 0.34 * s, eFar: 0.32,
    lean: 0.05, bob: Math.abs(c) * 5, head: 0.02,
  };
  const o = { ...base };
  for (const k of Object.keys(w)) o[k] = lerp(base[k], w[k], amount);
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
  for (const [k, amp, sp] of WIGGLE[name] || []) o[k] = (o[k] ?? 0) + Math.sin(t * sp) * amp;
  return o;
}

// forward kinematics of the near hand (for handshakes and props), relative to the feet point, facing right, scale 1
export function nearHand(p) {
  const hipY = -BONE.hipY - (p.bob || 0);
  const sh = rot(0, -BONE.torso, p.lean);
  const sx = sh.x + 4, sy = hipY + sh.y + 8;
  const e = rot(0, BONE.upper, -p.aNear);
  const h = rot(0, BONE.fore, -(p.aNear + p.eNear));
  return { x: sx + e.x + h.x, y: sy + e.y + h.y };
}
function rot(x, y, a) { const c = Math.cos(a), s = Math.sin(a); return { x: x * c - y * s, y: x * s + y * c }; }

// ---------------------------------------------------------------- drawing
// skin: { robe, robeShade, robeShade2, limb, limbShade, hand, head, ghutra, agal, cap, sash, shoe, line, lw, hijab, jitter }
// p: pose + { x, y, s, dir (1 = facing right, -1 = left), flipK (turn squash, -1..1), alpha, prop: 'phone' }
export function drawPuppet(ctx, p, skin, t = 0) {
  const s = p.s ?? 1, dir = p.dir ?? 1, k = p.flipK ?? dir;
  ctx.save();
  ctx.globalAlpha *= p.alpha ?? 1;
  ctx.translate(p.x, p.y);
  ctx.scale(s * k, s);
  const J = skin.jitter ? (x, y, i) => skin.jitter(x, y, i, t) : (x, y) => [x, y];
  const hipY = -BONE.hipY - (p.bob || 0);
  const line = skin.line, lw = (skin.lw || 0) / s;

  // shadow on the ground
  if (skin.shadow) {
    ctx.fillStyle = skin.shadow;
    ctx.beginPath(); ctx.ellipse(0, 2, 42, 7, 0, 0, TAU); ctx.fill();
  }
  // legs (far first)
  const leg = (th, kn, near) => {
    const kx = Math.sin(th) * BONE.thigh, ky = hipY + Math.cos(th) * BONE.thigh;
    const sa = th - kn;
    const ax = kx + Math.sin(sa) * BONE.shin, ay = ky + Math.cos(sa) * BONE.shin;
    limb(ctx, J, [[(near ? 6 : -6), hipY], [kx, ky], [ax, ay]], near ? skin.limb : skin.limbShade, 15, line, lw, 1);
    ctx.fillStyle = skin.shoe || skin.limbShade;
    ctx.beginPath(); ctx.ellipse(ax + 9, ay + 4, 14, 6.5, 0, 0, TAU); ctx.fill();
    if (line) { ctx.strokeStyle = line; ctx.lineWidth = lw; ctx.stroke(); }
    return { x: ax, y: ay };
  };
  const fa = leg(p.tFar, p.kFar, false);
  // torso frame
  const lean = p.lean, sh = rot(0, -BONE.torso, lean);
  const shY = hipY + sh.y + 8, shX = sh.x;
  // far arm behind the robe
  const arm = (a, e, near) => {
    const sx = shX + (near ? 4 : -4), sy = shY + (near ? 0 : 2) - (p.shrug || 0) * 4;
    const el = rot(0, BONE.upper, -a), ha = rot(0, BONE.fore, -(a + e));
    const ex = sx + el.x, ey = sy + el.y, hx = ex + ha.x, hy = ey + ha.y;
    limb(ctx, J, [[sx, sy], [ex, ey], [hx, hy]], near ? skin.robe : skin.robeShade, 16, line, lw, near ? 3 : 2);
    ctx.fillStyle = skin.hand;
    ctx.beginPath(); ctx.arc(...J(hx, hy, near ? 40 : 41), 7.5, 0, TAU); ctx.fill();
    if (line) { ctx.strokeStyle = line; ctx.lineWidth = lw; ctx.stroke(); }
    return { x: hx, y: hy };
  };
  arm(p.aFar, p.eFar, false);
  const na = leg(p.tNear, p.kNear, true);
  // robe (thobe / abaya): shoulders to a hem above the ankles, its width follows the stride
  const hemY = Math.min(fa.y, na.y) - 20;
  const xs = [fa.x, na.x];
  const hx0 = Math.min(...xs) - 16, hx1 = Math.max(...xs) + 16;
  ctx.fillStyle = skin.robe;
  ctx.beginPath();
  ctx.moveTo(...J(shX - 22, shY + 2, 1));
  ctx.quadraticCurveTo(...J(shX - 26 + (hx0 - shX) * 0.25, (shY + hemY) / 2, 2), ...J(hx0, hemY, 3));
  ctx.quadraticCurveTo(...J((hx0 + hx1) / 2, hemY + 5, 4), ...J(hx1, hemY, 5));
  ctx.quadraticCurveTo(...J(shX + 24 + (hx1 - shX) * 0.25, (shY + hemY) / 2, 6), ...J(shX + 20, shY + 2, 7));
  ctx.quadraticCurveTo(...J(shX, shY - 8, 8), ...J(shX - 22, shY + 2, 1));
  ctx.closePath(); ctx.fill();
  if (skin.robeShade2) {           // one-sided shading for flat styles
    ctx.save(); ctx.clip();
    ctx.fillStyle = skin.robeShade2;
    ctx.fillRect(Math.min(hx0, shX - 30), shY - 10, 18, hemY - shY + 20);
    ctx.restore();
  }
  if (line) { ctx.strokeStyle = line; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.stroke(); }
  if (skin.sash) {
    ctx.strokeStyle = skin.sash; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(...J(shX - 14, shY + 6, 9)); ctx.lineTo(...J(shX + 12 + (hx1 - shX) * 0.1, shY + 70, 10)); ctx.stroke();
  }
  // head: faceless shape, then the head cover
  const hc = rot(0, -(BONE.neck + BONE.headR), lean + p.head);
  const hx = shX + hc.x + 2, hy = shY + hc.y + (p.nod || 0) * 10;
  ctx.save();
  ctx.translate(hx, hy); ctx.rotate(p.head * 0.6);
  if (skin.hijab) {
    ctx.fillStyle = skin.hijab;
    ctx.beginPath(); ctx.ellipse(0, 2, BONE.headR + 5, BONE.headR + 7, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-BONE.headR - 5, 4); ctx.quadraticCurveTo(-30, 40, -18, 52); ctx.lineTo(20, 50); ctx.quadraticCurveTo(28, 30, BONE.headR + 5, 4); ctx.fill();
    ctx.fillStyle = skin.head;
    ctx.beginPath(); ctx.ellipse(8, 4, BONE.headR - 9, BONE.headR - 6, 0, 0, TAU); ctx.fill();
  } else {
    ctx.fillStyle = skin.head;
    ctx.beginPath(); ctx.ellipse(...J(3, 2, 11), BONE.headR - 2, BONE.headR, 0, 0, TAU); ctx.fill();
    if (line) { ctx.strokeStyle = line; ctx.lineWidth = lw; ctx.stroke(); }
    if (skin.ghutra) {
      // the cloth falls behind the head onto the back (the back is -x when facing right)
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
    }
  }
  ctx.restore();
  // near arm in front of the robe, and the prop in its hand
  const hand = arm(p.aNear, p.eNear, true);
  if (p.prop === 'phone') {
    ctx.save(); ctx.translate(hand.x, hand.y); ctx.rotate(-0.5);
    ctx.fillStyle = skin.phone || '#1d2330';
    roundRect(ctx, -7, -24, 15, 26, 3); ctx.fill();
    ctx.fillStyle = skin.screen || '#9fd3ff';
    ctx.globalAlpha *= p.screenGlow ?? 0.9;
    roundRect(ctx, -5, -21, 11, 19, 2); ctx.fill();
    ctx.restore();
  }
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

// ---------------------------------------------------------------- timeline of one character
// track: { x: [[t, x], ...], dir: [[t, dir], ...], gest: [[t0, t1, name], ...], alpha: [[t, a], ...], prop, seed }
export function actorAt(track, t) {
  const x = keyed(track.x, t, smooth);
  const xPrev = keyed(track.x, t - 1 / 30, smooth);
  const speed = Math.abs(x - xPrev) * 30;
  // turn: the last dir key before t, with a 0.24 s squash through zero
  let dir = track.dir[0][1], flipK = dir;
  for (let i = 1; i < track.dir.length; i++) {
    const [tk, d] = track.dir[i];
    if (t >= tk) { const u = clamp((t - tk) / 0.24); dir = d; flipK = lerp(-d, d, smooth(u)); }
  }
  // walking amount from speed; phase from distance walked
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
const smooth = (u) => u * u * (3 - 2 * u);
export function keyed(keys, t, e = smooth) {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [t1, v1] = keys[i], [t0, v0] = keys[i - 1];
    if (t <= t1) return lerp(v0, v1, e(clamp((t - t0) / Math.max(1e-6, t1 - t0))));
  }
  return keys[keys.length - 1][1];
}
// distance walked up to t (sampled, deterministic)
function distance(keys, t) {
  let d = 0, prev = keyed(keys, 0);
  const n = Math.ceil(t * 30);
  for (let i = 1; i <= n; i++) { const v = keyed(keys, Math.min(t, i / 30)); d += Math.abs(v - prev); prev = v; }
  return d;
}
