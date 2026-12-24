// The stone hall of Ibrahim's people (21:51-67), Parts 3 to 5: what the three films share (places of pipeline/plates3d/ib_hall.py, the men, the light in it).
// The men wear a wound cloth, as in every part of this story: no round cap, it would look like today's prayer cap. Nobody bows, kneels or turns to the stones: the men look at
// his light or at one another. Some are cut by the frame or soft: nobody can count "his people". No man stands apart from the others; elder1 (a finer coat) stands behind, never in front: he could be taken for his father.
import { wool } from './nh_town.js';
import { mirrored, order } from './yn_town.js';

export const INSIDE = { sat: 1.10, con: 0.28, expo: 1.10, tint: [1.02, 1, 0.98] }, BRIGHT = { sat: 1.08, con: 0.30, expo: 1.06, tint: [1.02, 1, 0.98] };
export const DIM = { ...INSIDE, sat: 1.22, expo: 0.86, tint: [1.03, 0.98, 0.94] }, against = { ...INSIDE, sat: 1.16, expo: 0.74, tint: [1.02, 0.98, 0.95] };      // the men in the hall; the men with the bright door behind them
export const HIM = [-0.92, 9.31];                                                                            // where his light stands: before the step

// the men who stand in the hall: [man, x, y, his wool, options]; villager1 looks to the right, the others to the left. Each breathes in his own time.
export const CAST = ['villager1:~stand,~turn', 'elder1:stand,turn', 'villager3:stand,turn'];
// [man, x, y, wool, options]. BESIDE: two at his side, never one alone: one man could be taken for his father, who is not drawn. PAIRS: before the door, they look at one
// another, far enough for the text box to reach their feet only; at both edges one near the lens, soft and cut by the frame: no number to count
export const BESIDE = [['villager1', -2.25, 9.00, 'a'], ['villager3', -2.06, 9.80, 'd', { mirror: true }]];
export const PAIRS = [['villager1', 0.62, 2.95, 'a'], ['villager3', -0.86, 2.80, 'd'], ['elder1', 0.40, 1.05, 'b'], ['villager1', 1.86, 2.60, 'b', { blur: 4, shade: 0.85 }],
  ['elder1', -1.36, 4.60, 'b', { still: 16, blur: 9, shade: 0.70 }]];
export const stands = (P, list, hour = 'in') => list.map(([man, x, y, k, { mirror, ...o } = {}]) => (mirror ? mirrored : (f) => f)(P.man(man, o.still != null ? 'turn' : o.act || 'stand', { at: [x, y] }, { flip: man === 'villager1', grade: wool(hour === 'door' ? against : hour === 'day' ? BRIGHT : DIM, k), shadow: hour === 'day' ? 1 : 0, ...o })));

// a very soft daylight on the floor and in the air before the door: no beam, only the air a little brighter there
export function airy(c, K, api, t, at, k = 0.10, r = 2.6) {
  const p = api.project(at); if (p.z < 0.8) return; const R = r * p.k, a = k * (0.94 + 0.06 * Math.sin(t * 0.7)), g = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, R);
  g.addColorStop(0, `rgba(255,240,214,${a})`); g.addColorStop(0.5, `rgba(255,238,212,${a * 0.42})`); g.addColorStop(1, 'rgba(255,238,212,0)'); c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = g; c.fillRect(p.x - R, p.y - R, 2 * R, 2 * R); c.restore();
}

// the pictures from outside have several layers: drawn from far to near (known only once the film has its plates)
export const layered = (shots, F) => { for (const s of shots) if (/_(out|door)$/.test(s.set)) Object.defineProperty(s, 'layers', { get: () => order(F().sets[s.set].layers(s.id)) }); return shots; };
