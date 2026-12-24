// Ibrahim, Part 2 «الشمس تغيب أيضا» (6:78-79) as a 3D film. The same open ground as Part 1 (ib_hills.py): night, first light, day, dusk, night.
// LOOK: night #0f1b2e, first light #c9b3a0 over grey hills, day #dfe6ea with pale sand, dusk #d99a6c over dark hills. His light is the only blue.
// PICTURE RULES: Ibrahim (peace be upon him) is only the blue labelled light: no person, no shadow of a person. It is a debate with his people; the men sit
// round the lamp and listen in every shot of the sun; his light stays where it stands among them, never turns, moves or bows towards the sun, and no ray,
// halo or glow of the sun is drawn, least of all on him. The sun is a small soft disc that comes up and goes down behind the hills by itself, in time with the
// words. At 6:79 the film only opens on the wide land and the sky as they are; nothing for Allah, no act is pictured. No idol, nobody prays or prostrates.
// At the end the sky is empty and stays empty. Every time comes from the words (render_data).
//
// SHOTS   cover   west, dusk: the sun low over the hills, his light and the men
//   talk   «المقام مقام مناظرة»          night, from the side: he speaks to the men round the lamp
//   grey   «وبيان بطلان»                 east: the first light, the same men
//   rise   6:78                          east: the sun comes up over the saddle of the hills
//   great  «هذا أكبر»                    day: his light among the men
//   set    «فلما أفلت»                   west, dusk: the sun goes behind the hills
//   say    «قال يا قوم»                  nearer: he speaks to his people
//   free   «إني بريء»                    from the side, night: he and the men (the reel)
//   wide   6:79                          west, night: the wide land and the empty sky
//   last   «حنيفا»                       east, night: his light steady among the men
//   end card                             the empty sky over the hills
import { film, light, onWords, talk } from '../story3d.js';
import { people } from '../people3d.js';
import { aim, band, birds, dust, together } from './yn_town.js';
import { speech } from './nh_town.js';
import { DAWN, DAY, DUSK, HIM, NIGHT, drawn, lamps, round, skies, sun } from './ib_land.js';

let F, K;
const SETS = { night: 'ib_night', dawn: 'ib_dawn', day: 'ib_day', dusk: 'ib_dusk' }, GRADES = { night: NIGHT, dawn: DAWN, day: DAY, dusk: DUSK };

