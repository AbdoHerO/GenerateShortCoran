// shadow_play backend: the twelve places of the true stories. Unlike the first 17 (style_shadow_sets.js, dressed for the desktop
// film by style_shadow_wide.js) these are cut once for both windows: x 0..1080 is a whole picture by itself, the sides go on
// from there. own: 1 = the sun and the moon stand behind the paper in the portrait too and the lamps follow `light`;
// shine(h, g, v, L) = light laid over the finished place; over: 1 = something in live(h) may pass before the sun.
// The same rules: no writing, no people in the paper, a crescent only on a mosque, nothing nailed to a wall that shows a being.
// old_town, old_room, palace, camp and river belong to any century: no wire, no pane of glass, no engine.
import { TAU, lerp, hash, noise1, rng, P, cr, pg, rr, dot, dots, row, almond, star, rosette, diamond, ell, arch, poly, mix, LN, QN, Pen } from './style_shadow_lib.js';
import { crown, palmTop, lanternBody } from './style_shadow_props.js';
import { win, curtain, palm, lattice, cushion, pot, crate, leafyFore, swing, swingHalo, dunes, skyline, band, starRow, circ, WD, X0, XW, MAD, TEA, SAF, IND, CREAM, WOOD, DARK, BRASS, IRON, CLAY, LEAF, WARM } from './style_shadow_sets.js';
import { shift, pane, door, chest, plant, dallah, lantern, mashrabiya, shrub, sack } from './style_shadow_wide.js';
import { jar, well, boat, cat, hearth, smoke, oilLamp, tent } from './style_shadow_things.js';

const FT = 640, INK = '#2A1208', FLAME = '#ff9a3c';      // (paper behind the ground goes on down behind it)

// ---------------------------------------------------------------- mud-brick architecture
// a house front: leaning walls, a parapet (steps | horns | plain), the ends of the palm beams, vents, bare brick where the plaster fell
function house(p, x0, x1, h, col, o = {}) {
  const w = x1 - x0, b = o.lean ?? 9, top = [[x0 - b, FT], [x0 - b, 0], [x0, -h]], R = rng(Math.round(x0 * 3 + h) >>> 0);
  if (o.top === 'steps') { const n = Math.max(2, Math.round(w / 70)), s = w / n; for (let i = 0; i < n; i++) for (const [a, k] of [[0.1, 0], [0.1, 17], [0.3, 17], [0.3, 34], [0.7, 34], [0.7, 17], [0.9, 17], [0.9, 0]]) top.push([x0 + (i + a) * s, -h - k]); }
  else if (o.top === 'horns') for (const s of [0, 1]) { const e = s ? x1 : x0, k = s ? -1 : 1, q = [[e, -h - 40], [e + k * 22, -h - 34], [e + k * 34, -h - 8], [e + k * 60, -h]]; top.push(...(s ? q.reverse() : q)); }
  top.push([x1, -h], [x1 + b, 0], [x1 + b, FT]); p.cut(pg(...top), col);
  if (o.beams !== 0) { const y = -h + (o.beams ?? 64), l = row(x0 + 26, x1 - 20, y, 44); p.line(P((q) => l.forEach(([x]) => { q.moveTo(x, y); q.lineTo(x + 5, y + 22); })), INK, 9, 0.35); p.cut(dots(l, 8), DARK, { lw: 2 }); p.punch(P((q) => { for (let x = x0 + 48; x < x1 - 30; x += 88) poly(q, [[x - 12, y + 52], [x + 12, y + 52], [x, y + 32]]); })); }
  p.line(P((q) => { for (let i = 0; i < w / 120; i++) { const x = x0 + 30 + R() * (w - 90), y = -110 - R() * (h - 260); for (let r = 0; r < 3; r++) for (let k = 0; k < 3 - (r % 2); k++) { q.rect(x + k * 26 + (r % 2) * 13, y + r * 12, 24, 10); } } }), INK, 1.8, 0.4);
  p.line(P((q) => { for (let i = 0; i < w / 90; i++) { const x = x0 + 20 + R() * (w - 40), y = -60 - R() * (h - 190); q.moveTo(x, y); q.quadraticCurveTo(x + 8 - 16 * R(), y + 22, x + 14 * (R() - 0.5), y + 40 + 20 * R()); } }), INK, 2, 0.35);
  if (o.base !== 0) { const c = mix(col, '#2A1208', 0.28); p.cut(pg([x0 - b - 3, 4], [x1 + b + 3, 4], [x1 + b, -52], [x0 - b, -52]), c, { lw: 2.4 }); p.line(P((q) => { for (let x = x0; x < x1; x += 46) { q.moveTo(x, -52); q.lineTo(x + 2, -27); q.moveTo(x + 23, -27); q.lineTo(x + 22, 0); } q.moveTo(x0 - b, -27); q.lineTo(x1 + b, -27); }), INK, 2, 0.5); }
}
// a small window with turned wood in it; it shines when it is dark
function hole(p, x, y, w, h, lit = 0.9, col = WOOD) {
  const f = P((q) => arch(q, x - 8, x + w + 8, y + 4, y - h * 0.62, y - h - 14)), a = P((q) => arch(q, x, x + w, y, y - h * 0.62, y - h)); p.cut(f, col, { lw: 2.4 }); p.punch(a); if (lit) p.lit(a, WARM, lit); p.cut(rr(x - 12, y, w + 24, 9, 3), DARK, { lw: 2 });
  p.line(P((q) => { for (let i = 1; i < 4; i++) { q.moveTo(x + (w * i) / 4, y); q.lineTo(x + (w * i) / 4, y - h * 0.8); } q.moveTo(x, y - h * 0.32); q.lineTo(x + w, y - h * 0.32); q.moveTo(x, y - h * 0.62); q.lineTo(x + w, y - h * 0.62); }), mix(col, '#1A0A04', 0.4), 4.4);
}
// an old plank door under a brick arch: nails, a ring, a stone step. ajar = a leaf stands open and the lamp of the house shows
function plankDoor(p, x, w, h, col, o = {}) {
  const ys = -h * 0.66, n = 11, cx = x + w / 2; p.cut(P((q) => arch(q, x - 26, x + w + 26, 3, ys, -h - 30)), CLAY);
  for (let i = 0; i < n; i++) { const a = Math.PI + (i / n) * Math.PI, b = Math.PI + ((i + 0.86) / n) * Math.PI, A = (t, r) => [cx + Math.cos(t) * (w / 2 + r), ys + Math.sin(t) * (h + ys + r) * 0.94]; p.cut(pg(A(a, 2), A(a, 24), A(b, 24), A(b, 2)), i % 2 ? '#D8A868' : '#B06A3A', { lw: 1.6 }); }
  const D = P((q) => arch(q, x, x + w, 3, ys, -h)); p.cut(D, col); const N = (x0, k) => dots([-0.12, -0.3, -0.48, -0.62].flatMap((y) => row(x0, x0 + k, h * y, k / 3)), 3.4);
  p.line(P((q) => { for (let k = 1; k < 6; k++) if (k !== 3) { q.moveTo(x + (w * k) / 6, 0); q.lineTo(x + (w * k) / 6, -h * 0.84); } }), INK, 2.4, 0.5); p.line(LN([cx, 0], [cx, -h + 4]), INK, 5); for (const y of [-0.2, -0.55]) p.cut(rr(x + 4, h * y - 6, w - 8, 13, 2), mix(col, '#1A0A04', 0.3), { lw: 2 }); p.punch(N(x + w * 0.12, w * 0.26)); p.punch(N(x + w * 0.62, w * 0.26));
  if (o.ajar) { const a = P((q) => { q.moveTo(cx, 3); q.lineTo(cx, -h + 6); q.bezierCurveTo(cx + w * 0.2, -h * 0.94, x + w, ys - h * 0.12, x + w, ys); q.lineTo(x + w, 3); q.closePath(); }); p.cut(a, '#7A4A24', { flat: 1 }); p.lit(a, '#ffb04e', 0.95); p.cut(pg([x + w, 3], [x + w, ys], [x + w - w * 0.13, -h * 0.8], [x + w - w * 0.13, -4]), mix(col, '#1A0A04', 0.25)); }
  for (const s of o.ajar ? [-1] : [-1, 1]) { p.line(circ(cx + s * 17, -h * 0.4, 9), INK, 6); p.line(circ(cx + s * 17, -h * 0.4, 9), BRASS, 3); } p.cut(rr(x - 34, -10, w + 68, 16, 4), '#C09A6A');
}
const amphorae = (p, x, list) => list.forEach(([dx, s, c]) => jar(p, x + dx, 0, s, c));
// what one sees first and never notices: the corner of the arch under which we stand
const nearArch = (p, col = '#2A160C') => { const m = WD ? 960 : 520; p.cut(P((q) => { q.rect(540 - m - 900, -1500, 2 * m + 1800, 2300); arch(q, 540 - m, 540 + m, 900, WD ? -640 : -720, WD ? -1010 : -1330); }), col, { rule: 'evenodd', flat: 1, lw: 0 }); };

// books and rolls on a shelf; no back carries a word
const books = (p, x0, x1, y, seed, s = 1) => { for (let x = x0, k = 0; x < x1 - 16 * s; k++) { const r = hash(k, seed); if (r < 0.2 && x < x1 - 70 * s) { for (const [a, b] of [[0, 0], [22, 0], [11, 19]]) { p.cut(circ(x + (13 + a) * s, y - (11 + b) * s, 11 * s), CREAM, { lw: 2 }); p.line(circ(x + (13 + a) * s, y - (11 + b) * s, 5 * s), INK, 1.8, 0.5); } x += 52 * s; continue; } const w = (15 + 13 * hash(k, seed + 1)) * s, h = (62 + 42 * r) * s; p.cut(rr(x, y - h, w, h, 2), [MAD, TEA, SAF, IND, '#7A4424', CREAM][Math.floor(hash(k, seed + 2) * 6)], { lw: 2 }); p.line(LN([x + 2, y - h * 0.78], [x + w - 2, y - h * 0.78]), '#F1DFB6', 2.4, 0.7); p.line(LN([x + 2, y - h * 0.2], [x + w - 2, y - h * 0.2]), '#F1DFB6', 2.4, 0.7); x += w + 1.5; } };
// a book stand: two crossed boards and an open book without a word
function rahle(p) { for (const s of [-1, 1]) p.cut(pg([s * 66, 2], [s * 50, 2], [-s * 58, -104], [-s * 44, -112]), WOOD, { holes: dots([[s * 30, -26, 3], [s * 14, -44, 3]]) }); for (const s of [-1, 1]) { p.cut(pg([0, -66], [s * 78, -128], [s * 82, -118], [0, -54]), MAD, { lw: 2.2 }); p.cut(cr([0, -68, 1], [s * 30, -100], [s * 76, -134, 1], [s * 74, -126, 1], [s * 34, -88], [0, -60, 1]), CREAM, { lw: 2.2 }); } }
// a slender column with its carved head and foot
function column(p, x, h = 1900) { p.cut(rr(x - 25, -h, 50, h), '#B07A48', { holes: P((q) => { for (let y = -110; y > -660; y -= 56) diamond(q, x, y, 7, 17); }) }); p.cut(pg([x - 58, -760], [x + 58, -760], [x + 52, -728], [x + 32, -680], [x - 32, -680], [x - 52, -728]), BRASS, { holes: P((q) => { for (const k of [-34, 0, 34]) star(q, x + k, -740, 10, 4.6); }) }); p.cut(rr(x - 66, -780, 132, 22, 4), DARK); p.cut(rr(x - 34, -684, 68, 13, 4), DARK, { lw: 2 }); p.cut(pg([x - 48, 3], [x + 48, 3], [x + 40, -34], [x + 30, -58], [x - 30, -58], [x - 40, -34]), CLAY); }
// a steel trolley with bowls and folded cloth
function trolley(p, x) { for (const k of [-86, 78]) p.cut(rr(x + k, -190, 9, 176, 3), IRON); for (const y of [-190, -76]) { p.cut(rr(x - 96, y, 192, 13, 4), '#A8B0A4'); } for (const k of [-82, 82]) p.cut(circ(x + k, -9, 11), DARK, { lw: 2 }); p.cut(cr([x - 70, -218, 1], [x - 10, -218, 1], [x - 22, -190, 1], [x - 58, -190, 1]), '#CFE0D6', { lw: 2.4 }); for (const [k, c] of [[0, CREAM], [1, '#79ADA2'], [2, CREAM]]) p.cut(rr(x + 8, -206 - k * 15, 70, 15, 5), c, { lw: 2.2 }); jar(p, x - 40, -76, 0.5, '#79ADA2'); p.cut(rr(x + 6, -104, 74, 28, 6), CREAM, { lw: 2.2 }); }
// reeds and bulrushes that lean with the wind
function reeds(p, t, s, k) { for (let i = 0; i < 13; i++) { const x = (i - 6) * 15 * s + 10 * hash(i, k), h = (130 + 130 * hash(i, k + 1)) * s, a = (hash(i, k + 2) - 0.5) * 0.36 + 0.05 * Math.sin(t * 1.1 + i * 0.5 + k), tx = x + h * a, w = 6 * s; p.cut(P((q) => { q.moveTo(x - w, 0); q.quadraticCurveTo(x - w * 0.6, -h * 0.55, tx, -h); q.quadraticCurveTo(x + w * 1.1, -h * 0.5, x + w, 0); q.closePath(); }), i % 3 ? '#5E7A38' : '#7A8A40', { lw: 2 }); if (i % 4 === 1) p.cut(P((q) => ell(q, tx, -h - 8 * s, 6.5 * s, 25 * s, a)), '#6A3A1E', { lw: 2 }); } }
// a calm river between two depths: a sheet of deep colour, the far bank upside down in it, long low ripples of cut paper
function water(h, far, near) {
  const [, y0] = h.pt(0, 0, far), [, y1] = h.pt(0, 0, near), X9 = WD ? -430 : -10, W9 = WD ? 1940 : 1100;
  h.draw((g) => { const q = g.createLinearGradient(0, y0, 0, y1 + 30); q.addColorStop(0, '#A9CDBF'); q.addColorStop(0.45, '#5FA09C'); q.addColorStop(1, '#2C6E78'); g.fillStyle = q; g.fillRect(X9, y0, W9, y1 - y0 + 60); g.save(); g.beginPath(); g.rect(X9, y0, W9, y1 - y0 + 60); g.clip(); }); h.mirror(1, far, (y1 - y0) * 0.95, 0.62); h.mirror(0, far, (y1 - y0) * 0.95, 0.4);
  h.draw((g) => { for (const [n, c, lw, al, sp, sd] of [[60, '#EAF6E8', 2.6, 0.5, 15, 3], [46, '#174A56', 2.4, 0.42, -11, 4]]) g.stroke(((g.strokeStyle = c), (g.lineWidth = lw), (g.lineCap = 'round'), (g.globalAlpha = al), P((p) => { for (let i = 0; i < n; i++) { const d = lerp(far - 0.1, near, ((i + 0.5) / n) ** 0.8), L = 50 + 130 * hash(i, sd), S = WD ? 4600 : 3000, x = ((((hash(i, sd + 5) * S + h.tau * sp) % S) + S) % S) - (WD ? 1750 : 960), a = h.pt(x - L, 0, d), b = h.pt(x + L, 0, d), k = (b[0] - a[0]) * 0.05; p.moveTo(a[0], a[1]); p.bezierCurveTo(lerp(a[0], b[0], 0.3), a[1] - k, lerp(a[0], b[0], 0.7), a[1] + k, b[0], b[1]); } }))); g.globalAlpha = 1; g.restore(); });
  h.at(near + 0.35, (p) => { const w = 190, S0 = WD ? -1300 : -700, S1 = WD ? 2400 : 1800, off = ((h.tau * 14) % w + w) % w, y = -4 + 4 * Math.sin(h.tau * 0.8); p.cut(P((q) => { q.moveTo(S0, 160); q.lineTo(S0, y); for (let x = S0 - w; x < S1; x += w) q.bezierCurveTo(x + off + w * 0.35, y - 15, x + off + w * 0.62, y - 15, x + off + w, y); q.lineTo(S1 + w, 160); q.closePath(); }), '#2F7480', { lw: 2.4, holes: P((q) => { for (let x = S0 - w; x < S1; x += w) almond(q, x + off + w * 0.5, y + 9, 74, 4, 0); }) }); }, 0.1);
}
// moored boats [x, depth, length, colour, what is on them], the reeds of the bank [x, size, seed]
const BOATS = [[WD ? 160 : 130, 2.15, 560, '#8A4E26', { load: 1 }], [WD ? 1010 : 985, 2.7, 430, '#6A4430', { mast: 0, lamp: 1 }], ...(WD ? [[-640, 2.5, 460, '#7A4424', { mast: 0, load: 1 }], [1560, 2.2, 540, '#94562C', { lamp: 1 }]] : [])], REEDS = [[-130, 1.05, 3], [840, 0.85, 7], [1190, 1.1, 11], ...(WD ? [[-420, 1.1, 15], [1420, 0.95, 19], [-820, 1, 23]] : [])];
// a brass burner for incense
function burner(p, x) { p.cut(cr([x - 34, 2, 1], [x + 34, 2, 1], [x + 14, -22], [x + 9, -64], [x - 9, -64], [x - 14, -22]), BRASS); p.cut(cr([x - 46, -104, 1], [x + 46, -104, 1], [x + 34, -70], [x, -58], [x - 34, -70]), BRASS, { holes: dots(row(x - 26, x + 26, -84, 13), 3) }); p.cut(cr([x - 40, -106, 1], [x + 40, -106, 1], [x + 26, -142], [x, -168, 1], [x - 26, -142]), BRASS, { holes: P((q) => { for (const [a, b] of [[-18, -118], [0, -118], [18, -118], [-9, -136], [9, -136]]) star(q, x + a, b, 5, 2.4); }) }); }
const arcade = (p, xs, w, yb, ys, ya, col, stripe) => { p.g.fillStyle = p.col(col); p.g.fillRect(X0, -1900, XW, 1902 + (yb > 100 ? yb : 0)); for (const x of xs) for (let i = 0; i < 15; i++) { const A = (t, k) => [x + w / 2 + Math.cos(t) * (w / 2 + k), ys + Math.sin(t) * (ys - ya + k) * 0.92], a = Math.PI * (1 + i / 15), b = Math.PI * (1 + (i + 1) / 15); p.cut(pg(A(a, -8), A(a, 46), A(b, 46), A(b, -8)), i % 2 ? CREAM : stripe, { lw: 1.6 }); } const h = P((q) => xs.forEach((x) => arch(q, x, x + w, yb, ys, ya))); p.punch(h); p.line(h, INK, 5); for (const x of xs) for (const e of [x - 22, x + w + 2]) p.cut(rr(e, ys - 8, 20, 16, 3), DARK, { lw: 2 }); };
const SHOP = WD ? [[60, -980, 60, 1.05, 1], [800, -980, 60, 1.05, 2], [1200, -980, 60, 1.05, 3], [-560, -980, 60, 1.05, 4]] : [[60, -1240, 190, 1.2, 1], [800, -1240, 190, 1.2, 2]];
// the lamps of the hall: [x, y of the hook, chain, size, seed]
const HALL = WD ? [[-230, -1080, 190, 1.25, 2], [210, -1080, 160, 1.35, 1], [870, -1080, 160, 1.35, 3], [1310, -1080, 190, 1.25, 4]] : [[120, -1420, 440, 1.4, 1], [960, -1420, 440, 1.4, 3], [540, -1420, 210, 1.8, 2]];

