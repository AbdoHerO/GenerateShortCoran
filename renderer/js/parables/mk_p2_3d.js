// Musa and al-Khidr, Part 2 «شرط الصبر» (18:65-67) on a 3D set: the owner's test of the mixed style (2026-12-22).
// Places: rendered in Blender (pipeline/plates3d/coast.py, CC0 models), played by set3d.js with a travelling camera.
// PICTURE RULES as in mk_p2.js: Musa is only the blue labelled light, al-Khidr and Yusha' the green ones; nobody else;
// nothing for Allah; the rock and the two seas are the place of the story (18:61-64), nothing else is added.
// Every time comes from render_data (narration, recited words, cards). The test covers the part up to the end of 18:67.
import { film, light, talk, onWords } from '../story3d.js';

let F;
async function setup(K, D) {
  const [n1, n2] = D.narration, q = D.quran.find((x) => x.verse === '18:67'), hook = K.card('hook').end;
  const A = hook + 0.15, B = n1.end + 0.35, C = K.lerp(n2.start, n2.end, 0.52), E = q.start - 0.25, end = q.end + 1, L = K.lerp;
  const shots = [
    { a: 0, b: A, set: 'coast', id: 's1', gulls: 5, cam: (u) => ({ x: 0.8 * u, z: 3.4 * u, y: -0.5 * u, pitch: -0.4 * u }), cast: (t, u) => [
      light('musa', [L(24.5, 28, u), L(-0.2, 0.7, u)], { h: 2.5, walk: 1 }), light('yusha', [L(22.6, 26.2, u), L(-2.0, -1.1, u)], { h: 2.5, walk: 1 }), light('khidr', [37, 3.0], { h: 2.5 })] },
    { a: A, b: B, x: 0.7, set: 'coast', id: 's2', gulls: 5, cam: (u) => { const e = K.ease.inOutCubic(K.clamp(u * 1.12)); return { yaw: L(-9, 1.4, e), x: L(-0.1, 0.35, e), z: 0.5 * u, pitch: -2.0, zoom: 1.03 }; }, cast: (t, u) => {
      const e = K.ease.outCubic(K.clamp(u / 0.8)), walk = 1 - K.sstep(0.55, 0.8, u);
      return [light('musa', [L(7.2, 8.4, e), L(-2.5, -0.35, e)], { walk }), light('yusha', [L(7.4, 8.3, e), L(-3.8, -1.55, e)], { walk }), light('khidr', [15.0, 1.7], { h: 1.9 })]; } },
    { a: B, b: C, x: 0.45, set: 'coast', id: 's3', gulls: 5, cam: (u) => ({ x: L(-0.16, 0.20, u), z: L(0.1, 0.85, K.ease.inOutSine(u)), y: L(0.04, -0.12, u), zoom: 1.04 }), cast: (t) => {
      const bow = Math.sin(Math.PI * K.prog(t, n2.start, n2.start + 1.3));                          // «فسلّم عليه موسى»
      return [light('musa', [6.4, -0.76 + 0.10 * K.sstep(B, B + 1.2, t)], { say: talk(K, t, n2.start + 0.2, n2.end), tilt: 0.05 + 0.13 * bow, dip: 14 * bow }), light('khidr', [6.5, 0.92], { tilt: -0.02 }), light('yusha', [11.2, -2.5])]; } },
    { a: C, b: E, x: 0.4, set: 'coast', id: 's4', focus: (u) => ({ dist: L(4.6, 6.4, K.ease.inOutSine(K.clamp((u - 0.25) / 0.35))), k: 3.2 }), cam: (u) => ({ x: L(0.14, -0.14, u), z: L(0.12, 0.6, u), zoom: 1.04 }), cast: (t) => [
      light('khidr', [6.8, 0.86], { say: 0.12 }), light('musa', [4.7, -0.74], { say: talk(K, t, C, n2.end) })] },
    { a: E, b: end + 1, x: 0.4, set: 'coast', id: 's3', gulls: 5, cam: (u, t) => { const e = K.ease.inOutSine(K.prog(t, E, end + 1)); return { x: L(0.20, 0.10, e), z: L(1.30, 0.75, e), y: L(-0.22, -0.08, e), pitch: -0.4 }; }, cast: (t) => [
      light('musa', [6.4, -0.66], { tilt: 0.03 }), light('khidr', [6.5, 0.92], { say: onWords(q.words, t), tilt: -0.05 }), light('yusha', [11.2, -2.5])] },
  ];
  F = await film(K, D, { sets: { coast: ['s1', 's2', 's3', 's4'] }, shots });
}

export default {
  style: 'story', setup, draw: (c, t) => F.draw(c, t), empty: (t) => F.empty(t),
  hookRegion: { top: 250, bottom: 690 }, hookBias: 0.12,
  endRegion: { top: 220, bottom: 1180 }, endBias: 0.2,
  scrim: 0.27, vignette: 0.30, grain: 0.02,
};
