// Nuh, Part 6 «سكون الماء» (11:44-47) as a 3D film. Places: pipeline/plates3d/nuh_flood.py (the ship on the water, Part 5), nuh_land_still.py (the mountain, the
// water high and still), nuh_land_dawn.py (the deck of the resting ship). Live water: ocean3d.js, nh_ship.js.
// LOOK: grey stillness after the rain, wet rock #6d655a, still water #3b4a50; then a pale first light. The blue light #6fc0ff is the only colour.
// PICTURE RULES: Nuh (peace be upon him) is only the blue labelled light. What Allah says to the earth and the sky has no picture of its own: the rain grows thin,
// the water is still. Nobody in the water, nothing floats, nothing lies on the wet rock. Al-Judi: a mountain like others, no name plate, no landmark. His son is
// never drawn. 11:45-47 is ONE quiet shot; from the first to the last word of the answer (11:46) the camera stands still and nothing in the picture changes.
// Every time comes from render_data (recited words, the marks of the narration, cards).
//
// SHOTS   cover   the hull on the shoulder of the mountain, from the water, below and far; one end is behind the rock
//   last   «وقال الله للأرض ...»          the ship on flat water: the last drops, their rings
//   down   «ونقص الماء ونضب»             a slope of rock: the edge of the water goes down, the rock it leaves is wet
//   rest   «ورست السفينة على جبل الجودي»   the hull rests on the mountain
//   deck   11:45-47                      his light on the deck, pale first light over the still water; one slow approach, then no move, then slowly back
//   end card                             the same picture
import { film, light, onWords, talk } from '../story3d.js';
import { WET, Z0, flood, rain, real, toScene } from './nh_ship.js';

let F, K;
const W0 = -26, HULL = -0.35, deckZ = (x) => HULL + 0.62 + 7.4 - 1.15 + 0.55 * Math.pow(Math.abs(x) / 21, 2.6);                 // nuh_land.py

