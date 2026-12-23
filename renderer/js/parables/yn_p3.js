// Yunus, Part 3 «دعاء في الأعماق» (21:87-88): the sea at night, then the deep, where his light is the only light; at the end the first grey of dawn.
// Places: all live, no new plate: ocean3d.js over the camera of storm3d s2 (no ship any more), deep3d.js over the camera of deep3d d1.
// LOOK: black-green #050b0d, water #0d3138, night clouds #161f22, dawn grey #8fa09c; the blue light #6fc0ff is the only light.
// PICTURE RULES: Yunus (peace be upon him) is only the blue labelled light, in the middle of the dark. The fish is not seen any more: inside it there is
// only darkness and his light. His call is Quran: only the reciter says it, over ONE long quiet shot; the light breathes with the recited words.
// What Allah does has no picture: at the words of the answer and of the rescue (21:88, words 1-5) nothing changes, not even the breathing of the light.
// The hour changes after them, very slowly: the same water, the surface above it in the first grey of a day; no ray, no disc, no glow from above,
// and he does not move.
// Every time comes from render_data (narration marks, recited words, cards).
//
// SHOTS   cover   the light alone in the deep, the night surface far above it
//   long   21:87, up to «والحبس»            hard cut: one long quiet take over the night sea, no ship; his light small under the surface
//   far    «والتقمه الحوت في البحر»         hard cut: under water, his light small; the far soft shadow of Part 2 passes behind it (no mouth, it does not come near)
//   night  «فنادى ربه في ظلمات الليل»       hard cut: close over the same sea, now without a light; the lens goes down into it
//   deep   «والبحر»                          under the surface: we sink, it is lost above us
//          «وبطن الحوت»                      nothing but the dark; the light comes up into the picture from below, far away
//          21:87                             the same take: nearer, very slowly, half a circle around the light
//          21:88, words 1-5                  unchanged
//          21:88, from word 6                the dark grows a little less; the lens looks up along the light: the calm surface, grey
//   end card                                 the grey surface from below, the light at the foot of the picture
import { film, light } from '../story3d.js';
import { ocean } from '../ocean3d.js';
import { deep } from '../deep3d.js';

let F;

