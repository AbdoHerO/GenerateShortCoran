// h3361 «لا تدخلون الجنة حتى تؤمنوا، ولا تؤمنوا حتى تحابوا، أولا أدلكم على شيء إذا فعلتموه تحاببتم؟ أفشوا السلام بينكم»
// (Abu Hurayrah; Muslim) : STORY EPISODE for a SAYING (everyday situations, no named people, no claimed historical
// event). Built only from the hadith and its HadeethEnc explanation: «ولا يكتمل الإيمان ولا يَصلُحُ حَالَ المجتمعِ المسلم حتى
// يُحِبَّ بعضُهم بعضًا… أفضلِ الأُمور التي بها تَعُمُّ المَحبةُ، وهي إفشاء السلام بين المسلمين» (+ benefits: «استحباب إفشاء السلام
// وبذله للمسلمين؛ لما فيه من نشر المحبة والأمان بين الناس»، «بذل السلام فيه رَفْعُ التقاطُعِ والتهاجر والشحناء»).
// Paradise is of the unseen: it is never pictured; the word stays in the caption, over the town at dawn.
// One morning in a river town with an old stone bridge (the morning haze burns off slowly as the day goes on):
//   0   cover: on the bridge in the golden morning, two men clasp hands, one's hand on his chest (the title over it);
//   1   dawn: the river town, mist on the water, lamps in the windows, the first men crossing (narrator line);
//   2   sunrise at the mosque on the west bank: the men come out and go their ways, each alone   «لا تدخلون الجنة حتى تؤمنوا»
//   3   on the bridge two men (A, B) walk towards each other; they pass without a word, B looks away
//                                                                                  «ولا تؤمنوا حتى تحابوا»
//   4   A stops, his head lowered; he turns, looks back at B (stopped by the parapet) and walks back
//                                                         «أولا أدلكم على شيء إذا فعلتموه تحاببتم؟»
//   5   A raises his hand (the greeting); B turns, answers with his hand; they clasp hands, B's hand on his chest,
//       A's hand on his shoulder                                                      «أفشوا السلام بينكم»
//   6   together into the market on the east bank: the seller (known to them) raises his hand; a traveller (unknown to
//       them) arrives with his staff: A greets him first, they shake hands;
//   7   the greeting spreads: on the bridge the passers raise their hands to each other as they cross;
//   8   the four sit together by the stall;
//   9   the camera pulls back over the river town (the hadith page and the source come over this shot).
// Adult men only, faceless. A = teal robe, white turban, black beard; B = maroon robe, cream cap, dark brown beard;
// the seller = sand robe, apron, cap; the traveller = dusty cloak, head-cloth, staff and bundle. The greeting is shown
// by gestures only (no words are written for it). Nothing for Allah, never the Prophet ﷺ, nothing of the unseen.
// No text here: every string comes from render_data.
const MH = 360, GY = 300, FB = 236, W = 1080, H = 1920, PS = 1.5;
const BR0 = -700, BR1 = 1500, DECK = GY + 16, WL = GY + 336, PARA = FB + 24;
let K, D, BUF, BUFX;
const ANCH = {}, A = {}, PWIN = [];

const LK = {
  A: { skin: '#c4946e', beard: '#1c1510', robe: '#2f6a6a', wrap: '#f4efe4', wrapStyle: 'turban', trousers: '#2e3a3c' },
  B: { skin: '#b5835e', beard: '#4a3a2e', robe: '#86372c', wrap: '#ece2cc', wrapStyle: 'cap', trousers: '#4a3430' },
  S: { skin: '#b88a66', beard: '#5a3e28', robe: '#c8a878', wrap: '#ece2cc', wrapStyle: 'cap', trousers: '#5a4a3c', apron: '#7a5a3a', rolled: true },
  T: { skin: '#b4865f', beard: '#2a2018', robe: '#7a6a54', robe2: '#a8967a', cloak: true, wrap: '#d8ccb2', wrapStyle: 'ghutra', trousers: '#4c4450', staff: '#6a4a2c', bundle: '#8a7450' },
};
const PASS = [
  { skin: '#c09272', beard: '#3a2c22', robe: '#8a8a7a', wrap: '#e8e0d0', wrapStyle: 'turban', trousers: '#5a4a3c' },
  { skin: '#b88a66', beard: '#2c241e', robe: '#5f7a78', wrap: '#ddd6c6', wrapStyle: 'cap', trousers: '#4a4a40', rolled: true },
  { skin: '#c49a78', beard: '#d8d0c4', robe: '#c8b89a', wrap: '#f2ede2', wrapStyle: 'turban', trousers: '#5a4a3c' },
  { skin: '#b4865f', beard: '#2a2018', robe: '#6a4a5a', wrap: '#e4dccb', wrapStyle: 'ghutra', trousers: '#4c4450' },
  { skin: '#c8a07c', beard: '#4a3626', robe: '#3e5a80', wrap: '#efe8da', wrapStyle: 'turban', trousers: '#33364a' },
  { skin: '#b07e58', beard: '#6a5a4a', robe: '#9a7a44', wrap: '#e8dcc0', wrapStyle: 'cap', trousers: '#4a3a30' },
];

// ------------------------------------------------------------------ time of day: dawn mist, sunrise, a veiled sun, then warm
const BASEP = { top: '#3f72b6', mid: '#8fb4da', low: '#eadcc4', hor: '#f8e2b6', sunA: 1, sunX: 0.78, sunH: 420, cloudA: 0.7, c0: 1, c1: 0, c2: 0,
  grade: '#fff0d8', gradeA: 0.1, rim: '#ffe2b0', rimA: 0.65, key: '#fff2d8', keyA: 0.18, dir: 1, hazeC: '#ece2cc', hazeA: 0.3, dust: 0.22,
  shadowA: 0.42, glowC: '#ffe0a8', glowA: 0.1, shadowL: 1.2, mist: 0.05, star: 0, win: 0, water: '#7ea4bc', waterL: '#e8f0f0' };
const T = (o) => ({ ...BASEP, ...o });
const TOD = {
  dawn: T({ top: '#2c3868', mid: '#7a6c9a', low: '#dc9e8e', hor: '#ffcc9c', sunA: 0, sunH: -20, cloudA: 0.55, c0: 0, c1: 1, grade: '#dca8a8', gradeA: 0.28,
    rim: '#ffb894', rimA: 0.5, key: '#ffd2b4', keyA: 0.08, hazeC: '#c4a2b8', hazeA: 0.55, dust: 0.06, shadowA: 0.24, glowC: '#ffae80', glowA: 0.16, shadowL: 0.5, mist: 1, star: 0.3, win: 0.9,
    water: '#6a6a8e', waterL: '#f0b8a8' }),
  sunrise: T({ top: '#40568e', mid: '#b29cae', low: '#ffc490', hor: '#ffe0aa', sunA: 1, sunH: 110, cloudA: 0.6, c0: 0.2, c1: 0.8, grade: '#ffcfa0', gradeA: 0.2,
    rim: '#ffbe80', rimA: 0.85, key: '#ffe0b8', keyA: 0.16, hazeC: '#f0c6aa', hazeA: 0.45, dust: 0.3, shadowA: 0.36, glowC: '#ffbe70', glowA: 0.2, shadowL: 1.7, mist: 0.55, win: 0.25,
    water: '#8a90a8', waterL: '#ffe0b0' }),
  cool: T({ top: '#56708e', mid: '#93a8bc', low: '#cfcfc6', hor: '#e2dccb', sunA: 0.3, sunH: 240, cloudA: 0.95, c0: 0.4, c1: 0, c2: 1, grade: '#dfe2e6', gradeA: 0.18,
    rim: '#e6ecf2', rimA: 0.3, key: '#eef2f4', keyA: 0.1, hazeC: '#c8ccd0', hazeA: 0.38, dust: 0.08, shadowA: 0.3, glowC: '#e8eaee', glowA: 0.02, shadowL: 0.4, mist: 0.15,
    water: '#7890a0', waterL: '#dfe6ea' }),
  warm: T({ top: '#3a6cb2', mid: '#8eb2d8', low: '#f0dcb8', hor: '#ffe2b0', sunA: 1, sunX: 0.84, sunH: 250, cloudA: 0.75, c0: 0.6, c1: 0.4, c2: 0, grade: '#ffe6c4', gradeA: 0.16,
    rim: '#ffd09a', rimA: 0.85, key: '#fff0d0', keyA: 0.22, hazeC: '#f2dcb8', hazeA: 0.32, dust: 0.3, shadowA: 0.42, glowC: '#ffd49a', glowA: 0.1, shadowL: 1.4, mist: 0.05,
    water: '#6e9cba', waterL: '#fff2d8' }),
};
function todAt(t) { return K.palAt(t, [[5.4, TOD.dawn], [9.6, TOD.dawn], [15.0, TOD.sunrise], [18.6, TOD.cool], [25.0, TOD.cool], [40.0, TOD.warm], [64, TOD.warm]]); }

