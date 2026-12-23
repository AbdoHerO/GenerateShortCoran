// Musa and al-Khidr, Part 5 «الجدار والفراق» (18:77-78) as a 3D film. Places rendered in Blender (pipeline/plates3d), seven plates,
// most cameras serve two or three shots: village3d.py in the golden evening (village_gold), at dusk (village_dusk), at night (village_night).
// LOOK: evening clay #c98a55 and dust #d8b184 under a blue-gold sky, low warm light from the left | dusk #6f5f86 over #c08a86, first
//   lamps #ff9a3c | night blue #0b1a44, moonlight from the left, lamps behind the windows.
// PICTURE RULES as in mk_p5.js: Musa is only the blue labelled light, al-Khidr only the green one. The villagers are three faceless
// adult men of people3d.js, who refuse calmly (a shake of the head, a turned back, a shut door): nothing hostile. Nothing for Allah,
// no light from the sky, a plain round moon. The wall is set upright by al-Khidr's light that moves up along it, one calm motion,
// no burst, no magic sign; it is NOT the held moment. No text but the two names. Every time comes from render_data; the narrator's
// clauses are fractions of his piece, measured on the voice (mk_p5.js).
//
// >>> VILLAGERS: people3d.js may be used only after the owner has approved the sample. VILLAGERS = false: the film runs without them
// >>> (the doors still shut one after the other). Set it to true when the lead says so; their places are in VILLAGE below.
//
// SHOTS   cover  the village at the end of the road, the tall wall that leans; the two come up the road
//   road   «فذهب موسى والخضر»     beside them along the field wall: palms, the roofs ahead
//   ask    «فطلبا منهم طعاما»      the street: they stop before the first open door and lean towards the man
//   no     «فامتنع أهل القرية»    closer: he shakes his head, goes in, the door shuts
//   doors  (whip)                 the second and the third door shut; the daylight goes: the two alone in the empty street
//   wall   «فوجدا فيها حائطا»      up along the leaning wall: cracks, dust that trickles, two crumbs of mud
//   right  «فعدل الخضر ميله»       al-Khidr's light goes to the wall and up along it while the wall slowly comes upright
//   say    «قال له موسى»           evening has become night: Musa turns to him | closer, the focus goes from Musa to al-Khidr
//   shut   «حيث لم يضيفونا»        whip back: the shut doors, the lamps behind the windows
//   part   18:78 «هذا فراق»        the two face each other by the wall under the stars; the space between them grows
//   tell   «سأنبئك»               close to al-Khidr | wide: back and up from the two, the street, the wall, the stars; then the
//                                 street without them under the end card: the quiet village, the wall upright
import { film, light, talk, onWords } from '../story3d.js';
import { drawWithCuts, prints, walkway } from '../shore_fx.js';
import { people } from '../people3d.js';

const VILLAGERS = false;
const W = 1080, H = 1920;
let F, K, CUTS, T, P;

// the three doors: middle of the house, its turn and depth, the door's offset, width and height (village3d.py)
const DOOR = { 1: { x: -21.4, y: 3.2, rz: 0.04, d: 5.8, o: 0.8, w: 1.20, h: 2.10 }, 2: { x: -14.6, y: 4.6, rz: -0.03, d: 6.0, o: 1.2, w: 1.10, h: 2.05 }, 3: { x: -8.0, y: 3.4, rz: 0, d: 5.6, o: 0.8, w: 1.16, h: 2.06 } };
// where the villagers stand: metres out of the door, metres to its side; which of the three men; his answer
const VILLAGE = { 1: { man: 'villager1', out: 0.75, side: -0.10, does: 'shake' }, 2: { man: 'villager2', out: 0.55, side: 0.10, does: 'turn' }, 3: { man: 'villager3', out: 0.60, side: -0.05, does: 'shake' } };

