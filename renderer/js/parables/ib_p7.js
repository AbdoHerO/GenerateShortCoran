// Ibrahim, Part 7 «بناء الكعبة» (2:127-129) as a 3D film, the last part: a dry valley between bare mountains, clear morning (ib_vale.py: ib_vale1, 2, 3).
// LOOK: stone #b9a68a, sky #a7c1d0, dry brown mountains, long soft morning light from the right. The two lights are the only strong blue.
// PICTURE RULES: Ibrahim and Ismail (peace be upon them) are only two blue labelled lights, of one size: no age, no body, no hand. The House is only four low walls of plain
// stones at the stage of its foundations: no cloth, no door, no roof, no mosque, no pilgrims, no water, no stone set apart. Nobody lifts a stone and no stone moves: the
// walls are higher after each cut. 2:128-129 is one long quiet shot. «رسولا منهم»: the Prophet (peace and blessings be upon him) is never shown or hinted at; the
// picture stays on the valley, unchanged. Nothing for Allah. Every time comes from the words (render_data).
//
// SHOTS   cover   the two lights before the low walls
//   first  «حين رفع»                     from the right: the first row of stones
//   more   «وهما يدعوان الله»            from the left: the walls stand higher
//   ask    «ربنا تقبل منا»               the two lights before the walls, higher again
//   hear   «إنك أنت السميع»              the valley from above, the walls and the two lights small in it
//   long   2:128-129                     one long quiet shot from near to far
//   answer «فاستجاب الله لهما»           the valley in the morning, unchanged; after the last word the camera looks up to the sky: end card, the two lights below the words
import { film, light, onWords, talk } from '../story3d.js';
import { aim, band, birds, dust, speech } from './nh_town.js';

let F, K;
const ONE = 'ib_vale1', TWO = 'ib_vale2', THREE = 'ib_vale3', IB = [-0.25, -6.45], IS = [1.60, -6.70], MID = [0.68, -6.58];
const DAY = { sat: 1.06, con: 0.28, expo: 1.06, tint: [1.01, 1, 0.99] };

