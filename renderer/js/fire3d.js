// The great fire of 21:68-70 (Ibrahim, Part 6): the flame drawings of pipeline/plates3d/fire3d.py laid over the 3D plates, sparks, the light on the land.
//
//   const B = await blaze(K, { base });                                              data/plates3d/fire/tall (or the draft of it)
//   under: B.flames(c, api, t, [[right, ahead, size, moment, alpha], ...], P0, { up })  flames round the point P0, metres seen from the camera; far ones first
// size 1 = 5.7 m high. A larger flame moves slower, as a real one does. Every flame runs in another moment of the loop, every second one is mirrored.
// Pure functions of t.
const get = async (url) => { const r = await fetch(url); if (!r.ok) throw new Error('fire3d: missing ' + url); return r; };

export async function blaze(K, { base = '../data/plates3d', dir = 'fire/tall' } = {}) {
  const url = `${base}/${dir}`, m = await (await get(`${url}/meta.json`)).json(), pics = await Promise.all(Array.from({ length: m.n }, async (_, i) => createImageBitmap(await (await get(`${url}/${String(i).padStart(m.n > 99 ? 3 : 2, '0')}.png`)).blob()))), [BUF, BX] = K.mk(m.w, m.h);
  // the drawing at the moment x of the loop, between two drawings mixed exactly (premultiplied sum)
  const now = (x) => { x = ((x % m.n) + m.n) % m.n; const i = Math.floor(x), u = x - i; BX.globalCompositeOperation = 'copy'; BX.globalAlpha = 1 - u; BX.drawImage(pics[i], 0, 0); BX.globalCompositeOperation = 'lighter'; BX.globalAlpha = u; if (u > 0.02) BX.drawImage(pics[(i + 1) % m.n], 0, 0); BX.globalAlpha = 1; return BUF; };
  // metres [right, ahead] of the point P, as the camera sees it, on the ground
  const spot = (api, P, r, a) => { const f = api.cam.f, n = Math.hypot(f[0], f[1]), F = [f[0] / n, f[1] / n], x = P[0] + F[0] * a + F[1] * r, y = P[1] + F[1] * a - F[0] * r; return [x, y, api.set.groundZ(api.id, x, y)]; };
  return {
    spot,
    flames(c, api, t, list, P, { up = 0, a = 1, wide = 1 } = {}) {
      const L = list.map((q, i) => ({ q, i })).sort((x, y) => y.q[1] - x.q[1]);
      for (const { q: [r, d, s, ph = 0, al = 1], i } of L) {
        const s1 = s * (typeof up === 'function' ? up(i) : 1); if (s1 < 0.03 || al * a < 0.01) continue; const w = spot(api, P, r, d), p = api.project([w[0], w[1], w[2] + (typeof up === 'number' ? up : 0)]); if (p.z < 1) continue;
        const k = p.k * s1 / m.ppm, im = now(t * m.fps / Math.sqrt(Math.max(0.35, s1)) + (ph || i * 0.381 % 1) * m.n); c.save(); c.globalAlpha = al * a; c.translate(p.x, p.y); c.scale(i % 2 ? -k * wide : k * wide, k); c.drawImage(im, -m.foot[0], -m.foot[1]); c.restore();
      }
    },
    // its light in the air round it and on the ground: it breathes with the flames
    shine(c, api, t, P, { r = 9, a = 0.5, z = 1.6, flat = 1, col = [255, 138, 44] } = {}) {
      const w = spot(api, P, 0, 0), p = api.project([w[0], w[1], w[2] + z]); if (p.z < 1) return; const R = p.k * r * (1 + 0.03 * Math.sin(t * 6.1)), k = a * (0.88 + 0.08 * K.vn1(t * 7.3, 5) + 0.06 * Math.sin(t * 11.7)), g = c.createRadialGradient(0, 0, 0, 0, 0, R);
      for (const [q, v] of [[0, 1], [0.18, 0.62], [0.42, 0.26], [0.70, 0.08], [1, 0]]) g.addColorStop(q, `rgba(${col},${(k * v).toFixed(3)})`); c.save(); c.globalCompositeOperation = 'screen'; c.translate(p.x, p.y); c.scale(1, flat); c.fillStyle = g; c.fillRect(-R, -R, 2 * R, 2 * R); c.restore();
    },
    // sparks go up with the hot air, turn, and go out
    sparks(c, api, t, P, { n = 70, spread = [3.2, 2.2], rise = 7.0, life = 2.6, size = 0.030, wind = 0.6, a = 0.9, z0 = 0.4, seed = 0, from = -1e3 } = {}) {
      c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
      for (let i = 0; i < n; i++) {
        const rn = (k) => K.rnd(i + seed * 97, k), T = life * (0.6 + 0.8 * rn(1)), u = t / T + rn(2), cyc = Math.floor(u), age = u - cyc, q = (k) => K.rnd(i + cyc * 131 + seed * 97, k); if ((cyc - rn(2)) * T < from) continue;
        const at = (g) => { const w = spot(api, P, (q(3) - 0.5) * 2 * spread[0] * (1 - 0.35 * g) + 0.5 * Math.sin(g * 7 + 6 * q(4)) * g + wind * g * T, (q(5) - 0.5) * 2 * spread[1]); return api.project([w[0], w[1], w[2] + z0 + rise * (0.35 + 0.65 * q(6)) * Math.pow(g, 0.85)]); }, p = at(age), b = at(Math.max(0, age - 0.022)); if (p.z < 1) continue;
        const k = a * Math.min(1, age * 9) * Math.pow(1 - age, 1.3) * (0.7 + 0.3 * Math.sin(t * 23 + i)); c.strokeStyle = `rgba(255,${Math.round(190 - 110 * age)},${Math.round(90 - 70 * age)},${k.toFixed(3)})`; c.lineWidth = Math.max(1.1, p.k * size * (0.6 + 0.8 * q(7))); c.beginPath(); c.moveTo(b.x, b.y); c.lineTo(p.x, p.y); c.stroke();
      }
      c.restore();
    },
    // thin smoke over the fire or the embers: soft grey puffs that spread and fade
    smoke(c, api, t, P, { n = 16, rise = 5.0, life = 6.5, size = 1.5, wind = 1.6, spread = 1.6, z0 = 0.3, a = 0.10, col = '96,96,112', seed = 0 } = {}) {
      c.save(); for (let i = 0; i < n; i++) {
        const rn = (k) => K.rnd(i + 311 + seed * 53, k), u = t / life + i / n + 0.05 * rn(1), age = u - Math.floor(u), w = spot(api, P, (rn(2) - 0.5) * 2 * spread + wind * age * age * (0.7 + 0.6 * rn(3)) * life * 0.4 + 0.3 * Math.sin(age * 5 + i), (rn(4) - 0.5) * spread), p = api.project([w[0], w[1], w[2] + z0 + rise * age * (0.75 + 0.5 * rn(5))]); if (p.z < 1) continue;
        const r = p.k * size * (0.30 + 1.1 * age), k = a * Math.sin(Math.PI * Math.min(1, age * 1.6 + 0.02) * 0.5) * (1 - age) ** 1.2, g = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, r); g.addColorStop(0, `rgba(${col},${k.toFixed(3)})`); g.addColorStop(0.5, `rgba(${col},${(k * 0.5).toFixed(3)})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(p.x - r, p.y - r, 2 * r, 2 * r);
      } c.restore();
    },
  };
}
