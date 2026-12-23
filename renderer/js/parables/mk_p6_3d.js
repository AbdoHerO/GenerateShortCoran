// Musa and al-Khidr, Part 6 «حكمة الأفعال الثلاثة» (18:79-82) as a 3D film. Places rendered in Blender (pipeline/plates3d), eight
// plates, each camera serves two or three shots: harbour3d.py with the ship of ship3d.py; home3d.py + home_morn.py (one camera, two
// hours); village3d.py: village_night, village_morn, the cut-away village_cut.
// The finished plates of the harbour and the house are retouched by pipeline/plates3d/retouch_p6.py (water at the hull, tree, seed heads).
// LOOK: night blue #0b1a44 with lamp #ff9a3c | dawn sand #d9b89a, sea #2f6f96, sky #e8c3b4, low warm light from the left | blue hour
//   #59618f, lamp #ffa040, then a warm morning | clay #c08a55 under a blue morning sky, pale gold evenings | the night blue again.
// PICTURE RULES as in mk_p6.js and the review of 2026-12-23: Musa is only the blue labelled light, al-Khidr only the green one, and
// only in the cover and at the end; NOBODY else in this part: no king, soldiers, sailors, parents, boy or orphans: places and objects
// only. No building for the king, no net, no moon at the house, the tree in plain leaf at every hour (a wish is not shown as
// fulfilled). Nothing for Allah: until the Name is completely recited nothing changes, no push in, no birds, no sparkle; no light from
// the sky, no sun disk. Nothing of the unseen, no violence. The treasure is a closed chest. No text but the names.
// The explanation is one speech: it begins and ends in the same night street. A light never fades: at the end both walk out of the
// frame, soft before the frame cuts their names.
// Every time comes from render_data; the narrator's clauses start at their words as heard in the voice (narration marks).
//
// SHOTS   cover  night, the street and the upright wall; al-Khidr turns to Musa; the picture goes dark and it is dawn
//   harb   18:79 «السفينة»     down from the dawn sky to the small harbour: the ship with its plank out, the pier
//   oars   «لمساكين يعملون»    along the oars on their rail and the coiled ropes; the focus goes from the oars to the ship
//   hull   «فأردت أن أعيبها»   close to the gap in the planks, the water moves just under it
//   sea    «وكان وراءهم»       whip pan to the horizon: sound ships under sail go in a line, all the same way, along with the camera;
//          «يأخذ كل سفينة»     then back to the ship that has the hole: it lies still, safe; the focus comes from far to near
//   house  18:80               the quiet house at the blue hour, sideways only while the Name is said; then on to the lamp in the
//          window, a cold wind; the camera goes with the blown leaves along the wall to the shut door
//   morn   18:81               the wide house, still; after the Name the night turns to dawn and morning over the same garden
//   town   18:82 «وأما الجدار» down over the roofs of the town to the wall, along its face
//   under  «وكان تحته كنز»     the camera sinks through the ground to the closed chest | chest | back out: the wall and what it keeps
//   days   «أن يبلغا أشدهما»   two days and two nights pass over the wall; the earth keeps its colour; then a calm morning, held until
//                              the Name is finished
//   part   «فعلته عن أمري»     the night street again: al-Khidr sinks a little at «أمري»; «ذلك تأويل» closer, both in the frame
//   away   after «صبرا»        the two part along the street, one to each side, while the camera goes back; the empty street under
//                              the end card
import { film, light, onWords } from '../story3d.js';
import { drawWithCuts } from '../shore_fx.js';

const W = 1080, H = 1920;
let F, K, CUTS, SOIL, T, MB, MX;

