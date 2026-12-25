// shadow_play backend: a prison pit cut through the earth, and the same place above the ground at night (« أسير في الجب »).
// pit: a bottle-shaped cistern in the rock, floor x 250..830, neck and lid above x 540. Scene variant (a number, or [from, to] = changes over the
// scene, or [from, to, at, dur] in story seconds): lid 0..1 = how far it is open (a shaft of light falls on the floor), marks 0..60 = strokes scratched on
// the wall at x 290..470, tunnel 0..1 = how far somebody has dug from the ruin at x 1440 (1 = through: one can walk in from x 1300 to x 850).
// {"outside": true} = 'pit~': the castle yard, the lid at x 540, the ruined house at x 1300. Nobody is in the paper; no cross, no banner.
import { TAU, clamp, lerp, hash, noise1, rng, P, cr, pg, rr, dots, dot, almond, ell, arch, poly, mix, LN, QN } from './style_shadow_lib.js';
import { band, X0, XW, WD, DARK, IRON, WARM, skyline } from './style_shadow_sets.js';
import { shrub, shift } from './style_shadow_wide.js';

const FT = 640, INK = '#2A1208', D1 = 1, TOP = -940, EARTH = '#6E4527', LX = 196, RX = 884, ROOF = -664, EX = 1440;
// a value of the variant at this moment
export const at = (h, k) => { const q = h.v?.variant?.[k]; if (Array.isArray(q)) { const [a, b, t0 = h.v.S.t0, d = h.v.S.t1 - h.v.S.t0] = q, u = clamp((h.t - t0) / Math.max(0.05, d)); return a + (b - a) * (q.length > 2 ? u * u * (3 - 2 * u) : u); } return q === true ? 1 : +q || 0; };

const HOLE = [[LX, FT, 1], [LX - 6, 0], [LX - 22, -250], [LX + 12, -500], [LX + 122, -676], [440, -762], [474, -812], [478, TOP, 1], [602, TOP, 1], [606, -812], [640, -762], [RX - 122, -676], [RX - 12, -500], [RX + 22, -250], [RX + 6, 0], [RX, FT, 1]];
const hole = () => cr(...HOLE);
// layers of earth: wavy bands, stones, roots from above
function strata(p, y0, seed, col, a) { p.line(P((q) => { for (const o of [0, 9]) { q.moveTo(X0, y0 + o); for (let x = X0; x <= X0 + XW; x += 90) q.lineTo(x, y0 + o + 26 * noise1(x / 420, seed) + 8 * noise1(x / 90, seed + 3)); } }), col, 4, a); }
function stones(p, n, seed, y0, y1, k = 1) {
  const inside = (x, y) => x > LX - 70 && x < RX + 70 && y > ROOF - 190 || x > 440 && x < 640;
  for (let i = 0; i < n; i++) { const x = (WD ? -900 : -300) + hash(i, seed) * (WD ? 3000 : 1700), y = lerp(y0, y1, hash(i, seed + 1)), r = (12 + 34 * hash(i, seed + 2) ** 2) * k; if (inside(x, y)) continue; const R = rng(i * 91 + seed), pt = Array.from({ length: 7 }, (_, j) => { const b = (j / 7) * TAU, q = r * (0.78 + 0.34 * R()); return [x + Math.cos(b) * q * 1.3, y + Math.sin(b) * q * 0.82]; }); p.cut(cr(...pt), ['#A07C54', '#8A6644', '#B08E64', '#7A5838'][i % 4], { lw: 2 }); p.line(QN(x - r * 0.7, y - r * 0.3, x, y - r * 0.66, x + r * 0.6, y - r * 0.26), '#F0D4A0', 2.4, 0.35); }
}
function roots(p, x, y, L, seed) { p.line(P((q) => { for (let i = 0; i < 6; i++) { const a = (i - 2.5) * 0.24, l = L * (0.6 + 0.5 * hash(i, seed)); let X = x + i * 7, Y = y; q.moveTo(X, Y); for (let j = 1; j < 7; j++) { X += Math.sin(a + 0.6 * noise1(j * 0.9 + i, seed)) * l / 6; Y += l / 6; q.lineTo(X, Y); } } }), '#3E2412', 4, 0.75); }

