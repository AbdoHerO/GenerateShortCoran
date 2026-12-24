// The open land of Ibrahim, Parts 1 and 2 (6:76-79): what both films share (places of pipeline/plates3d/ib_hills.py, the men, the sky).
import { glow } from './nh_town.js';
import { mirrored } from './yn_town.js';

// ---- the hours
export const NIGHT = { sat: 0.84, con: 0.24, expo: 1.14, tint: [1.12, 1, 0.80] }, DAWN = { sat: 1.12, con: 0.28, expo: 1.10, tint: [1.02, 1, 0.98] }, DAY = { sat: 1.08, con: 0.30, expo: 1.06, tint: [1.02, 1, 0.98] }, DUSK = { sat: 1.12, con: 0.28, expo: 1.12, tint: [1.02, 1, 0.98] };
const low = (g) => ({ ...g, sat: g.sat * 0.80, expo: g.expo * 0.62 });                                    // the men before the sun is up and after it is gone: the sprites are lit by a full sun
export const CLOTHS = { night: { ...NIGHT, sat: 0.80, expo: 0.55, tint: [0.86, 0.97, 1.22] }, dawn: { ...low(DAWN), sat: 1.0, tint: [1.02, 0.97, 0.98] }, day: { ...DAY, sat: 1.0, expo: DAY.expo * 0.96 }, dusk: { ...low(DUSK), sat: 1.05, tint: [1.10, 0.95, 0.88] } };
// their clothes, the same at every hour: a undyed, b red-brown, c dark grey, d olive. Without them robe, skin and head cloth are one brown, like figures of clay
const WOOL = { a: { tint: [1.10, 1.04, 0.94], sat: 0.62, expo: 1.04 }, b: { tint: [1.12, 0.86, 0.66], sat: 0.88, expo: 0.76 }, c: { tint: [0.88, 0.94, 0.96], sat: 0.74, expo: 0.86 }, d: { tint: [1.0, 1.0, 0.84], sat: 0.80, expo: 0.96 } };

// ---- places (metres in the world, ib_hills.py)
export const HIM = [1.40, 0.50], LAMP = [0.085, 0, 0.20], ROOM = { w: [-9.75, 32.95, 1.62], e: [-9.43, -26.56, 1.62] };      // his light, the flame of the small lamp, the lit window of a house

// The lamps breathe a little: the flame on its stone and the light in the far window
export function lamps(c, api, t) { glow(c, api, t, LAMP, 1.5, 0.30, 0); if (ROOM[api.id]) glow(c, api, t, ROOM[api.id], 1.1, 0.26, 2.1); }

// ---- what goes over the sky: one quiet star, a plain moon, a soft small sun. Drawn between the sky and the land, so that each goes down behind
// the hills by itself. No glow and no ray on anything else. bearing: degrees from the west (+y) towards the open plain (+x); el: above the horizon
export function up(api, bearing, el) { const a = bearing * Math.PI / 180, e = el * Math.PI / 180, p = api.cam.p; return api.project([p[0] + 5e3 * Math.sin(a) * Math.cos(e), p[1] + 5e3 * Math.cos(a) * Math.cos(e), p[2] + 5e3 * Math.sin(e)]); }
const scale = (api) => api.cam.tan[1] ? 0.5317 / api.cam.tan[1] : 1;                                         // 1 through the plate's own lens (56 degrees), larger when the film goes closer
const spot = (c, p, r, stops) => { if (p.z < 1) return; const g = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, r); stops.forEach(([q, col]) => g.addColorStop(q, col)); c.fillStyle = g; c.beginPath(); c.arc(p.x, p.y, r, 0, 7); c.fill(); };
export function star(c, api, t, bearing, el, a = 1) { a *= 0.94 + 0.05 * Math.sin(t * 2.3) + 0.03 * Math.sin(t * 5.7); spot(c, up(api, bearing, el), 5.6, [[0, `rgba(246,248,255,${a})`], [0.42, `rgba(240,244,255,${a})`], [1, 'rgba(225,234,255,0)']]); }
export function moon(c, api, bearing, el, a = 1) {
  const p = up(api, bearing, el), r = 20 * scale(api); if (p.z < 1) return; c.save(); c.globalAlpha = a; spot(c, p, r, [[0, '#e6e5da'], [0.80, '#e2e1d5'], [0.95, '#d6d6cb'], [1, 'rgba(214,214,203,0)']]); c.beginPath(); c.arc(p.x, p.y, r * 0.93, 0, 7); c.clip();
  for (const [x, y, q, k] of [[-0.42, -0.30, 0.42, 0.20], [-0.10, -0.48, 0.30, 0.14], [-0.50, 0.12, 0.36, 0.16], [0.42, -0.20, 0.22, 0.10], [-0.16, 0.10, 0.26, 0.10]]) spot(c, { x: p.x + x * r, y: p.y + y * r, z: 9 }, q * r, [[0, `rgba(150,152,150,${k * 1.6})`], [0.6, `rgba(150,152,150,${k})`], [1, 'rgba(150,152,150,0)']]);
  c.restore();
}
export function sun(c, api, bearing, el, col = [255, 238, 210], a = 1) { const [r, g, b] = col; spot(c, up(api, bearing, el), 21 * scale(api), [[0, `rgba(${r},${g},${b},${a})`], [0.80, `rgba(${r},${g},${b},${a})`], [0.94, `rgba(${r},${g},${b},${0.55 * a})`], [1, `rgba(${r},${g},${b},0)`]]); }