// ------------------------------------------------------------------ small things in the air (world points, pure functions of t)
// dry leaves carried by the wind through a box round `at` (x, y, z)
function blown(c, api, t, { at, box = [9, 5, 2.4], wind = [2.6, 0.3, -0.25], n = 26, size = 0.05, cols, a = 0.9, seed = 0 }) {
  const { set: st, cam } = api;
  for (let i = 0; i < n; i++) {
    const r = (k) => K.rnd(i + seed * 97, k), v = 0.65 + 0.7 * r(1), q = [0, 1, 2].map((k) => { const w = box[k], p = (r(2 + k) * w + t * v * wind[k]) % w; return at[k] - w / 2 + (p < 0 ? p + w : p); });
    q[2] += 0.16 * Math.sin(t * (1.6 + r(6)) + i); q[1] += 0.22 * Math.sin(t * 1.1 + 2 * i); const p = st.project(cam, q); if (p.z < 0.7 || p.x < -60 || p.x > W + 60 || p.y < -60 || p.y > H + 60) continue;
    const s = p.k * size * (0.6 + 0.7 * r(7)), fl = Math.cos(t * (2.4 + 2 * r(8)) + i * 1.7), z = 9 * st.coc(p.z, api.focus); const e = Math.min(1, Math.sin(Math.PI * ((q[0] - at[0]) / box[0] + 0.5)) * 3);
    c.save(); c.translate(p.x, p.y); c.rotate(t * (0.7 + r(9)) * (i % 2 ? 1 : -1) + i); c.globalAlpha = a * Math.max(0, e); if (z > 0.5) c.filter = `blur(${z.toFixed(1)}px)`; c.fillStyle = cols[i % cols.length];
    c.beginPath(); c.moveTo(-s, 0); c.quadraticCurveTo(0, -s * 0.75 * fl, s, 0); c.quadraticCurveTo(0, s * 0.55 * fl, -s, 0); c.fill(); c.restore();
  }
}
// small birds that cross the sky
function birds(c, t, { n = 5, y = 420, x0 = -80, v = 150, s = 11, col = 'rgba(52,44,46,0.85)', seed = 0, from = 0 }) {
  for (let i = 0; i < n; i++) {
    const r = (k) => K.rnd(i + seed * 31, k), x = x0 - 90 * i * (0.7 + 0.6 * r(1)) * Math.sign(v) + v * (t - from) * (0.9 + 0.16 * r(2)), yy = y + 130 * (r(3) - 0.5) + 22 * Math.sin(t * 1.3 + i * 2) - 0.05 * v * (t - from), f = Math.sin(t * (13 + 3 * r(4)) + i * 2) * (Math.sin(t * 0.9 + i) > -0.4 ? 1 : 0.15), k = s * (0.8 + 0.5 * r(5)); if (x < -60 || x > W + 60) continue;
    c.strokeStyle = col; c.lineWidth = k * 0.2; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - k, yy - k * 0.75 * f); c.quadraticCurveTo(x - k * 0.4, yy - k * 0.45 * f - 1, x, yy); c.quadraticCurveTo(x + k * 0.4, yy - k * 0.45 * f - 1, x + k, yy - k * 0.75 * f); c.stroke();
  }
}
const FLAME = [0.405, 1.42, 1.386];                                    // tip of the lamp's spout on the window sill (home3d.py)
// the lamp flame and its warm light on the window; gust 0..1 makes it tremble
function lamp(c, api, t, gust = 0, a = 1) {
  const p = api.project(FLAME), fk = 0.88 + 0.12 * K.vn1(t * 4.3, 5) - 0.32 * gust * K.vn1(t * 9.1, 8), h = p.k * 0.115 * fk, w = p.k * 0.021, lean = (0.10 + 0.9 * gust) * (K.vn1(t * 3.1, 3) - 0.25) * h * 0.7, z = 9 * api.set.coc(p.z, api.focus);
  c.save(); c.globalCompositeOperation = 'screen'; const R = p.k * 1.55 * fk, g = c.createRadialGradient(p.x, p.y - h, 0, p.x, p.y - h, R); g.addColorStop(0, `rgba(255,164,70,${0.55 * a * fk})`); g.addColorStop(0.25, `rgba(255,132,44,${0.24 * a * fk})`); g.addColorStop(1, 'rgba(255,110,30,0)'); c.fillStyle = g; c.fillRect(p.x - R, p.y - h - R, 2 * R, 2 * R); c.restore();
  c.save(); if (z > 0.5) c.filter = `blur(${z.toFixed(1)}px)`; c.globalAlpha = a;
  for (const [k, col] of [[1, '#ff9a2e'], [0.62, '#ffe08a'], [0.34, '#fff6d8']]) { c.fillStyle = col; c.beginPath(); c.moveTo(p.x - w * k, p.y); c.bezierCurveTo(p.x - w * 1.5 * k, p.y - h * 0.4 * k, p.x + lean * k - w * 0.3 * k, p.y - h * 0.7 * k, p.x + lean * k, p.y - h * k); c.bezierCurveTo(p.x + lean * k + w * 0.5 * k, p.y - h * 0.6 * k, p.x + w * 1.5 * k, p.y - h * 0.35 * k, p.x + w * k, p.y); c.fill(); }
  c.restore();
}
// the earth that passes the lens when the camera sinks through the ground: a dark band with a ragged edge
function earth(c, y0, y1, seed = 0) {
  const e = (y, s) => { for (let i = 0; i <= 36; i++) { const j = s > 0 ? i : 36 - i, x = (j / 36) * W; c.lineTo(x, y + 26 * (K.vn1(j * 0.5 + seed, 2) - 0.5) + 14 * (K.rnd(j, 5 + seed) - 0.5)); } };
  c.save(); c.filter = 'blur(5px)'; c.beginPath(); c.moveTo(-20, y0); e(y0, 1); c.lineTo(W + 20, y0); c.lineTo(W + 20, y1); e(y1, -1); c.lineTo(-20, y1); c.closePath(); c.clip(); c.filter = 'sepia(0.45) saturate(2.1) hue-rotate(-14deg) brightness(0.64)'; const k = W / SOIL.width * 1.25, h = SOIL.height * k; for (let n = 0, y = y0; y < y1; n++, y += h - 2) { c.save(); c.translate(0, y + (n % 2 ? h : 0)); c.scale(1, n % 2 ? -1 : 1); c.drawImage(SOIL, -60, 0, W + 120, h); c.restore(); } c.restore();
}

