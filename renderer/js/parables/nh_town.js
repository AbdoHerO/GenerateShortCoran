// The settlement of Nuh's people in Parts 1 and 2: what both films share (places of pipeline/plates3d/nuh_town.py, men of people_nuh.py).
import { aim, dust, birds, band, goer, mirrored, sayings, together } from './yn_town.js';
export { aim, dust, birds, band, goer, mirrored, sayings, together };

// layers from far to near (nuh_town.py)
const RANK = { back: 0, far: 1, houses: 2, gear: 3 };
export const order = (l) => [...l].sort((a, b) => (RANK[a] ?? 3) - (RANK[b] ?? 3));

// his place in the square, and the look of the hours
export const DAY = { sat: 1.10, con: 0.30, expo: 1.08, tint: [1.02, 1, 0.98] }, NIGHT = { sat: 1.05, con: 0.24, expo: 1.12, tint: [0.98, 1, 1.03] }, LATE = { sat: 1.10, con: 0.30, expo: 1.08, tint: [1.03, 1, 0.96] };
// the men by night: cool and dark, the sprites are lit by the sun
export const byNight = (g) => ({ ...g, sat: g.sat * 0.55, expo: g.expo * 0.42, tint: [0.72, 0.88, 1.22] });
// the warm glow of a small lamp behind a window, from its world point; it breathes a little
export function glow(c, api, t, at, r = 0.9, a = 0.30, seed = 0) {
  const p = api.project(at); if (p.z < 1) return; const R = p.k * r, k = a * (0.90 + 0.07 * Math.sin(t * 5.1 + seed) + 0.05 * Math.sin(t * 8.7 + 2 * seed)), g = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, R);
  g.addColorStop(0, `rgba(255,178,92,${k})`); g.addColorStop(0.4, `rgba(255,150,70,${k * 0.35})`); g.addColorStop(1, 'rgba(255,140,60,0)'); c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = g; c.fillRect(p.x - R, p.y - R, 2 * R, 2 * R); c.restore();
}
