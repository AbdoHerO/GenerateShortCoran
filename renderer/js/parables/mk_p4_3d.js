// Musa and al-Khidr, Part 4 «الغلام» (18:74-76) as a 3D film: the beach where the ship lies aground (pipeline/plates3d/cove.py,
// clear morning; cove_gray.py, the same place under clouds) and the slope above the sea (slope.py, slope_gold.py, slope_dusk.py),
// played by set3d.js.
// LOOK: morning sand #d8b98a, sea #2f6fa8 over #57b0c0, sky #5f86c0, wood #8a5a34, warm light from behind on the left; clouds
//   gather: sky #7d8794, sea #2d5f8c, flat cool light; then gold #d99a5c from the sea side; dusk #6b5a7c over #a9786a.
// PICTURE RULES as in mk_p4.js: Musa (peace be upon him) is only the blue labelled light, al-Khidr only the green one with his
// name alone. NO other person anywhere, no crew on the ship. The boy and the other boys are NEVER drawn, hinted at or suggested,
// nor the act: from «إذ أبصرا» to the end of that clause the picture is the calm sea and the sky while clouds slowly gather, with
// no figure, no light, no print in the sand, no bird. Nothing for Allah: no rays, no sun disk. The weather is mood only.
// Every time comes from render_data (narration, recited words, timeline, cards); the narrator's clauses and Musa's words are
// fractions of the piece, measured on the voice (mk_p4.js).
//
// SHOTS   cover the ship aground, its plank down on the sand, the two lights on deck
//   deck   «فقبل الخضر عذره»            on deck from the bow: al-Khidr turns to Musa, Musa's light rises again; focus from one to the other
//   ashore «ثم خرجا من السفينة»          down the plank to the sand, al-Khidr first
//   shore  «يمشيان على الساحل»           whip pan: beside them along the beach; the camera lets them go and turns to the sea
//   calm   «إذ أبصرا ... فقتله الخضر»     the sea, the sky, the hills across the water; the light goes grey as the clouds gather
//   object «فأنكر موسى عليه وقال»        hard cut: Musa flares and turns to al-Khidr; snap push-in; the rocks behind them
//   musa   «كيف قتلت نفسا طاهرة»         close on Musa over al-Khidr's shoulder
//   khidr  «ولم تقتل نفسا»              reverse over Musa's shoulder: al-Khidr calm, the ship far behind
//   wide   «لقد فعلت أمرا منكرا عظيما»   the camera draws back and up; wind, sand blowing; a gust of sand closes the view
//   slope  18:75 «قال ألم أقل لك»        the gust clears: the slope above the sea; crane down; the two face each other
//   reply  «إنك لن تستطيع معي صبرا»      over Musa's shoulder on al-Khidr
//   ask    18:76 «قال إن سألتك»         the other way, the path behind: close on Musa; he sinks
//   dip    «فلا تصاحبني قد بلغت»         wide: Musa low; al-Khidr turns to the path
//   walk   «من لدني عذرا»               the light turns golden, same camera: they go on up the path
//   away   the end card                 dusk: the path into the hills, the two small lights on it
import { film, light } from '../story3d.js';
import { drawWithCuts, drift, kick, prints, walkway } from '../shore_fx.js';

const VOICE = 23.545, CLAUSE = [0.25, 1.8, 3.78, 6.42, 9.25, 10.83, 13.05, 16.77, 20.68];
const MWORDS = [13.05, 13.32, 13.84, 14.26, 14.8, 15.06, 15.5, 15.76, 16.77, 17.06, 17.54, 18.37, 18.76, 19.44, 19.92, 20.68, 21.0, 21.58, 22.06, 22.64];
let F, K, CUTS, GUST;

