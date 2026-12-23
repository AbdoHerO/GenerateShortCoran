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
// prints along a walkway from distance d0 to d1 (metres): soft dents, lit on the side away from the sun. sun = [x, y] towards it
export function prints(c, K, api, way, d0, d1, { step = 0.62, gap = 0.12, len = 0.27, wid = 0.115, seed = 0, a = 1, sun = [-0.9, -0.3], dark = '70,40,16', lit = '255,232,196' } = {}) {
  const st = api.set, id = api.id, n0 = Math.ceil(d0 / step), n1 = Math.floor(d1 / step);
  for (let i = n0; i <= n1; i++) {
    const { p, a: h } = way.at(i * step + 0.05 * (K.rnd(i, seed) - 0.5)), side = (i % 2 ? 1 : -1) * gap, f = [Math.cos(h), Math.sin(h)], r = [f[1], -f[0]];
    const ox = p[0] + r[0] * side, oy = p[1] + r[1] * side, oz = st.groundZ(id, ox, oy) + 0.01, q0 = st.project(api.cam, [ox, oy, oz]);
    if (q0.z < 1.2 || q0.x < -200 || q0.x > W + 200 || q0.y > H + 200) continue;
    const poly = (dx, dy, k) => { c.beginPath(); for (let j = 0; j < 14; j++) { const t = (j / 14) * Math.PI * 2, u = Math.cos(t) * len * 0.5 * k, v = Math.sin(t) * wid * 0.5 * k * (1 + 0.22 * Math.cos(t));
      const q = st.project(api.cam, [ox + dx + f[0] * u + r[0] * v, oy + dy + f[1] * u + r[1] * v, oz]); j ? c.lineTo(q.x, q.y) : c.moveTo(q.x, q.y); } c.closePath(); };
    const al = a * Math.min(1, 26 / q0.z), fz = st.coc(q0.z, api.focus); c.save(); if (fz > 0.05) c.filter = `blur(${(7 * fz).toFixed(1)}px)`;
    c.fillStyle = `rgba(${lit},${0.34 * al})`; poly(-sun[0] * 0.035, -sun[1] * 0.035, 1.12); c.fill();                // the far lip catches the light
    c.fillStyle = `rgba(${dark},${0.40 * al})`; poly(0, 0, 1); c.fill();
    c.fillStyle = `rgba(${dark},${0.26 * al})`; poly(sun[0] * 0.018, sun[1] * 0.018, 0.72); c.fill(); c.restore();     // the near wall is in the shade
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
export const carried = (P, f, { full = 1, side = 0.66, lift = 0.34, t = 0, ahead = -0.12, w = 0.62, filter = '', shadow = 1 } = {}) => ({ ...f, spot: f.at ? f.spot : [f.spot[0] + ahead, f.spot[1] + side], draw(c, api) {
  const st = api.set, s = this, q0 = s.at ? [s.at[0] + api.cam.r[0] * side, s.at[1] + api.cam.r[1] * side] : st.spot(api.id, ...s.spot), g = [q0[0], q0[1], st.groundZ(api.id, q0[0], q0[1])], p = st.project(api.cam, g);
  if (p.z < 0.6) return; const bob = f.walk * 0.05 * Math.abs(Math.sin(t * 5.2 + f.seed + 0.35)), W0 = 0.80 * p.k * (w / 0.62), H0 = W0 * 560 / 640, y = p.y - (lift + bob) * p.k, z = st.coc(p.z, api.focus) * 9, im = full ? P.fish : P.empty;
  c.save(); c.globalAlpha = f.alpha; const k = Math.max(0.25, 1 - lift * 1.1) * shadow, r = 0.42 * p.k * (w / 0.62); c.save(); c.translate(p.x, p.y); c.scale(1, 0.30); const gr = c.createRadialGradient(0, 0, 0, 0, 0, r);
  gr.addColorStop(0, `rgba(44,26,10,${0.6 * k})`); gr.addColorStop(0.6, `rgba(44,26,10,${0.24 * k})`); gr.addColorStop(1, 'rgba(44,26,10,0)'); c.fillStyle = gr; c.fillRect(-r, -r, 2 * r, 2 * r); c.restore();
  c.filter = [z > 0.4 ? `blur(${z.toFixed(1)}px)` : '', filter].join(' ').trim() || 'none'; c.translate(p.x, y); c.rotate(0.03 * f.walk * Math.sin(t * 5.2 + f.seed)); c.drawImage(im, -W0 / 2, -H0 * 0.785, W0, H0); c.restore(); } });

// ---- the fish, frame by frame (leap3d.py): i = frame number (whole or not); drawn where the camera sees its world place now
export function fishFrame(c, api, P, i, filter = 'saturate(1.12) contrast(1.06) brightness(1.05)') {
  const L = P.leap; let n = Math.max(0, Math.min(L.n - 1, Math.round(i))); if (!P.frames[n]) n--; const f = L.frames[n], st = api.set, q = st.project(api.cam, f.p), s = q.k / f.k; c.save(); c.filter = filter;
  c.drawImage(P.frames[n], q.x + (f.box[0] - f.at[0]) * s, q.y + (f.box[1] - f.at[1]) * s, f.box[2] * s, f.box[3] * s); c.restore();
}
// water thrown up where it enters the sea (world point, s = seconds since it touched the water)
export function splash(c, K, api, s, at, { a = 1, size = 1, col = '240,250,255' } = {}) {
  if (s < 0 || s > 2.2) return; const st = api.set, P = (x, y, z) => st.project(api.cam, [at[0] + x * size, at[1] + y * size, z * size]), k0 = P(0, 0, 0).k * size; c.save(); c.lineCap = 'round';
  for (let k = 0; k < 4; k++) { const u = (s - 0.16 * k) / 1.6; if (u <= 0 || u >= 1) continue; const r = 0.12 + 1.5 * u ** 0.7 * (1 - 0.16 * k);                                   // rings running out, broken, thin
    for (let j = 0; j < 44; j++) { if (K.rnd(j, 91 + k) < 0.28 + 0.5 * u) continue; const h0 = (j / 44) * 6.283, h1 = ((j + 1.1) / 44) * 6.283, w = (h) => r * (1 + 0.05 * Math.sin(h * 5 + k * 2) + 0.03 * Math.sin(h * 11)), p = P(Math.cos(h0) * w(h0), Math.sin(h0) * w(h0), 0.01), q = P(Math.cos(h1) * w(h1), Math.sin(h1) * w(h1), 0.01);
      c.strokeStyle = `rgba(${col},${a * 0.62 * (1 - u) ** 1.3})`; c.lineWidth = k0 * (0.010 + 0.022 * K.rnd(j, 95 + k)) * (1 - 0.5 * u); c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(q.x, q.y); c.stroke(); } }
  const blob = (x, y, z, rx, ry, al) => { const q = P(x, y, z), R = q.k * size * rx, g = c.createRadialGradient(0, 0, 0, 0, 0, R); g.addColorStop(0, `rgba(${col},${al})`); g.addColorStop(0.55, `rgba(${col},${al * 0.45})`); g.addColorStop(1, `rgba(${col},0)`); c.save(); c.translate(q.x, q.y); c.scale(1, ry / rx); c.fillStyle = g; c.fillRect(-R, -R, 2 * R, 2 * R); c.restore(); };
  const u0 = Math.min(1, s / 1.1), up = Math.max(0, 2.3 * s - 4.9 * s * s); blob(0, 0, 0.02, 0.32 + 0.45 * u0, 0.14 + 0.18 * u0, 0.8 * a * (1 - u0) ** 1.3);              // foam, and the soft body of the spray
  for (let i = 0; i < 9; i++) { const h = K.rnd(i, 96) * 6.283, d = (0.06 + 0.32 * s) * K.rnd(i, 97); blob(Math.cos(h) * d, Math.sin(h) * d, up * (0.25 + 0.7 * K.rnd(i, 98)), 0.10 + 0.10 * K.rnd(i, 99), 0.14 + 0.12 * K.rnd(i, 99), 0.42 * a * Math.max(0, 1 - s / 0.62)); }
  for (let i = 0; i < 190; i++) { const h = K.rnd(i, 51) * 6.283, crown = i < 120, v = crown ? 0.35 + 0.75 * K.rnd(i, 52) : 0.08 + 0.35 * K.rnd(i, 52), w = (crown ? 1.9 : 3.0) * (0.35 + 0.75 * K.rnd(i, 53)), z = w * s - 4.9 * s * s; if (z < 0) continue;
    const d = 0.08 + v * s, dt = 0.022, q = P(Math.cos(h) * d, Math.sin(h) * d, z), b = P(Math.cos(h) * (d - v * dt), Math.sin(h) * (d - v * dt), z - (w - 9.8 * s) * dt);
    c.strokeStyle = `rgba(${col},${a * (0.35 + 0.6 * K.rnd(i, 55)) * Math.min(1, 1.6 - s)})`; c.lineWidth = Math.max(1, k0 * (0.005 + 0.013 * K.rnd(i, 54) ** 2)); c.beginPath(); c.moveTo(b.x, b.y); c.lineTo(q.x, q.y); c.stroke(); }
  c.restore();
}
// the fish's way in the sea: the plate with the channel (`open`) shown along its middle line up to `u` (0..1); WAY = coast_more.py
const WAY = [[-3.0, 23.4], [-4.4, 24.3], [-6.4, 26.6], [-8.0, 30.5], [-10.4, 36.0], [-14.6, 44.0], [-20.0, 54.0], [-24.0, 66.0]];
const curve = (() => { const P = WAY, g = [], out = [], at = (i) => P[i] || (i < 0 ? [2 * P[0][0] - P[1][0], 2 * P[0][1] - P[1][1]] : [2 * P[7][0] - P[6][0], 2 * P[7][1] - P[6][1]]);
  for (let i = 0; i < 7; i++) for (let k = 0; k < 40; k++) { const f = k / 40, [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)]; g.push([0, 1].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * f + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * f * f + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * f ** 3))); }
  g.push(P[7]); let s = 0; const S = g.map((p, i) => (s += i ? Math.hypot(p[0] - g[i - 1][0], p[1] - g[i - 1][1]) : 0)); for (let n = 0, i = 0; n <= 200; n++) { const q = (n / 200) * s; while (i < g.length - 2 && S[i + 1] < q) i++; const f = (q - S[i]) / (S[i + 1] - S[i]); out.push([g[i][0] + (g[i + 1][0] - g[i][0]) * f, g[i][1] + (g[i + 1][1] - g[i][1]) * f]); }
  return { P: out, len: s }; })();
