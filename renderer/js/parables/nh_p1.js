// Nuh, Part 1 «دعوة طويلة» (11:25, 71:2-9) as a 3D film. Places: pipeline/plates3d/nuh_day.py and nuh_night.py (nuh_town.py): an old settlement of
// low stone and mud houses on a plain; the square, a quiet lane with one door. Men: the villagers of pipeline/plates3d/people.py in other wool, and people_nuh.py.
// LOOK: day: earth #b98a5c, sky #9dbccc, soft white clouds; night: #1b2a3c, a plain moon, small lamps behind a few windows. His light is the only blue.
// PICTURE RULES: Nuh (peace be upon him) is only the blue labelled light: no person, no shadow of a person, no footprint. The men are ordinary faceless
// men, few, some cut by the frame or soft: never a number of "his people". They do only what the tafsir says: they stand and listen, turn round and
// go calmly, put their fingers in their ears, cover themselves with their clothes. The warning of 71:2 has no picture: nothing in the sky changes. No
// idol, no shrine, nothing for Allah: at His name the picture stays as it is. The place has no name. Every time comes from the marks (render_data).
//
// SHOTS   cover   his light on the track, the wide settlement before him
//   track  11:25 «ولقد أرسلنا»             he goes on towards the houses
//   square 71:2  «قال نوح: يا قومي»        by day in the square: men stand and listen
//   near   «وإني رسول الله إليكم»           closer: his light, two of them
//   wide   «وأطيعوني»                       from behind two men, the whole square
//   night  71:5  «ليلا ونهارا»              the same square by night: small lamps, two men by the houses
//   go     71:6  «فلم يزدهم»                day again: they turn round and go, one after another; he stays
//   call   71:7  «وإني كلما دعوتهم»         he is still in the square, and men before him
//   ears   «وضعوا أصابعهم في آذانهم»         two men near the lens, cut by the frame
//   cloak  «وتغطوا بثيابهم»                 a third man draws his cloak over his face
//   open   71:8  «جهارا»                    the open square by day, his light in the middle
//   high   71:9  «أعلنت لهم»                nearer and lower: he and the houses round the square
//   lane   «وأسررت»                         a quiet lane by night, one door, his light before it
//   still  «كل هذا حرص ونصح»                the square by night: his light, still there
//   end card                               the night sky over the square
import { film, light, onWords, talk } from '../story3d.js';
import { people } from '../people3d.js';
import { aim, band, birds, dust, mirrored, order, speech, together, men, back, byNight, glow, nearest, wool, WAY, DAY, NIGHT } from './nh_town.js';

let F, K;

