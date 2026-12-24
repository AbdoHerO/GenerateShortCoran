// Nuh, Part 2 «جواب القوم» (11:27-33) as a 3D film. Places: pipeline/plates3d/nuh_late.py (nuh_town.py): the settlement of Part 1 in the late
// afternoon: the steps of the long house, the bare ground before them, the low wall in the shade of a tree. Men: pipeline/plates3d/people_nuh.py.
// LOOK: warm low sun from the left, long shadows, earth #b98a5c, the open plain behind; his light is the only blue.
// PICTURE RULES: Nuh (peace be upon him) is only the blue labelled light: no person, no shadow of a person, no footprint. «رؤساء الكفر من قومه» are
// ordinary faceless men in better cloth who stand higher; the picture never agrees with what they say: his light stays calm, bright and where it is.
// The believers: simple men who sit near him, only from behind, soft and cut by the frame: their number is never shown, and they have nothing weak or ugly.
// For the punishment they ask for there is no picture; at «يأتيكم به الله إن شاء» the picture is the calm plain and his light, and nothing changes.
// Every time comes from the marks of the narration and the words of the recitation (render_data).
//
// SHOTS   cover   his light on the bare ground, the steps and the long house
//   chiefs 11:27 «فقال رؤساء الكفر من قومه»   men in better cloth on the steps
//   down   «فكيف أوحي إليك من دوننا»           wider: they stand above, he below
//   ask    11:29 «لا أسألكم ... مالا»          from the steps: his light alone on the bare ground, nothing beside it
//   reward «ولكن ثواب نصحي لكم على الله وحده»  nearer, the wide sky; nothing changes
//   weak   «وكأنهم طلبوا منه طرد المؤمنين»      simple men sit near his light, soft, from behind
//   stay   «وليس من شأني أن أطرد المؤمنين»      nearer: he stays with them
//   between 11:32 «قالوا يا نوح»               the two sides and the space between them
//   dare   «فأتنا بما تعدنا»                   the chiefs, nearer
//   behind «إن كنت من الصادقين»                over their shoulders: his light has not moved back (the reel only)
//   answer 11:33 «قال إنما يأتيكم به الله»       his light before the open plain, one long quiet view
//   last   «بمعجزين»                           the whole place, still
//   end card                                  the evening sky over the plain, his light below
import { film, light, onWords, talk } from '../story3d.js';
import { people } from '../people3d.js';
import { aim, band, birds, dust, mirrored, order, speech, together, back, wool, LATE } from './nh_town.js';

let F, K;

