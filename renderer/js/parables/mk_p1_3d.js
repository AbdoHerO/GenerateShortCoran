// Musa and al-Khidr, Part 1 «رحلة ملتقى البحرين» (18:60-64) as a 3D film: the same shore as Part 2 (pipeline/plates3d/coast.py)
// at first light (coast_dawn), on the first beach in the morning (coast_morn), late in the morning at the junction (coast_p1:
// the basket and the fish, the channel), at sunset (coast_eve: also graded as night and as early morning); dunes*.py: the desert.
// LOOK: dawn #e9b39a over #8a83b4, sand #d9a98a -> morning sand #d8b283, first sea #21527f, second sea #3fa7a5 -> sunset #e9a98c
//   -> night #1d2c4a, sand #5b6880 -> morning; the memory in sepia #cdb58a. Light warm and low from the left, straw #b98a4a.
// PICTURE RULES as in mk_p1.js: Musa is only the blue labelled light, Yusha' bin Nun only the green one; nobody else, no boat.
// Nothing for Allah, nothing of the unseen: the narrator's mention of Satan is not drawn (the lens only loses its focus on
// the two walking on: the forgetting). The fish is an ordinary fish; its way is open water with no glow. The hours of the
// long way (day, dusk, night, dawn) are plain changes of light; no sun disk. The light figures keep their colours in the memory.
// Every time comes from render_data; the narrator's clauses are fractions of the piece measured on the voice (mk_p1.js).
//
// SHOTS   cover   the junction at first light, the two come up the spit, prints behind them; the camera goes forward
//   18:60  coast  «وإذ قال موسى لفتاه»  beside them along the first beach  |  climb «أبرح حتى أبلغ ... أو أمضي حقبا» whip:
//          one long climb in the dunes while the light goes through day, dusk, night and dawn (one lens, the same steps)
//   18:61  hurry  whip: low and fast beside them, sand thrown up  |  reveal «وصلا ملتقى البحرين» the camera rises from the
//          sand to the two seas  |  rest «جلسا عند صخرة» they settle, the basket is set down, focus goes to it  |  basket
//          «ونسيا حوتهما ... في مكتل» close  |  leap «فإذا الحوت يصبح حيا وينحدر في البحر»  |  way «طريقا مفتوحا» from above
//   18:62  pass «جاوزا» sunset, they leave the rock behind | lapse «قال لفتاه» the far beach at sunset and by night |
//          stop «غداءنا» early morning: they stop, tired | empty «من سفرنا هذا نصبا» the camera rises over the basket: empty
//   18:63  talk, then the memory (ripple, sepia): rest, basket, walking on (the lens loses its focus), leap, way; ripple back
//   18:64  turn «ذلك ما كنا نبغ» their prints run back to the far rock | return «فارتدا» whip to the left, stepping in their
//          own prints | trace «آثارهما قصصا» following the prints to the rock | end: the junction in the day
import { film, light, talk, onWords } from '../story3d.js';
import { carried, cloudShadows, drawWithCuts, drift, fishFrame, kick, loadProps, lowSun, openWay, plume, prints, seaLine, splash, stars, walkway } from '../shore_fx.js';