// ------------------------------------------------------------------ helpers (as in the other story episodes)
const io = (t, a, b) => K.ease.inOutSine(K.prog(t, a, b));
const pulse = (t, a, b, c, d) => io(t, a, b) * (1 - io(t, c, d));
const kf = (t, k, e) => K.keys(t, k, e || K.ease.inOutSine);
const mixP = (p, q, u) => [K.lerp(p[0], q[0], u), K.lerp(p[1], q[1], u)];
const REST = [[-0.02, -0.5], [0.02, -0.49]], CHEST = [0.07, -0.66], HIP = [0.05, -0.47], RAISE = [0.12, -0.98];
const breathe = (t, ph = 0) => 0.006 * Math.sin(t * 1.9 + ph);
function turn(t, a, from, to, d = 0.35) {
  if (t <= a) return from; if (t >= a + d) return to;
  const u = (t - a) / d, f = K.lerp(from, to, (1 - Math.cos(Math.PI * u)) / 2);
  return Math.sign(f || to) * Math.max(0.14, Math.abs(f));
}
const cm = (X, z, hy) => ({ x: X, y: 0, z, hy, cx: W / 2 });
function camA(ctx, X, z, sy, Y = GY) { const c = cm(X, z, sy - Y * z); c.ctx = ctx; return c; }
function light(P) { return { dir: P.dir, rim: P.rim, rimA: P.rimA, key: P.key, keyA: P.keyA, amb: '#2a2436', ambA: 0.06 + 0.12 * P.star, shadow: '#24182a', tex: 0.12 }; }
function toLocal(a, X, Y) { const s = MH * (a.sc || 1), f = Math.sign(a.facing) || 1; return [((X - a.X) / s) * f, (Y - a.Y) / s]; }
function castShadow(ctx, sx, sy, s, P, al = 1) {
  const L = P.shadowL;
  if (L <= 0.05) return;
  ctx.save(); ctx.globalAlpha = 0.2 * Math.min(1, L) * al;
  ctx.translate(sx, sy); ctx.transform(1, 0, -P.dir * L * 0.9, 0.12, 0, 0);
  ctx.drawImage(K.glowSprite('#1a0e06'), -s * 0.16, -s * 1.0, s * 0.32, s * 1.0);
  ctx.restore();
}
function man(ctx, cam, a, P) {
  const [x, y, z] = K.proj(cam, a.X, a.Y, 1), s = MH * z * (a.sc || 1), al = a.alpha ?? 1;
  a.sx = x; a.sy = y; a.s = s;
  if (x < -s || x > W + s || al <= 0.01) return a;
  castShadow(ctx, x, y, s, P, al);
  K.figure(ctx, x, y, s, a.facing, a.pose, a.look, light(P), { shadowA: P.shadowA * al, alpha: al });
  return a;
}
const walk = (a, dist, lean = 0.05) => { a.pose = K.walkPose(dist / MH, { lean }); return a; };
const actorItem = (cam, P, a) => ({ Y: a.Y, f: () => man(cam.ctx, cam, a, P) });

