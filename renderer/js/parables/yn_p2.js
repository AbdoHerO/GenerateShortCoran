// Yunus, Part 2 «وسط الأمواج» (37:141-142): the laden ship in great waves at night, then the deep. Test scene of the new series.
// Places: pipeline/plates3d/storm3d.py and storm_deck.py (the ship), a live sea (ocean3d.js), a live deep with the great fish (deep3d.js).
// LOOK: sea #16262f to #0b1519, crests #2f5a4c, foam #b9c6c8, clouds #1d2829; ONE warm light, the clay lamp on the mast #ffb45e, on wood #8a5a34;
//   a faint cool light behind the clouds, behind on the left; the deep #050b0d to #0d3138; the blue light #6fc0ff is the clearest thing in every picture.
// PICTURE RULES: Yunus (peace be upon him) is only the blue labelled light. The passengers (Al-Muyassar on 37:140-141) are ordinary faceless men,
// calm, cut by the frame and lost in the dark: never a number, never "all of them". How the lots were drawn is not told: nothing is held, nothing is
// picked. Nobody pushes or throws him, nobody falls: the water beside the ship, rings, the light already below. The fish is one immense dark shape
// without mouth, teeth or eye; the swallowing is not drawn: darkness, and the light alone. Nothing for Allah, no ray, no lightning, no moon.
// Every time comes from render_data (narration marks, recited words, cards).
//
// SHOTS   cover   the ship small between two waves                          the lens floats; a wave closes over it
//   waves  «وأحاطت بها الأمواج العظيمة»      out of the wave: close at the water, the ship climbs, the lamp swings, foam
//   deck   «فاقترع ركاب السفينة»             hard cut: on board; passengers round the lamp, the blue light among them; the sea swings beyond the rail
//   cargo  «لتخفيف الحمولة خوف الغرق»         the focus comes to the goods in front, then back; a wave stands higher than the rail
//   alone  «فكان يونس من المغلوبين»           push in; the men go soft, the light alone, a little dimmer; the held moment (lamp, spray, men; never the sea)
//   water  «فألقي في البحر»                  hard cut: the water beside the hull, rings, the light already going down
//   deep   «فابتلعه الحوت», 37:142            the lens goes under with him; one take: the immense shape passes behind the light and comes nearer; darkness
//   end card                                 the light alone in the dark
import { film, light } from '../story3d.js';
import { ocean } from '../ocean3d.js';
import { deep } from '../deep3d.js';
import { people } from '../people3d.js';

const S = 1.5, Z0 = -0.45, deckZ = (lx) => Z0 + S * (1.18 + 0.30 * Math.pow(Math.abs(lx / 6.7), 2.2)), at = (lx, ly) => [S * lx, S * ly];
let F, K;