async function setup(K_, D) {
  K = K_;
  const L = K.lerp, io = K.ease.inOutSine, oc = K.ease.outCubic, P = K.prog, ss = K.sstep, n = D.narration[0], [q75, q76] = D.quran, tl = D.story.timeline;
  const nf = (s) => L(n.start, n.end, s / VOICE), c = CLAUSE.map(nf), mw = MWORDS.map(nf), w = (q, i) => q.words[i].s, out = K.card('outro').start, dur = D.duration;
  const T = { deck: K.card('hook').end + 0.15, ashore: c[1] - 0.15, shore: c[2] - 0.1, calm: c[3] - 0.35, gray: c[3] + 0.55, object: c[5] - 0.05, musa: c[6] - 0.1, khidr: c[7] - 0.1, wide: c[8] - 0.15,
    slope: tl[1].start - 0.2, reply: w(q75, 4) - 0.3, ask: q76.start - 0.15, dip: w(q76, 6) - 0.2, walk: w(q76, 11), away: out - 0.5 };
  const pulse = (ons, t, k = 2.8) => { let v = 0; for (const s of ons) if (t >= s - 0.05) v = Math.max(v, Math.exp(-Math.max(0, t - s) * k)); return v; };
  const says = (t) => 0.92 * pulse(mw, t), kw = q75.words.slice(1).map((x) => x.s), mw2 = q76.words.slice(1).map((x) => x.s);
  const sayK = (t) => 0.85 * pulse(kw, t, 2.3), sayM = (t) => 0.75 * pulse(mw2, t, 2.3);
  // a sharp turn towards the other: he gathers, turns past it, settles (amount 1 at rest)
  const turn = (t, a) => -0.35 * ss(a - 0.16, a - 0.02, t) * (1 - ss(a - 0.02, a + 0.12, t)) + ss(a - 0.02, a + 0.14, t) * (1 + 0.55 * Math.exp(-Math.max(0, t - a - 0.14) * 5) * Math.cos(Math.max(0, t - a - 0.14) * 9));

  const GRAY = { sat: 1.02, con: 0.34, expo: 1.06, tint: [1, 1, 1.01] }, GOLD = { sat: 1.18, con: 0.40, expo: 1.06, tint: [1.03, 1, 0.97] }, DAY = { sat: 1.16, con: 0.36, expo: 1.10, tint: [1.02, 1, 0.98] };
  // ---- the ship: aground, it only breathes on the water; its near side stands in front of the lights on deck
  const PIV = [-3.2, 8.6, 0], rock = (t) => { const o = { roll: 0.0035 * Math.sin(t * 1.15 + 0.6), z: 0.018 * Math.sin(t * 1.55), pivot: PIV }; return { ship: o, near: o }; };
  const nearSide = (c2, api, t) => c2.drawImage(api.set.render(api.id, api.cam, t, ['near'], { ...DAY, move: rock(t) }), 0, 0);
  const onDeck = (lx, ly) => [-3.2 + 0.9397 * lx + 0.3420 * ly, 8.6 - 0.3420 * lx + 0.9397 * ly];
  const plank = walkway([[0.264, 5.690], [4.3, -0.5], [6.8, -4.0]]);
  // ---- the slope
  const wayK = walkway([[-0.13, -2.80], [6, -2.7], [15, -5.8], [24, -6.4]]), wayM = walkway([[-2.76, -1.23], [1, -2.0], [6, -2.3], [15, -5.4]]), far = walkway([[6, -2.4], [15, -5.6], [24, -6.4], [33, -3.4], [42, -2.6]]);
  const calmCam = (t) => { const e = io(P(t, T.calm - 0.4, T.object + 0.4)); return { x: L(-0.12, 0.12, e), z: L(0, 0.95, e), y: L(0.10, -0.10, e), pitch: L(0.2, -0.3, e) }; };
  const pathCam = (t) => { const e = io(P(t, T.dip, T.away + 0.8)); return { x: L(0.14, -0.08, e), z: L(0.0, 1.05, e), y: L(-0.05, 0.12, e), pitch: L(-0.4, 0.2, e) }; };

  const shots = [
    { a: 0, b: T.deck, set: 'cove', id: 'c1', gulls: 5, grade: DAY, move: rock, over: nearSide, cam: (u) => { const e = io(u); return { x: L(-0.25, 0.25, e), z: L(0, 1.25, e), y: L(0.12, -0.06, e), yaw: L(-0.4, 0.2, e) }; },
      cast: (t) => [light('musa', [0, 0], { at: onDeck(1.15, -0.45), h: 2.25, lift: 0.18, tilt: 0.03 }), light('khidr', [0, 0], { at: onDeck(3.25, -0.45), h: 2.25, lift: 0.18, tilt: -0.02 - 0.05 * ss(1.0, 2.2, t) })] },
    // ---- 18:74
    { a: T.deck, b: T.ashore, x: 0.55, set: 'cove', id: 'd1', gulls: 3, grade: DAY, cam: (u) => { const e = io(u); return { x: L(0.16, -0.10, e), z: L(0.05, 0.70, e), y: L(0.06, -0.06, e), pitch: -0.6 }; },
      focus: (u, t) => ({ dist: L(5.3, 5.0, io(P(t, T.deck + 0.9, T.deck + 1.5))), k: 2.4 }),
      cast: (t) => { const nod = Math.sin(Math.PI * P(t, c[0] + 0.15, c[0] + 1.15)), up = ss(c[0] + 0.75, c[0] + 1.6, t);
        return [light('khidr', [5.55, 0.95], { h: 1.6, say: 0.55 * nod, tilt: -0.05 - 0.10 * ss(T.deck + 0.2, c[0] + 0.5, t), dip: 9 * nod }), light('musa', [5.45, -0.95], { h: 1.6, dip: 20 * (1 - up), tilt: 0.09 * (1 - up) + 0.02, say: 0.42 * up })]; } },
    { a: T.ashore, b: T.shore, x: 0.35, set: 'cove', id: 'c2', gulls: 4, grade: DAY, move: rock, cam: (u) => { const e = io(u); return { x: L(-0.28, 0.20, e), z: L(0.15, 0.85, e), y: L(0.30, -0.10, e), pitch: L(-1.4, 0, e) }; },
      cast: (t) => { const s = t - T.ashore, dk = 4.3 + 1.75 * s, dm = 0.75 + 1.70 * Math.max(0, s - 0.12); return [light('musa', [0, 0], { at: plank.at(dm).p, walk: 1, tilt: 0.04 }), light('khidr', [0, 0], { at: plank.at(dk).p, walk: 1, tilt: 0.04 })]; } },
    { a: T.shore, b: T.calm, set: 'cove', id: 'c3', gulls: 4, grade: DAY, cam: (u) => { const e = io(K.clamp((u - 0.38) / 0.62)); return { x: L(-0.25, 0.22, u), z: L(0, 0.3, u), yaw: L(3.0, -8.8, e), y: L(-0.10, 0.25, e), pitch: L(-0.4, 0.8, e) }; },
      cast: (t) => { const s = 1.62 * (t - T.shore); return [light('khidr', [8.7, -0.55 + s], { walk: 1, tilt: 0.04 }), light('musa', [8.35, -2.35 + s], { walk: 1, tilt: 0.06 })]; },
      under: (x, api, t) => { const s = 1.62 * (t - T.shore), st = api.set; for (const [r0, ah, sd] of [[-0.55 + s, 8.7, 5], [-2.35 + s, 8.35, 9]]) { const p = st.spot('c3', ah, -7), q = st.spot('c3', ah, r0), wy = walkway([[p[0], p[1]], [q[0], q[1]]]); prints(x, K, api, wy, 0, wy.len - 0.1, { seed: sd, sun: [-0.5, -0.86], a: 1.05 }); } } },
    // nobody and nothing on the beach until the end of the clause: only the sea, the sky, the light going grey
    { a: T.calm, b: T.gray, x: 0.6, set: 'cove', id: 'c4', grade: DAY, cam: (u, t) => calmCam(t) },
    { a: T.gray, b: T.object, x: 2.9, set: 'cove_gray', id: 'c4', grade: GRAY, cam: (u, t) => calmCam(t), drift: 0.0024 },
    { a: T.object, b: T.musa, set: 'cove_gray', id: 'g1', grade: GRAY, drift: 0.0024, cam: (u, t) => { const s = oc(P(t, c[5] + 0.10, c[5] + 0.42)), e = io(u); return { x: L(0.10, -0.10, e), z: 0.95 * s + 0.35 * e, y: -0.10 * s, zoom: 1 + 0.03 * s, pitch: -0.4 }; },
      cast: (t) => { const v = turn(t, c[5] + 0.18); return [light('khidr', [6.75, 0.98], { tilt: -0.02 }), light('musa', [6.55, -0.92 + 0.10 * v], { say: Math.max(0.95 * Math.exp(-Math.max(0, t - c[5] - 0.2) * 1.5) * ss(c[5] + 0.05, c[5] + 0.2, t), 0.30 * ss(c[5] + 0.4, c[5] + 1, t)), tilt: 0.13 * v, dip: -5 * v })]; },
      over: (x, api, t) => drift(x, K, api, t, { at: [27.5, -3.5], wind: [1, 0.25], n: 46, a: 0.20 }) },
    { a: T.musa, b: T.khidr, x: 0.35, set: 'cove_gray', id: 'g1', grade: GRAY, drift: 0.0024, focus: (u) => ({ dist: L(5.9, 5.3, u), k: 3.2 }), cam: (u) => { const e = io(u); return { x: L(0.22, 0.02, e), z: L(0.35, 1.05, e), yaw: L(-2.2, -1.6, e), y: -0.08, zoom: 1.06, pitch: -0.7 }; },
      cast: (t) => [light('musa', [6.2, -0.72], { say: says(t), tilt: 0.09 + 0.02 * says(t) }), light('khidr', [4.35, 0.98], { tilt: -0.02 })] },
    { a: T.khidr, b: T.wide, x: 0.35, set: 'cove_gray', id: 'g2', grade: GRAY, drift: 0.0024, focus: (u) => ({ dist: L(6.3, 5.8, u), k: 3.2 }), cam: (u) => { const e = io(u); return { x: L(-0.20, 0.10, e), z: L(0.15, 0.80, e), y: L(0.02, -0.08, e), zoom: 1.03, pitch: -0.6 }; },
      cast: (t) => [light('khidr', [6.5, 0.55], { say: 0.10, tilt: -0.02 }), light('musa', [4.55, -0.98], { say: says(t), tilt: 0.08 })] },
    { a: T.wide, b: T.slope, x: 0.3, set: 'cove_gray', id: 'g3', grade: GRAY, drift: 0.0024, cam: (u) => { const e = io(u); return { x: L(0.20, -0.20, e), z: L(4.2, 0.2, e), y: L(-1.7, 0.10, e), pitch: L(-1.2, 0, e), zoom: L(1.10, 1.0, e) }; },
      cast: (t) => { const v = turn(t, mw[15] + 0.12); return [light('khidr', [16.4, 1.15], { h: 2.0, tilt: -0.02 }), light('musa', [16.4, -1.15 + 0.18 * v], { h: 2.0, say: Math.max(says(t), 0.8 * Math.exp(-Math.max(0, t - mw[15]) * 0.9)), tilt: 0.12 * v })]; },
      over: (x, api, t, u) => { drift(x, K, api, t, { at: [27, -6], wind: [1, 0.25], span: 26, wide: 24, n: 110, speed: 6, a: 0.34, h: 0.8 }); } },
    // ---- 18:75
    { a: T.slope, b: T.reply, set: 'slope', id: 'h1', grade: GRAY, drift: 0.0024, cam: (u) => { const e = oc(u); return { x: L(-0.30, 0.0, e), y: L(1.05, 0.05, e), z: L(-0.0, 0.35, e), pitch: L(-3.4, -0.3, e) }; },
      cast: (t) => [light('musa', [6.55, -1.05], { tilt: 0.05 }), light('khidr', [6.75, 1.05], { say: sayK(t), tilt: -0.05 - 0.05 * ss(kw[0] - 0.3, kw[0] + 0.3, t) })],
      over: (x, api, t) => drift(x, K, api, t, { at: [-0.5, -2], wind: [1, 0.1], n: 40, a: 0.22, speed: 4 }) },
    { a: T.reply, b: T.ask, x: 0.45, set: 'slope', id: 'h1', grade: GRAY, drift: 0.0024, focus: (u) => ({ dist: L(6.5, 5.7, io(u)), k: 3.2 }), cam: (u) => { const e = io(u); return { x: L(-0.10, 0.18, e), z: L(0.15, 0.95, e), y: L(0.0, -0.12, e), yaw: L(1.8, 2.4, e), pitch: -0.7, zoom: 1.03 }; },
      cast: (t) => [light('khidr', [6.6, 0.80], { say: sayK(t), tilt: -0.05 }), light('musa', [4.55, -0.72], { tilt: 0.05, dip: 6 * ss(kw[5], kw[7] + 0.3, t) })] },
    // ---- 18:76
    { a: T.ask, b: T.dip, x: 0.45, set: 'slope', id: 'h2', grade: GRAY, drift: 0.0024, focus: (u) => ({ dist: L(5.7, 5.1, io(u)), k: 3.4 }), cam: (u) => { const e = io(u); return { x: L(0.18, -0.12, e), z: L(0.15, 0.80, e), y: -0.06, zoom: 1.06, pitch: -0.7 }; },
      cast: (t) => { const lo = ss(mw2[0], mw2[4] + 0.3, t); return [light('musa', [5.85, -0.45], { say: sayM(t), dip: 16 * lo, tilt: 0.05 + 0.05 * lo }), light('khidr', [9.4, 1.35], { tilt: -0.03 })]; } },
    { a: T.dip, b: T.walk, x: 0.4, set: 'slope', id: 'h2', grade: GRAY, drift: 0.0024, cam: (u, t) => pathCam(t), focus: { dist: 7.4, k: 1.6 },
      cast: (t) => { const lo = ss(mw2[5] - 0.2, mw2[6] + 0.5, t), go = ss(mw2[7], mw2[9] + 0.4, t); return [light('musa', [6.8, -0.8], { say: 0.8 * sayM(t), dip: 14 + 10 * lo, tilt: 0.10 }), light('khidr', [L(8.6, 9.2, go), L(0.95, 1.1, go)], { say: 0.10, tilt: L(-0.05, 0.09, go) })]; } },
    { a: T.walk, b: T.away, x: 1.7, set: 'slope_gold', id: 'h2', grade: GOLD, cam: (u, t) => pathCam(t), focus: { dist: 8.0, k: 1.4 },
      cast: (t) => { const g = (a) => { const s = Math.max(0, t - a); return s < 0.5 ? s * s : 0.25 + (s - 0.5); }, k0 = T.walk + 0.25, m0 = k0 + 0.55, up = ss(m0 - 0.35, m0 + 0.25, t);
        return [light('khidr', [0, 0], { at: wayK.at(1.5 * g(k0)).p, walk: ss(k0, k0 + 0.4, t), tilt: 0.09 * (1 - ss(k0, k0 + 0.5, t)) + 0.03 }), light('musa', [0, 0], { at: wayM.at(1.62 * g(m0)).p, walk: ss(m0, m0 + 0.4, t), dip: 24 * (1 - up), tilt: 0.10 * (1 - up) + 0.03, say: 0.6 * sayM(t) })]; },
      under: (x, api, t) => { const s = Math.max(0, t - T.walk - 0.8); if (s > 0) { prints(x, K, api, wayK, 0, 1.5 * Math.max(0, s - 0.1), { seed: 5, sun: [-0.6, 0.6], a: 0.8 }); prints(x, K, api, wayM, 0, 1.62 * Math.max(0, s - 0.6), { seed: 9, sun: [-0.6, 0.6], a: 0.8 }); } } },
    { a: T.away, b: dur + 1, x: 0.9, set: 'slope_dusk', id: 'p1', grade: { sat: 1.10, con: 0.34, expo: 1.04, tint: [1, 1, 1] }, cam: (u, t) => { const e = io(P(t, T.away, dur)); return { x: L(0.12, -0.10, e), y: L(-0.35, 0.55, e), z: L(0.6, 0.1, e), pitch: L(-0.6, 0, e) }; },
      cast: (t) => { const d = 4.6 + 0.95 * (t - T.away), q = far.at(d + 1.35), m = far.at(d), sd = (p, s) => [p.p[0] + Math.sin(p.a) * s, p.p[1] - Math.cos(p.a) * s]; return [light('khidr', [0, 0], { at: sd(q, 0.35), walk: 1, h: 1.8 }), light('musa', [0, 0], { at: sd(m, -0.45), walk: 1, h: 1.8 })]; } },
  ];
  CUTS = [{ t: T.shore, kind: 'whip', dir: 1 }]; GUST = T.slope;
  F = await film(K, D, { base: D.base3d, sets: { cove: ['c1', 'd1', 'c2', 'c3', 'c4'], cove_gray: ['c4', 'g1', 'g2', 'g3'], slope: ['h1', 'h2'], slope_gold: ['h2'], slope_dusk: ['p1'] }, shots });
}

