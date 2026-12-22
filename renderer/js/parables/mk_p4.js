// mk_p4 «الغلام» (قصص الأنبياء · موسى والخضر · الجزء ٤ من ٦): Al-Kahf 18:74-76 as a short cartoon FILM (style "story", full
// screen), in the look of mk_p1.js (same sky, sea, sand, wash, gulls, grass, footprints and light figures). Only the picture is
// drawn here: the core draws the cover title, the narrator's subtitles (Al-Muyassar), the recited verses (ad-Dussary, API word
// text and times), the brand and the end card. Every time below comes from render_data (story.timeline, narration, quran word
// times, cards); the narrator's clauses are placed by fractions of the voice's length (pauses measured on the voice).
//
// SHOTS (built in shots(); t = render_data times of this cut)
//   cover   0-3.7     dawn: the ship moored in the shallows, its plank down on the sand; the two lights on the deck
//   18:74 (narrated)
//   deck    «فقبل الخضر عذره»            close on the deck: al-Khidr's light turns to Musa's light, a soft pulse; Musa's rises
//   ashore  «ثم خرجا من السفينة»          they go down the plank onto the beach (al-Khidr first); the first footprints
//   shore   «فبينما هما يمشيان على الساحل» tracking shot along the beach, the ship behind; the camera cranes up to the sea
//   calm    «إذ أبصرا ... فقتله الخضر»     a long calm shot of the sea, the sky and the distant hills: NOTHING of the event is
//                                         drawn (no boy, no children, no figure, no footprints); the clouds slowly gather
//   object  «فأنكر موسى عليه وقال»         hard cut: Musa's light flares and turns sharply toward al-Khidr; snap push-in
//   musa    «كيف قتلت نفسا طاهرة ...»      close on Musa's light (al-Khidr's light blurred in front), pulsing with the words
//   khidr   «ولم تقتل نفسا ...»            reverse: al-Khidr's light, calm; Musa's light blurred in front; the headland behind
//   wide    «لقد فعلت أمرا منكرا عظيما»    wide: Musa flares again, wind and blown sand; pull back and up to the headland
//   18:75-76 (recited)
//   slope   «قال ألم أقل لك»               a rocky slope above the sea: the two lights face each other; crane down; wind
//   reply   «إنك لن تستطيع معي صبرا»        al-Khidr's light (Musa's blurred in front), slow push
//   ask     «قال إن سألتك عن شيء بعدها»     close on Musa's light: it dims and lowers
//   dip     «فلا تصاحبني قد بلغت من لدني عذرا» wide: Musa's light dips low; al-Khidr turns toward the hills
//   walk    (end of 18:76)                they walk on up the slope; the light turns golden; footprints in the dust
//   end     outro                         dusk: the path winding into the hills, the two small lights walking away
//
// PICTURE RULES: Musa (peace be upon him) is never a human figure: only the blue labelled light figure (K.lightFigure
// 'prophet'); al-Khidr only the green light figure labelled with his name alone ('honored'); no limbs, faces or bodies. No other
// person anywhere: the ship's people are not shown; the boy and the other boys of the narration are NEVER drawn, and nothing of
// the act is shown or suggested (no figure, shadow, small footprint, toy, red, weapon or struggle): during those words the
// picture is the calm sea. Nothing for Allah: no light or rays from the sky; no sun disk at all (plain painted skies). No
// violence. The weather (clouds, wind) is mood only. No text here except the two name labels. Every frame is a pure function
// of t (K.rnd noise only).
const W = 1080, H = 1920, TAU = Math.PI * 2;
let K, D, BUF1, BX1, BUF2, BX2, SH = [];
const A = {}, T = {};
const MUSA = ['موسى', 'عليه السلام'], KHIDR = ['الخضر'];
// the narrator's voice (s, measured on the wav: pauses + speech recognition): clause starts and Musa's spoken words
const VOICE = 23.545;
const CLAUSE = [0.25, 1.8, 3.78, 6.42, 9.25, 10.83, 13.05, 16.77, 20.68];
const MWORDS = [13.05, 13.32, 13.84, 14.26, 14.8, 15.06, 15.5, 15.76, 16.77, 17.06, 17.54, 18.37, 18.76, 19.44, 19.92, 20.68, 21.0, 21.58, 22.06, 22.64];

// ------------------------------------------------------------------ small maths
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, u) => a + (b - a) * u;
const pr = (t, a, b) => (b <= a ? (t >= a ? 1 : 0) : cl((t - a) / (b - a)));
const io = (x) => -(Math.cos(Math.PI * cl(x)) - 1) / 2;
const ss = (t, a, b) => io(pr(t, a, b));
const oc = (x) => 1 - Math.pow(1 - cl(x), 3);
const hump = (t, a, b, c, d) => ss(t, a, b) * (1 - ss(t, c, d));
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
// a speaking light: a soft pulse at each word onset
function speakEnv(t, ons, dec = 0.3) {
  let v = 0;
  for (const s of ons) { if (t < s) break; v = Math.max(v, Math.exp(-(t - s) / dec)); }
  return v;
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

// ------------------------------------------------------------------ times of day (as mk_p1, plus a mild overcast for the mood)
const SKYP = {
  dawn: { stops: [[0, '#16204e'], [0.34, '#2f4482'], [0.6, '#7a6aa0'], [0.78, '#e89a80'], [0.9, '#ffbd84'], [1, '#ffe0a0']], cl: { y0: 0.7, y1: 0.95, col: '#5e5488', lit: '#ffbe8a', litBottom: 0.95, cover: 0.4 } },
  morning: { stops: [[0, '#5a92c8'], [0.48, '#90badd'], [0.8, '#dce6e2'], [1, '#f6e4c4']], cl: { y0: 0.28, y1: 0.86, col: '#b6cae2', lit: '#fff8ea', litBottom: 0.7, cover: 0.42 } },
  overcast: { stops: [[0, '#4f5f7a'], [0.45, '#7f8ca2'], [0.8, '#aab2bc'], [1, '#d0cec8']], cl: { y0: 0.1, y1: 0.9, col: '#5c6679', lit: '#c8cbd0', litBottom: 0.45, cover: 0.72 } },
  gold: { stops: [[0, '#4e72a6'], [0.42, '#9aaec6'], [0.74, '#e9c898'], [1, '#f9d49c']], cl: { y0: 0.25, y1: 0.86, col: '#a9a3b9', lit: '#ffe2b0', litBottom: 0.85, cover: 0.45 } },
  sunset: { stops: [[0, '#2b376b'], [0.34, '#6b598a'], [0.62, '#d9846a'], [0.86, '#f5ad68'], [1, '#ffd08a']], cl: { y0: 0.28, y1: 0.86, col: '#5d4a72', lit: '#ffb07a', litBottom: 0.95, cover: 0.5 } },
  night: { stops: [[0, '#060b20'], [0.5, '#0f1c44'], [0.85, '#1d305f'], [1, '#2a3d70']], cl: { y0: 0.3, y1: 0.8, col: '#18234c', lit: '#3d4a78', litBottom: 0.5, cover: 0.3 } },
};
const SEA_A = {
  dawn: { far: '#f6c08c', near: '#173a88', crest: '#ffe2c4', glint: '#fff4dc', haze: '#ffc896' },
  morning: { far: '#8cb2cc', near: '#28648f', crest: '#eef6fa', glint: '#fff6e0', haze: '#f2e6d0' },
  overcast: { far: '#8e9ca8', near: '#22465c', crest: '#e2e8ec', glint: '#eef2f4', haze: '#bcc3c8' },
  gold: { far: '#ccbb9e', near: '#28587c', crest: '#fbe9cc', glint: '#fff0c8', haze: '#f5d8a8' },
  sunset: { far: '#e2a07c', near: '#323864', crest: '#ffd4a2', glint: '#ffe2aa', haze: '#f2ac7c' },
  night: { far: '#2a3a6a', near: '#08112c', crest: '#6d83bc', glint: '#dfe6ff', haze: '#33457a' },
};
const FX = {
  dawn: { foam: '#fff0e6', print: '#6a4a52', lip: '#f6d2bc', shadow: '#2a1e34', dust: '#ffd8c0' },
  morning: { foam: '#fffaf0', print: '#7a5a3c', lip: '#fff0d8', shadow: '#2a2418', dust: '#fff0d0' },
  overcast: { foam: '#f4f6f6', print: '#5e5042', lip: '#e8e4dc', shadow: '#202428', dust: '#e6e2da' },
  gold: { foam: '#fff2d8', print: '#6a4628', lip: '#ffe2b0', shadow: '#2a1a10', dust: '#ffe0a0' },
  sunset: { foam: '#ffdcc0', print: '#4a2a30', lip: '#ffc8a0', shadow: '#1a0c1c', dust: '#ffc8a0' },
  night: { foam: '#a8b8e8', print: '#0c1028', lip: '#4a5a90', shadow: '#03050f', dust: '#a0b0e0' },
};
const TINT = { dawn: ['#e8a88e', 0.3, '#ffc48a', 0.1], morning: ['#f4e4ce', 0.14, '#fff4e0', 0.03], overcast: ['#8e9aac', 0.34, '#d0d8e2', 0.03],
  gold: ['#eaa46c', 0.42, '#ffb868', 0.07], sunset: ['#b46a80', 0.6, '#ff9a58', 0.05], night: ['#1e2756', 0.84, '#40508e', 0.03] };
// per-frame colours of the ship's sail, mast and ropes (Part 3's LT, plus the other times of day of this part): [light, mix, darken]
const LT = { dawn: ['#ffb894', 0.34, 0.16], morning: ['#fff0d8', 0.12, 0], day: ['#ffffff', 0, 0], gold: ['#ffc27a', 0.36, 0.04],
  overcast: ['#c8d0dc', 0.22, 0.08], sunset: ['#ffa070', 0.4, 0.1], night: ['#40508e', 0.6, 0.5] };
function tintC(col, v) {
  const f = (n) => { const [lc, m, dk] = LT[n]; return K.shade(K.mix(col, lc, m), -dk); };
  return v.u > 0.003 && v.a !== v.b ? K.mix(f(v.a), f(v.b), v.u) : f(v.a);
}
const tod = (name) => ({ a: name, b: name, u: 0 });
const tmix = (a, b, u) => ({ a, b, u: cl(u) });
function todAt(t, fr) {
  if (t <= fr[0][0]) return tod(fr[0][1]);
  for (let i = 0; i < fr.length - 1; i++) if (t <= fr[i + 1][0]) return { a: fr[i][1], b: fr[i + 1][1], u: io(pr(t, fr[i][0], fr[i + 1][0])) };
  return tod(fr[fr.length - 1][1]);
}
const wOf = (v, n) => (v.a === n ? 1 - v.u : 0) + (v.b === n ? v.u : 0);
function mixO(a, b, u) { if (u <= 0.001 || a === b) return a; const o = {}; for (const k in a) o[k] = K.mix(a[k], b[k], u); return o; }
const pal = (v) => ({ A: mixO(SEA_A[v.a], SEA_A[v.b], v.u), fx: mixO(FX[v.a], FX[v.b], v.u), v });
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
function dvFlip(ctx, img, v, x, y, w, h) { ctx.save(); ctx.translate(x + w, y); ctx.scale(-1, 1); dv(ctx, img, v, 0, 0, w, h); ctx.restore(); }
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
  ctx.fillStyle = g; ctx.fillRect(-60, y - h, W + 120, 2 * h);
}
// the first stars at dusk (no moon, no sun: plain sky)
function duskStars(ctx, t, a, hy) { if (a > 0.02) K.stars(ctx, t, { n: 130, y0: 20, y1: hy - 60, a, seed: 7 }); }

