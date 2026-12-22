// mk_p5 «الجدار والفراق» (قصص الأنبياء · موسى والخضر · الجزء ٥): Al-Kahf 18:77-78 as a short cartoon FILM (style "story",
// full screen), the same film as mk_p1 (the same painted skies, light figures, footprints, figure sizes and grass). Only the
// picture is drawn here: the core draws the cover title, the narrator's subtitles (Al-Muyassar), the recited verse
// (ad-Dussary, API word text and times), the brand and the end card. Every time below comes from render_data
// (story.timeline, narration, quran word times, cards); the narrator's clauses are placed by fractions of the narration's
// length (pauses measured on the voice, after each comma).
//
// SHOTS (built in shots(); t = render_data times of this cut)
//   cover   0-3.7    the village at the end of the road in the golden evening: mud-brick houses, palms, and on the right
//                    the tall old wall, leaning; the two travellers walk up the road towards it; a calm sky under the title
//   18:77 (narrated, Al-Muyassar)
//   road    «فذهب موسى والخضر حتى أتيا أهل قرية»   tracking shot along the road outside the village at sunset: palms, a low
//                    field wall, the roofs ahead, birds going home; footprints in the dust
//   arrive  «فطلبا منهم طعاما على سبيل الضيافة»   the lane: they walk in and stop before a villager at his open door (two
//                    more stand at their doors further on); the two lights lean towards him: they ask
//   refuse  «فامتنع أهل القرية عن ضيافتهما»     closer: he shakes his head, turns, goes in, and his door closes
//   lane    whip pan: the second villager turns his back and goes in, the third shakes his head and goes in; the doors shut;
//                    the camera pulls back: the two lights alone in the empty lane while the daylight goes (dusk)
//   wall    «فوجدا فيها حائطا مائلا يوشك أن يسقط»  they come to a tall old wall; crane up it: cracks, the lean against the
//                    sky, dust trickling, two crumbs of mud falling
//   upright «فعدل الخضر ميله حتى صار مستويا»    al-Khidr's light goes to the wall and rises along it while the wall slowly
//                    straightens until it stands upright (one calm, steady motion, no burst); the dust settles
//   remark  «قال له موسى: لو شئت لأخذت على هذا العمل أجرا»  the two by the upright wall: Musa's light turns to al-Khidr
//   doors   «تصرفه في تحصيل طعامنا حيث لم يضيفونا»  whip pan back along the lane: the shut doors, the lamps behind them
//   18:78 (recited) «قال هذا فراق بيني وبينك»  the two lights face each other by the upright wall under the first stars
//   wide    «سأنبئك بتأويل ما لم تستطع عليه صبرا»   a slow pull-back and crane up: the lane, the wall, the roofs, the stars,
//                    the wind in the grass on the wall
//   end     outro    the quiet village at night from the road, lamps in the windows, the wall upright
//
// PICTURE RULES: Musa (peace be upon him) is never a human figure: only the blue labelled light figure (K.lightFigure
// 'prophet'); al-Khidr only the green light figure labelled with his name ('honored'); no limbs, faces or bodies for them. The
// villagers are three faceless adult men (K.figure), as in the reviewed storyboard of 18:77; they refuse calmly (a shake of
// the head, a turned back, a door closed): no hostility, nothing hurts anyone. Nothing for Allah: no light, rays or glowing
// point from the sky; the sky stays an ordinary evening and night sky (a plain moon) during the recitation. The wall is set
// right by al-Khidr's light moving up along it while it straightens (no glow burst, no magic sign). Nothing of the unseen. No
// text here except the two name labels given to K.lightFigure. Every frame is a pure function of t (K.rnd noise only).
const W = 1080, H = 1920, TAU = Math.PI * 2;
let K, D, BUF1, BX1, BUF2, BX2, SH = [];
const A = {}, T = {};
const MUSA = ['موسى', 'عليه السلام'], KHIDR = ['الخضر'];

// ------------------------------------------------------------------ small maths (as mk_p1)
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, u) => a + (b - a) * u;
const pr = (t, a, b) => (b <= a ? (t >= a ? 1 : 0) : cl((t - a) / (b - a)));
const io = (x) => -(Math.cos(Math.PI * cl(x)) - 1) / 2;
const ss = (t, a, b) => io(pr(t, a, b));
const oc = (x) => 1 - Math.pow(1 - cl(x), 3);
const hump = (t, a, b, c, d) => ss(t, a, b) * (1 - ss(t, c, d));
const rgba = (h, a) => K.rgba(h, a);
const mixP = (p, q, u) => [lerp(p[0], q[0], u), lerp(p[1], q[1], u)];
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

// ------------------------------------------------------------------ 2D camera (stage px -> screen px) + parallax (as mk_p1)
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

// ------------------------------------------------------------------ times of day (gold, sunset and night as mk_p1, + dusk)
const SKYP = {
  gold: { stops: [[0, '#4e72a6'], [0.42, '#9aaec6'], [0.74, '#e9c898'], [1, '#f9d49c']], cl: { y0: 0.25, y1: 0.86, col: '#a9a3b9', lit: '#ffe2b0', litBottom: 0.85, cover: 0.45 } },
  sunset: { stops: [[0, '#2b376b'], [0.34, '#6b598a'], [0.62, '#d9846a'], [0.86, '#f5ad68'], [1, '#ffd08a']], cl: { y0: 0.28, y1: 0.86, col: '#5d4a72', lit: '#ffb07a', litBottom: 0.95, cover: 0.5 } },
  dusk: { stops: [[0, '#18204c'], [0.4, '#36386e'], [0.68, '#76577f'], [0.87, '#cf8580'], [1, '#eea47e']], cl: { y0: 0.3, y1: 0.86, col: '#433a66', lit: '#dc8c7e', litBottom: 0.95, cover: 0.42 } },
  night: { stops: [[0, '#060b20'], [0.5, '#0f1c44'], [0.85, '#1d305f'], [1, '#2a3d70']], cl: { y0: 0.3, y1: 0.8, col: '#18234c', lit: '#3d4a78', litBottom: 0.5, cover: 0.3 } },
};
// per time of day: haze, dust, prints, the plain (far / near / road), lamps 0..1, stars 0..1, birds, darkness (for plants drawn
// per frame) and the light on the villagers (dir, rim, key, ambient)
const FX = {
  gold: { haze: '#f5d8a8', dust: '#ffe6b0', print: '#6a4628', lip: '#ffe2b0', far: '#d8b48a', road: '#ecd2a2', lamp: 0, star: 0, bird: 0.5, dark: 0,
    dir: -1, rim: '#ffc27a', rimA: 0.8, key: '#ffd49c', keyA: 0.2, amb: '#ffe8c4', ambA: 0.05, glow: '#ffb468', glowA: 0.34 },
  sunset: { haze: '#f0b080', dust: '#ffd2a8', print: '#4a2a30', lip: '#ffc8a0', far: '#c89070', road: '#dcab82', lamp: 0.3, star: 0, bird: 0.6, dark: 0.15,
    dir: -1, rim: '#ff9e60', rimA: 0.75, key: '#ffb880', keyA: 0.16, amb: '#ffd0b0', ambA: 0.06, glow: '#ff9a58', glowA: 0.3 },
  dusk: { haze: '#9a7a9a', dust: '#dcc0cc', print: '#2a1a2a', lip: '#b89aa8', far: '#6a5a78', road: '#9a8494', lamp: 0.8, star: 0.45, bird: 0.32, dark: 0.45,
    dir: -1, rim: '#e8a8b0', rimA: 0.5, key: '#d8c0dc', keyA: 0.1, amb: '#3a3060', ambA: 0.14, glow: '#d07a7a', glowA: 0.18 },
  night: { haze: '#33457a', dust: '#a8b8e8', print: '#0c1028', lip: '#4a5a90', far: '#2a3456', road: '#465074', lamp: 1, star: 1, bird: 0, dark: 0.82,
    dir: 1, rim: '#9fb0ff', rimA: 0.42, key: '#c8d4ff', keyA: 0.06, amb: '#2a3058', ambA: 0.2, glow: '#4a5a9a', glowA: 0 },
};
// pre-painted canvases get a tinted variant per time of day: [multiply colour, a, lift colour, lift a] (gold, sunset, night as
// mk_p1)
const TINT = { day: null, gold: ['#eaa46c', 0.42, '#ffb868', 0.07], sunset: ['#b46a80', 0.6, '#ff9a58', 0.05],
  dusk: ['#7c6490', 0.64, '#ff9a80', 0.05], night: ['#1e2756', 0.84, '#40508e', 0.03] };