async function setup(K_, D) {
  K = K_;
  const L = K.lerp, io = K.ease.inOutSine, pr = K.prog, ss = K.sstep, dur = D.duration, { rec, said } = speech(K, D), hook = K.card('hook').end, out = K.card('outro').start;
  const Q = rec.flatMap((q) => q.words), word = (v, i) => rec.find((q) => (q.verse || q.key || '') === v).words[i].s;
  const at = (v, i, x, d = 0) => (rec.length ? word(v, i) : said(x)) - d;                          // recited (the reel) or told (YouTube)
  const T = { talk: hook + 0.12, grey: said('وبيان بطلان') - 0.12, rise: at('6:78', 0, 'فلما رأى الشمس', 0.30), great: at('6:78', 4, 'قال لقومه: هذا ربي', 0.10), set: at('6:78', 9, 'فلما غابت', 0.25), say: at('6:78', 11, 'قال لقومه', 0.04), wide: at('6:79', 0, 'فهو الذي خلق', 0.12), end: out - 0.50 };
  if (!rec.length) { T.rise = said('فلما رأى الشمس', -0.7); T.set = said('فلما غابت', -0.75); T.say = said('، قال لقومه', 0.6); }         // short sentences there: the sun gets the pauses round them too
  T.free = rec.length ? word('6:78', 14) + 0.9 : said('إني توج') + 1.9; T.last = rec.length ? word('6:79', 7) - 0.15 : said('مقبلا عليه') - 0.12;
  const P = await people(K, ['seated1:sit', 'seated3:sit', ...[1, 2, 3, 4, 5, 6].map((n) => `hearer${n}:stand,stir`)], { grade: DAY, sun: [0.34, 0.62, -0.72], base: D.basePeople });
  const him = (t, o = {}) => light('ibrahim', 0, { at: HIM, tilt: 0.02 * Math.sin(t * 1.3), ...o }), st = (h) => F.sets[SETS[h]], head = (h, id) => [HIM[0], HIM[1], st(h).groundZ(id, ...HIM) + 0.9];
  // his light swells on his own words only (see Part 1): not on the narrator, not on As-Sa'di, not on «فلما رأى» or «فلما أفلت»
  const film_ = (v) => { const w = K.warp, i = Math.max(1, w.findIndex(([a], k) => k && v <= a)), [a0, f0] = w[i - 1], [a1, f1] = w[i]; return f0 + (v - a0) * (f1 - f0) / (a1 - a0); }, quote = (i, a) => [speech({ ...K, told: [K.told[i]], warp: K.warp }, D).said(a), film_(K.told[i].end)];
  const OWN = rec.length ? [[5, 8], [12, 28]] : [quote(1, 'هذا ربي'), quote(3, 'إني توج')], own = (t, k = 0.38) => k * Math.max(...OWN.map(([a, b]) => (rec.length ? onWords(Q, t, a, b) : 1.1 * talk(K, t, a, b))));
  const look = (h, id, sx, sy, base) => aim(st(h), id, head(h, id), sx, sy, base), on = (h, id) => ({ set: SETS[h], id, grade: GRADES[h], drift: 0.0005 });
  const cast = (h, id, stirs) => (t) => together([him(t, { say: own(t) }), ...round(P, st(h), id, h, stirs)]);
  const motes = { night: '150,160,190', dawn: '226,206,190', day: '240,232,214', dusk: '240,190,150' }, air = (h) => (c, api, t) => { if (h === 'night') lamps(c, api, t); dust(c, K, api, t, { at: [0, 0.5, 0.1], t0: -4, t1: dur, n: 60, spread: [7, 5], rise: 0.25, wind: 0.5, size: 0.8, a: 0.06, life: 5, col: motes[h] }); };

  // the sun: up over the saddle in the east, down behind the right shoulder of the western hill; one slow way each, bound to the words
  const up = (c, api, t) => { const u = (t - T.rise - 0.5) / (T.great - T.rise + 1.4); sun(c, api, L(178.0, 178.9, u), L(0.2, 4.2, Math.max(0, u)), [255, 238, 212]); };
  const down = (c, api, t) => { const u = (t - T.set) / (T.say - 0.05 - T.set); if (u < 1.2) sun(c, api, L(9.6, 10.6, u), L(3.3, 1.45, u), [255, 224, 176]); }, low = (c, api, t) => sun(c, api, L(9.0, 9.2, t / hook), L(4.9, 4.5, t / hook), [255, 224, 176]);
  const flock = (from, seed) => (c, api, t) => birds(c, K, t, { n: 5, y: 430, v: 84, x0: -30, s: 9, from, seed, col: 'rgba(66,58,60,0.65)' });

  // the sun comes and goes, his light never does: a change of view is a cut. Only first light turns into day in a dissolve: the camera stands still in it, so his light keeps
  // its place, its size and its strength while the hour changes round it; then the camera goes nearer. The end card goes on in the same view, so its cut is not seen
  const calm = rec.length ? 1 : 2, turn = 0.6 * calm, near = (t) => io(pr(t, T.great + turn, L(T.great + turn, T.set, 0.9)));      // YouTube runs the film twice as fast here (yt_rate): the dissolve keeps its length
  const early = (u) => ({ x: L(0.20, -0.05, u), z: L(0, 0.6, io(u)), yaw: L(-3.6, -3.0, io(u)), pitch: L(-0.6, 0.3, io(u)) });
  const shots = [
    { a: 0, b: T.talk, ...on('dusk', 'w'), sky: low, cam: (u) => ({ x: L(-0.25, 0.05, u), z: L(-0.3, 0.6, io(u)), yaw: L(0.4, 0.8, io(u)) }), focus: { dist: 11, k: 0.8 }, under: air('dusk'), over: (c, api, t) => band(c, 0.5 * (1 - ss(hook - 0.6, hook, t)), [200, 150, 120]), cast: cast('dusk', 'w') },
    { a: T.talk, b: T.grey, ...on('night', 'c'), cam: (u) => look('night', 'c', L(720, 660, io(u)), 860, { x: L(-0.30, 0.15, u), z: L(0, 1.1, io(u)) }), focus: { dist: 6.0, k: 1.3 }, under: air('night'), cast: cast('night', 'c', { 7: [T.talk + 1.6, T.grey + 1] }) },
    { a: T.grey, b: T.rise, ...on('dawn', 'e'), cam: (u) => look('dawn', 'e', L(335, 365, io(u)), 850, { x: L(0.25, 0.05, u), z: L(0.9, 1.5, io(u)), zoom: 1.10 }), focus: { dist: 8.2, k: 1.1 }, under: air('dawn'), cast: cast('dawn', 'e', { 0: [T.grey + 0.5, T.rise + 1] }) },
    { a: T.rise, b: T.great, ...on('dawn', 'e'), sky: up, cam: early, focus: { dist: 10, k: 0.7 }, under: air('dawn'), cast: cast('dawn', 'e') },
    { a: T.great, b: T.set, ...on('day', 'e'), x: turn, cam: (u, t) => { const k = near(t), A = early(1), B = look('day', 'e', L(345, 375, io(u)), 860, { x: L(0.30, 0.0, u), z: L(0.9, 1.7, io(u)), zoom: 1.12 }), m = (q, d = 0) => L(A[q] ?? d, B[q] ?? d, k); return { x: m('x'), y: m('y'), z: m('z'), yaw: m('yaw'), pitch: m('pitch'), zoom: m('zoom', 1) }; }, focus: (u, t) => ({ dist: L(10, 8, near(t)), k: L(0.7, 1.2, near(t)) }), under: air('day'), over: flock(T.great, 3), cast: cast('day', 'e', { 4: [T.great + 0.8, T.set + 1] }) },
    { a: T.set, b: T.say, ...on('dusk', 'w'), sky: down, cam: (u) => ({ x: L(0.20, 0.0, u), z: L(0.3, 0.8, io(u)), yaw: L(-0.4, -0.7, io(u)), zoom: 1.10 }), focus: { dist: 11, k: 0.7 }, under: air('dusk'), cast: cast('dusk', 'w') },
    { a: T.say, b: T.free, ...on('dusk', 'w'), cam: (u) => look('dusk', 'w', L(620, 590, io(u)), 860, { x: L(0.30, 0.05, u), z: L(1.4, 2.3, io(u)), zoom: 1.20 }), focus: { dist: 8.6, k: 1.3 }, under: air('dusk'), cast: cast('dusk', 'w', { 1: [T.say + 0.6, T.free + 1] }) },
    { a: T.free, b: T.wide, ...on('night', 'c'), cam: (u) => look('night', 'c', L(600, 680, io(u)), rec.length ? 850 : 815, { x: L(0.25, -0.20, u), z: L(1.3, 0.5, io(u)) - (rec.length ? 0 : 0.45) }), focus: { dist: 5.6, k: 1.4 }, under: air('night'), cast: cast('night', 'c', { 0: [T.free + 0.9, T.wide + 1] }) },
    { a: T.wide, b: T.last, ...on('night', 'w'), cam: (u) => ({ x: L(0.10, 0.35, u), z: L(1.0, -0.2, io(u)), y: L(-0.05, 0.25, u), yaw: L(-1.0, 4.6, io(u)), pitch: L(-0.8, 1.6, io(u)) }), focus: { dist: 14, k: 0.5 }, under: air('night'), cast: cast('night', 'w') },
    { a: T.last, b: T.end, ...on('night', 'e'), cam: (u) => ({ x: L(0.25, 0.0, u), z: L(0.9, 0.4, io(u)), y: L(-0.05, 0.15, u), yaw: L(-4.6, -2.6, io(u)), pitch: L(-1.0, 1.0, io(u)) }), focus: { dist: 10, k: 0.7 }, under: air('night'), cast: cast('night', 'e', { 6: [T.last + 1.0, T.end + 1] }) },
    { a: T.end, b: dur + 1, ...on('night', 'e'), cam: (u, t) => { const e = io(pr(t, T.end, dur)); return { x: L(0.0, -0.15, e), z: L(0.4, 0, e), y: L(0.15, 0.4, e), yaw: L(-2.6, -0.8, e), pitch: L(1.0, 3.4, e) }; }, focus: { dist: 10, k: 0.7 }, under: air('night'), cast: cast('night', 'e', { 6: [T.last + 1.0, T.end + 1] }) },
  ];
  skies(shots, (s) => F.sets[s.set]);
  F = await film(K, D, { base: D.base3d, sets: { ib_night: ['w', 'e', 'c'], ib_dawn: ['e'], ib_day: ['e'], ib_dusk: ['w'] }, shots });
}

export default {
  style: 'story', setup, draw: (c, t) => drawn(F, c, t), empty: (t) => F.empty(t),
  hookRegion: { top: 250, bottom: 690 }, hookBias: 0.12, endRegion: { top: 220, bottom: 1180 }, endBias: 0.2,
  scrim: 0.22, hookScrimUp: true, hookScrim: 0.46, hookScrimCol: '46,18,22', hookLabel: '#ffeec2', hookShimmer: 0, vignette: 0.26, grain: 0.02,
};
