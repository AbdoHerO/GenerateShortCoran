// The ordinary people of the 3D story films: faceless adult men (sprites of pipeline/plates3d/people.py) that stand in the
// 3D sets next to the light figures. Never a prophet or an honoured person: those are light() in story3d.js.
//
//   const P = await people(K, ['sailor1', 'sailor2:beckon,~haul'], { grade, sun });
//   cast: (t) => [ P.man('sailor1', 'beckon', [6.5, 0.9], { from: 5.2, to: 8.4 }), light(...) ]
//
// people(K, names, o)   'man' loads all his actions; 'man:a,b' only these (lighter: one action is about 40 MB in memory);
//                       '~a' the action drawn turned the other way (he looks to the right; the sun still comes from the left).
//                       'stand' comes with beckon, chest, shake and turn (they start and end in it).
//   o.grade             { sat, con, expo, tint } of the shot, as in story3d.js (default: the same values as the sets)
//   o.sun               where the sunlight goes in the world, for the cast shadow (default: lib3d.Set.light); null: no cast shadow
// P.man(man, action, spot, o)   spot: [metres ahead, metres right] of the plate's camera, or { at: [x, y] or [x, y, z] } in the world
//   h                   his height in metres (default: his own, about 1.7-1.83)      flip   he looks to the right
//   from, to            when the action starts and when he goes back to rest, once the gesture he is in is finished (seconds of the
//                       film; before and after it he stands). Without them he is in the action all the time
//   speed               1 = natural; blur (px), alpha, lift (m), shade (1 = as lit, 0.8 = darker), shadow (0..1), grade as above
//   crisp               true: one drawing at a time, the nearest, never two blended (no double sleeve or foot in a fast turn)
//   still               this frame of the action, held (a man who stands with his back to us: 'turn', 16)
//   lit(x, o)           paint light on him inside his own shape ('source-atop' is set; o: { x, y } his feet, ppm, the pixels of a metre)
//   rope                'haul' needs it: the world point [x, y, z] the rope comes from (a ring, the yard, the ship); sag (metres)
// P.walk(man, flip)     [ahead, right] metres per second of his walk away ('turn')
// P.walked(man, s)      how many metres he has walked s seconds after the `from` of 'turn' (0 while he still turns, about 0.7 s): move him
//                       along the direction of P.walk by just this much and his feet do not slide (with `speed`: walked(man, s * speed))
//
// Sailors:   stand, beckon (come aboard), chest (welcome), haul (a rope), coil (a rope), oar (the steering oar).
// Villagers: stand, shake (a calm no), turn (turns his back and walks in).           Pure functions of t.
const BASE = '../data/plates3d/people', DOES = { sailor: ['stand', 'beckon', 'chest', 'haul', 'coil', 'oar'], villager: ['stand', 'shake', 'turn'],
  settler: ['ears'], cloak: ['cover'], elder: ['stand', 'talk', 'turn', 'point', 'laugh'], seated: ['sit', 'listen'], hearer: ['stand', 'stir'] };      // people_nuh.py; people_sit.py (hearer: he sits; 'stand' is his rest)
const GRADE = { sat: 1.18, con: 0.35, expo: 1.08, tint: [1.02, 1, 0.97] }, SUN = [0.86, 0.30, -0.46], BLEND = 0.18;
const get = async (url) => { const r = await fetch(url); if (!r.ok) throw new Error('people3d: missing ' + url); return r; };
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, u) => a + (b - a) * u, sstep = (a, b, x) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };

