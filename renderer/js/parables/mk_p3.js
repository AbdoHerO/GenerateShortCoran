// mk_p3 «خرق السفينة» (قصص الأنبياء · موسى والخضر · الجزء ٣): Al-Kahf 18:71-73 as a short cartoon FILM (style "story",
// full screen), in the same painted world as mk_p1 (the same sea, sand, sky, light figures and footprints). Only the picture
// is drawn here: the core draws the cover title, the narrator's subtitles (Al-Muyassar), the recited verses (ad-Dussary, API
// word text and times), the brand and the end card. Every time below comes from render_data (narration, quran word times,
// story.timeline, cards); the narrator's clauses are placed by fractions of the narration's length (pauses measured on the
// voice: after each comma).
//
// SHOTS (built in shots(); t = render_data times of this cut)
//   cover   0-3.7     dawn on the shore: the two walk on the wet sand; a wooden sailing ship out on the sea; calm sky
//   18:71 (narrated, Al-Muyassar)
//   shore   «فانطلقا يمشيان على الساحل»      tracking shot along the coast, morning: al-Khidr ahead, Musa following, footprints
//           «فمرت بهما سفينة»               the camera pulls back: the ship glides in from behind them and passes by
//   ask     «فطلبا من أهلها أن يركبا معهم»   the ship stopped in the shallows; the two at the water's edge lean towards it;
//                                          its three people welcome them (a beckoning hand, a hand on the chest); nothing paid
//   aboard  «فلما ركبا»                      whip pan: the ship under full sail, the two on board, the crew at work
//   touch   «قلع الخضر لوحا»                 inside the hull: al-Khidr's light touches one plank; it works loose
//   plank   «من السفينة فخرقها»              match cut outside, at the waterline: the plank comes out, falls and floats away;
//                                          a small hole, the sea laps into it (a trickle; the ship stays afloat, nobody hurt)
//   object  «فقال له موسى: أخرقت السفينة»     inside: water trickles in; Musa's light flares and turns to al-Khidr
//   sailors «لتغرق أهلها»                    on deck: the ship's people at work (hauling, coiling rope, steering), calm
//   carry   «وقد حملونا بغير أجر»             outside: the ship sails on, carrying them; the small hole at the waterline
//   flare   «لقد فعلت أمرا منكرا»             inside, closer: Musa's light flares strongly; al-Khidr's stays calm
//   18:72 (recited) rail1 / rail2: on deck at the rail, the two face each other; al-Khidr speaks (soft glow, a lean),
//                                  the sea moving, the sail, gulls, the crew working behind
//   18:73 (recited) musa: close on Musa's light: it dips low (apology); crane: the camera rises off the deck, the ship
//                                  sails on (day turning golden)
//   end     outro     the ship sailing on in golden light
//
// PICTURE RULES: Musa (peace be upon him) is never a human figure: only the blue labelled light figure (K.lightFigure
// 'prophet'); al-Khidr only the green labelled light figure ('honored', his name only); they slide with a small bob, no
// limbs, faces or bodies. The ship's people: three faceless adult men (K.figure), as the reviewed Quran storyboard of
// 18:71-73 ('people' count 3); they work calmly and are never hurt. Nothing for Allah: no light or rays from the sky, no
// sun-burst (the dawn glow on the horizon at the cover is ordinary dawn). Nothing of the unseen. No violence. The plank is
// loosened by al-Khidr's light touching it (no tool, no hands); the hole lets in a trickle, the ship does not sink. No text
// here except the two name labels given to K.lightFigure. Every frame is a pure function of t (K.rnd noise only).
const W = 1080, H = 1920, TAU = Math.PI * 2;
let K, D, BUF1, BX1, BUF2, BX2, BUF3, BX3, SH = [];
const A = {}, T = {};
const MUSA = ['موسى', 'عليه السلام'], KHIDR = ['الخضر'];

// ------------------------------------------------------------------ small maths
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, u) => a + (b - a) * u;
const pr = (t, a, b) => (b <= a ? (t >= a ? 1 : 0) : cl((t - a) / (b - a)));
const io = (x) => -(Math.cos(Math.PI * cl(x)) - 1) / 2;
const ss = (t, a, b) => io(pr(t, a, b));
const oc = (x) => 1 - Math.pow(1 - cl(x), 3);
const hump = (t, a, b, c, d) => ss(t, a, b) * (1 - ss(t, c, d));
const mixP = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const rgba = (h, a) => K.rgba(h, a);
function ramp(t, t0, t1, r = 0.3) {
  if (t <= t0) return { d: 0, f: 0 };
  const TT = t1 - t0, rr = Math.min(r, TT / 2), x = Math.min(t, t1) - t0;
  if (x < rr) return { d: (x * x) / (2 * rr), f: t < t1 ? x / rr : 0 };
  if (x < TT - rr) return { d: rr / 2 + (x - rr), f: 1 };
  const y = TT - x;
  return { d: TT - rr - (y * y) / (2 * rr), f: t < t1 ? y / rr : 0 };
}
const arriveX0 = (x1, v, t0, t1, r = 0.3) => x1 - v * (t1 - t0 - Math.min(r, (t1 - t0) / 2));
function walker(t, { t0, t1 = 1e9, x0, v, step, r = 0.3 }) {
  const R = ramp(t, t0, t1, r), d = v * R.d;
  return { x: x0 + d, ph: Math.abs(d) / step, hop: R.f, d, dir: Math.sign(v) || 1, x0, step };
}
// a walker already under way: at x = xa at time ta
const walkAt = (t, xa, ta, v, step) => walker(t, { t0: ta - 20, x0: xa - v * 19.85, v, step });
// the sea laps higher now and then (0..1): water over the sill of the hole
const lap = (t) => cl((Math.sin(t * 1.93) + 0.7 * Math.sin(t * 0.77 + 2) - 0.8) / 0.9);

// ------------------------------------------------------------------ 2D camera (stage px -> screen px) + parallax
const C = (fx, fy, z, sx = 540, sy = 960) => ({ fx, fy, z, sx, sy });
const ID = C(540, 960, 1);
const cmix = (a, b, u) => C(lerp(a.fx, b.fx, u), lerp(a.fy, b.fy, u), lerp(a.z, b.z, u), lerp(a.sx, b.sx, u), lerp(a.sy, b.sy, u));
const par = (c, p) => cmix(ID, c, p);
function camK(t, fr) {
  if (t <= fr[0][0]) return fr[0][1];
  for (let i = 0; i < fr.length - 1; i++) if (t <= fr[i + 1][0]) return cmix(fr[i][1], fr[i + 1][1], io(pr(t, fr[i][0], fr[i + 1][0])));
  return fr[fr.length - 1][1];
}
const setCam = (ctx, c) => ctx.setTransform(c.z, 0, 0, c.z, c.sx - c.fx * c.z, c.sy - c.fy * c.z);
const pt = (c, x, y) => [c.sx + (x - c.fx) * c.z, c.sy + (y - c.fy) * c.z];
const inv = (c, X, Y) => [c.fx + (X - c.sx) / c.z, c.fy + (Y - c.sy) / c.z];
const reset = (ctx) => { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.filter = 'none'; };

// ------------------------------------------------------------------ times of day (the palettes of mk_p1)
const SKYP = {
  dawn: { stops: [[0, '#16204e'], [0.34, '#2f4482'], [0.6, '#7a6aa0'], [0.78, '#e89a80'], [0.9, '#ffbd84'], [1, '#ffe0a0']], cl: { y0: 0.7, y1: 0.95, col: '#5e5488', lit: '#ffbe8a', litBottom: 0.95, cover: 0.4 } },
  morning: { stops: [[0, '#5a92c8'], [0.48, '#90badd'], [0.8, '#dce6e2'], [1, '#f6e4c4']], cl: { y0: 0.28, y1: 0.86, col: '#b6cae2', lit: '#fff8ea', litBottom: 0.7, cover: 0.42 } },
  day: { stops: [[0, '#3c7ec6'], [0.5, '#72aadc'], [0.85, '#c2ddef'], [1, '#e8f2f0']], cl: { y0: 0.22, y1: 0.82, col: '#cddff0', lit: '#ffffff', litBottom: 0.6, cover: 0.46 } },
  gold: { stops: [[0, '#4e72a6'], [0.42, '#9aaec6'], [0.74, '#e9c898'], [1, '#f9d49c']], cl: { y0: 0.25, y1: 0.86, col: '#a9a3b9', lit: '#ffe2b0', litBottom: 0.85, cover: 0.45 } },
};
const SEA = {
  dawn: { far: '#f6c08c', near: '#173a88', crest: '#ffe2c4', glint: '#fff4dc', haze: '#ffc896' },
  morning: { far: '#8cb2cc', near: '#28648f', crest: '#eef6fa', glint: '#fff6e0', haze: '#f2e6d0' },
  day: { far: '#78acd4', near: '#1b5a8d', crest: '#f4f9fc', glint: '#ffffff', haze: '#e4eef0' },
  gold: { far: '#ccbb9e', near: '#28587c', crest: '#fbe9cc', glint: '#fff0c8', haze: '#f5d8a8' },
};
const FX = {
  dawn: { foam: '#fff0e6', print: '#6a4a52', lip: '#f6d2bc', shadow: '#2a1e34', dust: '#ffd8c0' },
  morning: { foam: '#fffaf0', print: '#7a5a3c', lip: '#fff0d8', shadow: '#2a2418', dust: '#fff0d0' },
  day: { foam: '#ffffff', print: '#7a5a38', lip: '#fff4e0', shadow: '#2a2418', dust: '#fff6e0' },
  gold: { foam: '#fff2d8', print: '#6a4628', lip: '#ffe2b0', shadow: '#2a1a10', dust: '#ffe0a0' },
};
const TINT = { dawn: ['#e8a88e', 0.3, '#ffc48a', 0.1], morning: ['#f4e4ce', 0.14, '#fff4e0', 0.03], day: null, gold: ['#eaa46c', 0.42, '#ffb868', 0.07] };
// per-frame colours (sail, mast, ropes): [light colour, mix, darken]
const LT = { dawn: ['#ffb894', 0.34, 0.16], morning: ['#fff0d8', 0.12, 0], day: ['#ffffff', 0, 0], gold: ['#ffc27a', 0.36, 0.04] };
// light on the faceless figures (the ship's people)
const LITE = {
  dawn: { dir: 1, rim: '#ffb89a', rimA: 0.5, amb: '#2a1e3a', ambA: 0.24 },
  morning: { dir: -0.6, rim: '#fff0d8', rimA: 0.4, amb: '#1a1830', ambA: 0.06 },
  day: { dir: -0.6, rim: '#ffffff', rimA: 0.35, amb: '#1a1830', ambA: 0.04 },
  gold: { dir: 1, rim: '#ffc888', rimA: 0.6, amb: '#2a1a20', ambA: 0.1 },
};
const tod = (name) => ({ a: name, b: name, u: 0 });
function todAt(t, fr) {
  if (t <= fr[0][0]) return tod(fr[0][1]);
  for (let i = 0; i < fr.length - 1; i++) if (t <= fr[i + 1][0]) return { a: fr[i][1], b: fr[i + 1][1], u: io(pr(t, fr[i][0], fr[i + 1][0])) };
  return tod(fr[fr.length - 1][1]);
}
function mixO(a, b, u) { if (u <= 0.001 || a === b) return a; const o = {}; for (const k in a) o[k] = K.mix(a[k], b[k], u); return o; }
const pal = (v) => ({ A: mixO(SEA[v.a], SEA[v.b], v.u), fx: mixO(FX[v.a], FX[v.b], v.u), v });
function tintC(col, v) {
  const f = (n) => { const [lc, m, dk] = LT[n]; return K.shade(K.mix(col, lc, m), -dk); };
  return v.u > 0.003 && v.a !== v.b ? K.mix(f(v.a), f(v.b), v.u) : f(v.a);
}
function lightOf(v) { const L = LITE[v.u > 0.5 ? v.b : v.a]; return { dir: L.dir, rim: L.rim, rimA: L.rimA, key: '#fff1da', keyA: 0.14, amb: L.amb, ambA: L.ambA, tex: 0.12 }; }
const TV = new Map();
function tv(img, name) {
  const tn = TINT[name];
  if (!tn) return img;
  let m = TV.get(img);
  if (!m) TV.set(img, (m = {}));
  return m[name] || (m[name] = K.tint(img, tn[0], tn[1], { lift: tn[2], liftA: tn[3] }));
}
function dv(ctx, img, v, x, y, w = img.width, h = img.height) {
  ctx.drawImage(tv(img, v.a), x, y, w, h);
  if (v.u > 0.003 && v.b !== v.a) { const ga = ctx.globalAlpha; ctx.globalAlpha = ga * v.u; ctx.drawImage(tv(img, v.b), x, y, w, h); ctx.globalAlpha = ga; }
}
function tile(ctx, img, v, x0, y, c, w = img.width, h = img.height) {
  const a = inv(c, 0, 0)[0], b = inv(c, W, 0)[0];
  for (let k = Math.floor((a - x0) / w); k <= Math.floor((b - x0) / w); k++) dv(ctx, img, v, x0 + k * w, y, w + 1, h);
}
function skyV(ctx, v, { y = -400, h = 1400, drift = 0 } = {}) {
  K.drawSky(ctx, [A.sky[v.a]], 0, { drift, y, h });
  if (v.u > 0.003 && v.b !== v.a) { ctx.save(); ctx.globalAlpha = v.u; K.drawSky(ctx, [A.sky[v.b]], 0, { drift, y, h }); ctx.restore(); }
}
function hazeBand(ctx, y, h, col, a) {
  if (a <= 0.003) return;
  const g = ctx.createLinearGradient(0, y - h, 0, y + h);
  g.addColorStop(0, rgba(col, 0)); g.addColorStop(0.5, rgba(col, a)); g.addColorStop(1, rgba(col, 0));
  ctx.fillStyle = g; ctx.fillRect(-100, y - h, W + 200, 2 * h);
}

