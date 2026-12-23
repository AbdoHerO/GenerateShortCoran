// Yunus, Part 1, the ship (37:139-141; from «وركب سفينة مملوءة» to the end card). The town before it: yn_p1.js, which appends these shots.
//   import { shipStart, shipShots } from './yn_p1_ship.js';   const { sets, shots } = await shipShots(K, D, () => F);
// Places: pipeline/plates3d/port_eve.py (the shore at sunset), sail_eve.py (under sail), storm_deck.py (the deck at night, as in Part 2); a live sea.
// LOOK: a low sun from the left #ffc288, sea #35566a, sand #dcbf93, linen and ochre of the ship; then night: one clay lamp #ffb45e. The blue light #6fc0ff.
// PICTURE RULES: Yunus (peace be upon him) is only the blue labelled light. The riders are ordinary faceless men, calm, cut by the rail and the frame: no number.
// The lots of 37:141 are not told in detail: nothing is held, drawn or picked; nobody speaks to him, looks at him or touches him. The fish is not seen here.
// Every time comes from render_data (narration marks, recited words, cards).
//
// SHOTS   board  «وركب سفينة مملوءة ركابًا وأمتعة»    hard cut: he goes up the boarding plank, right to left, in among the riders and the goods
//   rim    37:139                          hard cut: under sail, close at her side: the rim low over the water, the goods, the men, his light among them
//   away   37:140                          hard cut: the whole laden ship, alone on the evening sea, the coast behind her already far; she goes away from us
//   night  37:141                          hard cut: night on deck, a long swell, the lamp; he stands alone at the side, a little dimmer; the men go soft
//   end card                               the same picture
import { light } from '../story3d.js';
import { ocean } from '../ocean3d.js';
import { people } from '../people3d.js';

export const shipStart = (D) => D.narration[2].marks[6][1] - 0.10;

