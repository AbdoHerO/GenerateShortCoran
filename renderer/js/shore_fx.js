// Small things drawn in 2D on the 3D shore of Parts 1 and 2 (story3d.js films): the walkers' prints in the sand, sand blown
// by the wind, and the camera transitions (whip pan, dip cut, soft ripple into a memory). Pure functions of t.
const W = 1080, H = 1920;

// a graduated filter for a low sun outside the frame: the land on its side (1 right, -1 left) warmer, the far side deeper and cooler
export function lowSun(c, side = 1, { warm = '255,150,62', cool = '58,48,104', a = 0.55, b = 0.42 } = {}) {
  const x0 = side > 0 ? W : 0, x1 = W - x0; c.save(); c.filter = 'none'; c.globalAlpha = 1;
  let g = c.createRadialGradient(x0, H * 0.42, 0, x0, H * 0.42, W * 1.25); g.addColorStop(0, `rgba(${warm},${a})`); g.addColorStop(0.5, `rgba(${warm},${a * 0.32})`); g.addColorStop(1, `rgba(${warm},0)`); c.globalCompositeOperation = 'soft-light'; c.fillStyle = g; c.fillRect(0, 0, W, H);
  g = c.createRadialGradient(x1, H * 0.36, 0, x1, H * 0.36, W * 1.35); g.addColorStop(0, `rgba(${cool},${b})`); g.addColorStop(0.55, `rgba(${cool},${b * 0.36})`); g.addColorStop(1, `rgba(${cool},0)`); c.globalCompositeOperation = 'multiply'; c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore();
}
// the far water deeper than the sky above it: the horizon stays a clear line (for a sea in haze; nothing but water may cross it)
export function seaLine(c, api, { col = '74,46,92', a = 0.5, h = 190 } = {}) {
  const p = api.cam.p, f = api.cam.f, y = api.project([p[0] + f[0] * 1e4, p[1] + f[1] * 1e4, 0]).y, g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(0.35, `rgba(${col},${a * 0.5})`); g.addColorStop(1, `rgba(${col},0)`);
  c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = g; c.fillRect(0, y, W, h); c.restore();
}
// a walk between world points: pts = [[x, y], ...]; returns { len, at(d) -> { p: [x, y], a: heading } }
export function walkway(pts) {
  const seg = []; let len = 0;
  for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]); seg.push({ a, b, l, s: len }); len += l; }
  return { len, at(d) { const s = seg.find((q) => d <= q.s + q.l) || seg[seg.length - 1], u = (d - s.s) / s.l;   // straight on past both ends
    return { p: [s.a[0] + (s.b[0] - s.a[0]) * u, s.a[1] + (s.b[1] - s.a[1]) * u], a: Math.atan2(s.b[1] - s.a[1], s.b[0] - s.a[0]) }; } };
}
// prints along a walkway from distance d0 to d1 (metres): soft plain ovals, a little darker than the sand, no rim, no foot shape
export function prints(c, K, api, way, d0, d1, { step = 0.62, gap = 0.12, len = 0.27, wid = 0.115, seed = 0, a = 1, dark = '66,36,20' } = {}) {
  const st = api.set, id = api.id, n0 = Math.ceil(d0 / step), n1 = Math.floor(d1 / step);
  for (let i = n0; i <= n1; i++) {
    const { p, a: h } = way.at(i * step + 0.05 * (K.rnd(i, seed) - 0.5)), side = (i % 2 ? 1 : -1) * gap, f = [Math.cos(h), Math.sin(h)], r = [f[1], -f[0]];
    const ox = p[0] + r[0] * side, oy = p[1] + r[1] * side, oz = st.groundZ(id, ox, oy) + 0.01, q0 = st.project(api.cam, [ox, oy, oz]);
    if (q0.z < 1.2 || q0.x < -200 || q0.x > W + 200 || q0.y > H + 200) continue;
    const poly = (dx, dy, k) => { c.beginPath(); for (let j = 0; j < 14; j++) { const t = (j / 14) * Math.PI * 2, u = Math.cos(t) * len * 0.5 * k, v = Math.sin(t) * wid * 0.5 * k;
      const q = st.project(api.cam, [ox + dx + f[0] * u + r[0] * v, oy + dy + f[1] * u + r[1] * v, oz]); j ? c.lineTo(q.x, q.y) : c.moveTo(q.x, q.y); } c.closePath(); };
    const al = a * Math.min(1, 26 / q0.z) * Math.min(1, Math.max(0.35, (q0.z - 1.2) / 4.5)), fz = st.coc(q0.z, api.focus); c.save(); if (fz > 0.05) c.filter = `blur(${(7 * fz).toFixed(1)}px)`;
    for (const [k, q] of [[1.34, 0.10], [1.12, 0.12], [0.90, 0.13], [0.62, 0.12]]) { c.fillStyle = `rgba(${dark},${q * al})`; poly(0, 0, k); c.fill(); }     // a plain oval that fades at its edge
    c.restore();
  }
}
// sand running low over the ground: thin streaks in a box of the world around `at` [x, y], along the wind
export function drift(c, K, api, t, { at, wind = [1, 0.2], span = 16, wide = 14, n = 70, speed = 3.2, a = 0.30, col = '255,236,204', h = 0.35 } = {}) {
  const st = api.set, wl = Math.hypot(...wind), f = [wind[0] / wl, wind[1] / wl], r = [f[1], -f[0]]; c.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const v = speed * (0.6 + 0.8 * K.rnd(i, 1)), u = ((t * v + K.rnd(i, 2) * span) % span), s = (K.rnd(i, 3) - 0.5) * wide + 0.5 * Math.sin(t * 0.9 + i), z = 0.03 + h * K.rnd(i, 4) ** 2 * (0.6 + 0.4 * Math.sin(t * 2 + i));
    const x = at[0] + f[0] * (u - span / 2) + r[0] * s, y = at[1] + f[1] * (u - span / 2) + r[1] * s, gz = st.groundZ(api.id, x, y), l = 0.35 + 0.5 * K.rnd(i, 5);
    const p = st.project(api.cam, [x, y, gz + z]), q = st.project(api.cam, [x - f[0] * l, y - f[1] * l, gz + z * 0.8]); if (p.z < 1.5 || q.z < 1.5) continue;
    const e = Math.sin(Math.PI * u / span); c.strokeStyle = `rgba(${col},${a * e * (0.4 + 0.6 * K.rnd(i, 6))})`; c.lineWidth = Math.max(1, Math.min(7, p.k * 0.018)); c.beginPath(); c.moveTo(q.x, q.y); c.lineTo(p.x, p.y); c.stroke();
  }
}
// a veil of sand smoking off a crest: crest = world points [[x, y, z], ...] seen by the camera, wind on the screen = dir
export function plume(c, K, api, t, crest, { dir = 1, a = 0.35, len = 120, n = 46, col = '255,232,198', rise = 0.25 } = {}) {
  const P = crest.map((q) => api.project(q)); let L = 0; const S = P.slice(1).map((p, i) => { const l = Math.hypot(p.x - P[i].x, p.y - P[i].y); L += l; return { a: P[i], b: p, l, s: L - l }; });
  c.save(); c.filter = 'blur(5px)';
  for (let i = 0; i < n; i++) {
    const w = 0.35 + 0.3 * K.rnd(i, 21), age = (t * w + K.rnd(i, 22)) % 1, d = K.rnd(i, 23 + Math.floor(t * w + K.rnd(i, 22)) % 7) * L, s = S.find((q) => d <= q.s + q.l) || S[S.length - 1], u = (d - s.s) / s.l;
    const x = s.a.x + (s.b.x - s.a.x) * u + dir * len * age * (0.7 + 0.6 * K.rnd(i, 24)), y = s.a.y + (s.b.y - s.a.y) * u - rise * len * Math.sin(age * 2.2) + 6 * Math.sin(t * 3 + i), r = 8 + 26 * age;
    c.fillStyle = `rgba(${col},${a * Math.sin(Math.PI * Math.min(1, age * 1.15)) * 0.5})`; c.beginPath(); c.ellipse(x, y, r * 2.1, r * 0.55, -0.12 * dir, 0, 7); c.fill();
  }
  c.restore();
}

