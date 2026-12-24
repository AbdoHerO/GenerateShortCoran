// shadow_play backend: jointed cut-leather puppets driven by the core's pose (290-unit figure, origin at the feet, facing right).
// FACELESS: the face is one plain oval of bare hide. Headwear and hijab stay outside it; no line, hole or band is ever cut in it.
import { TAU, clamp, lerp, P, cr, rr, dot, dots, row, almond, star, rosette, limb, ell, hull, mix, Pen, LN, QN, EDGE } from './style_shadow_lib.js';
import { train, yoke } from './style_shadow_cloak.js';
import { hands } from '../puppet.js';

const MAD = '#B8301C', TEA = '#17807A', SAF = '#E0982A', IND = '#36489A', CREAM = '#F1DFB6', BRN = '#6A3A1E';
const MEN = [
  { robe: MAD, legs: TEA, sash: SAF, trim: SAF, head: 'turban', hat: '#F0D9A4', stripe: MAD, skin: '#DD9C5C', long: 0, shoe: '#3A1A0A' },
  { robe: TEA, legs: '#0F5550', sash: null, trim: SAF, head: 'ghutra', hat: CREAM, stripe: '#2A1408', skin: '#C98650', long: 1, shoe: '#3A1A0A' },
  { robe: SAF, legs: BRN, sash: MAD, trim: IND, head: 'kufi', hat: IND, vest: IND, skin: '#E2A868', long: 0, shoe: '#2A1408' },
  { robe: IND, legs: '#22306A', sash: SAF, trim: SAF, head: 'ghutra', hat: '#D4644A', stripe: '#2A1408', skin: '#D19058', long: 1, shoe: '#2A1408' },
];
const ELD = ['#8A2E1C', '#1A5E58', '#96621C', '#2E3C7A'];
const WOM = [{ robe: '#4A2436', hat: '#8E3B48' }, { robe: '#173F42', hat: '#2F7772' }, { robe: '#262D5C', hat: '#5A66A8' }, { robe: '#4C3018', hat: '#A97A34' }];
const GIR = [{ robe: '#B24A44', hat: CREAM }, { robe: '#2E8C84', hat: '#F3D9C0' }, { robe: '#C98A2C', hat: '#E8E0C8' }, { robe: '#5262AC', hat: CREAM }];
const BOY = [{ robe: SAF, legs: '#5A3018', hat: '#F0E2BE' }, { robe: MAD, legs: '#3B3F66', hat: CREAM }, { robe: TEA, legs: '#5A3018', hat: SAF }, { robe: IND, legs: '#6A3A1E', hat: '#F0E2BE' }];
function lookOf(kind, look) {
  const i = (Math.max(1, look | 0) - 1) % 4;
  if (kind === 'woman' || kind === 'elder_woman') return { ...WOM[i], woman: 1, long: 1, skin: '#D79A62', trim: '#E6B45A', shoe: '#1E0E08', cane: kind === 'elder_woman', shawl: kind === 'elder_woman' ? mix(WOM[i].hat, '#EAD8B0', 0.5) : null };
  if (kind === 'girl') return { ...GIR[i], woman: 1, long: 1, skin: '#E0A66C', trim: SAF, shoe: '#3A1A0A', kid: 1 };
  if (kind === 'boy') return { ...BOY[i], trim: CREAM, head: 'kufi', skin: '#E0A66C', long: 0, shoe: '#3A1A0A', kid: 1 };
  if (kind === 'elder') return { robe: '#E4D0A0', legs: '#8A6A3E', trim: ELD[i], cloak: ELD[i], head: 'turban', hat: '#F6EBCB', stripe: '#D8C190', skin: '#CC8E58', long: 1, shoe: '#3A1A0A', cane: 1 };
  return MEN[i];
}

