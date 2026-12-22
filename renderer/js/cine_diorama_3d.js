// «ديوراما ثلاثية الأبعاد» — the 3D miniature-world style for the podcast reels.
// Page contract: ?data=<render_data.json> [&export=1] -> window.R = { ready, fontsOk, warnings, renderAt(t) }.
// renderAt(t) is a pure function of t: seeded hashes only, no clock, no state carried between frames.
import * as THREE from 'three';
import { PAL, rnd, buildForge, buildOffice, placeAnvil, posePerson, makeSky, glowTex } from './cine_diorama_3d_world.js';
import { makeOverlay } from './cine_diorama_3d_overlay.js';

const R = (window.R = { ready: false, fontsOk: {}, warnings: [], renderAt: () => {} });

// ---------- easing / keyframes ----------
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, u) => a + (b - a) * u;
const ss = (a, b, x) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const eio = (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
const eo = (u) => 1 - Math.pow(1 - u, 4);
const ei = (u) => u * u * u;
const e2 = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2);
const back = (u) => { const s = 1.35, v = u - 1; return 1 + (s + 1) * v * v * v + s * v * v; };
const mixV = (a, b, u) => (Array.isArray(a) ? a.map((v, i) => lerp(v, b[i], u)) : lerp(a, b, u));
function K(keys, t, ease = eio) { // [[t, v, ease?], ...]
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const t1 = keys[i + 1][0];
    if (t < t1) { const t0 = keys[i][0]; return mixV(keys[i][1], keys[i + 1][1], (keys[i + 1][2] || ease)((t - t0) / (t1 - t0))); }
  }
  return keys[keys.length - 1][1];
}
// 2-bone arm IK in the root frame of a person: returns [sx, sz, ex, wx] so the hand reaches `target` (world)
const _v = new THREE.Vector3();
function reach(P, target, side, shY = 1.17, wx = 0) {
  P.root.updateMatrixWorld(true);
  _v.copy(target); P.root.worldToLocal(_v);
  const fx = _v.x - side * 0.235, up = _v.y - shY - (P.body.position.y || 0), fw = _v.z;
  const a = 0.29, b = 0.3, d = Math.min(Math.max(Math.hypot(fw, up, fx), 0.12), a + b - 0.005);
  const phi = Math.atan2(Math.hypot(fw, fx * 0.0), -up) * Math.sign(fw || 1), al = Math.acos((a * a + d * d - b * b) / (2 * a * d)), te = Math.acos((a * a + b * b - d * d) / (2 * a * b));
  return [-(phi - al), Math.atan2(fx, Math.hypot(fw, up)) * 0.9, -(Math.PI - te), wx];
}
const vnoise = (x, seed = 0) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(rnd(i * 31 + seed * 977), rnd((i + 1) * 31 + seed * 977), u) * 2 - 1; };

// ---------- the story timeline (video seconds) ----------
const T = {
  cover: 1.0,
  strikes: [1.1, 1.68, 2.26, 2.84, 3.42],
  dip: 4.0, rise: 4.24, top: 4.85,
  takbir: [5.1, 5.5, 5.9],
  lower0: 9.55, lower1: 10.75, release: 11.0,
  walk1: [11.25, 12.35], hang: [12.38, 12.6], door: [12.85, 13.4], walkOut: [13.0, 14.6],
  whip: 14.6, punch: 17.78, dip2: 19.82,
};
// caption phrases (indices into words): break at each full stop; 2–5 words otherwise
const PLAN = [[0, 1, 2, 3, 4], [5, 6, 7], [8, 9, 10], [11, 12], [13], [14, 15, 16, 17], [18, 19, 20, 21], [22, 23], [24, 25, 26], [27, 28, 29], [30, 31, 32], [33, 34, 35], [36, 37, 38]];

// world time slows to a near-stop while the hammer hangs in the air (sparks, embers, flames hold their breath)
const speed = (t) => 1 - 0.965 * (ss(5.15, 6.3, t) - ss(9.35, 10.7, t));
const TAU = (() => { const dt = 1 / 600, n = Math.ceil(24 / dt) + 2, a = new Float32Array(n); for (let i = 1; i < n; i++) a[i] = a[i - 1] + speed((i - 0.5) * dt) * dt; return { a, dt }; })();
const tau = (t) => { const x = clamp(t, 0, 23.9) / TAU.dt, i = Math.floor(x); return lerp(TAU.a[i], TAU.a[i + 1], x - i); };

// ---------- the smith's poses: right arm [sx, sz, ex, wx] (shoulder pitch, abduction, elbow, wrist) ----------
const P_UP = [-2.75, -0.14, -1.05, -0.55], P_HIT = [-1.1, -0.07, -0.06, -0.28], P_HIGH = [-2.75, -0.1, -0.12, -0.1];
const P_DIP = [-0.82, -0.08, -0.12, -0.12], P_LOW = [-0.55, -0.12, 0.0, 0.23], P_HANG = [0.06, -0.12, -0.18, 0];
const P_REST = mixV(P_HIT, P_UP, 0.12), P_MID = mixV(P_HIT, P_UP, 0.4);
const L_TONGS = [-0.95, 0.24, -0.62, 0], L_HANG = [0.06, 0.12, -0.18, 0];
const A_LIFT_R = [-2.5, -0.32, -1.7, 0], A_LIFT_L = [-2.5, 0.32, -1.7, 0], A_PEG_R = [-2.35, -0.18, -0.55, 0], A_PEG_L = [-2.35, 0.18, -0.55, 0];
const A_PUSH = [-1.55, -0.1, -0.25, 0];
const SMITH0 = [-0.5, 0.35];

function smithRight(t) {
  const S = T.strikes;
  if (t < T.cover) return P_UP;
  if (t < S[0]) return mixV(P_UP, P_HIT, ei((t - T.cover) / (S[0] - T.cover)));
  for (let k = 0; k < S.length; k++) {
    const c = S[k], n = S[k + 1];
    if (n && t < n) {
      const u = t - c, P = n - c;
      if (u < 0.08) return mixV(P_HIT, P_MID, eo(u / 0.08));
      if (u < P * 0.68) return mixV(P_MID, P_UP, eio((u - 0.08) / (P * 0.68 - 0.08)));
      if (u < P * 0.78) return P_UP;
      return mixV(P_UP, P_HIT, ei((u - P * 0.78) / (P * 0.22)));
    }
  }
  const c = S[S.length - 1];
  if (t < c + 0.12) return mixV(P_HIT, P_REST, eo((t - c) / 0.12));
  if (t < T.dip) return P_REST;
  if (t < T.rise) return mixV(P_REST, P_DIP, eio((t - T.dip) / (T.rise - T.dip)));
  if (t < T.top) return mixV(P_DIP, P_HIGH, back((t - T.rise) / (T.top - T.rise)));
  if (t < T.lower0) return P_HIGH;
  if (t < T.lower1) return mixV(P_HIGH, P_LOW, e2((t - T.lower0) / (T.lower1 - T.lower0)));
  if (t < T.release + 0.05) return P_LOW;
  return null; // after the release: handled by the walk
}

