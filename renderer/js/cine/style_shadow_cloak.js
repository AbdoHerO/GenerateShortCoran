// shadow_play backend: the long cloak of a king, black with a wide gold border and stars, lined with purple. One cloth in every
// state: worn (from the shoulders down the back, its train on the ground), sliding off, a heap, lifted and held out in two hands.
// All of it in units of the 290 px figure, y = 0 on the ground, the train towards -x. t = time; nothing keeps state.
import { clamp, lerp, P, cr, crPath, dot, star } from './style_shadow_lib.js';

export const TRAIN = 215;                                                  // from the heels to the end of the train
export const HEAP = 92;                                                    // half the width of the heap
const BLACK = '#33232B', FOLD = '#7A5560', GOLD = '#E2A63A', LINING = '#7C3F78', INK = '#160A08';
const sm = (u) => { const x = clamp(u); return x * x * (3 - 2 * x); }, mid = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)], open = (...pts) => P((p) => crPath(p, pts, false));

// the border: gold laid along an edge, only on the inner side of the cloth; dark beads in it and a thin second line
function border(p, shape, edge, w = 9) {
  const g = p.g, l = open(...edge); g.save(); g.clip(shape); p.line(l, INK, 2 * w + 9); p.line(l, GOLD, 2 * w + 6.6); p.line(l, INK, 2 * w + 3.4); p.line(l, GOLD, 2 * w); g.save(); g.lineCap = 'round'; g.lineWidth = w * 0.42; g.setLineDash([0.01, 7.4]); g.strokeStyle = 'rgba(60,20,10,0.9)'; g.stroke(l); g.restore(); g.restore(); p.line(l, INK, 1.9);
}
const stars = (p, list) => p.cut(P((q) => { for (const [x, y, r] of list) star(q, x, y, r, r * 0.45, 8, x * 0.05); }), GOLD, { lw: 0, flat: 1 });

// ---------------------------------------------------------------- the heap: k = how high it already lies (0..1), at x
export function heap(p, x = 0, k = 1, w = 1) {
  if (k < 0.02) return; const g = p.g; g.save(); g.translate(x, 0); g.scale(w, k);
  p.cut(cr([-72, -4], [-62, -30], [-36, -46], [-6, -42], [20, -50], [52, -38], [74, -20], [82, -2], [30, 4], [-40, 4]), BLACK);
  for (const f of [[[-52, -10], [-44, -30], [-24, -41]], [[-26, -12], [-16, -32], [2, -39]], [[46, -14], [44, -30], [30, -44]]]) p.line(open(...f), FOLD, 2, 0.7);
  stars(p, [[-40, -26, 4.4], [-6, -30, 4.4], [60, -24, 3.6]]);
  // the lining where the cloth turned over, its border round the turn
  const turn = cr([4, -40], [22, -51], [48, -42], [66, -24], [60, -12], [36, -16], [16, -24]); p.cut(turn, LINING); p.line(open([24, -44], [34, -30], [52, -20]), INK, 1.6, 0.5); border(p, turn, [[4, -40], [16, -24], [36, -16], [60, -12]], 6);
  const left = cr([-90, 4], [-88, -10], [-66, -23], [-36, -21], [-12, -8], [-6, 5], [-40, 7], [-74, 7]); p.cut(left, BLACK); stars(p, [[-62, -8, 4.4]]); p.line(open([-70, -16], [-54, -2], [-30, 0]), FOLD, 2, 0.6); border(p, left, [[-38, -22], [-14, -9], [-6, 5], [-40, 7], [-74, 7], [-90, 4]], 6.5);
  const right = cr([-30, 6], [-22, -14], [2, -27], [34, -22], [64, -12], [88, -2], [92, 5], [58, 8], [6, 8.5]); p.cut(right, BLACK); p.line(open([-6, -20], [12, -6], [42, -4]), FOLD, 2, 0.7); p.line(open([22, -21], [38, -10], [64, -6]), FOLD, 2, 0.5); stars(p, [[8, -13, 4.6], [30, -14, 3.8], [-12, -4, 3.6]]); border(p, right, [[-24, -10], [-31, 6], [6, 8.5], [58, 8], [93, 5], [84, -5]], 7.4);
  g.restore();
}