// layers are drawn from far to near: a soft edge pixel then blends with what stands behind it, not with the sky
const RANK = { back: 0, far: 1, fleet: 1, houses: 2, house: 2, ship: 2, pier: 3, oars: 4, yard: 3, wall: 4, front: 9 }, order = (l) => [...l].sort((a, b) => (RANK[a] ?? 3) - (RANK[b] ?? 3));
// the camera that shows the world point q at (sx, sy) of the screen: base = { x, y, z, zoom } -> with yaw and pitch
function aim(st, id, q, sx, sy, base = {}) {
  let yaw = 0, pitch = 0; const T0 = st.camera(id, base).tan, D = 180 / Math.PI;
  for (let i = 0; i < 6; i++) { const p = st.project(st.camera(id, { ...base, yaw, pitch }), q); yaw += Math.atan((p.x - sx) / (W / 2) * T0[0]) * D; pitch -= Math.atan((p.y - sy) / (H / 2) * T0[1]) * D; }
  return { ...base, yaw, pitch };
}
const mixc = (a, b, u) => { const o = {}; for (const k of ['x', 'y', 'z', 'yaw', 'pitch']) o[k] = (a[k] || 0) + ((b[k] || 0) - (a[k] || 0)) * u; o.zoom = Math.exp(Math.log(a.zoom || 1) * (1 - u) + Math.log(b.zoom || 1) * u); return o; };
const mixg = (a, b, u) => ({ sat: a.sat + (b.sat - a.sat) * u, con: a.con + (b.con - a.con) * u, expo: a.expo + (b.expo - a.expo) * u, tint: a.tint.map((v, i) => v + (b.tint[i] - v) * u) });