// walking along waypoints [[t, x, z], ...] with eased segments; returns position, speed, step phase
function walkPath(keys, t, stride = 0.48) {
  let dist = 0;
  if (t <= keys[0][0]) return { x: keys[0][1], z: keys[0][2], moving: 0, phase: 0 };
  for (let i = 0; i < keys.length - 1; i++) {
    const [t0, x0, z0] = keys[i], [t1, x1, z1] = keys[i + 1];
    const len = Math.hypot(x1 - x0, z1 - z0);
    if (t < t1) {
      const u = (t - t0) / (t1 - t0), e = len > 0.01 ? e2(u) : 0;
      const sp = len > 0.01 ? Math.sin(Math.PI * u) : 0;
      return { x: lerp(x0, x1, e), z: lerp(z0, z1, e), moving: clamp(sp * 1.6), phase: (dist + len * e) / stride };
    }
    dist += len;
  }
  const l = keys[keys.length - 1];
  return { x: l[1], z: l[2], moving: 0, phase: dist / stride };
}
const SMITH_PATH = [[T.walk1[0], SMITH0[0], SMITH0[1]], [T.walk1[1], 1.02, -1.78], [12.72, 1.02, -1.78], [13.08, 1.72, -2.22], [14.6, 1.8, -5.5], [19.0, 1.8, -8.3], [22.7, 1.8, -9.45]];
const SMITH_YAW = [[11.1, Math.PI / 2], [11.38, 2.54], [12.25, 2.54], [12.42, Math.PI], [12.66, Math.PI], [12.8, 2.1], [13.1, 2.4], [13.3, Math.PI]];
const APPR0 = [0.12, -1.86];
const APPR_PATH = [[11.35, APPR0[0], APPR0[1]], [12.3, 1.3, -1.25], [13.15, 1.3, -1.25], [13.55, 1.78, -2.4], [14.6, 1.8, -4.7], [19.0, 1.8, -7.7], [22.7, 1.8, -8.85]];
const APPR_YAW = [[11.2, -Math.PI / 2], [11.45, 1.15], [12.2, 1.15], [12.45, 2.6], [13.1, 2.6], [13.3, Math.PI * 0.9], [13.6, Math.PI]];

// «لا مش هتحصل»: back to the smith himself, upright and calm beside the anvil, the hammer resting at his side
function smithEndPose(t) {
  const breath = Math.sin((t - T.dip2) * 2.2) * 0.006;
  return { x: SMITH0[0] - 0.05, z: SMITH0[1] - 0.05, yaw: K([[T.dip2, 1.75], [21.2, 1.95]], t), lean: -0.02, squash: 1 + breath, bob: 0, step: 0, stepAmp: 0,
    hy: K([[20.0, 0.1], [21.0, 0.42]], t), hp: K([[20.0, 0.12], [21.0, -0.06]], t), R: [0.05, -0.1, -0.16, 0], L: [0.06, 0.1, -0.2, 0] };
}
function smithPose(t, W) {
  if (t >= T.dip2) return smithEndPose(t);
  const p = { x: SMITH0[0], z: SMITH0[1], yaw: Math.PI / 2, lean: 0, squash: 1, hy: 0, hp: 0.22, R: P_HANG, L: L_TONGS, bob: 0, step: 0, stepAmp: 0 };
  const R = smithRight(t);
  if (R) {
    p.R = R;
    // the body follows the arm: lean in at the hit, back at the top; a squash before the big rise
    const S = T.strikes;
    let lean = 0;
    if (t >= T.cover && t < S[S.length - 1] + 0.3) {
      const up = clamp((R[0] - P_HIT[0]) / (P_UP[0] - P_HIT[0]));
      lean = lerp(0.09, -0.05, up);
    }
    if (t >= S[S.length - 1] + 0.3) lean = K([[S[S.length - 1] + 0.3, 0.06], [T.dip, 0.06], [T.rise, 0.11], [T.top, -0.07, back], [5.2, -0.04], [T.lower0, -0.04], [T.lower1, 0.32], [T.release + 0.05, 0.32], [T.release + 0.3, 0.0]], t);
    if (t < T.cover) lean = -0.05;
    p.lean = lean;
    p.squash = K([[T.dip, 1], [T.rise, 0.965], [T.top, 1.025, back], [5.3, 1.0], [T.lower0, 1], [T.lower1, 0.9], [T.release + 0.05, 0.9], [T.release + 0.3, 1]], t);
    p.bob = K([[T.lower0, 0], [T.lower1, W.lowBob || 0], [T.release + 0.05, W.lowBob || 0], [T.release + 0.3, 0]], t);
    // the head leads: it looks at the iron, lifts with the rise, turns to the call, then back down to the anvil
    p.hp = K([[3.6, 0.28], [T.dip, 0.3], [T.rise + 0.05, 0.05], [T.top, -0.08], [5.25, -0.08], [5.75, -0.2], [9.25, -0.2], [9.6, 0.3], [10.6, 0.42], [11.2, 0.1]], t);
    p.hy = K([[5.2, 0], [5.8, 0.55], [9.2, 0.55], [9.65, 0.0]], t);
    p.twist = K([[5.4, 0], [6.1, 0.12], [9.3, 0.12], [10.4, -0.6], [T.release + 0.05, -0.6], [T.release + 0.4, 0]], t);
    let LT = L_TONGS;
    if (W.tongsEnd) { posePerson(W.smith, { ...p, L: L_TONGS }); W.smith.root.position.y = W.smithDy || 0; LT = reach(W.smith, W.tongsEnd, 1, 1.17 * (p.squash || 1)); }
    p.L = mixV(LT, L_HANG, eio(clamp((t - 9.6) / 0.5))); // he lets go of the tongs as he lowers the hammer
    if (t >= T.release) p.R = mixV(P_LOW, P_HANG, eio(clamp((t - T.release) / 0.3)));
    return p;
  }
  // after the release: walk to the peg (taking the apron off on the way), hang it, push the door, walk out
  const w = walkPath(SMITH_PATH, t);
  p.x = w.x; p.z = w.z; p.step = w.phase; p.stepAmp = w.moving; p.bob = Math.abs(Math.sin(w.phase * Math.PI * 2)) * 0.025 * w.moving;
  p.yaw = K(SMITH_YAW, t); p.hp = K([[T.release, 0.1], [11.5, 0.0], [12.3, -0.05], [12.6, -0.15], [13.0, 0.0]], t);
  p.lean = 0.05 * w.moving;
  const swing = Math.sin(w.phase * Math.PI * 2) * 0.35 * w.moving;
  let R2 = [P_HANG[0] + swing, P_HANG[1], P_HANG[2] - 0.1 * w.moving, 0], L2 = [L_HANG[0] - swing, L_HANG[1], L_HANG[2] - 0.1 * w.moving, 0];
  const lift = K([[11.4, 0], [11.7, 1], [12.0, 1], [12.3, 0.0]], t), peg = K([[12.25, 0], [12.45, 1], [12.62, 1], [12.85, 0]], t), push = K([[12.78, 0], [12.98, 1], [13.25, 1], [13.5, 0]], t);
  R2 = mixV(mixV(mixV(R2, A_LIFT_R, lift), A_PEG_R, peg), A_PUSH, push);
  L2 = mixV(mixV(L2, A_LIFT_L, lift), A_PEG_L, peg);
  p.R = R2; p.L = L2;
  return p;
}
function apprPose(t, W) {
  const p = { x: APPR0[0], z: APPR0[1], yaw: -Math.PI / 2, lean: 0, squash: 1, hy: 0, hp: 0.15, bob: 0, step: 0, stepAmp: 0 };
  // pumping the bellows until the call: push the lever down (0.35 s), let it rise (0.55 s)
  const pump = bellowsOpen(t);
  if (t < 11.35) {
    p.lean = lerp(0.12, 0.02, pump);
    if (W.handle) { posePerson(W.appr, p); p.R = reach(W.appr, W.handle.clone().add(new THREE.Vector3(0, 0, 0.09)), -1); p.L = reach(W.appr, W.handle.clone().add(new THREE.Vector3(0, 0, -0.09)), 1); }
    p.squash = lerp(0.975, 1, pump);
    p.hp = 0.2; p.hy = 0; // he only stops: the second worker stays quiet at the call
    p.R = mixV(p.R, [0.06, -0.12, -0.18, 0], ss(11.0, 11.35, t)); p.L = mixV(p.L, [0.06, 0.12, -0.18, 0], ss(11.0, 11.35, t));
    return p;
  }
  const w = walkPath(APPR_PATH, t);
  p.x = w.x; p.z = w.z; p.step = w.phase; p.stepAmp = w.moving; p.bob = Math.abs(Math.sin(w.phase * Math.PI * 2)) * 0.025 * w.moving;
  p.yaw = K(APPR_YAW, t); p.lean = 0.05 * w.moving;
  const swing = Math.sin(w.phase * Math.PI * 2) * 0.35 * w.moving;
  p.R = [0.06 + swing, -0.12, -0.2, 0]; p.L = [0.06 - swing, 0.12, -0.2, 0];
  p.hy = K([[12.3, 0], [12.5, -0.5], [13.0, -0.5], [13.2, 0]], t);
  return p;
}
// bellows opening 0..1 (1 = open). Pumped until the call, then held half open.
function bellowsOpen(t) {
  if (t >= 5.1) return K([[5.1, 0.6], [5.4, 0.55]], t);
  const P = 0.9, u = ((t + 10) % P) / P;
  return u < 0.38 ? 1 - eio(u / 0.38) : eio((u - 0.38) / 0.62);
}
function pumpFlare(t) { // the fire breathes after each push
  if (t >= 5.6) return 0;
  const P = 0.9, u = ((t + 10) % P) / P;
  return u < 0.38 ? eio(u / 0.38) : Math.exp(-(u - 0.38) * 6);
}

