// Musa and al-Khidr, Part 4 «الغلام» (18:74-76) as a 3D film: the beach where the ship lies aground (pipeline/plates3d/cove.py,
// clear morning; cove_gray.py, the same place under clouds) and the path above the sea at the end of the day (slope_gold.py); all retouched by heal.py,
// played by set3d.js.
// LOOK: morning sand #d8b98a, sea #2f6fa8 over #57b0c0, sky #5f86c0, wood #8a5a34, warm light from behind on the left; clouds
//   gather: sky #7d8794, sea #2d5f8c, flat cool light; then gold #d99a5c from the sea side; dusk #6b5a7c over #a9786a.
// PICTURE RULES as in mk_p4.js: Musa (peace be upon him) is only the blue labelled light, al-Khidr only the green one with his
// name alone. NO other person anywhere, no crew on the ship. The boy and the other boys are NEVER drawn, hinted at or suggested,
// nor the act: from «إذ أبصرا» to the end of that clause the picture is the calm sea and the sky while clouds slowly gather, with
// no figure, no light, no print in the sand, no bird. Nothing for Allah: no rays, no sun disk. The weather is mood only.
// Every time comes from render_data (narration, recited words, timeline, cards); the narrator's clauses and Musa's words are
// fractions of the piece, measured on the voice (mk_p4.js).
//
// One conversation, one place, one hour: 18:74, 75 and 76 stay on the beach under the same even grey; the slope and the golden light
// come only when the two walk on, after the last word of 18:76.
//
// SHOTS   cover the ship aground, its plank down on the sand, the two lights on deck
//   deck   «فقبل الخضر عذره»            hard cut: on deck from the bow; al-Khidr leans to Musa, Musa's light rises again
//   ashore «ثم خرجا من السفينة»          hard cut: down the plank to the sand, al-Khidr first
//   shore  «يمشيان على الساحل»           whip pan: they walk along the beach; the focus goes from them to the sea; they leave on the right
//   calm   «إذ أبصرا ... فقتله الخضر»     the same view goes on without anyone: sea, sky, hills across the water; it turns an even grey
//                                      while the boys are named and is still before «فقتله»
//   object «فأنكر موسى عليه وقال»        hard cut: Musa turns to al-Khidr; snap push-in; the headland behind them
//   musa   «كيف قتلت نفسا طاهرة»         cut: Musa over al-Khidr's shoulder, the sea side
//   khidr  «ولم تقتل نفسا»              cut: al-Khidr, calm, over Musa's shoulder, the rocks behind
//   wide   «لقد فعلت أمرا منكرا عظيما»   cut: small on the beach; the camera draws back and up; blown sand
//   answer 18:75 «قال ألم أقل لك»        cut: the two before the open sea; al-Khidr speaks
//   reply  «إنك لن تستطيع معي صبرا»      cut: al-Khidr over Musa's shoulder
//   ask    18:76 «قال إن سألتك»         cut: the other way along the beach, the ship far behind: Musa speaks and sinks; on «فلا تصاحبني»
//                                      the focus goes to al-Khidr, who listens
//   low    «قد بلغت من لدني عذرا»        cut: the two before the sea, Musa low, nobody leaves
//   walk   after «عذرا»                 dip cut: later, golden light, the path into the hills: they go on
//   away   the end card                 the same view, dusk falls: the two small lights far up the path
import { film, light } from '../story3d.js';
import { drawWithCuts, drift, prints, walkway } from '../shore_fx.js';

const VOICE = 23.545, CLAUSE = [0.25, 1.8, 3.78, 6.42, 9.25, 10.83, 13.05, 16.77, 20.68];
const MWORDS = [13.05, 13.32, 13.84, 14.26, 14.8, 15.06, 15.5, 15.76, 16.77, 17.06, 17.54, 18.37, 18.76, 19.44, 19.92, 20.68, 21.0, 21.58, 22.06, 22.64];
let F, K, CUTS;