// ---------------------------------------------------------------- worn. m = { u: 0 worn … 1 fallen, D: from the heels to the end of the train, taut 0..1, ph: phase of the ground, t }
// n = the nape. The same nineteen points are the worn, the taut and the fallen cloth: over the back, along the train, round its
// end and back along the hem to the front corner; between two states every point goes its own way.
const wideOf = (D) => clamp((D - 8) / (2 * HEAP), 1, 1.35);              // the heap reaches from his heels to where the train ends
const FALLEN = [[34, -32], [16, -46], [-2, -42], [-18, -46], [-34, -40], [-48, -30], [-60, -26], [-72, -20], [-82, -13], [-89, -4], [-90, 3], [-76, 7], [-44, 7.5], [-8, 7.5], [26, 8], [62, 7], [90, 4], [84, -10], [58, -26]];
function outline(m, n) {
  const { D, taut, u } = m, h = -n[1] / 222, w = wideOf(D), c = HEAP * w - D, wave = (x) => (1 - taut) * (3.2 * Math.sin((m.ph + x) / 17) + 1.6 * Math.sin((m.ph + x) / 7.3 + m.t * 0.9) + 1.1 * Math.sin(m.t * 1.4 + x / 21));
  const worn = [[n[0] - 1, n[1] - 4], [n[0] - 14, n[1] + 9], [n[0] - 23, n[1] + 45 * h], [n[0] - 31, n[1] + 92 * h], [n[0] - 45, -68 * h], [n[0] - 70, -44 * h], [-0.53 * D, -30], [-0.68 * D, -25], [-0.85 * D, -24], [-D, -17], [-D - 7, -4], [10 - D, 6], [-0.72 * D, 8.5], [-0.46 * D, 7], [-0.24 * D, 8.5], [-6, 7.5], [7, 3], [n[0] + 12, -100 * h], [n[0] + 10, n[1] + 3]];
  const pull = (k, lift) => [lerp(n[0] - 14, -D, k), lerp(n[1] + 9, -8, k) + lift], tight = [worn[0], worn[1], pull(0.14, 5), pull(0.3, 9), pull(0.46, 12), pull(0.6, 12), pull(0.72, 10), pull(0.82, 7), pull(0.91, 3), worn[9], worn[10], worn[11], [-0.74 * D, 5], [-0.5 * D, -3], [-0.26 * D, -9], [-9, -6], [3, -14], worn[17], worn[18]];
  // the shoulders let go: the cloth slips down along his back and piles up at his heels, and only then falls open
  return worn.map((o, i) => {
    const a = mid(o, tight[i], taut * (1 - u)), d = FALLEN[i], up = i < 6 || i > 16; if (!up && i < 9) a[1] -= Math.max(-2, wave(a[0]));
    return up ? [lerp(a[0] - (i < 6 ? 14 * Math.sin(Math.PI * clamp(u / 0.8)) : 0), d[0] * w + c, sm((u - 0.5) / 0.5)), lerp(a[1], d[1], clamp(u / 0.85) ** 1.5)] : [lerp(a[0], d[0] * w + c, sm(u * 1.2)), lerp(a[1], d[1], sm(u * 1.2))];
  });
}
export function train(p, m, n) {
  const o = outline(m, n), shape = cr(...o), k = 1 - sm((m.u - 0.25) / 0.4), g = p.g; p.cut(shape, BLACK);
  // the lining behind the legs, where the front edge falls open
  const l = [mid(o[18], o[1], 0.35), mid(o[17], o[3], 0.3), mid(o[16], o[4], 0.22), mid(o[15], o[14], 0.55)]; g.save(); g.clip(shape); p.cut(cr(o[18], ...l, [o[15][0] + 2, o[15][1] + 6], [o[16][0] + 8, o[16][1] + 6], [o[17][0] + 6, o[17][1]]), LINING, { lw: 1.6 }); g.restore();
  // folds: down the back, then along the train
  for (const [f, a] of [[0.22, 0.6], [0.46, 0.8], [0.7, 0.55]]) p.line(open(mid(o[1], o[18], f * 0.8), mid(o[3], l[1], f), mid(o[4], l[2], f), mid(o[5], o[14], f), mid(o[6], o[13], f), mid(o[7], o[12], f), mid(o[8], o[11], f)), FOLD, 2, a * k);
  stars(p, [[mid(o[2], l[0], 0.42), 3.6], [mid(o[3], l[1], 0.35), 4.2], [mid(o[4], l[2], 0.3), 4.6], [mid(o[4], l[2], 0.72), 3.6], [mid(o[5], o[14], 0.35), 5], [mid(o[6], o[13], 0.3), 4.6], [mid(o[7], o[12], 0.36), 4.4]].map(([q, r]) => [...q, r]));
  border(p, shape, [mid(o[6], o[7], 0.4), ...o.slice(7, 17)], 7.6);
  if (m.u > 0.2) { const w = wideOf(m.D); heap(p, HEAP * w - m.D, sm((m.u - 0.2) / 0.75), w); }
}
// the part that lies over the near shoulder, in front of the back; its front edge slides back and down with the rest. T = a point of the trunk
export function yoke(p, m, T) {
  const s = sm(m.u / 0.45); if (s > 0.98) return; const q = (x, y) => T(lerp(x, -25, s), y + 74 * s), front = [q(3, -103), q(10, -95), q(5, -78), q(-3, -52), q(-9, -24), q(-13, 8)], shape = cr(...front, q(-27, 10), q(-28, -30), q(-26, -70), q(-21, -96), q(-8, -104));
  p.cut(shape, BLACK, { lw: 0 }); p.line(open(q(3, -103), q(-8, -104), q(-21, -96)), INK, 1.9); border(p, shape, front, 4.6); stars(p, [[...q(-15, -78), 3.4], [...q(-18, -48), 3.8], [...q(-20, -16), 3.4]]);
  const c = q(9, -92); p.cut(P((k) => dot(k, c[0], c[1], 4.8)), GOLD, { lw: 1.6, holes: P((k) => dot(k, c[0], c[1], 1.7)) });
}