async function setup(K, D) {
  const L = K.lerp, io = K.ease.inOutSine, P = K.prog, ss = K.sstep, mk = (n, i) => D.narration[n].marks[i][1], W = D.quran[0].words, A = D.quran[1].words, out = K.card('outro').start, dur = D.duration;
  const T = { long: K.card('hook').end + 0.15, far: mk(0, 14) - 0.12, night: mk(0, 18) - 0.08, sea: mk(0, 23) - 0.06, belly: mk(0, 24), call: W[0].s, said: W[W.length - 1].e, saved: A[4].e + 0.05, rest: A[A.length - 1].e + 0.4, end: out };
  // the YouTube version plays the film faster in the recited slots: what lives by itself (haze, the rhythm of the light) keeps the clock on the wall
  const own = (t) => { const w = K.warp; if (!w) return t; const i = Math.max(1, w.findIndex(([, f], k) => k && t <= f)), [a0, f0] = w[i - 1], [a1, f1] = w[i]; return a0 + (t - f0) * (a1 - a0) / (f1 - f0); };
  const sea = ocean({ seed: 5, slow: 0.75, waves: [[88, 2.5, 0], [57, 1.3, 14], [39, 0.75, -20]], chop: 1.0 }), calm = ocean({ seed: 5, slow: 0.7, waves: [[88, 0.9, 0], [57, 0.6, 14], [39, 0.4, -20]], chop: 0.8 }), under = deep({ length: 32 }), NOW = D.clock?.night ?? 210;
  const NIGHT = { sat: 1.0, con: 0.30, expo: 1.30, tint: [1, 1, 1] }, DEEP = { sat: 1.0, con: 0.28, expo: 1.0, tint: [1, 1, 1] };
  const SKY = { dir: [0.10, 0.90, 0.30], dark: '#161f22', light: '#8fa6a9', k: 0.32 };
  const aim = (st, id, c, p, x, y) => { const o = { yaw: 0, pitch: 0, ...c }; for (let i = 0; i < 6; i++) { const cam = st.camera(id, o), s = st.project(cam, p), k = 57.3 * cam.tan[1] / 960; o.yaw += (s.x - x) * k; o.pitch -= (s.y - y) * k; } return o; };
  const rise = (id, c, h) => { const m = F.sets.storm3d.meta(id); return { ...c, y: (c.y || 0) + h * m.u[2], z: (c.z || 0) + h * m.f[2] }; };
  // ---- the deep. HIM: where his light stands, the whole part; a lens at a place of the world, given in the camera of the plate
  const HIM = [0, 0, -15], d1 = () => F.sets.deep3d, from = (x, y, z) => { const m = d1().meta('d1'), o = [x - m.p[0], y - m.p[1], z - m.p[2]], q = (v) => o[0] * v[0] + o[1] * v[1] + o[2] * v[2]; return { x: q(m.r), y: q(m.u), z: q(m.f) }; };
  // the way of the lens: distance to the light, half a circle around it, height above its foot
  const near = (t) => L(Math.log(16.5), Math.log(6.3), 0.36 * Math.sin(Math.PI / 2 * P(t, T.belly, T.call + 2.5)) + 0.64 * (P(t, T.belly, T.end) * 0.55 + 0.45 * io(P(t, T.belly, T.end))));
  const haze = (t) => { const v = own(t), p = P(v, own(T.belly - 0.5), own(T.call + 3)); return v + 8 * (p - 0.09 * Math.sin(2 * Math.PI * p)); };                        // the haze drifts faster while the words of the tafsir are spoken
  const sunk = (t) => io(P(t, T.sea - 0.55, T.belly + 1.2));
  const eye = (t) => { const low = io(P(t, T.saved, T.end + 0.3)), d = Math.exp(near(t)) + 1.6 * low, a = L(-0.42, 0.42, io(P(t, T.belly, T.end))), z = L(-0.9, HIM[2] + L(1.5, 0.5, P(t, T.belly, T.said)), sunk(t)) - 3.4 * low;
    return [d * Math.sin(a), -d * Math.cos(a), z + 0.05 * Math.sin(own(t) * 0.7)]; };
  const deepCam = (t) => { const e = eye(t), up = io(P(t, T.rest + 0.25, T.end + 0.5)), k = sunk(t), a = aim(d1(), 'd1', from(...e), HIM, 540, L(1075, 1800, up)); return { ...a, yaw: a.yaw - 27 * (1 - io(P(t, T.belly - 0.25, T.belly + 1.9))), pitch: L(17, a.pitch, io(k)), roll: 0.8 * Math.sin(own(t) * 0.23) }; };
  const coverCam = (t) => { const u = P(t, 0, T.long); return aim(d1(), 'd1', from(L(-1.0, 0.6, u), L(-11.8, -10.8, u), HIM[2] - 1.0), HIM, 540, 1130); };
  // ---- the long take: over the calm sea, slowly up and nearer; he is under the surface, a little ahead of the lens
  const SPOT = [-4.4, -8.8], below = (t) => calm.height(...SPOT, NOW + t, 4) - 2.5;
  const longCam = (t) => { const u = P(t, T.long, T.far), e = io(u), go = L(-5, 6.5, 0.35 * u + 0.65 * e), x = -18 + 0.52 * go, y = -31 + 0.85 * go, c = rise('s2', { x: L(-2.4, 1.6, e), z: go }, L(3.2, 7.4, e) + 0.45 * calm.height(x, y, NOW + t, 3));
    return { ...aim(F.sets.storm3d, 's2', c, [...SPOT, below(t) + 0.8], L(610, 520, e), L(760, 900, e)), roll: 0.9 * Math.sin(t * 0.7) }; };
  // ---- the far shadow behind him, high and wide; it only goes past
  const farCam = (t) => { const u = P(t, T.far, T.night); return aim(d1(), 'd1', from(L(-2.6, -1.2, u), L(-19.5, -17.2, u), HIM[2] - 2.2), HIM, L(470, 500, u), 1090); };
  const shadow = (t) => { const s = t - T.far, cam = d1().camera('d1', farCam(t)), x = L(0.42, 0.10, P(t, T.far, T.night)) * cam.tan[0], y = 0.42 * cam.tan[1], d = 70; return { p: [0, 1, 2].map((i) => cam.p[i] + d * (cam.f[i] + x * cam.r[i] + y * cam.u[i])), head: 192, swim: 2 + s * 1.5 }; };
  // the light is steady; only with the words of his own call (from the 15th word of 21:87) it breathes, very little
  // (told, not recited, on YouTube: there it only breathes, slowly)
  const breath = (t) => K.warp ? 0.5 * (0.5 - 0.5 * Math.cos((own(t) - own(T.call)) * 1.45)) * ss(T.call, T.call + 0.8, t) * (1 - ss(T.said, T.said + 0.8, t)) : W.slice(14).reduce((v, w) => Math.max(v, ss(w.s - 0.12, w.s + 0.25, t) * Math.exp(-Math.max(0, t - w.s - 0.25) * 1.0)), 0) * (1 - ss(T.said, T.said + 0.8, t));
  const speed = (t) => { const a = eye(t - 0.012), b = eye(t + 0.012); return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; };
  const him = (t, o = {}) => light('yunus', 0, { at: HIM, float: true, say: 0.24 * breath(t), tilt: 0.04 * Math.sin(own(t) * 0.9), ...o });
  // air around the lens as it goes under
  const air = (c, t) => { const s = t - T.sea; if (s < 0 || s > 1.4) return; c.save(); for (let i = 0; i < 120; i++) { const r = (k) => K.rnd(i, k + 40), t0 = 0.55 * r(1) * r(1), g = s - t0; if (g < 0 || g > 0.9) continue; const R = 3 + 26 * r(2) ** 3, x = 1080 * r(3) + 24 * Math.sin(g * 11 + i), y = 1950 - 2300 * r(4) ** 0.7 * g - 420 * g * g - 900 * r(5) * (0.3 + g), a = Math.min(1, g * 9) * (1 - g / 0.9);
    c.strokeStyle = `rgba(150,182,180,${(0.55 * a).toFixed(3)})`; c.lineWidth = Math.max(0.8, R * 0.14); c.fillStyle = `rgba(110,150,148,${(0.10 * a).toFixed(3)})`; c.beginPath(); c.arc(x, y, R, 0, 7); c.fill(); c.stroke(); c.fillStyle = `rgba(214,232,230,${(0.6 * a).toFixed(3)})`; c.beginPath(); c.arc(x - R * 0.35, y - R * 0.35, Math.max(0.6, R * 0.16), 0, 7); c.fill(); } c.restore(); };
  // the water closes over the lens: dark, with a torn, brighter edge
  const close = (c, q, t) => { if (q <= 0) return; const top = L(2080, -260, q), y = (x) => top + 0.10 * (x - 540) + 46 * Math.sin(x * 0.0050 + t * 5) + 18 * Math.sin(x * 0.015 - t * 9) + 6 * Math.sin(x * 0.047 + t * 13), path = (d) => { c.beginPath(); c.moveTo(-20, 1940); for (let x = -20; x <= 1100; x += 12) c.lineTo(x, y(x) + d); c.lineTo(1100, 1940); c.closePath(); };
    c.save(); const g = c.createLinearGradient(0, top - 60, 0, top + 560); g.addColorStop(0, 'rgba(38,70,66,0.55)'); g.addColorStop(0.12, 'rgba(22,48,47,0.92)'); g.addColorStop(0.5, 'rgba(11,27,29,0.98)'); g.addColorStop(1, 'rgba(7,17,20,1)'); c.fillStyle = 'rgba(70,104,98,0.28)'; path(-14); c.fill(); c.fillStyle = g; path(0); c.fill(); c.clip();
    for (let i = 0; i < 200; i++) { const x = K.rnd(i, 61) * 1080, d = 380 * K.rnd(i, 62) ** 2.4, R = 1.5 + 8 * K.rnd(i, 63) ** 3; c.fillStyle = `rgba(160,178,178,${(0.36 * (1 - d / 390)).toFixed(3)})`; c.beginPath(); c.ellipse(x, y(x) + 6 + d, R * 1.3, R, 0, 0, 7); c.fill(); } c.restore(); };
  const NIGHTSKY = { col: '#58716f', dark: '#0a1c1e', murk: 0.085, slope: 1.0 };

  const shots = [
    { a: 0, b: T.long, set: 'deep3d', id: 'd1', layers: ['water'], grade: DEEP, cam: (u, t) => coverCam(t),
      water: (t) => under.at(t, { light: { p: [HIM[0], HIM[1], HIM[2] + 0.8], k: 1.15 + 0.10 * Math.sin(t * 1.7) }, top: 0.9, dark: 0.25, veil: 1.6, wash: 0.6, surface: { ...NIGHTSKY, k: 0.9, murk: 0.034 } }),
      under: (c, api, t) => under.specks(c, api, t, { at: [0, 0, HIM[2] + 0.8], amb: 0.10 }), cast: (t) => [him(t, { say: 0.12 + 0.08 * Math.sin(t * 1.7) })] },
    { a: T.long, b: T.far, set: 'storm3d', id: 's2', layers: ['water'], grade: NIGHT, drift: 0.0016, cam: (u, t) => longCam(t),
      water: (t) => calm.at(NOW + t, { sky: SKY, mist: '#1c2729', foamK: 0.45, under: { p: [...SPOT, below(t) + 0.8], k: 1.0 + 0.08 * Math.sin(t * 1.3) } }),
      cast: (t) => [light('yunus', 0, { at: [...SPOT, below(t)], float: true, blur: 3, alpha: 0.80, name: 0.9, say: 0, tilt: 0.05 * Math.sin(t * 1.1) })] },
    { a: T.far, b: T.night, set: 'deep3d', id: 'd1', layers: ['water'], grade: DEEP, cam: (u, t) => farCam(t),
      water: (t) => { const f = shadow(t); return under.at(t, { skin: 0.02, fish: { ...f, k: 0.95, rim: 0 }, back: { p: f.p, k: 0.42, wide: 12 }, light: { p: [HIM[0], HIM[1], HIM[2] + 0.8], k: 1.0 }, top: 0.9, dark: 0.1, veil: 1.8, wash: 0.55, surface: { ...NIGHTSKY, k: 0.8, murk: 0.034 } }); },
      under: (c, api, t) => under.specks(c, api, t, { at: [0, 0, HIM[2] + 0.8], amb: 0.10, flow: 1.6 }), cast: (t) => [him(t, { say: 0 })] },
    { a: T.night, b: T.sea, set: 'storm3d', id: 's2', layers: ['water'], grade: NIGHT, drift: 0.0016,
      water: (t) => sea.at(NOW + t, { sky: SKY, mist: '#1c2729', foamK: 0.7 }),
      cam: (u, t) => { const go = 3.0 * (t - T.night), x = -18 + 0.52 * go, y = -31 + 0.85 * go, w = Math.max(0.6 * sea.height(x, y, NOW + t, 4), sea.clear(x, y, 19, 31, NOW + t) - 1.7), d = K.ease.inCubic(P(t, T.sea - 0.55, T.sea)); return rise('s2', { z: go, pitch: L(-3.4, -5.0, u) - 3 * d, roll: 1.4 * Math.sin(t * 0.8) }, w - 3.0 * d); },
      over: (c, api, t) => close(c, io(P(t, T.sea - 0.36, T.sea)), t) },
    { a: T.sea, b: dur + 1, set: 'deep3d', id: 'd1', layers: ['water'], grade: DEEP, cam: (u, t) => deepCam(t),
      water: (t) => { const day = ss(T.saved, T.end + 1.8, t), dawn = day > 0;
        return under.at(haze(t), { light: { p: [HIM[0], HIM[1], HIM[2] + 0.8], k: (0.9 + 0.06 * Math.sin(own(t) * 1.3) + 0.55 * breath(t)) * L(1, 0.8, day) }, veil: 2.2, wash: 0.45, top: L(0.75, 1.25, day), dark: L(ss(T.sea + 0.3, T.belly + 0.7, t), 0.30, day), topC: dawn ? '#5d8079' : undefined,
          surface: dawn ? { k: day, col: '#8fa09c', dark: '#1a3a39', murk: 0.024, slope: 0.62 } : { ...NIGHTSKY, k: 1 - ss(T.belly - 0.1, T.belly + 0.7, t) } }); },
      under: (c, api, t) => under.specks(c, api, haze(t), { n: 260, at: [0, 0, HIM[2] + 0.8], amb: L(0.10 * (1 - ss(T.belly, T.belly + 0.8, t)) + 0.025, 0.12, ss(T.saved, T.end, t)), k: 1 + 0.4 * breath(t), blur: speed(t) }),
      over: (c, api, t) => air(c, t), cast: (t) => [him(t)] },
  ];
  F = await film(K, D, { base: D.base3d, sets: { storm3d: ['s2'], deep3d: ['d1'] }, shots });
}

export default {
  style: 'story', setup, draw: (c, t) => F.draw(c, t), empty: (t) => F.empty(t),
  hookRegion: { top: 250, bottom: 690 }, hookBias: 0.12, endRegion: { top: 220, bottom: 1180 }, endBias: 0.2,
  scrim: 0.22, hookShimmer: 0, vignette: 0.30, grain: 0.02,
};