// ------------------------------------------------------------------ the sea, the wash, birds, grass (as mk_p1)
function sea(ctx, t, P, { hy, y1, gy1 = y1, drift = 18, ox = 0, rows = 22, seed = 3, x0 = -40, x1 = W + 40, zs = 1, crestA = 1 } = {}) {
  if (y1 <= hy) return;
  const g = ctx.createLinearGradient(0, hy, 0, Math.max(hy + 10, gy1));
  g.addColorStop(0, P.far); g.addColorStop(0.3, K.mix(P.far, P.near, 0.55)); g.addColorStop(1, P.near);
  ctx.fillStyle = g; ctx.fillRect(x0, hy, x1 - x0, y1 - hy);
  for (let k = 0; k < 5; k++) {
    const u = (t * 0.045 + k / 5) % 1, y = hy + (y1 - hy) * Math.pow(u, 1.6), hh = (6 + 46 * u) * zs;
    ctx.fillStyle = rgba(P.crest, 0.035 + 0.05 * u); ctx.fillRect(x0, y - hh / 2, x1 - x0, hh);
  }
  for (let k = 0; k < 6; k++) {
    const u = 0.12 + 0.85 * K.rnd(k, seed + 40), y = hy + (y1 - hy) * Math.pow(u, 1.5), wd = (180 + 320 * K.rnd(k, seed + 41)) * (0.3 + u) * zs, span = W + 900;
    const x = ((K.rnd(k, seed + 42) * span + t * 10 * zs - ox * (0.1 + 0.8 * u)) % span + span) % span - 450;
    ctx.fillStyle = rgba(k % 2 ? P.near : P.crest, k % 2 ? 0.12 : 0.08); ctx.beginPath(); ctx.ellipse(x, y, wd, Math.max(2, wd * 0.05 * (0.4 + u)), 0, 0, TAU); ctx.fill();
  }
  ctx.save(); ctx.strokeStyle = P.glint; ctx.lineCap = 'round';
  for (let j = 0; j < 70; j++) {
    const tw = Math.sin(t * (2.5 + 4 * K.rnd(j, seed + 51)) + j * 2.1);
    if (tw < 0.55) continue;
    const u = K.rnd(j, seed + 50), y = hy + (y1 - hy) * Math.pow(u, 1.3), span = W + 200;
    const x = ((K.rnd(j, seed + 52) * span - ox * (0.1 + 0.9 * u)) % span + span) % span - 100, l = (3 + 16 * u) * zs;
    ctx.globalAlpha = (tw - 0.55) * 1.8 * crestA; ctx.lineWidth = (0.8 + 2 * u) * zs;
    ctx.beginPath(); ctx.moveTo(x - l / 2, y); ctx.lineTo(x + l / 2, y); ctx.stroke();
  }
  ctx.restore();
  ctx.save(); ctx.lineCap = 'round';
  for (let r = 0; r < rows; r++) {
    const u = (r + 0.5) / rows, y = hy + (y1 - hy) * Math.pow(u, 1.7), sc = (0.12 + 1.45 * u) * zs;
    const sp = 70 * sc + 18, len = 34 * sc + 6, pp = 0.08 + 0.92 * Math.pow(u, 1.4);
    const shift = t * drift * (0.25 + 0.75 * u) * zs - ox * pp + K.rnd(r, seed) * sp;
    const j0 = Math.floor((x0 - shift) / sp) - 1, j1 = Math.ceil((x1 - shift) / sp) + 1;
    ctx.strokeStyle = rgba(P.crest, (0.14 + 0.36 * u) * crestA); ctx.lineWidth = 1 + 2.3 * sc;
    ctx.beginPath();
    for (let j = j0; j <= j1; j++) {
      const id = j * 131 + r * 7919, x = j * sp + shift + (K.rnd(id, seed + 1) - 0.5) * sp * 0.6, bob = Math.sin(t * 1.6 + id * 1.3) * 2.5 * sc;
      const ll = len * (0.5 + 0.7 * K.rnd(id, seed + 2)) * (0.7 + 0.3 * Math.sin(t * 0.9 + id)), yy = y + bob + (K.rnd(id, seed + 3) - 0.5) * 10 * sc;
      ctx.moveTo(x - ll / 2, yy); ctx.quadraticCurveTo(x, yy + 3 * sc + 1, x + ll / 2, yy);
    }
    ctx.stroke();
  }
  ctx.restore();
}
function wash(ctx, t, { y0, P, foam, amp = 22, per = 4.4, ph = 0, ox = 0, z = 1 }) {
  const w = 0.5 + 0.5 * Math.sin((TAU * t) / per + ph), wy = y0 + 6 * z + amp * w;
  const yAt = (x) => wy + 5 * z * Math.sin((x + ox) / (70 * z) + t * 1.3) + 3 * z * Math.sin((x + ox) / (23 * z) - t * 2);
  ctx.fillStyle = rgba('#5a4430', 0.14); ctx.fillRect(-20, y0, W + 40, amp + 30 * z);
  ctx.fillStyle = rgba(P.near, 0.42);
  ctx.beginPath(); ctx.moveTo(-20, y0 - 4);
  for (let x = -20; x <= W + 20; x += 16) ctx.lineTo(x, yAt(x));
  ctx.lineTo(W + 20, y0 - 4); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.strokeStyle = rgba(foam, 0.88); ctx.lineWidth = 3.5 * z; ctx.lineCap = 'round';
  ctx.beginPath(); for (let x = -20; x <= W + 20; x += 16) (x === -20 ? ctx.moveTo(x, yAt(x)) : ctx.lineTo(x, yAt(x))); ctx.stroke();
  ctx.fillStyle = rgba(foam, 0.5);
  for (let i = 0; i < 46; i++) {
    const x = ((K.rnd(i, 71) * (W + 200) - ox * 1) % (W + 200) + W + 200) % (W + 200) - 100;
    ctx.beginPath(); ctx.ellipse(x, yAt(x) - (3 + K.rnd(i, 72) * 14) * z, (5 + K.rnd(i, 73) * 11) * z, 2 * z, 0, 0, TAU); ctx.fill();
  }
  const w2 = 0.5 + 0.5 * Math.sin((TAU * t) / per + ph + 2.2), wy2 = y0 - 10 * z + amp * 0.5 * w2;
  ctx.strokeStyle = rgba(foam, 0.35); ctx.lineWidth = 2 * z;
  ctx.beginPath(); for (let x = -20; x <= W + 20; x += 20) { const yy = wy2 + 4 * z * Math.sin((x + ox) / (90 * z) - t * 1.1); x === -20 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke();
  ctx.restore();
  return wy;
}
function gulls(ctx, t, { n = 3, y = 420, seed = 5, a = 0.6, col = '#3a3a48', sc = 1, ox = 0, sp0 = 40 } = {}) {
  if (a <= 0.01) return;
  ctx.save(); ctx.strokeStyle = rgba(col, a); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let i = 0; i < n; i++) {
    const sp = sp0 + K.rnd(i, seed) * 40, x = ((K.rnd(i, seed + 1) * (W + 300) + t * sp - ox) % (W + 300) + W + 300) % (W + 300) - 150;
    const yy = y + K.rnd(i, seed + 2) * 220 + Math.sin(t * 0.8 + i) * 12, s = (10 + K.rnd(i, seed + 3) * 8) * sc, fl = Math.sin(t * 7 + i * 2) * 0.6;
    ctx.lineWidth = 2.2 * sc;
    ctx.beginPath(); ctx.moveTo(x - s, yy - s * 0.3 * fl - 2); ctx.quadraticCurveTo(x - s * 0.4, yy - s * 0.5 - s * 0.3 * fl, x, yy);
    ctx.quadraticCurveTo(x + s * 0.4, yy - s * 0.5 - s * 0.3 * fl, x + s, yy - s * 0.3 * fl - 2); ctx.stroke();
  }
  ctx.restore();
}
function tufts(ctx, t, c, v, { y = 1300, seed = 41, gap = 240, sc = 1 } = {}) {
  const col = '#7a8a4a', col2 = '#b0a860';
  ctx.save(); setCam(ctx, c); ctx.lineCap = 'round';
  const a = inv(c, -150, 0)[0], b = inv(c, W + 150, 0)[0];
  for (let j = Math.floor(a / gap); j <= Math.ceil(b / gap); j++) {
    if (K.rnd(j, seed) < 0.3) continue;
    const bx = j * gap + K.rnd(j, seed + 1) * gap * 0.6, hh = (50 + K.rnd(j, seed + 2) * 110) * sc, by = y + K.rnd(j, seed + 3) * 140;
    for (let k = 0; k < 11; k++) {
      const dx = (k - 5) * 5 * sc, lean = (k - 5) * 0.09 + 0.15 * Math.sin(t * 1.3 + j + k * 0.4), l = hh * (0.55 + 0.45 * K.rnd(j * 11 + k, seed + 4));
      ctx.strokeStyle = tintC(k % 3 ? col : col2, v); ctx.lineWidth = (2.6 + K.rnd(k, seed) * 2) * sc;
      ctx.beginPath(); ctx.moveTo(bx + dx, by); ctx.quadraticCurveTo(bx + dx + lean * l * 0.3, by - l * 0.6, bx + dx + lean * l, by - l); ctx.stroke();
    }
  }
  ctx.restore();
}
function blade(ctx, x0, y0, cx, cy, x1, y1, w, col) {
  const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
  ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x0 + (nx * w) / 2, y0 + (ny * w) / 2); ctx.quadraticCurveTo(cx + (nx * w) / 4, cy + (ny * w) / 4, x1, y1);
  ctx.quadraticCurveTo(cx - (nx * w) / 4, cy - (ny * w) / 4, x0 - (nx * w) / 2, y0 - (ny * w) / 2); ctx.closePath(); ctx.fill();
}
function splash(ctx, x, y, age, sc, col, seed = 31) {
  if (age < 0 || age > 1.3) return;
  ctx.save(); ctx.fillStyle = rgba(col, 0.85 * (1 - age / 1.3));
  for (let j = 0; j < 26; j++) {
    const vx = (K.rnd(j, seed) - 0.5) * 420 * sc, vy = (-280 - K.rnd(j, seed + 1) * 380) * sc, px = x + vx * age, py = y + vy * age + 1200 * sc * age * age;
    if (py > y + 6 * sc) continue;
    ctx.beginPath(); ctx.arc(px, py, (3 + K.rnd(j, seed + 2) * 6) * sc, 0, TAU); ctx.fill();
  }
  ctx.restore();
  ctx.save(); ctx.lineWidth = 3 * sc;
  for (let r = 0; r < 3; r++) {
    const ra = age - r * 0.2; if (ra < 0) continue;
    ctx.strokeStyle = rgba(col, 0.65 * (1 - ra / 1.1)); ctx.beginPath(); ctx.ellipse(x, y + 4 * sc, (30 + ra * 200) * sc, (7 + ra * 38) * sc, 0, 0, TAU); ctx.stroke();
  }
  ctx.restore();
}