// ------------------------------------------------------------------ the sea, the wash, birds, grass, wind (per frame)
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
function gulls(ctx, t, { n = 3, y = 420, seed = 5, a = 0.6, col = '#3a3a48', sc = 1, ox = 0, sp0 = 40, flap = 7 } = {}) {
  if (a <= 0.01) return;
  ctx.save(); ctx.strokeStyle = rgba(col, a); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let i = 0; i < n; i++) {
    const sp = sp0 + K.rnd(i, seed) * 40, x = ((K.rnd(i, seed + 1) * (W + 300) + t * sp - ox) % (W + 300) + W + 300) % (W + 300) - 150;
    const yy = y + K.rnd(i, seed + 2) * 220 + Math.sin(t * 0.8 + i) * 12, s = (10 + K.rnd(i, seed + 3) * 8) * sc, fl = Math.sin(t * flap + i * 2) * 0.6;
    ctx.lineWidth = 2.2 * sc;
    ctx.beginPath(); ctx.moveTo(x - s, yy - s * 0.3 * fl - 2); ctx.quadraticCurveTo(x - s * 0.4, yy - s * 0.5 - s * 0.3 * fl, x, yy);
    ctx.quadraticCurveTo(x + s * 0.4, yy - s * 0.5 - s * 0.3 * fl, x + s, yy - s * 0.3 * fl - 2); ctx.stroke();
  }
  ctx.restore();
}
// grass clumps along stage line y (or on the ground profile `prof`), swaying; `wind` (0..1) bends them and quickens them
function tufts(ctx, t, c, v, { y = 1300, seed = 41, gap = 240, sc = 1, dark = 0, wind = 0, prof = null, dy = 140 } = {}) {
  const nW = wOf(v, 'night'), col = K.mix(K.mix('#7a8a4a', '#4a5a34', dark), '#141c2a', nW * 0.85), col2 = K.mix(K.mix('#b0a860', '#6a6a40', dark), '#1c2436', nW * 0.85);
  const gust = wind * (0.72 + 0.28 * Math.sin(t * 0.9) * Math.sin(t * 2.3 + 1));
  ctx.save(); setCam(ctx, c); ctx.lineCap = 'round';
  const a = inv(c, -150, 0)[0], b = inv(c, W + 150, 0)[0];
  for (let j = Math.floor(a / gap); j <= Math.ceil(b / gap); j++) {
    if (K.rnd(j, seed) < 0.3) continue;
    const bx = j * gap + K.rnd(j, seed + 1) * gap * 0.6, hh = (50 + K.rnd(j, seed + 2) * 110) * sc;
    const by = prof ? prof(bx) + 4 + K.rnd(j, seed + 3) * 26 : y + K.rnd(j, seed + 3) * dy;
    for (let k = 0; k < 11; k++) {
      const dx = (k - 5) * 5 * sc, l = hh * (0.55 + 0.45 * K.rnd(j * 11 + k, seed + 4));
      const lean = (k - 5) * 0.09 * (1 - 0.5 * gust) + (0.15 + 0.22 * gust) * Math.sin(t * (1.3 + 3.2 * gust) + j + k * 0.4) + 0.55 * gust;
      ctx.strokeStyle = k % 3 ? col : col2; ctx.lineWidth = (2.6 + K.rnd(k, seed) * 2) * sc;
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
// dark grass close to the lens in the two bottom corners
function cornerGrass(ctx, t, wind = 0, y = 1950) {
  ctx.save(); ctx.lineCap = 'round';
  for (const [bx, by, sd, dir] of [[-10, y, 71, 1], [1090, y + 10, 72, -1]]) {
    for (let k = 0; k < 12; k++) {
      const l = 220 + K.rnd(k, sd) * 220, lean = dir * (0.2 + 0.5 * K.rnd(k, sd + 1)) + (0.06 + 0.1 * wind) * Math.sin(t * (1.2 + 2 * wind) + k * 0.7 + sd) + 0.3 * wind, dx = (k - 6) * 9;
      blade(ctx, bx + dx, by, bx + dx + lean * l * 0.3, by - l * 0.6, bx + dx + lean * l, by - l, 7 + K.rnd(k, sd + 2) * 7, k % 3 ? '#4e4a30' : '#7a6e3e');
    }
  }
  ctx.restore();
}
// the wind: thin streaks racing over the ground (screen space) and soft drifts of blown sand / dust
function windStreaks(ctx, t, { a = 1, y0 = 900, y1 = 1300, col = '#fff6e6', n = 22, seed = 61, sp = 760, len = 150 } = {}) {
  if (a <= 0.01) return;
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = col;
  const span = W + 700;
  for (let i = 0; i < n; i++) {
    const v = sp * (0.6 + 0.8 * K.rnd(i, seed)), x = ((K.rnd(i, seed + 1) * span + t * v) % span) - 350;
    const y = y0 + K.rnd(i, seed + 2) * (y1 - y0) + Math.sin(t * 2 + i) * 6, l = len * (0.5 + K.rnd(i, seed + 3));
    const fl = 0.5 + 0.5 * Math.sin(t * (1.5 + K.rnd(i, seed + 4)) + i * 2.1);
    ctx.globalAlpha = a * 0.24 * fl; ctx.lineWidth = 1.5 + 2 * K.rnd(i, seed + 5);
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + l * 0.5, y - 4, x + l, y + 2); ctx.stroke();
  }
  ctx.restore();
}
function sandDrift(ctx, t, { a = 1, y0 = 1000, y1 = 1250, col = '#e8d2a8', n = 9, seed = 71, sp = 380, r = 90 } = {}) {
  if (a <= 0.01) return;
  const span = W + 800;
  for (let i = 0; i < n; i++) {
    const v = sp * (0.6 + 0.7 * K.rnd(i, seed)), x = ((K.rnd(i, seed + 1) * span + t * v) % span) - 400;
    const y = y0 + K.rnd(i, seed + 2) * (y1 - y0) + Math.sin(t * 1.3 + i) * 10;
    K.puff(ctx, x, y, r * (0.6 + 0.8 * K.rnd(i, seed + 3)), col, a * 0.2 * (0.6 + 0.4 * Math.sin(t * 1.7 + i)), i, t * 0.3 + i);
  }
}

// ------------------------------------------------------------------ the light figures (never a human figure)
const KIND = { M: ['prophet', 1, '#8fd0f5', MUSA], K: ['honored', 3, '#9ae6aa', KHIDR] };
// a light figure on the ground at screen (x, gy), scale s. o: {ph (walk phase), hop, dir, lean, sx (turning squash), lift,
// alpha, bow (0..1: lowers and dims), flare (0..1: flares up), ring (0..1: a soft ring spreading out), speak (word pulses),
// blur (px: out of focus in front of the lens), shadow, pool}
function drop(ctx, who, x, gy, s, t, o = {}) {
  const [kind, seed, col, label] = KIND[who];
  const bow = o.bow || 0, al = o.alpha ?? 1, fl = o.flare || 0, sp = o.speak || 0;
  const hop = o.ph != null ? Math.abs(Math.sin(Math.PI * o.ph)) * 12 * s * (o.hop ?? 1) : 0;
  const cy = gy - 86 * s + 36 * s * bow;
  if (o.shadow !== false) {
    ctx.save(); ctx.globalAlpha = al; ctx.fillStyle = 'rgba(20,16,30,0.26)';
    ctx.beginPath(); ctx.ellipse(x, gy + 2 * s, 50 * s * (1 - hop / (70 * s)) * (1 + 0.1 * bow), 9 * s, 0, 0, TAU); ctx.fill(); ctx.restore();
  }
  if (o.pool !== false) K.glow(ctx, x, gy, 130 * s * (1 + 0.4 * fl), col, (0.3 + 0.3 * fl) * al * (1 - 0.45 * bow), 'lighter', 0.2);
  if (fl > 0.01) {
    K.glow(ctx, x, cy + 10 * s, 250 * s * (1 + 0.2 * fl), col, 0.5 * fl * al, 'lighter');
    K.glow(ctx, x, cy + 10 * s, 120 * s, '#ffffff', 0.32 * fl * al, 'lighter');
  }
  if (o.ring > 0 && o.ring < 1) {
    const r = (100 + 180 * oc(o.ring)) * s;
    ctx.save(); ctx.globalAlpha = al * 0.5 * (1 - o.ring); ctx.strokeStyle = col; ctx.lineWidth = 7 * s * (1 - o.ring) + 1;
    ctx.beginPath(); ctx.ellipse(x, cy + 10 * s, r, r * 1.04, 0, 0, TAU); ctx.stroke(); ctx.restore();
  }
  if (sp > 0.01) K.glow(ctx, x, cy + 14 * s, 125 * s, '#ffffff', 0.3 * sp * al, 'lighter');
  const lean = (o.lean || 0) + (o.ph != null ? (o.dir || 1) * 0.045 * (o.hop ?? 1) : 0);
  ctx.save();
  if (o.blur) ctx.filter = `blur(${o.blur}px)`;
  ctx.translate(x, gy); ctx.rotate(lean); ctx.scale((1 + 0.08 * bow) * (o.sx ?? 1), 1 - 0.12 * bow); ctx.translate(-x, -gy);
  K.lightFigure(ctx, x, cy, s, kind, label, t, { seed, alpha: al * (1 - 0.2 * bow), lift: hop + 5 * s * sp + 12 * s * fl + (o.lift || 0) });
  ctx.restore();
}
// footprints: a small soft hollow in the sand (stage coords) — only the two travellers' prints are ever drawn
function print(ctx, x, y, s, a, P) {
  if (a <= 0.01) return;
  ctx.fillStyle = rgba(P.fx.print, Math.min(0.75, 0.5 * a)); ctx.beginPath(); ctx.ellipse(x, y, 11 * s, 3.8 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = rgba(P.fx.print, Math.min(0.5, 0.3 * a)); ctx.beginPath(); ctx.ellipse(x - 1.5 * s, y + 0.8 * s, 7 * s, 2.2 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = rgba(P.fx.lip, Math.min(0.8, 0.55 * a)); ctx.beginPath(); ctx.ellipse(x, y - 3 * s, 10 * s, 1.8 * s, 0, Math.PI, TAU); ctx.fill();
}
function printsOf(ctx, wk, y, s, P, { kFrom = -30, a = 1, lat = 4, gy = null } = {}) {
  const n = Math.floor(Math.abs(wk.d) / wk.step - 0.5);
  for (let k = kFrom; k <= n; k++) { const px = wk.x0 + wk.dir * (k + 0.5) * wk.step; print(ctx, px, (gy ? gy(px) : y) + (k % 2 ? lat : -lat) * s, s, a, P); }
}

// ------------------------------------------------------------------ the ship: Part 3's ship (mk_p3.js, copied as is: brown hull,
// teal band, square sail, mast and rigging, the small hole at the waterline where the plank was taken out). Here it is moored,
// its sail slack, the hole dry (no water drawn in it), no one on board but the two lights (the ship's people are not shown).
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

// the moored ship on the beach stage: its waterline middle at stage (SHX, SHWL), scale SHS; the plank from its bow to the sand
const SHS = 1.0, SHX = 0, SHWL = 990, ROCK = 0.6;
// a ship-local point -> stage (the same roll and heave as ship())
function shipAt(t, lx, ly) {
  const roll = ROCK * 0.013 * Math.sin(t * 0.83 + 1.3), hv = ROCK * 5 * SHS * Math.sin(t * 1.12), cr = Math.cos(roll), sr = Math.sin(roll);
  return [SHX + (lx * cr - ly * sr) * SHS, SHWL + hv + (lx * sr + ly * cr) * SHS];
}
const onDeckAt = (t, lx) => shipAt(t, lx, sheerY(lx) + 12);          // where a light stands on deck (as Part 3's onDeck)
const DECKS = 0.62;                                                     // a light on deck: 0.62 x the ship's scale (as Part 3)
const PLANK = { lx: 430, bot: [640, 1122], w0: 30, w1: 74 };
const plankTop = (t) => shipAt(t, PLANK.lx, sheerY(PLANK.lx) + 6);
function plank(ctx, t) {
  const [tx, ty] = plankTop(t), [bx, by] = PLANK.bot, w0 = PLANK.w0 / 2, w1 = PLANK.w1 / 2;
  ctx.fillStyle = 'rgba(30,22,14,0.25)'; ctx.beginPath(); ctx.ellipse(bx + 6, by + 6, w1 * 1.2, 8, 0, 0, TAU); ctx.fill();
  const g = ctx.createLinearGradient(tx, ty, bx, by); g.addColorStop(0, '#7a5a38'); g.addColorStop(1, '#a88458');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(tx - w0, ty); ctx.lineTo(tx + w0, ty); ctx.lineTo(bx + w1, by); ctx.lineTo(bx - w1, by); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#4e3622'; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.strokeStyle = 'rgba(70,48,28,0.8)'; ctx.lineCap = 'round';
  for (let k = 1; k < 8; k++) { const u = k / 8, cx = lerp(tx, bx, u), cy = lerp(ty, by, u), hw = lerp(w0, w1, u); ctx.lineWidth = 2 + 3 * u; ctx.beginPath(); ctx.moveTo(cx - hw * 0.9, cy); ctx.lineTo(cx + hw * 0.9, cy); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(255,232,190,0.3)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(tx - w0 + 3, ty + 2); ctx.lineTo(bx - w1 + 5, by - 2); ctx.stroke();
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
// a y(x) lookup on a polyline sampled every 4 px
function profile(pts, x0, x1) {
  const P = catmull(pts, 6), n = Math.ceil((x1 - x0) / 4) + 1, g = new Float32Array(n);
  let j = 0;
  for (let i = 0; i < n; i++) {
    const x = x0 + i * 4;
    while (j < P.length - 2 && P[j + 1][0] < x) j++;
    const a = P[j], b = P[j + 1], u = b[0] === a[0] ? 0 : cl((x - a[0]) / (b[0] - a[0]));
    g[i] = lerp(a[1], b[1], u);
  }
  return (x) => { const f = (x - x0) / 4, i = Math.max(0, Math.min(n - 2, Math.floor(f))); return lerp(g[i], g[i + 1], cl(f - i)); };
}
function paintHills(w, h, seed, c0, c1, { top = 0.3, amp = 0.55, cells = 5, rampL = 0 } = {}) {
  const [c, x] = K.mk(w, h);
  const ry = (xx) => { const r = h * (top + amp * (1 - K.fbm1((xx / w) * cells, seed, 4, cells))); return rampL ? h - (h - r) * io(cl(xx / (w * rampL))) : r; };
  x.beginPath(); x.moveTo(0, h); for (let xx = 0; xx <= w; xx += 4) x.lineTo(xx, ry(xx)); x.lineTo(w, h); x.closePath();
  const g = x.createLinearGradient(0, h * top, 0, h); g.addColorStop(0, c0); g.addColorStop(1, c1);
  x.fillStyle = g; x.fill();
  x.save(); x.clip();
  for (let i = 0; i < 260 * (w / 1620); i++) {
    const cx = K.rnd(i, seed + 1) * w, cy = h * top + K.rnd(i, seed + 2) * h * (1 - top);
    for (const ox of [-w, 0, w]) K.dab(x, cx + ox, cy, 40 + K.rnd(i, seed + 3) * 120, 4 + K.rnd(i, seed + 4) * 8, 0, K.shade(K.mix(c0, c1, cy / h), (K.rnd(i, seed + 5) - 0.5) * 0.12), 0.3, i, 3);
  }
  x.restore();
  return c;
}
// the beach seen from the side (as mk_p1): wet band, dry sand, ripples, shells, pebbles, sea wrack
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
        x.strokeStyle = 'rgba(150,110,90,0.5)'; x.lineWidth = 1;
        for (let k = 0; k < 5; k++) { const a = Math.PI * (1.2 + k * 0.15); x.beginPath(); x.moveTo(cx + ox, cy + r); x.lineTo(cx + ox + Math.cos(a) * r * 2.1, cy + r + Math.sin(a) * r * 2.1); x.stroke(); }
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
// a rounded boulder sitting at (bx, by) (base), radius r: lit from the upper left
function boulder(x, bx, by, r, i, { col = '#8a7c68', dark = '#4e4438' } = {}) {
  x.fillStyle = 'rgba(30,24,18,0.3)'; x.beginPath(); x.ellipse(bx + r * 0.25, by + r * 0.08, r * 1.25, r * 0.3, 0, 0, TAU); x.fill();
  const pts = [];
  for (let k = 0; k < 18; k++) { const a = Math.PI + (k / 17) * Math.PI, n = 0.85 + 0.3 * K.rnd(i * 19 + k, 341); pts.push([bx + Math.cos(a) * r * 1.15 * n, by + Math.sin(a) * r * 0.95 * n]); }
  const g = x.createLinearGradient(bx - r, by - r, bx + r, by + r * 0.3); g.addColorStop(0, K.mix(col, '#efe4cc', 0.35)); g.addColorStop(0.5, col); g.addColorStop(1, dark);
  x.fillStyle = g; x.beginPath(); pts.forEach((p, k) => (k ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); x.lineTo(bx + r * 1.1, by + r * 0.12); x.lineTo(bx - r * 1.1, by + r * 0.12); x.closePath(); x.fill();
  x.save(); x.clip();
  for (let k = 0; k < 14; k++) K.dab(x, bx + (K.rnd(i * 7 + k, 342) - 0.5) * r * 1.8, by - K.rnd(i * 7 + k, 343) * r, r * (0.4 + 0.6 * K.rnd(k, 344)), r * 0.12, -0.4, K.mix(dark, '#e8dcc4', K.rnd(i * 7 + k, 345)), 0.25, i * 7 + k, 3);
  x.restore();
  x.strokeStyle = 'rgba(40,32,24,0.45)'; x.lineWidth = Math.max(1, r * 0.05);
  x.beginPath(); x.moveTo(bx + r * 0.1, by - r * 0.8); x.lineTo(bx + r * 0.3, by - r * 0.4); x.lineTo(bx + r * 0.15, by - r * 0.05); x.stroke();
}
// the rocky headland at the end of the beach (seen from the beach, far): a cliff face to the sea, grassy top
const CLIFF = { x0: 1150, w: 1000, h: 470 };
function paintCliff() {
  const { w, h } = CLIFF, [c, x] = K.mk(w, h);
  const top = (xx) => { const u = xx / w; const b = u < 0.13 ? lerp(450, 140, io(u / 0.13)) : u < 0.6 ? 104 + 26 * Math.sin(u * 9) : lerp(118, 250, (u - 0.6) / 0.4); return b + 18 * (K.fbm1(u * 9, 77, 3) - 0.5) * 2; };
  const path = () => { x.beginPath(); x.moveTo(0, h); for (let xx = 0; xx <= w; xx += 4) x.lineTo(xx, top(xx)); x.lineTo(w, h); x.closePath(); };
  const g = x.createLinearGradient(0, 90, 0, h); g.addColorStop(0, '#b0a28a'); g.addColorStop(0.5, '#8a7c68'); g.addColorStop(1, '#5e5246');
  path(); x.fillStyle = g; x.fill();
  x.save(); path(); x.clip();
  for (let i = 0; i < 900; i++) {
    const px = K.rnd(i, 351) * w, py = 80 + K.rnd(i, 352) * h, l = 0.5 + 0.5 * (1 - py / h) - 0.25 * (px < 140 ? 1 : 0);
    K.dab(x, px, py, 20 + K.rnd(i, 353) * 70, 3 + K.rnd(i, 354) * 8, -0.35 + (K.rnd(i, 355) - 0.5) * 0.5, K.mix('#4e4438', '#dccfb4', l + (K.rnd(i, 356) - 0.5) * 0.3), 0.25, i, 3);
  }
  x.lineCap = 'round';
  for (let k = 0; k < 8; k++) {
    const y0 = 140 + k * 40 + K.rnd(k, 361) * 14;
    x.strokeStyle = `rgba(56,44,34,${0.16 + K.rnd(k, 362) * 0.14})`; x.lineWidth = 2 + K.rnd(k, 363) * 2.5;
    x.beginPath(); x.moveTo(0, y0 + 40); for (let xx = 0; xx <= w; xx += 20) x.lineTo(xx, y0 + 40 - xx * 0.05 + 5 * Math.sin(xx / 53 + k)); x.stroke();
  }
  for (let k = 0; k < 7; k++) {
    let px = 20 + K.rnd(k, 371) * 130, py = 160 + K.rnd(k, 372) * 120;
    x.strokeStyle = 'rgba(36,28,22,0.5)'; x.lineWidth = 2.2; x.beginPath(); x.moveTo(px, py);
    for (let j = 0; j < 6; j++) { px += (K.rnd(k * 9 + j, 373) - 0.5) * 20; py += 16 + K.rnd(k * 9 + j, 374) * 24; x.lineTo(px, py); }
    x.stroke();
  }
  const gw = x.createLinearGradient(0, h - 70, 0, h); gw.addColorStop(0, 'rgba(30,34,26,0)'); gw.addColorStop(1, 'rgba(30,34,26,0.7)');
  x.fillStyle = gw; x.fillRect(0, h - 70, w, 70);
  x.restore();
  // grass and shrubs on the top
  for (let i = 0; i < 160; i++) {
    const px = 60 + K.rnd(i, 381) * (w - 60), py = top(px) + 4 + K.rnd(i, 382) * 12;
    K.dab(x, px, py, 18 + K.rnd(i, 383) * 40, 4 + K.rnd(i, 384) * 6, (K.rnd(i, 385) - 0.5) * 0.3, K.mix('#5e6a3a', '#9a9a5a', K.rnd(i, 386)), 0.55, i, 3);
  }
  x.strokeStyle = 'rgba(255,244,222,0.45)'; x.lineWidth = 3; x.beginPath(); for (let xx = 0; xx <= w * 0.55; xx += 4) (xx ? x.lineTo(xx, top(xx) + 2) : x.moveTo(xx, top(xx) + 2)); x.stroke();
  return c;
}
// ---------- the rocky slope above the sea (recitation): stage x -400..2400, ground profile SL.g(x)
const SL = { HY: 690, X0: -400, Y0: 740, W: 2800, H: 1180 };
SL.pts = [[-400, 1940], [-160, 1580], [40, 1272], [150, 1162], [300, 1138], [480, 1132], [700, 1128], [880, 1110], [1060, 1050], [1260, 968], [1480, 900], [1720, 850], [2000, 812], [2400, 782]];
function paintSlope() {
  const { X0, Y0, W: w, H: h } = SL, [c, x] = K.mk(w, h), g = SL.g;
  x.translate(-X0, -Y0);
  const path = () => { x.beginPath(); x.moveTo(X0, Y0 + h); for (let xx = X0; xx <= X0 + w; xx += 4) x.lineTo(xx, g(xx)); x.lineTo(X0 + w, Y0 + h); x.closePath(); };
  const gr = x.createLinearGradient(0, 780, 0, 1900); gr.addColorStop(0, '#a89a7c'); gr.addColorStop(0.3, '#8e8068'); gr.addColorStop(0.7, '#6c604e'); gr.addColorStop(1, '#4e463a');
  path(); x.fillStyle = gr; x.fill();
  x.save(); path(); x.clip();
  for (let i = 0; i < 4200; i++) {
    const px = X0 + K.rnd(i, 301) * w, py = Y0 + Math.pow(K.rnd(i, 302), 0.9) * h, d = (py - g(px)) / 500;
    K.dab(x, px, py, 30 + K.rnd(i, 303) * 120, 4 + K.rnd(i, 304) * 10, -0.2 + (K.rnd(i, 305) - 0.5) * 0.5, K.mix('#4a4036', '#cbbd9e', cl(0.75 - d * 0.6 + (K.rnd(i, 306) - 0.5) * 0.4)), 0.22, i, 3);
  }
  x.lineCap = 'round';
  for (let k = 0; k < 16; k++) {
    const off = 50 + k * 52 + K.rnd(k, 311) * 20;
    x.strokeStyle = `rgba(48,40,32,${0.14 + 0.12 * K.rnd(k, 312)})`; x.lineWidth = 2 + 3 * K.rnd(k, 313);
    x.beginPath(); for (let xx = X0; xx <= X0 + w; xx += 16) { const yy = g(xx) + off + 10 * Math.sin(xx / 90 + k); xx === X0 ? x.moveTo(xx, yy) : x.lineTo(xx, yy); } x.stroke();
    x.strokeStyle = 'rgba(255,240,215,0.12)'; x.lineWidth = 1.5;
    x.beginPath(); for (let xx = X0; xx <= X0 + w; xx += 16) { const yy = g(xx) + off - 4 + 10 * Math.sin(xx / 90 + k); xx === X0 ? x.moveTo(xx, yy) : x.lineTo(xx, yy); } x.stroke();
  }
  for (let k = 0; k < 22; k++) {
    let px = X0 + 200 + K.rnd(k, 321) * (w - 300), py = g(px) + 30 + K.rnd(k, 322) * 120;
    x.strokeStyle = 'rgba(36,28,22,0.45)'; x.lineWidth = 2.2; x.beginPath(); x.moveTo(px, py);
    for (let j = 0; j < 6; j++) { px += (K.rnd(k * 9 + j, 323) - 0.5) * 30; py += 18 + K.rnd(k * 9 + j, 324) * 26; x.lineTo(px, py); }
    x.stroke();
  }
  // the cliff edge on the left falls away to the sea: dark face
  const ge = x.createLinearGradient(-100, 0, 260, 0); ge.addColorStop(0, 'rgba(26,22,20,0.7)'); ge.addColorStop(1, 'rgba(26,22,20,0)');
  x.fillStyle = ge; x.fillRect(X0, 1150, 660, 800);
  // dry soil and grass along the surface; the trodden path up the rise
  x.strokeStyle = 'rgba(178,162,112,0.55)'; x.lineWidth = 26; x.beginPath(); for (let xx = X0; xx <= X0 + w; xx += 8) (xx === X0 ? x.moveTo(xx, g(xx) + 12) : x.lineTo(xx, g(xx) + 12)); x.stroke();
  x.strokeStyle = 'rgba(206,188,148,0.6)'; x.lineWidth = 12; x.beginPath(); for (let xx = 760; xx <= X0 + w; xx += 8) (xx === 760 ? x.moveTo(xx, g(xx) + 7) : x.lineTo(xx, g(xx) + 7)); x.stroke();
  for (let i = 0; i < 500; i++) { const px = X0 + K.rnd(i, 331) * w, py = g(px) + 6 + K.rnd(i, 332) * 30; K.dab(x, px, py, 12 + K.rnd(i, 333) * 30, 3 + K.rnd(i, 334) * 4, (K.rnd(i, 335) - 0.5) * 0.4, K.mix('#6a6e3e', '#b4aa6c', K.rnd(i, 336)), 0.45, i, 3); }
  x.restore();
  // boulders on the surface (the ledge where they stand is kept clear)
  for (let i = 0; i < 30; i++) {
    const bx = X0 + 260 + K.rnd(i, 337) * (w - 320);
    if (bx > 250 && bx < 860 && K.rnd(i, 338) < 0.85) continue;
    const r = 14 + K.rnd(i, 339) * 44;
    boulder(x, bx, g(bx) + r * 0.3, r, i);
  }
  x.strokeStyle = 'rgba(255,244,220,0.38)'; x.lineWidth = 3; x.beginPath(); for (let xx = X0; xx <= X0 + w; xx += 6) (xx === X0 ? x.moveTo(xx, g(xx) + 1) : x.lineTo(xx, g(xx) + 1)); x.stroke();
  return c;
}
function paintBoulderFg() {
  const [c, x] = K.mk(520, 340);
  boulder(x, 260, 320, 210, 7, { col: '#6e6252', dark: '#2e2820' });
  boulder(x, 120, 330, 90, 9, { col: '#7a6c58', dark: '#342c22' });
  return c;
}
// ---------- the trail into the hills at dusk (end): stage x -160..1240
const TRL = { x0: -160, y0: 700, w: 1400, h: 1260 };
TRL.ridgePts = [[-160, 905], [100, 925], [360, 968], [560, 1000], [700, 1006], [880, 972], [1100, 906], [1240, 880]];
TRL.pathPts = [[590, 1960], [640, 1680], [780, 1440], [720, 1250], [630, 1120], [660, 1004]];
function paintTrail() {
  const { x0, y0, w, h } = TRL, [c, x] = K.mk(w, h), rg = profile(TRL.ridgePts, x0, x0 + w);
  x.translate(-x0, -y0);
  const path = () => { x.beginPath(); x.moveTo(x0, y0 + h); for (let xx = x0; xx <= x0 + w; xx += 4) x.lineTo(xx, rg(xx)); x.lineTo(x0 + w, y0 + h); x.closePath(); };
  const g = x.createLinearGradient(0, 880, 0, 1960); g.addColorStop(0, '#a49870'); g.addColorStop(0.35, '#8a7e5c'); g.addColorStop(1, '#5a5038');
  path(); x.fillStyle = g; x.fill();
  x.save(); path(); x.clip();
  for (let i = 0; i < 2600; i++) {
    const py = 880 + Math.pow(K.rnd(i, 501), 1.1) * 1080, px = x0 + K.rnd(i, 502) * w, s = 0.3 + (py - 880) / 1080;
    K.dab(x, px, py, (30 + K.rnd(i, 503) * 110) * s, (3 + K.rnd(i, 504) * 9) * s, (K.rnd(i, 505) - 0.5) * 0.2, K.shade(K.mix('#a89c74', '#5e5440', (py - 880) / 1080), (K.rnd(i, 506) - 0.5) * 0.16), 0.3, i, 3);
  }
  // the path: a trodden strip winding up to the saddle
  const C2 = catmull(TRL.pathPts, 8), N = C2.length, Lp = [], Rp = [];
  for (let i = 0; i < N; i++) {
    const p = C2[i], q = C2[Math.min(N - 1, i + 1)], r = C2[Math.max(0, i - 1)], dx = q[0] - r[0], dy = q[1] - r[1], dl = Math.hypot(dx, dy) || 1;
    const ww = lerp(6, 170, Math.pow(cl((p[1] - 1004) / (1960 - 1004)), 1.3));
    Lp.push([p[0] - (dy / dl) * ww * 0.5 * -1, p[1] + (dx / dl) * ww * 0.5 * -1]); Rp.push([p[0] + (dy / dl) * ww * 0.5 * -1, p[1] - (dx / dl) * ww * 0.5 * -1]);
  }
  x.fillStyle = '#cdb88e'; x.beginPath(); Lp.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); for (let i = N - 1; i >= 0; i--) x.lineTo(Rp[i][0], Rp[i][1]); x.closePath(); x.fill();
  x.strokeStyle = 'rgba(96,78,52,0.5)'; x.lineWidth = 3;
  for (const E of [Lp, Rp]) { x.beginPath(); E.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); x.stroke(); }
  for (let i = 0; i < 160; i++) {
    const k = Math.floor(K.rnd(i, 511) * N), p = C2[k], s = 0.2 + (p[1] - 1004) / 956;
    x.fillStyle = K.mix('#8a7a60', '#e0d0b0', K.rnd(i, 512)); x.beginPath(); x.ellipse(p[0] + (K.rnd(i, 513) - 0.5) * 120 * s, p[1] + (K.rnd(i, 514) - 0.5) * 20 * s, 3 + 4 * s, 2 + 2 * s, 0, 0, TAU); x.fill();
  }
  // grass and shrubs on the hillside
  for (let j = 0; j < 90; j++) {
    const px = x0 + K.rnd(j, 521) * w, py = rg(px) + 20 + Math.pow(K.rnd(j, 522), 1.4) * 900, s = 0.25 + (py - 900) / 900, hh = (30 + K.rnd(j, 523) * 60) * s;
    let nearPath = false; for (const p of C2) if (Math.abs(p[1] - py) < 30 && Math.abs(p[0] - px) < 100 * s + 20) nearPath = true;
    if (nearPath) continue;
    for (let k = 0; k < 7; k++) { x.strokeStyle = k % 3 ? '#5e6236' : '#8c8a4e'; x.lineWidth = 2.5 * s + 0.5; const lean = (k - 3) * 0.14; x.beginPath(); x.moveTo(px + (k - 3) * 4 * s, py); x.quadraticCurveTo(px + (k - 3) * 4 * s + lean * hh * 0.3, py - hh * 0.6, px + (k - 3) * 4 * s + lean * hh, py - hh); x.stroke(); }
  }
  x.restore();
  for (let i = 0; i < 9; i++) { const bx = x0 + 60 + K.rnd(i, 531) * (w - 120), r = 10 + K.rnd(i, 532) * 30; if (Math.abs(bx - 650) < 160) continue; boulder(x, bx, rg(bx) + 30 + K.rnd(i, 533) * 300 + r * 0.3, r * (1 + K.rnd(i, 534)), i + 50); }
  x.strokeStyle = 'rgba(255,236,206,0.35)'; x.lineWidth = 3; x.beginPath(); for (let xx = x0; xx <= x0 + w; xx += 6) (xx === x0 ? x.moveTo(xx, rg(xx) + 1) : x.lineTo(xx, rg(xx) + 1)); x.stroke();
  TRL.path = C2;
  return c;
}
function paint() {
  A.sky = {};
  let sd = 3;
  for (const n of ['dawn', 'morning', 'day', 'gold', 'sunset', 'night']) {
    sd += 7;
    if (!SKYP[n]) continue;
    const P = SKYP[n];
    A.sky[n] = K.paintSky({ w: 1620, h: 1400, stops: P.stops, seed: sd, paint: 1, dabs: 1, jitter: 0.06, vary: 0.08,
      clouds: { y0: P.cl.y0, y1: P.cl.y1, cover: P.cl.cover, col: P.cl.col, lit: P.cl.lit, litBottom: P.cl.litBottom, sx: 520, sy: 90, alpha: 0.9 } });
  }
  { const P = SKYP.overcast;
    A.sky.overcast = K.paintSky({ w: 1620, h: 1400, stops: P.stops, seed: 61, paint: 1, dabs: 1, jitter: 0.06, vary: 0.08,
      clouds: { y0: P.cl.y0, y1: P.cl.y1, cover: P.cl.cover, col: P.cl.col, lit: P.cl.lit, litBottom: P.cl.litBottom, sx: 460, sy: 110, alpha: 0.95, dens: 1.2 } }); }
  A.hills = paintHills(1620, 120, 11, '#9aa2bc', '#b8b6c6', { top: 0.35, amp: 0.5 });
  A.mtn = paintHills(1620, 330, 23, '#9893b8', '#c4b2b2', { top: 0.2, amp: 0.6, cells: 4 });
  A.sand = paintSand();
  A.hull = paintHull();
  A.sailTex = paintSailTex();
  A.cliff = paintCliff();
  SL.g = profile(SL.pts, SL.X0, SL.X0 + SL.W);
  A.slope = paintSlope();
  A.range = paintHills(2600, 460, 91, '#8e8c72', '#6e6c58', { top: 0.18, amp: 0.5, cells: 5, rampL: 0.22 });
  A.range2 = paintHills(2600, 420, 97, '#a2a4b4', '#9c9aa6', { top: 0.12, amp: 0.45, cells: 4, rampL: 0.3 });
  A.dunes = paintHills(1620, 300, 131, '#d8bc8c', '#b48e5c', { top: 0.35, amp: 0.45, cells: 5 });
  A.fgRock = paintBoulderFg();
  A.hills2 = paintHills(1620, 260, 141, '#8a8466', '#6e6a52', { top: 0.2, amp: 0.55, cells: 6 });
  A.trail = paintTrail();
}

// ================================================================== the sets (each draws the whole frame)
// ---------- the coast from the side (as mk_p1's coast): sky, the sea behind, the ship moored, the beach, grass in front
const SD = { HY: 790, WL: 1018, GK: 1112, GM: 1130 };
function shoreSet(ctx, t, c, v, o = {}) {
  const P = pal(v), cS = par(c, 0.12), hy = pt(cS, 0, SD.HY)[1], wl = pt(c, 0, SD.WL)[1], ox = (c.fx - 540) * c.z, wind = o.wind || 0;
  reset(ctx);
  skyV(ctx, v, { y: hy + 110 - 1400, drift: ox * 0.03 + t * (5 + 22 * wind) });
  if (o.sky) o.sky(ctx, hy, P);
  { const ch = par(c, 0.05); ctx.save(); setCam(ctx, ch); tile(ctx, A.hills, v, -400, SD.HY - A.hills.height + 6, ch); ctx.restore(); }
  hazeBand(ctx, hy, 34, P.A.haze, 0.5);
  gulls(ctx, t, { n: 4, y: hy - 420, seed: 9, ox: ox * 0.25, a: 0.5 * (1 - wOf(v, 'night')) * (1 - 0.5 * wind), col: '#3e4258', sp0: 40 - 25 * wind });
  sea(ctx, t, P.A, { hy, y1: wl + 40, ox, zs: c.z, seed: 5, rows: 20, drift: 18 + 14 * wind, crestA: 1 + 0.4 * wind });
  { const cc = par(c, 0.4); ctx.save(); setCam(ctx, cc); dv(ctx, A.cliff, v, CLIFF.x0, SD.HY + 46 - CLIFF.h); cliffFoam(ctx, t, P, SD.HY + 44); ctx.restore(); }
  if (o.ship) {
    const [X, Y] = pt(c, SHX, SHWL);
    ship(ctx, t, X, Y, SHS * c.z, { v, sail: 0.05, speed: 0, rock: ROCK, hole: 1, figs: o.deckFigs ? (x2) => o.deckFigs(x2, P) : null });
    reset(ctx);
  }
  ctx.save(); setCam(ctx, c); tile(ctx, A.sand, v, 0, SD.WL - 12, c); ctx.restore();
  wash(ctx, t, { y0: wl, P: P.A, foam: P.fx.foam, amp: (20 + 8 * wind) * c.z, ox, z: c.z, per: 4.4 - 0.8 * wind });
  if (o.ship) { ctx.save(); setCam(ctx, c); plank(ctx, t); ctx.restore(); }
  if (o.prints) { ctx.save(); setCam(ctx, c); o.prints(ctx, P); ctx.restore(); }
  if (wind > 0.01) sandDrift(ctx, t, { a: wind, y0: wl + 40, y1: wl + 260 * c.z, col: K.mix('#e8d2a8', P.fx.dust, 0.3), r: 90 * c.z });
  if (o.figs) o.figs(ctx, P);
  if (wind > 0.01) windStreaks(ctx, t, { a: wind, y0: wl + 30, y1: wl + 300 * c.z, col: P.fx.foam });
  tufts(ctx, t, par(c, 1.35), v, { y: 1330, seed: 41, wind });
  if (o.after) o.after(ctx, P);
  reset(ctx);
}
function cliffFoam(ctx, t, P, y) {
  ctx.save(); ctx.lineCap = 'round';
  for (let k = 0; k < 3; k++) {
    const ph = t * 1.3 + k * 2.1, a = 0.35 + 0.3 * Math.sin(ph);
    ctx.strokeStyle = rgba(P.fx.foam, a); ctx.lineWidth = 3 - k * 0.7;
    ctx.beginPath(); for (let xx = CLIFF.x0 - 30; xx <= CLIFF.x0 + 190; xx += 10) { const yy = y - 4 + k * 5 + 2.5 * Math.sin(xx / 17 + ph); xx === CLIFF.x0 - 30 ? ctx.moveTo(xx, yy) : ctx.lineTo(xx, yy); } ctx.stroke();
  }
  ctx.restore();
}
// ---------- the calm sea: a wide cove, distant hills on the horizon (no one in it)
function calmSet(ctx, t, c, v) {
  const P = pal(v), cS = par(c, 0.1), hy = pt(cS, 0, 820)[1], wl = pt(c, 0, 1150)[1], ox = (c.fx - 540) * c.z;
  reset(ctx);
  skyV(ctx, v, { y: hy + 110 - 1400, drift: ox * 0.03 + t * 7 });
  { const cm = par(c, 0.04); ctx.save(); setCam(ctx, cm); ctx.globalAlpha = 0.8; tile(ctx, A.mtn, v, -500, 820 - A.mtn.height + 14, cm); ctx.restore(); }
  hazeBand(ctx, hy - 40, 60, P.A.haze, 0.35);
  { const ch = par(c, 0.07); ctx.save(); setCam(ctx, ch); tile(ctx, A.hills, v, -200, 820 - A.hills.height + 6, ch); ctx.restore(); }
  hazeBand(ctx, hy, 30, P.A.haze, 0.5);
  gulls(ctx, t, { n: 3, y: hy - 520, seed: 21, ox: ox * 0.2, a: 0.45, col: '#3e4258', sp0: 22, flap: 3 });
  sea(ctx, t, P.A, { hy, y1: wl + 50, ox, zs: c.z * 1.05, seed: 11, rows: 26, drift: 12 });
  // low dark rocks in the water on the right, the swell washing gently round them
  { const cr = par(c, 0.8); ctx.save(); setCam(ctx, cr);
    for (const [bx, by, r, i] of [[930, 1092, 70, 3], [1040, 1100, 46, 4], [860, 1104, 30, 5]]) {
      dv(ctx, A.fgRock, v, bx - r * 1.3, by - r * 0.9, r * 2.6, r * 1.7);
      const ph = t * 1.2 + i, a = 0.45 + 0.35 * Math.sin(ph);
      ctx.strokeStyle = rgba(P.fx.foam, a); ctx.lineWidth = 3; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.ellipse(bx, by - r * 0.05, r * 1.35 + 6 * Math.sin(ph), r * 0.16, 0, 0, TAU); ctx.stroke();
    }
    ctx.restore(); }
  ctx.save(); setCam(ctx, c); tile(ctx, A.sand, v, 0, 1150 - 12, c); ctx.restore();
  wash(ctx, t, { y0: wl, P: P.A, foam: P.fx.foam, amp: 28 * c.z, ox, z: c.z, per: 5.2 });
  tufts(ctx, t, par(c, 1.4), v, { y: 1420, seed: 57 });
  reset(ctx);
}
// ---------- close on the beach (the sea behind): as mk_p1's closeSet, one sea
const SC = { HY: 724, WL: 980, GY: 1070 };
function beachClose(ctx, t, c, v, o = {}) {
  const P = pal(v), cS = par(c, 0.2), hy = pt(cS, 0, SC.HY)[1], wl = pt(c, 0, SC.WL)[1], ox = (c.fx - 540) * c.z, wind = o.wind || 0;
  reset(ctx);
  skyV(ctx, v, { y: hy + 110 - 1400, drift: t * (5 + 24 * wind) + ox * 0.03 });
  { const ch = par(c, 0.1); ctx.save(); setCam(ctx, ch); tile(ctx, A.hills, v, -300, SC.HY - A.hills.height + 6, ch); ctx.restore(); }
  hazeBand(ctx, hy, 30, P.A.haze, 0.5);
  gulls(ctx, t, { n: 2, y: hy - 380, seed: 17, ox: ox * 0.2, a: 0.35, col: '#3e4258', sp0: 30 });
  sea(ctx, t, P.A, { hy, y1: wl + 60, ox, zs: c.z * 1.1, seed: 5, rows: 18, drift: 18 + 16 * wind, crestA: 1 + 0.4 * wind });
  ctx.save(); setCam(ctx, c); tile(ctx, A.sand, v, 0, SC.WL - 12, c); ctx.restore();
  wash(ctx, t, { y0: wl, P: P.A, foam: P.fx.foam, amp: (40 + 10 * wind) * c.z, ox, z: c.z * 1.2, per: 4.4 - 0.8 * wind });
  if (wind > 0.01) sandDrift(ctx, t, { a: wind, y0: wl + 40, y1: wl + 200, col: K.mix('#e8d2a8', P.fx.dust, 0.3), r: 110 });
  if (o.figs) o.figs(ctx, P);
  if (wind > 0.01) windStreaks(ctx, t, { a: wind, y0: wl - 40, y1: wl + 260, col: P.fx.foam, seed: 63 });
  tufts(ctx, t, par(c, 1.5), v, { y: 1350, seed: 53, sc: 1.2, wind });
  if (o.after) o.after(ctx, P);
  reset(ctx);
}
// ---------- close on the beach, looking inland (the reverse angle): the headland, the dunes, the sand
function landClose(ctx, t, c, v, o = {}) {
  const P = pal(v), cS = par(c, 0.2), hy = pt(cS, 0, 800)[1], wind = o.wind || 0;
  reset(ctx);
  skyV(ctx, v, { y: hy + 110 - 1400, drift: -t * (5 + 24 * wind) });
  { const cm = par(c, 0.06); ctx.save(); setCam(ctx, cm); ctx.globalAlpha = 0.85; tile(ctx, A.mtn, v, -100, 800 - A.mtn.height + 10, cm); ctx.restore(); }
  hazeBand(ctx, hy, 40, P.A.haze, 0.4);
  { const cc = par(c, 0.35); ctx.save(); setCam(ctx, cc); dvFlip(ctx, A.cliff, v, 160, 880 - 1.05 * CLIFF.h, 1.05 * CLIFF.w, 1.05 * CLIFF.h); ctx.restore(); }
  { const cd = par(c, 0.7); ctx.save(); setCam(ctx, cd); tile(ctx, A.dunes, v, -300, 990 - A.dunes.height + 40, cd); ctx.restore();
    tufts(ctx, t, cd, v, { y: 900, dy: 60, seed: 59, gap: 170, sc: 0.8, wind }); }
  ctx.save(); setCam(ctx, c); tile(ctx, A.sand, v, -400, 1000, c); ctx.restore();
  if (wind > 0.01) sandDrift(ctx, t, { a: wind, y0: 980, y1: 1180, col: K.mix('#e8d2a8', P.fx.dust, 0.3), r: 110, seed: 77 });
  if (o.figs) o.figs(ctx, P);
  if (wind > 0.01) windStreaks(ctx, t, { a: wind, y0: 900, y1: 1240, col: P.fx.foam, seed: 67 });
  tufts(ctx, t, par(c, 1.5), v, { y: 1350, seed: 55, sc: 1.2, wind });
  if (o.after) o.after(ctx, P);
  reset(ctx);
}
// ---------- the rocky slope above the sea
function slopeSet(ctx, t, c, v, o = {}) {
  const P = pal(v), cS = par(c, 0.1), hy = pt(cS, 0, SL.HY)[1], ox = (c.fx - 540) * c.z, wind = o.wind ?? 0.6;
  reset(ctx);
  skyV(ctx, v, { y: hy + 120 - 1400, drift: ox * 0.03 + t * (6 + 20 * wind) });
  if (o.stars) duskStars(ctx, t, o.stars, hy);
  { const c2 = par(c, 0.12); ctx.save(); setCam(ctx, c2); dv(ctx, A.range2, v, 980, SL.HY + 40 - A.range2.height); ctx.restore(); }
  hazeBand(ctx, hy, 30, P.A.haze, 0.45);
  sea(ctx, t, P.A, { hy, y1: H + 60, gy1: hy + 700, ox, zs: c.z * 0.72, seed: 7, rows: 28, drift: 18 + 16 * wind, crestA: 1 + 0.3 * wind });
  hazeBand(ctx, hy + 6, 26, P.A.haze, 0.4);
  { const c3 = par(c, 0.3); ctx.save(); setCam(ctx, c3); dv(ctx, A.range, v, 820, SL.HY + 96 - A.range.height); ctx.restore(); }
  gulls(ctx, t, { n: 3, y: hy - 380, seed: 29, ox: ox * 0.3, a: 0.4 * (1 - wOf(v, 'night')), col: '#3e4258', sp0: 30 - 15 * wind });
  ctx.save(); setCam(ctx, c); dv(ctx, A.slope, v, SL.X0, SL.Y0); if (o.prints) o.prints(ctx, P); ctx.restore();
  tufts(ctx, t, c, v, { prof: SL.g, seed: 83, gap: 130, sc: 0.75, wind });
  if (o.figs) o.figs(ctx, P);
  if (wind > 0.01) {
    const gy = pt(c, 0, 1130)[1];
    windStreaks(ctx, t, { a: wind * 0.8, y0: gy - 420, y1: gy + 40, col: '#ffffff', seed: 69, n: 18 });
    K.motes(ctx, t, { n: 14, y0: gy - 380, y1: gy, col: P.fx.dust, a: 0.35 * wind, r: [1.2, 2.6], rise: 6, seed: 31, sway: 260 });
  }
  { const cf = par(c, 1.45); ctx.save(); setCam(ctx, cf); ctx.filter = 'blur(3px)'; dv(ctx, A.fgRock, v, -380, 1160, 640, 420); dvFlip(ctx, A.fgRock, v, 520, 1210, 560, 360); ctx.restore(); }
  if (o.after) o.after(ctx, P);
  reset(ctx);
}
const gS = (x) => SL.g(x);
// ---------- the trail into the hills at dusk
function trailSet(ctx, t, c, v, o = {}) {
  const P = pal(v), cS = par(c, 0.1), hy = pt(cS, 0, 900)[1];
  reset(ctx);
  skyV(ctx, v, { y: hy + 140 - 1400, drift: t * 5 });
  duskStars(ctx, t, o.stars || 0, hy);
  { const cm = par(c, 0.05); ctx.save(); setCam(ctx, cm); tile(ctx, A.mtn, v, -300, 900 - A.mtn.height + 20, cm); ctx.restore(); }
  hazeBand(ctx, hy, 40, P.A.haze, 0.4);
  { const ch = par(c, 0.3); ctx.save(); setCam(ctx, ch); tile(ctx, A.hills2, v, -300, 990 - A.hills2.height, ch); ctx.restore(); }
  hazeBand(ctx, pt(c, 0, 960)[1], 40, P.A.haze, 0.25);
  ctx.save(); setCam(ctx, c); dv(ctx, A.trail, v, TRL.x0, TRL.y0); if (o.prints) o.prints(ctx, P); ctx.restore();
  if (o.figs) o.figs(ctx, P);
  tufts(ctx, t, par(c, 1.4), v, { y: 1420, seed: 87, dark: 0.5 });
  reset(ctx);
}
// a point on the trail at u (0 bottom .. 1 the saddle), by arc length
function trailAt(u) {
  const P = TRL.path;
  if (!TRL.len) { TRL.len = [0]; for (let i = 1; i < P.length; i++) TRL.len.push(TRL.len[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); }
  const L = TRL.len, s = cl(u) * L[L.length - 1];
  let i = 1; while (i < L.length - 1 && L[i] < s) i++;
  const f = (s - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]);
  return [lerp(P[i - 1][0], P[i][0], f), lerp(P[i - 1][1], P[i][1], f)];
}

// ================================================================== the moods (weather and Musa's light)
// the clouds gather slightly from the end of the calm shot: morning -> mild overcast (mood only)
const darkU = (t) => 0.5 * ss(t, T.c[4] - 0.4, T.c[5] + 0.4) + 0.25 * ss(t, T.c[6], T.c[8]) + 0.25 * ss(t, T.c[8] - 0.2, T.c[8] + 2.5);
const beachV = (t) => tmix('morning', 'overcast', darkU(t));
// the wind rises with Musa's objection, stays on the slope, drops as they walk on
const windU = (t) => cl(0.45 * ss(t, T.c[5], T.c[5] + 1.2) + 0.2 * ss(t, T.c[6], T.c[7]) + 0.3 * hump(t, T.c[8] - 0.2, T.c[8] + 0.8, T.c[8] + 2.6, T.tl[1].start + 1.5)) * (1 - 0.7 * ss(t, T.goK, T.out));
function flareM(t) {
  const spike = (a) => (t < a ? 0 : Math.exp(-(t - a) / 0.9)) * ss(t, a - 0.05, a + 0.2);
  const base = 0.3 * ss(t, T.c[5] + 0.1, T.c[5] + 0.6) * (1 - ss(t, T.tl[0].end - 0.3, T.tl[0].end + 1.2));
  return Math.min(1, base + spike(T.fl1) + 0.85 * spike(T.fl2));
}
function ringM(t) { for (const a of [T.fl1, T.fl2]) { const u = pr(t, a, a + 1.1); if (u > 0 && u < 1) return u; } return 0; }
const musaSpeak = (t) => speakEnv(t, T.mw, 0.26) * 0.8;
// on the slope: al-Khidr's words (18:75), Musa's words (18:76); Musa lowers his light, then rises and follows
function slopePose(t) {
  const q76 = T.q76, w = T.w;
  const bow = 0.3 * ss(t, w(q76, 2), w(q76, 6)) + 0.45 * ss(t, w(q76, 6), w(q76, 8));
  const rise = ss(t, T.goM - 0.7, T.goM + 0.1);
  const k = walker(t, { t0: T.goK, x0: SLP.kx, v: 150, step: 70, r: 0.4 });
  const m = walker(t, { t0: T.goM, x0: SLP.mx, v: 185, step: 75, r: 0.4 });
  return { k, m, bowM: bow * (1 - rise), turnK: pr(t, w(q76, 10), w(q76, 10) + 0.45), kSpeak: speakEnv(t, T.kw, 0.3) * 0.75, mSpeak: speakEnv(t, T.mw2, 0.3) * 0.7 * (1 - 0.4 * bow) };
}
const SLP = { mx: 430, kx: 700 };
function slopeFigs(x, c, t, st, { only = null, kEx = {}, mEx = {} } = {}) {
  const sq = (u) => 1 - 0.5 * Math.sin(Math.PI * u);
  const K_ = () => { const gx = st.k.x; drop(x, 'K', ...pt(c, gx, gS(gx) + 2), 0.95 * c.z, t, { ph: st.k.hop > 0 ? st.k.ph : null, hop: st.k.hop, dir: 1, lean: st.k.hop > 0 ? 0 : -0.03 * (1 - st.turnK), sx: sq(st.turnK), speak: st.kSpeak, ...kEx }); };
  const M_ = () => { const gx = st.m.x; drop(x, 'M', ...pt(c, gx, gS(gx) + 6), 0.95 * c.z, t, { ph: st.m.hop > 0 ? st.m.ph : null, hop: st.m.hop, dir: 1, lean: st.m.hop > 0 ? 0 : 0.04 + 0.08 * st.bowM, bow: st.bowM, speak: st.mSpeak, ...mEx }); };
  if (only !== 'M') K_();
  if (only !== 'K') M_();
}

// ================================================================== the shots
// cover: dawn; the ship moored in the shallows, the plank down to the sand; the two lights on the deck
function deckFig(x, c, t, who, lx, o = {}) {
  drop(x, who, ...pt(c, ...onDeckAt(t, lx)), DECKS * SHS * c.z, t, { shadow: false, pool: false, ...o });
}
function sCover(ctx, t) {
  const c = camK(t, [[0, C(88, 628, 0.8, 540, 1110)], [4.6, C(96, 626, 0.84, 540, 1110)]]);
  shoreSet(ctx, t, c, tod('dawn'), {
    ship: true,
    sky: (x, hy) => { K.glow(x, 820, hy + 4, 460, '#ffcf98', 0.34, 'lighter', 0.3); K.glow(x, 820, hy + 2, 170, '#fff0d0', 0.22, 'lighter', 0.25); },
    deckFigs: (x) => { deckFig(x, c, t, 'M', DK.m); deckFig(x, c, t, 'K', DK.k); },
    after: (x) => cornerGrass(x, t),
  });
}
// «فقبل الخضر عذره»: on the deck; al-Khidr's light turns to Musa's, a soft pulse; Musa's light rises a little
function sDeck(ctx, t) {
  const c0 = T.c[0];
  const c = camK(t, [[T.hook - 0.4, C(296, 846, 1.62, 540, 1010)], [T.c[1] + 0.2, C(302, 850, 1.75, 540, 1010)]]);
  const turn = pr(t, c0 + 0.05, c0 + 0.5);
  shoreSet(ctx, t, c, tod('morning'), {
    ship: true,
    deckFigs: (x) => {
      deckFig(x, c, t, 'M', DK.m, { lift: 9 * hump(t, c0 + 0.8, c0 + 1.2, c0 + 1.6, c0 + 2.2), lean: 0.02 });
      deckFig(x, c, t, 'K', DK.k, { sx: 1 - 0.5 * Math.sin(Math.PI * turn), lean: -0.035 * ss(t, c0 + 0.3, c0 + 0.6), speak: 0.8 * hump(t, c0 + 0.45, c0 + 0.7, c0 + 1.0, c0 + 1.7) });
    },
  });
}
// «ثم خرجا من السفينة»: down the plank to the sand (al-Khidr first), the first footprints
const DK = { m: 250, k: 360 };      // where the two stand on the deck (ship-local x)
function figState(t, who) {
  const c1 = T.c[1];
  const p = who === 'K' ? { x0: DK.k, tDeck: c1 - 0.15, tTop: c1 + 0.25, tBot: c1 + 1.15, lane: SD.GK } : { x0: DK.m, tDeck: c1 + 0.4, tTop: c1 + 1.05, tBot: c1 + 2.0, lane: SD.GM };
  if (t < p.tTop) {
    const u = ss(t, p.tDeck, p.tTop), lx = lerp(p.x0, PLANK.lx - 6, u), [X, Y] = onDeckAt(t, lx);
    return { layer: 'deck', x: X, y: Y, s: DECKS * SHS, ph: u > 0 && u < 1 ? (lx - p.x0) / 30 : null, hop: 0.8, lift: 10 * hump(t, p.tTop - 0.25, p.tTop - 0.05, p.tTop, p.tTop + 0.15) };
  }
  if (t < p.tBot) {
    const u = pr(t, p.tTop, p.tBot), [tx, ty] = plankTop(t);
    return { layer: 'front', x: lerp(tx, PLANK.bot[0], u), y: lerp(ty, PLANK.bot[1], u), s: lerp(DECKS * SHS, 0.95, u), ph: u * 4, hop: 0.7, lift: 10 * (1 - ss(t, p.tTop, p.tTop + 0.2)) };
  }
  const wk = walker(t, { t0: p.tBot, x0: PLANK.bot[0], v: who === 'K' ? 175 : 150, step: who === 'K' ? 84 : 75, r: 0.3 });
  return { layer: 'front', x: wk.x, y: lerp(PLANK.bot[1], p.lane, ss(t, p.tBot, p.tBot + 0.4)), s: 0.95, ph: wk.ph, hop: wk.hop, wk, lane: p.lane };
}
function drawState(x, c, t, who, st) { drop(x, who, ...pt(c, st.x, st.y), st.s * c.z, t, { ph: st.ph, hop: st.hop, dir: 1, lift: st.lift || 0, shadow: st.layer !== 'deck', pool: st.layer !== 'deck' }); }
function shoreFigs(c, t) {
  const S = { K: figState(t, 'K'), M: figState(t, 'M') };
  return {
    deckFigs: (x) => { for (const w of ['M', 'K']) if (S[w].layer === 'deck') drawState(x, c, t, w, S[w]); },
    prints: (x, P) => { for (const w of ['K', 'M']) if (S[w].wk) printsOf(x, S[w].wk, S[w].lane, 0.95, P, { kFrom: 0 }); },
    figs: (x) => { for (const w of ['K', 'M'].sort((a, b) => S[a].y - S[b].y)) if (S[w].layer === 'front') drawState(x, c, t, w, S[w]); },
    S,
  };
}
function sAshore(ctx, t) {
  const c = camK(t, [[T.c[1] - 0.4, C(548, 990, 1.14)], [T.c[2], C(700, 1004, 1.1)]]);
  shoreSet(ctx, t, c, tod('morning'), { ship: true, ...shoreFigs(c, t) });
}
// «فبينما هما يمشيان على الساحل»: tracking along the beach; at the end the camera cranes up to the open sea
function sShore(ctx, t) {
  const F = shoreFigs(C(0, 0, 1), t), mid = (F.S.K.x + F.S.M.x) / 2, up = ss(t, T.c[3] - 1.7, T.c[3] + 0.1);
  const c = C(mid + 90 + 60 * up, lerp(1002, 600, up), lerp(1.08, 0.96, up));
  shoreSet(ctx, t, c, tod('morning'), { ship: true, ...shoreFigs(c, t) });
}
// «إذ أبصرا غلاما يلعب مع الغلمان، فقتله الخضر»: the calm sea, the sky and the distant hills; no one is drawn
function sCalm(ctx, t) {
  const c = camK(t, [[T.c[3] - 0.7, C(400, 950, 1.0)], [T.c[5] + 0.3, C(610, 920, 1.07)]]);
  calmSet(ctx, t, c, beachV(t));
}
// «فأنكر موسى عليه وقال»: Musa's light flares and turns sharply toward al-Khidr; al-Khidr stops and turns back
const OB = { kx: 1560, mx: 1370 };
function objPose(t) {
  const c5 = T.c[5];
  const k = walker(t, { t0: c5 - 4, t1: c5 + 0.55, x0: arriveX0(OB.kx, 110, c5 - 4, c5 + 0.55), v: 110, step: 70 });
  const m = walker(t, { t0: c5 - 4, t1: T.fl1, x0: arriveX0(OB.mx - 60, 110, c5 - 4, T.fl1), v: 110, step: 70 });
  return { k, m, mx: m.x + 60 * oc(pr(t, T.fl1, T.fl1 + 0.4)), turnM: pr(t, T.fl1 - 0.02, T.fl1 + 0.3), turnK: pr(t, c5 + 0.55, c5 + 0.95) };
}
function objFigs(x, c, t, st) {
  const sq = (u) => 1 - 0.55 * Math.sin(Math.PI * u);
  drop(x, 'K', ...pt(c, st.k.x, SD.GK), 0.95 * c.z, t, { ph: st.k.hop > 0 ? st.k.ph : null, hop: st.k.hop, dir: 1, sx: sq(st.turnK), lean: -0.03 * st.turnK });
  drop(x, 'M', ...pt(c, st.mx, SD.GM), 0.95 * c.z, t, { ph: st.m.hop > 0 ? st.m.ph : null, hop: st.m.hop, dir: 1, sx: sq(st.turnM), lean: 0.09 * ss(t, T.fl1, T.fl1 + 0.3) - 0.03 * ss(t, T.fl1 + 0.8, T.fl1 + 1.6), flare: flareM(t), ring: ringM(t), speak: musaSpeak(t) });
}
function sObject(ctx, t) {
  const f = T.fl1, st = objPose(t);
  let c = camK(t, [[T.c[5] - 0.1, C(1470, 1020, 1.12)], [f, C(1466, 1020, 1.13)], [f + 0.4, C(1410, 1010, 1.42)], [T.c[6] + 0.2, C(1405, 1008, 1.47)]]);
  c = shake(c, t, 3 * hump(t, f, f + 0.08, f + 0.2, f + 0.5));
  shoreSet(ctx, t, c, beachV(t), { wind: windU(t), prints: (x, P) => { printsOf(x, st.k, SD.GK, 0.95, P); printsOf(x, st.m, SD.GM, 0.95, P); }, figs: (x) => objFigs(x, c, t, st) });
}
// «كيف قتلت نفسا طاهرة لم تبلغ حد التكليف»: close on Musa's light, al-Khidr's light blurred in front of the lens
function sMusaClose(ctx, t) {
  const c = camK(t, [[T.c[6] - 0.3, C(540, 1000, 1.3, 470, 960)], [T.c[7], C(536, 1002, 1.42, 470, 960)]]);
  beachClose(ctx, t, c, beachV(t), {
    wind: windU(t),
    figs: (x) => drop(x, 'M', ...pt(c, 520, SC.GY), 1.25 * c.z, t, { lean: 0.06, flare: flareM(t), ring: ringM(t), speak: musaSpeak(t) }),
    after: (x) => drop(x, 'K', 1005, 1035, 2.6, t, { blur: 9, alpha: 0.85, shadow: false, pool: false, lean: -0.03 }),
  });
}
// «ولم تقتل نفسا، حتى تستحق القتل بها؟»: the reverse: al-Khidr's light, calm; Musa's light blurred in front; inland behind
function sKhidrRev(ctx, t) {
  const c = camK(t, [[T.c[7] - 0.3, C(560, 1000, 1.3, 610, 960)], [T.c[8], C(562, 1002, 1.4, 610, 960)]]);
  landClose(ctx, t, c, beachV(t), {
    wind: windU(t),
    figs: (x) => drop(x, 'K', ...pt(c, 580, SC.GY), 1.25 * c.z, t, { lean: -0.03 }),
    after: (x) => drop(x, 'M', 70, 1040, 2.6, t, { blur: 9, alpha: 0.85, shadow: false, pool: false, lean: 0.06, flare: flareM(t) * 0.8, speak: musaSpeak(t) }),
  });
}
// «لقد فعلت أمرا منكرا عظيما»: wide; Musa's light flares again; wind; the camera pulls back and up to the headland
function sWideObject(ctx, t) {
  const st = objPose(t), f = T.fl2;
  let c = camK(t, [[T.c[8] - 0.3, C(1462, 1026, 1.3)], [f + 0.3, C(1462, 1024, 1.3)], [T.tl[1].start + 0.6, C(1560, 870, 0.94)]]);
  c = shake(c, t, 2.5 * hump(t, f, f + 0.08, f + 0.2, f + 0.5));
  shoreSet(ctx, t, c, beachV(t), { wind: windU(t), prints: (x, P) => { printsOf(x, st.k, SD.GK, 0.95, P); printsOf(x, st.m, SD.GM, 0.95, P); }, figs: (x) => objFigs(x, c, t, st) });
}
// 18:75 «قال ألم أقل لك»: the rocky slope above the sea, the two lights face each other; crane down; wind
function sSlopeWide(ctx, t) {
  const q = T.q75, w = T.w;
  const c = camK(t, [[T.tl[1].start - 0.5, C(610, 720, 0.9)], [w(q, 3) + 0.4, C(565, 985, 1.12)], [w(q, 5), C(568, 988, 1.14)]]);
  const st = slopePose(t);
  slopeSet(ctx, t, c, tod('overcast'), { wind: windU(t), figs: (x) => slopeFigs(x, c, t, st) });
}
// «إنك لن تستطيع معي صبرا»: al-Khidr's light; Musa's light blurred in front; slow push
function sSlopeKhidr(ctx, t) {
  const c = camK(t, [[T.w(T.q75, 4) - 0.5, C(700, 1060, 1.55, 650, 975)], [T.q76.start, C(702, 1062, 1.68, 650, 975)]]);
  const st = slopePose(t);
  slopeSet(ctx, t, c, tod('overcast'), { wind: windU(t), figs: (x) => slopeFigs(x, c, t, st, { only: 'K' }),
    after: (x) => drop(x, 'M', 95, 1050, 2.5, t, { blur: 9, alpha: 0.85, shadow: false, pool: false, lean: 0.05 }) });
}
// 18:76 «قال إن سألتك عن شيء بعدها»: close on Musa's light: it dims and lowers
function sSlopeMusa(ctx, t) {
  const c = camK(t, [[T.q76.start - 0.4, C(430, 1060, 1.6, 470, 975)], [T.w(T.q76, 6), C(432, 1068, 1.76, 470, 975)]]);
  const st = slopePose(t);
  slopeSet(ctx, t, c, tod('overcast'), { wind: windU(t), figs: (x) => slopeFigs(x, c, t, st, { only: 'M' }),
    after: (x) => drop(x, 'K', 1010, 1040, 2.5, t, { blur: 9, alpha: 0.85, shadow: false, pool: false, lean: -0.03 }) });
}
// «فلا تصاحبني قد بلغت من لدني عذرا»: wide; Musa's light dips low; al-Khidr turns toward the hills
function sSlopeDip(ctx, t) {
  const w = T.w, q = T.q76;
  const c = camK(t, [[w(q, 6) - 0.4, C(585, 1002, 1.2)], [w(q, 11) + 0.5, C(640, 950, 1.08)]]);
  const st = slopePose(t);
  slopeSet(ctx, t, c, tod('overcast'), { wind: windU(t), figs: (x) => slopeFigs(x, c, t, st) });
}
// they walk on up the slope toward the hills; the light turns golden; footprints in the dust
function sWalkOn(ctx, t) {
  const st = slopePose(t), mid = (st.k.x + st.m.x) / 2;
  const c = C(mid + 120, gS(mid + 120) - 150, 1.0);
  slopeSet(ctx, t, c, todAt(t, [[T.goK - 0.3, 'overcast'], [T.out, 'gold']]), {
    wind: windU(t),
    prints: (x, P) => { printsOf(x, st.k, 0, 0.8, P, { kFrom: 0, gy: (px) => gS(px) + 4 }); printsOf(x, st.m, 0, 0.8, P, { kFrom: 0, gy: (px) => gS(px) + 8 }); },
    figs: (x) => slopeFigs(x, c, t, st),
  });
}
// the end: dusk; the path winding into the hills; the two small lights walking away up it
function sEnd(ctx, t) {
  const t0 = T.out - 0.5, u = pr(t, t0, T.dur);
  const c = C(600, lerp(1010, 990, u), lerp(1.0, 1.05, u), 540, 960);
  const v = tmix('sunset', 'night', lerp(0.18, 0.5, u));
  const uK = 0.29 + 0.026 * (t - t0), uM = uK - 0.06;
  trailSet(ctx, t, c, v, {
    stars: 0.6 * lerp(0.18, 0.5, u),
    prints: (x, P) => { for (let k = 0; k < 40; k++) { const uu = uM - 0.01 - k * 0.012; if (uu < 0) break; const [px, py] = trailAt(uu), s = lerp(0.9, 0.16, Math.pow(uu, 0.8)); print(x, px + (k % 2 ? 6 : -6) * s, py, s, 1, P); } },
    figs: (x) => {
      for (const [who, uu] of [['K', uK], ['M', uM]]) {
        const [px, py] = trailAt(uu), s = lerp(0.95, 0.16, Math.pow(uu, 0.8));
        drop(x, who, ...pt(c, px, py), s * c.z, t, { ph: (t - t0) / 0.5 + (who === 'M' ? 0.5 : 0), hop: 0.7 });
      }
    },
  });
}

// ================================================================== timing + transitions
function times() {
  const tl = D.story.timeline, n = D.narration[0], [q75, q76] = D.quran;
  const nf = (s) => n.start + (s / VOICE) * (n.end - n.start), w = (q, i) => q.words[Math.min(i, q.words.length - 1)].s;
  Object.assign(T, { tl, n, q75, q76, w, hook: K.card('hook').end, out: K.card('outro').start, dur: D.duration });
  T.c = CLAUSE.map(nf);
  T.mw = MWORDS.map(nf);                                   // Musa's words in the narration
  T.kw = q75.words.slice(1).map((x) => x.s);              // al-Khidr's words (18:75, after «قال»)
  T.mw2 = q76.words.slice(1).map((x) => x.s);             // Musa's words (18:76, after «قال»)
  T.fl1 = T.c[5] + 0.15; T.fl2 = T.c[8] + 0.05;           // Musa's light flares
  T.goK = w(q76, 11) + 0.25; T.goM = T.goK + 0.5;          // they walk on
}
function shots() {
  const { c, tl, q75, q76, w } = T;
  SH = [
    { t: 0, f: sCover },
    { t: T.hook + 0.15, f: sDeck, tr: 'dissolve', d: 0.8 },
    { t: c[1] - 0.15, f: sAshore, tr: 'dissolve', d: 0.45 },
    { t: c[2] - 0.1, f: sShore, tr: 'whip', d: 0.45 },
    { t: c[3] - 0.35, f: sCalm, tr: 'dissolve', d: 0.9 },
    { t: c[5] - 0.05, f: sObject, tr: 'cut' },
    { t: c[6] - 0.1, f: sMusaClose, tr: 'dissolve', d: 0.35 },
    { t: c[7] - 0.1, f: sKhidrRev, tr: 'dissolve', d: 0.35 },
    { t: c[8] - 0.15, f: sWideObject, tr: 'dissolve', d: 0.4 },
    { t: tl[1].start - 0.2, f: sSlopeWide, tr: 'dissolve', d: 0.9 },
    { t: w(q75, 4) - 0.3, f: sSlopeKhidr, tr: 'dissolve', d: 0.5 },
    { t: q76.start - 0.15, f: sSlopeMusa, tr: 'dissolve', d: 0.5 },
    { t: w(q76, 6) - 0.2, f: sSlopeDip, tr: 'dissolve', d: 0.6 },
    { t: w(q76, 11), f: sWalkOn, tr: 'dissolve', d: 0.8 },
    { t: T.out - 0.5, f: sEnd, tr: 'dissolve', d: 1.0 },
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
  [BUF1, BX1] = K.mk(W, H); [BUF2, BX2] = K.mk(W, H);
  times(); paint(); shots();
}

export default {
  style: 'story', setup, draw,
  hookRegion: { top: 250, bottom: 700 }, hookBias: 0.15,
  endRegion: { top: 220, bottom: 1180 }, endBias: 0.2,
  scrim: 0.36, vignette: 0.42, grain: 0.04,
};