export function openWay(c, K, api, t, open, u, o = {}) {
  if (u <= 0) return; u = Math.min(1, u); const st = api.set, n = Math.max(2, Math.round(u * 200)), A = [], B2 = [], M = [], w0 = 1.7;
  for (let i = 0; i <= n; i++) { const p = curve.P[i], q = curve.P[Math.min(200, i + 1)], r = curve.P[Math.max(0, i - 1)], l = Math.hypot(q[0] - r[0], q[1] - r[1]) || 1, nx = -(q[1] - r[1]) / l, ny = (q[0] - r[0]) / l, w = u >= 1 ? w0 : w0 * Math.min(1, ((n - i) / 9) ** 0.6 + 0.02);
    A.push(st.project(api.cam, [p[0] + nx * w, p[1] + ny * w, 0])); B2.push(st.project(api.cam, [p[0] - nx * w, p[1] - ny * w, 0])); M.push(st.project(api.cam, [p[0], p[1], 0.02])); }
  const im = st.render(open, st.camera(open, o.cam || {}), t, ['back'], { ...(o.grade || {}), focus: o.focus }); c.save(); c.beginPath(); A.forEach((p, i) => (i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y))); for (let i = n; i >= 0; i--) c.lineTo(B2[i].x, B2[i].y); c.closePath(); c.clip(); c.drawImage(im, 0, 0); c.restore();
  // foam running along both sides, and the water parting at the head of the way
  c.save(); c.filter = 'blur(1.5px)';
  for (let i = 0; i < 90; i++) { const f = (K.rnd(i, 61) + t * 0.05 * (0.6 + K.rnd(i, 62))) % 1, k = Math.round(f * 200); if (k > n - 2) continue; const e = i % 2 ? A : B2, m = M[k], p = { x: m.x + (e[k].x - m.x) * (0.60 + 0.10 * K.rnd(i, 63)), y: m.y + (e[k].y - m.y) * (0.60 + 0.10 * K.rnd(i, 63)) }, r = m.k * (0.06 + 0.10 * K.rnd(i, 64));
    c.fillStyle = `rgba(${o.foam || '244,250,252'},${0.55 * Math.max(0, Math.sin(t * (1.6 + K.rnd(i, 65)) + i)) * (o.a ?? 1)})`; c.beginPath(); c.ellipse(p.x, p.y, r * 1.7, r * 0.5, 0, 0, 7); c.fill(); }
  if (u < 1) { const m = M[n]; for (let i = 0; i < 26; i++) { const h = K.rnd(i, 71) * 6.283, d = (0.2 + 1.1 * K.rnd(i, 72)) * (0.75 + 0.25 * Math.sin(t * 9 + i)), r = m.k * (0.10 + 0.20 * K.rnd(i, 73)); c.fillStyle = `rgba(${o.foam || '244,250,252'},${0.5 * Math.min(1, (1 - u) * 8)})`; c.beginPath(); c.ellipse(m.x + Math.cos(h) * d * m.k, m.y + Math.sin(h) * d * m.k * 0.4 - m.k * 0.12 * K.rnd(i, 74), r * 1.4, r * 0.55, 0, 0, 7); c.fill(); } }
  c.restore();
}