// ---------------------------------------------------------------- lifted: the cloth hangs from two hands at (x, y); what is too long for that height still lies on the ground at x0
export function drape(p, x, y, x0, k, t) {
  const L = 158, low = Math.min(3, y + L), rest = clamp((y + L - 3) / L), w = lerp(30, 44, k), sw = 2.6 * Math.sin(t * 1.3), foot = lerp(x0, x - 4, k), g = p.g; if (rest > 0.04) heap(p, foot, 0.25 + 0.7 * rest);
  const X = (u, v) => lerp(x - 10 + (u - 0.5) * w * 1.25, lerp(foot, x - 8, 0.75) + (u - 0.5) * w * 2.1 + sw, v), q = (u, v, d = 0) => [X(u, v), lerp(y, low, v) + d];
  const shape = cr(q(0, 0, 4), q(0.2, 0, -5), q(0.5, 0, -7), q(0.8, 0, -6), q(1, 0, 2), q(1.02, 0.4), q(0.98, 0.75), [...q(1, 1), 1], q(0.82, 1, 4), q(0.64, 1, -1), q(0.44, 1, 5), q(0.22, 1, -1), [...q(0, 1), 1], q(-0.03, 0.7), q(0.03, 0.35)); p.cut(shape, BLACK);
  // its inner side falls open towards the front
  g.save(); g.clip(shape); p.cut(cr(q(0.76, 0, -7), q(0.7, 0.3), q(0.74, 0.7), q(0.64, 1, -1), q(0.82, 1, 5), q(1.03, 1), q(0.99, 0.7), q(1.03, 0.35), q(1.02, 0, 0)), LINING, { lw: 1.7 }); g.restore();
  for (const [u, a] of [[0.16, 0.6], [0.36, 0.8], [0.56, 0.6]]) p.line(open(q(u, 0.04), q(u - 0.02, 0.4), q(u + 0.02, 0.8)), FOLD, 2, a);
  stars(p, [[...q(0.25, 0.22), 4.4], [...q(0.52, 0.34), 4], [...q(0.2, 0.5), 4.6], [...q(0.48, 0.62), 4.4], [...q(0.24, 0.76), 4]]); border(p, shape, [q(1, 1), q(0.82, 1, 4), q(0.64, 1, -1), q(0.44, 1, 5), q(0.22, 1, -1), q(0, 1)], 8); border(p, shape, [q(0, 1), q(-0.03, 0.7), q(0.03, 0.35), q(0, 0, 4)], 3.6);
}