const clamp01 = (x) => Math.max(0, Math.min(1, x));
// ---- the road: the outline of the minibus, its windows, and the three strips of land that run by (finished textures that repeat)
const BUS = cr([-346, 60, 1], [-356, -200], [-344, -470], [-312, -572], [-260, -594, 1], [960, -594, 1], [1016, -560], [1096, -420], [1196, -262, 1], [1330, -240], [1470, -206], [1508, -150], [1512, 60, 1]);
const WINS = [[[-282, -474], [84, -474], [84, -242], [-282, -242]], [[114, -474], [376, -474], [376, -242], [114, -242]], [[406, -474], [668, -474], [668, -242], [406, -242]], [[698, -474], [926, -474], [982, -242], [698, -242]], [[968, -520], [996, -528], [1160, -262], [1022, -242]]];
const lampX = (i, s) => i * 1500 + 380 - (WD ? 600 : 700) - ((s * 660) % 1500);      // the street lamps of the near strip
const STRIPS = new Map(), STRIP = {
  far: [2600, 620, 0.6, 0.5, (p) => { p.cut(P((q) => { q.moveTo(-4, 40); for (let x = 0; x <= 2600; x += 20) { const a = (x / 2600) * TAU; q.lineTo(x, -150 - 62 * Math.sin(a * 2 + 1) - 34 * Math.sin(a * 5) - 16 * Math.sin(a * 9 + 2)); } q.lineTo(2604, 40); q.closePath(); }), '#A8743E'); skyline(p, 201, { h: [60, 190], dome: 1, foot: 40, x0: 260, x1: 1050, col: '#9A6A3E' }); skyline(p, 207, { h: [50, 150], dome: 1, foot: 40, x0: 1700, x1: 2350, col: '#9A6A3E' }); }],
  mid: [2800, 780, 0.75, 0.26, (p) => { for (const [x, h, k] of [[160, 420, 0.05], [260, 520, -0.04], [1180, 460, 0.04], [1880, 540, -0.03], [2580, 440, 0.05]]) palm(p, x, h, k, x, 1.25); house(p, 520, 860, 250, '#A87040', { top: 'steps' }); hole(p, 570, -110, 44, 84, 0.95); hole(p, 690, -110, 44, 84, 0.95); hole(p, 790, -110, 44, 84, 0); for (const [x, r, s] of [[1000, 88, 5], [1420, 104, 7], [2210, 96, 11], [2360, 76, 13]]) { p.cut(rr(x - 9, -190, 18, 196), DARK); crown(p, x, -190 - r * 0.5, r, '#5E7E3C', s); } house(p, 1560, 1780, 190, '#94592F', { top: 'horns' }); hole(p, 1610, -80, 40, 76, 0.95); for (let i = 0; i < 22; i++) shrub(p, 60 + i * 126, 0.8 + 0.6 * hash(i, 4), i + 40, '#6F7A3A'); p.cut(rr(-4, -12, 2808, 60), '#94703E', { lw: 0 }); }],
  near: [1500, 940, 0.7, 0.06, (p) => { p.cut(rr(370, -800, 20, 806, 4), '#3A2A22'); p.cut(rr(300, -800, 160, 14, 4), '#3A2A22'); p.cut(cr([356, -780, 1], [404, -780, 1], [416, -750, 1], [344, -750, 1]), '#F0D9A4'); for (let i = 0; i < 5; i++) shrub(p, 640 + i * 170, 1.5 + 0.8 * hash(i, 6), i + 70, '#5E6A30'); }],
};
function strip(name) {
  if (STRIPS.has(name)) return STRIPS.get(name); const [w, h, q, u, paint] = STRIP[name], mk = (s) => { const c = new OffscreenCanvas(Math.ceil(w * s), Math.ceil((h + 40) * s)), g = c.getContext('2d'); g.setTransform(s, 0, 0, s, 0, h * s); return [c, g]; }, [c, g] = mk(q), [e, eg] = mk(0.4); paint(new Pen(g, u, 'set', eg));
  const blur = (src, px) => { const d = new OffscreenCanvas(src.width, src.height), x = d.getContext('2d'); x.filter = `blur(${px}px)`; x.drawImage(src, 0, 0); return d; }, T = { c: name === 'near' ? blur(c, 2.4) : name === 'far' ? blur(c, 1) : c, em: blur(e, 2.2), w, h }; STRIPS.set(name, T); return T;
}
// a strip at depth d, moved by `off` to the left, with the light of its windows
function drift(h, name, d, off, dy) { const T = strip(name), x = -(((off % T.w) + T.w) % T.w), go = (g, c) => { for (let i = WD ? -1 : 0; i < 3; i++) { const a = x + i * T.w - (WD ? 600 : 700); if (a > (WD ? 2500 : 1900) || a + T.w < (WD ? -1400 : -800)) continue; g.drawImage(c, a, -T.h + dy, T.w, T.h + 40); } }; h.at(d, (p) => go(p.g, T.c)); h.lights(d, (g) => go(g, T.em), (g) => go(g, T.c)); }
// ---- the kitchen and the hall
// a chair seen from its side, the person faces +x; the seat is 118 high like the prop
function chairBack(p, wood = DARK, seat = MAD) { p.cut(rr(38, -106, 11, 106, 3), wood); p.cut(cr([-54, 0, 1], [-43, 0, 1], [-42, -108], [-50, -290], [-63, -288], [-56, -108]), wood); p.cut(cr([-64, -290, 1], [-42, -292, 1], [-36, -176, 1], [-54, -172, 1]), seat, { holes: dots([[-52, -262, 3], [-50, -234, 3], [-48, -206, 3]]) }); p.cut(rr(-54, -118, 108, 16, 5), wood === DARK ? WOOD : wood); p.cut(cr([-46, -118, 1], [46, -118, 1], [44, -130], [0, -133], [-44, -130]), seat); }
function hanging2(p, x) { p.cut(rr(x, -840, 190, 230, 6), WOOD, { holes: dots([...row(x + 14, x + 176, -826, 24), ...row(x + 14, x + 176, -624, 24)], 3) }); p.cut(rr(x + 22, -816, 146, 182, 3), CREAM); for (const [a, b, c] of [[-26, -700, '#7A9A3E'], [22, -690, MAD], [0, -740, SAF]]) p.cut(circ(x + 95 + a, b, 25), c, { lw: 2.2 }); }
function shelfUnit(p, x) { p.cut(rr(x, -560, 300, 562, 5), '#94562E'); for (let r = 0; r < 3; r++) { const y = -250 - r * 100; p.cut(rr(x + 16, y - 84, 268, 88, 3), '#5A3218', { lw: 2.4 }); for (let i = 0; i < 4; i++) { const q = x + 50 + i * 64; (i + r) % 2 ? jar(p, q, y, 0.52, [TEA, SAF, '#B0683A'][(i + r) % 3]) : [0, 1, 2].forEach((k) => p.cut(rr(q - 26 + k * 2, y - 12 - k * 12, 52 - k * 4, 12, 5), CREAM, { lw: 1.8 })); } } for (const s of [0, 1]) p.cut(rr(x + 16 + s * 137, -226, 131, 204, 4), '#A8683A', { lw: 2.4, holes: P((q) => rosette(q, x + 82 + s * 137, -124, 32)) }); p.cut(rr(x - 10, -576, 320, 22, 5), DARK); }
// blossoms and leaves: [x, y, radius]
function flowers(p, list, seed, cols = ['#C8386A', '#F0DDB8', '#D8633A']) { list.forEach(([x, y, r], i) => { for (let k = 0; k < 3; k++) { const a = hash(i * 3 + k, seed) * TAU; p.cut(P((q) => almond(q, x + Math.cos(a) * r * 0.9, y + Math.sin(a) * r * 0.9, r * 1.1, r * 0.34, a)), '#5E7E3C', { lw: 2 }); } }); list.forEach(([x, y, r], i) => { const c = cols[Math.floor(hash(i, seed + 7) * cols.length)]; p.cut(P((q) => { for (let k = 0; k < 7; k++) { const a = (k / 7) * TAU + i; dot(q, x + Math.cos(a) * r * 0.44, y + Math.sin(a) * r * 0.44, r * 0.34); } }), c, { lw: 2.4 }); p.cut(circ(x, y, r * 0.42), mix(c, '#FFF0D0', 0.3), { lw: 1.8 }); p.cut(circ(x, y, r * 0.14), SAF, { lw: 1.4 }); }); }
// a round table laid for guests
function feast(p, x) { p.cut(cr([x - 142, -206, 1], [x + 142, -206, 1], [x + 150, -120], [x + 158, 4, 1], [x + 96, -6], [x + 32, 4], [x - 32, -6], [x - 96, 4], [x - 158, 4, 1], [x - 150, -120]), '#F0DDB8', { holes: P((q) => { for (let i = -3; i <= 3; i++) star(q, x + i * 40, -32, 9, 4); }) }); for (const s of [-0.62, -0.2, 0.24, 0.66]) p.line(QN(x + s * 140, -200, x + s * 156, -100, x + s * 150, -8), INK, 2.4, 0.3); p.cut(cr([x - 150, -212, 1], [x + 150, -212, 1], [x + 138, -166], [x, -146], [x - 138, -166]), '#C8452A', { holes: dots(row(x - 100, x + 100, -186, 25), 3) }); p.cut(P((q) => ell(q, x, -212, 152, 13)), CREAM); for (const s of [-1, 1]) { p.cut(P((q) => ell(q, x + s * 92, -220, 38, 7)), CREAM, { lw: 2 }); p.cut(cr([x + s * 50 - 11, -258, 1], [x + s * 50 + 11, -258, 1], [x + s * 50 + 7, -216, 1], [x + s * 50 - 7, -216, 1]), '#CFE4DC', { lw: 2 }); } p.cut(rr(x - 15, -252, 30, 38, 6), BRASS, { lw: 2.4 }); flowers(p, [[x, -284, 27], [x - 28, -266, 21], [x + 28, -266, 21]], x + 77); }
// strings of light [x0, y0, x1, y1, depth] and their bulbs; brass chandeliers [x, y of the ceiling, size, seed]
const TOP = WD ? -960 : -1330, STRINGS = [[-520, TOP + 60, 150, TOP + 190, 1.2], [150, TOP + 190, 930, TOP + 190, 1.2], [930, TOP + 190, 1600, TOP + 60, 1.2], ...(WD ? [[-1100, TOP + 160, -520, TOP + 60, 1.2], [1600, TOP + 60, 2200, TOP + 160, 1.2]] : [[-300, -960, 540, -1180, 1.9], [540, -1180, 1380, -960, 1.9]])];
const bulbs = (s, i, t) => Array.from({ length: 15 }, (_, k) => { const u = (k + 0.5) / 15, my = Math.max(s[1], s[3]) + 110 + 5 * Math.sin(t * 0.7 + i); return [(1 - u) ** 2 * s[0] + (1 - u) * u * (s[0] + s[2]) + u * u * s[2], (1 - u) ** 2 * s[1] + 2 * (1 - u) * u * my + u * u * s[3] + 11]; });
const LUSTRES = WD ? [[-300, -985, 0.72, 0], [1380, -985, 0.72, 2]] : [[190, -1360, 1, 0], [890, -1360, 1, 2]];
function lustre(p, x, y, s, t) { const g = p.g; g.save(); g.translate(x, y); g.rotate(0.012 * Math.sin(t * 0.8)); g.scale(s, s); p.line(LN([0, 0], [0, 110]), INK, 5); p.cut(cr([-10, 104, 1], [10, 104, 1], [22, 140], [9, 178], [12, 214], [0, 236, 1], [-12, 214], [-9, 178], [-22, 140]), BRASS); for (const k of [-1, 1]) for (const w of [62, 122]) { const a = P((q) => { q.moveTo(0, 190); q.bezierCurveTo(k * w * 0.4, 236, k * w, 226, k * w, 172); }); p.line(a, INK, 9); p.line(a, BRASS, 4.6); } for (const w of [-122, -62, 0, 62, 122]) { const yb = w ? 172 : 104; if (!w) continue; p.cut(cr([w - 15, yb, 1], [w + 15, yb, 1], [w + 7, yb + 11], [w - 7, yb + 11]), BRASS, { lw: 2 }); p.cut(rr(w - 5, yb - 32, 10, 32, 2), CREAM, { lw: 2 }); p.cut(cr([w - 6, yb - 34], [w, yb - 58 - 3 * noise1(t * 5, w), 1], [w + 6, yb - 34], [w, yb - 28]), '#FFD25C', { lw: 1.6, flat: 1 }); } for (const w of [-92, -46, 0, 46, 92]) p.cut(P((q) => almond(q, w, 246 - Math.abs(w) * 0.18, 30, 11, Math.PI / 2)), '#F6E6BE', { lw: 1.8 }); g.restore(); }

