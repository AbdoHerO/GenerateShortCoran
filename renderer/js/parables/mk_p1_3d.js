// Musa and al-Khidr, Part 1 «رحلة ملتقى البحرين» (18:60-64) as a 3D film: the same shore as Part 2 (pipeline/plates3d/coast.py)
// at first light (coast_dawn), on the first beach in the morning (coast_morn), late in the morning at the junction (coast_p1:
// the basket and the fish, the channel), at sunset (coast_eve) and at night (coast_night); the desert is dunes*.py.
// LOOK: dawn #e9b39a over #8a83b4, sand #d9a98a -> morning sand #d8b283, first sea #21527f, second sea #3fa7a5 -> sunset #e9a98c
//   -> night #1d2c4a, sand #5b6880 -> morning; the memory in sepia #cdb58a. Light warm and low from the left, straw #b98a4a.
// PICTURE RULES as in mk_p1.js: Musa is only the blue labelled light, Yusha' bin Nun only the green one; nobody else, no boat.
// Nothing for Allah, nothing of the unseen: the narrator's mention of Satan is not drawn (the lens only loses its focus on
// the two walking on: the forgetting). The fish is an ordinary fish; its way is open water with no glow. The hours of the
// long way (day, dusk, night, dawn) are plain changes of light; no sun disk. The light figures keep their colours in the memory.
// Every time comes from render_data; the narrator's clauses are fractions of the piece measured on the voice (mk_p1.js).
//
// SHOTS   cover   the junction at first light, the two come up the spit, prints behind them; the camera rises forward
//   18:60  coast  «وإذ قال موسى لفتاه»  beside them along the first beach  |  dunes «أبرح» whip: small on a long crest, cloud
//          shadows  |  hours «البحرين أو أمضي حقبا» one climb seen at dusk, by night and at dawn (the light changes)
//   18:61  hurry  whip: they come fast, low lens, sand thrown up  |  reveal «وصلا ملتقى البحرين» the camera rises from the
//          sand to the two seas  |  rest «جلسا عند صخرة» they settle, the basket is set down, focus goes to it  |  basket
//          «ونسيا حوتهما ... في مكتل» close  |  leap «فإذا الحوت يصبح حيا وينحدر في البحر»  |  way «طريقا مفتوحا» from above
//   18:62  pass «جاوزا» golden light, they leave the rock behind | lapse «قال لفتاه» one beach at sunset, night, morning |
//          stop «غداءنا» they stop, tired | empty «من سفرنا هذا نصبا» the camera rises over the basket: empty
//   18:63  talk, then the memory (ripple, sepia): rest, basket, walking on (out of focus), leap, way; ripple back: Musa rises
//   18:64  turn «ذلك ما كنا نبغ» their prints run back to the far rock | return «فارتدا» whip to the left, stepping in their
//          own prints | trace «آثارهما قصصا» low behind the prints | end: the junction in the day, as Part 2 opens
import { film, light, talk, onWords } from '../story3d.js';
import { carried, cloudShadows, drawWithCuts, drift, fishFrame, kick, loadProps, openWay, plume, prints, splash, walkway } from '../shore_fx.js';

