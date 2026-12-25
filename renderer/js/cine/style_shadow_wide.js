// shadow_play backend: what a desktop film (1920x1080, stage x -420..1500) adds to each of the 17 places. The middle of a
// place stays as style_shadow_sets.js cuts it; here are the sides: more of the same house or street, paler and quieter than
// the middle, with their own lights, a little life, and the near blurred pieces moved out to the edges of the wide window.
// Same rules: no writing, no people, crescents only on mosques. Coordinates as in style_shadow_sets.js.
import { TAU, hash, P, cr, pg, rr, dot, dots, row, almond, star, rosette, diamond, arch, mix, LN, QN } from './style_shadow_lib.js';
import { crown, palmTop, lanternBody } from './style_shadow_props.js';
import { win, curtain, palm, lattice, cushion, pot, crate, leafyFore, swing, swingHalo, circ, MAD, TEA, SAF, IND, CREAM, WOOD, DARK, BRASS, IRON, MUD, CLAY, LEAF, WARM } from './style_shadow_sets.js';

const shift = (p, x, y, fn, s = 1) => { const G = p.em ? [p.g, p.em] : [p.g]; for (const g of G) { g.save(); g.translate(x, y); if (s !== 1) g.scale(s, Math.abs(s)); } fn(p); for (const g of G) g.restore(); };      // (paper and light plate together)
const pane = (p, x, y, w, h) => { const r = rr(x, y, w, h, 5); p.cut(r, '#E9D9B0', { flat: 1, lw: 2.4 }); p.lit(r, '#ffe0a8', 0.5); };      // frosted glass in a door
const quiet = (p, du, fn) => { const u = p.u; p.u = u + du; fn(p); p.u = u; };      // the same paper, one tone paler
const thread = (p, ...pts) => p.line(LN(...pts), '#2A1208', 3, 0.8);

