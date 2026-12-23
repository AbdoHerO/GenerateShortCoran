// Musa and al-Khidr, Part 3 «خرق السفينة» (18:71-73) as a 3D film: the beach with the ship passing (pipeline/plates3d/cove_sail.py)
// and stopping (cove_ask.py), the ship on the open sea and its deck (opensea.py, seadeck.py; opensea_gold.py, end of the day), inside its hull
// (hold3d.py), played by set3d.js. The ship is ship3d.py, the one of Parts 4 and 6.
// LOOK: bright morning: sea #2f74b0, sky #6a8fc8, sail #e9dcc0, wood #96623a, teal band #3f7f86, warm sun from behind on the left;
//   inside the hull brown dark #2a1a10 with daylight #ffe9c8 from the hatch and #bcd8ff through the hole; the end: gold #e0a366.
// PICTURE RULES as in mk_p3.js: Musa (peace be upon him) is only the blue labelled light, al-Khidr only the green one with his
// name alone. The ship's people: three faceless adult men (people3d.js), calm at their work, never hurt, nothing paid; no other
// person. The plank is loosened by al-Khidr's light touching it (no tool, no hand); no water comes in through the hole (nothing
// of the sources says so), the ship does not sink. Nothing for Allah: no rays, no sun disk; nothing of the unseen.
// Every time comes from render_data: the narrator's words (marks), the recited words, the cards.
//
// SHOTS   cover the two on the wet sand, the ship under sail far out
//   shore   «يمشيان على الساحل ، فمرت بهما سفينة»  cut in; the ship glides in from behind them
//   ask     «فطلبا من أهلها»                    cut: the ship stopped in the shallows; the two lean towards it [three sailors: welcome]
//   aboard  «فلما ركبا»                         whip pan: open sea, full sail, the two on deck [three sailors at work]
//   touch   «قلع الخضر لوحا»                     cut: inside the hull: al-Khidr's light goes to the plank, it works loose
//   plank   «من السفينة فخرقها»                  match cut outside: the plank comes out, falls and floats away; the small hole
//   object  «فقال له موسى: أخرقت السفينة»         cut: on deck, and there the whole exchange of words stays, in one hour: Musa turns to al-Khidr
//   hole    «لتغرق أهلها»                        what he fears: the open hole from inside, the sea close below its edge, its light on the planks; no drop comes in
//   carry   «وقد حملونا بغير أجر»                 the ship from outside, both on deck [sailors at work]
//   flare   «لقد فعلت أمرا منكرا»                 on deck, close: Musa; al-Khidr calm behind him
//   rail1   18:72 «قال ألم أقل»                  at the rail: al-Khidr speaks
//   rail2   «إنك لن تستطيع معي صبرا»              closer on al-Khidr
//   musa    18:73 «قال لا تؤاخذني بما نسيت»        Musa close, he sinks a little (the apology); the stern behind [steersman, far]
//   two     «ولا ترهقني من أمري عسرا»             both at the rail; al-Khidr leans to him
//   sail    after the last word: the day has turned golden, the ship sails on, far; end card
import { film, light, onWords } from '../story3d.js';
import { drawWithCuts, prints, walkway } from '../shore_fx.js';
import { people } from '../people3d.js';

// THE THREE SAILORS (approved by the owner): true as soon as their sprites are rendered. false = their places stay empty, the scene holds without them.
const CREW = true;
let F, K, CUTS;