// ---------------------------------------------------------------- under the ground
const pit = {
  own: 1, layers: [
    { d: 2.4, u: 0.2, paint(p) {
      // sky above, the masonry of the cistern below: rough courses, damp patches, an old iron ring
      p.g.fillStyle = p.col('#D9C39A'); p.g.fillRect(X0, -1900, XW, 1900 + FT); const R = rng(77); p.cut(rr(X0, -1120, XW, 1120 + FT), '#B98C5A', { flat: 0, lw: 0 });
      for (let r = 0, y = 34; y > -1120; r++) { const h = 62 + 22 * R(); let x = -40 + 60 * R(); while (x < 1130) { const w = 74 + 92 * R(), k = R(); p.cut(rr(x + 3, y - h + 3, w - 6, h - 6, 13), k < 0.25 ? '#A67A4C' : k < 0.5 ? '#C79C68' : k < 0.9 ? '#B98C5A' : '#93683E', { lw: 2.2 }); if (k > 0.55) p.line(QN(x + 14, y - h * 0.5, x + w * 0.4, y - h * 0.5 - 9, x + w * 0.72, y - h * 0.44), INK, 1.8, 0.35); x += w; } y -= h; }
      for (const [x, y, w, h] of [[250, -40, 120, 210], [800, -20, 150, 300], [560, -10, 100, 120]]) { p.g.save(); p.g.globalAlpha = 0.2; p.g.fillStyle = '#3E4A30'; p.g.filter = 'blur(16px)'; p.g.fill(cr([x - w / 2, y], [x - w * 0.3, y - h * 0.7], [x, y - h], [x + w * 0.34, y - h * 0.6], [x + w / 2, y])); p.g.restore(); }
      p.line(P((q) => dot(q, 842, -330, 24)), INK, 11); p.line(P((q) => dot(q, 842, -330, 24)), IRON, 7); p.cut(rr(832, -366, 20, 22, 4), IRON, { lw: 2 }); } },
    { d: D1, u: 0.03, q: 1.25, paint(p) {
      // the earth with the bottle cut out of it; grass and the foot of a wall on top
      const g = p.g, q = g.createLinearGradient(0, TOP, 0, 200); p.cut(P((r) => { r.moveTo(X0, FT); r.lineTo(X0, TOP); for (let x = X0; x < X0 + XW; x += 60) r.lineTo(x, TOP + 5 * noise1(x / 90, 4)); r.lineTo(X0 + XW, TOP); r.lineTo(X0 + XW, FT); r.closePath(); }), EARTH, { lw: 4 });
      { const R = rng(515); for (let i = 0; i < (WD ? 120 : 60); i++) { const x = X0 + R() * XW, y = TOP + R() * (FT - TOP) * 0.75, d = 90 + 190 * R(), o = g.createRadialGradient(x, y, 0, x, y, d), c = i % 2 ? '34,16,8' : i % 3 ? '176,120,66' : '120,76,42'; o.addColorStop(0, `rgba(${c},${0.2 + 0.2 * R()})`); o.addColorStop(1, `rgba(${c},0)`); g.save(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = o; g.fillRect(x - d, y - d, 2 * d, 2 * d); g.restore(); } }
      q.addColorStop(0, 'rgba(214,160,92,0.34)'); q.addColorStop(0.4, 'rgba(90,50,24,0)'); q.addColorStop(1, 'rgba(24,10,4,0.5)'); g.fillStyle = q; g.fillRect(X0, TOP, XW, FT - TOP);
      [[-860, 3, '#C08A50', 0.5], [-770, 5, '#3A2010', 0.45], [-610, 7, '#A8743F', 0.4], [-420, 9, '#331B0C', 0.5], [-250, 11, '#8E5E34', 0.4], [-90, 13, '#2A1408', 0.5]].forEach(([y, s, c, a]) => strata(p, y, s, c, a)); stones(p, WD ? 74 : 40, 21, TOP + 60, 120); for (const [x, L, s] of [[90, 210, 1], [330, 120, 2], [760, 150, 3], [1080, 230, 4], [-240, 200, 5], [1290, 160, 6]]) roots(p, x, TOP + 2, L, s);
      for (let x = X0; x < X0 + XW; x += 26) if (Math.abs(x - 540) > 130) p.line(QN(x, TOP + 3, x + 5, TOP - 14, x + 12 * (hash(Math.round(x), 2) - 0.4), TOP - 20 - 16 * hash(Math.round(x), 3)), '#5E6E34', 4, 0.9);
      const H = hole(); p.punch(H); p.line(H, INK, 9); p.line(H, '#D8A464', 2.6, 0.5);
      // the kerb of the mouth: cut stones in the neck
      for (const s of [-1, 1]) for (let i = 0; i < 4; i++) p.cut(rr(540 + s * 62 - (s < 0 ? 46 : 0), TOP + 2 + i * 33, 46, 31, 5), i % 2 ? '#C9A272' : '#AE8252', { lw: 2.4 }); } },
  ],
  floor(h) {
    // beaten earth with straw and pebbles; the light of the open lid lies on it
    h.draw((g) => { g.globalAlpha = 0.5; g.strokeStyle = '#E2BE7E'; g.lineWidth = 3; g.lineCap = 'round'; g.stroke(P((p) => { for (let i = 0; i < 46; i++) { const d = lerp(1.9, -0.7, hash(i, 1)), x = 250 + 590 * hash(i, 2), a = h.pt(x, 0, d), w = 13 + 20 * hash(i, 3); p.moveTo(...a); p.lineTo(a[0] + w, a[1] + (hash(i, 4) - 0.5) * 9); } })); g.globalAlpha = 0.6; g.fillStyle = '#6A4628'; g.fill(P((p) => { for (let i = 0; i < 30; i++) { const d = lerp(1.9, -0.6, hash(i, 5)), q = h.pt(230 + 640 * hash(i, 6), 0, d); ell(p, q[0], q[1], 5 + 7 * hash(i, 7), 3 + 3 * hash(i, 8)); } })); g.globalAlpha = 1; });
  },
  live(h) {
    const lid = at(h, 'lid'), T = at(h, 'tunnel'), n = Math.round(at(h, 'marks'));
    h.at(D1, (p) => { for (const [a, b] of [[X0, LX], [RX, X0 + XW]]) { p.cut(pg([a, 6], [b, 6], [b, FT], [a, FT]), '#4A2C18', { lw: 0 }); } p.line(LN([LX - 4, -20], [LX, FT]), INK, 9); p.line(LN([RX + 4, -20], [RX, FT]), INK, 9); }, 0);
    if (T > 0) tunnel(h, T);
    // the strokes of the days, in fives
    if (n > 0) h.at(2.3, (p) => { p.line(P((q) => { for (let i = 0; i < Math.min(60, n); i++) { const k = i % 5, G = Math.floor(i / 5), x = 262 + (G % 4) * 62 + k * 10, y = -470 + Math.floor(G / 4) * 78, j = (s) => 5 * (hash(i, s) - 0.5); if (k < 4) { q.moveTo(x + j(1), y + j(2)); q.lineTo(x + j(3), y + 46 + j(4)); } else { q.moveTo(x - 46 + j(1), y + 36 + j(2)); q.lineTo(x - 4 + j(3), y + 10 + j(4)); } } }), '#FBE8BE', 5, 0.95); }, 0);
    h.at(D1, (p) => {
      // it is dark down here while the lid is shut
      const g = p.g, H = hole(), q = g.createLinearGradient(0, TOP, 0, 0); q.addColorStop(0, `rgba(20,8,4,${0.78 - 0.6 * lid})`); q.addColorStop(0.45, `rgba(26,11,5,${0.5 - 0.36 * lid})`); q.addColorStop(1, `rgba(34,15,7,${0.26 - 0.2 * lid})`); g.save(); g.clip(H); g.fillStyle = q; g.fillRect(LX - 60, TOP, RX - LX + 120, FT - TOP); g.restore();
      // the lid: a heavy slab with a ring; it slides to the right
      g.save(); g.translate(540 + 168 * lid, TOP - 4 - 9 * Math.sin(lid * Math.PI)); g.rotate(0.05 * Math.sin(lid * Math.PI)); p.cut(rr(-92, -30, 184, 32, 8), '#9A8468'); p.line(LN([-80, -18], [78, -20]), '#E9D6B0', 2.6, 0.5); p.line(P((r) => r.arc(0, -32, 15, Math.PI, TAU)), INK, 9); p.line(P((r) => r.arc(0, -32, 15, Math.PI, TAU)), IRON, 5); g.restore(); }, 0);
  },
  shine(h, g, v, L) {
    const lid = at(h, 'lid'), T = at(h, 'tunnel'), c = L.s[0].map((q, i) => Math.round(lerp(q, [255, 240, 208][i], 0.45))).join(','), pt = h.pt, lv = clamp(L.lev, 0.35, 1);
    const shaft = (x0, x1, y, X0a, X1a, a, d = D1) => { const A = pt(x0, -y, d), B = pt(x1, -y, d), C = pt(X1a, 0, 0.2), E = pt(X0a, 0, 0.2), q = g.createLinearGradient(0, A[1], 0, C[1]); q.addColorStop(0, `rgba(${c},${a})`); q.addColorStop(0.7, `rgba(${c},${a * 0.55})`); q.addColorStop(1, `rgba(${c},${a * 0.3})`); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.fillStyle = q; for (const s of [0, 0.26]) { const w = (B[0] - A[0]) * s, u = (C[0] - E[0]) * s; g.fill(pg([A[0] + w, A[1]], [B[0] - w, B[1]], [C[0] - u, C[1]], [E[0] + u, E[1]])); } const f = pt((X0a + X1a) / 2, 0, 0.35); h.glow(f[0], f[1], (C[0] - E[0]) * 0.74, `rgb(${c})`, a * 1.5, 0.2);
      for (let i = 0; i < 18; i++) { const u = (hash(i, 61) + v.tau * 0.02 * (0.5 + hash(i, 62))) % 1, w = 0.1 + 0.8 * hash(i, 63), x = lerp(lerp(A[0], B[0], w), lerp(E[0], C[0], w), u) + 12 * Math.sin(v.tau * 0.6 + i); h.glow(x, lerp(A[1], C[1], u), 6 + 6 * hash(i, 64), '#fff0cc', 1.6 * a * Math.sin(u * Math.PI)); } };
    if (lid > 0.02) shaft(482, 482 + 116 * Math.min(1, lid * 1.25), TOP + 4, 410, 410 + 262 * Math.min(1, 0.35 + lid), 0.36 * lid * lv);
    else { const q = pt(540, -TOP, D1); g.setTransform(1, 0, 0, 1, 0, 0); g.strokeStyle = `rgba(${c},0.75)`; g.lineWidth = 2.6; g.beginPath(); g.moveTo(q[0] - 50, q[1] + 1); g.lineTo(q[0] + 50, q[1] + 1); g.stroke(); h.glow(q[0], q[1] + 6, 60, `rgb(${c})`, 0.3, 0.4); }
    if (T > 0) shaft(EX - 44, EX + 44, TOP + 10, EX - 90, EX + 90, 0.17 * lv);
  },
  ground: { a: '#9A7044', b: '#3E2413', edge: 'stone', orn: 'crack', walk: 0 },
};
// the tunnel, drawn over the earth: from the shaft under the ruin to the face where he digs
function tunnel(h, T) {
  const xe = lerp(EX - 60, RX - 4, Math.min(1, T / 0.985)), through = T >= 0.985, R = (i, s) => hash(i, s) - 0.5, up = [], n = Math.max(2, Math.round((EX - xe) / 62));
  h.at(D1, (p) => {
    const g = p.g; for (let i = 0; i <= n; i++) { const x = lerp(xe, EX - 58, i / n); up.push([x + 10 * R(i, 31), ROOF + 40 + 34 * R(Math.round(x / 40), 32) + (through && i === 0 ? 34 : 0)]); }
    const face = through ? [[xe - 26, FT, 1], [xe - 20, -210], [xe - 34, -420]] : [[xe + 26, FT, 1], [xe + 16, -30], [xe - 24, -190], [xe - 6, -360], [xe + 22, -520]], W = cr(...face, ...up, [EX - 52, ROOF - 60], [EX - 50, TOP, 1], [EX + 50, TOP, 1], [EX + 54, ROOF - 40], [EX + 92, -420], [EX + 104, -120], [EX + 112, FT, 1]);
    p.cut(W, '#A87A4A', { lw: 0 }); g.save(); g.clip(W); const q = g.createLinearGradient(0, ROOF, 0, 30); q.addColorStop(0, 'rgba(30,13,6,0.62)'); q.addColorStop(0.6, 'rgba(40,18,8,0.22)'); q.addColorStop(1, 'rgba(24,10,4,0.4)'); g.fillStyle = q; g.fillRect(xe - 60, TOP, EX + 200 - xe, -TOP + 40);
    // the strokes of the pick on the walls, then the trodden floor
    p.line(P((r) => { for (let i = 0; i < 90; i++) { const x = EX + 80 - i * 8.4 - 10 * hash(i, 3); if (x < xe + 30) break; const y = -70 - 520 * hash(i, 4), l = 16 + 26 * hash(i, 5); r.moveTo(x, y); r.quadraticCurveTo(x + l * 0.4, y - 9, x + l, y + 7); } }), '#F0CE94', 4, 0.42); p.line(P((r) => { for (let i = 0; i < 60; i++) { const x = EX + 70 - i * 12.6; if (x < xe + 30) break; const y = -50 - 540 * hash(i, 14); r.moveTo(x, y); r.quadraticCurveTo(x + 12, y + 8, x + 26, y + 3); } }), INK, 3, 0.4);
    const F = P((r) => { r.moveTo(xe - 60, 8); for (let x = xe - 60; x <= EX + 130; x += 40) r.lineTo(x, 6 * noise1(x / 70, 9)); r.lineTo(EX + 130, FT); r.lineTo(xe - 60, FT); r.closePath(); }); p.cut(F, '#8E6238', { lw: 3 }); g.restore(); p.line(W, INK, 8); p.line(W, '#D8A464', 2.4, 0.45);
    // props of old beams, a ladder in the shaft of the ruin
    for (let x = EX - 190; x > xe + 120; x -= 214) { p.cut(rr(x - 9, ROOF + 66, 18, -ROOF - 62, 3), '#7A4E2A'); p.cut(rr(x - 62, ROOF + 50, 124, 20, 4), '#6A4222'); p.line(LN([x, ROOF + 90], [x, -20]), '#E0B074', 2.4, 0.35); }
    for (const s of [-1, 1]) p.cut(rr(EX + 14 + s * 30 - 5, TOP - 14, 10, -TOP + 14, 3), '#8A5A30'); for (let y = -36; y > TOP; y -= 62) p.cut(rr(EX - 20, y, 70, 10, 3), '#A06C3C', { lw: 2 });
    // what he has dug: at the face, or the broken stones of the wall
    const heap = (x, s, k) => { for (let i = 0; i < 12; i++) { const u = hash(i, s), r = (13 + 17 * hash(i, s + 1)) * k, X = x + (u - 0.5) * 150 * k, Y = 4 - r * 0.5 - 44 * k * (1 - Math.abs(u - 0.5) * 2) * hash(i, s + 2); p.cut(cr([X - r, Y + r * 0.5], [X - r * 0.8, Y - r * 0.5], [X + r * 0.1, Y - r * 0.8], [X + r, Y - r * 0.2], [X + r * 0.8, Y + r * 0.6]), i % 3 ? '#B08654' : '#8A6038', { lw: 2.2 }); } };
    if (through) { heap(RX + 34, 41, 0.62); for (const [x, y, r] of [[RX - 8, -96, 26], [RX - 20, -250, 22], [RX - 14, -430, 28], [RX + 2, -556, 24]]) p.cut(cr([x - r, y + r * 0.5], [x - r * 0.7, y - r * 0.6], [x + r * 0.7, y - r * 0.5], [x + r, y + r * 0.6]), '#C79C68', { lw: 2.4 }); } else { heap(xe + 84, 51, 0.8);
      for (let i = 0; i < 7; i++) { const u = (h.tau * 0.9 + hash(i, 71)) % 1; p.cut(P((r) => dot(r, xe + 14 + 34 * hash(i, 72) + 16 * u, -430 + 420 * u * u + 60 * hash(i, 73), 4 + 3 * hash(i, 74))), '#C79C68', { lw: 1.6 }); } }
  }, 0);
}

// ---------------------------------------------------------------- above the ground: the yard of a castle, long after dark
const wall = (p, x0, x1, h, col, step = 74) => { const t = [[x0, FT], [x0, -h]]; for (let x = x0; x < x1 - 4; x += step) t.push([x, -h - 44], [x + step * 0.56, -h - 44], [x + step * 0.56, -h], [Math.min(x1, x + step), -h]); p.cut(pg(...t, [x1, -h], [x1, FT]), col); p.line(P((q) => { const R = rng(Math.round(x0 + h) >>> 0); for (let y = -h + 40, r = 0; y < 0; y += 44, r++) { q.moveTo(x0, y); q.lineTo(x1, y); for (let x = x0 + (r % 2) * 44 + 20 * R(); x < x1; x += 88) { q.moveTo(x, y); q.lineTo(x, Math.min(0, y + 44)); } } }), INK, 2, 0.3); };
const slit = (p, x, y, lit) => { const o = P((q) => arch(q, x - 9, x + 9, y + 62, y + 12, y)); p.punch(o); p.line(o, INK, 3); if (lit) p.lit(o, WARM, lit); };
const yard = {
  sky: 1, own: 1, sun: WD ? [[250, 430], [250, 430]] : [[420, 262], [420, 420]], layers: [
    { d: 6.4, u: 0.6, paint(p) { p.cut(cr([X0, FT, 1], [X0, -150, 1], [-900, -250], [-300, -170], [260, -270], [900, -180], [1500, -300], [2300, -190], [X0 + XW, -240, 1], [X0 + XW, FT, 1]), '#8E7048'); } },
    { d: 4.4, u: 0.4, paint(p) {
      // the curtain wall and two towers; one narrow window is still lit
      wall(p, -1700, 2700, 420, '#8A6844'); for (const [x0, x1, h, l] of [[-560, -250, 760, 0.9], [980, 1240, 640, 0], [2050, 2400, 700, 0.6]]) { wall(p, x0, x1, h, '#7C5B3A', 62); slit(p, (x0 + x1) / 2, -h + 130, l); slit(p, (x0 + x1) / 2 + 40, -h + 330, 0); } for (const x of [40, 330, 620]) slit(p, x, -300, 0);
      const o = P((q) => arch(q, 180, 330, FT, -150, -250)); p.cut(P((q) => arch(q, 158, 352, 4, -150, -276)), '#A07C54'); p.cut(o, '#2E1A0E'); p.line(P((q) => { for (let i = 1; i < 5; i++) { q.moveTo(180 + i * 30, 0); q.lineTo(180 + i * 30, -214); } for (const y of [-50, -110, -170]) { q.moveTo(180, y); q.lineTo(330, y); } }), '#8A6A4A', 5, 0.85); } },
    { d: 2.3, u: 0.14, paint(p) {
      // right: what is left of a house: two broken walls, a black doorway, fallen beams; left: a low store with a cart wheel
      const c = '#8A5E38'; p.cut(cr([1180, FT, 1], [1180, 0, 1], [1172, -330, 1], [1206, -418], [1240, -372], [1276, -468], [1330, -492, 1], [1366, -420], [1410, -436], [1440, -330], [1486, -300, 1], [1520, -210], [1580, -236], [1606, -120], [1650, -96, 1], [1700, 0, 1], [1700, FT, 1]), c); const D = P((q) => arch(q, 1290, 1410, FT, -190, -282)); p.cut(D, '#1C0E07', { lw: 4 }); p.line(P((q) => { const R = rng(9); for (let y = -30; y > -420; y -= 34) for (let x = 1186 + 30 * R(); x < 1690; x += 70 + 20 * R()) if (y > -300 + Math.max(0, x - 1420) * 1.0) { q.rect(x, y, 52, 24); } }), INK, 2, 0.28); p.punch(P((q) => { q.moveTo(1222, -250); q.lineTo(1258, -262); q.lineTo(1262, -190); q.lineTo(1226, -184); q.closePath(); }));
      for (const [x, y, L, a] of [[1236, -372, 330, 0.62], [1420, -330, 300, 0.95], [1330, -420, 260, 0.3]]) { p.g.save(); p.g.translate(x, y); p.g.rotate(a); p.cut(rr(0, -9, L, 19, 4), '#5E3A20'); p.g.restore(); } for (let i = 0; i < 22; i++) { const x = 1160 + 560 * hash(i, 5), r = 13 + 24 * hash(i, 6); p.cut(cr([x - r, 6], [x - r * 0.8, -r * 0.8], [x + r * 0.2, -r * 1.05], [x + r, -r * 0.4], [x + r, 6]), i % 2 ? '#A07448' : '#7A5230', { lw: 2.4 }); }
      p.cut(pg([-1100, FT], [-1100, -330], [-300, -330], [-300, FT]), '#7A5636'); p.cut(rr(-1130, -352, 860, 30, 5), '#5E3E24'); const S = P((q) => arch(q, -640, -480, FT, -150, -240)); p.cut(S, '#24130A', { lw: 4 }); for (const x of [-960, -860]) p.cut(rr(x, -250, 54, 54, 4), '#2A170C'); } },
    { d: 1.15, u: 0.03, q: 1.3, paint(p) {
      shrub(p, 1060, 0.8, 71, '#5E6A3A'); if (WD) { shrub(p, -420, 1.1, 73, '#5E6A3A'); shift(p, -170, 0, () => { p.line(P((q) => dot(q, 0, -92, 88)), INK, 22); p.line(P((q) => dot(q, 0, -92, 88)), '#7A4E2A', 15); p.line(P((q) => { for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI; q.moveTo(-Math.cos(a) * 82, -92 - Math.sin(a) * 82); q.lineTo(Math.cos(a) * 82, -92 + Math.sin(a) * 82); } }), '#8A5A30', 9); p.cut(P((q) => dot(q, 0, -92, 18)), '#5E3A20'); }); } } },
  ],
  live(h) {
    // the mouth of the pit: a ring of cut stones level with the ground, the slab on it
    const lid = at(h, 'lid'); h.at(0.62, (p) => { const g = p.g, E = (x, y, a, b) => P((q) => ell(q, x, y, a, b)); p.cut(E(540, 2, 172, 40), '#5E4228', { lw: 3 }); for (let i = 0; i < 15; i++) { const a = (i / 15) * TAU, b = ((i + 0.86) / 15) * TAU, A = (t, k) => [540 + Math.cos(t) * 168 * k, -9 + Math.sin(t) * 38 * k]; p.cut(pg(A(a, 1), A(a, 0.72), A(b, 0.72), A(b, 1)), i % 2 ? '#C8A878' : '#A98656', { lw: 2.2 }); } p.cut(E(540, -9, 118, 27), '#0E0603', { lw: 3, flat: 1 });
      g.save(); g.translate(540 + 210 * lid, -20 - 5 * Math.sin(lid * Math.PI)); p.cut(E(0, 12, 130, 31), '#5A4630', { lw: 3 }); p.cut(E(0, 0, 130, 31), '#B7A282', { lw: 3 }); p.line(E(0, 0, 104, 23), INK, 2.4, 0.4); p.line(P((q) => ell(q, 4, -12, 22, 13)), INK, 10); p.line(P((q) => ell(q, 4, -12, 22, 13)), IRON, 6); g.restore(); }, 0);
  },
  shine(h, g, v, L) { const lid = at(h, 'lid'); if (lid > 0.05) { const q = h.pt(540, 14, 0.62); h.glow(q[0], q[1], 150 * v.cam.z, '#ffb45c', 0.16 * lid * L.dark, 0.3); } },
  floor(h) { h.draw((g) => { const p = P((q) => { for (let r = 0; r < 7; r++) { const d = lerp(2.05, -0.75, ((r + 0.5) / 7) ** 0.9); for (let i = WD ? -10 : -7; i < (WD ? 18 : 14); i++) { if (hash(i, r + 3) < 0.35) continue; const x = i * 170 + (r % 2 ? 85 : 0) + 30 * hash(i, r + 40), a = h.pt(x, 0, d + 0.12), b = h.pt(x + 110, 0, d + 0.12), c = h.pt(x + 116, 0, d - 0.1), e = h.pt(x - 6, 0, d - 0.1); poly(q, [a, b, c, e]); } } }); g.globalAlpha = 0.2; g.fillStyle = '#F6DCA8'; g.fill(p); g.globalAlpha = 0.34; g.strokeStyle = INK; g.lineWidth = 2; g.stroke(p); g.globalAlpha = 1; }); },
  ground: { a: '#8E7450', b: '#3A2616', edge: 'stone', orn: 'slab' },
};
export const PIT = { pit, 'pit~': yard };
