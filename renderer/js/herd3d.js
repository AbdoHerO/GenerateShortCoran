// Animals that walk, and other loops of drawings (the water that boils over the oven): sprites of pipeline/plates3d/herd.py and nuh_yard_oven.py, each drawn
// for one shot (its `view`), in the light of that shot, with its own soft shadow in the picture.
//
//   const H = await herd(K, ['sheep_m:up,by', 'oven:o1'], { base, grade });
//   cast: (t) => [ H.beast('sheep_m', 'up', { at: [x, y, z], ph }) ]        at: where it walks in the world; ph: how many steps it has done (any number)
//   H.step(kind, view)     { stride (m), T (s) } of one full step: ph = metres / stride keeps the feet from sliding, at any pace
// Options of beast(): alpha, blur (px), grade, k (its size; 1). Pure functions of t.
const BASE = '../data/plates3d/herd', GRADE = { sat: 1, con: 0.3, expo: 1, tint: [1, 1, 1] };
const clamp = (x) => Math.min(1, Math.max(0, x));
export async function herd(K, names, { base = BASE, grade: G0 = {} } = {}) {
  const LIB = {}, get = async (u) => { const r = await fetch(u); if (!r.ok) throw new Error('herd3d: missing ' + u); return r; };
  // the same colour grade as the set's shader
  const graded = (bm, { sat, con, expo, tint }) => {
    const [c, x] = K.mk(bm.width, bm.height); x.drawImage(bm, 0, 0); const im = x.getImageData(0, 0, bm.width, bm.height), p = im.data;
    for (let i = 0; i < p.length; i += 4) { if (!p[i + 3]) continue; const r = p[i] / 255 * expo * tint[0], q = p[i + 1] / 255 * expo * tint[1], b = p[i + 2] / 255 * expo * tint[2], l = 0.299 * r + 0.587 * q + 0.114 * b; [r, q, b].forEach((v, j) => { v = clamp(l + (v - l) * sat); p[i + j] = 255 * (v + (v * v * (3 - 2 * v) - v) * con); }); }
    x.putImageData(im, 0, 0); return c;
  };
  for (const n of names) { const [kind, list] = n.split(':'); for (const v of list.split(',')) { const d = `${base}/${kind}/${v}`, m = await (await get(`${d}/meta.json`)).json(); LIB[`${kind}/${v}`] = { m, look: await Promise.all(Array.from({ length: m.n }, async (_, i) => { const b = await createImageBitmap(await (await get(`${d}/${String(i).padStart(2, '0')}.png`)).blob()), g = graded(b, { ...GRADE, ...G0 }); b.close(); return g; })) }; } }
  const big = Object.values(LIB).reduce((a, s) => [Math.max(a[0], s.m.w), Math.max(a[1], s.m.h)], [2, 2]), [BUF, BX] = K.mk(big[0] + 4, big[1] + 4);
  const sheet = (kind, v) => { const s = LIB[`${kind}/${v}`]; if (!s) throw new Error(`herd3d: load '${kind}:${v}' first`); return s; };
  function draw(c, api, f) {
    const s = sheet(f.kind, f.view), { m, look } = s, p = api.project(f.at); if (p.z < 0.5 || f.alpha <= 0.01) return; const x = ((f.ph % 1) + 1) % 1 * m.n, a = Math.floor(x) % m.n, v = x - Math.floor(x), u = m.stride ? clamp((v - 0.5) * 3 + 0.5) : v, k = p.k / m.ppm * f.k;      // legs change quickly from one drawing to the next: no double feet
    const x0 = p.x - m.foot[0] * k, y0 = p.y - m.foot[1] * k; if (x0 > 1090 || x0 + m.w * k < -10) return;
    BX.globalCompositeOperation = 'source-over'; BX.globalAlpha = 1; BX.clearRect(0, 0, m.w + 4, m.h + 4); BX.globalAlpha = 1 - u; BX.drawImage(look[a], 2, 2); BX.globalCompositeOperation = 'lighter'; BX.globalAlpha = u; BX.drawImage(look[(a + 1) % m.n], 2, 2);      // on its way to the next drawing
    c.save(); c.globalAlpha = f.alpha; const bl = Math.max(f.blur, 9 * api.set.coc(p.z, api.focus)); if (bl > 0.4) c.filter = `blur(${bl.toFixed(1)}px)`; c.imageSmoothingQuality = 'high'; c.drawImage(BUF, 0, 0, m.w + 4, m.h + 4, x0 - 2 * k, y0 - 2 * k, (m.w + 4) * k, (m.h + 4) * k); c.restore();
  }
  return { step: (kind, v) => { const { m } = sheet(kind, v); return { stride: m.stride, T: m.T, tall: m.tall }; }, beast: (kind, view, o) => ({ kind, view, ph: 0, alpha: 1, blur: 0, k: 1, ...o, draw }) };
}
