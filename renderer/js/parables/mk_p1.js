// mk_p1 «رحلة ملتقى البحرين» (قصص الأنبياء · موسى والخضر · الجزء ١): Al-Kahf 18:60-64 as a short cartoon FILM (style
// "story", full screen). Only the picture is drawn here: the core draws the cover title, the narrator's subtitles (Al-Muyassar
// slices), the recited verse (ad-Dussary, API word text and times), the brand and the end card. Every time below comes from
// render_data (story.timeline, narration, quran word times, cards), so a retimed voice keeps the film in sync; the narrator's
// clauses are placed by fractions of the narration's length (measured on the voice: pauses after each comma).
//
// SHOTS (built in shots(); t = render_data times of this cut)
//   cover   0-3.7    the junction of the two seas at dawn (two water colours, a seam of foam, the rock on the point of the
//                    sand spit); the two travellers walk up the spit; calm sky under the title
//   18:60 (recited) «لا أبرح حتى أبلغ مجمع البحرين أو أمضي حقبا»
//   coast   3.7-     tracking shot along a coast, morning: Musa leads, Yusha' follows carrying the basket; footprints
//   dunes   w«أبرح»  time-lapse over the dunes: the sun crosses the sky, the shadows of the dunes turn, cloud shadows race
//   ridge   w«البحرين» the two on a dune crest: dusk -> night (stars, moon) -> dawn (time passing: «حقبا»)
//   18:61 (narrated)
//   hurry   «وجدا في السير»            low fast tracking shot, sand kicked up
//   reveal  «فلما وصلا ملتقى البحرين»   crane up over a dune crest: the junction, the two seas, the rock
//   rock    «جلسا عند صخرة»            at the rock: they arrive and sit; Yusha' sets the basket down
//   basket  «ونسيا حوتهما ... وحمله يوشع في مكتل»  close on the basket with the fish in it; the two resting behind
//   leap    «فإذا الحوت يصبح حيا وينحدر في البحر»   match cut closer: the fish stirs, leaps out into the sea
//   path    «ويتخذ له فيه طريقا مفتوحا»  high shot: the fish's way stays open in the sea, a channel; pull back
//   18:62 (recited) «فلما جاوزا قال لفتاه آتنا غداءنا لقد لقينا من سفرنا هذا نصبا»
//   pass    «فلما جاوزا»               they walk on past the rock (golden afternoon), the channel behind them
//   lapse   «قال لفتاه آتنا»           time-lapse on a long coast: sunset, night, morning
//   stop    «غداءنا لقد لقينا»         morning: they slow down and stop; the basket is set down; they sit, tired
//   empty   «من سفرنا هذا نصبا»        the camera rises over the basket: it is empty
//   18:63 (narrated)
//   talk    «قال له خادمه»             the two by the empty basket; Yusha' turns to Musa
//   FLASHBACK (sepia memory; the light figures keep their colours) «أتذكر حين لجأنا إلى الصخرة ...»: the rock, the basket,
//           the two resting, the fish leaping, the open way in the sea
//   back    «وكان أمره مما يعجب منه»    back to the present: Musa rises
//   18:64 (recited) «قال ذلك ما كنا نبغ فارتدا على آثارهما قصصا»
//   turn    «ذلك ما كنا نبغ»           looking back along the beach: their footprints run back to the far point; they turn
//                                    and walk away along them
//   return  «فارتدا على آثارهما قصصا»   whip pan (leftwards: the way back): they walk back stepping in their own prints
//   end     outro                      calm wide shot of the rock at the junction, golden light
//
// PICTURE RULES: Musa (peace be upon him) is never a human figure: only the blue labelled light figure (K.lightFigure
// 'prophet'); Yusha' bin Nun only the green labelled light figure ('honored'); no limbs, faces or bodies; no other person and
// no boat. Nothing for Allah: no light or rays from the sky, no sign; the sun is an ordinary small sun, shown only in the
// day-crossing time-lapse. Nothing of the unseen (the narration's mention of Satan is not drawn). No violence. The fish is an
// ordinary fish; its way in the sea is an open channel in the water, no glow. No text here except the two name labels given
// to K.lightFigure. Every frame is a pure function of t (K.rnd noise only).
const W = 1080, H = 1920, TAU = Math.PI * 2;
let K, D, BUF1, BX1, BUF2, BX2, BUF3, BX3, SH = [];
const A = {}, T = {};
const MUSA = ['موسى', 'عليه السلام'], YUSHA = ['يوشع', 'بن نون'];

// ------------------------------------------------------------------ small maths
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, u) => a + (b - a) * u;
const pr = (t, a, b) => (b <= a ? (t >= a ? 1 : 0) : cl((t - a) / (b - a)));
const io = (x) => -(Math.cos(Math.PI * cl(x)) - 1) / 2;
const ss = (t, a, b) => io(pr(t, a, b));
const oc = (x) => 1 - Math.pow(1 - cl(x), 3);
const hump = (t, a, b, c, d) => ss(t, a, b) * (1 - ss(t, c, d));
function kf(t, fr) {
  if (t <= fr[0][0]) return fr[0][1];
  for (let i = 0; i < fr.length - 1; i++) {
    if (t <= fr[i + 1][0]) {
      const u = io(pr(t, fr[i][0], fr[i + 1][0])), a = fr[i][1], b = fr[i + 1][1];
      return Array.isArray(a) ? a.map((v, j) => lerp(v, b[j], u)) : lerp(a, b, u);
    }
  }
  return fr[fr.length - 1][1];
}
const rgba = (h, a) => K.rgba(h, a);
// distance walked (in seconds at full speed) on a trapezoid speed profile t0..t1 with ramps r; .f = current speed (0..1)
function ramp(t, t0, t1, r = 0.3) {
  if (t <= t0) return { d: 0, f: 0 };
  const TT = t1 - t0, rr = Math.min(r, TT / 2), x = Math.min(t, t1) - t0;
  if (x < rr) return { d: (x * x) / (2 * rr), f: t < t1 ? x / rr : 0 };
  if (x < TT - rr) return { d: rr / 2 + (x - rr), f: 1 };
  const y = TT - x;
  return { d: TT - rr - (y * y) / (2 * rr), f: t < t1 ? y / rr : 0 };
}
// a walker: from x0 at t0, speed v (signed px/s), step length `step`; returns x, walk phase (steps), hop strength
const arriveX0 = (x1, v, t0, t1, r = 0.3) => x1 - v * (t1 - t0 - Math.min(r, (t1 - t0) / 2));
function walker(t, { t0, t1 = 1e9, x0, v, step, r = 0.3 }) {
  const R = ramp(t, t0, t1, r), d = v * R.d;
  return { x: x0 + d, ph: Math.abs(d) / step, hop: R.f, d, dir: Math.sign(v) || 1, x0, step };
}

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
const shake = (c, t, a) => (a > 0 ? C(c.fx + Math.sin(t * 61) * a, c.fy + Math.cos(t * 53) * a, c.z, c.sx, c.sy) : c);

// ------------------------------------------------------------------ times of day
const SKYP = {
  dawn: { stops: [[0, '#16204e'], [0.34, '#2f4482'], [0.6, '#7a6aa0'], [0.78, '#e89a80'], [0.9, '#ffbd84'], [1, '#ffe0a0']], cl: { y0: 0.7, y1: 0.95, col: '#5e5488', lit: '#ffbe8a', litBottom: 0.95, cover: 0.4 } },
  morning: { stops: [[0, '#5a92c8'], [0.48, '#90badd'], [0.8, '#dce6e2'], [1, '#f6e4c4']], cl: { y0: 0.28, y1: 0.86, col: '#b6cae2', lit: '#fff8ea', litBottom: 0.7, cover: 0.42 } },
  day: { stops: [[0, '#3c7ec6'], [0.5, '#72aadc'], [0.85, '#c2ddef'], [1, '#e8f2f0']], cl: { y0: 0.22, y1: 0.82, col: '#cddff0', lit: '#ffffff', litBottom: 0.6, cover: 0.46 } },
  gold: { stops: [[0, '#4e72a6'], [0.42, '#9aaec6'], [0.74, '#e9c898'], [1, '#f9d49c']], cl: { y0: 0.25, y1: 0.86, col: '#a9a3b9', lit: '#ffe2b0', litBottom: 0.85, cover: 0.45 } },
  sunset: { stops: [[0, '#2b376b'], [0.34, '#6b598a'], [0.62, '#d9846a'], [0.86, '#f5ad68'], [1, '#ffd08a']], cl: { y0: 0.28, y1: 0.86, col: '#5d4a72', lit: '#ffb07a', litBottom: 0.95, cover: 0.5 } },
  night: { stops: [[0, '#060b20'], [0.5, '#0f1c44'], [0.85, '#1d305f'], [1, '#2a3d70']], cl: { y0: 0.3, y1: 0.8, col: '#18234c', lit: '#3d4a78', litBottom: 0.5, cover: 0.3 } },
};
// the two seas: A deep blue, B green (their meeting line is the seam)
const SEA_A = {
  dawn: { far: '#f6c08c', near: '#173a88', crest: '#ffe2c4', glint: '#fff4dc', haze: '#ffc896' },
  morning: { far: '#8cb2cc', near: '#28648f', crest: '#eef6fa', glint: '#fff6e0', haze: '#f2e6d0' },
  day: { far: '#78acd4', near: '#1b5a8d', crest: '#f4f9fc', glint: '#ffffff', haze: '#e4eef0' },
  gold: { far: '#ccbb9e', near: '#28587c', crest: '#fbe9cc', glint: '#fff0c8', haze: '#f5d8a8' },
  sunset: { far: '#e2a07c', near: '#323864', crest: '#ffd4a2', glint: '#ffe2aa', haze: '#f2ac7c' },
  night: { far: '#2a3a6a', near: '#08112c', crest: '#6d83bc', glint: '#dfe6ff', haze: '#33457a' },
};
const SEA_B = {
  dawn: { far: '#eed29a', near: '#056e6a', crest: '#f2f6dc', glint: '#fff4dc', haze: '#fcca96' },
  morning: { far: '#9ccdc0', near: '#1f8274', crest: '#effaf2', glint: '#fff6e0', haze: '#eef0dc' },
  day: { far: '#92d4c4', near: '#178a7a', crest: '#f2fbf6', glint: '#ffffff', haze: '#e4f2ec' },
  gold: { far: '#c8c69e', near: '#24786a', crest: '#f8f0cc', glint: '#fff0c8', haze: '#f2dcaa' },
  sunset: { far: '#d8aa84', near: '#2c4a5c', crest: '#ffdcb0', glint: '#ffe2aa', haze: '#f0b080' },
  night: { far: '#2a4466', near: '#081a26', crest: '#6d9cbc', glint: '#dfe6ff', haze: '#33507a' },
};
const FX = {
  dawn: { foam: '#fff0e6', print: '#6a4a52', lip: '#f6d2bc', shadow: '#2a1e34', dust: '#ffd8c0' },
  morning: { foam: '#fffaf0', print: '#7a5a3c', lip: '#fff0d8', shadow: '#2a2418', dust: '#fff0d0' },
  day: { foam: '#ffffff', print: '#7a5a38', lip: '#fff4e0', shadow: '#2a2418', dust: '#fff6e0' },
  gold: { foam: '#fff2d8', print: '#6a4628', lip: '#ffe2b0', shadow: '#2a1a10', dust: '#ffe0a0' },
  sunset: { foam: '#ffdcc0', print: '#4a2a30', lip: '#ffc8a0', shadow: '#1a0c1c', dust: '#ffc8a0' },
  night: { foam: '#a8b8e8', print: '#0c1028', lip: '#4a5a90', shadow: '#03050f', dust: '#a0b0e0' },
};
// pre-painted canvases get a tinted variant per time of day (made on first use): [multiply colour, a, lift colour, lift a]
const TINT = { dawn: ['#e8a88e', 0.3, '#ffc48a', 0.1], morning: ['#f4e4ce', 0.14, '#fff4e0', 0.03], day: null,
  gold: ['#eaa46c', 0.42, '#ffb868', 0.07], sunset: ['#b46a80', 0.6, '#ff9a58', 0.05], night: ['#1e2756', 0.84, '#40508e', 0.03] };
const tod = (name) => ({ a: name, b: name, u: 0 });
function todAt(t, fr) {
  if (t <= fr[0][0]) return tod(fr[0][1]);
  for (let i = 0; i < fr.length - 1; i++) if (t <= fr[i + 1][0]) return { a: fr[i][1], b: fr[i + 1][1], u: io(pr(t, fr[i][0], fr[i + 1][0])) };
  return tod(fr[fr.length - 1][1]);
}
const wOf = (v, n) => (v.a === n ? 1 - v.u : 0) + (v.b === n ? v.u : 0);
function mixO(a, b, u) { if (u <= 0.001 || a === b) return a; const o = {}; for (const k in a) o[k] = K.mix(a[k], b[k], u); return o; }
const pal = (v) => ({ A: mixO(SEA_A[v.a], SEA_A[v.b], v.u), B: mixO(SEA_B[v.a], SEA_B[v.b], v.u), fx: mixO(FX[v.a], FX[v.b], v.u), v });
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
// a horizontally tiled pre-painted layer under the camera c (ctx already under setCam(c))
function tile(ctx, img, v, x0, y, c, w = img.width, h = img.height) {
  const a = inv(c, 0, 0)[0], b = inv(c, W, 0)[0];
  for (let k = Math.floor((a - x0) / w); k <= Math.floor((b - x0) / w); k++) dv(ctx, img, v, x0 + k * w, y, w + 1, h);
}
function skyV(ctx, v, { y = -400, h = 1400, drift = 0 } = {}) {
  K.drawSky(ctx, [A.sky[v.a]], 0, { drift, y, h });
  if (v.u > 0.003 && v.b !== v.a) { ctx.save(); ctx.globalAlpha = v.u; K.drawSky(ctx, [A.sky[v.b]], 0, { drift, y, h }); ctx.restore(); }
}
function nightSky(ctx, t, v, hy, { moonX = 250, moonY = 330 } = {}) {
  const n = wOf(v, 'night');
  if (n <= 0.02) return;
  K.stars(ctx, t, { n: 170, y0: 20, y1: hy - 40, a: n, seed: 7 });
  K.moon(ctx, moonX, moonY, 34, n, { phase: 0.3, side: 1 });
}
function hazeBand(ctx, y, h, col, a) {
  if (a <= 0.003) return;
  const g = ctx.createLinearGradient(0, y - h, 0, y + h);
  g.addColorStop(0, rgba(col, 0)); g.addColorStop(0.5, rgba(col, a)); g.addColorStop(1, rgba(col, 0));
  ctx.fillStyle = g; ctx.fillRect(-60, y - h, W + 120, 2 * h);
}
// an ordinary sun (time-lapse only): a small disk with a modest halo, no rays
function sunDisk(ctx, x, y, r, a) {
  if (a <= 0.01) return;
  K.glow(ctx, x, y, r * 6, '#ffe6b8', 0.3 * a);
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#fff6dc'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore();
}

