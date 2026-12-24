// Ibrahim, Part 4 «الأصنام المحطمة» (21:57-60) as a 3D film. The hall of Part 3: whole (ib_hall.py), then its stones in small pieces but for the big one
// (ib_hall_broken.py), and from outside (ib_hall_out.py).
// LOOK: as in Part 3; grey pieces on the pale step and floor. His light is the only blue.
// PICTURE RULES: Ibrahim (peace be upon him) is only the blue labelled light. The breaking is not shown: the film cuts from the whole stones to the pieces, to
// another view, so that nothing breaks before our eyes. No tool lies there, nothing moves by itself, nothing falls, no sound of a blow. The big stone is as it was.
// The men: soft or cut by the frame, never a number that reads as his people; they stand and look, nobody bows, kneels or gathers up a piece.
// 21:57 is his oath: his light alone, no one hears it in the picture. Every time comes from the words (render_data).
//
// SHOTS   cover   the broken row, the big stone, his light
//   need    «ولما بين أن أصنامهم»         the hall as it was, his light among the men
//   oath    21:57                        from the side: his light before the row of stones
//   leave   «بعد أن تولوا»               the bright door: the men turn round and go out
//   alone   (the pause) «فجعلهم»          the hall is empty but for his light
//   pieces  «جذاذا»                       hard cut: the pieces lie where the stones stood
//   big     «إلا كبيرا»                   from the side: the big stone is left
//   why     «ترك إبراهيم تكسير»            his light, the big stone beside him
//   back    21:59                        the men stand in the door
//   see     «إنه»                         from behind them: what they see
//   name    21:60                        nearer: the men speak with one another
//   end card                             the hall from outside
// YOUTUBE: leave «فلما تولوا»; alone «ذهب إليها»; pieces «وجعلها قطعا»; big «وترك كبيرها»; see «ورأوا أصنامهم»; name «فسأل بعضهم» and the last sentence
import { film, light, onWords, talk } from '../story3d.js';
import { people } from '../people3d.js';
import { aim, band, birds, dust, goer, together } from './yn_town.js';
import { speech, wool } from './nh_town.js';
import { BRIGHT, CAST, HIM, INSIDE, against, airy, layered, stands } from './ib_hall.js';

let F, K;

