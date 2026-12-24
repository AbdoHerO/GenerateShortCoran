// Animals that walk, and other loops of drawings (the water that boils over the oven): sprites of pipeline/plates3d/herd.py and nuh_yard_oven.py, each drawn
// for one shot (its `view`), in the light of that shot, with its own soft shadow in the picture.
//
//   const H = await herd(K, ['sheep_m:up,by', 'oven:o1'], { base, grade });
//   cast: (t) => [ H.beast('sheep_m', 'up', { at: [x, y, z], ph }) ]        at: where it walks in the world; ph: how many steps it has done (any number)
//   H.step(kind, view)     { stride (m), T (s) } of one full step: ph = metres / stride keeps the feet from sliding, at any pace
//   a loop without a stride (an animal that grazes, herd.py `graze`): ph = seconds / T
//   go: [x, y, z]          the way of one metre of its walk, in the world. Between two drawings the feet then stay where they stand and only the body goes on
// Options of beast(): alpha, blur (px), grade, k (its size; 1), crisp (near the lens: one drawing at a time, so no leg shows double). Pure functions of t.
const BASE = '../data/plates3d/herd', GRADE = { sat: 1, con: 0.3, expo: 1, tint: [1, 1, 1] };
const clamp = (x) => Math.min(1, Math.max(0, x));
export async function herd(K, names, { base = BASE, grade: G0 = {} } = {}) {
  const M = 24, LIB = {}, get = async (u) => { const r = await fetch(u); if (!r.ok) throw new Error('herd3d: missing ' + u); return r; };
  // the same colour grade as the set's shader
  const graded = (bm, { sat, con, expo, tint }, soft = 0) => {
    const [c, x] = K.mk(bm.width, bm.height); x.drawImage(bm, 0, 0); const im = x.getImageData(0, 0, bm.width, bm.height), p = im.data;
    const e = Math.round(soft), W = bm.width, Hh = bm.height, sm = (d) => d >= e ? 1 : d <= 0 ? 0 : (d / e) ** 2 * (3 - 2 * d / e);                      // the shadow ends softly at the sides and below, never at the edge of the drawing
    if (e > 1) for (let y = 0; y < Hh; y++) { const q = sm(Hh - 1 - y); for (let x1 = 0; x1 < W; x1++) { const w = q * sm(x1) * sm(W - 1 - x1); if (w < 1) p[(y * W + x1) * 4 + 3] *= w; } }
    for (let i = 0; i < p.length; i += 4) { if (!p[i + 3]) continue; const r = p[i] / 255 * expo * tint[0], q = p[i + 1] / 255 * expo * tint[1], b = p[i + 2] / 255 * expo * tint[2], l = 0.299 * r + 0.587 * q + 0.114 * b; [r, q, b].forEach((v, j) => { v = clamp(l + (v - l) * sat); p[i + j] = 255 * (v + (v * v * (3 - 2 * v) - v) * con); }); }
    x.putImageData(im, 0, 0); return c;
  };
  for (const n of names) { const [kind, list] = n.split(':'); for (const v of list.split(',')) { const d = `${base}/${kind}/${v}`, m = await (await get(`${d}/meta.json`)).json(); LIB[`${kind}/${v}`] = { m, look: await Promise.all(Array.from({ length: m.n }, async (_, i) => { const b = await createImageBitmap(await (await get(`${d}/${String(i).padStart(2, '0')}.png`)).blob()), g = graded(b, { ...GRADE, ...G0 }, m.tall ? 0.12 * m.ppm * Math.min(1, m.tall) : 0); b.close(); return g; })) }; } }
  const big = Object.values(LIB).reduce((a, s) => [Math.max(a[0], s.m.w), Math.max(a[1], s.m.h)], [2, 2]), [BUF, BX] = K.mk(big[0] + 2 * M, big[1] + 2 * M);
  const sheet = (kind, v) => { const s = LIB[`${kind}/${v}`]; if (!s) throw new Error(`herd3d: load '${kind}:${v}' first`); return s; };
  function draw(c, api, f) {
    const s = sheet(f.kind, f.view), { m, look } = s, p = api.project(f.at); if (p.z < 0.5 || f.alpha <= 0.01) return; const x = ((f.ph % 1) + 1) % 1 * m.n, a = Math.floor(x) % m.n, v = x - Math.floor(x), u = !m.stride ? v : f.crisp ? +(v >= 0.5) : clamp((v - 0.5) * 3 + 0.5), k = p.k / m.ppm * f.k;      // legs change quickly from one drawing to the next: no double feet
    const x0 = p.x - m.foot[0] * k, y0 = p.y - m.foot[1] * k; if (x0 > 1090 + M * k || x0 + m.w * k < -10 - M * k) return;
    // each drawing has its feet where they stood when it was their turn, its body where it is now; the legs lean between them
    const H = Math.round(0.5 * (m.tall || 1) * m.ppm), top = Math.max(1, m.foot[1] - H), put = (i, q, al) => {
      if (al <= 0) return; let ox = 0, oy = 0; if (f.go && m.stride) { const d = q * m.stride / m.n, e = api.project([0, 1, 2].map((j) => f.at[j] + f.go[j] * d)); ox = (e.x - p.x) / k; oy = (e.y - p.y) / k; }
      BX.globalAlpha = al; if (!ox && !oy) { BX.setTransform(1, 0, 0, 1, M, M); BX.drawImage(look[i], 0, 0); return; }
      BX.setTransform(1, 0, 0, 1, M, M); BX.drawImage(look[i], 0, 0, m.w, top, 0, 0, m.w, top); BX.setTransform(1, 0, ox / H, 1 + oy / H, M - ox * top / H, M - oy * top / H); BX.drawImage(look[i], 0, top, m.w, m.h - top, 0, top, m.w, m.h - top);
    };
    BX.setTransform(1, 0, 0, 1, 0, 0); BX.globalCompositeOperation = 'source-over'; BX.globalAlpha = 1; BX.clearRect(0, 0, BUF.width, BUF.height); put(a, -v, 1 - u); BX.globalCompositeOperation = 'lighter'; put((a + 1) % m.n, 1 - v, u);      // on its way to the next drawing
    const w = m.w + 2 * M, h = m.h + 2 * M; c.save(); c.globalAlpha = f.alpha; const bl = Math.max(f.blur, 9 * api.set.coc(p.z, api.focus)); if (bl > 0.4) c.filter = `blur(${bl.toFixed(1)}px)`; c.imageSmoothingQuality = 'high'; c.drawImage(BUF, 0, 0, w, h, x0 - M * k, y0 - M * k, w * k, h * k); c.restore();
  }
  return { step: (kind, v) => { const { m } = sheet(kind, v); return { stride: m.stride, T: m.T, tall: m.tall }; }, beast: (kind, view, o) => ({ kind, view, ph: 0, alpha: 1, blur: 0, k: 1, ...o, draw }) };
}