export async function people(K, names, { grade: G0 = {}, sun = SUN, base = BASE } = {}) {
  const LIB = {}, [BUF, BX] = K.mk(1400, 1100), FX = 700, FY = 980, [SHB, SHX] = K.mk(1080, 1920);
  const jobs = new Set();
  for (const n of names) {
    const [man, list] = n.split(':'), all = DOES[man.replace(/\d+$/, '')]; if (!all) throw new Error('people3d: no man called ' + man);
    const want = list ? list.split(',').map((a) => a.trim()) : all.flatMap((a) => [a, '~' + a]);
    for (const a of want) { if (!all.includes(a.replace('~', ''))) throw new Error(`people3d: ${man} has no action ${a}`); jobs.add(`${man}/${a}`); if (all.includes('stand') && /^~?(beckon|chest|shake|turn|talk|point|laugh)$/.test(a)) jobs.add(`${man}/${a[0] === '~' ? '~' : ''}stand`); }
  }
  // the same colour grade as the set's shader, on the sprite's own colours
  const graded = (bm, g) => {
    const [c, x] = K.mk(bm.width, bm.height); x.drawImage(bm, 0, 0); const im = x.getImageData(0, 0, bm.width, bm.height), p = im.data, { sat, con, expo, tint } = g;
    for (let i = 0; i < p.length; i += 4) {
      if (!p[i + 3]) continue; const r = p[i] / 255 * expo * tint[0], q = p[i + 1] / 255 * expo * tint[1], b = p[i + 2] / 255 * expo * tint[2], l = 0.299 * r + 0.587 * q + 0.114 * b;
      const f = (v) => { v = clamp(l + (v - l) * sat); return 255 * (v + (v * v * (3 - 2 * v) - v) * con); }; p[i] = f(r); p[i + 1] = f(q); p[i + 2] = f(b);
    }
    x.putImageData(im, 0, 0); return c;
  };
  const full = (g) => ({ ...GRADE, ...G0, ...(g || {}) }), gkey = (g) => JSON.stringify(g);
  await Promise.all([...jobs].map(async (j) => {
    const [man, a] = j.split('/'), flip = a[0] === '~', dir = `${base}/${man}/${a.replace('~', '')}`, m = await (await get(`${dir}/meta.json`)).json();
    const load = (p) => Promise.all(Array.from({ length: m.n }, async (_, i) => createImageBitmap(await (await get(`${dir}/${p}${String(i).padStart(2, '0')}.png`)).blob())));
    const [raw, sh] = await Promise.all([load(flip ? 'r' : ''), sun ? load(flip ? 't' : 's') : []]);
    const mask = sh.map((b) => { const [, x] = K.mk(b.width, b.height); x.drawImage(b, 0, 0); const p = x.getImageData(0, 0, b.width, b.height).data, o = new Uint8Array(b.width * b.height); for (let i = 0; i < o.length; i++) o[i] = p[i * 4 + 3]; b.close(); return o; });
    const g = full(); LIB[j] = { m, v: flip ? m.flip : m.main, raw, mask, flip, look: { [gkey(g)]: raw.map((b) => graded(b, g)) } };
  }));
  const sheet = (man, a, flip) => { const s = LIB[`${man}/${flip ? '~' : ''}${a}`]; if (!s) throw new Error(`people3d: load '${man}:${flip ? '~' : ''}${a}' first`); return s; };
  const pics = (s, g) => (s.look[gkey(g)] ||= s.raw.map((b) => graded(b, g)));

  // where the action is at time t: [[frame, share], [next frame, share]]
  const at = (m, s) => {
    const [i0, i1] = m.loop, n = i1 - i0; let x = s * m.fps; if (m.n < 2) return [[0, 1]];
    if (m.mode === 'pingpong') { if (x > i0) { const c = (s - i0 / m.fps) / (m.swing || n / m.fps) % 2, u = c > 1 ? 2 - c : c; x = i0 + n * (0.5 - 0.5 * Math.cos(Math.PI * u)); } } else if (x > i0) { x = i0 + (x - i0) % (n + 1); }
    x = Math.max(0, x); const a = Math.floor(x), u = x - a, b = a + 1 > i1 && m.mode === 'cycle' ? i0 : Math.min(a + 1, m.n - 1); return u < 1e-3 || a === b ? [[a, 1]] : [[a, 1 - u], [b, u]];
  };
  // everything that is shown at time t: [sheet, frame, share] (an action melts into the standing pose at both ends)
  const mix = (f, t) => {
    if (f.still != null) { const s = sheet(f.man, f.action, f.flip); return [[s, Math.min(f.still, s.m.n - 1), 1]]; }
    const S = sheet(f.man, f.action, f.flip), m = S.m, id = +f.man.replace(/\D/g, ''), one = (s, q) => { const p = at(s.m, q); return f.crisp ? [[s, p.reduce((a, b) => (b[1] > a[1] ? b : a))[0], 1]] : p.map(([i, w], k) => [s, i, w, s.v.lean && p[1] ? [s.v.lean[p[0][0]], k ? -p[0][1] : p[1][1]] : null]); };
    const rest = () => (!DOES[f.man.replace(/\d+$/, '')].includes('stand') ? [[S, 0, 1]] : one(sheet(f.man, 'stand', f.flip), t * (0.94 + 0.05 * id) + 1.3 * id + 40));                          // a man without a standing sheet rests in the first drawing of his action
    if (f.action === 'stand') return rest();
    const from = f.from ?? -1e3, s = (t - from) * f.speed, T = (m.loop[1] - m.loop[0] + 1) / m.fps; let w = f.from == null ? 1 : sstep(-BLEND, 0.02, t - from), q = Math.max(0, s);
    if (f.from == null) q = s + 1e3 * f.speed + 0.37 * T * id + T;                                       // always in the action, each man in his own time
    if (f.to != null) {
      if (m.mode === 'cycle') { const end = from + Math.ceil((f.to - from) * f.speed / T - 1e-6) * T / f.speed; w *= 1 - sstep(-0.02, BLEND, t - end); if (f.action === 'turn') w = f.from == null ? 1 : sstep(-BLEND, 0.02, t - from); }
      else {
        const i0 = m.loop[0], a = i0 / m.fps, per = 2 * (m.swing || (m.loop[1] - i0) / m.fps), e = from + (a + Math.max(0, Math.round(((f.to - from) * f.speed - a) / per)) * per) / f.speed;      // he ends the gesture he is in
        if (t > e) { q = Math.max(0, i0 - (t - e) * m.fps * f.speed) / m.fps; w *= 1 - sstep(a / f.speed - BLEND, a / f.speed, t - e); }
      }
    }
    const A = one(S, q); return w > 0.999 ? A : [...A.map(([a, i, v, l]) => [a, i, v * w, l]), ...rest().map(([a, i, v]) => [a, i, v * (1 - w)])];
  };

  function castShadow(c, st, cam, g, f, parts, k, focus, blur) {
    // the man as the sun sees him, laid on the ground (a plane through his feet that follows the slope)
    const n = Math.hypot(...sun), s = sun.map((v) => v / n), hz = Math.hypot(s[0], s[1]), d = [s[0] / hz, s[1] / hz], r = [d[1], -d[0]], gz = f.at?.length > 2 ? null : (x, y) => st.groundZ(f.id, x, y);
    const sl = (e, q) => gz ? clamp((gz(g[0] + e[0] * q, g[1] + e[1] * q) - g[2]) / q, -0.3, 0.3) : 0, sr = sl(r, 0.5), sd = sl(d, 1.6), up = 1 / -s[2] * k;
    const X = [r[0] * k, r[1] * k, sr * k], Y = [d[0] * up, d[1] * up, sd * up], q0 = [g[0] - cam.p[0], g[1] - cam.p[1], g[2] - cam.p[2]], dt = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    // screen = M (a, b, 1), projective; M^-1 gives the point of the picture for each pixel
    const row = (e, t) => [dt(X, e) / t, dt(Y, e) / t, dt(q0, e) / t], A = row(cam.r, cam.tan[0]), B = row(cam.u, cam.tan[1]), C = row(cam.f, 1), M = [...A, ...B, ...C];
    const D = M[0] * (M[4] * M[8] - M[5] * M[7]) - M[1] * (M[3] * M[8] - M[5] * M[6]) + M[2] * (M[3] * M[7] - M[4] * M[6]); if (Math.abs(D) < 1e-9) return;
    const I = [M[4] * M[8] - M[5] * M[7], M[2] * M[7] - M[1] * M[8], M[1] * M[5] - M[2] * M[4], M[5] * M[6] - M[3] * M[8], M[0] * M[8] - M[2] * M[6], M[2] * M[3] - M[0] * M[5], M[3] * M[7] - M[4] * M[6], M[1] * M[6] - M[0] * M[7], M[0] * M[4] - M[1] * M[3]];
    const sm = parts[0][0].m.shadow, W = sm.w, H = sm.h; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const [a, b] of [[-1.5, -0.12], [1.5, -0.12], [-1.5, 2.3], [1.5, 2.3]]) { const z = C[0] * a + C[1] * b + C[2]; if (z < 0.3) return; const x = 540 * (1 + (A[0] * a + A[1] * b + A[2]) / z), y = 960 * (1 - (B[0] * a + B[1] * b + B[2]) / z); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    x0 = Math.max(0, Math.floor(x0)); y0 = Math.max(0, Math.floor(y0)); x1 = Math.min(1080, Math.ceil(x1)); y1 = Math.min(1920, Math.ceil(y1)); const w = x1 - x0, h = y1 - y0; if (w < 2 || h < 2) return;
    const im = SHX.createImageData(w, h), o = im.data, hit = parts.filter((p) => p[2] > 0.004 && p[0].mask.length), force = 255 * f.shadow;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const u = (x0 + i + 0.5) / 540 - 1, v = 1 - (y0 + j + 0.5) / 960, z = I[6] * u + I[7] * v + I[8], a = (I[0] * u + I[1] * v + I[2]) / z, b = (I[3] * u + I[4] * v + I[5]) / z;
      const mx = sm.foot[0] + a * sm.ppm - 0.5, my = sm.foot[1] - b * sm.ppm - 0.5; if (!(mx >= 0 && my >= 0 && mx < W - 1 && my < H - 1)) continue;
      const ix = mx | 0, iy = my | 0, fx = mx - ix, fy = my - iy, e = iy * W + ix; let q = 0;
      for (const [s1, fr, wt] of hit) { const m = s1.mask[fr]; q += wt * ((m[e] * (1 - fx) + m[e + 1] * fx) * (1 - fy) + (m[e + W] * (1 - fx) + m[e + W + 1] * fx) * fy); }
      if (q > 1) { const e4 = (j * w + i) * 4; o[e4] = 44; o[e4 + 1] = 26; o[e4 + 2] = 14; o[e4 + 3] = q / 255 * force * (1 - 0.30 * clamp(b / 1.8)); }
    }
    SHX.clearRect(0, 0, 1080, 1920); SHX.putImageData(im, x0, y0); c.save(); c.globalAlpha = f.alpha; if (blur > 0.4) c.filter = `blur(${blur.toFixed(1)}px)`; c.globalCompositeOperation = 'multiply'; c.drawImage(SHB, x0, y0, w, h, x0, y0, w, h); c.restore();
  }

  function rope(c, st, cam, a, b, sag, k0) {
    const n = 40, P = Array.from({ length: n + 1 }, (_, i) => { const u = i / n; return st.project(cam, [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u) - sag * 4 * u * (1 - u)]); }).filter((p) => p.z > 0.4);
    c.lineCap = 'round'; for (const [col, wd, dx] of [['#6b4a28', 0.024, 0], ['#c29a62', 0.015, -0.003]]) for (let i = 1; i < P.length; i++) { c.strokeStyle = col; c.lineWidth = Math.max(1, wd * P[i].k); c.beginPath(); c.moveTo(P[i - 1].x + dx * P[i].k, P[i - 1].y + dx * P[i].k); c.lineTo(P[i].x + dx * P[i].k, P[i].y + dx * P[i].k); c.stroke(); }
    // the twist of the strands
    c.strokeStyle = 'rgba(80,52,26,0.75)'; let d = 0; for (let i = 1; i < P.length; i++) { const p = P[i - 1], q = P[i], l = Math.hypot(q.x - p.x, q.y - p.y), k = q.k, gap = Math.max(4, 0.045 * k), ux = (q.x - p.x) / l, uy = (q.y - p.y) / l; c.lineWidth = Math.max(0.7, 0.005 * k); for (; d < l; d += gap) { const x = p.x + ux * d, y = p.y + uy * d, e = 0.010 * k; c.beginPath(); c.moveTo(x - uy * e - ux * e, y + ux * e - uy * e); c.lineTo(x + uy * e + ux * e, y - ux * e + uy * e); c.stroke(); } d -= l; }
  }

  const stand = (api, f) => {                                                   // where he stands in the picture, or null
    const st = api.set, g = f.at ? [f.at[0], f.at[1], f.at[2] ?? st.groundZ(api.id, f.at[0], f.at[1])] : st.spot(api.id, ...f.spot), p = st.project(api.cam, g);
    return p.z < 0.6 || f.alpha <= 0.01 ? null : { st, cam: api.cam, g, p, parts: mix(f, api.t), blur: Math.max(f.blur, 9 * st.coc(p.z, api.focus)) };
  };
  // His shadows on the ground: the soft one at his feet and the one the sun throws. All the men of a shot throw theirs before the
  // first of them is drawn, so that no shadow lies over another man. (A film that calls `ground` for every actor first does it itself.)
  function ground(c, api, f) {
    f.done = true; const q = stand(api, f); if (!q) return; const { st, cam, g, p, parts, blur } = q, k = f.h / parts[0][0].m.tall; f.id = api.id;
    const fw = st.project(cam, [g[0] + cam.f[0] * 0.8, g[1] + cam.f[1] * 0.8, g[2]]), fl = Math.max(0.10, Math.abs(p.y - fw.y) / (0.8 * p.k)), rr = p.k * 0.40 * k;
    c.save(); c.globalAlpha = f.alpha * Math.max(0, 1 - 1.4 * f.lift); if (blur > 0.4) c.filter = `blur(${blur.toFixed(1)}px)`; c.translate(p.x, p.y); c.scale(1, fl);
    const e = c.createRadialGradient(0, 0, 0, 0, 0, rr); e.addColorStop(0, 'rgba(38,22,8,0.60)'); e.addColorStop(0.55, 'rgba(38,22,8,0.28)'); e.addColorStop(1, 'rgba(38,22,8,0)'); c.fillStyle = e; c.fillRect(-rr, -rr, 2 * rr, 2 * rr); c.restore();
    if (sun && f.shadow > 0) castShadow(c, st, cam, g, f, parts, k, api.focus, blur);
  }
  // a drawing on its way to the next one (`lean`, people.py): each row slides, so that the two outlines lie on each other while they fade
  function slide(P, x, y, [L, u]) {
    const n = L.length, H = P.height; for (let q = 0; q < H; q += 4) { const b = clamp((q + 2) / H * n - 0.5, 0, n - 1), i = Math.min(n - 2, Math.floor(b)), h = Math.min(4, H - q); BX.drawImage(P, 0, q, P.width, h, x + u * lerp(L[i], L[i + 1], b - i), y + q, P.width, h); }
  }
  let shown = [], busy = false;                                                  // the men of the shot that is being drawn

  function draw(c, api, f) {
    if (!f.done) { busy = true; for (const o of shown.includes(f) ? shown : [f]) if (!o.done) ground(c, api, o); } busy = true;
    const q = stand(api, f); if (!q) return; const { st, cam, g, p, parts, blur } = q, m = parts[0][0].m, k = f.h / m.tall, s = p.k * k / m.ppm, gr = full(f.grade);
    // the rope beyond his front hand
    if (f.action === 'haul') {
      if (!f.rope) throw new Error("people3d: 'haul' needs rope: [x, y, z], the point the rope comes from");
      const w = parts.filter((x) => x[0].m.action === 'haul'), W = w.reduce((a, x) => a + x[2], 0); if (W > 0.5) {
        const pt = [0, 1, 2].map((i) => w.reduce((a, x) => a + x[2] * x[0].m.points[x[1]].rope[i], 0) / W * k), l = Math.hypot(cam.f[0], cam.f[1]), fx = [cam.f[0] / l, cam.f[1] / l], rx = [fx[1], -fx[0]], e = (f.flip ? -1 : 1) * pt[0];
        c.save(); c.globalAlpha = f.alpha; if (blur > 0.4) c.filter = `blur(${blur.toFixed(1)}px)`; rope(c, st, cam, [g[0] + rx[0] * e + fx[0] * pt[1], g[1] + rx[1] * e + fx[1] * pt[1], g[2] + pt[2] + f.lift], f.rope, f.sag, k); c.restore();
      }
    }
    BX.globalCompositeOperation = 'source-over'; BX.globalAlpha = 1; BX.clearRect(0, 0, 1400, 1100); BX.globalCompositeOperation = 'lighter';
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const [S, i, w, l] of parts) { if (w < 0.004) continue; const [ax, ay] = S.v.foot, x = Math.round(FX - ax), y = Math.round(FY - ay), P = pics(S, gr)[i]; BX.globalAlpha = w; if (l) slide(P, x, y, l); else BX.drawImage(P, x, y); x0 = Math.min(x0, x - (l ? 32 : 0)); y0 = Math.min(y0, y); x1 = Math.max(x1, x + P.width + (l ? 32 : 0)); y1 = Math.max(y1, y + P.height); }
    if (f.shade !== 1) { BX.globalAlpha = 1; BX.globalCompositeOperation = 'source-atop'; BX.fillStyle = f.shade < 1 ? `rgba(18,14,22,${1 - f.shade})` : `rgba(255,244,225,${f.shade - 1})`; BX.fillRect(0, 0, 1400, 1100); }
    if (f.lit) { BX.globalAlpha = 1; BX.globalCompositeOperation = 'source-atop'; f.lit(BX, { x: FX, y: FY, ppm: m.ppm }); }
    c.save(); c.globalAlpha = f.alpha; if (blur > 0.4) c.filter = `blur(${blur.toFixed(1)}px)`; c.imageSmoothingQuality = 'high';
    c.drawImage(BUF, x0, y0, x1 - x0, y1 - y0, p.x + (x0 - FX) * s, p.y - f.lift * p.k + (y0 - FY) * s, (x1 - x0) * s, (y1 - y0) * s); c.restore();
  }

  return {
    walked(man, s) { const { way: w, fps, loop, speed } = (LIB[`${man}/turn`] || LIB[`${man}/~turn`]).m, k = Math.max(0, s * fps), i = Math.floor(k); return k >= loop[0] ? w[loop[0]] + speed * (s - loop[0] / fps) : lerp(w[i], w[i + 1], k - i); },
    walk(man, flip = false) { const { speed, heading } = sheet(man, 'turn', flip).m, a = heading * Math.PI / 180; return [-Math.cos(a) * speed, Math.sin(a) * speed * (flip ? -1 : 1)]; },
    man(man, action, spot, o = {}) {
      const S = sheet(man, action, !!o.flip), f = { man, action, h: S.m.tall, flip: false, speed: 1, blur: 0, alpha: 1, lift: 0, shade: 1, shadow: 0.55, sag: 0.25, ...o, draw, ground };
      if (Array.isArray(spot)) f.spot = spot; else f.at = spot.at; if (busy) { shown = []; busy = false; } shown.push(f); return f;
    },
  };
}
