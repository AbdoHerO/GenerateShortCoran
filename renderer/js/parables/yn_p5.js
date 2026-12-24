// Yunus, Part 5 «ظل في أرض خالية» (37:145-146): the empty land behind the coast of Part 4 at first daylight, then the gourd plant over him in the forenoon.
// Places: pipeline/plates3d/bare3d.py (e1, r1: dawn), gourd3d.py over bare_noon.py (p1, g1, g2: the plant; its shade is a layer of its own, shade_yn.py).
// LOOK: sand #d9c7a3, dawn #e8cdbb over #aab4b8, leaves #6d7a3c; the blue light #6fc0ff is the clearest thing.
// PICTURE RULES: Yunus (peace be upon him) is only the blue labelled light; «ضعيف البدن» is only a light that is low and a little dim: nothing else is shown.
// The land is empty: no tree, no building, no path, no footprint, no animal. The plant does not grow, appear or glow: a hard cut at 37:146, it stands there.
// No fruit to count. At «وأنبت الله عليه» and «وهذا من لطفه به، وبره» nothing changes. The sun is never in the picture, no ray.
// Every time comes from render_data (narration marks, recited words, cards).
//
// SHOTS   cover   the empty land, the one plant, the light under it
//   ground  «فطرحناه ... في أرض خالية عارية من الشجر والبناء، وهو ضعيف البدن»    hard cut: low on the sand: ground and sky, the light low and dim
//   wide    37:145                          hard cut, the same place: the lens rises: how wide and empty it is, the sea on the right
//   plant   37:146, up to «وأنبت الله عليه»   hard cut before the verse, the same place in the forenoon: the plant stands over him and he is in the middle of its shade (SHADE); nearer, very slowly; nothing changes at the words
//   shade   «شجرة من القرع تظله، وينتفع بها» «تظله بظلها الظليل»    hard cut: nearer, from a little higher: the shade of the leaves moves on the sand; the light a little stronger
//   land    «وهذا من لطفه به، وبره»            hard cut before the words: the picture of the cover: the plant alone in the wide land; away from it, very slowly
//   end card                                 the same picture
// YOUTUBE: wide from «قد سقم ومرض» to the end of the short silence after it; plant just before «وأنبت الله عليه» ; shade and land as above
// UNCUT FILM (D.chapter): the title of this chapter stands over the empty land at dawn, so that the plant is not seen before it is told
import { film, light } from '../story3d.js';
import { ocean } from '../ocean3d.js';
import { speech } from './nh_town.js';

let F;