// ------------------------------------------------------------------ the sea, the wash, birds, grass (per frame)
// sea rows between screen rows hy and y1 (perspective); ox = camera pan in screen px (crests slide by parallax); zs = zoom
function sea(ctx, t, P, { hy, y1, gy1 = y1, drift = 18, ox = 0, rows = 22, seed = 3, x0 = -40, x1 = W + 40, zs = 1, crestA = 1 } = {}) {
  if (y1 <= hy) return;
  const g = ctx.createLinearGradient(0, hy, 0, Math.max(hy + 10, gy1));
  g.addColorStop(0, P.far); g.addColorStop(0.3, K.mix(P.far, P.near, 0.55)); g.addColorStop(1, P.near);
  ctx.fillStyle = g; ctx.fillRect(x0, hy, x1 - x0, y1 - hy);
  // broad swells rolling in
  for (let k = 0; k < 5; k++) {
    const u = (t * 0.045 + k / 5) % 1, y = hy + (y1 - hy) * Math.pow(u, 1.6), hh = (6 + 46 * u) * zs;
    ctx.fillStyle = rgba(P.crest, 0.035 + 0.05 * u); ctx.fillRect(x0, y - hh / 2, x1 - x0, hh);
  }
  // wind patches drifting over the water
  for (let k = 0; k < 6; k++) {
    const u = 0.12 + 0.85 * K.rnd(k, seed + 40), y = hy + (y1 - hy) * Math.pow(u, 1.5), wd = (180 + 320 * K.rnd(k, seed + 41)) * (0.3 + u) * zs, span = W + 900;
    const x = ((K.rnd(k, seed + 42) * span + t * 10 * zs - ox * (0.1 + 0.8 * u)) % span + span) % span - 450;
    ctx.fillStyle = rgba(k % 2 ? P.near : P.crest, k % 2 ? 0.12 : 0.08); ctx.beginPath(); ctx.ellipse(x, y, wd, Math.max(2, wd * 0.05 * (0.4 + u)), 0, 0, TAU); ctx.fill();
  }
  // glints twinkling on the swell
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
// the wash of the sea on the sand (side view): waterline y0 (screen), the thin sheet runs up and back
function wash(ctx, t, { y0, P, foam, amp = 22, per = 4.4, ph = 0, ox = 0, z = 1 }) {
  const w = 0.5 + 0.5 * Math.sin((TAU * t) / per + ph), wy = y0 + 6 * z + amp * w;
  const yAt = (x) => wy + 5 * z * Math.sin((x + ox) / (70 * z) + t * 1.3) + 3 * z * Math.sin((x + ox) / (23 * z) - t * 2);
  // the sand darkened by the last wave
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
  // the second, fainter line of the next wave coming in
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
// dune grass clumps along stage line y (under camera c), swaying in the wind
function tufts(ctx, t, c, v, { y = 1300, seed = 41, gap = 240, sc = 1, dark = 0 } = {}) {
  const nW = wOf(v, 'night'), col = K.mix(K.mix('#7a8a4a', '#4a5a34', dark), '#141c2a', nW * 0.85), col2 = K.mix(K.mix('#b0a860', '#6a6a40', dark), '#1c2436', nW * 0.85);
  ctx.save(); setCam(ctx, c); ctx.lineCap = 'round';
  const a = inv(c, -150, 0)[0], b = inv(c, W + 150, 0)[0];
  for (let j = Math.floor(a / gap); j <= Math.ceil(b / gap); j++) {
    if (K.rnd(j, seed) < 0.3) continue;
    const bx = j * gap + K.rnd(j, seed + 1) * gap * 0.6, hh = (50 + K.rnd(j, seed + 2) * 110) * sc, by = y + K.rnd(j, seed + 3) * 140;
    for (let k = 0; k < 11; k++) {
      const dx = (k - 5) * 5 * sc, lean = (k - 5) * 0.09 + 0.15 * Math.sin(t * 1.3 + j + k * 0.4), l = hh * (0.55 + 0.45 * K.rnd(j * 11 + k, seed + 4));
      ctx.strokeStyle = k % 3 ? col : col2; ctx.lineWidth = (2.6 + K.rnd(k, seed) * 2) * sc;
      ctx.beginPath(); ctx.moveTo(bx + dx, by); ctx.quadraticCurveTo(bx + dx + lean * l * 0.3, by - l * 0.6, bx + dx + lean * l, by - l); ctx.stroke();
    }
  }
  ctx.restore();
}

// one tapered grass blade from (x0, y0) through control (cx, cy) to the tip (x1, y1), base width w
function blade(ctx, x0, y0, cx, cy, x1, y1, w, col) {
  const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
  ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x0 + (nx * w) / 2, y0 + (ny * w) / 2); ctx.quadraticCurveTo(cx + (nx * w) / 4, cy + (ny * w) / 4, x1, y1);
  ctx.quadraticCurveTo(cx - (nx * w) / 4, cy - (ny * w) / 4, x0 - (nx * w) / 2, y0 - (ny * w) / 2); ctx.closePath(); ctx.fill();
}
// ------------------------------------------------------------------ the light figures (never a human figure)
let DEFER = null;   // in a flashback the light figures are drawn after the sepia, in their own colours
function lf(ctx, x, y, s, kind, label, t, o) {
  if (DEFER) { DEFER.push([ctx.getTransform(), ctx.globalAlpha, x, y, s, kind, label, t, o]); return; }
  K.lightFigure(ctx, x, y, s, kind, label, t, o);
}
const KIND = { M: ['prophet', 1, '#8fd0f5'], Y: ['honored', 2, '#9ae6aa'] };
// a light figure on the ground at screen (x, gy), scale s. o: {ph (walk phase, steps), hop (0..1), dir, sit (0..1), lean,
// sx (turning squash), alpha, lift, basket {w, side, inside} (Yusha' carries the basket), pool (light on the ground)}
function drop(ctx, who, x, gy, s, t, o = {}) {
  const [kind, seed, col] = KIND[who];
  const sit = o.sit || 0, al = o.alpha ?? 1;
  const hop = o.ph != null ? Math.abs(Math.sin(Math.PI * o.ph)) * 12 * s * (o.hop ?? 1) : 0;
  const bob = Math.sin(t * 1.7 + seed) * 6 * s;
  const cy = gy - 86 * s + 9 * s * sit;
  ctx.save(); ctx.globalAlpha = al;
  ctx.fillStyle = 'rgba(20,16,30,0.26)'; ctx.beginPath(); ctx.ellipse(x, gy + 2 * s, 50 * s * (1 - hop / (70 * s)), 9 * s, 0, 0, TAU); ctx.fill();
  ctx.restore();
  if (o.pool !== false) K.glow(ctx, x, gy, 130 * s, col, 0.3 * al, 'lighter', 0.2);
  const lean = (o.lean || 0) + (o.ph != null ? (o.dir || 1) * 0.045 * (o.hop ?? 1) : 0);
  ctx.save();
  ctx.translate(x, gy); ctx.rotate(lean); ctx.scale((1 + 0.05 * sit) * (o.sx ?? 1), 1 - 0.08 * sit); ctx.translate(-x, -gy);
  lf(ctx, x, cy, s, kind, who === 'M' ? MUSA : YUSHA, t, { seed, alpha: al, lift: hop + bob * 0.65 * sit + (o.lift || 0) });
  ctx.restore();
  if (o.basket) {
    const b = o.basket, side = b.side ?? o.dir ?? 1, sw = o.ph != null ? 0.16 * Math.sin(Math.PI * o.ph * 2) * (o.hop ?? 1) : 0.04 * Math.sin(t * 1.3 + 1);
    const top = cy - hop - bob - (o.lift || 0) + 18 * s, bx = x + side * 62 * s;
    basket(ctx, bx, top + b.w * s * 0.62, b.w * s, { tilt: 0.16, rot: sw, pivot: [bx, top], inside: b.inside, tint: b.tint, alpha: al });
  }
}
// footprints: a small soft hollow in the sand (stage coords)
function print(ctx, x, y, s, a, P) {
  if (a <= 0.01) return;
  ctx.fillStyle = rgba(P.fx.print, Math.min(0.75, 0.5 * a)); ctx.beginPath(); ctx.ellipse(x, y, 11 * s, 3.8 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = rgba(P.fx.print, Math.min(0.5, 0.3 * a)); ctx.beginPath(); ctx.ellipse(x - 1.5 * s, y + 0.8 * s, 7 * s, 2.2 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = rgba(P.fx.lip, Math.min(0.8, 0.55 * a)); ctx.beginPath(); ctx.ellipse(x, y - 3 * s, 10 * s, 1.8 * s, 0, Math.PI, TAU); ctx.fill();
}
// the prints of a walker behind it (k >= kFrom; negative k = the prints of the way before the shot)
function printsOf(ctx, wk, y, s, P, { kFrom = -30, a = 1, lat = 4 } = {}) {
  const n = Math.floor(Math.abs(wk.d) / wk.step - 0.5);
  for (let k = kFrom; k <= n; k++) print(ctx, wk.x0 + wk.dir * (k + 0.5) * wk.step, y + (k % 2 ? lat : -lat) * s, s, a, P);
}

// ------------------------------------------------------------------ the basket (مكتل) and the fish
// base centre (x, y), rim width w; o: {tilt 0 (side) .. 1 (from above), inside(ctx, rx, ry, rimY) clipped to the opening,
// rising(ctx, rimY) drawn in the opening behind the front wall, rot + pivot, alpha, tint [col, a], empty (shows the bottom)}
function basket(ctx, x, y, w, o = {}) {
  const e = lerp(0.2, 1.25, o.tilt ?? 0.2), se = Math.sin(e), ce = Math.cos(e);
  const hb = w * 0.62, rx = w / 2, ry = rx * se, bw = rx * 0.8, bry = bw * se, rimY = -hb * ce;
  ctx.save();
  if (o.rot) { const [px, py] = o.pivot || [x, y]; ctx.translate(px, py); ctx.rotate(o.rot); ctx.translate(-px, -py); }
  ctx.translate(x, y); if (o.alpha != null) ctx.globalAlpha *= o.alpha;
  ctx.fillStyle = 'rgba(30,20,10,0.24)'; ctx.beginPath(); ctx.ellipse(w * 0.06, 3, rx * 1.08, Math.max(3, bry * 1.1 + w * 0.03), 0, 0, TAU); ctx.fill();
  // the opening: the inner back wall, then the bottom
  const rim = () => { ctx.beginPath(); ctx.ellipse(0, rimY, rx * 0.95, ry * 0.92, 0, 0, TAU); };
  const gi = ctx.createLinearGradient(0, rimY - ry, 0, rimY + ry);
  gi.addColorStop(0, '#9a7038'); gi.addColorStop(0.55, '#5a3a1c'); gi.addColorStop(1, '#2e1c0c');
  ctx.fillStyle = gi; rim(); ctx.fill();
  ctx.save(); rim(); ctx.clip();
  if (se > 0.35) {
    // inner weave rings on the back wall + the woven bottom (seen from above)
    ctx.strokeStyle = 'rgba(210,160,90,0.28)'; ctx.lineWidth = w * 0.022;
    for (let k = 1; k < 7; k++) { const f = k / 7; ctx.beginPath(); ctx.ellipse(0, lerp(rimY, 0, f), lerp(rx, bw, f) * 0.95, lerp(ry, bry, f) * 0.92, 0, Math.PI, TAU); ctx.stroke(); }
    const gb = ctx.createRadialGradient(0, 0, 0, 0, 0, bw); gb.addColorStop(0, '#8a6236'); gb.addColorStop(1, '#4a2e14');
    ctx.fillStyle = gb; ctx.beginPath(); ctx.ellipse(0, 0, bw * 0.95, bry * 0.95, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(40,24,10,0.45)'; ctx.lineWidth = w * 0.012;
    for (let k = 1; k < 6; k++) { ctx.beginPath(); ctx.ellipse(0, 0, bw * 0.95 * k / 6, bry * 0.95 * k / 6, 0, 0, TAU); ctx.stroke(); }
    for (let k = 0; k < 12; k++) { const a = (k / 12) * TAU; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * bw * 0.95, Math.sin(a) * bry * 0.95); ctx.stroke(); }
  }
  if (o.inside) o.inside(ctx, rx, ry, rimY);
  ctx.restore();
  if (o.rising) o.rising(ctx, rimY, rx, ry);
  // the front wall, woven
  const wall = () => {
    ctx.beginPath(); ctx.moveTo(-rx, rimY);
    ctx.quadraticCurveTo(-rx * 1.03, rimY * 0.45, -bw, 0);
    ctx.ellipse(0, 0, bw, Math.max(0.5, bry), 0, Math.PI, 0, true);
    ctx.quadraticCurveTo(rx * 1.03, rimY * 0.45, rx, rimY);
    ctx.ellipse(0, rimY, rx, Math.max(0.5, ry), 0, 0, Math.PI, false);
    ctx.closePath();
  };
  ctx.fillStyle = '#b8884a'; wall(); ctx.fill();
  ctx.save(); wall(); ctx.clip();
  const rowsN = Math.max(3, Math.round((-rimY + bry) / (w * 0.07)));
  ctx.lineCap = 'butt';
  for (let k = 0; k <= rowsN; k++) {
    const f = k / rowsN, yk = lerp(rimY, 0, f), rk = lerp(rx, bw, f), rr2 = Math.max(0.5, lerp(ry, bry, f));
    ctx.strokeStyle = k % 2 ? '#9a6c36' : '#c89a58'; ctx.lineWidth = (w * 0.07) * 0.95;
    ctx.beginPath(); ctx.ellipse(0, yk, rk, rr2, 0, 0, Math.PI); ctx.stroke();
    ctx.setLineDash([w * 0.045, w * 0.03]); ctx.lineDashOffset = (k % 2) * w * 0.037;
    ctx.strokeStyle = k % 2 ? 'rgba(236,196,128,0.55)' : 'rgba(110,72,34,0.45)'; ctx.lineWidth = w * 0.05;
    ctx.beginPath(); ctx.ellipse(0, yk, rk, rr2, 0, 0, Math.PI); ctx.stroke();
    ctx.setLineDash([]);
  }
  // round shading: darker at the sides, light from the upper left
  const gs = ctx.createLinearGradient(-rx, 0, rx, 0);
  gs.addColorStop(0, 'rgba(40,24,10,0.45)'); gs.addColorStop(0.3, 'rgba(255,236,200,0.12)'); gs.addColorStop(0.62, 'rgba(0,0,0,0)'); gs.addColorStop(1, 'rgba(40,24,10,0.55)');
  ctx.fillStyle = gs; ctx.fillRect(-rx * 1.1, rimY - ry, rx * 2.2, -rimY + ry + bry + 4);
  if (o.tint) { ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = rgba(o.tint[0], o.tint[1]); ctx.fillRect(-rx * 1.1, rimY - ry * 2, rx * 2.2, -rimY + ry * 2 + bry + 6); ctx.globalCompositeOperation = 'source-over'; }
  ctx.restore();
  // the rim: a rope ring, and two side loops
  ctx.strokeStyle = '#7a5428'; ctx.lineWidth = w * 0.06; ctx.beginPath(); ctx.ellipse(0, rimY, rx, Math.max(0.5, ry), 0, 0, TAU); ctx.stroke();
  ctx.strokeStyle = '#dcae68'; ctx.lineWidth = w * 0.03; ctx.beginPath(); ctx.ellipse(0, rimY - w * 0.008, rx, Math.max(0.5, ry), 0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
  ctx.strokeStyle = '#8a6030'; ctx.lineWidth = w * 0.035;
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * rx * 0.86, rimY - w * 0.02, w * 0.1, w * 0.12, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke(); }
  if (o.tint) {
    ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = rgba(o.tint[0], o.tint[1] * 0.8);
    ctx.beginPath(); ctx.ellipse(0, rimY, rx * 1.05, Math.max(1, ry) + w * 0.05, 0, 0, TAU); ctx.fill();
    for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sx * rx * 0.86, rimY - w * 0.06, w * 0.13, w * 0.1, 0, 0, TAU); ctx.fill(); }
    ctx.globalCompositeOperation = 'source-over';
  }
  ctx.restore();
}
// an ordinary fish: centre (x, y), length len, angle ang (head towards +x); o: {bend (tail swing), alpha, wet, dark, flip}
function fish(ctx, x, y, len, ang, o = {}) {
  const L = len / 2, th = len * 0.17, bend = o.bend || 0;
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); if (o.flip) ctx.scale(1, -1); ctx.globalAlpha *= o.alpha ?? 1;
  const dark = o.dark, back = dark ? '#1c3240' : '#4e6a78', side = dark ? '#284454' : '#aab8c0', belly = dark ? '#30505e' : '#e9eeee';
  ctx.save(); ctx.translate(-L * 0.66, Math.sin(bend) * th * 0.3); ctx.rotate(bend);
  ctx.fillStyle = dark ? back : '#748a96';
  ctx.beginPath(); ctx.moveTo(4, 0); ctx.quadraticCurveTo(-L * 0.18, -th * 0.3, -L * 0.46, -th * 1.2); ctx.quadraticCurveTo(-L * 0.3, 0, -L * 0.46, th * 1.2);
  ctx.quadraticCurveTo(-L * 0.18, th * 0.3, 4, 0); ctx.closePath(); ctx.fill();
  if (!dark) { ctx.strokeStyle = 'rgba(40,56,66,0.35)'; ctx.lineWidth = Math.max(0.8, len * 0.008); for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(-2, 0); ctx.lineTo(-L * 0.4, k * th * 0.42); ctx.stroke(); } }
  ctx.restore();
  const bx = -L * 0.7, by = Math.sin(bend) * th * 0.3;
  const g = ctx.createLinearGradient(0, -th, 0, th);
  g.addColorStop(0, back); g.addColorStop(0.45, side); g.addColorStop(1, belly);
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(L, th * 0.05);
  ctx.bezierCurveTo(L * 0.75, -th * 1.1, -L * 0.2, -th * 1.25, bx, by - th * 0.24);
  ctx.lineTo(bx, by + th * 0.24);
  ctx.bezierCurveTo(-L * 0.2, th * 1.15, L * 0.7, th * 1.0, L, th * 0.05);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = dark ? back : '#607a88';
  ctx.beginPath(); ctx.moveTo(L * 0.22, -th * 0.95); ctx.quadraticCurveTo(-L * 0.05, -th * 1.8, -L * 0.32, -th * 0.98); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-L * 0.05, th * 0.85); ctx.quadraticCurveTo(-L * 0.2, th * 1.4, -L * 0.34, th * 0.82); ctx.closePath(); ctx.fill();
  if (!dark) {
    ctx.fillStyle = '#8ea2ac'; ctx.beginPath(); ctx.ellipse(L * 0.3, th * 0.35, L * 0.12, th * 0.22, 0.5, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(58,78,88,0.55)'; ctx.lineWidth = Math.max(1, len * 0.012); ctx.beginPath(); ctx.arc(L * 0.58, 0, th * 0.78, -1.1, 1.1); ctx.stroke();
    ctx.strokeStyle = 'rgba(70,92,104,0.22)'; ctx.lineWidth = Math.max(0.8, len * 0.007);
    for (let i = 0; i < 7; i++) for (let j = -1; j <= 1; j++) { ctx.beginPath(); ctx.arc(L * 0.4 - i * L * 0.16, j * th * 0.45, th * 0.22, -1.2, 1.2); ctx.stroke(); }
    ctx.fillStyle = '#1a2228'; ctx.beginPath(); ctx.arc(L * 0.78, -th * 0.2, th * 0.15, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.beginPath(); ctx.arc(L * 0.8, -th * 0.25, th * 0.05, 0, TAU); ctx.fill();
    if (o.wet) { ctx.fillStyle = `rgba(255,255,255,${0.45 * o.wet})`; ctx.beginPath(); ctx.ellipse(L * 0.05, -th * 0.55, L * 0.45, th * 0.12, -0.05, 0, TAU); ctx.fill(); }
  }
  ctx.restore();
}
// splash drops thrown from (x, y) at time age (s); sc = size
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
// the fish's way in the sea: an open channel along ptf(u) (u 0 = shore .. 1 = far), drawn up to h; widths w0 (shore) .. w1
function channel(ctx, t, ptf, h, w0, w1, P, { fishA = 0, foam = '#ffffff' } = {}) {
  if (h <= 0.003) return;
  const N = 80, L = [], R = [], M = [];
  for (let i = 0; i <= N; i++) {
    const u = (i / N) * h, p = ptf(u), q = ptf(Math.min(1, u + 0.004)), r0 = ptf(Math.max(0, u - 0.004));
    const dx = q[0] - r0[0], dy = q[1] - r0[1], dl = Math.hypot(dx, dy) || 1, nx = -dy / dl, ny = dx / dl;
    const ww = lerp(w0, w1, Math.pow(u, 0.55)) * (i > N - 4 ? lerp(1, 0.35, (i - (N - 4)) / 4) : 1);
    L.push([p[0] + (nx * ww) / 2, p[1] + (ny * ww) / 2]); R.push([p[0] - (nx * ww) / 2, p[1] - (ny * ww) / 2]); M.push([p[0], p[1], ww]);
  }
  const polyF = (a, b, col) => { ctx.fillStyle = col; ctx.beginPath(); a.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); for (let i = b.length - 1; i >= 0; i--) ctx.lineTo(b[i][0], b[i][1]); ctx.closePath(); ctx.fill(); };
  // the two walls of standing water (lit) and the deep middle of the way
  const ML = M.map((p, i) => [lerp(p[0], L[i][0], 0.25), lerp(p[1], L[i][1], 0.25)]), MR = M.map((p, i) => [lerp(p[0], R[i][0], 0.25), lerp(p[1], R[i][1], 0.25)]);
  polyF(L, ML, K.mix(P.near, P.crest, 0.42));
  polyF(MR, R, K.mix(P.near, P.crest, 0.22));
  polyF(ML, MR, K.mix(P.near, '#041420', 0.55));
  // the lips of foam along both sides, with ripples running along them
  ctx.save(); ctx.lineCap = 'round';
  for (const [E, a] of [[L, 0.85], [R, 0.7]]) {
    ctx.strokeStyle = rgba(foam, a);
    for (let i = 0; i < E.length - 1; i++) { ctx.lineWidth = Math.max(0.8, M[i][2] * 0.16); ctx.beginPath(); ctx.moveTo(E[i][0], E[i][1]); ctx.lineTo(E[i + 1][0], E[i + 1][1]); ctx.stroke(); }
    for (let i = 0; i < E.length; i += 3) {
      const k = Math.sin(t * 5 - i * 0.6);
      if (k < 0.3) continue;
      ctx.fillStyle = rgba(foam, 0.6 * k); ctx.beginPath(); ctx.ellipse(E[i][0], E[i][1], M[i][2] * 0.22, M[i][2] * 0.08, 0, 0, TAU); ctx.fill();
    }
  }
  ctx.restore();
  // the head: spray where the fish swims, the fish itself as a dark shape under the water
  const hp = M[M.length - 1], hq = M[M.length - 4];
  if (fishA > 0.01) {
    fish(ctx, hp[0], hp[1], hp[2] * 1.6, Math.atan2(hp[1] - hq[1], hp[0] - hq[0]), { dark: true, alpha: 0.8 * fishA, bend: 0.4 * Math.sin(t * 14) });
    ctx.fillStyle = rgba(foam, 0.7 * fishA);
    for (let j = 0; j < 6; j++) { const a = t * 6 + j; ctx.beginPath(); ctx.arc(hp[0] + Math.cos(a * 1.7) * hp[2] * 0.6, hp[1] - Math.abs(Math.sin(a)) * hp[2] * 0.5, hp[2] * 0.09, 0, TAU); ctx.fill(); }
  }
}

