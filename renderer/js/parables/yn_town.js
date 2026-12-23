// The town of Yunus's people in Parts 1 and 6: what both films share (places of pipeline/plates3d/town3d.py, its road, the men, small helpers).
import { walkway } from '../shore_fx.js';

const W = 1080, H = 1920;

// the road from the square through the gate and round the corner of the town down to the sea: STREET and smooth() of town3d.py
const STREET = [[0, 40], [0, 26], [0, 12], [0, 0], [-0.4, -8], [-2.8, -16.5], [-8, -24], [-14, -26.5], [-20, -21.5], [-24.5, -9], [-32, 9], [-46, 29], [-62, 44], [-90, 75]];
export const smooth = (pts, n = 12) => { const e = (a, b) => [2 * a[0] - b[0], 2 * a[1] - b[1]], P = [e(pts[0], pts[1]), ...pts, e(pts[pts.length - 1], pts[pts.length - 2])], out = []; for (let i = 1; i < P.length - 2; i++) for (let k = 0; k < n; k++) { const t = k / n, [a, b, c, d] = P.slice(i - 1, i + 3); out.push([0, 1].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3))); } return [...out, pts[pts.length - 1]]; };
export const ROAD = walkway(smooth(STREET));
export const along = (p) => { let best = 0, m = 1e9; for (let d = 0; d < ROAD.len; d += 0.25) { const q = ROAD.at(d).p, e = Math.hypot(q[0] - p[0], q[1] - p[1]); if (e < m) { m = e; best = d; } } return best; };   // metres of the road to its point nearest to p