const tod = (name) => ({ a: name, b: name, u: 0 });
function todAt(t, fr) {
  if (t <= fr[0][0]) return tod(fr[0][1]);
  for (let i = 0; i < fr.length - 1; i++) if (t <= fr[i + 1][0]) return { a: fr[i][1], b: fr[i + 1][1], u: io(pr(t, fr[i][0], fr[i + 1][0])) };
  return tod(fr[fr.length - 1][1]);
}
function mixO(a, b, u) { if (u <= 0.001 || a === b) return a; const o = {}; for (const k in a) o[k] = typeof a[k] === 'number' ? lerp(a[k], b[k], u) : K.mix(a[k], b[k], u); return o; }
const pal = (v) => ({ fx: mixO(FX[v.a], FX[v.b], v.u), v });
// the light of the evening: gold over the road, sunset at the doors, dusk at the wall, night at the parting
const todG = (t) => todAt(t, [[0, 'gold'], [T.hook, 'gold'], [T.c[1], 'sunset'], [T.lane + 0.3, 'sunset'], [T.c[3] + 0.45, 'dusk'], [T.c[6] + 0.5, 'dusk'], [T.rec - 0.4, 'night']]);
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
// a colour drawn per frame, given the same time-of-day tint as the pre-painted canvases
const hx = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
function todCol(hex, v) {
  const one = (name) => {
    const tn = TINT[name], c = hx(hex);
    if (!tn) return c;
    const m = hx(tn[0]), l = hx(tn[2]);
    return c.map((x, i) => { const y = x * (1 - tn[1] + (tn[1] * m[i]) / 255), s = 255 - ((255 - y) * (255 - l[i])) / 255; return y + (s - y) * tn[3]; });
  };
  const a = one(v.a), b = v.u > 0.003 && v.b !== v.a ? one(v.b) : a;
  return '#' + a.map((x, i) => Math.round(cl(lerp(x, b[i], v.u), 0, 255)).toString(16).padStart(2, '0')).join('');
}
function tile(ctx, img, v, x0, y, c, w = img.width, h = img.height) {
  const a = inv(c, 0, 0)[0], b = inv(c, W, 0)[0];
  for (let k = Math.floor((a - x0) / w); k <= Math.floor((b - x0) / w); k++) dv(ctx, img, v, x0 + k * w, y, w + 1, h);
}
function skyV(ctx, v, { y = -400, h = 1400, drift = 0 } = {}) {
  if (y > 0) { ctx.fillStyle = K.mix(SKYP[v.a].stops[0][1], SKYP[v.b].stops[0][1], v.u); ctx.fillRect(0, 0, W, y + 4); }
  K.drawSky(ctx, [A.sky[v.a]], 0, { drift, y, h });
  if (v.u > 0.003 && v.b !== v.a) { ctx.save(); ctx.globalAlpha = v.u; K.drawSky(ctx, [A.sky[v.b]], 0, { drift, y, h }); ctx.restore(); }
  // below the painted sky (seen only through gaps): its horizon colour
  if (y + h < H) { const la = SKYP[v.a].stops, lb = SKYP[v.b].stops; ctx.fillStyle = K.mix(la[la.length - 1][1], lb[lb.length - 1][1], v.u); ctx.fillRect(0, y + h - 2, W, H - y - h + 2); }
}
// the first stars, then the night sky with a plain moon (never a light meaning anything)
function nightSky(ctx, t, P, hy, { moonX = 250, moonY = 320, ox = 0 } = {}) {
  const s = P.fx.star;
  if (s <= 0.02) return;
  K.stars(ctx, t, { n: 170, y0: 20, y1: hy - 40, a: s, seed: 7, ox });
  const m = cl((s - 0.55) * 2.2);
  if (m > 0.02) K.moon(ctx, moonX, moonY, 32, m, { phase: 0.3, side: 1 });
}
function hazeBand(ctx, y, h, col, a) {
  if (a <= 0.003) return;
  const g = ctx.createLinearGradient(0, y - h, 0, y + h);
  g.addColorStop(0, rgba(col, 0)); g.addColorStop(0.5, rgba(col, a)); g.addColorStop(1, rgba(col, 0));
  ctx.fillStyle = g; ctx.fillRect(-60, y - h, W + 120, 2 * h);
}
// birds going home in the evening (as mk_p1's gulls)
function birds(ctx, t, { n = 4, y = 420, seed = 5, a = 0.6, col = '#3a3a48', sc = 1, ox = 0, sp0 = 40 } = {}) {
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
// dry grass clumps along stage line y (under camera c), swaying in the wind (as mk_p1)
function tufts(ctx, t, c, P, { y = 1300, seed = 41, gap = 240, sc = 1, wind = 1 } = {}) {
  const v = P.v, col = todCol('#7a7a46', v), col2 = todCol('#b0a460', v);
  ctx.save(); setCam(ctx, c); ctx.lineCap = 'round';
  const a = inv(c, -150, 0)[0], b = inv(c, W + 150, 0)[0];
  for (let j = Math.floor(a / gap); j <= Math.ceil(b / gap); j++) {
    if (K.rnd(j, seed) < 0.3) continue;
    const bx = j * gap + K.rnd(j, seed + 1) * gap * 0.6, hh = (50 + K.rnd(j, seed + 2) * 110) * sc, by = y + K.rnd(j, seed + 3) * 140;
    for (let k = 0; k < 11; k++) {
      const dx = (k - 5) * 5 * sc, lean = (k - 5) * 0.09 + (0.15 * Math.sin(t * 1.3 + j + k * 0.4) + 0.08) * wind, l = hh * (0.55 + 0.45 * K.rnd(j * 11 + k, seed + 4));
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
// a date palm (stage coords under the camera, or a canvas when painting): trunk with rings, fronds swaying in the wind
function palm(ctx, x, by, hgt, lean, t, seed, v, sc = 1, wind = 1) {
  const trunk = todCol('#7a5a3e', v), leafC = todCol('#5e7238', v), leafL = todCol('#8a9a4a', v), ring = todCol('#3a2616', v);
  const tx = x + lean, ty = by - hgt, mx0 = x + lean * 0.2, my0 = by - hgt * 0.5;
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = trunk; ctx.lineWidth = 17 * sc;
  ctx.beginPath(); ctx.moveTo(x, by); ctx.quadraticCurveTo(mx0, my0, tx, ty); ctx.stroke();
  ctx.strokeStyle = ring; ctx.globalAlpha = 0.45; ctx.lineWidth = 2.4 * sc;
  for (let k = 1; k < 18; k++) {
    const u = k / 18, px = (1 - u) * (1 - u) * x + 2 * (1 - u) * u * mx0 + u * u * tx, py = (1 - u) * (1 - u) * by + 2 * (1 - u) * u * my0 + u * u * ty;
    ctx.beginPath(); ctx.moveTo(px - 8 * sc, py + 2 * sc); ctx.lineTo(px + 8 * sc, py - 3 * sc); ctx.stroke();
  }
  ctx.globalAlpha = 1;
  for (let k = 0; k < 13; k++) {
    const base = -Math.PI / 2 + (k / 12 - 0.5) * 3.9, sw = (0.07 * Math.sin(t * 1.2 + seed + k * 0.5) + 0.035 * Math.sin(t * 2.3 + k)) * wind;
    const a = base + sw, L = (140 + 40 * K.rnd(k, seed + 7)) * sc, droop = 0.55 * Math.abs(Math.cos(base));
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.6 + L * droop * 0.7;
    const mx = tx + Math.cos(a) * L * 0.55, my = ty + Math.sin(a) * L * 0.55 - L * 0.12;
    ctx.strokeStyle = k % 2 ? leafC : leafL; ctx.lineWidth = 2.6 * sc;
    ctx.beginPath();
    for (let j = 1; j <= 12; j++) {
      const u = j / 13, px = (1 - u) * (1 - u) * tx + 2 * (1 - u) * u * mx + u * u * ex, py = (1 - u) * (1 - u) * ty + 2 * (1 - u) * u * my + u * u * ey, ll = L * 0.22 * (1 - u * 0.6);
      ctx.moveTo(px, py); ctx.lineTo(px + Math.cos(a + 1.2) * ll, py + Math.abs(Math.sin(a + 1.2)) * ll + ll * 0.35);
      ctx.moveTo(px, py); ctx.lineTo(px + Math.cos(a - 1.2) * ll, py + Math.abs(Math.sin(a - 1.2)) * ll + ll * 0.35);
    }
    ctx.stroke();
    ctx.strokeStyle = leafC; ctx.lineWidth = 3.4 * sc; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.quadraticCurveTo(mx, my, ex, ey); ctx.stroke();
  }
  ctx.restore();
}

// ------------------------------------------------------------------ the light figures (never a human figure)
const KIND = { M: ['prophet', 1, '#8fd0f5', MUSA], K: ['honored', 3, '#9ae6aa', KHIDR] };
// a light figure on the ground at screen (x, gy), scale s. o: {ph (walk phase), hop, dir, sit, lean, sx (turning squash),
// alpha, lift (risen above the ground; its shadow and pool fade), shx (the shadow stays shx px to the left)}
function drop(ctx, who, x, gy, s, t, o = {}) {
  const [kind, seed, col, label] = KIND[who];
  const sit = o.sit || 0, al = o.alpha ?? 1, lift = o.lift || 0, ga = cl(1 - lift / (300 * s));
  const hop = o.ph != null ? Math.abs(Math.sin(Math.PI * o.ph)) * 12 * s * (o.hop ?? 1) : 0;
  const bob = Math.sin(t * 1.7 + seed) * 6 * s;
  const cy = gy - 86 * s + 9 * s * sit, sxp = x - (o.shx || 0);
  ctx.save(); ctx.globalAlpha = al * (0.3 + 0.7 * ga);
  ctx.fillStyle = 'rgba(20,16,30,0.26)'; ctx.beginPath(); ctx.ellipse(sxp, gy + 2 * s, 50 * s * (1 - hop / (70 * s)) * (0.55 + 0.45 * ga), 9 * s * (0.55 + 0.45 * ga), 0, 0, TAU); ctx.fill();
  ctx.restore();
  if (o.pool !== false) K.glow(ctx, sxp, gy, 130 * s, col, 0.3 * al * (0.25 + 0.75 * ga), 'lighter', 0.2);
  const lean = (o.lean || 0) + (o.ph != null ? (o.dir || 1) * 0.045 * (o.hop ?? 1) : 0);
  ctx.save();
  ctx.translate(x, gy); ctx.rotate(lean); ctx.scale((1 + 0.05 * sit) * (o.sx ?? 1), 1 - 0.08 * sit); ctx.translate(-x, -gy);
  K.lightFigure(ctx, x, cy, s, kind, label, t, { seed, alpha: al, lift: hop + bob * 0.65 * sit + lift });
  ctx.restore();
}
const turnSx = (u) => 1 - 0.5 * Math.sin(Math.PI * cl(u));
const turnLift = (u, s) => 14 * s * Math.sin(Math.PI * cl(u));
// small lifts while one speaks (a gentle rhythm), between a and b
const talk = (t, a, b, s, f = 1.6) => (b > a + 0.5 ? 7 * s * Math.abs(Math.sin(Math.PI * (t - a) * f)) * hump(t, a, a + 0.25, b - 0.25, b) : 0);
// footprints: a small soft hollow in the dust (stage coords) (as mk_p1)
function print(ctx, x, y, s, a, P) {
  if (a <= 0.01) return;
  ctx.fillStyle = rgba(P.fx.print, Math.min(0.75, 0.5 * a)); ctx.beginPath(); ctx.ellipse(x, y, 11 * s, 3.8 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = rgba(P.fx.print, Math.min(0.5, 0.3 * a)); ctx.beginPath(); ctx.ellipse(x - 1.5 * s, y + 0.8 * s, 7 * s, 2.2 * s, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = rgba(P.fx.lip, Math.min(0.8, 0.55 * a)); ctx.beginPath(); ctx.ellipse(x, y - 3 * s, 10 * s, 1.8 * s, 0, Math.PI, TAU); ctx.fill();
}
function printsOf(ctx, wk, y, s, P, { kFrom = -30, a = 0.9, lat = 4 } = {}) {
  const n = Math.floor(Math.abs(wk.d) / wk.step - 0.5);
  for (let k = kFrom; k <= n; k++) print(ctx, wk.x0 + wk.dir * (k + 0.5) * wk.step, y + (k % 2 ? lat : -lat) * s, s, a, P);
}

// ------------------------------------------------------------------ the villagers (faceless adult men, K.figure)
const MH = 245;   // a man's height (stage px)
const LK = [
  { skin: '#b88a66', beard: '#3a2a20', robe: '#8e6a4a', wrap: '#ece4d2', wrapStyle: 'turban', trousers: '#4e3a2a' },
  { skin: '#a87c5a', beard: '#5a524a', robe: '#5c6c80', robe2: '#c8b48a', cloak: true, wrap: '#e4dccb', wrapStyle: 'ghutra', trousers: '#3a4250' },
  { skin: '#c49a76', beard: '#2a1e16', robe: '#a2603e', wrap: '#efe8d8', wrapStyle: 'turban', trousers: '#5a3a26' },
];
const REST = [[-0.02, -0.5], [0.02, -0.49]];
function turnF(t, a, from, to, d = 0.32) {
  if (t <= a) return from;
  if (t >= a + d) return to;
  const u = (t - a) / d, f = lerp(from, to, (1 - Math.cos(Math.PI * u)) / 2);
  return Math.sign(f || to) * Math.max(0.14, Math.abs(f));
}
function lightOf(P) {
  const f = P.fx;
  return { dir: f.dir >= 0 ? 1 : -1, rim: f.rim, rimA: f.rimA, key: f.key, keyA: f.keyA, amb: f.amb, ambA: f.ambA, shadow: '#24182a', tex: 0.12 };
}
function man(ctx, c, m, P) {
  if (!m || (m.alpha ?? 1) <= 0.01) return;
  const [X, Y] = pt(c, m.x, m.y), s = MH * (m.sc || 1) * c.z;
  if (X < -s || X > W + s) return;
  K.figure(ctx, X, Y, s, m.facing, m.pose, m.look, lightOf(P), { shadowA: 0.32 * (m.alpha ?? 1), alpha: m.alpha ?? 1 });
}
// the three who refuse: their door, where they stand, a shake of the head or not (times in T.vr, set in times())
const VIL = [{ door: 420, x: 338, y: 1102, shake: true }, { door: 860, x: 788, y: 1100, shake: false }, { door: 1300, x: 1220, y: 1104, shake: true }];
function vilTimes(i) {
  const V = VIL[i], tr = T.vr[i];
  const tT = V.shake ? tr + 0.45 : tr, tW = tT + (V.shake ? 0.22 : 0.28), tIn = tW + 0.43;
  return { tr, tT, tW, tIn, shut: tIn + 0.38 };
}
function villager(i, t) {
  const V = VIL[i], { tr, tT, tW, tIn } = vilTimes(i);
  const m = { look: LK[i], x: V.x, y: V.y, sc: 1, facing: -1, alpha: 1, inside: false, gone: false };
  let head = 0.006 * Math.sin(t * 1.9 + i), lean = 0;
  // he listens to them (his head bent a little towards them)
  head += (i === 0 ? 0.07 : 0.035) * hump(t, T.c[1] + 0.6, T.c[1] + 1.1, tr - 0.2, tr + 0.1);
  let shake = 0;
  if (V.shake) {
    // no: a small shake of the head and a slight lean back, his hands at rest (calm)
    const no = hump(t, tr, tr + 0.15, tr + 0.42, tr + 0.58);
    lean = -0.04 * no;
    shake = 0.09 * Math.sin((t - tr) * TAU * 1.8) * no;
  }
  m.facing = t < tT ? -1 - shake : turnF(t, tT, -1, 1, 0.3);
  if (t > tW) {
    // he goes in at his door
    const u = ss(t, tW, tIn);
    m.x = lerp(V.x, V.door + 2, u); m.y = lerp(V.y, 1060 + 3, u); m.sc = lerp(1, 0.94, u);
    m.inside = u > 0.5; m.alpha = lerp(1, 0.55, ss(t, tW + 0.2, tIn + 0.2));
    if (u < 1) m.pose = K.walkPose(Math.hypot(m.x - V.x, m.y - V.y) / MH, { stride: 0.5, lean: 0.04 });
  }
  if (!m.pose) m.pose = K.standPose({ hands: REST, headTilt: head, lean });
  m.open = 1 - ss(t, tIn - 0.05, tIn + 0.38);
  m.gone = m.inside && m.open < 0.03;
  return m;
}
const vilAll = (t) => [0, 1, 2].map((i) => villager(i, t));

// ================================================================== SET B: the lane (side view)
const GB = 1060, HYB = 880, GK = 1128, GM = 1150;     // the foot of the house fronts; horizon; al-Khidr's and Musa's lines
const RX0 = 100, RW = 3920, RH = 820, RB = 800;       // the row canvas: stage x = RX0 + canvas x, canvas y RB on GB
const DW = 122, DHt = 252;                             // a door
const HOUSES = [
  { x0: 110, x1: 620, h: 440, col: '#d6aa7a', door: 420, wins: [[220, 300], [545, 300]], par: 'step' },
  { x0: 620, x1: 1070, h: 390, col: '#caa06e', door: 860, wins: [[700, 262], [995, 268]], par: 'solid' },
  { x0: 1070, x1: 1560, h: 470, col: '#dcb486', door: 1300, wins: [[1150, 330], [1470, 320]], par: 'step' },
  { x0: 1560, x1: 1990, h: 370, col: '#cc9e70', door: 1770, wins: [[1650, 250], [1905, 250]], par: 'solid', shut: true },
  { x0: 1990, x1: 2360, h: 420, col: '#d2a878', door: 2175, wins: [[2290, 292]], par: 'step', shut: true },
  { x0: 3030, x1: 3500, h: 430, col: '#c99a6a', door: 3260, wins: [[3110, 292], [3420, 300]], par: 'solid', shut: true },
  { x0: 3500, x1: 3990, h: 390, col: '#d6ae80', door: 3740, wins: [[3600, 262], [3905, 270]], par: 'step', shut: true },
];
// the tall old wall, free-standing between an alley and an empty lot (it stands against the sky): lean = its tilt (rad)
const WALL = { x0: 2470, x1: 2860, h: 620, lean: 0.17 };
const WC = { w: 440, h: 720, x0: 25, base: 700 };      // its canvas: the wall from x0, its foot at y base
const leanAt = (t) => WALL.lean * (1 - ss(t, T.str0, T.str1));
const OUTX0 = -2300, OUTB = 230;                        // the low field wall outside the village (canvas from stage x OUTX0)
const OUTP = [[-2050, 520, 30, 11], [-1700, 600, -40, 12], [-1330, 500, 22, 13], [-990, 640, -28, 14], [-650, 540, 34, 15], [-320, 600, -22, 16], [-40, 560, 18, 17]];
const BACKB = 780;                                      // the roofs behind: canvas base row (at stage y 1000 of its layer)

function brickPatch(x, cx, cy, w, h, col, seed) {
  x.save();
  x.beginPath();
  for (let i = 0; i <= 26; i++) {
    const a = (i / 26) * TAU, r = 1 + 0.32 * (K.rnd(i, seed) - 0.5) * 2;
    const px = cx + ((Math.cos(a) * w) / 2) * r, py = cy + ((Math.sin(a) * h) / 2) * r;
    i ? x.lineTo(px, py) : x.moveTo(px, py);
  }
  x.closePath(); x.clip();
  x.fillStyle = K.shade(col, -0.34); x.fillRect(cx - w, cy - h, 2 * w, 2 * h);
  const bw = 44, bh = 16;
  for (let r = 0; r * bh < h * 1.6; r++) for (let k = -1; k * bw < w * 1.6; k++) {
    const bx = cx - w * 0.8 + k * bw + (r % 2) * (bw / 2), by = cy - h * 0.8 + r * bh;
    x.fillStyle = K.shade(col, -0.1 + (K.rnd(r * 31 + k, seed + 1) - 0.5) * 0.16); x.fillRect(bx + 1.5, by + 1.5, bw - 3, bh - 3);
  }
  x.restore();
}
function leafP(x, x0, y0, w, h, dark = 0) {
  if (w < 1) return;
  x.fillStyle = K.shade('#6e4428', -dark); x.fillRect(x0, y0, w, h);
  const n = Math.max(1, Math.round(w / 22));
  x.strokeStyle = rgba('#2a1608', 0.55); x.lineWidth = 2;
  for (let i = 1; i < n; i++) { x.beginPath(); x.moveTo(x0 + (w * i) / n, y0 + 2); x.lineTo(x0 + (w * i) / n, y0 + h - 2); x.stroke(); }
  x.fillStyle = K.shade('#5a361e', -dark); x.fillRect(x0, y0 + h * 0.18, w, 12); x.fillRect(x0, y0 + h * 0.72, w, 12);
  x.fillStyle = rgba('#d8b070', 0.7 * (1 - dark));
  for (const yy of [y0 + h * 0.18 + 6, y0 + h * 0.72 + 6]) for (let i = 0; i < n; i++) { x.beginPath(); x.arc(x0 + (w * (i + 0.5)) / n, yy, 2.2, 0, TAU); x.fill(); }
  x.fillStyle = rgba('#ffe0b0', 0.12 * (1 - dark)); x.fillRect(x0, y0, 3, h);
}
function paintHouseBlock(x, hs, i) {
  const X0 = hs.x0 - RX0, X1 = hs.x1 - RX0, w = X1 - X0, top = RB - hs.h, sd = 300 + i * 17;
  const topY = (xx) => top + 5 * (K.fbm1(xx / 80, sd, 3) - 0.5) * 2;
  const col = hs.col;
  // the parapet over the roof
  x.fillStyle = K.shade(col, -0.04);
  if (hs.par === 'step') {
    for (let px = X0 + 8; px + 30 <= X1 - 4; px += 46) {
      x.beginPath(); x.moveTo(px, top + 4); x.lineTo(px, top - 12); x.lineTo(px + 6, top - 12); x.lineTo(px + 6, top - 24); x.lineTo(px + 24, top - 24);
      x.lineTo(px + 24, top - 12); x.lineTo(px + 30, top - 12); x.lineTo(px + 30, top + 4); x.closePath(); x.fill();
    }
  } else {
    x.fillRect(X0, top - 20, w, 24);
    x.fillStyle = K.shade(col, -0.45);
    for (let px = X0 + 26; px < X1 - 20; px += 58) { x.beginPath(); x.moveTo(px - 7, top - 2); x.lineTo(px, top - 14); x.lineTo(px + 7, top - 2); x.closePath(); x.fill(); }
  }
  // the body
  x.save();
  x.beginPath(); x.moveTo(X0, RB + 4); for (let xx = X0; xx <= X1; xx += 6) x.lineTo(xx, topY(xx)); x.lineTo(X1, topY(X1)); x.lineTo(X1, RB + 4); x.closePath();
  const g = x.createLinearGradient(0, top, 0, RB); g.addColorStop(0, K.shade(col, 0.06)); g.addColorStop(0.72, col); g.addColorStop(1, K.shade(col, -0.2));
  x.fillStyle = g; x.fill(); x.clip();
  for (let k = 0; k < (w * hs.h) / 230; k++) {
    K.dab(x, X0 + K.rnd(k, sd) * w, top + K.rnd(k, sd + 1) * hs.h, 16 + K.rnd(k, sd + 2) * 60, 3 + K.rnd(k, sd + 3) * 7, (K.rnd(k, sd + 4) - 0.5) * 0.25,
      K.shade(col, (K.rnd(k, sd + 5) - 0.5) * 0.18), 0.28, k + sd * 1000, 3);
  }
  for (let p = 0; p < 3; p++) brickPatch(x, X0 + 50 + K.rnd(p, sd + 6) * (w - 130), top + 80 + K.rnd(p, sd + 7) * (hs.h - 200), 60 + K.rnd(p, sd + 8) * 70, 36 + K.rnd(p, sd + 9) * 40, col, sd + p * 5);
  // the shade under the parapet, the damp at the foot, rain streaks under the spout
  const gt = x.createLinearGradient(0, top, 0, top + 40); gt.addColorStop(0, 'rgba(40,24,14,0.3)'); gt.addColorStop(1, 'rgba(40,24,14,0)'); x.fillStyle = gt; x.fillRect(X0, top - 4, w, 44);
  const gd = x.createLinearGradient(0, RB - 60, 0, RB); gd.addColorStop(0, 'rgba(60,40,26,0)'); gd.addColorStop(1, 'rgba(60,40,26,0.32)'); x.fillStyle = gd; x.fillRect(X0, RB - 60, w, 64);
  const spx = X0 + w * (0.3 + 0.4 * K.rnd(i, sd + 11));
  const gs = x.createLinearGradient(0, top + 20, 0, RB); gs.addColorStop(0, 'rgba(70,46,30,0.3)'); gs.addColorStop(1, 'rgba(70,46,30,0)');
  x.fillStyle = gs; x.fillRect(spx - 10, top + 20, 20, hs.h - 40);
  // light from the left: the left edge lit, the right edge in shade
  const gl = x.createLinearGradient(X0, 0, X1, 0); gl.addColorStop(0, 'rgba(255,240,210,0.14)'); gl.addColorStop(0.18, 'rgba(255,240,210,0)'); gl.addColorStop(0.82, 'rgba(40,24,14,0)'); gl.addColorStop(1, 'rgba(40,24,14,0.24)');
  x.fillStyle = gl; x.fillRect(X0, top - 30, w, hs.h + 40);
  x.restore();
  // the ends of the palm-trunk rafters, the spout
  for (let px = X0 + 24; px < X1 - 14; px += 50) {
    x.fillStyle = '#5a3c26'; x.beginPath(); x.ellipse(px, top + 30, 8, 7, 0, 0, TAU); x.fill();
    x.fillStyle = 'rgba(255,220,170,0.25)'; x.beginPath(); x.ellipse(px - 2, top + 28, 3.5, 3, 0, 0, TAU); x.fill();
  }
  x.fillStyle = '#5e4028'; x.fillRect(spx - 6, top + 8, 12, 9); x.fillRect(spx - 4, top + 8, 8, 30);
  // windows (recess, lintel, sill; the grille and the lamp are drawn per frame)
  for (const [wx, hh] of hs.wins) {
    const cx = wx - RX0, cy = RB - hh;
    x.fillStyle = '#24160e'; x.fillRect(cx - 25, cy - 31, 50, 62);
    x.fillStyle = 'rgba(0,0,0,0.3)'; x.fillRect(cx - 25, cy - 31, 50, 8);
    x.fillStyle = '#5a3c26'; x.fillRect(cx - 38, cy - 44, 76, 12);
    x.fillStyle = K.shade(col, 0.12); x.fillRect(cx - 31, cy + 31, 62, 6);
  }
  // the door: lintel beam, jambs, threshold; the opening (the room is drawn per frame), or a shut leaf
  const dx = hs.door - RX0;
  x.fillStyle = '#1a100a'; x.fillRect(dx - DW / 2, RB - DHt, DW, DHt);
  if (hs.shut) leafP(x, dx - DW / 2, RB - DHt, DW, DHt, 0);
  x.fillStyle = K.shade(col, 0.1); x.fillRect(dx - DW / 2 - 10, RB - DHt, 10, DHt); x.fillRect(dx + DW / 2, RB - DHt, 10, DHt);
  x.fillStyle = '#4e3220'; x.fillRect(dx - DW / 2 - 24, RB - DHt - 18, DW + 48, 18);
  x.fillStyle = 'rgba(255,220,170,0.18)'; x.fillRect(dx - DW / 2 - 24, RB - DHt - 18, DW + 48, 4);
  x.fillStyle = '#a89a88'; x.fillRect(dx - DW / 2 - 8, RB - 6, DW + 16, 8);
}
function paintRow() {
  const [c, x] = K.mk(RW, RH);
  HOUSES.forEach((hs, i) => paintHouseBlock(x, hs, i));
  return c;
}
// the roofs and palms behind the lane (a tileable layer, hazier); returns {c, wins}
function paintBack() {
  const w = 2600, h = 1060, base = BACKB, [c, x] = K.mk(w, h), wins = [];
  for (let i = 0; i < 9; i++) {
    const px = K.rnd(i, 401) * w, ph = 260 + K.rnd(i, 402) * 160, lean = (K.rnd(i, 403) - 0.5) * 60;
    for (const ox of [-w, 0, w]) palm(x, px + ox, base - 70, ph, lean, 0, i * 3, tod('day'), 0.8, 0);
  }
  let X = -60, i = 0;
  while (X < w) {
    const bw = 150 + K.rnd(i, 411) * 230, bh = 120 + K.rnd(i, 412) * 170, col = K.mix('#dcbc98', '#cbab8a', K.rnd(i, 413));
    for (const ox of [-w, 0, w]) {
      const bx = X + ox, by = base - bh;
      x.fillStyle = col; x.fillRect(bx, by, bw, bh + 280);
      x.fillStyle = K.shade(col, -0.12); x.fillRect(bx + bw * 0.82, by, bw * 0.18, bh + 280);
      x.fillStyle = K.shade(col, -0.04); for (let px = bx + 6; px < bx + bw - 20; px += 34) x.fillRect(px, by - 10, 18, 11);
      x.fillStyle = 'rgba(80,50,30,0.16)'; x.fillRect(bx, by, bw, 10);
    }
    const nw = K.rnd(i, 415) < 0.6 ? 1 : 2;
    for (let j = 0; j < nw; j++) {
      const wx = X + bw * (0.25 + 0.45 * j + 0.1 * K.rnd(i * 3 + j, 416)), wy = base - bh * (0.55 + 0.15 * K.rnd(i * 3 + j, 417));
      for (const ox of [-w, 0, w]) { x.fillStyle = '#3a2a20'; x.fillRect(wx + ox - 8, wy - 10, 16, 20); }
      wins.push([((wx % w) + w) % w, wy, K.rnd(i * 3 + j, 418) > 0.3]);
    }
    X += bw * (0.72 + 0.25 * K.rnd(i, 414)); i++;
  }
  const g = x.createLinearGradient(0, base - 300, 0, base + 40); g.addColorStop(0, 'rgba(240,220,200,0)'); g.addColorStop(1, 'rgba(240,220,200,0.35)');
  x.globalCompositeOperation = 'source-atop'; x.fillStyle = g; x.fillRect(0, 0, w, h); x.globalCompositeOperation = 'source-over';
  return { c, wins };
}
// the packed earth of the lane (tileable, top = the foot of the walls)
function paintLane() {
  const w = 1620, h = 1500, [c, x] = K.mk(w, h);
  const st = [[0, '#7e5e42'], [0.012, '#9a7854'], [0.035, '#b8946a'], [0.12, '#cdaa7c'], [0.6, '#c9a476'], [1, '#bb9468']];
  const g = x.createLinearGradient(0, 0, 0, h); for (const [u, col] of st) g.addColorStop(u, col); x.fillStyle = g; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 1700; i++) {
    const cy = Math.pow(K.rnd(i, 801), 1.15) * h, cx = K.rnd(i, 802) * w, k = 0.45 + cy / h;
    const col = K.shade(K.stopsAt(st, cy / h + (K.rnd(i, 806) - 0.5) * 0.03), (K.rnd(i, 807) - 0.5) * 0.12);
    for (const ox of [-w, 0, w]) K.dab(x, cx + ox, cy, (30 + K.rnd(i, 803) * 130) * k, (3 + K.rnd(i, 804) * 8) * k, (K.rnd(i, 805) - 0.5) * 0.08, col, 0.2 + K.rnd(i, 808) * 0.25, i, 3);
  }
  x.lineCap = 'round';
  for (let i = 0; i < 140; i++) {
    const cy = 40 + K.rnd(i, 811) * (h - 60), cx = K.rnd(i, 812) * w, sc = 0.5 + cy / h, len = (60 + K.rnd(i, 813) * 200) * sc;
    x.strokeStyle = K.rnd(i, 814) < 0.5 ? 'rgba(255,236,206,0.3)' : 'rgba(100,72,48,0.2)'; x.lineWidth = 1.5 * sc + 1;
    for (const ox of [-w, 0, w]) { x.beginPath(); x.moveTo(cx + ox - len / 2, cy); x.quadraticCurveTo(cx + ox, cy - 4 * sc, cx + ox + len / 2, cy + 1); x.stroke(); }
  }
  for (let i = 0; i < 110; i++) {
    const cy = 30 + K.rnd(i, 821) * (h - 40), cx = K.rnd(i, 822) * w, sc = 0.5 + cy / h, r = (2.5 + K.rnd(i, 823) * 6) * sc;
    for (const ox of [-w, 0, w]) {
      x.fillStyle = K.mix('#8a7a68', '#d8ccb8', K.rnd(i, 824)); x.beginPath(); x.ellipse(cx + ox, cy, r * 1.4, r, K.rnd(i, 825), 0, TAU); x.fill();
      x.fillStyle = 'rgba(255,255,255,0.3)'; x.beginPath(); x.ellipse(cx + ox - r * 0.4, cy - r * 0.4, r * 0.5, r * 0.3, 0, 0, TAU); x.fill();
    }
  }
  for (let j = 0; j < 26; j++) {
    const px = K.rnd(j, 831) * w, py = 34 + K.rnd(j, 832) * 26, hh = 20 + K.rnd(j, 833) * 30;
    for (let k = 0; k < 7; k++) {
      x.strokeStyle = k % 3 ? '#8a8048' : '#b0a462'; x.lineWidth = 2; const lean = (k - 3) * 0.14;
      for (const ox of [-w, 0, w]) { x.beginPath(); x.moveTo(px + ox + (k - 3) * 3, py); x.quadraticCurveTo(px + ox + (k - 3) * 3 + lean * hh * 0.3, py - hh * 0.6, px + ox + (k - 3) * 3 + lean * hh, py - hh); x.stroke(); }
    }
  }
  return c;
}
// the low field wall along the road outside the village, with two gaps, dry bushes at its foot
function paintOut() {
  const w = 2420, h = 240, B = OUTB, [c, x] = K.mk(w, h);
  const gaps = [[620, 760], [1480, 1590]], segs = [[0, 620], [760, 1480], [1590, w - 10]];
  const topY = (xx) => B - 108 + 8 * (K.fbm1(xx / 70, 851, 3) - 0.5) * 2;
  for (const [a, b] of segs) {
    x.save();
    x.beginPath(); x.moveTo(a, B + 4); x.lineTo(a, topY(a) + 10); x.quadraticCurveTo(a + 4, topY(a), a + 14, topY(a + 14));
    for (let xx = a + 14; xx <= b - 14; xx += 6) x.lineTo(xx, topY(xx));
    x.quadraticCurveTo(b - 4, topY(b), b, topY(b) + 10); x.lineTo(b, B + 4); x.closePath();
    const g = x.createLinearGradient(0, B - 110, 0, B); g.addColorStop(0, '#d0a676'); g.addColorStop(1, '#a8805a');
    x.fillStyle = g; x.fill(); x.clip();
    for (let k = 0; k < ((b - a) * 110) / 200; k++) K.dab(x, a + K.rnd(k, 852) * (b - a), B - 110 + K.rnd(k, 853) * 110, 14 + K.rnd(k, 854) * 40, 3 + K.rnd(k, 855) * 5, 0, K.shade('#c49a6e', (K.rnd(k, 856) - 0.5) * 0.2), 0.3, k, 3);
    brickPatch(x, a + (b - a) * 0.4, B - 60, 70, 34, '#c49a6e', 857 + a);
    x.fillStyle = 'rgba(40,24,14,0.25)'; x.fillRect(a, topY(a) - 2, b - a, 8);
    x.restore();
  }
  for (let j = 0; j < 30; j++) {
    const px = K.rnd(j, 861) * w, py = B - 2 + K.rnd(j, 862) * 6, r = 14 + K.rnd(j, 863) * 22;
    for (let k = 0; k < 9; k++) { x.fillStyle = K.mix('#5e6236', '#8a8448', K.rnd(j * 9 + k, 864)); x.beginPath(); x.ellipse(px + (K.rnd(j * 9 + k, 865) - 0.5) * r * 1.6, py - K.rnd(j * 9 + k, 866) * r * 0.8, r * 0.5, r * 0.3, 0, 0, TAU); x.fill(); }
  }
  return c;
}
// the tall old wall: mud brick on a stone footing, its plaster fallen in patches, cracks, a broken top
function paintWall() {
  const ww = WALL.x1 - WALL.x0, [c, x] = K.mk(WC.w, WC.h), X0 = WC.x0, X1 = WC.x0 + ww, B = WC.base, TOP = B - WALL.h;
  const colW = 44, n = Math.ceil(ww / colW);
  const colTop = (k) => { const r = K.rnd(k, 501); return TOP + (r < 0.22 ? 34 : r < 0.42 ? 17 : 0) + (k >= n - 2 ? 12 : 0); };
  const path = () => {
    x.beginPath(); x.moveTo(X0, B + 4);
    for (let k = 0; k < n; k++) { const a = X0 + k * colW, b = Math.min(X1, a + colW), y = colTop(k); x.lineTo(a, y); x.lineTo(b, y); }
    x.lineTo(X1, B + 4); x.closePath();
  };
  const g = x.createLinearGradient(0, TOP, 0, B); g.addColorStop(0, '#b48a62'); g.addColorStop(1, '#9a7452');
  path(); x.fillStyle = g; x.fill();
  x.save(); path(); x.clip();
  // mortar (the base colour) and the courses of mud bricks
  x.fillStyle = '#7a5a40'; x.fillRect(X0, TOP - 40, ww, WALL.h + 50);
  const bw = 44, bh = 17;
  for (let r = 0; TOP - 10 + r * bh < B; r++) for (let k = -1; k * bw < ww + bw; k++) {
    const bx = X0 + k * bw + (r % 2) * (bw / 2), by = TOP - 10 + r * bh;
    x.fillStyle = K.shade('#b88c62', -0.06 + (K.rnd(r * 37 + k, 511) - 0.5) * 0.2); x.fillRect(bx + 1.6, by + 1.6, bw - 3.2, bh - 3.2);
  }
  // patches of old plaster (more of it low down), with crumbling edges
  for (let p = 0; p < 9; p++) {
    const cx = X0 + K.rnd(p, 521) * ww, cy = TOP + 120 + Math.pow(K.rnd(p, 522), 0.7) * (WALL.h - 180), rw = 70 + K.rnd(p, 523) * 110, rh = 50 + K.rnd(p, 524) * 90;
    x.fillStyle = K.shade('#d2aa7a', (K.rnd(p, 525) - 0.5) * 0.1);
    x.beginPath();
    for (let i = 0; i <= 30; i++) { const a = (i / 30) * TAU, rr = 1 + 0.3 * (K.fbm1(i * 0.7, 526 + p, 2) - 0.5) * 2; const px = cx + Math.cos(a) * rw * rr, py = cy + Math.sin(a) * rh * rr; i ? x.lineTo(px, py) : x.moveTo(px, py); }
    x.closePath(); x.fill();
    for (let k = 0; k < 40; k++) K.dab(x, cx + (K.rnd(k, 527 + p) - 0.5) * rw * 1.8, cy + (K.rnd(k, 528 + p) - 0.5) * rh * 1.8, 10 + K.rnd(k, 529) * 30, 3 + K.rnd(k, 530) * 4, 0, K.shade('#cfa676', (K.rnd(k, 531) - 0.5) * 0.2), 0.35, k + p * 100, 3);
  }
  // the stone footing
  for (let r = 0; r < 4; r++) for (let k = 0; k < 12; k++) {
    const sx = X0 - 10 + k * 38 + (r % 2) * 18 + (K.rnd(r * 13 + k, 541) - 0.5) * 8, sy = B - 10 - r * 19, sw = 30 + K.rnd(r * 13 + k, 542) * 12, sh = 16 + K.rnd(r * 13 + k, 543) * 5;
    x.fillStyle = K.mix('#7a6e62', '#b0a290', K.rnd(r * 13 + k, 544)); x.beginPath(); x.ellipse(sx, sy, sw / 2, sh / 2, 0, 0, TAU); x.fill();
    x.fillStyle = 'rgba(255,255,255,0.18)'; x.beginPath(); x.ellipse(sx - sw * 0.12, sy - sh * 0.18, sw * 0.25, sh * 0.16, 0, 0, TAU); x.fill();
  }
  // rain streaks from the top, the damp at the foot
  for (let k = 0; k < 7; k++) {
    const sx = X0 + 20 + K.rnd(k, 551) * (ww - 40), len = 120 + K.rnd(k, 552) * 260;
    const gs = x.createLinearGradient(0, TOP, 0, TOP + len); gs.addColorStop(0, 'rgba(60,40,28,0.32)'); gs.addColorStop(1, 'rgba(60,40,28,0)');
    x.fillStyle = gs; x.fillRect(sx - 6 - K.rnd(k, 553) * 6, TOP, 12 + K.rnd(k, 554) * 10, len);
  }
  const gd = x.createLinearGradient(0, B - 110, 0, B); gd.addColorStop(0, 'rgba(50,34,24,0)'); gd.addColorStop(1, 'rgba(50,34,24,0.4)'); x.fillStyle = gd; x.fillRect(X0, B - 110, ww, 114);
  // cracks (stepped along the joints): from the broken top on the right down through the wall, and two smaller ones
  const crack = (pts, wdt) => {
    x.lineJoin = 'round'; x.lineCap = 'round';
    x.strokeStyle = 'rgba(30,18,10,0.85)'; x.lineWidth = wdt; x.beginPath(); pts.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); x.stroke();
    x.strokeStyle = 'rgba(255,230,190,0.3)'; x.lineWidth = wdt * 0.4; x.beginPath(); pts.forEach((p, i) => (i ? x.lineTo(p[0] + wdt * 0.6, p[1] + 1) : x.moveTo(p[0] + wdt * 0.6, p[1] + 1))); x.stroke();
  };
  const stepped = (sx, sy, n2, dir, seed) => { const pts = [[sx, sy]]; let px = sx, py = sy; for (let i = 0; i < n2; i++) { py += bh; px += dir * (bw / 2) * (K.rnd(i, seed) < 0.75 ? 1 : 0) + (K.rnd(i, seed + 1) - 0.5) * 6; pts.push([px, py]); } return pts; };
  crack(stepped(X1 - 60, TOP + 14, 17, -1, 561), 5);
  crack(stepped(X1 - 150, TOP + 160, 8, -1, 563), 3.5);
  crack(stepped(X0 + 90, TOP + 60, 9, 1, 565), 3);
  crack(stepped(X0 + 240, TOP + 390, 6, -1, 567), 2.5);
  // light from the left, shade on the right
  const gl = x.createLinearGradient(X0, 0, X1, 0); gl.addColorStop(0, 'rgba(255,236,206,0.16)'); gl.addColorStop(0.25, 'rgba(255,236,206,0)'); gl.addColorStop(0.8, 'rgba(30,18,10,0)'); gl.addColorStop(1, 'rgba(30,18,10,0.3)');
  x.fillStyle = gl; x.fillRect(X0, TOP - 40, ww, WALL.h + 50);
  x.restore();
  // the broken top catches the light
  x.strokeStyle = 'rgba(255,236,200,0.45)'; x.lineWidth = 2.5;
  x.beginPath(); for (let k = 0; k < n; k++) { const a = X0 + k * colW, b = Math.min(X1, a + colW), y = colTop(k) + 1.5; k ? x.lineTo(a, y) : x.moveTo(a, y); x.lineTo(b, y); } x.stroke();
  // where the dust trickles from (canvas coords): the top on the right, and the cracks
  const src = [[X1 - 30, colTop(n - 1) + 6], [X1 - 80, colTop(n - 2) + 6], [X1 - 130, colTop(n - 3) + 4], [X1 - 60, TOP + 120], [X1 - 105, TOP + 210], [X0 + 110, TOP + 120], [X1 - 150, TOP + 260]];
  const grass = [[X0 + 70, colTop(1)], [X0 + 200, colTop(4)], [X1 - 110, colTop(n - 3)]];
  return { c, src, grass, topRight: [X1 - 26, colTop(n - 1) + 14] };
}
// stage point of a wall canvas point, the wall leaning `lean`
function wallPt(cx, cy, lean) { const sx = WALL.x0 - WC.x0 + cx, sy = GB - WC.base + cy; return [sx + Math.tan(lean) * (GB - sy), sy]; }
function wallDraw(ctx, c, t, P, lean) {
  const v = P.v, k = -Math.tan(lean);
  ctx.save(); setCam(ctx, c);
  ctx.fillStyle = 'rgba(30,20,24,0.28)'; ctx.beginPath(); ctx.ellipse((WALL.x0 + WALL.x1) / 2 + 20, GB + 8, (WALL.x1 - WALL.x0) * 0.64, 20, 0, 0, TAU); ctx.fill();
  ctx.transform(1, 0, k, 1, -k * GB, 0);
  // the end of the wall (its thickness) on the side the camera sees
  const fr = cl((c.fx - WALL.x1) * 0.03, 0, 22), fl = cl((WALL.x0 - c.fx) * 0.03, 0, 22), face = todCol('#8a6444', v);
  if (fr > 0.5) { ctx.fillStyle = face; ctx.fillRect(WALL.x1 - 2, GB - WALL.h + 40, fr + 2, WALL.h - 40); }
  if (fl > 0.5) { ctx.fillStyle = face; ctx.fillRect(WALL.x0 - fl, GB - WALL.h + 20, fl + 2, WALL.h - 20); }
  dv(ctx, A.wall.c, v, WALL.x0 - WC.x0, GB - WC.base);
  // dry grass on the top, in the wind
  const ox = WALL.x0 - WC.x0, oy = GB - WC.base, g1 = todCol('#8a8448', v), g2 = todCol('#b8aa66', v);
  for (const [i, [gx, gy]] of A.wall.grass.entries()) {
    for (let j = 0; j < 9; j++) {
      const l = 26 + K.rnd(j, 571 + i) * 30, lean2 = (j - 4) * 0.12 + 0.22 * Math.sin(t * 1.6 + i + j * 0.3) + 0.12;
      blade(ctx, ox + gx + (j - 4) * 4, oy + gy + 2, ox + gx + (j - 4) * 4 + lean2 * l * 0.3, oy + gy - l * 0.6, ox + gx + (j - 4) * 4 + lean2 * l, oy + gy - l, 4, j % 3 ? g1 : g2);
    }
  }
  ctx.restore();
}
// rubble at the foot of the wall (fallen bits of mud brick)
function rubble(ctx, P) {
  for (let i = 0; i < 26; i++) {
    const x = 2480 + K.rnd(i, 581) * 520, y = GB + 4 + K.rnd(i, 582) * 30, r = 4 + K.rnd(i, 583) * 9;
    ctx.fillStyle = todCol(K.mix('#8a6a4c', '#b89068', K.rnd(i, 584)), P.v); ctx.beginPath(); ctx.ellipse(x, y, r * 1.3, r * 0.8, K.rnd(i, 585), 0, TAU); ctx.fill();
  }
}
// two crumbs of mud fall from the broken top while it leans (stage coords under the camera)
function chunks(ctx, t, P) {
  for (const [i, tc] of T.chunk.entries()) {
    if (t < tc) continue;
    const [sx, sy] = wallPt(A.wall.topRight[0] - i * 40, A.wall.topRight[1] + i * 10, leanAt(tc));
    const g = 1500, land = GB + 22 + i * 10, ta = Math.sqrt((2 * (land - sy)) / g), age = t - tc, a = Math.min(age, ta);
    const x = sx + 26 * a + i * 6, y = sy + 0.5 * g * a * a, r = 9 + i * 4;
    ctx.save(); ctx.translate(x, y); ctx.rotate(a * 7 + i);
    ctx.fillStyle = todCol('#a07a54', P.v); ctx.beginPath(); ctx.moveTo(-r, -r * 0.4); ctx.lineTo(-r * 0.2, -r * 0.8); ctx.lineTo(r, -r * 0.3); ctx.lineTo(r * 0.6, r * 0.6); ctx.lineTo(-r * 0.7, r * 0.5); ctx.closePath(); ctx.fill();
    ctx.restore();
    if (age < ta) for (let j = 0; j < 5; j++) { const b = Math.max(0, a - j * 0.05), yy = sy + 0.5 * g * b * b; ctx.fillStyle = rgba(P.fx.dust, 0.5 * (1 - j / 5)); ctx.beginPath(); ctx.arc(sx + 26 * b + i * 6, yy - 8, 3 - j * 0.4, 0, TAU); ctx.fill(); }
    if (age > ta && age < ta + 1.4) { const q = (age - ta) / 1.4; K.puff(ctx, x, land - 14 - q * 20, 34 + q * 70, P.fx.dust, 0.55 * (1 - q), i, 0); }
  }
}
// dust trickling from the top and the cracks while the wall leans; more while it is set right; then it settles
function wallDust(ctx, c, t, P) {
  const f = P.fx, src = A.wall.src;
  const one = (rate, t0, t1, seed, a) => K.emit(t, { rate, life: 1.9, t0, t1, seed }, (k, age, u, r) => {
    const [cx, cy] = src[Math.floor(r(0) * src.length)], [sx, sy] = wallPt(cx + (r(4) - 0.5) * 24, cy, leanAt(t - age));
    const px = sx + (r(1) - 0.5) * 10 + age * (6 + r(2) * 18), py = sy + 0.5 * 620 * age * age * (0.5 + 0.5 * r(3));
    if (py > GB + 34) return;
    const [X, Y] = pt(c, px, py), rr = (1.6 + r(5) * 2.6) * c.z;
    ctx.fillStyle = rgba(f.dust, a * (1 - u)); ctx.beginPath(); ctx.arc(X, Y, rr, 0, TAU); ctx.fill();
    ctx.fillStyle = rgba(f.dust, 0.25 * a * (1 - u)); ctx.fillRect(X - rr * 0.4, Y - 14 * c.z * (0.4 + age), rr * 0.8, 14 * c.z * (0.4 + age));
  });
  ctx.save();
  one(9, 0, T.str1, 61, 0.9);
  one(18, T.str0, T.str1, 71, 0.95);
  ctx.restore();
  // a soft dust along the top and at the foot while it moves, settling after
  const d = hump(t, T.str0, T.str0 + 0.5, T.str1, T.str1 + 1.5);
  if (d > 0.01) {
    for (let j = 0; j < 5; j++) {
      const [tx, ty] = wallPt(WC.x0 + 40 + j * 80, WC.base - WALL.h + 10, leanAt(t)), [X, Y] = pt(c, tx, ty - 10 - 20 * Math.sin(t + j));
      K.puff(ctx, X, Y, (50 + 18 * j) * c.z, f.dust, 0.22 * d, j, t * 0.2);
      const [X2, Y2] = pt(c, WALL.x0 + 30 + j * 85, GB - 10 - 14 * Math.sin(t * 0.8 + j));
      K.puff(ctx, X2, Y2, (70 + 20 * j) * c.z, f.dust, 0.26 * d, j + 1, 0);
    }
  }
}

// ------------------------------------------------------------------ per frame: windows, doors, wind
function windows(ctx, t, P) {
  const f = P.fx, bar = todCol('#6a4a2e', P.v), dark = todCol('#24160e', P.v);
  HOUSES.forEach((hs, i) => hs.wins.forEach(([wx, hh], j) => {
    const x0 = wx - 25, y0 = GB - hh - 31, id = i * 7 + j, lit = K.rnd(id, 601) > 0.2;
    const la = lit ? f.lamp * (0.88 + 0.12 * Math.sin(t * (5 + 3 * K.rnd(id, 602)) + id) * Math.sin(t * 2.3 + j)) : 0;
    if (la > 0.02) {
      ctx.fillStyle = K.mix(dark, '#ffb860', la * 0.85); ctx.fillRect(x0, y0, 50, 62);
      K.glow(ctx, wx, y0 + 31, 80, '#ffb050', 0.32 * la, 'lighter');
    }
    ctx.fillStyle = bar; for (const k of [-1, 0, 1]) ctx.fillRect(wx + k * 13 - 2, y0, 4, 62); ctx.fillRect(x0, y0 + 27, 50, 4);
  }));
}
function backLamps(ctx, cb, t, P) {
  const f = P.fx;
  if (f.lamp <= 0.05) return;
  const a = inv(cb, -40, 0)[0], b = inv(cb, W + 40, 0)[0], y0 = 1000 - BACKB;
  for (const [i, [bx, by, lit]] of A.backWins.entries()) {
    if (!lit) continue;
    for (let k = Math.floor((a - bx) / 2600); k <= Math.ceil((b - bx) / 2600); k++) {
      const X = bx + k * 2600, Y = y0 + by, la = f.lamp * (0.85 + 0.15 * Math.sin(t * 3.1 + i * 1.7));
      ctx.fillStyle = rgba('#ffb05a', 0.85 * la); ctx.fillRect(X - 7, Y - 9, 14, 18);
      K.glow(ctx, X, Y, 40, '#ffa848', 0.3 * la, 'lighter');
    }
  }
}
// the three doors that open (the room inside, the man going in, the leaf), and the lamplight round shut doors at night
function doors(ctx, t, c, P, vil) {
  const f = P.fx, v = P.v;
  for (let i = 0; i < 3; i++) {
    const X = VIL[i].door, m = vil[i], open = m.open, x0 = X - DW / 2, y0 = GB - DHt;
    if (open > 0.01) {
      const warm = 0.35 + 0.5 * f.lamp;
      ctx.fillStyle = todCol('#140c08', v); ctx.fillRect(x0, y0, DW, DHt);
      const g = ctx.createRadialGradient(X + 16, y0 + DHt * 0.5, 4, X + 16, y0 + DHt * 0.5, DHt * 0.6);
      g.addColorStop(0, rgba('#ffb860', 0.42 * warm)); g.addColorStop(1, rgba('#ffb860', 0)); ctx.fillStyle = g; ctx.fillRect(x0, y0, DW, DHt);
      if (m.inside && !m.gone) { ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, DW, DHt + 10); ctx.clip(); ctx.setTransform(1, 0, 0, 1, 0, 0); man(ctx, c, m, P); ctx.restore(); }
    }
    // the leaf, hinged on the left, swinging inwards
    leafDyn(ctx, x0, y0, DW * (1 - 0.84 * open), DHt, open, v);
  }
  if (f.lamp > 0.05) for (const hs of HOUSES) {
    const i = VIL.findIndex((q) => q.door === hs.door);
    const shut = i < 0 ? 1 : 1 - pr(vil[i].open, 0, 0.05);
    leak(ctx, hs.door, f.lamp * shut * (0.85 + 0.15 * Math.sin(t * 2.7 + hs.door)));
  }
}
function leafDyn(ctx, x0, y0, w, h, open, v) {
  if (w < 1) return;
  const col = todCol(K.shade('#6e4428', -0.35 * open), v), dk = todCol(K.shade('#5a361e', -0.35 * open), v);
  ctx.fillStyle = col; ctx.fillRect(x0, y0, w, h);
  const n = Math.max(1, Math.round(w / 22));
  ctx.strokeStyle = rgba('#2a1608', 0.55); ctx.lineWidth = 2;
  for (let i = 1; i < n; i++) { ctx.beginPath(); ctx.moveTo(x0 + (w * i) / n, y0 + 2); ctx.lineTo(x0 + (w * i) / n, y0 + h - 2); ctx.stroke(); }
  ctx.fillStyle = dk; ctx.fillRect(x0, y0 + h * 0.18, w, 12); ctx.fillRect(x0, y0 + h * 0.72, w, 12);
  ctx.fillStyle = rgba(todCol('#d8b070', v), 0.7);
  for (const yy of [y0 + h * 0.18 + 6, y0 + h * 0.72 + 6]) for (let i = 0; i < n; i++) { ctx.beginPath(); ctx.arc(x0 + (w * (i + 0.5)) / n, yy, 2.2, 0, TAU); ctx.fill(); }
}
function leak(ctx, X, a) {
  if (a <= 0.02) return;
  const x0 = X - DW / 2;
  ctx.save(); ctx.strokeStyle = rgba('#ffc070', 0.85 * a); ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x0 + 3, GB - 2); ctx.lineTo(x0 + DW - 3, GB - 2); ctx.moveTo(x0 + DW - 1.5, GB - DHt + 5); ctx.lineTo(x0 + DW - 1.5, GB - 4); ctx.stroke(); ctx.restore();
  K.glow(ctx, X, GB + 6, 90, '#ffb050', 0.3 * a, 'lighter', 0.3);
}
// wind: soft dust drifting along the lane (stage-anchored, the nearest copy to the camera)
function windDust(ctx, c, t, P, a) {
  if (a <= 0.01) return;
  const span = 2600;
  for (let j = 0; j < 9; j++) {
    const sp = 70 + K.rnd(j, 91) * 90, xs = K.rnd(j, 92) * span + t * sp, xk = xs + span * Math.round((c.fx - xs) / span);
    const y = GB + 50 + K.rnd(j, 93) * 200, [X, Y] = pt(c, xk, y);
    K.puff(ctx, X, Y - 26 * c.z, (70 + K.rnd(j, 94) * 90) * c.z, P.fx.dust, a * (0.1 + 0.07 * Math.sin(t * 1.3 + j)), j, 0);
  }
}

// ------------------------------------------------------------------ the lane set (each draws the whole frame)
function laneSet(ctx, t, c, v, o = {}) {
  const P = pal(v), f = P.fx, cS = par(c, 0.12), hy = pt(cS, 0, HYB)[1], ox = (c.fx - 540) * c.z;
  const vil = o.vil || vilAll(t);
  reset(ctx);
  skyV(ctx, v, { y: hy + 110 - 1400, drift: ox * 0.03 + t * 5 });
  nightSky(ctx, t, P, hy, { moonX: 250 - ox * 0.015, moonY: 300 });
  { const ch = par(c, 0.05); ctx.save(); setCam(ctx, ch); tile(ctx, A.hills, v, -400, HYB - A.hills.height + 6, ch); ctx.restore(); }
  hazeBand(ctx, hy, 34, f.haze, 0.45);
  birds(ctx, t, { n: 5, y: hy - 560, seed: 9, ox: ox * 0.25, a: f.bird, col: '#3a3044', sp0: 50 });
  { const cb = par(c, 0.62); ctx.save(); setCam(ctx, cb); tile(ctx, A.back, v, 0, 1000 - BACKB, cb); backLamps(ctx, cb, t, P); ctx.restore(); }
  ctx.save(); setCam(ctx, c);
  tile(ctx, A.lane, v, 0, GB - 14, c);
  const [xa, xb] = [inv(c, -300, 0)[0], inv(c, W + 300, 0)[0]];
  for (const [px, ph, pl, sd] of OUTP) if (px > xa - 200 && px < xb + 200) palm(ctx, px, GB - 30, ph, pl, t, sd, v);
  if (xa < 120) dv(ctx, A.out, v, OUTX0, GB - OUTB);
  dv(ctx, A.row, v, RX0, GB - RB);
  windows(ctx, t, P);
  doors(ctx, t, c, P, vil);
  ctx.restore();
  wallDraw(ctx, c, t, P, leanAt(t));
  ctx.save(); setCam(ctx, c); rubble(ctx, P); chunks(ctx, t, P);
  if (o.prints) o.prints(ctx, P);
  ctx.restore();
  wallDust(ctx, c, t, P);
  // the villagers outside their doors and the two lights, by depth
  const list = [];
  vil.forEach((m) => { if (!m.inside) list.push([m.y, () => man(ctx, c, m, P)]); });
  if (o.figs) for (const e of o.figs(P)) list.push(e);
  list.sort((a, b) => a[0] - b[0]).forEach((e) => e[1]());
  if (o.motes) K.motes(ctx, t, { n: 30, y0: 500, y1: 1250, col: f.dust, a: o.motes, r: [1.2, 3], rise: 10, seed: 23 });
  windDust(ctx, c, t, P, o.wind ?? 0.6);
  tufts(ctx, t, par(c, 1.35), P, { y: 1330, seed: 41, wind: o.gust ?? 1 });
  reset(ctx);
}

// ================================================================== SET A: the road to the village (perspective, metres)
const view = (o) => ({ F: 1000, hz: 905, hc: 1.6, cx: 540, camX: 0.4, camD: 0, ...o });
function P3(v, X, Dd, up = 0) { const d = Math.max(0.3, Dd - v.camD), k = v.F / d; return [v.cx + (X - v.camX) * k, v.hz + (v.hc - up) * k, k]; }
const DV = 24, VPPM = 30, VX0 = -27, VB = 580;           // the village canvas: depth, px per metre, world X of its left edge, base row
const WA = { X: 6.0, D: DV - 0.5, k: 1.22 };              // the wall seen from the road (its left end, its scale)
const roadX = (Dd) => 0.5 + 1.6 * Math.sin(Dd * 0.15 + 0.4) * cl(1 - Dd / DV);
function paintVillage() {
  const w = 1750, h = 640, [c, x] = K.mk(w, h), wins = [], day = tod('day');
  // palms behind the houses
  for (let i = 0; i < 22; i++) {
    const px = 30 + K.rnd(i, 901) * (w - 60);
    if (px > 960 && px < 1140) continue;
    palm(x, px, VB - 40 - K.rnd(i, 902) * 20, 200 + K.rnd(i, 903) * 120, (K.rnd(i, 904) - 0.5) * 40, 0, i * 5, day, 0.6, 0);
  }
  const box = (bx, bw, bh, col, base, front) => {
    const by = base - bh;
    x.fillStyle = col; x.fillRect(bx, by, bw, bh + 4);
    x.save(); x.beginPath(); x.rect(bx, by, bw, bh + 4); x.clip();
    for (let k = 0; k < (bw * bh) / 120; k++) K.dab(x, bx + K.rnd(k, 911 + bx) * bw, by + K.rnd(k, 912 + bx) * bh, 8 + K.rnd(k, 913) * 26, 2 + K.rnd(k, 914) * 3, 0, K.shade(col, (K.rnd(k, 915) - 0.5) * 0.16), 0.3, k, 3);
    const gl = x.createLinearGradient(bx, 0, bx + bw, 0); gl.addColorStop(0, 'rgba(255,236,206,0.16)'); gl.addColorStop(0.3, 'rgba(255,236,206,0)'); gl.addColorStop(0.75, 'rgba(30,18,10,0)'); gl.addColorStop(1, 'rgba(30,18,10,0.28)');
    x.fillStyle = gl; x.fillRect(bx, by, bw, bh + 4);
    x.fillStyle = 'rgba(40,24,14,0.25)'; x.fillRect(bx, by, bw, 6);
    x.restore();
    x.fillStyle = K.shade(col, -0.04); for (let px = bx + 4; px < bx + bw - 10; px += 20) x.fillRect(px, by - 6, 10, 7);
    if (front) {
      if (bw > 120) { const dx = bx + bw * (0.3 + 0.4 * K.rnd(bx, 916)); x.fillStyle = '#2a1a10'; x.fillRect(dx - 13, base - 54, 26, 54); x.fillStyle = '#4e3220'; x.fillRect(dx - 17, base - 58, 34, 5); }
      const nw = bw > 150 ? 2 : 1;
      for (let j = 0; j < nw; j++) { const wx = bx + bw * (nw === 1 ? 0.5 : 0.22 + 0.56 * j), wy = by + bh * 0.38; x.fillStyle = '#2a1a10'; x.fillRect(wx - 7, wy - 9, 14, 18); wins.push([wx, wy, K.rnd(bx + j, 917) > 0.25]); }
    }
  };
  // houses behind (higher ground, hazier)
  let X = 20, i = 0;
  while (X < w - 40) {
    const bw = 90 + K.rnd(i, 921) * 140, bh = 80 + K.rnd(i, 922) * 70;
    box(X, bw, bh, K.mix('#d8bc9a', '#e2caa8', K.rnd(i, 923)), VB - 26, false);
    X += bw * (0.75 + 0.2 * K.rnd(i, 924)); i++;
  }
  // the front row (a gap for the road at the gate, and the empty lot where the wall stands)
  X = 40; i = 0;
  while (X < w - 60) {
    if (X > 740 && X < 880) { X = 882; continue; }
    if (X > 950 && X < 1140) { X = 1142; continue; }
    let bw = 110 + K.rnd(i, 931) * 130;
    if (X < 740) bw = Math.min(bw, 740 - X); else if (X < 950) bw = Math.min(bw, 950 - X);
    const near = X > 860 && X < 1300, bh = near ? 80 + K.rnd(i, 932) * 18 : 92 + K.rnd(i, 933) * 46;
    box(X, bw, bh, K.mix('#cfa070', '#d8ae80', K.rnd(i, 934)), VB, true);
    X += bw; i++;
  }
  const g = x.createLinearGradient(0, VB - 6, 0, VB + 30); g.addColorStop(0, 'rgba(120,90,60,0.4)'); g.addColorStop(1, 'rgba(120,90,60,0)');
  x.fillStyle = g; x.fillRect(0, VB - 6, w, 40);
  return { c, wins };
}
// the plain (a painted perspective texture under the horizon)
function paintPlain() {
  const w = W + 240, h = H - 880 + 200, [c, x] = K.mk(w, h);
  const st = [[0, '#c8ac8a'], [0.06, '#caa87c'], [0.4, '#c09a6c'], [1, '#a88258']];
  const g = x.createLinearGradient(0, 0, 0, h); for (const [u, col] of st) g.addColorStop(u, col); x.fillStyle = g; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) {
    const vv = Math.pow(K.rnd(i, 701), 1.5), py = vv * h, s = 0.05 + vv * 1.3, px = K.rnd(i, 702) * w;
    K.dab(x, px, py, (40 + K.rnd(i, 703) * 120) * s, (3 + K.rnd(i, 704) * 8) * s, (K.rnd(i, 705) - 0.5) * 0.08, K.shade(K.stopsAt(st, vv), (K.rnd(i, 706) - 0.5) * 0.16), 0.3, i, 3);
  }
  for (let i = 0; i < 520; i++) {
    const vv = Math.pow(K.rnd(i, 711), 1.4), py = vv * h, s = 0.06 + vv * 1.2, px = K.rnd(i, 712) * w;
    K.dab(x, px, py, (30 + K.rnd(i, 713) * 80) * s, (2 + K.rnd(i, 714) * 5) * s, 0, K.mix('#8a8650', '#a89a5a', K.rnd(i, 715)), 0.28, i + 9000, 3);
  }
  return c;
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
// stones, dry tufts and bushes on the plain (world-placed, drawn far to near)
function makeItems() {
  const out = [];
  for (let i = 0; i < 300; i++) {
    const X = (K.rnd(i, 951) - 0.5) * 64, Dd = 1.6 + Math.pow(K.rnd(i, 952), 0.85) * 44, r = K.rnd(i, 953);
    const type = r < 0.45 ? 'stone' : r < 0.82 ? 'tuft' : 'bush';
    if (type !== 'stone' && Math.abs(X - roadX(Dd)) < 2.4) continue;
    if (Dd > DV - 3 && Dd < DV + 2 && X > -28 && X < 32) continue;
    out.push({ X, Dd, type, s: 0.5 + K.rnd(i, 954), i });
  }
  return out.sort((a, b) => b.Dd - a.Dd);
}
function items(ctx, v, t, P, dMin, dMax) {
  const stone = todCol('#9a8a78', P.v), g1 = todCol('#8a8048', P.v), g2 = todCol('#b0a462', P.v), bush = todCol('#5e6236', P.v), bush2 = todCol('#7e7a40', P.v);
  for (const it of A.items) {
    if (it.Dd <= dMin || it.Dd > dMax || it.Dd < v.camD + 1) continue;
    const [x, y, k] = P3(v, it.X, it.Dd);
    if (x < -150 || x > W + 150) continue;
    if (it.type === 'stone') {
      const r = 0.16 * it.s * k;
      ctx.fillStyle = stone; ctx.beginPath(); ctx.ellipse(x, y - r * 0.3, r, r * 0.5, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.beginPath(); ctx.ellipse(x - r * 0.3, y - r * 0.5, r * 0.4, r * 0.18, 0, 0, TAU); ctx.fill();
    } else if (it.type === 'tuft') {
      const hh = 0.45 * it.s * k;
      ctx.lineCap = 'round';
      for (let j = 0; j < 7; j++) {
        const lean = (j - 3) * 0.14 + 0.14 * Math.sin(t * 1.4 + it.i + j * 0.4);
        ctx.strokeStyle = j % 3 ? g1 : g2; ctx.lineWidth = Math.max(1, 0.03 * k);
        ctx.beginPath(); ctx.moveTo(x + (j - 3) * 0.03 * k, y); ctx.quadraticCurveTo(x + (j - 3) * 0.03 * k + lean * hh * 0.3, y - hh * 0.6, x + (j - 3) * 0.03 * k + lean * hh, y - hh); ctx.stroke();
      }
    } else {
      const r = 0.5 * it.s * k;
      for (let j = 0; j < 8; j++) { ctx.fillStyle = j % 2 ? bush : bush2; ctx.beginPath(); ctx.ellipse(x + (K.rnd(j, it.i + 961) - 0.5) * r * 1.6 + Math.sin(t * 1.1 + j) * r * 0.03, y - K.rnd(j, it.i + 962) * r * 0.9 - r * 0.2, r * 0.5, r * 0.32, 0, 0, TAU); ctx.fill(); }
    }
  }
}
function road(ctx, v, t, P, o) {
  const f = P.fx, d0 = Math.max(v.camD + 1.0, 1.2), N = 48, L = [], R = [];
  for (let i = 0; i <= N; i++) {
    const Dd = d0 + (DV - d0) * Math.pow(i / N, 1.6), X = roadX(Dd), hw = 1.35;
    L.push(P3(v, X - hw, Dd)); R.push(P3(v, X + hw, Dd));
  }
  ctx.save();
  ctx.fillStyle = rgba(todCol('#e6cca2', P.v), 0.7); ctx.beginPath(); L.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); for (let i = R.length - 1; i >= 0; i--) ctx.lineTo(R[i][0], R[i][1]); ctx.closePath(); ctx.fill();
  // soft darker edges and two worn ruts (strips on the ground)
  const strip = (o0, o1, col) => {
    ctx.fillStyle = col; ctx.beginPath();
    for (let i = 0; i <= N; i++) { const Dd = d0 + (DV - d0) * Math.pow(i / N, 1.6), q = P3(v, roadX(Dd) + o0, Dd); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }
    for (let i = N; i >= 0; i--) { const Dd = d0 + (DV - d0) * Math.pow(i / N, 1.6), q = P3(v, roadX(Dd) + o1, Dd); ctx.lineTo(q[0], q[1]); }
    ctx.closePath(); ctx.fill();
  };
  strip(-1.35, -1.2, rgba(f.print, 0.12)); strip(1.2, 1.35, rgba(f.print, 0.12));
  strip(-0.78, -0.6, rgba(f.print, 0.08)); strip(0.6, 0.78, rgba(f.print, 0.08));
  ctx.restore();
  if (o.walkers) {
    // their footprints up the road, behind them
    for (const [who, lat] of [['K', 0.85], ['M', -0.55]]) {
      const Dw = coverD(who, t);
      for (let Dd = Dw - 0.5; Dd > Math.max(d0, 3.2); Dd -= 0.7) {
        const kk = Math.round((Dw - Dd) / 0.7), [x, y, k] = P3(v, roadX(Dd) + lat + (kk % 2 ? 0.1 : -0.1), Dd);
        print(ctx, x, y, k * 0.006, 0.8, P);
      }
    }
  }
}
function village(ctx, v, t, P, lean) {
  const f = P.fx, [x0, yb, k] = P3(v, VX0, DV, 0), s = k / VPPM;
  dv(ctx, A.vil.c, P.v, x0, yb - VB * s, A.vil.c.width * s, A.vil.c.height * s);
  if (f.lamp > 0.05) for (const [i, [wx, wy, lit]] of A.vil.wins.entries()) {
    if (!lit) continue;
    const X = x0 + wx * s, Y = yb - (VB - wy) * s, la = f.lamp * (0.85 + 0.15 * Math.sin(t * 2.9 + i * 1.3));
    ctx.fillStyle = rgba('#ffb45a', 0.9 * la); ctx.fillRect(X - 7 * s, Y - 9 * s, 14 * s, 18 * s);
    K.glow(ctx, X, Y, 34 * s, '#ffa848', 0.35 * la, 'lighter');
  }
  // the wall (the same canvas as in the lane), leaning or upright
  const [wx, wy, kw] = P3(v, WA.X, WA.D, 0), sw = (kw / 131) * WA.k, kk = -Math.tan(lean);
  ctx.save(); ctx.transform(1, 0, kk, 1, -kk * wy, 0);
  dv(ctx, A.wall.c, P.v, wx - WC.x0 * sw, wy - WC.base * sw, WC.w * sw, WC.h * sw);
  ctx.restore();
}
// the two walk up the road towards the village (cover): their depth (m) at t
const coverD = (who, t) => (who === 'K' ? 9.6 : 7.8) + 0.85 * t;
function coverWalkers(ctx, v, t, P) {
  for (const [who, lat] of [['K', 0.85], ['M', -0.55]]) {
    const Dd = coverD(who, t), [x, y, k] = P3(v, roadX(Dd) + lat, Dd);
    drop(ctx, who, x, y, k * 0.0095, t, { ph: (t + (who === 'K' ? 0.3 : 0)) / 0.55, hop: 0.7 });
  }
}
// tall dry grass framing the two bottom corners, close to the lens (as mk_p1's cover)
function fgGrass(ctx, t, P) {
  const c1 = todCol('#4e4a30', P.v), c2 = todCol('#7a6e3e', P.v);
  ctx.save(); ctx.lineCap = 'round';
  for (const [bx, by, sd, dir] of [[-10, 1950, 71, 1], [1090, 1960, 72, -1]]) {
    for (let k = 0; k < 12; k++) {
      const l = 220 + K.rnd(k, sd) * 220, lean = dir * (0.2 + 0.5 * K.rnd(k, sd + 1)) + 0.06 * Math.sin(t * 1.2 + k * 0.7 + sd), dx = (k - 6) * 9;
      blade(ctx, bx + dx, by, bx + dx + lean * l * 0.3, by - l * 0.6, bx + dx + lean * l, by - l, 7 + K.rnd(k, sd + 2) * 7, k % 3 ? c1 : c2);
    }
  }
  ctx.restore();
}
function roadSet(ctx, t, cam, v, o = {}) {
  const P = pal(v), f = P.fx, hz = cam.hz;
  reset(ctx);
  skyV(ctx, v, { y: hz + 120 - 1400, drift: t * 5 });
  nightSky(ctx, t, P, hz, { moonX: 220, moonY: 470 });
  if (f.glowA > 0.01) K.glow(ctx, 240, hz - 10, 640, f.glow, f.glowA, 'lighter', 0.32);
  dv(ctx, A.hills, v, -270 - cam.camX * 4, hz - A.hills.height + 10);
  hazeBand(ctx, hz, 30, f.haze, 0.5);
  dv(ctx, A.plain, v, -120, hz - 2, A.plain.width, A.plain.height * (1 + cam.camD * 0.035));
  road(ctx, cam, t, P, o);
  items(ctx, cam, t, P, DV, 999);
  village(ctx, cam, t, P, o.lean ?? 0);
  items(ctx, cam, t, P, 0, DV);
  if (o.walkers) coverWalkers(ctx, cam, t, P);
  if (o.motes) K.motes(ctx, t, { n: 26, y0: 820, y1: 1300, col: f.dust, a: o.motes, r: [1.2, 3], rise: 8, seed: 29 });
  fgGrass(ctx, t, P);
  reset(ctx);
}

// ================================================================== the shots
// cover: the village at the end of the road, golden evening; the two walk up the road towards it (calm sky for the title)
function sCover(ctx, t) {
  roadSet(ctx, t, view({ camD: lerp(0, 1.1, pr(t, 0, 4.6)) }), tod('gold'), { walkers: true, lean: WALL.lean, motes: 0.35 });
}
// 18:77 «فذهب موسى والخضر حتى أتيا أهل قرية»: along the road outside the village (al-Khidr ahead, Musa following him)
const RD = { v: 150, step: 70 };
function sRoad(ctx, t) {
  const k = walker(t, { t0: 1.2, x0: -1640, v: RD.v, step: RD.step }), m = walker(t, { t0: 1.4, x0: -1750, v: RD.v, step: RD.step });
  const u = pr(t, T.hook - 0.3, T.arrive + 0.3);
  const c = C(k.x - 60 + 460 * io(u), lerp(1000, 992, u), lerp(1.06, 1.12, io(u)));
  laneSet(ctx, t, c, todG(t), {
    motes: 0.3,
    prints: (x, P) => { printsOf(x, k, GK, 0.92, P, { kFrom: -40 }); printsOf(x, m, GM, 0.95, P, { kFrom: -40 }); },
    figs: () => [
      [GK, () => drop(ctx, 'K', ...pt(c, k.x, GK), 0.93 * c.z, t, { ph: k.ph, hop: k.hop, dir: 1 })],
      [GM, () => drop(ctx, 'M', ...pt(c, m.x, GM), 0.96 * c.z, t, { ph: m.ph, hop: m.hop, dir: 1 })],
    ],
  });
}
// they arrive at the first door (al-Khidr at AR.k, Musa at AR.m)
const AR = { k: 236, m: 126 };
function arrivePose(t) {
  const tA = T.c[1] + 0.95;
  const k = walker(t, { t0: tA - 3.2, t1: tA, x0: arriveX0(AR.k, 150, tA - 3.2, tA), v: 150, step: 70 });
  const m = walker(t, { t0: tA - 3.0, t1: tA + 0.2, x0: arriveX0(AR.m, 150, tA - 3.0, tA + 0.2), v: 150, step: 70 });
  return { k, m, tA };
}
// the two at the first door: they ask (lean towards him), then stand; after the doors shut they sink a little (tired, hungry)
function arriveFigs(c, t, st) {
  const ask = hump(t, st.tA + 0.1, st.tA + 0.5, T.c[2] - 0.1, T.c[2] + 0.4), tired = hump(t, T.lane + 1.2, T.lane + 1.7, T.c[3] + 0.4, T.c[3] + 0.9);
  const s = 0.93 * c.z, s2 = 0.96 * c.z;
  return [
    [GK, () => drop(c.ctx, 'K', ...pt(c, st.k.x, GK), s, t, { ph: st.k.hop > 0 ? st.k.ph : null, hop: st.k.hop, dir: 1, lean: 0.06 * ask, lift: 0.6 * talk(t, st.tA + 0.3, T.c[2] - 0.1, s, 1.3), sit: 0.3 * tired })],
    [GM, () => drop(c.ctx, 'M', ...pt(c, st.m.x, GM), s2, t, { ph: st.m.hop > 0 ? st.m.ph : null, hop: st.m.hop, dir: 1, lean: 0.06 * ask, lift: 0.6 * talk(t, st.tA + 0.65, T.c[2] - 0.1, s2, 1.5), sit: 0.3 * tired })],
  ];
}
function arriveShot(ctx, t, c) {
  const st = arrivePose(t);
  c.ctx = ctx;
  laneSet(ctx, t, c, todG(t), {
    motes: 0.25 * (1 - pr(t, T.lane, T.c[3])),
    prints: (x, P) => { printsOf(x, st.k, GK, 0.92, P, { kFrom: -60 }); printsOf(x, st.m, GM, 0.95, P, { kFrom: -60 }); },
    figs: () => arriveFigs(c, t, st),
  });
}
// 18:77 «فطلبا منهم طعاما على سبيل الضيافة»: into the lane, to the first villager at his door
function sArrive(ctx, t) {
  arriveShot(ctx, t, camK(t, [[T.arrive - 0.3, C(40, 992, 1.04)], [T.c[1] + 1.1, C(300, 990, 1.08)], [T.c[2], C(330, 986, 1.14)]]));
}
// «فامتنع أهل القرية عن ضيافتهما»: closer; he shakes his head, goes in, his door closes
function sRefuse(ctx, t) {
  arriveShot(ctx, t, camK(t, [[T.c[2] - 0.1, C(300, 1010, 1.42)], [T.lane + 0.3, C(325, 1004, 1.5)]]));
}
// the other two go in and shut their doors; the camera pulls back: the two lights alone in the lane, the day going
function sLane(ctx, t) {
  arriveShot(ctx, t, camK(t, [[T.lane - 0.2, C(1060, 995, 1.06)], [T.lane + 0.75, C(1030, 990, 1.02)], [T.c[3] + 0.4, C(570, 975, 0.8)], [T.wallCut + 0.4, C(560, 972, 0.78)]]));
}
// 18:77 «فوجدا فيها حائطا مائلا يوشك أن يسقط»: they come to the wall; crane up it to the leaning top
const WK = { k: 2430, m: 2318 };
function wallPose(t) {
  const tA = T.c[3] + 1.85;
  const k = walker(t, { t0: tA - 2.6, t1: tA, x0: arriveX0(WK.k, 140, tA - 2.6, tA), v: 140, step: 68 });
  const m = walker(t, { t0: tA - 2.4, t1: tA + 0.2, x0: arriveX0(WK.m, 140, tA - 2.4, tA + 0.2), v: 140, step: 68 });
  return { k, m, tA };
}
function sWall(ctx, t) {
  const st = wallPose(t), t0 = T.c[3];
  const c = camK(t, [[t0 + 0.5, C(2470, 1010, 1.12)], [st.tA - 0.1, C(2540, 930, 1.16)], [T.c[4] - 0.3, C(2770, 470, 2.0)], [T.c[4] + 0.4, C(2775, 462, 2.02)]]);
  const look = ss(t, st.tA + 0.1, st.tA + 0.6);
  laneSet(ctx, t, c, todG(t), {
    prints: (x, P) => { printsOf(x, st.k, GK, 0.92, P, { kFrom: -40 }); printsOf(x, st.m, GM, 0.95, P, { kFrom: -40 }); },
    figs: () => [
      [GK, () => drop(ctx, 'K', ...pt(c, st.k.x, GK), 0.93 * c.z, t, { ph: st.k.hop > 0 ? st.k.ph : null, hop: st.k.hop, dir: 1, lean: -0.07 * look })],
      [GM, () => drop(ctx, 'M', ...pt(c, st.m.x, GM), 0.96 * c.z, t, { ph: st.m.hop > 0 ? st.m.ph : null, hop: st.m.hop, dir: 1, lean: -0.08 * look })],
    ],
  });
}
// «فعدل الخضر ميله حتى صار مستويا»: al-Khidr's light goes to the wall and rises along it; the wall straightens, the dust settles
function khidrAtWall(t) {
  const t0 = T.c[4], tG0 = t0 + 0.05, tG1 = t0 + 0.75, tR0 = t0 + 0.8, tR1 = T.str1 - 0.25, tD0 = T.str1 + 0.15, tD1 = T.str1 + 0.9;
  const g = ss(t, tG0, tG1), up = ss(t, tR0, tR1) * (1 - ss(t, tD0, tD1)), L = 380 * up;
  const xb = lerp(WK.k, 2640, g), xu = xb + Math.tan(leanAt(t)) * (L + 70) * pr(up, 0, 0.05);
  return { xb, xu, L, up, walk: hump(t, tG0, tG0 + 0.15, tG1 - 0.15, tG1), ph: (t - tG0) / 0.42 };
}
function sStraight(ctx, t) {
  const t0 = T.c[4];
  const c = camK(t, [[t0 - 0.35, C(2600, 925, 0.88)], [T.c[6] + 0.3, C(2615, 930, 0.96)]]);
  const kh = khidrAtWall(t);
  laneSet(ctx, t, c, todG(t), {
    prints: (x, P) => { const st = wallPose(t); printsOf(x, st.k, GK, 0.92, P, { kFrom: -40 }); printsOf(x, st.m, GM, 0.95, P, { kFrom: -40 }); },
    figs: () => [
      [GM, () => drop(ctx, 'M', ...pt(c, WK.m, GM), 0.96 * c.z, t, { lean: 0.04 * ss(t, t0, t0 + 0.5) - 0.1 * kh.up })],
      [GK, () => { const [X, Y] = pt(c, kh.xu, GK), [Xb] = pt(c, kh.xb, GK); drop(ctx, 'K', X, Y, 0.93 * c.z, t, { ph: kh.walk > 0.01 ? kh.ph : null, hop: kh.walk, dir: 1, lift: kh.L * c.z, shx: X - Xb }); }],
    ],
  });
}
// «قال له موسى: لو شئت لأخذت على هذا العمل أجرا»: by the upright wall, Musa's light turns to al-Khidr
const RM = { k: 2600, m0: 2392, m1: 2446 };
function sRemark(ctx, t) {
  const t0 = T.c[6];
  const c = camK(t, [[t0 - 0.3, C(2480, 1005, 1.28)], [T.doors + 0.3, C(2490, 1000, 1.36)]]);
  const tu = pr(t, t0 + 0.1, t0 + 0.6), mx = lerp(RM.m0, RM.m1, ss(t, t0 + 0.5, t0 + 1.3)), s = 0.96 * c.z;
  const point = ss(t, T.c[8] - 0.1, T.c[8] + 0.45);
  laneSet(ctx, t, c, todG(t), {
    prints: (x, P) => { const st = wallPose(t); printsOf(x, st.k, GK, 0.92, P, { kFrom: -40 }); printsOf(x, st.m, GM, 0.95, P, { kFrom: -40 }); },
    figs: () => [
      [GK, () => drop(ctx, 'K', ...pt(c, RM.k, GK), 0.93 * c.z, t, { lean: -0.03 * ss(t, T.c[7], T.c[7] + 0.5) })],
      [GM, () => drop(ctx, 'M', ...pt(c, mx, GM), s, t, { sx: turnSx(tu), lift: turnLift(tu, s) + talk(t, T.c[7], T.doors + 0.3, s, 1.6), lean: 0.05 * hump(t, T.c[7], T.c[7] + 0.4, T.c[8] - 0.3, T.c[8]) - 0.08 * point })],
    ],
  });
}
// «تصرفه في تحصيل طعامنا حيث لم يضيفونا»: back along the lane: the shut doors, the lamps behind them
function sDoors(ctx, t) {
  const c = camK(t, [[T.doors - 0.3, C(1420, 985, 1.04)], [T.c[9] + 0.6, C(560, 978, 1.04)], [T.rec + 0.5, C(500, 975, 1.08)]]);
  laneSet(ctx, t, c, todG(t), {
    wind: 0.75,
    prints: (x, P) => {
      const a = arrivePose(t), w = wallPose(t);
      printsOf(x, a.k, GK, 0.92, P, { kFrom: -60 }); printsOf(x, a.m, GM, 0.95, P, { kFrom: -60 });
      printsOf(x, w.k, GK, 0.92, P, { kFrom: -30 }); printsOf(x, w.m, GM, 0.95, P, { kFrom: -30 });
    },
  });
}
// 18:78 «قال هذا فراق بيني وبينك»: the two face each other by the upright wall under the first stars; wind
const PT = { k: 2600, m: 2440 };
function partFigs(ctx, c, t) {
  const w0 = T.w(0), s = 0.93 * c.z, s2 = 0.96 * c.z, tu = pr(t, w0 - 0.2, w0 + 0.3), bow = hump(t, T.w(11), T.w(11) + 0.5, T.out - 0.6, T.out);
  return [
    [GK, () => drop(ctx, 'K', ...pt(c, PT.k, GK), s, t, { sx: turnSx(tu), lift: turnLift(tu, s) + 0.55 * talk(t, w0 + 0.3, T.w(11) + 0.9, s, 1.3), lean: -0.03 })],
    [GM, () => drop(ctx, 'M', ...pt(c, PT.m, GM), s2, t, { lean: 0.03, sit: 0.35 * bow })],
  ];
}
function sPart(ctx, t) {
  const c = camK(t, [[T.rec - 0.4, C(2512, 1010, 1.42)], [T.wide + 0.5, C(2516, 1002, 1.5)]]);
  laneSet(ctx, t, c, todG(t), { wind: 0.9, gust: 1.5, figs: () => partFigs(ctx, c, t) });
}
// «سأنبئك بتأويل ما لم تستطع عليه صبرا»: a slow pull-back and crane up: the lane, the wall, the roofs, the stars
function sWide(ctx, t) {
  const c = camK(t, [[T.wide - 0.45, C(2505, 990, 1.12)], [T.out + 0.2, C(2400, 830, 0.7)]]);
  laneSet(ctx, t, c, todG(t), { wind: 0.9, gust: 1.5, figs: () => partFigs(ctx, c, t) });
}
// the end: the quiet village at night from the road, lamps in the windows, the wall upright
function sEnd(ctx, t) {
  roadSet(ctx, t, view({ camD: lerp(0.3, 1.6, pr(t, T.out - 1, T.dur)) }), tod('night'), { lean: 0 });
}

// ================================================================== timing + transitions
function times() {
  const tl = D.story.timeline, n = D.narration[0], q = D.quran[0];
  const nf = (f) => n.start + f * (n.end - n.start);
  Object.assign(T, { tl, n, q, w: (i) => q.words[Math.min(i, q.words.length - 1)].s, hook: K.card('hook').end, out: K.card('outro').start, dur: D.duration });
  // the narrator's clauses (pauses measured on the voice, as fractions of its length): أتيا أهل قرية | فطلبا | فامتنع | فوجدا |
  // فعدل | حتى صار مستويا | قال له موسى | لو شئت | تصرفه | حيث لم يضيفونا
  T.c = [0, 0.1417, 0.2689, 0.3834, 0.5212, 0.5905, 0.6614, 0.7168, 0.842, 0.9385].map(nf);
  T.rec = tl[1].start;
  T.arrive = T.c[1] - 0.25;
  T.lane = T.c[2] + 1.75;
  T.vr = [T.c[2] + 0.02, T.lane + 0.05, T.lane + 0.02];     // the three refusals
  T.str0 = T.c[4] + 0.95; T.str1 = T.c[4] + 2.6;             // the wall straightens
  T.chunk = [T.c[3] + 2.25, T.c[3] + 3.1];                   // crumbs of mud fall from the top
  T.wallCut = T.c[3] + 0.9;
  T.doors = T.c[8] + 0.75;
  T.wide = T.w(5) - 0.1;
}
function shots() {
  SH = [
    { t: 0, f: sCover },
    { t: T.hook + 0.15, f: sRoad, tr: 'dissolve', d: 0.8 },
    { t: T.arrive, f: sArrive, tr: 'dissolve', d: 0.6 },
    { t: T.c[2] - 0.05, f: sRefuse, tr: 'cut' },
    { t: T.lane, f: sLane, tr: 'whip', d: 0.4 },
    { t: T.wallCut, f: sWall, tr: 'dissolve', d: 0.7 },
    { t: T.c[4] - 0.1, f: sStraight, tr: 'dissolve', d: 0.5 },
    { t: T.c[6], f: sRemark, tr: 'dissolve', d: 0.5 },
    { t: T.doors, f: sDoors, tr: 'whip', d: 0.45, dir: -1 },
    { t: T.rec, f: sPart, tr: 'dissolve', d: 0.8 },
    { t: T.wide, f: sWide, tr: 'dissolve', d: 0.9 },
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
function paint() {
  A.sky = {};
  let sd = 3;
  for (const n in SKYP) {
    const P = SKYP[n];
    A.sky[n] = K.paintSky({ w: 1620, h: 1400, stops: P.stops, seed: (sd += 7), paint: 1, dabs: 1, jitter: 0.06, vary: 0.08,
      clouds: { y0: P.cl.y0, y1: P.cl.y1, cover: P.cl.cover, col: P.cl.col, lit: P.cl.lit, litBottom: P.cl.litBottom, sx: 520, sy: 90, alpha: 0.9 } });
  }
  A.hills = paintHills(1620, 120, 11, '#9aa2bc', '#b8b6c6', { top: 0.35, amp: 0.5 });
  A.row = paintRow();
  const bk = paintBack(); A.back = bk.c; A.backWins = bk.wins;
  A.lane = paintLane();
  A.out = paintOut();
  A.wall = paintWall();
  A.vil = paintVillage();
  A.plain = paintPlain();
  A.items = makeItems();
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
