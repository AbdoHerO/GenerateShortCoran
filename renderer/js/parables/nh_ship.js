// Nuh, the ship: what Parts 3, 5 (and later 4, 6, 7) share: the flood (a live sea), the rain, water that wells out of the ground, drops that strike.
// Places: pipeline/plates3d/nuh_yard.py and its hours (the plain, the hull in three states), nuh_rain.py (the plain in the rain), nuh_flood.py (the ship on the
// water, a far bare mountain); the hull is nuh_hull.py everywhere.
// PICTURE RULES: Nuh (peace be upon him) is only the blue labelled light. No tool and no plank ever moves by itself: the ship advances by cuts. The flood is
// water, rain, ship and mountain only: nobody and nothing floats, nobody is on the mountain. Rain is rain: no gate, hole or beam in the sky, no lightning.
// Pure functions of t.
import { ocean } from '../ocean3d.js';

export const Z0 = -2.75, KEEL = 0.62, H = 7.4;                                  // nuh_flood.py, nuh_hull.py
export const deckZ = (x) => Z0 + KEEL + H - 1.15 + 0.55 * Math.pow(Math.abs(x) / 21, 2.6);
export const WET = { sat: 0.92, con: 0.30, expo: 1.0, tint: [0.97, 1, 1.03] };

// YouTube replays the film on another clock (K.warp): what falls, flows and breathes keeps its real time there
export const real = (K) => (t) => { const w = K.warp; if (!w) return t; const i = Math.max(1, w.findIndex(([, f], k) => k && t <= f)), [a0, f0] = w[i - 1], [a1, f1] = w[i]; return a0 + (t - f0) * (a1 - a0) / (f1 - f0); };

// the YouTube version tells several sentences in one recited slot: its cuts are taken from its own sentences. video time -> time of the scene
export const toScene = (K) => (v) => { const w = K.warp, i = Math.max(1, w.findIndex(([a], k) => k && v <= a)), [a0, f0] = w[i - 1], [a1, f1] = w[i]; return f0 + (v - a0) * (f1 - f0) / (a1 - a0); };
export function aim(st, id, c, p, x, y) { const o = { yaw: 0, pitch: 0, ...c }; for (let i = 0; i < 6; i++) { const cam = st.camera(id, o), s = st.project(cam, p), k = 57.3 * cam.tan[1] / 960; o.yaw += (s.x - x) * k; o.pitch -= (s.y - y) * k; } return o; }

// ---- the flood: a long high swell with a sea of its own on it
export function flood({ seed = 11, waves = [[92, 4.4, 0], [58, 2.3, 17], [39, 1.25, -23]], chop = 1.0, wind = 190, slow = 0.80, clock = 0 } = {}) {
  const sea = ocean({ seed, waves, chop, wind, slow });
  const SKY = { dir: [-0.35, 0.80, 0.42], dark: '#38474f', low: '#6f8189', light: '#b4c6cc', k: 0.34 }, LOOK = { sky: SKY, deep: '#22323d', crest: '#4a6a70', body: 0.55, foam: '#b9c6c8', mist: '#7b8b92', haze: 0.0042, foamK: 0.9 };
  const ride = (t, x = 0, len = 40, k = 0.85) => { const r = sea.ride(x, 0, 0, len, t + clock); return { z: 0.95 * k * r.z, pitch: k * r.pitch, roll: 0.55 * k * r.roll }; };
  const at = (t, o = {}) => sea.at(t + clock, { ...LOOK, rain: 1, ...o });
  return { sea, ride, at, height: (x, y, t, n) => sea.height(x, y, t + clock, n), clear: (x, y, fx, fy, t) => sea.clear(x, y, fx, fy, t + clock) };
}

// ---- rain in the air: three depths of falling water, all of it in front of the picture. k: how heavy; lean: px of slant for each px of fall (no gale)
export function rain(K, c, t, { k = 1, lean = 0.055, col = '214,226,232', seed = 0, near = 1 } = {}) {
  const W = 1080, HH = 1920; c.save(); c.lineCap = 'round';
  // n, speed px/s, length px, width px, strength
  for (const [n, v, len, w, a, s] of [[Math.round(780 * k), 1750, 52, 1.2, 0.23, 1], [Math.round(260 * k), 2900, 100, 2.0, 0.23, 2], [Math.round(40 * near * k), 5200, 240, 4.8, 0.11, 3]]) {
    for (let g = 0; g < 3; g++) {                                               // three strengths in each depth: rain is never an even hatching
      c.strokeStyle = `rgba(${col},${(a * [0.55, 0.9, 1.35][g]).toFixed(3)})`; c.lineWidth = w * [0.8, 1, 1.25][g]; c.beginPath();
      for (let i = g; i < n; i += 3) { const R = HH + len + 120, sp = v * (0.85 + 0.3 * K.rnd(i, 71 + s + seed)), q = t * sp / R + K.rnd(i, 72 + s + seed), cyc = Math.floor(q), y = (q - cyc) * R - len, l = len * (0.6 + 0.8 * K.rnd(i, 73 + s)), x = (K.rnd(i + cyc * 37.7, 74 + s + seed) * 1.2 - 0.1) * W - lean * y; c.moveTo(x, y); c.lineTo(x - lean * l, y + l); }
      c.stroke();
    }
  }
  c.restore();
}

