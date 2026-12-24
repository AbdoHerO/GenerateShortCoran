// Ibrahim, Part 3 «سؤال عن الأصنام» (21:51-56) as a 3D film: his question to his father and his people. One stone hall by day (ib_hall.py), its door open on the
// bright land (ib_hall_out.py; the land of Parts 1 and 2).
// LOOK: pale dry stone in soft daylight, grey rough blocks darker than the walls, dark wood, a bright door; outside pale sand and a clear sky. His light is the only blue.
// PICTURE RULES: Ibrahim (peace be upon him) is only the blue labelled light. His father is not drawn and no man stands apart who could be taken for him. The images
// are rough blocks: no face, no figure, no ornament, no lamp, no gift before them. Nobody bows, kneels, prays or turns to them: the men look at his light or at one
// another. The men: soft or cut by the frame, never a number that reads as his people. That they carved the blocks is only told: no tool. At 21:56 the film cuts
// to the wide land and the sky as they are: nobody and nothing else there. Every time comes from the words (render_data).
//
// SHOTS   cover   in the hall: his light, the men at the sides, the row of blocks
//   place   «ولقد آتينا إبراهيم»           outside: his light on the open land goes slowly towards the door of the hall
//   ask     21:52                        in the hall, from the door: he before his people
//   blocks  «ما هذه»                      from the side, along the row of blocks
//   reply   21:53                        the other way, the bright door behind the men: they answer
//   plain   21:54                        nearer to his light
//   wrong   «في ضلال»                     from the side: he, the blocks behind him
//   doubt   21:55                        the men look at one another
//   sky     21:56                        the wide land and the sky
//   bears   «وأنا على ذلكم»               his light before the open door, sky and earth behind him, no stone in the picture; end card there
// YOUTUBE: his question is longer there: minds «وأين عقولكم» nearer to his light, carved «والحال أنكم» nearer to the blocks; again «قال لهم إبراهيم عليه الصلاة والسلام» his light; the sky comes at «بل ربكم»
import { film, light, onWords, talk } from '../story3d.js';
import { people } from '../people3d.js';
import { aim, band, birds, dust, together } from './yn_town.js';
import { speech } from './nh_town.js';
import { BRIGHT, CAST, HIM, INSIDE, airy, layered, stands } from './ib_hall.js';

let F, K;

