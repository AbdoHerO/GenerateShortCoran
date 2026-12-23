// Musa and al-Khidr, Part 2 «شرط الصبر» (18:65-70) as a 3D film: the shore of the junction (pipeline/plates3d/coast.py, with
// coast_p2.py = more cameras of the same morning, coast_eve.py = the same shore at sunset), played by set3d.js.
// LOOK: late morning sand #d9b480, first sea #1d4f7a, second sea #3fa7a5, sky #6f8fb8, light warm from the left; from «حتى
//   أبين لك» the light turns to sunset: sky #e9a98c over #8f86a8, sand #c98f6c, sun low over the second sea, out of the frame.
// PICTURE RULES as in mk_p2.js: Musa is only the blue labelled light, al-Khidr and Yusha' the green ones; nobody else; nothing
// for Allah (at His Name in 18:69 the camera only goes on slowly and the light stays level); no sun disk; Yusha' stays where he
// stood, the setting-off shots hold only Musa and al-Khidr; the rock and the two seas are the place of the story (18:61-64).
// A light swells only while its owner speaks; listening and agreeing are leaning and rising. Every time comes from render_data (narration, recited words, cards). The narrator's clauses are fractions of the piece,
// measured on the voice (mk_p2.js). The opening up to the end of 18:67 is the test the owner approved (2026-12-22); after the
// independent review (2026-12-23) its names stay inside the frame, Yusha' goes soft in the two-shots, and angles change on a cut.
//
// SHOTS   0 cover, walk up the spit | 18:65 they find him (pan) | 18:66 greeting, over Musa's shoulder | 18:67 the answer
//   wide  18:68 «وكيف تصبر»        cut to the wide: the camera rises and draws back from the three to the two seas
//   rev   18:69 «قال ستجدني»       reverse over al-Khidr's shoulder, the dunes inland; focus goes from him to Musa; slow push
//   side  «ولا أعصي لك أمرا»       the two from the side before the first sea; Musa sinks a little; focus to al-Khidr
//   nod   18:70 «فوافق الخضر»       over Musa's shoulder: al-Khidr nods and speaks
//   go    «فإن صاحبتني»            they come along the beach towards the lens, the rock behind
//   dusk  «حتى أبين لك»            the same lens and steps: the light turns to sunset | eve: whip pan, beside them along the second sea
//   away  the end card             the beach along its length, their prints from the lens; the camera rises
import { film, light, talk, onWords } from '../story3d.js';
import { drawWithCuts, drift, lowSun, plume, prints, seaLine, walkway } from '../shore_fx.js';