// ------------------------------------------------------------------ the light figures (never a human figure)
const KIND = { M: ['prophet', 1, '#8fd0f5', MUSA], X: ['honored', 3, '#9ae6aa', KHIDR] };
// a light figure on the ground at screen (x, gy), scale s. o: {ph (walk phase), hop, dir, lean, sx (turning squash), alpha,
// lift, flare (0..1: the light flares, Musa objecting), dip (0..1: lowered, Musa apologising), toward (+1/-1 lean side)}
function drop(ctx, who, x, gy, s, t, o = {}) {
  const [kind, seed, col, label] = KIND[who];
  const al = o.alpha ?? 1, dip = o.dip || 0, fl = o.flare || 0, tw = o.toward || 1;
  const hop = o.ph != null ? Math.abs(Math.sin(Math.PI * o.ph)) * 12 * s * (o.hop ?? 1) : 0;
  const cy = gy - 86 * s;
  ctx.save(); ctx.globalAlpha = al;
  ctx.fillStyle = 'rgba(20,16,30,0.26)'; ctx.beginPath(); ctx.ellipse(x, gy + 2 * s, 50 * s * (1 - hop / (70 * s)) * (1 + 0.15 * dip), 9 * s, 0, 0, TAU); ctx.fill();
  ctx.restore();
  if (o.pool !== false) K.glow(ctx, x, gy, 130 * s * (1 + 0.6 * fl), col, (0.3 + 0.25 * fl) * al, 'lighter', 0.2);
  if (fl > 0.01) {
    K.glow(ctx, x, cy - 6 * s, 330 * s * (0.75 + 0.35 * fl), col, 0.6 * fl * al);
    K.glow(ctx, x, cy + 10 * s, 160 * s, '#ffffff', 0.32 * fl * al);
  }
  const lean = (o.lean || 0) + (o.ph != null ? (o.dir || 1) * 0.045 * (o.hop ?? 1) : 0) + tw * 0.22 * dip;
  ctx.save();
  ctx.translate(x, gy); ctx.rotate(lean);
  ctx.scale((1 + 0.08 * dip + 0.07 * fl) * (o.sx ?? 1), 1 - 0.16 * dip + 0.06 * fl); ctx.translate(-x, -gy);
  K.lightFigure(ctx, x, cy, s, kind, label, t, { seed, alpha: al * (1 - 0.12 * dip), lift: hop + (o.lift || 0) - 14 * s * dip });
  ctx.restore();
}
function print(ctx, x, y, s, a, P) {
  if (a <= 0.01) return;
  ctx.fillStyle = rgba(P.fx.print, Math.min(0.75, 0.5 * a)); ctx.beginPath(); ctx.ellipse(x, y, 11 * s, 3.8 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = rgba(P.fx.print, Math.min(0.5, 0.3 * a)); ctx.beginPath(); ctx.ellipse(x - 1.5 * s, y + 0.8 * s, 7 * s, 2.2 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = rgba(P.fx.lip, Math.min(0.8, 0.55 * a)); ctx.beginPath(); ctx.ellipse(x, y - 3 * s, 10 * s, 1.8 * s, 0, Math.PI, TAU); ctx.fill();
}
function printsOf(ctx, wk, y, s, P, { kFrom = -30, a = 1, lat = 4 } = {}) {
  const n = Math.floor(Math.abs(wk.d) / wk.step - 0.5);
  for (let k = Math.max(kFrom, n - 70); k <= n; k++) print(ctx, wk.x0 + wk.dir * (k + 0.5) * wk.step, y + (k % 2 ? lat : -lat) * s, s, a, P);
}

// ------------------------------------------------------------------ the ship's people (faceless adult men, K.figure)
const LOOK = {
  s1: { skin: '#b8885f', beard: '#2c2018', robe: '#7a5236', wrap: '#e8decb', wrapStyle: 'cap', trousers: '#4a3a2c', rolled: true },
  s2: { skin: '#c09070', beard: '#3a2a20', robe: '#4f6f72', wrap: '#e2dacb', wrapStyle: 'turban', trousers: '#3e3e3a', rolled: true },
  s3: { skin: '#b4835e', beard: '#cfc6b8', robe: '#c2ae8a', wrap: '#f2ece0', wrapStyle: 'turban', trousers: '#5a4a3c' },
};
const REST = [[-0.02, -0.5], [0.02, -0.49]];
function haulHand(t, ph, per = 1.4) {
  const c = (((t / per) + ph) % 1 + 1) % 1;
  if (c < 0.55) { const u = io(c / 0.55); return [0.2 - 0.02 * u, lerp(-1.02, -0.66, u)]; }
  const u = io((c - 0.55) / 0.45); return [0.2 + 0.07 * Math.sin(Math.PI * u), lerp(-0.66, -1.02, u)];
}
const poseHaul = (t) => K.standPose({ lean: -0.05 - 0.035 * Math.sin((t / 1.4) * TAU), hands: [haulHand(t, 0.5), haulHand(t, 0)], headTilt: -0.14 });
const poseCoil = (t) => { const a = t * 3.6; return K.kneelPose({ lean: 0.16, hands: [[0.12 + 0.035 * Math.cos(a + 2), -0.22 + 0.03 * Math.sin(a + 2)], [0.14 + 0.04 * Math.cos(a), -0.21 + 0.035 * Math.sin(a)]], headTilt: 0.2 }); };
const poseSteer = (t) => K.standPose({ lean: 0.06 + 0.03 * Math.sin(t * 0.83 + 1.3), hands: [[0.2, -0.6], [0.22, -0.58]], headTilt: -0.02 + 0.02 * Math.sin(t * 0.6) });
function poseBeckon(t, a, b) {
  const e = hump(t, a, a + 0.35, b - 0.35, b), w = 0.5 + 0.5 * Math.sin((t - a) * 7.5);
  return K.standPose({ lean: 0.03 * e, hands: [REST[0], mixP(REST[1], mixP([0.25, -0.99], [0.13, -0.93], w), e)], headTilt: -0.04 * e });
}
function poseGreet(t, a, b) {
  const e = hump(t, a, a + 0.4, b - 0.4, b);
  return K.standPose({ lean: 0.1 * e, hands: [REST[0], mixP(REST[1], [0.07, -0.68], e)], headTilt: 0.1 * e });
}

// ------------------------------------------------------------------ the ship (one ship for the whole part; bow to the right)
// local units: waterline y = 0 (up negative), x -500 (stern) .. +500 (bow); a man is ~140 units tall
const SHP = { OX: 640, OY: 330, CW: 1300, CH: 420, MX: 30, MT: -990 };
const sheerY = (x) => -118 - 62 * Math.pow(cl(x / 500, -1, 1), 2);
const deckY = (x) => sheerY(x) + 40;
const strakeY = (x, k) => lerp(6, sheerY(x) + 28, k / 6);
const HOLE = [106, 194];   // the plank taken out: strake 1, just above the waterline
function hullPath(x) {
  x.beginPath(); x.moveTo(-500, sheerY(-500));
  for (let xx = -490; xx <= 500; xx += 10) x.lineTo(xx, sheerY(xx));
  x.lineTo(538, -196); x.lineTo(554, -254); x.lineTo(570, -251);
  x.quadraticCurveTo(552, -128, 470, 0); x.quadraticCurveTo(452, 28, 420, 36);
  x.quadraticCurveTo(0, 64, -400, 36); x.quadraticCurveTo(-440, 26, -458, 0);
  x.quadraticCurveTo(-530, -120, -550, -242); x.lineTo(-566, -240); x.lineTo(-540, -196); x.closePath();
}
function lineF(x, f, col, w, a0 = -590, a1 = 590) {
  x.strokeStyle = col; x.lineWidth = w; x.beginPath();
  for (let xx = a0; xx <= a1; xx += 10) (xx === a0 ? x.moveTo(xx, f(xx)) : x.lineTo(xx, f(xx)));
  x.stroke();
}
function paintHull() {
  const [c, x] = K.mk(SHP.CW, SHP.CH); x.translate(SHP.OX, SHP.OY);
  const g = x.createLinearGradient(0, -230, 0, 40);
  g.addColorStop(0, '#a8764a'); g.addColorStop(0.4, '#8c5c36'); g.addColorStop(0.8, '#603c22'); g.addColorStop(1, '#3a2414');
  hullPath(x); x.fillStyle = g; x.fill();
  x.save(); hullPath(x); x.clip();
  for (let i = 0; i < 1200; i++) {
    const px = -600 + K.rnd(i, 301) * 1200, py = -270 + K.rnd(i, 302) * 320;
    K.dab(x, px, py, 40 + K.rnd(i, 303) * 150, 2 + K.rnd(i, 304) * 5, (K.rnd(i, 305) - 0.5) * 0.04, K.shade(K.mix('#9a6a40', '#4a2e18', cl((py + 200) / 240)), (K.rnd(i, 306) - 0.5) * 0.3), 0.25, i, 3);
  }
  x.lineCap = 'round';
  for (let k = 1; k <= 5; k++) { lineF(x, (xx) => strakeY(xx, k), 'rgba(34,18,8,0.62)', 2.6); lineF(x, (xx) => strakeY(xx, k) + 3, 'rgba(255,214,160,0.16)', 1.6); }
  // plank ends (staggered), the taken plank's ends at HOLE
  for (let k = 0; k < 6; k++) {
    const ends = k === 1 ? [HOLE[0], HOLE[1], -260, 420] : [0, 1, 2, 3].map((j) => -440 + ((j * 247 + k * 131) % 900));
    for (const bx of ends) { x.strokeStyle = 'rgba(34,18,8,0.55)'; x.lineWidth = 2; x.beginPath(); x.moveTo(bx, strakeY(bx, k) - 1); x.lineTo(bx, strakeY(bx, k + 1) + 1); x.stroke(); }
  }
  // treenails
  for (let xx = -470; xx <= 470; xx += 62) for (let k = 0; k < 6; k++) {
    const y = (strakeY(xx, k) + strakeY(xx, k + 1)) / 2;
    x.fillStyle = 'rgba(40,22,10,0.55)'; x.beginPath(); x.arc(xx, y, 2.4, 0, TAU); x.fill();
    x.fillStyle = 'rgba(255,220,170,0.25)'; x.beginPath(); x.arc(xx - 0.8, y - 0.8, 1, 0, TAU); x.fill();
  }
  // the wale and a painted band under it
  x.fillStyle = '#4e321c'; x.beginPath(); for (let xx = -600; xx <= 600; xx += 10) x.lineTo(xx, sheerY(xx) - 20); for (let xx = 600; xx >= -600; xx -= 10) x.lineTo(xx, sheerY(xx) + 14); x.closePath(); x.fill();
  x.fillStyle = '#3c6a70'; x.beginPath(); for (let xx = -600; xx <= 600; xx += 10) x.lineTo(xx, sheerY(xx) + 14); for (let xx = 600; xx >= -600; xx -= 10) x.lineTo(xx, sheerY(xx) + 28); x.closePath(); x.fill();
  for (let i = 0; i < 160; i++) K.dab(x, -560 + K.rnd(i, 311) * 1120, 0, 30 + K.rnd(i, 312) * 60, 3, 0, '#5e8e90', 0.2, i, 2);
  lineF(x, (xx) => sheerY(xx) + 21 + 0 * xx, 'rgba(230,214,170,0.35)', 2);
  lineF(x, (xx) => sheerY(xx) + 1.5, 'rgba(255,226,180,0.5)', 2.5);
  lineF(x, (xx) => sheerY(xx) + 28, 'rgba(30,16,8,0.5)', 2);
  // the wet foot: darker, weed
  const gw = x.createLinearGradient(0, -24, 0, 8); gw.addColorStop(0, 'rgba(30,26,18,0)'); gw.addColorStop(1, 'rgba(24,26,16,0.7)');
  x.fillStyle = gw; x.fillRect(-600, -24, 1200, 40);
  for (let i = 0; i < 90; i++) { x.fillStyle = K.mix('#2e3a24', '#4a5430', K.rnd(i, 321)); x.globalAlpha = 0.6; x.beginPath(); x.ellipse(-460 + K.rnd(i, 322) * 920, 2 - Math.pow(K.rnd(i, 323), 2) * 16, 5 + K.rnd(i, 324) * 9, 2 + K.rnd(i, 325) * 2, 0, 0, TAU); x.fill(); }
  x.globalAlpha = 1;
  // the stem and the sternpost: dark timber edges
  x.strokeStyle = '#3a2414'; x.lineWidth = 9;
  x.beginPath(); x.moveTo(563, -251); x.quadraticCurveTo(548, -128, 468, 2); x.stroke();
  x.beginPath(); x.moveTo(-558, -240); x.quadraticCurveTo(-528, -120, -456, 2); x.stroke();
  x.restore();
  x.strokeStyle = 'rgba(40,22,10,0.55)'; x.lineWidth = 2; hullPath(x); x.stroke();
  return c;
}
function paintSailTex() {
  const [c, x] = K.mk(512, 512);
  x.fillStyle = '#f3e8cf'; x.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 520; i++) K.dab(x, K.rnd(i, 401) * 512, K.rnd(i, 402) * 512, 30 + K.rnd(i, 403) * 90, 3 + K.rnd(i, 404) * 8, Math.PI / 2 + (K.rnd(i, 405) - 0.5) * 0.1, K.rnd(i, 406) < 0.5 ? '#fffaf0' : '#c4aa82', 0.2, i, 3);
  for (let i = 0; i < 16; i++) { x.fillStyle = 'rgba(150,120,80,0.07)'; x.beginPath(); x.ellipse(K.rnd(i, 407) * 512, K.rnd(i, 408) * 512, 30 + K.rnd(i, 409) * 60, 20 + K.rnd(i, 410) * 40, 0, 0, TAU); x.fill(); }
  return c;
}
function sailShape(ctx, t, L, R, top, bot, full) {
  const b = (bot - top) * 0.07 * (0.3 + full), sb = (R - L) * 0.025 * full, fl = (1 - full) * (R - L) * 0.014 * Math.sin(t * 6.5);
  ctx.beginPath(); ctx.moveTo(L, top);
  ctx.quadraticCurveTo((L + R) / 2, top - 6, R, top);
  ctx.quadraticCurveTo(R + sb + fl, (top + bot) / 2, R - (R - L) * 0.02, bot);
  ctx.quadraticCurveTo((L + R) / 2 + fl, bot + b, L + (R - L) * 0.02, bot);
  ctx.quadraticCurveTo(L - sb - fl * 0.6, (top + bot) / 2, L, top); ctx.closePath();
  return b;
}
function drawSail(ctx, t, v, L, R, top, bot, full, lw = 3) {
  const base = tintC('#ece0c2', v), dark = tintC('#bfa882', v), lit = tintC('#fff7e6', v);
  ctx.save();
  const b = sailShape(ctx, t, L, R, top, bot, full);
  const g = ctx.createLinearGradient(L, 0, R, 0); g.addColorStop(0, dark); g.addColorStop(0.55 + 0.05 * Math.sin(t * 1.3), lit); g.addColorStop(1, base);
  ctx.fillStyle = g; ctx.fill();
  ctx.clip();
  ctx.globalAlpha = 0.4; ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(A.sailTex, L, top, R - L, bot - top + b); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
  ctx.strokeStyle = rgba('#7a603c', 0.22); ctx.lineWidth = lw * 0.6;
  for (let i = 1; i < 9; i++) { const xx = lerp(L, R, i / 9), bw = b * 0.8 * Math.sin((Math.PI * i) / 9); ctx.beginPath(); ctx.moveTo(xx, top); ctx.quadraticCurveTo(xx + bw * 0.2, (top + bot) / 2, xx, bot + bw); ctx.stroke(); }
  ctx.strokeStyle = rgba('#7a603c', 0.28); ctx.lineWidth = lw * 1.4;
  for (const f of [0.34, 0.67]) { const yy = lerp(top, bot, f); ctx.beginPath(); ctx.moveTo(L - 20, yy); ctx.quadraticCurveTo((L + R) / 2, yy + b * f, R + 20, yy); ctx.stroke(); }
  // a breath of wind across the belly (a moving soft light)
  const wx = lerp(L, R, ((t * 0.23) % 1.4) - 0.2);
  const gw = ctx.createLinearGradient(wx - (R - L) * 0.2, 0, wx + (R - L) * 0.2, 0); gw.addColorStop(0, 'rgba(255,250,235,0)'); gw.addColorStop(0.5, 'rgba(255,250,235,0.16)'); gw.addColorStop(1, 'rgba(255,250,235,0)');
  ctx.fillStyle = gw; ctx.fillRect(L - 40, top - 10, R - L + 80, bot - top + b + 20);
  const gy = ctx.createLinearGradient(0, top, 0, top + (bot - top) * 0.25); gy.addColorStop(0, 'rgba(60,40,20,0.35)'); gy.addColorStop(1, 'rgba(60,40,20,0)');
  ctx.fillStyle = gy; ctx.fillRect(L - 40, top - 10, R - L + 80, (bot - top) * 0.3);
  ctx.restore();
  ctx.save(); ctx.strokeStyle = rgba('#5a4428', 0.55); ctx.lineWidth = lw; sailShape(ctx, t, L, R, top, bot, full); ctx.stroke(); ctx.restore();
}
function rope(ctx, a, b, w, col, al = 0.85, sag = 0) {
  ctx.strokeStyle = rgba(col, al); ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a[0], a[1]);
  ctx.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + sag, b[0], b[1]); ctx.stroke();
}
// the ship at screen (X, Y) = middle of the waterline, scale s. o: {v, sail (fullness 0..1), speed (0..1), rock, hole (0..1),
// holeGlow (0..1: the lights inside seen through the hole), figs(ctx, at, s, v) drawn on the deck behind the near side}
function ship(ctx, t, X, Y, s, o = {}) {
  const v = o.v || tod('day'), full = o.sail ?? 1, sp = o.speed ?? 1, rk = o.rock ?? 1;
  const roll = rk * 0.013 * Math.sin(t * 0.83 + 1.3), hv = rk * 5 * s * Math.sin(t * 1.12);
  const cr = Math.cos(roll), sr = Math.sin(roll), Y0 = Y + hv;
  const at = (lx, ly) => [X + (lx * cr - ly * sr) * s, Y0 + (lx * sr + ly * cr) * s];
  const loc = () => { ctx.translate(X, Y0); ctx.rotate(roll); ctx.scale(s, s); };
  const rc = tintC('#3a2a1c', v), mast = tintC('#7a5232', v), mastD = tintC('#4e321c', v), lw = Math.max(0.7 / s, 2.2);
  ctx.save(); loc();
  // the hull's dark reflection on the water
  for (let k = 0; k < 7; k++) {
    const y = 6 + k * 9, wob = Math.sin(t * 2.2 + k * 1.7) * 10;
    ctx.fillStyle = rgba('#141010', 0.2 * (1 - k / 7)); ctx.fillRect(-450 + wob + k * 8, y, 900 - k * 30, 5);
  }
  // stays (in the middle plane, behind the sail)
  rope(ctx, [SHP.MX, SHP.MT + 6], [560, -250], lw, rc, 0.7);
  rope(ctx, [SHP.MX, SHP.MT + 6], [-556, -238], lw, rc, 0.7);
  // the mast and the yard
  ctx.fillStyle = mast; ctx.beginPath(); ctx.moveTo(SHP.MX - 10, deckY(SHP.MX)); ctx.lineTo(SHP.MX - 6, SHP.MT); ctx.lineTo(SHP.MX + 6, SHP.MT); ctx.lineTo(SHP.MX + 10, deckY(SHP.MX)); ctx.fill();
  ctx.fillStyle = mastD; ctx.fillRect(SHP.MX + 2, SHP.MT, 6, deckY(SHP.MX) - SHP.MT);
  ctx.fillStyle = mastD; ctx.fillRect(SHP.MX - 11, SHP.MT - 14, 22, 18);
  const L = -322, R = 392, top = -900, bot = lerp(-560, -352, full);
  drawSail(ctx, t, v, L, R, top, bot, full, 3);
  ctx.strokeStyle = mastD; ctx.lineWidth = 11; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-345, -902); ctx.quadraticCurveTo(30, -918, 410, -905); ctx.stroke();
  rope(ctx, [SHP.MX, SHP.MT], [-330, -902], lw * 0.8, rc, 0.6); rope(ctx, [SHP.MX, SHP.MT], [398, -905], lw * 0.8, rc, 0.6);
  // the sheets from the foot of the sail
  rope(ctx, [L + 14, bot], [-430, sheerY(-430)], lw, rc, 0.75, 10); rope(ctx, [R - 14, bot], [470, sheerY(470)], lw, rc, 0.75, 10);
  ctx.restore();
  if (o.figs) o.figs(ctx, at, s, v);
  ctx.save(); loc();
  ctx.save(); ctx.beginPath(); ctx.rect(-700, -420, 1400, 423); ctx.clip(); dv(ctx, A.hull, v, -SHP.OX, -SHP.OY); ctx.restore();
  // shrouds to the near rail (in front of the deck)
  rope(ctx, [SHP.MX, SHP.MT + 40], [-70, sheerY(-70) + 4], lw, rc, 0.8); rope(ctx, [SHP.MX, SHP.MT + 40], [140, sheerY(140) + 4], lw, rc, 0.8);
  // the hole (after the plank is out)
  if ((o.hole || 0) > 0.01) {
    ctx.save(); ctx.globalAlpha = o.hole;
    ctx.beginPath(); for (let xx = HOLE[0]; xx <= HOLE[1]; xx += 8) ctx.lineTo(xx, strakeY(xx, 2) + 1); for (let xx = HOLE[1]; xx >= HOLE[0]; xx -= 8) ctx.lineTo(xx, strakeY(xx, 1) - 1); ctx.closePath();
    ctx.fillStyle = '#120a05'; ctx.fill();
    if (o.holeGlow) { ctx.save(); ctx.clip(); K.glow(ctx, 150, -20, 90, '#b8f0c8', 0.5 * o.holeGlow); K.glow(ctx, 120, -20, 70, '#a8dcff', 0.35 * o.holeGlow); ctx.restore(); }
    ctx.strokeStyle = 'rgba(210,170,120,0.55)'; ctx.lineWidth = 2; ctx.beginPath(); for (let xx = HOLE[0]; xx <= HOLE[1]; xx += 8) ctx.lineTo(xx, strakeY(xx, 2) + 2); ctx.stroke();
    const lp = lap(t);
    if (lp > 0.05) { ctx.fillStyle = rgba('#ffffff', 0.7 * lp); for (let j = 0; j < 7; j++) { ctx.beginPath(); ctx.ellipse(110 + j * 13, -8 - lp * 14 * K.rnd(j, 331) - 4, 5, 2.5, 0, 0, TAU); ctx.fill(); } }
    ctx.restore();
  }
  // the steering oar on the stern quarter
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = mastD; ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(-446, sheerY(-446) - 28); ctx.lineTo(-596, 20); ctx.stroke();
  ctx.strokeStyle = mastD; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-446, sheerY(-446) - 26); ctx.lineTo(-398, sheerY(-398) - 34); ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.rect(-800, -10, 400, 120); ctx.clip(); ctx.globalAlpha = 0.45;
  ctx.fillStyle = mastD; ctx.translate(-604, 34); ctx.rotate(-0.83); ctx.beginPath(); ctx.ellipse(0, 0, 54, 15, 0, 0, TAU); ctx.fill(); ctx.restore();
  ctx.restore();
  // foam: along the waterline, the bow wave, streaks running aft
  const P = pal(v);
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = rgba(P.fx.foam, 0.75); ctx.lineWidth = 4;
  ctx.beginPath(); for (let xx = -456; xx <= 468; xx += 12) { const y = 3 + 2.5 * Math.sin(xx / 37 + t * 3.2); xx === -456 ? ctx.moveTo(xx, y) : ctx.lineTo(xx, y); } ctx.stroke();
  ctx.fillStyle = rgba(P.fx.foam, 0.7);
  for (let k = 0; k < 9; k++) {
    const a = k / 9, r = (4 + 8 * a) * (0.5 + sp), xx = 462 + a * 26 * sp - k * 9, yy = -2 - (1 - a) * 8 * sp + 2 * Math.sin(t * 5 + k);
    ctx.beginPath(); ctx.ellipse(xx, yy + 4, r * 1.6, r * 0.32, -0.15, 0, TAU); ctx.fill();
  }
  if (sp > 0.05) for (let j = 0; j < 16; j++) {
    const xx = 470 - ((t * 260 * sp + j * 61) % 940);
    ctx.fillStyle = rgba(P.fx.foam, 0.5 * sp * (0.5 + 0.5 * K.rnd(j, 341))); ctx.beginPath(); ctx.ellipse(xx, 6 + K.rnd(j, 342) * 10, 16 + 10 * K.rnd(j, 343), 2.6, 0, 0, TAU); ctx.fill();
  }
  ctx.restore();
  ctx.restore();
  return at;
}
// the crew at work on the ship (exterior views): S1 hauls a line aft of the mast, S2 coils rope forward, S3 steers
function crewWork(ctx, t, at, s, v, o = {}) {
  const hp = 140 * s, L = lightOf(v);
  if (hp < 14) return;
  const put = (lx, who, facing, pose) => { const [X, Y] = at(lx, deckY(lx)); K.figure(ctx, X, Y, hp, facing, pose, LOOK[who], L, { shadow: false }); };
  put(-440, 's3', -1, poseSteer(t));
  // the line S1 hauls runs up to the yard
  const [ax, ay] = at(-34, -890), [bx, by] = at(-38, deckY(-38) - 10);
  rope(ctx, [ax, ay], [bx, by], Math.max(1, 2 * s), tintC('#3a2a1c', v), 0.8);
  put(-66, 's1', 1, poseHaul(t));
  if (o.lights) o.lights(ctx);
  put(o.s2x ?? 404, 's2', -1, poseCoil(t + 0.7));
}
// a light figure standing on the ship's deck (local x), as seen from outside: the rail hides its foot
function onDeck(ctx, at, s, who, lx, t, o = {}) {
  const [X, Y] = at(lx, sheerY(lx) + 12);
  drop(ctx, who, X, Y, 0.62 * s, t, { pool: false, ...o });
}
// the wake: foam left on the water behind the stern (stage coords; the water stays where it was)
function wake(ctx, t, c, P, SX, s0, wl, t0) {
  K.emit(t, { rate: 10, life: 2.8, t0: t0 - 3, seed: 61 }, (k, age, u, r) => {
    const b = t - age, wx = SX(b) - 452 * s0 - age * 26 * s0, wy = wl + (6 + r(0) * 14 + age * 12) * s0;
    const [X, Y] = pt(c, wx, wy), rr = (10 + age * 26) * s0 * c.z;
    ctx.fillStyle = rgba(P.fx.foam, 0.5 * (1 - u)); ctx.beginPath(); ctx.ellipse(X, Y, rr * 1.8, rr * 0.28, 0, 0, TAU); ctx.fill();
  });
}