// ================================================================== painting (setup)
function catmull(pts, step = 10) {
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    const n = Math.max(2, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / step));
    for (let k = 0; k < n; k++) {
      const u = k / n, u2 = u * u, u3 = u2 * u;
      out.push([0, 1].map((j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * u + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * u2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * u3)));
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}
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
// the beach seen from the side (top = the tide line): wet band, dry sand, ripples, shells, pebbles, sea wrack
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
        // a small shell (fan)
        x.fillStyle = K.mix('#f4e4d0', '#e8c0a8', K.rnd(i, 37));
        x.beginPath(); x.moveTo(cx + ox, cy + r); x.arc(cx + ox, cy + r, r * 2.2, Math.PI * 1.15, Math.PI * 1.85); x.closePath(); x.fill();
        x.strokeStyle = 'rgba(150,110,90,0.5)'; x.lineWidth = 1;
        for (let k = 0; k < 5; k++) { const a = Math.PI * (1.2 + k * 0.15); x.beginPath(); x.moveTo(cx + ox, cy + r); x.lineTo(cx + ox + Math.cos(a) * r * 2.1, cy + r + Math.sin(a) * r * 2.1); x.stroke(); }
      }
    }
  }
  // sea wrack along the tide line
  for (let i = 0; i < 22; i++) {
    const cx = K.rnd(i, 41) * w, cy = 40 + K.rnd(i, 42) * 50;
    x.strokeStyle = K.mix('#3a3a20', '#6a5a2a', K.rnd(i, 43)); x.lineWidth = 3;
    for (const ox of [-w, 0, w]) { x.beginPath(); x.moveTo(cx + ox - 30, cy); for (let k = 1; k <= 6; k++) x.lineTo(cx + ox - 30 + k * 10, cy + Math.sin(k * 1.9 + i) * 4); x.stroke(); }
  }
  return c;
}
// the great rock (base centre at (290, 468) of the canvas)
function paintRock() {
  const w = 580, h = 480, [c, x] = K.mk(w, h), cx = 290, base = 470;
  const P = [];
  for (let i = 0; i <= 90; i++) {
    const u = i / 90, a = Math.PI + u * Math.PI, n = 1 + 0.1 * (K.fbm1(u * 8, 17, 3) - 0.5) * 2;
    const ry = 440 * (1 - 0.28 * u) * Math.pow(Math.sin(Math.PI * Math.min(1, u * 1.08 + 0.02)) * 0.85 + 0.15, 0.3);
    P.push([cx + Math.cos(a) * 270 * n, base + Math.sin(a) * ry * n]);
  }
  const path = () => { x.beginPath(); P.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); x.lineTo(P[P.length - 1][0], base + 8); x.lineTo(P[0][0], base + 8); x.closePath(); };
  const g = x.createLinearGradient(60, 30, 470, 470);
  g.addColorStop(0, '#d2c0a2'); g.addColorStop(0.35, '#a89278'); g.addColorStop(0.7, '#7a6858'); g.addColorStop(1, '#4e4238');
  path(); x.fillStyle = g; x.fill();
  x.save(); path(); x.clip();
  for (let i = 0; i < 900; i++) {
    const px = K.rnd(i, 51) * w, py = K.rnd(i, 52) * h, l = 0.5 + 0.5 * (1 - (px + py) / (w + h));
    K.dab(x, px, py, 20 + K.rnd(i, 53) * 70, 4 + K.rnd(i, 54) * 9, -0.5 + (K.rnd(i, 55) - 0.5) * 0.6, K.mix('#5a4c40', '#e0d0b4', l + (K.rnd(i, 56) - 0.5) * 0.3), 0.25, i, 3);
  }
  // strata (gently tilted bands) and cracks
  x.lineCap = 'round';
  for (let k = 0; k < 9; k++) {
    const y0 = 90 + k * 44 + K.rnd(k, 61) * 16;
    x.strokeStyle = `rgba(60,46,36,${0.18 + K.rnd(k, 62) * 0.15})`; x.lineWidth = 2 + K.rnd(k, 63) * 3;
    x.beginPath(); x.moveTo(0, y0 + 30); for (let xx = 0; xx <= w; xx += 20) x.lineTo(xx, y0 + 30 - xx * 0.06 + 6 * Math.sin(xx / 47 + k)); x.stroke();
    x.strokeStyle = 'rgba(255,240,215,0.16)'; x.lineWidth = 1.5;
    x.beginPath(); x.moveTo(0, y0 + 26); for (let xx = 0; xx <= w; xx += 20) x.lineTo(xx, y0 + 26 - xx * 0.06 + 6 * Math.sin(xx / 47 + k)); x.stroke();
  }
  for (let k = 0; k < 6; k++) {
    let px = 80 + K.rnd(k, 71) * 420, py = 80 + K.rnd(k, 72) * 140;
    x.strokeStyle = 'rgba(40,30,24,0.55)'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(px, py);
    for (let j = 0; j < 7; j++) { px += (K.rnd(k * 9 + j, 73) - 0.5) * 34; py += 18 + K.rnd(k * 9 + j, 74) * 26; x.lineTo(px, py); }
    x.stroke();
  }
  // the wet foot: darker, weed and small shells
  const gw = x.createLinearGradient(0, base - 90, 0, base); gw.addColorStop(0, 'rgba(40,40,30,0)'); gw.addColorStop(0.5, 'rgba(40,44,32,0.5)'); gw.addColorStop(1, 'rgba(30,34,26,0.75)');
  x.fillStyle = gw; x.fillRect(0, base - 90, w, 100);
  for (let i = 0; i < 60; i++) { x.fillStyle = K.mix('#3a4630', '#5a6236', K.rnd(i, 81)); x.globalAlpha = 0.7; x.beginPath(); x.ellipse(K.rnd(i, 82) * w, base - 4 - Math.pow(K.rnd(i, 83), 2) * 30, 5 + K.rnd(i, 84) * 9, 2 + K.rnd(i, 85) * 3, 0, 0, TAU); x.fill(); }
  x.globalAlpha = 1;
  for (let i = 0; i < 40; i++) { x.fillStyle = 'rgba(230,220,200,0.45)'; x.beginPath(); x.arc(K.rnd(i, 86) * w, base - 16 - K.rnd(i, 87) * 60, 1.5 + K.rnd(i, 88) * 2, 0, TAU); x.fill(); }
  x.restore();
  // rim light on the upper left
  x.save(); x.strokeStyle = 'rgba(255,244,222,0.55)'; x.lineWidth = 5; x.lineJoin = 'round';
  x.beginPath(); P.slice(4, 50).forEach((p, i) => (i ? x.lineTo(p[0] + 2, p[1] + 3) : x.moveTo(p[0] + 2, p[1] + 3))); x.stroke(); x.restore();
  return c;
}
// dunes with crests: windward faces and slip faces (lit by the light from `light` = -1 left / +1 right). Returns {c, ridge}
function paintDunes({ w, h, seed, top, amp, n, light, lit, mid, shade, deep, rim = '#fff2d8' }) {
  const B = [];
  for (let i = 0; i < n; i++) B.push({ c: (i + 0.2 + 0.6 * K.rnd(i, seed)) * (w / n), wd: (0.8 + 0.45 * K.rnd(i, seed + 1)) * (w / n), ht: (0.5 + 0.5 * K.rnd(i, seed + 2)) * amp });
  const LEE = 0.34;
  const f = (d) => (d < -1 || d > LEE ? 0 : d < 0 ? Math.pow(1 + d, 1.6) : 1 - Math.pow(d / LEE, 1.15));
  const bump = (b, xx) => { let m = 0; for (const k of [-w, 0, w]) m = Math.max(m, b.ht * f((xx - b.c - k) / b.wd)); return m; };
  const ridge = (xx) => { xx = ((xx % w) + w) % w; let m = 0; for (const b of B) m = Math.max(m, bump(b, xx)); return top + amp - m + 8 * (K.fbm1((xx / w) * 7, seed + 5, 3, 7) - 0.5); };
  const [c, x] = K.mk(w, h);
  const path = () => { x.beginPath(); x.moveTo(0, h); for (let xx = 0; xx <= w; xx += 3) x.lineTo(xx, ridge(xx)); x.lineTo(w, h); x.closePath(); };
  const g = x.createLinearGradient(0, top, 0, h); g.addColorStop(0, light < 0 ? lit : mid); g.addColorStop(0.55, light < 0 ? K.mix(lit, deep, 0.4) : K.mix(mid, deep, 0.4)); g.addColorStop(1, deep);
  path(); x.fillStyle = g; x.fill();
  x.save(); path(); x.clip();
  for (const b of B) for (const k of [-w, 0, w]) {
    const cxp = b.c + k, cy = ridge(cxp), fxp = cxp + LEE * b.wd;
    x.beginPath(); x.moveTo(cxp, cy);
    for (let xx = cxp; xx <= fxp; xx += 3) x.lineTo(xx, ridge(xx));
    x.quadraticCurveTo(cxp + LEE * b.wd * 0.15, cy + b.ht * 1.05, cxp - 3, cy + 3); x.closePath();
    const gg = x.createLinearGradient(cxp, cy, cxp, cy + b.ht * 1.1);
    gg.addColorStop(0, light > 0 ? lit : shade); gg.addColorStop(1, light > 0 ? K.mix(lit, mid, 0.6) : K.mix(shade, deep, 0.5));
    x.fillStyle = gg; x.fill();
  }
  for (let i = 0; i < Math.round((w * h) / 1400); i++) {
    const px = K.rnd(i, seed + 11) * w, py = top + K.rnd(i, seed + 12) * (h - top);
    for (const ox of [-w, 0, w]) K.dab(x, px + ox, py, 30 + K.rnd(i, seed + 13) * 110, 3 + K.rnd(i, seed + 14) * 8, (K.rnd(i, seed + 15) - 0.5) * 0.2, K.rnd(i, seed + 16) < 0.5 ? '#fff4dc' : '#6a4a30', 0.08, i, 3);
  }
  // wind ripples on the faces
  x.lineCap = 'round';
  for (let i = 0; i < Math.round(w / 9); i++) {
    const px = K.rnd(i, seed + 21) * w, py = ridge(px) + 20 + K.rnd(i, seed + 22) * (h - top) * 0.6, l = 30 + K.rnd(i, seed + 23) * 70;
    x.strokeStyle = K.rnd(i, seed + 24) < 0.5 ? 'rgba(255,240,210,0.22)' : 'rgba(90,60,40,0.16)'; x.lineWidth = 2;
    for (const ox of [-w, 0, w]) { x.beginPath(); x.moveTo(px + ox - l / 2, py); x.quadraticCurveTo(px + ox, py - 5, px + ox + l / 2, py + 2); x.stroke(); }
  }
  x.restore();
  // the crest line catches the light
  x.save(); x.strokeStyle = rgba(rim, 0.5); x.lineWidth = 2.5; x.beginPath();
  for (let xx = 0; xx <= w; xx += 3) (xx ? x.lineTo(xx, ridge(xx) + 1.5) : x.moveTo(xx, ridge(xx) + 1.5)); x.stroke(); x.restore();
  return { c, ridge };
}
// the junction seen from above the sand spit (stage coords): the spit with the wet edges, grass, pebbles
const SA = { HY: 742, TIP: [618, 1022], ROCK: [652, 1052, 250] };
SA.LS = [[618, 1022], [566, 1042], [480, 1078], [372, 1128], [236, 1204], [80, 1302], [-100, 1428], [-320, 1600], [-620, 1860]];
SA.RS = [[618, 1022], [676, 1042], [772, 1082], [892, 1138], [1030, 1218], [1186, 1322], [1370, 1460], [1590, 1640], [1860, 1880]];
SA.persp = (y) => Math.max(0.02, (y - SA.HY) / (SA.TIP[1] - SA.HY));
SA.seamX = (y) => { const u = cl((y - SA.HY) / (SA.TIP[1] - SA.HY)); return 548 + (SA.TIP[0] - 548) * Math.pow(u, 1.25) + 5 * Math.sin((y - SA.HY) / 26) * u; };
SA.path = (u) => { const a = [560, 1045], b = [508, 880], e = [418, 749], v = 1 - u; return [v * v * a[0] + 2 * v * u * b[0] + u * u * e[0], v * v * a[1] + 2 * v * u * b[1] + u * u * e[1]]; };
function paintSpit() {
  const X0 = -360, Y0 = 1000, w = 1820, h = 980, [c, x] = K.mk(w, h);
  const L = SA.LSd, R = SA.RSd;
  x.translate(-X0, -Y0);
  const path = () => { x.beginPath(); for (let i = L.length - 1; i >= 0; i--) x.lineTo(L[i][0], L[i][1]); for (let i = 1; i < R.length; i++) x.lineTo(R[i][0], R[i][1]); x.lineTo(R[R.length - 1][0], 2000); x.lineTo(L[L.length - 1][0], 2000); x.closePath(); };
  const g = x.createLinearGradient(0, 1020, 0, 1960); g.addColorStop(0, '#e6cfa6'); g.addColorStop(0.4, '#e0c294'); g.addColorStop(1, '#c9a272');
  path(); x.fillStyle = g; x.fill();
  x.save(); path(); x.clip();
  for (let i = 0; i < 2600; i++) {
    const py = 1020 + Math.pow(K.rnd(i, 91), 1.1) * 960, px = X0 + K.rnd(i, 92) * w, s = SA.persp(py) * 0.4;
    K.dab(x, px, py, (30 + K.rnd(i, 93) * 110) * s, (3 + K.rnd(i, 94) * 9) * s, (K.rnd(i, 95) - 0.5) * 0.1, K.shade(K.mix('#e8d0a6', '#c9a272', (py - 1020) / 960), (K.rnd(i, 96) - 0.5) * 0.14), 0.3, i, 3);
  }
  x.lineCap = 'round';
  for (let i = 0; i < 260; i++) {
    const py = 1030 + Math.pow(K.rnd(i, 101), 1.3) * 930, px = X0 + K.rnd(i, 102) * w, s = SA.persp(py) * 0.4, l = (40 + K.rnd(i, 103) * 120) * s;
    x.strokeStyle = K.rnd(i, 104) < 0.5 ? 'rgba(255,242,218,0.4)' : 'rgba(120,90,60,0.22)'; x.lineWidth = 1 + 2 * s;
    x.beginPath(); x.moveTo(px - l / 2, py); x.quadraticCurveTo(px, py - 6 * s, px + l / 2, py + 1); x.stroke();
  }
  // wet sand along both shores
  for (const E of [L, R]) for (let i = 0; i < E.length - 1; i++) {
    const s = SA.persp(E[i][1]);
    x.strokeStyle = 'rgba(150,118,86,0.55)'; x.lineWidth = 16 * s; x.beginPath(); x.moveTo(E[i][0], E[i][1] + 5 * s); x.lineTo(E[i + 1][0], E[i + 1][1] + 5 * s); x.stroke();
    x.strokeStyle = 'rgba(120,94,70,0.5)'; x.lineWidth = 7 * s; x.beginPath(); x.moveTo(E[i][0], E[i][1] + 2 * s); x.lineTo(E[i + 1][0], E[i + 1][1] + 2 * s); x.stroke();
  }
  // pebbles and grass
  for (let i = 0; i < 120; i++) {
    const py = 1040 + Math.pow(K.rnd(i, 111), 0.8) * 900, px = X0 + K.rnd(i, 112) * w, s = SA.persp(py) * 0.4;
    x.fillStyle = K.mix('#8a7a68', '#d4c8b4', K.rnd(i, 113)); x.beginPath(); x.ellipse(px, py, (3 + K.rnd(i, 114) * 4) * s * 1.5, (2 + K.rnd(i, 115) * 3) * s, 0, 0, TAU); x.fill();
  }
  for (let j = 0; j < 26; j++) {
    const py = 1420 + K.rnd(j, 121) * 520, px = X0 + 100 + K.rnd(j, 122) * (w - 200), s = SA.persp(py) * 0.4, hh = (40 + K.rnd(j, 123) * 60) * s;
    if (Math.abs(px - 560) < 150 && py < 1600) continue;
    for (let k = 0; k < 9; k++) {
      x.strokeStyle = k % 3 ? '#7f8a4c' : '#b0a862'; x.lineWidth = 2.5 * s;
      const lean = (k - 4) * 0.12; x.beginPath(); x.moveTo(px + (k - 4) * 4 * s, py); x.quadraticCurveTo(px + (k - 4) * 4 * s + lean * hh * 0.3, py - hh * 0.6, px + (k - 4) * 4 * s + lean * hh, py - hh); x.stroke();
    }
  }
  x.restore();
  return { c, x0: X0, y0: Y0 };
}
// the dune crest in front of the camera at the start of the reveal (stage: x -300..1500, top ~ y 1350)
function paintFgDune() {
  const w = 1900, h = 800, [c, x] = K.mk(w, h), top = (xx) => 40 + 70 * Math.pow(Math.abs((xx - 950) / 950), 1.6) + 14 * Math.sin(xx / 140);
  x.beginPath(); x.moveTo(0, h); for (let xx = 0; xx <= w; xx += 5) x.lineTo(xx, top(xx)); x.lineTo(w, h); x.closePath();
  const g = x.createLinearGradient(0, 30, 0, h); g.addColorStop(0, '#c8955e'); g.addColorStop(0.15, '#9a6c44'); g.addColorStop(1, '#5a3e28');
  x.fillStyle = g; x.fill();
  x.save(); x.clip();
  for (let i = 0; i < 900; i++) K.dab(x, K.rnd(i, 131) * w, 40 + K.rnd(i, 132) * h, 40 + K.rnd(i, 133) * 140, 5 + K.rnd(i, 134) * 10, (K.rnd(i, 135) - 0.5) * 0.1, K.shade('#8a6040', (K.rnd(i, 136) - 0.5) * 0.25), 0.3, i, 3);
  x.restore();
  x.strokeStyle = 'rgba(255,236,196,0.85)'; x.lineWidth = 5; x.beginPath(); for (let xx = 0; xx <= w; xx += 5) (xx ? x.lineTo(xx, top(xx) + 2) : x.moveTo(xx, top(xx) + 2)); x.stroke();
  for (let j = 0; j < 9; j++) {
    const px = 60 + j * 210 + K.rnd(j, 141) * 80, py = top(px) + 8, hh = 80 + K.rnd(j, 142) * 90;
    for (let k = 0; k < 11; k++) { x.strokeStyle = k % 3 ? '#4e5a30' : '#7e7a42'; x.lineWidth = 4; const lean = (k - 5) * 0.1; x.beginPath(); x.moveTo(px + (k - 5) * 6, py); x.quadraticCurveTo(px + (k - 5) * 6 + lean * hh * 0.3, py - hh * 0.6, px + (k - 5) * 6 + lean * hh, py - hh); x.stroke(); }
  }
  return { c, x0: -410, y0: 1310 };
}
// the beach seen along its length (perspective, for the look back): sand left of the shore line, ripples converging
const SF = { HY: 812, VP: [540, 812] };
SF.shoreX = (y) => SF.VP[0] + 40 + (y - SF.HY) * 1.3;
function paintSandF() {
  const [c, x] = K.mk(W, H - SF.HY);
  const g = x.createLinearGradient(0, 0, 0, H - SF.HY); g.addColorStop(0, '#d8c09a'); g.addColorStop(0.15, '#e2c69c'); g.addColorStop(1, '#cfa676');
  x.fillStyle = g; x.fillRect(0, 0, W, H - SF.HY);
  for (let i = 0; i < 1800; i++) {
    const v = Math.pow(K.rnd(i, 151), 1.4), py = v * (H - SF.HY), s = 0.08 + v * 1.4, px = K.rnd(i, 152) * W;
    K.dab(x, px, py, (40 + K.rnd(i, 153) * 120) * s, (3 + K.rnd(i, 154) * 8) * s, (K.rnd(i, 155) - 0.5) * 0.1, K.shade(K.mix('#e2c69c', '#c9a070', v), (K.rnd(i, 156) - 0.5) * 0.14), 0.28, i, 3);
  }
  x.lineCap = 'round';
  for (let i = 0; i < 160; i++) {
    const v = Math.pow(K.rnd(i, 161), 1.5), py = v * (H - SF.HY) + 4, s = 0.1 + v * 1.3, px = K.rnd(i, 162) * W, l = (50 + K.rnd(i, 163) * 110) * s;
    x.strokeStyle = K.rnd(i, 164) < 0.5 ? 'rgba(255,240,215,0.4)' : 'rgba(120,90,60,0.2)'; x.lineWidth = 1 + 2 * s;
    x.beginPath(); x.moveTo(px - l / 2, py); x.quadraticCurveTo(px, py - 5 * s, px + l / 2, py); x.stroke();
  }
  return c;
}
function paintMemVig() {
  const [c, x] = K.mk(W, H), g = x.createRadialGradient(W / 2, H * 0.4, H * 0.18, W / 2, H * 0.44, H * 0.72);
  g.addColorStop(0, 'rgba(250,232,200,0)'); g.addColorStop(0.55, 'rgba(236,206,160,0.12)'); g.addColorStop(0.8, 'rgba(150,108,66,0.42)'); g.addColorStop(1, 'rgba(70,46,26,0.85)');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  return c;
}
function paint() {
  A.sky = {};
  let sd = 3;
  for (const n in SKYP) {
    const P = SKYP[n];
    A.sky[n] = K.paintSky({ w: 1620, h: 1400, stops: P.stops, seed: (sd += 7), paint: 1, dabs: 1, jitter: 0.06, vary: 0.08,
      clouds: { y0: P.cl.y0, y1: P.cl.y1, cover: P.cl.cover, col: P.cl.col, lit: P.cl.lit, litBottom: P.cl.litBottom, sx: 520, sy: 90, alpha: 0.9 } });
  }
  A.hills = paintHills(1620, 120, 11, '#9aa2bc', '#b8b6c6', { top: 0.35, amp: 0.5 });
  A.mtn = paintHills(1620, 330, 23, '#9893b8', '#c4b2b2', { top: 0.2, amp: 0.6, cells: 4 });
  A.sand = paintSand();
  A.rock = paintRock();
  SA.LSd = catmull(SA.LS, 12); SA.RSd = catmull(SA.RS, 12);
  // normals towards the sea (upwards) for the wash along the spit
  for (const E of [SA.LSd, SA.RSd]) E.forEach((p, i) => { const a = E[Math.max(0, i - 1)], b = E[Math.min(E.length - 1, i + 1)]; let nx = -(b[1] - a[1]), ny = b[0] - a[0]; const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l; if (ny > 0) { nx = -nx; ny = -ny; } p[2] = nx; p[3] = ny; });
  A.spit = paintSpit();
  A.fg = paintFgDune();
  const dun = (o) => ({ L: paintDunes({ ...o, light: -1 }), R: paintDunes({ ...o, light: 1 }) });
  A.dF = dun({ w: 1620, h: 420, seed: 201, top: 70, amp: 70, n: 5, lit: '#f2d4a8', mid: '#d8ae88', shade: '#a88074', deep: '#cba88c' });
  A.dM = dun({ w: 1620, h: 760, seed: 211, top: 100, amp: 110, n: 4, lit: '#fad49a', mid: '#dea26c', shade: '#9a6446', deep: '#b8845c' });
  A.dN = dun({ w: 1620, h: 1250, seed: 221, top: 120, amp: 120, n: 3, lit: '#fcd89c', mid: '#e09c60', shade: '#8a5638', deep: '#9a6a44' });
  A.sandF = paintSandF();
  A.memVig = paintMemVig();
}