// ------------------------------------------------------------------ painting (setup)
function stones(x, w, h, seed, col) {
  for (let y = 0, r = 0; y < h; r++) {
    const hh = 24 + K.rnd(r, seed) * 14;
    for (let u = -K.rnd(r, seed + 1) * 60; u < w; ) {
      const ww = 50 + K.rnd(r * 31 + Math.floor(u), seed + 2) * 56;
      x.fillStyle = K.shade(col, (K.rnd(r * 17 + Math.floor(u), seed + 3) - 0.5) * 0.16);
      x.beginPath(); x.roundRect(u + 1.5, y + 1.5, ww - 3, hh - 3, 5); x.fill();
      x.fillStyle = K.rgba('#fff6e6', 0.12); x.fillRect(u + 5, y + 3, ww - 10, 3);
      u += ww;
    }
    y += hh;
  }
}
function paintClouds() {
  const base = K.paintSky({ w: 2160, h: 900, seed: 93, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.2, y1: 0.85, cover: 0.34, col: '#c9cfdc', lit: '#ffffff', litBottom: 0.75, sx: 660, sy: 70, flat: false } });
  const veil = K.paintSky({ w: 2160, h: 900, seed: 97, paint: 0, stops: [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,0)']],
    clouds: { y0: 0.05, y1: 0.95, cover: 0.58, col: '#9aa4b2', lit: '#e8ecf0', litBottom: 0.45, sx: 560, sy: 90, flat: false, dens: 1.2 } });
  return [base, K.tint(base, '#ff9c70', 0.6, { lift: '#ff8a70', liftA: 0.14 }), veil];
}
// the river going away between the two banks of the town, a far bridge, hills (one painted canvas, not tiled)
const PW = 3200, PH = 760, PHZ = 330, PY0 = -360, PP = 0.3, PX0 = -1480, RC = 1600;
const rHalf = (y) => K.lerp(20, 780, Math.pow(K.clamp((y - PHZ) / (PH - PHZ)), 1.3));
function paintPano() {
  const [c, x] = K.mk(PW, PH);
  const hills = K.paintRidge({ w: PW, h: 420, seed: 29, top: 210, amp: 90, cells: 4, oct: 3, stops: [[0, '#9aa6b4'], [1, '#8a96a2']], paint: 0.4, rim: { col: '#fff0e0', a: 0.25, w: 2 } });
  x.drawImage(hills.c, 0, PHZ - 330);
  const g = x.createLinearGradient(0, PHZ, 0, PH); g.addColorStop(0, '#b8ae92'); g.addColorStop(1, '#a8946a');
  x.fillStyle = g; x.fillRect(0, PHZ - 4, PW, PH - PHZ + 4);
  // the river (it takes the sky colour per frame through a tinted overlay: here a neutral silver)
  x.beginPath(); x.moveTo(RC - rHalf(PHZ), PHZ);
  for (let y = PHZ; y <= PH; y += 8) x.lineTo(RC + rHalf(y) + 14 * Math.sin(y / 46), y);
  for (let y = PH; y >= PHZ; y -= 8) x.lineTo(RC - rHalf(y) + 14 * Math.sin(y / 58 + 1), y);
  x.closePath();
  const rg = x.createLinearGradient(0, PHZ, 0, PH); rg.addColorStop(0, '#e6ecee'); rg.addColorStop(0.4, '#b4c8d4'); rg.addColorStop(1, '#7e9cb2');
  x.fillStyle = rg; x.fill();
  x.save(); x.clip();
  for (let i = 0; i < 260; i++) { const d = Math.pow(K.rnd(i, 5), 1.5), y = K.lerp(PHZ + 4, PH, d), hw = rHalf(y); x.fillStyle = K.rgba('#ffffff', 0.25); x.fillRect(RC + (K.rnd(i, 6) - 0.5) * 2 * hw, y, (8 + 50 * d) * K.rnd(i, 7), 1 + 2 * d); }
  x.restore();
  // the far bridge near the horizon
  const by = PHZ + 22, bh = rHalf(by) + 30;
  x.fillStyle = '#b8a688'; x.fillRect(RC - bh, by - 10, 2 * bh, 8);
  for (let k = -3; k <= 3; k++) { x.fillStyle = '#a8987c'; x.fillRect(RC + k * bh / 3.5 - 3, by - 4, 6, 12); }
  // the town on both banks: rows of houses from the horizon to the near edge, domes, minarets, palms
  for (let r = 0; r < 30; r++) {
    const d = r / 29, y = PHZ + 4 + (PH - PHZ - 30) * Math.pow(d, 1.6), s = 0.1 + 0.9 * Math.pow(d, 1.25);
    for (const side of [-1, 1]) {
      let off = rHalf(y) + (26 + 30 * K.rnd(r, side + 9)) * s;
      for (let k = 0; k < 14 && off < 1700; k++) {
        const i = r * 97 + k * 7 + (side > 0 ? 3 : 0), w = (60 + 80 * K.rnd(i, 11)) * s, h = (40 + 90 * K.rnd(i, 12)) * s;
        const cx = RC + side * (off + w / 2);
        const col = ['#e4d4b4', '#d8c09a', '#ece0c8', '#cdb28a', '#e0c8a4'][i % 5];
        const kind = K.rnd(i, 13);
        if (kind < 0.12) {        // a palm
          x.strokeStyle = '#6e5a42'; x.lineWidth = 5 * s; x.beginPath(); x.moveTo(cx, y); x.quadraticCurveTo(cx + 6 * s, y - 70 * s, cx + 3 * s, y - 130 * s); x.stroke();
          x.fillStyle = K.shade('#5a6e40', (K.rnd(i, 14) - 0.5) * 0.2);
          for (let q = 0; q < 8; q++) { const a = -Math.PI / 2 + (q / 7 - 0.5) * 3.4; x.beginPath(); x.moveTo(cx + 3 * s, y - 130 * s); x.quadraticCurveTo(cx + Math.cos(a) * 40 * s, y - 130 * s + Math.sin(a) * 30 * s - 12 * s, cx + Math.cos(a) * 60 * s, y - 130 * s + Math.sin(a) * 24 * s + 18 * s); x.lineTo(cx + 3 * s, y - 126 * s); x.fill(); }
        } else {
          x.fillStyle = K.shade(col, -0.22); x.fillRect(cx - side * w * 0.5 - (side > 0 ? 0 : 0), y - h, side * -w * 0.18, h);
          x.fillStyle = col; x.fillRect(cx - w / 2, y - h, w, h + 1);
          x.fillStyle = K.shade(col, 0.15); x.fillRect(cx - w / 2 - 1, y - h - 3 * s, w + 2, 4 * s);
          if (kind > 0.95) { x.fillStyle = '#eee4cc'; x.beginPath(); x.ellipse(cx, y - h, w * 0.32, w * 0.3, 0, Math.PI, 0); x.fill(); }
          for (let q = 0; q < Math.max(1, Math.floor(w / (26 * s))); q++) {
            const wx = cx - w / 2 + (q + 0.5) * (w / Math.max(1, Math.floor(w / (26 * s)))), wy = y - h * 0.55;
            x.fillStyle = '#4a3a2c'; x.fillRect(wx - 3 * s, wy - 5 * s, 6 * s, 10 * s);
            if (K.rnd(i * 3 + q, 15) < 0.4) PWIN.push([wx, wy, s, K.rnd(i * 3 + q, 16)]);
          }
        }
        off += w * (0.92 + 0.3 * K.rnd(i, 17));
      }
    }
    // minarets on both banks
    if (r === 12 || r === 19) {
      const side = r === 12 ? -1 : 1, cx = RC + side * (rHalf(y) + 140 * s), hh = 300 * s;
      x.fillStyle = '#f0e6d0'; x.fillRect(cx - 9 * s, y - hh, 18 * s, hh); x.fillRect(cx - 14 * s, y - hh * 0.75, 28 * s, 6 * s);
      x.beginPath(); x.moveTo(cx - 9 * s, y - hh); x.quadraticCurveTo(cx, y - hh - 30 * s, cx + 9 * s, y - hh); x.fill();
      PWIN.push([cx, y - hh * 0.85, s, 0.95]);
    }
  }
  return c;
}
// the bridge: the side face with five arches (the openings show the water behind), cornice, voussoirs
const ARCH = [-400, 0, 400, 800, 1200], ARR = 140, ACR = 74;
function archPath(x, cx, h) { x.moveTo(cx - ARR, h); x.lineTo(cx - ARR, ACR + ARR); x.arc(cx, ACR + ARR, ARR, Math.PI, 0); x.lineTo(cx + ARR, h); x.closePath(); }
function paintBridge() {
  const pad = 50, w = BR1 - BR0 + 2 * pad, h = WL - DECK, X0 = BR0 - pad;
  const [c, x] = K.mk(w * PS, h * PS); x.setTransform(PS, 0, 0, PS, 0, 0);
  x.fillStyle = '#b89470'; x.fillRect(0, 0, w, h);
  stones(x, w, h, 71, '#c4a078');
  const sh = x.createLinearGradient(0, 0, 0, h); sh.addColorStop(0, 'rgba(30,20,10,0)'); sh.addColorStop(0.75, 'rgba(30,20,10,0.12)'); sh.addColorStop(0.9, 'rgba(40,50,40,0.35)'); sh.addColorStop(1, 'rgba(40,50,40,0.5)');
  x.fillStyle = sh; x.fillRect(0, 0, w, h);
  // voussoir rings
  for (const A0 of ARCH) {
    const cx = A0 - X0;
    for (let k = 0; k <= 16; k++) {
      const a = Math.PI + (k / 16) * Math.PI;
      x.strokeStyle = K.rgba('#5a4028', 0.35); x.lineWidth = 2;
      x.beginPath(); x.moveTo(cx + Math.cos(a) * ARR, ACR + ARR + Math.sin(a) * ARR); x.lineTo(cx + Math.cos(a) * (ARR + 34), ACR + ARR + Math.sin(a) * (ARR + 34)); x.stroke();
    }
    x.strokeStyle = K.rgba('#e8d2ac', 0.5); x.lineWidth = 3; x.beginPath(); x.arc(cx, ACR + ARR, ARR + 35, Math.PI, 0); x.stroke();
  }
  // the openings
  x.globalCompositeOperation = 'destination-out';
  x.beginPath(); for (const A0 of ARCH) archPath(x, A0 - X0, h + 2); x.fill();
  x.globalCompositeOperation = 'source-over';
  // the shade under the vaults (drawn over the water seen through the openings)
  for (const A0 of ARCH) {
    const cx = A0 - X0;
    x.save(); x.beginPath(); archPath(x, cx, h + 2); x.clip();
    const vg = x.createLinearGradient(0, ACR, 0, h); vg.addColorStop(0, 'rgba(24,20,24,0.78)'); vg.addColorStop(0.5, 'rgba(24,20,24,0.35)'); vg.addColorStop(1, 'rgba(24,20,24,0.1)');
    x.fillStyle = vg; x.fillRect(cx - ARR, ACR, 2 * ARR, h);
    x.restore();
  }
  // cornice and its shadow; the deck edge
  x.fillStyle = '#d8bc92'; x.fillRect(0, 0, w, 16);
  x.fillStyle = 'rgba(40,26,14,0.3)'; x.fillRect(0, 16, w, 6);
  for (let u = 6; u < w; u += 22) { x.fillStyle = '#b8966c'; x.fillRect(u, 16, 10, 8); }
  x.fillStyle = 'rgba(255,246,226,0.35)'; x.fillRect(0, 0, w, 3);
  return { c, X0, Y0: DECK, w, h };
}
// the far parapet of the bridge (behind the walkers): a low stone wall with a coping
function paintParapet() {
  const w = BR1 - BR0, h = 70, [c, x] = K.mk(w * PS, (h + 10) * PS); x.setTransform(PS, 0, 0, PS, 0, 10 * PS);
  x.fillStyle = '#b89874'; x.fillRect(0, 0, w, h);
  stones(x, w, h, 81, '#c8a882');
  x.fillStyle = '#dcc49c'; x.fillRect(-2, -10, w + 4, 12); x.fillStyle = 'rgba(40,26,14,0.25)'; x.fillRect(0, 2, w, 5);
  return { c, X0: BR0, Y0: PARA - h - 10, w, h: h + 10 };
}
// facades of the two banks: the mosque and two houses (west), the market arcade (east)
const MOSQ = { X0: -2060, X1: -1320, DOOR: -1640, DW: 130, DH: 250 };
const MKT = { X0: 1530, X1: 2780 };
function sprite(X0, X1, Hmax, fn) {
  const pad = 30, top = 120, w = X1 - X0;
  const [c, x] = K.mk((w + 2 * pad) * PS, (Hmax + top + 6) * PS);
  x.setTransform(PS, 0, 0, PS, pad * PS, (Hmax + top) * PS);
  fn(x, w);
  return { c, X0: X0 - pad, Y0: FB - Hmax - top, w: w + 2 * pad, h: Hmax + top + 6 };
}
function block(x, u0, w, h, col, seed) {
  x.fillStyle = col; x.fillRect(u0, -h, w, h + 4);
  x.save(); x.beginPath(); x.rect(u0, -h, w, h + 4); x.clip(); x.translate(u0, -h); stones(x, w, h + 10, seed, col); x.restore();
  const g = x.createLinearGradient(0, -60, 0, 0); g.addColorStop(0, 'rgba(40,26,14,0)'); g.addColorStop(1, 'rgba(40,26,14,0.28)');
  x.fillStyle = g; x.fillRect(u0, -60, w, 64);
  x.fillStyle = K.shade(col, 0.1); x.fillRect(u0 - 5, -h - 14, w + 10, 16);
  x.fillStyle = 'rgba(40,26,14,0.2)'; x.fillRect(u0 - 5, -h + 2, w + 10, 5);
}
function archDoor(x, cx, dw, dh, lit) {
  const r = dw / 2;
  const path = () => { x.beginPath(); x.moveTo(cx - r, 0); x.lineTo(cx - r, -dh + r); x.arc(cx, -dh + r, r, Math.PI, 0); x.lineTo(cx + r, 0); x.closePath(); };
  x.save(); x.translate(cx, -dh / 2); x.scale(1.16, 1.07); x.translate(-cx, dh / 2); path(); x.fillStyle = '#e2d0aa'; x.fill(); x.restore();
  path();
  if (lit) { const ig = x.createLinearGradient(0, -dh, 0, 0); ig.addColorStop(0, '#6a4224'); ig.addColorStop(0.6, '#a8703c'); ig.addColorStop(1, '#c08848'); x.fillStyle = ig; x.fill();
    x.save(); path(); x.clip(); x.fillStyle = '#8a3a2a'; x.fillRect(cx - r, -22, dw, 22); x.fillStyle = 'rgba(90,56,32,0.7)'; x.fillRect(cx + r * 0.3, -dh, 14, dh - 22); x.restore(); }
  else { x.fillStyle = '#24170f'; x.fill(); }
}
function archWin(x, cx, cy, w2 = 24, h2 = 58) {
  x.fillStyle = 'rgba(255,240,220,0.25)'; x.beginPath(); x.roundRect(cx - w2 - 6, cy - h2 / 2 - 6, 2 * w2 + 12, h2 + 12, [w2 + 6, w2 + 6, 2, 2]); x.fill();
  x.fillStyle = '#2a1c12'; x.beginPath(); x.roundRect(cx - w2, cy - h2 / 2, 2 * w2, h2, [w2, w2, 1, 1]); x.fill();
  x.strokeStyle = '#8a6a40'; x.lineWidth = 2; for (let k = -1; k <= 1; k++) { x.beginPath(); x.moveTo(cx + k * 10, cy - h2 / 2 + 8); x.lineTo(cx + k * 10, cy + h2 / 2); x.stroke(); }
}
function paintWest() {
  return sprite(MOSQ.X0, BR0 - 40, 440, (x, w) => {
    const X0 = MOSQ.X0, mw = MOSQ.X1 - X0;
    // the mosque: minaret (left), dome on a drum, the wall with the lamp-lit door
    const mx = 70, mh = 430;
    x.fillStyle = '#efe6d2'; x.fillRect(mx - 30, -mh, 60, mh); x.fillStyle = 'rgba(120,100,70,0.25)'; x.fillRect(mx + 8, -mh, 22, mh);
    x.fillStyle = '#d8ccb0'; x.fillRect(mx - 42, -mh - 12, 84, 14); x.fillStyle = '#efe6d2'; x.fillRect(mx - 20, -mh - 80, 40, 70);
    x.beginPath(); x.moveTo(mx - 26, -mh - 80); x.quadraticCurveTo(mx - 20, -mh - 118, mx, -mh - 132); x.quadraticCurveTo(mx + 20, -mh - 118, mx + 26, -mh - 80); x.closePath(); x.fill();
    x.fillStyle = '#b89a5a'; x.fillRect(mx - 2, -mh - 156, 4, 26);
    for (const v of [0.35, 0.7]) { x.fillStyle = '#3a2a1c'; x.beginPath(); x.roundRect(mx - 6, -mh * v - 13, 12, 26, [6, 6, 0, 0]); x.fill(); }
    const dcx = mw * 0.55, dby = -300;
    x.fillStyle = '#d8ccb0'; x.fillRect(dcx - 120, dby - 44, 240, 46);
    const dg = x.createLinearGradient(dcx - 130, 0, dcx + 130, 0); dg.addColorStop(0, '#fbf6ea'); dg.addColorStop(0.6, '#efe6d2'); dg.addColorStop(1, '#c8b896');
    x.fillStyle = dg; x.beginPath(); x.moveTo(dcx - 126, dby - 42); x.bezierCurveTo(dcx - 126, dby - 200, dcx - 20, dby - 222, dcx, dby - 250); x.bezierCurveTo(dcx + 20, dby - 222, dcx + 126, dby - 200, dcx + 126, dby - 42); x.closePath(); x.fill();
    x.fillStyle = '#b89a5a'; x.fillRect(dcx - 3, dby - 286, 6, 38); x.beginPath(); x.arc(dcx, dby - 290, 7, 0, K.TAU); x.fill();
    block(x, 110, mw - 110, 300, '#ebe0cb', 11);
    for (let u = 124; u < mw - 14; u += 26) { x.fillStyle = '#e6dac2'; x.beginPath(); x.moveTo(u, -314); x.lineTo(u + 9, -334); x.lineTo(u + 18, -314); x.closePath(); x.fill(); }
    archDoor(x, MOSQ.DOOR - X0, MOSQ.DW, MOSQ.DH, true);
    archWin(x, MOSQ.DOOR - X0 - 200, -190); archWin(x, MOSQ.DOOR - X0 + 200, -190);
    // two houses towards the bridge
    block(x, mw + 10, 300, 300, '#d6b892', 21);
    x.fillStyle = '#3f5e7a'; x.fillRect(mw + 120, -190, 90, 190); x.fillStyle = '#24170f'; x.fillRect(mw + 120, -196, 90, 8);
    x.fillStyle = '#7a5232'; x.fillRect(mw + 60, -270, 170, 60); x.fillStyle = '#3a2416'; x.fillRect(mw + 70, -262, 150, 44);
    block(x, mw + 320, w - mw - 330, 380, '#cfa77c', 31);
    archDoor(x, mw + 320 + (w - mw - 330) / 2, 110, 210, false);
    archWin(x, mw + 360, -300, 20, 48); archWin(x, w - 50, -300, 20, 48);
  });
}
function paintEast() {
  return sprite(BR1 + 40, MKT.X1, 360, (x, w) => {
    // the market arcade: three shop openings with shelves of jars, rolls of cloth, baskets
    block(x, 0, w, 330, '#d2b48c', 41);
    for (let k = 0; k < 3; k++) {
      const cx = 200 + k * 390, ow = 250, oh = 230, r = ow / 2;
      x.fillStyle = '#3e2c1e'; x.beginPath(); x.moveTo(cx - r, 0); x.lineTo(cx - r, -oh + r); x.arc(cx, -oh + r, r, Math.PI, 0); x.lineTo(cx + r, 0); x.closePath(); x.fill();
      x.save(); x.clip();
      for (let s = 0; s < 3; s++) { x.fillStyle = '#6a4a30'; x.fillRect(cx - r, -60 - s * 56, ow, 6); for (let q = 0; q < 6; q++) { const kind = (k + s + q) % 3; x.fillStyle = ['#b06a3a', '#d8c08a', '#8a3a2a'][kind]; if (kind === 1) x.fillRect(cx - r + 14 + q * 38, -88 - s * 56, 28, 28); else { x.beginPath(); x.ellipse(cx - r + 28 + q * 38, -76 - s * 56, 13, 16, 0, 0, K.TAU); x.fill(); } } }
      x.restore();
      // the counter in front with goods
      x.fillStyle = '#8a6440'; x.fillRect(cx - r - 20, -70, ow + 40, 70); x.fillStyle = '#a07a50'; x.fillRect(cx - r - 26, -78, ow + 52, 12);
      for (let q = 0; q < 5; q++) { const gx = cx - r + 10 + q * 52, kind = (q + k) % 3; if (kind === 0) { x.fillStyle = '#c8823a'; for (let f = 0; f < 5; f++) { x.beginPath(); x.arc(gx + 8 + (f % 3) * 11, -86 - Math.floor(f / 3) * 9, 7, 0, K.TAU); x.fill(); } } else if (kind === 1) { x.fillStyle = '#d8b07a'; x.beginPath(); x.ellipse(gx + 20, -84, 22, 7, 0, 0, K.TAU); x.fill(); x.beginPath(); x.ellipse(gx + 20, -92, 20, 6, 0, 0, K.TAU); x.fill(); } else { x.fillStyle = '#a8603a'; x.beginPath(); x.ellipse(gx + 18, -96, 14, 18, 0, 0, K.TAU); x.fill(); x.fillRect(gx + 12, -122, 12, 10); } }
    }
  });
}
// near ground: the paving of the deck and the quays (tileable)
function paintPaving() {
  const Wc = 2400, Hc = 820, [c, x] = K.mk(Wc, Hc);
  const g = x.createLinearGradient(0, 0, 0, Hc); g.addColorStop(0, '#c6ae8a'); g.addColorStop(1, '#a88e6a');
  x.fillStyle = g; x.fillRect(0, 0, Wc, Hc);
  let y = 6, row = 0;
  while (y < Hc) {
    const hh = 22 + row * 9;
    x.strokeStyle = 'rgba(90,70,50,0.3)'; x.lineWidth = 2; x.beginPath(); x.moveTo(0, y); x.lineTo(Wc, y); x.stroke();
    const sw = 120 + row * 26, off = (row % 2) * sw * 0.5;
    for (let u = off; u < Wc; u += sw) { x.beginPath(); x.moveTo(u, y); x.lineTo(u, y + hh); x.stroke(); x.fillStyle = K.rgba(K.rnd(row * 50 + Math.floor(u), 3) < 0.5 ? '#ffffff' : '#3a2a1c', 0.05); x.fillRect(u + 2, y + 2, sw - 4, hh - 4); }
    y += hh; row++;
  }
  return c;
}
function setup(k, d) {
  K = k; D = d;
  [BUF, BUFX] = K.mk(W, H);
  A.clouds = paintClouds(); A.pano = paintPano(); A.bridge = paintBridge(); A.para = paintParapet();
  A.west = paintWest(); A.east = paintEast(); A.paving = paintPaving();
}