// ---------------------------------------------------------------- furniture and architecture of the sides
function door(p, x, w, h, col, lit = true) {
  p.cut(P((q) => arch(q, x - 24, x + w + 24, 2, -h * 0.72, -h - 26)), WOOD, { holes: P((q) => { for (let y = -30; y > -h * 0.7; y -= 44) for (const k of [x - 12, x + w + 12]) diamond(q, k, y, 4, 8); }) });
  p.cut(P((q) => arch(q, x, x + w, 2, -h * 0.72, -h)), col); const fan = P((q) => arch(q, x + 16, x + w - 16, -h * 0.7, -h * 0.73, -h + 26)); p.punch(fan); if (lit) p.lit(fan, WARM, 0.7); for (let i = -2; i <= 2; i++) p.line(LN([x + w / 2, -h * 0.7], [x + w / 2 + i * w * 0.2, -h + 30 + Math.abs(i) * 18]), '#2A1208', 5);
  p.cut(rr(x, -h * 0.72, w, 12), DARK, { lw: 2 }); p.line(LN([x + w / 2, -h * 0.7], [x + w / 2, 0]), '#2A1208', 4);
  for (const s of [0, 1]) for (const [a, b] of [[0.66, 0.4], [0.35, 0.07]]) { const x0 = x + 14 + s * (w / 2), pw = w / 2 - 28; p.cut(rr(x0, -h * a, pw, h * (a - b), 4), mix(col, '#1A0A04', 0.18), { lw: 2, holes: P((q) => star(q, x0 + pw / 2, -h * (a + b) / 2, pw * 0.26, pw * 0.12)) }); } for (const s of [-1, 1]) p.cut(circ(x + w / 2 + s * 14, -h * 0.37, 6), BRASS, { lw: 2 });
}
function shelves(p, x, w, h, n, seed, o = {}) {
  p.cut(rr(x, -h, w, h, 4), mix(o.col || WOOD, '#1A0A04', 0.25)); const H = (h - 20) / n;
  for (let i = 0; i < n; i++) { const y = -14 - i * H; for (let q = x + 18, k = 0; q < x + w - 34; k++) { const r = hash(k + i * 31, seed); if (r > 0.86 && q < x + w - 80) { shift(p, q + 30, y, () => pot(p, 0, 0.62 + 0.2 * hash(k, seed + 2), [TEA, SAF, MAD][(k + i) % 3])); q += 64; continue; } if (r < 0.14) { q += 34; continue; } const bw = 15 + 13 * hash(k + i * 31, seed + 1), bh = H * (0.5 + 0.3 * r); p.cut(rr(q, y - bh, bw, bh, 2), [MAD, TEA, SAF, IND, CREAM, '#7A4424'][Math.floor(hash(k + i * 17, seed + 3) * 6)], { lw: 1.8 }); q += bw + 2; } p.cut(rr(x + 4, y, w - 8, 12, 2), o.col || WOOD, { lw: 2.2 }); }
  p.cut(rr(x - 12, -h - 16, w + 24, 22, 4), DARK, { holes: dots(row(x + 6, x + w - 6, -h - 5, 26), 3.4) });
}
function chest(p, x, w, h, col = WOOD) { p.cut(rr(x, -h, w, h - 8, 5), col, { holes: P((q) => { rosette(q, x + w / 2, -h * 0.48, h * 0.26); for (const k of [0.17, 0.83]) star(q, x + w * k, -h * 0.48, h * 0.17, h * 0.08); row(x + 16, x + w - 16, -20, 20).forEach((d) => dot(q, d[0], d[1], 2.6)); }) }); p.cut(cr([x - 8, -h, 1], [x + w + 8, -h, 1], [x + w - 2, -h - 26], [x + w * 0.5, -h - 32], [x + 2, -h - 26]), mix(col, '#1A0A04', 0.2), { holes: dots(row(x + 20, x + w - 20, -h - 12, 24), 3) }); p.cut(rr(x + w / 2 - 11, -h - 6, 22, 26, 4), BRASS, { lw: 2 }); for (const k of [x + 10, x + w - 30]) p.cut(rr(k, -10, 20, 12, 2), DARK, { lw: 2 }); }
function hanging(p, x, y, w, h, a, b) { p.cut(rr(x - 16, y - 12, w + 32, 11, 5), DARK, { lw: 2 }); p.cut(rr(x, y, w, h), a); p.cut(rr(x + 12, y + 14, w - 24, h - 28), CREAM, { flat: 1, lw: 1.8 }); p.cut(rr(x + 20, y + 22, w - 40, h - 44), b, { lw: 1.8, holes: P((q) => { const n = Math.max(1, Math.round((h - 60) / (w * 0.62))); for (let i = 0; i < n; i++) { const cy = y + 30 + ((h - 60) * (i + 0.5)) / n; star(q, x + w / 2, cy, w * 0.17, w * 0.08); for (const s of [-1, 1]) diamond(q, x + w / 2 + s * w * 0.25, cy, 5, 11); } }) }); for (let k = x + 5; k < x + w; k += 10) p.line(LN([k, y + h], [k, y + h + 14]), CREAM, 3, 0.9); }
function armchair(p, x, col, c2) { p.cut(cr([x + 26, -40, 1], [x + 214, -40, 1], [x + 212, -240], [x + 176, -286], [x + 64, -286], [x + 28, -240]), col, { holes: P((q) => { for (let i = 0; i < 4; i++) star(q, x + 72 + i * 32, -250, 7, 3.2); }) }); cushion(p, x + 76, -214, 88, 74, c2); p.cut(rr(x + 40, -128, 160, 44, 16), mix(col, '#FFD090', 0.22)); p.cut(rr(x + 34, -90, 172, 58, 5), col, { holes: P((q) => { for (let k = x + 62; k < x + 190; k += 34) diamond(q, k, -60, 6, 12); }) }); for (const k of [x, x + 190]) p.cut(rr(k, -172, 50, 144, 22), col, { holes: P((q) => rosette(q, k + 25, -142, 16)) }); for (const k of [x + 12, x + 208]) p.cut(rr(k, -28, 20, 28, 3), DARK); }
function plant(p, x, s, col = MUD, seed = 3) { shift(p, x, 0, () => { pot(p, 0, s, col); shift(p, 0, -76 * s, () => leafyFore(p, 0, 0, 0.5 * s, seed, LEAF)); }); }
function smallTable(p, x, w = 150) { for (const k of [x - w * 0.36, x + w * 0.36 - 9]) p.cut(rr(k, -112, 9, 112, 2), DARK, { lw: 2 }); p.cut(rr(x - w / 2, -126, w, 17, 6), WOOD, { holes: dots(row(x - w / 2 + 14, x + w / 2 - 14, -117, 16), 2.6) }); }
function dallah(p, x, y, s) { shift(p, x, y, () => { p.cut(cr([-14, -92], [-44, -108], [-74, -140, 1], [-60, -108], [-28, -70]), BRASS); p.cut(cr([-30, 0, 1], [30, 0, 1], [38, -34], [20, -78], [25, -112, 1], [-21, -112, 1], [-16, -78], [-38, -34]), BRASS, { holes: P((q) => rosette(q, 0, -36, 17)) }); p.cut(cr([-24, -112, 1], [28, -112, 1], [10, -134], [3, -152], [-4, -134]), BRASS); }, s); }
function lantern(p, x, y, s, glass) { lanternBody(p, x, y, s, glass, 0.4); p.lit(cr([x - 28 * s, y - 46 * s, 1], [x + 28 * s, y - 46 * s, 1], [x + 34 * s, y - 20 * s], [x + 22 * s, y + 22 * s, 1], [x - 22 * s, y + 22 * s, 1], [x - 34 * s, y - 20 * s]), '#ffc068', 0.8); }
// an oriel of turned wood on a house front
function mashrabiya(p, x, y, w, h) { p.cut(pg([x - 8, y], [x + w + 8, y], [x + w - 12, y + 34], [x + 12, y + 34]), DARK); lattice(p, x, y - h, w, h, 26, WOOD); p.lit(rr(x + 10, y - h + 10, w - 20, h - 20), WARM, 0.4); p.cut(pg([x - 18, y - h], [x + w + 18, y - h], [x + w - 6, y - h - 30], [x + 6, y - h - 30]), DARK); p.cut(rr(x, y - h * 0.5, w, 12), DARK, { lw: 2 }); }
function rock(p, x, w, h, seed, col = '#6E4226') { const pt = []; for (let i = 0; i <= 6; i++) { const u = i / 6; pt.push([x + w * u, -h * Math.sin(Math.PI * (0.06 + 0.88 * u)) * (0.72 + 0.4 * hash(i, seed))]); } p.cut(cr([x - 8, 6, 1], ...pt, [x + w + 8, 6, 1]), col, { holes: P((q) => { for (let i = 0; i < 4; i++) almond(q, x + w * (0.25 + 0.17 * i), -h * (0.25 + 0.35 * hash(i, seed + 4)), h * 0.34, 3.4, -0.9 + 0.6 * hash(i, seed + 5)); }) }); }
function shrub(p, x, s, seed, col = '#6F6A34') { for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + (i - 3.5) * 0.3 + 0.2 * (hash(i, seed) - 0.5), L = s * (60 + 46 * hash(i, seed + 1)); p.cut(P((q) => almond(q, x + Math.cos(a) * L * 0.5, 4 + Math.sin(a) * L * 0.5, L, L * 0.08, a)), col, { lw: 2 }); } }
function sack(p, x, s, col) { p.cut(cr([x - 40 * s, 2, 1], [x - 46 * s, -40 * s], [x - 34 * s, -84 * s, 1], [x + 34 * s, -84 * s, 1], [x + 46 * s, -40 * s], [x + 40 * s, 2, 1]), '#C9A06A'); p.cut(cr([x - 38 * s, -82 * s, 1], [x - 14 * s, -112 * s], [x, -122 * s], [x + 14 * s, -112 * s], [x + 38 * s, -82 * s, 1]), col, { holes: dots([[x, -100 * s, 2.6], [x - 14 * s, -92 * s, 2.4], [x + 14 * s, -92 * s, 2.4]]) }); p.cut(rr(x - 40 * s, -90 * s, 80 * s, 12 * s, 6), '#B0854E', { lw: 2.2 }); }
function fountain(p, x) {
  p.cut(pg([x - 150, 4], [x + 150, 4], [x + 138, -58], [x - 138, -58]), '#B08A5E', { holes: P((q) => { for (let k = x - 110; k <= x + 110; k += 44) star(q, k, -28, 14, 6.4); }) }); p.cut(rr(x - 156, -72, 312, 18, 5), CLAY); p.cut(cr([x - 13, -72, 1], [x + 13, -72, 1], [x + 9, -130], [x + 14, -168, 1], [x - 14, -168, 1], [x - 9, -130]), '#B08A5E');
  p.cut(cr([x - 84, -186, 1], [x + 84, -186, 1], [x + 58, -166], [x + 14, -156, 1], [x - 14, -156, 1], [x - 58, -166]), CLAY, { holes: dots(row(x - 56, x + 56, -177, 16), 3) }); p.cut(cr([x - 9, -186, 1], [x + 9, -186, 1], [x + 6, -224], [x, -244, 1], [x - 6, -224]), '#B08A5E');
}
const jets = (p, x, t) => { for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const w = 26 + i * 20, a = 0.5 + 0.16 * Math.sin(t * 5 + i * 2 + s); p.line(QN(x + s * 3, -240, x + s * w * 0.8, -262 + i * 8 + 3 * Math.sin(t * 7 + i), x + s * w, -190), '#DDEFF0', 4, a); p.line(QN(x + s * (70 + i * 5), -178, x + s * (92 + i * 8), -160, x + s * (96 + i * 9), -72), '#DDEFF0', 3.4, a * 0.9); } };
const smoke = (p, x, y, t, n = 5) => { for (let i = 0; i < n; i++) { const u = (t * 0.16 + i / n) % 1, a = Math.sin(u * Math.PI); p.line(P((q) => { const Y = y - u * 170, w = 9 + 16 * u, k = Math.sin(t * 0.9 + i * 2) * 10 * u; q.moveTo(x + k, Y); q.bezierCurveTo(x + k + w, Y - 16, x + k - w, Y - 34, x + k + w * 0.4, Y - 54); }), '#6A4A34', 5, 0.22 * a); } };
// a pigeon, 1 = pecking
function pigeon(p, x, s, dir, peck, col = '#6E5A56') { shift(p, x, 0, () => { p.line(LN([0, 0], [2, -9]), '#3A1A0A', 2.4); p.line(LN([7, 0], [6, -9]), '#3A1A0A', 2.4); p.cut(cr([-30, -10, 1], [-10, -23], [8, -25], [17, -16], [8, -8], [-10, -8]), col, { lw: 1.8, holes: P((q) => almond(q, -4, -16, 18, 3, 0.15)) }); const a = peck * 1.5; p.g.translate(13, -20); p.g.rotate(a); p.cut(cr([-5, 3], [-1, -10], [5, -15], [11, -12], [18, -9, 1], [10, -6], [6, 3]), mix(col, TEA, 0.35), { lw: 1.8 }); }, s * dir); }
const flock = (h, d, list) => h.at(d, (p) => { p.lw = 2; for (const [x, s, dir, k] of list) { const c = (h.tau * 0.34 + k * 0.37) % 1, peck = c < 0.4 ? Math.max(0, Math.sin((c / 0.4) * Math.PI * 3)) * 0.9 : 0; pigeon(p, x + Math.sin(h.tau * 0.18 + k * 3) * 14, s, dir, peck); } });
// cloth that hangs from a line and moves in the air: [x, width, length, colour]
const washing = (h, d, x0, x1, y, list) => h.at(d, (p) => { const at = (x) => { const u = (x - x0) / (x1 - x0); return y + 4 * 26 * u * (1 - u); }; p.line(P((q) => { q.moveTo(x0, y); for (let i = 1; i <= 16; i++) { const x = x0 + ((x1 - x0) * i) / 16; q.lineTo(x, at(x)); } }), '#2A1208', 3); list.forEach(([x, w, l, c], i) => { const s = (k) => 7 * Math.sin(h.tau * 1.1 + i * 1.7 + k) + 5 * Math.sin(h.tau * 0.5 + i), a = at(x), b = at(x + w), cloth = P((q) => { q.moveTo(x, a); q.lineTo(x + w, b); q.quadraticCurveTo(x + w + s(0) * 0.4, b + l * 0.6, x + w + s(0), b + l); q.quadraticCurveTo(x + w / 2 + s(1), a + l + 9, x + s(0.6), a + l); q.quadraticCurveTo(x + s(0.6) * 0.4, a + l * 0.6, x, a); q.closePath(); }); h.shade(d, cloth); p.cut(cloth, c, { lw: 2.6, holes: P((q) => { for (let k = 0; k < 3; k++) diamond(q, x + w * (0.25 + 0.25 * k) + s(0.6) * 0.8, a + l - 22, 4, 7); }) }); }); });