async function setup(K_, D) {
  K = K_;
  const L = K.lerp, io = K.ease.inOutSine, oc = K.ease.outCubic, P = K.prog, ss = K.sstep, n = D.narration[0], [q75, q76] = D.quran, tl = D.story.timeline;
  const nf = (s) => L(n.start, n.end, s / VOICE), c = CLAUSE.map(nf), mw = MWORDS.map(nf), w = (q, i) => q.words[i].s, out = K.card('outro').start, dur = D.duration;
  const T = { deck: K.card('hook').end + 0.15, ashore: c[1] - 0.15, shore: c[2] - 0.1, calm: c[3] - 0.35, gray: c[3] + 0.05, object: c[5] - 0.05, musa: c[6] - 0.1, khidr: c[7] - 0.1, wide: c[8] - 0.15,
    answer: tl[1].start - 0.2, reply: w(q75, 4) - 0.3, ask: q76.start - 0.15, low: w(q76, 8) - 0.15, walk: q76.end + 0.15, away: out + 0.1 };
  const pulse = (ons, t, k = 2.8) => { let v = 0; for (const s of ons) if (t >= s - 0.05) v = Math.max(v, Math.exp(-Math.max(0, t - s) * k)); return v; };
  const says = (t) => 0.92 * pulse(mw, t), kw = q75.words.slice(1).map((x) => x.s), mw2 = q76.words.slice(1).map((x) => x.s);
  const sayK = (t) => 0.85 * pulse(kw, t, 2.3), sayM = (t) => 0.75 * pulse(mw2, t, 2.3);
  // a sharp turn towards the other: he gathers, turns past it, settles (amount 1 at rest)
  const turn = (t, a) => -0.35 * ss(a - 0.16, a - 0.02, t) * (1 - ss(a - 0.02, a + 0.12, t)) + ss(a - 0.02, a + 0.14, t) * (1 + 0.55 * Math.exp(-Math.max(0, t - a - 0.14) * 5) * Math.cos(Math.max(0, t - a - 0.14) * 9));

  const GRAY = { sat: 1.02, con: 0.34, expo: 1.06, tint: [1, 1, 1.01] }, GOLD = { sat: 1.18, con: 0.40, expo: 1.06, tint: [1.03, 1, 0.97] }, DUSK = { sat: 0.82, con: 0.42, expo: 0.60, tint: [0.88, 0.82, 1.12] }, DAY = { sat: 1.16, con: 0.36, expo: 1.10, tint: [1.02, 1, 0.98] };
  // ---- the ship: aground, it only breathes on the water; its near side stands in front of the lights on deck
  const PIV = [-3.2, 8.6, 0], rock = (t) => { const o = { roll: 0.0035 * Math.sin(t * 1.15 + 0.6), z: 0.018 * Math.sin(t * 1.55), pivot: PIV }; return { ship: o, near: o }; };
  const nearSide = (c2, api, t) => c2.drawImage(api.set.render(api.id, api.cam, t, ['near'], { ...DAY, move: rock(t) }), 0, 0);
  const onDeck = (lx, ly) => [-3.2 + 0.9397 * lx + 0.3420 * ly, 8.6 - 0.3420 * lx + 0.9397 * ly];
  const plank = walkway([[0.264, 5.690], [4.3, -0.5], [6.8, -4.0]]);
  // ---- the slope
  const wayK = walkway([[-0.13, -2.80], [5, -2.75], [14, -5.05], [24, -6.0]]), wayM = walkway([[-2.76, -1.23], [1, -1.60], [5, -2.2], [14, -4.45]]);
  // the lens only turns and closes in here, it never travels: behind the rocks in the water there is nothing to show
  const seaCam = (t) => { const p = io(P(t, T.shore, T.calm + 0.4)), e = io(P(t, T.calm - 0.2, T.object + 0.4)); return { yaw: L(1.6, -5.0, p) + 0.9 * e, pitch: L(-0.3, -0.1, e), zoom: 1 + 0.085 * e }; };
  // before they reach the edge the focus goes from them to the sea; once they are gone it opens again
  const seaLens = (t) => ({ dist: L(10, 40, io(P(t, 8.32 / 52.6 * dur, 8.80 / 52.6 * dur))), k: 1.5 * io(P(t, T.shore + 0.35, T.shore + 0.85)) * (1 - io(P(t, c[3], c[3] + 1.4))) });
  const pathCam = (t) => { const e = io(P(t, T.walk - 0.6, out + 0.3)), f = io(P(t, out - 0.9, dur)); return { x: L(0.10, -0.08, e), z: L(0.3, 1.05, e), y: L(-0.05, 0.10, e) + 0.45 * f, pitch: L(-0.4, 0.2, e) + 4.2 * f, yaw: L(-3.4, -5.0, io(P(t, T.walk - 0.2, out - 0.2))) + 5.0 * io(P(t, out + 0.2, dur - 1.2)) }; };
  // up the path, already on their way when the picture opens: al-Khidr ahead, Musa after him; one clock for the golden light and the dusk
  const dK = (t) => 3.42 + 1.5 * (t - T.walk), dM = (t) => 2.68 + 1.55 * (t - T.walk);
  const onward = (t) => [light('khidr', [0, 0], { at: wayK.at(dK(t)).p, walk: 1, tilt: 0.03 }), light('musa', [0, 0], { at: wayM.at(dM(t)).p, walk: 1, tilt: 0.04 })];
  const OVAL = { len: 0.25, wid: 0.17, sun: [0, 0], lit: '96,60,30', dark: '78,46,22', a: 0.42 };
  const steps = (x, api, t) => { prints(x, K, api, wayK, -4, dK(t) - 0.15, { seed: 5, ...OVAL }); prints(x, K, api, wayM, -4, dM(t) - 0.15, { seed: 9, ...OVAL }); };

  const shots = [
    { a: 0, b: T.deck, set: 'cove', id: 'c1', gulls: 5, grade: DAY, move: rock, over: nearSide, cam: (u) => { const e = io(u); return { x: L(-0.05, 0.07, e), z: L(0, 0.45, e), y: L(0.03, 0, e), yaw: L(2.3, 2.9, e), pitch: -4.0, zoom: L(1, 1.055, e) }; },
      cast: (t) => [light('musa', [0, 0], { at: onDeck(1.05, -0.45), h: 2.4, lift: 0.52, tilt: 0.03 }), light('khidr', [0, 0], { at: onDeck(3.30, -0.45), h: 2.4, lift: 0.52, tilt: -0.02 - 0.05 * ss(1.0, 2.2, t) })] },
    // ---- 18:74
    { a: T.deck, b: T.ashore, set: 'cove', id: 'd1', gulls: 3, grade: DAY, cam: (u) => { const e = io(u); return { x: L(0.16, -0.10, e), z: L(0.05, 0.70, e), y: L(0.06, -0.06, e), pitch: -0.6 }; },
      under: (x, api, t) => { const im = api.set.render(api.id, api.cam, t, ['ship', 'near'], DAY); for (const [dx, dy] of [[-2, 0], [2, 0], [0, 2], [0, 0]]) x.drawImage(im, dx, dy); },     // closes the hairline between the two layers
      cast: (t) => { const nod = Math.sin(Math.PI * P(t, c[0] + 0.05, c[0] + 1.05)), up = ss(c[0] + 0.65, c[0] + 1.4, t);           // nobody speaks: he leans, the other rises
        return [light('khidr', [6.25, 1.05], { h: 1.7, tilt: -0.05 - 0.10 * ss(T.deck + 0.1, c[0] + 0.4, t), dip: 9 * nod }), light('musa', [6.10, -1.05], { h: 1.7, dip: 22 * (1 - up), tilt: 0.09 * (1 - up) + 0.02 })]; } },
    { a: T.ashore, b: T.shore, set: 'cove', id: 'c1', gulls: 3, grade: DAY, move: rock, cam: (u) => { const e = io(u); return { x: L(-0.05, 0.06, e), z: L(0.10, 0.40, e), y: L(0.04, 0, e), yaw: L(-0.6, 0.9, e), pitch: L(-7.6, -8.6, e), zoom: L(1.29, 1.38, e) }; },
      cast: (t) => { const s = t - T.ashore, dk = 2.95 + 1.10 * s, dm = 0.10 + 1.08 * Math.max(0, s - 0.10); return [light('musa', [0, 0], { at: plank.at(dm).p, walk: 1, tilt: 0.04, h: 1.9 }), light('khidr', [0, 0], { at: plank.at(dk).p, walk: 1, tilt: 0.04, h: 1.9 })]; } },
    // they walk out of the frame; from «إذ أبصرا» on nobody and nothing is on the beach: only the sea, the sky, the light going grey
    { a: T.shore, b: T.gray, set: 'cove', id: 'c4', grade: DAY, cam: (u, t) => seaCam(t), focus: (u, t) => seaLens(t),
      cast: (t) => { if (t >= c[3] - 0.03) return []; const s = 1.80 * (t - T.shore); return [light('khidr', [10.2, 0.30 + s], { h: 1.85, walk: 1, tilt: 0.04 }), light('musa', [9.8, -1.40 + s], { h: 1.85, walk: 1, tilt: 0.06 })]; } },
    { a: T.gray, b: T.object, x: c[4] - T.gray - 0.15, set: 'cove_gray', id: 'c4', grade: GRAY, cam: (u, t) => seaCam(t), focus: (u, t) => seaLens(t), drift: 0.0024 },
    { a: T.object, b: T.musa, set: 'cove_gray', id: 'g1', grade: GRAY, drift: 0.0024, cam: (u, t) => { const s = oc(P(t, c[5] + 0.10, c[5] + 0.42)), e = io(u); return { x: L(0.10, -0.10, e), z: 0.95 * s + 0.35 * e, y: -0.10 * s, zoom: 1 + 0.03 * s, pitch: -0.4 }; },
      cast: (t) => { const v = turn(t, c[5] + 0.18); return [light('khidr', [6.75, 0.98], { tilt: -0.02 }), light('musa', [6.55, -0.92 + 0.10 * v], { say: 0.60 * Math.exp(-Math.max(0, t - c[5] - 0.2) * 1.8) * ss(c[5] + 0.05, c[5] + 0.2, t), tilt: 0.13 * v, dip: -5 * v })]; },
      over: (x, api, t) => drift(x, K, api, t, { at: [27.5, -3.5], wind: [1, 0.25], n: 46, a: 0.20 }) },
    { a: T.musa, b: T.khidr, set: 'cove_gray', id: 'g1', grade: GRAY, drift: 0.0024, focus: (u) => ({ dist: L(5.9, 5.3, u), k: 3.2 }), cam: (u) => { const e = io(u); return { x: L(0.22, 0.02, e), z: L(0.30, 0.95, e), yaw: L(-7.2, -6.6, e), y: -0.08, zoom: 1.06, pitch: -0.7 }; },
      cast: (t) => [light('musa', [6.2, -1.25], { say: says(t), tilt: 0.09 + 0.02 * says(t) }), light('khidr', [4.50, 0.12], { tilt: -0.02 })] },
    { a: T.khidr, b: T.wide, set: 'cove_gray', id: 'g1', grade: GRAY, drift: 0.0024, focus: (u) => ({ dist: L(6.3, 5.7, u), k: 3.2 }), cam: (u) => { const e = io(u); return { x: L(-0.24, -0.10, e), z: L(0.15, 0.70, e), yaw: L(6.2, 6.4, e), y: L(0.02, -0.08, e), zoom: 1.05, pitch: -0.6 }; },
      cast: (t) => [light('khidr', [6.5, 1.32], { tilt: -0.02 }), light('musa', [4.6, -0.26], { say: says(t), tilt: 0.08 })] },
    { a: T.wide, b: T.answer, set: 'cove_gray', id: 'g1', grade: GRAY, drift: 0.0024, cam: (u) => { const e = io(u); return { x: L(0.25, -0.25, e), z: L(1.3, 0.0, e), y: L(-0.45, 0.10, e), pitch: L(-0.3, 0.4, e), zoom: L(1.16, 1.0, e) }; },
      cast: (t) => { const v = turn(t, mw[15] + 0.12); return [light('khidr', [12.6, 1.15], { h: 1.9, tilt: -0.02 }), light('musa', [12.6, -1.15 + 0.18 * v], { h: 1.9, say: Math.max(says(t), 0.8 * Math.exp(-Math.max(0, t - mw[15]) * 0.9)), tilt: 0.12 * v })]; },
      over: (x, api, t) => { drift(x, K, api, t, { at: [27, -4], wind: [1, 0.25], span: 26, wide: 22, n: 110, speed: 6, a: 0.34, h: 0.8 }); } },
    // ---- 18:75, still on the beach
    { a: T.answer, b: T.reply, set: 'cove_gray', id: 'c4', grade: GRAY, drift: 0.0024, cam: (u) => { const e = io(u); return { yaw: L(-0.6, 0.4, e), pitch: L(-0.8, -0.6, e), zoom: L(1.0, 1.05, e) }; },
      cast: (t) => [light('musa', [8.7, -1.20], { h: 1.8, tilt: 0.05 }), light('khidr', [8.7, 1.15], { h: 1.8, say: sayK(t), tilt: -0.04 - 0.05 * ss(kw[0] - 0.3, kw[0] + 0.3, t) })] },
    { a: T.reply, b: T.ask, set: 'cove_gray', id: 'g1', grade: GRAY, drift: 0.0024, focus: (u) => ({ dist: L(6.4, 5.6, io(u)), k: 3.2 }), cam: (u) => { const e = io(u); return { x: L(-0.20, -0.06, e), z: L(0.15, 0.80, e), yaw: L(2.6, 3.0, e), y: L(0.02, -0.08, e), zoom: 1.05, pitch: -0.7 }; },
      cast: (t) => [light('khidr', [6.4, 0.98], { say: sayK(t), tilt: -0.05 }), light('musa', [4.65, -0.62], { tilt: 0.05, dip: 6 * ss(kw[5], kw[7] + 0.3, t) })] },
    // ---- 18:76
    { a: T.ask, b: T.low, set: 'cove_gray', id: 'g2', grade: GRAY, drift: 0.0024, focus: (u, t) => ({ dist: L(5.7, 7.9, io(P(t, mw2[5] - 0.15, mw2[5] + 0.55))), k: 3.2 }), cam: (u) => { const e = io(u); return { x: L(0.16, -0.10, e), z: L(0.10, 0.60, e), y: -0.05, zoom: 1.04, pitch: -0.6 }; },
      cast: (t) => { const lo = ss(mw2[0], mw2[4] + 0.3, t); return [light('musa', [5.95, -0.62], { say: sayM(t), dip: 16 * lo, tilt: 0.04 + 0.05 * lo }), light('khidr', [8.4, 1.15], { tilt: -0.04 - 0.05 * ss(mw2[5], mw2[6] + 0.4, t) })]; } },
    { a: T.low, b: T.walk, set: 'cove_gray', id: 'c4', grade: GRAY, drift: 0.0024, cam: (u) => { const e = io(u); return { yaw: L(0.8, -0.2, e), pitch: L(-0.6, -0.8, e), zoom: L(1.07, 1.0, e) }; },
      cast: (t) => { const lo = ss(mw2[9], mw2[11] + 0.6, t); return [light('musa', [8.7, -1.20], { h: 1.8, say: sayM(t), dip: 16 + 9 * lo, tilt: 0.09 }), light('khidr', [8.7, 1.15], { h: 1.8, tilt: -0.05 })]; } },
    // later, on the path: they go on
    { a: T.walk, b: T.away, set: 'slope_gold', id: 'h2', grade: GOLD, cam: (u, t) => pathCam(t), focus: { dist: 9.0, k: 1.2 }, cast: onward, under: steps },
    { a: T.away, b: dur + 1, x: 2.2, set: 'slope_gold', id: 'h2', grade: DUSK, cam: (u, t) => pathCam(t), cast: onward, under: steps },
  ];
  CUTS = [{ t: T.shore, kind: 'whip', dir: 1 }, { t: T.walk, kind: 'dip', d: 0.32 }];
  F = await film(K, D, { base: D.base3d, sets: { cove: ['c1', 'd1', 'c4'], cove_gray: ['c4', 'g1', 'g2'], slope_gold: ['h2'] }, shots });
}

export default {
  style: 'story', setup, draw: (c, t) => drawWithCuts(c, K, F, t, CUTS), empty: (t) => F.empty(t),
  hookRegion: { top: 250, bottom: 690 }, hookBias: 0.12,
  endRegion: { top: 220, bottom: 1180 }, endBias: 0.2,
  scrim: 0.27, vignette: 0.30, grain: 0.02,
};
