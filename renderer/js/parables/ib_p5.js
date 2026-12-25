// Ibrahim, Part 5 «أمام الناس» (21:61-67) as a 3D film: bright day before the open door of the hall (ib_hall_out.py: d1 towards the door, d2 from the door towards
// the men); the pieces and the big stone inside (ib_hall_broken.py).
// LOOK: pale sand, pale stone, a clear sky, the dark open door. His light is the only blue.
// PICTURE RULES: Ibrahim (peace be upon him) is only the blue labelled light. The men: soft or cut by the frame, never a number that reads as his people; no chief
// is marked out. The words of 21:63 are an argument (the sentences before and after them say so): the picture gives them no weight; the big stone just stands there,
// far inside, before, during and after them. 21:64 the men are silent and look at one another. 21:65 they turn back to him: only turned round, no lowered or lifted
// head, nobody bows. Nobody comes near him, no hand is raised. Every time comes from the words (render_data).
//
// SHOTS   cover   before the door: his light, the men at the sides, the big stone far inside
//   bring   «قال رؤساؤهم»                 from the door: the men gather
//   sight   «وهذا الذي أراد إبراهيم»      his light in the middle of them
//   ask     21:62                        from the door: they ask him
//   answer  21:63                        he answers, the open door behind him
//   ask2    «فسـلوهم»                     nearer to his light
//   silent  21:64                        the men, two and two, each looks at the other
//   own     «إنكم»                        nearer
//   aim     «وهذا الكلام من إبراهيم»      his light
//   dumb    «وبدا لهم ضلالهم»             in the hall: pieces, the big stone
//   admit   «وأقروا على أنفسهم»           the men, half turned away
//   turned  «وسرعان ما عاد»              they turn back to him
//   know    «فقالوا: كيف نسألها»          from the men's side
//   plain   21:66                        his light
//   stones  21:67 «ولما تعبدون»           the stones, small and dumb in the hall
//   think   «أفلا تعقلون»                 his light before the men; then the hall on its land: end card
import { film, light, onWords, talk } from '../story3d.js';
import { people } from '../people3d.js';
import { aim, band, birds, dust, together } from './yn_town.js';
import { speech, wool } from './nh_town.js';
import { BRIGHT, CAST, INSIDE, airy, layered } from './ib_hall.js';

let F, K;

