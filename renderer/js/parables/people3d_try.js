// A sample for the owner (docs/stories3d/BRIEF.md): the ordinary people of the 3D films, on the approved shore set, before any
// part uses them. Three sailors (Part 3) and three villagers (Part 5): faceless adult men, sprites of people3d.js. No light
// figure, no prophet, no narration and no verse here: only the men and their actions.
//   0.0-3.3  sailors: one calls "come aboard", one hauls a rope that comes out of the sea, one holds the steering oar
//   3.3-5.7  closer: a hand on the chest (welcome) and a man who coils a rope; the focus goes from one to the other
//   5.7-9.0  villagers: one shakes his head, one stands, one turns his back and walks away
import { film } from '../story3d.js';
import { people } from '../people3d.js';

let F;
async function setup(K, D) {
  const L = K.lerp, e = K.ease.inOutSine, A = 3.3, B = 5.7, end = D.duration;
  const P = await people(K, ['sailor1:beckon,~coil', 'sailor2:haul,chest', 'sailor3:~oar', 'villager1:shake', 'villager2:~stand', 'villager3:turn']);
  const shots = [
    { a: 0, b: A, set: 'coast', id: 's2', gulls: 5, cam: (u) => ({ yaw: L(-5, 0.5, e(u)), x: L(-0.15, 0.3, e(u)), z: L(0.1, 0.9, e(u)), pitch: -1.5 }), cast: () => [
      P.man('sailor1', 'beckon', [7.4, -0.55], { from: 0.55 }), P.man('sailor2', 'haul', [9.6, -2.2], { rope: [-13, 21, 0.05], sag: 0.35 }), P.man('sailor3', 'oar', [8.9, 1.55], { flip: true })] },
    { a: A, b: B, x: 0.4, set: 'coast', id: 's4', focus: (u) => ({ dist: L(4.6, 6.6, e(K.clamp((u - 0.42) / 0.3))), k: 2.6 }), cam: (u) => ({ x: L(0.12, -0.12, u), z: L(0.1, 0.5, u), zoom: 1.02 }), cast: () => [
      P.man('sailor2', 'chest', [4.7, -0.62], { from: A + 0.35 }), P.man('sailor1', 'coil', [6.8, 0.95], { flip: true })] },
    { a: B, b: end + 1, x: 0.4, set: 'coast', id: 's3', gulls: 4, cam: (u, t) => { const q = e(K.prog(t, B, end)); return { x: L(-0.14, 0.18, q), z: L(0.1, 0.8, q), y: L(0.04, -0.12, q), zoom: 1.03 }; }, cast: (t) => {
      const s = Math.max(0, t - (B + 0.9 + 1.0)), [wa, wr] = P.walk('villager3');
      return [P.man('villager1', 'shake', [6.3, -0.75], { from: B + 0.4, to: B + 2.4 }), P.man('villager2', 'stand', [7.6, 1.25], { flip: true }), P.man('villager3', 'turn', [7.4 + wa * s, 0.45 + wr * s], { from: B + 0.9 })]; } },
  ];
  F = await film(K, D, { sets: { coast: ['s2', 's3', 's4'] }, shots });
}

export default {
  style: 'story', setup, draw: (c, t) => F.draw(c, t), empty: (t) => F.empty(t),
  hookRegion: { top: 250, bottom: 690 }, scrim: 0, vignette: 0.30, grain: 0.02, coverBrand: false,
};