async function setup(K_, D) {
  K = K_;
  const L = K.lerp, io = K.ease.inOutSine, P = K.prog, ss = K.sstep, mk = (n, i) => D.narration[n].marks[i][1], q = D.quran[0], out = K.card('outro').start, dur = D.duration;
  const T = { waves: K.card('hook').end + 0.2, deck: mk(0, 4) - 0.12, load: mk(0, 7) - 0.25, fear: mk(0, 9) - 0.1, alone: mk(0, 11) - 0.05, held: mk(0, 14) - 0.1, water: mk(1, 0) - 0.3, dive: mk(1, 3) - 0.12, near: q.words[0].s, dark: q.words[1].s, end: q.words[2].s };
  const sea = ocean({ seed: 3, waves: [[96, 5.2, 0], [63, 2.6, 15], [42, 1.4, -22]], chop: 1.15 }), under = deep({ length: 52 });
  // each shot looks at the sea at its own moment: the one where the great waves stand as the words say
  const CLOCK = { cover: 256.5, waves: 810.5, deck: 364, water: 830.5, ...(D.clock || {}) }, now = (t) => t + (t < T.waves ? CLOCK.cover : t < T.deck ? CLOCK.waves : t < T.water ? CLOCK.deck : CLOCK.water);
  const NIGHT = { sat: 0.98, con: 0.32, expo: 1.0, tint: [1, 1, 1] }, DEEP = { sat: 1.0, con: 0.28, expo: 1.0, tint: [1, 1, 1] };
  const SKY = { dir: [-0.65, 0.70, 0.32], dark: '#161f22', light: '#8fa6a9', k: 0.30 }, MIST = '#1c2729';
  // the held moment: what hangs and flies slows down; the sea never does
  const KEYS = [[0, 1], [T.held - 0.35, 1], [T.held + 0.15, 0.10], [T.water - 0.55, 0.10], [T.water, 1], [99, 1]];
  const tau = (t) => { let a = 0; for (let i = 1; i < KEYS.length; i++) { const [ta, sa] = KEYS[i - 1], [tb, sb] = KEYS[i]; if (t <= ta) break; const te = Math.min(t, tb), u = (te - ta) / (tb - ta); a += (te - ta) * (sa + (sa + (sb - sa) * u)) / 2; } return a; };
  const ride = (t) => { const r = sea.ride(0, 0, 0, 20, now(t)); return { z: 0.95 * r.z, pitch: 0.86 * r.pitch, roll: 0.6 * r.roll }; };
  const hook = [S * 0.05, 0, deckZ(0.05) + 1.62 * S], swing = (t) => 0.13 * Math.sin(t * 2.3) + 0.05 * Math.sin(t * 3.7 + 1);
  const LAMP = (r, k) => ({ p: [0.1, 0, hook[2] - 0.5 + r.z], k });
  const afloat = (t) => { const r = ride(t); return { ship: { z: r.z, roll: r.pitch, pivot: [0, 0, 0] }, lamp: { z: r.z, roll: r.pitch + 0.8 * swing(t), pivot: hook } }; };
  const storm = (k) => (t) => { const r = ride(t); return sea.at(now(t), { hull: { heading: 0, scale: S, z: r.z + Z0, foam: 1 }, lamp: LAMP(r, k), sky: SKY, mist: MIST }); };
  // a camera that floats: h metres straight up in the world
  const rise = (st, id, c, h) => { const m = st.meta(id); return { ...c, y: (c.y || 0) + h * m.u[2], z: (c.z || 0) + h * m.f[2] }; };
  const aim = (st, id, c, p, x, y) => { const o = { yaw: 0, pitch: 0, ...c }; for (let i = 0; i < 6; i++) { const cam = st.camera(id, o), s = st.project(cam, p), k = 57.3 * cam.tan[1] / 960; o.yaw += (s.x - x) * k; o.pitch -= (s.y - y) * k; } return o; };
  const wash = (x, y, t, n = 3) => sea.height(x, y, now(t), n);
  // ---- the deck
  const men = await people(K, D.men || ['villager1:stand', 'villager2:stand', 'villager3:stand', 'sailor1:stand', 'sailor2:stand', 'sailor3:stand'], { grade: { sat: 0.80, con: 0.42, expo: 0.52, tint: [1.12, 0.86, 0.62] }, sun: null, base: D.basePeople });
  // [man, forward, to port (ship coordinates), 1: on the right of the picture]. The sprites are lit from the left: on the left they are drawn mirrored, so that the lamp between them lights both sides
  const CREW = [['villager1', -0.78, 0.98, 0], ['villager3', 0.30, 0.80, 0], ['sailor2', 0.98, 1.12, 0], ['sailor3', 1.35, 0.62, 0], ['villager2', -0.55, -1.00, 1], ['sailor1', 0.42, -0.82, 1], ['villager1', 1.05, -1.22, 1], ['villager3', 1.38, -0.66, 1], ['villager2', -2.42, 0.80, 0], ['sailor1', -2.30, -0.86, 1]];
  const mirrored = (o, port) => { const d0 = o.draw; return { ...o, draw: (c, api, f) => { const p = api.project([...o.at, deckZ(o.at[0] / S)]), a1 = { ...api, t: tau(api.t) + 0.6 * o.at[0] }; c.save(); if (port) { c.translate(2 * p.x, 0); c.scale(-1, 1); } d0(c, a1, f); c.restore(); } }; };
  // their shadows on the planks, away from the lamp
  const shades = (c, api) => { c.save(); c.globalCompositeOperation = 'multiply'; c.filter = 'blur(7px)'; for (const [, lx, ly] of CREW) { const [x, y] = at(lx, ly), dx = x - hook[0], dy = y - hook[1], l = Math.hypot(dx, dy), u = [dx / l, dy / l], z = deckZ(lx) + 0.01, q = (f, w) => api.project([x + u[0] * f - u[1] * w, y + u[1] * f + u[0] * w, z]), P0 = [q(-0.05, -0.16), q(-0.05, 0.16), q(1.7, 0.42), q(1.7, -0.42)]; if (P0.some((p) => p.z < 0.8)) continue;
    const g = c.createLinearGradient(P0[0].x, P0[0].y, P0[3].x, P0[3].y); g.addColorStop(0, 'rgba(20,11,6,0.75)'); g.addColorStop(1, 'rgba(20,11,6,0)'); c.fillStyle = g; c.beginPath(); P0.forEach((p, i) => (i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y))); c.fill(); } c.restore(); };
  const HIM = at(-0.30, -0.10);
  const deckCam = (t) => { const g = io(P(t, T.alone - 0.5, T.held + 0.7)), u = io(P(t, T.deck, T.alone)), r = ride(t); return { x: L(-0.10, 0.06, u) + 0.02 * Math.sin(t * 1.1), y: 0.02, z: L(-0.25, 0.20, u) + 1.05 * g, pitch: L(-3.6, -3.0, u) - 1.6 * g, zoom: 1 + 0.10 * g, roll: 14 * r.roll }; };
  const board = (t) => { const r = ride(t); return { z: r.z, pitch: 26 * r.pitch, roll: 26 * r.roll }; };
  const deckLens = (u, t) => { const cam = { near: 2.1, him: 6.1 }, a = io(P(t, T.load, T.load + 0.45)) * (1 - io(P(t, T.fear, T.fear + 0.5))), g = io(P(t, T.alone - 0.1, T.alone + 0.8)); return { dist: L(L(cam.him + 0.6, cam.near, a), 4.8, g), k: L(1.7, 3.6, Math.max(a, g)) }; };
  // ---- the water beside the hull, and below it
  const SPOT = [1.5, -6.2], fallen = (t) => -1.9 - 2.6 * Math.pow(P(t, T.water - 0.1, T.dive + 0.5), 1.25);
  const sink = (t) => { const s = Math.max(0, t - T.dive); return -4.6 - 7.4 * (1 - Math.exp(-s * 0.42)); };
  const deepCam = (t) => { const s = t - T.dive, e = io(P(t, T.dive, T.dark)), b = io(P(t, T.end, dur)); return { x: L(-0.9, 0, e), z: L(-0.6, 2.2, e) - 2.0 * b, y: sink(t - 0.25) + 0.85 + 7.0 - 0.10 * Math.sin(s), pitch: L(4.0, 1.0, e) }; };
  const fishAt = (t) => { const s = t - T.dive, dir = 166 * Math.PI / 180, nose = [7.5 - 7.4 * s, 20 - 1.9 * s, sink(t) + 1.2 - 0.25 * s]; return { p: [nose[0] - 26 * Math.cos(dir), nose[1] - 26 * Math.sin(dir), nose[2]], head: 166, swim: s * 1.15 }; };
  const specks = (c, api, t) => { const g = sink(t), a0 = [api.cam.p[0], api.cam.p[1] + 6, api.cam.p[2]]; c.save();
    for (let i = 0; i < 170; i++) { const r = (k) => K.rnd(i, k), m = (v, n) => ((v % n) + n) % n - n / 2, x = a0[0] + m(r(1) * 12 + 0.10 * t * (r(5) - 0.5) - a0[0], 12), y = a0[1] - 5 + 11 * r(2), z = a0[2] + m(r(3) * 14 + 0.12 * t * (0.4 + r(6)) - a0[2], 14), p = api.project([x, y, z]); if (p.z < 0.7) continue;
      const d = Math.hypot(x, y, z - g - 0.8), b = 0.9 / (1 + d * d * 0.35), amb = 0.16 * Math.exp(g * 0.07) * (1 - P(t, T.dark, T.end)), w = Math.min(7, (0.006 + 0.012 * r(4)) * p.k); c.fillStyle = `rgba(${Math.round(L(150, 150, b))},${Math.round(L(176, 214, b))},${Math.round(L(172, 255, b))},${Math.min(0.85, amb + b).toFixed(3)})`; c.beginPath(); c.arc(p.x, p.y, w, 0, 7); c.fill(); }
    c.restore(); };
  // air that goes up from where the light went down
  const bubbles = (c, api, t) => { c.save(); for (let i = 0; i < 150; i++) { const r = (k) => K.rnd(i, k + 20), t0 = T.dive - 0.35 + 1.5 * r(1) * r(1), s = t - t0; if (s < 0 || s > 2.6) continue; const w = 0.35 * (1 + s) , x = (r(2) - 0.5) * 2.2 * w + 0.08 * Math.sin(s * 9 + i), y = (r(3) - 0.5) * 1.6 * w, z = sink(t0) + 0.6 + 1.6 * r(4) + (1.3 + 1.5 * r(5)) * s, p = api.project([x, y, z]); if (p.z < 0.7) continue; const R = Math.min(16, (0.010 + 0.032 * r(6) * r(6)) * p.k), a = Math.min(1, s * 6) * Math.min(1, (2.6 - s)) * 0.7;
      c.strokeStyle = `rgba(176,214,224,${(0.75 * a).toFixed(3)})`; c.lineWidth = Math.max(0.8, R * 0.16); c.fillStyle = `rgba(120,180,200,${(0.10 * a).toFixed(3)})`; c.beginPath(); c.arc(p.x, p.y, R, 0, 7); c.fill(); c.stroke(); c.fillStyle = `rgba(225,245,250,${(0.8 * a).toFixed(3)})`; c.beginPath(); c.arc(p.x - R * 0.35, p.y - R * 0.35, Math.max(0.6, R * 0.18), 0, 7); c.fill(); } c.restore(); };

  const O = (n) => F.sets[n];
  const shots = [
    { a: 0, b: T.waves, set: 'storm3d', id: 's1', layers: ['water', 'ship', 'lamp'], grade: NIGHT, water: storm(5), move: afloat, drift: 0.0016,
      cam: (u, t) => { const e = io(u), w = wash(53, -80, t); return rise(O('storm3d'), 's1', { zoom: L(1, 1.05, e), yaw: L(0.3, -0.3, e) }, Math.max(0.55 * w, sea.clear(55, -83, -55, 83, now(t)) - 2.6)); },
      over: (c, api, t) => sea.spray(c, api, now(t), { at: [22, -34], span: 90, n: 900, size: 1.6, a: 0.5 }) },
    { a: T.waves, b: T.deck, set: 'storm3d', id: 's2', layers: ['water', 'ship', 'lamp'], grade: NIGHT, water: storm(2.2), move: afloat, drift: 0.0016,
      cam: (u, t) => { const e = io(u), h = Math.max(0.45 * wash(-18, -31, t), sea.clear(-18, -31, 19, 31, now(t)) - 1.6), r = ride(t); return aim(O('storm3d'), 's2', rise(O('storm3d'), 's2', { x: L(-0.4, 0.6, e), zoom: L(1, 1.06, e) }, h), [0.5, 0, 1.2 + 0.75 * r.z], 545, 800); },
      over: (c, api, t) => sea.spray(c, api, now(t), { at: [-6, -10], span: 46, n: 900, size: 1.0, a: 0.55 }) },
    { a: T.deck, b: T.water, set: 'storm_deck', id: 'k1', layers: ['water', 'ship', 'lamp'], grade: NIGHT, water: storm(1.4), world: board, drift: 0.0016, focus: deckLens, cam: (u, t) => deckCam(t),
      under: shades,
      move: (t) => ({ lamp: { roll: swing(tau(t)) + 0.4 * ride(t).roll, pivot: hook } }),
      cast: (t) => { const g = ss(T.alone, T.alone + 1.4, t), v = tau(t); return [...CREW.map(([m, lx, ly, f]) => mirrored(men.man(m, 'stand', { at: at(lx, ly) }, { shade: (lx < -2 ? 0.55 : 1) - 0.28 * g }), !f)), light('yunus', 0, { at: HIM, h: 1.75, dip: 13 * g, alpha: 1, say: -0.16 * g, tilt: 0.03 * Math.sin(v * 1.3) })]; } },
    { a: T.water, b: T.dive, set: 'storm3d', id: 'w1', layers: ['water', 'ship'], grade: NIGHT, move: afloat,
      water: (t) => { const r = ride(t), h = wash(...SPOT, t); return sea.at(now(t), { hull: { heading: 0, scale: S, z: r.z + Z0, foam: 0.8 }, lamp: LAMP(r, 0.9), sky: SKY, mist: MIST, ring: { p: SPOT, t0: now(T.water) - 0.55, k: 0.9 }, under: { p: [...SPOT, h + fallen(t) + 0.7], k: 1.1 } }); },
      cam: (u, t) => { const h = wash(...SPOT, t), d = K.ease.inCubic(P(t, T.dive - 0.42, T.dive)); return rise(O('storm3d'), 'w1', { zoom: L(1, 1.08, io(u)), pitch: 0 }, h - 4.9 * d); },
      cast: (t) => [light('yunus', 0, { at: [...SPOT, wash(...SPOT, t) + fallen(t)], float: true, blur: L(3, 9, P(t, T.water, T.dive)), alpha: L(0.80, 0.45, P(t, T.water, T.dive)), tilt: 0.06 * Math.sin(t * 4) })] },
    { a: T.dive, b: dur + 1, set: 'deep3d', id: 'd1', layers: ['water'], grade: DEEP, cam: (u, t) => deepCam(t),
      water: (t) => under.at(t, { fish: { ...fishAt(t), k: 1 - ss(T.dark + 0.4, T.end + 0.5, t) }, light: { p: [0, 0, sink(t) + 0.8], k: 1 + 0.10 * Math.sin(t * 1.7) }, top: 1.0, dark: ss(T.near + 0.5, T.end + 0.1, t) }),
      under: specks, over: bubbles, cast: (t) => [light('yunus', 0, { at: [0, 0, sink(t)], float: true, tilt: 0.05 * Math.sin(t * 1.1) * Math.exp(-(t - T.dive) * 0.25) })] },
  ];
  F = await film(K, D, { base: D.base3d, sets: { storm3d: ['s1', 's2', 'w1'], storm_deck: ['k1'], deep3d: ['d1'] }, shots });
}

export default {
  style: 'story', setup, draw: (c, t) => F.draw(c, t), empty: (t) => F.empty(t),
  hookRegion: { top: 250, bottom: 690 }, hookBias: 0.12, endRegion: { top: 220, bottom: 1180 }, endBias: 0.2,
  scrim: 0.22, vignette: 0.30, grain: 0.02,
};
