// Yunus, Part 4 «نجاة من الشدة» (37:143-144; 68:49-50): the dark deep, quiet water before the day, a still dawn sea, the empty coast from far.
// Places: the live deep (deep3d d1), the live sea (ocean3d.js) under the dawn sky of bare3d a1, the coast of the empty land (bare3d c1: the same coast as Part 5).
// LOOK: black-green #050b0d; the water before dawn #1b2a2d; dawn: sky #e8cdbb over #aab4b8, sand #d9c7a3; the blue light #6fc0ff stays the clearest thing.
// PICTURE RULES: Yunus (peace be upon him) is only the blue labelled light. The fish is not seen. What Allah does has no picture: the water has
// already grown lighter, by itself, when «نجّاه الله تعالى» is said, and it stands still there; at «وكذلك ينجي الله المؤمنين» one unchanged sea; no ray, no sun
// disc, no glow from above. He is never seen on the land in this part: 68:49 is a condition (he was not thrown there in blame), so the bare coast is empty while
// it is recited; at 68:50 his light is on the calm water, still, from the first picture, and nothing changes at any word. No plant yet, no tree, no building.
// Every time comes from render_data (narration marks, recited words, cards).
//
// SHOTS   cover   the light under the pale calm surface
//   deep   37:143-144                       hard cut: close to the light in full darkness, then away from it, very slowly: how wide the dark is around him
//   water  «ولكن بسبب تسبيحه وعبادته»        hard cut: quiet water from above, his light deep in it; the water grows lighter by itself
//          «نجّاه الله تعالى»                 nothing changes
//   dawn   «وكذلك ينجي الله المؤمنين»         hard cut between the two sentences: one still sea at dawn, unchanged to the end
//   coast  68:49                            hard cut: the bare coast from the sea in the first daylight, nobody on it; the lens goes towards it, slowly
//   water  68:50                            hard cut in the pause between the two verses: farther out on the calm water, his light on it, clear; the same coast far behind
//   end card                                 the same picture
import { film, light } from '../story3d.js';
import { ocean } from '../ocean3d.js';
import { deep } from '../deep3d.js';

let F;
const hex = (a, b, u) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - u) + parseInt(b.slice(i, i + 2), 16) * u).toString(16).padStart(2, '0')).join('');

