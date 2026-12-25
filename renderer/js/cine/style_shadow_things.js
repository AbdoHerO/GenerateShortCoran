// shadow_play backend: things that stand both in a place and among the props (one cut, one size). Every piece is drawn on a pen
// with its foot at (0, 0) of the pen, facing right, in stage px beside a man of 540 px. t = time; nothing keeps state.
import { TAU, lerp, hash, noise1, P, cr, pg, rr, dot, dots, row, almond, star, diamond, mix, LN, QN } from './style_shadow_lib.js';

const DARK = '#4A2412', WOOD = '#8A4E26', BRASS = '#D89A34', SAF = '#E0982A', MAD = '#B8301C', TEA = '#17807A', CREAM = '#F1DFB6', IRON = '#4B3A34', INK = '#2A1208';
const circ = (x, y, r) => P((p) => dot(p, x, y, r));

// a big water jar: two ears, a wavy band, sweat drops of light. 118 px high at s = 1
export function jar(p, x, y, s, col = '#B0683A') {
  const q = (a, b, k) => [x + a * s, y + b * s, k];
  for (const e of [-1, 1]) p.line(P((g) => { g.moveTo(...q(e * 17, -100)); g.bezierCurveTo(...q(e * 40, -104), ...q(e * 42, -78), ...q(e * 31, -72)); }), INK, 10 * s); for (const e of [-1, 1]) p.line(P((g) => { g.moveTo(...q(e * 17, -100)); g.bezierCurveTo(...q(e * 40, -104), ...q(e * 42, -78), ...q(e * 31, -72)); }), col, 5 * s);
  p.cut(cr(q(-13, 0, 1), q(13, 0, 1), q(34, -34), q(36, -62), q(17, -88), q(15, -104), q(21, -116, 1), q(-21, -116, 1), q(-15, -104), q(-17, -88), q(-36, -62), q(-34, -34)), col, { holes: P((g) => { for (let i = -2; i <= 2; i++) { diamond(g, x + i * 13 * s, y - 58 * s, 3.4 * s, 6.5 * s); } for (let i = -3; i <= 3; i++) dot(g, x + i * 10 * s, y - 74 * s, 1.9 * s); }) });
}
// a stone well with its wooden frame, pulley, rope and bucket. 330 px high
export function well(p, t = 0, col = '#A98258') {
  const sw = 0.03 * Math.sin(t * 0.8);
  for (const s of [-1, 1]) p.cut(pg([s * 92 - 9, -60], [s * 92 + 9, -60], [s * 84 + 7, -318], [s * 84 - 7, -318]), DARK); p.cut(rr(-112, -330, 224, 17, 6), WOOD, { holes: dots(row(-90, 90, -321, 30), 3) }); p.cut(circ(0, -292, 22), WOOD, { holes: P((q) => { for (let i = 0; i < 4; i++) { const a = i * TAU / 4 + 0.4; almond(q, Math.cos(a) * 11, -292 + Math.sin(a) * 11, 13, 4, a); } }) }); p.cut(rr(-5, -318, 10, 28, 2), IRON, { lw: 2 });
  p.g.save(); p.g.translate(20, -292); p.g.rotate(sw); p.line(LN([0, 0], [0, 132]), INK, 5); p.line(LN([0, 0], [0, 132]), '#C9A06A', 2.4); p.line(P((q) => { q.arc(0, 152, 22, Math.PI, TAU); }), INK, 4); p.cut(cr([-24, 150, 1], [24, 150, 1], [18, 200, 1], [-18, 200, 1]), '#9A5A30', { holes: dots(row(-14, 14, 166, 9), 2) }); p.cut(rr(-22, 178, 44, 7, 2), IRON, { lw: 1.6 }); p.g.restore();
  p.cut(pg([-126, 2], [126, 2], [118, -104], [-118, -104]), col); const seam = P((q) => { for (let r = 0; r < 3; r++) { const y = -6 - r * 34; q.moveTo(-122, y); q.lineTo(122, y); for (let x = -122 + (r % 2 ? 26 : 0); x < 118; x += 52) { q.moveTo(x, y); q.lineTo(x + 1, y - 34); } } }); p.line(seam, INK, 2.4, 0.55); p.punch(P((q) => { for (let x = -84; x <= 84; x += 56) star(q, x, -56, 10, 4.6); })); p.cut(rr(-134, -122, 268, 24, 9), mix(col, '#FFE6B8', 0.25), { holes: dots(row(-112, 112, -110, 28), 2.6) });
}
// flames over logs and a ring of stones. `on` 0 = cold ashes, 1 = a good fire. 190 px high
function flames(p, t, s = 1, on = 1) {
  if (on < 0.03) return; const g = p.g; g.save(); g.scale(s, s * lerp(0.45, 1, on)); g.globalAlpha *= Math.min(1, on * 3);
  for (const [w, h, c, k] of [[56, 176, '#D8461A', 0], [40, 132, '#F08A24', 3], [24, 86, '#FFD25C', 7]]) { const a = (q) => 9 * noise1(t * 2.6 + q, k + 5) + 3 * Math.sin(t * 9 + q * 2 + k), H = h * (1 + 0.09 * noise1(t * 4, k)); p.cut(cr([-w * 0.74, -4], [-w, -h * 0.22], [-w * 0.72 + a(1), -h * 0.5], [-w * 0.5 + a(2), -H * 0.76, 1], [-w * 0.2 + a(3) * 0.5, -h * 0.5], [a(4), -H, 1], [w * 0.3 + a(5) * 0.5, -h * 0.55], [w * 0.62 + a(6), -H * 0.7, 1], [w * 0.8 + a(7), -h * 0.4], [w, -h * 0.2], [w * 0.72, -4]), c, { lw: k ? 0 : 2.4, flat: 1 }); }
  g.restore();
}
export function hearth(p, t, on = 1, stones = true) {
  for (const [a, x] of [[0.2, -8], [-0.24, 10], [0.03, 0]]) { p.g.save(); p.g.translate(x, -14); p.g.rotate(a); p.cut(rr(-74, -10, 148, 20, 8), '#5A2E18', { holes: P((q) => { for (let k = -50; k < 60; k += 34) almond(q, k, 0, 22, 3, 0); }) }); p.cut(circ(74, 0, 10), '#C08A50', { lw: 2 }); p.g.restore(); }
  p.g.save(); p.g.translate(0, -18); flames(p, t, 1, on); p.g.restore();
  if (stones) for (let i = 0; i < 7; i++) { const x = -108 + i * 36, r = 19 + 7 * hash(i, 4); p.cut(cr([x - r, 6], [x - r * 0.8, -r * 0.7], [x, -r * 1.05], [x + r * 0.85, -r * 0.6], [x + r, 6]), i % 2 ? '#8E6A4A' : '#7A563A', { lw: 2.6 }); }
}
// a wooden river boat, moored: planks, a mast with its furled sail, a lantern at the stern. L px long, origin on the water line
export function boat(p, L, col = '#8A4E26', o = {}) {
  const u = L / 600, q = (x, y, k) => [x * u, y * u, k], t = o.t || 0;
  if (o.mast !== 0) {
    p.cut(rr(-2 * u, -520 * u, 13 * u, 490 * u, 5), DARK); p.line(LN(q(4, -506), q(276, -108)), INK, 2.6); p.line(LN(q(4, -506), q(-262, -104)), INK, 2.6);
    if (o.sail) p.cut(cr(q(16, -500, 1), q(120, -300), q(196, -120, 1), q(110, -96), q(16, -92, 1)), CREAM, { holes: P((g) => { for (let i = 0; i < 3; i++) star(g, ...q(58 + i * 14, -180 - i * 90), 11 * u, 5 * u); }) });
    else { p.g.save(); p.g.translate(...q(4, -470)); p.g.rotate(0.62); const n = 7, w = 430 * u; p.cut(P((g) => { g.moveTo(-60 * u, -7 * u); for (let i = 0; i < n; i++) { const a = -60 * u + (w * i) / n, b = a + w / n; g.quadraticCurveTo((a + b) / 2, -26 * u, b, -7 * u); } for (let i = n; i > 0; i--) { const a = -60 * u + (w * i) / n, b = a - w / n; g.quadraticCurveTo((a + b) / 2, (30 + 3 * Math.sin(t * 1.1 + i)) * u, b, 7 * u); } g.closePath(); }), CREAM, { lw: 2.6 }); for (let i = 1; i < n; i++) p.line(LN([-60 * u + (w * i) / n, -13 * u], [-60 * u + (w * i) / n, 12 * u]), MAD, 5 * u); p.g.restore(); }
  }
  p.cut(cr(q(-262, -112, 1), q(-120, -76), q(80, -72), q(262, -120, 1), q(230, -52), q(-230, -50)), mix(col, '#1A0A04', 0.5));                     // the inside
  if (o.load) { for (const [x, w, h, c] of [[-150, 70, 58, '#C9A06A'], [-86, 62, 72, '#B0854E'], [-20, 74, 50, MAD]]) p.cut(cr(q(x - w / 2, -52, 1), q(x - w * 0.46, -52 - h * 0.7), q(x, -56 - h), q(x + w * 0.46, -52 - h * 0.7), q(x + w / 2, -52, 1)), c); }
  p.cut(cr(q(-300, -152, 1), q(-268, -108), q(-140, -68), q(40, -60), q(200, -84), q(286, -140), q(316, -190, 1), q(300, -96), q(250, -20), q(170, 12), q(-180, 12), q(-256, -30)), col, { holes: P((g) => { for (let i = 0; i < 9; i++) { const x = -196 + i * 48; star(g, ...q(x, -30 - 0.0002 * x * x), 9 * u, 4 * u); } }) });
  for (const k of [0, 1]) p.line(P((g) => { g.moveTo(...q(-274 + k * 14, -96 + k * 34)); g.bezierCurveTo(...q(-120, -46 + k * 30), ...q(120, -40 + k * 28), ...q(286 - k * 24, -112 + k * 40)); }), INK, 2.6, 0.6); p.cut(P((g) => { g.moveTo(...q(-304, -158)); g.bezierCurveTo(...q(-262, -92), ...q(-140, -66), ...q(20, -64)); g.bezierCurveTo(...q(170, -66), ...q(270, -120), ...q(318, -196)); g.lineTo(...q(324, -184)); g.bezierCurveTo(...q(280, -100), ...q(172, -46), ...q(20, -46)); g.bezierCurveTo(...q(-140, -48), ...q(-270, -78), ...q(-308, -146)); g.closePath(); }), BRASS, { lw: 2.2, holes: dots([[-150, -62, 3.4], [-90, -58, 3.4], [-30, -56, 3.4], [30, -56, 3.4], [90, -60, 3.4], [150, -72, 3.4]].map(([x, y, r]) => [...q(x, y), r * u])) });
}
// a cat that sits and thinks. 92 px high
export function cat(p, t, s = 1, col = '#6A3A22') {
  const g = p.g; g.save(); g.scale(s, s); p.line(P((q) => { const w = 8 * Math.sin(t * 1.3); q.moveTo(-20, -8); q.bezierCurveTo(-52, 4, -66, -18 - w, -52, -40 - w * 1.6); }), INK, 13); p.line(P((q) => { const w = 8 * Math.sin(t * 1.3); q.moveTo(-20, -8); q.bezierCurveTo(-52, 4, -66, -18 - w, -52, -40 - w * 1.6); }), col, 7.5);
  p.cut(cr([-26, 0, 1], [-30, -22], [-18, -48], [2, -62], [16, -48], [19, -20], [24, 0, 1]), col, { lw: 2.4, holes: P((q) => { for (let i = 0; i < 3; i++) almond(q, -12 + i * 4, -16 - i * 12, 16, 3, -0.9); }) });
  g.translate(8, -64); g.rotate(0.09 * noise1(t * 0.5, 9)); p.cut(cr([-18, 4], [-19, -10], [-17, -28, 1], [-6, -18], [6, -18], [17, -28, 1], [19, -10], [17, 4], [0, 12]), col, { lw: 2.4 }); g.restore();
}
// smoke or incense: thin curls that rise and fade
export const smoke = (p, x, y, t, n = 5, H = 170, col = '#6A4A34') => { for (let i = 0; i < n; i++) { const u = (t * 0.13 + i / n) % 1, a = Math.sin(u * Math.PI); p.line(P((q) => { const Y = y - u * H, w = 9 + 16 * u, k = Math.sin(t * 0.9 + i * 2) * 12 * u; q.moveTo(x + k, Y); q.bezierCurveTo(x + k + w, Y - 16, x + k - w, Y - 34, x + k + w * 0.4, Y - 54); }), col, 5, 0.22 * a); } };
// a clay oil lamp with its little flame
export function oilLamp(p, t, s = 1, on = 1) {
  const g = p.g; g.save(); g.scale(s, s); p.cut(cr([-14, 0, 1], [16, 0, 1], [24, -14], [52, -28, 1], [56, -38, 1], [28, -36], [10, -42], [-18, -38], [-32, -22]), '#B0683A', { lw: 2.6, holes: dots(row(-14, 14, -20, 9), 2.2) }); p.line(P((q) => q.arc(-32, -24, 10, 0.6, 5)), INK, 7); p.line(P((q) => q.arc(-32, -24, 10, 0.6, 5)), '#B0683A', 3.4);
  if (on > 0.03) { const w = 3 * noise1(t * 5, 3); p.cut(cr([47, -38], [44, -52], [54 + w, -80 * lerp(0.75, 1, on) - 3 * noise1(t * 7, 4), 1], [63, -52], [60, -38]), '#FFC24A', { lw: 2, flat: 1 }); p.cut(cr([50, -40], [50, -48], [54 + w * 0.6, -62], [58, -48], [57, -40]), '#FFF2C0', { lw: 0, flat: 1 }); } g.restore();
}
// a camel: standing (rest 0) its back is above a man's shoulder; rest 1 = kneeling on folded legs. Facing right, 700 px high.
// walk = the part of its step (0..1, null = it stands): it paces, both legs of one side go together, and every leg bends at the knee
export function camel(p, t, rest = 0, walk = null, col = '#B8803F', cloth = MAD) {
  const g = p.g, far = mix(col, '#2A1208', 0.3), dk = mix(col, '#2A1208', 0.18), ln = 1 - rest, w = walk === null ? 0 : ln, a0 = (walk || 0) * TAU, dy = 292 * rest - 6 * w * Math.abs(Math.sin(a0)), chew = 2.5 * Math.sin(t * 3.1), nod = 0.03 * Math.sin(t * 0.7) + 0.05 * w * Math.sin(2 * a0 + 0.6);
  const leg = (x, c, b, ph) => { if (ln < 0.06) return; const a = a0 + ph; g.save(); g.translate(x, -330 + dy); g.scale(1, ln); g.rotate(-0.23 * w * Math.sin(a)); g.save(); g.translate(-2, 150); g.rotate(0.62 * w * Math.max(0, Math.cos(a))); g.translate(2, -150); p.cut(cr([-21, 140], [0, 128], [21, 140], [23, 168], [13, 190], [11, 300], [26, 318], [28, 330, 1], [-20, 330, 1], [-15, 300], [-13, 196], [-22, 168]), c); g.restore(); p.cut(cr([-40, -40], [36, -40], [30, 60], [19, 138], [17, 162], [0, 172], [-17, 162], [-18, 134], [-34 - b, 50]), c, { holes: P((q) => dot(q, 0, 150, 4)) }); g.restore(); }, fold = (x, c, k) => { if (rest < 0.3) return; g.save(); g.globalAlpha *= Math.min(1, (rest - 0.3) * 3); p.cut(cr([x - 74 * k, -44], [x - 20 * k, -74], [x + 62 * k, -60], [x + 92 * k, -26], [x + 84 * k, 2, 1], [x - 66 * k, 2, 1], [x - 96 * k, -14]), c); g.restore(); };
  leg(-120, far, 6, Math.PI); leg(214, far, 0, Math.PI + 0.5); fold(-90, far, 0.9); fold(200, far, 0.8);
  p.line(P((q) => { const w = 9 * Math.sin(t * 1.2); q.moveTo(-246, -440 + dy); q.quadraticCurveTo(-286, -380 + dy, -274 + w, -300 + dy); }), INK, 13); p.line(P((q) => { const w = 9 * Math.sin(t * 1.2); q.moveTo(-246, -440 + dy); q.quadraticCurveTo(-286, -380 + dy, -274 + w, -300 + dy); }), col, 7); p.cut(circ(-274 + 9 * Math.sin(t * 1.2), -290 + dy, 11), DARK, { lw: 2 });
  g.save(); g.translate(210, -430 + dy); g.rotate(nod); p.cut(cr([-90, -40], [0, -34], [64, -86], [86, -178], [94, -232], [118, -262], [160, -262], [214, -240], [232, -222 + chew], [224, -204 + chew], [170, -196], [140, -178], [132, -90], [96, 6], [10, 74], [-80, 70]), col, { holes: P((q) => { almond(q, 146, -236, 15, 6, 0.1); for (let i = 0; i < 4; i++) almond(q, 98 - i * 9, -130 + i * 38, 26, 4.5, 1.8 + i * 0.12); }) }); p.cut(cr([98, -250], [92, -282, 1], [112, -266]), dk, { lw: 2.4 }); p.line(LN([176, -254], [170, -197]), MAD, 6); p.line(QN(100, -244, 130, -226, 172, -224), MAD, 5); p.line(P((q) => { q.moveTo(168, -204); q.bezierCurveTo(176, -110, 96, -20, -40, -56); }), INK, 4, 0.9); g.restore();
  p.cut(cr([-252, -400 + dy], [-238, -470 + dy], [-150, -524 + dy], [-84, -580 + dy], [-34, -628 + dy], [18, -604 + dy], [70, -532 + dy], [150, -506 + dy], [232, -470 + dy], [250, -404 + dy], [212, -338 + dy], [80, -304 + dy], [-110, -306 + dy], [-220, -330 + dy]), col);
  leg(-196, col, 10, 0); leg(150, col, 0, 0.5); fold(-176, col, 1); fold(136, col, 1);
  p.cut(cr([-146, -520 + dy, 1], [-84, -588 + dy], [-34, -638 + dy], [22, -612 + dy], [84, -528 + dy, 1], [94, -396 + dy, 1], [-150, -396 + dy, 1]), cloth, { holes: P((q) => { star(q, -30, -500 + dy, 26, 12); for (const x of [-104, 46]) star(q, x, -470 + dy, 13, 6); for (let x = -134; x < 90; x += 16) dot(q, x, -412 + dy, 3); }) }); p.cut(rr(-154, -400 + dy, 252, 13, 3), SAF, { lw: 2 }); for (let x = -146; x < 96; x += 20) p.line(LN([x, -386 + dy], [x + 2 * Math.sin(t * 1.4 + x), -362 + dy]), x % 40 ? CREAM : SAF, 5);
}
// a black goat-hair tent seen from its open front, carpet and cushions inside. 470 px high, 760 px wide
export function tent(p, t, o = {}) {
  const c = o.col || '#38241C', on = o.on ?? 1; for (const s of [-1, 1]) for (const [x, y] of [[250, -330], [330, -150]]) p.line(LN([s * x, y], [s * (x + 170), 4]), INK, 3, 0.8);
  p.cut(cr([-340, 2, 1], [-318, -200], [-250, -352, 1], [-120, -400], [0, -432, 1], [120, -400], [250, -352, 1], [318, -200], [340, 2, 1]), '#7A4A2A', { flat: 1 }); p.lit(cr([-330, 2, 1], [-308, -200], [-246, -346, 1], [0, -424, 1], [246, -346, 1], [308, -200], [330, 2, 1]), '#e0863a', 0.7 * on); p.g.save(); p.g.globalAlpha *= 0.55 * on; p.cut(cr([-300, 2, 1], [-280, -180], [-210, -310, 1], [0, -372, 1], [210, -310, 1], [280, -180], [300, 2, 1]), '#C98440', { flat: 1, lw: 0 }); p.g.restore();
  for (let i = 0; i < 4; i++) { const x = -230 + i * 118; p.cut(cr([x, -8], [x + 2, -74], [x + 52, -84], [x + 102, -74], [x + 104, -8]), [MAD, TEA, SAF, MAD][i], { holes: P((q) => star(q, x + 52, -42, 13, 6)) }); } p.cut(rr(-300, -14, 600, 16, 4), MAD, { holes: dots(row(-280, 280, -6, 28), 3) }); for (const x of [-150, 150]) p.cut(rr(x - 6, -392, 12, 392, 3), WOOD);
  for (const s of [-1, 1]) p.cut(cr([s * 250, -356, 1], [s * 348, -200], [s * 400, 4, 1], [s * 262, 4, 1], [s * 246, -110], [s * 214, -230], [s * 170, -330, 1]), c, { holes: P((q) => { for (let i = 0; i < 4; i++) diamond(q, s * (292 + i * 12), -60 - i * 58, 5, 11); }) });
  p.cut(cr([-404, -232, 1], [-262, -372], [-150, -402], [0, -470, 1], [150, -402], [262, -372], [404, -232, 1], [250, -326], [150, -346], [0, -398], [-150, -346], [-250, -326]), c); p.line(P((q) => { q.moveTo(-392, -238); q.bezierCurveTo(-262, -350, -160, -372, 0, -430); q.bezierCurveTo(160, -372, 262, -350, 392, -238); }), CREAM, 5, 0.85); p.line(P((q) => { q.moveTo(-380, -236); q.bezierCurveTo(-258, -340, -156, -360, 0, -415); q.bezierCurveTo(156, -360, 258, -340, 380, -236); }), MAD, 6, 0.9);
}
// the mesh of chain mail over a box: small open rings in staggered rows, the links under them, and the glints sorted in slanting bands
const MESH = new Map(), GLINT = 34;
function mesh(x0, y0, x1, y1, sag) {
  const id = `${x0},${y0},${x1},${y1},${sag}`; let m = MESH.get(id); if (m) return m; m = { holes: new Path2D(), links: new Path2D(), bands: [] };
  for (let r = 0, y = y0; y <= y1; r++, y += 8) for (let x = x0 + (r % 2 ? 5 : 0); x <= x1; x += 10) {
    const u = (x - x0) / (x1 - x0), q = y + sag * Math.sin(u * Math.PI), b = Math.floor((x * 0.62 + q + 400) / GLINT); dot(m.holes, x, q, 1.9); m.links.moveTo(x + 5.2, q + 0.4); m.links.arc(x, q + 0.4, 5.2, 0.1, Math.PI - 0.1);
    const B = (m.bands[b] ||= new Path2D()); B.moveTo(x - 4.2, q - 0.6); B.arc(x, q, 4.2, Math.PI + 0.15, TAU - 0.5);
  }
  MESH.set(id, m); return m;
}
// the light that runs over the rings: which band shines at t (the coat covers the bands 1 to 14), and its sparks on a hanging coat
const shine = (t) => ((t * 0.24 + 0.47) % 1) * 19 - 2;
export function mailSparks(on, t) {
  if (on < 0.98) return []; return [-52, 6, 58].flatMap((x, i) => { const y = (shine(t) + 0.5) * GLINT - 400 - 0.62 * x, a = (0.55 + 0.45 * Math.sin(t * 8 + i * 2.1)) * Math.max(0, Math.min(1, (y + 280) / 30, (-60 - y) / 30)); return [[x, y, 52, '#ffffff', 0.34 * a], [x, y, 13, '#ffffff', 0.95 * a]]; });
}
// a coat of chain mail (never worn by anybody). on = 0: folded in a heap, 92 px high … 1: hanging on a low rack between two posts,
// 300 px high; `chest`: the heap lies on its own low chest. Between 0 and 1 the coat is drawn out of the heap
export function mail(p, t, on = 0, chest = false) {
  const g = p.g, STEEL = '#66727F', DIM = '#46505C', n = shine(t), q0 = Math.min(1, Math.max(0, on)), q = q0 * q0 * (3 - 2 * q0), low = chest ? 84 * (1 - q) : 0;
  const cloth = (path, box, sag, col = STEEL) => {
    p.cut(path, col, { lw: 0 }); const m = mesh(...box, sag); g.save(); g.clip(path); p.line(m.links, INK, 1.7, 0.6); p.punch(m.holes);
    m.bands.forEach((b, i) => { const a = Math.max(0, 1 - Math.abs(i - n) / 2.6); p.line(b, mix('#BCC8D2', '#FFFFFF', a * 3), 1.6 + 1.6 * a, 0.4 + 0.6 * a); }); g.restore(); p.line(path, INK, 3.2);
  };
  const band = (pts, w = 9) => { const l = LN(...pts); p.line(l, INK, w + 3.6); p.line(l, BRASS, w); p.punch(P((k) => { for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]], d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(d / 13)); for (let j = 0; j < n; j++) { const u = (j + 0.5) / n; dot(k, lerp(a[0], b[0], u), lerp(a[1], b[1], u), 1.9); } } })); };
  if (q > 0) {
    const post = Math.min(1, q0 / 0.4); g.save(); g.scale(1, post);
    for (const s of [-1, 1]) { p.cut(cr([s * 132 - 34, 0, 1], [s * 132 + 34, 0, 1], [s * 132 + 26, -12], [s * 132 + 8, -20], [s * 132 - 8, -20], [s * 132 - 26, -12]), DARK); p.cut(rr(s * 132 - 7, -292, 14, 276, 3), WOOD, { holes: P((k) => { for (const y of [-70, -140, -210]) diamond(k, s * 132, y, 2.6, 7); }) }); p.cut(circ(s * 132, -298, 11), BRASS); }
    p.cut(rr(-132, -38, 264, 11, 3), DARK); p.cut(rr(-146, -284, 292, 13, 5), WOOD); g.restore();
    g.save(); g.beginPath(); g.rect(-200, -420, 400, 420 - low - 74 * (1 - q)); g.clip(); g.translate(0, (1 - q) * 230 - low); g.transform(1, 0, 0.01 * Math.sin(t * 0.9), 1, 0, 0);
    p.cut(cr([-34, -284, 1], [34, -284, 1], [26, -262], [0, -252], [-26, -262]), '#3A3D42', { lw: 2.4 }); p.cut(rr(-40, -284, 80, 13, 5), WOOD);
    cloth(cr([-36, -288, 1], [-30, -268], [0, -246], [30, -268], [36, -288, 1], [70, -276], [95, -232], [108, -170, 1], [76, -160, 1], [66, -200, 1], [70, -120], [84, -60, 1], ...row(-72, 72, -44, 24).reverse().flatMap(([a]) => [[a, -42, 1], [a - 12, -58, 1]]), [-70, -120], [-66, -200, 1], [-76, -160, 1], [-108, -170, 1], [-95, -232], [-70, -276]), [-112, -290, 112, -40], 5);
    for (const s of [-1, 1]) { p.line(QN(s * 66, -200, s * 60, -240, s * 70, -274), INK, 2.6, 0.55); band([[s * 108, -171], [s * 76, -161]]); p.line(QN(s * 34, -200, s * 28, -130, s * 38, -70), INK, 2.4, 0.4); }
    band([[-83, -66], [-40, -62], [40, -62], [83, -66]], 10); band([[-36, -286], [-30, -268], [-16, -254], [0, -248], [16, -254], [30, -268], [36, -286]], 8); g.restore();
  }
  if (q < 1) {
    g.save(); g.scale(1, 1 - q);
    if (chest) { for (const s of [-1, 1]) p.cut(rr(s * 96 - 9, -14, 18, 14, 2), DARK); p.cut(rr(-114, -72, 228, 62, 4), WOOD, { holes: P((k) => { for (let i = -2; i <= 2; i++) star(k, i * 40, -40, 8, 3.6); }) }); p.cut(rr(-122, -86, 244, 17, 6), DARK, { holes: dots(row(-104, 104, -77.5, 26), 2.6) }); for (const s of [-1, 1]) p.cut(rr(s * 78 - 6, -86, 12, 76, 2), BRASS, { lw: 2.2 }); g.translate(0, -84); }
    cloth(cr([-92, 0, 1], [92, 0, 1], [106, -10], [100, -32], [60, -42], [0, -40], [-62, -42], [-100, -34], [-106, -12]), [-110, -44, 110, 4], 3, DIM); band([[-94, -5], [-40, -3], [40, -3], [94, -5]], 7);
    cloth(cr([-86, -30], [-40, -25], [0, -24], [50, -25], [90, -31], [94, -46], [66, -62], [4, -67], [-60, -62], [-92, -48]), [-96, -68, 96, -20], 4, '#56616E');
    cloth(cr([-62, -50], [0, -45], [62, -51], [74, -66], [48, -83], [28, -88], [-26, -88], [-52, -82], [-74, -66]), [-78, -90, 78, -42], 4);
    p.cut(P((k) => { k.ellipse(2, -85, 30, 8, 0, 0, TAU); }), '#33363B', { lw: 0 }); band([[-28, -86], [-18, -79], [2, -76.5], [22, -79], [32, -86]], 6);
    cloth(cr([-70, -70], [-46, -74], [-32, -62], [-38, -34], [-48, -9, 1], [-84, -16, 1], [-80, -44]), [-90, -78, -26, -4], 2); band([[-84, -16], [-48, -9]], 7); g.restore();
  }
}
// four mud bricks in their wooden mould, seen a little from above. w = 0: dry and light, cracked … 1: wet and dark. 400 px long, 96 high
export function mudbricks(p, t, w = 0) {
  const top = mix('#E3BA86', '#85502E', w), side = mix('#B98650', '#57301A', w), Y = (v) => lerp(-90, -46, v);
  if (w > 0.02) p.cut(P((k) => { k.ellipse(0, 2, 196, 10, 0, 0, TAU); }), '#4E7F86', { lw: 0, a: 0.55 * w });
  p.cut(pg([-166, -80], [166, -80], [170, -66], [-170, -66]), DARK); for (const s of [-1, 1]) p.cut(pg([s * 162, -80], [s * 176, -80], [s * 196, -24], [s * 180, -24]), WOOD);
  for (let i = 0; i < 4; i++) {
    const X = (u, v) => (-1 + (i + u) / 2) * lerp(160, 181, v), h = [0, 4, -2, 3][i], q = (u, v, k) => [X(u, v), Y(v) - h, k], c = 0.3 + 0.13 * ((i * 3) % 4);
    p.cut(cr([X(0.035, 1), -46 - h, 1], [X(0.965, 1), -46 - h, 1], [X(0.96, 1), -14, 1], [X(0.04, 1), -14, 1]), side, { holes: P((k) => { for (let j = 0; j < 4; j++) almond(k, X(0.2 + 0.2 * j, 1), -36 - h + 9 * hash(j, i + 11), 11, 1.8, hash(j, i + 21) * 2 - 1); }) });
    p.cut(cr(q(0.05, 0.05), q(0.09, -0.02), q(0.5, 0), q(0.92, -0.02), q(0.95, 0.05), q(0.975, 0.93), q(0.94, 1), q(0.5, 0.97), q(0.06, 1), q(0.025, 0.93)), top, { holes: P((k) => { for (let j = 0; j < 7; j++) { const v = 0.14 + 0.72 * hash(j, i + 40); almond(k, X(0.14 + 0.72 * hash(j, i + 3), v), Y(v) - h, 13, 2, hash(j, i + 70) * 3); } }) });
    if (w < 0.98) p.line(LN(q(c, 0), q(c + 0.05, 0.22), q(c - 0.02, 0.45), q(c + 0.06, 0.68)), INK, 2.2, 0.65 * (1 - w));      // the sun has split them
    if (w > 0.02) for (let j = 0; j < 3; j++) { const u = 0.22 + 0.26 * j, v = 0.25 + 0.5 * hash(j, i + 9), z = 0.6 + 0.4 * Math.sin(t * 1.7 + i * 2 + j * 1.9); p.cut(P((k) => { k.ellipse(X(u, v), Y(v) - h, 11, 3.2, 0, 0, TAU); }), '#FFF0D0', { lw: 0, flat: 1, a: 0.7 * w * z }); }
  }
  p.cut(pg([-184, -25], [184, -25], [187, 0], [-187, 0]), WOOD, { holes: dots(row(-150, 150, -12, 50), 3) }); for (const s of [-1, 1]) { p.cut(rr(s * 192 - 10, -32, 20, 33, 3), DARK); p.cut(rr(s * 212 - 13, -23, 26, 13, 5), DARK); }
  if (w > 0.02) for (let i = 0; i < 8; i++) { const u = (t * 0.45 + hash(i, 5)) % 1; p.cut(P((k) => { k.ellipse(-154 + i * 44, -38 + 34 * u, 2.8, 5, 0, 0, TAU); }), '#9CC8C8', { lw: 0, a: w * Math.sin(u * Math.PI) }); }
}
// one date. It lies at y 0; higher up it turns over as it falls, so a heap of them never lies in rows. 62 px long
export function date(p, x = 0, y = 0) {
  p.g.save(); p.g.translate(0, -16); p.g.rotate(y > 0 ? y * 0.008 + x : 0.12 * Math.sin(x)); p.cut(cr([-31, 1], [-22, -12], [0, -16], [22, -12], [31, 0], [22, 13], [0, 16], [-22, 13]), '#7C3A1A');
  p.line(P((k) => { for (const s of [-1, 1]) { k.moveTo(-20, s * 5); k.quadraticCurveTo(0, s * 9, 21, s * 4); } }), INK, 1.8, 0.5); p.punch(P((k) => almond(k, -3, -7, 26, 5, -0.08))); p.cut(cr([25, -7, 1], [35, -5], [35, 6], [25, 8, 1]), '#D9A860', { lw: 2.2 }); p.g.restore();
}
// a large round tray with nothing on it
export function platter(p) {
  const E = (y, a, b) => P((k) => { k.ellipse(0, y, a, b, 0, 0, TAU); }); p.cut(E(-15, 112, 15), '#6A3D1E'); p.cut(E(-30, 160, 28), BRASS, { holes: P((k) => { for (let i = -5; i <= 5; i++) dot(k, i * 26, -10.5 - i * i * 0.42, 2.8); }) }); p.cut(E(-35, 147, 22), mix(BRASS, '#FFE9B8', 0.35), { lw: 2.6 });
  p.line(E(-34, 112, 15), INK, 2, 0.45); p.punch(P((k) => { for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; k.moveTo(130 * Math.cos(a) + 4, -34.5 + 18.4 * Math.sin(a)); k.ellipse(130 * Math.cos(a), -34.5 + 18.4 * Math.sin(a), 4, 1.9, 0, 0, TAU); } for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; k.moveTo(52 * Math.cos(a) + 13, -34 + 7 * Math.sin(a)); k.ellipse(52 * Math.cos(a), -34 + 7 * Math.sin(a), 13, 2.6, 0, 0, TAU); } }));
}
// lumps: st 0 = coal, 1 = the same pieces are gold. n of them around (x, y); r = size
function lump(p, x, y, r, st, i, t) {
  const pts = Array.from({ length: 6 }, (_, k) => { const a = (k / 6) * TAU + hash(i, 3) * 2, q = r * (0.8 + 0.34 * hash(i, k + 10)); return [x + Math.cos(a) * q, y + Math.sin(a) * q * 0.8, 1]; }), a0 = hash(i, 7) * 2;
  p.cut(cr(...pts), mix(i % 3 ? '#2A2024' : '#3A2C2E', i % 3 ? '#E8AE34' : '#F6CC5C', st), { lw: 2.4, holes: st > 0.5 ? P((k) => star(k, x, y, r * 0.36, r * 0.16)) : null });
  p.line(LN([x - r * 0.5 * Math.cos(a0), y - r * 0.42 * Math.sin(a0) - r * 0.2], [x + r * 0.34, y - r * 0.34]), mix('#6A5A60', '#FFF3C8', st), 2.6, 0.55 + 0.35 * st);
  if (st > 0.3) { const z = Math.max(0, Math.sin(t * 1.9 + i * 2.4)) ** 6 * st; if (z > 0.05) p.cut(P((k) => star(k, x + r * 0.3, y - r * 0.4, 11 * z, 3 * z)), '#FFF8DC', { lw: 0, flat: 1 }); }
}
// a heavy sack of raw hide, open, its lumps spilling out of the mouth; in the hand only three pieces. 250 px wide, 130 high
export function coalSack(p, t, st = 0, inHand = false) {
  if (inHand) { for (const [i, x, y] of [[1, -15, -12], [2, 14, -10], [3, 1, -30]]) lump(p, x, y, 15, st, i, t); return; }
  p.cut(cr([-128, 0, 1], [40, 0, 1], [58, -26], [64, -70], [46, -96, 1], [10, -104], [-50, -112], [-104, -88], [-134, -44]), '#6E4A32', { holes: P((k) => { for (let i = 0; i < 6; i++) almond(k, -96 + i * 26, -30 - 22 * (i % 2), 15, 2.4, 0.5); }) });
  p.line(P((k) => { k.moveTo(-104, -80); k.quadraticCurveTo(-60, -60, -66, -8); k.moveTo(-20, -100); k.quadraticCurveTo(4, -56, -4, -6); }), INK, 2.4, 0.5); p.cut(P((k) => { k.ellipse(54, -50, 17, 46, 0.12, 0, TAU); }), '#2A1510', { lw: 3 }); p.line(P((k) => { k.ellipse(54, -50, 19, 48, 0.12, 0, TAU); }), '#A87A50', 4);
  for (const [i, x, y, r] of [[4, 58, -20, 20], [5, 64, -52, 17], [6, 92, -14, 21], [7, 124, -12, 18], [8, 106, -40, 17], [9, 152, -9, 14], [10, 78, -34, 18], [11, 176, -7, 10]]) lump(p, x, y, r, st, i, t);
}
// an old pickaxe: a wooden handle through a forged head with two points. 360 px long; on the floor it rests on its head and leans
export function pickaxe(p, inHand = false) {
  p.g.save(); if (inHand) { p.g.translate(0, 120); p.g.rotate(0.1); } else { p.g.translate(0, -14); p.g.rotate(Math.PI + 0.16); p.g.translate(0, 330); }
  p.cut(cr([-9, 26, 1], [9, 26, 1], [7, -120], [9, -350, 1], [-9, -350, 1], [-7, -120]), '#9A6434', { lw: 2.8 }); p.line(LN([-2, 10], [-2, -300]), '#D8A868', 3, 0.5); for (const y of [-40, -52, -64]) p.line(LN([-8, y], [8, y - 4]), INK, 3, 0.7);
  p.cut(cr([-122, -276, 1], [-70, -322], [-18, -338], [18, -338], [70, -322], [122, -276, 1], [66, -300], [16, -306], [-16, -306], [-66, -300]), '#5E5450', { lw: 3 }); p.line(P((k) => { k.moveTo(-100, -290); k.quadraticCurveTo(0, -352, 100, -290); }), '#B9ADA0', 2.6, 0.55); p.cut(rr(-15, -346, 30, 46, 5), '#4B3A34', { lw: 2.6 }); p.g.restore();
}
// the reed pipe of the Yemeni villages: two reeds bound side by side, with finger holes. 190 px long, held aslant
export function mizmar(p, inHand = false) {
  p.g.save(); if (inHand) p.g.rotate(-0.9); else p.g.translate(0, -9); for (const y of [7, -7]) p.cut(rr(-92, y - 7, 176, 13, 5), '#C08A48', { lw: 2.4, holes: dots(row(-30, 62, y - 0.5, 18), 2.8) }); for (const x of [-70, -46, 70]) p.cut(rr(x, -15, 9, 30, 3), MAD, { lw: 1.8 }); p.cut(rr(-108, -6, 18, 12, 4), DARK, { lw: 2 }); for (const y of [9, -9]) p.cut(cr([82, y - 7, 1], [100, y - 9], [116, y - 17, 1], [120, y], [116, y + 17, 1], [100, y + 9], [82, y + 7, 1]), '#8A4E26', { lw: 2.4 }); p.g.restore();
}