async function setup(K_, D) {
  K = K_;
  const L = K.lerp, io = K.ease.inOutSine, ss = K.sstep, pr = K.prog, dur = D.duration, { rec, said } = speech(K, D), hook = K.card('hook').end, out = K.card('outro').start, Q = rec.flatMap((q) => q.words);
  const first = rec.length ? Q[0].s : said('ربنا واجعلنا', 0), T = { first: hook + 0.12, more: said('وهما') - 0.15, ask: said('ربنا تقبل') - 0.35, hear: said('إنك أنت السميع') - 0.15, long: first - 0.45, answer: said('فاستجاب') - 0.50, up: out - 0.82 };
  const st = (s) => F.sets[s], look = (s, id, sx, sy, base, q = MID, h = 0.9) => aim(st(s), id, [q[0], q[1], st(s).groundZ(id, ...q) + h], sx, sy, base);
  const says = (t, a, b, k = 0.36) => k * talk(K, t, a, b), reads = (t, k = 0.32) => (rec.length ? k * onWords(Q, t) : 0);
  const two = (t, say = 0) => [light('ibrahim', 0, { at: IB, tilt: 0.02 * Math.sin(t * 1.3), say }), light('ismail', 0, { at: IS, tilt: 0.02 * Math.sin(t * 1.15 + 2), say })];
  // the shadows of small clouds go slowly over the valley floor and the feet of the mountains
  const clouds = (c, api, t) => {
    c.save(); c.globalCompositeOperation = 'multiply';
    for (const [x, y, r, k] of [[-60, 38, 26, 0.30], [10, 95, 34, 0.34], [70, 20, 22, 0.26], [-130, 120, 40, 0.34], [-20, -6, 13, 0.16], [120, 150, 44, 0.32], [-190, 60, 30, 0.30]]) {
      const X = x + 2.6 * t, w = ((X + 200) % 400) - 200, z = api.set.groundZ(api.id, 0, 0), p = api.project([w, y, z]), a = api.project([w, y - r * 0.6, z]), b = api.project([w, y + r * 0.6, z]); if (p.z < 6 || a.z < 3) continue;
      const R = p.k * r, h = Math.max(12, Math.abs(a.y - b.y) * 0.75), fade = Math.min(1, (200 - Math.abs(w)) / 40); c.save(); c.translate(p.x, p.y); c.scale(1, h / R); const g = c.createRadialGradient(0, 0, 0, 0, 0, R); g.addColorStop(0, `rgba(74,82,104,${k * fade})`); g.addColorStop(0.55, `rgba(74,82,104,${k * 0.7 * fade})`); g.addColorStop(1, 'rgba(74,82,104,0)'); c.fillStyle = g; c.fillRect(-R, -R, 2 * R, 2 * R); c.restore();
    }
    c.restore();
  };
  const air = (c, api, t) => { clouds(c, api, t); dust(c, K, api, t, { at: [0, -5, 0.2], t0: -5, t1: dur, n: 110, spread: [11, 7], rise: 0.35, wind: 0.8, size: 0.9, a: 0.09, life: 5.5, col: '240,226,200' }); };
  const flock = (from, seed, y = 400, v = 66) => (c, api, t) => birds(c, K, t, { n: 5, y, v, x0: -40, s: 9, from, seed, col: 'rgba(74,72,76,0.6)' });
  const on = (set, id) => ({ set, id, grade: DAY, drift: 0.0009, under: air });

  const shots = [
    { a: 0, b: T.first, ...on(THREE, 'c'), cam: (u) => look(THREE, 'c', 540, L(960, 950, io(u)), { x: L(-0.30, 0.10, u), z: L(0, 0.7, io(u)) }), focus: { dist: 9, k: 0.7 }, over: (c, api, t) => band(c, 0.55 * (1 - ss(hook - 0.6, hook, t)), [128, 140, 156]), cast: (t) => two(t) },
    { a: T.first, b: T.more, ...on(ONE, 'a'), cam: (u) => look(ONE, 'a', L(470, 500, io(u)), 900, { x: L(0.22, -0.20, u), z: L(0, 1.1, io(u)) }), focus: { dist: 8, k: 0.9 }, cast: (t) => two(t) },
    { a: T.more, b: T.ask, ...on(TWO, 'b'), cam: (u) => look(TWO, 'b', L(605, 585, io(u)), 900, { x: L(-0.20, 0.20, u), z: L(0, 1.1, io(u)) }), focus: { dist: 8, k: 0.9 }, over: flock(T.more, 3), cast: (t) => two(t, says(t, T.more + 0.3, T.ask - 0.4)) },
    { a: T.ask, b: T.hear, ...on(THREE, 'c'), cam: (u) => look(THREE, 'c', 540, 890, { x: L(0.35, 0.05, u), z: L(0.5, 1.3, io(u)) }), focus: { dist: 7.6, k: 1.2 }, cast: (t) => two(t, says(t, T.ask + 0.3, T.hear)) },
    { a: T.hear, b: T.long, ...on(THREE, 'e'), cam: (u) => look(THREE, 'e', L(630, 610, io(u)), 870, { x: L(-0.7, 1.1, io(u)), z: L(3.0, 6.0, io(u)), y: L(0.5, -0.4, io(u)) }), focus: { dist: 24, k: 0.4 }, over: flock(T.hear, 5, 330), cast: (t) => two(t, says(t, T.hear, T.long - 0.4)) },
    { a: T.long, b: T.answer, ...on(THREE, 'd'), cam: (u) => { const e = 0.5 * u + 0.5 * io(u); return look(THREE, 'd', L(545, 530, e), L(890, 905, e), { x: L(-0.8, 0.6, e), z: L(6.4, 0.3, e), y: L(-0.55, 0.5, e) }); }, focus: (u) => ({ dist: L(7.8, 14, u), k: 0.7 }), over: (c, api, t) => { flock(T.long + 6, 7, 360, 58)(c, api, t); flock(T.long + 24, 11, 420, 54)(c, api, t); }, cast: (t) => two(t, reads(t) || (rec.length ? 0 : says(t, T.long + 0.4, T.answer - 0.6, 0.26))) },
    { a: T.answer, b: dur + 1, ...on(THREE, 'e'), x: 0.8, cam: (u, t) => { const e = io(pr(t, T.answer, T.up)), k = io(pr(t, T.up, T.up + 2.1)), d = pr(t, T.up, dur); return look(THREE, 'e', L(600, 620, e) + 60 * k, L(850, 880, e) + 610 * k + 16 * d, { x: L(1.0, -0.8, e) + 0.8 * d, z: L(4.6, 1.0, e) * (1 - k), y: L(-0.4, 0.6, e) * (1 - k), zoom: 1 + 0.25 * k }); }, focus: { dist: 26, k: 0.4 }, over: flock(T.answer + 1.5, 13, 340, 60), cast: (t) => two(t) },
  ];
  F = await film(K, D, { base: D.base3d, sets: { [ONE]: ['a'], [TWO]: ['b'], [THREE]: ['c', 'd', 'e'] }, shots });
}

export default {
  style: 'story', setup, draw: (c, t) => F.draw(c, t), empty: (t) => F.empty(t),
  hookRegion: { top: 250, bottom: 690 }, hookBias: 0.12, endRegion: { top: 220, bottom: 1180 }, endBias: 0.2,
  scrim: 0.22, hookScrim: 0.05, hookShimmer: 0, vignette: 0.24, grain: 0.02,
};
