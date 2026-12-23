// The six men standing on the shore: a still for the owner's first look (sprites of `people.py still out/wip/people_still2`).
import { film } from '../story3d.js';
import { people } from '../people3d.js';

let F;
async function setup(K, D) {
  const P = await people(K, ['sailor1', 'sailor2', 'sailor3', 'villager1', 'villager2', 'villager3'].map((m) => m + ':stand'), { base: '../' + (D.base || 'out/wip/people_still2') });
  const shots = [
    { a: 0, b: 1, set: 'coast', id: 's3', cam: () => ({ zoom: 1.02 }), cast: () => [P.man('sailor1', 'stand', [6.5, -1.0]), P.man('sailor2', 'stand', [6.9, 0.1]), P.man('sailor3', 'stand', [6.5, 1.15])] },
    { a: 1, b: 2, set: 'coast', id: 's3', cam: () => ({ zoom: 1.02 }), cast: () => [P.man('villager1', 'stand', [6.5, -1.0]), P.man('villager2', 'stand', [6.9, 0.1]), P.man('villager3', 'stand', [6.5, 1.15])] },
    { a: 2, b: 9, set: 'coast', id: 's2', cam: () => ({ yaw: -1 }), cast: () => ['sailor1', 'sailor2', 'sailor3', 'villager1', 'villager2', 'villager3'].map((m, i) => P.man(m, 'stand', [8.6 + 0.5 * (i % 2), -2.4 + 0.95 * i])) },
  ];
  F = await film(K, D, { sets: { coast: ['s2', 's3'] }, shots });
}
export default { style: 'story', setup, draw: (c, t) => F.draw(c, t), empty: (t) => F.empty(t), hookRegion: { top: 250, bottom: 690 }, scrim: 0, vignette: 0.30, grain: 0.02, coverBrand: false };
