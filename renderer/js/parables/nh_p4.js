// Nuh, Part 4 «الاستعداد للرحيل» (11:40-41) as a 3D film. Places: pipeline/plates3d/nuh_yard_oven.py (a clay floor with the oven in which bread is baked),
// nuh_yard_ramp.py (the hull of Part 3 on its plain, with a plain slope of boards up to its rail). The pairs: pipeline/plates3d/herd.py.
// LOOK: grey daylight, still air; clay #a8784c, wood #a8733f, muddy water #6f6552. His light is the only blue.
// PICTURE RULES: Nuh (peace be upon him) is only the blue labelled light. At «جاء أمرنا» and at «من سبق عليه القول» nothing changes and nobody is shown: his family
// is never drawn. The pairs are what lives there (sheep, goats, cattle, camels, partridges), calm, from behind or beside; none looks out of the ship. The
// believers are only backs and shoulders very near the lens, soft, in one cloth, laid over each other and cut by both edges: nobody can count them; they are
// in one shot only. No plank, no tool and no ramp moves by itself. The water is only water:
// it spreads over the ground and reaches the wood.
// Every time comes from render_data (recited words, the marks of the narration, cards).
//
// SHOTS   cover   the oven, water comes over its mouth and runs over the clay floor
//   near   «ونبع الماء بقوة من التنور»      nearer: it boils up in the mouth and runs down the clay
//   floor  11:40 «حتى إذا جاء أمرنا»        low over the clay floor: the water spreads, quietly
//   pour   «وفار التنور»                  the oven again, the floor under water
//   load   «قلنا احمل فيها ...»            hard cut: the hull; pairs walk up the ramp, seen from behind
//   by     «... زوجين اثنين»               beside the ramp: their legs and backs pass
//   hull   «وأهلك إلا من سبق عليه القول»    the hull alone and the still sky; nothing changes
//   men    «ومن آمن وما آمن معه إلا قليل»   between backs and shoulders that stand close to the lens: the ship and the empty ramp
//   say    «وقال نوح لمن آمن معه: اركبوا»    his light alone at the ramp
//   still  «باسم الله يكون جريها ...»       the ramp is empty; the water comes over the plain and reaches the wood
//   end card                              the same picture, his light on the ramp at the rail
import { film, light, talk } from '../story3d.js';
import { herd } from '../herd3d.js';
import { ocean } from '../ocean3d.js';
import { people } from '../people3d.js';
import { aim, boil, real, toScene } from './nh_ship.js';

let F, K;
// nuh_yard_ramp.py: the way up
const FOOT = [-20, -2], TOP = [-1, 14.2], LEN = Math.hypot(19, 16.2), DIR = [19 / LEN, 16.2 / LEN], up = (s) => 0.16 + 8.58 * s / LEN, on = (s, r = 0) => [FOOT[0] + DIR[0] * s + DIR[1] * r, FOOT[1] + DIR[1] * s - DIR[0] * r, up(s)];