// ================================================================== the sets (each draws the whole frame)
// ---------- the coast from the side: sky, the sea behind, the beach where they walk, grass in front
const SD = { HY: 790, WL: 1018, GM: 1112, GY: 1130 };
function coastSet(ctx, t, c, v, o = {}) {
  const P = pal(v), cS = par(c, 0.12), hy = pt(cS, 0, SD.HY)[1], wl = pt(c, 0, SD.WL)[1], ox = (c.fx - 540) * c.z;
  reset(ctx);
  skyV(ctx, v, { y: hy + 110 - 1400, drift: ox * 0.03 + t * (o.skyDrift ?? 5) });
  nightSky(ctx, t, v, hy, o.moon || {});
  if (o.sky) o.sky(ctx, hy, P);
  { const ch = par(c, 0.05); ctx.save(); setCam(ctx, ch); tile(ctx, A.hills, v, -400, SD.HY - A.hills.height + 6, ch); ctx.restore(); }
  if (o.farRock) o.farRock(ctx, hy, P);
  hazeBand(ctx, hy, 34, P.A.haze, 0.5);
  gulls(ctx, t, { n: 4, y: hy - 420, seed: 9, ox: ox * 0.25, a: 0.5 * (1 - wOf(v, 'night')), col: '#3e4258' });
  sea(ctx, t, P.A, { hy, y1: wl + 40, ox, zs: c.z, seed: 5, rows: 20 });
  if (o.sea) o.sea(ctx, P, hy, wl);
  ctx.save(); setCam(ctx, c); tile(ctx, A.sand, v, 0, SD.WL - 12, c); ctx.restore();
  wash(ctx, t, { y0: wl, P: P.A, foam: P.fx.foam, amp: 20 * c.z, ox, z: c.z, per: o.washPer ?? 4.4 });
  if (o.prints) { ctx.save(); setCam(ctx, c); o.prints(ctx, P); ctx.restore(); }
  if (o.figs) o.figs(ctx, P);
  tufts(ctx, t, par(c, 1.35), v, { y: 1330, seed: 41 });
  if (o.after) o.after(ctx, P);
  reset(ctx);
}
// ---------- the junction from above the spit: the two seas, their seam, the spit, the rock
function junctionSet(ctx, t, c, v, o = {}) {
  const P = pal(v), hy = pt(c, 0, SA.HY)[1], zs = c.z;
  reset(ctx);
  const sh = 1400 * Math.max(1, (1 + c.z) / 2);
  skyV(ctx, v, { y: hy + 90 * zs - sh, h: sh, drift: t * 4 + (c.fx - 540) * 0.05 });
  nightSky(ctx, t, v, hy);
  if (o.sky) o.sky(ctx, hy, P);
  ctx.save(); setCam(ctx, c);
  ctx.fillStyle = K.mix(P.A.haze, '#6c6c90', 0.4);
  ctx.beginPath(); ctx.moveTo(-700, SA.HY + 1); ctx.lineTo(-700, SA.HY - 22); ctx.quadraticCurveTo(-240, SA.HY - 40, 120, SA.HY - 16); ctx.quadraticCurveTo(250, SA.HY - 6, 330, SA.HY + 1); ctx.closePath(); ctx.fill();
  ctx.fillStyle = K.mix(P.B.haze, '#6c6c90', 0.35);
  ctx.beginPath(); ctx.moveTo(1800, SA.HY + 1); ctx.lineTo(1800, SA.HY - 28); ctx.quadraticCurveTo(1240, SA.HY - 38, 930, SA.HY - 13); ctx.quadraticCurveTo(840, SA.HY - 5, 770, SA.HY + 1); ctx.closePath(); ctx.fill();
  ctx.restore();
  // the two seas, each clipped to its side of the seam
  const y1 = pt(c, 0, 2000)[1], seamPts = [];
  for (let i = 0; i <= 40; i++) { const y = SA.HY + (SA.TIP[1] - SA.HY) * Math.pow(i / 40, 1.3); seamPts.push([SA.seamX(y), y]); }
  const polyA = [[-1400, SA.HY - 2], [seamPts[0][0], SA.HY - 2], ...seamPts, ...SA.LSd, [-1400, 2100]];
  const polyB = [[seamPts[0][0], SA.HY - 2], [2400, SA.HY - 2], [2400, 2100], ...SA.RSd.slice().reverse(), ...seamPts.slice().reverse()];
  for (const [poly, PP, seed] of [[polyA, P.A, 5], [polyB, P.B, 9]]) {
    ctx.save(); setCam(ctx, c); ctx.beginPath(); poly.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.clip();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    sea(ctx, t, PP, { hy, y1, gy1: pt(c, 0, 1240)[1], drift: 14, ox: (c.fx - 540) * c.z, zs: zs * 0.85, rows: 32, seed, crestA: 1.25 });
    ctx.restore();
  }
  hazeBand(ctx, hy, 30 * zs, P.A.haze, 0.45);
  ctx.save(); setCam(ctx, c);
  seamFoam(ctx, t, seamPts, P);
  if (o.path) channel(ctx, t, SA.path, o.path, 64, 3, P.A, { fishA: o.fishA || 0, foam: P.fx.foam });
  dv(ctx, A.spit.c, v, A.spit.x0, A.spit.y0);
  spitWash(ctx, t, P);
  if (o.before) o.before(ctx, P);
  const [rx, ry, rw] = SA.ROCK;
  dv(ctx, A.rock, v, rx - rw / 2, ry - (A.rock.height * rw) / A.rock.width, rw, (A.rock.height * rw) / A.rock.width);
  ctx.restore();
  if (o.figs) o.figs(ctx, P);
  if (o.fg) o.fg(ctx, P);
  gulls(ctx, t, { n: 4, y: hy - 330 * zs, seed: 13, sc: 0.8 * zs, ox: (c.fx - 540) * 0.3, a: 0.5 * (1 - wOf(v, 'night')), col: '#3e4258' });
  reset(ctx);
}
function seamFoam(ctx, t, pts, P) {
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < pts.length - 1; i++) {
    const s = SA.persp(pts[i][1]);
    ctx.strokeStyle = rgba(P.fx.foam, 0.28); ctx.lineWidth = 1 + 7 * s; ctx.beginPath(); ctx.moveTo(pts[i][0], pts[i][1]); ctx.lineTo(pts[i + 1][0], pts[i + 1][1]); ctx.stroke();
    ctx.strokeStyle = rgba(P.fx.foam, 0.55); ctx.lineWidth = 0.6 + 2.2 * s; ctx.beginPath(); ctx.moveTo(pts[i][0], pts[i][1]); ctx.lineTo(pts[i + 1][0], pts[i + 1][1]); ctx.stroke();
  }
  // foam bits drifting along the seam
  for (let j = 0; j < 70; j++) {
    const u = (K.rnd(j, 171) + t * (0.01 + 0.01 * K.rnd(j, 172))) % 1, y = SA.HY + (SA.TIP[1] - SA.HY) * Math.pow(u, 1.3), s = SA.persp(y);
    const x = SA.seamX(y) + (K.rnd(j, 173) - 0.5) * 16 * s + Math.sin(t * 1.3 + j) * 3 * s, fl = 0.5 + 0.5 * Math.sin(t * 2 + j * 1.7);
    ctx.fillStyle = rgba(P.fx.foam, 0.65 * fl); ctx.beginPath(); ctx.ellipse(x, y, (2 + 4 * K.rnd(j, 174)) * s + 0.6, (0.8 + 1.2 * K.rnd(j, 175)) * s + 0.3, 0, 0, TAU); ctx.fill();
  }
  ctx.restore();
}
function spitWash(ctx, t, P) {
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const [E, ph, PP] of [[SA.LSd, 0, P.A], [SA.RSd, 1.7, P.B]]) {
    const o1 = [], o2 = [];
    E.forEach((p, i) => {
      const s = SA.persp(p[1]), w = 0.5 + 0.5 * Math.sin(t * 1.4 - i * 0.12 + ph), d = (3 + 7 * w) * s;
      o1.push([p[0] - p[2] * d * 0.2, p[1] - p[3] * d * 0.2]); o2.push([p[0] + p[2] * d, p[1] + p[3] * d, s]);
    });
    ctx.fillStyle = rgba(PP.near, 0.35); ctx.beginPath(); o1.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); for (let i = o2.length - 1; i >= 0; i--) ctx.lineTo(o2[i][0], o2[i][1]); ctx.closePath(); ctx.fill();
    for (let i = 0; i < o2.length - 1; i++) { ctx.strokeStyle = rgba(P.fx.foam, 0.8); ctx.lineWidth = 0.8 + 2.4 * o2[i][2]; ctx.beginPath(); ctx.moveTo(o2[i][0], o2[i][1]); ctx.lineTo(o2[i + 1][0], o2[i + 1][1]); ctx.stroke(); }
    E.forEach((p, i) => {
      if (i % 2) return;
      const s = SA.persp(p[1]), w = 0.5 + 0.5 * Math.sin(t * 1.4 - i * 0.12 + ph + 2.4), d = (12 + 12 * w) * s;
      ctx.strokeStyle = rgba(P.fx.foam, 0.3); ctx.lineWidth = 0.6 + 1.6 * s;
      const q = E[Math.min(E.length - 1, i + 2)]; ctx.beginPath(); ctx.moveTo(p[0] + p[2] * d, p[1] + p[3] * d); ctx.lineTo(q[0] + p[2] * d, q[1] + p[3] * d); ctx.stroke();
    });
  }
  ctx.restore();
}
// a light figure on the spit (stage x, y; size from the perspective)
function onSpit(ctx, c, who, x, y, t, o = {}) {
  const [X, Y] = pt(c, x, y);
  drop(ctx, who, X, Y, 0.3 * SA.persp(y) * c.z * (o.k ?? 1), t, o);
}
// ---------- the rock from the side: the two seas behind (seam to the horizon), the beach, the rock on the right
const SB = { HY: 772, WL: 1032, GY: 1138, ROCK: [930, 1100, 540] };
SB.seamX = (y) => 470 + 170 * Math.pow(cl((y - SB.HY) / (SB.WL + 8 - SB.HY)), 1.2);
SB.path = (u) => { const a = [372, 1036], b = [344, 880], e = [300, 775], v = 1 - u; return [v * v * a[0] + 2 * v * u * b[0] + u * u * e[0], v * v * a[1] + 2 * v * u * b[1] + u * u * e[1]]; };
function rockSet(ctx, t, c, v, o = {}) {
  const P = pal(v), cS = par(c, 0.12), hy = pt(cS, 0, SB.HY)[1], wl = pt(c, 0, SB.WL)[1], ox = (c.fx - 540) * c.z;
  reset(ctx);
  skyV(ctx, v, { y: hy + 110 - 1400, drift: ox * 0.03 + t * 5 });
  nightSky(ctx, t, v, hy);
  { const ch = par(c, 0.05); ctx.save(); setCam(ctx, ch); tile(ctx, A.hills, v, -1200, SB.HY - A.hills.height + 6, ch); ctx.restore(); }
  // the two seas (the seam runs from the horizon to the foot of the rock); stage coords for the clip, horizon from cS
  const sy = (Y) => pt(c, 0, Y)[1];
  const seam = []; for (let i = 0; i <= 24; i++) { const Y = SB.HY + (SB.WL + 8 - SB.HY) * (i / 24); seam.push([SB.seamX(Y), Y]); }
  const toS = (p) => [pt(c, p[0], p[1])[0], lerp(hy, sy(p[1]), (p[1] - SB.HY) / (SB.WL + 8 - SB.HY))];
  const seamS = seam.map(toS);
  const yb = wl + 50;
  for (const [poly, PP, seed] of [[[[-60, hy - 2], seamS[0], ...seamS, [seamS[seamS.length - 1][0], yb], [-60, yb]], P.A, 5], [[seamS[0], [W + 60, hy - 2], [W + 60, yb], [seamS[seamS.length - 1][0], yb], ...seamS.slice().reverse()], P.B, 9]]) {
    ctx.save(); ctx.beginPath(); poly.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.clip();
    sea(ctx, t, PP, { hy, y1: yb, ox, zs: c.z, seed, rows: 20 });
    ctx.restore();
  }
  hazeBand(ctx, hy, 30, P.A.haze, 0.5);
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < seamS.length - 1; i++) {
    const u = i / seamS.length;
    ctx.strokeStyle = rgba(P.fx.foam, 0.3); ctx.lineWidth = (1 + 9 * u) * c.z; ctx.beginPath(); ctx.moveTo(...seamS[i]); ctx.lineTo(...seamS[i + 1]); ctx.stroke();
    ctx.strokeStyle = rgba(P.fx.foam, 0.6); ctx.lineWidth = (0.6 + 3 * u) * c.z; ctx.beginPath(); ctx.moveTo(...seamS[i]); ctx.lineTo(...seamS[i + 1]); ctx.stroke();
  }
  for (let j = 0; j < 40; j++) {
    const u = (K.rnd(j, 181) + t * 0.02 * (1 + K.rnd(j, 182))) % 1, k = Math.floor(u * (seamS.length - 1)), p = seamS[k], s = (0.2 + u) * c.z;
    ctx.fillStyle = rgba(P.fx.foam, 0.6 * (0.5 + 0.5 * Math.sin(t * 2 + j))); ctx.beginPath(); ctx.ellipse(p[0] + (K.rnd(j, 183) - 0.5) * 22 * s + Math.sin(t + j) * 4 * s, p[1], 5 * s + 1, 1.6 * s + 0.4, 0, 0, TAU); ctx.fill();
  }
  ctx.restore();
  if (o.path) {
    ctx.save();
    const pS = (u) => toS(SB.path(u));
    channel(ctx, t, pS, o.path, 70 * c.z, 3, P.A, { fishA: o.fishA || 0, foam: P.fx.foam });
    ctx.restore();
  }
  ctx.save(); setCam(ctx, c); tile(ctx, A.sand, v, 0, SB.WL - 12, c); ctx.restore();
  wash(ctx, t, { y0: wl, P: P.A, foam: P.fx.foam, amp: 18 * c.z, ox, z: c.z, per: 4.6, ph: 1 });
  if (o.prints) { ctx.save(); setCam(ctx, c); o.prints(ctx, P); ctx.restore(); }
  if (o.behind) o.behind(ctx, P);
  { const [rx, ry, rw] = SB.ROCK, rh = (A.rock.height * rw) / A.rock.width; ctx.save(); setCam(ctx, c);
    ctx.fillStyle = 'rgba(30,24,20,0.28)'; ctx.beginPath(); ctx.ellipse(rx - 40, ry + 6, rw * 0.6, 26, 0, 0, TAU); ctx.fill();
    dv(ctx, A.rock, v, rx - rw / 2, ry - rh, rw, rh); ctx.restore(); }
  if (o.figs) o.figs(ctx, P);
  tufts(ctx, t, par(c, 1.35), v, { y: 1330, seed: 47 });
  reset(ctx);
}
// ---------- close on the basket at the water's edge (the sea behind with the seam; the rock left; the two resting right)
const SC = { HY: 724, WL: 980, B: [590, 1100, 350], RX: 40 };
function closeSet(ctx, t, c, v, o = {}) {
  const P = pal(v), cS = par(c, 0.2), hy = pt(cS, 0, SC.HY)[1], wl = pt(c, 0, SC.WL)[1], ox = (c.fx - 540) * c.z;
  reset(ctx);
  skyV(ctx, v, { y: hy + 110 - 1400, drift: t * 5 + ox * 0.03 });
  { const ch = par(c, 0.1); ctx.save(); setCam(ctx, ch); tile(ctx, A.hills, v, -300, SC.HY - A.hills.height + 6, ch); ctx.restore(); }
  const yb = wl + 60;
  const sx = (Y, X) => [pt(c, X, Y)[0], lerp(hy, pt(c, 0, Y)[1], (Y - SC.HY) / (SC.WL - SC.HY))];
  if (o.seam !== false) {
    const seam = []; for (let i = 0; i <= 16; i++) { const Y = SC.HY + (SC.WL + 20 - SC.HY) * (i / 16); seam.push(sx(Y, 560 - 40 * Math.pow(i / 16, 1.2))); }
    for (const [poly, PP, seed] of [[[[-60, hy - 2], seam[0], ...seam, [seam[seam.length - 1][0], yb], [-60, yb]], P.A, 5], [[seam[0], [W + 60, hy - 2], [W + 60, yb], [seam[seam.length - 1][0], yb], ...seam.slice().reverse()], P.B, 9]]) {
      ctx.save(); ctx.beginPath(); poly.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.clip();
      sea(ctx, t, PP, { hy, y1: yb, ox, zs: c.z * 1.1, seed, rows: 18 });
      ctx.restore();
    }
    ctx.save(); ctx.lineCap = 'round';
    for (let i = 0; i < seam.length - 1; i++) { const u = i / seam.length; ctx.strokeStyle = rgba(P.fx.foam, 0.45); ctx.lineWidth = (1 + 5 * u) * c.z; ctx.beginPath(); ctx.moveTo(...seam[i]); ctx.lineTo(...seam[i + 1]); ctx.stroke(); }
    ctx.restore();
  } else sea(ctx, t, P.A, { hy, y1: yb, ox, zs: c.z * 1.1, seed: 5, rows: 18 });
  hazeBand(ctx, hy, 30, P.A.haze, 0.5);
  if (o.inSea) o.inSea(ctx, P, wl);
  ctx.save(); setCam(ctx, c); tile(ctx, A.sand, v, 0, SC.WL - 12, c); ctx.restore();
  wash(ctx, t, { y0: wl, P: P.A, foam: P.fx.foam, amp: 46 * c.z, ox, z: c.z * 1.2, per: 4.4 });
  if (o.rock !== false) { const rw = 440, rh = (A.rock.height * rw) / A.rock.width; ctx.save(); setCam(ctx, c); ctx.filter = 'blur(3px)'; dv(ctx, A.rock, v, SC.RX - rw / 2, 1004 - rh, rw, rh); ctx.restore(); }
  if (o.figs) o.figs(ctx, P);
  if (o.basket) { ctx.save(); setCam(ctx, c); o.basket(ctx, P); ctx.restore(); }
  if (o.after) o.after(ctx, P);
  tufts(ctx, t, par(c, 1.5), v, { y: 1350, seed: 53, sc: 1.2 });
  reset(ctx);
}
// ---------- the dunes (time-lapse and the crest at night)
const SE = { mtn: 600, dF: 780, dM: 850, dN: 930 };
function duneLayer(ctx, L, v, lightU, x0, y, c) {
  tile(ctx, L.L.c, v, x0, y, c);
  if (lightU > 0.003) { ctx.save(); ctx.globalAlpha = lightU; tile(ctx, L.R.c, v, x0, y, c); ctx.restore(); }
}
function duneSet(ctx, t, c, v, o = {}) {
  const P = pal(v), lu = o.light ?? 1;
  reset(ctx);
  const hy = pt(par(c, 0.1), 0, 880)[1];
  skyV(ctx, v, { y: hy + 200 - 1400, drift: o.skyDrift ?? t * 6 });
  nightSky(ctx, t, v, hy, o.moon || {});
  if (o.sky) o.sky(ctx, hy, P);
  const layers = [['mtn', 0.05], ['dF', 0.2], ['dM', 0.45], ['dN', 1]];
  for (const [n, p] of layers) {
    if (o.skip && o.skip.includes(n)) continue;
    const cp = par(c, p); ctx.save(); setCam(ctx, cp);
    if (n === 'mtn') tile(ctx, A.mtn, v, -300, SE.mtn, cp);
    else duneLayer(ctx, A[n], v, lu, -200, SE[n], cp);
    if (n === 'dF') hazeBand(ctx, SE.dF + 90, 60, P.A.haze, 0.25);
    if (o.on && o.on[n]) o.on[n](ctx, cp, P);
    ctx.restore();
  }
  if (o.cloudSh) o.cloudSh(ctx);
  reset(ctx);
}
const ridgeAt = (n, x) => SE[n] + A[n].L.ridge(x + 200);