export async function shipShots(K, D, film) {
  const S = 1.5, Z0 = -0.45, deckZ = (lx) => Z0 + S * (1.18 + 0.30 * Math.pow(Math.abs(lx / 6.7), 2.2)), at = (lx, ly) => [S * lx, S * ly];
  const L = K.lerp, io = K.ease.inOutSine, P = K.prog, ss = K.sstep, Q = D.quran, last = (q) => q.words[q.words.length - 1].e, mid = (a, b) => (a + b) / 2, dur = D.duration, N = D.narration[2];
  const T = { board: shipStart(D), leave: mid(N.end, Q[0].words[0].s), rim: mid(last(Q[0]), Q[1].words[0].s), night: mid(last(Q[1]), Q[2].words[0].s), lost: Q[2].words[Q[2].words.length - 1].s, out: K.card('outro').start };
  const O = (n) => film().sets[n];
  const aim = (st, id, c, p, x, y) => { const o = { yaw: 0, pitch: 0, ...c }; for (let i = 0; i < 6; i++) { const cam = st.camera(id, o), s = st.project(cam, p), k = 57.3 * cam.tan[1] / 960; o.yaw += (s.x - x) * k; o.pitch -= (s.y - y) * k; } return o; };

  // ---- the evening: a gentle sea under a low sun
  const EVE = { sat: 0.92, con: 0.26, expo: 1.02, tint: [0.97, 1, 1.04] };
  const gentle = ocean({ seed: 5, slow: 0.85, waves: [[26, 0.16, 20], [15, 0.10, -14], [9, 0.055, 40]], chop: 0.4 });
  const ride = (x, t) => { const r = gentle.ride(x, 0, 0, 20, t + 300); return { z: 0.8 * r.z, pitch: 0.8 * r.pitch }; };
  const eveSea = (t, x, o = {}) => gentle.at(t + 300, { hull: { x, heading: 0, scale: S, z: ride(x, t).z + Z0, foam: 0.35 }, sky: { dir: [-0.86, -0.42, 0.20], k: 0.55, dark: '#6f8296', low: '#c9a48c', light: '#ffc79a' }, deep: '#2f4e60', crest: '#4a7684', body: 0.35, mist: '#c39c84', haze: 0.0011, foamK: 0.15, ripple: 0.62, foam: '#f0dfcd', ...o });
  const goes = (x, t) => { const r = ride(x, t), m = { x, z: r.z, roll: r.pitch, pivot: [0, 0, 0] }; return { ship: m, near: m, back: { z: -80 } }; };      // back: the flat coast before the far hills lies under the water, the hills rise from the sea itself
  const stands = (m) => (m === 'villager1' ? '~stand' : 'stand');                          // he exists only turned to the right
  // the riders on deck: [man, forward, to port (ship coordinates)]
  const RIDERS = [['villager2', -2.35, 0.35], ['sailor2', -1.95, 0.95], ['villager1', 0.62, 0.62], ['sailor1', 1.30, -0.20], ['villager3', 1.62, 0.80], ['sailor3', 2.90, 0.10]];
  const eve = await people(K, [...new Set(RIDERS.map(([m]) => `${m}:${stands(m)}`))], { grade: { sat: 1.05, con: 0.32, expo: 1.0, tint: [1.12, 0.94, 0.78] }, sun: null, base: D.basePeople });
  // everybody on deck, from far to near, then the side of the ship with its rail again, in front of them
  const aboard = (riders, him, move, front) => (c, api, t) => {
    const o = move(t).ship, r = api.set.meta(api.id).r, tip = (x, y, z) => { const h = x * r[0] + y * r[1], d = -z * Math.sin(o.roll); return [x + o.x + d * r[0], y + d * r[1], z + o.z + h * Math.sin(o.roll)]; };
    const all = riders.map(([m, lx, ly]) => { const p = tip(...at(lx, ly), deckZ(lx)); return { p, draw: () => { const f = eve.man(m, 'stand', { at: p }, { flip: stands(m)[0] === '~' }); f.done = true; f.draw(c, { ...api, t: t + 0.8 * lx }, f); } }; });
    const h = him?.(t); if (h) { const p = tip(h.at[0], h.at[1], h.at[2]); all.push({ p, draw: () => api.light(light('yunus', 0, { ...h, at: p, float: true })) }); }
    all.map((a) => ({ ...a, z: api.project(a.p).z })).sort((a, b) => b.z - a.z).forEach((a) => a.draw());
    // only the upper planks and what stands above them: lower down the sea lies in front of the hull (it is in the first picture already)
    c.save(); c.beginPath(); for (let i = 0; i <= 28; i++) { const lx = L(-6.7, 6.7, i / 28), u = Math.abs(lx / 6.7), p = api.project(tip(S * lx, -S * 2.1 * Math.max(0, 1 - u ** 2.5) ** 0.8, Z0 + S * (1.72 - 0.80 + (lx > 0 ? 1.03 : 0.85) * u ** 2.2))); if (!i) c.moveTo(p.x - 900, p.y); c.lineTo(p.x, p.y); if (i === 28) { c.lineTo(p.x + 900, p.y); c.lineTo(p.x + 900, -60); c.lineTo(-900, -60); } } c.closePath(); c.clip();
    c.drawImage(api.set.render(api.id, api.cam, t, front, { ...EVE, move: move(t) }), 0, 0); c.restore();
    if (front.includes('board')) c.drawImage(api.set.render(api.id, api.cam, t, ['board'], { ...EVE, move: move(t) }), 0, 0);
  };
  // foam and small bubbles that run back along the side of a ship under way
  const wake = (c, api, t, x, sp, n = 150, size = 1) => { c.save(); c.filter = 'blur(1.4px)'; const HB = (l) => 2.0 * S * Math.max(0, 1 - Math.abs(l / 5.9) ** 2.4) ** 0.8; for (let i = 0; i < n; i++) { const r = (k) => K.rnd(i, k), u = (r(1) + t * sp / 26) % 1, lx = L(6.0, -11.0, u), side = lx > -5.4 ? HB(lx) : 0.9 + 0.12 * (-5.4 - lx), y = -side - 0.10 - (0.25 + 0.05 * (6 - lx)) * r(2) ** 1.6, wx = x + S * lx, p = api.project([wx, y, gentle.height(wx, y, t + 300, 3)]); if (p.z < 1.2) continue;
    const q = api.project([wx, y - 0.3, 0]), fl = Math.min(0.5, Math.abs(q.y - p.y) / (0.3 * p.k) + 0.05), R = Math.min(34, size * p.k * (0.05 + 0.13 * r(3) ** 2)); c.fillStyle = `rgba(247,230,212,${(0.42 * Math.sin(Math.PI * Math.min(1, u * 1.15)) ** 0.6 * (0.4 + 0.6 * r(4))).toFixed(3)})`; c.beginPath(); c.ellipse(p.x, p.y, R * 1.9, R * fl, 0, 0, 7); c.fill(); } c.restore(); };

  // ---- on board: over the last sand to the boarding plank (its foot, its head; port_eve.py BOARD), up to the rail
  const G = (x, y) => O('port_eve').groundZ('b1', x, y), START = [4.0, -11.45], FOOT = [2.0, -10.9], HEAD = [-1.7, -3.22], RAIL = Z0 + S * 1.72 + 0.10, tFoot = N.marks[7][1] + 0.05;
  const climb = (t) => { if (t < tFoot) { const s = P(t, T.board, tFoot), x = L(START[0], FOOT[0], s), y = L(START[1], FOOT[1], s); return [x, y, G(x, y) + 0.05 * s]; }
    const v = P(t, tFoot, T.leave - 0.10), s = v * (1.12 - 0.12 * v), x = L(FOOT[0], HEAD[0], s), y = L(FOOT[1], HEAD[1], s); return [x, y, Math.max(G(x, y), L(G(...FOOT) + 0.09, RAIL + 0.04, s) - 0.06 * Math.sin(Math.PI * s))]; };
  const still = (t) => ({ ship: { x: 0, z: 0.5 * ride(0, t).z, roll: 0.35 * ride(0, t).pitch, pivot: [0, 0, 0] }, near: { x: 0, z: 0.5 * ride(0, t).z, roll: 0.35 * ride(0, t).pitch, pivot: [0, 0, 0] } });
  const spill = (c, api, p, a) => { const q = api.project(p), R = 0.8 * q.k, g = c.createRadialGradient(0, 0, 0, 0, 0, R); g.addColorStop(0, `rgba(30,20,14,${0.5 * a})`); g.addColorStop(0.3, `rgba(80,140,200,${0.30 * a})`); g.addColorStop(1, 'rgba(111,192,255,0)'); c.save(); c.translate(q.x, q.y); c.scale(1, 0.26); c.fillStyle = g; c.fillRect(-R, -R, 2 * R, 2 * R); c.restore(); };

  // ---- the night on deck: the picture of Part 2 before the storm: a long swell, the same lamp
  const NIGHT = { sat: 1.0, con: 0.30, expo: 1.22, tint: [1, 1, 1] }, swell = ocean({ seed: 3, waves: [[88, 2.3, 0], [54, 1.1, 15], [33, 0.55, -22]], chop: 0.9 });
  const hook = [S * 0.05, 0, deckZ(0.05) + 1.62 * S], swing = (t) => 0.075 * Math.sin(t * 1.9) + 0.03 * Math.sin(t * 3.1 + 1), nr = (t) => { const r = swell.ride(0, 0, 0, 20, t + 120); return { z: 0.95 * r.z, pitch: 0.86 * r.pitch, roll: 0.6 * r.roll }; };
  const CREW = [['villager3', 0.06, 0.66, 1], ['sailor2', 0.46, 0.98, 1], ['sailor1', 1.38, 0.46, 0], ['villager1', -1.62, 0.86, 0], ['villager2', 2.05, 0.86, 0], ['sailor3', -0.72, 1.16, 0], ['sailor2', 1.36, -0.60, 0], ['villager3', 2.30, -0.42, 1]];      // where Part 2 finds them; nobody near him
  const men = await people(K, [...new Set(CREW.map(([m]) => `${m}:${m === 'villager1' ? '~turn' : 'stand'}`))], { grade: { sat: 0.76, con: 0.38, expo: 1.25, tint: [1.12, 0.84, 0.58] }, sun: null, base: D.basePeople });
  const byLamp = (cam, x, y, mirror) => { const d = [hook[0] - x, hook[1] - y], l = Math.hypot(...d), h = Math.hypot(cam.f[0], cam.f[1]), lx = (mirror ? -1 : 1) * (d[0] * cam.r[0] + d[1] * cam.r[1]) / l, lz = -(d[0] * cam.f[0] + d[1] * cam.f[1]) / h / l, E = 1.75 / (1 + 0.10 * l * l);
    return (g, o) => { const R = 0.36 * o.ppm, q = g.createLinearGradient(o.x - R, 0, o.x + R, 0); for (let i = 0; i <= 16; i++) { const s = i / 8 - 1, n = Math.max(0, s * lx + Math.sqrt(1 - s * s) * lz), a = 1 - Math.min(1, 0.13 + E * (0.09 + 0.95 * n ** 0.8)); q.addColorStop(i / 16, `rgba(8,11,16,${a.toFixed(3)})`); }
      g.fillStyle = q; g.fillRect(0, 0, 1400, 1100); const w = g.createLinearGradient(0, o.y - 1.25 * o.ppm, 0, o.y); w.addColorStop(0, 'rgba(8,11,16,0)'); w.addColorStop(1, 'rgba(8,11,16,0.42)'); g.fillStyle = w; g.fillRect(0, 0, 1400, 1100); }; };
  const rider = ([m, lx, ly, mirror], dim) => { const xy = at(lx, ly), back = m === 'villager1', o = men.man(m, back ? 'turn' : 'stand', { at: [...xy, deckZ(lx)] }, { shade: dim, ...(back ? { flip: true, still: 16 } : {}) }), d0 = o.draw, own = 0.6 * lx;
    return { ...o, draw: (c, api, f) => { const p = api.project([...xy, deckZ(lx)]); f.lit = byLamp(api.cam, ...xy, mirror); c.save(); c.translate(p.x, p.y); c.rotate(0.005 * Math.sin(api.t * 0.9 + own * 7)); if (mirror) c.scale(-1, 1); c.translate(-p.x, -p.y); d0(c, { ...api, t: api.t + own }, f); c.restore(); } }; };
  const shades = (c, api) => { c.save(); c.globalCompositeOperation = 'multiply'; for (const [, lx, ly] of CREW) { const [x, y] = at(lx, ly), dx = x - hook[0], dy = y - hook[1], l = Math.hypot(dx, dy), u = [dx / l, dy / l], len = Math.min(2.6, 1.1 + 0.55 * l), z = deckZ(lx) + 0.01, q = (f, w) => api.project([x + u[0] * f - u[1] * w, y + u[1] * f + u[0] * w, z]);
    for (const [w0, w1, a] of [[0.15, 0.30, 0.5], [0.22, 0.50, 0.42]]) { const P0 = [q(-0.08, -w0), q(-0.08, w0), q(len, w1), q(len, -w1)], a0 = q(0, 0), a1 = q(len, 0); if (P0.some((p) => p.z < 0.7)) continue; c.filter = `blur(${Math.min(22, 0.05 * a0.k).toFixed(1)}px)`;
      const g = c.createLinearGradient(a0.x, a0.y, a1.x, a1.y); g.addColorStop(0, `rgba(16,9,6,${a})`); g.addColorStop(0.55, `rgba(16,9,6,${a * 0.55})`); g.addColorStop(1, 'rgba(16,9,6,0)'); c.fillStyle = g; c.beginPath(); P0.forEach((p, i) => (i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y))); c.fill(); } } c.restore(); };
  // the dark under their feet: they stand on the planks
  const feet = (c, api) => { c.save(); c.globalCompositeOperation = 'multiply'; for (const [, lx, ly] of CREW) { const p = api.project([...at(lx, ly), deckZ(lx) + 0.01]), R = 0.34 * p.k, g = c.createRadialGradient(0, 0, 0, 0, 0, R); g.addColorStop(0, 'rgba(12,7,5,0.85)'); g.addColorStop(0.45, 'rgba(12,7,5,0.55)'); g.addColorStop(1, 'rgba(12,7,5,0)'); c.save(); c.translate(p.x, p.y - 0.01 * p.k); c.scale(1, 0.30); c.fillStyle = g; c.fillRect(-R, -R, 2 * R, 2 * R); c.restore(); } c.restore(); };
  const flame = (c, api) => { const a = swing(api.t) + 0.4 * nr(api.t).roll, m = O('storm_deck').meta('k1'), q = api.project([hook[0] + 0.52 * Math.sin(a) * m.r[0], hook[1] + 0.52 * Math.sin(a) * m.r[1], hook[2] - 0.52 * Math.cos(a)]), w = 0.34 * q.k, g = c.createRadialGradient(q.x, q.y, 0, q.x, q.y, w); g.addColorStop(0, 'rgba(255,196,112,0.9)'); g.addColorStop(0.45, 'rgba(255,196,112,0.8)'); g.addColorStop(1, 'rgba(255,196,112,0)'); c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = g; c.fillRect(q.x - w, q.y - w, 2 * w, 2 * w); c.restore(); };
  const HIM = at(0.45, -1.02);

  const RIM = (t) => -0.22 + 0.10 * (t - T.leave), AWAY = (t) => -1.4 + 0.62 * (t - T.rim), AFT = at(-0.55, -0.35), HIGH = 0.62;                           // behind the rail his light stands a little higher than the deck: the name is never cut
  const shots = [
    { a: T.board, b: T.leave, set: 'port_eve', id: 'b1', layers: ['water', 'back', 'ship', 'near', 'board'], grade: EVE, drift: 0.0008, move: still, water: (t) => eveSea(t, 0, { foamK: 0, hull: { heading: 0, scale: 0.95 * S, z: 0.5 * ride(0, t).z + Z0, foam: 0.35 } }),
      cam: (u, t) => { const e = io(u); return { x: L(-0.10, 0.14, e), z: L(0, 1.0, e), yaw: L(-0.5, 0.2, e), pitch: L(-1.7, -1.3, e) }; },
      under: (c, api, t) => { aboard(RIDERS, null, still, ['near', 'board'])(c, api, t); spill(c, api, climb(t), 1); },
      cast: (t) => [light('yunus', 0, { at: climb(t), float: true, walk: 0.9 * (1 - P(t, T.leave - 0.35, T.leave)), tilt: -0.05 })] },
    { a: T.leave, b: T.rim, set: 'sail_eve', id: 'm1', layers: ['water', 'back', 'ship', 'near'], grade: EVE, drift: 0.0008, move: (t) => goes(RIM(t), t), water: (t) => eveSea(t, RIM(t)),
      cam: (u, t) => { const e = io(u); return { x: L(-0.22, 0.30, e), y: 0.05 * Math.sin(t * 0.9), z: L(-0.1, 0.6, e), yaw: L(-0.4, 0.5, e) }; },
      under: (c, api, t) => { wake(c, api, t, RIM(t), 2.2, 620, 0.42); aboard(RIDERS, () => ({ at: [...AFT, deckZ(-0.55) + HIGH] }), (v) => goes(RIM(v), v), ['near'])(c, api, t); } },
    { a: T.rim, b: T.night, set: 'sail_eve', id: 's1', layers: ['water', 'back', 'ship', 'near'], grade: EVE, drift: 0.0008, move: (t) => goes(AWAY(t), t), water: (t) => eveSea(t, AWAY(t)),
      cam: (u, t) => { const e = 0.5 * u + 0.5 * io(u); return { x: L(-0.8, 0.8, e), y: 0.10 * Math.sin(t * 0.8), z: L(3.0, 0.4, e), zoom: L(1.34, 1.08, e), yaw: L(-0.4, 0.5, e), pitch: -1.6 }; },
      under: (c, api, t) => { wake(c, api, t, AWAY(t), 2.6, 260, 0.8); aboard(RIDERS, () => ({ at: [...AFT, deckZ(-0.55) + HIGH] }), (v) => goes(AWAY(v), v), ['near'])(c, api, t); } },
    { a: T.night, b: dur + 1, set: 'storm_deck', id: 'k1', layers: ['water', 'ship', 'lamp'], grade: NIGHT, drift: 0.0014,
      water: (t) => { const r = nr(t); return swell.at(t + 120, { hull: { heading: 0, scale: S, z: r.z + Z0, foam: 0.7 }, lamp: { p: [0.1, 0, hook[2] - 0.5 + r.z], k: 1.4 }, sky: { dir: [-0.65, 0.70, 0.32], dark: '#161f22', light: '#8fa6a9', k: 0.30 }, mist: '#1c2729', foamK: 0.4 }); },
      world: (t) => { const r = nr(t); return { z: r.z, pitch: 26 * r.pitch, roll: 26 * r.roll }; }, move: (t) => ({ lamp: { roll: swing(t) + 0.4 * nr(t).roll, pivot: hook } }),
      focus: (u, t) => { const g = io(P(t, T.lost - 0.2, T.lost + 0.9)); return { dist: L(7.1, 7.0, g), k: L(1.4, 4.2, g) }; },
      cam: (u, t) => { const e = io(P(t, T.night, T.out + 1)), g = io(P(t, T.out, dur)); return { x: L(-0.10, 0.05, e) + 0.015 * Math.sin(t), y: 0.02, z: L(-0.10, 0.50, e) + 0.10 * g, pitch: -2.4, yaw: L(0.5, -0.3, e) + 0.6 * io(P(t, T.out - 0.5, T.out + 0.7)), zoom: L(1.0, 1.05, e), roll: 9 * nr(t).roll }; },
      under: (c, api) => { flame(c, api); shades(c, api); feet(c, api); },
      cast: (t) => { const g = ss(T.lost, T.lost + 1.4, t); return [...CREW.map((m) => rider(m, 1 - 0.30 * g)), light('yunus', 0, { at: HIM, dip: 11 * g, say: -0.13 * g, tilt: 0.02 * Math.sin(t * 1.3) })]; } },
  ];
  return { sets: { port_eve: ['b1'], sail_eve: ['m1', 's1'], storm_deck: ['k1'] }, shots };
}