// A shot with `sky(c, api, t)`: the sky first, then this, then the land and the houses (story3d.js draws no land for it, `under` does). For the
// check of the corners (set3d_check.mjs, `empty`) the shot has its layers as always. Layers from far to near.
const RANK = { back: 0, far: 1, gear: 2 };
let drawing = false;
export const drawn = (F, c, t) => { drawing = true; try { F.draw(c, t); } finally { drawing = false; } };
export function skies(shots, setOf) {
  // in a dissolve his light goes out in the old picture before it comes up in the new one: the name never stands there twice
  const ss = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
  shots.forEach((s, i) => { const cast = s.cast, n = shots[i + 1]; s.cast = (t, u) => { const k = (s.x > 0 ? ss(0.45, 0.95, (t - s.a) / s.x) : 1) * (n?.x > 0 ? 1 - ss(0.05, 0.45, (t - n.a) / n.x) : 1); return cast(t, u).map((f) => (f.who && k < 1 ? { ...f, alpha: (f.alpha ?? 1) * k } : f)); }; });
  for (const s of shots) {
    const all = () => [...setOf(s).layers(s.id)].sort((a, b) => (RANK[a] ?? 2) - (RANK[b] ?? 2)), under = s.under;
    Object.defineProperty(s, 'layers', { get: () => (drawing && s.sky ? [] : all()) });
    if (s.sky) s.under = (c, api, t, u) => { c.save(); s.sky(c, api, t, u); c.restore(); c.drawImage(api.set.render(s.id, api.cam, t, all(), { ...(s.grade || {}), drift: s.drift, focus: api.focus }), 0, 0); under?.(c, api, t, u); };
  }
}

