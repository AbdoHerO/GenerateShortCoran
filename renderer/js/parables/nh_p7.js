// Nuh, Part 7 «بعد الطوفان» (29:15, 11:48, 37:75-79) as a 3D film. Places: pipeline/plates3d/nuh_land_morn.py (the mountain of Part 6 in a clear morning, the
// water gone, the earth wet and bare), nuh_green.py (wide green land, a later time). Animals that graze: pipeline/plates3d/herd.py (views graze, grazel, stand).
// LOOK: clear morning: wet earth #8d7a5c, later grass #7f8f55, sky #a9c6d6. His light is the only blue.
// PICTURE RULES: Nuh (peace be upon him) is only the blue labelled light. Nobody else is shown at all: no believers, no family, no count of the saved. At what
// Allah says and does («نجيناه», «بارك», «تركنا عليه», «سلام على نوح») nothing happens in the picture: the same calm land, the same light. The land becomes green
// by a clean cut, never by growing. No rainbow, no bird with a branch, no sun disc, no rays. The mountain has no name; nothing says that the ship is still there.
// Every time comes from render_data (recited words, the marks of the narration, cards).
//
// SHOTS   cover   his light on the open wet ground before the hull
//   h3     29:15 «فأنجيناه وأصحاب السفينة ...»        the hull at rest on the mountain, seen from the slope; the water is gone
//   r3     «قال الله: يا نوح اهبط من السفينة ...»       his light comes down the way of boards to the bare ground, and stands there
//   g3     «فبارك الله في الجميع، حتى ملأوا ...»        clean cut, a later time: wide green land, animals graze far off
//   o3     37:75-76 (Quran version)                 his light before the ship, the same morning as r3
//   g4     37:77 «وجعلنا ذريته هم الباقين»             another side of the green land; only the land and what grazes on it
//   e3     37:78-79, end card                       his light on the open grass, the morning grows; a still end
import { film, light, onWords, talk } from '../story3d.js';
import { herd } from '../herd3d.js';
import { aim, real, toScene } from './nh_ship.js';

let F, K;
// nuh_land_morn.py: the way of boards, from the rail to the ground
const FOOT = [-20, 22], TOP = [-1, 5.8], LEN = Math.hypot(TOP[0] - FOOT[0], TOP[1] - FOOT[1]), DIR = [(TOP[0] - FOOT[0]) / LEN, (TOP[1] - FOOT[1]) / LEN], Z0 = 0.16, Z1 = 7.89;

