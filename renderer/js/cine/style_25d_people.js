// cinematic_25d backend: one parametric painted person driven by the pose of puppet.js (units: a 290 unit tall figure,
// feet at the origin, facing right, up = -y). Robe with folds, cloth sleeves, mitten hands, headwear per look.
// FACELESS: the face is one plain, evenly shaded oval. Headwear stays on the head: no line, band or shadow crosses it.
import { TAU, clamp, lerp, lt, dk, rgba, mulc, smooth, line } from './style_25d_paint.js';
import { BONE, hands } from '../puppet.js';
const SK = ['#c08a62', '#a87350', '#cf9d74', '#b57f5a'];
const WEAR = {
  man: [{ robe: '#e8dcc4', head: 'ghutra', hc: '#f3ecdc', agal: '#221c20' }, { robe: '#47758a', head: 'cap', hc: '#efe5cf', vest: '#26333f' }, { robe: '#d8c39c', head: 'turban', hc: '#efe0bf', bisht: '#6b4028', trim: '#d9ae54' }, { robe: '#7f8a5c', head: 'ghutra', hc: '#c4604c', agal: '#221c20' }],
  elder: [{ robe: '#d9d0bd', head: 'turban', hc: '#f4eedf', shawl: '#7c8a86' }, { robe: '#8d8f9c', head: 'turban', hc: '#f1e9d8', shawl: '#c9bda4' }, { robe: '#e4d6b8', head: 'turban', hc: '#f4eedf', bisht: '#574436', trim: '#c9a35a' }, { robe: '#a2805c', head: 'cap', hc: '#f4eedf', shawl: '#e0d4bc' }],
  boy: [{ robe: '#e9dcc0', head: 'hair', hc: '#33251e', vest: '#a8573a' }, { robe: '#5b98b0', head: 'cap', hc: '#f4ead4' }, { robe: '#d9964a', head: 'hair', hc: '#2c211d' }, { robe: '#7ba067', head: 'cap', hc: '#f4ead4' }],
  woman: [{ robe: '#54426a', hc: '#d8cde6' }, { robe: '#23595a', hc: '#efe6c6' }, { robe: '#74353f', hc: '#f0e4d6' }, { robe: '#33446e', hc: '#a9c6cc' }],
  elder_woman: [{ robe: '#4c4a5c', hc: '#dcd3c6', shawl: '#8d7a8e' }, { robe: '#5a4a44', hc: '#ddd4c2', shawl: '#a08a70' }, { robe: '#3c4f52', hc: '#cfd2c8', shawl: '#7f9290' }, { robe: '#5b3f48', hc: '#e3d6cc', shawl: '#a57c78' }],
  girl: [{ robe: '#a9749f', hc: '#f3dfe2' }, { robe: '#4b978c', hc: '#f6e6c4' }, { robe: '#c27248', hc: '#f4e6d2' }, { robe: '#5f78b0', hc: '#f3ead8' }] };