// ---------------------------------------------------------------- fixed parts (y down along the limb)
const HX = 18.5, HY = 22;
const Q = {
  upper: P((p) => limb(p, 46, 20, 16)), upperH: dots([[0, 14, 1.7], [0, 23, 1.7], [0, 32, 1.7]]),
  fore: P((p) => limb(p, 34, 15.5, 13)), cuff: rr(-7.6, 28, 15.2, 8.5, 2.5), cuffH: dots([[-4, 32.2, 1.1], [0, 32.2, 1.1], [4, 32.2, 1.1]]),
  bell: cr([-7.5, -3], [7.5, -3], [10, 18], [13, 36, 1], [0, 39], [-13, 36, 1], [-10, 18]), bellH: dots(row(-9, 9, 33.5, 4.5, 1.05)),
  fist: cr([-6, 34], [5.5, 33], [8.5, 40], [7.5, 48], [1, 52], [-6, 50], [-8.5, 42]),
  palm: cr([-5.5, 34], [5, 33], [7.4, 42], [7, 53], [3.5, 60], [-2.5, 60], [-6.5, 52], [-8, 42]),
  thumb: cr([5, 39], [11, 42], [13, 49], [10.5, 50.5], [6.5, 46.5]),
  finger: cr([-6, 34], [5.5, 33], [8, 40], [5.5, 47], [4, 48], [3.6, 64], [1.2, 67], [-1.2, 64], [-1.6, 49], [-7, 47], [-8.5, 41]),
  shin: P((p) => limb(p, 58, 17, 12.5)), shinH: dots([[0, 20, 1.5], [0, 30, 1.5], [0, 40, 1.3]]), band: rr(-7.5, 47, 15, 6.5, 2),
  shoe: cr([-9, -7], [6, -8], [16, -3], [25, -1], [32, -8, 1], [31, 1], [22, 4.5], [-6, 4.5], [-11, 0]),
  slip: cr([-8, -6], [6, -7], [19, -1], [23, 3.5], [-6, 4.5], [-10, 0]),
  // headwear, in head space (origin = centre of the face oval). Nothing enters the oval below its brow line.
  turban: cr([-20.5, -5], [-23, -18], [-14, -30], [3, -35], [19, -30], [25.5, -18], [22, -8.5], [10, -12], [-4, -12.5], [-14, -9]),
  tail: cr([-19, -10], [-28, -2], [-32, 16], [-29, 26], [-22, 20], [-20, 4]),
  ghutra: cr([20.5, -11], [15, -24], [0, -30], [-17, -23], [-26, -4], [-31, 24], [-34, 46, 1], [-20, 50], [-8, 44, 1], [-13, 22], [-15.5, 4], [-11, -9], [3, -14.5], [13, -13.5]),
  ghutraH: dots([[-24, 20, 1.3], [-25.5, 29, 1.3], [-19, 25, 1.3], [-20.5, 34, 1.3], [-27, 38, 1.3], [-15, 39, 1.3], [-21.5, 42, 1.3], [-20, 10, 1.2]]),
  kufi: cr([-19.6, -7], [-19.6, -20], [-11, -28.5], [3, -30], [15, -25], [20, -12, 1], [8, -14.5], [-7, -13.5]),
  kufiH: P((p) => { for (const [x, y] of [[-13, -17], [-4.5, -20], [4.5, -20.5], [12.5, -18]]) star(p, x, y, 2.7, 1.2, 6, 0); }),
  hood: cr([-3, -29], [13, -27], [23.5, -14], [25, 2], [21, 17], [14, 27], [-12, 28], [-26, 14], [-27.5, -4], [-19, -21]),
  hoodH: dots([[-20, -12, 1], [-22.5, -5, 1], [-23, 2.5, 1], [-22, 10, 1], [-18, 16.5, 1]]),
};
const faceW = P((p) => ell(p, 7.5, 0, 13.2, 17)), faceM = P((p) => ell(p, 2, 0, HX, HY));
const HANDS = { point: 'finger', stop: 'palm', wave_small: 'palm', wave_big: 'palm', open: 'palm', chest: 'palm', shrug: 'palm', celebrate: 'palm', push: 'palm', beckon: 'palm', clap: 'palm', give: 'palm', reach: 'palm', shake: 'palm', talk: 'palm', head_in_hands: 'palm', cradle: 'palm', help_up: 'palm', hold_hand: 'palm', hug: 'palm', wipe_tears: 'palm' };
const rot = (x, y, a) => { const c = Math.cos(a), s = Math.sin(a); return [x * c - y * s, x * s + y * c]; };

