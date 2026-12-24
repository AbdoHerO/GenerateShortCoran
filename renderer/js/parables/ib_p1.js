// Ibrahim, Part 1 «حوار تحت النجوم» (6:76-77) as a 3D film. Place: pipeline/plates3d/ib_night.py (ib_hills.py): open land with low rocky hills at the edge of
// a small settlement; the houses of pale stone are far, an old low wall stands beside the open ground. Men: people_nuh.py (seated) in other wool.
// LOOK: deep night, sky #0f1b2e, sand #6b5a47; the only warm light is a small clay lamp on the ground and one far window. His light is the only blue.
// PICTURE RULES: Ibrahim (peace be upon him) is only the blue labelled light: no person, no shadow of a person. «هذا ربي» is a debate with his people, to
// bind them to tawhid; the narrator says so before the words, and the picture supports it: the men sit round the lamp and listen in every shot of the star
// and the moon; his light stays where it stands among them, it never turns, moves or bows towards the star or the moon, and nothing from the sky falls on it.
// The star is one small quiet point, the moon a plain disc without a halo; each goes down behind the hills by itself, in time with the words. At the end the
// sky is empty and stays empty. Nothing for Allah: at the name «ربي» the picture goes on as it is. No idol, nobody prays or prostrates. Every time comes
// from the words (render_data).
//
// SHOTS   cover   west: his light and a few men under a sky with one star
//   dark   6:76 «فلما أظلم»              from the side: the small lamp, the men, the old wall
//   debate «ناظر قومه»                   east: the faces of the men who listen to him
//   star   «وكانوا يعبدون النجوم», 6:76   west: the star over the hill, slowly going down; the men sit below it
//   say    «قال هذا ربي»                 from the side, nearer: he speaks to them
//   set    «فلما أفل»                    west: the star goes behind the hill
//   love   «لا أحب الآفلين»              nearer: his light among the men, no star in the sky
//   moon   6:77                          east: the moon comes up over the saddle of the hills
//   set2   «فلما أفل»                    west: the moon goes behind the hills
//   ask    «لئن لم يهدني ربي»            from the side, a long quiet move towards him
//   ask2   «من القوم الضالين»            east, nearer: he and the men
//   worth  «المعبود لا بد»               from the side: he speaks, they listen
//   last   «فأما الذي يمضي»              west: the empty sky, his light steady among the men
//   end card                             the empty sky over the hills
import { film, light, onWords, talk } from '../story3d.js';
import { people } from '../people3d.js';
import { aim, band, dust, together } from './yn_town.js';
import { speech } from './nh_town.js';
import { HIM, NIGHT, drawn, lamps, moon, round, skies, star } from './ib_land.js';

let F, K;

