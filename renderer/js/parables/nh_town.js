// The settlement of Nuh's people in Parts 1 and 2: what both films share (places of pipeline/plates3d/nuh_town.py, men of people_nuh.py).
import { aim, dust, birds, band, goer, mirrored, sayings, smooth, together } from './yn_town.js';
import { walkway } from '../shore_fx.js';
export { aim, dust, birds, band, goer, mirrored, sayings, together };

// layers from far to near (nuh_town.py)
const RANK = { back: 0, far: 1, houses: 2, gear: 3 };
export const order = (l) => [...l].sort((a, b) => (RANK[a] ?? 3) - (RANK[b] ?? 3));

// his place in the square, and the look of the hours
export const DAY = { sat: 1.10, con: 0.30, expo: 1.08, tint: [1.02, 1, 0.98] }, NIGHT = { sat: 0.66, con: 0.24, expo: 1.08, tint: [1.12, 0.99, 0.94] }, LATE = { sat: 1.10, con: 0.30, expo: 1.08, tint: [1.03, 1, 0.96] };
// the men by night: cool and dark, the sprites are lit by the sun
export const byNight = (g) => ({ ...g, sat: g.sat * 0.55, expo: g.expo * 0.42, tint: [0.72, 0.88, 1.22] });
// the warm glow of a small lamp behind a window, from its world point; it breathes a little
export function glow(c, api, t, at, r = 0.9, a = 0.30, seed = 0) {
  const p = api.project(at); if (p.z < 1) return; const R = p.k * r, k = a * (0.90 + 0.07 * Math.sin(t * 5.1 + seed) + 0.05 * Math.sin(t * 8.7 + 2 * seed)), g = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, R);
  g.addColorStop(0, `rgba(255,178,92,${k})`); g.addColorStop(0.4, `rgba(255,150,70,${k * 0.35})`); g.addColorStop(1, 'rgba(255,140,60,0)'); c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = g; c.fillRect(p.x - R, p.y - R, 2 * R, 2 * R); c.restore();
}

// the track from the plain to the square: TRACK of nuh_town.py, walked towards the settlement
const TRACK = [[-6, -90], [0, -66], [-1.5, -54], [-5.0, -45], [-7.0, -37], [-5.5, -29], [-1.5, -20], [0.6, -12], [1.0, -6]];
export const WAY = walkway(smooth(TRACK));
export const nearest = (p) => { let best = 0, m = 1e9; for (let d = 0; d < WAY.len; d += 0.25) { const q = WAY.at(d).p, e = Math.hypot(q[0] - p[0], q[1] - p[1]); if (e < m) { m = e; best = d; } } return best; };

// the villagers of people.py in the wool of this settlement: other colours of the same cloth
const WOOL = { a: { tint: [0.98, 0.90, 0.78], sat: 0.70, expo: 0.92 }, b: { tint: [1.05, 0.98, 0.84], sat: 0.62, expo: 0.80 }, c: { tint: [0.92, 0.86, 0.80], sat: 0.95, expo: 0.88 }, d: { tint: [1.06, 0.96, 0.80], sat: 0.55, expo: 1.02 } };
export const wool = (g, k) => (k ? { ...g, sat: g.sat * WOOL[k].sat, expo: g.expo * WOOL[k].expo, tint: g.tint.map((v, i) => v * WOOL[k].tint[i]) } : g);
// the men of the settlement: [man, he looks to the right, metres ahead, metres to the right, when he turns round and goes, his wool]
export const men = (P, t, list, g, o = {}) => list.map(([man, flip, a, r, goes, k]) => goer(P, man, [a, r], { t, goes: goes ?? 1e6, flip: !!flip, grade: wool(g, k), ...o }));
export const back = (P, man, spot, o = {}) => P.man(man, 'turn', spot, { still: 16, shade: 0.66, ...o });                       // near the lens, his back to us, cut by the frame

// What a film is cut on. The reel: the recited verses (rec) and the narrator's sentences. YouTube: only sentences, the ones that are told there
// (K.told, in the video's own time); their times are turned into the clock of the film. said('words', d) -> d seconds after these words are said.
export function speech(K, D) {
  if (!K.told) return { rec: (D.quran || []).filter((q) => q.words?.length), said: ((s) => (x, d = 0) => s(x) + d)(sayings(D)) };
  const w = K.warp, film = (v) => { const i = Math.max(1, w.findIndex(([a], k) => k && v <= a)), [a0, f0] = w[i - 1], [a1, f1] = w[i]; return f0 + (v - a0) * (f1 - f0) / (a1 - a0); }, s = sayings({ narration: K.told });
  return { rec: [], said: (x, d = 0) => film(s(x) + d) };
}