// ---------------------------------------------------------------- the sides of each place. Keys of `add` = depth of a layer of the set (painted
// after its own paper) or of a new layer; the rest is added to, or (floor, fore, sun, da = where the ground begins; the passers-by keep their path) replaces, what the set has
const WIDE = {
  home: {
    solid: 2.2, add: {
      2.2: (p) => { door(p, -650, 236, 640, '#7A4A2A'); hanging(p, -330, -720, 116, 330, TEA, MAD); win(p, 1226, 1476, -400, -850, { n: 1, glass: 1 }); curtain(p, 1206, 96, -872, -330, MAD); curtain(p, 1496, 96, -872, -330, MAD, -1); p.cut(rr(1178, -890, 346, 14, 7), DARK); hanging(p, 1640, -700, 130, 380, MAD, SAF); },
      1.2: (p) => { chest(p, -500, 300, 128); lantern(p, -420, -204, 1.0); shift(p, -300, -160, () => pot(p, 0, 0.9, TEA)); },
      0.5: (p) => { plant(p, -120, 1.35, MAD, 21); armchair(p, 1150, '#9A5A30', TEA); smallTable(p, 1470); dallah(p, 1470, -126, 0.62); },
    },
    floor(h) { h.tiles(8, 0.13); h.carpet(120, 960, 1.55, -0.75, MAD, TEA); }, halos: [[-420, -210, 1.2, 250, WARM, 0.55, 'lamp']], beams: [[1246, 1456, -780, 2.2, -210]],
    fore(p) { leafyFore(p, -430, 90, 1.5, 3); leafyFore(p, 1560, 150, 1.2, 8); },
  },
  bedroom: {
    solid: 2.2, add: {
      2.2: (p) => { hanging(p, -190, -770, 150, 400, IND, MAD); p.cut(rr(1216, -872, 284, 452, 6), WOOD); lattice(p, 1236, -852, 244, 412, 40, WOOD); p.cut(rr(1200, -424, 316, 18, 5), WOOD); shift(p, 1290, -424, () => pot(p, 0, 0.8, SAF)); door(p, 1610, 220, 620, '#5E3A3A', false); },
      0.7: (p) => { shelfDoors(p, -520, 330, 640, '#6E4630'); shift(p, -430, -662, () => { p.cut(rr(-50, -52, 120, 52, 8), IND, { holes: P((q) => star(q, 10, -26, 13, 6)) }); p.cut(rr(-34, -84, 92, 32, 8), CREAM); }); plant(p, -108, 1.1, TEA, 33); },
      0.4: (p) => { chest(p, 1190, 280, 140, '#7A4430'); p.cut(rr(1220, -206, 210, 32, 14), IND, { holes: dots(row(1240, 1412, -190, 24), 3) }); p.cut(rr(1232, -236, 184, 30, 14), CREAM); },
    },
    floor(h) { h.tiles(8, 0.13); h.carpet(260, 820, 1.4, -0.6, IND, SAF); },
    fore(p) { leafyFore(p, 1530, 130, 1.5, 9); },
  },
  office: {
    solid: 2.2, add: {
      2.2: (p) => { win(p, -640, -130, -360, -930, { n: 2, square: 1, frame: IRON }); for (let i = 0; i < 9; i++) p.cut(rr(-644, -938 + i * 22, 518, 14, 3), '#C9A878', { lw: 2 }); p.cut(rr(1290, -690, 246, 694, 4), IRON); p.cut(rr(1308, -672, 210, 676, 3), '#8A5E40'); pane(p, 1464, -600, 30, 420); p.cut(rr(1322, -330, 34, 10, 4), BRASS, { lw: 2 }); hanging(p, 1620, -760, 130, 330, TEA, CLAY); },
      1.2: (p) => { p.cut(rr(-440, -128, 16, 128, 3), DARK); p.cut(rr(-190, -128, 90, 128, 3), WOOD, { holes: P((q) => { for (const y of [-100, -60, -22]) q.roundRect(-160, y - 5, 32, 7, 3); }) }); p.cut(rr(-460, -150, 380, 23, 6), WOOD); p.cut(rr(-330, -180, 20, 32), IRON); p.cut(rr(-404, -288, 168, 112, 7), '#2A1A18'); p.cut(rr(-393, -277, 146, 90, 3), '#B9D2D6', { lw: 2 }); p.lit(rr(-393, -277, 146, 90, 3), '#a8d8ea', 0.6); shift(p, -150, -150, () => pot(p, 0, 0.7, TEA)); p.cut(rr(-300, -118, 14, 118, 4), IRON); p.cut(rr(-346, -120, 106, 16, 7), IND); p.cut(rr(-352, -262, 18, 146, 8), IND, { holes: dots([[-343, -230, 3], [-343, -200, 3]]) }); p.cut(rr(-340, -10, 94, 10, 4), IRON); },
      0.6: (p) => { plant(p, 1240, 1.5, CLAY, 17); p.cut(rr(1424, -560, 12, 560, 4), DARK); p.cut(rr(1386, -12, 88, 12, 5), DARK); for (const s of [-1, 1]) p.line(QN(1430, -500, 1430 + s * 40, -500, 1430 + s * 46, -548), '#2A1208', 8); p.cut(cr([1456, -506, 1], [1476, -512], [1500, -420], [1504, -270, 1], [1446, -270, 1], [1448, -420]), IND, { holes: P((q) => { for (const y of [-440, -400, -360]) dot(q, 1476, y, 3); }) }); },
    },
    halos: [[-320, -230, 1.2, 190, '#bfe2ee', 0.3, 'lamp']], beams: [[-610, -160, -740, 2.2, 230]],
    fore(p) { leafyFore(p, 1540, 130, 1.7, 9); },
  },
  street: {
    sun: [[330, 440], [330, 470]], add: {
      1.6: (p) => {
        p.cut(rr(-1060, -600, 390, 602), '#8E5630'); p.cut(rr(-1072, -618, 414, 24, 4), DARK, { holes: dots(row(-1050, -680, -606, 24), 3.6) }); mashrabiya(p, -990, -300, 190, 210); door(p, -930, 150, 230, TEA);
        // on the right the street goes on under an arch
        p.cut(P((q) => { q.rect(1486, -430, 250, 432); }), '#A46C3E'); const a = P((q) => arch(q, 1526, 1696, 2, -210, -330)); p.punch(a); p.line(a, '#2A1208', 5); p.cut(rr(1476, -452, 270, 26, 4), DARK, { holes: dots(row(1494, 1730, -439, 24), 3.4) }); lantern(p, 1611, -300, 0.62, [SAF, TEA, SAF]); thread(p, [1611, -352], [1611, -330]);
        p.cut(rr(1736, -640, 420, 642), '#935A32'); p.cut(rr(1724, -658, 444, 24, 4), DARK, { holes: dots(row(1744, 2150, -646, 24), 3.6) }); mashrabiya(p, 1800, -330, 200, 220); door(p, 1850, 160, 250, MAD);
      },
      0.75: (p) => {
        // a fruit barrow, jars by the wall
        p.cut(circ(-262, -44, 44), DARK, { holes: P((q) => { for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; almond(q, -262 + Math.cos(a) * 24, -44 + Math.sin(a) * 24, 26, 8, a); } }) }); p.cut(rr(-392, -96, 12, 96, 3), DARK); for (let i = 0; i < 9; i++) p.cut(circ(-392 + i * 25, -146 - 13 * (i % 2), 18), i % 3 ? SAF : MAD, { lw: 2.4 }); p.cut(pg([-420, -142], [-160, -142], [-178, -86], [-404, -86]), WOOD, { holes: dots(row(-390, -190, -114, 26), 4) }); p.line(LN([-164, -132], [-96, -152]), '#2A1208', 9);
        pot(p, 1250, 1.5, MUD); pot(p, 1322, 1.05, CLAY); plant(p, 1420, 1.2, TEA, 41);
      },
    },
    halos: [[1611, -300, 1.6, 230, WARM, 0.55, 'lamp']], live(h) { flock(h, 0.9, [[660, 1, -1, 1], [715, 0.95, 1, 2]]); },
    fore(p) { palmTop(p, -430, -930, 1.7, '#2E4424', 0, 4); leafyFore(p, 1540, 150, 1.3, 11); },
  },
  market: {
    da: 4.4, add: {
      1.7: (p) => {
        // rugs on a rail at one end, a potter's rack at the other
        for (const x of [-920, -512]) p.cut(rr(x, -600, 14, 600, 3), DARK); p.cut(rr(-940, -606, 460, 14, 4), DARK); hanging(p, -890, -590, 170, 420, IND, MAD); hanging(p, -700, -590, 160, 360, MAD, TEA);
        for (const x of [1590, 1900]) p.cut(rr(x, -560, 14, 560, 3), DARK); for (const [y, n, s] of [[-30, 4, 1.25], [-190, 5, 0.95], [-330, 5, 0.85], [-460, 4, 0.95]]) { p.cut(rr(1576, y, 352, 14, 3), WOOD); for (let i = 0; i < n; i++) shift(p, 1630 + (i * 250) / (n - 1), y, () => pot(p, 0, s * (0.85 + 0.25 * hash(i, 90 - y)), [MUD, CLAY, TEA, SAF, MUD][(i + n) % 5])); }
      },
      0.5: (p) => { sack(p, -200, 1, MAD); sack(p, -290, 1.1, SAF); sack(p, 1200, 1.05, '#7A8A3A'); sack(p, 1290, 0.95, MAD); },
    },
    live(h) { swing(h, -170, -1000, 150, 0.95, 1.4, 5, [SAF, TEA, SAF]); swing(h, -420, -1000, 100, 0.85, 1.4, 6); swing(h, 1190, -1000, 160, 0.95, 1.4, 7, [TEA, SAF, MAD]); swing(h, 1450, -1000, 105, 0.85, 1.4, 8); },
    halos: [swingHalo(-170, -1000, 150, 0.95, 1.4), swingHalo(-420, -1000, 100, 0.85, 1.4), swingHalo(1190, -1000, 160, 0.95, 1.4), swingHalo(1450, -1000, 105, 0.85, 1.4)],
    fore(p) { shift(p, -440, 60, () => sack(p, 0, 2.2, '#4A1A10')); p.cut(circ(1500, 40, 60), '#4A1A10'); p.cut(circ(1580, 20, 70), '#3A2412'); p.cut(rr(1420, 70, 300, 160, 6), '#3A2412'); },
  },
  road: {
    sun: [[1130, 470], [1010, 650]], add: {
      3: (p) => {
        // a mud village and its palms on one side, a walled inn on the other
        for (const [x, w, h, c] of [[-1000, 170, 170, MUD], [-850, 130, 230, '#9A5C34'], [-740, 190, 140, '#B07A48'], [-600, 120, 190, MUD]]) { p.cut(rr(x, -h, w, h + 2), c); for (let k = x; k < x + w - 10; k += 24) p.cut(rr(k, -h - 11, 12, 12), c, { lw: 1.8 }); const ho = P((q) => { for (let k = x + 24; k < x + w - 24; k += 46) arch(q, k, k + 16, -h + 66, -h + 46, -h + 34); }); p.punch(ho); p.lit(ho, WARM); }
        palm(p, -540, 300, 0.05, 11, 0.8); palm(p, -930, 330, -0.05, 12, 0.85);
        p.cut(rr(1640, -190, 420, 192), '#9A5C34'); for (let k = 1640; k < 2050; k += 28) p.cut(rr(k, -204, 15, 15), '#9A5C34', { lw: 1.8 }); p.cut(rr(1760, -260, 150, 262), MUD, { holes: dots(row(1776, 1896, -244, 20), 3) }); const g = P((q) => arch(q, 1796, 1874, 2, -130, -200)); p.punch(g); p.lit(g, WARM, 0.9); palm(p, 1990, 320, 0.04, 14, 0.85);
      },
      1.1: (p) => { rock(p, -470, 210, 92, 3); shrub(p, -210, 1.1, 5); shrub(p, 1190, 0.9, 7); rock(p, 1330, 260, 110, 8); shrub(p, 1300, 1.2, 9); },
    },
    fore(p) { leafyFore(p, -440, 170, 1.5, 6, '#3A3A1E'); leafyFore(p, 1540, 180, 1.4, 8, '#3A3A1E'); },
  },
  desert: {
    sun: [[1130, 450], [640, 660]], add: {
      4.4: (p) => { shift(p, -820, -60, () => { for (const x of [0, 170]) shift(p, x, 0, () => { p.cut(cr([-70, -84], [-46, -112], [-20, -118], [0, -152], [22, -120], [48, -108], [66, -92], [84, -120], [92, -160], [104, -168], [128, -160, 1], [126, -148], [108, -144], [104, -108], [86, -66], [52, -58], [-52, -56], [-72, -62]), CLAY); for (const l of [-56, -40, 42, 56]) p.cut(rr(l, -62, 8, 72, 3), CLAY); }); }, 0.9); },
      2.8: (p) => { palm(p, -640, 340, 0.06, 21, 0.95); palm(p, -730, 270, -0.08, 22, 0.8); },
      1.5: (p) => {
        // a hair tent with its ropes, open towards us
        for (const [a, b] of [[1130, 1250], [2010, 1880]]) thread(p, [a, 2], [b, -250]); p.cut(cr([1190, 4, 1], [1250, -250, 1], [1340, -286], [1430, -330, 1], [1560, -290], [1690, -340, 1], [1790, -292], [1880, -250, 1], [1950, 4, 1]), '#5A2E1E', { holes: P((q) => { for (let i = 0; i < 9; i++) diamond(q, 1300 + i * 66, -232, 7, 13); }) });
        for (const y of [-200, -176]) p.line(LN([1236, y], [1900, y]), y < -190 ? CREAM : MAD, 9, 0.85); const o = P((q) => { q.moveTo(1420, 2); q.lineTo(1452, -160); q.lineTo(1690, -160); q.lineTo(1722, 2); q.closePath(); }); p.punch(o); p.lit(o, '#ffb060', 0.5); p.line(o, '#2A1208', 5); p.cut(rr(1566, -166, 10, 168, 3), DARK); lantern(p, 1510, -112, 0.5); cushion(p, 1590, -46, 90, 44, MAD);
      },
      0.8: (p) => { shrub(p, -250, 1.1, 31); rock(p, -470, 170, 66, 12, '#8A5A34'); pot(p, 1210, 1.1, CLAY); pot(p, 1270, 0.8, MUD); },
    },
    halos: [[1510, -112, 1.5, 300, WARM, 0.6, 'lamp']],
    fore(p) { leafyFore(p, -440, 180, 1.3, 7, '#3A3A1E'); p.cut(P((q) => { q.moveTo(980, 700); q.bezierCurveTo(1180, 300, 1360, 170, 1900, 110); q.lineTo(1900, 700); q.closePath(); }), '#3E200E'); leafyFore(p, 1520, 150, 1.1, 5, '#3A3A1E'); },
  },
  mountain: {
    sun: [[760, 450], [760, 600]], add: {
      2.8: (p) => {
        p.cut(cr([-3300, 60, 1], [-2700, -330], [-2100, -300], [-1700, -190], [-1400, 60, 1]), CLAY); p.cut(cr([2300, 60, 1], [2700, -280], [3200, -340], [4000, 60, 1]), CLAY); for (const [x, y, s] of [[-560, -290, 1.1], [-660, -270, 0.8], [-900, -230, 1], [1160, -190, 1], [1290, -190, 0.8], [1500, -200, 1.1], [1700, -210, 0.9]]) for (let k = 0; k < 3; k++) p.cut(pg([x - 40 * s + k * 9 * s, y - k * 34 * s], [x + 40 * s - k * 9 * s, y - k * 34 * s], [x, y - 70 * s - k * 40 * s]), '#4A6234');
        // a stone hut on the shoulder of the mountain
        p.cut(rr(-430, -396, 128, 84, 3), '#9A6A44', { holes: P((q) => arch(q, -346, -322, -314, -346, -360)) }); p.cut(pg([-446, -396], [-286, -396], [-366, -452]), DARK); const w = rr(-408, -372, 26, 26, 2); p.punch(w); p.lit(w, WARM);
      },
    },
    replace: { 0.9: (p) => {
      p.cut(cr([1190, 6, 1], [1226, -120], [1204, -250], [1262, -400], [1250, -530], [1340, -690], [1470, -780], [1800, -900], [2400, -960], [2700, 6, 1]), '#5E3218', { holes: P((q) => { for (let i = 0; i < 16; i++) almond(q, 1290 + hash(i, 4) * 420, -60 - i * 42, 60 + 40 * hash(i, 5), 5, -1.1 + 0.4 * hash(i, 6)); }) });
      p.cut(cr([-1400, 6, 1], [-1180, -380], [-900, -430], [-640, -330], [-470, -210], [-330, -150], [-230, -50], [-190, 6, 1]), '#643820', { holes: P((q) => { for (let i = 0; i < 12; i++) almond(q, -780 + i * 48, -50 - 130 * hash(i, 9), 54, 5, 0.5 * hash(i, 2) - 0.5); }) });
      rock(p, 1010, 150, 60, 14, '#6A3E22'); rock(p, -120, 130, 52, 15, '#6A3E22'); shrub(p, 1170, 0.8, 16, '#4A5A2C'); shrub(p, -170, 0.9, 17, '#4A5A2C');
      // two goats on the rock
      for (const [x, y, s, d] of [[-420, -190, 1, 1], [-560, -262, 0.85, -1]]) shift(p, x, y, () => { for (const l of [-34, -24, 22, 32]) p.cut(rr(l, -34, 6, 38, 2), DARK, { lw: 1.6 }); p.cut(cr([-44, -58], [-20, -68], [24, -66], [40, -84], [54, -96], [74, -84], [66, -74], [52, -68], [42, -40], [20, -30], [-24, -30], [-42, -40]), '#C79A66', { lw: 2.4, holes: dots([[-14, -50, 2.6], [6, -50, 2.6]]) }); p.line(QN(52, -94, 44, -120, 26, -116), '#2A1208', 4.6); }, s * d);
    } },
    fore(p) { p.cut(cr([-700, 700, 1], [-600, 60], [-480, -50], [-360, 80], [-250, 330], [-150, 700, 1]), '#2E170B'); p.cut(cr([1330, 700, 1], [1430, 190], [1540, 60], [1700, 0], [1900, 700, 1]), '#2E170B'); },
  },
  garden: {
    da: 3, sun: [[540, 440], [540, 470]], add: {
      1.2: (p) => { for (const [x, c, s] of [[-560, MAD, 1], [1180, SAF, 1.1], [1270, MAD, 0.9]]) { shift(p, x, 0, () => { for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.26, L = (96 + 34 * hash(i, x)) * s, X = Math.cos(a) * L, Y = Math.sin(a) * L; p.line(QN(0, 0, X * 0.3, Y * 0.6, X, Y), '#3E5A2C', 4); p.cut(P((q) => rosette(q, X, Y, 17 * s, 6)), i % 2 ? c : CREAM, { lw: 1.8 }); } }); } },
      0.9: (p) => { fountain(p, -270); },
      0.8: (p) => {
        // a climbing arbour
        for (const x of [1350, 1600]) p.cut(rr(x, -520, 16, 522, 3), WOOD); for (const y of [-120, -210, -300, -390]) p.cut(rr(1366, y, 236, 8, 2), WOOD, { lw: 2 }); for (const x of [1424, 1484, 1544]) p.cut(rr(x, -500, 8, 500, 2), WOOD, { lw: 2 }); p.cut(rr(1318, -540, 330, 20, 5), WOOD); for (let i = 0; i < 6; i++) p.cut(rr(1334 + i * 56, -564, 16, 30, 3), WOOD, { lw: 2 });
        for (const [x, y, r, s] of [[1360, -540, 62, 1], [1460, -566, 70, 2], [1570, -548, 66, 3], [1624, -470, 50, 4], [1350, -440, 42, 5], [1610, -380, 40, 6]]) crown(p, x, y, r, '#4E7A34', s); for (let i = 0; i < 9; i++) p.cut(P((q) => rosette(q, 1340 + i * 34, -520 - 44 * hash(i, 6), 13, 6)), i % 2 ? MAD : CREAM, { lw: 1.6 }); thread(p, [1484, -500], [1484, -436]); lantern(p, 1484, -380, 0.8, [SAF, TEA, SAF]);
      },
    },
    halos: [[1484, -380, 0.8, 260, WARM, 0.6, 'lamp']],
    live(h) { h.at(0.9, (p) => jets(p, -270, h.tau)); },
    fore(p) { shift(p, -430, -930, () => { p.g.rotate(2.0); leafyFore(p, 0, 0, 1.7, 12); }); leafyFore(p, 1540, 150, 1.5, 15); leafyFore(p, -470, 210, 1.2, 19); },
  },
  shore: {
    sun: [[1130, 460], [1040, 650]], add: {
      6: (p) => { p.cut(cr([-3300, 4, 1], [-2600, -190], [-1900, -120], [-1500, 4, 1]), CLAY); if (!noTower) shift(p, -720, -106, () => { p.cut(cr([-30, 30, 1], [30, 30, 1], [18, -250, 1], [-18, -250, 1]), CREAM); for (const y of [-60, -150]) p.cut(rr(-24 + (y < -100 ? 3 : 0), y, 48 - (y < -100 ? 6 : 0), 34), MAD, { lw: 2 }); p.cut(rr(-26, -262, 52, 14, 3), DARK); const l = rr(-14, -300, 28, 38, 3); p.cut(l, mix(SAF, '#FFF0C8', 0.5)); p.lit(l, '#ffe0a0', 1); p.cut(cr([-22, -300, 1], [22, -300, 1], [0, -334, 1]), DARK); }); },
      0.5: (p) => {
        // a palm-leaf shelter on one side, a boat drawn up on the sand on the other
        for (const x of [-520, -230]) p.cut(rr(x, -350, 14, 352, 3), DARK); p.cut(rr(-500, -46, 250, 12, 3), WOOD); cushion(p, -480, -92, 100, 48, MAD); cushion(p, -370, -92, 100, 48, TEA); thread(p, [-372, -360], [-372, -300]); lantern(p, -372, -262, 0.6); p.cut(cr([-590, -330, 1], [-480, -400], [-375, -424, 1], [-270, -400], [-160, -330, 1], [-200, -322], [-375, -350], [-550, -322]), '#A8803E', { holes: P((q) => { for (let i = 0; i < 9; i++) almond(q, -540 + i * 41, -352 - 34 * Math.sin((i / 8) * Math.PI), 34, 4, -0.5 + i * 0.12); }) }); for (let i = 0; i < 15; i++) p.line(LN([-586 + i * 30, -330], [-590 + i * 30, -300 + 8 * (i % 2)]), '#7A5A28', 5);
        shift(p, 1370, 8, () => { p.g.rotate(-0.07); p.cut(cr([-190, -92, 1], [-150, -84], [120, -84], [214, -128, 1], [168, -30], [110, 0], [-110, 0], [-160, -34]), '#6A3A20', { holes: P((q) => { for (let i = 0; i < 7; i++) star(q, -120 + i * 42, -56, 10, 4.6); }) }); p.cut(cr([-190, -92, 1], [214, -128, 1], [206, -112], [116, -70], [-150, -70], [-184, -80]), SAF, { lw: 2.6 }); p.cut(rr(-14, -420, 12, 340, 3), DARK); p.cut(cr([4, -410, 1], [30, -330], [34, -220], [4, -120, 1]), CREAM); p.line(LN([-8, -416], [-184, -92]), '#2A1208', 3); p.line(LN([-8, -416], [208, -128]), '#2A1208', 3); }); crate(p, 1150, 0, 84, 54, '#7FA0A6');
      },
    },
    halos: [[-720, -386, 6, 330, '#ffdc98', 0.6, 'lamp'], [-372, -262, 0.5, 220, WARM, 0.55, 'lamp']],
    live(h) { h.at(4, (p) => { p.lw = 2; for (let i = 0; i < 5; i++) { const x = -700 + ((hash(i, 77) * 2600 + h.tau * (34 + 9 * i)) % 2700), y = -520 - 170 * hash(i, 78) + 12 * Math.sin(h.tau * 0.7 + i), f = Math.sin(h.tau * 4 + i * 2) * 12; p.line(P((q) => { q.moveTo(x - 34, y - f); q.quadraticCurveTo(x - 14, y - 14, x, y); q.quadraticCurveTo(x + 14, y - 14, x + 34, y - f); }), '#3A1A0A', 5, 0.7); } }); },
    fore(p) { palmTop(p, 1540, -900, 1.9, '#2E4424', 0, 9); leafyFore(p, -450, 190, 1.2, 7, '#3A3A1E'); },
  },
  rooftop: {
    sun: [[540, 440], [540, 460]], add: {
      1.2: (p) => {
        // a pigeon loft
        shift(p, 210, 0, () => { p.cut(cr([1250, 4, 1], [1450, 4, 1], [1436, -430, 1], [1264, -430, 1]), '#A46C3E'); const h = P((q) => { for (let j = 0; j < 4; j++) for (let i = 0; i < 3 - (j % 2); i++) arch(q, 1282 + i * 48 + (j % 2) * 24, 1306 + i * 48 + (j % 2) * 24, -270 - j * 42 + 30, -270 - j * 42 + 12, -270 - j * 42); }); p.punch(h); p.cut(pg([1240, -430], [1460, -430], [1350, -500]), DARK); for (const y of [-232, -400]) p.cut(rr(1252, y, 196, 10, 2), WOOD, { lw: 2 }); shift(p, 1290, -430, () => pigeon(p, 0, 1.1, 1, 0)); shift(p, 1410, -232, () => pigeon(p, 0, 1.1, -1, 0)); shift(p, 1300, -232, () => pigeon(p, 0, 1, 1, 0.5)); });
      },
      0.7: (p) => {
        lattice(p, -560, -470, 400, 380, 42, WOOD); for (const x of [-574, -168]) p.cut(rr(x, -500, 16, 502, 3), DARK); for (const [x, y, r, s] of [[-540, -480, 54, 1], [-450, -500, 60, 2], [-560, -390, 40, 3], [-350, -494, 48, 4]]) crown(p, x, y, r, '#4E7A34', s); p.cut(rr(-552, -66, 372, 68, 6), MAD, { holes: P((q) => { for (let x = -526; x < -190; x += 42) diamond(q, x, -32, 7, 13); }) }); cushion(p, -536, -170, 110, 100, TEA); cushion(p, -416, -170, 110, 100, SAF); cushion(p, -296, -170, 110, 100, IND); smallTable(p, -84, 110);
      },
      0.6: (p) => { p.cut(rr(1356, -560, 14, 562, 4), DARK); shift(p, -84, -122, () => lantern(p, 0, -40, 0.66)); },
    },
    halos: [[-84, -166, 0.6, 230, WARM, 0.6, 'lamp']], live(h) { washing(h, 0.6, 1056, 1363, -540, [[1092, 72, 150, CREAM], [1176, 60, 112, TEA], [1248, 78, 164, SAF]]); },
    fore(p) { plant2(p, -440); leafyFore(p, 1550, 170, 1.4, 13); },
  },
  classroom: {
    solid: 2.2, add: {
      2.2: (p) => { shelves(p, -760, 300, 560, 4, 7); shift(p, -610, -576, () => { p.cut(cr([-30, 0, 1], [30, 0, 1], [8, -18], [6, -30, 1], [-6, -30, 1], [-8, -18]), DARK); p.cut(circ(0, -72, 42), TEA, { holes: P((q) => { almond(q, -12, -84, 40, 7, 0.5); almond(q, 14, -58, 34, 6, 0.3); }) }); p.line(P((q) => q.arc(0, -72, 52, -1.1, 1.9)), BRASS, 6); });
        // the planets on a sheet, a door, bags on their hooks
        p.cut(rr(1140, -840, 210, 260, 4), WOOD); p.cut(rr(1154, -826, 182, 232, 2), '#33456E'); for (const r of [38, 64, 90]) p.line(circ(1245, -710, r), CREAM, 2.6, 0.7); for (const [a, r, k, c] of [[0.6, 38, 8, MAD], [2.6, 64, 11, SAF], [4.6, 90, 9, TEA], [5.6, 64, 6, CREAM]]) p.cut(circ(1245 + Math.cos(a) * r, -710 + Math.sin(a) * r, k), c, { lw: 1.6 }); p.cut(circ(1245, -710, 17), SAF, { lw: 2 });
        p.cut(rr(1120, -480, 300, 16, 4), WOOD); [[1160, MAD], [1250, TEA], [1340, SAF]].forEach(([x, c]) => { p.line(P((q) => { q.moveTo(x - 16, -414); q.quadraticCurveTo(x, -480, x + 16, -414); }), '#2A1208', 5); p.cut(rr(x - 32, -420, 64, 78, 14), c, { holes: P((q) => star(q, x, -380, 11, 5)) }); }); door(p, 1490, 210, 620, '#5A4630', false); },
    },
    beams: [[-360, -110, -780, 2.2, 230]],
    fore(p) { shift(p, -460, 60, () => { p.cut(rr(-160, 60, 340, 60, 6), '#3A2412'); p.cut(rr(-140, 0, 260, 62, 6), '#4A1A10'); p.cut(rr(-130, -52, 220, 54, 6), '#1C3A36'); }); },
  },
  majlis: {
    solid: 2.2, add: {
      0.35: (p) => {
        // the coffee hearth on one side, incense on the other
        p.cut(rr(-440, -74, 290, 76, 6), '#8A5230', { holes: P((q) => { for (let i = 0; i < 6; i++) star(q, -408 + i * 45, -36, 13, 6); }) }); p.cut(rr(-450, -88, 310, 18, 5), DARK); dallah(p, -384, -88, 0.95); dallah(p, -296, -88, 0.78); dallah(p, -222, -88, 0.62);
        smallTable(p, 1330, 140); shift(p, 1330, -126, () => { p.cut(pg([-26, 0], [26, 0], [14, -22], [-14, -22]), BRASS); p.cut(pg([-10, -22], [10, -22], [30, -56], [-30, -56]), BRASS, { holes: P((q) => star(q, 0, -42, 8, 3.6)) }); p.cut(rr(-34, -64, 68, 10, 3), DARK, { lw: 2 }); p.lit(rr(-24, -64, 48, 8), '#ff9a4a', 0.9); }); lampStand(p, 1450); lampStand(p, -520);
      },
    },
    live(h) { swing(h, -60, -1050, 120, 0.95, 1.6, 3, [TEA, SAF, TEA]); swing(h, 1140, -1050, 120, 0.95, 1.6, 4, [TEA, SAF, TEA]); h.at(0.35, (p) => smoke(p, 1330, -194, h.tau)); },
    floor(h) { h.tiles(8, 0.14); h.carpet(-80, 1160, 1.7, -1.2, MAD, IND); }, halos: [swingHalo(-60, -1050, 120, 0.95, 1.6), swingHalo(1140, -1050, 120, 0.95, 1.6), [1450, -430, 0.35, 260, WARM, 0.55, 'lamp'], [-520, -430, 0.35, 260, WARM, 0.55, 'lamp']],
    fore(p) { cushion(p, -620, 30, 300, 210, '#3A1610'); cushion(p, 1420, 40, 300, 210, '#1C3A36'); },
  },
  hospital: {
    solid: 2.2, add: {
      2.2: (p) => { p.cut(rr(-590, -660, 262, 664, 6), '#7A6A58'); p.cut(rr(-572, -642, 226, 646, 4), '#8FAA9E'); pane(p, -494, -560, 70, 150); p.cut(rr(-398, -320, 34, 12, 4), IRON, { lw: 2 }); p.cut(rr(-572, -120, 226, 60, 3), '#6E8A80', { lw: 2 }); p.cut(rr(-240, -760, 150, 190, 6), '#7A6A58'); p.cut(rr(-226, -746, 122, 162, 3), CREAM); for (const [a, c] of [[-0.5, TEA], [0.5, '#5E9A90']]) p.cut(cr([-165, -608, 1], [-165 + a * 60, -650], [-165 + a * 64, -710], [-165, -690]), c, { lw: 2 });
        win(p, 1330, 1600, -400, -860, { n: 1, square: 1, frame: '#7A6A58' }); p.cut(rr(1290, -330, 360, 16, 3), '#7A6A58'); for (const [x, c] of [[1330, TEA], [1400, CREAM], [1450, MAD], [1530, CREAM], [1590, TEA]]) p.cut(rr(x, -370 - (x % 3) * 8, 34, 42 + (x % 3) * 8, 5), c, { lw: 2 }); },
      0.3: (p) => {
        // a drip stand by the bed with the monitor on its arm, a chair for the visitor, a basin
        p.cut(rr(1012, -462, 146, 112, 10), '#5E6E62'); p.cut(rr(1024, -450, 122, 88, 5), '#1E3A34', { lw: 2.4 }); p.lit(rr(1024, -450, 122, 88, 5), '#3FA080', 0.3); p.cut(rr(1076, -350, 20, 20, 3), IRON, { lw: 2 });
        p.cut(rr(1148, -470, 9, 460, 3), IRON); p.line(QN(1152, -470, 1152, -500, 1184, -492), '#3A2A24', 6); p.line(QN(1152, -470, 1152, -500, 1120, -492), '#3A2A24', 6); p.cut(cr([1164, -486, 1], [1204, -486, 1], [1202, -400], [1184, -384, 1], [1166, -400]), '#CFE0D6', { holes: dots([[1184, -450, 4], [1184, -430, 3]]) }); p.line(P((q) => { q.moveTo(1184, -384); q.bezierCurveTo(1190, -300, 1120, -280, 1060, -210); }), '#3A2A24', 3, 0.7); p.cut(rr(1112, -14, 80, 12, 5), IRON);
        shift(p, 1360, 0, () => { p.cut(rr(-70, -118, 140, 20, 7), '#4E8F88'); p.cut(rr(52, -290, 20, 190, 8), '#4E8F88', { holes: dots([[62, -250, 3.4], [62, -220, 3.4]]) }); for (const x of [-62, 54]) p.cut(rr(x, -98, 11, 98, 3), IRON); });
        plant(p, -120, 1.2, '#8A7058', 43); p.cut(rr(-440, -150, 200, 26, 9), '#79ADA2'); for (const x of [-426, -264]) p.cut(rr(x, -124, 10, 124, 3), IRON); p.cut(rr(-440, -300, 200, 80, 10), '#79ADA2', { holes: P((q) => { for (let i = 0; i < 5; i++) diamond(q, -404 + i * 32, -260, 6, 12); }) }); for (const x of [-426, -264]) p.cut(rr(x, -230, 10, 90, 3), IRON);
      },
    },
    live(h) {
      // the line of the monitor runs, the drip falls, a slow fan of light sways in the curtain
      h.at(0.3, (p) => { const t = h.tau, x0 = 1034, w = 102; p.line(P((q) => { for (let i = 0; i <= 40; i++) { const u = i / 40, b = (((u * 2.2 - t * 0.55) % 1) + 1) % 1, y = -402 - (b < 0.08 ? 7 * Math.sin(b * 39) : b > 0.16 && b < 0.2 ? -9 : b >= 0.2 && b < 0.26 ? 34 * (1 - Math.abs(b - 0.23) / 0.03) : b > 0.38 && b < 0.5 ? 9 * Math.sin((b - 0.38) * 26) : 0); q[i ? 'lineTo' : 'moveTo'](x0 + u * w, y); } }), '#9BE8B4', 4); const k = (t * 0.9) % 1; if (k < 0.7) p.cut(circ(1184, -396 + 26 * k * k, 3), '#E8F6F0', { lw: 0, flat: 1 }); });
      h.at(2.2, (p) => { for (let i = 1; i < 9; i++) { const x = 762 + i * 48 + 5 * Math.sin(h.tau * 0.7 + i * 0.6); p.line(QN(762 + i * 48, -900, x + 4, -560, x, -222), '#1E4A46', 4, 0.22); } });
    },
    halos: [[1086, -400, 0.3, 190, '#8FE8B8', 0.3, 'pool', 0.8]],
    floor(h) { h.tiles(10, 0.16); }, beams: [[1350, 1580, -790, 2.2, -260]],
    fore(p) { for (let i = 0; i < 3; i++) p.cut(cr([-640 + i * 90, -1300, 1], [-540 + i * 90, -1300, 1], [-560 + i * 86, -500], [-550 + i * 84, 420, 1], [-640 + i * 84, 420, 1], [-626 + i * 86, -500]), '#2E5650'); leafyFore(p, 1550, 160, 1.4, 27); },
  },
  mosque_out: {
    da: 2.7, sun: [[10, 430], [10, 570]], halos: [[-310, -204, 0.9, 200, WARM, 0.55, 'lamp']], add: {
      5.6: (p) => { for (const x of [-900, 2250, 2600]) palm(p, x, 620, 0.05, x + 1700, 1.2); },
      0.9: (p) => {
        // a small fountain house in the court, a bench under the wall
        p.cut(rr(-440, -52, 260, 56, 4), '#A46C3E', { holes: P((q) => { for (let x = -410; x < -190; x += 40) star(q, x, -24, 11, 5); }) }); for (const x of [-420, -222]) p.cut(rr(x, -250, 24, 200, 3), '#A46C3E'); p.cut(pg([-450, -250], [-170, -250], [-182, -284], [-438, -284]), DARK, { holes: dots(row(-424, -196, -266, 20), 3.4) }); p.cut(cr([-400, -284, 1], [-396, -330], [-310, -392, 1], [-224, -330], [-220, -284, 1]), mix(CLAY, TEA, 0.62), { holes: P((q) => { for (let i = -2; i <= 2; i++) diamond(q, -310 + i * 32, -312, 5, 11); }) }); p.cut(cr([-352, -52, 1], [-268, -52, 1], [-256, -92], [-364, -92]), '#D0A878'); p.cut(rr(-315, -150, 10, 60, 3), BRASS, { lw: 2 }); lantern(p, -310, -204, 0.5);
        plant(p, 1250, 1.5, CLAY, 51); p.cut(rr(1330, -74, 220, 16, 4), '#B08A5E'); for (const x of [1350, 1506]) p.cut(rr(x, -58, 26, 60, 3), CLAY);
      },
    },
    live(h) { h.at(0.9, (p) => { for (const s of [-1, 1]) p.line(QN(-310 + s * 4, -148, -310 + s * 26, -150, -310 + s * 32, -94), '#DDEFF0', 4, 0.6 + 0.16 * Math.sin(h.tau * 6 + s)); }); flock(h, 0.7, [[1120, 1, -1, 1], [1178, 1.05, 1, 2], [-60, 1, 1, 3], [-110, 0.95, 1, 4], [1300, 1, -1, 5]]); },
    fore(p) { palmTop(p, 1550, -930, 1.8, '#2E4424', 0, 14); leafyFore(p, -460, 190, 1.3, 23); },
  },
  mosque_in: {
    solid: 2.8, da: 5, add: {
      1.2: (p) => { for (const x of [-660, 1620]) { p.cut(rr(x, -1500, 104, 1500), '#7A4424', { holes: P((q) => { for (let y = -90; y > -700; y -= 60) diamond(q, x + 52, y, 9, 20); }) }); p.cut(pg([x - 26, -820], [x + 130, -820], [x + 104, -740], [x, -740]), BRASS, { holes: P((q) => { for (const k of [16, 52, 88]) star(q, x + k, -782, 11, 5); }) }); p.cut(rr(x - 18, -52, 140, 54, 5), DARK); } },
    },
    floor(h) { h.carpet(-2400, 3600, 4.7, -1.2, '#9A2A1C', TEA, 8); }, live(h) { swing(h, -300, -1050, 170, 1.05, 1.9, 4, [TEA, SAF, TEA]); swing(h, 1360, -1050, 170, 1.05, 1.9, 5, [TEA, SAF, TEA]); }, halos: [swingHalo(-300, -1050, 170, 1.05, 1.9), swingHalo(1360, -1050, 170, 1.05, 1.9)], beams: [[-420, -170, -640, 2.8, 120], [1100, 1390, -640, 2.8, 120]],
    fore(p) { lanternBody(p, -330, -860, 1.7); p.line(LN([-330, -1200], [-330, -990]), '#2A1208', 5); },
  },
  void: {
// the rosette of the portrait would stand behind the head of whoever is in the middle, like a halo: here two half ones grow
    // from the curtains, a garland of small stars hangs between them, and the middle stays empty
    replace: { 3: (p) => { quiet(p, 0.06, () => {
      for (const x of [-780, 1860]) { const y = -430; for (const R of [660, 520]) p.line(P((q) => star(q, x, y, R, R * 0.86, 16)), '#5A2A12', 5, 0.5); p.cut(P((q) => rosette(q, x, y, 430, 16)), '#A8683A', { lw: 2 }); p.line(P((q) => star(q, x, y, 300, 126, 8)), '#5A2A12', 5, 0.6); for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; p.cut(P((q) => star(q, x + Math.cos(a) * 590, y + Math.sin(a) * 590, 28, 13)), '#A8683A', { lw: 2 }); } }
      const y = (x) => -930 + 170 * (1 - ((x - 540) / 760) ** 2); p.line(P((q) => { for (let x = -220; x <= 1300; x += 40) q[x > -220 ? 'lineTo' : 'moveTo'](x, y(x)); }), '#5A2A12', 3.4, 0.5); for (let i = 0; i < 13; i++) { const x = -160 + i * 116.7, d = i % 2 ? 40 : 74; p.line(LN([x, y(x)], [x, y(x) + d - 20]), '#5A2A12', 3, 0.5); p.cut(P((q) => star(q, x, y(x) + d, i % 2 ? 17 : 26, i % 2 ? 8 : 12)), '#A8683A', { lw: 2 }); } }); } },
    fore(p) { for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const x = 540 + s * (1150 - i * 62); p.cut(cr([x - 70, -1300, 1], [x + 70, -1300, 1], [x + 44, -500], [x + 58, 500, 1], [x - 58, 500, 1], [x - 44, -500]), ['#1E0D07', '#2A120A', '#3A180C'][i]); } },
  },
};
function shelfDoors(p, x, w, h, col) { p.cut(rr(x, -h, w, h - 14, 5), col); p.cut(rr(x - 14, -h - 18, w + 28, 26, 5), DARK, { holes: P((q) => { for (let k = x + 8; k < x + w; k += 34) star(q, k, -h - 5, 7, 3.2); }) }); for (const s of [0, 1]) { const a = x + 12 + s * (w / 2 - 2), b = w / 2 - 22; p.cut(rr(a, -h + 22, b, h - 62, 4), mix(col, '#1A0A04', 0.16), { lw: 2.4 }); lattice(p, a + 14, -h + 40, b - 28, h * 0.42, 36, mix(col, SAF, 0.15)); p.cut(rr(a + 14, -h * 0.44, b - 28, h * 0.32, 4), mix(col, '#1A0A04', 0.3), { lw: 2, holes: P((q) => rosette(q, a + b / 2, -h * 0.28, b * 0.26)) }); p.cut(circ(x + w / 2 + (s ? 14 : -14), -h * 0.48, 6), BRASS, { lw: 2 }); } for (const k of [x + 8, x + w - 30]) p.cut(rr(k, -16, 22, 16, 2), DARK); }
function lampStand(p, x) { p.cut(rr(x - 40, -12, 80, 12, 5), DARK); p.cut(rr(x - 5, -370, 10, 360), DARK); for (const y of [-120, -250]) p.cut(circ(x, y, 10), BRASS, { lw: 2 }); lantern(p, x, -412, 1.0, [SAF, MAD, SAF]); }
function plant2(p, x) { pot(p, x, 2.4, '#4A1A10'); shift(p, x, -170, () => leafyFore(p, 0, 0, 1.1, 21)); }