// ------------------------------------------------------------------ sky, river, set
function sky(ctx, cam, t, P) {
  const hz = cam.hy - 40 * cam.z, g = ctx.createLinearGradient(0, hz - 1500, 0, hz + 30);
  g.addColorStop(0, P.top); g.addColorStop(0.45, P.mid); g.addColorStop(0.82, P.low); g.addColorStop(1, P.hor);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, Math.max(0, Math.min(H, hz + 400)));
  if (P.star > 0.02) K.stars(ctx, t, { n: 160, y0: 0, y1: hz - 500, a: P.star, seed: 19 });
  const sx = P.sunX * W - cam.x * 0.02, sy = hz - P.sunH - 300;
  if (P.sunA > 0.01) { K.glow(ctx, sx, sy, 560, P.glowC, 0.3 * P.sunA); K.sun(ctx, sx, sy, 30, P.sunA, { col: '#fff3d6', halo: P.glowC }); }
  const y = hz - 1550, drift = -(t * 9 + cam.x * 0.03);
  for (const [i, a] of [[0, P.c0], [1, P.c1], [2, P.c2]]) {
    if (a * P.cloudA < 0.01) continue;
    ctx.save(); ctx.globalAlpha = Math.min(1, a) * P.cloudA;
    const c = A.clouds[i], cw = c.width;
    for (let x = ((drift % cw) + cw) % cw - cw; x < W; x += cw) ctx.drawImage(c, x, y, cw, c.height);
    ctx.restore();
  }
}
function panoXY(cam, u, v) { const zp = 1 + (cam.z - 1) * PP; return [cam.cx + (PX0 + u - cam.x * PP) * zp, cam.hy + (PY0 + v) * zp, zp]; }
function pano(ctx, cam, t, P) {
  const [x0, y0, zp] = panoXY(cam, 0, 0);
  ctx.drawImage(A.pano, x0, y0, PW * zp, PH * zp);
  // the river takes the colour of the sky; drifting glints; mist on the water at dawn
  const [rx] = panoXY(cam, RC, 0);
  ctx.save(); ctx.beginPath();
  const pts = [];
  for (let v = PHZ; v <= PH; v += 20) pts.push([rHalf(v), v]);
  ctx.moveTo(rx - rHalf(PHZ) * zp, y0 + PHZ * zp);
  for (const [hw, v] of pts) ctx.lineTo(rx + hw * zp, y0 + v * zp);
  for (const [hw, v] of pts.reverse()) ctx.lineTo(rx - hw * zp, y0 + v * zp);
  ctx.closePath(); ctx.clip();
  ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = K.mix(P.water, '#ffffff', 0.35); ctx.fillRect(0, y0 + PHZ * zp, W, (PH - PHZ) * zp);
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 70; i++) {
    const d = Math.pow(K.rnd(i, 61), 1.4), v = K.lerp(PHZ + 6, PH, d), hw = rHalf(v), u = ((K.rnd(i, 62) + t * 0.01 * (1 + d)) % 1) * 2 - 1;
    ctx.fillStyle = K.rgba(P.waterL, (0.18 + 0.15 * Math.sin(t * 2 + i)) * (0.4 + d)); ctx.fillRect(rx + u * hw * zp, y0 + v * zp, (6 + 40 * d) * zp, Math.max(1, 2 * d * zp));
  }
  ctx.restore();
  if (P.win > 0.05) for (const [u, v, s, k] of PWIN) {
    if (k > P.win * 0.9 + 0.08) continue;
    const [x, y] = panoXY(cam, u, v); if (x < -20 || x > W + 20) continue;
    const fl = 0.8 + 0.2 * Math.sin(t * (2 + 3 * k) + k * 9);
    ctx.fillStyle = K.rgba('#ffd08a', 0.9 * P.win * fl); ctx.fillRect(x - 3 * s * zp, y - 5 * s * zp, 6 * s * zp, 10 * s * zp);
    K.glow(ctx, x, y, 22 * s * zp + 6, '#ffb860', 0.45 * P.win * fl);
  }
}
function mist(ctx, cam, t, P, y) {
  if (P.mist < 0.02) return;
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 5; i++) {
    const x = ((t * (8 + i * 3) + i * 500 - cam.x * (0.3 + i * 0.1)) % 2400 + 2400) % 2400 - 700;
    ctx.globalAlpha = P.mist * (0.3 - i * 0.04);
    ctx.drawImage(K.glowSprite('#f2e2e6'), x, y + i * 30 * cam.z - 60, 1800, 130);
    ctx.drawImage(K.glowSprite('#f2e2e6'), x - 2100, y + i * 30 * cam.z - 50, 1800, 120);
  }
  ctx.restore();
}
function spriteAt(ctx, cam, S) { const [sx, sy, z] = K.proj(cam, S.X0, S.Y0, 1); if (sx < W && sx + S.w * z > 0) ctx.drawImage(S.c, sx, sy, S.w * z, S.h * z); }
// awnings over the stalls (cloth stirring in the breeze), drawn per frame
const AWN = [[1600, 1880, '#2f5d8a'], [1990, 2270, '#8a3a2a'], [2380, 2660, '#4a7a4a']];
function awnings(ctx, cam, t) {
  for (const [a, b, col] of AWN) {
    const [x0, y0, z] = K.proj(cam, a, FB - 250, 1), [x1] = K.proj(cam, b, FB - 250, 1);
    if (x1 < 0 || x0 > W) continue;
    const drop = 70 * z, fl = 5 * z * Math.sin(t * 1.6 + a);
    for (const px of [x0 + 6 * z, x1 - 6 * z]) { ctx.strokeStyle = '#5a4030'; ctx.lineWidth = 7 * z; ctx.beginPath(); ctx.moveTo(px, y0); ctx.lineTo(px, y0 + 250 * z); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(x0, y0 - 30 * z); ctx.lineTo(x1, y0 - 30 * z); ctx.lineTo(x1, y0 + drop + fl);
    const n = 8; for (let k = n; k >= 0; k--) { const xx = K.lerp(x0, x1, k / n); ctx.quadraticCurveTo(xx + (x1 - x0) / n / 2, y0 + drop + fl + 14 * z, xx, y0 + drop + fl * (k % 2 ? 0.6 : 1)); }
    ctx.closePath(); ctx.fillStyle = col; ctx.fill();
    ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(240,228,204,0.85)';
    for (let k = 0; k < 10; k += 2) ctx.fillRect(K.lerp(x0, x1, k / 10), y0 - 40 * z, (x1 - x0) / 10, drop + 60 * z);
    ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(x0, y0 + drop * 0.6, x1 - x0, drop);
    ctx.restore();
  }
}
// below the deck: the water, the bridge face, the reflections, the two quays
function riverFront(ctx, cam, t, P) {
  const z = cam.z, [, yd] = K.proj(cam, 0, DECK, 1), [, yw] = K.proj(cam, 0, WL, 1);
  if (yd > H) return;
  const g = ctx.createLinearGradient(0, yd, 0, H); g.addColorStop(0, K.mix(P.water, P.hor, 0.35)); g.addColorStop(0.4, P.water); g.addColorStop(1, K.shade(P.water, -0.3));
  ctx.fillStyle = g; ctx.fillRect(0, yd, W, H - yd);
  const B = A.bridge, [bx, by] = K.proj(cam, B.X0, B.Y0, 1), bw = B.w * z, bh = B.h * z;
  // reflection (flipped, squashed, wavy alpha)
  ctx.save(); ctx.globalAlpha = 0.28; ctx.translate(0, yw); ctx.scale(1, -0.55);
  ctx.drawImage(B.c, bx, by - yw, bw, bh); ctx.restore();
  // ripples
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 90; i++) {
    const d = K.rnd(i, 71), y = yw + 6 * z + d * (H - yw), X = ((K.rnd(i, 72) * 3000 + t * (20 + 30 * d) * (i % 2 ? 1 : -1)) % 3000 + 3000) % 3000 - 900;
    const x = K.proj(cam, X, 0, 1)[0]; if (x < -60 || x > W + 60) continue;
    ctx.fillStyle = K.rgba(P.waterL, (0.12 + 0.12 * Math.sin(t * 1.7 + i)) * (0.5 + d)); ctx.fillRect(x, y, (20 + 60 * K.rnd(i, 73)) * z, Math.max(1, 2 * z));
  }
  ctx.restore();
  mist(ctx, cam, t, P, yw - 40 * z);
  ctx.drawImage(B.c, bx, by, bw, bh);
  // the quays at both ends: paved ground towards us, the abutment piers
  for (const [qa, qb, pier] of [[-4000, BR0 - 30, BR0 - 30], [BR1 + 30, 6000, BR1 + 30]]) {
    const [xa] = K.proj(cam, qa, 0, 1), [xb] = K.proj(cam, qb, 0, 1);
    if (xb > 0 && xa < W) {
      ctx.save(); ctx.beginPath(); ctx.rect(Math.max(0, xa), yd, Math.min(W, xb) - Math.max(0, xa), H - yd); ctx.clip();
      ctx.fillStyle = '#a88e6a'; ctx.fillRect(0, yd, W, H - yd);
      K.drawLayer(ctx, cam, { variants: [A.paving], p: 1, x0: -1200, y0: DECK - 2, tile: true }, 0);
      ctx.restore();
    }
    const [px, , ] = K.proj(cam, pier, 0, 1), pw = 90 * z;
    if (px > -pw && px < W + pw) {
      const x0 = pier === BR0 - 30 ? px - pw * 0.3 : px - pw * 0.7;
      ctx.fillStyle = '#b08c66'; ctx.fillRect(x0, yd, pw, Math.min(H, yw + 40 * z) - yd);
      ctx.fillStyle = 'rgba(255,240,220,0.18)'; ctx.fillRect(x0, yd, pw * 0.25, Math.min(H, yw + 40 * z) - yd);
      ctx.fillStyle = 'rgba(40,26,14,0.25)'; for (let k = 1; k < 12; k++) ctx.fillRect(x0, yd + k * 30 * z, pw, 2 * z);
    }
  }
  ctx.fillStyle = 'rgba(30,20,12,0.18)'; ctx.fillRect(0, yd, W, 5 * z);
}
function townSet(ctx, cam, t, P, items, o = {}) {
  sky(ctx, cam, t, P);
  pano(ctx, cam, t, P);
  K.haze(ctx, cam.hy - 30 * cam.z, 140, P.hazeC, P.hazeA * 0.6);
  mist(ctx, cam, t, P, cam.hy - 60 * cam.z);
  K.drawLayer(ctx, cam, { variants: [A.paving], p: 1, x0: -1200, y0: FB - 20, tile: true }, 0);
  const list = [...items];
  list.push({ Y: FB, f: () => { spriteAt(ctx, cam, A.west); spriteAt(ctx, cam, A.east); westLights(ctx, cam, t, P); } });
  list.push({ Y: FB + 1, f: () => awnings(ctx, cam, t) });
  list.push({ Y: PARA, f: () => spriteAt(ctx, cam, A.para) });
  list.sort((p, q) => p.Y - q.Y);
  for (const it of list) it.f();
  riverFront(ctx, cam, t, P);
  finish(ctx, cam, t, P, o);
}
function westLights(ctx, cam, t, P) {
  const [dx, dy, z] = K.proj(cam, MOSQ.DOOR, FB - 110, 1);
  if (dx < -300 || dx > W + 300) return;
  K.glow(ctx, dx, dy, 200 * z, '#ffb860', 0.18 + 0.4 * P.win);
  K.glow(ctx, dx, K.proj(cam, 0, GY, 1)[1], 260 * z, '#ffa850', 0.1 + 0.2 * P.win, 'lighter', 0.3);
}
function grade(ctx, P) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = P.gradeA; ctx.fillStyle = P.grade; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function doves(ctx, cam, t, t0, n = 7, y0 = 560) {
  if (t < t0 || t > t0 + 9) return;
  for (let i = 0; i < n; i++) {
    const u = (t - t0 - i * 0.12) / 9; if (u < 0) continue;
    const x = K.lerp(-160, W + 140, u) + i * 36, y = y0 - 260 * u - 50 * Math.sin(u * 5 + i) + (i % 3) * 34;
    const f = Math.sin(t * 9 + i * 1.7), w = 15 + (i % 2) * 4;
    ctx.save(); ctx.strokeStyle = 'rgba(70,62,72,0.75)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - w, y - f * 8); ctx.quadraticCurveTo(x - w * 0.4, y - 4 - f * 4, x, y); ctx.quadraticCurveTo(x + w * 0.4, y - 4 - f * 4, x + w, y - f * 8); ctx.stroke(); ctx.restore();
  }
}
function finish(ctx, cam, t, P, o = {}) {
  grade(ctx, P);
  const hz = cam.hy - 40 * cam.z;
  if (P.glowA > 0) K.glow(ctx, P.sunX * W, hz - P.sunH - 300, 1300, P.glowC, P.glowA, 'lighter', 0.55);
  if (o.rays > 0.01) K.rays(ctx, P.sunX * W, hz - P.sunH - 300, 1900, '#ffd49a', 0.15 * o.rays, t, { n: 9, spread: 0.9, dir: Math.PI * 0.72, width: 0.06, seed: 5 });
  if (P.dust > 0.02) K.motes(ctx, t, { n: 24, y0: 500, y1: 1700, col: '#ffe8bf', a: P.dust, r: [1.2, 3], rise: 8, seed: 91 });
  for (const f of o.doves || []) doves(ctx, cam, t, f, 7, 520);
}

