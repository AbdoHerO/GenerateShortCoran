// h3013 «إذا سمعتم النداء، فقولوا مثل ما يقول المؤذن» (Abu Sa‘id al-Khudri; al-Bukhari & Muslim): STORY EPISODE for a SAYING.
// The film shows an ordinary afternoon in a small town when the call to prayer is heard, built only from the hadith and its
// HadeethEnc explanation (no named people, no claim of a historical event): «يحث النبي ﷺ على إجابة المؤذن عند سماعه، وذلك
// بأن نقول مثل ما يقول، جملة بجملة»; benefit: «يجيب المؤذن في كل أحواله» (in every state: at work, in trade, on the way).
// No word of the call is written or voiced: the muezzin's voice is drawn as soft rings of light that go out from the minaret
// phrase after phrase, and the men's quiet repetition as small echo rings after each one (no sound but airy swells).
//   0 cover   the market: the date seller and his customer stand still, heads lifted towards the minaret; rings in the air
//   1 (narrator line) the town in the golden afternoon: the mosque on its lane, its minaret; then the market: the seller
//     scoops dates into a customer's basket; a passer-by walks through
//   2 «إذا سمعتم النداء،» the minaret close: the muezzin on its gallery raises his hands to his ears; the first ring goes out.
//     The market: the ring passes over the roofs; the scoop stops in mid-air; the customer turns; the passer-by stops
//   3 «فقولوا مثل ما يقول المؤذن» the two men, heads lifted: after each ring from the minaret a small ring goes out from each
//     of them (they say it after him, phrase by phrase); the seller lays the scoop back in the basket
//   4 «فقولوا مثل ما يقول المؤذن» the carpenter's workshop: he saws a beam; the ring comes; the saw stops in the cut, he lays
//     it down, straightens and answers too
//   5 the well in a palm garden: a man draws water hand over hand; he stops, holds the rope still and answers
//   6 the call is over: the seller covers his dates with a cloth; he and his customer walk off along the lane
//   7 the mosque in the low gold light: the men arrive from both sides and go in through the door; doves
//   8 the mosque and its minaret in the evening gold; the hadith page, the source, the brand.
// Never the Prophet ﷺ in any form: his words are captions only. The muezzin is an ordinary man of the town, small and
// faceless on the minaret. Faceless adult men only; no women, no children. Nothing for Allah. No text here: every string
// comes from render_data.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920, PS = 1.5;
let K, D, BUF, BUFX, LO, LOX;
const A = {}, TOPC = [W / 2, 400];

// ------------------------------------------------------------------ the men (distinct, consistent looks)
const LK = {
  S: { skin: '#b4865f', beard: '#1e1612', robe: '#2f3f6e', wrap: '#fbf8f0', wrapStyle: 'turban', trousers: '#2a2c44', rolled: true },        // the date seller
  Bu: { skin: '#c49a78', beard: '#3a2a1e', robe: '#e6dcc6', robe2: '#7a5a3e', cloak: true, wrap: '#f6f0e2', wrapStyle: 'ghutra', trousers: '#6a5a48' }, // his customer
  Pa: { skin: '#c09272', beard: '#6e6258', robe: '#9aa6b4', wrap: '#efe8da', wrapStyle: 'cap', trousers: '#4a5260', bundle: '#a88a5a' },       // a passer-by
  Ca: { skin: '#bd9070', beard: '#5a4a3a', robe: '#b8643a', wrap: '#e8dcc4', wrapStyle: 'cap', trousers: '#5a3a28', apron: '#6a4a30', rolled: true }, // the carpenter
  F: { skin: '#b0805a', beard: '#2c241e', robe: '#6e7a48', wrap: '#e4d4b0', wrapStyle: 'ghutra', trousers: '#4e5236', rolled: true },         // the man at the well
  Mu: { skin: '#c09272', beard: '#3a2a1e', robe: '#f2ece0', wrap: '#ffffff', wrapStyle: 'turban', trousers: '#6a5a48' },                       // the muezzin
};

// ------------------------------------------------------------------ helpers
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const REST = [[-0.02, -0.5], [0.02, -0.49]];
const EARS = [[0.05, -0.9], [0.08, -0.9]];
const breathe = (t, ph = 0) => 0.006 * Math.sin(t * 1.9 + ph);
const cm = (X, z, hy) => ({ x: X, y: 0, z, hy, cx: W / 2 });
const cl = (X, z, sy, Y = GY) => cm(X, z, sy - Y * z);
function soft(dst, q, fn) {
  LOX.setTransform(1, 0, 0, 1, 0, 0); LOX.globalAlpha = 1; LOX.globalCompositeOperation = 'source-over'; LOX.clearRect(0, 0, LO.width, LO.height);
  LOX.setTransform(q, 0, 0, q, 0, 0); fn(LOX); LOX.setTransform(1, 0, 0, 1, 0, 0);
  dst.save(); dst.imageSmoothingEnabled = true; dst.imageSmoothingQuality = 'high';
  dst.drawImage(LO, 0, 0, W * q, H * q, 0, 0, W, H); dst.restore();
}
function grade(ctx, col, a) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function handScr(a, i) { const h = a.pose._hands?.[i] || a.pose.hands[i]; return [a.sx + a.facing * h[0] * a.s, a.sy + h[1] * a.s]; }
function headScr(a) { const h = a.pose._hc || [0.016, -0.912]; return [a.sx + a.facing * h[0] * a.s, a.sy + h[1] * a.s]; }
function lerpPose(p, q, u) {
  if (u <= 0) return p; if (u >= 1) return q;
  const L = (a, b) => a.map((v, i) => K.lerp(v, b[i], u));
  return { ...q, hip: L(p.hip, q.hip), lean: K.lerp(p.lean || 0, q.lean || 0, u), feet: p.feet.map((f, i) => L(f, q.feet[i])),
    hands: p.hands.map((h, i) => L(h, q.hands[i])), headTilt: K.lerp(p.headTilt || 0, q.headTilt || 0, u), sway: K.lerp(p.sway || 0, q.sway || 0, u) };
}
// the golden afternoon: low sun on the left, long shadows to the right
const LIGHT = { dir: -1, rim: '#ffd49a', rimA: 0.62, key: '#ffe8c4', keyA: 0.18, amb: '#ffe8c4', ambA: 0.04, shadow: '#24182a', tex: 0.12 };
const LIGHT_IN = { dir: -1, rim: '#ffcf90', rimA: 0.4, key: '#ffe2b8', keyA: 0.1, amb: '#3a2616', ambA: 0.12, shadow: '#24182a', tex: 0.12 };

// ------------------------------------------------------------------ the call: phrase after phrase (rings), the answers (echo rings)
const PUL = []; for (let k = 0; k < 10; k++) PUL.push(9.6 + 2.3 * k);   // a ring from the minaret at each of these times
const CALL_END = PUL[PUL.length - 1] + 1.6;
const ECHO = 1.2;                                                        // each answer comes this long after the phrase
// sound waves spreading from (x, y) as arcs on both sides (never a full circle: nothing that could read as a halo):
// r0 start radius, sp speed (px/s), life (s), arcs: angle ranges
const SIDES = [[-0.7, 0.7], [Math.PI - 0.7, Math.PI + 0.7]];
function rings(ctx, x, y, t, times, { sp = 620, life = 2.6, a = 0.5, w = 7, col = '#fff0c4', r0 = 30, from = -1, until = 1e9, arcs = SIDES } = {}) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = col;
  for (const p of times) {
    if (p < from || p > until) continue;
    const age = t - p;
    if (age < 0 || age > life) continue;
    const u = age / life, r = r0 + sp * age, al = a * Math.pow(1 - u, 1.6) * K.sstep(0, 0.08, u);
    for (const [a0, a1] of arcs) {
      ctx.globalAlpha = al; ctx.lineWidth = w * (1 - 0.6 * u);
      ctx.beginPath(); ctx.arc(x, y, r, a0, a1); ctx.stroke();
      ctx.globalAlpha = al * 0.35; ctx.lineWidth = w * 3 * (1 - 0.6 * u);
      ctx.beginPath(); ctx.arc(x, y, r, a0, a1); ctx.stroke();
    }
  }
  ctx.restore();
}
// a man's answer: small sound arcs in front of his face after each phrase he has heard, towards where he looks
// (heard: the time he first heard the call)
function answer(ctx, a, t, heard) {
  if (!a.sx) return;
  const [hx, hy] = headScr(a), f = a.facing, x = hx + f * 0.07 * a.s, y = hy + 0.01 * a.s;
  const arcs = [f > 0 ? [-0.95, 0.35] : [Math.PI - 0.35, Math.PI + 0.95]];
  const times = []; for (const p of PUL) for (const d of [0, 0.16, 0.32]) times.push(p + ECHO + d);
  rings(ctx, x, y, t, times, { sp: 0.42 * a.s, life: 1.0, a: 0.62, w: Math.max(2.5, 0.013 * a.s), col: '#fff2d0', r0: 0.03 * a.s, from: heard + ECHO, arcs });
}
// the nod of the answer (0..1) at time t
const nod = (t, heard) => {
  let v = 0;
  for (const p of PUL) { const q = p + ECHO; if (q < heard + ECHO || t < q - 0.2 || t > q + 0.9) continue; v = Math.max(v, pulse(t, q - 0.15, q + 0.2, q + 0.45, q + 0.85)); }
  return v;
};

