// Shared film module of the 3D prophet stories: shots, dissolves, light figures, checks. A part's scene module only
// describes its shots (docs/stories3d/BRIEF.md). Pure functions of t.
//
//   const F = await film(K, D, { sets: { coast: ['s1', 's2'] }, shots: [ ... ] });   draw: (c, t) => F.draw(c, t)
// A shot: { a, b, set, id, x,                 start / end time, set and plate, length of the dissolve INTO it (0 = cut)
//   cam: (u, t) => ({ x, y, z, yaw, pitch, zoom }),   metres right / up / forward of the plate's camera, degrees
//   cast: (t, u) => [ light('musa', [ahead, right], { ... }), ... ],
//   under(c, api, t, u), over(c, api, t, u),   2D drawing behind / in front of the figures; api: { cam, spot, project, id }
//   focus: (u, t) => ({ dist, k }) or { dist, k }: lens focus in metres; pull it from one light to the other on the key word
//   water: (t, u) => sea.at(t, { ... }) with layers: ['water', ...]: a live sea (ocean3d.js) or the deep (deep3d.js)
//   world: (t, u) => ({ z, pitch, roll }): the camera stands on a ship that moves like this: the sea and the sky swing around it
//   grade: { sat, con, expo, tint }, layers: ['back', ...], move: (t, u) => ({ ship: { z, roll, pivot } }), drift, gulls }
import { loadSet3d } from './set3d.js';

const W = 1080, H = 1920, AR = '"Scheherazade New"', BASE = '../data/plates3d';
export const NAMES = { yunus: ['يونس', 'عليه السلام'], musa: ['موسى', 'عليه السلام'], nuh: ['نوح', 'عليه السلام'], ibrahim: ['إبراهيم', 'عليه السلام'], ismail: ['إسماعيل', 'عليه السلام'], khidr: ['الخضر'], yusha: ['يوشع', 'بن نون'] };
const NAME_K = { ismail: 0.88 };          // a name as wide as the drop is written a little smaller; every other name keeps its size
const NAME_GAP = { nuh: 35 };             // a name with a deep tail stands higher above the second line (others: 29)
const KIND = { yunus: 'prophet', musa: 'prophet', nuh: 'prophet', ibrahim: 'prophet', ismail: 'prophet', khidr: 'honored', yusha: 'honored' };          // blue / green labelled lights, never people
const GLOW = { prophet: ['#6fc0ff', '#0d3f86'], honored: ['#7df0a0', '#0c4a26'] };
const img = async (url) => { const r = await fetch(url); if (!r.ok) throw new Error('missing ' + url); return createImageBitmap(await r.blob()); };

// a light figure at [metres ahead, metres to the right] of the plate's camera, or at world { at: [x, y] }
//   float: true in the water: no floor under it, no glow and no shadow on the ground; at: [x, y, z] puts its foot there
//   name: 0..1 its name is drawn sharp, at this strength, however soft the light itself is (a light that lies under water)
//   h: height in metres; walk 0..1; say 0..1 (its light swells while it speaks); tilt (rad); dip; blur (px); alpha; lift (m)
export const light = (who, spot, o = {}) => ({ who, spot, h: 1.75, seed: { yunus: 0, musa: 0, nuh: 0, ibrahim: 0, ismail: 5, khidr: 7, yusha: 4 }[who], say: 0, walk: 0, tilt: 0, dip: 0, blur: 0, alpha: 1, lift: 0, ...o });

