// Nuh, Part 5 «وسط الطوفان» (54:11-14, 11:42-43) as a 3D film. Places: pipeline/plates3d/nuh_rain.py (the plain in the rain), nuh_flood.py (the ship on the
// water, a far bare mountain); live sea, rain and springs: nh_ship.js.
// LOOK: heavy rain, high waves, dark blue-grey #22323d, foam #b9c6c8, wet earth #8d7a5c, wood #a8733f. The blue light #6fc0ff is the only colour.
// PICTURE RULES: Nuh (peace be upon him) is only the blue labelled light. His son is NEVER drawn: during the whole talk there is a far mountain, nobody on it.
// Nobody and nothing in the water, no hand, no cloth. The flood is rain, springs and waves (54:11-12, 11:42): no gale, no lightning; no gate, hole or beam in the
// sky; nothing special happens at the words about what Allah does («ففتحنا», «بأعيننا», «إن لم ينجه الله»): the picture stays as it was.
// Every time comes from render_data (recited words, narration pieces, marks, cards). p5_04 «ونادى نوح ابنه» has no marks: only its start and end are used.
//
// SHOTS   cover   the ship between the waves, cut by the frame, in the rain
//   rain   54:11                       the open plain, it rains hard from the first picture on
//   wells  54:12                       nearer to the ground: water wells up in many places, spreads, and the waters meet at «فالتقى الماء»
//   wood   54:13                       hard cut: planks and nails, the water at the wood; it lifts
//   sail   54:14                       the ship goes over the high water, calm and steady
//   call   «ونادى نوح ابنه ... اركب معنا»  on deck: his light at the rail, the far mountain beyond it
//   mount  «وكان في مكان ... من الغرق»     nearer to the mountain: bare rock in the rain, nobody on it
//   deny   «مكذبا لأبيه ...»               from the water: the ship in waves like hills
//   rock   «فلا يعصم أحدا، جبل ولا غيره ...» the words of the tafsir, not his: the far mountain again, the waves roll at its foot; his light is not in the picture
//   answer «فأجابه نوح: فآمن واركب»         on deck: his light, the camera comes near; only here and at «call» it speaks
//   wave   «وحال الموج بين نوح وابنه»       the rail and the mountain; one great wave rises between, and after it the mountain is not seen any more
//   «وأغرقنا المكذبين» and the end card    the same picture: rain on the empty water, his light at rest; nothing new happens
import { film, light, onWords, talk } from '../story3d.js';
import { ocean } from '../ocean3d.js';
import { WET, Z0, aim, boil, deckZ, flood, patter, rain, real, toScene, veil } from './nh_ship.js';

let F, K;

