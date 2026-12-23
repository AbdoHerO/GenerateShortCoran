// Technical check of the sprites of people3d.js on a finished plate (nothing of a film): what stands where is read from the
// render data: check = { set, id, cam, focus, men: [{ man, action, spot | at, from, to, walk, o }] }.
import { film } from '../story3d.js';
import { people } from '../people3d.js';

let F;
async function setup(K, D) {
  const C = D.check, names = {}; for (const m of C.men) (names[m.man] ||= new Set()).add((m.o?.flip ? '~' : '') + m.action);
  const P = await people(K, Object.entries(names).map(([m, a]) => `${m}:${[...a].join(',')}`), C.people || {}), L = K.lerp;
  F = await film(K, D, { sets: { [C.set]: [C.id] }, shots: [{ a: 0, b: D.duration + 1, set: C.set, id: C.id, focus: C.focus, cam: (u) => ({ x: L(-0.05, 0.05, u), z: 0.2 * u, ...(C.cam || {}) }), cast: (t) => C.men.map((m) => {
    const w = m.walk ? P.walked(m.man, t - (m.from || 0)) : 0, v = m.walk ? P.walk(m.man, !!m.o?.flip) : [0, 0], s = w / (Math.hypot(...v) || 1); return P.man(m.man, m.action, [m.spot[0] + v[0] * s, m.spot[1] + v[1] * s], { from: m.from, to: m.to, ...(m.o || {}) }); }) }] });
}
export default { style: 'story', setup, draw: (c, t) => F.draw(c, t), empty: (t) => F.empty(t), hookRegion: { top: 250, bottom: 690 }, scrim: 0, vignette: 0.30, grain: 0.02, coverBrand: false };