async function setup(K_, D) {
  K = K_;
  const L = K.lerp, io = K.ease.inOutSine, P = K.prog, dur = D.duration, N = D.narration, Q = D.quran, end = (q) => q.words[q.words.length - 1].e, mid = (a, b) => (a + b) / 2, mk = (n, i) => N[n].marks[i][1], own = real(K);
  const T = { last: K.card('hook').end + 0.15, down: mk(0, 16) - 0.10, rest: mid(N[0].end, N[1].start), deck: mid(N[1].end, N[2].start), hold: mid(N[5].end, Q[0].words[0].s), plea: mid(end(Q[0]), Q[1].words[0].s), out: K.card('outro').start };
  if (K.told?.length === 11) { const V = K.told, at = toScene(K); T.hold = at(mid(V[5].end, V[6].start)); T.plea = at(mid(V[7].end, V[8].start)); }
  const O = (n) => F.sets[n];

  // ---- on the water: a low, long breath of the sea, the last rain
  const CALM = flood({ seed: 21, waves: [[84, 0.34, 0], [47, 0.18, 20], [30, 0.09, -25]], chop: 0.20 }), now = (t) => 120 + own(t);
  const ride = (t) => { const r = CALM.ride(now(t), 0); return { x: 0, z: r.z, roll: r.pitch, pivot: [0, 0, 0] }; }, drops = (t) => 1 - 0.93 * K.ease.inOutSine(P(t, T.last, T.down - 0.6));
  const GREY = { ...WET, expo: 1.08 }, STILL = { sat: 1.05, con: 0.62, expo: 1.12, tint: [1.0, 1, 1.0] }, FIRST = { sat: 1.0, con: 0.30, expo: 1.06, tint: [1.01, 1, 1.0] };

  // ---- the still water below the mountain, W0 + level high
  const lake = flood({ seed: 33, waves: [[26, 0.030, 0], [15, 0.020, 30], [8.5, 0.012, -40]], chop: 0.10, wind: 215 }), far = flood({ seed: 5, waves: [[70, 0.12, 0], [44, 0.07, 25], [27, 0.04, -30]], chop: 0.08, wind: 200 });
  const GREYSKY = { sky: { dir: [-0.35, 0.80, 0.42], dark: '#4b585e', low: '#94a1a6', light: '#c2ced2', k: 0.30 }, deep: '#33434a', crest: '#5a7074', body: 0.3, mist: '#8b979b', haze: 0.0030, foamK: 0.12, ripple: 0.30, rain: 0 };
  const LOW = { ...GREYSKY, ripple: 0.14, mist: '#76838a', sky: { ...GREYSKY.sky, low: '#5b696f', light: '#718087' } };                       // seen flat, from far
  const DAWN = { sky: { dir: [0.10, -0.96, 0.10], dark: '#4d5666', low: '#b3a7a6', light: '#e6cdb6', k: 0.34 }, deep: '#35424c', crest: '#5d6d72', body: 0.3, mist: '#a59da0', haze: 0.0022, foamK: 0.06, ripple: 0.45, rain: 0 };
  const level = (t) => L(1.02, -0.05, P(t, T.down - 0.3, T.rest + 0.3));
  const base = (o) => ({ drift: 0.0012, ...o });

  // ---- on the deck
  const HIM = [-0.35, -3.0], spot = [HIM[0], HIM[1], deckZ(HIM[0])];
  const gloss = (c, api, p, a) => { const q = api.project(p), R = 1.5 * q.k, g = c.createRadialGradient(0, 0, 0, 0, 0, R); g.addColorStop(0, `rgba(150,210,255,${0.30 * a})`); g.addColorStop(0.5, `rgba(111,192,255,${0.12 * a})`); g.addColorStop(1, 'rgba(111,192,255,0)'); c.save(); c.translate(q.x, q.y); c.scale(0.8, 0.40); c.fillStyle = g; c.fillRect(-R, -R, 2 * R, 2 * R); c.restore(); };
  // thin mist that lies on the water far below and drifts, always the same
  const mist = (c, api, t, k = 1, z = W0, col = '222,214,212') => { const v = own(t), m = api.cam; c.save(); for (let i = 0; i < 9; i++) { const d = 260 + 90 * i, x = ((K.rnd(i, 41) + v * (0.0035 + 0.003 * K.rnd(i, 42))) % 1 - 0.5) * 1.6 * d, h = Math.hypot(m.f[0], m.f[1]), f = [m.f[0] / h, m.f[1] / h], p = api.project([m.p[0] + f[0] * d + f[1] * x, m.p[1] + f[1] * d - f[0] * x, z + 2]); if (p.z < 5) continue; const R = 60 * p.k, g = c.createRadialGradient(0, 0, 0, 0, 0, R), e = 1 - Math.abs(2 * ((K.rnd(i, 41) + v * (0.0035 + 0.003 * K.rnd(i, 42))) % 1) - 1); g.addColorStop(0, `rgba(${col},${(0.20 * k * Math.min(1, 3 * e)).toFixed(3)})`); g.addColorStop(1, `rgba(${col},0)`); c.save(); c.translate(p.x, p.y); c.scale(1, 0.10); c.fillStyle = g; c.fillRect(-R, -R, 2 * R, 2 * R); c.restore(); } c.restore(); };
  const say = (t) => 0.35 * (t < T.hold ? Math.max(talk(K, own(t), own(N[2].start), own(N[4].end))) : t < T.plea ? 0 : K.told ? talk(K, own(t), own(T.plea) + 6, own(T.out) - 0.8) : onWords(Q[1].words, t, 1));
  const path = (t) => { const a = io(P(t, T.deck, T.hold - 0.6)), b = io(P(t, T.plea, T.out + 0.6)), g = io(P(t, T.out, dur));                   // near, still, back
    return { x: L(L(0.15, -0.05, a), 0.10, b), z: L(L(-0.1, 1.7, a), 0.3, b) + 0.2 * g, zoom: L(L(1.0, 1.16, a), 1.02, b), yaw: L(L(-1.5, 0.4, a), -6.2, b), pitch: L(L(-0.2, -2.0, a), -0.4, b) }; };

  const shots = [
    base({ a: 0, b: T.last, set: 'nuh_land_still', id: 'm1', layers: ['water', 'land', 'ship'], grade: STILL, world: () => ({ z: -W0 }), water: (t) => far.at(own(t) + 60, LOW), cam: (u) => ({ x: L(-2, 2, u), z: L(0, 3, io(u)), yaw: L(0.4, -0.4, u), pitch: L(1.6, 1.8, u), zoom: 1.24 }), under: (c, api, t) => mist(c, api, t, 0.16, W0, '186,196,200') }),
    base({ a: T.last, b: T.down, set: 'nuh_flood', id: 'f1', layers: ['water', 'ship'], grade: GREY, move: (t) => ({ ship: ride(t) }), water: (t) => { const r = CALM.ride(now(t), 0), m = O('nuh_flood').meta('f1'); return CALM.at(now(t), { hull: { kind: 'nuh', x: 0, heading: 0, z: r.z + Z0, foam: 0.25, lean: { roll: r.pitch, r: m.r, pivot: -Z0 } }, foamK: 0.3, rain: drops(t) }); },
      cam: (u) => ({ x: L(-0.6, 0.6, u), y: L(-0.9, -1.2, io(u)), z: L(0, 2.4, io(u)), zoom: L(1.12, 1.20, io(u)), yaw: L(-3.4, -1.6, u), pitch: L(-3.0, -4.0, io(u)) }), over: (c, api, t) => rain(K, c, own(t), { k: 0.42 * drops(t), near: 0.5 }) }),
    base({ a: T.down, b: T.rest, set: 'nuh_land_still', id: 's1', layers: ['water', 'land', 'ship'], grade: STILL, world: (t) => ({ z: -W0 - level(t) }), water: (t) => lake.at(own(t) + 30, { ...GREYSKY, foamK: 0.4 }), cam: (u) => ({ x: L(-0.12, 0.12, u), y: L(0.05, 0, u), z: L(0, 0.35, io(u)), yaw: L(-0.8, 0.8, u), pitch: L(-1.2, -1.6, u), zoom: 1.03 }) }),
    base({ a: T.rest, b: T.deck, set: 'nuh_land_still', id: 'm1', layers: ['water', 'land', 'ship'], grade: STILL, world: () => ({ z: -W0 }), water: (t) => far.at(own(t) + 60, LOW), cam: (u) => ({ x: L(2, -1, u), z: L(4, 9, io(u)), yaw: L(-0.4, 0.5, u), pitch: L(2.6, 3.4, io(u)), zoom: L(1.42, 1.54, io(u)) }), under: (c, api, t) => mist(c, api, t, 0.16, W0, '186,196,200') }),
    base({ a: T.deck, b: dur + 1, set: 'nuh_land_dawn', id: 'd2', layers: ['water', 'land', 'ship'], grade: FIRST, world: () => ({ z: -W0 }), water: (t) => far.at(own(t) + 200, DAWN), focus: { dist: 7.6, k: 0.5 }, cam: (u, t) => path(t), under: (c, api, t) => { gloss(c, api, spot, 1 + 0.10 * Math.sin(own(t) * 1.3)); }, cast: (t) => [light('nuh', 0, { at: spot, tilt: 0.014 * Math.sin(own(t) * 1.1), say: say(t) })] }),
  ];
  F = await film(K, D, { base: D.base3d, sets: { nuh_flood: ['f1'], nuh_land_still: ['m1', 's1'], nuh_land_dawn: ['d2'] }, shots });
}

export default {
  style: 'story', setup, draw: (c, t) => F.draw(c, t), empty: (t) => F.empty(t),
  hookRegion: { top: 250, bottom: 690 }, hookBias: 0.12, endRegion: { top: 220, bottom: 1180 }, endBias: 0.2,
  scrim: 0.20, hookShimmer: 0, hookScrim: 0.4, vignette: 0.26, grain: 0.02,
};
