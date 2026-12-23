// Musa and al-Khidr, Part 1 «رحلة ملتقى البحرين» (18:60-64) as a 3D film: the same shore as Part 2 (pipeline/plates3d/coast.py)
// at first light (coast_dawn), on the first beach in the morning (coast_morn), late in the morning at the junction (coast_p1:
// the basket and the fish, the fish's way), at sunset (coast_eve: also graded as night and as early morning); dunes*.py: the desert.
// LOOK: dawn #e9b39a over #8a83b4, sand #d9a98a -> morning sand #d8b283, first sea #21527f, second sea #3fa7a5 -> sunset #e9a98c
//   -> night #1d2c4a, sand #5b6880 -> morning; the memory in sepia #cdb58a. Light warm and low from the left, straw #b98a4a.
// PICTURE RULES as in mk_p1.js: Musa is only the blue labelled light, Yusha' bin Nun only the green one; nobody else, no boat.
// Nothing for Allah, nothing of the unseen: the narrator's mention of Satan is not drawn (the two only
// walk on along the beach). The fish is an ordinary fish; its way is open water with no glow. The hours of the
// long way (day, dusk, night, dawn) are plain changes of light; no sun disk. The light figures keep their colours in the memory.
// A light swells only while its owner speaks. Every time comes from render_data; the narrator's words by their number in the piece (heard times).
//
// SHOTS   cover   the junction at first light, the two come up the spit, prints behind them; the camera goes forward
//   18:60  coast  «وإذ قال موسى لفتاه»  beside them along the first beach  |  climb «أبرح حتى أبلغ ... أو أمضي حقبا» whip:
//          one long climb in the dunes while the light goes through day, dusk, night and dawn (one lens, the same steps)
//   18:61  hurry  whip: low and fast beside them, sand thrown up  |  reveal «وصلا ملتقى البحرين» the camera rises from the
//          sand to the two seas  |  rest «جلسا عند صخرة» they settle, the basket is set down, focus goes to it  |  basket
//          «ونسيا حوتهما ... في مكتل» close  |  leap «فإذا الحوت يصبح حيا وينحدر في البحر»  |  way «طريقا مفتوحا»: the fish slips off, the water stays open a little way behind it:
//          only the basket, the sea and the fish's narrow way: Musa did not know of it (18:63 «نسيت أن أخبرك»)
//   18:62  pass «جاوزا» sunset, they leave the rock behind | lapse «قال لفتاه» the far beach at sunset and by night |
//          stop «غداءنا» early morning: they stop, tired | empty «من سفرنا هذا نصبا» the camera rises over the basket: empty
//   18:63  talk | rock «إذ لجأنا إلى الصخرة» ripple into the memory (sepia): the rest at the rock | forget «فإني نسيت ... وما أنساني»
//          ripple back: the two on the morning beach, calm and sharp, nothing drawn | fish «فإن الحوت ... وقفز في البحر» ripple: the
//          basket, the leap | way «واتخذ له فيه طريقا»: Yusha' alone sees it | back «مما يعجب منه» ripple out, Musa rises
//   18:64  said «ذلك ما كنا نبغ» on the same beach, in the same morning | return «فارتدا» whip to the left, stepping in their own
//          prints | trace «آثارهما قصصا» the line of their prints runs to the rock, the morning light grows to day | end: the junction
import { film, light, talk, onWords } from '../story3d.js';
import { carried, cloudShadows, drawWithCuts, drift, fishFrame, kick, loadProps, lowSun, openWay, prints, ripples, seaLine, splash, stars, walkway } from '../shore_fx.js';