async function setup(K_, D) {
  K = K_;
  const L = K.lerp, io = K.ease.inOutSine, oc = K.ease.outCubic, P = K.prog, ss = K.sstep, env = K.env, n = D.narration[0], [q1, q2] = D.quran, tl = D.story.timeline;
  const mk = (i) => n.marks[i][1], c = [0, 4, 7, 13, 15, 21, 24, 26, 28, 32].map(mk), ce2 = mk(13) - 0.3, ce9 = mk(36);      // the clauses: walked, passed, asked, boarded, pulled out, said, holed, drown, carried, done
  const w = (q, i) => q.words[i].s, out = K.card('outro').start, dur = D.duration, touch = mk(15) + 0.45, pop = mk(20) - 0.02;
  const T = { shore: K.card('hook').end + 0.15, ask: c[2] - 0.12, aboard: c[3] - 0.1, touch: c[4] - 0.12, plank: pop - 0.22, object: c[5] - 0.12, hole: c[7] - 0.12, carry: c[8] - 0.1, flare: c[9] - 0.12,
    rail1: tl[1].start - 0.2, rail2: w(q1, 4) - 0.05, musa: w(q2, 0) - 0.1, two: w(q2, 5) - 0.05, sail: q2.end + 0.18 };
  const DAY = { sat: 1.16, con: 0.36, expo: 1.10, tint: [1.02, 1, 0.98] }, DARK = { sat: 1.10, con: 0.34, expo: 0.98, tint: [1.02, 1, 0.98] }, GOLD = { sat: 1.18, con: 0.40, expo: 1.06, tint: [1.03, 1, 0.97] };
  const turn = (t, a) => -0.35 * ss(a - 0.16, a - 0.02, t) * (1 - ss(a - 0.02, a + 0.12, t)) + ss(a - 0.02, a + 0.14, t) * (1 + 0.55 * Math.exp(-Math.max(0, t - a - 0.14) * 5) * Math.cos(Math.max(0, t - a - 0.14) * 9));
  const talkM = (t) => (t < c[5] ? 0 : 0.35 + 0.45 * K.vn1(t * 3.3, 5));                      // Musa's words in the narration
  const sayK = (t) => 0.8 * onWords(q1.words, t, 1), sayM = (t) => 0.8 * onWords(q2.words, t, 1);

  // ---- the ship moves: it rocks, or it sails past. Everybody on deck goes with it.
  const rock = (t, k = 1) => ({ roll: 0.013 * k * Math.sin(t * 0.83 + 1.3), z: 0.06 * k * Math.sin(t * 1.12) });
  const moved = (o, pivot) => { const m = { ...o, pivot }; return { ship: m, near: m, plank: m }; };
  const ride = (set, id, o, at, piv) => { const r = F.sets[set].meta(id).r; return (o.z || 0) + (o.roll || 0) * ((at[0] - piv[0]) * r[0] + (at[1] - piv[1]) * r[1]); };
  const on = (S, lx, ly) => { const a = S[2] * Math.PI / 180; return [S[0] + lx * Math.cos(a) - ly * Math.sin(a), S[1] + lx * Math.sin(a) + ly * Math.cos(a)]; };   // deck place -> world
  const deckZ = (lx) => 1.18 + 0.30 * Math.abs(lx / 6.7) ** 2.2;
  const near = (x, api, t, grade, move, layers = ['near']) => x.drawImage(api.set.render(api.id, api.cam, t, layers, { ...grade, move }), 0, 0);   // the rail in front of the people on deck; the plank with it as long as it is in its place
  const M = CREW ? await people(K, ['sailor1:beckon,haul', 'sailor2:chest,coil', 'sailor3:stand,oar'], { grade: DAY, sun: [0.30, 0.74, -0.52] }) : null;
  // the crew, one behind the other: [man, action, deck x, deck y, options]; the steersman stands just before the end of the tiller, never behind it
  const crew = (x, api, t, S, list, o, piv) => { if (!CREW) return; const men = list.map(([who, act, lx, ly, q]) => { const at = on(S, lx, ly); return M.man(who, act, { at: [...at, deckZ(lx) + (q?.up || 0)] }, { lift: ride(api.setName, api.id, o, at, piv), ...(q || {}) }); }); for (const f of men) f.ground(x, api, f); for (const f of men) f.draw(x, api, f); };
  const WORK = (S) => [['sailor2', 'coil', -2.30, -0.42, { flip: false }], ['sailor1', 'haul', -0.75, -0.10, { rope: [...on(S, 0.35, 0), 10.4] }], ['sailor3', 'stand', -3.55, -0.75, {}]];

  // On deck the camera looks aft: the three men stand on the line behind the mast (WORK), so nobody is drawn there:
  // the two are alone in the picture while they speak and while the verses are recited.

  // ---- water: foam flecks that run aft past the ship; the wash of a ship that moves over a still plate
  const flow = (x, api, t, v, { n: N = 70, x0 = -20, x1 = 20, y0 = -15, y1 = -2.3, a = 0.34, size = 1, col = '236,246,250' } = {}) => { x.save(); x.filter = 'blur(1.6px)'; for (let i = 0; i < N; i++) {
    const u = ((K.rnd(i, 1) - t * v / (x1 - x0)) % 1 + 1) % 1, wx = L(x0, x1, u), k = K.rnd(i, 2) ** 1.6, wy = L(y1, y0, k), p = api.project([wx, wy, 0]); if (p.z < 1.2) continue; const r = Math.min(30, p.k * size * (0.10 + 0.22 * K.rnd(i, 3))), q = api.project([wx, wy - 0.3, 0]), fl = Math.min(0.5, Math.abs(q.y - p.y) / (0.3 * p.k) + 0.05), al = a * Math.sin(Math.PI * u) ** 0.4 * (0.35 + 0.65 * K.rnd(i, 4)) * (0.7 + 0.3 * Math.sin(t * 3 + i));
    for (let j = 0; j < 5; j++) { const e = K.rnd(i * 7 + j, 5) - 0.5, f = K.rnd(i * 7 + j, 6) - 0.5, rr = r * (0.18 + 0.40 * K.rnd(i * 7 + j, 7)); x.fillStyle = `rgba(${col},${(al * (0.5 + 0.5 * K.rnd(i * 7 + j, 8))).toFixed(3)})`; x.beginPath(); x.ellipse(p.x + 2.6 * r * e, p.y + 1.1 * r * fl * f, rr * 1.7, rr * fl * 0.34, 0, 0, 7); x.fill(); } } x.restore(); };
  const HB = (lx) => 2.0 * Math.max(0, 1 - Math.abs(lx / 5.8) ** 2.4) ** 0.8;
  const mirror = (x, api, t, cx, cy) => { x.save(); x.filter = 'blur(5px)'; const n1 = 46; for (let i = 0; i < n1; i++) { const la = L(-6.0, 6.0, i / n1), lb = L(-6.0, 6.0, (i + 1.25) / n1), len = 1.6 + 2.3 * Math.max(0, 1 - Math.abs(la / 6.4) ** 3) + 0.35 * Math.sin(t * 2.1 + i * 0.9) + 0.25 * Math.sin(t * 3.3 + i * 2.3), s1 = 0.10 * Math.sin(t * 1.7 + i), A = api.project([cx + la, cy - HB(la), 0]), B = api.project([cx + lb, cy - HB(lb), 0]), C = api.project([cx + lb + s1, cy - HB(lb) - len, 0]), E = api.project([cx + la + s1, cy - HB(la) - len, 0]); if (A.z < 2) continue;
    const g = x.createLinearGradient(0, A.y, 0, E.y); g.addColorStop(0, 'rgba(74,48,34,0.50)'); g.addColorStop(0.5, 'rgba(92,62,46,0.26)'); g.addColorStop(1, 'rgba(92,62,46,0)'); x.fillStyle = g; x.beginPath(); x.moveTo(A.x, A.y); x.lineTo(B.x, B.y); x.lineTo(C.x, C.y); x.lineTo(E.x, E.y); x.fill(); } x.restore(); };
  // the open sea: the dark strip under the hull becomes wet wood in shade, and broken foam lies along it
  const keel = (x, api, t, col = '246,251,252', k = 1) => { const z = rock(t).z, N = 60, pt = (i, d, h) => { const lx = L(-5.9, 6.3, i / N); return api.project([lx, -HB(lx) - d, h]); }; x.save(); x.filter = 'blur(5px)'; x.beginPath(); for (let i = 0; i <= N; i++) { const q = pt(i, 0.02, 0.12 + z); i ? x.lineTo(q.x, q.y) : x.moveTo(q.x, q.y); } for (let i = N; i >= 0; i--) { const q = pt(i, 0.35 + 0.10 * Math.sin(t * 1.9 + i * 0.7), 0); x.lineTo(q.x, q.y); } x.closePath(); x.fillStyle = 'rgba(44,38,44,0.62)'; x.fill(); x.filter = 'blur(1.6px)';
    for (let i = 0; i < 150; i++) { const u = ((K.rnd(i, 51) - t * 0.10) % 1 + 1) % 1, lx = L(-5.9, 6.3, u), p = api.project([lx, -HB(lx) - 0.10 - 0.30 * K.rnd(i, 52) * (1 + 0.6 * Math.sin(t * 2.2 + i)), 0]), r = p.k * (0.07 + 0.12 * K.rnd(i, 53)); x.fillStyle = `rgba(${col},${(k * (0.22 + 0.18 * Math.sin(t * 2.7 + i * 1.7)) * K.clamp(K.vn1(lx * 1.7 + t * 0.6, 57) * 1.9 - 0.25) * Math.sin(Math.PI * u) ** 0.3).toFixed(3)})`; x.beginPath(); x.ellipse(p.x, p.y, r * 1.9, r * 0.32, 0, 0, 7); x.fill(); } x.restore(); };
  const wash = (x, api, t, cx, cy, sp) => { x.save(); x.filter = 'blur(1.2px)'; for (let i = 0; i < 90; i++) { const u = K.rnd(i, 41), lx = L(-5.7, 5.8, u), p = api.project([cx + lx, cy - HB(lx) - 0.06 - 0.14 * K.rnd(i, 42) * (1 + Math.sin(t * 2.4 + i)), 0]), r = p.k * (0.10 + 0.13 * K.rnd(i, 43)); x.fillStyle = `rgba(246,251,252,${0.55 + 0.3 * Math.sin(t * 3 + i)})`; x.beginPath(); x.ellipse(p.x, p.y, r * 1.8, r * 0.34, 0, 0, 7); x.fill(); }
    for (let i = 0; i < 80 * sp; i++) { const life = 3.2, k = Math.floor(t / life + K.rnd(i, 44)), age = (t / life + K.rnd(i, 44)) % 1, p = api.project([cx - 5.7 - age * 11 * sp - 1.5 * K.rnd(i, 45), cy + (K.rnd(i + 97 * k, 46) - 0.5) * (1.4 + 5 * age), 0]), r = p.k * (0.10 + 0.35 * age); x.fillStyle = `rgba(246,251,252,${0.6 * (1 - age) ** 1.3})`; x.beginPath(); x.ellipse(p.x, p.y, r * 1.8, r * 0.30, 0, 0, 7); x.fill(); } x.restore(); };

  // ---- beach: the ship far out, then passing from behind them (its middle, world)
  const SAIL = [2.0, 18.0, 0], ASK = [2.4, 11.0, -8], SEA = [0, 0, 0], farOut = (t) => [25 + 0.7 * t, 96], pass = (t) => [L(-22.0, -5.0, P(t, c[1] - 1.3, T.ask + 0.6)), 18.5];
  const at1 = (p, t, k) => { const o = { ...rock(t, k), x: p[0] - SAIL[0], y: p[1] - SAIL[1] }; return moved(o, [SAIL[0], SAIL[1], 0]); };
  const tracks = (api, x, t, k0, m0, ak, am, id) => { const st = api.set; for (const [r0, ah, sd] of [[k0, ak, 5], [m0, am, 9]]) { const p = st.spot(id, ah, -8), q = st.spot(id, ah, r0), wy = walkway([[p[0], p[1]], [q[0], q[1]]]); prints(x, K, api, wy, 0, wy.len - 0.1, { seed: sd, sun: [0, 0], a: 0.9, len: 0.25, wid: 0.17 }); } };
  const kB = (t) => -0.45 + 0.36 * t, mB = (t) => -2.05 + 0.36 * t, kS = (t) => 0.05 + 0.40 * (t - T.shore), mS = (t) => -1.55 + 0.40 * (t - T.shore);

  // ---- inside the hull: the plank low on the starboard side (hold3d.py, world metres)
  const HOLE = [[2.242, -2.842, 0.227], [3.882, -2.666, 0.287], [3.998, -2.912, 0.783], [2.309, -3.105, 0.709]], FLOOR = -0.62 * 1.75;
  const plankIn = (t) => { const j = [0, 0.3, 0.6].reduce((a, d) => a + Math.sin((t - touch - 0.1 - d) * 40) * env(t, touch + 0.1 + d, touch + 0.26 + d, 0.02, 0.1), 0), o = ss(pop - 0.4, pop, t); return { x: 0, y: -0.20 * o + 0.012 * j, z: 0.012 * j, roll: 0.02 * o + 0.006 * j, pivot: [3.1, -2.88, 0.50] }; };
  // the narrow gap round the plank stays dark until it opens: no bright frame before al-Khidr's light has touched it
  const gap = (x, api, t) => { const a = 1 - ss(pop - 0.40, pop - 0.12, t); if (a <= 0.01) return; const q = [[0, -0.02, -0.06], [1, 0.02, -0.06], [1, 0.02, 1.06], [0, -0.02, 1.06]].map(([u, d, v]) => inHole(api, u + d * 1.6, v)); x.save(); x.globalAlpha = a; x.fillStyle = '#140b05'; x.beginPath(); q.forEach((p, i) => (i ? x.lineTo(p.x, p.y) : x.moveTo(p.x, p.y))); x.closePath(); x.fill(); x.globalAlpha = 1; x.drawImage(api.set.render(api.id, api.cam, t, ['back'], { ...DARK }), 0, 0); x.restore(); };   // the hull again on top: its own edge cuts it
  const lip = (x, api, t) => { const a = 1 - ss(pop - 0.40, pop - 0.12, t); if (a <= 0.01) return; const A = inHole(api, 0.13, 1.0), B = inHole(api, 0.90, 1.0); x.save(); x.globalAlpha = 0.9 * a; x.filter = 'blur(1px)'; x.strokeStyle = '#2b170a'; x.lineWidth = 7; x.beginPath(); x.moveTo(A.x, A.y); x.lineTo(B.x, B.y); x.stroke(); x.restore(); };   // its lit upper edge
  const glowPlank = (x, api, a) => { if (a <= 0.01) return; const q = HOLE.map((p) => api.project(p)); x.save(); x.globalCompositeOperation = 'screen'; x.filter = 'blur(20px)'; x.strokeStyle = `rgba(160,246,190,${0.34 * a})`; x.lineWidth = 16; x.beginPath(); q.forEach((p, i) => (i ? x.lineTo(p.x, p.y) : x.moveTo(p.x, p.y))); x.closePath(); x.stroke(); x.fillStyle = `rgba(150,240,185,${0.16 * a})`; x.fill(); x.restore(); };
  // the open hole from inside: the ship rolls, and the sea stands close below the edge outside. It never comes in: no drop, no wet wood.
  const inHole = (api, u, v) => { const [p0, p1, p2, p3] = HOLE; return api.project([0, 1, 2].map((i) => L(L(p0[i], p1[i], u), L(p3[i], p2[i], u), v))); };
  const seaOutside = (x, api, t, grade) => { const O = F.sets.opensea, cam = O.camera('o1', { x: 0, z: 0 }), hy = O.project(cam, [cam.p[0] + 4000 * cam.f[0], cam.p[1] + 4000 * cam.f[1], cam.p[2]]).y, src = O.render('o1', cam, t, ['back'], { ...DAY, expo: 0.98, move: seaMove(t) });
    const N = 48, U = (i) => -0.15 + 1.3 * i / N, roll = 0.36 + 0.11 * Math.sin(t * 1.25 + 0.6), hz = (u) => roll + 0.05 * (u - 0.5) * Math.sin(t * 0.9), below = (f) => { x.beginPath(); for (let i = 0; i <= N; i++) { const q = inHole(api, U(i), f(U(i))); i ? x.lineTo(q.x, q.y) : x.moveTo(q.x, q.y); } for (const u of [1.15, -0.15]) { const q = inHole(api, u, -0.35); x.lineTo(q.x, q.y); } x.closePath(); };
    const l = inHole(api, 0, hz(0)), r = inHole(api, 1, hz(1)), w = Math.abs(r.x - l.x), x0 = Math.min(l.x, r.x), y0 = Math.min(l.y, r.y) - 6;
    x.save(); below(hz); x.clip(); x.drawImage(src, 60, hy + 58, 560, 420, x0 - 0.12 * w, y0, 1.24 * w, 0.93 * w); x.restore();                                    // the far sea
    for (const [d, amp, k, sp, sy, dark] of [[0.55, 0.030, 6, 1.5, 420, 0.10], [0.90, 0.055, 3.6, 2.0, 640, 0.26]]) { const f = (u) => roll * (1 - d) + 0.04 + amp * (Math.sin(u * k - t * sp * 2) + 0.4 * Math.sin(u * k * 2.7 + t * sp * 1.4)), top = inHole(api, 0.5, f(0.5)).y;   // the swell beside the hull
      x.save(); below(f); x.clip(); x.drawImage(src, 40, hy + sy, 700, 330, x0 - 0.12 * w, top - 30, 1.24 * w, 0.58 * w); const g = x.createLinearGradient(0, top - 14, 0, top + 46); g.addColorStop(0, 'rgba(196,222,236,0.26)'); g.addColorStop(0.35, `rgba(10,44,74,${dark})`); g.addColorStop(1, `rgba(8,34,60,${dark + 0.22})`); x.fillStyle = g; x.fillRect(x0 - 0.2 * w, top - 40, 1.4 * w, 200); x.restore(); }
    x.fillStyle = '#120a05'; x.beginPath(); [[-1.2, -4], [2.2, -4], [2.2, -0.04], [-1.2, -0.04]].forEach(([u, v], i) => { const q = inHole(api, u, v); i ? x.lineTo(q.x, q.y) : x.moveTo(q.x, q.y); }); x.closePath(); x.fill();   // no daylight through the seams under the sea
    x.drawImage(api.set.render(api.id, api.cam, t, ['back'], { ...grade }), 0, 0); };                                                                              // the hull again, over the sea: its own edge cuts it
  // the sea's light comes up through the hole and plays on the planks above and beside it: a net of light, as under a bridge
  const NW = 120, NH = 150, net = document.createElement('canvas'), nx = ((net.width = NW), (net.height = NH), net.getContext('2d')), img = nx.createImageData(NW, NH);
  const ripples = (x, api, t) => { const U0 = -0.75, U1 = 1.75, V0 = 1.04, V1 = 4.6, T1 = t * 0.62 + 23;
    for (let j = 0; j < NH; j++) for (let i = 0; i < NW; i++) { const u = L(U0, U1, i / NW), v = L(V1, V0, j / NH), fall = Math.exp(-(((u - 0.5) / 0.72) ** 2)) * Math.exp(-(((v - 1) / 1.75) ** 2)) * K.clamp((v - V0) * 5), k = (j * NW + i) * 4; let val = 0;
      if (fall > 0.015) { const px = u * 5.2 - 250, py = v * 2.5 - 250; let ix = px, iy = py, c = 1; for (let n1 = 0; n1 < 4; n1++) { const q = T1 * (1 - 3.5 / (n1 + 1)), jx = px + Math.cos(q - ix) + Math.sin(q + iy), jy = py + Math.sin(q - iy) + Math.cos(q + ix); ix = jx; iy = jy; c += 1 / Math.hypot(px / (Math.sin(ix + q) / 0.005), py / (Math.cos(iy + q) / 0.005)); } val = Math.min(1, Math.abs(1.17 - (c / 4) ** 1.4) ** 8); }
      img.data[k] = 255; img.data[k + 1] = 226; img.data[k + 2] = 178; img.data[k + 3] = 255 * Math.min(1, 0.55 * fall * val); }
    nx.putImageData(img, 0, 0); x.save(); x.globalCompositeOperation = 'screen'; x.filter = 'blur(1.5px)'; for (let j = 0; j < NH; j++) { const v = L(V1, V0, j / NH), v2 = L(V1, V0, (j + 1.25) / NH), A = inHole(api, U0, v), B = inHole(api, U1, v), C = inHole(api, U0, v2); x.save(); x.transform((B.x - A.x) / NW, (B.y - A.y) / NW, C.x - A.x, C.y - A.y, A.x, A.y); x.drawImage(net, 0, j, NW, 1, 0, 0, NW, 1); x.restore(); } x.restore(); };
  // daylight through the hole lies on the floor and floats as dust
  const motes = (x, api, t) => { for (let i = 0; i < 34; i++) { const q = api.project([1.0 + 4.6 * K.rnd(i, 61) + 0.15 * Math.sin(t * 0.5 + i), -3 + 3.4 * K.rnd(i, 62), FLOOR + 0.2 + 2.2 * ((K.rnd(i, 63) + t * 0.018) % 1)]); if (q.z < 1.2) continue; x.fillStyle = `rgba(255,236,206,${0.10 + 0.22 * Math.sin(t * 0.9 + i * 2.1) ** 2})`; x.beginPath(); x.arc(q.x, q.y, 1.4 + 2.2 * K.rnd(i, 64), 0, 7); x.fill(); } };

  // ---- outside at the waterline: the plank comes out, falls on the water and floats away aft
  const fall = (t) => { const s = t - pop, o = ss(-0.22, 0.05, s), f = Math.max(0, s - 0.05), z = f < 0.26 ? -4.6 * f * f : -0.30 + 0.07 * Math.sin((f - 0.26) * 7) * Math.exp(-(f - 0.26) * 1.6), g = Math.max(0, f - 0.2);
    return { x: -0.55 * g - 0.10 * g * g, y: -0.34 * o - 0.55 * (1 - Math.exp(-g * 2.2)), z, roll: 0.05 * o + (f > 0 ? -0.22 * Math.min(1, f * 4) * Math.exp(-g * 0.7) * Math.cos(g * 5) : 0), pivot: [1.77, -1.69, 0.26] }; };
  const holeGlow = (x, api, a, move) => { const q = [[1.285, -1.666, 0.103], [2.226, -1.566, 0.138], [2.293, -1.709, 0.427], [1.323, -1.819, 0.384]].map((p) => api.project([p[0], p[1], p[2] + (move?.z || 0)])); if (a <= 0.01) return; x.save(); x.beginPath(); q.forEach((p, i) => (i ? x.lineTo(p.x, p.y) : x.moveTo(p.x, p.y))); x.closePath(); x.clip(); x.globalCompositeOperation = 'screen';
    for (const [u, col] of [[0.68, '125,240,160'], [0.28, '111,192,255']]) { const cx = L(q[0].x, q[1].x, u), cy = (q[0].y + q[3].y) / 2, r = Math.abs(q[1].x - q[0].x) * 0.34, g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, `rgba(${col},${0.55 * a})`); g.addColorStop(1, `rgba(${col},0)`); x.fillStyle = g; x.fillRect(cx - r, cy - r, 2 * r, 2 * r); } x.restore(); };
  // the hole from far: not a black tile, the brown inside of the hull and a little of their two lights
  const inside = (x, api, t) => { const z = rock(t).z, q = [[1.285, -1.666, 0.103], [2.226, -1.566, 0.138], [2.293, -1.709, 0.427], [1.323, -1.819, 0.384]].map((p) => api.project([p[0], p[1], p[2] + z])), g = x.createLinearGradient(0, q[3].y, 0, q[0].y); g.addColorStop(0, 'rgba(14,8,4,0.2)'); g.addColorStop(1, 'rgba(112,72,44,0.85)'); x.save(); x.fillStyle = g; x.beginPath(); q.forEach((p, i) => (i ? x.lineTo(p.x, p.y) : x.moveTo(p.x, p.y))); x.closePath(); x.fill(); x.restore(); };
  // the plank that floats: its dark back and the seam become wood, soft foam at its foot
  const BP = document.createElement('canvas'), bp = ((BP.width = 1080), (BP.height = 1920), BP.getContext('2d'));
  const board = (x, api, t, m) => { const src = api.set.render(api.id, api.cam, t, ['plank'], { ...DAY, move: { plank: m } }); bp.globalCompositeOperation = 'source-over'; bp.clearRect(0, 0, 1080, 1920); bp.drawImage(src, 0, 0); const k = ss(pop + 0.02, pop + 0.25, t); if (k > 0) { bp.globalCompositeOperation = 'lighten'; bp.fillStyle = `rgb(${88 * k | 0},${54 * k | 0},${31 * k | 0})`; bp.fillRect(0, 0, 1080, 1920); bp.globalCompositeOperation = 'destination-in'; bp.drawImage(src, 0, 0); } x.drawImage(BP, 0, 0);
    const a = ss(pop + 0.30, pop + 0.60, t); if (a <= 0) return; x.save(); x.filter = 'blur(2.4px)'; for (let i = 0; i < 46; i++) { const u = K.rnd(i, 31), p = api.project([1.28 + 0.98 * u + m.x, -1.74 + 0.1 * u + m.y - 0.05 * K.rnd(i, 32), 0.0]), r = p.k * (0.02 + 0.03 * K.rnd(i, 33)); x.fillStyle = `rgba(232,244,250,${(a * (0.13 + 0.12 * Math.sin(t * 3 + i * 1.9))).toFixed(3)})`; x.beginPath(); x.ellipse(p.x, p.y, r * 2, r * 0.45, -0.06, 0, 7); x.fill(); } x.restore(); };
  const drops = (x, api, t) => { const s = t - pop - 0.31; if (s < 0 || s > 2.2) return; x.save(); x.lineCap = 'round';
    // rings on moving water: broken, each with a dark hollow behind its bright crest
    x.filter = 'blur(2px)'; for (let k = 0; k < 3; k++) { const u = (s - 0.16 * k) / 1.7; if (u <= 0 || u >= 1) continue; const N = 56, pt = (i, d) => { const h = i / N * Math.PI * 2; return api.project([1.60 - 0.3 * s + Math.cos(h) * (0.42 + 0.95 * u + d) * (1 + 0.05 * Math.sin(h * 5 + k)), -2.36 + Math.sin(h) * (0.16 + 0.85 * u + d), 0]); };
      for (const [d, col, w0] of [[-0.045, '18,62,104', 5], [0, '226,242,250', 3.4]]) for (let i = 0; i < N; i++) { const br = K.vn1(i * 0.45 + t * 1.6, 81 + k), A = pt(i, d), B = pt(i + 1.15, d); x.strokeStyle = `rgba(${col},${(0.62 * (1 - u) ** 1.4 * Math.min(1, u * 9) * K.clamp(br * 1.7 - 0.35)).toFixed(3)})`; x.lineWidth = w0 * (0.6 + 0.7 * br); x.beginPath(); x.moveTo(A.x, A.y); x.lineTo(B.x, B.y); x.stroke(); } }
    // small drops, thrown up along the plank: short streaks, not balls
    x.filter = 'none'; for (let i = 0; i < 64; i++) { const h = K.rnd(i, 71) * 6.28, v = 0.25 + 0.6 * K.rnd(i, 72), vz = 0.7 + 1.5 * K.rnd(i, 73) ** 1.5, at = (q) => api.project([1.62 + (K.rnd(i, 75) - 0.5) * 0.9 + Math.cos(h) * v * q, -2.32 + Math.sin(h) * v * q * 0.6, vz * q - 4.9 * q * q]); if (vz * s - 4.9 * s * s < 0) continue;
      const A = at(Math.max(0, s - 0.022)), B = at(s); x.strokeStyle = `rgba(238,248,252,${(0.75 * (1 - s)).toFixed(3)})`; x.lineWidth = Math.max(1.2, B.k * (0.003 + 0.007 * K.rnd(i, 74) ** 2)); x.beginPath(); x.moveTo(A.x, A.y); x.lineTo(B.x, B.y); x.stroke(); } x.restore(); };

  const deck = (set, id, t, S, lx, ly, o, who, q = {}) => { const at = on(S, lx, ly); return light(who, [0, 0], { at, lift: 0.58 + ride(set, id, o, at, [S[0], S[1]]), ...q }); };
  const seaMove = (t, k = 1) => moved(rock(t, k), [0, 0, 0]), WHOLE = ['back', 'ship', 'near', 'plank'], HOLED = ['back', 'ship', 'near'], DECK = ['back', 'ship'];
  // the exchange of words: on deck. Musa stands at the rail on the left, al-Khidr on the right
  const K2 = { m: [4.9, -0.88], k: [4.5, 0.55] };
  const aim = (st, id, c0, p, x, y) => { const o = { yaw: 0, pitch: 0, ...c0 }; for (let i = 0; i < 6; i++) { const cam = st.camera(id, o), q = st.project(cam, p), k = 57.3 * cam.tan[1] / 960; o.yaw += (q.x - x) * k; o.pitch -= (q.y - y) * k; } return o; };
  // the end: the two in the middle of the picture, then the lens sinks to the hull: they stand above the end card, never behind its title
  const goldCam = (t) => { const e = io(P(t, T.sail - 0.6, out + 1.1)), g = io(P(t, out, dur)); return aim(F.sets.opensea_gold, 'o1', { x: L(-0.3, 0.2, e), y: L(0.2, -0.3, e), z: L(1.6, 3.4, e) + 0.8 * g, zoom: L(1.08, 1.30, e) }, [2.35, -0.55, 2.9], L(560, 540, e), L(800, 285, e)); };

  const shots = [
    { a: 0, b: T.shore, set: 'cove_sail', id: 'b1', gulls: 5, grade: DAY, move: (t) => at1(farOut(t), t, 0.5), under: (x, api, t) => { mirror(x, api, t, ...farOut(t)); wash(x, api, t, ...farOut(t), 1); tracks(api, x, t, kB(t), mB(t), 10.3, 9.9, 'b1'); }, cam: (u) => { const e = io(u); return { x: L(-0.2, 0.2, e), z: L(0, 0.22, e), zoom: L(1, 1.055, e), yaw: L(1.4, 0.8, e), y: L(0.1, -0.05, e) }; },
      cast: (t) => [light('khidr', [10.3, kB(t)], { h: 1.85, walk: 1, tilt: 0.04 }), light('musa', [9.9, mB(t)], { h: 1.85, walk: 1, tilt: 0.06 })] },
    // ---- 18:71
    { a: T.shore, b: T.ask, set: 'cove_sail', id: 'b1', gulls: 4, grade: DAY, move: (t) => at1(pass(t), t, 0.8), cam: (u, t) => { const e = io(P(t, c[1] - 1.3, T.ask)); return { x: L(0.12, -0.16, e), z: L(0.25, 0.10, e), zoom: L(1.075, 1.015, e), yaw: L(1.6, -1.9, e), y: L(-0.10, 0.10, e) }; },
      under: (x, api, t) => { const S = [...pass(t), 0]; if (CREW) { crew(x, { ...api, setName: 'cove_sail' }, t, S, WORK(S), rock(t, 0.8), S); near(x, api, t, DAY, at1(pass(t), t, 0.8)); } mirror(x, api, t, ...pass(t)); wash(x, api, t, ...pass(t), 1); tracks(api, x, t, kS(t), mS(t), 10.0, 9.6, 'b1'); },
      cast: (t) => { const see = ss(c[1] - 0.1, c[1] + 0.7, t), slow = 1 - 0.8 * see, k = Math.min(t, c[1] + 0.2) + Math.max(0, t - c[1] - 0.2) * 0.2; return [light('khidr', [10.0, kS(k)], { h: 1.85, walk: slow, tilt: 0.04 - 0.09 * see }), light('musa', [9.6, mS(k)], { h: 1.85, walk: slow, tilt: 0.06 - 0.12 * ss(c[1] + 0.2, c[1] + 0.9, t) })]; } },
    { a: T.ask, b: T.aboard, set: 'cove_ask', id: 'b2', gulls: 4, grade: DAY, move: (t) => moved(rock(t, 0.6), [ASK[0], ASK[1], 0]), cam: (u) => { const e = io(u); return { x: L(-0.14, 0.22, e), z: L(0.22, 1.25, e), y: L(0.02, -0.08, e) }; },
      // THE THREE SAILORS at the rail: one beckons, one lays his hand on his chest, one stands at the oar
      under: (x, api, t) => { const o = rock(t, 0.6); crew(x, { ...api, setName: 'cove_ask' }, t, ASK, [['sailor3', 'stand', -3.2, -0.75, {}], ['sailor1', 'beckon', -0.9, -1.05, { from: c[2] + 1.2, to: ce2 + 0.3 }], ['sailor2', 'chest', 3.1, -0.85, { from: c[2] + 1.6, to: ce2 }]], o, ASK); if (CREW) near(x, api, t, DAY, moved(o, [ASK[0], ASK[1], 0])); wash(x, api, t, ASK[0], ASK[1], 0.05); },
      cast: (t) => { const a = env(t, c[2] + 0.1, c[2] + 2.6, 0.5, 0.7, K.ease.inOutSine), b = env(t, c[2] + 0.5, c[2] + 2.8, 0.5, 0.7, K.ease.inOutSine), go = ss(ce2 - 0.1, T.aboard + 0.4, t); return [light('khidr', [10.2 + 0.9 * go, 0.35 + 0.35 * go], { h: 1.85, say: 0.40 * a, tilt: 0.12 * a, walk: go > 0 && go < 1 ? 0.8 : 0 }), light('musa', [9.6 + 0.8 * go, -1.45 + 0.4 * go], { h: 1.85, say: 0.30 * b, tilt: 0.09 * b, walk: go > 0 && go < 1 ? 0.8 : 0 })]; } },
    { a: T.aboard, b: T.touch, set: 'opensea', id: 'o1', layers: WHOLE, gulls: 5, grade: DAY, move: (t) => seaMove(t), cam: (u) => { const e = io(u); return { x: L(-0.3, 0.3, e), z: L(0.1, 0.8, e), y: L(0.05, 0.15, e) }; },
      cast: (t) => [deck('opensea', 'o1', t, SEA, 1.35, -0.55, rock(t), 'musa', { h: 2.3 }), deck('opensea', 'o1', t, SEA, 3.35, -0.55, rock(t), 'khidr', { h: 2.3, tilt: -0.03 })],
      under: (x, api, t) => { flow(x, api, t, 3.4); crew(x, { ...api, setName: 'opensea' }, t, SEA, WORK(SEA), rock(t), SEA); }, over: (x, api, t) => { near(x, api, t, DAY, seaMove(t), ['near', 'plank']); keel(x, api, t); } },
    { a: T.touch, b: T.plank, set: 'hold3d', id: 'i1', layers: ['back'], grade: DARK, move: (t) => ({ plank: plankIn(t) }), cam: (u) => { const e = io(u); return { x: L(-0.18, 0.12, e), z: L(0.12, 0.76, e), y: L(0.03, -0.08, e), yaw: L(-0.8, 1.2, e) }; },
      under: (x, api, t) => { gap(x, api, t); near(x, api, t, DARK, { plank: plankIn(t) }, ['plank']); lip(x, api, t); motes(x, api, t); glowPlank(x, api, env(t, touch - 0.2, pop + 0.5, 0.4, 0.4)); },
      cast: (t) => { const g = ss(T.touch - 0.1, touch, t), r = ss(touch - 0.3, touch, t); return [light('khidr', [L(4.8, 5.0, g), L(0.84, 0.50, g)], { h: 1.4, walk: g * (1 - g) * 4, tilt: -0.10 * r, lift: 0.06 * r }), light('musa', [4.8, -0.80], { h: 1.4, tilt: 0.04 })]; } },
    { a: T.plank, b: T.object, set: 'opensea', id: 'o2', layers: HOLED, grade: DAY, move: (t) => seaMove(t, 0.25), cam: (u) => { const e = oc(u); return { x: L(0.14, -0.14, e), z: L(0.45, 0.05, e), y: L(-0.05, 0.06, e) }; },
      under: (x, api, t) => { board(x, api, t, fall(t)); flow(x, api, t, 1.6, { n: 44, x0: -2, x1: 6, y0: -3.4, y1: -1.85, a: 0.13, size: 0.26 }); holeGlow(x, api, ss(pop - 0.05, pop + 0.35, t), rock(t, 0.25)); drops(x, api, t); } },
    // the exchange of words begins: on deck, by day, until the last word of 18:73
    { a: T.object, b: T.hole, set: 'seadeck', id: 'k2', layers: DECK, gulls: 3, grade: DAY, cam: (u, t) => { const e = io(u), s = oc(P(t, c[6] - 0.05, c[6] + 0.35)); return { x: L(0.03, -0.06, e), z: L(-0.10, 0.10, e) + 0.35 * s, y: 0.02, yaw: L(0.6, 0.0, e), pitch: -0.3 }; },
      cast: (t) => { const v = turn(t, mk(22)), hit = ss(c[6] - 0.1, c[6] + 0.05, t); return [light('khidr', K2.k, { h: 1.5, tilt: -0.02 }), light('musa', [K2.m[0], K2.m[1] + 0.10 * v], { h: 1.5, tilt: 0.11 * v, dip: -5 * v * hit, say: Math.max(0.8 * Math.exp(-Math.max(0, t - c[6]) * 1.4) * hit, 0.8 * talkM(t) * hit) })]; } },
    { a: T.hole, b: T.carry, set: 'hold3d', id: 'i1', layers: ['back'], grade: DARK, cam: (u) => { const e = io(u); return { x: L(-0.10, 0.12, e), z: L(0.45, 1.15, e), y: L(-0.02, -0.10, e), yaw: L(-0.8, 0.4, e) }; }, under: (x, api, t) => { seaOutside(x, api, t, DARK); ripples(x, api, t); motes(x, api, t); } },
    { a: T.carry, b: T.flare, set: 'opensea', id: 'o1', layers: HOLED, gulls: 4, grade: DAY, move: (t) => seaMove(t), cam: (u) => { const e = io(u); return { x: L(-0.30, 0.10, e), z: L(0.9, 2.8, e), y: L(0.0, -0.30, e), yaw: L(0.2, 0.6, e), pitch: L(-0.8, -1.5, e), zoom: L(1.08, 1.28, e) }; },
      cast: (t) => [deck('opensea', 'o1', t, SEA, 1.35, -0.55, rock(t), 'musa', { h: 2.3, say: 0.7 * talkM(t), tilt: 0.06 }), deck('opensea', 'o1', t, SEA, 3.35, -0.55, rock(t), 'khidr', { h: 2.3, tilt: -0.02 })],
      under: (x, api, t) => { flow(x, api, t, 3.4); crew(x, { ...api, setName: 'opensea' }, t, SEA, WORK(SEA), rock(t), SEA); }, over: (x, api, t) => { near(x, api, t, DAY, seaMove(t)); inside(x, api, t); keel(x, api, t); } },
    { a: T.flare, b: T.rail1, set: 'seadeck', id: 'k1', layers: DECK, grade: DAY, focus: { dist: 4.3, k: 2.8 }, cam: (u, t) => { const s = oc(P(t, c[9], c[9] + 0.35)); return { x: L(-0.12, 0.14, io(u)), z: 0.30 + 0.40 * s + 0.12 * u, y: -0.05, yaw: L(-2.6, -2.0, io(u)), pitch: 0.8, zoom: 1.10 }; },
      cast: (t) => { const v = turn(t, c[9] + 0.04); return [light('khidr', [6.8, 0.98], { h: 1.55, tilt: -0.02 }), light('musa', [5.0, -0.92 + 0.08 * v], { h: 1.55, tilt: 0.05 + 0.10 * v, dip: -5 * v, say: Math.max(1.0 * Math.exp(-Math.max(0, t - c[9] - 0.1) * 0.9) * ss(c[9] - 0.08, c[9] + 0.08, t), 0.7 * talkM(t)) * (1 - ss(ce9 - 0.1, ce9 + 0.4, t)) })]; } },
    // ---- 18:72
    { a: T.rail1, b: T.rail2, set: 'seadeck', id: 'k2', layers: DECK, gulls: 4, grade: DAY, cam: (u) => { const e = io(u); return { x: L(-0.10, 0.03, e), z: L(0.10, 0.40, e), y: L(0.04, -0.02, e), pitch: -0.3, yaw: L(0, -0.4, e) }; },
      cast: (t) => [light('musa', K2.m, { h: 1.5, tilt: 0.04 }), light('khidr', K2.k, { h: 1.5, say: sayK(t), tilt: -0.05 - 0.04 * ss(w(q1, 1) - 0.3, w(q1, 1) + 0.3, t) })] },
    { a: T.rail2, b: T.musa, set: 'seadeck', id: 'k2', layers: DECK, gulls: 3, grade: DAY, focus: (u) => ({ dist: L(4.75, 4.3, io(u)), k: 2.8 }), cam: (u) => { const e = io(u); return { x: L(0.30, 0.12, e), z: L(0.35, 0.80, e), y: -0.04, yaw: L(1.6, 2.4, e), zoom: 1.04 }; },
      cast: (t) => [light('khidr', [4.65, 0.90], { h: 1.5, say: sayK(t), tilt: -0.05 }), light('musa', [4.30, -0.28], { h: 1.5, tilt: 0.05, dip: 5 * ss(w(q1, 5), w(q1, 7), t) })] },
    // ---- 18:73
    { a: T.musa, b: T.two, set: 'seadeck', id: 'k1', layers: DECK, grade: DAY, focus: { dist: 4.6, k: 3.0 }, cam: (u) => { const e = io(u); return { x: L(0.20, -0.10, e), z: L(0.30, 0.68, e), y: -0.05, yaw: L(-2.2, -1.6, e), pitch: 0.55, zoom: 1.10 }; },
      cast: (t) => { const lo = ss(w(q2, 2) - 0.2, w(q2, 4) + 0.3, t); return [light('khidr', [6.9, 1.00], { h: 1.55, tilt: -0.04 }), light('musa', [5.2, -0.90], { h: 1.55, say: sayM(t), dip: 13 * lo, tilt: 0.03 + 0.07 * lo })]; } },
    { a: T.two, b: T.sail, set: 'seadeck', id: 'k2', layers: DECK, gulls: 3, grade: DAY, cam: (u) => { const e = io(u); return { x: L(0.0, -0.08, e), z: L(0.34, 0.08, e), y: L(-0.02, 0.03, e), pitch: -0.3, yaw: L(0.2, 0, e) }; },
      cast: (t) => { const n1 = ss(w(q2, 7), w(q2, 9), t); return [light('musa', K2.m, { h: 1.5, say: sayM(t), dip: 12 * (1 - 0.5 * n1), tilt: 0.09 }), light('khidr', K2.k, { h: 1.5, tilt: -0.03 - 0.07 * n1 })]; } },
    { a: T.sail, b: dur + 1, set: 'opensea_gold', id: 'o1', layers: HOLED, gulls: 3, grade: GOLD, move: (t) => seaMove(t), cam: (u, t) => goldCam(t),
      cast: (t) => [deck('opensea_gold', 'o1', t, SEA, 1.35, -0.55, rock(t), 'musa', { h: 2.3 }), deck('opensea_gold', 'o1', t, SEA, 3.35, -0.55, rock(t), 'khidr', { h: 2.3, tilt: -0.03 })],
      under: (x, api, t) => { flow(x, api, t, 3.4, { col: '255,236,208', a: 0.30 }); crew(x, { ...api, setName: 'opensea_gold' }, t, SEA, WORK(SEA), rock(t), SEA); }, over: (x, api, t) => { near(x, api, t, GOLD, seaMove(t)); inside(x, api, t); keel(x, api, t, '255,238,214', 0.8); } },
  ];
  CUTS = [{ t: T.aboard, kind: 'whip', dir: 1 }];
  F = await film(K, D, { base: D.base3d, sets: { cove_sail: ['b1'], cove_ask: ['b2'], opensea: ['o1', 'o2'], seadeck: ['k1', 'k2'], hold3d: ['i1'], opensea_gold: ['o1'] }, shots });
}

export default {
  style: 'story', setup, draw: (c, t) => drawWithCuts(c, K, F, t, CUTS), empty: (t) => F.empty(t),
  hookRegion: { top: 250, bottom: 690 }, hookBias: 0.12,
  endRegion: { top: 220, bottom: 1180 }, endBias: 0.2,
  scrim: 0.27, hookScrim: 0.40, hookScrimCol: '20,34,66', hookLabel: '#ffeec2', vignette: 0.30, grain: 0.02,
};
