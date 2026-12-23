// Yunus, Part 1 «رحيل إلى البحر» (21:87, 37:139-141) as a 3D film. The town: pipeline/plates3d/town_aft.py (town3d.py), three plates in the
// afternoon; the ship at sunset and at night: yn_p1_ship.js (another writer), from «وركب سفينة» to the end.
// LOOK: afternoon clay #c9925a, dust #dcbf93, a clear sky #8fb2c9, low warm sun from the sea side (left); the gate in shade against the bright sea;
//   his light is blue in the warm shade. Then the ship shots: sunset, night.
// PICTURE RULES: Yunus (peace be upon him) is only the blue labelled light: no person, no shadow of a person, no footprint; he never flashes, reddens
// or shakes. The men of the town are ordinary faceless men (sprites in other cloth colours), some cut by the frame or soft: never a group that can be
// counted as "his people". They refuse only by turning round and going, calmly, one after another. For the warning of 21:87 the picture is his light
// alone, nothing else: no dark cloud, no wind, no red sky, here or later. Nothing for Allah: at His name nothing changes. The tafsir names no town.
// Every time comes from the marks of the narration (render_data).
//
// SHOTS   cover   his light on the road round the town, the sea on the left
//   street «واذكر قصة صاحب الحوت»         inside the gate: he comes up the street, the sea far behind him through the arch
//   square «أرسله الله إلى قومه فدعاهم»     among the men of the town, who stand and listen
//   go     «فلم يؤمنوا»                    nearer: two of them turn round and go
//   alone  «فتوعدهم بالعذاب»               only his light; the place is soft
//   empty  «فلم ينيبوا»                    the last ones go too
//   left   «ولم يصبر عليهم»                the empty square, he alone; the camera goes back from him
//   gate   «وخرج من بينهم غاضبا»           he goes down the street and out of the gate; the camera stays, the distance grows
//   road   «إذ هرب من بلده»                down the road towards the sea, out to the left
//   ship   «وركب سفينة» ...               yn_p1_ship.js
import { film, light, talk } from '../story3d.js';
import { drawWithCuts } from '../shore_fx.js';
import { people } from '../people3d.js';
import { ROAD, along, aim, order, dust, birds, band, cloth, goer } from './yn_town.js';
import { shipStart, shipShots } from './yn_p1_ship.js';

let F, K, CUTS;

