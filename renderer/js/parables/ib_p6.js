// Ibrahim, Part 6 «نار عظيمة» (21:68-70) as a 3D film: the open land of Parts 1 and 2, further out (ib_pyre.py: ib_open, ib_wood, ib_fire, ib_ember).
// LOOK: evening #4b4a63 over grey-brown land, then nightfall; the only warm colour is the fire (#ffc44a heart, #e8520a edges). His light is the only blue.
// PICTURE RULES: Ibrahim (peace be upon him) is only the blue labelled light. Nobody is seen thrown in: the film cuts from the wood that catches fire to the great
// fire with his light already in it, calm and whole. No machine, no building, no burning person. From before 21:69 until after its last word the picture stays the
// same: the fire neither shrinks nor changes colour, nothing cool, green or flowery comes. The men: soft backs, no joy, no torture. 21:70: night, embers, his light
// stands where it was (no departure is told in these verses). Nothing for Allah. Every time comes from the words (render_data).
//
// SHOTS   cover   the great fire from far, the soft backs of men, his light in it
//   talk   «لما بطلت حجتهم»              evening: his light and the men, no wood yet (ib_open: the same evening without the heap); at «عدلوا» they turn away
//   heap   «قالوا حرقوه»                 the men's backs before the heap of wood: only now, with their words
//   light  «وانصروا» / «فأشعلوا نارا»     low before the heap: the fire takes hold
//   fire   21:68 end - 21:69 (YouTube: from «فيها», before Allah's help is named)             the great fire from far, his light calm in it: one long shot, unchanged
//   near   «لم ينله فيها أذى»             the same, nearer (YouTube)
//   night  21:70                         the same place at night: embers, his light where it was
//   calm   «جعل الله خليله»              near, from the side: his light, the embers round it
//   end card                            the wide night again, sky behind the text, his light and the embers low in the picture, clear of the words
import { film, light } from '../story3d.js';
import { people } from '../people3d.js';
import { blaze } from '../fire3d.js';
import { NIGHT } from './ib_land.js';
import { aim, back, band, dust, goer, speech, together, wool } from './nh_town.js';

let F, K;
const O = 'ib_open', W = 'ib_wood', B = 'ib_fire', E = 'ib_ember', P0 = [30, 24];
const EVE = { sat: 1.06, con: 0.26, expo: 1.10, tint: [1.0, 1, 1.02] }, FIRE = { sat: 1.10, con: 0.28, expo: 1.06, tint: [1.02, 1, 1] };
const MEN = { ...EVE, sat: 1.0, expo: 0.62, tint: [0.96, 0.96, 1.08] }, DARK = { ...EVE, sat: 0.55, expo: 0.24, tint: [0.92, 0.94, 1.16] };                       // the men after sunset; their backs before the fire

// the great fire: [metres to the right, metres further away, size, moment of the loop, strength]; behind him and at his sides, low ones before him, none in front of his name
const REAR = [[-2.9, 1.7, 0.95, 0.10], [-1.5, 2.3, 1.18, 0.52], [0.3, 2.6, 1.30, 0.83], [1.9, 2.1, 1.12, 0.31], [3.1, 1.5, 0.90, 0.67], [-0.6, 1.5, 1.02, 0.22], [1.0, 1.4, 0.98, 0.94], [-3.9, 0.5, 0.62, 0.44], [4.0, 0.6, 0.60, 0.05], [-2.5, 0.4, 0.72, 0.76], [2.5, 0.3, 0.74, 0.38]];
const FRONT = [[-3.3, -1.0, 0.42, 0.60], [3.4, -1.1, 0.44, 0.15], [-1.95, -1.6, 0.26, 0.28], [2.0, -1.7, 0.25, 0.71], [-4.0, -2.0, 0.24, 0.90], [-2.7, -2.9, 0.17, 0.35], [-1.25, -3.3, 0.13, 0.05], [1.2, -3.4, 0.14, 0.55], [2.8, -2.8, 0.18, 0.82], [4.1, -1.9, 0.23, 0.48], [-0.66, -1.0, 0.14, 0.63], [0.60, -1.1, 0.13, 0.21]];