// soft puffs of sand thrown up behind a walker: at = world point of the light now, back = direction behind it
export function kick(c, K, api, t, at, back, { n = 14, a = 0.5, period = 0.604, off = 0, size = 0.16, col = '236,206,160' } = {}) {
  const st = api.set, r = [back[1], -back[0]]; c.save(); c.filter = 'blur(3px)';
  for (let i = 0; i < n * 2; i++) {
    const s = Math.floor((t - off) / period) - (i >= n ? 1 : 0), age = (t - off - s * period) / (period * 1.7); if (age < 0 || age > 1) continue;
    const q = K.rnd(i, s * 3 + 1), w = (K.rnd(i, s * 3 + 2) - 0.5) * 0.7, d = 0.10 + age * (0.5 + 0.9 * q), z = 0.05 + (0.55 * q) * Math.sin(Math.PI * Math.min(1, age * 1.1)) * 0.8;
    const x = at[0] + back[0] * d + r[0] * w * (0.3 + age), y = at[1] + back[1] * d + r[1] * w * (0.3 + age), p = st.project(api.cam, [x, y, st.groundZ(api.id, x, y) + z]); if (p.z < 1) continue;
    const R = p.k * size * (0.35 + 0.9 * age) * (0.5 + K.rnd(i, 9)); c.fillStyle = `rgba(${col},${a * (1 - age) ** 1.5 * 0.55})`; c.beginPath(); c.ellipse(p.x, p.y, R * 1.3, R * 0.8, 0, 0, 7); c.fill();
  }
  c.restore();
}
// shadows of clouds sliding over the land: big soft patches of the world
export function cloudShadows(c, K, api, t, { at = [0, 30], span = 90, n = 7, wind = [7, 1.5], size = 9, a = 0.26 } = {}) {
  const st = api.set; c.save(); c.globalCompositeOperation = 'multiply'; c.filter = 'blur(16px)';
  for (let i = 0; i < n; i++) {
    const x = at[0] - span / 2 + ((K.rnd(i, 31) * span + t * wind[0]) % span), y = at[1] + (K.rnd(i, 32) - 0.5) * span * 0.8 + t * wind[1] * 0.2; c.beginPath(); let ok = 0;
    for (let j = 0; j < 22; j++) { const h = (j / 22) * Math.PI * 2, r = size * (0.6 + 0.7 * K.rnd(i, 33)) * (1 + 0.35 * Math.sin(h * 3 + i) + 0.2 * Math.sin(h * 5 + 2 * i)), px = x + 1.6 * r * Math.cos(h), py = y + r * Math.sin(h);
      const q = st.project(api.cam, [px, py, st.groundZ(api.id, px, py)]); if (q.z < 1.5) { ok = -99; } ok++; j ? c.lineTo(q.x, q.y) : c.moveTo(q.x, q.y); }
    if (ok < 0) continue; const e = Math.min(1, (x - at[0] + span / 2) / 9, (at[0] + span / 2 - x) / 9); c.closePath(); c.fillStyle = `rgba(74,56,52,${a * e})`; c.fill();
  }
  c.restore();
}