// ================================================================== painting (setup)
function paintHills(w, h, seed, c0, c1, { top = 0.3, amp = 0.55, cells = 5 } = {}) {
  const [c, x] = K.mk(w, h);
  const ry = (xx) => h * (top + amp * (1 - K.fbm1((xx / w) * cells, seed, 4, cells)));
  x.beginPath(); x.moveTo(0, h); for (let xx = 0; xx <= w; xx += 4) x.lineTo(xx, ry(xx)); x.lineTo(w, h); x.closePath();
  const g = x.createLinearGradient(0, h * top, 0, h); g.addColorStop(0, c0); g.addColorStop(1, c1);
  x.fillStyle = g; x.fill();
  x.save(); x.clip();
  for (let i = 0; i < 260; i++) {
    const cx = K.rnd(i, seed + 1) * w, cy = h * top + K.rnd(i, seed + 2) * h * (1 - top);
    for (const ox of [-w, 0, w]) K.dab(x, cx + ox, cy, 40 + K.rnd(i, seed + 3) * 120, 4 + K.rnd(i, seed + 4) * 8, 0, K.shade(K.mix(c0, c1, cy / h), (K.rnd(i, seed + 5) - 0.5) * 0.12), 0.3, i, 3);
  }
  x.restore();
  return c;
}
function paintSand() {
  const w = 1620, h = 1400, [c, x] = K.mk(w, h);
  const st = [[0, '#a08260'], [0.035, '#b4946c'], [0.075, '#d0b088'], [0.14, '#e4c89c'], [0.7, '#d6b080'], [1, '#c8a072']];
  const g = x.createLinearGradient(0, 0, 0, h); for (const [u, col] of st) g.addColorStop(u, col);
  x.fillStyle = g; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 1500; i++) {
    const cy = Math.pow(K.rnd(i, 3), 1.2) * h, cx = K.rnd(i, 4) * w, k = 0.4 + cy / h;
    const col = K.shade(K.stopsAt(st, cy / h + (K.rnd(i, 7) - 0.5) * 0.04), (K.rnd(i, 8) - 0.5) * 0.12);
    for (const ox of [-w, 0, w]) K.dab(x, cx + ox, cy, (30 + K.rnd(i, 5) * 140) * k, (3 + K.rnd(i, 6) * 9) * k, (K.rnd(i, 9) - 0.5) * 0.08, col, 0.18 + K.rnd(i, 10) * 0.3, i, 3);
  }
  x.lineCap = 'round';
  for (let i = 0; i < 170; i++) {
    const cy = 150 + K.rnd(i, 21) * (h - 160), cx = K.rnd(i, 22) * w, sc = 0.4 + cy / h, len = (40 + K.rnd(i, 23) * 120) * sc;
    x.strokeStyle = K.rnd(i, 24) < 0.5 ? 'rgba(255,240,215,0.38)' : 'rgba(120,90,60,0.22)'; x.lineWidth = 1.5 * sc + 1;
    for (const ox of [-w, 0, w]) { x.beginPath(); x.moveTo(cx + ox - len / 2, cy); x.quadraticCurveTo(cx + ox, cy - 6 * sc, cx + ox + len / 2, cy + 1); x.stroke(); }
  }
  for (let i = 0; i < 80; i++) {
    const cy = 60 + K.rnd(i, 31) * (h - 70), cx = K.rnd(i, 32) * w, sc = 0.5 + cy / h, r = (2 + K.rnd(i, 33) * 5) * sc;
    for (const ox of [-w, 0, w]) {
      if (K.rnd(i, 34) < 0.75) {
        x.fillStyle = K.mix('#8a7a68', '#d8ccb8', K.rnd(i, 35)); x.beginPath(); x.ellipse(cx + ox, cy, r * 1.4, r, K.rnd(i, 36), 0, TAU); x.fill();
        x.fillStyle = 'rgba(255,255,255,0.35)'; x.beginPath(); x.ellipse(cx + ox - r * 0.4, cy - r * 0.4, r * 0.5, r * 0.3, 0, 0, TAU); x.fill();
      } else {
        x.fillStyle = K.mix('#f4e4d0', '#e8c0a8', K.rnd(i, 37));
        x.beginPath(); x.moveTo(cx + ox, cy + r); x.arc(cx + ox, cy + r, r * 2.2, Math.PI * 1.15, Math.PI * 1.85); x.closePath(); x.fill();
      }
    }
  }
  for (let i = 0; i < 22; i++) {
    const cx = K.rnd(i, 41) * w, cy = 40 + K.rnd(i, 42) * 50;
    x.strokeStyle = K.mix('#3a3a20', '#6a5a2a', K.rnd(i, 43)); x.lineWidth = 3;
    for (const ox of [-w, 0, w]) { x.beginPath(); x.moveTo(cx + ox - 30, cy); for (let k = 1; k <= 6; k++) x.lineTo(cx + ox - 30 + k * 10, cy + Math.sin(k * 1.9 + i) * 4); x.stroke(); }
  }
  return c;
}
// on deck: the deck boards (stage y SK.DB..) and the far bulwark (inner face)
function paintDeck() {
  const w = 1680, h = 960, [c, x] = K.mk(w, h);
  const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#7e5a38'); g.addColorStop(0.25, '#a87c50'); g.addColorStop(1, '#94683e');
  x.fillStyle = g; x.fillRect(0, 0, w, h);
  const yb = (j) => h * Math.pow(j / 15, 1.55);
  for (let j = 0; j < 15; j++) {
    const y0 = yb(j), y1 = yb(j + 1), th = y1 - y0;
    for (let i = 0; i < 70; i++) K.dab(x, K.rnd(i + j * 70, 501) * w, y0 + K.rnd(i + j * 70, 502) * th, 60 + K.rnd(i, 503) * 220, Math.max(1.5, th * 0.12), 0, K.shade('#9a6e44', (K.rnd(i + j * 70, 504) - 0.5) * 0.3), 0.3, i, 3);
    for (let k = 0; k < 4; k++) { const bx = ((k * 431 + j * 257) % w); x.strokeStyle = 'rgba(40,22,10,0.5)'; x.lineWidth = 1.5 + th * 0.03; x.beginPath(); x.moveTo(bx, y0); x.lineTo(bx + th * 0.1, y1); x.stroke(); }
    x.strokeStyle = 'rgba(36,20,8,0.6)'; x.lineWidth = 1.5 + th * 0.05; x.beginPath(); x.moveTo(0, y1); x.lineTo(w, y1); x.stroke();
    x.strokeStyle = 'rgba(255,226,180,0.18)'; x.lineWidth = 1 + th * 0.03; x.beginPath(); x.moveTo(0, y1 + 2 + th * 0.04); x.lineTo(w, y1 + 2 + th * 0.04); x.stroke();
    for (let xx = 40; xx < w; xx += 160) { x.fillStyle = 'rgba(40,22,10,0.45)'; x.beginPath(); x.arc(xx + (j % 2) * 80, (y0 + y1) / 2, 1.5 + th * 0.04, 0, TAU); x.fill(); }
  }
  // worn middle, shade under the far bulwark
  const gw = x.createRadialGradient(w / 2, h * 0.35, 40, w / 2, h * 0.35, 700); gw.addColorStop(0, 'rgba(255,236,200,0.16)'); gw.addColorStop(1, 'rgba(255,236,200,0)');
  x.fillStyle = gw; x.fillRect(0, 0, w, h);
  const gs = x.createLinearGradient(0, 0, 0, 60); gs.addColorStop(0, 'rgba(30,18,8,0.55)'); gs.addColorStop(1, 'rgba(30,18,8,0)');
  x.fillStyle = gs; x.fillRect(0, 0, w, 60);
  return c;
}
function paintBulwark() {
  const w = 1680, h = 80, [c, x] = K.mk(w, h);
  const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#6e4a2c'); g.addColorStop(1, '#4e321c');
  x.fillStyle = g; x.fillRect(0, 14, w, h - 14);
  for (let i = 0; i < 300; i++) K.dab(x, K.rnd(i, 511) * w, 14 + K.rnd(i, 512) * (h - 14), 60 + K.rnd(i, 513) * 160, 3, 0, K.shade('#5e3e24', (K.rnd(i, 514) - 0.5) * 0.3), 0.3, i, 3);
  for (const y of [36, 56]) { x.strokeStyle = 'rgba(30,16,6,0.6)'; x.lineWidth = 2; x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); }
  for (let xx = 60; xx < w; xx += 150) { x.fillStyle = '#7a5434'; x.fillRect(xx, 10, 16, h - 10); x.fillStyle = 'rgba(255,226,180,0.2)'; x.fillRect(xx, 10, 4, h - 10); x.fillStyle = 'rgba(20,10,4,0.3)'; x.fillRect(xx + 16, 14, 5, h - 14); }
  x.fillStyle = '#9a7048'; x.fillRect(0, 0, w, 15);
  x.fillStyle = 'rgba(255,232,190,0.5)'; x.fillRect(0, 0, w, 3);
  x.fillStyle = 'rgba(30,16,6,0.45)'; x.fillRect(0, 14, w, 3);
  return c;
}
// inside the hull: the wall of planks and ribs (stage x -250..1330, y 0..1150), the floor, the plank that comes out
const HD = { FL: 1150, PL: [592, 858, 798, 932], RIBS: [20, 290, 560, 830, 1100], X0: -250 };
function paintHoldWall() {
  const w = 1580, h = HD.FL, [c, x] = K.mk(w, h);
  x.translate(-HD.X0, 0);
  const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#5a3c24'); g.addColorStop(0.5, '#6e4a2a'); g.addColorStop(1, '#4e341e');
  x.fillStyle = g; x.fillRect(HD.X0, 0, w, h);
  for (let b = 0; 118 + 74 * b < h; b++) {
    const y0 = 118 + 74 * b, y1 = Math.min(h, y0 + 74);
    x.fillStyle = K.shade('#6a4628', (K.rnd(b, 601) - 0.5) * 0.18); x.fillRect(HD.X0, y0, w, y1 - y0);
    for (let i = 0; i < 70; i++) K.dab(x, HD.X0 + K.rnd(i + b * 70, 602) * w, y0 + 6 + K.rnd(i + b * 70, 603) * (y1 - y0 - 12), 80 + K.rnd(i, 604) * 200, 3 + K.rnd(i, 605) * 4, (K.rnd(i, 606) - 0.5) * 0.02, K.shade('#6a4628', (K.rnd(i + b * 70, 607) - 0.5) * 0.35), 0.3, i, 3);
    x.strokeStyle = 'rgba(26,14,6,0.7)'; x.lineWidth = 3; x.beginPath(); x.moveTo(HD.X0, y0); x.lineTo(HD.X0 + w, y0); x.stroke();
    x.strokeStyle = 'rgba(255,220,170,0.14)'; x.lineWidth = 2; x.beginPath(); x.moveTo(HD.X0, y0 + 3); x.lineTo(HD.X0 + w, y0 + 3); x.stroke();
    if (b !== 10) for (let k = 0; k < 3; k++) { const bx = HD.X0 + ((k * 523 + b * 311) % w); x.strokeStyle = 'rgba(26,14,6,0.6)'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(bx, y0); x.lineTo(bx, y1); x.stroke(); }
  }
  // water stains low on the planks
  for (let i = 0; i < 40; i++) { x.fillStyle = 'rgba(30,20,12,0.12)'; x.beginPath(); x.ellipse(HD.X0 + K.rnd(i, 611) * w, h - 40 - K.rnd(i, 612) * 120, 40 + K.rnd(i, 613) * 90, 14 + K.rnd(i, 614) * 30, 0, 0, TAU); x.fill(); }
  // the ribs (frames)
  for (const rx of HD.RIBS.concat([-250, 1370])) {
    const gr = x.createLinearGradient(rx - 32, 0, rx + 32, 0); gr.addColorStop(0, '#7a5232'); gr.addColorStop(0.3, '#5a3a20'); gr.addColorStop(1, '#2e1c0e');
    x.fillStyle = gr; x.beginPath(); x.moveTo(rx - 32, 100); x.lineTo(rx + 32, 100); x.lineTo(rx + 36, h); x.lineTo(rx - 36, h); x.closePath(); x.fill();
    for (let i = 0; i < 40; i++) K.dab(x, rx + (K.rnd(i, 621) - 0.5) * 50, 110 + K.rnd(i, 622) * (h - 110), 60 + K.rnd(i, 623) * 120, 3, Math.PI / 2, K.shade('#4a2e18', (K.rnd(i, 624) - 0.5) * 0.4), 0.3, i, 3);
    for (let b = 0; 118 + 74 * b < h; b++) { x.fillStyle = 'rgba(20,10,4,0.6)'; x.beginPath(); x.arc(rx, 118 + 74 * b + 37, 3.5, 0, TAU); x.fill(); }
  }
  // the deck above: beams in shadow
  x.fillStyle = '#1e120a'; x.fillRect(HD.X0, 0, w, 100);
  for (let xx = HD.X0; xx < HD.X0 + w; xx += 140) { x.strokeStyle = 'rgba(70,46,26,0.6)'; x.lineWidth = 2; x.beginPath(); x.moveTo(xx, 0); x.lineTo(xx, 80); x.stroke(); }
  x.fillStyle = '#3a2616'; x.fillRect(HD.X0, 78, w, 42); x.fillStyle = 'rgba(255,220,170,0.1)'; x.fillRect(HD.X0, 112, w, 3);
  return c;
}
function paintHoldFloor() {
  const w = 1580, h = 850, [c, x] = K.mk(w, h);
  const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#4a3018'); g.addColorStop(0.2, '#6a4628'); g.addColorStop(1, '#7a5434');
  x.fillStyle = g; x.fillRect(0, 0, w, h);
  const yb = (j) => h * Math.pow(j / 11, 1.5);
  for (let j = 0; j < 11; j++) {
    const y0 = yb(j), y1 = yb(j + 1), th = y1 - y0;
    for (let i = 0; i < 50; i++) K.dab(x, K.rnd(i + j * 50, 631) * w, y0 + K.rnd(i + j * 50, 632) * th, 60 + K.rnd(i, 633) * 200, Math.max(1.5, th * 0.1), 0, K.shade('#6a4628', (K.rnd(i + j * 50, 634) - 0.5) * 0.3), 0.3, i, 3);
    x.strokeStyle = 'rgba(26,14,6,0.6)'; x.lineWidth = 1.5 + th * 0.04; x.beginPath(); x.moveTo(0, y1); x.lineTo(w, y1); x.stroke();
  }
  const gs = x.createLinearGradient(0, 0, 0, 70); gs.addColorStop(0, 'rgba(20,10,4,0.7)'); gs.addColorStop(1, 'rgba(20,10,4,0)');
  x.fillStyle = gs; x.fillRect(0, 0, w, 70);
  return c;
}
// outside, close at the waterline: the hull's planks (stage x -200..1300, y 220..1180); the plank that comes out
const HV = { TOP: 220, WL: 1000, PL: [400, 880, 700, 960], X0: -200, SK: -0.035 };
function paintHullClose() {
  const w = 1500, h = 960, [c, x] = K.mk(w, h);
  x.translate(-HV.X0, -HV.TOP);
  const g = x.createLinearGradient(0, 300, 0, 1180); g.addColorStop(0, '#a26e44'); g.addColorStop(0.6, '#865632'); g.addColorStop(1, '#4e3220');
  x.fillStyle = g; x.fillRect(HV.X0, 320, w, 860);
  for (let b = 0; 320 + 80 * b < 1180; b++) {
    const y0 = 320 + 80 * b, y1 = Math.min(1180, y0 + 80);
    x.fillStyle = K.shade(K.mix('#9a6a40', '#5a3a22', (y0 - 320) / 860), (K.rnd(b, 701) - 0.5) * 0.14); x.fillRect(HV.X0, y0, w, y1 - y0);
    for (let i = 0; i < 90; i++) K.dab(x, HV.X0 + K.rnd(i + b * 90, 702) * w, y0 + 5 + K.rnd(i + b * 90, 703) * 70, 90 + K.rnd(i, 704) * 260, 2 + K.rnd(i, 705) * 4, (K.rnd(i, 706) - 0.5) * 0.02, K.shade('#7a4e2c', (K.rnd(i + b * 90, 707) - 0.5) * 0.4), 0.28, i, 3);
    x.strokeStyle = 'rgba(28,14,6,0.75)'; x.lineWidth = 4; x.beginPath(); x.moveTo(HV.X0, y0); x.lineTo(HV.X0 + w, y0); x.stroke();
    x.strokeStyle = 'rgba(255,220,170,0.18)'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(HV.X0, y0 + 4); x.lineTo(HV.X0 + w, y0 + 4); x.stroke();
    const ends = b === 7 ? [HV.PL[0], HV.PL[2], 1150, -60] : [0, 1, 2].map((k) => HV.X0 + 120 + ((k * 557 + b * 263) % 1300));
    for (const bx of ends) { x.strokeStyle = 'rgba(28,14,6,0.7)'; x.lineWidth = 3.5; x.beginPath(); x.moveTo(bx, y0); x.lineTo(bx, y1); x.stroke(); x.strokeStyle = 'rgba(255,220,170,0.15)'; x.lineWidth = 2; x.beginPath(); x.moveTo(bx + 3, y0 + 3); x.lineTo(bx + 3, y1 - 2); x.stroke(); }
    for (let xx = HV.X0 + 50; xx < HV.X0 + w; xx += 110) for (const f of [0.3, 0.7]) {
      const yy = y0 + 80 * f; x.fillStyle = 'rgba(36,20,8,0.6)'; x.beginPath(); x.arc(xx + (b % 2) * 55, yy, 4, 0, TAU); x.fill();
      x.fillStyle = 'rgba(255,226,180,0.3)'; x.beginPath(); x.arc(xx + (b % 2) * 55 - 1.2, yy - 1.2, 1.6, 0, TAU); x.fill();
    }
  }
  // salt streaks and the wet foot with weed
  for (let i = 0; i < 70; i++) { x.strokeStyle = 'rgba(240,236,220,0.1)'; x.lineWidth = 2 + K.rnd(i, 711) * 3; const xx = HV.X0 + K.rnd(i, 712) * w, yy = 780 + K.rnd(i, 713) * 200; x.beginPath(); x.moveTo(xx, yy); x.lineTo(xx + 3, yy + 40 + K.rnd(i, 714) * 80); x.stroke(); }
  const gw = x.createLinearGradient(0, 960, 0, 1180); gw.addColorStop(0, 'rgba(24,26,16,0)'); gw.addColorStop(0.3, 'rgba(24,26,16,0.45)'); gw.addColorStop(1, 'rgba(16,18,10,0.8)');
  x.fillStyle = gw; x.fillRect(HV.X0, 960, w, 220);
  for (let i = 0; i < 160; i++) { x.fillStyle = K.mix('#2e3a24', '#56602e', K.rnd(i, 721)); x.globalAlpha = 0.6; x.beginPath(); x.ellipse(HV.X0 + K.rnd(i, 722) * w, 990 + Math.pow(K.rnd(i, 723), 0.7) * 180, 6 + K.rnd(i, 724) * 14, 3 + K.rnd(i, 725) * 4, 0, 0, TAU); x.fill(); }
  x.globalAlpha = 1;
  // the wale and the painted band at the top
  x.fillStyle = '#4e321c'; x.fillRect(HV.X0, 220, w, 52); x.fillStyle = 'rgba(255,226,180,0.45)'; x.fillRect(HV.X0, 222, w, 4);
  for (let i = 0; i < 80; i++) K.dab(x, HV.X0 + K.rnd(i, 731) * w, 246, 100 + K.rnd(i, 732) * 200, 6, 0, '#3a2414', 0.3, i, 3);
  x.fillStyle = '#3c6a70'; x.fillRect(HV.X0, 272, w, 48);
  for (let i = 0; i < 120; i++) K.dab(x, HV.X0 + K.rnd(i, 741) * w, 296, 60 + K.rnd(i, 742) * 140, 5, 0, '#5e8e90', 0.22, i, 3);
  x.fillStyle = 'rgba(230,214,170,0.3)'; x.fillRect(HV.X0, 292, w, 3);
  x.fillStyle = 'rgba(20,10,4,0.5)'; x.fillRect(HV.X0, 318, w, 4);
  return c;
}
function cut(src, sx, sy, w, h) { const [c, x] = K.mk(w, h); x.drawImage(src, sx, sy, w, h, 0, 0, w, h); return c; }
function paint() {
  A.sky = {};
  let sd = 3;
  for (const n in SKYP) {
    const P = SKYP[n];
    A.sky[n] = K.paintSky({ w: 1620, h: 1400, stops: P.stops, seed: (sd += 7), paint: 1, dabs: 1, jitter: 0.06, vary: 0.08,
      clouds: { y0: P.cl.y0, y1: P.cl.y1, cover: P.cl.cover, col: P.cl.col, lit: P.cl.lit, litBottom: P.cl.litBottom, sx: 520, sy: 90, alpha: 0.9 } });
  }
  A.hills = paintHills(1620, 120, 11, '#9aa2bc', '#b8b6c6', { top: 0.35, amp: 0.5 });
  A.sand = paintSand();
  A.hull = paintHull();
  A.sailTex = paintSailTex();
  A.deck = paintDeck();
  A.bulwark = paintBulwark();
  A.holdWall = paintHoldWall();
  A.holdFloor = paintHoldFloor();
  A.holdPlank = cut(A.holdWall, HD.PL[0] - HD.X0, HD.PL[1], HD.PL[2] - HD.PL[0], HD.PL[3] - HD.PL[1]);
  A.hullClose = paintHullClose();
  A.hullPlank = cut(A.hullClose, HV.PL[0] - HV.X0, HV.PL[1] - HV.TOP, HV.PL[2] - HV.PL[0], HV.PL[3] - HV.PL[1]);
}