async function setup(K_, D) {
  K = K_;
  const L = K.lerp, io = K.ease.inOutSine, pr = K.prog, ss = K.sstep, dur = D.duration, { rec, said } = speech(K, D), hook = K.card('hook').end, out = K.card('outro').start;
  const Q = rec.flatMap((q) => q.words), at = (v, i, x, d = 0) => (rec.length ? rec.find((q) => q.verse === v).words[i].s : said(x)) - d;      // recited (the reel) or told (YouTube)
  const T = { chiefs: hook + 0.12, down: said('فكيف') - 0.12, ask: said('قال نوح عليه') - 0.35, reward: said('ولكن ثواب') - 0.12, weak: said('وكأنهم') - 0.35, stay: said('وليس من') - 0.35,
    between: at('11:32', 0, 'قالوا', 0.35), dare: at('11:32', 6, 'ولم يردوا', 0.12), behind: rec.length ? at('11:32', 9, '', 0.12) : said('قال نوح لقومه') - 0.20, answer: at('11:33', 0, 'قال نوح لقومه', 0.20), last: at('11:33', 8, 'ولستم', 0.10), end: out - 0.50 };
  T.over = rec.length ? 1e9 : said('ولهذا عدلوا') - 0.30; const over = (t) => ss(T.over, T.over + 2.6, t);      // YouTube: «ولهذا عدلوا» is said of the chiefs: the picture stays with them, and goes on to the one who speaks
  const P = await people(K, ['elder1:stand,talk,turn', 'elder2:stand', 'seated1:sit', 'seated2:sit'], { grade: LATE, sun: [0.78, 0.46, -0.40], base: D.basePeople });
  const st = () => F.sets.nuh_late, haze = (c, api, t, q = [2, 4, 0.2], o = {}) => dust(c, K, api, t, { at: q, t0: -4, t1: dur, n: 110, spread: [8, 5], rise: 0.35, wind: 0.8, size: 0.9, a: 0.10, life: 5, col: '244,208,164', ...o });
  const t1 = { set: 'nuh_late', id: 't1', grade: LATE }, w1 = { set: 'nuh_late', id: 'w1', grade: LATE }, u1 = { set: 'nuh_late', id: 'u1', grade: { ...LATE, soft: ['far', 'houses', 'gear'] } };      // the tree stands between two houses: all soft edges last, no white line at the wall
  const air = (c) => band(c, 0.60, [172, 184, 208]);                                                            // the open sky deeper above than at the horizon, behind the figures: as over the steps
  const says = (t, a, b, k = 0.42) => k * talk(K, t, a, b), him = (id, spot, t, o = {}) => light('nuh', spot, { tilt: 0.02 * Math.sin(t * 1.3), ...o });
  const YOU = [8.4, -1.35], OUT = [11.0, 0.15], SHADE = [9.4, 0.35];                                            // where he stands: before the steps, seen from the steps, by the low wall

  // ---- the chiefs on the steps: a point of step k (0 the lowest, 4 the terrace) of nuh_town.py
  const step = (x, k) => [x, 9.2 - (4 - k) * 0.36 + (k === 4 ? 0.42 : 0.10), st().groundZ('t1', 5.6, 9.2) - 0.02 + (k + 1) * 0.19];
  const PLACE = { elder1: [4.35, 4], elder2: [5.55, 3], third: [6.80, 4] }, chief = (man, action, o = {}) => P.man(man, action, { at: step(...PLACE[man]) }, o);
  const third = () => mirrored(P.man('elder1', 'stand', { at: step(...PLACE.third) }, { grade: wool(LATE, 'c') }));                  // the third chief: the drawing of the first one turned over, in another cloth
  const chiefs = (t, a = {}) => [third(), chief('elder1', ...(a.elder1 || ['stand'])), chief('elder2', (a.elder2 || ['stand'])[0], { grade: wool(LATE, 'b'), ...(a.elder2 || [])[1] })];
  const one = (q) => back(P, 'elder1', q, { blur: 8, grade: wool(LATE, 'c') });                                                      // one more of them, soft and cut by the frame: nobody counts them
  const on = (man, up) => { const [x, y, z] = step(...PLACE[man]); return [x, y, z + up]; };
  // ---- the simple men by the wall: from behind, near the lens, soft, cut by the frame
  const sits = (t, list, o = {}) => list.map(([man, a, r, b, k, turned]) => { const f = P.man(man, 'sit', [a, r], { blur: b, shade: 0.80, grade: wool(LATE, k), ...o }); return turned ? mirrored(f) : f; });

  const shots = [
    { a: 0, b: T.chiefs, ...t1, cam: (u) => ({ x: L(-0.10, 0.10, io(u)), z: L(0, 0.6, io(u)), yaw: L(-1.9, -2.3, io(u)), pitch: L(1.8, 1.2, io(u)) }), focus: { dist: 8.4, k: 1.2 }, over: (c) => band(c, 0.8, [196, 184, 190]), under: (c, api, t) => haze(c, api, t), cast: (t) => together([...chiefs(t), him('t1', YOU, t)]) },
    { a: T.chiefs, b: T.down, ...t1, cam: (u) => aim(st(), 't1', on('elder2', 0.55), L(655, 640, io(u)), 860, { x: L(0.30, 0.05, io(u)), z: L(1.8, 2.6, io(u)), y: L(-0.15, -0.05, u) }), focus: { dist: 9.4, k: 1.3 }, under: (c, api, t) => haze(c, api, t), cast: (t) => together([...chiefs(t, { elder1: ['talk', { from: said('إنك لست') - 0.35, to: T.down }] }), one([5.8, 1.62])]) },
    { a: T.down, b: T.ask, ...t1, cam: (u) => ({ x: L(0.15, -0.20, u), z: L(0.3, -0.1, u), yaw: L(-1.2, -2.2, u) }), focus: { dist: 9, k: 1.0 }, under: (c, api, t) => haze(c, api, t), cast: (t) => together([...chiefs(t, { elder1: ['talk', { from: T.down - 3, to: T.ask - 0.9 }] }), him('t1', YOU, t)]) },
    { a: T.ask, b: T.reward, ...w1, cam: (u) => ({ x: L(-0.25, 0.25, u), z: L(-0.2, 1.0, io(u)), yaw: L(-0.6, 0.6, u) }), focus: { dist: 9.6, k: 1.0 }, over: (c, api, t) => birds(c, K, t, { n: 5, y: 430, v: 70, x0: 40, s: 9, from: T.ask, seed: 2, col: 'rgba(80,56,48,0.7)' }), under: (c, api, t) => air(c) || haze(c, api, t, [0, -4, 0.2]), cast: (t) => [him('w1', OUT, t, { say: says(t, T.ask + 0.4, T.reward) })] },
    { a: T.reward, b: T.weak, ...w1, cam: (u) => aim(st(), 'w1', st().spot('w1', ...OUT).map((v, i) => v + (i === 2 ? 0.8 : 0)), L(600, 560, io(u)), 890, { x: L(-0.55, -0.20, io(u)), z: L(2.4, 3.2, io(u)), y: L(-0.25, -0.10, u) }), focus: { dist: 6.8, k: 1.6 }, under: (c, api, t) => air(c) || haze(c, api, t, [0, -4, 0.2]), cast: (t) => [him('w1', OUT, t, { say: says(t, T.reward, T.weak - 0.5) })] },
    { a: T.weak, b: T.stay, ...u1, cam: (u) => ({ x: L(-0.20, 0.15, u), z: L(0, 0.5, io(u)), yaw: L(-0.5, 0.4, u) }), focus: { dist: 9.4, k: 1.8 }, under: (c, api, t) => air(c) || haze(c, api, t, [-6, 2, 0.2]), cast: (t) => together([him('u1', SHADE, t), ...sits(t, [['seated2', 6.95, -1.97, 5, 'c', true], ['seated1', 6.45, -1.61, 5, undefined, true], ['seated2', 5.85, -1.23, 6, 'b', true], ['seated1', 5.40, -1.31, 7, 'd', true], ['seated2', 4.95, -1.39, 8, 'c', true], ['seated1', 4.45, -1.42, 10, 'b', true], ['seated1', 7.15, 2.01, 5, 'b', false], ['seated2', 6.65, 1.64, 5, 'd', false], ['seated1', 6.05, 1.25, 6, 'c', false], ['seated2', 5.55, 1.33, 7, undefined, false], ['seated1', 5.10, 1.41, 8, 'd', false], ['seated2', 4.65, 1.46, 10, 'c', false]])]) },
    { a: T.stay, b: T.between, ...u1, cam: (u) => aim(st(), 'u1', st().spot('u1', ...SHADE).map((v, i) => v + (i === 2 ? 0.8 : 0)), L(500, 540, io(u)), 880, { x: L(0.35, 0.10, io(u)), z: L(1.5, 2.3, io(u)) }), focus: { dist: 7.4, k: 2.0 }, under: (c, api, t) => air(c) || haze(c, api, t, [-6, 2, 0.2]), cast: (t) => together([him('u1', SHADE, t, { say: says(t, T.stay + 0.3, T.between - 0.6) }), ...sits(t, [['seated2', 8.40, -1.49, 5, 'c', true], ['seated1', 7.90, -1.15, 5, undefined, true], ['seated2', 7.30, -0.80, 6, 'b', true], ['seated1', 6.85, -0.89, 7, 'd', true], ['seated2', 6.40, -0.97, 8, 'c', true], ['seated1', 5.90, -1.00, 10, 'b', true], ['seated1', 8.60, 2.42, 5, 'b', false], ['seated2', 8.10, 2.04, 5, 'd', false], ['seated1', 7.50, 1.64, 6, 'c', false], ['seated2', 7.00, 1.69, 7, undefined, false], ['seated1', 6.55, 1.75, 8, 'd', false], ['seated2', 6.10, 1.77, 10, 'c', false]])]) },
    { a: T.between, b: T.dare, ...t1, cam: (u) => ({ x: L(-0.15, 0.15, u), z: L(0, 0.5, io(u)), yaw: L(-2.2, -1.6, u) }), focus: { dist: 9, k: 0.9 }, under: (c, api, t) => haze(c, api, t), cast: (t) => together([...chiefs(t, { elder1: ['talk', { from: T.between + 0.2, to: T.dare - 0.3 }] }), him('t1', YOU, t)]) },
    { a: T.dare, b: T.behind, ...t1, cam: (u, t) => aim(st(), 't1', on('elder2', 0.60).map((v, i) => L(v, on('elder1', 0.60)[i], over(t))), L(L(690, 670, io(u)), 500, over(t)), 850, { x: L(-0.30, 0.0, io(u)), z: L(2.2, 2.9, io(u)) + 0.5 * over(t), y: L(-0.10, 0, u) }), focus: { dist: 9.4, k: 1.3 }, under: (c, api, t) => haze(c, api, t), cast: (t) => together([...chiefs(t, { elder1: ['talk', { from: rec.length ? T.dare : T.over + 0.4, to: T.behind }] }), one([5.9, 1.30 + 0.14 * over(t)])]) },
    { a: T.behind, b: T.answer, ...w1, cam: (u) => ({ x: L(0.25, -0.15, u), z: L(-0.3, 0.3, io(u)), y: L(0.10, 0, u), yaw: L(0.7, -0.4, u) }), focus: { dist: 9.6, k: 1.1 }, under: (c, api, t) => air(c) || haze(c, api, t, [0, -4, 0.2]), cast: (t) => together([him('w1', OUT, t), back(P, 'elder1', [3.6, 1.24], { blur: 6 })]) },
    { a: T.answer, b: T.last, ...w1, cam: (u) => ({ x: L(-0.20, 0.25, u), z: L(0.9, 1.9, io(u)), yaw: L(-0.4, 0.5, u) }), focus: { dist: 8.4, k: 1.2 }, over: (c, api, t) => birds(c, K, t, { n: 4, y: 400, v: 64, x0: 20, s: 9, from: T.answer, seed: 6, col: 'rgba(80,56,48,0.7)' }), under: (c, api, t) => air(c) || haze(c, api, t, [0, -4, 0.2]), cast: (t) => [him('w1', OUT, t, { say: rec.length ? 0.4 * onWords(Q, t, 13) : says(t, T.answer + 0.2, T.last) })] },
    { a: T.last, b: T.end, ...t1, cam: (u) => ({ x: L(0.25, -0.10, u), z: L(0.5, -0.1, io(u)), y: L(0, 0.25, u), yaw: L(-1.6, -2.2, u) }), focus: { dist: 9, k: 0.8 }, under: (c, api, t) => haze(c, api, t), cast: (t) => together([...chiefs(t), him('t1', YOU, t, { say: rec.length ? 0.4 * onWords(Q, t, 13) : says(t, T.last, T.end - 0.6) })]) },
    { a: T.end, b: dur + 1, ...w1, x: 0.5, cam: (u, t) => { const e = io(pr(t, T.end, dur)); return { x: L(0.10, -0.15, e), z: L(0.3, -0.2, e), y: L(0.1, 0.4, e), yaw: L(-0.5, 0.3, e), pitch: L(2.0, 4.2, e) }; }, over: (c, api, t) => birds(c, K, t, { n: 5, y: 1000, v: 60, x0: 60, s: 8, from: T.end, seed: 9, col: 'rgba(80,56,48,0.6)' }), under: (c, api, t) => air(c) || haze(c, api, t, [0, -4, 0.2]), cast: (t) => [him('w1', [8.6, 1.78], t)] },
  ];
  for (const s of shots) Object.defineProperty(s, 'layers', { get: () => order(F.sets[s.set].layers(s.id)) });
  F = await film(K, D, { base: D.base3d, sets: { nuh_late: ['t1', 'w1', 'u1'] }, shots });
}

export default {
  style: 'story', setup, draw: (c, t) => F.draw(c, t), empty: (t) => F.empty(t),
  hookRegion: { top: 250, bottom: 690 }, hookBias: 0.12, endRegion: { top: 220, bottom: 1180 }, endBias: 0.2,
  scrim: 0.22, hookScrim: 0.05, hookShimmer: 0, vignette: 0.26, grain: 0.02,
};