// ------------------------------------------------------------------ painting (setup)
function wallTex(x, w, h, col, seed, dens = 240) {
  for (let i = 0; i < (w * h) / dens; i++) {
    const cx = K.rnd(i, seed) * w, cy = -K.rnd(i, seed + 1) * h;
    K.dab(x, cx, cy, 18 + K.rnd(i, seed + 2) * 60, 3 + K.rnd(i, seed + 3) * 7, (K.rnd(i, seed + 4) - 0.5) * 0.25, K.shade(col, (K.rnd(i, seed + 5) - 0.5) * 0.14), 0.3, i + seed * 1000, 3);
  }
}
function pointedArch(x, a, b, spring, top) {
  x.moveTo(a, spring); x.quadraticCurveTo(a + (b - a) * 0.04, top + (spring - top) * 0.25, (a + b) / 2, top);
  x.quadraticCurveTo(b - (b - a) * 0.04, top + (spring - top) * 0.25, b, spring);
}
// outside: the mosque's front on its lane: a stone wall, an arched door, two lattice windows, a slender minaret
const FAC = { x0: -1100, w: 2200, h: 1330 };
function paintFacade() {
  const { w, h } = FAC, pad = 20;
  const [c, x] = K.mk((w + 2 * pad) * PS, (h + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, h * PS);
  const col = '#e3d2b0', wh = 470;
  x.fillStyle = col; x.fillRect(0, -wh, w, wh + 6);
  x.save(); x.beginPath(); x.rect(0, -wh, w, wh + 6); x.clip(); wallTex(x, w, wh, col, 331, 220);
  x.strokeStyle = K.rgba('#7a6040', 0.12); x.lineWidth = 1.6;
  for (let y = -30; y > -wh; y -= 34) { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); }
  x.restore();
  // crenellations
  for (let u = 0; u < w; u += 44) { x.fillStyle = K.shade(col, 0.06); x.beginPath(); x.moveTo(u + 4, -wh); x.lineTo(u + 4, -wh - 22); x.quadraticCurveTo(u + 22, -wh - 40, u + 40, -wh - 22); x.lineTo(u + 40, -wh); x.closePath(); x.fill(); }
  x.fillStyle = '#2f6a7a'; x.fillRect(0, -wh + 40, w, 12);
  // the door (world X 0): a pointed arch, its frame, the warm inside
  const dx = -FAC.x0, dw = 190, dh = 330;
  x.fillStyle = '#c9b48e'; x.beginPath(); x.moveTo(dx - dw / 2 - 26, 0); x.lineTo(dx - dw / 2 - 26, -dh * 0.7); pointedArch(x, dx - dw / 2 - 26, dx + dw / 2 + 26, -dh * 0.7, -dh - 40); x.lineTo(dx + dw / 2 + 26, 0); x.closePath(); x.fill();
  const dg = x.createLinearGradient(0, -dh, 0, 0); dg.addColorStop(0, '#5a3a22'); dg.addColorStop(1, '#a8784a');
  x.fillStyle = dg; x.beginPath(); x.moveTo(dx - dw / 2, 0); x.lineTo(dx - dw / 2, -dh * 0.7); pointedArch(x, dx - dw / 2, dx + dw / 2, -dh * 0.7, -dh); x.lineTo(dx + dw / 2, 0); x.closePath(); x.fill();
  x.fillStyle = K.rgba('#ffd890', 0.25); x.fillRect(dx - dw / 2 + 20, -dh * 0.55, dw - 40, dh * 0.55);
  x.fillStyle = '#8e2f2a'; x.fillRect(dx - dw / 2 + 10, -14, dw - 20, 14);
  // the two windows
  for (const wx of [dx - 430, dx + 700]) {
    x.fillStyle = '#3a2a1c'; x.beginPath(); x.roundRect(wx - 40, -330, 80, 150, [40, 40, 2, 2]); x.fill();
    x.fillStyle = '#c8b088'; x.save(); x.beginPath(); x.roundRect(wx - 33, -323, 66, 136, [33, 33, 2, 2]); x.clip(); x.fillRect(wx - 40, -330, 80, 150);
    x.strokeStyle = '#6a4a30'; x.lineWidth = 3; for (let u = -90; u < 90; u += 13) { x.beginPath(); x.moveTo(wx + u, -330); x.lineTo(wx + u + 70, -180); x.stroke(); x.beginPath(); x.moveTo(wx + u + 70, -330); x.lineTo(wx + u, -180); x.stroke(); }
    x.restore();
  }
  // the minaret (world X 640)
  const mx = -FAC.x0 + 300, mw = 120, mt = -1180;
  const mg = x.createLinearGradient(mx - mw / 2, 0, mx + mw / 2, 0); mg.addColorStop(0, K.shade(col, 0.08)); mg.addColorStop(0.6, col); mg.addColorStop(1, K.shade(col, -0.16));
  x.fillStyle = mg; x.fillRect(mx - mw / 2, mt, mw, -mt - wh + 4);
  x.fillStyle = '#2f6a7a'; x.fillRect(mx - mw / 2, -760, mw, 10);
  x.fillStyle = K.shade(col, 0.1); x.fillRect(mx - mw / 2 - 22, -930, mw + 44, 22);
  for (let u = mx - mw / 2 - 18; u < mx + mw / 2 + 18; u += 16) { x.fillStyle = K.shade(col, -0.05); x.fillRect(u, -980, 8, 50); }
  x.fillStyle = K.shade(col, 0.1); x.fillRect(mx - mw / 2 - 22, -986, mw + 44, 10);
  for (const yy of [-640, -840]) { x.fillStyle = '#3a2a1c'; x.beginPath(); x.roundRect(mx - 14, yy, 28, 60, [14, 14, 2, 2]); x.fill(); }
  x.fillStyle = col; x.fillRect(mx - mw / 2 + 10, mt - 90, mw - 20, 90);
  x.fillStyle = '#d8c39a'; x.beginPath(); x.moveTo(mx - mw / 2 + 4, mt - 90); x.quadraticCurveTo(mx - mw / 2 + 8, mt - 160, mx, mt - 175); x.quadraticCurveTo(mx + mw / 2 - 8, mt - 160, mx + mw / 2 - 4, mt - 90); x.closePath(); x.fill();
  x.strokeStyle = '#a08040'; x.lineWidth = 4; x.beginPath(); x.moveTo(mx, mt - 175); x.lineTo(mx, mt - 215); x.stroke();
  x.fillStyle = '#a08040'; x.beginPath(); x.arc(mx, mt - 200, 7, 0, K.TAU); x.fill();
  return { c, X0: FAC.x0 - pad, Y0: FB - h, w: w + 2 * pad, h: h + 6 };
}
function paintLane() {
  const [c, x] = K.mk(2400, 1500);
  const g = x.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, '#d8bf98'); g.addColorStop(0.3, '#cfb58c'); g.addColorStop(1, '#a88c66');
  x.fillStyle = g; x.fillRect(0, 0, 2400, 1500);
  for (let i = 0; i < 900; i++) {
    const cx = K.rnd(i, 301) * 2400, cy = Math.pow(K.rnd(i, 302), 0.9) * 1500, L = (20 + K.rnd(i, 303) * 70) * (0.6 + cy / 900);
    for (const ox of [-2400, 0, 2400]) K.dab(x, cx + ox, cy, L, 3 + cy / 300, 0, K.shade('#c8ad84', (K.rnd(i, 304) - 0.5) * 0.2), 0.25, i + 3000, 3);
  }
  for (let i = 0; i < 260; i++) {
    const cx = K.rnd(i, 305) * 2400, cy = 10 + Math.pow(K.rnd(i, 306), 0.8) * 1480, r = (1.2 + K.rnd(i, 307) * 2.4) * (0.6 + cy / 900);
    x.fillStyle = K.rgba('#5a4026', 0.22); x.beginPath(); x.ellipse(cx + r * 0.3, cy + r * 0.3, r * 1.3, r * 0.6, 0, 0, K.TAU); x.fill();
    x.fillStyle = K.shade('#a88a66', (K.rnd(i, 308) - 0.5) * 0.4); x.beginPath(); x.ellipse(cx, cy, r * 1.2, r * 0.7, 0, 0, K.TAU); x.fill();
  }
  const sh = x.createLinearGradient(0, 0, 0, 50); sh.addColorStop(0, K.rgba('#2a1608', 0.35)); sh.addColorStop(1, K.rgba('#2a1608', 0));
  x.fillStyle = sh; x.fillRect(0, 0, 2400, 50);
  return c;
}
function bricks(x, w, h, col, seed) {
  x.strokeStyle = K.rgba(K.shade(col, -0.3), 0.12); x.lineWidth = 1.5;
  for (let r = 0, y = -26; y > -h; y -= 26, r++) { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); for (let u = (r % 2) * 30; u < w; u += 60) { x.beginPath(); x.moveTo(u, y); x.lineTo(u, y + 26); x.stroke(); } }
}
// the town beyond (a distant layer, hazy): flat roofs, palm crowns, the minaret of the mosque (at canvas x FAR.MIN)
const FAR = { w: 3000, h: 1100, MIN: 2000, GAL: 760 };
function paintFar() {
  const { w, h } = FAR, [c, x] = K.mk(w, h);
  x.setTransform(1, 0, 0, 1, 0, h);
  const hz = '#ecd2a8';
  // palm crowns behind the roofs
  for (let i = 0; i < 26; i++) {
    const px = K.rnd(i, 401) * w, py = -260 - K.rnd(i, 402) * 160, L = 56 + K.rnd(i, 403) * 30;
    x.strokeStyle = K.mix('#8a7a5a', hz, 0.55); x.lineWidth = 6; x.beginPath(); x.moveTo(px, 0); x.lineTo(px + 6, py); x.stroke();
    for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + (k / 8 - 0.5) * 3.4; x.fillStyle = K.mix('#5e7048', hz, 0.58); x.beginPath(); x.moveTo(px + 6, py); x.quadraticCurveTo(px + 6 + Math.cos(a) * L * 0.6, py + Math.sin(a) * L * 0.6 - 14, px + 6 + Math.cos(a) * L, py + Math.sin(a) * L * 0.5 + L * 0.35); x.quadraticCurveTo(px + 6 + Math.cos(a) * L * 0.5, py + Math.sin(a) * L * 0.4, px + 6, py + 4); x.fill(); }
  }
  // roofs
  let u = -40;
  for (let i = 0; u < w; i++) {
    const bw = 110 + K.rnd(i, 411) * 150, bh = 150 + K.rnd(i, 412) * 170, col = K.mix(K.shade('#d8bd94', (K.rnd(i, 413) - 0.5) * 0.12), hz, 0.5);
    if (Math.abs(u + bw / 2 - FAR.MIN) > 100) {
      x.fillStyle = col; x.fillRect(u, -bh, bw, bh);
      x.fillStyle = K.shade(col, -0.1); x.fillRect(u + bw - 12, -bh, 12, bh);
      x.fillStyle = K.shade(col, 0.06); x.fillRect(u - 3, -bh - 7, bw + 6, 8);
      for (let k = 0; k < 3; k++) if (K.rnd(i * 5 + k, 414) > 0.45) { x.fillStyle = K.mix('#4a3626', hz, 0.55); x.fillRect(u + 18 + k * (bw - 40) / 2.5, -bh + 40 + 26 * (k % 2), 10, 15); }
    }
    u += bw - 6;
  }
  // the minaret
  const mx = FAR.MIN, mw = 64, top = -980, col = K.mix('#e8d6b4', hz, 0.25);
  const g = x.createLinearGradient(mx - mw / 2, 0, mx + mw / 2, 0); g.addColorStop(0, K.shade(col, 0.06)); g.addColorStop(0.6, col); g.addColorStop(1, K.shade(col, -0.14));
  x.fillStyle = g; x.fillRect(mx - mw / 2, top, mw, -top);
  x.fillStyle = K.mix('#2f6a7a', hz, 0.35); x.fillRect(mx - mw / 2, -560, mw, 7);
  x.fillStyle = K.shade(col, 0.08); x.fillRect(mx - mw / 2 - 16, -FAR.GAL, mw + 32, 16);
  for (let v = mx - mw / 2 - 12; v < mx + mw / 2 + 12; v += 12) { x.fillStyle = K.shade(col, -0.06); x.fillRect(v, -FAR.GAL - 40, 6, 40); }
  x.fillStyle = K.shade(col, 0.08); x.fillRect(mx - mw / 2 - 16, -FAR.GAL - 46, mw + 32, 8);
  x.fillStyle = col; x.fillRect(mx - mw / 2 + 8, top - 70, mw - 16, 70);
  x.fillStyle = K.shade(col, -0.04); x.beginPath(); x.moveTo(mx - mw / 2 + 4, top - 70); x.quadraticCurveTo(mx - mw / 2 + 6, top - 130, mx, top - 140); x.quadraticCurveTo(mx + mw / 2 - 6, top - 130, mx + mw / 2 - 4, top - 70); x.closePath(); x.fill();
  x.strokeStyle = K.mix('#a08040', hz, 0.3); x.lineWidth = 3; x.beginPath(); x.moveTo(mx, top - 140); x.lineTo(mx, top - 170); x.stroke();
  for (const yy of [-420, -640]) { x.fillStyle = K.mix('#3a2a1c', hz, 0.35); x.beginPath(); x.roundRect(mx - 10, yy, 20, 44, [10, 10, 2, 2]); x.fill(); }
  // haze at the bottom
  const hg = x.createLinearGradient(0, -260, 0, 0); hg.addColorStop(0, K.rgba(hz, 0)); hg.addColorStop(1, K.rgba(hz, 0.7));
  x.fillStyle = hg; x.fillRect(0, -260, w, 260);
  return c;
}
// the market wall: three shops; the date seller's in the middle (world X 0)
const MK = { x0: -1000, w: 2000, h: 560, wh: 520 };
function paintMarket() {
  const { w, h, wh } = MK, pad = 10;
  const [c, x] = K.mk((w + 2 * pad) * PS, (h + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, h * PS);
  const col = '#dcc29a';
  x.fillStyle = col; x.fillRect(0, -wh, w, wh + 6);
  x.save(); x.beginPath(); x.rect(0, -wh, w, wh + 6); x.clip(); wallTex(x, w, wh, col, 501, 230); bricks(x, w, wh, col, 502); x.restore();
  x.fillStyle = K.shade(col, 0.06); x.fillRect(-4, -wh - 14, w + 8, 16);
  for (let u = 20; u < w; u += 70) { x.fillStyle = '#5a3e26'; x.beginPath(); x.arc(u, -wh + 40, 8, 0, K.TAU); x.fill(); }
  const shop = (cx, kind) => {
    const ow = 300, oh = 270;
    const g = x.createLinearGradient(0, -oh, 0, 0); g.addColorStop(0, '#2a1a10'); g.addColorStop(1, '#5a3c24');
    x.fillStyle = g; x.fillRect(cx - ow / 2, -oh, ow, oh);
    x.fillStyle = '#6a4a2c'; x.fillRect(cx - ow / 2 - 16, -oh - 22, ow + 32, 24);
    x.fillStyle = '#4a3220'; x.fillRect(cx - ow / 2 - 10, -oh, 12, oh); x.fillRect(cx + ow / 2 - 2, -oh, 12, oh);
    if (kind === 'pots') for (let k = 0; k < 7; k++) { const px = cx - 110 + k * 36, py = -20 - (k % 2) * 6, r = 16 + (k % 3) * 4; x.fillStyle = K.shade('#a8683e', (k % 3) * 0.06 - 0.06); x.beginPath(); x.ellipse(px, py - r, r, r * 1.2, 0, 0, K.TAU); x.fill(); x.fillRect(px - 6, py - r * 2.4, 12, 10); }
    if (kind === 'pots') { x.fillStyle = '#4a3220'; x.fillRect(cx - 130, -170, 260, 8); for (let k = 0; k < 6; k++) { x.fillStyle = K.shade('#b87a4a', k % 2 ? 0.08 : -0.05); x.beginPath(); x.ellipse(cx - 100 + k * 40, -186, 14, 16, 0, 0, K.TAU); x.fill(); } }
    if (kind === 'cloth') { x.fillStyle = '#4a3220'; x.fillRect(cx - 130, -150, 260, 8); const cs = ['#c9553a', '#2f6e6a', '#e2c47a', '#6a4a8a', '#f2ece0', '#3a5a8a']; for (let k = 0; k < 6; k++) { x.fillStyle = cs[k]; x.fillRect(cx - 120 + k * 42, -228, 34, 78); x.fillStyle = K.rgba('#000000', 0.15); x.fillRect(cx - 120 + k * 42 + 24, -228, 10, 78); } for (let k = 0; k < 5; k++) { x.fillStyle = cs[(k + 2) % 6]; x.beginPath(); x.ellipse(cx - 100 + k * 50, -26, 24, 22, 0, 0, K.TAU); x.fill(); } }
    if (kind === 'dates') { for (let k = 0; k < 4; k++) { x.fillStyle = '#b89a6a'; x.beginPath(); x.ellipse(cx - 100 + k * 66, -36, 30, 36, 0, 0, K.TAU); x.fill(); x.fillStyle = '#6a2a14'; x.beginPath(); x.ellipse(cx - 100 + k * 66, -66, 24, 10, 0, 0, K.TAU); x.fill(); } }
    // the awning: striped cloth sloping out over the front
    const st = kind === 'cloth' ? ['#3a5a8a', '#efe6d0'] : kind === 'dates' ? ['#c9553a', '#f0e4c8'] : ['#8a6a3a', '#e8dcc0'];
    const aw = ow + 90, top = -oh - 40, bot = -oh + 40;
    for (let k = 0; k < 10; k++) {
      const a0 = cx - aw / 2 + (k / 10) * aw, a1 = cx - aw / 2 + ((k + 1) / 10) * aw, b0 = cx - (aw + 60) / 2 + (k / 10) * (aw + 60), b1 = cx - (aw + 60) / 2 + ((k + 1) / 10) * (aw + 60);
      x.fillStyle = st[k % 2]; x.beginPath(); x.moveTo(a0, top); x.lineTo(a1, top); x.lineTo(b1, bot); x.lineTo(b0, bot); x.closePath(); x.fill();
    }
    x.fillStyle = K.rgba('#000000', 0.12); x.fillRect(cx - (aw + 60) / 2, bot - 8, aw + 60, 8);
    for (let k = 0; k < 10; k++) { x.fillStyle = st[k % 2]; x.beginPath(); x.arc(cx - (aw + 60) / 2 + (k + 0.5) * (aw + 60) / 10, bot, (aw + 60) / 20, 0, Math.PI); x.fill(); }
  };
  shop(400, 'pots'); shop(1000, 'dates'); shop(1600, 'cloth');
  x.fillStyle = K.shade(col, -0.12); x.fillRect(0, -24, w, 24);
  return { c, X0: MK.x0 - pad, Y0: FB - h, w: w + 2 * pad, h: h + 6 };
}
// the carpenter's workshop: an open front under a palm-wood lintel, tools on a peg rail, boards leaning outside
const WK = { x0: -900, w: 1800, h: 560, wh: 500 };
function paintWorkshop() {
  const { w, h, wh } = WK, pad = 10;
  const [c, x] = K.mk((w + 2 * pad) * PS, (h + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, h * PS);
  const col = '#d8bd94';
  x.fillStyle = col; x.fillRect(0, -wh, w, wh + 6);
  x.save(); x.beginPath(); x.rect(0, -wh, w, wh + 6); x.clip(); wallTex(x, w, wh, col, 601, 230); bricks(x, w, wh, col, 602); x.restore();
  x.fillStyle = K.shade(col, 0.06); x.fillRect(-4, -wh - 14, w + 8, 16);
  const cx = 900, ow = 560, oh = 300;
  const g = x.createLinearGradient(0, -oh, 0, 0); g.addColorStop(0, '#2a1a10'); g.addColorStop(1, '#5e4028');
  x.fillStyle = g; x.fillRect(cx - ow / 2, -oh, ow, oh);
  x.fillStyle = '#6a4a2c'; x.fillRect(cx - ow / 2 - 20, -oh - 26, ow + 40, 28);
  for (let u = cx - ow / 2 - 10; u < cx + ow / 2 + 10; u += 40) { x.fillStyle = '#4a3220'; x.beginPath(); x.arc(u, -oh - 12, 6, 0, K.TAU); x.fill(); }
  // the peg rail and the tools hanging inside
  x.fillStyle = '#7a5a36'; x.fillRect(cx - ow / 2 + 30, -oh + 60, ow - 60, 10);
  const steel = '#9aa0aa';
  for (const [tx, kind] of [[cx - 200, 'saw'], [cx - 120, 'mallet'], [cx - 50, 'saw'], [cx + 30, 'square'], [cx + 110, 'mallet'], [cx + 190, 'drill']]) {
    x.fillStyle = '#3a2416'; x.fillRect(tx - 3, -oh + 56, 6, 14);
    if (kind === 'saw') { x.fillStyle = steel; x.beginPath(); x.moveTo(tx - 10, -oh + 74); x.lineTo(tx + 10, -oh + 74); x.lineTo(tx + 6, -oh + 170); x.lineTo(tx - 6, -oh + 170); x.closePath(); x.fill(); x.fillStyle = '#8a5a34'; x.fillRect(tx - 12, -oh + 66, 24, 18); }
    if (kind === 'mallet') { x.fillStyle = '#8a6a44'; x.fillRect(tx - 3, -oh + 70, 6, 70); x.fillStyle = '#6a4a2c'; x.fillRect(tx - 16, -oh + 136, 32, 26); }
    if (kind === 'square') { x.fillStyle = '#b89a6a'; x.fillRect(tx - 4, -oh + 70, 8, 90); x.fillRect(tx - 4, -oh + 152, 50, 8); }
    if (kind === 'drill') { x.strokeStyle = '#8a6a44'; x.lineWidth = 5; x.beginPath(); x.arc(tx, -oh + 120, 40, -1.2, 1.2); x.stroke(); x.fillStyle = steel; x.fillRect(tx - 2, -oh + 70, 4, 100); }
  }
  // the workbench inside, boards in the back
  x.fillStyle = '#7a5634'; x.fillRect(cx - 220, -110, 300, 14); x.fillRect(cx - 210, -96, 12, 96); x.fillRect(cx + 60, -96, 12, 96);
  for (let k = 0; k < 7; k++) { x.fillStyle = K.shade('#b8915e', (k % 3) * 0.05 - 0.05); x.save(); x.translate(cx + 150 + k * 16, 0); x.rotate(-0.08); x.fillRect(0, -250, 14, 250); x.restore(); }
  // boards leaning on the wall outside (right), and a stack of cut pieces (left)
  for (let k = 0; k < 6; k++) { x.fillStyle = K.shade('#c49a64', (k % 3) * 0.06 - 0.06); x.save(); x.translate(cx + ow / 2 + 70 + k * 22, 0); x.rotate(-0.12); x.fillRect(0, -330 + k * 8, 18, 330 - k * 8); x.restore(); }
  for (let r = 0; r < 4; r++) for (let k = 0; k < 4 - r; k++) { x.fillStyle = K.shade('#c49a64', ((r + k) % 2) * 0.08 - 0.04); x.fillRect(cx - ow / 2 - 230 + k * 46 + r * 23, -24 - r * 24, 44, 22); x.fillStyle = '#a87a48'; x.beginPath(); x.ellipse(cx - ow / 2 - 230 + k * 46 + r * 23 + 4, -13 - r * 24, 5, 10, 0, 0, K.TAU); x.fill(); }
  x.fillStyle = K.shade(col, -0.12); x.fillRect(0, -24, w, 24);
  return { c, X0: WK.x0 - pad, Y0: FB - h, w: w + 2 * pad, h: h + 6 };
}
// the palm garden's low mud wall (the well stands in front of it)
const GD = { x0: -1100, w: 2200, h: 240, wh: 200 };
function paintGarden() {
  const { w, h, wh } = GD, pad = 10;
  const [c, x] = K.mk((w + 2 * pad) * PS, (h + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, h * PS);
  const col = '#d2b48a';
  x.fillStyle = col; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -wh + 20);
  for (let u = 0; u <= w; u += 40) x.quadraticCurveTo(u + 20, -wh - 12 + 6 * Math.sin(u), u + 40, -wh + 14 + 6 * Math.sin(u * 0.7));
  x.lineTo(w, 0); x.closePath(); x.fill();
  x.save(); x.clip(); wallTex(x, w, wh + 20, col, 701, 200); x.restore();
  x.fillStyle = K.rgba('#7a5a34', 0.25); x.fillRect(0, -22, w, 22);
  // a wooden gate
  x.fillStyle = '#6a4a2c'; x.fillRect(1500, -170, 120, 170); x.fillStyle = '#7e5a36'; for (let k = 0; k < 5; k++) x.fillRect(1504 + k * 23, -166, 19, 166);
  return { c, X0: GD.x0 - pad, Y0: FB - h, w: w + 2 * pad, h: h + 6 };
}
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H); [LO, LOX] = K.mk(W / 2, H / 2);
  A.facade = paintFacade();
  A.lane = paintLane();
  A.far = paintFar();
  A.market = paintMarket();
  A.workshop = paintWorkshop();
  A.garden = paintGarden();
  A.clouds = K.paintSky({ w: 2160, h: 900, seed: 77, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.2, y1: 0.8, cover: 0.32, col: '#e8c8a8', lit: '#fff0d8', litBottom: 0.8, sx: 700, sy: 70, flat: false } });
}
function palm(ctx, cam, t, X, Y, h, ph = 0) {
  const [px, py, z] = K.proj(cam, X, Y, 1), hh = h * z;
  if (px < -400 * z || px > W + 400 * z) return;
  const sway = Math.sin(t * 0.8 + ph) * 0.5 + Math.sin(t * 1.9 + ph) * 0.2;
  const leaf = '#55703e', leafD = K.shade(leaf, -0.25);
  const tx = px + 18 * z + sway * 6 * z, ty = py - hh;
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = '#7a5a3c'; ctx.lineWidth = 24 * z;
  ctx.beginPath(); ctx.moveTo(px, py); ctx.quadraticCurveTo(px + 30 * z, py - hh * 0.5, tx, ty); ctx.stroke();
  ctx.strokeStyle = K.rgba('#000000', 0.22); ctx.lineWidth = 3 * z;
  for (let k = 1; k < 14; k++) { const u = k / 14, cx = K.lerp(px, tx, u) + Math.sin(u * Math.PI) * 18 * z, cy = K.lerp(py, ty, u); ctx.beginPath(); ctx.moveTo(cx - 11 * z, cy); ctx.lineTo(cx + 11 * z, cy - 5 * z); ctx.stroke(); }
  for (let k = 0; k < 11; k++) {
    const a = -Math.PI / 2 + (k / 10 - 0.5) * 3.6 + sway * 0.05 * (k % 2 ? 1 : -1), L = (160 + 40 * (k % 3)) * z;
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.55 + L * 0.32;
    ctx.fillStyle = k % 2 ? leaf : leafD;
    ctx.beginPath(); ctx.moveTo(tx, ty);
    ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.6, ty + Math.sin(a) * L * 0.6 - L * 0.16, ex, ey);
    ctx.quadraticCurveTo(tx + Math.cos(a) * L * 0.5, ty + Math.sin(a) * L * 0.5 + L * 0.03, tx, ty + 4 * z); ctx.fill();
  }
  ctx.restore();
}