async function setup(K, D) {
  const L = K.lerp, io = K.ease.inOutSine, P = K.prog, ss = K.sstep, mk = (n, i) => D.narration[n].marks[i][1], Q = D.quran, last = (q) => q.words[q.words.length - 1].e, out = K.card('outro').start, dur = D.duration;
  const T = { deep: K.card('hook').end + 0.15, water: (last(Q[1]) + mk(0, 0)) / 2, said: mk(0, 5) - 0.15, dawn: mk(0, 8) - 0.10, coast: (mk(0, 16) + Q[2].words[0].s) / 2, near: (last(Q[2]) + Q[3].words[0].s) / 2, end: out };
  const calm = ocean({ seed: 11, slow: 0.7, waves: [[34, 0.085, 0], [21, 0.055, 24], [13, 0.030, -31]], chop: 0.16 }), under = deep({ length: 32 });
  const DEEP = { sat: 1.0, con: 0.28, expo: 1.0, tint: [1, 1, 1] };
  const aim = (st, id, c, p, x, y) => { const o = { yaw: 0, pitch: 0, ...c }; for (let i = 0; i < 6; i++) { const cam = st.camera(id, o), s = st.project(cam, p), k = 57.3 * cam.tan[1] / 960; o.yaw += (s.x - x) * k; o.pitch -= (s.y - y) * k; } return o; };
  const from = (set, id, [x, y, z]) => { const m = F.sets[set].meta(id), o = [x - m.p[0], y - m.p[1], z - m.p[2]], q = (v) => o[0] * v[0] + o[1] * v[1] + o[2] * v[2]; return { x: q(m.r), y: q(m.u), z: q(m.f) }; };
  // ---- the deep
  const LOW = [0, 0, -15], d1 = () => F.sets.deep3d;
  const coverCam = (t) => { const u = P(t, 0, T.deep); return aim(d1(), 'd1', from('deep3d', 'd1', [L(0.9, -0.5, u), L(-8.6, -8.0, u), LOW[2] - 2.6]), LOW, 540, 1130); };
  const wide = (t) => { const u = P(t, T.deep, T.water), d = Math.exp(L(Math.log(5.6), Math.log(17), 0.62 * u + 0.38 * io(u))), a = L(0.35, -0.30, u); return aim(d1(), 'd1', from('deep3d', 'd1', [d * Math.sin(a), -d * Math.cos(a), LOW[2] + L(0.5, 3.6, io(u))]), LOW, 540, L(1080, 1010, u)); };
  const wideSpeed = (t) => { const g = (s) => { const u = P(s, T.deep, T.water), d = Math.exp(L(Math.log(5.6), Math.log(17), 0.62 * u + 0.38 * io(u))); return d; }; return [0, (g(t + 0.012) - g(t - 0.012)), 0]; };
  // ---- the quiet water: his light deep in it, it does not move
  const GLOW = () => { const m = F.sets.bare3d.meta('a1'), a = Math.atan2(m.f[1], m.f[0]) + 27 * Math.PI / 180; return [m.p[0] + 6.6 * Math.cos(a), m.p[1] + 6.6 * Math.sin(a), -2.7]; };
  const DARK = { dark: '#121a1c', low: '#1a2426', light: '#55666a' }, DAY = { dark: '#7d8a8f', low: '#c9b3a6', light: '#e6d6c8' }, bob = (t) => 0.02 * Math.sin(t * 0.6), tip = (t) => 0.35 * Math.sin(t * 0.4);
  const waterCam = (u, t) => ({ ...aim(F.sets.bare3d, 'a1', { z: 0.10 * (t - T.water), y: -0.2 + bob(t), yaw: -27, pitch: -28 }, GLOW(), L(500, 575, u), 985), roll: tip(t) }), dawnCam = (u, t) => ({ z: 0.45 * (t - T.dawn), y: L(-0.9, -0.4, u) + bob(t), yaw: L(-0.6, 0.9, u), pitch: -0.4, roll: tip(t) });
  // the same water under the same sky, before the day (q = 0) and at dawn (q = 1)
  const still = (t, q, glow) => calm.at(60 + t, { sky: { dir: [-0.75, -0.65, 0.12], k: L(0.10, 0.45, q), dark: hex(DARK.dark, DAY.dark, q), low: hex(DARK.low, DAY.low, q), light: hex(DARK.light, DAY.light, q) }, deep: hex('#0c1a1c', '#2b4a4c', q), crest: '#2f5a4c', body: 0.3, mist: hex(DARK.low, DAY.low, q), haze: 0.0016, foamK: 0, ripple: 0.42, under: glow });
  const DAWN = { sat: 1.12, con: 0.34, expo: 0.88, tint: [1, 1, 1] };
  // ---- the coast
  const HIM = [0, 15];
  const coastCam = (t) => { const u = P(t, T.coast, T.near), st = F.sets.bare3d, z = st.groundZ('c1', ...HIM); return aim(st, 'c1', { z: L(16, 22, u), x: L(-0.8, 0.8, u), y: 0.05 * Math.sin(t * 0.7) - 0.30, zoom: L(1.22, 1.42, u), roll: 0.25 * Math.sin(t * 0.45) }, [...HIM, z], L(800, 830, u), 905); };

  // on the calm water, far before the same coast: his light lies a little in the water, it does not come nearer to the land
  const AFLOAT = [7.03, -38.46], swim = (t) => -0.16 + 0.8 * calm.height(...AFLOAT, 60 + t, 3);
  const nearCam = (t) => { const u = P(t, T.near, dur + 1), e = io(P(t, T.near + 1.2, T.end + 0.3)); return aim(F.sets.bare3d, 'c1', { z: L(0, 1.6, u), x: L(0.3, -0.3, u), y: 0.04 * Math.sin(t * 0.8) - 0.2, roll: 0.3 * Math.sin(t * 0.45) }, [...AFLOAT, 0.7], L(800, 885, e), 960); };
  // his light on the water under him, long and soft
  const mirror = (c, api, t) => { const p = api.project([...AFLOAT, 0]), w = 0.62 * p.k, h = 1.5 * p.k; c.save(); c.translate(p.x + 3 * Math.sin(t * 1.1), p.y); c.scale(w, h); const g = c.createRadialGradient(0, 0.12, 0, 0, 0.12, 1); g.addColorStop(0, 'rgba(120,196,255,0.62)'); g.addColorStop(0.4, 'rgba(111,192,255,0.26)'); g.addColorStop(1, 'rgba(111,192,255,0)'); c.beginPath(); c.rect(-1, 0, 2, 1.2); c.clip(); c.fillStyle = g; c.fillRect(-1, -1, 2, 2.4); c.restore(); };
  const LAND = { sat: 1.06, con: 0.22, expo: 1, tint: [1, 1, 1] };
  const shoreSea = (t) => calm.at(60 + t, { sky: { dir: [-0.6, 0.75, 0.10], k: 0.12, dark: '#8d969b', low: '#c7ab9e', light: '#d8c6bb' }, deep: '#274548', crest: '#3c6a62', body: 0.3, mist: '#b9a197', haze: 0.0010, foamK: 0, ripple: 0.55, foam: '#e6e2da', shore: { line: [2.2, 19, 0.7, 1.1, 7.3, 2.1], slope: 0.075, sand: '#a99472', k: 1 } });

  const shots = [
    { a: 0, b: T.deep, set: 'deep3d', id: 'd1', layers: ['water'], grade: DEEP, cam: (u, t) => coverCam(t),
      water: (t) => under.at(t, { light: { p: [LOW[0], LOW[1], LOW[2] + 0.8], k: 1.0 }, top: 1.35, dark: 0.12, topC: '#5d8079', veil: 1.2, wash: 0.5, surface: { k: 1.1, col: '#9fafa9', dark: '#1f4443', murk: 0.016, slope: 0.62 } }),
      under: (c, api, t) => under.specks(c, api, t, { at: [0, 0, LOW[2] + 0.8], amb: 0.14 }), cast: (t) => [light('yunus', 0, { at: LOW, float: true, say: 0.10, tilt: 0.03 * Math.sin(t * 0.9) })] },
    { a: T.deep, b: T.water, set: 'deep3d', id: 'd1', layers: ['water'], grade: DEEP, cam: (u, t) => wide(t),
      water: (t) => under.at(1.9 * t, { light: { p: [LOW[0], LOW[1], LOW[2] + 0.8], k: 0.95 + 0.05 * Math.sin(t * 1.3) }, top: 0.75, dark: 1, veil: L(2.4, 3.2, P(t, T.deep, T.water)), wash: 0.40 }),
      under: (c, api, t) => under.specks(c, api, t, { at: [0, 0, LOW[2] + 0.8], amb: L(0.03, 0.10, P(t, T.deep, T.water)), k: L(1.2, 2.4, P(t, T.deep, T.water)), n: 320, flow: 2.6, blur: wideSpeed(t) }), cast: (t) => [light('yunus', 0, { at: LOW, float: true, tilt: 0.03 * Math.sin(t * 0.8) })] },
    { a: T.water, b: T.dawn, set: 'bare3d', id: 'a1', layers: ['water'], grade: DAWN, cam: waterCam,
      water: (t) => { const q = 0.70 * io(P(t, T.water + 0.3, T.said)), g = GLOW(); return still(t, q, { p: [g[0], g[1], g[2] + 0.8], k: L(1.25, 1.0, q) }); },
      cast: () => [light('yunus', 0, { at: GLOW(), float: true, blur: 2, alpha: 0.88, name: 1 })] },
    { a: T.dawn, b: T.coast, set: 'bare3d', id: 'a1', layers: ['water'], grade: DAWN, drift: 0.0006, cam: dawnCam, water: (t) => still(t, 1) },
    { a: T.coast, b: T.near, set: 'bare3d', id: 'c1', layers: ['back', 'water'], drift: 0.0006, cam: (u, t) => coastCam(t), grade: LAND, water: shoreSea },
    { a: T.near, b: dur + 1, set: 'bare3d', id: 'c1', layers: ['back', 'water'], drift: 0.0006, cam: (u, t) => nearCam(t), grade: LAND, water: shoreSea, under: mirror, cast: (t) => [light('yunus', 0, { at: [...AFLOAT, swim(t)], float: true, tilt: 0.015 * Math.sin(t * 0.8) })] },
  ];
  F = await film(K, D, { base: D.base3d, sets: { deep3d: ['d1'], bare3d: ['a1', 'c1'] }, shots });
}

export default {
  style: 'story', setup, draw: (c, t) => F.draw(c, t), empty: (t) => F.empty(t),
  hookRegion: { top: 250, bottom: 690 }, hookBias: 0.12, endRegion: { top: 220, bottom: 1180 }, endBias: 0.2,
  scrim: 0.22, hookShimmer: 0, vignette: 0.26, grain: 0.02,
};