async function setup(K_, D) {
  K = K_;
  const L = K.lerp, io = K.ease.inOutSine, ss = K.sstep, dur = D.duration, { rec, said } = speech(K, D), hook = K.card('hook').end, out = K.card('outro').start;
  const Q = rec.flatMap((q) => q.words), word = (v, i) => rec.find((q) => (q.verse || q.key || '') === v).words[i].s, at = (v, i, x, d = 0) => (rec.length ? word(v, i) : said(x)) - d;
  const T = { need: hook + 0.12, oath: rec.length ? word('21:57', 0) - 0.25 : null, leave: at('21:57', 3, 'فلما تولوا', 0.12), alone: rec.length ? word('21:57', 6) + 1.7 : said('ذهب إليها') - 0.10, pieces: at('21:58', 1, 'وجعلها قطع', 0.08), big: at('21:58', 2, 'وترك كبيرها', 0.10),
    why: said('ترك إبراهيم تكسير') - 0.25, back: at('21:59', 0, 'ورجع القوم', 0.25), see: at('21:59', 5, 'ورأوا أصنامهم', 0.12), name: at('21:60', 0, 'فسأل بعضهم', 0.15), end: out - 0.50 };
  if (!rec.length) { T.leave = said('فلما تولوا', -1.0); T.back = said('ورجع القوم', -0.9); }                                               // short sentences there: the men get the silence before them too
  const P = await people(K, CAST, { grade: INSIDE, sun: null, base: D.basePeople });
  const st = (s) => F.sets[s], z = (s, id, q) => st(s).groundZ(id, ...q), NEXT = [1.35, 9.15];                                           // NEXT: on the other side, by the big stone
  const him = (t, o = {}, q = HIM) => light('ibrahim', 0, { at: q, tilt: 0.02 * Math.sin(t * 1.3), ...o }), look = (s, id, sx, sy, base, q = HIM, up = 0.9) => aim(st(s), id, [q[0], q[1], z(s, id, q) + up], sx, sy, base);
  const says = (t, a, b, k = 0.42) => k * talk(K, t, a, b), reads = (t, k = 0.38) => (rec.length ? k * onWords(Q, t) : 0);
  const motes = (c, api, t, q = [0, 6.5, 0.4], a = 0.10) => dust(c, K, api, t, { at: q, t0: -4, t1: dur, n: 70, spread: [4, 4.5], rise: 0.45, wind: 0.10, size: 0.30, a, life: 6, col: '246,232,206' }), air = (c, api, t) => { motes(c, api, t); airy(c, K, api, t, [0.2, 2.6, 0.1]); }, still = (c, api, t) => motes(c, api, t, [-0.5, 9.0, 0.4], 0.07);
  const wind = (c, api, t, q) => dust(c, K, api, t, { at: q, t0: -4, t1: dur, n: 70, spread: [9, 5], rise: 0.35, wind: 0.8, size: 0.9, a: 0.09, life: 5, col: '240,224,196' });
  const on = (id, set = id === 'i3' ? 'ib_hall_door' : 'ib_hall') => ({ set, id, grade: INSIDE, drift: 0.0005 }), B = 'ib_hall_broken';

  const SIDES = [['villager1', -2.25, 9.00, 'a'], ['villager2', 1.92, 9.05, 'c'], ['villager3', 1.30, 9.75, 'b']], SOFT = [['villager1', -0.42, 5.15, 'd', { blur: 9, shade: 0.72 }]];
  const THERE = [['villager1', 0.62, 1.30, 'a'], ['villager2', -0.58, 0.95, 'c'], ['villager3', 0.10, 0.35, 'b'], ['villager3', -1.55, 2.60, 'd', { blur: 3 }]];                              // in the door and just inside it
  const PAIRS = [['villager1', 0.60, 4.15, 'a'], ['villager3', -0.92, 3.95, 'c'], ['villager1', 1.72, 2.10, 'b'], ['villager2', 0.42, 1.75, 'd'], ['villager2', -1.72, 6.05, 'b', { blur: 10, shade: 0.75 }]];
  const BACKS = [['villager1', -0.05, 5.05, 'a', { still: 16, blur: 7, shade: 0.62 }], ['villager3', 2.02, 5.55, 'c', { still: 16, blur: 7, shade: 0.62 }]];                                    // near the lens, their backs to us, cut by the frame
  // the men turn round and go out by the door: [man, metres ahead of the lens, to its right, when he goes, wool]
  const GO = [['villager2', 5.6, 0.62, 0.25, 'c'], ['villager1', 6.9, -0.35, -0.35, 'a'], ['villager3', 7.6, 0.55, -1.1, 'b'], ['villager3', 4.4, 1.05, 0.9, 'd']];
  const leaving = (t) => together(GO.map(([man, a, r, g, k]) => goer(P, man, [a, r], { t, goes: T.leave + g, flip: man === 'villager1', grade: wool(against, k), shadow: 0 })));
  const doors = (list) => () => together(stands(P, list, 'door'));

  const shots = [
    { a: 0, b: T.need, ...on('i1', B), cam: (u) => ({ x: L(-0.15, 0.10, io(u)), z: L(0, 0.8, io(u)), yaw: L(0.6, 0.2, u) }), focus: { dist: 8.6, k: 0.9 }, under: air, over: (c, api, t) => band(c, 0.55 * (1 - ss(hook - 0.6, hook, t)), [120, 116, 116]), cast: (t) => [him(t)] },
    { a: T.need, b: T.oath ?? T.leave, ...on('i1'), cam: (u) => look('ib_hall', 'i1', L(400, 450, io(u)), 900, { x: L(0.12, -0.10, u), z: L(0.3, 1.3, io(u)) }), focus: { dist: 7.6, k: 1.1 }, under: air, cast: (t) => together([him(t), ...stands(P, SIDES), ...stands(P, SOFT)]) },
    ...(T.oath ? [{ a: T.oath, b: T.leave, ...on('i2'), cam: (u) => look('ib_hall', 'i2', L(300, 250, io(u)), 895, { x: L(-0.14, 0.12, u), z: L(0.2, 1.0, io(u)) }), focus: { dist: 5.8, k: 1.2 }, under: still, cast: (t) => [him(t, { say: 0.7 * reads(t) })] }] : []),
    { a: T.leave, b: T.alone, ...on('i3'), cam: (u) => ({ x: L(0.10, -0.10, u), z: L(0, 0.8, io(u)), yaw: L(-0.4, 0.4, u) }), focus: { dist: 7.0, k: 0.8 }, under: air, cast: leaving },
    { a: T.alone, b: T.pieces, ...on('i2'), cam: (u) => look('ib_hall', 'i2', L(230, 245, io(u)), 905, { x: L(0.10, -0.06, u), z: L(0, 0.4, io(u)) }), focus: { dist: 6.4, k: 0.9 }, under: still, cast: (t) => [him(t, { say: 0.7 * reads(t) })] },
    { a: T.pieces, b: T.big, ...on('i1', B), cam: (u) => ({ x: L(0.10, 0.0, u), z: L(1.2, 1.7, io(u)), yaw: L(-1.6, -1.2, io(u)), pitch: L(-2.2, -2.6, io(u)) }), focus: { dist: 8.0, k: 0.8 }, under: air, cast: () => [] },
    { a: T.big, b: T.why, ...on('i2', B), cam: (u) => ({ x: L(-0.16, 0.14, u), z: L(0.1, 1.3, io(u)), yaw: L(4.2, 6.4, io(u)), pitch: L(0.2, -0.6, u) }), focus: { dist: 6.4, k: 0.9 }, under: still, cast: () => [] },
    { a: T.why, b: T.back, ...on('i1', B), cam: (u) => look(B, 'i1', L(800, 760, io(u)), 890, { x: L(-0.12, 0.12, u), z: L(1.0, 2.0, io(u)) }, NEXT), focus: { dist: 6.6, k: 1.1 }, under: air, cast: (t) => [him(t, {}, NEXT)] },
    { a: T.back, b: T.see, ...on('i3'), cam: (u) => ({ x: L(-0.10, 0.10, u), z: L(0.2, 1.5, io(u)), yaw: L(0.6, -0.2, u), pitch: L(-0.4, -1.0, u) }), focus: { dist: 8.4, k: 0.8 }, under: air, cast: doors(THERE) },
    { a: T.see, b: T.name, ...on('i1', B), cam: (u) => ({ x: L(0.05, -0.08, u), z: L(0, 0.7, io(u)), yaw: L(0.6, 0.0, u), pitch: L(-0.6, -1.0, u) }), focus: { dist: 9.0, k: 1.0 }, under: air, cast: () => together(stands(P, BACKS)) },
    { a: T.name, b: T.end, ...on('i3'), cam: (u) => ({ x: L(-0.12, 0.14, u), z: L(1.0, 2.0, io(u)), yaw: L(0.4, -0.5, u), pitch: L(-1.0, -1.5, u) }), focus: { dist: 4.8, k: 1.2 }, under: air, cast: doors(PAIRS) },
    { a: T.end, b: dur + 1, set: 'ib_hall_out', id: 'o1', grade: BRIGHT, drift: 0.0007, cam: (u) => ({ x: L(0.20, -0.15, u), z: L(0.0, 0.8, io(u)), yaw: L(0.8, 0.0, io(u)) }), focus: { dist: 18, k: 0.5 }, under: (c, api, t) => wind(c, api, t, [2, -7, 0.2]), over: (c, api, t) => birds(c, K, t, { n: 5, y: 420, v: 74, x0: 30, s: 9, from: T.end, seed: 4, col: 'rgba(70,64,64,0.6)' }), cast: () => [] },
  ];
  F = await film(K, D, { base: D.base3d, sets: { ib_hall: ['i1', 'i2'], ib_hall_door: ['i3'], ib_hall_broken: ['i1', 'i2'], ib_hall_out: ['o1'] }, shots: layered(shots, () => F) });
}

export default {
  style: 'story', setup, draw: (c, t) => F.draw(c, t), empty: (t) => F.empty(t),
  hookRegion: { top: 250, bottom: 690 }, hookBias: 0.10, endRegion: { top: 220, bottom: 1180 }, endBias: 0.18,
  scrim: 0.26, hookShimmer: 0, vignette: 0.24, grain: 0.02,
};
