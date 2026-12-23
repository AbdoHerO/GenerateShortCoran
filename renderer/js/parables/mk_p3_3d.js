// Musa and al-Khidr, Part 3 «خرق السفينة» (18:71-73) as a 3D film: the beach with the ship passing (pipeline/plates3d/cove_sail.py)
// and stopping (cove_ask.py), the ship on the open sea and its deck (opensea.py, seadeck.py; opensea_gold.py, end of the day), inside its hull
// (hold3d.py), played by set3d.js. The ship is ship3d.py, the one of Parts 4 and 6.
// LOOK: bright morning: sea #2f74b0, sky #6a8fc8, sail #e9dcc0, wood #96623a, teal band #3f7f86, warm sun from behind on the left;
//   inside the hull brown dark #2a1a10 with daylight #ffe9c8 from the hatch and #bcd8ff through the hole; the end: gold #e0a366.
// PICTURE RULES as in mk_p3.js: Musa (peace be upon him) is only the blue labelled light, al-Khidr only the green one with his
// name alone. The ship's people: three faceless adult men (people3d.js), calm at their work, never hurt, nothing paid; no other
// person. The plank is loosened by al-Khidr's light touching it (no tool, no hand); the hole lets in a trickle, the ship does not
// sink. Nothing for Allah: no rays, no sun disk; nothing of the unseen.
// Every time comes from render_data; the narrator's clauses are fractions of the piece, measured on the voice (mk_p3.js).
//
// SHOTS   cover the two on the wet sand, the ship under sail far out
//   shore   «يمشيان على الساحل ، فمرت بهما سفينة»  closer; the camera swings back and the ship glides in from behind them
//   ask     «فطلبا من أهلها»                    the ship stopped in the shallows; the two lean towards it [three sailors: welcome]
//   aboard  «فلما ركبا»                         whip pan: open sea, full sail, the two on deck [three sailors at work]
//   touch   «قلع الخضر لوحا»                     inside the hull: al-Khidr's light goes to the plank, it works loose
//   plank   «من السفينة فخرقها»                  match cut outside: the plank comes out, falls and floats away; the small hole
//   object  «أخرقت السفينة»                      inside: a trickle; Musa flares and turns to al-Khidr
//   sailors «لتغرق أهلها»                        on deck [the three at work: hauling, coiling, steering]
//   carry   «وقد حملونا بغير أجر»                 outside: the ship carries them on; push to the hole at the waterline
//   flare   «لقد فعلت أمرا منكرا»                 inside, closer: Musa flares; al-Khidr calm
//   rail1   18:72 «قال ألم أقل»                  on the fore deck at the rail: al-Khidr speaks
//   rail2   «إنك لن تستطيع معي صبرا»              over Musa's shoulder on al-Khidr
//   musa    18:73 «قال لا تؤاخذني بما نسيت»        hard cut: Musa close, he sinks (the apology); the stern behind [steersman, far]
//   crane   «ولا ترهقني»  and the end card       the camera rises outside, the day turns golden, the ship sails on
import { film, light, onWords } from '../story3d.js';
import { drawWithCuts, prints, walkway } from '../shore_fx.js';
import { people } from '../people3d.js';

// THE THREE SAILORS: only after the owner has approved the sample (docs/stories3d/BRIEF.md). false = their places stay empty.
const CREW = false;
let F, K, CUTS;