export async function film(K, D, { sets, shots, base = BASE }) {
  const SET = {}, SPR = {};
  for (const [name, ids] of Object.entries(sets)) SET[name] = await loadSet3d(`${base}/${name}`, ids, W, H);
  for (const k of ['prophet', 'honored']) SPR[k] = await img(`${BASE}/drop_${k}.png`);
  const [BUF, BX] = K.mk(W, H);
  shots.forEach((s, i) => { s.i = i; if (!SET[s.set] || !sets[s.set].includes(s.id)) throw new Error(`shot ${i}: ${s.set}/${s.id} is not loaded`); });
  const place = (S, f) => { const s = SET[S.set]; return f.at ? [f.at[0], f.at[1], f.float ? f.at[2] : s.groundZ(S.id, f.at[0], f.at[1])] : s.spot(S.id, ...f.spot); };

  function drawLight(c, S, cam, f, t, focus) {
    const st = SET[S.set], kind = KIND[f.who], [glow, ink] = GLOW[kind], g0 = place(S, f), p = st.project(cam, g0);
    if (p.z < 0.6 || f.alpha <= 0.01) return;
    const step = f.walk * Math.abs(Math.sin(t * 5.2 + f.seed)), bob = (0.035 + 0.02 * Math.sin(t * 1.7 + f.seed)) * (1 - f.walk) + 0.10 * step + f.lift;
    const hp = f.h * p.k, y0 = p.y - bob * p.k, sq = 1 + 0.018 * Math.sin(t * 1.7 + f.seed) - 0.035 * f.walk * (1 - step), say = f.say;
    const fwd = st.project(cam, [g0[0] + cam.f[0] * 0.8, g0[1] + cam.f[1] * 0.8, g0[2]]), fl = Math.max(0.10, Math.abs(p.y - fwd.y) / (0.8 * p.k));
    c.save(); c.globalAlpha = f.alpha; const bl = Math.max(f.blur, 9 * st.coc(p.z, focus)); const soft = bl > 0.4 ? `blur(${bl.toFixed(1)}px)` : 'none', bw = bl > 0.4 ? bl : 0;
    // only the drop and its name go through the blur: the glows and the shadow are soft already (a quarter faster in blurred shots, no visible change: at most 7 of 255)
    // its light on the ground, then the soft contact shadow
    c.save(); c.translate(p.x, p.y); c.scale(1, fl); if (f.float) c.globalAlpha = 0;
    let r = p.k * (1.15 + 0.35 * say), g = c.createRadialGradient(0, 0, 0, 0, 0, r);
    g.addColorStop(0, K.rgba(glow, 0.62 + 0.25 * say)); g.addColorStop(0.45, K.rgba(glow, 0.22 + 0.12 * say)); g.addColorStop(1, K.rgba(glow, 0));
    c.globalCompositeOperation = 'soft-light'; c.fillStyle = g; c.fillRect(-r, -r, 2 * r, 2 * r);
    if (!f.float) c.globalAlpha = 0.34 * f.alpha; c.globalCompositeOperation = 'source-over'; c.fillRect(-r, -r, 2 * r, 2 * r); if (!f.float) c.globalAlpha = f.alpha;
    r = p.k * 0.46 * Math.max(0.3, 1 - bob * 1.4) + bw; g = c.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, 'rgba(38,22,8,0.62)'); g.addColorStop(0.6, 'rgba(38,22,8,0.26)'); g.addColorStop(1, 'rgba(38,22,8,0)');
    c.fillStyle = g; c.fillRect(-r, -r, 2 * r, 2 * r); c.restore();
    // halo, body, name
    c.save(); c.translate(p.x, y0); c.rotate(f.tilt + 0.04 * f.walk * Math.sin(t * 5.2 + f.seed)); c.translate(0, f.dip * p.k / 290); c.scale(1 / Math.sqrt(sq), sq);
    const cy = -hp * 0.42; r = hp * (0.74 + 0.22 * say); g = c.createRadialGradient(0, cy, hp * 0.18, 0, cy, r);
    g.addColorStop(0, K.rgba(glow, 0.34 + 0.36 * say)); g.addColorStop(0.5, K.rgba(glow, 0.08 + 0.13 * say)); g.addColorStop(1, K.rgba(glow, 0)); c.fillStyle = g; c.fillRect(-r, cy - r, 2 * r, 2 * r);
    const ih = hp * 2.4 / 2.2, iw = ih * 0.7; c.filter = soft; c.drawImage(SPR[kind], -iw / 2, -hp / 2 - ih / 2, iw, ih);
    if (say > 0.02) { c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.30 * say * f.alpha; c.drawImage(SPR[kind], -iw / 2, -hp / 2 - ih / 2, iw, ih); c.globalAlpha = f.alpha; c.globalCompositeOperation = 'source-over'; }
    if (f.dim) { c.globalCompositeOperation = 'multiply'; c.globalAlpha = f.dim * f.alpha; c.drawImage(SPR[kind], -iw / 2, -hp / 2 - ih / 2, iw, ih); c.globalAlpha = f.alpha; c.globalCompositeOperation = 'source-over'; }      // a weaker light: its own colours, darker
    const ln = NAMES[f.who], s = hp / 178; c.textAlign = 'center'; c.textBaseline = 'middle'; c.direction = 'rtl'; c.fillStyle = ink; if (f.name != null) { c.filter = 'none'; c.globalAlpha = f.name; }
    ln.forEach((x, i) => { c.font = `700 ${(i ? 18 : 33 * (NAME_K[f.who] || 1)) * s}px ${AR}`; c.fillText(x, 0, -hp * 0.36 + (i - (ln.length - 1) / 2) * (NAME_GAP[f.who] || 29) * s); });
    c.restore(); c.restore();
  }
  function gulls(c, t, n) {
    for (let i = 0; i < n; i++) {
      const w = 0.9 + 0.5 * K.rnd(i, 3), u = (t * 0.016 * w + K.rnd(i, 1)) % 1, x = K.lerp(-120, W + 120, u), y = 150 + 330 * K.rnd(i, 2) + 26 * Math.sin(t * 0.5 + i), s = 9 + 10 * K.rnd(i, 4), fl = Math.sin(t * (5 + i * 0.6) + i) * 0.55;
      c.strokeStyle = 'rgba(245,247,250,0.85)'; c.lineWidth = s * 0.16; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x - s, y - s * fl); c.quadraticCurveTo(x - s * 0.4, y - s * 0.35, x, y); c.quadraticCurveTo(x + s * 0.4, y - s * 0.35, x + s, y - s * fl); c.stroke();
    }
  }
  const prog = (S, t) => K.clamp((t - S.a) / Math.max(0.01, S.b - S.a));
  function shot(c, S, t) {
    const st = SET[S.set], u = prog(S, t), cam = st.camera(S.id, S.cam ? S.cam(u, t) : {}), o = { ...(S.grade || {}), drift: S.drift, move: S.move?.(t, u), water: S.water?.(t, u), world: S.world?.(t, u), focus: typeof S.focus === 'function' ? S.focus(u, t) : S.focus };
    c.globalAlpha = 1; c.clearRect(0, 0, W, H);
    if (st.hasSky(S.id)) { c.drawImage(st.render(S.id, cam, t, ['sky'], o), 0, 0); if (S.gulls) gulls(c, t, S.gulls); }
    c.drawImage(st.render(S.id, cam, t, S.layers || st.layers(S.id), o), 0, 0);          // figures stand in front of grass: a name is never covered
    const api = { cam, id: S.id, set: st, t, u, project: (q) => st.project(cam, q), spot: (a, r) => st.spot(S.id, a, r), focus: o.focus, light: (f) => drawLight(c, S, cam, f, t, o.focus) };
    c.save(); S.under?.(c, api, t, u); c.restore();
    const cast = (S.cast?.(t, u) || []).map((f) => ({ f, z: st.project(cam, place(S, f)).z })).sort((a, b) => b.z - a.z);
    for (const { f } of cast) f.draw ? f.draw(c, api, f) : drawLight(c, S, cam, f, t, o.focus);   // f.draw: other actors (people3d.js)
    c.save(); S.over?.(c, api, t, u); c.restore();
  }
  const at = (t) => { let i = shots.findIndex((s) => t < s.b); return i < 0 ? shots.length - 1 : i; };
  return {
    sets: SET, shots,
    draw(ctx, t) {
      const i = at(t), S = shots[i], P = shots[i - 1]; shot(BX, S, t); ctx.drawImage(BUF, 0, 0);
      if (P && S.x > 0 && t < S.a + S.x) { shot(BX, P, t); ctx.save(); ctx.globalAlpha = 1 - K.ease.inOutSine((t - S.a) / S.x); ctx.drawImage(BUF, 0, 0); ctx.restore(); }
    },
    // for renderer/tests/set3d_check.mjs: share of the frame where the camera sees past a plate (must be 0). Outdoors only
    // what lies below the horizon counts (above it an empty pixel is sky); a set without a sky (interior) counts whole.
    empty(t) {
      const S = shots[at(t)], u = prog(S, t), st = SET[S.set], cam = st.camera(S.id, S.cam ? S.cam(u, t) : {}), [c, x] = K.mk(135, 240), wd = S.world?.(t, u);
      const all = st.render(S.id, cam, t, S.layers || st.layers(S.id), { move: S.move?.(t, u), water: S.water?.(t, u), world: wd }); x.drawImage(all, 0, 0, 135, 240); look.at = `${S.set}/${S.id}`; look.slits = slits(K, all, st.hasSky(S.id));
      const hz = st.project(cam, [cam.p[0] + cam.f[0] * 1e4, cam.p[1] + cam.f[1] * 1e4, cam.p[2]]).y / 8, y0 = st.hasSky(S.id) ? Math.min(238, Math.max(0, Math.ceil(hz + 5 + (wd ? (120 * Math.abs(wd.pitch || 0) / cam.tan[1] + 68 * Math.abs(wd.roll || 0)) / 57.3 : 0)))) : 0;      // on board: the sea leans
      const p = x.getImageData(0, y0, 135, 240 - y0).data; let n = 0; for (let k = 3; k < p.length; k += 4) if (p[k] < 250) n++;
      // on board the live sea would fill a missing corner of the deck and hide it: the lowest quarter must be deck without the sea
      const L0 = S.layers || st.layers(S.id); if (wd && L0.includes('water')) { x.clearRect(0, 0, 135, 240); x.drawImage(st.render(S.id, cam, t, L0.filter((l) => l !== 'water'), { move: S.move?.(t, u), sky: false }), 0, 0, 135, 240); const d = x.getImageData(0, 180, 135, 60).data; for (let k = 3; k < d.length; k += 4) if (d[k] < 250) n++; }
      return n / (135 * 240);
    },
  };
}