// ---- the men who sit round the lamp and listen: [his back, x, y, his wool, his front]. Each looks at his light; the camera decides whether we see his back (people_nuh.py) or his front
// (people_sit.py: a raised knee, a hand on the ground, hands on the knees; never folded hands, never two alike side by side: they must not look like statues or like a rite).
// Each breathes and turns his head in his own time and has his own size: no two of them move together. `stirs`: { number of a man: [from, to] }: he turns to his neighbour, a hand comes up.
export const ROUND = [['seated1', -1.80, -0.55, 'a', 'hearer1'], ['seated3', -0.85, 2.55, 'c', 'hearer5'], ['seated3', 2.75, 2.45, 'b', 'hearer6'], ['seated1', 3.25, -1.65, 'd', 'hearer3'], ['seated3', -0.95, -2.20, 'b', 'hearer4'], ['seated1', 2.25, -2.20, 'c', 'hearer2'], ['seated1', -2.85, -1.75, 'b', 'hearer6'], ['seated3', -3.10, -0.35, 'c', 'hearer2'], ['seated3', 4.10, 1.40, 'a', 'hearer3']];
// from the side (c) the picture is near: no man alone, whole and frontal there. Two overlap and talk, one is only a shoulder and a back at the edge
const NEAR = { c: { 1: [-1.15, 3.15], 3: [3.30, -2.05], 7: [-2.75, 0.10], 8: [-1.60, 3.92] } };
const HIDDEN = { e: [5], c: [5] };                                                                        // a man who would sit behind or before his light in that view: nobody covers the name
// the small lamp warms the side of a man that is turned to it (night)
const warm = (api, at, turned) => (x, o) => { const m = api.project([at[0], at[1], 0.4]), l = api.project(LAMP), d = Math.hypot(at[0], at[1]), side = (Math.sign(l.x - m.x) || 1) * (turned ? -1 : 1), w = 0.60 * o.ppm, g = x.createLinearGradient(o.x + side * w, 0, o.x - side * w * 0.6, 0), a = 0.17 * Math.min(1, 2.1 / d); g.addColorStop(0, `rgba(255,190,128,${a})`); g.addColorStop(0.55, `rgba(255,178,112,${a * 0.30})`); g.addColorStop(1, 'rgba(255,170,100,0)'); x.globalCompositeOperation = 'source-atop'; x.fillStyle = g; x.fillRect(o.x - 1.2 * o.ppm, o.y - 1.3 * o.ppm, 2.4 * o.ppm, 1.5 * o.ppm); };
const skin = (g, k) => ({ ...g, sat: g.sat * WOOL[k].sat, expo: g.expo * WOOL[k].expo, tint: g.tint.map((v, n) => v * WOOL[k].tint[n]) });
// the dark ground under a man who sits (his robe covers the small shadow of people3d.js); at night it lies on the side away from the small lamp
function under(c, api, [x, y], hour) {
  const l = Math.hypot(x, y), u = [x / l, y / l], far = hour === 'night' ? 0.62 : 0.10, z = api.set.groundZ(api.id, x, y); if (api.project([x, y, z]).z < 0.8) return;
  for (const [a, b, k, col] of [[0.62, 0.62, 0, 'rgba(12,9,14,0.50)'], [0.70 + far, 0.56, far, `rgba(12,9,14,${hour === 'night' ? 0.34 : 0.16})`]]) {
    c.save(); c.filter = `blur(${(0.06 * api.project([x, y, z]).k).toFixed(1)}px)`; c.fillStyle = col; c.beginPath();
    for (let i = 0; i < 40; i++) { const w = i * Math.PI / 20, p = a * Math.cos(w) + k, q = b * Math.sin(w), e = api.project([x + u[0] * p - u[1] * q, y + u[1] * p + u[0] * q, z]); c[i ? 'lineTo' : 'moveTo'](e.x, e.y); }
    c.fill(); c.restore();
  }
}
export function round(P, st, id, hour, stirs = {}, o = {}) {
  const f = st.meta(id).f, n = Math.hypot(f[0], f[1]), F = [f[0] / n, f[1] / n], R = [F[1], -F[0]];
  return ROUND.map((q, i) => [...q, i]).filter((q) => !(HIDDEN[id] || []).includes(q[5])).map(([man, x0, y0, k, front, i]) => {
    const [x, y] = NEAR[id]?.[i] || [x0, y0], v = [HIM[0] - x, HIM[1] - y], d = Math.hypot(...v), away = (v[0] * F[0] + v[1] * F[1]) / d > 0.12, right = v[0] * R[0] + v[1] * R[1] > 0;
    const s = stirs[i], own_ = away ? { grade: skin(CLOTHS[hour], k), h: (man === 'seated1' ? 1.755 : 1.70) * (0.97 + 0.012 * (i * 3 % 7)) } : { grade: CLOTHS[hour] };
    const m = P.man(away ? man : front, away ? 'sit' : s ? 'stir' : 'stand', { at: [x, y] }, { ...own_, shadow: hour === 'day' ? 1 : 0, speed: away || s ? 0.80 + 0.07 * (i * 4 % 7) : 1, ...(!away && s ? { from: s[0], to: s[1] } : {}), ...o }), own = m.ground, turned = away ? !right : right, q = (m.ground = (c, api, f) => { under(c, api, [x, y], hour); own(c, api, f); }, turned ? mirrored(m) : m);
    return hour === 'night' ? { ...q, draw(c, api, me) { me.lit = warm(api, [x, y], turned); q.draw(c, api, me); } } : q;
  });
}