// ------------------------------------------------------------------ actors
// S2: the men come out of the mosque one after another and go their ways
const EXITS = [{ t0: 11.2, dir: -1, look: PASS[0] }, { t0: 12.4, dir: 1, look: LK.A, who: 'A' }, { t0: 13.5, dir: -1, look: PASS[2] }, { t0: 14.5, dir: 1, look: PASS[1] }, { t0: 15.4, dir: -1, look: PASS[4] }];
function exiter(e, t) {
  const a = { X: MOSQ.DOOR, Y: FB + 6, facing: e.dir, look: e.look, sc: 0.9, alpha: 0 };
  if (t < e.t0) { a.pose = K.standPose({}); return a; }
  const u = io(t, e.t0, e.t0 + 0.7);
  a.alpha = K.clamp((t - e.t0) / 0.3); a.sc = K.lerp(0.9, 1, u); a.Y = K.lerp(FB + 6, GY - 10 + (e.dir > 0 ? 10 : -8), u);
  const d = (t - e.t0) * 120; a.X = MOSQ.DOOR + e.dir * Math.max(0, d - 30) * (0.3 + 0.7 * u);
  return walk(a, d, 0.05);
}
// S3: A (from the west) and B (from the east) pass each other on the bridge without a word
const xA3 = (t) => -150 + (t - 16.6) * 120, xB3 = (t) => 800 - (t - 16.6) * 120, TB = 22.43;
function A3(t) {
  const a = { X: xA3(Math.min(t, 23.2)), Y: GY, facing: 1, look: LK.A, sc: 1 };
  if (t < 23.2) { walk(a, (t - 16.6) * 120, 0.05); a.pose.headTilt += 0.08 * pulse(t, 19.6, 20.0, 21.0, 21.6); return a; }
  return A4(t);
}
function B3(t) {
  const a = { X: xB3(Math.min(t, TB)), Y: K.lerp(GY - 26, GY - 12, io(t, 21.9, 22.5)), facing: -1, look: LK.B, sc: 1 };
  if (t < TB) { walk(a, (t - 16.6) * 120, 0.05); a.pose.headTilt += -0.16 * pulse(t, 19.5, 19.9, 21.0, 21.5); return a; }
  return B4(t);
}
// S4: A stops, lowers his head; turns; walks back. B has stopped by the parapet and looks at the river.
function A4(t) {
  const a = { X: 642, Y: GY, facing: 1, look: LK.A, sc: 1 };
  if (t < 26.4) {
    a.facing = turn(t, 25.5, 1, -1, 0.4);
    const think = pulse(t, 23.7, 24.3, 25.0, 25.5);
    a.pose = K.standPose({ lean: 0.02 + 0.03 * think, hands: [REST[0], mixP(REST[1], [0.06, -0.6], think * 0.6)], headTilt: 0.18 * think + breathe(t) - 0.04 * io(t, 25.7, 26.1) });
    return a;
  }
  a.facing = -1; a.X = Math.max(236, 642 - (t - 26.4) * 135);
  if (t < 29.4) return walk(a, (t - 26.4) * 135, 0.06);
  return A5(t);
}
function B4(t) {
  const a = { X: 100, Y: GY - 12, facing: -1, look: LK.B, sc: 1 };
  a.pose = K.standPose({ lean: 0.03, hands: [REST[0], mixP(REST[1], [0.04, -0.56], io(t, 23.0, 23.6))], headTilt: 0.14 + breathe(t, 1) });
  return a;
}
// S5: the greeting: A's raised hand; B turns and answers; the handshake; B's hand on his chest, A's on his shoulder
const CLASP = [161, GY - 0.5 * MH];
function A5(t) {
  const a = { X: 236, Y: GY, facing: -1, look: LK.A, sc: 1 };
  const raise = pulse(t, 30.0, 30.35, 31.3, 31.65), step = io(t, 31.6, 32.0);
  a.X = 236 - 14 * step;
  const clasp = toLocal(a, CLASP[0], CLASP[1]), sh = toLocal(a, 100 + 0.05 * MH, GY - 12 - 0.79 * MH);
  const shake = 0.012 * Math.sin((t - 32.2) * 10) * pulse(t, 32.1, 32.3, 33.2, 33.5);
  const cl = io(t, 31.85, 32.15) * (1 - io(t, 34.3, 34.7));
  let hn = mixP(REST[1], RAISE, raise); hn = mixP(hn, [clasp[0], clasp[1] + shake], cl);
  const hf = mixP(REST[0], sh, io(t, 32.9, 33.3) * (1 - io(t, 34.2, 34.6)));
  const nod = pulse(t, 33.6, 33.8, 33.95, 34.2);
  a.pose = K.standPose({ lean: 0.03 + 0.03 * cl + 0.04 * nod, hands: [hf, hn], headTilt: 0.04 + 0.08 * nod + breathe(t) });
  if (t > 35.0) { a.facing = turn(t, 35.0, -1, 1, 0.35); }
  return a;
}
function B5(t) {
  const a = { X: 100, Y: GY - 12, facing: turn(t, 30.75, -1, 1, 0.4), look: LK.B, sc: 1 };
  const raise = pulse(t, 31.2, 31.55, 31.75, 32.0);
  const clasp = toLocal(a, CLASP[0] + 4, CLASP[1] + 2);
  const shake = 0.012 * Math.sin((t - 32.2) * 10) * pulse(t, 32.1, 32.3, 33.2, 33.5);
  const cl = io(t, 31.9, 32.2) * (1 - io(t, 34.3, 34.7)), chest = io(t, 32.4, 32.75) * (1 - io(t, 34.0, 34.4));
  let hn = mixP(REST[1], RAISE, raise); hn = mixP(hn, [clasp[0], clasp[1] + shake], cl);
  const hf = mixP(REST[0], CHEST, chest);
  a.pose = K.standPose({ lean: 0.03 + 0.04 * chest, hands: [hf, hn], headTilt: 0.1 * (1 - io(t, 30.8, 31.2)) + 0.06 * chest + breathe(t, 1) });
  return a;
}
// S6: into the market: the seller greets them; the traveller arrives, A greets him first, they shake hands
const xA6 = (t) => 1300 + (Math.min(t, 39.6) - 35.8) * 120;
function A6(t) {
  const a = { X: xA6(t), Y: GY, facing: 1, look: LK.A, sc: 1 };
  if (t < 39.6) { walk(a, (t - 35.8) * 120, 0.05); const g = pulse(t, 37.2, 37.5, 37.9, 38.2); a.pose.hands[0] = mixP(a.pose.hands[0], [0.08, -0.98], g); return a; }
  const raise = pulse(t, 39.7, 40.0, 40.5, 40.8), sh = io(t, 40.95, 41.2) * (1 - io(t, 42.1, 42.4)), shake = 0.012 * Math.sin((t - 41.2) * 10) * sh;
  const cl = toLocal(a, (a.X + 1846) / 2, GY - 0.5 * MH);
  let hn = mixP(REST[1], RAISE, raise); hn = mixP(hn, [cl[0], cl[1] + shake], sh);
  a.pose = K.standPose({ lean: 0.03 + 0.03 * sh, hands: [REST[0], hn], headTilt: 0.03 + 0.06 * sh + breathe(t) });
  return a;
}
function B6(t) {
  const a = { X: xA6(t) - 70, Y: GY - 24, facing: 1, look: LK.B, sc: 0.98 };
  if (t < 39.6) { walk(a, (t - 35.8) * 120 + 40, 0.05); const g = pulse(t, 37.4, 37.7, 38.0, 38.3); a.pose.hands[0] = mixP(a.pose.hands[0], [0.08, -0.98], g); return a; }
  a.pose = K.standPose({ hands: [REST[0], mixP(REST[1], CHEST, pulse(t, 41.0, 41.3, 42.0, 42.4))], headTilt: 0.04 + breathe(t, 2) });
  return a;
}
function S6seller(t) {
  const a = { X: 1580, Y: FB + 34, facing: -1, look: LK.S, sc: 0.96 };
  const g = pulse(t, 36.9, 37.25, 37.9, 38.2), turnR = io(t, 38.4, 38.8);
  a.facing = turn(t, 38.4, -1, 1, 0.4);
  a.pose = K.standPose({ hands: [REST[0], mixP(REST[1], RAISE, g)], headTilt: 0.03 + breathe(t, 3) - 0.02 * turnR });
  return a;
}
const xT6 = (t) => Math.max(1846, 2250 - (t - 37.0) * 105);
function T6(t) {
  const a = { X: xT6(t), Y: GY - 6, facing: -1, look: LK.T, sc: 1 };
  if (a.X > 1846.5) { walk(a, (t - 37.0) * 105, 0.06); a.pose.hands[1] = [0.15, -0.53]; }
  else a.pose = K.standPose({ hands: [REST[0], [0.15, -0.53]], headTilt: breathe(t, 4) });
  const raise = pulse(t, 40.1, 40.4, 40.7, 40.95), sh = io(t, 40.95, 41.2) * (1 - io(t, 42.1, 42.4)), shake = 0.012 * Math.sin((t - 41.2) * 10) * sh;
  const cl = toLocal(a, (xA6(t) + 1846) / 2, GY - 0.5 * MH);
  a.pose.hands[0] = mixP(a.pose.hands[0], [0.1, -0.96], raise);
  a.pose.hands[0] = mixP(a.pose.hands[0], [cl[0], cl[1] + shake], sh);
  return a;
}
// S7: the passers on the bridge raise their hands to each other as they cross
const CROWD = [
  { x0: -500, dir: 1, v: 92, Y: GY - 26, look: 0 }, { x0: 1300, dir: -1, v: 88, Y: GY - 6, look: 1 }, { x0: -150, dir: 1, v: 96, Y: GY + 4, look: 3 },
  { x0: 1700, dir: -1, v: 94, Y: GY - 30, look: 2 }, { x0: 300, dir: 1, v: 84, Y: GY - 14, look: 4 }, { x0: 2100, dir: -1, v: 90, Y: GY + 6, look: 5 },
  { x0: -900, dir: 1, v: 98, Y: GY - 2, look: 2, T: true }, { x0: 900, dir: -1, v: 80, Y: GY - 22, look: 0 },
];
function crowd(t) {
  const st = CROWD.map((c) => ({ ...c, X: c.x0 + c.dir * c.v * (t - 42.4) }));
  return st.map((c, i) => {
    let g = 0;
    for (let j = 0; j < st.length; j++) {
      if (j === i || st[j].dir === c.dir) continue;
      const dx = st[j].X - c.X; if (dx * c.dir < -60) continue;
      g = Math.max(g, 1 - K.sstep(120, 300, Math.abs(dx)));
    }
    const a = { X: c.X, Y: c.Y, facing: c.dir, look: c.T ? LK.T : PASS[c.look], sc: 0.98 };
    walk(a, c.v * (t - 42.4) + i * 37, 0.05);
    a.pose.hands[1] = mixP(a.pose.hands[1], RAISE, g);
    if (c.T) a.pose.hands[0] = [0.15, -0.53];
    return a;
  });
}
// S8: the four sit together by the stall
const SIT = [{ X: 1570, f: 1, look: LK.T, Y: FB + 40 }, { X: 1690, f: 1, look: LK.B, Y: FB + 74 }, { X: 1880, f: -1, look: LK.A, Y: FB + 74 }, { X: 2000, f: -1, look: LK.S, Y: FB + 40 }];
function sitters(t) {
  return SIT.map((s, i) => {
    const a = { X: s.X, Y: s.Y, facing: s.f, look: s.look, sc: 0.98 };
    const talk = i === 2 ? pulse(t, 48.6, 49.0, 50.6, 51.0) : i === 0 ? pulse(t, 51.4, 51.8, 53.0, 53.4) : 0;
    const gest = [0.26 + 0.03 * Math.sin(t * 5), -0.42 + 0.02 * Math.sin(t * 3.7)];
    const nod = (i === 1 || i === 3) ? pulse(t, 49.3 + i * 0.3, 49.5 + i * 0.3, 49.7 + i * 0.3, 50.0 + i * 0.3) : 0;
    const chest = i === 1 ? pulse(t, 50.4, 50.8, 51.6, 52.0) : 0;
    a.pose = K.sitPose({ lean: 0.05 + 0.04 * nod, hands: [mixP([0.17, -0.17], CHEST, chest), mixP([0.19, -0.16], gest, talk)], headTilt: 0.02 + 0.08 * nod + breathe(t, i) });
    return a;
  });
}