// ---------------------------------------------------------------- the places
export const PLACES = {
  // a lane of any old Arab town: near houses at both sides, a room built across the lane on an arch, the town and the moon behind
  old_town: {
    sky: 1, own: 1, sun: WD ? [[690, 408], [700, 500]] : [[650, 262], [640, 420]], layers: [
      { d: 6.4, u: 0.6, paint(p) { p.cut(rr(436, -300, 210, 300 + FT), '#A87040'); p.cut(cr([470, -300, 1], [462, -350], [540, -436, 1], [618, -350], [610, -300, 1]), '#9A6A40'); for (const x of [466, 528, 590]) hole(p, x, -170, 26, 60, 0.9); skyline(p, 131, { h: [170, 460], dome: 1, foot: FT, x0: WD ? -3600 : -1700, x1: WD ? 4400 : 2900 }); for (const [x, h] of [[-420, 560], [430, 520], [660, 470], [1250, 640], [1420, 540]]) palm(p, x, h, 0.06, x + 900, 1.15); } },
      { d: 4.3, u: 0.4, paint(p) {
        house(p, -900, -420, 560, '#A87040', { top: 'steps' }); house(p, -420, -60, 760, '#9A6238', { top: 'horns' }); house(p, -60, 372, 610, '#AE7644', { top: 'steps' }); house(p, 372, 742, 320, '#A87444', { top: 'steps', beams: 46 }); plankDoor(p, 500, 104, 212, '#7A3A22', { ajar: 1 }); hole(p, 404, -150, 40, 76, 0.95); hole(p, 662, -150, 40, 76, 0.95); house(p, 742, 1120, 660, '#A06A3C', { top: 'horns' }); house(p, 1500, 1980, 640, '#A87040', { top: 'steps' });
        for (const [x, y, k] of [[-340, -470, 0.9], [-200, -470, 0], [-340, -250, 0.7], [20, -420, 0.9], [140, -420, 0.9], [262, -240, 1], [262, -420, 0], [800, -470, 0.9], [930, -470, 0.9], [790, -260, 1], [-800, -330, 0.9], [-620, -330, 0], [1600, -420, 0.9], [1780, -420, 0.8]]) hole(p, x, y, 46, 92, k);
        // the wind tower
        shift(p, 0, WD ? 130 : 0, () => { p.cut(pg([946, -650], [1090, -650], [1080, -1010], [956, -1010]), '#A06A3C', { holes: P((q) => { for (let i = 0; i < 4; i++) q.rect(972 + i * 26, -960, 12, 130); }) }); p.cut(rr(940, -1032, 156, 24, 4), DARK); p.cut(rr(948, -800, 140, 12, 2), DARK, { lw: 2 }); });
        palm(p, 1300, 700, -0.05, 41, 1.25); palm(p, -1100, 640, 0.07, 43, 1.2); } },
      { d: 3, u: 0.24, paint(p) {
        // the room over the lane
        const o = P((q) => arch(q, 322, 758, FT, -250, -452)); p.cut(P((q) => { q.rect(40, -640, 1000, 640 + FT); }), '#A46838'); { const T = []; for (let i = 0; i < 14; i++) for (const [a, k] of [[0.1, 0], [0.1, 15], [0.3, 15], [0.3, 30], [0.7, 30], [0.7, 15], [0.9, 15], [0.9, 0]]) T.push([40 + (i + a) * 71.4, -640 - k]); p.cut(pg([40, -626], ...T, [1040, -626]), '#A46838'); }
        for (let i = 0; i < 15; i++) { const A = (t, r) => [540 + Math.cos(t) * (218 + r), -250 + Math.sin(t) * (190 + r)], a = Math.PI * (1 + i / 15), b = Math.PI * (1 + (i + 0.9) / 15); p.cut(pg(A(a, -4), A(a, 40), A(b, 40), A(b, -4)), i % 2 ? '#E2BC82' : '#A8482A', { lw: 1.8 }); }
        p.punch(o); p.line(P((q) => arch(q, 322, 758, FT, -250, -452)), INK, 5); p.cut(rr(40, -652, 1000, 13, 3), DARK); { const l = row(64, 1020, -508, 48); p.cut(dots(l.filter(([x]) => x < 330 || x > 750), 7), DARK, { lw: 2 }); }
        mashrabiya(p, 400, -506, 280, 92); hole(p, 214, -520, 44, 78); hole(p, 826, -520, 44, 78, 0.7); hole(p, 214, -300, 44, 78, 0); hole(p, 826, -300, 44, 78, 0.9); } },
      { d: 2.3, u: 0.1, paint(p) {
        // left: a tall house with its oriel and its door ajar; beyond it a lower one, then a wall with a stair
        house(p, -700, -300, 640, '#9A5E34', { top: 'steps' }); house(p, -300, 186, WD ? 800 : 940, '#8E5530', { top: 'horns', beams: 60 }); plankDoor(p, -66, 176, 372, '#5E6E4A', { ajar: 1 }); mashrabiya(p, -110, -520, 214, 210); hole(p, -240, -300, 54, 104, 0.9); hole(p, -240, -640, 54, 104, 0.8); hole(p, 118, -640, 40, 88, 0.8);
        plankDoor(p, -590, 150, 320, '#7A4424'); hole(p, -410, -330, 50, 96, 0.9); hole(p, -640, -430, 44, 84, 0.7); hole(p, -470, -430, 44, 84, 0); house(p, -1300, -720, 420, '#A06A3C', { top: 'plain', beams: 0 });
        // right: a house with a bench at its foot, then a garden wall with a gate and its palms
        for (const [x, h, k] of [[1330, 690, 0.05], [1500, 590, -0.06], [1690, 720, 0.04]]) palm(p, x, h, k, x, 1.25); house(p, 1290, 2100, 330, '#A87040', { top: 'steps', beams: 0 }); plankDoor(p, 1440, 150, 292, '#17706A');
        house(p, 906, 1290, 600, '#94592F', { top: 'steps', beams: 56 }); plankDoor(p, 1080, 150, 330, '#7A3A22'); hole(p, 958, -330, 54, 104, 0.95); hole(p, 1000, -470, 40, 74, 0.8); hole(p, 1180, -470, 40, 74, 0.8);
        // shade of palm mats over the door of the right house
        for (const x of [936, 1262]) p.cut(rr(x, -392, 11, 396, 3), DARK, { lw: 2 }); for (let i = 0; i < 9; i++) p.cut(pg([906 + i * 42, -430], [950 + i * 42, -430], [944 + i * 42, -372 + (i % 2) * 9], [900 + i * 42, -372 + (i % 2) * 9]), i % 2 ? '#C8A060' : '#A87A40', { lw: 2 }); p.cut(rr(896, -438, 396, 12, 3), DARK, { lw: 2 }); } },
      { d: 1.1, u: 0.03, q: 1.3, paint(p) {
        amphorae(p, -40, [[0, 1.25, '#A8603A'], [66, 0.95, '#C08450'], [24, 0.7, '#8E4A2A']]); sack(p, -420, 0.9, SAF); sack(p, -338, 0.75, MAD); amphorae(p, -640, [[0, 1.4, '#B0683A'], [84, 1.0, '#94502E']]);
        shift(p, 1010, 0, () => { p.cut(rr(-90, -62, 300, 64, 8), '#B88A5A'); p.line(LN([-88, -34], [208, -34]), INK, 2.2, 0.5); p.cut(rr(-98, -74, 316, 16, 6), '#D0A470'); }); jar(p, 1210, -74, 0.72, '#C08450'); crate(p, 1700, 0, 130, 74, SAF); amphorae(p, 1610, [[0, 1.2, '#A8603A']]); } },
      { d: 0.7, u: 0.02, q: 1.3, paint(p) { if (WD) shift(p, 1400, 0, () => well(p, 0)); } },
    ],
    floor(h) { cobbles(h); }, ground: { a: '#B98A58', b: '#5E3A20', edge: 'stone', orn: 'crack', da: 2.3 },
    live(h) {
      swing(h, 540, -452, 26, 0.95, 2.95, 1); swing(h, -20, -506, 24, 0.9, 2.1, 3, [SAF, MAD, SAF]); swing(h, 1095, -372, 14, 0.85, 2.1, 5, [MAD, SAF, TEA]);
      h.at(4.2, (p) => smoke(p, 150, -650, h.tau, 5, 200), 0.2); h.at(1.05, (p) => { p.g.translate(1060, -74); cat(p, h.tau, 0.92, '#5A3420'); }); if (WD) h.at(2.2, (p) => { p.g.translate(-505, -676); cat(p, h.tau + 3, 0.8, '#4A2A1A'); });
    },
    halos: [swingHalo(540, -452, 26, 0.95, 2.95), swingHalo(-20, -506, 24, 0.9, 2.1), swingHalo(1095, -372, 14, 0.85, 2.1), [540, 4, 2.6, 420, FLAME, 0.4, 'pool', 0.2], [60, 6, 1.9, 420, FLAME, 0.55, 'pool', 0.16], [1110, 6, 1.9, 380, FLAME, 0.45, 'pool', 0.16], [540, -250, 3.4, 330, FLAME, 0.3, 'pool']],
    fore(p) { nearArch(p); },
  },
  // a room of an old mud house or an old school: niches, a high window, books on a shelf, mats; people sit on the floor
  old_room: {
    own: 1, layers: [
      { d: 5, u: 0.56, paint(p) { skyline(p, 141, { h: [160, 420], dome: 1, foot: FT, x0: WD ? -3400 : -1500, x1: WD ? 4300 : 2700 }); for (const [x, h] of [[-420, 640], [-170, 560], [230, 700]]) palm(p, x, h, 0.05, x + 700, 1.2); } },
      { d: 2.2, u: 0.28, solid: true, paint(p) {
        const CE = WD ? -930 : -1170; p.g.fillStyle = p.col('#A9733F'); p.g.fillRect(X0, -1900, XW, 1902); p.line(P((q) => { const R = rng(5); for (let i = 0; i < 70; i++) { const x = X0 + R() * XW, y = -170 - R() * 900; q.moveTo(x, y); q.quadraticCurveTo(x + 50, y - 26, x + 110, y - 4); } }), INK, 3, 0.16);
        // the ceiling of palm trunks and matting
        p.g.fillStyle = p.col('#5E3A22'); p.g.fillRect(X0, -1900, XW, 1900 + CE); p.line(P((q) => { for (let x = X0; x < X0 + XW; x += 23) { q.moveTo(x, -1900); q.lineTo(x, CE - 40); } for (let y = -1880; y < CE - 40; y += 34) { q.moveTo(X0, y); q.lineTo(X0 + XW, y); } }), '#C08A50', 2, 0.35); p.cut(rr(X0, CE - 40, XW, 34, 4), DARK); p.cut(dots(row(X0 + 30, X0 + XW, CE + 8, 66), 21), '#8A5A30'); p.line(P((q) => row(X0 + 30, X0 + XW, CE + 8, 66).forEach(([x, y]) => { dot(q, x, y, 13); dot(q, x, y, 6); })), INK, 2, 0.45);
        // plaster cut through in triangles, a painted band at the foot
        p.punch(P((q) => { for (let x = X0 + 20; x < X0 + XW; x += 84) { poly(q, [[x - 13, CE + 82], [x + 13, CE + 82], [x, CE + 58]]); poly(q, [[x + 29, CE + 58], [x + 55, CE + 58], [x + 42, CE + 82]]); } })); band(p, -150, 152, '#8A4A2A'); p.cut(P((q) => { q.moveTo(X0, -150); for (let x = X0; x < X0 + XW; x += 46) { q.lineTo(x + 23, -178); q.lineTo(x + 46, -150); } q.closePath(); }), '#8A4A2A', { lw: 2 }); p.cut(rr(X0, -132, XW, 10), CREAM, { lw: 1.6 });
        // the high window; the door to the yard
        for (const x of WD ? [150, 1330] : [150]) { hole(p, x, -560, 176, 250, 0.35); p.cut(rr(x - 26, -556, 228, 18, 4), WOOD); }
        const yard = P((q) => arch(q, -262, -44, FT, -330, -452)); p.cut(P((q) => arch(q, -288, -18, 3, -324, -486)), WOOD, { holes: P((q) => { for (let y = -30; y > -330; y -= 42) for (const x of [-275, -31]) diamond(q, x, y, 4, 8); }) }); p.punch(yard); p.line(yard, INK, 4); p.cut(pg([-262, 2], [-262, -340], [-318, -372], [-330, -6]), '#6A4426', { holes: dots([-60, -150, -240, -310].map((y) => [-292, y]), 3.4) });
        // niches in the wall: lamp, jar, books
        for (const [x, w, y, h] of [[652, 116, -560, 200], [452, 84, -640, 130], ...(WD ? [[1640, 110, -520, 190], [-560, 110, -560, 190]] : [])]) { p.cut(P((q) => arch(q, x - 14, x + w + 14, y + 12, y - h * 0.62, y - h - 20)), '#C89A62'); p.cut(P((q) => arch(q, x, x + w, y, y - h * 0.62, y - h)), '#6E4426'); p.cut(rr(x - 20, y, w + 40, 12, 3), WOOD); }
        jar(p, 494, -640, 0.62, '#B8683A'); p.lit(P((q) => arch(q, 652, 768, -560, -684, -760)), '#ffae55', 0.55); if (WD) { jar(p, 1695, -520, 0.95, '#A8603A'); books(p, -556, -454, -560, 71, 0.95); }
        for (const y of [-470, -640]) { p.cut(rr(866, y, 330, 15, 3), WOOD); for (const x of [890, 1160]) p.cut(pg([x, y + 15], [x + 13, y + 15], [x + 6, y + 44]), DARK, { lw: 2 }); } books(p, 880, 1064, -470, 31, 1.15); jar(p, 1120, -470, 0.76, '#94502E'); books(p, 966, 1180, -640, 37, 1.1); jar(p, 912, -640, 0.7, '#C08450');
        for (const [x, y, r] of [...(WD ? [[-400, -760, 62], [1560, -800, 46]] : [[372, -800, 50]])]) { p.cut(circ(x, y, r), '#D2A05A', { lw: 2.6 }); for (const k of [0.78, 0.52, 0.26]) p.line(circ(x, y, r * k), k === 0.52 ? MAD : '#7A4A24', 4, 0.8); p.punch(P((q) => { for (let i = 0; i < 12; i++) { const a = (i * TAU) / 12; dot(q, x + Math.cos(a) * r * 0.65, y + Math.sin(a) * r * 0.65, 2.8); } })); }
        if (WD) { p.cut(rr(-760, -700, 140, 11, 4), DARK); p.cut(rr(-748, -690, 116, 330), MAD, { holes: P((q) => { for (let y = -650; y < -390; y += 62) star(q, -690, y, 22, 10); }) }); } } },
      { d: 1.0, u: 0.05, q: 1.2, paint(p) {
        p.cut(rr(150, -40, 640, 42, 14), '#A8482A', { holes: P((q) => { for (let x = 178; x < 780; x += 34) diamond(q, x, -18, 5, 10); }) }); [[158, TEA], [318, SAF], [478, MAD], [638, TEA]].forEach(([x, c]) => cushion(p, x, -146, 140, 104, c));
        chest(p, 900, 250, 132, '#7A4424'); p.cut(rr(928, -186, 150, 22, 9), IND, { holes: dots(row(944, 1066, -175, 20), 2.6) }); p.cut(rr(940, -208, 128, 22, 9), CREAM); shift(p, 1118, -160, () => jar(p, 0, 0, 0.62, '#B8683A'));
        p.cut(pg([-88, -60], [44, -60], [34, -72], [-78, -72]), WOOD); for (const x of [-76, 24]) p.cut(rr(x, -62, 11, 64, 2), DARK, { lw: 2 }); jar(p, -22, -72, 1.35, '#A8603A');
        if (WD) { p.cut(rr(-560, -40, 330, 42, 14), TEA, { holes: P((q) => { for (let x = -536; x < -240; x += 34) diamond(q, x, -18, 5, 10); }) }); cushion(p, -550, -146, 140, 104, SAF); cushion(p, -390, -146, 140, 104, MAD); for (const [x, h, c] of [[1330, 420, '#D2A860'], [1378, 380, '#C08A4A'], [1424, 440, '#D8B070']]) { p.cut(rr(x, -h, 38, h + 2, 14), c, { holes: P((q) => { for (let y = -h + 40; y < -20; y += 54) q.rect(x + 6, y, 26, 4); }) }); } sack(p, 1540, 0.95, SAF); jar(p, 1650, 0, 1.5, '#94502E'); } } },
      { d: 0.55, u: 0.03, q: 1.3, paint(p) { shift(p, 836, 0, () => rahle(p)); } },
    ],
    floor(h) { mat(h, -70, 1150, 1.7, -0.95); if (WD) { mat(h, -1010, -190, 1.7, -0.95, TEA); mat(h, 1270, 2100, 1.7, -0.95, TEA); } },
    live(h) { h.at(2.15, (p) => { p.g.translate(700, -560); oilLamp(p, h.tau, 1.15, h.burn); }, 0.1); swing(h, 410, WD ? -930 : -1170, WD ? 40 : 150, 0.95, 1.9, 2, [SAF, MAD, SAF]); if (WD) swing(h, 1220, -930, 60, 0.95, 1.9, 4, [SAF, TEA, SAF]); },
    halos: [[760, -632, 2.15, 330, WARM, 0.8, 'lamp'], swingHalo(410, WD ? -930 : -1170, WD ? 40 : 150, 0.95, 1.9), ...(WD ? [swingHalo(1220, -930, 60, 0.95, 1.9)] : [])], beams: [[160, 320, -760, 2.2, 240], ...(WD ? [[1340, 1500, -760, 2.2, -240]] : [])],
    ground: { a: '#B88A56', b: '#6A3E22', edge: 'flat', orn: 'almond' }, fore(p) { for (const s of [-1, 1]) { const x = 540 + s * (WD ? 1010 : 640); p.cut(P((q) => { q.rect(x - 90, -1300, 180, 1800); }), '#24120A', { lw: 0, flat: 1 }); } },
  },
  // the hall of a governor or a judge: a cushioned seat, empty, on its steps under a tall arch of cut stars; gardens behind the sides
  palace: {
    own: 1, layers: [
      { d: 5.4, u: 0.56, paint(p) { skyline(p, 151, { h: [220, 420], dome: 1, foot: FT, col: '#B08450', x0: WD ? -3500 : -1600, x1: WD ? 4300 : 2800 }); for (let x = -1500; x < 2700; x += 420) { palm(p, x + 60, 620, 0.05, x + 1600, 1.15); crown(p, x + 230, -150, 120, '#6E8A4A', x + 1700); } } },
      { d: 2.8, u: 0.26, solid: true, paint(p) {
        const xs = [-190, 890, ...(WD ? [-1010, -600, 1300, 1710] : [])]; arcade(p, xs, 300, FT, -470, -690, '#A8703E', '#1E6A66');
        for (const x of xs) { lattice(p, x, -168, 300, 170, 34, WOOD); p.cut(rr(x - 6, -182, 312, 18, 4), DARK); }
        const inside = (x, y, m) => { const hw = y > -560 ? 250 : 250 * Math.max(0, 1 - ((-560 - y) / 350) ** 1.7); return Math.abs(x - 540) < hw - m; };
        p.cut(P((q) => arch(q, 236, 844, FT, -556, -996)), '#D8A860', { holes: P((q) => { for (let y = -30; y > -560; y -= 46) for (const x of [257, 823]) diamond(q, x, y, 7, 14); }) }); p.cut(P((q) => arch(q, 278, 802, FT, -556, -940)), '#1B5F60', { holes: P((q) => { for (let r = 0; r < 11; r++) for (let c = -5; c <= 5; c++) { const x = 540 + c * 58 + (r % 2 ? 29 : 0), y = -250 - r * 58; if (inside(x, y, 26)) star(q, x, y, 17, 8); if (inside(x + 29, y, 12)) diamond(q, x + 29, y, 4, 8); } }) });
        p.lit(P((q) => { for (let r = 0; r < 11; r++) for (let c = -5; c <= 5; c++) { const x = 540 + c * 58 + (r % 2 ? 29 : 0), y = -250 - r * 58; if (inside(x, y, 26)) star(q, x, y, 17, 8); } }), '#ffcf86', 0.8); band(p, -205, 20, BRASS, null); p.cut(P((q) => arch(q, 236, 844, FT, -556, -996)), '#D8A860', { a: 0 });
        band(p, -1096, 60, '#7A3A22', starRow(X0, X0 + XW, -1066, 60, 19)); band(p, -1112, 14, BRASS); band(p, -1036, 12, BRASS); if (!WD) { const f = (q, k) => { for (let x = -1880; x < 3000; x += 190) arch(q, x + 40 - k, x + 150 + k, -1150 + k, -1260, -1330 - k * 1.5); }; p.cut(P((q) => f(q, 13)), CREAM); p.punch(P((q) => f(q, 0))); p.lit(P((q) => f(q, 0)), WARM, 0.6); band(p, -1420, 40, DARK, starRow(X0, X0 + XW, -1400, 54, 10)); } } },
      { d: 1.9, u: 0.12, paint(p) { for (const x of [170, 910, ...(WD ? [-590, 1670] : [])]) column(p, x); } },
      { d: 1.5, u: 0.06, q: 1.2, paint(p) {
        p.cut(rr(206, -34, 668, 36, 4), '#D0AC78', { holes: P((q) => { for (let x = 240; x < 860; x += 40) diamond(q, x, -16, 6, 10); }) }); p.cut(rr(262, -68, 556, 36, 4), '#C09A66'); p.cut(cr([430, -70, 1], [650, -70, 1], [690, 2, 1], [390, 2, 1]), MAD, { holes: P((q) => { for (let k = 0; k < 5; k++) star(q, 460 + k * 40, -34, 9, 4); }) });
        p.cut(cr([352, -120, 1], [346, -300], [372, -352], [440, -346], [490, -400], [540, -424, 1], [590, -400], [640, -346], [708, -352], [734, -300], [728, -120, 1]), '#8A4A22', { holes: P((q) => { for (let i = 0; i < 9; i++) dot(q, 388 + i * 38, -322 - 52 * Math.max(0, 1 - Math.abs(i - 4) / 2.4), 4); }) }); p.cut(cr([378, -150, 1], [374, -290], [420, -318], [540, -340], [660, -318], [706, -290], [702, -150, 1]), MAD, { holes: P((q) => { for (let r = 0; r < 2; r++) for (let i = 0; i < 6 - r; i++) diamond(q, 415 + r * 25 + i * 50, -270 + r * 50, 7, 13); }) });
        p.cut(rr(340, -150, 400, 82, 6), WOOD, { holes: P((q) => { for (let i = 0; i < 7; i++) star(q, 382 + i * 53, -100, 17, 8); }) }); p.cut(rr(334, -186, 412, 44, 18), '#C8452A', { holes: dots(row(364, 716, -164, 22), 3) }); for (const [x, c] of [[352, TEA], [648, TEA]]) cushion(p, x, -262, 82, 82, c); for (const x of [322, 758]) { p.cut(rr(x - 15, -232, 30, 166, 6), WOOD); p.cut(circ(x, -242, 17), BRASS); }
      } },
      { d: 0.85, u: 0.04, q: 1.2, paint(p) { for (const [a, b, c, e] of [[-150, 110, TEA, SAF], [970, 1230, TEA, SAF], ...(WD ? [[-560, -300, MAD, IND], [1380, 1640, MAD, IND]] : [])]) { p.cut(rr(a, -46, b - a, 48, 14), c, { holes: P((q) => { for (let x = a + 26; x < b - 14; x += 34) diamond(q, x, -22, 5, 11); }) }); cushion(p, a + 12, -152, (b - a) / 2 - 16, 106, e); cushion(p, (a + b) / 2 + 4, -152, (b - a) / 2 - 16, 106, MAD); } if (WD) for (const x of [-220, 1300]) burner(p, x); } },
    ],
    floor(h) { h.tiles(8, 0.14); h.carpet(210, 870, 1.35, -1.1, MAD, IND); if (WD) { h.carpet(-660, 60, 1.2, -0.7, IND, MAD); h.carpet(1020, 1740, 1.2, -0.7, IND, MAD); } },
    live(h) { for (const [x, y, L, s, k] of HALL) swing(h, x, y, L, s, 1.7, k, k % 2 ? [TEA, SAF, TEA] : [MAD, SAF, MAD]); if (WD) h.at(0.85, (p) => { for (const x of [-220, 1300]) smoke(p, x, -176, h.tau + x, 5, 230); }); },
    halos: [], beams: [[900, 1180, -640, 2.8, -190], [-180, 100, -640, 2.8, 190], ...(WD ? [[1310, 1590, -640, 2.8, -190]] : [])],
    ground: { a: '#BC9058', b: '#5E2214', edge: 'fringe', orn: 'star', da: 2.8 },
    fore(p) { const c = '#3A0F0A'; for (const s of [-1, 1]) curtain(p, 540 + s * (WD ? 1130 : 700), 250, -1300, 260, c, -s); },
  },
  // the bank of the Nile or the Tigris, of any century: palms, a low stone wall with steps to the water, moored boats, the town over there
  river: {
    sky: 1, sea: 1, own: 1, sun: WD ? [[640, 420], [655, 600]] : [[640, 270], [650, 520]], layers: [
      { d: 6, u: 0.56, paint(p) { skyline(p, 163, { h: [130, 330], dome: 1, foot: 0, x0: WD ? -3600 : -1700, x1: WD ? 4400 : 2900 }); for (let i = WD ? -9 : -4; i < (WD ? 15 : 10); i++) palm(p, i * 290 + 120 * hash(i, 6), 400 + 160 * hash(i, 7), 0.12 * (hash(i, 8) - 0.5), i + 60, 0.95); } },
      { d: 5.2, u: 0.4, paint(p) {
        for (const [a, b, h, t] of [[-1180, -900, 250, 'steps'], [-520, -250, 300, 'horns'], [-250, -20, 210, 'steps'], [190, 420, 250, 'steps'], [420, 610, 330, 'horns'], [900, 1190, 270, 'steps'], [1190, 1380, 200, 'horns'], [1750, 2060, 290, 'steps']]) { house(p, a, b, h, ['#A87040', '#9A6238', '#B07A48'][Math.abs(a) % 3], { top: t, beams: 40, base: 0 }); const n = Math.floor((b - a) / 74); for (let i = 0; i < n; i++) hole(p, a + 24 + i * 74, -h * 0.42, 34, 66, hash(i, a) > 0.25 ? 1 : 0); }
        // a water wheel at the far edge
        const w = (x, y, r) => { p.cut(P((q) => { dot(q, x, y, r); q.arc(x, y, r - 13, 0, TAU, true); }), DARK, { lw: 2 }); p.line(P((q) => { for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU; q.moveTo(x, y); q.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } }), INK, 6, 0.8); p.cut(P((q) => { for (let i = 0; i < 20; i++) { const a = (i / 20) * TAU; q.rect(x + Math.cos(a) * (r + 5) - 7, y + Math.sin(a) * (r + 5) - 7, 14, 14); } }), WOOD, { lw: 1.6 }); }; w(745, -92, 104); p.cut(rr(640, -60, 22, 60, 2), CLAY); p.cut(rr(828, -60, 22, 60, 2), CLAY);
        p.g.fillStyle = p.col('#7A5434'); p.g.beginPath(); p.g.moveTo(X0, 0); for (let x = X0; x < X0 + XW; x += 60) p.g.lineTo(x, -14 - 14 * hash(Math.round(x), 17)); p.g.lineTo(X0 + XW, 0); p.g.fill(); for (let i = WD ? -30 : -14; i < (WD ? 44 : 28); i++) shrub(p, i * 72 + 40 * hash(i, 5), 0.42 + 0.3 * hash(i, 6), i + 90, '#6F7A3A'); } },
      { d: 1.3, u: 0.05, q: 1.2, paint(p) {
        const wall = (a, b, s) => { p.cut(rr(a, -86, b - a, 90, 4), '#B08A5E'); p.line(P((q) => { for (let r = 1; r < 3; r++) { q.moveTo(a, -86 + r * 30); q.lineTo(b, -86 + r * 30); } for (let r = 0; r < 3; r++) for (let x = a + 40 + (r % 2) * 34 + 14 * hash(r, s); x < b - 10; x += 68) { q.moveTo(x, -86 + r * 30); q.lineTo(x + 2, -56 + r * 30); } }), INK, 2.4, 0.5); p.cut(rr(a - 10, -104, b - a + 20, 24, 6), '#CBA474', { holes: dots(row(a + 14, b - 14, -92, 40), 2.4) }); };
        wall(WD ? -1300 : -900, 236, 3); wall(790, WD ? 2500 : 1700, 5); for (const x of [214, 790]) { p.cut(pg([x - 8, 4], [x + 40, 4], [x + 36, -138], [x - 4, -138]), '#B08A5E'); p.cut(cr([x - 14, -136, 1], [x + 46, -136, 1], [x + 38, -160], [x + 16, -178, 1], [x - 6, -160]), '#CBA474', { holes: P((q) => star(q, x + 16, -150, 9, 4)) }); }
        jar(p, 862, -104, 0.7, '#A8603A'); jar(p, 912, -104, 0.5, '#C08450'); } },
      { d: 1.0, u: 0.03, q: 1.2, paint(p) { for (const [x, h, k, s] of [[18, 860, 0.035, 1.35], [1068, 720, -0.05, 1.25], ...(WD ? [[-560, 700, 0.06, 1.3], [1600, 800, -0.03, 1.4]] : [])]) { palm(p, x, WD ? h * 0.86 : h, k, x + 3, s); shrub(p, x + 46, 0.8, x + 9); } if (WD) { sack(p, 1290, 0.9, SAF); sack(p, 1370, 0.75, TEA); crate(p, -330, 0, 130, 74, SAF); jar(p, -170, 0, 1.2, '#A8603A'); } } },
    ],
    live(h) {
      water(h, 5.2, 1.45);
      h.at(4.2, (p) => { const x = WD ? 1080 : 860; p.g.translate(x + 40 * Math.sin(h.tau * 0.05), 4 * Math.sin(h.tau * 0.9)); p.g.rotate(0.02 * Math.sin(h.tau * 0.8)); boat(p, 300, '#7A4A2A', { sail: 1, t: h.tau }); }, 0.3);
      for (const [x, d, L, c, o] of BOATS) h.at(d, (p) => { p.g.translate(x, -6 + 5 * Math.sin(h.tau * 1.05 + x)); p.g.rotate(0.022 * Math.sin(h.tau * 0.8 + x * 0.3)); boat(p, L, c, { ...o, t: h.tau }); p.line(QN(L * 0.46, -L * 0.24, L * 0.62, -20, L * 0.7, 20), INK, 3.4); if (o.lamp) { p.line(LN([-L * 0.44, -L * 0.2], [-L * 0.44, -L * 0.5]), INK, 6); p.line(LN([-L * 0.44, -L * 0.5], [-L * 0.36, -L * 0.5]), INK, 5); lanternBody(p, -L * 0.36, -L * 0.5 + 66, 0.75, [SAF, MAD, SAF], h.lamp); } }, 0.06 * d);
      for (const [x, s, k] of REEDS) h.at(1.62, (p) => { p.g.translate(x, 44); reeds(p, h.tau, s, k); });
    },
    shine(h, g, v, L) {
      // the lit windows and the moon in the moving water
      const lamp = L.dark * L.burn; if (L.dark > 0.06) { h.mirror(1, 5.2, 190 * v.cam.z, 0.5 * L.dark, true); h.mirror(0, 5.2, 190 * v.cam.z, 0.34 * L.dark, true); g.globalCompositeOperation = 'screen'; }
      const y0 = h.pt(0, 0, 5.15)[1], y1 = h.pt(0, 0, 1.45)[1], path = (x, w0, w1, n, seed, col, a, top = y0, end = y1) => { if (a < 0.01) return; g.globalAlpha = a; g.strokeStyle = col; g.lineCap = 'round'; for (const k of [0, 1]) { g.lineWidth = (k ? 1.8 : 3.4) * v.cam.z; g.stroke(P((q) => { for (let i = k; i < n; i += 2) { const u = (i + 0.5) / n, y = lerp(top, end, u ** 1.25), w = lerp(w0, w1, u) * v.cam.z, blink = 0.35 + 0.65 * Math.abs(Math.sin(v.tau * (0.7 + hash(i, seed)) + i * 2.1)), c = x + (hash(i, seed + 1) - 0.5) * w * 1.5 + 5 * Math.sin(v.tau * 1.3 + i), l = w * (0.16 + 0.34 * hash(i, seed + 2)) * blink; q.moveTo(c - l, y); q.lineTo(c + l, y); } })); } g.globalAlpha = 1; };
      if (L.body) path(L.body.x, 26, 118, 64, 5, `rgb(${L.body.col})`, Math.min(0.85, L.body.a * (0.35 + 0.6 * L.dark)));
      for (const [x, d, L2, , o] of BOATS) if (o.lamp) { const q = h.pt(x - L2 * 0.36, 0, d); path(q[0], 12, 34, 16, 9, '#ffb45c', 0.75 * lamp, q[1] + 8, h.pt(0, 190, 1.3)[1]); const c = h.pt(x - L2 * 0.36, L2 * 0.5 - 56, d); for (const [r, a] of [[190, 0.55], [60, 0.7]]) h.glow(c[0], c[1], r * v.cam.z, a > 0.6 ? '#ffe3a4' : WARM, a * lamp); }
    },
    halos: [], ground: { a: '#B8905A', b: '#6A4424', edge: 'stone', orn: 'crack', da: 1.45, walk: 1.15 },
    floor(h) { cobbles(h, 4, 0.22, 1.35); }, fore(p) { palmTop(p, WD ? 1640 : 1150, -1010, 2.2, '#22341E', 0, 12); leafyFore(p, WD ? -520 : -90, 200, 1.3, 7, '#28341C'); },
  },
  // inside the open side of a big desert tent at the hour of coffee; outside the dunes and every star there is
  camp: {
    sky: 1, own: 1, over: 1, sun: WD ? [[610, 478], [330, 690]] : [[690, 515], [330, 690]], layers: [
      { d: 6, u: 0.6, paint(p) { dunes(p, -190, 120, 760, 71, '#C89458'); } },
      { d: 4.8, u: 0.42, paint(p) { dunes(p, -84, 96, 900, 73, '#BC8446', P((q) => { for (let i = -10; i < 22; i++) almond(q, i * 170, -20 + 40 * hash(i, 9), 130, 4, 0.12); })); for (const [x, h] of [[330, 330], [410, 270], [1500, 340]]) palm(p, x, h, 0.05, x, 0.8); } },
      { d: 3.4, u: 0.26, paint(p) { shift(p, WD ? 960 : 900, 0, () => tent(p, 0, { on: 0.9 }), 0.62); if (WD) shift(p, -420, 0, () => tent(p, 0, { on: 0.7, col: '#5A3420' }), 0.52); dunes(p, 6, 26, 640, 75, '#B47A40'); } },
      { d: 1.5, u: 0.06, paint(p) {
        // low seats at both sides, open in the middle to the desert
        for (const [a, b] of [[-240, 200], [880, 1320], ...(WD ? [[-760, -300], [1380, 1860]] : [])]) { p.cut(rr(a, -46, b - a, 50, 12), '#A8301C', { holes: P((q) => { for (let x = a + 26; x < b - 16; x += 38) { diamond(q, x, -22, 7, 13); } }) }); const n = 3, w = (b - a) / n; for (let i = 0; i < n; i++) cushion(p, a + i * w + 6, -160, w - 14, 116, [TEA, SAF, '#C8452A'][(i + (a > 0 ? 1 : 0)) % 3]); } } },
      { d: 0.95, u: 0.02, q: 1.2, paint(p) {
        // the roof of goat hair, its woven band, the poles
        const HEM = WD ? -806 : -846, C = '#3A251B', n = WD ? 7 : 3, S = WD ? 900 : 700, x0 = 540 - (n / 2) * S, sag = (q, y, dir) => { for (let i = 0; i < n; i++) { const a = dir > 0 ? x0 + i * S : x0 + (n - i) * S; q.quadraticCurveTo(a + (dir * S) / 2, y + 88, a + dir * S, y); } };
        p.cut(P((q) => { q.moveTo(x0, -1900); q.lineTo(x0, HEM); sag(q, HEM, 1); q.lineTo(x0 + n * S, -1900); q.closePath(); }), C); for (const [dy, h, c] of [[-150, 44, '#7A2A1C'], [-246, 16, '#C9A06A'], [-300, 16, '#7A2A1C'], [-420, 60, '#6A4A30'], [-560, 20, '#C9A06A']]) p.cut(P((q) => { q.moveTo(x0, HEM + dy); sag(q, HEM + dy, 1); q.lineTo(x0 + n * S, HEM + dy + h); sag(q, HEM + dy + h, -1); q.closePath(); }), c, { lw: 2 });
        p.cut(P((q) => { q.moveTo(x0, HEM - 74); sag(q, HEM - 74, 1); q.lineTo(x0 + n * S, HEM); sag(q, HEM, -1); q.closePath(); }), '#B8301C', { holes: P((q) => { for (let i = 0; i < n; i++) for (let k = 0; k < 13; k++) { const u = (k + 0.5) / 13, y = HEM - 37 + 176 * u * (1 - u), x = x0 + (i + u) * S; k % 2 ? star(q, x, y, 15, 7) : diamond(q, x, y, 9, 19); } }) }); for (let i = 0; i < n; i++) for (let k = 0; k < 26; k++) { const u = k / 26, y = HEM + 176 * u * (1 - u), x = x0 + (i + u) * S; p.line(LN([x, y], [x, y + 26]), [CREAM, SAF, '#C8452A'][k % 3], 7); }
        for (const x of WD ? [90, 990, -810, 1890] : [30, 1050]) { p.cut(rr(x - 12, -1100, 24, 1104, 6), '#7A4A28', { holes: P((q) => { for (let y = -140; y > -760; y -= 64) diamond(q, x, y, 4, 12); }) }); p.cut(rr(x - 16, -430, 32, 26, 4), MAD, { lw: 2 }); } } },
    ],
    floor(h) { h.carpet(-560, 520, 1.45, 0.1, '#8E2A1C', TEA); h.carpet(560, 1640, 1.45, 0.1, '#8E2A1C', TEA); if (WD) { h.carpet(-1650, -600, 1.45, 0.1, IND, MAD); h.carpet(1680, 2700, 1.45, 0.1, IND, MAD); } h.carpet(WD ? -900 : -300, WD ? 1980 : 1380, 0.02, -1.0, MAD, IND); },
    live(h) {
      h.at(0.62, (p) => { p.g.translate(540, 0); p.cut(cr([-150, 14], [-128, -8], [0, -16], [128, -8], [150, 14], [0, 26]), '#8A6A4A', { holes: null }); hearth(p, h.tau, h.burn); });
      h.at(0.5, (p) => { dallah(p, 700, 8, 0.72); dallah(p, 752, 10, 0.56); for (const x of [792, 822, 852]) p.cut(cr([x - 12, -24, 1], [x + 12, -24, 1], [x + 7, 8, 1], [x - 7, 8, 1]), CREAM, { lw: 2.2 }); h.burn > 0.1 && smoke(p, 540, -210, h.tau, 4, 260); });
      for (const [x, k] of WD ? [[90, 1], [990, 2]] : [[118, 1], [962, 2]]) swing(h, x + (WD ? (k > 1 ? -78 : 78) : 0), WD ? -735 : -770, 50, 0.95, 0.9, k, [SAF, MAD, SAF]);
    },
    shine(h, g, v, L) { const q = h.pt(540, 70, 0.62), f = L.burn * (0.9 + 0.1 * noise1(v.tau * 6, 4)), k = v.cam.z, on = 0.45 + 0.55 * L.dark; for (const [r, c, a, sy, y] of [[520, '#ff8a34', 0.42, 0.8, 0], [170, '#ffd27a', 0.6, 1, 0], [640, '#ff9a3c', 0.42, 0.16, 74]]) h.glow(q[0], q[1] + y * k, r * k, c, a * f * on, sy);
      // sparks
      for (let i = 0; i < 9; i++) { const u = (v.tau * (0.16 + 0.1 * hash(i, 3)) + hash(i, 4)) % 1; h.glow(q[0] + (Math.sin(v.tau * 1.3 + i * 2) * 46 * u + (hash(i, 5) - 0.5) * 70) * k, q[1] - (60 + 430 * u) * k, 7 * k, '#ffc060', f * on * Math.sin(u * Math.PI)); } },
    halos: (WD ? [168, 912] : [118, 962]).map((x) => swingHalo(x, WD ? -735 : -770, 50, 0.95, 0.9)), ground: { a: '#CFA064', b: '#7A2A1C', edge: 'fringe', orn: 'star', da: 3.4 },
    fore(p) { for (const s of [-1, 1]) { const x = 540 + s * (WD ? 1070 : 660); p.cut(cr([x - s * 60, -1300, 1], [x + s * 420, -1300, 1], [x + s * 420, 420, 1], [x - s * 10, 420, 1], [x + s * 50, -160], [x + s * 30, -700]), '#22140D', { flat: 1, lw: 0 }); } },
  },
  // the corridor of a hospital: calm, clean, a long way to the desk; a leaf where another house would hang its sign
  corridor: {
    own: 1, layers: [
      { d: 6, u: 0.5, paint(p) {
        p.g.fillStyle = p.col('#A8AE96'); p.g.fillRect(X0, -1900, XW, 1900 + FT); band(p, -210, 212 + FT, '#7E9A8C'); band(p, -224, 14, '#8A5E3A'); win(p, 700, 900, -330, -690, { n: 1, square: 1, frame: '#6E5A48' }); p.cut(rr(1210, -700, 300, 260, 6), '#8A6A4C'); p.cut(P((q) => rosette(q, 1360, -570, 84)), '#5E9A7A', { lw: 2 }); } },
      { d: 4.6, u: 0.34, paint(p) {
        // the reception desk under its lamps
        p.cut(rr(820, -210, 520, 210 + FT, 6), '#A87A4E', { holes: P((q) => { for (let i = 0; i < 9; i++) diamond(q, 866 + i * 53, -92, 11, 26); }) }); p.cut(rr(800, -236, 560, 30, 6), '#7A4E2C'); p.cut(rr(930, -330, 126, 84, 6), '#3A3230'); p.cut(rr(938, -322, 110, 68, 3), '#BFD8D2', { lw: 2 }); p.lit(rr(938, -322, 110, 68, 3), '#bfeaf0', 0.7); p.cut(rr(985, -250, 16, 18), IRON); shift(p, 1240, -236, () => { pot(p, 0, 0.8, TEA); shift(p, 0, -58, () => leafyFore(p, 0, 0, 0.5, 51, LEAF)); });
        for (const x of [900, 1080, 1260]) { p.line(LN([x, -1300], [x, -690]), INK, 4); const s = pg([x - 22, -690], [x + 22, -690], [x + 58, -630], [x - 58, -630]); p.cut(s, '#E9CE96'); p.lit(s, '#ffdc98', 0.95); } } },
      { d: 2.2, u: 0.3, solid: true, paint(p) {
        p.g.fillStyle = p.col('#B4B196'); p.g.fillRect(X0, -1900, XW, 1902); const T = WD ? -900 : -1000;
        // the wide opening to the far end; a rail runs along the wall
        const o = P((q) => q.rect(786, -860, 520, 860 + FT)); p.cut(rr(762, -884, 568, 886, 6), '#8A6A4C'); p.punch(o); p.line(o, INK, 4); const D = (a, b) => { p.cut(rr(a, -188, b - a, 190), '#6F9284', { flat: 1, lw: 0 }); p.cut(rr(a, -214, b - a, 26, 6), '#8A5E3A', { holes: dots(row(a + 30, b - 20, -201, 62), 3.4) }); p.cut(rr(a, -20, b - a, 22), '#4E6A60', { lw: 2 }); }; D(X0, 762); D(1330, X0 + XW);
        for (const [x, w] of [[-154, 250], ...(WD ? [[1480, 220], [-1080, 240]] : [])]) { p.cut(rr(x - 20, -600, w + 40, 604, 6), '#7A5A40'); p.cut(rr(x, -582, w, 586, 3), '#9DB8AA'); p.line(LN([x + w / 2, -582], [x + w / 2, 0]), INK, 4); for (const s of [0, 1]) { pane(p, x + 24 + (s * w) / 2, -520, w / 2 - 48, 190); p.cut(rr(x + (s ? w / 2 + 12 : w / 2 - 24), -330, 12, 84, 5), BRASS, { lw: 2 }); p.cut(rr(x + 10 + (s * w) / 2, -96, w / 2 - 20, 74, 3), '#7A9A8C', { lw: 2 }); } }
        if (WD) { win(p, -700, -390, -330, -790, { n: 1, square: 1, frame: '#6E5A48' }); p.cut(rr(-730, -322, 370, 16, 4), '#8A6A4C'); }
        // a clock without figures; a board with a leaf
        p.cut(circ(300, -720, 64), '#7A5A40'); p.cut(circ(300, -720, 53), '#FBF4DE', { lw: 2 }); p.cut(P((q) => { for (let i = 0; i < 12; i++) { const a = (i * TAU) / 12; almond(q, 300 + Math.cos(a) * 42, -720 + Math.sin(a) * 42, i % 3 ? 7 : 13, i % 3 ? 2.6 : 5, a); } }), DARK, { lw: 0 });
        p.cut(rr(486, -806, 176, 176, 14), '#F1E6C6'); p.cut(cr([574, -652, 1], [516, -690], [518, -760], [574, -790, 1], [630, -760], [632, -690]), '#4E9070', { holes: P((q) => { q.rect(571, -768, 5, 112); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) almond(q, 574 + s * 21, -686 - i * 22, 36, 4, s * -0.6); }) });
        // the ceiling and its long lights
        p.g.fillStyle = p.col('#8E8E78'); p.g.fillRect(X0, -1900, XW, 1900 + T); p.cut(rr(X0, T - 12, XW, 20), '#6E5A48', { lw: 2 }); for (let i = WD ? -4 : -2; i < (WD ? 7 : 4); i++) for (const [y, h, k] of [[T - 60, 44, 0], [T - 190, 84, 1], [T - 370, 120, 2]]) { const c = 540 + (i - 0.5) * 470 * (1 + 0.16 * k), w = 150 + 30 * k, q = pg([c - w, y], [c + w, y], [c + w * 1.12, y - h], [c - w * 1.12, y - h]); p.cut(q, '#F8F2DA', { lw: 2.4 }); p.lit(q, '#fff2cc', 0.85); } } },
      { d: 0.6, u: 0.04, q: 1.3, paint(p) {
        const seats = (x, n) => { p.cut(rr(x, -92, n * 156, 14, 4), IRON); for (const k of [x + 30, x + n * 156 - 42]) { p.cut(rr(k, -82, 12, 82, 3), IRON); p.cut(rr(k - 26, -10, 64, 11, 4), IRON); } for (let i = 0; i < n; i++) { const a = x + 8 + i * 156; p.cut(cr([a + 6, -122, 1], [a + 134, -122, 1], [a + 138, -196], [a + 128, -262], [a + 70, -274], [a + 12, -262], [a + 2, -196]), '#4E8F88', { holes: P((q) => { for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) dot(q, a + 40 + c * 20, -236 + r * 20, 3.4); }) }); p.cut(rr(a - 2, -124, 144, 34, 13), '#5FA59A'); } };
        seats(196, 3); plant(p, 90, 1.3, '#8A6A4C', 61); if (WD) { seats(1420, 3); plant(p, -560, 1.35, TEA, 63); trolley(p, -300); } } },
    ],
    live(h) { h.at(2.15, (p) => { const T = h.tau, H = (a, l, w) => p.line(LN([300, -720], [300 + Math.cos(a) * l, -720 + Math.sin(a) * l]), INK, w); H(-2.3 + T * 0.0006, 24, 7); H(0.4 + T * 0.007, 36, 5); p.line(LN([300, -720], [300 + Math.cos(T * 0.105) * 40, -720 + Math.sin(T * 0.105) * 40]), MAD, 2.6); }); },
    floor(h) { h.tiles(9, 0.16); }, halos: [[1080, -640, 4.6, 420, '#ffe2a8', 0.5, 'lamp'], [1070, 6, 3, 420, '#ffe2a8', 0.3, 'pool', 0.16]], beams: WD ? [[-680, -410, -740, 2.2, 230]] : [],
    ground: { a: '#BDB79A', b: '#55685E', edge: 'flat', orn: 'slab' }, fore(p) { leafyFore(p, WD ? -480 : -110, 150, 1.6, 5, '#24382C'); if (WD) leafyFore(p, 1570, 170, 1.3, 15, '#24382C'); },
  },
  // palms, a green field with its water channel, the farmer's house
  farm: {
    sky: 1, own: 1, sun: WD ? [[640, 425], [520, 560]] : [[620, 270], [500, 480]], layers: [
      { d: 6, u: 0.58, paint(p) { dunes(p, -120, 90, 820, 81, '#A8A058'); for (let i = WD ? -8 : -4; i < (WD ? 15 : 10); i++) palm(p, i * 300 + 130 * hash(i, 6), 380 + 130 * hash(i, 7), 0.1 * (hash(i, 8) - 0.5), i + 200, 0.95); } },
      { d: 4.6, u: 0.42, paint(p) { p.cut(P((q) => { q.moveTo(X0, FT); q.lineTo(X0, -30); for (let x = X0; x < X0 + XW; x += 90) q.quadraticCurveTo(x + 45, -72 - 34 * hash(Math.round(x), 3), x + 90, -30); q.lineTo(X0 + XW, FT); q.closePath(); }), '#5E7A3A', { holes: P((q) => { for (let i = 0; i < 120; i++) almond(q, X0 + (i * XW) / 120, -30 - 20 * hash(i, 5), 18, 4, -0.6 + hash(i, 6)); }) }); for (const [x, h] of [[-420, 470], [60, 540], [200, 430], [430, 400], [1190, 560], [1420, 480]]) palm(p, x, h, 0.05 * (hash(x, 2) - 0.4), x + 77, 1.1); } },
      { d: 3, u: 0.24, paint(p) {
        // the house, its shed and the dovecote
        house(p, 800, 1130, 330, '#B4824E', { top: 'steps', beams: 50 }); plankDoor(p, 916, 104, 216, '#17706A', { ajar: 1 }); hole(p, 834, -120, 48, 88, 0.95); hole(p, 1064, -120, 44, 88, 0.95); p.cut(rr(1040, -430, 44, 90, 3), '#A06A3C'); p.cut(rr(1032, -442, 60, 16, 3), DARK); for (const x of [700, 796]) p.cut(rr(x, -196, 10, 200, 2), DARK, { lw: 2 }); for (let i = 0; i < 5; i++) p.cut(pg([688 + i * 24, -214], [714 + i * 24, -214], [710 + i * 24, -186 + (i % 2) * 8], [684 + i * 24, -186 + (i % 2) * 8]), i % 2 ? '#C8A060' : '#A87A40', { lw: 2 });
        if (WD) { p.cut(cr([-190, 4, 1], [-196, -300], [-170, -380], [-120, -430, 1], [-70, -380], [-44, -300], [-50, 4, 1]), '#C09058', { holes: P((q) => { for (let r = 0; r < 4; r++) for (let i = 0; i < 3 - (r > 2 ? 1 : 0); i++) dot(q, -152 + i * 32 + (r > 2 ? 16 : 0), -130 - r * 62, 9); }) }); p.cut(rr(-206, -20, 172, 24, 4), CLAY); for (const [x, s] of [[1420, 1.1], [1580, 0.8]]) p.cut(cr([x - 110 * s, 4, 1], [x - 96 * s, -90 * s], [x - 40 * s, -170 * s], [x, -190 * s, 1], [x + 40 * s, -170 * s], [x + 96 * s, -90 * s], [x + 110 * s, 4, 1]), '#D8AC54', { holes: P((q) => { for (let i = 0; i < 9; i++) almond(q, x - 70 * s + i * 17 * s, -50 * s - 40 * s * hash(i, x), 42 * s, 4, -1.3 + 0.2 * i); }) }); }
        shrub(p, 640, 1, 5, '#5E7A34'); shrub(p, 1190, 1.1, 6, '#5E7A34'); } },
      { d: 2.4, u: 0.18, paint(p) { for (let i = WD ? -8 : -3; i < (WD ? 17 : 11); i++) { const x = i * 124 + 40 * hash(i, 3); if (Math.abs(x - 505) < 80) continue; crown(p, x, -26, 34 + 12 * hash(i, 4), i % 3 ? '#5E8A3A' : '#7A9A3E', i + 300); if (i % 3 === 0) p.cut(dots([[x - 12, -30, 6], [x + 10, -42, 6], [x + 14, -18, 6]]), MAD, { lw: 1.6 }); } } },
      { d: 1.5, u: 0.08, paint(p) {
        // the crop: rows of green blades and golden ears
        const crop = (a, b, s) => { for (let i = 0, x = a; x < b; i++, x += 17) { const h = 104 + 46 * hash(i, s), k = 10 * (hash(i, s + 1) - 0.5); p.cut(P((q) => { q.moveTo(x - 5, 6); q.quadraticCurveTo(x - 3, -h * 0.6, x + k, -h); q.quadraticCurveTo(x + 6, -h * 0.5, x + 5, 6); q.closePath(); }), i % 2 ? '#6E8A3A' : '#5C7A32', { lw: 2 }); if (i % 2) p.cut(P((q) => almond(q, x + k, -h - 12, 42, 13, Math.PI / 2 - k * 0.02)), '#D8A83E', { lw: 1.8 }); } }; crop(WD ? -1000 : -420, 120, 7); crop(930, WD ? 2100 : 1500, 9); } },
      { d: 0.95, u: 0.03, q: 1.2, paint(p) { const f = (a, b) => { for (const y of [-128, -70]) p.cut(rr(a, y, b - a, 15, 5), '#9A6636', { holes: dots(row(a + 30, b - 20, y + 7, 90), 2.6) }); for (let x = a + 14; x < b; x += 118) p.cut(pg([x, 4], [x + 18, 4], [x + 18, -158], [x + 9, -174], [x, -158]), WOOD); }; f(WD ? -1000 : -420, 64); f(1010, WD ? 1900 : 1500); palm(p, WD ? 1540 : 1052, WD ? 760 : 900, -0.04, 88, 1.35); if (WD) palm(p, -500, 700, 0.05, 89, 1.3); } },
    ],
    floor(h) { furrows(h); }, live(h) { h.at(2.9, (p) => smoke(p, 1062, -444, h.tau, 5, 190), 0.16); }, halos: [[968, -110, 2.9, 300, WARM, 0.5, 'lamp'], [968, 8, 2.6, 300, FLAME, 0.4, 'pool', 0.18]],
    ground: { a: '#A3A254', b: '#4E5A2A', edge: 'grass', orn: 'bloom', da: 3, folk: 0.4 }, fore(p) { palmTop(p, WD ? -470 : -70, -1000, 2.1, '#22361C', 0, 21); leafyFore(p, WD ? 1560 : 1150, 190, 1.4, 23, '#2A3A1A'); },
  },
  // in front of a family house: the gate and the lamp of the door; a car can stop at x 700..1300
  villa: {
    sky: 1, own: 1, sun: WD ? [[900, 420], [905, 520]] : [[790, 250], [800, 400]], layers: [
      { d: 6, u: 0.6, paint(p) { skyline(p, 171, { h: [150, 420], dome: 1, foot: FT, x0: WD ? -3600 : -1700, x1: WD ? 4400 : 2900 }); for (const [x, h] of [[-300, 520], [760, 560], [930, 480], [1500, 600]]) palm(p, x, h, 0.05, x + 500, 1.1); } },
      { d: 3, u: 0.24, paint(p) {
        // the house: two floors, a stair tower with a tall lattice, a balcony
        const c = '#C49A66', T = -760; p.cut(rr(-300, T, 930, -T + FT, 4), c); p.cut(rr(-316, T - 26, 962, 34, 4), CLAY, { holes: P((q) => { for (let x = -290; x < 630; x += 44) star(q, x, T - 9, 10, 4.6); }) }); { const t = [[-316, T - 24]]; for (let x = -316; x < 640; x += 54) t.push([x + 8, T - 24], [x + 8, T - 42], [x + 18, T - 42], [x + 27, T - 62], [x + 36, T - 42], [x + 46, T - 42], [x + 46, T - 24]); p.cut(pg(...t), c); }
        p.cut(rr(-300, -404, 930, 20), CLAY, { lw: 2.2, holes: dots(row(-280, 620, -394, 36), 3) }); const f = P((q) => { for (const x of [-196, 96]) arch(q, x, x + 130, -470, -600, -676); }); p.cut(P((q) => { for (const x of [-196, 96]) arch(q, x - 16, x + 146, -456, -596, -704); }), CREAM); p.punch(f); p.lit(f, WARM, 0.9); p.line(P((q) => { for (const x of [-196, 96]) { q.moveTo(x + 65, -470); q.lineTo(x + 65, -660); q.moveTo(x, -560); q.lineTo(x + 130, -560); } }), DARK, 7);
        p.cut(rr(56, -470, 214, 14, 3), CLAY); p.cut(rr(64, -528, 198, 58, 3), IRON, { holes: P((q) => { for (let i = 0; i < 7; i++) { almond(q, 84 + i * 26, -499, 44, 11, Math.PI / 2); } }) }); lattice(p, 392, -690, 150, 590, 38, WOOD); p.lit(rr(400, -682, 134, 574), WARM, 0.32);
        // the door under its lamp
        door(p, 74, 170, 330, '#7A3A22'); p.cut(rr(20, -14, 278, 18, 4), '#D8B488'); p.cut(rr(-196, -300, 130, 170, 4), CREAM); p.punch(rr(-182, -286, 102, 142)); p.lit(rr(-182, -286, 102, 142), WARM, 0.95); p.line(LN([-131, -286], [-131, -144]), DARK, 6); p.cut(rr(-206, -130, 150, 12, 3), CLAY); lantern(p, 308, -262, 0.6, [SAF, CREAM, SAF]); lantern(p, 14, -262, 0.6, [SAF, CREAM, SAF]); } },
      { d: 2.1, u: 0.12, paint(p) {
        // the garden wall, its open gate before the door, bougainvillea over the edge
        const wall = (a, b) => { p.cut(rr(a, -220, b - a, 224 + FT, 3), '#B0834E', { holes: P((q) => { for (let x = a + 70; x < b - 50; x += 132) { star(q, x, -118, 26, 12); diamond(q, x + 66, -118, 7, 20); } }) }); p.cut(rr(a - 6, -240, b - a + 12, 24, 5), CLAY); }; wall(WD ? -1500 : -700, 8); wall(372, 760); wall(1250, WD ? 2300 : 1800);
        for (const x of [-14, 340, 742, 1222]) { p.cut(rr(x, -286, 52, 290 + FT, 3), '#9A6E40'); p.cut(pg([x - 10, -286], [x + 62, -286], [x + 44, -318], [x + 8, -318]), CLAY); p.cut(circ(x + 26, -334, 16), BRASS, { lw: 2.4 }); }
        // the wide iron gate of the drive, closed: a car stops before it
        for (const s of [0, 1]) { const x = 798 + s * 214; p.cut(rr(x, -250, 206, 252, 4), '#3E4A44', { holes: P((q) => { for (let i = 0; i < 6; i++) q.roundRect(x + 18 + i * 30, -160, 16, 146, 3); rosette(q, x + 103, -204, 32); for (const k of [30, 176]) diamond(q, x + k, -204, 8, 17); }) }); }
        for (const [x, y, r] of [[470, -250, 78], [590, -262, 92], [690, -236, 66], ...(WD ? [[-420, -258, 90], [-560, -240, 72], [1420, -256, 92], [1540, -240, 70]] : [])]) { crown(p, x, y, r, '#5E7E3C', x + 5); for (let i = 0; i < 9; i++) { const a = i * 2.4, d = r * 0.85 * Math.sqrt((i + 0.5) / 9); p.cut(P((q) => star(q, x + Math.cos(a) * d, y + Math.sin(a) * d, 13, 6, 5)), '#C8386A', { lw: 1.6 }); } } } },
      { d: 1.2, u: 0.04, q: 1.2, paint(p) { const tree = (x, h, r, s) => { p.cut(cr([x - 26, 4, 1], [x + 28, 4, 1], [x + 15, -h * 0.4], [x + 26, -h, 1], [x - 20, -h, 1], [x - 13, -h * 0.4]), DARK, { holes: P((q) => { for (let i = 0; i < 4; i++) almond(q, x + 3, -h * (0.2 + 0.17 * i), 34, 4, 1.5); }) }); crown(p, x, -h - r * 0.55, r, '#4E7434', s); }; tree(WD ? -330 : -46, 520, 200, 31); if (WD) { tree(1610, 480, 190, 37); plant(p, -90, 1.2, MAD, 39); } plant(p, 410, 0.9, TEA, 35); } },
    ],
    floor(h) { h.tiles(8, 0.2); }, halos: [[308, -270, 2.95, 230, WARM, 0.6, 'lamp'], [14, -270, 2.95, 230, WARM, 0.6, 'lamp'], [160, 6, 1.9, 420, FLAME, 0.5, 'pool', 0.16]],
    ground: { a: '#BE9666', b: '#5A4030', edge: 'flat', orn: 'slab', da: 2.1 }, fore(p) { leafyFore(p, WD ? 1570 : 1150, 180, 1.4, 25); if (!WD) crown(p, -90, -1110, 240, '#22381E', 5); else crown(p, -560, -1050, 260, '#22381E', 5); },
  },
  // a merchant's shop: bolts of cloth and jars up to the ceiling, the scale on its counter, the street in the open door
  shop: {
    own: 1, layers: [
      { d: 5, u: 0.5, paint(p) { skyline(p, 181, { h: [200, 460], dome: 1, foot: FT, x0: WD ? -3400 : -1500, x1: WD ? 4300 : 2700 }); house(p, 1010, 1330, 420, '#A87040', { top: 'steps' }); hole(p, 1080, -240, 50, 96, 0.9); hole(p, 1210, -240, 50, 96, 0.9); palm(p, 1360, 600, -0.05, 9, 1.2); } },
      { d: 2.2, u: 0.26, solid: true, paint(p) {
        const T = WD ? -930 : -1180; p.g.fillStyle = p.col('#9A6A3E'); p.g.fillRect(X0, -1900, XW, 1902); band(p, T - 40, 40, DARK, starRow(X0, X0 + XW, T - 20, 60, 10)); p.g.fillStyle = p.col('#5A3820'); p.g.fillRect(X0, -1900, XW, 1860 + T); p.line(P((q) => { for (let y = T - 80; y > -1880; y -= 64) { q.moveTo(X0, y); q.lineTo(X0 + XW, y); } }), INK, 5, 0.5);
        // the open door
        const o = P((q) => arch(q, 860, 1130, FT, -430, -590)); p.cut(P((q) => arch(q, 832, 1158, 3, -424, -632)), '#C89A62', { holes: P((q) => { for (let y = -30; y > -420; y -= 44) for (const x of [846, 1144]) diamond(q, x, y, 5, 10); }) }); p.punch(o); p.line(o, INK, 5); p.cut(pg([860, 3], [860, -440], [800, -480], [786, -8]), '#17706A', { holes: dots([-60, -160, -260, -360].map((y) => [824, y, 3.6])) });
        // the wall of goods
        const cell = (x0, x1, y0, n, s) => { p.cut(rr(x0 - 12, y0 - n * 142 - 12, x1 - x0 + 24, n * 142 + 20, 4), '#5A3218'); for (let r = 0; r < n; r++) { const y = y0 - r * 142; for (let x = x0 + 8, k = 0; x < x1 - 50; k++) { const t = hash(k + r * 13, s); if (t < 0.62) { const w = Math.min(118, x1 - 8 - x), m = 3 + Math.floor(hash(k, r + s) * 2); for (let i = 0; i < m; i++) p.cut(rr(x, y - 26 - i * 26, w, 25, 11), [MAD, TEA, SAF, IND, CREAM, '#8A3A5A'][Math.floor(hash(k * 7 + i, s + r) * 6)], { lw: 2.2, holes: P((q) => { for (let u = x + 16; u < x + w - 8; u += 22) (i + k) % 2 ? diamond(q, u, y - 13 - i * 26, 3, 6) : dot(q, u, y - 13 - i * 26, 2.6); }) }); x += w + 10; } else { jar(p, x + 36, y, 0.72 + 0.14 * t, ['#B0683A', TEA, SAF, '#94502E'][k % 4]); x += 78; } } p.cut(rr(x0 - 8, y, x1 - x0 + 16, 12, 3), WOOD, { lw: 2.2 }); } };
        cell(96, 760, -260, WD ? 4 : 5, 3); if (WD) { cell(-700, 60, -260, 4, 7); cell(1220, 1900, -260, 4, 11); } else cell(-560, 60, -260, 5, 7);
        // cloth hung to be seen
        for (const [x, w, c, e] of [...(WD ? [[1200, 0, MAD, SAF]] : [[898, 86, MAD, SAF], [1002, 86, IND, CREAM]])]) if (w) { p.cut(rr(x, -1090, w, 400), c, { holes: P((q) => { for (let y = -1050; y < -720; y += 56) star(q, x + w / 2, y, 20, 9); }) }); p.cut(rr(x, -712, w, 22), e, { lw: 2 }); } } },
      { d: 0.95, u: 0.05, q: 1.2, paint(p) {
        // the counter and its scale
        const c = (a, b) => { p.cut(rr(a, -176, b - a, 178, 4), '#7A4424', { holes: P((q) => { for (let x = a + 56; x < b - 30; x += 100) rosette(q, x, -84, 34); }) }); p.cut(rr(a - 14, -202, b - a + 28, 28, 6), WOOD, { holes: dots(row(a + 6, b - 6, -188, 30), 3) }); p.cut(rr(a - 6, -14, b - a + 12, 16, 3), DARK, { lw: 2 }); }; c(170, 660); if (WD) c(-620, -240);
        shift(p, 330, -202, () => { p.cut(cr([-44, 0, 1], [44, 0, 1], [16, -16], [7, -30], [-7, -30], [-16, -16]), BRASS); p.cut(rr(-5, -186, 10, 160, 3), BRASS); p.cut(circ(0, -190, 10), BRASS); p.cut(rr(-104, -178, 208, 9, 4), BRASS); for (const s of [-1, 1]) { p.line(LN([s * 98, -172], [s * 126, -74]), INK, 2.4); p.line(LN([s * 98, -172], [s * 70, -74]), INK, 2.4); p.cut(cr([s * 98 - 40, -76, 1], [s * 98 + 40, -76, 1], [s * 98 + 24, -56], [s * 98, -50], [s * 98 - 24, -56]), BRASS); } p.cut(circ(-104, -84, 13), SAF, { lw: 2 }); p.cut(circ(-88, -82, 11), SAF, { lw: 2 }); });
        for (let i = 0; i < 3; i++) p.cut(rr(500 + (i % 2) * 6, -226 - i * 24, 130, 24, 10), [MAD, CREAM, TEA][i], { lw: 2.4, holes: dots(row(520, 612, -214 - i * 24, 23), 2.8) });
        sack(p, 744, 0.9, SAF); sack(p, 40, 0.95, MAD); sack(p, -50, 0.8, TEA); if (WD) { sack(p, 1230, 0.95, SAF); sack(p, 1320, 0.8, '#8A9A4A'); for (const [x, h, k] of [[1420, 380, MAD], [1470, 420, TEA], [1518, 350, SAF]]) p.cut(rr(x, -h, 42, h + 2, 16), k, { holes: P((q) => { for (let y = -h + 40; y < -20; y += 46) diamond(q, x + 21, y, 7, 13); }) }); jar(p, -470, -202, 0.9, '#94502E'); jar(p, -380, -202, 0.7, TEA); } } },
    ],
    floor(h) { h.tiles(8, 0.16); h.carpet(140, 940, 0.62, -0.95, MAD, TEA); }, live(h) { for (const [x, y, L, s, k] of SHOP) swing(h, x, y, L, s, 1.5, k, k % 2 ? [SAF, MAD, SAF] : [SAF, TEA, SAF]); }, halos: [], beams: [[880, 1110, -520, 2.2, -260]],
    ground: { a: '#B48A5A', b: '#5E3420', edge: 'flat', orn: 'star' }, fore(p) { for (const [x, c] of WD ? [[-520, '#3A120C'], [1600, '#12302C']] : [[-90, '#3A120C'], [1170, '#12302C']]) p.cut(rr(x - 90, -1300, 180, WD ? 620 : 560, 20), c, { lw: 0, flat: 1 }); },
  },
  // inside a minibus on the road, cut open along its side: three seats at x 250, 540, 830, the wheel before the last one.
  // The land runs by in three speeds (it stands when the scene says still: true); at night lamps and headlights sweep through
  car: {
    sky: 1, sea: 1, own: 1, over: 1, sun: WD ? [[330, 410], [330, 520]] : [[300, 250], [320, 470]], layers: [
      { d: 0.4, u: 0.02, q: 1.3, paint(p) {
        p.cut(BUS, '#1F6F72'); p.cut(cr([-352, -262, 1], [1192, -262, 1], [1330, -238], [1470, -204], [1506, -160], [1510, -120, 1], [-356, -120, 1]), '#D8A44A', { lw: 2.4 });
        // the lining of the cabin and its door panels
        p.cut(cr([-318, -552, 1], [968, -552, 1], [1010, -470], [1080, -340], [1136, -236, 1], [1120, 30, 1], [-322, 30, 1]), '#C9A477'); p.cut(rr(-322, -224, 1446, 254, 4), '#8A5434', { holes: P((q) => { for (let x = -250; x < 1000; x += 58) for (const y of [-150, -92]) diamond(q, x + (y < -100 ? 0 : 29), y, 5, 11); }) }); p.cut(rr(-322, -236, 1452, 16, 5), DARK, { lw: 2 });
        const W = P((q) => WINS.forEach((w) => poly(q, w))); p.cut(P((q) => WINS.forEach((w) => { const cx = w.reduce((a, b) => a + b[0], 0) / 4, cy = w.reduce((a, b) => a + b[1], 0) / 4; poly(q, w.map(([x, y]) => [x + Math.sign(x - cx) * 11, y + Math.sign(y - cy) * 11])); })), '#3A2A22', { lw: 2.4 }); p.punch(W);
        // a fringe of little tassels over the windows
        p.cut(rr(-300, -506, 1262, 20, 6), MAD, { lw: 2.2, holes: dots(row(-280, 940, -496, 31), 2.6) }); for (let x = -290; x < 950; x += 27) p.line(LN([x, -486], [x, -470]), x % 2 ? SAF : MAD, 5); p.cut(rr(486, -550, 108, 14, 6), CREAM, { lw: 2 }); p.lit(rr(486, -550, 108, 14, 6), '#ffe0a0', 1);
        // on the roof: the rack and what travels on it
        const load = [[-190, 170, 86, IND], [-6, 120, 62, MAD], [130, 190, 74, '#8A5A34'], [336, 118, 96, SAF], [470, 180, 64, TEA], [668, 140, 84, '#7A3A4A']]; for (const [x, w, h, c] of load) { p.cut(rr(x, -606 - h, w, h, 11), c, { holes: P((q) => { for (const k of [0.24, 0.76]) dot(q, x + w * k, -606 - h / 2, 4); star(q, x + w / 2, -606 - h / 2, 14, 6.4); }) }); for (const k of [0.2, 0.74]) p.cut(rr(x + w * k, -606 - h, 11, h), DARK, { lw: 1.8 }); } p.line(P((q) => { q.moveTo(-230, -608); q.quadraticCurveTo(-110, -712, 60, -676); q.quadraticCurveTo(230, -700, 390, -712); q.quadraticCurveTo(560, -680, 740, -700); q.quadraticCurveTo(830, -690, 850, -608); }), INK, 4, 0.8);
        p.cut(rr(-240, -634, 1110, 11, 4), IRON); for (let x = -232; x < 870; x += 156) p.cut(rr(x, -634, 11, 46, 2), IRON, { lw: 2 });
        p.cut(rr(1440, -186, 44, 40, 10), CREAM, { lw: 2.6 }); p.lit(rr(1440, -186, 44, 40, 10), '#fff0c0', 1); p.cut(rr(-352, -190, 22, 60, 5), MAD, { lw: 2.4 }); p.lit(rr(-352, -190, 22, 60, 5), '#ff6a3a', 0.8); } },
      { d: 0.2, u: 0, q: 1.4, paint(p) {
        for (const x of WD ? [-40, 250, 540, 830] : [250, 540, 830]) { p.cut(rr(x - 78, -86, 142, 78, 5), DARK, { lw: 2.4 }); p.cut(cr([x - 86, -96, 1], [x - 54, -96, 1], [x - 60, -230], [x - 74, -366], [x - 96, -378], [x - 114, -362], [x - 108, -230]), '#B8452C', { holes: P((q) => { for (let i = 0; i < 5; i++) diamond(q, x - 72 - i * 5, -146 - i * 46, 6, 13); }) }); p.cut(cr([x - 118, -392], [x - 86, -396], [x - 78, -424], [x - 88, -452], [x - 114, -450], [x - 124, -422]), '#D8633A'); p.cut(rr(x - 92, -118, 168, 38, 15), '#D8633A', { holes: dots(row(x - 70, x + 58, -98, 21), 2.8) }); }
        // the dashboard, its column and the wheel
        p.cut(cr([1016, -150], [1012, -214], [1036, -256], [1120, -262], [1180, -240], [1190, 26, 1], [1066, 26, 1], [1050, -70]), '#3A2620', { holes: dots([[1100, -120, 5], [1126, -120, 5], [1152, -120, 5]]) }); p.cut(rr(1046, -240, 58, 26, 8), '#CFE0C8', { lw: 2 }); p.lit(rr(1046, -240, 58, 26, 8), '#bff0c0', 0.8); p.line(LN([1044, -196], [972, -262]), INK, 15); p.line(LN([1044, -196], [972, -262]), '#5A3A2A', 9); p.line(P((q) => ell(q, 966, -268, 17, 66, -0.5)), INK, 14); p.line(P((q) => ell(q, 966, -268, 17, 66, -0.5)), '#6A4430', 8); } },
    ],
    live(h) {
      const s = h.still ? 0 : h.tau, jolt = h.still ? 0 : 1.4 * Math.sin(h.tau * 17) * noise1(h.tau * 2.2, 5);
      h.draw((g) => { const a = h.pt(0, 0, 5)[1], b = h.pt(0, 0, 0.3)[1], q = g.createLinearGradient(0, a, 0, b); q.addColorStop(0, '#E0C088'); q.addColorStop(0.5, '#BC8E52'); q.addColorStop(1, '#7A5634'); g.fillStyle = q; g.fillRect(-440, a, 2000, b - a + 40); });
      drift(h, 'far', 5, s * 22, 0); drift(h, 'mid', 2.8, s * 190, jolt * 0.5); const lamps = (g) => { for (let i = -1; i < 3; i++) for (const [R, c, a] of [[330, WARM, 0.8], [80, '#fff0c4', 1]]) { const x = lampX(i, s), q = g.createRadialGradient(x, -768, 0, x, -768, R); q.addColorStop(0, c); q.addColorStop(1, '#000'); g.globalAlpha = a; g.fillStyle = q; g.fillRect(x - R, -768 - R, 2 * R, 2 * R); } g.globalAlpha = 1; }; h.draw((g) => { const a = h.pt(0, 0, 1.25)[1]; g.fillStyle = '#5A4A40'; g.fillRect(-440, a, 2000, 400); g.fillStyle = '#E8D8B0'; g.fillRect(-440, a, 2000, 4); }); drift(h, 'near', 1.5, s * 660, jolt); h.lights(1.5, lamps);
    },
    front(h, g) {
      // the lower body, the turning wheels, the road
      const s = h.still ? 0 : h.tau, a = (s * 660) / 92; h.at(0, (p) => {
        p.g.fillStyle = '#4A3C34'; p.g.fillRect(-2600, 96, 6400, 900); p.g.globalAlpha = 0.85; p.g.fillStyle = '#E8D8B0'; for (let i = -4; i < 12; i++) { const x = i * 330 - ((s * 820) % 330); p.g.fillRect(x, 232, 170, 9); } p.g.globalAlpha = 0.5; p.g.fillStyle = '#140804'; p.g.beginPath(); p.g.ellipse(560, 214, 1010, 24, 0, 0, TAU); p.g.fill(); p.g.globalAlpha = 1;
        p.cut(cr([-352, 20, 1], [1512, 20, 1], [1520, 84], [1490, 134], [1460, 140, 1], [-330, 140, 1], [-358, 100]), '#1F6F72', { holes: P((q) => { for (let x = -300; x < 1440; x += 62) if (Math.abs(x - 40) > 150 && Math.abs(x - 1086) > 150) star(q, x, 64, 9, 4); }) }); p.cut(rr(-358, 96, 1880, 15, 4), '#D8A44A', { lw: 2 }); for (const x of [396, 690]) p.line(LN([x, 24], [x, 138]), INK, 3, 0.6);
        for (const x of [40, 1086]) { p.cut(P((q) => { q.arc(x, 140, 122, Math.PI, 0); q.closePath(); }), '#2A1610'); p.cut(circ(x, 138, 94), '#2E1C14'); p.cut(circ(x, 138, 56), '#C9A477', { lw: 2.6, holes: P((q) => { for (let i = 0; i < 8; i++) { const t = a + (i * TAU) / 8; almond(q, x + Math.cos(t) * 33, 138 + Math.sin(t) * 33, 30, 9, t); } }) }); p.cut(circ(x, 138, 13), DARK, { lw: 2 }); } }); void g;
    },
    shine(h, g, v, L) {
      const s = h.still ? 0 : v.tau, on = L.dark, k = v.cam.z; if (on < 0.12) return; const o = h.pt(0, 0, 0.4), q = k / 1.064;
      // the lamps of the road pass over the cabin, now and then somebody comes the other way
      g.save(); g.setTransform(q, 0, 0, q, o[0], o[1]); g.clip(BUS); if (!h.still) { for (let i = -1; i < 3; i++) h.glow(h.pt(lampX(i, s), 0, 1.5)[0], h.pt(0, 330, 0.4)[1], 420 * k, WARM, 0.3 * on, 1.2); const u = (v.tau / 7.3) % 1; if (u < 0.16) h.glow(1900 - (u / 0.16) * 2700, h.pt(0, 300, 0.4)[1], 520 * k, '#fff2d0', 0.42 * on, 1); } const c = h.pt(540, 520, 0.4); h.glow(c[0], c[1], 400 * k, WARM, 0.5 * L.burn * on, 0.8); g.restore();
      const f = h.pt(1500, 160, 0.4); h.glow(f[0], f[1], 330 * k, '#fff0c4', 0.75 * on, 0.5); h.glow(f[0] - 30 * k, f[1], 60 * k, '#fff6dc', 0.8 * on);
    },
    ground: { a: '#5A4A40', b: '#1F6F72', edge: 'flat', orn: 'slab', da: 0.5, walk: 0 },
  },
  // the kitchen of a home: a pot on the fire, jars on the shelves, a table with two chairs (people sit at x 610 and 950)
  kitchen: {
    own: 1, layers: [
      { d: 5, u: 0.56, paint(p) { skyline(p, 191, { h: [180, 440], dome: 1, foot: FT, x0: WD ? -3400 : -1500, x1: WD ? 4300 : 2700 }); for (const x of [-150, 330, 1700]) crown(p, x, -330, 190, '#6E8E4A', x + 900); palm(p, 120, 640, 0.06, 7, 1.2); } },
      { d: 2.2, u: 0.28, solid: true, paint(p) {
        const T = WD ? -950 : -1180; p.g.fillStyle = p.col('#C08A56'); p.g.fillRect(X0, -1900, XW, 1902); band(p, T - 26, 30, DARK, starRow(X0, X0 + XW, T - 11, 54, 8)); p.g.fillStyle = p.col('#8A5E38'); p.g.fillRect(X0, -1900, XW, 1874 + T);
        band(p, -470, 300, '#2E8680'); p.punch(P((q) => { for (let r = 0; r < 4; r++) for (let x = X0 + 20; x < X0 + XW; x += 72) { star(q, x + (r % 2 ? 36 : 0), -434 + r * 66, 19, 9); } })); p.line(P((q) => { for (let y = -404; y < -180; y += 66) { q.moveTo(X0, y); q.lineTo(X0 + XW, y); } for (let x = X0 + 56; x < X0 + XW; x += 72) { q.moveTo(x, -470); q.lineTo(x, -170); } }), CREAM, 3, 0.4); band(p, -482, 16, CREAM); band(p, -170, 172, '#9A6640');
        for (const x of WD ? [70, 1270] : [70]) { win(p, x, x + 300, -520, -880, { n: 1, square: 1 }); for (const s of [0, 1]) p.cut(cr([x + s * 300 - (s ? 0 : 30), -906, 1], [x + s * 300 + (s ? 30 : 0), -906, 1], [x + s * 300 + (s ? 26 : -20), -640, 1], [x + (s ? 250 : 50), -690], [x + (s ? 170 : 130), -906, 1]), '#C8452A', { holes: P((q) => { for (let i = 0; i < 3; i++) star(q, x + (s ? 276 - i * 24 : 24 + i * 24), -740 - i * 48, 10, 4.6); }) }); p.cut(rr(x - 46, -916, 392, 14, 6), DARK); shift(p, x + 226, -520, () => { pot(p, 0, 0.66, MAD); shift(p, 0, -46, () => leafyFore(p, 0, 0, 0.36, x, LEAF)); }); }
        for (const [y, sd] of [[-590, 3], [-740, 5]]) { p.cut(rr(500, y, 400, 15, 3), WOOD); for (const x of [520, 868]) p.cut(pg([x, y + 15], [x + 12, y + 15], [x + 6, y + 44]), DARK, { lw: 2 }); for (let i = 0; i < 6; i++) { const x = 534 + i * 64, t = hash(i, sd); if (t < 0.6) { const h = 56 + 34 * t, c = [SAF, MAD, '#8A9A4A', TEA, '#7A4424'][Math.floor(t * 8.3) % 5]; p.cut(rr(x - 21, y - h, 42, h, 7), CREAM, { lw: 2.4 }); p.cut(rr(x - 21, y - h * 0.62, 42, h * 0.62, 6), c, { lw: 1.8 }); p.cut(rr(x - 24, y - h - 13, 48, 15, 4), WOOD, { lw: 2.2 }); } else jar(p, x, y, 0.66, [TEA, '#B0683A', SAF][i % 3]); } }
        // copper hung on its rail
        p.cut(rr(520, -536, 330, 9, 3), IRON, { lw: 2 }); for (const [x, r] of [[560, 25], [630, 31], [706, 23], [776, 28]]) { p.line(LN([x, -532], [x, -512]), INK, 4); p.cut(circ(x, -512 + r, r), '#D0703A', { lw: 2.4, holes: P((q) => star(q, x, -512 + r, r * 0.42, r * 0.2)) }); }
        door(p, WD ? -640 : 1010, 210, 610, '#7A4A2A'); if (WD) hanging2(p, 1000); } },
      { d: 1.05, u: 0.05, q: 1.2, paint(p) {
        const a = WD ? -330 : -340, b = 330; p.cut(rr(a, -232, b - a, 234, 3), '#A8683A'); for (let x = a + 14; x < b - 100; x += 128) { p.cut(rr(x, -212, 116, 192, 5), '#94562E', { lw: 2.4, holes: P((q) => rosette(q, x + 58, -116, 28)) }); p.cut(circ(x + 100, -150, 5), BRASS, { lw: 2 }); } p.cut(rr(a, -16, b - a, 18), DARK, { lw: 2 });
        // the stove
        p.cut(rr(b, -240, 210, 242, 6), '#E6DABC'); p.cut(rr(b + 22, -176, 166, 130, 9), '#3A2A24', { holes: null }); p.cut(rr(b + 34, -164, 142, 106, 6), '#8A4A2A', { lw: 2 }); p.lit(rr(b + 34, -164, 142, 106, 6), '#ff8a3a', 0.35); p.cut(rr(b + 30, -196, 150, 9, 4), IRON, { lw: 2 }); for (let i = 0; i < 4; i++) p.cut(circ(b + 36 + i * 46, -217, 9), DARK, { lw: 2 });
        p.cut(rr(a - 14, -256, b - a + 20, 26, 5), '#F0E2BE'); p.cut(rr(b - 2, -256, 216, 18, 4), IRON);
        // the basin and its tap, a basket of green
        p.line(P((q) => { q.moveTo(-60, -258); q.lineTo(-60, -316); q.quadraticCurveTo(-58, -346, -30, -342); q.quadraticCurveTo(-12, -338, -12, -312); }), INK, 13); p.line(P((q) => { q.moveTo(-60, -258); q.lineTo(-60, -316); q.quadraticCurveTo(-58, -346, -30, -342); q.quadraticCurveTo(-12, -338, -12, -312); }), BRASS, 7); p.cut(cr([-54, -256, 1], [58, -256, 1], [46, -236], [-42, -236]), '#BFD0C4', { lw: 2.4 });
        for (const [x, r, c] of [[182, 15, MAD], [208, 16, SAF], [234, 15, MAD], [196, 13, '#7A9A3E'], [222, 14, MAD]]) p.cut(circ(x, -292 - (r < 15 ? 20 : 0), r), c, { lw: 2.2 }); p.cut(cr([160, -290, 1], [256, -290, 1], [238, -256, 1], [178, -256, 1]), '#C9A06A', { holes: dots(row(178, 240, -274, 15), 2.4) });
        if (WD) { p.cut(rr(-560, -560, 176, 562, 14), '#D8CDB0'); p.line(LN([-556, -350], [-388, -350]), INK, 4); for (const y of [-430, -260]) p.cut(rr(-412, y - 34, 10, 70, 4), BRASS, { lw: 2 }); shelfUnit(p, 1300); } } },
      { d: 0.3, u: 0.02, q: 1.3, paint(p) {
        for (const [x, s] of [[610, 1], [950, -1], ...(WD ? [[1190, -1]] : [])]) { p.g.save(); p.g.translate(x, 0); p.g.scale(s, 1); chairBack(p); p.g.restore(); }
        p.cut(rr(678, -196, 13, 198, 3), DARK); p.cut(rr(872, -196, 13, 198, 3), DARK); p.cut(cr([650, -200, 1], [914, -200, 1], [908, -150], [886, -158], [860, -146], [834, -158], [808, -146], [782, -158], [756, -146], [730, -158], [704, -146], [678, -158], [656, -150]), CREAM, { holes: P((q) => { for (let x = 684; x < 900; x += 33) star(q, x, -178, 7, 3.2); }) }); p.cut(rr(640, -212, 284, 17, 6), WOOD);
        dallah(p, 722, -212, 0.6); p.cut(cr([786, -250, 1], [884, -250, 1], [862, -214, 1], [808, -214, 1]), TEA, { holes: dots(row(806, 866, -234, 15), 2.4) }); for (const [x, y, c] of [[806, -260, MAD], [834, -266, SAF], [862, -260, '#7A9A3E']]) p.cut(circ(x, y, 16), c, { lw: 2.2 }); } },
    ],
    floor(h) { h.tiles(10, 0.2); }, live(h) {
      const t = h.tau; h.at(1.0, (p) => { p.g.translate(400, -256); for (let i = -2; i <= 2; i++) if (h.burn > 0.05) p.cut(cr([i * 13 - 5, 0], [i * 13 - 4, -9], [i * 13, -19 - 3 * Math.sin(t * 9 + i * 2), 1], [i * 13 + 4, -9], [i * 13 + 5, 0]), '#4E9AC8', { lw: 1.4, flat: 1 }); p.cut(cr([-52, -14, 1], [52, -14, 1], [56, -50], [52, -92, 1], [-52, -92, 1], [-56, -50]), '#C8623A', { holes: P((q) => { for (let i = -2; i <= 2; i++) diamond(q, i * 19, -52, 5, 10); }) }); for (const s of [-1, 1]) p.cut(rr(s * 60 - 11, -80, 22, 11, 5), DARK, { lw: 2 }); const l = 2 * Math.max(0, Math.sin(t * 6)) * h.burn; p.cut(cr([-56, -92 - l, 1], [56, -92 - l, 1], [30, -110 - l], [-30, -110 - l]), '#D8804A'); p.cut(circ(0, -114 - l, 8), BRASS, { lw: 2 }); if (h.burn > 0.05) smoke(p, 6, -120, t, 5, 200, '#F6ECD4'); });
      swing(h, 780, WD ? -950 : -1180, WD ? 90 : 300, 1.05, 0.9, 3, [SAF, CREAM, SAF]);
    },
    halos: [swingHalo(780, WD ? -950 : -1180, WD ? 90 : 300, 1.05, 0.9), [780, 4, 0.2, 420, WARM, 0.3, 'pool', 0.2], [700, WD ? -600 : -760, 1.2, 860, '#ff9a50', 0.3, 'pool', 0.8]], beams: [[90, 350, -800, 2.2, 230], ...(WD ? [[1290, 1550, -800, 2.2, -230]] : [])],
    ground: { a: '#BE9462', b: '#5E3A24', edge: 'flat', orn: 'star' }, fore(p) { leafyFore(p, WD ? -500 : -100, 150, 1.4, 41); if (WD) leafyFore(p, 1570, 160, 1.3, 43); },
  },
  // a hall on the evening of a wedding or a feast: a high curtain, flowers, strings of light, round tables (chairs at x 150 and 930)
  hall: {
    own: 1, layers: [
      { d: 2.4, u: 0.24, paint(p) {
        p.g.fillStyle = p.col('#9A5A4A'); p.g.fillRect(X0, -1900, XW, 1900 + FT); const xs = [-420, 1080, ...(WD ? [-840, 1500] : [])]; for (const x of xs) { p.cut(P((q) => arch(q, x - 18, x + 358, 4, -520, -820)), BRASS, { holes: P((q) => { for (let y = -30; y > -500; y -= 46) for (const k of [-9, 349]) dot(q, x + k, y, 4); }) }); p.cut(P((q) => arch(q, x, x + 340, 4, -520, -790)), '#C88A62'); lattice(p, x + 40, -620, 260, 560, 52, '#A86A44'); p.lit(rr(x + 48, -612, 244, 544), WARM, 0.5); }
        band(p, -1010, 70, '#6E2E2A', starRow(X0, X0 + XW, -975, 66, 20)); band(p, -1026, 16, BRASS); band(p, -940, 12, BRASS); if (!WD) { band(p, -1300, 14, BRASS); p.punch(P((q) => { for (let x = -1500; x < 2700; x += 150) rosette(q, x, -1170, 48); })); }
        // the curtain: straight folds, a swag over them
        for (let i = 0; i < 13; i++) { const x = 176 + i * 56; p.cut(cr([x, -900, 1], [x + 62, -900, 1], [x + 60, -500], [x + 66, 4, 1], [x - 4, 4, 1], [x + 2, -500]), i % 2 ? '#F0DDB8' : '#E2C698', { lw: 2.2, holes: P((q) => { for (let y = -90; y > -780; y -= 138) star(q, x + 31, y - (i % 2 ? 0 : 69), 9, 4.2); }) }); }
        for (let i = 0; i < 4; i++) { const x = 170 + i * 185; p.cut(cr([x, -924, 1], [x + 190, -924, 1], [x + 176, -850], [x + 95, -794], [x + 14, -850]), '#B8452C', { holes: P((q) => { for (let k = 0; k < 5; k++) dot(q, x + 34 + k * 31, -846 + 34 * Math.sin(((k + 0.5) / 5) * Math.PI) - 12, 3.4); }) }); p.line(QN(x + 16, -900, x + 95, -816, x + 174, -900), INK, 2.4, 0.4); } p.cut(rr(150, -940, 780, 26, 6), BRASS); } },
      { d: 1.8, u: 0.1, paint(p) {
        // a garland of flowers that frames the curtain, and two tall vases
        const L = []; for (let i = 0; i < 27; i++) { const u = i / 26, a = Math.PI * (1 + u); L.push([540 + Math.cos(a) * 372, -560 + Math.sin(a) * 318 * (WD ? 0.82 : 1)]); } for (let i = 1; i < 9; i++) for (const s of [-1, 1]) L.push([540 + s * (372 + 10 * Math.sin(i)), -560 + i * 46]); flowers(p, L.map(([x, y], i) => [x, y, 34 + 10 * hash(i, 3)]), 11);
        for (const x of [120, 960, ...(WD ? [-700, 1780] : [])]) { p.cut(cr([x - 40, 4, 1], [x + 40, 4, 1], [x + 22, -90], [x + 14, -210], [x + 34, -300, 1], [x - 34, -300, 1], [x - 14, -210], [x - 22, -90]), CREAM, { holes: P((q) => { for (let y = -40; y > -260; y -= 40) diamond(q, x, y, 6, 12); }) }); flowers(p, [[x, -372, 50], [x - 52, -336, 38], [x + 52, -336, 38], [x - 32, -420, 36], [x + 34, -418, 36], [x, -326, 40]], x + 1000); } } },
      { d: 0.75, u: 0.04, q: 1.2, paint(p) { for (const x of [-40, 1120, ...(WD ? [-420, 1500] : [])]) feast(p, x); } },
      { d: 0.3, u: 0.02, q: 1.3, paint(p) { for (const [x, s] of [[150, -1], [930, 1], ...(WD ? [[-230, -1], [1310, 1]] : [])]) { p.g.save(); p.g.translate(x, 0); p.g.scale(s, 1); chairBack(p, CREAM, '#C8452A'); p.g.restore(); } } },
    ],
    floor(h) { h.tiles(8, 0.14); h.carpet(330, 750, 2.2, -1.1, MAD, '#C89A4A'); },
    live(h) { STRINGS.forEach((s, i) => h.at(s[4], (p) => { p.line(P((q) => { q.moveTo(s[0], s[1]); q.quadraticCurveTo((s[0] + s[2]) / 2, Math.max(s[1], s[3]) + 110 + 5 * Math.sin(h.tau * 0.7 + i), s[2], s[3]); }), INK, 3.4); p.cut(dots(bulbs(s, i, h.tau), 9), '#FFE9B0', { lw: 1.8, flat: 1 }); })); for (const [x, y, s, k] of LUSTRES) h.at(1.6, (p) => lustre(p, x, y, s, h.tau + k)); },
    shine(h, g, v, L) { const on = clamp01(0.35 + L.dark) * L.burn, k = v.cam.z; if (on < 0.02) return; STRINGS.forEach((s, i) => bulbs(s, i, v.tau).forEach(([x, y], j) => { const q = h.pt(x, -y, s[4]); if (q[0] < (WD ? -460 : -40) || q[0] > (WD ? 1540 : 1120)) return; const b = 0.75 + 0.25 * Math.sin(v.tau * 1.9 + j * 2.4 + i); h.glow(q[0], q[1], 62 * k, '#ffb65c', 0.6 * b * on); h.glow(q[0], q[1], 24 * k, '#fff0c4', b * on); })); { const q = h.pt(540, 420, 1.6); h.glow(q[0], q[1], (WD ? 1150 : 900) * k, '#ff9a50', 0.34 * on, WD ? 0.62 : 0.9); } for (const [x, y, s] of LUSTRES) { const q = h.pt(x, -y - 150 * s, 1.6); h.glow(q[0], q[1], 420 * s * k, WARM, 0.55 * on); h.glow(q[0], q[1], 150 * s * k, '#fff0c4', 0.5 * on); } },
    ground: { a: '#C08A60', b: '#6E2420', edge: 'scallop', orn: 'star', da: 2.4 }, fore(p) { for (const s of [-1, 1]) flowers(p, [0, 1, 2, 3].map((i) => [540 + s * (WD ? 1010 : 610) + s * 30 * hash(i, 2), 40 - i * 92, 84]), 60 + s, ['#5A1A1E', '#3A2A1E', '#5A1A1E']); },
  },
};
PLACES.palace.halos = HALL.map(([x, y, L, s]) => swingHalo(x, y, L, s, 1.7)); PLACES.shop.halos = SHOP.map(([x, y, L, s]) => swingHalo(x, y, L, s, 1.5));
// the field: furrows that run to the houses, and the water channel between its mud banks
function furrows(h) {
  const line = (x) => { const a = h.pt(x, 0, 2.95), b = h.pt(540 + (x - 540) * 1.7, 0, -1.2); return [a, b]; }, ch = (d, k) => { const u = (2.95 - d) / 4.15, m = 520 - 330 * u - 90 * Math.sin(u * 3), w = (26 + 62 * u) * k; return [h.pt(m - w, 0, d), h.pt(m + w, 0, d)]; }, strip = (k) => { const L = [], R = []; for (let i = 0; i <= 14; i++) { const [a, b] = ch(lerp(2.95, -1.2, i / 14), k); L.push(a); R.unshift(b); } return P((p) => poly(p, [...L, ...R])); };
  h.draw((g) => { g.strokeStyle = '#4A5A20'; g.globalAlpha = 0.32; g.lineWidth = 5; g.lineCap = 'round'; g.setLineDash([26, 12]); g.stroke(P((p) => { for (let x = WD ? -1500 : -700; x < (WD ? 2700 : 1800); x += 105) { const [a, b] = line(x); p.moveTo(...a); p.lineTo(...b); } })); g.setLineDash([]); g.globalAlpha = 1; g.fillStyle = '#8A6236'; g.strokeStyle = INK; g.lineWidth = 2.4; const bank = strip(1.42), w = strip(1); g.fill(bank); g.stroke(bank); g.fillStyle = '#4E9AA0'; g.fill(w); g.stroke(w); g.save(); g.clip(w); g.strokeStyle = '#E8F6EC'; g.globalAlpha = 0.6; g.lineWidth = 2.6; g.stroke(P((p) => { for (let i = 0; i < 26; i++) { const u = (hash(i, 3) + h.tau * 0.05) % 1, d = lerp(2.95, -1.2, u), [a, b] = ch(d, 1), c = lerp(a[0], b[0], 0.15 + 0.7 * hash(i, 4)), l = (b[0] - a[0]) * 0.16; p.moveTo(c - l, a[1]); p.lineTo(c + l, a[1] + 1); } })); g.restore(); g.globalAlpha = 1; });
}
// a straw mat: bright plaits, two woven bands
function mat(h, x0, x1, d0, d1, col = MAD) {
  const D = (u) => lerp(d0, d1, u), q4 = (a, b, u, w) => pg(h.pt(a, 0, D(u)), h.pt(b, 0, D(u)), h.pt(b, 0, D(w)), h.pt(a, 0, D(w)));
  h.draw((g) => { const F = (p, c, al = 1) => { g.globalAlpha = al; g.fillStyle = c; g.fill(p); }, S = (p, c, w, al = 1) => { g.globalAlpha = al; g.strokeStyle = c; g.lineWidth = w; g.stroke(p); }, all = q4(x0, x1, 0, 1); F(all, '#DDB878'); for (const [a, b] of [[0.06, 0.13], [0.87, 0.94]]) F(q4(x0, x1, a, b), col, 0.85); F(q4(x0, x1, 0.46, 0.54), col, 0.55);
    S(P((p) => { for (let i = 1; i < 14; i++) { p.moveTo(...h.pt(x0, 0, D(i / 14))); p.lineTo(...h.pt(x1, 0, D(i / 14))); } }), '#8A5A2C', 1.8, 0.5); S(P((p) => { for (let i = 0; i < 14; i++) for (let x = x0 + (i % 2 ? 20 : 0); x < x1; x += 40) { p.moveTo(...h.pt(x, 0, D(i / 14))); p.lineTo(...h.pt(x + 9, 0, D((i + 1) / 14))); } }), '#8A5A2C', 1.8, 0.4); S(all, INK, 2.6, 0.8); g.globalAlpha = 1; });
}
// the paving of a lane: flat stones, larger towards us
function cobbles(h, n = 7, al = 0.3, far = 2.05) {
  const p = P((q) => { for (let r = 0; r < n; r++) { const d = lerp(far, -0.75, ((r + 0.5) / n) ** 0.9), w = 150; for (let i = WD ? -10 : -7; i < (WD ? 18 : 14); i++) { const x = i * w + (r % 2 ? w / 2 : 0) + 26 * hash(i, r + 40), c = h.pt(x, 0, d); if (c[0] < (WD ? -500 : -80) || c[0] > (WD ? 1580 : 1160)) continue; const e = h.pt(x + w * (0.36 + 0.1 * hash(i, r)), 0, d); ell(q, c[0], c[1], e[0] - c[0], (e[0] - c[0]) * 0.2); } } });
  h.draw((g) => { g.globalAlpha = al * 0.6; g.fillStyle = '#F6DCA8'; g.fill(p); g.globalAlpha = al; g.strokeStyle = INK; g.lineWidth = 2; g.stroke(p); g.globalAlpha = 1; });
}