// ================================================================== the shots
// cover: the junction at dawn, the two walk up the spit (the title is drawn over the calm sky)
const CV = { m: [548, 1352], y: [712, 1392], v: 14 };
function sCover(ctx, t) {
  const c = camK(t, [[0, C(600, 1080, 1.38, 540, 1140)], [4.8, C(604, 1078, 1.46, 540, 1140)]]);
  junctionSet(ctx, t, c, tod('dawn'), {
    sky: (x, hy) => { K.glow(x, 760, hy + 4, 420, '#ffcf98', 0.34, 'lighter', 0.3); K.glow(x, 760, hy + 2, 160, '#fff0d0', 0.25, 'lighter', 0.25); },
    before: (x, P) => {
      // their footprints up the spit, from the bottom of the frame to where they are
      for (const [p0, s0] of [[CV.m, 1], [CV.y, 0.95]]) {
        for (let k = 0; k < 40; k++) {
          const y = p0[1] - CV.v * t + 8 + k * 11 * SA.persp(p0[1] + k * 10) * 0.5;
          if (y > 1700) break;
          print(x, p0[0] + (k % 2 ? 6 : -6) * SA.persp(y) * 0.3, y, SA.persp(y) * 0.3 * s0, 1, P);
        }
      }
    },
    figs: (x) => {
      // they walk up the spit towards the rock (the farther one first)
      onSpit(x, c, 'M', CV.m[0], CV.m[1] - CV.v * t, t, { ph: (t + 3) / 0.55 + 0.5, hop: 0.7 });
      onSpit(x, c, 'Y', CV.y[0], CV.y[1] - CV.v * t, t, { ph: (t + 3) / 0.55, hop: 0.7, basket: { w: 48 } });
    },
    fg: () => {
      // dark grass framing the two bottom corners, close to the lens
      ctx.save(); ctx.lineCap = 'round';
      for (const [bx, by, sd, dir] of [[-10, 1950, 71, 1], [1090, 1960, 72, -1]]) {
        for (let k = 0; k < 12; k++) {
          const l = 220 + K.rnd(k, sd) * 220, lean = dir * (0.2 + 0.5 * K.rnd(k, sd + 1)) + 0.06 * Math.sin(t * 1.2 + k * 0.7 + sd), dx = (k - 6) * 9;
          blade(ctx, bx + dx, by, bx + dx + lean * l * 0.3, by - l * 0.6, bx + dx + lean * l, by - l, 7 + K.rnd(k, sd + 2) * 7, k % 3 ? '#4e4a30' : '#7a6e3e');
        }
      }
      ctx.restore();
    },
  });
}
// 18:60 «وإذ قال موسى لفتاه لا»: along the coast, morning
const W1 = { t0: 1.5, v: 160, step: 80, xm: 380, xy: 150 };
function sCoast(ctx, t) {
  const m = walker(t, { t0: W1.t0, x0: W1.xm, v: W1.v, step: W1.step, r: 0.4 }), y = walker(t, { t0: W1.t0 + 0.25, x0: W1.xy, v: W1.v, step: W1.step, r: 0.4 });
  const u = pr(t, T.hook - 0.5, T.dunes + 0.3);
  const c = C(m.x - 70 - 60 * u, lerp(1000, 1020, u), lerp(1.04, 1.12, io(u)), 540, 960);
  coastSet(ctx, t, c, todAt(t, [[3, 'morning'], [9, 'morning']]), {
    prints: (x, P) => { printsOf(x, y, SD.GY, 0.9, P, { kFrom: -60 }); printsOf(x, m, SD.GM, 0.95, P, { kFrom: -60 }); },
    figs: (x, P) => {
      drop(x, 'M', ...pt(c, m.x, SD.GM), 0.95 * c.z, t, { ph: m.ph, hop: m.hop, dir: 1 });
      drop(x, 'Y', ...pt(c, y.x, SD.GY), 0.9 * c.z, t, { ph: y.ph, hop: y.hop, dir: 1, basket: { w: 50, side: 1 } });
    },
  });
}
// 18:60 «أبرح حتى أبلغ مجمع»: time-lapse over the dunes, the sun crosses the sky (an ordinary small sun)
function sDunes(ctx, t) {
  const t0 = T.dunes, t1 = T.ridge, u = pr(t, t0 - 0.4, t1 + 0.5);
  const c = C(540 + (t - t0) * 40, 960, 1 + 0.05 * u);
  const v = todAt(t, [[t0 - 0.4, 'day'], [t0 + 1.8, 'day'], [t1 + 0.5, 'gold']]);
  const sx = lerp(130, 980, u), sy = 420 - 260 * Math.sin(Math.PI * cl(u * 0.95 + 0.03));
  const m = walker(t, { t0: t0 - 2, x0: -50, v: 150, step: 50 }), y = walker(t, { t0: t0 - 2.17, x0: -240, v: 150, step: 50 });
  duneSet(ctx, t, c, v, {
    light: io(u), skyDrift: t * 160,
    sky: (x) => sunDisk(x, sx, sy, 26, 1),
    on: {
      dM: (x, cp, P) => {
        for (const wk of [y, m]) { const n = Math.floor(Math.abs(wk.d) / wk.step - 0.5); for (let k = -6; k <= n; k++) { const px = wk.x0 + (k + 0.5) * wk.step; print(x, px, ridgeAt('dM', px) + 4, 0.5, 0.8, P); } }
        const s = 0.44;
        x.save(); x.setTransform(1, 0, 0, 1, 0, 0);
        drop(x, 'Y', ...pt(cp, y.x, ridgeAt('dM', y.x) + 2), s * cp.z, t, { ph: y.ph, hop: 1, dir: 1, basket: { w: 50 } });
        drop(x, 'M', ...pt(cp, m.x, ridgeAt('dM', m.x) + 2), s * cp.z, t, { ph: m.ph, hop: 1, dir: 1 });
        x.restore();
      },
    },
    cloudSh: (x) => {
      // soft cloud shadows racing over the dunes (time-lapse)
      x.save(); x.globalCompositeOperation = 'multiply';
      for (let k = 0; k < 4; k++) {
        const cx = ((k * 430 + (t - t0) * 520) % 1800) - 360, cy = 980 + k * 80 + 40 * Math.sin(k * 2);
        for (let j = 0; j < 4; j++) K.puff(x, cx + (j - 1.5) * 110, cy + Math.sin(j * 2 + k) * 14, 150 + 30 * k, '#b08a8a', 0.45, j + k, 0);
      }
      x.restore();
    },
  });
}
// 18:60 «البحرين أو أمضي حقبا»: the crest at dusk, night, dawn (time passing)
function sRidge(ctx, t) {
  const t0 = T.ridge, t1 = T.r1e + 0.5, d = t1 - t0;
  const v = todAt(t, [[t0 - 0.4, 'sunset'], [t0 + d * 0.3, 'night'], [t0 + d * 0.62, 'night'], [t1 + 0.2, 'dawn']]);
  const m = walker(t, { t0: t0 - 3, x0: 300, v: 80, step: 44 }), y = walker(t, { t0: t0 - 3.27, x0: 100, v: 80, step: 44 });
  const c = C(m.x + 30, 1020, 1.22, 540, 960);
  duneSet(ctx, t, c, v, {
    light: 1, skyDrift: t * 30, skip: ['dF'], moon: { moonX: 300 - (t - t0) * 20, moonY: 360 - (t - t0) * 30 },
    on: {
      dN: (x, cp, P) => {
        for (const wk of [y, m]) { const n = Math.floor(Math.abs(wk.d) / wk.step - 0.5); for (let k = -14; k <= n; k++) { const px = wk.x0 + (k + 0.5) * wk.step; print(x, px, ridgeAt('dN', px) + 5, 0.8, 0.8, P); } }
        x.save(); x.setTransform(1, 0, 0, 1, 0, 0);
        drop(x, 'Y', ...pt(cp, y.x, ridgeAt('dN', y.x) + 3), 0.8 * cp.z, t, { ph: y.ph, hop: 1, dir: 1, basket: { w: 50 } });
        drop(x, 'M', ...pt(cp, m.x, ridgeAt('dN', m.x) + 3), 0.84 * cp.z, t, { ph: m.ph, hop: 1, dir: 1 });
        x.restore();
      },
    },
  });
}
// 18:61 «وجدا في السير»: low and fast
function sHurry(ctx, t) {
  const t0 = T.tl[1].start;
  const m = walker(t, { t0: t0 - 2, x0: 0, v: 330, step: 112 }), y = walker(t, { t0: t0 - 2.1, x0: -230, v: 330, step: 112 });
  const c = C(m.x - 120, 1060, 1.28, 540, 960);
  coastSet(ctx, t, c, tod('morning'), {
    prints: (x, P) => { printsOf(x, y, SD.GY, 0.95, P); printsOf(x, m, SD.GM, 1, P); },
    figs: (x, P) => {
      for (const [wk, gy] of [[y, SD.GY], [m, SD.GM]]) {
        // sand kicked up at each step
        for (let k = Math.max(0, Math.floor(wk.ph) - 3); k <= Math.floor(wk.ph); k++) {
          const age = (wk.ph - k) * (wk.step / 330), [px, py] = pt(c, wk.x0 + k * wk.step, gy);
          if (age < 0.9) for (let j = 0; j < 3; j++) K.puff(x, px - 20 - age * 70 * (j + 1), py - 8 - age * 60 * (1 + 0.3 * j), (22 + age * 80) * c.z, '#caa070', 0.55 * (1 - age / 0.9), j, j);
        }
      }
      drop(x, 'Y', ...pt(c, y.x, SD.GY), 0.92 * c.z, t, { ph: y.ph, hop: 1.3, dir: 1, basket: { w: 50 } });
      drop(x, 'M', ...pt(c, m.x, SD.GM), 0.96 * c.z, t, { ph: m.ph, hop: 1.3, dir: 1 });
    },
    after: (x) => {
      // speed streaks of the grass and sand in front
      x.save(); x.strokeStyle = 'rgba(255,240,210,0.25)'; x.lineCap = 'round';
      for (let k = 0; k < 14; k++) { const yy = 1180 + K.rnd(k, 191) * 600, xx = ((K.rnd(k, 192) * 1600 - m.x * 1.6) % 1600 + 1600) % 1600 - 300; x.lineWidth = 2 + K.rnd(k, 193) * 3; x.beginPath(); x.moveTo(xx, yy); x.lineTo(xx + 120 + K.rnd(k, 194) * 140, yy); x.stroke(); }
      x.restore();
    },
  });
}
// 18:61 «فلما وصلا ملتقى البحرين»: crane up over a dune crest: the junction
function sReveal(ctx, t) {
  const t0 = T.c61[1] - 0.1;
  const c = camK(t, [[t0 - 0.3, C(610, 1300, 1.6)], [t0 + 2.2, C(600, 1066, 1.3)], [t0 + 4, C(598, 1060, 1.28)]]);
  junctionSet(ctx, t, c, tod('day'), {
    figs: (x, P) => {
      const u = pr(t, t0 - 0.3, t0 + 2.6);
      const ym = lerp(1400, 1150, u), yy = lerp(1440, 1186, u);
      onSpit(x, c, 'M', lerp(530, 560, u), ym, t, { ph: (t - t0) / 0.45 + 0.5, hop: 1, dir: 1 });
      onSpit(x, c, 'Y', lerp(680, 690, u), yy, t, { ph: (t - t0) / 0.45, hop: 1, dir: 1, basket: { w: 48 } });
    },
    fg: (x) => { const cf = par(c, 1.7); x.save(); setCam(x, cf); x.drawImage(A.fg.c, A.fg.x0, A.fg.y0); x.restore(); },
  });
}
// 18:61 «جلسا عند صخرة»: at the rock; they arrive and sit, Yusha' sets the basket down
const RK = { xm: 440, xy: 250, bx: 335 };
function rockPose(t, t0) {
  // arrival walk -> sit; returns states for Musa, Yusha' and the basket
  const m = walker(t, { t0: t0 - 1.2, t1: t0 + 1.0, x0: arriveX0(RK.xm, 170, t0 - 1.2, t0 + 1.0), v: 170, step: 80, r: 0.3 });
  const y = walker(t, { t0: t0 - 1.0, t1: t0 + 1.3, x0: arriveX0(RK.xy, 160, t0 - 1.0, t0 + 1.3), v: 160, step: 80, r: 0.3 });
  return { m, y, sitM: ss(t, t0 + 1.0, t0 + 1.6), sitY: ss(t, t0 + 1.9, t0 + 2.5), put: ss(t, t0 + 1.35, t0 + 1.95) };
}
function restingFigs(x, c, t, st, P, { basketInside = true } = {}) {
  const { m, y, sitM, sitY, put } = st;
  const bIn = basketInside ? (cx, rx, ry, rimY) => fish(cx, 0, rimY + ry * 0.15, rx * 1.5, -0.15, {}) : null;
  // the basket: carried at Yusha's side, then set down on the sand beside him
  const [ygx, ygy] = pt(c, y.x, SB.GY);
  if (put > 0.01) {
    const [bx, by] = pt(c, RK.bx, SB.GY - 20), cx = lerp(ygx + 62 * 0.92 * c.z, bx, put), cy = lerp(ygy - 30 * c.z, by, oc(put));
    basket(x, cx, cy, 56 * c.z, { tilt: lerp(0.16, 0.3, put), inside: bIn });
  }
  drop(x, 'Y', ygx, ygy, 0.92 * c.z, t, { ph: y.hop > 0 ? y.ph : null, hop: y.hop, dir: 1, sit: sitY, basket: put > 0.01 ? null : { w: 52, inside: bIn } });
  drop(x, 'M', ...pt(c, m.x, SB.GY + 6), 0.96 * c.z, t, { ph: m.hop > 0 ? m.ph : null, hop: m.hop, dir: 1, sit: sitM });
}
function sRock(ctx, t) {
  const t0 = T.c61[2];
  const c = camK(t, [[t0 - 0.4, C(430, 1010, 1.12)], [t0 + 4.2, C(450, 1030, 1.24)]]);
  const st = rockPose(t, t0);
  rockSet(ctx, t, c, tod('day'), {
    prints: (x, P) => { printsOf(x, st.y, SB.GY, 0.92, P, { kFrom: -10 }); printsOf(x, st.m, SB.GY + 6, 0.96, P, { kFrom: -10 }); },
    figs: (x, P) => restingFigs(x, c, t, st, P),
  });
}
// the basket close up: the fish in it; the two resting by the rock behind
function basketClose(ctx, t, c, v, { fishFn = null, aliveU = 0, leap = null, empty = false, tilt = 0.28, rock = true, seam = true, figs = true } = {}) {
  closeSet(ctx, t, c, v, {
    rock, seam,
    figs: figs ? (x, P) => {
      drop(x, 'Y', ...pt(c, 862, 1080), 0.64 * c.z, t, { sit: 1 });
      drop(x, 'M', ...pt(c, 1000, 1068), 0.66 * c.z, t, { sit: 1 });
    } : null,
    inSea: leap ? (x, P, wl) => leap.sea(x, P, wl) : null,
    basket: (x, P) => {
      const [bx, by, bw] = SC.B;
      const shakeA = leap ? leap.shake : 0;
      basket(x, bx + Math.sin(t * 40) * shakeA * 3, by, bw, {
        tilt, rot: Math.sin(t * 31) * shakeA * 0.03, pivot: [bx, by],
        inside: empty ? null : fishFn,
        rising: leap ? leap.rising : null,
      });
    },
    after: leap ? (x, P) => leap.after(x, P) : null,
  });
}
// the fish lying in the basket (still, or coming to life: aliveU 0..1 = twitches, then wriggles)
function fishIn(t, aliveU, t0) {
  return (x, rx, ry, rimY) => {
    const tw = aliveU > 0 ? Math.sin((t - t0) * (8 + 10 * aliveU)) * (0.15 + 0.5 * aliveU) * (aliveU < 0.4 ? Math.max(0, Math.sin((t - t0) * 3)) : 1) : 0;
    fish(x, Math.sin(t * 20) * aliveU * 2, rimY + ry * 0.2 - aliveU * 4, rx * 1.45, -0.12 + tw * 0.12, { bend: tw, wet: aliveU });
  };
}
function sBasket(ctx, t) {
  const t0 = lerp(T.c61[3], T.c61[4], 0.35);
  const c = camK(t, [[t0 - 0.3, C(560, 990, 1.0)], [T.c61[5], C(548, 1006, 1.12)]]);
  basketClose(ctx, t, c, tod('day'), { fishFn: fishIn(t, 0, 0) });
}
// the fish comes to life and leaps into the sea; times: alive (twitches), leap, entry
function leapPlan(tA, tS) { return { alive: tA + 0.25, wriggle: tA + 1.0, leap: tS - 0.35, entry: tS + 0.2 }; }
function leapShot(ctx, t, c, v, L) {
  const aliveU = pr(t, L.alive, L.wriggle) * 0.4 + pr(t, L.wriggle, L.leap) * 0.6;
  const inBasket = t < L.leap;
  const [bx, by, bw] = SC.B, rimY = by - bw * 0.62 * Math.cos(lerp(0.2, 1.25, 0.28));
  const p0 = [bx - 20, rimY + 4], p2 = [318, SC.WL - 34];
  const fl = pr(t, L.leap, L.entry);
  const arc = (u) => [lerp(p0[0], p2[0], u), lerp(p0[1], p2[1], u) - 330 * Math.sin(Math.PI * u)];
  const leap = {
    shake: hump(t, L.wriggle, L.wriggle + 0.3, L.leap - 0.1, L.leap + 0.1) * 1,
    rising: !inBasket && fl < 0.18 ? (x) => { const [fx, fy] = arc(fl); fish(x, fx - bx, fy - by, bw * 0.72, -1.2 + fl * 4, { bend: Math.sin(t * 30) * 0.5, wet: 1 }); } : null,
    after: (x) => {
      x.save(); setCam(x, c);
      if (!inBasket && fl >= 0.18 && fl < 1) { const [fx, fy] = arc(fl), [gx, gy] = arc(Math.min(1, fl + 0.02)); fish(x, fx, fy, bw * 0.72, Math.atan2(gy - fy, gx - fx), { bend: Math.sin(t * 30) * 0.5, wet: 1 }); }
      // drops shaken from the fish in the air
      if (!inBasket && fl < 1) for (let j = 0; j < 8; j++) { const [fx, fy] = arc(Math.max(0, fl - 0.05 * j)); x.fillStyle = 'rgba(255,255,255,0.7)'; x.beginPath(); x.arc(fx + (K.rnd(j, 201) - 0.5) * 40, fy + j * 6, 3 + K.rnd(j, 202) * 3, 0, TAU); x.fill(); }
      x.restore();
    },
    sea: (x, P) => {
      x.save(); setCam(x, c);
      const age = t - L.entry;
      if (age > -0.05) {
        splash(x, p2[0], p2[1] + 6, age, 0.9, P.fx.foam);
        // the fish goes off under the surface, leaving a line in the water
        const u = pr(t, L.entry, L.entry + 1.8), hx = lerp(p2[0], 330, u), hy2 = lerp(p2[1] + 4, SC.HY + 30, Math.pow(u, 0.6));
        x.strokeStyle = rgba(P.fx.foam, 0.55 * (1 - u * 0.5)); x.lineWidth = 4; x.lineCap = 'round';
        x.beginPath(); x.moveTo(p2[0], p2[1] + 4); x.quadraticCurveTo(lerp(p2[0], hx, 0.5) + 20, lerp(p2[1], hy2, 0.5), hx, hy2); x.stroke();
        if (u < 1) fish(x, hx, hy2, 60 * (1 - u * 0.7), Math.atan2(hy2 - p2[1], hx - p2[0]), { dark: true, alpha: 0.65, bend: Math.sin(t * 16) * 0.5 });
        // rings left on the surface along the way
        for (let r = 0; r < 4; r++) { const ru = u - r * 0.2; if (ru <= 0 || ru > 1) continue; const q = [lerp(p2[0], 330, ru * 0.8), lerp(p2[1] + 4, SC.HY + 30, Math.pow(ru * 0.8, 0.6))], sc = 1 - ru * 0.6;
          x.strokeStyle = rgba(P.fx.foam, 0.5 * (1 - (u - ru))); x.lineWidth = 2; x.beginPath(); x.ellipse(q[0], q[1], (16 + (u - ru) * 60) * sc, (4 + (u - ru) * 12) * sc, 0, 0, TAU); x.stroke(); }
      }
      x.restore();
    },
  };
  basketClose(ctx, t, c, v, { fishFn: inBasket ? fishIn(t, aliveU, L.alive) : null, leap, empty: !inBasket, figs: c.z < 1.3 });
}
function sLeap(ctx, t) {
  const L = leapPlan(T.c61[5], T.c61[6]);
  let c = camK(t, [[T.c61[5] - 0.2, C(545, 1000, 1.42)], [L.leap, C(540, 990, 1.46)], [L.entry + 0.3, C(420, 960, 1.34)], [L.entry + 2, C(400, 950, 1.3)]]);
  c = shake(c, t, 5 * hump(t, L.leap - 0.05, L.leap + 0.05, L.entry + 0.1, L.entry + 0.5));
  leapShot(ctx, t, c, tod('day'), L);
}
// 18:61 «ويتخذ له فيه طريقا مفتوحا»: the way in the sea opens and stays open; the camera pulls back and up
function pathShot(ctx, t, t0, t1, v) {
  const c = camK(t, [[t0 - 0.3, C(560, 1012, 2.3, 540, 760)], [t0 + 0.5, C(556, 1008, 2.2, 540, 770)], [t1 - 0.2, C(548, 950, 1.18, 540, 880)], [t1 + 1.5, C(548, 945, 1.15, 540, 885)]]);
  const h = io(pr(t, t0, t1 - 0.4));
  junctionSet(ctx, t, c, v, {
    path: h, fishA: 1 - pr(t, t1 - 0.6, t1),
    figs: (x) => { onSpit(x, c, 'M', 604, 1066, t, { sit: 1, k: 1.15 }); onSpit(x, c, 'Y', 536, 1082, t, { sit: 1, k: 1.15 }); },
    before: (x) => { const s = SA.persp(1058) * 0.3 * 1.15; basket(x, 572, 1058, 52 * s, { tilt: 0.3 }); },
  });
}
function sPath(ctx, t) { pathShot(ctx, t, T.c61[7] - 0.5, T.n1e, tod('day')); }
// 18:62 «فلما جاوزا»: they walk on past the rock, golden afternoon; the way in the sea stays open behind them
function sPass(ctx, t) {
  const t0 = T.tl[2].start;
  const m = walker(t, { t0: t0 - 2, x0: 300, v: 210, step: 84 }), y = walker(t, { t0: t0 - 2.2, x0: 110, v: 210, step: 84 });
  const c = C(m.x + 150 - 30 * pr(t, t0, t0 + 2.4), 1000, 1.02);
  rockSet(ctx, t, c, tod('gold'), {
    path: 1,
    prints: (x, P) => { printsOf(x, y, SB.GY, 0.92, P); printsOf(x, m, SB.GY + 6, 0.96, P); },
    figs: (x, P) => {
      drop(x, 'Y', ...pt(c, y.x, SB.GY), 0.92 * c.z, t, { ph: y.ph, hop: 1, dir: 1, basket: { w: 52 } });
      drop(x, 'M', ...pt(c, m.x, SB.GY + 6), 0.96 * c.z, t, { ph: m.ph, hop: 1, dir: 1 });
    },
  });
}
// 18:62 «قال لفتاه آتنا»: time-lapse along a long coast: sunset, night, morning
function sLapse(ctx, t) {
  const t0 = T.lapse, t1 = T.stop, d = t1 - t0;
  const v = todAt(t, [[t0 - 0.4, 'gold'], [t0 + d * 0.25, 'sunset'], [t0 + d * 0.48, 'night'], [t0 + d * 0.7, 'night'], [t1 + 0.3, 'morning']]);
  const m = walker(t, { t0: t0 - 2, x0: -120, v: 300, step: 70 }), y = walker(t, { t0: t0 - 2, x0: -300, v: 300, step: 70 });
  const c = C(540 + (t - t0) * 90, 1060, 0.74, 540, 1000);
  coastSet(ctx, t, c, v, {
    skyDrift: 90, moon: { moonX: 760 - (t - t0) * 60, moonY: 300 + (t - t0) * 20 },
    prints: (x, P) => { printsOf(x, y, SD.GY, 0.9, P, { kFrom: -10 }); printsOf(x, m, SD.GM, 0.95, P, { kFrom: -10 }); },
    figs: (x, P) => {
      drop(x, 'Y', ...pt(c, y.x, SD.GY), 0.9 * c.z, t, { ph: y.ph, hop: 1, dir: 1, basket: { w: 50 } });
      drop(x, 'M', ...pt(c, m.x, SD.GM), 0.95 * c.z, t, { ph: m.ph, hop: 1, dir: 1 });
    },
  });
}
// 18:62 «غداءنا لقد لقينا»: morning; they slow down and stop; the basket is set down; they sit, tired
const ST = { xm: 620, xy: 400 };
function stopPose(t) {
  const t0 = T.stop;
  const m = walker(t, { t0: t0 - 2, t1: t0 + 0.75, x0: arriveX0(ST.xm, 95, t0 - 2, t0 + 0.75, 0.4), v: 95, step: 62, r: 0.4 });
  const y = walker(t, { t0: t0 - 2, t1: t0 + 1.15, x0: arriveX0(ST.xy, 95, t0 - 2, t0 + 1.15, 0.4), v: 95, step: 62, r: 0.4 });
  const tL = T.w(T.q2, 6);
  return { m, y, put: ss(t, t0 + 1.4, t0 + 2.0), sitM: ss(t, tL + 0.1, tL + 0.9), sitY: ss(t, tL + 0.3, tL + 1.1), lean: 0.09 * hump(t, t0 + 0.1, t0 + 0.6, t0 + 1.3, t0 + 1.8) };
}
function stopFigs(x, c, t, st, { open = 0 } = {}) {
  const { m, y, put, sitM, sitY, lean } = st;
  const [ygx, ygy] = pt(c, y.x, SD.GY), [bx, by] = pt(c, 512, SD.GY + 26);
  if (put > 0.01) basket(x, lerp(ygx + 62 * 0.9 * c.z, bx, put), lerp(ygy - 30 * c.z, by, oc(put)), lerp(50 * 0.9, 74, put) * c.z, { tilt: lerp(0.16, 0.3 + 0.3 * open, put), empty: true });
  drop(x, 'Y', ygx, ygy, 0.9 * c.z, t, { ph: y.hop > 0 ? y.ph : null, hop: y.hop, dir: 1, sit: sitY, basket: put > 0.01 ? null : { w: 50 } });
  drop(x, 'M', ...pt(c, m.x, SD.GM), 0.95 * c.z, t, { ph: m.hop > 0 ? m.ph : null, hop: m.hop * 0.7, dir: 1, sit: sitM, lean: -lean });
}
function sStop(ctx, t) {
  const t0 = T.stop;
  const st = stopPose(t);
  const c = camK(t, [[t0 - 0.4, C(560, 1010, 1.16)], [t0 + 1.5, C(530, 1016, 1.2)], [T.empty + 0.4, C(520, 1030, 1.32)]]);
  coastSet(ctx, t, c, tod('morning'), {
    prints: (x, P) => { printsOf(x, st.y, SD.GY, 0.9, P); printsOf(x, st.m, SD.GM, 0.95, P); },
    figs: (x) => stopFigs(x, c, t, st),
  });
}
// 18:62 «من سفرنا هذا نصبا»: the camera rises over the basket: it is empty
function sEmpty(ctx, t) {
  const t0 = T.empty;
  const u = io(pr(t, t0 + 0.2, t0 + 2.4));
  const c = C(540, lerp(980, 1040, u), lerp(1.0, 1.5, u), 540, lerp(960, 860, u));
  closeSet(ctx, t, c, tod('morning'), {
    rock: false, seam: false,
    figs: (x) => { drop(x, 'Y', ...pt(c, 200, 1030), 0.7 * c.z, t, { sit: 1 }); drop(x, 'M', ...pt(c, 890, 1024), 0.72 * c.z, t, { sit: 1 }); },
    basket: (x) => basket(x, SC.B[0], SC.B[1], SC.B[2], { tilt: lerp(0.28, 0.9, u), empty: true }),
    after: (x) => K.motes(x, t, { n: 26, y0: 700, y1: 1300, col: '#fff0d0', a: 0.4, r: [1.2, 3], rise: 10, seed: 23 }),
  });
}
// 18:63 «قال له خادمه»: by the empty basket; Yusha' turns to Musa
function sTalk(ctx, t) {
  const t0 = T.tl[3].start;
  const c = camK(t, [[t0 - 0.3, C(510, 1030, 1.26)], [t0 + 3, C(512, 1034, 1.34)]]);
  const st = { m: { x: ST.xm, hop: 0 }, y: { x: ST.xy + 26 * ss(t, t0 + 0.2, t0 + 1.0), hop: 0 }, put: 1, sitM: 1, sitY: 1 - 0.3 * hump(t, t0 + 0.1, t0 + 0.5, t0 + 1.0, t0 + 1.5), lean: 0 };
  coastSet(ctx, t, c, tod('morning'), {
    prints: (x, P) => { for (let k = -30; k < 0; k++) { print(x, ST.xm + k * 62 + 31, SD.GM + (k % 2 ? 4 : -4), 0.95, 1, P); print(x, ST.xy + k * 62 + 31, SD.GY + (k % 2 ? 4 : -4), 0.9, 1, P); } },
    figs: (x) => {
      const [bx, by] = pt(c, 512, SD.GY + 26);
      basket(x, bx, by, 74 * c.z, { tilt: 0.34, empty: true });
      drop(x, 'Y', ...pt(c, st.y.x, SD.GY), 0.9 * c.z, t, { sit: st.sitY, lean: 0.1 * ss(t, t0 + 0.2, t0 + 0.9) });
      drop(x, 'M', ...pt(c, st.m.x, SD.GM), 0.95 * c.z, t, { sit: 1 });
    },
  });
}
// ---------- the flashback (sepia memory; the light figures are drawn after the sepia, in their colours)
function memory(ctx, t, fn) {
  reset(BX3); BX3.clearRect(0, 0, W, H);
  DEFER = [];
  fn(BX3, t);
  const list = DEFER; DEFER = null;
  reset(ctx);
  ctx.filter = 'sepia(0.78) saturate(1.05) contrast(1.06) brightness(0.94)'; ctx.drawImage(BUF3, 0, 0); ctx.filter = 'none';
  ctx.globalCompositeOperation = 'soft-light'; ctx.globalAlpha = 0.35; ctx.fillStyle = '#ffc888'; ctx.fillRect(0, 0, W, H);
  reset(ctx);
  for (const [m, ga, ...args] of list) { ctx.save(); ctx.setTransform(m); ctx.globalAlpha = ga * 0.95; K.lightFigure(ctx, ...args); ctx.restore(); }
  reset(ctx);
  ctx.drawImage(A.memVig, 0, 0);
  // the old film: a soft flicker and a few specks
  ctx.fillStyle = `rgba(255,236,200,${0.04 + 0.03 * Math.sin(t * 23) * Math.sin(t * 7)})`; ctx.fillRect(0, 0, W, H);
  const f = Math.floor(t * 12);
  for (let j = 0; j < 7; j++) { ctx.fillStyle = `rgba(80,56,30,${0.25 * K.rnd(f * 7 + j, 211)})`; ctx.beginPath(); ctx.arc(K.rnd(f * 7 + j, 212) * W, K.rnd(f * 7 + j, 213) * H, 1 + K.rnd(f * 7 + j, 214) * 2.5, 0, TAU); ctx.fill(); }
}
const mem = (fn) => (ctx, t) => memory(ctx, t, fn);
// «أتذكر حين لجأنا إلى الصخرة التي استرحنا عندها»
function mRock(ctx, t) {
  const t0 = T.c63[1];
  const c = camK(t, [[t0 - 0.2, C(420, 1000, 1.02)], [T.c63[2] + 0.5, C(440, 1012, 1.14)]]);
  const st = { m: { x: RK.xm, hop: 0 }, y: { x: RK.xy, hop: 0 }, sitM: 1, sitY: 1, put: 1 };
  rockSet(ctx, t, c, tod('day'), { figs: (x, P) => restingFigs(x, c, t, st, P) });
}
// «فإني نسيت أن أخبرك ما كان من الحوت»
function mBasket(ctx, t) {
  const t0 = T.c63[2];
  const c = camK(t, [[t0 - 0.4, C(570, 980, 1.06)], [T.c63[3] + 0.4, C(520, 996, 1.16)]]);
  basketClose(ctx, t, c, tod('day'), { fishFn: fishIn(t, 0, 0) });
}
// «وما أنساني أن أذكر ذلك لك إلا الشيطان» (nothing is drawn for it: the two resting by the rock, the basket beside them)
function mRest(ctx, t) {
  const t0 = T.c63[3];
  const c = camK(t, [[t0 - 0.3, C(330, 1070, 1.62)], [T.c63[4] + 0.3, C(356, 1074, 1.74)]]);
  const st = { m: { x: RK.xm, hop: 0 }, y: { x: RK.xy, hop: 0 }, sitM: 1, sitY: 1, put: 1 };
  rockSet(ctx, t, c, tod('day'), { figs: (x, P) => restingFigs(x, c, t, st, P) });
}
// «فإن الحوت الميت دبت فيه الحياة، وقفز في البحر»
function mLeap(ctx, t) {
  const L = leapPlan(T.c63[4], T.c63[5]);
  let c = camK(t, [[T.c63[4] - 0.2, C(545, 1000, 1.36)], [L.leap, C(540, 992, 1.44)], [L.entry + 0.3, C(420, 960, 1.34)], [L.entry + 2, C(400, 950, 1.3)]]);
  c = shake(c, t, 4 * hump(t, L.leap - 0.05, L.leap + 0.05, L.entry + 0.1, L.entry + 0.5));
  leapShot(ctx, t, c, tod('day'), L);
}
// «واتخذ له فيه طريقا»
function mPath(ctx, t) { pathShot(ctx, t, T.c63[6] - 0.1, T.c63[7] - 0.2, tod('day')); }
// «وكان أمره مما يعجب منه»: back to the present; Musa rises
function sBack(ctx, t) {
  const t0 = T.c63[7];
  const c = camK(t, [[t0 - 0.6, C(520, 1034, 1.34)], [T.tl[4].start + 0.5, C(540, 1010, 1.06)]]);
  coastSet(ctx, t, c, tod('morning'), {
    prints: (x, P) => { for (let k = -30; k < 0; k++) { print(x, ST.xm + k * 62 + 31, SD.GM + (k % 2 ? 4 : -4), 0.95, 1, P); print(x, ST.xy + k * 62 + 31, SD.GY + (k % 2 ? 4 : -4), 0.9, 1, P); } },
    figs: (x) => {
      const [bx, by] = pt(c, 512, SD.GY + 26);
      basket(x, bx, by, 74 * c.z, { tilt: 0.34, empty: true });
      drop(x, 'Y', ...pt(c, ST.xy + 26, SD.GY), 0.9 * c.z, t, { sit: 1 - ss(t, t0 + 1.3, t0 + 2.0), lean: 0.1 });
      drop(x, 'M', ...pt(c, ST.xm, SD.GM), 0.95 * c.z, t, { sit: 1 - ss(t, t0 + 0.5, t0 + 1.2), lift: 10 * hump(t, t0 + 0.5, t0 + 0.9, t0 + 1.1, t0 + 1.6) });
    },
  });
}
// 18:64 «قال ذلك ما كنا نبغ»: looking back along the beach: their prints run back towards the far point; they turn and go
function sTurn(ctx, t) {
  const t0 = T.tl[4].start, tTurn = T.w(T.q3, 1), tGo = T.w(T.q3, 4) - 0.4;
  const v = tod('day'), P = pal(v);
  const c = camK(t, [[t0 - 0.3, C(540, 980, 1.0)], [T.ret + 0.4, C(540, 950, 1.1)]]);
  reset(ctx);
  const hy = pt(c, 0, SF.HY)[1], [vx, vy] = pt(c, ...SF.VP);
  skyV(ctx, v, { y: hy + 90 - 1400, drift: t * 5 });
  // the sea on the right of the shore line
  ctx.save(); setCam(ctx, c);
  ctx.beginPath(); ctx.moveTo(SF.VP[0] - 40, SF.HY - 1); ctx.lineTo(1800, SF.HY - 1); ctx.lineTo(1800, 2000); ctx.lineTo(SF.shoreX(2000), 2000); ctx.lineTo(SF.VP[0] + 40, SF.HY); ctx.closePath(); ctx.clip();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  sea(ctx, t, P.A, { hy, y1: pt(c, 0, 2000)[1], zs: c.z, seed: 15, rows: 26, drift: -14 });
  ctx.restore();
  hazeBand(ctx, hy, 26, P.A.haze, 0.55);
  ctx.save(); setCam(ctx, c);
  // the far point with the rock, where the way came from
  ctx.fillStyle = '#c8b494'; ctx.beginPath(); ctx.moveTo(SF.VP[0] - 360, SF.HY + 1); ctx.quadraticCurveTo(SF.VP[0] - 140, SF.HY - 9, SF.VP[0] + 46, SF.HY - 2); ctx.lineTo(SF.VP[0] + 50, SF.HY + 2); ctx.closePath(); ctx.fill();
  dv(ctx, A.rock, v, SF.VP[0] - 14, SF.HY - 34, 44, 36);
  // the sand (left of the shore line)
  ctx.save(); ctx.beginPath(); ctx.moveTo(-600, SF.HY); ctx.lineTo(SF.VP[0] + 40, SF.HY); ctx.lineTo(SF.shoreX(2000), 2000); ctx.lineTo(-600, 2000); ctx.closePath(); ctx.clip();
  dv(ctx, A.sandF, v, -200, SF.HY, W + 400, H - SF.HY + 200);
  ctx.restore();
  // the wash along the shore line
  ctx.strokeStyle = rgba(P.fx.foam, 0.85); ctx.lineCap = 'round';
  for (let i = 0; i < 40; i++) {
    const y0 = SF.HY + Math.pow(i / 40, 1.6) * 1200, y1 = SF.HY + Math.pow((i + 1) / 40, 1.6) * 1200, s = (y0 - SF.HY) / 300, wv = 6 * s * Math.sin(t * 1.4 - i * 0.3);
    ctx.lineWidth = 0.6 + 2.4 * s; ctx.beginPath(); ctx.moveTo(SF.shoreX(y0) + wv, y0); ctx.lineTo(SF.shoreX(y1) + wv, y1); ctx.stroke();
  }
  // the prints of the way they came: two lines running into the distance
  const depth = (Z) => SF.HY + 700 / Z, latX = (lat, Z) => SF.VP[0] + (lat * 640) / Z;
  for (const [lat, s0] of [[-0.62, 0.9], [0.3, 0.95]]) {
    for (let k = 0; k < 120; k++) {
      const Z = 1.2 + k * 0.42, sc = 3.4 / Z;
      print(ctx, latX(lat + (k % 2 ? 0.04 : -0.04), Z), depth(Z), sc * s0, 1.6 * (1 - pr(Z, 30, 50)), P);
    }
  }
  ctx.restore();
  // the two: Musa turns round, then they walk away along the prints
  const go = (t1) => Math.max(0, t - t1);
  const zM = 2.35 + go(tGo) * 1.5 * (1 + go(tGo) * 0.25), zY = 2.6 + go(tGo + 0.3) * 1.5 * (1 + go(tGo + 0.3) * 0.25);
  const turnU = pr(t, tTurn, tTurn + 0.5), turnY = pr(t, tTurn + 0.5, tTurn + 1.0);
  for (const [who, lat, Z, tu, t1] of [['Y', -0.62, zY, turnY, tGo + 0.3], ['M', 0.3, zM, turnU, tGo]].sort((a, b) => b[2] - a[2])) {
    const [X, Y] = pt(c, latX(lat, Z), depth(Z)), s = (2.2 / Z) * c.z;
    drop(ctx, who, X, Y, s, t, { ph: t > t1 ? (t - t1) / 0.5 : null, hop: cl((t - t1) / 0.3), sx: 1 - 0.5 * Math.sin(Math.PI * tu), lift: 14 * s * Math.sin(Math.PI * tu), basket: who === 'Y' ? { w: 50, side: -1 } : null });
  }
  reset(ctx);
}
// 18:64 «فارتدا على آثارهما قصصا»: they walk back (leftwards) stepping in their own prints
function sReturn(ctx, t) {
  const t0 = T.ret;
  const m = walker(t, { t0: t0 - 2, x0: 900, v: -170, step: 80 }), y = walker(t, { t0: t0 - 2.15, x0: 1100, v: -170, step: 80 });
  const u = pr(t, t0, T.out);
  const c = C(m.x - 80 + 40 * u, lerp(1090, 1010, io(pr(t, t0, t0 + 3))), lerp(1.34, 0.98, io(pr(t, t0, t0 + 3.2))), 540, 960);
  coastSet(ctx, t, c, todAt(t, [[t0, 'day'], [T.out, 'day']]), {
    farRock: (x, hy) => {
      // the far point with the rock appears on the left: where they are going back to
      const fx = -118 - (c.fx - 540) * 0.24;
      x.fillStyle = '#c0ae92'; x.beginPath(); x.moveTo(fx - 320, hy + 2); x.quadraticCurveTo(fx - 100, hy - 14, fx + 60, hy - 3); x.lineTo(fx + 80, hy + 2); x.closePath(); x.fill();
      dv(x, A.rock, tod('day'), fx - 16, hy - 44, 54, 45);
    },
    prints: (x, P) => {
      for (const [wk, gy, s] of [[y, SD.GY, 0.9], [m, SD.GM, 0.95]]) {
        const [a] = inv(c, -60, 0), [b] = inv(c, W + 60, 0);
        for (let k = Math.floor((a - wk.x0) / 80) - 1; k <= Math.ceil((b - wk.x0) / 80) + 1; k++) {
          const px = wk.x0 + k * 80 + 40, behind = px > wk.x;
          print(x, px, gy + (k % 2 ? 4 : -4) * s, s, behind ? 1.25 : 0.7, P);
        }
      }
    },
    figs: (x) => {
      drop(x, 'M', ...pt(c, m.x, SD.GM), 0.95 * c.z, t, { ph: m.ph, hop: 1, dir: -1 });
      drop(x, 'Y', ...pt(c, y.x, SD.GY), 0.9 * c.z, t, { ph: y.ph, hop: 1, dir: -1, basket: { w: 50, side: -1 } });
    },
  });
}
// the end: the rock at the junction in golden light; the two come back up the spit
function sEnd(ctx, t) {
  const t0 = T.out - 0.4;
  const c = camK(t, [[t0 - 0.5, C(566, 1004, 1.0)], [T.dur, C(566, 1010, 1.05)]]);
  const u = pr(t, t0 - 0.5, T.dur);
  junctionSet(ctx, t, c, tod('gold'), {
    path: 1,
    figs: (x) => {
      onSpit(x, c, 'Y', lerp(700, 690, u), lerp(1360, 1240, u), t, { ph: (t - t0) / 0.55, hop: 0.8, basket: { w: 48 } });
      onSpit(x, c, 'M', lerp(560, 575, u), lerp(1320, 1200, u), t, { ph: (t - t0) / 0.55 + 0.5, hop: 0.8 });
    },
  });
}