// the apron rises along the body as he lifts it off (on the way to the peg)
function apronLift(a, t) { const l = K([[11.4, 0], [11.7, 1], [12.0, 1], [12.3, 0.6]], t); a.position.set(0, 0.22 * l, 0.03 * l); a.rotation.set(-0.1 * l, 0, 0); }

// ---------- the modern man ----------
const TAPS = [14.72, 15.28, 15.7], KAMMIL = [15.9, 16.48, 17.16];
function clerkPose(t) {
  const p = { x: 1.0, z: 0.05, yaw: -Math.PI / 2, lean: 0.06, squash: 1, hy: 0, hp: 0.2, bob: 0 };
  const type = (side, k) => [-1.18, side * 0.12, -0.6 + 0.07 * Math.sin(t * 2 * Math.PI * 6.5 + k) * ss(0, 0.2, 1), 0.25];
  let R = type(-1, 0), L = type(1, 2.1);
  // the pats: «طب طب طب» (the left hand, near us, pats the air toward the phone: okay, okay, okay)
  const pat = K([[14.5, 0], [14.66, 1], [15.82, 1], [16.0, 0]], t);
  let patBob = 0; for (const c of TAPS) patBob += Math.exp(-Math.pow((t - c - 0.06) / 0.07, 2));
  const P_PAT = [-1.55, 0.3, -0.75 + 0.32 * patBob, -0.35 - 0.3 * patBob];
  L = mixV(L, P_PAT, pat);
  // «كمل»: back to the keyboard, typing hard, a nod on each word
  let nod = 0; for (const c of KAMMIL) nod += Math.exp(-Math.pow((t - c - 0.08) / 0.09, 2));
  // «مرة دي بس» / «ده مرة واحدة»: one finger up
  const fing = K([[17.7, 0], [17.92, 1, back], [19.95, 1]], t);
  let emph = 0; for (const c of [18.22, 19.28, 19.5]) emph += Math.exp(-Math.pow((t - c - 0.05) / 0.08, 2));
  const P_FING = [-1.75, 0.34, -1.55 + 0.12 * emph, 0.1];
  L = mixV(L, P_FING, fing);
  p.R = R; p.L = L;
  p.hy = K([[14.55, 0.05], [14.75, 0.45], [15.8, 0.45], [16.0, 0]], t) + 0.06 * vnoise(t * 0.7, 3);
  p.hp = K([[14.55, 0.2], [14.75, 0.42], [15.8, 0.42], [16.0, 0.18]], t) + 0.14 * nod + 0.05 * emph - 0.12 * fing;
  p.lean = 0.06 + 0.04 * nod;
  p.finger = fing;
  return p;
}