// a veil of rain far away: it lies over what is far, k strongest at the height y0 (px), gone at y0 + down
export function veil(c, y0, down, up, k, col = '150,166,174') { c.save(); const g = c.createLinearGradient(0, y0 - up, 0, y0 + down), h = up / (up + down); g.addColorStop(0, `rgba(${col},0)`); g.addColorStop(h * 0.7, `rgba(${col},${0.8 * k})`); g.addColorStop(h, `rgba(${col},${k})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(0, y0 - up, 1080, up + down); c.restore(); }

// drops that strike a floor (earth, planks): a small crown and a flat ring. box: [x0, x1, y0, y1] in the world, z: (x, y) => height
export function patter(K, c, api, t, { box, z, n = 260, size = 1, a = 0.5, col = '214,224,228', life = 0.30, dry }) {
  c.save(); c.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const q = t / (life * (0.8 + 0.5 * K.rnd(i, 81))) + K.rnd(i, 82), cyc = Math.floor(q), u = q - cyc, x = box[0] + (box[1] - box[0]) * K.rnd(i + cyc * 13.3, 83), y = box[2] + (box[3] - box[2]) * K.rnd(i + cyc * 7.9, 84); if (dry && !dry(x, y)) continue;
    const p = api.project([x, y, z(x, y)]); if (p.z < 1 || p.x < -40 || p.x > 1120 || p.y > 1960) continue; const e = api.project([x + api.cam.f[0] * 0.3, y + api.cam.f[1] * 0.3, z(x, y)]), fl = Math.max(0.08, Math.min(0.6, Math.abs(p.y - e.y) / (0.3 * p.k))), R = size * p.k * (0.012 + 0.055 * u) , f = a * (1 - u) ** 1.4; if (p.k < 24) continue;
    c.strokeStyle = `rgba(${col},${(0.55 * f).toFixed(3)})`; c.lineWidth = Math.max(0.6, 0.006 * p.k * size); c.beginPath(); c.ellipse(p.x, p.y, R, R * fl, 0, 0, 7); c.stroke();
    c.fillStyle = `rgba(${col},${f.toFixed(3)})`; for (let j = 0; j < 3; j++) { const b = 6.28 * K.rnd(i * 3 + j + cyc, 85), v = 0.10 + 0.10 * K.rnd(i * 5 + j, 86), dx = Math.cos(b) * 0.09 * u, up = 4 * v * u * (1 - u), r = Math.max(0.7, 0.0045 * p.k * size); c.beginPath(); c.arc(p.x + dx * p.k * size, p.y - up * p.k * size, r, 0, 7); c.fill(); }
  }
  c.restore();
}

// drops thrown up where water wells out of the ground. at: [[x, y, h, r], ...], level: the height of the water there
export function boil(K, c, api, t, { at, level, a = 0.7, col = '222,232,236' }) {
  c.save(); for (const [s, [x0, y0, h, r]] of at.entries()) { if (h < 0.02) continue; for (let i = 0; i < 26; i++) { const L = 0.42 + 0.30 * K.rnd(i, 91 + s), q = t / L + K.rnd(i, 92 + s), cyc = Math.floor(q), g = (q - cyc) * L, b = 6.28 * K.rnd(i + cyc * 3.1, 93 + s), v = 0.25 + 0.5 * K.rnd(i + cyc, 94 + s), up = (1.0 + 1.1 * K.rnd(i + cyc * 1.7, 95 + s)) * Math.min(1, h * 3.2), z = level + 0.86 * h + up * g - 4.9 * g * g;
    const p = api.project([x0 + Math.cos(b) * (0.18 * r + v * g), y0 + Math.sin(b) * (0.18 * r + v * g), z]); if (z < level || p.z < 1) continue; const R = Math.max(0.8, p.k * (0.004 + 0.009 * K.rnd(i, 96) ** 2)); c.fillStyle = `rgba(${col},${(a * (0.4 + 0.6 * K.rnd(i, 97))).toFixed(3)})`; c.beginPath(); c.ellipse(p.x, p.y, R * 0.9, R * 1.25, 0, 0, 7); c.fill(); } }
  c.restore();
}