// ================================================================== the sets (each draws the whole frame)
// ---------- the coast from the side (as mk_p1): sky, the sea (with the ship), the beach, grass in front
const SD = { HY: 790, WL: 1018, GK: 1114, GM: 1132 };
function coastSet(ctx, t, c, v, o = {}) {
  const P = pal(v), cS = par(c, 0.12), hy = pt(cS, 0, SD.HY)[1], wl = pt(c, 0, SD.WL)[1], ox = (c.fx - 540) * c.z;
  reset(ctx);
  skyV(ctx, v, { y: hy + 110 - 1400, drift: ox * 0.03 + t * 5 });
  if (o.sky) o.sky(ctx, hy, P);
  { const ch = par(c, 0.05); ctx.save(); setCam(ctx, ch); tile(ctx, A.hills, v, -400, SD.HY - A.hills.height + 6, ch); ctx.restore(); }
  hazeBand(ctx, hy, 34, P.A.haze, 0.5);
  gulls(ctx, t, { n: 4, y: hy - 420, seed: 9, ox: ox * 0.25, a: 0.5, col: '#3e4258' });
  sea(ctx, t, P.A, { hy, y1: wl + 40, ox, zs: c.z, seed: 5, rows: 20 });
  if (o.sea) o.sea(ctx, P, hy, wl);
  ctx.save(); setCam(ctx, c); tile(ctx, A.sand, v, 0, SD.WL - 12, c); ctx.restore();
  wash(ctx, t, { y0: wl, P: P.A, foam: P.fx.foam, amp: 20 * c.z, ox, z: c.z });
  if (o.prints) { ctx.save(); setCam(ctx, c); o.prints(ctx, P); ctx.restore(); }
  if (o.figs) o.figs(ctx, P);
  tufts(ctx, t, par(c, 1.35), v, { y: 1330, seed: 41 });
  if (o.after) o.after(ctx, P);
  reset(ctx);
}
// ---------- the open sea from the side: sky, a faint far coast, the sea, the ship
const SS = { HY: 760, WL: 1000 };
function seaSet(ctx, t, c, v, o = {}) {
  const P = pal(v), cS = par(c, 0.08), hy = pt(cS, 0, SS.HY)[1], ox = (c.fx - 540) * c.z;
  reset(ctx);
  skyV(ctx, v, { y: hy + 110 - 1400, drift: ox * 0.02 + t * 6 });
  { const ch = par(c, 0.03); ctx.save(); setCam(ctx, ch); ctx.globalAlpha = 0.55; tile(ctx, A.hills, v, -300, SS.HY - A.hills.height + 6, ch); ctx.restore(); }
  hazeBand(ctx, hy, 30, P.A.haze, 0.55);
  gulls(ctx, t, { n: 5, y: hy - 560, seed: 17, ox: ox * 0.3, a: 0.55, col: '#3e4258', sc: 1.1 });
  sea(ctx, t, P.A, { hy, y1: H + 40, gy1: H, ox, zs: c.z * 0.9, seed: 7, rows: 30, drift: 6 });
  if (o.ship) o.ship(ctx, P, hy);
  reset(ctx);
}
// ---------- on deck, looking across to the far rail: the sea beyond rocks; the sail above; mast, ropes, the crew
const SK = { HY: 700, RT: 975, DB: 1040, GY: 1150, MX: 250 };
function deckSet(ctx, t, c, v, o = {}) {
  const P = pal(v), roll = 0.017 * Math.sin(t * 0.83 + 1.3), hv = 11 * Math.sin(t * 1.12);
  reset(ctx);
  ctx.fillStyle = K.mix(SKYP[v.a].stops[2][1], SKYP[v.b].stops[2][1], v.u); ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(540, 980); ctx.rotate(-roll); ctx.translate(-540, -980 + hv);
  const cS = par(c, 0.1), hy = pt(cS, 0, SK.HY)[1], ox = (c.fx - 540) * c.z + t * 150;
  skyV(ctx, v, { y: hy + 120 - 1400, drift: t * 8 });
  hazeBand(ctx, hy, 30, P.A.haze, 0.5);
  gulls(ctx, t, { n: 4, y: hy - 330, seed: 23, a: 0.55, col: '#3e4258', sc: 1.3, sp0: 30 });
  sea(ctx, t, P.A, { hy, y1: pt(c, 0, SK.DB)[1] + 60, ox, zs: c.z, seed: 11, rows: 22, drift: 0, x0: -100, x1: W + 100 });
  ctx.restore();
  const rc = tintC('#3a2a1c', v), mast = tintC('#7a5232', v), mastD = tintC('#4e321c', v);
  ctx.save(); setCam(ctx, c);
  // the sail overhead (its foot), shrouds and sheets down to the far rail
  drawSail(ctx, t, v, -330, 830, -760, 380, o.sail ?? 1, 4);
  rope(ctx, [-320, 380], [-120, SK.RT], 3, rc, 0.8, 20); rope(ctx, [820, 392], [1010, SK.RT], 3, rc, 0.8, 20);
  rope(ctx, [SK.MX, -200], [70, SK.RT], 3.5, rc, 0.85); rope(ctx, [SK.MX, -200], [440, SK.RT], 3.5, rc, 0.85);
  rope(ctx, [SK.MX, -200], [-60, SK.RT], 3, rc, 0.7);
  dv(ctx, A.bulwark, v, -300, SK.RT - 14);
  dv(ctx, A.deck, v, -300, SK.DB);
  // the mast (in front of the far rail)
  const mb = 1102, gm = ctx.createLinearGradient(SK.MX - 24, 0, SK.MX + 24, 0); gm.addColorStop(0, K.shade(mast, 0.15)); gm.addColorStop(0.45, mast); gm.addColorStop(1, mastD);
  ctx.fillStyle = 'rgba(30,18,8,0.35)'; ctx.beginPath(); ctx.ellipse(SK.MX + 10, mb + 4, 52, 10, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = gm; ctx.beginPath(); ctx.moveTo(SK.MX - 24, mb); ctx.lineTo(SK.MX - 19, -300); ctx.lineTo(SK.MX + 19, -300); ctx.lineTo(SK.MX + 24, mb); ctx.closePath(); ctx.fill();
  ctx.fillStyle = mastD; ctx.fillRect(SK.MX - 30, mb - 26, 60, 26);
  for (const y of [560, 760]) { ctx.fillStyle = rgba('#2a1a0c', 0.5); ctx.fillRect(SK.MX - 22, y, 44, 9); }
  // the line S1 hauls: marks on it run down with each pull
  ctx.save(); ctx.strokeStyle = rc; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(222, -300); ctx.lineTo(222, 1078); ctx.stroke();
  ctx.setLineDash([10, 34]); ctx.lineDashOffset = -t * 60; ctx.strokeStyle = rgba('#d8c09a', 0.5); ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
  ctx.restore();
  // the crew (behind the two lights) and the lights
  const Lf = lightOf(v), man = (x, y, hp, f, pose, who) => { const [X, Y] = pt(c, x, y); K.figure(ctx, X, Y, hp * c.z, f, pose, LOOK[who], Lf, { shadowA: 0.35 }); };
  { // the tiller in S3's hands, from the stern (off the left of the frame)
    ctx.save(); setCam(ctx, c); ctx.strokeStyle = mastD; ctx.lineWidth = 13; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-260, 935); ctx.lineTo(-6, 925); ctx.stroke(); ctx.restore();
  }
  man(40, 1070, 244, -1, poseSteer(t), 's3');
  man(168, 1086, 250, 1, poseHaul(t), 's1');
  { // the coil of rope S2 is laying down
    ctx.save(); setCam(ctx, c); ctx.strokeStyle = tintC('#8a6a40', v); ctx.lineWidth = 5;
    for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.ellipse(928, 1076 - k * 3, 46 - k * 6, 13 - k * 1.5, 0, 0, TAU); ctx.stroke(); }
    ctx.restore();
  }
  man(990, 1064, 236, -1, poseCoil(t), 's2');
  if (o.figs) o.figs(ctx, P);
  reset(ctx);
}
// ---------- inside the hull: the wall of planks, the ribs, the floor; lit by the two lights (and the hole, once open)
function holdSet(ctx, t, c, o = {}) {
  const st = o.plank || {};
  reset(ctx);
  ctx.save(); setCam(ctx, c);
  ctx.drawImage(A.holdWall, HD.X0, 0);
  ctx.drawImage(A.holdFloor, HD.X0, HD.FL);
  const [x0, y0, x1, y1] = HD.PL, pw = x1 - x0, ph = y1 - y0;
  if (st.out > 0 || st.gone) {
    // through the slot: the sea outside, its level rising and falling
    ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, pw, ph); ctx.clip();
    const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#cfe4f2'); g.addColorStop(1, '#f2f0e4'); ctx.fillStyle = g; ctx.fillRect(x0, y0, pw, ph);
    const lvl = y0 + 44 + 7 * Math.sin(t * 1.6) + 4 * Math.sin(t * 2.7 + 1) + 34 * lap(t);
    ctx.fillStyle = '#2f6e98'; ctx.beginPath(); ctx.moveTo(x0, y1 + 2);
    for (let xx = x0; xx <= x1; xx += 8) ctx.lineTo(xx, lvl + 4 * Math.sin(xx / 22 + t * 4));
    ctx.lineTo(x1, y1 + 2); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 3; ctx.beginPath(); for (let xx = x0; xx <= x1; xx += 8) ctx.lineTo(xx, lvl + 4 * Math.sin(xx / 22 + t * 4)); ctx.stroke();
    for (let j = 0; j < 6; j++) { const xx = x1 - ((t * 140 + j * 47) % (pw + 40)) + 20; ctx.strokeStyle = 'rgba(220,240,255,0.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(xx, lvl + 12 + j * 3); ctx.lineTo(xx + 18, lvl + 12 + j * 3); ctx.stroke(); }
    ctx.restore();
  }
  if (!st.gone) {
    const o2 = st.out || 0, sc = 1 - 0.07 * o2;
    ctx.save(); ctx.translate((x0 + x1) / 2 + (st.jolt || 0), (y0 + y1) / 2 + (st.jolt || 0) * 0.4); ctx.scale(sc, sc);
    ctx.drawImage(A.holdPlank, -pw / 2, -ph / 2);
    if (o2 > 0) { ctx.fillStyle = rgba('#000000', 0.45 * o2); ctx.fillRect(-pw / 2, -ph / 2, pw, ph); }
    ctx.restore();
    if ((st.touch || 0) > 0.01) {
      ctx.save(); ctx.strokeStyle = rgba('#c8ffd4', 0.5 * st.touch); ctx.lineWidth = 2; ctx.strokeRect(x0 + 1, y0 + 1, pw - 2, ph - 2);
      for (let k = 0; k < 5; k++) K.glow(ctx, lerp(x0, x1, k / 4), y1, 50, '#9ae6aa', 0.35 * st.touch);
      K.glow(ctx, (x0 + x1) / 2, y0, 60, '#9ae6aa', 0.25 * st.touch); ctx.restore();
    }
  } else {
    ctx.strokeStyle = 'rgba(24,12,4,0.95)'; ctx.lineWidth = 6; ctx.strokeRect(x0, y0, pw, ph);
    ctx.strokeStyle = 'rgba(210,170,120,0.45)'; ctx.lineWidth = 2; ctx.strokeRect(x0 + 4, y0 + 4, pw - 8, ph - 8);
  }
  // the water coming in: a trickle over the sill down the wall, a small spreading puddle
  const age = t - T.pop;
  if (st.gone && age > 0) {
    const lp = lap(t), fx = 744;
    ctx.save(); ctx.lineCap = 'round';
    for (const [dx, wd] of [[0, 6 + 10 * lp], [46, 3 + 6 * lp]]) {
      ctx.strokeStyle = rgba('#c8e2f6', 0.72); ctx.lineWidth = wd;
      ctx.beginPath(); for (let y = y1; y <= HD.FL + 14; y += 10) { const xx = fx + dx + 5 * Math.sin(y / 40 + t * 2) * ((y - y1) / 220); y === y1 ? ctx.moveTo(xx, y) : ctx.lineTo(xx, y); } ctx.stroke();
      ctx.setLineDash([14, 30]); ctx.lineDashOffset = -t * 320; ctx.strokeStyle = rgba('#ffffff', 0.7); ctx.lineWidth = Math.max(1.5, wd * 0.4); ctx.stroke(); ctx.setLineDash([]);
    }
    // the sill: a lip of water spilling over
    ctx.fillStyle = rgba('#d8ecff', 0.35 + 0.4 * lp); ctx.beginPath(); ctx.ellipse(fx + 20, y1 + 2, 40 + 30 * lp, 4, 0, 0, TAU); ctx.fill();
    for (let j = 0; j < 5; j++) { const u = ((t * 1.6 + j / 5) % 1); ctx.fillStyle = rgba('#e6f4ff', 0.7 * (1 - u)); ctx.beginPath(); ctx.arc(fx + 14 + 30 * K.rnd(j, 801), y1 + u * (HD.FL - y1), 3, 0, TAU); ctx.fill(); }
    const rx = 30 + 220 * (1 - Math.exp(-age / 7)), cx = 770, cy = HD.FL + 30;
    const gp = ctx.createRadialGradient(cx, cy, 0, cx, cy, rx); gp.addColorStop(0, 'rgba(150,190,220,0.5)'); gp.addColorStop(0.8, 'rgba(120,160,200,0.35)'); gp.addColorStop(1, 'rgba(120,160,200,0)');
    ctx.fillStyle = gp; ctx.beginPath(); ctx.ellipse(cx, cy, rx, rx * 0.17, 0, 0, TAU); ctx.fill();
    for (let r = 0; r < 3; r++) { const u = ((t * 0.9 + r / 3) % 1); ctx.strokeStyle = rgba('#e6f4ff', 0.5 * (1 - u)); ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(fx + 4, HD.FL + 16, 10 + u * rx * 0.6, (10 + u * rx * 0.6) * 0.18, 0, 0, TAU); ctx.stroke(); }
    ctx.fillStyle = rgba('#ffffff', 0.25); ctx.beginPath(); ctx.ellipse(cx + rx * 0.2, cy - 2, rx * 0.5, 2.5, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
  ctx.restore();
  // light map: dim ambient + the two lights + daylight through the hole
  reset(BX3); BX3.fillStyle = '#62524c'; BX3.fillRect(0, 0, W, H);
  for (const L of o.lights || []) { const [X, Y] = pt(c, L.x, HD.FL - 90); K.glow(BX3, X, Y, 640 * c.z, '#fff0d8', 0.55 + 0.3 * (L.flare || 0)); K.glow(BX3, X, Y, 420 * c.z, KIND[L.who][2], 0.5 + 0.4 * (L.flare || 0)); }
  const hOpen = st.gone ? 1 : (st.out || 0) * 0.5;
  if (hOpen > 0) { const [X, Y] = pt(c, (x0 + x1) / 2, (y0 + y1) / 2); K.glow(BX3, X, Y, 520 * c.z, '#e8f4ff', 0.8 * hOpen); const [Xf, Yf] = pt(c, 760, HD.FL + 40); K.glow(BX3, Xf, Yf, 420 * c.z, '#dceeff', 0.45 * hOpen, 'lighter', 0.3); }
  if (st.touch) { const [X, Y] = pt(c, (x0 + x1) / 2, (y0 + y1) / 2); K.glow(BX3, X, Y, 260 * c.z, '#c8ffd0', 0.6 * st.touch); }
  ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(BUF3, 0, 0); ctx.globalCompositeOperation = 'source-over';
  if (hOpen > 0) { const [X, Y] = pt(c, (x0 + x1) / 2, (y0 + y1) / 2); K.glow(ctx, X, Y, 200 * c.z, '#eaf6ff', 0.3 * hOpen); }
  if (o.figs) o.figs(ctx);
  K.motes(ctx, t, { n: 22, y0: 300, y1: 1150, col: '#ffe8c8', a: 0.25, r: [1, 2.4], rise: 8, seed: 31 });
  reset(ctx);
}
// ---------- outside, close at the waterline: the planks, the plank coming out and floating away, the hole, the sea
function hullSet(ctx, t, c, o = {}) {
  const v = tod('day'), P = pal(v), st = o.plank || {};
  reset(ctx);
  skyV(ctx, v, { y: -380, h: 1400, drift: t * 8 });
  ctx.save(); setCam(ctx, c); ctx.transform(1, HV.SK, 0, 1, 0, -HV.SK * 540);
  // shrouds and a sheet going up from the gunwale
  const rc = tintC('#3a2a1c', v);
  rope(ctx, [380, 226], [700, -500], 5, rc, 0.85); rope(ctx, [980, 226], [700, -500], 5, rc, 0.85); rope(ctx, [-120, 226], [200, -500], 4, rc, 0.6);
  ctx.drawImage(A.hullClose, HV.X0, HV.TOP);
  const [x0, y0, x1, y1] = HV.PL, pw = x1 - x0, ph = y1 - y0;
  const out = t >= T.pop;
  if (out) {
    ctx.fillStyle = '#0e0804'; ctx.fillRect(x0, y0, pw, ph);
    const gi = ctx.createLinearGradient(0, y0, 0, y0 + 26); gi.addColorStop(0, 'rgba(0,0,0,0.8)'); gi.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = gi; ctx.fillRect(x0, y0, pw, 26);
    ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, pw, ph); ctx.clip();
    K.glow(ctx, (x0 + x1) / 2 + 40, (y0 + y1) / 2 + 14, 190, '#9ae6aa', 0.9); K.glow(ctx, (x0 + x1) / 2 - 80, (y0 + y1) / 2 + 14, 150, '#8fd0f5', 0.55);
    ctx.restore();
    // the cut edges of the planks round the hole
    ctx.fillStyle = 'rgba(214,170,116,0.8)'; ctx.fillRect(x0, y1 - 6, pw, 6); ctx.fillRect(x1 - 6, y0, 6, ph);
    ctx.strokeStyle = 'rgba(20,10,4,0.9)'; ctx.lineWidth = 3; ctx.strokeRect(x0, y0, pw, ph);
  } else {
    // the plank in its place: the green light seeps through its seams (al-Khidr's light inside touching it)
    const seep = pr(t, T.pop - 0.4, T.pop - 0.05), j = seep > 0 ? Math.sin(t * 60) * 1.5 * seep : 0;
    ctx.fillStyle = '#0e0804'; ctx.fillRect(x0, y0, pw, ph);
    ctx.drawImage(A.hullPlank, x0 + j, y0 + j * 0.5);
    if (seep > 0) { ctx.strokeStyle = rgba('#d0ffdc', 0.9 * seep); ctx.lineWidth = 3; ctx.strokeRect(x0, y0, pw, ph); for (let k = 0; k < 4; k++) K.glow(ctx, lerp(x0, x1, k / 3), k % 2 ? y0 : y1, 60, '#9ae6aa', 0.4 * seep); }
  }
  ctx.restore();
  // the plank: pushed out, it falls and floats away on the water (stage coords, no skew)
  const pos = plankPath(t);
  const drawPlank = () => {
    if (!pos) return;
    const [X, Y] = pt(c, pos.x, pos.y);
    ctx.save(); ctx.translate(X, Y); ctx.rotate(pos.r); ctx.scale(pos.s * c.z, pos.s * c.z);
    ctx.drawImage(A.hullPlank, -pw / 2, -ph / 2);
    ctx.fillStyle = 'rgba(200,160,110,0.85)'; ctx.fillRect(-pw / 2, ph / 2 - 6, pw, 8);
    ctx.restore();
  };
  if (pos && !pos.float) drawPlank();
  // the sea in front: its edge laps the hull (higher now and then, up over the sill of the hole)
  const wlS = pt(c, 0, HV.WL)[1], hx = pt(c, (x0 + x1) / 2, 0)[0], lp = out ? lap(t) : 0;
  const edge = (X) => wlS + (9 * Math.sin(X / 85 - t * 3.1) + 5 * Math.sin(X / 33 + t * 4.3)) * c.z - lp * 58 * c.z * Math.exp(-Math.pow((X - hx) / 240, 2));
  const P2 = { ...P.A, far: K.mix(P.A.near, P.A.far, 0.35) };
  ctx.save(); ctx.beginPath(); ctx.moveTo(-20, H + 20); for (let X = -20; X <= W + 20; X += 12) ctx.lineTo(X, edge(X)); ctx.lineTo(W + 20, H + 20); ctx.closePath(); ctx.clip();
  sea(ctx, t, P2, { hy: wlS - 30, y1: H + 40, gy1: H, ox: t * 260, zs: c.z * 2.2, rows: 16, seed: 21, drift: 0 });
  ctx.fillStyle = rgba('#1a120c', 0.28); ctx.fillRect(0, wlS - 20, W, 60 * c.z);
  ctx.restore();
  if (pos && pos.float) {
    drawPlank();
    // the water over its lower part
    const [X, Y] = pt(c, pos.x, pos.y);
    ctx.fillStyle = rgba(P2.near, 0.55); ctx.fillRect(X - pw * 0.6 * c.z, Y + 6 * c.z, pw * 1.2 * c.z, 40 * c.z);
    ctx.strokeStyle = rgba('#ffffff', 0.7); ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(X, Y + 8 * c.z, pw * 0.56 * c.z, 9 * c.z, pos.r, 0, TAU); ctx.stroke();
  }
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = rgba('#ffffff', 0.85); ctx.lineWidth = 4; ctx.beginPath(); for (let X = -20; X <= W + 20; X += 12) (X === -20 ? ctx.moveTo(X, edge(X)) : ctx.lineTo(X, edge(X))); ctx.stroke();
  for (let j = 0; j < 30; j++) { const X = W + 40 - ((t * 230 + j * 47) % (W + 80)); ctx.fillStyle = rgba('#ffffff', 0.6 * K.rnd(j, 811)); ctx.beginPath(); ctx.ellipse(X, edge(X) + 6 + K.rnd(j, 812) * 18, 12 + 10 * K.rnd(j, 813), 3, 0, 0, TAU); ctx.fill(); }
  if (lp > 0.1) for (let j = 0; j < 12; j++) { ctx.fillStyle = rgba('#ffffff', 0.75 * lp); ctx.beginPath(); ctx.arc(hx + (K.rnd(j, 821) - 0.5) * 300 * c.z, edge(hx) - lp * 40 * K.rnd(j, 822) * c.z, (3 + 4 * K.rnd(j, 823)) * c.z, 0, TAU); ctx.fill(); }
  ctx.restore();
  if (pos) splash(ctx, ...pt(c, pos.lx, HV.WL + 40), t - T.land, 1.2 * c.z, '#ffffff');
  reset(ctx);
}
function plankPath(t) {
  if (t < T.pop) return null;
  const cx = (HV.PL[0] + HV.PL[2]) / 2, cy = (HV.PL[1] + HV.PL[3]) / 2;
  if (t < T.land) { const u = pr(t, T.pop, T.land); return { x: cx - 50 * u, y: cy + 150 * u * u, r: -0.3 * u, s: 1 + 0.12 * Math.sin(Math.PI * u), float: false, lx: cx - 50 }; }
  const a = t - T.land;
  return { x: cx - 50 - 170 * a, y: HV.WL + 46 + 6 * Math.sin(t * 2.3), r: -0.06 + 0.05 * Math.sin(t * 1.7), s: 1.04, float: true, lx: cx - 50 };
}

// ================================================================== the shots
// cover: dawn on the shore; the two walk on the wet sand; the ship out on the sea (the title is drawn over the calm sky)
function sCover(ctx, t) {
  const c = camK(t, [[0, C(560, 1012, 1.12)], [4.6, C(586, 1008, 1.17)]]);
  const k = walkAt(t, 470, 0, 60, 60), m = walkAt(t, 290, 0, 60, 60);
  coastSet(ctx, t, c, tod('dawn'), {
    sky: (x, hy) => { K.glow(x, 860, hy + 4, 440, '#ffcf98', 0.32, 'lighter', 0.3); K.glow(x, 860, hy + 2, 170, '#fff0d0', 0.22, 'lighter', 0.25); },
    sea: (x, P, hy, wl) => ship(x, t, pt(par(c, 0.45), 790 + 16 * t, 0)[0], lerp(hy, wl, 0.47), 0.27, { v: tod('dawn'), sail: 0.95, speed: 0.6, figs: (x2, at, s, v) => crewWork(x2, t, at, s, v) }),
    prints: (x, P) => { printsOf(x, k, SD.GK, 0.93, P, { kFrom: -40 }); printsOf(x, m, SD.GM, 0.96, P, { kFrom: -40 }); },
    figs: (x) => {
      drop(x, 'X', ...pt(c, k.x, SD.GK), 0.93 * c.z, t, { ph: k.ph, hop: 0.7, dir: 1 });
      drop(x, 'M', ...pt(c, m.x, SD.GM), 0.96 * c.z, t, { ph: m.ph, hop: 0.7, dir: 1 });
    },
    after: () => {
      ctx.save(); ctx.lineCap = 'round';
      for (const [bx, by, sd, dir] of [[-10, 1950, 71, 1], [1090, 1960, 72, -1]]) for (let j = 0; j < 12; j++) {
        const l = 220 + K.rnd(j, sd) * 220, lean = dir * (0.2 + 0.5 * K.rnd(j, sd + 1)) + 0.06 * Math.sin(t * 1.2 + j * 0.7 + sd), dx = (j - 6) * 9;
        blade(ctx, bx + dx, by, bx + dx + lean * l * 0.3, by - l * 0.6, bx + dx + lean * l, by - l, 7 + K.rnd(j, sd + 2) * 7, j % 3 ? '#4e4a30' : '#7a6e3e');
      }
      ctx.restore();
    },
  });
}
// «فانطلقا يمشيان على الساحل، فمرت بهما سفينة»: tracking along the coast; the camera pulls back as the ship passes by
const WS = { v: 150, step: 75 };
function sShore(ctx, t) {
  const t0 = T.hook + 0.15, k = walkAt(t, 600, t0, WS.v, WS.step), m = walkAt(t, 410, t0 + 0.12, WS.v, WS.step);
  const u = ss(t, T.c[1] - 0.6, T.c[1] + 1.4);
  const c = C(lerp(k.x - 90, k.x + 30, u), lerp(1010, 984, u), lerp(1.1, 0.88, u), 540, 960);
  const sp = pr(t, T.c[1] - 0.6, T.ce[1] + 0.6), shX = lerp(-460, 700, oc(sp));
  coastSet(ctx, t, c, tod('morning'), {
    sea: (x, P, hy, wl) => { if (t > T.c[1] - 0.8) ship(x, t, shX, lerp(hy, wl, 0.5), lerp(0.36, 0.42, sp) * c.z / 0.95, { v: tod('morning'), sail: 1, speed: 1 - 0.6 * sp, figs: (x2, at, s, v) => crewWork(x2, t, at, s, v) }); },
    prints: (x, P) => { printsOf(x, k, SD.GK, 0.93, P); printsOf(x, m, SD.GM, 0.96, P); },
    figs: (x) => {
      drop(x, 'X', ...pt(c, k.x, SD.GK), 0.93 * c.z, t, { ph: k.ph, hop: 1, dir: 1 });
      drop(x, 'M', ...pt(c, m.x, SD.GM), 0.96 * c.z, t, { ph: m.ph, hop: 1, dir: 1 });
    },
  });
}
// «فطلبا من أهلها أن يركبا معهم»: the ship stopped in the shallows; the two lean towards it; its people welcome them
function sAsk(ctx, t) {
  const t0 = T.c[2], c = camK(t, [[t0 - 0.4, C(520, 1000, 1.0)], [T.c[3] + 0.3, C(498, 994, 1.08)]]);
  const k = walker(t, { t0: t0 - 1.6, t1: t0 + 0.4, x0: arriveX0(300, 110, t0 - 1.6, t0 + 0.4), v: 110, step: 70 });
  const m = walker(t, { t0: t0 - 1.5, t1: t0 + 0.65, x0: arriveX0(135, 110, t0 - 1.5, t0 + 0.65), v: 110, step: 70 });
  const go = ss(t, T.ce[2] - 0.1, T.c[3] + 0.4);       // they go towards the ship
  const askK = hump(t, t0 + 0.4, t0 + 0.9, t0 + 2.2, t0 + 2.9), askM = hump(t, t0 + 0.8, t0 + 1.3, t0 + 2.3, t0 + 3.0);
  const tb = t0 + 1.2, te = T.ce[2] + 0.5;
  coastSet(ctx, t, c, tod('morning'), {
    sea: (x, P, hy, wl) => {
      const cp = par(c, 0.85);
      ship(x, t, pt(cp, 790, 0)[0], lerp(hy, wl, 0.8), 1.04 * cp.z, { v: tod('morning'), sail: 0.3, speed: 0.08, rock: 0.6, figs: (x2, at, s, v) => {
        const L = lightOf(v), hp = 140 * s, put = (lx, who, pose) => { const [X, Y] = at(lx, deckY(lx)); K.figure(x2, X, Y, hp, -1, pose, LOOK[who], L, { shadow: false }); };
        put(-430, 's3', poseSteer(t)); put(-292, 's1', poseBeckon(t, tb, te)); put(-160, 's2', poseGreet(t, tb + 0.4, te - 0.1));
      } });
    },
    prints: (x, P) => { printsOf(x, k, SD.GK, 0.93, P, { kFrom: -12 }); printsOf(x, m, SD.GM, 0.96, P, { kFrom: -12 }); },
    figs: (x) => {
      drop(x, 'X', ...pt(c, k.x + 70 * go, SD.GK), 0.93 * c.z, t, { ph: k.hop > 0 ? k.ph : go > 0.01 ? go * 2.4 : null, hop: Math.max(k.hop, go > 0.01 && go < 0.99 ? 1 : 0), dir: 1, lean: 0.12 * askK, flare: 0.25 * askK });
      drop(x, 'M', ...pt(c, m.x + 70 * go, SD.GM), 0.96 * c.z, t, { ph: m.hop > 0 ? m.ph : go > 0.01 ? go * 2.4 + 0.5 : null, hop: Math.max(m.hop, go > 0.01 && go < 0.99 ? 1 : 0), dir: 1, lean: 0.09 * askM, flare: 0.18 * askM });
    },
  });
}
// the ship at sea, sailing right: stage x of its middle at time t
const sxAt = (t, x0, ta, v) => x0 + v * (t - ta);
function shipShot(ctx, t, c, v, { SX, s0, t0, sail = 1, hole = 0, holeGlow = 0, lights = null, s2x }) {
  seaSet(ctx, t, c, v, {
    ship: (x, P) => {
      wake(x, t, c, P, SX, s0, SS.WL, t0);
      const [X, Y] = pt(c, SX(t), SS.WL);
      ship(x, t, X, Y, s0 * c.z, { v, sail, speed: 1, hole, holeGlow, figs: (x2, at, s, vv) => crewWork(x2, t, at, s, vv, { s2x, lights: lights ? (x3) => lights(x3, at, s) : null }) });
    },
  });
}
// «فلما ركبا»: under full sail, the two on board
function sAboard(ctx, t) {
  const t0 = T.c[3], SX = (tt) => sxAt(tt, 400, t0, 150);
  const c = camK(t, [[t0 - 0.4, C(SX(t0 - 0.4) + 70, 900, 0.92)], [T.c[4], C(SX(T.c[4]) + 50, 905, 0.98)]]);
  shipShot(ctx, t, c, tod('morning'), { SX, s0: 0.9, t0, sail: lerp(0.4, 1, ss(t, t0 - 0.3, t0 + 0.9)),
    lights: (x, at, s) => { onDeck(x, at, s, 'M', 150, t); onDeck(x, at, s, 'X', 285, t); } });
}
// «قلع الخضر لوحا»: inside; al-Khidr's light goes to the plank and touches it; it works loose
function holdLights(t, phase) {
  const kx = phase === 'touch' ? lerp(560, 695, ss(t, T.c[4] - 0.1, T.c[4] + 0.5)) : 640;
  let mx = 330;
  if (phase !== 'touch') mx = lerp(300, 450, ss(t, T.c[5] + 0.8, T.c[5] + 1.7));
  return { kx, mx };
}
function plankState(t) {
  const touch = hump(t, T.touch - 0.2, T.touch + 0.2, T.pop + 0.1, T.pop + 0.4);
  const jolt = [0, 0.3, 0.6].reduce((a, d) => a + 3 * Math.sin((t - T.touch - 0.1 - d) * 40) * hump(t, T.touch + 0.1 + d, T.touch + 0.12 + d, T.touch + 0.2 + d, T.touch + 0.25 + d), 0);
  return { touch, jolt, out: pr(t, T.pop - 0.4, T.pop), gone: t >= T.pop };
}
function sTouch(ctx, t) {
  const c = camK(t, [[T.c[4] - 0.3, C(600, 1000, 1.04)], [T.pop, C(668, 990, 1.2)]]);
  const { kx, mx } = holdLights(t, 'touch'), rise = ss(t, T.touch - 0.3, T.touch);
  holdSet(ctx, t, c, {
    plank: plankState(t), lights: [{ x: mx, who: 'M' }, { x: kx, who: 'X', flare: 0.4 * rise }],
    figs: (x) => {
      drop(x, 'M', ...pt(c, mx, HD.FL + 6), 1.2 * c.z, t, {});
      drop(x, 'X', ...pt(c, kx, HD.FL), 1.2 * c.z, t, { ph: kx < 690 ? (kx - 560) / 45 : null, hop: 1, dir: 1, lift: 26 * rise, lean: 0.06 * rise, flare: 0.35 * rise });
    },
  });
}
// «من السفينة فخرقها»: outside at the waterline; the plank comes out and floats away; the sea laps into the small hole
function sPlank(ctx, t) {
  const c = camK(t, [[T.pop - 0.3, C(560, 940, 1.0)], [T.land + 0.2, C(536, 962, 1.06)], [T.c[5] + 0.3, C(520, 966, 1.08)]]);
  hullSet(ctx, t, c, {});
}
// «فقال له موسى: أخرقت السفينة»: inside; the water trickles in; Musa's light flares and turns to al-Khidr
function sObject(ctx, t) {
  const c = camK(t, [[T.c[5] - 0.3, C(540, 1005, 1.0)], [T.c[7], C(586, 998, 1.12)]]);
  const { kx, mx } = holdLights(t, 'object');
  const fl = Math.max(hump(t, T.c[5], T.c[5] + 0.3, T.c[5] + 0.9, T.c[5] + 1.5), 0.8 * hump(t, T.c[6], T.c[6] + 0.3, T.ce[6], T.ce[6] + 0.5));
  const turn = pr(t, T.c[5] + 0.45, T.c[5] + 0.95), lean = 0.1 * ss(t, T.c[6] - 0.2, T.c[6] + 0.3);
  holdSet(ctx, t, c, {
    plank: { gone: true }, lights: [{ x: mx, who: 'M', flare: fl }, { x: kx, who: 'X' }],
    figs: (x) => {
      drop(x, 'X', ...pt(c, kx, HD.FL), 1.2 * c.z, t, {});
      drop(x, 'M', ...pt(c, mx, HD.FL + 6), 1.2 * c.z, t, { flare: fl, sx: 1 - 0.45 * Math.sin(Math.PI * turn), lean, ph: mx > 302 && mx < 448 ? (mx - 300) / 45 : null, hop: 0.8, dir: 1 });
    },
  });
}
// «لتغرق أهلها»: on deck, the ship's people at work, calm
function sSailors(ctx, t) {
  const t0 = T.c[7], c = camK(t, [[t0 - 0.4, C(330, 930, 1.22)], [T.c[8] + 0.4, C(430, 936, 1.28)]]);
  deckSet(ctx, t, c, tod('day'), {});
}
// «وقد حملونا بغير أجر»: outside; the ship sails on carrying them; the small hole at the waterline (the lights inside)
function sCarry(ctx, t) {
  const t0 = T.c[8], SX = (tt) => sxAt(tt, 600, t0, 150);
  const c = camK(t, [[t0 - 0.4, C(SX(t0 - 0.4) + 110, 960, 1.0)], [T.c[9], C(SX(T.c[9]) - 30, 962, 1.04)]]);
  shipShot(ctx, t, c, tod('day'), { SX, s0: 1.12, t0, hole: 1, holeGlow: 1 });
}
// «لقد فعلت أمرا منكرا»: inside, closer; Musa's light flares strongly; al-Khidr's stays calm
function sFlare(ctx, t) {
  const t0 = T.c[9], c = camK(t, [[t0 - 0.3, C(580, 1000, 1.22)], [T.r + 0.3, C(578, 995, 1.38)]]);
  const fl = hump(t, t0, t0 + 0.35, T.ce[9] - 0.2, T.ce[9] + 0.5);
  holdSet(ctx, t, c, {
    plank: { gone: true }, lights: [{ x: 450, who: 'M', flare: fl }, { x: 640, who: 'X' }],
    figs: (x) => {
      drop(x, 'X', ...pt(c, 640, HD.FL), 1.2 * c.z, t, {});
      drop(x, 'M', ...pt(c, 450, HD.FL + 6), 1.2 * c.z, t, { flare: fl, lean: 0.1 + 0.06 * fl, lift: 10 * fl });
    },
  });
}
// the two on deck at the rail, facing each other (Musa left, al-Khidr right)
function railFigs(x, c, t, { kSpeak = 0, mDip = 0, mSpeak = 0 } = {}) {
  drop(x, 'X', ...pt(c, 742, SK.GY - 8), 1.15 * c.z, t, { lean: -0.1 * kSpeak, flare: 0.35 * kSpeak, toward: -1 });
  drop(x, 'M', ...pt(c, 462, SK.GY), 1.15 * c.z, t, { dip: mDip, toward: 1, flare: 0.25 * mSpeak, lean: 0.04 * mSpeak });
}
const speakAt = (t, ws) => Math.max(0, ...ws.map((s) => hump(t, s - 0.1, s + 0.25, s + 0.6, s + 1.1)));
// 18:72 «قال ألم أقل إنك»: wide on deck
function sRail1(ctx, t) {
  const c = camK(t, [[T.r - 0.6, C(612, 958, 1.0)], [T.w(T.q1, 4) + 0.3, C(590, 962, 1.07)]]);
  const ks = speakAt(t, [T.w(T.q1, 0), T.w(T.q1, 2)]);
  deckSet(ctx, t, c, tod('day'), { figs: (x) => railFigs(x, c, t, { kSpeak: ks }) });
}
// «لن تستطيع معي صبرا»: closer two-shot
function sRail2(ctx, t) {
  const c = camK(t, [[T.w(T.q1, 4) - 0.3, C(604, 992, 1.26)], [T.w(T.q2, 0), C(600, 996, 1.36)]]);
  const ks = 0.8 * speakAt(t, [T.w(T.q1, 5), T.w(T.q1, 7)]);
  deckSet(ctx, t, c, tod('day'), { figs: (x) => railFigs(x, c, t, { kSpeak: ks }) });
}
// 18:73 «قال لا تؤاخذني بما نسيت»: close on Musa; his light dips low
function sMusa(ctx, t) {
  const c = camK(t, [[T.w(T.q2, 0) - 0.2, C(500, 1014, 1.55)], [T.w(T.q2, 5) + 0.4, C(508, 1016, 1.64)]]);
  const dip = ss(t, T.w(T.q2, 2) - 0.1, T.w(T.q2, 2) + 0.7), sp = 0.7 * speakAt(t, [T.w(T.q2, 0)]);
  deckSet(ctx, t, c, tod('day'), { figs: (x) => railFigs(x, c, t, { mDip: dip, mSpeak: sp }) });
}
// «ولا ترهقني من أمري عسرا»: the camera rises off the deck; the ship sails on, the day turning golden
function sCrane(ctx, t) {
  const t0 = T.w(T.q2, 5), SX = (tt) => sxAt(tt, 0, t0, 150), s0 = 0.9;
  const c = camK(t, [[t0 - 0.4, C(SX(t0 - 0.4) + 195, 862, 1.75)], [T.out - 0.6, C(SX(T.out - 0.6) + 70, 822, 0.64)]]);
  const dip = 1 - 0.55 * ss(t, T.w(T.q2, 9), T.tl[1].end + 0.4);
  shipShot(ctx, t, c, todAt(t, [[t0, 'day'], [T.out, 'gold']]), { SX, s0, t0, hole: 1,
    lights: (x, at, s) => { onDeck(x, at, s, 'M', 150, t, { dip, toward: 1 }); onDeck(x, at, s, 'X', 285, t, { toward: -1 }); } });
}
// end: the ship sailing on in golden light
function sEnd(ctx, t) {
  const t0 = T.out - 0.9, SX = (tt) => sxAt(tt, 0, t0, 150);
  const c = camK(t, [[t0 - 0.5, C(SX(t0 - 0.5) + 160, 800, 0.56)], [T.dur, C(SX(t0 - 0.5) + 160 + 95 * (T.dur - t0 + 0.5), 806, 0.52)]]);
  shipShot(ctx, t, c, tod('gold'), { SX, s0: 0.9, t0, hole: 1,
    lights: (x, at, s) => { onDeck(x, at, s, 'M', 150, t, { dip: 0.4, toward: 1 }); onDeck(x, at, s, 'X', 285, t, { toward: -1 }); } });
}

// ================================================================== timing + transitions
function times() {
  const tl = D.story.timeline, n = D.narration[0], [q1, q2] = D.quran;
  const nf = (f) => n.start + f * (n.end - n.start), w = (q, i) => q.words[Math.min(i, q.words.length - 1)].s;
  Object.assign(T, { tl, n, q1, q2, w, hook: K.card('hook').end, out: K.card('outro').start, dur: D.duration });
  // the narrator's clauses: starts and ends measured on the voice (seconds of its 22.85 s), as fractions of its length
  const VL = 22.848;
  T.c = [0, 2.84, 4.73, 8.13, 9.55, 13.09, 15.12, 16.8, 18.32, 20.78].map((s) => nf(s / VL));
  T.ce = [2.29, 4.35, 7.38, 9.18, 12.63, 14.47, 16.3, 18.11, 20.07, 22.58].map((s) => nf(s / VL));
  T.touch = lerp(T.c[4], T.ce[4], 0.18);   // «قلع»
  T.pop = lerp(T.c[4], T.ce[4], 0.6);      // «لوحا من السفينة»
  T.land = T.pop + 0.4;
  T.r = tl[1].start;
}
function shots() {
  const { w, q1, q2 } = T;
  SH = [
    { t: 0, f: sCover },
    { t: T.hook + 0.15, f: sShore, tr: 'dissolve', d: 0.8 },
    { t: T.c[2] - 0.12, f: sAsk, tr: 'dissolve', d: 0.6 },
    { t: T.c[3] - 0.1, f: sAboard, tr: 'whip', d: 0.45 },
    { t: T.c[4] - 0.2, f: sTouch, tr: 'dissolve', d: 0.5 },
    { t: T.pop - 0.25, f: sPlank, tr: 'cut' },
    { t: T.c[5] - 0.15, f: sObject, tr: 'cut' },
    { t: T.c[7] - 0.15, f: sSailors, tr: 'dissolve', d: 0.5 },
    { t: T.c[8] - 0.12, f: sCarry, tr: 'dissolve', d: 0.5 },
    { t: T.c[9] - 0.2, f: sFlare, tr: 'dissolve', d: 0.4 },
    { t: T.r - 0.2, f: sRail1, tr: 'dissolve', d: 0.8 },
    { t: w(q1, 4), f: sRail2, tr: 'dissolve', d: 0.5 },
    { t: w(q2, 0) - 0.1, f: sMusa, tr: 'cut' },
    { t: w(q2, 5), f: sCrane, tr: 'dissolve', d: 0.8 },
    { t: T.out - 0.9, f: sEnd, tr: 'dissolve', d: 1.0 },
  ];
}
function clearBuf(x) { reset(x); x.clearRect(0, 0, W, H); }
function run(ctx, s, t) { reset(ctx); s.f(ctx, t); reset(ctx); }
function trans(ctx, t, a, b, u) {
  const type = b.tr;
  if (type === 'dissolve') {
    run(ctx, a, t); clearBuf(BX1); run(BX1, b, t);
    ctx.globalAlpha = io(u); ctx.drawImage(BUF1, 0, 0); ctx.globalAlpha = 1;
  } else if (type === 'whip') {
    clearBuf(BX1); run(BX1, a, t); clearBuf(BX2); run(BX2, b, t);
    const dir = b.dir || 1, e = io(u), off = -dir * e * W;
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
    for (let k = 0; k < 5; k++) {
      const sm = (k - 2) * 30 * Math.sin(Math.PI * u);
      ctx.globalAlpha = k === 2 ? 1 : 0.26;
      ctx.drawImage(BUF1, off + sm, 0); ctx.drawImage(BUF2, off + dir * W + sm, 0);
    }
    ctx.globalAlpha = 1;
  } else run(ctx, u < 0.5 ? a : b, t);
}
function draw(ctx, t) {
  let i = SH.length - 1;
  while (i > 0 && t < SH[i].t) i--;
  const cur = SH[i], nxt = SH[i + 1];
  if (nxt && nxt.d && t > nxt.t - nxt.d / 2) return trans(ctx, t, cur, nxt, pr(t, nxt.t - nxt.d / 2, nxt.t + nxt.d / 2));
  if (i > 0 && cur.d && t < cur.t + cur.d / 2) return trans(ctx, t, SH[i - 1], cur, pr(t, cur.t - cur.d / 2, cur.t + cur.d / 2));
  run(ctx, cur, t);
}
function setup(k, d) {
  K = k; D = d;
  [BUF1, BX1] = K.mk(W, H); [BUF2, BX2] = K.mk(W, H); [BUF3, BX3] = K.mk(W, H);
  times(); paint(); shots();
}

export default {
  style: 'story', setup, draw,
  hookRegion: { top: 250, bottom: 700 }, hookBias: 0.15,
  endRegion: { top: 220, bottom: 1180 }, endBias: 0.2,
  scrim: 0.36, vignette: 0.42, grain: 0.04,
};