// ---------- shots: cameras (positions in world units), focus subject ----------
const OFF = new THREE.Vector3(60, 0, 0); // the office diorama sits away from the forge
const SHOTS = [
  // the key image: low angle, the smith with the hammer up, the minaret over the wall, the title in the dusk sky
  { t0: 0, t1: T.cover + 0.05, set: 'forge', keys: [[0, [-2.15, 0.72, 6.5], [0.1, 2.75, -2.6], 46], [1.05, [-2.12, 0.73, 6.43], [0.1, 2.75, -2.6], 46]], focus: 'smith', wideFocus: 0.1 },
  // at work: high three-quarter view, slow push in; the action sits in the middle, above the captions
  { t0: T.cover + 0.05, t1: 4.15, set: 'forge', keys: [[1.05, [3.3, 5.0, 6.4], [-0.25, 0.55, 0.05], 40], [4.15, [2.65, 4.3, 5.25], [-0.2, 0.6, 0.05], 40]], focus: 'anvil' },
  // low angle: the rise, the call from the minaret over the wall, the frozen hammer (slow push in: hammer, hand, anvil),
  // then the camera follows the hammer down to the floor beside the anvil
  { t0: 4.15, t1: 11.2, set: 'forge', keys: [[4.15, [-2.25, 0.86, 4.6], [0.4, 1.85, -2.0], 42], [6.4, [-2.0, 0.95, 4.1], [0.3, 1.8, -1.6], 41], [9.5, [-0.75, 1.12, 3.8], [0.1, 1.5, 0.2], 40], [10.8, [0.75, 1.3, 4.15], [-0.05, 0.5, 0.45], 40], [11.2, [0.76, 1.29, 4.13], [-0.05, 0.49, 0.45], 40]], focus: 'hammer', spline: true },
  // work is over: wide, then the camera cranes over the wall and follows them down the street to the mosque
  { t0: 11.2, t1: T.whip, set: 'forge', keys: [[11.2, [3.4, 4.9, 6.6], [0.5, 0.6, -0.4], 40], [12.7, [3.2, 4.7, 5.4], [1.1, 0.8, -1.2], 40], [14.6, [2.6, 6.8, 0.6], [1.8, 0.7, -7.2], 40]], focus: 'smith', spline: true },
  // today: the office diorama (cool), slow drift; then a closer shot on «one more» (the whole upper body, the finger, the screen)
  { t0: T.whip, t1: T.punch, set: 'office', keys: [[14.6, [3.1, 3.4, 4.4], [0.3, 0.95, -0.35], 40], [17.78, [2.45, 2.95, 3.65], [0.35, 1.0, -0.35], 40]], focus: 'clerk' },
  { t0: T.punch, t1: T.dip2, set: 'office', keys: [[17.78, [2.55, 2.05, 2.95], [0.5, 1.0, -0.05], 38], [19.82, [2.4, 1.98, 2.75], [0.5, 1.0, -0.05], 38]], focus: 'clerk' },
  // the answer: the smith himself, calm, the hammer resting beside the anvil in warm light; then the slow pull-out
  { t0: T.dip2, t1: 99, set: 'forge', keys: [[19.82, [2.1, 1.85, 3.9], [-0.2, 0.42, 0.3], 40], [20.9, [1.98, 1.8, 3.68], [-0.2, 0.44, 0.3], 40], [22.62, [3.6, 10.2, 13.2], [1.0, 1.3, -4.6], 40]], focus: 'rest', ease: [e2, e2], wideFocus: 0.06 },
];
function shotAt(t) { for (const s of SHOTS) if (t >= s.t0 && t < s.t1) return s; return SHOTS[SHOTS.length - 1]; }
function camAt(s, t) {
  const ks = s.keys;
  let i = 0; while (i < ks.length - 2 && t >= ks[i + 1][0]) i++;
  const [t0, p0, g0, f0] = ks[i], [t1, p1, g1, f1] = ks[i + 1];
  const ease = (s.ease && s.ease[i]) || eio;
  const u = ease(clamp((t - t0) / (t1 - t0)));
  let pos, tgt;
  if (s.spline && ks.length > 2) {
    // Catmull-Rom through the keys; the first span starts from rest, the last one lands at rest
    const cr = (a, b, c, d, u) => a.map((_, k) => 0.5 * (2 * b[k] + (-a[k] + c[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (-a[k] + 3 * b[k] - 3 * c[k] + d[k]) * u * u * u));
    const P = (j) => ks[clamp(j, 0, ks.length - 1)];
    const uu = clamp((t - t0) / (t1 - t0)), last = ks.length - 2;
    const ux = i === 0 ? uu * uu * (2 - uu) : (i === last ? 1 - (1 - uu) * (1 - uu) * (1 + uu) : uu);
    pos = cr(P(i - 1)[1], p0, p1, P(i + 2)[1], ux); tgt = cr(P(i - 1)[2], g0, g1, P(i + 2)[2], ux);
  } else { pos = mixV(p0, p1, u); tgt = mixV(g0, g1, u); }
  return { pos, tgt, fov: lerp(f0, f1, u) };
}

// =====================================================================================
async function init() {
  const q = new URLSearchParams(location.search);
  const dataPath = q.get('data');
  if (!dataPath) throw new Error('cine_diorama_3d.html needs ?data=<render_data.json>');
  const data = await (await fetch('/' + dataPath)).json();

  // fonts (local files only); the renderer refuses fallbacks
  const FONTS = { 'Tajawal 800': '800 74px Tajawal', 'Tajawal 700': '700 48px Tajawal', 'Tajawal 500': '500 38px Tajawal', 'Aref Ruqaa 700': '700 172px "Aref Ruqaa"', 'Montserrat 600': '600 25px Montserrat' };
  const sample = data.words.map((w) => w.w).join(' ') + ' ' + data.title + ' ' + data.series + ' ' + data.credit + ' ' + (data.handle || '@without_riya2');
  for (const [k, f] of Object.entries(FONTS)) { await document.fonts.load(f, sample); R.fontsOk[k] = document.fonts.check(f, sample); }
  const logo = new Image(); logo.src = 'brand/without_riyaa_logo_round.png'; await logo.decode();

  // ---------- renderer ----------
  const GW = Number(q.get('gw') || 1080), GH = Math.round(GW * 16 / 9);
  const canvas = document.getElementById('gl');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(1); renderer.setSize(GW, GH, false);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.autoClear = true;
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog('#7C6A86', 16, 48);
  const camera = new THREE.PerspectiveCamera(40, 9 / 16, 0.05, 200);
  const sky = makeSky(); scene.add(sky);

  // ---------- worlds ----------
  const F = buildForge(); scene.add(F.group);
  // screen + window textures for the office
  const scrC = document.createElement('canvas'); scrC.width = 320; scrC.height = 200;
  const scrTex = new THREE.CanvasTexture(scrC); scrTex.colorSpace = THREE.SRGBColorSpace;
  const winC = document.createElement('canvas'); winC.width = 512; winC.height = 352; paintWindow(winC);
  const winTex = new THREE.CanvasTexture(winC); winTex.colorSpace = THREE.SRGBColorSpace;
  const O = buildOffice(scrTex, winTex); O.group.position.copy(OFF); scene.add(O.group);
  // the finger for «مرة واحدة»
  const finger = new THREE.Mesh(new THREE.CapsuleGeometry(0.019, 0.07, 3, 8), F.smith.armL.hand.children[0].material);
  finger.position.set(0, -0.1, 0.0); O.clerk.armL.hand.add(finger);

  // ---------- lights: the same five lights serve both sets (no shader recompiles at the cuts) ----------
  const hemi = new THREE.HemisphereLight('#6A7DB5', '#4A3426', 1.0); scene.add(hemi);
  const dir = new THREE.DirectionalLight('#FFB08A', 0.5); dir.position.set(6, 6, 5); scene.add(dir, dir.target);
  const spot = new THREE.SpotLight('#FF8A3D', 30, 0, 1.05, 0.85, 1.6); scene.add(spot, spot.target);
  spot.castShadow = true; spot.shadow.mapSize.set(1024, 1024); spot.shadow.bias = -0.0008; spot.shadow.normalBias = 0.025; spot.shadow.radius = 3;
  spot.shadow.camera.near = 0.3; spot.shadow.camera.far = 14;
  const ptA = new THREE.PointLight('#FF7A2A', 6, 7, 1.6); scene.add(ptA);
  const ptB = new THREE.PointLight('#FFB36B', 4, 9, 1.4); scene.add(ptB);

  // ---------- embers, sparks, dust: one Points cloud, positions computed from t ----------
  const NP = 340;
  const pGeo = new THREE.BufferGeometry();
  const pPos = new Float32Array(NP * 3), pCol = new Float32Array(NP * 3), pSize = new Float32Array(NP);
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3)); pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3)); pGeo.setAttribute('size', new THREE.BufferAttribute(pSize, 1));
  const pMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    uniforms: { scale: { value: GH * 0.5 / 0.38 * 0.55 } },
    vertexShader: `attribute float size; attribute vec3 color; varying vec3 vC; uniform float scale;
      void main(){ vC = color; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = max(size * scale / -mv.z, 0.0); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `varying vec3 vC; void main(){ vec2 d = gl_PointCoord - 0.5; float r = length(d); float a = smoothstep(0.5, 0.0, r); a = a*a; gl_FragColor = vec4(vC * a, a); }`,
  });
  const points = new THREE.Points(pGeo, pMat); points.frustumCulled = false; scene.add(points);

  // ---------- post: scene -> HDR target -> half-res blur -> final (tilt-shift, rings, grade, grain) ----------
  const rtScene = new THREE.WebGLRenderTarget(GW, GH, { type: THREE.HalfFloatType, samples: 4, depthTexture: new THREE.DepthTexture(GW, GH) });
  const BW = 270, BH = 480; // the tilt-shift blur lives at quarter resolution of the frame
  const rtA = new THREE.WebGLRenderTarget(BW, BH, { type: THREE.HalfFloatType, depthBuffer: false });
  const rtB = new THREE.WebGLRenderTarget(BW, BH, { type: THREE.HalfFloatType, depthBuffer: false });
  const quadVS = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
  const blurMat = new THREE.ShaderMaterial({
    uniforms: { tex: { value: null }, dir: { value: new THREE.Vector2() } }, vertexShader: quadVS, depthTest: false, depthWrite: false,
    fragmentShader: `uniform sampler2D tex; uniform vec2 dir; varying vec2 vUv;
      void main(){ vec3 c = texture2D(tex, vUv).rgb * 0.2270;
        c += (texture2D(tex, vUv + dir*1.3846).rgb + texture2D(tex, vUv - dir*1.3846).rgb) * 0.3162;
        c += (texture2D(tex, vUv + dir*3.2308).rgb + texture2D(tex, vUv - dir*3.2308).rgb) * 0.0703;
        gl_FragColor = vec4(c, 1.0); }`,
  });
  const finalMat = new THREE.ShaderMaterial({
    vertexShader: quadVS, depthTest: false, depthWrite: false,
    uniforms: {
      tSharp: { value: rtScene.texture }, tBlur: { value: rtB.texture }, tDepth: { value: rtScene.depthTexture }, aspect: { value: GW / GH },
      cNear: { value: 0.05 }, cFar: { value: 200 }, focusDist: { value: 4 }, dofK: { value: 7 }, dofFar: { value: 0.8 },
      focusY: { value: 0.5 }, focusHalf: { value: 0.16 }, focusSoft: { value: 0.22 },
      exposure: { value: 1 }, sat: { value: 1 }, cool: { value: 0 }, vign: { value: 0.28 }, grain: { value: 0.045 }, seed: { value: 0 },
      flood: { value: 0 }, whip: { value: 0 }, dip: { value: 0 }, ringC: { value: new THREE.Vector2(0.7, 0.8) }, ringR: { value: new THREE.Vector3() }, ringA: { value: new THREE.Vector3() },
    },
    fragmentShader: `uniform sampler2D tSharp, tBlur, tDepth; uniform float cNear, cFar, focusDist, dofK, dofFar; uniform float aspect, focusY, focusHalf, focusSoft, exposure, sat, cool, vign, grain, seed, flood, whip, dip;
      uniform vec2 ringC; uniform vec3 ringR, ringA; varying vec2 vUv;
      vec3 aces(vec3 x){ return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14), 0.0, 1.0); }
      float h12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      void main(){
        vec3 col;
        if (whip > 0.0005) { col = vec3(0.0); for (int i = 0; i < 14; i++) { float o = (float(i)/13.0 - 0.5) * whip; col += texture2D(tSharp, vUv + vec2(o, 0.0)).rgb; } col /= 14.0; }
        else col = texture2D(tSharp, vUv).rgb;
        vec3 bl = texture2D(tBlur, vUv).rgb;
        float m = smoothstep(focusHalf, focusHalf + focusSoft, abs(vUv.y - focusY));
        // depth of field of a macro lens: what is nearer or farther than the subject goes soft (capped far away)
        float dz = texture2D(tDepth, vUv).x; float dist = (cNear * cFar) / (cFar - (cFar - cNear) * dz);
        float coc = abs(1.0 / focusDist - 1.0 / dist) * dofK * focusDist * 0.5;
        float md = smoothstep(0.12, 0.85, coc) * (dist > focusDist ? dofFar : 1.0);
        m = max(m * 0.75, md);
        col = mix(col, bl, m * (1.0 - clamp(whip * 20.0, 0.0, 1.0)));
        // the takbir: soft rings of light expanding from the minaret, and a warm wash
        vec2 p = (vUv - ringC) * vec2(aspect, 1.0); float r = length(p), ring = 0.0;
        for (int i = 0; i < 3; i++) { float w = 0.016 + ringR[i] * 0.045; ring += ringA[i] * exp(-pow((r - ringR[i]) / w, 2.0)); }
        col += vec3(1.0, 0.74, 0.42) * ring * 0.9 + vec3(1.0, 0.7, 0.4) * ring * col * 1.2;
        col *= exposure * (1.0 + flood * 0.32);
        col = mix(col, col * vec3(1.1, 0.97, 0.8), flood * 0.55);
        col = aces(col);
        float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
        col = mix(vec3(l), col, sat);
        col = mix(col, col * vec3(0.88, 0.96, 1.08) + vec3(0.0, 0.006, 0.016), cool);
        vec2 q = (vUv - 0.5) * vec2(1.0, 1.0 / aspect) * vec2(aspect, aspect);
        float v = smoothstep(0.32, 0.95, length((vUv - 0.5) * vec2(1.0, 0.82)) * 1.45);
        col *= 1.0 - vign * v;
        col *= 1.0 - dip;
        col = pow(max(col, 0.0), vec3(1.0 / 2.2));
        col += (h12(floor(gl_FragCoord.xy / 2.0) + vec2(seed * 17.13, seed * 31.7)) - 0.5) * grain;
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  const postScene = new THREE.Scene(), postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), finalMat); quad.frustumCulled = false; postScene.add(quad);

  // ---------- the hammer follows the hand in world space, and ends upright on its head beside the anvil ----------
  const smith = F.smith, appr = F.appr, clerk = O.clerk;
  F.group.add(F.hammer);
  const restQ = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI / 2);
  const _hp = new THREE.Vector3(), _hq = new THREE.Quaternion(), _hs = new THREE.Vector3();
  let restPos = null;
  function syncHammer(t) {
    if (t >= T.release && restPos) { F.hammer.position.copy(restPos); F.hammer.quaternion.copy(restQ); return; }
    smith.armR.hand.updateWorldMatrix(true, false); smith.armR.hand.matrixWorld.decompose(_hp, _hq, _hs);
    const u = ss(10.15, 10.7, t); if (u > 0) _hq.slerp(restQ, u);
    F.hammer.position.copy(_hp); F.hammer.quaternion.copy(_hq); F.hammer.updateMatrixWorld(true);
  }
  // ---------- place the anvil where the hammer lands; measure the lowered pose ----------
  posePerson(smith, { ...smithPose(T.strikes[0], F), bob: 0 }); smith.root.updateMatrixWorld(true); syncHammer(T.strikes[0]);
  F.handTarget = smith.armL.hand.getWorldPosition(new THREE.Vector3());
  const hb = new THREE.Box3().setFromObject(F.hammerHead);
  const dy = placeAnvil(F, new THREE.Vector3((hb.min.x + hb.max.x) / 2, hb.min.y, (hb.min.z + hb.max.z) / 2));
  F.smithDy = dy;
  posePerson(smith, { ...smithPose(T.lower1 + 0.1, F), bob: 0 }); smith.root.position.y = dy; smith.root.updateMatrixWorld(true);
  F.lowBob = 0.4725 + 0.004 - smith.armR.hand.getWorldPosition(new THREE.Vector3()).y; // upright: the head's face meets the floor
  posePerson(smith, smithPose(T.release - 0.001, F)); smith.root.position.y = dy; smith.root.updateMatrixWorld(true);
  restPos = smith.armR.hand.getWorldPosition(new THREE.Vector3());
  F.restPos = restPos;
  // the apron's path from the body to the peg
  F.apronHung.position.copy(F.peg);
  posePerson(smith, smithPose(T.hang[0], F)); smith.root.position.y = dy; apronLift(smith.apron, T.hang[0]); smith.root.updateMatrixWorld(true);
  const apM0 = smith.apron.matrixWorld.clone();
  const ap0P = new THREE.Vector3(), ap0Q = new THREE.Quaternion(), ap0S = new THREE.Vector3(); apM0.decompose(ap0P, ap0Q, ap0S);
  const apronWorn = smith.apron, apronBody = smith.body;
  const apronCarrier = new THREE.Group(); F.group.add(apronCarrier);

  const overlay = makeOverlay(document.getElementById('ov'), data, logo, PLAN);
  R.warnings.push(...overlay.check());

  // colours reused per frame
  const C = (h) => new THREE.Color(h);
  const HEMI_F = [C('#6F86C6'), C('#3E3030')], HEMI_W = C('#B08E9A'), HEMI_O = [C('#A9BCD2'), C('#3A4250')];
  const tmpV = new THREE.Vector3();

  function paintScreen(t) {
    const x = scrC.getContext('2d'), W = 320, H = 200;
    x.fillStyle = '#102033'; x.fillRect(0, 0, W, H);
    x.fillStyle = '#1C3550'; x.fillRect(0, 0, W, 18);
    for (let i = 0; i < 3; i++) { x.fillStyle = ['#FF7A6B', '#FFD36B', '#7BE08F'][i]; x.beginPath(); x.arc(10 + i * 11, 9, 3.2, 0, 7); x.fill(); }
    // pages slide in on each «كمل»: the work loop goes on
    let page = 0, slide = 0; KAMMIL.forEach((c, k) => { if (t >= c) { page = k + 1; slide = clamp((t - c) / 0.22); } });
    const drawPage = (pg, ox) => {
      for (let r = 0; r < 9; r++) {
        const w = 60 + rnd(pg * 40 + r) * 190, y = 30 + r * 17;
        x.fillStyle = r === 0 ? '#8FD3FF' : (rnd(pg * 70 + r) > 0.7 ? '#5FA8D8' : '#5C7A99');
        x.fillRect(16 + ox + (r % 3 === 0 ? 0 : 14), y, w, 7);
      }
      x.fillStyle = '#244A6B'; x.fillRect(16 + ox, 182, 288, 6);
      x.fillStyle = '#8FD3FF'; x.fillRect(16 + ox, 182, 288 * ((t * 0.37 + pg * 0.3) % 1), 6);
    };
    if (slide < 1 && page > 0) drawPage(page - 1, -slide * W * 0.6);
    x.save(); x.globalAlpha = page > 0 ? eo(slide) : 1; drawPage(page, page > 0 ? (1 - eo(slide)) * 80 : 0); x.restore();
    if (Math.floor(t * 2.5) % 2) { x.fillStyle = '#DFF3FF'; x.fillRect(200, 30 + ((page * 3) % 9) * 17, 3, 9); }
    scrTex.needsUpdate = true;
  }

  // ---------- one frame ----------
  function renderAt(t) {
    t = clamp(t, 0, data.duration);
    const shot = shotAt(t), forge = shot.set === 'forge';
    const tw = tau(t);
    F.group.visible = forge; O.group.visible = !forge;

    // ===== forge state =====
    const fire = 1 - 0.62 * ss(11.25, 13.4, t);
    const flare = pumpFlare(t);
    const flick = 1 + 0.16 * vnoise(tw * 7.3, 1) + 0.09 * vnoise(tw * 17.1, 2);
    let flash = 0; for (const c of T.strikes) if (t >= c) flash += Math.exp(-(t - c) / 0.07);
    const heat = 1 - 0.8 * ss(9.6, 15.5, t);
    if (forge) {
      // the bellows first (the apprentice's hands follow its handle)
      const bo = bellowsOpen(t); F.bellowsTop.rotation.z = lerp(0.04, 0.3, bo);
      F.bellowsTop.updateMatrixWorld(true); F.handle = F.handleObj.getWorldPosition(new THREE.Vector3());
      // people
      const sp = smithPose(t, F); posePerson(smith, sp); smith.root.position.y = F.smithDy;
      const ap = apprPose(t, F); posePerson(appr, ap); appr.root.visible = t >= T.cover && t < T.dip2; // kept out of the key image and the ending
      const ending = t >= T.dip2;
      // the hammer: in the hand until it is set down beside the anvil
      syncHammer(t);
      // the apron: worn, lifted, carried to the peg, then hanging (with a small damped swing)
      if (t < T.hang[0] || ending) {
        if (apronWorn.parent !== apronBody) apronBody.add(apronWorn);
        apronWorn.visible = true; apronLift(apronWorn, ending ? 0 : t); apronWorn.scale.set(1, 1, 1);
        F.apronHung.visible = false;
      } else if (t < T.hang[1]) {
        const u = eio((t - T.hang[0]) / (T.hang[1] - T.hang[0]));
        if (apronWorn.parent !== apronCarrier) apronCarrier.add(apronWorn);
        apronWorn.position.set(0, 0, 0); apronWorn.rotation.set(0, 0, 0); apronWorn.visible = true;
        apronCarrier.position.lerpVectors(ap0P, tmpV.copy(F.peg).add(new THREE.Vector3(0, -1.05, 0.25)), u);
        apronCarrier.quaternion.copy(ap0Q); apronCarrier.scale.copy(ap0S).multiplyScalar(lerp(1, 0.85, u));
        F.apronHung.visible = false;
      } else {
        apronWorn.visible = false; F.apronHung.visible = true;
        const a = t - T.hang[1]; F.apronHung.rotation.z = 0.22 * Math.exp(-a * 2.2) * Math.sin(a * 9);
        F.apronHung.rotation.x = 0.05 * Math.exp(-a * 2) * Math.sin(a * 7 + 1);
      }
      // bellows
      const gap = lerp(0.07, 0.26, bo); F.leather.scale.y = gap; F.leather.position.y = 0.38 + gap / 2 - 0.0; F.leather.rotation.z = lerp(0.02, 0.15, bo);
      // fire
      F.flames.forEach((f) => { const k = f.userData.k; const s = fire * (0.72 + 0.38 * vnoise(tw * 5.2 + k * 3.7, 9 + k)) * (1 + 0.45 * flare); f.scale.set(0.8 + 0.2 * s, Math.max(0.05, s), 0.8 + 0.2 * s); f.rotation.z = 0.25 * vnoise(tw * 3.1 + k, 20 + k); f.rotation.x = 0.2 * vnoise(tw * 2.7 + k, 40 + k); });
      F.coalMats.forEach((m, i) => { m.emissiveIntensity = (0.5 + 0.9 * fire) * (flick + 0.4 * flare) * (i === 2 ? 0.7 : 1); });
      F.hearthGlow.material.opacity = 0.55 * fire * flick + 0.25 * flare; F.hearthGlow.scale.setScalar(F.hearthGlow.userData.base * (0.8 + 0.25 * fire));
      F.mouthGlow.material.opacity = 0.6 * (0.3 + 0.7 * fire) * flick;
      F.mouth.material.color.setRGB(1.0 * (0.35 + 0.65 * fire), 0.38 * (0.3 + 0.7 * fire), 0.1);
      // iron heat and the strike flash
      F.ironMat.emissiveIntensity = 0.25 + 2.4 * heat + 3.0 * flash;
      F.ironGlow.material.opacity = Math.min(1, 0.85 * heat + 0.9 * flash); F.ironGlow.scale.setScalar(0.55 + 0.5 * heat + 0.9 * flash);
      // door: ajar, then pushed wide open onto the warm street
      const open = K([[T.door[0], 0], [T.door[1], 1, back]], t);
      F.door.rotation.y = -lerp(0.42, 1.95, open);
      F.doorPool.material.opacity = 0.16 + 0.5 * open + 0.1 * ss(5.2, 5.8, t) * (1 - ss(8, 10, t));
      F.doorGlow.material.opacity = 0.3 + 0.35 * open;
      // the minaret lantern brightens with the call
      const call = ss(5.0, 5.35, t) * (1 - 0.5 * ss(8.0, 10.0, t));
      F.minaretGlow.material.opacity = 0.42 + 0.4 * call; F.minaretGlow.scale.setScalar(1.8 + 0.8 * call);
      F.windowGlows.forEach((g, i) => { g.material.opacity = 0.35 + 0.1 * vnoise(t * 0.8 + i, 70 + i); });
      F.lanternGlow.material.opacity = 0.6 + 0.08 * vnoise(tw * 4, 5);
      // lights
      const flood = 0.55 * ss(5.3, 5.85, t) * (1 - ss(6.3, 8.6, t)) + 0.12 * ss(5.9, 7, t) * (1 - ss(9.5, 11, t));
      hemi.color.copy(HEMI_F[0]).lerp(HEMI_W, flood * 0.9); hemi.groundColor.copy(HEMI_F[1]); hemi.intensity = 1.55 + 0.35 * flood;
      dir.color.set('#8EA6E0'); dir.intensity = 1.15; dir.position.set(-4, 7, -6); dir.target.position.set(0.5, 0, 0); // cool dusk rim from the sky
      spot.color.set('#FF8A3D'); spot.position.set(-1.62, 1.15, -1.05); spot.target.position.set(0.7, 0.55, 1.4);
      spot.angle = 1.05; spot.penumbra = 0.85; spot.intensity = 11 * (0.2 + 0.8 * fire) * flick * (1 + 0.3 * flare) + 5 * flash;
      ptA.color.set('#FF7A2A'); ptA.position.set(-2.0, 1.25, -1.35); ptA.intensity = 3.6 * (0.25 + 0.75 * fire) * flick * (1 + 0.4 * flare); ptA.distance = 5;
      ptB.color.set('#FFB36B'); ptB.position.set(1.8, 1.7, -3.3); ptB.intensity = 3 + 3.5 * open; ptB.distance = 9;
      scene.fog.color.set('#6E6A8A'); scene.fog.near = 16; scene.fog.far = 52;
      sky.material.uniforms.mode.value = 0; sky.material.uniforms.glowAmt.value = call;
      finalMat.uniforms.flood.value = flood;
    } else {
      // ===== office state =====
      const cp = clerkPose(t); posePerson(clerk, cp);
      finger.scale.setScalar(Math.max(0.001, cp.finger));
      paintScreen(t);
      const ring = 0.5 + 0.5 * Math.sin(t * Math.PI * 2 * 1.6);
      O.phoneGlow.material.opacity = 0.25 + 0.45 * ring; O.phoneGlow.scale.setScalar(0.35 + 0.25 * ring);
      O.phoneScreen.material.color.setRGB(0.55 + 0.35 * ring, 0.82 + 0.1 * ring, 1.0);
      O.screenGlow.material.opacity = 0.42 + 0.06 * Math.sin(t * 9.0);
      // the clock: the minutes run on while he says «one more»
      const mins = 41 + (t - 14.6) * 1.1 + 24 * ss(15.9, 19.7, t);
      O.minHand.rotation.z = -(mins / 60) * Math.PI * 2; O.hourHand.rotation.z = -((5 + mins / 60) / 12) * Math.PI * 2;
      O.secHand.rotation.z = -((t * 3.0) % 1) * Math.PI * 2;
      hemi.color.copy(HEMI_O[0]); hemi.groundColor.copy(HEMI_O[1]); hemi.intensity = 1.25;
      dir.color.set('#9DB4D8'); dir.intensity = 0.55; dir.position.set(OFF.x - 3, 5, -6); dir.target.position.set(OFF.x, 0, 0);
      spot.color.set('#E2EAF5'); spot.position.set(OFF.x + 1.2, 3.9, 2.0); spot.target.position.set(OFF.x + 0.4, 0.7, -0.2);
      spot.angle = 0.95; spot.penumbra = 0.9; spot.intensity = 34;
      O.screen.getWorldPosition(tmpV);
      ptA.color.set('#8FD3FF'); ptA.position.copy(tmpV).add(new THREE.Vector3(0.25, 0.05, 0.15)); ptA.intensity = 2.6 + 0.3 * Math.sin(t * 9.0); ptA.distance = 3;
      ptB.color.set('#7F9FD9'); ptB.position.set(OFF.x - 0.9, 1.8, -1.8); ptB.intensity = 3; ptB.distance = 6;
      scene.fog.color.set('#5A6475'); scene.fog.near = 14; scene.fog.far = 40;
      sky.material.uniforms.mode.value = 1; sky.material.uniforms.glowAmt.value = 0;
      finalMat.uniforms.flood.value = 0;
    }

    // ===== particles =====
    let n = 0;
    const put = (x, y, z, r, g, b, s) => { if (n >= NP) return; pPos[n * 3] = x; pPos[n * 3 + 1] = y; pPos[n * 3 + 2] = z; pCol[n * 3] = r; pCol[n * 3 + 1] = g; pCol[n * 3 + 2] = b; pSize[n] = s; n++; };
    if (forge) {
      const ct = F.iron.position;
      // sparks from each strike (in slowed world time), and a few flakes when the hammer lifts off the iron
      const bursts = T.strikes.map((c) => [c, 30, 1.0]).concat([[T.rise + 0.02, 22, 0.55]]);
      bursts.forEach(([c, N, pw], j) => {
        if (t < c) return;
        const age0 = tw - tau(c);
        for (let s = 0; s < N; s++) {
          const sd = j * 1000 + s * 7 + 3, life = (pw < 1 ? 1.4 : 0.55) + rnd(sd) * (pw < 1 ? 1.2 : 0.85);
          if (age0 > life) continue;
          const th = rnd(sd + 1) * Math.PI * 2, hs = (0.5 + rnd(sd + 2) * 1.7) * pw, vy = (1.1 + rnd(sd + 3) * 2.0) * pw, g = -6.5;
          const tl = (vy + Math.sqrt(vy * vy - 2 * g * (ct.y - 0.01))) / -g; // landing time
          const a = Math.min(age0, tl);
          const x = ct.x + Math.cos(th) * hs * a, z = ct.z + Math.sin(th) * hs * a * 0.8, y = Math.max(0.01, ct.y + 0.03 + vy * a + 0.5 * g * a * a);
          const k = age0 / life, b = Math.pow(1 - k, 1.3);
          put(x, y, z, b * 1.0, b * lerp(0.92, 0.42, k), b * lerp(0.62, 0.08, k), lerp(0.05, 0.022, k) * (pw < 1 ? 0.8 : 1));
        }
      });
      // embers rising from the hearth (and drifting into the room)
      for (let i = 0; i < 80; i++) {
        const P = 2.3 + rnd(i * 3 + 1) * 1.8, ph = rnd(i * 3 + 2) * P, cyc = Math.floor((tw + ph) / P), a = (tw + ph) - cyc * P, sd = i * 131 + cyc * 7;
        const x0 = -2.05 + (rnd(sd) - 0.5) * 0.6, z0 = -1.8 + (rnd(sd + 1) - 0.5) * 0.5;
        const out = rnd(sd + 2) > 0.45; // half of them escape out of the hearth into the room
        const vx = out ? 0.15 + rnd(sd + 3) * 0.35 : (rnd(sd + 3) - 0.5) * 0.1, vz = out ? 0.12 + rnd(sd + 4) * 0.35 : 0.05, vy = 0.3 + rnd(sd + 5) * 0.45;
        const x = x0 + vx * a + 0.08 * Math.sin(a * 2.1 + i), z = z0 + vz * a + 0.06 * Math.cos(a * 1.7 + i), y = 0.95 + vy * a;
        const k = a / P, b = ss(0, 0.12, k) * (1 - ss(0.55, 1, k)) * (0.25 + 0.75 * fire) * (0.7 + 0.3 * Math.sin(tw * 13 + i));
        put(x, y, z, b, b * 0.5, b * 0.13, 0.032 + rnd(sd + 6) * 0.025);
      }
      // dust in the door light
      const dl = 0.25 + 0.75 * K([[T.door[0], 0], [T.door[1], 1]], t);
      for (let i = 0; i < 60; i++) {
        const x = 1.05 + rnd(i + 5000) * 1.5 + 0.08 * Math.sin(tw * 0.4 + i), y = 0.15 + ((rnd(i + 5100) * 2.2 + tw * 0.05 * (0.5 + rnd(i + 5200))) % 2.2), z = -2.3 + rnd(i + 5300) * 2.6 + 0.06 * Math.cos(tw * 0.3 + i * 2);
        const b = 0.14 * dl * (0.5 + 0.5 * Math.sin(tw * 1.3 + i * 4.1));
        put(x, y, z, b, b * 0.78, b * 0.5, 0.018);
      }
    } else {
      for (let i = 0; i < 70; i++) { // slow dust in the screen and window light
        const x = OFF.x - 1.6 + rnd(i + 7000) * 3.2 + 0.05 * Math.sin(t * 0.5 + i), y = 0.3 + ((rnd(i + 7100) * 2.4 + t * 0.04) % 2.4), z = -2.0 + rnd(i + 7200) * 2.8;
        const b = 0.09 * (0.5 + 0.5 * Math.sin(t * 1.1 + i * 3.3));
        put(x, y, z, b * 0.75, b * 0.9, b, 0.016);
      }
    }
    for (let i = n; i < NP; i++) pSize[i] = 0;
    pGeo.attributes.position.needsUpdate = pGeo.attributes.color.needsUpdate = pGeo.attributes.size.needsUpdate = true;

    // ===== camera =====
    const cam = camAt(shot, t);
    const base = forge ? new THREE.Vector3() : OFF;
    camera.position.set(cam.pos[0], cam.pos[1], cam.pos[2]).add(base);
    const tgt = new THREE.Vector3(cam.tgt[0], cam.tgt[1], cam.tgt[2]).add(base);
    // handheld life, and a small bump on each strike
    let bump = 0; for (const c of T.strikes) if (t >= c && shot.focus === 'anvil') bump += Math.exp(-(t - c) / 0.08) * 0.018;
    camera.position.x += 0.012 * vnoise(t * 0.6, 101); camera.position.y += 0.01 * vnoise(t * 0.7, 102) - bump;
    tgt.x += 0.008 * vnoise(t * 0.5, 103); tgt.y += 0.008 * vnoise(t * 0.55, 104);
    // the whip pan from the street to the office
    let whip = 0;
    if (t >= 14.38 && t < T.whip) { const u = ei((t - 14.38) / (T.whip - 14.38)); rotateAround(tgt, camera.position, 0.75 * u); whip = 0.09 * u; }
    if (t >= T.whip && t < 14.88) { const u = 1 - eo((t - T.whip) / 0.28); rotateAround(tgt, camera.position, -0.7 * u); whip = 0.09 * u; }
    camera.fov = cam.fov; camera.updateProjectionMatrix();
    camera.lookAt(tgt);
    sky.position.copy(camera.position);
    camera.updateMatrixWorld();

    // ===== post uniforms =====
    const U = finalMat.uniforms;
    const subj = new THREE.Vector3();
    if (shot.focus === 'smith') smith.head.getWorldPosition(subj).add(new THREE.Vector3(0, -0.5, 0));
    else if (shot.focus === 'anvil') subj.copy(F.iron.position).add(new THREE.Vector3(-0.4, 0.3, 0));
    else if (shot.focus === 'hammer') (t < T.release ? F.hammerHead.getWorldPosition(subj) : subj.copy(restPos).add(new THREE.Vector3(0, -0.2, 0)));
    else if (shot.focus === 'clerk') clerk.head.getWorldPosition(subj).add(new THREE.Vector3(-0.3, -0.35, 0));
    else smith.head.getWorldPosition(subj).add(new THREE.Vector3(0.2, -0.85, 0.2));
    if (shot.focus === 'smith' && t > 13.2 && t < T.whip) subj.lerp(new THREE.Vector3(1.8, 0.8, -6.0), ss(13.2, 14.2, t));
    if (shot.focus === 'rest' && t > 20.9) subj.lerp(new THREE.Vector3(0.9, 1.2, -3.0), ss(20.9, 22.6, t));
    U.focusDist.value = Math.max(0.5, -subj.clone().applyMatrix4(camera.matrixWorldInverse).z);
    U.dofK.value = shot.set === 'office' ? 5 : 6; U.dofFar.value = t < T.cover + 0.05 ? 0.45 : 0.72;
    subj.project(camera);
    U.focusY.value = clamp(subj.y * 0.5 + 0.5, 0.22, 0.78);
    const wide = shot.focus === 'rest' ? ss(21.0, 22.6, t) : 0;
    U.focusHalf.value = (shot.set === 'office' ? 0.15 : (shot.focus === 'hammer' ? 0.17 : 0.14)) + 0.06 * wide + (shot.wideFocus || 0);
    U.focusSoft.value = 0.24;
    // takbir rings from the minaret (projected)
    tmpV.copy(F.minaretTop).project(camera);
    U.ringC.value.set(tmpV.x * 0.5 + 0.5, tmpV.y * 0.5 + 0.5);
    const rr = [0, 0, 0], ra = [0, 0, 0];
    if (forge) T.takbir.forEach((c, i) => { const a = t - c; if (a > 0) { rr[i] = a * 0.62; ra[i] = (i === 0 ? 0.42 : 0.3) * ss(0, 0.12, a) * (1 - ss(0.5, 2.3, a)); } });
    U.ringR.value.set(...rr); U.ringA.value.set(...ra);
    U.whip.value = whip;
    U.dip.value = t >= T.dip2 - 0.1 && t < T.dip2 ? 0.42 : 0;
    U.sat.value = forge ? 1.06 : 0.72; U.cool.value = forge ? 0 : 1;
    U.exposure.value = forge ? 1.0 : 0.95;
    U.seed.value = Math.round(t * 30) % 97;

    // ===== draw =====
    renderer.setRenderTarget(rtScene); renderer.render(scene, camera);
    quad.material = blurMat;
    blurMat.uniforms.tex.value = rtScene.texture; blurMat.uniforms.dir.value.set(1.6 / BW, 0); renderer.setRenderTarget(rtA); renderer.render(postScene, postCam);
    blurMat.uniforms.tex.value = rtA.texture; blurMat.uniforms.dir.value.set(0, 1.6 / BH); renderer.setRenderTarget(rtB); renderer.render(postScene, postCam);
    quad.material = finalMat; renderer.setRenderTarget(null); renderer.render(postScene, postCam);

    overlay.draw(t);
  }
  function rotateAround(tgt, eye, ang) {
    const dx = tgt.x - eye.x, dz = tgt.z - eye.z, c = Math.cos(-ang), s = Math.sin(-ang);
    tgt.x = eye.x + dx * c - dz * s; tgt.z = eye.z + dx * s + dz * c;
  }

  // warm up every program on both sets before declaring ready
  for (const t of [0.5, 2.0, 5.8, 12.0, 15.0, 18.0, 21.0]) renderAt(t);
  R.renderAt = renderAt;
  R.data = data;
  R.ready = true;

  if (!q.has('export')) startPreview(data, dataPath);
}