// ordinary stars over a sky graded to night, fading towards the horizon (y1); k = how many are out (0..1)
export function stars(c, K, t, k = 1, { y1 = 560, n = 130 } = {}) {
  for (let i = 0; i < n; i++) { const y = y1 * K.rnd(i, 81) ** 1.2, x = W * K.rnd(i, 82) + t * 1.5, a = k * (0.25 + 0.75 * K.rnd(i, 83) ** 2) * (0.75 + 0.25 * Math.sin(t * (1.5 + 2 * K.rnd(i, 84)) + i)) * Math.min(1, (y1 - y) / 180), r = 0.8 + 1.7 * K.rnd(i, 85) ** 3;
    c.fillStyle = `rgba(226,234,255,${a})`; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
}

// ---- the basket (مكتل): a sprite of the 3D model (prop3d.py), 0.80 m wide, its foot at 78 % of the height
export async function loadProps(base = '../data/plates3d/coast_p1') {
  const get = async (u) => { const r = await fetch(`${base}/${u}`); if (!r.ok) throw new Error('missing ' + u); return r; }, im = async (u) => createImageBitmap(await (await get(u)).blob());
  const P = { fish: await im('basket_fish.png'), empty: await im('basket_empty.png'), leap: await (await get('leap/leap.json')).json() };
  P.frames = []; await Promise.all(P.leap.keep.map(async (i) => { P.frames[i] = await im(`leap/${String(i).padStart(3, '0')}.png`); })); return P;
}
// carried beside a light (an actor for a shot's cast): `side` metres right of it on the screen, `lift` metres above the ground
export const carried = (P, f, { full = 1, side = 0.82, lift = 0.34, t = 0, ahead = -0.12, w = 0.62, filter = '', shadow = 1 } = {}) => ({ ...f, spot: f.at ? f.spot : [f.spot[0] + ahead, f.spot[1] + side], draw(c, api) {
  const st = api.set, s = this, q0 = s.at ? [s.at[0] + api.cam.r[0] * side, s.at[1] + api.cam.r[1] * side] : st.spot(api.id, ...s.spot), g = [q0[0], q0[1], st.groundZ(api.id, q0[0], q0[1])], p = st.project(api.cam, g);
  if (p.z < 0.6) return; const bob = f.walk * 0.05 * Math.abs(Math.sin(t * 5.2 + f.seed + 0.35)), W0 = 0.80 * p.k * (w / 0.62), H0 = W0 * 560 / 640, y = p.y - (lift + bob) * p.k, z = st.coc(p.z, api.focus) * 9, im = full ? P.fish : P.empty;
  c.save(); c.globalAlpha = s.alpha; const k = Math.max(0.25, 1 - lift * 1.1) * shadow, r = 0.42 * p.k * (w / 0.62); c.save(); c.translate(p.x, p.y); c.scale(1, 0.30); const gr = c.createRadialGradient(0, 0, 0, 0, 0, r);
  gr.addColorStop(0, `rgba(44,26,10,${0.6 * k})`); gr.addColorStop(0.6, `rgba(44,26,10,${0.24 * k})`); gr.addColorStop(1, 'rgba(44,26,10,0)'); c.fillStyle = gr; c.fillRect(-r, -r, 2 * r, 2 * r); c.restore();
  c.filter = [z > 0.4 ? `blur(${z.toFixed(1)}px)` : '', filter].join(' ').trim() || 'none'; c.translate(p.x, y); c.rotate(0.03 * f.walk * Math.sin(t * 5.2 + f.seed)); c.imageSmoothingQuality = 'high'; c.drawImage(im, -W0 / 2, -H0 * 0.785, W0, H0); c.restore(); } });

// ---- the fish, frame by frame (leap3d.py): i = frame number (whole or not); drawn where the camera sees its world place now
export function fishFrame(c, api, P, i, filter = 'saturate(1.12) contrast(1.06) brightness(1.05)') {
  const L = P.leap; let n = Math.max(0, Math.min(L.n - 1, Math.round(i))); if (!P.frames[n]) n--; const f = L.frames[n], st = api.set, q = st.project(api.cam, f.p), s = q.k / f.k; c.save(); c.filter = filter;
  c.drawImage(P.frames[n], q.x + (f.box[0] - f.at[0]) * s, q.y + (f.box[1] - f.at[1]) * s, f.box[2] * s, f.box[3] * s); c.restore();
}
// water thrown up where it enters the sea (world point, s = seconds since it touched the water)
export function splash(c, K, api, s, at, { a = 1, size = 1, col = '226,240,244' } = {}) {
  if (s < 0 || s > 2.2) return; const st = api.set, P = (x, y, z) => st.project(api.cam, [at[0] + x * size, at[1] + y * size, z * size]), k0 = P(0, 0, 0).k * size; c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
  c.save(); c.filter = 'blur(2.5px)';
  for (let k = 0; k < 3; k++) { const u = (s - 0.20 * k) / 1.7; if (u <= 0 || u >= 1) continue; const r = 0.14 + 1.35 * u ** 0.7 * (1 - 0.2 * k); c.beginPath();                                       // soft rings of foam running out
    for (let j = 0; j <= 48; j++) { const h = (j / 48) * 6.2832, w = r * (1 + 0.06 * Math.sin(h * 3 + k * 2) + 0.04 * Math.sin(h * 7 + k)), q = P(Math.cos(h) * w, Math.sin(h) * w, 0.01); j ? c.lineTo(q.x, q.y) : c.moveTo(q.x, q.y); }
    c.strokeStyle = `rgba(${col},${a * 0.42 * (1 - u) ** 1.3})`; c.lineWidth = k0 * (0.045 - 0.022 * u); c.stroke(); }
  c.restore();
  const blob = (x, y, z, rx, ry, al) => { const q = P(x, y, z), R = q.k * size * rx, g = c.createRadialGradient(0, 0, 0, 0, 0, R); g.addColorStop(0, `rgba(${col},${al})`); g.addColorStop(0.55, `rgba(${col},${al * 0.45})`); g.addColorStop(1, `rgba(${col},0)`); c.save(); c.translate(q.x, q.y); c.scale(1, ry / rx); c.fillStyle = g; c.fillRect(-R, -R, 2 * R, 2 * R); c.restore(); };
  const u0 = Math.min(1, s / 1.1); blob(0, 0, 0.01, 0.30 + 0.45 * u0, 0.10 + 0.14 * u0, 0.42 * a * (1 - u0) ** 1.2);                                                          // foam lying on the water
  for (let i = 0; i < 230; i++) { const h = K.rnd(i, 51) * 6.2832, out = 0.20 + 0.85 * K.rnd(i, 52) ** 1.4, w = 0.7 + 1.9 * K.rnd(i, 53) ** 1.6, z = w * s - 4.9 * s * s; if (z < 0) continue;       // single drops on their arcs, thrown on in the direction of the leap
    const vx = Math.cos(h) * out - 0.42, vy = Math.sin(h) * out + 0.28, d0 = 0.10 * K.rnd(i, 56), dt = 0.012, q = P(Math.cos(h) * d0 + vx * s, Math.sin(h) * d0 + vy * s, z), b = P(Math.cos(h) * d0 + vx * (s - dt), Math.sin(h) * d0 + vy * (s - dt), z - (w - 9.8 * s) * dt);
    c.strokeStyle = `rgba(${col},${a * (0.30 + 0.50 * K.rnd(i, 55)) * Math.min(1, 1.5 - s)})`; c.lineWidth = Math.max(1, k0 * (0.006 + 0.016 * K.rnd(i, 54) ** 3)); c.beginPath(); c.moveTo(b.x, b.y); c.lineTo(q.x, q.y); c.stroke(); }
  c.restore();
}
// the fish's way in the sea: the fish slips off under the surface and the water stays open behind it for a short stretch (`long` metres):
// a soft, slightly curved hollow, as wide as the basket where the fish went in, narrowing, a little deeper blue than the sea around, with
// low round shoulders, lost in small ripples. Drawn on the sea of the shot (its waves go on through it). No hard edge, no glow.
// s = seconds since the fish is off.
const LAND = [-4.30, 24.20];                                               // leap3d.LAND
export function openWay(c, K, api, t, s, { foam = '236,246,250', deep = '62,138,180', long = 6.4, from = 54, to = 22, speed = 4.4, a = 1 } = {}) {
  if (s <= 0) return; const st = api.set, L = long, fish = 0.55 + speed * s * (1 - 0.10 * Math.min(2, s)), D = Math.min(L, Math.max(0.2, fish - 1.05));
  // its path: on in the direction of the leap (slantwise to the left, so that the trace lies flat on the water), then curving out to sea; degrees from +y
  const way = [], ds = 0.1; let px = LAND[0], py = LAND[1]; for (let i = 0; i <= (L + 3) / ds; i++) { const h = K.lerp(from, to, K.clamp(i * ds / L)) * Math.PI / 180, d = [-Math.sin(h), Math.cos(h)]; way.push([px, py, ...d]); px += d[0] * ds; py += d[1] * ds; }
  const on = (m, g = 0) => { const i = Math.max(0, Math.min(way.length - 1, Math.round(m / ds))), [x, y, dx, dy] = way[i], r = m - i * ds; return st.project(api.cam, [x + dx * r + dy * g, y + dy * r - dx * g, 0]); }, k0 = on(0).k;       // g = metres to its right (the far side)
  const noise = (x, k) => { const i = Math.floor(x), f = x - i, e = f * f * (3 - 2 * f); return K.rnd(i, k) * (1 - e) + K.rnd(i + 1, k) * e; }, n = 40, P = [];
  for (let i = 0; i <= n; i++) { const m = -0.30 + (D + 0.30) * i / n, u = K.clamp(m / L), h = (0.36 - 0.13 * u) * Math.min(1, (D - m) / 1.0 + 0.25) ** 0.5; P.push({ m, l: h * (0.82 + 0.36 * noise(m * 0.8 + t * 0.22, 91)), r: h * (0.82 + 0.36 * noise(m * 0.8 - t * 0.18, 95)), k: on(m).k }); }
  const e0 = on(-0.30), e1 = on(L), fall = [[0, 0], [0.10, 0.25], [0.26, 0.9], [0.40, 1], [0.62, 0.72], [0.82, 0.3], [1, 0]], fade = (rgb, al) => { const G = c.createLinearGradient(e0.x, e0.y, e1.x, e1.y); fall.forEach(([q, v]) => G.addColorStop(q, `rgba(${rgb},${v * al * a})`)); return G; };
  const strip = (f, g, style, blur, op) => { c.save(); c.globalCompositeOperation = op; c.filter = `blur(${(blur * k0).toFixed(1)}px)`; c.fillStyle = style; c.beginPath(); P.forEach((p, i) => { const q = on(p.m, f(p)); i ? c.lineTo(q.x, q.y) : c.moveTo(q.x, q.y); }); for (let i = n; i >= 0; i--) { const q = on(P[i].m, g(P[i])); c.lineTo(q.x, q.y); } c.closePath(); c.fill(); c.restore(); };
  strip((p) => -p.l, (p) => p.r, fade(deep, 0.80), 0.05, 'darken');                                                                      // the hollow: the same water, deeper; the foam it crosses is parted ('darken' leaves darker water as it is)
  strip((p) => -p.l * 0.95, (p) => -p.l * 0.25, fade('74,136,180', 0.46), 0.045, 'multiply');                                           // the side away from the sun
  strip((p) => p.r * 0.35, (p) => p.r * 1.0, fade('150,220,232', 0.26), 0.035, 'screen');                                                // the side in the sun
  // low round shoulders: broad soft swells of lighter water on both sides, uneven, fainter along the way (butt ends: round ones overlap into beads)
  c.save(); c.lineCap = 'butt'; c.filter = `blur(${(0.022 * k0).toFixed(1)}px)`;
  for (const [g, al, sd] of [[1, 0.66, 63], [-1, 0.58, 71]]) for (let i = 1; i <= n; i++) { const p = P[i - 1], q = P[i], u = K.clamp(q.m / L), w = (z) => g * (g > 0 ? z.r : z.l) * (1.10 + 0.16 * noise(z.m * 1.7 + g * 2, sd + 5)), A = on(p.m, w(p)), B = on(q.m, w(q)), v = al * a * K.clamp(noise(q.m * 1.1 + g * 4 - t * 0.25, sd) * 1.9 - 0.35) * K.clamp((q.m + 0.1) / 1.1) * (1 - u) ** 0.9 * K.clamp((D - q.m) / 1.1); if (v < 0.01) continue;
    c.strokeStyle = `rgba(214,238,244,${v})`; c.lineWidth = q.k * (0.05 + 0.06 * noise(q.m * 1.5 - g * 3, sd + 9)) * (1 - 0.4 * u); c.beginPath(); c.moveTo(A.x, A.y); c.lineTo(B.x, B.y); c.stroke(); }
  c.restore();
  // the fish itself, dim under the water, going off ahead of it
  const fa = 0.34 * K.clamp(1.25 - fish / (L + 0.6)) * Math.min(1, s / 0.12); if (fa > 0.01) { c.save(); c.globalCompositeOperation = 'multiply'; c.filter = 'blur(2px)'; c.strokeStyle = `rgba(30,60,90,${fa})`; c.lineCap = 'round'; for (let i = 0; i < 9; i++) { const v = i / 9, m = fish - 0.52 * v, p = on(m, 0.05 * v * Math.sin(t * 17 - v * 4)), q = on(m - 0.07, 0.05 * v * Math.sin(t * 17 - v * 4 - 0.4)); c.lineWidth = p.k * (0.03 + 0.10 * Math.sin(Math.PI * Math.min(1, v * 0.85 + 0.12))) * 0.7; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(q.x, q.y); c.stroke(); } c.restore(); }
  // small ripples: they run off to both sides, and close over its far end
  c.save(); c.lineCap = 'round'; c.filter = 'blur(1.4px)'; const line = (Q, al) => { for (let i = 1; i < Q.length; i++) { const w = al(i / (Q.length - 1)); if (w < 0.01) continue; c.strokeStyle = `rgba(${foam},${w * a})`; c.lineWidth = Math.max(0.8, Q[i].k * 0.017); c.beginPath(); c.moveTo(Q[i - 1].x, Q[i - 1].y); c.lineTo(Q[i].x, Q[i].y); c.stroke(); } };
  for (const g of [-1, 1]) for (let j = 0; j < 4; j++) { const v = (t * 0.30 + j / 4) % 1, al = 0.30 * Math.sin(Math.PI * v) * Math.min(1, s / 0.8), Q = []; for (let i = 0; i <= 26; i++) { const m = 0.1 + (D - 0.1) * i / 26; Q.push(on(m, g * ((0.42 + 0.60 * v) * (1 - 0.55 * m / L) * Math.min(1, 0.45 + (D - m) / 2.5) + 0.055 * Math.sin(m * 2.9 + j * 2 + t * 1.3) + 0.03 * Math.sin(m * 6.1 - j + t * 0.9)))); } line(Q, (u) => al * Math.max(0, noise(u * 5 + j * 5 + g * 9, 61) - 0.25) * 1.3 * K.clamp((u - 0.12) / 0.3) * (1 - 0.7 * u)); }
  const e = K.clamp((s - (L - 1.5) / speed) / 0.6); for (let j = 0; j < 4 && e > 0; j++) { const v = (t * 0.36 + j / 4) % 1, r = 0.15 + 1.1 * v, Q = []; for (let i = 0; i <= 40; i++) { const h = i / 40 * 6.283, rr = r * (1 + 0.08 * Math.sin(h * 3 + j)); Q.push(on(L * 0.86 + Math.sin(h) * rr, Math.cos(h) * rr * 0.9)); } line(Q, (u) => 0.30 * e * Math.sin(Math.PI * v) * (0.35 + 0.65 * noise(u * 8 + j * 3, 67))); }
  c.restore();
}

// ---- transitions around a cut of the film: F.draw(ctx, t) is redrawn, so they stay pure functions of t
let B, BX, B2, BX2, S0, SX0, S1, SX1;
const buf = (K) => { if (!B) { [B, BX] = K.mk(W, H); [B2, BX2] = K.mk(W, H); [S0, SX0] = K.mk(W / 2, H); [S1, SX1] = K.mk(W / 4, H); } return BX; };
const clean = (x, w = W) => { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.filter = 'none'; x.clearRect(0, 0, w, H); };
// into a memory and out of it (times = the cuts between two shots, d = seconds on each side): the place ripples under a warm
// veil while the lights stand unbent on top of it and fade out and in again. Wraps `under`, `over` and `cast` of the shots.
export function ripples(K, shots, times, { d = 0.5, amp = 34, col = '246,226,188', veil = 0.62 } = {}) {
  const near = (t) => { const q = times.reduce((m, x) => Math.min(m, Math.abs(t - x)), 9); return q < d ? 1 - q / d : 0; };
  const bend = (c, t) => { const k = near(t); if (k <= 0) return; const e = K.ease.inOutSine(k), x = buf(K), n = 96, h = H / n, m = amp * e; clean(x); x.drawImage(c.canvas, 0, 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.filter = 'none'; c.globalCompositeOperation = 'source-over';
    for (let i = 0; i < n; i++) c.drawImage(B, m, i * h, W - 2 * m, h, m * Math.sin(i * 0.19 + t * 5) - m, i * h, W + 2 * m, h + 1); c.fillStyle = `rgba(${col},${(veil * e * e).toFixed(3)})`; c.fillRect(0, 0, W, H); c.restore(); };
  for (const S of shots) { if (!times.some((x) => x > S.a - d && x < S.b + d)) continue; const { under, over, cast } = S;
    if (cast) { S.under = (c, api, t, u) => { under?.(c, api, t, u); c.filter = 'none'; bend(c, t); }; S.cast = (t, u) => { const k = near(t), al = 1 - K.ease.inOutSine(Math.min(1, k * 1.35)); return cast(t, u).map((f) => (k > 0 ? { ...f, alpha: f.alpha * al } : f)); }; }
    else S.over = (c, api, t, u) => { over?.(c, api, t, u); bend(c, t); }; }
  return shots;
}
// cuts = [{ t, kind: 'whip' | 'dip', dir, d }]: whip = the lens swings fast (dir 1: to the right), dip = 3 darker frames
export function drawWithCuts(ctx, K, F, t, cuts) {
  const c = cuts.find((q) => Math.abs(t - q.t) < (q.d ?? 0.18)); if (!c) return F.draw(ctx, t);
  const d = c.d ?? 0.18, v = (t - c.t) / d, k = 1 - Math.abs(v);                                       // -1 .. 0 (cut) .. 1
  if (c.kind === 'dip') { F.draw(ctx, t); ctx.fillStyle = `rgba(10,7,4,${(0.62 * K.ease.inOutSine(k)).toFixed(3)})`; return ctx.fillRect(0, 0, W, H); }
  // the two views stand side by side and the lens runs from one to the other; both hold still for these few frames
  buf(K); clean(BX); clean(BX2); F.draw(BX, Math.min(t, c.t - 0.002)); F.draw(BX2, Math.max(t, c.t + 0.002));
  const dir = c.dir ?? 1, u = (v + 1) / 2, e = u * u * u * (u * (u * 6 - 15) + 10), sp = 30 * u * u * (1 - u) * (1 - u) / 1.875, sm = 360 * sp, X = -dir * e * W;
  ctx.drawImage(B, X, 0); ctx.drawImage(B2, X + dir * W, 0); if (sm < 6) return;
  clean(SX0, W / 2); SX0.drawImage(B, 0, 0, W / 4, H); SX0.drawImage(B2, W / 4, 0, W / 4, H); if (dir < 0) { clean(SX0, W / 2); SX0.drawImage(B2, 0, 0, W / 4, H); SX0.drawImage(B, W / 4, 0, W / 4, H); }
  clean(SX1, W / 4); const at = (dir > 0 ? e : 1 - e) * W / 4, n = Math.ceil(sm / 5), lo = dir > 0 ? e : 1 - e;                 // the smear only reaches into the pair of views
  for (let i = 0; i < n; i++) { SX1.globalAlpha = 1 / (i + 1); SX1.drawImage(S0, -(at + (i / n - lo) * sm / 4), 0); }
  ctx.globalAlpha = Math.min(1, sm / 90); ctx.drawImage(S1, 0, 0, W, H); ctx.globalAlpha = 1;
}