async function setup(K_, D) {
  K = K_;
  const [n1, n2] = D.narration, Q = (v) => D.quran.find((x) => x.verse === v).words, a = Q('18:79'), b = Q('18:82'), L = K.lerp, io = K.ease.inOutSine, at = (t, x, y) => io(K.clamp((t - x) / (y - x))), said = (n, word) => { const ws = n.text.split(/\s+/).filter(Boolean), f = ws.findIndex((x) => x.startsWith(word)); if (f < 0 || n.marks?.length !== ws.length + 1) throw new Error('no word time for a clause of 18:80-81'); return n.marks[f][1]; }, dur = D.duration, tl = D.story.timeline;
  const w = (q, i) => q[i].s;
  T = { harb: w(a, 1) - 0.32, oars: w(a, 3) + 0.30, hull: w(a, 7) - 0.12, sea: w(a, 11) - 0.20, safe: w(a, 13) + 0.10, house: tl[1].start - 0.05, window: said(n1, 'فخشينا') - 0.10, door: said(n1, 'لأجل') - 0.10, wide: tl[2].start - 0.12, turn: said(n2, 'بمن') + 0.05, roofs: tl[3].start - 0.10, under: w(b, 7) - 0.10, chest: w(b, 9) - 0.10, out: w(b, 13) - 0.05, lapse: w(b, 17), calm: w(b, 21), part: w(b, 25), amri: w(b, 26), tawil: w(b, 28) - 0.10, said: b[b.length - 1].e, end: D.story.story_end };
  T.morn = L(T.turn, T.roofs, 0.62); [MB, MX] = K.mk(W, H);
  SOIL = await createImageBitmap(await (await fetch('../data/plates3d/_assets/excavated_soil_wall_diff.jpg')).blob());

  const rock = (t) => ({ ship: { z: 0.035 * Math.sin(t * 1.05), roll: 0.008 * Math.sin(t * 0.8 + 0.6), pivot: [3.2, 14, 0] } });
  const sail = (t, x0 = 0) => ({ ...rock(t), fleet: { x: x0 + 4.2 * (t - T.sea), z: 0.10 * Math.sin(t * 0.9) } });
  const DAWN = { sat: 1.16, con: 0.34, expo: 1.04, tint: [1.03, 1, 0.97] }, BLUE = { sat: 1.18, con: 0.36, expo: 1.10, tint: [0.96, 1.0, 1.07] }, DAY = { sat: 1.12, con: 0.36, expo: 1.06, tint: [1.01, 1, 0.98] }, NIGHT = { sat: 1.10, con: 0.28, expo: 1.20, tint: [0.90, 1.0, 1.14] };

  // ---- the house: one camera; its framings are aimed at the window and the door (world points of home3d.py)
  const DAWNG = { sat: 0.96, con: 0.30, expo: 0.66, tint: [1.10, 0.90, 0.98] }, ho = (q, sx, sy, base) => aim(F.sets.home3d, 'h', q, sx, sy, base);
  const HOME = (t) => { const e = io(K.prog(t, T.turn - 0.1, T.roofs + 0.4)); return { x: L(-0.12, 0.05, e), z: L(0.15, 0.40, e), y: 0, zoom: L(1.03, 1.15, e) }; };
  // ---- the wall and what lies under it: one camera for every hour
  const CUTCAM = (t) => { const e = K.ease.inOutSine(K.prog(t, T.out - 0.25, T.out + 2.15)); return t > T.out + 2.2 ? { zoom: 1 } : mixc(aim(F.sets.village_cut, 'u1', [0, -0.5, -2.2], 540, 930, { zoom: 1.75, z: 2.4, y: -0.3 }), { zoom: 1 }, e); };
  const lapse = (() => { const s = (T.calm + 0.35 - T.lapse) / 5.6, p = [0, 1.0, 2.15, 3.05, 4.0, 5.1].map((q) => T.lapse + q * s); return { p, s }; })();
  const cloud = (S, t, a0, a1, o0, o1) => { S.drift = L(o0, o1, K.clamp((t - a0) / (a1 - a0))) / t; };          // the clouds run while the days pass
  const DUSKG = { sat: 1.04, con: 0.34, expo: 1.01, tint: [1.13, 0.99, 0.76] }, NIGHTG = { sat: 0.80, con: 0.28, expo: 0.90, tint: [0.42, 0.88, 2.10] };
  // night: the same place in moonlight, with the starry sky of village_night behind it
  const night = (S) => (c, api, t) => { const st = F.sets.village_night, cam = st.camera('n1', { yaw: 12, pitch: 4 }); c.clearRect(0, 0, W, H); c.drawImage(st.render('n1', cam, t, ['sky'], { ...NIGHT, drift: S.drift }), 0, 0); c.drawImage(api.set.render('u1', api.cam, t, order(api.set.layers('u1')), NIGHTG), 0, 0);
    c.globalCompositeOperation = 'screen'; const [x, y, z] = [-4.80, 10.98, 1.87], a = api.project([x - 0.25, y, z + 0.27]), b2 = api.project([x + 0.25, y, z - 0.27]), p = api.project([x, y, z]), R = p.k * 1.25, g = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, R);        // a lamp behind the window of the house beyond
    c.fillStyle = '#ff9a3c'; c.fillRect(a.x, a.y, b2.x - a.x, b2.y - a.y); g.addColorStop(0, 'rgba(255,156,66,0.55)'); g.addColorStop(0.3, 'rgba(255,130,44,0.22)'); g.addColorStop(1, 'rgba(255,110,30,0)'); c.fillStyle = g; c.fillRect(p.x - R, p.y - R, 2 * R, 2 * R); c.globalCompositeOperation = 'source-over'; };
  // the light of a day goes round: shade on the left side in the morning, on the right side towards the evening (above the ground)
  const shade = (c, api, t) => { const d = [[-9, lapse.p[1] + 0.35 * lapse.s], [lapse.p[2] - 0.2 * lapse.s, lapse.p[4] + 0.3 * lapse.s], [lapse.p[5] - 0.2 * lapse.s, 1e6]].find((q) => t >= q[0] && t < q[1]); if (!d) return; const x = d[0] < 0 ? K.prog(t, T.lapse - 0.3, d[1]) : d[1] > 1e5 ? 0.5 * K.prog(t, d[0], T.part) : K.prog(t, ...d), y = api.project([0, -0.6, 0]).y; if (t < T.lapse - 0.3) return;
    c.save(); c.globalCompositeOperation = 'multiply'; for (const [a, x0, x1] of [[0.62 * (1 - x) ** 1.5, 0, 0.75], [0.62 * x ** 1.5, 1, 0.25]]) { const g = c.createLinearGradient(x0 * W, 0, x1 * W, 0); g.addColorStop(0, `rgba(58,44,70,${a * (t > T.calm ? 0.5 : 1)})`); g.addColorStop(1, 'rgba(58,44,70,0)'); c.fillStyle = g; c.fillRect(0, 0, W, y); } c.restore(); };
  // the earth under the ground keeps the one colour of the day through all hours: drawn again below the edge of the cut (y = -0.60)
  const soil = (c, api, t) => { MX.setTransform(1, 0, 0, 1, 0, 0); MX.globalCompositeOperation = 'source-over'; MX.filter = 'none'; MX.clearRect(0, 0, W, H); MX.filter = 'blur(3px)'; MX.fillStyle = '#000'; MX.beginPath(); MX.moveTo(-40, H + 40);
    for (let x = -7; x <= 7.01; x += 0.5) { const p = api.project([x, -0.58, api.set.groundZ(api.id, x, -0.58) - 0.03]); MX.lineTo(p.x, p.y); } MX.lineTo(W + 40, H + 40); MX.closePath(); MX.fill(); MX.filter = 'none'; MX.globalCompositeOperation = 'source-in'; MX.drawImage(api.set.render('u1', api.cam, t, order(api.set.layers('u1')), DAY), 0, 0); c.drawImage(MB, 0, 0); };
  const day = (i, grade, x) => { const S = { a: lapse.p[i], b: i < 5 ? lapse.p[i + 1] : T.part, x, set: 'village_cut', id: 'u1', grade, cam: (u, t) => { if (i < 5) cloud(S, t, S.a, S.b + 0.8, -0.05, 0.075); else cloud(S, t, S.a, T.part + 2, -0.03, 0.03); return CUTCAM(t); }, over: (c, api, t) => { if (grade !== DAY) soil(c, api, t); if (grade !== NIGHT) shade(c, api, t); } }; if (grade === NIGHT) S.under = night(S); return S; };
  // one soft light that passes once over the bronze of the chest (only in the close shot, gone before the camera leaves it)
  const gleam = (c, api, t) => { const u = K.prog(t, T.chest + 0.7, T.out - 0.5), a = Math.sin(Math.PI * u) ** 2; if (a < 0.02) return; const p = api.project([L(-0.10, 0.12, io(u)), -0.57, -2.09]), r = p.k * 0.20, g = c.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, `rgba(255,214,150,${0.30 * a})`); g.addColorStop(0.5, `rgba(255,196,120,${0.10 * a})`); g.addColorStop(1, 'rgba(255,190,110,0)'); c.save(); c.globalCompositeOperation = 'screen'; c.translate(p.x, p.y); c.scale(1, 0.55); c.fillStyle = g; c.fillRect(-r, -r, 2 * r, 2 * r); c.restore(); };

  const STREET = ([x, y], base) => { const st = F.sets.village_night; return aim(st, 'n1', st.spot('n1', 8.0, -0.03), x, y, base); };       // the two stand round the middle of the frame, above the text box
  const shots = [
    // ---- the cover: night, the wall stands
    { a: 0, b: T.harb, set: 'village_night', id: 'n1', grade: NIGHT, cam: (u, t) => { const e = at(t, 0, T.harb), l = K.ease.inCubic(K.prog(t, T.harb - 0.7, T.harb + 0.2)); return { x: L(-0.14, 0.12, e), z: L(0.05, 0.70, e), y: L(0, 0.05, e) + 0.12 * l, pitch: 2.4 * l }; },
      cast: (t) => { const k = at(t, 0.5, 1.4); return [light('musa', [7.9, -1.0], { tilt: 0.05 * at(t, 1.2, 2.2)}), light('khidr', [8.1, L(1.12, 0.96, k)], { tilt: L(0.05, -0.08, k), say: onWords(a, t), dip: 4 * Math.sin(Math.PI * K.prog(t, 0.6, 1.5)) })]; } },
    // ---- 18:79
    { a: T.harb, b: T.oars, set: 'harbour3d', id: 'h1', gulls: 6, grade: DAWN, move: (t) => sail(t, -14), cam: (u, t) => { const e = K.ease.outCubic(K.prog(t, T.harb - 0.1, T.oars - 0.1)); return { y: L(1.5, 0, e), pitch: L(7.5, 0, e), z: 0.7 * u, x: L(-0.25, 0.1, e) }; } },
    { a: T.oars, b: T.hull, set: 'harbour3d', id: 'h2', gulls: 3, grade: DAWN, move: (t) => sail(t, -14), cam: (u) => ({ x: L(-0.26, 0.26, io(u)), z: L(0.1, 0.35, u), yaw: L(-1.2, 1.4, io(u)), y: -0.05 }), focus: (u) => ({ dist: L(4.6, 16, io(K.clamp((u - 0.32) / 0.4))), k: L(2.8, 2.0, u) }) },
    { a: T.hull, b: T.sea, set: 'harbour3d', id: 'h3', grade: DAWN, move: (t) => rock(t), cam: (u) => ({ x: L(-0.07, 0.07, io(u)), z: L(0.15, 0.42, io(u)), y: 0.02, yaw: L(-0.5, 0.5, io(u)), zoom: L(1.0, 1.12, io(u)) }), focus: { dist: 5.6, k: 2.6 } },
    { a: T.sea, b: T.house, set: 'harbour3d', id: 'h1', gulls: 4, grade: DAWN, move: (t) => sail(t), cam: (u, t) => { const st = F.sets.harbour3d, A = aim(st, 'h1', [-22, 252, 5], 435, 770, { zoom: 1.72, z: 0.6, x: -0.2 }), B = aim(st, 'h1', [8, 252, 5], 540, 770, { zoom: 1.72, z: 0.6, x: 0.1 }), C = { x: 0.25, z: 2.3, y: -0.15, zoom: 1.10, yaw: 1.8, pitch: -0.4 }; return t < T.safe ? mixc(A, B, io(K.prog(t, T.sea - 0.2, T.safe + 0.15))) : mixc(mixc(A, B, io(K.prog(t, T.sea - 0.2, T.safe + 0.15))), C, io(K.prog(t, T.safe - 0.0, T.safe + 2.5))); }, focus: (u, t) => ({ dist: L(150, 27, at(t, T.safe + 0.6, T.safe + 1.9)), k: 1.5 }) },
    // ---- 18:80: the quiet house, nobody in the picture
    { a: T.house, b: T.wide, set: 'home3d', id: 'h', grade: BLUE, cam: (u, t) => { const e = K.prog(t, T.house, T.window), v = K.prog(t, T.window, T.door), A = { x: L(0.17, -0.16, io(e)), z: 0.1, yaw: L(0.9, -0.5, io(e)), zoom: 1.03 }, B = ho([0.45, 1.4, 1.75], L(520, 575, io(v)), 760, { zoom: L(1.95, 2.15, io(v)), z: 0.9, x: L(-0.12, 0.12, v) }), d = K.prog(t, T.door + 0.2, T.wide), C = ho([3.35, 1.4, 1.0], L(500, 560, d), 850, { zoom: L(1.72, 1.92, d), z: 0.9, x: L(0.12, 0.24, d) }); return t < T.door - 0.3 ? mixc(A, B, io(K.prog(t, T.window - 1.1, T.window + 1.5))) : mixc(B, C, io(K.prog(t, T.door - 0.3, T.door + 2.0))); }, focus: (u, t) => ({ dist: 11, k: 1.6 * at(t, T.window - 0.5, T.window + 1.2) }),
      over: (c, api, t) => { const g = at(t, T.window - 0.4, T.window + 1.0), o = at(t, T.door + 0.6, T.door + 1.6); lamp(c, api, t, 0.1 + g * (0.15 + 0.75 * K.vn1(t * 0.8, 6)), L(0.9, 1, g)); blown(c, api, t, { at: [-1.5, -3, 1.6], box: [13, 8, 2.6], n: 14, cols: ['#5b4a32', '#665a38', '#473f30'], a: 0.7 * (1 - g) }); blown(c, api, t, { at: [-0.8, -2.6, 1.9], box: [7, 3, 2.4], wind: [3.6, 0.2, -0.35], n: 20, cols: ['#6a5838', '#75663f', '#4c4430'], a: 0.95 * g * (1 - o) }); blown(c, api, t, { at: [2.4, -2.2, 1.3], box: [9, 3, 2.4], wind: [3.6, 0.2, -0.35], n: 20, seed: 1, cols: ['#6a5838', '#75663f', '#4c4430'], a: 0.95 * at(t, T.door - 0.8, T.door + 0.4) }); } },
    // ---- 18:81: after the Name the night passes into a morning
    { a: T.wide, b: T.turn, set: 'home3d', id: 'h', grade: BLUE, cam: (u, t) => HOME(t), over: (c, api, t) => { lamp(c, api, t, 0.05, 0.9); blown(c, api, t, { at: [-1.5, -3, 1.4], box: [13, 8, 2.4], wind: [1.6, 0.2, -0.3], n: 12, cols: ['#5b4a32', '#665a38'], a: 0.6 }); } },
    { a: T.turn, b: T.roofs, x: 1.15, set: 'home_morn', id: 'h', grade: DAWNG, cam: (u, t) => { shots.find((q) => q.a === T.turn).grade = mixg(DAWNG, DAY, at(t, T.turn + 0.5, T.morn)); return HOME(t); }, over: (c, api, t) => { lamp(c, api, t, 0, 0.8 * (1 - at(t, T.turn, T.turn + 1.5))); birds(c, t, { n: 6, y: 420, v: 190, x0: 60, s: 11, from: T.turn + 1.0 }); } },
    // ---- 18:82: the wall in the town
    { a: T.roofs, b: T.under, set: 'village_morn', id: 'w1', grade: DAY, cam: (u, t) => { const st = F.sets.village_morn, e = io(K.prog(t, T.roofs - 0.2, T.roofs + 4.3)), d = K.ease.inCubic(K.prog(t, T.under - 0.6, T.under)); const A = { x: -0.3, y: 0.7, z: 0, pitch: 1.2, yaw: 1.0, zoom: 1 }, B = aim(st, 'w1', [0, -0.3, 2.3], L(600, 500, K.prog(t, T.roofs + 2, T.under)), 640, { x: 0.35, y: -0.5, z: 2.2, zoom: 1.62 }), C = mixc(A, B, e); C.pitch -= 7 * d; C.y -= 0.5 * d; return C; }, over: (c, api, t) => { c.globalAlpha = 1 - K.sstep(T.roofs + 0.7, T.roofs + 1.3, t); birds(c, t, { n: 5, y: 250, v: 150, x0: 420, s: 9, from: T.roofs, seed: 2 }); c.globalAlpha = 1; const d = K.ease.inCubic(K.prog(t, T.under - 0.36, T.under)); if (d > 0) earth(c, L(H + 60, -80, d), H + 400); } },
    { a: T.under, b: T.chest, set: 'village_cut', id: 'u1', grade: DAY, cam: (u, t) => { const e = K.ease.outCubic(K.prog(t, T.under, T.chest - 0.35)), p = K.ease.inOutSine(K.prog(t, T.chest - 0.9, T.chest)); return { y: L(1.55, -0.2, e) - 0.9 * p, z: 3.4 * p, pitch: L(2.0, 0, e) }; }, over: (c, api, t) => { const d = K.ease.outCubic(K.prog(t, T.under, T.under + 0.55)); if (d < 1) earth(c, -400, L(H + 80, -90, d), 3); } },
    { a: T.chest, b: T.out, set: 'village_cut', id: 'c1', grade: DAY, cam: (u) => ({ x: L(-0.14, 0.04, io(u)), z: L(0.05, 0.50, K.ease.outSine ? K.ease.outSine(u) : io(u)), y: L(0.10, -0.04, u) }), focus: { dist: 3.5, k: 2.2 }, over: gleam },
    { a: T.out, b: T.lapse, set: 'village_cut', id: 'u1', grade: DAY, cam: (u, t) => CUTCAM(t) },
    day(0, DUSKG, 0.75 * lapse.s), day(1, NIGHT, 0.7 * lapse.s), day(2, DAY, 0.7 * lapse.s), day(3, DUSKG, 0.6 * lapse.s), day(4, NIGHT, 0.7 * lapse.s), day(5, DAY, 0.9 * lapse.s),
    // ---- the end of the speech, in the street where it began; both lights stay in the frame until the last word is recited
    { a: T.part, b: T.tawil, set: 'village_night', id: 'n1', grade: NIGHT, cam: (u) => STREET([540, 1092], { zoom: L(1.0, 1.05, io(u)), x: L(0.16, -0.04, io(u)), z: L(0.1, 0.35, u) }), focus: { dist: 8.0, k: 2.0 },
      cast: (t) => { const low = at(t, T.amri - 0.1, T.amri + 0.9); return [light('musa', [7.9, -1.0], { tilt: 0.03 + 0.05 * at(t, T.part + 0.5, T.part + 1.4) }), light('khidr', [8.1, 0.92], { say: onWords(b, t, 25), dip: 13 * low, tilt: -0.06 + 0.04 * low })]; } },
    { a: T.tawil, b: dur + 1, set: 'village_night', id: 'n1', grade: NIGHT, cam: (u, t) => { const e = io(K.prog(t, T.tawil, T.said)), g = io(K.prog(t, T.said - 0.1, T.end + 1.6)), h = K.prog(t, T.said, dur); const A = STREET([540, 1092], { zoom: L(1.34, 1.42, e), x: L(-0.22, 0.16, e), z: L(0.1, 0.4, e), y: -0.05 }), B = { x: L(0.16, -0.10, h), z: L(0.3, -0.2, h), y: L(0.1, 0.3, h), pitch: L(0.8, 1.4, h), yaw: 3.5, zoom: 0.96 }; return mixc(A, B, g); },
      focus: (u, t) => { const g = at(t, T.said + 0.5, T.end); return { dist: L(8.0, 15, g), k: 2.2 }; },
      cast: (t) => { const s = T.said, up = at(t, s + 0.05, s + 0.45), g = K.ease.inOutSine(K.prog(t, s + 0.30, s + 4.7)), k = K.sstep(0.02, 0.12, g) * (1 - K.sstep(0.97, 1, g)), z = 15 * K.sstep(s + 0.75, s + 1.6, t);
        return [light('musa', [L(7.9, 8.5, g), L(-0.88, -5.2, g)], { tilt: L(0.07, -0.02, up) - 0.05 * k, dip: 9 * at(t, w(b, 34) + 0.3, w(b, 34) + 1.3) * (1 - up), walk: k, blur: z }), light('khidr', [L(8.0, 8.6, g), L(0.86, 6.4, g)], { say: onWords(b, t, 25), dip: 6 * (1 - at(t, T.tawil - 0.1, T.tawil + 0.7)), tilt: L(-0.07, 0.02, up) + 0.05 * k, walk: k, blur: z })]; } },
  ];
  CUTS = [{ t: T.harb, kind: 'dip', d: 0.38 }, { t: T.sea, kind: 'whip', dir: 1 }, { t: T.house, kind: 'dip', d: 0.32 }, { t: T.roofs, kind: 'dip', d: 0.2 }, { t: T.part, kind: 'dip', d: 0.24 }];
  F = await film(K, D, { sets: { village_night: ['n1'], harbour3d: ['h1', 'h2', 'h3'], home3d: ['h'], home_morn: ['h'], village_morn: ['w1'], village_cut: ['u1', 'c1'] }, shots, base: D.plates });
  for (const S of shots) S.layers = order(F.sets[S.set].layers(S.id));
}

export default {
  style: 'story', setup, draw: (c, t) => drawWithCuts(c, K, F, t, CUTS), empty: (t) => F.empty(t),
  hookRegion: { top: 250, bottom: 690 }, hookBias: 0.12,
  endRegion: { top: 220, bottom: 1180 }, endBias: 0.2,
  scrim: 0.32, vignette: 0.32, grain: 0.02,
};