async function setup(K_, D) {
  K = K_;
  const L = K.lerp, io = K.ease.inOutSine, ss = K.sstep, pr = K.prog, dur = D.duration, { rec, said } = speech(K, D), hook = K.card('hook').end, out = K.card('outro').start, yt = !rec.length;
  const word = (v, i) => rec.find((q) => (q.verse || q.key || '') === v).words[i].s;
  const T = { talk: hook + 0.12, turn: said('عدلوا'), heap: yt ? said('وقالوا') - 0.15 : word('21:68', 0) - 0.15, light: yt ? said('فأش') - 0.35 : word('21:68', 2) + 0.95, fire: yt ? said('فيها') - 0.30 : word('21:68', 6) - 0.18, near: yt ? said('لم ينله') - 0.25 : null, night: yt ? said('وأراد القوم') - 0.75 : word('21:70', 0) - 0.90, calm: said('جعل الله') - 0.45, end: out - 0.25 };
  if (!yt) T.light = word('21:68', 3) - 0.12;
  // the clock on the wall: the YouTube version plays the film faster in places, the flames must not
  const w = K.warp, clock = (t) => { if (!w) return t; const i = Math.max(1, w.findIndex((q, k) => k && t <= q[1])), [a0, f0] = w[i - 1], [a1, f1] = w[i]; return a0 + (t - f0) * (a1 - a0) / (f1 - f0); };
  const P = await people(K, ['villager1:~turn', 'elder2:turn', 'villager3:turn'], { grade: MEN, sun: null, base: D.basePeople }), Z = await blaze(K);
  const st = (s) => F.sets[s], him = (t) => light('ibrahim', 0, { at: P0, tilt: 0.02 * Math.sin(t * 1.3) }), head = (s, id, q = P0, h = 0.9) => [q[0], q[1], st(s).groundZ(id, ...q) + h];
  const look = (s, id, sx, sy, base, q) => aim(st(s), id, head(s, id, q), sx, sy, base);
  // in the fire: no pool of blue light on the ground, nothing cool round him
  const inFire = (t) => ({ ...him(t), at: [...P0, st(B).groundZ('f', ...P0)], float: true });
  const haze = (c, api, t) => dust(c, K, api, t, { at: [32, 20, 0.2], t0: -4, t1: dur, n: 60, spread: [9, 8], rise: 0.3, wind: 0.6, size: 0.9, a: 0.07, life: 5, col: '196,184,196' });

  // the fire behind his light and before it
  const rear = (o = {}) => (c, api, t) => { const v = clock(t); Z.smoke(c, api, v, P0, { n: 14, rise: 12, size: 3.0, wind: 2.2, spread: 2.6, z0: 3.4, a: 0.16, col: '52,44,56' }); Z.shine(c, api, v, P0, { r: 13, a: 0.50, z: 1.8 }); Z.flames(c, api, v, REAR, P0, o); Z.sparks(c, api, v, P0, { n: 80 }); };
  const front = (o = {}) => (c, api, t) => { const v = clock(t); Z.flames(c, api, v, FRONT, P0, o); Z.shine(c, api, v, P0, { r: 9, a: 0.10, z: 1.2 }); };
  // the wood takes fire: low tongues at its foot first, then higher
  const CATCH = [[-1.9, -2.6, 0.40], [0.5, -3.0, 0.48], [2.2, -2.2, 0.42], [-0.7, -2.0, 0.70], [1.4, -1.3, 0.78], [-2.4, -0.6, 0.62], [0.2, -0.4, 0.95], [2.8, 0.2, 0.60], [-1.0, 0.8, 0.90], [1.4, 1.2, 0.85]];
  const kindle = (from, to) => (c, api, t) => { const v = clock(t), up = (i) => { const u = pr(t, L(from, to, 0.55 * i / CATCH.length), L(from, to, 0.55 + 0.45 * i / CATCH.length)); return u <= 0 ? 0 : 0.12 + 0.88 * io(u); }, k = io(pr(t, from, to)); Z.shine(c, api, v, P0, { r: 7, a: 0.55 * k, z: 0.9 }); Z.flames(c, api, v, CATCH, P0, { up }); Z.sparks(c, api, v, P0, { n: 50, a: 0.9 * k, rise: 5 }); };
  const embers = (n = 26) => (c, api, t) => { const v = clock(t); Z.shine(c, api, v, P0, { r: 6.5, a: 0.24, z: 0.1, flat: 0.45, col: [255, 92, 24] }); Z.smoke(c, api, v, P0, { n: 16, rise: 3.6, size: 0.9, wind: 1.3, spread: 3.0, a: 0.10, col: '120,124,150' }); Z.sparks(c, api, v, P0, { n, rise: 2.4, life: 3.4, size: 0.020, a: 0.75, spread: [3.4, 2.6] }); };

  // backs near the lens: dark; the fire behind them draws a thin warm edge on the side that is turned to it and on their heads
  const [RIM, RX] = K.mk(1400, 1100), [CUT, CX] = K.mk(1400, 1100);
  const rim = (side, a = 0.85) => (x, o) => { const w = 0.022 * o.ppm, src = x.canvas; for (const [q, dx, dy] of [[RX, 0, 0], [CX, -side * w, w * 0.55]]) { q.globalCompositeOperation = 'copy'; q.drawImage(src, dx, dy); } RX.globalCompositeOperation = 'destination-out'; RX.drawImage(CUT, 0, 0); RX.globalCompositeOperation = 'source-in'; RX.fillStyle = 'rgb(255,158,74)'; RX.fillRect(0, 0, 1400, 1100); x.globalCompositeOperation = 'source-atop'; x.globalAlpha = a; x.drawImage(RIM, 0, 0); x.globalAlpha = 1; };
  const BACKS = [['elder2', 5.6, -1.06, 6, 1, 'a'], ['villager3', 8.4, 1.50, 4, -1, 'c'], ['villager1', 11.2, -2.12, 3, 1, 'b'], ['elder2', 13.6, 2.35, 2, -1, 'd']], backs = (list, g = DARK, edge = true) => list.map(([man, a, r, blur, side, k]) => back(P, man, [a, r], { flip: man === 'villager1', blur, shade: 1, shadow: 0, grade: wool(g, k), ...(edge ? { lit: rim(side) } : {}) }));
  // evening: the men stand before him, then turn away towards the wood
  const HIM = [37.35, 18.35], hisLight = (t, o = {}) => light('ibrahim', 0, { at: HIM, tilt: 0.02 * Math.sin(t * 1.3), ...o });
  const FEW = [['villager3', 8.4, 0.98, 0.00, 'a'], ['elder2', 9.8, 1.92, 0.35, 'c'], ['villager1', 11.8, 2.66, 0.55, 'b', true]], few = (t) => FEW.map(([man, a, r, d, k, flip]) => goer(P, man, [a, r], { t, goes: T.turn + d, flip: !!flip, grade: wool(MEN, k), shadow: 0 }));

  const shots = [
    { a: 0, b: T.talk, set: B, id: 'f', grade: FIRE, drift: 0.0004, cam: (u) => look(B, 'f', 540, L(1012, 1000, io(u)), { x: L(-0.30, 0.05, u), z: L(0, 1.0, io(u)), zoom: 0.90 }), focus: { dist: 25, k: 0.7 }, under: rear(), over: (c, api, t) => { front()(c, api, t); band(c, 0.55 * (1 - ss(hook - 0.6, hook, t)), [120, 116, 140]); }, cast: (t) => [inFire(t), ...backs(BACKS)] },
    { a: T.talk, b: T.heap, set: O, id: 'm', grade: EVE, drift: 0.0006, cam: (u) => look(O, 'm', L(330, 300, io(u)), 900, { x: L(-0.25, 0.10, u), z: L(0, 0.9, io(u)) }, HIM), focus: { dist: 7.0, k: 0.9 }, under: haze, cast: (t) => together([hisLight(t), ...few(t)]) },
    // the camera goes in with the lens, not with its feet: more than 1.5 m towards the pile tears the crossing sticks of the plate
    { a: T.heap, b: T.light, set: W, id: 'm', grade: EVE, drift: 0.0006, cam: (u) => look(W, 'm', L(560, 520, io(u)), 900, { x: L(0.25, -0.15, u), z: L(0.3, 1.2, io(u)), zoom: L(1.50, 1.62, io(u)) }, P0), focus: { dist: 13, k: 1.0 }, under: haze, cast: () => backs([['villager3', 8.0, -0.92, 5, -1, 'c'], ['elder2', 9.6, 1.12, 3, -1, 'a']], { ...MEN, expo: 0.40 }, false) },
    { a: T.light, b: T.fire, set: W, id: 'w', grade: EVE, drift: 0.0006, cam: (u) => ({ x: L(0.20, -0.20, u), z: L(0.35, 1.2, io(u)), y: L(0, 0.10, u), yaw: L(-0.3, 0.3, io(u)), pitch: L(0.1, 0.9, io(u)) }), focus: { dist: 9.0, k: 1.0 }, under: haze, over: kindle(T.light + (yt ? 0.5 : 0.2), T.fire + 0.6), cast: () => [] },
    { a: T.fire, b: T.near ?? T.night, set: B, id: 'f', grade: FIRE, drift: 0.0004, cam: (u) => look(B, 'f', 540, L(985, 945, io(u)), { x: L(0.35, -0.25, u), z: L(0.4, yt ? 3.4 : 6.4, u * 0.6 + 0.4 * io(u)), zoom: 1.0 }), focus: { dist: 24, k: 0.7 }, under: rear(), over: front(), cast: (t) => [inFire(t), ...backs(BACKS)] },
    ...(T.near ? [{ a: T.near, b: T.night, set: B, id: 'f', grade: FIRE, drift: 0.0004, cam: (u) => look(B, 'f', L(560, 540, u), 930, { x: L(-0.8, 0.2, u), z: L(6.6, 8.4, io(u)), zoom: 1.30 }), focus: { dist: 18, k: 0.9 }, under: rear(), over: front(), cast: (t) => [inFire(t)] }] : []),
    { a: T.night, b: T.calm, set: E, id: 'f', x: 0.9, grade: NIGHT, drift: 0.0003, cam: (u) => look(E, 'f', 540, L(930, 950, io(u)), { x: L(-0.25, 0.30, u), z: L(yt ? 8.0 : 6.4, 4.6, io(u)), zoom: L(yt ? 1.25 : 1.05, 1.0, io(u)) }), focus: { dist: 22, k: 0.6 }, under: embers(), cast: (t) => [him(t)] },
    { a: T.calm, b: T.end, set: E, id: 'n', grade: NIGHT, drift: 0.0003, cam: (u) => look(E, 'n', L(600, 560, io(u)), 880, { x: L(0.40, -0.15, u), z: L(0.2, 1.8, io(u)) }), focus: { dist: 10.4, k: 1.2 }, under: embers(34), cast: (t) => [him(t)] },
    { a: T.end, b: dur + 1, set: E, id: 'f', grade: NIGHT, drift: 0.0003, cam: (u, t) => look(E, 'f', 540, L(1440, 1500, io(pr(t, T.end, dur))), { x: L(-0.15, 0.15, u), zoom: 1.34 }), focus: { dist: 22, k: 0.5 }, under: embers(), cast: (t) => [him(t)] },
  ];
  F = await film(K, D, { base: D.base3d, sets: { [O]: ['m'], [W]: ['m', 'w'], [B]: ['f'], [E]: ['f', 'n'] }, shots });
}

export default {
  style: 'story', setup, draw: (c, t) => F.draw(c, t), empty: (t) => F.empty(t),
  hookRegion: { top: 250, bottom: 690 }, hookBias: 0.12, endRegion: { top: 220, bottom: 1180 }, endBias: 0.2,
  scrim: 0.22, hookScrim: 0.05, hookShimmer: 0, vignette: 0.26, grain: 0.02,
};