// a point of door n: u metres from its middle, `out` metres out of the house face, z metres up
function doorAt(api, n, u, out, z) {
  const q = DOOR[n], lx = q.o + u, ly = -q.d / 2 - out + 0.028 * z, c = Math.cos(q.rz), s = Math.sin(q.rz);
  return [q.x + lx * c - ly * s, q.y + lx * s + ly * c, api.set.groundZ(api.id, q.x, q.y) + z];
}
// the leaf of door n on its way: open 1 (back against the inner wall) .. 0 (shut). Its picture is the plate's own shut leaf.
function leaf(c, api, t, n, open, grade) {
  if (open >= 0.995 || !api.set.layers(api.id).includes(`door${n}`)) return;
  const q = DOOR[n], im = api.set.render(api.id, api.cam, t, [`door${n}`], { ...grade, focus: api.focus }), th = open * 1.62, w0 = q.w / 2 - 0.08, len = 2 * w0, N = 30, P = (u, out, z) => api.project(doorAt(api, n, u, out, z));
  c.save(); c.beginPath(); [[-q.w / 2 + 0.02, 0], [-q.w / 2 + 0.02, q.h - 0.01], [q.w / 2 - 0.02, q.h - 0.01], [q.w / 2 - 0.02, 0]].forEach(([u, z], i) => { const p = P(u, -0.06, z); i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y); }); c.closePath(); c.clip();
  for (let i = N - 1; i >= 0; i--) {
    const a = (i / N) * len, b = ((i + 1) / N) * len, src = [a, b].map((r) => [P(-w0 + r, -0.131, 0), P(-w0 + r, -0.131, q.h)]), dst = [a, b].map((r) => { const u = -w0 + r * Math.cos(th), o = -0.131 - r * Math.sin(th); return [P(u, o, 0), P(u, o, q.h)]; });
    const sx = Math.min(src[0][0].x, src[1][0].x), sw = Math.abs(src[1][0].x - src[0][0].x), sy = (src[0][1].y + src[1][1].y) / 2, sh = (src[0][0].y + src[1][0].y) / 2 - sy, dx = Math.min(dst[0][0].x, dst[1][0].x), dw = Math.abs(dst[1][0].x - dst[0][0].x) + 0.8, dy = (dst[0][1].y + dst[1][1].y) / 2, dh = (dst[0][0].y + dst[1][0].y) / 2 - dy;
    if (sw < 0.2 || sx + sw > W || sx < 0) continue; c.drawImage(im, sx, sy, sw, sh, dx, dy, dw, dh); c.fillStyle = `rgba(9,5,3,${0.72 * Math.sin(Math.min(1.57, th))})`; c.fillRect(dx, dy, dw, dh);
  }
  c.restore();
}
// a villager of VILLAGE: he stands before his door, answers from `from`, goes in at `goes` (drawn inside the dark doorway then)
function villager(api, t, n, { from, goes, facing = {} }) {
  if (!P) return null; const v = VILLAGE[n], u = K.clamp((t - goes) / 1.0), out = v.out - 1.5 * K.ease.inOutSine(u), q = doorAt(api, n, v.side * (1 - u), out, 0);
  return { inside: out < 0.05, f: P.man(v.man, t > goes - 0.6 ? 'turn' : v.does, { at: [q[0], q[1]] }, { from: t > goes - 0.6 ? goes - 0.6 : from, to: goes, shade: out < 0.05 ? K.lerp(1, 0.35, K.clamp(-out)) : 1, shadow: out < 0.05 ? 0 : 1, ...facing }) };
}
// soft dust: puffs that rise a little and drift off, from the world point `at`, born between t0 and t1
function dust(c, api, t, { at, t0, t1, n = 16, spread = [1.6, 0.3], rise = 0.5, wind = 0.35, size = 0.42, a = 0.30, life = 2.2, col = '222,190,150', seed = 0 }) {
  c.save(); for (let i = 0; i < n; i++) {
    const b = t0 + (t1 - t0) * K.rnd(i, 1 + seed), age = (t - b) / (life * (0.7 + 0.6 * K.rnd(i, 2))); if (age <= 0 || age >= 1) continue;
    const q = [at[0] + (K.rnd(i, 3) - 0.5) * 2 * spread[0] + wind * age * life, at[1] + (K.rnd(i, 4) - 0.5) * 2 * spread[1], at[2] + 0.1 + rise * age * (0.4 + K.rnd(i, 5))], p = api.project(q); if (p.z < 1) continue;
    const r = p.k * size * (0.35 + 0.9 * age), g = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, r); g.addColorStop(0, `rgba(${col},${a * Math.sin(Math.PI * Math.min(1, age * 1.2 + 0.05)) * (1 - age)})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(p.x - r, p.y - r, 2 * r, 2 * r);
  } c.restore();
}
// crumbs of mud that come off the top of the wall: [birth, x, y, z, size]
function crumbs(c, api, t, list) {
  for (const [b, x, y, z, s, vx = 0.25] of list) { const a = t - b; if (a < 0) continue; const g = api.set.groundZ(api.id, x, y) + s * 0.5, tf = Math.sqrt(2 * (z - g) / 9.8), k = Math.min(a, tf), bn = a > tf ? Math.max(0, 0.9 * (a - tf) - 4.9 * (a - tf) ** 2) : 0, q = [x + vx * k + (a > tf ? 0.25 * Math.min(0.4, a - tf) : 0), y - 0.1 * k, (a > tf ? g : z - 4.9 * k * k) + bn], p = api.project(q), r = p.k * s; if (p.z < 1) continue;
    c.save(); c.translate(p.x, p.y); c.rotate(Math.min(a, tf + 0.3) * 5 + x); c.beginPath(); for (let i = 0; i < 7; i++) { const h = (i / 7) * 6.283, e = r * (0.75 + 0.5 * K.rnd(i, Math.round(b * 10))); c.lineTo(Math.cos(h) * e, Math.sin(h) * e * 0.8); } c.closePath(); c.fillStyle = '#7a563c'; c.fill(); c.globalAlpha = 0.5; c.fillStyle = '#b98a62'; c.beginPath(); c.ellipse(-r * 0.2, -r * 0.3, r * 0.5, r * 0.3, 0, 0, 7); c.fill(); c.restore(); }
}
// birds that go home over the roofs
function birds(c, t, { n = 5, y = 420, x0 = -80, v = 150, s = 11, col = 'rgba(58,40,40,0.8)', from = 0, seed = 0 }) {
  for (let i = 0; i < n; i++) { const r = (k) => K.rnd(i + seed * 31, k), x = x0 - 95 * i * (0.7 + 0.6 * r(1)) * Math.sign(v) + v * (t - from) * (0.9 + 0.16 * r(2)), yy = y + 120 * (r(3) - 0.5) + 20 * Math.sin(t * 1.3 + i * 2), f = Math.sin(t * (9 + 3 * r(4)) + i * 2), k = s * (0.8 + 0.5 * r(5)); if (x < -60 || x > W + 60) continue;
    c.strokeStyle = col; c.lineWidth = k * 0.2; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - k, yy - k * 0.7 * f); c.quadraticCurveTo(x - k * 0.4, yy - k * 0.45 * f - 1, x, yy); c.quadraticCurveTo(x + k * 0.4, yy - k * 0.45 * f - 1, x + k, yy - k * 0.7 * f); c.stroke(); }
}
const roadX = (y) => -19.0 + 0.34 * (y + 30) + 1.6 * Math.sin((y + 30) / 9.0);                              // the middle of the road (village3d.py)
// a line beside a way, s metres to its right
const beside = (w, s) => ({ len: w.len, at: (d) => { const { p, a } = w.at(d); return { p: [p[0] + Math.sin(a) * s, p[1] - Math.cos(a) * s], a }; } });

// layers are drawn from far to near: a soft edge pixel then blends with what stands behind it, not with the sky
const RANK = { back: 0, far: 1, fleet: 1, houses: 2, house: 2, ship: 2, gear: 3, yard: 3, wall: 4, front: 9 }, order = (l) => [...l].sort((a, b) => (RANK[a] ?? 3) - (RANK[b] ?? 3));
// the camera that shows the world point q at (sx, sy) of the screen: base = { x, y, z, zoom } -> with yaw and pitch
function aim(st, id, q, sx, sy, base = {}) {
  let yaw = 0, pitch = 0; const T0 = st.camera(id, base).tan, D = 180 / Math.PI;
  for (let i = 0; i < 6; i++) { const p = st.project(st.camera(id, { ...base, yaw, pitch }), q); yaw += Math.atan((p.x - sx) / (W / 2) * T0[0]) * D; pitch -= Math.atan((p.y - sy) / (H / 2) * T0[1]) * D; }
  return { ...base, yaw, pitch };
}
const mixc = (a, b, u) => { const o = {}; for (const k of ['x', 'y', 'z', 'yaw', 'pitch']) o[k] = (a[k] || 0) + ((b[k] || 0) - (a[k] || 0)) * u; o.zoom = Math.exp(Math.log(a.zoom || 1) * (1 - u) + Math.log(b.zoom || 1) * u); return o; };

async function setup(K_, D) {
  K = K_; P = VILLAGERS ? await people(K, ['villager1:shake,turn', 'villager2:turn', 'villager3:shake,turn'], { sun: [0.74, 0.60, -0.30] }) : null;
  const n = D.narration[0], q = D.quran[0].words, L = K.lerp, io = K.ease.inOutSine, at = (t, x, y) => io(K.clamp((t - x) / (y - x))), nf = (f) => L(n.start, n.end, f), dur = D.duration, w = (i) => q[i].s, hook = K.card('hook').end, out = K.card('outro').start;
  const C = [0, 0.1417, 0.2689, 0.3834, 0.5212, 0.5905, 0.6614, 0.7168, 0.842, 0.9385].map(nf);
  T = { road: hook + 0.15, ask: C[1] - 0.25, no: C[2] - 0.05, doors: C[2] + 1.75, dusk: C[2] + 2.85, wall: C[3] + 0.90, right: C[4] - 0.10, up0: C[4] + 0.95, up1: C[4] + 2.75, night: C[6], close: C[7] + 0.55, shut: C[8] + 0.75, part: D.story.timeline[1].start - 0.05, tell: w(5) - 0.10, wide: w(7) - 0.10, end: out - 0.40 };
  const GOLD = { sat: 1.14, con: 0.38, expo: 1.06, tint: [1.02, 1, 0.98] }, DUSK = { sat: 1.18, con: 0.36, expo: 1.10, tint: [1.02, 0.99, 1.04] }, NIGHT = { sat: 1.10, con: 0.28, expo: 1.20, tint: [0.90, 1.0, 1.14] }, LATE = { sat: 0.92, con: 0.30, expo: 0.66, tint: [0.98, 0.88, 1.22] }, SUNW = [-0.78, -0.62];

  // ---- the leaning wall: the plate has it upright; it is rolled round the middle of its foot. Radians, minus = to the right
  const LEAN = -0.128, tilt = (t) => LEAN * (1 - K.ease.inOutSine(K.prog(t, T.up0, T.up1))) + 0.0022 * Math.sin(t * 2.1) * (t < T.up0 ? 1 : 0), roll = (r) => ({ wall: { roll: r, pivot: [0, 0, 0.42] } });
  // the doors: when each one shuts
  const SHUT = { 1: [T.no + 0.98, T.no + 1.52], 2: [T.doors + 0.30, T.doors + 0.80], 3: [T.doors + 0.66, T.doors + 1.14] }, open = (k, t) => 1 - io(K.prog(t, ...SHUT[k]));
  const doorLayers = (S, st, id, t) => { S.layers = order(st.layers(id)).filter((k) => !k.startsWith('door') || open(+k.slice(4), t) <= 0.001); };   // a shut leaf belongs to the plate again
  const street = (c, api, t, ks) => { for (const k of ks) { const o = open(k, t); if (o > 0.001) leaf(c, api, t, k, o, GOLD); } };

  const road = walkway(Array.from({ length: 60 }, (_, i) => { const y = -34 + i * 0.5; return [roadX(y), y]; })), inTown = walkway([[-24.0, -8.6], [-22.6, -5.2], [-21.6, -2.6]]);
  const lampGlow = (c, api, t, list) => { c.save(); c.globalCompositeOperation = 'screen'; list.forEach(([x, y, z, r], i) => { const p = api.project([x, y, z]), R = p.k * r, f = 0.80 + 0.20 * K.vn1(t * 2.2 + i * 7, 3), g = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, R); g.addColorStop(0, `rgba(255,150,60,${0.34 * f})`); g.addColorStop(0.4, `rgba(255,120,40,${0.12 * f})`); g.addColorStop(1, 'rgba(255,110,30,0)'); c.fillStyle = g; c.fillRect(p.x - R, p.y - R, 2 * R, 2 * R); }); c.restore(); };
  const LAMPS = [[-9.75, 0.6, 2.1, 1.5], [-5.55, 0.6, 2.1, 1.5], [-15.5, 1.7, 2.05, 1.4]];
  const g = (S) => F.sets[S.set];

  // the last view: back and up from the street; it goes on, very slowly, under the end card
  const WIDE = (t) => { const e = io(K.prog(t, T.wide, T.end + 0.8)), h = K.prog(t, T.end, dur); return { y: L(-0.10, 0.70, e), z: L(1.0, -0.4, e), pitch: L(0, 1.0, e) + 0.6 * h, x: L(0.10, -0.10, e) - 0.08 * h, zoom: L(1.08, 0.88, e) }; };
  const haze = (c, api, t) => dust(c, api, t, { at: [-3, -5, 0.05], t0: T.wide - 2, t1: dur, n: 34, spread: [6, 2.5], rise: 0.25, wind: 1.4, size: 0.8, a: 0.09, life: 3, col: '150,160,190' });
  const one = (v) => (v ? [v.f] : []);
  const shots = [
    { a: 0, b: T.road, set: 'village_gold', id: 'g1', grade: GOLD, cam: (u) => ({ z: 1.8 * u, x: L(-0.1, 0.25, u), y: -0.15 * u }), over: (c, api, t) => birds(c, t, { n: 5, y: 470, v: 62, x0: 330, s: 8 }),
      under: (c, api, t) => { const d = 10.2 + 1.15 * t; prints(c, K, api, beside(road, -0.62), 0.5, d - 0.2, { sun: SUNW, seed: 3 }); prints(c, K, api, beside(road, 0.62), 0.5, d + 0.5, { sun: SUNW, seed: 7 }); },
      cast: (t) => { const d = 10.2 + 1.15 * t; return [light('musa', [0, 0], { at: beside(road, -0.62).at(d).p, h: 2.05, walk: 1 }), light('khidr', [0, 0], { at: beside(road, 0.62).at(d + 0.7).p, h: 2.05, walk: 1 })]; } },
    { a: T.road, b: T.ask, x: 0.6, set: 'village_gold', id: 'g2', grade: GOLD, cam: (u) => ({ yaw: L(-6.0, 7.2, L(u, io(u), 0.4)), x: L(-0.25, 0.35, u), z: 0.4 * u }), over: (c, api, t) => birds(c, t, { n: 6, y: 380, v: 105, x0: 120, s: 10, from: T.road, seed: 2 }),
      under: (c, api, t) => { const d = 15.4 + 1.62 * (t - T.road); prints(c, K, api, beside(road, -0.55), 8, d - 0.2, { sun: SUNW, seed: 3 }); prints(c, K, api, beside(road, 0.55), 8, d + 0.6, { sun: SUNW, seed: 7 }); },
      cast: (t) => { const d = 15.4 + 1.62 * (t - T.road); return [light('musa', [0, 0], { at: beside(road, -0.55).at(d).p, walk: 1, tilt: 0.04 }), light('khidr', [0, 0], { at: beside(road, 0.55).at(d + 1.25).p, walk: 1, tilt: 0.05 })]; } },
    { a: T.ask, b: T.no, x: 0.5, set: 'village_gold', id: 'g3', grade: GOLD, cam: (u, t) => { const S = shots[2]; doorLayers(S, g(S), 'g3', t); return { x: L(-0.20, 0.22, io(u)), z: L(0.1, 0.9, io(u)), yaw: L(-0.3, 0.6, io(u)) }; }, focus: (u) => ({ dist: L(7.4, 9.2, io(K.clamp((u - 0.45) / 0.3))), k: 2.0 }),
      under: (c, api, t) => { prints(c, K, api, beside(inTown, -0.6), 0, Math.min(inTown.len, 1.0 + 2.9 * at(t, T.ask - 0.6, T.ask + 1.6)), { sun: SUNW, seed: 3 }); },
      cast: (t) => { const e = K.ease.outCubic(K.prog(t, T.ask - 0.4, T.ask + 1.25)), walk = 1 - K.sstep(T.ask + 0.7, T.ask + 1.25, t), lean = at(t, T.ask + 1.45, T.ask + 2.2);
        return [light('khidr', [L(5.6, 7.6, e), L(-2.3, -0.80, e)], { walk, tilt: -0.10 * lean, say: 0.10 }), light('musa', [L(4.4, 6.7, e), L(-0.9, 0.60, e)], { walk, tilt: -0.16 * lean, dip: 7 * lean, say: 0.6 * talk(K, t, T.ask + 1.5, T.no) }), ...one(villager({ set: g(shots[2]), id: 'g3' }, t, 1, { from: 1e6, goes: 1e6 })), ...one(villager({ set: g(shots[2]), id: 'g3' }, t, 2, { from: 1e6, goes: 1e6 }))]; } },
    { a: T.no, b: T.doors, set: 'village_gold', id: 'g3', grade: GOLD, cam: (u, t) => { const S = shots[3], st = g(S); doorLayers(S, st, 'g3', t); return aim(st, 'g3', [-20.6, 0.4, 1.05], L(290, 320, io(u)), 740, { zoom: 1.34, z: L(0.7, 1.1, io(u)), x: L(-0.10, 0.18, io(u)) }); }, focus: { dist: 8.2, k: 2.2 },
      under: (c, api, t) => { const v = villager(api, t, 1, { from: T.no - 0.1, goes: T.no + 0.75 }); if (v?.inside) v.f.draw(c, api, v.f); street(c, api, t, [1]); dust(c, api, t, { at: doorAt(api, 1, 0, 0.05, 0), t0: SHUT[1][1] - 0.05, t1: SHUT[1][1] + 0.05, n: 10, spread: [0.5, 0.15], rise: 0.25, size: 0.30, a: 0.4, life: 1.1 }); },
      cast: (t) => { const v = villager({ set: g(shots[3]), id: 'g3' }, t, 1, { from: T.no - 0.1, goes: T.no + 0.75 }), b = at(t, SHUT[1][1] - 0.1, SHUT[1][1] + 0.35); return [light('khidr', [8.7, -0.74], { tilt: L(-0.08, -0.02, b), dip: 4 * at(t, SHUT[1][1] + 0.1, SHUT[1][1] + 0.6) }), light('musa', [8.3, 0.36], { tilt: L(-0.12, 0.0, b), dip: 9 * b }), ...(v && !v.inside ? [v.f] : [])]; } },
    { a: T.doors, b: T.dusk, set: 'village_gold', id: 'l1', grade: GOLD, cam: (u, t) => { const S = shots[4]; doorLayers(S, g(S), 'l1', t); return lane(t); },
      under: (c, api, t) => { for (const k of [2, 3]) { const v = villager(api, t, k, { from: T.doors - 0.4, goes: SHUT[k][0] - 0.1 }); if (v?.inside) v.f.draw(c, api, v.f); } street(c, api, t, [2, 3]); },
      cast: (t) => [...alone(t), ...[2, 3].map((k) => villager({ set: g(shots[4]), id: 'l1' }, t, k, { from: T.doors - 0.4, goes: SHUT[k][0] - 0.1 })).filter((v) => v && !v.inside).map((v) => v.f)] },
    { a: T.dusk, b: T.wall, x: 0.8, set: 'village_gold', id: 'l1', grade: LATE, cam: (u, t) => { const S = shots[5]; doorLayers(S, g(S), 'l1', t); return lane(t); }, cast: (t) => alone(t) },
    // ---- the wall
    { a: T.wall, b: T.right, x: 0.55, set: 'village_dusk', id: 'd1', grade: DUSK, move: (t) => roll(tilt(t)), cam: (u, t) => { const e = io(K.prog(t, T.wall - 0.2, T.wall + 1.75)); return { y: L(1.10, 0, e), x: L(0.22, 0.10, e), z: L(0.75, 0, e), pitch: L(6.5, 0, e) }; },
      over: (c, api, t) => { dust(c, api, t, { at: [0.9, -0.55, 3.2], t0: T.wall - 0.5, t1: T.right + 0.5, n: 20, spread: [0.8, 0.1], rise: -2.2, wind: 0.10, size: 0.16, a: 0.34, life: 1.9 }); crumbs(c, api, t, [[C[3] + 2.25, 1.55, -0.55, 4.5, 0.055], [C[3] + 2.33, 1.35, -0.5, 4.4, 0.028], [C[3] + 3.1, 2.1, -0.45, 3.9, 0.045]]); },
      cast: (t) => { const e = K.ease.outCubic(K.prog(t, T.wall + 1.15, T.right + 0.05)), walk = 1 - K.sstep(0.6, 1, K.prog(t, T.wall + 1.15, T.right)); return t < T.wall + 1.1 ? [] : [light('khidr', [10.2, L(-4.4, -1.35, e)], { walk, tilt: 0.05 }), light('musa', [10.3, L(-5.6, -2.45, e)], { walk, tilt: 0.05 })]; } },
    { a: T.right, b: T.night, x: 0.45, set: 'village_dusk', id: 'd1', grade: DUSK, move: (t) => roll(tilt(t)), cam: (u) => ({ x: L(0.10, -0.12, io(u)), z: L(0, 0.55, io(u)), y: L(0, -0.05, u) }),
      under: (c, api, t) => { dust(c, api, t, { at: [0.2, -0.75, 0.1], t0: T.up0, t1: T.up1 + 0.2, n: 34, spread: [2.3, 0.35], rise: 0.7, size: 0.5, a: 0.30, life: 2.6 }); },
      over: (c, api, t) => { dust(c, api, t, { at: [0.6, -0.5, 3.8], t0: T.up0, t1: T.up1, n: 20, spread: [1.3, 0.1], rise: -2.6, wind: 0.1, size: 0.17, a: 0.30, life: 1.8, seed: 5 }); },
      cast: (t) => { const e = K.ease.inOutCubic(K.prog(t, T.right + 0.05, T.up0)), r = K.prog(t, T.up0 - 0.1, T.up1), b = K.ease.inOutCubic(K.prog(t, T.up1 + 0.15, T.night + 0.1)), y = 2.5 * Math.sin(Math.PI / 2 * io(r)) * (1 - io(K.prog(t, T.up1 - 0.05, T.up1 + 0.75))), move = (q) => (q > 0.02 && q < 0.98 ? 0.8 : 0);
        return [light('khidr', [L(L(10.2, 10.5, e), 8.6, b), L(L(-1.35, 2.15 - 0.55 * io(r), e), 0.95, b)], { lift: y, walk: Math.max(move(e), move(b)), tilt: L(0.07, 0, e) - 0.06 * Math.sin(Math.PI * r) }), light('musa', [L(10.3, 8.4, b), L(-2.45, -1.05, b)], { tilt: 0.05 + 0.05 * at(t, T.up0 - 0.4, T.up0 + 0.3) - 0.05 * b, walk: 0.7 * move(b) })]; } },
    // ---- the wall is upright; night
    { a: T.night, b: T.close, x: 0.95, set: 'village_night', id: 'n1', grade: NIGHT, cam: (u) => ({ x: L(0.20, 0.02, io(u)), z: L(0.25, 0.65, io(u)), y: 0.05 }), over: (c, api, t) => lampGlow(c, api, t, LAMPS),
      cast: (t) => [light('musa', [8.0, -0.98], { tilt: 0.05 + 0.08 * at(t, T.night + 0.1, T.night + 0.8), say: talk(K, t, C[6], C[8]) }), light('khidr', [8.3, 1.02], { tilt: -0.02 })] },
    { a: T.close, b: T.shut, x: 0.4, set: 'village_night', id: 'n3', grade: NIGHT, cam: (u) => ({ x: L(-0.22, 0.10, io(u)), z: L(0.1, 0.55, io(u)), y: -0.05, zoom: 1.04 }), focus: (u, t) => ({ dist: L(6.2, 7.2, at(t, T.shut - 0.95, T.shut - 0.25)), k: 3.0 }),
      cast: (t) => [light('musa', [6.6, -0.86], { tilt: 0.11, say: talk(K, t, C[6], C[9]) }), light('khidr', [7.6, 1.02], { tilt: -0.03, say: 0.06 })] },
    { a: T.shut, b: T.part, set: 'village_night', id: 'n1', grade: NIGHT, cam: (u) => aim(g({ set: 'village_night' }), 'n1', [-6.6, 0.6, 1.5], L(240, 400, K.ease.outCubic(u)), 800, { zoom: 1.50, z: L(0.8, 1.5, u), x: L(0.2, 0, u) }), over: (c, api, t) => lampGlow(c, api, t, LAMPS), under: (c, api, t) => dust(c, api, t, { at: [-7.5, -2.5, 0.05], t0: T.shut - 2, t1: T.part, n: 18, spread: [4, 1.2], rise: 0.25, wind: 1.3, size: 0.7, a: 0.10, life: 2.6, col: '150,160,190' }) },
    // ---- 18:78
    { a: T.part, b: T.tell, x: 0.55, set: 'village_night', id: 'n3', grade: NIGHT, cam: (u) => ({ x: L(0.20, -0.10, io(u)), z: L(0.75, 0.25, io(u)), y: L(-0.06, 0.02, u) }),
      cast: (t) => { const s = at(t, w(2) + 0.1, w(4) + 0.5); return [light('khidr', [7.0, L(0.78, 1.14, s)], { say: onWords(q, t), tilt: L(-0.07, 0.04, s) }), light('musa', [6.9, L(-0.76, -1.04, at(t, w(3) + 0.2, w(4) + 0.9))], { dip: 13 * at(t, w(2) + 0.3, w(4)), tilt: L(0.06, 0.0, s), say: 0.03 })]; } },
    { a: T.tell, b: T.wide, x: 0.45, set: 'village_night', id: 'n3', grade: NIGHT, focus: { dist: 6.4, k: 3.0 }, cam: (u) => ({ x: L(0.28, 0.12, io(u)), z: L(0.5, 0.9, io(u)), y: L(-0.10, -0.05, u), yaw: 2.0, zoom: 1.12 }),
      cast: (t) => [light('khidr', [7.3, 0.80], { say: onWords(q, t), tilt: -0.05 }), light('musa', [9.2, -0.70], { dip: 10, tilt: 0.02 })] },
    { a: T.wide, b: T.end, x: 0.6, set: 'village_night', id: 'n1', grade: NIGHT, cam: (u, t) => WIDE(t), over: (c, api, t) => lampGlow(c, api, t, LAMPS), under: (c, api, t) => haze(c, api, t),
      cast: (t) => [light('khidr', [8.8, 1.25], { say: onWords(q, t), tilt: -0.03 }), light('musa', [8.5, -1.05], { dip: 6, tilt: 0.02 })] },
    { a: T.end, b: dur + 1, x: 0.9, set: 'village_night', id: 'n1', grade: NIGHT, cam: (u, t) => WIDE(t), over: (c, api, t) => lampGlow(c, api, t, LAMPS), under: (c, api, t) => haze(c, api, t) },
  ];
  // the street with doors 2 and 3: one camera while the light goes
  const lane = (t) => { const e = K.ease.outCubic(K.prog(t, T.doors, T.doors + 1.3)), b = at(t, T.dusk - 0.2, T.wall + 0.5); return { yaw: L(-3.4, 1.6, e), x: L(-0.30, 0.10, e), z: L(1.1, 0.0, b), y: 0.05 * b }; };
  const alone = (t) => { const s = at(t, SHUT[3][1], SHUT[3][1] + 0.6); return [light('musa', [7.6, -0.15], { dip: 11 * s, tilt: 0.03 }), light('khidr', [8.2, 0.98], { dip: 4 * s, tilt: -0.05 * at(t, T.dusk + 0.2, T.dusk + 0.9) })]; };
  CUTS = [{ t: T.doors, kind: 'whip', dir: 1 }, { t: T.shut, kind: 'whip', dir: -1 }];
  F = await film(K, D, { sets: { village_gold: ['g1', 'g2', 'g3', 'l1'], village_dusk: ['d1'], village_night: ['n1', 'n3'] }, shots, base: D.plates });
  for (const S of shots) S.layers = order(F.sets[S.set].layers(S.id)).filter((k) => !k.startsWith('door') || S.set !== 'village_gold' || S.id === 'g1' || S.id === 'g2');
}

export default {
  style: 'story', setup, draw: (c, t) => drawWithCuts(c, K, F, t, CUTS), empty: (t) => F.empty(t),
  hookRegion: { top: 250, bottom: 690 }, hookBias: 0.12,
  endRegion: { top: 220, bottom: 1180 }, endBias: 0.2,
  scrim: 0.30, vignette: 0.32, grain: 0.02,
};