async function setup(K_, D) {
  K = K_;
  const L = K.lerp, io = K.ease.inOutSine, pr = K.prog, ss = K.sstep, mk = (n, i) => D.narration[n].marks[i][1], dur = D.duration, g = (S) => F.sets[S.set];
  const sea = shipStart(D), ship = await shipShots(K, D, () => F);
  const T = { street: mk(0, 0) - 0.35, square: mk(0, 10) - 0.12, go: mk(0, 15) - 0.06, alone: mk(0, 17) - 0.08, empty: mk(0, 19) - 0.08, left: mk(1, 0) - 0.12, gate: mk(1, 6) - 0.10, road: mk(2, 0) - 0.15, sea };
  const DAY = { sat: 1.12, con: 0.36, expo: 1.10, tint: [1.03, 1, 0.96] }, SHADE = { sat: 1.0, con: 0.14, expo: 1.30, tint: [1.01, 1, 1.0] };
  const P = await people(K, ['villager1:~turn', 'villager2:turn', 'villager3:turn'], { grade: DAY, sun: [0.80, 0.53, -0.40], base: D.basePeople });
  const YOU = [10.2, -0.62];                                                        // where he stands in the square: metres ahead, metres to the right
  const haze = (c, api, t, at, o = {}) => dust(c, K, api, t, { at, t0: -4, t1: dur, n: 110, spread: [7, 5], rise: 0.35, wind: 0.8, size: 0.9, a: 0.10, life: 5, ...o });

  // ---- the men in the square: [man, cloth, looks to the right, metres ahead, metres to the right, when he turns round and goes, options]
  const MEN = [
    ['villager2', 'a', 0, 11.7, 1.00, T.go + 0.05], ['villager3', 'b', 0, 12.7, 1.95, T.go + 0.50],                                   // these two go first
    ['villager1', 'c', 1, 11.9, -2.55, T.empty + 0.10], ['villager3', 'd', 0, 14.4, -2.70, T.empty + 0.48],
  ];
  const men = (t, list, o = {}) => list.map((i) => { const [man, k, flip, a, r, goes] = MEN[i]; return goer(P, man, [a, r], { t, goes, flip: !!flip, grade: cloth(DAY, k), ...o }); });
  const back = (t, man, k, spot, o) => P.man(man, 'turn', spot, { still: 16, grade: cloth(DAY, k), shade: 0.62, ...o });              // near the lens, with his back to us, cut by the frame
  const SOFT = [['villager1', 'b', 1, 7.0, -2.27, 7], ['villager3', 'c', 0, 8.8, 2.42, 4]], soft = (t) => SOFT.map(([man, k, flip, a, r, blur]) => P.man(man, 'turn', [a, r], { still: 0, flip: !!flip, blur, grade: cloth(DAY, k), shade: 0.80 }));       // soft, cut by the edges of the frame: nobody can count the men
  const him = (t, o = {}) => light('yunus', YOU, { tilt: 0.02 * Math.sin(t * 1.3), ...o });

  // ---- his way: down the street and out of the gate; then the road round the town
  const outAt = (t) => [0.10 * Math.sin((t - T.gate) * 0.8), 4.4 - 1.62 * Math.max(0, t - T.gate) - 0.06 * Math.max(0, t - T.gate - 2) ** 2];
  const R0 = along([-11.6, -25.9]), roadAt = (t) => ROAD.at(R0 + 1.7 * (t - T.road)).p, C0 = along([-8.8, -24.6]), coverAt = (t) => ROAD.at(C0 + 1.9 - 0.85 * t).p;                      // on the cover he goes up to the gate
  const arch = (c, api, draw) => {                                                                              // only in the opening of the gate (town3d.py: a round arch, 3.3 m wide, its spring 2.55 m high): no bird on the wall
    const q = Array.from({ length: 25 }, (_, i) => { const a = Math.PI * i / 24; return api.project([1.52 * Math.cos(a), -0.6, 23.40 + 1.52 * Math.sin(a)]); }); c.beginPath(); for (const e of [api.project([1.52, -0.6, 21.3]), ...q, api.project([-1.52, -0.6, 21.3])]) c.lineTo(e.x, e.y); c.closePath(); c.clip(); draw();
  };
  const S = { sq: { set: 'town_aft', id: 's1', grade: DAY }, st: { set: 'town_aft', id: 'g1', grade: SHADE }, rd: { set: 'town_aft', id: 'r1', grade: DAY } };
  const lay = (id) => order(F.sets.town_aft.layers(id));

  const shots = [
    { a: 0, b: T.street, ...S.rd, cam: (u) => ({ x: L(0.25, -0.25, u), z: L(0, 1.3, io(u)), yaw: L(-1.2, -2.6, io(u)) }),
      over: (c, api, t) => { band(c, 1 - ss(T.street - 0.75, T.street - 0.15, t), [146, 162, 192]); birds(c, K, t, { n: 5, y: 520, v: -58, x0: 760, s: 8 }); }, under: (c, api, t) => haze(c, api, t, [-12, -18, 17.5]),
      cast: (t) => [light('yunus', 0, { at: coverAt(t), h: 2.0, walk: 1 })] },
    { a: T.street, b: T.square, ...S.st, cam: (u) => { const e = L(u, io(u), 0.5); return { x: L(0.18, -0.18, e), z: L(0.05, 1.25, e), y: L(-0.05, 0.06, e), yaw: L(0.7, -0.9, e) }; }, focus: (u) => ({ dist: L(12.6, 7.4, u), k: 1.3 }),
      under: (c, api, t) => haze(c, api, t, [0, 3, 21.2], { spread: [1.6, 5], n: 70, a: 0.13 }), over: (c, api, t) => arch(c, api, () => birds(c, K, t, { n: 4, y: 640, v: 40, x0: 470, s: 6, from: T.street, col: 'rgba(70,60,60,0.6)' })),
      cast: (t) => { const e = pr(t, T.street, T.square), y = L(3.6, 8.3, e * (1.12 - 0.12 * e)); return [light('yunus', 0, { at: [L(-0.25, 0.10, e), y], walk: 0.9, say: 0 })]; } },
    { a: T.square, b: T.go, ...S.sq, cam: (u) => ({ x: L(-0.30, 0.18, io(u)), z: L(-0.2, 0.75, io(u)), yaw: L(-1.0, 0.4, io(u)) }), focus: { dist: 10.8, k: 1.1 }, under: (c, api, t) => haze(c, api, t, [0, 36, 21.2]),
      cast: (t) => { const e = K.ease.outCubic(pr(t, T.square - 0.8, T.square + 0.9)); return [him(t, { spot: [YOU[0] - 0.9 * (1 - e), YOU[1] - 0.35 * (1 - e)], walk: 1 - ss(T.square + 0.3, T.square + 0.9, t), say: 0.42 * talk(K, t, mk(0, 14) - 0.05, T.go + 0.2) }), ...men(t, [0, 1, 2, 3]), back(t, 'villager2', 'd', [6.5, 1.80], { blur: 9 }), ...soft(t)]; } },
    { a: T.go, b: T.alone, ...S.sq, cam: (u) => aim(F.sets.town_aft, 's1', F.sets.town_aft.spot('s1', 11.6, 0.55).map((v, i) => v + (i === 2 ? 1.0 : 0)), L(610, 560, io(u)), 800, { x: L(0.15, 0.40, u), z: 1.2, zoom: 1.10 }), focus: { dist: 10.8, k: 1.6 }, under: (c, api, t) => haze(c, api, t, [0, 36, 21.2]),
      cast: (t) => [him(t), ...men(t, [0, 1])] },
    { a: T.alone, b: T.empty, ...S.sq, cam: (u) => aim(F.sets.town_aft, 's1', F.sets.town_aft.spot('s1', YOU[0], YOU[1]).map((v, i) => v + (i === 2 ? 0.75 : 0)), 540, 880, { x: L(-0.55, -0.15, io(u)), z: L(3.0, 3.9, io(u)), y: L(-0.1, -0.2, u) }), focus: { dist: 6.6, k: 3.2 }, under: (c, api, t) => haze(c, api, t, [0, 36, 21.2]),
      cast: (t) => [him(t, { say: 0.30 * talk(K, t, T.alone + 0.1, T.empty - 0.2) })] },
    { a: T.empty, b: T.left, ...S.sq, cam: (u) => ({ x: L(0.30, -0.10, io(u)), z: L(0.7, 0.2, io(u)), yaw: L(-0.6, -1.2, io(u)) }), focus: { dist: 11.6, k: 1.1 }, under: (c, api, t) => haze(c, api, t, [0, 36, 21.2]),
      cast: (t) => [him(t, { dip: 4 * ss(T.empty + 0.8, T.empty + 1.8, t) }), ...men(t, [2, 3])] },
    { a: T.left, b: T.gate, ...S.sq, cam: (u) => { const e = io(u); return { x: L(-0.35, 0.25, e), z: L(2.6, -0.35, e), y: L(-0.15, 0.45, e), yaw: L(-3.2, -0.6, e), pitch: L(-0.8, -1.4, e) }; }, focus: (u) => ({ dist: L(7.8, 10.6, io(u)), k: L(2.0, 0.9, u) }), under: (c, api, t) => haze(c, api, t, [0, 36, 21.2]), over: (c, api, t) => birds(c, K, t, { n: 5, y: 330, v: 90, x0: -40, s: 9, from: T.left, seed: 3 }),
      cast: (t) => [him(t, { dip: 4, alpha: 1 })] },
    { a: T.gate, b: T.road, ...S.st, cam: (u) => ({ x: L(-0.12, 0.10, u), z: L(0.35, 0.05, io(u)), yaw: L(0.4, -0.2, u) }), focus: (u, t) => ({ dist: Math.min(17, 16.5 - outAt(t)[1]), k: 1.2 }), over: (c, api, t) => arch(c, api, () => birds(c, K, t, { n: 3, y: 650, v: -30, x0: 640, s: 6, from: T.gate, seed: 5, col: 'rgba(70,60,60,0.6)' })),
      under: (c, api, t) => haze(c, api, t, [0, 3, 21.2], { spread: [1.6, 5], n: 70, a: 0.13 }), cast: (t) => [light('yunus', 0, { at: outAt(t), walk: 1, tilt: 0.02 })] },
    { a: T.road, b: T.sea, ...S.rd, cam: (u, t) => { const e = io(pr(t, T.road - 0.1, T.sea + 0.1)); return { x: L(0.1, -0.3, e), z: L(0.2, 1.4, e), yaw: L(-1.5, -8.4, e) }; }, over: (c, api, t) => birds(c, K, t, { n: 5, y: 560, v: -120, x0: 900, s: 9, from: T.road, seed: 7 }), under: (c, api, t) => haze(c, api, t, [-16, -20, 16.5]),
      cast: (t) => [light('yunus', 0, { at: roadAt(t), walk: 1, tilt: -0.03 })] },
  ];
  for (const s of shots) Object.defineProperty(s, 'layers', { get: () => lay(s.id) });
  F = await film(K, D, { base: D.base3d, sets: { town_aft: ['r1', 'g1', 's1'], ...ship.sets }, shots: [...shots, ...ship.shots] });
  CUTS = [...(ship.cuts || [])];
}

export default {
  style: 'story', setup, draw: (c, t) => (CUTS.length ? drawWithCuts(c, K, F, t, CUTS) : F.draw(c, t)), empty: (t) => F.empty(t),
  hookRegion: { top: 250, bottom: 690 }, hookBias: 0.12, endRegion: { top: 220, bottom: 1180 }, endBias: 0.2,
  scrim: 0.22, hookScrim: 0.05, hookShimmer: 0, vignette: 0.28, grain: 0.02,
};