// ------------------------------------------------------------------ props
const DATE = '#7a2a14', DATEL = '#a8461e';
function basket(ctx, x, y, s, full = 1, cover = 0) {
  // s: px per world unit; a woven basket standing at (x, y) (bottom centre), 70 wide, 56 high
  const bw = 70 * s, bh = 56 * s;
  ctx.fillStyle = '#a8844e'; ctx.beginPath(); ctx.moveTo(x - bw / 2, y - bh); ctx.lineTo(x + bw / 2, y - bh); ctx.lineTo(x + bw * 0.38, y); ctx.lineTo(x - bw * 0.38, y); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#6a4a24', 0.6); ctx.lineWidth = Math.max(1, 2 * s);
  for (let k = 1; k < 5; k++) { const yy = y - bh * k / 5; ctx.beginPath(); ctx.moveTo(x - bw * (0.38 + 0.12 * k / 5), yy); ctx.lineTo(x + bw * (0.38 + 0.12 * k / 5), yy); ctx.stroke(); }
  if (full > 0.02) {
    for (let k = 0; k < 16; k++) { const px = x + (K.rnd(k, 31) - 0.5) * bw * 0.8, py = y - bh - K.rnd(k, 32) * 14 * s * full; ctx.fillStyle = k % 3 ? DATE : DATEL; ctx.beginPath(); ctx.ellipse(px, py, 6 * s, 4 * s, K.rnd(k, 33), 0, K.TAU); ctx.fill(); }
  }
  ctx.fillStyle = '#c8a466'; ctx.fillRect(x - bw / 2 - 2 * s, y - bh - 3 * s, bw + 4 * s, 6 * s);
  if (cover > 0.01) {
    ctx.save(); ctx.globalAlpha = Math.min(1, cover * 1.5); ctx.fillStyle = '#f4efe2';
    ctx.beginPath(); ctx.moveTo(x - bw / 2 - 6 * s, y - bh + 10 * s); ctx.quadraticCurveTo(x, y - bh - 26 * s * cover, x + bw / 2 + 6 * s, y - bh + 10 * s); ctx.lineTo(x + bw / 2 + 2 * s, y - bh + 26 * s); ctx.lineTo(x - bw / 2 - 2 * s, y - bh + 26 * s); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
}
function scoop(ctx, x, y, s, tip, full) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(tip);
  ctx.fillStyle = '#8a6a44'; ctx.fillRect(-2 * s, -3 * s, 26 * s, 6 * s);
  ctx.fillStyle = '#a8844e'; ctx.beginPath(); ctx.ellipse(32 * s, 0, 13 * s, 9 * s, 0, 0, Math.PI); ctx.fill();
  if (full) for (let k = 0; k < 4; k++) { ctx.fillStyle = k % 2 ? DATE : DATEL; ctx.beginPath(); ctx.ellipse(26 * s + k * 5 * s, -2 * s - (k % 2) * 3 * s, 5 * s, 3.4 * s, 0, 0, K.TAU); ctx.fill(); }
  ctx.restore();
}
// the hand saw (screen): handle at (x, y), the blade along angle ang, L = blade length (px)
function drawSaw(ctx, x, y, ang, L) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  const w0 = L * 0.21, w1 = L * 0.1;
  ctx.fillStyle = '#b8bcc4';
  ctx.beginPath(); ctx.moveTo(L * 0.04, -w0 * 0.5); ctx.lineTo(L, -w1 * 0.5); ctx.lineTo(L, w1 * 0.5); ctx.lineTo(L * 0.04, w0 * 0.5); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#8d929c';
  for (let i = 0; i < 16; i++) { const u0 = 0.06 + (i / 16) * 0.93, u1 = u0 + 0.93 / 16, yb = K.lerp(w0, w1, u0) * 0.5; ctx.beginPath(); ctx.moveTo(L * u0, yb); ctx.lineTo(L * (u0 + u1) / 2, yb + L * 0.03); ctx.lineTo(L * u1, K.lerp(w0, w1, u1) * 0.5); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = '#8a5a34'; ctx.beginPath(); ctx.ellipse(-L * 0.04, 0, L * 0.12, L * 0.14, 0, 0, K.TAU); ctx.fill();
  ctx.fillStyle = '#3a2416'; ctx.beginPath(); ctx.ellipse(-L * 0.05, 0, L * 0.055, L * 0.075, 0, 0, K.TAU); ctx.fill();
  ctx.restore();
}

