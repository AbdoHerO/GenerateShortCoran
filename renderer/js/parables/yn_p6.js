// Yunus, Part 6 «العودة إلى قومه» (37:147-148, 10:98, 21:88) as a 3D film: the town of Part 1 in the morning. Places: pipeline/plates3d/town_morn.py
// (the road and the square from the cameras of Part 1), town_lane.py (a lane with doors, the roofs), town_shore.py (the shore, the open sea).
// LOOK: morning: warm clay #cf9c66, pale dust, sky #a9c4d2 with white clouds, low sun from the land side (right); the sea blue and calm.
// PICTURE RULES: Yunus (peace be upon him) is only the blue labelled light: no person, no shadow of a person, no footprint. The verse gives a number:
// the picture gives none: the town is seen from above, no crowd, nothing countable. The men of the town are ordinary faceless men, few, some cut by
// the frame or soft. For «تابوا إلى الله» the doors of quiet houses open one by one and men stand at them: no act of worship is shown. «كشف الله
// عنهم» has no picture: the lane stays as it is, nothing changes, no cloud passes, no light grows. The punishment is not shown and not suggested.
// The verses come in their own order; no picture says what was before and what after. Every time comes from render_data.
//
// SHOTS   cover   his light on the road, the town above him in the morning
//   road   37:147 «وأرسلناه»            up the road, back to the same town
//   above  «... أو يزيدون»              over the roofs: how wide the town is; nobody is counted
//   square 37:148                       the square of Part 1: men stand and listen, and stay
//   near   «... إلى حين»                closer: his light and two of them
//   town   10:98 «لم ينفع الإيمان أهل قرية»   the empty road and the calm sea; with «إلا أهل قرية يونس» the view turns to his town, nobody on the road
//   lane   «فإنهم لما أيقنوا»           a quiet lane, shut doors; the first door opens, a man stands in it
//   doors  «تابوا إلى الله»             the second and the third door
//   still  «فلما تبين منهم الصدق» ... «كشف الله عنهم» ... «اقترب منهم»   the whole lane, one long quiet view; nothing in it changes
//   day    «وتركهم في الدنيا»           the square: a few men go their way
//   roofs  «يستمتعون»                   the whole town in the morning, open shutters, birds, the sea
//   shore  21:88 «فاستجبنا له دعاءه»     the calm sea in the morning, his light by the water; nothing changes at these words
//   hill   «وكذلك ننجي»                 the same place, and the town on its hill
//   calm   «وهذا وعد وبشارة»            nearer: he stands before the open sea
//   wide   «أن الله سينجيه منها»         the wide horizon
//   end card                            the sea, the sky, his light below
import { film, light, onWords } from '../story3d.js';
import { people } from '../people3d.js';
import { ROAD, along, aim, order, dust, birds, band, cloth, goer, mirrored, sayings, together } from './yn_town.js';
import { speech } from './nh_town.js';