// ================================================================== timing + transitions
function times() {
  const tl = D.story.timeline, [n1, n2] = D.narration, [q1, q2, q3] = D.quran;
  const nf = (n, f) => n.start + f * (n.end - n.start), w = (q, i) => q.words[Math.min(i, q.words.length - 1)].s;
  Object.assign(T, { tl, n1, n2, q1, q2, q3, w, hook: K.card('hook').end, out: K.card('outro').start, dur: D.duration });
  // the narrator's clauses (pauses measured on the voice, as fractions of its length)
  T.c61 = [0, 0.083, 0.194, 0.29, 0.541, 0.651, 0.772, 0.866].map((f) => nf(n1, f));
  T.c63 = [0, 0.0875, 0.27, 0.42, 0.585, 0.7216, 0.796, 0.8996].map((f) => nf(n2, f));
  T.n1e = n1.end; T.r1e = tl[0].end;
  T.dunes = w(q1, 5); T.ridge = w(q1, 9);
  T.lapse = w(q2, 1) + 0.52; T.stop = w(q2, 5); T.empty = w(q2, 8);
  T.ret = w(q3, 5) - 0.2;
}
function shots() {
  const { tl, c61, c63 } = T;
  SH = [
    { t: 0, f: sCover },
    { t: T.hook + 0.15, f: sCoast, tr: 'dissolve', d: 0.8 },
    { t: T.dunes, f: sDunes, tr: 'whip', d: 0.45 },
    { t: T.ridge, f: sRidge, tr: 'dissolve', d: 0.7 },
    { t: tl[1].start, f: sHurry, tr: 'whip', d: 0.4 },
    { t: c61[1] - 0.1, f: sReveal, tr: 'dissolve', d: 0.5 },
    { t: c61[2] - 0.1, f: sRock, tr: 'dissolve', d: 0.5 },
    { t: lerp(c61[3], c61[4], 0.35), f: sBasket, tr: 'dissolve', d: 0.6 },
    { t: c61[5] - 0.12, f: sLeap, tr: 'cut' },
    { t: c61[7] - 0.7, f: sPath, tr: 'dissolve', d: 0.45 },
    { t: tl[2].start + 0.1, f: sPass, tr: 'dissolve', d: 0.6 },
    { t: T.lapse, f: sLapse, tr: 'dissolve', d: 0.6 },
    { t: T.stop, f: sStop, tr: 'dissolve', d: 0.6 },
    { t: T.empty, f: sEmpty, tr: 'dissolve', d: 0.6 },
    { t: tl[3].start, f: sTalk, tr: 'dissolve', d: 0.4 },
    { t: c63[1] + 0.25, f: mem(mRock), tr: 'ripple', d: 1.0 },
    { t: c63[2] - 0.05, f: mem(mBasket), tr: 'dissolve', d: 0.7 },
    { t: c63[3] - 0.05, f: mem(mRest), tr: 'dissolve', d: 0.6 },
    { t: c63[4] - 0.1, f: mem(mLeap), tr: 'dissolve', d: 0.5 },
    { t: c63[6] - 0.15, f: mem(mPath), tr: 'dissolve', d: 0.5 },
    { t: c63[7] - 0.1, f: sBack, tr: 'ripple', d: 1.0 },
    { t: tl[4].start, f: sTurn, tr: 'dissolve', d: 0.5 },
    { t: T.ret, f: sReturn, tr: 'whip', d: 0.45, dir: -1 },
    { t: T.out - 0.4, f: sEnd, tr: 'dissolve', d: 0.9 },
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
  } else if (type === 'ripple') {
    // a soft rippling dissolve into (or out of) the memory
    clearBuf(BX1); run(BX1, a, t); clearBuf(BX2); run(BX2, b, t);
    const n = 40, sh = H / n, amp = 34 * Math.sin(Math.PI * u), e = io(u);
    for (const [buf, al, ph] of [[BUF1, 1, 0], [BUF2, e, 1.3]]) {
      ctx.globalAlpha = al;
      for (let k = 0; k < n; k++) { const dx = Math.sin(k * 0.55 + t * 7 + ph) * amp; ctx.drawImage(buf, 0, k * sh, W, sh + 1, dx - amp - 2, k * sh, W + 2 * amp + 4, sh + 1); }
    }
    ctx.globalAlpha = 0.35 * Math.sin(Math.PI * u); ctx.fillStyle = '#f6e2bc'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1;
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