// ------------------------------------------------------------------ sky and the generic set
function sky(ctx, cam, t) {
  const hz = cam.hy - 40 * cam.z, g = ctx.createLinearGradient(0, hz - 1600, 0, hz + 30);
  g.addColorStop(0, '#3d6aa8'); g.addColorStop(0.45, '#8db0d4'); g.addColorStop(0.8, '#f2d6a8'); g.addColorStop(1, '#f6c88a');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const sx = 0.12 * W - cam.x * 0.02, sy = hz - 720;
  K.glow(ctx, sx, sy, 700, '#ffd8a0', 0.4); K.sun(ctx, sx, sy, 34, 1, { col: '#fff2d6', halo: '#ffd28c' });
  const c = A.clouds, cw = c.width, drift = -(t * 9 + cam.x * 0.03);
  ctx.save(); ctx.globalAlpha = 0.6; for (let x = ((drift % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(c, x, hz - 1500, cw, c.height); ctx.restore();
}
// screen point of the far minaret's gallery for a set whose far layer starts at world X fx (parallax 0.5)
// lift: how high the far town is raised so that it shows above the near walls of the set
function farPt(cam, fx, lift) { return K.proj(cam, fx + FAR.MIN, FB - lift - FAR.GAL - 46, 0.5); }
function far(ctx, cam, fx, lift) { K.drawLayer(ctx, cam, { variants: [A.far], p: 0.5, x0: fx, y0: FB - lift - FAR.h }, 0); }
function sprite(ctx, cam, S) { const [x0, y0, z] = K.proj(cam, S.X0, S.Y0, 1); ctx.drawImage(S.c, x0, y0, S.w * z, S.h * z); }
function castShadow(ctx, sx, sy, s, al = 1) {
  ctx.save(); ctx.globalAlpha = 0.2 * al; ctx.translate(sx, sy); ctx.transform(1, 0, 1.1, 0.13, 0, 0);
  ctx.drawImage(K.glowSprite('#1a0e06'), -s * 0.16, -s, s * 0.32, s); ctx.restore();
}
function drawMan(ctx, cam, a, L = LIGHT) {
  const [x, y, z] = K.proj(cam, a.X, a.Y, 1), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  a.sx = x; a.sy = y; a.s = s;
  if (x < -s || x > W + s || al <= 0.01) return a;
  if (!a.noShadow) castShadow(ctx, x, y, s, al);
  K.figure(ctx, x, y, s, a.facing, a.pose, a.look, L, { shadowA: 0.3 * al, alpha: al });
  return a;
}
// draw a list of {Y, f} in depth order
function layer(list) { list.sort((p, q) => p.Y - q.Y); for (const it of list) it.f(); }
function finish(ctx, t) {
  grade(ctx, '#ffdcb4', 0.12);
  K.motes(ctx, t, { n: 28, y0: 400, y1: 1750, col: '#ffe8bf', a: 0.24, r: [1.2, 3], rise: 7, seed: 93 });
}

// ------------------------------------------------------------------ the market (world X 0 = the seller's stall)
const CTR = { X0: -70, X1: 150, Y: GY - 26, top: 128 };              // the counter in front of the seller
const BASK = [{ X: 10 }, { X: 92 }];                                  // baskets on the counter
const HEARD_M = 11.9;                                                 // the first ring reaches the market
// the seller: three scoops into the customer's basket, the third stops in mid-air (the call), then laid back (15.0)
function stateS(t) {
  const a = { who: 'S', look: LK.S, X: -10, Y: GY - 52, facing: 1, sc: 1 };
  const A0 = [0.27, -0.33], B0 = [0.4, -0.33];                         // the basket on the counter -> above the customer's basket
  let hn = REST[1], tip = 0, full = false, tilt = 0.06;
  if (t >= 4.31 && t < HEARD_M) {
    const ph = ((t - 4.31) % 2.2) / 2.2;
    const u = ph < 0.25 ? 0 : ph < 0.55 ? io(ph, 0.25, 0.55) : ph < 0.75 ? 1 : 1 - io(ph, 0.75, 1);
    hn = mixP(A0, B0, u); hn = [hn[0], hn[1] - 0.04 * Math.sin(Math.PI * u)];
    tip = ph > 0.55 && ph < 0.75 ? 0.9 * pulse(ph, 0.55, 0.62, 0.68, 0.75) : 0;
    full = ph > 0.12 && ph < 0.62; tilt = 0.14;
  } else if (t >= HEARD_M && t < 15.0) {
    const ph0 = ((HEARD_M - 4.31) % 2.2) / 2.2, u0 = ph0 < 0.25 ? 0 : ph0 < 0.55 ? io(ph0, 0.25, 0.55) : 1;
    hn = mixP(A0, B0, u0); full = true;                                 // frozen in mid-air
    tilt = K.lerp(0.14, -0.1, io(t, HEARD_M, HEARD_M + 0.5));
  } else if (t >= 15.0) {
    hn = mixP(mixP(A0, B0, io(0.45, 0.25, 0.55)), [0.22, -0.3], io(t, 15.0, 15.5)); full = true;
    hn = mixP(hn, REST[1], io(t, 15.6, 16.2)); tilt = -0.1;
  }
  if (t >= 32.0) {                                                    // the call is over: he covers his dates (32.0–33.2)
    tilt = K.lerp(-0.1, 0.12, io(t, 32.0, 32.4));
    hn = mixP(REST[1], [0.3, -0.36], pulse(t, 32.1, 32.5, 33.0, 33.4));
  }
  if (t >= HEARD_M && t < CALL_END) tilt += 0.05 * nod(t, HEARD_M);
  a.pose = K.standPose({ lean: t >= 4.31 && t < HEARD_M ? 0.08 : 0.02, hands: [REST[0], hn], headTilt: tilt + breathe(t) });
  a.scoop = t < 15.6; a.tip = tip; a.full = full;
  a.scoopDown = t >= 15.5;
  if (t >= 33.6) {                                                     // he comes round the counter and walks off right
    const d = (t - 33.6) * 150;
    a.X = -10 + d; a.Y = K.lerp(GY - 52, GY + 16, io(t, 33.6, 34.6)); a.pose = K.walkPose(d / MH, { lean: 0.05 });
  }
  return a;
}
// the customer: holds out his basket; at the call he turns round to face the minaret (right) and answers
function stateBu(t) {
  const a = { who: 'Bu', look: LK.Bu, X: 240, Y: GY + 8, facing: -1, sc: 1 };
  const hold = [[0.2, -0.44], [0.24, -0.43]];
  let hands = hold, tilt = 0.08;
  a.facing = t < HEARD_M + 0.5 ? -1 : 1;
  if (t >= HEARD_M + 0.5) { hands = [[0.14, -0.42], [0.18, -0.41]]; tilt = -0.12 + 0.05 * nod(t, HEARD_M); }
  else if (t >= HEARD_M) tilt = K.lerp(0.08, -0.08, io(t, HEARD_M, HEARD_M + 0.4));
  a.pose = K.standPose({ hands, headTilt: tilt + breathe(t, 1) });
  if (t >= 34.2) { const d = (t - 34.2) * 150; a.X = 240 + d; a.pose = K.walkPose(d / MH, { lean: 0.05 }); a.facing = 1; }
  a.basket = true;
  return a;
}
// the passer-by: walks in from the left; at the call he stops and lifts his head (12.3)
function statePa(t) {
  const a = { who: 'Pa', look: LK.Pa, Y: GY + 44, facing: 1, sc: 1.02 }, v = 95, t0 = 4.4, tStop = 12.4;
  if (t < tStop) { a.X = -1150 + v * (t - t0); a.pose = K.walkPose(v * (t - t0) / MH, { lean: 0.05 }); return a; }
  a.X = -1150 + v * (tStop - t0);
  if (t < 34.0) {
    const w = K.walkPose(v * (tStop - t0) / MH, { lean: 0.05 });
    a.pose = lerpPose(w, K.standPose({ headTilt: -0.12 + 0.05 * nod(t, HEARD_M + 0.3) }), io(t, tStop, tStop + 0.4));
    return a;
  }
  const d = (t - 34.0) * 140; a.X += d; a.pose = K.walkPose((v * (tStop - t0) + d) / MH, { lean: 0.05 });
  return a;
}
function marketSet(ctx, cam, t, o = {}) {
  sky(ctx, cam, t);
  far(ctx, cam, MF, 430);
  K.drawLayer(ctx, cam, { variants: [A.lane], p: 1, x0: -1200, y0: FB - 4, tile: true }, 0);
  const S = stateS(t), Bu = stateBu(t), Pa = statePa(t);
  const list = [{ Y: FB - 2, f: () => sprite(ctx, cam, A.market) }];
  list.push({ Y: S.Y, f: () => {
    drawMan(ctx, cam, S, LIGHT);
    if (S.scoop && !S.scoopDown) { const h = handScr(S, 1); scoop(ctx, h[0], h[1], cam.z, S.tip, S.full); }
  } });
  list.push({ Y: CTR.Y, f: () => counter(ctx, cam, t, S) });
  list.push({ Y: Bu.Y, f: () => {
    drawMan(ctx, cam, Bu, LIGHT);
    const h0 = handScr(Bu, 0), h1 = handScr(Bu, 1); basket(ctx, (h0[0] + h1[0]) / 2, (h0[1] + h1[1]) / 2 + 36 * cam.z, cam.z * 0.8, K.clamp((t - 6.0) / 6) * 0.9 + 0.1);
  } });
  list.push({ Y: Pa.Y, f: () => drawMan(ctx, cam, Pa, LIGHT) });
  layer(list);
  const fp = farPt(cam, MF, 430);
  rings(ctx, fp[0], fp[1], t, PUL, { sp: 700, a: 0.55 });
  if (o.answers !== false) { answer(ctx, S, t, HEARD_M); answer(ctx, Bu, t, HEARD_M + 0.5); answer(ctx, Pa, t, HEARD_M + 0.3); }
  finish(ctx, t);
}
const MF = -1700;                                                     // the market's far layer: the minaret beyond the roofs on the right
function counter(ctx, cam, t, S) {
  const p = (X, Y) => K.proj(cam, X, Y, 1), z = cam.z;
  const [x0, y0] = p(CTR.X0, CTR.Y), [x1] = p(CTR.X1, CTR.Y), top = y0 - CTR.top * z;
  ctx.save(); ctx.globalAlpha = 0.3; ctx.drawImage(K.glowSprite('#000000'), x0 - 20 * z, y0 - 10 * z, x1 - x0 + 40 * z, 20 * z); ctx.restore();
  const g = ctx.createLinearGradient(0, top, 0, y0); g.addColorStop(0, '#9a7448'); g.addColorStop(1, '#6a4a2c');
  ctx.fillStyle = g; ctx.fillRect(x0, top + 10 * z, x1 - x0, y0 - top - 10 * z);
  ctx.fillStyle = '#b08a5a'; ctx.fillRect(x0 - 8 * z, top, x1 - x0 + 16 * z, 12 * z);
  ctx.strokeStyle = K.rgba('#3a2414', 0.4); ctx.lineWidth = 2 * z; for (let u = x0 + 30 * z; u < x1; u += 40 * z) { ctx.beginPath(); ctx.moveTo(u, top + 14 * z); ctx.lineTo(u, y0); ctx.stroke(); }
  const cover = io(t, 32.2, 33.2);
  for (const [k, b] of BASK.entries()) { const [bx] = p(b.X, 0); basket(ctx, bx, top, z, k === 0 ? 1 - 0.3 * K.clamp((t - 4.3) / 7.6) : 1, cover); }
  if (S.scoopDown) { const [bx] = p(BASK[0].X + 18, 0); scoop(ctx, bx, top - 50 * z, z, -0.5, false); }
}

// ------------------------------------------------------------------ the workshop (world X 0 = the carpenter's bench)
const HEARD_W = 21.15;
const XB = -170, YB = GY - 10;
const SAWD = [0.77, 0.64], SAWH0 = [0.15, -0.65], SAWLEN = 0.11, BLADE = 0.27, TOPY = -0.5, THICK = 0.07;
const CUTX = SAWH0[0] + ((TOPY - SAWH0[1]) / SAWD[1]) * SAWD[0];
const BEAM = { a: 0.2, b: 1.0, legs: [0.45, 0.88] };
function stroke(t) { return 0.5 - 0.5 * Math.sin((2 * Math.PI * (t - 19.6)) / 0.6); }
function stateCa(t) {
  const a = { who: 'Ca', look: LK.Ca, X: XB, Y: YB, facing: 1, sc: 1 };
  if (t < HEARD_W) {
    const u = t < 19.6 ? 0.5 : stroke(t), d = K.clamp((t - 19.6) / 6) * THICK * 0.6;
    const h = [SAWH0[0] + SAWD[0] * SAWLEN * u, SAWH0[1] + SAWD[1] * SAWLEN * u + d];
    a.pose = K.standPose({ lean: 0.12, hands: [[h[0] - 0.03, h[1] + 0.06], h], headTilt: 0.22 });
    a.saw = true; a.sawU = u; a.depth = d;
    return a;
  }
  const u0 = stroke(HEARD_W), d0 = K.clamp((HEARD_W - 19.6) / 6) * THICK * 0.6, h0 = [SAWH0[0] + SAWD[0] * SAWLEN * u0, SAWH0[1] + SAWD[1] * SAWLEN * u0 + d0];
  // the saw stays in his hand in the cut (21.15-21.9), then he lays it on the beam (21.9-22.4), straightens, lifts his head
  const lay = io(t, 21.9, 22.4), up = io(t, 22.4, 23.0);
  const hn = mixP(mixP(h0, [0.5, -0.5], lay), REST[1], up), hf = mixP([h0[0] - 0.03, h0[1] + 0.06], REST[0], io(t, 21.6, 22.2));
  const tilt = K.lerp(0.22, -0.12, io(t, 21.3, 22.0)) + (t > 22.0 ? 0.05 * nod(t, HEARD_W) : 0);
  a.pose = K.standPose({ lean: K.lerp(0.12, 0.0, up), hands: [hf, hn], headTilt: tilt + breathe(t, 2) });
  a.saw = lay < 0.999; a.sawU = u0; a.depth = d0; a.sawLay = lay;
  return a;
}
function workshopSet(ctx, cam, t) {
  sky(ctx, cam, t);
  far(ctx, cam, WF, 400);
  K.drawLayer(ctx, cam, { variants: [A.lane], p: 1, x0: -1200, y0: FB - 4, tile: true }, 0);
  const C = stateCa(t);
  const list = [{ Y: FB - 2, f: () => sprite(ctx, cam, A.workshop) }];
  list.push({ Y: YB - 1, f: () => bench(ctx, cam, t, C) });
  list.push({ Y: YB, f: () => {
    drawMan(ctx, cam, C, LIGHT);
    if (C.saw) {
      const z = cam.z, s = MH * z, [gx, gy] = K.proj(cam, XB, YB, 1);
      if (C.sawLay > 0) { const h = handScr(C, 1); drawSaw(ctx, h[0], h[1], K.lerp(Math.atan2(SAWD[1], SAWD[0]), -0.05, C.sawLay), BLADE * s); }
      else { const h = handScr(C, 1); drawSaw(ctx, h[0], h[1], Math.atan2(SAWD[1], SAWD[0]), BLADE * s); }
      if (t > 19.6 && t < HEARD_W) K.emit(t, { rate: 30, life: 0.7, t0: 19.6, t1: HEARD_W, seed: 5 }, (k, age, u, r) => {
        const x = gx + (CUTX + 0.01) * s + (r(1) - 0.5) * 0.03 * s, y = gy + (TOPY + THICK) * s + u * u * 0.45 * s;
        ctx.fillStyle = K.rgba('#f0d8a8', 0.8 * (1 - u)); ctx.fillRect(x, y, 2.5 * z, 2.5 * z);
      });
    }
  } });
  layer(list);
  const fp = farPt(cam, WF, 400);
  rings(ctx, fp[0], fp[1], t, PUL, { sp: 700, a: 0.55, from: 18.0 });
  answer(ctx, C, t, HEARD_W + 0.8);
  finish(ctx, t);
}
const WF = -1760;
function bench(ctx, cam, t, C) {
  const z = cam.z, s = MH * z, [gx, gy] = K.proj(cam, XB, YB, 1);
  const X = (u) => gx + u * s, Y = (v) => gy + v * s;
  for (const u of BEAM.legs) {
    ctx.fillStyle = '#6a4a2c';
    for (const d of [-0.05, 0.05]) { ctx.beginPath(); ctx.moveTo(X(u) - 0.012 * s, Y(TOPY + THICK)); ctx.lineTo(X(u + d) - 0.012 * s, Y(0)); ctx.lineTo(X(u + d) + 0.012 * s, Y(0)); ctx.lineTo(X(u) + 0.012 * s, Y(TOPY + THICK)); ctx.closePath(); ctx.fill(); }
    ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), X(u - 0.08), Y(0) - 0.012 * s, 0.16 * s, 0.024 * s); ctx.restore();
  }
  const g = ctx.createLinearGradient(0, Y(TOPY), 0, Y(TOPY + THICK)); g.addColorStop(0, '#e0b67e'); g.addColorStop(0.25, '#c49a64'); g.addColorStop(1, '#94703e');
  ctx.fillStyle = g; ctx.fillRect(X(BEAM.a), Y(TOPY), (BEAM.b - BEAM.a) * s, THICK * s);
  ctx.strokeStyle = K.rgba('#6a4a2c', 0.5); ctx.lineWidth = Math.max(1, s * 0.0025);
  for (let k = 0; k < 3; k++) { const yy = Y(TOPY + THICK * (0.28 + 0.24 * k)); ctx.beginPath(); ctx.moveTo(X(BEAM.a), yy); for (let u = BEAM.a; u <= BEAM.b; u += 0.04) ctx.lineTo(X(u), yy + Math.sin(u * 40 + k) * s * 0.002); ctx.stroke(); }
  if (C.depth > 0) { ctx.fillStyle = '#3a2414'; ctx.fillRect(X(CUTX) - 0.004 * s, Y(TOPY), 0.008 * s, THICK * s * K.clamp(C.depth / THICK)); }
  if (!C.saw) drawSaw(ctx, X(0.58), Y(TOPY) - 0.012 * s, -0.05, BLADE * s);
  const heap = K.clamp((Math.min(t, HEARD_W) - 19.6) / 8) + 0.15;
  ctx.fillStyle = '#e2c28e'; ctx.beginPath(); ctx.ellipse(X(CUTX + 0.02), Y(0) - 0.004 * s, (0.03 + 0.1 * heap) * s, (0.008 + 0.018 * heap) * s, 0, Math.PI, 0); ctx.fill();
}

// ------------------------------------------------------------------ the well in the palm garden
const HEARD_G = 26.8;
const WELL = { X: 120, Y: GY - 24, R: 78, HR: 92, PX: 120, PY: GY - 24 - 300 };
function stateF(t) {
  const a = { who: 'F', look: LK.F, X: -90, Y: GY + 6, facing: 1, sc: 1 };
  // hand over hand on the rope (period 1.1 s) until the call reaches him; then he holds it still and lifts his head
  const hi = [0.3, -0.66], lo = [0.22, -0.42];
  let hf, hn, lean = 0.1, tilt = 0.08;
  if (t < HEARD_G) {
    const ph = ((t - 25.0) / 1.1 % 1 + 1) % 1;
    const u = ph < 0.5 ? io(ph, 0, 0.5) : 1 - io(ph, 0.5, 1);
    hn = mixP(hi, lo, u); hf = mixP(lo, hi, u); lean = 0.1 + 0.06 * Math.sin(ph * K.TAU);
  } else {
    hn = mixP(hi, [0.27, -0.56], io(t, HEARD_G, HEARD_G + 0.4)); hf = mixP(lo, [0.25, -0.46], io(t, HEARD_G, HEARD_G + 0.4));
    lean = K.lerp(0.1, 0.03, io(t, HEARD_G, HEARD_G + 0.6)); tilt = K.lerp(0.08, -0.12, io(t, HEARD_G + 0.1, HEARD_G + 0.6)) + 0.05 * nod(t, HEARD_G + 0.4);
  }
  a.pose = K.standPose({ lean, hands: [hf, hn], headTilt: tilt + breathe(t, 3) });
  return a;
}
function gardenSet(ctx, cam, t) {
  sky(ctx, cam, t);
  far(ctx, cam, GF, 130);
  K.drawLayer(ctx, cam, { variants: [A.lane], p: 1, x0: -1200, y0: FB - 4, tile: true }, 0);
  const F = stateF(t);
  const list = [{ Y: FB - 2, f: () => sprite(ctx, cam, A.garden) }];
  for (const [X, h, ph] of [[-520, 620, 0.4], [-860, 560, 1.7], [480, 660, 2.6], [820, 600, 3.3]]) list.push({ Y: FB - 3, f: () => palm(ctx, cam, t, X, FB - 20, h, ph) });
  list.push({ Y: WELL.Y - 2, f: () => wellBack(ctx, cam, t) });
  list.push({ Y: F.Y, f: () => { drawMan(ctx, cam, F, LIGHT); rope(ctx, cam, t, F); } });
  list.push({ Y: WELL.Y + 1, f: () => wellFront(ctx, cam, t) });
  layer(list);
  const fp = farPt(cam, GF, 130);
  rings(ctx, fp[0], fp[1], t, PUL, { sp: 700, a: 0.55, from: 24.0 });
  answer(ctx, F, t, HEARD_G + 0.4);
  finish(ctx, t);
}
const GF = -1720;
function wellBack(ctx, cam, t) {
  const p = (X, Y) => K.proj(cam, X, Y, 1), z = cam.z;
  // the posts and the cross-bar with the pulley
  for (const dx of [-70, 70]) { const [x, y] = p(WELL.X + dx, WELL.Y - 10), [, yt] = p(0, WELL.PY - 14); ctx.fillStyle = '#6a4a2c'; ctx.fillRect(x - 9 * z, yt, 18 * z, y - yt); }
  const [x0, yb] = p(WELL.X - 90, WELL.PY - 14), [x1] = p(WELL.X + 90, 0);
  ctx.fillStyle = '#7a5634'; ctx.fillRect(x0, yb - 8 * z, x1 - x0, 16 * z);
  const [px, py] = p(WELL.PX, WELL.PY);
  ctx.fillStyle = '#4a3220'; ctx.beginPath(); ctx.arc(px, py, 18 * z, 0, K.TAU); ctx.fill();
  ctx.save(); ctx.translate(px, py); ctx.rotate(t < HEARD_G ? (t - 25) * 3 : (HEARD_G - 25) * 3); ctx.strokeStyle = '#8a6a44'; ctx.lineWidth = 3 * z;
  for (let k = 0; k < 3; k++) { ctx.rotate(Math.PI / 3); ctx.beginPath(); ctx.moveTo(-15 * z, 0); ctx.lineTo(15 * z, 0); ctx.stroke(); } ctx.restore();
  // the rope down into the well
  const [, wy] = p(0, WELL.Y - WELL.HR);
  ctx.strokeStyle = '#c8a46a'; ctx.lineWidth = 3 * z; ctx.beginPath(); ctx.moveTo(px + 16 * z, py); ctx.lineTo(px + 16 * z, wy + 10 * z); ctx.stroke();
  // the back of the well's rim (dark water inside)
  const [wx, wyy] = p(WELL.X, WELL.Y - WELL.HR);
  ctx.fillStyle = '#2a2420'; ctx.beginPath(); ctx.ellipse(wx, wyy, WELL.R * z, 18 * z, 0, 0, K.TAU); ctx.fill();
}
function wellFront(ctx, cam, t) {
  const p = (X, Y) => K.proj(cam, X, Y, 1), z = cam.z;
  const [wx, wy] = p(WELL.X, WELL.Y), [, wt] = p(0, WELL.Y - WELL.HR);
  ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(K.glowSprite('#000000'), wx - WELL.R * 1.3 * z, wy - 12 * z, WELL.R * 2.6 * z, 24 * z); ctx.restore();
  const g = ctx.createLinearGradient(wx - WELL.R * z, 0, wx + WELL.R * z, 0); g.addColorStop(0, '#d8c09a'); g.addColorStop(0.5, '#bfa47a'); g.addColorStop(1, '#8a7050');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(wx - WELL.R * z, wt); ctx.lineTo(wx - WELL.R * z, wy); ctx.ellipse(wx, wy, WELL.R * z, 18 * z, 0, Math.PI, 0, true); ctx.lineTo(wx + WELL.R * z, wt); ctx.ellipse(wx, wt, WELL.R * z, 18 * z, 0, 0, Math.PI, false); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = K.rgba('#5a4430', 0.35); ctx.lineWidth = 2 * z;
  for (let k = 1; k < 4; k++) { const yy = K.lerp(wt, wy, k / 4); ctx.beginPath(); ctx.ellipse(wx, yy, WELL.R * z, 18 * z, 0, 0, Math.PI); ctx.stroke(); }
  for (let k = 0; k < 7; k++) { const xx = wx + (k / 6 - 0.5) * 1.7 * WELL.R * z, yy = K.lerp(wt, wy, (k % 2) ? 0.35 : 0.65) + 14 * z; ctx.beginPath(); ctx.moveTo(xx, yy - 18 * z); ctx.lineTo(xx, yy + 10 * z); ctx.stroke(); }
  ctx.strokeStyle = '#e2cca6'; ctx.lineWidth = 9 * z; ctx.beginPath(); ctx.ellipse(wx, wt, WELL.R * z, 18 * z, 0, 0, K.TAU); ctx.stroke();
  // a clay jar waiting by the well
  const [jx, jy] = p(WELL.X + 130, WELL.Y + 20);
  ctx.fillStyle = '#a8683e'; ctx.beginPath(); ctx.ellipse(jx, jy - 40 * z, 30 * z, 40 * z, 0, 0, K.TAU); ctx.fill(); ctx.fillRect(jx - 12 * z, jy - 92 * z, 24 * z, 20 * z);
  ctx.fillStyle = K.rgba('#000000', 0.18); ctx.beginPath(); ctx.ellipse(jx + 10 * z, jy - 38 * z, 18 * z, 36 * z, 0, 0, K.TAU); ctx.fill();
}
// the rope from the pulley to his hands, and its slack end on the ground behind him
function rope(ctx, cam, t, F) {
  const [px, py] = K.proj(cam, WELL.PX, WELL.PY, 1), z = cam.z;
  const h1 = handScr(F, 1), h0 = handScr(F, 0), up = h1[1] < h0[1] ? h1 : h0, dn = h1[1] < h0[1] ? h0 : h1;
  ctx.strokeStyle = '#c8a46a'; ctx.lineWidth = 3 * z; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(px - 16 * z, py); ctx.lineTo(up[0], up[1]); ctx.lineTo(dn[0], dn[1]);
  const [gx, gy] = K.proj(cam, F.X - 40, F.Y + 4, 1);
  ctx.quadraticCurveTo(dn[0] - 30 * z, gy - 10 * z, gx, gy); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(gx - 20 * z, gy, 26 * z, 7 * z, 0, 0, K.TAU); ctx.stroke();
}

// ------------------------------------------------------------------ the mosque (world X 0 = its door; the minaret at X 300)
const MIN = { X: 300, GY: FB - 930 };                                 // the gallery floor of the minaret (world)
function muezzin(t) {
  const up = io(t, 8.9, 9.5);
  const a = { who: 'Mu', look: LK.Mu, X: MIN.X + 6, Y: MIN.GY, facing: -1, sc: 0.36, noShadow: true };
  a.pose = K.standPose({ hands: [mixP(REST[0], EARS[0], up), mixP(REST[1], EARS[1], up)], headTilt: -0.08 * up + 0.03 * Math.sin(t * 2.7) * up });
  if (t > CALL_END) { const dn = io(t, CALL_END, CALL_END + 0.6); a.pose = K.standPose({ hands: [mixP(EARS[0], REST[0], dn), mixP(EARS[1], REST[1], dn)] }); }
  return a;
}
// the men arriving at the mosque (35.6–41.6): the seller and his customer from the left, the carpenter and the man of the
// well from the right; each goes in through the door
function arrivals(t) {
  const out = [], v = 150;
  for (const [look, X0, t0, Y, k] of [[LK.S, -760, 35.4, GY + 10, 0], [LK.Bu, -900, 35.6, GY + 18, 1], [LK.Ca, 760, 36.2, GY + 4, 2], [LK.F, 980, 36.6, GY + 14, 3], [LK.Pa, -1000, 37.2, GY + 22, 4]]) {
    const dir = X0 < 0 ? 1 : -1, tDoor = t0 + Math.abs(X0) / v;
    const a = { who: `R${k}`, look, X: X0 + dir * v * (t - t0), Y, facing: dir, sc: 1 };
    a.pose = K.walkPose(v * Math.max(0, t - t0) / MH, { lean: 0.05 });
    if (t > tDoor) { const u = io(t, tDoor, tDoor + 0.9); a.X = K.lerp(0, 6 * dir, u); a.Y = K.lerp(Y, FB + 4, u); a.sc = K.lerp(1, 0.9, u); a.alpha = 1 - K.sstep(0.5, 1, u); if (u >= 1) a.alpha = 0; }
    out.push(a);
  }
  return out;
}
function mosqueSet(ctx, cam, t, o = {}) {
  sky(ctx, cam, t);
  far(ctx, cam, -2600, 280);
  K.drawLayer(ctx, cam, { variants: [A.lane], p: 1, x0: -1200, y0: FB - 4, tile: true }, 0);
  const list = [{ Y: FB - 2, f: () => sprite(ctx, cam, A.facade) }];
  list.push({ Y: FB - 1, f: () => { const [dx, dy, z] = K.proj(cam, 0, FB - 120, 1); K.glow(ctx, dx, dy, 150 * z, '#ffc878', 0.3, 'lighter', 1.5); } });
  for (const [X, h, ph] of [[-760, 640, 0], [-1180, 600, 1.3], [1200, 660, 2.1]]) list.push({ Y: FB - 3, f: () => palm(ctx, cam, t, X, FB - 30, h, ph) });
  const mu = muezzin(t);
  list.push({ Y: FB - 1.5, f: () => {
    if (o.noMu) return;
    drawMan(ctx, cam, mu, LIGHT);
    // the gallery's parapet in front of his legs
    const p = (X, Y) => K.proj(cam, X, Y, 1), z = cam.z, [x0, y0] = p(MIN.X - 82, MIN.GY - 56), [x1, y1] = p(MIN.X + 82, MIN.GY);
    const col = '#e3d2b0';
    ctx.fillStyle = K.shade(col, 0.1); ctx.fillRect(x0, y1, x1 - x0, 22 * z);
    for (let u = x0 + 4 * z; u < x1 - 4 * z; u += 16 * z) { ctx.fillStyle = K.shade(col, -0.05); ctx.fillRect(u, y0 + 6 * z, 8 * z, 50 * z); }
    ctx.fillStyle = K.shade(col, 0.1); ctx.fillRect(x0, y0, x1 - x0, 10 * z);
  } });
  for (const a of (o.men || [])) list.push({ Y: a.Y, f: () => drawMan(ctx, cam, a, LIGHT) });
  layer(list);
  if (o.rings !== false) { const [hx, hy] = mu.sx ? headScr(mu) : [0, 0]; if (mu.sx) rings(ctx, hx, hy, t, PUL, { sp: 190 * cam.z, life: 2.2, a: 0.6, w: 8, r0: 0.32 * mu.s }); }
  if (o.doves) doves(ctx, cam, t);
  finish(ctx, t);
}
function doves(ctx, cam, t) {
  ctx.save(); ctx.strokeStyle = K.rgba('#f6efe2', 0.9); ctx.lineCap = 'round';
  for (let k = 0; k < 7; k++) {
    const a = t * 0.35 + k * 0.9, [mx, my] = K.proj(cam, 300, FB - 1150, 1), r = (240 + 40 * Math.sin(k)) * cam.z;
    const x = mx + Math.cos(a) * r, y = my + Math.sin(a) * r * 0.35 - 60 * cam.z, fl = Math.sin(t * 12 + k * 2), w = 12 * Math.max(0.7, cam.z);
    ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - w, y - fl * 5); ctx.quadraticCurveTo(x - w * 0.4, y - 4, x, y); ctx.quadraticCurveTo(x + w * 0.4, y - 4, x + w, y - fl * 5); ctx.stroke();
  }
  ctx.restore();
}