// a gust carries the blown sand of the beach across the lens and clears over the slope (the cause of the change of place)
function gust(c, t) {
  const v = (t - GUST) / 0.62; if (Math.abs(v) >= 1) return; const k = 1 - Math.abs(v), e = K.ease.inOutSine(Math.min(1, k * 1.25)), x0 = (t - GUST) * 2600;
  c.save(); c.fillStyle = `rgba(203,178,142,${(0.93 * e).toFixed(3)})`; c.fillRect(0, 0, 1080, 1920); c.filter = 'blur(14px)';
  for (let i = 0; i < 34; i++) { const w = 380 + 620 * K.rnd(i, 81), h = 40 + 130 * K.rnd(i, 82), s = 0.7 + 0.9 * K.rnd(i, 83), x = (((K.rnd(i, 84) * 2700 + x0 * s) % 2700) + 2700) % 2700 - 800, y = 1920 * K.rnd(i, 85);
    c.fillStyle = `rgba(${i % 3 ? '232,212,178' : '164,138,104'},${(0.34 * e).toFixed(3)})`; c.beginPath(); c.ellipse(x, y, w, h, -0.06, 0, 7); c.fill(); }
  c.restore();
}

export default {
  style: 'story', setup, draw: (c, t) => { drawWithCuts(c, K, F, t, CUTS); gust(c, t); }, empty: (t) => F.empty(t),
  hookRegion: { top: 250, bottom: 690 }, hookBias: 0.12,
  endRegion: { top: 220, bottom: 1180 }, endBias: 0.2,
  scrim: 0.27, vignette: 0.30, grain: 0.02,
};