async function setup(K_, D) {
  K = K_;
  const L = K.lerp, io = K.ease.inOutSine, pr = K.prog, ss = K.sstep, dur = D.duration, { rec, said } = speech(K, D), hook = K.card('hook').end, out = K.card('outro').start;
  const Q = rec.flatMap((q) => q.words), word = (v, i) => rec.find((q) => (q.verse || q.key || '') === v).words[i].s;
  const at = (v, i, x, d = 0) => (rec.length ? word(v, i) : said(x)) - d;                                    // recited (the reel) or told (YouTube)
  const T = { track: hook + 0.12, square: said('قال نوح') - 0.35, near: said('وإني رسول') - 0.12, wide: said('وأطيعوني') - 0.12, night: at('71:5', 0, 'فقال شاكيا', 0.34), go: at('71:6', 0, 'فلم يزدهم', -0.30), call: said('وإني كلما') - 0.35,
    ears: said('وضعوا') - 0.40, cloak: said('وتغط') - 0.35, open: at('71:8', 0, 'ثم إني دعوتهم', 0.34), high: at('71:9', 0, 'أعلنت لهم', 0.20), lane: at('71:9', 4, 'وأسررت', 0.12), still: said('كل هذا') - 0.35, end: out - 0.50 };
  const P = await people(K, ['villager1:~stand,~turn', 'villager2:stand,turn', 'villager3:stand,turn', 'settler2:ears', 'cloak1:cover'], { grade: DAY, sun: [0.62, 0.44, -0.62], base: D.basePeople });
  const YOU = [9.8, -0.75], him = (t, o = {}) => light('nuh', YOU, { tilt: 0.02 * Math.sin(t * 1.3), ...o });
  const haze = (c, api, t, q = [0, 6, 0.2], o = {}) => dust(c, K, api, t, { at: q, t0: -4, t1: dur, n: 110, spread: [9, 6], rise: 0.35, wind: 0.8, size: 0.9, a: 0.08, life: 5, col: '236,214,180', ...o });
  const sq = { set: 'nuh_day', id: 'q1', grade: DAY }, nq = { set: 'nuh_night', id: 'q1', grade: NIGHT }, far = { set: 'nuh_day', id: 'c1', grade: DAY }, ln = { set: 'nuh_night', id: 'l1', grade: NIGHT };
  const LAMPS = { q1: [[7.51, 12.72, 2.57], [2.95, 12.72, 2.56], [-3.75, 11.61, 1.45], [-2.80, 19.73, 1.50], [0.26, 32.77, 1.51]], l1: [[27.98, 8.21, 1.53]] };        // the lit windows of nuh_night.py (world points)
  const lamps = (c, api, t) => LAMPS[api.id].forEach((q, i) => glow(c, api, t, q, 0.9, 0.30, i * 1.7));
  const says = (t, a, b, k = 0.42) => k * talk(K, t, a, b), reads = (t, k = 0.40) => (rec.length ? k * onWords(Q, t) : 0);
  const D0 = nearest([-4.0, -25.0]), road = (t) => WAY.at(D0 + 1.05 * t).p;

  // ---- the men in the square: [man, he looks to the right, metres ahead, metres to the right, when he goes, his wool]
  const LIST = [['villager2', 0, 11.9, 1.05, null, 'a'], ['villager1', 1, 11.4, -2.70, null, 'b'], ['villager3', 0, 13.6, 1.66, null, 'c']];
  // more of them stand near the lens, soft and cut by the edges of the frame: nobody can count the men
  const SOFT = [['villager1', 1, 7.0, -2.20, 7, 'c'], ['villager3', 0, 6.4, 1.86, 9, 'b'], ['villager2', 0, 9.0, 2.48, 4, 'd']], NEAR = [['villager1', 1, 7.0, -1.46, 8, 'c'], ['villager3', 0, 7.6, 1.86, 7, 'b'], ['villager2', 0, 9.4, 2.34, 4, 'd']];
  const soft = (list) => list.map(([man, flip, a, r, blur, k]) => P.man(man, 'turn', [a, r], { still: 0, flip: !!flip, blur, shade: 0.86, grade: wool(DAY, k) }));
  const LEAVE = [['villager2', 0, 11.6, 1.10, T.go + 0.35, 'a'], ['villager1', 1, 12.0, -2.75, T.go + 1.7, 'b'], ['villager3', 0, 13.8, 1.72, T.go + 3.0, 'c']];
  // the second man with his fingers in his ears is the first one's drawing turned over, in another wool
  const ears = (spot, from, k, turned, o = {}) => { const f = P.man('settler2', 'ears', spot, { from, grade: wool(DAY, k), ...o }); return turned ? mirrored(f) : f; };

  const shots = [
    { a: 0, b: T.track, ...far, cam: (u) => ({ x: L(-0.25, 0.10, u), z: L(0, 0.9, io(u)), yaw: L(-0.4, 0.4, io(u)) }), over: (c, api, t) => { band(c, 0.8 * (1 - ss(hook - 0.6, hook, t)), [168, 184, 206]); birds(c, K, t, { n: 5, y: 640, v: 62, x0: 80, s: 8, col: 'rgba(60,56,56,0.7)' }); }, under: (c, api, t) => haze(c, api, t, [-4, -30, 0.2]), cast: (t) => [light('nuh', 0, { at: road(t), h: 2.0, walk: 1 })] },
    { a: T.track, b: T.square, ...far, cam: (u) => { const e = io(u); return { x: L(0.10, 0.45, e), z: L(0.9, 3.2, e), y: L(0, 0.5, e), yaw: L(0.4, 1.6, e) }; }, over: (c, api, t) => birds(c, K, t, { n: 6, y: 600, v: 62, x0: 80, s: 8, col: 'rgba(60,56,56,0.7)' }), under: (c, api, t) => haze(c, api, t, [-4, -30, 0.2]), cast: (t) => [light('nuh', 0, { at: road(t), h: 2.0, walk: 1 })] },
    { a: T.square, b: T.near, ...sq, cam: (u) => ({ x: L(-0.30, 0.15, io(u)), z: L(-0.1, 0.7, io(u)), yaw: L(-0.8, 0.3, io(u)) }), focus: { dist: 11, k: 0.9 }, under: (c, api, t) => haze(c, api, t),
      cast: (t) => { const e = K.ease.outCubic(pr(t, T.square - 0.8, T.square + 1.0)); return together([him(t, { spot: [YOU[0] - 1.0 * (1 - e), YOU[1] - 0.35 * (1 - e)], walk: 1 - ss(T.square + 0.3, T.square + 0.9, t), say: says(t, T.square + 0.4, T.near) }), ...men(P, t, LIST, DAY), ...soft(SOFT)]); } },
    { a: T.near, b: T.wide, ...sq, cam: (u) => aim(F.sets.nuh_day, 'q1', F.sets.nuh_day.spot('q1', 10.8, 0.05).map((v, i) => v + (i === 2 ? 0.95 : 0)), L(520, 560, io(u)), 850, { x: L(0.30, -0.05, io(u)), z: L(1.4, 2.2, io(u)), zoom: 1.08 }), focus: { dist: 9.6, k: 1.7 }, under: (c, api, t) => haze(c, api, t), cast: (t) => together([him(t, { say: says(t, T.near, T.wide) }), ...men(P, t, LIST, DAY), ...soft(NEAR)]) },
    { a: T.wide, b: T.night, ...sq, cam: (u) => ({ x: L(0.35, -0.10, u), z: L(0.2, -0.3, u), y: L(0, 0.15, u), yaw: L(0.8, -0.4, u) }), focus: { dist: 10.4, k: 1.2 }, over: (c, api, t) => birds(c, K, t, { n: 4, y: 420, v: 90, x0: -30, s: 9, from: T.wide, seed: 3, col: 'rgba(60,56,56,0.7)' }), under: (c, api, t) => haze(c, api, t),
      cast: (t) => together([him(t, { say: says(t, T.wide, T.night - 0.4) }), ...men(P, t, LIST, DAY), back(P, 'villager3', [5.9, 1.75], { grade: wool(DAY, 'c') })]) },
    { a: T.night, b: T.go, ...nq, x: 0.5, cam: (u) => ({ x: L(-0.25, 0.20, u), z: L(0, 0.9, io(u)), yaw: L(-0.6, 0.6, u) }), focus: { dist: 10, k: 0.9 }, under: lamps, cast: (t) => together([him(t, { say: reads(t) || says(t, T.night + 2.2, T.go) }), ...men(P, t, [['villager2', 0, 12.6, 1.35, null, 'a'], ['villager1', 1, 13.4, -2.6, null, 'b']], byNight(NIGHT), { shadow: 0.25 })]) },
    { a: T.go, b: T.call, ...sq, x: 0.4, cam: (u) => ({ x: L(-0.20, 0.25, u), z: L(0.8, -0.1, io(u)), y: L(0, 0.2, u), yaw: L(-0.6, 0.6, u) }), focus: { dist: 11, k: 0.9 }, under: (c, api, t) => haze(c, api, t), cast: (t) => together([him(t, { say: reads(t, 0.30) || says(t, T.go, T.call - 0.6, 0.32) }), ...men(P, t, LEAVE, DAY)]) },
    { a: T.call, b: T.ears, ...sq, cam: (u) => ({ x: L(0.30, 0.05, io(u)), z: L(0.4, 1.1, io(u)), yaw: L(0.6, -0.2, io(u)) }), focus: { dist: 10.4, k: 1.1 }, under: (c, api, t) => haze(c, api, t), cast: (t) => together([him(t, { say: says(t, T.call + 0.4, T.ears) }), ...men(P, t, [['villager1', 1, 8.4, -1.98, null, 'b'], ['villager2', 0, 8.9, 1.55, null, 'a']], DAY)]) },
    { a: T.ears, b: T.cloak, ...sq, cam: (u) => ({ x: L(-0.10, 0.08, u), z: L(0, 0.35, io(u)), yaw: L(-0.4, 0.4, u) }), focus: { dist: 5.0, k: 1.5 }, under: (c, api, t) => haze(c, api, t), cast: (t) => together([him(t, { spot: [10.4, 0.05], say: says(t, T.ears, T.cloak, 0.30) }), ears([4.7, -1.12], said('أصابعهم') - 0.55, 'd', true), ears([5.3, 1.28], said('أصابعهم') + 0.05)]) },
    { a: T.cloak, b: T.open, ...sq, cam: (u) => ({ x: L(0.12, -0.05, u), z: L(0.1, 0.45, io(u)), yaw: L(0.5, -0.3, u) }), focus: { dist: 4.6, k: 1.5 }, under: (c, api, t) => haze(c, api, t), cast: (t) => together([him(t, { spot: [10.4, -1.15], say: says(t, T.cloak, T.open - 0.6, 0.25) }), ears([7.2, -2.15], undefined, 'd', true), P.man('cloak1', 'cover', [4.6, 0.72], { from: said('بثيابهم') - 0.55 })]) },
    { a: T.open, b: T.high, ...sq, cam: (u) => ({ x: L(-0.30, 0.10, u), z: L(-0.2, 0.7, io(u)), y: L(0.25, 0.10, u), yaw: L(-0.8, 0.2, u) }), over: (c, api, t) => birds(c, K, t, { n: 5, y: 400, v: 84, x0: -30, s: 9, from: T.open, seed: 5, col: 'rgba(60,56,56,0.7)' }), under: (c, api, t) => haze(c, api, t), cast: (t) => together([him(t, { spot: [9.6, 0.05], say: reads(t) || says(t, T.open, T.high) }), ...men(P, t, [['villager3', 0, 19.5, 2.9, null, 'c'], ['villager1', 1, 18.6, -3.4, null, 'b']], DAY)]) },
    { a: T.high, b: T.lane, ...sq, cam: (u) => aim(F.sets.nuh_day, 'q1', F.sets.nuh_day.spot('q1', 9.6, 0.05).map((v, i) => v + (i === 2 ? 0.8 : 0)), L(640, 600, io(u)), 850, { x: L(0.70, 0.30, io(u)), z: L(1.8, 2.9, io(u)), y: L(-0.35, -0.25, u) }), focus: { dist: 7.4, k: 1.6 }, under: (c, api, t) => haze(c, api, t), cast: (t) => [him(t, { spot: [9.6, 0.05], say: (reads(t) || says(t, T.high, T.lane)) * 1.2 })] },
    { a: T.lane, b: T.still, ...ln, x: 0.5, cam: (u) => ({ x: L(0.20, -0.10, u), z: L(0, 1.3, io(u)), yaw: L(0.5, -0.2, u) }), focus: { dist: 13, k: 0.8 }, under: lamps, cast: (t) => [light('nuh', [13.0, -0.55], { tilt: 0.02 * Math.sin(t * 1.3), say: 0.45 * (reads(t) || says(t, T.lane, T.still)) })] },
    { a: T.still, b: T.end, ...nq, x: 0.5, cam: (u) => ({ x: L(0.30, -0.15, u), z: L(1.5, 0, io(u)), y: L(-0.05, 0.25, u), yaw: L(0.6, -0.4, u) }), focus: { dist: 9.5, k: 0.9 }, under: lamps, cast: (t) => [him(t, { spot: [9.6, -0.2] })] },
    { a: T.end, b: dur + 1, ...nq, x: 0.6, cam: (u, t) => { const e = io(pr(t, T.end, dur)); return { x: L(0.10, -0.15, e), z: L(0.2, -0.2, e), y: L(0.2, 0.45, e), yaw: L(-0.6, 0.3, e), pitch: L(2.5, 5.0, e) }; }, under: lamps, cast: (t) => [him(t, { spot: [8.6, 1.78] })] },
  ];
  for (const s of shots) Object.defineProperty(s, 'layers', { get: () => order(F.sets[s.set].layers(s.id)) });
  F = await film(K, D, { base: D.base3d, sets: { nuh_day: ['c1', 'q1'], nuh_night: ['q1', 'l1'] }, shots });
}

export default {
  style: 'story', setup, draw: (c, t) => F.draw(c, t), empty: (t) => F.empty(t),
  hookRegion: { top: 250, bottom: 690 }, hookBias: 0.12, endRegion: { top: 220, bottom: 1180 }, endBias: 0.2,
  scrim: 0.22, hookScrim: 0.05, hookShimmer: 0, vignette: 0.26, grain: 0.02,
};