// ------------------------------------------------------------------ the shots
// cover: the market, the two men stand still, heads lifted to the minaret; the rings in the air
function S0(ctx, t) { marketSet(ctx, cl(100 + 6 * t, 1.36 + 0.01 * t, 1830), 15.75 + 0.3 * t); }
// the town in the golden afternoon: the mosque and its minaret (the camera comes down along the minaret)
function S1a(ctx, t) {
  const u = io(t, 0.6, 5.2);
  mosqueSet(ctx, cl(K.lerp(260, 120, u), K.lerp(0.8, 0.86, u), K.lerp(2500, 1820, u)), t, { rings: false, noMu: true });
}
// the market: the seller scoops dates into the customer's basket; a passer-by walks through
function S1b(ctx, t) { marketSet(ctx, cl(kf(t, [[4.6, 260], [9.2, 120]]), kf(t, [[4.6, 0.92], [9.2, 1.0]]), 1800), t, { answers: false }); }
// the minaret close: the muezzin raises his hands to his ears; the first rings go out
function S2a(ctx, t) {
  const u = io(t, 8.6, 11.8);
  mosqueSet(ctx, cl(K.lerp(330, 300, u), K.lerp(2.0, 2.3, u), K.lerp(3220, 3320, u)), t);
}
// the market: the ring passes over the roofs; the scoop stops; the customer turns; the passer-by stops
function S2b(ctx, t) { marketSet(ctx, cl(kf(t, [[11.0, -120], [14.4, -60]]), kf(t, [[11.0, 0.86], [14.4, 0.9]]), 1760), t); }
// the two men answer, phrase after phrase
function S3(ctx, t) { marketSet(ctx, cl(kf(t, [[13.6, 90], [19.8, 130]]), kf(t, [[13.6, 1.35], [19.8, 1.5]]), 1850), t); }
// the carpenter
function S4(ctx, t) { workshopSet(ctx, cl(kf(t, [[19.0, -40], [21.2, 10], [25.6, 60]]), kf(t, [[19.0, 1.5], [21.2, 1.6], [25.6, 1.35]]), 1820), t); }
// the man at the well
function S5(ctx, t) { gardenSet(ctx, cl(kf(t, [[24.8, 120], [31.0, 40]]), kf(t, [[24.8, 1.1], [31.0, 1.28]]), 1800), t); }
// the call is over: the seller covers his dates; they walk off
function S6(ctx, t) { marketSet(ctx, cl(kf(t, [[30.0, 60], [36.0, 320]]), kf(t, [[30.0, 1.05], [36.0, 1.0]]), 1800), t); }
// the men arrive at the mosque and go in
function S7(ctx, t) { mosqueSet(ctx, cl(kf(t, [[35.0, -40], [42.0, 20]]), kf(t, [[35.0, 0.98], [42.0, 0.92]]), 1800), t, { men: arrivals(t), rings: false, doves: true }); }
// the mosque and its minaret in the evening gold (the hadith page over it)
function S8(ctx, t) {
  const u = io(t, 41.0, 52.6);
  mosqueSet(ctx, cl(K.lerp(120, 200, u), K.lerp(0.74, 0.8, u), K.lerp(1880, 1860, u)), t, { men: arrivals(t), rings: false, doves: true });
}
const SHOTS = [[0, S0, 0], [1.0, S1a, 0.8], [5.0, S1b, 0.7], [9.0, S2a, 0.6], [11.6, S2b, 0.5], [14.2, S3, 0.6], [19.6, S4, 0.7], [25.4, S5, 0.7], [30.6, S6, 0.7], [35.6, S7, 0.8], [41.6, S8, 1.0]];
function draw(ctx, t) {
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][0]) i--;
  const nb = SHOTS[i + 1], pb = SHOTS[i];
  if (nb && nb[2] > 0 && t > nb[0] - nb[2] / 2) return dissolve(ctx, t, pb[1], nb[1], K.prog(t, nb[0] - nb[2] / 2, nb[0] + nb[2] / 2));
  if (i > 0 && pb[2] > 0 && t < pb[0] + pb[2] / 2) return dissolve(ctx, t, SHOTS[i - 1][1], pb[1], K.prog(t, pb[0] - pb[2] / 2, pb[0] + pb[2] / 2));
  pb[1](ctx, t);
}
function dissolve(ctx, t, Af, Bf, u) {
  Af(ctx, t);
  BUFX.setTransform(1, 0, 0, 1, 0, 0); BUFX.globalAlpha = 1; BUFX.globalCompositeOperation = 'source-over';
  BUFX.clearRect(0, 0, W, H);
  Bf(BUFX, t);
  ctx.save(); ctx.globalAlpha = K.ease.inOutSine(u); ctx.drawImage(BUF, 0, 0); ctx.restore();
}
function labelAt() { return TOPC; }

export default {
  style: 'story_adhan', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 230, bottom: 860 }, hookBias: 0.06,
  endRegion: { top: 220, bottom: 1130 }, endBias: 0.2,
  scrim: 0.36, vignette: 0.45, grain: 0.045,
};