// For renderer/tests/set3d_check.mjs, filled by empty(t) at every picture: the thin openings through which the sky (or nothing) is seen where the plates should
// meet, above the horizon too: an open joint of planks, a seam between a far mountain and the sea. The open sky is what can be reached from the top of the
// frame through empty points; whatever else is empty, long and thin is an opening [x, y, width, height, points] in the 1080 x 1920 frame.
export const look = { at: '', slits: null };
const slits = (K, cv, sky) => {
  const W = 1080, H = 1920, [, x] = (look.cv ??= K.mk(W, H)); x.clearRect(0, 0, W, H); x.drawImage(cv, 0, 0, W, H);
  const a = x.getImageData(0, 0, W, H).data, m = new Uint8Array(W * H), q = new Int32Array(W * H), out = []; for (let i = 0; i < m.length; i++) m[i] = a[i * 4 + 3] < 250 ? 1 : 0;
  const fill = (seeds) => { let n = 0, h = 0, x0 = W, y0 = H, x1 = 0, y1 = 0; for (const i of seeds) if (m[i]) { m[i] = 0; q[n++] = i; }
    while (h < n) { const i = q[h++], X = i % W, Y = (i / W) | 0; if (X < x0) x0 = X; if (X > x1) x1 = X; if (Y < y0) y0 = Y; if (Y > y1) y1 = Y;
      for (let dy = -1; dy < 2; dy++) for (let dx = -1; dx < 2; dx++) { const u = X + dx, v = Y + dy; if (u >= 0 && v >= 0 && u < W && v < H && m[v * W + u]) { m[v * W + u] = 0; q[n++] = v * W + u; } } }
    return [x0, y0, x1 - x0 + 1, y1 - y0 + 1, n]; };
  if (sky) fill(Array.from({ length: W }, (_, i) => i));
  for (let i = 0; i < m.length; i++) if (m[i]) { const o = fill([i]), len = Math.max(o[2], o[3]), thick = o[4] / len; if (len >= 10 && thick <= 6 && len >= 3 * thick) out.push(o); }
  return out;
};

// helpers for the speakers: the light breathes with the narrator's voice, or swells on each recited word
export const talk = (K, t, a, b) => K.env(t, a, b, 0.4, 0.5) * (0.45 + 0.55 * K.vn1(t * 3.1, 3));
export const onWords = (words, t, from = 0, to = 1e9) => { let v = 0; words.forEach((w, i) => { if (i >= from && i <= to && t >= w.s - 0.05) v = Math.max(v, Math.exp(-(t - w.s) * 2.6)); }); return v; };