// ---- transitions around a cut of the film: F.draw(ctx, t) is redrawn, so they stay pure functions of t
let B, BX, B2, BX2, S0, SX0, S1, SX1;
const buf = (K) => { if (!B) { [B, BX] = K.mk(W, H); [B2, BX2] = K.mk(W, H); [S0, SX0] = K.mk(W / 2, H); [S1, SX1] = K.mk(W / 4, H); } return BX; };
const clean = (x, w = W) => { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.filter = 'none'; x.clearRect(0, 0, w, H); };
// cuts = [{ t, kind: 'whip' | 'dip', dir, d }]: whip = the lens swings fast (dir 1: to the right), dip = 3 darker frames
export function drawWithCuts(ctx, K, F, t, cuts) {
  const c = cuts.find((q) => Math.abs(t - q.t) < (q.d ?? 0.18)); if (!c) return F.draw(ctx, t);
  const d = c.d ?? 0.18, v = (t - c.t) / d, k = 1 - Math.abs(v);                                       // -1 .. 0 (cut) .. 1
  if (c.kind === 'ripple') {                                                                            // into a memory or out of it (over a dissolve)
    const x = buf(K); x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.clearRect(0, 0, W, H); F.draw(x, t); const e = K.ease.inOutSine(k), n = 96, h = H / n, m = 30 * e;
    for (let i = 0; i < n; i++) ctx.drawImage(B, m, i * h, W - 2 * m, h, m * Math.sin(i * 0.19 + t * 5) - m, i * h, W + 2 * m, h + 1);
    ctx.fillStyle = `rgba(246,226,188,${(0.20 * e).toFixed(3)})`; return ctx.fillRect(0, 0, W, H);
  }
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