// layers are drawn from far to near: a soft edge pixel then blends with what stands behind it, not with the sky
const RANK = { back: 0, far: 1, houses: 2, gate: 3, gear: 4, doors: 5 };
export const order = (l) => [...l].sort((a, b) => (RANK[a] ?? 4) - (RANK[b] ?? 4));
// the camera that shows the world point q at (sx, sy) of the screen: base = { x, y, z, zoom } -> with yaw and pitch
export function aim(st, id, q, sx, sy, base = {}) {
  let yaw = 0, pitch = 0; const T0 = st.camera(id, base).tan, D = 180 / Math.PI;
  for (let i = 0; i < 6; i++) { const p = st.project(st.camera(id, { ...base, yaw, pitch }), q); yaw += Math.atan((p.x - sx) / (W / 2) * T0[0]) * D; pitch -= Math.atan((p.y - sy) / (H / 2) * T0[1]) * D; }
  return { ...base, yaw, pitch };
}
// soft dust: puffs that rise a little and drift off, from the world point `at`, born between t0 and t1
export function dust(c, K, api, t, { at, t0, t1, n = 16, spread = [1.6, 0.3], rise = 0.5, wind = 0.35, size = 0.42, a = 0.30, life = 2.2, col = '232,204,164', seed = 0 }) {
  c.save(); for (let i = 0; i < n; i++) {
    const b = t0 + (t1 - t0) * K.rnd(i, 1 + seed), age = (t - b) / (life * (0.7 + 0.6 * K.rnd(i, 2))); if (age <= 0 || age >= 1) continue;
    const q = [at[0] + (K.rnd(i, 3) - 0.5) * 2 * spread[0] + wind * age * life, at[1] + (K.rnd(i, 4) - 0.5) * 2 * spread[1], at[2] + 0.1 + rise * age * (0.4 + K.rnd(i, 5))], p = api.project(q); if (p.z < 1) continue;
    const r = p.k * size * (0.35 + 0.9 * age), g = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, r); g.addColorStop(0, `rgba(${col},${a * Math.sin(Math.PI * Math.min(1, age * 1.2 + 0.05)) * (1 - age)})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(p.x - r, p.y - r, 2 * r, 2 * r);
  } c.restore();
}
// birds over the roofs
export function birds(c, K, t, { n = 5, y = 420, x0 = -80, v = 150, s = 11, col = 'rgba(58,44,40,0.75)', from = 0, seed = 0 }) {
  for (let i = 0; i < n; i++) { const r = (k) => K.rnd(i + seed * 31, k), x = x0 - 95 * i * (0.7 + 0.6 * r(1)) * Math.sign(v) + v * (t - from) * (0.9 + 0.16 * r(2)), yy = y + 120 * (r(3) - 0.5) + 20 * Math.sin(t * 1.3 + i * 2), f = Math.sin(t * (9 + 3 * r(4)) + i * 2), k = s * (0.8 + 0.5 * r(5)); if (x < -60 || x > W + 60) continue;
    c.strokeStyle = col; c.lineWidth = k * 0.2; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - k, yy - k * 0.7 * f); c.quadraticCurveTo(x - k * 0.4, yy - k * 0.45 * f - 1, x, yy); c.quadraticCurveTo(x + k * 0.4, yy - k * 0.45 * f - 1, x + k, yy - k * 0.7 * f); c.stroke(); }
}
// the sky behind the title a little deeper: full at the top edge of the picture, gone at the horizon, so that no band and no cloud is seen;
// col = what the sky is multiplied by
export function band(c, a, col = [150, 150, 160]) {
  if (a < 0.01) return; const g = c.createLinearGradient(0, 0, 0, 800), w = (k) => `rgb(${col.map((v) => Math.round(255 - (255 - v) * k * a))})`; [[0, 1], [0.55, 0.96], [0.72, 0.74], [0.88, 0.24], [1, 0]].forEach(([p, k]) => g.addColorStop(p, w(k)));
  c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = g; c.fillRect(0, 0, W, 800); c.restore();
}

// ---- the men of the town: the sprites of people3d.js in other cloth colours, so that they are not the men of Musa's village. The colours go
// on top of the grade g of the shot. Never a group that can be counted as "his people": some cut by the frame, some soft.
const CLOTH = { a: { tint: [0.92, 1.00, 1.02], sat: 0.78 }, b: { tint: [1.00, 1.01, 0.94], sat: 0.86 }, c: { tint: [0.92, 1.02, 0.98], sat: 0.66 }, d: { tint: [0.93, 0.97, 1.04], sat: 0.88 } };
export const cloth = (g, k) => ({ ...g, sat: g.sat * CLOTH[k].sat, tint: g.tint.map((v, i) => v * CLOTH[k].tint[i]) });
// a man who stands until `goes`, then turns his back and walks away; his feet do not slide (people3d.js: P.walked)
export function goer(P, man, spot, { goes = 1e6, flip = false, mirror = false, pace = 1.15, t, ...o }) {
  const turns = t > goes - 0.18, [ahead, right] = P.walk(man, flip), m = P.walked(man, (t - goes) * pace) / Math.hypot(ahead, right), f = P.man(man, turns ? 'turn' : 'stand', [spot[0] + m * ahead, spot[1] + m * right * (mirror ? -1 : 1)], { ...(turns ? { from: goes, to: 1e6 } : {}), speed: turns ? pace : 1, crisp: turns, flip, ...o });
  return mirror ? mirrored(f) : f;
}
// a man seen in a mirror: the sprites are lit from the left, so in the morning, with the sun on the right, his picture is turned over; the shadow
// that the sun throws on the ground is not (it is drawn first, as it is).
export const mirrored = (f) => { const d = f.draw; return { ...f, draw(c, api, q) { if (!q.done) q.ground(c, api, q); const p = api.project(q.at ? [q.at[0], q.at[1], q.at[2] ?? api.set.groundZ(api.id, q.at[0], q.at[1])] : api.set.spot(api.id, ...q.spot)); c.save(); c.translate(p.x, 0); c.scale(-1, 1); c.translate(-p.x, 0); d(c, api, q); c.restore(); } }; };

// the men and the light of one shot, with mirrored men among them: all throw their shadows before the first of them is drawn, so that no shadow
// lies over his light or over another man
export const together = (list) => { let thrown = false; const f = list.map((q) => (q.ground ? { ...q, draw(c, api, me) { if (!thrown) { thrown = true; for (const m of f) if (m.ground && !m.done) m.ground(c, api, m); } q.draw(c, api, me); } } : q)); return f; };

// when the narrator says a word (story_words.py): its place among the letters of the piece -> the mark there, or between the two marks around it, as the
// lit text does (without marks the piece is lit evenly, and so is this)
export const sayings = (D) => (x) => {
  for (const n of D.narration) {
    const raw = n.text, at = [], bare = [...raw].filter((ch, i) => (/[\u064B-\u0652\u0670]/.test(ch) ? false : (at.push(i), true))).join(''), i = bare.indexOf(x); if (i < 0) continue;
    const q = at[i] / (raw.length + 1), m = n.marks || [[0, n.start], [1, n.end]], near = m.reduce((a, b) => (Math.abs(b[0] - q) < Math.abs(a[0] - q) ? b : a)); if (Math.abs(near[0] - q) < 0.004) return near[1];
    const j = Math.max(1, m.findIndex((v) => v[0] >= q)), [a, b] = [m[j - 1], m[j]]; return a[1] + (b[1] - a[1]) * (q - a[0]) / (b[0] - a[0]);
  }
  throw new Error('a clause of the narration is missing');
};