// ------------------------------------------------------------------ shots
const TOPC = [W / 2, 430];
// cover: the handshake on the bridge in the golden morning (a slowed moment of shot 5)
function S0(ctx, t) {
  const ts = 32.6 + 0.05 * t, cam = camA(ctx, 160 + 2 * t, 1.86 + 0.012 * t, 1800), P = todAt(ts);
  townSet(ctx, cam, ts, P, [actorItem(cam, P, A5(ts)), actorItem(cam, P, B5(ts))], { rays: 0.4 });
}
// dawn: the river town and the bridge; the first men crossing
function S1(ctx, t) {
  const u = io(t, 5.4, 10.8), cam = camA(ctx, K.lerp(250, 520, u), K.lerp(0.6, 0.72, u), K.lerp(1260, 1300, u)), P = todAt(t);
  const items = [];
  for (const [x0, dir, v, Y, lk] of [[-300, 1, 80, GY - 20, 2], [1250, -1, 76, GY, 0], [600, 1, 70, GY - 8, 5]]) {
    const a = { X: x0 + dir * v * (t - 5.4), Y, facing: dir, look: PASS[lk], sc: 1 }; walk(a, v * (t - 5.4) + x0, 0.05); items.push(actorItem(cam, P, a));
  }
  townSet(ctx, cam, t, P, items, { doves: [7.0] });
}
// sunrise at the mosque: the men come out and go their ways
function S2(ctx, t) {
  const cam = camA(ctx, kf(t, [[10.8, -1560], [16.6, -1470]]), kf(t, [[10.8, 1.2], [16.6, 1.28]]), 1700), P = todAt(t);
  townSet(ctx, cam, t, P, EXITS.map((e) => actorItem(cam, P, exiter(e, t))), { rays: 0.5 * io(t, 12, 15) });
}
// on the bridge: they pass each other without a word
function S3(ctx, t) {
  const mid = (Math.min(xA3(t), 642) + Math.max(xB3(t), 100)) / 2;
  const cam = camA(ctx, kf(t, [[16.6, 330], [20.6, 330], [22.6, 380]]) * 0.3 + mid * 0.7, kf(t, [[16.6, 1.3], [22.6, 1.38]]), 1690), P = todAt(t);
  townSet(ctx, cam, t, P, [actorItem(cam, P, A3(t)), actorItem(cam, P, B3(t))]);
}
// A stops; he turns and walks back towards B
function S4(ctx, t) {
  const a = A3(t);
  const cam = camA(ctx, kf(t, [[22.6, 640], [25.9, 610], [29.8, 300]]), kf(t, [[22.6, 2.25], [25.9, 2.35], [29.8, 1.6]]), kf(t, [[22.6, 1760], [25.9, 1760], [29.8, 1720]])), P = todAt(t);
  townSet(ctx, cam, t, P, [actorItem(cam, P, a), actorItem(cam, P, B3(t))]);
}
// the greeting
function S5(ctx, t) {
  const cam = camA(ctx, kf(t, [[29.8, 196], [35.8, 164]]), kf(t, [[29.8, 1.75], [33.0, 2.0], [35.8, 1.92]]), 1790), P = todAt(t);
  townSet(ctx, cam, t, P, [actorItem(cam, P, A5(t)), actorItem(cam, P, B5(t))]);
}
// the market: the seller, the traveller
function S6(ctx, t) {
  const cam = camA(ctx, kf(t, [[35.8, 1480], [39.6, 1700], [42.4, 1790]]), kf(t, [[35.8, 1.42], [42.4, 1.55]]), 1720), P = todAt(t);
  townSet(ctx, cam, t, P, [actorItem(cam, P, A6(t)), actorItem(cam, P, B6(t)), actorItem(cam, P, S6seller(t)), actorItem(cam, P, T6(t))], { rays: 0.3 });
}
// the greeting spreads over the bridge
function S7(ctx, t) {
  const cam = camA(ctx, kf(t, [[42.4, 260], [48, 560]]), kf(t, [[42.4, 0.9], [48, 0.84]]), 1470), P = todAt(t);
  townSet(ctx, cam, t, P, crowd(t).map((a) => actorItem(cam, P, a)), { rays: 0.25, doves: [43.0] });
}
// together by the stall; then the camera pulls back over the river town
function S8(ctx, t) {
  const cam = camA(ctx, kf(t, [[48, 1780], [52.2, 1786]]), kf(t, [[48, 1.5], [52.2, 1.58]]), 1720, FB + 60), P = todAt(t);
  townSet(ctx, cam, t, P, sitters(t).map((a) => actorItem(cam, P, a)), { rays: 0.25 });
}
function S9(ctx, t) {
  const u = io(t, 52.2, 63.6), cam = camA(ctx, K.lerp(1786, 700, u), K.lerp(1.58, 0.6, u), K.lerp(1720, 1450, u), FB + 60), P = todAt(t);
  townSet(ctx, cam, t, P, sitters(t).map((a) => actorItem(cam, P, a)), { rays: 0.2, doves: [55.0] });
}
const SHOTS = [[0, S0, 0], [5.4, S1, 0.9], [10.8, S2, 0.7], [16.6, S3, 0.6], [22.6, S4, 0], [29.8, S5, 0.4], [35.8, S6, 0.7], [42.4, S7, 0.7], [48.0, S8, 0.6], [52.2, S9, 0]];
function draw(ctx, t) {
  let i = SHOTS.length - 1;
  while (i > 0 && t < SHOTS[i][0]) i--;
  const nb = SHOTS[i + 1], pb = SHOTS[i];
  if (nb && nb[2] > 0 && t > nb[0] - nb[2] / 2) dissolve(ctx, t, pb[1], nb[1], K.prog(t, nb[0] - nb[2] / 2, nb[0] + nb[2] / 2));
  else if (i > 0 && pb[2] > 0 && t < pb[0] + pb[2] / 2) dissolve(ctx, t, SHOTS[i - 1][1], pb[1], K.prog(t, pb[0] - pb[2] / 2, pb[0] + pb[2] / 2));
  else pb[1](ctx, t);
  for (const k of ['k1', 'k2', 'k3', 'k4']) ANCH[k] = TOPC;
}
function dissolve(ctx, t, Af, Bf, u) {
  Af(ctx, t);
  BUFX.setTransform(1, 0, 0, 1, 0, 0); BUFX.globalAlpha = 1; BUFX.globalCompositeOperation = 'source-over';
  BUFX.clearRect(0, 0, W, H);
  Bf(BUFX, t);
  ctx.save(); ctx.globalAlpha = K.ease.inOutSine(u); ctx.drawImage(BUF, 0, 0); ctx.restore();
}
function labelAt(key) { return ANCH[key] || null; }

export default {
  style: 'story_bridge', setup, draw, labelAt,
  labelStyle: 'chip',
  hookRegion: { top: 240, bottom: 860 }, hookBias: 0.1,
  endRegion: { top: 230, bottom: 1120 }, endBias: 0.22,
  scrim: 0.42, vignette: 0.45, grain: 0.045,
};