let F, K;
// the three doors of the lane (town3d.py): middle of the house, the height of its ground, turn and depth, the door's offset, width and height
const DOOR = { 1: { x: 25.0, y: 29.6, z: 20.994, rz: 0.62, d: 5.6, o: 0.7, w: 1.15, h: 2.1 }, 2: { x: 35.4, y: 31.0, z: 21.001, rz: -0.66, d: 5.8, o: -0.9, w: 1.15, h: 2.1 }, 3: { x: 30.2, y: 44.0, z: 21.874, rz: 0.05, d: 6.0, o: -0.7, w: 1.2, h: 2.15 } };
// a point of door n: u metres from its middle, `out` metres out of the house face, z metres up
const doorAt = (n, u, out, z) => { const q = DOOR[n], lx = q.o + u, ly = -q.d / 2 - out + 0.028 * z, c = Math.cos(q.rz), s = Math.sin(q.rz); return [q.x + lx * c - ly * s, q.y + lx * s + ly * c, q.z + z]; };
const doorway = (c, api, n, out, post = 0) => { const h = DOOR[n].w / 2 - 0.02; c.beginPath(); [[-h, 0], [-h, DOOR[n].h - 0.01], [h - post, DOOR[n].h - 0.01], [h - post, 0]].forEach(([u, z], i) => { const p = api.project(doorAt(n, u, out, z)); i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y); }); c.closePath(); };
// the leaf of door n on its way: open 0 (shut) .. 1 (back against the inner wall), hinge on the left. im: the plate's own shut leaves
function leaf(c, api, n, open, im) {
  if (open >= 0.995) return;
  const q = DOOR[n], th = open * 1.62, w0 = q.w / 2 - 0.08, len = 2 * w0, N = 30, P = (u, out, z) => api.project(doorAt(n, u, out, z));
  c.save(); doorway(c, api, n, -0.06); c.clip();
  for (let i = N - 1; i >= 0; i--) {
    const a = (i / N) * len, b = ((i + 1) / N) * len, src = [a, b].map((r) => [P(-w0 + r, -0.131, 0), P(-w0 + r, -0.131, q.h)]), dst = [a, b].map((r) => { const u = -w0 + r * Math.cos(th), o = -0.131 - r * Math.sin(th); return [P(u, o, 0), P(u, o, q.h)]; });
    const sx = Math.min(src[0][0].x, src[1][0].x), sw = Math.abs(src[1][0].x - src[0][0].x), sy = (src[0][1].y + src[1][1].y) / 2, sh = (src[0][0].y + src[1][0].y) / 2 - sy, dx = Math.min(dst[0][0].x, dst[1][0].x), dw = Math.abs(dst[1][0].x - dst[0][0].x) + 0.8, dy = (dst[0][1].y + dst[1][1].y) / 2, dh = (dst[0][0].y + dst[1][0].y) / 2 - dy;
    if (sw < 0.2 || sx + sw > 1080 || sx < 0) continue; c.drawImage(im, sx, sy, sw, sh, dx, dy, dw, dh); c.fillStyle = `rgba(9,5,3,${0.72 * Math.sin(Math.min(1.57, th))})`; c.fillRect(dx, dy, dw, dh);
  }
  c.restore();
}