async function setup(K_, D) {
  K = K_;
  const L = K.lerp, io = K.ease.inOutSine, P = K.prog, ss = K.sstep, dur = D.duration, N = D.narration, Q = D.quran, end = (q) => q.words[q.words.length - 1].e, mid = (a, b) => (a + b) / 2, own = real(K);
  const T = { rain: K.card('hook').end + 0.15, wells: mid(end(Q[0]), Q[1].words[0].s), meet: Q[1].words[3].s, wood: mid(end(Q[1]), Q[2].words[0].s), sail: mid(end(Q[2]), Q[3].words[0].s), call: mid(end(Q[3]), N[0].start), mount: mid(N[1].end, N[2].start),
    deny: mid(N[3].end, N[4].start), rock: mid(N[4].end, N[5].start), answer: mid(N[5].end, N[6].start), wave: mid(N[7].end, N[8].start), out: K.card('outro').start };
  if (K.told?.length === N.length + 3) { const V = K.told, at = toScene(K), w = (n, i) => V[n].marks[i][1]; Object.assign(T, { wells: at(mid(V[0].end, V[1].start)), meet: at(w(1, 5) - 0.1), wood: at(mid(V[1].end, V[2].start)), sail: at(w(2, 11) - 0.1) }); }
  T.off = T.wave + 2.9;                                                         // the great wave hides the mountain: from here on it is not in the picture any more
  const O = (n) => F.sets[n];

  // ---- the plain: rain, then water out of the ground. The level is the height of the water over the ground
  const film0 = ocean({ seed: 7, waves: [[5.5, 0.014, 0], [2.9, 0.011, 40], [1.7, 0.008, -50]], chop: 0.16, wind: 60 });
  const WELLS = [[0.6, 0.6, 0.23, 0.80, 0.0], [-2.5, 3.6, 0.21, 0.72, 0.5], [3.6, 4.2, 0.24, 0.86, 0.2], [0.9, 8.4, 0.25, 0.95, 0.7], [-5.4, 10.2, 0.26, 1.0, 0.3], [6.6, 11.6, 0.27, 1.1, 0.9], [-0.9, 16.5, 0.32, 1.3, 0.6], [10.5, 20.0, 0.36, 1.5, 0.4]];
  const level = (t) => t < T.wells ? -0.6 : L(-0.105, -0.045, io(P(t, T.wells, T.meet))) + 0.165 * io(P(t, T.meet - 0.4, T.meet + 4.6));
  const wells = (t) => WELLS.map(([x, y, h, r, d]) => [x, y, h * (0.80 + 0.14 * Math.sin(own(t) * 2.3 + d * 9) + 0.06 * Math.sin(own(t) * 5.1 + d * 4)), r]);
  const pools = (t) => film0.at(own(t) + 40, { springs: wells(t), rain: 1, deep: '#6f6552', crest: '#8b8068', body: 0.2, sky: { dir: [-0.35, 0.8, 0.42], dark: '#5a6a72', low: '#8c9aa0', light: '#c4d2d6', k: 0.25 }, foam: '#d5dcdc', foamK: 0.75, mist: '#7f8d92', haze: 0.010, ripple: 0.35 });
  const gz = (x, y) => O('nuh_rain').groundZ('g1', x, y);
  const strike = (c, api, t, wet) => patter(K, c, api, own(t), { box: [-9, 9, -5, 16], z: (x, y) => (wet ? Math.max(gz(x, y), level(t)) : gz(x, y)), n: 760, size: 1.35, a: 0.62 });

  // ---- the flood
  const W = flood(), LOW = flood({ seed: 21, waves: [[84, 1.7, 0], [47, 0.9, 20], [30, 0.5, -25]], chop: 0.75 }), HIGH = flood({ seed: 4, waves: [[104, 6.4, 0], [66, 3.0, 15], [41, 1.5, -22]], chop: 1.1 });
  // every shot looks at the sea at its own moment, counted from its first picture: the same waves in both versions, at their real speed.
  // The moments of plate f1 (0, T.sail, T.deny) are chosen so that the lens never looks down over the rail (the plate has no inside) and the keel stays in the water
  const CLOCK = [[0, 373.9], [T.wood, 261.7], [T.sail, 718.2], [T.call, 337], [T.deny, 495.4], [T.rock, 361], [T.answer, 370.3], [T.wave, D.clockWave ?? 376]];
  const now = (t) => { let a = CLOCK[0]; for (const q of CLOCK) if (t >= q[0]) a = q; return a[1] + own(t) - own(a[0]); };
  const lean = (id, r) => ({ roll: r.pitch, r: O('nuh_flood').meta(id).r, pivot: -Z0 });
  const ship = (sea, id, x, low = 0) => ({ move: (t) => { const r = sea.ride(now(t), x(t)); return { ship: { x: x(t), z: r.z - low, roll: r.pitch, pivot: [0, 0, 0] } }; }, water: (t) => { const r = sea.ride(now(t), x(t)); return sea.at(now(t), { hull: { kind: 'nuh', x: x(t), heading: 0, z: r.z - low + Z0, foam: 0.9, lean: lean(id, r) } }); } });
  // a camera that floats: h metres straight up in the world
  const rise = (id, c, h) => { const m = O('nuh_flood').meta(id); return { ...c, y: (c.y || 0) + h * m.u[2], z: (c.z || 0) + h * m.f[2] }; };
  const wet = (k = 1, o = {}) => (c, api, t) => rain(K, c, own(t), { k, ...o });

  // ---- on deck. The camera stands on board; the sea, the sky and the mountain swing beyond the rail
  const SWELL = (t) => { const x = own(t) - own(T.wave) + 0.6, k = Math.min(1, Math.max(0, (x - 2.2) / 1.8)); return { dir: -73, at: 90 - 14 * x + 8 * (1.8 * (k ** 3 - k ** 4 / 2) + Math.max(0, x - 4)), w: 26, h: 21 * ss(0, 2.4, x) * (1 - ss(3, 8.4, x)) }; };      // it comes from far, broad and heavy, slows down and sinks behind the rail while the ship goes up
  const wave = (t) => (t < T.wave || own(t) - own(T.wave) > 7.9 ? null : SWELL(t)), lift = (t) => { const s = wave(t); return s ? 0.94 * s.h * Math.exp(-((s.at / (s.w + 1.5)) ** 2)) : 0; }, heel = (t) => { const s = wave(t); return s ? 7.5 * (s.at / s.w) * Math.exp(-((s.at / (s.w + 3)) ** 2)) : 0; };
  const below = (t) => (t < T.wave ? W : LOW), sway = (t) => { const r = below(t).ride(now(t));      // the last sea is lower, so that the one great wave stands alone
    return { z: r.z + lift(t), pitch: 20 * r.roll + heel(t), roll: 24 * r.pitch }; };
  const deckSea = (t) => below(t).at(now(t), { hull: { kind: 'nuh', heading: 0, z: below(t).ride(now(t)).z + lift(t) + Z0, foam: 0.6 }, swell: wave(t), ...(wave(t) ? { crest: '#40585f' } : {}) });
  const far = (t) => { const m = O('nuh_flood').meta('d1'), w = sway(t), d = 1100; return { mount: { z: -d * Math.tan(w.pitch * Math.PI / 180) - w.z - 9, roll: -w.roll * Math.PI / 180, pivot: [m.p[0] + d * m.f[0], m.p[1] + d * m.f[1], m.p[2] + d * m.f[2]] } }; };
  // (its foot stands 9 m deeper than the horizon, so that no seam opens between it and the far sea when the deck rolls)
  const HIM = [-0.35, -3.0], LAST = [-0.55, -3.75], spot = (p) => [p[0], p[1], deckZ(p[0])];
  const planks = (c, api, t) => patter(K, c, api, own(t), { box: [-7, 8, -5.4, 3.6], z: (x) => deckZ(x) + 0.01, n: 420, size: 1.2, a: 0.55 });
  const gloss = (c, api, p, a) => { const q = api.project(spot(p)), R = 1.5 * q.k, g = c.createRadialGradient(0, 0, 0, 0, 0, R); g.addColorStop(0, `rgba(150,210,255,${0.34 * a})`); g.addColorStop(0.5, `rgba(111,192,255,${0.13 * a})`); g.addColorStop(1, 'rgba(111,192,255,0)'); c.save(); c.translate(q.x, q.y); c.scale(0.62, 0.55); c.fillStyle = g; c.fillRect(-R, -R, 2 * R, 2 * R); c.restore(); };    // his light on the wet planks
  const deck = (a, b, cam, o = {}) => ({ a, b, set: 'nuh_flood', id: 'd1', layers: ['water', ...(o.bare ? [] : ['mount']), 'ship'], grade: WET, drift: 0.0014, world: sway, move: far, water: deckSea, cam, focus: o.focus,
    under: (c, api, t) => { const k = (o.veil ?? 0.22) * (o.bare ? 1 - P(t, T.off, T.off + 2) : 1); if (k > 0.004) veil(c, api.project([api.cam.p[0] + 1e4 * api.cam.f[0], api.cam.p[1] + 1e4 * api.cam.f[1], api.cam.p[2]]).y, 60, 420, k); planks(c, api, t); if (o.him) gloss(c, api, o.him, 1); },
    cast: (t) => (o.him ? [light('nuh', 0, { at: spot(o.him), tilt: 0.02 * Math.sin(own(t) * 1.2), say: o.say?.(t) || 0 })] : []), over: wet(o.k ?? 0.9) });
  const says = (i, j = i) => (t) => 0.8 * (t < N[j].end ? talk(K, own(t), own(N[i].start), own(N[j].end)) : 0);

  const G = { set: 'nuh_rain', id: 'g1', grade: WET, drift: 0.0014 }, S = { set: 'nuh_flood', grade: WET, drift: 0.0014 };
  const shots = [
    { a: 0, b: T.rain, ...S, id: 'f1', layers: ['water', 'ship'], ...ship(HIGH, 'f1', (t) => -6 + 0.35 * own(t)), cam: (u, t) => rise('f1', { x: L(-0.6, 0.6, u), z: L(1.5, 0, io(u)), zoom: 1.22, yaw: -3.2, pitch: -1.0 }, Math.max(0, HIGH.clear(41, -52, -32, 52, now(t)) - 3.0)), over: wet(0.8) },
    { a: T.rain, b: T.wells, ...G, cam: (u) => ({ x: L(-0.35, 0.35, u), y: L(0.25, 0, io(u)), z: L(-0.2, 0.9, io(u)), yaw: L(-0.9, 0.8, u), pitch: L(-1.2, -2.2, io(u)) }), under: (c, api, t) => strike(c, api, t, 0), over: wet(1) },
    { a: T.wells, b: T.wood, ...G, layers: ['water', 'back', 'far', 'front'], world: (t) => ({ z: -level(t) }), water: pools, cam: (u) => ({ x: L(0.30, -0.25, u), y: L(-0.35, 0.15, io(u)), z: L(0.7, 1.5, io(u)), zoom: L(1.20, 1.10, io(u)), yaw: L(1.0, -0.8, u), pitch: L(-3.0, -3.6, io(u)) }),
      under: (c, api, t) => { boil(K, c, api, own(t), { at: wells(t), level: level(t) }); strike(c, api, t, 1); }, over: wet(0.9) },
    { a: T.wood, b: T.sail, ...S, id: 'n1', layers: ['water', 'ship'], ...ship(LOW, 'n1', () => 0), cam: (u, t) => ({ x: L(-0.8, 0.8, io(u)), y: 0.35 * io(u), z: L(0, 0.9, io(u)), yaw: L(-1.0, 1.0, io(u)), pitch: L(0.5, -1.0, io(u)) }), over: wet(0.8) },
    { a: T.sail, b: T.call, ...S, id: 'f1', layers: ['water', 'ship'], ...ship(W, 'f1', (t) => -9 + 1.25 * (t - T.sail), -0.3), cam: (u, t) => rise('f1', { x: L(-0.8, 0.8, u), z: L(0, 2.0, io(u)), zoom: L(1.10, 1.16, u), yaw: L(-3.0, 1.0, io(u)), pitch: -1.4 }, Math.max(0, W.clear(41, -52, -32, 52, now(t)) - 3.0)), over: wet(0.85) },
    deck(T.call, T.mount, (u) => ({ x: L(0.12, -0.10, u), z: L(-0.1, 0.5, io(u)), yaw: L(-1.0, 0.6, io(u)), pitch: L(-0.4, 0.2, u) }), { him: HIM, say: says(1), focus: { dist: 9, k: 0.8 } }),
    deck(T.mount, T.deny, (u) => ({ x: L(-0.2, 0.2, u), z: L(0.6, 1.4, io(u)), zoom: L(1.25, 1.55, io(u)), yaw: L(2.6, 1.6, io(u)), pitch: L(4.0, 5.4, io(u)) }), { veil: 0.16, k: 1 }),
    { a: T.deny, b: T.rock, ...S, id: 'f1', layers: ['water', 'ship'], ...ship(HIGH, 'f1', (t) => 1 + 0.5 * (t - T.deny)), cam: (u, t) => rise('f1', { x: L(0.8, -0.8, u), z: L(1, 3, io(u)), zoom: L(1.34, 1.44, u), yaw: L(-5, -3.6, io(u)), pitch: -1.2 }, Math.max(0, HIGH.clear(41, -52, -32, 52, now(t)) - 3.0)), over: wet(0.9) },
    deck(T.rock, T.answer, (u) => ({ x: L(0.25, -0.25, u), z: L(1.5, 0.5, io(u)), zoom: L(1.62, 1.34, io(u)), yaw: L(0.6, 2.0, io(u)), pitch: L(5.0, 3.6, io(u)) }), { veil: 0.16, k: 1 }),
    deck(T.answer, T.wave, (u) => aim(O('nuh_flood'), 'd1', { x: L(-0.1, 0.1, u), z: L(1.0, 2.3, io(u)), zoom: L(1.14, 1.36, io(u)) }, [HIM[0], HIM[1], deckZ(HIM[0]) + 0.9], L(700, 660, io(u)), L(900, 860, io(u))), { him: HIM, say: says(6, 7), focus: { dist: 6.8, k: 1.2 } }),
    deck(T.wave, T.off, (u, t) => ({ x: 0.1, z: L(0.4, 0.7, io(P(t, T.wave, T.out))), yaw: -5.0, pitch: L(1.6, 1.2, io(P(t, T.wave, T.out))) }), { him: LAST }),
    deck(T.off, dur + 1, (u, t) => ({ x: 0.1, z: L(0.4, 0.7, io(P(t, T.wave, T.out))) + 0.25 * io(P(t, T.out, dur)), yaw: -5.0, pitch: L(1.6, 1.2, io(P(t, T.wave, T.out))) }), { him: LAST, bare: 1 }),
  ];
  F = await film(K, D, { base: D.base3d, sets: { nuh_rain: ['g1'], nuh_flood: ['f1', 'n1', 'd1'] }, shots });
}

export default {
  style: 'story', setup, draw: (c, t) => F.draw(c, t), empty: (t) => F.empty(t),
  hookRegion: { top: 250, bottom: 690 }, hookBias: 0.12, endRegion: { top: 220, bottom: 1180 }, endBias: 0.2,
  scrim: 0.20, hookShimmer: 0, vignette: 0.28, grain: 0.02,
};