async function setup(K_, D) {
  K = K_;
  const L = K.lerp, io = K.ease.inOutSine, P = K.prog, dur = D.duration, N = D.narration, W = D.quran[0].words, mid = (a, b) => (a + b) / 2, own = real(K), last = N[N.length - 1];
  const T = { near: K.card('hook').end + 0.15, floor: mid(N[0].end, W[0].s), pour: W[4].s - 0.10, load: W[6].s - 0.12, by: W[10].s - 0.10, hull: W[13].s - 0.10, men: W[19].s - 0.12, say: mid(W[W.length - 1].e, last.start), still: last.marks[8][1] - 0.10, out: K.card('outro').start };
  if (K.told?.length === 4) { const V = K.told, at = toScene(K), w = (n, i) => V[n].marks[i][1]; T.floor = T.pour = T.load = at(mid(V[0].end, V[1].start)); Object.assign(T, { by: at(w(1, 8) - 0.1), hull: at(w(1, 13) - 0.1), men: at(mid(V[1].end, V[2].start)), say: at(mid(V[2].end, V[3].start)), still: at(w(3, 8) - 0.1) }); }
  const GREY = { sat: 0.84, con: 0.34, expo: 1.14, tint: [0.98, 1, 1.03] }, st = (n) => F.sets[n];
  const H = await herd(K, [...['sheep', 'goat', 'cattle', 'camel', 'partridge'].flatMap((k) => ['m', 'f'].map((s) => `${k}_${s}:${/camel|cattle_m/.test(k + '_' + s) ? 'up' : 'up,by'}`)), 'oven:o1'], { base: D.baseHerd, grade: { ...GREY, sat: 0.92, expo: 1.02 } });

  // ---- the oven. The level is the height of the water over the floor's mean
  const film0 = ocean({ seed: 7, waves: [[2.6, 0.0012, 0], [1.4, 0.0009, 40], [0.9, 0.0007, -50]], chop: 0, wind: 250 }), MUD = { deep: '#7b6c54', crest: '#93866c', body: 0.2, sky: { dir: [-0.35, 0.8, 0.42], dark: '#6b7579', low: '#a7b0b1', light: '#d2d9da', k: 0.25 }, foam: '#d8d8cf', foamK: 0.35, mist: '#a5adae', haze: 0.006, ripple: 0.34 };
  const level = (t) => t < T.near ? 0.052 : t < T.floor ? L(0.018, 0.046, P(t, T.near, T.floor)) : t < T.pour ? L(0.048, 0.064, io(P(t, T.floor, T.pour))) : L(0.066, 0.085, P(t, T.pour, T.load));
  const O = { set: 'nuh_yard_oven', id: 'o1', grade: GREY, drift: 0.0010 }, MOUTH = 1.08;
  const oven = (t) => [H.beast('oven', 'o1', { at: [0, 0, st('nuh_yard_oven').groundZ('o1', 0, 0)], ph: own(t) / 1.25 })];
  const pool = (o = {}) => ({ layers: ['water', 'back', 'far', 'wall', 'oven', 'front'], world: (t) => ({ z: -level(t) }), water: (t) => film0.at(own(t) + 40, { ...MUD, springs: [[0, 0, 0.030, 0.62]], ...o }), cast: oven, over: (c, api, t) => boil(K, c, api, own(t), { at: [[0, 0, 0.16, 0.42], [0.1, -0.12, 0.10, 0.30]], level: MOUTH, a: 0.55, col: '226,230,226' }) });

  // ---- the ship and the ramp
  const R = { set: 'nuh_yard_ramp', grade: GREY, drift: 0.0010 }, PACE = 0.62;
  // the pairs: [kind, metres from the foot, metres to the right] at the first picture of the shot; every foot stands where it is put
  const RISE = Math.hypot(1, 8.58 / LEN), WAY = [DIR[0] / RISE, DIR[1] / RISE, 8.58 / LEN / RISE];                  // one metre along the boards
  const walk = (view, a, list) => (t) => list.map(([k, s, r]) => { const d = s + PACE * (own(t) - own(a)); return H.beast(k, view, { at: on(d, r), go: WAY, ph: d * RISE / H.step(k, view).stride + r, crisp: view === 'by' }); });
  const UP = [['camel_m', 17.0, -0.55], ['camel_f', 15.6, 0.45], ['cattle_m', 12.4, -0.55], ['cattle_f', 11.3, 0.50], ['goat_m', 8.9, -0.50], ['goat_f', 8.3, 0.42], ['sheep_m', 6.4, -0.48], ['sheep_f', 5.7, 0.45], ['partridge_m', 4.2, -0.15], ['partridge_f', 3.8, 0.4]];
  const BY = [['cattle_f', 5.55, -0.60], ['sheep_m', 3.80, 0.30], ['sheep_f', 3.15, -0.55], ['partridge_m', 2.80, 0.75], ['partridge_f', 2.50, 0.35], ['goat_m', 1.40, -0.45], ['goat_f', 0.75, 0.35]];
  const men = await people(K, ['villager2:turn', 'villager3:turn'], { grade: { ...GREY, sat: 0.80, expo: 0.98, con: 0.24 }, sun: null, base: D.basePeople });
  const flat = ocean({ seed: 3, waves: [[7, 0.018, 0], [4.1, 0.014, 35], [2.2, 0.009, -45]], chop: 0.12, wind: 160 }), tide = (t) => t < T.still ? -0.6 : L(-0.16, 0.40, io(P(t, T.still - 1.5, T.out + 2.5)));
  const him = (at, t, o = {}) => light('nuh', 0, { at, tilt: 0.012 * Math.sin(own(t) * 1.1), ...o }), HERE = [-12.6, -0.6], HIGH = on(15.6, 0);
  // his light on the boards and, softly, on the water below
  const gloss = (c, api, p, r = 1.4, a = 0.42) => { const q = api.project(p), g = c.createRadialGradient(0, 0, 0, 0, 0, r * q.k); g.addColorStop(0, `rgba(140,200,255,${a})`); g.addColorStop(0.5, `rgba(111,192,255,${0.4 * a})`); g.addColorStop(1, 'rgba(111,192,255,0)'); c.save(); c.translate(q.x, q.y); c.rotate(-0.30); c.scale(1, 0.34); c.fillStyle = g; c.fillRect(-r * q.k, -r * q.k, 2 * r * q.k, 2 * r * q.k); c.restore(); };
  // the simple men of Part 2, now on their feet: at each edge a close group from behind, soft, in light wool; the outer ones are cut by the frame, the inner ones
  // covered by the man beside them: nobody can count them. They stand still and only shift their weight a little. [who, metres ahead, metres right, blur, cloth]
  const CLOTH = { a: [0.40, 1.95, [1.06, 0.99, 0.86]], b: [0.55, 1.70, [1.05, 0.97, 0.82]], c: [0.35, 1.60, [1.02, 0.99, 0.92]], d: [0.30, 2.15, [1.05, 1.0, 0.90]] };
  const crowd = (list) => (t) => list.map(([m, a, r, blur, k], i) => men.man(m, 'turn', [a, r + 0.010 * Math.sin(own(t) * 0.7 + i * 2.1)], { still: 16, shade: 0.86, blur, grade: { ...GREY, con: 0.20, sat: CLOTH[k][0], expo: CLOTH[k][1], tint: CLOTH[k][2] } }));
  const PASS = (u) => ({ x: L(0.12, -0.10, u), z: L(-0.2, 0.35, io(u)), yaw: L(0.5, -0.5, u), pitch: L(-0.6, 0, u), zoom: 1.04 });

  const shots = [
    { a: 0, b: T.near, ...O, ...pool(), cam: (u) => ({ x: L(-0.12, 0.12, u), y: 0, z: L(0.0, 0.25, io(u)), yaw: 0, pitch: L(-3.4, -3.6, u), zoom: 1.12 }) },
    { a: T.near, b: T.floor, ...O, ...pool(), cam: (u) => ({ x: L(0.35, -0.10, io(u)), y: L(-0.10, 0.10, io(u)), z: L(0.5, 1.15, io(u)), yaw: L(-3.0, 1.0, io(u)), pitch: L(-3.4, -5.4, io(u)), zoom: L(1.18, 1.26, io(u)) }) },
    { a: T.floor, b: T.pour, ...O, ...pool(), cam: (u) => ({ x: L(-0.22, 0.10, io(u)), y: L(-0.70, -0.62, io(u)), z: L(0.46, 0.64, u), yaw: L(1.5, 0.0, io(u)), pitch: L(5.0, 4.0, io(u)), zoom: L(1.07, 1.10, u) }) },
    { a: T.pour, b: T.load, ...O, ...pool(), cam: (u) => ({ x: L(0.10, -0.25, u), y: L(0.05, 0.2, io(u)), z: L(0.0, 0.5, io(u)), yaw: L(0.6, 2.2, io(u)), pitch: L(-2.6, -3.4, io(u)), zoom: L(1.06, 1.14, io(u)) }) },
    { a: T.load, b: T.by, ...R, id: 'b1', cam: (u) => ({ x: L(-0.3, 0.3, u), z: L(0, 0.8, io(u)), yaw: L(-1.0, 0.6, u), pitch: L(1.2, 1.8, u), zoom: L(1.10, 1.16, u) }), cast: walk('up', T.load, UP) },
    { a: T.by, b: T.hull, ...R, id: 'b2', focus: { dist: 3.5, k: 1.0 }, cam: (u) => ({ x: L(-0.16, 0.30, u), y: 0, yaw: L(-0.8, 0.8, u), pitch: L(-1.0, -0.6, u), zoom: 1.02 }), cast: walk('by', T.by, BY) },
    { a: T.hull, b: T.men, ...R, id: 'b1', cam: (u) => ({ x: L(-0.2, 0.2, u), y: L(0, 0.5, io(u)), z: L(2.0, 3.4, io(u)), yaw: L(-5.0, -6.0, io(u)), pitch: L(6.0, 7.4, io(u)), zoom: L(1.40, 1.46, io(u)) }) },
    { a: T.men, b: T.say, ...R, id: 'b1', focus: { dist: 13, k: 1.3 }, cam: PASS, cast: crowd([['villager3', 6.95, -1.97, 5, 'c'], ['villager2', 6.45, -1.61, 5, 'a'], ['villager3', 5.85, -1.23, 6, 'b'], ['villager2', 5.40, -1.31, 7, 'd'], ['villager3', 4.95, -1.39, 8, 'a'], ['villager3', 4.45, -1.42, 10, 'c'], ['villager2', 3.60, -1.36, 13, 'b'],
      ['villager3', 7.15, 2.01, 5, 'b'], ['villager3', 6.65, 1.64, 5, 'd'], ['villager2', 6.05, 1.25, 6, 'c'], ['villager3', 5.55, 1.33, 7, 'a'], ['villager2', 5.10, 1.41, 8, 'b'], ['villager3', 4.65, 1.46, 10, 'd'], ['villager3', 3.70, 1.40, 13, 'c']]) },
    { a: T.say, b: T.still, ...R, id: 'b1', cam: (u) => aim(st('nuh_yard_ramp'), 'b1', { x: L(0.2, 0, u), z: L(0.6, 1.2, io(u)), zoom: L(1.12, 1.18, io(u)) }, [HERE[0], HERE[1], 0.9], L(400, 370, u), 905),
      cast: (t) => [him(HERE, t, { say: 0.35 * talk(K, own(t), own(last.start), own(T.still)) })] },
    { a: T.still, b: dur + 1, ...R, id: 'b1', layers: ['water', 'back', 'far', 'shipb', 'ship', 'poles', 'ramp', 'front'], world: (t) => ({ z: -tide(t) }), water: (t) => flat.at(own(t) + 90, { ...MUD, deep: '#6f6552', crest: '#8b8068', foamK: 0.5, ripple: 0.4 }),
      cam: (u, t) => { const e = io(P(t, T.still, T.out + 0.4)), g = io(P(t, T.out - 0.2, dur)); return aim(st('nuh_yard_ramp'), 'b1', { x: L(-0.4, 0.3, e), y: 0, z: L(0.2, 1.6, e) + 0.3 * g, zoom: L(1.16, 1.28, e) }, [HIGH[0], HIGH[1], HIGH[2] + 0.9], L(800, 868, e), L(400, 330, e)); },
      under: (c, api) => gloss(c, api, HIGH), cast: (t) => [him(HIGH, t, { float: true, name: 1 })] },
  ];
  F = await film(K, D, { base: D.base3d, sets: { nuh_yard_oven: ['o1'], nuh_yard_ramp: ['b1', 'b2'] }, shots });
}

export default {
  style: 'story', setup, draw: (c, t) => F.draw(c, t), empty: (t) => F.empty(t),
  hookRegion: { top: 250, bottom: 690 }, hookBias: 0.12, endRegion: { top: 220, bottom: 1180 }, endBias: 0.2,
  scrim: 0.20, hookShimmer: 0, hookScrim: 0.5, vignette: 0.22, grain: 0.02,
};