async function setup(K_, D) {
  K = K_;
  const L = K.lerp, io = K.ease.inOutSine, pr = K.prog, ss = K.sstep, Q = D.quran[0].words, B = D.quran[1]?.words, w = (i) => (i < Q.length ? Q[i] : B[i - Q.length]).s, dur = D.duration, hook = K.card('hook').end, out = K.card('outro').start;
  const said = sayings(D), of = (v) => D.narration.filter((n) => n.verse === v), told = of('10:98')[0], call = of('21:88')[0];
  const T = { road: hook + 0.15, above: w(3) - 0.10, square: w(6) - 0.06, near: w(8) - 0.10, town: told.start - 0.30, his: said('إلا أهل قرية'), lane: said('فإنهم') - 0.15, doors: said('تابوا') - 0.10, still: said('فلما تبي') - 0.10, day: said('وتركهم') - 0.10, roofs: said('إلى وقت') - 0.10, shore: call.start - 0.30, hill: said('وكذلك') - 0.12, calm: said('وهذا وعد') - 0.15, wide: said('أن الله تعالى سينج') - 0.15, end: out - 0.55 };
  let tell = 0;
  if (K.told) { const { said: tells } = speech(K, D); T.above = tells('إلى مائة ألف', -0.15); T.square = tells('فدعاهم إلى', -0.30); T.near = tells('فمتعناهم بحياتهم', -0.12); tell = 1; }      // YouTube: four sentences are told over the first scene
  const MORN = { sat: 1.10, con: 0.30, expo: 1.16, tint: [1.02, 1, 0.98] }, SEA = { sat: 1.08, con: 0.28, expo: 1.14, tint: [1.02, 1, 0.99] };
  const P = await people(K, ['villager1:~turn', 'villager2:turn', 'villager3:turn'], { grade: MORN, sun: [-0.80, 0.30, -0.52], base: D.basePeople });
  const YOU = [10.2, -0.62], him = (t, o = {}) => light('yunus', YOU, { tilt: 0.02 * Math.sin(t * 1.3), ...o });
  const haze = (c, api, t, at, o = {}) => dust(c, K, api, t, { at, t0: -4, t1: dur, n: 110, spread: [7, 5], rise: 0.35, wind: -0.7, size: 0.9, a: 0.09, life: 5, col: '244,232,212', ...o });
  // the men of the square: [man, cloth, he looks to the left, metres ahead, metres to the right, when he turns round and goes]. The sun is on the right
  const FAR = 1e6, FEW = [['villager2', 'a', 0, 11.8, -2.40, FAR], ['villager1', 'c', 1, 11.6, 1.10, FAR], ['villager3', 'b', 0, 13.0, -2.00, FAR], ['villager3', 'd', 0, 14.2, 1.72, FAR]];
  // more of them stand near the lens, soft and cut by the edges of the frame: nobody can count the men
  const SOFT = [['villager3', 'c', 0, 6.9, -2.05, 7], ['villager1', 'd', 1, 6.3, 2.10, 9], ['villager1', 'b', 1, 9.0, 2.62, 4]], NEAR = [['villager3', 'c', 0, 7.0, -1.46, 8], ['villager1', 'd', 1, 7.6, 1.86, 7], ['villager1', 'b', 1, 9.4, 2.32, 4]];
  const soft = (t, list) => list.map(([man, k, flip, a, r, blur], i) => mirrored(P.man(man, 'turn', [a, r], { still: 0, flip: !!flip, blur, grade: cloth(MORN, k), shade: 0.88, shadow: 0 })));      // no long shadow: these men are cut by the frame or out of it, a bar on the sand would have no owner
  const WAY = [['villager2', 'a', 0, 10.4, -1.95, T.day - 1.4], ['villager1', 'c', 1, 12.2, 1.55, T.day + 0.35], ['villager3', 'b', 0, 15.0, -0.7, T.day - 2.2]];
  // «فدعاهم إلى الله» «فصدَّقوا»: they turn to him, one now and one later, a small turn of head and shoulders: the first drawings of 'turn', taken slowly.
  // LOOK: [when, the drawing he goes to: 2 = head and shoulders turned, -0.5 = he stands as before]. He rests on whole drawings only and passes
  // quickly from one to the next: a half-way picture would show two hands
  const LOOK = [[[T.square + 2.0 + tell, 2], [T.near + 2.45, -0.5]], [[T.square + 0.55, 2], [T.near + 3.55, 1]], [[-9, 2], [T.near + 0.85 + 0.35 * tell, -0.5]], []];
  const turned = (t, keys) => { const f = keys.reduce((v, [a, w]) => L(v, w, io(pr(t, a, a + 0.6))), -0.5), i = Math.floor(f); return { from: t - (f < 0 ? L(-0.18, 0, 2 * f + 1) : (i + ss(0.25, 0.75, f - i)) / 15) }; };
  const few = (t) => FEW.map(([man, k, flip, a, r], i) => mirrored(P.man(man, 'turn', [a, r], { flip: !!flip, grade: cloth(MORN, k), ...turned(t, LOOK[i]) })));
  const men = (t, list, o = {}) => list.map(([man, k, flip, a, r, goes]) => goer(P, man, [a, r], { t, goes, flip: !!flip, mirror: true, grade: cloth(MORN, k), ...o }));

  // ---- the lane: when each door opens, and who stands in it: [door, man, cloth, he looks to the left, metres beside the middle]
  const at = said('أيقنوا'), more = said('توبة'), OPEN = { 1: [at - 0.15, at + 0.95], 3: [T.doors + 0.10, T.doors + 1.15], 2: [more - 0.25, more + 0.80] }, open = (n, t) => io(pr(t, ...OPEN[n]));
  const HOME = [[3, 'villager3', 'b', 0, 0.06], [1, 'villager2', 'a', 0, 0.10], [2, 'villager1', 'c', 1, -0.04]];
  // inside: the floor catches a little daylight along the threshold and fades into the dark of the room
  const room = (c, api, n, e) => {
    const h = DOOR[n].w / 2, p = (u, out) => api.project(doorAt(n, u, out, 0)), a = p(-h, 0), b = p(h, 0), m = p(0, 0), far = p(0, -1.7), l = Math.hypot(b.x - a.x, b.y - a.y), nx = (b.y - a.y) / l, ny = (a.x - b.x) / l, d = (far.x - m.x) * nx + (far.y - m.y) * ny;
    const g = c.createLinearGradient(m.x, m.y, m.x + nx * d, m.y + ny * d), k = (n === 2 ? 0.34 : 0.62) * e; [[0, 1], [0.3, 0.55], [0.65, 0.18], [1, 0]].forEach(([q, v]) => g.addColorStop(q, `rgba(150,100,62,${(k * v).toFixed(3)})`));
    c.fillStyle = g; c.beginPath(); [a, b, p(h + 2.5, -1.7), p(-h - 2.5, -1.7)].forEach((v, i) => (i ? c.lineTo(v.x, v.y) : c.moveTo(v.x, v.y))); c.closePath(); c.fill();
  };
  // the daylight falls on the man in the doorway while the leaf goes back; he stays there, half in the shade of the house
  const inDoor = (c, api, t) => {
    const im = api.set.render(api.id, api.cam, t, ['doors'], { ...MORN, focus: api.focus });
    for (const [n, man, k, flip, side] of HOME) {
      const e = open(n, t), q = doorAt(n, side, -0.40, 0), lit = (n === 2 ? 0.52 : 0.80) * ss(0.30, 1, e);                       // door 2 is in the shade
      if (e > 0.02) { c.save(); doorway(c, api, n, -0.03, n === 2 ? 0.03 : 0.085); const y0 = api.project(doorAt(n, 0, 0, 1.0)).y, y1 = api.project(doorAt(n, 0, 0, 0)).y, g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#040302'); g.addColorStop(1, '#0d0805'); c.fillStyle = g; c.fill(); c.clip(); room(c, api, n, e); c.restore(); }          // the dark room behind: its edges stay straight
      if (e > 0.12) { const f = mirrored(P.man(man, 'stand', { at: q }, { flip: !!flip, grade: cloth(MORN, k), shadow: 0, lit: (x, o) => { const d = x.createLinearGradient(0, o.y - 1.8 * o.ppm, 0, o.y), a = (v) => `rgba(20,13,8,${v.toFixed(3)})`; d.addColorStop(0, a(1 - lit)); d.addColorStop(1, a(Math.min(1, 1.22 - lit))); x.fillStyle = d; x.fillRect(0, 0, 1400, 1100); } })); c.save(); doorway(c, api, n, -0.02); c.clip(); f.draw(c, api, f); c.restore(); }
      leaf(c, api, n, e, im);
    }
  };
  const lane = { set: 'town_lane', id: 'st', grade: MORN }, door = (n, up = 1.1) => doorAt(n, 0, 0, up), ST = () => F.sets.town_lane;
  const sq = { set: 'town_morn', id: 's1', grade: MORN }, rd = { set: 'town_morn', id: 'r1', grade: MORN }, first = { ...rd, grade: { ...MORN, sat: 0.86 } },      // first: a little quieter, it comes after the pale land of Part 5
    roofs = { set: 'town_lane', id: 'v2', grade: MORN }, sh = { set: 'town_shore', id: 'b1', grade: SEA };
  const R0 = along([-10.6, -25.4]), roadAt = (t) => ROAD.at(R0 - 1.25 * t).p;                                                          // up the road, from the cover on
  const SHORE = [13.0, -1.15], stand = (t) => light('yunus', SHORE, { tilt: 0.02 * Math.sin(t * 1.1) });                       // by the water: he does not move
  // outside: a soft shade where the hill meets the foot of the town wall (the silhouette of the ground in front of it)
  const foot = (c, api, t) => {
    const o = api.set.meta(api.id).p, P = []; for (let X = -13.9; X <= 8; X += 0.35) { let q = null; for (let u = 0.45; u <= 1; u += 0.03) { const x = o[0] + (X - o[0]) * u, y = o[1] + (-1.75 - o[1]) * u, v = api.project([x, y, api.set.groundZ(api.id, x, y)]); if (!q || v.y < q.y) q = v; } P.push([q.x, q.y + 1.5, Math.abs(X) < 1.9 ? 0.35 : 1]); }
    c.save(); c.globalCompositeOperation = 'multiply'; c.lineCap = c.lineJoin = 'round'; c.filter = 'blur(2.5px)';
    for (const [w, a] of [[16, 0.22], [7, 0.55]]) for (let i = 1; i < P.length; i++) { c.strokeStyle = `rgba(74,44,22,${a * P[i][2]})`; c.lineWidth = w; c.lineCap = 'butt'; c.beginPath(); c.moveTo(P[i - 1][0], P[i - 1][1]); c.lineTo(P[i][0] + 0.6, P[i][1]); c.stroke(); }
    c.restore();
  };
  // the far sea fades into the light air at the horizon
  const mist = (c, api) => {
    const m = api.cam, l = Math.hypot(m.f[0], m.f[1]), y = api.project([m.p[0] + m.f[0] / l * 9000, m.p[1] + m.f[1] / l * 9000, m.p[2]]).y, g = c.createLinearGradient(0, y - 60, 0, y + 190);
    [[0, 0], [0.22, 0.42], [0.26, 0.62], [0.5, 0.28], [1, 0]].forEach(([q, a]) => g.addColorStop(q, `rgba(172,176,192,${a})`)); c.save(); c.fillStyle = g; c.fillRect(0, y - 60, 1080, 250); c.restore();
  };
  const top = (n, f = 0) => (c, api, t) => birds(c, K, t, { n, y: 430, v: 74, x0: 60, s: 8, from: f, seed: n, col: 'rgba(60,60,70,0.7)' });

  const shots = [
    { a: 0, b: T.road, ...first, cam: (u) => ({ x: L(-0.03, 0.1, u), z: L(0, 1.0, io(u)), yaw: L(-3.0, -1.6, io(u)) }), over: (c, api, t) => { band(c, 1 - ss(hook - 0.6, hook, t), [172, 184, 206]); top(5)(c, api, t); }, under: (c, api, t) => { foot(c, api, t); haze(c, api, t, [-10, -18, 17.5]); }, cast: (t) => [light('yunus', 0, { at: roadAt(t), h: 2.0, walk: 1 })] },
    { a: T.road, b: T.above, ...first, cam: (u) => { const e = io(u); return { x: L(0.1, 0.35, e), z: L(1.0, 2.6, e), y: L(0, 0.55, e), yaw: L(-1.6, 1.9, e) }; }, over: top(6), under: (c, api, t) => { foot(c, api, t); haze(c, api, t, [-10, -18, 17.5]); }, cast: (t) => [light('yunus', 0, { at: roadAt(t), h: 2.0 - 0.25 * pr(t, T.road, T.above), walk: 1, say: 0.3 * onWords(Q, t) })] },
    { a: T.above, b: T.square, ...roofs, cam: (u) => { const e = L(u, io(u), 0.5); return { x: L(-0.45, 0.45, e), y: L(0.12, -0.10, e), z: L(-0.1, 0.25, e), zoom: L(1.0, 1.05, e), yaw: L(-2.4, 1.4, e) }; }, focus: { dist: 46, k: 0.45 }, under: mist, over: (c, api, t) => birds(c, K, t, { n: 7, y: 760, v: 120, x0: 40, s: 9, from: T.above, seed: 2, col: 'rgba(250,246,238,0.85)' }), cast: () => [] },
    { a: T.square, b: T.near, ...sq, cam: (u) => ({ x: L(0.30, -0.12, io(u)), z: L(-0.2, 0.6, io(u)), yaw: L(0.6, -0.8, io(u)) }), focus: { dist: 10.8, k: 1.1 }, under: (c, api, t) => haze(c, api, t, [0, 36, 21.2]),
      cast: (t) => { const e = K.ease.outCubic(pr(t, T.square - 0.8, T.square + 0.9)); return together([him(t, { spot: [YOU[0] - 0.9 * (1 - e), YOU[1] - 0.35 * (1 - e)], walk: 1 - ss(T.square + 0.3, T.square + 0.9, t) }), ...few(t), ...soft(t, SOFT)]); } },
    { a: T.near, b: T.town, ...sq, cam: (u) => aim(F.sets.town_morn, 's1', F.sets.town_morn.spot('s1', 10.6, 0.15).map((v, i) => v + (i === 2 ? 0.95 : 0)), L(520, 560, io(u)), 860, { x: L(0.30, -0.05, io(u)), z: L(1.2, 1.9, io(u)), zoom: 1.08 }), focus: { dist: 9.6, k: 1.7 }, under: (c, api, t) => haze(c, api, t, [0, 36, 21.2]), cast: (t) => together([him(t), ...few(t), ...soft(t, NEAR)]) },
    { a: T.town, b: T.lane, ...rd, cam: (u, t) => { const e = io(pr(t, T.his - 1.3, T.his + 1.5)); return { x: L(-0.35, 0.30, u), z: L(0.3, 2.6, u), y: L(0.10, 0.40, u), yaw: L(-6.6, -5.6, u) + 8.6 * e }; }, over: (c, api, t) => birds(c, K, t, { n: 6, y: 470, v: 82, x0: -60, s: 9, from: T.town, seed: 8, col: 'rgba(60,60,70,0.7)' }), under: (c, api, t) => { foot(c, api, t); haze(c, api, t, [-10, -18, 17.5]); } },
    { a: T.lane, b: T.doors, ...lane, cam: (u) => aim(ST(), 'st', door(1), L(345, 365, io(u)), 850, { x: L(0.10, -0.12, io(u)), z: L(0.3, 1.0, io(u)), zoom: L(1.18, 1.21, u) }), focus: { dist: 11.5, k: 1.5 }, under: (c, api, t) => { haze(c, api, t, [30, 30, 21.2]); inDoor(c, api, t); } },
    { a: T.doors, b: T.still, ...lane, cam: (u) => aim(ST(), 'st', doorAt(3, 1.6, 0, 1.2), L(560, 520, io(u)), 790, { x: L(-0.16, 0.12, io(u)), z: L(0.7, 1.7, io(u)), zoom: L(1.20, 1.23, u) }), focus: { dist: 21, k: 0.7 }, under: (c, api, t) => { haze(c, api, t, [30, 30, 21.2]); inDoor(c, api, t); } },
    { a: T.still, b: T.day, ...lane, cam: (u) => ({ x: L(-0.08, 0.16, u), z: L(0.10, 0.85, u), y: L(0, 0.12, u), yaw: L(-0.5, -0.1, u) }), focus: { dist: 14, k: 0.7 }, under: (c, api, t) => { haze(c, api, t, [30, 30, 21.2], { a: 0.11 }); inDoor(c, api, t); } },
    { a: T.day, b: T.roofs, ...sq, cam: (u) => ({ x: L(-0.30, 0.15, u), z: L(0.1, 0.9, u), yaw: L(-1.2, 0.2, u) }), focus: { dist: 12, k: 0.9 }, under: (c, api, t) => haze(c, api, t, [0, 36, 21.2]), cast: (t) => together(men(t, WAY)) },
    { a: T.roofs, b: T.shore, ...roofs, cam: (u) => { const e = L(u, io(u), 0.5); return { x: L(0.45, -0.40, e), y: L(-0.10, 0.18, e), z: L(0.25, -0.05, e), zoom: L(1.06, 1.0, e), yaw: L(2.0, -2.2, e) }; }, focus: { dist: 46, k: 0.45 }, under: mist, over: (c, api, t) => birds(c, K, t, { n: 9, y: 700, v: -130, x0: 1040, s: 10, from: T.roofs, seed: 6, col: 'rgba(250,246,238,0.85)' }) },
    { a: T.shore, b: T.hill, ...sh, gulls: 4, cam: (u) => ({ x: L(-0.12, 0.12, u), z: L(0, 0.7, u), yaw: L(-3.4, -3.9, u) }), cast: (t) => [stand(t)] },
    { a: T.hill, b: T.calm, ...sh, gulls: 4, cam: (u) => { const e = io(u); return { x: L(0.25, -0.80, e), z: L(-0.1, 0.8, e), yaw: L(-1.5, 6.8, e) }; }, cast: (t) => [stand(t)] },
    { a: T.calm, b: T.wide, ...sh, gulls: 4, cam: (u) => aim(F.sets.town_shore, 'b1', F.sets.town_shore.spot('b1', ...SHORE).map((v, i) => v + (i === 2 ? 0.8 : 0)), L(545, 520, io(u)), 880, { x: L(0.30, -0.35, io(u)), z: L(2.6, 4.2, io(u)), y: L(0.10, -0.15, io(u)) }), cast: (t) => [stand(t)] },
    { a: T.wide, b: T.end, ...sh, gulls: 5, cam: (u) => ({ x: L(0.30, -0.25, u), z: L(1.6, 0.2, io(u)), y: L(-0.1, 0.35, io(u)), yaw: L(-5.6, -4.4, io(u)) }), cast: (t) => [stand(t)] },
    { a: T.end, b: dur + 1, ...sh, gulls: 5, cam: (u, t) => { const e = io(pr(t, T.end, dur)); return { x: L(0.05, 0.10, e), z: L(0.5, 0, e), y: L(0, 0.25, e), yaw: L(-3.0, -3.4, e), pitch: L(1.5, 3.4, e) }; }, cast: (t) => [light('yunus', [7.6, 1.21], { tilt: 0.02 * Math.sin(t * 1.1) })] },
  ];
  for (const s of shots) Object.defineProperty(s, 'layers', { get: () => order(F.sets[s.set].layers(s.id)).filter((l) => l !== 'doors') });
  F = await film(K, D, { base: D.base3d, sets: { town_morn: ['r1', 's1'], town_lane: ['st', 'v2'], town_shore: ['b1'] }, shots });
}

export default {
  style: 'story', setup, draw: (c, t) => F.draw(c, t), empty: (t) => F.empty(t),
  hookRegion: { top: 250, bottom: 690 }, hookBias: 0.12, endRegion: { top: 220, bottom: 1180 }, endBias: 0.2,
  scrim: 0.22, hookScrim: 0.05, hookShimmer: 0, vignette: 0.24, grain: 0.02,
};