const mix3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
// light across a shape: Lt.l and Lt.r = what the left and right edges receive, Lt.m the middle, Lt.s the shadow core
export function shade(x, ax, ay, bx, by, col, L, soft = 0) {
  const g = x.createLinearGradient(ax, ay, bx, by), s = soft ? mix3(L.s, L.m, soft) : L.s, q = (c) => mulc(col, c);
  g.addColorStop(0, q(L.l)); g.addColorStop(0.3, q(mix3(L.l, L.m, 0.62))); g.addColorStop(0.62, q(s)); g.addColorStop(0.86, q(mix3(s, L.r, 0.5))); g.addColorStop(1, q(L.r)); return g;
}
const rot = (x, y, a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
const P2 = (p, q, t) => [lerp(p[0], q[0], t), lerp(p[1], q[1], t)];
// folds: tapered strokes of shadow, pointed where the cloth is smooth. open = widest at the far end (a hem), else a lens
function creases(x, path, ls, w, a = 0.24, col = '#140a14', open = false) {
  x.save(); x.clip(path); for (const [p, c, q] of ls) { const dx = q[0] - p[0], dy = q[1] - p[1], n = Math.hypot(dx, dy) || 1, nx = -dy / n, ny = dx / n; for (const [k, o] of [[1.7, 0.45], [0.8, 0.75]]) { const h = w * k; x.fillStyle = rgba(col, a * o); x.beginPath(); x.moveTo(...p); x.quadraticCurveTo(c[0] + nx * h * (open ? 0.4 : 1), c[1] + ny * h * (open ? 0.4 : 1), q[0] + (open ? nx * h * 0.8 : 0), q[1] + (open ? ny * h * 0.8 : 0)); if (open) x.lineTo(q[0] - nx * h * 0.8, q[1] - ny * h * 0.8); x.quadraticCurveTo(c[0] - nx * h * (open ? 0.4 : 1), c[1] - ny * h * (open ? 0.4 : 1), ...p); x.fill(); } } x.restore();
}

// a cloth sleeve shoulder -> elbow -> wrist, no joints; w = half widths
function sleeve(x, S, E, T, w, col, L, dim = 0) {
  const nr = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [-dy / l, dx / l]; }, n0 = nr(S, E), n2 = nr(E, T); let nE = [n0[0] + n2[0], n0[1] + n2[1]]; const nl = Math.hypot(...nE);
  nE = nl < 0.25 ? n0 : [nE[0] / nl, nE[1] / nl]; const Q = (p, n, k) => [p[0] + n[0] * k, p[1] + n[1] * k], d = [E[0] - S[0], E[1] - S[1]], p = new Path2D(), M = P2(S, E, 0.5);
  const seg = (a, b, n, u, v, c = 1) => { const m = P2(a, b, 0.5), q = [Q(a, n, u), Q(m, n, ((u + v) / 2) * c), Q(b, n, v), Q(b, n, -v), Q(m, n, (-(u + v) / 2) * c), Q(a, n, -u)]; p.moveTo(...q[0]); p.quadraticCurveTo(...q[1], ...q[2]); p.lineTo(...q[3]); p.quadraticCurveTo(...q[4], ...q[5]); p.closePath(); }; // a -> +n -> b -> -n is always the same turn
  seg(S, E, n0, w[0], w[1], 1.06); seg(E, T, n2, w[1], w[2], 1.05); for (const [c, r] of [[S, w[0]], [E, w[1]]]) { p.moveTo(c[0] + r, c[1]); p.arc(c[0], c[1], r, 0, TAU, true); }
  const ax = [T[0] - S[0] + d[0] * 0.5, T[1] - S[1] + d[1] * 0.5], al = Math.hypot(...ax) || 1; let nn = [-ax[1] / al, ax[0] / al]; if (nn[0] > 0 || (Math.abs(nn[0]) < 0.2 && nn[1] > 0)) nn = [-nn[0], -nn[1]];      // from the left or the top edge
  const m = [(S[0] + 2 * E[0] + T[0]) / 4, (S[1] + 2 * E[1] + T[1]) / 4], ww = w[0] * 1.25, c = dim ? dk(col, dim) : col; x.fillStyle = shade(x, m[0] + nn[0] * ww, m[1] + nn[1] * ww, m[0] - nn[0] * ww, m[1] - nn[1] * ww, c, L, 0.35); x.fill(p);
  const inner = n0[0] * n2[1] - n0[1] * n2[0] >= 0 ? -1 : 1, cr = []; for (let i = 0; i < 3; i++) { const o = P2(E, i < 2 ? S : T, 0.06 + i * 0.09); cr.push([Q(o, nE, inner * w[1]), Q(P2(o, E, 0.4), nE, inner * w[1] * 0.4), Q(o, nE, -inner * w[1] * 0.1)]); }
  cr.push([Q(P2(S, E, 0.1), n0, -w[0] * 0.3), Q(P2(S, E, 0.5), n0, -w[0] * 0.05), Q(P2(S, E, 0.9), n0, -w[1] * 0.35)]); creases(x, p, cr, 1.5, 0.22);
  const c0 = P2(T, E, 0.1); x.save(); x.clip(p); line(x, [Q(c0, n2, w[2] * 1.2), Q(c0, n2, -w[2] * 1.2)], '#140a14', 1.6, 0.28); x.restore(); return p;
}
function mitten(x, E, T, L, skin, grip, s = 1) {
  const a = Math.atan2(T[1] - E[1], T[0] - E[0]); x.save(); x.translate(T[0], T[1]); x.rotate(a); x.scale(s, s); const p = new Path2D();
  if (grip) { p.ellipse(4.5, 0, 8, 7.4, 0, 0, TAU); } else { p.moveTo(-3, -5); p.bezierCurveTo(6, -6.6, 14, -4.4, 14.6, 0.4); p.bezierCurveTo(14, 5, 6, 6.4, -3, 5); p.closePath(); p.ellipse(4.6, -5, 4.6, 2.5, -0.5, 0, TAU); }
  x.fillStyle = mulc(skin, mix3(L.m, L.l, 0.35)); x.fill(p); const g = x.createLinearGradient(0, -7, 0, 8); g.addColorStop(0, 'rgba(255,235,210,0.16)'); g.addColorStop(1, 'rgba(20,8,10,0.24)'); x.fillStyle = g; x.fill(p); x.restore();
}
function headwear(x, kind, w, L, t) {
  const sh = (p, c, a = -24, b = 20) => { x.fillStyle = shade(x, a, 0, b, 4, c, L, 0.2); x.fill(p); };
  if (kind === 'hair') { const p = new Path2D(); p.moveTo(15, -13); p.bezierCurveTo(14, -27, -6, -31, -17, -21); p.bezierCurveTo(-27, -11, -26, 9, -15, 18); p.bezierCurveTo(-7, 20, -10, 9, -9.5, 3); p.bezierCurveTo(-9, -4, -5, -6, -1, -9); p.bezierCurveTo(4, -12, 9, -11, 15, -13); p.closePath(); sh(p, w.hc); creases(x, p, [[[10, -19], [-6, -26], [-18, -8]], [[4, -14], [-10, -18], [-17, 2]]], 1.4, 0.18, '#ffe9cc'); return; }
  if (kind === 'cap') { const h = new Path2D(); h.moveTo(-3, -13); h.bezierCurveTo(-26, -18, -28, 8, -15, 18.5); h.bezierCurveTo(-7, 20, -10, 10, -9.5, 4); h.bezierCurveTo(-9, -3, -4, -5, -3, -13); h.closePath(); sh(h, '#33261f'); const p = new Path2D(); p.moveTo(16, -12); p.bezierCurveTo(16, -27, 4, -29, -4, -28.5); p.bezierCurveTo(-18, -28, -23, -18, -21.5, -7); p.bezierCurveTo(-10, -11.5, 4, -9.5, 16, -12); p.closePath(); sh(p, w.hc); creases(x, p, [[[14, -17], [-3, -15.5], [-21, -13]]], 1.6, 0.25); return; }
  if (kind === 'turban') {
    const tail = smooth([[-19, -3], [-12, 2], [-15, 22 + t], [-22, 30 + t * 1.6], [-24, 14]]); sh(tail, dk(w.hc, 0.12), -26, -10); const p = new Path2D(); p.moveTo(17, -10); p.bezierCurveTo(22, -26, 8, -35, -7, -32); p.bezierCurveTo(-23, -29, -28, -14, -22, 1); p.bezierCurveTo(-18, 5, -13, 2, -11, -3); p.bezierCurveTo(-5, -11, 6, -9, 17, -10); p.closePath(); sh(p, w.hc, -26, 22);
    creases(x, p, [[[18, -15], [0, -20], [-22, -4]], [[17, -21], [-3, -28], [-25, -10]], [[8, -31], [-8, -30], [-24, -18]], [[14, -27], [0, -14], [-14, -2]]], 1.5, 0.27); return;
  }
  // ghutra: the cloth lies on the crown and falls behind the shoulder; the agal sits on the crown only
  const b = new Path2D(); b.moveTo(16, -13); b.bezierCurveTo(16, -28, -2, -31, -13, -25); b.bezierCurveTo(-26, -17, -27, 6, -31, 30 + t); b.bezierCurveTo(-27, 42 + t, -16, 45, -8, 40); b.bezierCurveTo(-14, 26, -13, 10, -10, 0); b.bezierCurveTo(-6, -10, 6, -10, 16, -13); b.closePath(); sh(b, w.hc, -30, 16);
  creases(x, b, [[[-15, -10], [-22, 10], [-24, 40]], [[-12, 0], [-17, 18], [-15, 42]], [[-8, -26], [-24, -12], [-28, 24]]], 1.7, 0.2); x.save(); x.clip(b); line(x, [[19, -18], [-3, -23.5, -26, -11.5]], mulc(w.agal, L.m), 3.4); line(x, [[19, -22], [-3, -27.6, -25, -16]], mulc(lt(w.agal, 0.08), L.m), 2.8); x.restore();
}
// a.hug = [distance, height of the hand]: arms round the partner. a.part = 'body' or 'arm': in a hug the near arm of the one behind lies over the other
// drawHeld(place) is called inside the figure's frame, before the near hand closes on the prop
export function person(x, a, L, tau, drawHeld = null) {
  const baby = a.held?.some((q) => q.kind === 'baby'); if (baby) a = { ...a, still: 1 };
  const p = { ...a.pose }, k = a.kind, fem = /woman|girl/.test(k), kid = k === 'boy' || k === 'girl', old = /^elder/.test(k), w = (WEAR[k] || WEAR.man)[(Math.max(1, a.look | 0) - 1) % 4], skin = SK[(a.look + (fem ? 2 : 0)) % 4];
  if (old && !a.still && p.aFar < 0.3) { p.aFar = lerp(0.46, 0.7, a.sit); p.eFar = 0.42; } if (old) p.head += 0.05;
  const drop = p.drop || 0, hipY = -BONE.hipY - (p.bob || 0) + drop, [sx, sy0] = rot(0, -BONE.torso, p.lean), sX = sx, sY = hipY + sy0 + 8, sitK = clamp(drop / 50), floor = drop > 100, shr = -(p.shrug || 0) * 4;
  const leg = (th, kn, o) => { const kx = o + Math.sin(th) * BONE.thigh, ky = hipY + Math.cos(th) * BONE.thigh, s = th - kn; return { kx, ky, x: kx + Math.sin(s) * BONE.shin, y: ky + Math.cos(s) * BONE.shin, s }; }, nl = leg(p.tNear, p.kNear, 5), fl = leg(p.tFar, p.kFar, -5), H = hands(p);
  const arm = (ang, e, near) => { const S = [sX + (near ? 2 : -3), sY + 3 + shr], h = near ? H.near : H.far, E = [S[0] + Math.sin(ang) * BONE.upper, S[1] + Math.cos(ang) * BONE.upper]; return { S, E, T: [h.x, h.y] }; };
  const F = arm(p.aFar, p.eFar, false), N = arm(p.aNear, p.eNear, true), sw = Math.sin(a.phase) * a.walking * 5, slv = w.bisht || w.robe, aw = fem ? [11, 11, 11.5] : w.bisht ? [12.5, 12.5, 12.5] : [11, 9.4, 8.2];
  if (a.hug) { const [D, ty, front] = a.hug, q = clamp((p.aNear - 0.35) / 0.9), y = clamp(ty, sY - 22, sY + 74), to = (o, e, t) => { o.E = P2(o.E, e, q); o.T = P2(o.T, t, q); }; to(N, [D * 0.45 + 6, Math.max(N.S[1], y) + 13], [D - 3, y]); to(F, front ? [6, sY + 34] : [D * 0.4, y + 6], front ? [10, sY + 52] : [D - 14, y - 8]); }
  // a baby lies in the arms, its head at the near elbow; the near arm is free for another gesture
  const cr = baby ? (a.gesture && a.gesture !== 'cradle' ? 1 - clamp((p.aNear - 0.35) / 0.5) : 1) : 0;
  if (baby) { const to = (o, e, t, q) => { o.E = P2(o.E, [sX + e[0], sY + e[1]], q); o.T = P2(o.T, [sX + t[0], sY + t[1]], q); }; to(N, [-2, 50], [47, 47], cr); to(F, [18, 46], [58, 36], 1); }
  const crouch = a.sit > 0 || floor ? 0 : clamp(drop / 62); if (crouch) for (const [o, x1, y1, s1] of [[nl, 52, -5, 0], [fl, -44, -9, -1.1]]) { o.x = lerp(o.x, x1, crouch); o.y = lerp(o.y, y1, crouch); o.s = lerp(o.s, s1, crouch); }
  if (a.part !== 'arm') {
  // ---- far arm, cane
  sleeve(x, F.S, F.E, F.T, aw.map((q) => q * 0.94), slv, L, 0.24);
  if (old && !a.still) { const wr = P2(F.T, F.E, 0.3), top = F.T[1] < -150 ? [wr, [wr[0] + 2, wr[1] + 112]] : [F.T, [F.T[0] + 13, -1]], u = [top[0][0] - (top[1][0] - top[0][0]) * 0.09, top[0][1] - (top[1][1] - top[0][1]) * 0.09]; line(x, [u, top[1]], mulc('#6b452b', L.m), 4.4); line(x, [u, [u[0] + 1, u[1] - 7, u[0] + 9, u[1] - 6]], mulc('#6b452b', L.m), 4.4); line(x, [[u[0] - 1, u[1]], [top[1][0] - 1, top[1][1]]], mulc('#c08a5a', L.l), 1.1, 0.7); }
  mitten(x, F.E, F.T, { ...L, l: L.m }, dk(skin, 0.14), (old && !a.still) || a.two);
  // ---- feet
  const shoe = (g, dim, k = 1 - sitK) => { if (floor && sitK > 0.6) return; const c = dk(fem ? '#3a2c30' : '#6a4630', dim); x.save(); x.translate(g.x, g.y); x.rotate(clamp(-g.s * 0.55, -0.7, 0.7) * k); if (!fem) { x.fillStyle = mulc(dk('#e6dcc8', dim + 0.1), L.m); x.fillRect(-5, -20, 11, 20); } x.fillStyle = mulc(c, L.m); x.fill(smooth([[-8, -4], [-8, 5], [-6, 6], [20, 6], [23, 4], [18, -1], [7, -6]])); x.fillStyle = 'rgba(12,6,10,0.4)'; x.fillRect(-7, 4, 27, 2); x.restore(); };
  shoe(fl, 0.25, Math.max(1 - sitK, crouch)); shoe(nl, 0);
  // ---- robe: 14 points, standing and seated, blended by how far the hips sank
  const hemY = Math.min(-3, Math.min(nl.y, fl.y) + (fem ? 3 : -9) + (kid ? -3 : 0)), wd = fem ? 29 : 25, hx0 = Math.min(nl.x, fl.x) * 0.86 - wd + sw, hx1 = Math.max(nl.x, fl.x) * 0.86 + wd + sw * 0.6, kx = Math.max(nl.kx, fl.kx), ky = Math.min(nl.ky, fl.ky), ax = (nl.x + fl.x) / 2, hs2 = fem && a.long ? 9 : 0, sho = fem ? 18.5 : 21.5, bel = old ? 27 : 24;
  const st = [[sX - 9, sY - 9 + shr], [sX - sho, sY + 1 + shr], [sX - sho - 3, sY + 36], [-25, hipY + 4], [lerp(-26, hx0, 0.5), (hipY + hemY) / 2], [hx0, hemY - 5], [hx0 + 2, hemY + 1], [hx1 - 2, hemY + 1], [hx1, hemY - 5], [lerp(25, hx1, 0.5), (hipY + hemY) / 2], [bel, hipY + 2], [sX + bel - 1, sY + 42], [sX + sho, sY + 1 + shr], [sX + 10, sY - 9 + shr]];
  const se = crouch ? [st[0], st[1], st[2], [-28, hipY + 2], [-35, hipY + 28], [-46, -11], [-41, -1], [50, -3], [70, -13], [77, hipY + 8], [63, hipY - 13], [sX * 0.4 + 27, hipY - 20], st[12], st[13]] : floor ? [st[0], st[1], st[2], [-27, hipY - 2], [-33, -8], [-32, 0], [-20, 2], [kx, 2], [kx + 15, -2], [kx + 14, -16], [kx - 6, ky - 16], [sX * 0.4 + 26, hipY - 26], st[12], st[13]]
    : [st[0], st[1], st[2], [-28, hipY + 4], [-26, hipY + 17], [kx * 0.5, hipY + 19], [kx - 13, ky + 20], [ax - 13, hs2 - 10], [ax + 17, hs2 - 9], [kx + 15, ky + 8], [kx + 6, ky - 15], [sX * 0.3 + 24, hipY - 18], st[12], st[13]];
  const pts = st.map((q, i) => P2(q, se[i], sitK)); if (!floor && !crouch && sitK > 0.5) pts.splice(8, 0, [ax + 2, hs2 - 8]); const body = smooth(pts), bx0 = Math.min(...pts.map((q) => q[0])), bx1 = Math.max(...pts.map((q) => q[0]));
  x.fillStyle = shade(x, lerp(-32, bx0, 0.5), sY, lerp(32, bx1, 0.5), sY + 30, w.robe, L); x.fill(body);
  x.save(); x.clip(body); const vg = x.createLinearGradient(0, sY, 0, 0); vg.addColorStop(0, 'rgba(255,238,210,0.07)'); vg.addColorStop(0.4, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(12,5,14,0.36)'); x.fillStyle = vg; x.fillRect(bx0 - 5, sY - 20, bx1 - bx0 + 10, -sY + 30); x.restore();
  const m = 1 - sitK, hm = (u) => lerp(hx0, hx1, u); if (m > 0.3) { creases(x, body, [[[-12, hipY - 20], [-16, hipY + 40], [hm(0.2), hemY]], [[2, hipY - 6], [6, hipY + 50], [hm(0.44), hemY]], [[14, hipY - 22], [20, hipY + 40], [hm(0.7), hemY]], [[-20, hipY + 10], [-26, hipY + 60], [hm(0.07), hemY]]], 5, 0.27 * m, '#140a14', true); creases(x, body, [[[sX + 15, sY + 30], [16, sY + 70], [8, hipY + 26]]], 2.6, 0.24 * m); creases(x, body, [[[-6, hipY - 10], [-7, hipY + 50], [hm(0.32), hemY]], [[9, hipY], [14, hipY + 46], [hm(0.58), hemY]]], 4.4, 0.1 * m, '#fff0d8', true); }
  if (crouch > 0.4) creases(x, body, [[[62, hipY - 4], [24, hipY + 26], [-22, -4]], [[68, hipY + 6], [52, -32], [26, -4]], [[-8, hipY], [-20, hipY + 26], [-36, -7]], [[72, hipY + 12], [66, -30], [56, -6]]], 3.8, 0.27 * crouch); else if (sitK > 0.4) creases(x, body, floor ? [[[-20, hipY + 2], [16, hipY - 12], [kx - 4, -14]], [[-24, -6], [10, -14], [kx + 6, -7]]] : [[[-4, hipY - 6], [18, hipY - 2], [kx - 2, ky - 4]], [[-14, hipY + 8], [12, hipY + 9], [kx - 6, ky + 8]], [[kx + 2, ky + 6], [kx + 4, ky + 26], [ax + 6, -10]], [[kx - 8, ky + 12], [kx - 4, ky + 30], [ax - 4, -10]]], 3.4, 0.3 * sitK);
  if (w.vest) { const v = smooth([[sX - 8, sY - 8 + shr], [sX - sho, sY + 2 + shr], [sX - sho - 3, sY + 40], [-26, hipY + 8], [-26, hipY + 12], [6, hipY + 13], [6, hipY + 13], [sX + 5, sY + 34], [sX + 3, sY - 6 + shr]]); x.fillStyle = shade(x, sX - 26, sY, sX + 14, sY, w.vest, L); x.fill(v); line(x, [[sX + 3, sY + 2], [sX + 6, sY + 36, 5, hipY + 11]], mulc(lt(w.vest, 0.35), L.m), 1.3, 0.6); }
  if (w.bisht) { const q = m > 0.5 ? smooth([[sX - 6, sY - 10 + shr], [sX - sho - 2, sY + shr], [sX - sho - 7, sY + 40], [-31, hipY + 10], [hx0 - 5, hemY - 8], [hx0 - 4, hemY - 4], [hm(0.52), hemY - 4], [hm(0.52), hemY - 6], [6, hipY + 20], [sX + 6, sY + 30], [sX + 7, sY - 7 + shr]]) : smooth([[sX - 6, sY - 10], [sX - sho - 2, sY], [sX - sho - 7, sY + 40], [-33, hipY + 6], [-32, hipY + 20], [10, hipY + 18], [12, hipY + 6], [sX + 7, sY + 30], [sX + 7, sY - 7]]);
    x.fillStyle = shade(x, -36, sY, 14, sY, w.bisht, L); x.fill(q); creases(x, q, [[[-14, sY + 40], [-20, hipY + 20], [hm(0.15), hemY]], [[-6, sY + 50], [-8, hipY + 30], [hm(0.32), hemY]]], 4.6, 0.3, '#140a14', true); line(x, m > 0.5 ? [[sX + 5, sY - 4 + shr], [sX + 7, sY + 40, 6, hipY + 14], [hm(0.51), hemY - 6]] : [[sX + 5, sY - 4], [sX + 8, sY + 40, 11, hipY + 8]], mulc(w.trim, mix3(L.m, L.r, 0.4)), 2.6); }
  if (w.shawl) { const q = smooth([[sX - 6, sY - 13 + shr], [sX - sho - 4, sY - 1 + shr], [sX - sho - 7, sY + 24], [sX - sho, sY + 40], [sX - 4, sY + 34], [sX + 10, sY + 50], [sX + 17, sY + 52], [sX + 19, sY + 14], [sX + 15, sY - 8 + shr]]); x.fillStyle = shade(x, sX - 26, sY, sX + 22, sY + 10, w.shawl, L); x.fill(q); creases(x, q, [[[sX - 20, sY + 6], [sX - 4, sY + 16], [sX + 12, sY + 40]], [[sX - 22, sY + 18], [sX - 8, sY + 26], [sX + 8, sY + 46]], [[sX + 4, sY - 6], [sX + 12, sY + 10], [sX + 15, sY + 40]]], 2, 0.24); }
  // ---- neck and head
  const hs = kid ? 1.24 : 0.96, [cx, cy] = rot(0, -(BONE.neck + BONE.headR * hs), p.lean + p.head), hx = sX + cx + 2, hy = sY + cy + (p.nod || 0) * 10; line(x, [[sX + 1, sY - 4], [hx - 2, hy + 8]], mulc(dk(skin, 0.1), L.m), 14);
  if (!fem) { const cl = smooth([[sX - 11, sY - 12 + shr], [sX - 12, sY - 4 + shr], [sX + 1, sY + shr], [sX + 13, sY - 5 + shr], [sX + 11, sY - 11 + shr], [sX + 1, sY - 6 + shr]]); x.fillStyle = shade(x, sX - 12, 0, sX + 13, 0, lt(w.vest || w.bisht ? w.robe : w.robe, 0.08), L, 0.4); x.fill(cl); }
  if (fem) { const q = smooth([[hx - 20 * hs, hy], [hx - 25 * hs, hy + 24], [sX - 25, sY + 12], [sX - 20, sY + 34], [sX + 2, sY + 42], [sX + 20, sY + 30], [sX + 22, sY + 8], [hx + 20 * hs, hy + 20], [hx + 17 * hs, hy]]); x.fillStyle = shade(x, sX - 27, hy, sX + 24, hy + 8, w.hc, L, 0.15); x.fill(q); creases(x, q, [[[hx - 14, hy + 18], [sX - 4, sY + 8], [sX + 18, sY + 10]], [[hx - 18, hy + 26], [sX - 10, sY + 18], [sX + 12, sY + 28]], [[hx + 14, hy + 22], [sX + 2, sY + 4], [sX - 22, sY + 20]]], 1.8, 0.22); }
  x.save(); x.translate(hx, hy); x.rotate(p.head * 0.62 + p.lean * 0.5); x.scale(hs, hs); const ft = clamp(Math.sin(tau * 1.3 + a.seed) * 1.2 - a.walking * 3 * Math.cos(a.phase), -4, 4);
  const face = (u, w2, rx, ry, r) => { const g = x.createLinearGradient(u - rx, w2, u + rx, w2 + 3); g.addColorStop(0, mulc(skin, mix3(L.m, L.l, 0.4))); g.addColorStop(1, mulc(skin, mix3(L.m, L.r, 0.4))); x.fillStyle = g; x.beginPath(); x.ellipse(u, w2, rx, ry, r, 0, TAU); x.fill(); };
  if (fem) { const q = new Path2D(); q.moveTo(19, 2); q.bezierCurveTo(22, -18, 10, -29, -3, -28); q.bezierCurveTo(-21, -27, -27, -10, -22, 10); q.bezierCurveTo(-20, 24, -6, 30, 6, 28); q.bezierCurveTo(16, 25, 19, 14, 19, 2); q.closePath(); x.fillStyle = shade(x, -25, 0, 21, 4, w.hc, L, 0.15); x.fill(q); creases(x, q, [[[2, -27], [-16, -18], [-16, 12]], [[-6, -26], [-23, -12], [-20, 16]]], 1.6, 0.18); face(6.5, 1.5, 12.6, 16.6, 0.08); }
  else { face(3.5, 1, 17.4, 21.5, 0.08); headwear(x, w.head, w, L, ft); }
  x.restore();
  }
  if (a.part === 'body') return;
  // ---- near arm over the body: a soft shadow on the cloth first, then the sleeve, the prop, the hand
  x.save(); x.globalCompositeOperation = 'source-atop'; for (const [lw, al] of [[37, 0.03], [34, 0.035], [31, 0.04], [28, 0.045], [25, 0.05], [22, 0.055]]) line(x, [[N.S[0] - 2, N.S[1] + 7], [N.E[0] - 2, N.E[1] + 4], [N.T[0], N.T[1] + 4]], '#0c0612', lw, al); x.restore();
  if (baby) drawHeld(x, { x: sX + 41, y: sY + 46, arms: 1 }); sleeve(x, N.S, N.E, N.T, aw, slv, L); if (w.trim) line(x, [P2(N.T, N.E, 0.03), P2(N.T, N.E, 0.03)], mulc(w.trim, L.m), 0.1);
  if (drawHeld && !baby) drawHeld(x, { pour: a.gesture === 'pour' ? clamp((p.aNear - 0.3) / 0.6) : 0, ...(a.hug ? { x: N.T[0], y: N.T[1] } : a.two ? { x: (H.near.x + H.far.x) / 2 + 4, y: (H.near.y + H.far.y) / 2 } : { x: H.near.x + Math.sin(p.aNear + p.eNear) * 6, y: H.near.y + Math.cos(p.aNear + p.eNear) * 6 }) });
  mitten(x, N.E, N.T, L, skin, !!drawHeld, 1.02);
}

// ---------------------------------------------------------------- lying down (a.lie 0..1): the figure turns on its back around the hips
// and its hips move to the bed. B = where it lies: y = height of the mattress, off = distance of the pillow from the middle of the bed (both
// stage px; off 0 = no bed), soft = a blanket (and on the floor a mat) belongs here, col = the blanket. The head is at -x of the figure
export function lying(x, a, L, tau, hold, B) {
  const l = a.lie, u = a.h / 290, p = { ...a.pose }, bend = Math.sin(Math.PI * l), free = !a.gesture, yb = -B.y / u, hy = yb - 21, hx = B.off ? 142 - B.off / u : 19, h0 = -BONE.hipY + (p.drop || 0) - (p.bob || 0);
  p.tNear = lerp(p.tNear, 0.07, l) + 0.75 * bend; p.tFar = lerp(p.tFar, 0.02, l) + 0.6 * bend; p.kNear = lerp(p.kNear, 0.1, l) + 1.05 * bend; p.kFar = lerp(p.kFar, 0.06, l) + 0.9 * bend; p.lean = lerp(p.lean, 0.03, l); p.head = lerp(p.head, 0.16, l); p.drop = (p.drop || 0) * (1 - l); if (free) { p.aNear = lerp(p.aNear, 0.04, l); p.eNear = lerp(p.eNear, 0.16, l); p.aFar = lerp(p.aFar, 0, l); p.eFar = lerp(p.eFar, 0.05, l); }
  const top = L.l.map((q, i) => Math.max(q, L.r[i])), Q = { ...L, l: mix3(L.l, L.s, l), m: mix3(L.m, mix3(L.m, top, 0.4), l), r: mix3(L.r, top, l) }, pale = (c, k) => { x.fillStyle = c; x.globalAlpha = k; };
  const fill = (path, c, y0, y1) => { const g = x.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, mulc(c, mix3(L.m, top, 0.8))); g.addColorStop(0.45, mulc(c, L.m)); g.addColorStop(1, mulc(c, mix3(L.m, L.s, 0.8))); x.fillStyle = g; x.fill(path); };
  if (B.soft && !B.off && B.y < 60) { x.save(); x.globalAlpha = clamp(l * 2.2); fill(smooth([[hx - 184, 0], [hx - 186, -10], [hx - 178, -15], [hx + 146, -15], [hx + 154, -9], [hx + 152, 1], [hx - 184, 1]]), '#b98f62', -15, 2); line(x, [[hx - 176, -4], [hx + 146, -4]], mulc('#6b4630', L.m), 1.6, 0.5); fill(smooth([[hx - 178, -14], [hx - 180, -24], [hx - 168, -31], [hx - 124, -30], [hx - 112, -22], [hx - 114, -13]]), '#ece2cc', -31, -12); x.restore(); }
  const c = clamp((l - 0.55) / 0.45), ft = hx + 138, xf = B.off ? Math.max(B.end / u, hx + 128) : ft + 4, xc = lerp(xf - 6, hx - 52, c * c * (3 - 2 * c)), cover = B.soft && c > 0;      // the blanket reaches from xf (foot of the bed) up to xc
  x.save(); if (cover) { x.beginPath(); x.rect(-400, -500, 408 + xc, 700); x.clip(); } x.translate(lerp(0, hx, l), lerp(h0, hy, l)); x.rotate(-Math.PI / 2 * l); x.translate(0, BONE.hipY - (p.drop || 0) + (p.bob || 0)); person(x, { ...a, pose: p, walking: 0, sit: a.sit * (1 - l), still: l > 0.3 }, Q, tau, hold); x.restore(); pale('#000', 1);
  if (!cover) return;
  // the blanket comes up from the feet to the chest; it breathes a little
  const br = 0.9 * Math.sin(tau * 1.5 + a.seed), fall = B.off ? yb + 27 : yb + 3, X = (t) => lerp(xc, xf, t), Z = (t) => lerp(xc, Math.max(xc + 2, ft), t), q = smooth([[X(0), fall - 3], [X(0) - 3, yb - 24], [X(0) + 1, yb - 47 - br], [Z(0.18), yb - 50 - br], [Z(0.42), yb - 45], [Z(0.68), yb - 36], [Z(0.86), yb - 37], [Z(0.96), yb - 40], ...(xf > ft + 12 ? [[Z(1) + 8, yb - 18], [X(0.96), yb - 11]] : []), [X(1), yb - 8], [X(1) + 2, fall - 4], [X(0.8), fall + 2], [X(0.55), fall - 2], [X(0.28), fall + 2]]);
  fill(q, B.col, yb - 50, fall); creases(x, q, [[[X(0.2), yb - 48], [X(0.24), yb - 22], [X(0.16), fall]], [[X(0.44), yb - 44], [X(0.5), yb - 20], [X(0.44), fall]], [[X(0.66), yb - 36], [X(0.72), yb - 16], [X(0.7), fall]], [[X(0.92), yb - 40], [X(0.84), yb - 22], [X(0.9), fall]]], 3.2, 0.24); creases(x, q, [[[X(0.1), yb - 40], [X(0.45), yb - 36], [X(0.85), yb - 30]]], 4, 0.14, '#fff0d8');
  const f = smooth([[X(0) - 4, fall - 2], [X(0) - 5, yb - 24], [X(0) - 1, yb - 49 - br], [X(0) + 15, yb - 51 - br], [X(0) + 15, yb - 24], [X(0) + 17, fall]]); fill(f, '#ece0c6', yb - 50, fall);
}