// puts the sides on the sets (called once, before any set is built)
let noTower = false;                                         // 'shore~' (scene variant {"old": true}): the beach without its lighthouse
export function dress(SETS) {
  for (const [name, W] of Object.entries(WIDE)) {
    const S = SETS[name], both = (a, b) => (a && b ? (h) => { h.save?.(); a(h); b(h); } : a || b);
    for (const [d, fn] of Object.entries(W.replace || {})) S.layers.find((l) => l.d === Number(d)).paint = fn;
    for (const [k, fn] of Object.entries(W.add || {})) { const d = Number(k), l = S.layers.find((q) => q.d === d); if (l) { const own = l.paint; l.paint = (p) => { p.g.save(); own(p); p.g.restore(); fn(p); }; } else S.layers.push({ d, u: Math.min(0.5, 0.03 + d * 0.1), paint: fn }); }
    S.layers.sort((a, b) => b.d - a.d); if (W.solid) S.layers.find((l) => l.d === W.solid).solid = true;
    S.live = both(S.live, W.live); if (W.floor) S.floor = W.floor; if (W.fore) S.fore = W.fore; if (W.da) S.ground = { ...S.ground, da: W.da, walk: S.ground.da }; if (W.sun) S.sun = W.sun; if (W.halos) S.halos = [...(S.halos || []), ...W.halos]; if (W.beams) S.beams = [...(S.beams || []), ...W.beams];
  }
  SETS['shore~'] = { ...SETS.shore, halos: SETS.shore.halos.filter((q) => q[0] !== -720), layers: SETS.shore.layers.map((l) => (l.d === 6 ? { ...l, paint(p) { noTower = true; l.paint(p); noTower = false; } } : l)) };
}
// (pieces that style_shadow_places.js uses too)
export { shift, pane, door, chest, plant, dallah, lantern, mashrabiya, shrub, sack };
