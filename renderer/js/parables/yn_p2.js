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
//   cargo  «لتخفيف الحمولة»                 hard cut: the goods at the rail, roped, the deck leaning, the sea right behind them
//   deck   «خوف الغرق»                       back on board: a wave stands higher than the rail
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
  const sea = ocean({ seed: 3, waves: [[96, 5.2, 0], [63, 2.6, 15], [42, 1.4, -22]], chop: 1.15 }), under = deep({ length: 32 });
  // each shot looks at the sea at its own moment: the one where the great waves stand as the words say
  const CLOCK = { cover: 256.5, waves: 810.5, deck: 364, water: 830.5, ...(D.clock || {}) }, now = (t) => t + (t < T.waves ? CLOCK.cover : t < T.deck ? CLOCK.waves : t < T.water ? CLOCK.deck : CLOCK.water);
  const NIGHT = { sat: 1.0, con: 0.30, expo: 1.22, tint: [1, 1, 1] }, DEEP = { sat: 1.0, con: 0.28, expo: 1.0, tint: [1, 1, 1] };
  const SKY = { dir: [-0.65, 0.70, 0.32], dark: '#161f22', light: '#8fa6a9', k: 0.30 }, MIST = '#1c2729';
  // the held moment: what hangs and flies slows down; the sea never does
  const KEYS = [[0, 1], [T.held - 0.35, 1], [T.held + 0.15, 0.10], [T.water - 0.55, 0.10], [T.water, 1], [99, 1]];
  const tau = (t) => { let a = 0; for (let i = 1; i < KEYS.length; i++) { const [ta, sa] = KEYS[i - 1], [tb, sb] = KEYS[i]; if (t <= ta) break; const te = Math.min(t, tb), u = (te - ta) / (tb - ta); a += (te - ta) * (sa + (sa + (sb - sa) * u)) / 2; } return a; };
  const ride = (t) => { const r = sea.ride(0, 0, 0, 20, now(t)); return { z: 0.95 * r.z, pitch: 0.86 * r.pitch, roll: 0.6 * r.roll }; };
  const hook = [S * 0.05, 0, deckZ(0.05) + 1.62 * S], swing = (t) => 0.13 * Math.sin(t * 2.3) + 0.05 * Math.sin(t * 3.7 + 1);
  const LAMP = (r, k) => ({ p: [0.1, 0, hook[2] - 0.5 + r.z], k });
  // the ship pitches in the plane of the picture; the hook goes with the mast, and the lamp hangs from the hook
  const tip = (id, p, a) => { const m = F.sets.storm3d.meta(id), h = p[0] * m.r[0] + p[1] * m.r[1], d = h * Math.cos(a) - p[2] * Math.sin(a) - h; return [p[0] + d * m.r[0], p[1] + d * m.r[1], h * Math.sin(a) + p[2] * Math.cos(a)]; };
  const hang = (t) => 0.25 * ride(t).pitch + 0.8 * swing(t);                                  // it stays nearer to upright than the mast
  const afloat = (id) => (t) => { const r = ride(t), o = tip(id, hook, r.pitch); return { ship: { z: r.z, roll: r.pitch, pivot: [0, 0, 0] }, lamp: { x: o[0] - hook[0], y: o[1] - hook[1], z: o[2] - hook[2] + r.z, roll: hang(t), pivot: hook } }; };
  // seen from far the lamp is only a white point: its flame's colour and a small warm halo in the wet air
  const halo = (c, api, t, k) => { const v = ride(t), o = tip(api.id, hook, v.pitch), e = tip(api.id, [0, 0, -0.52], hang(t)), q = api.project([o[0] + e[0], o[1] + e[1], o[2] + e[2] + v.z]), f = 1 + 0.10 * Math.sin(t * 11) + 0.07 * Math.sin(t * 17 + 2);
    c.save(); for (const [mode, R, col, a] of [['multiply', 0.30, '255,176,84', 0.95], ['screen', 1.5, '255,150,60', 0.42 * k * f], ['screen', 0.42, '255,190,110', 0.55 * k * f]]) { const w = Math.max(3, R * q.k), g = c.createRadialGradient(q.x, q.y, 0, q.x, q.y, w); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(mode === 'multiply' ? 0.55 : 0.25, `rgba(${col},${mode === 'multiply' ? a : a * 0.45})`); g.addColorStop(1, `rgba(${col},0)`); c.globalCompositeOperation = mode; c.fillStyle = g; c.fillRect(q.x - w, q.y - w, 2 * w, 2 * w); } c.restore(); };
  const lean = (id, t) => ({ roll: ride(t).pitch, r: F.sets.storm3d.meta(id).r, pivot: -Z0 });
  const storm = (k, id) => (t) => { const r = ride(t); return sea.at(now(t), { hull: { heading: 0, scale: S, z: r.z + Z0, foam: 1, ...(id ? { lean: lean(id, t) } : {}) }, lamp: LAMP(r, k), sky: SKY, mist: MIST }); };
  // a camera that floats: h metres straight up in the world
  const rise = (st, id, c, h) => { const m = st.meta(id); return { ...c, y: (c.y || 0) + h * m.u[2], z: (c.z || 0) + h * m.f[2] }; };
  const aim = (st, id, c, p, x, y) => { const o = { yaw: 0, pitch: 0, ...c }; for (let i = 0; i < 6; i++) { const cam = st.camera(id, o), s = st.project(cam, p), k = 57.3 * cam.tan[1] / 960; o.yaw += (s.x - x) * k; o.pitch -= (s.y - y) * k; } return o; };
  const wash = (x, y, t, n = 3) => sea.height(x, y, now(t), n);
  // a wave closes over the lens (q 0..1) and runs off it again: dark water with a torn, brighter edge and air in it
  const swell = (c, q, t, off) => { if (q <= 0) return; const W = 1080, H = 1920, top = L(H + 160, -260, q), sl = off ? -0.16 : 0.24, y = (x) => top + sl * (x - W / 2) + 58 * Math.sin(x * 0.0052 + t * 5 + (off ? 2 : 0)) + 22 * Math.sin(x * 0.015 - t * 9) + 7 * Math.sin(x * 0.047 + t * 13);
    const path = (d) => { c.beginPath(); c.moveTo(-20, H + 20); for (let x = -20; x <= W + 20; x += 12) c.lineTo(x, y(x) + d); c.lineTo(W + 20, H + 20); c.closePath(); };
    c.save(); const g = c.createLinearGradient(0, top - 60, 0, top + 620); g.addColorStop(0, 'rgba(47,90,80,0.55)'); g.addColorStop(0.12, 'rgba(28,62,58,0.90)'); g.addColorStop(0.45, 'rgba(15,36,38,0.98)'); g.addColorStop(1, 'rgba(9,20,24,1)');
    c.fillStyle = 'rgba(60,104,94,0.30)'; path(-16); c.fill(); c.fillStyle = g; path(0); c.fill(); c.clip();
    for (let i = 0; i < 260; i++) { const x = K.rnd(i, 61) * W, d = 460 * K.rnd(i, 62) ** 2.4, z = y(x) + 6 + d, R = 1.5 + 9 * K.rnd(i, 63) ** 3; c.fillStyle = `rgba(185,198,200,${(0.42 * (1 - d / 470)).toFixed(3)})`; c.beginPath(); c.ellipse(x, z, R * 1.3, R, 0, 0, 7); c.fill(); }
    c.restore(); };
  // ---- the deck
  // the passengers, gathered around the lamp in twos and threes, some with their backs to us: [man, action, forward, to port (ship coordinates), mirrored, held frame]
  const CREW = [['villager3', 'stand', 0.06, 0.66, 1], ['sailor2', 'stand', 0.46, 0.98, 1], ['sailor1', 'stand', 1.38, 0.46, 0], ['villager1', '~turn', -1.62, 0.86, 0, 16],
    ['villager2', 'stand', -0.46, -0.86, 0], ['sailor3', 'stand', 0.02, -1.24, 0], ['villager3', 'stand', 1.20, -0.98, 1], ['sailor2', 'stand', 1.36, -0.60, 0], ['sailor1', 'stand', -1.80, -1.16, 0]];
  const men = await people(K, [...new Set(CREW.map(([m, a]) => `${m}:${a}`))], { grade: { sat: 0.76, con: 0.38, expo: 1.25, tint: [1.12, 0.84, 0.58] }, sun: null, base: D.basePeople });
  // the lamp's light on a man, painted inside his own shape: a round body, bright on the side that faces the lamp, dark on the far side, darker with the distance
  const byLamp = (cam, x, y, mirror) => { const d = [hook[0] - x, hook[1] - y], l = Math.hypot(...d), h = Math.hypot(cam.f[0], cam.f[1]), lx = (mirror ? -1 : 1) * (d[0] * cam.r[0] + d[1] * cam.r[1]) / l, lz = -(d[0] * cam.f[0] + d[1] * cam.f[1]) / h / l, E = 1.75 / (1 + 0.10 * l * l);
    return (g, o) => { const R = 0.36 * o.ppm, q = g.createLinearGradient(o.x - R, 0, o.x + R, 0); for (let i = 0; i <= 16; i++) { const s = i / 8 - 1, n = Math.max(0, s * lx + Math.sqrt(1 - s * s) * lz), a = 1 - Math.min(1, 0.13 + E * (0.09 + 0.95 * n ** 0.8)); q.addColorStop(i / 16, `rgba(8,11,16,${a.toFixed(3)})`); }
      g.fillStyle = q; g.fillRect(0, 0, 1400, 1100); const w = g.createLinearGradient(0, o.y - 1.25 * o.ppm, 0, o.y); w.addColorStop(0, 'rgba(8,11,16,0)'); w.addColorStop(1, 'rgba(8,11,16,0.42)'); g.fillStyle = w; g.fillRect(0, 0, 1400, 1100); }; };
  const passenger = ([m, a, lx, ly, mirror, still], dim) => { const xy = at(lx, ly), o = men.man(m, a.replace('~', ''), { at: [...xy, deckZ(lx)] }, { flip: a[0] === '~', still, shade: dim }), d0 = o.draw, own = 0.6 * lx;
    return { ...o, draw: (c, api, f) => { const p = api.project([...xy, deckZ(lx)]), v = tau(api.t); f.lit = byLamp(api.cam, ...xy, mirror); c.save(); c.translate(p.x, p.y); c.rotate(0.006 * Math.sin(v * 0.9 + own * 7)); if (mirror) c.scale(-1, 1); c.translate(-p.x, -p.y); d0(c, { ...api, t: v + own }, f); c.restore(); } }; };
  // their shadows on the planks, away from the lamp: long, soft, fading out
  const shades = (c, api) => { c.save(); c.globalCompositeOperation = 'multiply'; for (const [, , lx, ly] of CREW) { const [x, y] = at(lx, ly), dx = x - hook[0], dy = y - hook[1], l = Math.hypot(dx, dy), u = [dx / l, dy / l], len = Math.min(2.6, 1.1 + 0.55 * l), z = deckZ(lx) + 0.01, q = (f, w) => api.project([x + u[0] * f - u[1] * w, y + u[1] * f + u[0] * w, z]);
    for (const [w0, w1, a] of [[0.15, 0.30, 0.5], [0.22, 0.50, 0.42]]) { const P0 = [q(-0.08, -w0), q(-0.08, w0), q(len, w1), q(len, -w1)], a0 = q(0, 0), a1 = q(len, 0); if (P0.some((p) => p.z < 0.7)) continue; c.filter = `blur(${Math.min(22, 0.05 * a0.k).toFixed(1)}px)`;
      const g = c.createLinearGradient(a0.x, a0.y, a1.x, a1.y); g.addColorStop(0, `rgba(16,9,6,${a})`); g.addColorStop(0.55, `rgba(16,9,6,${a * 0.55})`); g.addColorStop(1, 'rgba(16,9,6,0)'); c.fillStyle = g; c.beginPath(); P0.forEach((p, i) => (i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y))); c.fill(); } } c.restore(); };
  const HIM = at(-0.30, -0.10);
  const deckCam = (t) => { const g = io(P(t, T.alone - 0.5, T.held + 0.7)), u = io(P(t, T.deck, T.alone)), r = ride(t); return { x: L(-0.04, 0.06, u) + 0.02 * Math.sin(t * 1.1), y: 0.02, z: L(-0.10, 0.22, u) + 1.05 * g, pitch: L(-2.5, -2.7, u) - 1.6 * g, zoom: 1 + 0.10 * g, roll: 11 * r.roll }; };
  // its openings glow in the colour of the flame, not white
  const flame = (c, api) => { const v = tau(api.t), a = swing(v) + 0.4 * ride(api.t).roll, m = F.sets.storm_deck.meta('k1'), q = api.project([hook[0] + 0.52 * Math.sin(a) * m.r[0], hook[1] + 0.52 * Math.sin(a) * m.r[1], hook[2] - 0.52 * Math.cos(a)]), w = 0.34 * q.k, g = c.createRadialGradient(q.x, q.y, 0, q.x, q.y, w); g.addColorStop(0, 'rgba(255,196,112,0.9)'); g.addColorStop(0.45, 'rgba(255,196,112,0.8)'); g.addColorStop(1, 'rgba(255,196,112,0)'); c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = g; c.fillRect(q.x - w, q.y - w, 2 * w, 2 * w); c.restore(); };
  const board = (t) => { const r = ride(t); return { z: r.z, pitch: 26 * r.pitch, roll: 26 * r.roll }; };
  const deckLens = (u, t) => { const g = io(P(t, T.alone - 0.1, T.alone + 0.8)); return { dist: L(5.6, 4.7, g), k: L(1.5, 3.6, g) }; };
  const deckShot = (a, b) => ({ a, b, set: 'storm_deck', id: 'k1', layers: ['water', 'ship', 'lamp'], grade: NIGHT, water: storm(1.4), world: board, drift: 0.0016, focus: deckLens, cam: (u, t) => deckCam(t), under: (c, api, t) => { flame(c, api); shades(c, api, t); },
    move: (t) => ({ lamp: { roll: swing(tau(t)) + 0.4 * ride(t).roll, pivot: hook } }),
    cast: (t) => { const g = ss(T.alone, T.alone + 1.4, t), v = tau(t); return [...CREW.map((m) => passenger(m, 1 - 0.30 * g)), light('yunus', 0, { at: HIM, h: 1.75, dip: 13 * g, alpha: 1, say: -0.16 * g, tilt: 0.03 * Math.sin(v * 1.3) })]; } });
  const O = (n) => F.sets[n];
  // ---- the water beside the hull, and below it
  const SPOT = [1.5, -6.2], fallen = (t) => -1.9 - 2.6 * Math.pow(P(t, T.water - 0.1, T.dive + 0.5), 1.25);
  const sink = (t) => { const s = Math.max(0, t - T.dive); return -4.6 - 7.4 * (1 - Math.exp(-s * 0.42)); };
  const deepCam = (t) => { const e = io(P(t, T.dive, T.dark)), b = io(P(t, T.end, dur)), m = io(P(t, q.words[q.words.length - 1].e + 0.3, out + 0.45)), z = sink(t); return aim(O('deep3d'), 'd1', { x: L(-1.3, 0, e), z: L(-0.6, 2.2, e) - 1.9 * b, y: z + 7.0 + L(1.5, 0.7, e) + 0.06 * Math.sin(t) }, [0, 0, z], L(620, 540, e), L(L(1040, 1090, e), 1790, m)); };
  // the great fish is placed by where it stands in the picture: first far behind, high, the whole of it, from the head to the tail; then nearer, until its side is behind the light
  const FISH = { d: [66, 13], x: [0.30, -0.06], y: [0.50, 0.14] };
  const fishAt = (t) => { const s = t - T.dive, a = P(t, T.dive, T.dark + 0.6), n = io(P(t, mk(1, 4) + 0.15, T.dark + 0.35)), st = O('deep3d'), cam = st.camera('d1', deepCam(t)), d = L(FISH.d[0], FISH.d[1], n) - 2.0 * a, x = (L(FISH.x[0], FISH.x[1], K.ease.outCubic(a))) * cam.tan[0], y = L(FISH.y[0], FISH.y[1], n) * cam.tan[1];
    return { p: [0, 1, 2].map((i) => cam.p[i] + d * (cam.f[i] + x * cam.r[i] + y * cam.u[i])), head: L(196, 176, n), swim: s * 1.5 }; };
  const specks = (c, api, t) => { const g = sink(t), a0 = [api.cam.p[0], api.cam.p[1] + 6, api.cam.p[2]]; c.save();
    for (let i = 0; i < 170; i++) { const r = (k) => K.rnd(i, k), m = (v, n) => ((v % n) + n) % n - n / 2, x = a0[0] + m(r(1) * 12 + 0.10 * t * (r(5) - 0.5) - a0[0], 12), y = a0[1] - 5 + 11 * r(2), z = a0[2] + m(r(3) * 14 + 0.12 * t * (0.4 + r(6)) - a0[2], 14), p = api.project([x, y, z]); if (p.z < 0.7) continue;
      const d = Math.hypot(x, y, z - g - 0.8), b = 0.9 / (1 + d * d * 0.35), amb = 0.16 * Math.exp(g * 0.07) * (1 - P(t, T.dark, T.end)), w = Math.min(7, (0.006 + 0.012 * r(4)) * p.k); c.fillStyle = `rgba(${Math.round(L(150, 150, b))},${Math.round(L(176, 214, b))},${Math.round(L(172, 255, b))},${Math.min(0.85, amb + b).toFixed(3)})`; c.beginPath(); c.arc(p.x, p.y, w, 0, 7); c.fill(); }
    c.restore(); };
  // air that goes up from where the light went down
  const bubbles = (c, api, t) => { c.save(); for (let i = 0; i < 150; i++) { const r = (k) => K.rnd(i, k + 20), t0 = T.dive - 0.35 + 1.5 * r(1) * r(1), s = t - t0; if (s < 0 || s > 2.6) continue; const w = 0.35 * (1 + s) , x = (r(2) - 0.5) * 2.2 * w + 0.08 * Math.sin(s * 9 + i), y = (r(3) - 0.5) * 1.6 * w, z = sink(t0) + 0.6 + 1.6 * r(4) + (1.3 + 1.5 * r(5)) * s, p = api.project([x, y, z]); if (p.z < 0.7) continue; const R = Math.min(16, (0.010 + 0.032 * r(6) * r(6)) * p.k), a = Math.min(1, s * 6) * Math.min(1, (2.6 - s)) * 0.7;
      c.strokeStyle = `rgba(176,214,224,${(0.75 * a).toFixed(3)})`; c.lineWidth = Math.max(0.8, R * 0.16); c.fillStyle = `rgba(120,180,200,${(0.10 * a).toFixed(3)})`; c.beginPath(); c.arc(p.x, p.y, R, 0, 7); c.fill(); c.stroke(); c.fillStyle = `rgba(225,245,250,${(0.8 * a).toFixed(3)})`; c.beginPath(); c.arc(p.x - R * 0.35, p.y - R * 0.35, Math.max(0.6, R * 0.18), 0, 7); c.fill(); } c.restore(); };

  // the wide shot: two or three of them on deck too, small and soft, from the breast up behind the rail and the goods
  const FAR = [['villager3', 0.62, 0.30, 1], ['sailor1', -0.55, 0.10, 0], ['sailor2', 1.55, -0.05, 0]];
  const aboard = (c, api, t) => { const r = ride(t), to = (p) => { const q = tip(api.id, p, r.pitch); return [q[0], q[1], q[2] + r.z]; }; c.save(); c.beginPath(); c.moveTo(-60, -60);
    for (let i = 0; i <= 24; i++) { const lx = L(-6.6, 6.6, i / 24), u = Math.abs(lx / 6.7), p = api.project(to([S * lx, -S * 2.1 * Math.max(0, 1 - u ** 2.5) ** 0.8, Z0 + S * (1.72 + 0.42 + (lx > 0 ? 1.03 : 0.85) * u ** 2.2)])); c.lineTo(p.x, p.y); } c.lineTo(1140, -60); c.closePath(); c.clip();
    for (const [m, lx, ly, mirror] of FAR) { const p = to([...at(lx, ly), deckZ(lx)]), f = men.man(m, 'stand', { at: p }, { shade: 0.9, blur: 1.6 }); f.lit = byLamp(api.cam, ...at(lx, ly), mirror); f.done = true; const q = api.project(p); c.save(); c.translate(q.x, q.y); c.rotate(-r.pitch); if (mirror) c.scale(-1, 1); c.translate(-q.x, -q.y); f.draw(c, { ...api, t: t + lx }, f); c.restore(); } c.restore(); };

  const shots = [
    { a: 0, b: T.waves, set: 'storm3d', id: 's1', layers: ['water', 'ship', 'lamp'], grade: NIGHT, water: storm(5, 's1'), move: afloat('s1'), drift: 0.0016,
      cam: (u, t) => { const e = io(u), w = wash(53, -80, t); const r = ride(t), c = rise(O('storm3d'), 's1', { zoom: L(1, 1.05, e) }, Math.max(0.55 * w, sea.clear(55, -83, -55, 83, now(t)) - 2.6)); return rise(O('storm3d'), 's1', aim(O('storm3d'), 's1', c, [0, 0, 2.2 + 0.7 * r.z], L(500, 540, e), 905), 0); },
      over: (c, api, t) => { halo(c, api, t, 1); sea.spray(c, api, now(t), { at: [22, -34], span: 90, n: 900, size: 1.6, a: 0.5 }); swell(c, K.ease.inOutSine(P(t, T.waves - 0.42, T.waves)), t, 0); } },
    { a: T.waves, b: T.deck, set: 'storm3d', id: 's2', layers: ['water', 'ship', 'lamp'], grade: NIGHT, water: storm(2.2, 's2'), move: afloat('s2'), drift: 0.0016,
      cam: (u, t) => { const e = io(u), h = Math.max(0.45 * wash(-18, -31, t), sea.clear(-18, -31, 19, 31, now(t)) - 1.6), r = ride(t); const c = aim(O('storm3d'), 's2', rise(O('storm3d'), 's2', { x: L(-0.4, 0.6, e), zoom: L(1, 1.06, e) }, h), [0.5, 0, 1.2 + 0.75 * r.z], 545, 800); return c; },
      under: aboard,
      over: (c, api, t) => { halo(c, api, t, 0.7); sea.spray(c, api, now(t), { at: [-6, -10], span: 46, n: 900, size: 1.0, a: 0.55 }); swell(c, 1 - K.ease.inOutSine(P(t, T.waves, T.waves + 0.5)), t, 1); } },
    deckShot(T.deck, T.load),
    { a: T.load, b: T.fear, set: 'storm_deck', id: 'k2', layers: ['water', 'ship'], grade: NIGHT, water: storm(1.4), world: board, drift: 0.0016, focus: (u) => ({ dist: L(4.3, 4.0, u), k: 1.4 }),
      cam: (u, t) => ({ x: L(-0.035, 0.035, u), z: L(0.12, 0.20, u), yaw: L(-1.0, 1.2, u), zoom: L(1.03, 1.07, u), roll: 11 * ride(t).roll }) },
    deckShot(T.fear, T.water),
    { a: T.water, b: T.dive, set: 'storm3d', id: 'w1', layers: ['water', 'ship'], grade: NIGHT, move: afloat('w1'),
      water: (t) => { const r = ride(t), h = wash(...SPOT, t); return sea.at(now(t), { hull: { heading: 0, scale: S, z: r.z + Z0, foam: 0.8, lean: lean('w1', t) }, lamp: LAMP(r, 0.35), sky: SKY, mist: MIST, ring: { p: SPOT, t0: now(T.water) - 0.75, k: 0.55 }, ripple: 0.8, under: { p: [...SPOT, h + fallen(t) + 0.7], k: 0.9 } }); },
      cam: (u, t) => { const h = wash(...SPOT, t), d = K.ease.inCubic(P(t, T.dive - 0.42, T.dive)); return rise(O('storm3d'), 'w1', { ...aim(O('storm3d'), 'w1', { zoom: L(1, 1.08, io(u)) }, [SPOT[0], SPOT[1], fallen(t) + 0.8], L(500, 560, u), 850) }, h - 3.95 * d); },
      cast: (t) => [light('yunus', 0, { at: [...SPOT, wash(...SPOT, t) + fallen(t)], float: true, blur: L(3, 9, P(t, T.water, T.dive)), alpha: L(0.80, 0.45, P(t, T.water, T.dive)), tilt: 0.06 * Math.sin(t * 4) })] },
    { a: T.dive, b: dur + 1, set: 'deep3d', id: 'd1', layers: ['water'], grade: DEEP, cam: (u, t) => deepCam(t),
      water: (t) => { const f = fishAt(t); return under.at(t, { fish: { ...f, k: 1 - ss(T.dark + 0.4, T.end + 0.5, t) }, back: { p: f.p, k: 0.24 * ss(T.dive, T.dive + 0.7, t), wide: 11 }, light: { p: [0, 0, sink(t) + 0.8], k: 1 + 0.10 * Math.sin(t * 1.7) }, top: 0.85, dark: ss(T.near + 0.5, T.end + 0.1, t) }); },
      under: specks, over: bubbles, cast: (t) => [light('yunus', 0, { at: [0, 0, sink(t)], float: true, tilt: 0.05 * Math.sin(t * 1.1) * Math.exp(-(t - T.dive) * 0.25) })] },
  ];
  F = await film(K, D, { base: D.base3d, sets: { storm3d: ['s1', 's2', 'w1'], storm_deck: ['k1', 'k2'], deep3d: ['d1'] }, shots });
}

export default {
  style: 'story', setup, draw: (c, t) => F.draw(c, t), empty: (t) => F.empty(t),
  hookRegion: { top: 250, bottom: 690 }, hookBias: 0.12, endRegion: { top: 220, bottom: 1180 }, endBias: 0.2,
  scrim: 0.22, hookShimmer: 0, vignette: 0.30, grain: 0.02,
};
