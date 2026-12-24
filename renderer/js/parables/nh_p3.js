// Nuh, Part 3 «بناء السفينة» (11:36-39) as a 3D film. Places: pipeline/plates3d/nuh_yard.py by its hours: nuh_yard_eve.py (the plain, the timber), _keel, _ribs,
// _planks, _whole (the same place, the ship further on). The men: pipeline/plates3d/people_nuh.py (the chiefs of Part 2).
// LOOK: ordinary wide earth with some grass #b98a5c, fresh wood #a8733f, dust #d8bd92; evening, then cool morning to noon and late day. His light is the only blue.
// PICTURE RULES: Nuh (peace be upon him) is only the blue labelled light: no hand, no shadow. No tool and no plank ever moves by itself: the tools lie, the ship
// advances by cuts. The hull is always cut by the frame: no source gives its shape or its size. 11:36-37 is what was revealed to him: the picture stays calm, and
// nothing happens at «بأعيننا ووحينا»; no picture for the drowning or the punishment. The chiefs («من كبراء قومه») mock with the body only, turned to the hull,
// never at his light, and go on; they are ordinary men, cut or soft.
// Every time comes from render_data (recited words, the marks of the narration, cards).
//
// SHOTS   cover   the ribs of the hull on the plain, his light before them
//   eve    11:36                    the wide plain in the evening, his light alone; one slow approach, nothing changes
//   wood   11:37 «واصنع الفلك»        timber, nails and an adze, lying; his light behind them
//   calm   «ولا تخاطبني ...»          the same evening, his light near, the wide sky; nothing changes
//   keel   «فامتثل أمر ربه»           hard cut: morning: the keel and the first ribs
//   ribs   «وجعل يصنع الفلك»          hard cut: all the ribs
//   planks 11:38 «ويصنع الفلك»        hard cut, noon: planks and nails, half way up
//   pass   «وكلما مر عليه ملأ ...»     the chiefs stand at the hull, point at it and laugh
//   answer «قال إن تسخروا منا ...»     hard cut, late: the hull is whole; his light before it; the chiefs go on their way
//   stands 11:39                    one long quiet view along the hull to the open plain
//   end card                        the same picture
import { film, light, onWords, talk } from '../story3d.js';
import { people } from '../people3d.js';
import { birds, goer, together, wool } from './nh_town.js';
import { aim, real, toScene } from './nh_ship.js';

let F, K;