// flat = one tone, no cuts: the small passers-by far behind
export function drawPerson(g, a, drawHeld = null, flat = null) {
  if (a.lie > 0.001) return drawLying(g, a, drawHeld);
  const C = lookOf(a.kind, a.look), pen = new Pen(g); pen.lw = 1.7; let p = a.pose;
  if (C.cane && !a.two) { const w = clamp((0.62 - p.aFar) / 0.2) * clamp((1.1 - p.eFar) / 0.3); p = { ...p, aFar: lerp(p.aFar, 0.5 + 0.12 * Math.sin(p.aFar * 3), w), eFar: lerp(p.eFar, 0.5, w) }; }
  const F = (path, col, holes) => { if (flat) { g.fillStyle = flat; g.fill(path); } else pen.cut(path, col, { holes }); };
  const J = (paths, col) => { if (flat) { g.fillStyle = flat; paths.forEach((q) => g.fill(q)); } else pen.join(paths, col); };
  const Hl = (path) => { if (!flat) pen.punch(path); };
  const seg = (x0, y0, x1, y1, fn) => { g.save(); g.translate(x0, y0); g.rotate(Math.atan2(-(x1 - x0), y1 - y0)); fn(); g.restore(); };
  const pin = (x, y, r = 2.7) => { if (flat) return; g.fillStyle = EDGE; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.fillStyle = '#ffe9bd'; g.beginPath(); g.arc(x, y, r * 0.42, 0, TAU); g.fill(); };
  const drop = p.drop || 0, hipY = -124 - (p.bob || 0) + drop, lean = p.lean, sh = rot(0, -104, lean), sX = sh[0], sY = hipY + sh[1] + 8, H = hands(p);
  const dk = (c) => mix(c, '#160803', 0.24), T = (x, y) => { const q = rot(x, y, lean); return [q[0], hipY + q[1]]; };

  // ---- limbs
  const hand = HANDS[a.gesture] && !(a.held?.length && !a.two) ? HANDS[a.gesture] : 'fist';
  const arm = (near) => {
    const an = near ? p.aNear : p.aFar, x = sX + (near ? 4 : -4), y = sY + (near ? 0 : 2) - (p.shrug || 0) * 4, e = rot(0, 46, -an), ex = x + e[0], ey = y + e[1], h = near ? H.near : H.far, rc = near ? C.robe : dk(C.robe), sk = near ? C.skin : dk(C.skin);
    const mode = near || hand === 'palm' ? hand : 'fist';
    const sleeve = () => { if (C.woman) F(Q.bell, rc, Q.bellH); else { F(Q.fore, rc); F(Q.cuff, near ? C.trim : dk(C.trim), Q.cuffH); } };
    const palm = () => { if (mode === 'palm') F(Q.thumb, sk); F(Q[mode], sk); };
    seg(x, y, ex, ey, () => F(Q.upper, rc, Q.upperH));
    if (near && drawHeld) { if (C.woman) seg(ex, ey, h.x, h.y, sleeve); drawHeld(g, H); seg(ex, ey, h.x, h.y, () => { palm(); if (!C.woman) sleeve(); }); }
    else seg(ex, ey, h.x, h.y, () => { palm(); sleeve(); });
    pin(ex, ey); if (near) pin(x, y, 3.1);
  };
  const legAt = (th, kn, near) => { const hx = near ? 5 : -5, kx = hx + Math.sin(th) * 62, ky = hipY + Math.cos(th) * 62, sa = th - kn; return { kx, ky, ax: kx + Math.sin(sa) * 60, ay: ky + Math.cos(sa) * 60, sa, th, hx }; };
  const lF = legAt(p.tFar, p.kFar, false), lN = legAt(p.tNear, p.kNear, true);
  const leg = (l, near) => {
    const c = near ? C.legs || C.robe : dk(C.legs || C.robe);
    seg(l.kx, l.ky, l.ax, l.ay, () => { F(Q.shin, C.woman ? dk(C.robe) : c, C.long ? null : Q.shinH); if (!C.long) F(Q.band, near ? C.trim : dk(C.trim)); });
    g.save(); g.translate(l.ax, l.ay - 1); g.rotate(l.sa < -0.8 ? 1.15 : clamp(-l.sa * 0.45, -0.35, 0.4)); F(C.woman || C.long ? Q.slip : Q.shoe, near ? C.shoe : dk(C.shoe)); g.restore();
    if (!C.long) pin(l.kx, l.ky);
  };

  // ---- cane: planted in front of the far hand; it lifts with the hand
  if (C.cane) { const h = H.far, L = 112, up = -h.y, dx = up < L ? Math.sqrt(L * L - up * up) : 14, len = up < L ? up : 111, x1 = h.x + Math.min(dx, 46), y1 = h.y + len;
    const cane = P((q) => { q.moveTo(x1, y1); q.lineTo(h.x, h.y - 6); q.quadraticCurveTo(h.x - 3, h.y - 16, h.x - 13, h.y - 12); });
    if (flat) pen.line(cane, flat, 5); else { pen.line(cane, EDGE, 6.8); pen.line(cane, '#9A6430', 3.4); } }
  // a long cloak hangs behind everything. Its end may be held on the ground: then it stays there while the figure turns (kx)
  const M = flat ? null : a.mantle; if (M) { const n = T(-8, -99); g.save(); g.scale(M.kx, 1); train(pen, M, [n[0] / M.kx, n[1]]); g.restore(); }
  arm(false);
  leg(lF, false); leg(lN, true);

  // ---- robe: hide stretched over hips and knees (and down to the ankles for a long robe), one piece with the torso
  const tor = [[-9, -100], [5, -101], [16, -94], [20.5, -74], [18.5, -42], [18, -12], [19, 6], [-19, 6], [-18.5, -22], [-20.5, -56], [-21, -80], [-17.5, -94]];
  const torso = (gw = 0, dx = 0) => cr(...tor.map(([x, y]) => T(x + Math.sign(x) * gw + dx, y - (y < -90 ? gw * 0.4 : 0))));
  const ext = C.long ? 0 : 9, KN = [lN.kx + Math.sin(lN.th) * ext, lN.ky + Math.cos(lN.th) * ext], KF = [lF.kx + Math.sin(lF.th) * ext, lF.ky + Math.cos(lF.th) * ext];
  const an = (l, u) => [lerp(l.kx, l.ax, u), lerp(l.ky, l.ay, u)], rA = C.woman ? 17 : 14.5, aN = an(lN, C.woman ? 0.86 : 0.8), aF = an(lF, C.woman ? 0.86 : 0.8);
  const body = (gw = 0, dx = 0) => [torso(gw, dx), hull([[dx, hipY, 19.5 + gw], [KN[0] + dx, KN[1], 15 + gw], [KF[0] + dx, KF[1], 15 + gw]]), ...(C.long ? [hull([[KN[0] + dx, KN[1], 14.8 + gw], [KF[0] + dx, KF[1], 14.8 + gw], [aN[0] + dx, aN[1], rA + gw], [aF[0] + dx, aF[1], rA + gw]])] : [])];
  if (C.cloak) J(body(5.5, -5), C.cloak);
  J(body(), C.robe);
  if (!flat) {
    // the hem: a punched border between the two hem ends, along the way the cloth hangs
    const [b0, b1] = C.long ? (aN[0] > aF[0] ? [aF, aN] : [aN, aF]) : KN[0] > KF[0] ? [KF, KN] : [KN, KF], sit = clamp(drop / 50), hr = C.long ? rA : 15, vx = C.long ? 1 : 1 - sit, vy = C.long ? 0 : sit;
    const e0 = [b0[0] - vx * (hr - 3.5), b0[1] - vy * (hr - 3)], e1 = [b1[0] + vx * (hr - 3.5), b1[1] + vy * (hr - 3)], n = Math.max(5, Math.round(Math.hypot(e1[0] - e0[0], e1[1] - e0[1]) / 5.6)), ox = vy * 6, oy = vx * 5.5, dl = [];
    for (let i = 0; i <= n; i++) { const u = i / n, x = lerp(e0[0], e1[0], u) + ox, y = lerp(e0[1], e1[1], u) + oy; dl.push([x, y - (C.long ? 0 : 0) , 1.35]); if (C.woman && i < n) dl.push([x + vx * 2.8, y - 5.4 * vx, 0.85]); }
    Hl(dots(dl));
    if (C.woman) { for (let i = 0; i < 4; i++) { const q = T(9.5 + i * 0.7, -30 - i * 13); dl.length = 0; Hl(P((r) => almond(r, q[0], q[1], 7.5, 1.5, Math.PI / 2 + lean))); } }
    else {
      if (C.vest) pen.cut(cr(T(-19, -92), T(-6, -99), T(2, -92), T(6, -60), T(7, -26, 1), T(-19.5, -24), T(-21.5, -58)), C.vest, { holes: P((q) => { for (const y of [-78, -62, -46]) { const c = T(-8, y); star(q, c[0], c[1], 4.2, 1.9, 8, lean); } }) });
      const q = T(3, -72); if (!C.vest && !C.cloak) Hl(P((r) => rosette(r, q[0], q[1], 10.5))); Hl(dots([-54, -46, -38, -30].map((y) => [...T(C.vest ? 12 : 3, y), 1.35])));
      if (C.cloak) { pen.cut(cr(T(-20, -96), T(-4, -102), T(7, -97), T(4, -60), T(1, -16), T(-24, -14), T(-26, -60)), C.cloak, { holes: dots([-84, -72, -60, -48, -36, -24].map((y) => [...T(y > -60 ? -2 : 0, y), 1.2])) }); }
      if (C.long && !C.cloak) { const w = [T(17, -80), T(16, -20)]; pen.line(LN(w[0], w[1], [Math.max(KN[0], KF[0]) + 10, Math.max(KN[1], KF[1]) - 4]), C.trim, 2.6, 0.95); }
      if (C.sash) pen.cut(cr(T(-19.5, -17), T(0, -15), T(19.5, -18), T(20.5, -4), T(0, -1), T(-20, -3)), C.sash, { holes: dots([-13, -6.5, 0, 6.5, 13].map((x) => [...T(x, -9.5), 1.2])) });
    }
  }

  if (M) yoke(pen, M, T);

  // ---- neck, head, headwear (a raised near arm passes behind the head: the face stays bare)
  const raised = p.aNear > 1.9 && p.eNear < 1.3; if (raised) arm(true);
  const ha = lean + p.head, hk = C.kid ? 1.2 : 1, hc = rot(0, -(9 + HY * hk), ha), hx = sX + hc[0] + 2, hy = sY - 1 + hc[1] + (p.nod || 0) * 10;
  if (C.woman) {
    const cape = cr(T(-24, -76), T(-19, -97), T(-6, -108), T(9, -106), T(19, -95), T(23, -76), T(12, -66), T(-4, -63), T(-17, -67));
    g.save(); g.translate(hx, hy); g.rotate(ha * 0.75); g.scale(hk, hk); const m = g.getTransform(); g.restore();
    if (flat) { g.fillStyle = flat; g.fill(cape); g.save(); g.setTransform(m); g.fill(Q.hood); g.restore(); }
    else {
      const el = (c) => { g.strokeStyle = EDGE; g.lineWidth = 3.4; g.lineJoin = 'round'; g.stroke(c); };
      if (C.shawl) pen.cut(cr(T(-27, -48), T(-23, -96), T(-6, -106), T(10, -104), T(21, -94), T(26, -52), T(12, -42), T(-10, -40)), C.shawl, { holes: dots([[-20, -50], [-13, -46.5], [-5, -45], [3, -45], [11, -47], [19, -52]].map(([x, y]) => [...T(x, y), 1.2])) });
      el(cape); g.save(); g.setTransform(m); el(Q.hood); g.restore(); pen.cut(cape, C.hat, { lw: 0, holes: dots([[-19, -75], [-13, -71.5], [-6, -69], [1, -68.5], [8, -70.5], [15, -74]].map(([x, y]) => [...T(x, y), 1.05])) });
      g.save(); g.setTransform(m); pen.cut(Q.hood, C.hat, { lw: 0, holes: Q.hoodH }); pen.cut(faceW, C.skin, { flat: 1, lw: 1.4 }); g.restore();
    }
  } else {
    seg(sX + 1, sY + 2, hx - 1, hy + 8, () => F(rr(-7, -4, 14, 26, 4), C.skin));
    g.save(); g.translate(hx, hy); g.rotate(ha * 0.75); g.scale(hk, hk);
    if (C.head === 'turban') F(Q.tail, C.hat);
    if (flat) { g.fillStyle = flat; g.fill(faceM); } else pen.cut(faceM, C.skin, { flat: 1 });
    if (C.head === 'turban') { F(Q.turban, C.hat); if (!flat) for (let k = 0; k < 3; k++) pen.line(QN(-19.5, -13 - 5.2 * k, 4, -20 - 6.2 * k, 22 - 2 * k, -14 - 5.6 * k), C.stripe, 2.4, 0.85); }
    else if (C.head === 'ghutra') { F(Q.ghutra, C.hat, Q.ghutraH); if (!flat) { pen.line(QN(-22, -11, -2, -24.5, 19.5, -15.5), C.stripe, 3); pen.line(QN(-20, -15.5, -2, -28, 17.5, -19.5), C.stripe, 2.6); } }
    else F(Q.kufi, C.hat, Q.kufiH);
    g.restore();
  }
  if (!raised) arm(true);
}
// screen anchors for the control rods, in figure units
export function rodPoints(a) { const p = a.pose, h = hands(p), sh = rot(0, -104, p.lean); return { hand: h.near, back: { x: sh[0] - 14, y: -124 - (p.bob || 0) + (p.drop || 0) + sh[1] + 34 } }; }
// Lying on the back, the head on the pillow (behind, at -x), a blanket up to the chest. a.bed = [height of the bed, colour of the
// blanket] in figure units. Between standing (or sitting) and lying the whole figure tilts about its hips and the blanket comes up.
const smooth = (u) => u * u * (3 - 2 * u);
function drawLying(g, a, drawHeld) {
  const u = smooth(clamp(a.lie)), p = a.pose, L = (k, to) => lerp(p[k] || 0, to, u), [top, col] = a.bed || [a.seatH || 60, CREAM], breath = (p.bob || 0) * 0.5, hip = lerp(124 + (p.bob || 0) - (p.drop || 0), top + 19, u), still = a.gesture ? 0 : u;
  const q = { ...p, bob: 0, drop: 0, lean: L('lean', 0), head: L('head', 0.2), tNear: L('tNear', 0.35), kNear: L('kNear', 0.65), tFar: L('tFar', 0.12), kFar: L('kFar', 0.25), aNear: lerp(p.aNear, 0.12, still), eNear: lerp(p.eNear, 0.3, still), aFar: lerp(p.aFar, 0.05, still), eFar: lerp(p.eFar, 0.2, still) };
  g.save(); g.translate(29 * u, -hip); g.rotate((-Math.PI / 2) * u); g.translate(0, 124); drawPerson(g, { ...a, lie: 0, pose: q, two: a.two || u > 0.3 }, drawHeld); g.restore();
  const c = smooth(clamp((a.lie - 0.5) / 0.5)); if (c < 0.01) return;
  // the blanket: over the chest, the knees, the feet, and down the side of the bed; its border is turned back
  const pen = new Pen(g), y = -top - 19, x0 = lerp(136, -44, c), X = (x) => Math.max(x, x0), b = breath; pen.lw = 1.9;
  pen.cut(cr([x0, y - 21 - b, 1], [X(-14), y - 25 - b], [X(22), y - 27], [X(62), y - 43], [X(96), y - 36], [X(126), y - 40], [153, y - 33], [161, y + 2], [157, -top + 26, 1], [X(94), -top + 31], [X(46), -top + 27], [X(0), -top + 31], [x0 - 3, -top + 27, 1]), col, { holes: P((r) => { for (let x = X(-14); x < 146; x += 22) { star(r, x, -top - 2, 5.6, 2.6); dot(r, x + 11, -top + 17, 1.5); } }) });
  for (const [x, k] of [[58, -7], [112, 5]]) if (x > x0 + 8) pen.line(QN(x, y - 34, x + k, y - 6, x + k * 1.6, -top + 20), EDGE, 1.6, 0.4);
  pen.cut(cr([x0 - 7, y - 22 - b, 1], [x0 + 9, y - 24 - b, 1], [x0 + 11, y], [x0 + 8, -top + 28, 1], [x0 - 9, -top + 28, 1], [x0 - 8, y]), mix(CREAM, col, 0.12), { holes: dots(row(-top - 34, -top + 18, 0, 9).map(([v]) => [x0 + 1, v, 1.2])) });
}