async function setup(K_, D) {
  K = K_;
  const L = K.lerp, io = K.ease.inOutSine, pr = K.prog, ss = K.sstep, dur = D.duration, { rec, said } = speech(K, D), hook = K.card('hook').end, out = K.card('outro').start;
  const Q = rec.flatMap((q) => q.words), word = (v, i) => rec.find((q) => (q.verse || q.key || '') === v).words[i].s;
  const at = (v, i, x, d = 0) => (rec.length ? word(v, i) : said(x)) - d;                                    // recited (the reel) or told (YouTube)
  const T = { dark: hook + 0.12, debate: said('ناظر قومه') - 0.12, star: said('وكانوا يعبدون') - 0.12, say: at('6:76', 6, 'فقال -مستدرجا', 0.10), set: at('6:76', 9, 'فلما غاب الكوكب', 0.20), love: at('6:76', 11, 'قال: لا أحب', 0.06),
    moon: at('6:77', 0, 'فلما رأى إبراهيم القمر', 0.34), set2: at('6:77', 7, 'فافتقر غاية', rec.length ? 0.20 : 2.85), ask: at('6:77', 9, 'فافتقر غاية', 0.06), ask2: at('6:77', 14, 'إن لم يهده', 0.12), worth: said('المعبود لا بد') - 0.40, last: said('فأما الذي يمضي') - 0.12, end: out - 0.50 };
  // set2 on YouTube: a second before «فلما غاب», the last words of that sentence; the moon is down in the pause before «فافتقر»
  const P = await people(K, ['seated1:sit,listen', 'seated2:sit,listen'], { grade: NIGHT, sun: null, base: D.basePeople });
  const st = () => F.sets.ib_night, him = (t, o = {}) => light('ibrahim', 0, { at: HIM, tilt: 0.02 * Math.sin(t * 1.3), ...o }), head = () => [HIM[0], HIM[1], st().groundZ('w', ...HIM) + 0.9];
  const says = (t, a, b, k = 0.42) => k * talk(K, t, a, b), reads = (t, k = 0.38) => (rec.length ? k * onWords(Q, t) : 0), men = (id) => round(P, st(), id, 'night');
  const hisWords = (t, a, b) => (rec.length ? reads(t) || says(t, a, b) : 0);                                                     // on YouTube As-Sa'di tells of him there: his light does not speak
  const look = (id, sx, sy, base) => aim(st(), id, head(), sx, sy, base), at_ = (id) => ({ set: 'ib_night', id, grade: NIGHT, drift: 0.0005 }), air = (c, api, t) => { lamps(c, api, t); dust(c, K, api, t, { at: [0, 0.5, 0.1], t0: -4, t1: dur, n: 60, spread: [7, 5], rise: 0.25, wind: 0.5, size: 0.8, a: 0.05, life: 5, col: '150,160,190' }); };

  // the star from the first picture to its setting: one slow straight way down behind the right shoulder of the hill; the moon up in the east, down in the west
  const low1 = (t) => { const u = t / (T.love - 0.10); return [L(-14, -2.0, u), 10.8 - 6.95 * Math.pow(Math.max(0, u), 1.7)]; }, theStar = (c, api, t) => { if (t < T.love + 1) star(c, api, t, ...low1(t)); };
  const rise = (c, api, t) => moon(c, api, L(178.0, 178.9, pr(t, T.moon, T.set2)), L(0.3, 6.3, pr(t, T.moon + 0.3, T.set2))), sink = (c, api, t) => { const u = (t - T.set2) / (T.ask - 0.05 - T.set2); if (u < 1.3) moon(c, api, L(10.4, 11.8, u), L(5.0, 1.65, u)); };
  const cast = (id, f) => (t) => together([him(t, f(t)), ...men(id)]);

  const shots = [
    { a: 0, b: T.dark, ...at_('w'), sky: theStar, cam: (u) => ({ x: L(-0.25, 0.05, u), z: L(-0.3, 0.6, io(u)), yaw: L(-2.6, -2.0, io(u)) }), focus: { dist: 11, k: 0.8 }, under: air, over: (c, api, t) => band(c, 0.5 * (1 - ss(hook - 0.6, hook, t)), [150, 160, 190]), cast: cast('w', () => ({})) },
    { a: T.dark, b: T.debate, ...at_('c'), cam: (u) => look('c', L(700, 670, io(u)), 860, { x: L(-0.30, 0.10, u), z: L(-0.2, 0.7, io(u)) }), focus: { dist: 6.4, k: 1.3 }, under: air, cast: cast('c', () => ({})) },
    { a: T.debate, b: T.star, ...at_('e'), cam: (u) => look('e', L(330, 350, io(u)), 850, { x: L(0.25, -0.10, u), z: L(0.2, 1.0, io(u)), zoom: 1.10 }), focus: { dist: 9, k: 1.1 }, under: air, cast: cast('e', (t) => ({ say: says(t, T.debate, T.star) })) },
    { a: T.star, b: T.say, ...at_('w'), sky: theStar, cam: (u) => ({ x: L(0.25, -0.10, u), z: L(0.9, 0.1, io(u)), y: L(-0.10, 0.10, u), yaw: L(-3.2, -2.4, io(u)), pitch: L(-1.6, 1.4, io(u)) }), focus: { dist: 11, k: 0.7 }, under: air, cast: cast('w', (t) => ({ say: reads(t) })) },
    { a: T.say, b: T.set, ...at_('c'), cam: (u) => look('c', L(640, 620, io(u)), rec.length ? 840 : 815, { x: L(0.25, 0.05, u), z: L(1.0, 1.4, io(u)) - (rec.length ? 0 : 0.40), zoom: rec.length ? 1.06 : 1 }), focus: { dist: 5.2, k: 1.5 }, under: air, cast: cast('c', (t) => ({ say: reads(t) || says(t, T.say, T.set) })) },
    { a: T.set, b: T.love, ...at_('w'), sky: theStar, cam: (u) => ({ x: L(-0.10, 0.15, u), z: L(0.7, 1.2, io(u)), yaw: -2.6, pitch: L(0.6, 0.2, u), zoom: 1.14 }), focus: { dist: 11, k: 0.7 }, under: air, cast: cast('w', (t) => ({ say: 0.7 * reads(t) })) },
    { a: T.love, b: T.moon, ...at_('w'), cam: (u) => look('w', L(600, 575, io(u)), 860, { x: L(0.30, 0.05, u), z: L(1.3, 2.3, io(u)), zoom: 1.22 }), focus: { dist: 8.6, k: 1.3 }, under: air, cast: cast('w', (t) => ({ say: reads(t) || says(t, T.love, T.moon) })) },
    { a: T.moon, b: T.set2, ...at_('e'), sky: rise, cam: (u) => ({ x: L(0.20, -0.10, u), z: L(0, 0.7, io(u)), yaw: L(-3.6, -3.0, io(u)), pitch: L(-0.6, 0.6, io(u)) }), focus: { dist: 10, k: 0.7 }, under: air, cast: cast('e', (t) => ({ say: reads(t) || says(t, T.moon + 1.6, T.set2) })) },
    { a: T.set2, b: T.ask, ...at_('w'), sky: sink, cam: (u) => ({ x: L(0.20, 0.0, u), z: L(0.3, 0.9, io(u)), yaw: L(-0.6, -0.9, io(u)), zoom: 1.12 }), focus: { dist: 11, k: 0.7 }, under: air, cast: cast('w', (t) => ({ say: 0.7 * reads(t) })) },
    { a: T.ask, b: T.ask2, ...at_('c'), cam: (u) => look('c', L(720, 610, io(u)), 850, { x: L(-0.30, 0.10, io(u)), z: L(0.2, 1.4, io(u)) }), focus: { dist: 5.6, k: 1.4 }, under: air, cast: cast('c', (t) => ({ say: hisWords(t, T.ask, T.ask2) })) },
    { a: T.ask2, b: T.worth, ...at_('e'), cam: (u) => look('e', L(340, 365, io(u)), 860, { x: L(0.30, 0.0, u), z: L(1.0, 1.8, io(u)), zoom: 1.12 }), focus: { dist: 7.8, k: 1.3 }, under: air, cast: cast('e', (t) => ({ say: hisWords(t, T.ask2, T.worth - 0.6) })) },
    { a: T.worth, b: T.last, ...at_('c'), x: 0.5, cam: (u) => look('c', L(600, 660, io(u)), 860, { x: L(0.30, -0.25, io(u)), z: L(0.9, 0.3, io(u)) }), focus: { dist: 6.0, k: 1.3 }, under: air, cast: cast('c', (t) => ({ say: says(t, T.worth + 0.3, T.last, 0.36) })) },
    { a: T.last, b: T.end, ...at_('w'), cam: (u) => ({ x: L(0.25, -0.05, u), z: L(1.2, 0.3, io(u)), y: L(-0.05, 0.15, u), yaw: L(-3.0, -2.2, io(u)), pitch: L(-1.2, 1.2, io(u)) }), focus: { dist: 11, k: 0.7 }, under: air, cast: cast('w', (t) => ({ say: says(t, T.last, T.end - 1.0, 0.32) })) },
    { a: T.end, b: dur + 1, ...at_('w'), x: 0.6, cam: (u, t) => { const e = io(pr(t, T.end, dur)); return { x: L(-0.05, -0.20, e), z: L(0.3, -0.1, e), y: L(0.15, 0.4, e), yaw: L(-2.2, -7.4, e), pitch: L(1.2, 3.4, e) }; }, focus: { dist: 11, k: 0.7 }, under: air, cast: cast('w', () => ({})) },
  ];
  skies(shots, (s) => F.sets[s.set]);
  F = await film(K, D, { base: D.base3d, sets: { ib_night: ['w', 'e', 'c'] }, shots });
}

export default {
  style: 'story', setup, draw: (c, t) => drawn(F, c, t), empty: (t) => F.empty(t),
  hookRegion: { top: 250, bottom: 690 }, hookBias: 0.12, endRegion: { top: 220, bottom: 1180 }, endBias: 0.2,
  scrim: 0.22, hookScrim: 0.05, hookShimmer: 0, vignette: 0.26, grain: 0.02,
};