async function setup(K_, D) {
  K = K_;
  const L = K.lerp, io = K.ease.inOutSine, ss = K.sstep, dur = D.duration, { rec, said } = speech(K, D), hook = K.card('hook').end, out = K.card('outro').start;
  const Q = rec.flatMap((q) => q.words), word = (v, i) => rec.find((q) => (q.verse || q.key || '') === v).words[i].s, at = (v, i, x, d = 0) => (rec.length ? word(v, i) : said(x)) - d;
  const T = { place: hook + 0.12, ask: at('21:52', 0, 'حين قال', 0.25), blocks: at('21:52', 5, 'هذه الأصنام', 0.12), reply: at('21:53', 0, 'قالوا: وجدنا', 0.18), plain: at('21:54', 0, 'قال لهم إبراهيم', 0.22), wrong: at('21:54', 5, 'وقد اشتركتم', 0.10),
    doubt: said('قالوا: أهذا') - 0.30, sky: at('21:56', 0, 'بل ربكم', 0.18), bears: rec.length ? word('21:56', 8) - 0.10 : out - 1.4, end: out - 0.50 };
  if (!rec.length) { T.minds = said('وأين عقولكم') - 0.12; T.carved = said('والحال') - 0.10; T.again = said('عليه الصلاة') - 1.72; }
  const P = await people(K, CAST, { grade: INSIDE, sun: null, base: D.basePeople });
  const st = () => F.sets.ib_hall, z = (id, q) => st().groundZ(id, ...q), DOOR = [-0.22, 1.70];                                    // DOOR: where he stands at the end: before the open door, sky and earth behind him
  const him = (t, o = {}, q = HIM) => light('ibrahim', 0, { at: q, tilt: 0.02 * Math.sin(t * 1.3), ...o }), look = (id, sx, sy, base, q = HIM, up = 0.9) => aim(st(), id, [q[0], q[1], z(id, q) + up], sx, sy, base);
  const says = (t, a, b, k = 0.42) => k * talk(K, t, a, b), reads = (t, k = 0.38) => (rec.length ? k * onWords(Q, t) : 0);
  const motes = (c, api, t, q = [0, 6.5, 0.4], a = 0.10) => dust(c, K, api, t, { at: q, t0: -4, t1: dur, n: 70, spread: [4, 4.5], rise: 0.45, wind: 0.10, size: 0.30, a, life: 6, col: '246,232,206' }), air = (c, api, t) => { motes(c, api, t); airy(c, K, api, t, [0.2, 2.6, 0.1]); };
  const wind = (c, api, t, q) => dust(c, K, api, t, { at: q, t0: -4, t1: dur, n: 70, spread: [9, 5], rise: 0.35, wind: 0.8, size: 0.9, a: 0.09, life: 5, col: '240,224,196' });
  const on = (id) => ({ set: id === 'i3' ? 'ib_hall_door' : 'ib_hall', id, grade: INSIDE, drift: 0.0005 }), open = (id) => ({ set: 'ib_hall_out', id, grade: BRIGHT, drift: 0.0007 });

  // the men: [man, x, y, wool, options]. Two at his side in every shot of the hall: one man alone there could be taken for his father, who is not drawn
  const SIDES = [['villager1', -2.25, 9.00, 'a'], ['villager3', -2.06, 9.80, 'd', { mirror: true }], ['villager2', 1.92, 9.05, 'c'], ['villager3', 1.30, 9.75, 'b']], SOFT = [['villager1', -0.42, 5.15, 'd', { blur: 9, shade: 0.72 }], ['villager3', 1.98, 5.35, 'a', { blur: 9, shade: 0.72 }]];
  const FACING = [['villager1', 0.72, 4.05, 'a'], ['villager2', -1.14, 3.36, 'c'], ['villager3', 0.18, 2.35, 'd'], ['villager1', 2.02, 2.10, 'b'], ['villager2', -1.60, 6.15, 'b', { blur: 9, shade: 0.75 }]];      // before the door, turned to him
  const PAIRS = [['villager1', 0.62, 2.95, 'a'], ['villager3', -0.86, 2.80, 'd'], ['villager1', 1.80, 1.45, 'c'], ['villager2', 0.40, 1.05, 'b'], ['villager2', -1.72, 6.05, 'b', { blur: 10, shade: 0.75 }]];        // two and two, each looks at the other; far enough for the text box to reach their feet only
  const ENDS = [['villager1', 2.25, 2.90, 'a'], ['villager3', 1.75, 2.10, 'd', { mirror: true }], ['villager2', -1.42, 2.30, 'c']];
  const way = (t) => { const e = K.prog(t, T.place - 1, T.ask + 2); return [L(6.0, 1.35, e), L(-4.8, -1.60, e)]; };                                // outside: slowly over the open land towards the door
  const hall = (t, o = {}, near = SOFT, side = SIDES) => together([him(t, o), ...stands(P, side), ...stands(P, near)]), door = (list) => () => together(stands(P, list, 'door'));

  const shots = [
    { a: 0, b: T.place, ...on('i1'), cam: (u) => ({ x: L(-0.15, 0.10, io(u)), z: L(0, 0.8, io(u)), yaw: L(0.6, 0.2, u) }), focus: { dist: 8.2, k: 1.0 }, under: air, over: (c, api, t) => band(c, 0.55 * (1 - ss(hook - 0.6, hook, t)), [120, 116, 116]), cast: (t) => hall(t) },
    { a: T.place, b: T.ask, ...open('o1'), cam: (u) => ({ x: L(0.22, -0.25, u), z: L(0.1, 1.5, io(u)), yaw: L(0.8, -0.4, io(u)), pitch: L(0.4, -0.4, u) }), focus: { dist: 18, k: 0.5 }, under: (c, api, t) => wind(c, api, t, [2, -7, 0.2]), over: (c, api, t) => birds(c, K, t, { n: 5, y: 420, v: 74, x0: 30, s: 9, from: T.place, seed: 4, col: 'rgba(70,64,64,0.6)' }), cast: (t) => [him(t, {}, way(t))] },
    { a: T.ask, b: T.blocks, ...on('i1'), cam: (u) => look('i1', L(450, 520, io(u)), 900, { x: L(0.05, -0.20, u), z: L(0.8, 1.5, io(u)) }), focus: { dist: 7.4, k: 1.2 }, under: air, cast: (t) => hall(t, { say: reads(t) || says(t, T.ask, T.blocks) }, SOFT.slice(0, 1), SIDES.slice(0, 2)) },
    { a: T.blocks, b: T.minds ?? T.reply, ...on('i2'), cam: (u) => look('i2', L(215, 250, io(u)), 905, { x: L(0.14, -0.14, u), z: L(0, 0.75, io(u)) }), focus: { dist: 6.6, k: 0.9 }, under: (c, api, t) => motes(c, api, t, [-0.5, 9.0, 0.4], 0.07), cast: (t) => [him(t, { say: reads(t) || says(t, T.blocks, T.minds) })] },
    ...(T.minds ? [
      { a: T.minds, b: T.carved, ...on('i1'), cam: (u) => look('i1', L(560, 575, io(u)), 880, { x: L(-0.35, -0.15, u), z: L(1.7, 2.5, io(u)), zoom: 1.04 }), focus: { dist: 5.8, k: 1.4 }, under: air, cast: (t) => hall(t, { say: says(t, T.minds, T.carved) }, []) },
      { a: T.carved, b: T.reply, ...on('i2'), cam: (u) => look('i2', L(205, 230, io(u)), 852, { x: L(-0.16, 0.10, u), z: L(0.7, 1.3, io(u)) }), focus: { dist: 6.0, k: 1.0 }, under: (c, api, t) => motes(c, api, t, [-0.5, 9.0, 0.4], 0.07), cast: (t) => [him(t, { say: says(t, T.carved, T.reply - 0.4) })] }] : []),
    { a: T.reply, b: T.plain, ...on('i3'), cam: (u) => ({ x: L(0.12, -0.12, u), z: L(0, 0.7, io(u)), yaw: L(-0.5, 0.5, u) }), focus: { dist: 6.4, k: 0.9 }, under: air, cast: door(FACING) },
    { a: T.plain, b: T.wrong, ...on('i1'), cam: (u) => look('i1', L(560, 580, io(u)), 875, { x: L(-0.35, -0.15, u), z: L(1.8, 2.5, io(u)), zoom: 1.04 }), focus: { dist: 5.8, k: 1.4 }, under: air, cast: (t) => hall(t, { say: reads(t) || says(t, T.plain, T.wrong) }, []) },
    { a: T.wrong, b: T.doubt, ...on('i2'), cam: (u) => look('i2', L(330, 290, io(u)), 890, { x: L(-0.14, 0.12, u), z: L(1.0, 0.3, io(u)) }), focus: { dist: 5.6, k: 1.3 }, under: (c, api, t) => motes(c, api, t, [-0.5, 9.0, 0.4], 0.07), cast: (t) => [him(t, { say: reads(t) || says(t, T.wrong, T.doubt - 0.4) })] },
    { a: T.doubt, b: T.again ?? T.sky, ...on('i3'), cam: (u) => ({ x: L(-0.10, 0.12, u), z: L(1.2, 1.9, io(u)), yaw: L(0.4, -0.4, u), pitch: L(-1.0, -1.4, u) }), focus: { dist: 4.6, k: 1.3 }, under: air, cast: door(PAIRS) },
    ...(T.again ? [{ a: T.again, b: T.sky, ...on('i1'), cam: (u) => look('i1', L(540, 550, io(u)), 880, { x: L(-0.10, -0.22, u), z: L(1.6, 2.1, io(u)) }), focus: { dist: 6.4, k: 1.3 }, under: air, cast: (t) => hall(t, { say: says(t, T.again, T.sky) }, []) }] : []),
    { a: T.sky, b: T.bears, ...open('o2'), cam: (u) => ({ x: L(-0.25, 0.25, u), z: L(0.8, -0.2, io(u)), y: L(-0.05, 0.25, u), yaw: L(-1.4, 1.2, io(u)), pitch: L(-1.2, 1.0, io(u)) }), focus: { dist: 30, k: 0.3 }, under: (c, api, t) => wind(c, api, t, [-1, -14, 0.2]), over: (c, api, t) => birds(c, K, t, { n: 6, y: 520, v: 66, x0: -20, s: 8, from: T.sky, seed: 9, col: 'rgba(70,64,64,0.55)' }), cast: () => [] },
    { a: T.bears, b: dur + 1, ...on('i3'), cam: (u, t) => { const e = io(K.prog(t, T.bears, out + 0.5)); return { x: L(0.10, -0.05, e), z: L(rec.length ? 0.4 : 0.2, 0.0, e) + 0.05 * (t - out), yaw: L(rec.length ? -3.0 : -5.8, -7.3, e), pitch: L(0.2, 0, e) }; }, focus: { dist: 7.8, k: 0.7 }, under: air, cast: (t) => together([him(t, { say: reads(t) }, DOOR), ...stands(P, ENDS, 'door')]) },
  ];
  F = await film(K, D, { base: D.base3d, sets: { ib_hall: ['i1', 'i2'], ib_hall_door: ['i3'], ib_hall_out: ['o1', 'o2'] }, shots: layered(shots, () => F) });
}

export default {
  style: 'story', setup, draw: (c, t) => F.draw(c, t), empty: (t) => F.empty(t),
  hookRegion: { top: 250, bottom: 690 }, hookBias: 0.10, endRegion: { top: 220, bottom: 1180 }, endBias: 0.18,
  scrim: 0.26, hookShimmer: 0, vignette: 0.24, grain: 0.02,
};