let F, K, CUTS;
const off = (w, d, s) => { const { p, a } = w.at(d); return [p[0] + Math.sin(a) * s, p[1] - Math.cos(a) * s]; };      // `s` metres to the right of a way
const lane = (w, s) => ({ len: w.len, at: (d) => ({ p: off(w, d, s), a: w.at(d).a }) });
async function setup(K_, D) {
  K = K_;
  const P = await loadProps(), tl = D.story.timeline, [n1, n2] = D.narration, Q = (v) => D.quran.find((x) => x.verse === v), q1 = Q('18:60'), q2 = Q('18:62'), q3 = Q('18:64'), L = K.lerp, io = K.ease.inOutSine, dur = D.duration;
  const w = (q, i) => q.words[i].s, nf = (n, f) => L(n.start, n.end, f), c61 = [0, 0.083, 0.194, 0.29, 0.541, 0.651, 0.772, 0.866].map((f) => nf(n1, f)), c63 = [0, 0.0875, 0.27, 0.42, 0.585, 0.7216, 0.796, 0.8996].map((f) => nf(n2, f));
  const T = { coast: K.card('hook').end + 0.15, dunes: w(q1, 5) - 0.12, dusk: w(q1, 8) - 0.10, night: w(q1, 10) - 0.45, dawn: w(q1, 12) - 0.10, hurry: tl[1].start - 0.10, reveal: c61[1] - 0.15, rest: c61[2] - 0.15,
    basket: L(c61[3], c61[4], 0.30), leap: c61[5] - 0.15, jump: c61[6] - 0.10, way: c61[7] - 0.25, pass: tl[2].start + 0.05, lapse: w(q2, 1) + 0.52, dark: w(q2, 1) + 1.35, morn: w(q2, 5) - 0.62, stop: w(q2, 5) - 0.10, empty: w(q2, 8) - 0.12, talk: tl[3].start - 0.05,
    mem: c63[1] + 0.25, mfish: c63[2] - 0.05, mgo: c63[3] - 0.05, mleap: c63[4] - 0.10, mjump: c63[5] - 0.10, mway: c63[6] - 0.10, back: c63[7] - 0.10, turn: tl[4].start - 0.05, ret: w(q3, 5) - 0.20, trace: w(q3, 7) - 0.15, end: K.card('outro').start - 0.08 };
  const stir = P.leap.stir / P.leap.fps, fly = (P.leap.n - P.leap.stir) / P.leap.fps, land = P.leap.land;
  const say60 = (t) => onWords(q1.words, t, 4), say62 = (t) => onWords(q2.words, t, 4), say64 = (t) => onWords(q3.words, t, 1, 4), sayY = (t) => talk(K, t, c63[1] - 0.6, c63[7] - 0.2);
  // the look of each hour (the lights keep their own colours)
  const DAWN = { sat: 1.22, con: 0.42, expo: 1.06 }, EVE = { sat: 1.20, con: 0.80, expo: 0.97, tint: [1.03, 1, 0.98] }, NIGHT = { sat: 0.55, con: 0.34, expo: 0.60, tint: [0.62, 0.86, 1.40] };
  const MORN = { sat: 1.02, con: 0.62, expo: 1.10, tint: [0.91, 1.0, 1.14] }, FIRST = { sat: 0.86, con: 0.30, expo: 1.0, tint: [1.10, 0.98, 0.98] }, SEP = { sat: 0.45, con: 0.42, expo: 1.08, tint: [1.04, 1.0, 0.92] };
  const SEA = { col: '58,70,120', a: 0.42 };
  const DARK = 'brightness(0.55) saturate(0.6) hue-rotate(10deg)', DUSK = 'brightness(0.86) saturate(1.1)', SF = 'sepia(0.75) saturate(0.75) brightness(1.04)', NP = { dark: '10,14,28', lit: '120,140,185' };
  const aged = (c) => { c.save(); c.filter = 'none'; c.globalCompositeOperation = 'color'; c.fillStyle = 'rgba(172,142,100,0.80)'; c.fillRect(0, 0, 1080, 1920); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(255,243,218,0.75)'; c.fillRect(0, 0, 1080, 1920); c.restore(); };   // the memory: brown and warm; the lights, drawn after it, keep their colours
  const pair = (m, y, o = {}) => [light('musa', m, { walk: 1, ...o, ...(o.m || {}) }), light('yusha', y, { walk: 1, ...o, ...(o.y || {}) })];                // Musa leads, Yusha' follows with the basket
  const withB = (c, t, o = {}) => [...c, carried(P, c[1], { t, ...o })];

  // the ways they walk (world metres): up the spit at dawn; down the far beach; back along the same prints
  const spit = walkway([[-3.2, -18], [-1.8, -6], [-0.6, 6]]), far = walkway([[13.2, 1.0], [15.2, -5.6], [18.2, -12.6], [23.4, -23.6], [30, -36]]), home = walkway([[10.5, -2.6], [8.2, 6.0], [6.0, 12.0], [4.4, 15.4]]);
  // one climb in the dunes, one clock through all its hours
  const HOURS = { e: (t) => K.prog(t, T.dunes - 0.2, T.hurry + 0.3), cam: (t) => { const e = io(HOURS.e(t)); return { x: L(-0.30, 0.30, e), z: L(1.3, 0.1, e), y: L(-0.30, 0.16, e), yaw: L(-2.2, 1.6, e), pitch: L(-0.9, 0.2, e) }; },
    m: (e) => [L(18.4, 17.2, e), L(-2.9, 3.3, e)], y: (e) => [L(18.8, 17.5, e), L(-4.6, 1.55, e)],
    cast: (t, fl) => { const e = HOURS.e(t); return withB(pair(HOURS.m(e), HOURS.y(e), { h: 2.05, m: { say: say60(t), tilt: 0.05 } }), t, { filter: fl, w: 0.72, side: 0.78, lift: 0.4 }); },
    under: (o = {}) => (c, api, t) => { const e = HOURS.e(t), S = ([a, r]) => { const p = api.set.spot('du2', a, r); return [p[0], p[1]]; }; if (o.low) lowSun(c, o.low); if (o.stars) stars(c, K, t, o.stars, { y1: 520 }); if (o.clouds) cloudShadows(c, K, api, t, { at: [0, 34], a: 0.22 });
      for (const [f, sd] of [[HOURS.m, 5], [HOURS.y, 9]]) { const way = walkway([S([f(0)[0] + 0.5, f(0)[1] - 2.6]), S(f(0)), S(f(0.5)), S(f(e > 0.5 ? e : 0.5001))]); prints(c, K, api, way, 0, 2.6 + (way.len - 2.6) * (e > 0.5 ? 1 : e / 0.5) - 0.2, { seed: sd, a: 1.4, ...o }); } } };
  const LAPSE = { cam: (u, t) => { const e = io(K.prog(t, T.lapse, T.morn + 0.8)); return { y: L(-0.35, 0.25, e), z: L(0.2, 1.0, e), pitch: L(-0.6, -0.2, e) }; }, d: (t) => 15.6 + 2.0 * (t - T.lapse), cast: (t, fl) => { const d = LAPSE.d(t);
    return withB([light('musa', [0, 0], { at: off(far, d + 0.7, 0.62), walk: 1, h: 1.85, say: say62(t) }), light('yusha', [0, 0], { at: off(far, d - 0.5, -0.78), walk: 1, h: 1.85 })], t, { filter: fl, side: -0.70, w: 0.66 }); },
    under: (o = {}) => (c, api, t) => { const d = LAPSE.d(t); if (o.low) lowSun(c, o.low); if (o.stars) stars(c, K, t, o.stars, { y1: 480 }); prints(c, K, api, lane(far, 0.62), 0.5, d + 0.6, { seed: 5, a: 1.1, sun: [0.93, -0.37], ...o }); prints(c, K, api, lane(far, -0.78), 0.5, d - 0.6, { seed: 9, a: 1.1, sun: [0.93, -0.37], ...o }); } };

  // the close shot of the basket: the fish stirs from tJ - stir on, leaps at tJ (frames of leap3d.py), the sea takes it
  const close = (tJ, o = {}) => ({ set: 'coast_p1', id: 'c1', layers: ['back', 'basket'], grade: o.grade,
    under: (c, api, t) => { const s = t - tJ; if (s > 0 && s < fly) { const f = P.leap.frames[Math.min(P.leap.n - 1, P.leap.stir + Math.round(s * P.leap.fps))], z = api.set.groundZ('c1', f.p[0], f.p[1]), h = f.p[2] - z, q = api.project([f.p[0] + 0.55 * h, f.p[1] + 0.2 * h, Math.max(0, z)]);
      c.fillStyle = `rgba(40,26,14,${0.30 * Math.max(0, 1 - h / 1.6)})`; c.filter = 'blur(5px)'; c.beginPath(); c.ellipse(q.x, q.y, 0.20 * q.k, 0.07 * q.k, 0, 0, 7); c.fill(); } if (o.old) aged(c); },       // its shadow slides over the sand
    over: (c, api, t) => { const s = t - tJ; if (s < fly) fishFrame(c, api, P, (s + stir) * P.leap.fps, [o.filter || '', 'saturate(1.12) contrast(1.06) brightness(1.05)'].join(' ').trim()); splash(c, K, api, s - fly + 0.05, land, { col: o.col }); } });
  const H1 = (cam, prog, o = {}) => ({ set: 'coast_p1', id: 'h1', grade: o.grade, cam, under: (c, api, t, u) => (openWay(c, K, api, t, 'h1w', prog(t), { cam: cam(u, t), grade: o.grade, foam: o.foam }), o.old && aged(c)) });
  const atRock = (o = {}) => [light('musa', [0, 0], { at: [0.35, 22.4], h: 1.75, ...o }), light('yusha', [0, 0], { at: [-1.15, 22.7], h: 1.75, ...o })];

  const shots = [
    // ---- the cover: first light over the two seas
    { a: 0, b: T.coast, set: 'coast_dawn', id: 'd1', grade: DAWN, gulls: 4, cam: (u) => ({ x: 0.5 * u, z: 2.6 * u, y: -0.35 * u, pitch: -0.3 * u }), under: (c, api, t, u) => { prints(c, K, api, lane(spit, 0.55), 2, 17.4 + 4.2 * u, { seed: 5, sun: [-0.99, 0.13], a: 1.6, len: 0.36, wid: 0.16 }); prints(c, K, api, lane(spit, -1.05), 2, 16.0 + 4.2 * u, { seed: 9, sun: [-0.99, 0.13], a: 1.6, len: 0.36, wid: 0.16 }); },
      cast: (t, u) => withB([light('musa', [0, 0], { at: off(spit, 17.6 + 4.2 * u, 0.55), h: 2.45, walk: 1 }), light('yusha', [0, 0], { at: off(spit, 16.2 + 4.2 * u, -1.05), h: 2.45, walk: 1 })], t, { filter: DUSK, side: -0.95, w: 0.85, lift: 0.5 }) },
    // ---- 18:60
    { a: T.coast, b: T.dunes, x: 0.7, set: 'coast_morn', id: 'm1', gulls: 5, cam: (u) => { const e = L(u, io(u), 0.5); return { yaw: L(-6.4, 6.6, e), x: L(-0.08, 0.12, e), z: L(0.12, 0.5, e) }; },
      cast: (t, u) => { const s = L(-1.32, 1.55, u), turn = K.env(t, w(q1, 1), w(q1, 4), 0.4, 0.5); return withB(pair([6.9, s + 0.98], [7.15, s - 0.98], { m: { say: say60(t), tilt: 0.05 - 0.13 * turn } }), t, { side: 0.64 }); },
      under: (c, api, t, u) => sidePrints(c, api, t, 'm1', 6.9, 7.15, L(-1.32, 1.55, u) + 0.98, L(-1.32, 1.55, u) - 0.98, [-0.53, -0.85]) },
    { a: T.dunes, b: T.dusk, set: 'dunes', id: 'du2', cam: (u, t) => HOURS.cam(t), under: HOURS.under({ clouds: 1 }), cast: (t) => HOURS.cast(t, '') },
    { a: T.dusk, b: T.night, x: 1.0, set: 'dunes_eve', id: 'du2', grade: EVE, cam: (u, t) => HOURS.cam(t), under: HOURS.under({ low: -1, dark: '70,34,22', lit: '255,214,176', sun: [-0.99, -0.10] }), cast: (t) => HOURS.cast(t, DUSK) },
    { a: T.night, b: T.dawn, x: 0.9, set: 'dunes_eve', id: 'du2', grade: NIGHT, cam: (u, t) => HOURS.cam(t), under: HOURS.under({ ...NP, stars: 1 }), cast: (t) => HOURS.cast(t, DARK) },
    { a: T.dawn, b: T.hurry, x: 0.9, set: 'dunes', id: 'du2', grade: FIRST, cam: (u, t) => HOURS.cam(t), under: HOURS.under(), cast: (t) => HOURS.cast(t, '') },
    // ---- 18:61
    { a: T.hurry, b: T.reveal, set: 'coast_morn', id: 'm1', cam: (u, t) => { const e = L(u, io(u), 0.3); return { yaw: L(-8.5, 8.5, e), x: L(-0.3, 0.3, e), z: 0.9, y: -0.55 + 0.02 * Math.sin(t * 10.4), pitch: 2.4 }; },
      cast: (t, u) => { const s = L(-1.35, 1.35, u); return withB(pair([6.3, s + 0.80], [6.7, s - 0.90], { tilt: 0.09 }), t, { side: 0.62 }); },
      under: (c, api, t, u) => { const s = L(-1.35, 1.35, u); sidePrints(c, api, t, 'm1', 6.3, 6.7, s + 0.80, s - 0.90, [-0.53, -0.85]); for (const [a, r, o] of [[6.3, s + 0.80, 0], [6.7, s - 0.90, 4]]) { const p = api.spot(a, r); kick(c, K, api, t, p, [-api.cam.r[0], -api.cam.r[1]], { off: (Math.PI * 2 - o) / 5.2, n: 20, a: 0.85, size: 0.19 }); } drift(c, K, api, t, { at: [-23, -15], wind: [0.1, -1], a: 0.24, n: 60, speed: 6 }); } },
    { a: T.reveal, b: T.rest, x: 0.35, set: 'coast_p2', id: 'w1', gulls: 6, cam: (u) => { const e = K.ease.inOutCubic(K.clamp(u * 1.08)); return { y: L(-1.05, 0.1, e), pitch: L(6.4, -0.6, e), z: L(-0.1, 0.8, e), x: L(-0.2, 0.15, e) }; },
      cast: (t, u) => withB(pair([L(17.0, 20.6, u), L(-0.7, 0.4, u)], [L(16.2, 19.4, u), L(-2.5, -1.45, u)], { h: 2.0 }), t, { side: -0.74, w: 0.7 }) },
    { a: T.rest, b: T.basket, x: 0.45, set: 'coast_p1', id: 'k1', gulls: 4, cam: (u) => { const e = io(u); return { x: L(0.22, -0.22, e), z: L(0, 1.5, e), y: L(0.06, -0.14, e), yaw: L(0, -1.8, e) }; },
      focus: (u, t) => ({ dist: L(15.2, 14.4, io(K.prog(t, c61[3] - 0.2, c61[3] + 0.8))), k: 2.0 }),
      move: (t) => { const e = 1 - K.ease.inOutSine(K.prog(t, T.rest + 0.5, T.rest + 1.35)); return { basket: { x: 0.95 * e, y: 0.05 * e, z: 0.42 * e } }; },
      cast: (t) => { const go = K.ease.outCubic(K.prog(t, T.rest - 0.4, T.rest + 1.1)), sit = K.sstep(T.rest + 1.0, T.rest + 1.9, t), sy = K.sstep(T.rest + 1.35, T.rest + 2.3, t), wk = 1 - K.sstep(0.6, 1, go);
        return [light('musa', [0, 0], { at: [L(-0.9, 0.35, go), L(19.6, 22.4, go)], h: L(1.95, 1.72, sit), walk: wk, dip: 16 * sit }), light('yusha', [0, 0], { at: [L(-2.0, -1.15, go), L(20.4, 22.7, go)], h: L(1.95, 1.72, sy), walk: wk, dip: 16 * sy })]; } },
    { a: T.basket, b: T.leap, x: 0.45, ...close(T.jump), cam: (u) => { const e = io(u); return { x: L(-0.06, 0.05, e), z: L(0.05, 0.42, e), y: L(0.10, -0.04, e), yaw: L(0.4, 1.2, e), pitch: L(-3.2, -2.8, e) }; }, focus: (u) => ({ dist: L(3.6, 2.35, io(K.clamp(u / 0.4))), k: 2.6 }) },
    { a: T.leap, b: T.way, ...close(T.jump), cam: (u, t) => { const j = K.sstep(T.jump - 0.1, T.jump + fly, t); return { x: L(0.12, -0.05, j), z: L(0.52, 0.30, j), y: L(-0.06, 0.06, j), yaw: L(1.6, -4.2, j), pitch: L(-2.8, 0.2, j), zoom: L(1.10, 1.0, j) }; }, focus: (u, t) => ({ dist: L(2.3, 4.6, K.sstep(T.jump, T.jump + fly, t)), k: 2.4 }) },
    { a: T.way, b: T.pass, x: 0.35, gulls: 0, ...H1((u) => { const e = io(u); return { x: L(-0.2, 0.2, e), z: L(1.7, 0, e), y: L(-0.6, 0.1, e), pitch: L(-1.2, 0.2, e) }; }, (t) => 0.10 + 0.95 * K.ease.inOutSine(K.prog(t, T.way - 0.2, T.way + 2.6))), cast: () => atRock({ dip: 10 }) },
    // ---- 18:62
    { a: T.pass, b: T.lapse, x: 0.5, set: 'coast_eve', id: 'b1', grade: EVE, gulls: 3, under: (c) => lowSun(c, 1), cam: (u) => ({ x: L(0.2, -0.2, u), z: L(1.2, 0.3, io(u)), y: L(-0.12, 0.05, u), yaw: L(0.8, -0.8, u), pitch: -0.9 }),
      cast: (t, u) => withB(pair([L(13.2, 8.3, u), L(1.0, 0.92, u)], [L(14.6, 9.4, u), L(-0.75, -0.85, u)]), t, { side: -0.66, filter: DUSK }) },
    { a: T.lapse, b: T.dark, x: 0.5, set: 'coast_eve', id: 'e1', grade: EVE, cam: LAPSE.cam, under: LAPSE.under({ low: -1 }), cast: (t) => LAPSE.cast(t, DUSK) },
    { a: T.dark, b: T.morn, x: 0.8, set: 'coast_eve', id: 'e1', grade: NIGHT, cam: LAPSE.cam, under: LAPSE.under({ ...NP, stars: 1 }), cast: (t) => LAPSE.cast(t, DARK) },
    { a: T.morn, b: T.empty, x: 0.85, set: 'coast_eve', id: 'b2', grade: MORN, gulls: 4, cam: (u) => { const e = io(u); return { x: L(-0.2, 0.16, e), z: L(0, 0.8, e), y: L(0.05, -0.12, e), yaw: L(-2.2, 0, e), pitch: -3.2 }; }, under: (c, api) => seaLine(c, api, SEA), cast: (t) => stopCast(t) },
    { a: T.empty, b: T.talk, x: 0.45, set: 'coast_morn', id: 'c2', grade: { sat: 0.96, con: 0.34, expo: 1.02, tint: [0.98, 1.0, 1.05] }, cam: (u) => { const e = K.ease.inOutSine(K.clamp(u * 1.15)); return { y: L(-0.36, 0, e), z: L(0.02, 0.16, e), pitch: L(6.2, 0, e), x: L(0.08, -0.06, e) }; }, focus: { dist: 2.35, k: 3.4 } },
    // ---- 18:63: Yusha' tells it; the memory
    { a: T.talk, b: T.mem, x: 0.4, set: 'coast_eve', id: 'b2', grade: MORN, gulls: 4, cam: (u) => ({ x: L(0.12, 0.0, u), z: L(0.75, 1.0, u), y: -0.12, yaw: -0.4, pitch: -3.2 }), focus: (u) => ({ dist: L(6.5, 5.9, u), k: 2.4 }), under: (c, api) => seaLine(c, api, SEA), cast: (t) => talkCast(t) },
    { a: T.mem, b: T.mfish, x: 0.9, set: 'coast_p1', id: 'k1', grade: SEP, under: aged, cam: (u) => { const e = io(u); return { x: L(-0.22, 0.24, e), z: L(1.5, 0.5, e), yaw: L(-1.4, 0, e) }; }, cast: () => [light('musa', [0, 0], { at: [0.35, 22.4], h: 1.72, dip: 16 }), light('yusha', [0, 0], { at: [-1.15, 22.7], h: 1.72, dip: 16 })] },
    { a: T.mfish, b: T.mgo, x: 0.6, ...close(T.mjump, { grade: SEP, old: 1, filter: SF, col: '248,240,220' }), cam: (u) => { const e = io(u); return { x: L(0.16, -0.10, e), z: L(0.35, 0.0, e), y: L(-0.05, 0.08, e), yaw: L(1.2, 0.2, e), pitch: -2.6 }; }, focus: { dist: 2.4, k: 2.4 } },
    { a: T.mgo, b: T.mleap, x: 0.6, set: 'coast_eve', id: 'b1', grade: SEP, under: aged, cam: (u) => ({ x: L(-0.2, 0.2, u), z: L(1.3, 0.3, io(u)), yaw: L(-0.8, 0.8, u) }), focus: (u) => ({ dist: L(12.0, 3.0, io(K.clamp((u - 0.12) / 0.75))), k: L(1.2, 5.0, io(u)) }),
      cast: (t, u) => withB(pair([L(14.6, 8.4, u), L(0.4, 0.75, u)], [L(16.0, 9.6, u), L(-1.1, -0.9, u)]), t, { side: -0.66, full: 0, filter: SF }) },
    { a: T.mleap, b: T.mway, x: 0.5, ...close(T.mjump, { grade: SEP, old: 1, filter: SF, col: '248,240,220' }), cam: (u, t) => { const j = K.sstep(T.mjump - 0.1, T.mjump + fly, t); return { x: L(-0.18, 0.04, j), z: L(0.30, 0.12, j), y: 0.02, yaw: L(0.6, -4.2, j), pitch: L(-1.6, 0.2, j), zoom: L(1.06, 1.0, j) }; }, focus: (u, t) => ({ dist: L(2.35, 4.6, K.sstep(T.mjump, T.mjump + fly, t)), k: 2.4 }) },
    { a: T.mway, b: T.back, x: 0.45, ...H1((u) => { const e = io(u); return { x: L(0.25, -0.2, e), z: L(0.2, 1.8, e), y: L(0.1, -0.45, e), pitch: L(0.2, -1.0, e) }; }, () => 1, { grade: SEP, old: 1, foam: '250,242,222' }), cast: () => atRock({ dip: 10 }) },
    { a: T.back, b: T.turn, x: 0.9, set: 'coast_eve', id: 'b2', grade: MORN, gulls: 4, cam: (u) => { const e = io(u); return { x: L(0.0, 0.12, e), z: L(1.0, 0.4, e), y: L(-0.12, 0, e), yaw: L(-0.4, 0.4, e), pitch: -3.2 }; }, under: (c, api) => seaLine(c, api, SEA), cast: (t) => talkCast(t) },
    // ---- 18:64
    { a: T.turn, b: T.ret, x: 0.4, set: 'coast_p2', id: 'b1', gulls: 5, cam: (u) => { const e = io(u); return { x: L(0.22, -0.12, e), z: L(0, 1.1, e), y: L(-0.10, 0.15, e), pitch: L(-0.8, 0, e) }; },
      under: (c, api) => { prints(c, K, api, lane(home, -0.80), -4, 26, { seed: 5, a: 1.05 }); prints(c, K, api, lane(home, 0.85), -4, 26, { seed: 9, a: 1.05 }); },
      cast: (t) => { const g = K.prog(t, w(q3, 4) + 0.15, T.ret + 0.4), d = 6.4 + 1.6 * g * g, k = K.sstep(w(q3, 1), w(q3, 1) + 0.5, t), wk = K.sstep(0.1, 0.4, g); return withB([light('musa', [0, 0], { at: off(home, d + 0.4, -0.80), say: say64(t), tilt: 0.10 * k * (1 - wk), walk: wk }), light('yusha', [0, 0], { at: off(home, d, 0.85), tilt: 0.05 * K.sstep(w(q3, 1) + 0.35, w(q3, 1) + 0.9, t), walk: wk })], t, { full: 0, side: 0.66, lift: 0.34 }); } },
    { a: T.ret, b: T.trace, set: 'coast_eve', id: 'b2', grade: MORN, gulls: 4, cam: (u) => { const e = L(u, io(u), 0.5); return { yaw: L(5.6, -5.6, e), x: L(0.10, -0.10, e), z: L(0.5, 0.3, e), pitch: -3.0 }; },
      under: (c, api) => { seaLine(c, api, SEA); for (const [a, s] of [[6.6, 5], [7.05, 9]]) { const S = (r) => { const p = api.set.spot('b2', a, r); return [p[0], p[1]]; }; prints(c, K, api, walkway([S(-8), S(8)]), 0, 16, { seed: s, sun: [0.93, -0.37], a: 1.25 }); } },
      cast: (t, u) => { const s = L(1.35, -1.25, u); return withB(pair([6.6, s - 0.95], [7.05, s + 0.95], { m: { tilt: -0.07 }, y: { tilt: -0.05 } }), t, { full: 0, side: 0.66 }); } },
    { a: T.trace, b: T.end, x: 0.45, set: 'coast', id: 's2', gulls: 4, cam: (u) => { const e = io(u); return { yaw: L(-5.8, 1.0, e), x: L(-0.06, 0.25, e), z: L(0.15, 1.2, e), pitch: L(-1.9, -1.6, e) }; },
      under: (c, api) => { const S = (a, r) => { const p = api.set.spot('s2', a, r); return [p[0], p[1]]; }; prints(c, K, api, walkway([S(7.6, -3.6), S(9.6, -0.5), S(14.4, 1.0)]), 0, 11, { seed: 5, a: 1.35 }); prints(c, K, api, walkway([S(7.3, -5.0), S(9.0, -1.95), S(13.4, -0.3)]), 0, 11, { seed: 9, a: 1.35 }); },
      cast: (t, u) => { const e = L(u, io(u), 0.4), k = K.clamp(e / 0.45), q = K.clamp((e - 0.45) / 0.55); return withB(pair([L(L(8.7, 9.6, k), 12.4, q), L(L(-1.9, -0.5, k), 0.38, q)], [L(L(8.35, 9.0, k), 11.2, q), L(L(-2.95, -1.95, k), -1.1, q)], { m: { tilt: 0.05 } }), t, { full: 0, side: -0.66 }); } },
    { a: T.end, b: dur + 1, x: 0.5, set: 'coast', id: 's1', gulls: 5, cam: (u, t) => { const e = io(K.prog(t, T.end, dur)); return { x: 0.6 * e, z: 2.2 * e, y: -0.3 * e }; }, cast: (t) => { const e = K.prog(t, T.end, dur); return withB(pair([L(19.6, 22.8, e), L(-0.2, 0.5, e)], [L(18.2, 21.4, e), L(-1.9, -1.2, e)], { h: 2.3 }), t, { full: 0, side: -0.95, w: 0.85, lift: 0.5 }); } },
  ];
  // on the far beach: they slow down, Yusha' sets the basket down, they settle, tired; later the talk by the empty basket
  function stopCast(t) {
    const go = K.ease.outCubic(K.prog(t, T.stop - 0.4, T.stop + 1.3)), wk = 1 - K.sstep(0.65, 1, go), set = K.sstep(T.stop + 1.2, T.stop + 1.9, t), sm = K.sstep(T.stop + 1.9, T.stop + 2.9, t), sy = K.sstep(T.stop + 2.2, T.stop + 3.2, t);
    const y = light('yusha', [7.1, L(-2.9, -1.16, go)], { walk: wk, h: L(1.75, 1.58, sy), dip: 15 * sy }), m = light('musa', [6.95, L(-0.6, 1.14, go)], { walk: wk, say: say62(t), h: L(1.75, 1.58, sm), dip: 15 * sm, tilt: 0.05 * sm });
    return [m, y, carried(P, { ...y, walk: wk * (1 - set) }, { t, full: 0, side: L(0.66, 1.16, set), lift: 0.34 * (1 - set), ahead: L(-0.12, -0.25, set) })];
  }
  function talkCast(t) {
    const rise = K.sstep(T.back + 0.9, T.back + 1.6, t), fl = K.env(t, T.back + 0.8, T.back + 2.2, 0.35, 0.9), y = light('yusha', [7.1, -1.16], { h: 1.62, dip: 10, say: sayY(t), tilt: 0.09 });
    return [light('musa', [6.95, 1.14], { h: L(1.58, 1.80, rise), dip: 15 * (1 - rise), tilt: L(-0.05, -0.02, rise), say: 0.55 * fl, lift: 0.10 * fl }), y, carried(P, { ...y, walk: 0 }, { t, full: 0, side: 1.16, lift: 0, ahead: -0.25 })];
  }
  function sidePrints(c, api, t, id, am, ay, sm, sy, sun) {
    for (const [a, s, sd] of [[am, sm, 5], [ay, sy, 9]]) { const S = (r) => { const p = api.set.spot(id, a, r); return [p[0], p[1]]; }, way = walkway([S(-9), S(s)]); prints(c, K, api, way, 0, way.len - 0.12, { seed: sd, sun, a: 1.1 }); }
  }
  CUTS = [{ t: T.dunes, kind: 'whip', dir: 1 }, { t: T.hurry, kind: 'whip', dir: 1 }, { t: T.mem + 0.42, kind: 'ripple', d: 0.62 }, { t: T.back + 0.42, kind: 'ripple', d: 0.62 }, { t: T.ret, kind: 'whip', dir: -1 }];
  F = await film(K, D, { sets: { coast: ['s1', 's2'], coast_dawn: ['d1'], coast_morn: ['m1', 'c2'], coast_p1: ['k1', 'c1', 'h1', 'h1w'], coast_p2: ['b1', 'w1'], coast_eve: ['b1', 'b2', 'e1'], dunes: ['du2'], dunes_eve: ['du2'] }, shots });
}

export default {
  style: 'story', setup, draw: (c, t) => drawWithCuts(c, K, F, t, CUTS), empty: (t) => F.empty(t),
  hookRegion: { top: 250, bottom: 690 }, hookBias: 0.12,
  endRegion: { top: 220, bottom: 1180 }, endBias: 0.2,
  scrim: 0.27, vignette: 0.30, grain: 0.02,
};