function paintWindow(c) {
  const x = c.getContext('2d'), W = c.width, H = c.height;
  const g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2E3B57'); g.addColorStop(0.55, '#6F7E9C'); g.addColorStop(0.78, '#C99A86'); g.addColorStop(0.9, '#E3B48C'); g.addColorStop(1, '#9C8E98');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  // far skyline with a small minaret silhouette
  x.fillStyle = '#3A4560';
  for (let i = 0; i < 16; i++) { const w = 22 + rnd(i + 3000) * 40, h = 40 + rnd(i + 3100) * 120, xx = i * 33 - 10; x.fillRect(xx, H - h, w, h); }
  x.fillRect(360, H - 210, 14, 210); x.fillRect(354, H - 150, 26, 8); x.beginPath(); x.arc(367, H - 212, 9, Math.PI, 0); x.fill(); x.fillRect(366, H - 236, 2, 16);
  x.fillStyle = '#FFD9A0'; x.fillRect(361, H - 186, 12, 5);
  x.fillStyle = '#28324A';
  for (let i = 0; i < 9; i++) { const w = 40 + rnd(i + 3200) * 60, h = 70 + rnd(i + 3300) * 110, xx = i * 60 - 20; x.fillRect(xx, H - h, w, h); }
  for (let i = 0; i < 70; i++) { const xx = rnd(i + 3400) * W, yy = H - rnd(i + 3500) * 150; x.fillStyle = rnd(i + 3600) > 0.6 ? 'rgba(255,214,160,0.8)' : 'rgba(170,200,235,0.55)'; x.fillRect(xx, yy, 4, 5); }
}

function startPreview(data, dataPath) {
  document.body.classList.add('preview');
  const audio = new Audio('/' + dataPath.replace(/[^/]+$/, '') + data.audio.file);
  const tc = document.getElementById('tc');
  addEventListener('click', () => (audio.paused ? audio.play() : audio.pause()));
  addEventListener('keydown', (e) => { if (e.code === 'Space') { e.preventDefault(); audio.paused ? audio.play() : audio.pause(); } if (e.code === 'ArrowRight') audio.currentTime += 1; if (e.code === 'ArrowLeft') audio.currentTime -= 1; });
  const loop = () => { R.renderAt(audio.currentTime); if (tc) tc.textContent = audio.currentTime.toFixed(2) + ' s'; requestAnimationFrame(loop); };
  loop();
}

init().catch((e) => { console.error('cine_diorama_3d init failed: ' + (e && e.stack || e)); });