let F, K, CUTS;
const off = (w, d, s) => { const { p, a } = w.at(d); return [p[0] + Math.sin(a) * s, p[1] - Math.cos(a) * s]; };      // `s` metres to the right of a way
const lane = (w, s) => ({ len: w.len, at: (d) => ({ p: off(w, d, s), a: w.at(d).a }) });
async function setup(K_, D) {
  K = K_;
  const P = await loadProps(), tl = D.story.timeline, [n1, n2] = D.narration, Q = (v) => D.quran.find((x) => x.verse === v), q1 = Q('18:60'), q2 = Q('18:62'), q3 = Q('18:64'), L = K.lerp, io = K.ease.inOutSine, dur = D.duration;
  // w: a recited word (API times); heard: word i of a narrated piece, from the times heard in the voice (marks, story_words.py)
  const heard = (n) => { const ws = n.text.split(/\s+/).filter(Boolean), tot = ws.reduce((x, v) => x + v.length + 1, 0), m = n.marks; if (!m) throw new Error('no word times: run story_words.py, then story_movie.py prepare');
    return (i) => { const f = ws.slice(0, i).reduce((x, v) => x + v.length + 1, 0) / tot; let k = 0; while (k < m.length - 2 && m[k + 1][0] <= f + 1e-3) k++; return L(m[k][1], m[k + 1][1], K.clamp((f - m[k][0]) / (m[k + 1][0] - m[k][0]))); }; };
  const w = (q, i) => q.words[i].s, a = heard(n1), b = heard(n2), stir = P.leap.stir / P.leap.fps, fly = (P.leap.n - P.leap.stir) / P.leap.fps, land = P.leap.land;
  const T = { coast: K.card('hook').end + 0.15, dunes: w(q1, 5) - 0.12, dusk: w(q1, 8) - 0.10, night: w(q1, 10) - 0.45, dawn: w(q1, 12) - 0.10, hurry: tl[1].start - 0.10, reveal: a(4) - 0.08, rest: a(7) + 0.35,
    basket: a(13) + 0.15, leap: a(23) - 0.07, jump: a(29) - fly - 0.09, way: a(31) - 0.90, pass: n1.end + 0.25, lapse: w(q2, 1) - 0.10, dark: w(q2, 1) + 0.55, morn: w(q2, 4) - 0.45, stop: w(q2, 4) - 0.45, empty: w(q2, 8) - 0.12, talk: tl[3].start - 0.05,
    mem: b(4) - 0.28, forget: b(11) - 0.24, mleap: b(28) + 0.05, mjump: b(35) - fly, mway: b(37) - 0.58, back: b(40) + 0.05, said: tl[4].start - 0.05, ret: w(q3, 5) + 0.20, trace: w(q3, 7) - 0.15, warm: w(q3, 7) + 0.55, day: w(q3, 8) + 0.10, end: K.card('outro').start - 0.42 };
  const say60 = (t) => onWords(q1.words, t, 4), say62 = (t) => onWords(q2.words, t, 4), say64 = (t) => onWords(q3.words, t, 1, 4), sayY = (t) => talk(K, t, b(3) - 0.45, b(40) - 0.05);
  // the look of each hour (the lights keep their own colours)
  const DAWN = { sat: 1.22, con: 0.42, expo: 1.06 }, EVE = { sat: 1.20, con: 0.80, expo: 0.97, tint: [1.03, 1, 0.98] }, NIGHT = { sat: 0.55, con: 0.34, expo: 0.74, tint: [0.62, 0.86, 1.36] };
  const MORN = { sat: 1.02, con: 0.62, expo: 1.10, tint: [0.91, 1.0, 1.14] }, FIRST = { sat: 0.86, con: 0.30, expo: 1.0, tint: [1.10, 0.98, 0.98] }, SEP = { sat: 0.45, con: 0.42, expo: 1.08, tint: [1.04, 1.0, 0.92] };
  const SEA = { col: '58,70,120', a: 0.42 };
  const DARK = 'brightness(0.55) saturate(0.6) hue-rotate(10deg)', DUSK = 'brightness(0.86) saturate(1.1)', SF = 'sepia(0.92) saturate(0.85) brightness(1.0)', NP = { dark: '10,14,28' };
  const aged = (c) => { c.save(); c.filter = 'none'; c.globalCompositeOperation = 'color'; c.fillStyle = 'rgba(172,142,100,0.80)'; c.fillRect(0, 0, 1080, 1920); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(255,243,218,0.75)'; c.fillRect(0, 0, 1080, 1920); c.restore(); };   // the memory: brown and warm; the lights, drawn after it, keep their colours
  const pair = (m, y, o = {}) => [light('musa', m, { walk: 1, ...o, ...(o.m || {}) }), light('yusha', y, { walk: 1, ...o, ...(o.y || {}) })];                // Musa leads, Yusha' follows with the basket
  const withB = (c, t, o = {}) => [...c, carried(P, c[1], { t, ...o })];

  // the ways they walk (world metres): up the spit at dawn; down the far beach; back along the same prints
  const spit = walkway([[-3.2, -18], [-1.8, -6], [-0.6, 6]]), far = walkway([[13.2, 1.0], [15.2, -5.6], [18.2, -12.6], [23.4, -23.6], [30, -36]]), home = walkway([[10.5, -2.6], [8.2, 6.0], [6.0, 12.0], [4.4, 15.4]]);
  // one climb in the dunes, one clock through all its hours
  const HOURS = { e: (t) => K.prog(t, T.dunes - 0.2, T.hurry + 0.3), cam: (t) => { const e = io(HOURS.e(t)); return { x: L(-0.30, 0.30, e), z: L(1.3, 0.1, e), y: L(-0.30, 0.16, e), yaw: L(-2.2, 1.6, e), pitch: L(-0.9, 0.2, e) }; },
    m: (e) => [L(18.4, 17.2, e), L(-2.9, 3.3, e)], y: (e) => [L(18.8, 17.5, e), L(-4.6, 1.55, e)],
    cast: (t, fl) => { const e = HOURS.e(t); return withB(pair(HOURS.m(e), HOURS.y(e), { h: 2.05, m: { tilt: 0.05 } }), t, { filter: fl, w: 0.72, side: 0.92, lift: 0.4 }); },
    under: (o = {}) => (c, api, t) => { const e = HOURS.e(t), S = ([a, r]) => { const p = api.set.spot('du2', a, r); return [p[0], p[1]]; }; if (o.low) lowSun(c, o.low); if (o.stars) stars(c, K, t, o.stars, { y1: 520 }); if (o.clouds) cloudShadows(c, K, api, t, { at: [0, 34], a: 0.22 });
      for (const [f, sd] of [[HOURS.m, 5], [HOURS.y, 9]]) { const way = walkway([S([f(0)[0] + 0.5, f(0)[1] - 2.6]), S(f(0)), S(f(0.5)), S(f(e > 0.5 ? e : 0.5001))]); prints(c, K, api, way, 0, 2.6 + (way.len - 2.6) * (e > 0.5 ? 1 : e / 0.5) - 0.2, { seed: sd, a: 0.8, ...o }); } } };
  const LAPSE = { cam: (u, t) => { const e = io(K.prog(t, T.lapse, T.morn + 0.8)); return { y: L(-0.35, 0.25, e), z: L(0.2, 1.0, e), pitch: L(-0.6, -0.2, e) }; }, d: (t) => 15.6 + 2.0 * (t - T.lapse), cast: (t, fl) => { const d = LAPSE.d(t);
    return withB([light('musa', [0, 0], { at: off(far, d + 0.7, 0.62), walk: 1, h: 1.85 }), light('yusha', [0, 0], { at: off(far, d - 0.5, -0.78), walk: 1, h: 1.85 })], t, { filter: fl, full: 0, side: -0.86, w: 0.66 }); },
    under: (o = {}) => (c, api, t) => { const d = LAPSE.d(t); if (o.low) lowSun(c, o.low); if (o.stars) stars(c, K, t, o.stars, { y1: 480 }); prints(c, K, api, lane(far, 0.62), 0.5, d + 0.6, { seed: 5, a: 1.1, ...o }); prints(c, K, api, lane(far, -0.78), 0.5, d - 0.6, { seed: 9, a: 1.1, ...o }); } };

  // back to the rock along the line of their own prints
  const HOME = { e: (t) => K.prog(t, T.trace - 0.1, T.end + 0.2), cam: (u, t) => { const e = io(HOME.e(t)); return { x: L(0.10, -0.12, e), z: L(0.0, 1.1, e), y: L(0.10, 0.30, e), yaw: L(0.6, -0.4, e), pitch: L(-3.6, -4.2, e) }; },
    under: (c, api) => { for (const [x, sd] of [[-0.80, 5], [0.85, 9]]) prints(c, K, api, lane(home, x), 4.5, 19.5, { seed: sd, a: 1.7, len: 0.36, wid: 0.17 }); },
    cast: (t) => { const d = L(9.6, 13.4, HOME.e(t)); return withB([light('musa', [0, 0], { at: off(home, d + 0.7, -0.80), walk: 1, h: 1.85 }), light('yusha', [0, 0], { at: off(home, d - 0.3, 0.85), walk: 1, h: 1.85 })], t, { full: 0, side: 0.82, w: 0.66 }); } };

  // the close shot of the basket: the fish stirs from tJ - stir on, leaps at tJ (frames of leap3d.py), the sea takes it
  const close = (tJ, o = {}) => ({ set: 'coast_p1', id: 'c1', layers: ['back', 'basket'], grade: o.grade,
    under: (c, api, t) => { const s = t - tJ; if (s > 0 && s < fly) { const f = P.leap.frames[Math.min(P.leap.n - 1, P.leap.stir + Math.round(s * P.leap.fps))], z = api.set.groundZ('c1', f.p[0], f.p[1]), h = f.p[2] - z, q = api.project([f.p[0] + 0.55 * h, f.p[1] + 0.2 * h, Math.max(0, z)]);
      c.fillStyle = `rgba(40,26,14,${0.30 * Math.max(0, 1 - h / 1.6)})`; c.filter = 'blur(5px)'; c.beginPath(); c.ellipse(q.x, q.y, 0.20 * q.k, 0.07 * q.k, 0, 0, 7); c.fill(); } if (o.old) aged(c); },       // its shadow slides over the sand
    over: (c, api, t) => { const s = t - tJ; if (s < fly) fishFrame(c, api, P, (s + stir) * P.leap.fps, [o.filter || '', 'saturate(1.12) contrast(1.06) brightness(1.05)'].join(' ').trim()); splash(c, K, api, s - fly + 0.05, land, { col: o.col }); } });
  const WAY = (cam, since, o = {}) => ({ set: 'coast_p1', id: 'v1', grade: o.grade, cam, under: (c, api, t, u) => (openWay(c, K, api, t, since(t), { foam: o.foam, deep: o.deep }), o.old && aged(c)) });      // over the empty basket: the sea, and the way of the fish

  const shots = [
    // ---- the cover: first light over the two seas
    { a: 0, b: T.coast, set: 'coast_dawn', id: 'd1', grade: DAWN, gulls: 4, cam: (u) => ({ x: 0.5 * u, z: 2.6 * u, y: -0.35 * u, pitch: -0.3 * u }), under: (c, api, t, u) => { prints(c, K, api, lane(spit, 0.55), 2, 17.4 + 4.2 * u, { seed: 5, a: 1.6, len: 0.36, wid: 0.16 }); prints(c, K, api, lane(spit, -1.05), 2, 16.0 + 4.2 * u, { seed: 9, a: 1.6, len: 0.36, wid: 0.16 }); },
      cast: (t, u) => withB([light('musa', [0, 0], { at: off(spit, 17.6 + 4.2 * u, 0.55), h: 2.45, walk: 1 }), light('yusha', [0, 0], { at: off(spit, 16.2 + 4.2 * u, -1.05), h: 2.45, walk: 1 })], t, { filter: DUSK, side: -1.14, w: 0.85, lift: 0.5 }) },
    // ---- 18:60
    { a: T.coast, b: T.dunes, set: 'coast_morn', id: 'm1', gulls: 5, cam: (u) => { const e = L(u, io(u), 0.5); return { yaw: L(-6.4, 6.6, e), x: L(-0.08, 0.12, e), z: L(0.12, 0.5, e) }; },
      cast: (t, u) => { const s = L(-1.20, 1.12, u), turn = K.env(t, w(q1, 1), w(q1, 4), 0.4, 0.5); return withB(pair([6.9, s + 0.96], [7.15, s - 0.96], { m: { say: say60(t), tilt: 0.05 - 0.13 * turn } }), t, { side: 0.82 }); },
      under: (c, api, t, u) => sidePrints(c, api, t, 'm1', 6.9, 7.15, L(-1.20, 1.12, u) + 0.96, L(-1.20, 1.12, u) - 0.96, [-0.53, -0.85]) },
    { a: T.dunes, b: T.dusk, set: 'dunes', id: 'du2', cam: (u, t) => HOURS.cam(t), under: HOURS.under({ clouds: 1 }), cast: (t) => HOURS.cast(t, '') },
    { a: T.dusk, b: T.night, x: 1.0, set: 'dunes_eve', id: 'du2', grade: EVE, cam: (u, t) => HOURS.cam(t), under: HOURS.under({ low: -1, dark: '70,34,22' }), cast: (t) => HOURS.cast(t, DUSK) },
    { a: T.night, b: T.dawn, x: 0.9, set: 'dunes_eve', id: 'du2', grade: NIGHT, cam: (u, t) => HOURS.cam(t), under: HOURS.under({ ...NP, stars: 1 }), cast: (t) => HOURS.cast(t, DARK) },
    { a: T.dawn, b: T.hurry, x: 0.9, set: 'dunes', id: 'du2', grade: FIRST, cam: (u, t) => HOURS.cam(t), under: HOURS.under(), cast: (t) => HOURS.cast(t, '') },
    // ---- 18:61
    { a: T.hurry, b: T.reveal, set: 'coast_morn', id: 'm1', cam: (u, t) => { const e = L(u, io(u), 0.3); return { yaw: L(-8.5, 8.5, e), x: L(-0.3, 0.3, e), z: 0.9, y: -0.55 + 0.02 * Math.sin(t * 10.4), pitch: 2.4 }; },
      cast: (t, u) => { const s = L(-1.35, 1.35, u); return withB(pair([6.3, s + 0.80], [6.7, s - 0.90], { tilt: 0.09 }), t, { side: 0.82 }); },
      under: (c, api, t, u) => { const s = L(-1.35, 1.35, u); sidePrints(c, api, t, 'm1', 6.3, 6.7, s + 0.80, s - 0.90, [-0.53, -0.85]); for (const [a, r, o] of [[6.3, s + 0.80, 0], [6.7, s - 0.90, 4]]) { const p = api.spot(a, r); kick(c, K, api, t, p, [-api.cam.r[0], -api.cam.r[1]], { off: (Math.PI * 2 - o) / 5.2, n: 20, a: 0.85, size: 0.19 }); } drift(c, K, api, t, { at: [-23, -15], wind: [0.1, -1], a: 0.24, n: 60, speed: 6 }); } },
    { a: T.reveal, b: T.rest, set: 'coast_p2', id: 'w1', gulls: 6, cam: (u) => { const e = K.ease.inOutCubic(K.clamp(u * 1.08)); return { y: L(-1.05, 0.1, e), pitch: L(6.4, -0.6, e), z: L(-0.1, 0.8, e), x: L(-0.2, 0.15, e) }; },
      cast: (t, u) => withB(pair([L(19.6, 22.0, u), L(-0.7, 0.3, u)], [L(18.7, 20.8, u), L(-2.6, -1.6, u)], { h: 2.1 }), t, { side: -0.90, w: 0.7 }) },
    { a: T.rest, b: T.basket, set: 'coast_p1', id: 'k1', layers: ['back', 'rock', 'basket'], gulls: 4, cam: (u) => { const e = io(u); return { x: L(0.22, -0.22, e), z: L(0, 1.5, e), y: L(0.06, -0.14, e), yaw: L(0, -1.8, e) }; },
      focus: (u, t) => ({ dist: L(15.2, 14.4, io(K.prog(t, a(11) - 0.35, a(11) + 0.65))), k: 2.0 }),
      move: (t) => { const e = 1 - K.ease.inOutSine(K.prog(t, T.rest + 0.15, T.rest + 0.75)); return { basket: { x: 0.30 * e, y: 0.05 * e, z: 0.34 * e } }; },
      cast: (t) => { const go = K.ease.outCubic(K.prog(t, T.rest - 0.4, T.rest + 1.1)), sit = K.sstep(T.rest + 1.0, T.rest + 1.9, t), sy = K.sstep(T.rest + 1.35, T.rest + 2.3, t), wk = 1 - K.sstep(0.6, 1, go);
        return [light('musa', [0, 0], { at: [L(-0.9, 0.35, go), L(19.6, 22.4, go)], h: L(1.95, 1.72, sit), walk: wk, dip: 16 * sit }), light('yusha', [0, 0], { at: [L(-2.0, -1.15, go), L(20.4, 22.7, go)], h: L(1.95, 1.72, sy), walk: wk, dip: 16 * sy })]; } },
    { a: T.basket, b: T.leap, ...close(T.jump), cam: (u) => { const e = io(u); return { x: L(-0.06, 0.05, e), z: L(0.05, 0.42, e), y: L(0.10, -0.04, e), yaw: L(0.4, 1.2, e), pitch: L(-3.2, -2.8, e) }; }, focus: (u) => ({ dist: L(3.6, 2.35, io(K.clamp(u / 0.4))), k: 2.6 }) },
    { a: T.leap, b: T.way, ...close(T.jump), cam: (u, t) => { const j = K.sstep(T.jump - 0.1, T.jump + fly, t); return { x: L(0.12, -0.05, j), z: L(0.52, 0.30, j), y: L(-0.06, 0.06, j), yaw: L(1.6, -4.2, j), pitch: L(-2.8, 0.2, j), zoom: L(1.10, 1.0, j) }; }, focus: (u, t) => ({ dist: L(2.3, 4.6, K.sstep(T.jump, T.jump + fly, t)), k: 2.4 }) },
    { a: T.way, b: T.pass, gulls: 3, ...WAY((u) => { const e = io(u); return { x: L(0.0, -0.25, e), z: L(0.0, 0.9, e), y: L(-0.25, 0.10, e), yaw: L(-3.0, -3.8, e), pitch: L(0.6, -0.4, e) }; }, (t) => t - T.way + 0.12) },
    // ---- 18:62
    { a: T.pass, b: T.lapse, set: 'coast_eve', id: 'b1', grade: EVE, gulls: 3, under: (c) => lowSun(c, 1), cam: (u) => ({ x: L(0.2, -0.2, u), z: L(1.2, 0.3, io(u)), y: L(-0.12, 0.05, u), yaw: L(0.8, -0.8, u), pitch: -0.9 }),
      cast: (t, u) => withB(pair([L(13.2, 8.3, u), L(1.0, 0.92, u)], [L(14.6, 9.4, u), L(-0.75, -0.85, u)]), t, { full: 0, side: -0.82, filter: DUSK }) },
    { a: T.lapse, b: T.dark, set: 'coast_eve', id: 'e1', grade: EVE, cam: LAPSE.cam, under: LAPSE.under({ low: -1 }), cast: (t) => LAPSE.cast(t, DUSK) },
    { a: T.dark, b: T.morn, x: 0.6, set: 'coast_eve', id: 'e1', grade: NIGHT, cam: LAPSE.cam, under: LAPSE.under({ ...NP, stars: 1 }), cast: (t) => LAPSE.cast(t, DARK) },
    { a: T.morn, b: T.empty, set: 'coast_eve', id: 'b2', grade: MORN, gulls: 4, cam: (u) => { const e = io(u); return { x: L(0.02, 0.06, e), z: L(0, 0.6, e), y: L(0.05, -0.12, e), yaw: L(-0.2, 0.2, e), pitch: -3.2 }; }, under: (c, api, t) => beach(c, api, ...stopAt(t)), cast: (t) => stopCast(t) },
    { a: T.empty, b: T.talk, set: 'coast_morn', id: 'c2', grade: { sat: 0.84, con: 0.36, expo: 1.04, tint: [1.05, 0.97, 1.08] }, under: rosy, cam: (u) => { const e = K.ease.inOutSine(K.clamp(u * 1.15)); return { y: L(-0.36, 0, e), z: L(0.02, 0.16, e), pitch: L(6.2, 0, e), x: L(0.08, -0.06, e) }; }, focus: { dist: 2.35, k: 3.4 } },
    // ---- 18:63: Yusha' tells it; the memory
    { a: T.talk, b: T.mem, set: 'coast_eve', id: 'b2', grade: MORN, gulls: 4, cam: (u) => ({ x: L(0.12, 0.0, u), z: L(0.45, 0.75, u), y: -0.12, yaw: 0, pitch: -3.2 }), focus: (u) => ({ dist: L(6.5, 5.9, u), k: 2.4 }), under: (c, api) => beach(c, api, 1.14, -1.16), cast: (t) => talkCast(t) },
    { a: T.mem, b: T.forget, set: 'coast_p1', id: 'k1', layers: ['back', 'rock', 'basket'], grade: SEP, under: aged, cam: (u) => { const e = io(u); return { x: L(-0.22, 0.24, e), z: L(1.5, 0.5, e), yaw: L(-1.4, 0, e) }; }, cast: () => [light('musa', [0, 0], { at: [0.35, 22.4], h: 1.72, dip: 16 }), light('yusha', [0, 0], { at: [-1.15, 22.7], h: 1.72, dip: 16 })] },
    { a: T.forget, b: T.mleap, set: 'coast_eve', id: 'b2', grade: MORN, gulls: 4, cam: (u) => { const e = L(u, io(u), 0.5); return { x: L(-0.34, 0.20, e), z: L(0.45, 0.85, e), y: L(0.12, 0.20, e), yaw: L(1.8, -1.1, e), pitch: L(-5.0, -5.6, e) }; }, under: (c, api) => beach(c, api, 1.14, -1.16), cast: (t) => talkCast(t) },
    { a: T.mleap, b: T.mway, ...close(T.mjump, { grade: SEP, old: 1, filter: SF, col: '248,240,220' }), cam: (u, t) => { const j = K.sstep(T.mjump - 0.1, T.mjump + fly, t), e = io(K.prog(t, T.mleap - 0.5, T.mjump)); return { x: L(L(0.16, -0.14, e), 0.04, j), z: L(L(0.02, 0.34, e), 0.12, j), y: 0.02, yaw: L(0.6, -4.2, j), pitch: L(-1.6, 0.2, j), zoom: L(1.06, 1.0, j) }; }, focus: (u, t) => ({ dist: L(2.35, 4.6, K.sstep(T.mjump, T.mjump + fly, t)), k: 2.4 }) },
    { a: T.mway, b: T.back, ...WAY((u) => { const e = io(u); return { x: L(0.12, -0.08, e), z: L(0.4, 0.0, e), y: L(0.1, 0.0, e), yaw: L(0.4, -0.2, e), pitch: L(-1.4, -1.0, e), zoom: 0.91 }; }, (t) => t - T.mway + 0.12, { grade: SEP, old: 1, foam: '250,242,222', deep: '132,116,86' }), cast: () => [light('yusha', [9.4, 1.80], { h: 1.75, tilt: -0.05 })] },
    { a: T.back, b: T.said, set: 'coast_eve', id: 'b2', grade: MORN, gulls: 4, cam: (u) => { const e = io(u); return { x: L(0.0, 0.10, e), z: L(0.62, 0.3, e), y: L(-0.12, 0, e), yaw: L(-0.1, 0.2, e), pitch: -3.2 }; }, under: (c, api) => beach(c, api, 1.14, -1.16), cast: (t) => talkCast(t) },
    // ---- 18:64: Musa answers where they are; only after «نبغ» they turn back
    { a: T.said, b: T.ret, set: 'coast_eve', id: 'b2', grade: MORN, gulls: 4, cam: (u) => { const e = L(u, io(u), 0.4); return { x: L(0.36, 0.06, e), z: L(0.30, 0.55, e), y: L(-0.10, 0.02, e), yaw: L(-1.7, -0.2, e), pitch: L(-3.4, -3.6, e) }; }, under: (c, api) => beach(c, api, 1.14, -1.16), cast: (t) => talkCast(t) },
    { a: T.ret, b: T.trace, set: 'coast_eve', id: 'b2', grade: MORN, gulls: 4, cam: (u) => { const e = L(u, io(u), 0.5); return { yaw: L(4.2, -4.2, e), x: L(0.10, -0.10, e), z: L(0.12, 0.2, e), y: 0.12, pitch: -3.3, zoom: 0.94 }; },
      under: (c, api) => beach(c, api, 7, 7, { a: 1.7 }), cast: (t, u) => { const s = L(0.62, -1.12, u); return withB(pair([6.80, s - 0.95], [7.35, s + 0.90], { m: { tilt: -0.07 }, y: { tilt: -0.05 } }), t, { full: 0, side: 0.80 }); } },
    { a: T.trace, b: T.warm, set: 'coast_eve', id: 'b1', grade: { sat: 0.80, con: 0.42, expo: 1.30, tint: [1.02, 1.0, 1.07] }, gulls: 3, cam: HOME.cam, under: HOME.under, cast: HOME.cast },                                       // one lens, the light grows from the pink morning to the day
    { a: T.warm, b: T.day, x: 0.9, set: 'coast_p2', id: 'b1', grade: { sat: 0.95, con: 0.32, expo: 1.10, tint: [1.08, 0.99, 0.98] }, gulls: 4, cam: HOME.cam, under: HOME.under, cast: HOME.cast },
    { a: T.day, b: T.end, x: 1.0, set: 'coast_p2', id: 'b1', gulls: 5, cam: HOME.cam, under: HOME.under, cast: HOME.cast },
    { a: T.end, b: dur + 1, set: 'coast', id: 's1', gulls: 5, cam: (u, t) => { const e = io(K.prog(t, T.end, dur)), f = io(K.prog(t, T.end + 0.45, T.end + 1.4)); return { x: 0.4 * e, z: 1.6 * e, y: -0.2 * e, pitch: L(0, 4.8, f) }; }, cast: (t) => { const e = K.prog(t, T.end, dur); return withB(pair([L(24.6, 28.2, e), L(-0.4, 0.3, e)], [L(23.4, 27.0, e), L(-2.1, -1.4, e)], { h: 2.5 }), t, { full: 0, side: -1.14, w: 0.85, lift: 0.5 }); } },
  ];
  // on the far beach: they slow down, Yusha' sets the basket down, they settle, tired; later the talk by the empty basket
  function stopAt(t) { const go = K.ease.outCubic(K.prog(t, T.stop - 0.4, T.stop + 1.3)); return [L(0.45, 1.14, go), L(-1.42, -1.16, go), go]; }
  function stopCast(t) {
    const [rm, ry, go] = stopAt(t), wk = 1 - K.sstep(0.65, 1, go), set = K.sstep(T.stop + 1.2, T.stop + 1.9, t), sm = K.sstep(T.stop + 1.9, T.stop + 2.9, t), sy = K.sstep(T.stop + 2.2, T.stop + 3.2, t);
    const y = light('yusha', [7.35, ry], { walk: wk, h: L(1.75, 1.58, sy), dip: 15 * sy }), m = light('musa', [6.80, rm], { walk: wk, say: say62(t), h: L(1.75, 1.58, sm), dip: 15 * sm, tilt: 0.05 * sm });
    return [m, y, carried(P, { ...y, walk: wk * (1 - set) }, { t, full: 0, side: L(0.82, 1.16, set), lift: 0.34 * (1 - set), ahead: L(-0.12, -0.25, set) })];
  }
  function talkCast(t) {
    const rise = K.sstep(T.back + 0.9, T.back + 1.6, t), fl = K.env(t, T.back + 0.8, T.back + 2.2, 0.35, 0.9), go = K.ease.inOutSine(K.prog(t, w(q3, 5) - 0.05, T.ret + 0.25)), up = K.sstep(T.said + 0.2, T.said + 1.1, t);      // «فارتدا»: they turn to the left
    const y = light('yusha', [7.35, -1.16 - 0.35 * go], { h: L(1.62, 1.75, up), dip: 10 * (1 - up), say: sayY(t), tilt: 0.09 * (1 - up) - 0.07 * go, walk: go }), m = light('musa', [6.80, 1.14 - 0.45 * go], { h: L(1.58, 1.80, rise), dip: 15 * (1 - rise), say: say64(t), tilt: L(-0.05, -0.02, rise) - 0.07 * go, lift: 0.12 * fl, walk: go });
    return [m, y, carried(P, { ...y, walk: go }, { t, full: 0, side: 1.16, lift: 0.34 * K.sstep(0, 0.5, go), ahead: -0.25 })];
  }
  function beach(c, api, rm, ry, o = {}) {                                 // the sea in haze, and the prints that brought them here from the left
    seaLine(c, api, SEA); for (const [a, r, sd] of [[6.80, rm, 5], [7.35, ry, 9]]) { const S = (x) => { const p = api.set.spot('b2', a, x); return [p[0], p[1]]; }, way = walkway([S(-9), S(r)]); prints(c, K, api, way, 0, way.len - 0.1, { seed: sd, a: 1.35, len: 0.33, wid: 0.15, ...o }); }
  }
  function rosy(c, api) {                                                  // the empty basket in the same pink morning: the shallow sea rose instead of green, the sand rose
    let a = 1.5; while (a < 14 && api.set.groundZ('c2', ...api.set.spot('c2', a, 0)) > 0.01) a += 0.05; const y = api.project(api.set.spot('c2', a, 0)).y, g = c.createLinearGradient(0, y - 70, 0, y + 70);
    g.addColorStop(0, 'rgba(176,160,182,0.80)'); g.addColorStop(1, 'rgba(214,158,146,0.42)'); c.save(); c.globalCompositeOperation = 'color'; c.fillStyle = g; c.fillRect(0, 0, 1080, 1920); c.restore();
  }
  function sidePrints(c, api, t, id, am, ay, sm, sy, sun) {
    for (const [a, s, sd] of [[am, sm, 5], [ay, sy, 9]]) { const S = (r) => { const p = api.set.spot(id, a, r); return [p[0], p[1]]; }, way = walkway([S(-9), S(s)]); prints(c, K, api, way, 0, way.len - 0.12, { seed: sd, sun, a: 1.1 }); }
  }
  CUTS = [{ t: T.pass, kind: 'dip' }, { t: T.morn, kind: 'dip', d: 0.22 }, { t: T.dunes, kind: 'whip', dir: 1 }, { t: T.hurry, kind: 'whip', dir: 1 }, { t: T.ret, kind: 'whip', dir: -1 }];
  F = await film(K, D, { sets: { coast: ['s1'], coast_dawn: ['d1'], coast_morn: ['m1', 'c2'], coast_p1: ['k1', 'c1', 'v1'], coast_p2: ['b1', 'w1'], coast_eve: ['b1', 'b2', 'e1'], dunes: ['du2'], dunes_eve: ['du2'] }, shots: ripples(K, shots, [T.mem, T.forget, T.mleap, T.back]) });
}

export default {
  style: 'story', setup, draw: (c, t) => drawWithCuts(c, K, F, t, CUTS), empty: (t) => F.empty(t),
  hookRegion: { top: 250, bottom: 690 }, hookBias: 0.12,
  endRegion: { top: 220, bottom: 1180 }, endBias: 0.2,
  scrim: 0.27, hookScrim: 0.38, hookScrimCol: '58,20,48', hookLabel: '#ffeec2', vignette: 0.30, grain: 0.02,
};