async function setup(K_, D) {
  K = K_;
  const L = K.lerp, io = K.ease.inOutSine, P = K.prog, dur = D.duration, N = D.narration, Q = D.quran, mid = (a, b) => (a + b) / 2, own = real(K), st = (n) => F.sets[n];
  const T = { hull: K.card('hook').end + 0.15, down: mid(Q[0].words[5].e, N[0].start), green: mid(N[0].end, N[1].start), call: mid(N[1].end, Q[1].words[0].s), kin: Q[3].words[0].s - 0.07, last: Q[4].words[0].s - 0.05, out: K.card('outro').start };
  const yt = K.told?.length === 6;
  if (yt) { const V = K.told, at = toScene(K); T.down = at(mid(V[0].end, V[1].start)); T.green = at(mid(V[1].end, V[2].start)); T.call = T.kin = at(mid(V[2].end, V[3].start)); T.last = at(mid(V[3].end, V[4].start)); T.near = at(mid(V[4].end, V[5].start)); }
  const MORN = { sat: 0.92, con: 0.26, expo: 1.06, tint: [1.01, 1, 0.99] }, GREEN = { sat: 0.92, con: 0.26, expo: 1.05, tint: [1, 1, 0.99] };
  const BEASTS = ['sheep_f:graze,grazel', 'sheep_m:stand', 'goat_f:graze', 'cattle_f:grazel', 'cattle_m:graze', 'camel_f:stand'], H = await herd(K, BEASTS, { base: D.baseHerd, grade: { ...GREEN, con: 0.2 } });

  // ---- his light. It swells a little while the narrator speaks and on each recited word; it never answers and nothing answers it
  const say = (t) => 0.35 * (yt ? talk(K, own(t), own(T.last) + 0.3, own(T.out) - 0.8) : t < T.green ? 0 : Math.max(...Q.slice(1).map((q) => onWords(q.words, t))));
  const him = (at, t, o = {}) => light('nuh', 0, { at, tilt: 0.014 * Math.sin(own(t) * 1.1), say: say(t), ...o });
  // the morning grows: a cool shade over the land that goes away slowly (nothing shines, nothing appears)
  const shade = (c, k) => { if (k <= 0.004) return; c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = `rgba(150,164,190,${k.toFixed(3)})`; c.fillRect(0, 0, 1080, 1920); c.restore(); };
  // thin mist over the wet ground and the low land, always the same, it only drifts
  const mist = (c, api, t, { n = 7, d0 = 16, d1 = 60, z = 0.4, R = 7, k = 0.12, col = '214,220,222' } = {}) => { const v = own(t), m = api.cam, h = Math.hypot(m.f[0], m.f[1]), f = [m.f[0] / h, m.f[1] / h]; c.save(); for (let i = 0; i < n; i++) { const d = L(d0, d1, i / Math.max(1, n - 1)), w = (K.rnd(i, 41) + v * (0.010 + 0.008 * K.rnd(i, 42))) % 1, x = (w - 0.5) * 1.5 * d, p = api.project([m.p[0] + f[0] * d + f[1] * x, m.p[1] + f[1] * d - f[0] * x, z]); if (p.z < 3) continue; const r = R * p.k * (0.7 + 0.6 * K.rnd(i, 43)), g = c.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, `rgba(${col},${(k * Math.min(1, 4 * Math.min(w, 1 - w))).toFixed(3)})`); g.addColorStop(1, `rgba(${col},0)`); c.save(); c.translate(p.x, p.y); c.scale(1, 0.16); c.fillStyle = g; c.fillRect(-r, -r, 2 * r, 2 * r); c.restore(); } c.restore(); };

  // ---- the way down: he goes at an even, quiet pace and stands still on the bare ground before the sentence ends
  const WALK = 1.15, GROUND = 2.0, onWay = (s, set) => { const x = FOOT[0] + DIR[0] * s, y = FOOT[1] + DIR[1] * s; return s >= 0 ? [x, y, Z0 + (Z1 - Z0) * s / LEN] : [x, y, set.groundZ('r3', x, y)]; };
  const t1 = () => own(T.down) + 0.3, still = () => own(T.green) - 1.0, way = (t) => { const v = own(t), a = t1(), b = still(), u = K.clamp((v - a) / (b - a)), e = 0.16, q = u < 1 - e ? u : 1 - e + (u - 1 + e) - (u - 1 + e) ** 2 / (2 * e), full = 1 - e / 2, D0 = WALK * (b - a) * full; return { s: -GROUND + D0 * (1 - q / full), go: u >= 1 ? 0 : Math.min(1, (1 - u) / e) }; };

  // ---- what grazes on the green land: [kind, view, phase]
  const loose = [['sheep_f', 'graze', 0], ['sheep_f', 'grazel', 0.4], ['goat_f', 'graze', 0.7], ['sheep_m', 'stand', 0.2], ['cattle_f', 'grazel', 0.55], ['cattle_m', 'graze', 0.1], ['camel_f', 'stand', 0.8]];
  // world metres on nuh_green.py's ground, each seen from the camera of its shot (no hill in between)
  const HERDS = {
    g3: [[0, -1.2, 34.3, -0.07], [1, 1.1, 37.1, -0.27], [2, -4.9, 46.7, -0.83], [3, -2.5, 41.5, -0.56], [0, 10.6, 54.2, -0.49], [1, 13.3, 57.0, -0.53], [0, 9.3, 62.4, -0.80], [4, -8.0, 71.1, -0.67], [5, -1.7, 78.6, -0.06], [4, -12.1, 89.7, 0.26], [1, 21.1, 90.3, -0.45], [0, 26.1, 94.9, -0.84], [2, 18.0, 99.7, -0.74], [6, 23.4, 118.3, 0.11], [6, 29.6, 124.7, 0.84], [4, -17.7, 134.4, -1.27], [0, -5.0, 141.2, -1.00], [1, -0.4, 146.8, -0.48]],
    g4: [[4, -4.1, 30.2, 0.24], [5, -3.6, 42.6, -0.62], [4, 1.1, 53.7, -0.85], [0, 8.7, 35.6, -0.06], [1, 12.3, 36.2, -0.12], [3, 13.8, 43.2, -0.10], [2, 16.4, 57.9, -0.42], [0, 21.7, 58.2, -0.26], [6, 35.0, 51.5, 0.41], [6, 32.6, 42.4, 0.55], [1, 19.8, 68.9, -0.59], [0, 40.0, 118.6, 0.34]],
    e3: [[0, -24.0, 60.9, -0.44], [1, -23.6, 67.0, -0.36], [4, -44.0, 77.0, 0.91], [0, -21.0, 88.3, 0.35], [5, -75.9, 125.5, -0.49], [6, -73.3, 138.7, -0.42]],
  };
  // alpha: far away the haze of the land lies on them too
  const field = (id) => (t) => HERDS[id].map(([k, x, y, z], i) => { const [kind, view, p0] = loose[k]; return H.beast(kind, view, { at: [x, y, z], alpha: 1 - 0.34 * K.clamp((Math.hypot(x, y - 14) - 45) / 90), ph: own(t) / H.step(kind, view).T * (0.86 + 0.28 * K.rnd(i, 7)) + p0 + i * 0.37 }); });

  const MO = 'nuh_land_morn', GR = 'nuh_green', base = (o) => ({ x: 0, drift: 0.0011, ...o });
  const HIM_O = [8.4, 1.5], HIM_E = [8.4, 1.4];
  const shots = [
    base({ a: 0, b: T.hull, set: MO, id: 'o3', grade: MORN, cam: (u) => ({ x: L(-0.25, 0.35, u), y: L(0.05, -0.05, u), z: L(0, 0.5, io(u)), zoom: 1.02 }), under: (c, api, t) => mist(c, api, t, { k: 0.05 }), cast: (t) => [him(st(MO).spot('o3', ...HIM_O), t)] }),
    base({ a: T.hull, b: T.down, set: MO, id: 'h3', grade: MORN, cam: (u) => ({ x: L(-2.2, 2.4, u), y: L(-0.2, 0.4, u), z: L(0, 3.2, io(u)), yaw: L(-0.8, 0.8, u), zoom: L(1.03, 1.12, io(u)) }), under: (c, api, t) => { mist(c, api, t, { n: 9, d0: 260, d1: 1500, z: -36, R: 210, k: 0.17 }); mist(c, api, t, { n: 4, d0: 14, d1: 24, k: 0.08 }); } }),
    base({ a: T.down, b: T.green, set: MO, id: 'r3', grade: MORN, cam: (u, t) => { const q = way(t), p = onWay(q.s, st(MO)); return aim(st(MO), 'r3', { x: L(-0.3, 0.3, u), y: L(0.1, 0, u), z: L(0.2, 0.9, io(u)), zoom: L(1.03, 1.10, io(u)) }, [p[0], p[1], p[2] + 0.9], L(610, 500, io(u)), L(870, 985, io(u))); }, under: (c, api, t) => mist(c, api, t, { k: 0.05 }), cast: (t) => { const q = way(t); return [him(onWay(q.s, st(MO)), t, { walk: 0.7 * q.go })]; } }),
    base({ a: T.green, b: T.call, set: GR, id: 'g3', grade: GREEN, cam: (u) => ({ x: L(-0.65, 0.65, u), y: L(0, 0.7, io(u)), z: L(0, 2.4, io(u)), yaw: L(-0.5, 0.5, u), zoom: L(1.06, 1.15, io(u)) }), cast: field('g3') }),
    ...(yt ? [] : [base({ a: T.call, b: T.kin, set: MO, id: 'o3', grade: MORN, cam: (u) => aim(st(MO), 'o3', { x: L(0.5, -0.3, u), y: L(0.05, 0.2, u), z: L(0.3, 1.2, io(u)), zoom: L(1.03, 1.10, io(u)) }, st(MO).spot('o3', ...HIM_O), L(730, 690, io(u)), L(1150, 1165, u)), under: (c, api, t) => { shade(c, 0.26 * (1 - io(P(t, T.call, T.kin)))); mist(c, api, t, { k: 0.05 }); }, cast: (t) => [him(st(MO).spot('o3', ...HIM_O), t)] })]),
    base({ a: T.kin, b: T.last, set: GR, id: 'g4', grade: { ...GREEN, sat: 0.85, expo: 1 }, cam: (u) => ({ x: L(0.4, -0.4, u), y: L(0.05, 0.4, io(u)), z: L(0, 1.4, io(u)), yaw: L(0.3, -0.3, u), zoom: L(1.05, 1.14, io(u)) }), cast: field('g4') }),
  ];
  // ---- the end: the camera comes slowly nearer, then rests; his light goes to the side of the picture that the end card leaves free
  const end = (a, b, z0, z1, x0, m0, m1) => base({ a, b, set: GR, id: 'e3', grade: GREEN, cam: (u, t) => { const p = st(GR).spot('e3', ...HIM_E), q = io(P(t, a, T.out)), o = io(P(t, T.out - 2.8, T.out + 0.1)), g = P(t, T.out, dur); return aim(st(GR), 'e3', { x: L(L(x0, 0, q), -0.5, o), y: L(0.1, 0, q), z: L(z0, z1, q) - (yt ? 1.4 : 0.5) * o + 0.12 * g, zoom: L(m0, m1, q) - (yt ? 0.12 : 0.05) * o }, [p[0], p[1], p[2] + 0.9], L(L(540, 560, q), 888, o), L(L(960, 985, q), 945, o)); }, under: (c, api, t) => shade(c, 0.30 * (1 - io(P(t, T.last, T.out)))), cast: (t) => [...field('e3')(t), him(st(GR).spot('e3', ...HIM_E), t)] });
  if (yt) shots.push(end(T.last, T.near, 0, 0.7, 0.35, 1.03, 1.06), end(T.near, dur + 1, 1.8, 2.3, -0.3, 1.14, 1.18)); else shots.push(end(T.last, dur + 1, 0, 1.6, 0.35, 1.03, 1.12));
  F = await film(K, D, { base: D.base3d, sets: { nuh_land_morn: ['o3', 'h3', 'r3'], nuh_green: ['g3', 'g4', 'e3'] }, shots });
}

export default {
  style: 'story', setup, draw: (c, t) => F.draw(c, t), empty: (t) => F.empty(t),
  hookRegion: { top: 250, bottom: 690 }, hookBias: 0.12, endRegion: { top: 220, bottom: 1180 }, endBias: 0.2,
  scrim: 0.20, hookShimmer: 0, hookScrim: 0.4, vignette: 0.24, grain: 0.02,
};