async function setup(K_, D) {
  K = K_;
  const L = K.lerp, io = K.ease.inOutSine, oc = K.ease.outCubic, P = K.prog, ss = K.sstep, env = K.env, n = D.narration[0], [q1, q2] = D.quran, tl = D.story.timeline, VL = 22.848;
  const nf = (s) => L(n.start, n.end, s / VL), c = [0, 2.84, 4.73, 8.13, 9.55, 13.09, 15.12, 16.8, 18.32, 20.78].map(nf), ce = [2.29, 4.35, 7.38, 9.18, 12.63, 14.47, 16.3, 18.11, 20.07, 22.58].map(nf);
  const w = (q, i) => q.words[i].s, out = K.card('outro').start, dur = D.duration, touch = L(c[4], ce[4], 0.18), pop = L(c[4], ce[4], 0.6);
  const T = { shore: K.card('hook').end + 0.15, ask: c[2] - 0.12, aboard: c[3] - 0.1, touch: c[4] - 0.2, plank: pop - 0.25, object: c[5] - 0.15, sailors: c[7] - 0.15, carry: c[8] - 0.12, flare: c[9] - 0.2,
    rail1: tl[1].start - 0.2, rail2: w(q1, 4), musa: w(q2, 0) - 0.1, crane: w(q2, 5) };
  const DAY = { sat: 1.16, con: 0.36, expo: 1.10, tint: [1.02, 1, 0.98] }, DARK = { sat: 1.10, con: 0.34, expo: 0.98, tint: [1.02, 1, 0.98] }, GOLD = { sat: 1.18, con: 0.40, expo: 1.06, tint: [1.03, 1, 0.97] };
  const turn = (t, a) => -0.35 * ss(a - 0.16, a - 0.02, t) * (1 - ss(a - 0.02, a + 0.12, t)) + ss(a - 0.02, a + 0.14, t) * (1 + 0.55 * Math.exp(-Math.max(0, t - a - 0.14) * 5) * Math.cos(Math.max(0, t - a - 0.14) * 9));
  const talkM = (t) => (t < c[5] ? 0 : 0.35 + 0.45 * K.vn1(t * 3.3, 5));                      // Musa's words in the narration
  const sayK = (t) => onWords(q1.words, t, 1), sayM = (t) => 0.8 * onWords(q2.words, t, 1);

  // ---- the ship moves: it rocks, or it sails past. Everybody on deck goes with it.
  const rock = (t, k = 1) => ({ roll: 0.013 * k * Math.sin(t * 0.83 + 1.3), z: 0.06 * k * Math.sin(t * 1.12) });
  const moved = (o, pivot) => { const m = { ...o, pivot }; return { ship: m, near: m, plank: m }; };
  const ride = (set, id, o, at, piv) => { const r = F.sets[set].meta(id).r; return (o.z || 0) + (o.roll || 0) * ((at[0] - piv[0]) * r[0] + (at[1] - piv[1]) * r[1]); };
  const on = (S, lx, ly) => { const a = S[2] * Math.PI / 180; return [S[0] + lx * Math.cos(a) - ly * Math.sin(a), S[1] + lx * Math.sin(a) + ly * Math.cos(a)]; };   // deck place -> world
  const deckZ = (lx) => 1.18 + 0.30 * Math.abs(lx / 6.7) ** 2.2;
  const near = (x, api, t, grade, move, focus) => x.drawImage(api.set.render(api.id, api.cam, t, ['near'], { ...grade, move, focus }), 0, 0);   // the rail in front of the people on deck
  const M = CREW ? await people(K, ['sailor1', 'sailor2', 'sailor3'], { grade: DAY, sun: [0.30, 0.74, -0.52] }) : null;
  // the crew, one behind the other: [man, action, deck x, deck y, options]
  const crew = (x, api, t, S, list, o, piv) => { if (!CREW) return; for (const [who, act, lx, ly, q] of list) { const at = on(S, lx, ly), f = M.man(who, act, { at: [...at, deckZ(lx)] }, { lift: ride(api.setName, api.id, o, at, piv), ...(q || {}) }); f.draw(x, api, f); } };
  const WORK = (S) => [['sailor2', 'coil', 3.55, 0.55, { flip: false }], ['sailor1', 'haul', -0.75, 0.55, { rope: [...on(S, 0.35, 0), 10.4] }], ['sailor3', 'oar', -4.75, -0.85, {}]];

  // ---- water: foam flecks that run aft past the ship; the wash of a ship that moves over a still plate
  const flow = (x, api, t, v, { n: N = 70, x0 = -20, x1 = 20, y0 = -15, y1 = -2.3, a = 0.42, size = 1, col = '244,250,252' } = {}) => { for (let i = 0; i < N; i++) {
    const u = ((K.rnd(i, 1) - t * v / (x1 - x0)) % 1 + 1) % 1, wx = L(x0, x1, u), k = K.rnd(i, 2) ** 1.6, wy = L(y1, y0, k), p = api.project([wx, wy, 0]); if (p.z < 1.2) continue; const r = Math.min(46, p.k * size * (0.14 + 0.30 * K.rnd(i, 3))), q = api.project([wx, wy - 0.3, 0]), fl = Math.min(0.5, Math.abs(q.y - p.y) / (0.3 * p.k) + 0.05);
    x.fillStyle = `rgba(${col},${(a * Math.sin(Math.PI * u) ** 0.4 * (0.35 + 0.65 * K.rnd(i, 4)) * (0.7 + 0.3 * Math.sin(t * 3 + i))).toFixed(3)})`; x.beginPath(); x.ellipse(p.x, p.y, r, r * fl * 0.45, 0, 0, 7); x.fill(); } };
  const HB = (lx) => 2.0 * Math.max(0, 1 - Math.abs(lx / 5.8) ** 2.4) ** 0.8;
  const wash = (x, api, t, cx, cy, sp) => { x.save(); x.filter = 'blur(1.2px)'; for (let i = 0; i < 90; i++) { const u = K.rnd(i, 41), lx = L(-5.7, 5.8, u), p = api.project([cx + lx, cy - HB(lx) - 0.06 - 0.14 * K.rnd(i, 42) * (1 + Math.sin(t * 2.4 + i)), 0]), r = p.k * (0.10 + 0.13 * K.rnd(i, 43)); x.fillStyle = `rgba(246,251,252,${0.55 + 0.3 * Math.sin(t * 3 + i)})`; x.beginPath(); x.ellipse(p.x, p.y, r * 1.8, r * 0.34, 0, 0, 7); x.fill(); }
    for (let i = 0; i < 80 * sp; i++) { const life = 3.2, k = Math.floor(t / life + K.rnd(i, 44)), age = (t / life + K.rnd(i, 44)) % 1, p = api.project([cx - 5.7 - age * 11 * sp - 1.5 * K.rnd(i, 45), cy + (K.rnd(i + 97 * k, 46) - 0.5) * (1.4 + 5 * age), 0]), r = p.k * (0.10 + 0.35 * age); x.fillStyle = `rgba(246,251,252,${0.6 * (1 - age) ** 1.3})`; x.beginPath(); x.ellipse(p.x, p.y, r * 1.8, r * 0.30, 0, 0, 7); x.fill(); } x.restore(); };

  // ---- beach: the ship far out, then passing from behind them (its middle, world)
  const SAIL = [2.0, 18.0, 0], ASK = [2.4, 11.0, -8], SEA = [0, 0, 0], farOut = (t) => [6.0 + 0.8 * t, 62], pass = (t) => [L(-24.0, -10.5, P(t, c[1] - 0.9, T.ask + 0.5)), 18.5];
  const at1 = (p, t, k) => { const o = { ...rock(t, k), x: p[0] - SAIL[0], y: p[1] - SAIL[1] }; return moved(o, [SAIL[0], SAIL[1], 0]); };
  const walkB = (t) => 1.18 * t, tracks = (api, x, t, k0, m0, ak, am, id) => { const st = api.set; for (const [r0, ah, sd] of [[k0, ak, 5], [m0, am, 9]]) { const p = st.spot(id, ah, -8), q = st.spot(id, ah, r0), wy = walkway([[p[0], p[1]], [q[0], q[1]]]); prints(x, K, api, wy, 0, wy.len - 0.1, { seed: sd, sun: [-0.5, -0.86], a: 1.05 }); } };
  const kB = (t) => -1.10 + 0.55 * t, mB = (t) => -2.75 + 0.55 * t, kS = (t) => 0.05 + 0.62 * (t - T.shore), mS = (t) => -1.60 + 0.62 * (t - T.shore);

  // ---- inside the hull: the plank low on the starboard side (hold3d.py, world metres)
  const HOLE = [[2.242, -2.842, 0.227], [3.882, -2.666, 0.287], [3.998, -2.912, 0.783], [2.309, -3.105, 0.709]], FLOOR = -0.62 * 1.75;
  const plankIn = (t) => { const j = [0, 0.3, 0.6].reduce((a, d) => a + Math.sin((t - touch - 0.1 - d) * 40) * env(t, touch + 0.1 + d, touch + 0.26 + d, 0.02, 0.1), 0), o = ss(pop - 0.4, pop, t); return { x: 0, y: -0.20 * o + 0.012 * j, z: 0.012 * j, roll: 0.02 * o + 0.006 * j, pivot: [3.1, -2.88, 0.50] }; };
  const glowPlank = (x, api, a) => { if (a <= 0.01) return; const q = HOLE.map((p) => api.project(p)); x.save(); x.globalCompositeOperation = 'screen'; x.filter = 'blur(10px)'; x.strokeStyle = `rgba(160,246,190,${0.75 * a})`; x.lineWidth = 7; x.beginPath(); q.forEach((p, i) => (i ? x.lineTo(p.x, p.y) : x.moveTo(p.x, p.y))); x.closePath(); x.stroke(); x.fillStyle = `rgba(150,240,185,${0.16 * a})`; x.fill(); x.restore(); };
  // a thin trickle over the sill of the hole, a small wet patch on the floor: the ship stays afloat
  const trickle = (x, api, t, a) => { if (a <= 0.01) return; x.save(); const foot = [3.15, -1.42, FLOOR + 0.01], fp = api.project(foot);
    const fw = api.project([3.15, -0.82, FLOOR + 0.01]), fl = Math.max(0.12, Math.abs(fp.y - fw.y) / (0.6 * fp.k)), R = fp.k * 0.62 * a, g = x.createRadialGradient(0, 0, 0, 0, 0, R); g.addColorStop(0, 'rgba(176,206,232,0.42)'); g.addColorStop(0.7, 'rgba(120,156,190,0.26)'); g.addColorStop(1, 'rgba(120,156,190,0)');
    x.save(); x.translate(fp.x, fp.y); x.scale(1, fl); x.fillStyle = g; x.fillRect(-R, -R, 2 * R, 2 * R); for (let k = 0; k < 3; k++) { const u = (t * 0.8 + k / 3) % 1; x.strokeStyle = `rgba(226,240,252,${0.40 * (1 - u) * a})`; x.lineWidth = 3; x.beginPath(); x.ellipse(0, 0, R * (0.15 + 0.75 * u), R * (0.15 + 0.75 * u), 0, 0, 7); x.stroke(); } x.restore();
    x.lineCap = 'round'; for (let i = 0; i < 5; i++) { const px = 2.78 + 0.17 * i, sw = 0.03 * Math.sin(t * 5 + i * 2), run = 0.55 + 0.45 * Math.sin(t * 1.9 + i * 1.7) ** 2; x.strokeStyle = `rgba(206,228,246,${0.42 * a * run})`; x.lineWidth = fp.k * (0.018 + 0.016 * K.rnd(i, 51)); x.beginPath(); for (let k = 0; k <= 12; k++) { const u = k / 12, q = api.project([px + sw * u, -2.72 + 0.65 * u + 0.45 * u * u, L(0.27, FLOOR + 0.01, u)]); k ? x.lineTo(q.x, q.y) : x.moveTo(q.x, q.y); } x.stroke(); }
    for (let i = 0; i < 16; i++) { const u = (t * 1.6 + K.rnd(i, 53)) % 1, q = api.project([3.15 + (K.rnd(i, 54) - 0.5) * 1.1 * u, -1.50 + (K.rnd(i, 55) - 0.2) * 0.8 * u, FLOOR + 0.34 * Math.sin(Math.PI * u) * K.rnd(i, 56)]); x.fillStyle = `rgba(232,243,252,${0.6 * a * (1 - u)})`; x.beginPath(); x.arc(q.x, q.y, Math.max(1.2, q.k * 0.010), 0, 7); x.fill(); } x.restore(); };
  // daylight through the hole lies on the floor and floats as dust
  const motes = (x, api, t) => { for (let i = 0; i < 34; i++) { const q = api.project([1.0 + 4.6 * K.rnd(i, 61) + 0.15 * Math.sin(t * 0.5 + i), -3 + 3.4 * K.rnd(i, 62), FLOOR + 0.2 + 2.2 * ((K.rnd(i, 63) + t * 0.018) % 1)]); if (q.z < 1.2) continue; x.fillStyle = `rgba(255,236,206,${0.10 + 0.22 * Math.sin(t * 0.9 + i * 2.1) ** 2})`; x.beginPath(); x.arc(q.x, q.y, 1.4 + 2.2 * K.rnd(i, 64), 0, 7); x.fill(); } };

  // ---- outside at the waterline: the plank comes out, falls on the water and floats away aft
  const fall = (t) => { const s = t - pop, o = ss(-0.22, 0.05, s), f = Math.max(0, s - 0.05), z = f < 0.26 ? -4.6 * f * f : -0.30 + 0.07 * Math.sin((f - 0.26) * 7) * Math.exp(-(f - 0.26) * 1.6), g = Math.max(0, f - 0.2);
    return { x: -0.55 * g - 0.10 * g * g, y: -0.34 * o - 0.55 * (1 - Math.exp(-g * 2.2)), z, roll: 0.05 * o + (f > 0 ? -0.22 * Math.min(1, f * 4) * Math.exp(-g * 0.7) * Math.cos(g * 5) : 0), pivot: [1.77, -1.69, 0.26] }; };
  const holeGlow = (x, api, a, move) => { const q = [[1.285, -1.666, 0.103], [2.226, -1.566, 0.138], [2.293, -1.709, 0.427], [1.323, -1.819, 0.384]].map((p) => api.project([p[0], p[1], p[2] + (move?.z || 0)])); if (a <= 0.01) return; x.save(); x.beginPath(); q.forEach((p, i) => (i ? x.lineTo(p.x, p.y) : x.moveTo(p.x, p.y))); x.closePath(); x.clip(); x.globalCompositeOperation = 'screen';
    for (const [u, col] of [[0.68, '125,240,160'], [0.28, '111,192,255']]) { const cx = L(q[0].x, q[1].x, u), cy = (q[0].y + q[3].y) / 2, r = Math.abs(q[1].x - q[0].x) * 0.34, g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, `rgba(${col},${0.55 * a})`); g.addColorStop(1, `rgba(${col},0)`); x.fillStyle = g; x.fillRect(cx - r, cy - r, 2 * r, 2 * r); } x.restore(); };
  const drops = (x, api, t) => { const s = t - pop - 0.30; if (s < 0 || s > 1.6) return; x.save(); for (let k = 0; k < 3; k++) { const u = (s - 0.12 * k) / 1.4; if (u <= 0 || u >= 1) continue; const p = api.project([1.68 - 0.3 * s, -2.36, 0]), r = p.k * (0.25 + 1.0 * u); x.strokeStyle = `rgba(240,248,252,${0.55 * (1 - u)})`; x.lineWidth = 5 * (1 - u) + 1; x.beginPath(); x.ellipse(p.x, p.y, r, r * 0.24, 0, 0, 7); x.stroke(); }
    for (let i = 0; i < 40; i++) { const h = K.rnd(i, 71) * 6.28, v = 0.35 + 0.7 * K.rnd(i, 72), vz = 1.1 + 1.3 * K.rnd(i, 73), z = vz * s - 4.9 * s * s; if (z < 0) continue; const p = api.project([1.68 + Math.cos(h) * (0.36 + v * s), -2.34 + Math.sin(h) * (0.1 + v * s) * 0.6, z]); x.fillStyle = `rgba(242,250,253,${0.8 * (1 - s)})`; x.beginPath(); x.arc(p.x, p.y, Math.max(1.5, p.k * (0.006 + 0.012 * K.rnd(i, 74))), 0, 7); x.fill(); } x.restore(); };

  const deck = (set, id, t, S, lx, ly, o, who, q = {}) => { const at = on(S, lx, ly); return light(who, [0, 0], { at, lift: 0.58 + ride(set, id, o, at, [S[0], S[1]]), ...q }); };
  const seaMove = (t, k = 1) => moved(rock(t, k), [0, 0, 0]), WHOLE = ['back', 'ship', 'near', 'plank'], HOLED = ['back', 'ship', 'near'], DECK = ['back', 'ship'];
  const goldCam = (t) => { const e = io(P(t, T.crane - 0.5, dur)); return { x: L(-0.35, 0.35, e), y: L(-1.3, 0.8, e), z: L(3.4, 0.0, e), pitch: L(0.8, 0.2, e), zoom: L(1.16, 1.0, e) }; };

  const shots = [
    { a: 0, b: T.shore, set: 'cove_sail', id: 'b1', gulls: 5, grade: DAY, move: (t) => at1(farOut(t), t, 0.5), under: (x, api, t) => { wash(x, api, t, ...farOut(t), 1); tracks(api, x, t, kB(t), mB(t), 10.3, 9.9, 'b1'); }, cam: (u) => { const e = io(u); return { x: L(-0.2, 0.2, e), z: L(0, 0.8, e), yaw: L(2.2, 1.6, e), y: L(0.1, -0.05, e) }; },
      cast: (t) => [light('khidr', [10.3, kB(t)], { h: 1.85, walk: 1, tilt: 0.04 }), light('musa', [9.9, mB(t)], { h: 1.85, walk: 1, tilt: 0.06 })] },
    // ---- 18:71
    { a: T.shore, b: T.ask, x: 0.6, set: 'cove_sail', id: 'b1', gulls: 4, grade: DAY, move: (t) => at1(pass(t), t, 0.8), cam: (u, t) => { const e = io(P(t, c[1] - 1.1, T.ask)); return { x: L(0.25, -0.30, e), z: L(1.2, 0.0, e), yaw: L(3.4, -5.6, e), y: L(-0.10, 0.10, e) }; },
      under: (x, api, t) => { wash(x, api, t, ...pass(t), 1); tracks(api, x, t, kS(t), mS(t), 10.0, 9.6, 'b1'); },
      cast: (t) => { const see = ss(c[1] - 0.1, c[1] + 0.7, t), slow = 1 - 0.7 * see, k = Math.min(t, c[1] + 0.2) + Math.max(0, t - c[1] - 0.2) * 0.3; return [light('khidr', [10.0, kS(k)], { h: 1.85, walk: slow, tilt: 0.04 - 0.09 * see }), light('musa', [9.6, mS(k)], { h: 1.85, walk: slow, tilt: 0.06 - 0.12 * ss(c[1] + 0.2, c[1] + 0.9, t) })]; } },
    { a: T.ask, b: T.aboard, x: 0.45, set: 'cove_ask', id: 'b2', gulls: 4, grade: DAY, move: (t) => moved(rock(t, 0.6), [ASK[0], ASK[1], 0]), cam: (u) => { const e = io(u); return { x: L(-0.25, 0.20, e), z: L(0, 1.1, e), y: L(0.05, -0.08, e) }; },
      // THE THREE SAILORS at the rail: one beckons, one lays his hand on his chest, one stands at the oar
      under: (x, api, t) => { const o = rock(t, 0.6); crew(x, { ...api, setName: 'cove_ask' }, t, ASK, [['sailor3', 'stand', -3.6, -0.7, {}], ['sailor1', 'beckon', -0.9, -1.05, { from: c[2] + 1.2, to: ce[2] + 0.3 }], ['sailor2', 'chest', 0.75, -1.05, { from: c[2] + 1.6, to: ce[2] }]], o, ASK); if (CREW) near(x, api, t, DAY, moved(o, [ASK[0], ASK[1], 0])); wash(x, api, t, ASK[0], ASK[1], 0.05); },
      cast: (t) => { const a = env(t, c[2] + 0.4, c[2] + 2.9, 0.5, 0.7, K.ease.inOutSine), b = env(t, c[2] + 0.8, c[2] + 3.0, 0.5, 0.7, K.ease.inOutSine), go = ss(ce[2] - 0.1, T.aboard + 0.3, t); return [light('khidr', [10.2 + 0.9 * go, 0.35 + 0.35 * go], { h: 1.85, say: 0.45 * a, tilt: 0.12 * a, walk: go > 0 && go < 1 ? 0.8 : 0 }), light('musa', [9.6 + 0.8 * go, -1.45 + 0.4 * go], { h: 1.85, say: 0.30 * b, tilt: 0.09 * b, walk: go > 0 && go < 1 ? 0.8 : 0 })]; } },
    { a: T.aboard, b: T.touch, set: 'opensea', id: 'o1', layers: WHOLE, gulls: 5, grade: DAY, move: (t) => seaMove(t), cam: (u) => { const e = io(u); return { x: L(-0.3, 0.3, e), z: L(0.1, 0.8, e), y: L(0.05, 0.15, e) }; },
      cast: (t) => [deck('opensea', 'o1', t, SEA, 1.35, -0.55, rock(t), 'musa', { h: 2.3 }), deck('opensea', 'o1', t, SEA, 3.35, -0.55, rock(t), 'khidr', { h: 2.3, tilt: -0.03 })],
      under: (x, api, t) => { flow(x, api, t, 3.4); crew(x, { ...api, setName: 'opensea' }, t, SEA, WORK(SEA), rock(t), SEA); }, over: (x, api, t) => near(x, api, t, DAY, seaMove(t)) },
    { a: T.touch, b: T.plank, x: 0.35, set: 'hold3d', id: 'i1', layers: ['back', 'plank'], grade: DARK, move: (t) => ({ plank: plankIn(t) }), cam: (u) => { const e = io(u); return { x: L(-0.25, 0.10, e), z: L(0.0, 0.70, e), y: L(0.05, -0.08, e), yaw: L(-1.0, 1.2, e) }; },
      under: (x, api, t) => { motes(x, api, t); glowPlank(x, api, env(t, touch - 0.2, pop + 0.5, 0.4, 0.4)); },
      cast: (t) => { const g = ss(c[4] - 0.1, c[4] + 0.5, t), r = ss(touch - 0.3, touch, t); return [light('khidr', [L(4.6, 5.0, g), L(1.15, 0.50, g)], { h: 1.4, walk: g * (1 - g) * 4, say: 0.35 * r, tilt: -0.10 * r, lift: 0.10 * r }), light('musa', [4.8, -0.80], { h: 1.4, tilt: 0.04 })]; } },
    { a: T.plank, b: T.object, set: 'opensea', id: 'o2', layers: WHOLE, grade: DAY, move: (t) => { const m = seaMove(t, 0.25); return { ...m, plank: fall(t) }; }, cam: (u) => { const e = oc(u); return { x: L(0.14, -0.14, e), z: L(0.45, 0.05, e), y: L(-0.05, 0.06, e) }; },
      under: (x, api, t) => { flow(x, api, t, 1.6, { n: 34, x0: -2, x1: 6, y0: -3.1, y1: -2.0, a: 0.30, size: 0.28 }); holeGlow(x, api, ss(pop - 0.05, pop + 0.35, t), rock(t, 0.25)); drops(x, api, t); } },
    { a: T.object, b: T.sailors, set: 'hold3d', id: 'i1', layers: ['back'], grade: DARK, cam: (u, t) => { const s = oc(P(t, c[6] - 0.05, c[6] + 0.3)), e = io(u); return { x: L(0.22, -0.05, e), z: L(0.10, 0.40, e) + 0.35 * s, y: -0.05, yaw: L(0.6, -0.4, e) }; },
      under: (x, api, t) => { motes(x, api, t); trickle(x, api, t, 1); },
      cast: (t) => { const v = turn(t, c[6] + 0.05), near2 = ss(c[5] + 0.8, c[5] + 1.7, t); return [light('khidr', [4.95, 1.02], { h: 1.4, tilt: -0.02 }), light('musa', [4.9, L(-1.10, -0.72, near2) + 0.08 * v], { h: 1.4, walk: near2 * (1 - near2) * 3, tilt: 0.12 * v, dip: -5 * v, say: Math.max(0.9 * Math.exp(-Math.max(0, t - c[6]) * 1.4) * ss(c[6] - 0.1, c[6] + 0.05, t), 0.8 * talkM(t) * ss(c[6], c[6] + 0.5, t)) })]; } },
    // THE THREE SAILORS at work: hauling at the mast, coiling a rope, at the steering oar
    { a: T.sailors, b: T.carry, x: 0.4, set: 'seadeck', id: 'k1', layers: DECK, gulls: 4, grade: DAY, cam: (u) => { const e = io(u); return { x: L(-0.28, 0.24, e), z: L(0.0, 0.7, e), y: L(0.05, -0.05, e) }; }, move: (t) => ({}),
      under: (x, api, t) => crew(x, { ...api, setName: 'seadeck' }, t, SEA, [['sailor3', 'oar', -4.75, -0.85, {}], ['sailor1', 'haul', -0.85, 0.75, { rope: [0.35, 0, 10.4] }], ['sailor2', 'coil', 1.55, -0.95, { flip: true }]], {}, SEA) },
    { a: T.carry, b: T.flare, x: 0.4, set: 'opensea', id: 'o1', layers: HOLED, gulls: 4, grade: DAY, move: (t) => seaMove(t), cam: (u) => { const e = io(u); return { x: L(-0.30, 0.10, e), z: L(1.2, 4.2, e), y: L(0.0, -0.45, e), yaw: L(0.2, 0.6, e), pitch: L(-0.8, -1.9, e), zoom: L(1.10, 1.42, e) }; },
      cast: (t) => [deck('opensea', 'o1', t, SEA, 1.35, -0.55, rock(t), 'musa', { h: 2.3, say: 0.7 * talkM(t), tilt: 0.06 }), deck('opensea', 'o1', t, SEA, 3.35, -0.55, rock(t), 'khidr', { h: 2.3, tilt: -0.02 })],
      under: (x, api, t) => { flow(x, api, t, 3.4); crew(x, { ...api, setName: 'opensea' }, t, SEA, WORK(SEA), rock(t), SEA); }, over: (x, api, t) => near(x, api, t, DAY, seaMove(t)) },
    { a: T.flare, b: T.rail1, x: 0.35, set: 'hold3d', id: 'i1', layers: ['back'], grade: DARK, focus: (u) => ({ dist: L(4.0, 3.7, u), k: 2.6 }), cam: (u, t) => { const s = oc(P(t, c[9], c[9] + 0.35)); return { x: L(0.12, -0.05, io(u)), z: 0.45 + 0.40 * s + 0.12 * u, y: -0.08, yaw: L(-2.4, -1.8, io(u)), zoom: 1.03 }; },
      under: (x, api, t) => { motes(x, api, t); trickle(x, api, t, 1); },
      cast: (t) => { const v = turn(t, c[9] + 0.04); return [light('khidr', [4.95, 0.98], { h: 1.4, tilt: -0.02 }), light('musa', [4.7, -0.88 + 0.08 * v], { h: 1.4, tilt: 0.05 + 0.10 * v, dip: -5 * v, say: Math.max(1.0 * Math.exp(-Math.max(0, t - c[9] - 0.1) * 0.9) * ss(c[9] - 0.08, c[9] + 0.08, t), 0.7 * talkM(t) * (1 - ss(ce[9] - 0.2, ce[9] + 0.3, t))) })]; } },
    // ---- 18:72
    { a: T.rail1, b: T.rail2, x: 0.6, set: 'seadeck', id: 'k2', layers: DECK, gulls: 4, grade: DAY, cam: (u) => { const e = io(u); return { x: L(-0.26, 0.14, e), z: L(-0.0, 0.45, e), y: L(0.10, -0.04, e), pitch: -0.3 }; },
      cast: (t) => [light('musa', [4.9, -0.88], { h: 1.5, tilt: 0.04 }), light('khidr', [4.5, 0.55], { h: 1.5, say: sayK(t), tilt: -0.05 - 0.04 * ss(w(q1, 1) - 0.3, w(q1, 1) + 0.3, t) })] },
    { a: T.rail2, b: T.musa, x: 0.45, set: 'seadeck', id: 'k2', layers: DECK, gulls: 3, grade: DAY, focus: (u) => ({ dist: L(4.9, 4.3, io(u)), k: 3.0 }), cam: (u) => { const e = io(u); return { x: L(0.18, -0.16, e), z: L(0.25, 0.80, e), y: -0.06, yaw: L(2.2, 2.6, e), zoom: 1.02 }; },
      cast: (t) => [light('khidr', [4.65, 0.60], { h: 1.5, say: sayK(t), tilt: -0.05 }), light('musa', [3.75, -0.46], { h: 1.5, tilt: 0.05, dip: 5 * ss(w(q1, 5), w(q1, 7), t) })] },
    // ---- 18:73
    { a: T.musa, b: T.crane, set: 'seadeck', id: 'k1', layers: DECK, grade: DAY, focus: { dist: 4.3, k: 3.2 }, cam: (u) => { const e = io(u); return { x: L(0.20, -0.10, e), z: L(0.35, 0.95, e), y: -0.05, yaw: L(-2.2, -1.6, e), zoom: 1.04 }; },
      under: (x, api, t) => crew(x, { ...api, setName: 'seadeck' }, t, SEA, [['sailor3', 'oar', -4.75, -0.85, {}]], {}, SEA),
      cast: (t) => { const lo = ss(w(q2, 2) - 0.2, w(q2, 4) + 0.3, t); return [light('musa', [4.9, -0.85], { h: 1.55, say: sayM(t), dip: 24 * lo, tilt: 0.03 + 0.07 * lo }), light('khidr', [6.9, 1.25], { h: 1.55, tilt: -0.04 })]; } },
    { a: T.crane, b: dur + 1, x: 1.1, set: 'opensea_gold', id: 'o1', layers: HOLED, gulls: 4, grade: GOLD, move: (t) => seaMove(t), cam: (u, t) => goldCam(t),
      cast: (t) => [deck('opensea_gold', 'o1', t, SEA, 1.35, -0.55, rock(t), 'musa', { h: 2.3, say: 0.6 * sayM(t), dip: 10 * (1 - ss(w(q2, 9), q2.end + 0.4, t)) }), deck('opensea_gold', 'o1', t, SEA, 3.35, -0.55, rock(t), 'khidr', { h: 2.3, tilt: -0.03 })],
      under: (x, api, t) => { flow(x, api, t, 3.4, { col: '255,236,208', a: 0.36 }); crew(x, { ...api, setName: 'opensea_gold' }, t, SEA, WORK(SEA), rock(t), SEA); }, over: (x, api, t) => near(x, api, t, GOLD, seaMove(t)) },
  ];
  CUTS = [{ t: T.aboard, kind: 'whip', dir: 1 }];
  F = await film(K, D, { base: D.base3d, sets: { cove_sail: ['b1'], cove_ask: ['b2'], opensea: ['o1', 'o2'], seadeck: ['k1', 'k2'], hold3d: ['i1'], opensea_gold: ['o1'] }, shots });
}

export default {
  style: 'story', setup, draw: (c, t) => drawWithCuts(c, K, F, t, CUTS), empty: (t) => F.empty(t),
  hookRegion: { top: 250, bottom: 690 }, hookBias: 0.12,
  endRegion: { top: 220, bottom: 1180 }, endBias: 0.2,
  scrim: 0.27, vignette: 0.30, grain: 0.02,
};