let F, K, CUTS;
async function setup(K_, D) {
  K = K_;
  const [n1, n2, n3] = D.narration, Q = (v) => D.quran.find((x) => x.verse === v), q = Q('18:67'), q68 = Q('18:68'), q69 = Q('18:69'), hook = K.card('hook').end, out = K.card('outro').start;
  const A = hook + 0.15, B = n1.end + 0.35, C = K.lerp(n2.start, n2.end, 0.52), E = q.start - 0.25, end = q.end + 1, L = K.lerp, dur = D.duration;
  const nf = (f) => K.lerp(n3.start, n3.end, f), w69 = (i) => q69.words[i].s, io = K.ease.inOutSine;
  const wide = q68.start - 0.10, rev = q69.start - 0.12, side = w69(6) - 0.12, nod = q69.end + 0.55, go = nf(0.216) - 0.12, dusk = nf(0.563) - 0.05, eve = dusk + 2.1, away = out - 0.42;
  // Musa's own light on his words in 18:69; level during «إن شاء الله» (words 2-4)
  const sayM = (t) => Math.max(onWords(q69.words, t, 0, 1), onWords(q69.words, t, 5, 9), 0.30 * K.env(t, w69(1) + 0.5, w69(5) + 0.3, 0.6, 0.6));
  const sayK70 = (t) => talk(K, t, nf(0.108), n3.end);

  // the walk along the beach: one clock for the morning and the evening light
  const G = { cam: (t) => { const e = K.prog(t, go, eve); return { x: L(0.10, -0.12, e), z: L(1.35, 0, K.ease.outSine ? K.ease.outSine(e) : e), y: L(-0.10, 0.06, e), pitch: L(0.2, -0.9, e) }; }, cast: (t) => {
    const e = K.prog(t, go - 0.3, eve + 0.2), a = L(16.6, 7.9, e); return [light('khidr', [a, L(0.70, 0.92, e)], { walk: 1, say: sayK70(t) }), light('musa', [a + 0.45, L(-0.62, -0.95, e)], { walk: 1, tilt: 0.03 })]; } };
  const EVE = { sat: 1.20, con: 0.80, expo: 0.97, tint: [1.03, 1, 0.98] };
  const along = walkway([[13.2, 1.0], [15.2, -5.6], [18.2, -12.6], [23.4, -23.6], [30, -36]]);          // their way down the beach

  const shots = [
    { a: 0, b: A, set: 'coast', id: 's1', gulls: 5, cam: (u) => ({ x: 0.8 * u, z: 3.4 * u, y: -0.5 * u, pitch: -0.4 * u }), cast: (t, u) => [
      light('musa', [L(24.5, 28, u), L(-0.2, 0.7, u)], { h: 2.5, walk: 1 }), light('yusha', [L(22.6, 26.2, u), L(-2.0, -1.1, u)], { h: 2.5, walk: 1 }), light('khidr', [37, 3.0], { h: 2.5 })] },
    { a: A, b: B, set: 'coast', id: 's2', gulls: 5, cam: (u) => { const e = K.ease.inOutCubic(K.clamp(u * 1.12)); return { yaw: L(-5, 1.4, e), x: L(-0.1, 0.35, e), z: 0.5 * u, pitch: -2.0, zoom: 1.03 }; }, cast: (t, u) => {
      const e = K.ease.outCubic(K.clamp(u / 0.8)), walk = 1 - K.sstep(0.55, 0.8, u);
      return [light('musa', [L(7.3, 8.4, e), L(-1.15, 0.15, e)], { walk }), light('yusha', [L(7.6, 8.3, e), L(-2.42, -1.05, e)], { walk }), light('khidr', [15.0, 1.7], { h: 1.9 })]; } },
    { a: B, b: C, set: 'coast', id: 's3', gulls: 5, focus: (u) => ({ dist: 5.9, k: 2.8 * K.sstep(0.22, 0.46, u) + 0.001 }), cam: (u) => ({ x: L(-0.16, 0.20, u), z: L(0.1, 0.85, K.ease.inOutSine(u)), y: L(0.04, -0.12, u), zoom: 1.04 }), cast: (t) => {
      const bow = Math.sin(Math.PI * K.prog(t, n2.start, n2.start + 1.3));                          // «فسلّم عليه موسى»
      return [light('musa', [6.4, -0.76 + 0.10 * K.sstep(B, B + 1.2, t)], { say: talk(K, t, n2.start + 0.2, n2.end), tilt: 0.05 + 0.13 * bow, dip: 14 * bow }), light('khidr', [6.5, 0.92], { tilt: -0.02 }), light('yusha', [11.2, -2.5])]; } },
    { a: C, b: E, set: 'coast', id: 's4', focus: (u) => ({ dist: L(4.6, 6.4, K.ease.inOutSine(K.clamp((u - 0.25) / 0.35))), k: 3.2 }), cam: (u) => ({ x: L(0.14, -0.14, u), z: L(0.12, 0.6, u), zoom: 1.04 }), cast: (t) => [
      light('khidr', [6.8, 0.86]), light('musa', [4.7, -0.74], { say: talk(K, t, C, n2.end) })] },
    { a: E, b: wide, set: 'coast', id: 's3', gulls: 5, focus: { dist: 5.3, k: 3.0 }, cam: (u, t) => { const e = K.ease.inOutSine(K.prog(t, E, end + 1)); return { x: L(0.20, 0.10, e), z: L(1.30, 0.75, e), y: L(-0.22, -0.08, e), pitch: -0.4 }; }, cast: (t) => [
      light('musa', [6.4, -0.66], { tilt: 0.03 }), light('khidr', [6.5, 0.92], { say: onWords(q.words, t), tilt: -0.05 }), light('yusha', [11.2, -2.5])] },
    // ---- 18:68
    { a: wide, b: rev, set: 'coast_p2', id: 'w1', gulls: 6, cam: (u) => { const e = io(u); return { x: L(0.30, -0.18, e), z: L(1.9, 0.0, e), y: L(-0.95, 0.10, e), pitch: L(-1.6, 0.4, e) }; }, cast: (t) => [
      light('musa', [15.2, 0.15], { h: 1.95, tilt: 0.05, dip: 5 * K.sstep(q68.start, q68.start + 1.6, t) }), light('khidr', [15.0, 1.75], { h: 1.95, say: onWords(q68.words, t), tilt: -0.06 }), light('yusha', [19.0, -1.75], { h: 1.95 })] },
    // ---- 18:69
    { a: rev, b: side, set: 'coast_p2', id: 'r1', cam: (u, t) => { const e = io(K.prog(t, rev, side + 0.4)); return { x: L(0.14, 0.0, e), z: L(0, 0.62, e), y: L(0.05, -0.08, e), yaw: L(0.6, 0.9, e), pitch: -2.2 }; },
      focus: (u, t) => ({ dist: L(5.4, 6.5, io(K.prog(t, rev + 0.25, rev + 1.15))), k: 3.2 }),
      under: (c, api, t) => { plume(c, K, api, t, CREST, { dir: 1, a: 0.26, len: 130 }); drift(c, K, api, t, { at: [0.2, 5.0], wind: [-0.9, -0.5], a: 0.26, n: 60 }); },
      cast: (t) => { const p = K.sstep(rev + 0.1, rev + 0.55, t) * (1 - K.sstep(rev + 0.55, rev + 1.1, t));                        // he gathers, then comes a step forward
        return [light('khidr', [5.6, 0.75], { tilt: 0.02 }), light('musa', [L(6.75, 6.45, K.ease.outCubic(K.prog(t, rev + 0.5, rev + 1.5))), -0.72], { say: sayM(t), dip: 9 * p, tilt: 0.02 + 0.05 * K.sstep(rev + 0.5, rev + 1.3, t) }), light('yusha', [11.4, -2.55])]; } },
    { a: side, b: nod, set: 'coast_p2', id: 'r2', cam: (u) => { const e = io(u); return { x: L(-0.10, 0.08, e), z: L(0.06, -0.04, e), y: L(-0.15, -0.09, e), yaw: L(2.6, 2.1, e), pitch: -0.7, zoom: L(1.12, 1.03, e) }; },
      focus: (u, t) => ({ dist: L(6.1, 7.2, io(K.prog(t, q69.end - 0.1, q69.end + 0.45))), k: 3.0 }),
      cast: (t) => { const e = K.sstep(w69(7) - 0.2, w69(9) + 0.3, t); return [light('musa', [6.0, -0.50], { say: sayM(t), dip: 13 * e, tilt: 0.09 * e }), light('khidr', [6.9, 1.32], { lift: 0.07 * K.sstep(q69.end, q69.end + 0.5, t), tilt: -0.03 - 0.05 * K.sstep(q69.end, q69.end + 0.5, t) })]; } },
    // ---- 18:70
    { a: nod, b: go, set: 'coast', id: 's4', focus: { dist: 6.6, k: 3.0 }, cam: (u) => ({ x: L(-0.14, 0.12, io(u)), z: L(0.62, 0.30, io(u)), zoom: 1.02 }), cast: (t) => {
      const y = Math.sin(Math.PI * K.prog(t, n3.start + 0.05, n3.start + 0.95)); return [light('khidr', [6.8, 0.80], { say: sayK70(t), dip: 20 * y, tilt: -0.10 * y }), light('musa', [5.75, -0.98], { tilt: 0.04 })]; } },
    { a: go, b: dusk, set: 'coast_p2', id: 'b1', gulls: 4, cam: (u, t) => G.cam(t), cast: (t) => G.cast(t) },
    { a: dusk, b: eve, x: 1.5, set: 'coast_eve', id: 'b1', layers: ['back', 'rock'], gulls: 3, grade: EVE, under: (c, api, t, u) => { c.drawImage(F.sets.coast_p2.render('b1', F.sets.coast_p2.camera('b1', G.cam(t)), t, ['front'], { sat: 0.95, con: 0.55, expo: 0.74, tint: [1.26, 0.90, 0.76] }), 0, 0); lowSun(c, 1); }, cam: (u, t) => G.cam(t), cast: (t) => G.cast(t) },
    { a: eve, b: away, set: 'coast_eve', id: 'b2', grade: EVE, cam: (u) => { const e = L(u, io(u), 0.5); return { yaw: L(-5.7, 5.6, e), x: L(-0.10, 0.10, e), z: L(0.2, 0.5, e), pitch: -2.7 }; },
      focus: (u, t) => ({ dist: L(7.5, 7.7, u), k: 2.6 }),
      cast: (t, u) => { const s = L(-1.18, 1.18, u); return [light('khidr', [7.5, s + 0.68], { walk: 1, say: sayK70(t), tilt: 0.03 }), light('musa', [7.9, s - 0.98], { walk: 1, tilt: 0.06 })]; },
      under: (c, api, t, u) => { lowSun(c, 1); seaLine(c, api); const st = api.set, s = L(-1.18, 1.18, u); for (const [r0, ah, sd] of [[s + 0.68, 7.5, 5], [s - 0.98, 7.9, 9]]) { const p = st.spot('b2', ah, -9), q = st.spot('b2', ah, r0), w = walkway([[p[0], p[1]], [q[0], q[1]]]); prints(c, K, api, w, 0, w.len - 0.15, { seed: sd, a: 1.1 }); } } },
    { a: away, b: dur + 1, set: 'coast_eve', id: 'e1', gulls: 3, grade: EVE, cam: (u, t) => { const e = io(K.prog(t, out + 0.05, out + 0.95)); return { y: L(0.35, 1.05, e), z: L(-0.2, 0.7, io(K.prog(t, away, dur))), pitch: L(0.8, 7.2, e) }; },
      cast: (t) => { const d = 11.9 + 0.50 * (t - away); return [light('khidr', [0, 0], { at: off(along, d + 0.5, -0.62), walk: 1, h: 1.85 }), light('musa', [0, 0], { at: off(along, d, 0.68), walk: 1, h: 1.85 })]; },
      under: (c, api, t) => { lowSun(c, -1); const d = 11.9 + 0.50 * (t - away); prints(c, K, api, lane(along, -0.62), 0.5, d + 0.4, { seed: 5, a: 1.15 }); prints(c, K, api, lane(along, 0.68), 0.5, d - 0.1, { seed: 9, a: 1.15 }); } },
  ];
  CUTS = [{ t: eve, kind: 'whip', dir: 1 }];
  F = await film(K, D, { sets: { coast: ['s1', 's2', 's3', 's4'], coast_p2: ['w1', 'r1', 'r2', 'b1'], coast_eve: ['b1', 'b2', 'e1'] }, shots });
}
// a line beside the walkway, `s` metres to the right of the way; a point on it
const off = (w, d, s) => { const { p, a } = w.at(d); return [p[0] + Math.sin(a) * s, p[1] - Math.cos(a) * s]; };
const lane = (w, s) => ({ len: w.len, at: (d) => ({ p: off(w, d, s), a: w.at(d).a }) });
const CREST = [[-6, -34, 4.7], [-14, -34, 4.9], [-22, -36, 4.6]];                  // the top of the dune behind Musa

export default {
  style: 'story', setup, draw: (c, t) => drawWithCuts(c, K, F, t, CUTS), empty: (t) => F.empty(t),
  hookRegion: { top: 250, bottom: 690 }, hookBias: 0.12,
  endRegion: { top: 220, bottom: 1180 }, endBias: 0.2,
  scrim: 0.27, hookScrim: 0.42, hookScrimCol: '12,38,52', hookLabel: '#ffeec2', vignette: 0.30, grain: 0.02,
};