async function setup(K_, D) {
  K = K_;
  const L = K.lerp, io = K.ease.inOutSine, P = K.prog, ss = K.sstep, dur = D.duration, N = D.narration, Q = D.quran, end = (q) => q.words[q.words.length - 1].e, mid = (a, b) => (a + b) / 2, own = real(K);
  const T = { eve: K.card('hook').end + 0.15, wood: mid(end(Q[0]), Q[1].words[0].s), calm: Q[1].words[4].s - 0.06, keel: mid(end(Q[1]), N[0].start), ribs: N[0].marks[3][1] - 0.08, planks: Q[2].words[0].s - 0.10, pass: Q[2].words[2].s - 0.06, mock: Q[2].words[8].s,
    answer: Q[2].words[10].s - 0.10, go: Q[2].words[14].s, stands: mid(end(Q[2]), Q[3].words[0].s), out: K.card('outro').start };
  if (K.told?.length === 8) { const V = K.told, at = toScene(K), w = (n, i) => V[n].marks[i][1]; Object.assign(T, { wood: at(mid(V[1].end, V[2].start)), calm: at(mid(V[2].end, V[3].start)), mock: at(w(5, 7)), answer: at(mid(V[5].end, V[6].start)), stands: at(mid(V[6].end, V[7].start)) }); }
  // his light speaks with the recited words of 11:38, on YouTube with the two sentences that tell them (11:38 from «إن تسخروا», 11:39)
  const says = (t) => 0.35 * (K.told?.length === 8 ? Math.max(talk(K, own(t), K.told[6].marks[3][1], K.told[6].end), talk(K, own(t), K.told[7].start, K.told[7].end)) : onWords(Q[2].words, t, 10));
  const O = (n, id, k) => ({ set: `nuh_yard_${n}`, id, grade: k, drift: 0.0010 }), st = (n) => F.sets[`nuh_yard_${n}`];
  const EVE = { sat: 1.00, con: 0.28, expo: 1.06, tint: [1.02, 1, 0.98] }, DAY = { sat: 1.00, con: 0.28, expo: 1.06, tint: [1.01, 1, 0.99] };
  // dust that the wind carries low over the ground, far and wide; a lighter breath near the lens
  const drifts = (c, api, t, k = 1, col = '226,200,162') => { const v = own(t); c.save(); for (let i = 0; i < 16; i++) { const L0 = 9 + 6 * K.rnd(i, 21), q = v / L0 + K.rnd(i, 22), cyc = Math.floor(q), u = q - cyc, a = 7 + 26 * K.rnd(i + cyc * 5, 23), r = (K.rnd(i + cyc * 3, 24) - 0.5) * a * 0.9 + (u - 0.5) * 7, p = api.project(api.spot(a, r)); if (p.z < 2) continue; const R = p.k * (1.2 + 1.8 * K.rnd(i, 25)), g = c.createRadialGradient(0, 0, 0, 0, 0, R);
    g.addColorStop(0, `rgba(${col},${(0.20 * k * Math.sin(Math.PI * u) ** 1.5).toFixed(3)})`); g.addColorStop(1, `rgba(${col},0)`); c.save(); c.translate(p.x, p.y - 0.10 * p.k); c.scale(1, 0.20); c.fillStyle = g; c.fillRect(-R, -R, 2 * R, 2 * R); c.restore(); } c.restore(); };
  // motes in the air near the lens, slow, soft
  const motes = (c, t, k = 1, col = '255,236,204') => { const v = own(t); c.save(); for (let i = 0; i < 34; i++) { const x = ((K.rnd(i, 31) + v * (0.010 + 0.016 * K.rnd(i, 32))) % 1) * 1180 - 50, y = 300 + 1500 * K.rnd(i, 33) + 26 * Math.sin(v * 0.6 + i), r = 1.2 + 2.6 * K.rnd(i, 34) ** 2; c.fillStyle = `rgba(${col},${(0.22 * k * (0.5 + 0.5 * Math.sin(v * 0.9 + i * 2.1))).toFixed(3)})`; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } c.restore(); };
  const air = (k = 1, o = {}) => (c, api, t) => { drifts(c, api, t, k); if (o.birds) birds(c, K, own(t), o.birds); }, over = (k = 1) => (c, api, t) => motes(c, t, k);
  const him = (spot, t, o = {}) => light('nuh', spot, { tilt: 0.012 * Math.sin(own(t) * 1.1), ...o });

  // ---- the chiefs: [man, metres ahead, metres to the right]
  // they stand left of his light and point left, at the hull behind them: never towards him
  // two of them in the cloth of Part 2; a third, in the first one's drawing and other cloth, is always cut by the frame: nobody counts them
  const G = { sat: 1.02, con: 0.30, expo: 1.04, tint: [1.02, 1, 0.97] }, TWO = { grade: wool(G, 'b') }, THIRD = { grade: wool(G, 'c') };
  const men = await people(K, ['elder1:stand,turn,point', 'elder2:stand,turn,laugh'], { grade: G, sun: [-0.46, 0.70, -0.54], base: D.basePeople });
  const PASS = [[9.7, -1.30], [10.6, -0.55], [10.9, -3.05]], GO = [[12.5, -2.95], [13.6, -2.1], [13.9, -5.25]];

  const YARD = [8.6, 1.35], WHOLE = [13.0, 0.9], SIDE = [12.4, 3.1], CLOSE = [9.6, 0.2];
  const shots = [
    { a: 0, b: T.eve, ...O('ribs', 'r1', DAY), cam: (u) => ({ x: L(0.35, -0.25, u), z: L(0.5, 0.1, io(u)), yaw: L(-3.2, -4.4, u), pitch: L(0.6, 0.2, u), zoom: 1.04 }), under: air(0.8), over: over(0.8), cast: (t) => [him([10.0, 0.75], t)] },
    { a: T.eve, b: T.wood, ...O('eve', 'e1', EVE), cam: (u) => ({ x: L(-0.22, 0.34, u), y: L(0.02, 0.12, io(u)), z: L(0.3, 2.0, u), yaw: L(-1.2, 1.2, u), pitch: L(-0.6, -1.6, u), zoom: L(1.03, 1.10, u) }), under: air(1.1, { birds: { n: 5, y: 470, x0: -60, v: 62, s: 8, from: own(T.eve) } }), over: over(1), cast: (t) => [him(CLOSE, t)] },
    { a: T.wood, b: T.calm, ...O('eve', 'e2', EVE), cam: (u) => ({ x: L(-0.10, 0.30, io(u)), y: L(0.10, 0, u), z: L(0.05, 0.40, u), yaw: L(-0.8, 2.0, io(u)), pitch: L(-2.4, -1.0, io(u)), zoom: 1.03 }), focus: { dist: 4.8, k: 1.0 }, under: air(0.8), over: over(1), cast: (t) => [him([9.6, 1.05], t)] },
    { a: T.calm, b: T.keel, ...O('eve', 'e1', EVE), cam: (u) => { const c = { x: L(0.55, -0.35, u), y: L(-0.10, 0.20, u), z: L(1.8, 0.6, u), zoom: L(1.34, 1.20, u) }; return aim(st('eve'), 'e1', c, over_(CLOSE, 'eve', 'e1', 0.9), L(640, 500, u), L(890, 860, u)); }, under: air(1), over: over(1), cast: (t) => [him(CLOSE, t)] },
    { a: T.keel, b: T.ribs, ...O('keel', 'k1', DAY), cam: (u) => ({ x: L(-0.15, 0.15, u), z: L(0, 0.6, u), yaw: L(-0.6, 0.8, u), pitch: L(-0.4, 0, u) }), under: air(0.8), over: over(0.7), cast: (t) => [him([10.5, -1.6], t)] },
    { a: T.ribs, b: T.planks, ...O('ribs', 'r1', DAY), cam: (u) => ({ x: L(-0.3, 0.45, u), z: L(0.3, 1.1, u), yaw: L(3.6, 5.6, u), pitch: L(0.4, 1.2, u), zoom: 1.06 }), under: air(0.8), over: over(0.7), cast: (t) => [him([10.5, 2.6], t)] },
    { a: T.planks, b: T.pass, ...O('planks', 'p1', DAY), cam: (u) => ({ x: L(0.2, 0.05, u), z: L(0.3, 0.8, u), yaw: L(3.0, 2.2, u), pitch: L(-1.2, -1.4, u), zoom: 1.06 }), under: air(0.6), over: over(0.7), cast: (t) => [him(YARD, t)] },
    { a: T.pass, b: T.answer, ...O('planks', 'p1', DAY), cam: (u) => ({ x: L(0.12, 0.0, u), z: L(-0.1, 0.5, io(u)), yaw: L(-1.0, -0.6, io(u)), pitch: L(0.2, 0.4, u) }), under: air(0.6), over: over(0.7),
      cast: (t) => together([men.man('elder1', 'stand', PASS[2], THIRD), men.man('elder2', 'laugh', PASS[1], { ...TWO, from: T.mock - 0.2, to: T.answer + 9 }), men.man('elder1', 'point', PASS[0], { from: T.mock - 1.3, to: T.answer + 9 }), him(YARD, t)]) },
    { a: T.answer, b: T.stands, ...O('whole', 'w1', DAY), cam: (u) => ({ x: L(-0.35, 0.30, u), z: L(0.2, 1.7, io(u)), yaw: L(-3.6, -1.4, io(u)), pitch: L(-0.6, -0.2, u), zoom: L(1.04, 1.14, u) }), under: air(0.9), over: over(0.8),
      cast: (t) => { const go = (man, i, d, o) => goer(men, man, GO[i], { t: own(t) - own(T.go), goes: d, ...o }); return together([go('elder1', 2, 0.1, THIRD), go('elder2', 1, 0.8, TWO), go('elder1', 0, 0.4), him(WHOLE, t, { say: says(t) })]); } },
    // his light is at the side when the end card comes
    { a: T.stands, b: dur + 1, ...O('whole', 'w1', DAY), cam: (u, t) => { const e = P(t, T.stands, T.out + 0.5), g = P(t, T.out, dur), o = io(P(t, T.out - 2.8, T.out + 0.1)); const c = { x: L(0.45, -0.35, e), y: L(-0.05, 0.12, e), z: L(1.9, 0.5, e) + 0.3 * g, zoom: L(1.20, 1.08, io(e)) }; return aim(st('whole'), 'w1', c, over_(SIDE, 'whole', 'w1', 0.9), L(L(640, 760, io(e)), 890, o), L(900, 905, e)); }, under: air(1, { birds: { n: 4, y: 360, x0: 1200, v: -58, s: 8, from: own(T.stands) + 2, seed: 3 } }), over: over(0.9), cast: (t) => [him(SIDE, t, { say: K.told ? says(t) : 0 })] },
  ];
  function over_(spot, n, id, h) { const p = st(n).spot(id, ...spot); return [p[0], p[1], p[2] + h]; }
  F = await film(K, D, { base: D.base3d, sets: { nuh_yard_eve: ['e1', 'e2'], nuh_yard_keel: ['k1'], nuh_yard_ribs: ['r1'], nuh_yard_planks: ['p1'], nuh_yard_whole: ['w1'] }, shots });
}

export default {
  style: 'story', setup, draw: (c, t) => F.draw(c, t), empty: (t) => F.empty(t),
  hookRegion: { top: 250, bottom: 690 }, hookBias: 0.12, endRegion: { top: 220, bottom: 1180 }, endBias: 0.2,
  scrim: 0.20, hookShimmer: 0, hookScrim: 0.5, hookLabel: '#ffeec2', vignette: 0.22, grain: 0.02,
};