async function setup(K, D) {
  const L = K.lerp, io = K.ease.inOutSine, P = K.prog, ss = K.sstep, N = (n, i) => D.narration[n].marks[i][1], Q = D.quran, out = K.card('outro').start, dur = D.duration;
  const T = { ground: K.card('hook').end + 0.15, wide: (N(0, 15) + Q[0].words[0].s) / 2, plant: Q[1].words[0].s - 0.05, shade: (N(1, 3) + N(2, 0)) / 2, cool: N(2, 3), strong: N(2, 6), land: (N(3, 3) + N(4, 0)) / 2, end: out };
  if (K.told) { const { said } = speech(K, D); T.wide = said('قد سقم', -0.20); T.plant = said('وأنبت', -0.35); }      // YouTube: his illness is told over the wide land; the cut to the plant is just before its sentence
  const HIM = [0, 15], SHADE = [0.72, 14.30], CROWN = [HIM[0] - 1.10 * 0.60 - 0.42 * 0.80, HIM[1] - 1.10 * 0.80 + 0.42 * 0.60];
  const calm = ocean({ seed: 11, slow: 0.7, waves: [[34, 0.085, 0], [21, 0.055, 24], [13, 0.030, -31]], chop: 0.16 });
  const aim = (st, id, c, p, x, y) => { const o = { yaw: 0, pitch: 0, ...c }; for (let i = 0; i < 6; i++) { const cam = st.camera(id, o), s = st.project(cam, p), k = 57.3 * cam.tan[1] / 960; o.yaw += (s.x - x) * k; o.pitch -= (s.y - y) * k; } return o; };
  const see = (set, id, c, x, y) => aim(F.sets[set], id, c, [...HIM, F.sets[set].groundZ(id, ...HIM)], x, y);
  const DAWN = { sat: 1.10, con: 0.26, expo: 0.98, tint: [1, 1, 1] }, NOON = { sat: 1.06, con: 0.22, expo: 1.02, tint: [1, 1, 1], soft: ['pc', 'pb', 'pa'] };
  // a soft morning wind: the stems lean together, the leaves tremble, the shade goes with them
  const gust = (t) => 0.55 + 0.45 * Math.sin(t * 0.43 + 1), wind = (t) => { const g = gust(t), r = (a, b, k) => k * g * (Math.sin(t * a + b) + 0.5 * Math.sin(t * a * 1.9 + b * 2)), pv = [...CROWN, 1.3], sh = r(0.95, 0, 0.035);
    return { pa: { roll: r(0.95, 0.4, 0.010), pivot: pv, sway: 0.34 * g }, pb: { roll: r(0.88, 0.0, 0.008), pivot: pv, sway: 0.30 * g }, pc: { roll: r(0.80, -0.5, 0.007), pivot: pv, sway: 0.26 * g }, shade: { x: sh + 0.02 * Math.sin(t * 1.8), y: 0.6 * sh, z: 0.006 } }; };
  // fine sand that the wind carries low over the ground
  const drift = (c, api, t, n, col, a) => { c.save(); c.lineCap = 'round'; for (let i = 0; i < n; i++) { const r = (k) => K.rnd(i, k), life = 2.2 + 2 * r(1), u = ((t / life + r(2)) % 1), k = Math.floor(t / life + r(2)), x0 = HIM[0] + 26 * (K.rnd(i + k * 7, 3) - 0.5), y0 = HIM[1] + 24 * (K.rnd(i + k * 7, 4) - 0.5), v = 2.2 + 1.6 * r(5), x = x0 + v * u * life, y = y0 + 0.35 * v * u * life, z = api.set.groundZ(api.id, x, y) + 0.01 + 0.07 * r(6) * Math.sin(Math.PI * u), p = api.project([x, y, z]), q = api.project([x - 0.16 * v, y - 0.056 * v, z]); if (p.z < 1.4 || q.z < 1.4 || p.z > 15) continue;
    c.strokeStyle = `rgba(${col},${(a * Math.sin(Math.PI * u) * Math.min(1, (p.z - 1.4) / 2)).toFixed(3)})`; c.lineWidth = Math.min(3.2, 0.010 * p.k); c.beginPath(); c.moveTo(q.x, q.y); c.lineTo(p.x, p.y); c.stroke(); } c.restore(); };
  // weak: low, a little dim, leaning a little; under the plant it is steady again
  const him = (t, w, o = {}) => light('yunus', 0, { at: HIM, h: 1.75 - 0.14 * w, dip: 20 * w, say: -0.34 * w, dim: 0.42 * w, tilt: 0.07 * w + 0.015 * Math.sin(t * 0.9), ...o });
  const weak = (t) => 0.55 * (1 - io(P(t, T.cool, T.strong))), rest = (t) => him(t, weak(t), { at: SHADE, say: L(-0.09, 0.14, io(P(t, T.cool, T.strong))) });
  const plant = (id, a, b, cam, cast, extra = {}) => ({ a, b, set: 'gourd3d', id, layers: ['back', 'shade', 'pc', 'pb', 'pa'], grade: NOON, drift: 0.0006, cam, cast, move: wind, ...extra });        // no drifting sand here: over the leaves it looks like scratches
  const wideCam = (u, t) => { const e = io(P(t, T.end - 0.75, T.end + 0.7)); return see('gourd3d', 'p1', { z: L(1.6, -0.2, u), x: L(-0.4, 0.3, u), zoom: L(1.10, 1.0, u) }, L(780, 868, e), 1140); };

  const shots = [
    plant('p1', 0, T.ground, (u) => see('gourd3d', 'p1', { z: L(0.05, 0.85, u), x: L(0.12, -0.10, u) }, 770, 1140), (t) => [him(t, 0, { at: SHADE })]),
    { a: T.ground, b: T.wide, set: 'bare3d', id: 'e1', layers: ['back'], grade: DAWN, drift: 0.0006, cam: (u, t) => see('bare3d', 'e1', { x: L(-0.06, 0.14, u), z: L(0.05, 0.90, u), y: L(0.04, -0.04, u) }, L(545, 480, u), 1075),
      under: (c, api, t) => drift(c, api, t, 80, '240,214,184', 0.32), cast: (t) => [him(t, 1)] },
    { a: T.wide, b: T.plant, set: 'bare3d', id: 'r1', layers: ['back', 'water'], grade: DAWN, drift: 0.0006, cam: (u, t) => { const e = K.ease.inOutSine(P(t, T.wide, T.plant + 0.6)); return see('bare3d', 'r1', { y: L(-5.0, 0.5, e), z: L(7.6, -0.4, e), x: L(0.5, -0.1, e) }, L(560, 590, e), L(1060, 1085, e)); },
      water: (t) => calm.at(60 + t, { sky: { dir: [0.9, -0.1, 0.10], k: 0.10, dark: '#8a9095', low: '#b9a096', light: '#d8c6bb' }, deep: '#2c4a4c', crest: '#3c6a62', body: 0.3, mist: '#a8938c', haze: 0.0012, foamK: 0, ripple: 0.5, foam: '#e6e2da', shore: { line: [2.2, 19, 0.7, 1.1, 7.3, 2.1], slope: 0.075, sand: '#a08a68' } }),
      under: (c, api, t) => drift(c, api, t, 80, '240,214,184', 0.26), cast: (t) => [him(t, 1)] },
    plant('g1', T.plant, T.shade, (u) => see('gourd3d', 'g1', { z: L(0.05, 1.05, u), x: L(-0.08, 0.20, u), y: L(0.05, 0, u) }, L(560, 540, u), 1060), (t) => [rest(t)]),
    plant('g2', T.shade, T.land, (u) => see('gourd3d', 'g2', { z: L(0.05, 0.80, u), x: L(0.10, -0.18, u), y: L(0, 0.14, u) }, 560, L(848, 900, u)), (t) => [rest(t)]),
    plant('p1', T.land, dur + 1, wideCam, (t) => [him(t, 0, { at: SHADE, say: 0.14 })]),
  ];
  if (D.chapter) { const land = shots[2]; shots[0] = { ...land, a: 0, b: T.ground, cam: (u) => see('bare3d', 'r1', { y: L(0.7, 0.2, u), z: L(-0.6, 0.2, u), x: 0 }, 640, 1085), cast: () => [] }; }
  F = await film(K, D, { base: D.base3d, sets: { bare3d: ['e1', 'r1'], gourd3d: ['p1', 'g1', 'g2'] }, shots });
}

export default {
  style: 'story', setup, draw: (c, t) => F.draw(c, t), empty: (t) => F.empty(t),
  hookRegion: { top: 250, bottom: 690 }, hookBias: 0.12, endRegion: { top: 220, bottom: 1180 }, endBias: 0.2,
  scrim: 0.24, hookScrim: 0.05, hookLabel: '#ffeec2', hookShimmer: 0, vignette: 0.24, grain: 0.02,
};