async function setup(K_, D) {
  K = K_;
  const L = K.lerp, io = K.ease.inOutSine, ss = K.sstep, dur = D.duration, { rec, said } = speech(K, D), hook = K.card('hook').end, out = K.card('outro').start;
  const Q = rec.flatMap((q) => q.words), word = (v, i) => rec.find((q) => (q.verse || q.key || '') === v).words[i].s, at = (v, i, x, d = 0) => (rec.length ? word(v, i) : said(x)) - d;
  const T = { bring: hook + 0.12, sight: said('وهذا الذي أراد') - 0.30, ask: at('21:62', 0, 'وجيء بإبراهيم', 0.25), answer: at('21:63', 0, 'وتم لإبراهيم', rec.length ? 0.10 : 0.36), ask2: at('21:63', 4, 'فاسألوا', 0.10), silent: rec.length ? word('21:64', 0) - 0.06 : null, own: rec.length ? word('21:64', 3) - 0.10 : null,
    aim: said('وهذا الكلام') - 0.30, dumb: said('وبدا لهم') - 0.30, admit: said('وأقروا على') - 0.15, turned: said('وسرعان') - 0.30, know: said('فقالوا: كيف') - 0.12, plain: at('21:66', 0, 'قال إبراهيم', 0.20), stones: at('21:67', 2, 'أصناما لا تنفع', 0.10), think: rec.length ? word('21:67', 8) - 0.12 : out - 2.2, end: out - 0.50 };
  const P = await people(K, CAST, { grade: BRIGHT, sun: [0.48, 0.52, -0.70], base: D.basePeople }), O = 'ib_hall_out', B = 'ib_hall_broken';
  const st = () => F.sets[O], HIM = [-1.42, -4.37], OUT = [-2.05, -5.00], z = (id) => st().groundZ(id, ...HIM);
  const him = (t, o = {}, q = HIM) => light('ibrahim', 0, { at: q, tilt: 0.02 * Math.sin(t * 1.3), ...o }), look = (id, sx, sy, base) => aim(st(), id, [...HIM, z(id) + 0.9], sx, sy, base);
  const says = (t, a, b, k = 0.42) => k * talk(K, t, a, b), reads = (t, k = 0.38) => (rec.length ? k * onWords(Q, t) : 0);
  const wind = (at) => (c, api, t) => dust(c, K, api, t, { at, t0: -4, t1: dur, n: 70, spread: [8, 4], rise: 0.35, wind: 0.7, size: 0.8, a: 0.08, life: 5, col: '240,224,196' }), near = wind([-1, -5, 0.2]), far = wind([-3, -10, 0.2]);
  const motes = (c, api, t) => { dust(c, K, api, t, { at: [-0.5, 9.0, 0.4], t0: -4, t1: dur, n: 60, spread: [4, 3], rise: 0.45, wind: 0.10, size: 0.30, a: 0.07, life: 6, col: '246,232,206' }); airy(c, K, api, t, [0.2, 2.6, 0.1]); };
  const on = (id) => ({ set: O, id, grade: BRIGHT, drift: 0.0007 }), hall = (id) => ({ set: B, id, grade: INSIDE });

  // the men: [man, metres ahead of the lens, to its right, wool, options]; villager1 looks to the right, the others to the left
  const by = (list) => list.map(([man, a, r, k, o = {}]) => P.man(man, o.still != null ? 'turn' : 'stand', [a, r], { flip: man === 'villager1', grade: wool(BRIGHT, k), ...o })), soft = { blur: 9, shade: 0.80, shadow: 0 };
  const ROUND = [['villager1', 8.7, -2.30, 'a'], ['villager1', 9.6, -2.10, 'd', { still: 1 }], ['villager3', 8.0, 1.62, 'c'], ['elder1', 9.3, 2.35, 'b'], ['villager3', 4.3, 1.28, 'a', soft]];                     // d1: at his sides, two and two. The soft ones throw no shadow: nobody would see whose it is
  const FACE = [['villager1', 7.4, -1.24, 'a'], ['villager3', 8.7, -0.35, 'b'], ['villager3', 7.1, 1.88, 'c'], ['villager1', 9.8, -2.55, 'c'], ['elder1', 11.4, 1.55, 'b'], ['villager3', 3.2, 0.98, 'd', soft]];      // d2: before him
  const PAIRS = [['villager1', 6.1, -0.78, 'a'], ['villager3', 6.35, 0.52, 'c'], ['villager1', 8.9, 0.75, 'd'], ['elder1', 9.1, 2.00, 'b'], ['villager1', 9.6, -2.70, 'c'], ['villager3', 9.9, -1.60, 'a'], ['villager3', 3.3, 1.00, 'd', soft]];   // d2: two and two
  // 21:65: turned half away; each turns back to him in his own time
  const TURN = [['villager1', 7.4, -1.24, 'a', 0.10], ['villager3', 8.7, -0.35, 'b', 0.45], ['villager3', 7.1, 1.88, 'c', 0.0], ['villager1', 9.8, -2.55, 'c', 0.7], ['elder1', 11.4, 1.55, 'b', 0.3]], away = 4;                    // away: the drawing in which a man has turned half round; his robe hangs still
  const turning = (t) => TURN.map(([man, a, r, k, d]) => { const s = Math.round(away * (1 - io(K.prog(t, T.turned + 0.35 + 1.3 * d, T.turned + 0.80 + 1.3 * d)))); return s > 0 ? P.man(man, 'turn', [a, r], { still: s, flip: man === 'villager1', grade: wool(BRIGHT, k), crisp: true }) : by([[man, a, r, k]])[0]; });
  const before = (t, o = {}, list = ROUND.slice(0, 5)) => together([him(t, o), ...by(list)]);

  const shots = [
    { a: 0, b: T.bring, ...on('d1'), cam: (u) => ({ x: L(-0.15, 0.10, io(u)), z: L(0, 0.8, io(u)), yaw: L(0.6, 0.2, u) }), focus: { dist: 8.0, k: 0.8 }, under: near, over: (c, api, t) => band(c, 0.6 * (1 - ss(hook - 0.6, hook, t)), [132, 128, 128]), cast: (t) => before(t, {}, ROUND) },
    { a: T.bring, b: T.sight, ...on('d2'), cam: (u) => ({ x: L(-0.12, 0.12, u), z: L(0, 0.6, io(u)), yaw: L(-0.6, 0.4, u) }), focus: { dist: 7.0, k: 0.8 }, under: far, over: (c, api, t) => birds(c, K, t, { n: 5, y: 380, v: 78, x0: 20, s: 9, from: T.bring, seed: 6, col: 'rgba(70,64,64,0.6)' }), cast: () => together(by(FACE)) },
    { a: T.sight, b: T.ask, ...on('d1'), cam: (u) => look('d1', L(400, 430, io(u)), 900, { x: L(0.14, -0.10, u), z: L(0.2, 1.4, io(u)) }), focus: { dist: 6.8, k: 1.0 }, under: near, cast: (t) => before(t) },
    { a: T.ask, b: T.answer, ...on('d2'), cam: (u) => ({ x: L(0.12, -0.10, u), z: L(-0.3, 0.2, io(u)), yaw: L(0.6, 1.2, io(u)), pitch: -0.8 }), focus: { dist: 6.0, k: 0.9 }, under: far, cast: (t) => together([him(t, {}, OUT), ...by(FACE.slice(0, 5))]) },
    { a: T.answer, b: T.ask2, ...on('d1'), cam: (u) => look('d1', L(340, 350, io(u)), 900, { x: L(-0.12, 0.10, u), z: L(0.3, 1.0, io(u)) }), focus: { dist: 7.0, k: 0.8 }, under: near, cast: (t) => before(t, { say: reads(t) || says(t, T.answer, T.ask2) }) },
    { a: T.ask2, b: T.silent ?? T.aim, ...on('d1'), cam: (u) => look('d1', L(440, 450, io(u)), 890, { x: L(0.12, -0.08, u), z: L(1.4, 2.2, io(u)) }), focus: { dist: 5.6, k: 1.3 }, under: near, cast: (t) => before(t, { say: reads(t) || says(t, T.ask2, T.aim - 0.4) }) },
    ...(T.silent ? [
      { a: T.silent, b: T.own, ...on('d2'), cam: (u) => ({ x: L(-0.12, 0.12, u), z: L(0, 0.7, io(u)), yaw: L(-0.6, 0.2, u) }), focus: { dist: 6.6, k: 0.9 }, under: far, cast: () => together(by(PAIRS)) },
      { a: T.own, b: T.aim, ...on('d2'), cam: (u) => ({ x: L(0.10, -0.12, u), z: L(1.5, 2.3, io(u)), yaw: L(-1.0, -1.6, io(u)), pitch: L(-1.0, -1.4, u) }), focus: { dist: 4.4, k: 1.4 }, under: far, cast: () => together(by(PAIRS.slice(0, 6))) }] : []),
    { a: T.aim, b: T.dumb, ...on('d1'), cam: (u) => look('d1', L(450, 430, io(u)), 885, { x: L(-0.10, 0.12, u), z: L(1.7, 2.5, io(u)) }), focus: { dist: 5.2, k: 1.4 }, under: near, cast: (t) => before(t) },
    { a: T.dumb, b: T.admit, ...hall('i2'), cam: (u) => ({ x: L(-0.16, 0.14, u), z: L(0.0, 1.2, io(u)), yaw: L(3.0, 5.6, io(u)), pitch: L(0.2, -0.5, u) }), focus: { dist: 6.6, k: 0.9 }, under: motes, cast: () => [] },
    { a: T.admit, b: T.know, ...on('d2'), cam: (u) => ({ x: L(0.12, -0.14, u), z: L(0, 0.7, io(u)), yaw: L(0.4, -0.4, u) }), focus: { dist: 6.8, k: 0.8 }, under: far, cast: (t) => together(turning(t)) },
    { a: T.know, b: T.plain, ...on('d1'), cam: (u) => look('d1', L(420, 400, io(u)), 900, { x: L(0.12, -0.10, u), z: L(0.9, 0.2, io(u)) }), focus: { dist: 7.0, k: 0.9 }, under: near, cast: (t) => before(t) },
    { a: T.plain, b: T.stones, ...on('d1'), cam: (u) => look('d1', L(450, 430, io(u)), 880, { x: L(-0.12, 0.10, u), z: L(1.8, 2.7, io(u)) }), focus: { dist: 5.0, k: 1.4 }, under: near, cast: (t) => before(t, { say: reads(t) || says(t, T.plain, T.stones) }) },
    { a: T.stones, b: T.think, ...hall('i1'), cam: (u) => ({ x: L(0.12, -0.10, u), z: L(0, 1.0, io(u)), yaw: L(0.4, 0.0, u), pitch: L(-0.4, -0.9, u) }), focus: { dist: 8.6, k: 0.8 }, under: motes, cast: () => [] },
    { a: T.think, b: T.end, ...on('d2'), cam: (u) => ({ x: L(-0.10, 0.12, u), z: L(0.2, -0.3, io(u)), yaw: L(1.4, 0.8, io(u)), pitch: -0.8 }), focus: { dist: 6.0, k: 0.9 }, under: far, cast: (t) => together([him(t, { say: reads(t) }, OUT), ...by(FACE.slice(0, 5))]) },
    { a: T.end, b: dur + 1, ...on('o1'), cam: (u) => ({ x: L(0.20, -0.15, u), z: L(0.0, 0.8, io(u)), yaw: L(0.8, 0.0, io(u)) }), focus: { dist: 18, k: 0.5 }, under: wind([2, -7, 0.2]), over: (c, api, t) => birds(c, K, t, { n: 5, y: 420, v: 74, x0: 30, s: 9, from: T.end, seed: 4, col: 'rgba(70,64,64,0.6)' }), cast: () => [] },
  ];
  F = await film(K, D, { base: D.base3d, sets: { ib_hall_broken: ['i1', 'i2'], ib_hall_out: ['o1', 'd1', 'd2'] }, shots: layered(shots, () => F) });
}

export default {
  style: 'story', setup, draw: (c, t) => F.draw(c, t), empty: (t) => F.empty(t),
  hookRegion: { top: 250, bottom: 690 }, hookBias: 0.10, endRegion: { top: 220, bottom: 1180 }, endBias: 0.18,
  scrim: 0.26, hookScrim: 0.30, hookLabel: '#ffeec2', hookShimmer: 0, vignette: 0.24, grain: 0.02,
};