let F, K, CUTS;
const off = (w, d, s) => { const { p, a } = w.at(d); return [p[0] + Math.sin(a) * s, p[1] - Math.cos(a) * s]; };      // `s` metres to the right of a way
const lane = (w, s) => ({ len: w.len, at: (d) => ({ p: off(w, d, s), a: w.at(d).a }) });
async function setup(K_, D) {
  K = K_;
  const P = await loadProps(), tl = D.story.timeline, [n1, n2] = D.narration, Q = (v) => D.quran.find((x) => x.verse === v), q1 = Q('18:60'), q2 = Q('18:62'), q3 = Q('18:64'), L = K.lerp, io = K.ease.inOutSine, dur = D.duration;
  const w = (q, i) => q.words[i].s, nf = (n, f) => L(n.start, n.end, f), c61 = [0, 0.083, 0.194, 0.29, 0.541, 0.651, 0.772, 0.866].map((f) => nf(n1, f)), c63 = [0, 0.0875, 0.27, 0.42, 0.585, 0.7216, 0.796, 0.8996].map((f) => nf(n2, f));
  const T = { coast: K.card('hook').end + 0.15, dunes: w(q1, 5) - 0.12, dusk: w(q1, 9) - 0.10, night: w(q1, 11) - 0.45, dawn: w(q1, 12) + 0.15, hurry: tl[1].start - 0.10, reveal: c61[1] - 0.15, rest: c61[2] - 0.15,
    basket: L(c61[3], c61[4], 0.30), leap: c61[5] - 0.15, jump: c61[6] - 0.10, way: c61[7] - 0.25, pass: tl[2].start + 0.05, lapse: w(q2, 1) + 0.52, stop: w(q2, 5) - 0.10, empty: w(q2, 8) - 0.12, talk: tl[3].start - 0.05,
    mem: c63[1] + 0.25, mfish: c63[2] - 0.05, mgo: c63[3] - 0.05, mleap: c63[4] - 0.10, mjump: c63[5] - 0.10, mway: c63[6] - 0.10, back: c63[7] - 0.10, turn: tl[4].start - 0.05, ret: w(q3, 5) - 0.20, trace: w(q3, 7) - 0.15, end: K.card('outro').start - 0.45 };
  const stir = P.leap.stir / P.leap.fps, fly = (P.leap.n - P.leap.stir) / P.leap.fps, land = P.leap.land;
  const say60 = (t) => onWords(q1.words, t, 4), say62 = (t) => onWords(q2.words, t, 4), say64 = (t) => onWords(q3.words, t, 1, 4), sayY = (t) => talk(K, t, c63[1] - 0.6, c63[7] - 0.2);
  // the look of each hour (the lights keep their own colours)
  const DAWN = { sat: 1.20, con: 0.40, expo: 1.06 }, EVE = { sat: 1.24, con: 0.42, expo: 1.06, tint: [1.05, 1, 0.96] }, NIGHT = { sat: 1.12, con: 0.30, expo: 1.18, tint: [0.84, 0.96, 1.20] }, SEP = { sat: 0.14, con: 0.40, expo: 1.04, tint: [1.14, 1.0, 0.75] };
  const DARK = 'brightness(0.62) saturate(0.7) hue-rotate(8deg)', DUSK = 'brightness(0.86) saturate(1.1)', SF = 'sepia(0.75) saturate(0.75) brightness(1.04)';
  const pair = (m, y, o = {}) => [light('musa', m, { walk: 1, ...o, ...(o.m || {}) }), light('yusha', y, { walk: 1, ...o, ...(o.y || {}) })];                // Musa leads, Yusha' follows with the basket
  const withB = (c, t, o = {}) => [...c, carried(P, c[1], { t, ...o })];

  // the ways they walk (world metres): up the spit at dawn; down the far beach; back along the same prints
  const spit = walkway([[-3.2, -18], [-1.8, -6], [-0.6, 6]]), far = walkway([[13.2, 1.0], [15.2, -5.6], [18.2, -12.6], [23.4, -23.6], [30, -36]]), home = walkway([[23.9, -20.2], [19.6, -10.5], [14.9, -0.5], [10.6, 7.6], [7.6, 13.2]]);
  const HOURS = { cam: (t) => { const e = K.prog(t, T.dusk, T.hurry); return { x: L(-0.22, 0.24, e), z: L(0, 0.75, io(e)), y: L(-0.12, 0.10, e) }; }, cast: (t, fl) => { const e = K.prog(t, T.dusk - 0.4, T.hurry + 0.3);
    return withB(pair([L(17.8, 17.3, e), L(-0.75, 2.75, e)], [L(17.9, 17.5, e), L(-2.45, 1.05, e)], { h: 2.05, m: { say: say60(t) } }), t, { filter: fl, w: 0.72, side: 0.78, lift: 0.4 }); },
    under: (dark, lit, sun) => (c, api, t) => { const e = K.prog(t, T.dusk - 0.4, T.hurry + 0.3), S = (a, r) => { const p = api.set.spot('du2', a, r); return [p[0], p[1]]; };
      const wm = walkway([S(17.8, -4.6), S(17.8, -0.75), S(17.3, 2.75)]), wy = walkway([S(18.0, -5.4), S(17.9, -2.45), S(17.5, 1.05)]); prints(c, K, api, wm, 0, 3.85 + 3.5 * e, { seed: 5, dark, lit, sun, a: 1.4 }); prints(c, K, api, wy, 0, 2.95 + 3.4 * e, { seed: 9, dark, lit, sun, a: 1.4 }); } };
  const LAPSE = { cam: (u, t) => { const e = io(K.prog(t, T.lapse, T.stop)); return { y: L(-0.35, 0.25, e), z: L(0.2, 1.0, e), pitch: L(-0.6, -0.2, e) }; }, d: (t) => 8.2 + 2.0 * (t - T.lapse), cast: (t, fl) => { const d = LAPSE.d(t);
    return withB([light('musa', [0, 0], { at: off(far, d + 0.7, 0.62), walk: 1, h: 1.85, say: say62(t) }), light('yusha', [0, 0], { at: off(far, d - 0.5, -0.78), walk: 1, h: 1.85 })], t, { filter: fl, side: -0.70, w: 0.66 }); },
    under: (o) => (c, api, t) => { const d = LAPSE.d(t); prints(c, K, api, lane(far, 0.62), 0.5, d + 0.6, { seed: 5, a: 1.1, ...o }); prints(c, K, api, lane(far, -0.78), 0.5, d - 0.6, { seed: 9, a: 1.1, ...o }); } };

  // the close shot of the basket: the fish stirs from tJ - stir on, leaps at tJ (frames of leap3d.py), the sea takes it
  const close = (tJ, o = {}) => ({ set: 'coast_p1', id: 'c1', layers: ['back', 'basket'], grade: o.grade,
    under: (c, api, t) => { const s = t - tJ; if (s > 0 && s < fly) { const f = P.leap.frames[Math.min(P.leap.n - 1, P.leap.stir + Math.round(s * P.leap.fps))], z = api.set.groundZ('c1', f.p[0], f.p[1]), h = f.p[2] - z, q = api.project([f.p[0] + 0.55 * h, f.p[1] + 0.2 * h, Math.max(0, z)]);
      c.fillStyle = `rgba(40,26,14,${0.30 * Math.max(0, 1 - h / 1.6)})`; c.filter = 'blur(5px)'; c.beginPath(); c.ellipse(q.x, q.y, 0.20 * q.k, 0.07 * q.k, 0, 0, 7); c.fill(); } },       // its shadow slides over the sand
    over: (c, api, t) => { const s = t - tJ; if (s < fly) fishFrame(c, api, P, (s + stir) * P.leap.fps, [o.filter || '', 'saturate(1.12) contrast(1.06) brightness(1.05)'].join(' ').trim()); splash(c, K, api, s - fly + 0.05, land, { col: o.col }); if (s > -0.05 && s < 0.7) splash(c, K, api, s + 0.02, [-2.4, 22.8, 0], { a: 0, col: o.col }); } });
  const H1 = (cam, prog, o = {}) => ({ set: 'coast_p1', id: 'h1', grade: o.grade, cam, under: (c, api, t, u) => openWay(c, K, api, t, 'h1w', prog(t), { cam: cam(u, t), grade: o.grade, foam: o.foam }) });
  const atRock = (o = {}) => [light('musa', [0, 0], { at: [0.35, 22.4], h: 1.75, ...o }), light('yusha', [0, 0], { at: [-1.15, 22.7], h: 1.75, ...o })];

  const shots = [
    // ---- the cover: first light over the two seas
    { a: 0, b: T.coast, set: 'coast_dawn', id: 'd1', grade: DAWN, gulls: 4, cam: (u) => ({ x: 0.5 * u, z: 2.6 * u, y: -0.35 * u, pitch: -0.3 * u }), under: (c, api, t, u) => { prints(c, K, api, lane(spit, 0.55), 2, 13.2 + 4.2 * u, { seed: 5, sun: [-0.99, 0.13], a: 1.6, len: 0.36, wid: 0.16 }); prints(c, K, api, lane(spit, -1.05), 2, 11.8 + 4.2 * u, { seed: 9, sun: [-0.99, 0.13], a: 1.6, len: 0.36, wid: 0.16 }); },
      cast: (t, u) => withB([light('musa', [0, 0], { at: off(spit, 13.4 + 4.2 * u, 0.55), h: 2.45, walk: 1 }), light('yusha', [0, 0], { at: off(spit, 12.0 + 4.2 * u, -1.05), h: 2.45, walk: 1 })], t, { filter: DUSK, side: -0.95, w: 0.85, lift: 0.5 }) },
    // ---- 18:60
    { a: T.coast, b: T.dunes, x: 0.7, set: 'coast_morn', id: 'm1', gulls: 5, cam: (u) => { const e = L(u, io(u), 0.5); return { yaw: L(-7.5, 7.5, e), x: L(-0.28, 0.28, e), z: L(0, 0.5, e) }; },
      cast: (t, u) => { const s = L(-1.55, 1.85, u), turn = K.env(t, w(q1, 1), w(q1, 4), 0.4, 0.5); return withB(pair([6.9, s + 0.98], [7.15, s - 0.98], { m: { say: say60(t), tilt: 0.05 - 0.13 * turn } }), t, { side: 0.64 }); },
      under: (c, api, t, u) => sidePrints(c, api, t, 'm1', 6.9, 7.15, L(-1.55, 1.85, u) + 0.98, L(-1.55, 1.85, u) - 0.98, [-0.53, -0.85]) },
    { a: T.dunes, b: T.dusk, set: 'dunes', id: 'du1', cam: (u) => { const e = io(u); return { x: L(-0.25, 0.30, e), z: L(1.3, 0, e), y: L(-0.55, 0.10, e), pitch: L(-0.6, 0.2, e) }; },
      under: (c, api, t, u) => { cloudShadows(c, K, api, t, { at: [2, 42] }); const S = (a, r) => { const p = api.set.spot('du1', a, r); return [p[0], p[1]]; }, e = L(0.04, 0.80, u); prints(c, K, api, walkway([S(14.9, -6.4), S(14.1, -4.2), S(11.9, 0.7)]), 0, 1.6 + 5.4 * e, { seed: 5, a: 1.3 }); prints(c, K, api, walkway([S(15.1, -7.8), S(14.5, -5.2), S(12.4, -0.6)]), 0, 1.3 + 5.4 * e, { seed: 9, a: 1.3 }); },
      over: (c, api, t) => plume(c, K, api, t, [[-3.6, 13.8], [-1.6, 13.0], [0.4, 11.9], [1.8, 11.0]].map(([r, a]) => { const p = api.set.spot('du1', a, r); return [p[0], p[1], p[2] + 0.02]; }), { dir: 1, a: 0.30, len: 130 }),
      cast: (t, u) => { const e = L(0.04, 0.80, u); return withB(pair([L(14.1, 11.9, e), L(-4.2, 0.7, e)], [L(14.5, 12.4, e), L(-5.7, -0.9, e)], { m: { say: say60(t), tilt: 0.05 } }), t, { side: 0.66 }); } },
    { a: T.dusk, b: T.night, x: 0.35, set: 'dunes_eve', id: 'du2', grade: EVE, cam: (u, t) => HOURS.cam(t), under: HOURS.under('70,34,22', '255,214,176', [-0.99, -0.10]), cast: (t) => HOURS.cast(t, DUSK) },
    { a: T.night, b: T.dawn, x: 0.85, set: 'dunes_night', id: 'du2', grade: NIGHT, cam: (u, t) => HOURS.cam(t), under: HOURS.under('12,16,30', '150,170,210', [0.8, -0.6]), cast: (t) => HOURS.cast(t, DARK) },
    { a: T.dawn, b: T.hurry, x: 0.85, set: 'dunes_dawn', id: 'du2', grade: DAWN, cam: (u, t) => HOURS.cam(t), under: HOURS.under('74,44,34', '255,226,200', [0.99, 0.13]), cast: (t) => HOURS.cast(t, '') },
    // ---- 18:61
    { a: T.hurry, b: T.reveal, set: 'coast_morn', id: 'm2', cam: (u, t) => ({ x: L(0.2, -0.15, u), z: L(1.2, 0.2, u), y: L(-0.35, -0.2, u) + 0.02 * Math.sin(t * 10.4), pitch: 0.6 }),
      cast: (t, u) => { const a = L(13.6, 5.9, L(u, K.ease.outCubic(u), 0.25)); return withB(pair([a, L(0.35, 0.72, u)], [a + 1.5, L(-0.9, -0.95, u)], { tilt: 0.02 }), t, { side: -0.66 }); },
      under: (c, api, t, u) => { const a = L(13.6, 5.9, L(u, K.ease.outCubic(u), 0.25)), f = api.cam.f; for (const [x, r, s] of [[a, L(0.35, 0.72, u), 0], [a + 1.5, L(-0.9, -0.95, u), 4]]) kick(c, K, api, t, api.spot(x + 0.2, r), [f[0], f[1]], { off: (Math.PI * 2 - s) / 5.2, n: 18, a: 0.75 }); drift(c, K, api, t, { at: [-16, -4], wind: [-0.5, -1], a: 0.22, n: 50 }); } },
    { a: T.reveal, b: T.rest, x: 0.35, set: 'coast_p1', id: 'j1', gulls: 6, cam: (u) => { const e = K.ease.inOutCubic(K.clamp(u * 1.08)); return { y: L(-4.1, 0, e), pitch: L(12.0, 0, e), z: L(0.6, 1.6, e) }; },
      cast: (t, u) => withB(pair([L(15.5, 21, u), L(-0.5, 0.3, u)], [L(14.4, 19.8, u), L(-2.1, -1.3, u)], { h: 1.95 }), t, { side: -0.75, w: 0.7 }) },
    { a: T.rest, b: T.basket, x: 0.45, set: 'coast_p1', id: 'k1', gulls: 4, cam: (u) => { const e = io(u); return { x: L(0.22, -0.22, e), z: L(0, 1.5, e), y: L(0.06, -0.14, e), yaw: L(0, -1.8, e) }; },
      focus: (u, t) => ({ dist: L(15.2, 14.4, io(K.prog(t, c61[3] - 0.2, c61[3] + 0.8))), k: 2.0 }),
      move: (t) => { const e = 1 - K.ease.inOutSine(K.prog(t, T.rest + 0.5, T.rest + 1.35)); return { basket: { x: 0.95 * e, y: 0.05 * e, z: 0.42 * e } }; },
      cast: (t) => { const go = K.ease.outCubic(K.prog(t, T.rest - 0.4, T.rest + 1.1)), sit = K.sstep(T.rest + 1.0, T.rest + 1.9, t), sy = K.sstep(T.rest + 1.35, T.rest + 2.3, t), wk = 1 - K.sstep(0.6, 1, go);
        return [light('musa', [0, 0], { at: [L(-0.9, 0.35, go), L(19.6, 22.4, go)], h: L(1.95, 1.72, sit), walk: wk, dip: 16 * sit }), light('yusha', [0, 0], { at: [L(-2.0, -1.15, go), L(20.4, 22.7, go)], h: L(1.95, 1.72, sy), walk: wk, dip: 16 * sy })]; } },
    { a: T.basket, b: T.leap, x: 0.45, ...close(T.jump), cam: (u) => { const e = io(u); return { x: L(-0.24, 0.06, e), z: L(-0.05, 0.40, e), y: L(0.10, -0.04, e), pitch: -1.0 }; }, focus: (u) => ({ dist: L(3.6, 2.35, io(K.clamp(u / 0.4))), k: 2.6 }) },
    { a: T.leap, b: T.way, ...close(T.jump), cam: (u, t) => { const j = K.sstep(T.jump - 0.1, T.jump + fly, t); return { x: L(0.12, -0.05, j), z: L(0.52, 0.30, j), y: L(-0.06, 0.06, j), yaw: L(0, -2.6, j), pitch: L(-0.6, 0.4, j), zoom: L(1.12, 1.0, j) }; }, focus: (u, t) => ({ dist: L(2.3, 4.6, K.sstep(T.jump, T.jump + fly, t)), k: 2.4 }) },
    { a: T.way, b: T.pass, x: 0.35, gulls: 0, ...H1((u) => { const e = io(u); return { x: L(-0.2, 0.2, e), z: L(1.7, 0, e), y: L(-0.6, 0.1, e), pitch: L(-1.2, 0.2, e) }; }, (t) => 0.10 + 0.95 * K.ease.inOutSine(K.prog(t, T.way - 0.2, T.way + 2.6))), cast: () => atRock({ dip: 10 }) },
    // ---- 18:62
    { a: T.pass, b: T.lapse, x: 0.5, set: 'coast_eve', id: 'g1', grade: EVE, gulls: 3, cam: (u) => ({ x: L(-0.2, 0.2, u), z: L(1.0, 0.2, io(u)), y: L(-0.1, 0.05, u), yaw: L(-1.0, 1.0, u) }),
      cast: (t, u) => withB(pair([L(11.2, 7.4, u), L(-0.95, 0.85, u)], [L(12.6, 8.6, u), L(-2.0, -0.62, u)]), t, { side: -0.66, filter: DUSK }) },
    { a: T.lapse, b: T.lapse + 0.95, x: 0.5, set: 'coast_eve', id: 'e1', grade: EVE, cam: LAPSE.cam, under: LAPSE.under({ sun: [0.93, -0.37] }), cast: (t) => LAPSE.cast(t, DUSK) },
    { a: T.lapse + 0.95, b: T.lapse + 1.95, x: 0.75, set: 'coast_night', id: 'e1', grade: NIGHT, cam: LAPSE.cam, under: LAPSE.under({ dark: '12,16,30', lit: '150,170,210', sun: [0.83, -0.55] }), cast: (t) => LAPSE.cast(t, DARK) },
    { a: T.lapse + 1.95, b: T.stop, x: 0.75, set: 'coast_morn', id: 'e1', cam: LAPSE.cam, under: LAPSE.under({ sun: [-0.53, -0.85] }), cast: (t) => LAPSE.cast(t, '') },
    { a: T.stop, b: T.empty, x: 0.35, set: 'coast_morn', id: 'm3', gulls: 4, cam: (u) => { const e = io(u); return { x: L(-0.2, 0.16, e), z: L(0, 0.9, e), y: L(0.05, -0.12, e), yaw: L(-2.2, 0, e) }; }, cast: (t) => stopCast(t) },
    { a: T.empty, b: T.talk, x: 0.45, set: 'coast_morn', id: 'c2', cam: (u) => { const e = K.ease.inOutSine(K.clamp(u * 1.15)); return { y: L(-0.95, 0, e), z: L(-0.25, 0.12, e), pitch: L(12.5, 0, e), x: L(0.10, -0.06, e) }; }, focus: { dist: 2.9, k: 1.6 } },
    // ---- 18:63: Yusha' tells it; the memory
    { a: T.talk, b: T.mem, x: 0.4, set: 'coast_morn', id: 'm3', gulls: 4, cam: (u) => ({ x: L(0.2, 0.05, u), z: L(1.1, 1.35, u), y: -0.12, yaw: -1.2 }), focus: (u) => ({ dist: L(6.5, 5.9, u), k: 2.4 }), cast: (t) => talkCast(t) },
    { a: T.mem, b: T.mfish, x: 0.9, set: 'coast_p1', id: 'k1', grade: SEP, cam: (u) => { const e = io(u); return { x: L(-0.22, 0.24, e), z: L(1.5, 0.5, e), yaw: L(-1.4, 0, e) }; }, cast: () => [light('musa', [0, 0], { at: [0.35, 22.4], h: 1.72, dip: 16 }), light('yusha', [0, 0], { at: [-1.15, 22.7], h: 1.72, dip: 16 })] },
    { a: T.mfish, b: T.mgo, x: 0.6, ...close(T.mjump, { grade: SEP, filter: SF, col: '248,240,220' }), cam: (u) => { const e = io(u); return { x: L(0.22, -0.10, e), z: L(0.35, 0.0, e), y: L(-0.05, 0.08, e), pitch: -1.0 }; }, focus: { dist: 2.4, k: 2.4 } },
    { a: T.mgo, b: T.mleap, x: 0.6, set: 'coast_eve', id: 'g1', grade: SEP, cam: (u) => ({ x: L(-0.25, 0.2, u), z: L(1.2, 0.3, io(u)), yaw: L(-1.2, 1.2, u) }), focus: (u) => ({ dist: L(10.5, 3.2, io(K.clamp((u - 0.12) / 0.75))), k: L(1.2, 5.0, io(u)) }),
      cast: (t, u) => withB(pair([L(14.5, 9.0, u), L(-1.6, 0.6, u)], [L(15.9, 10.2, u), L(-2.7, -0.85, u)]), t, { side: -0.66, full: 0, filter: SF }) },
    { a: T.mleap, b: T.mway, x: 0.5, ...close(T.mjump, { grade: SEP, filter: SF, col: '248,240,220' }), cam: (u, t) => { const j = K.sstep(T.mjump - 0.1, T.mjump + fly, t); return { x: L(-0.18, 0.04, j), z: L(0.30, 0.12, j), y: 0.02, yaw: L(0.4, -2.4, j), pitch: L(-0.8, 0.2, j), zoom: L(1.06, 1.0, j) }; }, focus: (u, t) => ({ dist: L(2.35, 4.6, K.sstep(T.mjump, T.mjump + fly, t)), k: 2.4 }) },
    { a: T.mway, b: T.back, x: 0.45, ...H1((u) => { const e = io(u); return { x: L(0.25, -0.2, e), z: L(0.2, 1.8, e), y: L(0.1, -0.45, e), pitch: L(0.2, -1.0, e) }; }, () => 1, { grade: SEP, foam: '250,242,222' }), cast: () => atRock({ dip: 10 }) },
    { a: T.back, b: T.turn, x: 0.9, set: 'coast_morn', id: 'm3', gulls: 4, cam: (u) => { const e = io(u); return { x: L(0.05, 0.2, e), z: L(1.3, 0.5, e), y: L(-0.12, 0, e), yaw: L(-1.0, 1.0, e) }; }, cast: (t) => talkCast(t) },
    // ---- 18:64
    { a: T.turn, b: T.ret, x: 0.4, set: 'coast_morn', id: 't1', gulls: 5, cam: (u) => { const e = io(u); return { x: L(0.2, -0.1, e), z: L(0, 1.4, e), y: L(-0.35, 0.15, e), pitch: L(-1.0, 0, e) }; },
      under: (c, api) => { prints(c, K, api, lane(home, 0.55), -4.5, 40, { seed: 5, sun: [-0.53, -0.85], a: 1.3 }); prints(c, K, api, lane(home, -0.85), -4.5, 40, { seed: 9, sun: [-0.53, -0.85], a: 1.3 }); },
      cast: (t) => { const g = K.prog(t, w(q3, 4) + 0.15, T.ret + 0.4), d = 0.6 + 1.5 * g * g, k = K.sstep(w(q3, 1), w(q3, 1) + 0.5, t), wk = K.sstep(0.1, 0.4, g); return withB([light('musa', [0, 0], { at: off(home, d + 0.5, 0.55), h: 1.85, say: say64(t), tilt: -0.10 * k * (1 - wk), walk: wk }), light('yusha', [0, 0], { at: off(home, d, -0.85), h: 1.85, tilt: -0.05 * K.sstep(w(q3, 1) + 0.35, w(q3, 1) + 0.9, t), walk: wk })], t, { full: 0, side: -0.68, lift: 0.34 }); } },
    { a: T.ret, b: T.trace, set: 'coast_morn', id: 'm3', gulls: 4, cam: (u) => { const e = L(u, io(u), 0.5); return { yaw: L(6.4, -6.4, e), x: L(0.26, -0.26, e), z: L(0.5, 0.2, e), pitch: -1.2 }; },
      under: (c, api) => { for (const [a, s] of [[6.6, 5], [7.05, 9]]) { const S = (r) => { const p = api.set.spot('m3', a, r); return [p[0], p[1]]; }; prints(c, K, api, walkway([S(-8), S(8)]), 0, 16, { seed: s, sun: [-0.53, -0.85], a: 1.25 }); } },
      cast: (t, u) => { const s = L(1.75, -1.55, u); return withB(pair([6.6, s - 0.95], [7.05, s + 0.95], { m: { tilt: -0.07 }, y: { tilt: -0.05 } }), t, { full: 0, side: 0.66 }); } },
    { a: T.trace, b: T.end, x: 0.45, set: 'coast_morn', id: 'f1', gulls: 4, cam: (u) => { const e = io(u); return { x: L(-0.2, 0.2, e), z: L(0, 1.5, e), y: L(-0.30, 0.25, e), pitch: L(0.4, -1.4, e) }; }, focus: (u) => ({ dist: L(3.6, 8.0, io(K.clamp((u - 0.1) / 0.6))), k: 2.6 }),
      under: (c, api) => { for (const [r, s] of [[-0.62, 5], [0.62, 9]]) { const S = (a) => { const p = api.set.spot('f1', a, r + (a - 6) * 0.02); return [p[0], p[1]]; }; prints(c, K, api, walkway([S(1.0), S(24)]), 0, 23, { seed: s, sun: [-0.53, -0.85], a: 1.3 }); } },
      cast: (t, u) => { const a = L(4.9, 9.6, u); return withB(pair([a + 0.5, -0.62], [a - 0.2, 0.62], { m: { tilt: 0.03 } }), t, { full: 0, side: 0.66 }); } },
    { a: T.end, b: dur + 1, x: 0.5, set: 'coast', id: 's1', gulls: 5, cam: (u, t) => { const e = io(K.prog(t, T.end, dur)); return { x: 0.6 * e, z: 2.2 * e, y: -0.3 * e }; }, cast: (t) => { const e = K.prog(t, T.end, dur); return withB([light('musa', [L(21, 25.5, e), L(-0.4, 0.3, e)], { h: 2.5, walk: 1 }), light('yusha', [L(19.4, 23.9, e), L(-2.2, -1.4, e)], { h: 2.5, walk: 1 })], t, { full: 0, side: -0.95, w: 0.85, lift: 0.5 }); } },
  ];
  // on the far beach (m3): they slow down, Yusha' sets the basket down, they settle, tired; later the talk by the empty basket
  function stopCast(t) {
    const go = K.ease.outCubic(K.prog(t, T.stop - 0.4, T.stop + 1.3)), wk = 1 - K.sstep(0.65, 1, go), set = K.sstep(T.stop + 1.2, T.stop + 1.9, t), sm = K.sstep(T.stop + 1.9, T.stop + 2.9, t), sy = K.sstep(T.stop + 2.2, T.stop + 3.2, t);
    const y = light('yusha', [7.1, L(-3.0, -1.30, go)], { walk: wk, h: L(1.75, 1.58, sy), dip: 15 * sy }), m = light('musa', [6.95, L(-0.4, 1.34, go)], { walk: wk, say: say62(t), h: L(1.75, 1.58, sm), dip: 15 * sm, tilt: 0.05 * sm });
    return [m, y, carried(P, { ...y, walk: wk * (1 - set) }, { t, full: 0, side: L(0.66, 1.32, set), lift: 0.34 * (1 - set), ahead: L(-0.12, -0.25, set) })];
  }
  function talkCast(t) {
    const rise = K.sstep(T.back + 0.9, T.back + 1.6, t), fl = K.env(t, T.back + 0.8, T.back + 2.2, 0.35, 0.9), y = light('yusha', [7.1, -1.30], { h: 1.62, dip: 10, say: sayY(t), tilt: 0.09 });
    return [light('musa', [6.95, 1.34], { h: L(1.58, 1.80, rise), dip: 15 * (1 - rise), tilt: L(-0.05, -0.02, rise), say: 0.55 * fl, lift: 0.10 * fl }), y, carried(P, { ...y, walk: 0 }, { t, full: 0, side: 1.32, lift: 0, ahead: -0.25 })];
  }
  function sidePrints(c, api, t, id, am, ay, sm, sy, sun) {
    for (const [a, s, sd] of [[am, sm, 5], [ay, sy, 9]]) { const S = (r) => { const p = api.set.spot(id, a, r); return [p[0], p[1]]; }, way = walkway([S(-9), S(s)]); prints(c, K, api, way, 0, way.len - 0.12, { seed: sd, sun, a: 1.1 }); }
  }
  CUTS = [{ t: T.dunes, kind: 'whip', dir: 1 }, { t: T.hurry, kind: 'whip', dir: 1 }, { t: T.mem + 0.42, kind: 'ripple', d: 0.62 }, { t: T.back + 0.42, kind: 'ripple', d: 0.62 }, { t: T.ret, kind: 'whip', dir: -1 }];
  F = await film(K, D, { sets: { coast: ['s1'], coast_dawn: ['d1'], coast_morn: ['m1', 'm2', 'm3', 'c2', 't1', 'f1', 'e1'], coast_p1: ['j1', 'k1', 'c1', 'h1', 'h1w'], coast_eve: ['g1', 'e1'], coast_night: ['e1'], dunes: ['du1'], dunes_eve: ['du2'], dunes_night: ['du2'], dunes_dawn: ['du2'] }, shots });
}

export default {
  style: 'story', setup, draw: (c, t) => drawWithCuts(c, K, F, t, CUTS), empty: (t) => F.empty(t),
  hookRegion: { top: 250, bottom: 690 }, hookBias: 0.12,
  endRegion: { top: 220, bottom: 1180 }, endBias: 0.2,
  scrim: 0.27, vignette: 0.30, grain: 0.02,
};
